const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
 args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try {
   const p=await browser.newPage({viewport:{width:1280,height:830}});
   await p.goto('http://127.0.0.1:8765/');
   await p.locator('#map[data-ready="true"]').waitFor({timeout:25000});
   const map=p.locator('#map canvas');
   const overview=await map.screenshot();
   await p.getByRole('button',{name:'定位中銀大廈'}).click();
   await p.waitForTimeout(1100);
   assert(!overview.equals(await map.screenshot()));
   await p.getByRole('button',{name:'查看單體'}).click();
   const solo=p.locator('#model-stage canvas');
   const original=await solo.screenshot();
   const b=await solo.boundingBox();
   await p.mouse.move(b.x+b.width*.52,b.y+b.height*.42);
   await p.mouse.down();
   await p.mouse.move(b.x+b.width*.72,b.y+b.height*.53,{steps:8});
   await p.mouse.up();
   const rotated=await solo.screenshot();
   assert(!original.equals(rotated));
   await p.mouse.wheel(0,-220);
   assert(!rotated.equals(await solo.screenshot()));
   console.log('Animated map flight, model orbit and wheel zoom passed.');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
