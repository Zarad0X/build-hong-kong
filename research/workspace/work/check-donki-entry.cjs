const { chromium } = require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert = require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
   const p=await browser.newPage({viewport:{width:1380,height:940},reducedMotion:'reduce'});
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   await p.goto('http://127.0.0.1:8765/?building=donki&view=entrance');
   const stage=p.locator('#model-stage');
   await stage.locator('canvas').waitFor();
   const entrance=p.getByRole('button',{name:'左側入口'});
   assert.equal(await entrance.getAttribute('aria-pressed'),'true');
   const opened=await stage.screenshot({path:'work/donki-entrance.png'});
   await p.getByRole('button',{name:'百德新街拱門'}).click();
   const facade=await stage.screenshot({path:'work/donki-arch-corrected.png'});
   assert(!facade.equals(opened));
   await entrance.click();
   assert.equal(await entrance.getAttribute('aria-pressed'),'true');
   const physical=await p.evaluate(()=>{
     const T=THREE, model=window.buildHongKongLandmark('donki');
     model.updateMatrixWorld(true);
     const {passage}=model.userData.donkiSpec;
     const objects=[];
     model.traverseVisible(o=>{if(o.isMesh) objects.push(o);});
     function firstCollision(from,to){
       const a=new T.Vector3(...from),b=new T.Vector3(...to),d=b.clone().sub(a);
       const ray=new T.Raycaster(a,d.clone().normalize(),0,d.length()-.002);
       return ray.intersectObjects(objects,false).map(hit=>({
          name:hit.object.name||hit.object.parent.name,distance:hit.distance,point:hit.point.toArray()
       })).slice(0,3);
     }
     const facadeV=-27.39;
     const centerX=facadeV-passage.doorZ;
     const laneZ=-27.20+(passage.left+passage.right)/2;
     const doorPoint=-27.20+passage.right+1.60;
     return {
       lane:firstCollision([-32.0,1.50,laneZ],[centerX,1.50,laneZ]),
       door:firstCollision([centerX,1.50,laneZ],[centerX,1.50,doorPoint]),
       directArch:firstCollision([-31,1.50,-27.20],[-24,1.50,-27.20])
     };
   });
   assert.deepEqual(physical.lane,[],'Passage blocked: '+JSON.stringify(physical));
   assert.deepEqual(physical.door,[],'Door blocked: '+JSON.stringify(physical));
   assert(physical.directArch.length>0,'Arch is still a walk-through');
   await p.keyboard.press('Escape');
   await p.locator('#map[data-ready="true"]').waitFor({timeout:22000});
   await p.locator('.place[data-landmark=hsbc]').click();
   await p.getByRole('button',{name:'查看單體'}).click();
   assert(await p.getByRole('button',{name:'地面通道'}).isVisible());
   await p.keyboard.press('Escape');
   await p.setViewportSize({width:390,height:844});
   await p.goto('http://127.0.0.1:8765/?building=donki&view=entrance');
   await p.locator('dialog[open] canvas').waitFor();
   await p.screenshot({path:'work/donki-entry-mobile.png'});
   assert(await p.locator('dialog').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   assert.deepEqual(errors,[]);
   console.log('Entrypoint and mobile verified. Both path segments are unobstructed through 3D geometry, the front arch has glazing.');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
