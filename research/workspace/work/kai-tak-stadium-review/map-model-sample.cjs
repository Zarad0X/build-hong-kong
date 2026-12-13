const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'stadium-before.js'),'utf8');
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try {
    const results=[];
    for(const before of [true,false,true,false]){
      const p=await browser.newPage({viewport:{width:670,height:420},deviceScaleFactor:1});
      if(before)await p.route(/kai-tak-stadium\.js$/,route=>route.fulfill({contentType:'application/javascript',body:source}));
      await p.goto('http://127.0.0.1:8772/kai-tak-stadium-review/preview.html?view=orbit');
      await p.waitForFunction(()=>window.review);
      const result=await p.evaluate(()=>{
        const {model,renderer,THREE,scene}=review;
        model.userData.setPreviewView('map');
        const camera=new THREE.Camera();
        const viewport=new THREE.PerspectiveCamera(48,670/420,.15,1200);
        renderer.setSize(670,420);
        renderer.toneMappingExposure=1.12;
        const gl=renderer.getContext();
        const paint=i=>{
          viewport.position.set(370*Math.cos(i*.17),340,370*Math.sin(i*.17));
          viewport.lookAt(0,14,-18);
          viewport.updateMatrixWorld(true);
          camera.projectionMatrix.copy(viewport.projectionMatrix).multiply(viewport.matrixWorldInverse);
          const start=performance.now();
          renderer.render(scene,camera);
          gl.finish();
          return performance.now()-start;
        };
        for(let i=0;i<8;i++) paint(i);
        const ms=Array.from({length:22},(_,i)=>paint(i+8)).sort((a,b)=>a-b);
        return {median:ms[10],p90:ms[18],samples:ms.length,...renderer.info.render};
      });
      results.push({before,...result});
      console.log(JSON.stringify(results.at(-1)));
      await p.close();
    }
    fs.writeFileSync(path.join(__dirname,'map-model-sample.json'),JSON.stringify(results,null,2)+'\n');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
