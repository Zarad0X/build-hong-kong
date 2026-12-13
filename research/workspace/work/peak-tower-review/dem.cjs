const fs=require('node:fs'),Lerc=require('./package/LercDecode.js');
(async()=>{
 await Lerc.load();
 const data=fs.readFileSync('world-16-28607-53548.lerc');
 const {width,height,pixels:[elevations]}=Lerc.decode(data);
 function elev(x,z){
  const theta=5.5*Math.PI/180,c=Math.cos(theta),s=Math.sin(theta);
  const lon=114.14998585+(c*x-s*z)/103112;
  const lat=22.2712551-(s*x+c*z)/110730;
  const px=((lon+180)/360*65536-53548)*(width-1);
  const pz=((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*32768-28607)*(height-1);
  const ix=Math.floor(px),iz=Math.floor(pz),a=px-ix,b=pz-iz;
  if(ix<0||ix+1>=width||iz<0||iz+1>=height)throw Error([x,z,px,pz]);
  const at=(u,v)=>elevations[v*width+u];
  return (1-b)*((1-a)*at(ix,iz)+a*at(ix+1,iz))+b*((1-a)*at(ix,iz+1)+a*at(ix+1,iz+1));
 }
 const rows=Array.from({length:24},(_,j)=>Array.from({length:36},(_,i)=>Math.round((elev(-60+i*5,-65+j*5)-396)*10)/10));
 console.log(width,height,rows[0],rows.at(-1));
 for(const z of [-65,-35,-15,0,13,20,30,50]) console.log(z,Array.from({length:15},(_,i)=>Math.round(elev(-40+i*10,z))));
 fs.writeFileSync('elevations.txt',rows.map(row=>'  ['+row.join(', ')+']').join(',\n'));
})().catch(e=>{console.error(e);process.exitCode=1;});
