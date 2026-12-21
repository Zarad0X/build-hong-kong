// 饒宗頤文化館 · Jao Tsung-I Academy (800 Castle Peak Road, Lai Chi Kok, 1910–1924 / revitalized 2014)
// Local metres about [114.14218, 22.33818] with heading = 47.8°:
//   +Z faces 227.8° SW (Castle Peak Road, Lower Zone Art Gallery & Main Entrance steps)
//   -Z faces  47.8° NE (Uphill across Middle Zone F–K & Upper Zone Heritage Lodge A–E)
//   +X faces 137.8° SE (Parallel to Art Gallery, Heritage Hall, Lotus Pond & Old Guard Room Block N)
//   -X faces 317.8° NW (NW Main Entrance monolith & Upper Zone Block E)
// All building footprints calibrated to LandsD 1:1000 surveyed basemap (Z20) + OSM way/186494535.
window.buildJaoTsungI=detail=>{
  const kit=window.makeLandmarkParts("jao-tsung-i",detail);
  const {T,far,hk,pi,glass,metal,mat,emit,box,tube,beam,face,slab,edge,tree,oval,body,base,roof,ground,done}=kit;

  // Material palette calibrated to 2012–2019 multi-angle real photography & LandsD Z19/Z20 imagery:
  const redBrick=mat(0xa8563f,.88,.02);          // Lower Zone exposed English-bond red brick & Atrium inner walls
  const whitePlaster=mat(0xf0ece0,.84,.02);      // Middle & Upper Zone cream-white painted brickwork
  const plasterShade=mat(0xd8d2c4,.86,.02);      // Cornice soffits, shaded mouldings & concrete landings
  const graniteWall=mat(0x7c7668,.92,.02);       // Mossy rough-dressed granite rubble retaining walls
  const graniteLight=mat(0xbab6ac,.84,.02);      // Dressed granite window sills, lintels, steps & curbs
  const concreteMat=mat(0xd0ccc2,.86,.02);       // White concrete external staircases, lift bands & skybridges
  const darkMetal=mat(0x22282a,.50,.32);         // Black iron railings, gutters, downpipes & wrought gates
  const greenWood=mat(0x1f3128,.64,.06);         // Historic dark forest-green timber casements & doors
  const louverWhite=mat(0xebe7dd,.80,.02);       // Crisp white interior louvered shutters behind glazing
  const paleTile=mat(0xc9c0af,.86,.02);          // Lower Zone weathered pale buff-grey Chinese pan-and-roll tiles
  const charcoalTile=mat(0x3a3f44,.82,.04);      // Middle & Upper Zone deep charcoal-slate Chinese tiles
  const ridgeCream=mat(0xe4ddd0,.80,.02);        // Pale roof ridge beam caps (Lower Zone)
  const ridgeDark=mat(0x52575d,.78,.04);         // Charcoal-grey roof ridge caps (Middle/Upper Zones)
  const herringPave=mat(0x5d646b,.90,.02);       // Lower Zone dark grey herringbone brick courtyard
  const slateDark=mat(0x30363c,.72,.08);         // Lotus Pond dark granite coping & statue plinth
  const pondWater=mat(0x1f3632,.14,.18);         // "Light and Shadow" (天光雲影) tranquil reflecting water
  const asphaltMat=mat(0x4b4f54,.92,.02);        // Castle Peak Road asphalt
  const lawnMat=mat(0x4e7438,.95,.01);           // Landscaped courtyard lawn & upper gardens
  const hillGrass=mat(0x3e622d,.96,.01);         // Verdant hillside embankments
  const earthSlope=mat(0x6e6a5e,.95,.01);        // Shotcrete/weathered road bank below Art Gallery
  const warmWood=mat(0x6c482d,.70,.04);          // Courtyard benches, bamboo trellis porch & signage posts
  const bronzeMat=metal(0x5b4430,.40);           // Bronze statue of Professor Jao Tsung-I
  const ochreBoulder=mat(0xb88b54,.90,.02);      // Natural warm ochre-tan courtyard boulders
  const lotusLeaf=mat(0x457534,.82,.02);         // Sculpted lotus leaves & reeds
  const lotusPink=mat(0xe6a5b0,.72,.02);         // Blush-pink lotus blossoms
  const glassMat=glass("windows",0x24333d,.16,18,2.8);
  glassMat.transparent=true;glassMat.opacity=0.34;glassMat.depthWrite=false;
  const skylightGlass=glass("skylight",0x9ec0d2,.26,18,3.2);
  skylightGlass.transparent=true;skylightGlass.opacity=0.42;skylightGlass.depthWrite=false;
  const innerDark=mat(0x1b2024,.94,.02);
  const warmGlow=mat(0xf7dda0,.36,0,{emissive:0xf4be5e,emissiveIntensity:0.55});
  const nightGlowMat=mat(0xfbe2a2,.34,0,{emissive:0xffc862,emissiveIntensity:0.0});
  const pineGreen=mat(0x284b26,.92,.01);         // Norfolk Island pine foliage
  const umbrellaGreen=mat(0x2d5e3a,.86,.02);     // Upper/Middle courtyard café umbrellas
  const whiteSteel=mat(0xeae9e4,.48,.22);        // Skylight Atrium white steel portal frames & handrails

  // Calibrated 3-zone terrace datum elevations (metres above Castle Peak Road Y = 0.00):
  // Verified against LandsD 1:1000 contour lines (20 / 40 / 60 mPD) & lift tower photographs.
  const Y={
    road:0.0,      // Castle Peak Road & drop-off bay (map ground level)
    lower:2.0,     // Lower Zone courtyard (Art Gallery, Heritage Hall, Lotus Pond)
    middle:12.2,   // Middle Zone terrace (Blocks F, G, H, I, J, K, L & Skylight Atrium)
    upper:22.8     // Upper Zone hilltop ridge (Heritage Lodge Blocks A, B, C, D, E)
  };

  // Exact surveyed building registry (LandsD Z20 1:1000 basemap + OSM way/186494535)
  const D2R=pi/180;
  const blocks={
    // Lower Zone (Y = 2.0 m)
    P:{x:  5.92,z: 38.03,L:35.76,W: 7.99,rot:  0.0*D2R},   // 藝術館 The Gallery
    Q:{x:  9.08,z: 25.55,L:19.60,W: 6.40,rot:  0.0*D2R},   // 保育館 Heritage Hall
    W:{x: -6.66,z: 26.20,L: 8.96,W: 3.40,rot: 63.9*D2R},   // 接待處 Reception & Souvenir Corner
    N:{x: 62.24,z: 54.90,L:15.56,W: 4.00,rot: -8.8*D2R},   // N座 / 舊更亭南翼
    // Middle Zone (Y = 12.2 m)
    F:{x:  7.08,z:-36.34,L:30.32,W:12.93,rot: 43.6*D2R},   // F座 展覽館
    G:{x: 17.69,z:-19.87,L:23.40,W:10.50,rot: 43.5*D2R},   // G座 博雅堂
    H:{x: 31.31,z: -5.82,L:23.40,W:10.60,rot: 43.5*D2R},   // H座 餐廳 (悅滿軒/銀杏館)
    I:{x: 45.10,z:  8.44,L:23.40,W:10.50,rot: 43.7*D2R},   // I座 演藝廳
    J:{x: 58.59,z: 22.57,L:23.40,W:10.60,rot: 43.5*D2R},   // J座 修學精舍
    K:{x: 70.60,z: 36.10,L:25.30,W:11.00,rot: 44.5*D2R},   // K座 藝術工房、會議室
    L:{x: 28.38,z:-53.78,L:14.80,W:10.80,rot: 43.6*D2R},   // L座 東翼附樓
    atrium:{x:38.20,z:1.31,L:21.20,W:9.60,rot:43.6*D2R},   // 中庭 Skylight Atrium (between H & I)
    // Upper Zone — 翠雅山房 Heritage Lodge (Y = 22.8 m)
    A:{x:-41.72,z:-69.65,L:24.99,W:10.41,rot:-21.7*D2R},   // A座 琴
    B:{x:-48.43,z:-54.63,L:24.99,W:10.25,rot:-21.7*D2R},   // B座 棋
    C:{x:-54.43,z:-39.33,L:25.06,W:10.32,rot:-21.8*D2R},   // C座 詩 (Main Check-in Lobby)
    D:{x:-60.19,z:-24.48,L:25.07,W:10.50,rot:-21.5*D2R},   // D座 書
    E:{x:-69.19,z: -6.19,L:24.97,W:10.46,rot:-38.5*D2R},   // E座 畫
  };

  // Close-detail helper (only loaded in mapExterior & viewer, ZERO distant leakage!)
  const fine=far?null:window.jaoTsungIDetails(kit,{
    redBrick,whitePlaster,plasterShade,graniteWall,graniteLight,concreteMat,
    darkMetal,greenWood,louverWhite,paleTile,charcoalTile,ridgeCream,ridgeDark,
    herringPave,slateDark,pondWater,asphaltMat,lawnMat,hillGrass,earthSlope,
    warmWood,bronzeMat,ochreBoulder,lotusLeaf,lotusPink,glassMat,warmGlow,
    Y,blocks
  });

  // Night-view interior warm window glow group (hidden in daytime)
  const nightGroup=new T.Group();
  nightGroup.name="jao-tsung-i_night_glow";
  nightGroup.visible=false;
  body.add(nightGroup);

  // ============================================================================
  // GEOMETRY HELPERS FOR ORIENTED PAVILIONS, DOUBLE-PITCHED CHINESE TILE ROOFS,
  // COLONIAL WINDOWS, EXTERNAL STAIRCASES & STEPPED GRANITE TRAILS
  // ============================================================================
  function frame(cx,cz,rot){
    const c=Math.cos(rot),s=Math.sin(rot);
    // Local +u along building length (cos,-sin), +v along width (sin,cos)
    const pt=(u,y,v)=>[cx+u*c+v*s,y,cz-u*s+v*c];
    const put=(g,m,u,y,v,l,h,w)=>box(g,m,...pt(u,y,v),l,h,w,rot);
    const putR=(g,m,u,y,v,l,h,w,dr)=>box(g,m,...pt(u,y,v),l,h,w,rot+dr);
    return {pt,put,putR,c,s,rot};
  }

  // Double-pitched Chinese pan-and-roll tiled roof with gable triangles, overhangs, ridge & gutters
  function pitchedRoof(f,yEaves,L,W,rise,wallMat,tileMat,ridgeMat,overL=0.32,overW=0.48,gableExtra=null){
    const hL=L/2,hW=W/2,oL=hL+overL,oW=hW+overW;
    // Two brick/plaster triangular gable tympanums
    for(const sx of [-1,1]){
      const ux=sx*(hL-0.14);
      const pL=f.pt(ux,yEaves,-hW),pR=f.pt(ux,yEaves,hW),pT=f.pt(ux,yEaves+rise,0);
      face(body,wallMat,pL,pR,pT);
      // Slight inner back face at ux - sx*0.26 so gable walls have clean thickness
      const ux2=sx*(hL-0.01);
      const qL=f.pt(ux2,yEaves,-hW),qR=f.pt(ux2,yEaves,hW),qT=f.pt(ux2,yEaves+rise,0);
      face(body,wallMat,qL,qR,qT);
      // Stepped gable verge coping edge boards (key_10, key_17)
      for(const sv of [-1,1]){
        beam(roof,darkMetal,f.pt(sx*(oL+0.02),yEaves-0.14,sv*oW),f.pt(sx*(oL+0.02),yEaves+rise+0.08,0),0.13,0.16);
      }
      // Sculpted semicircular arched gable vent (Blender jtiaArchVent in close/viewer!)
      if(gableExtra!=="none"){
        const vy=yEaves+rise*0.36;
        const [vx,vyy,vz]=f.pt(sx*(hL+0.02),vy,0);
        const ventRot=f.rot+(sx>0?pi/2:-pi/2);
        const ventMat=gableExtra==="brick"?redBrick:whitePlaster;
        if(fine){
          fine.addArchVent(body,ventMat,vx,vyy,vz,ventRot,W>9?1.08:0.86);
        }else{
          f.put(body,innerDark,sx*(hL+0.05),vy+0.26,0,0.08,0.48,0.88);
        }
        // Dark semicircular recess backing behind louvers
        f.put(body,innerDark,sx*(hL+0.01),vy+0.26,0,0.05,0.42,0.82);
      }
    }
    // Two solid pitched roof slopes (slightly thickened via tilted slabs/faces + eave drop)
    const drop=overW*(rise/hW);
    for(const sv of [-1,1]){
      const a=f.pt(-oL,yEaves-drop,sv*oW);
      const b=f.pt( oL,yEaves-drop,sv*oW);
      const c=f.pt( oL,yEaves+rise+0.08,0);
      const d=f.pt(-oL,yEaves+rise+0.08,0);
      face(roof,tileMat,a,b,c,d);
      // Under-eave soffit face so looking upward under overhanging roof eaves is solid!
      const au=f.pt(-oL,yEaves-drop-0.12,sv*oW);
      const bu=f.pt( oL,yEaves-drop-0.12,sv*oW);
      const cu=f.pt( oL,yEaves-0.06,sv*hW);
      const du=f.pt(-oL,yEaves-0.06,sv*hW);
      face(roof,plasterShade,au,bu,cu,du);
      // Eaves rain gutter + dark fascia strip (key_03, key_07, key_11)
      f.put(roof,darkMetal,0,yEaves-drop-0.04,sv*(oW+0.04),oL*2+0.10,0.16,0.14);
      // Crisp 3D pan-and-roll roof tile ribs in close/viewer (adds tactile Chinese tile silhouette!)
      if(!far){
        const nRibs=Math.round((oL*2)/0.58);
        for(let r=1;r<nRibs;r++){
          const ru=-oL+(oL*2)*r/nRibs;
          beam(roof,tileMat,f.pt(ru,yEaves-drop+0.02,sv*(oW-0.04)),f.pt(ru,yEaves+rise+0.11,0),0.09,0.07);
        }
      }
    }
    // Traditional Chinese raised roof ridge cap
    f.put(roof,ridgeMat,0,yEaves+rise+0.18,0,oL*2+0.12,0.24,0.28);
    f.put(roof,darkMetal,0,yEaves+rise+0.07,0,oL*2+0.08,0.10,0.34);
  }

  // Colonial dark-framed multi-pane casement window with granite sill, white interior louvers & night glow
  function colonialWin(f,u,yBot,vFace,signV,w,h,style="rect"){
    const yc=yBot+h/2,t=signV;
    // Recessed dark cavity + crisp white louvered shutter interior backing (C_78!)
    f.put(body,innerDark,u,yc,vFace+t*0.02,w-0.04,h-0.04,0.05);
    f.put(body,louverWhite,u,yc,vFace+t*0.045,w-0.16,h-0.14,0.025);
    f.put(body,glassMat,u,yc,vFace+t*0.065,w-0.12,h-0.12,0.018);
    f.put(nightGroup,nightGlowMat,u,yc,vFace+t*0.058,w-0.14,h-0.14,0.02);
    // Dark green/charcoal outer frame & muntins
    for(const s of [-1,1]){
      f.put(body,greenWood,u+s*(w/2-0.045),yc,vFace+t*0.075,0.09,h,0.08);
      f.put(body,greenWood,u,yc+s*(h/2-0.045),vFace+t*0.075,w,0.09,0.08);
    }
    f.put(body,greenWood,u,yc,vFace+t*0.078,0.07,h-0.08,0.07);
    if(!far){
      for(const frac of [0.28,0.56,0.78])
        f.put(body,greenWood,u,yBot+h*frac,vFace+t*0.078,w-0.10,0.042,0.06);
    }
    if(style==="brickArch"&&fine){
      // Blender sculpted segmental-arched red-brick voussoir header + dressed granite sill!
      const [wx,wy,wz]=f.pt(u,yBot,vFace);
      fine.addArchWindow(body,wx,wy,wz,f.rot+(t>0?0:pi),w/1.24,h/2.14);
    }else{
      // Dressed grey granite sill + lintel header (key_12, key_16, hl_hero2)
      f.put(body,graniteLight,u,yBot-0.06,vFace+t*0.10,w+0.22,0.11,0.22);
      f.put(body,graniteLight,u,yBot+h+0.08,vFace+t*0.06,w+0.26,0.16,0.14);
    }
  }

  // Heritage double timber door (dark green or white painted)
  function heritageDoor(f,u,yBot,vFace,signV,w,h,doorMat=greenWood,arched=false){
    const yc=yBot+h/2,t=signV;
    f.put(body,doorMat,u,yc,vFace+t*0.04,w,h,0.08);
    f.put(body,darkMetal,u,yc,vFace+t*0.085,0.04,h-0.10,0.03);
    if(arched&&fine){
      const [dx,dy,dz]=f.pt(u,yBot+0.35,vFace);
      fine.addArchWindow(body,dx,dy,dz,f.rot+(t>0?0:pi),w/1.24,(h-0.35)/2.14);
    }else{
      f.put(body,graniteLight,u,yBot+h+0.10,vFace+t*0.07,w+0.28,0.20,0.16);
    }
  }

  // External white concrete staircase & 1/F open landing projecting from gable end (key_16, key_19, hl_hero3!)
  function externalStair(f,endSign,yFloor,h1,L,W){
    const s=endSign; // -1 = west gable end (Middle Zone), +1 = south gable end (Upper Zone)
    const uWall=s*(L/2);
    const uLand=s*(L/2+1.25);
    const vMid=-W*0.12;
    const landW=2.45,landD=2.55;
    // 1/F concrete landing slab + 2 square support columns down to terrace
    f.put(body,concreteMat,uLand,yFloor+h1-0.12,vMid,landD,0.24,landW);
    for(const sv of [-1,1]){
      f.put(body,concreteMat,uLand+s*1.05,yFloor+(h1-0.24)/2,vMid+sv*(landW/2-0.16),0.28,h1-0.24,0.28);
    }
    // 1/F landing doorway into upper floor
    const fEnd=frame(...f.pt(uWall,0,vMid).filter((_,i)=>i!==1),f.rot+(s>0?pi/2:-pi/2));
    fEnd.put(body,greenWood,0,yFloor+h1+1.15,0.04,1.25,2.30,0.08);
    // Landing vertical pale-grey steel balustrade (key_16!)
    const rH=1.08;
    f.put(body,whiteSteel,uLand+s*(landD/2-0.06),yFloor+h1+rH,vMid,0.07,0.07,landW);
    f.put(body,whiteSteel,uLand,yFloor+h1+rH,vMid-landW/2+0.06,landD,0.07,0.07);
    if(!far){
      for(let k=0;k<=8;k++)
        f.put(body,whiteSteel,uLand+s*(landD/2-0.06),yFloor+h1+rH/2,vMid-landW/2+0.10+(landW-0.20)*k/8,0.035,rH,0.035);
      for(let k=0;k<=8;k++)
        f.put(body,whiteSteel,uWall+s*(0.15+2.25*k/8),yFloor+h1+rH/2,vMid-landW/2+0.06,0.035,rH,0.035);
    }else{
      f.put(body,plasterShade,uLand+s*(landD/2-0.06),yFloor+h1+rH/2,vMid,0.06,rH,landW);
    }
    // Inclined concrete flight descending along the gable wall (+v direction from landing)
    const flightLen=4.85;
    const vStart=vMid+landW/2,vEnd=vStart+flightLen;
    const steps=far?6:14;
    for(let i=0;i<steps;i++){
      const t0=i/steps,t1=(i+1)/steps;
      const yy=yFloor+h1*(1-(t0+t1)/2);
      const vv=vStart+flightLen*(t0+t1)/2;
      f.put(body,concreteMat,uLand+s*0.32,yy-0.14,vv,1.35,0.28,flightLen/steps+0.08);
    }
    // Sloped concrete stair stringer & handrail
    beam(body,concreteMat,f.pt(uLand+s*0.95,yFloor+h1-0.25,vStart),f.pt(uLand+s*0.95,yFloor+0.15,vEnd),0.14,0.34);
    beam(body,whiteSteel,f.pt(uLand+s*0.95,yFloor+h1+rH,vStart),f.pt(uLand+s*0.95,yFloor+rH,vEnd),0.06,0.06);
    if(!far){
      for(let k=0;k<=10;k++){
        const fk=k/10;
        f.put(body,whiteSteel,uLand+s*0.95,yFloor+h1*(1-fk)+rH/2,vStart+flightLen*fk,0.035,rH,0.035);
      }
    }
  }

  // ============================================================================
  // 1. LOWER ZONE (下區, Y = 2.0 m): ART GALLERY, HERITAGE HALL, RECEPTION,
  //    LOTUS POND COURTYARD, RED-BRICK LIFT TOWER & OLD GUARD ROOM (BLOCK N)
  // ============================================================================
  const yL=Y.lower;

  // --- 1A. Block P: 藝術館 The Gallery (35.76 × 7.99 m, exposed red brick, pale Chinese tile roof) ---
  {
    const b=blocks.P,f=frame(b.x,b.z,b.rot);
    const H=3.68,rise=1.96;
    // Granite foundation plinth + solid exposed red-brick walls
    f.put(body,graniteLight,0,yL+0.16,0,b.L+0.24,0.32,b.W+0.24);
    f.put(body,redBrick,0,yL+0.32+(H-0.32)/2,0,b.L,H-0.32,b.W);
    pitchedRoof(f,yL+H,b.L,b.W,rise,redBrick,paleTile,ridgeCream,0.36,0.52,"brick");
    // 10 rhythmic bays along BOTH Castle Peak Road (+v) and Lotus Pond Courtyard (-v) (key_06, key_11!)
    const nBays=10,span=b.L-3.4;
    for(let i=0;i<nBays;i++){
      const u=-span/2+span*i/(nBays-1);
      // Courtyard NE face (-v): 7 windows + double white entrance door at bay 2 + 2 windows (key_11!)
      if(i===2) heritageDoor(f,u,yL+0.32,-b.W/2,-1,1.42,2.42,louverWhite,true);
      else colonialWin(f,u,yL+0.94,-b.W/2,-1,1.22,2.08,"brickArch");
      // Castle Peak Road SW face (+v): rhythmic windows + central service door (key_06!)
      if(i===4) heritageDoor(f,u,yL+0.32,b.W/2,1,1.34,2.40,greenWood,true);
      else colonialWin(f,u,yL+0.94,b.W/2,1,1.22,2.08,"brickArch");
    }
    // Black vertical cast-iron rainwater downpipes at quarter points (key_07, key_11!)
    for(const sv of [-1,1])for(const u of [-14.2,-5.0,4.8,14.2])
      tube(body,darkMetal,...f.pt(u,yL+H/2,sv*(b.W/2+0.09)),0.055,H,0.055,8);
    // Both NW & SE Gable ends: [window, dark heritage double door, window] (key_03, key_10, C_02!)
    for(const sx of [-1,1]){
      const fEnd=frame(...f.pt(sx*b.L/2,0,0).filter((_,i)=>i!==1),f.rot+(sx>0?pi/2:-pi/2));
      heritageDoor(fEnd,0,yL+0.32,0,1,1.38,2.40,greenWood,true);
      for(const su of [-2.35,2.35]) colonialWin(fEnd,su,yL+0.94,0,1,1.18,2.02,"brickArch");
    }
    // Historic brick chimney pot rising near NW ridge (key_03, key_06!)
    f.put(roof,darkMetal,-7.2,yL+H+rise+0.48,-0.6,0.52,0.92,0.52);
  }

  // --- 1B. Block Q: 保育館 Heritage Hall (19.6 × 6.4 m, exposed red brick + cast-iron column veranda!) ---
  {
    const b=blocks.Q,f=frame(b.x,b.z,b.rot);
    const H=3.22,rise=1.98,verD=2.15,coreW=b.W-verD; // core = 4.25 m, open front veranda = 2.15 m on +v (courtyard!)
    const coreOff=-verD/2; // shift enclosed brick core north by -1.075 m so front veranda opens onto +v courtyard!
    // Veranda stone deck + enclosed red-brick exhibition block
    f.put(body,graniteLight,0,yL+0.12,0,b.L+0.20,0.24,b.W+0.18);
    f.put(body,redBrick,0,yL+0.24+(H-0.24)/2,coreOff,b.L,H-0.24,coreW);
    // Continuous sweeping pale Chinese tile pitched roof sealing watertight onto front veranda eaves beam!
    pitchedRoof(f,yL+H,b.L,b.W,rise,redBrick,paleTile,ridgeCream,0.32,0.44,"brick");
    // Solid veranda eaves beam & timber fascia sealing cleanly into roof eaves (+v = +b.W/2 - 0.14)
    const vCol=b.W/2-0.16;
    f.put(body,darkMetal,0,yL+3.08,vCol,b.L+0.30,0.30,0.22);
    // 7 open colonnade bays supported by 8 sculpted Blender cast-iron veranda columns (key_07, key_14!)
    const nCol=8;
    for(let i=0;i<nCol;i++){
      const u=-(b.L/2-0.35)+(b.L-0.70)*i/(nCol-1);
      const [cx,cy,cz]=f.pt(u,yL+0.24,vCol);
      if(fine) fine.addVerandaPost(body,cx,cy,cz,f.rot,2.76);
      else tube(body,darkMetal,cx,cy+1.38,cz,0.068,2.76,0.056,10);
    }
    // Courtyard-facing brick wall inside the open veranda: alternating heritage doors & arched windows (key_07!)
    const vWall=coreOff+coreW/2;
    for(let i=0;i<7;i++){
      const u=-7.8+i*2.60;
      if(i%2===0) heritageDoor(f,u,yL+0.24,vWall,1,1.12,2.34,greenWood,true);
      else colonialWin(f,u,yL+0.90,vWall,1,1.18,1.98,"brickArch");
    }
    // Back NE wall windows
    for(let i=0;i<5;i++) colonialWin(f,-6.8+i*3.4,yL+0.92,coreOff-coreW/2,-1,1.16,1.92,"brickArch");
    // SE gable entrance with timber & bamboo sun-trellis awning (key_03, key_11!)
    const fSE=frame(...f.pt(b.L/2,0,coreOff).filter((_,i)=>i!==1),f.rot+pi/2);
    heritageDoor(fSE,-0.8,yL+0.24,0,1,1.15,2.32,greenWood,false);
    heritageDoor(fSE, 1.1,yL+0.24,0,1,1.10,2.32,greenWood,false);
    // Sloped bamboo/timber sun-trellis awning canopy projecting off SE gable (key_03, key_11!)
    for(const sv of [-1.6,1.6]){
      f.put(body,warmWood,b.L/2+1.65,yL+1.26,coreOff+sv,0.09,2.52,0.09);
      beam(body,warmWood,f.pt(b.L/2,yL+2.96,coreOff+sv),f.pt(b.L/2+1.78,yL+2.48,coreOff+sv),0.08,0.08);
    }
    const nSlats=far?4:11;
    for(let s=0;s<nSlats;s++){
      const ft=s/(nSlats-1);
      f.put(body,warmWood,b.L/2+0.12+ft*1.62,yL+2.94-ft*0.46,coreOff,0.07,0.05,3.55);
    }
  }

  // --- 1C. Block W: 接待處 Reception & Souvenir Corner (-6.66, 26.20) + Rear Toilet Annex (4.33, 17.64) ---
  {
    const b=blocks.W,f=frame(b.x,b.z,b.rot);
    f.put(body,graniteLight,0,yL+0.12,0,b.L+0.16,0.24,b.W+0.16);
    f.put(body,redBrick,0,yL+1.72,0,b.L,3.00,b.W);
    pitchedRoof(f,yL+3.22,b.L,b.W,1.35,redBrick,paleTile,ridgeCream,0.24,0.34,"none");
    for(const u of [-2.4,0.0,2.4]) heritageDoor(f,u,yL+0.24,b.W/2,1,1.12,2.24,greenWood,true);
    // Rear toilet/utility annex behind Heritage Hall (LandsD #23)
    const fT=frame(4.33,17.64,42.0*D2R);
    fT.put(body,redBrick,0,yL+1.65,0,7.2,3.3,6.2);
    pitchedRoof(fT,yL+3.3,7.2,6.2,1.45,redBrick,paleTile,ridgeCream,0.22,0.30,"none");
  }

  // --- 1D. Lower-to-Middle Red-Brick Lift Tower & White Concrete Skybridge (LandsD #24, key_03, key_10!) ---
  {
    const fL=frame(14.83,18.14,48.1*D2R);
    const topY=Y.middle+4.2; // rises cleanly past Middle Zone landing at 12.2 m to machine room at 16.4 m!
    const shaftH=topY-yL;
    fL.put(body,redBrick,0,yL+shaftH/2,0,3.65,shaftH,3.45);
    // Iconic horizontal white concrete structural bands wrapping the red-brick lift shaft (key_03, key_10!)
    for(const by of [yL+5.4,yL+10.2,topY-0.28])
      fL.put(body,concreteMat,0,by,0,3.76,0.46,3.56);
    // Lift lobby entrance portal facing Lower Courtyard
    fL.put(body,darkMetal,0,yL+1.22,1.76,1.35,2.44,0.10);
    fL.put(body,glassMat,0,yL+1.22,1.80,1.20,2.30,0.04);
    // White concrete elevated skybridge spanning from Lift Tower top (14.83,18.14) to Middle Zone promenade (22.8,10.5)!
    const br=edge([14.83,18.14],[24.8,8.8]);
    br.panel(body,concreteMat,0,Y.middle-0.28,0,br.w,0.56,2.75);
    for(const side of [-1.28,1.28]){
      br.panel(body,whiteSteel,0,Y.middle+0.55,side,br.w,1.10,0.10);
    }
    // Covered bridge roof canopy
    br.panel(roof,darkMetal,0,Y.middle+2.95,0,br.w+0.4,0.16,2.95);
    for(let k=-2;k<=2;k++)for(const side of [-1.28,1.28])
      br.panel(body,darkMetal,k*br.w/5,Y.middle+1.50,side,0.11,2.85,0.11);
  }

  // --- 1E. Lower Zone Courtyard Paving, Lotus Reflecting Pond (天光雲影) & Drainage Grid (key_07, key_11!) ---
  {
    // Main Lower Zone courtyard herringbone granite slab (enclosing Blocks P, Q, W & SE statue terrace)
    const courtPoly=[[-15.2,44.2],[27.8,44.2],[27.8,22.0],[18.0,16.0],[-12.5,20.5],[-15.2,32.0]];
    slab(ground,herringPave,courtPoly,yL-0.24,0.24);
    // Crisp light-grey slotted drainage channels framing the courtyard squares (key_07, key_11!)
    box(ground,graniteLight,6.0,yL+0.012,33.7,34.0,0.025,0.28);
    box(ground,graniteLight,8.5,yL+0.012,29.1,23.0,0.025,0.26);
    for(const gx of [-1.5,11.0,18.6]) box(ground,graniteLight,gx,yL+0.012,31.4,0.26,0.025,4.8);
    // "天光雲影" Lotus Reflecting Pond (dark granite raised rectangular coping + tranquil water mirror)
    const px=6.2,pz=31.4,pL=5.40,pW=2.55,pH=0.36;
    box(ground,slateDark,px,yL+pH/2,pz-pW/2+0.11,pL,pH,0.22);
    box(ground,slateDark,px,yL+pH/2,pz+pW/2-0.11,pL,pH,0.22);
    box(ground,slateDark,px-pL/2+0.11,yL+pH/2,pz,0.22,pH,pW-0.44);
    box(ground,slateDark,px+pL/2-0.11,yL+pH/2,pz,0.22,pH,pW-0.44);
    box(ground,pondWater,px,yL+pH-0.06,pz,pL-0.42,0.08,pW-0.42);
    // SE Courtyard low white lattice picket fence & green hedge backing Bronze Statue (key_04, key_11, key_14!)
    box(ground,louverWhite,22.8,yL+0.36,31.4,0.10,0.72,11.2);
    box(ground,hillGrass,23.8,yL+0.55,31.4,1.35,1.10,11.0);
    // SE wrought-iron open picket gate & slender black perimeter fence along Castle Peak Rd terrace (key_06, key_11!)
    // Open bars (NOT a solid black wall!) so full red-brick Art Gallery elevation reads cleanly!
    for(const ry of [yL+0.12,yL+1.26]) box(ground,darkMetal,6.2,ry,43.85,37.2,0.05,0.05);
    for(let gx=-12.2;gx<=24.8;gx+=1.48) box(ground,darkMetal,gx,yL+0.68,43.85,0.045,1.22,0.045);
    if(!far){
      for(let gx=-11.8;gx<=24.5;gx+=0.37) box(ground,darkMetal,gx,yL+0.68,43.85,0.02,1.14,0.02);
    }
    // Open wrought-iron SE gate leaves beside Art Gallery SE gable (key_11!)
    for(const ry of [yL+0.14,yL+1.15,yL+2.18]) box(ground,darkMetal,25.2,ry,42.8,3.6,0.06,0.06);
    for(let gx=23.5;gx<=27.0;gx+=0.35) box(ground,darkMetal,gx,yL+1.16,42.8,0.03,2.10,0.03);
  }

  // --- 1F. Old Guard Room (舊更亭, Block N & South Gatehouse, key_09 & LandsD #30/#31) ---
  {
    const b=blocks.N,f=frame(b.x,b.z,b.rot);
    const yN=yL+1.8; // perched on mossy granite rubble retaining wall (key_09!)
    f.put(body,graniteWall,0,yN-1.4,0,b.L+1.2,3.2,b.W+1.2);
    f.put(body,whitePlaster,0,yN+1.65,0,b.L,3.3,b.W);
    pitchedRoof(f,yN+3.3,b.L,b.W,1.25,whitePlaster,paleTile,ridgeCream,0.24,0.34,"none");
    for(let i=-2;i<=2;i++) colonialWin(f,i*2.8,yN+0.85,b.W/2,1,1.10,1.65,"rect");
    // Iconic small red-brick & granite-quoin Old Guard House (LandsD #31, key_09!)
    const fG=frame(40.71,56.00,78.2*D2R);
    fG.put(body,graniteWall,0,1.2,0,5.6,2.4,4.4);
    fG.put(body,redBrick,0,3.65,0,5.1,2.6,4.0);
    for(const sx of [-2.52,2.52])for(const sz of [-1.98,1.98])
      fG.put(body,graniteLight,sx,3.65,sz,0.38,2.6,0.38); // Dressed granite corner quoins (key_09!)
    pitchedRoof(fG,4.95,5.1,4.0,1.15,redBrick,paleTile,ridgeCream,0.20,0.28,"none");
    colonialWin(fG,0,3.15,2.0,1,1.05,1.35,"brickArch");
  }

  // ============================================================================
  // 2. MIDDLE ZONE (中區, Y = 12.2 m): BLOCKS F, G, H, I, J, K, L + SKYLIGHT ATRIUM
  //    + MIDDLE-TO-UPPER LIFT TOWER & SKYBRIDGE
  // ============================================================================
  const yM=Y.middle;

  function buildTwoStoreyWard(blk,yBase,opts={}){
    const {
      wallMat=whitePlaster,
      northMat=wallMat,
      southMat=wallMat,
      stairEnd=-1,     // -1 = west gable (Middle Zone), +1 = south gable (Upper Zone), 0 = none
      nBays=7,
      h0=3.65,h1=3.50,rise=2.65,
      tileMat=charcoalTile
    }=opts;
    const f=frame(blk.x,blk.z,blk.rot);
    const H=h0+h1;
    // Dressed stone plinth + 2-storey structural body
    f.put(body,graniteLight,0,yBase+0.18,0,blk.L+0.20,0.36,blk.W+0.20);
    f.put(body,wallMat,0,yBase+0.36+(H-0.36)/2,0,blk.L,H-0.36,blk.W);
    // Optional distinct exposed red-brick facade skins (e.g. Skylight Atrium facing walls of H & I, key_12!)
    if(southMat!==wallMat){
      f.put(body,southMat,0,yBase+0.36+(H-0.36)/2,blk.W/2+0.02,blk.L-0.08,H-0.36,0.06);
      // White masonry vertical pilasters rhythmically dividing exposed red-brick atrium wall (key_12!)
      for(let i=0;i<=nBays;i++){
        const u=-(blk.L/2-0.45)+(blk.L-0.90)*i/nBays;
        f.put(body,whitePlaster,u,yBase+H/2,blk.W/2+0.07,0.36,H-0.20,0.14);
      }
    }
    if(northMat!==wallMat){
      f.put(body,northMat,0,yBase+0.36+(H-0.36)/2,-blk.W/2-0.02,blk.L-0.08,H-0.36,0.06);
      for(let i=0;i<=nBays;i++){
        const u=-(blk.L/2-0.45)+(blk.L-0.90)*i/nBays;
        f.put(body,whitePlaster,u,yBase+H/2,-blk.W/2-0.07,0.36,H-0.20,0.14);
      }
    }
    // Crisp projecting cornice eaves band + subtle mid-floor belt course
    f.put(body,plasterShade,0,yBase+H-0.12,0,blk.L+0.24,0.24,blk.W+0.24);
    f.put(body,plasterShade,0,yBase+h0,0,blk.L+0.10,0.14,blk.W+0.10);
    // Double-pitched dark charcoal Chinese pan-and-roll tiled roof + semicircular arched gable vents!
    pitchedRoof(f,yBase+H,blk.L,blk.W,rise,wallMat,tileMat,ridgeDark,0.38,0.55,"white");
    // Rhythmic 2-storey multi-pane colonial casement windows along BOTH long elevations
    const span=blk.L-3.8;
    for(let i=0;i<nBays;i++){
      const u=-span/2+span*i/(nBays-1);
      for(const sv of [-1,1]){
        const vFace=sv*(blk.W/2+(sv>0&&southMat!==wallMat||sv<0&&northMat!==wallMat?0.05:0));
        // G/F: central door + flanking tall colonial windows
        if(i===Math.floor(nBays/2)) heritageDoor(f,u,yBase+0.36,vFace,sv,1.35,2.45,greenWood,false);
        else colonialWin(f,u,yBase+0.96,vFace,sv,1.16,1.92,"rect");
        // 1/F: full row of colonial windows
        colonialWin(f,u,yBase+h0+0.86,vFace,sv,1.16,1.86,"rect");
      }
    }
    // Gable end windows (G/F & 1/F flanking the external staircase, key_14, key_18!)
    for(const sx of [-1,1]){
      const fEnd=frame(...f.pt(sx*blk.L/2,0,0).filter((_,i)=>i!==1),f.rot+(sx>0?pi/2:-pi/2));
      for(const su of [-2.4,2.4]){
        colonialWin(fEnd,su,yBase+0.98,0,1,1.12,1.88,"rect");
        colonialWin(fEnd,su,yBase+h0+0.88,0,1,1.12,1.82,"rect");
      }
    }
    // Iconic external white concrete staircase & upper landing (key_16, key_19, hl_hero3!)
    if(stairEnd!==0) externalStair(f,stairEnd,yBase,h0,blk.L,blk.W);
  }

  // Build all 6 Middle Zone main blocks (F–K) + Block L
  buildTwoStoreyWard(blocks.F,yM,{nBays:8,stairEnd:-1,h0:3.75,h1:3.65,rise:2.95});
  buildTwoStoreyWard(blocks.G,yM,{nBays:7,stairEnd:-1});
  // Block H south face (+v) & Block I north face (-v) face into the Skylight Atrium in exposed RED BRICK (key_12!)
  buildTwoStoreyWard(blocks.H,yM,{nBays:7,stairEnd:-1,southMat:redBrick});
  buildTwoStoreyWard(blocks.I,yM,{nBays:7,stairEnd:-1,northMat:redBrick});
  buildTwoStoreyWard(blocks.J,yM,{nBays:7,stairEnd:-1});
  buildTwoStoreyWard(blocks.K,yM,{nBays:7,stairEnd:-1});
  // Block L (east utility/heritage wing behind F) + small K east single-storey pavilion (key_16!)
  buildTwoStoreyWard(blocks.L,yM,{nBays:4,stairEnd:0,h0:3.45,h1:3.30,rise:2.30});
  {
    const fKA=frame(82.0,26.8,44.5*D2R);
    fKA.put(body,whitePlaster,0,yM+1.85,0,7.5,3.7,6.2);
    fKA.put(body,darkMetal,0,yM+3.78,0,7.7,0.16,6.4);
  }

  // --- 2B. Middle Zone Skylight Atrium (中庭, between Block H & Block I, key_12!) ---
  {
    const a=blocks.atrium,f=frame(a.x,a.z,a.rot);
    const roofY=yM+6.85;
    // 7 crisp white painted steel portal frames spanning cleanly between Blocks H & I (key_12!)
    const nFrames=7;
    for(let i=0;i<nFrames;i++){
      const u=-a.L/2+a.L*i/(nFrames-1);
      // Twin portal columns standing neatly along H & I brick walls
      for(const sv of [-1,1]) f.put(body,whiteSteel,u,yM+3.42,sv*(a.W/2-0.25),0.22,6.84,0.22);
      // Horizontal portal girder beam + skylight sub-beams
      f.put(roof,whiteSteel,u,roofY,0,0.24,0.34,a.W-0.16);
      // Subtle pendant cylinder downlights under portal beams (key_12!)
      if(!far){
        for(const sv of [-2.4,0,2.4])
          tube(roof,warmGlow,...f.pt(u,roofY-0.30,sv),0.08,0.24,0.08,8);
      }
    }
    // Longitudinal skylight mullions + luminous translucent glass skylight canopy
    for(const sv of [-3.2,0,3.2]) f.put(roof,whiteSteel,0,roofY+0.14,sv,a.L+0.3,0.18,0.16);
    f.put(roof,skylightGlass,0,roofY+0.26,0,a.L+0.2,0.06,a.W-0.20);
    // Warm night canopy glow inside Skylight Atrium
    f.put(nightGroup,nightGlowMat,0,roofY-0.18,0,a.L-1.0,0.08,a.W-1.2);
    // East covered walkway (`CW` on LandsD Z20!) linking F, G, H & I along the east side
    const cw=edge([19.2,-42.5],[52.5,-2.5]);
    cw.panel(roof,darkMetal,0,yM+3.15,0,cw.w,0.14,2.6);
    for(let k=0;k<=10;k++)
      cw.panel(body,darkMetal,-cw.w/2+cw.w*k/10,yM+1.55,1.15,0.12,3.10,0.12);
  }

  // --- 2C. Middle-to-Upper Lift Tower (west of Block F) & Elevated Skybridge (爬山廊) ---
  {
    const fU=frame(-4.60,-36.93,43.6*D2R);
    const liftH=(Y.upper+3.4)-yM; // rises from Middle Zone 12.2 m to Upper Zone landing 22.8 m + cap 26.2 m
    fU.put(body,whitePlaster,0,yM+liftH/2,0,3.45,liftH,3.25);
    fU.put(body,concreteMat,0,Y.upper+3.35,0,3.65,0.32,3.45);
    // Elevated skybridge (`EW` on LandsD Z20!) reaching continuously from Lift Tower 2 straight into Upper Zone Lift Tower (-40.0,-18.25) with zero gap!
    const ew=edge([-4.60,-36.93],[-40.0,-18.25]);
    ew.panel(body,concreteMat,0,Y.upper-0.30,0,ew.w+0.6,0.60,2.75);
    for(const s of [-1.28,1.28]){
      ew.panel(body,darkMetal,0,Y.upper+1.06,s,ew.w,0.07,0.07);
      ew.panel(body,whiteSteel,0,Y.upper+0.55,s,ew.w,0.05,0.05);
      for(let k=0;k<=14;k++)
        ew.panel(body,darkMetal,-ew.w/2+ew.w*k/14,Y.upper+1.42,s,0.08,2.84,0.08);
    }
    ew.panel(roof,darkMetal,0,Y.upper+2.85,0,ew.w+0.6,0.14,2.95);
    // Solid concrete bridge support piers grounded cleanly all the way down to Y = 0.0 (zero hover!)
    const pierH=Y.upper-0.30;
    box(body,concreteMat,-14.5,pierH/2,-31.7,0.72,pierH,0.72);
    box(body,concreteMat,-26.5,pierH/2,-25.4,0.72,pierH,0.72);
  }

  // ============================================================================
  // 3. UPPER ZONE — 翠雅山房 HERITAGE LODGE (上區, Y = 22.8 m):
  //    FIVE PARALLEL TWO-STOREY WHITE-AND-CHARCOAL PAVILIONS (A, B, C, D, E)
  // ============================================================================
  const yU=Y.upper;
  for(const k of ["A","B","C","D","E"]){
    buildTwoStoreyWard(blocks[k],yU,{
      wallMat:whitePlaster,
      nBays:6,
      stairEnd:1, // South gable external white concrete stairs overlooking hilltop garden (hl_hero3!)
      h0:3.45,h1:3.35,rise:2.55,
      tileMat:k==="C"?paleTile:charcoalTile // Block C displays pale weathered ridge/roof in LandsD ortho!
    });
  }
  // Upper Zone Check-in Pavilion & Reception Annex below C/D (LandsD #18) + Upper Lift Tower (#16 & #04)
  {
    const fR=frame(-44.23,-10.79,53.4*D2R);
    fR.put(body,whitePlaster,0,yU+1.85,0,12.4,3.7,4.5);
    pitchedRoof(fR,yU+3.7,12.4,4.5,1.35,whitePlaster,charcoalTile,ridgeDark,0.22,0.32,"none");
    for(let i=-2;i<=2;i++) colonialWin(fR,i*2.1,yU+0.92,2.25,1,1.10,1.72,"rect");
    // Upper Zone Lift Tower below C/D (LandsD #16), grounded cleanly from Y = 0.0 to roof cap at yU + 3.4 m!
    box(body,whitePlaster,-40.00,(yU+3.4)/2,-18.25,3.2,yU+3.4,3.1);
    box(body,concreteMat,-40.00,yU+3.45,-18.25,3.4,0.28,3.3);
    // Landing deck apron joining skybridge west end & Lift Tower seamlessly onto Upper Zone stone paving
    box(body,concreteMat,-40.0,yU-0.24,-18.25,6.8,0.48,6.0);
    // Small north garden utility pavilion behind D (LandsD #11)
    const fD2=frame(-76.83,-30.43,63.8*D2R);
    fD2.put(body,whitePlaster,0,yU+1.65,0,10.0,3.3,4.8);
    pitchedRoof(fD2,yU+3.3,10.0,4.8,1.25,whitePlaster,charcoalTile,ridgeDark,0.20,0.28,"none");
    // Upper Zone Lift between A & B (LandsD #04)
    box(body,whitePlaster,-33.88,yU+3.8,-55.02,2.6,7.6,2.6);
  }
  // Upper Zone landscaped courtyard café tables & green parasols between Blocks B–C–D (hl_hero2!)
  for(const [ux,uz] of [[-45.0,-62.0],[-51.5,-47.0],[-57.3,-31.8],[-64.2,-15.5]]){
    tube(ground,darkMetal,ux,yU+1.15,uz,0.035,2.30,0.035,8);
    tube(ground,umbrellaGreen,ux,yU+2.28,uz,1.18,0.38,0.12,10);
    tube(ground,warmWood,ux,yU+0.72,uz,0.52,0.06,0.52,10);
  }

  // ============================================================================
  // 4. NATURAL SLOPED HILLSIDE TERRAIN, MOSSY GRANITE RETAINING WALLS,
  //    GROUNDED GRANITE STAIRWAYS & CASTLE PEAK ROAD (scenery: jao-tsung-i_ground)
  // ============================================================================
  // Helper: smooth sloped frustum hillock connecting an upper plateau ring to a wider lower ring!
  // Eliminates unnatural vertical green cake-walls on every hillside elevation step.
  function hillMound(topPoly,botPoly,yBot,yTop,topMat,slopeMat){
    const n=topPoly.length;
    // Top cap triangulated
    const pts=topPoly.map(([x,z])=>new T.Vector2(x,z));
    const hi=topPoly.map(([x,z])=>[x,yTop,z]);
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(pts,[])) face(ground,topMat,hi[c],hi[b],hi[a]);
    // Sloped hillside skirts all around (zero vertical cliffs!)
    for(let i=0;i<n;i++){
      const j=(i+1)%n;
      const b0=[botPoly[i][0],yBot,botPoly[i][1]],b1=[botPoly[j][0],yBot,botPoly[j][1]];
      face(ground,slopeMat,b0,b1,hi[j],hi[i]);
    }
  }

  // Broad base campus turf pad (Y = -0.35..0.0 m) cleanly enclosing all 3 zones & sloped skirts
  const basePoly=[
    [-96,-38],[-64,-94],[44,-92],[92,32],[80,66],[-18,64],[-54,48],[-90,18]
  ];
  slab(ground,hillGrass,basePoly,-0.36,0.36);

  // Castle Peak Road (青山道) asphalt carriageway & concrete sidewalk along SW front (+Z = 45..63)
  slab(ground,asphaltMat,[[-40,49.5],[74,49.5],[74,61.0],[-40,61.0]],0.0,0.05);
  slab(ground,graniteLight,[[-36,44.8],[66,44.8],[66,49.8],[-36,49.8]],0.0,0.10);
  slab(ground,graniteLight,[[-36,60.8],[66,60.8],[66,62.8],[-36,62.8]],0.0,0.10);
  // Sloping embankment & granite retaining plinth rising from Castle Peak Road (Y=0) to Lower Zone (Y=2.0) (key_06!)
  slab(ground,graniteWall,[[-11.8,42.8],[32.0,42.8],[32.0,45.2],[-11.8,45.2]],0.0,2.0);
  face(ground,earthSlope,[-11.8,0.05,47.8],[32.0,0.05,47.8],[32.0,1.98,44.6],[-11.8,1.98,44.6]);
  // Concrete SE roadside retaining wall backing the historic "LAI CHI KOK HOSPITAL / 荔枝角醫院" plaque (key_01!)
  box(ground,earthSlope,34.6,1.15,45.8,5.8,2.30,1.10);
  box(ground,graniteLight,34.6,2.34,45.8,5.9,0.12,1.20);
  // NW Main Entrance Wide Granite Steps (ascending Y = 0.0 -> 2.0 m, x = -15.5..-11.8, z = 44.0..48.6, key_06!)
  for(let s=0;s<9;s++){
    const sy=(s+0.5)*2.0/9,sz=48.4-s*0.48;
    box(ground,graniteLight,-13.8,sy/2,sz,4.2,sy,0.52);
  }
  for(const sx of [-15.8,-13.8,-11.8])
    beam(ground,darkMetal,[sx,1.02,48.6],[sx,3.02,44.1],0.06,0.06);

  // Middle Zone Hillside Terrace (Y = 0..12.2 m): sloped green mountain flanks on E/N/SE + mossy granite retaining wall on SW front!
  const midTop=[[-8,-48],[44,-68],[86,34],[74,50],[48,38],[26,14],[14,-4],[-2,-24]];
  const midBot=[[-20,-56],[50,-84],[92,32],[80,58],[46,44],[20,18],[6,-2],[-14,-22]];
  hillMound(midTop,midBot,0.0,yM-0.06,hillGrass,hillGrass);
  // Mossy granite rubble retaining wall strictly along the SW cliff front facing Lower Zone (key_14, key_18!)
  const cliffFront=[[52,40],[42,29],[30,16],[18,2],[6,-12],[-4,-26]];
  for(let i=0;i<cliffFront.length-1;i++){
    const e=edge(cliffFront[i],cliffFront[i+1]);
    e.panel(ground,graniteWall,0,yM/2,0.5,e.w+0.8,yM,1.6);
  }
  // Crisp concrete paving STRICTLY on Middle Zone west promenade, courtyards between Blocks F–K & east link (NO stark white wasteland!)
  const midPave=[[-8,-44],[24,-58],[38,-48],[80,28],[74,48],[50,38],[26,14],[14,-4],[-2,-24]];
  slab(ground,concreteMat,midPave,yM-0.08,0.09);
  // Black safety handrail along the Middle Zone west promenade cliff edge (key_14, key_18!)
  const promPts=[[56,42],[44,28],[32,14],[20,0],[8,-14],[-4,-28]];
  for(let i=0;i<promPts.length-1;i++){
    const e=edge(promPts[i],promPts[i+1]);
    e.panel(ground,darkMetal,0,yM+1.06,0,e.w,0.07,0.07);
    for(let k=0;k<=Math.ceil(e.w/2.2);k++)
      e.panel(ground,darkMetal,-e.w/2+e.w*k/Math.ceil(e.w/2.2),yM+0.53,0,0.05,1.06,0.05);
  }

  // Upper Zone Heritage Lodge Hilltop (Y = 0..22.8 m): smooth natural sloped green mountain all around (zero green vertical cake cliffs!)
  const upTop=[[-82,8],[-76,-48],[-52,-82],[-24,-78],[-18,-48],[-30,-16],[-44,4],[-68,14]];
  const upBot=[[-94,16],[-90,-52],[-62,-92],[-12,-88],[2,-44],[-12,2],[-40,26],[-82,28]];
  hillMound(upTop,upBot,0.0,yU-0.06,lawnMat,hillGrass);
  // Granite retaining wall fronting the Upper Zone Heritage Lodge arrival terrace (below Blocks E–D–C–B)
  const upWallPts=[[-72,11],[-50,5],[-38,-14],[-26,-38]];
  for(let i=0;i<upWallPts.length-1;i++){
    const e=edge(upWallPts[i],upWallPts[i+1]);
    e.panel(ground,graniteWall,0,yU-2.8,0,e.w+0.6,5.6,1.2);
  }
  // Stone-paved terrace & courtyards weaving between Heritage Lodge Blocks A, B, C, D, E
  const upPave=[[-75,4],[-70,-38],[-46,-76],[-28,-66],[-32,-20],[-44,-4],[-64,8]];
  slab(ground,graniteLight,upPave,yU-0.02,0.06);

  // Gentle natural sloped wooded hilltop crest behind Upper Zone A–B & north of F–L (sloped mound, zero vertical walls!)
  const crestTop=[[-44,-82],[-16,-84],[14,-78],[24,-66],[6,-58],[-24,-62]];
  const crestBot=[[-56,-92],[-14,-92],[34,-86],[42,-66],[16,-48],[-30,-52]];
  hillMound(crestTop,crestBot,yM,yU+3.4,hillGrass,hillGrass);

  // Grounded Stepped Granite Hillside Stairways (solid stone foundations to terrain — ZERO floating stairs!)
  function stoneStair(pts,y0,y1,w=2.4){
    let total=0;
    const segs=[];
    for(let i=0;i<pts.length-1;i++){
      const d=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);
      segs.push({a:pts[i],b:pts[i+1],d});total+=d;
    }
    let acc=0;
    for(const seg of segs){
      const e=edge(seg.a,seg.b);
      const n=Math.max(4,Math.round(seg.d/(far?1.5:0.75)));
      for(let k=0;k<n;k++){
        const f0=(acc+seg.d*(k+0.5)/n)/total;
        const yy=y0+(y1-y0)*f0;
        // Extend solid stone stair base cleanly downward so steps are anchored into the hillside slope!
        const baseD=Math.min(yy,3.2);
        e.panel(ground,graniteWall,-e.w/2+e.w*(k+0.5)/n,yy-baseD/2-0.18,0,e.w/n+0.16,baseD,w+0.12);
        e.panel(ground,graniteLight,-e.w/2+e.w*(k+0.5)/n,yy-0.12,0,e.w/n+0.14,0.24,w);
      }
      const ya=y0+(y1-y0)*(acc/total),yb=y0+(y1-y0)*((acc+seg.d)/total);
      for(const sv of [-w/2+0.08,w/2-0.08])
        beam(ground,darkMetal,e.pt(-e.w/2,ya+1.0,sv),e.pt(e.w/2,yb+1.0,sv),0.055,0.055);
      acc+=seg.d;
    }
  }
  // 1. South Granite Stairway (Lower Zone SE beside Block N -> Middle Zone Block K/J, way/243864678)
  stoneStair([[46,52],[46,42],[54,34]],yL+0.5,yM,2.4);
  // 2. Central Hillside Stairway (Middle Zone near Block F/G -> Upper Zone Block C/D, way/446811293)
  stoneStair([[0,-20],[-18,-18],[-30,-24],[-38,-22]],yM,yU,2.4);

  // ============================================================================
  // 5. LUSH SUBTROPICAL BANYANS, NORFOLK ISLAND PINES & HILLSIDE VEGETATION
  //    Every tree strictly grounded to its exact terrace/slope elevation!
  // ============================================================================
  function norfolkPine(x,y,z,h){
    // Iconic columnar Norfolk Island pine (南洋杉, prominently visible in key_04, key_14, key_18!)
    tube(ground,mat(0x5a4635,.92),x,y+h*0.48,z,h*0.022,h*0.96,h*0.008,8);
    const tiers=far?5:9;
    for(let t=0;t<tiers;t++){
      const f=t/(tiers-1);
      const ty=y+h*(0.24+f*0.72);
      const rad=h*(0.17*(1-f*0.72));
      tube(ground,pineGreen,x,ty,z,rad,h*0.095,rad*0.18,8);
    }
  }
  // Two iconic columnar Norfolk Island pines along Middle Zone SW cliff edge (key_04, key_14, key_18!)
  norfolkPine(39.5,yM,22.5,14.5);
  norfolkPine(46.0,yM,29.0,15.8);

  // Verified campus subtropical banyan & woodland trees (every trunk base raycast-grounded
  // strictly 0.30 m into the terrain surface inside basePoly & clear of asphalt carriageway!)
  const campusTrees=[
    // Lower Zone & Castle Peak Road perimeter (Jao Kao Ficus & Old Guard Room banyan, key_06, key_09!)
    [-20.5,-0.30,34.5,11.2],[-24.0,-0.30,42.0,10.6],[32.5,-0.30,41.5,11.6],[51.5,-0.25,62.2,12.2],
    [-16.0,-0.30,22.0,10.8],[19.5,5.05,11.5,9.6],
    // Lush wooded central hillside slopes framing the 3-tier amphitheater
    [-14.0,-0.30,8.0,11.0],[-26.0,-0.30,16.0,11.6],[-42.0,4.34,22.0,11.8],[-56.0,4.41,24.0,11.5],
    [-68.0,8.80,22.0,11.2],[2.0,-0.30,8.5,9.2],[-8.0,-0.30,-4.0,10.8],
    // Middle Zone lush eastern & northern woodland backdrop (strictly inside midTop & basePoly!)
    [34.0,11.88,-36.0,12.2],[46.0,11.88,-24.0,12.4],[58.0,11.88,-10.0,11.8],[70.0,11.84,4.0,11.6],
    [80.0,11.25,18.0,11.2],[81.0,11.84,32.0,11.0],[12.0,19.15,-54.0,12.5],[38.0,12.52,-74.0,12.0],
    [52.0,11.84,-40.0,12.6],[64.0,9.23,-26.0,12.0],[72.0,7.85,-10.0,11.6],
    // Sloped woodland between Middle & Upper Zones
    [-22.0,11.29,-6.0,11.2],[-32.0,13.24,4.0,11.5],[-16.0,20.01,-48.0,12.0],[-8.0,22.88,-58.0,11.8],
    // Upper Zone Heritage Lodge verdant hilltop crown (A–E framed by lush forest ridge!)
    [-34.0,25.90,-80.0,12.6],[-52.0,22.44,-82.0,12.8],[-68.0,16.08,-66.0,12.2],[-78.0,19.43,-46.0,11.8],
    [-86.0,9.10,-20.0,11.6],[-82.0,21.57,4.0,11.2],[-22.0,25.90,-66.0,12.0],[-12.0,25.90,-72.0,12.6],
    [ 2.0,25.90,-72.0,12.8],[18.0,25.55,-74.0,12.2],[28.0,21.54,-70.0,12.0]
  ];
  for(const [tx,ty,tz,th] of campusTrees) tree(ground,tx,ty,tz,th);

  // Lush hillside shrub tufts along embankments & courtyard edges (raycast-grounded!)
  const shrubTuft=new T.IcosahedronGeometry(1,far?0:1);
  const shrubColors=[hillGrass,lawnMat,pineGreen];
  const rng=hk.rng(800845);
  const shrubSpots=[
    [-12,1.95,42.5,1.2],[-8,1.95,31.0,0.9],[25,1.95,37.0,1.4],[22,1.95,24.0,1.6],
    [16,0.20,12.0,1.8],[26,7.15,18.0,1.8],[36,2.35,32.0,1.9],[44,-0.05,42.0,1.7],
    [-26,18.20,-14.0,2.0],[-36,20.85,-4.0,2.0],[-54,22.80,-14.0,1.3],[-36,22.80,-46.0,1.3]
  ];
  for(const [sx,sy,sz,sr] of shrubSpots){
    for(let k=0;k<(far?1:3);k++){
      emit(ground,shrubColors[k%3],shrubTuft,
        sx+(rng()-.5)*sr*1.4,sy+sr*0.35,sz+(rng()-.5)*sr*1.4,
        sr*(0.7+rng()*0.5),sr*(0.55+rng()*0.35),sr*(0.7+rng()*0.5),rng()*pi);
    }
  }

  // Mount close-exterior & viewer heritage sculptures, GLSL shaders, and permanent signage!
  if(fine) fine.addCampusDetails();

  // ============================================================================
  // 6. VIEWER PRESET CAMERAS (showcasing all 3 zones, entrance, pond, atrium & night)
  // ============================================================================
  const views={
    orbit:{
      target:[-4,12.0,-6],
      theta:0.14,phi:1.04,distance:182,fieldOfView:36
    },
    entrance:{
      target:[1.0,4.5,38.0],
      theta:-0.42,phi:1.38,distance:46,fieldOfView:40
    },
    courtyard:{
      target:[5.2,3.4,31.3],
      theta:1.59,phi:1.45,distance:16.8,fieldOfView:48
    },
    middle:{
      target:[34.0,17.0,2.0],
      theta:-0.62,phi:1.18,distance:74,fieldOfView:38
    },
    atrium:{
      target:[38.2,15.3,1.3],
      theta:-0.78,phi:1.45,distance:17.2,fieldOfView:46
    },
    upper:{
      target:[-54.0,26.8,-34.0],
      theta:0.28,phi:1.18,distance:68,fieldOfView:38
    },
    roofs:{
      target:[-2,12.0,-6],
      theta:0.08,phi:0.44,distance:226,fieldOfView:40
    },
    night:{
      target:[3.0,6.0,34.0],
      theta:-0.42,phi:1.36,distance:44.0,fieldOfView:42,
      lightScale:[0.22,0.26,0.36],exposure:1.05,
      note:"荔枝角山崗夜色 · 青山道入口、下區紅磚藝術館與中區瓦屋群暖燈"
    }
  };

  const root=done(views);
  root.userData.setPreviewView=id=>{
    const isNight=id==="night";
    nightGroup.visible=isNight;
    nightGlowMat.emissiveIntensity=isNight?0.88:0.0;
    warmGlow.emissiveIntensity=isNight?1.35:0.55;
    if(hk.strength) hk.strength.value=isNight?0.18:1.0;
  };
  return root;
};
