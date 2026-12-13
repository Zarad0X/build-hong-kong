const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs/promises'),path=require('node:path');
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    const page=await browser.newPage();
    await page.goto('http://127.0.0.1:8770/four-landmarks-polish/thumbs.html');
    for(const id of ['k11','mandarin','kaitak','coliseum']){
      const b=await page.evaluate(id=>drawThumb(id),id);
      await fs.writeFile(path.join(__dirname,'../build-hong-kong/dist/thumbs',id+'.png'),Buffer.from(b,'base64'));
    }
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
