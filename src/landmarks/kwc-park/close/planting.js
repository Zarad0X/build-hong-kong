/* Close-tier layered Jiangnan shrubs, Mountain View Pavilion Lady Palms & rockery flora,
 * bamboo groves, bonsai pots & roadside streetscape for Kowloon Walled City Park (九龍寨城公園).
 * Loaded only in mapExterior and viewer.
 * All trees, fan palms & shrubs use official HK_PROPS.grove (true-scale 6-11 cm leaves on 1.7 m / 0.8 m
 * cards -> 0.0% oversized leaf cards!), while HK_PROPS.garden provides strictly natural-scale ferns,
 * flower clumps & bamboo foliage sprays. */
window.buildKwcParkPlanting=function buildKwcParkPlanting(k){
  const {T,ground,planting,hk,m,v,PI,TAU,mix,clamp,smooth,rand,grove,
    col,beam,mesh,groundY,pointIn,PARK_POLY,SOUTH_POND,UPPER_POND,
    Y_POND_S,Y_POND_U,Y_PLAZA,Y_YAMEN_FORE,Y_YAMEN_1,Y_MTV,Y_HILLTOP,Y_CHESS,Y_ZODIAC,
    WOODLAND_TREES,BAMBOO_GROVES,GARDEN_PATHS=[],BANK_OUT=[],isClearForTree}=k;

  const g=window.HK_PROPS.garden({group:planting,seed:"kwc-park-garden-r5"});
  const r=window.HK_PROPS.roadside({hk,group:ground,seed:"kwc-park-roadside-r5"});
  const pr=hk.rng(20250619);

  // Muted Hong Kong park shrub tints calibrated to 09.jpg/08.jpg/44.jpg (natural desaturated olive-forest greens)
  const SHRUB_STYLES=[
    {kind:"green",tint:[.68,.56,.88]},
    {kind:"dark",tint:[.74,.62,.96]},
    {kind:"light",tint:[.84,.68,.72]},
    {kind:"green",tint:[.62,.52,.84]},
    {kind:"striped",tint:[.78,.66,.88]},
  ];
  const bush=(bx,by,bz,h,w,seed,styleIdx=null)=>{
    const st=SHRUB_STYLES[(styleIdx!==null?styleIdx:seed)%SHRUB_STYLES.length];
    grove.shrubs([[bx,by,bz]],{height:h,width:w,kind:st.kind,tint:st.tint,seed});
  };
  const bushRun=(pts,h,w,seed,styleIdx=0)=>{
    const st=SHRUB_STYLES[styleIdx%SHRUB_STYLES.length];
    grove.shrubs(pts.map(([x,z,yOff=0])=>[x,groundY(x,z)+yOff,z]),{height:h,width:w,kind:st.kind,tint:st.tint,seed});
  };

  // =========================================================================
  // 1. SHADE UNDERSTORY FERNS & SHRUBS BENEATH GROVE WOODLAND CANOPY
  // =========================================================================
  WOODLAND_TREES.forEach(([tx,tz,th,sp,,bankY],i)=>{
    if(!bankY&&i%6===0){
      const a=i*2.399,sx=tx+Math.cos(a)*(sp*.30),sz=tz+Math.sin(a)*(sp*.30);
      if(isClearForTree(sx,sz)){
        const sy=groundY(sx,sz);
        if(i%12===0)bush(sx,sy-.04,sz,.95+(i%3)*.22,1.50+(i%3)*.25,4000+i);
        else g.fern(sx,sy-.04,sz,.85,{fronds:6,seed:4500+i});
      }
    }
  });

  // =========================================================================
  // 2. DENSE TALL CYPRESS / DRAGON-JUNIPER HEDGE BEHIND YAMEN RIGHT CANNON (04.jpg, 07.jpg, 10.jpg)
  // =========================================================================
  for(let i=0;i<3;i++){
    const t=i/2,x=mix(29.9,31.4,t),z=mix(21.8,28.2,t),y=groundY(x,z);
    grove.tree(x,y-.10,z,6.4+(i%2)*.6,{kind:"paperbark",spread:3.8,thin:.18,tint:[.62,.74,.58],seed:900+i});
  }
  for(let i=0;i<2;i++){
    const x=mix(32.0,33.0,i),z=mix(21.4,27.0,i),y=groundY(x,z);
    grove.tree(x,y-.10,z,6.8+i*.5,{kind:"paperbark",spread:4.0,thin:.18,tint:[.58,.70,.56],seed:930+i});
  }
  // Low lush shrubs tucked neatly beside FAR-LEFT Yamen rockery (x < 9.5, clear of West Cannon & 18.jpg/39.jpg!)
  bushRun([[8.2,28.8,-.04],[8.8,26.8,-.04],[9.2,30.2,-.04]],1.15,1.45,960,1);
  // Shrubs softening pocket south of Garden of Four Seasons
  for(const [sx,sz,fl] of [[-5.8,30.8,"white"],[-2.8,31.5,"hydrangea"],[-8.2,32.2,"grass"]]){
    const sy=groundY(sx,sz);
    bush(sx,sy-.04,sz,1.25,1.65,980+Math.round(sx+sz),0);
    g.clump(sx+.7,sy-.02,sz-.5,fl,.75,{count:3,seed:990+Math.round(sx+sz),wide:1.2});
  }

  // =========================================================================
  // 3. SLENDER DENSE BAMBOO GROVES IN GREY-TILE-EDGED LEAF-LITTER EARTH BEDS (42.jpg, 24.jpg, 34.jpg)
  //    Bamboo leaf cards strictly <= 0.85 m ("lance" natural <= 1.0 m -> 0% oversized!)
  // =========================================================================
  const extraBamboo=[
    [-94.5,30.2,9],[-89.2,30.2,9],[-77.8,31.6,8],
    [86.5,41.2,9],[88.2,35.5,9],
    [33.8,-4.5,11],[34.2,-9.5,11],[34.6,-14.5,11],
  ];
  const allBamboo=[...BAMBOO_GROVES.filter(([x,z])=>!(x>74&&x<81&&z>40&&z<45)).map(([x,z])=>[x,z,9]),...extraBamboo];
  allBamboo.forEach(([bx,bz,cnt],gi)=>{
    const y0=groundY(bx,bz);
    const bed=mesh(ground,m.soil,new T.CylinderGeometry(1.75,1.85,.14,10),false);
    bed.position.set(bx,y0+.04,bz);
    for(let e=0;e<10;e++){
      const ea=e*TAU/10;
      const tileEdge=mesh(ground,m.tile,new T.BoxGeometry(.42,.18,.08),false);
      tileEdge.position.set(bx+Math.cos(ea)*1.82,y0+.10,bz+Math.sin(ea)*1.82);
      tileEdge.rotation.y=-ea+PI*.5;
    }
    const rrB=hk.rng(1200+gi*31);
    for(let i=0;i<cnt;i++){
      const a=i*TAU/cnt+gi*.7,d=.22+((i*37+gi*19)%100)/100*1.25;
      const cx=bx+Math.cos(a)*d,cz=bz+Math.sin(a)*d,cy=groundY(cx,cz);
      const h=4.4+((i*53+gi*29)%100)/100*2.4;
      const lean=.14+((i*17+gi*11)%100)/100*.24;
      const p0=v(cx,cy-.05,cz);
      const p1=v(cx+Math.cos(a)*lean*h*.35,cy+h*.55,cz+Math.sin(a)*lean*h*.35);
      const p2=v(cx+Math.cos(a)*lean*h*.95,cy+h,cz+Math.sin(a)*lean*h*.95);
      beam(planting,m.bamboo,p0,p1,.022,.022);
      beam(planting,m.bamboo,p1,p2,.014,.014);
      for(let k=0;k<4;k++){
        const t=.42+.54*(k/3),lp=p1.clone().lerp(p2,t);
        const da=a+(k-1.5)*1.25;
        g.card(lp,v(Math.cos(da),.32,Math.sin(da)).normalize(),v(Math.cos(da)*.4,.7,Math.sin(da)*.4).normalize(),.84,.78,"lance",v(0,.85,0).add(v(Math.cos(da)*.4,0,Math.sin(da)*.4)).normalize(),[.62,.74,.40],rrB);
      }
    }
    g.clump(bx,y0,bz,"grass",.86,{count:4,seed:1300+gi,wide:1.45});
  });

  // =========================================================================
  // 4. SCULPTED MULTI-TIER LINGNAN BONSAI POTS (using grove.clip -> true tiny leaves!)
  // =========================================================================
  function addSculptedBonsai(px,py,pz,scale=1.0,seed=1,twoTier=true){
    const rb=hk.rng(seed*571+13);
    col(planting,m.timberDark,px,py+.24*scale,pz,.32*scale,.48*scale);
    col(planting,m.soil,px,py+.46*scale,pz,.29*scale,.05*scale);
    const p0=v(px,py+.44*scale,pz);
    const p1=v(px+.14*scale,py+.88*scale,pz-.08*scale);
    const p2=v(px-.10*scale,py+1.36*scale,pz+.06*scale);
    beam(planting,m.bark,p0,p1,.07*scale,.07*scale);
    beam(planting,m.bark,p1,p2,.05*scale,.05*scale);
    const pad=(cx,cy,cz,rx,ry,tint)=>{
      for(let i=0;i<10;i++){
        const a=i*2.39996+rb(),Y=.15+.85*(i/10),q=Math.sqrt(1-Y*Y*.7);
        const nm=v(Math.cos(a)*q,Y,Math.sin(a)*q).normalize();
        grove.clip(v(cx+nm.x*rx,cy+nm.y*ry,cz+nm.z*rx),nm,.44*scale,tint,rb);
      }
    };
    pad(px+.18*scale,py+.92*scale,pz-.06*scale,.36*scale,.18*scale,[.62,.76,.48]);
    if(twoTier)pad(px-.14*scale,py+1.34*scale,pz+.08*scale,.32*scale,.16*scale,[.54,.70,.44]);
  }
  addSculptedBonsai(16.8,Y_YAMEN_1,21.48,1.05,11,true);
  addSculptedBonsai(23.3,Y_YAMEN_1,21.48,1.05,12,true);
  addSculptedBonsai(13.2,Y_PLAZA,65.2,1.25,13,true);
  addSculptedBonsai(24.0,Y_PLAZA,64.2,1.25,14,true);
  addSculptedBonsai(15.6,Y_PLAZA,50.9,1.15,15,false);
  addSculptedBonsai(23.6,Y_PLAZA,50.9,1.15,16,false);
  addSculptedBonsai(-11.8,Y_PLAZA,27.5,1.10,17,false);

  // =========================================================================
  // 5. LAYERED SCENIC SHRUBS, MOUNTAIN VIEW ROCKERY FLORA & LADY PALMS (08.jpg),
  //    KUIXING FLANKING FERNS (47.jpg), PIT RIM & PATH GROUNDCOVER
  // =========================================================================

  // A. Guibi Rock lush subtropical base mound (-9.2, 51.4, 32.jpg)
  {
    const gBed=mesh(ground,m.soil,new T.CylinderGeometry(2.35,2.65,.14,14),false);
    gBed.position.set(-9.2,Y_PLAZA+.06,51.4);
  }
  for(const [sx,sz,kind,szm] of [
    [-10.2,50.3,"fern",1.20],[-8.2,52.6,"fern",1.10],[-10.4,52.4,"shrub",1.15],
    [-8.1,50.4,"shrub",1.05],[-9.2,53.0,"shrub",.95],[-9.0,49.9,"grass",.92],
    [-10.6,51.4,"grass",.88],[-7.7,51.5,"fern",.92],
  ]){
    const y=Y_PLAZA;
    if(kind==="fern")g.fern(sx,y-.04,sz,szm,{fronds:9,seed:1500+Math.round(sx*10+sz)});
    else if(kind==="shrub")bush(sx,y-.04,sz,szm,szm*1.25,1520+Math.round(sx*10+sz));
    else g.clump(sx,y-.02,sz,"grass",szm,{count:4,seed:1540+Math.round(sx*10+sz),wide:1.3});
  }

  // B. Kuixing Moon Gate east face (29.jpg!) & west face flanking rockery foliage (47.jpg!)
  bush(2.34,Y_PLAZA+.45,43.75,.52,.62,1602,1);
  bush(2.34,Y_PLAZA+.45,46.65,.52,.62,1603,1);
  // Lush dark shrubs & ferns tucked cleanly behind/between Kuixing's flanking Taihu rockeries + right terracotta pot (47.jpg!)
  bush(-0.8,Y_PLAZA-.04,39.4,1.65,1.85,1604,1);
  bush(-2.2,Y_PLAZA-.04,38.8,1.35,1.65,1607,0);
  bush(-0.8,Y_PLAZA-.04,51.0,1.55,1.85,1605,1);
  bush(-2.4,Y_PLAZA-.04,51.6,1.25,1.55,1608,2);
  addSculptedBonsai(-2.8,Y_PLAZA,48.6,.76,18,false);
  for(const [fx,fz] of [[-1.6,40.4],[-2.6,40.9],[-1.6,50.0],[-2.8,49.5]]){
    g.fern(fx,Y_PLAZA-.04,fz,.98,{fronds:8,seed:1610+Math.round(fx*10+fz)});
  }

  // C. South Gate Spirit Wall LOW crimson & golden floral bed (strictly <0.45 m so "記" is 100% clear!)
  for(let i=0;i<8;i++){
    const u=-2.8+i*.8,fx=19.6+u,fz=52.68;
    g.clump(fx,Y_PLAZA+.26,fz,i%2?"orange":"white",.42,{count:4,seed:1650+i,wide:1.25});
  }
  for(const ox of [-1.25,-.45,.45,1.25]){
    g.clump(19.74+ox,Y_PLAZA+.42,46.68,"orange",.56,{count:4,seed:1680+Math.round(ox*10),wide:1.3});
    g.fern(19.74+ox,Y_PLAZA+.40,46.72,.52,{fronds:8,seed:1690+Math.round(ox*10)});
  }

  // D. MOUNTAIN VIEW PAVILION CRAGGY TAIHU ROCKERY FLORA & LADY PALMS (08.jpg!)
  //    Kept low at balustrade/rockery level so ground-floor red columns & fretwork stay 100% exposed!
  {
    const mBed=mesh(ground,m.soil,new T.CylinderGeometry(8.6,10.0,.22,18),false);
    mBed.position.set(53.8,Y_MTV-2.05,-2.8);
  }
  // Authentic multi-stem feathery Lady Palms (棕竹) nestled low on the left slope of Mountain View Pavilion (08.jpg left!)
  for(const [px,pz,ph,reach,sd] of [
    [45.6,-1.4,1.85,.92,1701],[46.6,-.6,1.65,.88,1702],[47.2,-2.2,2.15,.98,1703],
  ]){
    grove.palm(px,groundY(px,pz)-.08,pz,ph,{kind:"fan",reach,tint:[.84,.86,.48],seed:sd});
  }
  const mtvFlora=[
    // Left flank low dark shrubs & strappy foliage
    [46.2,.6,"bush",1.10,0],[44.8,.0,"bush",1.20,0],[46.8,1.9,"bush",1.05,0],
    [47.5,.1,"fern",1.05,.15],[48.2,-1.3,"grass",1.00,.20],
    // Center rockery crevices strictly below balustrade (08.jpg!)
    [49.6,-.1,"white",.90,.42],[51.4,.3,"white",.95,.48],[53.0,.5,"fern",1.05,.38],[54.8,.2,"white",.92,.44],
    [50.4,1.5,"fern",1.00,.18],[52.6,1.9,"bush",.92,.12],[54.8,1.7,"hydrangea",.88,.22],[56.4,.4,"fern",1.00,.36],
    [51.5,3.2,"bush",1.00,0],[54.0,3.1,"grass",.95,0],[56.5,2.5,"bush",1.05,0],[49.2,2.9,"fern",.95,0],
    // Lower foreground rockery shrubs softening the front hill slope (08.jpg foreground!)
    [49.4,4.6,"bush",1.08,0],[52.2,4.9,"bush",1.04,0],[55.0,4.6,"fern",1.05,0],[57.6,4.2,"bush",1.12,0],
    [59.8,4.6,"bush",1.05,0],[56.4,6.2,"fern",.98,0],[53.2,6.4,"bush",.96,0],
    // Right flank lush clipped shrubs framing east boulders (08.jpg right!)
    [58.4,-.2,"bush",1.15,.15],[59.8,-1.4,"fern",1.05,.20],[61.0,-3.4,"bush",1.35,0],[60.6,1.2,"bush",1.25,0],
    [62.2,-.8,"bush",1.40,0],[62.5,-5.0,"bush",1.30,0],[58.8,2.4,"bush",1.15,0],[61.8,-6.8,"bush",1.25,0],
  ];
  mtvFlora.forEach(([rx,rz,kind,szm,yLift],idx)=>{
    const ry=Math.max(groundY(rx,rz),Y_MTV-2.20)+yLift;
    if(kind==="fern")g.fern(rx,ry-.04,rz,szm,{fronds:8,seed:1750+idx});
    else if(kind==="bush")bush(rx,ry-.06,rz,szm*.86,szm*1.22,1770+idx,idx%4);
    else g.clump(rx,ry+.02,rz,kind,szm,{count:5,seed:1790+idx,wide:1.30});
  });

  // E. SOUTH GATE REMNANTS OUTER RIM MANICURED SHRUBS & LAYERED GARDEN BEDS (44.jpg background!)
  bushRun([[36.5,46.2,-.04],[39.5,44.8,-.04],[43.5,44.4,-.04],[47.8,44.6,-.04],[51.5,45.2,-.04]],1.35,2.05,1920,1);
  bushRun([[54.2,48.5,-.04],[54.5,52.8,-.04],[54.8,56.8,-.04],[53.8,61.0,-.04]],1.30,1.95,1925,0);
  bushRun([[35.8,50.5,-.04],[35.6,55.5,-.04],[36.2,60.2,-.04]],1.18,1.85,1930,3);
  for(const [fx,fz] of [[39.8,45.2],[46.2,44.9],[53.8,51.2],[54.1,58.2],[36.0,53.2]]){
    g.fern(fx,groundY(fx,fz)-.02,fz,.82,{fronds:7,seed:1950+Math.round(fx+fz)});
  }

  // F. Southern & Upper Pond natural shoreline ferns, reeds & overhanging shrubs (34.jpg, 35.jpg)
  const pondFoliage=[
    [-87.2,29.6],[-79.2,29.8],[-72.5,29.2],[-64.5,28.6],[-56.8,36.8],[-50.8,44.5],
    [-51.8,55.5],[-58.5,61.8],[-72.0,62.4],[-89.5,54.0],[-93.2,44.5],[-91.8,35.5],
    [-90.2,17.2],[-74.5,14.2],[-60.5,9.5],[-64.0,-10.8],[-82.0,-18.5],[-97.5,-10.5],
  ];
  pondFoliage.forEach(([px,pz],i)=>{
    const py=Math.max(groundY(px,pz),pz>26?Y_POND_S+.15:Y_POND_U+.15);
    g.fern(px,py-.04,pz,.92+.20*(i%3),{fronds:7,seed:1800+i});
    g.clump(px+.5,py-.02,pz-.4,"grass",.84,{count:3,seed:1840+i,wide:1.35});
    if(i%2===0)bush(px-.4,py-.05,pz+.5,1.35,1.85,1880+i,i%4);
  });

  // G. Chess Garden clipped green perimeter hedges (45.jpg!) & South Gate interior hedges (27.jpg!)
  bushRun([[34.8,-57.2,-.04],[50.2,-57.2,-.04]],1.18,1.75,2001,1);
  bushRun([[34.8,-43.4,-.04],[49.2,-43.4,-.04]],1.18,1.75,2002,1);
  bushRun([[33.6,-55.5,-.04],[33.6,-45.0,-.04]],1.18,1.75,2003,1);
  bushRun([[11.8,63.2,-.04],[5.5,64.2,-.04]],1.12,1.65,2004,0);
  bushRun([[24.8,62.8,-.04],[32.5,62.2,-.04]],1.12,1.65,2005,0);

  // H. Garden of Four Seasons flowering beds, Zodiac border & Path-side groundcover drifts
  for(const [fx,fz,fl] of [
    [-7.8,22.0,"hydrangea"],[-3.2,22.0,"white"],[2.2,22.0,"blue"],
    [-7.8,12.5,"white"],[6.2,12.5,"hydrangea"],[-7.8,4.0,"orange"],[6.2,4.0,"blue"],
  ]){
    g.clump(fx,Y_PLAZA+.02,fz,fl,.78,{count:4,seed:2100+Math.round(fx+fz),wide:1.3});
  }
  for(let i=0;i<14;i++){
    const a=i*TAU/14+.22,rx=63.8+Math.cos(a)*10.6,rz=-25.3+Math.sin(a)*9.4;
    if(i%2===0)bush(rx,Y_ZODIAC-.05,rz,1.15,1.75,2200+i,i%4);
    else g.clump(rx,Y_ZODIAC-.02,rz,i%4===1?"hydrangea":"white",.80,{count:4,seed:2250+i,wide:1.40});
  }
  // Path-side lush shrub & flowering groundcover drifts along ALL Eight Floral Walks
  GARDEN_PATHS.forEach((pts,pi)=>{
    for(let i=0;i<pts.length-1;i++){
      const [ax,az]=pts[i],[bx,bz]=pts[i+1],len=Math.hypot(bx-ax,bz-az);
      const nx=-(bz-az)/(len||1),nz=(bx-ax)/(len||1);
      const cnt=Math.max(1,Math.floor(len/13.0));
      for(let s=0;s<cnt;s++){
        const t=(s+.5)/cnt,side=(s+pi)%2?1:-1,off=(pi===2?3.4:2.5)+pr()*.9;
        const sx=mix(ax,bx,t)+nx*side*off,sz=mix(az,bz,t)+nz*side*off;
        if(!pointIn(sx,sz,PARK_POLY)||pointIn(sx,sz,SOUTH_POND)||pointIn(sx,sz,UPPER_POND))continue;
        if(sx>5&&sx<53&&sz>25&&sz<63)continue;
        const sy=groundY(sx,sz);
        bush(sx,sy-.05,sz,.85+pr()*.52,1.30+pr()*.75,2400+pi*100+i*15+s);
        if(s%2===0){
          const fl=["white","orange","hydrangea","grass"][(pi+s)%4];
          g.clump(sx-nx*side*.7,sy-.02,sz-nz*side*.7,fl,.72,{count:3,seed:2700+pi*100+i*15+s,wide:1.25});
        }
      }
    }
  });

  // I. FEATHERED OUTER EMBANKMENT SHRUBS & GROUNDCOVER (cascading down the sloped bank into basemap!)
  BANK_OUT.forEach((b,bi)=>{
    if(bi%11===0){
      bush(b.mx,b.my-.06,b.mz,1.02+(bi%3)*.22,1.75+(bi%3)*.28,3000+bi,bi%4);
    }
    if(bi%8===2&&b.fy>.14){
      g.clump(b.fx,b.fy-.04,b.fz,bi%2===0?"grass":"fern",.72,{count:3,seed:3400+bi,wide:1.35});
    }
  });

  // Commit bamboo, ferns & flower clumps (grove.plant() is committed by kwc-park.js right after!)
  g.plant("kwc_garden");

  // =========================================================================
  // 6. FEATHERED PERIMETER FOOTPATHS & OSM ROADSIDE STREETSCAPE (ZERO hard cut edges!)
  // =========================================================================
  {
    const brickWalkMat=r.bricks({from:[.135,.125,.118],to:[.102,.096,.092],size:[.205,.103]});
    brickWalkMat.transparent=true;brickWalkMat.vertexColors=true;brickWalkMat.depthWrite=false;

    function buildFeatheredStrip(pts,w0,w1,yBase,matS){
      const p=[],u=[],colS=[],ix=[];
      const n=pts.length;
      for(let i=0;i<n;i++){
        const prev=pts[Math.max(0,i-1)],next=pts[Math.min(n-1,i+1)];
        const dx=next[0]-prev[0],dz=next[1]-prev[1],dl=Math.hypot(dx,dz)||1;
        const nx=dz/dl,nz=-dx/dl;
        const [x,z]=pts[i];
        const endFade=(i===0||i===n-1)?0:1;
        const wm=mix(w0,w1,.35);
        p.push(x+nx*w0,yBase,z+nz*w0, x+nx*wm,yBase,z+nz*wm, x+nx*w1,yBase-.02,z+nz*w1);
        u.push(x,z, x,z, x,z);
        colS.push(1,1,1,0, 1,1,1,endFade*.75, 1,1,1,0);
        if(i>0){
          const a=(i-1)*3,b=i*3;
          ix.push(a,a+1,b,b,a+1,b+1, a+1,a+2,b+1,b+1,a+2,b+2);
        }
      }
      const geo=new T.BufferGeometry();
      geo.setIndex(ix);
      geo.setAttribute("position",new T.Float32BufferAttribute(p,3));
      geo.setAttribute("uv",new T.Float32BufferAttribute(u,2));
      geo.setAttribute("color",new T.Float32BufferAttribute(colS,4));
      geo.computeVertexNormals();
      mesh(ground,matS,geo,false);
    }

    const eastEdge=[[103.5,-66],[115.8,-13],[118.0,-5],[119.5,1],[116.2,10.5],[121.0,32],[127.6,59]];
    buildFeatheredStrip(eastEdge,-.6,4.8,.05,brickWalkMat);
    r.rail([[118.6,-38],[118.2,-12]],{y:.05,panel:7.4});
    r.rail([[119.4,4.5],[124.2,32],[128.0,46]],{y:.05,panel:7.4});
    for(const [lx,lz] of [[117.5,-34],[118.8,-12],[119.2,10],[123.5,34]]){
      r.lamp(lx,lz,PI*.5,{y:.05,height:8.4,reach:1.5});
      r.grate(lx+1.2,lz,{y:.02,turn:PI*.5});
    }

    const northEdge=[[-118,-50],[-54,-52.5],[-36,-54.5],[-17,-59.5],[-4.5,-63],[19,-74],[27,-74.2],[51,-85.5],[71,-99]];
    buildFeatheredStrip(northEdge,-.6,5.0,.05,brickWalkMat);
    r.rail([[-86,-53.5],[-54,-55.5],[-22,-61.5]],{y:.05,panel:7.8});
    r.rail([[-10,-64.2],[18.5,-77.0],[50,-88.2],[64,-97.5]],{y:.05,panel:7.8});
    for(const [lx,lz] of [[-86,-54.2],[-42,-56.8],[4,-69.8],[38,-83.0],[62,-95.5]]){
      r.lamp(lx,lz,PI,{y:.05,height:8.6,reach:1.6});
    }
    // OSM-verified roadside items from context.json
    r.bin(14.52,65.63,0,{y:1.68,color:0x4a554c});
    r.bin(16.40,-74.08,PI,{y:.05,color:0x4a554c});
    r.tactile(-24.8,-63.44,{y:.05,count:4,turn:.2});
    r.hydrant(118.2,8.5,{y:.05,color:"red"});
    r.cover(18.5,67.2,{y:1.35,size:.65,turn:-.12});
    r.finish("kwc_roadside");
  }
};
