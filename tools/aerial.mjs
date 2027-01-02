// Lays the government's aerial photograph under a landmark, turned to the model's own axes, with a grid
// in metres, so that the plan can be read off and checked before anything is built on it.
//
//   npm run aerial -- <id>                       the whole site
//   npm run aerial -- <id> --at 0,40 --span 24   24 m around a corner: read walls to half a metre
//
// Writes shots/<id>/aerial.png (or aerial-<x>_<z>.png): left the photograph alone; right the same with
// red lines, the OpenStreetMap outlines the landmark cites, and cyan dots, the model above 2.5 m.
//
// Why: OpenStreetMap often draws a building with an arcade along the wall behind it. The Old Yau Ma Tei
// Police Station was built on such an outline, 2.3 to 3.4 m short on both streets, and passed every review;
// no choice of storey heights could then make it agree with the photographs.
//
// Tall buildings lean outwards in an aerial photograph: compare the feet of walls, or roofs of equal height.
// The photograph is for looking and stays in shots/, which is not committed.
import {mkdir,readFile,writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {openPage} from "./browser.mjs";
import {politeFetch} from "./polite.mjs";
import {loadRegistry,root} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";

const agent={headers:{"user-agent":"build-hong-kong-tools"}},ZOOM=20,TILE=256,world=2**ZOOM*TILE;
const mercator=(lng,lat)=>[(lng+180)/360*world,(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*world];

// Model metres to pixels of the zoom-20 web map, and back from a coordinate to model metres.
export function frame({coordinates:[lng,lat],heading=0}){
  const turn=heading*Math.PI/180,c=Math.cos(turn),s=Math.sin(turn),east=111320*Math.cos(lat*Math.PI/180),south=110574;
  return {
    pixel:([x,z])=>mercator(lng+(x*c-z*s)/east,lat-(x*s+z*c)/south),
    model:([lon,la])=>{const e=(lon-lng)*east,o=-(la-lat)*south;return [e*c+o*s,-e*s+o*c];},
  };
}

// The CSS matrix that carries map pixels to a picture `size` wide showing `span` metres around `at`.
export function placement(place,at,span,size){
  const f=frame(place),o=f.pixel(at),x=f.pixel([at[0]+1,at[1]]),z=f.pixel([at[0],at[1]+1]),k=size/span;
  const a=x[0]-o[0],b=x[1]-o[1],c=z[0]-o[0],d=z[1]-o[1],det=a*d-b*c,m=[d/det*k,-b/det*k,-c/det*k,a/det*k];
  const reach=span*.75*Math.hypot(a,b),tiles=[];
  for(let i=Math.floor((o[0]-reach)/TILE);i*TILE<o[0]+reach;i++)for(let j=Math.floor((o[1]-reach)/TILE);j*TILE<o[1]+reach;j++){
    const u=i*TILE-o[0],v=j*TILE-o[1];
    tiles.push({x:i,y:j,matrix:[...m,m[0]*u+m[2]*v+size/2,m[1]*u+m[3]*v+size/2]});
  }
  return tiles;
}

export const citedWays=text=>[...new Set([...text.matchAll(/openstreetmap\.org\/way\/(\d+)/g)].map(m=>m[1]))];

const grid=(at,span,size)=>{
  const k=size/span,step=span>60?5:1,bold=step*5;let out="";
  for(const [axis,mid] of [["x",at[0]],["y",at[1]]])for(let v=Math.ceil((mid-span/2)/step)*step;v<=mid+span/2;v+=step){
    const p=((v-mid+span/2)*k).toFixed(1),strong=Math.abs(v%bold)<1e-6;
    out+=`<line ${axis}1="${p}" ${axis}2="${p}" ${axis==="x"?"y":"x"}1="0" ${axis==="x"?"y":"x"}2="${size}" stroke="${strong?"#ffe14d":"#fff"}" stroke-opacity="${strong?.5:.14}"/>`;
    if(strong)out+=axis==="x"?`<text x="${+p+3}" y="14">${v}</text>`:`<text x="3" y="${+p-3}">${v}</text>`;
  }
  return out;
};

async function main(){
  const args=process.argv.slice(2),id=args.find(a=>/^[a-z0-9]/.test(a)&&!/^-?[\d.,-]+$/.test(a)),option=name=>{const i=args.indexOf("--"+name);return i<0?undefined:args[i+1];};
  const place=(await loadRegistry()).find(p=>p.id===id);
  if(!place)throw new Error("Usage: npm run aerial -- <id> [--at x,z] [--span metres]");
  const at=(option("at")??"0,0").split(",").map(Number),span=Number(option("span")??Math.max(40,(place.breadth??60)*1.35));
  if(at.length!==2||[...at,span].some(v=>!Number.isFinite(v))||span<=0)throw new Error("--at takes x,z and --span a length, both in metres.");
  const size=1200,folder=path.join(root,"shots",id),cache=path.join(folder,"aerial-tiles"),get=politeFetch({gap:40,silence:15});
  await mkdir(cache,{recursive:true});
  const tiles=placement(place,at,span,size);
  if(tiles.length>220)throw new Error(`${Math.round(span)} m needs ${tiles.length} map tiles; ask for a smaller --span.`);
  let missing=0;
  await Promise.all(tiles.map(async t=>{
    const file=path.join(cache,`${t.x}-${t.y}.png`);
    t.data=await readFile(file).catch(()=>null);
    if(!t.data)try{
      const reply=await get(`https://mapapi.geodata.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/${ZOOM}/${t.x}/${t.y}.png`,agent);
      if(reply.ok){t.data=Buffer.from(await reply.arrayBuffer());await writeFile(file,t.data);}
    }catch{}
    if(!t.data)missing++;
  }));
  if(missing===tiles.length)throw new Error("The aerial photograph could not be fetched. Behind a proxy, put NODE_USE_ENV_PROXY=1 before the command. If the server does not answer from where you are, use dated satellite pictures (studio/SOURCES.md) and later npm run match -- <id> --no-plan \"no reply from the aerial server\".");
  const text=(await Promise.all([path.join(root,"src","landmarks",id,"landmark.json"),path.join(root,"src","landmarks",id,"sources.json"),path.join(root,"studio","landmarks",id+".md")].map(f=>readFile(f,"utf8").catch(()=>"")))).join("\n");
  const f=frame(place),k=size/span,to=([x,z])=>`${((x-at[0]+span/2)*k).toFixed(1)},${((z-at[1]+span/2)*k).toFixed(1)}`;
  let lines="",drawn=0;
  await Promise.all(citedWays(text).slice(0,24).map(async way=>{
    try{
      const {elements}=await (await get(`https://api.openstreetmap.org/api/0.6/way/${way}/full.json`,agent)).json(),nodes=new Map(elements.filter(e=>e.type==="node").map(n=>[n.id,n]));
      const points=elements.find(e=>e.type==="way").nodes.map(n=>f.model([nodes.get(n).lon,nodes.get(n).lat]));
      lines+=`<polyline points="${points.map(to).join(" ")}" fill="none" stroke="#ff3b30" stroke-width="2"/>`;drawn++;
    }catch{}
  }));
  // The model from above: where it has corners higher than a doorway.
  const ctx=await atlasContext();await ctx.HK_LOADER.load(id,"close");
  const model=ctx.buildHongKongLandmark(id),spots=new Set(),v=new ctx.THREE.Vector3(),turn=new ctx.THREE.Matrix4();
  model.updateMatrixWorld(true);
  model.traverseVisible(o=>{
    const position=o.isMesh&&o.geometry?.attributes?.position;if(!position)return;
    const every=Math.max(1,Math.floor(position.count/4000));
    for(let n=0;n<(o.isInstancedMesh?o.count:1);n++){
      const m=o.matrixWorld.clone();if(o.isInstancedMesh){o.getMatrixAt(n,turn);m.multiply(turn);}
      for(let i=0;i<position.count;i+=every){v.fromBufferAttribute(position,i).applyMatrix4(m);if(v.y>2.5)spots.add(`${v.x.toFixed(1)},${v.z.toFixed(1)}`);}
    }
  });
  const dots=[...spots].map(s=>s.split(",").map(Number)).filter(([x,z])=>Math.abs(x-at[0])<span/2&&Math.abs(z-at[1])<span/2);
  const photo=tiles.filter(t=>t.data).map(t=>`<img src="data:image/png;base64,${t.data.toString("base64")}" style="transform:matrix(${t.matrix.join(",")})">`).join("");
  const svg=extra=>`<svg width="${size}" height="${size}">${grid(at,span,size)}${extra}</svg>`;
  const html=`<!doctype html><style>body{margin:0;background:#111;display:flex;gap:10px}div{position:relative;width:${size}px;height:${size}px;overflow:hidden}img{position:absolute;left:0;top:0;width:${TILE}px;height:${TILE}px;transform-origin:0 0}svg{position:absolute;left:0;top:0}text{fill:#5ff;font:13px system-ui}</style>
<div>${photo}${svg("")}</div><div>${photo}${svg(dots.map(p=>{const [x,y]=to(p).split(",");return `<rect x="${x-1}" y="${y-1}" width="2" height="2" fill="#27e0ff" fill-opacity=".8"/>`;}).join("")+lines)}</div>`;
  const page=path.join(cache,"page.html"),out=path.join(folder,option("at")?`aerial-${at.join("_")}.png`:"aerial.png");
  await writeFile(page,html);
  const browser=await openPage({width:size*2+10,height:size});
  try{await browser.goto("file://"+page);await browser.sleep(500);await browser.screenshot(out);}finally{await browser.close();}
  console.log(`${path.relative(root,out)}  ${Math.round(span)} m across, model axes (+x right, +z down), ${drawn} OpenStreetMap outline(s) in red, the model in cyan.${missing?`  ${missing} of ${tiles.length} tiles missing.`:""}
Do the walls in the photograph stand on the red line? With an arcade they often stand 2 to 4 m further out. Read corners with --at x,z --span 24.
Tall roofs lean outwards; compare walls near the ground or roofs of the same height. For looking only: keep it out of the repository.`);
}

if(process.argv[1]===fileURLToPath(import.meta.url))await main().catch(error=>{console.error(error.message);process.exitCode=1;});
