const { chromium } = require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs = require('node:fs/promises'), path = require('node:path'), assert = require('node:assert/strict');
const base = process.env.NAN_LIAN_SITE || 'http://127.0.0.1:8765/';
const views = ['garden','lotus','pavilion','zi','waterfall','tea','fragrance','mill','gate','link','night'];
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
  await page.goto(base+'?building=nanlian&view=garden');
  await page.locator('#model-stage canvas').waitFor({timeout:35000});
  assert.equal(await page.locator('#model-name').innerText(),'南蓮園池');
  if(await page.locator('#model-message').isVisible())await page.evaluate(()=>buildHongKongLandmark('nanlian'));
  assert(!await page.locator('#model-message').isVisible(),await page.locator('#model-message').textContent());
  assert.equal(await page.locator('[data-model-view=garden]').getAttribute('aria-pressed'),'true');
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
  assert.equal(await page.locator('.place').count(),34);
  await page.locator('[data-landmark=nanlian]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>window.QAP&&!window.QAMap.isMoving());
  const center=await page.evaluate(()=>[window.QAMap.getCenter().lng,window.QAMap.getCenter().lat]);
  assert(Math.abs(center[0]-114.20435)<.005&&Math.abs(center[1]-22.33942)<.005);
  const xy=await page.evaluate(isMobile=>{
    const s=HK_LANDMARKS.find(o=>o.id==='nanlian'),T=window.THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const a=(isMobile?new T.Vector3(-6.59,9.22,22.32):new T.Vector3(-6.59,9.22,22.32)).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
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
  assert.equal(await page.locator('#model-name').innerText(),'南蓮園池');
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try{
    const errors=[];
    const desk=await browser.newPage({viewport:{width:1280,height:950},deviceScaleFactor:1.25,reducedMotion:'reduce'});
    watch(desk,errors);await instrument(desk);await open(desk);await snapshots(desk,false);
    if(draft){assert.deepEqual(errors,[]);return;}
    const metrics=await desk.evaluate(()=>{
      const T=THREE,model=buildHongKongLandmark('nanlian'),atlas=buildHongKongLandmark('nanlian','map');
      model.updateMatrixWorld(true);
      const by=name=>model.getObjectByName('nan_lian_'+name);
      function geometries(obj){
        let triangles=0,meshes=0,points=0;
        obj.traverse(o=>{
          if(!o.isMesh)return;
          const a=o.geometry.attributes.position;
          if(!a.array.every(Number.isFinite)||o.instanceMatrix&&!o.instanceMatrix.array.every(Number.isFinite))throw new Error("non-finite geometry");
          triangles+=(o.geometry.index?.count??a.count)/3*(o.count??1);
          meshes++;points+=o.count??1;
        });
        return {triangles,meshes,placements:points};
      }
      function drop(object,x,z,y=40){
        const r=new T.Raycaster(new T.Vector3(x,y,z),new T.Vector3(0,-1,0));
        return r.intersectObject(object,true)[0]?.point.y??null;
      }
      const pools=['lotus','blue','millpool'].map((name,i)=>[name,drop(by(name+'_water'),...[[8.14,17.83],[81.3,54.6],[152.0,44.35]][i])]);
      const blockedIsland=drop(by('lotus_water'),-6.59,22.32);
      const pavilion=by('pavilion_of_absolute_perfection');
      const p=pavilion.position;
      const over=[drop(by('zi_bridge'),.46,9.1),drop(by('wu_bridge'),-12.03,31.75)];
      const height=drop(pavilion,p.x,p.z);
      const floor=drop(by('paved_paths'),14.0,3.19);
      const terrain=model.userData.nanLian;
      const wheel=by('working_waterwheel');
      const previous=wheel.rotation.x;
      model.userData.advancePreview(2.0);
      const rotation=wheel.rotation.x-previous;
      model.userData.setPreviewView('lotus');
      const lotusState=[by('lotus_reflection').visible,by('blue_reflection').visible,by('lotus_water').visible];
      model.userData.setPreviewView('tea');
      const teaState=[by('lotus_reflection').visible,by('blue_reflection').visible,by('blue_water').visible];
      model.userData.setPreviewView('night');
      const nightState=by('night_lights').visible;
      return {studio:geometries(model),atlas:geometries(atlas),pavilion:[p.x,p.z,height],
        pools,blockedIsland,over,floor,shore:terrain.ground(-7,22),rotation,lotusState,teaState,nightState};
    });
    console.log(JSON.stringify(metrics,null,2));
    assert.deepEqual(metrics.pavilion.slice(0,2),[-6.59,22.32]);
    assert(metrics.pavilion[2]>11.34&&metrics.pavilion[2]<11.55);
    assert(metrics.pools.every(([,y],i)=>y!==null&&Math.abs(y-[.03,-1,.04][i])<1e-6));
    assert.equal(metrics.blockedIsland,null);
    assert(metrics.over[0]>2.1&&metrics.over[1]>1.1);
    assert(Math.abs(metrics.shore-.69)<1e-8);
    assert(metrics.rotation< -1.05);
    assert.deepEqual(metrics.lotusState,[true,false,false]);
    assert.deepEqual(metrics.teaState,[false,true,false]);
    assert.equal(metrics.nightState,true);
    const stage=desk.locator('#model-stage canvas');
    await desk.locator('[data-model-view=lotus]').click();
    const box=await stage.boundingBox(),before=await stage.screenshot();
    await desk.mouse.move(box.x+box.width*.56,box.y+box.height*.59);
    await desk.mouse.down();
    await desk.mouse.move(box.x+box.width*.69,box.y+box.height*.65,{steps:5});
    await desk.mouse.up();
    assert.notDeepEqual(await stage.screenshot(),before);
    await pick(desk,false);
    const phone=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1.6,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    watch(phone,errors);await instrument(phone);await open(phone);await snapshots(phone,true);await pick(phone,true);
    const live=await browser.newPage({viewport:{width:1050,height:850},deviceScaleFactor:1});
    watch(live,errors);
    await live.goto(base+'?building=nanlian&view=mill');
    await live.locator('#model-stage canvas').waitFor({timeout:35000});
    const animation=live.locator('#model-stage canvas');
    const first=await animation.screenshot(),next=await animation.screenshot();
    assert.notDeepEqual(first,next,'Expected live waterwheel motion');
    await live.goto(base+'?building=taio&view=creek');
    await live.locator('#model-stage canvas').waitFor({timeout:35000});
    assert.equal(await live.locator('#model-name').innerText(),'大澳涌棚屋與大涌橋');
    assert(!await live.locator('#model-message').isVisible());
    await live.locator('#model-stage').screenshot({path:path.join(__dirname,'tai-o-water-regression.png')});
    assert.deepEqual(errors,[]);
    const thumb=await desk.evaluate(()=>{
      const T=THREE,model=buildHongKongLandmark('nanlian','map'),scene=new T.Scene();
      scene.background=new T.Color('#31464a');
      const sun=new T.DirectionalLight('#ffedcf',2.45);
      sun.position.set(-67,96,92);
      scene.add(model,sun,new T.HemisphereLight('#e9eff2','#72635a',2.4));
      const camera=new T.OrthographicCamera(-22,22,13.45,-13.45,.01,500);
      camera.position.set(-35,25,74);camera.lookAt(-6,3.9,22.3);
      const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
      renderer.setSize(440,269);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
      renderer.render(scene,camera);const result=renderer.domElement.toDataURL().split(',')[1];renderer.dispose();return result;
    });
    await fs.writeFile(path.resolve(__dirname,'../build-hong-kong/dist/thumbs/nanlian.png'),Buffer.from(thumb,'base64'));
    console.log('11 views at both sizes, movement, two map selections and Tai O reflection regression passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
