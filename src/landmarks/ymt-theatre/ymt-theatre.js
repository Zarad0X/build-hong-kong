// 油麻地戲院及紅磚屋 · Yau Ma Tei Theatre (1930), its Phase 2 (2026) and the Red Brick House (1895).
// Local metres, heading 169.47°: +Z looks to Waterloo Road, +X to Reclamation Street, -X across Shanghai Street,
// -Z to Shek Lung Street. y = 0 is the footway; the whole model stands LIFT above the map so that kerbs show.
// Theatre and Phase 2 after the drawings in the 2019 Heritage Impact Assessment and LegCo paper PWSC(2022-23)14.
window.buildYmtTheatre=detail=>{
  const kit=window.makeLandmarkParts("ymt-theatre",detail);
  const {T,far,hk,pi,mat,metal,emit,box,tube,beam,face,slab,edge,body,base,roof,ground,done}=kit;
  const LIFT=.12;
  for(const g of[body,base,roof,ground])g.position.y=LIFT;

  const m={
    cream:mat(0xddd0ba,.9,0),trim:mat(0xe1d5c0,.88,0),plinth:mat(0x6a6a68,.9,0),louvre:mat(0x1c1f22,.7,.1),
    black:mat(0x232425,.62,.15),roofing:mat(0x46474a,.95,0),flat:mat(0x8a877e,.95,0),white:mat(0xe3e3df,.55,.05),
    steel:metal(0xa3a39f,.4),grey:mat(0x84867f,.6,.25),door:mat(0xd3c9b4,.75,.02),greyDoor:mat(0x8b9092,.6,.25),
    lobby:mat(0xb79c74,.9,0),lamp:mat(0xffe3b0,.4,0,{emissive:0xffcf88,emissiveIntensity:.35}),
    pane:mat(0x1d2529,.25,.1),cage:mat(0x8f989c,.35,.12),bronze:metal(0xa88e4e,.32),
    stepStone:mat(0x9b9c98,.85,0),portalFrame:mat(0x2a333b,.45,.20),p2Base:mat(0xb0b4b8,.78,.05),
    northDoor:mat(0x2d3b47,.55,.12),
    brick:mat(0xb86e4f,.93,0),brickDark:mat(0x9b5a40,.93,0),granite:mat(0x9c988f,.90,0),tile:mat(0x683c32,.84,.02),tileRoll:mat(0x724338,.80,.02),
    pipe:metal(0x85867f,.2),wood:mat(0x25292a,.8,0),sash:mat(0xddd9cd,.75,0),dark:mat(0x15181a,.95,0),deck:mat(0x7c4a3b,.9,0),
    screen:mat(0xb2bcc6,.48,.28),panel:mat(0xaab2b8,.62,.22),veil:mat(0x1b1e21,.50,.30),stone:mat(0x444443,.7,.1),
    green:mat(0x64763f,.95,0),pv:mat(0x1c2a3d,.3,.2),balustrade:mat(0xa9c0c0,.15,.05,{transparent:true,opacity:.28,depthWrite:false}),
    grey1:mat(0x8a8985,.95,0),red1:mat(0x8d5546,.95,0),kerb:mat(0x9a968e,.95,0),
  };

  // ---- Boxes given by their limits, and walls with openings.
  const B=(g,mt,x0,x1,y0,y1,z0,z1)=>box(g,mt,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0));
  // A wall along frame e from u0 to u1, its face at t = 0 and `thick` deep, with openings [u0,u1,y0,y1].
  function pierced(g,mt,e,u0,u1,y0,y1,thick,holes=[],t=0){
    const cuts=[...new Set([u0,u1,...holes.flatMap(h=>[h[0],h[1]])])].filter(u=>u>=u0&&u<=u1).sort((a,b)=>a-b);
    for(let i=0;i+1<cuts.length;i++){
      const a=cuts[i],b=cuts[i+1],here=holes.filter(h=>h[0]<b-1e-6&&h[1]>a+1e-6).sort((p,q)=>p[2]-q[2]);
      let y=y0;
      for(const h of[...here,[0,0,y1,y1]]){if(h[2]>y+1e-4)e.panel(g,mt,(a+b)/2,(y+h[2])/2,t-thick/2,b-a,h[2]-y,thick);y=Math.max(y,h[3]);}
    }
  }
  const P=(e,g,mt,u0,u1,y0,y1,t0,t1)=>e.panel(g,mt,(u0+u1)/2,(y0+y1)/2,(t0+t1)/2,u1-u0,y1-y0,t1-t0);

  // ======== 1. Theatre ========
  const C=21.45,XW=30.47,XE=12.43,ZN=23.40,ZF=17.20,ZB=-17.95,ZS=-21.40;
  // Main pitched auditorium ridge raised per 34.jpg, 02.jpg & 33.jpg so full cream gable projects above front Dutch parapet.
  const PAR=5.45,FL=.70,RIDGE=13.15,EAVE=7.10;
  const D={C,XW,XE,ZN,ZF,ZB,ZS,PAR,FL,RIDGE,EAVE,LIFT,PIL:[16.75,12.42,8.10,3.80,-.47,-4.77,-9.02,-13.3,-17.55]};
  const tF=edge([XE,ZN],[XW,ZN]),tW=edge([XW,ZN],[XW,ZS]),tE=edge([XE,ZS],[XE,ZN]),tS=edge([XW,ZS],[XE,ZS]);
  const midZ=(ZN+ZS)/2,uW=z=>midZ-z,uE=z=>z-midZ;           // z to the coordinate along each long side

  // Front block: a doorway 6 m wide, jointed walls, parapet with a sunk panel, corner cornices.
  const PH=3.02,PT=3.78;
  pierced(body,m.cream,tF,-9.02,9.02,0,4.70,.55,[[-PH,PH,0,PT]]);
  for(const s of[-1,1])B(body,m.cream,C+s*6.36,C+s*9.02,4.70,PAR,ZN-.32,ZN);
  B(body,m.cream,C-9.02,C+9.02,4.55,4.70,ZF,ZN-.3);B(roof,m.flat,XE+.3,XW-.3,4.70,4.74,ZF,ZN-.3);
  const doorsW=[[uW(20.75),uW(18.85),.02,2.62],[uW(21.95),uW(21.35),2.55,3.02]];
  pierced(body,m.cream,tW,-22.4+.55,uW(ZF),0,PAR,.5,doorsW);pierced(body,m.cream,tE,uE(ZF),22.4-.55,0,PAR,.5);
  for(const[e,u0,u1]of[[tW,-22.4,uW(ZF)],[tE,uE(ZF),22.4]]){
    P(e,body,m.plinth,u0,e===tW?uW(20.75)-.02:u1,0,.62,-.05,.05);if(e===tW)P(e,body,m.plinth,uW(18.85)+.02,u1,0,.62,-.05,.05);
    // Heavy slab at the street corner, a lower one behind it, coping.
    const q=(z0,z1)=>e===tW?[uW(z1),uW(z0)]:[uE(z0),uE(z1)];
    P(e,body,m.trim,...q(20.35,23.40),4.14,4.46,0,.34);P(e,body,m.trim,...q(20.45,23.40),4.02,4.14,0,.22);
    P(e,body,m.trim,...q(17.2,20.1),3.94,4.24,0,.26);P(e,body,m.trim,...q(17.2,23.4),PAR-.12,PAR,-.35,.05);
  }
  for(const s of[-1,1]){
    B(body,m.trim,C+s*7.75,C+s*9.36,4.14,4.46,ZN,ZN+.34);B(body,m.trim,C+s*7.85,C+s*9.24,4.02,4.14,ZN,ZN+.22);
    B(body,m.trim,C+s*6.36,C+s*9.07,PAR-.12,PAR,ZN-.35,ZN+.05);
  }
  // Pediment: the carved one close up, its outline on the map.
  if(far){
    const out=[[-3.985,4.7],[-3.985,8.96],[0,9.3],[3.985,8.96],[3.985,4.7]].map(([u,y])=>[C+u,y,ZN]);
    face(body,m.cream,out[0],out[4],out[3],out[1]);face(body,m.cream,out[1],out[3],out[2]);
    B(body,m.cream,C-3.98,C+3.98,4.7,8.9,ZN-.44,ZN-.02);
    for(const s of[-1,1]){const c=[[3.98,7.2],[4.6,6.55],[5.2,6.1],[6.36,5.85]];for(let i=0;i<3;i++)face(body,m.cream,[C+s*c[i][0],4.7,ZN-.06],[C+s*c[i+1][0],4.7,ZN-.06],[C+s*c[i+1][0],c[i+1][1],ZN-.06],[C+s*c[i][0],c[i][1],ZN-.06]);}
    B(body,m.trim,C-4.1,C+4.1,8.3,8.6,ZN,ZN+.1);
    const n=8;for(let i=0;i<n;i++){const a=pi*i/n,b=pi*(i+1)/n;face(body,m.louvre,[C,4.7,ZN+.02],[C+2.2*Math.cos(a),4.7+2.2*Math.sin(a),ZN+.02],[C+2.2*Math.cos(b),4.7+2.2*Math.sin(b),ZN+.02]);}
  }
  if(far)B(body,m.pane,C-PH,C+PH,FL,PT,ZN-1.04,ZN-.94);
  // Steps, landing, ramp walls on both sides (light-grey stone treads, dark grey retaining walls).
  const Z1=ZN+1.45;
  B(base,m.plinth,C-9.0,C+9.0,0,FL-.02,ZF,ZN-.02);
  B(base,m.stepStone,C-3.35,C+3.35,0,FL,ZN-.6,ZN+.36);
  for(let i=1;i<5;i++)B(base,m.stepStone,C-3.35,C+3.35,0,FL-.14*i,ZN+.36+.33*(i-1),ZN+.36+.33*i);
  for(const s of[-1,1]){
    B(base,m.plinth,C+s*3.35,C+s*3.55,0,FL+.08,ZN,ZN+1.68);
    B(base,m.plinth,C+s*3.55,C+s*9.02,0,FL+.08,Z1,Z1+.18);
    const a=[C+s*3.55,FL],b=[C+s*8.9,.04];
    face(base,m.stepStone,[a[0],a[1],ZN],[a[0],a[1],Z1],[b[0],b[1],Z1],[b[0],b[1],ZN]);
  }
  // Slender white painted steel canopy frame (far gets plain glass; close gets etched Cantonese opera lyrics glass in front.js).
  const CY=4.62,CZ=ZN+2.05;
  B(base,m.white,C-7,C+7,CY-.055,CY+.055,CZ-.045,CZ+.045);B(base,m.white,C-7,C+7,CY-.01,CY+.11,ZN+.02,ZN+.10);
  if(far)B(base,m.balustrade,C-7.1,C+7.1,CY+.15,CY+.17,ZN+.1,CZ+.16);

  // Hall: walls between nine smooth projecting pilasters; deeply recessed square doorway alcoves on Reclamation Street (01.jpg).
  // [middle z, width, foot, head, kind]
  D.doorsW=[[13.3,1.15,.02,2.55,"exit"],[5.95,1.75,.02,2.55,"pair"],[-6.85,1.75,.02,2.55,"pair"],[-11.25,2.35,.02,3.62,"load"]];
  D.doorsE=[[-6.3,2.1,.02,2.7,"link"],[8.6,1.7,.02,2.45,"pair"]];
  const IN=.34,HY=5.62;
  D.IN=IN;
  pierced(body,m.cream,tW,uW(ZF),uW(ZB),0,HY,.72,D.doorsW.map(([z,w,a,b])=>[uW(z)-w/2,uW(z)+w/2,a,b]),-IN);
  pierced(body,m.cream,tE,uE(ZB),uE(ZF),0,HY,.72,D.doorsE.map(([z,w,a,b])=>[uE(z)-w/2,uE(z)+w/2,a,b]),-IN);
  for(const[e,u,list]of[[tW,uW,D.doorsW],[tE,uE,D.doorsE]]){
    for(const z of D.PIL){P(e,body,m.cream,u(z)-.44,u(z)+.44,0,HY,-IN,0);P(e,body,m.plinth,u(z)-.46,u(z)+.46,0,.60,-IN,.03);}
    // Dark plinth between the doors.
    const cut=[Math.min(u(ZF),u(ZB)),...list.map(d=>[u(d[0])-d[1]/2-.02,u(d[0])+d[1]/2+.02]).sort((a,b)=>a[0]-b[0]).flat(),Math.max(u(ZF),u(ZB))];
    for(let i=0;i<cut.length;i+=2)P(e,body,m.plinth,cut[i],cut[i+1],0,.60,-IN-.05,-IN+.05);
    const[a,b]=[Math.min(u(ZF),u(ZB)),Math.max(u(ZF),u(ZB))],n=e===tW?[a,b+.35]:[a-.35,b];
    // Cornice in three steps, wall and louvre strip under the eaves.
    P(e,body,m.trim,n[0]+.1,n[1]-.1,5.40,5.62,-.45,.08);P(e,body,m.trim,n[0]+.05,n[1]-.05,5.62,5.86,-.45,.20);P(e,body,m.trim,...n,5.86,6.12,-.45,.36);
    P(e,body,m.cream,a,b,6.12,EAVE,-.62,-.24);P(e,body,m.white,a+.4,b-.4,6.55,6.88,-.24,-.12);
    P(e,roof,m.black,a+.3,b-.3,6.88,EAVE+.04,-.24,.04);
    for(const d of list){
      const c=u(d[0]),dt=-.92; // authentic ~0.92 m recessed doorway alcove behind pilaster face (0.58 m behind bay wall per 01.jpg!)
      P(e,base,d[4]==="load"||d[4]==="pair"||d[4]==="exit"?m.door:m.greyDoor,c-d[1]/2,c+d[1]/2,d[2],d[3],dt-.07,dt);
    }
  }
  P(tW,base,m.door,uW(20.75),uW(18.85),.02,2.62,-.4,-.3);
  // Two gable walls that stand above the roof, with thick projecting coping & front parallel moulding.
  const slope=(RIDGE-.32-EAVE)/8.9,ry=x=>RIDGE-.32-slope*Math.abs(x-C);
  for(const[z0,z1,isFront]of[[ZF-.42,ZF,true],[ZB,ZB+.42,false]]){
    slab(body,m.cream,[[XE+.12,z0],[XW-.12,z0],[XW-.12,z1],[XE+.12,z1]],4.6,EAVE-4.6);
    const y=[[C-8.9,EAVE],[C+8.9,EAVE],[C+8.9,EAVE+.13],[C+8.62,EAVE+.35],[C+.18,RIDGE-.05],[C,RIDGE],[C-.18,RIDGE-.05],[C-8.62,EAVE+.35],[C-8.9,EAVE+.13]];
    for(const z of[z0,z1]){for(let i=1;i+1<y.length;i++)face(body,m.cream,[...y[0],z],[...y[i],z],[...y[i+1],z]);}
    for(let i=2;i+1<y.length;i++)face(body,m.trim,[...y[i],z0],[...y[i+1],z0],[...y[i+1],z1],[...y[i],z1]);
    for(const i of[[1,2],[8,0]])face(body,m.trim,[...y[i[0]],z0],[...y[i[1]],z0],[...y[i[1]],z1],[...y[i[0]],z1]);
    // Thick projecting raking coping along both gable slopes, plus projecting parallel moulding on the front gable.
    const zc=isFront?z1-.18:z0+.18,cd=isFront?.68:.56;
    for(const s of[-1,1]){
      beam(body,m.trim,[C,RIDGE+.10,zc],[C+s*8.68,EAVE+.41,zc],.24,cd);
      B(body,m.trim,C+s*8.52,C+s*9.04,EAVE+.07,EAVE+.41,zc-cd/2,zc+cd/2);
      if(isFront){
        beam(body,m.trim,[C,RIDGE-.42,z1+.06],[C+s*8.55,EAVE-.11,z1+.06],.13,.13);
        B(body,m.trim,C+s*8.40,C+s*8.96,EAVE-.23,EAVE-.07,z1,z1+.13);
      }
    }
    B(body,m.trim,C-.30,C+.30,RIDGE-.04,RIDGE+.22,zc-cd/2,zc+cd/2);
  }
  for(const s of[-1,1]){
    const xe=C+s*9.0,q=[[C,ry(C),ZF-.42],[C,ry(C),ZB+.42],[xe,ry(xe),ZB+.42],[xe,ry(xe),ZF-.42]];
    face(roof,m.roofing,...(s>0?[q[3],q[2],q[1],q[0]]:q));
    face(roof,m.black,...q.map(p=>[p[0],p[1]-.12,p[2]]));
    B(roof,m.black,xe-.02,xe+.02,ry(xe)-.14,ry(xe)+.01,ZB+.42,ZF-.42);
  }
  B(roof,m.roofing,C-.16,C+.16,ry(C)-.08,ry(C)+.06,ZB+.42,ZF-.42);
  D.ry=ry;D.VENTS=[14.6,10.5,6.4,2.3,-1.8,-5.9,-10.0,-14.1];
  if(far)for(const z of D.VENTS){tube(roof,m.black,C,ry(C)+.32,z,.60,.62,.60,8);tube(roof,m.black,C,ry(C)+.78,z,.88,.44,.06,8);}

  // Back of house (06.jpg): projecting flat-roof SW stair/plant annex, near-square recessed south louver,
  // deeply recessed SW corner steel door, concave shoulder walls & narrower steeper south triangular glass gable!
  const BT=5.48,holeS=[uS(29.15),uS(27.50),.74,2.34];
  function uS(x){return (XW+XE)/2-x;}
  pierced(body,m.cream,tS,-9.02,9.02,0,BT,.42,[holeS]);
  // West return wall pierced cleanly for the recessed SW corner metal door (z = -21.02..-20.05, 06.jpg).
  pierced(body,m.cream,tW,uW(ZB),uW(ZS),0,BT,.42,[[uW(-20.05),uW(-21.02),.02,2.18]],0);
  B(body,m.cream,XE,XE+.42,0,BT,ZS+.4,ZB);
  // Projecting SW corner stair/plant annex stepping up cleanly beside the last Reclamation St pilaster (06.jpg).
  B(body,m.cream,27.55,XW+.16,0,6.22,-20.05,ZB);
  B(body,m.trim,27.50,XW+.22,6.12,6.28,-20.12,ZB+.04);
  B(body,m.trim,XW-.38,XW+.12,2.74,2.92,ZS-.02,-19.95);
  B(roof,m.flat,XE+.3,XW-.3,5.02,5.06,ZS+.3,ZB);
  P(tS,body,m.trim,-9.06,9.06,4.90,5.08,0,.13);P(tS,body,m.trim,-9.1,9.1,5.08,5.24,0,.20);
  P(tS,body,m.plinth,-9.06,9.06,0,.60,-.05,.05);
  B(body,m.plinth,XW-.05,XW+.05,0,.60,ZS,-21.04);B(body,m.plinth,XW-.05,XW+.20,0,.60,-20.03,ZB);
  // Narrower, steeper south triangular glass gable tucked inside the concave curved shoulder walls (06.jpg).
  const GW=4.45,GY=5.34,GE=8.45,GP=12.45,GZ=ZS+.16;D.gable={GW,GY,GE,GP,GZ};
  if(far){
    B(roof,m.cage,C-GW,C+GW,GY,GE,GZ-.02,GZ+.02);
    face(roof,m.cage,[C-GW,GE,GZ],[C+GW,GE,GZ],[C,GP,GZ]);
  }
  for(const s of[-1,1]){
    beam(roof,m.grey,[C,GP,GZ],[C+s*GW,GE,GZ],.16,.2);B(roof,m.grey,C+s*GW-.08,C+s*GW+.08,GY,GE,GZ-.1,GZ+.1);
    beam(roof,m.grey,[C+s*GW,GE,GZ],[C+s*GW,GE,ZB],.12,.14);
    const c=[];for(let i=0;i<=(far?4:14);i++){const a=pi/2*i/(far?4:14);c.push([C+s*(GW+.10+1.95*(1-Math.cos(a))),8.35-1.50*Math.sin(a)]);}
    c.push([C+s*(GW+3.65),6.85]);
    for(let i=0;i+1<c.length;i++){const[p,q]=[c[i],c[i+1]];for(const z of[ZS,ZS+.38])face(body,m.cream,[p[0],BT-.3,z],[q[0],BT-.3,z],[...q,z],[...p,z]);face(body,m.trim,[...p,ZS],[...q,ZS],[...q,ZS+.38],[...p,ZS+.38]);}
    const x=C+s*(GW+3.65);face(body,m.trim,[x,BT-.3,ZS],[x,BT-.3,ZS+.38],[x,6.85,ZS+.38],[x,6.85,ZS]);
    const xi=C+s*(GW+.10);face(body,m.trim,[xi,BT-.3,ZS],[xi,BT-.3,ZS+.38],[xi,8.35,ZS+.38],[xi,8.35,ZS]);
  }
  beam(roof,m.grey,[C,GP,GZ],[C,GP-.05,ZB],.12,.14);

  // ======== 2. Phase 2, between the theatre and Shanghai Street ========
  // Plan from the ground and first-floor plans, levels from section A-A of PWSC(2022-23)14.
  const A={x0:.20,x1:10.35,z0:-21.35,z1:4.06,g:3.55,top:38.55,   // high block
    c1:9.65,lz0:10.98,lz1:23.20,lx1:10.35,lg:3.55,lt:7.37};      // courtyard and low block
  D.A=A;
  const hS=edge([A.x1,A.z0],[A.x0,A.z0]),hE=edge([A.x0,A.z0],[A.x0,A.z1]),hN=edge([A.x0,A.z1],[A.x1,A.z1]),hW=edge([A.x1,A.z1],[A.x1,A.z0]);
  D.frames={tF,tW,tE,tS,hS,hE,hN,hW,uW,uE,uS};
  // High block: satin medium-grey south wall, cool silver-grey metallic perforated north/east walls, satin west wall.
  B(body,m.panel,A.x0,A.x1,A.g,A.top,A.z0,A.z0+.4);
  B(body,m.screen,A.x0,A.x1-.35,A.g,A.top,A.z0+.4,A.z1);
  B(body,m.panel,A.x1-.35,A.x1,A.g,A.top,A.z0+.4,A.z1);
  B(roof,m.flat,A.x0+.3,A.x1-.3,A.top-.9,A.top-.55,A.z0+.3,A.z1-.3);
  // Ground floor: light-grey plinth facing Shek Lung Street (pierced in close mode for recessed plant doors), dark core on Shanghai Street.
  A.stairs=[[-4.3,0],[1.4,3.1]];
  if(far)B(body,m.p2Base,A.x0+.5,A.x1-.1,0,A.g,A.z0+1.0,A.z0+5.4);
  else B(body,m.p2Base,A.x0+2.4,A.x1-.1,0,A.g,A.z0+1.24,A.z0+5.4);
  B(body,m.stone,A.x0+(far?.5:2.4),A.x1-.1,0,A.g,A.z0+5.4,A.z1-.05);
  // Low block: 7 narrow bays on Waterloo Road in 3 tiers of refined dark micro-perforated screens, 2 grass lawns on roof.
  if(far){
    B(body,m.veil,A.x0,A.lx1,3.45,A.lt,A.c1,A.lz1);
    B(body,m.veil,A.x0,A.x0+7.25,.10,3.45,A.lz0,A.lz1);
    B(body,m.pane,A.x0+7.25,A.lx1-.1,.10,3.45,A.lz0,A.lz1-.3);
  }else{
    // Recessed solid core behind upper top parapet tier; close screens, slabs & interior sit in phase2.js.
    B(body,m.dark,A.x0+.24,A.lx1-.24,5.68,A.lt-.12,A.c1+.24,A.lz1-.24);
    B(body,m.veil,A.x0+.20,A.lx1-.20,3.45,5.68,A.c1+.18,A.lz0+.20);
  }
  // Two grass lawns on low block roof per PWSC(2022-23)14 Enclosure 4.
  B(roof,m.green,A.x0+3.0,A.lx1-1.3,A.lt-.02,A.lt+.08,13.6,15.9);
  B(roof,m.green,A.x0+3.0,A.lx1-1.3,A.lt-.02,A.lt+.08,17.1,21.8);
  B(roof,m.stone,A.x0+2.4,A.lx1-2.2,A.lt-.2,A.lt+2.5,A.c1+.6,A.c1+3.2);
  // Bridges over the courtyard, links to the theatre.
  B(body,m.veil,A.lx1-1.55,A.lx1,3.55,A.lt,A.z1,A.c1);B(body,m.veil,A.x0,A.x0+1.5,3.55,A.lt,A.z1,A.c1);
  B(body,m.stone,A.x1-.2,XE+.3,0,3.75,-8.55,-4.05);

  // ======== 3. Red Brick House ========
  const R={C:-22.62,H:4.62,N:-10.66,S:-22.98,g:3.65,e:7.15,r:9.75,v:2.05};
  const RW=R.C+R.H,RE=R.C-R.H,rL=R.N-R.S,rZ=(R.N+R.S)/2;
  R.W=RW;R.E=RE;R.Z=rZ;R.PIER=[-10.98,-13.31,-15.64,-17.97,-20.30,-22.63];D.R=R;
  const rW=edge([RW,R.N],[RW,R.S]),rE=edge([RE,R.S],[RE,R.N]),rN=edge([RE,R.N],[RW,R.N]),rS=edge([RW,R.S],[RE,R.S]);
  Object.assign(D.frames,{rW,rE,rN,rS});
  // Openings [middle, sill, width, height, kind]; u runs left to right as seen from outside.
  // North ground floor differentiated per 07.jpg: open recessed porch left, recessed shuttered window, flush slate blue-grey solid door, barred arch gate right.
  R.open={
    W:[[2.30,1.55,.72,1.25,"barred"]],
    N:[[-2.70,4.42,.98,1.60,"sash"],[.20,4.42,.98,1.60,"sash"],[-.85,1.02,.94,1.44,"shut"],[1.55,.02,.96,2.26,"solidDoor"],[-3.20,.02,1.38,2.30,"porch"],[3.72,.02,.88,2.26,"gate"]],
    S:[[1.30,4.42,.98,1.60,"sash"],[-3.05,1.15,1.05,1.62,"barred"],[.20,1.15,.90,1.50,"barred"],[3.35,1.15,.85,1.45,"barred"]],
    E:[[-4.70,4.42,.98,1.60,"sash"],[-.16,4.42,.98,1.60,"sash"],[3.35,4.42,.98,1.60,"sash"],[-2.12,.02,.92,2.45,"door"],[-1.12,.02,1.0,2.40,"gate"],[-.10,.02,.96,2.45,"door"],[2.02,.02,1.0,2.45,"door"]],
  };
  const cutOf=(list,shift=0)=>list.map(([u,y,w,h])=>[u-w/2+shift,u+w/2+shift,y,y+h]),WALL=.42;
  pierced(body,m.brick,rW,-rL/2,rL/2,0,R.g,WALL,cutOf(R.open.W));
  pierced(body,m.brick,rE,-rL/2,rL/2,0,R.e,WALL,cutOf(R.open.E));
  // The gable ends: solid from the back wall to the verandah, brick only below it; thin smooth sloped granite verge coping (42.jpg, 07.jpg).
  for(const[e,list,s]of[[rN,R.open.N,1],[rS,R.open.S,-1]]){
    const a=s>0?[-R.H+WALL,R.H-R.v]:[-R.H+R.v,R.H-WALL],b=s>0?[R.H-R.v,R.H-WALL]:[-R.H+WALL,-R.H+R.v];
    pierced(body,m.brick,e,...a,0,R.e,WALL,cutOf(list));pierced(body,m.brick,e,...b,0,R.g,WALL,cutOf(list));
    const z=s>0?R.N:R.S,zi=z-s*WALL;
    face(body,m.brick,[RE,R.e,z],[RW,R.e,z],[R.C,R.r,z]);face(body,m.brick,[RW,R.e,zi],[RE,R.e,zi],[R.C,R.r,zi]);
    for(const q of[-1,1]){
      // Thin smooth continuous granite verge coping projecting cleanly over brick gable + neat corner kneeler stone.
      beam(roof,m.granite,[R.C,R.r+.06,z-s*.19],[R.C+q*(R.H+.16),R.e-.01,z-s*.19],.11,.48);
      box(roof,m.granite,R.C+q*(R.H-.06),R.e-.18,z-s*.20,.36,.34,.45);box(roof,m.granite,R.C+q*(R.H+.06),R.e-.02,z-s*.20,.22,.14,.46);
    }
    box(roof,m.granite,R.C,R.r+.06,z-s*.19,.36,.16,.48);
  }
  // Inside: floors and a core that closes the view, set back from the windows.
  B(body,m.lobby,RE+1.6,RW-R.v-1.2,.05,R.e-.1,R.S+1.6,R.N-1.6);B(body,m.deck,RE+.3,RW-.05,R.g-.12,R.g+.05,R.S+.25,R.N-.25);
  B(body,m.wood,RE+.3,RW-.3,R.e-.32,R.e-.22,R.S+.3,R.N-.3);
  R.back=RW-R.v;                                             // back wall of the verandah, with five doors
  const rI=edge([R.back,R.N],[R.back,R.S]);D.frames.rI=rI;
  R.inner=[0,1,2,3,4].map(i=>rZ-(R.PIER[i]+R.PIER[i+1])/2);
  pierced(body,m.brick,rI,-rL/2+.4,rL/2-.4,R.g,R.e-.2,.3,R.inner.map(u=>[u-.52,u+.52,R.g+.06,R.g+2.35]));
  for(const u of R.inner)P(rI,body,m.wood,u-.52,u+.52,R.g+.06,R.g+2.35,-.24,-.17);
  // Verandah: six piers, slimmer granite springers (0.12 m tall at y = 5.96..6.08) for shallow segmental arches (19.jpg, 42.jpg).
  B(body,m.granite,RW-.05,RW+.10,R.g-.08,R.g+.07,R.S-.05,R.N+.05);
  for(const[z,s]of[[R.N,1],[R.S,-1]])B(body,m.granite,RW-R.v-.35,RW+.10,R.g-.08,R.g+.07,z-(s>0?.05:.10),z+(s>0?.10:.05));
  R.PIER.forEach((z,i)=>{const w=i%5?.57:.66;box(body,m.brick,RW-.23,(R.g+5.96)/2,z,.46,5.96-R.g,w);box(body,m.granite,RW-.22,6.02,z,.51,.12,w+.04);});
  for(const z of[R.N-.23,R.S+.23]){box(body,m.brick,RW-R.v-.08,(R.g+5.96)/2,z,.52,5.96-R.g,.46);box(body,m.granite,RW-R.v-.08,6.02,z,.55,.12,.51);}
  B(body,m.brick,RW-.46,RW,6.62,6.87,R.S,R.N);for(const z of[R.N-.23,R.S+.23])box(body,m.brick,RW-R.v/2,6.745,z,R.v,.25,.46);
  if(far){B(body,m.brick,RW-.46,RW-.01,6.32,6.64,R.S,R.N);for(const z of[R.N-.23,R.S+.23])box(body,m.brick,RW-R.v/2,6.48,z,R.v,.32,.46);}
  for(const z of[R.N-.23,R.S+.23])box(body,m.brick,RW-R.v/2-.3,6.99,z,R.v+.6,.34,.44);
  // Brick corbels under the eaves on both long sides.
  for(const s of[-1,1])for(const[y,h,out]of[[6.84,.15,.05],[6.99,.15,.11],[7.12,.12,.17]])B(body,y===6.99?m.brickDark:m.brick,R.C+s*(R.H-.4),R.C+s*(R.H+out),y-h/2,y+h/2,R.S+.02,R.N-.02);
  for(let i=0;i<5;i++)box(body,m.granite,RW-.22,4.64,(R.PIER[i]+R.PIER[i+1])/2,.32,.09,1.80);
  for(const z of[R.N-.22,R.S+.22])box(body,m.granite,RW-1.17,4.64,z,1.44,.09,.32);
  // Tiled roof and chimney with crisp pale-grey granite horizontal string band & stepped stone cap (42.jpg, 44.jpg).
  const rs=(R.r-R.e+.04)/(R.H+.30),rq=x=>R.r+.02-rs*Math.abs(x-R.C);R.y=rq;
  for(const s of[-1,1]){const x=R.C+s*(R.H+.34);const q=[[R.C,rq(R.C)+.08,R.N-.42],[R.C,rq(R.C)+.08,R.S+.42],[x,rq(x)+.08,R.S+.42],[x,rq(x)+.08,R.N-.42]];
    face(roof,m.tile,...(s>0?[q[3],q[2],q[1],q[0]]:q));face(roof,m.wood,...q.map(p=>[p[0],p[1]-.1,p[2]]));}
  box(roof,m.tileRoll,R.C,R.r+.20,rZ,.30,.20,rL-.84);
  const cz=-16.0;
  box(roof,m.brick,R.C,9.98,cz,.62,1.02,1.18);
  box(roof,m.granite,R.C,10.52,cz,.76,.13,1.32); // crisp pale-grey horizontal stone string band
  for(const d of[-.48,0,.48])box(roof,m.brick,R.C,10.76,cz+d,.58,.36,.22);box(roof,m.dark,R.C,10.76,cz,.30,.36,1.0);
  box(roof,m.granite,R.C,10.97,cz,.74,.09,1.30);box(roof,m.granite,R.C,11.07,cz,.84,.12,1.42); // stepped pale-grey stone cornice cap
  // Yard wall north of the house with granite-capped piers (~3.0 m clear gate opening & crisp north end pier per 46.jpg).
  const yx=-18.18;
  B(body,m.brick,yx-.17,yx+.17,0,1.86,-10.66,-9.60);B(body,m.granite,yx-.24,yx+.24,1.98,2.11,-10.66,-9.60);B(body,m.brick,yx-.21,yx+.21,1.86,1.98,-10.66,-9.60);
  for(const z of[-9.33,-5.79]){box(body,m.brick,yx,1.18,z,.54,2.36,.54);box(body,m.granite,yx,.2,z,.58,.4,.58);box(body,m.granite,yx,2.44,z,.70,.16,.70);box(body,m.granite,yx,2.56,z,.54,.09,.54);}
  B(body,m.brick,yx-.17,yx+.17,0,1.86,-5.52,-1.72);B(body,m.brick,yx-.21,yx+.21,1.86,1.98,-5.52,-1.68);B(body,m.granite,yx-.24,yx+.24,1.98,2.11,-5.52,-1.44);
  box(body,m.brick,yx,.99,-1.60,.44,1.98,.44);box(body,m.granite,yx,2.05,-1.60,.54,.14,.54);

  // ======== 4. Ground ========
  // Kerb lines from the orthophoto and the survey plan of the Heritage Impact Assessment.
  const arc=(x,z,r,a0,a1,n=far?3:9)=>Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*pi/180;return[+(x+r*Math.cos(a)).toFixed(3),+(z+r*Math.sin(a)).toFixed(3)];});
  D.island=[...arc(30.9,24.4,3.5,0,90),...arc(.2,23.4,4.5,90,180),...arc(-1.3,-20.6,3,180,270),...arc(31.4,-20.6,3,270,360)];
  if(far){
    slab(ground,m.kerb,D.island,-.12,.10);
    slab(ground,m.red1,[[-15.6,-24.5],[-15.6,-2],[-29.5,-2],[-29.5,-24.5]],-.12,.10);
  }

  const L={kit,detail,far,m,D,B,P,pierced,edge};
  const parts=far?[]:[window.ymtMaterials(L),window.ymtFront(L),window.ymtHall(L),window.ymtPhase2(L),window.ymtRedHouse(L),window.ymtStreet(L)];
  if(!far){hk.contact(ground,C,.02,1,20.4,46.6,.3);hk.contact(ground,R.C,.02,rZ,11,14,.3);}

  const root=done({
    orbit:{target:[3,13.5,2],theta:.62,phi:1.16,span:84,frameWidth:78,mobile:{theta:.62,phi:1.12,span:100,frameWidth:76}},
    front:{target:[C-.5,5.0,ZN],theta:.40,phi:1.50,distance:22,fieldOfView:52,mobile:{theta:.4,phi:1.49,distance:28,fieldOfView:56}},
    portal:{target:[C,2.9,ZN],theta:.16,phi:1.53,distance:9.5,fieldOfView:50,mobile:{distance:13,fieldOfView:54}},
    reclamation:{target:[XW,4.2,-1],theta:1.02,phi:1.50,distance:30,fieldOfView:50,mobile:{distance:36,fieldOfView:54}},
    rear:{target:[C+1,5.4,ZS],theta:2.55,phi:1.50,distance:21,fieldOfView:52,mobile:{distance:27,fieldOfView:56}},
    newwing:{target:[4.5,18,2],theta:-.62,phi:1.50,distance:60,fieldOfView:50,mobile:{distance:62,fieldOfView:54}},
    redbrick:{target:[R.C+1.5,4.3,rZ+1],theta:.86,phi:1.51,distance:17.5,fieldOfView:50,mobile:{distance:22,fieldOfView:54}},
    courtyard:{target:[R.C-2,4.3,rZ],theta:-2.15,phi:1.51,distance:17,fieldOfView:50,mobile:{distance:22,fieldOfView:54}},
    roofs:{target:[8,8,0],theta:.45,phi:.62,span:58,frameWidth:78,mobile:{span:76,frameWidth:74}},
    night:{target:[C-1.5,5.2,ZN],theta:.42,phi:1.495,distance:23.5,fieldOfView:54,exposure:1.25,lightScale:[.16,.15,.24],mobile:{distance:30,fieldOfView:58}},
  });
  for(const part of parts)part?.after?.(root);
  root.userData.setPreviewView=view=>{const on=view==="night";hk.strength.value=on?.14:1;for(const part of parts)part?.setNight?.(on);};
  return root;
};
