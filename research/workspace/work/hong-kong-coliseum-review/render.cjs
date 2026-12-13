const path=require('node:path');
const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 const page=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error') errors.push(e.text());});
 await page.goto('http://127.0.0.1:8773/hong-kong-coliseum-review/studio.html',{waitUntil:'load'});
 for(const name of ['piazza','entrance','station','roof','bluegate','facade']){
   const props=name==='facade'?{target:[-8,11.0,14],theta:-.78,phi:1.627,distance:143,fieldOfView:44,shadow:true}:{shadow:true};
   const stats=await page.evaluate(([name,props])=>render(name==='facade'?'piazza':name,props),[name,props]);
   await page.locator('canvas').screenshot({path:path.join(__dirname,'render-'+name+'.png')});
   console.log(name,JSON.stringify(stats));
 }
 await page.setViewportSize({width:390,height:465});
 for(const name of ['piazza','entrance','station','roof','bluegate']){
  await page.evaluate(name=>{
   const setup={shadow:true};
   if(name==='entrance') setup.distance=26.5*1.22;
   return render(name,setup);
  },name);
  await page.locator('canvas').screenshot({path:path.join(__dirname,'mobile-'+name+'.png')});
 }
 console.log('Errors',errors);await browser.close();
 if(errors.some(e=>!e.includes('404'))) process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
