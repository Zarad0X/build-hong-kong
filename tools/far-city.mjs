// The ordinary city as it stands far away: one plain box for each building of the map, so that nothing disappears when
// the view is drawn back. The map's own tiles carry every building only at zoom 14, and none below 13.
//
//   npm run far-city            reads the zoom 14 tiles over Hong Kong and writes src/districts/ground/far-city.js
//
// A box has the area, the length and the direction of the outline and the height the map records. src/app.js shows the
// boxes of a tile until its outlines are built, and leaves out those where a landmark or a modelled street stands.
import {writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),".."),zoom=14;
const area={west:113.82,east:114.44,south:22.14,north:22.565};

// ---- Mapbox vector tiles, as far as buildings need them. ----
function reader(bytes){
  let at=0;
  const varint=()=>{let v=0,k=1;for(;;){const b=bytes[at++];v+=(b&127)*k;if(b<128)return v;k*=128;}};
  const message=(end,on)=>{while(at<end){const key=varint(),type=key&7,field=Math.floor(key/8);
    if(type===0)on(field,varint());
    else if(type===2){const n=varint(),from=at;on(field,[from,from+n]);at=from+n;}
    else if(type===5){on(field,bytes.readFloatLE(at));at+=4;}else if(type===1){on(field,bytes.readDoubleLE(at));at+=8;}
    else throw new Error(`Unknown field type ${type}.`);}};
  return {message,varint,go:([from,to])=>{at=from;return to;},at:()=>at};
}
const zigzag=v=>v%2?-(v+1)/2:v/2;
// The outlines of a tile: [{ring:[[x,y]…], height}], in units of its extent (4096).
export function buildings(bytes){
  const r=reader(bytes),out=[],layers=[];
  r.message(bytes.length,(field,span)=>{if(field===3)layers.push(span);});
  for(const span of layers){
    let name="",extent=4096;const keys=[],values=[],features=[];
    r.message(r.go(span),(f,v)=>{
      if(f===1)name=bytes.toString("utf8",...v);else if(f===2)features.push(v);else if(f===3)keys.push(bytes.toString("utf8",...v));
      else if(f===4)values.push(v);else if(f===5)extent=v;});
    if(name!=="building")continue;
    const value=span=>{let got;r.message(r.go(span),(f,v)=>{got=f===1?"text":f===6?zigzag(v):f===7?Boolean(v):v;});return got;},known=values.map(value);
    for(const span of features){
      let tags,geometry,type;
      r.message(r.go(span),(f,v)=>{if(f===2)tags=v;else if(f===3)type=v;else if(f===4)geometry=v;});
      if(type!==3||!geometry)continue;
      const props={};if(tags)for(const end=r.go(tags);r.at()<end;){const k=r.varint();props[keys[k]]=known[r.varint()];}
      if(!(props.render_height>0)||props.hide_3d)continue;
      const rings=[];let x=0,y=0,ring=null;
      for(const end=r.go(geometry);r.at()<end;){const c=r.varint(),op=c&7;for(let n=c>>3;n>0;n--){
        if(op===7)continue;
        x+=zigzag(r.varint());y+=zigzag(r.varint());if(op===1)rings.push(ring=[]);ring.push([x*4096/extent,y*4096/extent]);}}
      // Holes turn the other way round.
      for(const ring of rings)if(ring.length>2&&signed(ring)>0)out.push({ring,height:props.render_height,base:props.render_min_height??0});
    }
  }
  return out;
}
const signed=ring=>ring.reduce((sum,[x,y],i)=>{const [a,b]=ring[(i+1)%ring.length];return sum+x*b-a*y;},0)/2;

// The box of an outline: the narrowest rectangle around it, shrunk to the outline's own area.
export function boxOf(ring){
  let best=null;
  for(let i=0;i<ring.length;i++){
    const [ax,ay]=ring[i],[bx,by]=ring[(i+1)%ring.length],l=Math.hypot(bx-ax,by-ay);if(!l)continue;
    const c=(bx-ax)/l,s=(by-ay)/l;let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;
    for(const [x,y] of ring){const u=x*c+y*s,v=y*c-x*s;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v);}
    const size=(u1-u0)*(v1-v0);if(!best||size<best.size){const u=(u0+u1)/2,v=(v0+v1)/2;best={size,x:u*c-v*s,y:u*s+v*c,wide:u1-u0,deep:v1-v0,turn:Math.atan2(s,c)};}
  }
  if(!best?.size)return null;
  const k=Math.sqrt(Math.abs(signed(ring))/best.size);
  return {x:best.x,y:best.y,wide:best.wide*k,deep:best.deep*k,turn:((best.turn%Math.PI)+Math.PI)%Math.PI};
}
// Seven bytes for each: place in the tile (12 bits each way), sides in steps of a metre, half a turn in 256, height in steps of 2 m.
export function pack(list){
  const out=Buffer.alloc(list.length*7),byte=(v,low=0)=>Math.max(low,Math.min(255,Math.round(v)));
  list.forEach((b,i)=>{const x=Math.min(4095,Math.floor(b.x)),y=Math.min(4095,Math.floor(b.y));
    out.set([x>>4,(x&15)<<4|y>>8,y&255,byte(b.wide,1),byte(b.deep,1),Math.round(b.turn/Math.PI*256)&255,byte(b.height/2,1)],i*7);});
  return out.toString("base64");
}

const tile=(lng,lat)=>{const n=2**zoom;return [Math.floor((lng+180)/360*n),Math.floor((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*n)];};
async function main(){
  const agent={"user-agent":"build-hong-kong-tools"},about=await (await fetch("https://tiles.openfreemap.org/planet",{headers:agent})).json(),form=about.tiles[0];
  const [x0,y0]=tile(area.west,area.north),[x1,y1]=tile(area.east,area.south),jobs=[],cells=[];
  for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)jobs.push([x,y]);
  const total=jobs.length,all=[];
  await Promise.all(Array.from({length:8},async()=>{for(let job;job=jobs.pop();){
    const [x,y]=job,url=form.replace("{z}",zoom).replace("{x}",x).replace("{y}",y);let reply;
    for(let n=0;n<3&&!reply?.ok;n++)reply=await fetch(url,{headers:agent}).catch(()=>null);
    if(reply?.status===204||reply?.status===404)continue;if(!reply?.ok)throw new Error(`${url}: ${reply?.status??"no answer"}`);
    all.push([x,y,buildings(Buffer.from(await reply.arrayBuffer()))]);
  }}));
  const metres=40075016.7*Math.cos(22.32*Math.PI/180)/2**zoom/4096,counts=[0,0,0];
  for(const [x,y,list] of all.sort((a,b)=>a[0]-b[0]||a[1]-b[1])){
    const kept=[];
    for(const {ring,height,base} of list){
      const b=boxOf(ring);counts[0]++;
      // The part of an outline beyond the edge of the tile belongs to the next one; a piece that hangs in the air is a detail.
      if(!b||b.x<0||b.y<0||b.x>=4096||b.y>=4096||base>height/2)continue;
      counts[1]++;b.wide*=metres;b.deep*=metres;b.height=height;
      if(b.wide*b.deep*height<least)continue;
      kept.push(b);counts[2]++;
    }
    if(kept.length)cells.push([x,y,pack(kept)]);
  }
  const text=`// Written by tools/far-city.mjs from OpenStreetMap through OpenFreeMap (${form.match(/planet\/([^/]+)/)[1]}). Do not edit.\n// One box for each building of ${least.toLocaleString("en")} m³ and more, seven bytes each, by zoom ${zoom} tile.\nwindow.HK_FAR_CITY=${JSON.stringify(cells)};\n`;
  await writeFile(path.join(root,"src/districts/ground/far-city.js"),text);
  console.log(`src/districts/ground/far-city.js: ${counts[2]} buildings of ${counts[1]} in ${cells.length} of ${total} tiles, ${Math.round(text.length/1024)} KB.`);
}
const least=Number(process.env.LEAST??4000);
if(process.argv[1]===fileURLToPath(import.meta.url))await main();
