const { chromium } = require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs = require('node:fs/promises'), path = require('node:path'), assert = require('node:assert/strict');
const base = process.env.CHOI_SITE || 'http://127.0.0.1:8765/';
const views = ['courts','overview','roofs','facade','windows','game','garden','parking','portal','market','night'];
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
  await page.goto(base+'?building=choi&view=courts');
  await page.locator('#model-stage canvas').waitFor({timeout:35000});
  assert.equal(await page.locator('#model-name').innerText(),'彩虹邨');
  if(await page.locator('#model-message').isVisible())await page.evaluate(()=>buildHongKongLandmark('choi'));
  assert(!await page.locator('#model-message').isVisible(),await page.locator('#model-message').textContent());
  assert.equal(await page.locator('[data-model-view=courts]').getAttribute('aria-pressed'),'true');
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
  assert.equal(await page.locator('.place').count(),32);
  await page.locator('[data-landmark=choi]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>window.QAP&&!window.QAMap.isMoving());
  const center=await page.evaluate(()=>[window.QAMap.getCenter().lng,window.QAMap.getCenter().lat]);
  assert(Math.abs(center[0]-114.206526)<.005&&Math.abs(center[1]-22.335055)<.005);
  const xy=await page.evaluate(isMobile=>{
    const s=HK_LANDMARKS.find(o=>o.id==='choi'),T=window.THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const a=(isMobile?new T.Vector3(30.5,5.75,91.0):new T.Vector3(30.5,5.75,91.0)).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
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
  assert.equal(await page.locator('#model-name').innerText(),'彩虹邨');
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try{
    const errors=[];
    const desk=await browser.newPage({viewport:{width:1280,height:950},deviceScaleFactor:1.25,reducedMotion:'reduce'});
    watch(desk,errors);await instrument(desk);await open(desk);await snapshots(desk,false);
    if(draft){assert.deepEqual(errors,[]);return;}
    const metrics=await desk.evaluate(()=>{
      const T=THREE,s=buildHongKongLandmark('choi'),lite=buildHongKongLandmark('choi','map');
      s.updateMatrixWorld(true);
      const by=n=>s.getObjectByName('choi_hung_'+n);
      function geometry(model){
        let triangles=0,meshes=0;
        model.traverse(o=>{
          if(!o.isMesh)return;
          if(!o.geometry.attributes.position.array.every(Number.isFinite))throw new Error('Non-finite geometry');
          triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);meshes++;
        });
        return {triangles,meshes};
      }
      function drop(ob,x,z,y=120){
        const r=new T.Raycaster(new T.Vector3(x,y,z),new T.Vector3(0,-1,0));
        return r.intersectObject(ob,true)[0]?.point.y??null;
      }
      const {stats,plan,deckLevel}=s.userData.choiHung;
      const housing=plan.filter(o=>o.floors===20||(o.floors===7&&o.kind==='low')).map(o=>[o.id,o.base,o.roof,o.floors,stats[o.id].roofArea]);
      const C=by('rooftop_courts'),park=by('garage_structure'),elev=by('roof_links');
      const landmarks=[[32.7,84.3],[32.7,100.9],[24.3,70.25],[40.8,69.88]].map(([x,z])=>drop(C,x,z,deckLevel+1));
      const parkingLevels=[drop(park,38,114,2),drop(park,38,114,4),drop(park,38,114,8)];
      const bridgeLevels=[drop(elev,65,64),drop(elev,3,117.5)];
      const samples=[
        ['tan-fung',81.03,29],['chi-mei',41,147.8],['kam-pik',-96.5,-45],['kam-wah',-11.5,90],['kam-hon',8,-213],
        ['hung-ngok',56.7,-162],['kam-wan',30,-280],['chui-king',25,-91],['pik-hoi',-85.2,-166],['pak-suet',92.2,-32.5],['luk-ching',-59.8,52]
      ].map(([id,x,z])=>[id,drop(by(id),x,z),stats[id].roof]);
      return {studio:geometry(s),map:geometry(lite),housing,deckLevel,landmarks,parkingLevels,bridgeLevels,samples,stats:stats.parking};
    });
    console.log(JSON.stringify(metrics,null,2));
    assert.equal(metrics.housing.length,11);
    assert.equal(metrics.housing.filter(o=>o[3]===20).length,8);
    assert.equal(metrics.housing.filter(o=>o[3]===7).length,3);
    assert(metrics.samples.every(o=>Math.abs(o[1]-o[2])<.5));
    assert(metrics.landmarks.every(y=>y>5.70&&y<5.76));
    assert(metrics.parkingLevels.every((y,i)=>Math.abs(y-[.087,2.89,5.7][i])<.045));
    assert(metrics.bridgeLevels.every(y=>y>6.25&&y<6.62));
    assert.equal(metrics.stats.pocketGardens,2);
    const stage=desk.locator('#model-stage canvas');
    await desk.locator('[data-model-view=courts]').click();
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
    const thumb=await desk.evaluate(()=>{
      const T=THREE,model=buildHongKongLandmark('choi','map'),scene=new T.Scene();
      scene.background=new T.Color('#26434b');
      const sun=new T.DirectionalLight('#ffe7cd',2.45);
      sun.position.set(-160,230,177);
      scene.add(model,sun,new T.HemisphereLight('#e9eff2','#72635a',2.0));
      const camera=new T.OrthographicCamera(-103,103,63,-63,.1,900);
      camera.position.set(-120,190,255);camera.lookAt(37,22,72);
      const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
      renderer.setSize(360,220);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.07;
      renderer.render(scene,camera);const result=renderer.domElement.toDataURL().split(',')[1];renderer.dispose();return result;
    });
    await fs.writeFile(path.resolve(__dirname,'../build-hong-kong/dist/thumbs/choi.png'),Buffer.from(thumb,'base64'));
    console.log('11 views at both sizes, desktop click/mobile tap, finite geometry and surveyed levels passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
