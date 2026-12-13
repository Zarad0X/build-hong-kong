const { chromium } = require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs = require('node:fs/promises'), path = require('node:path'), assert = require('node:assert/strict');
const base = process.env.FERRY_SITE || 'http://127.0.0.1:8765/';
const views = ['harbour','street','terminal','roof','hall','berth','vessel','lower','cabin','departure','night'];
const draft = process.argv.includes('draft');
function watch(page,errors){
  page.on('pageerror',e=>{errors.push(e.message);console.error(e);});
  page.on('console',m=>{if(m.type()==='error'&&/Shader|WebGL|THREE/.test(m.text())){errors.push(m.text());console.error(m.text());}});
}
async function instrument(page){
  await page.addInitScript(()=>{
    let lib;
    Object.defineProperty(window,'maplibregl',{configurable:true,set(original){
      class Capture extends original.Map {
        constructor(options){super(options);window.QAMap=this;}
        addLayer(layer,before){
          if(layer.id==='landmark-models'){
            const fn=layer.render;
            layer.render=function(gl,matrix){window.QAP=Array.from(matrix);return fn.call(this,gl,matrix);};
          }
          return super.addLayer(layer,before);
        }
      }
      lib={...original,Map:Capture};
    },get(){return lib;}});
  });
}
async function open(page){
  await page.goto(base+'?building=ferry&view=harbour');
  await page.locator('#model-stage canvas').waitFor({timeout:35000});
  assert.equal(await page.locator('#model-name').innerText(),'尖沙咀天星碼頭');
  if(await page.locator('#model-message').isVisible())await page.evaluate(()=>buildHongKongLandmark('ferry'));
  assert(!await page.locator('#model-message').isVisible(),await page.locator('#model-message').textContent());
  assert.equal(await page.locator('[data-model-view=harbour]').getAttribute('aria-pressed'),'true');
}
async function snapshots(page,mobile){
  for(const view of views){
    await page.locator('[data-model-view='+view+']').click();
    assert.equal(await page.locator('[data-model-view='+view+']').getAttribute('aria-pressed'),'true');
    await page.locator('#model-stage').screenshot({path:path.join(__dirname,(mobile?'phone-':'')+view+'.png')});
  }
}
async function pick(page,mobile){
  await page.locator('#close-model').click();
  await page.waitForFunction(()=>document.querySelector('#map').dataset.ready==='true',{},{timeout:35000});
  assert.equal(await page.locator('.place').count(),35);
  await page.locator('[data-landmark=ferry]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>window.QAP&&!window.QAMap.isMoving());
  const center=await page.evaluate(()=>[window.QAMap.getCenter().lng,window.QAMap.getCenter().lat]);
  assert(Math.abs(center[0]-114.16858)<.005&&Math.abs(center[1]-22.29386)<.005);
  const xy=await page.evaluate(isMobile=>{
    const s=HK_LANDMARKS.find(o=>o.id==='ferry'),T=window.THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const a=(isMobile?new T.Vector3(47.76,9.91,71.92):new T.Vector3(47.76,9.91,71.92)).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
    const t=c.meterInMercatorCoordinateUnits();
    const p=new T.Vector3(c.x+a.x*t,c.y+a.z*t,(a.y+.7)*t).applyMatrix4(new T.Matrix4().fromArray(window.QAP));
    const r=window.QAMap.getCanvas().getBoundingClientRect();
    return[r.left+(p.x+1)*r.width*.5,r.top+(1-p.y)*r.height*.5];
  },mobile);
  if(mobile){
    console.log("Mobile building selection pixel",xy);
    await page.touchscreen.tap(...xy);
  }
  else{
    await page.mouse.move(...xy);
    await page.locator('#map.has-building-hover').waitFor({timeout:10000});
    await page.mouse.click(...xy);
  }
  await page.locator('dialog[open]').waitFor({timeout:9000});
  assert.equal(await page.locator('#model-name').innerText(),'尖沙咀天星碼頭');
}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1.6,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  await instrument(p);await open(p);
  await p.locator('#close-model').click();
  await p.waitForFunction(()=>document.querySelector('#map').dataset.ready==='true');
  await p.locator('[data-landmark=ferry]').click();
  await p.locator('.atlas').scrollIntoViewIfNeeded();
  await p.waitForFunction(()=>window.QAP&&!window.QAMap.isMoving());
  const q=await p.evaluate(()=>{
    const s=HK_LANDMARKS.find(o=>o.id==='ferry'),T=THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const r=QAMap.getCanvas().getBoundingClientRect();
    return [[47.76,9.91,71.92],[-27.82,9.91,64.25],[10,9.91,-2],[17,9.91,1],[47.76,9.91,31],[-27.82,9.91,32]].map(a=>{
      const b=new T.Vector3(...a).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
      const t=c.meterInMercatorCoordinateUnits();
      const p=new T.Vector3(c.x+b.x*t,c.y+b.z*t,(b.y+.7)*t).applyMatrix4(new T.Matrix4().fromArray(QAP));
      const X=r.left+(p.x+1)*r.width*.5,Y=r.top+(1-p.y)*r.height*.5;
      const target=document.elementFromPoint(X,Y);
      return {a,xy:[X,Y],target:target?.outerHTML?.slice(0,170)};
    });
  });
  console.log(q);
  await p.screenshot({path:path.join(__dirname,'phone-map-targets.png')});
  for(const a of q){
    if(!a.target?.includes('maplibregl-canvas'))continue;
    await p.touchscreen.tap(...a.xy);
    await p.waitForTimeout(240);
    const title=await p.locator('dialog[open] #model-name').textContent({timeout:900}).catch(()=>null);
    console.log(a.a,a.xy,title);
    if(title)await p.locator('#close-model').click();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
