const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const base='http://127.0.0.1:8765/';
const views=['summit','approach','terraces','sculpture','face','palm','devas','top','piazza','night'];
const stand=[1170,910],phoneSize=[390,844];
function watch(page,errors){
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error'&&/Shader|WebGL|THREE/.test(m.text())) errors.push(m.text());});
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
  await page.goto(base+'?building=tian&view=summit');
  await page.locator('#model-stage canvas').waitFor({timeout:30000});
  assert.equal(await page.locator('#model-name').innerText(),'天壇大佛');
  assert(!await page.locator('#model-message').isVisible());
  assert.equal(await page.locator('[data-model-view=summit]').getAttribute('aria-pressed'),'true');
}
async function snapshot(page,mobile){
  for(const view of views){
    await page.locator('[data-model-view='+view+']').click();
    assert.equal(await page.locator('[data-model-view='+view+']').getAttribute('aria-pressed'),'true');
    await page.locator('#model-stage').screenshot({path:path.join(__dirname,(mobile?'phone-':'')+view+'.png')});
  }
}
async function mapReady(page){
  await page.waitForFunction(()=>window.QAMap&&window.QAP&&!window.QAMap.isMoving()&&document.querySelector('#map').dataset.ready==='true',{},{timeout:34000});
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
}
async function pick(page,mobile){
  await page.locator('#close-model').click();
  await mapReady(page);
  assert.equal(await page.locator('.place').count(),26);
  await page.locator('[data-landmark=tian]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await mapReady(page);
  const center=await page.evaluate(()=>[window.QAMap.getCenter().lng,window.QAMap.getCenter().lat]);
  assert(Math.abs(center[0]-113.905)<.005&&Math.abs(center[1]-22.254)<.005);
  const xy=await page.evaluate(()=>{
    const s=HK_LANDMARKS.find(o=>o.id==='tian'),T=window.THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const a=new T.Vector3(.13,76.24,-.43).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
    const t=c.meterInMercatorCoordinateUnits();
    const p=new T.Vector3(c.x+a.x*t,c.y+a.z*t,(a.y+.7)*t).applyMatrix4(new T.Matrix4().fromArray(window.QAP));
    const r=window.QAMap.getCanvas().getBoundingClientRect();
    return[r.left+(p.x+1)*r.width*.5,r.top+(1-p.y)*r.height*.5];
  });
  if(mobile) await page.touchscreen.tap(...xy);
  else{
    await page.mouse.move(...xy);
    await page.locator('#map.has-building-hover').waitFor({timeout:10000});
    await page.mouse.click(...xy);
  }
  await page.locator('dialog[open]').waitFor({timeout:9000});
  assert.equal(await page.locator('#model-name').innerText(),'天壇大佛');
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try{
    const errors=[];
    const desk=await browser.newPage({viewport:{width:stand[0],height:stand[1]},deviceScaleFactor:1.25,reducedMotion:'reduce'});
    watch(desk,errors);await instrument(desk);await open(desk);await snapshot(desk,false);
    const stats=await desk.evaluate(()=>{
      const T=THREE,s=buildHongKongLandmark('tian'),m=buildHongKongLandmark('tian','map');
      s.userData.setPreviewView('summit');s.updateMatrixWorld(true);
      const by=(o,n)=>o.getObjectByName(n);
      function count(model){
        let triangles=0,meshes=0;
        model.traverseVisible(o=>{if(o.isMesh){
          if(!o.geometry.attributes.position.array.every(Number.isFinite))throw Error('nonfinite');
          triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);meshes++;
        }});
        return {triangles,meshes};
      }
      function drop(model,x,z,y=45){
        const hit=new T.Raycaster(new T.Vector3(x,y,z),new T.Vector3(0,-1,0)).intersectObject(model,true)[0];
        return hit?.point.y??null;
      }
      const stage=by(s,'tian_granite_podium'),st=by(s,'tian_main_stair'),subj=by(s,'tian_bronze_figure'),pads=by(s,'tian_terrace_centre');
      const ext=new T.Box3().setFromObject(stage), statue=new T.Box3().setFromObject(subj);
      const steps=s.userData.stairAudit;
      const ascends=steps.stairMarks.every(([z,y],i,a)=>i===0||(z<a[i-1][0]&&y>a[i-1][1]));
      const naturalHeight=[drop(by(s,'tian_muk_yue_terrain'),-56,39,90),drop(by(s,'tian_muk_yue_terrain'),-31,91,90),drop(by(s,'tian_muk_yue_terrain'),0,190,95)];
      const stairs=[5,100,230].map(i=>{const [z,y]=steps.stairMarks[i];return [drop(st,2.04,z,93),y]});
      const ring=[drop(stage,0,24.6,94),drop(stage,0,-14.1,94),drop(stage,2.01,-10.85,94)];
      const sizes=[s,m].map(count),offerings=by(s,'tian_six_devas').children.map(x=>x.name);
      s.userData.setPreviewView('night');
      const lit=by(s,'tian_night').visible;
      return {sizes,width:ext.max.x-ext.min.x,peak:statue.max.y,body:statue.max.y-subj.position.y,
        ring,naturalHeight,steps:{count:steps.majorCount+steps.upperCount,ascends},stairs,offerings,lit,views:Object.keys(s.userData.detailViews)};
    });
    console.log(JSON.stringify(stats));
    await fs.writeFile(path.join(__dirname,'metrics.json'),JSON.stringify(stats,null,2));
    assert.deepEqual(stats.views,views);
    assert(stats.peak>76.37&&stats.peak<77.14);
    assert(Math.abs(stats.body-26.4)<.23);
    assert(stats.width>52.42&&stats.width<53.9);
    assert(stats.ring.every((y,i,a)=>y!==null&&(i===0||y>a[i-1])));
    assert(stats.naturalHeight[0]>stats.naturalHeight[1]&&stats.naturalHeight[1]>stats.naturalHeight[2]);
    assert(stats.steps.count===268&&stats.steps.ascends&&stats.lit);
    for(const [actual,expected] of stats.stairs)assert(Math.abs(actual-expected)<.026);
    assert.equal(new Set(stats.offerings).size,6);
    assert(stats.sizes[0].triangles<2900000&&stats.sizes[1].triangles<300000);
    if(process.argv.includes('draft')){
      assert.deepEqual(errors,[]);
      return;
    }
    const png=await desk.evaluate(()=>{
      const T=THREE,r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),scene=new T.Scene();
      r.setSize(400,400);r.setClearAlpha(0);r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.16;
      const key=new T.DirectionalLight(0xffeddb,2.2),rim=new T.DirectionalLight(0xb8d8ee,1.3),m=buildHongKongLandmark('tian');
      key.position.set(-100,230,170);rim.position.set(135,180,-100);
      for(const name of ['tian_muk_yue_terrain','tian_muk_yue_planting','tian_main_stair','tian_ngong_ping_piazza']) m.getObjectByName(name).visible=false;
      scene.add(new T.HemisphereLight(0xd8edff,0x717f86,2.22),key,rim,m);
      const cam=new T.OrthographicCamera(-24,24,24,-24,.05,1600),target=new T.Vector3(0,58,0);
      cam.position.copy(target).add(new T.Vector3().setFromSphericalCoords(950,1.23,.26));cam.lookAt(target);r.render(scene,cam);
      const data=r.domElement.toDataURL().split(',')[1];r.dispose();return data;
    });
    await fs.writeFile(path.join(__dirname,'../build-hong-kong/dist/thumbs/tian.png'),Buffer.from(png,'base64'));
    await pick(desk,false);
    await desk.locator('#close-model').click();
    await desk.locator('.atlas').screenshot({path:path.join(__dirname,'map.png')});
    const phone=await browser.newPage({viewport:{width:phoneSize[0],height:phoneSize[1]},isMobile:true,hasTouch:true,deviceScaleFactor:1.26,reducedMotion:'reduce'});
    watch(phone,errors);await instrument(phone);await open(phone);await snapshot(phone,true);
    assert(await phone.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
    await pick(phone,true);
    assert.deepEqual(errors,[]);
    console.log('Statue and platform dimensions, 268 steps, terrain, six offerings, ten views, desktop/mobile sculpture picking and thumbnail passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
