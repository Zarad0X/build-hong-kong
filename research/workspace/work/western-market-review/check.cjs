const { chromium } = require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs = require('node:fs/promises'), path = require('node:path'), assert = require('node:assert/strict');
const base = process.env.WESTERN_SITE || 'http://127.0.0.1:8765/';
const views = ['front','entrance','tram','arcade','stairs','cloth','hall','trusses','roof','cutaway','night'];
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
  await page.goto(base+'?building=western&view=front');
  await page.locator('#model-stage canvas').waitFor({timeout:35000});
  assert.equal(await page.locator('#model-name').innerText(),'西港城');
  assert(!await page.locator('#model-message').isVisible(),await page.locator('#model-message').textContent());
  assert.equal(await page.locator('[data-model-view=front]').getAttribute('aria-pressed'),'true');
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
  assert.equal(await page.locator('.place').count(),31);
  await page.locator('[data-landmark=western]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>window.QAP&&!window.QAMap.isMoving());
  const center=await page.evaluate(()=>[window.QAMap.getCenter().lng,window.QAMap.getCenter().lat]);
  assert(Math.abs(center[0]-114.15036835)<.005&&Math.abs(center[1]-22.28731051)<.005);
  const xy=await page.evaluate(isMobile=>{
    const s=HK_LANDMARKS.find(o=>o.id==='western'),T=window.THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const a=(isMobile?new T.Vector3(2.1,17.34,6.0):new T.Vector3(2.1,17.34,6.0)).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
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
  assert.equal(await page.locator('#model-name').innerText(),'西港城');
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try{
    const errors=[];
    const desk=await browser.newPage({viewport:{width:1280,height:950},deviceScaleFactor:1.25,reducedMotion:'reduce'});
    watch(desk,errors);await instrument(desk);await open(desk);await snapshots(desk,false);
    if(draft){assert.deepEqual(errors,[]);return;}
    const metrics=await desk.evaluate(()=>{
      const T=THREE,s=buildHongKongLandmark('western'),lite=buildHongKongLandmark('western','map');
      s.updateMatrixWorld(true);
      const by=(n)=>s.getObjectByName('western_'+n);
      function metrics(model){
        let triangles=0,meshes=0;
        model.traverse(o=>{
          if(!o.isMesh)return;
          if(!o.geometry.attributes.position.array.every(Number.isFinite))throw new Error('Non-finite geometry');
          triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);meshes++;
        });
        return {triangles,meshes};
      }
      function ray(obj,x,y,z,dx,dy,dz){
        const r=new T.Raycaster(new T.Vector3(x,y,z),new T.Vector3(dx,dy,dz));
        return r.intersectObject(obj,true)[0]?.point.toArray()??null;
      }
      const drop=(obj,x,z)=>ray(obj,x,60,z,0,-1,0)?.[1];
      const spec=s.userData.westernSpec;
      const inner=by('main_elevation');
      const ground=by('ground_stalls'),cloth=by('cloth_floor'),hall=by('grand_stage');
      const open=[ray(inner,.68,1.73,28,0,0,-1),ray(inner,-.68,1.73,28,0,0,-1)];
      const jamb=ray(inner,3.7,3.62,28,0,0,-1);
      const arc=ray(inner,0,5.38,28,0,0,-1);
      const decks=[drop(ground,0,0),drop(cloth,0,0),drop(hall,0,0)];
      const roof=by('roof'),towerCorners=[[-8,-20],[8,-20],[-8,20],[8,20]].map(([x,z])=>drop(roof,x,z));
      const ridge=drop(roof,.9,0);
      const side=by('side_arcades'),tower=by('corner_towers');
      const footprint=[ray(tower,16,9,21,-1,0,0),ray(side,17,4,0,-1,0,0)];
      s.userData.setPreviewView('cutaway');
      const cutaway=!by('masonry').visible&&!roof.visible&&by('interior').visible;
      s.userData.setPreviewView('roof');
      return {studio:metrics(s),map:metrics(lite),spec,open,jamb,arc,decks,towerCorners,ridge,footprint,cutaway,
        restored:roof.visible&&by('masonry').visible};
    });
    console.log(JSON.stringify(metrics,null,2));
    assert.equal(metrics.spec.counts.streetBays,10);
    assert(metrics.open.every(hit=>hit===null||hit[2]<22.55));
    assert(metrics.jamb[2]>=24.29&&metrics.arc[2]>=24.32);
    assert(metrics.decks.every((y,i)=>Math.abs(y-[.184,4.164,8.264][i])<.05));
    assert(metrics.towerCorners.every(y=>y>=15.4&&y<17.3));
    assert(metrics.ridge>17.7&&metrics.ridge<18.4);
    assert(metrics.footprint[0][0]>13.10&&metrics.footprint[1][0]<12.0);
    assert(metrics.cutaway&&metrics.restored);
    await pick(desk,false);
    const phone=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1.6,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    watch(phone,errors);await instrument(phone);await open(phone);await snapshots(phone,true);await pick(phone,true);
    assert.deepEqual(errors,[]);
    const thumb=await desk.evaluate(()=>{
      const T=THREE;
      const model=buildHongKongLandmark('western','map');
      const scene=new T.Scene();scene.background=new T.Color('#26434b');
      const sun=new T.DirectionalLight('#ffe5cb',2.55);sun.position.set(-10,30,23);scene.add(sun,new T.HemisphereLight('#e6effa','#5c5347',2.15),model);
      const camera=new T.OrthographicCamera(-36,36,22,-22,.1,350);
      camera.position.set(40,43,63);camera.lookAt(0,7.8,0);
      const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
      renderer.setSize(360,220);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.16;
      renderer.render(scene,camera);const result=renderer.domElement.toDataURL().split(',')[1];renderer.dispose();return result;
    });
    await fs.writeFile(path.resolve(__dirname,'../build-hong-kong/dist/thumbs/western.png'),Buffer.from(thumb,'base64'));
    console.log('11 views at both sizes, desktop click/mobile tap, finite model geometry and separation passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
