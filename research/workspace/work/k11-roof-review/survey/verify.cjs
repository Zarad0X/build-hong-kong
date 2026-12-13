const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs/promises');
const review='http://127.0.0.1:8774/k11-roof-review/survey/review.html';
const studio='http://127.0.0.1:8765/';
const roofViews=['roofplan','roof','nature'];
const views=['salisbury','entrance','harbour','portal',...roofViews,'arthouse'];
const probes=[
  {name:'main lawn',at:[-15.4,2.1],range:[30.37,30.4],group:'k11_7f_bohemian_garden'},
  {name:'west lawn clear',at:[-27.2,.3],range:[30.37,30.4],group:'k11_7f_bohemian_garden'},
  {name:'cafe lawn',at:[-2.9,23.24],range:[30.44,30.49],group:'k11_7f_cafe_planting'},
  {name:'west 7F planted cap',at:[-24.3,-14.2],range:[32.77,32.85],group:'k11_7f_bohemian_garden'},
  {name:'east 7F planted cap',at:[16.9,-14.8],range:[32.96,33.03],group:'k11_7f_bohemian_garden'},
  {name:'8F west planted cap',at:[47.2,5.8],range:[38.66,38.74],group:'k11_8f_green_service_roofs'},
  {name:'8F raised long green roof',at:[53.83,-4.29],range:[38.4,38.46],group:'k11_8f_green_service_roofs'},
  {name:'8F greenhouse',at:[61.6,-2.7],range:[38.23,38.55],group:'k11_8f_nature_discovery_park'},
  {name:'8F crop row east of greenhouse',at:[71.81,-4.59],range:[35.50,36.15],group:'k11_8f_east_crop_garden'},
  {name:'8F scalloped crop lawn east of greenhouse',at:[73.20,-3.1],range:[35.49,35.56],group:'k11_8f_east_crop_garden'},
  {name:'landward gap between walls',at:[57.52,-16.9],range:[35.40,35.54],group:'k11_8f_nature_discovery_park'},
  {name:'glazed playground gallery',at:[1.21,-7.97],range:[33.0,33.4],group:'k11_7f_playground_planting'},
  {name:'playground oval island',at:[14.05,-5.49],range:[30.60,31.21],group:'k11_7f_playground_planting'},
  {name:'playground walkway around the island',at:[14.80,-3.15],range:[30.30,30.40],group:'k11_7f_playground_planting'},
  {name:'coffee terrace small lawn',at:[-34.5,18.75],range:[30.42,30.56],group:'k11_7f_cafe_planting'},
  {name:'coffee terrace mature tree',at:[-27.81,19.56],range:[31.95,34.4],group:'k11_7f_cafe_planting'},
  {name:'harbour terrace skylight',at:[-4.05,41.56],range:[31.58,31.70],group:'k11_harbour_terrace_planting'},
  {name:'harbour terrace planting beyond the skylight',at:[12.92,46.04],range:[31.66,32.35],group:'k11_harbour_terrace_planting'},
  {name:'east skylight planting',at:[79.53,-11.1],range:[36.25,39.1],group:'k11_8f_skylight_planting'},
  {name:'east skylight',at:[82,-.3],range:[36,36.24],group:'k11_8f_nature_discovery_park'},
  {name:'west landward garden',at:[50.60,-17.62],range:[36.20,39.9],group:'k11_8f_landward_woodland_gardens'},
  {name:'east landward garden',at:[65.86,-16.62],range:[36.35,41.30],group:'k11_8f_landward_woodland_gardens'},
  {name:'former raised sea-side garden now open paving',at:[53.5,7],range:[35.40,35.54],group:'k11_8f_nature_discovery_park'}
];
function watch(page,errors){
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{ if(m.type()==='error'&&/WebGL|THREE|Shader/.test(m.text())) errors.push(m.text()); });
}
async function capture(page,name){await page.locator('canvas').first().screenshot({path:path.join(__dirname,name+'.png')});}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  const errors=[];
  try {
    const rasters=[['harbour-plan',{target:[-3,31.31,42.5],theta:0,phi:.002,span:31,frameWidth:62}],
      ['eighth-plan',{target:[64,36,-3],theta:0,phi:.002,span:49,frameWidth:71}],
      ['seventh-plan',{target:[-11,31,6],theta:0,phi:.002,span:63,frameWidth:93}],
      ['overview',{target:[3,25,0],theta:0,phi:.002,span:105,frameWidth:178,structureOnly:true}]];
    const rendered=[];
    for(const before of [true,false]){
      const page=await browser.newPage({viewport:{width:1280,height:860},deviceScaleFactor:1});
      watch(page,errors);
      await page.goto(review+(before?'?before':''));
      await page.waitForFunction(()=>typeof window.show==='function'&&document.querySelector('canvas'));
      for(const [name,camera] of rasters){
        await page.evaluate(camera=>window.show('roofplan',camera),camera);
        await capture(page,'survey-'+(before?'before-':'after-')+name);
      }
      if(!before){
        for(const view of ['roof','nature','harbour']){
          await page.evaluate(view=>window.show(view),view);
          await capture(page,'survey-after-'+view);
        }
        const data=await page.evaluate(probes=>{
          const roof=window.reviewModel.getObjectByName('k11_musea_podium');
          window.reviewModel.updateMatrixWorld(true);
          const rays=probes.map(({name,at:[x,z],group})=>{
            const ray=new THREE.Raycaster(new THREE.Vector3(x,72,z),new THREE.Vector3(0,-1,0));
            const hit=ray.intersectObject(roof,true)[0];
            let ancestor=hit?.object;
            while(ancestor&&ancestor.name!==group) ancestor=ancestor.parent;
            return {name,at:[x,z],height:hit?.point.y,match:!!ancestor,actual:hit?.object.parent.name,
              color:hit?.object.material?.color?.getHexString()};
          });
          window.show('map',{target:[-1,25,1.5],theta:0,phi:.49,span:110,frameWidth:210});
          return {rays,mapTriangles:window.modelStats.map.triangles,errors:window.modelStats.errors,course:window.modelStats.course};
        },probes);
        console.log(JSON.stringify(data,null,2));
        await fs.writeFile(path.join(__dirname,'survey-metrics.json'),JSON.stringify(data,null,2));
        if(!process.argv.includes('draft')){
          for(const [i,probe] of probes.entries()){
            const result=data.rays[i];
            assert(result.match,probe.name+' hit '+result.actual);
            assert(result.height>=probe.range[0]&&result.height<=probe.range[1],probe.name+' got '+result.height);
          }
          assert(data.mapTriangles<470000);
          assert.deepEqual(data.errors,[]);
          assert.deepEqual(data.course.flat(),[]);
        }
      }
      await page.close();
    }
    if(process.argv.includes('draft')){
      assert.deepEqual(errors,[]);
      return;
    }
    for(const isPhone of [false,true]){
      const options=isPhone?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1.2}:
        {viewport:{width:1450,height:1000},deviceScaleFactor:1};
      const page=await browser.newPage({...options,reducedMotion:'reduce'});
      watch(page,errors);
      await page.goto(studio+'?building=k11&view=nature');
      await page.locator('dialog[open] canvas').waitFor({timeout:25000});
      assert.equal(await page.locator('#model-name').innerText(),'K11 MUSEA');
      assert(!(await page.locator('#model-message').isVisible()));
      assert.equal(await page.locator('[data-model-view=nature]').getAttribute('aria-pressed'),'true');
      for(const view of views){
        const button=page.locator('[data-model-view='+view+']');
        await button.click();
        assert.equal(await button.getAttribute('aria-pressed'),'true');
        if(roofViews.includes(view)) await page.locator('#model-stage').screenshot({
          path:path.join(__dirname,(isPhone?'survey-phone-':'survey-site-')+view+'.png')});
      }
      assert(await page.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
      await page.locator('#close-model').click();
      assert.equal(await page.locator('.place').count(),36);
      await page.waitForFunction(()=>document.querySelector('#map').dataset.ready==='true',{},{timeout:30000});
      await page.locator('[data-landmark=k11]').click();
      await page.locator('#inspect').click();
      await page.locator('dialog[open]').waitFor();
      assert.equal(await page.locator('#model-name').innerText(),'K11 MUSEA');
      await page.close();
      rendered.push(isPhone?'mobile':'desktop');
    }
    assert.deepEqual(errors,[]);
    console.log('Passed',probes.length,'roof control points,',views.length,'presets on',rendered.join(' and '),'and map re-entry.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
