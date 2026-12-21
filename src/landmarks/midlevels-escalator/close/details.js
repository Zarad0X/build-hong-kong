// Close-detail & 7-piece Blender sculpted assembly for full 800 m Central–Mid-Levels Escalator (mapExterior & viewer ONLY)
// Instantiates ALL 7 Blender 5.2.6 LTS sculpted geometries identically in mapExterior and viewer:
//   1. mleCanopyArch (220+ barrel-vault arch ribs across Central, SoHo & Mid-Levels)
//   2. mleViaductPier (26 flared hammerhead concrete piers in Central grey & Mid-Levels warm beige)
//   3. mleEscalatorNewel (38 sculpted curved 180-deg stainless balustrade newels from 5T to 23E)
//   4. mleStairHood (24 curved barrel-vault staircase exit hood bays incl. cascading Robinson Rd stone-wall stair)
//   5. mleStreetSignPost (14 official HK double-arrow street sign posts from QRC to Conduit Rd)
//   6. mleLampPost (22 HK Highways Dept cobra-head street lamps along the full 800 m hillside corridor)
//   7. mleConduitPortal (sculpted Conduit Road Terminus 23E curved portal canopy & twin rounded entry piers)
window.mleDetails=(kit,M)=>{
  const {T,hk,body,base,roof,ground,box,tube}=kit;
  const {
    OX,OZ,Lx,Lz,gY,deckYMain,girderGrey,girderWarm,burgundy,taupeStripe,soffitGrey,whiteTile,
    pierTile,pierWarm,pierBase,tealTile,troughTaupe,canopyEaves,eavesGreen,eavesTan,ribChampagne,
    steelSatin,railBronze,rubberBlack,deckSteel,tileWalk,tileTerra,yellowSafety,polyRoof,asphalt,
    concreteRd,brickPave,redSidewalk,granite,retainStone,kerbDark,soilDark,leafDark,leafLight,
    plasterGrey,plasterCream,plasterSage,plasterMint,plasterBlue,plasterLav,plasterPink,plasterPeach,
    plasterTerra,mosqueGreen,bronzeCross,purpleFin,limeGreen,graniteBeige,darkMetal,voronoiWhite,
    voronoiLouver,woodSign,woodWarm,awningRed,blue1F,hoardingGrey,roofDark,roofLight,acWhite,innerDark,
    balGlass,towerGlass,winGlass,shopGlass,liftGlass,tubeGlow,soffitGlow,shopGlow,coolShopGlow,
    lanternGlow,arrowGreen,lampAmber
  }=M;

  const bBox=(g,m,x,y,z,w,h,d)=>box(g,m,Lx(x),y,Lz(z),w,h,d);
  const bCyl=(g,m,x0,y0,z0,x1,y1,z1,r,n=10)=>{
    const h=Math.abs(y1-y0);
    if(h>0.001) tube(g,m,Lx((x0+x1)/2),(y0+y1)/2,Lz((z0+z1)/2),r,h,r,n);
  };
  const dummy=new T.Object3D();

  // Oriented canvas signboard in (xOld, y, zOld) coords (or local group coords when raw=true)
  function signPanel(parent,w,h,x,y,z,rotY,paintFn,cw=512,ch=192,emissiveStrength=0.22,doubleSided=false,raw=false){
    const tex=hk.canvas(cw,ch,paintFn);
    tex.colorSpace=T.SRGBColorSpace;
    tex.anisotropy=4;
    const sm=new T.MeshStandardMaterial({
      map:tex,roughness:0.42,metalness:0.06,
      emissive:new T.Color(0xffffff),emissiveMap:tex,emissiveIntensity:emissiveStrength,
      side:doubleSided?T.DoubleSide:T.FrontSide
    });
    const m=new T.Mesh(new T.PlaneGeometry(w,h),sm);
    m.position.set(raw?x:Lx(x),y,raw?z:Lz(z));
    m.rotation.y=rotY;
    parent.add(m);
    return {mesh:m,mat:sm};
  }

  function buildInstanced(parent,geo,matRef,transforms){
    if(!transforms.length) return null;
    const im=new T.InstancedMesh(geo,matRef,transforms.length);
    for(let i=0;i<transforms.length;i++){
      const [x,y,z,rx,ry,rz,sx=1,sy=1,sz=1]=transforms[i];
      dummy.position.set(Lx(x),y,Lz(z));
      dummy.rotation.order="YXZ";
      dummy.rotation.set(rx,ry,rz);
      dummy.scale.set(sx,sy,sz);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    }
    im.instanceMatrix.needsUpdate=true;
    parent.add(im);
    return im;
  }

  function spanBox(grp,m,x0,y0,z0,x1,y1,z1,w,h){
    const dx=x1-x0,dy=y1-y0,dz=z1-z0;
    const len=Math.hypot(dx,dy,dz);
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,len),m);
    mesh.position.set(Lx((x0+x1)/2),(y0+y1)/2,Lz((z0+z1)/2));
    mesh.rotation.order="YXZ";
    mesh.rotation.set(-Math.atan2(dy,Math.hypot(dx,dz)),Math.atan2(dx,dz),0);
    grp.add(mesh);
    return mesh;
  }

  const nightGroup=new T.Group();
  nightGroup.name="midlevels-escalator_night_accents";
  nightGroup.visible=false;
  body.add(nightGroup);

  function build(viaductSpans,pierCoords){
    // =======================================================================
    // 1. BLENDER SCULPT #1: BARREL-VAULT CANOPY ARCH RIBS (mleCanopyArch)
    // =======================================================================
    const archGeo=window.mleCanopyArch(T);
    const archCentral=[], archSoho=[], archMid=[];
    for(const [x0,y0,z0,x1,y1,z1,kind,zone,ref] of viaductSpans){
      if(kind==="cross") continue;
      const dx=x1-x0,dy=y1-y0,dz=z1-z0,horiz=Math.hypot(dx,dz);
      const yaw=Math.atan2(dx,dz),pitch=-Math.atan2(dy,horiz);
      const isViaduct=(zone==="central")||ref==="15E"||ref==="Caine"||ref==="19E"||ref==="MJct"||ref==="20E"||ref==="21E"||ref==="RobN"||ref==="RobS";
      const sx=isViaduct?1.0:0.68, sy=isViaduct?1.0:0.73;
      const nBays=Math.max(2,Math.round(horiz/(isViaduct?3.0:2.8)));
      const bucket=(zone==="soho")?archSoho:((zone==="mid")?archMid:archCentral);
      for(let i=0;i<=nBays;i++){
        const t=i/nBays;
        bucket.push([x0+dx*t,y0+dy*t+2.64,z0+dz*t,pitch,yaw,0,sx,sy,1]);
      }
    }
    buildInstanced(roof,archGeo,ribChampagne,archCentral);
    buildInstanced(roof,archGeo,eavesGreen,archSoho);
    buildInstanced(roof,archGeo,eavesTan,archMid);

    // =======================================================================
    // 2. BLENDER SCULPT #2: FLARED HAMMERHEAD VIADUCT PIERS (mleViaductPier)
    // =======================================================================
    const pierGeo=window.mleViaductPier(T);
    const piersCentral=pierCoords.filter(p=>p[4]!=="mid").map(([px,pyTop,pz,yaw])=>[px,pyTop,pz,0,yaw,0]);
    const piersMid=pierCoords.filter(p=>p[4]==="mid").map(([px,pyTop,pz,yaw])=>[px,pyTop,pz,0,yaw,0]);
    buildInstanced(base,pierGeo,pierTile,piersCentral);
    buildInstanced(base,pierGeo,pierWarm,piersMid);

    // =======================================================================
    // 3. BLENDER SCULPT #3: ESCALATOR BALUSTRADE NEWELS (mleEscalatorNewel)
    // =======================================================================
    const newelTransforms=[];
    function addNewelPair(x,y,z,yaw,faceForward,isWide){
      const rx=-Math.cos(yaw),rz=Math.sin(yaw);
      const nyaw=faceForward?(yaw+Math.PI):yaw;
      const offs=isWide?[-0.34,-1.58]:[-0.62,0.62];
      for(const off of offs) newelTransforms.push([x+rx*off,y+0.02,z+rz*off,0,nyaw,0]);
    }
    for(const [x0,y0,z0,x1,y1,z1,kind,zone,ref] of viaductSpans){
      if(kind!=="travel"&&kind!=="escal") continue;
      const dx=x1-x0,dy=y1-y0,dz=z1-z0,horiz=Math.hypot(dx,dz);
      const yaw=Math.atan2(dx,dz);
      const isWide=(zone==="central")||ref==="15E"||ref==="19E"||ref==="20E"||ref==="21E";
      const tIn=Math.min(0.15,0.65/horiz), tOut=1-tIn;
      addNewelPair(x0+dx*tIn,y0+dy*tIn,z0+dz*tIn,yaw,false,isWide);
      addNewelPair(x0+dx*tOut,y0+dy*tOut,z0+dz*tOut,yaw,true,isWide);
    }
    buildInstanced(body,window.mleEscalatorNewel(T),steelSatin,newelTransforms);

    // =======================================================================
    // 4. BLENDER SCULPT #4: CURVED STAIRCASE EXIT HOOD BAYS (mleStairHood)
    // =======================================================================
    const stairHoodGeo=window.mleStairHood(T);
    const hoodCentral=[], hoodSoho=[], hoodMid=[];
    function addStairHoods(bucket,x0,y0,z0,x1,y1,z1,count){
      const horiz=Math.hypot(x1-x0,z1-z0), yaw=Math.atan2(x1-x0,z1-z0), pitch=-Math.atan2(y1-y0,horiz);
      for(let i=0;i<count;i++){
        const t=(i+0.5)/count;
        bucket.push([x0+(x1-x0)*t,y0+(y1-y0)*t,z0+(z1-z0)*t,pitch,yaw,0]);
      }
    }
    addStairHoods(hoodCentral,  3.6, 5.50+2.30, 109.2,  4.2, gY(96.5)+2.48,  96.5, 4);  // 100QRC/Stanley St stair
    addStairHoods(hoodCentral, -3.6, 9.05+2.30,  36.8, -3.6, gY(23.5)+2.48,  23.5, 6);  // Wellington St stair
    addStairHoods(hoodCentral, -2.6,14.80+2.30, -30.5, -5.2, gY(-23.0)+2.48,-21.8, 4);  // Lyndhurst Terrace stair
    addStairHoods(hoodSoho,    -9.8,74.80+2.30,-274.2,-13.5, gY(-263.0)+2.48,-263.0,4); // Caine Rd stair
    addStairHoods(hoodMid,    -16.5,119.40+2.30,-502.5, 3.2, gY(-502.0)+2.48,-501.5,7); // Cascading Robinson Rd stone-wall stair!
    buildInstanced(roof,stairHoodGeo,ribChampagne,hoodCentral);
    buildInstanced(roof,stairHoodGeo,eavesGreen,hoodSoho);
    buildInstanced(roof,stairHoodGeo,eavesTan,hoodMid);

    // =======================================================================
    // 5. BLENDER SCULPT #5: 14 OFFICIAL HK DOUBLE-ARROW STREET SIGNS (mleStreetSignPost)
    // =======================================================================
    const streetSigns=[
      [  6.20, 111.20,  0.00, "Queen's Road Central","皇 后 大 道 中","100-118","80-98"  ],
      [  4.90,  77.80, -0.15, "Stanley Street",      "士 丹 利 街",   "50-74",  "33-49"  ],
      [  4.45,  48.10, -0.35, "Cochrane Street",     "閣 麟 街",      "43-37",  "17-13"  ],
      [ -8.25,  46.60,  3.02, "Wellington Street",   "威 靈 頓 街",   "98-114", "75-89"  ],
      [  6.60, -29.80,  1.57, "Gage Street",         "結 志 街",      "2-24",   "1-19"   ],
      [  1.55, -39.20,  2.88, "Lyndhurst Terrace",   "擺 花 街",      "60-44",  "38-2"   ],
      [-14.50, -96.50, -0.30, "Hollywood Road",      "荷 李 活 道",   "32-58",  "15-39"  ],
      [ -9.40,-130.00,  1.57, "Shelley Street",      "些 利 街",      "1-19",   "2-20"   ],
      [ -9.40,-165.50,  3.10, "Staunton Street",     "士 丹 頓 街",   "18-36",  "15-33"  ],
      [ -1.40,-231.50,  3.08, "Elgin Street",        "依 利 近 街",   "28-52",  "25-47"  ],
      [-12.00,-266.00,  0.10, "Caine Road",          "堅 道",         "38-68",  "41-71"  ],
      [ -8.80,-410.00,  3.10, "Mosque Street",       "摩 羅 廟 街",   "10-34",  "9-31"   ],
      [  8.50,-496.50,  0.02, "Robinson Road",       "羅 便 臣 道",   "21-55",  "18-50"  ],
      [-28.50,-560.50,  3.08, "Conduit Road",        "干 德 道",      "18-38",  "15-35"  ],
    ];
    buildInstanced(body,window.mleStreetSignPost(T),steelSatin,streetSigns.map(([x,z,ry])=>[x,Math.max(0.25,gY(z)+0.13),z,0,ry,0]));
    for(const [x,z,ry,en,zh,nL,nR] of streetSigns){
      const sy=Math.max(0.25,gY(z)+0.13)+2.28, ox=Math.sin(ry)*0.022, oz=Math.cos(ry)*0.022;
      const paintSign=(c,w,h)=>{
        c.fillStyle="#181b1e";c.fillRect(0,0,w,h);
        c.fillStyle="#f4f2eb";
        c.beginPath();c.moveTo(42,10);c.lineTo(w-42,10);c.lineTo(w-8,h/2);c.lineTo(w-42,h-10);
        c.lineTo(42,h-10);c.lineTo(8,h/2);c.closePath();c.fill();
        c.strokeStyle="#181b1e";c.lineWidth=4;c.stroke();
        c.fillStyle="#14171a";c.textAlign="center";c.textBaseline="middle";
        c.font="700 38px system-ui,sans-serif";c.fillText(en,w/2,h*0.34);
        c.font="700 46px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText(zh,w/2,h*0.72);
        c.font="700 22px system-ui,sans-serif";
        c.textAlign="left";c.fillText(nL,44,h*0.73);
        c.textAlign="right";c.fillText(nR,w-44,h*0.73);
      };
      // Mount crisp official HK hexagonal street plaque on BOTH faces (front +0.022 m & back -0.108 m clear of pole!)
      const bx=-Math.sin(ry)*0.108, bz=-Math.cos(ry)*0.108;
      signPanel(body,1.08,0.32,x+ox,sy,z+oz,ry,paintSign,512,160,0.16,false);
      signPanel(body,1.08,0.32,x+bx,sy,z+bz,ry+Math.PI,paintSign,512,160,0.16,false);
    }

    // =======================================================================
    // 6. BLENDER SCULPT #6: 22 HONG KONG STREET LAMP POSTS (mleLampPost)
    // =======================================================================
    const lampSpecs=[
      [ -7.8, 102.0, 0.0], [  7.2,  84.0, 3.14], [ -7.9,  62.0, 0.0],
      [ -7.9,  45.5, 0.0], [ -7.7,  16.5, 0.0],  [ -7.3,  -4.5, 0.0],
      [ -6.8, -23.5, 0.2], [  7.5,  33.0, 3.14], [  7.8,   4.0, 3.14],
      [ 11.2, -39.8, 1.95],[-24.0, -90.0, 0.5],  [ -9.6,-125.0, 0.0],
      [  0.4,-162.0, 3.14],[ -9.4,-196.0, 0.0],  [  0.6,-230.0, 3.14],
      [-14.0,-268.0, 0.0], [  8.0,-268.0, 3.14], [ -8.8,-335.0, 0.0],
      [  0.4,-385.0, 3.14],[ 14.0,-443.0, 1.57], [ 12.0,-498.0, 0.0],
      [-24.0,-560.0, 1.57],
    ];
    buildInstanced(body,window.mleLampPost(T),steelSatin,lampSpecs.map(([x,z,ry])=>[x,Math.max(0.35,gY(z)+0.13),z,0,ry,0]));
    for(const [x,z,ry] of lampSpecs){
      bBox(body,lampAmber,x+Math.cos(ry)*1.46,Math.max(0.35,gY(z)+0.13)+6.52,z-Math.sin(ry)*1.46,0.34,0.06,0.20);
    }

    // =======================================================================
    // 7. BLENDER SCULPT #7: CONDUIT ROAD TERMINUS PORTAL (mleConduitPortal)
    // =======================================================================
    {
      // Exact top of 23E at (-35.2, 135.0, -558.3), descending toward (-26.6, -530.0)
      const cx=-35.2, cy=135.0, cz=-558.3;
      const dxDown=-26.6-cx, dzDown=-530.0-cz;
      const pYaw=Math.atan2(-dxDown,-dzDown); // Points local -Z (sloping knee) downhill along 23E, local +Z (front brow) uphill toward Conduit Rd!
      const pMesh=new T.Mesh(window.mleConduitPortal(T),eavesTan);
      pMesh.position.set(Lx(cx),cy,Lz(cz));
      pMesh.rotation.y=pYaw;
      body.add(pMesh);
      // Translucent curved polycarbonate skylight cowl & glowing green LED indicator inside Conduit portal
      const cg=new T.Group();cg.position.set(Lx(cx),cy,Lz(cz));cg.rotation.y=pYaw;body.add(cg);
      box(cg,polyRoof,0,3.16,0.06,2.42,0.12,1.10);
      box(cg,innerDark,0,2.50,0.26,0.68,0.26,0.03);
      box(cg,arrowGreen,0,2.50,0.28,0.24,0.18,0.02);
      // Bilingual 23E Highways Dept notice board & Conduit Road Terminus stone gate pillars (18_conduit_2023.jpg!)
      signPanel(cg,0.92,0.62,-1.65,1.65,0.45,0,(c,w,h)=>{
        c.fillStyle="#d8dce0";c.fillRect(0,0,w,h);
        c.strokeStyle="#2a3038";c.lineWidth=4;c.strokeRect(4,4,w-8,h-8);
        c.fillStyle="#182a46";c.fillRect(4,4,w-8,h*0.30);
        c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
        c.font="700 32px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("23E · 干德道終點",w/2,h*0.16);
        c.fillStyle="#1a2028";c.font="700 24px system-ui,sans-serif";c.fillText("CONDUIT ROAD TERMINUS",w/2,h*0.48);
        c.font="600 20px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("中環至半山自動扶手電梯系統",w/2,h*0.76);
      },360,240,0.20,true,true);
      // Stone entrance gate pillars with granite sphere finials beside 23E (18_conduit_2023.jpg!)
      for(const gx of [-2.4,-5.4]){
        box(cg,retainStone,gx,1.25,0.4,0.82,2.50,0.82);
        const sph=new T.Mesh(new T.SphereGeometry(0.28,10,8),granite);
        sph.position.set(gx,2.70,0.4);cg.add(sph);
      }
      // Iconic Conduit Road HK Government magenta & blue fingerpost (18_conduit_2023.jpg!)
      box(cg,darkMetal,-3.4,1.60,1.6,0.09,3.20,0.09);
      const magenta=kit.mat(0xb21e5a,.52,.06);
      box(cg,magenta,-3.4,3.05,1.6,0.28,0.48,0.28);
      signPanel(cg,1.28,0.56,-2.85,2.45,1.62,0.12,(c,w,h)=>{
        c.fillStyle="#b21e5a";c.fillRect(0,0,w,h*0.72);
        c.fillStyle="#1458a8";c.fillRect(0,h*0.72,w,h*0.28);
        c.fillStyle="#ffffff";c.textAlign="left";c.textBaseline="middle";
        c.font="700 24px 'Noto Sans TC','PingFang HK',sans-serif";
        c.fillText("荷南美食區 SoHo →",14,h*0.18);
        c.fillText("荷李活道 Hollywood Rd →",14,h*0.44);
        c.fillText("孫中山紀念館 →",14,h*0.64);
        c.font="700 22px 'Noto Sans TC','PingFang HK',sans-serif";
        c.fillText("中環至半山自動扶梯 →",14,h*0.86);
      },420,200,0.24,true,true);
      // Conduit Road sidewalk granite curb, HK silver tubular pedestrian guardrail & reflective sidewalk bollards (18_conduit_2023.jpg!)
      bBox(ground,granite,-34.5,gY(-562.2)+0.14,-562.2,17.0,0.24,2.8);
      // Tubular stainless guardrail beside 23E queue area (18_conduit_2023.jpg)
      spanBox(body,steelSatin,-42.5,gY(-563.5)+0.98,-563.5,-26.5,gY(-563.5)+0.98,-563.5,0.06,0.06);
      spanBox(body,steelSatin,-42.5,gY(-563.5)+0.52,-563.5,-26.5,gY(-563.5)+0.52,-563.5,0.04,0.04);
      for(let bx=-42.0;bx<=-27.0;bx+=1.5){
        const by=gY(-563.5)+0.12;
        bCyl(body,steelSatin,bx,by,-563.5,bx,by+0.90,-563.5,0.032,8);
      }
      // Signature Hong Kong grey cylindrical pavement bollards with crisp white reflective collar bands
      for(const [px,pz] of [[-31.2,-561.2],[-34.2,-561.8],[-37.2,-562.2],[-40.2,-562.2]]){
        const py=gY(pz)+0.12;
        bCyl(body,granite,px,py,pz,px,py+0.92,pz,0.085,10);
        bCyl(body,whiteTile,px,py+0.72,pz,px,py+0.82,pz,0.089,10);
        bCyl(body,darkMetal,px,py+0.88,pz,px,py+0.94,pz,0.088,10);
      }
    }

    // =======================================================================
    // 8. INSTANCED GUARDRAIL PICKETS, STEPPED TREADS, SOFFIT LIGHTS & CCTV PODS
    // =======================================================================
    const pMats=[], stepMats=[], noseMats=[], soffitMats=[], podMats=[];
    const pushM=(arr,x,y,z,ry=0,sx=1,sy=1,sz=1)=>{
      dummy.position.set(Lx(x),y,Lz(z));
      dummy.rotation.set(0,ry,0);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();
      arr.push(dummy.matrix.clone());
    };
    for(const [x0,y0,z0,x1,y1,z1,kind,zone,ref] of viaductSpans){
      if(kind==="cross") continue;
      const dx=x1-x0,dy=y1-y0,dz=z1-z0,horiz=Math.hypot(dx,dz);
      const ux=dx/horiz,uz=dz/horiz,rx=-uz,rz=ux,yaw=Math.atan2(dx,dz);
      const isViaduct=(zone==="central")||ref==="15E"||ref==="Caine"||ref==="19E"||ref==="MJct"||ref==="20E"||ref==="21E"||ref==="RobN"||ref==="RobS";

      // Vertical guardrail pickets along elevated viaducts
      if(isViaduct){
        const nP=Math.max(4,Math.round(horiz/0.92));
        for(let i=1;i<nP;i++){
          const t=i/nP,px=x0+dx*t,py=y0+dy*t,pz=z0+dz*t;
          pushM(pMats,px+rx*1.90,py+0.64,pz+rz*1.90);
          pushM(pMats,px-rx*1.90,py+0.64,pz-rz*1.90);
          if(kind!=="bridge") pushM(pMats,px-rx*0.02,py+0.64,pz-rz*0.02);
        }
        // Recessed warm square soffit downlights along concrete girder underside
        const nSof=Math.max(1,Math.round(horiz/7.5));
        for(let i=1;i<nSof;i++){
          const t=i/nSof;
          pushM(soffitMats,x0+dx*t,y0+dy*t-0.90,z0+dz*t,yaw);
        }
      }
      // Cylindrical CCTV / speaker pods along central overhead spine
      const nPod=Math.max(1,Math.round(horiz/10.0));
      for(let i=1;i<nPod;i++){
        const t=i/nPod;
        pushM(podMats,x0+dx*t,y0+dy*t+(isViaduct?2.78:2.66),z0+dz*t);
      }
      // Stepped escalator treads & yellow nosing lines on every escalator flight (8E-23E)
      if(kind==="escal"){
        const nSt=Math.max(8,Math.min(28,Math.round(horiz*1.1)));
        const lat=isViaduct?-0.96:0.0;
        for(let i=0;i<nSt;i++){
          const t=(i+0.5)/nSt;
          const sx=x0+dx*t+rx*lat,sy=y0+dy*t+0.24,sz=z0+dz*t+rz*lat;
          pushM(stepMats,sx,sy,sz,yaw);
          pushM(noseMats,sx,sy+0.085,sz,yaw);
        }
      }
    }
    const commitIM=(parent,geo,m,arr)=>{
      if(!arr.length) return;
      const im=new T.InstancedMesh(geo,m,arr.length);
      arr.forEach((mt,i)=>im.setMatrixAt(i,mt));
      im.instanceMatrix.needsUpdate=true;
      parent.add(im);
    };
    commitIM(body,new T.BoxGeometry(0.032,0.88,0.032),railBronze,pMats);
    commitIM(body,new T.BoxGeometry(1.04,0.16,0.42),deckSteel,stepMats);
    commitIM(body,new T.BoxGeometry(1.02,0.025,0.05),yellowSafety,noseMats);
    commitIM(body,new T.BoxGeometry(0.32,0.04,0.32),soffitGlow,soffitMats);
    commitIM(roof,new T.CylinderGeometry(0.085,0.085,0.18,8),steelSatin,podMats);

    // Yellow hatched keep-clear safety plates at major entries & SoHo crosswalks + Conduit Rd terminus!
    const hatchTex=hk.canvas(256,128,(c,w,h)=>{
      c.fillStyle="#988676";c.fillRect(0,0,w,h);
      c.strokeStyle="#e5b828";c.lineWidth=10;c.strokeRect(8,8,w-16,h-16);
      for(let x=-h;x<w+h;x+=36){
        c.beginPath();c.moveTo(x,8);c.lineTo(x+h-16,h-8);c.stroke();
        c.beginPath();c.moveTo(x+h-16,8);c.lineTo(x,h-8);c.stroke();
      }
    });
    const hatchMat=new T.MeshStandardMaterial({map:hatchTex,roughness:0.84});
    for(const [ex,ey,ez,ry,sw,sd,onSlope] of [
      [  0.0,  5.66, 109.6, 0,    3.6, 2.2, false], // 100QRC atrium entry
      [ -0.2,  9.09,  38.6, 0,    3.3, 1.8, false], // Wellington St entry
      [ -0.2, 14.84, -31.4, 0,    3.3, 1.8, false], // Lyndhurst Terrace landing
      [-11.8, 15.12, -44.4, 0.65, 3.3, 1.8, false], // Upper Cochrane entry
      [ -5.1,  0.0, -165.0, 0,    2.6, 1.9, true ], // Staunton St crosswalk landing (tilted flush!)
      [ -6.7,  0.0, -230.2, 0,    2.6, 1.9, true ], // Elgin St crosswalk landing (tilted flush!)
      [ -1.5,  0.0, -409.5, 0,    2.6, 1.9, true ], // Mosque St crosswalk landing (tilted flush!)
      [-35.8,  0.0, -560.2, 0.28, 2.8, 2.2, true ], // Conduit Rd Terminus 23E pad (tilted flush!)
    ]){
      const m=new T.Mesh(new T.PlaneGeometry(sw,sd),hatchMat);
      const yPos=onSlope?(gY(ez)+0.12):ey;
      const slopeTilt=onSlope?Math.atan2(gY(ez-sd*0.5)-gY(ez+sd*0.5),sd):0;
      m.rotation.order="YXZ";
      m.rotation.set(-Math.PI/2+slopeTilt,ry,0);
      m.position.set(Lx(ex),yPos,Lz(ez));body.add(m);
    }

    // Hanging LED green UP arrow indicator boxes across the full 800 m route
    function addLedBox(x,y,z,rotY){
      const g=new T.Group();g.position.set(Lx(x),y,Lz(z));g.rotation.y=rotY;body.add(g);
      box(g,steelSatin,0,0,0,0.88,0.44,0.16);
      box(g,innerDark,0,0,0.075,0.78,0.34,0.03);
      box(g,arrowGreen,-0.16,0,0.095,0.22,0.24,0.02);
      tube(g,steelSatin,-0.28,0.47,0,0.018,0.50,0.018,6);
      tube(g,steelSatin, 0.28,0.47,0,0.018,0.50,0.018,6);
    }
    addLedBox( -0.9,  5.55+2.18, 108.8, 0);
    addLedBox( -0.95, 9.05+2.18,  37.5, 0);
    addLedBox( -0.95,12.05+2.18,   2.5, 0);
    addLedBox(-12.6, 15.18+2.18, -45.2, 0.65);
    addLedBox( -5.1, 43.50+2.05,-167.8, 0);
    addLedBox( -6.7, 62.50+2.05,-233.2, 0);
    addLedBox( -0.7,101.40+2.05,-413.0, -0.5);
    addLedBox(-19.6,119.50+2.05,-506.2, 0.28);

    // Overhead system title headers (100QRC arrival, Wellington St, Hollywood Rd, Caine Rd, Robinson Rd!)
    signPanel(body,3.8,0.56,0.0,5.62+2.56,111.8,0,(c,w,h)=>{
      c.fillStyle="#24384e";c.fillRect(0,0,w,h);
      c.fillStyle="#c83044";c.fillRect(0,h-14,w,14);
      c.fillStyle="#f7f6f0";c.textAlign="center";c.textBaseline="middle";
      c.font="700 44px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("中環至半山自動扶手電梯系統",w/2,h*0.36);
      c.font="700 28px system-ui,sans-serif";c.fillText("CENTRAL – MID-LEVELS ESCALATOR · 100QRC",w/2,h*0.72);
    },680,120,0.28,true);
    signPanel(body,3.55,0.52,0.0,9.05+2.54,47.0,0,(c,w,h)=>{
      c.fillStyle="#24384e";c.fillRect(0,0,w,h);
      c.fillStyle="#c83044";c.fillRect(0,h-14,w,14);
      c.fillStyle="#f7f6f0";c.textAlign="center";c.textBaseline="middle";
      c.font="700 44px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("中環至半山自動扶手電梯系統",w/2,h*0.36);
      c.font="700 28px system-ui,sans-serif";c.fillText("CENTRAL – MID-LEVELS ESCALATOR",w/2,h*0.72);
    },640,120,0.26,true);
    signPanel(body,1.55,0.44,0.0,deckYMain(18.0)+2.25,18.0,0,(c,w,h)=>{
      c.fillStyle="#f2f3f0";c.fillRect(0,0,w,h);
      c.strokeStyle="#2c3238";c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#182028";c.textAlign="center";c.textBaseline="middle";
      c.font="700 32px system-ui,sans-serif";c.fillText("STEEP GRADIENT · HOLD THE HANDRAIL",w/2,h*0.35);
      c.font="700 38px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("小心斜路 · 緊握扶手",w/2,h*0.72);
    },512,140,0.20,true);
    // Maroon overhead directional signs at Hollywood Rd & Robinson Rd
    signPanel(body,1.8,0.62,-20.0,24.6+2.20,-92.5,0.95,(c,w,h)=>{
      c.fillStyle="#9e2a56";c.fillRect(0,0,w,h);c.strokeStyle="#fff";c.lineWidth=3;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";
      c.font="700 34px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("荷李活道 · 蘇豪區 · 大館",w/2,h*0.35);
      c.font="600 24px system-ui,sans-serif";c.fillText("Hollywood Rd · SoHo · Tai Kwun",w/2,h*0.72);
    },480,160,0.28,true);
    signPanel(body,1.8,0.62,-3.0,119.2+2.20,-506.4,1.50,(c,w,h)=>{
      c.fillStyle="#9e2a56";c.fillRect(0,0,w,h);c.strokeStyle="#fff";c.lineWidth=3;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";
      c.font="700 34px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("↑ 干德道  Conduit Road",w/2,h*0.36);
      c.font="600 24px system-ui,sans-serif";c.fillText("羅便臣道  Robinson Road ↓",w/2,h*0.74);
    },480,160,0.28,true);

    // =======================================================================
    // 9. MTR FARE SAVER KIOSK (港鐵特惠站) & LYNDHURST DIRECTIONAL SIGNS
    // =======================================================================
    {
      const kx=-4.35,ky=14.95,kz=-37.15,kry=0.72;
      const kg=new T.Group();kg.position.set(Lx(kx),ky,Lz(kz));kg.rotation.y=kry;body.add(kg);
      box(kg,steelSatin,0,0.94,0,0.58,1.88,0.26);
      box(kg,darkMetal,0,1.72,0.01,0.58,0.34,0.27);
      box(kg,yellowSafety,-0.30,0.94,0.02,0.05,1.86,0.24);
      box(kg,yellowSafety, 0.30,0.94,0.02,0.05,1.86,0.24);
      box(kg,darkMetal,0,0.72,0.20,0.38,0.28,0.24);
      const pad=new T.Mesh(new T.BoxGeometry(0.24,0.05,0.18),yellowSafety);
      pad.position.set(0,0.88,0.22);pad.rotation.x=0.35;kg.add(pad);
      signPanel(kg,0.52,1.76,0,0.98,0.165,0,(c,w,h)=>{
        c.fillStyle="#d8dce0";c.fillRect(0,0,w,h);
        c.fillStyle="#182a46";c.fillRect(0,0,w,h*0.18);
        c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
        c.font="700 42px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("港鐵特惠站",w/2,h*0.075);
        c.font="700 28px system-ui,sans-serif";c.fillText("MTR Fare Saver",w/2,h*0.142);
        c.fillStyle="#1e88d8";c.fillRect(24,h*0.23,w-48,h*0.26);
        c.fillStyle="#ffffff";
        c.font="700 54px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("拍一拍",w/2,h*0.32);
        c.font="700 48px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("即慳 $2",w/2,h*0.42);
        c.fillStyle="#ffffff";c.fillRect(24,h*0.54,w-48,h*0.20);
        c.fillStyle="#222";c.font="600 20px system-ui,sans-serif";c.fillText("Tap Adult Octopus Card",w/2,h*0.60);
        c.fillStyle="#d82028";c.font="700 44px system-ui,sans-serif";c.fillText("↓",w/2,h*0.68);
      },256,768,0.34,false,true);
      signPanel(body,1.38,0.72,-7.6,15.00+2.18,-40.2,0.68,(c,w,h)=>{
        c.fillStyle="#9e2a56";c.fillRect(0,0,w,h);c.strokeStyle="#ffffff";c.lineWidth=3;c.strokeRect(4,4,w-8,h-8);
        c.fillStyle="#ffffff";c.textAlign="left";c.textBaseline="middle";
        const rows=[["← 孫中山紀念館","Dr Sun Yat-sen Museum"],["← 半山","Mid-Levels"],["← 荷南美食區","SoHo"],["← 荷李活道 (古董街)","Hollywood Rd (Antique St)"]];
        rows.forEach(([zh,en],i)=>{
          const ry=h*(0.14+i*0.24);
          if(i>0){c.fillStyle="rgba(255,255,255,0.35)";c.fillRect(10,ry-h*0.12,w-20,2);}
          c.fillStyle="#ffffff";c.font="700 26px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText(zh,18,ry-10);
          c.font="600 20px system-ui,sans-serif";c.fillText(en,46,ry+15);
        });
      },420,240,0.28,true);
      bCyl(body,steelSatin,-7.9,17.54,-39.9,-7.9,18.05,-39.9,0.018,6);
      bCyl(body,steelSatin,-7.3,17.54,-40.5,-7.3,18.05,-40.5,0.018,6);
    }

    // Hanging terracotta flower baskets along Lyndhurst Terrace footbridge eaves
    const terraPot=kit.mat(0x9a5436,.84,.02);
    for(const t of [0.16,0.34,0.52,0.70,0.86]){
      const bx=-11.95*t,by=14.80+0.28*t+2.10,bz=-30.85+(-44.84+30.85)*t;
      for(const side of [-1,1]){
        const px=bx+side*1.52,pz=bz-side*1.12;
        bCyl(body,steelSatin,px,by+0.08,pz,px,by+0.44,pz,0.012,6);
        bCyl(body,terraPot,px,by-0.14,pz,px,by+0.04,pz,0.18,10);
        const bush=new T.Mesh(new T.SphereGeometry(0.24,8,6),leafLight);
        bush.scale.set(1.1,0.68,1.1);bush.position.set(Lx(px),by+0.08,Lz(pz));body.add(bush);
      }
    }
    // Lyndhurst Terrace magenta pedestrian fingerpost
    {
      const fx=-0.8,fy=gY(-32.0)+0.14,fz=-32.0;
      bCyl(body,darkMetal,fx,fy,fz,fx,fy+3.15,fz,0.055,10);
      const magenta=kit.mat(0xb21e5a,.52,.06);
      bBox(body,magenta,fx,fy+2.95,fz,0.28,0.48,0.28);
      signPanel(body,1.18,0.24,fx+0.42,fy+2.58,fz+0.02,0.25,(c,w,h)=>{
        c.fillStyle="#b21e5a";c.fillRect(0,0,w,h);c.fillStyle="#ffffff";c.textAlign="left";c.textBaseline="middle";
        c.font="700 30px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("← 大館 (中區警署建築群)",16,h*0.36);
        c.font="600 22px system-ui,sans-serif";c.fillText("Tai Kwun",46,h*0.74);
      },420,96,0.22,true);
      signPanel(body,1.10,0.24,fx+0.38,fy+2.26,fz+0.02,0.25,(c,w,h)=>{
        c.fillStyle="#b21e5a";c.fillRect(0,0,w,h);c.fillStyle="#ffffff";c.textAlign="left";c.textBaseline="middle";
        c.font="700 32px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("← 荷南美食區  SoHo",18,h*0.52);
      },420,96,0.22,true);
    }

    // =======================================================================
    // 10. VERIFIED PERMANENT HK SHOP & HERITAGE SIGNS (QRC -> COCHRANE -> SOHO -> CONDUIT!)
    // =======================================================================
    // 100QRC glass facade branding + Good Spring Company 春回堂藥行 (01_qrc & 04_stanley_2025.jpg!)
    signPanel(body,4.6,0.92,-8.35,gY(104.0)+5.4,104.0,Math.PI/2,(c,w,h)=>{
      c.fillStyle="#182028";c.fillRect(0,0,w,h);c.fillStyle="#52b8d8";c.textAlign="center";c.textBaseline="middle";
      c.font="900 84px system-ui,sans-serif";c.fillText("100QRC",w/2,h*0.52);
    },420,108,0.42);
    signPanel(body,4.8,1.10,-6.05,gY(67.0)+4.05,67.0,Math.PI/2,(c,w,h)=>{
      c.fillStyle="#5e2418";c.fillRect(0,0,w,h);c.strokeStyle="#d6ad52";c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);
      c.fillStyle="#e6be58";c.textAlign="center";c.textBaseline="middle";
      c.font="700 72px 'Noto Serif TC','Songti TC',serif";c.fillText("行 藥 堂 回 春",w/2,h*0.42);
      c.font="italic 600 24px Georgia,serif";c.fillText("Good Spring Company Limited",w/2,h*0.80);
    },512,130,0.26);

    // SER WONG FUN RESTAURANT 蛇王芬飯店 (30 Cochrane St)
    {
      const y0=gY(4.8);
      signPanel(body,4.15,3.25,-9.135,y0+1.82,4.8,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#2e1e12";c.fillRect(0,0,w,h);
        const grd=c.createLinearGradient(0,0,0,h);
        grd.addColorStop(0,"#5a3b20");grd.addColorStop(0.5,"#c88a42");grd.addColorStop(1,"#3a2414");
        c.fillStyle=grd;c.fillRect(24,24,w-48,h-48);
        c.fillStyle="#2a190e";
        c.fillRect(0,0,w,26);c.fillRect(0,h-26,w,26);c.fillRect(0,0,26,h);c.fillRect(w-26,0,26,h);
        c.fillRect(w*0.36,0,18,h);c.fillRect(w*0.72,0,18,h);c.fillRect(0,h*0.56,w,16);
        c.fillStyle="#ffe49e";
        for(const lx of [0.18,0.54,0.86]){c.beginPath();c.arc(w*lx,h*0.20,16,0,Math.PI*2);c.fill();}
        c.fillStyle="#f4ead0";
        for(let i=0;i<5;i++){c.fillRect(w*0.40+i*28,h*0.62,22,42);c.fillRect(w*0.75+i*22,h*0.62,18,40);}
      },512,384,0.44);
      signPanel(body,4.35,0.88,-8.92,y0+3.55,4.8,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#24150d";c.fillRect(0,0,w,h);c.strokeStyle="#c99e42";c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);
        c.fillStyle="#e2ba52";c.textAlign="center";c.textBaseline="middle";
        c.font="700 84px 'Noto Serif TC','Songti TC',serif";c.fillText("店 飯 芬 王 蛇",w/2,h*0.52);
      },640,140,0.28);
      for(const lz of [3.2,4.0,4.8,5.6,6.4]){
        const lan=new T.Mesh(new T.SphereGeometry(0.16,10,8),lanternGlow);
        lan.scale.set(1,1.15,1);lan.position.set(Lx(-8.65),y0+2.92,Lz(lz));body.add(lan);
      }
      const sx=-7.45,sy=y0+5.75,sz=5.2;
      bBox(body,steelSatin,-8.35,sy+0.88,sz,1.8,0.04,0.04);
      bBox(body,steelSatin,-8.35,sy-0.88,sz,1.8,0.04,0.04);
      bBox(body,whiteTile,sx,sy,sz,2.05,1.82,0.14);
      const paintSWF=(c,w,h)=>{
        c.fillStyle="#f4f6f2";c.fillRect(0,0,w,h);c.strokeStyle="#1d6e42";c.lineWidth=14;c.strokeRect(10,10,w-20,h-20);
        c.textAlign="center";c.textBaseline="middle";
        c.fillStyle="#c82026";c.font="700 104px 'Noto Serif TC','PingFang HK',serif";c.fillText("蛇王芬",w/2,h*0.30);
        c.fillStyle="#18663a";c.font="700 66px 'Noto Serif TC','PingFang HK',serif";c.fillText("蛇羹專家",w/2,h*0.62);
        c.fillStyle="#1d442e";c.font="700 36px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("燉品靚湯  晚飯小菜",w/2,h*0.84);
      };
      signPanel(body,2.02,1.78,sx,sy,sz+0.085,0,paintSWF,384,340,0.34);
      signPanel(body,2.02,1.78,sx,sy,sz-0.085,Math.PI,paintSWF,384,340,0.34);
    }

    // 18 COCHRANE ST (Alice PIZZA + Fox Optical + Kam Bong) & ZEROONE & JADE CENTRE
    {
      const y0=gY(49.5);
      const paintAlice=(c,w,h)=>{
        c.fillStyle="#a87948";c.fillRect(0,0,w,h);c.fillStyle="#8a5e32";for(let x=0;x<w;x+=14)c.fillRect(x,0,4,h);
        c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
        c.font="italic 700 64px Georgia,serif";c.fillText("Alice  PIZZA",w*0.42,h*0.52);
        c.font="700 30px system-ui,sans-serif";c.fillText("ROME 1989",w*0.84,h*0.54);
      };
      signPanel(body,4.75,0.88,-11.0,y0+3.95,47.28,Math.PI,paintAlice,512,110,0.30);
      signPanel(body,4.75,0.88,-8.48,y0+3.95,50.1,Math.PI/2,paintAlice,512,110,0.30);
      signPanel(body,0.72,0.72,-8.47,y0+5.35,47.8,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#669462";c.fillRect(0,0,w,h);c.fillStyle="#f2d67c";c.textAlign="center";c.textBaseline="middle";
        c.font="700 64px system-ui,sans-serif";c.fillText("18",w/2,h/2);
      },128,128,0.12);
      signPanel(body,3.15,0.88,-15.2,y0+3.65,47.28,Math.PI,(c,w,h)=>{
        c.fillStyle="#16181c";c.fillRect(0,0,w,h);c.fillStyle="#f4f4f0";c.textAlign="center";c.textBaseline="middle";
        c.font="700 44px 'Noto Serif TC','PingFang HK',serif";c.fillText("霍 士 眼 鏡",w/2,h*0.36);
        c.font="600 22px system-ui,sans-serif";c.fillText("FOX OPTICAL CO., LTD.",w/2,h*0.74);
      },420,120,0.24);
      signPanel(body,2.65,0.88,-18.35,y0+3.65,47.28,Math.PI,(c,w,h)=>{
        c.fillStyle="#18362a";c.fillRect(0,0,w,h);c.fillStyle="#e2ca88";c.textAlign="center";c.textBaseline="middle";
        c.font="700 44px 'Noto Serif TC','PingFang HK',serif";c.fillText("錦 邦 珠 寶",w/2,h*0.42);
        c.font="600 18px system-ui,sans-serif";c.fillText("KAM BONG JEWELLERY",w/2,h*0.78);
      },380,120,0.20);
      const y83=gY(51.0);
      signPanel(body,3.2,0.72,9.8,y83+4.05,48.68,Math.PI,(c,w,h)=>{
        c.fillStyle="#e6e4de";c.fillRect(0,0,w,h);c.fillStyle="#1a1d20";c.textAlign="center";c.textBaseline="middle";
        c.font="700 56px system-ui,sans-serif";c.fillText("ZEROONE",w/2,h*0.52);
      },384,96,0.22);
      const yJ=gY(27.5);
      signPanel(body,3.8,0.74,-11.54,yJ+4.65,27.2,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#24282e";c.fillRect(0,0,w,h);c.fillStyle="#e8e6e0";c.textAlign="center";c.textBaseline="middle";
        c.font="700 42px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("翡 翠 中 心",w/2,h*0.38);
        c.font="600 22px system-ui,sans-serif";c.fillText("JADE CENTRE · 98 WELLINGTON ST",w/2,h*0.76);
      },480,110,0.22);
      signPanel(body,4.8,0.82,-18.2,yJ+4.25,35.92,0,(c,w,h)=>{
        c.fillStyle="#8a1e24";c.fillRect(0,0,w,h);c.fillStyle="#f8df8a";c.textAlign="center";c.textBaseline="middle";
        c.font="700 48px 'Noto Serif TC','PingFang HK',serif";c.fillText("沾 仔 記  TSIM CHAI KEE",w/2,h*0.52);
      },512,96,0.30);
    }

    // LUSH, 7-ELEVEN (Cochrane & SoHo Elgin St!), LINLEE, ONE DIM SUM, THE MOOD, NATURES VILLAGE
    const paint711=(c,w,h)=>{
      c.fillStyle="#ffffff";c.fillRect(0,0,w,h);
      c.fillStyle="#f07820";c.fillRect(0,0,w,h*0.26);
      c.fillStyle="#008250";c.fillRect(0,h*0.36,w,h*0.28);
      c.fillStyle="#d82028";c.fillRect(0,h*0.74,w,h*0.26);
      c.fillStyle="#ffffff";c.fillRect(w*0.38,4,w*0.24,h-8);
      c.fillStyle="#d82028";c.textAlign="center";c.textBaseline="middle";c.font="900 72px system-ui,sans-serif";c.fillText("7",w/2,h*0.36);
      c.fillStyle="#008250";c.font="800 22px system-ui,sans-serif";c.fillText("ELEVEN",w/2,h*0.78);
    };
    const paint711Int=(c,w,h)=>{
      c.fillStyle="#e8f2f8";c.fillRect(0,0,w,h);c.fillStyle="#ffffff";c.fillRect(16,12,w-32,26);
      for(let row=0;row<4;row++){
        const sy=h*0.28+row*48;c.fillStyle="#c8d4dc";c.fillRect(24,sy+32,w-48,10);
        const cols=["#d83838","#3888d8","#38a858","#e8a828","#8848b8"];
        for(let k=0;k<14;k++){c.fillStyle=cols[(k+row)%5];c.fillRect(30+k*32,sy,22,30);}
      }
      c.fillStyle="#505860";c.fillRect(w*0.33,0,10,h);c.fillRect(w*0.66,0,10,h);
    };
    // Soho Square LUSH
    {
      const y0=gY(-21.0);
      const paintLush=(c,w,h)=>{c.fillStyle="#1d2024";c.fillRect(0,0,w,h);c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";c.font="800 84px system-ui,sans-serif";c.fillText("L U S H",w/2,h*0.52);};
      signPanel(body,4.6,1.05,-6.86,y0+4.55,-21.0,Math.PI/2,paintLush,420,110,0.40);
      signPanel(body,4.8,1.05,-13.2,y0+4.55,-25.04,Math.PI,paintLush,420,110,0.40);
      bBox(body,darkMetal,-6.25,y0+7.8,-24.6,1.35,1.25,0.22);
      const paintSpa=(c,w,h)=>{c.fillStyle="#181b1f";c.fillRect(0,0,w,h);c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";c.font="800 54px system-ui,sans-serif";c.fillText("LUSH",w/2,h*0.36);c.font="700 44px system-ui,sans-serif";c.fillText("SPA",w/2,h*0.72);};
      signPanel(body,1.30,1.20,-6.25,y0+7.8,-24.47,0,paintSpa,256,240,0.36);
      signPanel(body,1.30,1.20,-6.25,y0+7.8,-24.73,Math.PI,paintSpa,256,240,0.36);
    }
    // Cochrane St 7-Eleven + Stanley St 7-Eleven + SoHo Elgin St 7-Eleven ("urban:")!
    {
      const y7=gY(-21.5);
      signPanel(body,7.6,0.92,4.76,y7+4.04,-25.6,-Math.PI/2,paint711,512,96,0.52);
      signPanel(body,5.2,0.92,8.35,y7+4.04,-30.52,Math.PI,paint711,420,96,0.52);
      signPanel(body,7.8,3.2,4.84,y7+1.82,-25.6,-Math.PI/2,paint711Int,512,280,0.56);
      // Stanley St 7-Eleven (04_stanley_2025.jpg!)
      const y7s=gY(64.0);
      signPanel(body,5.6,0.88,5.08,y7s+3.95,64.0,-Math.PI/2,paint711,420,96,0.50);
      // SoHo Elgin St 7-Eleven right across from Swatow Church (07_shelley_church_2025.jpg!)
      const y7e=gY(-218.0);
      signPanel(body,8.8,0.92,4.2,y7e+3.95,-225.65,Math.PI,paint711,512,96,0.54);
      signPanel(body,8.4,3.1,4.2,y7e+1.80,-225.58,Math.PI,paint711Int,512,280,0.54);
      signPanel(body,2.8,0.68,7.4,y7e+5.25,-225.62,Math.PI,(c,w,h)=>{
        c.fillStyle="#eeeae3";c.fillRect(0,0,w,h);c.fillStyle="#181c22";c.textAlign="center";c.textBaseline="middle";
        c.font="700 68px system-ui,sans-serif";c.fillText("urban:",w/2,h*0.52);
      },256,84,0.16);
      // Hong Kong Swatow Christian Church plaque (06_shelley_elgin_2023.jpg!)
      signPanel(body,5.2,0.86,-9.66,y7e+4.8,-218.0,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#b87e74";c.fillRect(0,0,w,h);c.strokeStyle="#eeeae3";c.lineWidth=4;c.strokeRect(4,4,w-8,h-8);
        c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";
        c.font="700 42px 'Noto Serif TC','PingFang HK',sans-serif";c.fillText("基督教香港潮人生命堂",w/2,h*0.38);
        c.font="600 22px system-ui,sans-serif";c.fillText("HONG KONG SWATOW CHRISTIAN CHURCH",w/2,h*0.76);
      },560,112,0.22);
      // Jamia Mosque Grade I Heritage plaque (15_jamia_mosque.jpg!)
      const yM=gY(-370.0);
      signPanel(body,4.6,0.84,-7.35,yM+4.4,-370.5,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#245c46";c.fillRect(0,0,w,h);c.strokeStyle="#e0c268";c.lineWidth=5;c.strokeRect(6,6,w-12,h-12);
        c.fillStyle="#f4e6b4";c.textAlign="center";c.textBaseline="middle";
        c.font="700 40px 'Noto Serif TC','PingFang HK',sans-serif";c.fillText("回 教 清 真 禮 拜 總 堂",w/2,h*0.38);
        c.font="700 24px Georgia,serif";c.fillText("JAMIA MOSQUE · EST. 1890",w/2,h*0.76);
      },512,112,0.24);
    }
    // LINLEE + duck + shutter slats + ONE DIM SUM + THE MOOD + NATURES VILLAGE
    {
      const yL=gY(-41.0);
      for(let s=0;s<9;s++) bBox(body,darkMetal,2.48,yL+0.35+s*0.29,-42.5,0.03,0.04,2.44);
      const duckYel=kit.mat(0xf5c828,.42,.04), duckOrng=kit.mat(0xe86c20,.45,.04);
      const duckS=new T.Mesh(new T.SphereGeometry(0.54,12,10),duckYel);duckS.position.set(Lx(5.4),yL+1.95,Lz(-39.68));body.add(duckS);
      const duckH=new T.Mesh(new T.SphereGeometry(0.36,12,10),duckYel);duckH.position.set(Lx(5.4),yL+2.58,Lz(-39.65));body.add(duckH);
      bBox(body,duckOrng,5.4,yL+2.48,-39.28,0.28,0.12,0.22);
      const paintLinlee=(c,w,h)=>{
        c.fillStyle="#5eb348";c.fillRect(0,0,w,h);c.fillStyle="#e9ffdc";c.textAlign="center";c.textBaseline="middle";
        c.font="900 62px system-ui,sans-serif";c.fillText("LINLEE®",w/2,h*0.35);
        c.fillStyle="#ffffff";c.font="700 44px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("〈手打〉檸檬茶",w/2,h*0.74);
      };
      signPanel(body,5.2,1.25,5.4,yL+3.85,-39.68,0,paintLinlee,420,128,0.44);
      signPanel(body,5.2,1.25,2.48,yL+3.85,-42.5,-Math.PI/2,paintLinlee,420,128,0.44);
      signPanel(body,7.4,0.95,13.0,yL+4.05,-40.06,0,(c,w,h)=>{
        c.fillStyle="#dcd6c8";c.fillRect(0,0,w,h);c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";
        c.shadowColor="#ffb850";c.shadowBlur=10;c.font="700 54px system-ui,sans-serif";c.fillText("ONE DIM SUM  一點心",w/2,h*0.52);
      },640,104,0.54);
      const yM=gY(-44.0);
      const g=new T.Group();g.position.set(Lx(-24.6),0,Lz(-45.2));g.rotation.y=-0.58;body.add(g);
      signPanel(g,2.3,0.42,-4.55,yM+3.65,6.84,0,(c,w,h)=>{
        c.fillStyle="#eeeae3";c.fillRect(0,0,w,h);c.fillStyle="#22262c";c.textAlign="center";c.textBaseline="middle";
        c.font="700 44px system-ui,sans-serif";c.fillText("THE MOOD",w/2,h*0.52);
      },320,72,0.22,false,true);
      const y36=gY(-37.0);
      const g2=new T.Group();g2.position.set(Lx(-32.0),0,Lz(-37.4));g2.rotation.y=-0.58;body.add(g2);
      signPanel(g2,5.6,0.72,0,y36+3.85,5.44,0,(c,w,h)=>{
        c.fillStyle="#f4f2ec";c.fillRect(0,0,w,h);c.fillStyle="#28683e";c.textAlign="center";c.textBaseline="middle";
        c.font="700 42px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("樂 健 坊  Natures Village",w/2,h*0.52);
      },480,84,0.26,false,true);
    }

    // Original non-commercial cultural poster frames mid-bay along Cochrane St (AGENTS.md L91 compliant!)
    [
      ["中環街區建築展","CENTRAL HERITAGE WALK","#254b6e","#e8b648", 7],
      ["香港半山步行史","HILLSIDE STEPS 1993","#6e2a38","#f2e6d0", 11],
      ["城中慢步導賞","SOHO ART TRAIL","#2a5a44","#e8d8a8", 15],
      ["舊城中環光影","OLD TOWN CENTRAL","#3a325c","#f0c46c", 19],
    ].forEach(([zh,en,bg,fg,k])=>{
      const pz=37.7-(k+0.5)*(68.55/23),py=deckYMain(pz)+1.74;
      bBox(body,steelSatin,1.90,py,pz,0.05,1.16,0.82);
      bCyl(body,steelSatin,1.90,py+0.58,pz-0.28,1.90,deckYMain(pz)+2.46,pz-0.28,0.015,6);
      bCyl(body,steelSatin,1.90,py+0.58,pz+0.28,1.90,deckYMain(pz)+2.46,pz+0.28,0.015,6);
      const paintPoster=(c,w,h)=>{
        c.fillStyle=bg;c.fillRect(0,0,w,h);c.strokeStyle=fg;c.lineWidth=8;c.strokeRect(14,14,w-28,h-28);
        c.fillStyle=fg;c.textAlign="center";c.textBaseline="middle";
        c.font="700 34px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText(zh,w/2,h*0.36);
        c.font="700 22px system-ui,sans-serif";c.fillText(en,w/2,h*0.64);
      };
      signPanel(body,0.74,1.08,1.865,py,pz,-Math.PI/2,paintPoster,256,360,0.14);
      signPanel(body,0.74,1.08,1.935,py,pz, Math.PI/2,paintPoster,256,360,0.14);
    });

    // =======================================================================
    // 11. UNDER-VIADUCT PLANTERS, ROBINSON RD BANYAN TERRACE, IVY, HYDRANTS, BINS & A/Cs
    // =======================================================================
    const rng=hk.rng(58019);
    const bushGeo=new T.IcosahedronGeometry(0.30,1);
    for(const [pz0,pz1] of [[12.5,21.5],[-2.5,7.5],[-16.5,-7.5]]){
      const pm=(pz0+pz1)/2,plen=pz1-pz0,yLo=gY(pz1),yHi=gY(pz0);
      const wallBot=Math.max(0.0,yLo-0.06),wallTop=yHi+0.68;
      bBox(ground,granite,0.0,(wallBot+wallTop)/2,pm,2.04,wallTop-wallBot,plen);
      bBox(ground,soilDark,0.0,wallTop+0.02,pm,1.80,0.05,plen-0.22);
      const nShrub=Math.max(8,Math.round(plen*1.5));
      for(let i=0;i<nShrub;i++){
        const sz=pz0+0.55+(plen-1.1)*(i/(nShrub-1))+(rng()-0.5)*0.20, sx=(rng()-0.5)*0.82, sy=wallTop+0.16+rng()*0.10;
        const sh=new T.Mesh(bushGeo,(i%2===0)?leafDark:leafLight);
        sh.scale.set(0.68+rng()*0.18,0.52+rng()*0.28,0.68+rng()*0.18);
        sh.rotation.set(rng()*0.3,rng()*Math.PI,rng()*0.3);
        sh.position.set(Lx(sx),sy,Lz(sz));ground.add(sh);
      }
    }
    // Robinson Rd Pocket Rest Terrace banyan tree, wooden benches & stone-wall ivy cascades (12/13_robinson.jpg!)
    {
      const ty=gY(-494.0)+5.65;
      // Banyan tree trunk & multi-lobe organic canopy on Robinson Rd rest terrace
      bCyl(ground,woodSign,23.0,ty, -490.5, 22.8,ty+4.2,-490.5,0.28,10);
      for(const [ox,oy,oz,rx,ry,rz] of [[0,4.8,0,2.6,1.6,2.4],[-1.5,4.2,0.8,1.9,1.3,1.8],[1.4,4.4,-0.7,2.0,1.4,1.9]]){
        const crown=new T.Mesh(new T.IcosahedronGeometry(1.0,1),oy>4.5?leafLight:leafDark);
        crown.scale.set(rx,ry,rz);crown.position.set(Lx(22.8+ox),ty+oy,Lz(-490.5+oz));ground.add(crown);
      }
      // Terrace wooden benches
      for(const bz of [-494.5,-490.0]){
        bBox(ground,woodWarm,17.2,ty+0.44,bz,0.55,0.08,1.85);
        bBox(ground,darkMetal,17.2,ty+0.22,bz-0.65,0.48,0.44,0.08);
        bBox(ground,darkMetal,17.2,ty+0.22,bz+0.65,0.48,0.44,0.08);
      }
      // Lush ivy greenery draped down Robinson Road granite retaining wall (13_robinson_stairs.jpg!)
      for(let i=0;i<16;i++){
        const ix=-34.0+i*3.0+(rng()-0.5)*0.8, iy=gY(-505.0)+3.2+rng()*3.8;
        const iv=new T.Mesh(bushGeo,i%2===0?leafDark:leafLight);
        iv.scale.set(1.6+rng()*0.8,1.2+rng()*0.8,0.45);
        iv.position.set(Lx(ix),iy,Lz(-505.8));ground.add(iv);
      }
    }

    // Classic Hong Kong red fire hydrants & orange round litter bins along full 800 m corridor
    const hydRed=kit.mat(0xc41e26,.46,.14), binOrange=kit.mat(0xe05818,.52,.08);
    for(const [hx,hz] of [[4.2,74.0],[-8.2,37.8],[2.8,-38.6],[11.5,-39.5],[-8.8,-165.0],[-1.8,-231.0],[11.0,-497.0]]){
      const hy=gY(hz)+0.14;
      bCyl(ground,hydRed,hx,hy,hz,hx,hy+0.78,hz,0.14,8);
      bBox(ground,hydRed,hx,hy+0.52,hz,0.40,0.14,0.14);
    }
    for(const [bx,bz] of [[3.9,105.0],[3.9,47.5],[-5.6,22.2],[3.8,-27.5],[-6.6,-25.8],[-8.6,-167.0],[-8.6,-229.0],[16.0,-492.0],[-32.5,-559.5]]){
      const by=gY(bz)+0.14;
      bCyl(ground,binOrange,bx,by,bz,bx,by+0.88,bz,0.22,10);
      bCyl(ground,darkMetal,bx,by+0.88,bz,bx,by+0.96,bz,0.23,10);
    }

    // Road markings & zebra crossings (Wellington St, Cochrane St, Elgin St)
    for(const dz of [39.45,39.68,46.35,46.58]) spanBox(ground,yellowSafety,-23.0,gY(dz)+0.05,dz,16.5,gY(dz)+0.05,dz,0.10,0.02);
    for(const dx of [2.05,2.28,6.95,7.18]) spanBox(ground,yellowSafety,dx,gY(36.0)+0.05,36.0,dx,gY(-26.0)+0.05,-26.0,0.10,0.02);
    for(let i=-3;i<=3;i++) bBox(ground,whiteTile,i*1.15+3.5,gY(43.0)+0.05,43.0,0.52,0.02,2.4);

    // Instanced Hong Kong wall-mounted A/C units on historic Central & SoHo walk-ups
    const acMats=[];
    for(let fl=2;fl<=5;fl++) for(const az of [-15.2,-9.8,-3.5,0.5,4.5,9.5,14.2]) pushM(acMats,-8.85+(az<-6?1.15:0),gY(az)+fl*3.1+1.55,az);
    for(let fl=1;fl<=3;fl++) for(const az of [-28.0,-23.0,-18.0,-14.5]) pushM(acMats,4.62,gY(-21.5)+fl*3.3+1.45,az);
    for(let fl=1;fl<=5;fl++) for(const az of [-180.0,-188.0,-196.0,-242.0,-252.0]) pushM(acMats,-10.0,gY(az)+fl*3.2+1.4,az);
    commitIM(body,new T.BoxGeometry(0.54,0.38,0.48),acWhite,acMats);

    // Rooftop machine penthouses on Central walk-ups
    for(const [rx,rz,ry,rw,rh,rd] of [
      [-15.0, 1.0,gY(1.0)+20.0,4.2,2.6,4.8],[-14.2,14.0,gY(14.0)+18.8,3.0,2.2,3.0],
      [-13.0,-14.0,gY(-14.2)+18.8,3.2,2.2,3.2],[14.5,-22.0,gY(-21.5)+32.7,3.8,2.8,5.2],
      [12.0,-47.0,gY(-41.0)+24.0,4.8,2.8,5.4],[12.8,34.0,gY(34.0)+20.6,4.0,2.4,4.8],
    ]){
      bBox(roof,plasterGrey,rx,ry+rh/2,rz,rw,rh,rd);
      bBox(roof,roofDark,rx,ry+rh+0.06,rz,rw+0.15,0.12,rd+0.15);
    }

    // =======================================================================
    // 12. FULL 800 m NIGHT MODE LUMINOUS CANOPY RIBBON & VIEWER-ONLY LIGHTS
    // =======================================================================
    const nightCanopyWash=kit.mat(0xeef6ff,.2,0,{emissive:0xd8eeff,emissiveIntensity:2.5,transparent:true,opacity:0.62});
    for(const [x0,y0,z0,x1,y1,z1,kind,zone,ref] of viaductSpans){
      if(kind==="cross") continue;
      const isWide=(zone==="central")||ref==="15E"||ref==="Caine"||ref==="19E"||ref==="MJct"||ref==="20E"||ref==="21E"||ref==="RobN"||ref==="RobS";
      spanBox(nightGroup,nightCanopyWash,x0,y0+2.84,z0,x1,y1+2.84,z1,isWide?1.75:1.15,0.05);
    }
    const warmAccent=kit.mat(0xffcf70,.2,0,{emissive:0xffa830,emissiveIntensity:3.0});
    bBox(nightGroup,warmAccent,-8.90,gY(4.8)+4.08,4.8,0.12,0.08,4.5);
    bBox(nightGroup,warmAccent,5.4,gY(-41.0)+4.68,-39.65,5.3,0.10,0.08);
    bBox(nightGroup,warmAccent,4.2,gY(-218.0)+4.45,-225.7,8.8,0.10,0.08);

    // Viewer-only atmospheric point lights along the full 800 m climb (NEVER in mapExterior!)
    if(!hk.atlas){
      for(const [col,inten,dist,lx,ly,lz] of [
        [0xd8eeff, 34, 48,   0.0,  10.0,  80.0], // Lower QRC-Stanley glow
        [0xffd699, 36, 36,  -6.0,  12.0,   4.8], // Ser Wong Fun & Cochrane St warm glow
        [0xffe0a0, 34, 38,  -4.0,  17.0, -36.0], // Lyndhurst Terrace crossing
        [0xd8f4ff, 34, 52,  -6.5,  66.0,-222.0], // SoHo Elgin St & Swatow Church glow
        [0xd8f0ff, 34, 52,  -4.0,  96.0,-370.0], // Upper Shelley St / Jamia Mosque glow
        [0xffe6b8, 38, 56,   4.0, 122.0,-502.0], // Robinson Rd high overpass & stone terrace
        [0xffe8c0, 34, 44, -34.0, 138.0,-556.0], // Conduit Road Terminus 23E glow!
      ]){
        const pt=new T.PointLight(col,inten,dist,1.5);
        pt.position.set(Lx(lx),ly,Lz(lz));
        nightGroup.add(pt);
      }
    }
  }

  return {build,nightGroup};
};
