// 元創方 PMQ · Former Police Married Quarters on Hollywood Road (35 Aberdeen St, Central, 1951 / 2014)
// Coordinates: [114.1518636, 22.2834103], heading: -46.85 deg:
//   +Z faces 133.15 deg SE -> 鴨巴甸街 Aberdeen Street (main entrance, sloping smoothly from -X to +X)
//   -Z faces 313.15 deg NW -> 城皇街 Shing Wong Street (granite flights & stone-wall banyans)
//   +X faces  43.15 deg NE -> 荷李活道 Hollywood Road (datum Y = 0.0, ~39.5 mPD)
//   -X faces 223.15 deg SW -> 士丹頓街 Staunton Street (1st Plateau Y = 5.85, ~45.3 mPD)
// Shared site geometry & distant "map" tier live here; rich close tiers live in close/*.js.
window.buildPmq=detail=>{
  const kit=window.makeLandmarkParts("pmq",detail);
  const {T,hk,root,far,pi,mat,glass,emit,box,beam,face,slab,body,base,roof,ground,done}=kit;
  const atlas=detail==="mapExterior";

  // Site elevations (metres above Hollywood Road ~39.5 mPD datum — calibrated to 22 Grand Stairs = 3.30 m & 8 Staunton steps = 1.15 m!)
  const S={
    Y_HOLLYWOOD:0.00,
    Y_GARDEN:1.40,     // 4th Plateau: Hollywood Garden & JPC Clubhouse (40.9 mPD)
    Y_P3:2.90,         // 3rd Plateau: NW Shing Wong terrace (42.4 mPD)
    Y_COURT:4.70,      // 2nd Plateau: Main Courtyard & twin blocks G/F (44.2 mPD, +3.30 m above Garden)
    Y_STAUNTON:5.85,   // 1st Plateau: Staunton Street upper level (45.35 mPD, +1.15 m above Courtyard)
    Y_QUBE_BOT:10.50,  // Y_COURT + 5.80 m clear undercroft height
    Y_QUBE_FL:12.00,   // Y_QUBE_BOT + 1.50 m white structural girder
    Y_QUBE_TOP:18.10,  // Y_QUBE_FL + 6.10 m double-height exhibition hall (H = 6.08 m spider fin)
    Y_CANOPY:25.25,    // Arched skylight canopy springings above 5/F slab
    CANOPY_CAMBER:1.18,// Gentler parabolic arch matching rebuilt Blender courtyard_truss.py & 20.jpg/43.jpg!
    qXMid:(-18.04+0.58)/2,
    qSpan:18.62,
    qZ0:-31.55,
    qZ1:-3.83,
    canopyZs:[-2.8,3.0,8.8,14.6,20.4,26.2],
    neWallPts:[[27.1,-38.8],[32.4,-30.1],[34.6,-18.9],[39.8,-7.4],[43.0,10.4],[43.6,36.2]],
  };
  // Continuous smooth elevation along Aberdeen Street (+Z) from Staunton St (-X) to Hollywood Rd (+X)
  S.aberdeenY=x=>{
    if(x<=-39.0) return S.Y_STAUNTON;
    if(x<=-16.0) return S.Y_STAUNTON+(S.Y_COURT-S.Y_STAUNTON)*((x+39.0)/23.0);
    if(x<=6.0)   return S.Y_COURT-0.55*((x+16.0)/22.0);
    if(x<=36.0)  return 4.15+(S.Y_GARDEN+0.15-4.15)*((x-6.0)/30.0);
    if(x<=43.6)  return (S.Y_GARDEN+0.15)*(1-(x-36.0)/7.6);
    return 0.0;
  };
  // Authentic two-grade profile along Shing Wong Street (-Z) descending from Staunton St (-X) to Hollywood Rd (+X):
  // stays low (0..1.10 m) past the Qube & 3.8 m tall stone-wall banyan cliff (35.jpg & 51.jpg!), then climbs steeply to Staunton corner!
  S.shingWongY=x=>{
    if(x<=-39.5) return S.Y_STAUNTON;
    if(x>=27.5)  return 0.0;
    if(x>=-20.0) return 1.10*(27.5-x)/47.5;
    return 1.10+(S.Y_STAUNTON-1.10)*((-20.0-x)/19.5);
  };
  // East-side boundary X of Hollywood Road retaining wall as a function of Z
  S.hollywoodWallX=z=>{
    const pts=S.neWallPts;
    if(z<=pts[0][1]) return pts[0][0];
    if(z>=pts[pts.length-1][1]) return pts[pts.length-1][0];
    for(let i=0;i<pts.length-1;i++){
      const [x0,z0]=pts[i],[x1,z1]=pts[i+1];
      if(z>=z0&&z<=z1) return x0+(x1-x0)*((z-z0)/(z1-z0));
    }
    return 43.6;
  };

  // Helper: textured/smooth quad into custom BufferGeometry batches (used by close modules)
  const quads=new Map();
  function quad(g,m,a,b,c,d,uvs){
    const key=g.uuid+"|"+m.uuid+"|"+(uvs?1:0);
    if(!quads.has(key)) quads.set(key,{g,m,pos:[],uv:uvs?[]:null,idx:[]});
    const q=quads.get(key),n=q.pos.length/3;
    q.pos.push(...a,...b,...c,...d);
    if(uvs) for(const u of uvs) q.uv.push(u[0],u[1]);
    q.idx.push(n,n+1,n+2,n,n+2,n+3);
  }
  function flushQuads(){
    for(const {g,m,pos,uv,idx} of quads.values()){
      const geo=new T.BufferGeometry();
      geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
      if(uv) geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      const mesh=new T.Mesh(geo,m);
      if(m.userData?.renderOrder!==undefined) mesh.renderOrder=m.userData.renderOrder;
      if(m.userData?.ground) mesh.userData.ground=true;
      g.add(mesh);
    }
    quads.clear();
  }

  let setNightFn=null;
  if(far){
    buildDistant();
  }else{
    const L={kit,S,T,hk,pi,atlas,quad,flushQuads,setNightFns:[]};
    const matApi=window.pmqMaterials(L);
    window.pmqBlocks(L);
    window.pmqCourtyard(L);
    window.pmqStreets(L);
    window.pmqPlanting(L);
    flushQuads();
    matApi.finishWeather(root);
    setNightFn=on=>{
      matApi.setNight(on);
      for(const fn of L.setNightFns) fn(on);
    };
  }

  // =========================================================================
  // DISTANT "MAP" TIER (lean, accurate silhouette & crisp white heritage palette on dark map;
  // zero giant stone slab plinth, official HK_PROPS.tree distant banyans)
  // =========================================================================
  function buildDistant(){
    const P=window.HK_PROPS;
    const plaster=mat(0xd8d6d0,.86,.02);       // Crisp weathered heritage white (matches close tier!)
    const plasterShade=mat(0xb8b5ac,.90,.02);  // Natural shaded off-white recessed corridors & balconies
    const teal=mat(0x21322e,.54,.14);          // Near-black deep slate charcoal-green frames & trim (11.jpg!)
    const concrete=mat(0x747169,.92,.02);      // Board-formed concrete piers
    const concreteDark=mat(0x646058,.86,.06);  // Weathered steel service doors & dark recesses
    const granite=mat(0x888277,.90,.02);       // Dressed 1889 granite coping & steps
    const rubble=mat(0x5b574f,.94,.02);        // 1889 Central School grey-brown granite rubble walls
    const roofConc=mat(0x727068,.93,.02);      // Weathered dark-grey flat concrete roofs
    const paving=mat(0x86847d,.92,.01);        // Courtyard paving
    const gardenPave=mat(0x9a8f85,.92,.01);    // Hollywood Garden warm powdery granite pavers
    const terracotta=mat(0x9b7a74,.88,.02);    // Weathered dusty-rose lower Aberdeen portal
    const slatePav=mat(0x2e3942,.46,.28);      // Hollywood Block 6/F dark slate penthouse
    const steel=mat(0x767e83,.42,.45);         // Brushed steel canopy trusses & frames
    const timber=mat(0x745c47,.84,.02);        // 4/F Plateau weathered timber deck
    const lawn=mat(0x5f6845,.96,.01);          // Hollywood Garden muted lawn
    const foliage=mat(0x3a582e,.92,.01);       // 4/F Plateau bamboo & fern planters
    const mapRoad=mat(0x1b2730,.96,.01);       // Basemap-toned dark perimeter road
    const mapWalk=mat(0x2a353c,.95,.01);       // Muted dark-slate street sidewalk on map
    const mapApron=mat(0x121f27,.98,.01);      // Dark basemap-blended low transition skirt
    const qubeGlass=glass("qube",0x24343c,.44,24,1.65);
    qubeGlass.transparent=true;qubeGlass.opacity=.72;qubeGlass.side=T.DoubleSide;
    const canopyGlass=glass("canopy",0x90a8ae,.34,28,1.8);
    canopyGlass.transparent=true;canopyGlass.opacity=.46;canopyGlass.side=T.DoubleSide;canopyGlass.depthWrite=false;
    const studioGlass=glass("studio",0x243438,.36,18,1.4);

    const {Y_GARDEN,Y_P3,Y_COURT,Y_STAUNTON,Y_QUBE_BOT,Y_QUBE_FL,Y_QUBE_TOP,Y_CANOPY,CANOPY_CAMBER,qXMid,qSpan,qZ0,qZ1,canopyZs,aberdeenY,shingWongY,neWallPts}=S;

    // 1. Stepped site decks
    const p4Poly=[[20.2,-39.2],[27.1,-38.8],[32.4,-30.1],[34.6,-18.9],[39.8,-7.4],[43.0,10.4],[43.6,36.2],[20.2,36.2]];
    slab(base,rubble,p4Poly,0.0,Y_GARDEN);
    slab(base,gardenPave,p4Poly,Y_GARDEN-.04,.06);
    slab(base,lawn,[[23.8,-12.5],[33.5,-12.0],[35.2,-2.5],[32.5,2.2],[23.8,2.0]],Y_GARDEN+.02,.08);
    for(let i=0;i<neWallPts.length-1;i++){
      const e=kit.edge(neWallPts[i],neWallPts[i+1]);
      e.panel(base,granite,0,Y_GARDEN+.05,-.06,e.w+.12,.16,.48);
      e.panel(base,plaster,0,Y_GARDEN+.78,-.10,e.w,.96,.34);
      e.panel(base,teal,0,Y_GARDEN+1.30,-.10,e.w+.04,.10,.40);
    }
    slab(base,paving,[[-38.8,-39.6],[20.0,-39.2],[20.0,-31.2],[-38.8,-31.2]],Y_P3-.25,.28);
    slab(base,paving,[[-38.8,-31.2],[20.0,-31.2],[20.0,36.4],[-38.8,36.4]],Y_COURT-.30,.32);
    box(base,rubble,20.10,Y_GARDEN+(Y_COURT-Y_GARDEN)/2,-1.5,0.72,Y_COURT-Y_GARDEN,74.5);
    box(base,granite,20.16,Y_COURT+.08,-1.5,0.84,.16,74.8);
    box(base,rubble,-9.4,(Y_P3+Y_COURT)/2,-31.2,58.8,Y_COURT-Y_P3,.50);
    box(base,plaster,-39.25,Y_STAUNTON+.52,-12.0,.34,1.04,52.0);
    box(body,plaster,-36.42,Y_STAUNTON+3.18,26.2,5.55,6.35,20.4); // Raised substation annex matching 12.jpg!
    box(body,steel,-37.4,Y_STAUNTON+2.45,-9.5,3.8,.14,48.5);
    for(let i=0;i<14;i++){
      const x0=-39.0+82.6*i/14,x1=-39.0+82.6*(i+1)/14,xm=(x0+x1)/2,ym=aberdeenY(xm);
      const yTop=xm<-18.0?Y_COURT+1.5:xm<0.6?Y_COURT:xm<20.2?Y_COURT+1.3:Y_GARDEN+1.5;
      if(yTop>ym+.15){
        const h=Math.max(.3,yTop-ym);
        const mWall=(xm>=-18.0&&xm<=0.6)?rubble:plaster;
        box(base,mWall,xm,ym+h/2,36.5,x1-x0+.06,h,.42);
        if(mWall===plaster) box(base,teal,xm,ym+h+.05,36.5,x1-x0+.08,.10,.46);
      }
    }
    for(let i=0;i<12;i++){
      const x0=-39.0+66.0*i/12,x1=-39.0+66.0*(i+1)/12,xm=(x0+x1)/2,ym=shingWongY(xm);
      const yTop=xm<-33.6?Y_STAUNTON+.4:xm<20.2?Y_COURT:Y_GARDEN+1.1;
      if(yTop>ym+.15) box(base,rubble,xm,(ym+yTop)/2,-39.6,x1-x0+.06,yTop-ym,.55);
    }

    // 2. Twin 1951 7-Storey Blocks (Staunton & Hollywood)
    function distantBlock(xIn,xOut,upperFloors,hasDarkTop,isStaunton){
      const xMin=Math.min(xIn,xOut),xMax=Math.max(xIn,xOut),xMid=(xMin+xMax)/2,depth=xMax-xMin;
      const sOut=xOut>xIn?1:-1,sIn=-sOut,GF_H=3.80,FL_H=3.20,z0=-31.0,z1=27.2,mainLen=z1-z0;
      const N_BAYS=7,pitch=mainLen/N_BAYS,yGTop=Y_COURT+GF_H;
      const stdUpper=hasDarkTop?upperFloors-1:upperFloors;
      const yWhiteTop=yGTop+stdUpper*FL_H,yRoofTop=hasDarkTop?yWhiteTop+3.50:yWhiteTop;
      const coreIn=xIn+sOut*2.35,coreOut=xOut+sIn*1.55;
      box(body,plasterShade,(coreIn+coreOut)/2,(Y_COURT+yWhiteTop)/2,(z0+z1)/2,Math.abs(coreOut-coreIn),yWhiteTop-Y_COURT,mainLen-.12);
      box(body,studioGlass,xIn+sOut*1.35,Y_COURT+1.90,(z0+z1)/2,.08,3.10,mainLen-.6);
      box(body,plaster,xIn+sOut*.28,yGTop-.26,(z0+z1)/2,.58,.52,mainLen+.10);
      box(body,teal,xIn+sOut*.02,yGTop-.52,(z0+z1)/2,.14,.10,mainLen+.14);
      for(let f=0;f<stdUpper;f++){
        const yFl=yGTop+f*FL_H;
        box(body,plasterShade,xMid,yFl+.12,(z0+z1)/2,depth-.10,.24,mainLen);
        box(body,plaster,xIn+sOut*.14,yFl+.46,(z0+z1)/2,.28,.92,mainLen+.06);
        box(body,teal,xIn-sOut*.02,yFl+.93,(z0+z1)/2,.16,.11,mainLen+.10);
        box(body,teal,xIn-sOut*.02,yFl-.02,(z0+z1)/2,.14,.10,mainLen+.10);
        box(body,plaster,xOut+sIn*.14,yFl+.46,(z0+z1)/2,.28,.92,mainLen+.06);
        box(body,teal,xOut+sOut*.02,yFl+.93,(z0+z1)/2,.14,.10,mainLen+.10);
        for(let b=0;b<N_BAYS;b++){
          const bz0=z0+b*pitch,winZ=bz0+1.95;
          box(body,plaster,xIn+sOut*.18,yFl+1.95,winZ,.34,2.08,.24);
          for(const sw of [-1,1]){
            const wz=winZ+sw*.86;
            box(body,teal,xIn+sOut*.10,yFl+1.96,wz,.12,1.98,1.44);
            box(body,studioGlass,xIn+sOut*.06,yFl+1.96,wz,.05,1.72,1.22);
          }
          box(body,plaster,xOut+sIn*.78,yFl+1.96,bz0+.86,1.56,2.14,1.72);
          box(body,plaster,xOut+sIn*.78,yFl+1.96,bz0+1.72+(pitch-1.72)/2,1.56,2.14,.22);
        }
      }
      if(hasDarkTop){
        box(body,slatePav,xMid,yWhiteTop+1.75,(z0+z1)/2,depth-.30,3.50,mainLen+.10);
        box(body,qubeGlass,xOut-sOut*.08,yWhiteTop+1.70,(z0+z1)/2,.08,2.20,mainLen-.8);
        box(body,slatePav,(3.30+13.87)/2,yWhiteTop+1.75,(27.20+35.03)/2,10.58,3.50,7.84);
      }
      for(const ew of [{zStart:27.20,zEnd:35.08,zStep:31.40,outInset:2.31,dirZ:1},{zStart:-30.99,zEnd:-38.15,zStep:-33.80,outInset:1.69,dirZ:-1}]){
        const ewZMid=(ew.zStart+ew.zEnd)/2,ewZLen=Math.abs(ew.zEnd-ew.zStart);
        const ewXOut=xOut+sIn*ew.outInset,ewXIn=xIn+sOut*2.72,ewXMid=(ewXOut+ewXIn)/2,ewXW=Math.abs(ewXOut-ewXIn);
        box(body,plaster,ewXMid,(Y_COURT+yWhiteTop)/2,ewZMid,ewXW,yWhiteTop-Y_COURT,ewZLen);
        box(roof,roofConc,ewXMid,yWhiteTop+.06,ewZMid,ewXW-.32,.14,ewZLen-.32);
        const pZMid=(ew.zStart+ew.zStep)/2,pZLen=Math.abs(ew.zStep-ew.zStart),pXMid=(xIn+ewXIn)/2,pXW=Math.abs(ewXIn-xIn);
        const pTop=yWhiteTop+(isStaunton?1.2:0.4);
        box(body,plaster,pXMid,(Y_COURT+pTop)/2,pZMid,pXW,pTop-Y_COURT,pZLen);
        for(let f=0;f<stdUpper;f++){
          const wy=yGTop+f*FL_H+1.75;
          box(body,teal,pXMid,wy,ew.zStep+ew.dirZ*.05,.82,.82,.12);
          if(isStaunton||ew.dirZ<0){
            box(body,plaster,ewXMid,wy+.88,ew.zEnd+ew.dirZ*.28,ewXW-.90,.14,.58);
            for(const uOff of [-3.1,0,3.1]) box(body,teal,ewXMid+uOff,wy,ew.zEnd+ew.dirZ*.04,1.60,1.34,.10);
          }else{
            // Block B Aberdeen St end wall: single centered column of small square windows, clean white plaster (24.jpg!)
            box(body,teal,ewXMid,wy,ew.zEnd+.04,1.26,1.26,.10);
          }
          if(!(isStaunton&&ew.dirZ>0&&f<2)){
            box(body,teal,ewXOut+sOut*.04,wy,ew.zStart+ew.dirZ*2.55,.10,1.64,3.20);
            box(body,teal,ewXOut+sOut*.04,wy,ew.zStart+ew.dirZ*5.95,.10,1.30,1.30);
          }
        }
      }
      box(roof,roofConc,xMid,yRoofTop+.08,(z0+z1)/2,depth-.20,.18,mainLen-.10);
      box(roof,plaster,xIn+sOut*.18,yRoofTop+.44,(z0+z1)/2,.36,.88,mainLen+.08);
      box(roof,plaster,xOut+sIn*.18,yRoofTop+.44,(z0+z1)/2,.36,.88,mainLen+.08);
      box(roof,teal,xIn+sOut*.18,yRoofTop+.93,(z0+z1)/2,.42,.10,mainLen+.14);
      box(roof,teal,xOut+sIn*.18,yRoofTop+.93,(z0+z1)/2,.42,.10,mainLen+.14);
      box(roof,plaster,xMid+(isStaunton?1.5:-1.0),yRoofTop+1.2,-32.5,8.0,2.4,5.0);
      box(roof,hasDarkTop?slatePav:plaster,xMid+(isStaunton?1.5:-1.0),yRoofTop+1.2,30.0,8.2,2.4,5.2);
    }
    distantBlock(-18.04,-33.65,6,false,true);
    distantBlock(0.58,16.19,6,true,false);

    // 3. The Qube, 4/F Plateau & Arched Skylight Canopy
    const qZMid=(qZ0+qZ1)/2,qLen=qZ1-qZ0;
    for(const cx of [-16.95,-0.55]) for(const cz of [-29.6,-21.0,-12.4,-4.85]) box(body,concrete,cx,(Y_COURT+Y_QUBE_BOT)/2,cz,1.25,Y_QUBE_BOT-Y_COURT,1.15);
    box(body,plaster,qXMid,(Y_QUBE_BOT+Y_QUBE_FL)/2,qZMid,qSpan+.20,Y_QUBE_FL-Y_QUBE_BOT,qLen+.08);
    box(body,concreteDark,qXMid,(Y_QUBE_FL+Y_QUBE_TOP)/2,qZMid,qSpan-1.4,Y_QUBE_TOP-Y_QUBE_FL-.4,qLen-1.4);
    for(const gz of [qZ1,qZ0]) box(body,qubeGlass,qXMid,(Y_QUBE_FL+Y_QUBE_TOP)/2,gz,qSpan-.18,Y_QUBE_TOP-Y_QUBE_FL,.09);
    box(roof,timber,qXMid,Y_QUBE_TOP+.05,qZMid,qSpan-.50,.14,qLen-.50);
    for(const [px,pz,pw,pd] of [[-14.2,-8.0,4.8,6.2],[-3.2,-9.0,4.6,7.0],[-13.5,-22.5,5.2,9.0],[-4.0,-23.5,5.0,8.2]]){
      box(roof,timber,px,Y_QUBE_TOP+.36,pz,pw,.68,pd);
      box(roof,foliage,px,Y_QUBE_TOP+.95,pz,pw-.2,.85,pd-.2);
    }
    for(let i=0;i<6;i++){
      const t0=-1+2*i/6,t1=-1+2*(i+1)/6;
      const x0=qXMid+t0*(qSpan/2),x1=qXMid+t1*(qSpan/2);
      const y0=Y_CANOPY+CANOPY_CAMBER*(1-t0*t0)+.14,y1=Y_CANOPY+CANOPY_CAMBER*(1-t1*t1)+.14;
      face(roof,canopyGlass,[x0,y0,-3.6],[x1,y1,-3.6],[x1,y1,26.8],[x0,y0,26.8]);
      for(const cz of canopyZs) beam(roof,steel,[x0,y0-.32,cz],[x1,y1-.32,cz],.12,.16);
    }

    // 4. JPC Clubhouse, Terracotta Portal, Grand Stairs & Lift Tower
    box(body,plaster,26.25,Y_GARDEN+3.60,15.0,9.50,7.20,25.0);
    box(body,plaster,24.00,Y_GARDEN+3.60,30.4,4.20,7.20,6.2);
    box(roof,roofConc,26.25,Y_GARDEN+7.26,15.0,9.10,.12,24.6);
    box(body,plaster,32.35,Y_GARDEN+3.44,14.9,2.85,.34,11.0);
    box(body,teal,33.76,Y_GARDEN+3.46,14.9,.14,.38,11.08);
    box(body,plaster,32.45,Y_GARDEN+7.02,14.9,3.05,.32,11.2);
    box(body,teal,33.96,Y_GARDEN+7.04,14.9,.14,.36,11.28);
    const pY0=aberdeenY(35.0);
    // Open walk-through dusty-pink terracotta portal with visible crimson display board inside (22.jpg!)
    box(base,terracotta,32.02,pY0+2.50,34.6,.70,5.00,3.40);
    box(base,terracotta,37.88,pY0+2.50,35.6,.70,5.00,1.40);
    box(base,terracotta,35.00,pY0+4.68,34.6,6.45,.72,3.55);
    box(base,mat(0x9e2026,.82,.02),32.42,pY0+1.52,34.55,.08,2.00,3.00);
    beam(base,granite,[22.15,Y_GARDEN+.4,-13.7],[22.15,Y_COURT+.4,-1.7],3.20,.85);
    box(body,qubeGlass,22.80,Y_GARDEN+6.4,-22.90,3.30,12.80,3.25);
    box(body,plaster,22.80,Y_GARDEN+13.0,-22.90,3.45,.40,3.40);
    box(body,qubeGlass,-13.60,Y_COURT+1.38,4.60,3.80,2.76,2.75);

    // 5. Compact basemap-toned perimeter streets
    for(let i=0;i<10;i++){
      const x0=-42.5+88.5*i/10,x1=-42.5+88.5*(i+1)/10,y0=aberdeenY(x0),y1=aberdeenY(x1);
      face(ground,mapWalk,[x0,y0+.06,36.4],[x1,y1+.06,36.4],[x1,y1+.06,38.4],[x0,y0+.06,38.4]);
      face(ground,mapRoad,[x0,y0,38.4],[x1,y1,38.4],[x1,y1,42.2],[x0,y0,42.2]);
      face(ground,mapApron,[x0,0,46.0],[x1,0,46.0],[x1,y1,42.2],[x0,y0,42.2]);
    }
    slab(ground,mapWalk,[[-41.2,-40.5],[-39.2,-40.5],[-39.2,37.8],[-41.2,37.8]],Y_STAUNTON-.12,.16);
    slab(ground,mapRoad,[[-44.5,-40.5],[-41.2,-40.5],[-41.2,42.2],[-44.5,42.2]],Y_STAUNTON-.14,.14);
    face(ground,mapApron,[-48.5,0,-40.5],[-48.5,0,42.2],[-44.5,Y_STAUNTON,42.2],[-44.5,Y_STAUNTON,-40.5]);
    slab(ground,mapRoad,[[27.0,-39.0],[32.6,-30.3],[34.8,-19.1],[40.0,-7.5],[43.2,10.3],[43.8,36.5],[47.8,36.5],[47.2,10.0],[44.0,-8.2],[38.8,-20.0],[36.6,-31.2],[31.0,-40.2]],-.04,.06);
    for(let i=0;i<10;i++){
      const x0=27.5-70.0*i/10,x1=27.5-70.0*(i+1)/10,y0=shingWongY(x0),y1=shingWongY(x1);
      face(ground,mapWalk,[x0,y0+.06,-39.6],[x1,y1+.06,-39.6],[x1,y1+.06,-43.4],[x0,y0+.06,-43.4]);
      face(ground,mapApron,[x0,0,-47.2],[x1,0,-47.2],[x1,y1+.06,-43.4],[x0,y0+.06,-43.4]);
    }

    // 6. Official HK_PROPS.tree & HK_PROPS.grove distant canopy (tall lighter-green sunlit Hollywood Rd trees rising above lower 3+ storeys per 22.jpg!)
    const trees=[
      [-12.6,Y_COURT+.35,30.8,15.0,14.2,1951,"summer"],
      [40.6,Y_GARDEN+.05,16.0,14.8,15.4,2015,"spring"],
      [37.2,Y_GARDEN+.05,-9.5,14.2,14.8,2016,"spring"],
      [-12.5,Y_COURT+.05,-38.8,11.6,13.8,2017,"summer"],
      [-25.5,Y_COURT+.05,-38.8,10.6,12.4,2018,"summer"],
    ];
    for(const [tx,ty,tz,th,ts,sd,seas] of trees){
      const tr=P.tree({species:"banyan",height:th,spread:ts,seed:sd,season:seas},detail);
      if(seas==="spring"){
        tr.traverse(o=>{
          const col=o.isMesh&&!o.name.includes("wood")&&!o.name.includes("root")&&o.geometry?.attributes?.color;
          if(col){
            for(let i=0;i<col.count;i++){
              col.setXYZ(i,Math.min(3.5,col.getX(i)*2.70+.64),Math.min(3.5,col.getY(i)*2.45+.56),Math.min(2.2,col.getZ(i)*1.65+.28));
            }
            col.needsUpdate=true;
          }
        });
      }
      tr.position.set(tx,ty,tz);
      ground.add(tr);
    }
    const gr=P.grove({group:ground,seed:"pmq-hollywood-grove"},detail);
    gr.tree(30.2,Y_GARDEN+.05,32.6,18.0,{kind:"camphor",spread:14.2,tint:[1.48,1.34,.86],seed:401});
    gr.tree(38.6,Y_GARDEN+.05,26.8,19.8,{kind:"acacia", spread:16.4,tint:[1.56,1.40,.88],seed:402});
    gr.tree(38.4,Y_GARDEN+.05,4.2, 20.6,{kind:"camphor",spread:17.2,tint:[1.50,1.36,.86],seed:403});
    gr.tree(34.2,Y_GARDEN+.05,-21.2,19.2,{kind:"acacia", spread:15.8,tint:[1.62,1.44,.86],seed:404});
    gr.tree(29.8,Y_GARDEN+.05,-31.8,17.4,{kind:"acacia", spread:14.2,tint:[1.56,1.40,.86],seed:405});
    gr.tree(40.8,Y_GARDEN+.05,21.0,12.2,{kind:"camphor",spread:11.4,tint:[1.52,1.38,.86],seed:406});
    gr.tree(39.4,Y_GARDEN+.05,10.5,11.8,{kind:"acacia", spread:11.0,tint:[1.58,1.42,.88],seed:407});
    gr.plant("pmq_hollywood_far");
  }

  // =========================================================================
  // VIEWER CAMERAS & DAY / NIGHT SWITCHING
  // =========================================================================
  const views={
    orbit:{theta:.58,phi:1.04,target:[2.0,12.5,-1.0],span:78,frameWidth:124,mobile:{span:84,frameWidth:122}},
    courtyard:{theta:.04,phi:1.44,target:[-8.7,12.2,-8.0],distance:34,fieldOfView:52,mobile:{distance:42,fieldOfView:58}},
    hollywood:{theta:1.36,phi:1.32,target:[24.5,10.0,2.0],distance:60,fieldOfView:46,mobile:{distance:72,fieldOfView:50}},
    staunton:{theta:-1.46,phi:1.40,target:[-32.0,15.2,-2.0],distance:44,fieldOfView:48,mobile:{distance:56,fieldOfView:52}},
    qube:{theta:.08,phi:1.28,target:[-8.7,16.2,-10.0],distance:23,fieldOfView:54,mobile:{distance:28,fieldOfView:60}},
    aberdeen:{theta:.14,phi:1.45,target:[-8.2,11.5,24.0],distance:36,fieldOfView:48,mobile:{distance:46,fieldOfView:54}},
    roofs:{theta:.42,phi:.56,target:[1.0,12.0,-1.5],span:96,frameWidth:130,mobile:{span:102,frameWidth:130}},
    night:{theta:.06,phi:1.40,target:[-8.7,12.8,-6.5],distance:39,fieldOfView:52,lightScale:[0.07,0.10,0.17],exposure:1.18,mobile:{distance:47,fieldOfView:56}}
  };

  const out=done(views);
  out.userData.setPreviewView=id=>{
    const isNight=id==="night";
    if(hk.strength) hk.strength.value=isNight?.14:1.0;
    if(setNightFn) setNightFn(isNight);
  };
  return out;
};
