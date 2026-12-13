const { chromium }=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs/promises');
const assert=require('node:assert/strict');
const base='http://127.0.0.1:8765/';
const project='work/build-hong-kong/dist';
(async()=>{
  const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
    const tiles=[];
    page.on('response',r=>{if(r.url().includes('openfreemap.org') && r.status()>=200 && r.status()<300) tiles.push(r.url());});
    await page.goto(base);
    if(process.argv[2]==='thumbs'){
      const pictures=await page.evaluate(()=>{
        const T=window.THREE;
        const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
        renderer.setSize(160,160,false);
        renderer.outputColorSpace=T.SRGBColorSpace;
        renderer.toneMapping=T.ACESFilmicToneMapping;
        renderer.toneMappingExposure=1.24;
        const lightRig=new T.Group();
        lightRig.add(new T.HemisphereLight(0xdaefff,0x81959e,2.5));
        for(const [color,intensity,pos] of [[0xffe5c2,2.3,[-130,240,170]],[0xb2e7ff,1.9,[135,190,-140]]]){
          const light=new T.DirectionalLight(color,intensity);
          light.position.set(...pos); lightRig.add(light);
        }
        const scene=new T.Scene();
        scene.add(lightRig);
        const results={};
        for(const place of window.HK_LANDMARKS){
          const model=window.buildHongKongLandmark(place.id);
          const bounds=new T.Box3().setFromObject(model);
          const span=bounds.getSize(new T.Vector3());
          const target=bounds.getCenter(new T.Vector3());
          const size=Math.max(span.y,span.x,span.z)*.60;
          const camera=new T.OrthographicCamera(-size,size,size,-size,.1,2000);
          camera.position.copy(target).add(new T.Vector3().setFromSphericalCoords(950,place.height>160?1.37:.97,place.azimuth));
          camera.lookAt(target);
          scene.add(model);
          renderer.render(scene,camera);
          results[place.id]=renderer.domElement.toDataURL('image/png').split(',')[1];
          scene.remove(model);
        }
        renderer.dispose();
        return results;
      });
      for(const [id,png] of Object.entries(pictures)) await fs.writeFile(`${project}/thumbs/${id}.png`,Buffer.from(png,'base64'));
      console.log('Generated '+Object.keys(pictures).length+' model thumbnails');
      return;
    }
    await page.locator('#map[data-ready="true"]').waitFor({timeout:22000});
    await page.waitForFunction(()=>document.querySelector('.maplibregl-ctrl-attrib')?.textContent.includes('OpenStreetMap'),{},{timeout:14000});
    await page.locator('img').evaluateAll(images=>Promise.all(images.map(image=>image.decode())));
    await page.screenshot({path:'work/build-hk-desktop.png'});
    assert.equal(await page.locator('.place').count(),6);
    assert.equal(await page.locator('.map-pin').count(),6);
    for(const id of ['boc','hsbc','hkcec','clock','mplus','donki']){
      await page.locator(`.place[data-landmark="${id}"]`).click();
      await page.getByRole('button',{name:'查看單體'}).click();
      await page.locator('dialog[open] canvas').waitFor();
      const before=await page.locator('#model-stage').screenshot({path:`work/build-hk-model-${id}.png`});
      if(id==='boc'){
        const range=page.getByRole('slider',{name:'展開塔體'});
        await range.focus();
        await range.press('End');
        assert.equal(await range.inputValue(),'100');
        const after=await page.locator('#model-stage').screenshot();
        assert(!before.equals(after));
      }
      await page.keyboard.press('Escape');
      await page.locator('dialog[open]').waitFor({state:'hidden'});
    }
    await page.getByRole('button',{name:'切換 2D 或 3D 地圖'}).click();
    assert.equal(await page.locator('#mode').innerText(),'2D');
    await page.getByRole('button',{name:'切換 2D 或 3D 地圖'}).click();
    await page.getByRole('button',{name:'回到維港全覽'}).click();
    assert(await page.locator('#detail').isHidden());
    await page.locator('.map-pin .pin').first().click();
    assert(await page.locator('#detail').isVisible());
    await page.getByRole('button',{name:'回到維港全覽'}).click();
    await page.setViewportSize({width:390,height:844});
    await page.getByRole('button',{name:'回到維港全覽'}).click();
    await page.screenshot({path:'work/build-hk-mobile.png',fullPage:true});
    assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
    assert(tiles.some(url=>url.endsWith('.pbf')),'No successful OpenFreeMap vector tile');
    console.log({tiles:tiles.length,errors});
    assert.equal(errors.length,0);
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
