// 藍屋建築群 · Blue House Cluster (72-74A Stone Nullah Lane, 2-8 Hing Wan St, 8 King Sing St, Wan Chai)
// Local metres with heading=111.06°, origin [114.1742583, 22.2739097]:
//   +Z faces 291° WNW onto Stone Nullah Lane (Blue House 4-bay balcony front),
//   -Z faces 111° ESE toward the rear courtyard, elevated link bridges, Yellow House & Orange House,
//   -X faces 21° NNE onto King Sing Street (No. 72 Wah To Hospital entrance & courtyard entry),
//   +X faces 201° SSW onto Hing Wan Street (No. 74A grey-white wing & Yellow House 2-8).
// Footprints derived from OSM ways 405793051, 742102542, 742102543, 742102533..541 and LandsD Z20 ortho.
window.buildBlueHouse=detail=>{
  const kit=window.makeLandmarkParts("blue-house",detail);
  const {T,far,hk,pi,glass,metal,mat,box,tube,beam,face,edge,body,base,roof,ground,done}=kit;
  const atlas=detail==="mapExterior";
  // Ensure every polygon slab is wound so side-wall normals always point OUTWARD (prevents DoubleSide shadow acne!)
  const slab=(g,m,poly,y,h)=>{
    let area=0;
    for(let i=0;i<poly.length;i++){
      const [x0,z0]=poly[i],[x1,z1]=poly[(i+1)%poly.length];
      area+=x0*z1-z0*x1;
    }
    return kit.slab(g,m,area>0?[...poly].reverse():poly,y,h);
  };

  // Palette calibrated directly to 2018-2026 dated Wikimedia Commons photographs (59.jpg & 60.jpg 2025,
  // 03.jpg Dec 2023, 45.jpg & 01.jpg 2021, 50.jpg Jan 2026, 02.jpg Nov 2021, 47.jpg Oct 2021, 43.jpg 2019).
  // Authentic vibrant royal-cerulean limewash on Nos. 72-74 with matching blue wrought-iron balconies,
  // contrasted against No. 74A warm limestone off-white & deep pine-green ironwork.
  const blueWall=mat(far?0x2796cc:0x289ed2,.88,.01);      // Iconic even cyan-cerulean limewash (72/72A/74, calibrated to 01.jpg/03.jpg/45.jpg/60.jpg)
  const blueDeep=mat(0x1b5e8c,.84,.02);                   // Shaded cerulean mullions, drip hoods & parapet recesses
  const blueShutter=mat(0x2d88c2,.78,.02);                // Vibrant royal-blue louvered timber French shutters
  const whiteWall=mat(far?0xc8c4b8:0xcfcac0,.90,.01);     // Weathered warm limestone off-white of No. 74A
  const rearStairWall=mat(0xc2beb2,.91,.01);              // Weathered grey-cream rear stairwell plaster behind zigzag stair (43.jpg!)
  const whiteTrim=mat(0xdad6cb,.84,.01);                  // Weathered off-white balcony soffits, corbels & string courses
  const heritageGreen=mat(0x1c4a38,.78,.03);              // Deep heritage pine green shutters & shopfront (74A)
  const yhGreen=mat(0x165e43,.74,.03);                    // Rich deep heritage bottle-green timber window frames (Yellow House 02.jpg!)
  const darkWood=mat(0x462a1f,.80,.03);                   // Dark mahogany/walnut shopfronts, 72A/74/Yellow House doors
  const doorMahog=mat(0x52231b,.76,.04);                  // Deep reddish-brown No. 72 staircase timber door (48.jpg!)
  const railWood=mat(0x615348,.78,.04);                   // Slim weathered grey-brown balcony handrail top (59.jpg!)
  const warmWood=mat(0x7c573c,.78,.03);                   // Warm timber shop interiors, benches & tables
  const ironBlue=metal(0x2079b8,.36,.28);                 // Iconic royal-blue painted wrought-iron railings & posts (72-74!)
  const ironGreen=metal(0x1c3c30,.40,.28);                // Deep heritage pine-green wrought-iron railings & posts (74A!)
  const ironDark=metal(0x272b2f,.42,.30);                 // Charcoal wrought-iron gates, downpipes & security bars
  const steelBridge=metal(0x463e3a,.38,.38);              // Sleek warm dark brown-grey courtyard steel columns & girders (43.jpg!)
  const ironBridge=metal(0x3a3430,.38,.34);               // Matching warm brown-grey fine courtyard railings & stair balusters
  const rawConcrete=mat(0xb8b0a3,.90,.01);                // Warm fair-faced off-form concrete stairs, lift shaft & walkways
  const stoneGranite=mat(0x98938a,.90,.01);               // Granite steps, column plinths & Stone Nullah kerb
  const clayTile=mat(0x6b5a50,.90,.01);                   // Weathered brownish-grey Cantonese clay roof tiles
  const clayRidge=mat(0x787067,.88,.01);                  // Cemented Cantonese roof ridge beams & coping
  const greenGlaze=mat(0x204d3d,.38,.10);                 // Calm dark moss/jade-green glazed barrel tiles on Wah To canopy (01.jpg, 52.jpg!)
  const ceramicGlaze=mat(0x2d584d,.24,.18);               // Polychrome Shiwan ceramic ridge ornaments (tinted in materials.js!)

  const yellowWall=mat(far?0xd0c7b0:0xd8cfba,.90,.01);    // Yellow House 2-8 Hing Wan St antique buff limewash (calibrated to 02.jpg!)
  const yellowTrim=mat(0xe0d9c6,.84,.01);                 // Yellow House weathered cream Art Deco reliefs & pediments
  const redBrick=mat(0x835542,.92,.01);                   // Yellow House Nos. 6 & 8 weathered Cantonese red brickwork
  const orangeWall=mat(far?0xc28a7a:0xc88e7d,.90,.01);    // Orange House 8 King Sing St faded peach-salmon render
  const ghostWall=mat(0xb2b0a8,.92,.01);                  // Orange House preserved weathered grey cement Ghost Wall
  const orangeWhite=mat(0xd1d1ca,.88,.01);                // Orange House G/F off-white base & diagonal staircase band
  const sageFrame=mat(0x889386,.86,.02);                  // Orange House No. 8 pale sage-grey moulded door frame (47.jpg!)

  const tarmac=mat(far?0x1b2b34:0x7e7973,.95,.01);        // Far map ground harmonizes with dark basemap
  const footpath=mat(far?0x22323c:0x8c8880,.92,.01);      // Concrete sidewalk slabs (darkened in atlas via materials.js)
  const courtPaver=mat(far?0x334039:0x7c7f74,.92,.01);    // Permeable concrete cross-lattice grass pavers
  const yellowLine=mat(0xc8a032,.78,.02);
  const redPaint=mat(0x7d2d25,.66,.08);                   // Aged muted dark brick-red utility box beside No. 72 (48.jpg!)
  const noEntryRed=mat(0xb82c24,.46,.06);                 // Crisp red traffic No-Entry disc
  const shopGreen74=mat(0x1c4f36,.74,.04);                // No. 74 dark forest-green horizontal signboard (59.jpg 2025!)

  // Glass: distant map uses hk.glass; close tiers use custom heritage Tong Lau window shader in close/materials.js
  // (soft sky/warm-street reflection + pane variation + subtle curtains & room depth — zero black skyscrapers!).
  const winGlass=far?glass("windows",0x1c2b36,.14,17,3.2):mat(0x283a46,.14,.16);
  const stainGlass74A=far?winGlass:mat(0x324640,.16,.14); // 74A Hing Wan St vintage HK coloured patterned glass (50.jpg!)
  const shopGlass=glass("shops",0x24333d,.14,5,2.6);
  const clearShopGlass=mat(0x8eb2c2,.16,.10,{transparent:true,opacity:.22,depthWrite:false});
  const transomGlass=mat(0x70848c,.18,.12,{transparent:true,opacity:.40,depthWrite:false});
  const innerDark=mat(0x161c22,.95,.02);
  const warmGlow=mat(0xf0d29c,.42,0,{emissive:0xeab868,emissiveIntensity:.55});
  const softLamp=mat(0xffebc2,.28,0,{emissive:0xffd27d,emissiveIntensity:.82});
  const nightWin=mat(0xffd78c,.30,0,{emissive:0xffba52,emissiveIntensity:0.0,transparent:true,opacity:0.0,depthWrite:false});

  // Realistic Wan Chai hillside datum: rises gently along Stone Nullah Lane (+X, 0..0.41 m)
  // and along Hing Wan St / King Sing St (-Z, 0..0.37 m), staying LEVEL across road widths
  // so opposite-side pedestrian cameras (e.g. Hing Wan St y=1.6) never drop below the carriageway!
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const gY=(x,z)=>0.024*clamp(x+1.92,0,17.0)+0.011*clamp(16.81-z,0,34.0);

  // Shared key edges (all directed so +t points OUTWARD from building onto street/courtyard)
  const bhFront=edge([-1.92,16.81],[14.91,16.81]);          // Blue House Stone Nullah Lane front (16.83 m, +t = +Z)
  const bhKingSing=edge([-7.55,2.07],[-1.92,16.81]);        // Blue House No. 72 King Sing St flank (15.77 m, +t = WNW/NNE)
  const bhHingWan=edge([14.91,16.81],[14.86,6.49]);         // Blue House No. 74A Hing Wan St flank (10.32 m, +t = +X)
  const yhFront=edge([14.49,1.07],[14.84,-15.85]);          // Yellow House Hing Wan St front (16.92 m, +t = +X)
  const yhEast=edge([14.84,-15.85],[7.31,-16.04]);          // Yellow House east gable flank (7.53 m, +t = -Z)
  const yhWest=edge([6.98,0.88],[14.49,1.07]);              // Yellow House west flank facing Blue House gap (+t = +Z)
  const ohCourt=edge([-13.24,-12.21],[-3.69,-12.04]);       // Orange House courtyard Ghost Wall (9.55 m, +t = +Z)
  const ohKingSing=edge([-14.91,-16.81],[-13.24,-12.21]);   // Orange House narrow King Sing St front (4.89 m, +t = -X)
  const ohEast=edge([-3.82,-16.52],[-14.91,-16.81]);        // Orange House rear east lane wall (11.09 m, +t = -Z)

  // Blueprint registrations for close/details.js (Blender meshes + crisp signage + streetscape)
  const corbelSpecs=[];
  const balustradeSpecs=[];
  const yellowPedimentSpecs=[];
  const yellowSpandrelSpecs=[];
  const nightLitMeshes=[];

  // Helper: extrude a smooth 2D polygon [(u,y), ...] along edge normal [t0..t1] into target group (for smooth arches!)
  function edgeExtrude(group,matRef,e,polyUY,t0,t1){
    const n=polyUY.length;
    if(n<3)return;
    const pos=[],idx=[];
    const v2=polyUY.map(([u,y])=>new T.Vector2(u,y));
    const tris=T.ShapeUtils.triangulateShape(v2,[]);
    for(const [u,y] of polyUY) pos.push(...e.pt(u,y,t0));
    for(const [u,y] of polyUY) pos.push(...e.pt(u,y,t1));
    // Back face (t0, faces -t) & front face (t1, faces +t)
    for(const [a,b,c] of tris){
      idx.push(a,c,b);
      idx.push(n+a,n+b,n+c);
    }
    // Side walls around perimeter
    for(let i=0;i<n;i++){
      const j=(i+1)%n;
      const baseV=pos.length/3;
      const [ui,yi]=polyUY[i],[uj,yj]=polyUY[j];
      pos.push(...e.pt(ui,yi,t0),...e.pt(uj,yj,t0),...e.pt(uj,yj,t1),...e.pt(ui,yi,t1));
      idx.push(baseV,baseV+1,baseV+2,baseV,baseV+2,baseV+3);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const mesh=new T.Mesh(geo,matRef);
    mesh.castShadow=mesh.receiveShadow=true;
    group.add(mesh);
    return mesh;
  }

  // Helper: smooth extruded segmental arch window head (ZERO stair-stepping! Yellow House Nos. 6 & 8 2/F, 02.jpg!)
  function addSmoothArchHead(e,u,yBot,w,h,wallMat,trimMat,frameMat,wallT){
    const nSeg=far?10:22;
    const hw=w/2,archRise=0.35,yTop=yBot+h;
    const yArc=f=>yTop-archRise*f*f;
    // 1. Left & right masonry spandrel triangles filling the rectangular upper corners cleanly to the smooth curve
    const spandrelPoly=[
      [u-hw-0.02,yTop+0.02],[u+hw+0.02,yTop+0.02],
      ...Array.from({length:nSeg+1},(_,i)=>{
        const f=1-2*i/nSeg;
        return [u+f*hw,yArc(f)];
      })
    ];
    edgeExtrude(body,wallMat,e,spandrelPoly,wallT-0.05,wallT+0.058);
    // 2. Smooth projecting cream plaster segmental architrave hood band sweeping over the arch
    const hoodW=hw+0.08;
    const hoodPoly=[
      ...Array.from({length:nSeg+1},(_,i)=>{const f=-1+2*i/nSeg;return [u+f*hoodW,yArc(f)+0.115];}),
      ...Array.from({length:nSeg+1},(_,i)=>{const f=1-2*i/nSeg;return [u+f*hw,yArc(f)-0.005];}),
    ];
    edgeExtrude(body,trimMat,e,hoodPoly,wallT+0.03,wallT+0.135);
    // 3. Smooth curved wide deep-green timber upper arch frame hugging directly under the arch (02.jpg!)
    const framePoly=[
      ...Array.from({length:nSeg+1},(_,i)=>{const f=-1+2*i/nSeg;return [u+f*hw,yArc(f)+0.006];}),
      ...Array.from({length:nSeg+1},(_,i)=>{const f=1-2*i/nSeg;return [u+f*(hw-0.06),yArc(f)-0.115];}),
    ];
    edgeExtrude(body,frameMat,e,framePoly,wallT+0.015,wallT+0.092);
  }

  // Helper: bold sloped concrete projecting window canopy hood (74A Hing Wan St 9 upper windows, 50.jpg Jan 2026!)
  function addSlopedHood(e,u,yTop,w,hoodMat,wallT=0){
    const hw=w/2+0.17,dOut=0.42;
    // Sloped concrete slab profile along edge normal via lofted prism
    const profile=[
      [u-hw,yTop+0.05],[u+hw,yTop+0.05],[u+hw,yTop+0.15],[u-hw,yTop+0.15]
    ];
    // Build sloped prism directly (t=wallT back higher by 0.10m, t=wallT+dOut front lower & thinner)
    const p=[
      e.pt(u-hw,yTop+0.06,wallT), e.pt(u+hw,yTop+0.06,wallT),
      e.pt(u+hw,yTop+0.20,wallT), e.pt(u-hw,yTop+0.20,wallT),
      e.pt(u-hw,yTop+0.02,wallT+dOut), e.pt(u+hw,yTop+0.02,wallT+dOut),
      e.pt(u+hw,yTop+0.10,wallT+dOut), e.pt(u-hw,yTop+0.10,wallT+dOut),
    ];
    face(body,hoodMat,p[3],p[2],p[6],p[7]); // sloped top
    face(body,hoodMat,p[0],p[4],p[5],p[1]); // soffit underside
    face(body,hoodMat,p[4],p[7],p[6],p[5]); // front fascia edge
    face(body,hoodMat,p[0],p[3],p[7],p[4]); // left end
    face(body,hoodMat,p[1],p[5],p[6],p[2]); // right end
    if(!far){
      // Pair of angled concrete side brackets underneath hood
      for(const s of [-1,1]){
        const bu=u+s*(w/2+0.09);
        const q=[
          e.pt(bu-0.04,yTop-0.16,wallT), e.pt(bu+0.04,yTop-0.16,wallT),
          e.pt(bu+0.04,yTop+0.06,wallT), e.pt(bu-0.04,yTop+0.06,wallT),
          e.pt(bu-0.04,yTop+0.02,wallT+dOut-0.04), e.pt(bu+0.04,yTop+0.02,wallT+dOut-0.04),
        ];
        face(body,hoodMat,q[0],q[4],q[5],q[1]);
        face(body,hoodMat,q[0],q[3],q[4]);
        face(body,hoodMat,q[1],q[5],q[2]);
      }
    }
  }

  // Helper: pitched Lingnan clay-tile roof over rectangle [x0..x1, z0..z1] with ridge along Z
  function pitchedRoofZ(x0,x1,z0,z1,yEave,yRidge,wallMat,gableEnds=true){
    const xm=(x0+x1)/2,d=z1-z0;
    face(roof,clayTile,[x0,yEave,z0],[x0,yEave,z1],[xm,yRidge,z1],[xm,yRidge,z0]);
    face(roof,clayTile,[xm,yRidge,z0],[xm,yRidge,z1],[x1,yEave,z1],[x1,yEave,z0]);
    box(roof,clayRidge,xm,yRidge+0.06,(z0+z1)/2,0.22,0.16,d+0.12);
    if(gableEnds){
      face(roof,wallMat,[x0,yEave,z1],[x1,yEave,z1],[xm,yRidge,z1]);
      face(roof,wallMat,[x1,yEave,z0],[x0,yEave,z0],[xm,yRidge,z0]);
    }
    if(!far){
      const nRib=Math.max(4,Math.round(d/0.55));
      for(let i=0;i<=nRib;i++){
        const zz=z0+d*i/nRib;
        beam(roof,clayRidge,[x0+0.08,yEave+0.03,zz],[xm,yRidge+0.03,zz],0.04,0.04);
        beam(roof,clayRidge,[x1-0.08,yEave+0.03,zz],[xm,yRidge+0.03,zz],0.04,0.04);
      }
    }
  }

  // Helper: pitched Lingnan clay-tile roof with ridge along X (for Blue House)
  function pitchedRoofX(x0,x1,z0,z1,yEave,yRidge,wallMat){
    const zm=(z0+z1)/2;
    face(roof,clayTile,[x0,yEave,z0],[x0,yRidge,zm],[x1,yRidge,zm],[x1,yEave,z0]);
    face(roof,clayTile,[x0,yRidge,zm],[x0,yEave,z1],[x1,yEave,z1],[x1,yRidge,zm]);
    box(roof,clayRidge,(x0+x1)/2,yRidge+0.06,zm,x1-x0+0.12,0.16,0.22);
    face(roof,wallMat,[x0,yEave,z0],[x0,yEave,z1],[x0,yRidge,zm]);
    face(roof,wallMat,[x1,yEave,z1],[x1,yEave,z0],[x1,yRidge,zm]);
    if(!far){
      const nRib=Math.max(4,Math.round((x1-x0)/0.55));
      for(let i=0;i<=nRib;i++){
        const xx=x0+(x1-x0)*i/nRib;
        beam(roof,clayRidge,[xx,yEave+0.03,z0+0.08],[xx,yRidge+0.03,zm],0.04,0.04);
        beam(roof,clayRidge,[xx,yEave+0.03,z1-0.08],[xx,yRidge+0.03,zm],0.04,0.04);
      }
    }
  }

  // Helper: framed multi-pane Tong Lau casement window on edge e
  // opts: {glassMat, wallMat, slopedHood, thickMullion, openLeaf, bars}
  function casementWin(e,u,yBot,w,h,frameMat,wallT=0,cols=2,rows=4,withHood=true,hoodMat=whiteTrim,archTop=false,litNight=false,sillMat=whiteTrim,opts={}){
    const yc=yBot+h/2;
    const gMat=opts.glassMat||winGlass;
    const mW=opts.thickMullion?0.072:0.042;
    const oW=opts.thickMullion?0.088:0.070;
    e.panel(body,innerDark,u,yc,wallT-0.07,w-0.06,h-0.06,0.12);
    e.panel(body,gMat,u,yc,wallT+0.018,w-0.08,h-0.08,0.025);
    if(litNight) e.panel(body,nightWin,u,yc,wallT+0.034,w-0.12,h-0.12,0.012);
    e.panel(body,sillMat,u,yBot-0.055,wallT+0.09,w+0.22,0.10,0.22);
    if(withHood){
      if(opts.slopedHood){
        addSlopedHood(e,u,yBot+h,w,hoodMat,wallT);
      }else{
        e.panel(body,hoodMat,u,yBot+h+0.06,wallT+0.12,w+0.26,0.09,0.28);
        if(!far){
          for(const s of [-1,1]) e.panel(body,sillMat,u+s*(w/2+0.07),yBot+h-0.02,wallT+0.07,0.07,0.12,0.14);
        }
      }
    }
    if(archTop){
      addSmoothArchHead(e,u,yBot,w,h,opts.wallMat||yellowWall,hoodMat,frameMat,wallT);
    }else{
      e.panel(body,frameMat,u,yBot+h-oW/2,wallT+0.048,w,oW,0.075);
    }
    for(const s of [-1,1]){
      const sideH=archTop?h-0.30:h;
      const sideYc=archTop?yBot+sideH/2:yc;
      e.panel(body,frameMat,u+s*(w/2-oW/2),sideYc,wallT+0.048,oW,sideH,0.075);
    }
    e.panel(body,frameMat,u,yBot+oW/2,wallT+0.048,w,oW,0.075);
    if(far){
      e.panel(body,frameMat,u,yc,wallT+0.05,0.05,archTop?h-0.12:h,0.04);
      e.panel(body,frameMat,u,yc,wallT+0.05,w,0.05,0.04);
      return;
    }
    for(let i=1;i<cols;i++){
      const f=-1+2*i/cols;
      const mh=archTop?(h-0.35*f*f-0.04):h-0.08;
      e.panel(body,frameMat,u-w/2+w*i/cols,yBot+mh/2+0.02,wallT+0.052,mW,mh,0.055);
    }
    for(let j=1;j<rows;j++){
      const ry=yBot+h*j/rows;
      if(archTop&&ry>yBot+h-0.32) continue;
      e.panel(body,frameMat,u,ry,wallT+0.050,w-0.08,opts.thickMullion?0.046:0.032,0.048);
    }
    // Exterior vertical iron security bars (e.g., 74A Hing Wan St G/F tall windows, 50.jpg!)
    if(opts.bars){
      const nB=opts.bars;
      for(let k=1;k<nB;k++){
        e.panel(body,ironDark,u-w/2+w*k/nB,yc,wallT+0.068,0.016,h-0.08,0.016);
      }
      for(const ry of [0.33,0.67]) e.panel(body,ironDark,u,yBot+h*ry,wallT+0.070,w-0.08,0.018,0.018);
    }
    // Propped-open outward casement leaf detail (Yellow House 02.jpg!)
    if(opts.openLeaf){
      const {colIdx=0,side=-1,angle=0.65}=opts.openLeaf;
      const leafW=w/cols, leafH=archTop?h-0.46:h-0.14;
      const hingeU=u-w/2+leafW*(colIdx+(side>0?1:0));
      const leafGrp=new T.Group();
      leafGrp.position.set(...e.pt(hingeU,yBot+0.07,wallT+0.055));
      leafGrp.rotation.y=e.r+side*angle;
      const lw=leafW-0.04;
      const cx=-side*lw/2;
      const addPart=(mx,my,mz,sx,sy,sz,m)=>{
        const mm=new T.Mesh(new T.BoxGeometry(sx,sy,sz),m);
        mm.position.set(mx,my,mz);mm.castShadow=mm.receiveShadow=true;leafGrp.add(mm);
      };
      addPart(cx,leafH/2,0,lw-0.06,leafH-0.08,0.016,clearShopGlass);
      addPart(cx-lw/2+0.025,leafH/2,0,0.05,leafH,0.04,frameMat);
      addPart(cx+lw/2-0.025,leafH/2,0,0.05,leafH,0.04,frameMat);
      addPart(cx,0.025,0,lw,0.05,0.04,frameMat);
      addPart(cx,leafH-0.025,0,lw,0.05,0.04,frameMat);
      for(let r=1;r<rows;r++) addPart(cx,leafH*r/rows,0,lw-0.06,0.028,0.032,frameMat);
      body.add(leafGrp);
    }
  }

  // Helper: authentic Yellow House multi-leaf deep bottle-green casement window (calibrated to 02.jpg!)
  // Wide deep-green outer casing, bold horizontal transom bar, wide paired leaf stiles & fine small panes (2 cols × 3 rows per leaf!)
  function yellowHouseWin(e,u,yBot,w,h,nLeaves,archTop=false,openLeaf=null){
    const yc=yBot+h/2, wallT=0.0, oW=0.115, transFrac=archTop?0.70:0.72;
    const yTrans=yBot+h*transFrac;
    const gMat=winGlass;
    e.panel(body,innerDark,u,yc,wallT-0.07,w-0.06,h-0.06,0.12);
    e.panel(body,gMat,u,yc,wallT+0.018,w-0.08,h-0.08,0.024);
    e.panel(body,yellowTrim,u,yBot-0.065,wallT+0.10,w+0.26,0.11,0.24);
    if(archTop){
      addSmoothArchHead(e,u,yBot,w,h,yellowWall,yellowTrim,yhGreen,wallT);
    }else{
      e.panel(body,yhGreen,u,yBot+h-oW/2,wallT+0.055,w,oW,0.092);
    }
    for(const s of [-1,1]){
      const sideH=archTop?h-0.32:h;
      e.panel(body,yhGreen,u+s*(w/2-oW/2),yBot+sideH/2,wallT+0.055,oW,sideH,0.092);
    }
    e.panel(body,yhGreen,u,yBot+oW/2,wallT+0.055,w,oW,0.092);
    // Bold horizontal deep-green transom rail separating upper fanlight/hoppers from main casement leaves (02.jpg!)
    e.panel(body,yhGreen,u,yTrans,wallT+0.058,w-0.06,0.105,0.088);
    if(far){
      for(let i=1;i<nLeaves;i++){
        const f=-1+2*i/nLeaves;
        const mh=archTop?(h-0.35*f*f-0.04):h-0.08;
        e.panel(body,yhGreen,u-w/2+w*i/nLeaves,yBot+mh/2+0.02,wallT+0.058,0.10,mh,0.065);
      }
      return;
    }
    const innerW=w-2*oW, leafW=innerW/nLeaves;
    const lowH=yTrans-yBot-oW-0.052;
    const hiBase=yTrans+0.052;
    // Wide paired deep-green leaf stiles between each casement leaf + fine small-pane muntins inside every leaf!
    for(let i=0;i<nLeaves;i++){
      const lu0=u-innerW/2+i*leafW, luMid=lu0+leafW/2;
      // Wide leaf divider stile between adjacent leaves (paired timber meeting stiles ~11 cm wide, 02.jpg!)
      if(i>0){
        const f=(lu0-u)/(w/2);
        const mh=archTop?(h-0.35*f*f-0.06):h-0.10;
        e.panel(body,yhGreen,lu0,yBot+mh/2+0.04,wallT+0.060,0.108,mh,0.080);
      }
      // Subtle wider bottom rail of each leaf sitting on outer sill
      e.panel(body,yhGreen,luMid,yBot+oW+0.028,wallT+0.054,leafW-0.06,0.056,0.064);
      // Fine central vertical glazing bar splitting each leaf into 2 narrow small-pane columns (8 cols on 4-leaf bay!)
      const fMid=(luMid-u)/(w/2);
      const topYMid=archTop?(yBot+h-0.35*fMid*fMid-0.08):(yBot+h-oW);
      const lowBarH=lowH;
      e.panel(body,yhGreen,luMid,yBot+oW+lowBarH/2,wallT+0.054,0.040,lowBarH,0.058);
      // Upper transom pane vertical divider bar (above thick transom bar)
      const hiBarH=Math.max(0.18,topYMid-hiBase);
      e.panel(body,yhGreen,luMid,hiBase+hiBarH/2,wallT+0.054,0.042,hiBarH,0.058);
      // 2 horizontal glazing bars splitting lower leaf into 3 crisp small-pane rows!
      for(let r=1;r<=2;r++){
        const ry=yBot+oW+0.04+(lowH-0.04)*r/3;
        e.panel(body,yhGreen,luMid,ry,wallT+0.054,leafW-0.08,0.038,0.056);
      }
    }
    // Propped-open outward deep-green casement leaf with small-pane muntins (02.jpg!)
    if(openLeaf){
      const {colIdx=0,side=-1,angle=0.72}=openLeaf;
      const lw=leafW-0.05, lh=lowH-0.02;
      const hingeU=u-innerW/2+leafW*(colIdx+(side>0?1:0));
      const leafGrp=new T.Group();
      leafGrp.position.set(...e.pt(hingeU,yBot+oW,wallT+0.068));
      leafGrp.rotation.y=e.r+side*angle;
      const cx=-side*lw/2;
      const addP=(mx,my,mz,sx,sy,sz,m)=>{
        const mm=new T.Mesh(new T.BoxGeometry(sx,sy,sz),m);
        mm.position.set(mx,my,mz);mm.castShadow=mm.receiveShadow=true;leafGrp.add(mm);
      };
      addP(cx,lh/2,0,lw-0.10,lh-0.10,0.014,clearShopGlass);
      addP(cx-lw/2+0.036,lh/2,0,0.072,lh,0.052,yhGreen);
      addP(cx+lw/2-0.036,lh/2,0,0.072,lh,0.052,yhGreen);
      addP(cx,0.042,0,lw,0.084,0.052,yhGreen);
      addP(cx,lh-0.036,0,lw,0.072,0.052,yhGreen);
      addP(cx,lh/2,0,0.036,lh-0.08,0.042,yhGreen);
      for(let r=1;r<=2;r++) addP(cx,lh*r/3,0,lw-0.08,0.034,0.042,yhGreen);
      body.add(leafGrp);
    }
  }

  // Helper: tall louvered French balcony door with 3D folding timber shutters (Blue House 1/F-3/F!)
  function frenchDoor(e,u,yFloor,w,h,shutterMat,wallT=0,litNight=false){
    const yc=yFloor+h/2;
    const transomH=0.52,doorH=h-transomH;
    e.panel(body,innerDark,u,yc,wallT-0.10,w-0.06,h-0.06,0.16);
    e.panel(body,winGlass,u,yc,wallT+0.018,w-0.08,h-0.08,0.025);
    if(litNight) e.panel(body,nightWin,u,yFloor+doorH*0.66,wallT+0.036,w-0.14,doorH*0.54,0.012);
    for(const s of [-1,1]) e.panel(body,shutterMat,u+s*(w/2-0.045),yc,wallT+0.052,0.09,h,0.095);
    e.panel(body,shutterMat,u,yFloor+h-0.04,wallT+0.052,w,0.085,0.095);
    e.panel(body,shutterMat,u,yFloor+doorH,wallT+0.052,w,0.075,0.095);
    e.panel(body,shutterMat,u,yFloor+doorH/2,wallT+0.058,0.070,doorH,0.075);
    e.panel(body,shutterMat,u,yFloor+0.48,wallT+0.046,w-0.10,0.96,0.050);
    if(!far){
      for(const my of [1.34,1.76]) e.panel(body,shutterMat,u,yFloor+my,wallT+0.055,w-0.12,0.038,0.048);
      for(let i=1;i<=2;i++) e.panel(body,shutterMat,u-w/2+w*i/3,yFloor+doorH+transomH/2,wallT+0.052,0.036,transomH,0.052);
      // Articulated louvered shutter leaves with recessed dark shadow backing & proud slatted blades (clean >3 cm separation for zero z-fighting!)
      const luvBack=shutterMat===heritageGreen?ironDark:blueDeep;
      for(const s of [-1,1]){
        const leafU=u+s*(w/2+0.15);
        e.panel(body,shutterMat,leafU,yFloor+doorH/2,wallT+0.072,0.31,doorH-0.06,0.030);
        e.panel(body,luvBack,leafU,yFloor+doorH/2+0.06,wallT+0.102,0.22,doorH-0.28,0.030);
        for(let ly=0.22;ly<doorH-0.22;ly+=0.14){
          e.panel(body,shutterMat,leafU,yFloor+ly,wallT+0.138,0.23,0.036,0.030);
        }
      }
    }
  }

  // ============================================================================
  // 1. BLUE HOUSE (藍屋 · 72, 72A, 74, 74A Stone Nullah Lane, OSM way/405793051)
  // ============================================================================
  const BH_LO={y0:0.00,y1:4.25,y2:7.80,y3:11.35,y4:14.90,parapet:15.48,ridge:16.45,balD:1.22};
  const BH_HI={y0:0.42,y1:4.81,y2:8.36,y3:11.91,y4:15.46,parapet:16.06,ridge:17.02,balD:1.48};

  // --- 1A. Structural massing shells matching exact OSM polygon way/405793051 ---
  const poly72=[[-7.55,2.07],[-2.99,2.43],[-1.70,6.17],[2.30,6.17],[2.30,16.81],[-1.92,16.81]];
  slab(body,blueWall,poly72,0.0,BH_LO.parapet);
  // Rear zigzag stairwell wall clad in weathered grey-cream concrete/plaster (keeping narrow 1.2 m King Sing corner return royal-blue! 43.jpg!)
  {
    const stairBack=edge([-2.99,2.43],[-6.35,2.165]);
    stairBack.panel(body,rearStairWall,0,BH_LO.parapet/2,0.02,stairBack.w+0.04,BH_LO.parapet,0.05);
    const stairTurn=edge([-1.70,6.17],[-2.99,2.43]);
    stairTurn.panel(body,rearStairWall,0,BH_LO.parapet/2,0.02,stairTurn.w+0.04,BH_LO.parapet,0.05);
    // White horizontal string-course returns wrapping the narrow 1.2 m blue King Sing corner (43.jpg right edge!)
    const blueRet=edge([-6.35,2.165],[-7.55,2.07]);
    for(const yRet of [4.26,7.80,11.35,14.88]) blueRet.panel(body,whiteTrim,0,yRet,0.035,blueRet.w+0.04,0.12,0.08);
  }
  // No. 72A (G/F front recessed for Hong Kong House of Stories open museum interior!)
  box(body,blueWall,4.40,BH_LO.y1/2,10.95,4.20,BH_LO.y1,8.74);
  box(body,blueWall,4.40,(BH_LO.y1+BH_LO.parapet)/2,11.69,4.20,BH_LO.parapet-BH_LO.y1,10.24);
  box(body,blueWall,2.48,BH_LO.y1/2,16.06,0.38,BH_LO.y1,1.50);
  box(body,blueWall,6.12,BH_LO.y1/2,16.06,0.78,BH_LO.y1,1.50);
  box(body,blueWall,4.40,BH_LO.y1-0.44,16.06,4.20,0.88,1.50);
  box(body,blueWall,3.43,(BH_LO.parapet-0.4)/2,5.17,2.27,BH_LO.parapet-0.4,2.84);

  // No. 74 (stepped UP +0.56 m! G/F recessed 1.65 m for dark timber community shop!)
  box(body,blueWall,8.60,BH_HI.y1/2,10.88,4.20,BH_HI.y1,8.60);
  box(body,blueWall,8.60,(BH_HI.y1+BH_HI.parapet)/2,11.69,4.20,BH_HI.parapet-BH_HI.y1,10.24);
  box(body,blueWall,6.73,BH_HI.y1/2,16.00,0.46,BH_HI.y1,1.62);
  box(body,blueWall,10.47,BH_HI.y1/2,16.00,0.46,BH_HI.y1,1.62);
  box(body,blueWall,8.60,BH_HI.y1-0.55,16.00,4.20,1.10,1.62);
  box(body,blueWall,9.05,(BH_HI.parapet-0.5)/2,5.15,3.30,BH_HI.parapet-0.5,2.86);
  box(body,whiteWall,11.24,(BH_HI.parapet-0.5)/2,5.15,1.08,BH_HI.parapet-0.5,2.86);

  // No. 74A (PALE LIMESTONE OFF-WHITE WALL! G/F recessed 1.65 m for 土作坊!)
  box(body,whiteWall,12.80,BH_HI.y1/2,10.84,4.21,BH_HI.y1,8.70);
  box(body,whiteWall,12.80,(BH_HI.y1+BH_HI.parapet)/2,11.65,4.21,BH_HI.parapet-BH_HI.y1,10.32);
  box(body,whiteWall,10.90,BH_HI.y1/2,16.00,0.40,BH_HI.y1,1.62);
  box(body,whiteWall,14.63,BH_HI.y1/2,16.00,0.56,BH_HI.y1,1.62);
  box(body,whiteWall,12.80,BH_HI.y1-0.46,16.00,4.21,0.92,1.62);

  // --- 1B. Blue House Pitched Cantonese Clay-Tile Roofs & Blue Panelled King Sing Parapet (59.jpg, 60.jpg!) ---
  pitchedRoofX(-1.86,6.48,6.62,16.58,BH_LO.parapet-0.10,BH_LO.ridge,blueWall);
  slab(roof,rawConcrete,[[-7.32,2.24],[-3.06,2.58],[-1.84,6.24],[-1.84,16.56]],BH_LO.parapet-0.18,0.22);
  // Iconic blue panelled parapet wall rising ABOVE the white eave cornice along King Sing St (59.jpg & 60.jpg!)
  bhKingSing.panel(roof,blueWall,0,BH_LO.y4+0.44,-0.14,bhKingSing.w+0.04,0.82,0.28);
  bhKingSing.panel(roof,clayRidge,0,BH_LO.y4+0.88,-0.14,bhKingSing.w+0.08,0.08,0.34);
  if(!far){
    for(const pu of [-5.2,-1.5,2.2,5.6]){
      bhKingSing.panel(roof,blueDeep,pu,BH_LO.y4+0.46,0.01,2.65,0.42,0.03);
    }
  }
  pitchedRoofX(6.52,14.84,6.58,16.58,BH_HI.parapet-0.10,BH_HI.ridge,whiteWall);
  for(const [px,yP,wm] of [[-1.88,BH_LO.parapet,blueWall],[2.30,BH_LO.parapet,blueWall],[6.50,BH_HI.parapet,blueWall],[10.70,BH_HI.parapet,whiteWall],[14.84,BH_HI.parapet,whiteWall]]){
    box(roof,wm,px,yP+0.04,11.60,0.26,0.52,10.05);
    box(roof,whiteTrim,px,yP+0.32,11.60,0.32,0.08,10.12);
  }
  box(roof,rawConcrete,5.35,BH_HI.parapet+0.88,7.90,2.35,1.80,2.45);
  box(roof,whiteTrim,5.35,BH_HI.parapet+1.82,7.90,2.46,0.10,2.56);
  box(roof,rawConcrete,3.43,BH_LO.parapet-0.38,5.17,2.24,0.12,2.80);
  box(roof,rawConcrete,9.59,BH_HI.parapet-0.48,5.15,4.34,0.12,2.82);
  bhFront.panel(roof,blueWall,-4.21,BH_LO.parapet+0.12,-0.12,8.46,0.50,0.26);
  bhFront.panel(roof,whiteTrim,-4.21,BH_LO.parapet+0.39,-0.12,8.50,0.08,0.32);
  bhFront.panel(roof,blueWall,2.10,BH_HI.parapet+0.10,-0.12,4.24,0.46,0.26);
  bhFront.panel(roof,whiteWall,6.31,BH_HI.parapet+0.10,-0.12,4.22,0.46,0.26);
  bhFront.panel(roof,whiteTrim,4.21,BH_HI.parapet+0.35,-0.12,8.50,0.08,0.32);

  // --- 1C. Iconic Cantilevered Balconies, Corbel Brackets, ROYAL-BLUE Iron Posts & Railings (59.jpg, 60.jpg!) ---
  const uFromX=x=>x-6.495;
  const pairs=[
    {x0:-1.92,x1:6.50,Y:BH_LO,isHi:false,units:[
      {x0:-1.92,x1:2.30,shutter:blueShutter,railMat:ironBlue,postMat:ironBlue,handMat:railWood},
      {x0:2.30,x1:6.50,shutter:blueShutter,railMat:ironBlue,postMat:ironBlue,handMat:railWood},
    ]},
    {x0:6.50,x1:14.91,Y:BH_HI,isHi:true,units:[
      {x0:6.50,x1:10.70,shutter:blueShutter,railMat:ironBlue,postMat:ironBlue,handMat:railWood},
      {x0:10.70,x1:14.91,shutter:heritageGreen,railMat:ironGreen,postMat:ironGreen,handMat:darkWood},
    ]},
  ];

  for(const pair of pairs){
    const uA=uFromX(pair.x0),uB=uFromX(pair.x1),uMid=(uA+uB)/2,pairW=pair.x1-pair.x0;
    const D=pair.Y.balD;
    const floors=[pair.Y.y1,pair.Y.y2,pair.Y.y3];
    for(let fi=0;fi<4;fi++){
      const yf=fi<3?floors[fi]:pair.Y.y4;
      const slabH=fi<3?0.18:0.16;
      bhFront.panel(body,whiteTrim,uMid,yf-slabH/2,D/2,pairW+0.04,slabH,D);
      bhFront.panel(body,whiteTrim,uMid,yf-slabH-0.02,D-0.04,pairW+0.08,0.05,0.10);
      for(let bi=0;bi<=4;bi++){
        const bx=pair.x0+0.12+(pairW-0.24)*bi/4;
        const bu=uFromX(bx);
        if(far){
          bhFront.panel(body,whiteTrim,bu,yf-slabH-0.14,D*0.44,0.16,0.26,D*0.86);
        }else{
          corbelSpecs.push({e:bhFront,u:bu,y:yf-slabH,t:0.0,scaleD:D/1.18});
        }
      }
      if(fi===3) bhFront.panel(roof,whiteTrim,uMid,yf+0.10,D*0.48,pairW+0.06,0.10,D+0.04);
    }

    for(let ui=0;ui<pair.units.length;ui++){
      const unit=pair.units[ui];
      const ux0=uFromX(unit.x0),ux1=uFromX(unit.x1),uw=unit.x1-unit.x0;
      const postUs=[ux0+0.10,(ux0+ux1)/2,ux1-0.10];
      for(let fi=0;fi<3;fi++){
        const yf=floors[fi],hCol=(fi<2?floors[fi+1]:pair.Y.y4)-yf-0.16;
        for(let di=0;di<2;di++){
          const du=di===0?-uw*0.24:+uw*0.24;
          const lit=((fi+ui+di)%2===0);
          frenchDoor(bhFront,(ux0+ux1)/2+du,yf,1.16,2.74,unit.shutter,0.0,lit);
        }
        for(const pu of postUs){
          const [px,,pz]=bhFront.pt(pu,0,D-0.08);
          tube(body,unit.postMat,px,yf+hCol/2,pz,0.028,hCol,0.028,far?6:10);
        }
        // Slimmer weathered timber handrail cap (not a heavy dark block!)
        bhFront.panel(body,unit.handMat,(ux0+ux1)/2,yf+0.94,D-0.08,uw+0.02,0.038,0.052);
        for(const half of [-1,1]){
          const panelU=(ux0+ux1)/2+half*(uw*0.25);
          if(far){
            bhFront.panel(body,unit.railMat,panelU,yf+0.49,D-0.08,uw*0.48,0.82,0.032);
          }else{
            balustradeSpecs.push({e:bhFront,u:panelU,y:yf,t:D-0.08,mat:unit.railMat,sx:(uw*0.49)/2.02});
          }
        }
      }
    }
    for(const endSide of [-1,1]){
      const endU=endSide<0?(uA+0.08):(uB-0.08);
      const rMat=endSide>0&&pair.isHi?ironGreen:ironBlue;
      const hMat=endSide>0&&pair.isHi?darkWood:railWood;
      for(let fi=0;fi<3;fi++){
        const yf=floors[fi];
        bhFront.panel(body,hMat,endU,yf+0.94,D/2,0.052,0.038,D);
        bhFront.panel(body,rMat,endU,yf+0.88,D/2,0.030,0.030,D-0.06);
        bhFront.panel(body,rMat,endU,yf+0.09,D/2,0.030,0.030,D-0.06);
        const nSide=far?3:6;
        for(let k=0;k<=nSide;k++){
          bhFront.panel(body,rMat,endU,yf+0.49,0.08+(D-0.16)*k/nSide,0.020,0.80,0.020);
        }
      }
    }
  }

  // --- 1D. Blue House G/F Stone Nullah Lane Authentic Shopfronts (72, 72A, 74, 74A) ---
  // No. 72 G/F: recessed deep mahogany panelled staircase entrance door + ring pulls + 3 granite steps (48.jpg!)
  {
    const u72Door=uFromX(0.18);
    const y72=gY(0.18,16.81);
    // Proud mahogany timber jambs & head casing framing recessed dark-mahogany double door cleanly in front of wall!
    for(const s of [-1,1]) bhFront.panel(base,darkWood,u72Door+s*0.51,y72+1.66,0.055,0.09,2.62,0.12);
    bhFront.panel(base,darkWood,u72Door,y72+2.94,0.055,1.12,0.10,0.12);
    bhFront.panel(base,innerDark,u72Door,y72+1.64,0.012,0.98,2.56,0.024);
    // Double-leaf deep reddish-brown mahogany door with moulded raised vertical wood panels (48.jpg!)
    bhFront.panel(base,doorMahog,u72Door,y72+1.64,0.030,0.94,2.52,0.036);
    if(!far){
      bhFront.panel(base,darkWood,u72Door,y72+1.64,0.052,0.04,2.50,0.018); // center meeting stile
      for(const s of [-1,1]){
        bhFront.panel(base,darkWood,u72Door+s*0.23,y72+2.18,0.050,0.34,1.08,0.016);
        bhFront.panel(base,doorMahog,u72Door+s*0.23,y72+2.18,0.060,0.26,0.98,0.014);
        bhFront.panel(base,darkWood,u72Door+s*0.23,y72+1.04,0.050,0.34,0.94,0.016);
        bhFront.panel(base,doorMahog,u72Door+s*0.23,y72+1.04,0.060,0.26,0.84,0.014);
        // Dark bronze ring pulls (not bright yellow dots!)
        bhFront.panel(base,metal(0x785c3c,.44,.52),u72Door+s*0.07,y72+1.36,0.068,0.032,0.055,0.025);
      }
    }
    // 3 solid grounded granite steps extending down below pavement level
    for(let s=0;s<3;s++){
      const topY=y72+0.13+s*0.13;
      bhFront.panel(base,stoneGranite,u72Door,(topY-0.12)/2,0.48-s*0.16,1.22,topY+0.12,0.34);
    }
    if(far) bhFront.panel(base,whiteTrim,uFromX(-1.46),1.62,0.06,0.90,2.88,0.06);
  }

  // No. 72A G/F: 香港故事館 Hong Kong House of Stories (4 glazed iron-bar folding leaves + warm hall in shops.js!)
  const u72a=uFromX(4.21);
  bhFront.panel(base,stoneGranite,u72a,0.20,-0.25,3.16,0.48,1.60);
  bhFront.panel(base,darkWood,u72a,3.16,-0.02,3.08,0.68,0.12);
  bhFront.panel(base,clearShopGlass,u72a,2.02,-0.12,2.98,2.20,0.025);
  if(far){
    bhFront.panel(base,warmWood,u72a,1.72,-1.18,2.94,2.85,0.12);
    bhFront.panel(base,warmGlow,u72a,2.30,-1.06,2.55,1.20,0.06);
    bhFront.panel(base,darkWood,u72a,0.96,-0.12,3.02,1.15,0.08);
    for(let k=-2;k<=2;k++) bhFront.panel(base,darkWood,u72a+k*0.74,1.85,-0.11,0.09,2.92,0.09);
  }else{
    for(const s of [-1,1]) bhFront.panel(base,darkWood,u72a+s*1.52,1.88,-0.09,0.09,2.96,0.12);
  }

  // No. 74 G/F: Authentic DARK MAHOGANY timber shopfront with DARK GREEN 2025 horizontal fascia (59.jpg & 60.jpg!)
  const u74=uFromX(8.60);
  bhFront.panel(base,stoneGranite,u74,0.34,-0.40,3.34,0.72,1.95);
  bhFront.panel(base,clearShopGlass,u74,2.02,-0.14,3.18,2.85,0.025);
  for(const s of [-1,1]) bhFront.panel(base,darkWood,u74+s*1.58,2.14,-0.06,0.14,3.20,0.18);
  // Dark mahogany transom header + dark forest-green 2025 signboard (replaces white glowing strip!)
  bhFront.panel(base,darkWood,u74,3.56,-0.02,3.26,0.56,0.16);
  bhFront.panel(base,shopGreen74,u74,3.56,0.07,3.00,0.40,0.04);
  if(far){
    bhFront.panel(base,stoneGranite,u74,0.22,0.52,1.95,0.44,0.62);
    bhFront.panel(base,darkWood,u74,2.05,-1.48,3.16,2.95,0.14);
    bhFront.panel(base,warmGlow,u74,2.22,-1.36,2.70,1.45,0.06);
  }

  // No. 74A G/F: Deep heritage-green multi-pane timber shopfront (土作坊, detailed loft & shrine in shops.js!)
  const u74a=uFromX(12.73);
  bhFront.panel(base,stoneGranite,u74a,0.38,-0.40,3.30,0.78,1.95);
  bhFront.panel(base,clearShopGlass,u74a,3.36,-0.12,3.14,0.96,0.025);
  bhFront.panel(base,heritageGreen,u74a,3.84,-0.04,3.24,0.12,0.14);
  bhFront.panel(base,heritageGreen,u74a,2.88,-0.04,3.24,0.12,0.14);
  for(const s of [-1,1]) bhFront.panel(base,heritageGreen,u74a+s*1.58,2.24,-0.04,0.12,3.34,0.14);
  for(let k=-2;k<=2;k++) bhFront.panel(base,heritageGreen,u74a+k*0.54,3.36,-0.04,0.045,0.96,0.08);
  if(far){
    bhFront.panel(base,warmWood,u74a,2.10,-1.46,3.12,3.00,0.14);
    bhFront.panel(base,warmGlow,u74a,1.88,-1.34,2.65,1.85,0.06);
  }else{
    for(const ty of [3.12,3.36,3.60]) bhFront.panel(base,heritageGreen,u74a,ty,-0.04,3.20,0.04,0.07);
    // Slim green outer doorway stiles + open folded emerald timber leaves tucked flat along side reveals (unblocks 44.jpg!)
    for(const s of [-1,1]){
      bhFront.panel(base,heritageGreen,u74a+s*1.48,1.82,-0.06,0.16,2.15,0.08);
      bhFront.panel(base,heritageGreen,u74a+s*1.46,1.82,-0.28,0.06,2.10,0.44);
    }
  }
  // Black cast-iron vertical rainwater downpipe right on the blue/white seam between 74 and 74A
  {
    const [dx,,dz]=bhFront.pt(uFromX(10.68),0,0.08);
    tube(body,ironDark,dx,7.6,dz,0.055,15.2,0.055,far?6:10);
  }

  // --- 1E. Blue House King Sing Street Angled Flank (No. 72: Wah To Hospital & 5-Bay Blue 連窗!) ---
  // Calibrated vertically to 01.jpg, 51.jpg & 52.jpg: Wah To canopy mounted at yCanopy=3.38 so green ridge (y=3.96)
  // sits cleanly 0.24 m BELOW the 1/F white string course (y=4.26) with ZERO clipping!
  const uHT=3.45;
  const darkWalnutDoor=mat(0x4a241b,.76,.04); // Warm rich dark mahogany-brown double doors so black iron gate pops clearly in front (01.jpg!)
  const transomOpenBack=mat(0x888072,.84,.01);
  const gateIron=metal(0x14161a,.34,.48);
  // Deeply recessed warm dark-mahogany Wah To double doors (stop at y=2.36 so open vertical iron-bar transom shows clearly above! 01.jpg!)
  bhKingSing.panel(base,innerDark,uHT,1.48,-0.02,1.94,1.90,0.06);
  bhKingSing.panel(base,darkWalnutDoor,uHT,1.46,0.02,1.76,1.80,0.05);
  bhKingSing.panel(base,darkWood,uHT,2.37,0.045,1.84,0.06,0.08); // crisp wooden transom header bar atop double doors
  bhKingSing.panel(base,ironDark,uHT,1.46,0.05,0.035,1.78,0.025); // door center meeting seam
  const chromeMat=metal(0xbac0c4,.30,.72);
  for(const hs of [-0.07,0.07]) bhKingSing.panel(base,chromeMat,uHT+hs,1.38,0.068,0.020,0.22,0.025);
  // Small pale door notice stickers visible on right mahogany leaf behind black iron gate (01.jpg!)
  if(!far) bhKingSing.panel(base,mat(0xd8d2c6,.75,0),uHT+0.38,1.46,0.052,0.16,0.13,0.008);
  // OPEN VERTICAL IRON-BAR TRANSOM WINDOW above the walnut doors (y=2.39..2.79, unmistakable light aperture behind black bars, 01.jpg!)
  bhKingSing.panel(base,transomOpenBack,uHT,2.59,0.015,1.82,0.40,0.03);
  bhKingSing.panel(base,transomGlass,uHT,2.59,0.042,1.80,0.38,0.015);
  // 4 grounded granite steps in front of Wah To portal
  for(let s=0;s<4;s++){
    const topY=0.14+s*0.145;
    bhKingSing.panel(base,stoneGranite,uHT,(topY-0.10)/2,0.52-s*0.14,1.98,topY+0.10,0.30);
  }
  // Twin stone couplet piers + side barred windows + BRIGHT GLAZED TRANSOMS behind vase urns (01.jpg!)
  const transomBack=mat(0x807666,.86,.01);
  for(const s of [-1,1]){
    bhKingSing.panel(base,ironDark,uHT+s*1.12,0.35,0.13,0.48,0.72,0.34);
    bhKingSing.panel(base,whiteTrim,uHT+s*1.12,1.74,0.11,0.42,2.10,0.30);
    bhKingSing.panel(base,stoneGranite,uHT+s*1.72,0.40,0.08,0.76,0.80,0.18);
    // Side dark-brown barred window
    bhKingSing.panel(base,innerDark,uHT+s*1.72,1.44,0.02,0.72,1.28,0.04);
    bhKingSing.panel(base,darkWalnutDoor,uHT+s*1.72,1.44,0.045,0.68,1.22,0.04);
    bhKingSing.panel(base,darkWood,uHT+s*1.72,1.44,0.068,0.52,1.06,0.02);
    if(!far){
      for(let kb=-2;kb<=2;kb++) bhKingSing.panel(base,ironDark,uHT+s*1.72+kb*0.14,1.44,0.095,0.018,1.24,0.018);
      for(const hy of [1.08,1.44,1.80]) bhKingSing.panel(base,ironDark,uHT+s*1.72,hy,0.095,0.68,0.018,0.018);
    }
    bhKingSing.panel(base,whiteTrim,uHT+s*1.72,2.12,0.08,0.78,0.11,0.18);
    // Glazed translucent transom behind white vase urn (NEVER a pitch-black hole! 01.jpg!)
    bhKingSing.panel(base,transomBack,uHT+s*1.72,2.47,0.015,0.72,0.58,0.03);
    bhKingSing.panel(base,transomGlass,uHT+s*1.72,2.47,0.042,0.70,0.56,0.015);
    bhKingSing.panel(base,darkWood,uHT+s*1.72,2.47,0.048,0.04,0.56,0.025);
    bhKingSing.panel(base,darkWood,uHT+s*1.72,2.47,0.048,0.70,0.035,0.025);
    if(!far){
      for(let kb=-2;kb<=2;kb++) bhKingSing.panel(base,ironDark,uHT+s*1.72+kb*0.14,2.47,0.062,0.014,0.54,0.014);
    }
  }
  // Stone lintel backing (y = 3.06 -> spans 2.78..3.34, warm pinkish-cream stone surround matching 01.jpg!)
  bhKingSing.panel(base,whiteTrim,uHT,3.06,0.08,2.52,0.56,0.14);
  // Sculpted 3-step white corbel brackets (斗拱) WITH dark recessed ventilation lattice slots (01.jpg!)
  for(const s of [-1,1]){
    const bu=uHT+s*1.58;
    bhKingSing.panel(base,whiteTrim,bu,3.29,0.28,0.24,0.20,0.52);
    bhKingSing.panel(base,whiteTrim,bu,3.14,0.20,0.22,0.13,0.36);
    bhKingSing.panel(base,whiteTrim,bu,3.02,0.12,0.20,0.11,0.22);
    if(!far){
      bhKingSing.panel(base,innerDark,bu,3.26,0.34,0.14,0.15,0.36);
      for(let gr=0;gr<3;gr++){
        bhKingSing.panel(base,whiteTrim,bu,3.21+gr*0.048,0.35,0.16,0.016,0.38);
      }
      for(let gc=-1;gc<=1;gc++){
        bhKingSing.panel(base,whiteTrim,bu+gc*0.045,3.26,0.545,0.016,0.14,0.016);
      }
    }
  }
  if(far){
    bhKingSing.panel(base,greenGlaze,uHT,3.68,0.44,5.96,0.44,0.86);
    bhKingSing.panel(base,whiteTrim,uHT+3.56,1.41,0.04,1.80,2.90,0.04);
    bhKingSing.panel(base,whiteTrim,uHT-2.66,1.41,0.04,0.86,2.90,0.04);
  }else{
    // FULL-HEIGHT BLACK WROUGHT-IRON COLLAPSIBLE ACCORDION GATE (伸縮摺閘) CLEARLY VISIBLE FROM TOP TO BOTTOM (01.jpg!)
    // Stands proud at t=0.16 (14 cm ahead of the warm dark-mahogany wooden double door at t=0.02!)
    bhKingSing.panel(base,gateIron,uHT,2.78,0.16,1.88,0.044,0.048); // top track channel
    bhKingSing.panel(base,gateIron,uHT,2.39,0.13,1.86,0.034,0.036); // transom mid rail behind gate
    bhKingSing.panel(base,gateIron,uHT,0.60,0.16,1.88,0.042,0.048); // bottom threshold guide rail
    // Upper transom vertical iron bars (y=2.39..2.78)
    for(let b=-6;b<=6;b++) bhKingSing.panel(base,gateIron,uHT+b*0.142,2.59,0.125,0.020,0.40,0.020);
    // Full-height vertical flat-iron pickets from top step (y=0.60) to lintel (y=2.78) across ENTIRE doorway:
    // tightly bunched on left & right + evenly spaced drawn gate pickets across the center (01.jpg!)
    const gateXs=[-0.86,-0.78,-0.70,-0.62,-0.54,-0.44,-0.28,-0.12,0.04,0.20,0.36,0.52,0.66,0.76,0.86];
    for(const gx of gateXs) bhKingSing.panel(base,gateIron,uHT+gx,1.69,0.16,0.022,2.18,0.028);
    // 5 full-height tiers of diamond scissor-lattice X-bars spanning y=0.62..2.76 across the ENTIRE gate width (01.jpg!)
    for(const yRow of [0.84,1.26,1.68,2.10,2.52]){
      for(let i=0;i<gateXs.length-1;i++){
        const x0=uHT+gateXs[i], x1=uHT+gateXs[i+1];
        beam(base,gateIron,bhKingSing.pt(x0,yRow-0.20,0.172),bhKingSing.pt(x1,yRow+0.20,0.172),0.017,0.018);
        beam(base,gateIron,bhKingSing.pt(x0,yRow+0.20,0.172),bhKingSing.pt(x1,yRow-0.20,0.172),0.017,0.018);
      }
    }
    // Small dark metal intercom/notice plaque mounted on lower-left collapsible gate jamb (visible in 01.jpg!)
    bhKingSing.panel(base,metal(0x3a3e42,.48,.35),uHT-0.66,1.18,0.21,0.22,0.22,0.05);
    bhKingSing.panel(base,mat(0x2c2a30,.72,.08),uHT-0.66,1.18,0.238,0.17,0.17,0.01);
  }
  // Authentic King Sing St horizontal string courses (verified 03.jpg, 51.jpg, 52.jpg, 59.jpg!):
  // Prominent white band at 1/F floor (y=4.26, cleanly 0.24 m ABOVE green canopy ridge y=3.96!) & roof eave (y=14.88).
  // Intermediate 2/F & 3/F mouldings are subtle blue-painted narrow ledges (NO white stripes slicing 2/F-3/F!).
  bhKingSing.panel(body,whiteTrim,0,4.26,0.048,bhKingSing.w+0.04,0.13,0.15);
  bhKingSing.panel(body,whiteTrim,0,14.88,0.052,bhKingSing.w+0.06,0.15,0.18);
  for(const ySub of [7.78,11.33]){
    bhKingSing.panel(body,blueWall,0,ySub,0.032,bhKingSing.w+0.02,0.08,0.08);
  }
  // 1/F ICONIC 5-BAY CONTINUOUS ROYAL-BLUE TIMBER WINDOW BAND (連窗!) WITH FINE MULTI-PANE BLUE MUNTINS & GUARD BARS (52.jpg!)
  // Subdivided into 10 cols × 4 rows of crisp small square panes + 4 bold primary royal-blue bay mullions!
  // Solid blank royal-blue wall to its left (NO extra 1/F single left window! Verified 46.jpg, 58.jpg, 59.jpg!)
  casementWin(bhKingSing,uHT,4.82,4.16,1.96,blueShutter,0.0,10,4,true,blueDeep,false,false,whiteTrim);
  if(!far){
    // 4 bolder primary bay-divider mullions clearly framing the 5 bays across the 10-pane muntin grid (52.jpg!)
    for(let b=1;b<5;b++) bhKingSing.panel(body,blueShutter,uHT-2.08+4.16*b/5,5.80,0.058,0.082,1.92,0.064);
    // Bold main horizontal transom rail separating top row of square panes from lower casements (52.jpg!)
    bhKingSing.panel(body,blueShutter,uHT,6.28,0.058,4.12,0.064,0.064);
    // Prominent painted royal-blue lower vertical guard bars across 5-bay window (52.jpg Feb 2025!)
    for(let k=-9;k<=9;k++) bhKingSing.panel(body,blueShutter,uHT+k*0.208,5.16,0.076,0.030,0.62,0.028);
    bhKingSing.panel(body,blueShutter,uHT,5.47,0.076,4.12,0.032,0.028);
  }
  casementWin(bhKingSing,-3.35,1.05,1.18,2.15,darkWood,0.0,2,4,false);
  // 2/F & 3/F: EXACTLY TWO WIDE-SPACED ROYAL-BLUE WINDOWS PER FLOOR matching 46.jpg, 03.jpg, 58.jpg & 59.jpg!
  for(const yFl of [8.48,12.02]){
    for(const wu of [uHT+1.55,uHT-2.35]){
      casementWin(bhKingSing,wu,yFl,1.24,2.08,blueShutter,0.0,2,4,true,blueDeep);
    }
  }

  // --- 1F. Blue House No. 74A Hing Wan Street Pale-White Flank (verified 50.jpg Jan 2026!) ---
  for(const yStr of [4.80,8.35,11.90,15.44]){
    bhHingWan.panel(body,whiteTrim,0,yStr,0.04,bhHingWan.w+0.04,0.12,0.12);
  }
  for(const wu of [-3.15,0.10,3.25]){
    // G/F tall green casements with exterior iron bars & projecting concrete sill (50.jpg!)
    casementWin(bhHingWan,wu,1.35,1.22,2.45,heritageGreen,0.0,2,5,false,whiteTrim,false,false,whiteTrim,{bars:6});
    // 1/F-3/F all NINE windows with BOLD SLOPED CONCRETE WINDOW HOODS & vintage HK coloured patterned glass (50.jpg!)
    for(const yFl of [5.52,9.08,12.62]){
      casementWin(bhHingWan,wu,yFl,1.18,2.02,heritageGreen,0.0,2,4,true,whiteTrim,false,false,whiteTrim,{glassMat:stainGlass74A,slopedHood:true});
    }
  }
  // Recessed Hing Wan Street Rear-Courtyard Gateway between 74A (z=6.49) & Yellow House No. 2 (z=1.07)
  // Replaces the old flat white wall + flat green block (50.jpg, 02.jpg & eye-near 201°!)
  {
    const yGap=gY(14.70,3.78);
    // Split perimeter masonry walls framing a true 0.56 m deep recessed gateway opening (z = 2.95..4.60)
    box(body,whiteWall,14.68,(yGap+3.60)/2,5.55,0.34,3.60-yGap,1.90); // north wall pier beside 74A
    box(body,whiteWall,14.68,(yGap+3.60)/2,2.00,0.34,3.60-yGap,1.88); // south wall pier beside Yellow House
    box(body,whiteWall,14.68,3.24,3.78,0.34,0.72,1.68);               // header lintel above gate
    box(body,whiteTrim,14.68,3.63,3.78,0.44,0.10,5.52);               // weathered concrete coping cap
    // Deep recessed gateway side reveals & shaded corridor passage behind
    box(base,whiteWall,14.32,(yGap+2.88)/2,4.62,0.52,2.88-yGap,0.12);
    box(base,whiteWall,14.32,(yGap+2.88)/2,2.94,0.52,2.88-yGap,0.12);
    box(base,innerDark,13.98,(yGap+2.86)/2,3.78,0.10,2.86-yGap,1.64);
    box(base,stoneGranite,14.62,yGap+0.07,3.78,0.68,0.18,1.76);       // grounded concrete entry step
    // Projecting metal-and-concrete rain awning canopy with diagonal brackets over gateway (50.jpg!)
    box(base,rawConcrete,15.08,3.04,3.78,0.64,0.09,1.96);
    box(base,steelBridge,15.38,3.04,3.78,0.04,0.11,1.98);
    for(const sz of [2.98,4.58]){
      beam(base,steelBridge,[14.84,2.62,sz],[15.34,3.00,sz],0.032,0.032);
    }
    // Recessed double grey-green framed steel grille gates (outer frame + lower kickplate + upper security bars!)
    const gx=14.36;
    for(const gz of [2.98,3.78,4.58]) box(base,ironGreen,gx,(yGap+2.86)/2,gz,0.06,2.86-yGap,0.06);
    box(base,ironGreen,gx,yGap+2.84,3.78,0.06,0.07,1.64);
    box(base,ironGreen,gx,yGap+1.06,3.78,0.06,0.06,1.64);
    box(base,ironGreen,gx,yGap+0.55,3.78,0.04,0.96,1.58);             // lower solid steel kick-panels
    if(!far){
      for(let k=0;k<9;k++){
        const bz=3.06+1.44*k/8;
        box(base,ironDark,gx,yGap+1.94,bz,0.020,1.72,0.020);
      }
      for(const hy of [1.56,2.14]) box(base,ironDark,gx,yGap+hy,3.78,0.022,0.024,1.56);
      // Stainless gate handles & lock plate + small grey wall conduit box
      box(base,chromeMat,gx+0.04,yGap+1.14,3.70,0.04,0.18,0.03);
      box(base,chromeMat,gx+0.04,yGap+1.14,3.86,0.04,0.18,0.03);
      box(base,metal(0x888e90,.55,.25),14.87,yGap+1.52,4.82,0.08,0.22,0.16);
    }
  }

  // --- 1G. Blue House Rear Courtyard Facades ---
  const bhRear72=edge([2.30,6.17],[-1.70,6.17]);
  const bhRear72a=edge([4.56,3.75],[2.29,3.76]);
  const bhRear74=edge([11.78,3.72],[7.40,3.72]);
  const bhRear74a=edge([14.86,6.49],[11.80,6.48]);
  for(const yFl of [4.55,8.10,11.65]){
    casementWin(bhRear72,0,yFl+0.3,1.25,1.95,blueShutter,0,2,3,false);
    casementWin(bhRear72a,0,yFl+0.3,1.10,1.95,blueShutter,0,2,3,false);
    casementWin(bhRear74,-0.9,yFl+0.5,1.15,1.95,blueShutter,0,2,3,false);
    casementWin(bhRear74,1.1,yFl+0.5,1.15,1.95,heritageGreen,0,2,3,false);
    casementWin(bhRear74a,0,yFl+0.5,1.15,1.95,heritageGreen,0,2,3,false);
  }

  // ============================================================================
  // 2. YELLOW HOUSE (黃屋 · 2-8 Hing Wan Street, 3-Storey Art Deco Tong Lau, way/742102542)
  // ============================================================================
  const YH_LO={y0:0.56,y1:4.38,y2:7.93,y3:11.48,parapet:12.60,ridge:13.68};
  const YH_HI={y0:0.78,y1:4.86,y2:8.41,y3:11.96,parapet:13.10,ridge:14.18};

  // G/F core recessed 0.90 m back from Hing Wan St front (X=13.68) so G/F shops have TRUE physical depth!
  slab(body,yellowWall,[[13.66,1.07],[13.80,-7.39],[7.13,-7.39],[6.98,0.88]],0.28,YH_LO.y1-0.28);
  slab(body,yellowWall,[[13.80,-7.39],[13.95,-15.85],[7.31,-16.04],[7.13,-7.39]],0.28,YH_HI.y1-0.28);
  // East gable wall flush cream plaster from top to bottom (red brick ONLY as narrow toothed corner quoins below cream lintel! 02.jpg!)
  slab(body,yellowWall,[[14.84,-15.85],[13.92,-15.83],[13.95,-15.48],[14.83,-15.50]],0.28,YH_HI.y1-0.28);
  // Upper storeys (1/F-2/F) flush with full OSM front line
  const yhPolyLo=[[14.49,1.07],[14.66,-7.39],[7.13,-7.39],[6.98,0.88]];
  const yhPolyHi=[[14.66,-7.39],[14.84,-15.85],[7.31,-16.04],[7.13,-7.39]];
  slab(body,yellowWall,yhPolyLo,YH_LO.y1,YH_LO.y3-YH_LO.y1);
  slab(body,yellowWall,yhPolyHi,YH_HI.y1,YH_HI.y3-YH_HI.y1);
  // Twin rear kitchen annexes protruding into courtyard
  slab(body,yellowWall,[[7.03,-1.10],[3.10,-1.19],[3.19,-5.60],[7.09,-5.50]],0.28,YH_LO.y3-0.35-0.28);
  slab(body,yellowWall,[[7.17,-9.53],[3.22,-9.63],[3.32,-14.04],[7.26,-13.94]],0.28,YH_HI.y3-0.35-0.28);

  // Pitched Cantonese clay-tile roofs on Yellow House (ridges parallel to Hing Wan St along Z)
  pitchedRoofZ(7.04,14.34,-7.39,0.96,YH_LO.y3-0.02,YH_LO.ridge,yellowWall,true);
  pitchedRoofZ(7.24,14.66,-15.88,-7.39,YH_HI.y3-0.02,YH_HI.ridge,yellowWall,true);
  // Solid thick clipped/stepped East & West gable end walls supporting dark weathered coping (verified 02.jpg!)
  {
    const xL=7.26,xR=14.78,xM=(xL+xR)/2,zOut=-15.96,zIn=-15.70;
    const yB=YH_HI.y3-0.04,yT=YH_HI.ridge+0.14;
    face(roof,yellowWall,[xR,yB,zOut],[xL,yB,zOut],[xM,yT,zOut]);
    face(roof,yellowWall,[xL,yB,zIn],[xR,yB,zIn],[xM,yT,zIn]);
    face(roof,clayRidge,[xL,yB,zOut],[xM,yT,zOut],[xM,yT,zIn],[xL,yB,zIn]);
    face(roof,clayRidge,[xM,yT,zOut],[xR,yB,zOut],[xR,yB,zIn],[xM,yT,zIn]);
    beam(roof,clayRidge,[xR,yB+0.08,zOut],[xM,yT+0.08,zOut],0.26,0.30);
    beam(roof,clayRidge,[xL,yB+0.08,zOut],[xM,yT+0.08,zOut],0.26,0.30);
    const wL=7.02,wR=14.42,wM=(wL+wR)/2,wzOut=1.02,wzIn=0.78,wyB=YH_LO.y3-0.04,wyT=YH_LO.ridge+0.10;
    face(roof,yellowWall,[wL,wyB,wzOut],[wR,wyB,wzOut],[wM,wyT,wzOut]);
    face(roof,yellowWall,[wR,wyB,wzIn],[wL,wyB,wzIn],[wM,wyT,wzIn]);
    face(roof,clayRidge,[wL,wyB,wzIn],[wM,wyT,wzIn],[wM,wyT,wzOut],[wL,wyB,wzOut]);
    face(roof,clayRidge,[wM,wyT,wzIn],[wR,wyB,wzIn],[wR,wyB,wzOut],[wM,wyT,wzOut]);
  }
  slab(roof,rawConcrete,[[7.03,-1.10],[3.10,-1.19],[3.19,-5.60],[7.09,-5.50]],YH_LO.y3-0.36,0.14);
  slab(roof,rawConcrete,[[7.17,-9.53],[3.22,-9.63],[3.32,-14.04],[7.26,-13.94]],YH_HI.y3-0.36,0.14);

  // Yellow House Hing Wan St Facade: 4 distinct shophouse bays (Nos. 2, 4, 6, 8) verified 02.jpg!
  const yhBayW=yhFront.w/4;
  for(let bi=0;bi<4;bi++){
    const uBay=-yhFront.w/2+yhBayW*(bi+0.5);
    const isEastPair=bi>=2;
    const Y=isEastPair?YH_HI:YH_LO;

    for(const s of [-1,1]){
      yhFront.panel(body,yellowTrim,uBay+s*(yhBayW/2-0.18),(Y.y1+Y.parapet)/2,0.06,0.34,Y.parapet-Y.y1,0.14);
    }
    // Deep structural G/F masonry piers framing the recessed shop bays (cream on 2-4, Cantonese red brick ONLY on vertical piers beside doors on 6-8! 02.jpg!)
    // ABOVE the wooden door frames is continuous CREAM/BUFF PLASTER lintel beam & triangular cream pediment mouldings (ZERO red brick over doors!)
    const yBrickTop=isEastPair?(Y.y0+2.82):(Y.y0+2.97); // stops strictly at top of dark door frame (3.60 on 6-8, 3.53 on 2-4, 02.jpg!)
    const gPierMat=isEastPair?redBrick:yellowWall;
    for(const s of [-1,1]){
      const isEastCorner=bi===3&&s===1;
      const pDepth=isEastCorner?0.42:0.92;
      const pT=isEastCorner?-0.13:-0.38;
      const pierBot=Y.y0-0.30;
      const pierTop=isEastPair?yBrickTop:Y.y1;
      yhFront.panel(body,gPierMat,uBay+s*(yhBayW/2-0.34),(pierBot+pierTop)/2,pT,0.72,pierTop-pierBot,pDepth);
    }
    // Continuous CREAM-PLASTER horizontal header lintel band above all G/F doorways (flush seam between 6 & 8, ZERO gap!)
    const lintelU=bi===3?(uBay-0.05):uBay;
    const lintelW=bi===3?(yhBayW-0.10):yhBayW;
    yhFront.panel(body,yellowWall,lintelU,(yBrickTop+Y.y1)/2,-0.38,lintelW,Y.y1-yBrickTop,0.92);
    if(isEastPair){
      // Crisp bright cream plaster bottom lintel lip capping the red-brick piers & dark doorway openings cleanly (02.jpg!)
      yhFront.panel(body,yellowTrim,lintelU,yBrickTop+0.045,0.102,lintelW,0.09,0.036);
    }

    // Distant-only simplified G/F door face (close/shops.js builds full-height centered doors + narrow barred side windows!)
    if(far){
      yhFront.panel(base,darkWood,uBay,Y.y0+1.45,-0.12,2.82,2.92,0.08);
      yhFront.panel(base,warmGlow,uBay,Y.y0+2.18,-0.06,2.46,0.88,0.04);
    }

    if(isEastPair){
      // Subtle horizontal cream string moulding capping the cream plaster fascia right beneath the triangular pediment (02.jpg!)
      yhFront.panel(body,yellowTrim,uBay,Y.y1-0.06,0.08,yhBayW-0.06,0.12,0.18);
      // Framed textured cream-white spandrel panel behind the triangular pediment below the 1/F window sill (02.jpg!)
      yhFront.panel(body,yellowTrim,uBay,Y.y1+0.96,0.08,3.52,0.09,0.16);
      if(far) yhFront.panel(body,yellowTrim,uBay,Y.y1+0.30,0.16,3.60,0.68,0.28);
      else yellowPedimentSpecs.push({e:yhFront,u:uBay,y:Y.y1-0.08,t:0.04});
    }else{
      // Nos. 2 & 4 1/F spandrel: 3 sculpted circular plaster ring-scroll medallions per bay (verified 02.jpg!)
      yhFront.panel(body,yellowTrim,uBay,Y.y1+0.02,0.10,yhBayW-0.12,0.22,0.22);
      yhFront.panel(body,yellowWall,uBay,Y.y1+0.54,0.04,3.48,0.74,0.08);
      yhFront.panel(body,yellowTrim,uBay,Y.y1+0.89,0.09,3.56,0.09,0.14);
      yhFront.panel(body,yellowTrim,uBay,Y.y1+0.19,0.09,3.56,0.09,0.14);
      if(!far){
        for(const du of [-1.72,-0.58,0.58,1.72]){
          yhFront.panel(body,yellowTrim,uBay+du,Y.y1+0.54,0.08,0.08,0.66,0.07);
        }
        // Three circular Art Deco ring medallions (one per compartment) matching 02.jpg!
        for(const mu of [-1.15,0.0,1.15]){
          const cy=Y.y1+0.54, rOut=0.22;
          const nR=12;
          for(let k=0;k<nR;k++){
            const a0=2*pi*k/nR, a1=2*pi*(k+1)/nR;
            const p0=yhFront.pt(uBay+mu+Math.cos(a0)*rOut,cy+Math.sin(a0)*rOut,0.11);
            const p1=yhFront.pt(uBay+mu+Math.cos(a1)*rOut,cy+Math.sin(a1)*rOut,0.11);
            beam(body,yellowTrim,p0,p1,0.042,0.045);
          }
          // Central circular plaster boss + flanking scroll bars
          yhFront.panel(body,yellowTrim,uBay+mu,cy,0.11,0.11,0.11,0.05);
          for(const s of [-1,1]) yhFront.panel(body,yellowTrim,uBay+mu+s*0.33,cy,0.095,0.18,0.048,0.04);
        }
      }
    }

    const w1Top=isEastPair?Y.y1+1.06:Y.y1+0.98;
    yellowHouseWin(yhFront,uBay,w1Top,3.28,2.10,isEastPair?4:3,false,bi===2?{colIdx:1,side:-1,angle:0.55}:null);
    if(far) yhFront.panel(body,yellowTrim,uBay,Y.y2+0.44,0.06,3.55,0.82,0.10);
    else yellowSpandrelSpecs.push({e:yhFront,u:uBay,y:Y.y2+0.46,t:0.01});
    // 2/F windows: SMOOTH SEGMENTAL ARCH on Nos. 6 & 8 + wide deep-green frames & fine small panes + propped-open leaves (02.jpg!)
    const openSpec=bi===2?{colIdx:0,side:-1,angle:0.82}:(bi===3?{colIdx:1,side:-1,angle:0.68}:null);
    yellowHouseWin(yhFront,uBay,Y.y2+0.94,3.28,2.22,isEastPair?4:3,isEastPair,openSpec);

    // Fluted Art Deco balustrade roof parapet + stepped central crest on Nos. 2-4 (verified 02.jpg!)
    yhFront.panel(roof,yellowWall,uBay,(Y.y3+Y.parapet)/2,-0.06,yhBayW-0.06,Y.parapet-Y.y3,0.28);
    yhFront.panel(roof,yellowTrim,uBay,Y.parapet+0.05,0.02,yhBayW+0.06,0.14,0.38);
    if(!far){
      for(let s=0;s<9;s++){
        const su=uBay-1.52+3.04*s/8;
        yhFront.panel(roof,yellowTrim,su,(Y.y3+Y.parapet)/2,0.11,0.12,Y.parapet-Y.y3-0.24,0.09);
      }
    }
    if(bi===0||bi===2||bi===3){
      const pu=bi===3?(uBay+yhBayW/2-0.18):(uBay-yhBayW/2+0.18);
      yhFront.panel(roof,yellowTrim,pu,Y.parapet+0.26,0.02,0.52,0.44,0.36);
    }
  }
  // Stepped Art Deco triangular parapet crest centered between Nos. 2 & 4 (verified 02.jpg!)
  yhFront.panel(roof,yellowTrim,-yhFront.w/4,YH_LO.parapet+0.24,0.02,1.65,0.36,0.34);
  yhFront.panel(roof,yellowTrim,-yhFront.w/4,YH_LO.parapet+0.50,0.02,0.88,0.24,0.34);

  // Authentic narrow toothed Cantonese red-brick corner quoins on Yellow House East Gable stopping cleanly flush with front piers (02.jpg!)
  {
    const yEastBrickTop=YH_HI.y0+2.82;
    const nQ=8, qH=(yEastBrickTop-0.38)/nQ;
    for(let qi=0;qi<nQ;qi++){
      const qLen=(qi%2===0)?0.52:0.28;
      yhEast.panel(body,redBrick,-yhEast.w/2+qLen/2,0.38+(qi+0.5)*qH,0.025,qLen,qH-0.01,0.08);
    }
    // Cream horizontal string-course cornice wrapping across East Gable right at 1/F lintel height (02.jpg!)
    yhEast.panel(body,yellowTrim,0,YH_HI.y1-0.06,0.05,yhEast.w+0.08,0.14,0.16);
  }
  for(const du of [-yhFront.w/2+4.23,yhFront.w/2-0.20]){
    const [dx,,dz]=yhFront.pt(du,0,0.16);
    tube(body,ironDark,dx,6.4,dz,0.055,12.2,0.055,far?6:10);
  }
  // Yellow House East Gable windows (wide deep-green frames + small panes + one propped-open 2/F leaf as in 02.jpg!)
  for(const wu of [-1.72,1.65]){
    casementWin(yhEast,wu,YH_HI.y0+0.60,0.94,2.10,yhGreen,0,2,5,false,whiteTrim,false,false,yellowTrim,{thickMullion:true});
    casementWin(yhEast,wu,YH_HI.y1+0.90,0.94,2.10,yhGreen,0,2,5,false,whiteTrim,false,false,yellowTrim,{thickMullion:true});
    casementWin(yhEast,wu,YH_HI.y2+0.95,0.94,2.10,yhGreen,0,2,5,false,whiteTrim,false,false,yellowTrim,{thickMullion:true,openLeaf:wu<0?{colIdx:1,side:1,angle:0.85}:null});
  }
  casementWin(yhWest,0,YH_LO.y1+1.0,1.15,1.95,yhGreen,0,2,4,false);
  casementWin(yhWest,0,YH_LO.y2+1.0,1.15,1.95,yhGreen,0,2,4,false);
  const yhRear=edge([3.22,-14.04],[3.10,-1.19]);
  for(const ru of [-4.2,4.2]){
    for(const yf of [5.0,8.55]) casementWin(yhRear,ru,yf,1.35,1.85,yhGreen,0,2,4,false);
  }

  // ============================================================================
  // 3. ORANGE HOUSE (橙屋 · 8 King Sing Street, 4-Storey 1957-58 Tenement, way/742102543)
  //    Stepped corner setback + diagonal white staircase band + framed glazed windows (47.jpg!)
  // ============================================================================
  const OH={y0:0.36,y1:4.10,y2:7.20,y3:10.30,y4:13.40,parapet:14.22,pent:15.55};
  const ohPoly=[[-3.69,-12.04],[-13.24,-12.21],[-14.91,-16.81],[-3.82,-16.52]];
  // G/F rear core recessed 0.90 m behind courtyard wall so Orange House shop doorway & display window have TRUE depth!
  const ohPolyGF=[[-3.69,-12.92],[-13.52,-13.10],[-14.91,-16.81],[-3.82,-16.52]];
  slab(body,orangeWall,ohPolyGF,0.0,OH.y1);
  // 1/F-3/F main volume up to OH.y3+2.20, then STEPPED CORNER SETBACK on top-left King Sing corner (47.jpg!)
  slab(body,orangeWall,ohPoly,OH.y1,OH.y3+2.25-OH.y1);
  // Top storey (3/F upper + parapet): steps INWARD at the King Sing St × Courtyard corner (creating real stepped silhouette!)
  const ohPolyTop=[[-3.69,-12.04],[-12.18,-12.19],[-12.70,-13.62],[-13.78,-13.68],[-14.91,-16.81],[-3.82,-16.52]];
  slab(body,orangeWall,ohPolyTop,OH.y3+2.25,OH.parapet-(OH.y3+2.25));
  slab(roof,rawConcrete,ohPolyTop,OH.y4,0.18);
  // Recessed top-floor corner step terrace slab & clerestory penthouse wall rising behind setback (47.jpg!)
  slab(body,whiteTrim,[[-12.18,-12.19],[-13.28,-12.21],[-13.80,-13.68],[-12.70,-13.62]],OH.y3+2.20,0.14);
  slab(roof,orangeWall,[[-10.8,-12.18],[-12.25,-12.20],[-13.75,-15.95],[-10.8,-15.95]],OH.parapet,OH.pent-OH.parapet);
  slab(roof,rawConcrete,[[-10.8,-12.18],[-12.25,-12.20],[-13.75,-15.95],[-10.8,-15.95]],OH.pent,0.14);
  // Clerestory framed window in the stepped-back upper corner wall (visible at top-left of 47.jpg!)
  const ohSetbackE=edge([-13.78,-13.68],[-12.70,-13.62]);
  casementWin(ohSetbackE,0.0,OH.y3+2.60,0.82,1.08,ironDark,0.02,2,2,false);

  // Orange House Courtyard Wall G/F white facade piers & lintel framing true recessed shop doorway & display window (47.jpg!)
  ohCourt.panel(body,orangeWhite,-2.52,(OH.y0+OH.y1)/2,-0.40,4.48,OH.y1-OH.y0+0.65,0.92);
  ohCourt.panel(body,orangeWhite,1.58,(OH.y0+OH.y1)/2,-0.40,0.48,OH.y1-OH.y0+0.65,0.92);
  ohCourt.panel(body,orangeWhite,3.48,(OH.y0+OH.y1)/2,-0.40,0.44,OH.y1-OH.y0+0.65,0.92);
  ohCourt.panel(body,orangeWhite,2.55,OH.y0+0.44,-0.40,1.58,0.88,0.92);
  ohCourt.panel(body,orangeWhite,2.10,OH.y1-0.36,-0.40,4.80,0.72,0.92);
  // Doorway & display window OPEN perimeter frames (never a solid box blocking the recessed shop interior!)
  for(const s of [-1,1]) ohCourt.panel(base,darkWood,0.55+s*0.80,OH.y0+1.42,-0.02,0.08,2.76,0.16);
  ohCourt.panel(base,darkWood,0.55,OH.y0+2.80,-0.02,1.68,0.08,0.16);
  for(const s of [-1,1]){
    ohCourt.panel(base,ironDark,2.55+s*0.74,OH.y0+1.70,0.02,0.07,1.66,0.10);
    ohCourt.panel(base,ironDark,2.55,OH.y0+1.70+s*0.80,0.02,1.54,0.07,0.10);
  }
  ohCourt.panel(base,ironDark,2.55,OH.y0+1.70,0.02,0.04,1.54,0.07);
  ohCourt.panel(base,clearShopGlass,2.55,OH.y0+1.70,0.03,1.42,1.52,0.02);
  // Service door right of display window: framed dark steel grille door (NOT a solid black slab!)
  ohCourt.panel(base,metal(0x363b3e,.52,.32),4.12,OH.y0+1.35,-0.04,0.92,2.55,0.10);
  ohCourt.panel(base,steelBridge,4.12,OH.y0+1.35,0.02,0.76,2.38,0.03);
  if(far){
    ohCourt.panel(base,warmGlow,0.55,OH.y0+1.65,-0.75,1.30,1.88,0.04);
    ohCourt.panel(base,warmGlow,2.55,OH.y0+1.70,-0.75,1.38,1.50,0.04);
    ohCourt.panel(body,ghostWall,0.52,(OH.y1+OH.y3)/2-0.15,0.07,ohCourt.w-1.26,OH.y3-OH.y1-0.25,0.10);
  }
  casementWin(ohCourt,0.75,OH.y3+0.55,1.08,1.55,ironDark,0.02,3,4,false,whiteTrim,false,true);
  casementWin(ohCourt,2.85,OH.y3+0.55,0.92,1.45,ironDark,0.02,2,3,false);

  // Orange House Narrow King Sing St Front Facade (width 4.89 m, verified 47.jpg!)
  // Diagonal white plastered corner staircase band climbing smoothly up to the stepped setback (47.jpg!)
  edgeExtrude(body,orangeWhite,ohKingSing,[
    [ohKingSing.w/2-1.08,OH.y1],[ohKingSing.w/2+0.02,OH.y1],
    [ohKingSing.w/2+0.02,OH.y3+2.25],[ohKingSing.w/2-0.72,OH.y3+2.25],
    [ohKingSing.w/2-1.28,OH.y2+1.2]
  ],0.0,0.09);
  for(const yc of [OH.y1,OH.y2,OH.y3,OH.y3+2.25]){
    const cw=yc>OH.y3+1?2.95:3.85;
    ohKingSing.panel(body,whiteTrim,-0.35-(yc>OH.y3+1?0.42:0),yc,0.34,cw,0.15,0.68);
  }
  // No. 8 King Sing St Entrance Door: pale sage-grey moulded frame + recessed wood door + barred iron security gate (47.jpg!)
  {
    const u8=1.28, y8=OH.y0;
    for(const s of [-1,1]) ohKingSing.panel(base,sageFrame,u8+s*0.56,y8+1.36,0.06,0.14,2.68,0.18);
    ohKingSing.panel(base,sageFrame,u8,y8+2.66,0.06,1.26,0.14,0.18);
    ohKingSing.panel(base,darkWood,u8,y8+1.26,-0.04,0.98,2.46,0.08);       // recessed inner wood door
    // Proud wrought-iron security gate (outer iron frame + lower ribbed kickplate + upper horizontal/vertical bars!)
    for(const s of [-1,1]) ohKingSing.panel(base,ironDark,u8+s*0.46,y8+1.22,0.07,0.05,2.38,0.05);
    ohKingSing.panel(base,ironDark,u8,y8+2.38,0.07,0.96,0.05,0.05);
    ohKingSing.panel(base,ironDark,u8,y8+0.54,0.07,0.90,0.98,0.04);        // lower metal kickplate
    ohKingSing.panel(base,steelBridge,u8,y8+0.54,0.095,0.78,0.82,0.015);   // recessed kickplate face
    if(!far){
      for(let k=-3;k<=3;k++) ohKingSing.panel(base,ironDark,u8+k*0.12,y8+1.70,0.075,0.016,1.32,0.016);
      for(const hy of [1.26,1.56,1.86,2.14]) ohKingSing.panel(base,ironDark,u8,y8+hy,0.075,0.90,0.016,0.016);
      ohKingSing.panel(base,chromeMat,u8-0.36,y8+1.16,0.105,0.024,0.20,0.03);
    }
  }
  casementWin(ohKingSing,-0.75,OH.y0+0.96,1.45,1.42,ironDark,0.0,4,4,false);
  // Left 3 courtyard corner windows: REAL FRAMED GLAZED CASEMENT WINDOWS (eliminating the 3 black blocks! 47.jpg!)
  for(const [idx,yf] of [[0,OH.y1+0.90],[1,OH.y2+0.90],[2,OH.y3+0.80]]){
    casementWin(ohKingSing,-0.55,yf,2.15,1.45,ironDark,0.0,3,3,false);
    casementWin(ohCourt,-ohCourt.w/2+0.60,yf+0.05,0.76,idx===0?0.95:1.25,ironDark,0.02,2,idx===0?2:3,false);
  }
  for(const yf of [OH.y1+0.95,OH.y2+0.95,OH.y3+0.95]){
    for(const wu of [-2.4,0.8,3.4]) casementWin(ohEast,wu,yf,1.15,1.45,ironDark,0,2,3,false);
  }

  // ============================================================================
  // 4. REVITALISATION REAR COURTYARD LINK BRIDGES, OPEN CANTILEVERED ZIGZAG STAIR & LIFT TOWER
  //    Calibrated to 43.jpg Apr 2019: sleek warm dark brown-grey steelwork & open cantilevered concrete stairs!
  // ============================================================================
  const bridgeLevels=[4.55,8.10,11.65];

  function linkBridge(a,b,levels,w=1.44,colsAtEnds=true){
    const e=edge(a,b);
    for(const y of levels){
      // Concrete deck inset 4 cm inside side steel channels so concrete and steel NEVER overlap coplanar faces (zero flicker!)
      e.panel(body,rawConcrete,0,y-0.09,0,e.w+0.02,0.18,w-0.08);
      for(const s of [-1,1]){
        // Sleeker warm bronze-grey steel edge channels flanking concrete cleanly + fine closely-spaced railings (43.jpg!)
        e.panel(body,steelBridge,0,y-0.11,s*(w/2-0.01),e.w+0.04,0.20,0.06);
        e.panel(body,ironBridge,0,y+1.04,s*(w/2-0.04),e.w+0.04,0.036,0.036);
        e.panel(body,ironBridge,0,y+0.10,s*(w/2-0.04),e.w+0.04,0.028,0.028);
        if(!far){
          const nP=Math.max(5,Math.round(e.w/0.18));
          for(let i=0;i<=nP;i++){
            e.panel(body,ironBridge,-e.w/2+e.w*i/nP,y+0.57,s*(w/2-0.04),0.014,0.92,0.014);
          }
        }else{
          const nP=Math.max(3,Math.round(e.w/1.4));
          for(let i=0;i<=nP;i++) e.panel(body,ironBridge,-e.w/2+e.w*i/nP,y+0.57,s*(w/2-0.04),0.028,0.92,0.028);
        }
      }
    }
    if(colsAtEnds){
      const topY=levels[levels.length-1]+0.08;
      const nCols=Math.max(2,Math.round(e.w/5.5)+1);
      for(let i=0;i<nCols;i++){
        const uCol=-e.w/2+0.15+(e.w-0.30)*i/(nCols-1);
        for(const s of [-1,1]){
          const [cx,,cz]=e.pt(uCol,0,s*(w/2-0.05));
          const gy=gY(cx,cz);
          box(body,steelBridge,cx,(gy+topY)/2,cz,0.13,topY-gy,0.13);
        }
      }
    }
  }

  linkBridge([-3.10,1.63],[13.57,1.92],bridgeLevels,1.46,true);
  linkBridge([0.41,2.40],[0.36,6.16],bridgeLevels,1.32,false);
  linkBridge([5.91,2.50],[5.87,4.58],bridgeLevels,1.32,false);
  linkBridge([13.56,2.66],[13.49,6.49],bridgeLevels,1.38,false);
  linkBridge([2.34,0.92],[2.59,-14.48],bridgeLevels,1.50,true);
  linkBridge([-3.78,-15.48],[7.29,-15.16],bridgeLevels,1.44,true);

  // 4-Storey Fair-Faced Concrete Lift Shaft Tower (behind Orange House, verified 47.jpg!)
  // Brushed stainless lift lobby doors with glazed vision strip & warm lobby reveal (clean >3 cm separation for zero flicker!)
  const liftSteel=metal(0x889094,.34,.58);
  box(body,rawConcrete,-2.55,7.45,-14.25,2.45,14.90,2.35);
  box(roof,rawConcrete,-2.55,15.00,-14.25,2.55,0.24,2.45);
  for(const yL of [0.65,...bridgeLevels]){
    // Concrete door reveal frame + brushed stainless double lift doors facing +Z into courtyard
    box(base,steelBridge,-2.55,yL+1.12,-13.08,1.22,2.24,0.06);
    box(base,liftSteel,-2.84,yL+1.10,-13.01,0.52,2.12,0.04);
    box(base,liftSteel,-2.26,yL+1.10,-13.01,0.52,2.12,0.04);
    box(base,warmGlow,-2.55,yL+1.65,-12.97,0.26,0.72,0.03);
  }

  // Iconic Blue House NE Rear OPEN CANTILEVERED Fair-Faced Concrete Zigzag Staircase (verified 43.jpg!)
  // NO boxy white front cage columns! Cantilevered concrete flights & half-landings project cleanly out
  // from a discreet rear structural spine tucked beside the Blue House rear wall, with fine sloped railings!
  const stairLevels=[0.35,4.55,8.10,11.65];
  for(let i=0;i<stairLevels.length-1;i++){
    const yA=stairLevels[i],yB=stairLevels[i+1],yMid=(yA+yB)/2;
    // Cantilevered outer half-landing slab (sleek chamfered fair-faced concrete fascia, ZERO front box posts!)
    box(body,rawConcrete,-6.75,yMid-0.11,0.28,1.58,0.20,2.34);
    // Inner floor landing tied directly to the rear link bridge
    box(body,rawConcrete,-3.35,yB-0.11,0.95,1.65,0.20,1.65);
    // Angled cantilevered concrete waist slabs & side stringers (exposed diagonal concrete profile in 43.jpg!)
    beam(body,rawConcrete,[-3.6,yA-0.06,-0.32],[-6.1,yMid-0.06,-0.32],0.24,1.10);
    beam(body,rawConcrete,[-6.1,yMid-0.06,0.88],[-3.6,yB-0.06,0.88],0.24,1.10);
    // Stepped concrete stair treads in !far
    if(!far){
      for(let st=0;st<8;st++){
        const f=(st+0.5)/8;
        box(body,rawConcrete,-3.6-2.5*f,yA+(yMid-yA)*f+0.07,-0.32,0.32,0.15,1.08);
        box(body,rawConcrete,-6.1+2.5*f,yMid+(yB-yMid)*f+0.07,0.88,0.32,0.15,1.08);
      }
    }
    // Sleek warm dark brown-grey inclined tubular handrails & closely-spaced vertical balusters (43.jpg!)
    beam(body,ironBridge,[-3.6,yA+1.00,-0.84],[-6.1,yMid+1.00,-0.84],0.036,0.036);
    beam(body,ironBridge,[-3.6,yA+0.14,-0.84],[-6.1,yMid+0.14,-0.84],0.024,0.024);
    beam(body,ironBridge,[-6.1,yMid+1.00,1.40],[-3.6,yB+1.00,1.40],0.036,0.036);
    beam(body,ironBridge,[-6.1,yMid+0.14,1.40],[-3.6,yB+0.14,1.40],0.024,0.024);
    // Outer cantilevered half-landing fine railings
    box(body,ironBridge,-7.50,yMid+1.02,0.28,0.036,0.036,2.30);
    box(body,ironBridge,-7.50,yMid+0.10,0.28,0.026,0.026,2.30);
    box(body,ironBridge,-6.75,yMid+1.02,-0.85,1.52,0.036,0.036);
    box(body,ironBridge,-6.75,yMid+0.10,-0.85,1.52,0.026,0.026);
    const nL=far?4:12;
    for(let k=0;k<=nL;k++) box(body,ironBridge,-7.50,yMid+0.56,-0.85+2.26*k/nL,0.014,0.92,0.014);
    const nS=far?3:8;
    for(let k=0;k<=nS;k++) box(body,ironBridge,-7.50+1.50*k/nS,yMid+0.56,-0.85,0.014,0.92,0.014);
    if(!far){
      for(let s=1;s<=9;s++){
        const f=s/10;
        box(body,ironBridge,-3.6-2.5*f,yA+(yMid-yA)*f+0.54,-0.84,0.014,0.92,0.014);
        box(body,ironBridge,-6.1+2.5*f,yMid+(yB-yMid)*f+0.54,1.40,0.014,0.92,0.014);
      }
    }
  }
  // Single discreet rear concrete support pier tucked BEHIND the inner landing next to Blue House wall (not in front!)
  box(body,rawConcrete,-3.35,5.85,1.62,0.28,11.70,0.28);

  // ============================================================================
  // 5. COURTYARD PAVER SURFACE & DISTANT-TIER GROUND/TREES (scenery!)
  //    In far ("map"): tight, dark-basemap-harmonized feathered ground with ZERO hard plinth walls!
  //    In !far (mapExterior & viewer): close/street.js builds rounded kerbs & smoothly feathered streets.
  // ============================================================================
  // Split courtyard polygon strictly along the gY x=-1.92 slope hinge so every triangle sits flush on gY+0.045 (ZERO footpath poke-through!)
  const courtLeft=[[-8.34,0.08],[-13.20,-12.15],[-3.69,-12.00],[-1.92,-11.97],[-1.92,0.24]];
  const courtRight=[[-1.92,0.24],[-1.92,-11.97],[1.55,-11.90],[1.40,0.35]];
  for(const poly of [courtLeft,courtRight]){
    const topC=poly.map(([x,z])=>[x,gY(x,z)+0.045,z]);
    const v2=poly.map(([x,z])=>new T.Vector2(x,z));
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(v2,[])){
      face(ground,courtPaver,topC[c],topC[b],topC[a]);
    }
  }

  // Distant "map" tier only: top-only soft feathered dark-blended ground (ZERO vertical plinth walls!)
  if(far){
    const farGround=new T.MeshStandardMaterial({color:0x1b2b34,roughness:.96,metalness:0,transparent:true,depthWrite:false});
    hk.shader(farGround,"bh-far-fade",`
      vec2 p=hkPos.xz;
      float ks=(p.x+1.92)*(-0.9328)+(p.y-16.81)*(0.3604);
      float k=1.;
      k*=1.-smoothstep(16.8,19.4,p.y);
      k*=1.-smoothstep(14.8,17.4,p.x);
      k*=1.-smoothstep(0.6,3.4,ks);
      k*=smoothstep(-18.6,-16.2,p.y);
      outgoingLight=mix(vec3(.011,.024,.033),outgoingLight,smoothstep(.05,.92,k));
      diffuseColor.a=clamp(k,0.,1.);
    `);
    const islandPoly=[[-3.6,19.4],[17.4,19.4],[17.4,-18.6],[-17.4,-18.6],[-10.6,-0.3]];
    const topPts=islandPoly.map(([x,z])=>[x,0.02,z]);
    const v2=islandPoly.map(([x,z])=>new T.Vector2(x,z));
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(v2,[])){
      face(ground,farGround,topPts[c],topPts[b],topPts[a]);
    }
    const gr=window.HK_PROPS.grove({group:ground,seed:"blue-house-far"},"map");
    gr.tree(-1.35,gY(-1.35,-3.30),-3.30,12.5,{kind:"slender",spread:6.0,seed:11});
    gr.tree(-6.45,gY(-6.45,-0.75),-0.75,5.4,{kind:"slender",spread:3.0,seed:23});
    gr.plant("blue-house-far");
  }

  // ============================================================================
  // 6. CLOSE-DETAIL ASSEMBLY (mapExterior & viewer ONLY — NEVER in distant "map"!)
  // ============================================================================
  const closeCtrl=far?null:window.blueHouseDetails(kit,{
    blueWall,blueDeep,blueShutter,whiteWall,rearStairWall,whiteTrim,heritageGreen,yhGreen,darkWood,doorMahog,railWood,warmWood,
    ironBlue,ironGreen,ironDark,steelBridge,ironBridge,rawConcrete,stoneGranite,clayTile,clayRidge,
    greenGlaze,ceramicGlaze,yellowWall,yellowTrim,redBrick,orangeWall,ghostWall,orangeWhite,sageFrame,
    tarmac,footpath,courtPaver,yellowLine,redPaint,noEntryRed,shopGreen74,winGlass,stainGlass74A,
    shopGlass,clearShopGlass,transomGlass,innerDark,warmGlow,softLamp,nightWin,gY,uFromX,BH_LO,BH_HI,YH_LO,YH_HI,OH,
    bhFront,bhKingSing,bhHingWan,yhFront,yhEast,ohCourt,ohKingSing,
    corbelSpecs,balustradeSpecs,yellowPedimentSpecs,yellowSpandrelSpecs,nightLitMeshes,atlas
  });

  // Curated viewer camera presets covering every facade, courtyard, roof & night view
  const views={
    orbit:{target:[0.8,6.8,1.2],theta:-0.62,phi:1.12,span:36,frameWidth:58,mobile:{span:44,frameWidth:66}},
    facade:{target:[5.8,7.4,16.5],theta:-0.26,phi:1.42,distance:24.5,fieldOfView:50,mobile:{distance:30.0,fieldOfView:55}},
    huatuo:{target:[-3.6,3.1,11.8],theta:-1.20,phi:1.48,distance:9.6,fieldOfView:52,mobile:{distance:12.0,fieldOfView:56}},
    balcony:{target:[6.2,8.4,17.4],theta:0.52,phi:1.38,distance:13.5,fieldOfView:48,mobile:{distance:16.5,fieldOfView:54}},
    yellow:{target:[13.8,6.6,-6.8],theta:1.92,phi:1.40,distance:19.5,fieldOfView:50,mobile:{distance:24.0,fieldOfView:55}},
    courtyard:{target:[-1.8,5.8,-5.2],theta:-1.38,phi:1.34,distance:16.8,fieldOfView:54,mobile:{distance:20.5,fieldOfView:58}},
    orange:{target:[-8.8,6.5,-13.4],theta:-0.58,phi:1.38,distance:15.2,fieldOfView:52,mobile:{distance:18.8,fieldOfView:56}},
    roofs:{target:[0.5,11.0,-1.0],theta:-0.42,phi:0.56,span:42,frameWidth:62,mobile:{span:50,frameWidth:70}},
    night:{target:[4.8,6.8,14.2],theta:-0.48,phi:1.42,distance:25.0,fieldOfView:52,exposure:1.22,lightScale:[0.16,0.14,0.24],mobile:{distance:30.5,fieldOfView:56}}
  };

  const root=done(views);
  closeCtrl?.after?.(root);

  root.userData.setPreviewView=view=>{
    const isNight=view==="night";
    hk.strength.value=isNight?0.15:1.0;
    warmGlow.emissiveIntensity=isNight?1.55:0.55;
    softLamp.emissiveIntensity=isNight?2.20:0.82;
    nightWin.emissiveIntensity=isNight?1.15:0.0;
    nightWin.opacity=isNight?0.84:0.0;
    nightWin.needsUpdate=true;
    closeCtrl?.setNight(isNight);
  };

  return root;
};
