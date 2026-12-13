const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const base='http://127.0.0.1:8765/';
const views=['plaza','harbour','gate','lobby','south','west','roof','night'];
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
  await page.locator('[data-landmark=palace]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await mapReady(page);
  const xy=await page.evaluate(()=>{
    const s=HK_LANDMARKS.find(o=>o.id==='palace'),T=window.THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const a=new T.Vector3(29.0,42.91,30.75).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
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
  assert.equal(await page.locator('#model-name').innerText(),'香港故宮文化博物館');
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try{
    const errors=[];
    const p=await browser.newPage({viewport:{width:1450,height:1000},deviceScaleFactor:1.12,reducedMotion:'reduce'});
    monitor(p,errors);await instrument(p);
    await p.goto(base+'?building=palace&view=gate');
    await p.locator('dialog[open] canvas').waitFor({timeout:25000});
    assert.equal(await p.locator('#model-name').innerText(),'香港故宮文化博物館');
    assert(!(await p.locator('#model-message').isVisible()));
    assert.equal(await p.locator('[data-model-view=gate]').getAttribute('aria-pressed'),'true');
    for(const view of views){
      await p.locator('[data-model-view='+view+']').click();
      assert.equal(await p.locator('[data-model-view='+view+']').getAttribute('aria-pressed'),'true');
      await p.locator('#model-stage').screenshot({path:path.join(__dirname,view+'.png')});
    }
    const info=await p.evaluate(()=>{
      const T=THREE,m=buildHongKongLandmark('palace');
      const by=name=>m.getObjectByName(name);
      m.updateMatrixWorld(true);
      let meshes=0,triangles=0;
      m.traverseVisible(o=>{if(o.isMesh){
        if(!o.geometry.attributes.position.array.every(Number.isFinite))throw Error('nonfinite');
        triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);meshes++;
      }});
      const map=buildHongKongLandmark('palace','map');let mapTriangles=0;
      map.traverseVisible(o=>{if(o.isMesh)mapTriangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);});
      const crown=by('palace_museum_roof_and_services');
      const roof=new T.Box3().setFromObject(crown),wall=by('palace_museum_sloping_envelope');
      const centre=(x,y,z,dir,max)=>new T.Raycaster(new T.Vector3(x,y,z),new T.Vector3(...dir),0,max)
        .intersectObject(wall,true)[0]?.point.toArray()??null;
      const down=(x,z)=>new T.Raycaster(new T.Vector3(x,54,z),new T.Vector3(0,-1,0),0,16)
        .intersectObject(crown,true)[0]?.point.y??null;
      return {triangles,mapTriangles,meshes,roofHeight:roof.max.y,roofSize:roof.getSize(new T.Vector3()).toArray(),
        channels:[down(26,-19),down(26,1.25),down(-42,0),down(-39,15)],
        rake:[centre(38,6,25,[-1,0,0],50),centre(38,35,25,[-1,0,0],50)],
        panels:m.userData.panelCount,views:Object.keys(m.userData.detailViews),lights:by('palace_museum_night_lighting').visible};
    });
    console.log(JSON.stringify(info));
    assert.deepEqual(info.views,views);
    assert(info.roofHeight>46.1&&info.roofHeight<47.1&&info.roofSize[0]>77&&info.roofSize[0]<79);
    assert(info.channels[0]>42.7&&info.channels[1]===null&&info.channels[2]===null&&info.channels[3]>42.7);
    assert(info.rake[1][0]-info.rake[0][0]>8&&info.panels>3500&&info.panels<5000);
    assert(!info.lights&&info.triangles<475000&&info.mapTriangles<info.triangles);
    if(process.argv.includes('draft')){
      assert.deepEqual(errors,[]);
      return;
    }
    const b64=await p.evaluate(()=>{
      const t=THREE,r=new t.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),s=new t.Scene();
      r.outputColorSpace=t.SRGBColorSpace;r.toneMapping=t.ACESFilmicToneMapping;r.toneMappingExposure=1.07;
      const k=new t.DirectionalLight(0xffead0,2.3),rim=new t.DirectionalLight(0xb5e1ff,1.5);
      k.position.set(-100,230,170);rim.position.set(135,190,-100);
      s.add(new t.HemisphereLight(0xd8edff,0x717f86,2.45),k,rim,buildHongKongLandmark('palace'));
      const camera=new t.OrthographicCamera(-54,54,54,-54,.05,1100);
      const target=new t.Vector3(-5,22,2.4);
      camera.position.copy(target).add(new t.Vector3().setFromSphericalCoords(800,1.05,1.04));camera.lookAt(target);
      r.setSize(384,384);r.setClearAlpha(0);r.render(s,camera);
      const data=r.domElement.toDataURL().split(',')[1];r.dispose();return data;
    });
    await fs.writeFile(path.join(__dirname,'../build-hong-kong/dist/thumbs/palace.png'),Buffer.from(b64,'base64'));
    assert.equal(await p.locator('.place').count(),18);
    await mapPick(p,false);
    await p.locator('#close-model').click();await p.locator('.atlas').screenshot({path:path.join(__dirname,'map.png')});
    await p.close();
    const phone=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1.37,reducedMotion:'reduce'});
    monitor(phone,errors);await instrument(phone);await phone.goto(base+'?building=palace&view=gate');
    await phone.locator('dialog[open] canvas').waitFor({timeout:25000});
    assert(!(await phone.locator('#model-message').isVisible()));
    for(const view of ['gate','plaza','harbour','lobby','south','west','roof','night']){
      await phone.locator('[data-model-view='+view+']').click();
      await phone.locator('#model-stage').screenshot({path:path.join(__dirname,'mobile-'+view+'.png')});
    }
    assert(await phone.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
    await mapPick(phone,true);
    assert.deepEqual(errors,[]);
    console.log('Desktop and mobile deep links, roof pick, view changes, geometry, map and thumbnail passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
