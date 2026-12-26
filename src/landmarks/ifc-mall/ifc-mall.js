// 國際金融中心商場 · ifc mall and Hong Kong Station, Central.
//
// Metres; +X runs along Man Cheung Street towards City Hall, +Z away from the harbour towards
// Exchange Square, the origin is the middle of the site on the street. Plan and the 7.5 m
// clearance under the two bridges are OpenStreetMap's (relation 13849938 and its parts); heights
// above that are read off dated photographs. What is estimated is listed in
// studio/landmarks/ifc-mall.md. The two office towers and the hotel are landmarks of their own.
window.buildIfcMall=detail=>{
  const P=window.makeLandmarkParts("ifc-mall",detail),{T,hk,root,far,pi,mat,box,beam,tube,face,slab,edge}=P;
  const group=name=>{const g=new T.Group();g.name="ifc-mall_"+name;root.add(g);return g;};
  const west=group("station-block"),east=group("harbour-block"),bridges=group("bridges"),hallRoof=group("station-roof"),door=group("entrances"),signs=group("signs"),deck=group("roof-garden"),ground=group("ground");
  const two={side:T.DoubleSide};
  const m={
    stone:mat("#c4c2bc",.88,.02),white:mat("#dddeda",.5,.15),steel:mat("#c3c8c7",.4,.4),dark:mat("#3a3f3d",.8,.1),shop:mat("#6d6557",.7,0,two),slit:mat("#4a4d4c",.9,0),
    floor:mat("#e8e6de",.7,0),cream:mat("#cdbf9a",.8,0),seam:mat("#3d3a39",.6,.3),paving:mat("#a9a9a4",.9,0),road:mat("#5d5c5a",.95,0),kerb:mat("#b9b8b2",.9,0),line:mat("#dcdad0",.8,0),
    roof:mat("#5a5553",.6,.35,two),granite:mat("#858886",.9,0),tar:mat("#a3a199",.95,0),grass:mat("#647c45",1,0),soil:mat("#5d7347",1,0),lamp:mat("#fff2d2",.5,0,{emissive:"#ffe2a8",emissiveIntensity:.9})
  };
  const sky=(low,high,share,extra={},pane={})=>{const k=mat("#7fa39b",.2,.12,{...two,...extra});hk.sky(k,{low,high,share,vary:.12,pitch:2.1,floor:2.1,...pane});return k;};
  // Close up the clear glass is see-through; the distant model has only its colour.
  const see=o=>far?{}:{transparent:true,opacity:o,depthWrite:false};
  m.pale=sky("#8fb9b0","#cfe6df",.62,{color:"#a9cdc4"},{pitch:3.1,floor:1.35});
  m.clear=sky("#3f5754","#9ab4b0",far?.75:.3,see(.3));m.hall=sky("#1f2f31","#86a09f",far?.8:.55,see(.55));m.green=sky("#5c8a77","#b7dccb",far?.75:.5,see(.5));
  m.dim=sky("#2b3b3d","#6f8f95",.7,see(.72));m.rail=sky("#9cc2bd","#cfe4e0",.6,{transparent:true,opacity:.45,depthWrite:false});
  if(!far){
    // Rock-faced granite, 1.86 by .62 m in broken courses. The open joints are dark enough to count from across the road.
    hk.shader(m.stone,"ifc-mall-granite",`
      vec3 n=abs(inverseTransformDirection(normal,viewMatrix));vec2 p=n.y>.65?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
      vec2 q=p/vec2(1.86,.62);q.x+=mod(floor(q.y),2.)*.5;vec2 d=min(fract(q),1.-fract(q))*vec2(1.86,.62),w=max(fwidth(p),vec2(.0001));
      vec2 line=(1.-smoothstep(vec2(.006),w+.026,d))*(.045/(w+.045));
      float under=smoothstep(.62,.5,fract(q.y)*.62)*.05;
      outgoingLight*=.95+.1*hkNoise(floor(q))+.07*(hkNoise(floor(p*90.))-.5)*.05/(.05+w.y)-under-.62*max(line.x,line.y);`);hk.masonry(m.white,1.5,3,1);hk.masonry(m.paving,.9,.45,2);hk.masonry(m.granite,1.2,.6,2);hk.satin(m.steel,.25);hk.masonry(m.tar,1.2,1.2,2);hk.weathered(m.grass,.01,1.4);}

  // Curtain wall on a wall line: panes, uprights every `pitch`, rails at the heights given.
  function curtain(g,E,u0,u1,y0,y1,glass,{pitch=2.1,rails=[],t=0,bar=m.steel,w=.07,d=.14}={}){
    const L=u1-u0,c=(u0+u1)/2,n=Math.max(1,Math.round(L/pitch)),a=E.pt(u0,y0,t),b=E.pt(u1,y0,t),up=(p,y)=>[p[0],y,p[2]];
    face(g,glass,a,b,up(b,y1),up(a,y1));
    for(let i=0;i<=n;i+=far?3:1)E.panel(g,bar,u0+i*L/n,(y0+y1)/2,t+d/2,w,y1-y0,d);
    for(const y of rails)E.panel(g,bar,c,y,t+d/2,L,w,d);
  }
  // White horizontal blades in a frame, as on the bridges.
  function blades(g,E,u0,u1,y0,y1,t=0){
    E.panel(g,m.slit,(u0+u1)/2,(y0+y1)/2,t+.02,u1-u0,y1-y0,.06);
    const step=far?1.1:.36,n=Math.floor((y1-y0)/step);
    for(let i=0;i<n;i++)E.panel(g,m.white,(u0+u1)/2,y0+(i+.5)*(y1-y0)/n,t+.14,u1-u0,step*.62,.2);
    for(const u of [u0,(u0+u1)/2,u1])E.panel(g,m.white,u,(y0+y1)/2,t+.18,.14,y1-y0,.26);
  }
  function slits(g,E,u,y,cols,w=2.1){
    for(let i=0;i<cols;i++)for(let j=0;j<3;j++)E.panel(g,m.slit,u+(i-(cols-1)/2)*(w+.45),y+(j-1)*.95,.02,w,.55,.1);
  }
  const block=(g,k,x0,x1,z0,z1,y0,y1)=>box(g,k,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0);
  function balustrade(g,E,u0,u1,y,t=0){
    E.panel(g,m.rail,(u0+u1)/2,y+.55,t,u1-u0,1.1,.04);E.panel(g,m.steel,(u0+u1)/2,y+1.13,t,u1-u0,.07,.09);
    if(!far)for(let u=u0;u<=u1+.01;u+=(u1-u0)/Math.max(1,Math.round((u1-u0)/2)))E.panel(g,m.steel,u,y+.55,t,.06,1.1,.08);
  }
  // Tilted white shade frames on the bridge roofs.
  function shade(g,E,u,y,t,w=7){
    const a=[t+.6,y+3.1],b=[t-4.8,y-.4];
    for(const s of [-1,0,1])beam(g,m.white,E.pt(u+s*w/2,a[1],a[0]),E.pt(u+s*w/2,b[1],b[0]),.18);
    const n=far?5:15;
    for(let i=0;i<=n;i++){const k=i/n;beam(g,m.white,E.pt(u-w/2,a[1]-k*3.5,a[0]-k*5.4),E.pt(u+w/2,a[1]-k*3.5,a[0]-k*5.4),i%n?.1:.2,i%n?.16:.2);}
    for(const s of [-1,1]){beam(g,m.white,E.pt(u+s*w*.36,y-2.8,t-3.4),E.pt(u+s*w*.36,y+.4,t-3.4),.34);beam(g,m.white,E.pt(u+s*w*.36,y-2.4,t-3.4),E.pt(u+s*w*.36,y+1.9,t-1.2),.24);}
  }

  // ---- Station block, between Man Cheung Street and Harbour View Street ----
  const street=edge([92,38.5],[-38,38.5]),view=edge([-72,78],[128,78]),end=edge([138.1,78],[138.1,38.5]);
  // Heights of the hall roof across its depth: one long S from the street eave to the far eave.
  const wave=[[35.6,17.3],[38.6,17.5],[42,18],[46,19.2],[50,20.8],[54,22.2],[58,23],[62,23.3],[66,23],[70,22.2],[74,21],[78,19.8],[81.2,19.2]];
  for(let i=1;i<wave.length;i++){const [z,y]=wave[i-1],[w,v]=wave[i];face(hallRoof,m.roof,[-40,y,z],[94,y,z],[94,v,w],[-40,v,w]);
    for(let x=-40;x<=94.1;x+=far?13.4:2.23)beam(hallRoof,m.seam,[x,y+.08,z],[x,v+.08,w],.12,.2);}
  for(const [z,y] of [wave[0],wave.at(-1)])P.emit(hallRoof,m.steel,pipe(),27,y-.25,z,134,.5,.5);
  function pipe(){return pipe.g??=new T.CylinderGeometry(1,1,1,far?8:16).rotateZ(pi/2);}
  for(const x of [-39.9,93.9]){const s=new T.Shape(wave.map(([z,y])=>new T.Vector2(z,y)));s.lineTo(81.2,16);s.lineTo(35.6,16);const g=new T.ShapeGeometry(s);g.rotateY(-pi/2);P.emit(hallRoof,m.roof,g,x,0,0,1,1,1);}
  block(west,m.shop,-38,92,52,74,0,17.2);
  for(const y of [.12,5.9,11.5]){block(west,m.floor,-38,92,y<1?38.7:44,52,y-.2,y+.1);if(y>1){const E=edge([92,44],[-38,44]);balustrade(west,E,-65,65,y+.1);if(!far)for(let x=-34;x<92;x+=4)box(west,m.lamp,x,y-.24,47.5,1.6,.05,.35);}}
  if(!far)for(let x=-34;x<92;x+=8.67){tube(west,m.steel,x,8.6,41.4,.34,17.2,.34,16);for(const y of [3.2,8.9,14.3]){box(west,m.dim,x+4.3,y,51.9,6.9,3.6,.1);box(west,m.lamp,x+4.3,y+1.95,51.85,6.6,.16,.12);}}
  curtain(west,street,-65,65,.1,17.3,m.hall,{pitch:2.17,rails:far?[5.2,11.4,17]:[2.6,5.2,7.3,9.4,11.4,13.5,15.6,17]});
  // The glass awning over the station pavement.
  street.panel(west,m.rail,0,5.35,1.75,130,.06,3.4);
  for(let u=-65;u<=65;u+=far?8.67:4.33)beam(west,m.steel,street.pt(u,4.7,0),street.pt(u,5.5,3.5),.12,.26);
  // Stone ends of the block, with the slotted vents near the top.
  block(west,m.stone,122,138.1,38.5,54,0,26.5);slits(west,edge([138.1,54],[138.1,38.5]),0,22.9,3,2.4);slits(west,edge([138.1,38.5],[122,38.5]),0,22.9,3,2.4);
  block(west,m.white,92,122,38.6,77.4,0,20.4);block(west,m.stone,123,138,65.4,71.6,0,24.6);block(west,m.white,122,128.5,71.6,77.6,0,20.4);
  // The green glass stairwell between the two stone piers, its glass on bowed ribs.
  block(west,m.shop,122,127,54,65.4,0,22);
  {const E=edge([136.2,65.4],[136.2,54]);curtain(west,E,-5.7,5.7,0,23.4,m.green,{pitch:1.9,rails:[2.9,11.7,23.3]});
    for(const y of [5.8,8.7,11.6,14.5,17.4,20.3]){let a;for(let i=0;i<=(far?2:8);i++){const k=i/(far?2:8),q=E.pt(-5.7+11.4*k,y,-.2-1.1*Math.sin(k*pi));if(a)beam(west,m.white,a,q,.14);a=q;}}
    slab(west,m.green,[[122,54],[136.2,54],[136.2,65.4],[122,65.4]],23.4,.12);
    if(!far)for(const y of [7.2,12.6,18])block(west,m.floor,127,132,54,65.4,y-.25,y);}
  // West end: stone, a row of vents and three storeys of windows towards the bridge.
  block(west,m.stone,-72,-38,38.5,78,0,24.6);block(west,m.stone,-88.9,-72,38.5,48.5,0,24.6);
  {const E=edge([-38,38.5],[-54.5,38.5]);slits(west,E,0,21.6,5,2.3);for(const y of [9.4,13.4])curtain(west,E,-7,7,y-1.5,y+1.5,m.dim,{pitch:1.75,rails:[y-1.5,y,y+1.5],t:.12});}
  // Harbour View Street: pale fritted glass above, shops behind columns below, the ifc mall door.
  {const E=view,U=x=>x-28,DOOR=39;
    for(const [a,b] of [[-38,DOOR-4.2],[DOOR+4.2,122]]){
      curtain(west,E,U(a),U(b),6.9,19,m.pale,{pitch:3.1,t:0,rails:far?[6.95,12,17]:[6.95,8.3,9.65,11,12.35,13.7,15.05,16.4,17.75]});
      E.panel(west,m.shop,U((a+b)/2),3.6,-2.9,b-a,6.6,.2);
      if(!far){curtain(west,E,U(a),U(b),.5,5.6,m.clear,{pitch:3.1,t:-2.4,rails:[.55,5.55]});for(let x=a+2;x<b;x+=6.2)E.panel(west,m.lamp,U(x),5.2,-2.7,3.6,.14,.1);}
      E.panel(west,m.white,U((a+b)/2),6.55,-1.4,b-a,.6,2.8);
      for(let x=a+1.6;x<b;x+=12.4){const p=E.pt(U(x),0,-1.1);tube(west,m.steel,p[0],3.2,p[2],.62,6.3,.62,far?10:24);}
      E.panel(door,m.rail,U((a+b)/2),7.25,1.5,b-a,.06,3);
      P.emit(door,m.steel,pipe(),(a+b)/2,6.75,78.5,b-a,.24,.24);
      for(let x=a+1.5;x<b;x+=far?6.2:3.1)beam(door,m.steel,E.pt(U(x),6.8,.5),E.pt(U(x),7.55,3),.12,.24);
    }
    // The door bay: dark clear glass the full height, a higher awning on two posts, five steps up.
    const d=U(DOOR);E.panel(door,m.shop,d,9.4,-4.6,8.4,18.6,.2);
    curtain(door,E,d-4.2,d+4.2,5.2,19,m.dim,{pitch:2.1,t:-1.2,rails:[5.3,7.6,9.9,12.2,14.5,16.8]});
    curtain(door,E,d-4.2,d+4.2,1.5,5.2,m.clear,{pitch:1.05,t:-2.2,rails:[1.55,4.1]});
    for(const s of [-1,1]){E.panel(door,m.pale,d+s*4.2,10.3,-.6,.12,17.4,1.4);const p=E.pt(d+s*3.6,0,2.6);tube(door,m.steel,p[0],4.6,p[2],.17,7.6,.17,12);}
    E.panel(door,m.rail,d,8.35,2,10,.07,4);P.emit(door,m.steel,pipe(),DOOR,8.05,80.6,10,.24,.24);
    for(const s of [-2,-1,0,1,2])beam(door,m.steel,E.pt(d+s*2.1,7.9,.3),E.pt(d+s*2.1,8.85,4.2),.14,.3);
    block(ground,m.paving,-38,122,75,78.6,0,.5);
    for(let i=0;i<10;i++){const land=i>=6?2.2:0,z=84.4-i*.36-land;block(door,m.kerb,DOOR-10+Math.min(i,6)*.35,DOOR+10-Math.min(i,6)*.35,74.8,z,i*.15,(i+1)*.15);}
    if(!far)for(const s of [-1,1]){for(const [z,y] of [[84.2,.1],[82.2,.9],[79.6,.9],[78.4,1.5]])box(door,m.steel,DOOR+s*6.2,y+.5,z,.07,1,.07);beam(door,m.steel,[DOOR+s*6.2,1.1,84.2],[DOOR+s*6.2,1.9,82.2],.08);beam(door,m.steel,[DOOR+s*6.2,1.9,79.6],[DOOR+s*6.2,2.5,78.4],.08);}
    // Three covered links across the street to Exchange Square, on the mapped lines.
    for(const x of [-14.6,22.1,55.7]){block(bridges,m.white,x-2.2,x+2.2,78,92.5,6.9,7.5);block(bridges,m.white,x-2.4,x+2.4,78,92.5,10.6,10.85);for(const s of [-1,1])box(bridges,m.rail,x+s*2.1,8.6,85.2,.05,2.1,14.4);if(!far)for(let z=79;z<92;z+=3)for(const s of [-1,1])box(bridges,m.steel,x+s*2.1,9,z,.1,3.2,.1);}
  }

  // ---- The glass bridge at the City Hall end, over the junction with Man Yiu Street ----
  {const E=edge([135,38.5],[135,-18.8]),U=z=>9.85-z;
    slab(bridges,m.white,[[91.8,-18.8],[135,-18.8],[135,38.5],[105,38.5]],7.5,.8);slab(bridges,m.white,[[92.4,-18.8],[134.4,-18.8],[134.4,38.5],[105.6,38.5]],17.7,.7);
    slab(bridges,m.white,[[95,-18.8],[131.4,-18.8],[131.4,38.5],[108,38.5]],22.9,.7);
    curtain(bridges,E,U(27.5),U(-8.3),8.3,17.7,m.clear,{pitch:1.99,rails:[8.35,17.65],w:.05,d:.08});
    blades(bridges,E,U(38.4),U(27.7),8.3,17.7);blades(bridges,E,U(-8.5),U(-18.7),8.3,17.7);
    // The shop floor seen through it: a gallery half way up, columns, lit ceilings and a back wall.
    block(bridges,m.shop,112,113,-18.8,38.5,8.3,17.7);block(bridges,m.white,113,134,-18.6,38.3,17.3,17.6);block(bridges,m.floor,113,132.6,9.5,27.5,12.6,13.4);block(bridges,m.floor,113,132.6,-8.3,3.5,12.6,13.4);
    if(!far){for(const z of [24,14.5,5,-4.5])for(const x of [120,132])tube(bridges,m.steel,x,13,z,.32,9.4,.32,18);
      for(const y of [12.5,17.6])for(let z=-6;z<27;z+=3)if(y>13||z>10||z<3)box(bridges,m.lamp,124,y,z,14,.06,1.1);
      for(let z=-6;z<27;z+=4.1)box(bridges,m.cream,130,9.1,z,1.2,.1,2.6);}
    E.panel(bridges,m.white,U(9.85),18.1,.1,57.3,.9,.3);balustrade(bridges,E,U(38.4),U(-18.7),18.5,-.1);
    const S=edge([131.6,38.5],[131.6,-18.8]);curtain(bridges,S,U(27),U(-7),18.6,22.2,m.dim,{pitch:2.27,rails:[19.6,22.1]});block(bridges,m.dark,109,131,-18.6,38.3,18.4,22.9);
    blades(bridges,S,U(38.4),U(27),18.5,22.9);blades(bridges,S,U(-7),U(-18.7),18.5,22.9);S.panel(bridges,m.white,U(9.85),23.1,.1,57.3,.9,.3);
    balustrade(deck,S,U(38.4),U(-18.7),23.6,-.3);for(const z of [28.5,19.7,10.3,1.6,-7.5])shade(deck,S,U(z),26.4,-.6);
    const I=edge([91.8,-18.8],[105,38.5]);inner(I,58.8);
  }
  // The faces over Man Cheung Street: three floors of white and glass bays behind thin blades.
  function inner(E,L){
    E.panel(bridges,m.white,0,8,.05,L,1,.3);
    const bay=L/9;for(let i=0;i<9;i++)for(let j=0;j<3;j++){const u=(i-4)*bay,y=10.5+j*3.9,k=(i*5+j*3)%4;
      if(k===1||k===2&&j!==1)E.panel(bridges,m.white,u,y,-.05,bay-.1,3.7,.1);else curtain(bridges,E,u-bay/2,u+bay/2,y-1.85,y+1.85,k?m.dim:m.pale,{pitch:bay/2,t:-.05});}
    E.panel(bridges,m.shop,0,14,-1.6,L,11.8,.1);
    for(let y=9;y<20.2;y+=far?1.95:.65)E.panel(bridges,m.white,0,y,.42,L,.07,.12);
    for(let i=0;i<=9;i++)E.panel(bridges,m.steel,(i-4.5)*bay,14.4,.36,.12,12,.24);
    blades(bridges,E,-L/2,L/2,20.4,22.6);E.panel(bridges,m.white,0,22.9,0,L,.7,.5);balustrade(deck,E,-L/2,L/2,23.3,-.2);
    for(const u of [-.36,-.18,0,.18,.36])shade(deck,E,u*L,26.2,-.6,6.6);
  }
  // The bridge at the One IFC end.
  {const I=edge([-54.9,38.5],[-41,-19.1]),O=edge([-89,-19.1],[-89,38.5]);
    slab(bridges,m.white,[[-89,-19.1],[-41,-19.1],[-54.9,38.5],[-89,38.5]],7.5,.8);slab(bridges,m.dark,[[-88,-19],[-43.4,-19],[-57.2,38.4],[-88,38.4]],8.3,14.2);slab(bridges,m.white,[[-89,-19.1],[-41,-19.1],[-54.9,38.5],[-89,38.5]],22.5,.6);
    inner(edge([-54.9,38.5],[-41,-19.1]).pt(0,0,1)[0]>-47.95?I:edge([-41,-19.1],[-54.9,38.5]),59.2);
    curtain(bridges,O,-28.7,28.7,8.3,22.4,m.pale,{pitch:3.2,rails:[8.4,12.2,16.1,20,22.3]});balustrade(deck,O,-28.7,28.7,23.1,-.2);
  }

  // ---- Harbour block ----
  const inside=edge([-41,-19],[92,-19]);
  block(east,m.shop,-128,60,-68,-24,0,16.6);block(east,m.stone,-133.8,-41,-67.8,-19.2,0,16.5);block(east,m.stone,60,92,-36,-24,0,23.2);block(east,m.granite,-134,60,-69,-19,16.6,17);
  block(east,m.floor,-41,92,-24,-19,-.05,.12);
  curtain(east,inside,-66.5,66.5,.1,14,m.hall,{pitch:2.15,rails:far?[4.7,9.4,13.9]:[2.35,4.7,7,9.4,11.7,13.9]});blades(east,inside,-66.5,66.5,14,17);
  if(!far)for(let x=-37;x<92;x+=8.67){box(east,m.dim,x+4,3.3,-23.9,6.8,5,.1);box(east,m.lamp,x+4,6.1,-23.85,6.6,.16,.1);box(east,m.dim,x+4,10.4,-23.9,6.8,4,.1);}
  // Taxi stand canopy: aluminium louvres on a long pipe, held by struts leaning off the wall.
  {const y=z=>7.6+(z+19)*.12,A=-38,B=90;
    P.emit(east,m.steel,pipe(),(A+B)/2,y(-12.5)-.5,-12.5,B-A,.34,.34);
    for(let x=A;x<=B+.1;x+=far?12.8:6.4){beam(east,m.steel,[x,y(-19),-19],[x,y(-7.4),-7.4],.2,.42);beam(east,m.steel,[x,1.2,-18.6],[x,y(-12.5)-.5,-12.5],.22);beam(east,m.steel,[x+3.2,1.2,-18.6],[x,y(-12.5)-.5,-12.5],.14);}
    for(let z=-18.6;z<-7.3;z+=far?1.24:.31){if(far)box(east,m.white,(A+B)/2,y(z),z,B-A,.07,.6);else for(let x=A;x<B-.1;x+=6.4)box(east,m.white,x+3.2,y(z),z,6.1,.05,.17);}
  }
  // Harbour front: a glazed gallery below, the planted terrace on top of it, stone behind.
  const front=[[-135.4,-75],[-96.5,-78.1],[-17.4,-83.6],[37.1,-87.3],[59.5,-87.1]];
  for(let i=1;i<front.length;i++){const E=edge(front[i],front[i-1]),h=E.w/2;
    curtain(east,E,-h,h,.4,11.9,m.dim,{pitch:2.7,rails:far?[6.4,11.8]:[3.4,6.4,7.2,9.6,11.8],bar:m.white,w:.16,d:.3});E.panel(east,m.white,0,6.7,.2,E.w,.7,.5);E.panel(east,m.white,0,12.2,.1,E.w,.7,.6);balustrade(deck,E,-h,h,12.5,-.15);}
  slab(east,m.granite,[...front,[59.5,-66],[-135,-66]],12,.5);slab(east,m.dark,[...front.map(([x,z])=>[x,z+2.6]),[59.5,-66],[-135,-66]],.1,11.8);
  {const E=edge([59.5,-68.1],[-134,-68.1]);for(let u=-96;u<96;u+=16){const x=-37.25-u;if(x<-60)continue;curtain(deck,E,u-3,u+3,12.6,15.2,m.dim,{pitch:1.5,rails:[15.1]});E.panel(deck,m.white,u,15.5,1.1,8,.16,2.4);}}
  // The rooflights: glass boxes in a pale frame, their roofs climbing towards the harbour.
  for(const [x,w,h] of [[34,14,7.4],[14.6,8.4,5.6],[-5,9.4,5.8]]){
    const z0=-73.5,z1=-46,b=13.2,t=b+h,back=17.6,s=w/2,q=.55;
    for(const e of [-1,1]){face(deck,m.green,[x+e*(s-.3),b,z0+.6],[x+e*(s-.3),17,z1],[x+e*(s-.3),back,z1],[x+e*(s-.3),t,z0+.6]);
      beam(deck,m.white,[x+e*s,b,z0],[x+e*s,t,z0],q);beam(deck,m.white,[x+e*s,t,z0],[x+e*s,back,z1],q,q*.8);
      for(let k=0;k<=(far?3:9);k++){const f=k/(far?3:9),z=z0+f*(z1-z0),top=t+f*(back-t);beam(deck,m.white,[x+e*s,b+f*3.8,z],[x+e*s,top,z],.12);}}
    beam(deck,m.white,[x-s,t,z0],[x+s,t,z0],q);beam(deck,m.white,[x-s,b,z0],[x+s,b,z0],q);
    face(deck,m.green,[x-s,b,z0+.6],[x+s,b,z0+.6],[x+s,t,z0+.6],[x-s,t,z0+.6]);face(deck,m.white,[x-s,t+.1,z0],[x+s,t+.1,z0],[x+s,back+.1,z1],[x-s,back+.1,z1]);
    const n=Math.round(w/1.05);for(let i=1;i<n;i++)beam(deck,m.dark,[x-s+i*w/n,b,z0+.5],[x-s+i*w/n,t,z0+.5],.08,.2);
    if(!far)for(let i=0;i<=26;i++){const f=i/26;beam(deck,m.white,[x-s-1.1,t+f*(back-t)+.05,z0+f*(z1-z0)],[x+s+1.1,t+f*(back-t)+.05,z0+f*(z1-z0)],.06,.3);}
    block(deck,m.stone,x-s-6,x-s-.4,-72,-66,12.5,17.3);
  }
  // Stone corner beside Two IFC, with the station roundel, a strip window and the ifc ribbon.
  block(east,m.stone,92,139.6,-44.2,-18.8,7.5,23.6);block(east,m.dark,93,138.4,-41,-19,0,7.5);{const E=edge([139.4,-43.6],[93,-43.6]);curtain(east,E,-23.2,23.2,0,6.4,m.dim,{pitch:3.1,rails:[3.2,6.3],bar:m.white,w:.2,d:.3});E.panel(east,m.white,0,6.9,.3,46.4,1.1,1.6);balustrade(deck,E,-23.2,23.2,7.4,.9);}
  const corner=edge([139.6,-44.3],[118,-44.3]);curtain(east,corner,-5.4,3.2,16.2,19,m.dim,{pitch:1.45,t:.1,rails:[16.2,19]});blades(east,edge([139.6,-18.9],[139.6,-29.5]),-5,5,8.3,17.7,.05);
  for(const x of [96,108,121,136])for(const z of [-41.5,-22])tube(east,m.stone,x,3.7,z,.7,7.5,.7,far?8:20);

  // Signs the building carries for good. Shop signs and posters change and are left out.
  const paint=(w,h,W,H,draw)=>{const g=new T.PlaneGeometry(w,h),t=hk.canvas(W,H,draw);t.wrapS=T.ClampToEdgeWrapping;return [g,new T.MeshStandardMaterial({map:t,transparent:true,roughness:.5,side:T.DoubleSide,alphaTest:.05})];};
  const place=([g,k],E,u,y,t)=>{const a=new T.Mesh(g,k),p=E.pt(u,y,t);a.position.set(...p);a.rotation.y=E.r;signs.add(a);};
  const roundel=d=>paint(d,d,256,256,(c,w)=>{c.fillStyle="#a8243b";c.beginPath();c.arc(w/2,w/2,w/2-2,0,7);c.fill();c.strokeStyle="#f2efe9";c.lineWidth=17;c.beginPath();c.moveTo(128,48);c.lineTo(128,208);c.stroke();
    for(const s of [-1,1]){c.beginPath();c.arc(128,128+s*76,46,s<0?0:pi,s<0?pi:0);c.stroke();}});
  const ribbon=(w,word)=>paint(w,w*.3,1024,307,(c,W,H)=>{
    const wave=(y,a,col,k)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<=40;i++){const t=i/40;c.lineTo(20+t*400,y+a*Math.sin(t*5.6+k)-10*Math.sin(t*pi));}for(let i=40;i>=0;i--){const t=i/40;c.lineTo(20+t*400,y+a*Math.sin(t*5.6+k)+(24*Math.sin(t*pi)+3));}c.fill();};
    wave(120,34,"#7a5aa6",.4);wave(140,38,"#c8463c",2.6);wave(158,34,"#e2b13c",4.3);
    c.fillStyle="#e9ebe8";c.textBaseline="alphabetic";c.font="250px 'Helvetica Neue',Arial,sans-serif";c.fillText("ifc",430,230);if(word){c.font="120px 'Helvetica Neue',Arial,sans-serif";c.fillText("mall",760,230);}});
  const disc=(E,u,y,d)=>{const p=E.pt(u,y,.25);tubeOn(p,E.r,d);place(roundel(d),E,u,y,.52);};
  const lid=new T.CylinderGeometry(.5,.5,.5,far?16:40).rotateX(pi/2),red=mat("#8d1f33",.6,.05),tubeOn=(p,r,d)=>P.emit(signs,red,lid,...p,d,d,1,r);
  disc(edge([138.1,54],[138.1,38.5]),-.4,15.6,5);disc(edge([-38,38.5],[-54.5,38.5]),-3,17.6,3.6);
  disc(corner,-8,19.3,3.4);place(ribbon(15),corner,10.6,16.6,.45);
  place(ribbon(8.2,true),view,11,11.6,-.9);place(ribbon(10,true),inside,-12,9.4,.4);

  // ---- Ground: Man Cheung Street between the two blocks, its taxi stand and palms ----
  block(ground,m.road,-92,139,-19,38.5,-.12,.02);block(ground,m.paving,-41,92,-19,-8.2,-.1,.14);block(ground,m.paving,-41,92,34,38.6,-.1,.14);block(ground,m.kerb,-34,86,3.6,6.4,-.1,.3);block(ground,m.paving,-41,92,19.6,23.4,-.1,.16);
  block(ground,m.paving,-134,139.6,-90,-19,-.14,-.02);block(ground,m.paving,-72,138.1,38.5,84.6,-.14,-.02);
  if(!far)for(let x=-34;x<88;x+=6)for(const z of [-3,1,10,14.6,27.6])block(ground,m.line,x,x+2.6,z-.06,z+.06,.02,.07);
  const G=window.HK_PROPS.grove({group:ground,seed:"ifc-mall"},detail),D=window.HK_PROPS.grove({group:deck,seed:"ifc-mall-roof"},detail);
  for(let i=0;i<9;i++)G.palm(-24+i*12.6,.16,21.5,6.6+(i%3)*.5,{kind:"royal",reach:2.6,seed:i+1});
  G.plant("ifc-mall_palms");
  // The terrace trees stand in the gaps between the rooflights.
  for(const [x,z,h,g] of [[24.2,-63,5.2,17.1],[23,-76.5,3.2],[41,-76,4],[46,-61,5,17.1],[4.6,-62,5,17.1],[8.6,-76.5,3.1],[-13,-62,5,17.1],[-13,-76,3.2],[-27,-73,4.6],[-44,-72,4.4],[-62,-71,4.6],[-80,-70,4.4]])D.tree(x,g??12.6,z,h,{kind:"camphor",seed:x+90});
  for(const [x,z,h] of [[-20,-56,7],[-17,-40,6.4],[-42,-55,7.4],[-32,-50,6],[-41,-34,6.8],[-66,-54,7.2],[-55,-33,6.4],[-68,-32,7],[-92,-52,7.4],[-82,-38,6.6],[8,-38.5,6],[30,-38.5,6.6],[49,-38.5,6.2]])D.tree(x,17.4,z,h,{kind:"camphor",seed:x*3+z});
  for(const [a,b,z] of [[-46,-28,-46.6],[-46,-28,-41.4],[-72,-50,-46.6],[-72,-50,-41.4],[-1,56,-34.8]])D.shrubs([[a,17.4,z],[b,17.4,z]],{height:1,seed:a+z});
  D.shrubs([[-60,12.6,-79.4],[-17,12.6,-82.2],[36,12.6,-85.7],[58,12.6,-85.6]],{height:.8,seed:4});
  D.plant("ifc-mall_terrace");
  // The roof garden: photographed from inside it (2017, 2018) as lawns, hedges and grown trees on
  // grey granite. That it is there is certain; where each bed lies is an estimate.
  for(const [a,b,c,d] of [[-24,-13,-62,-34],[-46,-28,-60,-46],[-46,-28,-42,-28],[-72,-50,-60,-46],[-72,-50,-42,-28],[-98,-77,-58,-32],[-1,56,-43,-34]]){
    block(deck,m.stone,a-.3,b+.3,c-.3,d+.3,17,17.35);block(deck,m.grass,a,b,c,d,17.3,17.45);}
  // Flat roofs behind parapets elsewhere; no photograph shows what stands on them.
  for(const [a,b,c,d,y] of [[92.6,139,-43.6,-19.4,23.6],[60.6,91.6,-35.4,-24.4,23.2],[-71.4,-38.6,39.1,77.4,24.6],[92.6,121.4,39.2,76.8,20.4],[122.6,137.5,39.1,53.4,26.5],[110,130.8,-18,37.8,23.6],[-88,-58,-18,37.8,23.1]])block(deck,m.tar,a,b,c,d,y,y+.06);
  if(!far)for(let i=0;i<7;i++){const cab=window.HK_PROPS.taxi({livery:"red",seed:i+4},detail);cab.position.set(-33+i*6.1,.02,-6.4);ground.add(cab);}

  if(!far){
    const aged=window.HK_PROPS.weather({hk,seed:"ifc-mall"}),rooms=window.HK_PROPS.rooms({hk,seed:"ifc-mall"}),finish=hk.finish;
    // Granite and concrete hold the dirt that rain leaves; painted metal shows only the runs below its edges.
    aged(m.granite,"stone",{runs:.2,broad:.055,top:.12});aged(m.tar,"concrete",{runs:0,broad:.07,patch:.05,top:.16});aged(m.paving,"stone",{runs:0,broad:.05,top:.1});
    aged(m.roof,"paint",{runs:.25,broad:.12,top:.35,stain:[.6,.57,.53]});aged(m.floor,"shade");aged(m.kerb,"concrete",{broad:.08,top:.15});
    rooms(m.shop,"shop",{lit:.8,cell:[4.3,4.4],shelves:.5,fill:1,power:.42,mirror:.08});
    aged(m.stone,"stone",{runs:.6,broad:.04,foot:.35,top:.3});aged(m.white,"paint",{runs:.28,broad:.06,top:.28,stain:[.6,.59,.55]});aged(m.road,"concrete",{runs:0,broad:.1,patch:.1,grain:.12,top:.08});
    hk.finish=()=>{rooms.finish(root);finish();aged.finish(root);};
  }
  root.userData.lodPath=[[-120,-45],[-60,-45],[0,-45],[60,20],[125,10],[60,58],[0,58],[-60,58]];
  return P.done({orbit:{target:[0,6,0],theta:.75,phi:1.05,distance:330,fieldOfView:44},
    junction:{target:[133,14,10],theta:pi/2,phi:1.5,distance:72,fieldOfView:52},
    door:{target:[39,8,78],theta:0,phi:1.53,distance:30,fieldOfView:56},
    street:{target:[-40,11,10],theta:1.45,phi:1.52,distance:70,fieldOfView:60},
    terrace:{target:[12,15,-72],theta:2.75,phi:1.38,distance:80,fieldOfView:44}});
};
