const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const site='http://127.0.0.1:8765';
const mark='/?building=mplus';
const place=[114.1591515,22.3008309];
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:1020},deviceScaleFactor:1.5,reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.addInitScript(()=>{
    let lib;
    Object.defineProperty(window,'maplibregl',{configurable:true,
      set(original){class CapturedMap extends original.Map{constructor(options){super(options);window.QAMap=this;}}
        lib={...original,Map:CapturedMap};},get(){return lib;}});
  });
  await page.goto(site+mark);
  const stage=page.locator('#model-stage');
  await stage.locator('canvas').waitFor({timeout:14000});
  assert(!await page.locator('#model-message').isVisible());
  for(const n of ['harbour','podium','roof','media']){
    await page.locator(`[data-model-view=${n}]`).click();
    assert.equal(await page.locator(`[data-model-view=${n}]`).getAttribute('aria-pressed'),'true');
    await stage.screenshot({path:path.join(__dirname,n+'.png')});
  }
  const measured=await page.evaluate(()=>{
    const T=window.THREE,m=window.buildHongKongLandmark('mplus');
    const bounds=new T.Box3().setFromObject(m);let meshes=0,instances=0,triangles=0;
    m.traverseVisible(x=>{if(x.isMesh){meshes++;instances+=x.count??1;
      triangles+=(x.geometry.index?.count??x.geometry.attributes.position.count)/3*(x.count??1);
      for(const val of x.geometry.attributes.position.array) if(!Number.isFinite(val)) throw new Error('Invalid geometry');}});
    return {top:bounds.max.y,meshes,instances,triangles,beds:m.getObjectByName('mapped_roof_garden_planting_beds').children.filter(x=>x.name).length,
      artPark:!!m.getObjectByName('art_park_entrance_and_main_hall'),sky:!!m.getObjectByName('north_east_sawtooth_skylight_bank')};
  });
  console.log(measured);
  assert(Math.abs(measured.top-94)<.05);
  assert(measured.artPark&&measured.sky&&measured.beds>15);
  assert(await stage.evaluate(el=>el.classList.contains('media-preview')));
  await page.addScriptTag({content:'window.updatedMPlus=window.buildMPlusMuseum'});
  await page.addScriptTag({path:path.join(__dirname,'previous.js')});
  const shots=await page.evaluate(()=>{
    const T=window.THREE;
    const render=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
    render.setSize(1260,950,false);render.toneMapping=T.ACESFilmicToneMapping;render.toneMappingExposure=1.12;
    render.outputColorSpace=T.SRGBColorSpace;
    function setup(m){
      const scene=new T.Scene();scene.background=new T.Color(0x233744);
      scene.add(m,new T.HemisphereLight(0xd8edff,0x717f86,2.45));
      for(const [c,i,x,y,z] of [[0xffead0,2.3,-100,230,170],[0xb5e1ff,1.5,135,190,-100]]){
        const light=new T.DirectionalLight(c,i);light.position.set(x,y,z);scene.add(light);
      }return scene;
    }
    function renderShot(m,camera,target){
      camera.lookAt(...target);
      render.render(setup(m),camera);
      return render.domElement.toDataURL().split(',')[1];
    }
    const old=window.buildMPlusMuseum(), now=window.updatedMPlus();
    const high=new T.OrthographicCamera(-110,110,82.94,-82.94,.1,1200);
    high.position.set(-177,198,231);
    const before=renderShot(old,high,[0,40,0]);
    const after=renderShot(now,high,[0,40,0]);
    const top=new T.OrthographicCamera(-95,95,71.62,-71.62,.1,800);
    top.position.set(0,420,1);top.up.set(0,0,-1);
    const plan=renderShot(now,top,[0,28,1]);
    const sea=new T.PerspectiveCamera(58,1260/950,.1,540);
    sea.position.set(-28.6,4.15,84);
    const promenade=renderShot(now,sea,[-3.5,7.4,44.2]);
    const thumbnail=new T.OrthographicCamera(-99,99,99,-99,.1,1300);
    thumbnail.position.set(-124,170,218);
    render.setSize(192,192,false);
    const thumb=renderShot(now,thumbnail,[0,41,0]);
    render.dispose();
    return {before,after,plan,promenade,thumb};
  });
  for(const [n,b] of Object.entries(shots)){
    await fs.writeFile(path.join(__dirname,n+'.png'),Buffer.from(b,'base64'));
  }
  if(process.argv.includes('thumb')) await fs.copyFile(path.join(__dirname,'thumb.png'),path.join(__dirname,'../build-hong-kong/dist/thumbs/mplus.png'));
  assert.deepEqual(errors,[]);
  if(process.argv.includes('full')){
    const box=await stage.boundingBox();
    const a=await stage.screenshot();
    await page.mouse.move(box.x+box.width*.47,box.y+box.height*.45); await page.mouse.down();
    await page.mouse.move(box.x+box.width*.60,box.y+box.height*.55,{steps:4}); await page.mouse.up();
    assert(!(await stage.screenshot()).equals(a));
    await page.keyboard.press('Escape');
    await page.waitForFunction(()=>window.QAMap&&!window.QAMap.isMoving()&&document.querySelector('#map').dataset.ready==='true');
    assert.equal(await page.locator('.place').count(),9);
    assert.equal(await page.locator('.map-pin,.pin').count(),0);
    await page.locator('.atlas').screenshot({path:path.join(__dirname,'map.png')});
    const point=await page.evaluate(({place,height})=>{
      const m=window.QAMap; const mp=m.transform.locationCoordinate(place);
      const t=m.transform;
      // Find a clear visible point on the tall media facade by projecting a location slightly behind the podium edge.
      const p=m.project(place),r=m.getCanvas().getBoundingClientRect();return [r.left+p.x,r.top+p.y];
    },{place,height:15});
    await page.mouse.click(...point);
    await page.locator('dialog[open] canvas').waitFor({timeout:7000});
    assert.equal(await page.locator('#model-name').innerText(),'M+ 博物館');
    await page.close();
    const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    mobile.on('pageerror',e=>errors.push(e.message));
    for(const n of ['roof','podium','media']){
      await mobile.goto(site+mark+'&view='+n);
      await mobile.locator('dialog[open] canvas').waitFor({timeout:14000});
      assert.equal(await mobile.locator(`[data-model-view=${n}]`).getAttribute('aria-pressed'),'true');
      assert(await mobile.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
      await mobile.locator('#model-stage').screenshot({path:path.join(__dirname,n+'-mobile.png')});
    }
    assert.deepEqual(errors,[]);
    console.log('Verified desktop and mobile view links, map model selection, and media wall.');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
