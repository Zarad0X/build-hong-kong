const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const p=require('node:path');
const poses=[
 {eye:[-8.8,2.51,11.4],look:[4.55,9.9,5.6]},
 {eye:[11.42,2.65,-5.7],look:[1.6,9.3,6.45]},
 {eye:[11.15,2.2,22.5],look:[1.5,9.65,3.8]},
 {eye:[-12.2,2.53,17.4],look:[3.54,9.72,2.96]},
 {eye:[4.7,2.43,-7.55],look:[1.22,9.84,6.6]},
 {eye:[15.2,3.3,15.54],look:[.58,10.74,2.55]},
];
(async()=>{
const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
try{for(const phone of [false,true]){
 const page=await browser.newPage(phone?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:'reduce'}:{viewport:{width:1340,height:930},reducedMotion:'reduce'});
 await page.addInitScript(()=>{let original;Object.defineProperty(window,'buildHongKongLandmark',{set(fn){original=fn;},get(){return (id,mode)=>{const m=original(id,mode);if(id==='xiqu'&&mode!=='map')window.XX=m;return m;};}});});
 await page.goto('http://127.0.0.1:8765/?building=xiqu');
 await page.locator('dialog[open] canvas').waitFor();
 for(const [i,pose] of poses.entries()){
   await page.evaluate(({eye,look})=>{const [x,y,z]=eye.map((n,i)=>n-look[i]),distance=Math.hypot(x,y,z);window.XX.userData.detailViews.atrium={target:look,theta:Math.atan2(x,z),phi:Math.acos(y/distance),distance,fieldOfView:72};},pose);
   await page.locator('[data-model-view=gallery]').click();
   await page.locator('[data-model-view=atrium]').click();
   await page.locator('#model-stage').screenshot({path:p.join(__dirname,(phone?'mobile-':'')+'angle-'+i+'.png')});
 }
 await page.close();
}}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
