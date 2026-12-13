const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const path=require('node:path');

(async()=>{
  const pairs=[
    ['salisbury-entry','salisbury',{target:[-68.4,6.9,-15.6],theta:-2.64,phi:1.726,distance:19.7,fieldOfView:59}],
    ['portal','portal',{target:[55.05,7,11],theta:.21,phi:1.648,distance:33.1,fieldOfView:59,exposure:1.25}],
    ['roof-garden','roof',{target:[-57,35.28,12],theta:-.59,phi:1.10,distance:27.0,fieldOfView:59}],
    ['west-green-wall','salisbury',{target:[-85.6,7.45,10],theta:-1.77,phi:1.68,distance:15.7,fieldOfView:56}],
    ['arthouse','arthouse',{target:[.23,1.95,-2.41],theta:-.035,phi:1.571,distance:10.25,fieldOfView:72,exposure:.77}],
  ];
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try {
    for(const version of (process.argv.includes('both')?['before','after']:['after'])){
      const page=await browser.newPage({viewport:{width:1120,height:760},deviceScaleFactor:1});
      page.on('pageerror',error=>console.error(error.message));
      await page.goto('http://127.0.0.1:8771/k11-musea-review/preview.html'+(version==='before'?'?before':''));
      for(const [name,view,camera] of pairs){
        await page.evaluate(({view,camera})=>window.show(view,camera),{view,camera});
        await page.screenshot({path:path.join(__dirname,version+'-'+name+'.png')});
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
