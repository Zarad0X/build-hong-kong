window.addHopewellInteriors=(k,restaurant,lobby,skyline)=>{
  const {T,hk,spec:s,m,v,pi,tau,rand,group,box,pipe,sphere,spray,beam,panel,circular,ring,slab,local,label,quad,mass}=k;
  const R=s.level62,deck=group("hopewell_revolving_table_ring",restaurant);
  const glassWall=group("hopewell_62f_window_shell",restaurant),ceiling=group("hopewell_62f_ceiling",restaurant);
  const service=group("hopewell_62f_fixed_service_core",restaurant),objects=group("hopewell_62f_service_details",restaurant);
  const opal=new T.MeshStandardMaterial({color:"#f5e2a5",emissive:"#f9d386",emissiveIntensity:1.08,
    roughness:.29,metalness:.11,transparent:true,opacity:.84,depthWrite:false});
  const lounge=new T.MeshStandardMaterial({color:"#ada48d",roughness:.83});
  const inset=new T.MeshStandardMaterial({color:"#867e70",roughness:.61});
  const slate=new T.MeshStandardMaterial({color:"#617070",roughness:.84,metalness:.17});
  const mohair=new T.MeshStandardMaterial({color:"#aca68e",roughness:.96});
  // The service core and glazing stay fixed. A narrow joint frees the
  // oak dining ring, its chairs, table settings and attached lamps.
  slab(restaurant,m.precast,0,18.12,R-.22,.46);
  slab(restaurant,m.wood,0,11.75,R-.013,.20);
  slab(deck,m.wood,11.84,17.98,R,.179);
  ring(restaurant,m.bronze,11.738,11.815,R-.002,116);
  ring(restaurant,m.bronze,18.01,18.13,R-.003,118);
  slab(restaurant,m.precast,17.997,18.47,R-.004,.34);
  circular(service,slate,7.22,7.22,R,R+3.83,0,tau,116,false,8);
  circular(service,m.gold,7.237,7.237,R+.038,R+.14,0,tau,116);
  ring(service,m.precast,0,7.23,R+3.83,118);
  const viewHeight=3.88;
  for(let i=0;i<64;i++){
    const a=i*tau/64,b=(i+1)*tau/64;
    const bottom=k.radial(17.7,R+.20,a),top=k.radial(18.53,R+viewHeight,a);
    beam(glassWall,i%4===0?m.stone:m.line,bottom,top,i%4===0?.41:.062,i%4===0?.36:.077);
    if(i%4===0){
      const end=k.radial(17.79,R+.93,b);
      beam(glassWall,m.silver,k.radial(17.79,R+.93,a),end,.032,.042);
    }
    circular(glassWall,m.curtain,17.71,18.53,R+.205,R+viewHeight,a+.001,b-.001,1);
  }
  circular(glassWall,m.stone,17.74,17.74,R,R+.22,0,tau,116);
  circular(glassWall,m.line,18.47,18.56,R+3.67,R+3.89,0,tau,128);
  // A ceiling wrapped around the room with a concealed strip at its outer edge.
  const ceilingMat=m.white.clone();ceilingMat.side=T.DoubleSide;
  ring(ceiling,ceilingMat,0,18.58,R+3.91,118);
  circular(ceiling,m.dark,18.08,18.41,R+3.69,R+3.91,0,tau,128,true);
  circular(ceiling,m.warm,17.67,17.69,R+3.863,R+3.90,0,tau,124,true);
  for(let i=0;i<56;i++){
    const a=i*tau/56;
    for(const radius of [9.22,16.9]){
      const P=k.radial(radius,R+3.888,a);
      pipe(ceiling,m.warm,P.x,P.y,P.z,.075,.032);
    }
  }

  const chairBack=new T.CapsuleGeometry(.29,.235,3,9);
  chairBack.rotateZ(pi/2);
  const seat=new T.CapsuleGeometry(.267,.063,3,9);
  const chairSeatGroup=group("hopewell_upholstered_chairs",deck);
  function chair(x,z,angle,fabric=mohair){
    const c=Math.cos(angle),sn=Math.sin(angle);
    function pt(X,y,Z){return v(x+X*c+Z*sn,y,z-X*sn+Z*c);}
    // Flatten the rounded profiles to keep the upholstery edges soft.
    k.inst(chairSeatGroup,fabric,seat,pt(0,R+.477,0),v(1.01,.146,.97),angle);
    k.inst(chairSeatGroup,fabric,chairBack,pt(0,R+.764,-.231),v(.725,.91,.185),angle);
    for(const dx of [-.205,.205]){
      for(const dz of [-.181,.181]){
        const from=pt(dx*1.19,R+.025,dz*1.16),to=pt(dx,R+.444,dz);
        beam(chairSeatGroup,m.smokedWood,from,to,.036,.041);
      }
      const left=pt(dx,R+.491,-.22),upper=pt(dx,R+.669,-.275);
      beam(chairSeatGroup,inset,left,upper,.027,.027,k.tube);
    }
  }
  function table(parent,x,z,w,d,angle,round=false){
    if(round){
      pipe(parent,m.white,x,R+.768,z,w*.5,.061);
    }else{
      const table=local("",parent,x,R,z,angle);
      box(table,m.smokedWood,0,.748,0,w+.027,.081,d+.027);
      box(table,m.white,0,.797,0,w,.033,d);
    }
    box(parent,m.gold,x,R+.35,z,round?.16:.285,.70,round?.17:.288,angle);
    box(parent,m.gold,x,R+.016,z,round?.52:.655,.032,round?.52:.55,angle);
  }
  function setting(angle,x,z){
    const base=R+.821;
    box(deck,m.smokedWood,x,base,z,.385,.009,.262,angle);
    pipe(deck,m.white,x,base+.024,z,.118,.027);
    pipe(deck,m.fabric,x,base+.038,z,.087,.007);
    const rise=v(Math.cos(angle),0,-Math.sin(angle)),away=v(Math.sin(angle),0,Math.cos(angle));
    for(const sign of [-1,1]){
      const a=v(x,base+.035,z).addScaledVector(rise,sign*.149).addScaledVector(away,-.041);
      const b=a.clone().addScaledVector(away,.19);
      beam(deck,m.silver,a,b,.012,.009);
      sphere(deck,m.silver,b.x,b.y,b.z,.015,.008,.027,angle);
    }
    const p=v(x,base+.056,z).addScaledVector(away,.111).addScaledVector(rise,.146);
    pipe(deck,m.glassware,p.x,p.y+.03,p.z,.007,.085);
    pipe(deck,m.glassware,p.x,p.y-.011,p.z,.032,.013);
    sphere(deck,m.glassware,p.x,p.y+.087,p.z,.035,.054,.035);
    box(deck,m.fabric,x-.04*rise.x,base+.049,z-.04*rise.z,.086,.013,.104,angle);
  }
  function lamp(x,z,seed){
    const r=rand(seed),a=seed*.61,shiftX=Math.cos(a)*.79,shiftZ=Math.sin(a)*.79;
    const P=[v(x,R+.025,z),v(x,R+1.88,z),v(x+shiftX*.46,R+2.53,z+shiftZ*.46),v(x+shiftX,R+2.61,z+shiftZ)];
    const curve=new T.CatmullRomCurve3(P);
    const pts=curve.getPoints(19);
    for(let j=1;j<pts.length;j++)beam(deck,m.gold,pts[j-1],pts[j],.031,.031,k.tube);
    pipe(deck,m.bronze,x,R+.041,z,.182,.082);
    const f=P.at(-1);
    beam(deck,m.gold,f,v(f.x,f.y-.22,f.z),.019,.019,k.tube);
    sphere(deck,opal,f.x,f.y-.53,f.z,.434,.418,.424,0,true);
    for(let i=0;i<36;i++){
      const cos=1-2*(i+.54)/36,angle=i*2.399,radius=Math.sqrt(1-cos*cos);
      const x=f.x+Math.sin(angle)*radius*.427,z=f.z+Math.cos(angle)*radius*.425,y=f.y-.53+cos*.416;
      sphere(deck,i%4===0?m.gold:m.warm,x,y,z,.022+r()*.034,.016+r()*.021,.022+r()*.034,angle);
    }
  }
  for(let i=0;i<34;i++){
    const a=(i+.32)*tau/34;
    const radius=16.12,where=k.radial(radius,R,a);
    const long=v(Math.cos(a),0,-Math.sin(a)),deep=v(Math.sin(a),0,Math.cos(a));
    const w=i%5===0?1.63:1.26,d=.77;
    table(deck,where.x,where.z,w,d,a);
    for(const side of [-1,1]){
      const seat=where.clone().addScaledVector(deep,side*.674);
      chair(seat.x,seat.z,a+(side===1?pi:0),i%4===0?lounge:mohair);
      const p=where.clone().addScaledVector(deep,side*.162);
      setting(a+(side===1?pi:0),p.x,p.z);
    }
    if(i%3===0){
      for(const side of [-1,1]){
        const p=where.clone().addScaledVector(long,side*(w/2+.24));
        chair(p.x,p.z,a+side*pi/2);
      }
    }
    if(i%4===1){
      const p=where.clone().addScaledVector(long,-1.23);
      lamp(p.x,p.z,i+434);
    }
  }
  for(let i=0;i<18;i++){
    const a=(i+.51)*tau/18,p=k.radial(13.39,R,a);
    table(deck,p.x,p.z,1.32,1.05,a,i%3!==0);
    for(const b of [a,a+pi,a+pi*.5,a-pi*.5]){
      const x=p.x+Math.sin(b)*.84,z=p.z+Math.cos(b)*.84;
      chair(x,z,b+pi,lounge);
      setting(b+pi,p.x+Math.sin(b)*.307,p.z+Math.cos(b)*.307);
    }
    if(i%4===0){
      pipe(deck,m.bronze,p.x,R+.862,p.z,.045,.103);
      for(let j=0;j<8;j++)sphere(deck,j%2?m.potLeaf[2]:m.fabric,p.x+Math.sin(j*2.4)*.045,
        R+.947+Math.sin(j)*.028,p.z+Math.cos(j*2.4)*.045,.026,.045,.027);
    }
  }
  const poster=local("hopewell_62f_reception_sign",service,0,R,-7.31,pi);
  label(poster,["THE GRAND BUFFET","自 助 山     62/F"],0,2.12,.017,5.00,1.35,0,{text:"#f4db9b",font:"Georgia"});
  const food=[m.wine,m.potLeaf[3],m.poolDeck,m.warm,m.sand];
  const counters=[
    [.28,"海鮮  SEAFOOD"],[1.12,"熱盤  HOT KITCHEN"],[1.95,"甜品  DESSERTS"],
    [2.84,"精選  CHEF'S TABLE"],[3.74,"冷盤  COLD CUTS"],[4.59,"茶點  PASTRIES"],[5.58,"飲品  DRINKS"]
  ];
  for(const [i,[az,name]] of counters.entries()){
    const q=k.radial(9.63,R,az);
    const bar=local(`hopewell_buffet_counter_${i+1}`,objects,q.x,q.y,q.z,az);
    box(bar,m.gold,0,.464,0,4.61,.93,1.27);
    box(bar,m.plaza,0,.969,0,4.68,.122,1.41);
    box(bar,m.darkTile,0,.11,0,4.65,.20,1.28);
    for(const x of [-2.18,-1.64,-1.1,-.56,0,.56,1.1,1.64,2.18]){
      box(bar,m.bronze,x,.60,.641,.034,.715,.045);
    }
    if(i>0&&i!==3){
      for(const x of [-1.02,1.02])box(bar,m.silver,x,1.16,-.21,1.68,.32,.62);
    }
    if(i===0||i===4){
      for(const x of [-1.89,0,1.89])box(bar,m.glassware,x,1.34,.24,.031,.64,.72);
      box(bar,m.glassware,0,1.64,.22,4.20,.031,.76);
    }
    for(let j=0;j<4;j++){
      const x=-1.62+j*1.08;
      pipe(bar,m.white,x,1.052,.36,.237,.028);
      for(let n=0;n<8;n++){
        const angle=n*2.399,rad=.03+.164*(n/8);
        sphere(bar,food[(j+n+i)%5],x+Math.sin(angle)*rad,1.098+n%3*.019,
          .36+Math.cos(angle)*rad,.041+(n%3)*.011,.045,.046,angle);
      }
    }
    label(bar,[name],0,.775,.67,2.91,.292,0,{text:"#ffeecc",color:"#756048"});
  }

  // Mid-rise and harbour profiles locate the view. Low-contrast materials
  // reproduce the aerial haze, with a soft sky behind the distant ridges.
  const elevationTexture=k.texture(256,(c,n)=>{
    const r=rand(310);
    c.fillStyle="#aeb7b2";c.fillRect(0,0,n,n);
    for(let y=0;y<n;y+=16) for(let x=0;x<n;x+=32){
      const shade=102+Math.round(r()*32);
      c.fillStyle=`rgb(${shade},${shade+13},${shade+18})`;
      c.fillRect(x+3,y+3,23,8);
      if(r()>.38){c.fillStyle="#b9c5c054";c.fillRect(x+4,y+3,20,.91);}
      c.fillStyle="#79858249";c.fillRect(x,y+13,31,1);
    }
  });
  const distancePalette=["#99a5a5","#b4aea6","#8ea1a6","#bcb9ae","#92a6af","#8c9da1","#a9ada3"].map(color=>
    new T.MeshStandardMaterial({color,map:elevationTexture,roughness:.96,emissive:color,emissiveIntensity:.25}));
  const farSea=new T.MeshBasicMaterial({color:"#779eab"});
  const farGround=new T.MeshBasicMaterial({color:"#9eaaa4"});
  const sky=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{bottom:{value:new T.Color("#cad8d6")},top:{value:new T.Color("#8eb4cc")}},
    vertexShader:`varying vec3 cameraDir; void main(){cameraDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
    fragmentShader:`uniform vec3 bottom,top; varying vec3 cameraDir;
      void main() {float h=clamp(normalize(cameraDir).y*2.4+.12,0.,1.); gl_FragColor=vec4(mix(bottom,top,h),1.);
      #include <colorspace_fragment>
      }`});
  const skyObject=k.mesh(skyline,new T.SphereGeometry(1660,40,24),sky);skyObject.position.y=182;
  const Rng=rand(1413);
  box(skyline,farSea,0,-7,-342,2240,2,1350);
  box(skyline,farGround,0,-2,31,1440,4,490);
  box(skyline,farGround,121,-5,-730,1270,5,277);
  for(let i=0;i<105;i++){
    const z=-18-Rng()*194,x=-343+Rng()*671;
    if(Math.hypot(x,z)<48)continue;
    const tall=36+Rng()**1.62*148,w=10+Rng()*26,d=9+Rng()*24;
    const mat=distancePalette[i%distancePalette.length],az=Rng()*.38-.19;
    box(skyline,mat,x,tall/2,z,w,tall,d,az);
    if(i%3!==0)box(skyline,mat,x+.11*w,tall+1.56,z,d*.42,3.1,d*.51,az);
    if(i%5===0){
      box(skyline,farGround,x,tall+.105,z,w+.42,.24,d+.26,az);
      box(skyline,distancePalette[(i+5)%7],x+.27*w,tall+2.24,z-.05*d,.23*w,4.46,.19*d,az);
    }
    if(i%5===0)for(let y=16;y<tall-2;y+=8.5){
      box(skyline,distancePalette[(i+3)%7],x,y,z+d*.51,w-.46,.69,.57);
    }
  }
  for(let i=0;i<67;i++){
    const z=-648-Rng()*179,x=-420+Rng()*1050;
    const tall=55+Rng()**1.65*141,w=10+Rng()*28,d=10+Rng()*20;
    box(skyline,distancePalette[(i+3)%7],x,tall*.5,z,w,tall,d,.24);
  }
  const toLocal=(lon,lat)=>{
    const east=(lon-s.origin[0])*103060,south=(s.origin[1]-lat)*110735;
    const a=s.heading*pi/180;
    return [(east*Math.cos(a)+south*Math.sin(a))*.46,(-east*Math.sin(a)+south*Math.cos(a))*.46];
  };
  for(const [lon,lat,H,W,D,type] of [
    [114.1593,22.28545,415,51,52,"ifc"],[114.16015,22.27937,315,54,54,"boc"],
    [114.1686,22.28296,375,62,58,"centralplaza"],[114.17824,22.27965,267,52,50,"times"],
    [114.16011,22.30308,484,62,71,"icc"],[114.1712,22.28496,88,143,96,"hkcec"]
  ]){
    const [x,z]=toLocal(lon,lat),h=H*.68,w=W*.52,d=D*.50;
    box(skyline,distancePalette[4],x,h*.46,z,w,h*.92,d);
    if(type==="ifc"||type==="icc"){
      box(skyline,distancePalette[4],x,h*.955,z,w*.83,h*.07,d*.9);
      box(skyline,distancePalette[4],x,h*.996,z,w*.68,h*.022,d*.83);
    }else if(type==="centralplaza"){
      pipe(skyline,distancePalette[3],x,h*.951,z,w*.29,h*.086);
      pipe(skyline,distancePalette[5],x,h+6,z,w*.033,12);
    }else if(type==="boc"){
      for(const [off,l] of [[-.24,.12],[.12,.066]])box(skyline,distancePalette[5],x+w*off,h*(.901+l/2),z,w*.30,h*l,d*.63);
    }
  }
  const hillPalette=new T.MeshBasicMaterial({color:"#91a6a3"});
  for(let n=0;n<22;n++){
    const a=-1.60+n*.16;
    sphere(skyline,hillPalette,Math.cos(a)*924,-33,Math.sin(a)*822,96+Rng()*154,71+Rng()*112,93+Rng()*109);
  }

  // The Kennedy Road lift lobby uses the documented curved stone bands,
  // bronze floor numerals, pale polished tiles and the bay lighting.
  const y=s.level17;
  const hall=[[-16.4,-5.2],[5.37,-5.2],[8.74,4.79],[8.7,15.26],[4.56,20.03],
    [-13.38,20.72],[-19.19,15.38],[-19.25,4.65]];
  mass(lobby,m.lobbyTile,hall,y-.31,y);
  const soffit=m.stone.clone();soffit.side=T.DoubleSide;
  k.ground(lobby,soffit,hall,y+4.01);
  for(const [x1,z1,x2,z2] of [[-16.4,-5.2,5.37,-5.2],[5.37,-5.2,8.74,4.79],[8.74,4.79,8.7,15.26],
    [8.7,15.26,4.56,20.03],[-13.38,20.72,-19.19,15.38],[-19.19,15.38,-19.25,4.65],
    [-19.25,4.65,-16.4,-5.2]]){
    const length=Math.hypot(x2-x1,z2-z1),angle=Math.atan2(z1-z2,x2-x1);
    box(lobby,m.stone,(x1+x2)/2,y+2.014,(z1+z2)/2,length+.09,4.028,.26,angle);
    box(lobby,m.smokedWood,(x1+x2)/2,y+.143,(z1+z2)/2,length+.09,.286,.31,angle);
  }
  for(const [x,z,turn] of [[7.51,4.6,-pi/2],[8.55,9.15,-pi/2],[8.50,13.67,-pi/2],[-17.43,10.01,pi/2]]){
    box(lobby,m.dark,x,y+1.69,z,.14,3.42,4.26);
    panel(lobby,m.glass,x-.083*Math.sign(x),y+1.68,z,4.12,3.26,turn);
    for(const dz of [-2.067,0,2.067])box(lobby,m.bronze,x-.116*Math.sign(x),y+1.68,z+dz,.071,3.39,.037);
    box(lobby,m.bronze,x-.096*Math.sign(x),y+.229,z,.061,.285,4.18);
  }
  const core=local("hopewell_curved_lift_bank",lobby,-5.83,y,1.37,0);
  const a0=-1.60,a1=1.59,radius=7.68,bankLow=0,bankHigh=3.62;
  const doors=[
    {a:-1.25,label:["31","25","3"]},{a:-.82,label:["38","33","3"]},{a:-.39,label:["44","39"]},
    {a:.045,label:["51","46"]},{a:.48,label:["55","52"]},{a:.915,label:["56","17"]},{a:1.36,label:["60","56"]}
  ];
  for(let j=0;j<=49;j++){
    const a=a0+(a1-a0)*j/50,b=a+(a1-a0)/50;
    const mid=(a+b)/2,open=doors.some(door=>Math.abs(door.a-mid)<.132);
    if(!open){
      circular(core,m.stone,radius,radius,bankLow,bankHigh,a,b,1);
      for(let i=1;i<56;i++)
        circular(core,m.reveal,radius+.023,radius+.023,i*.066,i*.066+.013,a,b,1);
    }else circular(core,m.stone,radius,radius,2.66,bankHigh,a,b,1);
  }
  circular(core,m.bronze,radius+.018,radius+.018,3.59,3.649,a0,a1,76);
  circular(core,m.warm,radius+.051,radius+.051,3.653,3.710,a0,a1,76);
  for(const {a,label:digits} of doors){
    const q=k.radial(radius-.069,0,a),lift=local("",core,q.x,0,q.z,a);
    box(lift,m.dark,0,1.298,-.149,1.95,2.59,.359);
    for(const dx of [-.966,.966])box(lift,m.bronze,dx,1.309,.072,.10,2.64,.119);
    box(lift,m.bronze,0,2.611,.07,2.03,.126,.113);
    for(const dx of [-.444,.444])box(lift,m.lightMetal,dx,1.24,.055,.875,2.48,.08);
    label(lift,digits,1.29,1.56,.098,.38,1.35,0,{text:"#4e493e"});
    label(lift,["↑ 17"],-.73,2.849,.107,.32,.20,0,{text:"#7c5245"});
    box(lift,m.silver,1.10,1.07,.106,.070,.292,.031);
    pipe(lift,m.warm,1.12,1.07,.13,.018,.035);
  }
  label(core,["17/F"],.06,3.193,7.713,2.16,.91,0,{text:"#675d4c",font:"Georgia"});
  // Offset statuary plinth and seating appear beyond the lift doors.
  const seating=local("hopewell_17f_waiting_area",lobby,-12.61,y,16.02,.22);
  box(seating,m.smokedWood,0,.19,0,4.37,.37,1.65);
  box(seating,m.fabric,0,.479,-.04,4.10,.23,1.43);
  box(seating,m.fabric,-.03,.86,-.63,4.22,.76,.36);
  for(const xx of [-2.01,2.02])box(seating,m.fabric,xx,.635,-.02,.28,.43,1.37);
  box(seating,m.darkTile,-.80,.011,2.07,4.13,.022,2.53);
  box(seating,m.bronze,-.81,.32,2.0,1.73,.621,.65);
  box(seating,m.white,-.81,.648,2.0,1.82,.088,.72);
  for(const [x,z] of [[6.19,14.2],[-13.30,10.1],[-17.14,17.02]]){
    pipe(lobby,m.stone,x,y+.404,z,.392,.81);
    pipe(lobby,m.soil,x,y+.807,z,.359,.02);
    hk.contact(lobby,x,y+.012,z,1.35,1.35,.28);
    for(let i=0;i<9;i++){
      const a=i*2.39,r=.12+(i%3)*.10;
      spray(lobby,m.leaf[i%5],x+Math.sin(a)*r,y+1.16+.36*(i%4)/4,z+Math.cos(a)*r,.46,.42,.46,i,i%2===1);
    }
  }
  for(let i=0;i<12;i++){
    const a=a0+(a1-a0)*i/11,q=k.radial(10.43,y+3.963,a);
    pipe(lobby,m.warm,q.x,q.y,q.z,.13,.039);
  }
  const chandelier=local("hopewell_17f_lobby_ceiling_fitting",lobby,-3.73,y,15.43,.02);
  pipe(chandelier,m.bronze,0,3.67,0,1.84,.24);
  for(const [r,h] of [[1.688,3.64],[1.46,3.31],[1.21,3.02]]){
    circular(chandelier,m.gold,r,r,h-.10,h+.025,0,tau,72);
    circular(chandelier,m.warm,r-.023,r-.023,h-.13,h-.092,0,tau,72);
    for(let i=0;i<54;i++){
      const a=i*tau/54,p=k.radial(r-.13,h-.20,a);
      sphere(chandelier,opal,p.x,p.y,p.z,.047,.122+(i%3)*.025,.047);
    }
  }
  const lobbyLight=new T.PointLight("#ffdfb6",39,28,1.84);
  lobbyLight.position.set(-3.70,y+3.1,15.43);lobby.add(lobbyLight);
  const fill=new T.PointLight("#fff3db",19,16,1.8);
  fill.position.set(1.29,y+2.91,8.25);lobby.add(fill);
  restaurant.userData.setMode=view=>{
    ceiling.visible=view==="restaurant";
    glassWall.visible=view==="restaurant";
  };
  return deck;
};
