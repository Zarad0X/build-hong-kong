// Phase 2 of the theatre (site 345A Shanghai Street). Plan, levels and use of the ground floor from LegCo paper
// PWSC(2022-23)14; cladding, roof terrace and entrance from the photographs of 25 June 2026 (Shek Lung Street) and
// 1 September 2026 (Sing Tao Headline: Waterloo Road, from the street and from above).
window.ymtPhase2=L=>{
  const {kit,m,D,B,P,pierced}=L,{T,hk,pi,emit,box,tube,beam,face,body,base,roof}=kit,{A,XE}=D,{hS,hE,hN,hW}=D.frames;
  const Z=z=>(A.z0+A.z1)/2-z;                                    // east side: u from z, mirrored on the west
  // High block: open joint at the foot, corner trims, one tall window in the south wall, roof guard and plant.
  B(body,m.black,A.x0+.02,A.x1-.02,A.g-.16,A.g,A.z0+.02,A.z1-.02);
  for(const[x,z]of[[A.x0,A.z0],[A.x1,A.z0],[A.x0,A.z1],[A.x1,A.z1]])B(body,m.white,x-.05,x+.05,A.g,A.top,z-.05,z+.05);
  for(const s of[-1,1])P(hS,body,m.white,s*(hS.w/2-.17)-.21,s*(hS.w/2-.17)+.21,A.g,A.top,0,.05);
  for(let y=A.g+7.35;y<A.top-1;y+=7.35)P(hS,body,m.black,-5.05,5.05,y-.03,y+.03,0,.012);
  for(const[u,y]of[[-2.25,13.2],[1.9,20.6]]){P(hS,body,m.dark,u-.38,u+.38,y,y+1.35,0,.012);for(let i=0;i<13;i++)P(hS,body,m.greyDoor,u-.36,u+.36,y+.03+i*.101,y+.085+i*.101,.012,.04);for(const q of[-.40,.40])P(hS,body,m.black,u+q-.025,u+q+.025,y-.04,y+1.39,0,.05);for(const v of[y-.04,y+1.35])P(hS,body,m.black,u-.42,u+.42,v,v+.04,0,.05);}
  // Top-hung sashes that stand open in the glass towards the theatre, and a white door bay over the terrace.
  const sash=new T.Quaternion(),yaw=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),hW.r);sash.setFromAxisAngle(new T.Vector3(1,0,0),-.30);
  for(const[n,k]of[[4,1],[5,1],[4,4],[5,4],[4,6],[5,6]]){const u=-(A.z1-A.z0)/2+1.4117*(n+.5),y=A.top-7.35-3.675*k+.62;
    if(y<A.g+1)continue;const p=hW.pt(u,y,.17);emit(body,m.white,box1(),...p,.66,1.16,.035,yaw.clone().multiply(sash));P(hW,body,m.window,u-.30,u+.30,y-.52,y+.55,.006,.012);}
  P(hN,body,m.white,3.55,5.0,A.lt+.02,A.lt+2.35,0,.03);P(hN,body,m.greyDoor,3.8,4.75,A.lt+.05,A.lt+2.15,.03,.036);
  // Horizontal blades on the west side next to Shek Lung Street.
  for(let i=0;i<94;i++)P(hW,body,m.white,(A.z1-A.z0)/2-1.86,(A.z1-A.z0)/2-.10,A.g+.10+i*.1165,A.g+.135+i*.1165,0,.055);
  for(const[a,b,c,d]of[[A.x0,A.x0+.2,A.z0,A.z1],[A.x1-.2,A.x1,A.z0,A.z1],[A.x0,A.x1,A.z0,A.z0+.2],[A.x0,A.x1,A.z1-.2,A.z1]])B(roof,m.white,a,b,A.top-.9,A.top+.02,c,d);
  B(roof,m.panel,A.x0+2.2,A.x1-1.6,A.top-.6,A.top+2.1,-19.0,-11.8);B(roof,m.flat,A.x0+2.1,A.x1-1.5,A.top+2.1,A.top+2.2,-19.1,-11.7);
  B(roof,m.panel,A.x0+3.2,A.x1-1.2,A.top-.6,A.top+1.4,-1.2,2.6);
  const tilt=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-.17);
  for(let j=0;j<4;j++)for(let i=0;i<7;i++)emit(roof,m.pv,box1(),A.x0+1.75+i*1.06,A.top-.02,-10.2+j*2.05,1.02,.05,1.7,tilt);
  for(let i=0;i<3;i++){tube(roof,m.steel,A.x0+3.6+i*1.7,A.top+2.35,-15.4,.55,.3,.55,20);tube(roof,m.dark,A.x0+3.6+i*1.7,A.top+2.51,-15.4,.48,.02,.48,20);}
  function box1(){return box1.g??=new T.BoxGeometry();}

  // Ground floor, Shek Lung Street: doors of the public toilets under the overhang.
  const y1=A.g-.16,fs=A.z0+1.0,s=L.edge([A.x1-.1,fs],[A.x0+.5,fs]);
  for(const u of[-3.6,-1.45,.55,2.6]){P(s,base,m.greyDoor,u-.52,u+.52,.03,2.35,0,.03);P(s,base,m.black,u-.57,u-.52,.03,2.4,0,.05);P(s,base,m.black,u+.52,u+.57,.03,2.4,0,.05);P(s,base,m.black,u-.57,u+.57,2.35,2.42,0,.05);P(s,base,m.steel,u+.36,u+.40,.95,1.2,.03,.08);}
  for(let i=0;i<9;i++)P(s,base,m.black,-4.4,4.4,2.62+i*.085,2.655+i*.085,0,.04);
  P(s,base,m.grey1,-4.62,4.62,0,y1,-.01,.006);
  for(const x of[A.x0+.35,A.x1-.35])B(base,m.grey1,x-.35,x+.35,0,y1,A.z0+.02,A.z0+.72);
  // Shanghai Street: folding doors of plant room and side stage, stairs down to the toilets, ribbed black panels.
  const e=L.edge([A.x0+.5,A.z0],[A.x0+.5,A.z1]),ue=z=>z-(A.z0+A.z1)/2;
  for(const[z,w,n]of[[-14.4,2.8,2],[-9.75,1.0,1],[-6.5,2.5,2]]){const c=ue(z);P(e,base,m.greyDoor,c-w/2,c+w/2,.03,3.0,0,.03);for(let i=0;i<=n;i++)P(e,base,m.black,c-w/2+w*i/n-.025,c-w/2+w*i/n+.025,.03,3.05,0,.05);P(e,base,m.black,c-w/2,c+w/2,3.0,3.07,0,.05);for(let i=0;i<8;i++)P(e,base,m.panel,c-w/2+.12,c+w/2-.12,.3+i*.09,.34+i*.09,.03,.045);}
  for(let z=A.z0+.4;z<A.z1-.2;z+=.36){if([[-14.4,1.55],[-9.75,.65],[-6.5,1.4],[-2.2,2.3],[2.25,1.0]].some(([c,h])=>Math.abs(z-c)<h))continue;P(e,base,m.black,ue(z)-.03,ue(z)+.03,.05,y1,0,.06);}
  for(const[a,b]of[[A.z0,-4.3],[0,1.4],[3.1,A.z1]])P(e,base,m.black,ue(a),ue(b),0,.12,0,.07);
  const lob=A.stairs.map(([a,b])=>[ue(a)+.1,ue(b)-.1,0,2.72]);
  pierced(body,m.stone,e,ue(A.z0+1),ue(A.z1-.05),0,A.g,.25,lob);for(const z of[A.z0+1.1,A.z1-.15])B(body,m.stone,A.x0+.7,A.x0+2.5,0,A.g,z-.1,z+.1);
  A.stairs.forEach(([a,b],i)=>{                                      // stair lobbies: steps up from the street, tiled walls, rail, lamps
    const p=a+.1,q=b-.1,X=A.x0;
    B(base,m.granite,X+.72,X+2.4,0,.34,p,q);for(let k=0;k<2;k++)B(base,m.granite,X+.16+k*.28,X+.44+k*.28,0,.11+.115*k,p,q);
    B(base,m.white,X+2.34,X+2.4,.34,2.72,p,q);for(const z of[p,q])B(base,m.white,X+.75,X+2.4,.34,2.72,z-.05,z+.05);B(base,m.cream,X+.6,X+2.4,2.705,2.78,p-.05,q+.05);
    B(base,m.grey1,X+2.325,X+2.34,.34,1.34,p+.05,q-.05);
    const d=i?(p+q)/2:q-.85;B(base,m.greyDoor,X+2.30,X+2.33,.34,2.42,d-.46,d+.46);B(base,m.steel,X+2.26,X+2.30,1.25,1.5,d+.32,d+.35);
    if(!i){B(base,m.black,X+2.28,X+2.34,1.35,1.41,p+.4,d-.8);B(base,m.wood,X+1.95,X+2.33,.74,.80,p+.4,d-.8);for(const z of[p+.6,d-1.0])B(base,m.black,X+2.0,X+2.3,.34,.74,z-.03,z+.03);}
    for(let z=p+.5;z<q-.2;z+=1.0)tube(base,m.down,X+1.5,2.714,z,.07,.012,.07,12);
    for(const u of[ue(a),ue(b)])P(e,base,m.black,u-.05,u+.05,0,2.8,0,.10);P(e,base,m.black,ue(a),ue(b),2.72,2.82,0,.10);
    beam(base,m.steel,[X+.25,1.0,p+.15],[X+.95,1.24,p+.15],.04);beam(base,m.steel,[X+.25,.02,p+.15],[X+.25,1.0,p+.15],.04);beam(base,m.steel,[X+.95,.34,p+.15],[X+.95,1.24,p+.15],.04);
  });
  // Lift lobby towards the courtyard and the lane, side-stage passage to the theatre.
  P(hN,base,m.lobby,2.0,5.0,.05,3.2,-.06,-.03);P(hN,base,m.window,2.0,5.0,.05,3.2,.0,.012);for(let i=0;i<=3;i++)P(hN,base,m.black,2.0+i-.03,2.0+i+.03,0,3.3,-.03,.06);
  P(hW,base,m.lobby,-(4.0-(A.z0+A.z1)/2)+.0,-(-2.4-(A.z0+A.z1)/2),.1,3.1,.10,.12);P(hW,base,m.window,-(4.0-(A.z0+A.z1)/2),-(-2.4-(A.z0+A.z1)/2),.1,3.1,.14,.15);
  B(base,m.black,A.x1-.2,XE,3.75,3.85,-8.6,-4.0);

  // Low block: seven tall bays on Waterloo Road, five of them glazed to the ground, black printed panels above,
  // the entrance recessed under the other two; terrace with a glass guard.
  const {lz0,lz1,lx1,lt,c1}=A,x0=A.x0,ex0=lx1-2.9,ex1=lx1,hz=L.edge([x0,lz1-.10],[ex0,lz1-.10]),he=L.edge([x0+.12,c1],[x0+.12,lz1]),mz=(c1+lz1)/2;
  B(base,m.stone,x0,lx1,0,.10,c1,lz1);
  const FL=D.FL;                                          // the foyer stands level with the lobby of the theatre
  const wall=(e,u0,u1,n)=>{P(e,base,m.window,u0,u1,.25,3.42,-.012,.012);P(e,base,m.frit,u0,u1,.25,3.42,.016,.018);P(e,base,m.black,u0,u1,.10,.25,-.06,.08);P(e,base,m.black,u0,u1,3.36,3.48,-.08,.10);
    for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n;P(e,base,m.black,u-.045,u+.045,.1,3.45,-.09,.12);}};
  wall(hz,-hz.w/2,hz.w/2,5);wall(he,lz1-1.45*8-mz,lz1-mz,8);
  // Fins between the bays, the rail between the two rows, the coping.
  const S0=L.edge([x0,lz1],[lx1,lz1]),SE=L.edge([x0,c1],[x0,lz1]),SW=L.edge([lx1,lz1],[lx1,c1]);
  const skin=(e,u0,n,dir,yb=3.42)=>{for(let i=0;i<=n;i++){const u=u0+dir*1.45*i;P(e,body,m.black,u-.04,u+.04,yb,lt+.06,0,.13);}const a=Math.min(u0,u0+dir*1.45*n),b=Math.max(u0,u0+dir*1.45*n);P(e,body,m.black,a,b,4.28,4.36,0,.09);P(e,body,m.black,a-.06,b+.06,lt-.04,lt+.10,-.1,.17);};
  skin(S0,-S0.w/2,7,1);skin(SE,SE.w/2,9,-1);skin(SW,-SW.w/2,4,1,4.2);
  // Black plate over the entrance, running on towards the theatre.
  B(body,m.black,ex0-.05,lx1+1.25,4.02,4.18,lz1-3.1,lz1+.55);
  P(he,base,m.black,lz0-mz,12.4-mz,.1,3.5,-.05,.03);
  // Foyer behind the glass: floor, ceiling with rows of lamps, core with the toilets, benches, columns.
  B(base,m.lobby,x0+.3,ex0-.04,FL-.05,FL,lz0+.2,lz1-.2);B(base,m.lobby,ex0-.04,lx1-.3,FL-.05,FL,lz0+.2,lz1-2.6);B(base,m.cream,x0+.3,ex0-.04,3.34,3.42,lz0+.2,lz1-.2);B(base,m.cream,ex0-.04,lx1-.3,3.34,3.42,lz0+.2,lz1-2.7);
  B(base,m.lobby,x0+1.6,lx1-3.4,FL,3.34,lz0+.4,17.9);B(base,m.lobby,lx1-.42,lx1-.3,FL,3.34,lz0+.2,18.6);
  for(const x of[x0+.7,lx1-2.3])for(const z of[lz1-.7,17.4])B(base,m.stone,x-.28,x+.28,FL,3.34,z-.28,z+.28);
  for(let i=0;i<5;i++)for(let j=0;j<2;j++)tube(base,m.down,x0+1.3+i*1.65,3.332,19.2+j*2.2,.08,.012,.08,12);for(let i=0;i<4;i++)tube(base,m.down,x0+.9,3.332,12.9+i*1.5,.08,.012,.08,12);
  for(const x of[x0+3.2,x0+6.0]){B(base,m.wood,x-.8,x+.8,FL+.34,FL+.44,19.6,20.05);for(const d of[-.6,.6])B(base,m.black,x+d-.04,x+d+.04,FL,FL+.34,19.65,20.0);}
  // Entrance on Waterloo Road: a deep black recess under a plain black wall, six grey steps that run out to the
  // footway, a solid side with a glass guard towards the theatre, a rail on the other, a pale slab at the foot.
  const back=lz1-2.6;
  B(body,m.black,ex0-.04,ex0+.04,.1,4.02,back,lz1);B(body,m.black,ex0,ex1,3.35,4.05,back,lz1-.02);B(base,m.step,ex0,ex1,0,FL,back-.3,lz1-.75);
  P(S0,body,m.black,ex0-(x0+lx1)/2,ex1-(x0+lx1)/2+.02,3.40,4.10,-.02,.09);B(body,m.black,ex0,ex1+.02,3.30,3.42,back,lz1+.09);
  const sx=ex0+.75,sz=lz1-.75,run=.30,z1=sz+run*6;
  for(let i=0;i<5;i++)B(base,m.step,sx,ex1,0,FL-FL/6*(i+1),sz+run*i,sz+run*(i+1));B(base,m.black,ex0,sx,0,3.4,lz1-.9,lz1-.02);
  B(base,m.stone1??=(()=>{const x=kit.mat(0xb1aea6,.9,0);L.shade(x,"stone",L.HOLD+`outgoingLight*=.88+.20*hsValue(q*1.1)+near*.22*(hsValue(q*85.)-.5);`);return x;})(),sx,ex1+.05,0,.035,z1-run,z1+.85);
  // Side walls of the stair: stepped blocks under one sloping top.
  for(let i=0;i<6;i++){const h=FL-FL/6*i+.10;B(base,m.step,ex1,ex1+.17,0,h,sz-.6*(i?0:1)+run*i,sz+run*(i+1));}
  {const a=[ex1+.085,FL+1.12,sz-.6],b=[ex1+.085,FL+1.12,sz],c=[ex1+.085,.17+1.12,z1-run*.3];for(const[p,q]of[[a,b],[b,c]]){face(base,m.balustrade,p,q,[q[0],q[1]-.98,q[2]],[p[0],p[1]-.98,p[2]]);face(base,m.balustrade,q,p,[p[0],p[1]-.98,p[2]],[q[0],q[1]-.98,q[2]]);beam(base,m.steel,p,q,.045);}beam(base,m.steel,c,[c[0],.17,c[2]],.04);}
  {const x=sx+.10,a=[x,FL+.95,sz],b=[x,.95,z1-run];beam(base,m.steel,a,b,.042);beam(base,m.steel,[x,FL+.95,sz-.8],a,.042);for(const[p,y]of[[a,FL],[b,0]])beam(base,m.steel,p,[x,y,p[2]],.042);}
  B(base,m.black,ex0,ex1,FL,3.4,back-.10,back-.04);B(body,m.black,ex1-.10,ex1,2.9,4.02,back,lz1-.02);B(base,m.window,ex0+.95,ex1-.25,FL+.02,3.0,back-.03,back-.015);for(const x of[ex0+.92,(ex0+ex1)/2+.35,ex1-.22])B(base,m.steel,x-.02,x+.02,FL,3.03,back-.04,back+.01);
  // Glass passage to the theatre lobby.
  B(base,m.stone,lx1-.1,XE,0,FL,18.8,20.4);B(base,m.window,lx1-.1,XE,FL,3.0,20.35,20.37);B(base,m.window,lx1-.1,XE,FL,3.0,18.83,18.85);B(base,m.black,lx1-.1,XE,3.0,3.18,18.75,20.45);B(base,m.lobby,XE-.03,XE-.01,FL,3.0,18.9,20.3);for(const z of[18.84,20.36])for(const x of[lx1+.5,lx1+1.2])B(base,m.black,x-.025,x+.025,FL,3.0,z-.03,z+.03);
  // Courtyard: paving, stair to the roof, benches under the bridges.
  B(base,m.flat,x0,lx1,-.02,.06,A.z1,c1);
  for(let i=0;i<20;i++)B(base,m.stone,lx1-2.0-.17*(i+1),lx1-2.0-.17*i,Math.max(.06,.175*i-.12),.06+.175*(i+1),c1-1.05,c1-.02);
  for(const z of[c1-1.07])for(const h of[.95,.5])beam(base,m.steel,[lx1-2.0,.1+h,z],[lx1-5.4,3.5+h,z],.035);
  B(base,m.stone,x0+1.8,lx1-3.4,0,3.55,c1,lz0+.1);B(base,m.wood,x0+3.0,x0+6.2,.42,.50,8.6,9.1);for(const x of[x0+3.3,x0+5.9])B(base,m.stone,x-.15,x+.15,.06,.42,8.65,9.05);
  for(const[a,b]of[[lx1-1.55,lx1],[x0,x0+1.5]]){B(body,m.flat,a,b,lt-.02,lt+.02,A.z1,c1);B(base,m.cream,a+.02,b-.02,3.50,3.55,A.z1,c1);for(const z of[5.4,8.2])tube(base,m.down,(a+b)/2,3.494,z,.08,.012,.08,12);}
  // Terrace: dark paving, a clear guard, black planters with lawn pads near the high block, a white pen of air units.
  const g0=c1+.12,g1=lz1-.12;
  for(const[a,b,c,d]of[[x0+.10,x0+.12,g0,g1],[lx1-.12,lx1-.10,g0,g1],[x0+.10,lx1-.10,g1-.02,g1]])B(roof,m.balustrade,a,b,lt+.08,lt+1.22,c,d);
  for(const[a,b]of[[[x0+.11,lt+1.23,g0],[x0+.11,lt+1.23,g1]],[[lx1-.11,lt+1.23,g0],[lx1-.11,lt+1.23,g1]],[[x0+.11,lt+1.23,g1],[lx1-.11,lt+1.23,g1]]])beam(roof,m.steel,a,b,.022);
  for(let i=0;i<3;i++){const x=x0+3.4+i*1.65;tube(roof,m.black,x,lt+1.29,c1+1.95,.58,.10,.58,24);tube(roof,m.steel,x,lt+1.35,c1+1.95,.16,.05,.16,14);for(let k=0;k<4;k++)B(roof,m.greyDoor,x-.56,x+.56,lt+1.345,lt+1.36,c1+1.95-.42+k*.28,c1+1.95-.40+k*.28);}
  B(roof,m.dark,x0+2.6,lx1-2.4,lt+1.2,lt+1.26,c1+.8,c1+3.0);
  // [x, z, width, depth, lawn pad beside it]
  D.beds=[[4.0,14.2,1.7,1.0,1],[6.1,13.9,1.8,1.1,0],[7.5,15.2,1.2,1.0,1],[5.0,15.9,1.5,.95,1],[3.1,17.3,1.3,.9,0],[5.6,18.0,1.4,.9,1],[7.3,17.2,.9,.9,0]];
  for(const[x,z,w,d,lawn]of D.beds){B(roof,m.black,x-w/2,x+w/2,lt,lt+.52,z-d/2,z+d/2);B(roof,m.green,x-w/2+.05,x+w/2-.05,lt+.50,lt+.54,z-d/2+.05,z+d/2-.05);if(lawn){B(roof,m.black,x-.1,x+w/2+.25,lt,lt+.28,z+d/2,z+d/2+.62);B(roof,m.green,x-.05,x+w/2+.20,lt+.27,lt+.31,z+d/2+.03,z+d/2+.57);}}
  return{};
};
