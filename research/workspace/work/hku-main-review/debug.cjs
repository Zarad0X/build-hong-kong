const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
(async()=>{const b=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
try{
const p=await b.newPage({viewport:{width:1400,height:1000}});
p.on('pageerror',e=>console.log('pageerror',e.stack));
p.on('console',e=>{if(e.type()==='error')console.log('console',e.text())});
await p.goto('http://127.0.0.1:8765/?building=hku&view=hall');
console.log(await p.locator('#model-message').innerText(),await p.locator('#map-message').innerText());
console.log(await p.evaluate(()=>{try{let z=buildHKUMain();return z.name;}catch(e){return e.stack;}}));
}finally{await b.close();}})();
