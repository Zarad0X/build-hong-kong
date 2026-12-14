window.addHopewellTower=(k,tower,lights)=>{
  const {T,far,atlas,map:staticMap,spec:s,m,v,pi,tau,rand,radial,group,box,pipe,beam,sphere,quad,panel,
    circular,ring,slab,local,label}=k;
  const skin=group("hopewell_48_radial_bays",tower),ribs=group("hopewell_precast_ribs",tower),
    crown=group("hopewell_stepped_crown",tower),well=group("hopewell_raised_pool",crown),
    shafts=group("hopewell_panoramic_lift_tracks",tower);
  const bay=tau/s.fins,phase=s.liftAngle-bay,officeRows=53,officeBase=s.bodyTop-officeRows*s.floorPitch;
  const isLiftBay=i=>i===0||i===1;
  const random=rand(8752);

  if(far){
    // Lightweight far-LOD tower skin: continuous sky-reflecting tower glass + 53 terracotta spandrel bands
    const aStart=phase+2*bay,aEnd=phase+s.fins*bay;
    circular(skin,m.panes[0],s.glassRadius,s.glassRadius,officeBase,s.bodyTop,aStart,aEnd,46,false,23);
    for(let floor=0;floor<officeRows;floor++){
      const y=officeBase+floor*s.floorPitch;
      circular(skin,m.spandrel,s.glassRadius+.04,s.glassRadius+.04,y+.02,y+1.24,aStart,aEnd,46,false,23);
    }
    circular(shafts,m.dark,20.89,20.89,officeBase,s.bodyTop,phase,phase+2*bay,4);
  } else {
    // Contiguous tenant suites for realistic Wan Chai night office bands (pool1.jpg)
    const litSuite=(floor,bayIdx)=>{
      const h=Math.sin(floor*12.9898+Math.floor(bayIdx/3)*78.233)*43758.5453;
      const frac=h-Math.floor(h);
      if(floor===35||floor===42||floor===22)return frac>.36;
      if(floor>46)return frac>.64;
      return frac>.74;
    };
    for(let i=0;i<s.fins;i++){
      const a=phase+i*bay;
      const near=a+bay*.075,farEdge=a+bay*.925;
      const glassRadius=isLiftBay(i)?20.89:s.glassRadius;
      if(!isLiftBay(i)){
        for(let floor=0;floor<officeRows;floor++){
          const y=officeBase+floor*s.floorPitch;
          const glassTop=y+s.floorPitch-.172;
          const glassBottom=y+1.23;
          const material=m.panes[Math.floor(random()*m.panes.length)];
          const backing=m.spandrels[Math.floor(random()*m.spandrels.length)];
          circular(skin,backing,glassRadius+.008,glassRadius+.008,y+.026,glassBottom,near,farEdge,1);
          circular(skin,material,glassRadius,glassRadius,glassBottom,glassTop,near,farEdge,1);
          circular(skin,m.line,glassRadius+.014,glassRadius+.014,glassTop,s.floorPitch+y,near,farEdge,1);
          const middle=(near+farEdge)/2;
          if(!atlas){
            const center=radial(glassRadius-.012,(glassTop+glassBottom)/2,middle);
            box(skin,m.bronze,center.x,center.y,center.z,.036,glassTop-glassBottom,.043,middle);
          }
          circular(skin,m.reveal,glassRadius+.028,glassRadius+.028,glassBottom-.083,glassBottom+.027,near,farEdge,1);
          if(!staticMap&&litSuite(floor,i)){
            const r=random();
            const range=r>.22?[near,farEdge]:r>.10?[near,middle]:[middle,farEdge];
            circular(lights,m.nightGlass[(floor+i)%4],glassRadius+.022,glassRadius+.022,glassBottom+.10,
              glassTop-.12,range[0]+.002,range[1]-.002,1);
          }
        }
      }else{
        circular(shafts,m.dark,glassRadius,glassRadius,officeBase,s.bodyTop,near,farEdge,atlas?2:3);
      }
    }
  }

  for(let i=0;i<s.fins;i++){
    const a=phase+i*bay;
    const rib=local(`hopewell_fin_${String(i+1).padStart(2,"0")}`,ribs,0,0,0,a);
    const start=isLiftBay(i)?s.level17-.08:officeBase-.32;
    const profile=[[-.37,21.54],[.37,21.54],[.35,22.49],[.255,22.85],[-.255,22.85],[-.35,22.49]];
    const height=s.bodyTop+1.29;
    k.outline(rib,m.stone,profile,start,height,12);
    k.ground(rib,m.edge,profile,height);
    if(!far){
      box(rib,m.edge,-.17,(start+height)/2,22.854,.31,height-start-.14,.022);
      if(!atlas){
        box(rib,m.reveal,.112,(start+height)/2,22.872,.032,height-start-.24,.014);
        for(let y=start+4.1;y<height-.19;y+=10.05){
          box(rib,m.reveal,0,y,22.862,.485,.014,.022);
        }
      }
    }
  }

  const segMain=far?48:atlas?84:144;
  for(const [y,r] of [[officeBase,22.29],[s.bodyTop-1.72,22.03],[s.bodyTop-.27,22.33]]){
    circular(skin,m.precast,r,r,y-.52,y,0,tau,segMain);
  }
  slab(tower,m.precast,0,22.03,officeBase-.017,1.08);
  slab(crown,m.darkTile,17.08,22.68,s.bodyTop+.18,.31);
  circular(crown,m.edge,22.65,22.65,s.bodyTop-.28,s.bodyTop+.70,0,tau,segMain);
  circular(crown,m.aquaTile,17.74,18.00,194.93,196.07,0,tau,far?42:atlas?72:120,false,14);
  circular(crown,m.reveal,17.40,17.40,195.08,196.3,0,tau,far?42:atlas?72:120);
  if(!far){
    const posts=atlas?48:96;
    for(let i=0;i<posts;i++){
      const a=i*tau/posts;
      const P=radial(21.97,s.bodyTop+.25,a),Q=radial(21.99,s.bodyTop+1.08,a);
      if(Math.cos(a-s.liftAngle)<.996)beam(crown,m.lightMetal,P,Q,.058,.038);
    }
    circular(crown,m.lightMetal,22,22,s.bodyTop+1.032,s.bodyTop+1.104,0,tau,segMain);
    ring(crown,m.precast,20.55,20.78,s.bodyTop+.197,segMain);
  }

  // Stepped circular crown with sloping reflective 62/F Revolving Restaurant panoramic glazing
  const crownLevels=[
    {bottom:195.52,top:201.47,r1:16.31,r2:17.21,floors:2,trim:false,dining:false},
    {bottom:201.63,top:207.17,r1:17.30,r2:18.67,floors:1,trim:true,dining:true},
    {bottom:207.87,top:212.31,r1:18.70,r2:18.77,floors:1,trim:true,dining:false},
    {bottom:213.02,top:217.32,r1:18.77,r2:18.28,floors:1,trim:true,dining:false}
  ];
  for(const [level,data] of crownLevels.entries()){
    const {bottom,top,r1,r2,floors,trim,dining}=data;
    const n=far?48:atlas?72:96;
    for(let i=0;i<n;i++){
      const a=i*tau/n,b=(i+1)*tau/n,gap=far?.0022:.0013;
      for(let q=0;q<floors;q++){
        const y1=bottom+(top-bottom)*q/floors,y2=bottom+(top-bottom)*(q+1)/floors;
        const radius=portion=>k.lerp(r1,r2,portion/floors);
        circular(crown,m.crownGlass,radius(q+.18),radius(q+1),y1+.47,y2,a+gap,b-gap,1);
        circular(crown,trim?m.dark:m.spandrel,radius(q),radius(q+.18),y1,y1+.51,a,b,1);
        circular(crown,m.line,radius(q)+.004,radius(q+1)+.004,y1,y2,a-gap,a+gap,1);
        if(!staticMap){
          if(dining){
            // Continuous 360-degree warm amber dining glow inside 62/F Revolving Restaurant (pool1.jpg)
            circular(lights,m.nightDining,radius(q+.26)+.03,radius(q+.94)+.03,
              y1+.22*(y2-y1),y1+.86*(y2-y1),a+.003,b-.003,1);
          }else if((i+level*5)%11>4){
            circular(lights,m.nightGlass[(i+level)%4],radius(q+.30)+.028,radius(q+.92)+.028,
              y1+.28*(y2-y1),y1+.85*(y2-y1),a+.004,b-.004,1);
          }
        }
      }
    }
  }
  // Signature warm golden circular halo bands wrapping the crown (pool1.jpg!)
  const ledRings=[
    [201.08,17.62,.59,m.stone,false],[207.14,18.98,.73,m.edge,true],
    [212.28,19.03,.74,m.edge,true],[217.32,18.58,.97,m.edge,true],
    [218.15,18.48,.57,m.edge,true]
  ];
  const segLed=far?48:atlas?84:144;
  for(const [bottom,r,h,mat,halo] of ledRings){
    circular(crown,mat,r-.23,r,bottom,bottom+.12,0,tau,segLed);
    circular(crown,mat,r,r,bottom+.12,bottom+h-.105,0,tau,segLed);
    circular(crown,m.lightMetal,r,r-.18,bottom+h-.105,bottom+h,0,tau,segLed);
    if(!far){
      circular(crown,m.reveal,r+.007,r+.007,bottom+h*.55,bottom+h*.63,0,tau,segLed);
    }
    if(!staticMap){
      if(halo){
        circular(lights,bottom>217.8?m.neutral:m.haloGold,r+.045,r+.045,bottom+h*.10,bottom+h*.88,0,tau,144);
      }else{
        circular(lights,m.amberGlow,r+.03,r+.03,bottom+h*.22,bottom+h*.72,0,tau,144);
      }
    }
  }
  if(!staticMap){
    // Subtle warm crown terrace uplight + harbour-facing night point lights
    circular(lights,m.amberGlow,22.52,22.52,s.bodyTop-.12,s.bodyTop+.18,0,tau,144);
    for(const [col,w,d,x,y,z] of [["#ffd694",1100,95,-26,208,-42],["#ffc878",750,80,32,208,28],
      ["#ffdfa8",420,58,-18,132,-34],["#ffd294",360,44,22,12,-38]]){
      const pl=new T.PointLight(col,w,d,2);pl.position.set(x,y,z);lights.add(pl);
    }
  }

  slab(crown,m.plaza,0,18.29,s.crownTop,.31);
  circular(crown,m.edge,18.34,18.31,s.crownTop-.37,s.crownTop+.33,0,tau,segLed);
  circular(crown,m.lightMetal,18.315,18.315,s.crownTop+.31,s.crownTop+.48,0,tau,segLed);
  if(!far){
    const posts=atlas?52:104;
    for(let i=0;i<posts;i++){
      const a=i*tau/posts,P=radial(18.03,s.crownTop+.045,a);
      pipe(crown,m.lightMetal,P.x,P.y+.37,P.z,.022,.72);
    }
    circular(crown,m.lightMetal,18.03,18.03,s.crownTop+.714,s.crownTop+.771,0,tau,segLed);
    if(!atlas)for(const a of [.53,2.34,4.44,5.51]){
      const p=radial(16.92,s.crownTop+.035,a);
      box(crown,m.reveal,p.x,p.y,p.z,.37,.03,.42,a);
      for(let i=-2;i<=2;i++)box(crown,m.dark,p.x+i*.056,p.y+.019,p.z,.017,.012,.33,a);
    }
  }

  // Rooftop circular turquoise swimming pool & terracotta deck
  const segPool=far?40:atlas?72:120;
  circular(well,m.aquaTile,10.36,10.36,s.crownTop,s.poolRim-.105,0,tau,segPool,false,14);
  circular(well,m.edge,10.42,10.42,s.poolRim-.16,s.poolRim+.13,0,tau,segPool);
  ring(well,m.poolDeck,4.86,10.38,s.poolRim,segPool);
  ring(well,m.edge,4.65,4.94,s.poolRim+.021,segPool);
  circular(well,m.aquaTile,4.67,4.67,s.poolSurface-.35,s.poolRim+.017,0,tau,segPool,true,11);
  ring(well,m.aqua,0,4.67,s.poolSurface,segPool);
  if(!far){
    ring(well,m.reveal,4.99,5.09,s.poolRim+.023,segPool);
    const ladder=local("hopewell_pool_ladder",well,0,0,0,.49);
    for(const x of [-.322,.322]){
      const pts=[v(x,s.poolSurface-.26,4.45),v(x,s.poolRim+.36,4.45),v(x,s.highPoint,4.48),
        v(x,s.highPoint,4.79),v(x,s.poolRim+.12,5.19)];
      for(let i=1;i<pts.length;i++)beam(ladder,m.lightMetal,pts[i-1],pts[i],.028,.028,k.tube);
    }
    for(let i=0;i<3;i++)beam(ladder,m.lightMetal,v(-.322,s.poolRim-i*.182,4.44),
      v(.322,s.poolRim-i*.182,4.44),.025,.025,k.tube);
    for(let i=0;i<8;i++){
      const a=i*tau/8,A=radial(7.1,s.poolRim+.009,a),B=radial(9.91,s.poolRim+.009,a);
      beam(well,m.reveal,A,B,.013,.018);
    }
    for(let i=1;i<=9;i++){
      const y=s.crownTop+i*(s.poolRim-s.crownTop)/9;
      box(ladder,m.poolDeck,0,y-.061,12.53-i*.229,.88,.15,.259);
      box(ladder,m.edge,0,y+.014,12.61-i*.229,.88,.028,.064);
    }
    for(const x of [-.49,.49]){
      beam(ladder,m.lightMetal,v(x,s.crownTop+.92,12.7),v(x,s.poolRim+.89,10.37),.04,.04,k.tube);
    }
  }

  // Twin external panoramic glass lift tracks & cabins climbing the harbour-facing cylinder
  const liftFrame=local("hopewell_lift_face",shafts,0,0,0,s.liftAngle);
  const trackTop=s.bodyTop+1.29,trackBottom=s.level17;
  for(const x of [-3.14,0,3.14]){
    const width=x===0?.59:.63;
    box(liftFrame,m.precast,x,(trackTop+trackBottom)/2,21.80,width,trackTop-trackBottom,1.14);
    box(liftFrame,m.edge,x,(trackTop+trackBottom)/2,22.43,width*.75,trackTop-trackBottom-.06,.206);
    if(!far&&!atlas)for(let y=trackBottom+2.1;y<trackTop-.1;y+=3.35){
      box(liftFrame,m.reveal,x,y,22.543,width*.78,.026,.012);
    }
  }
  for(const x of [-1.485,1.485]){
    box(liftFrame,m.dark,x,(trackTop+trackBottom)/2,20.945,2.46,trackTop-trackBottom,1.00);
    for(const side of [-1,1]){
      box(liftFrame,m.silver,x+side*1.31,(trackTop+trackBottom)/2,22.357,.073,trackTop-trackBottom,.063);
      box(liftFrame,m.reveal,x+side*1.19,(trackTop+trackBottom)/2,22.16,.037,trackTop-trackBottom,.105);
      if(!far){
        const stepY=atlas?6.7:3.35;
        for(let y=trackBottom+.4;y<=trackTop-.2;y+=stepY){
          box(liftFrame,m.line,x+side*1.30,y,22.22,.27,.105,.38);
        }
      }
    }
    if(!far){
      // Structural metallic guide-rail cross-ties inside panoramic shaft recess
      const tieStep=atlas?13.4:6.7;
      for(let y=trackBottom+2.4;y<trackTop-3;y+=tieStep){
        box(liftFrame,m.silver,x,y,21.52,2.40,.11,.14);
      }
    }
  }
  box(liftFrame,m.stone,0,194.71,22.25,6.73,3.92,3.13);
  box(liftFrame,m.edge,0,196.8,22.29,6.87,.31,3.29);
  box(liftFrame,m.precast,0,191.47,22.24,6.33,.66,2.33);
  label(liftFrame,["合和中心","HOPEWELL CENTRE"],0,194.66,23.84,6.14,2.19,0,{text:"#963e3c"});
  if(!staticMap){
    const liftNight=local("hopewell_lift_night_face",lights,0,0,0,s.liftAngle);
    for(const x of [-1.485,1.485]){
      box(liftNight,m.amberGlow,x,(trackTop+trackBottom)/2,22.39,.055,trackTop-trackBottom-4,.055);
    }
    label(liftNight,["合和中心","HOPEWELL CENTRE"],0,194.66,23.87,6.14,2.19,0,{text:"#ff8078"});
  }
  for(const y of [trackBottom,s.level56]){
    box(liftFrame,m.lightMetal,0,y-.18,22.51,5.79,.22,1.48);
    box(liftFrame,m.dark,0,y+1.38,21.92,5.36,2.69,.29);
  }

  const cabins=[];
  for(let i=0;i<2;i++){
    const cabin=local(`hopewell_glass_cabin_${i+1}`,liftFrame,i?1.504:-1.504,0,22.12,0);
    const shell=[[-1.11,-.60],[1.11,-.60],[1.11,.15],[.93,.70],[.54,.98],[.00,1.09],[-.54,.98],[-.93,.70],[-1.11,.15]];
    k.mass(cabin,m.bronze,shell,-.08,.27,m.plaza);
    k.mass(cabin,m.gold,shell,2.27,2.55,m.silver);
    k.outline(cabin,m.curtain,shell,.29,2.34);
    for(const [x,z] of shell){
      box(cabin,m.gold,x,1.31,z,.058,2.05,.058);
      if(!far)pipe(cabin,m.lightMetal,x,1.08,z,.033,.095);
    }
    if(!far)for(let j=2;j<shell.length;j++){
      beam(cabin,m.lightMetal,v(shell[j-1][0],1.08,shell[j-1][1]),v(shell[j][0],1.08,shell[j][1]),.030,.030,k.tube);
    }
    box(cabin,m.dark,0,1.31,-.608,2.20,2.05,.083);
    box(cabin,m.silver,-.47,1.29,-.55,.92,1.99,.07);
    box(cabin,m.silver,.47,1.29,-.55,.92,1.99,.07);
    box(cabin,m.warm,0,2.256,.15,1.18,.045,.66);
    box(cabin,m.amberGlow,0,.31,.15,1.45,.035,.82);
    if(!far)label(cabin,[i?"28":"27"],0,.38,1.095,.59,.26,0,{text:"#fff3cc"});
    cabins.push(cabin);
  }
  return cabins;
};
