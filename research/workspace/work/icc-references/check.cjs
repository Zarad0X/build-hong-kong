const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const base='http://127.0.0.1:8765/';
const views=['harbour','crown','facade','tail','arrival','atrium','night'];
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
  await page.locator('[data-landmark=icc]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await mapReady(page);
  const xy=await page.evaluate(()=>{
    const s=HK_LANDMARKS.find(o=>o.id==='icc'),T=window.THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const a=new T.Vector3(0.0,168.13,29.8).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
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
  assert.equal(await page.locator('#model-name').innerText(),'環球貿易廣場');
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try{
    const errors=[];
    const p=await browser.newPage({viewport:{width:1450,height:1000},deviceScaleFactor:1.12,reducedMotion:'reduce'});
    monitor(p,errors);await instrument(p);
    await p.goto(base+'?building=icc&view=tail');
    await p.locator('dialog[open] canvas').waitFor({timeout:25000});
    assert.equal(await p.locator('#model-name').innerText(),'環球貿易廣場');
    assert(!(await p.locator('#model-message').isVisible()));
    assert.equal(await p.locator('[data-model-view=tail]').getAttribute('aria-pressed'),'true');
    for(const view of views){
      await p.locator('[data-model-view='+view+']').click();
      assert.equal(await p.locator('[data-model-view='+view+']').getAttribute('aria-pressed'),'true');
      await p.locator('#model-stage').screenshot({path:path.join(__dirname,view+'.png')});
    }
    const info=await p.evaluate(()=>{
      const T=THREE,m=buildHongKongLandmark('icc');
      const by=name=>m.getObjectByName(name);
      m.userData.setPreviewView('facade');
      m.updateMatrixWorld(true);
      let meshes=0,triangles=0;
      m.traverseVisible(o=>{if(o.isMesh){
        if(!o.geometry.attributes.position.array.every(Number.isFinite))throw Error('nonfinite');
        triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);meshes++;
      }});
      const simplified=buildHongKongLandmark('icc','map');let mapTriangles=0;
      simplified.traverseVisible(o=>{if(o.isMesh)mapTriangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);});
      const crown=by('icc_open_parapets_and_roof_plant');
      const roof=new T.Box3().setFromObject(crown),skin=by('icc_notched_tower');
      const tail=new T.Box3().setFromObject(by('icc_station_glass_roof'));
      const yAt=(x,z)=>new T.Raycaster(new T.Vector3(x,490,z),new T.Vector3(0,-1,0),0,24)
        .intersectObject(crown,true)[0]?.point.y??null;
      const radius=(y,z0)=>new T.Raycaster(new T.Vector3(z0,y,44),new T.Vector3(0,0,-1),0,24)
        .intersectObject(skin,true)[0]?.point.z??null;
      return {triangles,mapTriangles,meshes,height:roof.max.y,roofWidth:roof.getSize(new T.Vector3()).x,
        recess:[yAt(0,0),yAt(8,3)],tail:[tail.min.toArray(),tail.max.toArray()],
        widths:[radius(85.4,.28),radius(450.55,.28)],corner:radius(385.14,24),
        panels:m.userData.moduleCount,views:Object.keys(m.userData.detailViews),lights:by('icc_architectural_night').visible};
    });
    console.log(JSON.stringify(info));
    assert.deepEqual(info.views,views);
    assert(info.height>483.6&&info.height<484.32&&info.roofWidth>53&&info.roofWidth<55);
    assert(info.recess[0]>474&&info.recess[0]<483&&info.recess[1]<483&&info.tail[1][0]>104.5);
    assert(info.widths[0]>29.8&&info.widths[0]-info.widths[1]>2.3);
    assert(info.corner<info.widths[1]&&info.panels>13000&&info.panels<15500);
    assert(!info.lights&&info.triangles<375000&&info.mapTriangles<info.triangles);
    if(process.argv.includes('draft')){
      assert.deepEqual(errors,[]);
      return;
    }
    const b64=await p.evaluate(()=>{
      const t=THREE,r=new t.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),s=new t.Scene();
      r.outputColorSpace=t.SRGBColorSpace;r.toneMapping=t.ACESFilmicToneMapping;r.toneMappingExposure=1.07;
      const k=new t.DirectionalLight(0xffead0,2.3),rim=new t.DirectionalLight(0xb5e1ff,1.5);
      k.position.set(-100,230,170);rim.position.set(135,190,-100);
      s.add(new t.HemisphereLight(0xd8edff,0x717f86,2.45),k,rim,buildHongKongLandmark('icc'));
      const camera=new t.OrthographicCamera(-271,271,271,-271,.05,1650);
      const target=new t.Vector3(2,244,0);
      camera.position.copy(target).add(new t.Vector3().setFromSphericalCoords(1000,1.39,-.58));camera.lookAt(target);
      r.setSize(384,384);r.setClearAlpha(0);r.render(s,camera);
      const data=r.domElement.toDataURL().split(',')[1];r.dispose();return data;
    });
    await fs.writeFile(path.join(__dirname,'../build-hong-kong/dist/thumbs/icc.png'),Buffer.from(b64,'base64'));
    assert.equal(await p.locator('.place').count(),19);
    await mapPick(p,false);
    await p.locator('#close-model').click();await p.locator('.atlas').screenshot({path:path.join(__dirname,'map.png')});
    await p.close();
    const phone=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1.37,reducedMotion:'reduce'});
    monitor(phone,errors);await instrument(phone);await phone.goto(base+'?building=icc&view=tail');
    await phone.locator('dialog[open] canvas').waitFor({timeout:25000});
    assert(!(await phone.locator('#model-message').isVisible()));
    for(const view of ['arrival','harbour','crown','tail','atrium','facade','night']){
      await phone.locator('[data-model-view='+view+']').click();
      await phone.locator('#model-stage').screenshot({path:path.join(__dirname,'mobile-'+view+'.png')});
    }
    assert(await phone.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
    await mapPick(phone,true);
    assert.deepEqual(errors,[]);
    console.log('Desktop and mobile deep links, tower pick, view changes, geometry, map and thumbnail passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
