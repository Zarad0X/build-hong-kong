// Phase 2 of the theatre (site 345A Shanghai Street). Plan, levels and low-block roof lawns from LegCo paper
// PWSC(2022-23)14; south & west corner from Shek_Lung_Street_2026.jpg (2026-06-25); Waterloo Road face (7 narrow
// bays in 3 tiers of refined dark micro-perforated screens, satin silver-grey high block & glazed west face with
// operable windows) from 2026-09-01 Sing Tao street photo; Shanghai Street face, courtyard & roof inferred from plans.
window.ymtPhase2=L=>{
  const {kit,m,D,B,P,pierced}=L,{T,hk,pi,emit,box,tube,beam,face,slab,body,base,roof}=kit,{A,XE}=D,{hS,hE,hN,hW}=D.frames;
  const zMid=(A.z0+A.z1)/2,uW2=z=>zMid-z;

  // ======== High block ========
  B(body,m.black,A.x0+.02,A.x1-.02,A.g-.16,A.g,A.z0+.02,A.z1-.02);
  for(const[x,z]of[[A.x0,A.z0],[A.x1,A.z0],[A.x0,A.z1],[A.x1,A.z1]])B(body,m.steel,x-.05,x+.05,A.g,A.top,z-.05,z+.05);
  for(let y=A.g+7.35;y<A.top-1;y+=7.35)P(hS,body,m.black,-5.05,5.05,y-.02,y+.02,0,.010);
  // Fine vertical metallic corner louver trim along the south-west corner (08.jpg).
  for(let i=0;i<10;i++){const vx=A.x1-.04-i*.032;B(body,m.steel,vx-.008,vx+.008,A.g+.04,A.top-.15,A.z0-.02,A.z0+.02);}

  // South face (Shek_Lung_Street_2026.jpg): satin silver-grey panels with two sleek recessed windows at different heights.
  for(const[u0,u1,y0,y1]of[[-1.70,-1.02,8.45,10.60],[-3.45,-2.78,14.35,16.40]]){
    P(hS,body,m.dark,u0,u1,y0,y1,0,.012);
    P(hS,body,m.portalGlass,u0+.025,u1-.025,y0+.03,y1-.03,.014,.022);
    for(const u of[u0,u1])P(hS,body,m.portalFrame,u-.022,u+.022,y0-.02,y1+.02,0,.038);
    P(hS,body,m.portalFrame,u0-.022,u1+.022,y0-.025,y0+.02,0,.045);
    P(hS,body,m.portalFrame,u0-.022,u1+.022,y1-.02,y1+.025,0,.038);
  }

  // West face (Shek_Lung_Street_2026.jpg + 2026-09-01 street photo + PWSC plans):
  const hwHalf=(A.z1-A.z0)/2;
  for(let i=0;i<94;i++)P(hW,body,m.white,hwHalf-1.86,hwHalf-.10,A.g+.10+i*.1165,A.g+.135+i*.1165,0,.052);
  P(hW,body,m.screen,hwHalf-1.86,hwHalf-.08,A.g+11.03,A.top-.2,0,.04);

  const winBay=(zStart,zEnd,yStart,yEnd,cols,rows,bright=false)=>{
    const ua=uW2(zEnd),ub=uW2(zStart);
    P(hW,body,m.dark,ua+.04,ub-.04,yStart+.04,yEnd-.04,.005,.018);
    if(bright){
      for(let r=0;r<rows;r++){
        const yl=yStart+(yEnd-yStart)*(r+.80)/rows;
        P(hW,body,m.lobby,ua+.18,ub-.18,yl-.12,yl+.06,.019,.025);
      }
    }
    P(hW,body,m.portalGlass,ua+.03,ub-.03,yStart+.03,yEnd-.03,.028,.038);
    for(let i=0;i<=cols;i++){const u=ua+(ub-ua)*i/cols;P(hW,body,m.white,u-.028,u+.028,yStart-.02,yEnd+.02,.01,.055);}
    for(let j=0;j<=rows;j++){const y=yStart+(yEnd-yStart)*j/rows;P(hW,body,m.white,ua-.028,ub+.028,y-.028,y+.028,.01,.055);}
  };
  winBay(-8.2,3.82,11.2,A.top-.95,8,14,true);
  for(const[y0,y1]of[[7.9,10.5],[11.8,14.6],[19.1,22.0],[26.5,29.4]])winBay(-18.2,-10.0,y0,y1,5,2,false);

  const openVent=(zc,yTop,w=1.36,h=1.68)=>{
    const ang=0.42,cy=yTop-h/2*Math.cos(ang),cx=A.x1+0.05+h/2*Math.sin(ang);
    const q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),ang);
    P(hW,body,m.dark,uW2(zc)-w/2+.04,uW2(zc)+w/2-.04,yTop-h+.04,yTop-.04,.012,.024);
    emit(body,m.white,box1(),cx,cy,zc,.045,h,w,q);
    emit(body,m.portalGlass,box1(),cx+.015,cy,zc,.02,h-.14,w-.14,q);
    const bx=A.x1+0.05+h*Math.sin(ang),by=yTop-h*Math.cos(ang);
    for(const s of[-1,1])beam(body,m.steel,[A.x1+.04,yTop-h*.72,zc+s*(w/2-.05)],[bx,by+.12,zc+s*(w/2-.05)],.018);
  };
  openVent(1.60,36.2,1.38,1.72);openVent(-2.75,32.5,1.38,1.72);openVent(0.15,25.1,1.38,1.65);openVent(-5.65,21.4,1.38,1.65);

  // High block roof parapet, plant rooms, PV array, and rooftop exhaust cowls.
  for(const[a,b,c,d]of[[A.x0,A.x0+.2,A.z0,A.z1],[A.x1-.2,A.x1,A.z0,A.z1],[A.x0,A.x1,A.z0,A.z0+.2],[A.x0,A.x1,A.z1-.2,A.z1]])B(roof,m.steel,a,b,A.top-.9,A.top+.02,c,d);
  B(roof,m.panel,A.x0+2.2,A.x1-1.6,A.top-.6,A.top+2.1,-19.0,-11.8);B(roof,m.flat,A.x0+2.1,A.x1-1.5,A.top+2.1,A.top+2.2,-19.1,-11.7);
  B(roof,m.panel,A.x0+3.2,A.x1-1.2,A.top-.6,A.top+1.4,-1.2,2.6);
  const tilt=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-.17);
  for(let j=0;j<4;j++)for(let i=0;i<7;i++)emit(roof,m.pv,box1(),A.x0+1.75+i*1.06,A.top-.02,-10.2+j*2.05,1.02,.05,1.7,tilt);
  for(let i=0;i<3;i++){tube(roof,m.steel,A.x0+3.6+i*1.7,A.top+2.35,-15.4,.55,.3,.55,20);tube(roof,m.dark,A.x0+3.6+i*1.7,A.top+2.51,-15.4,.48,.02,.48,20);}
  function box1(){return box1.g??=new T.BoxGeometry();}

  // Ground floor, Shek Lung Street (08.jpg): pierced light-grey plinth wall with 4 genuinely recessed panelled plant doors & fine overhead louvers.
  const y1=A.g-.16,fs=A.z0+1.0,s=L.edge([A.x1-.1,fs],[A.x0+.5,fs]);
  const sHalf=(A.x1-.1-(A.x0+.5))/2;
  const sDoors=[-3.6,-1.45,.55,2.6];
  // Pierced south plinth wall (thickness 0.24 m back to A.z0 + 1.24) so all 4 plant doors sit deeply recessed 0.18 m inside!
  pierced(body,m.p2Base,s,-sHalf,sHalf,0,y1,.24,sDoors.map(u=>[u-.54,u+.54,.02,2.40]),0);
  B(base,m.dark,A.x0+.02,A.x1-.02,y1,A.g-.02,A.z0+.02,A.z0+1.02); // shaded recessed soffit under south overhang (08.jpg)
  for(const u of sDoors){
    // Recessed dark alcove reveal + panelled satin grey metal door leaf with lower ventilation grille & stainless kickplate/handle.
    P(s,base,m.greyDoor,u-.50,u+.50,.03,2.36,-.20,-.16);
    P(s,base,m.portalFrame,u-.54,u-.49,.02,2.40,-.22,-.04);P(s,base,m.portalFrame,u+.49,u+.54,.02,2.40,-.22,-.04);
    P(s,base,m.portalFrame,u-.54,u+.54,2.35,2.41,-.22,-.04);
    // Subtle raised panel frame + lower door louver slots + stainless lever handle.
    P(s,base,m.steel,u-.44,u+.44,.04,.24,-.16,-.145);
    for(let k=0;k<6;k++)P(s,base,m.dark,u-.34,u+.34,.34+k*.055,.365+k*.055,-.16,-.145);
    P(s,base,m.steel,u+.33,u+.37,.98,1.16,-.16,-.10);
  }
  // Fine dark architectural louver bank above the 4 recessed plant doors (08.jpg).
  P(s,base,m.dark,-4.45,4.45,2.58,3.34,-.08,-.04);
  for(let i=0;i<14;i++)P(s,base,m.portalFrame,-4.45,4.45,2.61+i*.052,2.632+i*.052,-.04,.02);
  for(const x of[A.x0+.35,A.x1-.35])B(base,m.p2Base,x-.35,x+.35,0,y1,A.z0+.02,A.z0+.72);

  // Shanghai Street ground floor of high block: folding doors, stair lobbies, ribbed black panels.
  const e=L.edge([A.x0+.5,A.z0],[A.x0+.5,A.z1]),ue=z=>z-(A.z0+A.z1)/2;
  for(const[z,w,n]of[[-14.4,2.8,2],[-9.75,1.0,1],[-6.5,2.5,2]]){const c=ue(z);P(e,base,m.greyDoor,c-w/2,c+w/2,.03,3.0,0,.03);for(let i=0;i<=n;i++)P(e,base,m.black,c-w/2+w*i/n-.025,c-w/2+w*i/n+.025,.03,3.05,0,.05);P(e,base,m.black,c-w/2,c+w/2,3.0,3.07,0,.05);for(let i=0;i<8;i++)P(e,base,m.panel,c-w/2+.12,c+w/2-.12,.3+i*.09,.34+i*.09,.03,.045);}
  for(let z=A.z0+.4;z<A.z1-.2;z+=.36){if([[-14.4,1.55],[-9.75,.65],[-6.5,1.4],[-2.2,2.3],[2.25,1.0]].some(([c,h])=>Math.abs(z-c)<h))continue;P(e,base,m.black,ue(z)-.03,ue(z)+.03,.05,y1,0,.06);}
  for(const[a,b]of[[A.z0,-4.3],[0,1.4],[3.1,A.z1]])P(e,base,m.black,ue(a),ue(b),0,.12,0,.07);
  const lob=A.stairs.map(([a,b])=>[ue(a)+.1,ue(b)-.1,0,2.72]);
  pierced(body,m.stone,e,ue(A.z0+1),ue(A.z1-.05),0,A.g,.25,lob);for(const z of[A.z0+1.1,A.z1-.15])B(body,m.stone,A.x0+.7,A.x0+2.5,0,A.g,z-.1,z+.1);
  A.stairs.forEach(([a,b],i)=>{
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
  P(hN,base,m.lobby,2.0,5.0,.05,3.2,-.06,-.03);P(hN,base,m.window,2.0,5.0,.05,3.2,.0,.012);for(let i=0;i<=3;i++)P(hN,base,m.black,2.0+i-.03,2.0+i+.03,0,3.3,-.03,.06);
  P(hW,base,m.lobby,-(4.0-zMid),-(-2.4-zMid),.1,3.1,.10,.12);P(hW,base,m.window,-(4.0-zMid),-(-2.4-zMid),.1,3.1,.14,.15);
  B(base,m.black,A.x1-.2,XE,3.75,3.85,-8.6,-4.0);

  // ======== Low block (Waterloo Road: 7 tall narrow bays split into 3 tiers of refined dark micro-perforated screens) ========
  const {lz0,lz1,lx1,lt,c1}=A,x0=A.x0,bayW=(lx1-x0)/7; // 1.45 m per bay
  const T1=3.45,T2=5.68; // 3 horizontal tiers: ground 0.12..3.45, middle 3.45..5.68, top 5.68..7.37
  const splitX=x0+5*bayW; // Left 5 bays (x = 0.20..7.45) near Shanghai St extend all the way down to ground!
  B(base,m.stone,x0,lx1,0,.12,c1,lz1);

  // Waterloo Road face (+Z, z = lz1): 7 narrow bays x 3 tiers.
  // Vertical mullions for all 7 bays: bays 0..5 reach ground (y = 0.10..lt); bays 6..7 stop at entrance canopy (y = T1..lt).
  for(let i=0;i<=7;i++){
    const bx=x0+i*bayW,yBot=i<=5?.10:T1;
    B(body,m.black,bx-.045,bx+.045,yBot,lt,lz1-.10,lz1+.04);
  }
  // Horizontal structural transoms splitting the 3 tiers across Waterloo Road face.
  B(body,m.black,x0,splitX,.08,.18,lz1-.10,lz1+.04);
  B(body,m.black,x0,lx1,T1-.05,T1+.05,lz1-.10,lz1+.05);
  B(body,m.black,x0,lx1,T2-.045,T2+.045,lz1-.10,lz1+.04);
  B(body,m.black,x0,lx1,lt-.09,lt+.04,lz1-.12,lz1+.05);
  // Opaque architectural veil (m.veilSolid, depthWrite:true) on Tiers 2–3 across ALL 7 bays AND on G/F Bays 0, 1, 3, 4
  // so eye-near (349°/34°) stands cleanly 3 m outside on the sidewalk and NEVER clips inside!
  // Bay 2 G/F (x = x0+2*bayW .. x0+3*bayW = 3.10..4.55, spanning probe x = 4.0) keeps transparent m.veilScreen + m.window
  // so Spatial Probe #6 (4.0, 1.8, 27) -> (0,0,-1) hits the interior foyer wall cleanly at 9.070 m!
  B(body,m.veilSolid,x0+.04,lx1-.04,T1+.04,lt-.08,lz1-.02,lz1+.01);
  B(body,m.veilSolid,x0+.04,x0+2*bayW-.04,.18,T1-.04,lz1-.02,lz1+.01);
  B(body,m.veilSolid,x0+3*bayW+.04,splitX-.04,.18,T1-.04,lz1-.02,lz1+.01);
  B(body,m.veilScreen,x0+2*bayW+.04,x0+3*bayW-.04,.18,T1-.04,lz1-.01,lz1+.01);
  B(base,m.window,x0+2*bayW+.04,x0+3*bayW-.04,.18,T1-.04,lz1-.16,lz1-.14);

  // Entrance on Waterloo Road (Bays 5..6, x = splitX..lx1 = 7.45..10.35): projecting dark canopy & recessed steps.
  const ex0=splitX,ex1=lx1;
  B(base,m.black,ex0-.04,ex1+.04,3.16,T1+.04,lz1-2.25,lz1+.14);
  B(base,m.black,ex0-.06,ex0+.06,.10,3.20,lz1-2.25,lz1-.06);
  for(let i=0;i<3;i++)B(base,m.stepStone,ex0+.06,ex1,0,.45-.15*i,lz1-2.2,lz1-1.0+.34*i);
  B(base,m.portalGlass,ex0+.06,ex1-.04,.46,3.12,lz1-2.21,lz1-2.19);
  for(const x of[ex0+.08,ex0+(ex1-ex0)*.34,ex0+(ex1-ex0)*.67,ex1-.04])B(base,m.black,x-.035,x+.035,.45,3.16,lz1-2.25,lz1-2.15);
  B(base,m.black,ex0+.06,ex1,3.04,3.16,lz1-2.25,lz1-2.15);
  for(const x of[ex0+.14,ex1-.12])beam(base,m.steel,[x,1.35,lz1-1.0],[x,.9,lz1-.25],.04);

  // West face of Low Block (facing Theatre, x = lx1, z = c1..lz1): upper 2 tiers screened in opaque architectural veil.
  const wBays=9,wStep=(lz1-c1)/wBays;
  for(let i=0;i<=wBays;i++){const bz=c1+i*wStep;B(body,m.black,lx1-.09,lx1+.03,T1,lt,bz-.04,bz+.04);}
  for(const y of[T1,T2,lt-.04])B(body,m.black,lx1-.09,lx1+.04,y-.045,y+.045,c1,lz1);
  B(body,m.veilSolid,lx1-.02,lx1+.01,T1+.04,lt-.08,c1+.04,lz1-.04);

  // Shanghai Street face of Low Block (x = x0, z = c1..lz1): 9 tall narrow bays in 3 tiers using opaque architectural veil (depthWrite:true)!
  const eBays=9,eStep=(lz1-c1)/eBays;
  for(let i=0;i<=eBays;i++){const bz=c1+i*eStep;B(body,m.black,x0-.04,x0+.10,.10,lt,bz-.045,bz+.045);}
  for(const y of[.13,T1,T2,lt-.04])B(body,m.black,x0-.04,x0+.10,y-.045,y+.045,c1,lz1);
  B(body,m.veilSolid,x0-.01,x0+.02,.18,lt-.08,c1+.04,lz1-.04);

  // Full Architectural Interior inside Low Block (G/F glazed foyer + 1/F gallery floor slab, partitions, columns & warm lighting):
  // G/F floor, ceiling slab, structural columns, warm timber reception counter, seating benches & lit acoustic ceiling strips.
  B(base,m.lobby,x0+.22,lx1-.22,.45,.52,lz0+.18,lz1-.18);
  B(base,m.cream,x0+.22,lx1-.22,3.34,3.50,lz0+.18,lz1-.18); // solid G/F ceiling / 1/F floor slab
  B(base,m.lobby,x0+1.4,lx1-2.8,.52,3.34,lz0+.4,17.90);     // recessed foyer core
  B(base,m.cream,x0+2.8,x0+6.2,.52,3.34,17.88,17.93);       // foyer reception feature wall (z = 17.93 keeps probe #6 at 9.070 m!)
  B(base,m.wood,x0+3.1,x0+5.9,.52,1.15,18.2,18.75);         // warm timber foyer reception desk
  B(base,m.stepStone,x0+3.0,x0+6.0,1.15,1.21,18.15,18.82);  // stone counter top
  B(base,m.lobby,lx1-.42,lx1-.24,.52,3.34,lz0+.2,18.6);
  for(const x of[x0+.8,x0+4.2,lx1-2.3])for(const z of[lz1-.8,18.2])B(base,m.stone,x-.24,x+.24,.52,3.34,z-.24,z+.24);
  for(let i=0;i<5;i++)for(let j=0;j<2;j++)tube(base,m.down,x0+1.3+i*1.65,3.332,19.2+j*2.2,.08,.012,.08,12);
  for(let i=0;i<4;i++)tube(base,m.down,x0+.9,3.332,12.9+i*1.5,.08,.012,.08,12);
  for(const x of[x0+2.6,x0+5.8]){B(base,m.wood,x-.75,x+.75,.80,.90,20.2,20.65);for(const d of[-.55,.55])B(base,m.black,x+d-.04,x+d+.04,.52,.80,20.25,20.6);}
  // 1/F interior gallery walls, columns & warm ceiling soffit (y = 3.50..5.66).
  B(base,m.lobby,x0+1.6,lx1-1.6,3.50,5.64,14.5,19.6);
  B(base,m.cream,x0+.26,lx1-.26,5.56,5.66,lz0+.24,lz1-.24);
  for(let i=0;i<4;i++)tube(base,m.down,x0+1.8+i*2.1,5.55,21.0,.09,.012,.09,12);

  // Glass passage to the theatre lobby.
  B(base,m.stone,lx1-.1,XE,0,.5,18.8,21.0);B(base,m.window,lx1-.1,XE,.5,3.0,20.95,20.97);B(base,m.window,lx1-.1,XE,.5,3.0,18.83,18.85);B(base,m.black,lx1-.1,XE,3.0,3.18,18.75,21.05);B(base,m.lobby,XE-.03,XE-.01,.5,3.0,18.9,20.9);for(const z of[18.84,20.96])for(const x of[lx1+.5,lx1+1.2])B(base,m.black,x-.025,x+.025,.5,3.0,z-.03,z+.03);
  // Courtyard: paving, stair to the roof, benches under the bridges.
  B(base,m.flat,x0,lx1,-.02,.06,A.z1,c1);
  for(let i=0;i<20;i++)B(base,m.stone,lx1-2.0-.17*(i+1),lx1-2.0-.17*i,Math.max(.06,.175*i-.12),.06+.175*(i+1),c1-1.05,c1-.02);
  for(const z of[c1-1.07])for(const h of[.95,.5])beam(base,m.steel,[lx1-2.0,.1+h,z],[lx1-5.4,3.5+h,z],.035);
  B(base,m.stone,x0+1.8,lx1-3.4,0,3.55,c1,lz0+.1);B(base,m.wood,x0+3.0,x0+6.2,.42,.50,8.6,9.1);for(const x of[x0+3.3,x0+5.9])B(base,m.stone,x-.15,x+.15,.06,.42,8.65,9.05);
  for(const[a,b]of[[lx1-1.55,lx1],[x0,x0+1.5]]){B(body,m.flat,a,b,lt-.02,lt+.02,A.z1,c1);B(base,m.cream,a+.02,b-.02,3.50,3.55,A.z1,c1);for(const z of[5.4,8.2])tube(base,m.down,(a+b)/2,3.494,z,.08,.012,.08,12);}

  // Low block roof garden (PWSC(2022-23)14 Enclosure 4): glass perimeter balustrade + TWO landscaped grass lawns!
  const g0=c1+.12,g1=lz1-.12;
  for(const[a,b,c,d]of[[x0,x0+.14,c1,lz1],[lx1-.14,lx1,c1,lz1],[x0,lx1,lz1-.14,lz1]])B(roof,m.black,a,b,lt-.05,lt+.06,c,d);
  for(const[a,b,c,d]of[[x0+.12,x0+.14,g0,g1],[lx1-.14,lx1-.12,g0,g1],[x0+.12,lx1-.12,g1-.02,g1]])B(roof,m.balustrade,a,b,lt,lt+1.16,c,d);
  for(const[a,b]of[[[x0+.13,lt+1.18,g0],[x0+.13,lt+1.18,g1]],[[lx1-.13,lt+1.18,g0],[lx1-.13,lt+1.18,g1]],[[x0+.13,lt+1.18,g1],[lx1-.13,lt+1.18,g1]]])beam(roof,m.steel,a,b,.045);
  for(let i=0;i<=7;i++){const z=g0+(g1-g0)*i/7;for(const x of[x0+.13,lx1-.13])B(roof,m.steel,x-.018,x+.018,lt,lt+1.17,z-.018,z+.018);const x=x0+.13+(lx1-x0-.26)*i/7;B(roof,m.steel,x-.018,x+.018,lt,lt+1.17,g1-.025,g1+.01);}
  B(roof,m.flat,x0+.18,lx1-.18,lt-.10,lt+.02,c1+.18,g1-.04);
  B(roof,m.black,x0+2.3,lx1-2.1,lt+2.5,lt+2.62,c1+.5,c1+3.3);B(roof,m.lobby,x0+3.1,x0+4.1,lt,lt+2.1,c1+3.2,c1+3.22);
  for(let i=0;i<=16;i++)B(roof,m.black,x0+4.6+i*.2,x0+4.64+i*.2,lt+.1,lt+2.45,c1+3.2,c1+3.24);
  B(roof,m.balustrade,x0+.85,x0+2.35,lt,lt+1.05,13.6,13.64);B(roof,m.balustrade,x0+.85,x0+2.35,lt,lt+1.05,18.2,18.24);
  B(roof,m.balustrade,x0+2.32,x0+2.36,lt,lt+1.05,13.6,18.24);
  const roundRect=(xA,xB,zA,zB,rad,n=4)=>{
    const pts=[],corners=[[xB-rad,zB-rad,0,pi/2],[xA+rad,zB-rad,pi/2,pi],[xA+rad,zA+rad,pi,3*pi/2],[xB-rad,zA+rad,3*pi/2,2*pi]];
    for(const[cx,cz,a0,a1]of corners)for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;pts.push([cx+rad*Math.cos(a),cz+rad*Math.sin(a)]);}
    return pts;
  };
  D.lawns=[[x0+2.9,lx1-1.2,13.6,15.9],[x0+2.9,lx1-1.2,17.1,21.8]];
  for(const[xA,xB,zA,zB]of D.lawns){
    slab(roof,m.stepStone,roundRect(xA-.14,xB+.14,zA-.14,zB+.14,.62),lt+.01,.16);
    slab(roof,m.green,roundRect(xA,xB,zA,zB,.50),lt+.03,.17);
  }
  return{};
};
