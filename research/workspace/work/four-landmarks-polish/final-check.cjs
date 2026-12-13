const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const url='http://127.0.0.1:8765';
const specs={
  k11:{name:'K11 MUSEA',views:['salisbury','entrance','harbour','portal','roof','arthouse'],aim:[-28,29,11]},
  mandarin:{name:'香港文華東方酒店',views:['connaught','arrival','facade','chater','roof'],aim:[-7,88,-5]},
  kaitak:{name:'啟德主場館',views:['orbit','harbour','entrance','facade','garden','roofdetail','roof'],aim:[0,61,0]},
  coliseum:{name:'香港體育館（紅館）',views:['piazza','entrance','bluegate','station','roof'],aim:[0,28,0]},
};
const quick=process.argv.includes('quick');
const shots=process.argv.includes('shots');
const stage=page=>page.locator('#model-stage');
function monitor(page,errors){
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{
    if(m.type()==='error'&&/THREE|WebGL|Shader|SyntaxError/.test(m.text())) errors.push(m.text());
  });
}
async function instrument(page){
  await page.addInitScript(()=>{
    let lib;
    Object.defineProperty(window,'maplibregl',{configurable:true,set(original){
      class CapturedMap extends original.Map {
        constructor(options){super(options);window.QAMap=this;}
        addLayer(layer,before){
          if(layer.id==='landmark-models'){
            const render=layer.render;
            layer.render=function(gl,matrix){window.QAProjection=Array.from(matrix);return render.call(this,gl,matrix);};
          }
          return super.addLayer(layer,before);
        }
      }
      lib={...original,Map:CapturedMap};
    },get(){return lib;}});
  });
}
async function waitMap(page){
  await page.waitForFunction(()=>window.QAMap&&window.QAProjection&&!window.QAMap.isMoving()&&document.querySelector('#map').dataset.ready==='true',{},{timeout:45000});
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
}
async function studioReady(page,id){
  await page.locator('dialog[open] canvas').waitFor({timeout:45000});
  assert.equal(await page.locator('#model-name').innerText(),specs[id].name);
  assert(!(await page.locator('#model-message').isVisible()),'studio shows an error');
}
async function closeStudio(page){
  await page.locator('#close-model').click();
  assert(!(await page.locator('dialog').isVisible()));
}
async function overview(page){
  await page.locator('#overview').click();
  await waitMap(page);
  const fits=await page.evaluate(()=>{
    const r=window.QAMap.getCanvas().getBoundingClientRect();
    return HK_LANDMARKS.every(place=>{const p=window.QAMap.project(place.coordinates);return p.x>7&&p.x<r.width-7&&p.y>7&&p.y<r.height-7;});
  });
  assert(fits,'all 14 locations must fit overview');
}
async function focusOn(page,id){
  await page.locator('[data-landmark="'+id+'"]').click();
  await page.locator('.atlas').scrollIntoViewIfNeeded();
  await waitMap(page);
  assert.equal(await page.locator('#detail-name').innerText(),specs[id].name);
}
async function pick(page,id,tap=false){
  const target=await page.evaluate(({id,aim})=>{
    const spec=HK_LANDMARKS.find(p=>p.id===id),T=window.THREE;
    const coord=maplibregl.MercatorCoordinate.fromLngLat(spec.coordinates,0);
    const modelPoint=new T.Vector3(...aim).applyAxisAngle(new T.Vector3(0,1,0),-T.MathUtils.degToRad(spec.heading));
    const m=coord.meterInMercatorCoordinateUnits();
    const p=new T.Vector3(coord.x+m*modelPoint.x,coord.y+m*modelPoint.z,m*(modelPoint.y+.7));
    p.applyMatrix4(new T.Matrix4().fromArray(window.QAProjection));
    const rect=window.QAMap.getCanvas().getBoundingClientRect();
    return [rect.left+(p.x+1)*rect.width/2,rect.top+(1-p.y)*rect.height/2];
  },{id,aim:specs[id].aim});
  if(tap) await page.touchscreen.tap(...target);
  else {
    await page.mouse.move(...target);
    await page.locator('#map.has-building-hover').waitFor({timeout:9000});
    await page.mouse.click(...target);
  }
  await studioReady(page,id);
}
async function verifySpecs(page){
  const stats=await page.evaluate(ids=>{
    return ids.map(id=>{
      const m=buildHongKongLandmark(id),T=window.THREE,box=new T.Box3();
      const groups={};let tris=0,draws=0;
      m.updateMatrixWorld(true);
      m.traverseVisible(o=>{
        if(!o.isMesh) return;
        const positions=o.geometry.getAttribute('position');
        if(!positions.array.every(Number.isFinite)) throw Error(id+' invalid position');
        box.expandByObject(o);
        const tri=(o.geometry.index?.count??positions.count)*(o.isInstancedMesh?o.count:1)/3;
        tris+=tri;draws++;groups[o.parent.name]=(groups[o.parent.name]??0)+Math.round(tri);
      });
      const dims=box.getSize(new T.Vector3()).toArray().map(n=>+n.toFixed(2));
      return {id,dims,tris,draws,views:Object.keys(m.userData.detailViews),groups};
    });
  },Object.keys(specs));
  for(const spec of stats){
    assert.deepEqual(spec.views.toSorted(),specs[spec.id].views.toSorted());
    assert(spec.tris>12000&&spec.tris<1900000,spec.id+' triangle budget');
    assert(spec.dims.every(n=>n>10&&n<480),spec.id+' metric scale');
  }
  console.log(JSON.stringify(stats,null,2));
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    const errors=[];
    const page=await browser.newPage({viewport:{width:1470,height:1000},deviceScaleFactor:1.15,reducedMotion:'reduce'});
    monitor(page,errors);await instrument(page);
    await page.goto(url+'/?building=mandarin&view=arrival',{waitUntil:'domcontentloaded'});
    await studioReady(page,'mandarin');
    assert.equal(await page.locator('[data-model-view=arrival]').getAttribute('aria-pressed'),'true');
    await closeStudio(page);await waitMap(page);
    assert.equal(await page.locator('.place').count(),14);
    await overview(page);
    for(const id of Object.keys(specs)){
      await focusOn(page,id);
      if(shots)await page.locator('.atlas').screenshot({path:path.join(__dirname,id+'-map.png'),timeout:25000});
      try{await pick(page,id);}catch(error){throw Error(id+' direct map pick: '+error);}
      if(shots) for(const view of specs[id].views){
        await page.locator('[data-model-view='+view+']').click();
        assert.equal(await page.locator('[data-model-view='+view+']').getAttribute('aria-pressed'),'true');
        await stage(page).screenshot({path:path.join(__dirname,id+'-'+view+'.png'),timeout:25000});
      }
      if(id==='mandarin'&&!quick){
        const start=await stage(page).screenshot();
        const area=await stage(page).boundingBox();
        await page.mouse.move(area.x+area.width*.42,area.y+area.height*.55);
        await page.mouse.down();
        await page.mouse.move(area.x+area.width*.61,area.y+area.height*.43,{steps:5});
        await page.mouse.up();
        assert(!(await stage(page).screenshot()).equals(start),'studio rotation changes the render');
      }
      console.log(id+' map pick and detail pass');
      await closeStudio(page);
    }
    if(!quick)await verifySpecs(page);
    assert.equal(await page.locator('.map-pin,.pin').count(),0);
    await page.close();
    if(!quick){
      const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1.35,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
      monitor(mobile,errors);await instrument(mobile);
      await mobile.goto(url+'/?building=k11&view=arthouse',{waitUntil:'domcontentloaded'});
      await studioReady(mobile,'k11');
      assert.equal(await mobile.locator('[data-model-view=arthouse]').getAttribute('aria-pressed'),'true');
      if(shots)await stage(mobile).screenshot({path:path.join(__dirname,'k11-mobile-cinema.png')});
      await closeStudio(mobile);await waitMap(mobile);await overview(mobile);
      for(const id of Object.keys(specs)){
        await focusOn(mobile,id);await pick(mobile,id,true);
        assert(await mobile.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
        const near={k11:'entrance',mandarin:'arrival',kaitak:'entrance',coliseum:'bluegate'}[id];
        await mobile.locator('[data-model-view='+near+']').click();
        assert.equal(await mobile.locator('[data-model-view='+near+']').getAttribute('aria-pressed'),'true');
        if(shots)await stage(mobile).screenshot({path:path.join(__dirname,id+'-mobile.png')});
        await closeStudio(mobile);
        console.log(id+' mobile tap pass');
      }
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
