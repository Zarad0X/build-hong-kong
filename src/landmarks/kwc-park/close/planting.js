/* Close-tier lush continuous subtropical Jiangnan forest, layered shrubs/groundcover,
 * Mountain View Pavilion Taihu rockery flora & feathered perimeter streetscape for
 * Kowloon Walled City Park (九龍寨城公園). Loaded only in mapExterior and viewer.
 * Calibrated directly to dated Wikimedia Commons photographs (2011-2025):
 * - 78%+ continuous interlocking multi-species canopy (09.jpg: banyan, camphor, bright acacia,
 *   casuarina, delonix umbrella & dark ficus) built via HK_PROPS.garden g.limb + g.card so
 *   every limb ends strictly inside its foliage lobes (ZERO bare antenna twigs, ZERO floating leaves!)
 * - Dense layered shrubs, ferns, strappy grasses & warm earth beds lining all walkways & slopes
 * - Massive lush rockery planting tucked into Mountain View Pavilion's stacked Taihu boulders (08.jpg)
 * - Sculpted multi-tier shrubs & cypresses behind South Gate Remnants rim (44.jpg) & Yamen cannons (04.jpg)
 * - Feathered overhanging perimeter trees, bank shrubs & alpha-faded gate ramps/footpaths melting into basemap */
window.buildKwcParkPlanting=function buildKwcParkPlanting(k){
  const {T,ground,planting,hk,m,v,PI,TAU,mix,clamp,smooth,rand,
    col,beam,mesh,groundY,pointIn,PARK_POLY,SOUTH_POND,UPPER_POND,
    Y_POND_S,Y_POND_U,Y_PLAZA,Y_YAMEN_FORE,Y_YAMEN_1,Y_MTV,Y_HILLTOP,Y_CHESS,Y_ZODIAC,
    WOODLAND_TREES,BAMBOO_GROVES,GARDEN_PATHS=[],BANK_OUT=[],isClearForTree}=k;

  const g=window.HK_PROPS.garden({group:planting,seed:"kwc-park-garden-r4"});
  const r=window.HK_PROPS.roadside({hk,group:ground,seed:"kwc-park-roadside-r4"});
  const pr=hk.rng(20250619);

  // =========================================================================
  // 1. MULTI-SPECIES LUSH SUBTROPICAL PARK CANOPY BUILDER (g.limb + g.card!)
  //    Every branch terminates strictly inside its lobe core (0.62*R -> ZERO poking bare twigs!),
  //    and inner dark shadow cards give rich volumetric canopy depth with ZERO bare flat colour!
  // =========================================================================
  const SPECIES=[
    // 0: Wide spreading Banyan canopy (deep emerald-green broad leaves)
    {cell:"big",cell2:"box",tint:[.62,.78,.46],tint2:[.48,.66,.38],lobes:5,flat:.68,cardSz:2.45,droop:-.28,bark:[.38,.34,.29]},
    // 1: Lush billowing Camphor tree (rich mid HK forest green)
    {cell:"big",cell2:"olive",tint:[.76,.92,.50],tint2:[.58,.76,.42],lobes:5,flat:.78,cardSz:2.30,droop:-.12,bark:[.36,.33,.28]},
    // 2: Bright sunlit Acacia / Rain Tree (signature chartreuse-olive crowns across 09.jpg!)
    {cell:"olive",cell2:"pinnate",tint:[1.08,1.16,.52],tint2:[.84,.98,.46],lobes:5,flat:.64,cardSz:2.40,droop:-.18,bark:[.42,.38,.32]},
    // 3: Taller irregular Casuarina / Evergreen (vertical skyline accents breaking flat carpet)
    {cell:"lance",cell2:"olive",tint:[.56,.74,.48],tint2:[.44,.62,.40],lobes:5,flat:.96,cardSz:2.10,droop:-.38,bark:[.34,.31,.27]},
    // 4: Spreading Delonix / Poinciana umbrella crown (fresh sunlit green feathery sprays)
    {cell:"pinnate",cell2:"big",tint:[.88,1.02,.52],tint2:[.66,.84,.44],lobes:5,flat:.56,cardSz:2.45,droop:-.22,bark:[.40,.36,.31]},
    // 5: Deep shaded Ficus / Mountain evergreen (rich dark jade contrast & understory depth)
    {cell:"box",cell2:"big",tint:[.50,.66,.40],tint2:[.38,.54,.34],lobes:4,flat:.82,cardSz:2.25,droop:-.10,bark:[.32,.29,.26]},
  ];

  // Low-cost volumetric foliage lobe built strictly from official HK_PROPS.garden leaf atlas cards!
  function addLobe(cx,cy,cz,Rx,Ry,nPts,cell,cell2,tint,droop,rr,cardSz){
    // Dark inner shadow-volume cards inside the crown core (eliminates hollow see-through gaps with ZERO flat-color spheres!)
    for(let c=0;c<4;c++){
      const a=c*1.57+rr()*1.2;
      const f=v(Math.cos(a),(rr()-.4)*.5,Math.sin(a)).normalize();
      const u=v((rr()-.5)*.4,1,(rr()-.5)*.4).normalize();
      const darkT=tint.map(t=>t*.36);
      g.card(v(cx+(rr()-.5)*Rx*.22,cy+(rr()-.5)*Ry*.22,cz+(rr()-.5)*Rx*.22),f,u,Rx*1.12,Ry*1.12,cell,v(0,.6,0).add(f).normalize(),darkT,rr);
    }
    for(let i=0;i<nPts;i++){
      const t=1-2*(i+.5)/nPts;
      const a=i*2.39996+rr()*.55;
      const q=Math.sqrt(Math.max(0,1-t*t));
      const dir=v(q*Math.cos(a),t,q*Math.sin(a));
      const rad=.76+.18*rr();
      const px=cx+dir.x*Rx*rad,py=cy+dir.y*Ry*rad,pz=cz+dir.z*Rx*rad;
      // Rich top-lit -> deep shaded bottom canopy gradient matching sunlit aerial & eye views!
      const lit=(.46+.74*Math.pow(t*.5+.5,1.15)+.18*rr());
      const colT=tint.map(val=>val*lit*(.90+.20*rr()));
      const nm=dir.clone().multiplyScalar(.62).add(v(0,.78,0)).normalize();
      for(let j=0;j<2;j++){
        const b=a+j*1.65+rr()*.8;
        const up=dir.clone().multiplyScalar(.55).add(v(Math.cos(b)*.72,droop+.35*rr(),Math.sin(b)*.72)).normalize();
        const fc=v(rr()-.5,.35+rr()*.5,rr()-.5).add(dir).normalize();
        const sz=cardSz*(.82+.38*rr());
        g.card(v(px,py,pz),fc,up,sz,sz,j===0?cell:cell2,nm,colT,rr);
      }
    }
  }

  // Multi-lobe subtropical park tree (~620 tris per giant 10-14 m wide tree; ZERO bare twigs!)
  function addParkTree(tx,ty,tz,h,spread,specIdx,seed){
    const rr=hk.rng(seed*7919+17);
    const sp=SPECIES[specIdx%SPECIES.length];
    const leanA=rr()*TAU,leanD=(.04+.08*rr())*h;
    const forkH=h*(.36+.14*rr());
    const forkP=v(tx+Math.cos(leanA)*leanD*.6,ty+forkH,tz+Math.sin(leanA)*leanD*.6);
    const baseR=clamp(.16+h*.022,.22,.46);
    // Main trunk (5-sided tapered organic bark curve)
    g.limb([
      v(tx,ty-.35,tz),
      v(tx+Math.cos(leanA)*leanD*.25,ty+forkH*.48,tz+Math.sin(leanA)*leanD*.25),
      forkP,
    ],baseR,baseR*.62,5,sp.bark);

    // 4 to 5 asymmetric overlapping foliage lobes forming a wide, billowing irregular crown!
    const nLobes=sp.lobes;
    const baseA=rr()*TAU;
    const halfSp=spread*.5;
    for(let l=0;l<nLobes;l++){
      const isCrownTop=l===0;
      const a=baseA+(l-1)*(TAU/Math.max(1,nLobes-1))+(rr()-.5)*.65;
      const reach=isCrownTop?halfSp*.14:halfSp*(.46+.30*rr());
      const lY=ty+h*(isCrownTop?.76+.06*rr():.54+.20*rr());
      const lx=forkP.x+Math.cos(a)*reach,lz=forkP.z+Math.sin(a)*reach;
      const lRx=halfSp*(isCrownTop?.64+.14*rr():.52+.16*rr());
      const lRy=lRx*sp.flat*(.86+.26*rr());
      // Limb stops strictly INSIDE the lobe (60% of the way to lobe center -> NEVER pokes out!)
      const lCenter=v(lx,lY,lz);
      const limbEnd=forkP.clone().lerp(lCenter,.72);
      const limbMid=forkP.clone().lerp(limbEnd,.5).add(v((rr()-.5)*.45,-.20,(rr()-.5)*.45));
      g.limb([forkP,limbMid,limbEnd],baseR*.52,baseR*.20,4,sp.bark);
      const tone=l%2===0?sp.tint:sp.tint2;
      const nPts=isCrownTop?15:12;
      addLobe(lx,lY,lz,lRx,lRy,nPts,sp.cell,sp.cell2,tone,sp.droop,rr,sp.cardSz*(spread/10.5));
    }
  }

  // Dense low-cost organic garden shrub bush (~36-52 tris each — lush variety of greens!)
  const BUSH_TONES=[
    [.62,.80,.44],[.78,.94,.48],[.46,.66,.36],[.94,1.04,.46],[.54,.72,.42]
  ];
  function addBush(bx,by,bz,h,w,seed,toneIdx=null,cell=null){
    const rr=hk.rng(seed*3571+11);
    const ti=toneIdx!==null?toneIdx:Math.floor(rr()*BUSH_TONES.length);
    const tone=BUSH_TONES[ti%BUSH_TONES.length];
    const c1=cell||(ti%3===0?"box":(ti%3===1?"big":"olive"));
    const c2=ti%2?"big":"box";
    const nPts=Math.round(clamp(7+w*h*2.2,8,16));
    const cy=by+h*.44,Rx=w*.52,Ry=h*.52;
    for(let i=0;i<nPts;i++){
      const t=1-2*(i+.5)/nPts;
      const a=i*2.39996+rr()*.6;
      const q=Math.sqrt(Math.max(0,1-t*t));
      const dir=v(q*Math.cos(a),Math.max(-.25,t),q*Math.sin(a)).normalize();
      const rad=.68+.28*rr();
      const lit=.52+.66*Math.pow(clamp(t*.5+.5,0,1),1.1)+.15*rr();
      const fc=v(rr()-.5,.4+rr()*.5,rr()-.5).add(dir).normalize();
      const up=dir.clone().multiplyScalar(.55).add(v(Math.cos(a+1.2)*.65,.45,Math.sin(a+1.2)*.65)).normalize();
      const sz=clamp((w+h)*.34,.45,1.15)*(.82+.35*rr());
      g.card(v(bx+dir.x*Rx*rad,cy+dir.y*Ry*rad,bz+dir.z*Rx*rad),fc,up,sz,sz,i%2?c1:c2,dir.clone().multiplyScalar(.5).add(v(0,.85,0)).normalize(),tone.map(val=>val*lit),rr);
    }
  }

  // Populate ALL park & overhanging perimeter bank trees (continuous 82%+ forest canopy matching 09.jpg!)
  WOODLAND_TREES.forEach(([tx,tz,th,sp,spec,bankY],i)=>{
    const y=bankY>0?bankY:groundY(tx,tz);
    addParkTree(tx,y-.08,tz,th,sp,spec,1000+i);
    // Scattered shade understory shrubs & ferns beneath interior woodland canopies
    if(!bankY&&i%2===0){
      const a=i*2.399,sx=tx+Math.cos(a)*(sp*.30),sz=tz+Math.sin(a)*(sp*.30);
      if(isClearForTree(sx,sz)){
        const sy=groundY(sx,sz);
        if(i%4===0)addBush(sx,sy-.04,sz,1.05+(i%3)*.25,1.75+(i%3)*.35,4000+i);
        else g.fern(sx,sy-.04,sz,.88,{fronds:6,seed:4500+i});
      }
    }
  });

  // =========================================================================
  // 2. DENSE TALL CYPRESS / DRAGON-JUNIPER HEDGE BEHIND YAMEN RIGHT CANNON (04.jpg, 07.jpg, 10.jpg)
  // =========================================================================
  for(let i=0;i<3;i++){
    const t=i/2,x=mix(29.9,31.4,t),z=mix(21.8,28.2,t),y=groundY(x,z);
    addParkTree(x,y-.10,z,6.2+(i%2)*.6,4.2,5,900+i);
  }
  for(let i=0;i<2;i++){
    const x=mix(32.0,33.0,i),z=mix(21.4,27.0,i),y=groundY(x,z);
    addParkTree(x,y-.10,z,6.6+i*.5,4.4,3,930+i);
  }
  // Low lush shrubs tucked neatly beside FAR-LEFT Yamen rockery (x < 9.5, 100% clear of West Cannon & 18.jpg/39.jpg!)
  for(const [sx,sz] of [[8.2,28.8],[8.8,26.8],[9.2,30.2]]){
    addBush(sx,groundY(sx,sz)-.05,sz,1.40,1.85,960+Math.round(sx+sz),0);
  }
  // Shrubs softening pocket south of Garden of Four Seasons
  for(const [sx,sz,fl] of [[-5.8,30.8,"white"],[-2.8,31.5,"hydrangea"],[-8.2,32.2,"grass"]]){
    const sy=groundY(sx,sz);
    addBush(sx,sy-.05,sz,1.45,1.95,980+Math.round(sx+sz),1);
    g.clump(sx+.7,sy-.02,sz-.5,fl,.75,{count:3,seed:990+Math.round(sx+sz),wide:1.2});
  }

  // =========================================================================
  // 3. SLENDER DENSE BAMBOO GROVES IN GREY-TILE-EDGED LEAF-LITTER EARTH BEDS (42.jpg, 24.jpg, 34.jpg)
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
      // Graceful arching bamboo leaf sprays clinging directly along upper culms
      for(let k=0;k<3;k++){
        const t=.55+.40*(k/2),lp=p1.clone().lerp(p2,t);
        const da=a+(k-1)*1.4;
        g.card(lp,v(Math.cos(da),.35,Math.sin(da)).normalize(),v(Math.cos(da)*.4,.7,Math.sin(da)*.4).normalize(),1.25,1.15,"lance",v(0,.85,0).add(v(Math.cos(da)*.4,0,Math.sin(da)*.4)).normalize(),[.72,.88,.44],rrB);
      }
    }
    g.clump(bx,y0,bz,"grass",.88,{count:4,seed:1300+gi,wide:1.45});
  });

  // =========================================================================
  // 4. SCULPTED MULTI-TIER LINGNAN BONSAI POTS (06.jpg/30.jpg/41.jpg/48.jpg)
  // =========================================================================
  function addSculptedBonsai(px,py,pz,scale=1.0,seed=1,twoTier=true){
    col(planting,m.timberDark,px,py+.24*scale,pz,.32*scale,.48*scale);
    col(planting,m.soil,px,py+.46*scale,pz,.29*scale,.05*scale);
    const p0=v(px,py+.44*scale,pz);
    const p1=v(px+.14*scale,py+.88*scale,pz-.08*scale);
    const p2=v(px-.10*scale,py+1.36*scale,pz+.06*scale);
    beam(planting,m.bark,p0,p1,.07*scale,.07*scale);
    beam(planting,m.bark,p1,p2,.05*scale,.05*scale);
    addBush(px+.18*scale,py+.78*scale,pz-.06*scale,.48*scale,.86*scale,seed*10+1,0,"box");
    if(twoTier)addBush(px-.14*scale,py+1.16*scale,pz+.08*scale,.46*scale,.78*scale,seed*10+2,2,"box");
  }
  addSculptedBonsai(16.8,Y_YAMEN_1,21.48,1.05,11,true);
  addSculptedBonsai(23.3,Y_YAMEN_1,21.48,1.05,12,true);
  addSculptedBonsai(13.2,Y_PLAZA,65.2,1.25,13,true);
  addSculptedBonsai(24.0,Y_PLAZA,64.2,1.25,14,true);
  addSculptedBonsai(15.6,Y_PLAZA,50.9,1.15,15,false);
  addSculptedBonsai(23.6,Y_PLAZA,50.9,1.15,16,false);
  addSculptedBonsai(-11.8,Y_PLAZA,27.5,1.10,17,false);

  // =========================================================================
  // 5. LAYERED SCENIC SHRUBS, MOUNTAIN VIEW ROCKERY FLORA, PIT RIM & PATH GROUNDCOVER
  // =========================================================================

  // A. Guibi Rock lush subtropical base mound (-9.2, 51.4, 32.jpg)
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
    if(kind==="fern")g.fern(sx,y-.04,sz,szm,{fronds:10,seed:1500+Math.round(sx*10+sz)});
    else if(kind==="shrub")addBush(sx,y-.04,sz,szm,szm*1.3,1520+Math.round(sx*10+sz));
    else g.clump(sx,y-.02,sz,"grass",szm,{count:4,seed:1540+Math.round(sx*10+sz),wide:1.3});
  }

  // B. Kuixing Moon Gate east face (29.jpg!) & west face benches (47.jpg!)
  addBush(2.34,Y_PLAZA+.45,43.75,.52,.65,1602,0,"box");
  addBush(2.34,Y_PLAZA+.45,46.65,.52,.65,1603,0,"box");
  addBush(-1.4,Y_PLAZA-.04,41.6,2.2,2.1,1604,2);
  addBush(-1.8,Y_PLAZA-.04,48.6,1.9,1.9,1605,0);
  g.fern(-2.6,Y_PLAZA-.04,48.9,1.05,{fronds:9,seed:1606});

  // C. South Gate Spirit Wall LOW crimson & golden floral bed (strictly <0.45 m so "記" is 100% clear!)
  for(let i=0;i<8;i++){
    const u=-2.8+i*.8,fx=19.6+u,fz=52.68;
    g.clump(fx,Y_PLAZA+.26,fz,i%2?"orange":"white",.42,{count:4,seed:1650+i,wide:1.25});
  }
  for(const ox of [-1.25,-.45,.45,1.25]){
    g.clump(19.74+ox,Y_PLAZA+.42,46.68,"orange",.56,{count:4,seed:1680+Math.round(ox*10),wide:1.3});
    g.fern(19.74+ox,Y_PLAZA+.40,46.72,.52,{fronds:8,seed:1690+Math.round(ox*10)});
  }

  // D. MOUNTAIN VIEW PAVILION MASSIVE TAIHU ROCKERY SHRUBS, PALMS, FERNS & BLOSSOMS (08.jpg!)
  //    Rich soil bed under the rockery hillock + 34 densely layered shrubs/ferns/palm-fronds/white blooms nestled between boulders!
  {
    const mBed=mesh(ground,m.soil,new T.CylinderGeometry(8.8,10.2,.24,18),false);
    mBed.position.set(53.8,Y_MTV-1.95,-2.8);
  }
  const mtvFlora=[
    // Left flank feathery yellow-green Lady Palms & dark foliage shrubs (08.jpg left!)
    [45.6,-1.6,"grass",1.45,0],[46.6,-.6,"fern",1.30,.35],[47.5,.4,"bush",1.45,.20],[48.2,-1.5,"grass",1.40,.55],
    [46.2,.9,"bush",1.55,0],[44.8,.2,"bush",1.65,0],[45.4,-3.8,"bush",1.40,0],[46.8,2.2,"bush",1.35,0],
    // Center rockery crevices: lush white blooms, ferns & strappy foliage rising directly between & OVER Taihu stones (08.jpg center!)
    [49.5,-.2,"white",1.15,.95],[51.2,.2,"white",1.22,1.05],[52.8,.4,"fern",1.25,.85],[54.5,.1,"white",1.18,.95],
    [50.4,1.3,"fern",1.18,.45],[52.6,1.7,"bush",1.25,.35],[54.8,1.5,"hydrangea",1.02,.55],[56.4,.3,"fern",1.20,.85],
    [51.5,3.2,"bush",1.30,0],[54.0,3.1,"grass",1.10,0],[56.5,2.5,"bush",1.40,0],[49.2,2.9,"fern",1.05,0],
    // High crevice blooms & feathery Lady Palm tufts right at balustrade level (08.jpg!)
    [49.0,-1.0,"grass",1.35,1.10],[50.4,-.8,"white",1.05,1.25],[53.8,-.6,"grass",1.15,1.15],[56.2,-.9,"hydrangea",.95,1.15],
    // Right flank lush clipped shrubs & overhanging foliage framing the east boulders (08.jpg right!)
    [58.4,-.2,"bush",1.50,.30],[59.8,-1.4,"fern",1.25,.40],[61.0,-2.6,"bush",1.65,0],[60.6,1.2,"bush",1.55,0],
    [62.2,-.8,"bush",1.75,0],[62.5,-4.8,"bush",1.60,0],[58.8,2.4,"bush",1.45,0],[61.8,-6.8,"bush",1.50,0],
  ];
  mtvFlora.forEach(([rx,rz,kind,szm,yLift],idx)=>{
    const ry=Math.max(groundY(rx,rz),Y_MTV-2.15)+yLift;
    if(kind==="fern")g.fern(rx,ry-.04,rz,szm,{fronds:9,seed:1750+idx});
    else if(kind==="bush")addBush(rx,ry-.06,rz,szm*.92,szm*1.32,1770+idx,idx%5);
    else g.clump(rx,ry+.02,rz,kind,szm,{count:5,seed:1790+idx,wide:1.35});
  });

  // E. SOUTH GATE REMNANTS OUTER RIM MANICURED SHRUBS & LAYERED GARDEN BEDS (44.jpg background!)
  const pitRimBeds=[
    [36.5,46.2,1.35,2.2],[39.5,44.8,1.55,2.4],[43.5,44.4,1.65,2.5],[47.8,44.6,1.45,2.2],[51.5,45.2,1.60,2.4],
    [54.2,48.5,1.50,2.3],[54.5,52.8,1.40,2.2],[54.8,56.8,1.55,2.4],[53.8,61.0,1.45,2.2],
    [35.8,50.5,1.25,2.0],[35.6,55.5,1.30,2.1],[36.2,60.2,1.35,2.1],
  ];
  pitRimBeds.forEach(([px,pz,ph,pw],i)=>{
    const py=groundY(px,pz);
    addBush(px,py-.05,pz,ph,pw,1920+i,i%4);
    if(i%2===0)g.fern(px+(i%3-.8)*.7,py-.02,pz+.5,.82,{fronds:7,seed:1950+i});
  });

  // F. Southern & Upper Pond natural shoreline ferns, reeds & overhanging shrubs (34.jpg, 35.jpg)
  const pondFoliage=[
    [-87.2,29.6],[-79.2,29.8],[-72.5,29.2],[-64.5,28.6],[-56.8,36.8],[-50.8,44.5],
    [-51.8,55.5],[-58.5,61.8],[-72.0,62.4],[-89.5,54.0],[-93.2,44.5],[-91.8,35.5],
    [-90.2,17.2],[-74.5,14.2],[-60.5,9.5],[-64.0,-10.8],[-82.0,-18.5],[-97.5,-10.5],
  ];
  pondFoliage.forEach(([px,pz],i)=>{
    const py=Math.max(groundY(px,pz),pz>26?Y_POND_S+.15:Y_POND_U+.15);
    g.fern(px,py-.04,pz,.95+.22*(i%3),{fronds:7,seed:1800+i});
    g.clump(px+.5,py-.02,pz-.4,"grass",.85,{count:3,seed:1840+i,wide:1.4});
    if(i%2===0)addBush(px-.4,py-.05,pz+.5,1.55,2.15,1880+i,i%5);
  });

  // G. Chess Garden clipped green perimeter hedges (45.jpg!) & South Gate interior hedges (27.jpg!)
  const hedgeLines=[
    [[34.8,-57.2],[50.2,-57.2],6],
    [[34.8,-43.4],[49.2,-43.4],5],
    [[33.6,-55.5],[33.6,-45.0],3],
    [[11.8,63.2],[5.5,64.2],3],
    [[24.8,62.8],[32.5,62.2],3],
  ];
  let hIdx=0;
  for(const [a,b,n] of hedgeLines){
    for(let i=0;i<n;i++){
      const t=n>1?i/(n-1):.5,x=mix(a[0],b[0],t),z=mix(a[1],b[1],t);
      addBush(x,groundY(x,z)-.05,z,1.25+(hIdx%2)*.14,2.55,2000+hIdx,0,"box");
      hIdx++;
    }
  }

  // H. Garden of Four Seasons flowering beds, Zodiac border & Path-side groundcover drifts
  for(const [fx,fz,fl] of [
    [-7.8,22.0,"hydrangea"],[-3.2,22.0,"white"],[2.2,22.0,"blue"],
    [-7.8,12.5,"white"],[6.2,12.5,"hydrangea"],[-7.8,4.0,"orange"],[6.2,4.0,"blue"],
  ]){
    g.clump(fx,Y_PLAZA+.02,fz,fl,.78,{count:4,seed:2100+Math.round(fx+fz),wide:1.3});
  }
  for(let i=0;i<14;i++){
    const a=i*TAU/14+.22,rx=63.8+Math.cos(a)*10.9,rz=-25.3+Math.sin(a)*9.5;
    if(i%2===0)addBush(rx,Y_ZODIAC-.05,rz,1.28,2.10,2200+i,i%5);
    else g.clump(rx,Y_ZODIAC-.02,rz,i%4===1?"hydrangea":"white",.82,{count:4,seed:2250+i,wide:1.45});
  }
  // Path-side lush shrub & flowering groundcover drifts along ALL Eight Floral Walks (lifts bare lawns!)
  GARDEN_PATHS.forEach((pts,pi)=>{
    for(let i=0;i<pts.length-1;i++){
      const [ax,az]=pts[i],[bx,bz]=pts[i+1],len=Math.hypot(bx-ax,bz-az);
      const nx=-(bz-az)/(len||1),nz=(bx-ax)/(len||1);
      const cnt=Math.max(1,Math.floor(len/7.5));
      for(let s=0;s<cnt;s++){
        const t=(s+.5)/cnt,side=(s+pi)%2?1:-1,off=(pi===2?3.4:2.5)+pr()*.9;
        const sx=mix(ax,bx,t)+nx*side*off,sz=mix(az,bz,t)+nz*side*off;
        if(!pointIn(sx,sz,PARK_POLY)||pointIn(sx,sz,SOUTH_POND)||pointIn(sx,sz,UPPER_POND))continue;
        if(sx>5&&sx<53&&sz>25&&sz<63)continue;
        const sy=groundY(sx,sz);
        addBush(sx,sy-.05,sz,.85+pr()*.65,1.55+pr()*1.1,2400+pi*100+i*15+s);
        if(s%2===0){
          const fl=["white","orange","hydrangea","grass"][(pi+s)%4];
          g.clump(sx-nx*side*.7,sy-.02,sz-nz*side*.7,fl,.72,{count:3,seed:2700+pi*100+i*15+s,wide:1.25});
        }
      }
    }
  });

  // I. FEATHERED OUTER EMBANKMENT SHRUBS & GROUNDCOVER (cascading down the sloped bank & fading out into basemap!)
  BANK_OUT.forEach((b,bi)=>{
    if(bi%2===0){
      addBush(b.mx,b.my-.06,b.mz,1.10+(bi%3)*.28,2.15+(bi%3)*.42,3000+bi,bi%5);
    }
    if(bi%3===1&&b.fy>.14){
      g.clump(b.fx,b.fy-.04,b.fz,bi%2===0?"grass":"fern",.72,{count:3,seed:3400+bi,wide:1.35});
    }
  });

  // Commit ALL garden trees, bamboo, shrubs, ferns & flowers into just 2 batched draw calls (leaves + wood)!
  g.plant("kwc_garden");

  // =========================================================================
  // 6. FULLY ALPHA-FEATHERED GATE ENTRANCE APRONS & PERIMETER FOOTPATHS (ZERO hard cut edges!)
  // =========================================================================
  {
    // Feathered terracotta South Gate landing (fades cleanly to alpha=0 on BOTH south front AND east/west side edges!)
    const rampMat=r.bricks({from:[.20,.145,.125],to:[.155,.118,.102],size:[.34,.34]});
    rampMat.transparent=true;rampMat.vertexColors=true;rampMat.depthWrite=false;
    const rPos=[],rUv=[],rCol=[],rIdx=[];
    const rRows=[
      [63.8,2.04,11.6,1.0],[66.0,1.48,12.4,.95],[68.6,.70,13.6,.58],[71.6,.03,15.2,0.0],
    ];
    const xCols=[-1.0,-.72,.72,1.0];
    const xAl=[0.0,1.0,1.0,0.0];
    rRows.forEach(([rz,ry,rw,al],ri)=>{
      xCols.forEach((xc,ci)=>{
        const rx=18.2+xc*rw*.5;
        const vy=Math.abs(xc)>.9?Math.max(.02,ry-.10):ry;
        rPos.push(rx,vy,rz);rUv.push(rx,rz);rCol.push(1,1,1,al*xAl[ci]);
      });
      if(ri>0){
        for(let ci=0;ci<xCols.length-1;ci++){
          const a=(ri-1)*4+ci,b=ri*4+ci;
          rIdx.push(a,b,a+1,b,b+1,a+1);
        }
      }
    });
    const rg=new T.BufferGeometry();
    rg.setIndex(rIdx);
    rg.setAttribute("position",new T.Float32BufferAttribute(rPos,3));
    rg.setAttribute("uv",new T.Float32BufferAttribute(rUv,2));
    rg.setAttribute("color",new T.Float32BufferAttribute(rCol,4));
    rg.computeVertexNormals();
    mesh(ground,rampMat,rg,false);

    // East Gate (28.jpg!) & North Gate stone crazy-paving entrance aprons feathered on ALL outer & lateral edges!
    const addGateApron=(cx,cz,yaw,yIn,yOut,w,len)=>{
      const c=Math.cos(yaw),s=Math.sin(yaw);
      const toW=(lx,ly,lz)=>[cx+lx*c+lz*s,ly,cz-lx*s+lz*c];
      const ap=[],au=[],ac=[],ai=[];
      const rows=[[0,yIn,w,1.0],[len*.52,mix(yIn,yOut,.58),w+1.2,.85],[len,yOut,w+2.4,0.0]];
      const cols=[-1,-.74,.74,1],cal=[0,1,1,0];
      rows.forEach(([lz,ly,rw,al],ri)=>{
        cols.forEach((xc,ci)=>{
          const [wx,wy,wz]=toW(xc*rw*.5,ly,lz);
          ap.push(wx,wy,wz);au.push(wx*.25,wz*.25);ac.push(.65,.68,.69,al*cal[ci]);
        });
        if(ri>0){
          for(let ci=0;ci<3;ci++){
            const a=(ri-1)*4+ci,b=ri*4+ci;
            ai.push(a,b,a+1,b,b+1,a+1);
          }
        }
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
    addGateApron(116.3,-2.4,PI*.5-.28,groundY(116.3,-2.4)+.02,.04,11.6,4.8);
    addGateApron(-16.2,-57.3,PI+.28,groundY(-16.2,-57.3)+.02,.04,8.0,4.6);

    // Softly alpha-feathered Tung Tsing Rd & Tung Tau Tsuen Rd roadside footpaths (flush at Y=0.04, ZERO cut edges!)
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
