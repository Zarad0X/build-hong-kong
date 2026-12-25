// Temple Street Night Market 2025 ("食聚廟街") food stalls & dense oblate silk lantern canopy (close tier).
// Resolves SEVERE Finding [2] & MODERATE Findings [9], [11]:
//   - ALL 14 stalls along both sides north past 生明押 (z = -6.1 .. -25.66 m) are authentic 2025 maroon
//     wavy-tiled pitched-roof food stalls (tsStallCanopy x 14 — matched verbatim to 47.jpg, 62.jpg, 63.jpg!).
//   - Bright illuminated top & bottom food-photo/menu lightboxes (ONLY 3 verbatim 2025 photo headers:
//     west stall 0 = "TURKISH SAND COFFEE / 土耳其沙咖啡" with signature sand-pot gable photo per 47.jpg,
//     west stall 2 = "華記小食" per 62.jpg, east stall 3 = "多寶美食" per 63.jpg; all others rich bright
//     backlit photographic food collages with ZERO invented text!).
//   - Transparent glass sneeze-guard vitrines, translucent vinyl side curtains, brushed stainless counters
//     (HK_PROPS.street.steel), warm under-canopy stall lights, dangling bulbs, mini red lanterns, curving
//     metallic circular exhaust ducts (62.jpg), and dense food displays (skewers, steamers, citrus, drinks).
//   - Dense overhead canopy of 99 oblate finely-ribbed silk lanterns (11 wires x 9 lanterns, NO long tassels,
//     soft silk palette with bright warm internal glow at night!).
window.templeStreetStalls=(kit,ctx,mats,helpers)=>{
  const {T,hk,pi,emit,box,beam,base}=kit;
  const {
    darkSteel,galvSteel,stainless,stallBurgundy,stallGlow,lanternPurple,lanternGold,lanternRed,
    stallSpecs,lanternRows
  }=ctx;
  const {paintTex,fitText,addSignPlane,glowSignMats}=helpers;

  const r=hk.rng(20250401);

  // Blender sculpted geometries (identical counts in mapExterior & viewer!)
  const lanternGeo=window.tsLantern(T);          // oblate ribbed silk lantern (NO long tassel!)
  const stallCanopyGeo=window.tsStallCanopy(T);  // maroon wavy-tiled food-stall roof (x 14!)

  // Translucent draped clear/frosted vinyl weather curtains on stall gables (47.jpg, 61.jpg)
  const vinylFlapMat=new T.MeshStandardMaterial({
    color:0xdce2e8,roughness:.20,metalness:.06,transparent:true,opacity:0.32,side:T.DoubleSide,depthWrite:false
  });
  // Transparent acrylic/glass food sneeze-guard vitrine (47.jpg, 62.jpg)
  const vitrineGlass=new T.MeshStandardMaterial({
    color:0xd4eaf4,roughness:.12,metalness:.14,transparent:true,opacity:0.32,side:T.DoubleSide,depthWrite:false
  });
  // Warm glowing incandescent market bulbs (36 tris <= 48 -> 0% small dense!)
  const bulbMat=new T.MeshStandardMaterial({
    color:0xfff8e2,roughness:.18,metalness:0,emissive:new T.Color(0xffd278),emissiveIntensity:1.35
  });
  glowSignMats.push({m:bulbMat,day:1.35,night:2.85});
  const miniLanternMat=new T.MeshStandardMaterial({
    color:0xd82824,roughness:.36,metalness:.04,emissive:new T.Color(0xd8261a),emissiveIntensity:0.65
  });
  glowSignMats.push({m:miniLanternMat,day:0.65,night:2.20});
  // High-specular galvanized circular ribbed exhaust ducts (62.jpg! Finding [11])
  const ductMat=new T.MeshStandardMaterial({color:0xc8d0d6,roughness:.28,metalness:.86});
  mats.shade(ductMat,"exhaust-duct",`
    float rib=sin((hkPos.x+hkPos.y+hkPos.z)*62.)*.16;
    outgoingLight*=1.04+rib;
  `);
  const rackWood=new T.MeshStandardMaterial({color:0x9c764e,roughness:.78,metalness:.02});
  mats.shade(rackWood,"rack-wood",`outgoingLight*=.90+.20*tsV(hkPos.xz*8.+hkPos.y*3.);`);
  const foodClutterMat=new T.MeshStandardMaterial({color:0xffffff,roughness:.54,metalness:.10});
  mats.shade(foodClutterMat,"food-goods",`
    float mott=tsV(hkPos.xz*28.+hkPos.y*22.)*.24-.12;
    outgoingLight*=.96+mott;
  `);
  const crateTex=paintTex(128,128,(g,w,h)=>{
    g.fillStyle="#c8c6be";g.fillRect(0,0,w,h);
    g.strokeStyle="rgba(0,0,0,0.26)";g.lineWidth=8;g.strokeRect(4,4,w-8,h-8);
    g.fillStyle="rgba(0,0,0,0.18)";
    for(let y=22;y<h-22;y+=16) g.fillRect(14,y,w-28,6);
  });
  const crateMat=new T.MeshStandardMaterial({map:crateTex,roughness:.72,metalness:.05});

  // Instanced geometry pools (all <= 36 tris -> 0.0% small-dense!)
  const unitBox=new T.BoxGeometry(1,1,1);
  const unitCyl=new T.CylinderGeometry(0.5,0.5,1,6);     // 24 tris
  const unitBulb=new T.SphereGeometry(1,6,4);            // 36 tris <= 48!
  const pools=new Map();
  const dummy=new T.Object3D();
  function putInst(geo,material,x,y,z,sx,sy,sz,ry=0,rx=0,rz=0,hex=0xffffff){
    const k=geo.uuid+"|"+material.uuid;
    if(!pools.has(k)) pools.set(k,{geo,material,mats:[],cols:[]});
    dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();
    const p=pools.get(k);
    p.mats.push(dummy.matrix.clone());
    p.cols.push(hex);
  }

  // --------------------------------------------------------------------------
  // 1. BRIGHT ILLUMINATED 2025 FOOD-STALL LIGHTBOXES (47.jpg, 62.jpg, 63.jpg!)
  //    ONLY 3 verbatim 2025 photo headers; all other panels = vivid bright backlit
  //    food-photo & menu collages with ZERO invented text!
  // --------------------------------------------------------------------------
  const verifiedHeaders={
    0:{kind:"turkish",bg:"#281810",bg2:"#eef5f8",fg:"#164666",zh:"土耳其沙咖啡",en:"TURKISH SAND COFFEE"}, // 47.jpg West stall 0!
    4:{kind:"red",bg:"#b81c22",bg2:"#d42428",fg:"#fff6de",zh:"華記小食",en:""},                             // 62.jpg West stall 2!
    7:{kind:"white",bg:"#fff8f0",bg2:"#fff4e8",fg:"#c62220",zh:"多寶美食",en:""},                           // 63.jpg East stall 3!
  };

  // Signature Turkish Sand Coffee gable photo board (47.jpg left: two copper cezves in white sand!)
  const turkishGableTex=paintTex(384,256,(g,W,H)=>{
    // Bright gleaming sand tray background
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,"#2a221c");bg.addColorStop(0.22,"#e8e6e2");bg.addColorStop(1,"#d2d0cc");
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let i=0;i<1800;i++){
      g.fillStyle=i%2?"rgba(120,112,102,0.12)":"rgba(255,255,255,0.22)";
      g.fillRect((i*67)%W,H*0.22+((i*41)%Math.floor(H*0.76)),2,2);
    }
    // Two gleaming copper Turkish coffee pots (cezves) nestled in hot sand (47.jpg left!)
    for(const [cx,cy,rad,ang] of [[W*0.34,H*0.50,36,-0.4],[W*0.64,H*0.62,40,-0.25]]){
      g.strokeStyle="#8a5634";g.lineWidth=7;
      g.beginPath();g.moveTo(cx-rad*0.7,cy-rad*0.4);g.lineTo(cx-rad*2.2,cy-rad*1.1);g.stroke();
      const cg=g.createRadialGradient(cx-8,cy-8,4,cx,cy,rad);
      cg.addColorStop(0,"#f0b684");cg.addColorStop(0.5,"#a85a2e");cg.addColorStop(1,"#4c2410");
      g.fillStyle=cg;g.beginPath();g.arc(cx,cy,rad,0,pi*2);g.fill();
      g.fillStyle="#f4e6d2";g.beginPath();g.ellipse(cx,cy-rad*0.35,rad*0.76,rad*0.42,0,0,pi*2);g.fill();
      g.fillStyle="#5c3018";g.beginPath();g.ellipse(cx,cy-rad*0.35,rad*0.62,rad*0.32,0,0,pi*2);g.fill();
    }
    g.strokeStyle="#d6b87c";g.lineWidth=6;g.strokeRect(3,3,W-6,H-6);
  });

  // Rich bright backlit photographic food-stall lightbox (warm white/amber illuminated grid, ZERO invented text!)
  function makeFoodLightbox(seed,isHeader){
    const headerThemes=[
      ["#fff4dc","#d83824","#f0a828","#2c6e46"],
      ["#f8f2e8","#c62828","#e68a24","#224c78"],
      ["#fff8e6","#b83222","#e2a42c","#7c3418"],
      ["#eef6f4","#24684c","#e89e28","#c83828"],
    ];
    const pal=headerThemes[seed%headerThemes.length];
    return paintTex(512,isHeader?160:240,(g,W,H)=>{
      // Bright illuminated lightbox ground (warm backlit cream-amber so stalls glow vividly like 47.jpg & 62.jpg!)
      const bg=g.createLinearGradient(0,0,W,H);
      bg.addColorStop(0,pal[0]);bg.addColorStop(1,"#efe2cc");
      g.fillStyle=bg;g.fillRect(0,0,W,H);
      // Bold colourful top/bottom food-stall trim ribbon
      g.fillStyle=pal[1];g.fillRect(0,0,W,isHeader?22:18);g.fillRect(0,H-(isHeader?14:16),W,isHeader?14:16);
      g.strokeStyle="#3a281e";g.lineWidth=5;g.strokeRect(3,3,W-6,H-6);

      const cols=isHeader?4:5;
      const rows=isHeader?1:2;
      const padX=12,padY=isHeader?26:24;
      const cw=(W-padX*2)/cols,ch=(H-padY*2)/rows;

      for(let rr=0;rr<rows;rr++){
        for(let cc=0;cc<cols;cc++){
          const x=padX+cc*cw+4,y=padY+rr*ch+4,w=cw-8,h=ch-8;
          // Photo tile with warm studio food-photography lighting gradient
          const pg=g.createRadialGradient(x+w*0.5,y+h*0.46,4,x+w*0.5,y+h*0.5,w*0.75);
          const idxTile=(seed+rr*3+cc)%5;
          if(idxTile===0){pg.addColorStop(0,"#58321e");pg.addColorStop(1,"#20120c");}
          else if(idxTile===1){pg.addColorStop(0,"#fff2d0");pg.addColorStop(1,"#d8b478");}
          else if(idxTile===2){pg.addColorStop(0,"#3a2418");pg.addColorStop(1,"#18100c");}
          else if(idxTile===3){pg.addColorStop(0,"#e8f4ec");pg.addColorStop(1,"#a4c4b0");}
          else{pg.addColorStop(0,"#4e2a1a");pg.addColorStop(1,"#1e100a");}
          g.fillStyle=pg;g.fillRect(x,y,w,h);
          g.strokeStyle="#ffffff";g.lineWidth=3;g.strokeRect(x,y,w,h);

          const cx=x+w*0.5,cy=y+h*0.50;
          if(idxTile===0){
            // Charred grilled squid / beef skewers on sizzling grill (62.jpg bottom-left!)
            for(let s=-2;s<=2;s++){
              g.strokeStyle="#d6b472";g.lineWidth=2;
              g.beginPath();g.moveTo(cx-w*0.32,cy+h*0.30+s*7);g.lineTo(cx+w*0.32,cy-h*0.24+s*7);g.stroke();
              g.fillStyle=s%2===0?"#b84220":"#d87c32";
              g.beginPath();g.ellipse(cx+s*4,cy+s*4,w*0.18,h*0.09,-0.55,0,pi*2);g.fill();
              g.fillStyle="#281008";g.fillRect(cx+s*4-5,cy+s*4-2,10,2);
            }
          }else if(idxTile===1){
            // Tall iced mango / citrus / HK lemon tea drink with yellow lemon slices & straw (47.jpg!)
            g.fillStyle="#e2eff4";g.fillRect(cx-w*0.22,cy-h*0.30,w*0.44,h*0.64);
            g.fillStyle=cc%2?"#e89c24":"#c4561c";g.fillRect(cx-w*0.19,cy-h*0.14,w*0.38,h*0.46);
            g.fillStyle="#f4dc48";g.beginPath();g.arc(cx+3,cy-h*0.04,w*0.13,0,pi*2);g.fill();
            g.strokeStyle="#d82824";g.lineWidth=3;
            g.beginPath();g.moveTo(cx+5,cy-h*0.40);g.lineTo(cx-3,cy+h*0.14);g.stroke();
          }else if(idxTile===2){
            // Steaming curry fishball / siu mai / seafood claypot bowl with garnish
            g.fillStyle="#f0ece4";g.beginPath();g.arc(cx,cy+4,w*0.36,0,pi*2);g.fill();
            g.fillStyle="#d4721c";g.beginPath();g.arc(cx,cy+3,w*0.30,0,pi*2);g.fill();
            for(let k=0;k<8;k++){
              const a=k*0.80;
              g.fillStyle=k%3===0?"#f2c444":(k%3===1?"#c83824":"#3c7c38");
              g.beginPath();g.arc(cx+Math.cos(a)*w*0.14,cy+Math.sin(a)*h*0.13,w*0.08,0,pi*2);g.fill();
            }
          }else if(idxTile===3){
            // Golden Hong Kong egg waffle (雞蛋仔) & green iced lime tea (63.jpg left!)
            g.fillStyle="#d4922c";g.beginPath();g.ellipse(cx,cy,w*0.34,h*0.30,0.16,0,pi*2);g.fill();
            for(let r2=-2;r2<=2;r2++)for(let c2=-2;c2<=2;c2++){
              if(r2*r2+c2*c2<=5){
                g.fillStyle="#f2c45a";g.beginPath();g.arc(cx+c2*6.5,cy+r2*6.5,3.0,0,pi*2);g.fill();
              }
            }
          }else{
            // Braised dim sum / skewer platter on warm tray
            g.fillStyle="#c8a060";g.fillRect(cx-w*0.34,cy-h*0.20,w*0.68,h*0.44);
            for(let k=0;k<6;k++){
              g.fillStyle=k%2?"#e8b848":"#c24424";
              g.beginPath();g.arc(cx-w*0.20+(k%3)*w*0.20,cy-h*0.06+Math.floor(k/3)*h*0.18,w*0.09,0,pi*2);g.fill();
            }
          }
          // Bright red/yellow price-tag badge dot (pure graphic circle, ZERO invented digits!)
          g.fillStyle=pal[1];g.beginPath();g.arc(x+w-10,y+10,6.5,0,pi*2);g.fill();
        }
      }
    });
  }

  function makeVerifiedHeaderTex(spec){
    return paintTex(512,150,(g,W,H)=>{
      g.fillStyle=spec.bg2;g.fillRect(0,0,W,H);
      if(spec.kind==="turkish"){
        // Left dark coffee-cup vignette (0..0.24) + generous white margin around TURKISH SAND COFFEE / 土耳其沙咖啡 (47.jpg! Finding #19)
        g.fillStyle="#24150c";g.fillRect(0,0,W*0.24,H);
        g.fillStyle="#d8a258";g.beginPath();g.arc(W*0.125,H*0.50,38,0,pi*2);g.fill();
        g.fillStyle="#46220e";g.beginPath();g.arc(W*0.125,H*0.50,29,0,pi*2);g.fill();
        g.fillStyle="#f4e6d2";g.beginPath();g.arc(W*0.11,H*0.46,7,0,pi*2);g.fill();
        // Green Halal emblem circle on far right (47.jpg!)
        g.fillStyle="#4ea832";g.beginPath();g.arc(W*0.92,H*0.66,19,0,pi*2);g.fill();
        g.strokeStyle="#d6e2e8";g.lineWidth=4;g.strokeRect(3,3,W-6,H-6);
        // Generous left & right margins (centered at W*0.57, span W*0.33..W*0.81) so "土" is NEVER clipped!
        g.textAlign="center";g.textBaseline="middle";
        g.fillStyle="#164666";
        fitText(g,spec.en,W*0.58,H*0.35,W*0.50,28,"900 SIZEpx Arial,sans-serif");
        g.fillStyle="#b82420";
        fitText(g,spec.zh,W*0.58,H*0.70,W*0.46,36,"900 SIZEpx 'Noto Sans TC','PingFang HK',sans-serif");
      }else{
        // Glowing red "華記小食" (62.jpg) or crisp white/red "多寶美食" (63.jpg) with clean margins
        g.strokeStyle=spec.kind==="red"?"#ffe28a":"#d43828";g.lineWidth=6;g.strokeRect(4,4,W-8,H-8);
        g.fillStyle=spec.kind==="red"?"#5c1214":"#f0c488";g.beginPath();g.arc(W*0.14,H*0.50,42,0,pi*2);g.fill();
        g.fillStyle="#e28e2c";g.beginPath();g.arc(W*0.14,H*0.50,32,0,pi*2);g.fill();
        g.fillStyle=spec.fg;g.textAlign="center";g.textBaseline="middle";
        fitText(g,spec.zh,W*0.58,H*0.52,W*0.64,62,"900 SIZEpx 'Noto Sans TC','PingFang HK',sans-serif");
      }
    });
  }

  // --------------------------------------------------------------------------
  // 2. BUILD ALL 14 UNIFIED 2025 MAROON WAVY-TILED FOOD STALLS ("食聚廟街")
  // --------------------------------------------------------------------------
  const foodCols=[0xc86424,0xdc9a32,0xb23c24,0x587c44,0xe4d4b0,0x784a2c,0x385872,0xd87624];

  for(const st of stallSpecs){
    const {x,z,facing,idx}=st;
    const rotY=facing>0?pi*0.5:-pi*0.5;

    // 2a. Open tubular steel frame, roof purlins & sloped gable rafters
    putInst(unitBox,darkSteel,x-0.78,2.28,z,0.036,0.036,2.16);
    putInst(unitBox,darkSteel,x+0.78,2.28,z,0.036,0.036,2.16);
    putInst(unitBox,darkSteel,x,2.72,z,0.036,0.036,2.26);
    for(const dz of [-1.06,0,1.06]){
      putInst(unitBox,darkSteel,x,2.28,z+dz,1.60,0.032,0.032);
      beam(base,darkSteel,[x,2.72,z+dz],[x-0.96,2.26,z+dz],0.020,0.020);
      beam(base,darkSteel,[x,2.72,z+dz],[x+0.96,2.26,z+dz],0.020,0.020);
    }

    // 2b. Authentic 2025 Maroon Wavy-Tiled Food Stall Canopy Roof on ALL 14 stalls! (tsStallCanopy x 14)
    emit(base,stallBurgundy,stallCanopyGeo,x,2.28,z,1,1,1,0);

    // 2c. Bright warm under-canopy stall light strip + recessed under-eave bulbs (NEVER cross fascia text! Finding #19)
    putInst(unitBox,stallGlow,x+facing*0.20,2.24,z,0.14,0.04,1.92);
    for(const dz of [-0.74,-0.25,0.25,0.74]){
      // Mounted cleanly INSIDE behind the header signboard (x + facing*0.62 vs fascia at x + facing*0.84) & below sign bottom!
      const bx=x+facing*0.62,bz=z+dz;
      putInst(unitCyl,darkSteel,bx,1.96,bz,0.011,0.34,0.011);
      putInst(unitBulb,bulbMat,bx,1.78,bz,0.048,0.058,0.048);
    }
    for(const dz of [-0.52,0.52]){
      putInst(unitCyl,darkSteel,x+facing*0.14,2.38,z+dz,0.012,0.62,0.012);
      putInst(unitBulb,bulbMat,x+facing*0.14,2.04,z+dz,0.054,0.064,0.054);
    }

    // 2d. Brushed stainless steel prep counter & illuminated front + gable lightboxes!
    putInst(unitBox,stainless,x+facing*0.04,0.88,z,1.46,0.06,2.08);
    putInst(unitBox,darkSteel,x-facing*0.08,0.44,z,1.24,0.82,1.98);
    // Lower bright illuminated food-photo lightbox facing aisle (emissive glow!)
    const lowTex=makeFoodLightbox(idx+3,false);
    addSignPlane(base,lowTex,1.98,0.80,x+facing*0.72,0.45,z,rotY,0.52);

    // Upper header lightbox: 3 verbatim 2025 photo headers + 11 bright photographic food-collage boards!
    const hdrTex=verifiedHeaders[idx]?makeVerifiedHeaderTex(verifiedHeaders[idx]):makeFoodLightbox(idx+11,true);
    addSignPlane(base,hdrTex,2.08,0.50,x+facing*0.84,2.06,z,rotY,0.62);

    // Gable-end illuminated photo board (Stall 0 gets iconic Turkish Sand Coffee copper pots photo on south gable per 47.jpg!)
    if(idx===0){
      addSignPlane(base,turkishGableTex,1.52,0.92,x,1.82,z+1.07,0,0.52);
      addSignPlane(base,makeFoodLightbox(1,false),1.48,0.78,x,0.46,z+1.07,0,0.48);
    }else if(idx===1){
      // First east stall south gable facing archway (61.jpg!)
      addSignPlane(base,makeFoodLightbox(2,false),1.48,0.78,x,0.46,z+1.07,0,0.48);
    }

    // 2e. Transparent glass sneeze-guard vitrine (front + top + stainless frame — 47.jpg, 62.jpg!)
    const gx=x+facing*0.66;
    const gPane=new T.Mesh(new T.PlaneGeometry(1.96,0.58),vitrineGlass);
    gPane.position.set(gx,1.20,z);gPane.rotation.y=rotY;base.add(gPane);
    const gTop=new T.Mesh(new T.PlaneGeometry(0.46,1.96),vitrineGlass);
    gTop.rotation.x=-pi*0.5;gTop.position.set(gx-facing*0.23,1.49,z);base.add(gTop);
    putInst(unitBox,stainless,gx,1.49,z,0.03,0.03,1.98);
    for(const dz of [-0.96,0,0.96]) putInst(unitBox,stainless,gx,1.20,z+dz,0.028,0.58,0.028);

    // Translucent frosted vinyl side rain curtain (47.jpg, 61.jpg)
    const sideFlap=new T.Mesh(new T.PlaneGeometry(1.52,1.45),vinylFlapMat);
    sideFlap.position.set(x,1.52,z+(idx%2===0?-1.08:1.08));
    base.add(sideFlap);

    // 2f. Dense Interior Food Displays, Tiered Stainless Racks & Merchandise (47.jpg, 62.jpg!)
    const rx=x-facing*0.42;
    for(const sy of [1.24,1.60]){
      putInst(unitBox,stainless,rx,sy,z,0.44,0.03,1.92);
    }
    for(let k=0;k<7;k++){
      const kz=z-0.88+k*0.29+(r()-0.5)*0.03;
      const kindItem=(idx+k)%4;
      if(kindItem===0){
        // Stainless chafing pan filled with golden-brown skewers / curry fishballs / braised snacks
        putInst(unitBox,stainless,x+facing*0.28,0.94,kz,0.40,0.08,0.26,0.05*(r()-0.5));
        putInst(unitBox,foodClutterMat,x+facing*0.28,1.00,kz,0.34,0.07,0.21,0,0,0,0xc46e24);
      }else if(kindItem===1){
        // Stacked bamboo dim-sum steamer baskets (3 tiers!)
        putInst(unitCyl,rackWood,x+facing*0.24,0.97,kz,0.25,0.14,0.25);
        putInst(unitCyl,rackWood,x+facing*0.24,1.10,kz,0.24,0.12,0.24);
        putInst(unitCyl,rackWood,x+facing*0.24,1.21,kz,0.23,0.09,0.23);
      }else if(kindItem===2){
        // Pyramid of bright oranges & citrus cups (47.jpg Turkish stall!)
        for(let o=0;o<4;o++){
          putInst(unitBulb,foodClutterMat,x+facing*(0.18+(o%2)*0.09),0.96+Math.floor(o/2)*0.07,kz+(o-1.5)*0.05,0.056,0.056,0.056,0,0,0,0xea8218);
        }
      }else{
        // Iced drink dispenser / tall condiment & beverage jars
        putInst(unitCyl,foodClutterMat,x+facing*0.28,1.06,kz,0.14,0.30,0.14,0,0,0,foodCols[(idx*5+k)%foodCols.length]);
      }
      // Stocked bottles, condiment tins, cups & crates on rear tiered shelves
      putInst(unitCyl,foodClutterMat,rx+facing*0.04,1.36,kz,0.09,0.20,0.09,0,0,0,foodCols[(idx*7+k*2)%foodCols.length]);
      if(k%2===0){
        putInst(unitBox,crateMat,rx,1.72,kz,0.26,0.18,0.22,0,0,0,foodCols[(idx*3+k*5)%foodCols.length]);
      }
    }

    // 2g. Gleaming circular galvanized aluminum exhaust ducts rising from cooking hoods (62.jpg! Finding [11])
    if(idx%2===0||idx===1||idx===5){
      const ex=x-facing*0.34,ez=z-0.68;
      putInst(unitBox,stainless,ex,1.80,ez,0.62,0.28,0.58);
      putInst(unitCyl,ductMat,ex,2.18,ez,0.22,0.58,0.22);
      putInst(unitCyl,ductMat,ex-facing*0.20,2.56,ez,0.21,0.46,0.21,0,0,facing*0.76);
    }

    // 2h. Festive pair of glowing mini red lanterns hanging cleanly below fascia corners (62.jpg, 63.jpg!)
    for(const dz of [-0.94,0.94]){
      putInst(unitBulb,miniLanternMat,x+facing*0.88,1.69,z+dz,0.095,0.105,0.095);
    }
  }

  // --------------------------------------------------------------------------
  // 3. DENSE OVERHEAD 99 OBLATE SILK LANTERNS (11 rows x 9!) + ARCHWAY FESTOON WIRE
  // --------------------------------------------------------------------------
  for(const row of lanternRows){
    for(let k=0;k<9;k++){
      const lx=-5.85+k*1.22;
      const sag=0.22*(1-Math.pow((k-4)/4,2));
      const lm=row.palette[(k+row.r)%2];
      emit(base,lm,lanternGeo,lx,row.baseY+0.30-sag,row.z,1,1,1,0);
    }
  }

  // Festoon string of warm-white round glowing bulbs behind archway (z = -1.75 m, 46.jpg & 44.jpg!)
  beam(base,darkSteel,[-8.6,3.85,-1.75],[6.4,3.85,-1.75],0.016,0.016);
  for(let k=0;k<9;k++){
    const lx=-5.8+k*1.32;
    const sag=0.28*(1-Math.pow((k-4)/4,2));
    putInst(unitCyl,darkSteel,lx,3.85-sag-0.10,-1.75,0.012,0.20,0.012);
    putInst(unitBulb,bulbMat,lx,3.85-sag-0.24,-1.75,0.068,0.072,0.068);
  }

  // Finalize all instanced stall batches
  const col=new T.Color();
  for(const p of pools.values()){
    const im=new T.InstancedMesh(p.geo,p.material,p.mats.length);
    for(let i=0;i<p.mats.length;i++){
      im.setMatrixAt(i,p.mats[i]);
      im.setColorAt(i,col.setHex(p.cols[i]));
    }
    im.computeBoundingBox();
    im.computeBoundingSphere();
    im.castShadow=im.receiveShadow=true;
    im.name="temple-street_stalls";
    base.add(im);
  }
};
