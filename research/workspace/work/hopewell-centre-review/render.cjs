const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const host='http://127.0.0.1:8765/';
const presets=['overlook','street','escalators','hillside','kennedy','lobby','lift','cabin','crown','roof','restaurant','revolve','night'];
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
  try{
    const errors=[];
    for(const mobile of (process.argv.includes('draft')?[false]:[false,true])){
      const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1510,height:1000},
        deviceScaleFactor:mobile?1.2:1,hasTouch:mobile,isMobile:mobile,reducedMotion:'reduce'});
      const prefix=mobile?'phone-':'';
      page.on('pageerror',error=>errors.push(error.message));
      page.on('console',msg=>{if(msg.type()==='error'&&/WebGL|THREE|Shader/.test(msg.text())){errors.push(msg.text());}});
      await page.goto(host+'?building=hopewell&view=overlook');
      await page.locator('dialog[open] canvas').waitFor();
      assert.equal(await page.locator('#model-name').textContent(),'合和中心');
      for(const view of presets){
        const button=page.locator(`[data-model-view=${view}]`);
        await button.click();
        assert.equal(await button.getAttribute('aria-pressed'),'true');
        await page.locator('#model-stage').screenshot({path:path.join(__dirname,prefix+view+'.png')});
        console.log(prefix+view);
      }
      assert(await page.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
      assert(!(await page.locator('#model-message').isVisible()));
      await page.close();
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
