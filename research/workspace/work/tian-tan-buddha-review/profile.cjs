const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
(async()=>{
 const b=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
 try{
  const p=await b.newPage();
  await p.goto('http://127.0.0.1:8765/?building=tian');
  const x=await p.evaluate(()=>{
   const count=o=>{let n=0;o.traverse(x=>{if(x.isMesh)n+=(x.geometry.index?.count??x.geometry.attributes.position.count)/3*(x.count??1)});return n};
   return ['studio','map'].map(kind=>buildHongKongLandmark('tian',kind).children.map(o=>[o.name,count(o),o.children.filter(x=>x.isGroup).map(x=>[x.name,count(x)])]));
  });
  console.log(JSON.stringify(x));
 }finally{await b.close()}
})();
