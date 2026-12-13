const { chromium }=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const path=require('node:path');
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try {
    const page=await browser.newPage({viewport:{width:1200,height:760},deviceScaleFactor:1.15});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error'&&/THREE|WEBGL/.test(m.text()))errors.push(m.text());});
    await page.goto('http://127.0.0.1:8770/mandarin-oriental-review/'+(process.argv.includes('before')?'preview-before.html':'preview.html')+'');
    for(const view of ['connaught','arrival','facade','chater','roof']){
      await page.evaluate(view=>window.review(view),view);
      await page.locator('canvas').screenshot({path:path.join(__dirname,(process.argv.includes('before')?'polish-before-':'polish-after-')+view+'.png')});
    }
    const stat=await page.evaluate(()=>{
      const m=window.photoQa,T=window.THREE, b=new T.Box3(), maps=[];
      let triangles=0,draws=0;
      m.traverseVisible(o=>{if(o.isMesh){
        const n=o.geometry.index?.count??o.geometry.getAttribute('position').count;
        triangles+=(n/3)*(o.isInstancedMesh?o.count:1);draws++;
      }});
      for(const group of m.children.slice(0,6)) {
        b.setFromObject(group);
        maps.push({group:group.name,min:b.min.toArray(),max:b.max.toArray()});
      }
      return {triangles,draws,maps};
    });
    console.log(JSON.stringify(stat));
    if(errors.length)throw Error(errors.join('\n'));
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
