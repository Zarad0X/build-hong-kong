const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');

const base='http://127.0.0.1:8765';
const settled=page=>page.waitForFunction(()=>window.__mapQA&&!window.__mapQA.isMoving());
const state=page=>page.evaluate(()=>{
  const map=window.__mapQA,c=map.getCenter();
  return {bearing:map.getBearing(),pitch:map.getPitch(),zoom:map.getZoom(),lng:c.lng,lat:c.lat};
});
const angle=(a,b)=>((a-b+540)%360)-180;
function almost(actual,expected,tolerance=.01){
  assert(Math.abs(actual-expected)<tolerance,`expected ${expected}, got ${actual}`);
}
function stays(before,after){
  for(const field of ['zoom','lng','lat']) almost(after[field],before[field],.000001);
}
async function prepare(page){
  await page.addInitScript(()=>{
    let lib;
    Object.defineProperty(window,'maplibregl',{
      configurable:true,
      set(original){
        class CapturedMap extends original.Map {
          constructor(options) { super(options);window.__mapQA=this; }
        }
        lib={...original,Map:CapturedMap};
      },
      get(){return lib;}
    });
  });
  await page.goto(base);
  await page.locator('#map[data-ready=true]').waitFor({timeout:25000});
  await settled(page);
}
async function mousePoint(page){
  return page.evaluate(()=>{
    const canvas=window.__mapQA.getCanvas();
    const r=canvas.getBoundingClientRect();
    for(const p of [[.72,.39],[.55,.33],[.69,.58],[.38,.43]]){
      const x=r.left+r.width*p[0],y=r.top+r.height*p[1];
      if(document.elementFromPoint(x,y)===canvas) return [x,y];
    }
    throw Error('No empty map canvas point');
  });
}
async function drag(page,button,dx,dy){
  const [x,y]=await mousePoint(page);
  await page.mouse.move(x,y);
  await page.mouse.down({button});
  if(button==='middle') assert(await page.locator('#map.is-rotating').count());
  await page.mouse.move(x+dx,y+dy,{steps:9});
  await page.mouse.up({button});
  await settled(page);
  assert.equal(await page.locator('#map.is-rotating').count(),0);
}

(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    const desktop=await browser.newPage({viewport:{width:1390,height:970},reducedMotion:'reduce'});
    const errors=[],tiles=[];
    desktop.on('pageerror',e=>errors.push(e.message));
    desktop.on('response',r=>{if(r.ok()&&r.url().endsWith('.pbf'))tiles.push(r.url());});
    await prepare(desktop);
    assert.equal(await desktop.locator('.map-pin').count(),8);
    const initial=await state(desktop);
    await drag(desktop,'middle',65,23);
    const middle=await state(desktop);
    almost(angle(middle.bearing,initial.bearing),52);
    almost(middle.pitch-initial.pitch,-11.5);
    stays(initial,middle);
    const left=desktop.getByRole('button',{name:'向左旋轉地圖 30 度'});
    const right=desktop.getByRole('button',{name:'向右旋轉地圖 30 度'});
    await left.click();
    await left.focus();
    await desktop.keyboard.press('Enter');
    const twoClicks=await state(desktop);
    almost(angle(twoClicks.bearing,middle.bearing),60);
    almost(twoClicks.pitch,middle.pitch);
    stays(middle,twoClicks);
    await right.click();
    const afterRightButton=await state(desktop);
    almost(angle(afterRightButton.bearing,twoClicks.bearing),-30);
    await drag(desktop,'left',73,15);
    const afterPan=await state(desktop);
    almost(angle(afterPan.bearing,afterRightButton.bearing),0);
    almost(afterPan.pitch,afterRightButton.pitch);
    assert(Math.hypot(afterPan.lng-afterRightButton.lng,afterPan.lat-afterRightButton.lat)>.0005);
    await drag(desktop,'right',27,-12);
    const afterNativeRotate=await state(desktop);
    assert(Math.abs(angle(afterNativeRotate.bearing,afterPan.bearing))>8);
    const [x,y]=await mousePoint(desktop);
    await desktop.mouse.move(x,y);
    await desktop.mouse.wheel(0,-180);
    await desktop.waitForFunction(zoom=>window.__mapQA.getZoom()>zoom+.125,afterNativeRotate.zoom);
    await settled(desktop);
    await desktop.locator('#mode').click();
    await settled(desktop);
    const flat=await state(desktop);
    almost(flat.pitch,0);
    await drag(desktop,'middle',43,-40);
    const flatRotated=await state(desktop);
    almost(flatRotated.pitch,0);
    almost(angle(flatRotated.bearing,flat.bearing),34.4);
    await desktop.locator('#mode').click();
    await settled(desktop);
    await desktop.getByRole('button',{name:'回到維港全覽'}).click();
    await settled(desktop);
    assert(tiles.length>0,'No vector tiles loaded');
    await desktop.screenshot({path:'work/map-rotation-desktop.png'});
    await desktop.getByRole('button',{name:'定位M+ 博物館'}).click();
    await desktop.getByRole('button',{name:'查看單體'}).click();
    await desktop.locator('dialog[open] canvas').waitFor();
    assert.equal(await desktop.locator('[data-model-view=harbour]').getAttribute('aria-pressed'),'true');
    assert.deepEqual(errors,[]);

    const mobile=await browser.newPage({viewport:{width:320,height:760},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    await prepare(mobile);
    const overlaps=await mobile.locator('.map-actions').evaluate(actions=>{
      const a=actions.getBoundingClientRect(),h=document.querySelector('.scene-heading').getBoundingClientRect();
      return a.left<h.right&&a.bottom>h.top&&a.top<h.bottom;
    });
    assert(!overlaps,'Controls overlap the map heading on a narrow phone');
    const mobileBefore=await state(mobile);
    await mobile.getByRole('button',{name:'向左旋轉地圖 30 度'}).tap();
    const mobileAfter=await state(mobile);
    almost(angle(mobileAfter.bearing,mobileBefore.bearing),30);
    stays(mobileBefore,mobileAfter);
    await mobile.screenshot({path:'work/map-rotation-mobile.png'});
    console.log(`Middle drag changes bearing and pitch, buttons work by keyboard and touch, 2D stays flat, existing pan, right drag, zoom and model routes still work. ${tiles.length} vector tiles.`);
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
