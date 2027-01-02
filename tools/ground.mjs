// Turns OpenStreetMap records into the data of one street surface (src/districts/ground/<id>.js).
//   npm run ground -- <id> <overpass.json> <lng> <lat> [levels.json]
//   levels.json  [[x, z, metres above the street, layer], ...]: measured levels of road decks
// The JSON is an Overpass answer with geometry (`out geom`). Positions become decimetres east and south
// of the given point. Lanes, directions, layers and outlines are kept as recorded; a road without a lane
// count gets a width by its class, and is listed in the summary as estimated.
// A street measured in studio/districts/<id>.views.json ("measured", see tools/street.mjs) is not drawn from the map: the
// ways it names run midway between the measured kerbs, as wide as they are apart, and roads and crossings that met
// the map's line move with it. The kerbs go into the data, and street furniture is placed from them.
// A street with bus bays gives "main": [d, d] as well, the edges of the lanes that run through: the ways are drawn that wide
// and the bays fill the rest up to the kerbs. "other" names the ways of the opposite carriageway, which the measured
// one covers, and "surface": "concrete" and "pavement": "setts" say what they are paved with.
// "mouths" are the ends of side streets, whose kerbs curve: [{"by": "the photograph", "ring": [[s, d], ...]}, ...].
// "paved" are pavements of another kind than the rest: [{"by", "kind": "brick", "mixed" (red and grey) or "grey" (dark grey, in herringbone), "ring"}, ...].
// Without a measured street, or away from it, the same goes into "paved" beside "views", its ring in metres east and south of the given point.
// Its kinds may also be those of a carriageway read kerb by kerb: "slabs2", "lanes3", "apron", "apron0" (joins other asphalt: no kerb), "refuge", "planter".
// Any other road measured to lie elsewhere than on the map goes into "lines" of the same file:
//   [{"way": OpenStreetMap id, "by": "the photograph or record", "pieces": [{"line": [[x, z], ...], "width": metres or left out}, ...]}, ...]
// The pieces take the place of the way; x and z are metres east and south of the given point.
import {readFile,writeFile} from "node:fs/promises";
const [id,file,lng,lat,measured]=process.argv.slice(2);
if(!lat){console.log("npm run ground -- <id> <overpass.json> <lng> <lat> [levels.json]");process.exit(1);}
let {elements}=JSON.parse(await readFile(file));const K=Math.cos(lat*Math.PI/180)*111195;   // metres in a degree, as the map measures them
const dm=p=>[Math.round((p.lon-lng)*K*10),Math.round(-(p.lat-lat)*1111950)];
const DRIVE={motorway:2,trunk:2,trunk_link:1,primary:2,primary_link:1,secondary:2,secondary_link:1,tertiary:2,tertiary_link:1,unclassified:1,residential:1,service:0};
const GROUND=t=>t["area:highway"]==="footway"&&t.colour==="grey"?"grey":t.leisure==="park"||t["area:highway"]==="footway"?"brick"
  :/grass|wood|scrub/.test([t.natural,t.surface,t.landuse].join())||t.leisure==="garden"||t["area:highway"]==="verge"?"grass"
  :t["area:highway"]==="traffic_island"?"island":t.landuse==="highway"||t.amenity==="bus_station"?"asphalt":t.landuse==="construction"?"earth":null;
const {measured:survey,lines=[],paved=[]}=JSON.parse(await readFile(`studio/districts/${id}.views.json`,"utf8").catch(()=>"{}")),kerbs=survey?.across.map(([s,,a,b])=>[s,a,b])??[];
for(const {way,by,pieces} of lines){
  if(!/[\p{L}]{2}/u.test(by??""))throw new Error(`lines: say where way ${way} was read ("by").`);
  if(!elements.some(e=>e.type==="way"&&e.id===way))throw new Error(`lines: way ${way} is not in ${file}.`);
  elements=elements.flatMap(e=>e.type!=="way"||e.id!==way?[e]:pieces.map(({line,width})=>({...e,tags:{...e.tags,...(width?{width:String(width)}:{})},geometry:line.map(([x,z])=>({lon:+lng+x/K,lat:+lat-z/111195}))})));
}
if(survey){
  const {origin:[ox,oz],along:[tx,tz],ways}=survey,flat=p=>{const [x,z]=dm(p).map(v=>v/10);return [(x-ox)*tx+(z-oz)*tz,(x-ox)*tz-(z-oz)*tx];},place=(s,d)=>({lon:+lng+(ox+s*tx+d*tz)/K,lat:+lat-(oz+s*tz-d*tx)/111195});
  const {main,other=[]}=survey,from=kerbs[0][0],to=kerbs.at(-1)[0],mid=s=>{if(main)return (main[0]+main[1])/2;const i=Math.max(1,kerbs.findIndex(k=>k[0]>=s)),[a,p,q]=kerbs[i-1],[b,u,v]=kerbs[i],t=(s-a)/(b-a);return (p+q)/2*(1-t)+(u+v)/2*t;},moved=new Map(),name=p=>p.lon+","+p.lat;
  const own=elements.filter(e=>e.type==="way"&&ways.includes(e.id));if(own.length!==ways.length)throw new Error("measured.ways: "+ways.join()+" are not all in "+file);
  for(const e of own){
    const line=e.geometry.map(p=>[p,...flat(p)]),low=Math.min(...line.map(p=>p[1])),high=Math.max(...line.map(p=>p[1])),kept=[];
    for(const [p,s] of line){if(s<from||s>to){kept.push([s,p]);continue;}moved.set(name(p),place(s,mid(s)));}
    for(const s of new Set([low,high].filter(s=>s>=from&&s<=to).concat(kerbs.map(k=>k[0]).filter(s=>s>low&&s<high))))kept.push([s,place(s,mid(s))]);
    const early=kept.filter(([s])=>s<=to).sort((a,b)=>a[0]-b[0]),late=kept.filter(([s])=>s>to);e.geometry=[...early,...late].map(k=>k[1]);
    e.tags.width=String(main?main[0]-main[1]:Math.round(kerbs.reduce((t,[,a,b])=>t+a-b,0)/kerbs.length*10)/10);e.tags.surveyed="yes";
    if(main){ // beyond the measured stretch the way goes on as the map has it
      const at=e.geometry.map(p=>flat(p)[0]),plain={...e.tags};delete plain.width;delete plain.surveyed;
      for(const out of [s=>s<=from+.05,s=>s>=to-.05]){const g=e.geometry.filter((_,i)=>out(at[i]));if(g.length>1)elements.push({...e,tags:plain,geometry:g});}
      e.geometry=e.geometry.filter((_,i)=>at[i]>=from-.05&&at[i]<=to+.05);
    }
  }
  if(other.length){ // what is left of the opposite carriageway beyond the measured stretch
    const hidden=new Set();
    elements=elements.flatMap(e=>{if(e.type!=="way"||!other.includes(e.id))return [e];const at=e.geometry.map(p=>flat(p)[0]),runs=[];let run=null;
      e.geometry.forEach((p,i)=>{const out=at[i]<from||at[i]>to;if(!out){hidden.add(name(p));run=null;return;}if(!run)runs.push(run=[]);run.push(p);});
      return runs.filter(r=>r.length>1).map(geometry=>({...e,geometry}));});
    elements=elements.filter(e=>e.type!=="node"||e.tags?.highway!=="crossing"||!hidden.has(name(e)));
  }
  for(const e of elements){if(e.type==="node"&&moved.has(name(e)))Object.assign(e,moved.get(name(e)));if(e.geometry&&!own.includes(e))e.geometry=e.geometry.map(p=>moved.get(name(p))??p);}
}
// Bars or dotted lines are drawn only where the map says there is paint: a bare "crossing" is a place to cross.
const painted=t=>t.crossing==="traffic_signals"||t["crossing:markings"]!=="no"&&(/^(zebra|marked|uncontrolled)$/.test(t.crossing??"")||!!t["crossing:markings"]);
// Where a mouth is measured its paint is measured too.
// "bare": [{"by", "at": [s, d]}, ...] are crossings on the map that a photograph shows without paint.
const bare=e=>(survey?.bare??[]).some(({by,at:[a,b]})=>{if(!/[\p{L}]{2}/u.test(by??""))throw new Error(`bare: say which photograph shows no crossing at ${a}, ${b} ("by").`);const [x,z]=dm(e).map(v=>v/10),{origin:[ox,oz],along:[tx,tz]}=survey;return Math.hypot((x-ox)*tx+(z-oz)*tz-a,(x-ox)*tz-(z-oz)*tx-b)<3;});
const inMouth=e=>(survey?.mouths??[]).some(({ring})=>{const [x,z]=dm(e).map(v=>v/10),{origin:[ox,oz],along:[tx,tz]}=survey,s=(x-ox)*tx+(z-oz)*tz,d=(x-ox)*tz-(z-oz)*tx;return ring.reduce((odd,[a,b],i)=>{const [p,q]=ring.at(i-1);return (b>d)!==(q>d)&&s<(p-a)*(d-b)/(q-b)+a?!odd:odd;},false);});
const roads=[],rails=[],areas=[],coast=[],crossings=[],trees=[];let guessed=0;
for(const e of elements){
  const t=e.tags??{};
  if(e.type==="node"){
    if(t.highway==="crossing"&&painted(t)&&!inMouth(e)&&!bare(e))crossings.push([...dm(e),t.crossing==="traffic_signals"?1:0]);
    if(t.natural==="tree")trees.push(dm(e));
    continue;
  }
  if(!e.geometry)continue;
  const line=e.geometry.map(dm),layer=+(t.layer??0);
  if(layer<0||t.tunnel&&t.tunnel!=="no")continue;
  if(t.natural==="coastline"){coast.push(line);continue;}
  if(t.natural==="tree_row"){trees.push(...line.map((p,i)=>i?[p]:[p]).flat());for(let i=1;i<line.length;i++){const [a,b]=[line[i-1],line[i]],n=Math.floor(Math.hypot(b[0]-a[0],b[1]-a[1])/80);for(let k=1;k<n;k++)trees.push([Math.round(a[0]+(b[0]-a[0])*k/n),Math.round(a[1]+(b[1]-a[1])*k/n)]);}continue;}
  if(t.highway in DRIVE&&t.area!=="yes"){
    const lanes=+t.lanes||0;if(!lanes)guessed++;
    const width=Number(t.width)||(lanes?lanes*3.3+.6:t.highway==="service"?(t.oneway==="yes"?3.6:5.2):7);
    roads.push([DRIVE[t.highway],Math.round(width*10),lanes||1,t.oneway==="yes"?1:0,t.bridge?Math.max(1,layer):0,line.flat(),...(t.surveyed&&survey.main?[1]:[])]);
    continue;
  }
  if(t.railway==="tram"){rails.push(line.flat());continue;}
  const kind=GROUND(t),closed=line.length>3&&line[0].join()===line.at(-1).join();
  if(kind&&closed)areas.push([kind,line.slice(0,-1).flat()]);
}
for(const {by,kind,ring} of survey?.paved??[]){if(!/[\p{L}]{2}/u.test(by??""))throw new Error(`paved: say where the ${kind} was seen ("by").`);const {origin:[ox,oz],along:[tx,tz]}=survey;areas.push([kind,ring.flatMap(([s,d])=>[ox+s*tx+d*tz,oz+s*tz-d*tx].map(v=>Math.round(v*10)))]);}
for(const {by,kind,ring} of paved){if(!/[\p{L}]{2}/u.test(by??""))throw new Error(`paved: say where the ${kind} was seen ("by").`);areas.push([kind,ring.flat().map(v=>Math.round(v*10))]);}
const levels=measured?JSON.parse(await readFile(measured)).map(([x,z,h,layer])=>[Math.round(x*10),Math.round(z*10),Math.round(h*10),layer]):[];
const decks=roads.filter(r=>r[4]).length;if(decks&&!levels.length)console.log(`WARNING: ${decks} road decks and no measured level: their height will be an estimate. Look for spot levels first (docs/blocks.md).`);
await writeFile(`src/districts/ground/${id}.js`,`// Streets of ${id}, from OpenStreetMap (© OpenStreetMap contributors, ODbL). Made by tools/ground.mjs; do not edit.\n(window.HK_GROUND_DATA??={})[${JSON.stringify(id)}]=${JSON.stringify({roads,areas,coast,crossings,trees,levels,...(rails.length?{rails}:{}),...(survey?{kerbs}:{}),...(survey?.main?{carriage:{origin:survey.origin,along:survey.along,concrete:survey.surface==="concrete"?1:0,...(survey.pavement?{pavement:survey.pavement}:{}),rows:kerbs,...(survey.mouths?{mouths:survey.mouths.map(m=>m.ring)}:{})}}:{})})};\n`);
console.log(roads.length,"roads,",guessed,"without a lane count;",areas.length,"areas;",crossings.length,"crossings;",trees.length,"trees;",coast.map(c=>c[0]+"→"+c.at(-1)).join(" | "));
