const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
   const p=await browser.newPage({viewport:{width:1400,height:1000},reducedMotion:'reduce'});
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('response',r=>{if(r.status()>=400 && (process.argv[2]!=='thumbnail'||!r.url().includes('/thumbs/donki.png'))) errors.push(r.status()+' '+r.url());});
   const tiles=[];
   p.on('response',r=>{if(r.url().endsWith('.pbf') && r.status()===200) tiles.push(r.url());});
   await p.goto('http://127.0.0.1:8765/?building=donki');
   const stage=p.locator('#model-stage');
   await stage.locator('canvas').waitFor({timeout:12000});
   assert.equal(await p.locator('button[data-model-view=arch]').getAttribute('aria-pressed'),'true');
   const pics={};
   for(const view of ['arch','corner','orbit']){
     const button=p.locator(`button[data-model-view=${view}]`);
     await button.click();
     assert.equal(await button.getAttribute('aria-pressed'),'true');
     pics[view]=await stage.screenshot({path:`work/donki-${view}.png`});
   }
   assert.equal(new Set(Object.values(pics).map(b=>b.toString('base64'))).size,3);
   const measurements=await p.evaluate(()=>{
     const model=window.buildHongKongLandmark("donki");
     model.updateWorldMatrix(true,true);
     const bounds=new THREE.Box3();
     model.traverseVisible(part=>{if(part.isMesh) bounds.expandByObject(part);});
     const ext=bounds.getSize(new THREE.Vector3());
     const {arch,levels}=model.userData.donkiSpec;
     const symbols=Object.keys(Object.fromEntries(model.children.map(x=>[x.name,true])));
     return {width:ext.x,height:ext.y,length:ext.z,arch,levels,symbols};
   });
   assert(measurements.height>104 && measurements.height<110);
   assert.equal(measurements.arch.width,8.10);
   assert.equal(await p.locator('.sources a').count(),4);
   if(process.argv[2]==='thumbnail'){
     const png=await p.evaluate(()=>{
       const T=window.THREE,scene=new T.Scene(),model=window.buildHongKongLandmark('donki');
       scene.add(model,new T.HemisphereLight(0xdaefff,0x81959e,2.5));
       for(const [color,intensity,pos] of [[0xffe5c2,2.3,[-130,240,170]],[0xb2e7ff,1.9,[135,190,-140]]]){
         const light=new T.DirectionalLight(color,intensity);light.position.set(...pos);scene.add(light);
       }
       const camera=new T.PerspectiveCamera(39,1,.1,400);
       camera.position.set(-54,5.8,-22);
       camera.lookAt(-26,6.5,-27.2);
       const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
       r.setSize(160,160,false);r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.20;
       r.render(scene,camera);
       return r.domElement.toDataURL('image/png').split(',')[1];
     });
     await fs.writeFile('work/build-hong-kong/dist/thumbs/donki.png',Buffer.from(png,'base64'));
   }
   await p.keyboard.press('Escape');
   await p.locator('#map[data-ready="true"]').waitFor({timeout:25000});
   assert.equal(await p.locator('.map-pin').count(),6);
   await p.getByRole('button',{name:'回到維港全覽'}).click();
   await p.waitForTimeout(1100);
   await p.screenshot({path:'work/donki-map.png'});
   assert(tiles.length>0,'No map vector tiles successfully loaded');
   assert(await p.locator('#detail').isHidden());
   await p.getByRole('button',{name:'定位銅鑼灣 DON DON DONKI'}).click();
   assert.equal(await p.locator('#detail-name').innerText(),'銅鑼灣 DON DON DONKI');
   await p.getByRole('button',{name:'查看單體'}).click();
   assert.equal(await p.locator('button[data-model-view=arch]').getAttribute('aria-pressed'),'true');
   await p.keyboard.press('Escape');
   await p.locator('.place[data-landmark=hsbc]').click();
   await p.getByRole('button',{name:'查看單體'}).click();
   await p.locator('button[data-model-view=plaza]').click();
   assert.equal(await p.locator('button[data-model-view=plaza]').getAttribute('aria-pressed'),'true');
   await p.keyboard.press('Escape');
   await p.setViewportSize({width:390,height:844});
   await p.goto('http://127.0.0.1:8765/?building=donki');
   await p.locator('dialog[open] canvas').waitFor();
   await p.screenshot({path:'work/donki-mobile.png'});
   assert(await p.locator('dialog').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   if(errors.length) throw Error(errors.join('\n'));
   console.log(JSON.stringify(measurements));
   console.log('Direct link, three DONKI views, six map labels, selected location, HSBC views and responsive layout verified.');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
