const { chromium }=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
  const browser=await chromium.launch({headless:true,
    executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try {
    const p=await browser.newPage({viewport:{width:1120,height:760},deviceScaleFactor:1});
    const errors=[];
    p.on('pageerror',error=>errors.push(String(error)));
    p.on('console',entry=>{
      if(entry.type()==='error') errors.push(entry.text());
    });
    await p.goto('http://127.0.0.1:8772/kai-tak-stadium-review/preview.html');
    await p.waitForFunction(()=>window.review);
    const metrics=await p.evaluate(()=>{
      const {model,THREE}=review;
      const modelBounds=new THREE.Box3().setFromObject(model);
      const shell=model.getObjectByName("kai_tak_pearlescent_envelope");
      const shellBounds=new THREE.Box3().setFromObject(shell);
      const closed=[model.getObjectByName("kai_tak_east_retractable_roof_leaf").position.x,
        model.getObjectByName("kai_tak_west_retractable_roof_leaf").position.x];
      const openStats={...showView("roof")};
      const opened=[model.getObjectByName("kai_tak_east_retractable_roof_leaf").position.x,
        model.getObjectByName("kai_tak_west_retractable_roof_leaf").position.x];
      const closedStats={...showView("orbit")};
      const reclosed=[model.getObjectByName("kai_tak_east_retractable_roof_leaf").position.x,
        model.getObjectByName("kai_tak_west_retractable_roof_leaf").position.x];
      return {modelBounds:modelBounds.getSize(new THREE.Vector3()).toArray(),
        shellBounds:shellBounds.getSize(new THREE.Vector3()).toArray(),closed,opened,reclosed,openStats,closedStats,
        spec:model.userData.stadium};
    });
    assert.deepEqual(metrics.closed,[0,0]);
    assert.deepEqual(metrics.reclosed,[0,0]);
    assert.deepEqual(metrics.opened,[43.5,-43.5]);
    assert.deepEqual(metrics.spec.roofOpening,[87,141]);
    assert(Math.abs(metrics.shellBounds[0]-226)<2 && Math.abs(metrics.shellBounds[2]-282)<3);
    assert(metrics.spec.panelCount>=25000 && metrics.spec.panelCount<=28000);
    for(const view of process.argv.slice(2).length?process.argv.slice(2):["orbit","plan","harbour","entrance","facade","roof","east","west","southeast","north"]){
      await p.evaluate(view=>showView(view),view);
      await p.screenshot({path:path.join(__dirname,view+'.png')});
    }
    await p.setViewportSize({width:390,height:390});
    for(const view of ["orbit","harbour","entrance","facade","roof"]){
      await p.evaluate(view=>showView(view),view);
      await p.screenshot({path:path.join(__dirname,'mobile-'+view+'.png')});
    }
    assert.deepEqual(errors.filter(error=>!error.includes('favicon')),[]);
    console.log(JSON.stringify(metrics,null,2));
  } finally {
    await browser.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1});
