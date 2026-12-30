// The Mira Hong Kong 美麗華酒店 · 118-130 Nathan Road, Tsim Sha Tsui, as on 31 August 2022
//
// Metres; y = 0 is the pavement at the corner of Nathan Road and Kimberley Road (10.6 m above datum). +X east, +Z south.
// Outlines and tops of tower and podium: building record of the Lands Department. Bays, storeys, bands, signs and shop
// fronts were measured on photographs whose cameras were solved together: studio/landmarks/the-mira.md.
// W is the front on Nathan Road, t counted southwards from the corner; K is Kimberley Road, u counted eastwards from it.
window.buildTheMira=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="the-mira_"+name;root.add(g);return g;};
  const tower=group("tower"),podium=group("podium"),roof=group("roof"),signs=group("signs"),shops=group("shops"),hall=group("entrance"),bridge=group("bridge");
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const TOP=50.1,DECK=14,STOREY=2.79;
  const HEADS=[44.07,40.95,38.15,35.36,32.57,29.78,26.99,24.2,21.41,18.75],WIN=1.47;   // window heads, from the top
  const BAYS=[[2.6,4.76],...Array.from({length:6},(_,i)=>[7+i*7.7,12.48+i*7.7])];      // glazed bays on W

  // ---- one mesh per material: polygons are gathered here and built at the end. uv: metres along the wall and up it.
  const sheets=new Map();
  function face(parent,material,points,uv,flat=true){
    const key=parent.name+material.uuid+flat;
    if(!sheets.has(key))sheets.set(key,{parent,material,p:[],uv:[]});
    const s=sheets.get(key),[a,b]=points,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){const q=points[n];s.p.push(...q);s.uv.push(...(uv?uv[n]:[((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]]));}
  }
  function block(parent,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,...q)=>skip.includes(k)||face(parent,m,q);
    f("f",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("b",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }
  // A bar between two points, w thick, with n sides.
  const beam=(g,m,a,b,w,n=4)=>{const P=new T.Vector3(...a),d=new T.Vector3(...b).sub(P),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).setLength(w/2),y=new T.Vector3().crossVectors(d,x).setLength(w/2),
      c=Array.from({length:n},(_,i)=>P.clone().addScaledVector(x,Math.cos((i+.5)/n*6.2832)).addScaledVector(y,Math.sin((i+.5)/n*6.2832)));
    for(let i=0;i<n;i++){const p=c[i],q=c[(i+1)%n];face(g,m,[p,q,q.clone().add(d),p.clone().add(d)].map(v=>v.toArray()));}};
  // A wall from p to q, left to right as seen from outside: at(t,y,d) is t metres from the left, d metres out.
  function wall(p,q){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[-u[1],u[0]];
    const at=(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d];
    return {L,u,n,at,turn:Math.atan2(n[0],n[1]),
      pane(g,m,a,b,y0,y1,d=0,uv=(t,y)=>[t,y]){if(b-a>.001&&y1-y0>.001)face(g,m,[at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d)],[uv(a,y0),uv(b,y0),uv(b,y1),uv(a,y1)]);},
      bar(g,m,a,b,y0,y1,d0,d1,ends=true,lids=true){
        this.pane(g,m,a,b,y0,y1,d1);
        if(ends){face(g,m,[at(a,y0,d0),at(a,y0,d1),at(a,y1,d1),at(a,y1,d0)]);face(g,m,[at(b,y0,d1),at(b,y0,d0),at(b,y1,d0),at(b,y1,d1)]);}
        if(lids){face(g,m,[at(a,y1,d1),at(b,y1,d1),at(b,y1,d0),at(a,y1,d0)]);face(g,m,[at(a,y0,d0),at(b,y0,d0),at(b,y0,d1),at(a,y0,d1)]);}
      }};
  }
  // The same wall measured from its right end, as Kimberley Road is.
  const mirrored=w=>({...w,at:(u,y,d)=>w.at(w.L-u,y,d),pane:(g,m,a,b,y0,y1,d,uv)=>w.pane(g,m,w.L-b,w.L-a,y0,y1,d,uv),bar:(g,m,a,b,...r)=>w.bar(g,m,w.L-b,w.L-a,...r)});
  const C=[-31.1,-21.2],W=wall(C,[-27.6,33.5]),K=mirrored(wall([28.3,-33.6],C)),BACK=-5.24; // BACK: the north wing behind the podium front

  // ---- materials: colours read on the photographs of 2022-08-31 (hazy sun from the west-south-west) and 2023-04 (overcast)
  const clad=window.HK_PROPS.cladding({hk,across:32,roofs:26,seed:"the-mira"});
  function over(m,key,body,uv=true){
    const before=m.onBeforeCompile,k0=m.customProgramCacheKey;if(uv)m.defines={...m.defines,USE_UV:""};
    m.customProgramCacheKey=()=>k0.call(m)+"-"+key;
    m.onBeforeCompile=(q,r)=>{before.call(m,q,r);q.fragmentShader=q.fragmentShader.replace("#include <opaque_fragment>",`{${body}\n}\n#include <opaque_fragment>`);};
    return m;
  }
  const rooms=far?null:window.HK_PROPS.rooms({hk,seed:"the-mira"});
  const lived=(m,kind,look,glass)=>{if(rooms)rooms(m,kind,look);return clad.glass(m,glass);};
  const sky={sky:"#cdd6dc",up:"#8fa5b4",town:"#7d8a90"};
  const cloth=[[.80,.78,.73],[.74,.72,.68],[.86,.84,.80],[.70,.67,.62]];
  const FIN_C="#fadab6";
  const M={
    // one grey tile: lighter on Nathan Road, which faces the open park, than on Kimberley Road, a street 15 m wide (same day, 2022-08-31)
    tile:clad.tile(std("#7e7a77",.6,.05),{color:"#7e7a77",grout:"#c2bfba",size:[640,1395],joint:far?18:13,bond:0,vary:.05,gloss:.05,uv:true}),
    shade:clad.tile(std("#4a443f",.6,.05),{color:"#4a443f",grout:"#b0aca5",size:[560,1395],joint:far?17:13,bond:0,vary:.06,gloss:.04,uv:true}),
    strip:clad.tile(std("#e4e0d8",.6),{color:"#e4e0d8",grout:"#8f8c86",size:[752,1395],joint:far?16:10,bond:0,vary:.03,gloss:.08,uv:true}),
    plain:clad.tile(std("#bdbab3",.8),{color:"#bdbab3",grout:"#8f8c86",size:[1500,2790],joint:12,bond:0,vary:.04,gloss:.03,uv:true}),
    win:lived(std("#2b3338",.1,.1),"hotel",{cell:[2.3,1.6],lit:.10,mirror:.05,hang:[.55,.25,.05,.15],cloth},{...sky,roofs:12,mirror:.46,pane:[1.2,1.5],joint:0,tilt:.14,bow:.10,uv:true}),
    blind:lived(std("#8d8a82",.1,.05),"hotel",{cell:[2.3,2],lit:.12,mirror:.05,hang:[.05,.55,.05,.35],cloth},{...sky,mirror:.20,pane:[2.3,2],joint:0,tilt:.1,bow:.1,uv:true}),
    span:clad.glass(std("#8fa1ad",.12,.15),{...sky,roofs:12,mirror:.62,pane:[2.3,1.4],joint:0,tilt:.12,bow:.12,uv:true}),
    spanN:clad.glass(std("#5e7f92",.12,.15),{sky:"#8fb0c2",up:"#5f8299",town:"#3c5160",mirror:.60,pane:[2.3,1.4],joint:0,tilt:.12,bow:.12,uv:true}),
    tall:lived(std("#5d6c76",.1,.12),"office",{cell:[2.4,4],lit:.05,fill:.1,depth:5,mirror:.05,hang:[1,0,0,0]},{...sky,roofs:12,mirror:.66,pane:[2.3,2.3],joint:0,tilt:.10,bow:.12,uv:true}),
    frame:std("#1d2124",.5,.3),line:std("#c9cdce",.5,.4),slot:std("#17191b",.8),
    black:clad.metal(std("#1d1c20",.55,.1),{sky:"#3a3a40",town:"#1a191c",panel:[4,4],joint:0,matte:.75,vary:.02,uv:true}),
    ribs:clad.metal(std("#2a2a2e",.6,.1),{sky:"#48484d",town:"#1f1f22",ribs:{pitch:150,width:90,depth:60,run:"up",behind:.25},matte:.75,vary:.03,uv:true}),
    steel:clad.metal(std("#b7b4ae",.35,.6),{sky:"#d9d6cf",town:"#6b655c",finish:"brushed",panel:[4,4],joint:0,matte:.35,vary:.02,uv:true}),
    drum:over(clad.metal(std("#b3a894",.35,.5),{sky:"#d5cfc2",town:"#7a6d5c",finish:"brushed-up",panel:[1.5,1.5],joint:14,line:"#4b443b",matte:.35,vary:.05,uv:true}),"streak","float a=vUv.x/1.45;outgoingLight*=.72+.75*exp(-pow((a-1.05)/.28,2.))+.45*exp(-pow((a-2.35)/.16,2.))+.03*sin(vUv.y*9.+sin(vUv.x*5.));"),
    amber:over(std("#b5a57f",.35,0,{emissive:"#b98f4e",emissiveIntensity:.12}),"blocks",`
      vec2 q=vUv/.205,f=abs(fract(q)-.5),id=floor(q);float px=max(fwidth(q.x),fwidth(q.y)),near_=1.-smoothstep(.25,.8,px);
      float h=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5453),g=fract(sin(dot(floor(q/vec2(9.,3.)),vec2(39.34,11.13)))*24634.63);
      vec3 pale=vec3(.98,1.06,.96),warm=vec3(1.24,1.0,.70);outgoingLight*=mix(warm,pale,smoothstep(.10,.80,h*.6+g*.5))*(.86+.28*h);
      float rim=smoothstep(.30,.40,max(f.x,f.y));outgoingLight*=1.+near_*(.18*rim-.10*(1.-rim));
      outgoingLight*=1.-.78*mix(.24,smoothstep(.405-px*.5,.445+px*.5,max(f.x,f.y)),near_);`),
    fin:std(FIN_C,.75),back:std("#8a7357",.95),finLow:std("#b89a74",.8),backLow:std("#6d5943",.95),band:std("#ecdfca",.7),soffit:std("#cfcbc0",.85),cap:std("#f2e3cb",.7),
    slats:clad.metal(std("#77706a",.9),{sky:"#8c857e",town:"#655e58",ribs:{pitch:70,width:42,depth:30,run:"up",behind:.3},matte:1,vary:.10,uv:true}),
    post:std("#c5c2ba",.7),
    gframe:clad.metal(std("#8b8685",.5,.2),{sky:"#a8a4a2",town:"#6b6766",panel:[2.6,2.35],joint:10,line:"#c9c6c2",matte:.7,vary:.02,uv:true}),
    gfin:clad.metal(std("#d6cfca",.6,.1),{sky:"#e4deda",town:"#bdb6b1",ribs:{pitch:230,width:140,depth:90,run:"up",behind:.22},matte:.7,vary:.02,uv:true}),
    grille:clad.metal(std("#8d8a88",.6,.2),{sky:"#a5a2a0",town:"#666362",ribs:{pitch:190,width:130,depth:60,run:"across",behind:.3},matte:.8,vary:.03,uv:true}),
    board:std("#a9a19b",.7),stone:clad.tile(std("#5b5654",.6),{color:"#5b5654",grout:"#3d3a39",size:[900,600],joint:5,bond:0,vary:.05,gloss:.08,uv:true}),
    white:std("#f1e9de",.6),red:std("#a01f2c",.6),orange:std("#f07a1c",.5,0,{emissive:"#f07a1c",emissiveIntensity:.25}),yellow:std("#f6dc1e",.5,0,{emissive:"#f6dc1e",emissiveIntensity:.25}),
    letter:std("#f4f3f0",.45,.05,{emissive:"#ffffff",emissiveIntensity:.05}),lit:std("#ffffff",.4,0,{emissive:"#fff6e6",emissiveIntensity:.75}),grey:std("#b5b0a6",.45,.2),gold:std("#cfa763",.35,.5,{emissive:"#c08a3c",emissiveIntensity:.12}),
    sign:over(std("#efe8e0",.7,.05),"sheets",`outgoingLight*=.99+.07*sin(floor(vUv.x/2.4)*7.)+.05*sin(floor(vUv.y/1.2)*3.+vUv.x*.2);`),
    deck:std("#807c75",.95),plant:std("#c3c4c1",.8,.1),mech:std("#8d9091",.7,.2),tower:clad.metal(std("#a9a9a4",.8,.1),{sky:"#bcbcb8",town:"#7d7c78",ribs:{pitch:190,width:120,depth:50,run:"across",behind:.35},matte:.9,vary:.05,uv:true}),green:std("#4c6335",.95),wood:std("#8c7a63",.9),
    cyl:clad.glass(std("#5b6668",.1,.15),{sky:"#c3cacb",up:"#8b9698",town:"#3e4243",mirror:.34,pane:[.76,60],joint:far?34:44,line:"#cfd0cb",tilt:.1,bow:.1,uv:true}),
    glass:clad.glass(std("#3a4144",.06,.1,{transparent:true,opacity:.30,depthWrite:false}),{sky:"#9aa7ac",up:"#6d7a80",town:"#3f4648",mirror:.24,pane:[2.2,3.4],joint:0,tilt:.1,bow:.1,uv:true}),
    warm:std("#8b7551",.8,0,{emissive:"#c99a55",emissiveIntensity:.35}),dark:std("#1b1a1a",.7),sill:std("#77736d",.8)
  };
  const mods={T,hk,root,far,std,over,clad,rooms,lived,M,face,block,beam,wall,W,K,BACK,TOP,DECK,STOREY,HEADS,WIN,BAYS,tower,podium,roof,signs,shops,hall,bridge,sky};

  // ---- tower
  // One glazed bay: a black backing whose edges are the frames, with the glass standing just in front of it.
  // cols: windows of 2.23 m, the glass between two of them split by an upright.
  const bay=(w,a,b,d,foot=10.45,span=M.span)=>{
    w.pane(tower,M.frame,a,b,foot,HEADS[0]+.12,d-.30);
    const two=b-a>4,cols=two?[[a,a+2.26],[a+2.26,b-2.26],[b-2.26,b]]:[[a,b]],e=.07,dd=d-.05;
    cols.forEach(([p,q],i)=>{
      const mid=two&&i===1,cut=mid?[[p,(p+q)/2],[(p+q)/2,q]]:[[p,q]];
      HEADS.forEach((y,r)=>{const sill=y-WIN,next=r<9?HEADS[r+1]:16.6;
        if(!mid){const f=i===2?[.42,1.68]:[.55,1.81];                                   // narrow light, wide light, narrow light
          for(const [s0,s1] of far?[[0,q-p]]:[[0,f[0]],[f[0],f[1]],[f[1],q-p]])w.pane(tower,M.win,p+s0+e+(s0?0:.09),p+s1-e-(p+s1>q-.01?.09:0),sill+e,y-e-.10,dd-.19);}
        for(const [s0,s1] of cut){if(mid)w.pane(tower,span,s0+.02,s1-.02,sill+e*.5,y-e*.5,dd);w.pane(tower,span,s0+.02,s1-.02,next+.03,sill-.03,dd);}});
      if(foot<12)for(const [y0,y1] of [[15.95,16.58],[13.52,15.88],[12.62,13.46],[10.5,12.56]])w.pane(tower,y0===15.95?(i||a>14?M.span:M.slot):M.tall,p+.035,q-.035,y0,y1,dd);
      else w.pane(tower,M.tall,p+.035,q-.035,foot+.05,16.5,dd);
    });
  };
  // The tiled field over the bays with its band of wide windows, one centred on each white strip.
  const crown=(w,a,b,sets,d,tile=M.tile)=>{const y0=HEADS[0]+.12,[s0,s1]=[45,46.93];w.pane(tower,tile,a,b,s1,TOP,d);w.pane(tower,tile,a,b,y0,s0,d);let at=a;
    for(const [p,q] of sets){w.pane(tower,tile,at,p,s0,s1,d);w.pane(tower,M.frame,p,q,s0,s1,d-.16);const n=Math.max(1,Math.round((q-p)/2.3));for(let i=0;i<n;i++)w.pane(tower,M.blind,p+(q-p)*i/n+.05,p+(q-p)*(i+1)/n-.05,s0+.05,s1-.05,d-.12);at=q;}
    w.pane(tower,tile,at,b,s0,s1,d);};
  crown(W,0,W.L,[[2.58,9.3],...Array.from({length:5},(_,i)=>[10.2+i*7.68,17.03+i*7.68]),[48.6,51]],0);
  W.pane(tower,M.tile,0,2.6,10,HEADS[0]+.12);W.pane(tower,M.tile,50.98,W.L,10,HEADS[0]+.12);
  BAYS.forEach(([a,b],i)=>{bay(W,a,b,0);if(i<6)W.pane(tower,M.strip,b,BAYS[i+1][0],10,HEADS[0]+.12,.0,(t,y)=>[t-b,y]);});
  // north wing, over the podium terrace: two-window bays, single ones, white strips between them. East of u 26 from the
  // photographs; the last bays before the west block stand behind it and are repeated from the others.
  const NB=[[52.2,57.4],[44.6,49.9],[40.2,42.5],[32.5,38.1],[28.3,30.6],[20.9,26.4],[16.6,18.9]];
  crown(K,14.81,60.6,[[54.9,56.9],[50.9,52.9],[42.4,49.0],[36.2,40.9],[28.4,34.6],[18,25.4]].reverse(),BACK,M.shade);
  K.pane(tower,M.shade,57.4,60.6,DECK,HEADS[0]+.12,BACK);K.pane(tower,M.shade,14.81,16.6,DECK,HEADS[0]+.12,BACK);
  NB.forEach(([a,b],i)=>{bay(K,a,b,BACK,DECK,M.spanN);if(i<6)K.pane(tower,M.strip,NB[i+1][1],a,DECK,HEADS[0]+.12,BACK,(t,y)=>[t-(K.L-a),y]);});
  // north face of the west slab: tiles without windows, down to the band over the pavement
  K.pane(tower,M.shade,0,14.81,7,TOP);K.pane(tower,M.shade,6.4,9.8,0,7);wall(K.at(14.81,0),K.at(14.81,0,BACK));
  {const r=wall([K.at(14.81,0,BACK)[0],K.at(14.81,0,BACK)[2]],[K.at(14.81,0)[0],K.at(14.81,0)[2]]);r.pane(tower,M.shade,0,r.L,DECK,TOP);}
  // the other sides: south ends, east side and the court open to the south. Seen from the air only: plain walls with one
  // window to a room are inferred.
  const loop=[[10.5,-298.4],[6.1,-297.3],[3.9,-296.7],[-4.6,-294.5]].map(([x,z])=>[x-23,z+328]),yard=[[52.3,-356.5],[53.6,-350.2],[51.6,-349.7],[53.6,-339.9],[48.2,-338.8],[53.6,-312.1],[37.5,-308.8],[32.1,-335.4],[8.4,-330.5],[9.5,-312.9],[10.5,-298.4]].map(([x,z])=>[x-23,z+328]);
  const blank=(p,q,windows)=>{const w=wall(q,p);w.pane(tower,windows?M.plain:M.tile,0,w.L,DECK,TOP);if(!windows)return;const n=Math.floor(w.L/3.85);for(let i=0;i<n;i++){const t=(w.L-n*3.85)/2+i*3.85+.8;for(const y of [46.5,...HEADS])w.pane(tower,M.win,t,t+2.2,y-WIN,y,.03);}};
  loop.slice(1).forEach((q,i)=>blank(loop[i],q,false));yard.slice(1).forEach((q,i)=>blank(yard[i],q,Math.hypot(q[0]-yard[i][0],q[1]-yard[i][1])>8));
  // the glazed stair drum on the north face with a steel ring at each half storey, and the steel drum under it
  const half=(m,g,u,r,y0,y1,d,n=far?7:18,lid)=>{for(let i=0;i<n;i++){const p=k=>{const a=Math.PI*k/n;return [u+r*Math.cos(a),r*Math.sin(a)+d,a*r];},[u0,d0,s0]=p(i+1),[u1,d1,s1]=p(i),q=[K.at(u1,y0,d1),K.at(u0,y0,d0),K.at(u0,y1,d0),K.at(u1,y1,d1)];face(g,m,q,[[s1,y0],[s0,y0],[s0,y1],[s1,y1]]);
      if(lid)for(const y of [y0,y1]){const t=[K.at(u,y,d),K.at(u1,y,d1),K.at(u0,y,d0)];face(g,lid,y===y1?t:t.reverse());}}};
  half(M.cyl,tower,8.3,1.22,7.5,45.4,-.25);half(M.drum,podium,8.3,1.45,3.4,7.5,-.15,far?7:18,M.steel);half(M.shade,tower,8.3,1.3,45.4,45.6,-.25,far?7:18,M.shade);
  const RINGS=[9.25,10.95,12.5];for(let y=13.95;y<45;y+=STOREY/2)RINGS.push(y);
  for(const y of RINGS)half(M.steel,tower,8.3,1.32,y-.05,y+.06,-.25,far?5:18,M.steel);

  // ---- podium: cornice round the corner, three steel ribs under a black moulding
  const both=(m,y0,y1,d0,d1,uEnd=6.5)=>{const a=K.at(uEnd,0,d1),c=(d)=>{const x=C[0]+W.n[0]*d+K.n[0]*d,z=C[1]+W.n[1]*d+K.n[1]*d;return [x,z];},b=c(d1),e=W.at(W.L,0,d1),run=(p,q)=>{const w=wall(p,q);w.bar(podium,m,0,w.L,y0,y1,d0-d1,0,true,true);};run([a[0],a[2]],b);run(b,[e[0],e[2]]);};
  both(M.black,10.05,10.45,-.1,.62);both(M.black,9.25,10.05,-.1,.42);for(const y of [9.42,9.64,9.86])both(M.steel,y-.075,y+.075,.3,.56);
  // Coach, on the corner: black piers and two rows of glass blocks, on both fronts
  const D=.45,corner=wall([K.at(5.95,0,D)[0],K.at(5.95,0,D)[2]],[C[0]+W.n[0]*D+K.n[0]*D,C[1]+W.n[1]*D+K.n[1]*D]),front=wall([C[0]+W.n[0]*D+K.n[0]*D,C[1]+W.n[1]*D+K.n[1]*D],[W.at(W.L,0,D)[0],W.at(W.L,0,D)[2]]); // t on front = u + D
  const V=t=>t+D;
  front.pane(podium,M.black,0,V(14.05),2.85,9.25);corner.pane(podium,M.black,0,corner.L,0,9.25);
  for(const [y0,y1] of [[7.4,9.12],[3.3,5.72]]){for(const [a,b] of [[-.02,.93],[1.42,3.6],[4.05,8.85],[9.35,11.75],[12.1,13.55]])front.pane(podium,M.amber,V(a),V(b),y0,y1,.03);corner.pane(podium,M.amber,corner.L-1.2,corner.L-.28,y0,y1,.03);}
  for(const t of [1.18,3.83,9.1,11.93,13.8])front.bar(podium,M.black,V(t)-.17,V(t)+.17,2.85,9.25,0,.16,true,false);
  front.bar(podium,M.black,-.1,V(14.05),2.95,3.18,-.1,.42);corner.bar(podium,M.black,.55,corner.L+.4,2.95,3.18,-.1,.42);
  // Descente and G2000 between black ribbed pilasters
  for(const [a,b] of [[14.05,14.95],[24.75,25.8],[39.75,40.75]]){front.pane(podium,M.ribs,V(a),V(b),1.35,9.25,-.05);front.pane(podium,M.stone,V(a),V(b),0,1.35,-.02);}
  front.bar(podium,M.ribs,V(14.95),V(24.75),2.85,9.25,-.3,.12);
  {const [a,b]=[V(25.8),V(39.75)],i0=a+1,i1=b-1.05,y=[2.85,3.75,9.0,9.25];                                  // a grey frame splayed in towards the fins
    for(const q of [[[a,y[0],.18],[b,y[0],.18],[i1,y[1],-.12],[i0,y[1],-.12]],[[a,y[0],.18],[i0,y[1],-.12],[i0,y[2],-.12],[a,y[3],.18]],[[i1,y[1],-.12],[b,y[0],.18],[b,y[3],.18],[i1,y[2],-.12]],[[i0,y[2],-.12],[i1,y[2],-.12],[b,y[3],.18],[a,y[3],.18]]])face(podium,M.gframe,q.map(p=>front.at(...p)));
    face(podium,M.gframe,[front.at(a,y[0],-.4),front.at(b,y[0],-.4),front.at(b,y[0],.18),front.at(a,y[0],.18)]);
    front.pane(podium,M.gfin,i0,i1,y[1],y[2],-.12);front.bar(podium,M.gframe,V(29.85),V(35.6),5.75,7.0,-.1,.10);}
  // south end: grey louvres, a dark canopy, the white shaped board of miraplace 2
  front.pane(podium,M.grille,V(40.75),W.L+D,6.6,9.25,-.25);front.pane(podium,M.board,V(40.75),W.L+D,2.4,6.6,-.35);front.bar(podium,M.plant,V(47.8),V(48.9),6.5,9.25,-.3,0);
  front.bar(podium,M.black,V(40.75),W.L+D,6.25,6.5,-.3,1.7);
  {const s=[[40.95,2.6],[53.6,2.6],[53.6,3.35],[50.2,3.42],[49.1,3.65],[48.2,4.15],[47.3,4.75],[46.5,5.0],[45.6,5.08],[40.95,5.08]].map(([t,y])=>[V(t),y]),f=[[0,1,2,3],[0,3,4,5],[0,5,6,7],[0,7,8,9]];
    for(const q of f)face(podium,M.white,q.map(i=>front.at(...s[i],.32)));s.forEach((p,i)=>{const q=s[(i+1)%s.length];face(podium,M.white,[front.at(...p,-.35),front.at(...q,-.35),front.at(...q,.32),front.at(...p,.32)]);});
    front.bar(podium,M.lit,V(41.3),V(53.3),2.86,2.95,.3,.34);}

  // ---- Kimberley Road: cream fins that sway in and out, a deep white band between the two fields
  // how far a fin stands out at u and height y: ridges climb and fall along the front (2020-03, 2022-08)
  const sway=(u,y,low)=>{const s=low?(u>30?.14+.75*Math.max(0,Math.min(1,(35.5-u)/3))+.4*Math.max(0,Math.min(1,(u-52)/5)):u<16?.75:1):1,ph=y*3.02+2.1*Math.sin(u*1.142+.9)+.8*Math.sin(u*.41+2);return .40+s*(.25*Math.sin(ph)+.05*Math.sin(ph*.5+u*.7));};
  const UE=59.6,FIN=[[14.98,UE,7.2,14.4,false],[9.95,23.3,3.62,5.95,true],[31.5,UE,3.62,5.95,true]];
  K.pane(podium,M.back,14.81,K.L,7.2,14.67,-.02);K.pane(podium,M.backLow,9.8,23.5,3.5,5.95,-.02);K.pane(podium,M.backLow,31.4,K.L,3.5,5.95,-.02);
  K.pane(podium,M.shade,UE,K.L,0,14.67,.02);
  const finFar=c=>over(std(c,.75),"fins",`float px=fwidth(vUv.x)/.23,f=abs(fract(vUv.x/.23)-.5);outgoingLight*=mix(.80,1.12-.95*smoothstep(.10,.34,f),1.-smoothstep(.35,1.1,px));`);
  if(far)for(const [a,b,y0,y1,low] of FIN){M.finFar??=finFar(FIN_C);M.finFarLow??=finFar("#b89a74");                                              // from afar one swaying sheet, its fins drawn as lines
    const nu=Math.round((b-a)/.55),ny=low?5:15;for(let i=0;i<nu;i++)for(let j=0;j<ny;j++){const q=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([p,r])=>[a+(b-a)*p/nu,y0+(y1-y0)*r/ny]).reverse();face(podium,low?M.finFarLow:M.finFar,q.map(([u,y])=>K.at(u,y,sway(u,y,low))),q);}}
  K.bar(podium,M.cap,14.81,UE+.1,14.4,14.67,-.2,.66);K.bar(podium,M.cap,14.81,14.97,7.2,14.4,-.1,.42);
  K.bar(podium,M.band,9.63,UE+.1,5.95,7.2,-.1,1.86);K.bar(podium,M.band,9.63,9.9,3.5,5.95,-.1,.75);
  // the terrace on the podium: timber screens between white posts
  K.bar(podium,M.slats,14.9,UE,14.67,16.05,-.05,.05);for(let u=15;u<UE;u+=1.63)K.bar(podium,M.post,u-.06,u+.06,14.67,16.2,-.05,.16);
  // thin white canopies over the pavement on both sides of the entrance
  K.bar(podium,M.white,6.5,23.4,3.36,3.6,-1.2,.95);K.bar(podium,M.white,31.4,UE,3.36,3.6,-1.2,.95);
  // the entrance: a tall dark recess; plates cut in waves hang over it, one behind the other
  {const [a,b]=[23.6,31.5],inner=wall([K.at(b,0,-2.9)[0],K.at(b,0,-2.9)[2]],[K.at(a,0,-2.9)[0],K.at(a,0,-2.9)[2]]);mods.inner=inner;
    for(const [u,s] of [[a,1],[b,-1]]){const p=K.at(u,0,-2.9),q=K.at(u,0,.2),w=s>0?wall([p[0],p[2]],[q[0],q[2]]):wall([q[0],q[2]],[p[0],p[2]]);w.pane(hall,far?M.back:M.gframe,s>0?0:1.15,s>0?w.L-1.15:w.L,0,3.4);w.pane(hall,M.back,0,w.L,3.4,6);}
    // Contour of a plate, from the foot of the left jamb over the wavy head to the foot of the right one; out: the same point on its outer edge.
    const plates=far?3:10;for(let k=0;k<plates;k++){const f=k/(plates-1),d=.62-f*2.3,R=.85,jl=.02,jr=.16+.75*f,foot=3.4,top=5.80-.20*f,n=far?5:12,rim=[];
      const bend=(y,q)=>q*(.10+.06*f)*Math.sin((y-foot)*2.9+f*1.7);
      for(let i=0;i<=n;i++){const y=foot+(top-R-foot)*i/n;rim.push([b-jl,y,b+.02,y]);}
      for(let i=1;i<=n;i++){const q=i/n*Math.PI/2;rim.push([b-jl-R+R*Math.cos(q),top-R+R*Math.sin(q),b+.02,Math.min(5.96,top-R+R*Math.sin(q)+.4*i/n)]);}
      const L0=b-jl-R,L1=a+jr+R,m=far?10:44;for(let i=1;i<m;i++){const s=i/m,u=L0+(L1-L0)*s,ease=Math.min(1,Math.min(s,1-s)*7);rim.push([u,top-ease*((.13+.05*f)*Math.sin(s*15.2+f*1.0-.6)+(.12+.62*f)*Math.exp(-Math.pow((s-.56)/.16,2))),u,5.96]);}
      for(let i=n;i>=0;i--){const q=i/n*Math.PI/2;rim.push([a+jr+R-R*Math.cos(q),top-R+R*Math.sin(q),a-.02,Math.min(5.96,top-R+R*Math.sin(q)+.4*i/n)]);}
      for(let i=n-1;i>=0;i--){const y=foot+(top-R-foot)*i/n;rim.push([a+jr+bend(y,1),y,a-.02,y]);}
      for(let i=0;i<rim.length-1;i++){const [u0,y0,U0,Y0]=rim[i],[u1,y1,U1,Y1]=rim[i+1];face(hall,M.fin,[K.at(u0,y0,d),K.at(u1,y1,d),K.at(U1,Y1,d),K.at(U0,Y0,d)]);face(hall,M.fin,[K.at(u0,y0,d-.05),K.at(u1,y1,d-.05),K.at(u1,y1,d),K.at(u0,y0,d)]);}
    }
    if(far)K.pane(hall,M.dark,a,b,0,5.95,-3.1);else for(const [p,q] of [[a-.15,24.0],[31.1,b+.15]])K.pane(hall,M.steel,p,q,0,5.95,-2.93);
    K.pane(hall,M.glass,24.05,31.1,3.6,5.95,-2.9);K.pane(hall,M.glass,24.05,31.1,.05,3.42,-2.9);
    K.bar(hall,M.steel,30.9,31.15,0,5.95,-3,-2.75);K.bar(hall,M.steel,23.95,24.15,0,5.95,-3,-2.75);K.bar(hall,M.steel,24,31.1,3.4,3.55,-3,-2.3);
    face(hall,M.stone,[K.at(b,.02,-.95),K.at(a,.02,-.95),K.at(a,.02,-2.9),K.at(b,.02,-2.9)]);}
  // a dark lining behind the fronts, so that no joint between them shows the street beyond
  if(!far){W.pane(shops,M.dark,.3,W.L,2.6,10.4,-.42);W.pane(shops,M.dark,.3,W.L,0,3,-9);K.pane(shops,M.dark,.3,23.62,3.3,9.4,-.45);K.pane(shops,M.dark,31.5,K.L,3.3,14,-.45);K.pane(shops,M.dark,8,23.62,0,3.4,-7);K.pane(shops,M.dark,32,K.L,0,3.4,-8);K.pane(shops,M.shade,5.9,6.6,0,7.2,-.6);}
  // the closed parts of the ground floor
  if(far){K.pane(shops,M.black,31.5,UE,0,3.36,-.95);K.pane(shops,M.stone,6.5,23.6,0,3.36,-.95);}
  // sides towards The ONE and Champagne Court: both stand against their neighbours, no photograph
  {const P=[[51.3,-361.6],[51.9,-358.4],[52.3,-356.5],[53.6,-350.2],[51.6,-349.7],[59,-313.5],[59.5,-311.3],[46.2,-307.8],[45.8,-307.7],[34.6,-304.8],[13.7,-299.3],[6.1,-297.3],[3.9,-296.7],[-4.6,-294.5]].map(([x,z])=>[x-23,z+328]);
    P.slice(1).forEach((q,i)=>{const w=wall(q,P[i]);w.pane(podium,M.plain,0,w.L,0,DECK+.6);});
    const flat=(g,m,pts,y)=>{const v=pts.map(p=>new T.Vector2(p[0],-p[1]));for(const t of T.ShapeUtils.triangulateShape(v,[])){let q=t.map(i=>[pts[i][0],y,pts[i][1]]);const c=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);if(c>0)q=[q[0],q[2],q[1]];face(g,m,q,q.map(p=>[p[0],p[2]]));}};
    if(!far)flat(shops,M.sill,[...P,C],.022);
    flat(roof,M.deck,[...P,C],DECK);flat(roof,M.deck,[...loop,C,K.at(14.81,0),K.at(14.81,0,BACK)].map(p=>p.length===3?[p[0],p[2]]:p).concat(yard.slice(0,-1)),TOP-.55);}

  // Alone in the viewer the building stands on a strip of pavement that fades out; on the map the streets are the district's.
  if(!detail&&window.HK_PROPS.roadside){const g=group("ground");g.name="studio_only_road_extension";const r=window.HK_PROPS.roadside({hk,group:g,seed:"the-mira"});
    r.fade([[28.3,-33.6],[29.3,-28.5],[30.6,-22.2],[28.6,-21.7],[36,14.5],[36.5,16.7],[11.6,23.2],[-9.3,28.7],[-27.6,33.5],C].map(([x,z])=>[2+(x-2)*.982,-6+(z+6)*.982]),{surface:"bricks",from:[.21,.205,.20],to:[.29,.28,.27],size:[.2,.1],width:7,out:4,closed:true,side:-1,y:0});r.finish("pavement");}

  // ---- signs. The hotel's own thin round letters, stroke by stroke (2020-07, 2022-08). Unit: the height of a small letter.
  const arc=(x,y,r,a,b,n=12)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [x+r*Math.cos(t),y+r*Math.sin(t)];});
  const GLYPH={t:[.72,[[.2,0],[.2,1.5]],[[0,.93],[.72,.93]]],h:[.68,[[0,0],[0,1.5]],[...arc(.31,.62,.31,180,0),[.62,0]]],e:[1.06,[[1.1,.42],[.02,.42]],[...arc(.5,.5,.5,8,318,22)]],m:[1.18,[[0,0],[0,.66],...arc(.29,.69,.29,180,0),[.58,0]],[...arc(.87,.69,.29,180,0),[1.16,0]]],i:[.05,[[0,0],[0,.98]]],r:[.34,[[0,0],[0,.6],...arc(.36,.62,.36,180,92,8)]],a:[1.02,arc(.5,.5,.5,0,360,24),[[1,0],[1,1]]],
    p:[1.02,arc(.5,.5,.5,0,360,24),[[0,1],[0,-.45]]],l:[.05,[[0,0],[0,1.5]]],c:[.86,arc(.5,.5,.5,45,315,18)],"2":[.8,[...arc(.38,1.1,.36,165,-35,12),[0,.02],[.8,.02]]],G:[1.36,[...arc(.7,.7,.68,45,360,22),[.75,.7]]],O:[1.4,arc(.7,.7,.7,0,360,28)],"0":[1.4,arc(.7,.7,.7,0,360,28)]," ":[.35]};
  const word=(g,m,w,text,t0,t1,y,d,deep=.08,thick=.15,gap=.27)=>{let at=0;const set=[];for(const ch of text){const [wide,...s]=GLYPH[ch];for(const line of s)set.push(line.map(([x,v])=>[x+at,v]));at+=wide+gap;}
    const k=(t1-t0)/(at-gap),r=thick*k/2,step=far?3:1;
    for(let line of set){if(step>1&&line.length>6)line=line.filter((_,i)=>i%step===0||i===line.length-1);const n=line.length,off=line.map((p,i)=>{const a=line[Math.max(0,i-1)],b=line[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l*r,(b[0]-a[0])/l*r];}),at_=(i,s,q)=>w.at(t0+line[i][0]*k+off[i][0]*s,y+line[i][1]*k+off[i][1]*s,q);
      for(let i=0;i<n-1;i++){face(g,m,[at_(i,-1,d+deep),at_(i+1,-1,d+deep),at_(i+1,1,d+deep),at_(i,1,d+deep)]);if(!far)for(const s of [1,-1]){const q=[at_(i,s,d+deep),at_(i+1,s,d+deep),at_(i+1,s,d),at_(i,s,d)];face(g,m,s<0?q.reverse():q);}}}
    return k;};
  const KR=wall([28.3,-33.6],C),ku=u=>KR.L-u;                                              // Kimberley Road left to right, for lettering
  const poster=(g,w,t0,t1,y0,y1,d,W_,H_,paint,more={})=>{const pic=hk.canvas(W_,H_,paint),m=new T.Mesh(new T.PlaneGeometry(t1-t0,y1-y0),std("#fff",.6,0,{map:pic,...more}));if(more.emissive)m.material.emissiveMap=pic;m.position.set(...w.at((t0+t1)/2,(y0+y1)/2,d));m.rotation.y=w.turn;m.name="the-mira_sign";m.userData.sign=true;m.renderOrder=3;g.add(m);return m;};
  const clearText={transparent:true,depthWrite:false,alphaTest:.05},sans='"Helvetica Neue",Arial,Helvetica,sans-serif',serif='"Bodoni 72","Didot","Times New Roman",serif';
  const line=(g,w,text,t0,t1,y0,y1,d,color,font=sans,weight=700,glow=0)=>poster(g,w,t0,t1,y0,y1,d,Math.min(1024,Math.round(128*(t1-t0)/(y1-y0))),128,(c,x,h)=>{c.font=`${weight} 120px ${font}`;const m=c.measureText(text);c.fillStyle=color;c.setTransform((x-8)/m.width,0,0,(h-8)/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent),4,h-4-m.actualBoundingBoxDescent*(h-8)/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent));c.fillText(text,0,0);},{...clearText,...(glow?{emissive:"#ffffff",emissiveIntensity:glow}:{})});
  Object.assign(mods,{group,GLYPH,front,corner,V,D,KR,ku,word,poster,line,clearText,sans,serif,half,sway,FIN,UE,arc});
  // roof board on struts over the Nathan Road parapet (light grey by 2023-04)
  const RB=[17.5,48.2,50.95,55.9];W.bar(signs,M.sign,...RB,-1.5,-1.2);
  word(signs,M.letter,W,"the mira",24.95,40.6,52.45,-1.2,.22,.17);line(signs,W,"HONG KONG",29.6,36,51.3,52.05,-1.16,"#f4f3f0");
  for(let t=RB[0]+1;t<RB[1];t+=far?7:3.6){beam(signs,M.mech,W.at(t,TOP-.6,-1.6),W.at(t,RB[3],-1.6),.16);beam(signs,M.mech,W.at(t,TOP-.6,-5),W.at(t,RB[3]-.8,-1.6),.13);}
  word(signs,M.letter,KR,"the mira",ku(12.6),ku(2.2),46.9,0,.18,.17);line(signs,KR,"HONG KONG",ku(9.6),ku(5.2),46.0,46.5,.10,"#f4f3f0");
  word(signs,M.grey,KR,"the mira",ku(29.0),ku(25.05),6.45,1.86,.06,.13);line(signs,KR,"HONG KONG",ku(27.9),ku(26.2),6.14,6.28,1.89,"#a39e94");
  word(signs,M.lit,KR,"the mira",ku(29.35),ku(25.0),3.58,-2.5,.10,.12);
  word(signs,M.lit,KR,"miraplace2",ku(38.9),ku(36.5),2.86,-.88,.05,.12);
  word(signs,M.slot,front,"mira",V(41.6),V(43.8),3.62,.32,.10,.11);word(signs,M.red,front,"place",V(44.1),V(46.75),3.62,.32,.10,.11);word(signs,M.slot,front,"2",V(47.05),V(47.6),3.62,.32,.10,.16);
  word(signs,M.letter,front,"G2000",V(30.1),V(35.35),5.95,.10,.14,.17,.02);
  line(signs,front,"DESCENTE",V(18.9),V(20.95),6.72,7.06,.14,"#f0e2b4",sans,800,.35);
  line(signs,front,"COACH",V(5.15),V(8.0),6.2,6.75,.03,"#e6c391",serif);line(signs,front,"NEW YORK",V(5.85),V(7.3),5.82,6.0,.03,"#e8e4dc");
  line(signs,corner,"COACH",corner.L-D-4.35,corner.L-D-1.5,6.05,6.65,.03,"#e6c391",serif);line(signs,corner,"NEW YORK",corner.L-D-3.6,corner.L-D-2.3,5.65,5.85,.03,"#e8e4dc");

  // ---- roof: positions from the satellite picture, heights guessed except the lift house (2010-07)
  {const p=K.at(9.7,0,-1.2),q=K.at(4.8,0,-1.2),n=wall([p[0],p[2]],[q[0],q[2]]);n.bar(roof,M.plant,0,n.L,TOP-.5,53.5,-6,0);n.bar(roof,M.mech,.5,1.6,51.8,53,-.1,.06);}
  const parapet=(w,a,b,d=0)=>w.bar(roof,M.tile,a,b,TOP-.6,TOP,d-.25,d,false);parapet(W,0,W.L);parapet(K,0,14.81);parapet(K,14.81,60.6,BACK);
  for(let i=0;i<4;i++){const c=[-18.6+i*.38,-1+i*7.1];block(roof,M.tower,c[0]-2.3,c[0]+2.3,TOP+.5,TOP+2.5,c[1]-2.5,c[1]+2.5);block(roof,M.plant,c[0]-2.3,c[0]+2.3,TOP+2.5,TOP+3.1,c[1]-2.5,c[1]+2.5);if(!far)for(const x of [-2.1,2.1])for(const z of [-2.3,2.3])block(roof,M.mech,c[0]+x-.1,c[0]+x+.1,TOP-.55,TOP+.5,c[1]+z-.1,c[1]+z+.1);half2(c);}
  function half2([x,z]){const n=far?8:20;for(let i=0;i<n;i++){const p=(k,y,r=1.75)=>[x+r*Math.cos(k/n*6.2832),y,z+r*Math.sin(k/n*6.2832)];face(roof,M.mech,[p(i+1,TOP+3.1),p(i,TOP+3.1),p(i,TOP+3.75),p(i+1,TOP+3.75)].reverse());face(roof,M.slot,[[x,TOP+3.5,z],p(i+1,TOP+3.5),p(i,TOP+3.5)]);}}
  for(const [a,b,d] of [[17,52,-7.5],[17,52,-13],[20,20.6,0],[36,36.6,0],[50,50.6,0]])if(d)K.bar(roof,M.plant,a,b,TOP+1.4,TOP+1.8,d-.4,d);else K.bar(roof,M.plant,a,b,TOP+1.4,TOP+1.8,-13,-7.5);
  // ---- the bridge to Mira Place 1: only its end at this building
  K.bar(bridge,M.white,36.3,40.9,9.75,11.7,.1,2.4);K.bar(bridge,M.white,36.3,40.9,13.2,15.2,.1,2.4);for(const u of [36.4,40.8])K.bar(bridge,M.tall,u-.05,u+.05,11.7,13.2,.1,2.35);K.pane(bridge,M.dark,36.45,40.75,11.7,13.2,1.2);

  if(!far){for(const d of [.55,1.1,1.65,2.2])K.bar(bridge,M.slot,36.3,40.9,9.735,9.75,d-.012,d+.012);for(let u=37.2;u<40.8;u+=.9)K.bar(bridge,M.slot,u-.012,u+.012,9.735,9.75,.1,2.4);} // white panels under the bridge
  if(far){                                                                              // street level from afar; the near model builds the shops
    front.pane(shops,M.warm,V(-.3),V(14.05),.1,2.95,-.5);front.pane(shops,M.warm,V(14.95),V(39.75),.1,2.85,-.5);front.pane(shops,M.stone,V(40.75),W.L+D,0,2.6,-.3);
    front.pane(shops,M.orange,V(43.7),V(47.25),0,2.55,-.2);front.pane(shops,M.yellow,V(48.2),V(51.4),0,2.55,-.2);front.pane(shops,M.dark,V(44.1),V(46.9),0,2.3,-.17);front.pane(shops,M.dark,V(48.5),V(51.1),0,2.3,-.17);
    K.pane(shops,M.red,17.1,23.4,0,3.2,-.9);K.pane(shops,M.warm,34.4,43,.4,2.6,-.9);
  }else window.TheMiraClose?.(mods);

  for(const {parent,material,p,uv} of sheets.values()){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=!material.transparent;m.receiveShadow=true;if(material.transparent)m.renderOrder=2;parent.add(m);
  }
  root.userData.detailViews={
    corner:{target:[-20,25.5,-14],theta:3.85,phi:1.60,distance:76,fieldOfView:50},
    nathan:{target:[-30,6.2,7],theta:4.62,phi:1.57,distance:22,fieldOfView:52},
    kimberley:{target:[-1,7.4,-27],theta:3.42,phi:1.57,distance:24,fieldOfView:52},
    entrance:{target:[-3.4,3.1,-26],theta:3.3,phi:1.56,distance:12.5,fieldOfView:46},
    roof:{target:[-8,50,-2],theta:4.1,phi:.80,span:52,frameWidth:80},
    night:{target:[-12,8.5,-20],theta:3.62,phi:1.58,distance:42,fieldOfView:44,exposure:1.05,lightScale:[.16,.12,.18]}
  };
  if(!far)root.userData.beforeFinish?.();delete root.userData.beforeFinish;
  hk.finish();
  return root;
};
