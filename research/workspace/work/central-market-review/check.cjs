const { chromium } = require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs = require('node:fs/promises'), path = require('node:path'), assert = require('node:assert/strict');
const base = process.env.CENTRAL_MARKET_SITE || 'http://127.0.0.1:8765/';
const views = ['overview','queens','desvoeux','jubilee','oasis','stairs','stalls','passage','roof','cutaway','night'];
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
  await page.goto(base+'?building=cm&view=overview');
  await page.locator('#model-stage canvas').waitFor({timeout:35000});
  assert.equal(await page.locator('#model-name').innerText(),'中環街市');
  assert(!await page.locator('#model-message').isVisible());
  assert.equal(await page.locator('[data-model-view=overview]').getAttribute('aria-pressed'),'true');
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
  assert.equal(await page.locator('.place').count(),28);
  await page.locator('[data-landmark=cm]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>window.QAP&&!window.QAMap.isMoving());
  const center=await page.evaluate(()=>[window.QAMap.getCenter().lng,window.QAMap.getCenter().lat]);
  assert(Math.abs(center[0]-114.1554199)<.005&&Math.abs(center[1]-22.28402725)<.005);
  const xy=await page.evaluate(()=>{
    const s=HK_LANDMARKS.find(o=>o.id==='cm'),T=window.THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const a=new T.Vector3(15.5,15.415,15.8).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
    const t=c.meterInMercatorCoordinateUnits();
    const p=new T.Vector3(c.x+a.x*t,c.y+a.z*t,(a.y+.7)*t).applyMatrix4(new T.Matrix4().fromArray(window.QAP));
    const r=window.QAMap.getCanvas().getBoundingClientRect();
    return[r.left+(p.x+1)*r.width*.5,r.top+(1-p.y)*r.height*.5];
  });
  if(mobile)await page.touchscreen.tap(...xy);
  else{
    await page.mouse.move(...xy);
    await page.locator('#map.has-building-hover').waitFor({timeout:10000});
    await page.mouse.click(...xy);
  }
  await page.locator('dialog[open]').waitFor({timeout:9000});
  assert.equal(await page.locator('#model-name').innerText(),'中環街市');
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try {
    const errors=[];
    const desk=await browser.newPage({viewport:{width:1280,height:950},deviceScaleFactor:1.26,reducedMotion:'reduce'});
    watch(desk,errors);await instrument(desk);await open(desk);await snapshots(desk,false);
    const metrics=await desk.evaluate(()=>{
      const T=THREE,s=buildHongKongLandmark('cm'),m=buildHongKongLandmark('cm','map');
      s.userData.setPreviewView('overview');s.updateMatrixWorld(true);
      const by=(o,n)=>o.getObjectByName('central_market_'+n);
      function count(model){
        let triangles=0,meshes=0,shapes=0;
        model.traverseVisible(o=>{
          if(o.isMesh){
            if(!o.geometry.attributes.position.array.every(Number.isFinite))throw Error('nonfinite vertex');
            triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);
            meshes++;shapes+=o.count??1;
          }
        });
        return {triangles,meshes,shapes};
      }
      function drop(model,x,z,y=28){
        const hits=new T.Raycaster(new T.Vector3(x,y,z),new T.Vector3(0,-1,0)).intersectObject(model,true);
        return hits[0]?.point.y??null;
      }
      const a=s.userData.audit;
      const room=by(s,'structure'), roof=by(s,'roof'), stairs=by(s,'grand_staircase'), street=by(s,'streetscape');
      const size=new T.Box3().setFromObject(room).getSize(new T.Vector3());
      const stairSamples=a.stairs.map((f,i)=>{
        const x=(f.x1+f.x2)*.5+(f.x2-f.x1)*.018;
        const z=f.z===0?1.33:f.z;
        const top=f.y2+.11;
        const value=drop(stairs,x,z,top);
        return [i,value,(f.y1+f.y2)*.5];
      });
      const bridges=by(s,'footbridges'), F2=by(s,'floor_2');
      const metrics={
        bounds:size.toArray(),sizes:[count(s),count(m)],levels:a.levels,atrium:a.atrium,
        court:[drop(roof,-14,.6),drop(roof,21,0),drop(F2,-14,.4),drop(F2,22,2)],
        roof:[drop(roof,15.81,12.6),drop(roof,-23.91,-13.5),drop(roof,32.91,.93)],
        bridges:[[64,-11],[64,11.5],[-57,-4.98]].map(([x,z])=>drop(bridges,x,z,10.52)),
        stairSamples,stairFlights:a.stairs.map(f=>[f.count,f.y1,f.y2]),
        entrances:[drop(street,-52.81,0,8),drop(street,50.95,0,8)],
        stalls:a.preserved,views:Object.keys(s.userData.detailViews)
      };
      s.userData.setPreviewView('cutaway');metrics.cutaway=!roof.visible&&!by(s,'facades').visible;
      s.userData.setPreviewView('night');metrics.night=by(s,'night_lights').visible&&roof.visible;
      return metrics;
    });
    await fs.writeFile(path.join(__dirname,'metrics.json'),JSON.stringify(metrics,null,2));
    console.log(JSON.stringify(metrics));
    assert.deepEqual(metrics.views.sort(),views.slice().sort());
    assert(metrics.bounds[0]>98.40&&metrics.bounds[0]<101.50);
    assert(metrics.bounds[2]>39.4&&metrics.bounds[2]<42.2);
    assert(metrics.court.every(v=>v===null));
    assert(metrics.roof.every(v=>v>=15.38));
    assert(metrics.bridges.every(v=>v>=metrics.levels.two-.028&&v<=metrics.levels.two+.091));
    assert(metrics.entrances[0]>=5.07&&metrics.entrances[1]<.45);
    assert.equal(Object.keys(metrics.stalls).length,6);
    assert.equal(Object.values(metrics.stalls).reduce((a,b)=>a+b),13);
    assert(metrics.cutaway&&metrics.night);
    for(const [i,found,expected] of metrics.stairSamples)assert(Math.abs(found-expected)<.38,'stair '+i+' '+found+' vs '+expected);
    assert(metrics.sizes[0].triangles<1450000&&metrics.sizes[1].triangles<250000);
    assert.deepEqual(errors,[]);
    if(draft)return;
    await pick(desk,false);
    await desk.locator('#close-model').click();
    await desk.locator('.atlas').screenshot({path:path.join(__dirname,'map.png')});
    const data=await desk.evaluate(()=>{
      const T=THREE,r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),scene=new T.Scene();
      r.setSize(400,400);r.setClearAlpha(0);r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;
      r.toneMappingExposure=1.14;
      const key=new T.DirectionalLight(0xffead0,2.3),rim=new T.DirectionalLight(0xb5e1ff,1.49);
      key.position.set(-100,230,170);rim.position.set(135,180,-100);
      const m=buildHongKongLandmark('cm','map');
      scene.add(m,new T.HemisphereLight(0xd8edff,0x717f86,2.45),key,rim);
      for(const name of ['central_market_streetscape','central_market_tram_and_street_fittings'])m.getObjectByName(name).visible=false;
      const camera=new T.OrthographicCamera(-65,65,65,-65,.05,1300),target=new T.Vector3(1.6,6.3,-.65);
      camera.position.copy(target).add(new T.Vector3().setFromSphericalCoords(950,1.07,2.28));camera.lookAt(target);
      r.render(scene,camera);
      const data=r.domElement.toDataURL().split(',')[1];r.dispose();return data;
    });
    await fs.writeFile(path.join(__dirname,'../build-hong-kong/dist/thumbs/cm.png'),Buffer.from(data,'base64'));
    const phone=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1.26,reducedMotion:'reduce'});
    watch(phone,errors);await instrument(phone);await open(phone);await snapshots(phone,true);
    assert(await phone.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
    await pick(phone,true);
    assert.deepEqual(errors,[]);
    console.log('Street datums, two bank links, open atrium, flights, all preserved stall types, eleven views and map roof selection passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
