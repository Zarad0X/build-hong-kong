const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const base='http://127.0.0.1:8765';
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
   const page=await browser.newPage({viewport:{width:1400,height:1000},reducedMotion:'reduce'});
   const errors=[];
   const tiles=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('response',r=>{
     if(r.status()>=400 && (!r.url().endsWith('/thumbs/bc.png')||process.argv[2]!=='thumbnail')) errors.push(r.status()+' '+r.url());
     if(r.url().endsWith('.pbf') && r.status()===200) tiles.push(r.url());
   });
   await page.goto(base+'/?building=bc');
   const stage=page.locator('#model-stage');
   await stage.locator('canvas').waitFor({timeout:12000});
   assert.equal(await page.locator('button[data-model-view=plaza]').getAttribute('aria-pressed'),'true');
   const shots=[];
   for(const view of ['plaza','entrance','foyer','orbit']){
     const button=page.locator(`button[data-model-view=${view}]`);
     await button.click();
     assert.equal(await button.getAttribute('aria-pressed'),'true');
     shots.push(await stage.screenshot({path:`work/bc-${view}.png`}));
   }
   assert.equal(new Set(shots.map(b=>b.toString('base64'))).size,4);
   const orbitBox=await stage.boundingBox();
   await page.mouse.move(orbitBox.x+orbitBox.width*.45,orbitBox.y+orbitBox.height*.5);
   await page.mouse.down();
   await page.mouse.move(orbitBox.x+orbitBox.width*.60,orbitBox.y+orbitBox.height*.44,{steps:5});
   await page.mouse.up();
   const rotated=await stage.screenshot();
   assert(!rotated.equals(shots[3]),'Drag rotates the rendered model');
   await page.mouse.wheel(0,-180);
   await page.waitForTimeout(130);
   assert(!(await stage.screenshot()).equals(rotated),'Mouse wheel changes model scale');

   const measurements=await page.evaluate(()=>{
     const T=window.THREE;
     const model=window.buildHongKongLandmark("bc");
     model.updateWorldMatrix(true,true);
     const bounds=new T.Box3();
     const buildings=model.children.filter(group=>group.name!=='square_paving');
     for(const item of buildings) bounds.expandByObject(item);
     const ray=new T.Raycaster(new T.Vector3(-.16,1.6,11),new T.Vector3(0,0,-1));
     const desc=model.getObjectByName("cinema_entrance_and_foyer");
     const first=ray.intersectObject(desc,true)[0];
     return {dimensions:bounds.getSize(new T.Vector3()).toArray(),firstHit:first?.distance,views:Object.keys(model.userData.bcViews)};
   });
   assert(measurements.dimensions[0]>69&&measurements.dimensions[0]<74);
   assert(measurements.dimensions[1]>15&&measurements.dimensions[1]<18);
   assert(measurements.firstHit>4.2,'Main entry ray reaches the inside of the foyer');
   assert.equal(await page.locator('.sources a').count(),5);
   if(process.argv[2]==='thumbnail'){
     const png=await page.evaluate(()=>{
       const T=window.THREE,scene=new T.Scene(),model=window.buildHongKongLandmark('bc');
       model.getObjectByName('square_paving').visible=false;
       scene.add(model,new T.HemisphereLight(0xd8edff,0x717f86,2.45));
       for(const [color,intensity,pos] of [[0xffead0,2.3,[-100,230,170]],[0xb5e1ff,1.5,[135,190,-100]]]){
         const light=new T.DirectionalLight(color,intensity);light.position.set(...pos);scene.add(light);
       }
       const camera=new T.OrthographicCamera(-36,36,36,-36,.05,450);
       camera.position.set(-57,36,79);camera.lookAt(-1,7,3);
       const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
       r.setSize(160,160,false);r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
       r.render(scene,camera);
       return r.domElement.toDataURL('image/png').split(',')[1];
     });
     await fs.writeFile('work/build-hong-kong/dist/thumbs/bc.png',Buffer.from(png,'base64'));
   }
   await page.keyboard.press('Escape');
   await page.locator('#map[data-ready="true"]').waitFor({timeout:25000});
   assert.equal(await page.locator('.map-pin').count(),7);
   await page.getByRole('button',{name:'回到維港全覽'}).click();
   await page.waitForTimeout(1350);
   await page.screenshot({path:'work/bc-map-overview.png'});
   assert(tiles.length>0,'No map vector tiles successfully loaded');
   assert(await page.locator('#detail').isHidden());
   const bcPin=page.getByRole('button',{name:'定位百老匯電影中心'});
   await bcPin.click();
   assert.equal(await page.locator('#detail-name').innerText(),'百老匯電影中心');
   await page.waitForTimeout(1200);
   await page.screenshot({path:'work/bc-map-focused.png'});
   await page.getByRole('button',{name:'查看單體'}).click();
   assert.equal(await page.locator('button[data-model-view=plaza]').getAttribute('aria-pressed'),'true');
   await page.keyboard.press('Escape');
   await page.locator('.place[data-landmark=hsbc]').click();
   await page.getByRole('button',{name:'查看單體'}).click();
   await page.locator('button[data-model-view=plaza]').click();
   assert.equal(await page.locator('button[data-model-view=plaza]').getAttribute('aria-pressed'),'true');
   await page.keyboard.press('Escape');
   await page.goto(base+'/?building=donki&view=entrance');
   assert.equal(await page.locator('button[data-model-view=entrance]').getAttribute('aria-pressed'),'true');
   await page.setViewportSize({width:390,height:844});
   for(const view of ['plaza','entrance','foyer']){
     await page.goto(base+'/?building=bc&view='+view);
     await page.locator('dialog[open] canvas').waitFor();
     assert.equal(await page.locator('button[data-model-view='+view+']').getAttribute('aria-pressed'),'true');
     assert(await page.locator('dialog').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
     await page.screenshot({path:`work/bc-mobile-${view}.png`});
   }
   assert.deepEqual(errors,[]);
   console.log(JSON.stringify(measurements));
   console.log(`Verified four BC presets, seven pins, mapped model, mobile routes and previous landmarks. Served ${tiles.length} vector tiles.`);
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
