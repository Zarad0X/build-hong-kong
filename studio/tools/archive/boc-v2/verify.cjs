// Run with Playwright on NODE_PATH. Pass a locally served site or the deployed root.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const host=process.argv[2]||'http://127.0.0.1:8877/';
const id='boc';
const prefs='orbit harbour facet upward joint crown street arch hall pool south night'.split(' ');
async function instrument(page){
  await page.addInitScript(()=>{
    let lib,builder;
    Object.defineProperty(window,'maplibregl',{configurable:true,set(original){
      class Capture extends original.Map {
        constructor(options){super(options); window.bocQAmap=this;}
        addLayer(layer,before){
          if(layer.id==='landmark-models'){
            const latest=layer.render;
            layer.render=function(gl,matrix){window.bocQAprojection=Array.from(matrix);return latest.call(this,gl,matrix);};
          }
          return super.addLayer(layer,before);
        }
      }
      lib={...original,Map:Capture};
    },get(){return lib;}});
    Object.defineProperty(window,'buildBankOfChina',{configurable:true,set(factory){
      builder=(detail='studio')=>{
        const value=factory(detail);
        if(detail==='studio')window.bocQAmodel=value;
        return value;
      };
    },get(){return builder;}});
  });
}
function watch(page,errors){
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error'&&/Shader|WebGL|THREE/.test(m.text()))errors.push(m.text());});
}
async function mapPick(page,mobile){
  await page.locator('#close-model').click();
  await page.waitForFunction(()=>document.querySelector('#map').dataset.ready==='true'&&window.bocQAprojection,{},{timeout:35000});
  assert.equal(await page.locator('.place').count(),await page.evaluate(()=>HK_LANDMARKS.length));
  await page.locator('[data-landmark=boc]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>window.bocQAprojection&&!window.bocQAmap.isMoving());
  const probe=await page.evaluate(mobile=>{
    const entry=HK_LANDMARKS.find(place=>place.id==='boc'),t=THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(entry.coordinates,0);
    const scale=c.meterInMercatorCoordinateUnits();
    const matrix=new t.Matrix4().fromArray(window.bocQAprojection);
    const map=window.bocQAmap.getCanvas(),r=map.getBoundingClientRect();
    for(const h of [mobile?132:156,107,177,84,69,57,204]){
      const p=new t.Vector3(c.x,c.y,(h+.7)*scale).applyMatrix4(matrix);
      const x=r.left+(p.x+1)*r.width/2,y=r.top+(1-p.y)*r.height/2;
      const node=document.elementFromPoint(x,y);
      if(node===map) return {x,y,h};
    }
    return {x:null,y:null};
  },mobile);
  console.log('Projected tower pick',mobile?'mobile':'desktop',probe);
  assert(probe.x!==null);
  if(mobile)await page.touchscreen.tap(probe.x,probe.y);
  else{
    await page.mouse.move(probe.x,probe.y);
    await page.locator('#map.has-building-hover').waitFor({timeout:10000});
    await page.mouse.click(probe.x,probe.y);
  }
  await page.locator('dialog[open]').waitFor({timeout:10000});
  assert.equal(await page.locator('#model-name').innerText(),'中銀大廈');
}
async function checks(page,mobile) {
  const info=await page.evaluate(()=>{
    const T=THREE,m=bocQAmodel,atlas=buildHongKongLandmark('boc','map');
    function inspect(r){
      let triangles=0;const invalid=[];
      r.traverse(o=>{
        if(!o.isMesh)return;
        const geo=o.geometry;
        if(!geo.attributes.position.array.every(Number.isFinite))invalid.push(o.name);
        if(o.isInstancedMesh&&!o.instanceMatrix.array.every(Number.isFinite))invalid.push(o.name);
        triangles+=(geo.index||geo.attributes.position).count/3*(o.isInstancedMesh?o.count:1);
      });
      return {triangles,invalid};
    }
    m.updateMatrixWorld(true);
    const roofs=[];
    m.traverse(o=>{if(o.name==='sloping_glass')roofs.push(new T.Box3().setFromObject(o).max.y)});
    const door=new T.Raycaster(new T.Vector3(0,2,-32),new T.Vector3(0,0,1),0,21);
    const through=door.intersectObject(m.getObjectByName('garden_road_portal'),true);
    return {atlas:inspect(atlas),studio:inspect(m),roofs,obstructions:through.length,top:new T.Box3().setFromObject(m).max.y};
  });
  console.log(mobile?'mobile':'desktop',JSON.stringify(info));
  assert.deepEqual(info.studio.invalid,[]);assert.deepEqual(info.atlas.invalid,[]);
  assert.equal(info.obstructions,0);assert.deepEqual(info.roofs,[105,210,315,157.5]);
  assert(Math.abs(info.top-367.4)<.02 && info.atlas.triangles<info.studio.triangles);
  for(const name of prefs){
    const button=page.locator('[data-model-view='+name+']');
    if(mobile)await button.tap();else await button.click();
    assert.equal(await button.getAttribute('aria-pressed'),'true');
    assert(!(await page.locator('#model-message').isVisible()));
    if(process.env.QA_DIR)await page.locator('#model-stage').screenshot({path:path.join(process.env.QA_DIR,(mobile?'m-':'d-')+name+'.jpg')});
  }
  await page.locator('[data-model-view=orbit]').click();
  for(const value of [50,100,0]){
    const result=await page.evaluate(n=>{
      const input=document.querySelector('#separation');input.value=String(n);input.dispatchEvent(new Event('input'));
      const shafts=bocQAmodel.children.filter(o=>o.name.endsWith('_shaft'));
      return [shafts.map(s=>s.position.length()),shafts.every(s=>s.getObjectByName('split_face').visible===(n>0))];
    },value);
    assert.deepEqual(result,[[1,1,1,1].map(()=>.42*value),true]);
  }
  await mapPick(page,mobile);
  for(const place of ['mplus','hsbc','ifc','boc']){
    await page.locator('#close-model').click();
    await page.locator('[data-landmark='+place+']').click();
    await page.locator('#inspect').click();
    await page.locator('#inspector[open]').waitFor();
    assert(!(await page.locator('#model-message').isVisible()));
  }
  assert.equal(await page.locator('#model-name').innerText(),'中銀大廈');
  assert.equal(await page.locator('#separation').inputValue(),'0');
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  const errors=[];
  try{
    for(const mobile of [false,true]){
      const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1400,height:980},hasTouch:mobile,isMobile:mobile,deviceScaleFactor:mobile?1.2:1,reducedMotion:'reduce'});
      watch(page,errors);await instrument(page);
      await page.goto(host+'?building=boc&view=arch',{waitUntil:'domcontentloaded'});
      await page.locator('[data-model-view=arch][aria-pressed=true]').waitFor({timeout:20000});
      assert.deepEqual(await page.locator('[data-model-view]').evaluateAll(s=>s.map(x=>x.dataset.modelView)),prefs);
      await checks(page,mobile);await page.close();
    }
    assert.deepEqual(errors,[]);
    console.log('Passed all views, entry, tiers, split, pick, eviction and re-entry.');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1;});
