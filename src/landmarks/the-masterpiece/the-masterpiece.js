// The Masterpiece and, round its foot, K11 Art Mall · 18 Hanoi Road, Tsim Sha Tsui. Not K11 MUSEA on the waterfront.
//
// Metres; y = 0 is the street (4.5 m above datum). Before the heading, +X runs along Hanoi Road towards Mody Road, +Z looks
// over the piazza to the harbour, -Z is Hanoi Road. Outlines are the building record's; heights, storeys and window rows were
// measured on photographs whose cameras were solved (2012, 2013, 2020, 2022): studio/landmarks/the-masterpiece.md.
window.buildTheMasterpiece=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="masterpiece_"+name;root.add(g);return g;};
  const tower=group("tower"),podium=group("podium"),houses=group("houses"),canopy=group("canopy"),roof=group("roof"),ground=group("streetlevel");
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const lit=(color,glow=.4,rough=.75,more={})=>std(color,rough,0,{emissive:color,emissiveIntensity:glow,...more});

  // ---- one mesh per material and group: polygons are gathered here and built at the end. uv in metres unless given.
  const sheets=new Map();
  function face(parent,material,points,uv){
    const key=parent.name+material.uuid;
    if(!sheets.has(key))sheets.set(key,{parent,material,p:[],uv:[]});
    const s=sheets.get(key),[a,b]=points,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){const q=points[n];s.p.push(...q);s.uv.push(...(uv?uv[n]:[((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]]));}
  }
  function block(g,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,...q)=>skip.includes(k)||face(g,m,q);
    f("f",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("b",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }
  // A path [[x,z],…] runs left to right as seen from outside. off() moves it d metres out, corners mitred.
  const off=(P,d,closed)=>P.map((p,i)=>{
    const n=P.length,dir=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[0]-a[0])/l,(b[1]-a[1])/l];};
    const u=i||closed?dir(P[(i+n-1)%n],p):null,v=i<n-1||closed?dir(p,P[(i+1)%n]):null,a=u??v,b=v??u,m=[-(a[1]+b[1]),a[0]+b[0]],k=Math.min(2.2,2/(m[0]**2+m[1]**2))*d;
    return [p[0]+m[0]*k,p[1]+m[1]*k];});
  const runs=(P,closed)=>{const U=[0];for(let i=1;i<P.length+(closed?1:0);i++){const a=P[i-1],b=P[i%P.length];U.push(U[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]));}return U;};
  function strip(g,m,P,y0,y1,{d=0,closed=false,u=runs(P,closed),v}={}){
    const Q=d?off(P,d,closed):P,n=P.length;
    for(let i=0;i<n-(closed?0:1);i++){const a=Q[i],b=Q[(i+1)%n],[v0,v1]=v??[y0,y1];face(g,m,[[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],[[u[i],v0],[u[i+1],v0],[u[i+1],v1],[u[i],v1]]);}
  }
  // A moulding along a path: front at d1, top and underside back to d0, ends closed.
  function band(g,m,P,y0,y1,d0,d1,{closed=false,lids="tb",u,v}={}){
    strip(g,m,P,y0,y1,{d:d1,closed,v,...(u?{u}:{})});const A=off(P,d0,closed),B=off(P,d1,closed),n=P.length;
    for(let i=0;i<n-(closed?0:1);i++){const j=(i+1)%n;
      if(lids.includes("t"))face(g,m,[[B[i][0],y1,B[i][1]],[B[j][0],y1,B[j][1]],[A[j][0],y1,A[j][1]],[A[i][0],y1,A[i][1]]]);
      if(lids.includes("b"))face(g,m,[[A[i][0],y0,A[i][1]],[A[j][0],y0,A[j][1]],[B[j][0],y0,B[j][1]],[B[i][0],y0,B[i][1]]]);}
    if(!closed)for(const [i,s] of [[0,0],[n-1,1]]){const q=[[A[i][0],y0,A[i][1]],[B[i][0],y0,B[i][1]],[B[i][0],y1,B[i][1]],[A[i][0],y1,A[i][1]]];face(g,m,s?q.reverse():q);}
  }
  // A flat wall from p to q: at(t,y,d) is t metres from its left end, d metres out.
  function wall(p,q){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[-u[1],u[0]],at=(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d];
    return {L,u,n,at,turn:Math.atan2(n[0],n[1]),
      pane(g,m,a,b,y0,y1,d=0,uv){face(g,m,[at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d)],uv?[[uv[0],uv[2]],[uv[1],uv[2]],[uv[1],uv[3]],[uv[0],uv[3]]]:[[a,y0],[b,y0],[b,y1],[a,y1]]);},
      bar(g,m,a,b,y0,y1,d0,d1,ends=true,lids=true){
        this.pane(g,m,a,b,y0,y1,d1);
        if(ends){face(g,m,[at(a,y0,d0),at(a,y0,d1),at(a,y1,d1),at(a,y1,d0)]);face(g,m,[at(b,y0,d1),at(b,y0,d0),at(b,y1,d0),at(b,y1,d1)]);}
        if(lids){face(g,m,[at(a,y1,d1),at(b,y1,d1),at(b,y1,d0),at(a,y1,d0)]);face(g,m,[at(a,y0,d0),at(b,y0,d0),at(b,y0,d1),at(a,y0,d1)]);}
      },
      // a frame round a..b, y0..y1, w wide
      frame(g,m,a,b,y0,y1,w,d0,d1){this.bar(g,m,a,a+w,y0,y1,d0,d1);this.bar(g,m,b-w,b,y0,y1,d0,d1);this.bar(g,m,a+w,b-w,y0,y0+w,d0,d1,false);this.bar(g,m,a+w,b-w,y1-w,y1,d0,d1,false);}};
  }
  const flat=(g,m,pts,y,up=true)=>{for(const t of T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(p[0],-p[1])),[])){
    const q=t.map(i=>[pts[i][0],typeof y==="function"?y(pts[i]):y,pts[i][1]]),v=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]),o=(v<0)===up?q:q.reverse();face(g,m,o,o.map(p=>[p[0],-p[2]]));}};
  // a square or flat bar between two points
  const beam=(g,m,a,b,w,h=w)=>{const P=new T.Vector3(...a),d=new T.Vector3(...b).sub(P),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).setLength(w/2),y=new T.Vector3().crossVectors(x,d).setLength(h/2);
    const c=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([i,j])=>P.clone().addScaledVector(x,i).addScaledVector(y,j));for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4];face(g,m,[p,q,q.clone().add(d),p.clone().add(d)].map(v=>v.toArray()));}
    face(g,m,c.map(v=>v.toArray()).reverse());face(g,m,c.map(v=>v.clone().add(d).toArray()));};
  const drum=(g,m,x,z,r,y0,y1,n=far?8:20,r1=r)=>{for(let i=0;i<n;i++){const a=i/n*6.28319,b=(i+1)/n*6.28319,p=(t,s)=>[x+s*Math.sin(t),z+s*Math.cos(t)],[ax,az]=p(a,r),[bx,bz]=p(b,r),[cx,cz]=p(b,r1),[dx,dz]=p(a,r1);face(g,m,[[ax,y0,az],[bx,y0,bz],[cx,y1,cz],[dx,y1,dz]],[[a*r,y0],[b*r,y0],[b*r,y1],[a*r,y1]]);face(g,m,[[x,y1,z],[dx,y1,dz],[cx,y1,cz]],[[0,0],[1,0],[1,1]]);}};

  // ---- materials: two colours read off a photograph for each, open sky and the houses opposite
  const clad=window.HK_PROPS.cladding({hk,across:55,roofs:45,seed:"the-masterpiece"}),near=window.HK_PROPS.cladding({hk,across:22,roofs:45,seed:"k11-art-mall"});
  // near: behind these panes are rooms, curtains and shelves
  const rooms=far?null:window.HK_PROPS.rooms({hk,seed:"the-masterpiece"}),FLAT={hang:[0,0,0,0],lit:.02,mirror:.07,wall:[.27,.27,.28],floor:[.17,.16,.15],fill:.6,glass:[.92,.95,.98]};
  const glass=(c,color,o,inside)=>{const m=std(color,.12,.1);if(rooms&&inside)rooms(m,...inside);return c.glass(m,{tilt:.12,bow:.14,joint:far?50:0,uv:true,...o});};
  const SHOP={cell:[4.4,3.4],lit:.45,shelves:.3,panels:0,depth:5,fill:.8,mirror:.1,wall:[.2,.17,.13],floor:[.14,.12,.1],lamp:[1,.82,.58],power:.42};
  const M={
    stone:clad.tile(std("#cdc9c3",.7),{color:"#cdc9c3",grout:"#87837d",size:[900,1300],joint:far?20:12,bond:0,vary:.045,gloss:.06,uv:true}),
    fin:clad.tile(std("#dcd7cd",.7),{color:"#dcd7cd",grout:"#8d887f",size:[800,1650],joint:far?24:14,bond:0,vary:.05,gloss:.07,uv:true}),
    ledge:lit("#f6f7f6",.24,.4),white:std("#e8e7e1",.55),olive:std("#b6a98c",.75),black:std("#15181b",.75),pit:std("#4a443e",.9),deck:std("#9a9285",.95),plant:std("#a9aba8",.75,.1),steel:std("#a9aaa7",.35,.5),
    pale:glass(clad,"#c6d5d8",{sky:"#dbe8eb",up:"#bfd0d5",town:"#a8b5b7",mirror:.3,pane:[1,2.1],line:"#6f8587"}),
    blue:glass(clad,"#223d63",{sky:"#5f83b4",up:"#24497f",town:"#22354e",mirror:.72,pane:[1.65,3.4],line:"#c9cfd0"}),
    bay:glass(clad,"#8ba3a6",{sky:"#c9dbdd",up:"#a2bdc4",town:"#8a9c9e",mirror:.5,pane:[1.5,1.45],joint:far?70:0,line:"#dfe3e0"}),
    tips:glass(clad,"#5f7377",{sky:"#a6bbbf",up:"#7a949b",town:"#637476",mirror:.45,pane:[1.5,2.8],joint:far?70:0,line:"#dfe3e0"}),
    clear:glass(clad,"#262b30",{sky:"#7a828e",up:"#46515c",town:"#32373e",mirror:.27,pane:[1.35,2.1],line:"#d6d5ce"},["home",FLAT]),
    inn:glass(clad,"#232f36",{sky:"#5c727c",up:"#2d4350",town:"#253034",mirror:.36,pane:[1.35,2.1],line:"#d6d5ce"},["hotel",{lit:.06}]),
    tide:clad.metal(std("#3a3f45",.6,.3),{sky:"#5b6672",town:"#2f3236",ribs:{pitch:430,width:150,depth:240,run:"across",behind:.06},matte:.5,vary:.02,uv:true}),
    crown:clad.metal(std("#3c4044",.6,.3),{sky:"#6a7176",town:"#5a5e61",ribs:{pitch:440,width:120,depth:260,run:"across",behind:.09},matte:.5,vary:.02,uv:true}),
    grey:clad.metal(std("#8d9092",.6,.25),{sky:"#a6a9ab",town:"#6f7375",panel:[3.2,9],joint:12,line:"#4a4d4f",matte:.55,vary:.08,uv:true}),pit2:std("#4d4f50",.9),
    sheet:clad.metal(std("#97938c",.55,.3),{sky:"#aeaaa3",town:"#807c76",panel:[2.7,3.2],joint:14,line:"#2f2b29",matte:.45,vary:.06,uv:true}),
    brown:clad.metal(std("#777069",.5,.35),{sky:"#9a918a",town:"#625a54",panel:[1.35,1.2],at:[0,36.6],joint:12,line:"#2e2825",matte:.35,vary:.06,uv:true}),
    leaf:glass(near,"#75887a",{sky:"#a0b3a4",up:"#7d9383",town:"#637766",mirror:.28,pane:[1.33,40],joint:55,line:"#3c4642"}),
    sill:glass(near,"#a7bfb2",{sky:"#c9dcd2",up:"#a2bcaf",town:"#8ba397",mirror:.3,pane:[1.33,40],joint:45,line:"#59635e"}),
    frost:glass(near,"#c4d9c8",{sky:"#dcebe0",up:"#cfe0d4",town:"#bdd1c1",mirror:.06,pane:[1.33,3.2],joint:0,tilt:.1,bow:.1}),
    atum:glass(near,"#121416",{sky:"#5d666a",up:"#3a4448",town:"#292b2d",mirror:.3,pane:[1.81,40],joint:50,line:"#1c1e20"},["hall",{cell:[3.6,4],depth:9,lit:.3,lamp:[1,.7,.4],power:.2,wall:[.06,.055,.05],floor:[.05,.045,.04],fill:.4}]),
    eat:glass(near,"#1c2224",{sky:"#7d918f",up:"#56706e",town:"#2d3634",mirror:.24,pane:[1.6,40],joint:50,line:"#25292a"},["hall",{cell:[5,3.6],depth:6,lit:.95,lamp:[1,.68,.38],power:.5,wall:[.46,.31,.2],floor:[.3,.2,.13],fill:.9,mirror:.05}]),
    look:glass(near,"#22292a",{sky:"#8fa39d",up:"#66807a",town:"#3f4a47",mirror:.26,pane:[1.33,40],joint:55,line:"#3c4642"},["office",{lit:.25,cell:[4,2.3]}]),
    jade:glass(near,"#1f5140",{sky:"#457d69",up:"#296250",town:"#23483a",mirror:.4,pane:[3.1,1.05],joint:70,line:"#16241d"}),
    sea:glass(near,"#6d8f86",{sky:"#8fb7c4",up:"#5f93b4",town:"#61776f",mirror:.42,pane:[1.35,2.35],joint:60,line:"#5b6a66"},["shop",{...SHOP,lit:.3,shelves:.2,cell:[5,4.4]}]),
    night:glass(near,"#1c2224",{sky:"#566664",up:"#40524f",town:"#28302e",mirror:.26,pane:[1.6,40],joint:50,line:"#25292a"},["shop",SHOP]),
    chrome:near.metal(std("#b7b5b1",.3,.6),{sky:"#e2e3e4",town:"#928d86",panel:[3,9],joint:8,line:"#55524e",finish:"brushed",matte:.2,vary:.05,uv:true}),
    rim:near.metal(std("#c4c6c8",.25,.75),{sky:"#eff1f3",up:"#b9c2ca",town:"#8e9092",panel:[2.6,9],joint:12,line:"#38393b",finish:"brushed",matte:.06,vary:.07,uv:true}),
    slat:near.metal(std("#a9aaad",.35,.5),{sky:"#c6c8cc",town:"#7c7d80",panel:[2.6,9],joint:10,line:"#4a4b4d",matte:.35,vary:.03,uv:true}),
    grille:near.metal(std("#9c9b90",.6,.2),{sky:"#b6b5aa",town:"#7f7e74",ribs:{pitch:150,width:88,depth:70,run:"across",behind:.12},matte:.6,vary:.03,uv:true}),
    straw:near.metal(std("#c9b98f",.6,.1),{sky:"#dccfa9",town:"#b3a37a",ribs:{pitch:180,width:120,depth:40,run:"up",behind:.5},matte:.7,vary:.04,uv:true}),
    lime:near.tile(std("#b9ad97",.7),{color:"#b9ad97",grout:"#6b6151",size:[1450,620],joint:11,bond:0,vary:.17,gloss:.08,uv:true}),
    gold:std("#a58a4c",.42,.45),dot:lit("#f6f1e2",.55),wine:near.metal(std("#7a2a3f",.6,.08),{sky:"#94405a",town:"#6e2a3b",ribs:{pitch:210,width:120,depth:110,run:"up",behind:.3},matte:.6,vary:.26,uv:true}),wineflat:std("#6b1f2c",.6),
    timber:near.tile(std("#4f2817",.45),{color:"#4f2817",grout:"#1c100b",size:[2400,140],joint:7,bond:.5,vary:.12,gloss:.12,uv:true}),granite:near.tile(std("#a19b93",.85),{color:"#a19b93",grout:"#6d675f",size:[900,450],joint:6,bond:.5,vary:.08,gloss:.05,uv:true}),paving:near.tile(std("#9b9189",.9),{color:"#9b9189",grout:"#6b635c",size:[600,600],joint:7,bond:0,vary:.13,gloss:.03,uv:true}),marble:near.tile(std("#d9d8d4",.4),{color:"#d9d8d4",grout:"#a9a8a4",size:[1200,2400],joint:4,bond:0,vary:.03,gloss:.2,uv:true}),green:std(far?"#4d6b3a":"#26341b",.95),shade:glass(near,"#14181a",{sky:"#46524f",up:"#2f3a3a",town:"#1c2121",mirror:.34,pane:[1.6,40],joint:50,line:"#25292a"}),glowing:lit("#cfc7b8",.3),rib:lit("#8f8d86",.26,.55),pearl:near.tile(lit("#6a5243",.05,.85),{color:"#6a5243",grout:"#43352c",size:[1500,2500],joint:6,bond:0,vary:.08,gloss:.04,uv:true}),soffit:std("#b8b2a6",.8),dim:std("#5c564e",.9),warm:lit("#c99a5b",.4),
    water:std("#1559a8",.12,.1),terrace:std("#cfc6b8",.9),plank:lit("#b8976b",.16),bar:std("#77756f",.6,.2),milk:near.tile(std("#dcd8cd",.6),{color:"#dcd8cd",grout:"#a19c90",size:[1600,800],joint:8,bond:0,vary:.03,gloss:.1,uv:true}),mull:std("#46544f",.45,.3)
  };

  // ---- pictures of my own for the painted band, the boards and the screen; the real ones change or belong to their artists
  const Q=far?.5:1,rnd=s=>hk.rng(s);
  // The painted wall and the band over the court: my own drawing in the manner of the real one, whose author I do not know. Four lanes of
  // 32 m for the band, one of 38 m for the wall; nothing comes twice. A lane is 1.875 m high at 128 dots a metre.
  const LANE=[32,240,1540],WALL=[38.4,580];
  const doodle=(c,w,h)=>{
    c.scale(w/4096,h/LANE[2]);c.lineJoin=c.lineCap="round";const r=rnd(18),ink="#20252d",tone=["#ece6d6","#5b9aa0","#d9a441","#bf4a40","#8fb2a2","#dd9b88","#f3efe4","#a9cdd0","#ece6d6","#d9a441","#356f86","#bf4a40","#5b9aa0"],pick=()=>tone[r()*tone.length|0],go=(...p)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));},fill=k=>{c.fillStyle=k??pick();c.fill();c.stroke();},dot=(x,y,q,k)=>{c.beginPath();c.arc(x,y,q,0,7);c.fillStyle=k??ink;c.fill();},oval=(x,y,a,b,t=0)=>{c.beginPath();c.ellipse(x,y,a,b,t,0,7);};
    const things=[
      s=>{go([-s*.7,s],[-s*.7,-s*.2],[0,-s],[s*.7,-s*.2],[s*.7,s]);c.closePath();fill();for(const x of [-.35,.15])for(const y of [-.05,.4]){c.beginPath();c.rect(x*s,y*s,s*.24,s*.26);fill();}}, // house
      s=>{for(let i=0;i<5;i++){c.beginPath();c.rect(-s+i*s*.4,s-(i+1)*s*.36,s*2-i*s*.4,s*.36);fill(i%2?"#f3efe4":undefined);}}, // steps
      s=>{c.beginPath();for(let i=0;i<=14;i++){const a=i/14*6.283,l=s*(.72+.26*Math.sin(a*3+s));c.lineTo(l*Math.cos(a)*1.25,l*Math.sin(a));}fill("#d9a441");for(let i=0;i<11;i++){const a=i*2.4,l=s*.2*Math.sqrt(i);dot(l*Math.cos(a)*1.2,l*Math.sin(a),s*.08);}}, // spotted stone
      s=>{go([-s*.7,s*.7],[-s*.75,-s*.8],[-s*.3,-s*.4],[s*.3,-s*.4],[s*.75,-s*.8],[s*.7,s*.7]);c.closePath();fill();dot(-s*.28,-s*.02,s*.09);dot(s*.28,-s*.02,s*.09);c.beginPath();c.arc(-s*.13,s*.22,s*.13,0,3.1);c.arc(s*.13,s*.22,s*.13,0,3.1);c.stroke();for(const e of [-1,1])for(const y of [.15,.3]){go([e*s*.35,y*s],[e*s*.85,(y+.04)*s]);c.stroke();}}, // cat
      s=>{go([-s*.45,s*.2],[-s*.32,s],[s*.32,s],[s*.45,s*.2]);c.closePath();fill();for(let i=-2;i<3;i++){c.save();c.translate(0,s*.2);c.rotate(i*.42);oval(0,-s*.6,s*.15,s*.52);fill(i%2?"#8fb2a2":"#5b9aa0");go([0,-s*.1],[0,-s]);c.stroke();c.restore();}}, // plant in a pot
      s=>{c.beginPath();c.arc(0,-s*.1,s*.85,0,3.1416);c.closePath();fill();for(let i=-2;i<3;i++){c.beginPath();c.moveTo(i*s*.24,-s*.25);c.bezierCurveTo(i*s*.24+s*.2,-s*.5,i*s*.24-s*.2,-s*.65,i*s*.24,-s*.95);c.stroke();}c.beginPath();c.rect(-s*.35,s*.75,s*.7,s*.14);fill();}, // bowl
      s=>{for(let i=3;i>0;i--){oval(0,0,s*i*.32,s*i*.32);fill();}for(let i=0;i<12;i++){const a=i*.5236;go([s*Math.cos(a),s*Math.sin(a)],[s*1.16*Math.cos(a),s*1.16*Math.sin(a)]);c.stroke();}}, // sun
      s=>{for(let i=0;i<4;i++){c.beginPath();c.moveTo(-s,-s*.6+i*s*.4);for(let j=0;j<6;j++)c.quadraticCurveTo(-s+(j+.5)*s/3,-s*.9+i*s*.4+(j%2)*s*.6,-s+(j+1)*s/3,-s*.6+i*s*.4);c.stroke();}}, // waves
      s=>{const k=pick();for(let i=0;i<7;i++){const a=i*.8976;oval(Math.cos(a)*s*.55,Math.sin(a)*s*.55,s*.36,s*.2,a);fill(k);}oval(0,0,s*.26,s*.26);fill("#d9a441");}, // flower
      s=>{go([-s*.65,s],[-s*.65,-s*.2]);c.arc(0,-s*.2,s*.65,3.1416,0);c.lineTo(s*.65,s);c.closePath();fill();go([-s*.35,s],[-s*.35,-s*.12]);c.arc(0,-s*.12,s*.35,3.1416,0);c.lineTo(s*.35,s);c.closePath();fill(ink);}, // arch
      s=>{oval(-s*.12,0,s*.75,s*.4);fill();go([s*.55,0],[s,-s*.42],[s,s*.42]);c.closePath();fill();dot(-s*.5,-s*.08,s*.08);for(let i=0;i<4;i++){c.beginPath();c.arc(-s*.25+i*s*.2,0,s*.22,-1,1);c.stroke();}}, // fish
      s=>{go([0,s],[0,-s]);c.stroke();for(let i=0;i<5;i++)for(const e of [-1,1]){oval(e*s*.3,s*.7-i*s*.36,s*.32,s*.12,-e*.5);fill(i%2?"#8fb2a2":"#356f86");}}, // sprig
      s=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){c.beginPath();c.rect(-s*.8+i*s*.4,-s*.8+j*s*.4,s*.4,s*.4);c.fillStyle=(i+j)%2?ink:"#f3efe4";c.fill();}c.strokeRect(-s*.8,-s*.8,s*1.6,s*1.6);}, // chequers
      s=>{c.beginPath();c.moveTo(-s,0);c.quadraticCurveTo(0,-s*1.1,s,0);c.quadraticCurveTo(0,s*1.1,-s,0);fill("#f3efe4");oval(0,0,s*.38,s*.38);fill();dot(0,0,s*.16);}, // eye
      s=>{for(let i=0;i<4;i++){const x=-s*.7+i*s*.46,y=(i%2)*s*.5-s*.1;c.beginPath();c.moveTo(x,y-s*.45);c.quadraticCurveTo(x+s*.36,y+s*.2,x,y+s*.24);c.quadraticCurveTo(x-s*.36,y+s*.2,x,y-s*.45);fill();}}, // drops
      s=>{c.beginPath();c.rect(-s*.4,-s,s*.8,s*2);fill();for(let j=0;j<6;j++)for(let i=0;i<3;i++){c.fillStyle=(i*3+j*5)%4?"#f3efe4":ink;c.fillRect(-s*.3+i*s*.22,-s*.86+j*s*.31,s*.14,s*.17);}} // tower
    ];
    const area=(X,Y,W,H,m,big)=>{c.save();c.beginPath();c.rect(X,Y,W,H);c.clip();c.fillStyle="#ece6d6";c.fillRect(X,Y,W,H);
      const put=(gap,lo,hi)=>{const G=gap*m;for(let y=0;y<H/G+.5;y++)for(let x=0;x<W/G+.5;x++){const s=m*(lo+(hi-lo)*r()**1.7);c.save();c.translate(X+(x+.5*(y%2)+(r()-.5)*.7)*G,Y+(y+(r()-.5)*.7)*G);c.rotate((r()-.5)*.7);c.strokeStyle=ink;c.lineWidth=m*(.013+.016*r());things[r()*things.length|0](s);c.restore();}};
      c.strokeStyle=ink;for(let i=0;i<W*H/m/m/1.1;i++){const x=X+W*r(),y=Y+H*r(),q=m*(.35+.5*r());c.lineWidth=m*.024;c.beginPath();for(let j=0;j<=9;j++){const a=j/9*6.283,l=q*(.75+.5*r());c.lineTo(x+l*1.3*Math.cos(a),y+l*Math.sin(a));}fill();}
      put(big?1.12:.74,big?.36:.26,big?1.05:.52);put(big?.72:.5,.1,big?.3:.19);
      if(!far)for(let i=0;i<W*H/m/m*6;i++){const x=X+W*r(),y=Y+H*r(),q=m*(.03+.05*r()),k=r()*4|0;c.lineWidth=m*.013;c.strokeStyle=c.fillStyle=ink;if(k<1)dot(x,y,q*.45);else if(k<2){go([x-q,y],[x+q,y+q*(r()-.5)]);c.stroke();}else if(k<3){oval(x,y,q*.7,q*.7);c.stroke();}else{go([x-q,y+q],[x,y-q],[x+q,y+q]);c.stroke();}}
      c.restore();};
    for(let i=0;i<4;i++)area(0,i*LANE[1],4096,LANE[1],128,false);area(0,4*LANE[1],4096,WALL[1],4096/WALL[0],true);
  };
  const paint=(w,h,f,glow=0)=>{const map=hk.canvas(Math.round(w*Q),Math.round(h*Q),f);map.wrapT=T.RepeatWrapping;map.anisotropy=8;return std("#ffffff",.7,0,glow?{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:glow}:{map});};
  const board=(a,b,accent,kind,seed)=>(c,w,h)=>{const r=rnd(seed),g=c.createLinearGradient(0,0,w*.3,h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,w,h);
    if(kind==="bowl"){const R=Math.min(w,h)*.33,x=w*.52,y=h*.66;c.fillStyle="#efe8dc";c.beginPath();c.ellipse(x,y,R,R*.62,0,0,7);c.fill();c.fillStyle=accent;c.beginPath();c.ellipse(x,y-R*.05,R*.8,R*.45,0,0,7);c.fill();for(let i=0;i<26;i++){c.fillStyle=["#e8c36a","#6f8f3f","#8a2f22","#f2e4c4"][i%4];c.beginPath();c.ellipse(x+(r()-.5)*R*1.3,y-R*.05+(r()-.5)*R*.65,R*.11,R*.05,r()*3,0,7);c.fill();}c.fillStyle=accent;for(let i=0;i<3;i++)c.fillRect(w*.2,h*(.12+i*.06),w*(.6-.13*i),h*.018);}
    else if(kind==="arc"){c.strokeStyle=accent;for(let i=0;i<9;i++){c.lineWidth=h*.022;c.globalAlpha=1-i*.09;c.beginPath();c.arc(w*.2,h*1.02,h*(.2+i*.1),4.2,6.6);c.stroke();}c.globalAlpha=1;}
    else{for(let i=0;i<14;i++){c.fillStyle=i%3?accent:"#f4efe2";c.globalAlpha=.25+.6*r();c.fillRect(w*r(),h*r(),w*(.05+.2*r()),h*(.05+.3*r()));}c.globalAlpha=1;}};
  const P={
    mural:paint(4096,LANE[2],doodle,.1),
    b1:paint(256,512,board("#3d4650","#232a31","#c86a35","bowl",3)),b2:paint(512,384,board("#5b5e63","#33363a","#c9ccd0","arc",5)),b3:paint(256,512,board("#d9cfc2","#c7b7a6","#b8402c","bowl",9)),b4:paint(512,384,board("#25282a","#3a2620","#c23a2a","bowl",12)),
    b5:paint(512,256,board("#c9d02c","#aebb1f","#1d2320","arc",14)),b6:paint(512,256,board("#17191c","#2b2622","#d08a3a","blocks",21)),
    screen:paint(768,512,(c,w,h)=>{const r=rnd(77),g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#15324f");g.addColorStop(.5,"#1f6f86");g.addColorStop(1,"#3a2458");c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<46;i++){c.fillStyle=["#f2c14e","#ef6f6c","#8ee3ef","#ffffff"][i%4];c.globalAlpha=.35+.5*r();c.beginPath();c.ellipse(w*r(),h*r(),18+44*r(),6+12*r(),-.5,0,7);c.fill();}c.globalAlpha=1;},.75),
    // glazed roof seen from either side: white lines fused on the glass
    web:(()=>{const t=hk.canvas(256,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle="rgba(212,220,200,.66)";c.fillRect(0,0,w,h);c.fillStyle="rgba(246,250,246,.93)";for(let i=0;i<12;i++)c.fillRect(0,i*h/12,w,h/12*.62);c.fillStyle="#4d4a43";c.fillRect(0,0,11,h);c.fillRect(0,0,w,15);});t.wrapT=T.RepeatWrapping;return std("#ffffff",.35,0,{map:t,transparent:true,depthWrite:false,side:T.DoubleSide,emissive:"#e6e6cc",emissiveIntensity:.42});})()
  };
  // a picture stretched once over a..b, y0..y1 of a wall
  const hang=(g,m,w,a,b,y0,y1,d=.12,rim=.16)=>{w.pane(g,m,a,b,y0,y1,d,[0,1,0,1]);if(rim)w.frame(g,M.chrome,a-rim,b+rim,y0-rim,y1+rim,rim,0,d+.1);};
  const DOTS={K:["1...1","1..1.","1.1..","11...","1.1..","1..1.","1...1"],1:[".1.","11.",".1.",".1.",".1.",".1.","111"]};
  // K11 set in round studs: centre t, foot y, height h on a wall
  const studs=(g,w,t,y,h,d=.1,m=M.dot,r=h*.055)=>{const s=h/6.4,W=s*13,n=far?4:10,one=(x,Y)=>{const q=(a,k)=>w.at(x+Math.cos(a)*r,Y+Math.sin(a)*r,k);face(g,m,Array.from({length:n},(_,i)=>q(i/n*6.283,d+.1)));if(!far)for(let i=0;i<n;i++)face(g,m,[q(i/n*6.283,d),q((i+1)/n*6.283,d),q((i+1)/n*6.283,d+.1),q(i/n*6.283,d+.1)]);};
    let x=t-W/2;for(const k of ["K",1,1]){DOTS[k].forEach((row,j)=>[...row].forEach((v,i)=>v==="1"&&one(x+i*s,y+(6-j)*s+r)));x+=s*(k==="K"?6:4);}};

  // ---- tower. A quarter of the wall runs from the broad pier (t = 0) round to the tip (t = 38.2).
  const HALF=30.3,R=9.82,PIER=7.5,SIDE=HALF-PIER,END=SIDE+R*Math.PI/2,TIP=[];
  const spot=(sx,sz,t,d=0)=>{if(t<=SIDE)return [sx*(PIER+t),sz*(R+d)];const a=(t-SIDE)/R;return [sx*(HALF+(R+d)*Math.sin(a)),sz*(R+d)*Math.cos(a)];};
  const N=far?7:14;for(let i=0;i<=N;i++)TIP.push(SIDE+(END-SIDE)*i/N);
  const quarters=[[1,1],[-1,1],[1,-1],[-1,-1]].map(([sx,sz])=>{const fwd=sx*sz>0,line=ts=>{const q=fwd?ts:[...ts].reverse();return {P:q.map(t=>spot(sx,sz,t)),u:q};};
    return {sx,sz,fwd,line,ring:line([0,...TIP]),at:(t,y,d=0)=>{const p=spot(sx,sz,t,d);return [p[0],y,p[1]];},
      quad(g,m,a,b,y0,y1,d,uv){const p=this.at(fwd?a:b,y0,d),q=this.at(fwd?b:a,y0,d);face(g,m,[p,q,[q[0],y1,q[2]],[p[0],y1,p[2]]],uv);}};});
  // Rows of windows, from the pier outwards, measured pane by pane on photographs of July 2012 (north-east) and August 2013 (south-west)
  // through their solved cameras. P pane, S sashes over a low light, N one narrow sash, b pale blue panel, w white panel, k the machine
  // slot, K small sashes in a white wall. The storeys do not repeat one row: four at the top, five below them and the rest differ.
  const say=s=>s.split(" ").map(q=>[q[0],+q.slice(1)]),ROWS={
    hotel:say("P2.2 P1.45 N.8 b.5 N.9 P1.9 N.85 w.5 N.9 P2.2 N.8 b1.1 N.8 P2.2 N.8 w.6 N.8 P2.2 N.85 b1.6 N.75 P1.7 P1.7 N.7 b.88 b.88 b.88 b.88 b.88 K1.45 w1 N.85 P1.7"),
    grill:say("N1.3 N1.2 N1.2 N1.3 N2.6 N1.2 N1.1 N2.9 w.2 b1.1 N.8 P2.2 N.8 w.6 N.8 P2.2 N.85 b1.6 N.75 P1.7 P1.7 N.7 b.88 b.88 b.88 b.88 b.88 K1.45 w1 N.85 P1.7"),
    southD:say("b1.15 w1.35 K.4 N.9 P1.95 N.95 b.3 N.9 P1.25 b.95 N.85 P1.35 N.75 w.2 b1.1 w1.05 K.65 N.85 P1.9 N.75 w.4 P1.1 N.85 b1.4 N.9 P1.45 N.8 b.6 w.85 K1 b.93 b.93 b.93 b.93 S2.4 P1.95 N1.23"),
    southC:say("w2.25 K.95 b.25 S1.5 P1.9 S2.1 b1.1 S.75 P1.9 S2.1 P1.9 S2.2 P1.95 S1.25 b.75 w1.1 K.95 b.75 N.75 P1.95 S1.45 b.8 b.8 b.8 S1.35 b1 S1.4 P2.25"),
    southA:say("w.8 N.7 P1.25 S1.5 P1.7 S2.1 P1.6 S1.4 P1.9 S2.35 P1.85 S2.65 P1.7 S2.75 P1.75 P1.85 S2 b.95 b.95 w.45"),
    southB:say("w2.25 K1.35 S2.1 P1.8 P2.1 P1.9 S2.05 S1.45 P1.95 P2 P1.9 S1.25 w.6 K2 S.7 P1.85 P1.8 w.8 b.95 b.95 w.45"),
    northD:say("N.7 P1.8 P1.05 N.8 b.55 N.7 P.9 b.6 N.75 P1.6 N.8 K.95 w.85 b.9 b.9 k.9 b.75 b.75 w.85 K.85 w.2 N.75 P1.6 N.7 b1 N.75 P1.9 N.75 w1.05 K1 b1.04 b1.04 b1.04 b1.04 w.39 S2.4 P1.9 N1.7"),
    northC:say("N.7 P2.2 S1.35 P1.75 w.5 N.6 P2 S1.5 b.35 K.85 w.85 b.7 b.75 k.95 b.75 b.75 S1.55 P2 S1.5 b.55 N.75 P1.75 N.8 N.75 P2.05 N.75 b.95 b.9 b.95 w.4 S1.35 b1 S1.4 P2.25"),
    northE:say("N.5 P2.35 S1.25 P2 N.9 P1.95 S1.4 b.5 K.75 w.85 b.7 b.75 k.9 b.8 b.8 S1.55 P1.95 S1.4 b.6 w.9 K1 b.6 N.9 P1.6 P1.6 N.7 b.85 b.85 b.9 w.4 S1.35 b1 S1.4 P2.25"),
    northA:say("S1.5 P1.9 S2.2 P1.95 S2.8 P2 N.75 b1 k.95 b1.35 S1.4 P1.8 P1.85 S1.3 P1.85 P1.85 P1.85 S1.4 b1.05 b1.05 w.4"),
    northB:say("w1 K1.3 b.75 S2.2 P1.95 P1.9 P1.9 S2.15 b.95 k.95 b.75 b.75 w.9 K1.7 b.45 P1.75 b.7 S2.25 P1.65 P1.55 S2.2 b1.05 b1.05 w.4")};
  const rowOf=(q,k,n)=>k==="hotel"?(n>12&&q.sz>0?"grill":"hotel"):(q.sz>0?"south":"north")+(n>59?"BA"[n%2]:n>48?(q.sz>0||q.sx<0?"C":"E"):"D");
  // What hangs behind each pane, as those photographs show it: d nothing, c curtain, h half drawn, b blue, y yellow, r red. The storeys up to 24
  // on the north-east side stand behind other houses: they repeat what hangs nine storeys up.
  const HANGS={
    "1,1":"hhhhhdddddddddddddd hhhdddddcccccdddcdd cccccdddhhhccdddcdd ccchhdddhhhccdddbdd ccchhhhhdddccdddbdd hhhcchhhcccdddddbbb hhhhhdddhhhbbdddbbb cccccdddcccbbdddbdd cccccbbbhhhccdddbhh cccccbbbcccbbdddbhh ccchhbbbcccccdddbdd ccchhbbbcccbbdddbdd cccccbbbcccbbdddddd cccccbbbcccccdddddd ccchhbbbhhhccdddddd ccccchhhhhhcchhhddd cccccbbbccccchhhddd ccccchhhhhhcchhhddd cccccccchhhccbbbddd ccchhhhhdddccdddddd cccccbbbcccccdddddd hhhccbbbcccccdddddd ccchhdddhhhbbdddddd ccchhdddddddddddddd hhhdddddddddddddddd ccchhdddddddddddddd hhhhhdddddddddddddd ddhdccccccdddddd ddhhhcccccdddddd dddhcddddcddddbd dddccddhdcddddbd hcccchdchcddddhd dddccdddhdddd dddcdcdcdcdchhdd dddhhdddhdddd dddhdcdcdcdchddd",
    "-1,1":"cccddcccdddhhdddhdd ddddddddddddddddccc ccchhhhhccchhhhhccc cccccdddddddddddcdd ddddddddddddddddhhh dddddddddddhhdddccc ddddddddccccccccccc ddddddddddddddddbbb cccccdddcccccccccbb ddddddddddddddddccc dddddddddddcccccccc dddccdddddddddddccc dddccdddddddddddcdd ddddddddddddddddddd bbbddddddddccdddddd ddddddddccccccccdcc ccccccccdddccdddddd cccbbcccdddcchhhccc dddddddddddccccchdd dddhhdddhhhcccccccc ddddddddcccddcccccc ddddddddbbbccccchdd ccchhhhhhhhcchhhddd hhhdddddddddddddhdd ddddddddccchhdddcbb dddddhhhdddddhhhhdd dddhhhhhccccchhhcdd hdhhdcdcdhhhhcdd chcddcdcdhhhchhd chhhcccchcccchhh hddddchchchhccdd cccddcdcdddddddd hddddcdddhchh hhhhhdhdhdhdhhhh hddddchhhhchh hhhdhdhchdhdhhhc",
    "1,-1":"dddddddddhhhccccbb dddddddddcccdddcbb ccccdddddcccccccbb cccccccccccccccbbb rrrrhhddddddbbbbbb ccccccbbbddddddcbb ccccdddddcccdddcbb hhhhddhhhcccccccbb yyyyyyyyycccccccbb dddddddddhhhccccbb dddddddddcccdddcbb ccccdddddcccccccbb cccccccccccccccbbb rrrrhhddddddbbbbbb dddddddddhhhdddcbb ddddddhhhccccccbbb ddddddddddddddddbb dddddddddddddddhbb cccccccccdddbbbccc dddddddddcccccchhh ccccccccccccccchcc ccccddddddddbbbhhh dddddddddhhhdddhhh dddddddddbbbdddhhh ddddddddddddhhhdbb hhhhdddddhhhbbbhhh dddddddddddddddhdd hhhhhddcccccccdhb ddhddddddhddccddd hhhccdddddhhddddd cccccdbdddhhdddhd cccccbbdddddddhdb dddddddhdh hdddddddddhhhhh dddddddddh hdddddddddddddd",
    "-1,-1":"ddhhhhdddccchhhccc ddccdddddccchhhdbb ddddddbbbccccccddd dddddddddbbbcccddd ddcccccccddddddddd ddcccccccbbbcccddd dddddddddddddddddd dddddddddccccccddd ddhhhhcccddddddddd ddhhhhdddddddddddd ddccdddddddddddddd ddddddbbbccccccddd dddddddddbbbcccddd ddcccccccddddddddd ddddhhdddccccccddd ddddccdddddddddddd ddddcccccddddddddd dddddddddddddddddd ddccccdddddddddddd ddhhhhcccddddddddd ddddddhhhcccdddddd dddddddddbbbbbbddd dddddddddhhhbbbddd ddddhhdddddddddddd ddddhhhhhbbbbbbddd ddhhhhhhhbbbdddddd ddddddddddddbbbddd ddhdddhddhddddddddd ddcbddchdhddddddddd ddhhddhcccbbbbbbddd bbcchhhhdhhhhdddddd ddhbddhdddddddddddd dddddddddd ddddhddhhhhdddb ddddhddddd ddddhhhhdhhdddd"};
  for(const k in HANGS)HANGS[k]=HANGS[k].split(" ");
  const hangs=(q,k,n)=>k==="hotel"?"":HANGS[q.sx+","+q.sz][n>59?n-28:n>39?n-22:n-20];
  // grilles over the machines, on the band above the window: from, to, leaves
  const GRILLES={southD:[[4,9.1,4],[23,27.9,4]],southC:[[2.2,8.7,6],[23.1,27.9,4]],northD:[[5.4,10.1,4],[18.9,22.4,3],[26,29.5,3]],northC:[[5.4,10.1,4],[18.9,22.3,3]],northE:[[5.4,10.1,4],[19,23.5,4]]};
  const G0=32.2,WH=1.86;
  // storeys: top of the window, which row, storey number
  const FL=[];for(let i=0;i<15;i++)FL.push([56.9+3.2*i,"hotel",i]);for(let i=0;i<18;i++)FL.push([117.9+3.312*i,"home",20+i]);for(let i=0;i<14;i++)FL.push([185.7+3.4*i,"home",40+i]);FL.push([233.6,"home",60],[237.15,"home",61],[240.7,"home",62],[244.2,"home",63]);
  const LINES=[["hotel","hotel",0,1,1],["grill","hotel",13,1,1],...[[1,1],[-1,1],[1,-1],[-1,-1]].flatMap(([sx,sz])=>FL.filter(f=>f[1]==="home").map(f=>["home","home",f[2],sx,sz]))];
  const RIBBON=far?(()=>{ // the map's window rows: every storey's own cells and curtains, painted
    const map=hk.canvas(1024,2048,(c,w,h)=>{const s=w/END,H=h/LINES.length,G={d:"#3d464c",c:"#cfd4d3",h:"#8f9698",b:"#7f97ac",y:"#c4b589",r:"#7d5a68"};LINES.forEach(([,k,n,sx,sz],j)=>{let t=0,i=0;const y=j*H,q={sx,sz},L=hangs(q,k,n);c.fillStyle="#dddfdc";c.fillRect(0,y,w,H+1);
      for(const [m,W] of ROWS[rowOf(q,k,n)]){const x=t*s,p=W*s;
        if("PSN".includes(m)){c.fillStyle=G[L[i++]??"d"];c.fillRect(x+1.2,y+1.4,p-2.4,H-2.8);if(m!=="P"){c.fillStyle="#dddfdc";c.fillRect(x,y+H*.72,p,1.2);if(W>1.2)for(let e=1,g=Math.round(W/.66);e<g;e++)c.fillRect(x+p*e/g-.8,y,1.6,H);}}
        else if(m==="b"){c.fillStyle="#bdd6db";c.fillRect(x+.4,y+1,p-.8,H-2);}
        else if(m==="k"){c.fillStyle="#8d877a";c.fillRect(x,y+1,p,H-2);c.fillStyle="#3b444b";c.fillRect(x+1,y+H*.36,p-2,H*.34);}
        else if(m==="K"){c.fillStyle="#454d53";c.fillRect(x+p*.12,y+2,p*.76,H*.56);}
        t+=W;}});});
    map.anisotropy=8;return clad.glass(std("#ffffff",.3,0,{map}),{sky:"#cfd9dd",up:"#9fb4bf",town:"#777f80",mirror:.1,pane:[1.6,9],joint:0,tilt:.2,bow:.15,uv:true});})():null;
  const lineOf=(q,k,n)=>{const j=k==="hotel"?+(n>12&&q.sz>0):LINES.findIndex(l=>l[1]===k&&l[2]===n&&l[3]===q.sx&&l[4]===q.sz);return j;};
  const bandOf=(q,m,y0,y1,d0,d1,lids)=>band(tower,m,q.ring.P,y0,y1,d0,d1,{u:q.ring.u,lids});
  const ledges=(q,y,y1)=>{bandOf(q,M.ledge,y,y+.24,-.14,.3);bandOf(q,M.ledge,y1-.22,y1,-.14,.3);if(!far)for(const e of [y+.24,y1-.28])strip(tower,M.shade,q.ring.P,e,e+.06,{d:.06,u:q.ring.u});};
  for(const q of quarters){
    const st=(m,y0,y1,d=0,v)=>strip(tower,m,q.ring.P,y0,y1,{d,u:q.ring.u,v});
    FL.forEach(([y,k,n],i)=>{
      if(far){const j=lineOf(q,k,n),e=1/LINES.length;strip(tower,RIBBON,q.ring.P,y-WH,y,{d:-.14,u:q.ring.u.map(t=>t/END),v:[1-(j+.96)*e,1-(j+.04)*e]});}
      const next=FL[i+1]?.[0]-WH;
      if(next&&next-y<2){st(M.stone,y,next,0,[0,next-y]);ledges(q,y,next);
      }
      // olive leaves with black slots between them, over the machines of the flats
      if(k==="home"&&n<60){const top=next&&next-y<2?next:y+1.5;for(const [a,b,m] of GRILLES[rowOf(q,k,n)]){for(let f=0;f<m;f++)q.quad(tower,M.olive,a+(b-a)*f/m,a+(b-a)*(f+1)/m,y+.31,top-.29,.07);if(far)for(let f=1;f<m;f++)q.quad(tower,M.black,a+(b-a)*f/m-.08,a+(b-a)*f/m+.08,y+.31,top-.29,.1);}}
    });
    // the foot; the plant and refuge storeys over the hotel; the open storey between the flats; the cornice
    st(M.stone,52.9,55.04);bandOf(q,M.ledge,54.82,55.04,-.14,.3);bandOf(q,M.ledge,52.2,52.9,-.5,.42);bandOf(q,M.ledge,53.55,53.8,-.1,.34);
    st(M.stone,101.7,103.45);bandOf(q,M.ledge,101.7,101.83,-.14,.3);st(M.tide,103.45,106.2,-.2);bandOf(q,M.stone,106.2,107,-.3,.12);st(M.pale,107,108.75,-.05);bandOf(q,M.ledge,108.75,108.95,-.1,.2);st(M.pale,108.95,110.5,-.05);
    st(M.stone,110.5,111.85,-.05);bandOf(q,M.ledge,110.4,110.6,-.2,.3);for(const [a,b] of [[3.6,6],[15.8,20.6],[25.5,29]])q.quad(tower,M.black,a,b,110.65,111.75,-.02);
    bandOf(q,M.ledge,111.8,111.95,-.3,.2);st(M.tide,111.95,113.6,-.2);st(M.stone,113.6,116.04);bandOf(q,M.ledge,113.6,113.75,-.3,.3);bandOf(q,M.ledge,115.82,116.04,-.14,.3);
    st(M.stone,174.206,176.8);bandOf(q,M.ledge,174.2,174.33,-.14,.3);bandOf(q,M.ledge,176.65,176.85,-.4,.3);
    bandOf(q,M.stone,180.1,180.45,-1.2,.1);st(M.tide,180.45,182.9,-.12);bandOf(q,M.stone,182.9,183.7,-.3,0);bandOf(q,M.ledge,183.62,183.84,-.14,.3);
    for(const [a,b] of [[9.3,10.9],[17,18.5]]){const p=q.at(a,0,-.35),r=q.at(b,0,-1.7);block(tower,M.fin,Math.min(p[0],r[0]),Math.max(p[0],r[0]),176.8,180.2,Math.min(p[2],r[2]),Math.max(p[2],r[2]),"tu");}
    {const A=[24.3,25.7,27.2].map(t=>spot(q.sx,q.sz,t,-.35));strip(tower,M.fin,q.fwd?A:A.reverse(),176.8,180.2);const I=[27.2,24.3].map(t=>spot(q.sx,q.sz,t,-2));for(const [t,s] of [[24.3,0],[27.2,1]]){const o=q.at(t,176.8,-.35),n=q.at(t,176.8,-2),f=[o,n,[n[0],180.2,n[2]],[o[0],180.2,o[2]]];face(tower,M.fin,(q.fwd?s:1-s)?f:f.reverse());}}
    for(const [a,b] of [[1.1,4.4],[8.4,5]])beam(tower,M.fin,q.at(a,180.15,-.9),q.at(b,176.9,-.9),1,.95);
    st(M.stone,244.2,245.5);bandOf(q,M.ledge,244.2,244.33,-.14,.3);bandOf(q,M.ledge,245.25,245.5,-.6,.34);
    // the tips of the top four storeys: two sheets of curved glass, each two storeys high
    {const L=q.line([G0,...TIP.filter(t=>t>G0+.2)]);for(const [a,b] of [[231.5,237.15],[238.6,244.2]])strip(tower,M.tips,L.P,a,b,{d:.1,u:L.u});q.quad(tower,M.white,G0-.17,G0+.13,214.6,245.4,.34);}
  }
  const pill=(d,n=far?8:16)=>[1,-1].flatMap(s=>Array.from({length:n+1},(_,i)=>{const a=Math.PI/2-i/n*Math.PI;return [s*(HALF+(R+d)*Math.cos(a)),s*(R+d)*Math.sin(a)];}));
  flat(tower,M.soffit,pill(.3),52.2,false);flat(roof,M.deck,pill(-.3),245.3);flat(tower,M.dim,pill(-.3),176.8);flat(tower,M.dim,pill(-1),180.1,false);block(tower,M.pit,-27,27,176.8,180.1,-5.4,5.4,"tu");flat(tower,M.soffit,pill(-.1),183,false);

  // Broad piers on both long sides, from the pool deck to the crown, and what stands between them.
  const DECK=42.9,PT=248.4,PX=5.95;
  for(const sz of [1,-1])for(const sx of [1,-1])block(tower,M.fin,Math.min(sx*PX,sx*(PIER+.05)),Math.max(sx*PX,sx*(PIER+.05)),DECK,PT,Math.min(sz*8,sz*13.3),Math.max(sz*8,sz*13.3),"u");
  const S=wall([-PX,12.35],[PX,12.35]);
  // south-west: three columns of windows between two pairs of ribs; thirds over the hotel, a narrow middle over the flats
  const col=(y,wide)=>{const c=y>229?[[.15,2.1],[2.4,3.1],[3.4,5.2],[5.5,6.2],[6.5,8.3],[8.6,9.3],[9.6,11.7]]:wide?[[0,3.72],[4.42,7.48],[8.18,11.9]]:[[0,4.65],[5.35,6.55],[7.25,11.9]];return c;};
  const ribs=(y0,y1,wide)=>{for(const [a,b] of wide?[[3.72,4.42],[7.48,8.18]]:[[4.65,5.35],[6.55,7.25]]){S.pane(tower,M.stone,a,b,y0,y1,.02);for(const x of [a,b-.2])S.bar(tower,M.white,x,x+.2,y0,y1,0,.35,true,false);}};
  FL.forEach(([y,k,n],i)=>{const wide=k==="hotel",light=y>229,next=n===13&&wide?99.5:FL[i+1]&&FL[i+1][0]-y<4?FL[i+1][0]-WH:y+1.2;
    if(y>99&&y<115)return;
    for(const [a,b] of col(y,wide)){if(far){S.pane(tower,M.clear,a,b,y-WH,y,-.1);}S.bar(tower,light?M.pale:M.stone,a,b,y,next,-.12,light?0:.06,false);if(!light)S.bar(tower,M.ledge,a,b,y,y+.12,0,.2,false);}});
  ribs(55,99.7,true);ribs(115.8,176.8,false);ribs(183.4,231,false);
  S.pane(tower,M.black,0,11.9,99.7,103.9,.06);S.pane(tower,M.bay,0,11.9,103.9,114.3,.1);S.pane(tower,M.stone,0,11.9,114.3,116.04,.02);S.bar(tower,M.ledge,0,11.9,99.5,99.75,0,.3,false);S.bar(tower,M.ledge,0,11.9,114.2,114.4,0,.3,false);S.pane(tower,M.stone,0,11.9,174.2,177,.02);S.pane(tower,M.pale,0,11.9,177,182.8,.05);S.pane(tower,M.stone,0,11.9,182.8,183.84,.02);
  for(const x of [4.55,5.3,6.5,7.25])S.bar(tower,M.white,x,x+.16,177,182.8,0,.3,true,false);for(let i=0;i<=8;i++)S.bar(tower,M.white,i*1.4775,i*1.4775+.1,99.7,114.3,.05,.3,true,false);
  // its foot: tall lights over green glass
  S.pane(tower,M.bay,0,11.9,DECK,47.4,.05);S.pane(tower,M.bay,0,11.9,51.2,55.04,.05);S.pane(tower,M.black,0,11.9,47.4,51.2,-.1);for(const x of [0,3.72,3.98,7.7,7.96,11.75])S.bar(tower,M.white,x,x+.15,DECK,57,-.1,.32,true,false);S.bar(tower,M.white,0,11.9,47.3,47.5,-.1,.12,false);
  S.pane(tower,M.pale,0,11.9,244.2,246.6,.02);for(const a of [2.1,3.1,5.2,6.2,8.3,9.3])S.bar(tower,M.white,a,a+.3,231,244.2,-.1,.12,true,false);
  // north-east: a shallow prow of deep blue glass, twin mullions, a column of dark vents
  const K0=[PX,-12.6],K1=[0,-13.7],K2=[-PX,-12.6],prow=[wall(K0,K1),wall(K1,K2)];
  prow.forEach((w,s)=>{const L=w.L,pos=t=>s?L-t:t; // measured from the pier
    w.pane(tower,M.blue,0,L,DECK,245.3,0,[0,L,DECK-245.3,0]);w.pane(tower,M.pale,0,L,245.3,246.6,.02);w.bar(tower,M.ledge,0,L,245.2,245.35,0,.15,false);
    for(const t of [1.78,3.42,3.86])w.bar(tower,M.white,pos(t)-.06,pos(t)+.06,DECK,245.3,0,.2,true,false);w.pane(tower,M.stone,pos(3.64)-.16,pos(3.64)+.16,DECK,245.3,.05);
    for(const [y,,n] of FL)if(!s&&(n===62||n===60||(n>48&&n<54))){const a=Math.min(pos(1.9),pos(3.3)),b=Math.max(pos(1.9),pos(3.3));w.pane(tower,M.black,a,b,y-1.75,y-.75,.03);}
    if(!far)for(const [y] of FL)w.bar(tower,M.white,0,L,y-2.17,y-2.1,0,.1,false);
  });
  w0(prow);function w0([a]){a.bar(tower,M.white,a.L-.07,a.L+.07,DECK,246.6,0,.2);}

  // ---- crown: box beams rise from the piers to the tips and close across them, clear of the roof
  const CX=40.85,CZ=7,CY=254.45,TH=1.15;
  for(const sx of [1,-1])for(const sz of [1,-1]){
    const a=[sx*(PIER-.1),sz*13.3],b=[sx*CX,sz*CZ],A=[a[0],sz*11.5],B=[sx*(CX-1.7),sz*(CZ-1.5)],ya=PT,yb=CY,f=(...q)=>face(roof,M.fin,sx*sz>0?q:q.reverse());
    f([a[0],ya-TH,a[1]],[b[0],yb-TH,b[1]],[b[0],yb,b[1]],[a[0],ya,a[1]]);f([B[0],yb-TH,B[1]],[A[0],ya-TH,A[1]],[A[0],ya,A[1]],[B[0],yb,B[1]]);
    f([a[0],ya,a[1]],[b[0],yb,b[1]],[B[0],yb,B[1]],[A[0],ya,A[1]]);f([A[0],ya-TH,A[1]],[B[0],yb-TH,B[1]],[b[0],yb-TH,b[1]],[a[0],ya-TH,a[1]]);
  }
  for(const sx of [1,-1]){const x0=Math.min(sx*CX,sx*(CX-1.7)),x1=x0+1.7;block(roof,M.fin,x0,x1,CY-TH,CY,-CZ,CZ);}
  const HEX=[[-29.8,8],[0,11],[29.8,8],[29.8,-8],[0,-11],[-29.8,-8]],HB=246.6,HT=256.1;
  strip(roof,M.crown,HEX,HB,HT,{closed:true});band(roof,M.steel,HEX,HT,HT+.12,-.5,.05,{closed:true});strip(roof,M.grey,[...off(HEX,-.7,true)].reverse(),HB,HT,{closed:true});
  flat(roof,M.dim,off(HEX,-.6,true),HB+.05);strip(roof,M.pale,off(HEX,.35,true),245.5,246.75,{closed:true});
  for(const b of [[-24,-14,0,5,-5,4],[-11,-3,0,6.4,-6,5],[1,4,0,4,-7,7],[9,20,0,6,-6,3],[21,27,0,4,-4,5]])block(roof,M.plant,b[0],b[1],HB,HB+b[3],b[4],b[5],"u");
  // two window-cleaning cranes, folded along the roof
  block(roof,M.plant,5.2,7.6,HB,260.6,-1.2,1.2,"u");beam(roof,M.steel,[6.4,260.4,0],[6.4,264.6,0],.75);beam(roof,M.steel,[11.6,265.6,0],[-13.4,263.8,0],.7,.75);block(roof,M.plant,10.6,12.6,264.7,266.6,-.8,.8);
  block(roof,M.plant,-21.4,-19,HB,257.6,-1.2,1.2,"u");beam(roof,M.steel,[-20.2,257.5,0],[-20.2,260.6,0],.7);beam(roof,M.steel,[-22,260.6,.4],[-.6,262.6,.4],.6,.6);

  // ---- foot of the tower: tapered piers, a planted terrace, the clubhouse in green glass
  const CL=[[-40.4,-11.2],[-40.4,11.1],[40.8,11.1],[40.8,-11.2]],CT=47.5;
  strip(podium,M.leaf,CL,DECK,CT-.15,{closed:true});band(podium,M.white,CL,CT-.2,CT,-.3,.12,{closed:true});strip(podium,M.sill,off(CL,-.1,true),CT,48.6,{closed:true});flat(podium,M.deck,CL,CT-.1);
  S.pane(podium,M.night,-20.5,-3.2,DECK+.1,46.8,-1.15);
  for(const sx of [1,-1])for(const sz of [1,-1])for(const [x,w,z] of [[36.4,1.3,4.6],[29.4,.95,7.2],[21.3,.9,8.6],[13.6,.9,8.6]]){const X=sx*x,Z=sz*z,b=w*.82;for(const [ax,az] of [[1,0],[-1,0],[0,1],[0,-1]]){const p=(s,k,y)=>[X+(ax?ax*k:-az*s*k),y,Z+(az?az*k:ax*s*k)];const u=[p(1,b,CT),p(-1,b,CT),p(-1,w,52.3),p(1,w,52.3)];face(podium,M.fin,u);}}
  block(podium,M.green,-38,-9,CT,CT+.9,8.6,10.4,"u");block(podium,M.green,9,38,CT,CT+.9,8.6,10.4,"u");block(podium,M.pit,-30,30,CT,52.2,-5,5,"tu");

  // ---- podium. The west side is grey louvres, the bay to the piazza green glass bent in an S, the top a brown metal band.
  const D0=.75,D1=1.6; // floor of the court, floor of the way through
  const CURVE=[[-30.4,38],[-29.65,38.01],[-26.76,35.57],[-23.56,33.62],[-20.09,32.19],[-16.03,31.27],[-12.29,31.06],[-8.15,31.52],[-4.54,32.53],[-1.14,34.1],[2.31,36.44]];
  const WEST=[[-48,-17.2],[-48,12.9],[-45.5,12.9],[-45.5,38]],FRONT=[[-45.5,38],[-33.6,38]],SOUTH=[[-33.6,38],...CURVE.slice(1),[4,38],[8.5,38.1],[31.2,11.6]],EAST=[[31.2,11.6],[40.8,11.6],[40.8,-17.2]],HAN=[[40.8,-17.2],[-48,-17.2]];
  const TOPY=42.2,low=13;
  for(const L of [WEST,EAST]){strip(podium,M.pit2,L,low,TOPY);for(let y=low+.1;y<41.9;y+=.65){strip(podium,M.grey,L,y,y+.4,{d:.2});const A=off(L,.2);for(let i=0;i<L.length-1;i++)face(podium,M.grey,[[A[i][0],y+.4,A[i][1]],[A[i+1][0],y+.4,A[i+1][1]],[L[i+1][0],y+.4,L[i+1][1]],[L[i][0],y+.4,L[i][1]]]);}}
  for(const L of [FRONT,HAN])for(const y of [26.4,33.4,38.6])for(const k of [0,.4])band(podium,M.sheet,L,y+k,y+k+.2,-.05,.26);
  for(const [a,b] of [[low,26.4],[27,33.4],[34,38.6],[39.1,TOPY]]){strip(podium,M.sheet,FRONT,a,b);strip(podium,b<27?M.frost:M.sheet,HAN,a,b);}
  const LEV=[[17.7,19.9],[19.9,22.35],[22.35,24.55],[24.55,26.8],[26.8,30.75],[30.75,32],[32,35.7]];
  strip(podium,M.leaf,SOUTH,13,17.7);
  for(const [a,b] of LEV)strip(podium,b-a<1.3?M.sill:M.leaf,SOUTH,a,b);
  strip(podium,M.brown,SOUTH,36.1,TOPY);for(const y of [17.6,19.8,22.25,24.45,26.7,30.65,31.9])band(podium,M.slat,SOUTH,y,y+.16,-.05,.24);for(const [y,h,d] of [[35.7,.45,.35],[40,.2,.25],[41,.16,.2]])band(podium,M.brown,SOUTH,y,y+h,-.05,d);
  // rooms behind clear glass two storeys high in the S and on its shoulder
  strip(podium,M.look,CURVE.slice(1),19.96,24.45,{d:.03});strip(podium,M.look,[[4.6,38.02],[8.5,38.1],[13.8,32.1]],19.96,24.45,{d:.03});
  const RIM=[...WEST.slice(0,-1),...FRONT,...SOUTH.slice(1),...EAST.slice(1)];
  band(podium,M.slat,RIM,TOPY,TOPY+.16,-.6,.3,{closed:true});strip(podium,M.sill,RIM,TOPY+.16,43.4,{closed:true,d:.05});strip(podium,M.terrace,[...off(RIM,-.35,true)].reverse(),DECK,43.35,{closed:true});band(podium,M.slat,RIM,43.36,43.46,-.4,.12,{closed:true});
  flat(podium,M.terrace,RIM,DECK);
  // the gold square on the corner over Carnarvon Road, K11 in white studs
  const W3=wall([-45.5,12.9],[-45.5,38]),F1=wall([-45.5,38],[-33.6,38]);
  W3.bar(podium,M.gold,W3.L-6.4,W3.L+.35,39.2,42.9,.02,.35);F1.bar(podium,M.gold,-.35,2.05,39.2,42.9,.02,.35);studs(podium,W3,W3.L-2.9,39.85,2.35,.36);
  // blank grey panel with small square holes on the north-west side
  {const w=wall([-48,-17.2],[-48,12.9]);w.bar(podium,M.grey,7.5,26.5,20,38.9,0,.3);for(let j=0;j<2;j++)for(let i=0;i<8;i++)w.pane(podium,M.pit2,10.4+i*1.75,11.4+i*1.75,33.6+j*2.4,34.5+j*2.4,.38);}

  // ---- low block along Mody Road, round the corner into Hanoi Road
  const MW=wall([15.29,42.73],[56.72,-4.06]),TI=wall([56.72,-4.06],[63.19,-11.44]),TE=wall([63.19,-11.44],[60.61,-17.16]),HE=wall([60.61,-17.16],[-48,-17.2]),NOSE=[[2.31,36.44],[5.02,39.02],[6.36,40.57],[7.7,41.45],[9.16,41.8],[10.9,41.6],[12.86,40.55],[13.79,41.38],[15.29,42.73]];
  const LOWT=16.4;
  strip(podium,M.night,NOSE,0,LOWT);
  for(const w of [MW,TI,TE]){
    if(far)w.pane(podium,M.night,0,w.L,0,5.05,-.9);w.pane(podium,M.night,0,w.L,6.25,9.5,-.05);w.pane(podium,M.jade,0,w.L,9.95,10.9,.06,[0,w.L,0,.95]);w.pane(podium,M.grille,0,w.L,10.9,14.2);w.pane(podium,M.jade,0,w.L,14.2,LOWT,.12,[0,w.L,0,2.2]);
    w.bar(podium,M.lime,-.1,w.L+.1,5.05,6.25,-.95,.55);w.bar(podium,M.grille,0,w.L,9.5,9.95,-.05,.1,false);w.bar(podium,M.slat,-.12,w.L+.12,LOWT,LOWT+.14,-.4,.25);}
  hang(podium,P.b5,MW,2.2,9,11.15,13.75);hang(podium,P.b6,MW,9.4,16.2,11.15,13.75);
  const SE_=[[2.31,36.44],[5.02,39.02],[7.7,41.45],[12.86,40.55],[15.29,42.73],[56.72,-4.06],[63.19,-11.44],[60.61,-17.16],[40.8,-17.16],[40.8,11.6],[31.2,11.6],[8.5,38.1],[2.5,38]];flat(podium,M.deck,SE_,15.1);
  block(podium,M.plant,42.5,47,15.1,19,-7.5,-1,"u");block(podium,M.plant,49,55,15.1,17.2,-14.5,-10,"u");
  // Hanoi Road: buff stone frames with glass set back, a green glass storey hung over the pavement; striped dark stone at the flats' door
  const hx=x=>60.61-x,DOOR=[16.4,27.6]; // place of the flats' lobby: judged from the 2010 photographs, a few metres either way
  const hanoi=(x1,x0,over_)=>{const a=hx(x1),b=hx(x0),n=Math.max(1,Math.round((b-a)/4.6)),s=(b-a)/n;if(far)HE.pane(podium,M.night,a,b,0,4.7,-.9);HE.pane(podium,M.night,a,b,5.9,10,-.35);HE.bar(podium,M.lime,a,b,4.7,5.9,-.9,.1);HE.pane(podium,M.grille,a,b,10,10.5,-.1);
    for(let i=0;i<=n;i++)HE.bar(podium,M.lime,a+i*s-.42,a+i*s+.42,0,10.5,-.9,.16,true,false);
    if(over_)HE.bar(podium,M.frost,a-.1,b+.1,10.5,LOWT,-.2,1.25);else HE.pane(podium,M.frost,a,b,10.5,LOWT);HE.bar(podium,M.slat,a-.1,b+.1,LOWT,LOWT+.14,-.3,over_?1.4:.2);};
  hanoi(60.61,DOOR[1]+1.6,true);hanoi(DOOR[0]-1.6,-39.6,false);
  {const a=hx(DOOR[1]+1.6),b=hx(DOOR[0]-1.6),y1=26.4;for(const [p,q] of [[a,a+1.6],[b-1.6,b]])for(let i=0;i<10;i++){HE.bar(podium,M.black,p,q,i*1.05,i*1.05+.8,-.6,.3,true,false);HE.bar(podium,M.bar,p,q,i*1.05+.8,i*1.05+1.05,-.6,.22,true,false);}HE.bar(podium,M.shade,a+1.6,b-1.6,8.4,10.97,-.9,.13);for(let i=0;i<9;i++)HE.bar(podium,M.slat,a,b,11.4+i*1.6,11.75+i*1.6,0,.5);HE.pane(podium,M.shade,a,b,10.9,y1,.14);
    if(far)HE.pane(podium,M.warm,a+1.6,b-1.6,0,8.4,-.4);}
  // the west end: a stone box over a covered way, dark windows in it since the mall was done up
  const WB=wall([-39.6,-17.2],[-64.29,-17.3]),WE_=wall([-64.29,-17.3],[-64.34,-6.15]);
  WB.bar(podium,M.lime,0,WB.L,5,15.1,-5.4,.55,true,false);flat(podium,M.glowing,[[-39.6,-17.9],[-64.85,-17.9],[-64.85,-11],[-39.6,-11]],5,false);WE_.pane(podium,M.lime,0,WE_.L,5,15.1,.55);WE_.bar(podium,M.lime,6.3,WE_.L,0,5,-.4,.55);wall([-39.6,-16.3],[-39.6,-11]).pane(podium,M.pearl,0,5.1,0,5);WB.pane(podium,M.atum,9.6,WB.L-.35,7.1,11.2,.62);WB.pane(podium,M.frost,0,WB.L,11.2,15.1,.6);WB.pane(podium,M.frost,0,9.6,7.1,11.2,.6);
  WB.pane(podium,M.pearl,far?0:13.6,WB.L,0,5,-6.2);if(far)WB.pane(podium,M.warm,.4,12.4,.1,3.2,-6.15);flat(podium,M.deck,[[-48,-17.8],[-64.85,-17.8],[-64.85,-6.1],[-48,-6.1]],15.1);wall([-64.34,-6.15],[-48,-6.2]).pane(podium,M.sheet,0,16.3,0,15.1);for(const x of [9.2,17.2])WB.bar(podium,M.lime,x,x+1.5,0,5,-1.7,-.2);
  studs(podium,WB,WB.L-2.9,3.8,1.12,.1);

  // ---- the two glass houses on Carnarvon Road and the block with the terrace
  const A1=[-70.18,13.88],A2=[-72.1,38.14],AX=-61.5,AF=22,AT=30.8,AW=wall(A1,A2),AS=wall(A2,[-45.5,38.16]),ax=x=>x+72.1;
  const tier=(w,a,b,y0,y1,m,d=.0)=>w.pane(houses,m,a,b,y0,y1,d);
  for(const w of [AW,AS]){const L=w===AW?w.L:ax(-48);if(far)tier(w,0,L,0,4.7,M.night,-1);w.bar(houses,M.grille,0,L,4.4,5.1,-1.05,.02);tier(w,0,L,5.8,9,M.night,.02);w.pane(houses,M.sill,0,L,5.1,5.8,.04);w.bar(houses,M.chrome,-.2,L+(w===AW?.2:0),9,9.55,-.05,.35);}
  tier(AW,0,AW.L,9.55,AF,M.leaf);tier(AS,0,ax(-48),9.55,21.2,M.leaf);tier(AS,ax(-48),AS.L,14,21.2,M.leaf);AS.pane(houses,M.straw,ax(AX),AS.L,26,AT-.3);AS.pane(houses,M.sea,ax(AX),AS.L,21.6,26,.0,[0,16,0,4.6]);AS.bar(houses,M.chrome,ax(AX)-.1,AS.L,25.7,26.05,0,.25);AS.bar(houses,M.chrome,-.2,AS.L,21.2,21.6,-.05,.3);
  AW.bar(houses,M.chrome,-.1,AW.L+.2,AF-.25,AF,-.4,.3);AS.bar(houses,M.chrome,-.2,ax(AX),AF-.25,AF,-.4,.3);
  {const u=wall([AX,14],[AX,38.14]);u.pane(houses,M.straw,0,u.L,26,AT-.3);u.pane(houses,M.sea,0,u.L,AF-.6,26,0,[0,24,0,4.6]);for(const w of [u])w.bar(houses,M.chrome,0,w.L+.1,AT-.3,AT,-.4,.25);AS.bar(houses,M.chrome,ax(AX)-.2,AS.L,AT-.3,AT,-.4,.25);for(const t of [8,16,u.L-.3])u.bar(houses,M.chrome,t,t+.4,AF,AT,0,.18);for(const x of [-61.4,-58.2,-46])AS.bar(houses,M.chrome,ax(x),ax(x)+.4,21.6,AT,0,.18);
    wall([-45.6,13.9],[AX,13.9]).pane(houses,M.sheet,0,15.9,15,AT);wall([-48,13.88],A1).pane(houses,M.sheet,0,22.2,0,AF);strip(houses,M.sheet,[[-45.6,38.1],[-45.6,13.9]],14,AT);}
  flat(houses,M.deck,[A1,A2,[AX,38.14],[AX,13.88]],AF-.5);flat(houses,M.deck,[[AX,13.9],[AX,38.14],[-45.6,38.14],[-45.6,13.9]],AT-.7);
  for(const b of [[-60,-54,3.2,16,24],[-53,-50.5,2.2,17,35],[-49.5,-46.5,1.6,27,36]])block(houses,M.plant,b[0],b[1],AT-.7,AT-.7+b[2],b[3],b[4],"u");
  block(houses,M.green,-70.3,-62.5,AF-.5,AF+.7,35.6,37,"u");block(houses,M.green,-69.5,-68.3,AF-.5,AF+.8,15,35.4,"u");
  hang(houses,P.b1,AW,.5,6.4,9.9,20.4);hang(houses,P.b2,AW,17.6,24.1,10,14.2,.2);hang(houses,P.b2,AS,.25,3.2,10,14.2,.2);
  // the big mirrored bays: dark frame, two windows one over the other
  const eye=(w,a,b,y0,y1)=>{w.bar(houses,M.black,a,b,y0,y1,0,.3);w.frame(houses,M.chrome,a-.2,b+.2,y0-.2,y1+.2,.2,0,.42);const m=(b-a),h=(y1-y0);for(const [p,q,r,s] of [[.2,.72,.08,.44],[.14,.66,.54,.9]]){w.pane(houses,M.sea,a+p*m,a+q*m,y0+r*h,y0+s*h,.33,[0,3.4,0,3.6]);w.frame(houses,M.black,a+p*m-.15,a+q*m+.15,y0+r*h-.15,y0+s*h+.15,.15,.3,.55);}};
  eye(AW,7.3,16.8,9.9,19.2);AS.bar(houses,M.black,ax(-64.2),ax(-59.6),5.3,8.8,0,.2);
  const B1=[-49.72,49.24],B2=[-60.14,60.31],B3=[-45.14,74.92],BT=33,BW=wall(B1,B2),BS=wall(B2,B3),BE=wall(B3,[-34.63,63]);
  for(const w of [BW,BS]){if(far)tier(w,0,w.L,0,4.6,M.night,-.8);w.bar(houses,M.chrome,-.1,w.L+.1,4.6,5.35,-.85,.05);w.pane(houses,M.sill,0,w.L,5.35,5.95,.03);tier(w,0,w.L,5.95,8.9,M.night,.02);w.bar(houses,M.chrome,-.2,w.L+.2,8.9,9.4,-.05,.35);
    w.pane(houses,w===BW?M.leaf:M.look,0,w.L,9.4,19.3,0,[0,w.L,0,9.9]);w.bar(houses,M.chrome,w===BW?5.2:-.1,w.L+.2,19.3,19.7,-.05,.35);w.pane(houses,w===BW?M.leaf:M.sea,0,w.L,19.3,BT-.3,-.01,[0,w.L,0,13.4]);w.pane(houses,M.sea,w===BW?5.4:0,w.L,20.5,22.9,.04,[0,9.8,0,2.35]);w.bar(houses,M.chrome,w===BW?5.2:-.1,w.L+.2,22.9,23.4,-.05,.35);w.bar(houses,M.chrome,-.1,w.L+.1,BT-.3,BT,-.5,.3);}
  hang(houses,P.b3,BW,4.4,8.5,23.8,32.4,.14);hang(houses,P.b4,BW,1.6,7.9,9.7,16.4,.14);eye(BW,8.6,15,9.7,19);for(const t of [7.4,13.9])BS.bar(houses,M.chrome,t,t+.35,9.4,BT,0,.2);
  BE.pane(houses,M.sheet,0,BE.L,0,BT);strip(houses,M.sheet,[[-34.63,63],[-26.13,54],[-26.13,52.41],[-32.73,51.2],[-32.73,49.28],B1],14.5,BT);strip(houses,M.leaf,[[-32.73,49.28],B1],14.2,30,{d:.03});
  const BP=[B1,B2,B3,[-34.63,63],[-26.13,54],[-26.13,52.41],[-32.73,51.2],[-32.73,49.28]];flat(houses,M.deck,BP,BT-1);
  for(const b of [[-52,-46,2.4,58,64],[-44,-38,1.8,61,66],[-40,-34,2,53,58]])block(houses,M.plant,b[0],b[1],BT-1,BT-1+b[2],b[3],b[4],"u");for(const [a,b] of [[[-56.5,60.5],[-41,60.5]],[[-46,52],[-46,71.5]],[[-52.5,55],[-36,55]]])beam(houses,M.white,[a[0],BT-.2,a[1]],[b[0],BT-.2,b[1]],.7,.6);
  const C0=[-32.73,49.28],C1=[-10.64,49.32],C2=[.27,59.06],C3=[-16.43,77.9],C4=[-33.8,63.4],CP=wall(C1,C0),CD=wall(C2,C1),CM=wall(C3,C2),CB=wall(C4,C3);
  for(const w of [CP,CD]){w.bar(houses,M.milk,0,w.L,4.6,6.2,-.55,.02);if(far)w.pane(houses,M.night,0,w.L,.6,4.6,-.5);w.pane(houses,M.eat,0,w.L,6.2,10.9,-2);w.pane(houses,M.grille,0,w.L,10.9,15.1);}
  for(const [w,a,b] of [[CP,0,CP.L],[CD,0,CD.L]]){w.bar(houses,M.green,a+.3,b-.3,5.6,7.3,.02,.4);w.pane(houses,M.sill,a,b,7.3,8.3,.06);}
  // the band: s metres into the lanes, on from lane to lane
  const frieze=(g,A,y0,y1,d,s)=>{const Q=off(A,d);for(let i=0;i<Q.length-1;i++){const a=Q[i],b=Q[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<l-.001;){const n=Math.floor(s/LANE[0]+1e-6),e=Math.min(l,t+(n+1)*LANE[0]-s),p=[a[0]+(b[0]-a[0])*t/l,a[1]+(b[1]-a[1])*t/l],q=[a[0]+(b[0]-a[0])*e/l,a[1]+(b[1]-a[1])*e/l],u=s/LANE[0]-n,w=u+(e-t)/LANE[0],v=1-(n*LANE[1]+2)/LANE[2],k=v-(LANE[1]-4)/LANE[2];
    face(g,P.mural,[[p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]]],[[u,k],[w,k],[w,v],[u,v]]);s+=e-t;t=e;}}return s;};
  for(const w of [CP,CD])w.bar(houses,M.soffit,0,w.L,11,13.1,0,.62);const LEFT=frieze(houses,[C2,C1,C0],11,13.1,.7,64);
  for(const w of [CM]){if(far)w.pane(houses,M.night,0,w.L,0,4.7,-.6);w.bar(houses,M.lime,0,w.L,4.7,6,-.65,.3);w.pane(houses,M.night,0,w.L,6,14);w.bar(houses,M.chrome,-.1,w.L+.1,14.2,15.1,-.2,.25);for(let i=0;i<=5;i++)w.bar(houses,M.lime,i*w.L/5-.35,i*w.L/5+.35,0,14.2,-.6,.32,true,false);}
  strip(houses,M.sheet,[[-34.63,63],C4],0,15.8);CB.pane(houses,M.sheet,0,CB.L,0,15.8);const CR=[C0,C1,C2,C3,C4,[-26.13,54]];flat(houses,near.tile(std("#9b6a55",.9),{color:"#9b6a55",grout:"#6d4a3b",size:[300,300],joint:8,bond:0,vary:.1,gloss:.03,uv:true}),CR,14.6);for(const w of [CP,CD,CM])w.pane(houses,M.sill,0,w.L,15.1,16.1,-.1);
  flat(houses,M.soffit,[C1,C0,[-32.73,51.3],[-11.4,51.3],[-1.2,60.4],C2],10.9,false);flat(houses,M.lime,[C1,C0,[-32.73,51.3],[-11.4,51.3],[-1.2,60.4],C2],6.2);

  // floors of the recessed shop fronts
  for(const [w,a,b,d,y] of [[MW,0,MW.L,-1,.03],[TI,0,TI.L,-1,.03],[TE,0,TE.L,-1,.03],[HE,0,hx(DOOR[1]),-1,.03],[HE,hx(DOOR[0]),HE.L-8.6,-1,.03],[AW,0,AW.L,-1.1,.7],[AS,0,AS.L,-1.1,.76],[BW,0,BW.L,-.9,.7],[BS,0,BS.L,-.9,.6],[CP,0,CP.L,-.6,.76],[CD,0,CD.L,-.6,.76],[CM,0,CM.L,-.7,.03]])face(ground,M.granite,[w.at(a,y,.02),w.at(b,y,.02),w.at(b,y,d),w.at(a,y,d)],[[a,0],[b,0],[b,-d],[a,-d]]),y>.1&&w.pane(ground,M.granite,a,b,0,y,.02);
  flat(ground,M.granite,[[-39.6,-17.85],[-64.9,-17.85],[-64.9,-11],[-39.6,-11]],.03);
  flat(houses,M.dim,CR,.0);flat(houses,M.dim,BP,.0);

  // ---- the bridge storeys between the two courts, with the timber wall and the big screen
  const SW_=wall([-39.17,49.28],[-39.17,38]),WW=wall([-48,38],[-48,49.24]);
  SW_.bar(canopy,M.black,0,SW_.L,4.64,14.25,-8.8,0);SW_.pane(canopy,M.plank,2,9.6,4.6,13.2,.12);SW_.bar(canopy,M.soffit,0,SW_.L,13.2,14.25,0,1.3);if(far){SW_.pane(canopy,M.dim,0,2,4.6,13.2,.1);SW_.pane(canopy,M.dim,9.6,SW_.L,4.6,13.2,.1);}
  hang(canopy,P.screen,SW_,1.95,9.65,5.3,10.7,.32,.12);studs(canopy,SW_,5.8,11.35,1.05,.2,M.dot,.07);
  WW.pane(canopy,M.night,0,WW.L,5.6,9.2,.05);WW.pane(canopy,M.sill,0,WW.L,4.6,5.6,.06);WW.pane(canopy,M.leaf,0,WW.L,9.2,14.3,.05);flat(canopy,M.glowing,[[-48.1,38],[-48.1,49.2],[-39.2,49.2],[-39.2,38]],4.6,false);flat(canopy,M.deck,[[-48.1,38],[-48.1,49.2],[-39.2,49.2],[-39.2,38]],14.3);

  // ---- glazed roofs over the piazza and over the way in from Carnarvon Road
  const E3=[[-9.2,50.9],[3.2,51.1],[14.2,42]],W4=[[-69.5,38.1],[-69,45.2],[-65,49.1],[-49.6,49.1]];
  const roofs=[{y:14.3,b:13.2,t:15.6,edge:E3,plan:[[-39.2,49.25],[-10.64,49.32],[-9.2,50.9],[3.2,51.1],[14.2,42],[12.86,40.55],[9.16,41.8],[5.02,39.02],...CURVE.slice(1).reverse(),[-39.2,38]]},{y:13,b:12,t:14.2,edge:W4,plan:[[-69.5,38.1],[-69,45.2],[-65,49.1],[-48.1,49.1],[-48.1,38.1]]}];
  for(const o of roofs){
    const tri=T.ShapeUtils.triangulateShape(o.plan.map(p=>new T.Vector2(p[0],-p[1])),[]);
    for(const t of tri){const q=t.map(i=>[o.plan[i][0],o.y,o.plan[i][1]]),v=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]),s=v<0?q:q.reverse();face(canopy,P.web,s,s.map(p=>[p[0]/2.2,p[2]/1.42]));}
    // rim: solid sheet at top and foot, blades between, a pale soffit under it
    const n=far?4:6,h=o.t-o.b;band(canopy,M.rim,o.edge,o.b,o.b+.36,-.25,.05);band(canopy,M.rim,o.edge,o.t-.34,o.t,-.25,.05);for(let i=0;i<n;i++){const y=o.b+.36+(h-.7)*(i+.5)/n;band(canopy,M.rim,o.edge,y-(far?.1:.05),y+(far?.1:.05),-.05,.05);}
    const I=off(o.edge,-1.35);for(let i=0;i<o.edge.length-1;i++)face(canopy,M.soffit,[[I[i][0],o.b+.02,I[i][1]],[I[i+1][0],o.b+.02,I[i+1][1]],[o.edge[i+1][0],o.b+.02,o.edge[i+1][1]],[o.edge[i][0],o.b+.02,o.edge[i][1]]]);
  }
  // white tubes over the glass
  for(const x of [-37,-31.6,-21.6,-11.6,-1.6])beam(canopy,M.white,[x,15.5,x<-29?38.4:x===-31.6?38:x===-1.6?35:32.4],[x,15.5,x<-10.6?49.3:50.8],.36);beam(canopy,M.white,[-1,15.5,38],[5,15.5,49.3],.3);
  // the painted band under the glass follows the S; inside the court the picture fills the wall down to the shops
  const SB=[[-38.9,38],...CURVE.slice(1),[5.02,39.02],[6.36,40.57],[7.7,41.45],[9.16,41.8],[10.9,41.6],[12.86,40.55],[14.4,42]];
  band(podium,M.soffit,SB,11.3,13.15,0,.75);frieze(podium,SB,11.3,13.15,.83,0);{const L=SB.slice(0,9);strip(podium,P.mural,L,5.9,11.3,{d:.06,u:runs(L).map(v=>v/WALL[0]),v:[0,(WALL[1]-4)/LANE[2]]});strip(podium,M.shade,SB.slice(8,11),5.9,11.3,{d:.06});}
  {const C=[[-48,38],[-30.4,38],...CURVE.slice(1,-1),[2.31,36.44]];if(far)strip(podium,M.night,C,.7,4.9,{d:-.9});const I=off(C,-.95);for(let i=0;i<C.length-1;i++){const y=i?D0+.055:D1,q=[C[i],C[i+1],I[i+1],I[i]].map(p=>[p[0],y,p[1]]);face(ground,M.granite,q,q.map(p=>[p[0],-p[2]]));}band(podium,M.grille,C,4.9,5.9,-.95,.1);strip(podium,M.sheet,[[-48,38],[-39.2,38]],5.9,13);strip(podium,M.sheet,[[-48,-6.2],[-48,13.9]],0,13);}
  if(far)strip(houses,M.marble,[[-32.73,49.28],B1],0,14.2);
  beam(podium,M.steel,[2.31,0,36.5],[2.31,13.2,36.5],.34);
  flat(podium,M.dim,[[59,-15.9],[-48,-15.9],[-48,12.9],[-45.4,13.9],[-45.4,36.9],[-30.4,36.9],...off(CURVE.slice(2,-1),-1.15),[3.4,36.9],[8,40],[13.8,40.5],[54.9,-4.6]],.035);
  // a shop front in dark red ribs turns the corner from Mody Road
  const RED=NOSE.slice(1,-1);strip(podium,M.jade,NOSE,9.6,11.3,{d:.1,v:[0,1]});strip(podium,M.wine,RED,0,9.6,{d:.3});band(podium,M.wineflat,RED,9.2,9.6,.1,.45);
  const RW=wall([12.86,40.55],[15.29,42.73]);RW.bar(podium,M.wineflat,-.2,RW.L-.35,3.9,9.9,.2,.62);

  // ---- ground: the sunk court in timber and stone, steps at both ends, the way through, the forecourt on Carnarvon Road
  const ST=[[15.29,42.73],[.27,59.06]];
  const COURT=[[-31.5,49.28],[-10.64,49.32],[-1.55,57.4],[12.1,42.2],[12.86,40.55],[9.16,41.8],[5.02,39.02],...CURVE.slice(1).reverse(),[-31.5,38]];
  flat(ground,M.timber,COURT,D0);flat(ground,M.granite,[[-31.5,49.28],[-48,49.28],[-48,38],[-31.5,38]],D1);
  flat(ground,M.granite,[...CURVE.slice(1),[5.02,39.02],[9.16,41.8],[12.86,40.55],[12.1,42.2],[9.4,45.2],[4,42],[-3,37.2],[-12.3,34.4],[-22,36.2],[-29.6,41]],D0+.055);
  const fore=[[-48,38],[-48,49.24],[-58.6,60.6],[-73.5,51],[-74.2,38.2]];flat(ground,M.paving,fore,p=>p[0]>-50?D1:p[0]>-60?1.1:.75);
  const ramp=(a,b,ya,yb,m,k)=>{for(let i=0;i<k;i++){const y0=ya+(yb-ya)*i/k,y1=ya+(yb-ya)*(i+1)/k,s=i/k,e=(i+1)/k,mix=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],p0=mix(a[0],b[0],s),p1=mix(a[1],b[1],s),q0=mix(a[0],b[0],e),q1=mix(a[1],b[1],e);
      face(ground,m,[[p0[0],y0,p0[1]],[p1[0],y0,p1[1]],[p1[0],y1,p1[1]],[p0[0],y1,p0[1]]]);face(ground,m,[[p0[0],y1,p0[1]],[p1[0],y1,p1[1]],[q1[0],y1,q1[1]],[q0[0],y1,q0[1]]]);}};
  const mid=[7.2,51.6],up=(p,d)=>[p[0]-.745*d,p[1]-.667*d]; // the steps climb away from Mody Road
  ramp([ST[1],mid],[up(ST[1],2.4),up(mid,2.4)],0,D0,M.timber,5);ramp([mid,ST[0]],[up(mid,2.4),up(ST[0],2.4)],0,D0,M.granite,5);
  ramp([[-31.5,38],[-31.5,49.28]].reverse(),[[-33.9,38],[-33.9,49.28]].reverse(),D0,D1,M.granite,6);
  // lift and escalator pavilion to the basements
  const KP=[[-58.8,54.34],[-64.07,49.17],[-65.4,48.1],[-68.53,51.24],[-62.04,57.6]].reverse();
  strip(ground,M.night,KP,.8,3.6,{closed:true});band(ground,M.slat,KP,3.6,3.95,-3,1,{closed:true});flat(ground,M.slat,off(KP,1,true),3.95);band(ground,M.granite,KP,.4,.95,-.2,.12,{closed:true});
  // pool deck
  const pool=(x0,x1,z0,z1)=>face(roof,M.water,[[x0,DECK+.05,z1],[x1,DECK+.05,z1],[x1,DECK+.05,z0],[x0,DECK+.05,z0]]);if(far)pool(-37,-12.6,18.2,27);pool(-44.6,-41.6,1,6);
  const SPA=[10.9,23.9,6.3,4.4,2.5];drum(roof,std("#4b342b",.9),SPA[0],SPA[1],SPA[2],DECK,DECK+.06,far?16:48);drum(roof,std("#8fb0b8",.7),SPA[0],SPA[1],SPA[3],DECK+.05,DECK+.1,far?16:48);drum(roof,M.water,SPA[0],SPA[1],SPA[4],DECK+.09,DECK+.16,far?12:32);
  {const L=[[-44,36.2],...CURVE.slice(1).map(p=>[p[0]*.97,p[1]-3]),[7,35],[26,13.6]];for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1];face(roof,M.green,[[a[0],DECK+.9,a[1]+1.4],[b[0],DECK+.9,b[1]+1.4],[b[0],DECK+.9,b[1]-.2],[a[0],DECK+.9,a[1]-.2]]);face(roof,M.green,[[b[0],DECK,b[1]-.2],[a[0],DECK,a[1]-.2],[a[0],DECK+.9,a[1]-.2],[b[0],DECK+.9,b[1]-.2]]);}}

  // trees of the court and the forecourt, seen in September 2022 and July 2020: x, foot, z, height, spread
  const BED=off(CURVE.slice(2,-1),3.25),TREES=[...[1,3,4,6].map((i,n)=>[BED[i][0],D0+.2,BED[i][1],[7.4,7.9,7.2,7.7][n],[5,5.6,4.8,5.4][n]]),[-60.5,1.1,45.6,7.4,5],[-56.4,1.2,47.2,7.8,5.4],[-52,1.4,47.4,7.2,4.8]];
  // Hanoi Road, April 2021: three small trees in yellow flower at the kerb and a dense one at the corner of the stone box
  const KERB=[[-43.6,.05,-20.3,5.4,5.6],[-51.2,.05,-20.4,5.8,6.4],[-58.6,.05,-20.2,5.6,6]],BIG=[-67.6,.05,-19.2,10.5,8];
  const kit={KERB,BIG,SPA,LEFT,frieze,T,TREES,rooms,PX,PIER,TIP,CW:roofs[0].plan,far,detail,hk,root,group,std,lit,face,block,strip,band,off,runs,wall,flat,beam,drum,M,P,clad,near,glass,tower,podium,houses,canopy,roof,ground,quarters,spot,ROWS,rowOf,hangs,GRILLES,FL,WH,G0,END,SIDE,S,prow,col,CURVE,SOUTH,NOSE,RED,RW,MW,TI,TE,HE,hx,DOOR,WB,WE_,AW,AS,ax,BW,BS,CP,CD,CM,SW_,WW,E3,W4,roofs,D0,D1,ST,mid,up,KP,DECK,HEX,CL,CT,studs,hang,paint,rnd,COURT,C1,C2,LOWT};
  if(!far)window.TheMasterpieceClose?.(kit);
  else{ // trees as the map sees them
    const g=window.HK_PROPS.grove({group:ground,seed:"the-masterpiece"},"map");for(const [x,y,z,h,s] of [...TREES,...KERB])g.tree(x,y,z,h,{kind:x<-50&&z>0?"camphor":"flame",spread:s,seed:Math.round(x+99),...(z<0?{tint:[1.5,1.15,.6]}:{})});g.tree(...BIG.slice(0,4),{kind:"camphor",spread:BIG[4],seed:7});g.plant("trees");
  }
  for(const {parent,material,p,uv} of sheets.values()){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=!material.transparent;m.receiveShadow=true;parent.add(m);
  }
  root.userData.detailViews={
    harbour:{target:[0,120,0],theta:.12,phi:1.5,distance:520,fieldOfView:30},
    crown:{target:[0,246,0],theta:.6,phi:1.25,span:52,frameWidth:96},
    refuge:{target:[-18,178,9],theta:-.35,phi:1.45,distance:62,fieldOfView:42},
    piazza:{target:[-22,6,44],theta:1.55,phi:1.54,distance:27,fieldOfView:64},
    mody:{target:[2,11,44],theta:.72,phi:1.58,distance:33,fieldOfView:66},
    carnarvon:{target:[-60,11,46],theta:-1.36,phi:1.56,distance:32,fieldOfView:78},
    hanoi:{target:[22,6,-17],theta:3.5,phi:1.52,distance:21,fieldOfView:62},
    west:{target:[-55,5.4,-17],theta:3.5,phi:1.53,distance:20,fieldOfView:60},
    night:{target:[-6,30,20],theta:.5,phi:1.42,distance:110,fieldOfView:50,exposure:.85,lightScale:[.16,.18,.24]},
    pool:{target:[-10,44,18],theta:-.35,phi:.95,distance:62,fieldOfView:46}
  };
  hk.finish();
  if(!far){root.userData.afterFinish?.();delete root.userData.afterFinish;}
  return root;
};
