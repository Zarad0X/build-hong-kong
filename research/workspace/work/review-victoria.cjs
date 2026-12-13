const { chromium } = require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const site='http://127.0.0.1:8765';
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try {
    const page=await browser.newPage({viewport:{width:1500,height:1050},reducedMotion:'reduce',deviceScaleFactor:1.3});
    page.on('pageerror',error=>console.log('page error:',error.message));
    page.on('console',msg=>{if(msg.type()==='error'&&!msg.text().includes('404')) console.log(msg.text().slice(0,250));});
    await page.goto(site+'/?building=victoria');
    await page.locator('dialog[open] canvas').waitFor({timeout:15000});
    const scene=await page.evaluate(()=>{
      const T=window.THREE,model=window.buildHongKongLandmark('victoria');
      let meshes=0,instances=0,tri=0;
      model.traverse(p=>{if(p.isMesh){meshes++;instances+=p.count??0;tri+=(p.geometry.index?.count??p.geometry.attributes.position.count)/3*(p.count??1);}});
      return {meshes,instances,tri,bounds:new T.Box3().setFromObject(model).min.toArray(),maxY:new T.Box3().setFromObject(model).max.y};
    });
    console.log(JSON.stringify(scene));
    for(const id of ['overview','court','exterior']){
      await page.locator(`[data-model-view=${id}]`).click();
      assert.equal(await page.locator(`[data-model-view=${id}]`).getAttribute('aria-pressed'),'true');
      await page.locator('#model-stage').screenshot({path:`work/victoria-${id}.png`});
    }
    if(process.argv.includes('thumb')){
      const png=await page.evaluate(()=>{
        const T=window.THREE,scene=new T.Scene(),model=window.buildHongKongLandmark('victoria');
        model.getObjectByName('victoria_park_paths').visible=false;
        model.getObjectByName('victoria_outer_courts').visible=false;
        const keep=new T.Box3(new T.Vector3(-25,-1,-46),new T.Vector3(25,20,48));
        const filtered=new T.Group();
        model.getObjectByName('victoria_small_fixtures').children.forEach(p=>{
          if(!p.isInstancedMesh)return;
          const matrices=[],colors=[],matrix=new T.Matrix4(),pos=new T.Vector3(),color=new T.Color();
          for(let i=0;i<p.count;i++){
            p.getMatrixAt(i,matrix);pos.setFromMatrixPosition(matrix);
            if(keep.containsPoint(pos)){
              matrices.push(matrix.clone());
              if(p.instanceColor){p.getColorAt(i,color);colors.push(color.clone());}
            }
          }
          if(!matrices.length)return;
          const set=new T.InstancedMesh(p.geometry,p.material,matrices.length);
          matrices.forEach((m,i)=>{set.setMatrixAt(i,m);if(colors[i])set.setColorAt(i,colors[i]);});
          filtered.add(set);
        });
        model.getObjectByName('victoria_small_fixtures').visible=false;
        scene.add(filtered,model,new T.HemisphereLight(0xd8edff,0x717f86,2.45));
        for(const [col,intensity,x,y,z] of [[0xffead0,2.3,-100,230,170],[0xb5e1ff,1.5,135,190,-100]]){
          const light=new T.DirectionalLight(col,intensity);light.position.set(x,y,z);scene.add(light);
        }
        const camera=new T.OrthographicCamera(-48,48,48,-48,.1,500);
        camera.position.set(-81,160,116);camera.lookAt(0,2,2);
        const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
        renderer.setSize(192,192,false);renderer.outputColorSpace=T.SRGBColorSpace;
        renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
        renderer.render(scene,camera);
        return renderer.domElement.toDataURL().split(',')[1];
      });
      await fs.writeFile('work/build-hong-kong/dist/thumbs/victoria.png',Buffer.from(png,'base64'));
    }
    console.log('ready');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
