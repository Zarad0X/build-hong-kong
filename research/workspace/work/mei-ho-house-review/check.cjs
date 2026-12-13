const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const base='http://127.0.0.1:8765/';
const views=['overview','street','courtyard','corridor','terrace','rear','roof','exhibit','night'];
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
  await page.goto(base+'?building=mhh&view=street');
  await page.locator('#model-stage canvas').waitFor({timeout:30000});
  assert.equal(await page.locator('#model-name').innerText(),'美荷樓');
  assert(!await page.locator('#model-message').isVisible());
  assert.equal(await page.locator('[data-model-view=street]').getAttribute('aria-pressed'),'true');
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
  assert.equal(await page.locator('.place').count(),25);
  await page.locator('[data-landmark=mhh]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await mapReady(page);
  const xy=await page.evaluate(()=>{
    const s=HK_LANDMARKS.find(o=>o.id==='mhh'),T=window.THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const a=new T.Vector3(9.8,20.41,-12).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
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
  assert.equal(await page.locator('#model-name').innerText(),'美荷樓');
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try{
    const errors=[];
    const desk=await browser.newPage({viewport:{width:stand[0],height:stand[1]},deviceScaleFactor:1.25,reducedMotion:'reduce'});
    watch(desk,errors);await instrument(desk);await open(desk);await snapshot(desk,false);
    const stats=await desk.evaluate(()=>{
      const T=THREE,s=buildHongKongLandmark('mhh'),m=buildHongKongLandmark('mhh','map');
      s.userData.setPreviewView('overview');s.updateMatrixWorld(true);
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
      const arch=by(s,'mei_ho_structure'),west=by(s,'mei_ho_northwest_wing'),east=by(s,'mei_ho_southeast_wing');
      const northWest=by(west,'mei_ho_wing_roof'),southEast=by(east,'mei_ho_wing_roof');
      const site=by(s,'mei_ho_site'),link=by(s,'mei_ho_central_link'),annex=by(s,'mei_ho_lower_annex');
      const mainExt=new T.Box3().setFromObject(arch);
      const footprints=[northWest,southEast].map(o=>{
        const size=new T.Box3().setFromObject(o).getSize(new T.Vector3());
        return [size.x,size.z];
      });
      const H=[drop(arch,-10,-19),drop(arch,10,-19),drop(arch,0,0),drop(arch,0,16)??null,drop(arch,0,-19)??null];
      const levels=[drop(site,24,0),drop(site,0,15),drop(annex,20.14,1.25),drop(link,0,-8.60)];
      const annexStairs=[drop(site,21,37.55),drop(site,21,36.65),drop(site,21,33.77),drop(site,21,30.33)];
      const sizes=[s,m].map(count);
      s.userData.setPreviewView('exhibit');
      const museum=by(s,'mei_ho_museum').visible&&!arch.visible;
      s.userData.setPreviewView('night');
      const night=by(s,'mei_ho_lighting').visible&&!by(s,'mei_ho_museum').visible&&arch.visible;
      return {sizes,footprints,H,levels,annexStairs,height:mainExt.max.y,views:Object.keys(s.userData.detailViews),museum,night};
    });
    console.log(JSON.stringify(stats));
    await fs.writeFile(path.join(__dirname,'metrics.json'),JSON.stringify(stats,null,2));
    assert.deepEqual(stats.views,views);
    assert(stats.height>22&&stats.height<23.25);
    assert(stats.footprints.every(([w,l])=>w>10.20&&w<10.60&&l>51.95&&l<52.5));
    assert(stats.H.slice(0,3).every(h=>h>20&&h<22.9)&&stats.H.slice(3).every(h=>h===null));
    assert(stats.levels[0]>.25&&stats.levels[0]<.45);
    assert(stats.levels[1]>4.45&&stats.levels[1]<4.75);
    assert(stats.levels[2]>4.45&&stats.levels[2]<4.75);
    assert(stats.levels[3]>7.25&&stats.levels[3]<7.45);
    assert(stats.annexStairs.every((y,i,all)=>y!==null&&(i===0||y>all[i-1])));
    assert(stats.annexStairs[2]>2&&stats.annexStairs[2]<2.65);
    assert(stats.museum&&stats.night);
    assert(stats.sizes[0].triangles<1000000&&stats.sizes[1].triangles<115000);
    if(process.argv.includes('draft')){
      assert.deepEqual(errors,[]);
      return;
    }
    const png=await desk.evaluate(()=>{
      const T=THREE,r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),scene=new T.Scene();
      r.setSize(400,400);r.setClearAlpha(0);r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.16;
      const key=new T.DirectionalLight(0xffeddb,2.2),rim=new T.DirectionalLight(0xb8d8ee,1.3),m=buildHongKongLandmark('mhh');
      key.position.set(-100,230,170);rim.position.set(135,180,-100);
      for(const name of ['mei_ho_site','mei_ho_gardens','mei_ho_furnishings','mei_ho_street_and_hill']) m.getObjectByName(name).visible=false;
      scene.add(new T.HemisphereLight(0xd8edff,0x717f86,2.22),key,rim,m);
      const cam=new T.OrthographicCamera(-35,35,35,-35,.05,1600),target=new T.Vector3(3,10,0);
      cam.position.copy(target).add(new T.Vector3().setFromSphericalCoords(950,1.04,.56));cam.lookAt(target);r.render(scene,cam);
      const data=r.domElement.toDataURL().split(',')[1];r.dispose();return data;
    });
    await fs.writeFile(path.join(__dirname,'../build-hong-kong/dist/thumbs/mhh.png'),Buffer.from(png,'base64'));
    await pick(desk,false);
    await desk.locator('#close-model').click();
    await desk.locator('.atlas').screenshot({path:path.join(__dirname,'map.png')});
    const phone=await browser.newPage({viewport:{width:phoneSize[0],height:phoneSize[1]},isMobile:true,hasTouch:true,deviceScaleFactor:1.26,reducedMotion:'reduce'});
    watch(phone,errors);await instrument(phone);await open(phone);await snapshot(phone,true);
    assert(await phone.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
    await pick(phone,true);
    assert.deepEqual(errors,[]);
    console.log('Measured wing lengths, two open courtyards, lower annex and side levels, studio view switches, desktop/mobile roof picking and thumbnail passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
