const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:1400,height:1000},deviceScaleFactor:2,reducedMotion:'reduce'});
  await page.goto('http://127.0.0.1:8765/?building=ifc');
  const stage=page.locator('#model-stage');
  await stage.locator('canvas').waitFor({timeout:18000});
  for(const view of ['harbour','crown','entrance']){
   await page.locator('[data-model-view='+view+']').click();
   await stage.screenshot({path:'work/ifc-hd-'+view+'.png',scale:'device'});
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
