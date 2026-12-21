// 利東街 · Lee Tung Avenue (200 Queen's Road East, Wan Chai — opened 2015, 2022–2026 condition)
// Local metres with heading=205.7° centered at [114.17234, 22.27572]:
//   Built in internal southern-facing frame then rotated 180° around Y at output so final +Z faces
//   25.7° NNE (Johnston Road & open Southorn Playground — unobstructed map-close!) and final -Z faces
//   205.7° SSW (Queen's Road East entrance, strictly 8.8+ m clear of Hopewell Centre across QRE!).
// Footprints derived from OSM ways 426652688, 148784061, 742775143..742775149, 742775155..742775157, 184798506
// and calibrated against 42 Wikimedia Commons photographs (2015–2026) + Hong Kong LandsD Z20 orthophoto.
window.buildLeeTungAvenue=detail=>{
  const kit=window.makeLandmarkParts("lee-tung-ave",detail);
  const {T,far,hk,pi,glass,metal,mat,box,tube,beam,slab,edge,ring,oval,tree,body,base,roof,ground,done}=kit;

  // =========================================================================
  // 1. ARCHITECTURAL PALETTE & PROCEDURAL METRIC TEXTURES (calibrated to photos)
  // =========================================================================
  // European fan-pattern granite sett cobble pavement — tiled on ~10 m square slabs so 1:1 aspect! (01, 08, 10, 16)
  const cobbleTex=hk.canvas(far?192:512,far?192:512,(c,W,H)=>{
    c.fillStyle="#6c645e";c.fillRect(0,0,W,H);
    const rng=hk.rng(7601),step=W/4;
    for(let row=-1;row<=6;row++)for(let col=-1;col<=5;col++){
      const cx=(col+(row&1?0.5:0))*step,cy=row*step*0.64;
      for(let r=1;r<=5;r++){
        const rr=r*(step*0.115),n=Math.max(5,Math.round(r*4.2));
        for(let k=0;k<n;k++){
          const a=-pi*0.86+(k+0.5)/n*pi*0.72;
          const sx=cx+Math.cos(a)*rr,sy=cy+Math.sin(a)*rr;
          const tone=96+Math.round(rng()*42),warm=Math.round((rng()-0.35)*14);
          c.save();c.translate(sx,sy);c.rotate(a+pi/2);
          c.fillStyle=`rgb(${tone+warm+6},${tone+Math.round(warm*0.4)},${tone-4})`;
          c.fillRect(-step*0.046,-step*0.036,step*0.092,step*0.072);
          c.restore();
        }
      }
    }
    for(let i=0;i<500;i++){
      c.fillStyle=i%2?"rgba(42,36,32,0.12)":"rgba(220,212,200,0.10)";
      c.fillRect(rng()*W,rng()*H,W*0.014,H*0.014);
    }
  });
  cobbleTex.repeat.set(3,3);
  const cobbleMat=new T.MeshStandardMaterial({map:cobbleTex,bumpMap:cobbleTex,bumpScale:.035,roughness:.88,metalness:.02});

  // Heritage terracotta red-brick texture (The Baker & The Bottleman & Piazza east row: 06, 08, 36)
  const brickTex=hk.canvas(far?128:256,far?128:256,(c,W,H)=>{
    c.fillStyle="#cfc6ba";c.fillRect(0,0,W,H);
    const rng=hk.rng(7602),rows=16,cols=8,rh=H/rows,cw=W/cols;
    for(let r=0;r<rows;r++)for(let k=-1;k<=cols;k++){
      const x=k*cw+(r&1?cw*0.5:0),y=r*rh,v=rng();
      c.fillStyle=`rgb(${Math.round(142+v*34)},${Math.round(58+v*22)},${Math.round(48+v*18)})`;
      c.fillRect(x+1.5,y+1.5,cw-3,rh-3);
    }
  });
  brickTex.repeat.set(2,2);
  const brickMat=new T.MeshStandardMaterial({map:brickTex,bumpMap:brickTex,bumpScale:.028,roughness:.84,metalness:.02});

  // Classical colonial shophouse materials (strictly matched to 2016–2026 photos!)
  const creamStone=mat(0xe3d9c6,.78,.03);       // rusticated buff-cream limestone ashlar
  const warmStone=mat(0xd3c5ae,.80,.03);        // core limestone masonry
  const paleTrim=mat(0xf2ecdf,.74,.03);         // crisp white-cream cornices, capitals & pilasters
  const salmonWall=mat(0xd99280,.82,.02);       // terracotta salmon-pink (Cooshti, Grace & Favour, Johnston E)
  const sageWall=mat(0xa8c6b8,.82,.02);         // colonial sage-mint green (Vivienne Tam, Piazza east)
  const ochreWall=mat(0xe2cd95,.80,.02);        // heritage ochre-yellow (King Bakery, Passione)
  const towerStone=mat(0xdcd1be,.76,.04);       // The Avenue residential champagne stone
  const towerAccent=mat(0x887a6a,.72,.06);      // residential bronze-taupe spandrel bands
  const sidewalkGranite=mat(0xcac4b8,.84,.02);  // pale granite promenade border slabs
  const kerbStone=mat(0x6c6862,.88,.02);        // dark grey granite plinth & kerbs
  const tactileMetal=metal(0xb0b6ba,.38);       // brushed stainless tactile strip
  const darkIron=metal(0x1b1e22,.34);           // Victorian cast iron lamps, benches, filigree rails
  const bronzeDark=metal(0x3a3028,.36);         // shopfront bronze framing & mullions
  const bronzeGold=metal(0xc9a350,.52);         // architectural gold trim, finials, archway fretwork
  const woodWarm=mat(0x7a4d2f,.72,.04);         // timber shopfronts (Baker & Bottleman, Passione, Spring Garden deck)
  const crimsonLacquer=mat(0xa21c22,.54,.06);   // ceremonial archway, 囍 monolith, QRE red window frames
  const roofTileTerra=mat(0xad4e36,.80,.02);    // Chinese terracotta cornice tile coping (06)
  const bridgeSoffit=mat(0x7c7b77,.76,.06);     // warm coffered architectural concrete-grey bridge soffit (10, 11, 42)
  const lawnGreen=mat(0x4f7a38,.92,.01);        // L5 podium garden turf & planter beds
  const hedgeDark=mat(0x2c5227,.90,.01);        // clipped evergreen planter hedges
  const blossomCrimson=mat(0xb2223c,.78,.02);   // deep-crimson balcony trailing flower accents (01, 03)
  const roofDeck=mat(0xb2aba0,.88,.02);         // L5/tower flat terrace paving
  const waterMat=mat(0x3c9ca8,.20,.18,{emissive:0x1b5c66,emissiveIntensity:.24}); // L5 fountain channels (25)

  // Reflective architectural glazing registered identically across far / mapExterior / viewer
  const shopGlass=glass("shop",0x1c2f3b,.36,12,1.6);
  if(!far){shopGlass.transparent=true;shopGlass.opacity=0.42;}
  const upperGlass=glass("upper",0x1c3140,.52,24,1.8);
  const towerGlass=glass("tower",0x245266,.58,36,2.0);
  const canopyGlass=glass("canopy",0x6692a4,.44,10,1.6);
  if(!far){canopyGlass.transparent=true;canopyGlass.opacity=0.46;}

  // Emissive lighting materials (dynamically boosted in "night" preview view!)
  // Warm boutique interior canvas texture so shopfronts show realistic warm lighting depth day & night!
  const shopIntTex=hk.canvas(far?64:256,far?64:256,(c,W,H)=>{
    const g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#ffe8b8");g.addColorStop(0.28,"#f2ca82");g.addColorStop(0.68,"#b88852");g.addColorStop(1,"#5e442c");
    c.fillStyle=g;c.fillRect(0,0,W,H);
    // Warm ceiling downlights & interior shelving silhouettes
    c.fillStyle="#fff5da";
    for(let x=W*0.18;x<W;x+=W*0.32){c.beginPath();c.arc(x,H*0.14,W*0.055,0,pi*2);c.fill();}
    c.fillStyle="rgba(72,46,26,0.38)";
    c.fillRect(W*0.08,H*0.42,W*0.84,H*0.05);
    c.fillRect(W*0.08,H*0.64,W*0.84,H*0.05);
    c.fillRect(W*0.08,H*0.82,W*0.84,H*0.18);
  });
  const warmShopGlow=new T.MeshStandardMaterial({map:shopIntTex,emissive:0xf4b654,emissiveMap:shopIntTex,emissiveIntensity:.72,roughness:.36,metalness:.02});
  const warmUpperGlow=mat(0xf4d89e,.40,0,{emissive:0xe6b462,emissiveIntensity:.32});
  const lampBulb=mat(0xfff4d6,.18,0,{emissive:0xffcf70,emissiveIntensity:.95});
  const lanternRedMat=mat(0xdc1b22,.38,.04,{emissive:0xb81418,emissiveIntensity:.52});
  const lanternGoldMat=mat(0xf8c636,.36,.04,{emissive:0xe49812,emissiveIntensity:.52});
  const fairyLightMat=mat(0xfff6dc,.16,0,{emissive:0xffe498,emissiveIntensity:.0});
  const uplightMat=mat(0xffe6b8,.25,0,{emissive:0xffcc72,emissiveIntensity:.18});
  const steelFrame=metal(0x454a52,.38);
  const whiteWrought=mat(0xf4f1ea,.56,.12);

  hk.masonry(creamStone,1.2,0.55,1);
  hk.masonry(warmStone,1.2,0.55,1);
  hk.masonry(towerStone,1.8,0.9,1);
  hk.masonry(sidewalkGranite,0.9,0.9,1);
  hk.masonry(roofDeck,1.4,1.4,1);

  // Close-detail module (strictly omitted in distant "map" tier!)
  const fine=far?null:window.ltaDetails(kit,{
    creamStone,warmStone,paleTrim,salmonWall,sageWall,ochreWall,brickMat,
    sidewalkGranite,kerbStone,tactileMetal,darkIron,bronzeDark,bronzeGold,
    woodWarm,crimsonLacquer,blossomPink:blossomCrimson,steelFrame,whiteWrought,hedgeDark,
    shopGlass,canopyGlass,warmShopGlow,lampBulb,lanternRedMat,lanternGoldMat,
    fairyLightMat,uplightMat
  });

  // =========================================================================
  // 2. SHARED COLONIAL ARCHITECTURE HELPERS (PROUD CLADDING — ZERO BURIED WINDOWS!)
  // =========================================================================
  const H_GF=4.6,H_1F=9.0,H_2F=13.4,H_ROOF=14.3;

  // Build one 3-storey neoclassical colonial shophouse facade along edge [x0,z0]->[x1,z1].
  // All architectural reliefs, colored cladding piers/spandrels, recessed glowing shopfronts & dark reflective
  // windows sit PROUD of t=0.0 (t=+0.05..+0.42) so nothing is EVER buried inside the podium core slab!
  function buildColonialFacade(p0,p1,opts={}){
    const {
      wallMat=creamStone,
      trimMat=paleTrim,
      frameMat=bronzeDark,
      bays=3,
      hasBalcony1=true,
      hasBalcony2=false,
      balconyStyle="iron", // "iron" | "stone" | "juliet"
      redWindowFrames=false,
      chineseRoofCoping=false,
      recessedArch1F=false
    }=opts;
    const e=edge(p0,p1);
    const L=e.w,bayW=L/bays;
    const winFrame=redWindowFrames?crimsonLacquer:frameMat;

    // Continuous colored spandrel cladding bands proud of core slab (t=0.02..0.24)
    e.panel(body,wallMat,0,0.22,0.12,L+0.08,0.44,0.22);        // G/F granite/stone plinth
    e.panel(body,wallMat,0,4.35,0.13,L+0.06,0.72,0.24);        // G/F frieze band
    e.panel(body,wallMat,0,8.82,0.13,L+0.06,0.92,0.24);        // 1/F spandrel band
    e.panel(body,wallMat,0,13.08,0.13,L+0.06,0.88,0.24);       // 2/F upper frieze
    e.panel(body,wallMat,0,H_ROOF-0.30,0.14,L+0.06,0.76,0.26); // Parapet wall in facade color!

    // Bold crisp white-cream neoclassical horizontal cornices & mouldings (t=0.26..0.44)
    e.panel(body,trimMat,0,H_GF+0.12,0.28,L+0.18,0.34,0.34);   // G/F entablature cornice
    e.panel(body,trimMat,0,H_1F+0.08,0.26,L+0.16,0.26,0.30);   // 1/F stringcourse
    e.panel(body,trimMat,0,H_2F+0.18,0.34,L+0.26,0.42,0.50);   // Overhanging neoclassical roof cornice
    e.panel(body,trimMat,0,H_ROOF+0.10,0.20,L+0.14,0.16,0.34); // Parapet coping cap
    if(chineseRoofCoping){
      e.panel(body,roofTileTerra,0,H_ROOF+0.24,0.34,L+0.28,0.24,0.38);
    }

    // Rhythmic classical piers & pilasters separating each bay (colored masonry + pale pilaster ribs!)
    for(let i=0;i<=bays;i++){
      const u=(i/bays-0.5)*L;
      const pw=(i===0||i===bays)?0.66:0.58;
      e.panel(body,wallMat,u,H_2F/2,0.14,pw,H_2F,0.26);
      e.panel(body,trimMat,u,H_GF/2,0.26,pw*0.64,H_GF,0.16);
      e.panel(body,trimMat,u,(H_GF+H_2F)/2,0.25,pw*0.56,H_2F-H_GF,0.14);
      e.panel(body,trimMat,u,H_GF-0.14,0.30,pw*0.84,0.18,0.22);
      e.panel(body,trimMat,u,H_2F-0.12,0.31,pw*0.88,0.22,0.24);
    }

    // Per-bay proud-framed shopfronts (G/F) and recessed reflective colonial windows (1/F & 2/F)
    for(let i=0;i<bays;i++){
      const u=((i+0.5)/bays-0.5)*L;
      const openW=Math.max(1.15,bayW-0.68);

      // --- G/F Recessed warm-lit glazed shopfront (backed at t=0.05, glazed at t=0.18, framed to t=0.28!) ---
      e.panel(body,warmShopGlow,u,2.08,0.05,openW-0.08,3.48,0.06);
      e.panel(body,shopGlass,u,2.08,0.18,openW-0.12,3.48,0.04);
      // Deep 3D bronze/timber surround reveal framing the shopfront opening
      for(const s of [-1,1]) e.panel(body,frameMat,u+s*(openW/2-0.05),2.12,0.16,0.12,3.62,0.24);
      e.panel(body,frameMat,u,3.88,0.16,openW,0.16,0.24);
      e.panel(body,frameMat,u,4.24,0.22,openW+0.08,0.50,0.16); // Fascia signboard backing
      if(!far){
        const panes=Math.max(2,Math.round(openW/1.25));
        for(let m=1;m<panes;m++){
          const mu=u+(m/panes-0.5)*(openW-0.18);
          e.panel(body,frameMat,mu,2.08,0.21,0.055,3.48,0.08);
        }
        e.panel(body,frameMat,u,3.15,0.21,openW-0.12,0.055,0.08);
      }

      // --- 1/F Tall colonial French doors / arched balcony (y=4.8..8.8) ---
      const w1W=Math.max(1.05,bayW-0.88);
      // Side masonry cheek strips in wallMat framing the narrower window opening
      const cheekW=Math.max(0.10,(bayW-w1W)/2-0.22);
      for(const s of [-1,1]) e.panel(body,wallMat,u+s*(w1W/2+cheekW/2),6.76,0.14,cheekW+0.12,3.55,0.24);
      if(recessedArch1F){
        // Deep arched loggia balcony (Cooshti Piazza pavilion style: 10, 11, 12!)
        e.panel(body,warmShopGlow,u,6.75,0.05,w1W,3.20,0.06);
        e.panel(body,upperGlass,u,6.75,0.14,w1W-0.16,3.15,0.05);
        e.panel(body,trimMat,u,8.52,0.34,w1W+0.5,0.44,0.68);
        e.panel(body,trimMat,u,4.90,0.36,w1W+0.4,0.20,0.72);
        e.panel(body,trimMat,u,5.94,0.58,w1W+0.25,0.12,0.20);
      } else {
        e.panel(body,trimMat,u,8.42,0.28,w1W+0.28,0.22,0.22); // pedimental lintel
        e.panel(body,trimMat,u,5.12,0.28,w1W+0.24,0.16,0.24); // window sill
        e.panel(body,warmUpperGlow,u,6.76,0.06,w1W-0.08,3.12,0.05);
        e.panel(body,upperGlass,u,6.76,0.16,w1W-0.12,3.12,0.04);
        for(const s of [-1,1]) e.panel(body,winFrame,u+s*(w1W/2-0.05),6.76,0.21,0.10,3.18,0.12);
        e.panel(body,winFrame,u,8.32,0.21,w1W,0.10,0.12);
        e.panel(body,winFrame,u,6.76,0.21,0.075,3.10,0.10);
        if(!far) e.panel(body,winFrame,u,7.52,0.21,w1W-0.12,0.06,0.09);
        if(hasBalcony1){
          const proj=balconyStyle==="juliet"?0.38:0.68;
          e.panel(body,trimMat,u,4.96,0.14+proj/2,w1W+0.28,0.22,proj+0.12);
          if(balconyStyle==="stone"){
            e.panel(body,trimMat,u,5.98,0.12+proj-0.04,w1W+0.24,0.12,0.18);
            if(far) e.panel(body,warmStone,u,5.48,0.12+proj-0.04,w1W+0.04,0.86,0.12);
          } else {
            e.panel(body,darkIron,u,5.98,0.14+proj-0.04,w1W+0.22,0.06,0.07);
            e.panel(body,darkIron,u,5.14,0.14+proj-0.04,w1W+0.22,0.05,0.06);
            // Open filigree return rails & slender corner/side pickets (ZERO solid black end sheets!)
            for(const s of [-1,1]){
              const su=u+s*(w1W/2+0.08);
              e.panel(body,darkIron,su,5.98,0.14+proj/2,0.05,0.055,proj);
              e.panel(body,darkIron,su,5.14,0.14+proj/2,0.045,0.05,proj);
              e.panel(body,darkIron,su,5.56,0.14+proj-0.04,0.045,0.88,0.045);
              if(!far&&proj>0.42) e.panel(body,darkIron,su,5.56,0.14+proj*0.48,0.028,0.84,0.028);
            }
            const bars=far?3:Math.max(5,Math.round(w1W*4.0));
            for(let b=0;b<bars;b++){
              const bu=u+(b/(bars-1)-0.5)*(w1W+0.06);
              e.panel(body,darkIron,bu,5.56,0.14+proj-0.04,0.028,0.84,0.032);
            }
            if(!far&&balconyStyle==="juliet"){
              // Organic dark-green trailing foliage tufts dotted with small deep-crimson blooms (01, 03!)
              const tufts=Math.max(3,Math.round(w1W*1.6));
              for(let k=0;k<tufts;k++){
                const fu=u+((k+0.5)/tufts-0.5)*(w1W*0.76);
                const [fx,fy,fz]=e.pt(fu,5.68-(k%2)*0.10,0.22+proj);
                oval(body,k%2?hedgeDark:lawnGreen,fx,fy,fz,0.24,0.26,0.20);
                if(k%2===0){
                  const [bx,by,bz]=e.pt(fu+0.04,5.64,0.34+proj);
                  oval(body,blossomCrimson,bx,by,bz,0.12,0.13,0.10);
                }
              }
            }
          }
        }
      }

      // --- 2/F Upper neoclassical windows & optional balcony (y=9.3..13.0) ---
      const w2W=Math.max(1.0,bayW-0.94);
      const cheek2W=Math.max(0.10,(bayW-w2W)/2-0.22);
      for(const s of [-1,1]) e.panel(body,wallMat,u+s*(w2W/2+cheek2W/2),11.08,0.14,cheek2W+0.12,3.45,0.24);
      e.panel(body,trimMat,u,12.66,0.28,w2W+0.26,0.20,0.20);
      e.panel(body,trimMat,u,9.48,0.28,w2W+0.22,0.16,0.22);
      e.panel(body,warmUpperGlow,u,11.08,0.06,w2W-0.08,3.02,0.05);
      e.panel(body,upperGlass,u,11.08,0.16,w2W-0.12,3.02,0.04);
      for(const s of [-1,1]) e.panel(body,winFrame,u+s*(w2W/2-0.05),11.08,0.21,0.09,3.06,0.11);
      e.panel(body,winFrame,u,12.56,0.21,w2W,0.09,0.11);
      e.panel(body,winFrame,u,11.08,0.21,0.065,2.98,0.09);
      if(hasBalcony2){
        const proj=0.62;
        e.panel(body,trimMat,u,9.34,0.14+proj/2,w2W+0.26,0.20,proj+0.10);
        if(balconyStyle==="stone"){
          e.panel(body,trimMat,u,10.30,0.12+proj-0.04,w2W+0.22,0.11,0.16);
          if(far) e.panel(body,warmStone,u,9.82,0.12+proj-0.04,w2W+0.04,0.82,0.12);
        } else {
          e.panel(body,darkIron,u,10.30,0.14+proj-0.04,w2W+0.20,0.055,0.06);
          const bars=far?3:Math.max(5,Math.round(w2W*3.8));
          for(let b=0;b<bars;b++){
            const bu=u+(b/(bars-1)-0.5)*(w2W+0.04);
            e.panel(body,darkIron,bu,9.82,0.14+proj-0.04,0.026,0.84,0.028);
          }
        }
      }
    }
  }

  // Secondary/outer neoclassical facade (Amoy St, Spring Garden Lane, rear edges — NEVER blank!)
  function buildOuterFacade(p0,p1,wallMat=warmStone,trimMat=paleTrim){
    const e=edge(p0,p1);
    const L=e.w;
    if(L<2.2) return;
    const cols=Math.max(1,Math.round(L/4.2));
    e.panel(body,trimMat,0,H_GF+0.10,0.10,L+0.10,0.28,0.22);
    e.panel(body,trimMat,0,H_1F+0.06,0.09,L+0.08,0.22,0.18);
    e.panel(body,trimMat,0,H_2F+0.16,0.16,L+0.16,0.34,0.34);
    e.panel(body,trimMat,0,H_ROOF+0.08,0.08,L+0.10,0.14,0.26);
    for(let i=0;i<cols;i++){
      const u=((i+0.5)/cols-0.5)*L,w=Math.min(2.4,L/cols*0.62);
      for(const wy of [2.4,6.75,11.05]){
        const wh=wy<4?2.9:2.55;
        e.panel(body,bronzeDark,u,wy,0.06,w+0.16,wh+0.16,0.12);
        e.panel(body,upperGlass,u,wy,0.13,w,wh,0.05);
        e.panel(body,trimMat,u,wy-wh/2-0.08,0.12,w+0.22,0.12,0.16);
      }
    }
  }

  // Helper: inset polygon by scale factor around its centroid for graceful architectural stepped setbacks
  function insetPoly(poly,scale){
    const cx=poly.reduce((s,p)=>s+p[0],0)/poly.length;
    const cz=poly.reduce((s,p)=>s+p[1],0)/poly.length;
    return poly.map(([x,z])=>[cx+(x-cx)*scale,cz+(z-cz)*scale]);
  }

  // Stepped Residential Podium Base (The Avenue Towers 1, 2, 3 — y=14.3..27.5 m)
  // Uses ring(poly, ...) so EVERY window, mullion & glass balcony AUTOMATICALLY faces outward!
  // Carefully stepped & proportioned to showcase the iconic 200 m colonial pedestrian boulevard!
  function buildTowerBase(poly,yBase,yTop,withSkyCrown=false){
    const yTrans=yBase+4.4;
    // Tier 1: L5–L6 Neoclassical Transfer Clubhouse Base (yBase .. yTrans)
    slab(body,towerStone,poly,yBase,4.4);
    ring(poly,e=>{
      if(e.w<2.2) return;
      e.panel(body,paleTrim,0,yTrans-0.25,0.28,e.w+0.40,0.52,0.58);
      e.panel(body,paleTrim,0,yTrans-1.05,0.16,e.w+0.22,0.22,0.34);
      if(e.w>5.0){
        const bays=Math.max(2,Math.round(e.w/4.2));
        for(let i=0;i<bays;i++){
          const u=((i+0.5)/bays-0.5)*(e.w-1.4),bw=Math.max(1.4,(e.w-1.8)/bays-0.55);
          e.panel(body,bronzeDark,u,yBase+2.15,0.06,bw+0.14,2.65,0.12);
          e.panel(body,towerGlass,u,yBase+2.15,0.13,bw,2.52,0.05);
        }
      }
    });

    // Tier 2: Graceful Setback Lower Residential Shaft (87% inset so stepped sky-terrace wraps perimeter!)
    const upperPoly=insetPoly(poly,0.87);
    const hShaft=yTop-yTrans;
    slab(body,towerStone,upperPoly,yTrans,hShaft);
    slab(roof,roofDeck,upperPoly,yTop,0.18);
    // Landscaped sky-terrace planting strips around the stepped setback ledge (y=yTrans+0.2)
    slab(roof,lawnGreen,insetPoly(poly,0.94),yTrans,0.16);

    const floors=Math.max(2,Math.round(hShaft/3.15));
    ring(upperPoly,e=>{
      if(e.w<2.4) return;
      // Architectural crown parapet & cornice cap
      e.panel(roof,towerStone,0,yTop+0.62,0.04,e.w+0.08,1.15,0.36);
      e.panel(roof,paleTrim,0,yTop+1.26,0.16,e.w+0.26,0.26,0.50);
      // Outward-facing reflective teal-blue curtain-wall bays & projecting glass balconies (11, 12, 19!)
      const cols=Math.max(1,Math.floor(e.w/4.2));
      for(let fl=0;fl<floors;fl++){
        const fy=yTrans+1.55+fl*3.15;
        e.panel(body,towerAccent,0,fy-1.42,0.10,e.w+0.06,0.24,0.22);
        for(let c=0;c<cols;c++){
          const u=((c+0.5)/cols-0.5)*(e.w-1.0);
          const bw=Math.min(3.1,(e.w-1.4)/cols-0.48);
          if(bw<1.0) continue;
          e.panel(body,bronzeDark,u,fy,0.06,bw+0.12,2.46,0.10);
          e.panel(body,towerGlass,u,fy,0.12,bw,2.38,0.05);
          // Alternating projecting glass residential balconies (iconic rhythm in 11 & 12!)
          if(!far&&((c+fl)%2===0)&&e.w>7.0){
            e.panel(body,paleTrim,u,fy-1.15,0.50,bw*0.74,0.18,0.92);
            e.panel(body,canopyGlass,u,fy-0.58,0.94,bw*0.74,0.98,0.05);
            e.panel(body,bronzeDark,u,fy-0.08,0.94,bw*0.76,0.06,0.07);
          }
        }
      }
    });
    if(withSkyCrown){
      const cx=upperPoly.reduce((s,p)=>s+p[0],0)/upperPoly.length;
      const cz=upperPoly.reduce((s,p)=>s+p[1],0)/upperPoly.length;
      box(roof,towerStone,cx,yTop+1.8,cz,8.5,1.8,9.5,0.5445);
      box(roof,paleTrim,cx,yTop+2.76,cz,9.0,0.26,10.0,0.5445);
    }
  }

  // =========================================================================
  // 3. TIGHTLY-FITTED GROUND PLINTH & 1:1 FAN-COBBLE PROMENADE (scenery: lee-tung-ave_ground)
  // =========================================================================
  // Strictly hugs 200 QRE — stops cleanly at Z=+76.5 (8.8+ m CLEAR north of Hopewell's Z=+85.3..86.7!)
  // and notches cleanly clear of 202 QRE (X>8.2, Z>70.2)!
  const siteGroundPoly=[
    [-26.5,-54.0],[-35.0,-64.2],[-21.6,-73.2],[-10.0,-75.2],[1.4,-68.4],
    [14.2,-47.4],[27.8,-51.2],[39.2,-32.4],[39.4,-15.2],[21.2,-15.0],
    [21.2,18.6],[22.6,29.8],[22.6,70.0],[8.2,70.2],[8.0,76.5],
    [-11.8,76.5],[-13.5,66.2],[-24.2,66.2],[-24.8,22.4],[-14.6,22.4],
    [-14.6,-10.5],[-27.6,-30.5]
  ];
  slab(ground,kerbStone,siteGroundPoly,-0.28,0.28);
  slab(ground,sidewalkGranite,siteGroundPoly,0.0,0.06);

  // Fan-pattern European granite cobble boulevard tiled in ~10 m squares so ZERO UV stretching!
  for(let z=-32;z<=72;z+=9.5){
    box(ground,cobbleMat,4.65,0.075,z,6.8,0.04,9.6);
  }
  // Central Piazza Open Courtyard Cobbles (tiled 2x3 squares!)
  for(const cx of [-9.2,-2.2]) for(const cz of [-4.5,6.0,16.5]){
    box(ground,cobbleMat,cx,0.075,cz,7.2,0.04,10.8);
  }
  // Circular decorative inlaid limestone medallion right in the heart of Central Piazza (X=-0.8, Z=+5.5)
  tube(ground,paleTrim,-0.8,0.088,5.5,4.15,0.032,4.15,far?16:36);
  tube(ground,cobbleMat,-0.8,0.094,5.5,3.55,0.032,3.55,far?16:36);
  tube(ground,warmStone,-0.8,0.100,5.5,1.45,0.032,1.45,far?12:24);
  // Spring Garden Lane East Side-Passage Cobbles (2 square tiles)
  for(const cx of [11.5,18.8]) box(ground,cobbleMat,cx,0.075,24.3,7.4,0.04,11.2);
  // Curved Bend & Angled Northern Boulevard Leg (4 square tiles along 31.2° NNW corridor!)
  const northAng=0.5445;
  for(let i=0;i<5;i++){
    const t=0.06+i*0.21;
    const nx=4.68+(-17.9-4.68)*t,nz=-35.63+(-73.2-(-35.63))*t;
    box(ground,cobbleMat,nx,0.076,nz,7.2,0.04,10.2,northAng);
  }
  tube(ground,cobbleMat,3.6,0.076,-36.0,5.0,0.04,5.0,far?12:24);

  // Crisp brushed-stainless tactile paving guide strips flanking both sides of the cobble promenade (01, 08, 28)
  for(const tx of [1.10,8.20]){
    box(ground,tactileMetal,tx,0.088,48.0,0.34,0.018,46.0);
    if(tx>5) box(ground,tactileMetal,tx,0.088,-6.0,0.34,0.018,48.0);
  }
  // Johnston Road entrance wide illuminated granite steps on Tower 1 west corner (07_2023_12.jpg, 32)
  for(let s=0;s<4;s++){
    box(ground,sidewalkGranite,-21.4+s*0.32,0.08+s*0.14,-70.8+s*0.52,11.5,0.14,0.44,northAng);
    box(ground,uplightMat,-21.4+s*0.32,0.145+s*0.14,-70.95+s*0.52,11.2,0.03,0.06,northAng);
  }

  // =========================================================================
  // 4. FOUR 3-STOREY NEOCLASSICAL COLONIAL ARCADE PODIUMS (exact OSM polygons)
  // =========================================================================
  // --- 4A. WEST-SOUTH PODIUM (way/742775149: QRE West Corner -> Central Piazza South) ---
  const polyWS=[
    [-23.6,23.2],[0.1,22.9],[0.5,68.5],[-3.0,72.0],[-9.4,72.1],
    [-13.0,68.7],[-13.0,65.4],[-23.4,65.5]
  ];
  slab(body,warmStone,polyWS,0,H_ROOF);
  slab(roof,roofDeck,polyWS,H_ROOF,0.12);
  // Inner boulevard facade (+X face along X=0.1..0.5, Z=22.9..68.5): 4 distinct colonial shophouses!
  buildColonialFacade([0.5,68.5],[0.4,56.5],{
    wallMat:creamStone,bays:3,hasBalcony1:true,hasBalcony2:true,balconyStyle:"stone",
    redWindowFrames:true,chineseRoofCoping:true
  });
  buildColonialFacade([0.4,56.5],[0.3,45.0],{
    wallMat:creamStone,bays:3,hasBalcony1:true,hasBalcony2:false,balconyStyle:"iron"
  });
  buildColonialFacade([0.3,45.0],[0.2,34.0],{
    wallMat:ochreWall,bays:3,hasBalcony1:true,hasBalcony2:false,balconyStyle:"stone"
  });
  buildColonialFacade([0.2,34.0],[0.1,22.9],{
    wallMat:ochreWall,bays:3,hasBalcony1:true,hasBalcony2:false,balconyStyle:"iron",frameMat:woodWarm
  });
  // Chamfered QRE entrance corner facing south (+Z, Vincenzo Capuano / 金滿庭: 06, 08!)
  buildColonialFacade([-3.0,72.0],[0.5,68.5],{wallMat:creamStone,bays:1,hasBalcony1:false,redWindowFrames:true,chineseRoofCoping:true});
  buildColonialFacade([-9.4,72.1],[-3.0,72.0],{
    wallMat:creamStone,bays:2,hasBalcony1:true,hasBalcony2:true,balconyStyle:"stone",
    redWindowFrames:true,chineseRoofCoping:true
  });
  buildColonialFacade([0.1,22.9],[-13.0,23.05],{wallMat:creamStone,bays:3,hasBalcony1:true,balconyStyle:"iron"});
  buildOuterFacade([-13.0,23.05],[-23.6,23.2],creamStone);
  buildOuterFacade([-23.6,23.2],[-23.4,65.5],warmStone);
  buildOuterFacade([-23.4,65.5],[-13.0,65.4],warmStone);
  buildOuterFacade([-13.0,68.7],[-9.4,72.1],creamStone);

  // --- 4B. EAST-SOUTH RETAIL PODIUM (way/742775144: QRE East Corner -> Spring Garden Lane Passage) ---
  const polyES=[[9.14,30.59],[21.42,30.41],[21.81,69.89],[8.65,69.14]];
  slab(body,warmStone,polyES,0,H_ROOF);
  slab(roof,roofDeck,polyES,H_ROOF,0.12);
  // Inner boulevard facade (-X face along X=8.65..9.14): 4 verified colorful shophouses!
  buildColonialFacade([9.14,30.59],[9.02,40.2],{
    wallMat:salmonWall,bays:2,hasBalcony1:true,hasBalcony2:false,balconyStyle:"iron"
  });
  buildColonialFacade([9.02,40.2],[8.90,49.8],{
    wallMat:sageWall,bays:2,hasBalcony1:true,hasBalcony2:false,balconyStyle:"iron"
  });
  buildColonialFacade([8.90,49.8],[8.77,59.4],{
    wallMat:creamStone,bays:3,hasBalcony1:true,hasBalcony2:false,balconyStyle:"iron"
  });
  buildColonialFacade([8.77,59.4],[8.65,69.14],{
    wallMat:brickMat,bays:3,hasBalcony1:true,hasBalcony2:false,balconyStyle:"iron",frameMat:woodWarm
  });
  buildColonialFacade([8.65,69.14],[21.81,69.89],{wallMat:brickMat,bays:3,hasBalcony1:false,frameMat:woodWarm});
  buildColonialFacade([21.42,30.41],[9.14,30.59],{wallMat:salmonWall,bays:3,hasBalcony1:true,balconyStyle:"iron"});
  buildOuterFacade([21.81,69.89],[21.42,30.41],warmStone);

  // --- 4C. EAST-NORTH PODIUM (way/742775148: Central Piazza East -> Iconic Curved Bend -> Johnston Rd East) ---
  const polyEN=[
    [7.19,18.14],[20.04,18.0],[20.01,-15.72],[38.42,-15.96],[38.23,-32.13],
    [27.09,-50.43],[15.22,-43.23],[0.48,-67.46],[-5.38,-63.91],
    [9.07,-40.11],[7.97,-38.97],[7.22,-37.59],[6.83,-36.07],[6.86,-34.49],[6.92,-25.58]
  ];
  slab(body,warmStone,polyEN,0,H_ROOF);
  slab(roof,roofDeck,polyEN,H_ROOF,0.12);
  buildColonialFacade([7.05,5.5],[7.19,18.14],{wallMat:creamStone,bays:3,hasBalcony1:true,hasBalcony2:true,balconyStyle:"iron"});
  buildColonialFacade([6.99,-5.0],[7.05,5.5],{wallMat:sageWall,bays:3,hasBalcony1:true,hasBalcony2:true,balconyStyle:"stone"});
  buildColonialFacade([6.95,-15.5],[6.99,-5.0],{wallMat:brickMat,bays:3,hasBalcony1:false,hasBalcony2:false});
  buildColonialFacade([6.92,-25.58],[6.95,-15.5],{wallMat:ochreWall,bays:3,hasBalcony1:true,balconyStyle:"iron"});
  buildColonialFacade([6.86,-34.49],[6.92,-25.58],{wallMat:creamStone,bays:2,hasBalcony1:false});
  // Iconic Concave Curved Bend (01, 03, 38!)
  const bendPts=[[9.07,-40.11],[7.97,-38.97],[7.22,-37.59],[6.83,-36.07],[6.86,-34.49]];
  for(let i=0;i<bendPts.length-1;i++){
    buildColonialFacade(bendPts[i],bendPts[i+1],{wallMat:creamStone,bays:1,hasBalcony1:false,redWindowFrames:true});
  }
  // Northern NNW Leg East Wall ([9.07,-40.11] -> [-5.38,-63.91])
  const nEastSplit=(t)=>[9.07+(-5.38-9.07)*t,-40.11+(-63.91-(-40.11))*t];
  buildColonialFacade(nEastSplit(0.35),nEastSplit(0.0),{wallMat:creamStone,bays:3,hasBalcony1:true,balconyStyle:"juliet"});
  buildColonialFacade(nEastSplit(0.72),nEastSplit(0.35),{wallMat:warmStone,bays:3,hasBalcony1:true,balconyStyle:"juliet"});
  buildColonialFacade(nEastSplit(1.0),nEastSplit(0.72),{wallMat:salmonWall,bays:2,hasBalcony1:true,balconyStyle:"juliet"});
  buildColonialFacade([0.48,-67.46],[-5.38,-63.91],{wallMat:salmonWall,bays:2,hasBalcony1:false});
  buildColonialFacade([7.19,18.14],[20.04,18.0],{wallMat:creamStone,bays:3,hasBalcony1:true,balconyStyle:"iron"});
  buildOuterFacade([20.04,18.0],[20.01,-15.72],warmStone);
  buildOuterFacade([20.01,-15.72],[38.42,-15.96],warmStone);
  buildOuterFacade([38.42,-15.96],[38.23,-32.13],warmStone);
  buildOuterFacade([38.23,-32.13],[27.09,-50.43],warmStone);
  buildOuterFacade([27.09,-50.43],[15.22,-43.23],warmStone);
  buildOuterFacade([15.22,-43.23],[0.48,-67.46],warmStone);

  // --- 4D. WEST-NORTH PODIUM (way/742775146: Central Piazza North Pavilion -> Johnston Rd West Colonnade Portal) ---
  const polyWN=[
    [-13.8,-10.95],[-1.7,-11.23],[-2.26,-40.05],[-21.22,-71.21],
    [-33.95,-63.51],[-27.14,-52.33],[-26.92,-30.85],[-13.99,-31.05]
  ];
  slab(body,warmStone,polyWN,0,H_ROOF);
  slab(roof,roofDeck,polyWN,H_ROOF,0.12);
  // Central Piazza North Pavilion (salmon-pink flanking wings + cream recessed arched balcony Cooshti: 10, 11, 12, 29!)
  buildColonialFacade([-13.8,-10.95],[-10.6,-11.02],{wallMat:salmonWall,bays:1,hasBalcony1:false});
  buildColonialFacade([-10.6,-11.02],[-4.6,-11.16],{
    wallMat:creamStone,bays:1,hasBalcony1:true,recessedArch1F:true,balconyStyle:"stone"
  });
  buildColonialFacade([-4.6,-11.16],[-1.7,-11.23],{wallMat:salmonWall,bays:1,hasBalcony1:false});
  buildColonialFacade([-1.7,-11.23],[-2.0,-26.0],{wallMat:creamStone,bays:4,hasBalcony1:true,balconyStyle:"juliet"});
  buildColonialFacade([-2.0,-26.0],[-2.26,-40.05],{wallMat:warmStone,bays:3,hasBalcony1:true,balconyStyle:"juliet"});
  const nWestSplit=(t)=>[-2.26+(-21.22-(-2.26))*t,-40.05+(-71.21-(-40.05))*t];
  buildColonialFacade(nWestSplit(0.0),nWestSplit(0.32),{wallMat:creamStone,bays:3,hasBalcony1:true,balconyStyle:"juliet"});
  buildColonialFacade(nWestSplit(0.32),nWestSplit(0.68),{wallMat:creamStone,bays:3,hasBalcony1:true,balconyStyle:"juliet"});
  buildColonialFacade(nWestSplit(0.68),nWestSplit(1.0),{wallMat:creamStone,bays:3,hasBalcony1:true,balconyStyle:"juliet",frameMat:bronzeDark});

  // TOWER 1 GRAND DOUBLE-HEIGHT CREAM STONE COLONNADE PORTAL ON JOHNSTON ROAD (07_2023_12.jpg, 18_johnston_night.jpg!)
  // Remember: edge([-21.22,-71.21],[-33.95,-63.51]) has outward +t pointing NNW toward Johnston Road!
  const jEdge=edge([-21.22,-71.21],[-33.95,-63.51]);
  for(const u of [-4.6,4.6]){
    jEdge.panel(body,creamStone,u,9.3,0.95,2.35,18.6,2.35);
    jEdge.panel(body,paleTrim,u,1.2,0.95,2.58,2.4,2.58);
    jEdge.panel(body,paleTrim,u,12.8,0.95,2.56,0.45,2.56);
    jEdge.panel(body,paleTrim,u,18.2,0.95,2.68,0.85,2.68);
    if(!far) for(let ry=2.6;ry<=17.2;ry+=1.45) jEdge.panel(body,warmStone,u,ry,0.95,2.42,0.08,2.42);
  }
  jEdge.panel(body,creamStone,0,17.9,0.95,12.8,1.95,2.50);
  jEdge.panel(body,paleTrim,0,18.95,1.08,13.2,0.42,2.82);
  jEdge.panel(body,creamStone,0,12.85,0.65,10.2,1.15,1.80);
  jEdge.panel(body,canopyGlass,0,13.95,1.45,7.2,1.15,0.08);
  // Warm recessed DAN RYAN'S arched restaurant facade cleanly proud of core wall inside the grand colonnade!
  jEdge.panel(body,warmShopGlow,0,2.2,0.08,6.8,3.6,0.10);
  jEdge.panel(body,bronzeDark,0,4.2,0.28,7.2,0.75,0.22);
  jEdge.panel(body,shopGlass,0,2.1,0.22,6.6,3.4,0.06);
  jEdge.panel(body,warmUpperGlow,0,7.5,0.08,6.4,3.8,0.10);
  jEdge.panel(body,upperGlass,0,7.5,0.22,6.2,3.6,0.06);
  buildOuterFacade([-33.95,-63.51],[-27.14,-52.33],warmStone);
  buildOuterFacade([-27.14,-52.33],[-26.92,-30.85],warmStone);
  buildOuterFacade([-26.92,-30.85],[-13.99,-31.05],warmStone);
  buildOuterFacade([-13.99,-31.05],[-13.8,-10.95],warmStone);

  // =========================================================================
  // 5. THREE AUTHENTIC ELEVATED PLANTED SKY-BRIDGES (way/742775147, 742775145, 742775143)
  // =========================================================================
  // 5A. Central Piazza Longitudinal Sky-Bridge (way/742775147: 34 m span over Central Piazza! 10, 11, 12, 29)
  {
    const br=edge([-7.4,22.9],[-7.4,-11.1]);
    br.panel(body,bridgeSoffit,0,11.48,0,br.w+0.6,0.22,3.45);
    br.panel(body,creamStone,0,12.42,0,br.w+0.6,1.68,3.65);
    br.panel(body,paleTrim,0,13.38,0,br.w+0.6,0.28,3.92);
    if(!far) for(let u=-br.w/2+1.2;u<br.w/2-1.0;u+=2.2) br.panel(body,bronzeDark,u,11.34,0,0.18,0.10,3.25);
    for(const s of [-1,1]){
      br.panel(body,darkIron,0,14.15,s*1.76,br.w,0.08,0.08);
      br.panel(body,hedgeDark,0,13.95,s*1.42,br.w-0.8,0.78,0.68);
      if(!far) for(let u=-br.w/2+2;u<br.w/2-1;u+=3.5) br.panel(body,lawnGreen,u,14.22,s*1.48,1.9,0.52,0.76);
    }
  }

  // 5B. Northern Bend Transverse Sky-Bridge (way/742775145: 01, 10, 11, 12, 38)
  {
    const br=edge([-2.1,-31.4],[6.9,-25.6]);
    br.panel(body,bridgeSoffit,0,11.65,0,br.w+1.2,0.22,3.30);
    br.panel(body,creamStone,0,12.58,0,br.w+1.2,1.65,3.55);
    br.panel(body,paleTrim,0,13.52,0,br.w+1.2,0.26,3.82);
    for(const s of [-1,1]){
      br.panel(body,paleTrim,0,14.08,s*1.66,br.w+0.8,0.92,0.26);
      br.panel(body,hedgeDark,0,14.35,s*1.22,br.w-0.6,0.72,0.62);
    }
    tree(roof,1.2,14.0,-29.2,4.4);
    tree(roof,4.4,14.0,-27.2,4.1);
  }

  // 5C. Southeast 3-Tier Stacked Colonnade Sky-Bridge (way/742775143: Spring Garden Lane passage! 42!)
  {
    const br=edge([12.4,18.0],[12.8,30.6]);
    for(const [ly,hasPlants] of [[4.65,false],[9.05,false],[13.45,true]]){
      br.panel(body,bridgeSoffit,0,ly-0.12,0,br.w+0.8,0.20,4.2);
      br.panel(body,creamStone,0,ly+0.32,0,br.w+0.8,0.68,4.4);
      br.panel(body,paleTrim,0,ly+0.72,0,br.w+0.8,0.18,4.6);
      // Warm recessed ceiling downlight spots under each stacked bridge tier (evidenced in 42!)
      if(!far) for(const u of [-3.6,0,3.6]) for(const s of [-0.95,0.95]){
        br.panel(body,lampBulb,u,ly-0.23,s,0.26,0.04,0.26);
      }
      for(const s of [-1,1]){
        for(const u of [-4.2,0,4.2]) br.panel(body,paleTrim,u,ly+1.28,s*2.05,0.46,1.02,0.42);
        br.panel(body,darkIron,0,ly+1.72,s*2.05,br.w,0.07,0.08);
        if(!far){
          for(let u=-br.w/2+0.6;u<br.w/2-0.4;u+=0.42) br.panel(body,darkIron,u,ly+1.26,s*2.05,0.03,0.88,0.03);
        }
        if(hasPlants) br.panel(body,hedgeDark,0,ly+1.35,s*1.52,br.w-0.8,0.95,0.78);
      }
    }
    tree(roof,12.6,14.2,24.3,4.2);
  }

  // =========================================================================
  // 6. CENTRAL PIAZZA ESCALATOR PAVILION, TERRACED PLANTERS & SPRING GARDEN DECK
  // =========================================================================
  {
    const px=-8.4,pz=7.5;
    box(base,kerbStone,px,0.16,pz,5.8,0.20,10.6);
    box(base,bronzeDark,px,0.28,pz+0.4,4.2,0.12,8.4);
    for(const [cx,cz] of [[px-2.5,pz-4.8],[px+2.5,pz-4.8],[px-2.5,pz+0.2],[px+2.5,pz+0.2],[px-2.5,pz+4.6],[px+2.5,pz+4.6]]){
      box(base,steelFrame,cx,2.15,cz,0.26,4.15,0.26);
    }
    box(base,steelFrame,px,4.08,pz-4.8,5.4,0.42,0.34);
    box(base,steelFrame,px,4.08,pz+4.6,5.4,0.42,0.34);
    for(const sx of [-2.5,2.5]) box(base,steelFrame,px+sx,4.08,pz,0.32,0.36,10.0);
    box(base,canopyGlass,px,4.34,pz,6.2,0.08,11.0);
    for(const ex of [px-1.05,px+1.05]){
      beam(base,steelFrame,[ex,0.42,pz+4.2],[ex,-0.08,pz-3.6],0.86,0.38);
      for(const s of [-0.46,0.46]){
        beam(base,canopyGlass,[ex+s,1.02,pz+4.2],[ex+s,0.52,pz-3.6],0.05,0.88);
        beam(base,darkIron,[ex+s,1.46,pz+4.2],[ex+s,0.96,pz-3.6],0.09,0.08);
      }
    }
    for(let i=0;i<3;i++) box(base,sidewalkGranite,px,0.10+i*0.12,pz+5.6-i*0.36,5.2,0.12,0.38);
  }

  // Lush layered green shrub beds in Central Piazza limestone planters (10_2026_08_3.jpg — ZERO flat pink slabs!)
  for(const [x,z,w,d] of [
    [-8.4,-4.2,6.4,5.4],[-8.4,16.8,6.6,5.2],[-12.6,6.8,2.6,12.5],[-2.4,17.2,3.4,4.2]
  ]){
    box(base,warmStone,x,0.34,z,w,0.58,d);
    box(base,paleTrim,x,0.66,z,w+0.14,0.10,d+0.14);
    box(base,hedgeDark,x,0.86,z,w-0.36,0.42,d-0.36);
    if(!far){
      const nx=Math.max(2,Math.round(w/1.45)),nz=Math.max(2,Math.round(d/1.45));
      for(let ix=0;ix<nx;ix++) for(let iz=0;iz<nz;iz++){
        const mx=x+((ix+0.5)/nx-0.5)*(w-0.9),mz=z+((iz+0.5)/nz-0.5)*(d-0.9);
        const hVar=((ix+iz)%2)?0.52:0.38;
        oval(base,(ix+iz)%2?hedgeDark:lawnGreen,mx,1.02+hVar*0.35,mz,0.68,hVar,0.68);
      }
      // Subtle low crimson floral border accents along front kerb (matching 10_2026_08_3.jpg!)
      for(let k=0;k<Math.max(2,Math.round(d/2.2));k++){
        const fz=z+((k+0.5)/Math.max(2,Math.round(d/2.2))-0.5)*(d-1.0);
        oval(base,blossomCrimson,x+w/2-0.38,0.98,fz,0.20,0.16,0.22);
      }
    }
  }

  // Spring Garden Lane Passage Timber Deck, Ramp & Lantern Posts (37!)
  box(base,woodWarm,15.8,0.34,20.8,6.2,0.52,3.6);
  for(const [rx,rz] of [[12.9,19.1],[14.8,19.1],[16.8,19.1],[18.7,19.1],[12.9,22.4],[15.8,22.4],[18.7,22.4]]){
    box(base,bronzeDark,rx,0.98,rz,0.12,1.18,0.12);
    box(base,lampBulb,rx,1.62,rz,0.16,0.18,0.16);
  }
  box(base,bronzeDark,15.8,1.38,22.4,5.9,0.06,0.06);
  box(base,bronzeDark,12.9,1.38,20.75,0.06,0.06,3.3);

  // =========================================================================
  // 7. L5 LANDSCAPED PODIUM SKY GARDENS & FOUNTAIN CARRIAGE TERRACE (25_l5_garden.jpg!)
  // =========================================================================
  for(const [x,z,w,d] of [
    [15.2,49.5,9.5,31.0],[13.8,1.0,9.5,28.0],[-7.8,-21.0,8.5,14.0]
  ]){
    box(roof,lawnGreen,x,H_ROOF+0.16,z,w,0.14,d);
    box(roof,hedgeDark,x,H_ROOF+0.48,z-d/2+0.5,w,0.55,0.75);
    box(roof,hedgeDark,x,H_ROOF+0.48,z+d/2-0.5,w,0.55,0.75);
  }
  // Authentic L5 Podium Fountain Garden & White Wrought-Iron Carriage Arbor (25_l5_garden.jpg!)
  {
    const fx=15.2,fz=49.5,fy=H_ROOF+0.16;
    box(roof,paleTrim,fx,fy+0.08,fz,2.6,0.12,15.0);
    for(const s of [-1,1]){
      box(roof,warmStone,fx+s*2.35,fy+0.34,fz,1.8,0.62,13.6);
      box(roof,waterMat,fx+s*2.35,fy+0.58,fz,1.35,0.18,13.0);
      if(!far) for(let j=-5;j<=5;j+=2.5){
        tube(roof,whiteWrought,fx+s*2.35,fy+1.25,fz+j,0.06,1.18,0.025,6);
        oval(roof,whiteWrought,fx+s*2.35,fy+1.84,fz+j,0.12,0.14,0.12);
      }
    }
    // Airy openwork white wrought-iron garden carriage gazebo at the north medallion of L5 garden (25_l5_garden.jpg!)
    const cz=fz-7.6;
    tube(roof,paleTrim,fx,fy+0.12,cz,2.25,0.18,2.25,far?12:24);
    if(!far){
      // Carriage base deck + slatted bench seat inside
      box(roof,whiteWrought,fx,fy+0.68,cz,1.95,0.08,1.30);
      box(roof,whiteWrought,fx,fy+1.06,cz-0.35,1.55,0.07,0.48);
      box(roof,whiteWrought,fx,fy+1.36,cz-0.56,1.55,0.52,0.06);
      // 6 curved openwork iron meridian ribs forming the pumpkin carriage dome cage (fy+0.68 .. fy+2.68 m)
      for(let r=0;r<6;r++){
        const a=r*pi/3;
        const ca=Math.cos(a),sa=Math.sin(a);
        const pts=[];
        for(let s=0;s<=6;s++){
          const th=-0.38*pi+s*(0.88*pi/6);
          const rad=0.14+1.16*Math.cos(th);
          pts.push([fx+ca*rad*1.08,fy+1.65+Math.sin(th)*1.02,cz+sa*rad*0.86]);
        }
        for(let s=0;s<pts.length-1;s++) beam(roof,whiteWrought,pts[s],pts[s+1],0.045);
      }
      // Horizontal equatorial hoop + crown finial
      for(let s=0;s<12;s++){
        const a0=s*pi/6,a1=(s+1)*pi/6;
        beam(roof,whiteWrought,[fx+Math.cos(a0)*1.24,fy+1.65,cz+Math.sin(a0)*0.98],
          [fx+Math.cos(a1)*1.24,fy+1.65,cz+Math.sin(a1)*0.98],0.038);
      }
      tube(roof,whiteWrought,fx,fy+2.85,cz,0.07,0.38,0.02,8);
      // 4 upright vertical spoked wheels (2 front, 2 rear — TRUE vertical wheels in YZ plane!)
      for(const wx of [-0.95,0.95]) for(const wz of [-0.62,0.62]){
        const cy=fy+0.56,wr=0.44;
        for(let s=0;s<10;s++){
          const a0=s*pi/5,a1=(s+1)*pi/5;
          beam(roof,whiteWrought,[fx+wx,cy+Math.sin(a0)*wr,cz+wz+Math.cos(a0)*wr],
            [fx+wx,cy+Math.sin(a1)*wr,cz+wz+Math.cos(a1)*wr],0.036);
        }
        for(let sp=0;sp<4;sp++){
          const sa=sp*pi/4;
          beam(roof,whiteWrought,[fx+wx,cy-Math.sin(sa)*wr,cz+wz-Math.cos(sa)*wr],
            [fx+wx,cy+Math.sin(sa)*wr,cz+wz+Math.cos(sa)*wr],0.022);
        }
      }
      // Graceful curved pull-shafts at both ends (25_l5_garden.jpg)
      for(const sx of [-1,1]){
        beam(roof,whiteWrought,[fx+sx*1.05,fy+0.85,cz],[fx+sx*1.58,fy+1.38,cz],0.04);
        beam(roof,whiteWrought,[fx+sx*1.58,fy+1.38,cz],[fx+sx*1.82,fy+1.78,cz],0.036);
      }
    }
  }
  // Podium rooftop trees strictly on OPEN terrace decks (ZERO overlap with T1, T2, T3 footprints!)
  for(const [tx,tz,th] of [
    [11.5,35.0,4.8],[11.5,63.0,4.6],[11.0,12.5,5.2],[11.0,-7.0,5.0],
    [-4.8,-16.0,4.8],[-9.5,-24.0,4.8],[-5.5,69.5,4.4]
  ]) tree(roof,tx,H_ROOF+0.15,tz,th);

  // =========================================================================
  // 8. STEPPED RESIDENTIAL PODIUM BASES (THE AVENUE TOWERS 1, 2, 3 — OSM WAYS 742775155..157)
  // =========================================================================
  const polyT1=[
    [-27.0,-47.8],[-33.6,-63.2],[-21.2,-70.8],[-8.4,-49.8],[-6.2,-39.8],[-18.4,-32.2],[-25.8,-37.4]
  ];
  const polyT2=[[-18.6,24.4],[-0.4,24.2],[0.0,64.8],[-18.2,65.0]];
  const polyT3=[
    [20.2,-23.8],[10.4,-40.0],[13.5,-46.2],[27.0,-50.1],[37.9,-32.2],[38.0,-16.2],[20.3,-16.0]
  ];
  buildTowerBase(polyT1,H_ROOF,26.8,true);
  buildTowerBase(polyT2,H_ROOF,24.6,false);
  buildTowerBase(polyT3,H_ROOF,25.6,false);

  // =========================================================================
  // 9. BOULEVARD TREES & DISTANT-TIER ICONIC PLACEHOLDERS
  // =========================================================================
  const boulevardTrees=[
    [2.1,62.5,5.5],[7.2,57.5,5.3],[2.1,51.0,5.7],[7.2,45.5,5.5],[2.1,38.5,5.6],
    [7.2,33.5,5.4],[2.1,26.5,5.7],
    [6.1,15.5,5.4],[6.1,3.5,5.6],[6.1,-7.5,5.5],[6.1,-18.5,5.4],
    [-3.6,-7.0,5.2],[-12.4,-2.5,5.3],[-12.4,15.8,5.5],
    [4.2,-31.8,5.4],[1.2,-46.0,5.3],[-4.2,-55.0,5.4],[-10.6,-64.8,5.4],
    [-12.6,-69.0,5.5],[-4.8,-66.8,5.4]
  ];
  for(const [tx,tz,th] of boulevardTrees){
    box(base,darkIron,tx,0.10,tz,1.38,0.035,1.38);
    tree(ground,tx,0.11,tz,th);
  }

  if(far){
    box(base,crimsonLacquer,-2.0,3.2,-46.0,0.45,6.4,0.45,northAng);
    box(base,crimsonLacquer,4.2,3.2,-49.8,0.45,6.4,0.45,northAng);
    box(base,crimsonLacquer,1.1,6.2,-47.9,7.6,1.1,0.55,northAng);
    box(base,bronzeGold,1.1,6.2,-47.9,5.8,0.65,0.62,northAng);
    box(base,crimsonLacquer,-16.8,1.9,-70.4,1.9,3.4,0.45,northAng);
    for(let z=64;z>=-32;z-=8.0){
      box(base,z%16===0?lanternGoldMat:lanternRedMat,4.65,7.4,z,5.6,0.45,0.45);
    }
    for(let i=0;i<5;i++){
      const t=0.18+i*0.16;
      const lx=4.68+(-17.9-4.68)*t,lz=-35.63+(-73.2-(-35.63))*t;
      box(base,i%2?lanternGoldMat:lanternRedMat,lx,7.4,lz,6.2,0.45,0.45,northAng);
    }
  }

  // =========================================================================
  // 10. CLOSE-UP & VIEWER DETAILS (5 Blender 5.2.6 assets, signs, lanterns, night!)
  // =========================================================================
  const nightCtrl=fine?fine.build(boulevardTrees,northAng):null;

  // =========================================================================
  // 11. VERIFIED OPEN-AIR VIEWER CAMERAS & MAGICAL LANTERN NIGHT VIEW (heading=205.7° final frame)
  // =========================================================================
  const views={
    orbit:{target:[-2,12,0],theta:-2.72,phi:1.04,span:140,frameWidth:156,mobile:{span:152,frameWidth:124}},
    qre:{target:[-4.65,5.5,-45.0],theta:-3.12,phi:1.635,distance:31.5,fieldOfView:56,mobile:{distance:33.0,fieldOfView:64}},
    piazza:{target:[1.2,7.6,9.0],theta:3.106,phi:1.72,distance:29.2,fieldOfView:58,mobile:{distance:30.5,fieldOfView:66}},
    bend:{target:[-4.8,6.0,35.8],theta:0.545,phi:1.678,distance:27.6,fieldOfView:58,mobile:{distance:29.5,fieldOfView:66}},
    johnston:{target:[15.5,7.8,60.5],theta:0.170,phi:1.693,distance:29.7,fieldOfView:56,mobile:{distance:32.5,fieldOfView:64}},
    bridge:{target:[-10.0,9.4,-24.4],theta:-1.571,phi:1.66,distance:22.2,fieldOfView:60,mobile:{distance:24.5,fieldOfView:66}},
    roofs:{target:[-14.5,15.6,-46.0],theta:-2.35,phi:1.06,distance:34.0,fieldOfView:48,mobile:{distance:39.0,fieldOfView:54}},
    // Magical glowing red-and-gold lantern canopy night promenade! (3-element lightScale array!)
    night:{target:[-4.65,6.8,-18.0],theta:pi,phi:1.675,distance:38.4,fieldOfView:60,lightScale:[0.11,0.15,0.23],exposure:1.24,
      note:"利東街燈籠夜色大道 · 紅金宮燈天幕、星光林蔭樹與復古煤氣街燈",mobile:{distance:40.0,fieldOfView:68}}
  };

  const result=done(views);
  // Rotate sub-groups 180° around Y so final +Z faces Johnston Road (25.7° NNE, open map-close!)
  for(const grp of [body,base,roof,ground]) grp.rotation.y=pi;
  result.userData.setPreviewView=view=>{
    const isNight=view==="night";
    hk.strength.value=isNight?0.14:1.0;
    if(!far) shopGlass.opacity=isNight?0.22:0.42;
    warmShopGlow.emissiveIntensity=isNight?2.55:0.72;
    warmUpperGlow.emissiveIntensity=isNight?1.35:0.32;
    lampBulb.emissiveIntensity=isNight?3.50:0.95;
    lanternRedMat.emissiveIntensity=isNight?2.85:0.52;
    lanternGoldMat.emissiveIntensity=isNight?2.95:0.52;
    fairyLightMat.emissiveIntensity=isNight?3.25:0.0;
    uplightMat.emissiveIntensity=isNight?2.45:0.18;
    if(nightCtrl) nightCtrl.setNight(isNight);
  };
  return result;
};
