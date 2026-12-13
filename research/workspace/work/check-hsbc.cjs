const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
   const p=await browser.newPage({viewport:{width:1400,height:1000},reducedMotion:'reduce'});
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('response',r=>{if(r.status()>=400) errors.push(r.status()+' '+r.url());});
   await p.goto('http://127.0.0.1:8765/?building=hsbc');
   const stage=p.locator('#model-stage');
   await stage.locator('canvas').waitFor({timeout:12000});
   const pics={};
   for(const view of ['orbit','north','side','plaza']){
     const button=p.locator(`button[data-model-view=${view}]`);
     await button.click();
     assert.equal(await button.getAttribute('aria-pressed'),'true');
     pics[view]=await stage.screenshot({path:`work/hsbc-${view}.png`});
   }
   assert.equal(new Set(Object.values(pics).map(b=>b.toString('base64'))).size,4);
   const measurements=await p.evaluate(()=>{
     const model=window.buildHongKongLandmark("hsbc");
     const ext=new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3());
     const {mastX,rows,tubeGrid,trussFloors,roofTop}=model.userData.hsbcSpec;
     let meshes=0, instances=0;
     model.traverse(o=>{if(o.isMesh)meshes++;if(o.isInstancedMesh)instances+=o.count;});
     return {width:ext.x,height:ext.y,depth:ext.z,masts:mastX.length*rows.length,mainSpan:mastX[1]-mastX[0],tubeGrid,trusses:trussFloors.length,roofTop,meshes,instances};
   });
   assert(Math.abs(measurements.height-178.8)<1.5,JSON.stringify(measurements));
   assert.equal(measurements.masts,8);
   assert.equal(measurements.trusses,5);
   assert.equal(measurements.mainSpan,33.6);
   assert.equal(await p.locator('.sources a').count(),5);
   if(process.argv[2]==='thumbnail'){
     const png=await p.evaluate(()=>{
       const T=window.THREE,scene=new T.Scene();
       const model=window.buildHongKongLandmark('hsbc');
       scene.add(model,new T.HemisphereLight(0xdaefff,0x81959e,2.5));
       for(const [color,intensity,pos] of [[0xffe5c2,2.3,[-130,240,170]],[0xb2e7ff,1.9,[135,190,-140]]]){
         const light=new T.DirectionalLight(color,intensity);light.position.set(...pos);scene.add(light);
       }
       const bounds=new T.Box3().setFromObject(model);
       const target=bounds.getCenter(new T.Vector3());
       const span=bounds.getSize(new T.Vector3()).y*.59;
       const camera=new T.OrthographicCamera(-span,span,span,-span,.1,900);
       camera.position.copy(target).add(new T.Vector3().setFromSphericalCoords(425,1.37,2.57));camera.lookAt(target);
       const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
       r.setSize(160,160,false);r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.20;
       r.render(scene,camera);
       return r.domElement.toDataURL('image/png').split(',')[1];
     });
     await fs.writeFile('work/build-hong-kong/dist/thumbs/hsbc.png',Buffer.from(png,'base64'));
   }
   await p.keyboard.press('Escape');
   await p.locator('#map[data-ready="true"]').waitFor({timeout:22000});
   await p.getByRole('button',{name:'回到維港全覽'}).click();
   assert(await p.locator('#detail').isHidden());
   await p.locator('.place[data-landmark=boc]').click();
   await p.getByRole('button',{name:'查看單體'}).click();
   await p.locator('#separation-control').waitFor();
   assert(await p.locator('#model-views').isHidden());
   await p.keyboard.press('Escape');
   await p.setViewportSize({width:390,height:844});
   await p.goto('http://127.0.0.1:8765/?building=hsbc');
   await p.locator('dialog[open] canvas').waitFor();
   await p.locator('button[data-model-view=plaza]').click();
   await p.screenshot({path:'work/hsbc-mobile.png'});
   assert(await p.locator('dialog').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   if(errors.length) throw Error(errors.join('\n'));
   console.log(JSON.stringify(measurements));
   console.log('Four HSBC views, direct link, attribution links, mobile layout, and the Bank of China inspector verified.');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
