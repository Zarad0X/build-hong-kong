const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 for(const [label,width,height] of [['desktop',1366,900],['mobile',390,844]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce',isMobile:label==='mobile',hasTouch:label==='mobile'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8773/build-hong-kong/dist/index.html',{waitUntil:'domcontentloaded'});
  await page.locator('[data-landmark="coliseum"]').click();
  await page.locator('#inspect').click();
  await page.locator('#inspector[open]').waitFor();
  assert(await page.locator('#model-message').isHidden());
  const keys=['piazza','entrance','bluegate','station','roof'];
  assert.deepEqual(await page.locator('#model-views button').evaluateAll(nodes=>nodes.map(node=>node.dataset.modelView)),keys);
  for(const view of keys){
   const button=page.locator(`button[data-model-view="${view}"]`);
   await button.click();
   assert.equal(await button.getAttribute('aria-pressed'),'true');
   const canvas=page.locator('#model-stage canvas');
   assert(await canvas.isVisible());
   if(view==='bluegate'||view==='entrance') await page.locator('#model-stage').screenshot({path:path.join(__dirname,`v2-integrated-${label}-${view}.png`)});
  }
  console.log(label,'5 presets opened',errors);
  assert.deepEqual(errors,[]);
  await page.close();
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});
