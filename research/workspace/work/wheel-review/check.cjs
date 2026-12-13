const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const base='http://127.0.0.1:8765/';
const views=['harbour','rotate','cabin','deck','park','carousel','piers','night'];
function monitor(page,errors){
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{
    if(m.type()==='error'&&/Shader|WebGL|THREE/.test(m.text()))errors.push(m.text());
  });
}
async function instrument(page){
  await page.addInitScript(()=>{
    let lib;
    Object.defineProperty(window,'maplibregl',{configurable:true,set(original){
      class Capture extends original.Map {
        constructor(options){super(options);window.QAMap=this;}
        addLayer(layer,before){
          if(layer.id==='landmark-models'){
            const render=layer.render;
            layer.render=function(gl,matrix){window.QAP=Array.from(matrix);return render.call(this,gl,matrix);};
          }
          return super.addLayer(layer,before);
        }
      }
      lib={...original,Map:Capture};
    },get(){return lib;}});
  });
}
async function mapReady(page){
  await page.waitForFunction(()=>window.QAMap&&window.QAP&&!window.QAMap.isMoving()&&document.querySelector('#map').dataset.ready==='true',{},{timeout:32000});
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
}
async function mapPick(page,mobile){
  await page.locator('#close-model').click();
  await mapReady(page);
  await page.locator('[data-landmark=wheel]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await mapReady(page);
  const xy=await page.evaluate(()=>{
    const s=HK_LANDMARKS.find(o=>o.id==='wheel'),T=window.THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const a=new T.Vector3(0.0,59.77,1.59).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
    const t=c.meterInMercatorCoordinateUnits();
    const p=new T.Vector3(c.x+a.x*t,c.y+a.z*t,(a.y+.7)*t).applyMatrix4(new T.Matrix4().fromArray(window.QAP));
    const r=window.QAMap.getCanvas().getBoundingClientRect();
    return[r.left+(p.x+1)*r.width*.5,r.top+(1-p.y)*r.height*.5];
  });
  if(mobile) await page.touchscreen.tap(...xy);
  else{
    await page.mouse.move(...xy);await page.locator('#map.has-building-hover').waitFor({timeout:9000});await page.mouse.click(...xy);
  }
  await page.locator('dialog[open]').waitFor({timeout:9000});
  assert.equal(await page.locator('#model-name').innerText(),'香港摩天輪');
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try{
    const errors=[];
    const p=await browser.newPage({viewport:{width:1450,height:1000},deviceScaleFactor:1.12,reducedMotion:'reduce'});
    monitor(p,errors);await instrument(p);
    await p.goto(base+'?building=wheel&view=cabin');
    await p.locator('dialog[open] canvas').waitFor({timeout:25000});
    assert.equal(await p.locator('#model-name').innerText(),'香港摩天輪');
    assert(!(await p.locator('#model-message').isVisible()));
    assert.equal(await p.locator('[data-model-view=cabin]').getAttribute('aria-pressed'),'true');
    for(const view of views){
      await p.locator('[data-model-view='+view+']').click();
      assert.equal(await p.locator('[data-model-view='+view+']').getAttribute('aria-pressed'),'true');
      await p.locator('#model-stage').screenshot({path:path.join(__dirname,view+'.png')});
    }
    const info=await p.evaluate(()=>{
      const T=THREE,m=buildHongKongLandmark('wheel');
      const by=name=>m.getObjectByName(name);
      m.userData.setPreviewView('overview');
      m.updateMatrixWorld(true);
      const count=(model)=>{
        let triangles=0,meshes=0;
        model.traverseVisible(o=>{if(o.isMesh){
          if(!o.geometry.attributes.position.array.every(Number.isFinite))throw Error('nonfinite');
          triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);meshes++;
        }});
        return {triangles,meshes};
      };
      const frame=m.getObjectByName('wheel_six_support_legs');
      const rotor=m.getObjectByName('wheel_rotating_twin_rim');
      const piers=m.getObjectByName('wheel_central_piers');
      const pods=m.userData.pivots,simpl=buildHongKongLandmark('wheel','map');
      const baked=pods.map(p=>p.toArray());
      const cabinGroup=by('wheel_self_levelling_gondolas');
      const batch=cabinGroup.children.find(o=>o.isInstancedMesh);
      const before=new T.Matrix4(),after=new T.Matrix4();
      batch.getMatrixAt(0,before);
      const hub=by('wheel_fixed_hub_and_bearings');
      const hubRotation=hub.rotation.z;
      const height=new T.Box3().setFromObject(rotor).max.y;
      m.userData.advancePreview(31.4);
      batch.getMatrixAt(0,after);
      const staysUpright=before.elements.slice(0,12).every((v,i)=>v===after.elements[i])
        &&Math.abs(after.elements[12]-before.elements[12])>14;
      const hubFixed=hub.rotation.z===hubRotation&&rotor.rotation.z>0;
      const rotated=pods.map(p=>p.toArray());
      const measured=rotated.map(([x,y])=>Math.hypot(x,y-31.03));
      const translucent=m.getObjectByName('wheel_self_levelling_gondolas').children.some(o=>o.material.transparent);
      const land=m.getObjectByName('wheel_waterfront_context');
      const viewModes=Object.keys(m.userData.detailViews);
      m.userData.setPreviewView('piers');
      const visiblePiers=piers.visible&&land.visible;
      const moving=m.userData.detailViews.rotate.animate;
      return {studio:count(m),map:count(simpl),podCount:pods.length,heights:[height,baked[0][1]],radius:measured,
        podDisplacement:Math.hypot(rotated[0][0]-baked[0][0],rotated[0][1]-baked[0][1]),translucent,visiblePiers,
        moving,staysUpright,hubFixed,
        piers:piers.children.filter(o=>o.name.startsWith('wheel_pier_')).map(o=>new T.Box3().setFromObject(o).min.z),
        frameWidth:new T.Box3().setFromObject(frame).getSize(new T.Vector3()).x,views:viewModes};
    });
    info.radius=[Math.min(...info.radius),Math.max(...info.radius)];
    console.log(JSON.stringify(info));
    assert.deepEqual(info.views,views);
    assert(info.podCount===42&&Math.abs(info.heights[0]-60)<.36&&info.heights[1]>2);
    assert(info.frameWidth>31&&info.frameWidth<32.2&&info.translucent&&info.visiblePiers);
    assert(info.radius.every(r=>Math.abs(r-28.62)<.001)&&info.podDisplacement>14&&info.moving);
    assert(info.staysUpright&&info.hubFixed);
    assert(info.piers.length===2&&info.piers.every(p=>p<-150));
    assert(info.studio.triangles<510000&&info.map.triangles<110000);
    if(process.argv.includes('draft')){
      assert.deepEqual(errors,[]);
      return;
    }
    const b64=await p.evaluate(()=>{
      const t=THREE,r=new t.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),s=new t.Scene();
      r.outputColorSpace=t.SRGBColorSpace;r.toneMapping=t.ACESFilmicToneMapping;r.toneMappingExposure=1.07;
      const k=new t.DirectionalLight(0xffead0,2.3),rim=new t.DirectionalLight(0xb5e1ff,1.5);
      k.position.set(-100,230,170);rim.position.set(135,190,-100);
      s.add(new t.HemisphereLight(0xd8edff,0x717f86,2.45),k,rim,buildHongKongLandmark('wheel'));
      const camera=new t.OrthographicCamera(-39,39,39,-39,.05,1650);
      const target=new t.Vector3(0,30,0);
      camera.position.copy(target).add(new t.Vector3().setFromSphericalCoords(1000,1.42,2.71));camera.lookAt(target);
      r.setSize(384,384);r.setClearAlpha(0);r.render(s,camera);
      const data=r.domElement.toDataURL().split(',')[1];r.dispose();return data;
    });
    await fs.writeFile(path.join(__dirname,'../build-hong-kong/dist/thumbs/wheel.png'),Buffer.from(b64,'base64'));
    assert.equal(await p.locator('.place').count(),23);
    await mapPick(p,false);
    await p.locator('#close-model').click();await p.locator('.atlas').screenshot({path:path.join(__dirname,'map.png')});
    await p.close();
    const phone=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1.37,reducedMotion:'reduce'});
    monitor(phone,errors);await instrument(phone);await phone.goto(base+'?building=wheel&view=cabin');
    await phone.locator('dialog[open] canvas').waitFor({timeout:25000});
    assert(!(await phone.locator('#model-message').isVisible()));
    for(const view of views){
      await phone.locator('[data-model-view='+view+']').click();
      await phone.locator('#model-stage').screenshot({path:path.join(__dirname,'mobile-'+view+'.png')});
    }
    assert(await phone.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
    await mapPick(phone,true);
    const motion=await browser.newPage({viewport:{width:1170,height:860},reducedMotion:'no-preference'});
    monitor(motion,errors);
    await motion.addInitScript(()=>{
      let builder;
      Object.defineProperty(window,'buildHongKongLandmark',{configurable:true,set(fn){
        builder=(id,detail)=>{
          const model=fn(id,detail);
          if(id==='wheel'&&!detail)window.QAWheel=model;
          return model;
        };
      },get(){return builder;}});
    });
    await motion.goto(base+'?building=wheel&view=rotate');
    await motion.waitForFunction(()=>window.QAWheel?.userData.pivots[0].x>.13,null,{timeout:9000});
    await motion.locator('[data-model-view=cabin]').click();
    assert.equal(await motion.evaluate(()=>QAWheel.userData.pivots[0].x),0);
    await motion.waitForFunction(()=>document.querySelector('[data-model-view=cabin]').getAttribute('aria-pressed')==='true');
    assert.equal(await motion.evaluate(()=>QAWheel.userData.pivots[0].x),0);
    await motion.close();
    assert.deepEqual(errors,[]);
    console.log('Wheel animation, desktop and mobile deep links, building pick, view changes, geometry, map and thumbnail passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
