const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const base='http://127.0.0.1:8765';
async function instrument(page){
  await page.addInitScript(()=>{
    let lib;
    Object.defineProperty(window,'maplibregl',{
      configurable:true,
      set(original){
        class CapturedMap extends original.Map {
          constructor(options) { super(options);window.__mapQA=this; }
          addLayer(layer,before){
            if(layer.id==='landmark-models'){
              const render=layer.render;
              layer.render=function(gl,matrix){
                window.__projection=Array.from(matrix);
                return render.call(this,gl,matrix);
              };
            }
            return super.addLayer(layer,before);
          }
        }
        lib={...original,Map:CapturedMap};
      },
      get(){return lib;}
    });
  });
}
const settled=page=>page.waitForFunction(()=>window.__mapQA&&window.__projection&&!window.__mapQA.isMoving());
const cameraState=page=>page.evaluate(()=>{
  const map=window.__mapQA;
  return {bearing:map.getBearing(),pitch:map.getPitch()};
});
async function projected(page,id,altitude){
  return page.evaluate(({id,altitude})=>{
    const map=window.__mapQA,T=window.THREE;
    const cfg=window.HK_LANDMARKS.find(x=>x.id===id);
    const here=maplibregl.MercatorCoordinate.fromLngLat(cfg.coordinates);
    const origin=maplibregl.MercatorCoordinate.fromLngLat([114.164,22.289]);
    const p=new T.Vector3(here.x,here.y,here.meterInMercatorCoordinateUnits()*altitude+origin.meterInMercatorCoordinateUnits()*.7);
    p.applyMatrix4(new T.Matrix4().fromArray(window.__projection));
    const bounds=map.getCanvas().getBoundingClientRect();
    return [bounds.left+(p.x+1)*bounds.width/2,bounds.top+(1-p.y)*bounds.height/2];
  },{id,altitude});
}
async function openFromMap(page,id,altitude,title,viaTouch=false){
  const [x,y]=await projected(page,id,altitude);
  if(viaTouch){
    await page.touchscreen.tap(x,y);
  }else{
    await page.mouse.move(x,y);
    await page.locator('#map.has-building-hover').waitFor({timeout:5000});
    await page.mouse.click(x,y);
  }
  await page.locator('dialog[open] canvas').waitFor({timeout:6000});
  assert.equal(await page.locator('#model-name').innerText(),title);
}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 try{
  await instrument(p);
  await p.goto(base);
  await settled(p);
  await p.waitForTimeout(200);
  await p.screenshot({path:'work/debug-clock-tap.png'});
  const [x,y]=await projected(p,'clock',24);
  console.log('point',x,y);
  console.log(await p.evaluate(([x,y])=>{
    const entries=[];
    window.__tapQA=entries;
    for(const type of ['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','click']){
      document.addEventListener(type,e=>entries.push(['DOM',type,e.target.className,e.clientX,e.clientY]),true);
    }
    for(const type of ['touchstart','touchend','click','mousemove']){
      window.__mapQA.on(type,e=>entries.push(['MapLibre',type,e.originalEvent.target.className,e.point.x,e.point.y]));
    }
    const hit=document.elementFromPoint(x,y);
    return {hit:hit?.outerHTML.slice(0,280),center:window.__mapQA.getCenter(),dpr:window.devicePixelRatio};
  },[x,y]));
  await p.touchscreen.tap(x,y);
  await p.waitForTimeout(180);
  console.log(await p.evaluate(()=>({events:window.__tapQA,open:document.querySelector('#inspector').open})));
  if(!(await p.locator('#inspector').evaluate(d=>d.open))){
    await p.mouse.move(x,y);
    await p.waitForTimeout(200);
    console.log('hover',await p.locator('#map').getAttribute('class'));
    for(const alt of [12,18,24,29,37,44]){
      const [xx,yy]=await projected(p,'clock',alt);
      await p.mouse.move(xx,yy);
      await p.waitForTimeout(100);
      console.log('alt',alt,xx,yy,await p.locator('#map').getAttribute('class'));
    }
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
