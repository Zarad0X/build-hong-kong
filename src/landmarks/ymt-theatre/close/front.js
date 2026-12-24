// Yau Ma Tei Theatre, Waterloo Road front: pediment, louvred arch, portal with two mask columns, glazed doors
// and the lobby behind, canopy with its lettering, ramps, rails and picture frames.
window.ymtFront=L=>{
  const {kit,m,D,B,P,sheet}=L,{T,hk,pi,emit,box,tube,beam,face,body,base,roof}=kit,{C,XW,XE,ZN,ZF,PAR,FL}=D,{tF,tW,tE,uW,uE}=D.frames;
  emit(body,m.cream,window.ymtFrontPediment(T),C,0,ZN,1,1,1,0);
  // Black louvres in the arch, 24 blades on a dark sheet; springing hidden by the canopy.
  const R=2.21,YC=4.70;
  for(let i=0;i<20;i++){const a=pi*i/20,b=pi*(i+1)/20;
    face(body,m.dark,[C,YC,ZN-.34],[C+R*Math.cos(a),YC+R*Math.sin(a),ZN-.34],[C+R*Math.cos(b),YC+R*Math.sin(b),ZN-.34]);
    beam(body,m.black,[C+(R-.03)*Math.cos(a),YC+(R-.03)*Math.sin(a),ZN-.20],[C+(R-.03)*Math.cos(b),YC+(R-.03)*Math.sin(b),ZN-.20],.07,.10);}
  const tilt=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),.6);
  for(let i=0;i<26;i++){const dy=.05+i*.083,w=Math.sqrt(Math.max(0,(R-.06)**2-dy*dy));if(w>.12)emit(body,m.louvre,box1(),C,YC+dy,ZN-.26,2*w,.012,.085,tilt);}
  function box1(){return box1.g??=new T.BoxGeometry();}

  // Portal: stepped lintel, two columns, dark side recesses, soffit.
  B(body,m.trim,C-3.32,C+3.32,3.86,4.06,ZN,ZN+.05);B(body,m.trim,C-3.18,C+3.18,3.70,3.86,ZN-.1,ZN+.035);B(body,m.trim,C-2.35,C+2.35,3.58,3.72,ZN-.55,ZN-.10);B(body,m.trim,C-2.35,C+2.35,3.44,3.58,ZN-.55,ZN-.22);
  for(const s of[-1,1]){
    emit(base,m.trim,window.ymtMaskColumn(T),C+s*2.62,FL,ZN-.34,.98,2.99/3.85,.98,s>0?0:2.3);
    B(base,m.trim,C+s*2.30,C+s*2.94,FL+2.98,PAR-1.7,ZN-.66,ZN-.02);
    B(base,m.black,C+s*3.02,C+s*2.36,FL,3.75,ZN-1.0,ZN-.95);B(base,m.cream,C+s*3.02,C+s*3.06,FL,3.78,ZN-1.1,ZN-.5);
  }
  // Doors: a black steel frame, a pair in the middle, a leaf and a fixed light on each side.
  const DZ=ZN-.98,H=3.40,V=[-2.36,-1.78,-.90,0,.90,1.78,2.36];
  for(const u of V)B(base,m.black,C+u-.045,C+u+.045,FL,H,DZ-.05,DZ+.05);
  for(const[a,b]of[[FL,FL+.12],[2.98,3.10],[H-.10,H]])B(base,m.black,C-2.4,C+2.4,a,b,DZ-.05,DZ+.05);
  for(let i=0;i<6;i++){const a=V[i]+.10,b=V[i+1]-.10;for(const u of[a,b])B(base,m.black,C+u-.03,C+u+.03,FL+.1,2.98,DZ-.02,DZ+.06);B(base,m.black,C+a,C+b,FL+.95,FL+1.0,DZ-.02,DZ+.03);}
  B(base,m.window,C-2.36,C+2.36,FL+.1,H-.05,DZ-.012,DZ+.012);
  for(const u of[-.10,.10]){tube(base,m.steel,C+u,FL+1.15,DZ+.12,.016,1.0,.016,8);for(const y of[.75,1.55])B(base,m.steel,C+u-.012,C+u+.012,FL+y-.012,FL+y+.012,DZ+.04,DZ+.12);}
  // Lobby: floor, warm walls, counter, notice boards, lamps. Only what the doors let one see.
  const z0=ZF+.35,z1=DZ-.10;
  B(base,m.lobby,C-6.2,C+6.2,FL-.03,FL,z0,z1);B(base,m.lobby,C-6.2,C+6.2,FL,3.55,z0-.1,z0);B(base,m.cream,C-6.2,C+6.2,3.50,3.62,z0,z1);
  for(const s of[-1,1])B(base,m.lobby,C+s*6.2,C+s*6.3,FL,3.55,z0,z1);
  B(base,m.wood,C+1.2,C+4.6,FL,FL+1.06,z0+.9,z0+1.5);B(base,m.stone,C+1.1,C+4.7,FL+1.06,FL+1.11,z0+.8,z0+1.6);
  B(base,m.black,C-1.7,C+.3,FL,FL+2.3,z0,z0+.04);B(base,m.dark,C-1.6,C+.2,FL+.05,FL+2.2,z0+.04,z0+.05);
  for(const[u,w,mt]of[[-4.4,1.1,m.wood],[-2.8,.9,m.deck],[2.0,1.3,m.deck],[3.8,1.1,m.wood]])if(mt)B(base,mt,C+u-w/2,C+u+w/2,FL+1.35,FL+2.55,z0,z0+.03);
  for(let i=-2;i<=2;i++)for(const z of[z0+1.2,z0+3.0])tube(base,m.down,C+i*1.25,3.495,z,.085,.012,.085,14);
  // Black heads of the open recess and a lamp over each column.
  for(const u of[-1.5,0,1.5])tube(base,m.down,C+u,3.43,ZN-.62,.06,.012,.06,12);

  // Canopy: six white ribs, clear sheets, two rods up to the frieze, two floodlights, lettering of brown metal.
  const Y=4.62,Z=ZN+2.05,N=7;
  for(let i=0;i<=N;i++){const x=C-6.9+13.8*i/N;
    face(base,m.white,[x-.03,Y+.15,ZN+.1],[x-.03,Y+.10,Z],[x-.03,Y-.06,Z],[x-.03,Y-.20,ZN+.1]);face(base,m.white,[x+.03,Y+.15,ZN+.1],[x+.03,Y+.10,Z],[x+.03,Y-.06,Z],[x+.03,Y-.20,ZN+.1]);
    B(base,m.white,x-.05,x+.05,Y+.12,Y+.15,ZN+.1,Z);if(i<N)for(let k=1;k<3;k++)B(base,m.steel,x+13.8/N*k/3-.008,x+13.8/N*k/3+.008,Y+.16,Y+.195,ZN+.1,Z+.16);}
  B(base,m.balustrade,C-7.05,C+7.05,Y+.19,Y+.33,Z+.10,Z+.112);
  for(let i=0;i<14;i++){const x=C-6.5+i;B(base,m.steel,x-.04,x+.04,Y+.13,Y+.24,Z+.02,Z+.11);}
  for(const s of[-1,1]){
    beam(base,m.white,[C+s*3.55,Y+.12,Z-.15],[C+s*3.12,8.02,ZN+.10],.085);tube(base,m.white,C+s*3.55,Y+.16,Z-.15,.075,.12,.075,12);B(base,m.white,C+s*3.12-.03,C+s*3.12+.03,7.86,8.24,ZN+.04,ZN+.13);
    B(base,m.black,C+s*3.86-.20,C+s*3.86+.20,Y+.28,Y+.56,Z-.42,Z-.26);B(base,m.led,C+s*3.86-.17,C+s*3.86+.17,Y+.31,Y+.53,Z-.44,Z-.42);B(base,m.black,C+s*3.86-.03,C+s*3.86+.03,Y+.18,Y+.3,Z-.38,Z-.3);
  }
  // 油麻地戲院 YAU MA TEI THEATRE, after the photographs of 10 June 2017 and 25 February 2024.
  const words=(c,W,H,fill)=>{c.clearRect(0,0,W,H);c.fillStyle=fill;c.textBaseline="alphabetic";c.textAlign="left";
    c.font='400 150px "PingFang TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif';[..."油麻地戲院"].forEach((t,i)=>c.fillText(t,14+i*182,164));
    let x=940;const k=.80;for(const w of["YAU","MA","TEI","THEATRE"]){[...w].forEach((t,i)=>{c.font=`500 ${Math.round((i?104:134)*k)}px "Avenir Next","Futura","Century Gothic","Noto Sans",sans-serif`;c.fillText(t,x,164);x+=c.measureText(t).width+4;});x+=26;}};
  const TW=4.8,TH=TW*200/1960,sign=[];
  const map=hk.canvas(1960,200,(c,W,H)=>words(c,W,H,"#fff"));
  const letters=new T.MeshStandardMaterial({color:0x8a5434,map,transparent:true,alphaTest:.45,roughness:.5,metalness:.25,side:T.DoubleSide,emissive:0xc47a3c,emissiveMap:map,emissiveIntensity:.0});
  const edgeM=letters.clone();edgeM.color.set(0x4c2f1f);
  for(let i=0;i<6;i++){const o=new T.Mesh(new T.PlaneGeometry(TW,TH),i===5?letters:edgeM);o.position.set(C+.35,Y+.20+TH*.36,Z+.02+i*.008);base.add(o);sign.push(o);}
  B(base,m.black,C+.35-TW/2,C+.35+TW/2,Y+.155,Y+.175,Z-.0,Z+.07);

  // Ramps: posts and double rails, seen above the dark walls; a rail beside the steps.
  const zr=ZN+1.54;
  for(const s of[-1,1]){
    for(let i=0;i<=4;i++){const x=C+s*(3.62+i*1.33);tube(base,m.steel,x,FL+.60,zr,.022,1.06,.022,8);}
    beam(base,m.steel,[C+s*3.60,FL+1.12,zr],[C+s*8.96,FL+1.12,zr],.045);
    for(const h of[.62,.86]){const ya=FL+h,yb=.04+h;beam(base,m.steel,[C+s*3.7,ya,zr-.09],[C+s*8.9,yb+.10,zr-.09],.04);beam(base,m.steel,[C+s*3.4,ya,ZN+.09],[C+s*8.9,yb+.10,ZN+.09],.04);}
    for(let i=0;i<=3;i++){const t=i/3,x=C+s*(3.6+5.1*t),y=FL+.74-.62*t;beam(base,m.steel,[x,y,ZN],[x,y,ZN+.09],.025);}
    const xs=C+s*3.24;
    for(const[a,b]of[[[xs,FL+.88,ZN+.30],[xs,.88,ZN+1.62]],[[xs,FL,ZN+.30],[xs,FL+.88,ZN+.30]],[[xs,0,ZN+1.62],[xs,.88,ZN+1.62]]])beam(base,m.steel,a,b,.045);
    // Round vents in the wall beside the portal.
    for(const y of[3.05,2.45])tube(base,m.black,C+s*4.02,y,ZN+.012,.055,.02,.055,14),0;
  }
  // Picture frames: their place and size from the photographs; the posters themselves change, so they stay plain.
  const plain=(e,u,y,w,h,a,b,t=.05)=>{P(e,base,m.steel,u-w/2-.06,u+w/2+.06,y-h/2-.06,y+h/2+.06,0,t);
    sheet(base,e,u,y,t+.006,w,h,(c,W,H)=>{c.fillStyle=a;c.fillRect(0,0,W,H);const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"rgba(255,255,255,.16)");g.addColorStop(1,"rgba(0,0,0,.16)");c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle=b;c.fillRect(0,H*.90,W,H*.10);},{px:128,rough:.45});};
  L.plain=plain;
  plain(tF,-5.75,2.62,1.75,2.35,"#a3564b","#80423a");plain(tF,5.65,2.62,1.95,2.45,"#d8cfb8","#b9ad90");
  P(tF,base,m.bronze,-4.36,-3.90,1.95,2.42,0,.03);
  B(base,m.steel,XW-.32,XW-.05,PAR-.1,PAR+.0,ZF,ZF+.05);
  // Corner on Reclamation Street: hooded louvred doors, a vent, a sunk panel in the parapet.
  const e=tW,u=uW(19.8);
  P(e,body,m.trim,u-1.12,u+1.12,2.70,2.86,0,.24);P(e,body,m.trim,u-1.02,u+1.02,2.62,2.70,0,.14);
  for(const s of[-1,1]){P(e,base,m.door,u+s*.485-.45,u+s*.485+.45,.04,2.58,-.30,-.27);for(const y of[.45,1.55])for(let i=0;i<9;i++)P(e,base,m.greyDoor,u+s*.485-.26,u+s*.485+.26,y+i*.075,y+i*.075+.03,-.27,-.255);}
  P(e,base,m.black,u-.006,u+.006,.04,2.58,-.27,-.265);P(e,base,m.steel,u+.08,u+.11,1.05,1.25,-.27,-.22);
  const v=uW(21.65);P(e,body,m.dark,v-.3,v+.3,2.55,3.02,-.45,-.40);for(let i=0;i<7;i++)P(e,body,m.black,v-.3,v+.3,2.57+i*.066,2.60+i*.066,-.12,-.02);
  for(const[f,a,b]of[[tW,uW(22.2),uW(18.4)],[tE,uE(18.4),uE(22.2)],[tF,6.75,8.65],[tF,-8.65,-6.75]]){for(const y of[4.68,5.16])P(f,body,m.trim,a,b,y-.03,y+.03,0,.035);for(const x of[a,b])P(f,body,m.trim,x-.03,x+.03,4.68,5.16,0,.035);}
  // Flat roofs behind the parapet: glass guard, units, ducts, black louvred screens beside the pediment.
  for(const s of[-1,1]){
    B(roof,m.balustrade,C+s*8.55,C+s*8.57,PAR-.05,PAR+.62,ZF+.1,ZN-.45);B(roof,m.balustrade,C+s*6.6,C+s*8.56,PAR-.05,PAR+.62,ZN-.46,ZN-.44);
    const x=C+s*3.72;B(roof,m.black,x-.05,x+.05,4.74,8.05,ZF+.1,ZN-.5);
    for(let i=0;i<26;i++)B(roof,m.louvre,x+s*.05,x+s*.13,4.95+i*.118,4.98+i*.118,ZF+.2,ZN-.6);
    for(const z of[ZF+.15,20.2,ZN-.55])B(roof,m.grey,x+s*.02,x+s*.15,4.74,8.12,z-.05,z+.05);B(roof,m.grey,x-.08,x+s*.17,8.02,8.12,ZF+.1,ZN-.5);
    B(roof,m.grey,C+s*6.1,C+s*7.6,4.76,5.95,18.3,19.5);B(roof,m.black,C+s*6.25,C+s*7.45,5.2,5.85,19.5,19.52);tube(roof,m.dark,C+s*6.85,5.96,18.9,.42,.03,.42,20);
    beam(roof,m.white,[C+s*5.2,5.9,ZF+.06],[C+s*8.1,5.9,ZF+.06],.06);
  }
  // Plain wall of the hall behind, black louvred opening between the screens.
  B(roof,m.dark,C-3.6,C+3.6,4.74,8.4,ZF,ZF+.05);for(let i=0;i<28;i++)B(roof,m.louvre,C-3.6,C+3.6,4.9+i*.122,4.93+i*.122,ZF+.05,ZF+.14);
  B(roof,m.flat,C-3.5,C+3.5,4.74,6.3,18.9,21.4);
  return{setNight(on){letters.emissiveIntensity=on?2.8:0;}};
};
