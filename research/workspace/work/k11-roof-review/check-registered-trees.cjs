const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict'), fs=require('node:fs/promises'), path=require('node:path');
const spec='http://127.0.0.1:8774/k11-roof-review/preview-registered-trees.html';
const hosted='http://127.0.0.1:8765/';
const standard=[ "salisbury","entrance","harbour","portal","roofplan","roof","nature","arthouse" ];
const baseOptions={viewport:{width:1280,height:820},deviceScaleFactor:1};
function watch(page,errors){
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{
    if(msg.type()==='error'&&/WebGL|THREE|Shader/.test(msg.text())) errors.push(msg.text());
  });
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try {
    const errors=[];
    const before=await browser.newPage(baseOptions);
    const after=await browser.newPage(baseOptions);
    watch(before,errors);watch(after,errors);
    for(const [page,url] of [[before,spec+'?before'],[after,spec]]){
      await page.goto(url);await page.waitForFunction(()=>window.show&&document.querySelector('canvas'));
      await page.evaluate(()=>window.show("map",{target:[-6,13,1],theta:0,phi:.012,span:116,frameWidth:189,structureOnly:true}));
      await page.locator('canvas').screenshot({path:path.join(__dirname,(page===before?'before':'after')+'-plan-registered-trees.png')});
    }
    for(const view of ['roofplan','roof','nature','harbour','entrance']){
      await after.evaluate(view=>window.show(view),view);
      await after.locator('canvas').screenshot({path:path.join(__dirname,'registered-trees-'+view+'.png')});
    }
    const data=await after.evaluate(()=>({stats:window.modelStats,rays:window.raycastRoof()}));
    assert.deepEqual(data.stats.views,standard);
    assert.deepEqual(data.stats.errors,[]);
    assert.deepEqual(data.stats.course.flat(),[]);
    console.log(JSON.stringify(data));
    function raisedAt(index, min, max, name){
      const [y,part]=data.rays[index];
      assert.equal(part,name, `Unexpected group for roof probe ${index} at height ${y}`);
      assert(y>=min&&y<=max, `Unexpected height ${y} at roof probe ${index}`);
    }
    const garden='k11_7f_bohemian_garden', park='k11_8f_nature_discovery_park', setbacks='k11_setback_roof_planting';
    for(const i of [0,1,2,3,4]) raisedAt(i,30.33,30.50,garden);
    for(const i of [0,1,2,3,4]) assert.equal(data.rays[i][2],'a6ae79');
    raisedAt(5,32,33,garden);
    raisedAt(6,38,39,park);
    raisedAt(7,35.68,36.25,park);
    raisedAt(8,35.88,38.0,park);
    raisedAt(9,36.30,38.3,park);
    raisedAt(10,36.11,38.8,park);
    raisedAt(11,31.55,34,setbacks);
    raisedAt(12,36.1,36.2,setbacks);
    raisedAt(13,35.4,35.6,setbacks);
    raisedAt(14,35.4,36.6,setbacks);
    assert.notEqual(data.rays[15][2],'a6ae79');
    raisedAt(16,35.40,35.50,park);
    raisedAt(17,35.74,36.16,park);
    raisedAt(18,37.08,37.25,park);
    assert(data.stats.map.triangles<470000);
    await fs.writeFile(path.join(__dirname,'registered-trees-metrics.json'),JSON.stringify(data,null,2));
    if(process.argv.includes('draft')){
      assert.deepEqual(errors,[]);
      console.log('Model: both repositioned levels, lawn surface samples, conservatory, path, and map budgets passed.');
      await before.close();await after.close();
      return;
    }
    const card=await browser.newPage({viewport:{width:400,height:400},deviceScaleFactor:1});
    watch(card,errors);
    await card.goto(spec);
    await card.evaluate(()=>{
      document.querySelector('canvas').style.background='none';
      window.show('salisbury',{structureOnly:true,target:[1.5,15,9.5],span:218,frameWidth:218,phi:1.175});
    });
    await card.screenshot({path:path.join(__dirname,'../build-hong-kong/dist/thumbs/k11.png'),omitBackground:true});
    await card.close();await before.close();await after.close();
    const desktop=await browser.newPage({viewport:{width:1450,height:1000},reducedMotion:'reduce'});
    const phone=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1.2,reducedMotion:'reduce'});
    for(const [page,isPhone] of [[desktop,false],[phone,true]]){
      watch(page,errors);
      await page.goto(hosted+'?building=k11&view='+ (isPhone?'nature':'roof'));
      await page.locator('dialog[open] canvas').waitFor({timeout:25000});
      assert.equal(await page.locator('#model-name').innerText(),'K11 MUSEA');
      assert(!(await page.locator('#model-message').isVisible()));
      assert.equal(await page.locator('[data-model-view='+ (isPhone?'nature':'roof')+']').getAttribute('aria-pressed'),'true');
      for(const view of standard){
        await page.locator('[data-model-view='+view+']').click();
        assert.equal(await page.locator('[data-model-view='+view+']').getAttribute('aria-pressed'),'true');
        if(['roofplan','roof','nature'].includes(view)) await page.locator('#model-stage').screenshot({path:path.join(__dirname,(isPhone?'phone-registered-trees-':'website-registered-trees-')+view+'.png')});
      }
      assert(await page.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
      await page.locator('#close-model').click();
      assert.equal(await page.locator('.place').count(),Number(process.env.K11_EXPECTED_LANDMARKS??23));
      await page.waitForFunction(()=>document.querySelector('#map').dataset.ready==='true',{},{timeout:30000});
      await page.locator('[data-landmark=k11]').click();
      await page.locator('#inspect').click();
      await page.locator('dialog[open]').waitFor();
      assert.equal(await page.locator('#model-name').innerText(),'K11 MUSEA');
    }
    assert.deepEqual(errors,[]);
    console.log('Ground passage, pinpointed roof surfaces, eight site views, desktop and phone deep links, and map catalogue passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
