const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const host='http://127.0.0.1:8765/';
const id='hopewell';
const prefs=['overlook','street','escalators','hillside','kennedy','lobby','lift','cabin','crown','roof','restaurant','revolve','night'];
async function instrument(page){
  await page.addInitScript(()=>{
    let lib,builder;
    Object.defineProperty(window,'maplibregl',{configurable:true,set(original){
      class Capture extends original.Map {
        constructor(options){super(options); window.hcQAmap=this;}
        addLayer(layer,before){
          if(layer.id==='landmark-models'){
            const latest=layer.render;
            layer.render=function(gl,matrix){window.hcQAprojection=Array.from(matrix);return latest.call(this,gl,matrix);};
          }
          return super.addLayer(layer,before);
        }
      }
      lib={...original,Map:Capture};
    },get(){return lib;}});
    Object.defineProperty(window,'buildHopewellCentre',{configurable:true,set(factory){
      builder=(detail='studio')=>{
        const value=factory(detail);
        if(detail==='studio')window.hcQAmodel=value;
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
  await page.waitForFunction(()=>document.querySelector('#map').dataset.ready==='true'&&window.hcQAprojection,{},{timeout:35000});
  assert.equal(await page.locator('.place').count(),36);
  await page.locator('[data-landmark=hopewell]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>window.hcQAprojection&&!window.hcQAmap.isMoving());
  const probe=await page.evaluate(mobile=>{
    const entry=HK_LANDMARKS.find(place=>place.id==='hopewell'),t=THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(entry.coordinates,0);
    const scale=c.meterInMercatorCoordinateUnits();
    const matrix=new t.Matrix4().fromArray(window.hcQAprojection);
    const map=window.hcQAmap.getCanvas(),r=map.getBoundingClientRect();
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
  assert.equal(await page.locator('#model-name').innerText(),'合和中心');
}
async function checks(page){
  const model=await page.evaluate(()=>{
    const T=THREE,studio=window.hcQAmodel,atlas=buildHongKongLandmark('hopewell','map'),spec=studio.userData.hopewellSpec;
    studio.userData.setPreviewView('overlook');studio.updateMatrixWorld(true);
    const named=n=>studio.getObjectByName('hopewell_'+n);
    const tower=named('cylindrical_tower'),ribs=named('precast_ribs');
    const pool=named('raised_pool'),podium=named('podium');
    const approach=named('kennedy_road_entry'),entrance=named('queens_road_entrance');
    const set=(x,y,z)=>new T.Vector3(x,y,z);
    function trace(obj,start,end){
      const delta=end.clone().sub(start);
      const ray=new T.Raycaster(start,delta.clone().normalize(),0,delta.length());
      return ray.intersectObject(obj,true).map(({object,point})=>[object.parent.name,point.toArray()]);
    }
    const poolCenter=trace(pool,set(0,230,0),set(0,216,0))[0]?.[1][1];
    const poolRim=trace(pool,set(7.1,230,0),set(7.1,217,0))[0]?.[1][1];
    const roofCoat=trace(tower,set(13,230,1.4),set(13,213,1.4))[0]?.[1][1];
    const opening=trace(entrance,set(22.69,1.65,-38),set(22.69,1.65,-22.9));
    const aboveSteps=trace(podium,set(26.44,11.42,-12.5),set(26.44,10.0,-12.5));
    const driveway=trace(approach,set(-16,56,35),set(-16,32,35));
    const approachFloor=driveway.find(hit=>hit[1][1]<48.3)?.[1][1]??null;
    const openDropoff=trace(approach,set(-12.93,48.39,40.2),set(-13.6,48.39,25.19));
    function inspect(root){
      let triangles=0,meshes=0;
      root.traverse(m=>{
        if(!m.isMesh) return;
        if(!m.geometry.attributes.position.array.every(Number.isFinite)||
          m.instanceMatrix&&!m.instanceMatrix.array.every(Number.isFinite)) throw new Error(m.name+' has non-finite vertices');
        triangles+=(m.geometry.index?.count??m.geometry.attributes.position.count)/3*(m.count??1);meshes++;
      });
      return {triangles,meshes};
    }
    const radius=(new T.Box3().setFromObject(ribs)).getSize(set(0,0,0)).x*.5;
    const cabin1=named('glass_cabin_1'),cabin2=named('glass_cabin_2'),deck=named('revolving_table_ring'),core=named('62f_fixed_service_core');
    studio.userData.setPreviewView('lift');studio.userData.advancePreview(0);
    const liftStart=[cabin1.position.y,cabin2.position.y];
    studio.userData.advancePreview(9);const liftEnd=[cabin1.position.y,cabin2.position.y];
    studio.userData.setPreviewView('revolve');studio.userData.advancePreview(6);
    const rot=[deck.rotation.y,core.rotation.y,named('62f_window_shell').visible];
    studio.userData.setPreviewView('restaurant');
    const revert=[deck.rotation.y,named('62f_window_shell').visible];
    return {studio:inspect(studio),atlas:inspect(atlas),spec,finCount:ribs.children.length,radius,poolCenter,poolRim,
      roofCoat,opening,aboveSteps,approachFloor,openDropoff,liftStart,liftEnd,rot,revert};
  });
  console.log(JSON.stringify(model,null,2));
  await fs.writeFile(path.join(__dirname,'model-checks.json'),JSON.stringify(model,null,2));
  assert.equal(model.finCount,48);
  assert(model.radius>22.80&&model.radius<22.91);
  assert(Math.abs(model.poolCenter-model.spec.poolSurface)<.01);
  assert(Math.abs(model.poolRim-model.spec.poolRim)<.05);
  assert(Math.abs(model.roofCoat-model.spec.crownTop)<.033);
  assert.deepEqual(model.opening,[]);
  assert.deepEqual(model.aboveSteps,[]);
  assert(Math.abs(model.approachFloor-model.spec.level17)<.013);
  assert.deepEqual(model.openDropoff,[]);
  assert(model.liftEnd[0]-model.liftStart[0]>129);
  assert(model.liftStart[1]-model.liftEnd[1]>129);
  assert.deepEqual(model.rot,[1.26,0,false]);
  assert.deepEqual(model.revert,[0,true]);
  assert(model.atlas.triangles<250000);
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  const errors=[];
  try{
    for(const mobile of [false,true]){
      const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1400,height:980},
        hasTouch:mobile,isMobile:mobile,deviceScaleFactor:mobile?1.2:1,reducedMotion:'reduce'});
      watch(page,errors);await instrument(page);
      await page.goto(host+'?building=hopewell&view=roof');
      await page.locator('#model-stage canvas').waitFor({timeout:30000});
      assert.equal(await page.locator('[data-model-view=roof]').getAttribute('aria-pressed'),'true');
      assert(!(await page.locator('#model-message').isVisible()));
      assert.deepEqual(await page.locator('[data-model-view]').evaluateAll(s=>s.map(x=>x.dataset.modelView)),prefs);
      if(!mobile)await checks(page);
      await mapPick(page,mobile);await page.close();
    }
    const motion=await browser.newPage({viewport:{width:1430,height:960},reducedMotion:'no-preference'});
    watch(motion,errors); await instrument(motion);
    await motion.goto(host+'?building=hopewell&view=lift');
    await motion.locator('[data-model-view=lift][aria-pressed=true]').waitFor();
    await motion.waitForFunction(()=>window.hcQAmodel?.getObjectByName('hopewell_glass_cabin_1').position.y>49);
    await motion.locator('[data-model-view=revolve]').click();
    await motion.waitForFunction(()=>window.hcQAmodel?.getObjectByName('hopewell_revolving_table_ring').rotation.y>.18);
    await motion.locator('[data-model-view=crown]').click();
    assert.equal(await motion.evaluate(()=>hcQAmodel.getObjectByName('hopewell_revolving_table_ring').rotation.y),0);
    await motion.close();
    const thumb=await browser.newPage({viewport:{width:400,height:400},deviceScaleFactor:1,reducedMotion:'reduce'});
    watch(thumb,errors);await thumb.goto(host+'?building=hopewell&view=overlook');
    await thumb.locator('#model-stage canvas').waitFor();
    await thumb.evaluate(()=>{
      const T=THREE,model=buildHongKongLandmark('hopewell','map'),scene=new T.Scene();
      scene.add(model,new T.HemisphereLight(0xe4edf7,0x727267,2.22));
      const light=new T.DirectionalLight(0xffead5,2.22);
      light.position.set(-118,232,127);scene.add(light);
      const rf=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
      rf.outputColorSpace=T.SRGBColorSpace;rf.toneMapping=T.ACESFilmicToneMapping;rf.toneMappingExposure=1.17;
      rf.setSize(400,400);document.body.replaceChildren(rf.domElement);document.body.style.background='transparent';
      const camera=new T.OrthographicCamera(-125,125,125,-125,.1,2500);
      const target=new T.Vector3(1.8,106,2);
      camera.position.copy(target).add(new T.Vector3().setFromSphericalCoords(900,1.32,-2.44));
      camera.lookAt(target);rf.render(scene,camera);rf.domElement.id='hopewell-thumb';
    });
    await thumb.locator('#hopewell-thumb').screenshot({path:path.join(__dirname,'../build-hong-kong/dist/thumbs/hopewell.png'),omitBackground:true});
    assert.deepEqual(errors,[]);
    console.log('Verified 48 fins, street and high drop-off access, crown and pool, actual desktop/mobile map selection, and both browser animations.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
