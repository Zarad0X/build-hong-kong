// The street surface between the landmarks: roads with their lanes, kerbs, crossings, planted
// islands, paving and the harbour, in one mesh and one draw call.
//
// The data (<id>.js, made by tools/ground.mjs) gives outlines, lane counts and directions as recorded
// on OpenStreetMap. Everything lies flat and is painted in order, later over earlier, by a shader that
// works in metres: asphalt with wheel tracks and patches, slabs, brick, grass, water. Road decks above
// the street are separate solid parts. Nothing here can be clicked.
// With `clip`, a smaller box, only that much of the ground is seen, without the decks (piece.js).
window.buildStreetGround=function(id,{box,clip,fade=Math.min(70,(box[3]-box[1])/7),deck=6.2}={}){
  const T=window.THREE,D=window.HK_GROUND_DATA[id],root=new T.Group();
  const KIND={water:0,paving:1,brick:2,mixed:2.3,grey:2.4,grass:3,earth:4,asphalt:5,kerb:6,road:7,island:8,zebra:9,tram:10,bay:11,setts:12};
  const sheet=()=>({pos:[],road:[],kind:[],index:[]});
  const flat=sheet(),raised=sheet();
  // Areas overlap where they meet. The ground of an earlier one in the list is painted over that of a later one and
  // fades into it. A road deck is solid, so each piece is drawn by one area only: the first that has come in there.
  const all=window.HK_STREETS??[],turn=all.findIndex(s=>s.id===id),here=all[turn]?.coordinates,K=here?111195*Math.cos(here[1]*Math.PI/180):1;
  const boxes=all.map(({coordinates:[lng,lat],box:b})=>{const x=(lng-here?.[0])*K,z=(here?.[1]-lat)*111195;return {box:[b[0]+x,b[1]+z,b[2]+x,b[3]+z],fade:Math.min(70,(b[3]-b[1])/7)};});
  const reach=({box:b,fade:f},x,z)=>Math.min(.5,Math.min(x-b[0],z-b[1],b[2]-x,b[3]-z)/f);
  const mine=(a,b)=>{if(turn<0)return true;const at=boxes.map(n=>reach(n,(a.x+b.x)/2,(a.z+b.z)/2));return at.indexOf(Math.max(...at))===turn;};
  const vertex=(s,x,y,z,kind,across=0,along=0,half=0,lanes=0,mark=0)=>{s.pos.push(x,y,z);s.road.push(across,along,half,lanes);s.kind.push(KIND[kind],mark);return s.pos.length/3-1;};
  const metres=list=>{const out=[];for(let i=0;i<list.length;i+=2)out.push(new T.Vector2(list[i]/10,list[i+1]/10));return out;};
  function area(points,kind,y=0){
    const ring=points.slice();if(T.ShapeUtils.area(ring)<0)ring.reverse();
    const first=flat.pos.length/3;for(const p of ring)vertex(flat,p.x,y,p.y,kind);
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(ring,[]))flat.index.push(first+a,first+c,first+b);
  }

  // ---- Roads as lines: shared points tell where a junction is and where a deck comes down. ----
  const key=p=>p.x+","+p.y,uses=new Map(),low=new Set();
  const roads=D.roads.map(([rank,width,lanes,oneway,layer,list,slabs])=>({rank,half:width/20,lanes,oneway,layer,slabs,points:metres(list)}));
  for(const r of roads)r.points.forEach((p,i)=>{const k=key(p);if(r.rank)uses.set(k,(uses.get(k)??0)+(i===0||i===r.points.length-1?1:2));if(!r.layer)low.add(k);});
  // Height of a deck: up from its lowest ends at one in fourteen, as far as the levels measured on decks
  // of the same layer near by, or `deck` metres where there is none.
  const cap=(p,layer)=>{let sum=0,weight=0;for(const [x,z,h,l] of D.levels??[]){const d=Math.hypot(x/10-p.x,z/10-p.y);if(l!==layer||d>160)continue;const w=1/(d+4)**2;sum+=h/10*w;weight+=w;}return weight?sum/weight:deck;};
  const most=new Map();
  const height=new Map(),next=new Map(),queue=[];
  for(const r of roads)if(r.layer)r.points.forEach((p,i)=>{const k=key(p);if(!next.has(k))next.set(k,[]);most.set(k,Math.min(most.get(k)??Infinity,cap(p,r.layer)));if(i){const q=r.points[i-1],d=p.distanceTo(q);next.get(k).push([key(q),d]);next.get(key(q)).push([k,d]);}});
  for(const k of next.keys())if(low.has(k)){height.set(k,0);queue.push(k);}
  while(queue.length){queue.sort((a,b)=>height.get(a)-height.get(b));const k=queue.shift();for(const [n,d] of next.get(k)){const h=Math.min(most.get(n),height.get(k)+d/14);if(h<(height.get(n)??Infinity)){height.set(n,h);if(h<most.get(n))queue.push(n);}}}
  const rise=p=>height.get(key(p))??most.get(key(p))??deck;

  // A road cut into short pieces, with the direction across it at every point.
  function trace(r){
    const out=[];let along=0;
    r.points.forEach((p,i)=>{
      if(i){const q=r.points[i-1],d=p.distanceTo(q),n=Math.ceil(d/6);for(let k=1;k<=n;k++)out.push({x:q.x+(p.x-q.x)*k/n,z:q.y+(p.y-q.y)*k/n,s:along+d*k/n,y:r.layer?rise(q)+(rise(p)-rise(q))*k/n:0,node:k===n&&(uses.get(key(p))??0)>2});along+=d;}
      else out.push({x:p.x,z:p.y,s:0,y:r.layer?rise(p):0,node:(uses.get(key(p))??0)>2});
    });
    const stops=out.filter(o=>o.node).map(o=>o.s);
    out.forEach((o,i)=>{
      const a=out[Math.max(0,i-1)],b=out[Math.min(out.length-1,i+1)],c=out[i],d1=[c.x-a.x,c.z-a.z],d2=[b.x-c.x,b.z-c.z];
      const l1=Math.hypot(...d1)||1,l2=Math.hypot(...d2)||1;let tx=d1[0]/l1+d2[0]/l2,tz=d1[1]/l1+d2[1]/l2;const l=Math.hypot(tx,tz)||1;tx/=l;tz/=l;
      const bend=Math.max(.6,l1>.01&&l2>.01&&i&&i<out.length-1?(tx*d1[0]+tz*d1[1])/l1:1);
      o.nx=-tz/bend;o.nz=tx/bend;o.free=Math.min(60,...stops.map(s=>Math.abs(s-o.s)));
    });
    return out;
  }
  const lines=roads.map(r=>({...r,trace:trace(r)})).filter(r=>r.trace.length>1);
  function ribbon(s,r,half,kind,lift=0){
    const signed=r.oneway?r.lanes:-r.lanes;let last=null;
    if(kind==="kerb"||kind==="road")for(const end of [r.trace[0],r.trace.at(-1)]){
      if(s===raised)break;
      const c=vertex(s,end.x,end.y+lift,end.z,kind,0,0,half,1,0),first=s.pos.length/3;
      for(let i=0;i<=16;i++)vertex(s,end.x+Math.cos(i*Math.PI/8)*half,end.y+lift,end.z+Math.sin(i*Math.PI/8)*half,kind,half*.7,0,half,1,0);
      for(let i=0;i<16;i++)s.index.push(c,first+i+1,first+i);
    }
    const wide=half;let before=null;
    for(const o of r.trace){
      const half=typeof wide==="function"?wide(o):wide,a=vertex(s,o.x-o.nx*half,o.y+lift,o.z-o.nz*half,kind,-half,o.s,half,signed,r.rank?o.free:0),b=vertex(s,o.x+o.nx*half,o.y+lift,o.z+o.nz*half,kind,half,o.s,half,signed,r.rank?o.free:0);
      if(last!==null&&(s!==raised||mine(before,o)))s.index.push(last,last+1,b,last,b,a);last=a;before=o;
    }
  }

  // ---- Painted in order. The harbour lies under the edge of the land. ----
  const [x0,z0,x1,z1]=box;
  area([[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(p=>new T.Vector2(...p)),"water",-.25);
  const rest=D.coast.map(c=>c.slice());
  // The recorded pieces of the shore, joined end to end. The longest line is the shore itself, with
  // land behind it to the edge of the box; the others are piers and islands.
  const chains=[];
  while(rest.length){
    let chain=rest.shift();
    for(let grown=true;grown;){
      grown=false;
      for(let i=0;i<rest.length;i++){
        if(rest[i][0].join()===chain.at(-1).join())chain=chain.concat(rest[i].slice(1));
        else if(rest[i].at(-1).join()===chain[0].join())chain=rest[i].concat(chain.slice(1));
        else continue;
        rest.splice(i,1);grown=true;break;
      }
    }
    chains.push(chain);
  }
  const span=c=>Math.max(...c.map(p=>p[0]))-Math.min(...c.map(p=>p[0]));
  chains.sort((a,b)=>span(b)-span(a));
  // An area away from the harbour has no shore: all of it is land.
  // The map records a shore with the land on its left: going east it lies to the north (Kowloon), going west to the south (the Island).
  const land=chains.length?metres(chains[0].flat()):[new T.Vector2(x0,z0),new T.Vector2(x1,z0)],back=chains.length&&land.at(-1).x>land[0].x?z0:z1;land.push(new T.Vector2(land.at(-1).x,back),new T.Vector2(land[0].x,back));
  const {paving="paving",kerb=.32}=window.HK_STREETS?.find(s=>s.id===id)??{};
  for(const c of chains.slice(1))if(c.length>3)area(metres((c[0].join()===c.at(-1).join()?c.slice(1):c).flat()),"paving");
  area(land,paving);
  for(const want of ["earth","brick","mixed","grey","asphalt","grass"])for(const [kind,list] of D.areas)if(kind===want&&want!=="grass")area(metres(list),kind);
  // The pavements of a measured street: from the kerbs out to the walls, which cover the rest.
  const strip=(kind,out)=>{const {origin:[ox,oz],along:[tx,tz],rows}=D.carriage;let last=null;for(const [s,a,b] of rows){const [p,q]=[a+out,b-out].map(d=>vertex(flat,ox+s*tx+d*tz,0,oz+s*tz-d*tx,kind,d,s,60,1));if(last)flat.index.push(last[0],p,q,last[0],q,last[1]);last=[p,q];}};
  if(D.carriage?.pavement)strip(D.carriage.pavement,9.5);
  // Trees that stand close together on paving share a planted bed.
  const crowns=(window.HK_STREET_TREES?.[id]??[]).map(([x,z,r])=>[x/10,z/10,r/10]);
  for(const [x,z,r] of crowns){
    if(crowns.filter(([a,b])=>Math.hypot(a-x,b-z)<9).length<4)continue;
    const c=vertex(flat,x,0,z,"grass"),first=c+1,n=12,w=Math.max(2.6,r*1.3);
    for(let i=0;i<=n;i++)vertex(flat,x+Math.cos(i*Math.PI*2/n)*w,0,z+Math.sin(i*Math.PI*2/n)*w,"grass");
    for(let i=0;i<n;i++)flat.index.push(c,first+i+1,first+i);
  }
  const streets=lines.filter(r=>!r.layer).sort((a,b)=>a.rank-b.rank);
  // The mouths of side streets, along the kerbs as they were measured; `grow` metres wider for the kerbstones.
  const mouths=(kind,grow=0)=>{for(const list of D.carriage?.mouths??[]){
    const {origin:[ox,oz],along:[tx,tz]}=D.carriage;let ring=list.map(([s,d])=>new T.Vector2(s,d));if(T.ShapeUtils.area(ring)<0)ring.reverse();
    if(grow)ring=ring.map((p,i)=>{const a=ring.at(i-1),b=ring[(i+1)%ring.length],m=p.clone().sub(a).normalize(),n=b.clone().sub(p).normalize(),t=m.clone().add(n).normalize(),k=grow/Math.max(.5,t.dot(n));return new T.Vector2(p.x+t.y*k,p.y-t.x*k);});
    const first=flat.pos.length/3;for(const {x:s,y:d} of ring)vertex(flat,ox+s*tx+d*tz,0,oz+s*tz-d*tx,kind,d,s,60,1);
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(ring,[]))flat.index.push(first+a,first+b,first+c);
  }};
  // Carriageways measured kerb by kerb ("paved" in <id>.views.json): "lanes4" is asphalt with four lanes, "slabs4" concrete; one half of
  // the ring runs along one kerb, the other back along the other, point against point. "apron" is a junction or mouth without lanes, "apron0" one that joins other asphalt and has no kerb.
  // "refuge" and "planter" lie on the carriageway, a kerbstone wide inside their edge.
  const survey=D.areas.flatMap(([kind,list])=>{const m=/^(lanes|slabs|apron|refuge|planter)(\d*)$/.exec(kind);return m?[{what:m[1],lanes:+m[2],open:m[2]==="0",ring:metres(list)}]:[];}),turned=ring=>T.ShapeUtils.area(ring)<0?ring.slice().reverse():ring;
  const grown=(points,by)=>{const ring=turned(points);return ring.map((p,i)=>{const a=ring.at(i-1),b=ring[(i+1)%ring.length],m=p.clone().sub(a).normalize(),n=b.clone().sub(p).normalize(),t=m.clone().add(n).normalize(),k=by/Math.max(.5,t.dot(n));return new T.Vector2(p.x+t.y*k,p.y-t.x*k);});};
  function laid(ring,kind){ // its bays run along the first edge
    const g=turned(ring),[a,b]=ring,l=a.distanceTo(b)||1,ux=(b.x-a.x)/l,uz=(b.y-a.y)/l,first=flat.pos.length/3;
    for(const p of g)vertex(flat,p.x,0,p.y,kind,(p.x-a.x)*-uz+(p.y-a.y)*ux,(p.x-a.x)*ux+(p.y-a.y)*uz,60,1);
    for(const [i,j,k] of T.ShapeUtils.triangulateShape(g,[]))flat.index.push(first+i,first+k,first+j);
  }
  function lanes({ring,lanes:n},kind,grow=0){
    const rows=ring.length/2;let s=0,last=null,mid=null;
    for(let i=0;i<rows;i++){
      const a=ring[i],b=ring[ring.length-1-i],w=a.distanceTo(b)||1,m=a.clone().add(b).multiplyScalar(.5),ex=(a.x-b.x)/w*grow,ez=(a.y-b.y)/w*grow;if(mid)s+=m.distanceTo(mid);mid=m;
      const p=[vertex(flat,a.x+ex,0,a.y+ez,kind,-w/2-grow,s,w/2,n),vertex(flat,b.x-ex,0,b.y-ez,kind,w/2+grow,s,w/2,n)];
      if(last)flat.index.push(last[0],last[1],p[1],last[0],p[1],p[0]);last=p;
    }
  }
  for(const a of survey)if(a.what==="lanes"||a.what==="slabs")lanes(a,"kerb",kerb);else if(a.what==="apron"&&!a.open)laid(grown(a.ring,kerb),"kerb");
  for(const r of streets)if(!r.slabs)ribbon(flat,r,r.half+kerb,"kerb");
  mouths("kerb",kerb);
  // A measured street is as wide as its kerbs stand apart, bus bays and all.
  if(D.carriage)strip("kerb",kerb);
  for(const [kind,list] of D.areas)if(kind==="grass")area(metres(list),kind);
  for(const r of streets)if(!r.slabs)ribbon(flat,r,r.half,"road");
  if(D.carriage){strip(D.carriage.concrete?"bay":"asphalt",0);mouths(D.carriage.concrete?"bay":"asphalt");}
  for(const a of survey)if(a.what==="apron")laid(a.ring,"asphalt");
  for(const a of survey)if(a.what==="lanes"||a.what==="slabs")lanes(a,a.what==="lanes"?"road":"bay");
  // Tram tracks in their bed of concrete panels; a track is one recorded line down its middle.
  for(const list of D.rails??[]){const r={points:metres(list),lanes:1,oneway:1,layer:0,rank:0};r.trace=trace(r);if(r.trace.length>1)ribbon(flat,r,1.22,"tram");}
  for(const [kind,list] of D.areas)if(kind==="island")area(metres(list),kind);
  for(const [cx,cz,signals] of D.crossings){
    if(clip&&(cx/10<clip[0]-20||cx/10>clip[2]+20||cz/10<clip[1]-20||cz/10>clip[3]+20))continue;
    // A crossing lies square to the road nearest to its recorded point.
    let best=null;for(const r of streets)if(r.rank)for(const o of r.trace){const d=Math.hypot(o.x-cx/10,o.z-cz/10);if(!best||d<best.d)best={d,o,r};}
    if(!best||best.d>4)continue;const {o,r}=best;if(r.slabs)continue;const w=r.half,l=signals?1.5:2,tx=o.nz,tz=-o.nx,c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>vertex(flat,o.x+o.nx*w*u+tx*l*v,0,o.z+o.nz*w*u+tz*l*v,"zebra",u*w,v*l,w,signals,l));
    flat.index.push(c[0],c[1],c[2],c[0],c[2],c[3]);
  }

  for(const a of survey)if(a.what==="refuge"||a.what==="planter"){laid(a.ring,"kerb");laid(grown(a.ring,-.28),a.what==="planter"?"grass":"paving");}

  // ---- One material: colour, roughness and marks by kind, all in metres. ----
  const near=boxes.filter((n,i)=>i!==turn&&n.box[0]<x1&&n.box[2]>x0&&n.box[1]<z1&&n.box[3]>z0).slice(0,4);
  const eye=new T.Vector3(),uniforms={hkEye:{value:eye},hkBox:{value:new T.Vector4(...clip??box)},hkFade:{value:fade},hkIn:{value:1},hkRoad:{value:new T.Vector3(...all[turn]?.asphalt??[1,1,1])},hkBrick:{value:new T.Vector3(...all[turn]?.brick??[1,1,1])},
    hkNext:{value:Array.from({length:4},(_,i)=>near[i]?new T.Vector4(...near[i].box):new T.Vector4(1e6,1e6,1e6,1e6))},hkNextFade:{value:Array.from({length:4},(_,i)=>near[i]?.fade??1)}};
  // Decks do not fade towards a neighbour that carries them on.
  const far=solid=>`${solid?"uniform vec4 hkNext[4];uniform float hkNextFade[4];":""}
    float hkSea=1.;float hkEdge(vec4 b,float f){vec2 d=min(vAt.xz-b.xy,b.zw-vAt.xz);return smoothstep(0.,f,min(d.x,d.y));}
    float hkFar(){float a=hkEdge(hkBox,hkFade);${solid?"for(int i=0;i<4;i++)a=max(a,hkEdge(hkNext[i],hkNextFade[i]));":""}a*=hkIn*hkSea;return a<=0.?0.:a>=1.?1.:clamp(a+(fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453)-.5)*.24,0.,1.);}`;
  function material(solid){
    const m=new T.MeshStandardMaterial({color:"#ffffff",roughness:.95,metalness:0,depthWrite:solid,side:T.DoubleSide,
      // The edges fade by covering fewer samples of a pixel, not by blending: where pieces overlap, the last one
      // drawn still hides the others. What is behind keeps its own opacity.
      ...({alphaToCoverage:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.ZeroFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor})});
    m.customProgramCacheKey=()=>"hk-ground-"+solid;
    m.onBeforeCompile=s=>{
      Object.assign(s.uniforms,uniforms);
      s.vertexShader="attribute vec4 road;attribute vec2 kind;varying vec4 vRoad;varying vec2 vKind;varying vec3 vAt;varying vec3 vWorld;\n"+s.vertexShader.replace("#include <project_vertex>","vRoad=road;vKind=kind;vAt=position;vWorld=(modelMatrix*vec4(position,1.)).xyz;\n#include <project_vertex>");
      s.fragmentShader=`varying vec4 vRoad;varying vec2 vKind;varying vec3 vAt;varying vec3 vWorld;uniform vec3 hkEye;uniform vec4 hkBox;uniform float hkFade,hkIn;uniform vec3 hkRoad,hkBrick;
        float h1(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
        float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
        float n3(vec2 p){return .5*n1(p)+.3*n1(p*2.7+9.)+.2*n1(p*6.1+31.);}
        // A line of half width w at distance d, as wide as a pixel at least and paler to match.
        float bar(float d,float w){float a=max(fwidth(d),.0001);return (1.-smoothstep(w-a*.5,w+a*.5,abs(d)))*min(1.,2.*w/a+.15);}
        // Joints of slabs p in courses of size q, fading out before they shimmer.
        float slab(vec2 p,vec2 q,float w){p.x+=.5*q.x*mod(floor(p.y/q.y),2.);vec2 f=abs(fract(p/q)-.5)*q,a=fwidth(p);vec2 d=q*.5-f;
          return max((1.-smoothstep(w,w+a.x,d.x))*smoothstep(.6,.1,a.x/q.x),(1.-smoothstep(w,w+a.y,d.y))*smoothstep(.6,.1,a.y/q.y));}
        vec3 ground(out float rough,out vec3 bump){
          vec2 p=vAt.xz;float px=max(fwidth(p.x),fwidth(p.y)),near=smoothstep(.12,.01,px),k=vKind.x;bump=vec3(0.);rough=.95;
          float broad=n3(p*.06),mid=n3(p*.35+4.),fine=mix(.5,h1(floor(p*90.)),near);
          if(k<.5){ // harbour
            vec2 w=p*vec2(.16,.23)+n1(p*.03)*3.;float e=.35;float a=n3(w),b=n3(w+vec2(e,0.)),c=n3(w+vec2(0.,e));
            bump=vec3(a-b,0.,a-c)*smoothstep(3.,.3,px)*.9;rough=.16;return mix(vec3(.018,.040,.044),vec3(.030,.060,.062),broad);}
          if(k<1.5){ // concrete slabs
            float t=h1(floor(p/vec2(.6,.6)));vec3 c=mix(vec3(.150,.143,.130),vec3(.225,.214,.195),.35*t*near+.65*mid);
            c*=1.-.3*slab(p,vec2(.6),.006);c*=.8+.32*broad;return c*(.95+.1*fine);}
          if(k>2.35&&k<2.5){ // dark grey bricks, .2 by .1, in herringbone: every brick covers two squares of .1, flat for two steps of the diagonal and upright for two
            vec2 q=p/.1,i=floor(q),f=q-i;float d=mod(i.x-i.y,4.);bool up=d>1.5;vec2 one=up?i-vec2(0.,step(d,2.5)):i-vec2(d,0.),at=up?vec2(f.y+step(d,2.5),f.x):vec2(f.x+d,f.y),e=.1*min(at,vec2(2.,1.)-at);
            float t=mix(.5,h1(one+3.),near);vec3 c=mix(vec3(.058,.051,.047),vec3(.112,.100,.093),.75*t+.25*mid);c=mix(c,vec3(.105,.095,.085),.3*smoothstep(.5,.85,n3(p*.8+20.)));
            c*=1.-.12*smoothstep(.64,.78,n3(p*1.9+7.));return c*(1.-.6*smoothstep(.05,.01,px)*(1.-smoothstep(.003,.003+max(px,.002),min(e.x,e.y))))*(.8+.36*broad);}
          if(k<2.5){ // brick paving
            float t=h1(floor(vec2(p.x+.1*mod(floor(p.y/.1),2.),p.y)/vec2(.2,.1)));vec3 c=mix(vec3(.118,.060,.047),vec3(.205,.106,.082),mix(.5,t,near)*.6+.4*mid);
            if(k>2.1)c=mix(c*vec3(.95,1.12,1.1),mix(vec3(.13,.115,.098),vec3(.215,.192,.165),t),mix(.5,step(.5,h1(floor(vec2(p.x+.1*mod(floor(p.y/.1),2.),p.y)/vec2(.2,.1))+7.)),near));   // red and grey bricks laid mixed
            // Trodden pale, with gum, oil and relaid pieces of another firing.
            float again=h1(floor(p/vec2(2.6,1.7))+11.);c*=again>.86?vec3(1.18,.98,.92):again<.10?vec3(.80,.86,.9):vec3(1.);c=mix(c,vec3(.17,.145,.125),.38*smoothstep(.5,.85,n3(p*.8+20.)));c*=1.-.35*smoothstep(.64,.78,n3(p*1.9+7.));
            c*=1.-.35*slab(p,vec2(.2,.1),.004);return c*hkBrick*(.78+.4*broad);}
          if(k<3.5||k>7.5&&k<8.5){ // grass
            float t=n3(p*1.7),b=mix(.5,h1(floor(p*vec2(38.,24.))),near);vec3 c=mix(vec3(.035,.066,.018),vec3(.092,.125,.036),t*.6+.4*broad);
            return c*(.72+.55*b)*mix(vec3(1.),vec3(1.25,1.02,.7),smoothstep(.62,.8,mid)*.7);}
          if(k<4.5){return mix(vec3(.17,.135,.095),vec3(.26,.21,.15),mid)*(.75+.4*broad)*(.9+.2*fine);}
          if(k>5.5&&k<6.5){ // granite kerb stones, a metre long, worn and stained
            float one=h1(vec2(floor(vRoad.y),3.));vec3 c=mix(vec3(.155,.150,.140),vec3(.225,.218,.204),.45*one+.55*mid)*(.84+.28*fine);c*=1.-.45*bar(fract(vRoad.y)-.5,.008);return c*(1.-.35*smoothstep(.5,.8,n1(p*2.7+3.)));}
          // asphalt
          float x=vRoad.x,s=vRoad.y,half_=vRoad.z,lanes=abs(vRoad.w),open=vKind.y;
          float patch_=h1(floor(p/vec2(23.,17.))+3.);
          vec3 c=mix(vec3(.0425,.0420,.0410),vec3(.0575,.0560,.0540),mid*.55+broad*.45);
          c*=(.80+.44*fine)*1.12*hkRoad;c*=1.+.05*(patch_-.5);
          float crack=abs(n1(p*.55+n1(p*1.9)*.7)-.5);c*=1.-.16*near*(1.-smoothstep(.002,.007,crack))*smoothstep(.45,.6,n1(p*.13+7.));
          if(k>11.5){ // small setts of three greys, laid in rows without a pattern
            vec2 q=vec2(vRoad.y,vRoad.x)/vec2(.30,.10);q.x+=.37*mod(floor(q.y),3.);float t=h1(floor(q)+3.);vec3 one=t<.34?vec3(.178,.175,.168):t<.7?vec3(.128,.125,.119):vec3(.088,.085,.081);
            c=mix(vec3(.132,.129,.123),one,smoothstep(.09,.02,px))*(.86+.22*fine)*(.82+.36*broad);vec2 f=(.5-abs(fract(q)-.5))*vec2(.30,.10);c*=1.-.35*near*(1.-smoothstep(.002,.006,min(f.x,f.y)));return c*(1.-.28*smoothstep(.62,.8,n3(p*1.7+7.)));}
          if(k>10.5){ // concrete laid in bays of five metres, darker where it was mended
            float one=h1(vec2(floor(s/5.),floor(x/3.7)+9.)),again=h1(vec2(floor(s/5.)+31.,floor(x/3.7)));c=mix(vec3(.092,.089,.083),vec3(.158,.152,.142),.45*mid+.35*broad+.2*one)*(.86+.22*fine);
            if(again>.86)c*=.8;c*=1.-.55*max(bar(fract(s/5.)-.5,.0035),bar((fract(x/3.7)-.5)*3.7,.012));c*=1.-.35*smoothstep(.55,.8,n3(p*.9+13.))*(.4+.6*mid);
            c*=1.-.3*near*(1.-smoothstep(.002,.006,crack))*smoothstep(.45,.6,n1(p*.13+7.));}
          if(k>9.5&&k<10.5){ // tram track: 1067 mm between the rails, worn steel beside a dark groove
            float one=h1(vec2(floor(s/3.),5.)),r=abs(x);vec3 bed=mix(vec3(.088,.086,.081),vec3(.135,.131,.122),.4*one+.6*mid)*(.85+.25*fine)*(1.-.4*bar(fract(s/3.)-.5,.006));bed*=1.-.3*smoothstep(1.22,.95,r)*n1(vec2(s*.21,x*3.));
            bed*=1.-.75*bar(r-.49,.022);rough=mix(.95,.42,bar(r-.545,.03));return mix(bed,vec3(.31,.30,.285),bar(r-.545,.03));}
          if(k>8.5&&k<9.5){ // a crossing drawn over the road: bars, or two dotted lines at signals
            float bars=vRoad.w<.5?step(.5,fract((x+half_)/1.2)):bar(abs(s)-1.35,.05)*step(.5,fract(x/.6));
            return mix(c,vec3(.72,.71,.67)*(.82+.3*n3(p*3.)),bars*(.9-.35*n3(p*2.3)));}
          if(k<5.5||k>10.5)return c;
          float lane=2.*half_/max(1.,lanes),u=(x+half_)/lane,m=abs(fract(u)-.5)*lane;
          // Tyres polish two tracks in every lane, oil darkens the middle, dust gathers at the kerb.
          c*=1.+.13*exp(-pow((m-.82)/.3,2.))*(.5+mid)-.16*exp(-pow(m/.28,2.))*n1(vec2(u*3.,s*.13));
          c=mix(c,vec3(.115,.103,.088),.42*smoothstep(.75,.0,half_-abs(x))*(.4+.8*n1(vec2(s*.4,x))));
          // Strips dug up and filled again, along the lane: each of its own length, width and place, most a little darker, some worn paler.
          // How far asphalt varies is measured in photographs of 2022 to 2024: spread .04 to .07 of its light over pieces of a third of a metre and more.
          float row=floor(u)+half_,at=s/34.+h1(vec2(row,5.)),dig=h1(vec2(floor(at),row));if(dig>.66&&open>3.){
            float r1=fract(dig*57.),r2=fract(dig*131.),r3=fract(dig*311.);vec2 size=vec2(mix(.28,lane*.44,r1*r1),mix(1.1,11.,r2*r2)),q=vec2(abs((fract(u)-.5)*lane-(r3-.5)*(lane-2.*size.x)),abs(fract(at)-.5-(r1-.5)*.25)*34.);
            c*=1.+step(q.x,size.x)*step(q.y,size.y)*mix(-.15,.06,r3);}
          float white=0.,edge=abs(fract(u+.5)-.5)*lane,inside=step(.6,u)*step(u,lanes-.6),show=smoothstep(7.,9.,open);
          float centre=vRoad.w<0.?bar(x,.06)*step(1.5,lanes):0.;
          white=max(bar(edge,.05)*inside*step(fract(s/6.),.34),centre*step(fract(s/6.),.67))*show*step(1.,abs(vRoad.w)-.5);
          return mix(c,vec3(.70,.69,.65),white*(.88-.4*n3(p*2.1)));
        }
        ${far(solid)}
        `+s.fragmentShader
        .replace("#include <color_fragment>","#include <color_fragment>\nfloat hkRough;vec3 hkBump;diffuseColor.rgb=ground(hkRough,hkBump);"+"\n// Far out the harbour is the map's own water, without the edge of this surface in it.\nhkSea=vKind.x<.5?smoothstep(2.4,.7,length(fwidth(vAt.xz))):1.;diffuseColor.a=hkFar();if(diffuseColor.a<.02)discard;")
        .replace("#include <roughnessmap_fragment>","float roughnessFactor=hkRough;")
        .replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize(vec3(0.,1.,0.)+hkBump),0.)).xyz);")
        .replace("#include <opaque_fragment>",`if(vKind.x<.5){ // the sky in the water
            vec3 ray=normalize(vWorld-hkEye),up=normalize(vec3(0.,1.,0.)+hkBump);float f=.03+.97*pow(1.-max(0.,dot(-ray,up)),5.);
            vec3 r=reflect(ray,up);outgoingLight=mix(outgoingLight,mix(vec3(.42,.52,.58),vec3(.16,.30,.46),smoothstep(0.,.6,r.y)),clamp(f,0.,.75));}
          #include <opaque_fragment>`);
    };
    return m;
  }
  function mesh(s,solid){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(s.pos,3));g.setAttribute("road",new T.Float32BufferAttribute(s.road,4));g.setAttribute("kind",new T.Float32BufferAttribute(s.kind,2));
    g.setAttribute("normal",new T.Float32BufferAttribute(s.pos.map((_,i)=>i%3===1?1:0),3));g.setIndex(s.index);
    for(const k in s)s[k].length=0;   // copied into the mesh; the materials would keep these alive
    const o=new T.Mesh(g,material(solid));o.receiveShadow=true;return o;
  }
  // It lies in many layers: paving, asphalt, lanes, lines. Drawn from the last to the first, with a mark in the stencil
  // where one has been, each is worked out only where it shows, and the picture is the same. A page that draws this
  // needs a stencil buffer, cleared for every frame.
  const list=flat.index;for(let i=0,j=list.length-3;i<j;i+=3,j-=3)for(let k=0;k<3;k++)[list[i+k],list[j+k]]=[list[j+k],list[i+k]];
  const floor=mesh(flat,false);floor.renderOrder=-10+Math.max(0,turn)/100;
  Object.assign(floor.material,{stencilWrite:true,stencilRef:128,stencilFuncMask:128,stencilWriteMask:128,stencilFunc:T.NotEqualStencilFunc,stencilZPass:T.ReplaceStencilOp});floor.name="street-surface";root.add(floor);

  // Decks end with the surface, and where two of them meet end to end their widths run into each other;
  // at a fork the widest narrows to the next.
  const kept=(o,i,t)=>{const near=q=>q&&q.x>x0&&q.x<x1&&q.z>z0&&q.z<z1;return near(o)||near(t[i-1])||near(t[i+1]);},ends=new Map();
  for(const r of lines)if(r.layer){r.trace=r.trace.filter(kept);for(const o of [r.trace[0],r.trace.at(-1)])if(o){const k=o.x+","+o.z;ends.set(k,[...ends.get(k)??[],r.half]);}}
  const widthAt=(r,o)=>{let w=r.half;for(const e of [r.trace[0],r.trace.at(-1)]){const met=ends.get(e.x+","+e.z),d=Math.abs(o.s-e.s);if(met.length>1&&d<14){const sorted=met.slice().sort((a,b)=>b-a),to=met.length===2?(met[0]+met[1])/2:Math.min(r.half,sorted[1]);w+=(to-r.half)*(1-d/14);}}return w;};

  // ---- Decks: a slab, parapets and columns under the recorded line; how the columns stand is estimated. ----
  const up=lines.filter(r=>r.layer&&r.trace.length>1),raisedParts=new T.Group();root.add(raisedParts);
  const stands=root.userData.columns=[];   // where the columns of the decks stand: x, z, radius
  if(up.length&&!clip){
    for(const r of up)ribbon(raised,r,o=>widthAt(r,o),"road",.02);
    const joined=(r,x,y,z)=>up.some(q=>q!==r&&q.trace.some((o,i)=>{if(!i)return false;const a=q.trace[i-1],vx=o.x-a.x,vz=o.z-a.z,t=Math.max(0,Math.min(1,((x-a.x)*vx+(z-a.z)*vz)/(vx*vx+vz*vz||1)));return Math.abs(a.y+(o.y-a.y)*t-y)<1.6&&Math.hypot(x-a.x-vx*t,z-a.z-vz*t)<widthAt(q,o)-.15;}));
    const pos=[],index=[],quad=(a,b,c,d)=>{const i=pos.length/3;pos.push(...a,...b,...c,...d);index.push(i,i+1,i+2,i,i+2,i+3);};
    for(const r of up){let clear=0;const short=r.trace.at(-1).s-r.trace[0].s<12;
      for(let i=1;i<r.trace.length;i++){const a=r.trace[i-1],b=r.trace[i],wa=widthAt(r,a)+.3,wb=widthAt(r,b)+.3,P=(o,side,y)=>[o.x+o.nx*side,o.y+y,o.z+o.nz*side];
        if(a.y+b.y<.4)continue;const own=mine(a,b);
        if(own)for(const k of [-1,1]){
          const m=k*(wa+wb)/2,open=short||joined(r,(a.x+b.x)/2+(a.nx+b.nx)/2*m,(a.y+b.y)/2,(a.z+b.z)/2+(a.nz+b.nz)/2*m),top=open?0:.9;
          quad(P(a,k*wa,-1.1),P(b,k*wb,-1.1),P(b,k*wb,top),P(a,k*wa,top));if(open)continue;
          quad(P(a,k*(wa-.28),0),P(b,k*(wb-.28),0),P(b,k*(wb-.28),.9),P(a,k*(wa-.28),.9));quad(P(a,k*wa,.9),P(b,k*wb,.9),P(b,k*(wb-.28),.9),P(a,k*(wa-.28),.9));}
        if(own)quad(P(a,-wa,-1.1),P(b,-wb,-1.1),P(b,wb,-1.1),P(a,wa,-1.1));
        clear+=b.s-a.s;if(clear>24&&b.y>3.4){clear=0;stands.push([b.x,b.z,.8]);if(own)for(let j=0;j<10;j++){const p=j*Math.PI/5,q=(j+1)*Math.PI/5;quad([b.x+Math.cos(p)*.8,0,b.z+Math.sin(p)*.8],[b.x+Math.cos(q)*.8,0,b.z+Math.sin(q)*.8],[b.x+Math.cos(q)*.8,b.y-1,b.z+Math.sin(q)*.8],[b.x+Math.cos(p)*.8,b.y-1,b.z+Math.sin(p)*.8]);}}
      }}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setIndex(index);const gg=g.toNonIndexed();gg.computeVertexNormals();
    const concrete=new T.MeshStandardMaterial({color:"#b9ab94",roughness:.92,side:T.DoubleSide,alphaToCoverage:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.ZeroFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}),o=new T.Mesh(gg,concrete);
    concrete.customProgramCacheKey=()=>"hk-deck";
    concrete.onBeforeCompile=s=>{Object.assign(s.uniforms,uniforms);s.vertexShader="varying vec3 vAt;\n"+s.vertexShader.replace("#include <project_vertex>","vAt=position;\n#include <project_vertex>");
      s.fragmentShader="varying vec3 vAt;uniform vec4 hkBox;uniform float hkFade,hkIn;\n"+far(true)+"\n"+s.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>\ndiffuseColor.a=hkFar();if(diffuseColor.a<.02)discard;");};o.castShadow=o.receiveShadow=true;o.name="street-decks";
    raisedParts.add(o,mesh(raised,true));
  }
  // 0..1: how far the surface has come in; the decks rise out of it.
  // Ramps that go down below the street (sunk.js): holes in the floor.
  const holes=window.HK_STREET_SUNK?.[id]?window.buildSunkRoads(window.HK_STREET_SUNK[id],-10.2+Math.max(0,turn)/100):null;if(holes)root.add(holes);
  root.userData.show=t=>{uniforms.hkIn.value=t;if(holes)holes.visible=t>.5;raisedParts.scale.y=Math.max(t,.001);};
  root.userData.streets=streets.map(r=>({half:r.half,slabs:r.slabs,trace:r.trace.map(({x,z})=>[x,0,z])}));
  root.userData.decks=up.map(r=>({half:r.half,trace:r.trace.map(({x,y,z})=>[x,y,z])}));
  root.userData.eye=eye;root.userData.trees=D.trees.map(([x,z])=>[x/10,z/10]);
  return root;
};
