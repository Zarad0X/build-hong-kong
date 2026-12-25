// Red Brick House, close: flat arches, ironwork with crosses and rings, blinds, sashes and shutters, plank
// doors, roll tiles, toothed gable stones, pipes with their hoppers, the office sign.
window.ymtRedHouse=L=>{
  const {kit,m,D,B,P,sheet}=L,{T,hk,pi,emit,box,tube,beam,face,body,base,roof}=kit,{R}=D,{rW,rE,rN,rS,rI}=D.frames;
  const arch=window.ymtBrickArch(T),hopper=window.ymtRainHopper(T);
  const iron=m.iron=kit.mat(0x7b8985,.6,.25);
  const cube=new T.BoxGeometry();
  // A box turned in the plane of a wall: roll about its outward axis.
  const roll=new T.Quaternion(),yaw=new T.Quaternion(),Yax=new T.Vector3(0,1,0),Zax=new T.Vector3(0,0,1);
  const turned=(g,mt,e,u,y,t,w,h,d,a)=>{yaw.setFromAxisAngle(Yax,e.r);roll.setFromAxisAngle(Zax,a);emit(g,mt,cube,...e.pt(u,y,t),w,h,d,yaw.clone().multiply(roll));};
  const mids=[0,1,2,3,4].map(i=>(R.PIER[i]+R.PIER[i+1])/2),uz=z=>R.Z-z;
  const span=(x,y,z,k,h,turn)=>{emit(body,m.brick,arch.wall,x,y,z,k,h,1,turn);emit(body,m.arch,arch.ring,x,y,z,k,h,1,turn);emit(body,m.arch,arch.label,x,y,z,k,h,1,turn);};
  for(const z of mids)span(R.W,5.90,z,1,1,pi/2);
  span(R.W-1.17,5.90,R.N,.82,1,0);span(R.W-1.17,5.90,R.S,.82,1,pi);
  // Pointed granite stones between the arches; plain blocks at the two corners.
  for(let i=1;i<5;i++)emit(body,m.granite,arch.stone,R.W,5.90,R.PIER[i],1,1,1,pi/2);
  for(const[z,s]of[[R.N,1],[R.S,-1]]){B(body,m.granite,R.W-.40,R.W+.014,5.73,6.12,z-s*.56,z+s*.014);emit(body,m.granite,arch.stone,R.W-R.v-.08,5.90,z,1,1,1,s>0?0:pi);}
  // Bricks set out in steps under the eaves.
  for(const e of[rW,rE])for(let i=0;i<54;i++){const u=-(R.N-R.S)/2+.12+i*.2265;P(e,body,m.brick,u,u+.112,6.70,6.775,0,.045);}

  // Rail between the piers: crosses and rings between uprights; a curved louvred blind in the head of each arch.
  const rail=(e,u,w,n)=>{
    const t=-.20,y0=R.g+.10,y1=4.58,p=w/n;for(let i=1;i<n;i++)P(e,body,iron,u-w/2+i*p+.05,u-w/2+i*p+.07,y0,y1,t-.01,t+.01);
    for(const y of[y0+.04,y1-.06])P(e,body,iron,u-w/2,u+w/2,y-.018,y+.018,t-.02,t+.02);
    for(let i=0;i<=n;i++)P(e,body,iron,u-w/2+i*p-.014,u-w/2+i*p+.014,y0,y1,t-.014,t+.014);
    for(let i=0;i<n;i++){const c=u-w/2+(i+.5)*p,yc=(y0+y1)/2-.01,h=y1-y0-.10,l=Math.hypot(p,h);
      for(const s of[-1,1])turned(body,iron,e,c,yc,t,l-.03,.018,.018,s*Math.atan2(h,p));
      for(let k=0;k<8;k++){const a=2*pi*(k+.5)/8;turned(body,iron,e,c+.044*Math.cos(a),yc+.044*Math.sin(a),t+.006,.038,.015,.02,a+pi/2);}}
  };
  const blind=(e,u,w)=>{for(let i=0;i<8;i++){const y=5.90+i*.047,r=arch.R,dy=y+.036-5.90-arch.YC,half=Math.min(1,w/1.83)*Math.sqrt(Math.max(.002,r*r-dy*dy));P(e,body,m.wood,u-half,u+half,y,y+.035,-.34,-.29);}P(e,body,m.wood,u-w/2,u+w/2,5.70,5.90,-.36,-.29);for(let i=0;i<4;i++)P(e,body,m.dark,u-w/2+.02,u+w/2-.02,5.725+i*.045,5.735+i*.045,-.29,-.283);};
  for(const z of mids){rail(rW,uz(z),1.82,3);blind(rW,uz(z),1.82);}
  const un=R.H-1.17;rail(rN,un,1.48,2);blind(rN,un,1.48);rail(rS,-un,1.48,2);blind(rS,-un,1.48);
  // Verandah ceiling joists, doors with panels.
  for(let z=R.S+.7;z<R.N-.5;z+=.62)B(body,m.wood,R.back,R.W-.46,R.e-.46,R.e-.32,z-.045,z+.045);
  for(const u of R.inner){P(rI,body,m.sash,u-.58,u-.52,R.g+.06,R.g+2.42,-.2,.02);P(rI,body,m.sash,u+.52,u+.58,R.g+.06,R.g+2.42,-.2,.02);P(rI,body,m.sash,u-.58,u+.58,R.g+2.35,R.g+2.43,-.2,.02);P(rI,body,m.black,u-.006,u+.006,R.g+.06,R.g+2.35,-.17,-.165);}

  // Window and door openings: granite lintel and sill, flush relieving arch, and what fills each hole.
  function fit(e,[u,y,w,h,kind]){
    const top=y+h,T0=-.42;
    if(kind==="arch"){                                               // a wide door under a flat brick arch (February 2012, March 2020)
      const k=w/1.83,s=top-.34,p=e.pt(u,s,0);emit(body,m.brick,arch.wall,...p,k,.85,1,e.r);emit(body,m.arch,arch.ring,...p,k,.85,1,e.r);emit(body,m.arch,arch.label,...p,k,.85,1,e.r);
      P(e,base,m.wood,u-w/2,u+w/2,y,top,-.30,-.24);P(e,base,m.black,u-.008,u+.008,y,top,-.24,-.235);for(const q of[-1,1])for(const yy of[.45,1.55])P(e,base,m.black,u+q*w/4-w/4+.05,u+q*w/4+w/4-.05,yy-.035,yy+.035,-.24,-.225);
      P(e,base,m.steel,u+.06,u+.09,1.0,1.2,-.24,-.19);return;}
    P(e,body,m.granite,u-w/2-.20,u+w/2+.20,top,top+.24,-.30,.025);
    if(!/door|gate/.test(kind))P(e,body,m.granite,u-w/2-.14,u+w/2+.14,y-.14,y,-.30,.07);
    if(kind!=="gate"){const N=Math.round((w+.46)/.082),r=(w+.46)/2/Math.sin(.46);for(let k=0;k<N;k++){const a=((k+.5)/N-.5)*.92;turned(body,m.arch,e,u+r*Math.sin(a),top+.36-r*Math.cos(.46)+r*Math.cos(a),-.033,.92*r/N-.003,.215,.072,-a);}}
    const x=(a,b,c,d,t0,t1,mt=m.sash)=>P(e,body,mt,a,b,c,d,t0,t1);
    if(kind==="sash"||kind==="shut"){
      if(kind==="sash"){
        x(u-w/2,u-w/2+.07,y,top,-.26,-.16);x(u+w/2-.07,u+w/2,y,top,-.26,-.16);x(u-w/2,u+w/2,top-.07,top,-.26,-.16);x(u-w/2,u+w/2,y,y+.09,-.26,-.14);
        x(u-.045,u+.045,y,top,-.25,-.15);for(const s of[-1,1]){const c=u+s*(w/4-.005);x(c-.012,c+.012,y+.08,top-.06,-.23,-.18);for(let k=1;k<4;k++)x(c-w/4+.04,c+w/4-.04,y+.05+(h-.1)*k/4-.012,y+.05+(h-.1)*k/4+.012,-.23,-.18);}
        P(e,body,m.window,u-w/2+.05,u+w/2-.05,y+.05,top-.05,-.21,-.205);
      }
      // Dark louvred shutters: folded back on the south and east; none on the north in 2024; closed on its ground floor.
      const leaf=(c,half,t)=>{for(const q of[-1,1])P(e,body,m.wood,c+q*(half-.035)-.035,c+q*(half-.035)+.035,y+.02,top-.02,t,t+.045);for(const yy of[y+.02,y+h/2-.05,top-.10])P(e,body,m.wood,c-half,c+half,yy,yy+.09,t,t+.045);
        for(let i=0;i<16;i++){const yy=y+.13+i*(h-.24)/16;if(Math.abs(yy-y-h/2)<.07)continue;P(e,body,m.wood,c-half+.06,c+half-.06,yy,yy+.052,t+.008,t+.032);}};
      if(kind==="shut")for(const s of[-1,1])leaf(u+s*w/4,w/4-.004,-.20);
      else if(e!==rN)for(const s of[-1,1])leaf(u+s*(w/2+w/4+.03),w/4,.02);
      return;
    }
    if(kind==="barred"){
      P(e,body,m.dark,u-w/2,u+w/2,y,top,T0,-.34);
      const n=Math.round(w/.13);for(let i=0;i<n;i++)P(e,body,m.black,u-w/2+(i+.5)*w/n-.011,u-w/2+(i+.5)*w/n+.011,y,top,-.12,-.098);
      for(const yy of[y+.10,y+h/2,top-.10])P(e,body,m.black,u-w/2,u+w/2,yy-.02,yy+.02,-.10,-.092);return;
    }
    if(kind==="gate"){P(e,base,m.wood,u-w/2,u+w/2,y,top,-.42,-.37);for(let i=0;i<8;i++)P(e,base,m.black,u-w/2+.06+i*(w-.12)/7-.01,u-w/2+.06+i*(w-.12)/7+.01,y,top,-.06,-.04);for(const yy of[.3,1.2,2.1])P(e,base,m.black,u-w/2,u+w/2,yy-.02,yy+.02,-.055,-.035);return;}
    P(e,base,m.wood,u-w/2,u+w/2,y,top,-.20,-.14);for(const s of[-1,1])P(e,base,m.granite,u+s*(w/2+.05)-.05,u+s*(w/2+.05)+.05,0,.22,-.2,.02);
    for(const yy of[.35,1.25,2.05])P(e,base,m.black,u-w/2+.04,u+w/2-.04,yy-.035,yy+.035,-.14,-.13);P(e,base,m.steel,u+w/2-.14,u+w/2-.11,1.0,1.18,-.14,-.09);
  }
  for(const[e,k]of[[rW,"W"],[rN,"N"],[rS,"S"],[rE,"E"]])for(const o of R.open[k])fit(e,o);
  // The barred leaf of the office door stands open, against the brick between the two doors (5 August 2013).
  for(let i=0;i<9;i++)P(rE,base,m.black,-1.62+i*.114-.010,-1.62+i*.114+.010,.05,2.42,.055,.075);for(const y of[.10,.85,1.60,2.38])P(rE,base,m.black,-1.63,-.70,y-.018,y+.018,.05,.08);
  // A small brass plate between the door and the verandah wall (3 July 2024); its words cannot be read there.
  P(rN,base,m.brass,2.52,2.96,1.72,2.04,0,.025);
  // White meter doors at the foot of the south wall, plaques.
  P(rS,base,m.granite,-3.52,-2.58,.10,.84,-.02,.02);for(const u of[-3.27,-2.83])P(rS,base,m.greyDoor,u-.20,u+.20,.16,.78,.02,.035);

  // Gable stones: granite blocks toothed into the brick under the raking coping; a small vent.
  const rise=(R.r-R.e)/R.H;
  const yr=u=>R.e+(R.H-Math.abs(u))*rise+.03;
  for(const e of[rN,rS])for(const s of[-1,1])for(let i=0;i<9;i++){const a=s*(R.H-.10-i*.50),b=s*(R.H-.10-(i+1)*.50+.03),y=yr(a)-.05;for(const[p,q]of[[.014,m.granite]])face(body,q,e.pt(a,y,p),e.pt(b,y,p),e.pt(b,yr(b),p),e.pt(a,yr(a),p));face(body,m.granite,e.pt(a,y,.014),e.pt(b,y,.014),e.pt(b,y,-.01),e.pt(a,y,-.01));face(body,m.granite,e.pt(b,y,.014),e.pt(b,yr(b),.014),e.pt(b,yr(b),-.01),e.pt(b,y,-.01));}
  // Roll tiles: half pipes down both slopes, pale end caps, gutter.
  const roll2=halfPipe(T);
  const rs=(R.r-R.e+.04)/(R.H+.30),run=R.H+.34,len=Math.hypot(run,run*rs),n=46;
  for(const s of[-1,1])for(let i=0;i<=n;i++){
    const z=R.S+.50+(R.N-R.S-1.0)*i/n,x=R.C+s*run/2,y=R.y(x)+.085,q=new T.Quaternion().setFromAxisAngle(Zax,-s*Math.atan(rs));
    emit(roof,m.tileRoll,roll2,x,y,z,len,.062,.066,q);
    const xe=R.C+s*(run+.004);emit(roof,m.capTile??=kit.mat(0x9a5448,.85,0),kitDisc(),xe,R.y(xe)+.10,z,1,1,1,s>0?pi/2:-pi/2);
  }
  function kitDisc(){return kitDisc.g??=new T.CircleGeometry(.07,10);}
  for(const s of[-1,1]){const x=R.C+s*(R.H+.33);B(roof,m.pipe,x-.055,x+.055,R.e-.16,R.e-.06,R.S+.42,R.N-.42);}
  for(let i=0;i<34;i++)emit(roof,m.tileRoll,ridge(),R.C,R.r+.14,R.S+.56+i*(R.N-R.S-1.1)/33,.17,.10,.37,0);
  function ridge(){if(ridge.g)return ridge.g;const g=new T.CylinderGeometry(1,1,1,10,1,true,-pi/2,pi);g.rotateX(pi/2);g.rotateZ(pi);return ridge.g=g;}

  // Grey iron pipes: two on the street, two at the back, one by each end of the south gable.
  const pipe=(e,u,y0,y1,heads,r=.05)=>{const[x,,z]=e.pt(u,0,.12);tube(body,m.pipe,x,(y0+y1)/2,z,r,y1-y0,r,14);for(let y=y0+.35;y<y1;y+=1.45){tube(body,m.pipe,x,y,z,r+.018,.07,r+.018,14);P(e,body,m.pipe,u-.075,u+.075,y-.02,y+.02,0,.1);}
    for(const h of heads){const p=e.pt(u,h,0);emit(body,m.pipe,hopper,...p,1,1,1,e.r);}};
  pipe(rW,uz(-13.31),.02,6.84,[6.82,3.48]);pipe(rW,uz(-20.30),.02,6.84,[6.82,3.48]);
  pipe(rE,-3.65,.02,6.84,[6.72,3.02]);pipe(rE,5.2,.02,6.84,[6.72]);
  pipe(rS,3.98,.02,8.3,[]);pipe(rS,-3.80,.02,3.05,[],.045);
  // The office sign beside the middle door (photograph of 5 August 2013).
  P(rE,base,m.black,.62,1.40,1.42,1.76,0,.03);
  sheet(base,rE,1.01,1.59,.034,.76,.32,(c,W,H)=>{c.fillStyle="#1d1a17";c.fillRect(0,0,W,H);c.fillStyle="#c9b27a";c.textAlign="center";c.textBaseline="middle";c.font='500 62px "Noto Serif TC","Songti TC",serif';c.fillText("油麻地戲院辦事處",W/2,H*.38,W*.9);c.font='500 25px Georgia,serif';c.fillText("Administration Office of Yau Ma Tei Theatre",W/2,H*.72,W*.9);});
  // Panels sunk in the yard wall, with a sloping foot.
  for(const z of[-4.55,-2.80])for(const s of[-1,1]){const x=-18.18+s*.17;for(const[a,b,y0,y1]of[[z-.80,z+.80,1.62,1.70],[z-.80,z-.72,.45,1.70],[z+.72,z+.80,.45,1.70]])B(body,m.brick,x-.03,x+.045*s+.0,y0,y1,a,b);
    }
  // Its foot stands out in five courses and is closed by one row of large sloping bricks, right along the wall.
  for(const s of[-1,1]){const x=-18.18+s*.165,o=x+s*.13,a=-5.42,b=-1.93;B(body,m.brick,Math.min(x,o),Math.max(x,o),0,.375,a,b);const q=[[o,.375,a],[o,.375,b],[x,.555,b],[x,.555,a]];face(body,m.brick,...q);face(body,m.brick,...q.slice().reverse());for(const z of[a,b])for(const r of[1,-1]){const t=[[o,.375,z],[x,.375,z],[x,.555,z]];if(r<0)t.reverse();face(body,m.brick,...t);}}
  for(const z of[-10.2,-1.80])B(body,m.brick,-18.18-.21,-18.18+.21,1.72,1.80,z-.02,z+.02);
  function halfPipe(T){const g=new T.CylinderGeometry(1,1,1,8,1,true,-pi/2,pi),p=g.attributes.position;
    // Axis along x, open side down.
    for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i);p.setXYZ(i,b,c,a);}g.computeVertexNormals();return g;}
  return{};
};
