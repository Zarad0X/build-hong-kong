// Existing two-storey pier. The round heads and the offset parallel wings follow LandsD survey imagery.
window.buildStarFerryTerminal=k=>{
  const {T,map,spec,pier,ground,lights,group,local,v,up,pi,tau,m,M,mix,box,beam,cylinder,inst,
    tube,solid,surface,prism,polygon,sign,lamp,random}=k;
  const {base,upper,roof,west,east}=spec,rand=random(182);
  const concourse=group("star_ferry_salisbury_road_concourse",pier),platform=group("star_ferry_landward_upper_floor",concourse),
    cover=group("star_ferry_main_roof",concourse),passage=group("star_ferry_public_canopy",concourse);
  const zBack=x=>mix(-18.36,-6.45,(x+37.9)/103.0)+Math.sin((x+38)*.089)*.72;
  const bank=[[-38.4,-12.0],[-19.2,-8.2],[9.7,-3.8],[33.8,-.17],[61.35,-.01],[69.3,-12.47],
    [66.2,10.9],[57.9,16.22],[37.2,16.32],[13.42,11.30],[-15.71,2.54],[-19.97,9.05],[-35.44,6.17]];
  const north=[[-38.25,-12.2],[-37.36,-19.12],[-15.88,-14.82],[7.57,-12.86],[33.0,-9.18],[59.77,-7.80],[65.7,-7.14],
    [65.71,10.77],[59.12,13.74],[38.36,13.70],[13.31,9.15],[-16.2,1.42],[-35.64,4.78]];
  const roofBorder=[[-38.9,-11.28],[-37.60,-18.96],[-13.70,-14.81],[8.7,-12.31],[31.91,-9.74],[60.10,-7.61],
    [66.50,-7.18],[66.18,10.93],[58.34,14.78],[38.0,14.41],[13.40,10.17],[-16.31,2.12],[-35.66,5.85]];
  prism(concourse,m.slab,bank,base-.53,base-.045,m.plaza);
  prism(platform,m.slab,north,upper-.26,upper,m.plaza);
  prism(cover,m.pale,roofBorder,roof-.235,roof,m.roof);
  function along(a,b,t,Y){
    return v(mix(a[0],b[0],t),Y,mix(a[1],b[1],t));
  }
  function rails(p,a,b,y,height,paint=m.iron,{step=1.03,star=false}={}){
    const N=Math.max(1,Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/step));
    for(const dy of [.13,height*.46,height*.69,height]){
      beam(p,paint,along(a,b,0,y+dy),along(a,b,1,y+dy),dy===height?.034:.024,dy===height?.040:.022,tube);
    }
    for(let i=0;i<=N;i++){
      const at=along(a,b,i/N,y);
      box(p,paint,at.x,y+height*.50,at.z,.051,height,.056);
      if(!map&&star&&i<N){
        const center=along(a,b,(i+.5)/N,y+.53),dx=b[0]-a[0],dz=b[1]-a[1],n=Math.hypot(dx,dz);
        const corner=j=>v(center.x+dx/n*Math.cos(pi*.5+j*tau/5)*.31,center.y+Math.sin(pi*.5+j*tau/5)*.31,center.z+dz/n*Math.cos(pi*.5+j*tau/5)*.31);
        for(let j=0;j<5;j++)beam(p,paint,corner(j),corner(j+2),.016,.018);
      }
    }
  }
  function stair(p,x,z,w,from,to,L,turn=0){
    const q=local("star_ferry_concourse_stair",p,x,from,z,turn);
    const N=Math.ceil((to-from)/.163);
    for(let i=1;i<=N;i++){
      const h=i*(to-from)/N,z=i*L/N;
      box(q,m.slab,0,h-.116,z,w,.228,L/N+.018);
      box(q,m.edge,0,h+.011,z-L/N*.42,w,.021,.053);
      if(!map&&i%4===0)box(q,m.yellow,0,h+.011,z-L/N*.42,w*.86,.015,.031);
    }
    for(const s of [-1,1]){
      const x=s*(w/2-.052);
      beam(q,m.pierGreen,v(x,.31,0),v(x,to-from+.31,L),.423,.149);
      beam(q,m.railWhite,v(x,1.005,.027),v(x,to-from+1.005,L),.038,.038,tube);
      for(let j=0;j<=8;j++){
        const h=j*(to-from)/8,z=j*L/8;
        beam(q,m.iron,v(x,h+.07,z),v(x,h+.976,z),.031,.030,tube);
      }
    }
    return q;
  }
  function masonrySide(p,m,a,b,y,Y,out){
    const points=[along(a,b,0,y),along(a,b,1,y),along(a,b,1,Y),along(a,b,0,Y)];
    surface(p,m,points,out,points.map(o=>[(o.x+o.z)*.29,o.y*.34]));
  }
  // White upper-floor frontage with deep pilasters and groups of tall small-pane windows.
  const faceNorth=group("star_ferry_landward_glazing",concourse);
  const facade=[
    [-36.5,-17.46],[-25.3,-15.42],[-9.0,-12.87],[3.85,-11.22],[17.87,-9.13],[30.25,-7.15],[49.83,-6.58],[63.97,-6.17]
  ];
  for(let i=1;i<facade.length;i++){
    const a=facade[i-1],b=facade[i],dx=b[0]-a[0],dz=b[1]-a[1],yaw=-Math.atan2(dz,dx),L=Math.hypot(dx,dz);
    const p=local("",faceNorth,a[0],0,a[1],yaw),W=L;
    box(p,m.pierWhite,W*.50,upper+.379,0,W,.76,.18);
    box(p,m.pale,W*.50,roof-.26,0,W,.40,.24);
    const glass=i!==1&&i!==4||i===4&&map;
    if(glass){
      const count=Math.round(W/1.11),width=W/count;
      for(let j=0;j<count;j++){
        const x=(j+.5)*width,y0=upper+.78,y1=roof-.43;
        box(p,m.glassDark,x,(y0+y1)*.5,.021,width-.112,y1-y0,.11);
        box(p,m.railWhite,x-width*.5+.038,(y0+y1)*.5,-.056,.085,y1-y0+.069,.126);
        for(const f of [.02,.33,.72,.99])
          box(p,m.railWhite,x,mix(y0,y1,f),-.061,width-.040,.065,.125);
        if(j%3===2&&!map){
          box(p,m.glassCool,x,y0+(y1-y0)*.65,-.048,width-.127,.75,.074);
          box(p,m.zinc,x,y0+(y1-y0)*.833,-.047,width-.087,.051,.11);
        }
      }
    } else{
      box(p,m.pierWhite,W*.50,(upper+.76+roof-.43)*.5,0,W,roof-.43-upper-.76,.19);
      if(!map)for(const x of [W*.31,W*.63]){
        box(p,m.dark,x,roof-.89,-.117,.49,.136,.107);
        box(p,m.railWhite,x,roof-.821,-.149,.57,.102,.178);
      }
    }
    box(p,m.pale,.095,(upper+roof)*.5,-.107,.27,roof-upper,.274);
  }
  for(const s of [-1,1]){
    const a=s<0?[-37.5,-11.8]:[65.3,-6.3],b=s<0?[-35.32,5.36]:[65.16,10.65];
    masonrySide(concourse,m.pierWhite,a,b,upper,roof-.18,v(s,0,0));
  }
  const harbourWall=group("star_ferry_harbour_side_concourse_windows",concourse);
  const harbourAxis=[[-20.0,-.02],[-16.4,2.1],[10.2,8.40],[30,12.69],[39.8,14.6],[56.8,13.6]];
  for(let i=1;i<harbourAxis.length;i++){
    const a=harbourAxis[i-1],b=harbourAxis[i],length=Math.hypot(b[0]-a[0],b[1]-a[1]),N=Math.ceil(length/1.19);
    const normal=v(a[1]-b[1],0,b[0]-a[0]).normalize();
    masonrySide(harbourWall,m.pierWhite,a,b,upper,upper+.66,normal);
    masonrySide(harbourWall,m.pierWhite,a,b,roof-.47,roof-.24,normal);
    for(let j=0;j<N;j++){
      const A=along(a,b,j/N,0),B=along(a,b,(j+1)/N,0),X=A.clone().lerp(B,.5);
      const rot=-Math.atan2(B.z-A.z,B.x-A.x);
      box(harbourWall,m.glassDark,X.x,(upper+roof+.19)*.5,X.z,length/N-.14,roof-upper-1.11,.12,rot);
      box(harbourWall,m.pale,A.x,(upper+roof)*.5,A.z,.118,roof-upper,.145,rot);
      for(const y of [upper+1.72,roof-.97])box(harbourWall,m.railWhite,X.x,y,X.z,length/N,.056,.155,rot);
    }
    if(!map)for(let j=1;j<N;j+=5){
      const A=along(a,b,(j+.46)/N,base+1.15);
      box(harbourWall,m.roof,A.x,A.y,A.z,.66,.477,.51);
      box(harbourWall,m.black,A.x,A.y,A.z+.261,.42,.315,.027);
    }
  }

  // The existing shallow walkway roof has an exposed steel underside over the full frontage.
  const canopy=[
    [-36.7,-25.6],[-15.4,-21.38],[4.06,-18.60],[24.75,-15.69],[40.1,-14.10],[53.93,-13.59],[65.19,-10.91],
    [65.19,-3.51],[53.93,-3.97],[40.1,-4.93],[24.75,-6.45],[4.06,-9.92],[-15.4,-12.86],[-37.7,-17.34]
  ];
  prism(passage,m.weather,canopy,5.13,5.57,m.roof);
  polygon(passage,m.plaza,canopy,base+.024,.43);
  const neutralCanopy=M("#b4b7ad",.87,{emissive:"#768074",emissiveIntensity:.13});
  polygon(passage,neutralCanopy,canopy,5.112,.48,[],v(0,-1,0));
  const edge=group("star_ferry_concourse_weathered_fascia",passage);
  for(let i=1;i<7;i++){
    const a=canopy[i-1],b=canopy[i],dx=b[0]-a[0],dz=b[1]-a[1],spacing=Math.hypot(dx,dz);
    const n=v(dz,0,-dx).normalize(),yaw=-Math.atan2(dz,dx);
    masonrySide(edge,m.steel,a,b,5.08,5.63,n);
    if(!map)for(let j=1;j<Math.floor(spacing/.92);j++){
      const p=along(a,b,(j+.63)/Math.floor(spacing/.92),5.20);
      beam(edge,m.steel,p,p.clone().add(v(-n.x*7.12,0,-n.z*7.12)),.088,.103);
      beam(edge,neutralCanopy,p,p.clone().add(v(-n.x*6.90,-.312,-n.z*6.90)),.038,.045);
    }
    for(let j=0;j<Math.ceil(spacing/9.35);j++){
      const p=along(a,b,(j+.34)/Math.ceil(spacing/9.35),0).addScaledVector(n,-.55);
      if(Math.abs(p.x-48.1)<3.94||Math.abs(p.x+26.1)<3.73)continue;
      box(passage,m.pierWhite,p.x,(base+5.12)*.5,p.z,.33,5.12-base,.35,yaw);
      box(passage,m.pierGreen,p.x,base+.31,p.z,.343,.62,.359,yaw);
      if(!map){
        box(passage,m.coldLamp,p.x,4.94,p.z+2.9,1.29,.057,.111,yaw);
        box(passage,m.iron,p.x,5.018,p.z+2.9,1.37,.043,.153,yaw);
        for(const x of [-.108,0,.108]){
          box(passage,m.yellow,p.x,base+.056,p.z+2.65+x,spacing*.46,.022,.037,yaw);
        }
      }
    }
  }

  const stores=group("star_ferry_kiosks_and_turnstiles",concourse);
  // Shopfronts face the sheltered passage between the two routes.
  const vendors=[
    [-19.7,-10.5,4.62,"紀念品","SOUVENIRS","#87a086"],[-13.75,-9.35,5.65,"找換","MONEY CHANGE","#d1ae65"],
    [-6.4,-8.18,7.96,"天星小輪有限公司","THE “STAR” FERRY COMPANY, LIMITED","#44798a"],
    [3.98,-6.66,6.20,"小食","SNACKS & DRINKS","#819784"],[11.18,-5.67,7.1,"旅遊紀念品","KOWLOON SOUVENIRS","#95815f"],
    [21.5,-4.3,6.89,"售票處","TICKETS","#4e746d"],[31.8,-3.1,6.71,"便利店","REFRESHMENTS","#627966"]
  ];
  for(const [x,z,w,zh,en,c] of vendors){
    const p=local("star_ferry_retail_bay",stores,x,base,z,-.15);
    box(p,m.slab,0,1.16,1.21,w,2.31,2.64);
    box(p,m.blackout,0,.885,-.139,w-.26,1.70,.142);
    for(const x of [-w*.47,w*.47]){
      box(p,m.roof,x,1.13,-.26,.24,2.40,.23);
    }
    if(!map){
      box(p,m.pierGreen,0,.231,-.35,w-.41,.462,.159);
      box(p,m.railWhite,0,.457,-.48,w-.4,.082,.287);
      box(p,m.coldLamp,0,1.894,-.421,w-.49,.057,.106);
      box(p,m.zinc,0,2.16,-.28,w-.28,.45,.18);
      sign(p,[zh,en],0,2.165,-.411,w-.31,.40,{angle:pi,bg:c,star:zh==="天星小輪有限公司",ink:"#f6efce"});
      for(let i=0;i<5;i++){
        const z=-.235,x=(i-2)*w*.163;
        box(p,m.glassDark,x,1.05,z,.15+w*.149,1.55,.089);
        box(p,m.steel,x-w*.078,1.07,-.09,.042,1.63,.046);
        if(i!==2||!en.startsWith("THE")){
          for(let j=0;j<3;j++){
            const y=.48+j*.48;
            box(p,m.deckWood,x,y,z-.20,w*.14,.037,.331);
            for(let r=0;r<4;r++)box(p,r%3===0?m.orange:r%2?m.roof:m.greenLamp,x+(r-1.5)*w*.031,y+.085,z-.145,w*.022,.122,.087);
          }
        }
      }
    }
  }
  function routeHeaders(name,eastWing){
    const x=eastWing?48.1:-26.1,z=eastWing?-10.65:-16.1,rot=eastWing?-.12:-.15;
    const p=local("star_ferry_"+name+"_entry",stores,x,base,z,rot),english=eastWing?"WAN CHAI":"CENTRAL",zh=eastWing?"灣仔":"中環";
    box(p,m.pierWhite,-4.19,1.45,.10,.29,2.9,.54);
    box(p,m.pierWhite,4.2,1.45,.10,.29,2.9,.54);
    box(p,m.iron,0,2.77,.1,8.64,.196,.36);

    sign(p,["往"+zh+"（下層）","TO "+english+" · LOWER DECK"],0,2.18,2.08,5.71,.38,{angle:pi,ink:"#eeeece",bg:"#365e5e"});
    sign(p,["出口","EXIT"],3.63,2.7,-.187,1.07,.39,{angle:pi,ink:"#effbe8",bg:"#557963"});
    if(!map){
      // The route fascia sits below the soffit, in front of the girder.
      for(const s of [-1,1]){
        box(p,m.pierGreen,4.19*s,.476,-.02,.337,.922,.377);
        box(p,m.pierWhite,4.19*s,1.011,-.029,.352,.072,.409);
        box(p,m.pierGreen,3.62*s,.42,.24,.82,.823,.17);
        for(let j=0;j<3;j++)cylinder(p,m.steel,s*(2.74+j*.19),.51,-.28,.048,1.00);
        box(p,m.pierGreen,3.01*s,.99,-.28,.643,.063,.139);
      }
      box(p,m.darkGreen,0,2.207,-.408,6.98,.592,.124);
      sign(p,["往"+zh+"（上層）","TO "+english+"   UPPER DECK"],0,2.207,-.478,6.86,.53,{angle:pi,bg:"#34789a",star:true});
      for(let i=-2;i<=2;i++){
        box(p,m.iron,1.31*i,2.557,-.67,1.14,.083,.213);
        box(p,m.coldLamp,1.31*i,2.502,-.67,1.06,.028,.132);
      }
      for(const s of [-1,1]){
        box(p,m.slab,3.72*s,1.035,.48,1.02,2.07,.25);
        box(p,m.pierGreen,3.72*s,.503,.298,1.02,1.004,.129);
        box(p,m.iron,3.72*s,1.537,.303,.775,.826,.092);
        sign(p,["天星小輪","STAR FERRY"],3.72*s,1.76,.243,.708,.282,{angle:pi,star:true});
        for(let j=0;j<7;j++)box(p,j===1?m.yellow:m.cream,3.72*s,1.54-j*.05,.237,.7,.035,.024);
      }
      for(let i=0;i<6;i++)for(let j=0;j<4;j++)box(p,m.gold,(j-1.5)*.092,.074,-.9-i*.46,.032,.026,.404);
    }
    const yaw=eastWing?-.105:.10;
    stair(concourse,x+1.14,z+3.88,3.32,base,upper,8.85,yaw);
    for(let j=0;j<4;j++){
      const a=(j-1.5)*.89;
      box(p,m.darkGreen,a,.48,2.78,.374,.921,.426);
      box(p,m.zinc,a,.975,2.78,.353,.098,.42);
      box(p,m.greenLamp,a,.968,2.59,.244,.065,.032);
      beam(p,m.zinc,v(a+.178,.863,2.70),v(a+.501,.863,3.05),.035,.035,tube);
    }
  }
  routeHeaders("wan_chai",true);routeHeaders("central",false);
  if(!map){
    for(const [x,z,zh,en] of [[7.5,-13.75,"往中環（上層）","TO CENTRAL (UPPER DECK) →"],
      [25.3,-11.18,"往灣仔（上層）","TO WAN CHAI (UPPER DECK) →"]]){
      box(passage,m.iron,x,4.817,z,.122,.431,4.42);
      sign(passage,[zh,en],x-.069,4.821,z,4.20,.401,{angle:-pi/2,ink:"#f6f2df",bg:"#407c9d",align:"left"});
      for(const s of [-1,1])beam(passage,m.steel,v(x,4.99,z+s*1.64),v(x,5.205,z+s*1.64),.033,.033,tube);
    }
    for(const [x,z] of [[-31,-19],[-16,-16],[-1,-14],[14,-12],[28,-10],[43,-9],[57,-9]]){
      lamp(lights,x,4.86,z,43,"#e9f5e6",14);
    }
    for(let i=0;i<22;i++){
      const x=-33+i*4.49,z=zBack(x)+.83,len=16+Math.max(0,x)*.076;
      box(cover,m.edge,x,roof+.016,z+len/2,.074,.037,len);
      box(cover,m.pale,x+.073,roof+.036,z+len/2,.085,.043,len);
      for(let j=0;j<4;j++)box(cover,m.zinc,x,roof+.068,z+2+j*3.92,.22,.078,.094);
    }
    for(const x of [-18,-11,-4,5,13,23,34,43,54]){
      const p=local("",cover,x,roof,zBack(x)+8,.11);
      box(p,m.zinc,0,.32,0,1.17,.58,.77);
      box(p,m.iron,0,.27,-.391,1.045,.397,.038);
      for(let i=0;i<6;i++)box(p,m.steel,(i-2.5)*.148,.28,-.415,.031,.374,.039);
    }
    for(const x of [-32.5,-25.3,-18.5,-5.4,3.2,18.8,27.7,37.5,48,58.3]){
      const z=mix(-16.65,-7.22,(x+32)/93);
      box(cover,m.roof,x,.123+roof,z,.50,.243,1.57);
    }
    for(const x of [-8.65,11.04,23.53]){
      const z=mix(-7.7,4.02,(x+12)/54);
      beam(cover,m.steel,v(x,roof,z),v(x,roof+3.44,z),.037,.037,tube);
      if(x===11.04){
        const dye=M("#214c72",.87,{side:T.DoubleSide});
        const A=v(x,roof+3.39,z),B=v(x+1.74,roof+3.36,z+.43),C=v(x+1.74,roof+2.36,z+.42),D=v(x,roof+2.52,z);
        surface(cover,dye,[A,B,C,D],null);
        sign(cover,"★",x+.77,roof+2.89,z+.214,.51,.48,{bg:null,ink:"#f0d9db"});
      }
    }
  }

  function prepareWing(name,wing){
    const {x,root,curve,width,opening}=wing,R=width/2,o=(opening[0]+opening[1])*.5,
      left=x-R,right=x+R,head=curve+R;
    const f=group(`star_ferry_${name}_wing`,pier),headHall=group(`star_ferry_${name}_rounded_head`,f),
      service=group(`star_ferry_${name}_waiting_rooms`,f),post=group(`star_ferry_${name}_piles_and_fenders`,f),
      ramp=group(`star_ferry_${name}_berth`,f),rCover=group(`star_ferry_${name}_roof`,f);
    const cap=Array.from({length:map?19:57},(_,i)=>{
      const a=i*pi/((map?19:57)-1);
      return [x+R*Math.cos(a),curve+R*Math.sin(a)];
    });
    const outline=[[left-2.55,root-5.35],[right+4.16,root-6.61],[right+1.80,root+1.8],
      [right,root+8],...cap,[left,root+8],[left-1.13,root+2.7]];
    prism(f,m.slab,outline,base-.47,base,m.plaza);
    const primarySide=name==="west"?1:-1; // Inner berth in each wing.
    const gapX=x+primarySide*R;
    function floorSegment(z1,z2,y,node,shade=m.plaza,left= x-R+.03,right=x+R-.03){
      box(node,m.slab,(left+right)*.5,y-.16,(z1+z2)*.5,right-left,.31,z2-z1);
      const poly=[[left,z1],[right,z1],[right,z2],[left,z2]];
      polygon(node,shade,poly,y+.006,shade===m.plaza?.78:.43);
    }
    floorSegment(root-1,opening[0],upper,service);
    floorSegment(opening[1],curve,upper,headHall);
    floorSegment(opening[0],opening[1],upper+.002,service,m.plaza,
      primarySide>0?left+.15:x+.75,primarySide>0?x-.75:right-.15);
    const endShape=[[left,curve-1.49],[right,curve-1.49],...cap];
    prism(headHall,m.slab,endShape,upper-.235,upper,m.plaza);
    floorSegment(root-2,opening[0]+.10,roof,rCover,m.roof);
    floorSegment(opening[1]-.08,curve,roof,rCover,m.roof);
    prism(rCover,m.pale,endShape,roof-.188,roof,m.roof);
    // Rectangular raised headhouse immediately seaward of the opening.
    box(rCover,m.pierWhite,x,roof+.69,opening[1]+2.28,width-.46,1.38,4.72);
    box(rCover,m.roof,x,roof+1.405,opening[1]+2.28,width-.22,.14,4.99);
    if(!map){
      box(rCover,m.dark,x+2.37,roof+.068,head-3.13,1.57,.15,2.38);
      box(rCover,m.pierWhite,x+2.37,roof+.42,head-3.13,1.47,.61,2.27);
      box(rCover,m.steel,x+2.37,roof+.764,head-3.13,1.68,.14,2.47);
      for(const i of [-1,1]){
        box(rCover,m.roof,x+i*(R-.80),roof+.259,opening[0]-.60,1.01,.495,2.09);
        box(rCover,m.steel,x+i*(R-.87),roof+.527,opening[0]-.6,1.28,.124,2.35);
      }
      for(let z=root+2;z<curve;z+=4.48){
        if(z>opening[0]-1.25&&z<opening[1]+2.87)continue;
        for(const s of [-1,1]){
          box(rCover,m.edge,x+s*(R-2.16),roof+.015,z,3.57,.026,.139);
          box(rCover,m.pale,x+s*(R-2.16),roof+.056,z+.10,3.34,.066,.097);
        }
      }
      beam(rCover,m.iron,v(x-.17,roof+.027,root+1.1),v(x-.17,roof+.029,opening[0]-.12),.059,.062);
      beam(rCover,m.iron,v(x-.17,roof+.028,opening[1]+4.83),v(x-.17,roof+.029,curve),.065,.062);
    }
    function windowWall(a,b,node){
      const dx=b[0]-a[0],dz=b[1]-a[1],N=Math.ceil(Math.hypot(dx,dz)/(map?1.32:.93)),normal=v(dz,0,-dx).normalize();
      const yaw=-Math.atan2(dz,dx);
      const length=Math.hypot(dx,dz),w=length/N;
      for(let j=0;j<N;j++){
        const A=along(a,b,j/N,0),B=along(a,b,(j+1)/N,0),C=A.clone().lerp(B,.5),f=(j%6===2&&!map)?1:0;
        const A2=[A.x,A.z],B2=[B.x,B.z];
        masonrySide(node,m.pierGreen,A2,B2,base,base+1.39,normal);
        masonrySide(node,m.pierWhite,A2,B2,base+1.39,base+1.71,normal);
        masonrySide(node,m.pierWhite,A2,B2,base+2.78,upper+1.20,normal);
        masonrySide(node,m.pierWhite,A2,B2,roof-.48,roof-.235,normal);
        for(const [y,Y] of [[base+1.71,base+2.78],[upper+1.20,roof-.48]]){
          const pane=C.clone().addScaledVector(normal,-.093);
          if(!f||y<upper)box(node,m.glassDark,pane.x,(y+Y)*.50,pane.z,w-.08,Y-y,.095,yaw);
          box(node,m.railWhite,A.x,(y+Y)*.5,A.z,.078,Y-y+.07,.13,yaw);
          if(!map){
            box(node,m.railWhite,C.x,y+(Y-y)*.62,C.z,w-.03,.041,.123,yaw);
            if(f&&y>upper){
              const casement=local("",node,A.x,y,A.z,yaw+(j%2?.36:-.33));
              box(casement,m.glass,.36,(Y-y)*.52,0,.65,Y-y-.10,.037);
              box(casement,m.railWhite,.693,(Y-y)*.50,0,.045,Y-y,.067);
              box(casement,m.railWhite,.36,Y-y-.028,0,.67,.038,.069);
              box(casement,m.railWhite,.36,.031,0,.67,.039,.069);
            }
          }
        }
      }
    }
    const n=map?18:29;
    let a=[right,curve];
    for(let i=1;i<=n;i++){
      const t=i*pi/n,b=[x+R*Math.cos(t),curve+R*Math.sin(t)];
      windowWall(a,b,headHall);a=b;
    }
    windowWall([left,curve],[left,opening[1]+.39],headHall);
    windowWall([right,opening[1]+.39],[right,curve],headHall);
    for(const s of [-1,1]){
      const X=x+R*s;
      const vZ=opening[0]-1.2;
      for(let j=0;j<Math.ceil((vZ-root)/3.56);j++){
        const z=root+1.7+j*3.56;
        if(z>vZ)continue;
        const columnHeight=roof-base-.25;
        box(service,m.pierWhite,X,base+columnHeight*.51,z,.49,columnHeight,.46);
        box(service,m.pierGreen,X+s*.008,base+.62,z,.503,1.24,.473);
        if(s!==primarySide||j%4!==1){
          box(service,m.pierGreen,X,base+.40,z+1.77,.282,.80,2.97);
          box(service,m.pierWhite,X,upper+.153,z+1.77,.279,.31,2.98);
          rails(service,[X,z+.33],[X,z+3.22],upper+.27,.83,m.railWhite,{step:1.25,star:true});
        }
      }
      if(!map){
        rails(service,[X-s*.38,root+2.0],[X-s*.38,opening[0]-.46],base+.086,1.00,m.iron,{step:1.20});
        for(let z=root+3;z<opening[0];z+=5.52){
          box(service,m.coldLamp,X-s*2.39,roof-.486,z,.10,.068,1.28);
          box(service,m.iron,X-s*2.39,roof-.429,z,.105,.038,1.44);
          box(service,m.slab,x,roof-.38,z,width-.11,.311,.236);
          box(service,m.zinc,X-s*1.41,base+.85,z,.405,1.44,.342);
        }
      }
    }
    if(!map){
      const walk=group(`star_ferry_${name}_waiting_lane_details`,service);
      const brass=M("#dabc70",.51,{metalness:.35}),grit=M("#858980",.93,{map:m.slab.map,bumpMap:m.slab.map,bumpScale:.016});
      const length=opening[0]-root-4.89,mid=root+3.84+length*.5;
      box(walk,grit,x,upper+.02,mid,3.08,.021,length);
      for(let j=0;j<Math.floor(length/.51);j++)for(let u=0;u<4;u++){
        box(walk,brass,x+(u-1.5)*.091,upper+.042,root+4.1+j*.51,.031,.019,.462);
      }
      for(const side of [-1,1]){
        const X=x+side*2.94;
        box(walk,m.pierGreen,X,upper+.52,mid,.164,1.04,length);
        for(const h of [1.08,1.17])box(walk,m.cream,X,upper+h,mid,.177,.052,length);
        for(let j=0;j<4;j++){
          const u=x+side*(2.11+.13*j);
          beam(walk,j===2?m.black:m.iron,v(u,roof-.594,mid-length/2),v(u,roof-.594,mid+length/2),.032,.032,tube);
        }
        const n=Math.ceil(length/3.19),step=length/n;
        for(let j=0;j<n;j++){
          const z=root+3.84+step*j;
          box(walk,m.weather,X,upper+2.04,z,.312,2.08,.353);
          box(walk,m.pierGreen,X,upper+.58,z,.324,1.16,.359);
          box(walk,m.steel,X,roof-.65,z,1.93,.082,.092);
          for(let k=0;k<4;k++){
            box(walk,j%3?m.edge:m.pale,X-.163*side,upper+1.44+rand()*1.6,z+rand()*.27-.135,.008,.24*rand(),.061);
          }
          for(const h of [1.31,2.82])box(walk,m.railWhite,X,upper+h,z+step*.5,.073,.076,step);
          const Z=z+step*.5;
          for(const e of [-1,1])box(walk,m.railWhite,X,upper+2.061,Z+e*1.01,.069,1.504,.055);
          for(let t=0;t<5;t++){
            const a=t*2*pi/5,b=a+4*pi/5;
            beam(walk,m.railWhite,v(X,upper+2.078+.663*Math.cos(a),Z+.77*Math.sin(a)),
              v(X,upper+2.078+.663*Math.cos(b),Z+.77*Math.sin(b)),.049,.042);
          }
          if(j%3===0){
            const u=x+side*2.54;
            for(const t of [-1,1]){
              box(walk,m.blackRubber,u,upper+.084,Z+t*.72,.476,.156,.17);
              cylinder(walk,m.pierGreen,u,upper+.593,Z+t*.72,.052,1.117);
            }
            for(const h of [.246,.71,1.075])box(walk,m.pierGreen,u,upper+h,Z,.088,.069,1.51);
            box(walk,m.darkGreen,u,upper+.646,Z,.083,.72,.68);
            sign(walk,["★","天 星 小 輪"],u-side*.046,upper+.65,Z,.638,.52,{angle:-side*pi/2,bg:"#1e543f",ink:"#fff3dc"});
          }
          if(side>0){
            box(walk,m.iron,x,roof-.678,z,4.81,.147,.174);
            box(walk,m.zinc,x,roof-.815,z,1.74,.134,.271);
            for(const k of [-1,1])box(walk,m.coldLamp,x,roof-.906,z+.076*k,1.58,.061,.049);
          }
        }
      }
      for(const y of [base,upper]){
        for(const X of [x-1.62,x+1.64]){
          rails(walk,[X,root+4],[X,opening[0]-.33],y+.02,.97,m.pierGreen,{step:1.56});
          box(walk,m.yellow,X+.16,y+.012,(root+opening[0])*0.5+1.46,.098,.018,opening[0]-root-3.97);
        }
        for(let z=root+8.5;z<opening[0]-2.7;z+=6.9){
          box(walk,m.bench,x+5.13,y+.432,z,1.08,.103,2.21);
          for(const u of [-.49,.49])box(walk,m.iron,x+5.13,y+.211,z+u,.899,.42,.064);
          box(walk,m.red,x-6.25,y+.836,z,.201,.567,.192);
          box(walk,m.iron,x-6.25,y+1.15,z,.23,.098,.23);
        }
      }
      sign(service,["請在黃線後等候","WAIT BEHIND THE YELLOW LINE"],x,upper+2.43,opening[0]-4.65,4.93,.63,{angle:pi,ink:"#f5eddd",bg:"#577967"});
    }
    const stone=group(`star_ferry_${name}_marine_base`,post);
    for(let j=0;j<(map?11:21);j++){
      const z=mix(root+4,curve+1,j/((map?11:21)-1));
      for(const X of [x-R*.7,x+R*.7]){
        box(stone,m.weather,X,.39,z,.65,4.046,.68);
        box(stone,m.edge,X,1.92,z,1.06,.54,1.08);
      }
    }
    const outer=Array.from({length:n+1},(_,i)=>{
      const a=i*pi/n;return [x+(R+.27)*Math.cos(a),curve+(R+.27)*Math.sin(a)];
    });
    const edgeRun=(run,s,closedBerth=false)=>{
      for(let j=1;j<run.length;j++){
        const a=run[j-1],b=run[j],l=Math.hypot(b[0]-a[0],b[1]-a[1]),N=Math.max(1,Math.ceil(l/(map?1.9:.76)));
        for(let i=0;i<N;i++){
          const f=(i+.5)/N,X=mix(a[0],b[0],f),z=mix(a[1],b[1],f),turn=-Math.atan2(b[1]-a[1],b[0]-a[0]);
          if(closedBerth&&s===primarySide&&z>o-4.52&&z<o+9.30)continue;
          box(post,m.fender,X,1.06,z,.323,3.36,.42,turn);
          box(post,m.fenderWet,X,-.194,z,.346,.45,.436,turn);
          if(!map){
            box(post,m.rust,X,1.02,z,.372,.104,.461,turn);
            box(post,m.iron,X,2.567,z,.458,.122,.503,turn);
            for(let j=0;j<5;j++){
              const a=.022+rand()*.044;
              inst(post,m.barnacle,k.sphere,v(X+(rand()-.5)*.25,-.109+rand()*.35,z+(rand()-.5)*.26),v(a,a*.78,a),turn);
            }
          }
        }
        for(const y of [.203,1.177,2.23]){
          if(closedBerth&&s===primarySide&&Math.max(a[1],b[1])>o-4.52&&Math.min(a[1],b[1])<o+9.3)continue;
          beam(post,y<.4?m.fenderWet:m.blackRubber,along(a,b,0,y),along(a,b,1,y),.22,.36);
        }
      }
    };
    edgeRun(outer,0);
    for(const s of [-1,1]){
      const X=x+s*(R+.20);
      edgeRun([[X,root+6],[X,o-4.5],[X,o+9.21],[X,curve]],s,true);
      if(!map)for(const at of [root+9,opening[0]-2.3,opening[1]+13.2,curve-1.3]){
        cylinder(post,m.black,X-s*.35,base+.23,at,.248,.48);
        cylinder(post,m.iron,X-s*.35,base+.485,at,.314,.092);
      }
      if(!map){
        const z=curve-1.6;
        for(const u of [-.24,.24]){
          beam(post,m.yellow,v(X+s*.37,-.52,z+u),v(X+s*.37,base+.81,z+u),.027,.029,tube);
        }
        for(let i=0;i<11;i++){
          const y=-.50+i*.298;
          beam(post,m.yellow,v(X+s*.371,y,z-.245),v(X+s*.371,y,z+.245),.025,.025,tube);
        }
      }
    }
    const transom=group(`star_ferry_${name}_double_deck_pontoon`,ramp);
    const berthZ=name==="east"?spec.ferry.z:47.3,side=primarySide;
    const endLower=1.38,endUpper=3.73;
    const innerX=gapX-side*1.69,outerX=gapX+side*.41;
    const floatX=gapX-side*.935,delta=11.37;
    for(const [i,Y] of [endLower,endUpper].entries()){
      const midZ=berthZ-.47;
      box(transom,i===0?m.rust:m.iron,floatX,Y-.134,midZ,2.60,.282,12.6);
      box(transom,i===0?m.deckWood:m.iron,floatX,Y+.015,midZ,2.55,.075,12.6);
      for(const s of [-1,1]){
        const a=midZ+s*5.89;
        box(transom,m.yellow,floatX,Y+.421,a,2.59,.84,.049);
      }
      rails(transom,[outerX,midZ-6.1],[outerX,midZ-1.46],Y+.05,1.01,m.steel,{step:.92});
      rails(transom,[outerX,midZ+1.50],[outerX,midZ+6.1],Y+.05,1.01,m.steel,{step:.92});
      for(const z of [midZ-6.0,midZ-2.59,midZ+2.67,midZ+6.0]){
        box(transom,m.iron,outerX,Y-.09,z,.16,2.56,.163);
      }
      const start=midZ-6.10-delta,end=midZ-6.10,top=i===0?base:upper;
      const N=Math.ceil(delta/.56);
      for(let j=1;j<=N;j++){
        const a=(j-1)/N,b=j/N,A=mix(start,end,a),B=mix(start,end,b),y=mix(top,Y,a),Y1=mix(top,Y,b);
        const ps=[v(innerX-.92,y,A),v(innerX+.91,y,A),v(innerX+.91,Y1,B),v(innerX-.92,Y1,B)];
        surface(transom,i===0?m.rust:m.deckWood,ps,up);
        for(const x of [innerX-.93,innerX+.92]){
          beam(transom,m.iron,v(x,y+.11,A),v(x,Y1+.11,B),.086,.080);
          beam(transom,m.iron,v(x,y+1.008,A),v(x,Y1+1.008,B),.033,.033,tube);
          if(j%3===0){
            beam(transom,m.steel,v(x,Y1+.097,B),v(x,Y1+.977,B),.037,.041);
            beam(transom,m.steel,v(x,y+.09,A),v(x,Y1+.97,B),.029,.031);
          }
        }
      }
      // The small brow is the last plate between float and ship's open midships gate.
      const a=gapX+side*.11,b=gapX+side*(name==="east"?.784:.42);
      surface(transom,i===0?m.rust:m.iron,[v(a,Y+.049,berthZ-1.10),v(b,Y+.041,berthZ-1.10),
        v(b,Y+.041,berthZ+1.10),v(a,Y+.049,berthZ+1.10)],up);
      for(const z of [berthZ-1.21,berthZ+1.21]){
        beam(transom,m.yellow,v(a,Y+.067,z),v(a,Y+.93,z),.037,.040,tube);
        beam(transom,m.steel,v(a,Y+.93,z),v(b,Y+.92,z),.025,.025,tube);
      }
    }
    if(!map){
      for(const [z,Y] of [[mid(o,berthZ),base+1.51],[berthZ-1.3,upper+1.42]]){
        sign(transom,["上落船小心","MIND THE GAP"],gapX-side*1.32,Y,z,2.04,.447,
          {angle:side*pi/2,ink:"#f8e7cc",bg:"#92534b"});
      }
      box(transom,m.coldLamp,innerX,endUpper-.196,berthZ-.66,.104,.089,1.73);
      for(const z of [berthZ-3.3,berthZ+3.3]){
        box(transom,m.blackRubber,outerX,endLower-.875,z,.379,1.684,.308);
        cylinder(transom,m.black,innerX,endLower+.20,z,.087,.38);
      }
      if(name==="east"){
        const ropes=group("star_ferry_berth_mooring_ropes",transom);
        for(const s of [-1,1]){
          const start=v(spec.ferry.x+2.06,1.72,berthZ+s*14.22),end=v(outerX-side*.16,1.62,berthZ+s*10.61);
          let a=start;
          for(let i=1;i<=12;i++){
            const t=i/12,b=start.clone().lerp(end,t);
            b.y-=.114*Math.sin(t*pi);
            beam(ropes,m.rope,a,b,.019,.019,tube);a=b;
          }
        }
      }
    }
    if(!map){
      const lightRoot=group(`star_ferry_${name}_night_lighting`,lights);
      for(const z of [root+3,root+22,opening[0]+2.6,curve-4.52]){
        lamp(lightRoot,x+2.93,upper+2.59,z,30,"#e7efe8",16);
        lamp(lightRoot,x-3.73,base+2.16,z,21,"#edce9c",10.2);
      }
    }
    function mid(a,b){return (a+b)*.5;}
  }
  prepareWing("west",west);prepareWing("east",east);
  const mooring=pier.getObjectByName("star_ferry_berth_mooring_ropes");
  if(!map){
    for(const x of [-28,-13,1,18,37,55]){
      const z=zBack(x)-1.04;
      lamp(lights,x,5.02,z,30,"#d9ece3",13);
    }
  }
  return {setView(id){if(mooring)mooring.visible=id!=="arrival"&&id!=="departure"&&id!=="vessel"&&id!=="berth";}};
};
