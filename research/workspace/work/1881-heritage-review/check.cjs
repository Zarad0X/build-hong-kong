const { chromium } = require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs = require('node:fs/promises'), path = require('node:path'), assert = require('node:assert/strict');
const base = process.env.HERITAGE_SITE || 'http://127.0.0.1:8765/';
const views = ['overview','piazza','headquarters','colonnade','court','terraces','tower','fire','stable','roof','night'];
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
  await page.goto(base+'?building=heritage&view=overview');
  await page.locator('#model-stage canvas').waitFor({timeout:35000});
  assert.equal(await page.locator('#model-name').innerText(),'1881 Heritage（前水警總部）');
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
  assert.equal(await page.locator('.place').count(),29);
  await page.locator('[data-landmark=heritage]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>window.QAP&&!window.QAMap.isMoving());
  const center=await page.evaluate(()=>[window.QAMap.getCenter().lng,window.QAMap.getCenter().lat]);
  assert(Math.abs(center[0]-114.16998349)<.005&&Math.abs(center[1]-22.29545424)<.005);
  const xy=await page.evaluate(()=>{
    const s=HK_LANDMARKS.find(o=>o.id==='heritage'),T=window.THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const a=new T.Vector3(8.2,23.54,2.9).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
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
  assert.equal(await page.locator('#model-name').innerText(),'1881 Heritage（前水警總部）');
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try {
    const errors=[];
    const desk=await browser.newPage({viewport:{width:1280,height:950},deviceScaleFactor:1.26,reducedMotion:'reduce'});
    watch(desk,errors);await instrument(desk);await open(desk);await snapshots(desk,false);
    const metrics=await desk.evaluate(()=>{
      const T=THREE,s=buildHongKongLandmark('heritage'),m=buildHongKongLandmark('heritage','map');
      s.userData.setPreviewView('overview');s.updateMatrixWorld(true);
      const by=(o,n)=>o.getObjectByName('heritage_1881_'+n);
      const count=model=>{
        let triangles=0,meshes=0,instances=0;
        model.traverseVisible(o=>{
          if(!o.isMesh)return;
          if(!o.geometry.attributes.position.array.every(Number.isFinite))throw new Error('nonfinite vertices in '+o.name);
          triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);
          meshes++;instances+=o.count??1;
        });
        return {triangles,meshes,instances};
      };
      const drop=(o,x,z,y=46)=>{
        const ray=new T.Raycaster(new T.Vector3(x,y,z),new T.Vector3(0,-1,0));
        const hit=ray.intersectObject(o,true)[0];return hit?.point.y??null;
      };
      const audit=s.userData.heritageAudit,monuments=by(s,'monuments');
      const bounds=new T.Box3().setFromObject(monuments).getSize(new T.Vector3()).toArray();
      const vista=by(s,'central_court');
      const ray=new T.Raycaster(new T.Vector3(-2,31,-24),new T.Vector3(0,-1,0));
      const courtyard=ray.intersectObject(by(s,'headquarters'),true)[0]?.point.y;
      const probes={
        piazza:drop(by(s,'grand_piazza'),8,52),
        first:drop(by(s,'curved_podium'),1,33),
        second:drop(by(s,'curved_podium'),1,21.5,8.5),
        hotel:drop(by(s,'hotel_gardens'),0,11.20),
        tower:drop(by(s,'tower_terrace'),-29,70.2),
        planter:drop(by(s,'retained_tree_planter'),-10.75,54.4),
        fire:drop(by(s,'fire_station'),29.6,74.1),
        barracks:drop(by(s,'fire_barracks'),31.55,59.35),
        courtyard
      };
      const stairs=audit.terraces.walkways.slice(0,8).map(obj=>{
        const [x,y,z]=obj.a.map((val,i)=>(val+obj.b[i])/2);
        return [obj.label,drop(by(s,obj.label),x,z),y];
      });
      const present=by(s,'lights').visible;
      s.userData.setPreviewView('night');const night=by(s,'lights').visible&&!present;
      return {bounds,sizes:[count(s),count(m)],levels:audit.levels,probes,stairs,oculi:audit.buildings.oculi,
        mainArches:audit.buildings.mainLowerArches,helix:audit.terraces.helixN,night,views:Object.keys(s.userData.detailViews)};
    });
    await fs.writeFile(path.join(__dirname,'metrics.json'),JSON.stringify(metrics,null,2));
    console.log(JSON.stringify(metrics));
    assert.deepEqual(metrics.views.sort(),views.slice().sort());
    assert(metrics.bounds[0]>59&&metrics.bounds[0]<90);
    assert(metrics.bounds[1]>20&&metrics.bounds[1]<28);
    assert(metrics.probes.piazza>.02&&metrics.probes.piazza<.11);
    assert(Math.abs(metrics.probes.first-3.7)<.2);
    assert(Math.abs(metrics.probes.second-7.1)<.2);
    assert(Math.abs(metrics.probes.hotel-11.3)<.4);
    assert(Math.abs(metrics.probes.tower-8.68)<.4);
    assert(Math.abs(metrics.probes.planter-8.68)<.4);
    assert(metrics.probes.fire>7&&metrics.probes.barracks>7);
    assert(Math.abs(metrics.probes.courtyard-11.3)<.35);
    assert(metrics.stairs.every(([label,found,expected])=>found!==null&&Math.abs(found-expected)<.30));
    assert.equal(metrics.mainArches,8);assert.equal(metrics.oculi,4);
    assert(metrics.helix>40&&metrics.night);
    assert(metrics.sizes[0].triangles<1950000&&metrics.sizes[1].triangles<240000);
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
      const m=buildHongKongLandmark('heritage','map');
      scene.add(m,new T.HemisphereLight(0xd8edff,0x717f86,2.45),key,rim);
      for(const name of ['heritage_1881_streets','heritage_1881_fittings'])m.getObjectByName(name).visible=false;
      const camera=new T.OrthographicCamera(-91,91,91,-91,.05,1300),target=new T.Vector3(0,5.4,20.6);
      camera.position.copy(target).add(new T.Vector3().setFromSphericalCoords(950,1.02,.57));camera.lookAt(target);
      r.render(scene,camera);
      const data=r.domElement.toDataURL().split(',')[1];r.dispose();return data;
    });
    await fs.writeFile(path.join(__dirname,'../build-hong-kong/dist/thumbs/heritage.png'),Buffer.from(data,'base64'));
    const phone=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1.26,reducedMotion:'reduce'});
    watch(phone,errors);await instrument(phone);await open(phone);await snapshots(phone,true);
    assert(await phone.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
    await pick(phone,true);
    assert.deepEqual(errors,[]);
    console.log('Four site levels, five historic buildings, open court, steps and escalators, eleven views and map roof selection passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
