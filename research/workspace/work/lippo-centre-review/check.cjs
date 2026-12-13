const { chromium } = require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs = require('node:fs/promises'), path = require('node:path'), assert = require('node:assert/strict');
const base = process.env.LIPPO_SITE || 'http://127.0.0.1:8765/';
const views = ['queensway','drake','cantilevers','columns','fountains','lobby','skywalk','roof','night'];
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
  await page.goto(base+'?building=lippo&view=queensway');
  await page.locator('#model-stage canvas').waitFor({timeout:35000});
  assert.equal(await page.locator('#model-name').innerText(),'力寶中心');
  assert(!await page.locator('#model-message').isVisible());
  assert.equal(await page.locator('[data-model-view=queensway]').getAttribute('aria-pressed'),'true');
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
  assert.equal(await page.locator('.place').count(),30);
  await page.locator('[data-landmark=lippo]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>window.QAP&&!window.QAMap.isMoving());
  const center=await page.evaluate(()=>[window.QAMap.getCenter().lng,window.QAMap.getCenter().lat]);
  assert(Math.abs(center[0]-114.16350010)<.005&&Math.abs(center[1]-22.27934708)<.005);
  const xy=await page.evaluate(isMobile=>{
    const s=HK_LANDMARKS.find(o=>o.id==='lippo'),T=window.THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const a=(isMobile?new T.Vector3(23.0,84.1,21.44):new T.Vector3(36.62,186.0,2.31)).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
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
  assert.equal(await page.locator('#model-name').innerText(),'力寶中心');
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try {
    const errors=[];
    const desk=await browser.newPage({viewport:{width:1280,height:950},deviceScaleFactor:1.26,reducedMotion:'reduce'});
    watch(desk,errors);await instrument(desk);await open(desk);await snapshots(desk,false);
    const metrics=await desk.evaluate(()=>{
      const T=THREE,s=buildHongKongLandmark('lippo'),m=buildHongKongLandmark('lippo','map');
      s.userData.setPreviewView('queensway');s.updateMatrixWorld(true);
      const by=(o,n)=>o.getObjectByName('lippo_'+n);
      function count(model){
        let triangles=0,meshes=0;
        model.traverseVisible(o=>{
          if(!o.isMesh)return;
          if(!o.geometry.attributes.position.array.every(Number.isFinite))throw new Error('invalid geometry');
          triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);
          meshes++;
        });
        return {triangles,meshes};
      }
      const audit=s.userData.lippoAudit;
      function drop(o,x,z,y=190){
        const ray=new T.Raycaster(new T.Vector3(x,y,z),new T.Vector3(0,-1,0));
        const hit=ray.intersectObject(o,true)[0];return hit?.point.y??null;
      }
      const bounds=Object.fromEntries(['west','east'].map(name=>{
        const o=by(s,name+'_tower'),b=new T.Box3().setFromObject(o);
        return [name,[...b.getSize(new T.Vector3()).toArray(),b.max.y]];
      }));
      const bridges=audit.base.links.map(link=>{
        const a=link.points.at(0),b=link.points.at(1),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;
        return [link.name,drop(by(s,link.name),x,z,link.y+1.5),link.y];
      });
      const pool=audit.base.basins.map(b=>{
        const x=b.poly.reduce((n,p)=>n+p[0],0)/b.poly.length,z=b.poly.reduce((n,p)=>n+p[1],0)/b.poly.length;
        return [drop(by(s,'reflecting_pools'),x,z,1.7),b.water];
      });
      const stairs=audit.base.stairs.map(f=>{
        const [x,y,z]=f.a.map((p,i)=>(p+f.b[i])/2);
        return [f.name,drop(by(s,f.name),x,z),y];
      });
      const nightBefore=by(s,'night_lighting').visible,lobbyBefore=by(s,'interior_lighting').visible;
      const sizes=[count(s),count(m)];
      s.userData.setPreviewView('lobby');const lobby=by(s,'interior_lighting').visible&&!lobbyBefore;
      s.userData.setPreviewView('night');const night=by(s,'night_lighting').visible&&!nightBefore;
      return {bounds,bridges,pool,stairs,sizes,towers:audit.towers,position:audit.pos,views:Object.keys(s.userData.detailViews),night,lobby};
    });
    await fs.writeFile(path.join(__dirname,'metrics.json'),JSON.stringify(metrics,null,2));
    console.log(JSON.stringify({...metrics,towers:Object.fromEntries(Object.entries(metrics.towers).map(([a,b])=>[a,{profiles:b.datums.length,intervals:b.floorIntervals,roof:b.roof}]))}));
    assert.deepEqual(metrics.views.sort(),views.slice().sort());
    assert(Math.abs(metrics.bounds.west[3]-172)<.06);
    assert(Math.abs(metrics.bounds.east[3]-186)<.06);
    assert(Math.abs(metrics.position.east-metrics.position.west-49.01)<.08);
    assert(metrics.towers.west.datums.length>=14&&metrics.towers.east.datums.length>=16);
    assert(metrics.bridges.length===4&&metrics.bridges.every(([,found,expected])=>Number.isFinite(found)&&Math.abs(found-expected)<.15));
    assert(metrics.pool.length===3&&metrics.pool.every(([found,expected])=>Number.isFinite(found)&&Math.abs(found-expected)<.04));
    assert(metrics.stairs.every(([,found,expected])=>Number.isFinite(found)&&Math.abs(found-expected)<.23));
    assert(metrics.night&&metrics.lobby);
    assert(metrics.sizes[0].triangles<1350000&&metrics.sizes[1].triangles<310000);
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
      const m=buildHongKongLandmark('lippo','map');
      scene.add(m,new T.HemisphereLight(0xd8edff,0x717f86,2.45),key,rim);
      for(const name of ['lippo_queensway_context','lippo_fittings','lippo_footbridges'])m.getObjectByName(name).visible=false;
      const camera=new T.OrthographicCamera(-110,110,110,-110,.05,1300),target=new T.Vector3(0,88,0);
      camera.position.copy(target).add(new T.Vector3().setFromSphericalCoords(950,1.26,.40));camera.lookAt(target);
      r.render(scene,camera);
      const data=r.domElement.toDataURL().split(',')[1];r.dispose();return data;
    });
    await fs.writeFile(path.join(__dirname,'../build-hong-kong/dist/thumbs/lippo.png'),Buffer.from(data,'base64'));
    const phone=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1.26,reducedMotion:'reduce'});
    watch(phone,errors);await instrument(phone);await open(phone);await snapshots(phone,true);
    assert(await phone.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
    await pick(phone,true);
    assert.deepEqual(errors,[]);
    console.log('Two tower heights, four connected footbridges, the stepped pools, nine views and map roof selection verified.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
