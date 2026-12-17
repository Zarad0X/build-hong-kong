// 2019 HKMoA. Local datum is the public waterfront, south is +Z.
// Panels are cut at the returns, window bands and advertising recess.
window.buildArtMuseum=function(detail){
  const {T,pi,root,body,frame,base:b,pavement:g,far,studio,hk,m,v,rand,material,put,quad,tri,slab,edges,rail,tree,shrub,finish}=kowloonParts(detail,"hkmoa");
  const drum=new T.CylinderGeometry(1,1,1,far?20:56);
  const milk=material("#f2f1ed"),concrete=material("#c1bdb1"),graphite=material("#494e55"),
    ash=material("#827f7b"),sea=material("#254552",.24),frit=material("#75918c",.35),
    zinc=material("#a4aeaf",.44,{metalness:.29}),wave=["#bbbcc2","#c5c6ca","#c0bfc7","#cdced3"].map(c=>material(c,.63));
  hk.glass("sea",sea,.54,35,2.8);hk.glass("frit",frit,.32,38,1.15);
  hk.masonry(concrete,2.25,.92,1);hk.masonry(ash,1.44,.6,1);hk.satin(zinc,.32);
  function curtain(f,w,y,H,pitch=1.48,mat=sea,bar=m.iron,blade=.17){
    const n=Math.ceil(w/pitch);
    f.box(mat,w/2,y+H/2,-.16,w,H,.28);
    for(let j=0;j<=n;j++){
      const x=w*j/n;
      f.box(bar,x,y+H/2,blade*.46,.076,H,blade+.05);
      if(!far)f.box(zinc,x,y+H/2,blade+.03,.033,H,.032);
    }
    for(let k=0;k<=Math.ceil(H/3.7);k++)f.box(bar,w/2,y+k*H/Math.ceil(H/3.7),.032,w,.091,.09);
  }
  function folded(f,w,low,top){
    const rows=Math.round((top-low)/1.03),dy=(top-low)/rows;
    f.box(graphite,w/2,(low+top)/2,-.27,w,top-low,.48);
    // Small depth offsets vary along a course. Each tile folds from the
    // top corner towards a projecting lower lip and casts its own shadow.
    for(let j=0;j<rows;j++){
      const y=low+j*dy+.023,H=dy-.042;
      for(let i=(j%2)*-1.54;i<w-.05;i+=3.08){
        const l=Math.max(0,i)+.012,r=Math.min(w,i+3.08)-.012;
        if(r<=l)continue;
        const k=.5+.49*Math.sin(i*.27+j*.59),d=.18+k*.19;
        const a=f.at(l,y,.07),b=f.at(r,y,d),c=f.at(r,y+H,.065),e=f.at(l,y+H,.059);
        const mat=wave[Math.floor(rand()*4)];
        tri(mat,a,b,e);tri(mat,b,c,e);
        quad(zinc,a,b,f.at(r,y,-.04),f.at(l,y,-.04));
        tri(ash,b,f.at(r,y,.06),c);
        if(!far)quad(milk,a,b,f.at(r,y+.038,d),f.at(l,y+.038,.07));
      }
    }
    for(const y of [low,top])f.box(zinc,w/2,y,.025,w,.13,.55);
  }
  function bays(poly,low,roof,visit){
    slab(concrete,poly,roof-.44,roof,ash);
    slab(graphite,poly,low,low+.32);
    edges(poly,(f,w,i)=>{
      if(!visit||!visit(f,w,i))folded(f,w,low,roof);
      f.box(m.silver,w/2,roof+.19,-.11,w,.44,.23);
      if(!far)f.box(milk,w/2,roof+.43,-.11,w,.067,.31);
    });
  }
  // Ground floor and the west waterside gallery.
  const base=[[-61,26],[-21,26],[28,24],[60,4],[33,-21],[10,-11],[-57,-12],[-67,3]];
  slab(graphite,base,4.75,5.31);
  edges(base,(f,w,i)=>{
    curtain(f.sub(1,-1.5),w-2,0,4.8,1.24,i%2?m.light:m.glass);
    for(let j=1;j<w;j+=6)f.box(concrete,j,2.38,-.54,.72,4.76,.75);
    if(i<2)f.box(concrete,w*.5,5.33,0,w,.81,.62);
  });
  const pavilion=[[-61,26.2],[29,24.9],[29,-13],[-62,-15],[-69,3]];
  slab(ash,pavilion,8.96,9.63);
  edges(pavilion,(f,w,i)=>{
    curtain(f,w,5.3,3.8,1.26,sea);
    if(i===0){
      f.box(concrete,w/2,5.08,.24,w,.31,.7);
      f.box(m.silver,11,9.54,0,22,.49,.53);
      for(let k=0;k<=10;k++)f.box(m.silver,k*2,7.18,.25,.113,3.91,.75);
    }
  });
  const annex=[[-61,26.31],[-54.76,26.31],[-53.75,14],[-60,14]];
  slab(milk,annex,12.02,12.63);
  edges(annex,(f,w,i)=>{
    if(i===0)curtain(f.sub(0,-.61),w,5.3,6.8,1.4);
    else f.box(concrete,w/2,9,0,w,7.1,.29);
    for(let k of [0,w])f.box(milk,k,9,0,.39,7,.42);
  });
  for(const [x,z,w,d] of [[-55,3,16,13],[-52,20,2,8],[-46,19,7,9]]){
    b.box(ash,x,9.79,z,w,.49,d);
    b.box(m.green,x,10.06,z,w-.54,.14,d-.52);
    if(!far)for(let i=0;i<w*d*.67;i++)shrub(b,x+(rand()-.5)*(w-1),10.24,z+(rand()-.5)*(d-1),.6,.28,.47);
  }
  const west=[[-39.6,25.6],[-6.6,25.6],[-6.6,-16.5],[-30.9,-16.5]];
  bays(west,9.49,29.25,(f,w,i)=>{
    folded(f,w,9.49,17.86);folded(f,w,19.91,29.25);
    curtain(f.sub(0,-.62),w,17.78,2.22,1.33);
    f.box(m.iron,w/2,17.85,-.26,w,.13,.95);
    return true;
  });
  // South loggia: three gallery levels behind a projecting light well.
  const front=frame(-6.5,25.23);
  b.box(ash,12.91,19.31,1.86,39,19.55,36.3);
  curtain(front.sub(0,-5),39,9.43,19.81,1.49,sea,zinc,.22);
  for(let y of [9.57,15.36,22.96,28.9]){
    front.box(zinc,19.5,y,-3.85,39,.48,2.75);
    front.box(m.iron,19.5,y-.19,-2.68,38,.16,.28);
    if(!far&&y<28)rail(front,19.5,y+.27,-2.63,38);
  }
  for(let x of [.47,38.53])front.box(milk,x,19.38,-1.65,.94,19.81,7.74);
  for(let y of [9.67,29.12])front.box(milk,19.5,y,-1.64,39,.72,7.74);
  curtain(front.sub(5,.58),21.6,10,18.91,1.23,m.glass,zinc,.22);
  for(let x of [5,26.6]){
    front.box(milk,x,19.46,-.9,.33,18.94,4.1);
    front.box(zinc,x,19.46,1.2,.094,18.93,.13);
  }
  for(let j=0;j<5;j++){
    const x=4.57-j;
    front.box(j%2?frit:zinc,x,19.5,1.05,.082,18.9,.75);
  }
  const east=[[32.7,23.4],[71.79,2.59],[37.76,-28.26],[11.9,-14.2]];
  for(const [x,z] of [[35,14],[52,5],[61,0],[39,-20],[32,-13],[23,-9]])b.box(concrete,x,2.86,z,2.75,5.75,3.3);
  bays(east,5.76,29.26,(f,w,i)=>{
    if(i===1){
      const u=(w-15)/2;
      for(let x of [0,u+15])folded(f.sub(x,0),u,5.76,29.26);
      folded(f.sub(u,0),15,5.76,8);folded(f.sub(u,0),15,26,29.26);
      f.box(m.iron,w/2,17,-.44,15,18,.48);
      f.box(graphite,w/2,17,.4,12.6,14.8,1.7);
      f.box(m.seal,w/2,17,1.28,12.37,14.57,.14);
      brand(f,w/2,22.27,1.39,10.7,1.64);
      put(drum,milk,f.at(w/2,15.94,1.38),v(4.95,.15,4.95),new T.Quaternion().setFromUnitVectors(v(0,1,0),f.at(0,0,1).sub(f.at(0,0,0))));
      f.ball(m.seal,w/2,15.94,1.49,.085,.085,.01);
      f.label("香港藝術館     HONG KONG MUSEUM OF ART",w/2,8.84,.16,13,.68);
      return true;
    }
    if(i===2){
      folded(f,w,5.76,22.04);folded(f,w,23.86,29.26);
      curtain(f.sub(0,-.37),w,22,1.88);return true;
    }
  });
  // Recessed, fritted glass roof extensions and screened plant rooms.
  const penthouse=[[-7.4,21.75],[22,21.75],[22,14],[53,-2],[35.9,-20.5],[11,-7.67],[11,-20.4],[-7.4,-20.4]];
  slab(m.pale,penthouse,36.19,36.59);
  edges(penthouse,(f,w,i)=>{
    const low=i>=5?9.32:29.11;
    curtain(f,w,low,36.55-low,1.24,frit,zinc,.17);
    f.box(m.iron,w/2,35.52,-.01,w,1.96,.12);
    f.box(zinc,w/2,36.65,0,w,.16,.43);
    if(!far)for(let j=.19;j<w;j+=.21)f.box(zinc,j,32.8,.046,.025,7.36,.081);
  });
  for(const [x,z,w,d,h] of [[-20,-1,13,22,29.3],[1,-5,11,16,36.59]]){
    for(const u of [-1,1])b.box(m.pale,x+u*w*.5,h+1.09,z,.39,2.23,d+1);
    for(const t of [-1,1])b.box(m.pale,x,h+1.09,z+t*d*.5,w,2.23,.41);
    for(let i=-1;i<=1;i++)for(let j=-2;j<=2;j++){
      const f=b.sub(x+i*w*.29,z+j*d*.18,0,h);
      f.box(zinc,0,.84,0,2.89,1.63,2.71);f.cyl(m.seal,0,1.67,0,1.19,.096);
      if(!far)for(let k=-6;k<=6;k++)f.box(m.silver,0,1.75,k*.17,2*Math.sqrt(1.44-(k*.17)**2),.05,.049);
    }
  }
  for(let i=0;i<11;i++)b.box(m.light,-35+i*.56,29.62,19,.5,.45,9);
  for(let i=0;i<6;i++)b.box(m.light,8+i*2,36.9,17,1.91,.71,3.84);
  // The pair of waterfront shafts is separate from the cantilevered gallery.

  for(const x of [49.58,56.35]){
    put(drum,milk,v(x,12.51,23),v(3.58,25.02,3.58));
    put(drum,zinc,v(x,25.01,23),v(3.26,.14,3.26));
    for(let h=24.2;h<26;h+=.38)put(drum,milk,v(x,h,23),v(3.61,.085,3.61));
    if(!far)for(let i=0;i<42;i++){
      const a=i*pi/21;
      b.cyl(m.silver,x+Math.cos(a)*3.58,25.43,23+Math.sin(a)*3.58,.022,.84);
    }
  }
  b.box(milk,52.96,12.52,23,6.7,25.04,4.54);
  for(let h of [10.57,13.84]){
    b.beam(ash,[52.96,h,25.19],[52.96,h,26.63],1.61);
    b.beam(m.seal,[52.96,h,26.59],[52.96,h,26.71],1.455);
    for(let k=-6;k<=6;k++)b.box(m.iron,52.96,h+k*.21,26.73,2*Math.sqrt(2.13-(k*.21)**2),.079,.11);
  }
  function brand(f,x,y,z,w,h){
    const panel=f.sub(x-w/2,z,0,y-h/2),q=(u,t)=>[w*u,h*t,0];
    for(const pts of [[[0,0],[0,1]],[[.155,0],[.155,1]],[[0,.5],[.155,.5]],[[.22,0],[.22,1]],[[.37,1],[.22,.46],[.37,0]],[[.414,0],[.414,1],[.494,.26],[.576,1],[.576,0]],[[.826,0],[.916,1],[1,0]],[[.86,.36],[.967,.36]]]){
      for(let i=1;i<pts.length;i++)panel.beam(milk,q(...pts[i-1]),q(...pts[i]),h*.014);
    }
    put(drum,milk,panel.at(w*.703,h*.5,0),v(h*.495,.089,h*.495),new T.Quaternion().setFromUnitVectors(v(0,1,0),f.at(0,0,1).sub(f.at(0,0,0))));
    panel.ball(m.seal,w*.703,h*.5,.063,h*.014,h*.014,.01);
  }
  // Glazed entrance bridge and an original line drawing of the harbour.
  const north=frame(13,-21,pi);
  north.box(ash,26,2.46,-5,52,4.92,8);
  curtain(north.sub(0,-1),52,.07,4.84,1.51);
  north.box(graphite,26,5.11,-2.6,52,.4,10.6);
  curtain(north.sub(0,2.45),52,5.27,6.03,1.23,sea);
  north.box(m.iron,26,11.4,-2.6,52,.25,10.6);
  for(let x=0;x<=51;x+=3){
    north.beam(m.silver,[x,5.39,2.48],[x+3,11.28,2.48],.087);
    north.box(m.silver,x,8.32,2.57,.08,6.19,.29);
  }
  for(let u of [0,52])curtain(north.sub(u,2.45,u?pi/2:-pi/2),10.4,5.29,6);
  north.label("Hong Kong Museum of Art  香港藝術館",16.28,11.98,2.78,26.15,1.58,"#ffffff");
  brand(north,15.54,8.27,2.85,19.3,4.06);
  if(!far){
    const tex=hk.canvas(1536,420,c=>{
      c.fillStyle="#dddacb";c.fillRect(0,0,1536,420);
      for(let j=0;j<6;j++){
        c.fillStyle=["#bdb9a2","#869893","#7e7b6c","#495965","#5e625c","#405358"][j];
        c.beginPath();c.moveTo(0,380);
        for(let i=0;i<=1536;i+=5)c.lineTo(i,170+j*31+58*Math.sin(i*.006+j)+14*Math.sin(i*.024+j)+rand()*19);
        c.lineTo(1536,420);c.lineTo(0,420);c.fill();
      }
      for(let i=0;i<113;i++){
        const x=rand()*860,h=rand()*210;
        c.fillStyle=["#dadacf","#b0875b","#547785","#b04c31"][i%4];
        c.fillRect(x,330-h,7+rand()*15,h);
      }
      c.fillStyle="#ffffff";c.font="43px Georgia";c.fillText("VICTORIA HARBOUR    維港",880,367);
    });
    const print=new T.Mesh(new T.PlaneGeometry(22.07,5.82),new T.MeshBasicMaterial({map:tex}));
    print.rotation.y=pi;print.position.copy(north.at(37.14,8.27,2.85));body.add(print);
    for(let i=0;i<13;i++)north.box(zinc,26.1+i*1.84,8.26,2.87,.042,5.89,.05);
  }
  for(let u of [8,11,14,17,20,23,26,29,32,35]){
    north.box(m.light,u,1.69,-.74,2.94,3.37,.19);
    for(let d of [-1,1])north.box(zinc,u+d*.19,1.26,-.57,.066,1.15,.08);
    north.box(m.iron,u,1.64,-.63,.05,3.28,.11);
    north.cyl(m.glow,u,4.88,.74,.15,.12);
  }
  if(studio){
    slab(m.granite,[[-65,32],[65,32],[79,4],[43,-36],[-67,-36],[-76,3]],-.8,0);
    for(let i=0;i<6;i++)g.box(m.pale,-15,.018,-24-i*2,83,.03,.26);
    for(let x of [-37,-31,-26,-21,14,18,22,26])tree(g,x,0,29,5+rand()*2);
    for(let x of [-63,-53,18])tree(g,x,0,-30,6.6);
  }
  for(let x of [-59,-55,-51,-47])g.box(m.iron,x,.45,27,.14,.9,.14);
  hk.contact(body,1,.012,1,154,69,.73);
  root.userData.detailViews={
    gallery:{target:[1,15,1],theta:.444,phi:1.123,span:93,frameWidth:166},
    harbour:{target:[1,17,1],theta:.018,phi:1.492,span:53,frameWidth:159},
    loggia:{target:[9,18,24],theta:-.42,phi:1.639,distance:42,fieldOfView:44},
    folds:{target:[-26,19,25.5],theta:1.016,phi:1.81,distance:12,fieldOfView:43},
    entrance:{target:[-4,8,-22],theta:2.68,phi:1.805,distance:23,fieldOfView:53},
    poster:{target:[54,15,-12],theta:2.37,phi:1.685,distance:43,fieldOfView:48},
    vents:{target:[51,13,21],theta:-.52,phi:1.484,distance:41,fieldOfView:44},
    roof:{target:[1,19,0],theta:-2.76,phi:.648,span:121,frameWidth:167},
    night:{target:[1,15,2],theta:-.175,phi:1.34,span:76,frameWidth:159,lightScale:[.32,.29,.38]}
  };
  const result=finish(),set=result.userData.setPreviewView;
  result.userData.setPreviewView=key=>{
    set(key);sea.emissive.setHex(key==="night"?0x493b2b:0);frit.emissive.setHex(key==="night"?0x977140:0);
  };
  return result;
};
