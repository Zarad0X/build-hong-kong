const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
const site='http://127.0.0.1:8765';
const park=[114.18966065,22.2828654];
async function instrument(page){
  await page.addInitScript(()=>{
    let lib;
    Object.defineProperty(window,'maplibregl',{
      configurable:true,
      set(original){
        class CapturedMap extends original.Map {
          constructor(options){super(options);window.__mapQA=this;}
        }
        lib={...original,Map:CapturedMap};
      },
      get(){return lib;}
    });
  });
}
const ready=page=>page.waitForFunction(()=>window.__mapQA&&!window.__mapQA.isMoving()&&document.querySelector('#map').dataset.ready==='true');
async function groundPoint(page,lngLat){
  return page.evaluate(loc=>{
    const m=window.__mapQA,p=m.project(loc),r=m.getCanvas().getBoundingClientRect();
    return [r.left+p.x,r.top+p.y];
  },lngLat);
}
async function openPark(page,touch){
  const p=await groundPoint(page,park);
  if(touch) await page.touchscreen.tap(...p);
  else {
    await page.mouse.move(...p);
    await page.locator('#map.has-building-hover').waitFor({timeout:5000});
    await page.mouse.click(...p);
  }
  await page.locator('dialog[open] canvas').waitFor({timeout:7000});
  assert.equal(await page.locator('#model-name').innerText(),'維園網球區');
  assert.equal(await page.locator('#model-message').isVisible(),false);
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    const p=await browser.newPage({viewport:{width:1440,height:940},reducedMotion:'reduce'});
    const errors=[],tileErrors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('response',r=>{if(!r.ok()&&r.status()>=400) tileErrors.push(`${r.status()} ${r.url()}`);});
    await instrument(p);
    await p.goto(site);
    await ready(p);
    assert.equal(await p.locator('.place').count(),9);
    assert.equal(await p.locator('.map-pin,.pin').count(),0);
    const inOverview=await groundPoint(p,park);
    assert(inOverview[0]>330&&inOverview[0]<1440&&inOverview[1]>0&&inOverview[1]<940);
    await p.locator('[data-landmark=victoria]').click();
    await ready(p);
    await p.locator('.atlas').screenshot({path:'work/victoria-map.png'});
    let state=await p.evaluate(()=>({bearing:window.__mapQA.getBearing(),pitch:window.__mapQA.getPitch()}));
    assert.equal(Math.round(state.bearing),17);assert.equal(Math.round(state.pitch),50);
    await openPark(p,false);
    const original=await p.locator('#model-stage').screenshot();
    const stage=await p.locator('#model-stage').boundingBox();
    const start=[stage.x+stage.width*.52,stage.y+stage.height*.55];
    await p.mouse.move(...start);await p.mouse.down();await p.mouse.move(start[0]+108,start[1]-42,{steps:4});await p.mouse.up();
    assert.notDeepEqual(await p.locator('#model-stage').screenshot(),original);
    await p.locator('#close-model').click();
    await p.locator('#mode').click();
    await ready(p);
    state=await p.evaluate(()=>({bearing:window.__mapQA.getBearing(),pitch:window.__mapQA.getPitch()}));
    assert.equal(state.bearing,0);assert.equal(state.pitch,0);
    await openPark(p,false);
    await p.locator('#close-model').click();
    const other=await p.evaluate(()=>HK_LANDMARKS.filter(l=>l.id!=='victoria').map(l=>l.id));
    for(const id of other){
      await p.locator(`[data-landmark=${id}]`).click();
      await p.locator('#inspect').click();
      assert.equal(await p.locator('#model-message').isVisible(),false,id);
      await p.locator('#close-model').click();
    }
    assert.deepEqual(errors,[]);
    assert.deepEqual(tileErrors,[]);
    await p.close();
    const m=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    m.on('pageerror',e=>errors.push(e.message));
    await instrument(m);
    await m.goto(site+'/?building=victoria&view=court');
    await m.locator('dialog[open] canvas').waitFor({timeout:8000});
    assert.equal(await m.locator('[data-model-view=court]').getAttribute('aria-pressed'),'true');
    await m.locator('#model-stage').screenshot({path:'work/victoria-mobile.png'});
    await m.locator('#close-model').click();
    await ready(m);await m.locator('.atlas').scrollIntoViewIfNeeded();
    await openPark(m,true);
    assert.deepEqual(errors,[]);
    console.log('Verified 9 entries, map positioning and 3D/2D model clicks, drag rotation, all earlier model dialogs, and phone deep link and direct touch.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
