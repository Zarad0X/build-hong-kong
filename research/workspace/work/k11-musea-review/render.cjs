const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs/promises');
const path=require('node:path');
const assert=require('node:assert/strict');

(async()=>{
  const views=['salisbury','entrance','harbour','portal','roof','arthouse'];
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    const context=await browser.newContext({viewport:{width:1120,height:760},deviceScaleFactor:1});
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto('http://127.0.0.1:8771/k11-musea-review/preview.html');
    for(const view of views){
      await page.evaluate(view=>window.show(view),view);
      await page.screenshot({path:path.join(__dirname,view+'.png')});
    }
    await page.evaluate(()=>window.show('map',{target:[1,14,11],theta:-2.63,phi:1.24,span:110,frameWidth:224}));
    const measured=await page.evaluate(()=>window.modelStats);
    assert.deepEqual(measured.views,views);
    assert.deepEqual([...errors,...measured.errors],[]);
    assert.deepEqual(measured.course.flat(),[]);
    assert.deepEqual(measured.arthouse.visible,['k11_arthouse_preview']);
    assert.equal(measured.salisbury.visible.includes('k11_arthouse_preview'),false);
    assert.equal(measured.harbour.visible.includes('k11_water_preview'),true);
    const [lo,hi]=measured.geomBounds.k11_musea_podium;
    assert(hi[0]-lo[0]>170&&hi[0]-lo[0]<180);
    assert(hi[2]-lo[2]>113&&hi[2]-lo[2]<121);
    assert(hi[1]>=37&&hi[1]<42);
    assert(measured.salisbury.calls<240);
    assert(measured.salisbury.triangles<560000);
    assert(measured.map.triangles<420000);
    await fs.writeFile(path.join(__dirname,'metrics.json'),JSON.stringify(measured,null,2));
    console.log(JSON.stringify(measured));
    const mobile=await browser.newPage({viewport:{width:400,height:560},deviceScaleFactor:1});
    await mobile.goto('http://127.0.0.1:8771/k11-musea-review/preview.html');
    for(const view of views){
      await mobile.evaluate(view=>window.show(view),view);
      await mobile.screenshot({path:path.join(__dirname,'mobile-'+view+'.png')});
    }
    const card=await browser.newPage({viewport:{width:400,height:400},deviceScaleFactor:1});
    await card.goto('http://127.0.0.1:8771/k11-musea-review/preview.html');
    await card.evaluate(()=>{
      document.querySelector('canvas').style.background='none';
      window.show('salisbury',{structureOnly:true,target:[1.5,15,9.5],span:218,frameWidth:218,phi:1.175});
    });
    await card.screenshot({path:path.join(__dirname,'thumbnail.png'),omitBackground:true});
  } finally {
    await browser.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
