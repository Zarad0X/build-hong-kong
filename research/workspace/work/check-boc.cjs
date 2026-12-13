const { chromium } = require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
(async () => {
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  const errors=[];
  try {
    const page=await browser.newPage({viewport:{width:820,height:760},ignoreHTTPSErrors:true});
    page.on('pageerror',e=>errors.push(e.message));
    page.on('requestfailed',r=>errors.push(r.url()+': '+r.failure().errorText));
    await page.goto(pathToFileURL(process.cwd()+'/work/boc-preview.html').href);
    const frame=page.frameLocator('iframe');
    const model=frame.locator('.boc-stage');
    await frame.locator('canvas').waitFor({timeout:12000});
    const before=await model.screenshot({path:'work/boc-assembled.png'});
    const slider=frame.getByRole('slider');
    await slider.focus();
    await slider.press('End');
    assert.equal(await slider.inputValue(),'100');
    assert.equal(await frame.locator('output').innerText(),'100%');
    const after=await model.screenshot({path:'work/boc-exploded.png'});
    assert(!before.equals(after));
    await frame.getByRole('button',{name:'俯视'}).click();
    assert.equal(await frame.getByRole('button',{name:'俯视'}).getAttribute('aria-pressed'),'true');
    const top=await model.screenshot({path:'work/boc-top.png'});
    assert(!after.equals(top));
    await slider.press('Home');
    await frame.getByRole('button',{name:'外观'}).click();
    assert.equal(await slider.inputValue(),'0');
    const box=await frame.locator('canvas').boundingBox();
    await page.mouse.move(box.x+box.width*.5,box.y+box.height*.5);
    await page.mouse.down();
    await page.mouse.move(box.x+box.width*.5+170,box.y+box.height*.5-18,{steps:8});
    await page.mouse.up();
    const rotated=await model.screenshot({path:'work/boc-rotated.png'});
    assert(!before.equals(rotated));
    await page.setViewportSize({width:340,height:690});
    await frame.locator('canvas').waitFor();
    assert(await frame.locator('#hk-boc-3d').evaluate(el=>el.scrollWidth<=el.clientWidth));
    if(errors.length) throw Error(errors.join('\n'));
    console.log('WebGL, 0%/100% separation, roof view, pointer orbit and 340px layout verified');
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1});
