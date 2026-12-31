// The ONE · 100 Nathan Road, Tsim Sha Tsui
//
// Metres; y = 0 is the pavement of Nathan Road (9.5 m above datum). +Z is Nathan Road, +X Granville Road, -X The Mira,
// -Z Carnarvon Road, whose pavement is really 4 m lower: the storeys under 11.3 m of the east wing are squeezed for it.
// Points on plan are given as [a, t]: a metres east along Granville Road from the corner of the main block, t metres north
// into it. Levels: building record (terrace 108.9, roof 145.6) and photographs with solved cameras: studio/landmarks/the-one.md.
window.buildTheOne=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="the-one_"+name;root.add(g);return g;};
  const mall=group("mall"),lattice=group("lattice"),slab=group("slab"),corner=group("corner"),annex=group("annex"),garden=group("terrace"),tower=group("tower"),roof=group("roof"),street=group("streetlevel"),inside=group("inside"),ground=group("ground");
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const P=(a,y,t)=>[13-t,y,49-a],STEP=1.466,range=(n,f)=>Array.from({length:n},(_,i)=>f(i));

  // ---- one mesh per material: polygons are gathered here and built at the end. uv: metres along the wall and up it.
  const sheets=new Map();
  function face(parent,material,points,uv){
    const key=parent.name+material.uuid;if(!sheets.has(key))sheets.set(key,{parent,material,p:[],uv:[]});
    const s=sheets.get(key),[a,b]=points,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){const q=points[n];s.p.push(...q);s.uv.push(...(uv?uv[n]:[((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]]));}
  }
  // A level sheet over the plan points [a, t]; up decides which side is seen.
  const flat=(g,m,pts,y,up=true)=>{let s=0;pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];s+=p[0]*q[1]-q[0]*p[1];});const o=(s>0)===up?pts:[...pts].reverse();face(g,m,o.map(([a,t])=>P(a,y,t)),o.map(([a,t])=>[a,t]));};
  // A wall from plan point p to q, left to right as seen from outside: at(u,y,d) is u metres from the left, d metres out.
  function wall(p0,q0){
    const p=[13-p0[1],49-p0[0]],q=[13-q0[1],49-q0[0]],L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[-u[1],u[0]];
    const at=(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d];
    return {L,u,n,at,turn:Math.atan2(n[0],n[1]),
      pane(g,m,a,b,y0,y1,d=0,uv=(t,y)=>[t,y]){if(b-a>.001&&y1-y0>.001)face(g,m,[at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d)],[uv(a,y0),uv(b,y0),uv(b,y1),uv(a,y1)]);},
      bar(g,m,a,b,y0,y1,d0,d1,ends=true,lids=true){
        this.pane(g,m,a,b,y0,y1,d1);
        if(ends){face(g,m,[at(a,y0,d0),at(a,y0,d1),at(a,y1,d1),at(a,y1,d0)]);face(g,m,[at(b,y0,d1),at(b,y0,d0),at(b,y1,d0),at(b,y1,d1)]);}
        if(lids){face(g,m,[at(a,y1,d1),at(b,y1,d1),at(b,y1,d0),at(a,y1,d0)]);face(g,m,[at(a,y0,d0),at(b,y0,d0),at(b,y0,d1),at(a,y0,d1)]);}
      }};
  }
  // A square bar between two points, w thick.
  const beam=(g,m,a,b,w)=>{const A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).setLength(w/2),y=new T.Vector3().crossVectors(d,x).setLength(w/2),c=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>A.clone().addScaledVector(x,i).addScaledVector(y,j));
    for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4];face(g,m,[p,q,q.clone().add(d),p.clone().add(d)].map(v=>v.toArray()));}};
  // An upright box on plan: a0..a1, t0..t1.
  const block=(g,m,a0,a1,t0,t1,y0,y1,top=true,under=true)=>{run([[a0,t1],[a0,t0],[a1,t0],[a1,t1],[a0,t1]],w=>w.pane(g,m,0,w.L,y0,y1));if(top)flat(g,m,[[a0,t0],[a1,t0],[a1,t1],[a0,t1]],y1);if(under)flat(g,m,[[a0,t0],[a1,t0],[a1,t1],[a0,t1]],y0,false);};
  function run(pts,f){let s=0;pts.slice(1).forEach((p,i)=>{const w=wall(pts[i],p);f(w,i,s);s+=w.L;});}
  const turnIn=(a,t,r,n=far?3:7)=>range(n+1,i=>{const k=i/n*Math.PI/2;return [a+r-r*Math.cos(k),t+r-r*Math.sin(k)];});      // west to south
  const turnOut=(a,t,r,n=far?3:7)=>range(n+1,i=>{const k=i/n*Math.PI/2;return [a-r+r*Math.sin(k),t+r-r*Math.cos(k)];});     // south to east

  // ---- materials. Colours: 2020-07 (cloud and sun, whole tower), 2020-01 and 2021-09 (blue sky), 2025-07 (east side).
  const clad=window.HK_PROPS.cladding({hk,across:20,roofs:46,seed:"the-one"}),rooms=far?null:window.HK_PROPS.rooms({hk,seed:"the-one"});
  const over=(m,key,body)=>{const before=m.onBeforeCompile,k0=m.customProgramCacheKey;m.customProgramCacheKey=()=>k0.call(m)+"-"+key;m.onBeforeCompile=(q,r)=>{before.call(m,q,r);q.fragmentShader=q.fragmentShader.replace("#include <opaque_fragment>",`{${body}\n}\n#include <opaque_fragment>`);};return m;};
  const lived=(m,kind,look,glass)=>{if(rooms)rooms(m,kind,look);return clad.glass(m,glass);};
  const plate=(color,sky,town,more={})=>clad.metal(std(color,.5,.2),{sky,town,panel:[2.93,.35],joint:far?0:8,line:"#a3a6a8",matte:.6,vary:.03,uv:true,...more});
  const J=far?40:26,office={cell:[4.4,4.45],lit:.08,fill:.22,depth:7,mirror:.05,wall:[.17,.18,.19],floor:[.10,.10,.10],hang:[.9,.1,0,0]},shop={cell:[4.4,3],lit:.22,fill:.4,lamp:[1,.82,.58],panels:0,depth:5,shelves:0,mirror:.04,wall:[.30,.27,.22],floor:[.16,.14,.11]};
  // the blue panes: over the park nothing stands in their way, on Granville Road the houses opposite show in the lowest rows
  const pane=(roofs,sky="#3b5266")=>over(clad.glass(std("#16233a",.5,.05),{sky,up:"#2059ae",town:"#263a4c",mirror:.68,pane:[STEP,.8865],joint:J,line:"#0e151f",tilt:.6,bow:.3,roofs,uv:true}),"panes","vec2 q_=floor(vUv/cPane.xy);outgoingLight*=mix(.68,1.28,cHash(q_+17.));");
  const M={
    // The mosaic's own panes: one row and one column of the pattern to a pane.
    // no two blue panes alike: tone and depth change from one to the next (2020-01, 2020-11)
    blue:pane(9),blueW:pane(7,"#41698f"),
    white:clad.metal(std("#dfe3e9",.5,.15),{sky:"#e0e4e8",up:"#f0f3f8",town:"#b4b9bc",panel:[STEP,.8865],joint:J,line:"#5d6672",matte:.75,vary:.04,uv:true}),
    grey:clad.metal(std("#7c818b",.5,.15),{sky:"#8a9096",up:"#949aa5",town:"#5f646a",panel:[STEP,.8865],joint:J,line:"#3c434e",matte:.75,vary:.04,uv:true}),
    // On Granville Road, mostly in shade, the pale panes are bluer (2020-11).
    whiteS:clad.metal(std("#c3cddc",.5,.15),{sky:"#b3bbc1",up:"#cdd7e5",town:"#8f979e",panel:[STEP,.8865],joint:J,line:"#4d5866",matte:.7,vary:.05,uv:true}),
    greyS:clad.metal(std("#69738a",.5,.15),{sky:"#5c656f",up:"#7a859d",town:"#434a54",panel:[STEP,.8865],joint:J,line:"#353d4c",matte:.7,vary:.05,uv:true}),
    // East corner: the same panes under more open sky (2025-07).
    blueE:clad.glass(std("#355f94",.08,.1),{sky:"#6d9fd2",up:"#3f73ae",town:"#24446e",mirror:.62,pane:[STEP,.8865],joint:J,line:"#1c3050",tilt:.16,bow:.14,roofs:30,uv:true}),
    silver:clad.glass(std("#9db2c2",.08,.2),{sky:"#cfe0ea",up:"#9dbcd2",town:"#8ba0ad",mirror:.8,pane:[STEP,.8865],joint:J,line:"#5f6f7a",tilt:.10,bow:.10,roofs:30,uv:true}),
    // Glass behind the white tubes and between the ledges.
    band:lived(std("#1a2836",.08,.1),"office",{...office,cell:[2.93,3.4]},{sky:"#3a5062",up:"#2a5c9e",town:"#1c2b38",mirror:.55,pane:[STEP,1.72],joint:J,line:"#111a24",tilt:.14,bow:.12,roofs:40,uv:true}),
    open:lived(std("#33505f",.08,.1),"office",{...office,cell:[2.93,2.41]},{sky:"#54717c",up:"#3b6d9c",town:"#2d454f",mirror:.6,pane:[STEP,2.41],joint:J,line:"#24363f",tilt:.12,bow:.12,roofs:30,uv:true}),
    sky:lived(std("#22384a",.08,.1),"office",{...office,cell:[2.93,2.27]},{sky:"#466473",up:"#3a78ab",town:"#263c47",mirror:.6,pane:[STEP,2.267],at:[0,80.4],joint:J,line:"#1d2e39",tilt:.12,bow:.12,roofs:20,uv:true}),
    mirror:clad.glass(std("#5f7480",.06,.2),{sky:"#6b8087",up:"#86b9d8",town:"#475660",mirror:.82,pane:[STEP,2.359],joint:J,line:"#4b5a62",tilt:.35,bow:.3,roofs:34,uv:true}),
    lattice:std("#e7eaec",.55,.1),gap:std("#15181b",.9),ledge:plate("#d9dcdd","#eceff0","#b4b8bb"),slit:clad.metal(std("#a9adb2",.6,.2),{sky:"#c3c7cb",town:"#7f8489",ribs:{pitch:90,width:34,depth:40,run:"across",behind:0},matte:.6,uv:true}),vent:clad.metal(std("#8a857c",.6,.2),{sky:"#99948a",town:"#6f6b64",ribs:{pitch:140,width:70,depth:60,run:"across",behind:.3},matte:.7,uv:true}),
    // Tan stone, 1.5 by 0.75 m, open dark joints (2020-01).
    stone:clad.tile(std("#d9c0ae",.75),{color:"#d9c0ae",grout:"#8f7a6c",size:[1500,750],joint:far?14:12,bond:0,vary:.05,gloss:.05,uv:true}),
    hole:clad.metal(std("#a3917f",.65,.1),{sky:"#b5a392",town:"#8b7a6a",ribs:{pitch:180,width:90,depth:80,run:"across",behind:.3},matte:.8,uv:true}),
    dark:clad.metal(std("#6d7176",.6,.3),{sky:"#8a8f94",town:"#53575b",ribs:{pitch:170,width:90,depth:90,run:"across",behind:.18},panel:[STEP,40],joint:far?90:60,line:"#a5a9ac",matte:.6,vary:.03,uv:true}),
    mauve:clad.metal(std("#b4b0ba",.55,.1),{sky:"#cac7d0",town:"#98949e",panel:[1.5,.9],joint:far?0:12,line:"#8e8a95",matte:.8,vary:.04,uv:true}),
    stripe:clad.glass(std("#48637f",.08,.1),{sky:"#6d92b5",up:"#4a6f96",town:"#445c78",mirror:.65,pane:[1.05,1.8],joint:J,line:"#2f4f72",tilt:.1,bow:.1,uv:true}),
    // The tower on the terrace: smoke-blue glass between brown-grey bands, white frames.
    tower:lived(std("#1a2632",.08,.1),"office",{...office,cell:[2.6,4.2],hang:[1,0,0,0],cloth:[[.17,.22,.29],[.14,.18,.24],[.20,.25,.31],[.15,.19,.25]]},{sky:"#3d566c",up:"#2f5f92",town:"#1d2a36",mirror:.56,pane:[1.3,2.1],joint:far?40:60,line:"#11161b",tilt:.12,bow:.12,roofs:0,uv:true}),
    deck:clad.metal(std("#82827f",.6,.2),{sky:"#94948f",up:"#a2a29d",town:"#686864",ribs:{pitch:200,width:105,depth:80,run:"across",behind:.16},matte:.6,uv:true}),lip:plate("#93938b","#a7a79f","#7a7a73",{panel:[1.3,1.0],line:"#6b6b65"}),pale:plate("#bfc3c3","#d6dada","#9ea3a4",{panel:[1.3,.9],line:"#8f9495"}),frame:plate("#dcdfe0","#eef1f2","#bcc1c4",{panel:[1.7,1.5],line:"#a9adb0"}),
    portalB:std("#cfccc5",.7),portal:std("#cbb898",.6,0,{emissive:"#b08f62",emissiveIntensity:.15}),soffit:clad.metal(std("#d5d3cc",.6,.05,{emissive:"#a39d8f",emissiveIntensity:.3}),{sky:"#d5d3cc",town:"#c9c6be",panel:[2.4,1.2],joint:far?0:14,line:"#77756f",matte:.95,uv:true}),
    rail:clad.glass(std("#a9c4c6",.06,.05,{transparent:true,opacity:.34,depthWrite:false,side:T.DoubleSide}),{sky:"#c9dde0",up:"#a9c4cb",town:"#8aa5a8",mirror:.35,pane:[1.46,3],joint:far?0:24,line:"#d9e2e3",uv:true}),
    steel:std("#454a50",.55,.45),bright:std("#b6babc",.4,.5),paving:std("#8b8780",.95),timber:std("#6a5c50",.9),top:std("#a4a5a2",.95),
    // The lower storeys: grey-green frames, pale spandrels behind glass, deep blades of the louvres.
    trim:clad.metal(std("#adaba0",.45,.4),{sky:"#c1beb2",up:"#cfcdc5",town:"#8a877a",matte:.55,uv:true}),spandrel:clad.glass(std("#a3aa9d",.2,.05),{sky:"#c3cac0",up:"#b6c0bb",town:"#8d9489",mirror:.28,pane:[STEP,5],joint:J,line:"#7b8a80",uv:true}),
    // Nathan Road: thin silver frames, bright bars with black between them (2021-09); champagne only round the corner (2020-11)
    mull:clad.metal(std("#a4acb1",.4,.4),{sky:"#cdd4d8",up:"#dfe4e7",town:"#8b9499",matte:.5,uv:true}),bladeW:clad.metal(std("#eceeed",.45,.1),{sky:"#fafbfb",up:"#ffffff",town:"#dfe2e2",ribs:{pitch:150,width:46,depth:55,run:"across",behind:.0},matte:.5,uv:true}),
    blade:clad.metal(std("#8f918b",.55,.3),{sky:"#c2c0b8",up:"#d0cfca",town:"#807d74",ribs:{pitch:240,width:118,depth:170,run:"across",behind:.05},matte:.5,uv:true}),
    black:lived(std("#0d1114",.3,.1),"office",{...office,lit:.10,cell:[4.65,2.5]},{sky:"#6d7f88",up:"#2e3b43",town:"#1b2327",mirror:.30,pane:[1.55,2.5],joint:J,line:"#8f988e",tilt:.12,bow:.12,roofs:60,uv:true}),
    // The box and the bay beside it: rooms bright behind the glass, the brightest part of the front at night (2020-07, 2021-09).
    lounge:lived(std("#1a2026",.08,.1),"shop",{...shop,lit:1,cell:[4.05,3.85],shelves:0,fill:.25,wall:[.30,.31,.31],floor:[.14,.14,.14]},{sky:"#7d93a3",up:"#3f5260",town:"#1d262e",mirror:.30,pane:[1.35,2.5],joint:J,line:"#8f988e",tilt:.12,bow:.12,roofs:60,uv:true}),
    shopE:lived(std("#191b1b",.08,.1),"shop",{...shop,cell:[3.1,2.6],lit:.6,shelves:1,wall:[.36,.32,.26],floor:[.14,.12,.10]},{sky:"#66777c",up:"#46565c",town:"#20282a",mirror:.24,pane:[1.2,2.6],joint:J,line:"#6f716a",tilt:.12,bow:.12,roofs:14,uv:true}),
    lit:lived(std("#2a2c2a",.08,.1),"shop",{...shop,cell:[3.1,2.6],lit:.85,shelves:1,wall:[.46,.38,.27],floor:[.2,.16,.12]},{sky:"#7f9295",up:"#5a6d73",town:"#2f3835",mirror:.26,pane:[1.2,2.6],joint:J,line:"#8f8a78",tilt:.12,bow:.12,roofs:60,uv:true}),
    shut:clad.glass(std("#3a4341",.3,.1),{sky:"#7d9093",up:"#66797e",town:"#58635f",mirror:.55,pane:[STEP,2.4],joint:J,line:"#7d7867",tilt:.2,bow:.2,roofs:60,uv:true}),
    veil:lived(std("#5a5f5c",.08,.1),"office",{...office,lit:.1,cell:[STEP,2.6],hang:[0,.15,.25,.6],cloth:[[.88,.88,.85],[.80,.80,.76],[.92,.92,.90],[.74,.74,.70]]},{sky:"#a9b6b8",up:"#8fa0a4",town:"#4c5653",mirror:.24,pane:[STEP,2.4],joint:J,line:"#8f8a78",tilt:.12,bow:.12,roofs:60,uv:true}),
    shopfront:lived(std("#2c3230",.08,.1),"shop",{...shop,cell:[4.4,4.2],lit:.6},{sky:"#8ea3a6",up:"#667b80",town:"#3b4644",mirror:.22,pane:[1.6,4.4],joint:J,line:"#8f988e",tilt:.08,bow:.08,roofs:60,uv:true}),
    clear:lived(std("#46524f",.08,.1),"shop",shop,{sky:"#a9bcbc",up:"#7f9797",town:"#525f5c",mirror:.34,pane:[1.55,2.3],joint:J,line:"#7f8b85",tilt:.12,bow:.12,roofs:50,uv:true}),
    flute:clad.metal(std("#eef0f0",.5,.05),{sky:"#fbfcfc",up:"#ffffff",town:"#e2e5e5",ribs:{pitch:75,width:52,depth:20,run:"across",behind:.75},panel:[1.35,5],joint:far?40:22,line:"#6d7474",matte:.6,uv:true}),
    // black glazed studs, small and square, each with its own light edge (2017-11, 2025-07)
    tile:over(clad.tile(std("#232529",.3),{color:"#232529",grout:"#07080a",size:[200,170],joint:26,bond:0,vary:.18,gloss:.6,uv:true}),"studs","vec2 s_=fract(vUv/vec2(.2,.17)),w_=fwidth(vUv/vec2(.2,.17));float b_=smoothstep(.62,.9,s_.y)-.6*smoothstep(.35,.1,s_.y);outgoingLight*=1.+.9*b_*(1.-smoothstep(.25,.7,max(w_.x,w_.y)));"),
    warm:std("#c8a774",.8,0,{emissive:"#d9a35c",emissiveIntensity:.35})
  };

  // ---- the mosaic, read off the photographs pane by pane. Panes of one tone lying side by side are drawn as one sheet.
  const TONE={W:M.white,G:M.grey,B:M.blue,S:M.silver},WEST={B:M.blueW};
  const SHADE={W:M.whiteS,G:M.greyS},mosaic=(g,w,rows,edges,first,tones=TONE,from=0)=>rows.forEach((row,j)=>{const x=i=>i<=0?0:Math.min(w.L,first+(i-1)*STEP),n=Math.ceil((w.L-first)/STEP)+1,tone=i=>row[i%row.length];
    for(let i=0;i<n;){let e=i+1;while(e<n&&tone(e)===tone(i))e++;const a=Math.max(from,x(i)),b=x(e),v=rows.length-j;if(b>a)w.pane(g,tones[tone(i)]??TONE[tone(i)],a,b,edges[j+1],edges[j],0,(t,y)=>[t-first+STEP*40,(v-1+(y-edges[j+1])/(edges[j]-edges[j+1]))*.8865]);i=e;}});
  const west="BGBWBWWWBWW WBBGGGBBBBW BWBBWGWWGGB BBBWBBBWBBB BBWWBBBBBBB GGGGBGGGWWG BBGBWWBGGWW BBWWWGGWWBW BGBGBBWWBBB BBBWWBBBBGB BBBBBBGGBBB GWWWWBGBWWW GWGGBBWWBBW GBBGGGWBBBG BBBBWGGGBWB BBWWBBBGBWB BBBWBWBBBBB WGGGBGGBWWW WBWWBBWWWGG GGBWWGBBBBB BWGBGGBWWBB BBBWBBBWBBB BBWBBWBBWBB WWWBWWWGWWW WBGGBBWGGGG BBWWWGGGWWW GBWBBBWWBBB BBBGGBBBBGB BBBBBWGGBBB WWBGWWWBGGW".split(" ");
  const south="WBBBWWBBWWBBWWBBWBBBBBWBBBGBWWBBBBBG WWBBBBWWBBWWWBBBWWBBBBWWBBBWWBBWWBBB BBBBBBBBBBBBWWWBWBBWBBBWBBBBBBBBBBBB BBWBBBBBBBBBBWBBBBBBWBBBBWWBBBBWBBBB GBBWBWBBBBBWBBBBBWWBBBBBWBBBBBBBBBBB BBBBBBWWBBBWWWBBBWBBBBBBBBWBBBBWWBBB WBBWWWBBWBBBBBBWWWBBWWBBWWWWGBBBBBBG WWWWBBBBWWWWWBWWBBBBWBBBBWBBBBWWWBBB BBWBBBWWBBBBWBBBBBWBBBWBBWBBBWBBBBBB BBBBBBBWBBBBBBBBWBBBBWWBBBBBBBBBBBBB BBWWBBBBBBBWWBBBWBBBBBWBBBBBBBBWBBBB WBBWBBBBBWWWBBWWWWBBBWBBWBBWBWWBBBBG WBBBWBBBWBBBBWWBBBBBWWBBWWWWWBBBBBBG BBBWWWBBWWBWWBBBBBBBBWBWBBBBBBBBBBBB BBBBWBBBBBBBWWWBBBBBBWBBBBBBBBBBBBBB GGWBBBBBBBBBBBWWBWWBBBBBWBBBGWBGGBBB BBBBBBBBBBBBBBBBBBBBBWWWBBWBBWWWWGWB WWWBBBWBBBBBBBBBWBBBBBWBB BBBBWWBBWWBBWWBWWBBBBBWBB BBBWWBBWWBBBWBBBWWBBBBWBB BBBBBBBWBBBBWBBBBBBBWWBBBWW BBBBBBBBBBBBBWWWBBBBBBBBB BBBWWBBBBBBBBBWBBBBBBBBWB WWWWBBBBBBBBWBWWBWBBBWBBB BBWBWWWBWBBBWWBBBWWBWWBBW WWWBWBBBWWBBBWWBWBBWWBBBB BBBBWWWWBBBBBBBBBBBBBWBWBB BBBBBBBBBBBBBBBBBBBBBBBWBB BBBWBBBGBBBWWGBGWBWWBBBBB WWBBBBBBBWWBBWWWBWBBBBBB".split(" ");
  const lowW="BBWBWBGBBGB GBWWGGGWWGB BBBWGWBWBBB BBBWBBGBWBB GWWGBBGWWBG BBBGBBWBWBB BBGGBWBBBBB".split(" "),lowS="BBWBWGBGWGWGGWGGWW BWWGGBBWGBWWWWWGGW BBWGBBBWGGBWGBGWGW BBBGBWBWBBBWBWGWGW GWGGWWBWBBWWWWGWWG BGBBBWBWBBBBWGGGWG BBGBWBGBBWBGGGWGWG".split(" ");
  const high=range(31,i=>79.8-i*.8983),low=[31.6,30.2,28.6,26.1,24.4,22.85,20.4,18.4];while(west.length<30)west.push(west[3]);
  const LEDGE=[18.2,31.7,35.5,52.85,80.05,94],Wm=wall([0,16.49],[0,0]),S=wall([0,0],[53.76,0]),IN=2.6,Se=wall([53.76,0],[53.76,IN]),X=wall([53.76,IN],[80,IN]),E=wall([80,IN],[80,26.36]);
  const ledge=(g,w,y,h=.35,out=.35)=>w.bar(g,M.ledge,0,w.L,y,y+h,-.05,out);
  mosaic(mall,Wm,west,high,1.44,WEST);mosaic(mall,S,south,high,.33,SHADE);mosaic(mall,Wm,lowW,low,1.44,WEST);mosaic(mall,S,lowS,low,.33,SHADE);
  // The two ledges at 31.7 and 35.5 go on over the lower front east of the step; above them that part of the wall stands back.
  const Xl=wall([53.76,0],[80,.35]),Xs=wall([80,.35],[102.8,-.12]),EAST=["SSWSSSGSSSWSSSSWSS","WSSSSSWSSSSSSGSSWS","SWSSSSWSSSSSWSSGSS"].flatMap((r,i)=>Array(i?2:3).fill(r));
  for(const w of [Wm,S])for(const y of LEDGE)ledge(mall,w,y);
  for(const y of [52.85,80.05,94])for(const w of [Se,X])ledge(mall,w,y);
  for(const w of [Wm,S,Se,X]){
    if(w===Wm||w===S){w.pane(mall,M.band,0,w.L,32.05,35.5);w.pane(mall,M.open,0,w.L,35.85,47.9);w.pane(mall,M.band,0,w.L,47.9,52.85);}
    w.pane(mall,M.sky,0,w.L,80.4,94);}
  S.pane(mall,M.band,0,S.L,79.8,80.05);Wm.pane(mall,M.band,0,Wm.L,79.8,80.05);
  Se.pane(mall,M.band,0,Se.L,35.5,80.05);X.pane(mall,M.band,0,2.9,35.5,80.05);X.pane(mall,M.mirror,2.9,X.L,35.5,80.05);E.pane(mall,M.mirror,0,E.L-1.2,41.7,80.05);E.pane(mall,M.sky,0,E.L-1.2,80.4,94);ledge(mall,E,80.05);E.pane(mall,M.stone,E.L-1.2,E.L,41.7,94.3);
  // Three brown-grey louvred patches on the east side, one small one on the south (2025-07).
  for(const [w,u0,u1,y0,y1] of [[E,7.33,11.73,75.6,79.6],[E,17.6,20.5,73.1,75.3],[E,7.33,11.73,68.4,71.6],[X,16.1,17.6,63.7,66]])w.pane(mall,M.vent,u0,u1,y0,y1,.06);
  flat(mall,M.top,[[53.76,0],[80,.35],[80,IN],[53.76,IN]],35.86);for(let i=0;i<5;i++)block(mall,M.deck,57+i*4.3,59.4+i*4.3,.6,1.9,35.86,37,true,false);

  // Rows of slits for air under the first and the third row of panes from the corner eastward (2020-11), a grey vent among the tubes (2020-01).
  for(const [y,u1] of [[29.82,13.5],[24.45,12.4]]){S.pane(mall,M.gap,4.7,u1,y,y+.44,.045);for(let i=0;i<6;i++)S.pane(mall,M.mull,4.7,u1,y+.02+i*.075,y+.045+i*.075,.075);}
  face(mall,M.slit,[[4.5,40.3],[10.7,40.3],[11.8,42.3],[3.97,42.3]].map(([u,y])=>Wm.at(u,y,.06)),[[4.5,40.3],[10.7,40.3],[11.8,42.3],[3.97,42.3]]);

  // ---- the slanting lattice: white tubes before the glass, crossing at every angle, each line measured.
  const tubes=(w,list,wide=.42)=>{for(const [a,b,c,d] of list)beam(lattice,M.lattice,w.at(a,b,.36),w.at(c,d,.36),wide);};
  tubes(Wm,[[.87,91.1,3.2,93.6],[3.2,93.5,8.9,88],[1.6,92,16.1,88.5],[2,87.4,16.1,91.1],[.87,88.2,8.45,80.5],[9.4,87.5,15.95,80.95],[2.3,87.5,16.1,87.52],[9.08,80.5,9.09,93.8],
    [0,48.8,16.3,47.6],[2.4,48.1,5.7,35.9],[3.6,48.1,16.3,44.6],[9.7,48,6.65,35.8],[14.7,47.5,8.25,35.9],[0,45,7.4,40.6],[8.9,39.8,15.6,36]]);
  tubes(S,[[0,91.4,10.6,94.1],[0,88.9,27.4,82.4],[3.4,94.1,7.2,81],[12,94.1,8.6,81],[15.95,94.1,2.6,80.7],[10.9,94.1,31.2,82.7],[20,94.1,23.3,82.2],[36,94.1,24,82.1],[39.45,94.1,36.7,83.05],[40.3,94.1,43.35,83.5],[36.7,94.1,53.7,88.4],[53.7,91.5,45.5,83.5],[53.4,94.1,51.25,84.1],[3,87.8,53.7,87.85],
    [0,47.1,32,49.1],[1.5,46.9,3.75,36.7],[2.25,45.5,9.75,45.1],[11.25,47.25,4.5,36],[15,47.25,5,36],[0,44.25,27.75,35.75],[13,47.25,16.25,35.75],[15,47,21.5,35.5],[23.25,48,10.5,35.75],[27.25,48.25,24,35.75],[13.25,35.75,29.75,39.75],[26.25,44,30.5,44.75],[30.5,44.75,53.6,37.5],[33,48,46,36],[41,36,53.6,47],[0,80.4,53.7,84.1]]);
  tubes(Se,[[.1,81,2.5,87],[2.5,81,.1,93.6],[.1,37,2.5,46]]);tubes(X,[[0,84.2,24,87],[2,94,12,85.4],[9.5,94,14.5,86],[21.8,94,18.4,81],[0,90.6,20,86.6],[14,94,19.8,86.8],[0,88.6,8,94]]);

  // ---- the stone slab at the north-west corner, plain from the pavement to the billboard, louvres let into it.
  const N1=wall([-.97,26.35],[-2.75,16.51]),R2=wall([-2.6,16.51],[5.7,16.51]),R=wall([-2.75,16.51],[0,16.49]),N=[wall([80,26.36],[54,26.32]),wall([54,26.32],[14.6,26.3]),wall([14.6,26.3],[-.97,26.35])];
  N1.pane(slab,M.stone,0,N1.L,far?0:4.12,153.6);R.pane(slab,M.stone,0,R.L,18.2,109);R2.pane(slab,M.stone,0,R2.L,109,153.6);
  for(const [w,list] of [[N1,[[.5,2.8,137.4,146.1],[.6,4.3,131.9,137.2],[.5,4.3,126.4,130.7],[.5,4.3,119.8,124.1],[.4,2.8,117.7,118.6],[4.6,7.3,117.7,118.6],[7.5,8.7,110,114.3],[7.5,9.5,102.4,106.7],[7.5,9.5,94.8,99.1],[7.5,9.5,86.5,90.8],[.5,2.6,78.5,82.8],[4.1,9.6,9.3,11.7]]],[R2,[[1.4,3.9,132.2,136.5],[1.4,3.9,126.7,131.1],[1.4,3.9,121.3,125.7],[1.4,2.7,110.3,114.8],[5.2,6.5,133.3,136.5]]]])for(const [a,b,c,d] of list)w.pane(slab,M.hole,a,b,c,d,.06);
  // North side over The Mira: mauve panels with upright stripes of blue glass (2011-10).
  N[0].pane(slab,M.mauve,0,N[0].L,0,109);N[1].pane(slab,M.mauve,0,N[1].L,0,153.6);N[2].pane(slab,M.mauve,0,N[2].L,0,153.6);
  for(const u of [3,11,19])N[0].pane(slab,M.stripe,u,u+3,30,100,.08);for(const u of [5.5,14.5,20,29.5,35])N[1].pane(slab,M.stripe,u,u+3.1,14,u>33?122:147,.08);for(const u of [2.5,9])N[2].pane(slab,M.stripe,u,u+2.6,14,u>8?112:140,.08);
  wall([54,14.9],[54,26.32]).pane(tower,M.mauve,0,11.42,109,153.6);

  // ---- behind the lattice: the louvre band with three white rails and rounded corners, a glass rail on top.
  const rim=[[.5,16.4],...turnIn(.5,.5,3.2),...turnOut(54,.5,3.2),[54,IN+.2],[79.9-3.2,IN+.4],...turnOut(79.9,IN+.4,3.2).slice(1),[79.9,26.2]];
  run(rim,(w,i,s)=>{const uv=(t,y)=>[t+s,y];w.pane(mall,M.dark,0,w.L,94.3,109,0,uv);for(const [v,h,d] of [[94.7,.5,.28],[100.3,.4,.16],[102.5,.4,.16],[108.4,.95,.38]])w.bar(mall,M.lattice,0,w.L,v,v+h,-.1,d,false);w.pane(garden,M.rail,0,w.L,109.35,110.7,.1,uv);if(!far)w.bar(garden,M.bright,0,w.L,110.68,110.75,.06,.14,false);});
  flat(garden,M.paving,[...rim,[54,26.3],[54,16.45]],109);
  // the ledge under the band: the wall below has square corners, the band round ones
  flat(mall,M.lattice,[[0,16.49],[0,0],[53.76,0],[53.76,IN],[80,IN],[80,26.36],[54,26.32],[54,16.49]],94.22);

  // ---- the tower on the terrace: rounded decks, glass set back in steps, three white frames.
  const cap=(pts,back,y,m,up)=>flat(tower,m,[...pts,[pts.at(-1)[0],back],[pts[0][0],back]],y,up);
  const deck=(pts,y0,y1,back,m,under=M.soffit)=>{run(pts,(w,i,s)=>w.pane(tower,m,0,w.L,y0,y1,0,(t,y)=>[t+s,y-y0]));cap(pts,back,y1,M.top,true);cap(pts,back,y0,under,false);};
  const railing=(pts,y)=>run(pts,(w,i,s)=>{w.pane(tower,M.rail,0,w.L,y,y+1.15,-.12,(t,v)=>[t+s,v]);if(!far)w.bar(tower,M.bright,0,w.L,y+1.12,y+1.2,-.17,-.07,false);});
  const storey=(pts,y0,y1)=>run(pts,(w,i,s)=>w.pane(tower,M.tower,0,w.L,y0,y1,0,(t,y)=>[t+s,(y-y0)*4.2/(y1-y0)]));
  // Sixteenth floor: a dark wall far back, white columns up to the deck or to the glass storey over them (2011-02, 2015-01).
  run([[5.8,16.5],[5.8,8],[20,8],[20,6.4],[41,6.4],[41,13.8],[53.6,13.8],[53.6,15]],w=>w.pane(garden,M.black,0,w.L,109,120));
  for(const [a,y] of [[7.5,120.1],[14,120.1],[22.8,120.1],[31.5,113.3],[40.3,113.3],[52.4,113.3]])block(garden,M.pale,a-.66,a+.66,2.65,3.97,109,y,false,false);
  storey([[25,9],[25,3],[53.8,3],[53.8,14.9]],114.4,120.1);deck([[24.6,9],[24.6,2.7],[54,2.7],[54,14.9]],113.3,114.4,14.9,M.deck);
  const B=[[.3,15.2],...turnIn(.3,.2,6),[54.4,.2],[54.4,15]];deck(B,120.1,121.9,15.2,M.lip);railing(B,121.9);
  storey([[2.6,15],...turnIn(2.6,4,4.5),[53.8,4],[53.8,14.9]],121.9,126);
  const A=[[2.2,15],...turnIn(2.2,3.4,5),[53.9,3.4],[53.9,15]];deck(A,126,127.9,15,M.deck);railing(A.slice(0,-1),127.9);
  // Balconies between slab and first frame, one above the other and a little further back; east of the third frame the floors come forward.
  for(const [y0,y1,y2,t] of [[127.9,132.1,133.9,8.5],[133.9,138.3,140.3,9.3],[140.3,144.4,147.4,10]]){
    storey([[11.5,14],[11.5,t+1.6],[35.2,t+1.6]],y0,y1);deck([[11,14],...turnIn(11,t-.6,3.4),[35.4,t-.6]],y1,y2,15,M.deck);
    storey([[35,14],...turnIn(35,3.9,3.4),[53.8,3.9],[53.8,14.9]],y0,y1);deck([[34.8,14],...turnIn(34.8,3.7,3.5),[54,3.7],[54,15]],y1,y2,15,M.deck);
    if(y0>130)railing([[11.2,14],...turnIn(11.2,t-1.5,3.2),[14.1,t-1.5]],y0);}
  storey([[5.8,16.5],[5.8,8.4],[11.4,8.4],[11.4,14]],127.9,147.4);flat(tower,M.top,[[5.8,8.4],[11.4,8.4],[11.4,16.5],[5.8,16.5]],147.4);
  // The frames: a leg down to the lower deck, a beam from its head back to the slab (three to the ground, two on the roof).
  for(const a of [14.95,23.75,32.55]){block(tower,M.frame,a-.85,a+.85,4,5.8,127.9,153.6,false,false);block(tower,M.frame,a-.85,a+.85,4,18.9,150.3,153.6);}
  for(const a of [41.4,53.1]){block(tower,M.frame,a-.8,a+.8,4,5.6,147.4,153.6,false,false);block(tower,M.frame,a-.8,a+.8,4,18.9,152.4,153.6);}
  // Louvred screens round the roof, the plant between the beams: cooling towers with pairs of fans (aerial views).
  run([[12,14],[12,11.5],[35,11.5],[35,5.4],[53.4,5.4],[53.4,25]],w=>{w.pane(roof,M.dark,0,w.L,147.4,152.4);});flat(roof,M.top,[[5.8,8.4],[12,8.4],[12,11.5],[35,11.5],[35,4],[54,4],[54,26.3],[5.8,26.3]],147.42);
  wall([0,26],[54,26]).pane(slab,M.stone,0,54,147.4,153.6);
  // The top of the slab: the broad west end under the billboard, and the thin wall along the north edge.
  flat(slab,M.stone,[[-2.75,16.51],[5.8,16.51],[5.8,26.3],[-.97,26.35]],153.6);flat(slab,M.stone,[[5.8,26],[54,26],[54,26.32],[5.8,26.3]],153.6);wall([5.8,16.51],[5.8,26.3]).pane(slab,M.stone,0,9.79,147.4,153.6);
  // Five cooling towers of two fans, one to a bay and two in the east bay; two curved screens at the west end (Lands Department orthophoto).
  const COOL=[[18.3,11.1],[27,11.1],[35.9,11.1],[46.2,7.1],[44.9,14.4]];for(const [a,t] of COOL)block(roof,M.deck,a-2.95,a+2.95,t-2.75,t+2.75,147.4,151.6,true,false);
  for(const [a,R] of [[12.6,3.4],[10.4,4.4]]){const q=range(far?4:9,i=>{const k=i/(far?3:8)*Math.PI/2;return [a-R*Math.sin(k)+.6,17-R*2.6*Math.cos(k)];});run(q,w=>w.pane(roof,M.dark,0,w.L,147.4,151.2));run([...q].reverse(),w=>w.pane(roof,M.dark,0,w.L,147.4,151.2,.12));}
  // Steel bars over the south edge of the roof.
  const top=wall([33.4,4.3],[53.9,4.3]);top.bar(roof,M.frame,0,top.L,153.2,153.5,-.3,0);if(!far)for(let u=1;u<top.L;u+=1.6)top.bar(roof,M.bright,u,u+.14,147.4,153.2,-.3,-.16,true,false);

  // ---- the billboard: a truss 7 m deep and 55.7 m long, 155.6 to 168.7. Its picture changes; ours is our own.
  // Advertisements, drawn by us: the real ones change. Twelve layouts with light and shade, made to pass for photographs from the road.
  const rnd=hk.rng("the-one-cloths"),mixc=(c,x0,y0,x1,y1,...q)=>{const g=c.createLinearGradient(x0,y0,x1,y1);q.forEach((v,i)=>g.addColorStop(i/(q.length-1),v));return g;},ball=(c,x,y,r,...q)=>{const g=c.createRadialGradient(x-r*.3,y-r*.35,r*.05,x,y,r);q.forEach((v,i)=>g.addColorStop(i/(q.length-1),v));c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();};
  // rows of small print: blocks as long as words, no letters
  const lines=(c,x,y,w,h,n,ink)=>{c.save();c.globalAlpha*=.85;c.fillStyle=ink;for(let i=0;i<n;i++){const q=h/n*(i?.42:.62),end=x+w*(i?.55+.45*rnd():1);for(let u=x;u<end-q*.5;){const l=Math.min(end-u,q*(.8+2.2*rnd()));c.fillRect(u,y+i*h/n,l*.86,q);u+=l+q*.25;}}c.restore();};
  const PALE=[["#26313c","#d8c39a"],["#e6ddd0","#8a4b3a"],["#7d2330","#ecd9c6"],["#c9b79c","#4a3a30"],["#d8dcdf","#50606c"],["#2f4a44","#dfe2d2"],["#b98463","#f3e6d6"],["#1c1a1f","#c9a15a"]];
  function cloth(c,x,y,w,h,kind=Math.floor(rnd()*12),[a,b]=PALE[Math.floor(rnd()*PALE.length)]){
    const m=Math.min(w,h),X=f=>x+w*f,Y=f=>y+h*f,shape=(col,...q)=>{c.fillStyle=col;c.beginPath();q.forEach(([u,v],i)=>i?c.lineTo(X(u),Y(v)):c.moveTo(X(u),Y(v)));c.fill();},oval=(col,u,v,ru,rv,t=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(X(u),Y(v),m*ru,m*rv,t,0,7);c.fill();};
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=mixc(c,x,y,x+w*.4,y+h,a,a,b);c.globalAlpha=1;c.fillRect(x,y,w,h);c.fillStyle="rgba(0,0,0,.10)";
    if(kind===0){ // a head against the light, satin round the shoulders
      const hx=X(.62),hy=Y(.40);ball(c,hx+m*.2,hy,m*.8,"rgba(255,238,220,.75)","rgba(255,238,220,0)");c.fillStyle=mixc(c,hx-m*.05,0,hx+m*.2,0,"#8a5440","#d9a482","#f3d2b6");c.fillRect(hx-m*.06,hy+m*.12,m*.15,m*.25);c.beginPath();c.ellipse(hx+m*.05,hy+m*.03,m*.15,m*.2,.12,0,7);c.fill(); // she looks away from us into the light
      c.fillStyle=mixc(c,hx-m*.25,hy-m*.2,hx+m*.18,hy+m*.1,"#160d0c","#3b231d","#7a4a35");c.beginPath();c.ellipse(hx-m*.04,hy-m*.03,m*.185,m*.225,-.1,0,7);c.fill();c.beginPath();c.ellipse(hx-m*.17,hy+m*.13,m*.10,m*.085,.3,0,7);c.fill();
      c.fillStyle=mixc(c,x,Y(.7),x+w,Y(1),"#f2dcc6","#b98864","#f4e3cf","#a9764f");c.beginPath();c.moveTo(X(.2),Y(1));c.quadraticCurveTo(X(.42),Y(.72),hx-m*.08,hy+m*.33);c.quadraticCurveTo(hx,hy+m*.40,hx+m*.10,hy+m*.33);c.quadraticCurveTo(X(.88),Y(.74),X(1.02),Y(1));c.fill();lines(c,X(.06),Y(.16),w*.24,h*.2,3,"#fff6ea");
    }else if(kind===1){ // a leather bag on a plain ground
      ball(c,X(.55),Y(.6),m*.8,"rgba(255,255,255,.28)","rgba(255,255,255,0)");oval("rgba(0,0,0,.35)",.55,.87,.34,.05);c.lineWidth=m*.035;c.strokeStyle="#5d3a30";c.beginPath();c.ellipse(X(.55),Y(.42),m*.16,m*.2,0,3.1,6.3);c.stroke();c.fillStyle=mixc(c,X(.3),Y(.4),X(.8),Y(.85),"#b0806c","#8e5c4c","#613a30");c.beginPath();c.moveTo(X(.55)-m*.27,Y(.42));c.lineTo(X(.55)+m*.27,Y(.42));c.lineTo(X(.55)+m*.32,Y(.86));c.lineTo(X(.55)-m*.32,Y(.86));c.fill();
      c.strokeStyle="rgba(40,20,14,.4)";c.lineWidth=m*.008;for(let i=1;i<6;i++){c.beginPath();c.moveTo(X(.55)-m*.29,Y(.42+.073*i));c.lineTo(X(.55)+m*.29,Y(.42+.073*i));c.stroke();}c.fillStyle="#d8b56a";c.fillRect(X(.55)-m*.03,Y(.58),m*.06,m*.05);lines(c,X(.3),Y(.1),w*.4,h*.1,1,"#f4efe4");
    }else if(kind===2){ // a dial and its strap, standing at a slant
      c.save();c.translate(X(.36),Y(.5));c.rotate(.22);const q=m*.33;c.fillStyle=mixc(c,-q*.5,0,q*.5,0,"#8e979f","#e9edef","#7b848c");c.fillRect(-q*.48,-h,q*.96,2*h);c.strokeStyle="rgba(50,60,70,.35)";c.lineWidth=q*.03;for(let i=-9;i<10;i++){c.beginPath();c.moveTo(-q*.48,i*q*.28);c.lineTo(q*.48,i*q*.28);c.stroke();}ball(c,0,0,q*1.02,"#f2f4f5","#b3bbc2","#69737c");ball(c,0,0,q*.84,"#3d5f8c","#152c4b","#0b1626");c.strokeStyle="#eef2f4";for(let i=0;i<12;i++){const t=i*Math.PI/6;c.lineWidth=q*(i%3?.03:.06);c.beginPath();c.moveTo(Math.cos(t)*q*.6,Math.sin(t)*q*.6);c.lineTo(Math.cos(t)*q*.74,Math.sin(t)*q*.74);c.stroke();}c.lineWidth=q*.055;for(const [t,l] of [[-.9,.42],[-2.3,.6]]){c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(t)*q*l,Math.sin(t)*q*l);c.stroke();}c.restore();lines(c,X(.68),Y(.4),w*.24,h*.2,2,b);
    }else if(kind===3){ // dishes from above on a dark table
      c.fillStyle=mixc(c,x,y,x+w,y+h,"rgba(0,0,0,.05)","rgba(0,0,0,.45)");c.fillRect(x,y,w,h);for(const [u,v,q,t] of [[.42,.52,.40,0],[.86,.2,.22,1],[.9,.84,.24,2],[.04,.9,.2,1]]){oval("rgba(0,0,0,.3)",u+.02,v+.04,q,q);ball(c,X(u),Y(v),m*q,"#fbf8f2","#ded6c8","#9c9284");ball(c,X(u),Y(v),m*q*.78,"#f3ece0","#cfc3b0");for(let i=0;i<26;i++){const k=rnd()*6.3,d=Math.sqrt(rnd())*q*.62;ball(c,X(u)+m*d*Math.cos(k),Y(v)+m*d*Math.sin(k),m*q*(.10+.14*rnd()),["#f0b765","#d9682f","#7d9a3c"][(t+i)%3],["#a8501f","#8b2f1c","#42601f"][(t+i)%3]);}}
    }else if(kind===4){ // towers at dusk with their windows lit
      c.fillStyle=mixc(c,0,y,0,y+h,a,b,"#f0a56a");c.fillRect(x,y,w,h);for(let k=0;k<2;k++)for(let u=0;u<1;){const l=.03+.05*rnd(),t=.35+.45*rnd()+.1*k;c.fillStyle=k?"#120f1e":"#33254a";c.fillRect(X(u),Y(t),w*l,h);if(k){for(let i=0;i<8;i++)for(let j=0;j<3;j++)if(rnd()<.5){c.fillStyle="#ffd58e";c.fillRect(X(u+l*(.15+.28*j)),Y(t+.03+i*.05),w*l*.14,h*.018);}}u+=l;}lines(c,X(.3),Y(.14),w*.42,h*.26,2,"#fbf3ff");
    }else if(kind===5){ // folds of cloth and two flasks
      for(let i=0;i<14;i++){const u=i/14;c.fillStyle=mixc(c,X(u),0,X(u+.09),0,"rgba(255,255,255,.35)","rgba(255,255,255,0)","rgba(70,20,10,.28)");c.beginPath();c.moveTo(X(u),y);c.bezierCurveTo(X(u+.1),Y(.3),X(u-.06),Y(.7),X(u+.05),Y(1));c.lineTo(X(u+.13),Y(1));c.bezierCurveTo(X(u+.03),Y(.7),X(u+.18),Y(.3),X(u+.09),y);c.fill();}for(const [u,q] of [[.62,1],[.8,.72]]){c.fillStyle=mixc(c,X(u)-m*.1*q,0,X(u)+m*.1*q,0,"#7a4a1e","#f6d9a0","#8d5a28");c.fillRect(X(u)-m*.1*q,Y(.9)-m*.42*q,m*.2*q,m*.42*q);c.fillStyle="#2b211b";c.fillRect(X(u)-m*.045*q,Y(.9)-m*.56*q,m*.09*q,m*.14*q);}lines(c,X(.07),Y(.2),w*.36,h*.26,3,"#fffaf2");
    }else if(kind===6){ // paper with print, a ring and a band
      c.fillStyle=a;c.fillRect(x,y,w,h);c.strokeStyle=b;c.lineWidth=m*.03;c.beginPath();c.arc(X(.5),Y(.32),m*.17,0,7);c.stroke();c.beginPath();for(let i=0;i<4;i++){c.moveTo(X(.5)-m*.1,Y(.32)+m*(-.075+.05*i));c.lineTo(X(.5)+m*.1,Y(.32)+m*(-.075+.05*i));}c.stroke();lines(c,X(.16),Y(.58),w*.68,h*.28,3,b);c.fillStyle=b;c.fillRect(x,Y(.95),w,h*.05);
    }else if(kind===7){ // a dining room with lamps out of focus
      c.fillStyle=mixc(c,0,y,0,y+h,a,"#8a5a34","#2b1a12");c.fillRect(x,y,w,h);for(let i=0;i<16;i++)ball(c,X(rnd()),Y(.08+.36*rnd()),m*(.03+.07*rnd()),"rgba(255,232,180,.95)","rgba(255,190,100,.35)","rgba(255,180,90,0)");for(let i=0;i<5;i++){const u=.02+.21*i,v=.62+.08*(i%2);oval("#e9dcc6",u+.08,v,.16,.045);shape("#5d3a26",[u-.02,v+.02],[u+.05,v+.02],[u+.05,v+.3],[u-.02,v+.3]);shape("#c9b08a",[u+.05,v+.02],[u+.11,v+.02],[u+.12,v+.3],[u+.04,v+.3]);}
    }else if(kind===8){ // six tiles, a bird on each
      const tone=["#e2a92f","#d9534a","#3f7fb4","#4f9a78","#efe6d4","#8a5aa8"];for(let i=0;i<6;i++){const u=x+w*(i%3)/3,v=y+h*Math.floor(i/3)/2,q=Math.min(w/3,h/2);c.fillStyle=tone[i];c.fillRect(u,v,w/3,h/2);ball(c,u+w/6,v+h*.32,q*.34,"#fff","#e8e4da","#b7b2a6");ball(c,u+w/6+q*.1,v+h*.17,q*.18,"#fff","#dedacf");c.fillStyle=tone[(i+1)%6];c.beginPath();c.moveTo(u+w/6+q*.24,v+h*.15);c.lineTo(u+w/6+q*.42,v+h*.18);c.lineTo(u+w/6+q*.24,v+h*.2);c.fill();c.fillStyle="#222";c.fillRect(u+w/6+q*.12,v+h*.145,q*.045,q*.045);}
    }else if(kind===9){ // hills over water, a big pale sun
      c.fillStyle=mixc(c,0,y,0,y+h,a,b,"#fbe6d6");c.fillRect(x,y,w,h);ball(c,X(.2),Y(.42),h*.36,"#fff6ea","#9fe0ea","#e59ad0");for(let k=0;k<3;k++){c.fillStyle=["rgba(120,90,150,.45)","rgba(90,70,130,.5)","rgba(60,50,100,.55)"][k];c.beginPath();c.moveTo(x,y+h);for(let i=0;i<=20;i++)c.lineTo(X(i/20),Y(.72+.07*k-.10*Math.sin(i*.7+k*2)*Math.sin(i*.31+k)));c.lineTo(x+w,y+h);c.fill();}lines(c,X(.56),Y(.26),w*.36,h*.3,2,"#6b2f62");
    }else if(kind===10){ // cut-out shapes
      c.fillStyle=mixc(c,x,y,x+w,y+h,a,a);c.fillRect(x,y,w,h);for(const [u,v,q] of [[.5,.36,.24],[.12,.12,.13],[.9,.2,.12],[.08,.72,.11],[.92,.8,.14],[.3,.96,.1]]){c.fillStyle=b;c.beginPath();for(let i=0;i<=24;i++){const t=i/24*6.283,d=m*q*(1+.09*Math.sin(t*3+u*9)+.05*Math.sin(t*5+v*7));c.lineTo(X(u)+d*Math.cos(t),Y(v)+d*Math.sin(t));}c.fill();}c.fillStyle=a;for(let i=0;i<3;i++)c.fillRect(X(.5)-m*.10,Y(.36)+m*(-.08+.065*i),m*(.2-.05*i),m*.035);lines(c,X(.26),Y(.66),w*.48,h*.16,2,b);
    }else{ // leaves in low light
      for(let i=0;i<22;i++){const u=rnd(),v=rnd(),t=rnd()*6.3,q=m*(.12+.16*rnd());c.save();c.translate(X(u),Y(v));c.rotate(t);c.fillStyle=mixc(c,-q,0,q,0,"rgba(20,60,50,.8)","rgba(120,170,120,.7)");c.beginPath();c.ellipse(0,0,q,q*.26,0,0,7);c.fill();c.restore();}c.strokeStyle=b;c.lineWidth=m*.02;c.strokeRect(X(.2),Y(.2),w*.6,h*.6);c.fillStyle="rgba(15,30,35,.45)";c.fillRect(X(.2),Y(.2),w*.6,h*.6);lines(c,X(.29),Y(.36),w*.42,h*.3,3,b);
    }
    // light from one side, two soft creases, a dark seam
    c.fillStyle=mixc(c,x,y,x+w,y+h,"rgba(255,255,255,.16)","rgba(255,255,255,0)","rgba(0,0,0,.20)");c.fillRect(x,y,w,h);for(const f of [.31+.1*rnd(),.66+.1*rnd()]){c.fillStyle=mixc(c,0,Y(f),0,Y(f+.03),"rgba(255,255,255,.12)","rgba(0,0,0,.12)");c.fillRect(x,Y(f),w,h*.03);}
    c.restore();c.fillStyle="rgba(30,28,26,.5)";c.fillRect(x,y+h-1.5,w,1.5);c.fillRect(x+w-1.5,y,1.5,h);
  }
  const at0=[-1.85,19.1],at1=[-.53,25.96],L=55.7,BS=wall(at0,[at0[0]+L,at0[1]]),BN=wall([at1[0]+L,at1[1]],at1),BW=wall(at1,at0),BE=wall([at0[0]+L,at0[1]],[at1[0]+L,at1[1]]);
  const shine=[];                                                  // lettering and lit pictures: brighter at night
  const pic=(g,w,u0,u1,y0,y1,d,W_,H_,paint,more={})=>{const map=hk.canvas(W_,H_,paint),m=new T.Mesh(new T.PlaneGeometry(u1-u0,y1-y0),std("#fff",.6,0,{map,...more}));if(more.emissive){m.material.emissiveMap=map;shine.push([m.material,"#ffffff",more.transparent?1.5:Math.max(.55,2.2*more.emissiveIntensity)]);}m.position.set(...w.at((u0+u1)/2,(y0+y1)/2,d));m.rotation.y=w.turn;m.userData.sign=true;g.add(m);return m;};
  const hoard=(c,w,h)=>{cloth(c,0,0,w,h,4,["#2b2350","#c4557a"]);const g=c.createLinearGradient(0,0,w*.5,0);g.addColorStop(0,"rgba(250,246,255,.95)");g.addColorStop(.7,"rgba(250,246,255,.85)");g.addColorStop(1,"rgba(250,246,255,0)");c.fillStyle=g;c.fillRect(0,0,w*.5,h);const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,"#7a4fb0");q.addColorStop(1,"#d2517c");c.fillStyle=q;c.beginPath();c.arc(w*.10,h*.5,h*.3,0,7);c.arc(w*.10,h*.5,h*.17,0,7,true);c.fill();lines(c,w*.2,h*.3,w*.22,h*.4,3,"#4a3a72");};
  BS.bar(roof,M.steel,0,BS.L,155.4,168.7,-.3,-.02);pic(roof,BS,.15,BS.L-.15,155.7,168.55,.14,1024,240,hoard,{emissive:"#ffffff",emissiveIntensity:.12});
  // the back towards The Mira is bare steel (2011-10)
  for(const y of [155.6,160,164.4,168.6])beam(roof,M.steel,BN.at(0,y),BN.at(BN.L,y),.26);for(let i=0;i<=10;i++)beam(roof,M.steel,BN.at(i*BN.L/10,155.5),BN.at(i*BN.L/10,168.7),.22);for(let i=0;i<10;i++)beam(roof,M.steel,BN.at((i+i%2)*BN.L/10,155.6),BN.at((i+1-i%2)*BN.L/10,168.6),.18);
  for(const w of [BW,BE]){for(const u of [.15,w.L/2,w.L-.15])beam(roof,M.steel,w.at(u,155.5),w.at(u,168.7),.26);for(let i=0;i<=5;i++){const y=155.6+i*2.6;beam(roof,M.steel,w.at(0,y),w.at(w.L,y),.2);if(i<5)beam(roof,M.steel,w.at(i%2?0:w.L,y),w.at(i%2?w.L:0,y+2.6),.16);}}
  if(!far)for(let u=5.5;u<L-2;u+=5.6)for(const y of [155.7,168.5]){beam(roof,M.steel,BS.at(u,y,-.3),BS.at(u,y,-6.8),.2);if(y<160)beam(roof,M.steel,BS.at(u,y,-.3),BS.at(u,y+12.7,-6.8),.16);}
  for(let u=3;u<L;u+=7)for(const w of [BS,BN])w.bar(roof,M.bright,u-.3,u+.3,150.5,155.5,-.7,-.1,true,false);
  // The window-cleaning cradle's arm on top.
  beam(roof,M.bright,P(8,168.7,22),P(8,170.6,22),.5);beam(roof,M.bright,P(2,170.7,20.5),P(14,170.4,22.5),.55);

  // ---- the sign box on the corner of Nathan Road (2021-09).
  // louvres stand proud of the wall: a solid tray behind them closes their ends, top and underside
  const vent=(g,w,a,b,y0,y1,d,m=M.blade)=>{w.pane(g,m,a,b,y0,y1,d);w.bar(g,m===M.blade?M.trim:M.mull,a,b,y0+.01,y1-.01,-.1,d-.035,true,true);};
  const C=wall([-4.48,7.98],[-6,.03]),CS=wall([-6,.03],[0,0]),CN=wall([-.1,7.96],[-4.48,7.98]),BAY=wall([-.12,14.28],[-.1,7.96]),KS=wall([-3.16,14.35],[-.12,14.28]),K=wall([-2.75,16.51],[-3.16,14.35]);
  for(const w of [C,CS,CN]){w.pane(corner,M.clear,0,w.L,12.85,17.8,0,(t,y)=>[t,y]);w.pane(corner,M.spandrel,0,w.L,11.95,12.85);vent(corner,w,0,w.L,9.75,12,.12,w===CS?M.blade:M.bladeW);if(far||w!==C)w.pane(corner,w===CS?M.black:M.lounge,0,w.L,5.95,9.8);w.pane(corner,M.flute,0,w.L,4.4,5.95,.06);w.bar(corner,M.ledge,0,w.L,17.75,18.25,-.1,.35);
    const n=w===C?6:w===CS?4:3,m=w===CS?M.trim:M.mull,q=w===CS?.05:.032,z=w===CS?.2:.1;for(let i=0;i<=n;i++){const u=Math.min(w.L-.05,Math.max(.05,w.L*i/n));for(const [y0,y1] of [[4.4,9.75],[12,17.8]])w.bar(corner,m,u-q,u+q,y0,y1,0,z,true,false);}for(const y of [4.4,5.95,7.35,12.85,14.6,17.1])w.bar(corner,m,0,w.L,y-q,y+q,0,z*.6,false);}
  flat(corner,M.top,[[-6,.03],[0,0],[0,7.96],[-4.48,7.98]],18.2);flat(corner,M.soffit,[[-6,.03],[0,0],[0,7.96],[-4.48,7.98]],4.4,false);
  // Glass over the entrance bay, a deep porch 9 m high under it with a shop window at its back.
  BAY.pane(corner,M.lounge,0,BAY.L,11.3,17.8);vent(corner,BAY,0,BAY.L,9.05,11.3,.05,M.bladeW);BAY.bar(corner,M.ledge,0,BAY.L,17.75,18.25,-.1,.3);for(let i=1;i<4;i++)BAY.bar(corner,M.mull,i*1.58-.03,i*1.58+.03,11.3,17.8,0,.08,true,false);
  for(const w of [K,KS])w.pane(corner,M.stone,0,w.L,far?0:4.15,18.2);KS.pane(corner,M.hole,.3,KS.L-.3,9.3,12.2,.06);flat(corner,M.top,[[-3.16,14.35],[0,14.28],[0,16.5],[-2.75,16.51]],18.2);
  const PB=wall([5,14.28],[5,7.96]),PN=wall([-.12,14.28],[5,14.28]),PS=wall([5,7.96],[-.1,7.96]);
  PB.pane(corner,M.spandrel,0,PB.L,4.15,5.4);PB.bar(corner,M.portalB,0,PB.L,3.72,4.15,-.1,.06,false);PB.pane(corner,M.warm,0,PB.L,5.4,9.05);PN.pane(corner,M.stone,0,PN.L,4.2,9.05);PS.pane(corner,M.black,0,PS.L,4.4,9.05);PS.bar(corner,M.trim,0,PS.L,4.28,4.5,-.12,.05);flat(corner,M.soffit,[[-.1,7.96],[5,7.96],[5,14.28],[-.12,14.28]],9.05,false);
  // The sign, in solid letters standing off the louvres: strokes traced from 2020-01 with the box's corners as a frame, in
  // metres from the lower left. The rising stroke of the h runs on into the bow over the O. Red capitals beside it.
  M.name=std("#e6e8e8",.45,.1,{emissive:"#ffffff",emissiveIntensity:.10});M.nameR=std("#cf3158",.5,0,{emissive:"#d0305a",emissiveIntensity:.22});M.nameS=std("#8d9294",.5,.3);M.nameRS=std("#a02a48",.55);
  shine.push([M.name,"#ffffff",1.5],[M.nameR,"#ff3a62",1.25]);
  const STROKES=[[.10,[[.80,1.72],[.73,1.88],[.74,2.01],[.9,2.03],[1.2,1.99],[1.56,1.97],[1.94,2.03],[2.28,2.19]]],[.15,[[1.56,1.95],[1.41,1.55],[1.21,1.10],[1,.79],[.72,.62],[.42,.73],[.26,1.02],[.23,1.28],[.36,1.45]]],
    [.16,[[3.98,2.56],[3.93,2.86],[3.73,3.12],[3.37,3.30],[2.99,3.27],[2.65,3.04],[2.36,2.71],[2.14,2.36],[2,1.98],[1.88,1.51],[1.74,1.04],[1.62,.62]]],[.13,[[1.68,.80],[1.87,1.20],[2.09,1.45],[2.27,1.48],[2.23,1.22],[2.09,.90],[2.04,.66],[2.15,.55],[2.32,.68],[2.48,.9]]],[.11,[[2.46,.9],[2.68,1.02],[2.82,1.17],[2.77,1.31],[2.62,1.27],[2.51,1.04],[2.48,.79],[2.57,.60],[2.75,.67],[2.93,.92]]]];
  const signs=(g,w,u0,y0,k,d0,d1)=>{
    const q=([x,y],d)=>w.at(u0+x*k,y0+y*k,d),solid=(m,ms,pts,round=pts.map(()=>true))=>{face(g,m,pts.map(p=>q(p,d1)));if(!far)pts.forEach((p,i)=>{const n=pts[(i+1)%pts.length];if(round[i])face(g,ms,[q(p,d0),q(n,d0),q(n,d1),q(p,d1)]);});};
    for(const [wide,pts] of STROKES){const n=far?1:5,P_=i=>pts[Math.max(0,Math.min(pts.length-1,i))],c=[];
      for(let i=0;i<pts.length-1;i++)for(let j=0;j<n;j++){const t=j/n,[a,b,e,f]=[P_(i-1),P_(i),P_(i+1),P_(i+2)];c.push([0,1].map(h=>.5*(2*b[h]+(e[h]-a[h])*t+(2*a[h]-5*b[h]+4*e[h]-f[h])*t*t+(3*b[h]-a[h]-3*e[h]+f[h])*t*t*t)));}
      c.push(pts.at(-1));const side=c.map((p,i)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,h=wide/2*Math.min(1,.55+.2*Math.min(i,c.length-1-i));return [[p[0]+(b[1]-a[1])/l*h,p[1]-(b[0]-a[0])/l*h],[p[0]-(b[1]-a[1])/l*h,p[1]+(b[0]-a[0])/l*h]];});
      for(let i=0;i<c.length-1;i++)solid(M.name,M.nameS,[side[i][0],side[i+1][0],side[i+1][1],side[i][1]],[true,i===c.length-2,true,!i]);}
    const n=far?14:36,o=(i,rx,ry)=>[3.65+rx*Math.cos(i*2*Math.PI/n),1.29+ry*Math.sin(i*2*Math.PI/n)];for(let i=0;i<n;i++)solid(M.nameR,M.nameRS,[o(i,.52,.58),o(i,.73,.81),o(i+1,.73,.81),o(i+1,.52,.58)],[false,true,false,true]);
    for(const [a,b,c,d] of [[4.43,4.64,.51,2.07],[5.32,5.53,.51,2.07],[5.65,5.88,.51,2.11],[5.88,6.43,.51,.76],[5.88,6.40,1.25,1.49],[5.88,6.41,1.86,2.11]])solid(M.nameR,M.nameRS,[[a,c],[b,c],[b,d],[a,d]]);
    solid(M.nameR,M.nameRS,[[4.64,2.07],[4.64,1.71],[5.32,.51],[5.32,.87]]);
  };
  signs(corner,C,.7,9.5,1,.34,.66);

  // ---- Granville Road under the first ledge: a pale frame 21.5 m long, then glass; louvres as one band to the far end.
  const G1=21.5,long=S.L,look=hk.rng("the-one-bays"),glaze=(g,w,a,b,y0,y1)=>{for(let u=a;u<b-.01;){const e=Math.min(b,u+STEP*(1+Math.floor(look()*3))),q=look();w.pane(g,q<.34?M.shut:q<.62?M.veil:q<.86?M.clear:M.lit,u,e,y0,y1);u=e;}};
  glaze(street,S,0,long,12.6,18.2);S.pane(street,M.spandrel,0,long,12,12.6,.03);vent(street,S,0,long,9.8,12,.14);S.pane(street,M.black,0,long,4.4,9.8);for(const y of [4.4,6.9,12.6,14.6,17])S.bar(street,M.trim,0,long,y-.05,y+.05,0,.14,false);for(let u=1.18;u<=long;u+=STEP)S.bar(street,M.trim,u-.05,u+.05,u<G1?4.4:12,u<G1?9.8:18.1,0,.3,true,false);if(!far)for(let u=1.18;u<=G1;u+=STEP)S.bar(street,M.trim,u-.05,u+.05,12,18.1,0,.3,true,false);
  mosaic(mall,Xl,EAST,[31.6,29.7,27.8,25.9,24,22.1,20.2,18.4],1.1);
  glaze(street,Xl,0,Xl.L,11.4,18.2);vent(street,Xl,0,Xl.L,10.1,11.4,.1);Xl.pane(street,M.black,0,Xl.L,4.6,10.1);
  for(const w of [Xl,Xs]){for(const y of [31.7,35.5])w.bar(annex,M.ledge,0,w.L,y,y+.35,-.05,.6);w.pane(annex,M.band,0,w.L,32.05,35.5);w.bar(annex,M.ledge,0,w.L,18.0,18.45,-.05,.75);}


  // ---- the east wing on Carnarvon Road (2025-07): a glass box thrust out over a curved shopfront, a wall of advertisements.
  const V=wall([102.8,-.12],[102.8,6.39]),Vs=wall([102.8,6.39],[104.07,6.46]),Y0=wall([104.07,6.46],[104.12,13.1]),SLOT=wall([104.12,13.1],[104.12,14.9]),AD=wall([104.12,14.9],[104.2,26.2]),NN=wall([104.2,26.2],[80,26.36]);
  const EAST_={B:M.blueE};
  const e9=[31.6,29.7,27.8,25.9,24,22.1,20.2,18.4];
  mosaic(annex,Xs,EAST.map(r=>r.slice(5)+r.slice(0,5)),e9,1.2,EAST_);mosaic(annex,V,["BGBBG","BBWGB","BBWGB","WWWGG","BWGBB","BBGWB","BBGWB"],e9,1.5,EAST_);mosaic(annex,Vs,["G","W","B","B","W","G","B"],e9,1.2,EAST_);mosaic(annex,Y0,["BWGBB","GGBWB","BGBBW","WGWGB","BWWGB","BGBBW","BGBWB"],e9,1.5,EAST_);
  for(const w of [V,Vs,Y0]){for(const y of [31.7,35.5])w.bar(annex,M.ledge,0,w.L,y,y+.35,-.05,.6);w.pane(annex,M.band,0,w.L,32.05,35.5);w.bar(annex,M.ledge,0,w.L,18.0,18.45,-.05,.75);}
  for(const w of [Xs,V,Vs,Y0]){glaze(annex,w,0,w.L,12.9,18.0);w.pane(annex,M.spandrel,0,w.L,11.3,12.9);for(const y of [12.9,15.5])w.bar(annex,M.trim,0,w.L,y-.04,y+.04,0,.1,false);w.bar(annex,M.steel,0,w.L,11.2,11.36,-.05,.06);}
  // The two top floors stand back behind a terrace with a glass rail.
  const up=[[80,3.4],[98.6,3.4],[98.6,6.5],[104.07,6.5],[104.1,13.1]];run(up,(w,i,s)=>{w.pane(annex,M.band,0,w.L,35.85,41.4,0,(t,y)=>[t+s,y]);w.bar(annex,M.ledge,0,w.L,41.4,41.8,-.05,.15);});
  flat(annex,M.paving,[[80,.35],[102.8,-.12],[102.8,6.45],[104.07,6.46],[104.07,7],[80,7]],35.86);for(const w of [Xs,V])w.pane(annex,M.rail,0,w.L,35.86,37.1,-.1);
  flat(annex,M.ivy=std("#4d6b4e",.95),[[80,3.4],[98.6,3.4],[98.6,6.5],[104.07,6.5],[104.2,26.2],[80,26.3]],41.7);NN.pane(annex,M.stone,0,NN.L,0,42.6);AD.pane(annex,M.stone,0,AD.L,0,41.7);
  SLOT.pane(annex,M.open,0,SLOT.L,0,42.1,-.25);for(const u of [.05,.9,1.75])SLOT.bar(annex,M.trim,u-.05,u+.05,0,42.1,-.2,.06,true,false);for(let y=2;y<42;y+=far?4.8:2.4)SLOT.bar(annex,M.trim,0,SLOT.L,y-.05,y+.05,-.2,.08,false);
  // its roof: a sunk plant court with a pale rim, two rows of pale slats on the green floor (orthophoto)
  flat(annex,M.steel,[[87.2,15.7],[99.6,15.7],[99.6,25.5],[87.2,25.5]],41.78);for(const [a0,a1,t0,t1] of [[87,99.8,15.4,15.7],[87,99.8,25.5,25.8],[87,87.3,15.7,25.5],[99.5,99.8,15.7,25.5],[96.8,97.1,5.2,13]])block(annex,M.pale,a0,a1,t0,t1,41.7,42.9,true,false);
  for(let i=0;i<8;i++)for(const [t0,t1] of [[5.2,8],[10.2,12.8]])block(annex,M.pale,85.6+i*.98,86.05+i*.98,t0,t1,41.7,41.95,true,false);
  // The body under the box: a short flat piece, then a wall swept out in a curve to the glazed slot.
  const n=far?5:12,curve=range(n+1,i=>{const k=i/n,p=[99.75,3],c=[102.4,5.4],q=[103.7,13.1];return [0,1].map(j=>(1-k)*(1-k)*p[j]+2*k*(1-k)*c[j]+k*k*q[j]);}),body=[[80,.35],[99.75,.28],...curve],LOW=[[10.15,11.3,M.blade],[7.5,10.15,M.black],[6.4,7.5,M.spandrel],[5.1,6.4,M.lit],[4.3,5.1,M.spandrel]];
  run(body,(w,i,s)=>{for(const [a,b,m] of LOW)w.pane(annex,i&&(m===M.black||m===M.lit)?M.shopE:m,0,w.L,a,b,m===M.blade?.06:0,(t,y)=>[t+s,m===M.black?(y-a)*(i?1:1.88):m===M.lit?(y-a)*1.9:y]);if(!far&&i)w.bar(annex,M.trim,-.03,.03,4.3,10.15,0,.09,true,false);for(const y of [4.3,5.1,6.4,7.5,8.85,10.15])w.bar(annex,M.trim,0,w.L,y-.04,y+.04,0,.08,false);});
  flat(annex,M.soffit,[[80,.36],[102.8,-.12],[102.8,6.39],[104.07,6.46],[104.12,13.1],...[...curve].reverse(),[99.75,.9],[80,.9]],11.3,false);
  // the entrance storey on the same curve: clear glass, a pale portal, the name over it
  if(far)run(curve,(w,i,s)=>w.pane(annex,M.shopfront,0,w.L,0,4.3,-.4,(t,y)=>[t+s,y]));
  const D=wall(curve[Math.round(n*.36)],curve[Math.round(n*.86)]);D.bar(annex,M.portal,.2,.75,0,3.45,-.6,.55);D.bar(annex,M.portal,D.L-.75,D.L-.2,0,3.45,-.6,.55);D.bar(annex,M.portal,.2,D.L-.2,2.95,3.5,-.6,.56);signs(annex,D,(D.L-4.05)/2-.1,3.24,.61,.2,.4);
  // the corner pier with its light box, black tiles along Granville Road under a glass canopy
  const Q=wall([80,.35],[99.4,.28]),Xb=wall([78.95,.29],[80,.3]);Q.pane(street,M.tile,0,Q.L,0,4.3);Xb.pane(street,M.tile,0,Xb.L,0,4.6);block(street,M.pale,99.4,102.2,.1,1.1,0,4.3);
  {const c=wall([58,-.0],[100.6,.2]);face(street,M.rail,[c.at(0,4.75,.1),c.at(c.L,4.75,.1),c.at(c.L,4.95,2.3),c.at(0,4.95,2.3)]);c.bar(street,M.trim,0,c.L,4.88,5,2.22,2.34);for(let u=.4;u<c.L;u+=far?6.2:3.1)beam(street,M.trim,c.at(u,4.45,0),c.at(u,4.86,2.3),.12);}
// The cloths on Carnarvon Road hang in rows of one, two or three, no two alike (2017-11, 2025-07); bare stone below.
  pic(annex,AD,.9,AD.L-.05,7.6,37.2,.07,480,1320,(c,w,h)=>{let y=0;for(const [q,...row] of [[.125,[.47,6,["#f1ede6","#a03c44"]],[.53,7,["#3a2b22","#d9a05a"]]],[.10,[1,9,["#b9a5e0","#f0b9d2"]]],[.13,[1,4,["#17152a","#6a3f94"]]],[.12,[.46,6,["#d9b98c","#6b3f24"]],[.54,3,["#5b3a26","#c9682e"]]],[.145,[.42,11,["#1f4a55","#d9e6e2"]],[.58,3,["#d8c7ae","#efe7da"]]],[.17,[.40,6,["#f2f1ee","#2a2a2c"]],[.60,8,["#3f7fb4","#e2a92f"]]],[.21,[1,10,["#e7853a","#fbf3e6"]]]]){let x=0;for(const [f,k,pal] of row){cloth(c,x*w,y*h,f*w,q*h,k,pal);x+=f;}y+=q;}});
  // Five on the slab by Nathan Road: red, night blue, white, orange, white (2021-09); the lit one under them.
  pic(slab,N1,4.15,9.6,12.4,34.9,.14,320,1320,(c,w,h)=>{let y=0;for(const [q,k,pal] of [[.187,0,["#b3202c","#f3d9cf"]],[.17,11,["#1f3550","#dfe7d6"]],[.182,2,["#e9e4ea","#c33a78"]],[.18,5,["#e07a45","#fbe9da"]],[.281,10,["#f7f3ec","#e2703a"]]]){cloth(c,0,y,w,q*h,k,pal);y+=q*h;}});N1.bar(slab,M.steel,4.05,9.7,12.3,35,0,.08);
  pic(slab,N1,1.2,9.6,4.6,8.9,.1,640,328,(c,w,h)=>cloth(c,0,0,w,h,2,["#c5d2e2","#33506f"]),{emissive:"#ffffff",emissiveIntensity:.2});

  if(far){
    S.pane(street,M.shopfront,0,long,0,4.4);for(const w of [C,CS,CN])w.pane(corner,M.shopfront,0,w.L,0,4.4,-.05);N1.pane(corner,M.shopfront,.4,9.6,0,4,.02);PB.pane(corner,M.warm,0,PB.L,0,3.75);Xl.pane(street,M.shopfront,0,Xl.L,0,4.6);
  }
  face(ground,M.pave=clad.tile(std("#a2a3a2",.85),{color:"#a2a3a2",second:"#5d6063",share:.45,grout:"#54575a",size:[300,150],joint:6,bond:.5,vary:.16,gloss:.02}),[[13.6,.02,55],[-13.4,.02,52],[-13.4,.02,-55.2],[13.6,.02,-54]].reverse());

  if(!far)window.TheOneClose?.({root,group,studio:!detail,T,hk,M,P,std,face,flat,block,beam,wall,run,pic,cloth,signs,over,clad,rooms,range,STEP,S,Xl,Xs,Q,Xb,C,CS,CN,K,KS,N1,BAY,PB,V,Vs,Y0,D,AD,SLOT,curve,body,rim,B,A,COOL,turnIn,turnOut,mall,lattice,slab,corner,annex,garden,tower,roof,street,inside,ground,G1,shine,lines});

  for(const {parent,material,p,uv} of sheets.values()){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=!material.transparent;m.receiveShadow=true;if(material.transparent)m.renderOrder=2;parent.add(m);
  }
  // Night (2020-07): the name and the shops blaze, the storeys over the bay are lit through, the patterned wall stays dark.
  const night=[[M.warm,"#ffe6bd",1.1],...shine,...(root.userData.lamps??[])].map(([m,c,i])=>[m,new T.Color(c),i,m.emissive.clone(),m.emissiveIntensity]);
  delete root.userData.lamps;
  if(!far)root.userData.setPreviewView=view=>{const dark=view==="night";hk.strength.value=dark?.12:1;if(rooms)rooms.night.value=dark?1:0;for(const [m,c,i,c0,i0] of night){m.emissive.copy(dark?c:c0);m.emissiveIntensity=dark?i:i0;}};
  root.userData.detailViews={
    street:{target:[2,34,44],theta:.42,phi:1.78,distance:62,fieldOfView:78},
    corner:{target:[9,8,54],theta:.42,phi:1.62,distance:22,fieldOfView:60},
    entrance:{target:[2,3.4,48],theta:.04,phi:1.57,distance:12,fieldOfView:66},
    hall:{target:[-.8,4.6,2],theta:.05,phi:1.63,distance:15,fieldOfView:74},
    granville:{target:[13,10,25],theta:1.0,phi:1.60,distance:34,fieldOfView:66},
    carnarvon:{target:[6,13,-52],theta:2.35,phi:1.68,distance:34,fieldOfView:72},
    terrace:{target:[2,111.6,-8],theta:2.55,phi:1.36,distance:20,fieldOfView:66},
    tower:{target:[4,128,24],theta:.95,phi:1.42,distance:62,fieldOfView:52},
    north:{target:[-13,80,20],theta:-.75,phi:1.52,distance:150,fieldOfView:52},
    roof:{target:[0,130,10],theta:.8,phi:.75,span:80,frameWidth:90},
    night:{target:[6,8.5,52],theta:.30,phi:1.62,distance:26,fieldOfView:66,exposure:1.1,lightScale:[.14,.10,.16]}
  };
  hk.finish();if(!far)root.userData.afterFinish?.();delete root.userData.afterFinish;
  return root;
};
