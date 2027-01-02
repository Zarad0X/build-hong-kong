// 康宏廣場 · Concordia Plaza · 1 Science Museum Road, Tsim Sha Tsui East
//
// Metres. +X runs along the south front of the tower (bearing 105.8°), +Y up, +Z to its south side (bearing 195.8°).
// Origin on the ground at 114.17847, 22.30198; Y 0 is the kerb of Science Museum Road, 4.7 m above Principal Datum.
// The street front of the podium (the one with the golden name) runs slantwise, from (-38.4, 11.2) to (26.6, 52.5).
// Plan, heights and openings were measured on the Lands Department record and 3D model; the lowest metres and all
// colours come from dated photographs: studio/landmarks/concordia-plaza.md.
window.buildConcordiaPlaza=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="concordia-plaza_"+name;root.add(g);return g;};
  const tower=group("tower"),podium=group("podium"),gilt=group("gold"),roof=group("roof"),ground=group("ground");
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const clad=window.HK_PROPS.cladding({hk,across:60,roofs:22,seed:"concordia"});

  // ---- measured figures
  const FOOT=20.5,ROW=(90-20.5)/41,BAY=1.21,TOPB=96.9,TOPP=96.15,LOW=93.5,DECK=92.95,LOBE=89.7; // 41 bands between 20.5 and 90 m

  // ---- materials. Mirror glass: what it shows of the sky, of the zenith and of the houses opposite, read off the photographs.
  const pane=[BAY,ROW],frame={pane,joint:far?70:45,line:"#8a6c5c",tilt:.28,bow:.45,mirror:.95,uv:true};
  const PINK={sky:"#c795bb",up:"#ecbccd",town:"#a57d92"},BLUE={sky:"#6fa4c9",up:"#4a8cba",town:"#3d6384"};
  const glass=(c,o={})=>clad.glass(std(c.town,.6,0),{...frame,...c,...o});
  const NEAR={across:42,roofs:60}; // New East Ocean Centre stands this close on the east side
  const COURSE=15-1.5*6,LEDGE=[.77,2.1,3.48,4.73]; // foot of a thin course; feet of the ledges
  // Black granite, polished (2020-10, 2022-05). Above the grey belt upright slabs of 0.56 by 1.12 m, their upright joints filled with
  // pale sealant, alternate with a thin course set off by half a slab, 1.5 m from course to course; below it slabs of 0.86 by
  // 0.67 m with ledges a shade lighter. High up the walls mirror the sky and, faintly, the houses
  // opposite; low down only the dark street, which shows no outline in them. Each side mirrors its own;
  // above the gallery the wall over the bus bays faces open sky and is pale with it (2007-11).
  const spark=far?null:hk.canvas(512,512,c=>{const rnd=hk.rng(77);c.fillStyle="#000";c.fillRect(0,0,512,512);for(let i=0;i<1700;i++){const v=90+rnd()*165|0;c.fillStyle=`rgb(${v},${v},${v*1.03|0})`;const d=rnd()<.2?2:1;c.fillRect(rnd()*512,rnd()*512,d,d);}}),shiny=[];
  if(spark){spark.wrapS=spark.wrapT=T.RepeatWrapping;spark.repeat.set(1.3,1.3);}
  function stones(side,across,tone,roofs){const lay=window.HK_PROPS.cladding({hk,across,roofs,seed:"concordia-"+side}),
      t=(color,o)=>{const m=std(color,.34,.05,{side:T.DoubleSide,...(far?{}:{emissive:"#ffffff",emissiveMap:spark,emissiveIntensity:.5})});shiny.push(m);return lay.tile(m,{color,uv:true,vary:.3,tilt:.11,...o});},
      high={gloss:{S:.56,W:.5,N:.34,E:.4,B:1}[side],sky:tone,up:side==="B"?"#c3c8cb":"#959799",town:side==="S"?"#8a8c8d":"#a2a4a5"};
    return {stone:t("#313134",{size:[560,far?1500:560],joint:far?12:9,grout:"#929392",at:[.3,far?COURSE:0],...high}),thin:t("#2c2c2f",{size:[560,380],joint:7,grout:"#6c6d6d",at:[.02,0],...high}),
      low:t("#2a2827",{size:[860,667],joint:far?10:7,grout:"#625e59",at:[.1,.133],gloss:.62,sky:"#565b5e",up:"#4b5155",town:"#4a4845",roofs:12})};}
  const STONE={S:stones("S",45,"#c6c8c8",17),W:stones("W",70,"#c0c2c2",14),N:stones("N",60,"#acafb0",12),E:stones("E",30,"#a7aaab",12),B:stones("B",90,"#e2e5e6",10)};
  // black louvres: a picture of slats, 0.15 m apart
  const slatted=hk.canvas(8,64,c=>{const g=c.createLinearGradient(0,0,0,64);g.addColorStop(0,"#3a3a3c");g.addColorStop(.3,"#222224");g.addColorStop(.55,"#09090a");g.addColorStop(1,"#09090a");c.fillStyle=g;c.fillRect(0,0,8,64);});slatted.wrapS=slatted.wrapT=T.RepeatWrapping;slatted.repeat.set(1,1/.15);
  const M={
    pink:glass(PINK),pinkE:glass(PINK,NEAR),blue:glass(BLUE),blueE:glass(BLUE,NEAR),
    recess:glass({sky:"#2f4a6a",up:"#22395a",town:"#182838"}), // two walls of the corner mirror each other: 2021-12
    ...STONE.S,trim:std("#4d4e50",.55,0,{side:T.DoubleSide}),seam:std("#242426",.9),party:clad.tile(std("#39393b",.7),{color:"#39393b",grout:"#232325",size:[1120,1120],joint:10,vary:.12,gloss:.12,uv:true}),
    jet:clad.tile(std("#242326",.3,.05,{side:T.DoubleSide}),{color:"#242326",grout:"#47464a",size:[900,900],joint:far?14:7,at:[.45,0],vary:.1,gloss:.6,tilt:.07,sky:"#565c60",up:"#484e52",town:"#454341",uv:true,roofs:12}),
    sheetY:std("#c29024",.5,.1,{emissive:"#c29024",emissiveIntensity:.08}),pale:clad.tile(std("#6a6d70",.45),{color:"#6a6d70",grout:"#4c4e51",size:[860,800],joint:7,vary:.09,gloss:.12,uv:true}),honed:clad.tile(std("#55585b",.6),{color:"#55585b",grout:"#47494c",size:[860,900],joint:5,vary:.05,gloss:.06,uv:true}),canopy:clad.tile(std("#5d5f61",.42),{color:"#5d5f61",grout:"#45474a",size:[1100,2000],joint:8,vary:.08,gloss:.3,uv:true}),
    balus:std("#a9bcb9",.08,0,{transparent:true,opacity:.34,side:T.DoubleSide,depthWrite:false}),slats:std("#ffffff",.7,0,{map:slatted}),
    band:clad.tile(std("#84878a",.5),{color:"#84878a",grout:"#4a4b4d",size:[860,900],joint:6,vary:.05,gloss:.25,uv:true}),
    gold:clad.metal(std("#e0c486",.36,.25),{sky:"#ecd6a2",up:"#d3b878",town:"#a98f5c",finish:"satin",panel:[2.4,2.4],tilt:.5,bow:.6,vary:.05,matte:.6,roofs:12}),letter:std("#e2c07c",.34,.35,{emissive:"#5c441c",emissiveIntensity:.3}),edge:std("#a88a52",.4,.45,{emissive:"#3a2e18",emissiveIntensity:.3}),mullion:std("#8f7150",.45,.4),
    window:clad.glass(std("#1c2a33",.15,.1),{sky:"#7fa9c4",up:"#4f7d9c",town:"#22313b",pane:[1.5,.85],tilt:.2,bow:.3,mirror:.8,uv:true}),
    step:std("#4b4947",.6),louvre:std("#2f2619",.8,0),grey:clad.glass(std("#a89fa3",.6,0),{sky:"#bdb3ba",up:"#c4bcc2",town:"#8d8590",pane,tilt:.25,bow:.3,mirror:.8,joint:0,uv:true}),dark:std("#15151a",.9,0,{side:T.DoubleSide}),post:clad.tile(std("#2b2a2e",.3,.05),{color:"#2b2a2e",grout:"#55545a",size:[1885,900],joint:10,vary:.05,gloss:.6,tilt:.1,sky:"#a9b4bd",town:"#3d3a3a",across:30,roofs:22}),soffit:clad.tile(std("#2c2a2e",.45),{color:"#2c2a2e",grout:"#5b5a5f",size:[600,600],joint:10,vary:.1,gloss:.35}),inside:std("#4d4942",.9,0,{side:T.DoubleSide,emissive:"#2a251c",emissiveIntensity:.35}),
    duct:std("#a87a28",.8,0,{emissive:"#4a310e",emissiveIntensity:.3}),gallery:std("#85796a",.85,0,{emissive:"#6a5636",emissiveIntensity:.3}),hall:clad.glass(std("#2b2620",.3,0,{emissive:"#4a3820",emissiveIntensity:.15}),{sky:"#7d8a90",up:"#4a5255",town:"#2a2723",pane:[.9,1.15],tilt:.2,bow:.2,mirror:.45,uv:true}),
    deck:std("#b59c92",.95),roof:std("#83735b",.95),felt:std("#6f7170",.9),sky:std("#a9bccb",.2,.3),sheet:std("#cbc6bb",.8),plant:std("#8b7f6e",.95),slab:std("#9a9086",.9),back:std("#8d8579",.9),chiller:std("#a59c90",.7),fan:std("#7a3f28",.8),
    floor:std("#6a6762",.95),pave:std("#a5665a",.95)};

  if(!far){const t=hk.canvas(64,64,c=>{for(const [x,y,f] of [[0,0,"#a5766a"],[32,0,"#c9c0b6"],[0,32,"#c9c0b6"],[32,32,"#a5766a"]]){c.fillStyle=f;c.fillRect(x,y,32,32);c.strokeStyle="rgba(70,62,58,.45)";c.strokeRect(x+.5,y+.5,31,31);}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(.77,.77);M.deck.map=t;M.deck.color.set("#ffffff");}
  if(!far)M.clear=clad.glass(std("#1d201f",.06,.1,{transparent:true,opacity:.5,depthWrite:false}),{sky:"#8f9ea3",up:"#66757a",town:"#2c2e2d",pane:[.9,1.1],tilt:.15,bow:.15,mirror:.3,joint:0,across:30,roofs:22,uv:true}); // the hall is built behind it

  // ---- polygons are gathered by material and built at the end; uv in metres. `out` is the way a face must look.
  const sheets=new Map(),key=new T.Vector3(),e1=new T.Vector3(),e2=new T.Vector3();
  function face(g,m,P,uv,out){
    const k=g.name+m.uuid;if(!sheets.has(k))sheets.set(k,{g,m,p:[],uv:[]});const s=sheets.get(k);
    e1.set(P[1][0]-P[0][0],P[1][1]-P[0][1],P[1][2]-P[0][2]);e2.set(P[2][0]-P[0][0],P[2][1]-P[0][1],P[2][2]-P[0][2]);key.crossVectors(e1,e2);
    const turn=out&&key.x*out[0]+key.y*out[1]+key.z*out[2]<0;
    for(let i=1;i<P.length-1;i++)for(const n of turn?[0,i+1,i]:[0,i,i+1]){s.p.push(...P[n]);s.uv.push(...(uv?uv[n]:[P[n][0],P[n][2]]));}
  }
  // A level polygon [[x,z],…], looking up or down.
  function flat(g,m,P,y,up=1){
    const tri=T.ShapeUtils.triangulateShape(P.map(p=>new T.Vector2(...p)),[]);
    for(const t of tri)face(g,m,t.map(i=>[P[i][0],y,P[i][1]]),null,[0,up,0]);
  }
  // An upright wall seen from outside, a to b with the building on the right hand of that way (clockwise on the map).
  // Panes are fitted to the length, so that a bar stands on every corner.
  function wall(g,m,a,b,y0,y1,y2=y1,{fit=0,base=0}={}){
    if(m===M.stone&&y1===y2)return rect(g,m,frameOf(a,b),0,Math.hypot(b[0]-a[0],b[1]-a[1]),y0,y1);
    const d=[b[0]-a[0],b[1]-a[1]],L=Math.hypot(...d),u=fit?Math.max(1,Math.round(L/fit))*fit:L;
    face(g,m,[[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y2,b[1]],[a[0],y1,a[1]]],[[0,y0-base],[u,y0-base],[u,y2-base],[0,y1-base]],[d[1],0,-d[0]]);
  }
  const bars=[],skins={all:[],south:[]};
  const skin=(m,a,b,y0,y1,y2=y1)=>{wall(tower,m,a,b,y0,y1,y2,{fit:BAY,base:FOOT});
    if(far)return;const d=[b[0]-a[0],b[1]-a[1]],L=Math.hypot(...d),n=Math.max(1,Math.round(L/BAY)),q={a,b,y0,y1:Math.min(y1,y2)};skins.all.push(q);if(m===M.pink&&Math.abs(d[1])<.2&&a[1]>24.8&&y0<FOOT+1)skins.south.push(q);
    for(let i=0;i<n;i++){const t=i/n;bars.push([a[0]+d[0]*t,y0,a[1]+d[1]*t,y1+(y2-y1)*t-y0,Math.atan2(d[0],d[1])]);}};
  const path=(m,P,y0,tops)=>P.slice(1).forEach((b,i)=>skin(m,P[i],b,y0,Array.isArray(tops)?tops[i]:tops,Array.isArray(tops)?tops[i+1]:tops));

  // ======== tower
  // The high ring: [x, z, top, foot of the wall that begins here, its glass]. Steps at the corners stand on lower roofs.
  const R=[[-40.1,-8.6,TOPB,DECK,"blue"],[-35.8,-12.8,TOPB,DECK,"blue"],[-32.5,-12.8,96.2,DECK,"blue"],[-32.5,-18.4,97.7,81.3,"recess"],[-32.5,-20.7,98.4,81.3,"recess"],[-30.1,-20.7,97.7,DECK,"blue"],[-24.6,-20.7,96.2,DECK,"blue"],[-24.6,-23.9,TOPB,DECK,"blue"],
    [-20.3,-28.2,97,FOOT,"blue"],[-2.9,-28.2,97,FOOT,"blueE"],[-1.1,-27,97,FOOT,"blueE"],[1.7,-27,97,FOOT,"blueE"],[5.1,-23.6,97,FOOT,"blueE"],[5.1,-18.1,97,DECK,"blueE"],[0,-13.1,95.2,DECK,"blueE"],[0,-11,95.2,DECK,"pinkE"],[5.6,-5.3,95.2,DECK,"pinkE"],[5.6,-9.7,96.2,LOBE,"pinkE"],[7.2,-8.1,95.3,LOBE,"pinkE"],
    [9.3,-10.2,TOPP,FOOT,"pinkE"],[15.4,-10.2,TOPP,FOOT,"pinkE"],[16.9,-8.7,TOPP,FOOT,"pinkE"],[16.9,6.7,TOPP,90.1,"pinkE"],[16.2,7.5,92.2,90.1,"pinkE"],[16.2,8.8,92.2,90.1,"pinkE"],[16.9,9.5,TOPP,90.1,"pinkE"],[16.9,13.6,96,90.1,"pinkE"],[14.2,16.3,94.5,90.1,"pinkE"],
    [14.1,22.3,96,90.1,"pink"],[8.1,22.2,94.4,90.1,"pink"],[7.6,22.8,94.7,90.1,"pink"],[5.4,24.9,TOPP,90.1,"pink"],[1.4,24.9,TOPP,90.1,"pink"],[0,23.6,TOPP,90.1,"pink"],[-1.3,24.9,TOPP,FOOT,"pink"],[-17,24.9,TOPP,FOOT,"pink"],[-18.9,23.7,TOPP,FOOT,"pink"],[-18.9,20.5,TOPP,DECK,"pink"],
    [-16.1,17.7,95.4,DECK,"pink"],[-16.1,15.8,95.4,DECK,"pink"],[-20.9,11,95.3,DECK,"pink"],[-22.5,11,95.3,DECK,"blue"],[-26.3,14.8,TOPB,FOOT,"blue"],[-32.8,14.8,TOPB,FOOT,"blue"],[-38.4,11.2,TOPB,FOOT,"blue"],[-38.4,8.4,TOPB,FOOT,"blue"],[-40.2,7.3,TOPB,FOOT,"blue"]];
  const inward=(P,d)=>P.map((p,i)=>{const n=P.length,dir=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[0]-a[0])/l,(b[1]-a[1])/l];},a=dir(P[(i+n-1)%n],p),b=dir(p,P[(i+1)%n]),m=[-(a[1]+b[1]),a[0]+b[0]],k=Math.min(1.6,2/Math.max(.2,m[0]**2+m[1]**2))*d;return [p[0]+m[0]*k,p[1]+m[1]*k,p[2]];});
  const RI=inward(R,.5);
  R.forEach((a,i)=>{const j=(i+1)%R.length,b=R[j],c=RI[i],d=RI[j];skin(M[a[4]],a,b,a[3],a[2],b[2]);
    face(tower,M.mullion,[[a[0],a[2],a[1]],[b[0],b[2],b[1]],[d[0],b[2],d[1]],[c[0],a[2],c[1]]],null,[0,1,0]);
    wall(roof,M.back,d,c,DECK-.2,b[2],a[2]);});
  // Faces that stop lower: the two bevelled lobes of the north-west corner, the edges of the two courts, the south-east steps.
  skin(M.blue,[-40.1,-14.3],[-36,-18.4],FOOT,LOW);path(M.recess,[[-36,-18.4],[-30.1,-18.4],[-30.1,-24.3]],FOOT,LOW);path(M.blue,[[-30.1,-24.3],[-26.1,-28.2],[-20.3,-28.2]],FOOT,LOW);
  skin(M.blue,[-40.1,-8.6],[-40.1,-14.3],FOOT,LOW);
  skin(M.blueE,[5.1,-18.1],[5.1,-16.6],FOOT,LOW);skin(M.blueE,[5.1,-16.6],[5.1,-10.2],LOBE,LOW);
  skin(M.pink,[-18.9,20.5],[-18.9,14.9],LOBE,LOW);skin(M.blue,[-18.9,14.9],[-22.5,14.9],LOBE,LOW);skin(M.blue,[-22.5,14.9],[-26.3,14.8],FOOT,LOW);
  skin(M.pinkE,[16.9,6.7],[16.9,17.4],FOOT,90.1);path(M.pinkE,[[16.9,17.4],[14.2,20.1],[14.1,22.3]],83.2,90.1);path(M.pink,[[14.1,22.3],[12,22.3],[11.5,22.8],[9.3,24.9]],83.2,90.1);skin(M.pink,[9.3,24.9],[-1.3,24.9],FOOT,90.1);
  path(M.pinkE,[[16.9,17.4],[16.9,23.4],[15.3,25]],FOOT,83.2);skin(M.pink,[15.3,25],[9.3,24.9],FOOT,83.2);
  // Striped bays where the two colours meet: 21 pink and 20 blue bands, pink first and last.
  const stripe=(P,p,b)=>P.slice(1).forEach((q,i)=>{for(let k=0;k<41;k++)wall(tower,k%2?b:p,P[i],q,FOOT+k*ROW,FOOT+(k+1)*ROW,undefined,{fit:BAY,base:FOOT});
    if(!far)for(let k=0;k<42;k++)beam(tower,M.mullion,[P[i][0],FOOT+k*ROW,P[i][1]],[q[0],FOOT+k*ROW,q[1]],.09,.10);});
  // Pointed fins on four faces; those over the street corner come down in front of the stone.
  const fin=(m,a,t,b,foot,tip=foot)=>{for(const [p,q,y,z,v,w] of [[a,t,95,93.6,foot,tip],[t,b,93.6,95,tip,foot]]){skin(m,p,q,Math.max(foot,tip),y,z);
      if(tip>foot)face(tower,m,[[p[0],v,p[1]],[q[0],w,q[1]],[v<w?p[0]:q[0],tip,v<w?p[1]:q[1]]],[[0,0],[2*BAY,w-v],[v<w?0:2*BAY,tip-foot]],[q[1]-p[1],0,p[0]-q[0]]);}
    face(tower,M.dark,[[a[0],foot,a[1]],[t[0],tip,t[1]],[b[0],foot,b[1]]],null,[0,-1,0]);if(tip>foot)for(const [p,q,y,z] of [[a,t,foot,tip],[t,b,tip,foot],[b,a,foot,foot]])beam(gilt,M.gold,[p[0],y,p[1]],[q[0],z,q[1]],.14,.14);
    face(tower,m,[[a[0],95,a[1]],[t[0],93.6,t[1]],[b[0],95,b[1]]],null,[0,1,0]);};

  // ======== parts in a frame: a wall from a (u 0) towards b, `out` metres in front of it
  const frameOf=(a,b,side=1)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[d[1]*side,-d[0]*side];return {L,d,n,at:(u,y,o=0)=>[a[0]+d[0]*u+n[0]*o,y,a[1]+d[1]*u+n[1]*o]};};
  const slab=(g,m,F,u0,u1,y0,y1,o,v=0,way=1)=>face(g,m,[F.at(u0,y0,o),F.at(u1,y0,o),F.at(u1,y1,o),F.at(u0,y1,o)],[[u0,y0-v],[u1,y0-v],[u1,y1-v],[u0,y1-v]],[F.n[0]*way,0,F.n[1]*way]);
  // An upright piece; black stone is laid in its courses.
  function rect(g,m,F,u0,u1,y0,y1,o=0){
    if(m!==M.stone)return slab(g,m,F,u0,u1,y0,y1,o);
    const K=STONE[F.n[1]<-.95&&F.at(u0,0)[0]>-2&&F.at(u0,0)[0]<30?"B":F.n[1]>.5?"S":F.n[0]<-.7?"W":F.n[1]<-.5&&F.at(u0,0)[0]<28?"N":"E"];
    const U=c=>K===STONE.B&&c<10.4?STONE.N:K,put=(mat,a,b,v)=>{a=Math.max(a,y0);b=Math.min(b,y1);if(b-a>.002)slab(g,mat,F,u0,u1,a,b,o,v);};
    if(far){put(K.low,-9,6.08,0);put(U(6).stone,6.08,10.5,0);put(K.stone,10.5,99,0);return;}
    let y=-9;for(const l of LEDGE){put(K.low,y,l,0);put(M.trim,l,l+.1,0);y=l+.1;}put(K.low,y,6.08,0);
    for(let k=0;k<12;k++){const c=COURSE+1.5*k;put(M.seam,Math.max(c-.01,6.08),c,0);put(U(c).thin,Math.max(c,6.08),c+.38,c);put(U(c).stone,Math.max(c+.38,6.08),c+1.49,c+.38);}
  }
  function box(g,m,F,u0,u1,y0,y1,o0,o1){
    rect(g,m,F,u0,u1,y0,y1,o1);const q=(P,n)=>face(g,m,P,null,n),f=F.at;
    q([f(u0,y1,o0),f(u1,y1,o0),f(u1,y1,o1),f(u0,y1,o1)],[0,1,0]);q([f(u0,y0,o0),f(u1,y0,o0),f(u1,y0,o1),f(u0,y0,o1)],[0,-1,0]);
    for(const [u,s] of [[u0,-1],[u1,1]])face(g,m,[f(u,y0,o0),f(u,y0,o1),f(u,y1,o1),f(u,y1,o0)],[[o0,y0],[o1,y0],[o1,y1],[o0,y1]],[F.d[0]*s,0,F.d[1]*s]);
  }
  function beam(g,m,a,b,w,h){const F=frameOf([a[0],a[2]],[b[0],b[2]]);if(Math.abs(a[1]-b[1])<.01){box(g,m,F,0,F.L,a[1]-h/2,a[1]+h/2,-w/2,w/2);slab(g,m,{...F,n:F.n},0,F.L,a[1]-h/2,a[1]+h/2,-w/2,0,-1);}
    else{const f=(t,dy,o)=>{const p=F.at(t*F.L,0,o);return [p[0],a[1]+(b[1]-a[1])*t+dy,p[2]];};for(const o of [-w/2,w/2])face(g,m,[f(0,-h/2,o),f(1,-h/2,o),f(1,h/2,o),f(0,h/2,o)],null,[F.n[0]*Math.sign(o),0,F.n[1]*Math.sign(o)]);for(const s of [-1,1])face(g,m,[f(0,s*h/2,-w/2),f(1,s*h/2,-w/2),f(1,s*h/2,w/2),f(0,s*h/2,w/2)],null,[0,s,0]);}}
  // A wall with holes [u0,u1,y0,y1,depth,back]: its stone is cut round them, each gets its sides and, if given, a back.
  function pierced(g,m,F,u0,u1,y0,y1,holes=[]){
    const cut=(lo,hi,i)=>[...new Set([lo,hi,...holes.flatMap(h=>[h[i],h[i+1]])])].filter(v=>v>=lo&&v<=hi).sort((a,b)=>a-b),U=cut(u0,u1,0),Y=cut(y0,y1,2);
    for(let j=0;j<Y.length-1;j++){let from=null;for(let i=0;i<U.length;i++){const c=i<U.length-1&&!holes.some(h=>h[0]<U[i+1]-.001&&h[1]>U[i]+.001&&h[2]<Y[j+1]-.001&&h[3]>Y[j]+.001);if(c&&from===null)from=U[i];if(!c&&from!==null){rect(g,m,F,from,U[i],Y[j],Y[j+1]);from=null;}}}
    for(const [a,b,c,d,deep,back] of holes){const f=F.at,uv=[[0,0],[deep,0],[deep,1],[0,1]];
      for(const [u,s] of [[a,1],[b,-1]])face(g,m===M.stone&&(d<6.2||deep>1.5)?M.jet:m,[f(u,c,0),f(u,c,-deep),f(u,d,-deep),f(u,d,0)],[[0,c],[deep,c],[deep,d],[0,d]],[F.d[0]*s,0,F.d[1]*s]);
      for(const [y,s] of [[c,1],[d,-1]])if(y>.05)face(g,m,[f(a,y,0),f(b,y,0),f(b,y,-deep),f(a,y,-deep)],[[a,0],[b,0],[b,deep],[a,deep]],[0,s,0]);
      if(back)rect(g,back,F,a,b,c,d,-deep);}
  }
  // The golden tube ladder with an hourglass head that stands beside every window of the podium.
  function ladder(F,u,y0,y1,head=true,w=.56){
    for(const s of [-1,1])box(gilt,M.gold,F,u+s*w/2-.05,u+s*w/2+.05,y0,y1-.75,.04,.24);
    for(let y=y0+.25;y<y1-.8;y+=.45)box(gilt,M.gold,F,u-w/2,u+w/2,y-.035,y+.035,.08,.18);
    const f=F.at,N=[F.n[0],0,F.n[1]];
    for(const o of [.24]){for(const s of [-1,1])face(gilt,M.gold,[f(u+s*w/2-.05,y1-.75,o),f(u+s*w/2+.05,y1-.75,o),f(u+.05*s+.04,y1-.34,o),f(u+.05*s-.04,y1-.34,o)],null,N);
      if(head)face(gilt,M.gold,[f(u-.06,y1-.36,o),f(u+.06,y1-.36,o),f(u+.42,y1,o),f(u-.42,y1,o)],null,N);}
    if(head)face(gilt,M.gold,[f(u-.42,y1,.24),f(u+.42,y1,.24),f(u+.42,y1,.04),f(u-.42,y1,.04)],null,[0,1,0]);
  }
  const rows=(F,u0,u1,Y,o=.1)=>{for(const y of Y)box(gilt,M.gold,F,u0,u1,y-.05,y+.05,-.05,o);};
  const louvre=(F,u0,u1,y0,y1,o=-.02)=>{rect(podium,M.louvre,F,u0,u1,y0,y1,o);for(let y=y0+.08;y<y1;y+=.2)box(gilt,M.gold,F,u0,u1,y-.022,y+.022,o,o+.10);};

  stripe([[5.1,-16.6],[7.8,-16.6],[9.4,-15.1],[9.3,-10.2]],M.pinkE,M.blueE);stripe([[-18.9,20.5],[-20.7,20.5],[-22.5,19.3],[-22.5,14.9]],M.pink,M.blue);
  fin(M.blue,[-20.3,-28.2],[-18.8,-29.6],[-17.4,-28.2],14,15.8);fin(M.blue,[-40.1,-5.6],[-41.7,-7.1],[-40.1,-8.5],14,15.8);
  fin(M.pink,[-1.4,24.9],[-2.8,26.3],[-4.3,24.9],20.8);fin(M.pinkE,[16.9,3.9],[18.4,5.4],[16.9,6.8],20.6);
  flat(tower,M.dark,[[-32.5,-20.7],[-30.1,-20.7],[-30.1,-18.4],[-32.5,-18.4]],81.3,-1);

  // ---- roofs of the tower
  const TOPRING=[[-40.1,-14.3],[-36,-18.4],[-30.1,-18.4],[-30.1,-24.3],[-26.1,-28.2],[-2.9,-28.2],[-1.1,-27],[1.7,-27],[5.1,-23.6],[5.1,-10.2],[7.2,-8.1],[9.3,-10.2],[15.4,-10.2],[16.9,-8.7],[16.9,6.7],[16.2,7.5],[16.2,8.8],[16.9,9.5],[16.9,13.6],[14.2,16.3],[14.1,22.3],[8.1,22.2],[7.6,22.8],[5.4,24.9],[1.4,24.9],[0,23.6],[-1.3,24.9],[-17,24.9],[-18.9,23.7],[-18.9,14.9],[-32.8,14.8],[-38.4,11.2],[-38.4,8.4],[-40.2,7.3]];
  flat(roof,M.roof,TOPRING,DECK);
  flat(roof,M.roof,[[5.1,-16.6],[7.8,-16.6],[9.4,-15.1],[9.3,-10.2],[7.2,-8.1],[5.1,-10.2]],LOBE);flat(roof,M.roof,[[-18.9,20.5],[-20.7,20.5],[-22.5,19.3],[-22.5,14.9],[-18.9,14.9]],LOBE);
  flat(roof,M.slab,[[16.9,13.6],[16.9,17.4],[14.2,20.1],[14.2,16.3]],90.1);flat(roof,M.slab,[[12,22.3],[11.5,22.8],[9.3,24.9],[5.4,24.9],[7.6,22.8],[8.1,22.2]],90.1);flat(roof,M.slab,[[1.4,24.9],[-1.3,24.9],[0,23.6]],90.1);flat(roof,M.slab,[[16.9,6.7],[16.9,9.5],[16.2,8.8],[16.2,7.5]],90.1);
  flat(roof,M.slab,[[16.9,17.4],[16.9,23.4],[15.3,25],[9.3,24.9],[11.5,22.8],[12,22.3],[14.1,22.3],[14.2,20.1]],83.2);
  const HOUSE=[[2,10.8],[-16.2,10.8],[-26.2,.8],[-26.1,-10.4],[-29.2,-10.4],[-29.2,-16.2],[-27.9,-17.4],[-9.5,-17.3],[-9.5,-14.2],[2.1,-2.5]];
  HOUSE.forEach((p,i)=>wall(roof,M.plant,p,HOUSE[(i+1)%HOUSE.length],DECK,97.2));flat(roof,M.felt,HOUSE,97.2);HOUSE.forEach((p,i)=>{const q=HOUSE[(i+1)%HOUSE.length];beam(roof,M.sheet,[p[0],97.3,p[1]],[q[0],97.3,q[1]],.34,.34);});
  const X=frameOf([0,0],[1,0],-1); // u = x, out = z
  const crate=(g,m,x0,x1,y0,y1,z0,z1)=>box(g,m,X,x0,x1,y0,y1,z0,z1);
  crate(roof,M.sheet,-16.7,-6.5,97.2,97.55,-7.2,4.5);
  // the notches between the two halves and the bevelled lobes of the corner are roofed in glass (its lattice shows from the street, 2022-05)
  for(const P of [[[-40.1,-14.3],[-36,-18.4],[-32.5,-18.4],[-32.5,-12.8],[-35.8,-12.8],[-40.1,-8.6]],[[-30.1,-24.3],[-26.1,-28.2],[-20.3,-28.2],[-24.6,-23.9],[-24.6,-20.7],[-30.1,-20.7]],[[0,-13.1],[5.1,-18.1],[5.1,-10.2],[5.6,-9.7],[5.6,-5.3],[0,-11]],[[-18.9,20.5],[-16.1,17.7],[-16.1,15.8],[-20.9,11],[-22.5,11],[-26.3,14.8],[-18.9,14.9]]])flat(roof,M.sky,P,DECK+.12);
  for(const [x0,x1,z0,z1] of [[-36.7,-34.3,-5.6,5.4],[-30.9,-28.5,-5.2,5.7],[4.4,6.8,-1.1,9.8],[10.4,12.8,-5.6,5.5],[-8.7,2.2,15.7,18.1],[-15.5,-4.6,-23.8,-21.3]]){
    const top=x0===4.4?96.2:95.4;crate(roof,M.chiller,x0,x1,DECK,top,z0,z1);const long=x1-x0>z1-z0;
    for(let i=0;i<8;i++)for(const s of [.27,.73]){const t=(i+.5)/8,x=long?x0+(x1-x0)*t:x0+(x1-x0)*s,z=long?z0+(z1-z0)*s:z0+(z1-z0)*t;crate(roof,M.fan,x-.45,x+.45,top,top+.06,z-.45,z+.45);}}

  // ======== podium
  // -- the black base under the tower at the north-west corner, standing back below the bevels
  const BASE=[[-40.2,7.3],[-40.1,-14.3],[-39.4,-15],[-37.1,-13.3],[-33.5,-16.6],[-33.6,-17.8],[-29.7,-21.8],[-26.6,-21.6],[-26.1,-27.4],[-26.1,-28.2],[-2.9,-28.2]];
  const TOW=[[-40.1,-14.3],[-36,-18.4],[-30.1,-18.4],[-30.1,-24.3],[-26.1,-28.2],[-2.9,-28.2],[-1.1,-27],[1.7,-27],[5.1,-23.6],[5.1,-16.6],[7.8,-16.6],[9.4,-15.1],[9.3,-10.2],[15.4,-10.2],[16.9,-8.7],[16.9,23.4],[15.3,25],[-17,24.9],[-18.9,23.7],[-18.9,20.5],[-20.7,20.5],[-22.5,19.3],[-22.5,14.9],[-32.8,14.8],[-38.4,11.2],[-38.4,8.4],[-40.2,7.3]];
  flat(podium,M.soffit,TOW,FOOT,-1);
  const belt=(F,u0,u1,Y=[[14,14.95],[6.08,6.97]])=>{for(const [a,b] of Y)box(podium,M.band,F,u0,u1,a,b,-.05,.03);};
  // west face, along z: u = z + 14.3
  const W=frameOf([-40.15,-14.3],[-40.15,7.3],-1),wz=z=>z+14.3;
  pierced(podium,M.stone,W,0,21.6,0,FOOT,[[wz(-3.7),wz(5.85),5.1,11.1,.45,M.dark],[wz(-8.4),wz(-7.2),7.6,11.6,.35,M.dark],[wz(-13.2),wz(-11.2),7.65,10.2,1.2,M.dark],[wz(-13.3),wz(-8.6),19.75,20.35,.8,M.dark],[wz(-4.4),wz(5.85),19.75,20.35,.8,M.dark]]);
  for(const [a,b] of [[-2.5,.5],[1.65,4.6]]){rect(podium,M.window,W,wz(a),wz(b),6.9,10.9,-.3);rows(W,wz(a)-.15,wz(b)+.15,[6.9,7.75,8.65,9.55,10.5],.12);louvre(W,wz(a),wz(b),5.15,6.55,-.2);}
  for(const z of [-3.2,1,5.2])ladder(W,wz(z),5.1,11.6);ladder(W,wz(-7.8),7.6,11.6);
  belt(W,0,21.6,[[14,14.95]]);
  // north face, along x: u = x + 26.1
  const N=frameOf([-26.1,-28.2],[-2.9,-28.2]),nx=x=>x+26.1;
  pierced(podium,M.stone,N,0,23.2,0,FOOT,[[nx(-14.1),nx(-4.5),4.85,11.1,.45,M.dark],[nx(-19),nx(-17.8),7.75,11.6,.35,M.dark],[nx(-25),nx(-21.5),7.75,10.2,1.2,M.dark],[nx(-8.3),nx(-4.7),.9,4.5,1.2,null]]);
  for(const [a,b] of [[-8.7,-5.7],[-13,-10]]){rect(podium,M.window,N,nx(a),nx(b),6.75,10.4,-.3);rows(N,nx(a)-.15,nx(b)+.15,[6.75,7.65,8.55,9.5,10.4],.12);louvre(N,nx(a),nx(b),4.95,6.55,-.2);}
  for(const x of [-5.1,-9.3,-13.6])ladder(N,nx(x),4.9,11.6);ladder(N,nx(-18.4),7.75,11.6);belt(N,0,23.2,[[14,14.95]]);
  // recessed corner with the tall window, and the curved two-storey front below it
  BASE.slice(1,9).forEach((p,i)=>{const q=BASE[i+2],F=frameOf(p,q);if(i===4){pierced(podium,M.stone,F,0,F.L,0,FOOT,[[.7,F.L-.7,8.3,17.8,.5,M.window]]);for(const u of [.95,F.L-.95])ladder(F,u,8.4,17.9,false,.5);rows(F,.9,F.L-.9,[9.6,10.5,11.4,12.3,13.2,14.1,15,15.9,16.8],.05);}
    else{rect(podium,M.stone,F,0,F.L,0,FOOT);if(i===2||i===6)ladder(F,F.L-1.1,11.7,18.3,false,.6);}belt(F,0,F.L,[[14,14.95]]);});
  const CURVE=[[-39.7,-15.2],[-38.2,-17.8],[-36.7,-20.3],[-35.8,-21.7],[-34.6,-23],[-33,-24.2],[-30.2,-25.9],[-27.1,-27.6]];
  wall(podium,M.stone,[-40.15,-14.3],CURVE[0],0,7.5);
  // plain black stone, a balustrade of glass between ladder posts, and five gilt screens of crossing house shapes over black
  // louvres; the two at the ends are short, and under the western one the whole bay is a deep recess with a door (2008-07, 2013-10)
  CURVE.slice(1).forEach((q,i)=>{const F=frameOf(CURVE[i],q),L=F.L;if(i>1)rect(podium,M.stone,F,0,L,0,7.5);else for(const [u,v,y] of i?[[0,1.42,3.25],[1.42,L,0]]:[[0,.47,0],[.47,L,3.25]])rect(podium,M.stone,F,u,v,y,7.5);rect(podium,M.balus,F,0,L,7.5,8.36);
    for(const [a,b,w] of [[8.44,8.54,.07],[8.3,8.36,.05]])box(gilt,M.gold,F,0,L,a,b,-w,w);});
  {const F=frameOf(CURVE[0],CURVE[1]),G=frameOf(CURVE[1],CURVE[2]),a=F.at(.47,0),b=CURVE[1],c=G.at(1.42,0),d=G.at(1.42,0,-2.3),e=F.at(.47,0,-2.3),pt=p=>p.length>2?[p[0],p[2]]:p;
    for(const [p,q] of [[a,e],[e,d],[d,c]]){const B=frameOf(pt(p),pt(q),1);rect(podium,M.jet,B,0,B.L,0,3.25);}flat(podium,M.soffit,[a,b,c,d,e].map(pt),3.25,-1);flat(podium,M.slab,[a,b,c,d,e].map(pt),.08);
    const B=frameOf(pt(e),pt(d),1),m=B.L/2;box(podium,M.dark,B,m-1.1,m+1.1,.08,2.5,.02,.06);for(const u of [m-1.14,m-.03,m+1.08])box(podium,M.edge,B,u,u+.06,.08,2.56,.04,.12);box(podium,M.edge,B,m-1.14,m+1.14,2.5,2.56,.04,.12);}
  {const D_=[0];for(let i=1;i<CURVE.length;i++)D_.push(D_[i-1]+Math.hypot(CURVE[i][0]-CURVE[i-1][0],CURVE[i][1]-CURVE[i-1][1]));
    const along=u=>{let i=1;while(i<CURVE.length-1&&D_[i]<u)i++;return [frameOf(CURVE[i-1],CURVE[i]),u-D_[i-1]];},pt=(u,y,o)=>{const [F,v]=along(u);return F.at(v,y,o);};
;
    for(let u=.3;u<D_.at(-1);u+=1.54){const [F,v]=along(u);for(const e of [-.09,.05])box(gilt,M.gold,F,v+e,v+e+.04,7.5,8.44,-.03,.03);if(!far)for(let y=7.62;y<8.3;y+=.14)box(gilt,M.gold,F,v-.06,v+.06,y,y+.03,-.02,.02);}
    // v: uprights from module to module; a house peaks over every pair, a wide roof over the middle, and a second roof crosses inside it
    for(const [a,b,y0,n,at0] of [[.47,4.42,4,7,1],[4.83,7.4,.5,5,0],[7.7,10.1,.5,6,0],[10.4,13.34,.5,5,0],[13.75,17.7,4,7,1]]){const k=(b-a)/n,top=6.2,ys=top-1.5*k*.9-.12,at=j=>a+k*(j+at0),yy=v=>ys+v*k*.9,o=.1,bar=ys-.45,
        up=(j,y,z)=>{const [F,v]=along(at(j));box(gilt,M.gold,F,v-.04,v+.04,y,z,.04,.14);},line=(i,y,j,z)=>beam(gilt,M.gold,pt(at(i),y,o),pt(at(j),z,o),.075,.08),roof=(...q)=>{for(const [i,v,j,w] of q)line(i,yy(v),j,yy(w));};
      for(let j=-at0;j<n-at0;j++){const p=pt(at(j),0,.03),q=pt(at(j+1),0,.03),F=frameOf([p[0],p[2]],[q[0],q[2]]);rect(podium,M.slats,F,0,F.L,y0,top);for(const y of [top-.04,y0+.04,bar,...(n<7?[bar-1.5,bar-3]:[])])line(j,y,j+1,y);}
      for(const j of [-at0,n-at0])up(j,y0,top);
      if(n===6){for(const j of [1,2,4,5])up(j,y0,ys);roof([0,0,1.5,1.5],[1.5,1.5,3,0],[3,0,4.5,1.5],[4.5,1.5,6,0],[1,0,2,1],[2,0,1,1],[4,0,5,1],[5,0,4,1],[2.3,1.6,3,.9],[3,.9,3.7,1.6]);
        for(const y of [yy(0)-.25,bar-1.5,bar-3])for(const e of [-1,1]){line(3+e*.55,y,3,y+.25);line(3+e*.55,y,3,y-.25);}for(const [p,q] of [[bar-1.25,yy(0)-.5],[bar-2.75,bar-1.75],[y0,bar-3.25]])up(3,p,q);
        if(!far)for(let y=bar-.5;y>y0+.3;y-=.5)for(const j of [1,4])line(j,y,j+1,y);}
      else{for(const j of [1,2,3,4,...(at0?[0,5]:[])])up(j,y0,ys);for(const j of [1,4])up(j,yy(1),top);roof([0,0,1,1],[1,1,2,0],[3,0,4,1],[4,1,5,0],[1,0,2.5,1.5],[2.5,1.5,4,0],[2,0,3,1],[3,0,2,1],[1,0,.5,.5],[4,0,4.5,.5]);if(at0){line(-1,ys,0,ys);line(5,ys,6,ys);}
        if(!far)for(let y=bar-.45;y>y0+.3;y-=.45)line(2,y,3,y);}}}
  flat(podium,M.slab,[...CURVE,[-26.6,-21.6],[-29.7,-21.8],[-33.6,-17.8],[-33.5,-16.6],[-37.1,-13.3],[-39.4,-15]],7.5);
  // stairs along both street sides up to the terrace: parapets with a golden rail
  const flight=(F,P,deep)=>{for(let i=0;i<P.length-1;i++){const [a,b]=[P[i],P[i+1]],q=[F.at(a[0],0,deep),F.at(b[0],0,deep),F.at(b[0],b[1],deep),F.at(a[0],a[1],deep)];face(podium,M.low,q,[[a[0],0],[b[0],0],[b[0],b[1]],[a[0],a[1]]],[F.n[0],0,F.n[1]]);
      face(podium,M.low,[F.at(a[0],0,deep-.3),F.at(b[0],0,deep-.3),F.at(b[0],b[1],deep-.3),F.at(a[0],a[1],deep-.3)],[[a[0],0],[b[0],0],[b[0],b[1]],[a[0],a[1]]],[-F.n[0],0,-F.n[1]]);
      face(podium,M.band,[F.at(a[0],a[1],deep),F.at(b[0],b[1],deep),F.at(b[0],b[1],deep-.3),F.at(a[0],a[1],deep-.3)],null,[0,1,0]);beam(gilt,M.gold,F.at(a[0],a[1]-.25,deep+.06),F.at(b[0],b[1]-.25,deep+.06),.1,.14);
      if(Math.abs(b[1]-a[1])<.01&&b[1]<3){const w=Math.sign(b[0]-a[0]),top=b[1]-1.05,m=Math.max(2,Math.round(top/.17));for(let k=0;k<m;k++){const e=b[0]+w*(.95-.29*k);box(podium,M.step,F,Math.min(a[0],e),Math.max(a[0],e),k?top*k/m:0,top*(k+1)/m,.02,deep-.3);}continue;}
      const n=Math.max(1,Math.round(Math.abs(b[1]-a[1])/.165)),lo=v=>Math.max(.05,v-1.05);
      for(let k=0;k<n;k++){const u0=a[0]+(b[0]-a[0])*k/n,u1=a[0]+(b[0]-a[0])*(k+1)/n,y=Math.max(lo(a[1]+(b[1]-a[1])*k/n),lo(a[1]+(b[1]-a[1])*(k+1)/n));box(podium,M.step,F,Math.min(u0,u1),Math.max(u0,u1),Math.max(0,y-.5),y,.02,deep-.3);}}
    for(const u of [P[0][0]]){const f=F.at;face(podium,M.low,[f(u,0,0),f(u,0,deep),f(u,P[0][1],deep),f(u,P[0][1],0)],[[0,0],[deep,0],[deep,P[0][1]],[0,P[0][1]]],[-F.d[0]*Math.sign(P[1][0]-P[0][0]),0,-F.d[1]*Math.sign(P[1][0]-P[0][0])]);}};
  flight(W,[[wz(-13.7),7.6],[wz(-7.4),7.6],[wz(2),2.05],[wz(5.2),2.05]],1.65);
  flight(N,[[nx(-24.6),7.75],[nx(-17.6),7.75],[nx(-8.7),2.5],[nx(-6.6),2.5]],2.6);
  // the outer walls of both stairs carry the grey band, the ledges as far as the slope lets them, and black louvres (2013-10, official texture)
  for(const [F,a,b,c,o,d,g] of [[N,nx(-24.6),nx(-17.6),nx(-8.7),2.6,5.25,[[nx(-23),nx(-15),1.9,4.9]]],[W,wz(-13.7),wz(-7.4),wz(2),1.65,5.55,[[wz(-12.9),wz(-9.6),3.1,4.45],[wz(-8.2),wz(-6.9),3.3,4.4]]]]){
    const end=y=>Math.min(c,b+(7.55-y)*(c-b)/d)-.25;rect(podium,M.band,F,a,end(6.95),6.1,6.95,o+.05);for(const l of LEDGE.slice(1))rect(podium,M.trim,F,a,end(l+.1),l,l+.1,o+.05);
    for(const [u,v,y,z] of g){rect(podium,M.slats,F,u,v,y,z,o+.08);for(const [p,q,t,w] of [[u,v,y-.06,y],[u,v,z,z+.06],[u-.06,u,y-.06,z+.06],[v,v+.06,y-.06,z+.06]])box(podium,M.trim,F,p,q,t,w,o,o+.12);}}
  // corner of Science Museum Road with the door of the library under a three-sided soffit
  const corner={};{const A=corner.A=frameOf([-40.2,7.3],[-38.4,8.4],-1),B=corner.B=frameOf([-38.4,8.4],[-38.4,11.2],-1);
    rect(podium,M.stone,A,0,A.L,0,FOOT);pierced(podium,M.stone,B,0,B.L,5.85,FOOT,[[.5,2.3,16.1,17.3,.15,M.louvre],[.5,2.3,12.9,14.05,.15,M.louvre]]);for(const F of [A,B])belt(F,0,F.L);
    // below it the two walls run on to an inner corner; the dark soffit slopes down to that corner
    const V=[-36.5,8.9],C=frameOf([-38.4,8.4],V,-1),D=corner.D=frameOf(V,[-38.4,11.2],-1);rect(podium,M.stone,D,0,D.L,0,5.85);pierced(podium,M.stone,C,0,C.L,0,5.85,[[.08,1.75,.5,3.48,.35,M.window]]);
    for(const u of [.08,1.15,1.75])box(gilt,M.gold,C,u-.06,u+.06,.5,3.48,-.3,.03);rows(C,.08,1.75,[.55,2.6,3.43],.03);
    face(podium,M.dark,[[-38.4,5.85,8.4],[-38.4,5.85,11.2],[V[0],4.9,V[1]]],null,[-1,-1,0]);
    const Q=[[-39.3,7.85],[-38.4,8.4],V,[-38.4,11.2],[-39.3,11.3]];flat(podium,M.slab,Q,.5);wall(podium,M.slab,[-39.3,11.3],[-39.3,7.85],0,.5);for(const [x,y] of [[-39.65,.33],[-40,.17]]){flat(podium,M.slab,[[x,7.6],[-38.4,8.4],[-38.4,11.2],[x,11.45]],y);wall(podium,M.slab,[x,11.45],[x,7.6],0,y);}}

  // -- street front with the golden name, along u from the library corner; `s` turns an x of the survey into u
  const S=frameOf([-38.4,11.2],[26.6,52.5],-1),s=x=>(x+38.4)*S.L/65,TALL=s(-7.7);
  const niches=Array.from({length:7},(_,i)=>{const x=-35.95+i*2.535;return [s(x),s(x+1.95),16.1,18.4,.9,null];});
  const bays=[[-34.9,-32.3,4.92],[-31.4,-28.9,4.92],[-27.8,-21.9,6.8],[-20.8,-18.3,6.8],[-17.2,-14.8,6.8]];
  pierced(podium,M.stone,S,0,s(3.2),0,15.3,[...bays.map(([a,b,y])=>y<6?[s(a),s(b),y,10.46,1.05,null]:[s(a),s(b),y,10.45,.4,M.window]),[s(-25.75),s(-19.8),0,5.9,1,null],[s(-18.3),s(-13.9),0,3.4,2.4,far?M.inside:null],[s(-7.9),s(3.2)-.001,0,5.85,1,null],[s(-35.72),s(-31.2),.02,3.55,2.2,null]]);
  pierced(podium,M.stone,S,0,TALL,15.3,19.6,niches);rect(podium,M.stone,S,TALL,S.L,15.3,17.6);rect(podium,M.stone,S,s(3.2),s(4.35),0,6.2);
  // the upright recess between the two parts of the front is lined with the same stone and closed at the top
  rect(podium,M.jet,S,s(3.2),s(4.35),6.2,15.3,-1.5);for(const [u,k] of [[s(3.2),1],[s(4.35),-1]]){const a=S.at(u,0,0),b=S.at(u,0,-1.5),F=k>0?frameOf([b[0],b[2]],[a[0],a[2]],-1):frameOf([a[0],a[2]],[b[0],b[2]],-1);rect(podium,M.jet,F,0,1.5,6.2,15.3);}
  for(const [y,k] of [[15.3,-1],[6.2,1]])flat(podium,M.jet,[S.at(s(3.2),0,0),S.at(s(4.35),0,0),S.at(s(4.35),0,-1.5),S.at(s(3.2),0,-1.5)].map(p=>[p[0],p[2]]),y,k);
  pierced(podium,M.stone,S,s(4.35),S.L,0,15.3,[[s(6.75),s(24.75),0,9.95,1,null]]);
  // each niche is a funnel: its back slopes out to the face, with a small upright block standing on the slope
  for(const [x] of niches){const w=s(1.95)-s(0),f=S.at;face(podium,M.stone,[f(x,16.1,0),f(x+w,16.1,0),f(x+w,18.4,-.9),f(x,18.4,-.9)],[[x,0],[x+w,0],[x+w,2.5],[x,2.5]],[S.n[0],.4,S.n[1]]);box(podium,M.stone,S,x+w*.3,x+w*.72,16.1,17.45,-.55,-.06);}
  box(podium,M.stone,S,TALL,S.L+.1,17,17.65,-.4,.28);box(podium,M.stone,S,s(-7.9),s(6.2),5.95,6.3,-.1,.22);
  {const P=[[0,15.2],[.72,15.2],[.78,15.15],[.78,14.95],[.72,14.88],[0,14.62]],f=S.at,a=s(-36.2),b=s(6.3);P.slice(1).forEach(([o,y],i)=>{const [q,v]=P[i];face(gilt,M.gold,[f(a,v,q),f(b,v,q),f(b,y,o),f(a,y,o)],null,[S.n[0]*(v-y),o-q,S.n[1]*(v-y)].map((c,k)=>k===1&&i>2?-Math.abs(c)-.01:c));});
    for(const [u,k] of [[a,-1],[b,1]])face(gilt,M.gold,P.map(([o,y])=>f(u,y,o)),null,[S.d[0]*k,0,S.d[1]*k]);}belt(S,0,s(-36.2));
  for(const [a,b,y] of bays){if(y>6){rows(S,s(a)-.1,s(b)+.1,[6.8,7.7,8.65,9.55,10.45],.14);continue;}
    const f=S.at,p=s(a),q=s(b);face(podium,M.window,[f(p,y,-.05),f(q,y,-1),f(q,10.46,-1),f(p,10.46,-.05)],[[0,y],[q-p,y],[q-p,10.46],[0,10.46]],[S.n[0],0,S.n[1]]);
    for(const h of [y,6.05,6.95,7.8,8.7,9.6,10.42]){const e=.05;for(const d of [-e,e])face(gilt,M.gold,[f(p-.1,h+d,.16),f(q+.1,h+d,.16),f(q+.1,h+d,-1),f(p-.1,h+d,-.08)],null,[0,d,0]);rect(gilt,M.gold,S,p-.1,q+.1,h-e,h+e,.16);}
    louvre(S,p,q,3.65,4.85,.05);}
  louvre(S,s(-27.8),s(-25.8),3.65,4.85,.05);louvre(S,s(-19.7),s(-13.9),3.5,6.1,.05);
  for(const x of [-35.45,-31.95,-28.35])ladder(S,s(x),3.7,11.6);ladder(S,s(-21.3),6.4,11.4,false);for(const x of [-17.8,-14.2])ladder(S,s(x),6.4,11.6);for(const x of [-6.9,-2,2.65])ladder(S,s(x),6.3,11.3);
  for(const x of [-5.8,-1.2]){louvre(S,s(x),s(x+3.1),9,10.2,.05);louvre(S,s(x+1.3),s(x+3.1),6.7,9,.05);}
  // The entrance, in metres along the front (u) and behind it (o below 0), its corners found on two photographs with solved
  // cameras (2022-05, 2022-11), which agree to half a metre. The hall is part of a circle: four bays with doors left of the
  // black column, two more above the canopy; then a glazed corner and three pairs of doors.
  const U0=s(6.75),U1=s(24.75),RING=Array.from({length:7},(_,i)=>{const a=(-80.2+16.8*i)*Math.PI/180;return [65+10.2*Math.sin(a),-14+10.2*Math.cos(a)];}),DOOR=-1.9,BLOCK=64;
  const at2=(u,o)=>{const p=S.at(u,0,o);return [p[0],p[2]];},plan=P=>P.map(p=>at2(...p)),between=(p,q)=>frameOf(at2(...p),at2(...q),-1),pane2=far?M.hall:M.clear;
  // gilt tracery: a frame, a bar to each side at every row, three uprights in the middle tied by pairs of short bars
  const tracery=(F,a,b,y0,y1,n,o)=>{const c=(a+b)/2,h=(y1-y0)/n,w=.035,bx=(u0,u1,v0,v1)=>box(gilt,M.gold,F,u0,u1,v0,v1,o-.05,o+.04);
    for(const u of [a+.05,b-.05])bx(u-.06,u+.06,y0,y1);for(const y of [y0+.05,y1-.05])bx(a,b,y-.06,y+.06);for(const k of [-.19,0,.19])bx(c+k-w*.8,c+k+w*.8,y0,y1);
    for(let i=1;i<n;i++){bx(a,c-.19,y0+h*i-w,y0+h*i+w);bx(c+.19,b,y0+h*i-w,y0+h*i+w);}
    if(!far)for(let i=0;i<=n;i+=Math.max(2,Math.round(n/3)))for(const k of [.12,.34]){const y=Math.min(y1-.2,y0+h*i+k*(i===n?-1:1));bx(c-.19,c+.19,y-.025,y+.025);}};
  const leaves=(F,a,b,y1,o)=>{const c=(a+b)/2;for(const u of [a+.05,c-.045,c+.045,b-.05])box(gilt,M.gold,F,u-.045,u+.045,.02,y1,o-.05,o+.04);for(const y of [.07,y1-.05])box(gilt,M.gold,F,a,b,y-.06,y+.06,o-.05,o+.04);};
  RING.slice(1).forEach((q,i)=>{const F=between(RING[i],q),L=F.L,a=.5,b=L-.5,low=i<4;
    pierced(podium,M.jet,F,0,L,low?0:6.9,9.95,[...(low?[[a,b,.02,2.5,.3,pane2]]:[]),[a,b,low?3.05:7.35,9.1,.3,pane2]]);if(low)leaves(F,a,b,2.5,-.2);tracery(F,a,b,low?3.05:7.35,9.1,low?7:2,-.2);});
  {const G=between([BLOCK,DOOR],[U1,DOOR]),w=v=>v-BLOCK,doors=[[66.25,68.15],[68.95,70.75],[71.5,73.3]];
    pierced(podium,M.jet,G,0,G.L,0,6.9,[[0,1.5,.35,5.75,.3,pane2],...doors.map(([a,b])=>[w(a),w(b),.02,5.75,.3,!far&&a>68.5&&a<71?null:pane2]),[w(74),w(74.68),.35,5.75,.3,pane2]]);
    if(!far)rect(podium,M.clear,G,w(68.95),w(70.75),2.5,5.75,-.3); // the middle door stands open near by: its two leaves are in close/
    for(const [a,b] of doors){if(far||a<68.5||a>71)leaves(G,w(a),w(b),2.5,-.2);tracery(G,w(a),w(b),2.56,5.75,4,-.2);}
    for(const u of [.06,1.44,w(74.05),w(74.63)])box(gilt,M.gold,G,u-.05,u+.05,.35,5.75,-.25,-.16);for(const y of [.4,1.6,2.7,3.8,4.8,5.7])for(const [a,b] of [[0,1.5],[w(74),w(74.68)]])box(gilt,M.gold,G,a,b,y-.045,y+.045,-.25,-.16);
    const J=between([BLOCK,-3.84],[BLOCK,DOOR]);pierced(podium,M.jet,J,0,J.L,0,6.9,[[J.L-1,J.L,.35,5.75,.3,pane2]]);box(gilt,M.gold,J,J.L-.1,J.L,.35,5.75,-.2,0);for(const y of [.4,1.6,2.7,3.8,4.8,5.7])box(gilt,M.gold,J,J.L-1,J.L,y-.045,y+.045,-.2,-.05);
    const roof_=[[BLOCK,DOOR],[U1,DOOR],[U1,-4.45],...RING.slice(5).reverse(),RING[5],[BLOCK,-3.84]].filter((p,i,A)=>i===0||Math.hypot(p[0]-A[i-1][0],p[1]-A[i-1][1])>.05);flat(podium,M.slab,plan(roof_),6.92);
    const e=between([68.59,-4.45],[U1,-4.45]);rect(podium,M.jet,e,0,e.L,6.9,9.95);
    // canopy: a thick pointed slab of grey stone with bevelled edges and rounded corners (2022-05), from the column to 2.2 m over the pavement (official roof plan)
    const P=[[63.1,-3.4],[65.1,1.5],[65.5,2],[66.1,2.2],[72.8,2],[73.4,1.85],[74.9,.65],[75.1,.3],[75.1,.01],[U1,.01],[U1,DOOR+.02],[BLOCK,DOOR+.02]],less=d=>P.map(([u,o],i)=>i>0&&i<8?[u+(u<69?d:-d)*.6,o-d]:i?[u,o]:[u+d*.5,o]);
    flat(podium,M.canopy,plan(less(.16)),7.42);flat(podium,M.soffit,plan(less(.2)),6.62,-1);
    for(const [p,q,y,z] of [[less(.2),P,6.62,6.84],[P,P,6.84,7.28],[P,less(.16),7.28,7.42]])for(let i=0;i<8;i++){const a=at2(...p[i]),b=at2(...p[i+1]),c=at2(...q[i+1]),d=at2(...q[i]),e=between(P[i],P[i+1]);face(podium,M.canopy,[[a[0],y,a[1]],[b[0],y,b[1]],[c[0],z,c[1]],[d[0],z,d[1]]],[[i*1.1,y],[i*1.1+e.L,y],[i*1.1+e.L,z],[i*1.1,z]],[e.n[0],y>7?.5:y<6.7?-.5:0,e.n[1]]);}
    const col=new T.Mesh(new T.CylinderGeometry(.6,.6,9.95,far?10:28,1),M.post);col.position.set(...S.at(62.6,4.97,-2.45));col.name="column";podium.add(col);
    // sides of the great opening
    for(const [u,o1,k] of [[U0,-12.3,1],[U1+.02,-10,-1]]){rect(podium,M.stone,frameOf(at2(u,-1),at2(u,o1),k),0,-o1-1,u===U0?6.05:0,9.95);}
    const back=between([U0,-12.3],RING[0]);rect(podium,M.stone,back,0,back.L,6.05,9.95);}
  // -- east block along the slip road: car park entrances, grilles and ladders; u = 0 at (36.2, -18.4)
  const E=frameOf([36.2,-18.4],[66.4,-10.5]),ex=x=>(x-36.2)*E.L/30.2;
  pierced(podium,M.stone,E,0,E.L,0,16.65,[[ex(39.2),ex(47.2),0,4.7,1,null],[ex(49.5),ex(57.6),0,4.7,1,null],[ex(40.1),ex(45.9),6.1,10.9,.3,M.window],[ex(50.4),ex(56.2),6.1,10.9,.3,M.window]]);
  belt(E,0,E.L,[[14,14.8],[5.8,6.1]]);box(podium,M.stone,E,0,E.L,16,16.7,-.3,.35);
  for(const [a,b] of [[40.1,45.9],[50.4,56.2]]){rows(E,ex(a),ex(b),[6.3,7.7,9.2,10.5],.05);for(let i=0;i<=10;i++){const u=ex(a+(b-a)*i/10);box(gilt,M.gold,E,u-.022,u+.022,6.1,10.9,-.05,0);}louvre(E,ex(a)-1,ex(b)+1,4.9,5.7,.05);}
  for(const x of [39.6,46.5,49.9,56.9,63.7])ladder(E,ex(x),5.9,11.5);louvre(E,ex(62.5),ex(65),2.7,5.7,.05);
  // party wall with New East Ocean Centre
  wall(podium,M.stone,[66.4,-10.5],[66.5,-10.1],0,16.65);wall(podium,M.party,[66.5,-10.1],[26.6,52.5],0,16.65); // no photograph shows this side
  // -- bus hall: open to the north under the tower, its windows above, the golden truss in front
  const H=frameOf([5.2,-12],[29.8,-12]),hx=x=>x-5.2;
  pierced(podium,M.stone,H,0,24.6,0,19.6,[[hx(16.6),hx(27.1),0,6.04,.8,null],[hx(16.6),hx(27.1),8.05,10.5,3.2,M.gallery],[hx(8.2),hx(15.9),0,6.04,.8,null],[hx(8.2),hx(15.9),8.05,10.5,3.2,M.gallery]]);
  // the gallery over the bays is open: a balustrade of glass and gold, a pale wall behind it
  for(const [a,b] of [[16.6,27.1],[8.2,15.9]]){rect(podium,M.balus,H,hx(a),hx(b),8.05,8.78,-.12);box(gilt,M.gold,H,hx(a),hx(b),8.78,8.85,-.17,-.07);for(let x=a+.9;x<b-.4;x+=1.63){for(const k of [0,.2])box(gilt,M.gold,H,hx(x+k),hx(x+k)+.05,8.05,8.8,-.17,-.07);if(!far)for(let y=8.15;y<8.75;y+=.15)box(gilt,M.gold,H,hx(x),hx(x+.2),y,y+.03,-.15,-.09);}}
  wall(podium,M.stone,[-2.1,-27.6],[-1.8,-12.2],0,10.6);wall(podium,M.stone,[-1.8,-12.2],[5.2,-12],6.04,10.6);
  // the third bay, under the tower, is framed in yellow sheet with rounded corners; dark windows over it (official texture, 2007-11)
  {const F=frameOf([-1.8,-12.2],[5.2,-12]),L=F.L;rect(podium,M.window,F,.3,L-.2,7.3,10.2,.07);for(let u=.3;u<L;u+=1.6)box(podium,M.trim,F,u-.04,u+.04,7.3,10.2,0,.12);
    for(const [a,b,c,d] of [[.1,.85,0,5.9],[L-.85,L-.1,0,5.9],[.85,L-.85,5.15,5.9]])box(podium,M.sheetY,F,a,b,c,d,-.5,.15);for(const [u,e] of [[.85,1],[L-.85,-1]])face(podium,M.sheetY,[F.at(u,5.16,.14),F.at(u+e*.55,5.16,.14),F.at(u,4.6,.14)],null,[F.n[0],0,F.n[1]]);}
  for(const [a,b] of [[[-2.9,-28.2],[-1.1,-27]],[[-1.1,-27],[1.7,-27]],[[1.7,-27],[5.1,-23.6]]])wall(podium,M.stone,a,b,10.6,FOOT);
  {const F=frameOf([5.1,-23.6],[5.1,-12]);pierced(podium,M.stone,F,0,F.L,10.6,FOOT,[[1,2.8,18.3,19.5,.15,M.louvre],[1,2.8,15.9,17.1,.15,M.louvre],[1,2.8,12.7,14,.15,M.louvre]]);}
  flat(podium,M.soffit,[[-2.9,-28.2],[-1.1,-27],[1.7,-27],[5.1,-23.6],[5.2,-12],[-1.8,-12.2]],10.6,-1);
  for(const [x,z] of [[4.4,-23],[4.6,-12.6]])crate(podium,M.stone,x-.6,x+.6,0,10.6,z-.6,z+.6);
  {const P=[[29.8,-12],[30.5,-12.7],[36.2,-18.4]];for(let i=0;i<2;i++)wall(podium,M.stone,P[i],P[i+1],0,i?16.65:19.6);}
  // the block of the car ramp (2007-11; its outline from the official plan): polished slabs crossed by weak honed bands, darker at the
  // foot, under a black cornice, with a pale louvre
  {const Q=[[30.5,-12.7],[27.3,-15.9],[30.8,-19.3],[33.9,-16.2]],K=STONE.N.low,Y=[[0,2.3,K],[2.3,2.42,M.honed],[2.42,3.9,K],[3.9,4.7,M.pale],[4.7,5.55,M.honed],[5.55,9.35,M.pale],[9.35,9.8,M.seam]];for(let i=0;i<3;i++){const F=frameOf(Q[i],Q[i+1]);for(const [a,b,m] of Y)rect(podium,m,F,0,F.L,a,b);box(podium,M.seam,F,-.08,F.L+.08,9.55,9.85,-.2,.12);if(i===1){rect(podium,M.sheet,F,1,F.L-1,2.6,3.5,.02);if(!far)for(let y=2.68;y<3.45;y+=.13)rect(podium,M.slats,F,1.06,F.L-1.06,y,y+.06,.035);}}flat(podium,M.slab,Q,9.8);}
  // The space frame: two layers of square pyramids, four rows of nodes above and three below, twelve bays of 2.56 m from the tower to
  // the slanting wall, standing 5.6 m out from the stone. Bays were counted on the official texture, depth and height worked out
  // from the perspective of the photograph of 2007; struts tie it to the wall in every third bay.
  {const x0=5.3,k=2.56,z0=-12.35,d=1.75,A=14.3,B=12.8,t=far?.16:.125,g=(a,b,w=t)=>beam(gilt,M.gold,a,b,w,w),end=z=>z>-12.7?29.7:17.7-z,a=(i,j)=>[x0+k*j,A,z0-d*i],b=(i,j)=>[x0+k*(j+.5),B,z0-d*(i+.5)],ok=p=>p[0]<end(p[2]);
    for(let i=0;i<4;i++){g([5.2,A,z0-d*i],[end(z0-d*i),A,z0-d*i]);if(i<3)g([5.2,B,z0-d*(i+.5)],[end(z0-d*(i+.5)),B,z0-d*(i+.5)]);
      for(let j=0;j<12;j++){if(!ok(a(i,j)))continue;if(i<3)g(a(i,j),a(i+1,j));if(i===3||!ok(b(i,j)))continue;if(i<2)g(b(i,j),b(i+1,j));for(const q of [a(i,j),a(i,j+1),a(i+1,j),a(i+1,j+1)])if(ok(q))g(b(i,j),q,t*.85);}}
    // both ends are taken up by a member along the wall they meet, at each level, with a plate at every chord
    for(const [y,n,e] of [[A,4,0],[B,3,.5]]){g([5.22,y,z0-d*e],[5.22,y,z0-d*(n-1+e)],t*1.2);g([29.95,y,-12.25],[17.62-(z0-d*(n-1+e)),y,z0-d*(n-1+e)],t*1.2);for(let i=0;i<n;i++){const z=z0-d*(i+e),x=end(z);crate(podium,M.seam,5.1,5.26,y-.22,y+.22,z-.2,z+.2);if(z<-12.7)crate(podium,M.seam,x-.12,x+.2,y-.22,y+.22,z-.2,z+.2);}}
    // the polished wall gives the frame back, dark, as one sees it from the bus lane (2007-11): where the eye there meets each member
    if(!far){const w=p=>{const e=-12-p[2],q=22/(22+e);return [19.9+(p[0]-19.9)*q,1.6+(p[1]-1.6)*q];},m=new T.MeshBasicMaterial({color:"#0c0d0f",transparent:true,opacity:.34,depthWrite:false}),ray=(p,q)=>{const [x,y]=w(p),[X,Y]=w(q),l=Math.hypot(X-x,Y-y),nx=(y-Y)/l*.045,ny=(X-x)/l*.045;face(podium,m,[[x-nx,y-ny,-12.03],[X-nx,Y-ny,-12.03],[X+nx,Y+ny,-12.03],[x+nx,y+ny,-12.03]],null,[0,0,-1]);};
      for(let i=1;i<4;i++)for(let j=0;j<9;j++){ray(a(i,j),a(i,j+1));if(i<3)ray(b(i,j),b(i,j+1));for(const q of [a(i,j),a(i,j+1),a(i-1,j),a(i-1,j+1)])ray(b(i-1,j),q);}}
    for(const j of [1,4,7]){const x=x0+k*(j+.5),w=[x,B-.35,-12.05];for(const q of [b(0,j),a(0,j),a(0,j+1)])g(q,w);crate(podium,M.seam,x-.35,x+.35,A-.15,A+.15,-12.4,-12);}
    crate(gilt,M.gold,5.3,12.6,A+.06,A+.2,-17.85,-17.45);}
  // inside: floor and ceiling; what stands in the hall is in close/
  const PLOT=[[-40.2,7.3],[-40.1,-14.3],[-33.5,-16.6],[-26.1,-21.6],[-26.1,-28.2],[-2.9,-28.2],[-1.1,-27],[1.7,-27],[5.1,-23.6],[5.2,-12],[29.8,-12],[36.2,-18.4],[66.5,-10.1],[26.6,52.5],[-38.4,11.2],[-38.4,8.4]];
  flat(ground,M.floor,PLOT,.06);
  flat(podium,M.inside,[[-39.8,7],[-39.8,-13.9],[-26.3,-21],[-26,-27.8],[-2.3,-27.8],[-2,-12.1],[29.7,-11.8],[36.2,-17.9],[65.8,-10],[38.2,33.6],...plan([[U1+.1,-20.1],[54.85,-20.1],[54.85,-12.3],[U0,-12.3],[U0,-.9]]),[-38,10.8]],6.05,-1);
  flat(podium,M.soffit,[S.at(U0-.1,0,-.9),S.at(U1+.1,0,-.9),S.at(U1+.1,0,-9.5),S.at(U0-.1,0,-12.35)].map(p=>[p[0],p[2]]),9.95,-1);
  // -- decks on the podium: cars park at 15.1 m and, inside a parapet, at 17.2 m; a stone neck carries the tower
  const NECK=[[-38.2,11],[-33.7,13.6],[-18.9,13.6],[-18.9,23],[16.9,22.9],[16.9,-8.5],[5.2,-8.5],[5.2,-12]];
  for(let i=0;i<NECK.length-1;i++)wall(podium,M.stone,NECK[i+1],NECK[i],15.1,FOOT);
  flat(podium,M.deck,[[-38.4,11.2],[-33.7,13.6],[-18.9,13.6],[-18.9,23],[16.9,22.9],[16.9,-8.5],[5.2,-8.5],[5.2,-12],[29.8,-12],[36.2,-18.4],[66.5,-10.1],[26.6,52.5]],15.1);
  const UP=[[16.9,-12],[39.1,-12],[44.9,-6],[44.9,19.8],[41.6,24.9],[16.9,24.9]];flat(podium,M.deck,UP,17.2);
  for(let i=0;i<5;i++){wall(podium,M.stone,UP[i],UP[i+1],15.1,i===0?19.6:19.6);const J=inward(UP.map(p=>[...p,0]),.8);wall(podium,M.stone,J[i+1],J[i],17.2,19.6);face(podium,M.band,[[UP[i][0],19.6,UP[i][1]],[UP[i+1][0],19.6,UP[i+1][1]],[J[i+1][0],19.6,J[i+1][1]],[J[i][0],19.6,J[i][1]]],null,[0,1,0]);}
  {const A=[[-38.1,11.1],[-33.7,13.6],[-18.9,13.6],[-18.9,23.1],[-10.8,23.1],[-10.8,25.7],[-12,27.6]];flat(podium,M.slab,A,18.3);wall(podium,M.stone,[-10.8,23.1],[-10.8,25.7],15.1,18.3);wall(podium,M.stone,[-10.8,25.7],[-12,27.6],15.1,18.3);
    const B=[[59.4,-12],[66.2,-10.2],[61,-2.3],[57.5,-4.3]];flat(podium,M.slab,B,16.6);wall(podium,M.stone,B[2],B[3],15.1,16.6);wall(podium,M.stone,B[3],B[0],15.1,16.6);}
  const coping=(F,u0,u1,y)=>{rect(podium,M.stone,frameOf([F.at(u1,0,-.45)[0],F.at(u1,0,-.45)[2]],[F.at(u0,0,-.45)[0],F.at(u0,0,-.45)[2]],F===S?-1:1),0,u1-u0,15.1,y);face(podium,M.band,[F.at(u0,y,0),F.at(u1,y,0),F.at(u1,y,-.45),F.at(u0,y,-.45)],null,[0,1,0]);};
  coping(S,0,TALL,19.6);coping(S,TALL,S.L,17.6);coping(E,0,E.L,16.65);coping(H,0,24.6,19.6);
  {const F=frameOf([66.5,-10.1],[26.6,52.5]);coping(F,0,F.L,16.65);}
  crate(podium,M.stone,26.2,31.7,17,23.7,19.1,24.4);crate(podium,M.stone,31.7,34.4,17,20.7,19.2,23.95);crate(podium,M.stone,37.5,44.3,17,20.8,19.2,22);

  // ======== the golden name, a script of its own: outlines traced on two photographs laid flat on the wall (2022-05, 2022-11),
  // in centimetres, set out between the ends the official model gives the word (x 6.5 to 23.9); a figure inside another is a hole. Each letter is a box of gilt metal on pins.
  {const INK=[[239,377,223,375,211,372,189,366,171,358,161,353,147,344,124,326,110,311,98,295,87,279,76,259,66,235,62,209,61,192,63,177,68,162,76,148,85,137,95,129,109,123,123,119,134,118,145,118,167,122,190,130,212,143,232,159,244,173,256,193,261,203,263,211,263,222,259,230,257,233,254,234,250,234,247,232,241,227,231,212,223,193,219,184,211,170,207,165,199,158,188,153,178,148,169,146,149,145,139,147,128,151,120,156,113,163,107,171,102,182,99,192,98,203,99,217,102,237,108,253,123,280,138,300,155,317,172,330,191,341,212,349,224,351,238,351,248,349,256,345,262,339,266,329,269,319,273,289,277,279,283,274,289,272,296,272,302,277,305,281,307,287,309,319,316,347,316,355,313,363,310,366,305,369,291,374,270,377],
[380,272,364,268,343,260,323,247,313,238,298,222,287,206,270,175,267,167,265,159,266,150,273,134,279,126,288,121,298,118,310,118,323,121,336,128,348,137,362,152,370,164,377,177,381,191,382,206,380,216,376,225,372,228,368,229,357,229,338,225,329,221,326,217,325,214,327,211,331,209,342,207,347,206,351,202,352,197,351,188,341,163,335,152,327,144,321,141,314,139,308,139,303,141,299,144,296,150,295,157,295,164,298,178,309,207,322,226,330,235,342,244,353,249,365,251,386,251,391,253,395,256,398,263,398,266,396,269,391,272],
[449,266,442,264,428,256,422,253,419,250,419,246,420,238,419,233,376,134,374,127,375,122,379,119,385,119,391,122,398,127,411,143,438,185,455,204,477,226,487,232,490,233,492,231,491,225,483,210,446,150,441,136,441,131,443,127,450,121,453,119,457,119,478,130,483,134,485,139,485,155,489,166,496,180,515,205,523,218,529,232,531,244,531,251,528,257,524,262,518,265,508,266,497,263,483,256,468,246,464,244,461,245,460,248,458,259,456,263,453,265],
[619,271,609,269,597,265,584,258,574,252,558,238,536,213,532,207,528,198,521,184,517,172,514,155,515,149,517,144,526,128,533,121,538,119,543,117,557,117,569,121,585,130,604,145,623,163,627,165,629,164,630,162,633,149,638,135,642,129,648,123,657,119,668,117,678,118,691,122,698,125,706,130,725,148,736,164,743,178,745,187,746,197,746,207,745,214,742,221,738,225,733,228,726,229,716,228,705,225,695,220,691,216,690,212,693,209,708,206,713,203,716,200,716,195,715,191,707,170,702,158,693,145,689,142,685,140,676,139,669,141,664,147,661,156,661,166,664,177,670,196,676,210,689,228,697,236,704,241,713,246,722,249,731,250,747,249,754,251,758,254,761,258,762,262,761,266,759,269,754,271,747,271,737,269,715,262,696,252,681,241,662,221,649,207,637,188,633,187,623,189,617,187,610,181,594,159,583,147,572,140,567,138,562,138,557,139,553,143,550,149,549,157,550,166,552,183,559,203,565,214,575,229,588,239,599,245,605,245,609,243,611,239,614,228,617,223,621,222,625,224,628,231,630,242,634,255,634,262,633,266,630,269,625,271],
[978,349,952,342,944,339,939,335,938,332,939,330,948,322,949,319,949,315,927,273,923,267,917,264,881,247,879,248,878,250,876,260,874,264,871,266,867,267,861,267,853,265,823,254,819,256,817,263,815,265,812,267,808,267,795,263,784,256,779,251,776,247,775,242,773,226,770,213,757,184,730,131,728,126,730,121,735,119,742,119,749,123,756,129,761,138,772,163,788,194,796,206,811,221,826,232,842,238,851,240,858,241,863,240,865,237,862,232,845,215,824,187,815,173,810,160,807,149,807,143,817,126,823,120,832,116,843,115,853,118,867,125,872,126,876,124,883,118,889,117,895,119,926,137,931,141,931,147,929,150,920,152,917,154,915,160,916,170,925,193,938,215,946,225,967,243,971,248,971,252,970,255,961,263,960,268,962,276,977,315,984,339,985,344,984,347,981,349],
[914,238,919,238,922,236,922,233,921,229,916,222,904,216,899,210,896,203,885,174,874,155,869,147,864,143,856,141,849,141,844,142,840,146,839,151,839,157,841,167,845,180,857,200,868,214,884,226,900,234],
[1023,267,1018,266,990,253,987,250,985,247,983,235,975,219,971,203,963,193,957,180,948,159,941,141,941,134,943,128,950,121,956,118,961,117,967,119,983,129,987,133,987,137,981,143,980,148,980,154,983,169,993,196,1012,232,1027,258,1028,262,1027,265,1026,267],
[1153,268,1132,265,1109,260,1074,244,1055,232,1046,225,1027,208,1015,195,1005,179,998,166,993,153,993,144,994,140,1003,128,1010,122,1020,117,1034,116,1046,118,1066,123,1071,122,1082,117,1092,116,1102,120,1112,127,1113,131,1114,134,1110,144,1110,149,1111,155,1121,173,1125,182,1125,188,1121,197,1120,201,1121,207,1127,220,1133,231,1138,237,1144,239,1158,240,1163,241,1168,245,1170,250,1171,257,1168,264,1162,267],
[1022,312,1016,311,1009,307,1004,302,1002,298,1003,293,1008,287,1013,283,1019,281,1026,281,1032,284,1036,289,1038,295,1037,302,1034,308,1029,311],
[1107,239,1111,239,1114,237,1116,234,1116,231,1110,217,1103,194,1093,175,1088,169,1075,161,1066,151,1061,147,1051,144,1043,144,1037,146,1033,150,1031,155,1031,161,1033,168,1038,182,1042,191,1047,200,1060,216,1073,227,1089,235,1098,238],
[1462,354,1441,352,1421,349,1400,343,1381,336,1359,325,1340,313,1317,293,1306,280,1302,271,1299,261,1298,254,1301,250,1308,243,1318,229,1327,222,1333,219,1340,217,1350,216,1356,217,1360,220,1369,233,1371,237,1371,241,1369,243,1366,244,1353,244,1347,244,1342,247,1337,251,1332,257,1330,264,1331,272,1334,280,1338,287,1345,294,1357,304,1367,310,1383,318,1395,322,1406,324,1411,323,1412,320,1412,317,1402,297,1385,244,1374,216,1361,175,1342,132,1341,125,1344,121,1350,118,1355,119,1365,122,1371,123,1376,123,1388,120,1394,119,1401,122,1408,127,1415,134,1418,141,1418,146,1415,148,1411,148,1393,146,1389,148,1387,151,1388,156,1398,174,1408,198,1411,203,1415,205,1419,206,1462,207,1481,210,1500,217,1521,230,1525,231,1534,232,1538,235,1540,241,1543,255,1551,273,1554,285,1554,296,1552,306,1549,316,1544,325,1539,332,1531,339,1524,344,1516,347,1493,353],
[1470,330,1479,330,1489,328,1497,325,1505,321,1512,315,1519,307,1523,299,1524,292,1524,287,1518,276,1513,257,1506,243,1500,236,1493,231,1486,228,1477,226,1458,225,1439,227,1432,229,1427,232,1424,235,1423,238,1425,246,1449,319,1452,324,1456,326,1462,328],
[1611,342,1602,340,1578,328,1574,326,1571,322,1571,319,1573,317,1583,314,1586,312,1587,310,1586,307,1573,281,1555,237,1527,168,1522,155,1521,147,1521,140,1523,136,1530,130,1539,121,1544,118,1550,117,1557,117,1565,119,1573,123,1583,131,1587,132,1591,130,1598,123,1603,120,1609,117,1615,116,1623,115,1632,116,1655,122,1659,122,1667,117,1672,116,1678,116,1684,118,1694,124,1697,127,1699,131,1699,135,1696,143,1696,148,1698,154,1707,174,1709,182,1709,188,1704,196,1704,201,1709,218,1715,230,1719,233,1725,235,1735,235,1740,232,1740,230,1740,228,1730,217,1729,214,1729,211,1730,209,1737,202,1743,187,1747,185,1750,184,1754,186,1756,191,1764,218,1770,231,1775,236,1780,241,1786,243,1791,244,1798,242,1806,234,1809,228,1808,223,1780,192,1756,163,1732,139,1723,128,1722,125,1722,122,1723,119,1727,117,1730,116,1735,116,1741,119,1760,134,1771,138,1778,140,1784,141,1789,140,1794,137,1799,132,1803,125,1809,89,1812,80,1816,72,1825,59,1839,47,1849,38,1857,36,1862,36,1867,40,1887,60,1888,63,1888,66,1887,68,1884,69,1871,66,1864,67,1857,69,1849,74,1841,81,1835,90,1829,101,1824,114,1821,125,1822,129,1824,130,1826,128,1833,120,1837,116,1844,114,1852,112,1869,113,1890,119,1894,118,1904,113,1913,112,1922,115,1930,120,1934,124,1936,128,1935,132,1931,139,1931,145,1942,170,1944,178,1944,183,1939,190,1938,194,1939,199,1942,208,1948,223,1953,229,1959,231,1975,234,1981,238,1983,242,1984,247,1983,251,1981,255,1976,258,1969,259,1955,259,1942,257,1930,254,1917,249,1894,238,1867,221,1848,204,1840,195,1832,183,1817,155,1814,152,1810,151,1806,152,1802,155,1798,159,1795,163,1794,169,1797,178,1802,187,1812,199,1865,253,1867,257,1866,261,1863,262,1858,262,1843,254,1835,253,1824,254,1801,259,1790,259,1780,255,1759,243,1755,242,1752,242,1750,244,1747,253,1745,257,1742,259,1737,261,1730,262,1720,261,1693,256,1679,251,1661,242,1638,227,1630,220,1602,193,1588,171,1581,153,1578,148,1571,143,1565,142,1562,144,1561,149,1561,156,1564,166,1577,197,1617,288,1625,312,1627,326,1625,335,1623,339,1619,341,1615,342],
[1686,234,1691,234,1694,233,1695,230,1695,227,1688,213,1679,188,1672,173,1667,167,1657,158,1648,146,1641,142,1633,142,1628,144,1624,147,1621,152,1621,159,1622,165,1624,173,1634,197,1644,213,1656,224,1662,227,1672,231],
[1923,231,1927,231,1929,229,1931,227,1930,224,1922,208,1914,185,1905,167,1902,163,1893,155,1881,142,1875,139,1867,140,1862,142,1859,146,1857,151,1857,158,1859,166,1862,176,1873,198,1884,212,1894,221,1909,228,1917,231]];
    const loops=INK.map(n=>{const P=[];for(let i=0;i<n.length;i+=2)P.push([n[i],n[i+1]]);if(far)return P;return P.flatMap((b,i)=>{const [a,c,d]=[-1,1,2].map(k=>P[(i+k+P.length)%P.length]);return [b,[0,1].map(k=>(-a[k]+9*b[k]+9*c[k]-d[k])/16)];});});
    const size=P=>P.reduce((t,p,i)=>{const q=P[(i+1)%P.length];return t+p[0]*q[1]-q[0]*p[1];},0)/2,inside=(p,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [x,y]=P[i],[v,w]=P[j];if(y>p[1]!==w>p[1]&&p[0]<(v-x)*(p[1]-y)/(w-y)+x)c=!c;}return c;};
    const sign=Math.sign(size(loops[0])),body=loops.filter(P=>size(P)*sign>0),holes=loops.filter(P=>size(P)*sign<0),off=.14,out=.36,put=([x,y],o)=>S.at(53.15+(x-61)*.01095,12.8+y/100,o),N=[S.n[0],0,S.n[1]];
    for(const P of body){const H=holes.filter(h=>inside(h[0],P)),v=q=>q.map(p=>new T.Vector2(...p)),all=[P,...H].flat();
      for(const t of T.ShapeUtils.triangulateShape(v(P),H.map(v)))face(gilt,M.letter,t.map(k=>put(all[k],out)),null,N);
      for(const q of [P,...H])q.forEach((a,i)=>{const b=q[(i+1)%q.length],k=Math.sign(size(q))*(q===P?1:1),dx=b[0]-a[0],dy=b[1]-a[1];face(gilt,M.edge,[put(a,off),put(b,off),put(b,out),put(a,out)],null,[S.d[0]*dy*k,-dx*k,S.d[1]*dy*k]);});}}

  // ---- near only: close/
  const finish=far?null:window.ConcordiaPlazaClose({T,hk,root,M,std,clad,face,flat,rect,box,crate,frameOf,pierced,group,S,W,N,A:corner.A,B:corner.B,D:corner.D,beam,s,at2,plan,between,RING,skins,bays,shiny,STONE,H,E,ex,CURVE,inward,TOPRING,HOUSE,DECK,roof,ROW,FOOT,TALL,U1,podium,tower,gilt,BLOCK,DOOR});

  // ---- build
  for(const {g,m,p,uv} of sheets.values()){const b=new T.BufferGeometry();b.setAttribute("position",new T.Float32BufferAttribute(p,3));b.setAttribute("uv",new T.Float32BufferAttribute(uv,2));b.computeVertexNormals();const mesh=new T.Mesh(b,m);mesh.castShadow=mesh.receiveShadow=true;g.add(mesh);}
  if(bars.length){const geo=new T.BoxGeometry(.05,1,.11);geo.translate(0,.5,0);const I=new T.InstancedMesh(geo,M.mullion,bars.length),o=new T.Object3D();I.name="mullions";
    bars.forEach(([x,y,z,h,a],i)=>{o.position.set(x,y,z);o.rotation.set(0,a+Math.PI/2,0);o.scale.set(1,h,1);o.updateMatrix();I.setMatrixAt(i,o.matrix);});tower.add(I);}
  // Alone in the viewer it stands on a strip of red brick paving (2022-05) that fades out, concrete in the north court;
  // on the map the streets are the district's. The edge runs clockwise; the party wall with New East Ocean Centre is last.
  if(!detail&&window.HK_PROPS.roadside){const g=group("edge");g.name="studio_only_road_extension";const r=window.HK_PROPS.roadside({hk,group:g,seed:"concordia-plaza"}),red={surface:"bricks",from:[.27,.15,.125],to:[.36,.215,.18],size:[.2,.1]},grey={surface:"concrete",from:[.2,.2,.195],to:[.27,.265,.255]};
    const lay=(P,o)=>r.fade(P,{width:5,out:3,ends:1,y:.055,side:-1,...o});
    lay([[26.6,52.5],[-38.4,11.2],[-40.2,7.3],[-40.1,-14.3],[-33.5,-16.6],[-26.1,-21.6],[-26.1,-28.2],[-2.9,-28.2]],red);
    lay([[-2.9,-28.2],[5.1,-23.6],[5.2,-12],[29.8,-12],[36.2,-18.4],[66.5,-10.1]],grey);lay([[66.5,-10.1],[26.6,52.5]],{...grey,width:1.5,out:1.5});r.finish("paving");}

  root.userData.detailViews={
    street:{target:[2,34,24],theta:-.55,phi:1.72,distance:74,fieldOfView:66},
    entrance:{target:[23,6.5,47],theta:-.55,phi:1.6,distance:34,fieldOfView:62},
    corner:{target:[-30,38,-10],theta:-2.35,phi:1.66,distance:95,fieldOfView:60},
    east:{target:[6,45,0],theta:1.75,phi:1.5,distance:190,fieldOfView:40},
    night:{target:[4,40,24],theta:-.5,phi:1.86,distance:98,fieldOfView:72},
    hall:{target:[21,3.6,38],theta:-.42,phi:1.53,distance:17,fieldOfView:66},
    library:{target:[-38,3.4,8],theta:-1.0,phi:1.56,distance:21,fieldOfView:62},
    station:{target:[-4.5,3.4,20],theta:.16,phi:1.6,distance:17,fieldOfView:72},
    roof:{target:[-10,94,0],theta:.6,phi:.75,span:80,frameWidth:90}};
  finish?.();hk.finish();
  return root;
};
