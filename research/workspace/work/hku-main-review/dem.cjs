const fs=require('node:fs'),Lerc=require('../peak-tower-review/package/LercDecode.js');
(async()=>{
 await Lerc.load();const grids=[28604,28605].map(r=>Lerc.decode(fs.readFileSync('dem-'+r+'-53546.lerc')));
 function sample(x,z){
  const t=.96*Math.PI/180,c=Math.cos(t),s=Math.sin(t),a=114.1378637+(c*x-s*z)/103110,b=22.284166-(s*x+c*z)/110730;
  const zf=(1-Math.asinh(Math.tan(b*Math.PI/180))/Math.PI)*32768;
  const row=Math.floor(zf),{width,height,pixels:[h]}=grids[row-28604];
  const u=((a+180)/360*65536-53546)*(width-1),w=(zf-row)*(height-1);
  const i=Math.floor(u),j=Math.floor(w),p=u-i,q=w-j;
  const get=(x,y)=>h[y*width+x];
  return (1-q)*((1-p)*get(i,j)+p*get(i+1,j))+q*((1-p)*get(i,j+1)+p*get(i+1,j+1));
 }
 for(const z of [-57,-45,-40,-35,-29,-20,0,12,24,38,49,59])console.log(z,[-53,-46,-38,-27,-15,-2,14,26,38,47,54].map(x=>+(sample(x,z).toFixed(1))));
})().catch(console.error);
