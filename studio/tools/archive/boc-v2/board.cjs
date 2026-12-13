const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const outputs=process.cwd();
const scenes=[
 ['arch','石拱門','北側入口的雙重拱券、燈柱和中英文銘牌。'],
 ['upward','街角仰望','沿北立面往上看，外牆的交叉斜撐在退台轉為沿棱線折返。'],
 ['joint','鋁框節點','同一高度的斜撐交點、鋁蓋板收縫、實體窗框和反射。'],
 ['facet','玻璃斜面','比較退台的高度、天窗的分格、內側幕牆與斜撐。'],
 ['street','北側廣場','由行人入口看到拱頂通道及盡頭的扶手電梯。'],
 ['south','南面車廊','上層車道、條紋石牆、摺面雨棚及植栽。'],
 ['crown','塔冠雙桅','檢視桅杆、連接桁架與玻璃天窗。'],
 ['orbit','全景','四座塔體的斜切、比例和輪廓。'],
 ['separate','拆解','四座三角柱沿各自軸線平移 42 米。']
].map(([id,title,desc])=>({id,title,desc,images:['old','new'].map(ver=>'data:image/png;base64,'+fs.readFileSync(path.join(outputs,ver+'-'+id+'.png')).toString('base64'))}));
const page=`<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>中銀大廈 · 同鏡位比較</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#0d1c24;color:#f8f6eb;font:16px/1.6 "PingFang TC",system-ui,sans-serif}main{max-width:1120px;margin:20px auto;padding:0 18px}header{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap}h1{font-size:26px;font-weight:550;margin:0}a{color:#ebc994;text-decoration:none}button{font:inherit;cursor:pointer;border:1px solid #40535e;background:#172730;color:#cad8db;border-radius:7px;padding:5px 12px}button[aria-pressed=true]{background:#e0c596;color:#12232a;border-color:#e0c596}nav{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}section{--cut:46%;position:relative;user-select:none;touch-action:pan-y;background:radial-gradient(ellipse at 50% 30%,#354e59,#142732 74%);height:clamp(300px,62vh,695px);overflow:hidden;border:1px solid #3d5360;border-radius:8px;cursor:ew-resize}section img{position:absolute;inset:0;object-fit:contain;width:100%;height:100%;pointer-events:none}#before{clip-path:inset(0 calc(100% - var(--cut)) 0 0)}i{position:absolute;left:var(--cut);height:100%;width:2px;background:#f6e4bd;pointer-events:none}i:after{content:'↔';border-radius:50%;position:absolute;top:50%;background:#f6e4bd;transform:translate(-50%,-50%);font:24px/38px system-ui;text-align:center;color:#122530;width:38px}strong{position:absolute;top:14px;padding:3px 12px;border-radius:4px;background:#0d202be0;color:#fff;font-weight:500}#labelA{left:14px}#labelB{right:14px;color:#f8d391}footer{display:flex;align-items:center;gap:12px;margin-top:14px}input{flex:1;min-width:40px;accent-color:#e8cc99}small{color:#acc0c7}p{margin:10px 0 5px}@media(max-width:620px){button{font-size:14px;padding:4px 8px}section{height:clamp(210px,63vw,340px)}section.tall{height:54vh}h1{font-size:22px}strong{top:5px;font-size:13px}}
</style><main><header><h1>中銀大廈　同鏡位比較</h1><a href="https://zarad0x.github.io/build-hong-kong/?building=boc" target="_blank" rel="noopener">開啟 3D 模型 ↗</a></header>
<nav></nav><section><img id="after" alt="精修版"><img id="before" alt="原版"><i></i><strong id="labelA">原版</strong><strong id="labelB">精修版</strong></section>
<footer><button id="oldOnly">只看原版</button><input aria-label="原版顯示比例" type="range" min="0" max="100" value="46"><button id="newOnly">只看精修版</button></footer><p></p>
<small>左右拖曳畫面或滑桿比較。兩版採用相同相機和投影，保留各自的模型、材質與陰影。反射和部分室內細節為示意。</small></main>
<script>
const scenes=${JSON.stringify(scenes)},q=s=>document.querySelector(s),range=q("input"),area=q("section");
function setCut(v){range.value=v;area.style.setProperty("--cut",range.value+"%");q("i").hidden=+range.value===0||+range.value===100;q("#labelA").hidden=+range.value<15;q("#labelB").hidden=+range.value>85}
function select(i){
const s=scenes[i];q("#before").src=s.images[0];q("#after").src=s.images[1];q("p").textContent=s.desc;
area.classList.toggle("tall",i>=7);q("a").href="https://zarad0x.github.io/build-hong-kong/?building=boc&view="+(s.id==="separate"?"orbit":s.id);
[...q("nav").children].forEach((el,j)=>el.setAttribute("aria-pressed",i===j));setCut(44)}
scenes.forEach((s,i)=>{let b=document.createElement("button");b.textContent=s.title;b.onclick=()=>select(i);q("nav").appendChild(b)});select(0);
function drag(e){const box=area.getBoundingClientRect();setCut(100*(e.clientX-box.left)/box.width)}
area.onpointerdown=e=>{area.setPointerCapture(e.pointerId);drag(e)};area.onpointermove=e=>{if(area.hasPointerCapture(e.pointerId))drag(e)};
range.oninput=()=>setCut(range.value);q("#oldOnly").onclick=()=>setCut(100);q("#newOnly").onclick=()=>setCut(0);
</script></html>`;
const out=path.join(outputs,"boc-before-after.html");fs.writeFileSync(out,page);
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try{
 const p=await b.newPage({viewport:{width:1512,height:1152},deviceScaleFactor:1.25});
 const pair=(id)=>scenes.find(s=>s.id===id).images.map(src=>'<img src="'+src+'">').join('');
 await p.setContent(`<style>*{box-sizing:border-box}body{background:#0d1c24;color:#eff4f1;margin:0;font-family:"PingFang TC",sans-serif;padding:28px 36px}header,.labels,main{display:flex;gap:24px}header{align-items:baseline;justify-content:space-between;border-bottom:1px solid #48626d;padding-bottom:16px;margin-bottom:16px}h1{font-size:37px;font-weight:550;margin:0}small{font:17px system-ui;letter-spacing:2px;color:#a9bec5}section{width:540px}article{flex:1}b{font-size:19px;font-weight:500;color:#f5f2e8}span{color:#f0cc8f}.labels{gap:10px;padding-bottom:9px}.labels b{width:calc(50% - 5px);display:flex;justify-content:space-between}img{background:radial-gradient(ellipse at 52% 32%,#35515d,#192b36 64%,#132430);display:block;width:100%;height:100%;object-fit:contain}section div,article div{display:grid;grid-template-columns:1fr 1fr;gap:10px}section div{height:908px}section img{object-fit:cover}article div{height:286px}article div+div{margin-top:25px;position:relative}article div+div:before{content:"";position:absolute;left:0;right:0;top:-13px;height:1px;background:#374d57}footer{margin-top:16px;color:#a3bdc6;font-size:17px;letter-spacing:.5px;display:flex;justify-content:space-between}</style><header><h1>中銀大廈　<span>精修前後</span></h1><small>BUILD HONG KONG　 /　 BANK OF CHINA TOWER</small></header><main><section><aside class="labels"><b>原版</b><b><span>精修版</span></b></aside><div>${pair('orbit')}</div></section><article><aside class="labels"><b>原版</b><b><span>精修版</span></b></aside><div>${pair('upward')}</div><div>${pair('joint')}</div><div>${pair('arch')}</div></article></main><footer><span>同一鏡位、相同投影　／　全景、街角仰望、鋁框節點、北面石拱門</span>中環　花園道一號</footer>`);
 await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
 await p.screenshot({path:path.join(outputs,"boc-comparison.png"),fullPage:true});
 await p.goto('file://'+out);
 for(let i=0;i<scenes.length;i++){await p.locator('nav button').nth(i).click();await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())))}
 await p.locator('#newOnly').click();if(await p.locator('input').inputValue()!=='0')throw Error("new");
 await p.locator('#oldOnly').click();if(await p.locator('input').inputValue()!=='100')throw Error("old");
 await p.locator('nav button').first().click();const rect=await p.locator("section").boundingBox();
 await p.mouse.move(rect.x+100,rect.y+65);await p.mouse.down();await p.mouse.move(rect.x+rect.width*.68,rect.y+60);await p.mouse.up();
 console.log('slider',await p.locator('input').inputValue());
 await p.screenshot({path:'compare-screen.jpg'});
 }finally{await b.close()}
})();
