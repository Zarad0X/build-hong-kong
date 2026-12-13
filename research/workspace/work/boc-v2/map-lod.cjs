// NODE_PATH must include Playwright. Pass a built or deployed site with trailing slash.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const host=process.argv[2]||'http://127.0.0.1:8895/';
async function run(browser,mobile){
  const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1400,height:980},
    isMobile:mobile,hasTouch:mobile,deviceScaleFactor:mobile?2:1,reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error'&&/THREE|WebGL|Shader/.test(m.text()))errors.push(m.text())});
  await page.addInitScript(()=>{
    let lib,make;
    window.audit={builds:0,level:()=>-1};
    Object.defineProperty(window,'maplibregl',{configurable:true,set(x){
      lib={...x,Map:class extends x.Map{constructor(o){super(o);audit.map=this}}};
    },get(){return lib}});
    Object.defineProperty(window,'createBocMapLod',{configurable:true,set(x){
      make=options=>{
        const {base,target}=options;
        const meshes=target.meshes;
        const glass=meshes.find(m=>m.material===base.userData.facade.glass);
        const build=window.buildHongKongLandmark;
        window.buildHongKongLandmark=(id,mode)=>{
          const start=performance.now(),m=build(id,mode);
          if(id==='boc'&&mode==='mapExterior'){
            audit.model=m;audit.builds++;audit.buildMs=performance.now()-start;
          }
          return m;
        };
        audit.level=()=>{
          if(!base.visible&&audit.model?.visible&&target.meshes!==meshes)return 2;
          if(!base.visible||audit.model?.visible||target.meshes!==meshes)return -1;
          return glass.material===base.userData.facade.glass?0:1;
        };
        return x(options);
      };
    },get(){return make}});
  });
  await page.goto(host+'?map=boc',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.querySelector('#map').dataset.ready==='true'&&audit.level()===2);
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('#inspector[open]').count(),0);
  if(process.env.SHOTS)await page.locator('#map canvas').first().screenshot({path:process.env.SHOTS+(mobile?'mobile':'desktop')+'.png'});
  const stats=await page.evaluate(()=>{
    let triangles=0,draws=0,lights=0;
    audit.model.traverseVisible(o=>{
      if(o.isLight)lights++;
      if(!o.isMesh)return;
      draws++;
      triangles+=(o.geometry.index||o.geometry.attributes.position).count/3*(o.count||1);
    });
    return {triangles,draws,lights,buildMs:audit.buildMs};
  });
  assert(stats.triangles>60000&&stats.triangles<200000&&stats.lights===0);
  const rect=await page.locator('#map canvas').first().boundingBox();
  const x=rect.x+rect.width/2,y=rect.y+rect.height*.36;
  if(mobile)await page.touchscreen.tap(x,y);
  else{
    await page.mouse.move(x,y);
    await page.locator('#map.has-building-hover').waitFor({timeout:4000});
    await page.mouse.click(x,y);
  }
  await page.locator('#inspector[open]').waitFor({timeout:5000});
  assert.equal(await page.locator('#model-name').innerText(),'中銀大廈');
  await page.locator('#close-model').click();
  const check=async level=>page.waitForFunction(n=>audit.level()===n,level,{timeout:3000});
  for(const [zoom,level] of [[16.55,2],[16,1],[16.55,1],[17.1,2],[14,0],[16,1],[19,2]]){
    await page.evaluate(zoom=>audit.map.jumpTo({zoom}),zoom);
    await check(level);
  }
  await page.locator('#mode').click();await check(0);
  await page.locator('#mode').click();await check(2);
  await page.evaluate(()=>audit.map.jumpTo({center:[114.19,22.30]}));await check(0);
  await page.evaluate(()=>audit.map.jumpTo({center:HK_LANDMARKS[0].coordinates,zoom:20.5,pitch:64}));await check(2);
  const probe=await page.evaluate(async()=>{
    const {model,map}=audit,eye=model.userData.facade.view.eye;
    const start=eye.clone(),times=[];
    for(let i=0;i<25;i++){
      const t=performance.now();
      await new Promise(resolve=>{
        map.once('render',resolve);
        map.jumpTo({bearing:-143+i*3.5,zoom:19-i*.04});
      });
      times.push(performance.now()-t);
    }
    times.sort((a,b)=>a-b);
    return {moved:start.distanceTo(eye),builds:audit.builds,medianMs:times[12],p95Ms:times[23]};
  });
  console.log(mobile?'mobile':'desktop',stats,probe);
  assert(probe.moved>20&&probe.builds===1);
  assert.deepEqual(errors,[]);
  await page.close();
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try{for(const mobile of [false,true])await run(browser,mobile)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1;});
