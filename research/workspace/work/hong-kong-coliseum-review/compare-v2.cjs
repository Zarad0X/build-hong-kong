const { chromium }=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const path=require('node:path');
const previews={
  green:{target:[-45,3.0,1],theta:-1.11,phi:1.60,distance:24.5,fieldOfView:52},
  blue:{target:[-13.5,6.15,42],theta:-.50,phi:1.66,distance:41,fieldOfView:52},
  yellow:{target:[0,5,-41.3],theta:3.01,phi:1.64,distance:32,fieldOfView:54},
  kiosk:{target:[-41.4,2,19.9],theta:-1.42,phi:1.59,distance:9.8,fieldOfView:48},
  lattice:{target:[-84,2.7,36.3],theta:-.81,phi:1.59,distance:18,fieldOfView:58},
  roofDetail:{target:[-11,26,0],theta:-.57,phi:.48,span:75,frameWidth:108},
};
(async()=>{
 const mode=process.argv[2]??'after';
 const b=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 const p=await b.newPage({viewport:{width:1280,height:820}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',item=>{if(item.type()==='error')errors.push(item.text());});
 await p.goto('http://127.0.0.1:8773/hong-kong-coliseum-review/detail-studio.html?'+mode,{waitUntil:'load'});
 if(mode==='mplus'){
  await p.evaluate(()=>render('podium'));
  await p.locator('canvas').screenshot({path:path.join(__dirname,'benchmark-mplus-podium.png')});
 }else for(const [label,view] of Object.entries(previews)){
  const stats=await p.evaluate(view=>render('piazza',{...view,shadow:true}),view);
  await p.locator('canvas').screenshot({path:path.join(__dirname,`v2-${mode}-${label}.png`)});
  console.log(label,stats);
 }
 await b.close();console.log('Errors',errors);if(errors.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
