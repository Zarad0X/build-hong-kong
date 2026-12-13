const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const base='http://127.0.0.1:8765';
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    const p=await browser.newPage({viewport:{width:1470,height:1000},deviceScaleFactor:1.15,reducedMotion:'reduce'});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',m=>{if(m.type()==='error'&&/THREE|WebGL|Shader/.test(m.text()))errors.push(m.text());});
    await p.goto(base+'/?building=k11&view=harbour',{waitUntil:'domcontentloaded'});
    const stage=p.locator('#model-stage');
    await stage.locator('canvas').waitFor({timeout:40000});
    assert.equal(await p.locator('[data-model-view=harbour]').getAttribute('aria-pressed'),'true');
    assert(!(await p.locator('#model-message').isVisible()));
    await stage.screenshot({path:path.join(__dirname,'k11-harbour.png')});
    const verified=await p.evaluate(()=>{
      const model=buildHongKongLandmark('k11');
      const water=model.getObjectByName('k11_water_preview');
      const geom=water.children[0].geometry;
      model.userData.setPreviewView('harbour');
      const visibleHarbour=water.visible;
      model.userData.setPreviewView('map');
      return {verts:geom.attributes.position.count,visibleHarbour,hiddenMap:!water.visible};
    });
    assert(verified.verts>=20&&verified.visibleHarbour&&verified.hiddenMap);
    await p.locator('#close-model').click();
    await p.waitForFunction(()=>['mandarin','k11','kaitak','coliseum'].every(id=>{
      const t=document.querySelector('[data-landmark="'+id+'"] img');
      return t.complete&&t.naturalWidth>=192;
    }));
    assert.deepEqual(errors,[]);
    console.log('Final harbour shader, all four catalogue thumbnails and mode visibility passed.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
