// Red Brick House, close: shallow segmental brick arches (19.jpg, 42.jpg), 4-bay pure X-cross ironwork on Shanghai St
// (2-bay X-with-rings on N/S gable ends), shaded dark verandah inner doors, differentiated north ground floor (07.jpg),
// thin smooth granite gable verge coping with fine brick dentils (no chunky stair-teeth!), rectangular Victorian cast-iron
// rainwater hoppers (no extra mid-level north west-facade hopper!), office sign, bronze plaque & crisp NW dwarf yard wall.
window.ymtRedHouse=L=>{
  const {kit,m,D,B,P,sheet}=L,{T,hk,pi,emit,box,tube,beam,face,body,base,roof}=kit,{R}=D,{rW,rE,rN,rS,rI}=D.frames;
  const arch=window.ymtBrickArch(T),hopper=window.ymtRainHopper(T);
  const iron=m.iron=kit.mat(0x4a5e5a,.6,.25);
  const cube=new T.BoxGeometry();
  const roll=new T.Quaternion(),yaw=new T.Quaternion(),Yax=new T.Vector3(0,1,0),Zax=new T.Vector3(0,0,1);
  const turned=(g,mt,e,u,y,t,w,h,d,a)=>{yaw.setFromAxisAngle(Yax,e.r);roll.setFromAxisAngle(Zax,a);emit(g,mt,cube,...e.pt(u,y,t),w,h,d,yaw.clone().multiply(roll));};
  const mids=[0,1,2,3,4].map(i=>(R.PIER[i]+R.PIER[i+1])/2),uz=z=>R.Z-z;
  // Shallow segmental arches seated cleanly on slimmer granite springers at y = 6.08 (19.jpg, 42.jpg).
  for(const z of mids)emit(body,m.brick,arch,R.W,6.08,z,1,1,1,pi/2);
  emit(body,m.brick,arch,R.W-1.17,6.08,R.N,.82,1,1,0);emit(body,m.brick,arch,R.W-1.17,6.08,R.S,.82,1,1,pi);

  // Verandah cast-iron railings: 4-panel pure X-crosses (NO rings!) on Shanghai St west facade (19.jpg, 42.jpg);
  // 2-panel X-with-ring ONLY on narrow North & South gable end arches (03.jpg, 07.jpg, 46.jpg).
  const rail=(e,u,w,n,rings=true)=>{
    const t=-.20,y0=R.g+.08,y1=4.58,p=w/n;
    for(const y of[y0+.04,y1-.05])P(e,body,iron,u-w/2,u+w/2,y-.016,y+.016,t-.018,t+.018);
    for(let i=0;i<=n;i++)P(e,body,iron,u-w/2+i*p-.013,u-w/2+i*p+.013,y0,y1,t-.013,t+.013);
    for(let i=0;i<n;i++){
      const c=u-w/2+(i+.5)*p,yc=(y0+y1)/2-.005,h=y1-y0-.09,l=Math.hypot(p,h);
      for(const s of[-1,1])turned(body,iron,e,c,yc,t,l-.025,.016,.016,s*Math.atan2(h,p));
      if(rings)for(let k=0;k<10;k++){const a=2*pi*(k+.5)/10;turned(body,iron,e,c+.105*Math.cos(a),yc+.105*Math.sin(a),t+.004,.074,.018,.020,a+pi/2);}
    }
  };
  // Shallow curved slatted blind tucked cleanly inside each shallow segmental arch head (y = 5.96..6.34).
  const blind=(e,u,w)=>{
    for(let i=0;i<7;i++){const y=6.08+i*.036,half=w/2*Math.sqrt(Math.max(.02,1-((y-6.08)/.28)**1.6));P(e,body,m.wood,u-half,u+half,y,y+.028,-.34,-.29);}
    P(e,body,m.wood,u-w/2,u+w/2,5.94,6.08,-.36,-.29);
    for(let i=0;i<3;i++)P(e,body,m.dark,u-w/2+.02,u+w/2-.02,5.96+i*.042,5.97+i*.042,-.29,-.283);
  };
  for(const z of mids){rail(rW,uz(z),1.74,4,false);blind(rW,uz(z),1.74);}
  const un=R.H-1.17;rail(rN,un,1.40,2,true);blind(rN,un,1.40);rail(rS,-un,1.40,2,true);blind(rS,-un,1.40);

  // Verandah ceiling joists & shaded dark timber shuttered inner doors (eliminating glaring white inner frames in 19.jpg/42.jpg!).
  for(let z=R.S+.7;z<R.N-.5;z+=.62)B(body,m.wood,R.back,R.W-.46,R.e-.46,R.e-.32,z-.045,z+.045);
  for(const u of R.inner){
    P(rI,body,m.wood,u-.58,u-.52,R.g+.06,R.g+2.42,-.20,.01);
    P(rI,body,m.wood,u+.52,u+.58,R.g+.06,R.g+2.42,-.20,.01);
    P(rI,body,m.wood,u-.58,u+.58,R.g+2.35,R.g+2.43,-.20,.01);
    P(rI,body,m.dark,u-.008,u+.008,R.g+.06,R.g+2.35,-.17,-.162);
    for(let k=0;k<12;k++)P(rI,body,m.dark,u-.46,u+.46,R.g+.22+k*.165,R.g+.25+k*.165,-.168,-.158);
  }

  // Window and door openings: granite lintel and sill, flush relieving arch, and photo-accurate ground/upper treatments.
  function fit(e,[u,y,w,h,kind]){
    const top=y+h,T0=-.42;
    P(e,body,m.granite,u-w/2-.18,u+w/2+.18,top,top+.22,-.30,.022);
    if(!/door|solidDoor|porch|gate/.test(kind))P(e,body,m.granite,u-w/2-.13,u+w/2+.13,y-.13,y,-.30,.065);
    if(kind!=="gate")for(let k=0;k<13;k++){const a=(k/12-.5)*1.12,r=w*1.02;turned(body,m.arch,e,u+r*Math.sin(a),top+.28-r*.852+r*Math.cos(a),-.03,.085*w,.19,.072,-a);}
    const x=(a,b,c,d,t0,t1,mt=m.sash)=>P(e,body,mt,a,b,c,d,t0,t1);
    if(kind==="sash"||kind==="shut"){
      if(kind==="sash"){
        x(u-w/2,u-w/2+.07,y,top,-.26,-.16);x(u+w/2-.07,u+w/2,y,top,-.26,-.16);x(u-w/2,u+w/2,top-.07,top,-.26,-.16);x(u-w/2,u+w/2,y,y+.09,-.26,-.14);
        x(u-.045,u+.045,y,top,-.25,-.15);for(const s of[-1,1]){const c=u+s*(w/4-.005);x(c-.012,c+.012,y+.08,top-.06,-.23,-.18);for(let k=1;k<4;k++)x(c-w/4+.04,c+w/4-.04,y+.05+(h-.1)*k/4-.012,y+.05+(h-.1)*k/4+.012,-.23,-.18);}
        P(e,body,m.window,u-w/2+.05,u+w/2-.05,y+.05,top-.05,-.21,-.205);
      }
      const leaf=(c,half,t)=>{for(const q of[-1,1])P(e,body,m.wood,c+q*(half-.035)-.035,c+q*(half-.035)+.035,y+.02,top-.02,t,t+.042);for(const yy of[y+.02,y+h/2-.05,top-.10])P(e,body,m.wood,c-half,c+half,yy,yy+.085,t,t+.042);
        for(let i=0;i<15;i++){const yy=y+.13+i*(h-.24)/15;if(Math.abs(yy-y-h/2)<.07)continue;P(e,body,m.wood,c-half+.055,c+half-.055,yy,yy+.048,t+.008,t+.030);}};
      // North ground-floor shuttered window sits deeply recessed (-0.28 m) inside the brick reveal per 07.jpg.
      if(kind==="shut"){
        P(e,body,m.dark,u-w/2,u+w/2,y,top,-.34,-.29);
        for(const s of[-1,1])leaf(u+s*w/4,w/4-.004,-.28);
      }else if(e!==rN)for(const s of[-1,1])leaf(u+s*(w/2+w/4+.03),w/4,.02);
      return;
    }
    if(kind==="barred"){
      P(e,body,m.dark,u-w/2,u+w/2,y,top,T0,-.34);
      const n=Math.round(w/.13);for(let i=0;i<n;i++)P(e,body,m.black,u-w/2+(i+.5)*w/n-.011,u-w/2+(i+.5)*w/n+.011,y,top,-.12,-.098);
      for(const yy of[y+.10,y+h/2,top-.10])P(e,body,m.black,u-w/2,u+w/2,yy-.02,yy+.02,-.10,-.092);return;
    }
    if(kind==="gate"){
      P(e,base,m.dark,u-w/2,u+w/2,y,top,-.46,-.40);
      for(let i=0;i<8;i++)P(e,base,m.black,u-w/2+.06+i*(w-.12)/7-.01,u-w/2+.06+i*(w-.12)/7+.01,y,top,-.08,-.055);
      for(const yy of[.3,1.2,2.1])P(e,base,m.black,u-w/2,u+w/2,yy-.02,yy+.02,-.075,-.05);return;
    }
    // Wide open recessed entrance porch on far left of north gable (07.jpg): deep dark shadow alcove + recessed inner glazed door!
    if(kind==="porch"){
      P(e,base,m.dark,u-w/2-.06,u+w/2+.06,y,top,-.72,-.66);
      P(e,base,m.dark,u-w/2,u+w/2,top-.05,top,-.68,-.05);
      P(e,base,m.wood,u-w/2+.08,u+w/2-.08,y+.02,top-.12,-.66,-.60);
      P(e,base,m.window,u-w/2+.22,u+w/2-.22,y+.88,top-.24,-.60,-.585);
      P(e,base,m.granite,u-w/2,u+w/2,0,.06,-.66,.02);
      return;
    }
    // Single flush dark slate blue-grey solid door on north gable (07.jpg): smooth flat leaf, small handle, tiny unlettered white card!
    if(kind==="solidDoor"){
      P(e,base,m.northDoor,u-w/2,u+w/2,y,top,-.20,-.14);
      P(e,base,m.dark,u-w/2-.03,u-w/2+.02,y,top,-.20,-.11);P(e,base,m.dark,u+w/2-.02,u+w/2+.03,y,top,-.20,-.11);
      P(e,base,m.dark,u-w/2,u+w/2,top-.04,top,-.20,-.11);
      // Small discreet handle & tiny blank white notice card matching 07.jpg (zero horizontal bars, zero invented text!).
      P(e,base,m.steel,u+w/2-.13,u+w/2-.09,.98,1.07,-.14,-.105);
      P(e,base,m.white,u-.14,u+.14,1.46,1.76,-.14,-.132);
      return;
    }
    // East courtyard timber doors (44.jpg).
    P(e,base,m.wood,u-w/2,u+w/2,y,top,-.20,-.14);for(const s of[-1,1])P(e,base,m.granite,u+s*(w/2+.05)-.05,u+s*(w/2+.05)+.05,0,.22,-.2,.02);
    for(const yy of[.35,1.25,2.05])P(e,base,m.black,u-w/2+.04,u+w/2-.04,yy-.03,yy+.03,-.14,-.13);P(e,base,m.steel,u+w/2-.13,u+w/2-.10,1.0,1.14,-.14,-.10);
  }
  for(const[e,k]of[[rW,"W"],[rN,"N"],[rS,"S"],[rE,"E"]])for(const o of R.open[k])fit(e,o);
  // White meter doors at the foot of the south wall.
  P(rS,base,m.granite,-3.52,-2.58,.10,.84,-.02,.02);for(const u of[-3.27,-2.83])P(rS,base,m.greyDoor,u-.20,u+.20,.16,.78,.02,.035);
  // Weathered bronze plaque on the north gable between openings #3 and #4 (07.jpg; text unreadable -> blank brushed bronze).
  P(rN,base,m.bronze,2.39,2.97,1.48,1.88,0,.024);

  // Delicate brick dentil course tucked cleanly under the smooth sloped granite verge coping (42.jpg, 07.jpg — ZERO chunky grey stair-teeth!).
  const rise=(R.r-R.e)/R.H;
  const yr=u=>R.e+(R.H-Math.abs(u))*rise-.06;
  for(const e of[rN,rS])for(const s of[-1,1])for(let i=0;i<18;i++){
    const uc=s*(R.H-.22-i*.245),yy=yr(uc);
    P(e,body,m.brickDark,uc-.065,uc+.065,yy-.07,yy,0,.032);
  }

  // Aged dark clay roll tiles down both slopes, pale lime end caps (44.jpg), cast-iron gutter.
  const roll2=halfPipe(T);
  const rs=(R.r-R.e+.04)/(R.H+.30),run=R.H+.34,len=Math.hypot(run,run*rs),n=46;
  for(const s of[-1,1])for(let i=0;i<=n;i++){
    const z=R.S+.50+(R.N-R.S-1.0)*i/n,x=R.C+s*run/2,y=R.y(x)+.085,q=new T.Quaternion().setFromAxisAngle(Zax,-s*Math.atan(rs));
    emit(roof,m.tileRoll,roll2,x,y,z,len,.062,.066,q);
    const xe=R.C+s*(run+.004);emit(roof,m.capTile??=kit.mat(0xcac2b4,.9,0),kitDisc(),xe,R.y(xe)+.10,z,1,1,1,s>0?pi/2:-pi/2);
  }
  function kitDisc(){return kitDisc.g??=new T.CircleGeometry(.07,10);}
  for(const s of[-1,1]){const x=R.C+s*(R.H+.33);B(roof,m.pipe,x-.055,x+.055,R.e-.16,R.e-.06,R.S+.42,R.N-.42);}
  for(let i=0;i<34;i++)emit(roof,m.tileRoll,ridge(),R.C,R.r+.27,R.S+.56+i*(R.N-R.S-1.1)/33,.17,.10,.37,0);
  function ridge(){if(ridge.g)return ridge.g;const g=new T.CylinderGeometry(1,1,1,10,1,true,-pi/2,pi);g.rotateX(pi/2);g.rotateZ(pi);return ridge.g=g;}

  // Victorian rectangular cast-iron rainwater downpipes & moulded rectangular hoppers (19.jpg, 42.jpg, 44.jpg).
  // West (Shanghai St) north pipe has ONLY eaves hopper (no extra mid-level hopper!); south pipe has both eaves & 1/F hoppers.
  const pipe=(e,u,y0,y1,heads,r=.05)=>{const[x,,z]=e.pt(u,0,.12);tube(body,m.pipe,x,(y0+y1)/2,z,r,y1-y0,r,14);for(let y=y0+.35;y<y1;y+=1.45){tube(body,m.pipe,x,y,z,r+.018,.07,r+.018,14);P(e,body,m.pipe,u-.075,u+.075,y-.02,y+.02,0,.1);}
    for(const h of heads){const p=e.pt(u,h,0);emit(body,m.pipe,hopper,...p,1,1,1,e.r);}};
  pipe(rW,uz(-13.31),.02,6.84,[6.82]);pipe(rW,uz(-20.30),.02,6.84,[6.82,3.48]);
  pipe(rE,-3.65,.02,6.84,[6.72,3.02]);pipe(rE,5.2,.02,6.84,[6.72]);
  pipe(rS,3.98,.02,8.3,[]);pipe(rS,-3.80,.02,3.05,[],.045);
  // The office sign beside the middle door (photograph of 5 August 2013, 44.jpg).
  P(rE,base,m.black,.62,1.40,1.42,1.76,0,.03);
  sheet(base,rE,1.01,1.59,.034,.76,.32,(c,W,H)=>{c.fillStyle="#1d1a17";c.fillRect(0,0,W,H);c.fillStyle="#c9b27a";c.textAlign="center";c.textBaseline="middle";c.font='500 62px "Noto Serif TC","Songti TC",serif';c.fillText("油麻地戲院辦事處",W/2,H*.38,W*.9);c.font='500 25px Georgia,serif';c.fillText("Administration Office of Yau Ma Tei Theatre",W/2,H*.72,W*.9);});

  // North yard wall detail (46.jpg, 42.jpg): widened gate, crisp recessed brick panels, vertical brick plinth & soldier-brick bevel.
  const yx=-18.18;
  const wallSection=(zA,zB,panels)=>{
    for(const s of[-1,1]){
      const xFace=yx+s*.17;
      B(body,m.brick,Math.min(xFace,xFace+s*.065),Math.max(xFace,xFace+s*.065),0,.32,zA,zB);
      face(body,m.brickCap,[xFace+s*.065,.32,zA],[xFace+s*.065,.32,zB],[xFace,.40,zB],[xFace,.40,zA]);
      B(body,m.brick,Math.min(xFace,xFace+s*.04),Math.max(xFace,xFace+s*.04),1.64,1.74,zA,zB);
      B(body,m.brick,Math.min(xFace,xFace+s*.025),Math.max(xFace,xFace+s*.025),1.74,1.84,zA,zB);
      for(const[p0,p1]of panels){
        for(const[a,b,y0,y1]of[[p0,p1,1.54,1.64],[p0,p0+.09,.40,1.64],[p1-.09,p1,.40,1.64]]){
          B(body,m.brick,Math.min(xFace,xFace+s*.038),Math.max(xFace,xFace+s*.038),y0,y1,a,b);
        }
      }
    }
  };
  wallSection(-10.66,-9.60,[[-10.54,-9.72]]);
  wallSection(-5.52,-1.82,[[-5.36,-3.74],[-3.58,-1.96]]);

  function halfPipe(T){const g=new T.CylinderGeometry(1,1,1,8,1,true,-pi/2,pi),p=g.attributes.position;
    for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i);p.setXYZ(i,b,c,a);}g.computeVertexNormals();return g;}
  return{};
};
