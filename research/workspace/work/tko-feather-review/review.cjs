const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const base='http://127.0.0.1:8765';
const coord=[114.2637034,22.3011486];
async function instrument(page){
  await page.addInitScript(()=>{
    let lib;
    Object.defineProperty(window,'maplibregl',{configurable:true,set(original){
      class CapturedMap extends original.Map{constructor(options){super(options);window.QAMap=this;}
        addLayer(layer,before){if(layer.id==='landmark-models'){
          const render=layer.render;
          layer.render=function(gl,matrix){window.QAProjection=Array.from(matrix);return render.call(this,gl,matrix);};
        }return super.addLayer(layer,before);}}
      lib={...original,Map:CapturedMap};},get(){return lib;}});
  });
}
const ready=page=>page.waitForFunction(()=>window.QAMap&&window.QAProjection&&!window.QAMap.isMoving()&&document.querySelector('#map').dataset.ready==='true');
async function focus(page){
  await page.locator('[data-landmark=tko]').click();await ready(page);
  await page.locator('.atlas').scrollIntoViewIfNeeded();
}
async function openFromBridge(page,tap){
  const [x,y]=await page.evaluate(([lng,lat])=>{
    const m=window.QAMap,T=window.THREE;
    const here=maplibregl.MercatorCoordinate.fromLngLat([lng,lat],8.21);
    const screen=new T.Vector3(here.x,here.y,here.z).applyMatrix4(new T.Matrix4().fromArray(window.QAProjection));
    const r=m.getCanvas().getBoundingClientRect();
    return [r.left+(screen.x+1)*r.width*.5,r.top+(1-screen.y)*r.height*.5];
  },coord);
  if(tap)await page.touchscreen.tap(x,y);else {
    await page.mouse.move(x,y);await page.locator('#map.has-building-hover').waitFor({timeout:6000});await page.mouse.click(x,y);
  }
  await page.locator('dialog[open] canvas').waitFor({timeout:7000});
  assert.equal(await page.locator('#model-name').innerText(),'將軍澳海濱南橋與長廊');
}
async function assertOverview(page){
  await page.locator('#overview').click();await ready(page);
  const kept=await page.evaluate(()=>{
    const r=window.QAMap.getCanvas().getBoundingClientRect();
    return HK_LANDMARKS.every(place=>{const p=window.QAMap.project(place.coordinates);return p.x>8&&p.x<r.width-8&&p.y>8&&p.y<r.height-8;});
  });assert(kept,'all landmarks fit in the expanded overview');
}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:1450,height:1010},deviceScaleFactor:1.4,reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{if(msg.type()==='error' && /THREE|WebGL|Shader/.test(msg.text())) errors.push(msg.text());});
  await instrument(page);
  await page.goto(base+'/?building=tko');
  const stage=page.locator('#model-stage');
  await stage.locator('canvas').waitFor({timeout:14000});
  assert(!await page.locator('#model-message').isVisible());
  for(const view of ['waterfront','bridge','west']) {
    await page.locator(`[data-model-view=${view}]`).click();
    assert.equal(await page.locator(`[data-model-view=${view}]`).getAttribute('aria-pressed'),'true');
    await stage.screenshot({path:path.join(__dirname,view+'.png')});
  }
  const stats=await page.evaluate(()=>{
    const T=window.THREE,m=window.buildHongKongLandmark('tko');
    const bridge=m.getObjectByName('south_bridge_150m'),arch=m.getObjectByName('diagonal_steel_arch_and_hangers');
    const hangers=m.getObjectByName('twenty_eight_plate_hangers');
    const box=new T.Box3().setFromObject(bridge),land=new T.Box3().setFromObject(m.getObjectByName('tko_two_waterfront_walkways'));
    let triangles=0,meshes=0,hangerPlates=0;
    m.traverseVisible(o=>{if(o.isMesh){meshes++;triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);assertFinite(o.geometry.attributes.position.array);}});
    function assertFinite(a){for(const k of a) if(!Number.isFinite(k)) throw new Error('invalid position');}
    hangers.traverse(o=>{if(o.isInstancedMesh&&o.material.color.getHex()===0xa4b4bb) hangerPlates+=o.count;});
    const groups=m.getObjectByName('tko_two_waterfront_walkways').children.filter(o=>o.name==='bank_paving');
    const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0));
    m.updateMatrixWorld(true);
    const walkHit=(x,z)=>{
      ray.ray.origin.set(x,30,z);
      return ray.intersectObjects(groups,true).length;
    };
    const endpoints=groups.map(g=>{
      const fade=g.userData.bankFade;
      return fade.ends.map(p=>[0,8,32,85].map(d=>fade.opacity(new T.Vector3(p.x+p.z*d,2,p.y+p.w*d))));
    });
    return {endpoints, centralPaving:walkHit(-67,-83)>0, invisibleTip:walkHit(-68,-191)===0, bridgeWidth:box.max.x-box.min.x,top:box.max.y,landBounds:land.getSize(new T.Vector3()).toArray(),triangles,meshes,hangerPlates,
      arch:!!arch,waterHidden:!m.getObjectByName('tko_studio_water').visible};
  });console.log(stats);
  assert(stats.arch&&stats.hangerPlates===28&&stats.waterHidden);
  assert(stats.bridgeWidth>147&&stats.bridgeWidth<153&&stats.top>23&&stats.top<27);
  assert(stats.landBounds[2]>336&&stats.meshes<180&&stats.triangles<575000);
  assert(stats.centralPaving&&stats.invisibleTip);
  for(const pair of stats.endpoints) for(const [tip,begin,middle,inside] of pair) assert(tip===0&&begin>0&&begin<.1&&middle>.35&&middle<.65&&inside===1);
  const shots=await page.evaluate(()=>{
    const T=window.THREE,model=window.buildHongKongLandmark('tko'),s=new T.Scene();
    model.userData.setPreviewView('waterfront'); s.add(model,new T.HemisphereLight(0xd8edff,0x717f86,2.45));
    s.background=new T.Color(0x1e3341);
    for(const [c,i,x,y,z] of [[0xffead0,2.3,-100,230,170],[0xb5e1ff,1.5,135,190,-100]]){
      const light=new T.DirectionalLight(c,i);light.position.set(x,y,z);s.add(light);
    }
    const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
    r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.06;
    r.setSize(1450,1060,false);
    const camera=new T.OrthographicCamera(-175,175,127.9,-127.9,.1,1300);
    camera.position.set(-105,425,320);camera.lookAt(-24,3,-16);
    r.render(s,camera);
    const overview=r.domElement.toDataURL().split(',')[1];
    const detail=new T.PerspectiveCamera(55,1450/1060,.1,500);
    detail.position.set(-74.2,4.69,-32.5);detail.lookAt(-39.2,6.1,-1.85);
    r.render(s,detail);
    const eye=r.domElement.toDataURL().split(',')[1];
    r.setSize(192,192,false);
    const thumb=new T.OrthographicCamera(-147,147,147,-147,.1,1600);
    thumb.position.set(-74,360,305);thumb.lookAt(-20,5,-14);
    r.render(s,thumb);
    const thumbnail=r.domElement.toDataURL().split(',')[1];
    r.dispose();return {overview,eye,thumbnail};
  });
  for(const [key,b] of Object.entries(shots))await fs.writeFile(path.join(__dirname,key+'.png'),Buffer.from(b,'base64'));
  if(process.argv.includes('thumb')) await fs.copyFile(path.join(__dirname,'thumbnail.png'),path.join(__dirname,'../build-hong-kong/dist/thumbs/tko.png'));
  assert.deepEqual(errors,[]);
  if(process.argv.includes('full')){
    const ss=await stage.screenshot(),box=await stage.boundingBox();
    await page.mouse.move(box.x+box.width*.48,box.y+box.height*.56);
    await page.mouse.down();await page.mouse.move(box.x+box.width*.62,box.y+box.height*.46,{steps:4});await page.mouse.up();
    assert(!(await stage.screenshot()).equals(ss));
    await page.keyboard.press('Escape');await ready(page);
    assert.equal(await page.locator('.place').count(),10);
    assert.equal(await page.locator('.map-pin,.pin').count(),0);
    await assertOverview(page);await focus(page);
    await page.locator('.atlas').screenshot({path:path.join(__dirname,'focused-map.png')});
    await openFromBridge(page,false);
    await page.close();
    const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    mobile.on('pageerror',e=>errors.push(e.message));
    await instrument(mobile);await mobile.goto(base+'/?building=tko&view=west');
    await mobile.locator('dialog[open] canvas').waitFor({timeout:14000});
    assert.equal(await mobile.locator('[data-model-view=west]').getAttribute('aria-pressed'),'true');
    assert(await mobile.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
    await mobile.locator('#model-stage').screenshot({path:path.join(__dirname,'west-phone.png')});
    await mobile.locator('#close-model').click();await ready(mobile);
    await assertOverview(mobile);await focus(mobile);
    await openFromBridge(mobile,true);
    assert.deepEqual(errors,[]);console.log('Desktop and phone direct links, rotation, overview and clicking the actual bridge passed.');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
