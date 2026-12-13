const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const configs={
 hkcec:{views:['harbour','roof','promenade'],name:'香港會議展覽中心新翼',height:[47,51],width:[198,224],camera:[-109,155,212],target:[0,14,9],thumb:180},
 mplus:{views:['harbour','podium','roof','media'],name:'M+ 博物館',height:[93,95],width:[137,165],camera:[107,138,184],target:[0,36,0],thumb:94}
};
(async()=>{
 const id=process.argv[2],cfg=configs[id],generate=process.argv.includes('thumbnail');
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
   const page=await browser.newPage({viewport:{width:1400,height:1000},reducedMotion:'reduce'});
   const errors=[],tiles=[];
   const base='http://127.0.0.1:8765';
   page.on('pageerror',e=>errors.push(e.message));
   page.on('response',r=>{
     if(r.url().endsWith('.pbf')&&r.status()===200) tiles.push(r.url());
     if(r.status()>=400)errors.push(r.status()+' '+r.url());
   });
   await page.goto(base+'/?building='+id);
   const stage=page.locator('#model-stage');
   await stage.locator('canvas').waitFor({timeout:18000});
   assert.equal(await page.locator('[data-model-view='+cfg.views[0]+']').getAttribute('aria-pressed'),'true');
   const screenshots=[];
   for(const view of cfg.views){
     const button=page.locator('[data-model-view='+view+']');
     await button.click();
     assert.equal(await button.getAttribute('aria-pressed'),'true');
     screenshots.push(await stage.screenshot({path:'work/'+id+'-'+view+'.png'}));
   }
   assert.equal(new Set(screenshots.map(x=>x.toString('base64'))).size,cfg.views.length);
   const measured=await page.evaluate(id=>{
     const T=window.THREE,m=window.buildHongKongLandmark(id);
     const b=new T.Box3().setFromObject(m);
     let meshes=0,invalid=false;
     m.traverse(x=>{if(x.isMesh){
       meshes++;
       if(x.geometry?.attributes?.position?.array?.some(n=>!Number.isFinite(n)))invalid=true;
     }});
     return {ext:b.getSize(new T.Vector3()).toArray(),top:b.max.y,meshes,invalid};
   },id);
   console.log(JSON.stringify(measured));
   assert(measured.top>=cfg.height[0]&&measured.top<=cfg.height[1]);
   assert(measured.ext[0]>=cfg.width[0]&&measured.ext[0]<=cfg.width[1]);
   assert(measured.meshes<210&&!measured.invalid);
   if(generate){
     const png=await page.evaluate(({id,cfg})=>{
       const T=window.THREE,s=new T.Scene();
       const m=window.buildHongKongLandmark(id);
       s.add(m,new T.HemisphereLight(0xd8edff,0x717f86,2.45));
       for(const [color,intensity,pos] of [[0xffead0,2.3,[-100,230,170]],[0xb5e1ff,1.5,[135,190,-100]]]){
         const light=new T.DirectionalLight(color,intensity);
         light.position.set(...pos);s.add(light);
       }
       const h=cfg.thumb;
       const camera=new T.OrthographicCamera(-h,h,h,-h,.05,2100);
       camera.position.set(...cfg.camera);
       camera.lookAt(...cfg.target);
       const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
       r.setSize(160,160,false);r.outputColorSpace=T.SRGBColorSpace;
       r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
       r.render(s,camera);
       return r.domElement.toDataURL('image/png').split(',')[1];
     },{id,cfg});
     await fs.writeFile('work/build-hong-kong/dist/thumbs/'+id+'.png',Buffer.from(png,'base64'));
   }
   if(id==='mplus'){
     assert((await stage.getAttribute('class')).includes('media-preview'));
     assert((await page.locator('#model-usage').innerText()).includes('燈光示意'));
   }
   const layout=await stage.boundingBox();
   await page.mouse.move(layout.x+layout.width*.48,layout.y+layout.height*.45);
   await page.mouse.down();
   await page.mouse.move(layout.x+layout.width*.58,layout.y+layout.height*.56,{steps:6});
   await page.mouse.up();
   assert(!(await stage.screenshot()).equals(screenshots.at(-1)));
   await page.keyboard.press('Escape');
   await page.locator('#map[data-ready="true"]').waitFor({timeout:25000});
   assert.equal(await page.locator('.map-pin').count(),8);
   await page.getByRole('button',{name:'定位'+cfg.name}).click();
   assert.equal(await page.locator('#detail-name').innerText(),cfg.name);
   await page.waitForTimeout(900);
   await page.screenshot({path:'work/'+id+'-map.png'});
   assert(tiles.length>0);
   await page.getByRole('button',{name:'查看單體'}).click();
   assert.equal(await page.locator('[data-model-view='+cfg.views[0]+']').getAttribute('aria-pressed'),'true');
   await page.keyboard.press('Escape');
   await page.goto(base+'/?building=ifc&view=crown');
   assert.equal(await page.locator('[data-model-view=crown]').getAttribute('aria-pressed'),'true');
   if(id==='mplus'){
     await page.goto(base+'/?building=hkcec&view=roof');
     assert.equal(await page.locator('[data-model-view=roof]').getAttribute('aria-pressed'),'true','old HKCEC roof preset still opens');
     assert(!(await stage.getAttribute('class')).includes('media-preview'));
   }
   await page.setViewportSize({width:390,height:844});
   for(const view of cfg.views){
     await page.goto(base+'/?building='+id+'&view='+view);
     await page.locator('dialog[open] canvas').waitFor();
     assert.equal(await page.locator('[data-model-view='+view+']').getAttribute('aria-pressed'),'true');
     assert(await page.locator('dialog').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
     await page.screenshot({path:'work/'+id+'-mobile-'+view+'.png'});
   }
   assert.deepEqual(errors,[]);
   console.log('Desktop three presets and rotation, vector map with eight pins, mobile direct links and existing IFC crown checked.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
