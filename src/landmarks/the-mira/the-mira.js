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
  const FIN_C="#ffdab2";
  // The side of a fin: uv.x is the depth from the wall. Daylight reaches the outer edge, the gap behind stays dark, so the waves show.
  const comb=(c,key,deep)=>over(std(c,.75),"comb-"+key,`outgoingLight*=mix(${deep.toFixed(2)},1.36,smoothstep(.12,.54,vUv.x));`);
  const M={
    // one grey tile: lighter on Nathan Road, which faces the open park, than on Kimberley Road, a street 15 m wide (same day, 2022-08-31)
    tile:clad.tile(std("#837e7a",.6,.05),{color:"#837e7a",grout:"#a39f9a",size:[660,1395],joint:far?18:13,bond:0,vary:.05,gloss:.08,uv:true}),
    shade:clad.tile(std("#5f5148",.55,.05),{color:"#5f5148",grout:"#867b70",size:[560,1395],joint:far?17:12,bond:0,vary:.05,gloss:.05,uv:true}),
    strip:clad.tile(std("#eeeae2",.5),{color:"#eeeae2",grout:"#77746f",size:[752,1395],joint:far?22:14,bond:0,vary:.035,gloss:.10,uv:true}),
    plain:clad.tile(std("#bdbab3",.8),{color:"#bdbab3",grout:"#8f8c86",size:[1500,2790],joint:12,bond:0,vary:.04,gloss:.03,uv:true}),
    win:lived(std("#1d2429",.1,.1),"hotel",{cell:[2.3,1.6],lit:.07,mirror:.05,hang:[.76,.14,.03,.07],cloth},{...sky,roofs:12,mirror:.27,pane:[1.2,1.5],joint:0,tilt:.14,bow:.10,uv:true}),
    blind:lived(std("#a7a39a",.2,.05),"hotel",{cell:[7,2.2],lit:.12,mirror:.05,hang:[.02,.68,.0,.30],cloth},{...sky,mirror:.14,pane:[7.1,2.2],joint:0,tilt:.1,bow:.1,uv:true}),
    span:clad.glass(std("#8fa1ad",.30,.1),{...sky,roofs:12,mirror:.62,pane:[2.3,1.4],joint:0,tilt:.12,bow:.12,uv:true}),
    spanN:clad.glass(std("#3a4a57",.34,.1),{sky:"#7f97a6",up:"#4b6273",town:"#25303a",roofs:26,mirror:.56,pane:[2.3,1.4],joint:0,tilt:.12,bow:.12,uv:true}),
    tall:lived(std("#5d6c76",.1,.12),"office",{cell:[2.4,4],lit:.05,fill:.1,depth:5,mirror:.05,hang:[1,0,0,0]},{...sky,roofs:12,mirror:.66,pane:[2.3,2.3],joint:0,tilt:.10,bow:.12,uv:true}),
    frame:std("#1d2124",.5,.3),rib:clad.metal(std("#8b8c8b",.3,.7),{sky:"#c9c8c4",town:"#4c4b49",finish:"polished",panel:[4,4],joint:0,matte:.3,vary:.02,uv:true}),line:std("#c9cdce",.5,.4),slot:std("#17191b",.8),
    black:clad.metal(std("#1d1c20",.55,.1),{sky:"#3a3a40",town:"#1a191c",panel:[4,4],joint:0,matte:.75,vary:.02,uv:true}),
    ribs:clad.metal(std("#66636a",.6,.1),{sky:"#98959c",town:"#454348",ribs:{pitch:150,width:84,depth:60,run:"up",behind:.30},matte:.8,vary:.05,uv:true}),pilaster:clad.metal(std("#3b3c45",.5,.15),{sky:"#6f7280",town:"#2a2b33",panel:[.32,1.15],joint:12,line:"#15161d",matte:.75,vary:.07,uv:true}),
    steel:clad.metal(std("#b7b4ae",.35,.6),{sky:"#d9d6cf",town:"#6b655c",finish:"brushed",panel:[4,4],joint:0,matte:.35,vary:.02,uv:true}),
    drum:over(clad.metal(std("#c4c0b8",.35,.5),{sky:"#dedcd6",town:"#8d877e",finish:"brushed-up",panel:[1.5,1.5],joint:14,line:"#4a463f",matte:.4,vary:.10,uv:true}),"sheen","float i=floor(vUv.x/1.5),a=fract(vUv.x/1.5),c=.42+.16*fract(sin(i*7.3+floor(vUv.y/1.5)*3.1)*43.7);outgoingLight*=.84+.34*exp(-pow((a-c)/.30,2.))-.10*smoothstep(7.2,3.6,vUv.y);"),
    amber:over(std("#bfa97f",.3,0,{emissive:"#d79a48",emissiveIntensity:.17}),"blocks",`
      vec2 q=vUv/.205,f=abs(fract(q)-.5),id=floor(q);float px=max(fwidth(q.x),fwidth(q.y)),near_=1.-smoothstep(.25,.8,px),m=max(f.x,f.y);
      float h=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5453),g=.5+.5*sin(vUv.x*.9+vUv.y*.7+sin(vUv.x*2.1));
      vec3 pale=vec3(1.0,1.02,.95),warm=vec3(1.24,1.0,.70);outgoingLight*=mix(warm,pale,smoothstep(.15,.85,h*.55+g*.5))*(.84+.30*h);
      outgoingLight*=1.+near_*(.30*(1.-smoothstep(.0,.30,length(f)))-.30*smoothstep(.28,.40,m));                 // light through the middle of a block, dark towards its edge
      outgoingLight=mix(outgoingLight,vec3(.52,.49,.41)*(.55+.6*dot(outgoingLight,vec3(.33))),mix(.20,smoothstep(.43-px*.5,.46+px*.5,m),near_));`),
    fin:comb(FIN_C,"fin",.36),finMid:comb("#dfb98c","mid",.36),jamb:std("#d8b48a",.75),jambIn:std("#94754f",.85),edge:std("#fff0d6",.6),edgeLow:std("#b8a27c",.7),back:std("#8a7357",.95),finLow:comb("#c39c74","low",.38),backLow:std("#6d5943",.95),band:std("#ecdfca",.7),soffit:std("#cfcbc0",.85),under:std("#cfc9bd",.8,0,{emissive:"#cfc9bd",emissiveIntensity:.16}),tube:clad.metal(std("#b7b6b0",.4,.4),{sky:"#d9d8d2",town:"#77756f",ribs:{pitch:88,width:30,depth:40,run:"up",behind:.35},matte:.7,vary:.02,uv:true}),head:over(std("#d9bd95",.75,0,{emissive:"#ffb45c",emissiveIntensity:.20}),"wash","float g=0.;g+=exp(-pow((vUv.x-30.2)/.34,2.))+exp(-pow((vUv.x-28.1)/.55,2.))+exp(-pow((vUv.x-26.5)/.3,2.))+exp(-pow((vUv.x-25.1)/.35,2.))+exp(-pow((vUv.x-24.1)/.35,2.));outgoingLight+=emissive*(1.6*g*(.4+.6*smoothstep(4.6,5.9,vUv.y))-1.);"),headIn:over(std("#8f7450",.75,0,{emissive:"#ffb45c",emissiveIntensity:.15}),"wash-in","float g=0.;g+=exp(-pow((vUv.x-30.2)/.34,2.))+exp(-pow((vUv.x-28.1)/.55,2.))+exp(-pow((vUv.x-26.5)/.3,2.))+exp(-pow((vUv.x-25.1)/.35,2.))+exp(-pow((vUv.x-24.1)/.35,2.));outgoingLight+=emissive*(1.6*g*(.4+.6*smoothstep(4.6,5.9,vUv.y))-1.);"),cap:std("#f2e3cb",.7),
    slats:clad.metal(std("#625d59",.9),{sky:"#79736e",town:"#4d4844",ribs:{pitch:70,width:42,depth:30,run:"up",behind:.3},matte:1,vary:.10,uv:true}),
    post:std("#c5c2ba",.7),
    gframe:clad.metal(std("#8b8685",.5,.2),{sky:"#a8a4a2",town:"#6b6766",panel:[2.6,2.35],joint:10,line:"#c9c6c2",matte:.7,vary:.02,uv:true}),
    gfin:clad.metal(std("#d6cfca",.6,.1),{sky:"#e4deda",town:"#bdb6b1",ribs:{pitch:230,width:140,depth:90,run:"up",behind:.22},matte:.7,vary:.02,uv:true}),
    grille:clad.metal(std("#8d8a88",.6,.2),{sky:"#a5a2a0",town:"#666362",ribs:{pitch:190,width:130,depth:60,run:"across",behind:.3},matte:.8,vary:.03,uv:true}),
    board:clad.tile(std("#a2978e",.6),{color:"#a2978e",grout:"#6f665f",size:[1650,1100],joint:12,bond:0,vary:.04,gloss:.06,uv:true}),panel:clad.metal(std("#e3e5e3",.45,.1),{sky:"#f0f2f1",town:"#c9cbc8",panel:[1.45,1.74],joint:16,line:"#4d5052",matte:.8,vary:.03,uv:true}),vent:clad.metal(std("#4a4a4a",.7,.1),{sky:"#6d6d6d",town:"#333333",ribs:{pitch:70,width:36,depth:30,run:"across",behind:.3},matte:.9,vary:.02,uv:true}),stone:clad.tile(std("#5b5654",.6),{color:"#5b5654",grout:"#3d3a39",size:[900,600],joint:5,bond:0,vary:.05,gloss:.08,uv:true}),
    white:std("#f1e9de",.6),red:std("#a01f2c",.6),orange:std("#f07a1c",.5,0,{emissive:"#f07a1c",emissiveIntensity:.25}),yellow:std("#f6dc1e",.5,0,{emissive:"#f6dc1e",emissiveIntensity:.25}),
    letter:std("#f4f3f0",.45,.05,{emissive:"#ffffff",emissiveIntensity:.05}),lit:std("#ffffff",.4,0,{emissive:"#fff6e6",emissiveIntensity:.75}),bright:std("#dddcd8",.35,.2,{emissive:"#ffffff",emissiveIntensity:.18}),grey:std("#b5b0a6",.45,.2),gold:std("#cfa763",.35,.5,{emissive:"#c08a3c",emissiveIntensity:.12}),
    sign:clad.tile(std("#d6cec6",.7),{color:"#d6cec6",grout:"#b5ada5",size:[2560,2475],joint:14,bond:0,vary:.05,gloss:.02,uv:true}),side:std("#5d5954",.7),
    deck:std("#807c75",.95),plant:std("#c3c4c1",.8,.1),mech:std("#8d9091",.7,.2),tower:clad.metal(std("#a9a9a4",.8,.1),{sky:"#bcbcb8",town:"#7d7c78",ribs:{pitch:190,width:120,depth:50,run:"across",behind:.35},matte:.9,vary:.05,uv:true}),green:std("#4c6335",.95),wood:std("#8c7a63",.9),
    cyl:over(clad.glass(std("#1d2224",.16,.1),{sky:"#9aa3a5",up:"#4b5557",town:"#23282a",roofs:10,mirror:.30,pane:[.78,1.395],joint:0,tilt:.10,bow:.05,uv:true}),"stair",`
      float f=vUv.y/1.395,k=floor(f),h=fract(f),x=vUv.x/3.83,run=mod(k,2.)<.5?x:1.-x,px=fwidth(f);                         // landings and flights seen dimly behind the glass; their form is inferred
      float slab=smoothstep(.10+px,.10,abs(h-.5-(run-.5)*.8))*smoothstep(.08,.2,x)*smoothstep(.92,.8,x),core=smoothstep(.05,.0,abs(x-.5)-.07);
      outgoingLight+=vec3(.030,.032,.030)*slab+vec3(.014,.015,.014)*core;`),
    glass:clad.glass(std("#3a4144",.06,.1,{transparent:true,opacity:.30,depthWrite:false}),{sky:"#9aa7ac",up:"#6d7a80",town:"#3f4648",mirror:.24,pane:[2.2,3.4],joint:0,tilt:.1,bow:.1,uv:true}),
    warm:std("#8b7551",.8,0,{emissive:"#c99a55",emissiveIntensity:.35}),dark:std("#1b1a1a",.7),sill:std("#77736d",.8)
  };
  const mods={T,hk,root,far,std,over,clad,rooms,lived,M,face,block,beam,wall,W,K,BACK,TOP,DECK,STOREY,HEADS,WIN,BAYS,tower,podium,roof,signs,shops,hall,bridge,sky};

  // ---- tower
  // One glazed bay: a black backing whose edges are the frames, with the glass standing just in front of it.
  // cols: windows of 2.23 m, the glass between two of them split by an upright.
  const bay=(w,a,b,d,foot=10.45,span=M.span)=>{
    w.pane(tower,M.frame,a,b,foot,HEADS[0]+.12,d-.24);
    const two=b-a>4,cols=two?[[a,a+2.26],[a+2.26,b-2.26],[b-2.26,b]]:[[a,b]],dd=d-.10;
    cols.forEach(([p,q],i)=>{const mid=two&&i===1;
      HEADS.forEach((y,r)=>{const sill=y-WIN,next=r<9?HEADS[r+1]:16.12;
        if(!mid){const f=[.45,q-p-.54],e=.045,x0=w===K?K.L-q:p,room=(t,v)=>[t-x0+.02+2.3*Math.round(p*3),v-sill+.05+1.6*r]; // narrow light, wide light, narrow opening light; one room to a window
          w.pane(tower,M.frame,p,q,sill-.04,y,d-.06);                                                    // the black frame stands before the glass round it, closed on all four sides, deepest at the head
          for(const [s0,s1] of far?[[.04,q-p-.04]]:[[.05,f[0]],[f[0],f[1]],[f[1],q-p-.05]])w.pane(tower,M.win,p+s0+e,p+s1-e,sill+.05,y-.14,d-.025,room);}
        else w.pane(tower,span,p+.04,q-.04,sill+.03,y-.03,dd);
        w.pane(tower,span,p+(mid?.04:.025),q-(mid?.04:.025),next+.03,sill-.04,dd);});
      if(foot<12)for(const [y0,y1] of [[13.56,16.06],[12.62,13.5],[10.5,12.56]]){const slit=y1>16&&a<14&&i===0;w.pane(tower,M.tall,p+.03,q-.03,y0,slit?15.72:y1,dd);if(slit)w.pane(tower,M.vent,p+.03,q-.03,15.76,y1,dd);} // the two northern bays have a thin louvre under the lowest window (2022-08-31)
      else w.pane(tower,M.tall,p+.03,q-.03,foot+.05,16.06,dd);
    });
  };
  // The tiled field over the bays with its band of wide windows, one centred on each white strip.
  const crown=(w,a,b,sets,d,tile=M.tile)=>{const y0=HEADS[0]+.12,[s0,s1]=[45,46.93];w.pane(tower,tile,a,b,s1,TOP,d);w.pane(tower,tile,a,b,y0,s0,d);let at=a;
    for(const [p,q] of sets){w.pane(tower,tile,at,p,s0,s1,d);w.pane(tower,M.frame,p,q,s0,s1,d-.20);w.pane(tower,M.blind,p+.05,q-.05,s0+.05,s1-.05,d-.15);const n=Math.max(1,Math.round((q-p)/2.3));for(let i=1;i<n;i++)w.pane(tower,M.frame,p+(q-p)*i/n-.022,p+(q-p)*i/n+.022,s0+.05,s1-.05,d-.11);at=q;}
    w.pane(tower,tile,at,b,s0,s1,d);};
  crown(W,0,W.L,[[2.58,9.3],...Array.from({length:5},(_,i)=>[10.2+i*7.68,17.03+i*7.68]),[48.6,51]],0);
  W.pane(tower,M.tile,0,2.6,10,HEADS[0]+.12);W.pane(tower,M.tile,50.98,W.L,10,HEADS[0]+.12);W.pane(tower,M.vent,1.0,1.6,12.7,12.95,.03);
  BAYS.forEach(([a,b],i)=>{bay(W,a,b,0);if(i<6)W.pane(tower,M.strip,b,BAYS[i+1][0],10,HEADS[0]+.12,.0,(t,y)=>[t-b,y]);});
  // north wing, over the podium terrace: two-window bays, single ones, white strips between them. East of u 26 from the
  // photographs; the last bays before the west block stand behind it and are repeated from the others.
  const NB=[[52.2,57.4],[44.6,49.9],[40.2,42.5],[32.5,38.1],[28.3,30.6],[20.9,26.4],[16.6,18.9]];
  crown(K,14.81,60.6,[[54.9,56.9],[50.9,52.9],[42.4,49.0],[36.2,40.9],[28.4,34.6],[18,25.4]].reverse(),BACK,M.shade);
  K.pane(tower,M.shade,57.4,60.6,DECK,HEADS[0]+.12,BACK);K.pane(tower,M.shade,14.81,16.6,DECK,HEADS[0]+.12,BACK);
  NB.forEach(([a,b],i)=>{bay(K,a,b,BACK,DECK,M.spanN);if(i<6)K.pane(tower,M.strip,NB[i+1][1],a,DECK,HEADS[0]+.12,BACK,(t,y)=>[t-(K.L-a),y]);});
  // north face of the west slab: tiles without windows, down to the band over the pavement
  K.pane(tower,M.shade,0,14.81,7,TOP);wall(K.at(14.81,0),K.at(14.81,0,BACK));
  {const r=wall([K.at(14.81,0,BACK)[0],K.at(14.81,0,BACK)[2]],[K.at(14.81,0)[0],K.at(14.81,0)[2]]);r.pane(tower,M.shade,0,r.L,DECK,TOP);}
  // the other sides: south ends, east side and the court open to the south. Seen from the air only: plain walls with one
  // window to a room are inferred.
  const loop=[[10.5,-298.4],[6.1,-297.3],[3.9,-296.7],[-4.6,-294.5]].map(([x,z])=>[x-23,z+328]),yard=[[52.3,-356.5],[53.6,-350.2],[51.6,-349.7],[53.6,-339.9],[48.2,-338.8],[53.6,-312.1],[37.5,-308.8],[32.1,-335.4],[8.4,-330.5],[9.5,-312.9],[10.5,-298.4]].map(([x,z])=>[x-23,z+328]);
  const blank=(p,q,windows)=>{const w=wall(q,p);w.pane(tower,windows?M.plain:M.tile,0,w.L,DECK+.6,TOP);if(!windows)return;const n=Math.floor(w.L/3.85);for(let i=0;i<n;i++){const t=(w.L-n*3.85)/2+i*3.85+.8;for(const y of [46.5,...HEADS])w.pane(tower,M.win,t,t+2.2,y-WIN,y,.03);}};
  loop.slice(1).forEach((q,i)=>blank(loop[i],q,false));yard.slice(1).forEach((q,i)=>blank(yard[i],q,Math.hypot(q[0]-yard[i][0],q[1]-yard[i][1])>8));
  // the glazed stair drum on the north face with a steel ring at each half storey, and the steel drum under it
  const half=(m,g,u,r,y0,y1,d,n=far?7:18,lid)=>{for(let i=0;i<n;i++){const p=k=>{const a=Math.PI*k/n;return [u+r*Math.cos(a),r*Math.sin(a)+d,a*r];},[u0,d0,s0]=p(i+1),[u1,d1,s1]=p(i),q=[K.at(u1,y0,d1),K.at(u0,y0,d0),K.at(u0,y1,d0),K.at(u1,y1,d1)];face(g,m,q,[[s1,y0],[s0,y0],[s0,y1],[s1,y1]]);
      if(lid)for(const y of [y0,y1]){const t=[K.at(u,y,d),K.at(u1,y,d1),K.at(u0,y,d0)];face(g,lid,y===y1?t:t.reverse());}}};
  half(M.cyl,tower,8.3,1.22,7.5,44.4,-.25);half(M.drum,podium,8.3,1.45,3.4,7.5,-.15,far?7:18,M.steel);half(M.rib,tower,8.3,1.25,44.4,44.48,-.25,far?7:18,M.slot);{const m=far?6:14;for(let i=0;i<m;i++){const p=k=>[8.3+1.3*Math.cos(Math.PI*k/m),44.9+1.05*Math.sin(Math.PI*k/m)];face(tower,M.slot,[K.at(8.3,44.3,.03),K.at(...p(i+1),.03),K.at(...p(i),.03)]);}K.pane(tower,M.slot,7,9.6,44.3,44.9,.03);}
  for(const a of far?[1.05,2.09]:[.45,1.15,1.99,2.69]){const q=y=>K.at(8.3+1.235*Math.cos(a),y,1.235*Math.sin(a)-.25);beam(tower,M.rib,q(7.5),q(44.38),.06);} // steel uprights
  const RINGS=[9.25,10.95,12.5];for(let y=13.95;y<44.2;y+=STOREY/2)RINGS.push(y);
  for(const y of RINGS)half(M.rib,tower,8.3,1.29,y-.03,y+.035,-.25,far?5:18,M.rib);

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
  for(const [a,b] of [[14.05,14.95],[24.75,25.8],[39.75,40.75]]){front.bar(podium,M.pilaster,V(a),V(b),1.35,9.25,-.3,.06);front.pane(podium,M.stone,V(a),V(b),0,1.35,-.02);}
  front.bar(podium,M.ribs,V(14.95),V(24.75),2.85,9.25,-.3,.0);
  {const [a,b]=[V(25.8),V(39.75)],i0=a+1,i1=b-1.05,y=[2.85,3.75,9.0,9.25];                                  // a grey frame splayed in towards the fins
    for(const q of [[[a,y[0],.18],[b,y[0],.18],[i1,y[1],-.12],[i0,y[1],-.12]],[[a,y[0],.18],[i0,y[1],-.12],[i0,y[2],-.12],[a,y[3],.18]],[[i1,y[1],-.12],[b,y[0],.18],[b,y[3],.18],[i1,y[2],-.12]],[[i0,y[2],-.12],[i1,y[2],-.12],[b,y[3],.18],[a,y[3],.18]]])face(podium,M.gframe,q.map(p=>front.at(...p)));
    face(podium,M.gframe,[front.at(a,y[0],-.4),front.at(b,y[0],-.4),front.at(b,y[0],.18),front.at(a,y[0],.18)]);
    front.pane(podium,M.gfin,i0,i1,y[1],y[2],-.12);front.bar(podium,M.gframe,V(29.85),V(35.6),5.75,7.0,-.1,.10);}
  // south end: grey louvres, a dark canopy, the white shaped board of miraplace 2
  front.pane(podium,M.grille,V(40.75),W.L+D,6.6,9.25,-.25);front.pane(podium,M.board,V(40.75),W.L+D,2.4,6.6,-.35);front.bar(podium,M.plant,V(47.8),V(48.9),6.5,9.25,-.3,0);
  front.bar(podium,M.black,V(40.75),W.L+D,6.25,6.5,-.3,1.7);
  {const s=[[40.95,2.6],[53.6,2.6],[53.6,3.35],[50.2,3.42],[49.1,3.65],[48.2,4.15],[47.3,4.75],[46.5,5.0],[45.6,5.08],[40.95,5.08]].map(([t,y])=>[V(t),y]),f=[[0,1,2,3],[0,3,4,5],[0,5,6,7],[0,7,8,9]];
    for(const q of f)face(podium,M.white,q.map(i=>front.at(...s[i],.32)));s.forEach((p,i)=>{const q=s[(i+1)%s.length];face(podium,M.white,[front.at(...p,-.35),front.at(...q,-.35),front.at(...q,.32),front.at(...p,.32)]);});
    front.bar(podium,M.lit,V(41.3),V(53.3),2.86,2.95,.3,.38);}

  // ---- Kimberley Road: cream fins that sway in and out, a deep white band between the two fields
  // How far a fin stands out at u and height y: one soft wave in 1.7 m of height, whose crests climb and fall every 4.97 m
  // along the front. Read off two photographs laid square on (2020-03, 2022-08); the end fin's outline gives the 0.2 m of depth.
  const step=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
  const sway=(u,y,low)=>{if(!low){const a=(22.03-u)*1.264;return .45+(.10+.022*Math.sin(u*.83+y*1.1))*(1-.6*step(13.7,14.35,y))*Math.cos(3.7*(y-12.02-.845*Math.cos(a-.22*(1-Math.cos(a)))));}
    const right=u<27,deep=right?.035+.05*step(18.4,19.6,u):.10-.075*step(33.5,38,u),mid=right?4.7+.32*Math.cos((u-21)*1.1)*step(16.6,18,u)+.16*Math.cos((14.2-u)*1.3)*(1-step(15.5,17,u)):4.5+.14*Math.sin(u*1.3);return .42+deep*Math.cos(3.5*(y-mid));};
  const UE=59.6,FIN=[[14.98,UE,7.2,14.4,false],[9.95,23.3,3.62,5.95,true],[31.5,UE,3.62,5.95,true]];
  K.pane(podium,M.back,14.81,K.L,7.2,14.67,-.02);K.pane(podium,M.backLow,9.8,23.5,3.5,5.95,-.02);K.pane(podium,M.backLow,31.4,K.L,3.5,5.95,-.02);
  K.pane(podium,M.shade,UE,K.L,0,14.67,.02);
  const finFar=(c,wave)=>over(std(c,.75),wave?"fins-wave":"fins",`${wave?"float a=(22.03-vUv.x)*1.264;outgoingLight*=.98+.24*cos(3.7*(vUv.y-12.02-.845*cos(a-.22*(1.-cos(a)))));":""}float px=fwidth(vUv.x)/.23,f=abs(fract(vUv.x/.23)-.5);outgoingLight*=mix(.80,1.12-.95*smoothstep(.10,.34,f),1.-smoothstep(.35,1.1,px));`);
  if(far)for(const [a,b,y0,y1,low] of FIN){M.finFar??=finFar(FIN_C,true);M.finFarLow??=finFar("#b89a74");                                              // from afar one swaying sheet, its fins drawn as lines
    const nu=Math.round((b-a)/.5),ny=low?7:22;for(let i=0;i<nu;i++)for(let j=0;j<ny;j++){const q=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([p,r])=>[a+(b-a)*p/nu,y0+(y1-y0)*r/ny]).reverse();face(podium,low?M.finFarLow:M.finFar,q.map(([u,y])=>K.at(u,y,sway(u,y,low))),q);}}
  K.bar(podium,M.cap,14.81,UE+.1,14.4,14.67,-.2,.66);K.bar(podium,M.cap,14.81,14.93,7.2,14.4,-.1,.24);
  K.bar(podium,M.band,9.63,UE+.1,5.95,7.2,-.1,1.86);K.bar(podium,M.band,9.63,9.9,3.5,5.95,-.1,.75);
  // the terrace on the podium: timber screens between white posts
  K.bar(podium,M.slats,14.9,UE,14.67,16.05,-.05,.05);for(let u=15;u<UE;u+=1.63)K.bar(podium,M.post,u-.06,u+.06,14.67,16.2,-.05,.16);
  // thin white canopies over the pavement on both sides of the entrance
  K.bar(podium,M.white,5.95,23.4,3.36,3.6,-1.2,.95);K.pane(podium,M.shade,5.9,10,3.6,7.1,-.02);K.bar(podium,M.white,31.4,UE,3.36,3.6,-1.2,.95);
  // the entrance: a tall dark recess; plates cut in waves hang over it, one behind the other
  {const [a,b]=[23.6,31.5],inner=wall([K.at(b,0,-2.9)[0],K.at(b,0,-2.9)[2]],[K.at(a,0,-2.9)[0],K.at(a,0,-2.9)[2]]);mods.inner=inner;
    for(const [u,s] of [[a,1],[b,-1]]){const p=K.at(u,0,-2.9),q=K.at(u,0,.2),w=s>0?wall([p[0],p[2]],[q[0],q[2]]):wall([q[0],q[2]],[p[0],p[2]]);w.pane(hall,far?M.back:M.gframe,s>0?0:1.15,s>0?w.L-1.15:w.L,0,3.4);w.pane(hall,M.back,0,w.L,3.4,6);}
    // Contour of a plate, from the foot of the left jamb over the wavy head to the foot of the right one; out: the same point on its outer edge.
    // The hem has small folds and one deep one that grows towards the glass; the right jamb waves like the fins beside it.
    const plates=far?4:15,hem=(u,f)=>.15+.055*Math.sin(u*3.35+.7+f)+(.12+.50*f)*Math.exp(-Math.pow((u-28.15)/.80,2))+(.05+.16*f)*Math.exp(-Math.pow((u-30.45)/.45,2))+(.05+.14*f)*Math.exp(-Math.pow((u-26.0)/.50,2))+.10*f+.026*Math.sin(f*31+u*1.9)+(.85-.35*f)*Math.pow(step(30.85,31.48,u),1.6);
    for(let k=0;k<plates;k++){const f=k/(plates-1),d=.55-f*2.35+(k&&k<plates-1?.035*Math.sin(k*2.4):0),h=far?.05:.034,jr=.15+.39*f,foot=3.42,R=.62,n=far?7:22,m=far?12:60,rim=[],bend=y=>.10*Math.cos(3.6*(y-4.35)+f*1.3);
      for(let i=0;i<=m;i++){const u=b-.02-(b-.02-(a+jr+R))*i/m;rim.push([u,5.94-hem(u,f),u,5.94]);}
      const y0=rim[m][1],n2=far?3:9;for(let i=1;i<=n2;i++){const q=i/n2*Math.PI/2;rim.push([a+jr+R-(R-bend(y0-R))*Math.sin(q),y0-R+R*Math.cos(q),a+(jr+R)*(1-i/n2),5.94]);}
      for(let i=1;i<=n;i++){const y=y0-R-(y0-R-foot)*i/n;rim.push([a+jr+bend(y),y,a,y]);}
      for(let i=0;i<rim.length-1;i++){const [u0,y0,U0,Y0]=rim[i],[u1,y1,U1,Y1]=rim[i+1],g=i<m+n2?(k?M.headIn:M.head):k?M.jambIn:M.jamb,uv=[[u0,y0],[u1,y1],[U1,Y1],[U0,Y0]];face(hall,g,[K.at(u0,y0,d),K.at(u1,y1,d),K.at(U1,Y1,d),K.at(U0,Y0,d)],uv);if(!far)face(hall,g,[K.at(U0,Y0,d-h),K.at(U1,Y1,d-h),K.at(u1,y1,d-h),K.at(u0,y0,d-h)],[uv[3],uv[2],uv[1],uv[0]]);face(hall,M.edge,[K.at(u0,y0,d-h),K.at(u1,y1,d-h),K.at(u1,y1,d),K.at(u0,y0,d)]);}
    }
    if(!far)for(const [p,q] of [[a+.05,a+.86],[b-.42,b-.05]]){K.pane(hall,M.tube,p,q,4.2,5.95,-2.2);K.bar(hall,M.white,p,q,3.5,4.2,-2.6,-2.15);} // upright tubes over a white block beside the glass
    if(far)K.pane(hall,M.dark,a,b,0,5.95,-3.1);else for(const [p,q] of [[a-.15,24.0],[31.1,b+.15]])K.pane(hall,M.steel,p,q,0,5.95,-2.93);
    K.pane(hall,M.glass,24.05,31.1,3.6,5.95,-2.9);K.pane(hall,M.glass,24.05,31.1,.05,3.42,-2.9);
    K.bar(hall,M.steel,31.0,31.12,0,5.95,-3,-2.8);K.bar(hall,M.steel,23.98,24.10,0,5.95,-3,-2.8);K.bar(hall,M.steel,24,31.1,3.42,3.52,-3,-2.35);
    if(far)face(hall,M.stone,[K.at(b,.02,-.95),K.at(a,.02,-.95),K.at(a,.02,-2.9),K.at(b,.02,-2.9)]);}
  // a dark lining behind the fronts, so that no joint between them shows the street beyond
  if(!far){W.pane(shops,M.dark,.3,W.L-.3,2.6,10.4,-.42);W.pane(shops,M.dark,.3,W.L-3.5,0,3,-9);front.bar(podium,M.plain,W.L+D-.12,W.L+D-.01,2.4,10,-1,-.02);K.pane(shops,M.dark,.3,23.62,3.3,9.4,-.45);K.pane(shops,M.dark,31.5,K.L-.3,3.3,14,-.45);K.pane(shops,M.dark,6,17,0,3.4,-7);K.pane(shops,M.dark,37,K.L-4,0,3.4,-8);}
  // the closed parts of the ground floor
  if(far){K.pane(shops,M.black,31.5,UE,0,3.36,-.95);K.pane(shops,M.stone,5.95,23.6,0,3.36,-.95);}
  // sides towards The ONE and Champagne Court: both stand against their neighbours, no photograph
  {const P=[[51.3,-361.6],[51.9,-358.4],[52.3,-356.5],[53.6,-350.2],[51.6,-349.7],[59,-313.5],[59.5,-311.3],[46.2,-307.8],[45.8,-307.7],[34.6,-304.8],[13.7,-299.3],[6.1,-297.3],[3.9,-296.7],[-4.6,-294.5]].map(([x,z])=>[x-23,z+328]);
    P.slice(1).forEach((q,i)=>{const w=wall(q,P[i]);w.pane(podium,M.plain,0,w.L,0,DECK+.6);});
    const flat=(g,m,pts,y)=>{const v=pts.map(p=>new T.Vector2(p[0],-p[1]));for(const t of T.ShapeUtils.triangulateShape(v,[])){let q=t.map(i=>[pts[i][0],y,pts[i][1]]);const c=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);if(c>0)q=[q[0],q[2],q[1]];face(g,m,q,q.map(p=>[p[0],p[2]]));}};
    if(!far)flat(shops,M.sill,[...P,C],.012);
    flat(roof,M.deck,[...P,C],DECK);flat(roof,M.deck,[...loop,C,K.at(14.81,0),K.at(14.81,0,BACK)].map(p=>p.length===3?[p[0],p[2]]:p).concat(yard.slice(0,-1)),TOP-.55);}

  // Alone in the viewer the building stands on a strip of pavement that fades out; on the map the streets are the district's.
  if(!detail&&window.HK_PROPS.roadside){const g=group("ground");g.name="studio_only_road_extension";const r=window.HK_PROPS.roadside({hk,group:g,seed:"the-mira"});
    r.fade([[28.3,-33.6],[29.3,-28.5],[30.6,-22.65],[28.5,-22.15],[36,14.5],[36.5,16.7],[11.6,23.2],[-9.3,28.7],[-27.6,33.5],C].map(([x,z])=>[2+(x-2)*.982,-6+(z+6)*.982]),{surface:"bricks",from:[.21,.205,.20],to:[.29,.28,.27],size:[.2,.1],width:4.6,out:2.6,closed:true,side:-1,y:0});r.finish("pavement");}

  // ---- signs. The hotel's own thin round letters, stroke by stroke (2020-07, 2022-08). Unit: the height of a small letter.
  const arc=(x,y,r,a,b,n=12)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [x+r*Math.cos(t),y+r*Math.sin(t)];});
  const GLYPH={t:[.72,[[.2,0],[.2,1.5]],[[0,.93],[.72,.93]]],h:[.68,[[0,0],[0,1.5]],[...arc(.31,.62,.31,180,0),[.62,0]]],e:[1.06,[[1.1,.42],[.02,.42]],[...arc(.5,.5,.5,8,318,22)]],m:[1.18,[[0,0],[0,.66],...arc(.29,.69,.29,180,0),[.58,0]],[...arc(.87,.69,.29,180,0),[1.16,0]]],i:[.05,[[0,0],[0,.98]]],r:[.34,[[0,0],[0,.6],...arc(.36,.62,.36,180,92,8)]],a:[1.02,arc(.5,.5,.5,0,360,24),[[1,0],[1,1]]],
    p:[1.02,arc(.5,.5,.5,0,360,24),[[0,1],[0,-.45]]],l:[.05,[[0,0],[0,1.5]]],c:[.86,arc(.5,.5,.5,45,315,18)],"2":[.62,[...arc(.29,.80,.28,165,-35,12),[0,.02],[.62,.02]]],G:[1.36,[...arc(.7,.7,.68,45,360,22),[.75,.7]]],O:[1.4,arc(.7,.7,.7,0,360,28)],"0":[1.4,arc(.7,.7,.7,0,360,28)]," ":[.35]};
  const word=(g,m,w,text,t0,t1,y,d,deep=.08,thick=.15,gap=.27,side=m)=>{let at=0;const set=[];for(const ch of text){const [wide,...s]=GLYPH[ch];for(const line of s)set.push(line.map(([x,v])=>[x+at,v]));at+=wide+gap;}
    const k=(t1-t0)/(at-gap),r=thick*k/2,step=far?3:1;
    for(let line of set){if(step>1&&line.length>6)line=line.filter((_,i)=>i%step===0||i===line.length-1);const n=line.length,off=line.map((p,i)=>{const a=line[Math.max(0,i-1)],b=line[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l*r,(b[0]-a[0])/l*r];}),at_=(i,s,q)=>w.at(t0+line[i][0]*k+off[i][0]*s,y+line[i][1]*k+off[i][1]*s,q);
      for(let i=0;i<n-1;i++){face(g,m,[at_(i,-1,d+deep),at_(i+1,-1,d+deep),at_(i+1,1,d+deep),at_(i,1,d+deep)]);if(!far)for(const s of [1,-1]){const q=[at_(i,s,d+deep),at_(i+1,s,d+deep),at_(i+1,s,d),at_(i,s,d)];face(g,side,s<0?q.reverse():q);}}}
    return k;};
  const KR=wall([28.3,-33.6],C),ku=u=>KR.L-u;                                              // Kimberley Road left to right, for lettering
  const poster=(g,w,t0,t1,y0,y1,d,W_,H_,paint,more={})=>{const pic=paint.isTexture?paint:hk.canvas(W_,H_,paint),m=new T.Mesh(new T.PlaneGeometry(t1-t0,y1-y0),std("#fff",.6,0,{map:pic,...more}));if(more.emissive)m.material.emissiveMap=pic;m.position.set(...w.at((t0+t1)/2,(y0+y1)/2,d));m.rotation.y=w.turn;m.name="the-mira_sign";m.userData.sign=true;m.renderOrder=3;g.add(m);return m;};
  const clearText={transparent:true,depthWrite:false,alphaTest:.05},sans='"Helvetica Neue",Arial,Helvetica,sans-serif',serif='"Bodoni 72","Didot","Times New Roman",serif';
  // One picture for the same words in the same ink, however often they hang.
  const inks=new Map(),line=(g,w,text,t0,t1,y0,y1,d,color,font=sans,weight=700,glow=0)=>{const x=Math.min(768,16*Math.round(6*(t1-t0)/(y1-y0))),key=[text,color,font,weight,x].join();
    if(!inks.has(key))inks.set(key,hk.canvas(x,96,(c,x,h)=>{c.font=`${weight} 90px ${font}`;const m=c.measureText(text),k=(h-6)/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent);c.fillStyle=color;c.setTransform((x-6)/m.width,0,0,k,3,h-3-m.actualBoundingBoxDescent*k);c.fillText(text,0,0);}));
    return poster(g,w,t0,t1,y0,y1,d,0,0,inks.get(key),{...clearText,...(glow?{emissive:"#ffffff",emissiveIntensity:glow}:{})});};
  Object.assign(mods,{group,GLYPH,front,corner,V,D,KR,ku,word,poster,line,clearText,sans,serif,arrows,half,sway,FIN,UE,arc});
  // Descente's three arrows and Coach's carriage, drawn by hand after the photographs of 2022-08-31
  function arrows(t,y,k,d){const side=[[41,10],[18,10],[0,24],[0,54],[29,54],[21,46],[41,30]],m=M.pale??=std("#efe3bd",.5,0,{emissive:"#efe3bd",emissiveIntensity:.22}),q=(P,flip)=>P.map(([x,v])=>[t+(flip?112-x:x)*k,y-v*k]);
    const fan=(P,ccw)=>{const v=P.map(p=>new T.Vector2(...p));for(const f of T.ShapeUtils.triangulateShape(v,[])){let a=f.map(i=>P[i]);if((a[1][0]-a[0][0])*(a[2][1]-a[0][1])-(a[1][1]-a[0][1])*(a[2][0]-a[0][0])<0)a.reverse();face(signs,m,a.map(p=>front.at(...p,d)));}};
    fan(q([[20,0],[92,0],[96,7],[16,7]]));fan(q(side));fan(q(side,true));fan(q([[43,27],[69,27],[69,60],[88,60],[56,93],[24,60],[43,60]]));}
  const coach=(w,t0,y,high,d)=>poster(signs,w,t0-high*.95,t0+high*.95,y,y+high,d,244,128,(c,W_,H_)=>{c.strokeStyle=c.fillStyle="#d9ad6c";c.lineCap="round";const l=(w,...p)=>{c.lineWidth=w;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();},o=(x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.fill();};
      for(const [x,r] of [[178,24],[222,18]]){c.lineWidth=5;c.beginPath();c.arc(x,122-r,r,0,7);c.stroke();for(let i=0;i<4;i++)l(3,[x-r*Math.cos(i*.785),122-r-r*Math.sin(i*.785)],[x+r*Math.cos(i*.785),122-r+r*Math.sin(i*.785)]);}
      c.beginPath();c.moveTo(166,72);c.lineTo(228,72);c.lineTo(234,46);c.lineTo(204,54);c.lineTo(176,52);c.fill();o(172,34,9,13,.3);o(174,15,6,7);l(5,[172,32],[150,44]);l(2,[150,44],[60,50]);
      for(const x of [92,56]){o(x+20,64,27,13,-.08);o(x-6,46,9,20,-.55);o(x-17,30,12,6,.35);l(6,[x+2,72],[x-8,92],[x-2,116]);l(6,[x+10,74],[x+6,96],[x-6,114]);l(6,[x+38,70],[x+46,92],[x+38,118]);l(6,[x+32,74],[x+34,96],[x+48,114]);l(5,[x+46,58],[x+56,76]);}
      l(4,[60,122],[160,122]);},{...clearText,emissive:"#ffffff",emissiveIntensity:.35});
  coach(front,V(6.57),6.82,.62,.03);coach(corner,corner.L-D-2.92,6.72,.62,.03);
  // roof board on struts over the Nathan Road parapet (light grey by 2023-04)
  const RB=[17.5,48.2,50.95,55.9];W.bar(signs,M.sign,...RB,-1.5,-1.2);
  word(signs,M.letter,W,"the mira",24.95,40.6,52.45,-1.2,.30,.19,.27,M.side);line(signs,W,"HONG KONG",29.65,36.05,51.24,51.99,-1.17,"#6a655f",sans,800);line(signs,W,"HONG KONG",29.6,36,51.3,52.05,-1.13,"#fbfaf7",sans,800);
  for(let t=RB[0]+1;t<RB[1];t+=far?7:3.6){beam(signs,M.mech,W.at(t,TOP-.6,-1.6),W.at(t,RB[3],-1.6),.16);beam(signs,M.mech,W.at(t,TOP-.6,-5),W.at(t,RB[3]-.8,-1.6),.13);}
  word(signs,M.letter,KR,"the mira",ku(12.7),ku(2.75),47.86,0,.18,.19,.27,M.side);line(signs,KR,"HONG KONG",ku(9.86),ku(5.68),46.55,47.05,.14,"#f4f3f0",sans,800);
  word(signs,M.grey,KR,"the mira",ku(29.0),ku(25.05),6.45,1.86,.06,.13);line(signs,KR,"HONG KONG",ku(27.9),ku(26.2),6.14,6.28,1.89,"#a39e94");
  word(signs,M.bright,KR,"the mira",ku(29.35),ku(25.0),3.58,-2.5,.10,.095);
  word(signs,M.lit,KR,"miraplace2",ku(38.9),ku(36.5),2.86,-.88,.05,.12);
  for(const [ch,t,wide,c] of [["m",41.6,1.18,"#2d2527"],["i",42.54,.05,"#33262a"],["r",42.75,.34,"#3d272c"],["a",43.14,1.02,"#5a2731"],["p",43.98,1.02,"#8f2037"],["l",44.82,.05,"#a01d38"],["a",45.03,1.02,"#9c1f38"],["c",45.87,.86,"#7b2234"],["e",46.6,1.06,"#50232d"],["2",47.47,.62,"#2b2325"]])word(signs,std(c,.25,.6),front,ch,V(t),V(t)+wide*.647,3.62,.32,.10,.12); // bronze turning to red and back

  word(signs,M.letter,front,"G2000",V(30.1),V(35.35),5.95,.10,.14,.17,.02);
  line(signs,front,"DESCENTE",V(18.9),V(20.95),6.72,7.06,.06,"#f0e2b4",sans,800,.35);arrows(V(18.88),6.6,.0186,.03);
  line(signs,front,"COACH",V(5.15),V(8.0),6.2,6.75,.03,"#dcb06c",serif,700,.35);line(signs,front,"NEW YORK",V(5.85),V(7.3),5.82,6.0,.03,"#e8e4dc");
  line(signs,corner,"COACH",corner.L-D-4.35,corner.L-D-1.5,6.05,6.65,.03,"#dcb06c",serif,700,.35);line(signs,corner,"NEW YORK",corner.L-D-3.6,corner.L-D-2.3,5.65,5.85,.03,"#e8e4dc");

  // ---- roof: positions from the satellite picture, heights guessed except the lift house (2010-07)
  {const p=K.at(9.7,0,-1.2),q=K.at(4.8,0,-1.2),n=wall([p[0],p[2]],[q[0],q[2]]);n.bar(roof,M.plant,0,n.L,TOP-.5,53.5,-6,0);n.bar(roof,M.mech,.5,1.6,51.8,53,-.1,.06);}
  const parapet=(w,a,b,d=0)=>w.bar(roof,M.tile,a,b,TOP-.6,TOP-.01,d-.25,d-.04,false);parapet(W,0,W.L);parapet(K,0,14.81);parapet(K,14.81,60.6,BACK);
  for(let i=0;i<4;i++){const c=[-18.6+i*.38,-1+i*7.1];block(roof,M.tower,c[0]-2.3,c[0]+2.3,TOP+.5,TOP+2.5,c[1]-2.5,c[1]+2.5);block(roof,M.plant,c[0]-2.3,c[0]+2.3,TOP+2.5,TOP+3.1,c[1]-2.5,c[1]+2.5);if(!far)for(const x of [-2.1,2.1])for(const z of [-2.3,2.3])block(roof,M.mech,c[0]+x-.1,c[0]+x+.1,TOP-.55,TOP+.5,c[1]+z-.1,c[1]+z+.1);half2(c);}
  function half2([x,z]){const n=far?8:20;for(let i=0;i<n;i++){const p=(k,y,r=1.75)=>[x+r*Math.cos(k/n*6.2832),y,z+r*Math.sin(k/n*6.2832)];face(roof,M.mech,[p(i+1,TOP+3.1),p(i,TOP+3.1),p(i,TOP+3.75),p(i+1,TOP+3.75)].reverse());face(roof,M.slot,[[x,TOP+3.5,z],p(i+1,TOP+3.5),p(i,TOP+3.5)]);}}
  for(const [a,b,d] of [[17,52,-7.5],[17,52,-13],[20,20.6,0],[36,36.6,0],[50,50.6,0]])if(d)K.bar(roof,M.plant,a,b,TOP+1.4,TOP+1.8,d-.4,d);else K.bar(roof,M.plant,a,b,TOP+1.4,TOP+1.8,-13,-7.5);
  // ---- the bridge across Kimberley Road to Mira Place 1 (2022-04-09, 2020-03): square to the front, white panels, a band of glass
  // with the name on its west side, lamps on arms above it. Where it meets this wall was read off two solved photographs.
  {const [A,B,E]=[37.1,42.2,16.75],[Y0,Y1,Y2,Y3]=[9.7,11.4,13.3,15.1],p=(u,d)=>{const q=K.at(u,0,d);return [q[0],q[2]];},west=wall(p(A,E),p(A,.2)),east=wall(p(B,.2),p(B,E)),L=west.L,g=bridge;
    for(const [w,flip] of [[west,false],[east,true]]){const at=t=>flip?L-t:t,span=(m,a,b,y0,y1,d)=>w.pane(g,m,Math.min(at(a),at(b)),Math.max(at(a),at(b)),y0,y1,d),bar=(m,a,b,...r)=>w.bar(g,m,Math.min(at(a),at(b)),Math.max(at(a),at(b)),...r);
      span(M.panel,0,L,Y0,Y1,0);span(M.panel,0,L,Y2,Y3,0);span(M.panel,0,1.6,Y1,Y2,0);span(M.panel,L-.9,L,Y1,Y2,0);span(far?M.tall:M.glass,1.6,L-.9,Y1,Y2,-.10);
      for(const t of [4.15,8.75,13.5])bar(M.post,t-.14,t+.14,Y1,Y2,-.2,-.03);
      if(!far){bar(M.panel,0,L,Y1-.06,Y1,-.25,.02);bar(M.panel,0,L,Y2,Y2+.05,-.25,.02);w.pane(g,M.soffit,0,L,Y0,Y1,-.16);w.pane(g,M.soffit,0,L,Y2,Y3,-.16);}}
    const quad=(m,y,u0,u1,d0,d1,up)=>{const q=[[u0,d1],[u1,d1],[u1,d0],[u0,d0]],f=q.map(([u,d])=>K.at(u,y,d));face(g,m,up?f.reverse():f,up?q.reverse():q);};
    quad(M.under,Y0,A,B,.2,E,false);quad(M.deck,Y3-.06,A,B,.2,E,true);K.pane(g,M.panel,A,B,Y0,Y3,E);
    word(signs,M.letter,west,"mira",5.75,8.42,12.0,.0,.10,.12);word(signs,M.letter,west,"place",8.85,12.95,12.0,.0,.10,.10);
    if(!far){quad(M.dark,Y1-.11,A+.15,B-.15,.2,E,true);quad(M.warm,Y2+.02,A+.15,B-.15,.2,E,false);for(let i=0;i<3;i++)quad(M.lit,Y2-.0-.01*i,A+1.2+i*1.3,A+1.25+i*1.3,.6,E-.6,false);
      for(const u of [1.25,2.55,3.85])quad(M.slot,Y0-.012,A+u-.014,A+u+.014,.2,E,false);for(let d=1.65;d<E;d+=1.45)quad(M.slot,Y0-.012,A,B,d-.014,d+.014,false);
      for(const w of [west,east])beam(g,M.mech,w.at(.1,Y3+.42,-.1),w.at(L-.1,Y3+.42,-.1),.05,5);for(let t=.4;t<L;t+=2.6)for(const w of [west,east])beam(g,M.mech,w.at(t,Y3-.05,-.1),w.at(t,Y3+.42,-.1),.04,4);
      for(const t of [3.6,6.9,10.2,13.6]){beam(g,M.slot,west.at(t,Y3,-.12),west.at(t,Y3+.95,.75),.05,5);west.bar(g,M.slot,t-.2,t+.2,Y3+.88,Y3+1.02,.62,.92);}}}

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
