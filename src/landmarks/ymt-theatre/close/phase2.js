// Phase 2 of the theatre (site 345A Shanghai Street). Plan, levels and use of the ground floor from LegCo paper
// PWSC(2022-23)14; south and west cladding from the photograph of 25 June 2026; the sides on Shanghai Street and
// Waterloo Road follow the official impression, for no photograph of them was found.
window.ymtPhase2=L=>{
  const {kit,m,D,B,P,pierced}=L,{T,hk,pi,emit,box,tube,beam,face,body,base,roof}=kit,{A,XE}=D,{hS,hE,hN,hW}=D.frames;
  const Z=z=>(A.z0+A.z1)/2-z;                                    // east side: u from z, mirrored on the west
  // High block: open joint at the foot, corner trims, one tall window in the south wall, roof guard and plant.
  B(body,m.black,A.x0+.02,A.x1-.02,A.g-.16,A.g,A.z0+.02,A.z1-.02);
  for(const[x,z]of[[A.x0,A.z0],[A.x1,A.z0],[A.x0,A.z1],[A.x1,A.z1]])B(body,m.white,x-.05,x+.05,A.g,A.top,z-.05,z+.05);
  for(let y=A.g+7.35;y<A.top-1;y+=7.35)P(hS,body,m.black,-5.05,5.05,y-.03,y+.03,0,.012);
  P(hS,body,m.dark,-2.65,-1.85,12.6,15.9,0,.012);P(hS,body,m.window,-2.62,-1.88,12.65,15.85,.012,.02);for(const u of[-2.65,-1.85])P(hS,body,m.black,u-.03,u+.03,12.55,15.95,0,.06);P(hS,body,m.black,-2.68,-1.82,12.52,12.6,0,.06);P(hS,body,m.black,-2.68,-1.82,15.9,15.98,0,.06);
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
  for(const x of[A.x0+.35,A.x1-.35])B(base,m.stone,x-.35,x+.35,0,y1,A.z0+.02,A.z0+.72);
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

  // Low block: glazed foyer below, black pierced screens above, garden roof with a glass guard.
  const {lz0,lz1,lx1,lt,c1}=A,x0=A.x0,hz=L.edge([x0,lz1-.12],[lx1-1.9,lz1-.12]),he=L.edge([x0+.12,c1],[x0+.12,lz1]),mz=(c1+lz1)/2;
  B(base,m.stone,x0,lx1,0,.10,c1,lz1);
  const wall=(e,u0,u1,n)=>{P(e,base,m.window,u0,u1,.45,3.4,-.012,.012);P(e,base,m.black,u0,u1,.10,.45,-.06,.06);P(e,base,m.black,u0,u1,3.40,3.56,-.08,.10);
    for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n;P(e,base,m.black,u-.04,u+.04,.1,3.45,-.09,.07);}P(e,base,m.black,u0,u1,2.42,2.47,-.03,.04);};
  wall(hz,-hz.w/2,hz.w/2,6);wall(he,12.4-mz,lz1-mz,8);
  P(he,base,m.black,lz0-mz,12.4-mz,.1,3.5,-.05,.03);
  // Foyer behind the glass: floor, ceiling with rows of lamps, core with the toilets, benches, columns.
  B(base,m.lobby,x0+.3,lx1-.3,.45,.50,lz0+.2,lz1-.2);B(base,m.cream,x0+.3,lx1-.3,3.34,3.42,lz0+.2,lz1-.2);
  B(base,m.lobby,x0+1.6,lx1-3.0,.5,3.34,lz0+.4,17.9);B(base,m.lobby,lx1-.42,lx1-.3,.5,3.34,lz0+.2,18.6);
  for(const x of[x0+.7,lx1-2.3])for(const z of[lz1-.7,17.4])B(base,m.stone,x-.28,x+.28,.5,3.34,z-.28,z+.28);
  for(let i=0;i<5;i++)for(let j=0;j<2;j++)tube(base,m.down,x0+1.3+i*1.65,3.332,19.2+j*2.2,.08,.012,.08,12);for(let i=0;i<4;i++)tube(base,m.down,x0+.9,3.332,12.9+i*1.5,.08,.012,.08,12);
  for(const x of[x0+3.2,x0+6.0]){B(base,m.wood,x-.8,x+.8,.80,.90,19.6,20.05);for(const d of[-.6,.6])B(base,m.black,x+d-.04,x+d+.04,.5,.8,19.65,20.0);}
  B(base,m.cream,x0+3.0,x0+6.0,1.5,2.7,17.9,17.93);
  // Entrance on Waterloo Road: three steps to doors set back beside the theatre.
  const ex0=lx1-1.9,ex1=lx1;
  for(let i=0;i<3;i++)B(base,m.stone,ex0,ex1,0,.45-.15*i,lz1-2.2,lz1-1.1+.34*i);
  B(base,m.window,ex0,ex1,.47,3.0,lz1-2.21,lz1-2.19);for(const x of[ex0+.03,(ex0+ex1)/2,ex1-.03])B(base,m.black,x-.035,x+.035,.45,3.55,lz1-2.25,lz1-2.15);B(base,m.black,ex0,ex1,3.0,3.1,lz1-2.25,lz1-2.15);
  B(base,m.window,ex0-.012,ex0+.012,.45,3.4,lz1-2.2,lz1-.1);for(const x of[ex0+.1,ex1-.1])beam(base,m.steel,[x,1.35,lz1-1.1],[x,.9,lz1-.3],.04);
  // Glass passage to the theatre lobby.
  B(base,m.stone,lx1-.1,XE,0,.5,18.8,21.0);B(base,m.window,lx1-.1,XE,.5,3.0,20.95,20.97);B(base,m.window,lx1-.1,XE,.5,3.0,18.83,18.85);B(base,m.black,lx1-.1,XE,3.0,3.18,18.75,21.05);B(base,m.lobby,XE-.03,XE-.01,.5,3.0,18.9,20.9);for(const z of[18.84,20.96])for(const x of[lx1+.5,lx1+1.2])B(base,m.black,x-.025,x+.025,.5,3.0,z-.03,z+.03);
  // Courtyard: paving, stair to the roof, benches under the bridges.
  B(base,m.flat,x0,lx1,-.02,.06,A.z1,c1);
  for(let i=0;i<20;i++)B(base,m.stone,lx1-2.0-.17*(i+1),lx1-2.0-.17*i,Math.max(.06,.175*i-.12),.06+.175*(i+1),c1-1.05,c1-.02);
  for(const z of[c1-1.07])for(const h of[.95,.5])beam(base,m.steel,[lx1-2.0,.1+h,z],[lx1-5.4,3.5+h,z],.035);
  B(base,m.stone,x0+1.8,lx1-3.4,0,3.55,c1,lz0+.1);B(base,m.wood,x0+3.0,x0+6.2,.42,.50,8.6,9.1);for(const x of[x0+3.3,x0+5.9])B(base,m.stone,x-.15,x+.15,.06,.42,8.65,9.05);
  for(const[a,b]of[[lx1-1.55,lx1],[x0,x0+1.5]]){B(body,m.flat,a,b,lt-.02,lt+.02,A.z1,c1);B(base,m.cream,a+.02,b-.02,3.50,3.55,A.z1,c1);for(const z of[5.4,8.2])tube(base,m.down,(a+b)/2,3.494,z,.08,.012,.08,12);}
  // Roof garden: black frame of the screens, glass guard with rail, planted ground, rounded beds.
  const g0=c1+.12,g1=lz1-.12;
  for(const[a,b,c,d]of[[x0,x0+.14,c1,lz1],[lx1-.14,lx1,c1,lz1],[x0,lx1,lz1-.14,lz1]])B(roof,m.black,a,b,lt-.05,lt+.06,c,d);
  for(const[a,b,c,d]of[[x0+.12,x0+.14,g0,g1],[lx1-.14,lx1-.12,g0,g1],[x0+.12,lx1-.12,g1-.02,g1]])B(roof,m.balustrade,a,b,lt,lt+1.12,c,d);
  for(const[a,b]of[[[x0+.13,lt+1.14,g0],[x0+.13,lt+1.14,g1]],[[lx1-.13,lt+1.14,g0],[lx1-.13,lt+1.14,g1]],[[x0+.13,lt+1.14,g1],[lx1-.13,lt+1.14,g1]]])beam(roof,m.black,a,b,.05);
  for(let i=0;i<=7;i++){const z=g0+(g1-g0)*i/7;for(const x of[x0+.13,lx1-.13])B(roof,m.black,x-.02,x+.02,lt,lt+1.13,z-.02,z+.02);const x=x0+.13+(lx1-x0-.26)*i/7;B(roof,m.black,x-.02,x+.02,lt,lt+1.13,g1-.03,g1+.01);}
  B(roof,m.flat,x0+.2,lx1-.2,lt-.1,lt+.02,c1+.2,g1-.05);B(roof,m.black,x0+2.3,lx1-2.1,lt+2.5,lt+2.62,c1+.5,c1+3.3);B(roof,m.lobby,x0+3.1,x0+4.1,lt,lt+2.1,c1+3.2,c1+3.22);
  for(let i=0;i<=16;i++)B(roof,m.black,x0+4.6+i*.2,x0+4.64+i*.2,lt+.1,lt+2.45,c1+3.2,c1+3.24);
  D.beds=[[3.0,20.6,1.35],[7.3,20.2,1.6],[2.6,16.2,1.1],[7.6,15.6,1.25]];
  for(const[x,z,r]of D.beds){tube(roof,m.white,x,lt+.16,z,r,.42,r,28);tube(roof,m.green,x,lt+.38,z,r-.10,.02,r-.10,28);}
  return{};
};
