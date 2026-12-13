const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const base='http://127.0.0.1:8765/';
const views=['overview','street','entrance','forecourt','main','ridge','altar','dragonwall','five','garden'];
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
  await page.goto(base+'?building=wts&view=main');
  await page.locator('#model-stage canvas').waitFor({timeout:30000});
  assert.equal(await page.locator('#model-name').innerText(),'嗇色園黃大仙祠');
  assert(!await page.locator('#model-message').isVisible());
  assert.equal(await page.locator('[data-model-view=main]').getAttribute('aria-pressed'),'true');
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
  assert.equal(await page.locator('.place').count(),24);
  await page.locator('[data-landmark=wts]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await mapReady(page);
  const xy=await page.evaluate(()=>{
    const s=HK_LANDMARKS.find(o=>o.id==='wts'),T=window.THREE;
    const c=maplibregl.MercatorCoordinate.fromLngLat(s.coordinates,0);
    const a=new T.Vector3(0,19.82,0).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(s.heading));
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
  assert.equal(await page.locator('#model-name').innerText(),'嗇色園黃大仙祠');
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try{
    const errors=[];
    const desk=await browser.newPage({viewport:{width:stand[0],height:stand[1]},deviceScaleFactor:1.25,reducedMotion:'reduce'});
    watch(desk,errors);await instrument(desk);await open(desk);await snapshot(desk,false);
    const stats=await desk.evaluate(()=>{
      const T=THREE,s=buildHongKongLandmark('wts'),m=buildHongKongLandmark('wts','map');
      s.userData.setPreviewView('main');s.updateMatrixWorld(true);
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
      const terrace=by(s,'wts_terraces'),main=by(s,'wts_main_altar'),g=by(s,'wts_good_wish_garden');
      const ext=new T.Box3().setFromObject(main);
      const shields=[drop(terrace,1.77,102),drop(terrace,48.10,70),drop(terrace,0,53.1),
          drop(terrace,7.1,47.60),drop(terrace,7.1,42.40),drop(terrace,0,23.60),drop(main,0,0)]
        .map(x=>x===null?null:Math.round(x*1000)/1000);
      const pond=[drop(g,42.3,-17.2),drop(g,60.9,-20),drop(g,3,-40)];
      const sizes=[s,m].map(count);
      s.userData.setPreviewView('altar');
      const altar=by(s,'wts_altar_interior').visible&&!by(s,'wts_architecture').visible;
      return {sizes,shields,pond,mainMin:ext.min.toArray(),mainMax:ext.max.toArray(),views:Object.keys(s.userData.detailViews),altar};
    });
    console.log(JSON.stringify(stats));
    await fs.writeFile(path.join(__dirname,'metrics.json'),JSON.stringify(stats,null,2));
    assert.deepEqual(stats.views,views);
    assert(stats.mainMax[1]>20.0&&stats.mainMax[1]<22.0);
    assert(stats.mainMax[0]-stats.mainMin[0]>28.0&&stats.mainMax[0]-stats.mainMin[0]<31);
    assert(stats.shields.every((h,i,a)=>h!==null&&(i===0||h>a[i-1])));
    assert(stats.pond[0]>6.2&&stats.pond[0]<6.7);
    assert(stats.pond[1]>7.3&&stats.pond[1]<9.4&&stats.altar);
    assert(stats.sizes[0].triangles<1700000&&stats.sizes[1].triangles<300000);
    if(process.argv.includes('draft')){
      assert.deepEqual(errors,[]);
      return;
    }
    const png=await desk.evaluate(()=>{
      const T=THREE,r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),scene=new T.Scene();
      r.setSize(400,400);r.setClearAlpha(0);r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.16;
      const key=new T.DirectionalLight(0xffeddb,2.2),rim=new T.DirectionalLight(0xb8d8ee,1.3),m=buildHongKongLandmark('wts');
      key.position.set(-100,230,170);rim.position.set(135,180,-100);
      const low=m.getObjectByName('wts_terraces');low.visible=false;
      m.getObjectByName('wts_planting').visible=false;
      m.getObjectByName('wts_two_entrances').visible=false;
      m.getObjectByName('wts_east_range').visible=false;
      m.getObjectByName('wts_west_range').visible=false;
      scene.add(new T.HemisphereLight(0xd8edff,0x717f86,2.22),key,rim,m);
      const cam=new T.OrthographicCamera(-45,45,45,-45,.05,1600),target=new T.Vector3(8,10,20);
      cam.position.copy(target).add(new T.Vector3().setFromSphericalCoords(1000,1.06,-.33));cam.lookAt(target);r.render(scene,cam);
      const data=r.domElement.toDataURL().split(',')[1];r.dispose();return data;
    });
    await fs.writeFile(path.join(__dirname,'../build-hong-kong/dist/thumbs/wts.png'),Buffer.from(png,'base64'));
    await pick(desk,false);
    await desk.locator('#close-model').click();
    await desk.locator('.atlas').screenshot({path:path.join(__dirname,'map.png')});
    const phone=await browser.newPage({viewport:{width:phoneSize[0],height:phoneSize[1]},isMobile:true,hasTouch:true,deviceScaleFactor:1.26,reducedMotion:'reduce'});
    watch(phone,errors);await instrument(phone);await open(phone);await snapshot(phone,true);
    assert(await phone.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
    await pick(phone,true);
    assert.deepEqual(errors,[]);
    console.log('Main roof, five level probes, bridge over the water, all view controls, both map picking methods and thumbnail passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
