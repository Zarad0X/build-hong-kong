// 蘭桂坊 · Lan Kwai Fong (Central, Hong Kong — 1983 streetscape, 2015 California Tower, 2022–2026 condition)
// Local metres with heading=142.8° centered at [114.1555091, 22.2807633]:
//   +Z faces NW (322.8°) out the iconic D'Aguilar St x Lan Kwai Fong entrance gateway.
//   -Z runs SE down the north leg of LKF to the L-bend corner (5-6 Lan Kwai House).
//   +X climbs uphill SW along the terracotta-red cobbled bar alley toward 56 D'Aguilar / Grand Progress.
//   -X heads NE toward 26 D'Aguilar St, 1 LKF & 2-3 Lan Fong House.
// Footprints & heights derived from OSM ways 148461503, 1328291078..1081, 1328291058..1067, 1156034918
// and calibrated against 2015–2023 Wikimedia Commons street photos + Hong Kong LandsD Z20 orthophoto.
window.buildLanKwaiFong=detail=>{
  const kit=window.makeLandmarkParts("lkf",detail);
  const {T,far,hk,pi,glass,metal,mat,box,tube,beam,face,slab,edge,body,base,roof,ground,done}=kit;

  // Continuous hillside elevation (m): 0.0 m at lower NW corner, +1.73 m at L-bend, +5.53 m at upper SW mouth.
  const gY=(x,z)=>0.0676*Math.max(0,x+24.0)+0.0427*Math.max(0,25.0-z);

  // Palette calibrated to 2015–2023 real photos of Lan Kwai Fong & California Tower
  const limestone=mat(0xddd4c6,.80,.03);
  const limestoneDark=mat(0xc4b9a8,.84,.03);
  const bronze=metal(0x473d36,.36);
  const bronzeLight=metal(0x7c6a58,.38);
  const charcoal=metal(0x252a30,.30);
  const ironBlack=metal(0x1b1e22,.34);
  const galvSteel=metal(0x9ca4ab,.42);
  const creamWall=mat(0xd7d1c3,.88,.02);
  const warmPlaster=mat(0xc9c2b2,.88,.02);
  const slateWall=mat(0x7e858c,.86,.02);
  const redCorner=mat(0x912024,.76,.04);
  const terraTrim=mat(0x965848,.82,.02);
  const mintFascia=mat(0xb8cfc5,.58,.06);
  const woodWarm=mat(0x7a5133,.72,.04);
  const woodLight=mat(0xb28752,.70,.04);
  const brassMat=metal(0xb79654,.55);
  const tarmac=mat(0x3f434a,.95,.01);
  const terraRoad=mat(0x9e544d,.90,.01);
  const granite=mat(0x888d92,.90,.02);
  const kerbDark=mat(0x52575d,.88,.02);
  const roofDark=mat(0x52575d,.92,.02);
  const roofLight=mat(0xa4a9ae,.90,.02);
  const acBox=mat(0xd2d6da,.66,.08);
  const innerDark=mat(0x161a20,.94,.02);
  const carpetRed=mat(0x8e242a,.90,.01);
  const tealRail=metal(0x2d7a72,.28);

  // Reflective architectural glass (registered identically in all 3 LOD tiers; strength drops in night view)
  const ctGlass=glass("ctGlass",0x1c3144,.58,96,2.2);
  const ctTerraceGlass=glass("ctRail",0x4a697c,.42,32,2.0);
  const winGlass=glass("windows",0x243440,.46,45,1.8);
  const barGlass=glass("bars",0x222c34,.34,8,1.5);
  // Semi-transparent storefront glass in close/viewer so warm recessed bar interiors glow visibly day & night
  if(!far){ barGlass.transparent=true; barGlass.opacity=0.52; }
  const towerBlue=glass("lkf1Glass",0x22445c,.56,62,1.8);

  // Emissive lighting materials (boosted dynamically in "night" preview view)
  const goldStrip=mat(0xf5cf7a,.25,.15,{emissive:0xffb845,emissiveIntensity:.55});
  const warmBarGlow=mat(0xf6d8a2,.35,0,{emissive:0xf4b658,emissiveIntensity:.68});
  const warmLobbyGlow=mat(0xf7e3bd,.35,0,{emissive:0xf0c97e,emissiveIntensity:.60});
  const lampGlobe=mat(0xfff0cc,.20,0,{emissive:0xffbe55,emissiveIntensity:.95});
  const starLed=mat(0xeef6ff,.15,0,{emissive:0xd9eeff,emissiveIntensity:.75});
  const signWarm=mat(0xffe4b0,.30,0,{emissive:0xffaa38,emissiveIntensity:.65});
  const signNeonRed=mat(0xff6a5e,.25,0,{emissive:0xff3b30,emissiveIntensity:.55});
  const signNeonBlue=mat(0x88d8ff,.25,0,{emissive:0x38b6ff,emissiveIntensity:.50});

  hk.masonry(limestone,1.2,0.6,1);
  hk.masonry(granite,0.6,0.6,1);
  hk.masonry(terraRoad,0.28,0.18,1);
  hk.masonry(creamWall,2.4,1.2,1);

  // Close-detail module (only loaded in mapExterior & viewer, never in distant "map")
  const fine=far?null:window.lkfDetails(kit,{
    gY,limestone,limestoneDark,bronze,bronzeLight,charcoal,ironBlack,galvSteel,
    creamWall,warmPlaster,slateWall,redCorner,terraTrim,mintFascia,woodWarm,woodLight,
    brassMat,tarmac,terraRoad,granite,kerbDark,roofDark,roofLight,acBox,innerDark,
    carpetRed,tealRail,ctGlass,ctTerraceGlass,winGlass,barGlass,towerBlue,
    goldStrip,warmBarGlow,warmLobbyGlow,lampGlobe,starLed,signWarm,signNeonRed,signNeonBlue
  });

  // Helper: sloped quad surface following gY(x,z) + dy, with clean perimeter plinth skirt to y=-0.15
  function slopedQuad(g,m,x0,x1,z0,z1,dy=0){
    const p00=[x0,gY(x0,z0)+dy,z0],p10=[x1,gY(x1,z0)+dy,z0];
    const p11=[x1,gY(x1,z1)+dy,z1],p01=[x0,gY(x0,z1)+dy,z1];
    face(g,m,p00,p10,p11,p01);
  }
  function skirtWall(g,m,x0,z0,x1,z1,dy=0){
    const y0=gY(x0,z0)+dy,y1=gY(x1,z1)+dy;
    face(g,m,[x0,-0.15,z0],[x1,-0.15,z1],[x1,y1,z1],[x0,y0,z0]);
  }

  // =========================================================================
  // 1. TIGHT L-SHAPED SLOPED STREETSCAPE & HILLSIDE PLINTH (scenery: lkf_ground)
  // =========================================================================
  // Hugs the modeled LKF block footprint tightly — trims the unused NE-SE apron
  // (X < -24.0, Z < -4.25) so zero excess slab projects into neighboring city blocks!
  const BX0=-37.6,BX_M=-24.0,BX1=37.6,BZ0=-25.4,BZ_NE=-4.25,BZ1=27.2;
  // Rect A: main LKF L-street + California Tower + Ho Lee + 52-56 D'Aguilar + SE bar row (X=-24.0..37.6)
  slopedQuad(ground,granite,BX_M,BX1,BZ0,25.0,-0.08);
  slopedQuad(ground,granite,BX_M,BX1,25.0,BZ1,-0.08);
  // Rect B: NE entrance row only (26 D'Aguilar, 24 D'Aguilar / 1 LKF, 2-3 Lan Fong House: X=-37.6..-24.0, Z=-4.25..27.2)
  slopedQuad(ground,granite,BX0,BX_M,BZ_NE,25.0,-0.08);
  slopedQuad(ground,granite,BX0,BX_M,25.0,BZ1,-0.08);
  // Perimeter stone plinth skirts strictly along the 6-vertex L-shaped footprint
  skirtWall(ground,kerbDark,BX0,BZ1,BX_M,BZ1,-0.08);
  skirtWall(ground,kerbDark,BX_M,BZ1,BX1,BZ1,-0.08);
  skirtWall(ground,kerbDark,BX1,BZ1,BX1,25.0,-0.08);
  skirtWall(ground,kerbDark,BX1,25.0,BX1,BZ0,-0.08);
  skirtWall(ground,kerbDark,BX1,BZ0,BX_M,BZ0,-0.08);
  skirtWall(ground,kerbDark,BX_M,BZ0,BX_M,BZ_NE,-0.08);
  skirtWall(ground,kerbDark,BX_M,BZ_NE,BX0,BZ_NE,-0.08);
  skirtWall(ground,kerbDark,BX0,BZ_NE,BX0,25.0,-0.08);
  skirtWall(ground,kerbDark,BX0,25.0,BX0,BZ1,-0.08);

  // D'Aguilar Street NW asphalt roadway strip (Z = 25.0..27.2) + curb & sidewalk (Z = 23.2..25.0)
  slopedQuad(ground,tarmac,BX0,BX_M,25.0,BZ1,0.02);
  slopedQuad(ground,tarmac,BX_M,BX1,25.0,BZ1,0.02);
  slopedQuad(ground,granite,BX0,BX_M,23.2,25.0,0.14);
  slopedQuad(ground,granite,BX_M,BX1,23.2,25.0,0.14);
  // North Leg of Lan Kwai Fong (X = -23.95..-14.55, Z = -11.0..25.0): dark asphalt center + raised granite sidewalks
  slopedQuad(ground,tarmac,-22.0,-16.5,-9.55,25.0,0.03);
  slopedQuad(ground,granite,-23.95,-22.0,-11.0,25.0,0.15);
  slopedQuad(ground,granite,-16.5,-14.55,-6.45,23.4,0.15);
  // South-West Leg of Lan Kwai Fong (X = -22.0..37.6, Z = -11.0..-5.0): iconic terracotta-red cobbled lane + stepped kerbs
  slopedQuad(ground,terraRoad,-19.8,BX1,-9.55,-6.45,0.05);
  slopedQuad(ground,tarmac,-22.0,-19.75,-9.55,-6.45,0.035);
  slopedQuad(ground,granite,-23.95,BX1,-11.05,-9.55,0.17);
  slopedQuad(ground,granite,-16.5,BX1,-6.45,-5.0,0.17);
  // Raised kerb risers flanking both legs (clean 3D vertical faces)
  const kerbEdge=(x0,z0,x1,z1,h0,h1)=>{
    face(ground,kerbDark,[x0,gY(x0,z0)+h0,z0],[x1,gY(x1,z1)+h0,z1],[x1,gY(x1,z1)+h1,z1],[x0,gY(x0,z0)+h1,z0]);
  };
  kerbEdge(-22.0,-9.55,-22.0,25.0,0.03,0.15);
  kerbEdge(-16.5,-6.45,-16.5,23.4,0.03,0.15);
  kerbEdge(-22.0,-9.55,BX1,-9.55,0.04,0.17);
  kerbEdge(-16.5,-6.45,BX1,-6.45,0.04,0.17);
  kerbEdge(BX0,25.0,BX_M,25.0,0.02,0.14);
  kerbEdge(BX_M,25.0,BX1,25.0,0.02,0.14);

  // Double yellow traffic lines along North Leg entrance & D'Aguilar St edge (evidenced in 01, 12, 24)
  const yellowLine=mat(0xd8b13a,.85,.02);
  for(const ox of [-21.65,-21.45,-16.85,-16.65])
    slopedQuad(ground,yellowLine,ox,ox+0.09,8.0,24.8,0.055);
  for(const oz of [25.25,25.45]){
    slopedQuad(ground,yellowLine,-34.0,BX_M,oz,oz+0.09,0.045);
    slopedQuad(ground,yellowLine,BX_M,34.0,oz,oz+0.09,0.045);
  }

  // Helper: standard building block rooted cleanly into slope (from y=0 to yTop) with roof parapet
  function blockShell(x0,x1,z0,z1,y0,y1,wallMat,roofMat,parapetH=0.85,grp=body){
    const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,h=y1-y0;
    box(grp,wallMat,cx,y0+h/2,cz,w,h,d);
    box(roof,roofMat,cx,y1+0.06,cz,w-0.55,0.12,d-0.55);
    const pt=0.28;
    box(roof,wallMat,cx,y1+parapetH/2,z1-pt/2,w,parapetH,pt);
    box(roof,wallMat,cx,y1+parapetH/2,z0+pt/2,w,parapetH,pt);
    box(roof,wallMat,x0+pt/2,y1+parapetH/2,cz,pt,parapetH,d);
    box(roof,wallMat,x1-pt/2,y1+parapetH/2,cz,pt,parapetH,d);
  }

  // Helper: framed window ribbon along an axis-aligned facade
  function winBand(faceDir,x0,x1,zFace,yBot,wH,cols,frameMat,glassMat=winGlass,withSill=true){
    const span=x1-x0,yc=yBot+wH/2;
    const isZ=(faceDir==="Z+"||faceDir==="Z-");
    const sgn=(faceDir==="Z+"||faceDir==="X+")?1:-1;
    const step=span/cols;
    for(let i=0;i<cols;i++){
      const c=x0+(i+0.5)*step,ww=step*0.72;
      if(isZ){
        box(body,glassMat,c,yc,zFace+sgn*0.04,ww,wH,0.06);
        if(!far){
          box(body,frameMat,c,yBot+wH+0.04,zFace+sgn*0.07,ww+0.08,0.08,0.10);
          box(body,frameMat,c,yBot-0.04,zFace+sgn*0.08,ww+0.10,0.08,0.12);
          box(body,frameMat,c,yc,zFace+sgn*0.07,0.05,wH,0.07);
        }else if(withSill){
          box(body,frameMat,c,yBot-0.04,zFace+sgn*0.07,ww+0.08,0.08,0.10);
        }
      }else{
        box(body,glassMat,zFace+sgn*0.04,yc,c,0.06,wH,ww);
        if(!far){
          box(body,frameMat,zFace+sgn*0.07,yBot+wH+0.04,c,0.10,0.08,ww+0.08);
          box(body,frameMat,zFace+sgn*0.08,yBot-0.04,c,0.12,0.08,ww+0.10);
          box(body,frameMat,zFace+sgn*0.07,yc,c,0.07,wH,0.05);
        }else if(withSill){
          box(body,frameMat,zFace+sgn*0.07,yBot-0.04,c,0.10,0.08,ww+0.08);
        }
      }
    }
  }

  // Helper: non-coplanar, deeply-layered bar/shop storefront aperture!
  // Builds surround strictly around the opening (left pier, right pier, top fascia, bottom dado)
  // with clear >= 0.04 m depth separation between interior warm glow, semi-transparent glass, and steel mullions.
  function shopFront(faceDir,c0,c1,wallPos,yBot,h,frameMat,glowMat=warmBarGlow,cols=3,dadoH=0.58,fasciaH=0.92,pierW=0.34){
    const w=c1-c0,cc=(c0+c1)/2;
    const isZ=(faceDir==="Z+"||faceDir==="Z-");
    const sgn=(faceDir==="Z+"||faceDir==="X+")?1:-1;
    const winW=Math.max(0.6,w-pierW*2),winH=Math.max(0.8,h-dadoH-fasciaH);
    const winYc=yBot+dadoH+winH/2;
    const place=(m,along,y,out,alSize,ySize,outSize)=>{
      if(isZ) box(base,m,along,y,wallPos+sgn*out,alSize,ySize,outSize);
      else box(base,m,wallPos+sgn*out,y,along,outSize,ySize,alSize);
    };
    // Surround frame pieces (STRICTLY outside the window opening — zero coplanar overlap!)
    place(frameMat,c0+pierW/2,yBot+h/2,0.12,pierW,h,0.24);
    place(frameMat,c1-pierW/2,yBot+h/2,0.12,pierW,h,0.24);
    place(frameMat,cc,yBot+h-fasciaH/2,0.13,w,fasciaH,0.26);
    if(dadoH>0.05) place(frameMat,cc,yBot+dadoH/2,0.11,winW,dadoH,0.22);
    // Warm illuminated bar/shop interior recessed cleanly behind glass (out=0.04, front=0.06)
    place(glowMat,cc,winYc,0.04,winW-0.04,winH-0.04,0.04);
    // Semi-transparent reflective shopfront glazing (out=0.11, back=0.095, front=0.125 -> 0.035 m clear of interior!)
    place(barGlass,cc,winYc,0.11,winW,winH,0.03);
    // Dark steel mullions & transom bar sitting cleanly in front of glazing (out=0.155, front=0.18)
    for(let i=1;i<cols;i++){
      const u=c0+pierW+winW*i/cols;
      place(ironBlack,u,winYc,0.155,0.065,winH,0.05);
    }
    place(ironBlack,cc,yBot+dadoH+winH*0.58,0.155,winW,0.055,0.05);
  }

  // =========================================================================
  // 2. HERO LANDMARK: 加州大廈 CALIFORNIA TOWER (30–32 D'Aguilar St, 26F, 97 m)
  // =========================================================================
  // Exact OSM stepped footprint:
  //   Podium (y=0..32.0): X=[-14.66, 6.48], Z=[-5.16, 23.42] with NW corner setback at Z=20.75..23.42
  //   Upper Shaft (y=32.0..92.5): X=[-11.43, 6.48], Z=[-1.91, 23.42] with iconic notched NE corner
  //   Blue-glass starry-LED NW wing: X=[-0.60, 6.48], Z=[19.50, 23.42] full height to y=94.0

  // 2A. California Tower G/F-M/F Base (y=0..9.6 m):
  //     TWO REAL OPENINGS:
  //       (i) Open-air NE corner bar terrace (BACI) at X=[-14.66, -9.2], Z=[12.8, 20.75], y=1.48..5.15
  //       (ii) Open D'Aguilar main lobby under sculpted arched canopy at X=[-4.1, -0.6], Z=[16.5, 23.5], y=2.55..6.8
  box(body,limestone,-4.0,4.8,3.8,21.0,9.6,17.8);                   // main rear/center podium Z=-5.1..12.7
  box(body,limestone,-6.6,4.8,16.7,5.2,9.6,8.0);                    // pier block between corner bar & lobby
  box(body,limestone,-4.6,4.8,14.5,11.0,9.6,4.0);                   // back wall of main lobby (at Z=16.5)

  // Open-air NE corner restaurant terrace (X=[-14.66..-9.2], Z=[12.7..20.75])
  const ctTerrY=1.48;
  box(base,granite,-11.9,ctTerrY/2,16.75,5.5,ctTerrY,8.05);         // elevated terrace floor slab
  box(base,woodWarm,-9.55,3.25,16.75,0.35,4.0,7.9);                 // interior warm back-bar wall at X=-9.55
  box(base,woodWarm,-11.9,3.25,12.85,5.2,4.0,0.35);                 // interior south back wall at Z=12.85
  box(base,warmBarGlow,-9.76,3.05,16.8,0.08,2.05,5.2);              // glowing backlit bottle bar wall
  box(base,woodWarm,-11.9,5.05,16.75,5.45,0.22,8.0);                // timber slatted bar ceiling
  // Corner dark-bronze structural piers
  box(body,bronze,-14.42,3.1,20.52,0.52,4.2,0.52);
  box(body,bronze,-14.42,3.1,16.20,0.42,4.2,0.42);
  box(body,bronze,-11.20,3.1,20.52,0.42,4.2,0.42);
  // Deep stepped dark-bronze corner cornice & louver band wrapping NE corner (calibrated to compare-canopy2023)
  box(body,bronze,-11.9,5.15,20.75,5.85,1.25,0.65);                 // NW corner cornice face
  box(body,bronze,-14.66,5.15,16.75,0.65,1.25,8.35);                // NE LKF cornice face
  // M/F dark glass mezzanine & sparkling fairy-light curtain zone (y=5.78..9.60)
  box(body,ctGlass,-11.9,7.68,20.45,5.4,3.82,0.20);
  box(body,ctGlass,-14.38,7.68,16.75,0.20,3.82,7.8);
  box(body,limestone,-11.9,9.65,20.65,5.8,0.42,0.55);               // limestone band above M/F
  box(body,limestone,-14.58,9.65,16.75,0.55,0.42,8.3);

  // NW D'Aguilar St Main Lobby Entrance under Arched Bronze Canopy (X=[-4.1..-0.6], Z=[16.5..24.95])
  // Recessed cleanly BEHIND the D'Aguilar sidewalk kerb (Z=25.0) — zero intrusion into asphalt or yellow lines!
  const lobY=2.55;
  for(let s=0;s<7;s++){
    const sy=1.60+s*0.145,sz=24.84-s*0.21;
    box(base,granite,-2.35,sy/2,sz,3.55,sy,0.23);
  }
  box(base,granite,-2.35,lobY/2,20.05,3.6,lobY,7.1);                // lobby landing (Z=16.5..23.6) & interior floor
  box(base,warmLobbyGlow,-2.35,4.8,16.62,3.1,3.8,0.12);             // glowing warm lobby back wall (spatial probe target!)
  for(const sx of [-4.02,-0.68])
    box(base,bronze,sx,4.7,19.8,0.22,4.4,6.4);                      // dark bronze lobby side walls
  box(base,bronze,-2.35,6.8,20.0,3.55,0.35,6.6);                    // lobby ceiling
  if(far){
    box(base,bronze,-2.35,6.45,21.8,3.4,0.85,4.0);
    for(const sx of [-3.85,-0.85]) box(base,bronze,sx,4.35,23.5,0.18,3.6,0.18);
  }

  // NW Flush Blue-Glass Starry-LED Wing (X=[-0.60, 6.48], Z=[19.50, 23.42], y=1.5..94.0 m)
  box(body,charcoal,2.94,48.0,21.25,6.9,92.5,3.5);                  // structural interior backing
  box(body,ctGlass,2.94,51.2,23.38,7.04,85.2,0.12);                 // flush blue reflective curtain wall (+Z)
  box(body,ctGlass,-0.58,51.2,21.50,0.12,85.2,3.82);                // side glass return (-X)
  box(body,warmLobbyGlow,2.94,5.4,22.95,6.2,6.2,0.20);              // warm glowing double-height glass atrium at base!
  box(body,barGlass,2.94,5.4,23.38,7.04,6.6,0.08);                  // semi-transparent atrium glazing
  // Horizontal & vertical curtain wall mullions on starry glass wing
  for(let y=8.8;y<=93.6;y+=3.6)
    box(body,charcoal,2.94,y,23.44,7.12,0.14,0.16);
  for(const mx of [-0.55,1.20,2.95,4.70,6.42])
    box(body,charcoal,mx,48.0,23.44,0.12,92.2,0.16);

  // Limestone structural vertical pier between corner terrace & arched canopy (X=[-5.6..-4.0], Z=20.7..23.4)
  box(body,limestone,-4.78,16.4,22.05,1.58,31.2,2.72);
  box(body,limestone,-4.78,16.4,19.95,1.58,31.2,1.6);

  // 2B. California Tower Upper Podium (y=9.6..32.0 m, interlocking cream limestone & bronze cantilevered bays)
  box(body,limestone,-4.1,13.8,6.6,19.8,8.4,23.2);                  // main podium mass Z=-5.0..18.2
  box(body,ctGlass,-9.4,13.8,19.4,9.6,8.2,2.2);                     // recessed glazed corner box
  box(body,limestone,-13.9,13.8,20.3,1.5,8.4,1.0);                  // NE corner limestone pier
  // Frameless glass terrace balustrades at y=9.85..10.95 & y=13.95..15.05
  box(body,ctTerraceGlass,-9.8,10.45,20.62,8.4,1.15,0.08);
  box(body,bronze,-9.8,11.04,20.62,8.45,0.06,0.10);
  box(body,ctTerraceGlass,-14.48,10.45,16.4,0.08,1.15,8.2);
  // Projecting bronze eyebrow ledges on podium (y=13.7, 17.8)
  box(body,bronze,-9.6,13.75,20.72,10.2,0.34,0.68);
  box(body,bronze,-14.66,13.75,7.8,0.68,0.34,26.0);

  // NE Lan Kwai Fong facade of podium (X=-14.66, Z=-5.1..12.8, y=1.0..17.8)
  for(let bz=-3.2;bz<=10.8;bz+=4.6){
    box(body,limestone,-14.42,9.5,bz-2.1,0.56,17.0,0.72);
    box(body,charcoal,-14.54,4.2,bz,0.22,5.6,3.7);                  // dark G/F-M/F louver bays
    box(body,ctGlass,-14.52,11.6,bz,0.20,3.6,3.7);                  // 1/F tall glass
    box(body,ctGlass,-14.52,15.7,bz,0.20,3.2,3.7);                  // 2/F terrace glass
    box(body,ctTerraceGlass,-14.64,14.6,bz,0.08,1.0,3.7);
  }
  // SE alley facade of California Tower podium (Z=-5.16, X=-14.6..3.6)
  for(let bx=-13.2;bx<=2.2;bx+=3.8){
    box(body,limestone,bx,10.5,-5.02,0.85,15.5,0.38);
    box(body,charcoal,bx+1.9,gY(bx+1.9,-5.1)+2.1,-5.06,2.8,4.0,0.22);
    box(body,ctGlass,bx+1.9,11.6,-5.06,2.8,3.6,0.18);
    box(body,ctGlass,bx+1.9,15.7,-5.06,2.8,3.2,0.18);
  }

  // Podium Upper 4 Stacked Cantilevered Terrace Floors (y=17.8..32.2 m)
  box(body,ctGlass,-4.1,25.0,7.6,20.6,14.2,25.2);
  for(let k=0;k<4;k++){
    const fy=17.95+k*3.55;
    box(body,limestone,-4.1,fy+0.28,7.6,21.0,0.52,25.7);
    box(body,bronze,-4.1,fy-0.08,7.6,21.35,0.26,26.05);
    box(body,goldStrip,-9.2,fy-0.22,20.52,10.8,0.08,0.12);
    box(body,goldStrip,-14.68,fy-0.22,7.6,0.12,0.08,25.6);
  }
  for(let z=-4.5;z<=19.5;z+=3.0) box(body,charcoal,-14.55,25.0,z,0.22,14.2,0.18);
  for(let x=-13.5;x<=-1.5;x+=3.0) box(body,charcoal,x,25.0,20.45,0.18,14.2,0.22);

  // 2C. California Tower Upper 17-Storey Stepped Tower Shaft (y=32.2..92.6 m)
  box(body,ctGlass,-2.45,62.4,8.8,17.7,60.4,21.2);
  box(body,limestone,-11.2,62.4,5.2,0.65,60.4,14.2);
  box(body,limestone,6.22,62.4,8.8,0.60,60.4,21.2);
  box(body,limestone,-2.45,62.4,-1.72,17.7,60.4,0.55);
  winBand("Z-",-10.6,5.6,-1.94,34.0,56.0,6,charcoal,ctGlass,false);

  // ICONIC 17-TIER GLOWING GOLDEN-AMBER CORNER HORIZONTAL RIBBON FINS (evidenced in 22, 23, 30, 33!)
  for(let f=0;f<17;f++){
    const fy=33.8+f*3.55;
    box(body,bronzeLight,-5.5,fy,20.45,10.2,0.24,1.15);
    box(body,bronzeLight,-11.42,fy,11.8,1.15,0.24,18.2);
    box(body,goldStrip,-5.5,fy-0.14,20.92,10.1,0.10,0.12);
    box(body,goldStrip,-11.90,fy-0.14,11.8,0.12,0.10,18.1);
    if(f%2===0) box(body,charcoal,-2.45,fy,-1.92,17.8,0.18,0.22);
  }
  for(let mx=-10.2;mx<=-1.2;mx+=2.25) box(body,charcoal,mx,62.4,19.75,0.14,60.2,0.20);
  for(let mz=-0.5;mz<=18.5;mz+=2.4) box(body,charcoal,-11.35,62.4,mz,0.20,60.2,0.14);

  // 2D. California Tower Crown & Rooftop Penthouse Terrace (y=92.6..97.0 m)
  box(roof,limestone,-2.45,93.2,8.8,18.2,1.2,21.6);
  box(roof,roofDark,-2.45,93.85,8.8,17.2,0.15,20.6);
  box(roof,ctGlass,-2.0,95.2,9.5,12.5,2.8,14.5);
  box(roof,bronze,-2.0,96.75,9.5,13.2,0.35,15.2);
  box(roof,goldStrip,-5.4,96.55,17.0,7.2,0.10,0.12);
  box(roof,limestone,2.94,94.2,21.25,7.0,0.75,3.8);

  // =========================================================================
  // 3. 好利商業大廈 HO LEE COMMERCIAL BUILDING (38-44 D'Aguilar St / 17-22 LKF)
  // =========================================================================
  // Recessed arcade passage "好利商業大廈 17-22" at X=14.8..17.6, Z=-5.1..0.0 (40_feb2023_lkf30.jpg)
  const hlY0=gY(16.7,-5.1);
  box(body,warmPlaster,9.2,11.0,-2.3,11.2,22.0,5.56);
  box(body,warmPlaster,23.7,11.0,-2.3,12.3,22.0,5.56);
  box(body,warmPlaster,16.2,15.4,-2.3,2.9,13.2,5.56);
  box(base,warmLobbyGlow,16.2,hlY0+2.1,-0.2,2.6,3.8,0.15);
  box(base,granite,16.2,hlY0/2,-2.5,2.9,hlY0,5.2);
  box(body,charcoal,16.2,hlY0+4.1,-5.08,3.2,0.85,0.28);
  // Framed glowing ground-floor bar storefronts along LKF alley (Z=-5.10, zero coplanar overlap!)
  for(const [bx0,bx1] of [[3.9,9.2],[9.5,14.5],[17.9,23.6],[23.9,29.5]])
    shopFront("Z-",bx0,bx1,-5.10,gY((bx0+bx1)/2,-5.1),4.2,charcoal,warmBarGlow,3);

  // 5F D'Aguilar St podium (X=6.47..27.38, Z=19.54..25.07) — framed non-coplanar bar storefronts!
  blockShell(6.47,27.38,19.54,25.07,0,22.5,slateWall,roofDark,0.85);
  for(const [bx0,bx1] of [[7.0,11.8],[12.2,17.0],[17.4,22.2],[22.6,27.0]])
    shopFront("Z+",bx0,bx1,25.07,gY((bx0+bx1)/2,25.07),4.2,charcoal,warmBarGlow,3);

  // Stepped 12F, 20F & 26F upper commercial tiers
  blockShell(3.60,29.89,0.37,3.19,0,44.0,slateWall,roofDark,0.85);
  blockShell(6.47,27.36,16.80,19.60,0,44.0,slateWall,roofDark,0.85);
  blockShell(3.60,29.90,3.11,5.93,0,66.0,slateWall,roofDark,0.85);
  blockShell(6.45,27.35,14.06,16.87,0,66.0,slateWall,roofDark,0.85);
  blockShell(3.61,29.92,5.85,14.13,0,86.0,slateWall,roofLight,1.1);
  // Continuous horizontal aluminum strip windows across ALL exposed Ho Lee faces (including lower +X flanks!)
  for(let fl=0;fl<4;fl++){
    const wy=8.5+fl*3.2;
    winBand("Z-",4.2,29.2,-5.10,wy,1.75,8,charcoal);
    winBand("Z+",7.2,26.6,25.07,wy,1.75,6,charcoal);
    winBand("X+",19.9,24.6,27.38,wy,1.75,2,charcoal);
    winBand("X+",17.1,19.3,27.36,wy,1.75,1,charcoal);
    winBand("X+",14.4,16.5,27.35,wy,1.75,1,charcoal);
    winBand("X+",10.9,13.8,29.92,wy,1.75,1,charcoal);
  }
  for(let fl=0;fl<6;fl++){
    const wy=23.5+fl*3.2;
    winBand("Z-",4.4,29.1,0.37,wy,1.7,7,charcoal);
    winBand("Z+",7.2,26.6,19.60,wy,1.7,6,charcoal);
    winBand("X+",0.8,2.9,29.89,wy,1.7,1,charcoal);
    winBand("X+",17.1,19.3,27.36,wy,1.7,1,charcoal);
    winBand("X+",14.4,16.5,27.35,wy,1.7,1,charcoal);
    winBand("X+",3.6,13.7,29.92,wy,1.7,4,charcoal);
  }
  for(let fl=0;fl<6;fl++){
    const wy=45.5+fl*3.2;
    winBand("Z-",4.5,29.0,3.11,wy,1.65,7,charcoal);
    winBand("Z+",7.2,26.6,16.87,wy,1.65,6,charcoal);
    winBand("X+",3.6,13.6,29.92,wy,1.65,3,charcoal);
    winBand("X+",14.4,16.5,27.35,wy,1.65,1,charcoal);
  }
  for(let fl=0;fl<6;fl++){
    const wy=67.5+fl*3.0;
    winBand("Z-",4.5,29.0,5.85,wy,1.6,7,charcoal);
    winBand("Z+",4.5,29.0,14.13,wy,1.6,7,charcoal);
    winBand("X+",6.4,13.6,29.92,wy,1.6,3,charcoal);
  }
  // Exposed +X cheek of California Tower starry glass wing above Ho Lee 5F-20F (X=6.48, Z=19.5..23.4)
  for(let wy=24.0;wy<=90.0;wy+=3.6)
    box(body,charcoal,6.49,wy,21.45,0.12,0.16,3.85);
  box(body,ctGlass,6.46,57.5,21.45,0.10,70.0,3.6);

  // =========================================================================
  // 4. 52, 54, 56 D'AGUILAR ST CORNER SHOPHOUSES (SW upper gateway, 5F)
  // =========================================================================
  // 56 D'Aguilar (X=29.87..36.16, Z=-5.02..0.20) — glazed bar front + curved 1/F balcony (43_lkf_may2022_08.jpg)
  const y56=gY(33.0,-5.0);
  blockShell(29.87,36.16,-5.02,0.20,0,y56+18.5,creamWall,roofDark,0.8);
  shopFront("Z-",30.05,36.02,-5.02,y56,4.2,charcoal,warmBarGlow,4); // detailed LKF-facing ground bar front!
  shopFront("X+",-4.85,0.02,36.16,y56,4.2,charcoal,warmBarGlow,3);  // detailed SW D'Aguilar corner front!
  shopFront("Z-",30.05,36.02,-5.02,y56+4.3,2.75,charcoal,warmBarGlow,3,0.28,0.36,0.28); // 1/F corner lounge glazing
  // Signature curved-corner cantilevered 1/F balcony slab + teal tubular railing (43_lkf_may2022_08.jpg)
  box(body,creamWall,33.2,y56+7.15,-5.22,6.4,0.28,0.85);
  box(body,creamWall,36.32,y56+7.15,-2.4,0.85,0.28,5.6);
  tube(body,creamWall,36.16,y56+7.15,-5.02,0.62,0.28,0.62,12);
  box(body,tealRail,33.2,y56+8.05,-5.52,6.0,0.06,0.06);
  box(body,tealRail,36.58,y56+8.05,-2.4,0.06,0.06,5.2);
  for(let fl=0;fl<3;fl++){
    const wy=y56+8.1+fl*3.2;
    winBand("Z-",30.4,35.6,-5.02,wy,1.7,2,charcoal);
    winBand("X+",-4.4,-0.3,36.16,wy,1.7,2,charcoal);
  }
  // 54 & 52 D'Aguilar St (Z=0.17..10.57, 5F walk-ups — full windows on +X AND 52 D'Aguilar +Z north face!)
  blockShell(29.88,36.04,0.17,5.39,0,y56+18.2,warmPlaster,roofDark,0.8);
  blockShell(29.90,35.93,5.36,10.57,0,y56+18.0,slateWall,roofLight,0.8);
  for(let fl=0;fl<4;fl++){
    const wy=y56+5.0+fl*3.2;
    winBand("X+",0.6,5.0,36.04,wy,1.75,2,charcoal);
    winBand("X+",5.8,10.1,35.93,wy,1.75,2,charcoal);
    winBand("Z+",30.4,35.4,10.57,wy,1.75,2,charcoal);               // 52 D'Aguilar +Z north facade windows!
  }
  shopFront("X+",0.35,5.15,36.04,y56,4.0,charcoal,warmBarGlow,2);
  shopFront("X+",5.55,10.35,35.93,y56,4.0,charcoal,warmBarGlow,2);
  shopFront("Z+",30.2,35.6,10.57,y56,4.0,charcoal,warmBarGlow,2);

  // =========================================================================
  // 5. SE BAR-TERRACE ROW (6 DISTINCT ICONIC LKF BUILDINGS, Z = -25.0..-10.9)
  // =========================================================================

  // 5A. 5–6 Lan Kwai Fong · 蘭桂樓 Lan Kwai House (X=-23.44..-14.59, 6F — focal building at L-bend!)
  const y56h=gY(-19.0,-11.0);
  blockShell(-23.44,-14.59,-25.05,-11.03,0,y56h+21.4,creamWall,roofLight,0.85);
  // Real recessed staircase entrance "LAN KWAI HOUSE / 蘭桂樓 / NO. 5, 6" at X=-19.8..-17.6 (34_lkf56_house.jpg)
  box(base,limestone,-18.7,y56h+4.1,-10.95,2.4,1.3,0.22);
  box(base,warmLobbyGlow,-18.7,y56h+1.8,-10.98,1.75,3.4,0.06);      // lit interior stair portal visible from gateway!
  box(base,ironBlack,-19.62,y56h+1.8,-10.92,0.14,3.4,0.18);
  box(base,ironBlack,-17.78,y56h+1.8,-10.92,0.14,3.4,0.18);
  // Flanking ground-floor open bar/bistro shopfronts (framed crimson bistro left, dark lounge right — NO solid slabs!)
  shopFront("Z+",-23.30,-19.90,-11.03,y56h,4.2,redCorner,warmBarGlow,2);
  shopFront("Z+",-17.45,-14.68,-11.03,y56h,4.2,charcoal,warmBarGlow,2);
  for(let fl=0;fl<5;fl++){
    const wy=y56h+5.2+fl*3.15;
    winBand("Z+",-23.0,-15.0,-11.03,wy,1.55,5,charcoal);
    winBand("Z-",-23.0,-15.0,-25.05,wy,1.55,4,charcoal);
    winBand("X-",-24.2,-12.0,-23.44,wy,1.55,4,charcoal);
  }

  // 5B. 7 Lan Kwai Fong · Lan Kwai Place (X=-14.64..-10.20, 6F)
  const y7=gY(-12.4,-11.0);
  blockShell(-14.64,-10.20,-25.02,-11.01,0,y7+21.4,warmPlaster,roofDark,0.85);
  shopFront("Z+",-14.52,-10.32,-11.01,y7,4.15,charcoal,warmBarGlow,3);
  for(let fl=0;fl<5;fl++){
    const wy=y7+5.2+fl*3.15;
    winBand("Z+",-14.2,-10.6,-11.01,wy,1.55,2,charcoal);
    winBand("Z-",-14.2,-10.6,-25.02,wy,1.55,2,charcoal);
  }

  // 5C. 8–11 Lan Kwai Fong · 昌隆商業大廈 Cosmos Building (X=-10.24..7.40, 13F — 35 & 38!)
  // Leave REAL deep recessed lobby corridor at X=[-2.8, 0.0], Z=[-16.5, -10.96] (spatial probe target!)
  const y8=gY(-1.4,-10.96);
  box(body,creamWall,-6.5,y8+3.8,-18.0,7.4,y8+7.6,14.05);
  box(body,creamWall,3.7,y8+3.8,-18.0,7.4,y8+7.6,14.05);
  box(body,creamWall,-1.4,y8+3.8,-20.8,2.85,y8+7.6,8.4);
  box(base,carpetRed,-1.4,y8+0.12,-13.8,2.75,0.24,5.6);
  box(base,warmLobbyGlow,-1.4,y8+2.1,-16.52,2.5,3.5,0.12);
  box(base,creamWall,-1.4,y8+4.35,-13.8,2.9,0.45,5.8);
  // Pale-mint glazed entrance fascia "Cosmos Building / 昌隆商業大廈 / 蘭桂坊 8-11" + white stone piers
  box(base,mintFascia,-1.4,y8+4.55,-10.86,4.2,1.35,0.24);
  for(const px of [-3.15,0.35]){
    box(base,creamWall,px,y8+2.1,-10.88,0.68,3.9,0.32);
    box(base,ironBlack,px,y8+0.42,-10.86,0.72,0.84,0.34);
  }
  // Flanking classic LKF bar fronts (framed apertures with glowing interiors!)
  shopFront("Z+",-10.10,-3.55,-10.96,y8,4.1,woodLight,warmBarGlow,4,0.95,0.85,0.32);
  shopFront("Z+",0.72,7.25,-10.96,y8,4.35,charcoal,warmBarGlow,4,0.55,0.95,0.34);
  // 1/F black multi-pane casement pub windows overlooking LKF
  winBand("Z+",-9.8,6.9,-10.96,y8+5.4,2.3,6,ironBlack,winGlass);
  // Upper 11 floors (y=y8+8.2..46.8 m) of Cosmos Building (13F total)
  blockShell(-10.24,7.40,-25.01,-10.96,y8+8.2,46.8,creamWall,roofLight,0.95);
  for(let fl=0;fl<11;fl++){
    const wy=y8+9.0+fl*3.2;
    if(wy>45.0)break;
    winBand("Z+",-9.5,6.7,-10.96,wy,1.75,6,charcoal);
    winBand("Z-",-9.5,6.7,-25.01,wy,1.75,6,charcoal);
  }
  for(let fl=0;fl<6;fl++){
    const wy=26.5+fl*3.2;
    winBand("X-",-24.0,-12.0,-10.24,wy,1.6,4,charcoal);
    winBand("X+",-24.0,-12.0,7.40,wy,1.6,4,charcoal);
  }

  // 5D. 12 Lan Kwai Fong · 惠蘭樓 Wai Lan House (X=7.35..11.80, 6F — 39_feb2023_lkf28.jpg!)
  const y12=gY(9.6,-10.94);
  blockShell(7.35,11.80,-24.95,-10.94,0,y12+21.5,warmPlaster,roofDark,0.85);
  box(base,warmLobbyGlow,7.95,y12+1.7,-10.89,0.92,3.2,0.06);        // narrow illuminated stair portal on left
  box(base,ironBlack,7.45,y12+2.15,-10.86,0.16,4.3,0.18);
  shopFront("Z+",8.48,11.74,-10.94,y12,4.35,ironBlack,warmBarGlow,3);
  for(let fl=0;fl<5;fl++){
    const wy=y12+5.2+fl*3.15;
    winBand("Z+",7.8,11.4,-10.94,wy,1.55,2,charcoal);
    winBand("Z-",7.8,11.4,-24.95,wy,1.55,2,charcoal);
  }

  // 5E. 13–14 Lan Kwai Fong (X=11.75..20.60, 6F — twin walk-up bar terraces)
  const y13=gY(16.2,-10.91);
  blockShell(11.75,20.60,-24.94,-10.91,0,y13+21.6,creamWall,roofDark,0.85);
  shopFront("Z+",11.95,16.12,-10.91,gY(14.0,-10.91),4.2,bronze,warmBarGlow,3);
  shopFront("Z+",16.28,20.42,-10.91,gY(18.4,-10.91),4.2,charcoal,warmBarGlow,3);
  for(let fl=0;fl<5;fl++){
    const wy=y13+5.2+fl*3.15;
    winBand("Z+",12.2,20.1,-10.91,wy,1.55,4,charcoal);
    winBand("Z-",12.2,20.1,-24.94,wy,1.55,4,charcoal);
  }

  // 5F. 58–62 D'Aguilar St · 協興大廈 Grand Progress Building (X=20.55..36.65, 10F — 20 & 43!)
  const yGP=gY(28.6,-10.87);
  blockShell(20.55,36.65,-24.91,-10.87,0,yGP+34.5,slateWall,roofLight,0.95);
  // Signature crimson-red corner bar surround wrapping SW corner with framed glowing windows (43_lkf_may2022_08.jpg!)
  shopFront("Z+",28.65,36.62,-10.87,yGP,4.6,redCorner,warmBarGlow,5,1.25,0.90,0.42);
  shopFront("X+",-18.8,-10.88,36.65,yGP,4.6,redCorner,warmBarGlow,5,1.25,0.90,0.42);
  // Dark-bronze entrance lobby & adjacent bar on LKF side (20_feb2023_lkf29.jpg!)
  shopFront("Z+",20.72,24.55,-10.87,yGP,4.4,bronze,warmLobbyGlow,2,0.12,0.95,0.34);
  shopFront("Z+",24.65,28.55,-10.87,yGP,4.4,bronze,warmBarGlow,3,0.55,0.95,0.34);
  for(let fl=0;fl<8;fl++){
    const wy=yGP+5.8+fl*3.4;
    if(wy>yGP+32.5)break;
    box(body,terraTrim,28.6,wy-0.18,-10.84,16.15,0.22,0.18);
    box(body,terraTrim,36.68,wy-0.18,-17.9,0.18,0.22,14.1);
    winBand("Z+",21.2,36.0,-10.87,wy,1.85,6,charcoal);
    winBand("X+",-24.2,-11.5,36.65,wy,1.85,5,charcoal);
    winBand("Z-",21.2,36.0,-24.91,wy,1.85,6,charcoal);
  }

  // =========================================================================
  // 6. NE ENTRANCE LEG ROW (26 D'Aguilar, 1 LKF, 2–3 Lan Fong House, X=-37.3..-23.8)
  // =========================================================================

  // 6A. 26 D'Aguilar St (X=-31.51..-23.93, Z=11.47..24.68, 7F — 01 & 19!)
  blockShell(-31.51,-23.93,11.47,24.68,0,24.6,creamWall,roofLight,0.85);
  for(let fl=0;fl<6;fl++){
    const wy=4.4+fl*3.2;
    winBand("X+",12.4,23.8,-23.93,wy,1.55,4,charcoal);
    winBand("Z+",-30.8,-24.6,24.68,wy,1.65,3,charcoal);
  }
  shopFront("Z+",-31.2,-24.2,24.68,0.15,3.8,charcoal,warmBarGlow,3);

  // 6B. 24 D'Aguilar St (5F front podium) + 1 Lan Kwai Fong Tower (18F sleek limestone & blue glass shaft)
  blockShell(-37.30,-31.46,11.47,24.65,0,18.8,warmPlaster,roofDark,0.85);
  for(let fl=0;fl<4;fl++){
    const wy=4.4+fl*3.3;
    winBand("Z+",-36.7,-32.0,24.65,wy,1.75,2,charcoal);
    winBand("X-",12.2,23.8,-37.30,wy,1.75,4,charcoal);
  }
  shopFront("Z+",-37.0,-31.7,24.65,0.15,3.8,charcoal,warmBarGlow,2);
  // 1 Lan Kwai Fong slender commercial tower (18F, y_top=62.0 m)
  blockShell(-36.81,-23.97,5.97,11.49,0,62.0,limestone,roofLight,1.1);
  // Double-height brushed-brass "1 LAN KWAI FONG" lobby entrance on +X LKF face (framed aperture!)
  const y1lkf=gY(-23.97,8.7);
  shopFront("X+",6.25,11.20,-23.97,y1lkf,5.1,brassMat,warmLobbyGlow,3,0.10,1.15,0.40);
  // Full-height reflective blue curtain wall facing Lan Kwai Fong (+X) & rear (-X)
  box(body,towerBlue,-23.92,36.5,8.7,0.14,50.0,4.2);
  box(body,towerBlue,-36.84,36.5,8.7,0.14,50.0,4.2);
  for(let y=12.0;y<=61.0;y+=3.4){
    box(body,limestone,-23.90,y,8.7,0.22,0.36,5.5);
    box(body,limestone,-36.86,y,8.7,0.22,0.36,5.5);
  }
  for(let wy=26.5;wy<=58.5;wy+=3.4){
    winBand("Z+",-35.8,-25.0,11.49,wy,1.7,3,charcoal,towerBlue);
    winBand("Z-",-35.8,-25.0,5.97,wy,1.7,3,charcoal,towerBlue);
  }

  // 6C. 2–3 Lan Kwai Fong · 蘭芳樓 Lan Fong House (X=-36.75..-23.79, Z=-4.05..6.29, 6F — 19_feb2023_lkf25.jpg!)
  const y23=gY(-23.8,1.1);
  blockShell(-36.75,-23.79,-4.05,6.29,0,y23+21.0,creamWall,roofDark,0.85);
  shopFront("X+",-3.80,1.0,-23.79,y23,4.0,charcoal,warmBarGlow,3);
  shopFront("X+",1.20,6.05,-23.79,y23,4.0,charcoal,warmBarGlow,3);
  for(let fl=0;fl<5;fl++){
    const wy=y23+5.0+fl*3.15;
    winBand("X+",-3.4,5.6,-23.79,wy,1.55,4,charcoal);
    winBand("X-",-3.4,5.6,-36.75,wy,1.55,4,charcoal);
    winBand("Z-",-36.0,-24.6,-4.05,wy,1.55,4,charcoal);
  }

  // Distant-tier iconic street placeholders (replaced by sculpted Blender meshes in mapExterior & viewer!)
  if(far){
    for(const [lx,lz] of [[-15.8,20.8],[-15.8,8.5],[-15.8,-4.5],[-22.5,-4.5],[-4.0,-10.2],[14.0,-10.2],[31.0,-10.2]]){
      const ly=gY(lx,lz)+0.14;
      tube(base,ironBlack,lx,ly+2.1,lz,0.06,4.2,0.04,6);
      box(base,lampGlobe,lx,ly+3.9,lz,0.34,0.34,0.34);
    }
    box(base,creamWall,-14.85,gY(-14.85,22.15)+2.2,22.15,1.2,0.44,0.08);
    box(base,creamWall,36.55,gY(36.55,-5.45)+2.2,-5.45,0.08,0.44,1.2);
  }

  // =========================================================================
  // 7. CLOSE-UP & VIEWER DETAILS (Blender 5.2 assets, signage, flower stall, bars, night lights)
  // =========================================================================
  const nightCtrl=fine?fine.build():null;

  // =========================================================================
  // 8. DOCUMENTED VIEWER CAMERAS & NIGHT MODE SWITCH
  // =========================================================================
  const views={
    orbit:{target:[-2,42,0],theta:-0.36,phi:1.08,span:120,frameWidth:118,mobile:{span:130,frameWidth:94}},
    gateway:{target:[-17.2,4.6,9.5],theta:-0.08,phi:1.54,distance:19.5,fieldOfView:58,mobile:{distance:23.5,fieldOfView:66}},
    canopy:{target:[-5.2,4.4,21.8],theta:-0.28,phi:1.53,distance:14.2,fieldOfView:48,mobile:{distance:17.2,fieldOfView:58}},
    alley:{target:[13.0,5.8,-8.1],theta:-1.55,phi:1.50,distance:24.0,fieldOfView:54,mobile:{distance:27.0,fieldOfView:62}},
    upper:{target:[6.0,6.6,-8.1],theta:1.55,phi:1.52,distance:33.5,fieldOfView:52,mobile:{distance:36.5,fieldOfView:60}},
    tower:{target:[-4.0,49.0,12.0],theta:-0.42,phi:1.30,span:108,frameWidth:86,mobile:{span:118,frameWidth:74}},
    roofs:{target:[0,40,-2],theta:2.55,phi:1.02,span:120,frameWidth:118,mobile:{span:130,frameWidth:94}},
    // Full-frame night vista showcasing BOTH glowing street-level bars/lamps AND all 17 tiers of golden LED fins + crown!
    night:{target:[-4.5,48.5,6.0],theta:-0.38,phi:1.34,distance:112.0,fieldOfView:58,lightScale:[0.13,0.19,0.25],exposure:1.14,
      note:"蘭桂坊夜間燈光 · 加州大廈 17 層金色燈帶、星光幕牆與復古街燈",mobile:{distance:124.0,fieldOfView:64}}
  };

  const result=done(views);
  result.userData.setPreviewView=view=>{
    const isNight=view==="night";
    hk.strength.value=isNight?0.14:1.0;
    if(!far) barGlass.opacity=isNight?0.34:0.52;
    goldStrip.emissiveIntensity=isNight?2.45:0.55;
    warmBarGlow.emissiveIntensity=isNight?2.15:0.68;
    warmLobbyGlow.emissiveIntensity=isNight?1.65:0.60;
    lampGlobe.emissiveIntensity=isNight?2.85:0.95;
    starLed.emissiveIntensity=isNight?2.80:0.75;
    signWarm.emissiveIntensity=isNight?2.15:0.65;
    signNeonRed.emissiveIntensity=isNight?2.25:0.55;
    signNeonBlue.emissiveIntensity=isNight?2.10:0.50;
    if(nightCtrl) nightCtrl.setNight(isNight);
  };
  return result;
};
