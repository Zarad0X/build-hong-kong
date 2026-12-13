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
  try{
    const p=await browser.newPage({viewport:{width:1400,height:1000},reducedMotion:'reduce'});
    const errors=[],tiles=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('response',r=>{if(r.url().endsWith('.pbf')&&r.ok()) tiles.push(r.url());if(r.status()>=400) errors.push(r.status()+' '+r.url());});
    await instrument(p);
    await p.goto(base);
    await settled(p);
    assert.equal(await p.locator('.map-pin,.pin').count(),0);
    assert.equal(await p.locator('.place').count(),8);
    await p.screenshot({path:'work/clock-map-clean.png'});
    const water=await p.evaluate(()=>{
      const map=window.__mapQA,pos=map.project([114.1645,22.2898]),el=map.getCanvas().getBoundingClientRect();
      return [el.left+pos.x,el.top+pos.y];
    });
    await p.mouse.click(...water);
    assert.equal(await p.locator('dialog[open]').count(),0);
    const before=await cameraState(p);
    await openFromMap(p,'clock',18,'尖沙咀鐘樓');
    assert.equal(await p.locator('button[data-model-view=tower]').getAttribute('aria-pressed'),'true');
    const stage=p.locator('#model-stage');
    const files=[];
    for(const view of ['tower','clock','pools']){
      await p.locator('[data-model-view='+view+']').click();
      files.push(await stage.screenshot({path:'work/clock-'+view+'.png'}));
    }
    assert.equal(new Set(files.map(x=>x.toString('base64'))).size,3);
    const depths=await p.evaluate(()=>{
      const T=window.THREE,m=window.buildHongKongLandmark('clock');
      m.updateMatrixWorld(true);
      return {total:new T.Box3().setFromObject(m).max.y,
        faces:m.getObjectByName('four_roman_clock_faces').children.length,
        pools:m.getObjectByName('clock_promenade').name};
    });
    assert(Math.abs(depths.total-51)<.01);
    assert.equal(depths.faces,4);
    if(process.argv.includes('thumbnail')){
      const thumbnail=await p.evaluate(()=>{
        const T=window.THREE,s=new T.Scene(),m=window.buildHongKongLandmark('clock');
        m.getObjectByName('clock_promenade').visible=false;
        s.add(m,new T.HemisphereLight(0xd8edff,0x717f86,2.45));
        for(const [color,intensity,pos] of [[0xffead0,2.3,[-100,230,170]],[0xb5e1ff,1.5,[135,190,-100]]]){
          const light=new T.DirectionalLight(color,intensity);light.position.set(...pos);s.add(light);
        }
        const camera=new T.OrthographicCamera(-27,27,27,-27,.05,250);
        camera.position.set(50,36,34);camera.lookAt(0,25,0);
        const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
        r.setSize(160,160,false);
        r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
        r.render(s,camera);
        return r.domElement.toDataURL('image/png').split(',')[1];
      });
      await fs.writeFile('work/build-hong-kong/dist/thumbs/clock.png',Buffer.from(thumbnail,'base64'));
    }
    await p.keyboard.press('Escape');
    assert.deepEqual(await cameraState(p),before);
    await openFromMap(p,'ifc',188,'國際金融中心二期');
    await p.keyboard.press('Escape');
    await openFromMap(p,'mplus',47,'M+ 博物館');
    await p.keyboard.press('Escape');
    for(const [id,altitude,title] of [
      ['bc',10,'百老匯電影中心'],
      ['hkcec',23,'香港會議展覽中心新翼'],
      ['boc',142,'中銀大廈'],
      ['hsbc',98,'滙豐總行大廈'],
      ['donki',12,'銅鑼灣 DON DON DONKI']
    ]){
      console.log('Selecting '+id);
      await openFromMap(p,id,altitude,title);
      await p.keyboard.press('Escape');
    }
    await p.locator('#mode').click();
    await settled(p);
    assert.equal((await cameraState(p)).pitch,0);
    await p.waitForTimeout(180);
    await p.screenshot({path:'work/clock-map-flat.png'});
    await openFromMap(p,'clock',0,'尖沙咀鐘樓');
    await p.keyboard.press('Escape');
    await p.locator('#mode').click();
    await settled(p);
    const [x,y]=await projected(p,'clock',18);
    await p.mouse.move(x,y);
    await p.mouse.down({button:'middle'});
    await p.mouse.move(x+66,y-20,{steps:6});
    await p.mouse.up({button:'middle'});
    assert.equal(await p.locator('dialog[open]').count(),0);
    assert.notEqual((await cameraState(p)).bearing,before.bearing);
    await p.locator('[data-landmark="clock"]').click();
    await settled(p);
    assert.equal(await p.locator('#detail-name').innerText(),'尖沙咀鐘樓');
    await p.getByRole('button',{name:'查看單體'}).click();
    assert.equal(await p.locator('#model-name').innerText(),'尖沙咀鐘樓');
    await p.keyboard.press('Escape');
    assert(tiles.length>0);
    assert.deepEqual(errors,[]);
    const m=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    await instrument(m);
    await m.goto(base);
    await settled(m);
    assert.equal(await m.locator('.map-pin,.pin').count(),0);
    await openFromMap(m,'clock',24,'尖沙咀鐘樓',true);
    await m.screenshot({path:'work/clock-mobile.png'});
    await m.getByRole('button',{name:'關閉單體模型'}).tap();
    await m.goto(base+'/?building=clock&view=clock');
    await m.locator('dialog[open] canvas').waitFor();
    assert.equal(await m.locator('[data-model-view=clock]').getAttribute('aria-pressed'),'true');
    console.log(depths);
    console.log(`Map clean; real mesh clicks tested on all eight landmarks, flat map and phone. ${tiles.length} vector tiles.`);
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
