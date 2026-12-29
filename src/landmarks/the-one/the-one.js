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
  const J=far?40:26,office={cell:[4.4,4.45],lit:.08,fill:.22,depth:7,mirror:.05,wall:[.17,.18,.19],floor:[.10,.10,.10],hang:[.9,.1,0,0]},shop={cell:[4.4,3],lit:.30,fill:.4,depth:5,shelves:0,mirror:.04,wall:[.30,.27,.22],floor:[.16,.14,.11]};
  const M={
    // The mosaic's own panes: one row and one column of the pattern to a pane.
    // no two blue panes alike: tone and depth change from one to the next (2020-01, 2020-11)
    blue:over(clad.glass(std("#1c3a78",.08,.1),{sky:"#2c5891",up:"#21559f",town:"#152745",mirror:.6,pane:[STEP,.8865],joint:J,line:"#14233f",tilt:.16,bow:.14,roofs:46,uv:true}),"panes","vec2 q_=floor(vUv/cPane.xy);outgoingLight*=mix(.62,1.32,cHash(q_+17.));"),
    white:clad.metal(std("#dfe3e9",.5,.15),{sky:"#edf1f6",town:"#c3c9d2",panel:[STEP,.8865],joint:J,line:"#5d6672",matte:.75,vary:.04,uv:true}),
    grey:clad.metal(std("#7c818b",.5,.15),{sky:"#949aa5",town:"#666b75",panel:[STEP,.8865],joint:J,line:"#3c434e",matte:.75,vary:.04,uv:true}),
    // On Granville Road, mostly in shade, the pale panes are bluer (2020-11).
    whiteS:clad.metal(std("#c3cddc",.5,.15),{sky:"#cfd9e6",town:"#a3aebd",panel:[STEP,.8865],joint:J,line:"#4d5866",matte:.7,vary:.05,uv:true}),
    greyS:clad.metal(std("#69738a",.5,.15),{sky:"#7d88a0",town:"#555e73",panel:[STEP,.8865],joint:J,line:"#353d4c",matte:.7,vary:.05,uv:true}),
    // East corner: the same panes under more open sky (2025-07).
    blueE:clad.glass(std("#355f94",.08,.1),{sky:"#6d9fd2",up:"#3f73ae",town:"#24446e",mirror:.62,pane:[STEP,.8865],joint:J,line:"#1c3050",tilt:.16,bow:.14,roofs:30,uv:true}),
    silver:clad.glass(std("#9db2c2",.08,.2),{sky:"#cfe0ea",up:"#9dbcd2",town:"#8ba0ad",mirror:.8,pane:[STEP,.8865],joint:J,line:"#5f6f7a",tilt:.10,bow:.10,roofs:30,uv:true}),
    // Glass behind the white tubes and between the ledges.
    band:lived(std("#24406b",.08,.1),"office",{...office,cell:[2.93,3.4]},{sky:"#3a6fae",up:"#2a5a9a",town:"#1f3a60",mirror:.55,pane:[STEP,1.72],joint:J,line:"#16294a",tilt:.14,bow:.12,roofs:40,uv:true}),
    open:lived(std("#3f6a90",.08,.1),"office",{...office,cell:[2.93,2.41]},{sky:"#7aaac6",up:"#4a80a8",town:"#385d79",mirror:.6,pane:[STEP,2.41],joint:J,line:"#33566f",tilt:.12,bow:.12,roofs:30,uv:true}),
    sky:lived(std("#33608c",.08,.1),"office",{...office,cell:[2.93,2.27]},{sky:"#5f97c0",up:"#356f9f",town:"#2f5474",mirror:.6,pane:[STEP,2.267],at:[0,80.4],joint:J,line:"#284864",tilt:.12,bow:.12,roofs:20,uv:true}),
    mirror:clad.glass(std("#7f9cb0",.06,.2),{sky:"#86aec6",up:"#7aabc9",town:"#536d7c",mirror:.82,pane:[STEP,2.359],joint:J,line:"#5b7382",tilt:.10,bow:.10,roofs:34,uv:true}),
    lattice:std("#e7eaec",.55,.1),ledge:plate("#d9dcdd","#eceff0","#b4b8bb"),vent:clad.metal(std("#8b9195",.6,.2),{sky:"#a4aaae",town:"#767c80",ribs:{pitch:140,width:70,depth:60,run:"across",behind:.3},matte:.7,uv:true}),
    // Tan stone, 1.5 by 0.75 m, open dark joints (2020-01).
    stone:clad.tile(std("#cfae97",.75),{color:"#cfae97",grout:"#8f7564",size:[1500,750],joint:far?14:12,bond:0,vary:.05,gloss:.05,uv:true}),
    hole:clad.metal(std("#a3917f",.65,.1),{sky:"#b5a392",town:"#8b7a6a",ribs:{pitch:180,width:90,depth:80,run:"across",behind:.3},matte:.8,uv:true}),
    dark:clad.metal(std("#6d7176",.6,.3),{sky:"#8a8f94",town:"#53575b",ribs:{pitch:170,width:90,depth:90,run:"across",behind:.18},panel:[STEP,40],joint:far?90:60,line:"#a5a9ac",matte:.6,vary:.03,uv:true}),
    mauve:clad.metal(std("#b4b0ba",.55,.1),{sky:"#cac7d0",town:"#98949e",panel:[1.5,.9],joint:far?0:12,line:"#8e8a95",matte:.8,vary:.04,uv:true}),
    stripe:clad.glass(std("#48637f",.08,.1),{sky:"#6d92b5",up:"#4a6f96",town:"#445c78",mirror:.65,pane:[1.05,1.8],joint:J,line:"#2f4f72",tilt:.1,bow:.1,uv:true}),
    // The tower on the terrace: smoke-blue glass between brown-grey bands, white frames.
    tower:lived(std("#2f4b60",.08,.1),"office",{...office,cell:[2.6,4.3]},{sky:"#55798c",up:"#345a70",town:"#2c4757",mirror:.5,pane:[1.3,2.1],joint:J,line:"#5d7482",tilt:.12,bow:.12,roofs:0,uv:true}),
    deck:plate("#8f908f","#a8aaaa","#777877",{panel:[1.3,1.0],line:"#6d6e6e"}),pale:plate("#bfc3c3","#d6dada","#9ea3a4",{panel:[1.3,.9],line:"#8f9495"}),frame:plate("#dcdfe0","#eef1f2","#bcc1c4",{panel:[1.7,1.5],line:"#a9adb0"}),
    portal:std("#ddd3c1",.6,0,{emissive:"#b9ab92",emissiveIntensity:.12}),soffit:clad.metal(std("#d5d3cc",.6,.05,{emissive:"#a39d8f",emissiveIntensity:.3}),{sky:"#d5d3cc",town:"#c9c6be",panel:[2.4,1.2],joint:far?0:14,line:"#77756f",matte:.95,uv:true}),
    rail:clad.glass(std("#a9c4c6",.06,.05,{transparent:true,opacity:.34,depthWrite:false,side:T.DoubleSide}),{sky:"#c9dde0",up:"#a9c4cb",town:"#8aa5a8",mirror:.35,pane:[1.46,3],joint:far?0:24,line:"#d9e2e3",uv:true}),
    steel:std("#454a50",.55,.45),bright:std("#b6babc",.4,.5),paving:std("#8b8780",.95),timber:std("#6a5c50",.9),top:std("#a4a5a2",.95),
    // The lower storeys: grey-green frames, pale spandrels behind glass, deep blades of the louvres.
    trim:std("#b3bbae",.5,.25),spandrel:clad.glass(std("#aebdb0",.2,.05),{sky:"#c9d6cf",up:"#b4c4bf",town:"#98a69b",mirror:.28,pane:[STEP,5],joint:J,line:"#7b8a80",uv:true}),
    blade:clad.metal(std("#8f918b",.55,.3),{sky:"#adb0aa",town:"#73756f",ribs:{pitch:180,width:85,depth:120,run:"across",behind:.12},matte:.5,uv:true}),
    black:lived(std("#12171d",.08,.1),"office",{...office,lit:.10,cell:[4.65,2.5]},{sky:"#7d93a3",up:"#3f5260",town:"#1d262e",mirror:.34,pane:[1.55,2.5],joint:J,line:"#8f988e",tilt:.12,bow:.12,roofs:60,uv:true}),
    // The box and the bay beside it: rooms bright behind the glass, the brightest part of the front at night (2020-07, 2021-09).
    lounge:lived(std("#1a2026",.08,.1),"shop",{...shop,lit:1,cell:[4.05,3.85],shelves:0,fill:.25,wall:[.30,.31,.31],floor:[.14,.14,.14]},{sky:"#7d93a3",up:"#3f5260",town:"#1d262e",mirror:.30,pane:[1.35,2.5],joint:J,line:"#8f988e",tilt:.12,bow:.12,roofs:60,uv:true}),
    shopfront:lived(std("#2c3230",.08,.1),"shop",{...shop,cell:[4.4,4.2],lit:.6},{sky:"#8ea3a6",up:"#667b80",town:"#3b4644",mirror:.22,pane:[1.6,4.4],joint:J,line:"#8f988e",tilt:.08,bow:.08,roofs:60,uv:true}),
    clear:lived(std("#46524f",.08,.1),"shop",shop,{sky:"#a9bcbc",up:"#7f9797",town:"#525f5c",mirror:.34,pane:[1.55,2.3],joint:J,line:"#7f8b85",tilt:.12,bow:.12,roofs:50,uv:true}),
    flute:clad.metal(std("#c3c8c8",.5,.2),{sky:"#dfe4e6",town:"#a9afb0",ribs:{pitch:110,width:60,depth:40,run:"across",behind:.45},panel:[1.35,5],joint:far?40:22,line:"#6d7474",matte:.6,uv:true}),
    tile:clad.tile(std("#26282b",.3),{color:"#26282b",grout:"#0d0e10",size:[300,150],joint:10,bond:.5,vary:.15,gloss:.5,uv:true}),
    warm:std("#c8a774",.8,0,{emissive:"#d9a35c",emissiveIntensity:.35})
  };

  // ---- the mosaic, read off the photographs pane by pane. Panes of one tone lying side by side are drawn as one sheet.
  const TONE={W:M.white,G:M.grey,B:M.blue,S:M.silver};
  const SHADE={W:M.whiteS,G:M.greyS},mosaic=(g,w,rows,edges,first,tones=TONE,from=0)=>rows.forEach((row,j)=>{const x=i=>i<=0?0:Math.min(w.L,first+(i-1)*STEP),n=Math.ceil((w.L-first)/STEP)+1,tone=i=>row[i%row.length];
    for(let i=0;i<n;){let e=i+1;while(e<n&&tone(e)===tone(i))e++;const a=Math.max(from,x(i)),b=x(e),v=rows.length-j;if(b>a)w.pane(g,tones[tone(i)]??TONE[tone(i)],a,b,edges[j+1],edges[j],0,(t,y)=>[t-first+STEP*40,(v-1+(y-edges[j+1])/(edges[j]-edges[j+1]))*.8865]);i=e;}});
  const west="BGBWBWWWBWW WBBGGGBBBBW BWBBWGWWGGB BBBWBBBWBBB BBWWBBBBBBB GGGGBGGGWWG BBGBWWBGGWW BBWWWGGWWBW BGBGBBWWBBB BBBWWBBBBGB BBBBBBGGBBB GWWWWBGBWWW GWGGBBWWBBW GBBGGGWBBBG BBBBWGGGBWB BBWWBBBGBWB BBBWBWBBBBB WGGGBGGBWWW WBWWBBWWWGG GGBWWGBBBBB BWGBGGBWWBB BBBWBBBWBBB BBWBBWBBWBB WWWBWWWGWWW WBGGBBWGGGG BBWWWGGGWWW GBWBBBWWBBB BBBGGBBBBGB BBBBBWGGBBB WWBGWWWBGGW".split(" ");
  const south="WBBBWWBBWWBBWWBBWBBBBBWBBBGBWWBBBBBG WWBBBBWWBBWWWBBBWWBBBBWWBBBWWBBWWBBB BBBBBBBBBBBBWWWBWBBWBBBWBBBBBBBBBBBB BBWBBBBBBBBBBWBBBBBBWBBBBWWBBBBWBBBB GBBWBWBBBBBWBBBBBWWBBBBBWBBBBBBBBBBB BBBBBBWWBBBWWWBBBWBBBBBBBBWBBBBWWBBB WBBWWWBBWBBBBBBWWWBBWWBBWWWWGBBBBBBG WWWWBBBBWWWWWBWWBBBBWBBBBWBBBBWWWBBB BBWBBBWWBBBBWBBBBBWBBBWBBWBBBWBBBBBB BBBBBBBWBBBBBBBBWBBBBWWBBBBBBBBBBBBB BBWWBBBBBBBWWBBBWBBBBBWBBBBBBBBWBBBB WBBWBBBBBWWWBBWWWWBBBWBBWBBWBWWBBBBG WBBBWBBBWBBBBWWBBBBBWWBBWWWWWBBBBBBG BBBWWWBBWWBWWBBBBBBBBWBWBBBBBBBBBBBB BBBBWBBBBBBBWWWBBBBBBWBBBBBBBBBBBBBB GGWBBBBBBBBBBBWWBWWBBBBBWBBBGWBGGBBB BBBBBBBBBBBBBBBBBBBBBWWWBBWBBWWWWGWB WWWBBBWBBBBBBBBBWBBBBBWBB BBBBWWBBWWBBWWBWWBBBBBWBB BBBWWBBWWBBBWBBBWWBBBBWBB BBBBBBBWBBBBWBBBBBBBWWBBBWW BBBBBBBBBBBBBWWWBBBBBBBBB BBBWWBBBBBBBBBWBBBBBBBBWB WWWWBBBBBBBBWBWWBWBBBWBBB BBWBWWWBWBBBWWBBBWWBWWBBW WWWBWBBBWWBBBWWBWBBWWBBBB BBBBWWWWBBBBBBBBBBBBBWBWBB BBBBBBBBBBBBBBBBBBBBBBBWBB BBBWBBBGBBBWWGBGWBWWBBBBB WWBBBBBBBWWBBWWWBWBBBBBB".split(" ");
  const lowW="BBWBWBGBBGB GBWWGGGWWGB BBBWGWBWBBB BBBWBBGBWBB GWWGBBGWWBG BBBGBBWBWBB BBGGBWBBBBB".split(" "),lowS="BBWBWGBGWGWGGWGGWW BWWGGBBWGBWWWWWGGW BBWGBBBWGGBWGBGWGW BBBGBWBWBBBWBWGWGW GWGGWWBWBBWWWWGWWG BGBBBWBWBBBBWGGGWG BBGBWBGBBWBGGGWGWG".split(" ");
  const high=range(31,i=>79.8-i*.8983),low=[31.6,30.2,28.6,26.1,24.4,22.85,20.4,18.4];while(west.length<30)west.push(west[3]);
  const LEDGE=[18.2,31.7,35.5,52.85,80.05,94],Wm=wall([0,16.49],[0,0]),S=wall([0,0],[53.76,0]),IN=2.6,Se=wall([53.76,0],[53.76,IN]),X=wall([53.76,IN],[80,IN]),E=wall([80,IN],[80,26.36]);
  const ledge=(g,w,y,h=.35,out=.35)=>w.bar(g,M.ledge,0,w.L,y,y+h,-.05,out);
  mosaic(mall,Wm,west,high,1.44);mosaic(mall,S,south,high,.33,SHADE);mosaic(mall,Wm,lowW,low,1.44);mosaic(mall,S,lowS,low,.33,SHADE);
  // The two ledges at 31.7 and 35.5 go on over the lower front east of the step; above them that part of the wall stands back.
  const Xl=wall([53.76,0],[80,.35]),Xs=wall([80,.35],[102.8,-.12]),EAST=["SSWSSSGSSSWSSSSWSS","WSSSSSWSSSSSSGSSWS","SWSSSSWSSSSSWSSGSS"].flatMap((r,i)=>Array(i?2:3).fill(r));
  for(const w of [Wm,S])for(const y of LEDGE)ledge(mall,w,y);
  for(const y of [52.85,80.05,94])for(const w of [Se,X])ledge(mall,w,y);
  for(const w of [Wm,S,Se,X]){
    if(w===Wm||w===S){w.pane(mall,M.band,0,w.L,32.05,35.5);w.pane(mall,M.open,0,w.L,35.85,47.9);w.pane(mall,M.band,0,w.L,47.9,52.85);}
    w.pane(mall,M.sky,0,w.L,80.4,94);}
  S.pane(mall,M.band,0,S.L,79.8,80.05);Wm.pane(mall,M.band,0,Wm.L,79.8,80.05);
  Se.pane(mall,M.band,0,Se.L,35.5,80.05);X.pane(mall,M.band,0,2.9,35.5,80.05);X.pane(mall,M.mirror,2.9,X.L,35.5,80.05);E.pane(mall,M.mirror,0,E.L-1.2,41.7,80.05);E.pane(mall,M.sky,0,E.L-1.2,80.4,94);ledge(mall,E,80.05);E.pane(mall,M.stone,E.L-1.2,E.L,41.7,94.3);
  // Grey louvred patches, two panes by two, scattered over the mirror glass (2025-07).
  for(const [w,q] of [[X,[[2,31],[7,28],[4,24],[12,26],[9,21],[14,22],[3,18],[8,17],[13,17]]],[E,[[4,31],[9,29],[5,25],[11,22],[8,18]]]])for(const [i,j] of q)w.pane(mall,M.vent,i*STEP,(i+2)*STEP,j*2.359,(j+2)*2.359>79?79:(j+2)*2.359,.06);
  flat(mall,M.top,[[53.76,0],[80,.35],[80,IN],[53.76,IN]],35.86);for(let i=0;i<5;i++)block(mall,M.deck,57+i*4.3,59.4+i*4.3,.6,1.9,35.86,37,true,false);

  // ---- the slanting lattice: white tubes before the glass, crossing at every angle, each line measured.
  const tubes=(w,list,wide=.42)=>{for(const [a,b,c,d] of list)beam(lattice,M.lattice,w.at(a,b,.36),w.at(c,d,.36),wide);};
  tubes(Wm,[[.87,91.1,3.2,93.6],[3.2,93.5,8.9,88],[1.6,92,16.1,88.5],[2,87.4,16.1,91.1],[.87,88.2,8.45,80.5],[9.4,87.5,15.95,80.95],[2.3,87.5,16.1,87.52],[9.08,80.5,9.09,93.8],
    [0,48.8,16.3,47.6],[2.4,48.1,5.7,35.9],[3.6,48.1,16.3,44.6],[9.7,48,6.65,35.8],[14.7,47.5,8.25,35.9],[0,45,7.4,40.6],[8.9,39.8,15.6,36]]);
  tubes(S,[[0,91.4,10.6,94.1],[0,88.9,27.4,82.4],[3.4,94.1,7.2,81],[12,94.1,8.6,81],[15.95,94.1,2.6,80.7],[10.9,94.1,31.2,82.7],[20,94.1,23.3,82.2],[36,94.1,24,82.1],[39.45,94.1,36.7,83.05],[40.3,94.1,43.35,83.5],[36.7,94.1,53.7,88.4],[53.7,91.5,45.5,83.5],[53.4,94.1,51.25,84.1],[3,87.8,53.7,87.85],
    [0,47.1,32,49.1],[1.5,46.9,3.75,36.7],[2.25,45.5,9.75,45.1],[11.25,47.25,4.5,36],[15,47.25,5,36],[0,44.25,27.75,35.75],[13,47.25,16.25,35.75],[15,47,21.5,35.5],[23.25,48,10.5,35.75],[27.25,48.25,24,35.75],[13.25,35.75,29.75,39.75],[26.25,44,30.5,44.75],[30.5,44.75,53.6,37.5],[33,48,46,36],[41,36,53.6,47],[0,80.4,53.7,84.1]]);
  tubes(Se,[[.1,81,2.5,87],[2.5,81,.1,93.6],[.1,37,2.5,46]]);tubes(X,[[0,84.2,24,87],[2,94,12,85.4],[9.5,94,14.5,86],[21.8,94,18.4,81],[0,90.6,20,86.6],[14,94,19.8,86.8],[0,88.6,8,94]]);

  // ---- the stone slab at the north-west corner, plain from the pavement to the billboard, louvres let into it.
  const N1=wall([-.97,26.35],[-2.75,16.51]),R2=wall([-2.6,16.51],[5.7,16.51]),R=wall([-2.75,16.51],[0,16.49]),N=[wall([80,26.36],[54,26.32]),wall([54,26.32],[14.6,26.3]),wall([14.6,26.3],[-.97,26.35])];
  N1.pane(slab,M.stone,0,N1.L,0,153.6);R.pane(slab,M.stone,0,R.L,18.2,109);R2.pane(slab,M.stone,0,R2.L,109,153.6);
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
  run([[5.8,16.5],[5.8,8],[20,8],[20,6],[53,6],[53,26]],w=>w.pane(garden,M.black,0,w.L,109,w.L>12?113.4:120));run([[5.8,16.5],[5.8,8],[20,8],[20,6],[53,6]],w=>w.pane(garden,M.pale,0,w.L,113.4,120,.05));
  for(const [a,y] of [[7.5,120.1],[14,120.1],[22.8,120.1],[31.5,113.3],[40.3,113.3],[52.4,113.3]])block(garden,M.frame,a-.88,a+.88,2.65,4.4,109,y,false,false);
  storey([[25,9],[25,3],[53.8,3],[53.8,14.9]],114.4,120.1);deck([[24.6,9],[24.6,2.7],[54,2.7],[54,14.9]],113.3,114.4,14.9,M.deck);
  const B=[[.3,15.2],...turnIn(.3,.2,6),[54.4,.2],[54.4,15]];deck(B,120.1,121.9,15.2,M.pale);railing(B,121.9);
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
  const at0=[-1.85,19.1],at1=[-.53,25.96],L=55.7,BS=wall(at0,[at0[0]+L,at0[1]]),BN=wall([at1[0]+L,at1[1]],at1),BW=wall(at1,at0),BE=wall([at0[0]+L,at0[1]],[at1[0]+L,at1[1]]);
  const shine=[];                                                  // lettering and lit pictures: brighter at night
  const pic=(g,w,u0,u1,y0,y1,d,W_,H_,paint,more={})=>{const map=hk.canvas(W_,H_,paint),m=new T.Mesh(new T.PlaneGeometry(u1-u0,y1-y0),std("#fff",.6,0,{map,...more}));if(more.emissive){m.material.emissiveMap=map;shine.push([m.material,"#ffffff",more.transparent?1.5:Math.max(.55,2.2*more.emissiveIntensity)]);}m.position.set(...w.at((u0+u1)/2,(y0+y1)/2,d));m.rotation.y=w.turn;m.userData.sign=true;g.add(m);return m;};
  const hoard=(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#c8553d");g.addColorStop(.3,"#b43a78");g.addColorStop(.7,"#8a3f97");g.addColorStop(1,"#5f4aa6");c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle="rgba(255,196,120,.85)";c.beginPath();c.arc(w*.2,h*.48,h*.3,0,7);c.fill();c.lineWidth=h*.09;c.strokeStyle="rgba(250,240,248,.9)";c.beginPath();for(let i=0;i<=60;i++)c.lineTo(w*(.34+.6*i/60),h*(.5+.24*Math.sin(i*.42)));c.stroke();};
  BS.bar(roof,M.steel,0,BS.L,155.4,168.7,-.3,-.02);pic(roof,BS,.15,BS.L-.15,155.7,168.55,.14,1024,240,hoard,{emissive:"#ffffff",emissiveIntensity:.12});
  // the back towards The Mira is bare steel (2011-10)
  for(const y of [155.6,160,164.4,168.6])beam(roof,M.steel,BN.at(0,y),BN.at(BN.L,y),.26);for(let i=0;i<=10;i++)beam(roof,M.steel,BN.at(i*BN.L/10,155.5),BN.at(i*BN.L/10,168.7),.22);for(let i=0;i<10;i++)beam(roof,M.steel,BN.at((i+i%2)*BN.L/10,155.6),BN.at((i+1-i%2)*BN.L/10,168.6),.18);
  for(const w of [BW,BE]){for(const u of [.15,w.L/2,w.L-.15])beam(roof,M.steel,w.at(u,155.5),w.at(u,168.7),.26);for(let i=0;i<=5;i++){const y=155.6+i*2.6;beam(roof,M.steel,w.at(0,y),w.at(w.L,y),.2);if(i<5)beam(roof,M.steel,w.at(i%2?0:w.L,y),w.at(i%2?w.L:0,y+2.6),.16);}}
  if(!far)for(let u=5.5;u<L-2;u+=5.6)for(const y of [155.7,168.5]){beam(roof,M.steel,BS.at(u,y,-.3),BS.at(u,y,-6.8),.2);if(y<160)beam(roof,M.steel,BS.at(u,y,-.3),BS.at(u,y+12.7,-6.8),.16);}
  for(let u=3;u<L;u+=7)for(const w of [BS,BN])w.bar(roof,M.bright,u-.3,u+.3,150.5,155.5,-.7,-.1,true,false);
  // The window-cleaning cradle's arm on top.
  beam(roof,M.bright,P(8,168.7,22),P(8,170.6,22),.5);beam(roof,M.bright,P(2,170.7,20.5),P(14,170.4,22.5),.55);

  // ---- the sign box on the corner of Nathan Road (2021-09).
  const C=wall([-4.48,7.98],[-6,.03]),CS=wall([-6,.03],[0,0]),CN=wall([-.1,7.96],[-4.48,7.98]),BAY=wall([-.12,14.28],[-.1,7.96]),KS=wall([-3.16,14.35],[-.12,14.28]),K=wall([-2.75,16.51],[-3.16,14.35]);
  for(const w of [C,CS,CN]){w.pane(corner,M.clear,0,w.L,12.85,17.8,0,(t,y)=>[t,y]);w.pane(corner,M.spandrel,0,w.L,11.95,12.85);w.pane(corner,M.blade,0,w.L,9.75,12,.12);w.pane(corner,w===CS?M.black:M.lounge,0,w.L,5.95,9.8);w.pane(corner,M.flute,0,w.L,4.4,5.95,.06);w.bar(corner,M.ledge,0,w.L,17.75,18.25,-.1,.35);
    const n=w===C?6:w===CS?4:3;for(let i=0;i<=n;i++){const u=Math.min(w.L-.05,Math.max(.05,w.L*i/n));w.bar(corner,M.trim,u-.05,u+.05,4.4,17.8,0,.2,true,false);}for(const y of [4.4,5.95,7.35,12.85,14.6,17.1])w.bar(corner,M.trim,0,w.L,y-.05,y+.05,0,.12,false);}
  flat(corner,M.top,[[-6,.03],[0,0],[0,7.96],[-4.48,7.98]],18.2);flat(corner,M.soffit,[[-6,.03],[0,0],[0,7.96],[-4.48,7.98]],4.4,false);
  // Glass over the entrance bay, a deep porch 9 m high under it with a shop window at its back.
  BAY.pane(corner,M.lounge,0,BAY.L,11.3,17.8);BAY.pane(corner,M.blade,0,BAY.L,9.05,11.3,.05);BAY.bar(corner,M.ledge,0,BAY.L,17.75,18.25,-.1,.3);for(let i=1;i<4;i++)BAY.bar(corner,M.trim,i*1.58-.05,i*1.58+.05,11.3,17.8,0,.12,true,false);
  for(const w of [K,KS])w.pane(corner,M.stone,0,w.L,0,18.2);KS.pane(corner,M.hole,.3,KS.L-.3,9.3,12.2,.06);flat(corner,M.top,[[-3.16,14.35],[0,14.28],[0,16.5],[-2.75,16.51]],18.2);
  const PB=wall([5,14.28],[5,7.96]),PN=wall([-.12,14.28],[5,14.28]),PS=wall([5,7.96],[-.1,7.96]);
  PB.pane(corner,M.spandrel,0,PB.L,3.75,5.4);PB.pane(corner,M.warm,0,PB.L,5.4,9.05);PN.pane(corner,M.stone,0,PN.L,4.2,9.05);PS.pane(corner,M.black,0,PS.L,4.4,9.05);flat(corner,M.soffit,[[-.1,7.96],[5,7.96],[5,14.28],[-.12,14.28]],9.05,false);
  // The sign: a silver script with a wide arc over it, red capitals.
  const signs=(g,w,u0,u1,y0,y1,d,W_,H_,glow=.35)=>pic(g,w,u0,u1,y0,y1,d,W_,H_,(c,W,H)=>{
    c.save();c.translate(W*.235,H*.66);c.font=`italic 400 ${H*.46}px "Snell Roundhand","Segoe Script","Brush Script MT",cursive`;c.textAlign="center";c.textBaseline="middle";c.fillStyle="#e3e6e7";c.strokeStyle="#e3e6e7";c.lineJoin="round";c.lineWidth=H*.02;c.scale(1.02,1.0);c.strokeText("The",0,0);c.fillText("The",0,0);c.restore();
    c.strokeStyle="#e3e6e7";c.lineCap="round";c.lineWidth=H*.036;c.beginPath();c.ellipse(W*.32,H*.36,W*.135,H*.31,-.25,Math.PI*1.02,Math.PI*1.93);c.stroke();
    c.save();c.translate(W*.725,H*.63);c.font=`500 ${H*.50}px "Gill Sans","Gill Sans MT",Futura,"Century Gothic",Arial,sans-serif`;c.textAlign="center";c.textBaseline="middle";c.fillStyle="#d32a53";c.scale(W*.52/c.measureText("ONE").width,1);c.fillText("ONE",0,0);c.restore();
  },{transparent:true,depthWrite:false,alphaTest:.05,emissive:"#ffffff",emissiveIntensity:glow});
  signs(corner,C,.75,7.45,9.35,13.35,.42,1024,612);

  // ---- Granville Road under the first ledge: a pale frame 21.5 m long, then glass; louvres as one band to the far end.
  const G1=21.5,long=S.L;
  S.pane(street,M.clear,0,long,12.6,18.2);S.pane(street,M.spandrel,0,long,12,12.6,.03);S.pane(street,M.blade,0,long,9.8,12,.14);S.pane(street,M.black,0,long,4.4,9.8);for(const y of [4.4,6.9,12.6,14.6,17])S.bar(street,M.trim,0,long,y-.05,y+.05,0,.14,false);for(let u=1.18;u<=long;u+=STEP)S.bar(street,M.trim,u-.05,u+.05,u<G1?4.4:12,u<G1?9.8:18.1,0,.3,true,false);if(!far)for(let u=1.18;u<=G1;u+=STEP)S.bar(street,M.trim,u-.05,u+.05,12,18.1,0,.3,true,false);
  mosaic(mall,Xl,EAST,[31.6,29.7,27.8,25.9,24,22.1,20.2,18.4],1.1);
  Xl.pane(street,M.clear,0,Xl.L,11.4,18.2);Xl.pane(street,M.blade,0,Xl.L,10.1,11.4,.1);Xl.pane(street,M.black,0,Xl.L,4.6,10.1);
  for(const w of [Xl,Xs]){for(const y of [31.7,35.5])w.bar(annex,M.ledge,0,w.L,y,y+.35,-.05,.6);w.pane(annex,M.band,0,w.L,32.05,35.5);w.bar(annex,M.ledge,0,w.L,18.0,18.45,-.05,.75);}


  // ---- the east wing on Carnarvon Road (2025-07): a glass box thrust out over a curved shopfront, a wall of advertisements.
  const V=wall([102.8,-.12],[102.8,6.39]),Vs=wall([102.8,6.39],[104.07,6.46]),Y0=wall([104.07,6.46],[104.12,13.1]),SLOT=wall([104.12,13.1],[104.12,14.9]),AD=wall([104.12,14.9],[104.2,26.2]),NN=wall([104.2,26.2],[80,26.36]);
  const EAST_={B:M.blueE};
  const e9=[31.6,29.7,27.8,25.9,24,22.1,20.2,18.4];
  mosaic(annex,Xs,EAST.map(r=>r.slice(5)+r.slice(0,5)),e9,1.2,EAST_);mosaic(annex,V,["BGBBG","BBWGB","BBWGB","WWWGG","BWGBB","BBGWB","BBGWB"],e9,1.5,EAST_);mosaic(annex,Vs,["G","W","B","B","W","G","B"],e9,1.2,EAST_);mosaic(annex,Y0,["BWGBB","GGBWB","BGBBW","WGWGB","BWWGB","BGBBW","BGBWB"],e9,1.5,EAST_);
  for(const w of [V,Vs,Y0]){for(const y of [31.7,35.5])w.bar(annex,M.ledge,0,w.L,y,y+.35,-.05,.6);w.pane(annex,M.band,0,w.L,32.05,35.5);w.bar(annex,M.ledge,0,w.L,18.0,18.45,-.05,.75);}
  for(const w of [Xs,V,Vs,Y0]){w.pane(annex,M.clear,0,w.L,12.9,18.0);w.pane(annex,M.spandrel,0,w.L,11.3,12.9);for(const y of [12.9,15.5])w.bar(annex,M.trim,0,w.L,y-.04,y+.04,0,.1,false);w.bar(annex,M.steel,0,w.L,11.2,11.36,-.05,.06);}
  // The two top floors stand back behind a terrace with a glass rail.
  const up=[[80,3.4],[98.6,3.4],[98.6,6.5],[104.07,6.5],[104.1,13.1]];run(up,(w,i,s)=>{w.pane(annex,M.band,0,w.L,35.85,41.4,0,(t,y)=>[t+s,y]);w.bar(annex,M.ledge,0,w.L,41.4,41.8,-.05,.15);});
  flat(annex,M.paving,[[80,.35],[102.8,-.12],[102.8,6.45],[104.07,6.46],[104.07,7],[80,7]],35.86);for(const w of [Xs,V])w.pane(annex,M.rail,0,w.L,35.86,37.1,-.1);
  flat(annex,M.ivy=std("#4d6b4e",.95),[[80,3.4],[98.6,3.4],[98.6,6.5],[104.07,6.5],[104.2,26.2],[80,26.3]],41.7);NN.pane(annex,M.stone,0,NN.L,0,42.6);AD.pane(annex,M.stone,0,AD.L,0,41.7);
  SLOT.pane(annex,M.open,0,SLOT.L,0,42.1,-.25);for(const u of [.05,.9,1.75])SLOT.bar(annex,M.trim,u-.05,u+.05,0,42.1,-.2,.06,true,false);for(let y=2;y<42;y+=far?4.8:2.4)SLOT.bar(annex,M.trim,0,SLOT.L,y-.05,y+.05,-.2,.08,false);
  // its roof: a sunk plant court with a pale rim, two rows of pale slats on the green floor (orthophoto)
  flat(annex,M.steel,[[87.2,15.7],[99.6,15.7],[99.6,25.5],[87.2,25.5]],41.78);for(const [a0,a1,t0,t1] of [[87,99.8,15.4,15.7],[87,99.8,25.5,25.8],[87,87.3,15.7,25.5],[99.5,99.8,15.7,25.5],[96.8,97.1,5.2,13]])block(annex,M.pale,a0,a1,t0,t1,41.7,42.9,true,false);
  for(let i=0;i<8;i++)for(const [t0,t1] of [[5.2,8],[10.2,12.8]])block(annex,M.pale,85.6+i*.98,86.05+i*.98,t0,t1,41.7,41.95,true,false);
  // The body under the box: a short flat piece, then a wall swept out in a curve to the glazed slot.
  const n=far?5:12,curve=range(n+1,i=>{const k=i/n,p=[99.75,3],c=[102.4,5.4],q=[103.7,13.1];return [0,1].map(j=>(1-k)*(1-k)*p[j]+2*k*(1-k)*c[j]+k*k*q[j]);}),body=[[80,.35],[99.75,.28],...curve],LOW=[[10.15,11.3,M.blade],[7.5,10.15,M.black],[6.4,7.5,M.spandrel],[5.1,6.4,M.clear],[4.3,5.1,M.spandrel]];
  run(body,(w,i,s)=>{for(const [a,b,m] of LOW)w.pane(annex,m,0,w.L,a,b,m===M.blade?.06:0,(t,y)=>[t+s,m===M.black?(y-a)*1.88:m===M.clear?(y-a)*1.7:y]);for(const y of [4.3,5.1,6.4,7.5,8.85,10.15])w.bar(annex,M.trim,0,w.L,y-.04,y+.04,0,.08,false);});
  flat(annex,M.soffit,[[99.75,.28],[102.8,-.12],[102.8,6.39],[104.07,6.46],[104.12,13.1],...[...curve].reverse()],11.3,false);
  // the entrance storey on the same curve: clear glass, a pale portal, the name over it
  if(far)run(curve,(w,i,s)=>w.pane(annex,M.shopfront,0,w.L,0,4.3,-.4,(t,y)=>[t+s,y]));
  const D=wall(curve[Math.round(n*.36)],curve[Math.round(n*.86)]);D.bar(annex,M.portal,.2,.75,0,3.45,-.6,.55);D.bar(annex,M.portal,D.L-.75,D.L-.2,0,3.45,-.6,.55);D.bar(annex,M.portal,.2,D.L-.2,2.95,3.5,-.6,.56);signs(annex,D,-.2,D.L-.1,3.25,6.4,.62,1024,560,.55);
  // the corner pier with its light box, black tiles along Granville Road under a glass canopy
  const Q=wall([80,.35],[99.4,.28]),Xb=wall([62,.12],[80,.35]);Q.pane(street,M.tile,0,Q.L,0,4.2);Xb.pane(street,M.tile,0,Xb.L,0,4.2);block(street,M.pale,99.4,102.2,.1,1.1,0,4.3);
  {const c=wall([58,-.0],[100.6,.2]);face(street,M.rail,[c.at(0,4.75,.1),c.at(c.L,4.75,.1),c.at(c.L,4.95,2.3),c.at(0,4.95,2.3)]);c.bar(street,M.trim,0,c.L,4.88,5,2.22,2.34);for(let u=.4;u<c.L;u+=far?6.2:3.1)beam(street,M.trim,c.at(u,4.45,0),c.at(u,4.86,2.3),.12);}
  // Advertisement cloths, drawn by us: the real ones change. Three columns on the stone wall, five on the slab by Nathan Road.
  const ink=["#6d4a90","#2b2540","#df6a2c","#3c6a54","#b23a4e","#c9a15a","#24506e","#e7e2d6","#7a2b30"],rnd=hk.rng("the-one-cloths");
  const cloth=(c,x,y,w,h)=>{const pick=()=>ink[Math.floor(rnd()*ink.length)],a=pick(),b=pick();c.fillStyle=a;c.fillRect(x,y,w,h);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,"rgba(255,255,255,.28)");g.addColorStop(1,"rgba(0,0,0,.25)");c.fillStyle=g;c.fillRect(x,y,w,h);c.fillStyle=b===a?"#efe9dc":b;const k=Math.floor(rnd()*3);c.beginPath();if(k===0)c.ellipse(x+w*.5,y+h*.42,w*.24,h*.26,0,0,7);else if(k===1)for(let i=0;i<5;i++)c.arc(x+w*(.2+.15*i),y+h*(.38+.12*(i%2)),h*.11,0,7);else c.roundRect(x+w*.2,y+h*.16,w*.6,h*.4,h*.06);c.fill();c.fillStyle="rgba(245,240,230,.75)";c.fillRect(x+w*.18,y+h*.74,w*.64,h*.035);c.fillRect(x+w*.28,y+h*.82,w*.44,h*.025);c.restore();c.fillStyle="rgba(30,28,26,.5)";c.fillRect(x,y+h-1.5,w,1.5);c.fillRect(x+w-1.5,y,1.5,h);};
  pic(annex,AD,.9,AD.L-.05,7.6,37.2,.07,640,1760,(c,w,h)=>{const cols=[[.0,.5],[.5,1]];c.fillStyle="#cdb7a2";c.fillRect(0,0,w,h);for(const [i,[a,b]] of cols.entries()){let y=i?h*.05:0;const hs=i?[.13,.12,.12,.13,.14,.14,.17]:[.13,.13,.12,.14,.14,.16,.18];for(const q of hs){cloth(c,a*w,y,(b-a)*w,q*h);y+=q*h;}}});
  pic(slab,N1,4.15,9.6,12.4,34.9,.14,320,1320,(c,w,h)=>{let y=0;for(const q of [.187,.17,.182,.18,.281]){cloth(c,0,y,w,q*h);y+=q*h;}});N1.bar(slab,M.steel,4.05,9.7,12.3,35,0,.08);
  pic(slab,N1,1.2,9.6,4.6,8.9,.1,512,262,(c,w,h)=>cloth(c,0,0,w,h),{emissive:"#ffffff",emissiveIntensity:.2});

  if(far){
    S.pane(street,M.shopfront,0,long,0,4.4);for(const w of [C,CS,CN])w.pane(corner,M.shopfront,0,w.L,0,4.4,-.05);N1.pane(corner,M.shopfront,.4,9.6,0,4,.02);PB.pane(corner,M.warm,0,PB.L,0,3.75);Xl.pane(street,M.shopfront,0,Xl.L,0,4.6);
  }
  face(ground,M.pave=clad.tile(std("#8f8b85",.85),{color:"#8f8b85",second:"#827e78",share:.35,grout:"#55524e",size:[900,300],joint:7,bond:.5,vary:.12,gloss:.02}),[[13.6,.02,55],[-13.4,.02,52],[-13.4,.02,-55.2],[13.6,.02,-54]].reverse());

  if(!far)window.TheOneClose?.({root,group,studio:!detail,T,hk,M,P,std,face,flat,block,beam,wall,run,pic,cloth,signs,over,clad,rooms,range,STEP,S,Xl,Xs,Q,Xb,C,CS,CN,K,KS,N1,BAY,PB,V,Vs,Y0,D,AD,SLOT,curve,body,rim,B,A,COOL,turnIn,turnOut,mall,lattice,slab,corner,annex,garden,tower,roof,street,inside,ground,G1});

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
