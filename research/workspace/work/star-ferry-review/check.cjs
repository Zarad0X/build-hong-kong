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
    const errors=[];
    const desk=await browser.newPage({viewport:{width:1280,height:950},deviceScaleFactor:1.25,reducedMotion:'reduce'});
    watch(desk,errors);await instrument(desk);await open(desk);await snapshots(desk,false);
    if(draft){assert.deepEqual(errors,[]);return;}
    const metrics=await desk.evaluate(()=>{
      const T=THREE,s=buildHongKongLandmark('ferry'),lite=buildHongKongLandmark('ferry','map');
      s.updateMatrixWorld(true);
      const by=n=>s.getObjectByName('star_ferry_'+n);
      function geometries(model){
        let triangles=0,meshes=0;
        model.traverse(o=>{
          if(!o.isMesh)return;
          if(!o.geometry.attributes.position.array.every(Number.isFinite)||
            o.instanceMatrix&&!o.instanceMatrix.array.every(Number.isFinite))throw new Error('non-finite vertex/instance');
          triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);meshes++;
        });
        return {triangles,meshes};
      }
      function drop(ob,x,z,y=20){
        const ray=new T.Raycaster(new T.Vector3(x,y,z),new T.Vector3(0,-1,0));
        return ray.intersectObject(ob,true)[0]?.point.y??null;
      }
      const {base,upper,roof,west,east,ferry}=s.userData.starFerry;
      const roofs=[west,east].map((q,i)=>drop(by(i?'east_roof':'west_roof'),q.x,q.curve+3));
      const openBetween=drop(by('pier_structure'),3,34.3);
      const hull=by('double_ended_hull'),bounds=new T.Box3();
      hull.traverse(mesh=>{
        if(!mesh.isMesh||mesh.isInstancedMesh)return;
        mesh.geometry.computeBoundingBox();
        bounds.union(mesh.geometry.boundingBox);
      });
      const dims=[bounds.max.z-bounds.min.z,bounds.max.x-bounds.min.x];
      const boat=by('northern_star'),boardHeights=[
        drop(by('lower_deck'),ferry.x,ferry.z+3),
        drop(by('upper_deck'),ferry.x,ferry.z+3),
        drop(by('vessel_roof'),ferry.x,ferry.z+3)
      ];
      const float=by('east_double_deck_pontoon'),rampLevels=[drop(float,40.34,59.32,2.4),drop(float,40.34,59.32,4.37)];
      const before=boat.position.clone();
      s.userData.setPreviewView('departure');s.userData.advancePreview(6.7);
      const moved=boat.position.toArray();
      s.userData.setPreviewView('berth');
      const berthHidden=!boat.visible;
      s.userData.setPreviewView('harbour');const restored=boat.position.distanceTo(before);
      const land=drop(by('landward_streets'),66,-48);
      return {
        studio:geometries(s),atlas:geometries(lite),frames:[base,upper,roof],
        roofs,wingOffset:east.curve-west.curve,wingSpacing:east.x-west.x,openBetween,
        dims,boatDecks:boardHeights,rampLevels,moved,berthHidden,restored,land
      };
    });
    console.log(JSON.stringify(metrics,null,2));
    assert(metrics.roofs.every(y=>Math.abs(y-metrics.frames[2])<.01));
    assert(Math.abs(metrics.wingOffset-12.87)<.008);
    assert(Math.abs(metrics.wingSpacing-75.58)<.008);
    assert.equal(metrics.openBetween,null);
    assert(metrics.dims.every((n,i)=>Math.abs(n-[35.63,8.57][i])<.003));
    assert(metrics.boatDecks.every((n,i)=>Math.abs(n-[1.38,3.73,6.074][i])<.031));
    assert(metrics.rampLevels.every((n,i)=>Math.abs(n-[1.42,3.77][i])<.09));
    assert(metrics.moved[0]<18&&metrics.moved[2]>95);
    assert.equal(metrics.berthHidden,true);
    assert.equal(metrics.restored,0);
    assert(Math.abs(metrics.land-2.443)<.08);
    const stage=desk.locator('#model-stage canvas');
    await desk.locator('[data-model-view=harbour]').click();
    const bounds=await stage.boundingBox(),before=await stage.screenshot();
    await desk.mouse.move(bounds.x+bounds.width*.56,bounds.y+bounds.height*.58);
    await desk.mouse.down();
    await desk.mouse.move(bounds.x+bounds.width*.69,bounds.y+bounds.height*.65,{steps:5});
    await desk.mouse.up();
    assert.notDeepEqual(await stage.screenshot(),before);
    await pick(desk,false);
    const phone=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1.6,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    watch(phone,errors);await instrument(phone);await open(phone);await snapshots(phone,true);await pick(phone,true);
    const animationPage=await browser.newPage({viewport:{width:1280,height:950},deviceScaleFactor:1.25});
    watch(animationPage,errors);
    await animationPage.goto(base+'?building=ferry&view=departure');
    const animation=animationPage.locator('#model-stage canvas');
    await animation.waitFor({timeout:35000});
    const initial=await animation.screenshot();
    await new Promise(done=>setTimeout(done,5800));
    await animation.screenshot({path:path.join(__dirname,'underway.png')});
    assert.notDeepEqual(initial,await animation.screenshot());
    assert.deepEqual(errors,[]);
    const png=await desk.evaluate(()=>{
      const T=THREE,model=buildHongKongLandmark('ferry','map'),scene=new T.Scene();
      scene.background=new T.Color('#28565d');
      const sun=new T.DirectionalLight('#ffefd2',2.43);
      sun.position.set(-67,96,92);
      scene.add(model,sun,new T.HemisphereLight('#e9eff2','#72635a',2.18));
      const cam=new T.OrthographicCamera(-71,71,43.4,-43.4,.1,500);
      cam.position.set(-59,99,169);cam.lookAt(13,5.8,37);
      const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
      renderer.setSize(450,275);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.13;
      renderer.render(scene,cam);const result=renderer.domElement.toDataURL().split(',')[1];renderer.dispose();return result;
    });
    await fs.writeFile(path.resolve(__dirname,'../build-hong-kong/dist/thumbs/ferry.png'),Buffer.from(png,'base64'));
    console.log('11 views on desktop and phone, both map selections, surveyed dimensions, and departure animation passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
