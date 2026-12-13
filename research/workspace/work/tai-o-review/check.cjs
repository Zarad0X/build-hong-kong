const { chromium } = require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs = require('node:fs/promises'), path = require('node:path'), assert = require('node:assert/strict');
const base = process.env.TAI_O_SITE || 'http://127.0.0.1:8765/';
const views = ['bridge','overview','mechanism','creek','stilts','waterfront','market','lowtide','aerial','night'];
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
  await page.goto(base+'?building=taio&view=bridge');
  await page.locator('#model-stage canvas').waitFor({timeout:35000});
  assert.equal(await page.locator('#model-name').innerText(),'大澳涌棚屋與大涌橋');
  assert(!await page.locator('#model-message').isVisible());
  assert.equal(await page.locator('[data-model-view=bridge]').getAttribute('aria-pressed'),'true');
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
  assert.equal(await page.locator('.place').count(),27);
  await page.locator('[data-landmark=taio]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>window.QAP&&!window.QAMap.isMoving());
  const center=await page.evaluate(()=>[window.QAMap.getCenter().lng,window.QAMap.getCenter().lat]);
  assert(Math.abs(center[0]-113.86212)<.005&&Math.abs(center[1]-22.25389)<.005);
  const xy=await page.evaluate(()=>{
    const s=HK_LANDMARKS.find(o=>o.id==='taio'),T=window.THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const a=new T.Vector3(-11.235,3.91,3.72).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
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
  assert.equal(await page.locator('#model-name').innerText(),'大澳涌棚屋與大涌橋');
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try {
    const errors=[];
    const desk=await browser.newPage({viewport:{width:1280,height:950},deviceScaleFactor:1.26,reducedMotion:'reduce'});
    watch(desk,errors);await instrument(desk);await open(desk);await snapshots(desk,false);
    const metrics=await desk.evaluate(()=>{
      const T=THREE,s=buildHongKongLandmark('taio'),m=buildHongKongLandmark('taio','map');
      s.userData.setPreviewView('overview');s.updateMatrixWorld(true);
      const by=(o,n)=>o.getObjectByName('tai_o_'+n);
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
      function drop(model,x,z,y=24){
        const hits=new T.Raycaster(new T.Vector3(x,y,z),new T.Vector3(0,-1,0)).intersectObject(model,true);
        return hits[0]?.point.y??null;
      }
      const b=s.userData.survey.bridge,mid=b.centre;
      const p=by(s,'bridge_lifting_span'),landings=by(s,'bridge_landings'),bank=by(s,'continuous_shore');
      const water=by(s,'tidal_water_surface'),firstBoat=by(s,'boat_0');
      const highBoat=firstBoat.position.y,high=water.position.y;
      s.userData.setPreviewView('lowtide');
      const lowBoat=firstBoat.position.y,low=water.position.y;
      s.userData.setPreviewView('night');
      const lit=by(s,'night').visible;
      s.userData.setPreviewView('overview');
      return {
        metrics:s.userData.survey,sizes:[count(s),count(m)],views:Object.keys(s.userData.detailViews),
        bridgeDeck:drop(p,...mid),landingHeights:[drop(landings,-6.8,-9.46),drop(landings,-7.3,16.23)],
        bed:[drop(bank,-55,10),drop(bank,-55,-8.9),drop(bank,69,-3.5)],
        façades:[drop(by(s,'market_street_no_1'),-13.6,-17.4),drop(by(s,'market_street_2_and_4'),6.3,-25.8),
          drop(by(s,'wing_on_corner'),10.7,17.2)],
        highestSpan:new T.Box3().setFromObject(by(s,'tai_chung_bridge')).max.y,
        boat:[highBoat,lowBoat],water:[high,low],hasMapWater:!!by(m,'tidal_water_surface'),lit
      };
    });
    await fs.writeFile(path.join(__dirname,'metrics.json'),JSON.stringify(metrics,null,2));
    console.log(JSON.stringify(metrics));
    assert.deepEqual(metrics.views.sort(),views.slice().sort());
    assert(metrics.metrics.onWater>=53&&metrics.metrics.streetBuildings>=90&&metrics.metrics.boats===32);
    assert(Math.abs(metrics.metrics.bridge.span-14.71)<.05);
    assert(metrics.bridgeDeck>=3.82&&metrics.bridgeDeck<4.00);
    assert(metrics.landingHeights.every(y=>y>=2.88&&y<3.4));
    assert(metrics.highestSpan>8.42&&metrics.highestSpan<8.95);
    assert(metrics.façades.every(y=>y>=8.5));
    assert(metrics.bed[0]<metrics.water[1]&&metrics.bed[1]>metrics.water[1]&&metrics.bed[1]<metrics.water[0]);
    assert(metrics.boat[0]-metrics.boat[1]>.82&&metrics.water[0]-metrics.water[1]>1.3);
    assert(metrics.lit&&!metrics.hasMapWater);
    assert(metrics.sizes[0].triangles<2850000&&metrics.sizes[1].triangles<430000);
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
      const m=buildHongKongLandmark('taio','map');
      scene.add(m,new T.HemisphereLight(0xd8edff,0x717f86,2.45),key,rim);
      const camera=new T.OrthographicCamera(-25,25,25,-25,.05,1300),target=new T.Vector3(-8,3.5,2.42);
      camera.position.copy(target).add(new T.Vector3().setFromSphericalCoords(950,1.05,-1.284));camera.lookAt(target);
      r.render(scene,camera);
      const data=r.domElement.toDataURL().split(',')[1];r.dispose();return data;
    });
    await fs.writeFile(path.join(__dirname,'../build-hong-kong/dist/thumbs/taio.png'),Buffer.from(data,'base64'));
    const phone=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1.26,reducedMotion:'reduce'});
    watch(phone,errors);await instrument(phone);await open(phone);await snapshots(phone,true);
    assert(await phone.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
    await pick(phone,true);
    assert.deepEqual(errors,[]);
    console.log('Bridge survey, dressed stilt rows, tide height, terrain, ten studio views and direct bridge selection passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
