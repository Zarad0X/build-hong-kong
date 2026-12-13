const { chromium } = require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs = require('node:fs/promises'), path = require('node:path'), assert = require('node:assert/strict');
const base = process.env.TSING_SITE || 'http://127.0.0.1:8765/';
const views = ['orbit','elevation','mawan','tsingyi','tower','saddle','road','under','rail','section','night'];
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
  await page.goto(base+'?building=tsingma&view=orbit');
  await page.locator('#model-stage canvas').waitFor({timeout:35000});
  assert.equal(await page.locator('#model-name').innerText(),'青馬大橋');
  if(await page.locator('#model-message').isVisible())await page.evaluate(()=>buildHongKongLandmark('tsingma'));
  assert(!await page.locator('#model-message').isVisible(),await page.locator('#model-message').textContent());
  assert.equal(await page.locator('[data-model-view=orbit]').getAttribute('aria-pressed'),'true');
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
  assert.equal(await page.locator('.place').count(),33);
  await page.locator('[data-landmark=tsingma]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>window.QAP&&!window.QAMap.isMoving());
  const center=await page.evaluate(()=>[window.QAMap.getCenter().lng,window.QAMap.getCenter().lat]);
  assert(Math.abs(center[0]-114.074050687675)<.005&&Math.abs(center[1]-22.351118269567)<.005);
  const xy=await page.evaluate(isMobile=>{
    const s=HK_LANDMARKS.find(o=>o.id==='tsingma'),T=window.THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const a=(isMobile?new T.Vector3(35,75.4,8.8):new T.Vector3(35,75.4,8.8)).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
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
  assert.equal(await page.locator('#model-name').innerText(),'青馬大橋');
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try{
    const errors=[];
    const desk=await browser.newPage({viewport:{width:1280,height:950},deviceScaleFactor:1.25,reducedMotion:'reduce'});
    watch(desk,errors);await instrument(desk);await open(desk);await snapshots(desk,false);
    if(draft){assert.deepEqual(errors,[]);return;}
    const metrics=await desk.evaluate(()=>{
      const T=THREE,s=buildHongKongLandmark('tsingma'),lite=buildHongKongLandmark('tsingma','map');
      s.updateMatrixWorld(true);
      const by=n=>s.getObjectByName('tsingma_'+n);
      function geometry(model){
        let triangles=0,meshes=0;
        model.traverse(o=>{
          if(!o.isMesh)return;
          if(!o.geometry.attributes.position.array.every(Number.isFinite))throw new Error('Non-finite mesh');
          if(o.isInstancedMesh&&!o.instanceMatrix.array.every(Number.isFinite))throw new Error('Non-finite instance');
          triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);meshes++;
        });
        return {triangles,meshes};
      }
      function drop(ob,x,z,y=240){
        const r=new T.Raycaster(new T.Vector3(x,y,z),new T.Vector3(0,-1,0));
        return r.intersectObject(ob,true)[0]?.point.y??null;
      }
      const {maWan,tsingYi,eastEnd,westEnd,saddle,sag,mainCable,supports,airSlot,hangers,westHangers,upper,cableY,trackCentres}=s.userData.tsingMa;
      const centerX=2.1,R=by('upper_carriageways'),lower=by('railway_and_lower_roads');
      const tracks=trackCentres.flatMap(z=>[-.718,.718].map(a=>[z+a,drop(lower,centerX,z+a)]));
      const road=[-13.1,-6.2,-4.1,0,4.1,6.2,13.1].map(z=>drop(R,centerX,z));
      const sheltered=[-10.51,10.51].map(z=>drop(lower,centerX,z));
      const tower=[maWan,tsingYi].map(x=>drop(by('towers'),x,-18));
      const terrain=by('terrain');
      const island=[drop(terrain,maWan+6,5),drop(terrain,maWan+30,57),drop(terrain,maWan,84),drop(terrain,330,-30)];
      const demo=by('section');
      const before={slice:demo.visible,site:by('landscape').visible,lights:by('lighting').visible};
      s.userData.setPreviewView('section');
      const cut={slice:demo.visible,site:by('landscape').visible,bridge:by('bridge').visible};
      s.userData.setPreviewView('night');
      const after={slice:demo.visible,site:by('landscape').visible,lights:by('lighting').visible};
      return {studio:geometry(s),map:geometry(lite),length:eastEnd-westEnd,main:tsingYi-maWan,
        endSpans:[maWan-westEnd,eastEnd-tsingYi],saddle,sag:saddle-cableY(0),specSag:sag,mainCable,supports,airSlot,
        hangers:[hangers.length,hangers[0],hangers.at(-1)],westHangers:[westHangers.length,westHangers.at(-1)],
        road,reference:upper(centerX),tracks,sheltered,tower,island,before,cut,after};
    });
    console.log(JSON.stringify(metrics,null,2));
    assert.equal(metrics.length,2160);
    assert.equal(metrics.main,1377);
    assert.deepEqual(metrics.endSpans,[495,288]);
    assert.deepEqual(metrics.supports,[760.5,832.5,904.5,976.5]);
    assert.deepEqual(metrics.hangers,[76,-675,675]);
    assert.deepEqual(metrics.westHangers,[19,-1030.5]);
    assert(Math.abs(metrics.sag-metrics.specSag)<1e-8);
    assert.equal(metrics.mainCable*2,1.1);
    assert.equal(metrics.airSlot,3.5);
    assert.equal(metrics.road[3],null);
    assert(metrics.road.filter(y=>y!==null).every(y=>Math.abs(y-metrics.reference)<.045));
    assert(metrics.sheltered.every(y=>Math.abs(y-(metrics.reference-6.82))<.05));
    assert(metrics.tracks.every(([,y])=>Math.abs(y-(metrics.reference-6.75))<.055));
    assert(metrics.tower.every(y=>y>209.75&&y<209.81));
    assert(metrics.island.slice(0,2).every(y=>y>3.1&&y<3.56));
    assert.equal(metrics.island[3],null);
    assert.deepEqual(metrics.before,{slice:false,site:true,lights:false});
    assert.deepEqual(metrics.cut,{slice:true,site:false,bridge:false});
    assert.deepEqual(metrics.after,{slice:false,site:true,lights:true});
    const stage=desk.locator('#model-stage canvas');
    await desk.locator('[data-model-view=orbit]').click();
    const box=await stage.boundingBox(),before=await stage.screenshot();
    await desk.mouse.move(box.x+box.width*.56,box.y+box.height*.59);
    await desk.mouse.down();
    await desk.mouse.move(box.x+box.width*.69,box.y+box.height*.65,{steps:6});
    await desk.mouse.up();
    assert.notDeepEqual(await stage.screenshot(),before);
    await pick(desk,false);
    const phone=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1.6,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    watch(phone,errors);await instrument(phone);await open(phone);await snapshots(phone,true);await pick(phone,true);
    assert.deepEqual(errors,[]);
    const png=await desk.evaluate(()=>{
      const T=THREE,model=buildHongKongLandmark('tsingma'),scene=new T.Scene();
      scene.background=new T.Color('#263d48');
      const sun=new T.DirectionalLight('#ffe7cd',2.45);
      sun.position.set(-160,230,177);
      scene.add(model,sun,new T.HemisphereLight('#e9eff2','#72635a',2.4));
      const camera=new T.OrthographicCamera(-910,910,556,-556,.1,6500);
      camera.position.set(1216,521,2530);camera.lookAt(191,82,8);
      const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
      renderer.setSize(480,293);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
      renderer.render(scene,camera);const result=renderer.domElement.toDataURL().split(',')[1];renderer.dispose();return result;
    });
    await fs.writeFile(path.resolve(__dirname,'../build-hong-kong/dist/thumbs/tsingma.png'),Buffer.from(png,'base64'));
    console.log('11 views at both sizes, desktop click/mobile tap, finite geometry and surveyed levels passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
