const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root='http://127.0.0.1:8772';
const before=fs.readFileSync(path.join(__dirname,'stadium-before.js'),'utf8');
const artifact=(name)=>path.join(__dirname,name);
const views=['orbit','entrance','facade','harbour','garden','roof','roofdetail'];
const preset=(page,view,shot)=>page.evaluate(({view,shot})=>({...showView(view,shot)}),{view,shot});
const capture=(page,file,locator)=>locator?locator.screenshot({path:artifact(file)}):page.screenshot({path:artifact(file)});
function monitor(page,errors){
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{
    if(msg.type()==='error'&&/THREE|WebGL|Shader|SyntaxError/.test(msg.text())) errors.push(msg.text());
  });
}
const select=(page)=>page.locator('[data-landmark=kaitak]').click();
const appSource=fs.readFileSync(path.resolve(__dirname,'../build-hong-kong/dist/app.js'),'utf8');
const instrumentedApp=appSource
  .replace('map.addControl(new maplibregl.NavigationControl','window.ktMap=map;\n    map.addControl(new maplibregl.NavigationControl')
  .replace('renderer.resetState();\n        renderer.render(scene,camera);',
    `window.ktLayerProjection=Array.from(matrix);
        window.ktLayerPass=projection=>layer.render(gl,projection??matrix);
        renderer.resetState();
        const ktStart=performance.now();
        renderer.render(scene,camera);
        if(window.ktMapSamples) window.ktMapSamples.push({ms:performance.now()-ktStart,...renderer.info.render});`);
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  try {
    const errors=[];
    const results={before:{},after:{}};
    if(!process.argv.includes('--map-only')){
    const [v1,v2]=await Promise.all([browser.newPage({viewport:{width:1120,height:760}}),browser.newPage({viewport:{width:1120,height:760}})]);
    for(const p of [v1,v2]) monitor(p,errors);
    await v1.route(/kai-tak-stadium\.js(?:\?.*)?$/,route=>route.fulfill({contentType:'application/javascript',body:before}));
    await Promise.all([v1,v2].map(p=>p.goto(root+'/kai-tak-stadium-review/preview.html')));
    const shots=await v2.evaluate(()=>review.model.userData.detailViews);
    for(const view of views){
      for(const [version,p] of [['before',v1],['after',v2]]){
        results[version][view]=await preset(p,view,shots[view]);
        await capture(p,version+'-'+view+'.png');
      }
    }
    for(const [version,p] of [['before',v1],['after',v2]]){
      await p.setViewportSize({width:390,height:390});
      for(const view of ['entrance','facade','garden','roof','roofdetail']){
        const shot={...shots[view]};
        if(view==='entrance') shot.distance*=1.22;
        await preset(p,view,shot);
        await capture(p,version+'-mobile-'+view+'.png');
      }
      await p.close();
    }
    }
    if(!process.argv.includes('--views-only')){
    let matchedProjection;
    for(const version of ['before','after']){
      const p=await browser.newPage({viewport:{width:1360,height:930},reducedMotion:'reduce'});
      monitor(p,errors);
      p.on('pageerror',e=>console.error(version,'page error',e.message));
      p.on('console',e=>{if(e.type()==='error')console.error(version,e.text().slice(0,140));});
      if(version.startsWith('before')) await p.route(/kai-tak-stadium\.js(?:\?.*)?$/,route=>route.fulfill({contentType:'application/javascript',body:before}));
      await p.route(/\/app\.js(?:\?.*)?$/,route=>route.fulfill({contentType:'application/javascript',body:instrumentedApp}));
      await p.goto(root+'/build-hong-kong/dist/',{waitUntil:'domcontentloaded'});
      await p.waitForFunction(()=>window.ktMap&&window.ktLayerPass&&document.querySelector('#map').dataset.ready==='true',{},{timeout:20000})
        .catch(async error=>{console.error(await p.evaluate(()=>[!!window.ktMap,document.querySelector('#map').dataset.ready,document.querySelector('#map-message').textContent]));throw error;});
      await select(p);
      if(!matchedProjection){
        const old=await p.evaluate(()=>window.ktLayerProjection.join(','));
        await p.evaluate(()=>window.ktMap.jumpTo({
          center:[114.19735565,22.32221305],zoom:15.7,pitch:46,bearing:30
        }));
        await p.waitForFunction(old=>window.ktLayerProjection.join(',')!==old,old,{timeout:12000});
        matchedProjection=await p.evaluate(()=>window.ktLayerProjection);
      }
      const samples=await p.evaluate(projection=>{
        window.ktMapSamples=[];
        for(let i=0;i<11;i++) window.ktLayerPass(projection);
        return window.ktMapSamples.slice(2);
      },matchedProjection);
      console.log(version,'collected',samples.length,'map render samples');
      results[version]??={};
      results[version].map=samples;
      if(!version.includes('repeat')) await capture(p,version+'-integrated-map.png',p.locator('.atlas'));
      await p.close();
      assert(samples.length>=6,'missing map frames: '+version);
    }
    }
    assert.deepEqual(errors,[]);
    fs.writeFileSync(artifact(process.argv.includes('--map-only')?'finesse-map-metrics.json':'finesse-metrics.json'),JSON.stringify(results,null,2)+'\n');
    const quantile=(arr,p)=>arr.slice().sort((a,b)=>a-b)[Math.floor((arr.length-1)*p)];
    for(const version of ['before','after']){
      const arr=results[version]?.map;
      if(!arr) continue;
      console.log(version,arr.length,'all-14 map frames, median',quantile(arr.map(x=>x.ms),.5).toFixed(2),'ms, p90',
        quantile(arr.map(x=>x.ms),.9).toFixed(2),'ms, median triangles',quantile(arr.map(x=>x.triangles),.5));
    }
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
