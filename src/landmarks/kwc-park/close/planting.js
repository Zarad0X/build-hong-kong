/* Close-tier lush subtropical Jiangnan garden planting & feathered perimeter streetscape
 * for Kowloon Walled City Park (九龍寨城公園). Loaded only in mapExterior and viewer.
 * Calibrated to aerial overview (09.jpg, 70%+ deep mature canopy) and dated photos (2011-2025):
 * - Automatic path/corridor/plaza clearance guard (ZERO trees in footpaths or clipping corridors!)
 * - Full-crown connected species ("big"/"feather") eliminating floating detached leaves
 * - Dense tall cypress hedge behind Yamen right cannon (04.jpg) & sculpted layered Lingnan bonsai (06.jpg/30.jpg)
 * - Slender dense olive bamboo groves in grey-tile-edged leaf-litter earth beds (42.jpg)
 * - Low red/gold Spirit Wall flowerbed keeping all stele characters unobstructed (33.jpg/36.jpg)
 * - Feathered perimeter apron & alpha-faded street edges cleanly meeting the dark basemap */
window.buildKwcParkPlanting=function buildKwcParkPlanting(k){
  const {T,ground,planting,hk,m,v,PI,TAU,mix,clamp,smooth,rand,
    col,beam,mesh,groundY,PARK_POLY,SOUTH_POND,UPPER_POND,
    Y_POND_S,Y_POND_U,Y_PLAZA,Y_YAMEN_FORE,Y_YAMEN_1,Y_MTV,Y_HILLTOP,Y_CHESS,Y_ZODIAC,
    WOODLAND_TREES,BAMBOO_GROVES,GARDEN_PATHS=[]}=k;

  const g=window.HK_PROPS.garden({group:planting,seed:"kwc-park-garden-r2"});
  const r=window.HK_PROPS.roadside({hk,group:ground,seed:"kwc-park-roadside-r2"});

  // =========================================================================
  // 0. PATHWAY, CORRIDOR & PLAZA CLEARANCE GUARD (Prevents ANY trunk in a path or corridor!)
  // =========================================================================
  const CORRIDOR_SEGS=[
    [-12.5,28.5],[-24.8,33.5],[-40.2,33.0],[-53.0,32.0],[-58.0,22.0],[-71.5,20.0],
    [-75.0,26.8],[-87.0,27.0],[-99.8,27.2],[-102.5,12.0],[-103.5,-6.5],[-108.5,-23.5],
    [-98.0,-32.5],[-88.0,-34.8],[-76.0,-35.5],[-60.5,-32.0],[-51.5,-32.5],
  ];
  const EAST_CORR_SEGS=[
    [48.4,-6.8],[44.6,-14.4],[37.6,-30.8],[48.5,-33.2],[54.0,-38.4],
    [66.8,-43.4],[66.5,-49.4],[72.2,-51.4],[68.2,-65.5],
  ];
  function distSeg(px,pz,a,b){
    const dx=b[0]-a[0],dz=b[1]-a[1],l2=dx*dx+dz*dz||1;
    const t=clamp(((px-a[0])*dx+(pz-a[1])*dz)/l2,0,1);
    return Math.hypot(px-(a[0]+t*dx),pz-(a[1]+t*dz));
  }
  function isClearForTree(tx,tz){
    for(let pi=0;pi<GARDEN_PATHS.length;pi++){
      const pts=GARDEN_PATHS[pi],minD=pi===2?4.2:3.1;
      for(let i=0;i<pts.length-1;i++)if(distSeg(tx,tz,pts[i],pts[i+1])<minD)return false;
    }
    for(const segs of [CORRIDOR_SEGS,EAST_CORR_SEGS]){
      for(let i=0;i<segs.length-1;i++)if(distSeg(tx,tz,segs[i],segs[i+1])<4.2)return false;
    }
    // Keep paved plazas, Yamen buildings, Chess court & pavilions clear of trunks
    if(tx>2&&tx<54&&tz>22&&tz<64)return false;
    if(tx>10&&tx<31&&tz>-28&&tz<24)return false;
    if(tx>-44&&tx<-12&&tz>-6&&tz<32)return false;
    if(tx>34&&tx<52&&tz>-57&&tz<-43)return false;
    if(Math.hypot(tx-54,tz+5.3)<7.2||Math.hypot(tx-82.5,tz-37.2)<5.6)return false;
    if(Math.hypot(tx-50.5,tz+24.5)<5.5)return false; // Commander Rock viewing court
    return true;
  }

  // =========================================================================
  // 1. 70%+ LUSH MATURE SUBTROPICAL PARK CANOPY (09.jpg aerial forest cover!)
  //    Cohesive full-crown "big" species strictly capped to spread <= height * 0.48 (base 0.20) ->
  //    mathematically ZERO protruding bare branch needles (garden-plants.js line 315!) & ZERO floating leaf cards!
  // =========================================================================
  WOODLAND_TREES.forEach(([tx,tz,th,tr],i)=>{
    if(i%6===5||!isClearForTree(tx,tz))return;
    const y=groundY(tx,tz);
    const h=th*1.06;
    const sp=Math.min(h*.43,tr*1.02);
    g.broadleaf(tx,y-.12,tz,h,{kind:"big",spread:sp,base:.18,stems:1,seed:100+i});
    if(i%5===0){
      const a=i*2.399,sx=tx+Math.cos(a)*(sp*.38),sz=tz+Math.sin(a)*(sp*.38);
      if(isClearForTree(sx,sz))g.clump(sx,groundY(sx,sz)-.04,sz,"grass",.72,{count:3,seed:300+i,wide:1.3});
    }
    if(i%6===1){
      const a=i*1.7+1.2,fx=tx+Math.cos(a)*(sp*.40),fz=tz+Math.sin(a)*(sp*.40);
      if(isClearForTree(fx,fz))g.fern(fx,groundY(fx,fz)-.04,fz,.82,{fronds:6,seed:500+i});
    }
  });

  // Compact cohesive backdrop canopies framing hillocks, gates & ponds (all "big", spread <= height * 0.48 -> ZERO bare needles!)
  const backdropTrees=[
    [-12.2,36.2,11.0,5.2],[-24.5,58.5,11.8,5.6],
    [6.5,-26.5,12.4,5.9],[16.5,-34.5,12.8,6.0],[28.5,-32.0,12.0,5.7],
    [35.8,-14.5,11.6,5.5],
    [64.5,-8.5,12.4,5.9],[55.5,-28.0,11.8,5.6],[52.5,-16.0,11.4,5.4],
    [91.5,39.5,11.8,5.6],[75.5,28.5,11.4,5.4],
    [-97.0,36.5,11.8,5.6],[-95.5,48.5,11.6,5.5],
    [106.5,-8.5,11.8,5.6],[105.5,3.2,11.6,5.5],[98.0,-12.5,11.8,5.6],
    [40.5,-62.5,11.8,5.6],[63.5,-56.5,12.0,5.7],
    [-64.0,72.0,11.8,5.6],[-32.0,70.0,11.4,5.4],[-68.0,-32.0,11.6,5.5],
    [22.0,-52.0,12.0,5.7],[74.0,-46.0,11.6,5.5],[84.0,18.0,11.4,5.4],
  ];
  backdropTrees.forEach(([tx,tz,th,sp],i)=>{
    g.broadleaf(tx,groundY(tx,tz)-.12,tz,th,{kind:"big",spread:Math.min(sp,th*.42),base:.18,stems:1,seed:700+i});
  });

  // =========================================================================
  // 2. DENSE TALL CYPRESS / DRAGON-JUNIPER HEDGE BEHIND YAMEN RIGHT CANNON (04.jpg, 07.jpg, 10.jpg)
  // =========================================================================
  for(let i=0;i<3;i++){
    const t=i/2,x=mix(29.9,31.4,t),z=mix(21.8,28.2,t),y=groundY(x,z);
    g.broadleaf(x,y-.08,z,5.6+(i%2)*.5,{kind:"big",spread:2.65,base:.03,stems:1,seed:900+i});
  }
  for(let i=0;i<2;i++){
    const x=mix(32.0,33.0,i),z=mix(21.4,27.0,i),y=groundY(x,z);
    g.broadleaf(x,y-.08,z,5.8+i*.4,{kind:"big",spread:2.75,base:.05,stems:1,seed:930+i});
  }
  // Low lush shrubs tucked neatly beside FAR-LEFT Yamen rockery (x < 9.5, 100% clear of West Cannon & 18.jpg/39.jpg!)
  for(const [sx,sz] of [[8.2,28.8],[8.8,26.8],[9.2,30.2]]){
    g.broadleaf(sx,groundY(sx,sz)-.06,sz,1.45,{kind:"shrub",spread:1.65,base:.04,seed:960+Math.round(sx+sz)});
  }
  // Shrubs softening pocket south of Garden of Four Seasons
  for(const [sx,sz,fl] of [[-5.8,30.8,"white"],[-2.8,31.5,"hydrangea"],[-8.2,32.2,"grass"]]){
    const sy=groundY(sx,sz);
    g.broadleaf(sx,sy-.05,sz,1.50,{kind:"shrub",spread:1.85,base:.06,seed:980+Math.round(sx+sz)});
    g.clump(sx+.7,sy-.02,sz-.5,fl,.75,{count:3,seed:990+Math.round(sx+sz),wide:1.2});
  }

  // =========================================================================
  // 3. SLENDER DENSE BAMBOO GROVES IN GREY-TILE-EDGED LEAF-LITTER EARTH BEDS (42.jpg, 24.jpg, 34.jpg)
  // =========================================================================
  const extraBamboo=[
    // Along white waterfall retaining wall (34.jpg — 100% clear of West Corridor parapet!)
    [-94.5,30.2,9],[-89.2,30.2,9],[-77.8,31.6,8],
    // Framing Hill Top Pavilion flanks (clear of 24.jpg camera at 74.8, 44.2!)
    [86.5,41.2,9],[88.2,35.5,9],
    // Bamboo Path east of Yamen (42.jpg — dense slender bamboo in tile-edged earth bed!)
    [33.8,-4.5,11],[34.2,-9.5,11],[34.6,-14.5,11],
  ];
  const allBamboo=[...BAMBOO_GROVES.filter(([x,z])=>!(x>74&&x<81&&z>40&&z<45)).map(([x,z])=>[x,z,9]),...extraBamboo];
  allBamboo.forEach(([bx,bz,cnt],gi)=>{
    const y0=groundY(bx,bz);
    // Authentic leaf-litter humus earth bed edged with scalloped grey roof tiles (瓦片花邊泥土床, 42.jpg!)
    const bed=mesh(ground,m.soil,new T.CylinderGeometry(1.75,1.85,.14,10),false);
    bed.position.set(bx,y0+.04,bz);
    for(let e=0;e<10;e++){
      const ea=e*TAU/10;
      const tileEdge=mesh(ground,m.tile,new T.BoxGeometry(.42,.18,.08),false);
      tileEdge.position.set(bx+Math.cos(ea)*1.82,y0+.10,bz+Math.sin(ea)*1.82);
      tileEdge.rotation.y=-ea+PI*.5;
    }
    for(let i=0;i<cnt;i++){
      const a=i*TAU/cnt+gi*.7,d=.22+((i*37+gi*19)%100)/100*1.25;
      const cx=bx+Math.cos(a)*d,cz=bz+Math.sin(a)*d,cy=groundY(cx,cz);
      const h=4.4+((i*53+gi*29)%100)/100*2.4;
      const lean=.14+((i*17+gi*11)%100)/100*.24;
      // Slender realistic bamboo culms (0.022 -> 0.013 m, NOT thick green poles!)
      const p0=v(cx,cy-.05,cz);
      const p1=v(cx+Math.cos(a)*lean*h*.35,cy+h*.55,cz+Math.sin(a)*lean*h*.35);
      const p2=v(cx+Math.cos(a)*lean*h*.95,cy+h,cz+Math.sin(a)*lean*h*.95);
      beam(planting,m.bamboo,p0,p1,.022,.022);
      beam(planting,m.bamboo,p1,p2,.014,.014);
    }
    // Lush cohesive bamboo foliage crown ("big", compact spread <= height*0.48 -> ZERO floating cards!) + understory
    if(gi%2===0||gi===allBamboo.length-2){
      g.broadleaf(bx,y0-.05,bz,5.8+(gi%3)*.4,{kind:"big",spread:2.7,base:.28,stems:1,seed:1200+gi});
    }
    g.clump(bx,y0,bz,"grass",.88,{count:4,seed:1300+gi,wide:1.45});
  });

  // =========================================================================
  // 4. SCULPTED MULTI-TIER LINGNAN BONSAI POTS (06.jpg/30.jpg/41.jpg/48.jpg — NO round spheres!)
  // =========================================================================
  function addSculptedBonsai(px,py,pz,scale=1.0,seed=1,twoTier=true){
    // Glazed ceramic pot sitting firmly on ground/plinth
    col(planting,m.timberDark,px,py+.24*scale,pz,.32*scale,.48*scale);
    col(planting,m.soil,px,py+.46*scale,pz,.29*scale,.05*scale);
    // Gnarled crooked bonsai trunk
    const p0=v(px,py+.44*scale,pz);
    const p1=v(px+.14*scale,py+.88*scale,pz-.08*scale);
    const p2=v(px-.10*scale,py+1.36*scale,pz+.06*scale);
    beam(planting,m.bark,p0,p1,.07*scale,.07*scale);
    beam(planting,m.bark,p1,p2,.05*scale,.05*scale);
    // Asymmetric sculpted foliage pad(s) (layered penjing silhouette!)
    g.broadleaf(px+.18*scale,py+.84*scale,pz-.06*scale,.46*scale,{kind:"shrub",spread:.78*scale,base:.04,seed:seed*10+1});
    if(twoTier)g.broadleaf(px-.14*scale,py+1.20*scale,pz+.08*scale,.46*scale,{kind:"shrub",spread:.72*scale,base:.04,seed:seed*10+2});
  }
  // Yamen front pillars (06.jpg!), South Gate piers (30.jpg!), Spirit Wall flanks & Crape Myrtle Path (41.jpg!)
  addSculptedBonsai(16.8,Y_YAMEN_1,21.48,1.05,11,true);
  addSculptedBonsai(23.3,Y_YAMEN_1,21.48,1.05,12,true);
  addSculptedBonsai(13.2,Y_PLAZA,65.2,1.25,13,true);
  addSculptedBonsai(24.0,Y_PLAZA,64.2,1.25,14,true);
  addSculptedBonsai(15.6,Y_PLAZA,50.9,1.15,15,false);
  addSculptedBonsai(23.6,Y_PLAZA,50.9,1.15,16,false);
  addSculptedBonsai(-11.8,Y_PLAZA,27.5,1.10,17,false);

  // =========================================================================
  // 5. SCENIC SHRUBBERY, FERNS, HEDGES & FLOWERING BORDERS (Matched to 08/29/30/32/34/45.jpg!)
  // =========================================================================

  // A. Guibi Rock lush subtropical base mound at south-side garden mound (-9.2, 51.4, 32.jpg — rooted in humus earth bed!)
  {
    const gBed=mesh(ground,m.soil,new T.CylinderGeometry(2.35,2.65,.14,14),false);
    gBed.position.set(-9.2,Y_PLAZA+.06,51.4);
  }
  for(const [sx,sz,kind,szm] of [
    [-10.2,50.3,"fern",1.25],[-8.2,52.6,"fern",1.15],[-10.4,52.4,"shrub",1.35],
    [-8.1,50.4,"shrub",1.20],[-9.2,53.0,"shrub",1.10],[-9.0,49.9,"grass",.95],
    [-10.6,51.4,"grass",.90],[-7.7,51.5,"fern",.95],
  ]){
    const y=Y_PLAZA;
    if(kind==="fern")g.fern(sx,y-.04,sz,szm,{fronds:11,seed:1500+Math.round(sx*10+sz)});
    else if(kind==="shrub")g.broadleaf(sx,y-.04,sz,szm,{kind:"shrub",spread:szm*1.2,base:.05,seed:1520+Math.round(sx*10+sz)});
    else g.clump(sx,y-.02,sz,"grass",szm,{count:4,seed:1540+Math.round(sx*10+sz),wide:1.3});
  }

  // B. Kuixing Moon Gate east face (29.jpg!) — TWO neat low ceramic-potted shrubs + delicate sapling 100% CLEAR of both couplets!
  g.broadleaf(2.34,Y_PLAZA+.45,43.75,.52,{kind:"shrub",spread:.62,base:.04,seed:1602});
  g.broadleaf(2.34,Y_PLAZA+.45,46.65,.52,{kind:"shrub",spread:.62,base:.04,seed:1603});
  // West face flanking Kuixing pavilion benches (47.jpg!)
  g.broadleaf(-1.4,Y_PLAZA-.04,41.6,2.4,{kind:"shrub",spread:2.0,base:.14,seed:1604});
  g.broadleaf(-1.8,Y_PLAZA-.04,48.6,2.0,{kind:"shrub",spread:1.9,base:.08,seed:1605});
  g.fern(-2.6,Y_PLAZA-.04,48.9,1.05,{fronds:10,seed:1606});

  // C. South Gate Spirit Wall LOW crimson & golden floral bed (30.jpg/33.jpg/36.jpg: strictly <0.45 m so "記" is 100% clear!)
  for(let i=0;i<8;i++){
    const u=-2.8+i*.8,fx=19.6+u,fz=52.68;
    g.clump(fx,Y_PLAZA+.26,fz,i%2?"orange":"white",.42,{count:4,seed:1650+i,wide:1.25});
  }
  // North face of Bronze Model dark planter tubs (48.jpg: lush variegated yellow-green shrubs!)
  for(const ox of [-1.25,-.45,.45,1.25]){
    g.clump(19.74+ox,Y_PLAZA+.42,46.68,"orange",.56,{count:4,seed:1680+Math.round(ox*10),wide:1.3});
    g.fern(19.74+ox,Y_PLAZA+.40,46.72,.52,{fronds:8,seed:1690+Math.round(ox*10)});
  }

  // D. Mountain View Pavilion Taihu rockery shrubs & ferns seated firmly in rockery (08.jpg!)
  for(const [rx,rz,idx] of [
    [47.2,-.8,0],[49.6,.2,1],[52.6,.4,2],[55.8,.1,3],[58.5,-.8,4],[60.6,-3.5,5],[47.0,-4.2,6]
  ]){
    const ry=groundY(rx,rz);
    g.fern(rx,ry-.04,rz,1.02,{fronds:10,seed:1750+idx});
    if(idx%2===0)g.clump(rx+.3,ry+.05,rz+.3,"white",.76,{count:4,seed:1760+idx,wide:1.25});
    else g.broadleaf(rx-.2,ry-.04,rz+.4,1.20,{kind:"shrub",spread:1.35,base:.05,seed:1770+idx});
  }

  // E. Southern & Upper Pond natural shoreline ferns, reeds & overhanging shrubs (34.jpg, 35.jpg)
  const pondFoliage=[
    [-87.2,29.6],[-79.2,29.8],[-72.5,29.2],[-64.5,28.6],[-56.8,36.8],[-50.8,44.5],
    [-51.8,55.5],[-58.5,61.8],[-72.0,62.4],[-89.5,54.0],[-93.2,44.5],[-91.8,35.5],
    [-90.2,17.2],[-74.5,14.2],[-60.5,9.5],[-64.0,-10.8],[-82.0,-18.5],[-97.5,-10.5],
  ];
  pondFoliage.forEach(([px,pz],i)=>{
    const py=Math.max(groundY(px,pz),pz>26?Y_POND_S+.15:Y_POND_U+.15);
    g.fern(px,py-.04,pz,.95+.22*(i%3),{fronds:7,seed:1800+i});
    g.clump(px+.5,py-.02,pz-.4,"grass",.85,{count:3,seed:1840+i,wide:1.4});
    if(i%3===0)g.broadleaf(px-.4,py-.04,pz+.5,1.68,{kind:"shrub",spread:2.15,base:.08,seed:1880+i});
  });

  // F. Chess Garden dense clipped green perimeter hedges (45.jpg!) & South Gate interior hedges (27.jpg!)
  const hedgeLines=[
    [[34.8,-57.2],[50.2,-57.2],5],
    [[34.8,-43.4],[49.2,-43.4],4],
    [[33.6,-55.5],[33.6,-45.0],2],
    [[11.8,63.2],[5.5,64.2],2],
    [[24.8,62.8],[32.5,62.2],2],
    [[36.5,48.0],[36.5,58.5],2],
    [[52.6,48.0],[52.6,58.5],2],
  ];
  let hIdx=0;
  for(const [a,b,n] of hedgeLines){
    for(let i=0;i<n;i++){
      const t=n>1?i/(n-1):.5,x=mix(a[0],b[0],t),z=mix(a[1],b[1],t);
      g.broadleaf(x,groundY(x,z)-.05,z,1.22+(hIdx%2)*.14,{kind:"shrub",spread:2.65,base:.04,seed:2000+hIdx});
      hIdx++;
    }
  }

  // G. Garden of Four Seasons flowering beds & Zodiac border
  for(const [fx,fz,fl] of [
    [-7.8,22.0,"hydrangea"],[-3.2,22.0,"white"],[2.2,22.0,"blue"],
    [-7.8,12.5,"white"],[6.2,12.5,"hydrangea"],[-7.8,4.0,"orange"],[6.2,4.0,"blue"],
  ]){
    g.clump(fx,Y_PLAZA+.02,fz,fl,.78,{count:4,seed:2100+Math.round(fx+fz),wide:1.3});
  }
  for(let i=0;i<12;i++){
    const a=i*TAU/12+.26,rx=63.8+Math.cos(a)*10.8,rz=-25.3+Math.sin(a)*9.4;
    if(i%2===0)g.broadleaf(rx,Y_ZODIAC-.04,rz,1.25,{kind:"shrub",spread:2.05,base:.05,seed:2200+i});
    else g.clump(rx,Y_ZODIAC-.02,rz,i%4===1?"hydrangea":"white",.82,{count:4,seed:2250+i,wide:1.45});
  }
  // Eight Floral Walks & Commander Rock flowering accents
  for(const [fx,fz,fl] of [
    [-12,68.8,"white"],[-28,69.5,"orange"],[-48,68.5,"blue"],
    [66,54.2,"orange"],[84,48.5,"white"],[98,26.0,"hydrangea"],
    [82,-2.2,"white"],[40,8.2,"orange"],[4,-46.0,"blue"],[-40,-30.5,"white"],
    [62.5,-48.0,"orange"],[66.0,-51.0,"white"],[48.2,-23.0,"white"],
  ]){
    const fy=groundY(fx,fz);
    g.clump(fx,fy-.02,fz,fl,.76,{count:4,seed:2300+Math.round(fx+fz),wide:1.3});
  }

  // Commit ALL garden plants into just 2 batched draw calls (leaves + wood)!
  g.plant("kwc_garden");

  // =========================================================================
  // 6. FEATHERED PERIMETER APRON & ALPHA-FADED STREET EDGES (Zero jutting slabs!)
  // =========================================================================
  {
    const pos=[],uv=[],colA=[],idx=[];
    const n=PARK_POLY.length;
    const collarMat=new T.MeshStandardMaterial({
      color:"#ffffff",roughness:.94,vertexColors:true,transparent:true,depthWrite:false,
      polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2
    });
    const outDirs=[];
    for(let i=0;i<n;i++){
      const prev=PARK_POLY[(i+n-1)%n],cur=PARK_POLY[i],next=PARK_POLY[(i+1)%n];
      const e1x=cur[0]-prev[0],e1z=cur[1]-prev[1],l1=Math.hypot(e1x,e1z)||1;
      const e2x=next[0]-cur[0],e2z=next[1]-cur[1],l2=Math.hypot(e2x,e2z)||1;
      let nx=(e1z/l1+e2z/l2),nz=-(e1x/l1+e2x/l2);
      const nl=Math.hypot(nx,nz)||1;nx/=nl;nz/=nl;
      if(nx*cur[0]+nz*cur[1]<0){nx=-nx;nz=-nz;}
      outDirs.push([nx,nz]);
    }
    const cWall=new T.Color("#2c342b"),cWalk=new T.Color("#222c30"),cFade=new T.Color("#142028");
    for(let i=0;i<=n;i++){
      const k=i%n,[px,pz]=PARK_POLY[k],[nx,nz]=outDirs[k];
      const yIn=Math.min(groundY(px,pz)*.16,.24);
      const p0=[px,yIn,pz];
      const p1=[px+nx*2.2,.04,pz+nz*2.2];
      const p2=[px+nx*5.4,.01,pz+nz*5.4];
      for(const [pt,cc,al] of [[p0,cWall,.92],[p1,cWalk,.42],[p2,cFade,0]]){
        pos.push(pt[0],pt[1],pt[2]);uv.push(pt[0]*.2,pt[2]*.2);colA.push(cc.r,cc.g,cc.b,al);
      }
      if(i>0){
        const a=(i-1)*3,b=i*3;
        idx.push(a,b,a+1,b,b+1,a+1, a+1,b+1,a+2,b+1,b+2,a+2);
      }
    }
    const cg=new T.BufferGeometry();
    cg.setIndex(idx);
    cg.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    cg.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    cg.setAttribute("color",new T.Float32BufferAttribute(colA,4));
    cg.computeVertexNormals();
    mesh(ground,collarMat,cg,false);

    // Compact dark-weathered terracotta South Gate landing fading cleanly into basemap (no protruding bright tongue!)
    const rampMat=r.bricks({from:[.20,.145,.125],to:[.155,.118,.102],size:[.34,.34]});
    rampMat.transparent=true;rampMat.vertexColors=true;rampMat.depthWrite=false;
    const rPos=[],rUv=[],rCol=[],rIdx=[];
    const rRows=[[63.8,2.04,13.0,1],[66.2,1.52,13.6,1],[69.0,.72,14.6,.72],[72.2,.04,15.8,0]];
    rRows.forEach(([rz,ry,rw,al],ri)=>{
      for(const sx of [-1,1]){
        const rx=18.2+sx*rw*.5;
        rPos.push(rx,ry,rz);rUv.push(rx,rz);rCol.push(1,1,1,al);
      }
      if(ri>0){const a=(ri-1)*2,b=ri*2;rIdx.push(a,b,a+1,b,b+1,a+1);}
    });
    const rg=new T.BufferGeometry();
    rg.setIndex(rIdx);
    rg.setAttribute("position",new T.Float32BufferAttribute(rPos,3));
    rg.setAttribute("uv",new T.Float32BufferAttribute(rUv,2));
    rg.setAttribute("color",new T.Float32BufferAttribute(rCol,4));
    rg.computeVertexNormals();
    mesh(ground,rampMat,rg,false);

    // East Gate (28.jpg!) & North Gate stone crazy-paving entrance aprons with feathered outer edge
    const addGateApron=(cx,cz,yaw,yIn,yOut,w,len)=>{
      const c=Math.cos(yaw),s=Math.sin(yaw);
      const toW=(lx,ly,lz)=>[cx+lx*c+lz*s,ly,cz-lx*s+lz*c];
      const ap=[],au=[],ac=[],ai=[];
      const rows=[[0,yIn,w,1],[len*.55,mix(yIn,yOut,.58),w+1.0,1],[len,yOut,w+2.0,0]];
      rows.forEach(([lz,ly,rw,al],ri)=>{
        for(const sx of [-1,1]){
          const [wx,wy,wz]=toW(sx*rw*.5,ly,lz);
          ap.push(wx,wy,wz);au.push(wx*.25,wz*.25);ac.push(.65,.68,.69,al);
        }
        if(ri>0){const a=(ri-1)*2,b=ri*2;ai.push(a,b,a+1,b,b+1,a+1);}
      });
      const ag=new T.BufferGeometry();
      ag.setIndex(ai);
      ag.setAttribute("position",new T.Float32BufferAttribute(ap,3));
      ag.setAttribute("uv",new T.Float32BufferAttribute(au,2));
      ag.setAttribute("color",new T.Float32BufferAttribute(ac,4));
      ag.computeVertexNormals();
      const matA=m.paving.clone();
      matA.transparent=true;matA.vertexColors=true;matA.depthWrite=false;
      mesh(ground,matA,ag,false);
    };
    addGateApron(116.3,-2.4,PI*.5-.28,groundY(116.3,-2.4)+.02,.15,11.6,4.0);
    addGateApron(-16.2,-57.3,PI+.28,groundY(-16.2,-57.3)+.02,.15,8.0,4.0);

    // Feathered Tung Tsing Rd & Tung Tau Tsuen Rd footpaths (outer rim & ends alpha-fade to 0 -> ZERO jutting road slab in 09.jpg!)
    const brickWalkMat=r.bricks({from:[.145,.135,.125],to:[.110,.104,.098],size:[.205,.103]});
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
        p.push(x+nx*w0,yBase,z+nz*w0, x+nx*w1,yBase-.02,z+nz*w1);
        u.push(x,z, x,z);
        colS.push(1,1,1,endFade, 1,1,1,0);
        if(i>0){const a=(i-1)*2,b=i*2;ix.push(a,a+1,b,b,a+1,b+1);}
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
    buildFeatheredStrip(eastEdge,0,4.2,.14,brickWalkMat);
    r.rail([[118.6,-38],[118.2,-12]],{y:.14,panel:7.4});
    r.rail([[119.4,4.5],[124.2,32],[128.0,46]],{y:.14,panel:7.4});
    for(const [lx,lz] of [[117.5,-34],[118.8,-12],[119.2,10],[123.5,34]]){
      r.lamp(lx,lz,PI*.5,{y:.14,height:8.4,reach:1.5});
      r.grate(lx+1.2,lz,{y:.03,turn:PI*.5});
    }

    const northEdge=[[-118,-50],[-54,-52.5],[-36,-54.5],[-17,-59.5],[-4.5,-63],[19,-74],[27,-74.2],[51,-85.5],[71,-99]];
    buildFeatheredStrip(northEdge,0,4.4,.14,brickWalkMat);
    r.rail([[-86,-53.5],[-54,-55.5],[-22,-61.5]],{y:.14,panel:7.8});
    r.rail([[-10,-64.2],[18.5,-77.0],[50,-88.2],[64,-97.5]],{y:.14,panel:7.8});
    for(const [lx,lz] of [[-86,-54.2],[-42,-56.8],[4,-69.8],[38,-83.0],[62,-95.5]]){
      r.lamp(lx,lz,PI,{y:.14,height:8.6,reach:1.6});
    }
    // OSM-verified roadside items from context.json
    r.bin(14.52,65.63,0,{y:1.68,color:0x4a554c});
    r.bin(16.40,-74.08,PI,{y:.14,color:0x4a554c});
    r.tactile(-24.8,-63.44,{y:.14,count:4,turn:.2});
    r.hydrant(118.2,8.5,{y:.14,color:"red"});
    r.cover(18.5,67.2,{y:1.35,size:.65,turn:-.12});
    r.finish("kwc_roadside");
  }
};
