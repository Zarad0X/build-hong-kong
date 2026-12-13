const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
   const page=await browser.newPage({viewport:{width:1400,height:1000},reducedMotion:'reduce'});
   const errors=[],tiles=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('response',r=>{
     if(r.status()>=400&&(!r.url().endsWith('/thumbs/ifc.png')||process.argv[2]!=='thumbnail'))
       errors.push(r.status()+' '+r.url());
     if(r.url().endsWith('.pbf')&&r.status()===200) tiles.push(r.url());
   });
   const base='http://127.0.0.1:8765';
   await page.goto(base+'/?building=ifc');
   const stage=page.locator('#model-stage');
   await stage.locator('canvas').waitFor({timeout:18000});
   assert.equal(await page.locator('[data-model-view=harbour]').getAttribute('aria-pressed'),'true');
   const shots=[];
   for(const view of ['harbour','crown','entrance']){
     const button=page.locator(`[data-model-view=${view}]`);
     await button.click();
     assert.equal(await button.getAttribute('aria-pressed'),'true');
     shots.push(await stage.screenshot({path:`work/ifc-${view}.png`}));
   }
   assert.equal(new Set(shots.map(b=>b.toString('base64'))).size,3);
   await page.locator('[data-model-view=crown]').click();
   const stageBox=await stage.boundingBox();
   await page.mouse.move(stageBox.x+stageBox.width*.48,stageBox.y+stageBox.height*.40);
   await page.mouse.down();
   await page.mouse.move(stageBox.x+stageBox.width*.62,stageBox.y+stageBox.height*.48,{steps:6});
   await page.mouse.up();
   const rotated=await stage.screenshot();
   assert(!rotated.equals(shots[1]));
   await page.mouse.wheel(0,-165);
   await page.waitForTimeout(120);
   assert(!(await stage.screenshot()).equals(rotated));
   const measures=await page.evaluate(()=>{
     const T=window.THREE,model=window.buildHongKongLandmark('ifc');
     model.updateWorldMatrix(true,true);
     const tower=model.getObjectByName('stepped_curved_curtain_wall');
     const fins=model.getObjectByName('curved_white_aluminium_fins');
     const bounds=new T.Box3().setFromObject(model);
     const towerBounds=new T.Box3().setFromObject(tower);
     const finBounds=new T.Box3().setFromObject(fins);
     let renderables=0;
     model.traverse(x=>{if(x.isMesh)renderables++;});
     return {height:bounds.max.y,width:towerBounds.getSize(new T.Vector3()).x,finMin:finBounds.min.y,finMax:finBounds.max.y,renderables,...model.userData.ifcSpec};
   });
   assert.equal(measures.height,412);
   assert(measures.width>56 && measures.width<59);
   assert(measures.finMin<392 && measures.finMax===412);
   assert.equal(measures.finCount,40);
   assert(measures.renderables<170);
   assert.equal(await page.locator('.sources a').count(),5);
   if(process.argv[2]==='thumbnail'){
     const png=await page.evaluate(()=>{
       const T=window.THREE,s=new T.Scene(),m=window.buildHongKongLandmark('ifc');
       s.add(m,new T.HemisphereLight(0xd8edff,0x717f86,2.45));
       for(const [color,intensity,pos] of [[0xffead0,2.3,[-100,230,170]],[0xb5e1ff,1.5,[135,190,-100]]]){
         const light=new T.DirectionalLight(color,intensity);
         light.position.set(...pos);s.add(light);
       }
       const camera=new T.OrthographicCamera(-225,225,225,-225,.05,2200);
       camera.position.set(409,354,-725);
       camera.lookAt(-8,204,0);
       const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
       r.setSize(160,160,false);
       r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
       r.render(s,camera);
       return r.domElement.toDataURL('image/png').split(',')[1];
     });
     await fs.writeFile('work/build-hong-kong/dist/thumbs/ifc.png',Buffer.from(png,'base64'));
   }
   await page.keyboard.press('Escape');
   await page.locator('#map[data-ready="true"]').waitFor({timeout:25000});
   assert.equal(await page.locator('.map-pin').count(),8);
   await page.getByRole('button',{name:'回到維港全覽'}).click();
   await page.waitForTimeout(900);
   await page.screenshot({path:'work/ifc-map-overview.png'});
   assert(tiles.length>0);
   await page.getByRole('button',{name:'定位國際金融中心二期'}).click();
   assert.equal(await page.locator('#detail-name').innerText(),'國際金融中心二期');
   await page.waitForTimeout(700);
   await page.screenshot({path:'work/ifc-map-focused.png'});
   await page.getByRole('button',{name:'查看單體'}).click();
   assert.equal(await page.locator('[data-model-view=harbour]').getAttribute('aria-pressed'),'true');
   await page.keyboard.press('Escape');
   await page.goto(base+'/?building=bc&view=foyer');
   assert.equal(await page.locator('[data-model-view=foyer]').getAttribute('aria-pressed'),'true');
   await page.goto(base+'/?building=donki&view=entrance');
   assert.equal(await page.locator('[data-model-view=entrance]').getAttribute('aria-pressed'),'true');
   await page.setViewportSize({width:390,height:844});
   for(const view of ['harbour','crown','entrance']){
     await page.goto(base+'/?building=ifc&view='+view);
     await page.locator('dialog[open] canvas').waitFor();
     assert.equal(await page.locator('[data-model-view='+view+']').getAttribute('aria-pressed'),'true');
     assert(await page.locator('dialog').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
     await page.screenshot({path:'work/ifc-mobile-'+view+'.png'});
   }
   assert.deepEqual(errors,[]);
   console.log(JSON.stringify(measures));
   console.log(`Verified three IFC presets, pan and zoom, eight map pins, mobile routes and BC and DONKI regressions. ${tiles.length} vector tiles.`);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
