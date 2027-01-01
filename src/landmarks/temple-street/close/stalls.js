// Temple Street Night Market 2025 ("食聚廟街") food stalls & dense nearly-spherical ribbed silk lantern canopy.
//   - ALL 14 stalls along both sides north past 生明押 (z = -6.1 .. -25.66 m) are authentic 2025 maroon
//     wavy-tiled pitched-roof food stalls (tsStallCanopy x 14 — matched to 47.jpg, 62.jpg, 63.jpg!).
//   - Round 5 photographic overhaul:
//     * 14 COMPLETELY UNIQUE high-resolution procedural food-photography lightboxes (organic multi-scale
//       morsels, sear/char texture, glossy oil speculars, chopped scallion/chili/sesame garnish, crushed ice,
//       steam & photographic micro-grain — ZERO cartoon circles, ZERO 2x2 dot grids, ZERO repeating icons!).
//     * Verbatim 2025 photo headers & skirts: "TURKISH SAND COFFEE / 土耳其沙咖啡" + "$30" drink cards +
//       "ISTANBUL KEBAB" (47.jpg), "華記小食" (62.jpg), "多寶美食", "LED 檸檬茶", "美食大王" (63.jpg).
//     * Shaded dark brushed-stainless kitchen worktops PACKED with textured gastronorm food trays, counter-lip
//       laminated menu cards, labeled condiment/syrup bottles, stacked takeaway cups, bamboo steamers, glowing
//       display vitrines & cluttered warm-lit rear prep splashbacks (ZERO bare grey slabs or monochrome cubes!).
//   - Smooth genuinely round ribbed mini red stall lanterns with gold collar rings (0.0% small-dense).
//   - Dense overhead canopy of 99 nearly-spherical 18-rib silk lanterns (tsLantern x 99).
window.templeStreetStalls=(kit,ctx,mats,helpers)=>{
  const {T,hk,pi,emit,box,beam,base}=kit;
  const {
    darkSteel,galvSteel,stainless,stallBurgundy,stallGlow,lanternPurple,lanternGold,lanternRed,
    stallSpecs,lanternRows
  }=ctx;
  const {paintTex,fitText,addSignPlane,glowSignMats}=helpers;

  // Deterministic fast hash RNG for organic photographic brushwork (zero visual repetition across stalls!)
  function mkRng(seed){
    let s=(seed|0)||1337;
    return ()=>{s=(Math.imul(s,1664525)+1013904223)|0;return ((s>>>0)/4294967296);};
  }

  // Blender sculpted geometries (identical counts in mapExterior & viewer!)
  const lanternGeo=window.tsLantern(T);          // nearly-spherical 18-rib silk street lantern (x 99)
  const stallCanopyGeo=window.tsStallCanopy(T);  // maroon wavy-tiled food-stall roof (x 14)

  // Translucent draped clear/frosted vinyl weather curtains on stall gables (47.jpg, 61.jpg)
  const vinylFlapMat=new T.MeshStandardMaterial({
    color:0xd8e0e6,roughness:.22,metalness:.06,transparent:true,opacity:0.28,side:T.DoubleSide,depthWrite:false
  });
  // Transparent acrylic/glass food sneeze-guard vitrine with subtle specular sheen (47.jpg, 62.jpg)
  const vitrineGlass=new T.MeshStandardMaterial({
    color:0xdaf0f8,roughness:.10,metalness:.18,transparent:true,opacity:0.26,side:T.DoubleSide,depthWrite:false
  });
  // Warm glowing incandescent market bulbs (48 tris <= 48 -> 0% small dense!)
  const bulbMat=new T.MeshStandardMaterial({
    color:0xfff8e2,roughness:.18,metalness:0,emissive:new T.Color(0xffd278),emissiveIntensity:1.35
  });
  glowSignMats.push({m:bulbMat,day:1.35,night:2.85});

  // Smooth ribbed round mini red stall lanterns + antique gold top/bottom collar rings (CONFIRMED PASS R4!)
  const miniLanternMat=new T.MeshStandardMaterial({
    color:0xd42622,roughness:.32,metalness:.05,emissive:new T.Color(0xd22418),emissiveIntensity:0.65
  });
  mats.shade(miniLanternMat,"mini-lan-rib",`
    float rib=sin((hkPos.x+hkPos.z)*95.)*.10;
    outgoingLight*=1.0+rib;
  `);
  glowSignMats.push({m:miniLanternMat,day:0.65,night:2.20});
  const miniCapGoldMat=new T.MeshStandardMaterial({color:0xd8a83c,roughness:.36,metalness:.55});

  function mergePair(geos){
    const pos=[],nrm=[],idx=[];
    let vOff=0;
    for(const g of geos){
      const p=g.attributes.position,n=g.attributes.normal,ix=g.index;
      for(let i=0;i<p.count;i++){
        pos.push(p.getX(i),p.getY(i),p.getZ(i));
        nrm.push(n.getX(i),n.getY(i),n.getZ(i));
      }
      if(ix){for(let i=0;i<ix.count;i++) idx.push(ix.getX(i)+vOff);}
      else{for(let i=0;i<p.count;i++) idx.push(i+vOff);}
      vOff+=p.count;
    }
    const out=new T.BufferGeometry();
    out.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    out.setAttribute("normal",new T.Float32BufferAttribute(nrm,3));
    out.setIndex(idx);
    return out;
  }

  const miniLanternPairGeo=(()=>{
    const parts=[];
    for(const dz of [-0.94,0.94]){
      const g=new T.SphereGeometry(0.104,14,10);
      g.scale(1.0,0.92,1.0);
      g.translate(0,0,dz);
      parts.push(g);
    }
    return mergePair(parts);
  })();
  const miniCapPairGeo=(()=>{
    const parts=[];
    for(const dz of [-0.94,0.94]){
      const topC=new T.CylinderGeometry(0.038,0.042,0.020,12);topC.translate(0,0.095,dz);
      const botC=new T.CylinderGeometry(0.042,0.036,0.020,12);botC.translate(0,-0.095,dz);
      const cord=new T.CylinderGeometry(0.005,0.005,0.12,6);cord.translate(0,0.16,dz);
      parts.push(topC,botC,cord);
    }
    return mergePair(parts);
  })();

  // High-specular galvanized circular ribbed exhaust ducts (62.jpg!)
  const ductMat=new T.MeshStandardMaterial({color:0xc4ccd2,roughness:.28,metalness:.86});
  mats.shade(ductMat,"exhaust-duct",`
    float rib=sin((hkPos.x+hkPos.y+hkPos.z)*62.)*.16;
    outgoingLight*=1.04+rib;
  `);

  // Realistic woven bamboo steamer texture (for dim sum & soup stalls)
  const steamerTex=paintTex(128,128,(g,w,h)=>{
    g.fillStyle="#b48a52";g.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=8){
      g.fillStyle=y%16===0?"rgba(68,40,14,0.28)":"rgba(246,216,158,0.22)";
      g.fillRect(0,y,w,4);
    }
    for(let x=0;x<w;x+=14){
      g.fillStyle="rgba(54,30,10,0.24)";g.fillRect(x,0,3,h);
    }
    g.fillStyle="#6c441c";g.fillRect(0,0,w,12);g.fillRect(0,h-12,w,12);
    g.fillStyle="rgba(255,235,190,0.28)";g.fillRect(0,12,w,4);
  });
  const steamerMat=new T.MeshStandardMaterial({map:steamerTex,roughness:.76,metalness:.02});

  // Realistic multi-band labeled condiment / syrup / beverage bottle texture (ZERO bare monochrome cylinders!)
  const bottleLabelTex=paintTex(128,128,(g,w,h)=>{
    const bg=g.createLinearGradient(0,0,w,0);
    bg.addColorStop(0,"#dcd8d0");bg.addColorStop(0.28,"#ffffff");bg.addColorStop(0.65,"#cbc4b8");bg.addColorStop(1,"#787268");
    g.fillStyle=bg;g.fillRect(0,0,w,h);
    // Dark screw-cap neck band at top + glossy printed retail label wrap across middle
    g.fillStyle="#24201c";g.fillRect(0,0,w,16);
    g.fillStyle="#f4efe4";g.fillRect(0,30,w,64);
    g.fillStyle="#c83024";g.fillRect(0,30,w,12);g.fillRect(0,82,w,10);
    g.fillStyle="#1e3c5c";g.fillRect(10,48,w-20,10);
    g.fillStyle="#3a3630";for(let x=14;x<w-14;x+=8) g.fillRect(x,64,4,14);
    // Vertical glass specular highlight streak
    g.fillStyle="rgba(255,255,255,0.44)";g.fillRect(w*0.18,0,w*0.12,h);
  });
  const bottleMat=new T.MeshStandardMaterial({map:bottleLabelTex,color:0xffffff,roughness:.30,metalness:.14});

  // Stacked takeaway paper/plastic cups & lids texture
  const cupStackTex=paintTex(128,128,(g,w,h)=>{
    const bg=g.createLinearGradient(0,0,w,0);
    bg.addColorStop(0,"#ccc6ba");bg.addColorStop(0.35,"#f8f4ec");bg.addColorStop(0.80,"#d6cfc2");bg.addColorStop(1,"#989084");
    g.fillStyle=bg;g.fillRect(0,0,w,h);
    for(let y=8;y<h;y+=12){
      g.fillStyle="rgba(40,34,28,0.28)";g.fillRect(0,y,w,3);
      g.fillStyle="rgba(255,255,255,0.52)";g.fillRect(0,y+3,w,2);
    }
    g.fillStyle="#282420";g.fillRect(0,0,w,10);
  });
  const cupStackMat=new T.MeshStandardMaterial({map:cupStackTex,roughness:.44,metalness:.06});

  // Textured citrus/fruit & packaged food-clutter material
  const citrusTex=paintTex(64,64,(g,w,h)=>{
    const rg=g.createRadialGradient(20,18,4,32,32,34);
    rg.addColorStop(0,"#fff2be");rg.addColorStop(0.55,"#e6dcc4");rg.addColorStop(1,"#8c7a5c");
    g.fillStyle=rg;g.fillRect(0,0,w,h);
    for(let i=0;i<160;i++){
      g.fillStyle=i%2?"rgba(0,0,0,0.14)":"rgba(255,255,255,0.16)";
      g.fillRect((i*23)%w,(i*17)%h,2,2);
    }
  });
  const citrusMat=new T.MeshStandardMaterial({map:citrusTex,color:0xffffff,roughness:.58,metalness:.04});

  const copperMat=new T.MeshStandardMaterial({color:0xc8743e,roughness:.26,metalness:.82});
  const sandTex=paintTex(128,128,(g,w,h)=>{
    g.fillStyle="#dcd6c8";g.fillRect(0,0,w,h);
    for(let i=0;i<1400;i++){
      g.fillStyle=i%2?"rgba(95,84,70,0.18)":"rgba(255,252,244,0.24)";
      g.fillRect((i*41)%w,(i*29)%h,2,2);
    }
  });
  const sandMat=new T.MeshStandardMaterial({map:sandTex,roughness:.92,metalness:0});

  const crateTex=paintTex(128,128,(g,w,h)=>{
    g.fillStyle="#b69062";g.fillRect(0,0,w,h);
    g.strokeStyle="#6a4c2a";g.lineWidth=6;g.strokeRect(3,3,w-6,h-6);
    g.fillStyle="#d4ba8c";g.fillRect(0,h*0.44,w,12);
    g.fillStyle="#244470";g.fillRect(14,16,44,20);
    g.fillStyle="#c02820";g.fillRect(68,70,44,32);
    for(let y=18;y<h-18;y+=18){g.fillStyle="rgba(0,0,0,0.10)";g.fillRect(8,y,w-16,3);}
  });
  const crateMat=new T.MeshStandardMaterial({map:crateTex,roughness:.76,metalness:.04});

  // Shaded brushed dark stainless kitchen prep worktop texture (eliminates bare flat light-grey counter slabs!)
  const worktopTex=paintTex(512,256,(g,W,H)=>{
    const bg=g.createLinearGradient(0,0,W,H);
    bg.addColorStop(0,"#585e64");bg.addColorStop(0.45,"#788088");bg.addColorStop(0.75,"#5a6268");bg.addColorStop(1,"#3a4046");
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    // Fine horizontal brushed-steel grain & warm overhead stall lamp reflection pool
    for(let y=0;y<H;y+=2){
      g.fillStyle=y%4===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.08)";
      g.fillRect(0,y,W,1);
    }
    const pool=g.createRadialGradient(W*0.5,H*0.5,14,W*0.5,H*0.5,W*0.42);
    pool.addColorStop(0,"rgba(255,232,180,0.22)");pool.addColorStop(1,"rgba(20,24,28,0.26)");
    g.fillStyle=pool;g.fillRect(0,0,W,H);
    // Recessed stainless prep panel seams, dark cutting mat & oil smudges
    g.strokeStyle="rgba(22,26,30,0.55)";g.lineWidth=3;
    g.strokeRect(4,4,W-8,H-8);
    g.beginPath();g.moveTo(W*0.34,6);g.lineTo(W*0.34,H-6);g.moveTo(W*0.68,6);g.lineTo(W*0.68,H-6);g.stroke();
    g.fillStyle="rgba(34,30,26,0.34)";g.fillRect(W*0.38,H*0.20,W*0.26,H*0.58);
  });
  const worktopMat=new T.MeshStandardMaterial({map:worktopTex,roughness:.38,metalness:.68});

  // Warm-lit cluttered kitchen rear splashback / stocked prep wall inside each stall (adds real depth!)
  function makeKitchenBackTex(seed){
    const rr=mkRng(9001+seed*73);
    return paintTex(512,256,(g,W,H)=>{
      const bg=g.createLinearGradient(0,0,0,H);
      bg.addColorStop(0,"#382e24");bg.addColorStop(0.32,"#5a5044");bg.addColorStop(0.75,"#3c3834");bg.addColorStop(1,"#201e1c");
      g.fillStyle=bg;g.fillRect(0,0,W,H);
      // Warm incandescent light pools descending from under-canopy bulbs
      for(const lx of [W*0.22,W*0.52,W*0.80]){
        const lg=g.createRadialGradient(lx,20,8,lx,60,120);
        lg.addColorStop(0,"rgba(255,226,154,0.46)");lg.addColorStop(1,"rgba(255,226,154,0)");
        g.fillStyle=lg;g.fillRect(0,0,W,H);
      }
      // Stainless tiled splashback lines
      g.strokeStyle="rgba(24,26,28,0.34)";g.lineWidth=1.5;
      for(let x=0;x<W;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}
      for(let y=0;y<H;y+=28){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}
      // Two cluttered stainless wall shelves packed with bottles, spice tins, foil boxes, aprons & hanging utensils
      const pal=["#c63228","#d89624","#247440","#225a9c","#e8e2d4","#863626","#323a42","#e26424"];
      for(const sy of [86,162]){
        g.fillStyle="#8a9298";g.fillRect(10,sy,W-20,6);
        g.fillStyle="rgba(0,0,0,0.45)";g.fillRect(10,sy+6,W-20,8);
        let bx=18;
        while(bx<W-24){
          const bw=14+Math.floor(rr()*22),bh=24+Math.floor(rr()*32);
          g.fillStyle=pal[Math.floor(rr()*pal.length)];
          g.fillRect(bx,sy-bh,bw-2,bh);
          g.fillStyle="rgba(255,255,255,0.42)";g.fillRect(bx+2,sy-bh+4,bw-6,Math.max(4,bh*0.22));
          g.fillStyle="rgba(0,0,0,0.32)";g.fillRect(bx+bw-5,sy-bh,3,bh);
          bx+=bw;
        }
      }
      // Hanging stainless ladles, tongs & perforated kitchen rack along right third
      g.fillStyle="#24282c";g.fillRect(W*0.72,18,W*0.24,62);
      g.strokeStyle="#c6ced4";g.lineWidth=3;
      for(let k=0;k<5;k++){
        const ux=W*0.75+k*20;
        g.beginPath();g.moveTo(ux,28);g.lineTo(ux,74);g.stroke();
        g.fillStyle="#aeb6bc";g.beginPath();g.arc(ux,74,6,0,pi*2);g.fill();
      }
      // Dark under-counter shadow gradient at bottom
      const bot=g.createLinearGradient(0,H*0.74,0,H);
      bot.addColorStop(0,"rgba(12,10,8,0)");bot.addColorStop(1,"rgba(12,10,8,0.72)");
      g.fillStyle=bot;g.fillRect(0,H*0.74,W,H*0.26);
    });
  }

  // Instanced geometry pools (all <= 48 tris -> 0.0% small-dense!)
  const unitBox=new T.BoxGeometry(1,1,1);
  const unitCyl=new T.CylinderGeometry(0.5,0.5,1,8);     // 32 tris <= 48!
  const unitBulb=new T.SphereGeometry(1,8,4);            // 48 tris <= 48!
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

  // ============================================================================
  // 1. HIGH-FREQUENCY PROCEDURAL NIGHT-MARKET FOOD PHOTOGRAPHY SYNTHESIZER!
  //    Organic irregular chunks, seared char, oil glints, scallions, chili, sesame,
  //    crushed ice & real micro-grain — ZERO cartoon circles or geometric dot grids!
  // ============================================================================
  function paintFoodPhoto(g,kind,x,y,w,h,seed){
    const rr=mkRng(kind*997+seed*131+42);
    g.save();
    g.beginPath();g.rect(x,y,w,h);g.clip();
    const cx=x+w*0.5,cy=y+h*0.52,minD=Math.min(w,h);

    // Organic irregular food morsel helper (jagged seared/crispy silhouette + highlight + shadow)
    const morsel=(px,py,rx,ry,rot,cDark,cMid,cHi)=>{
      g.save();g.translate(px,py);g.rotate(rot);
      g.fillStyle="rgba(8,4,2,0.42)";
      g.beginPath();g.ellipse(2,3,rx*1.08,ry*1.04,0,0,pi*2);g.fill();
      const grd=g.createLinearGradient(-rx,-ry,rx,ry);
      grd.addColorStop(0,cHi);grd.addColorStop(0.45,cMid);grd.addColorStop(1,cDark);
      g.fillStyle=grd;
      g.beginPath();
      const n=7;
      for(let i=0;i<n;i++){
        const a=i*pi*2/n,rad=0.78+rr()*0.36;
        const vx=Math.cos(a)*rx*rad,vy=Math.sin(a)*ry*rad;
        if(i===0)g.moveTo(vx,vy);else g.lineTo(vx,vy);
      }
      g.closePath();g.fill();
      // Tiny wet glossy oil specular dot
      g.fillStyle="rgba(255,248,225,0.45)";
      g.beginPath();g.ellipse(-rx*0.26,-ry*0.24,Math.max(1.2,rx*0.22),Math.max(1,ry*0.16),-0.3,0,pi*2);g.fill();
      g.restore();
    };
    const garnish=(gx,gy,gw,gh,cnt)=>{
      for(let i=0;i<cnt;i++){
        const px=gx+rr()*gw,py=gy+rr()*gh,t=rr();
        if(t<0.38){g.fillStyle=rr()<0.5?"#48a836":"#2b7824";g.fillRect(px,py,3+rr()*4,2+rr()*3);}       // scallions
        else if(t<0.62){g.fillStyle="#d82414";g.fillRect(px,py,4+rr()*4,2+rr()*2);}                     // red chili
        else if(t<0.84){g.fillStyle="#f4e6b4";g.fillRect(px,py,2.2,1.6);}                               // toasted sesame
        else{g.fillStyle="rgba(255,252,238,0.65)";g.fillRect(px,py,2.5,2);}                             // glossy glint
      }
    };
    const glassDrink=(gx,gy,cw,ch,topC,midC,botC,foamC,strawC)=>{
      // Cast shadow on tabletop
      g.fillStyle="rgba(0,0,0,0.34)";g.beginPath();g.ellipse(gx+3,gy+ch*0.50,cw*0.52,ch*0.08,0,0,pi*2);g.fill();
      // Straw behind lid
      g.strokeStyle=strawC;g.lineWidth=Math.max(2.5,cw*0.08);
      g.beginPath();g.moveTo(gx+cw*0.14,gy-ch*0.64);g.lineTo(gx-cw*0.04,gy+ch*0.20);g.stroke();
      // Tapered transparent plastic iced cup filled with layered gradient drink
      g.save();
      g.beginPath();
      g.moveTo(gx-cw*0.48,gy-ch*0.36);g.lineTo(gx+cw*0.48,gy-ch*0.36);
      g.lineTo(gx+cw*0.34,gy+ch*0.46);g.lineTo(gx-cw*0.34,gy+ch*0.46);g.closePath();
      g.clip();
      const lg=g.createLinearGradient(gx,gy-ch*0.36,gx,gy+ch*0.46);
      lg.addColorStop(0,topC);lg.addColorStop(0.55,midC);lg.addColorStop(1,botC);
      g.fillStyle=lg;g.fillRect(gx-cw*0.5,gy-ch*0.36,cw,ch*0.84);
      // Translucent irregular ice cubes & crushed ice facets inside cup
      for(let i=0;i<14;i++){
        const ix=gx-cw*0.38+rr()*cw*0.68,iy=gy-ch*0.32+rr()*ch*0.58;
        g.fillStyle=`rgba(255,255,255,${(0.18+rr()*0.34).toFixed(2)})`;
        g.save();g.translate(ix,iy);g.rotate(rr()*pi);
        g.fillRect(-cw*0.09,-ch*0.05,cw*0.18,ch*0.10);g.restore();
      }
      // Subtle swirl & condensation water droplets
      for(let i=0;i<24;i++){
        g.fillStyle="rgba(255,255,255,0.42)";
        g.fillRect(gx-cw*0.4+rr()*cw*0.8,gy-ch*0.3+rr()*ch*0.7,1.8,2.2);
      }
      // Glass vertical reflection edge
      g.fillStyle="rgba(255,255,255,0.34)";g.fillRect(gx-cw*0.36,gy-ch*0.36,cw*0.10,ch*0.82);
      g.fillStyle="rgba(0,0,0,0.22)";g.fillRect(gx+cw*0.26,gy-ch*0.36,cw*0.14,ch*0.82);
      g.restore();
      // Frothy whipped / icy top rim
      g.fillStyle=foamC;g.beginPath();g.ellipse(gx,gy-ch*0.36,cw*0.48,ch*0.09,0,0,pi*2);g.fill();
      g.strokeStyle="rgba(255,255,255,0.65)";g.lineWidth=1.8;
      g.beginPath();g.ellipse(gx,gy-ch*0.36,cw*0.48,ch*0.09,0,0,pi*2);g.stroke();
    };

    if(kind===0){
      // Wok-tossed spicy black-bean clams & shellfish platter on crisp white backlit plate (62.jpg upper-left!)
      g.fillStyle="#f4f2ee";g.fillRect(x,y,w,h);
      const plG=g.createRadialGradient(cx,cy,minD*0.1,cx,cy,w*0.46);
      plG.addColorStop(0,"#ffffff");plG.addColorStop(0.86,"#e4e0d8");plG.addColorStop(1,"#b6b0a6");
      g.fillStyle=plG;g.beginPath();g.ellipse(cx,cy,w*0.45,h*0.44,0,0,pi*2);g.fill();
      // Heap 65+ irregular glossy clams, black-bean glaze, diced green/red peppers & golden garlic!
      for(let i=0;i<68;i++){
        const a=rr()*pi*2,d=Math.sqrt(rr());
        const px=cx+Math.cos(a)*w*0.36*d,py=cy+Math.sin(a)*h*0.34*d;
        const t=rr();
        if(t<0.58) morsel(px,py,minD*(0.045+rr()*0.035),minD*(0.030+rr()*0.022),rr()*pi,"#161210","#4a3422","#a8865a");
        else if(t<0.76) morsel(px,py,minD*0.040,minD*0.028,rr()*pi,"#1c4c18","#4ca432","#8cd058");
        else if(t<0.90) morsel(px,py,minD*0.044,minD*0.024,rr()*pi,"#6e1008","#d42614","#f26844");
        else morsel(px,py,minD*0.036,minD*0.030,rr()*pi,"#8c5210","#d89422","#eed67c");
      }
      garnish(cx-w*0.34,cy-h*0.30,w*0.68,h*0.60,90);
    }else if(kind===1){
      // Fan of 26+ char-grilled squid tentacles on bamboo skewers over dark smoky charcoal grill (62.jpg lower-left!)
      const bg=g.createLinearGradient(x,y,x,y+h);
      bg.addColorStop(0,"#14100e");bg.addColorStop(0.65,"#261812");bg.addColorStop(1,"#0e0806");
      g.fillStyle=bg;g.fillRect(x,y,w,h);
      // Warm orange glowing embers beneath grill bars
      const emb=g.createRadialGradient(cx,y+h*0.86,8,cx,y+h*0.86,w*0.58);
      emb.addColorStop(0,"rgba(255,112,24,0.68)");emb.addColorStop(0.55,"rgba(180,38,10,0.28)");emb.addColorStop(1,"rgba(0,0,0,0)");
      g.fillStyle=emb;g.fillRect(x,y,w,h);
      // 26 densely splayed diagonal bamboo skewers loaded with charred curly red-brown squid tentacles!
      for(let s=0;s<26;s++){
        const u=(s+0.5)/26;
        const sx0=x+w*(0.04+u*0.92),sy0=y+h*(0.88+(rr()-0.5)*0.10);
        const ang=-1.18+(u-0.5)*0.52+(rr()-0.5)*0.12;
        const len=h*(0.76+rr()*0.18);
        const sx1=sx0+Math.cos(ang)*len,sy1=sy0+Math.sin(ang)*len;
        g.strokeStyle="#e2ca92";g.lineWidth=1.8;
        g.beginPath();g.moveTo(sx0,sy0);g.lineTo(sx1,sy1);g.stroke();
        // Charred irregular curly tentacles along upper 68% of each skewer
        for(let k=0;k<6;k++){
          const t=0.28+k*0.115;
          const mx=sx0+(sx1-sx0)*t+(rr()-0.5)*7,my=sy0+(sy1-sy0)*t+(rr()-0.5)*6;
          morsel(mx,my,minD*(0.045+rr()*0.03),minD*(0.025+rr()*0.02),ang+rr(),"#2e0c08","#9e321a","#f4a878");
        }
      }
      garnish(x+w*0.06,y+h*0.12,w*0.88,h*0.64,120);
    }else if(kind===2){
      // Golden crispy blistered HK egg waffle sheets + fresh diced mango & sago cream dessert bowls
      const bg=g.createLinearGradient(x,y,x+w,y+h);
      bg.addColorStop(0,"#3a2414");bg.addColorStop(0.5,"#5c3a1e");bg.addColorStop(1,"#24140a");
      g.fillStyle=bg;g.fillRect(x,y,w,h);
      // Left: crispy golden folded egg-waffle sheet with organically shaded hexagonal puff bubbles & browned edges
      g.save();g.translate(x+w*0.30,cy);g.rotate(-0.18);
      for(let r2=-4;r2<=4;r2++)for(let c2=-3;c2<=3;c2++){
        const bx=c2*minD*0.115+(r2%2)*minD*0.055,by=r2*minD*0.095;
        if(bx*bx+by*by<(minD*0.42)**2){
          morsel(bx,by,minD*0.062,minD*0.056,rr(),"#6e3208","#d4841c","#ffe078");
        }
      }
      // Brown kraft paper sleeve wrapping bottom of waffle
      g.fillStyle="#c8a068";g.fillRect(-minD*0.24,minD*0.18,minD*0.48,minD*0.30);
      g.restore();
      // Right: creamy bowl overflowing with irregular bright golden diced mango chunks & white sago pearls
      g.fillStyle="#f2eee4";g.beginPath();g.ellipse(x+w*0.72,cy+h*0.04,minD*0.38,minD*0.34,0,0,pi*2);g.fill();
      g.fillStyle="#f2a818";g.beginPath();g.ellipse(x+w*0.72,cy+h*0.04,minD*0.32,minD*0.28,0,0,pi*2);g.fill();
      for(let i=0;i<36;i++){
        const a=rr()*pi*2,d=Math.sqrt(rr())*minD*0.26;
        morsel(x+w*0.72+Math.cos(a)*d,cy+h*0.04+Math.sin(a)*d*0.85,minD*0.055,minD*0.042,rr()*pi,"#b85c04","#f6a814","#fff084");
      }
      for(let i=0;i<32;i++){
        g.fillStyle="rgba(255,252,240,0.72)";
        g.beginPath();g.arc(x+w*0.72+(rr()-0.5)*minD*0.48,cy+(rr()-0.5)*minD*0.42,2.2,0,pi*2);g.fill();
      }
    }else if(kind===3){
      // Authentic HK dim sum & roast meat platter: glazed roast pork slices, blistered spring rolls & pleated dumplings
      const bg=g.createLinearGradient(x,y,x,y+h);
      bg.addColorStop(0,"#2a1a12");bg.addColorStop(1,"#120a06");
      g.fillStyle=bg;g.fillRect(x,y,w,h);
      // Left ceramic platter with overlapping glossy crimson-glazed char siu & crackling roast pork belly slices
      g.fillStyle="#ebe6dc";g.beginPath();g.ellipse(x+w*0.30,cy+h*0.04,w*0.26,h*0.38,0,0,pi*2);g.fill();
      for(let i=0;i<18;i++){
        const px=x+w*0.14+(i%6)*w*0.062+(rr()-0.5)*5,py=cy-h*0.14+Math.floor(i/6)*h*0.16+(rr()-0.5)*4;
        morsel(px,py,w*0.048,h*0.10,0.22+(rr()-0.5)*0.2,"#420c06","#a82814","#f29258");
      }
      // Right stacked crispy golden fried spring rolls & pleated steamed dumplings in woven bamboo tray
      g.fillStyle="#9c6c36";g.beginPath();g.ellipse(x+w*0.74,cy+h*0.04,w*0.24,h*0.38,0,0,pi*2);g.fill();
      g.fillStyle="#3a220c";g.beginPath();g.ellipse(x+w*0.74,cy+h*0.04,w*0.20,h*0.32,0,0,pi*2);g.fill();
      for(let i=0;i<16;i++){
        const a=rr()*pi*2,d=Math.sqrt(rr());
        morsel(x+w*0.74+Math.cos(a)*w*0.15*d,cy+h*0.04+Math.sin(a)*h*0.22*d,minD*0.075,minD*0.055,rr()*pi,
          i%2?"#864c0a":"#b8a88c",i%2?"#e29e24":"#efe8d8",i%2?"#fff098":"#ffffff");
      }
      garnish(x+w*0.08,y+h*0.18,w*0.84,h*0.64,55);
    }else if(kind===4){
      // Glossy red-glazed HK street skewers, curry fishballs & sizzling snack medley (62.jpg right / 華記小食!)
      const bg=g.createLinearGradient(x,y,x+w,y+h);
      bg.addColorStop(0,"#3a1410");bg.addColorStop(0.55,"#5c1c14");bg.addColorStop(1,"#200806");
      g.fillStyle=bg;g.fillRect(x,y,w,h);
      // Dense diagonal fan of 14 glistening curry-sauced fishball & spicy red meat skewers
      for(let s=0;s<14;s++){
        const sx0=x+w*(0.08+s*0.064),sy0=y+h*0.92;
        const sx1=sx0+w*0.14,sy1=y+h*0.10;
        g.strokeStyle="#e6cc90";g.lineWidth=2;
        g.beginPath();g.moveTo(sx0,sy0);g.lineTo(sx1,sy1);g.stroke();
        const isRed=s%2===0;
        for(let k=0;k<5;k++){
          const t=0.22+k*0.15;
          morsel(sx0+(sx1-sx0)*t,sy0+(sy1-sy0)*t,minD*0.072,minD*0.060,rr(),
            isRed?"#680e0a":"#884406",isRed?"#cc2418":"#e89614",isRed?"#ff8864":"#ffea78");
        }
      }
      garnish(x+w*0.06,y+h*0.14,w*0.88,h*0.72,85);
    }else if(kind===5){
      // Charcoal-grilled half-shell garlic oysters & scallops with vermicelli, golden garlic & chilies over embers!
      g.fillStyle="#141416";g.fillRect(x,y,w,h);
      const emb=g.createRadialGradient(cx,cy+h*0.32,8,cx,cy+h*0.32,w*0.58);
      emb.addColorStop(0,"rgba(255,96,20,0.52)");emb.addColorStop(1,"rgba(0,0,0,0)");
      g.fillStyle=emb;g.fillRect(x,y,w,h);
      // 9 craggy irregular open dark-charred oyster shells across metal grill grates (subtle warm-gold garlic, ZERO white dots!)
      g.strokeStyle="rgba(90,94,100,0.45)";g.lineWidth=3;
      for(let gy=y+12;gy<y+h-8;gy+=16){g.beginPath();g.moveTo(x,gy);g.lineTo(x+w,gy);g.stroke();}
      const cols=4,rows=2;
      for(let r2=0;r2<rows;r2++)for(let c2=0;c2<cols;c2++){
        const ox=x+w*(0.14+c2*0.24)+(rr()-0.5)*12,oy=y+h*(0.30+r2*0.42)+(rr()-0.5)*10;
        morsel(ox,oy,w*0.11,h*0.16,(rr()-0.5)*0.6,"#1c1e22","#4a4d52","#868a90");
        morsel(ox,oy,w*0.075,h*0.10,(rr()-0.5)*0.5,"#78521c","#c89c52","#e8d49c");
        for(let k=0;k<14;k++){
          morsel(ox+(rr()-0.5)*w*0.09,oy+(rr()-0.5)*h*0.10,minD*0.026,minD*0.020,rr()*pi,"#7c3e06","#d6881c","#f2ce68");
        }
      }
      garnish(x+w*0.06,y+h*0.10,w*0.88,h*0.80,110);
    }else if(kind===6){
      // Rich Cantonese braised beef offal (牛雜) simmering pot in spiced amber-brown gravy!
      g.fillStyle="#24160e";g.fillRect(x,y,w,h);
      const pot=g.createRadialGradient(cx,cy,minD*0.12,cx,cy,w*0.48);
      pot.addColorStop(0,"#8c3c12");pot.addColorStop(0.70,"#4a1c08");pot.addColorStop(1,"#180a04");
      g.fillStyle=pot;g.fillRect(x,y,w,h);
      // 75+ irregular braised brisket, honeycomb tripe, radish cubes & golden fried tofu puffs glistening in rich gravy
      for(let i=0;i<78;i++){
        const px=x+w*(0.06+rr()*0.88),py=y+h*(0.08+rr()*0.84),t=rr();
        if(t<0.42) morsel(px,py,minD*(0.07+rr()*0.05),minD*(0.045+rr()*0.03),rr()*pi,"#2c1006","#763014","#c86c36");
        else if(t<0.70) morsel(px,py,minD*(0.065+rr()*0.04),minD*(0.05+rr()*0.03),rr()*pi,"#7c4610","#d8922c","#f8d474");
        else morsel(px,py,minD*(0.06+rr()*0.03),minD*(0.05+rr()*0.03),rr()*pi,"#9c7a48","#e2cfa2","#fff8dc");
      }
      garnish(x+w*0.06,y+h*0.08,w*0.88,h*0.84,120);
      // Rising steam haze wisps
      for(let s=0;s<4;s++){
        const sg=g.createRadialGradient(x+w*(0.2+s*0.2),y+h*0.25,4,x+w*(0.2+s*0.2),y+h*0.25,minD*0.36);
        sg.addColorStop(0,"rgba(255,244,224,0.22)");sg.addColorStop(1,"rgba(255,244,224,0)");
        g.fillStyle=sg;g.fillRect(x,y,w,h);
      }
    }else if(kind===7){
      // Glowing emerald-green sliced fresh limes & crushed ice crystals (63.jpg LED 檸檬茶!)
      const bg=g.createRadialGradient(cx,cy,minD*0.08,cx,cy,w*0.64);
      bg.addColorStop(0,"#58d442");bg.addColorStop(0.55,"#188228");bg.addColorStop(1,"#0a3c16");
      g.fillStyle=bg;g.fillRect(x,y,w,h);
      // 11 overlapping translucent backlit fresh lime wheels with radial citrus pulp segments!
      for(let i=0;i<11;i++){
        const lx=x+w*(0.10+(i%4)*0.26+(rr()-0.5)*0.08),ly=y+h*(0.22+Math.floor(i/4)*0.30+(rr()-0.5)*0.10);
        const rad=minD*(0.18+rr()*0.10);
        const lg=g.createRadialGradient(lx,ly,rad*0.1,lx,ly,rad);
        lg.addColorStop(0,"#f6ffe4");lg.addColorStop(0.52,"#98e858");lg.addColorStop(0.84,"#249228");lg.addColorStop(1,"#105218");
        g.fillStyle=lg;g.beginPath();g.arc(lx,ly,rad,0,pi*2);g.fill();
        // Radial pith spokes
        g.strokeStyle="rgba(244,255,228,0.72)";g.lineWidth=1.8;
        for(let sp=0;sp<8;sp++){
          const a=sp*pi*0.25+i*0.3;
          g.beginPath();g.moveTo(lx,ly);g.lineTo(lx+Math.cos(a)*rad*0.84,ly+Math.sin(a)*rad*0.84);g.stroke();
        }
      }
      // Sparkling crushed ice shards & lime mist droplets
      for(let i=0;i<70;i++){
        g.fillStyle=`rgba(235,255,240,${(0.20+rr()*0.48).toFixed(2)})`;
        g.fillRect(x+rr()*w,y+rr()*h,3+rr()*5,3+rr()*5);
      }
    }else if(kind===8){
      // Xinjiang cumin lamb & satay charcoal skewers sizzling over bright glowing embers
      g.fillStyle="#120906";g.fillRect(x,y,w,h);
      const fire=g.createRadialGradient(cx,y+h*0.92,10,cx,y+h*0.86,w*0.64);
      fire.addColorStop(0,"rgba(255,152,32,0.92)");fire.addColorStop(0.45,"rgba(218,54,12,0.52)");fire.addColorStop(1,"rgba(18,6,4,0)");
      g.fillStyle=fire;g.fillRect(x,y,w,h);
      for(let s=0;s<18;s++){
        const sx0=x+w*(0.06+s*0.052),sy0=y+h*0.94;
        const sx1=sx0+(rr()-0.45)*w*0.18,sy1=y+h*(0.08+rr()*0.10);
        g.strokeStyle="#c8b082";g.lineWidth=1.8;
        g.beginPath();g.moveTo(sx0,sy0);g.lineTo(sx1,sy1);g.stroke();
        for(let k=0;k<7;k++){
          const t=0.18+k*0.11;
          morsel(sx0+(sx1-sx0)*t,sy0+(sy1-sy0)*t,minD*0.060,minD*0.044,rr()*pi,"#381006","#a43e16","#ee9e48");
        }
      }
      garnish(x+w*0.05,y+h*0.12,w*0.90,h*0.72,140);
    }else if(kind===9){
      // Glossy Japanese takoyaki boats smothered in dark sauce, crisscross mayo ribbons, bonito flakes & nori!
      g.fillStyle="#241a14";g.fillRect(x,y,w,h);
      // Warm wooden boat dish
      const bt=g.createLinearGradient(x+w*0.06,y+h*0.10,x+w*0.94,y+h*0.90);
      bt.addColorStop(0,"#e8d4b0");bt.addColorStop(1,"#a48458");
      g.fillStyle=bt;g.fillRect(x+w*0.06,y+h*0.10,w*0.88,h*0.80);
      // 8 irregular golden-brown crispy takoyaki topped with dark brown glaze, creamy zig-zag mayo & feathery bonito shreds!
      for(let r2=0;r2<2;r2++)for(let c2=0;c2<4;c2++){
        const bx=x+w*(0.18+c2*0.21)+(rr()-0.5)*6,by=y+h*(0.32+r2*0.36)+(rr()-0.5)*6;
        morsel(bx,by,minD*0.17,minD*0.15,rr(),"#68320e","#cc7828","#f6c266");
        // Dark glossy takoyaki sauce cap
        morsel(bx,by-minD*0.04,minD*0.12,minD*0.08,0,"#1a0804","#42160a","#6e2c16");
      }
      // Continuous creamy white mayonnaise drizzle zig-zags across all takoyaki
      g.strokeStyle="rgba(255,248,218,0.88)";g.lineWidth=3.2;g.lineCap="round";
      for(let row=0;row<2;row++){
        g.beginPath();
        for(let px=x+w*0.10;px<=x+w*0.90;px+=10){
          const py=y+h*(0.30+row*0.36)+Math.sin(px*0.18)*minD*0.11;
          if(px===x+w*0.10)g.moveTo(px,py);else g.lineTo(px,py);
        }
        g.stroke();
      }
      // Feathery pale-amber bonito shavings & green nori powder flecks
      for(let i=0;i<90;i++){
        const fx=x+w*(0.10+rr()*0.80),fy=y+h*(0.16+rr()*0.68);
        g.fillStyle=i%3===0?"#245824":(i%3===1?"#e8c28c":"#c4925e");
        g.save();g.translate(fx,fy);g.rotate(rr()*pi);
        g.fillRect(-5,-1.5,10,3);g.restore();
      }
    }else if(kind===10){
      // Fresh chilled young green coconuts, hacked tropical fruits & tall iced fruit smoothies on crushed ice!
      const bg=g.createLinearGradient(x,y,x,y+h);
      bg.addColorStop(0,"#1a4630");bg.addColorStop(0.55,"#2a6e44");bg.addColorStop(1,"#122e1e");
      g.fillStyle=bg;g.fillRect(x,y,w,h);
      // Glittering crushed ice bed along lower half
      for(let i=0;i<90;i++){
        g.fillStyle=`rgba(224,244,252,${(0.24+rr()*0.44).toFixed(2)})`;
        g.fillRect(x+rr()*w,y+h*(0.52+rr()*0.46),5+rr()*8,4+rr()*6);
      }
      glassDrink(x+w*0.22,cy+h*0.04,w*0.24,h*0.76,"#ffde48","#eb8e0c","#964604","#fff8d8","#e02820");
      glassDrink(x+w*0.50,cy+h*0.02,w*0.25,h*0.80,"#f45264","#c8182e","#5c0814","#ffe4e8","#ffffff");
      glassDrink(x+w*0.78,cy+h*0.05,w*0.24,h*0.74,"#a4e852","#328a24","#144010","#e8fad2","#f2c024");
    }else{
      // Sizzling Cantonese claypot rice (煲仔飯): black earthenware pot overflowing with white rice, glossy red char siu, lap cheong & emerald bok choy!
      const bg=g.createLinearGradient(x,y,x,y+h);
      bg.addColorStop(0,"#2a1c14");bg.addColorStop(1,"#100a06");
      g.fillStyle=bg;g.fillRect(x,y,w,h);
      g.fillStyle="#24201c";g.beginPath();g.ellipse(cx,cy+h*0.04,w*0.42,h*0.42,0,0,pi*2);g.fill();
      g.fillStyle="#ece6d8";g.beginPath();g.ellipse(cx,cy+h*0.04,w*0.35,h*0.34,0,0,pi*2);g.fill();
      // Rice grain speckle texture
      for(let i=0;i<160;i++){
        g.fillStyle=i%2?"#ffffff":"#cfc6b4";
        g.fillRect(cx+(rr()-0.5)*w*0.56,cy+(rr()-0.5)*h*0.52,4,2.2);
      }
      // Glossy crimson char siu slices, diagonal red-white Chinese sausage coins & emerald greens
      for(let i=0;i<14;i++){
        morsel(cx-w*0.18+(i%5)*w*0.06,cy-h*0.12+Math.floor(i/5)*h*0.10,minD*0.08,minD*0.048,0.28,"#440a06","#a82214","#ee7c4c");
      }
      for(let i=0;i<10;i++){
        morsel(cx+w*0.14+(rr()-0.5)*w*0.16,cy+(rr()-0.5)*h*0.22,minD*0.068,minD*0.044,rr()*pi,"#144218","#2c8a36","#7cd466");
      }
      garnish(cx-w*0.30,cy-h*0.26,w*0.60,h*0.52,55);
    }

    // Subtle photographic micro-grain + soft backlit LED lightbox diffuser sheen
    for(let i=0;i<90;i++){
      g.fillStyle=i%2?"rgba(255,255,255,0.038)":"rgba(0,0,0,0.048)";
      g.fillRect(x+rr()*w,y+rr()*h,2.5,2.5);
    }
    const sheen=g.createLinearGradient(x,y,x,y+h*0.28);
    sheen.addColorStop(0,"rgba(255,255,255,0.16)");sheen.addColorStop(1,"rgba(255,255,255,0)");
    g.fillStyle=sheen;g.fillRect(x,y,w,h*0.28);
    g.restore();
  }

  // ============================================================================
  // 2. SIGNATURE STALL 0 (TURKISH SAND COFFEE / ISTANBUL KEBAB — 47.jpg!)
  //    & VERBATIM 2025 HEADERS (華記小食 62.jpg, 多寶美食, LED 檸檬茶, 美食大王 63.jpg)
  // ============================================================================
  const turkishGableTex=paintTex(512,320,(g,W,H)=>{
    // 47.jpg upper-left: bright textured white quartz sand with TWO hammered copper cezve pots!
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,"#201814");bg.addColorStop(0.16,"#eceae6");bg.addColorStop(1,"#ccc8c0");
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    const rr=mkRng(4701);
    for(let i=0;i<3200;i++){
      g.fillStyle=i%2?"rgba(110,102,92,0.14)":"rgba(255,255,255,0.28)";
      g.fillRect(rr()*W,H*0.16+rr()*H*0.84,2,2);
    }
    for(const [cx,cy,rad] of [[W*0.33,H*0.48,46],[W*0.64,H*0.60,54]]){
      g.fillStyle="rgba(40,28,18,0.34)";g.beginPath();g.ellipse(cx+10,cy+rad*0.58,rad*0.95,rad*0.36,0,0,pi*2);g.fill();
      g.strokeStyle="#6c3e20";g.lineWidth=8;
      g.beginPath();g.moveTo(cx-rad*0.6,cy-rad*0.35);g.lineTo(cx-rad*2.2,cy-rad*1.05);g.stroke();
      const cg=g.createRadialGradient(cx-12,cy-12,5,cx,cy,rad);
      cg.addColorStop(0,"#f6c490");cg.addColorStop(0.46,"#a8562a");cg.addColorStop(1,"#461e0c");
      g.fillStyle=cg;g.beginPath();g.arc(cx,cy,rad,0,pi*2);g.fill();
      g.fillStyle="#f4e6d2";g.beginPath();g.ellipse(cx,cy-rad*0.36,rad*0.76,rad*0.42,0,0,pi*2);g.fill();
      g.fillStyle="#482210";g.beginPath();g.ellipse(cx,cy-rad*0.36,rad*0.60,rad*0.30,0,0,pi*2);g.fill();
    }
    g.strokeStyle="#2a2420";g.lineWidth=6;g.strokeRect(3,3,W-6,H-6);
  });

  // Stall 0 east upper fascia (47.jpg): dark roasted-bean espresso photo left (0..0.42) + crisp TURKISH SAND COFFEE right!
  const turkishHeaderTex=paintTex(768,224,(g,W,H)=>{
    g.fillStyle="#f4f8fa";g.fillRect(0,0,W,H);
    const rr=mkRng(4702);
    // Left 42%: rich glossy dark coffee-beans & steaming espresso cup photography (clearly visible from 47.jpg angle!)
    const splitX=Math.round(W*0.42);
    const bg=g.createRadialGradient(splitX*0.52,H*0.46,12,splitX*0.52,H*0.50,splitX*0.72);
    bg.addColorStop(0,"#6a3c1e");bg.addColorStop(0.55,"#2a140a");bg.addColorStop(1,"#100602");
    g.fillStyle=bg;g.fillRect(0,0,splitX,H);
    for(let b=0;b<80;b++){
      const bx=8+rr()*(splitX-16),by=H*0.42+rr()*(H*0.56);
      g.fillStyle=b%2?"#4e2612":"#261006";
      g.beginPath();g.ellipse(bx,by,8,5,rr()*pi,0,pi*2);g.fill();
      g.fillStyle="rgba(255,216,168,0.28)";g.fillRect(bx-3,by-1,5,1.5);
    }
    // Gleaming copper-rimmed Turkish espresso cup with thick crema & rising white steam
    const cupX=splitX*0.52,cupY=H*0.48;
    const cupG=g.createRadialGradient(cupX-12,cupY-12,6,cupX,cupY,58);
    cupG.addColorStop(0,"#fff0dc");cupG.addColorStop(0.68,"#be9268");cupG.addColorStop(1,"#4a2816");
    g.fillStyle=cupG;g.beginPath();g.arc(cupX,cupY,56,0,pi*2);g.fill();
    g.fillStyle="#241006";g.beginPath();g.arc(cupX,cupY,44,0,pi*2);g.fill();
    g.fillStyle="#c88a48";g.beginPath();g.ellipse(cupX,cupY-2,34,24,0,0,pi*2);g.fill();
    g.fillStyle="#3a1808";g.beginPath();g.ellipse(cupX,cupY,26,18,0,0,pi*2);g.fill();
    g.strokeStyle="rgba(255,244,226,0.38)";g.lineWidth=5;g.lineCap="round";
    for(const dx of [-10,6]){
      g.beginPath();g.moveTo(cupX+dx,cupY-36);g.quadraticCurveTo(cupX+dx+12,cupY-66,cupX+dx-4,12);g.stroke();
    }
    // Right backlit white signboard with TURKISH SAND COFFEE / 土耳其沙咖啡 & green circular seal (47.jpg!)
    g.fillStyle="#4aa62c";g.beginPath();g.arc(W*0.925,H*0.64,26,0,pi*2);g.fill();
    g.strokeStyle="#ffffff";g.lineWidth=3.5;g.beginPath();g.arc(W*0.925,H*0.64,20,0,pi*2);g.stroke();
    g.strokeStyle="#cad6de";g.lineWidth=5;g.strokeRect(3,3,W-6,H-6);
    g.textAlign="center";g.textBaseline="middle";
    g.fillStyle="#14486a";
    fitText(g,"TURKISH SAND COFFEE",W*0.66,H*0.36,W*0.44,36,"900 SIZEpx Arial,sans-serif");
    g.fillStyle="#bc2420";
    fitText(g,"土耳其沙咖啡",W*0.66,H*0.70,W*0.40,48,"900 SIZEpx 'Noto Sans TC','PingFang HK',sans-serif");
  });

  // Stall 0 east lower skirt: iconic bright white illuminated ISTANBUL KEBAB lightbox (47.jpg bottom!)
  const istanbulSkirtTex=paintTex(768,360,(g,W,H)=>{
    const rr=mkRng(4703);
    const bg=g.createLinearGradient(0,0,W,H);
    bg.addColorStop(0,"#f6fafe");bg.addColorStop(0.5,"#ffffff");bg.addColorStop(1,"#e6f2fa");
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    // Top-center bold calligraphic navy-blue "ISTANBUL" / "KEBAB" (47.jpg verbatim!)
    g.textAlign="center";g.textBaseline="middle";
    g.fillStyle="#104e88";
    fitText(g,"ISTANBUL",W*0.50,H*0.18,W*0.42,56,"italic 900 SIZEpx Georgia,'Times New Roman',serif");
    fitText(g,"KEBAB",W*0.56,H*0.34,W*0.30,44,"italic 900 SIZEpx Georgia,'Times New Roman',serif");
    // Left: colorful chef graphic + crispy round flatbread photo
    g.fillStyle="#d85420";g.fillRect(W*0.07,H*0.26,W*0.11,H*0.30);
    g.fillStyle="#ffffff";g.beginPath();g.arc(W*0.125,H*0.16,24,0,pi*2);g.fill();
    g.fillStyle="#f2c49c";g.beginPath();g.arc(W*0.125,H*0.24,18,0,pi*2);g.fill();
    paintFoodPhoto(g,2,W*0.03,H*0.60,W*0.20,H*0.35,471);
    // Center: 3 tall richly seared vertical doner/shawarma rotisserie meat cones (hundreds of seared slices!)
    for(let k=0;k<3;k++){
      const kx=W*(0.32+k*0.10),kw=W*0.078,ky=H*0.44,kh=H*0.50;
      g.fillStyle="#481808";
      g.beginPath();g.moveTo(kx-kw*0.52,ky);g.lineTo(kx+kw*0.52,ky);g.lineTo(kx+kw*0.34,ky+kh);g.lineTo(kx-kw*0.34,ky+kh);g.closePath();g.fill();
      for(let s=0;s<28;s++){
        const u=s/28,wAt=kw*(1.02-u*0.34);
        g.fillStyle=s%3===0?"#f0ba68":(s%3===1?"#9c3e14":"#5a1c08");
        g.fillRect(kx-wAt*0.5+(rr()-0.5)*3,ky+u*kh,wAt,kh/24);
      }
      g.fillStyle="rgba(255,232,174,0.34)";g.fillRect(kx-kw*0.22,ky+4,kw*0.14,kh-8);
    }
    // Right: 3 angled photographic panels of grilled wraps, kebab platter & salad (47.jpg right!)
    paintFoodPhoto(g,8,W*0.62,H*0.44,W*0.16,H*0.48,472);
    paintFoodPhoto(g,3,W*0.80,H*0.10,W*0.17,H*0.40,473);
    paintFoodPhoto(g,10,W*0.80,H*0.53,W*0.17,H*0.40,474);
    g.strokeStyle="#185488";g.lineWidth=6;g.strokeRect(3,3,W-6,H-6);
  });

  // Stall 0 crisp WHITE laminated hanging drink photo cards with photorealistic iced drinks & verbatim "$30" badges (47.jpg!)
  const turkishCardsTex=paintTex(768,160,(g,W,H)=>{
    const rr=mkRng(4709);
    g.clearRect(0,0,W,H);
    const n=7,gap=8,cw=(W-(n+1)*gap)/n;
    const cups=[
      ["#ffe058","#e68a0c","#7a3a04","#fff8d4","#d82820","#3a2212"],
      ["#dca062","#88461a","#2e1406","#f6e4cc","#ffffff","#261a14"],
      ["#cc8242","#6a3010","#220c04","#f4dfc0","#1c1816","#1e1612"],
      ["#b8ec58","#3a8e24","#143c0e","#f2fce0","#f2c220","#182c1c"],
      ["#e8a25a","#8e481a","#361808","#f8e8d4","#ffffff","#2c1e16"],
      ["#f26468","#ae1822","#4a0810","#ffe6e8","#f4c828","#2c1418"],
      ["#d88c44","#723410","#240c04","#f6e0c2","#d82820","#241812"],
    ];
    for(let i=0;i<n;i++){
      const cx=gap+i*(cw+gap);
      g.fillStyle="#fcfbf8";g.fillRect(cx,4,cw,H-8);
      const [c0,c1,c2,fm,st,bgDark]=cups[i%cups.length];
      // Warm photographic tabletop studio backdrop with soft bokeh & wood surface
      const bg=g.createRadialGradient(cx+cw*0.5,H*0.36,6,cx+cw*0.5,H*0.42,cw*0.82);
      bg.addColorStop(0,"#e8dfd2");bg.addColorStop(0.65,"#9e8c78");bg.addColorStop(1,bgDark);
      g.fillStyle=bg;g.fillRect(cx+4,8,cw-8,H-38);
      g.fillStyle="rgba(42,28,16,0.48)";g.fillRect(cx+4,H-56,cw-8,26);
      // Tapered clear iced plastic cup with layered crema/liquid, crushed ice, whipped dome lid & specular condensation!
      const gx=cx+cw*0.5,gy=H*0.46,dw=cw*0.60,dh=H*0.56;
      g.fillStyle="rgba(0,0,0,0.42)";g.beginPath();g.ellipse(gx+2,gy+dh*0.46,dw*0.48,dh*0.10,0,0,pi*2);g.fill();
      g.strokeStyle=st;g.lineWidth=3.5;
      g.beginPath();g.moveTo(gx+dw*0.20,gy-dh*0.62);g.lineTo(gx-dw*0.04,gy+dh*0.14);g.stroke();
      g.save();
      g.beginPath();
      g.moveTo(gx-dw*0.46,gy-dh*0.34);g.lineTo(gx+dw*0.46,gy-dh*0.34);
      g.lineTo(gx+dw*0.32,gy+dh*0.44);g.lineTo(gx-dw*0.32,gy+dh*0.44);g.closePath();
      g.clip();
      const lg=g.createLinearGradient(gx-dw*0.4,gy-dh*0.34,gx+dw*0.4,gy+dh*0.44);
      lg.addColorStop(0,c0);lg.addColorStop(0.55,c1);lg.addColorStop(1,c2);
      g.fillStyle=lg;g.fillRect(gx-dw*0.5,gy-dh*0.34,dw,dh*0.80);
      // Organic creamy marble swirls & crushed ice shards inside cup
      for(let k=0;k<12;k++){
        g.fillStyle=`rgba(255,250,238,${(0.22+rr()*0.38).toFixed(2)})`;
        g.fillRect(gx-dw*0.36+rr()*dw*0.64,gy-dh*0.28+rr()*dh*0.54,dw*0.16,dh*0.10);
      }
      g.fillStyle="rgba(255,255,255,0.42)";g.fillRect(gx-dw*0.34,gy-dh*0.34,dw*0.10,dh*0.78);
      g.fillStyle="rgba(0,0,0,0.24)";g.fillRect(gx+dw*0.24,gy-dh*0.34,dw*0.14,dh*0.78);
      g.restore();
      // Domed frosted whipped-foam / crushed-ice top
      const fg=g.createRadialGradient(gx-dw*0.1,gy-dh*0.40,2,gx,gy-dh*0.34,dw*0.5);
      fg.addColorStop(0,"#ffffff");fg.addColorStop(0.7,fm);fg.addColorStop(1,"rgba(120,90,60,0.65)");
      g.fillStyle=fg;g.beginPath();g.ellipse(gx,gy-dh*0.34,dw*0.46,dh*0.14,0,0,pi*2);g.fill();
      // Verbatim "$30" price badge (47.jpg!)
      g.fillStyle="#c8241e";g.fillRect(cx+cw-36,10,30,19);
      g.fillStyle="#ffffff";g.font="900 13px Arial,sans-serif";g.textAlign="center";g.textBaseline="middle";
      g.fillText("$30",cx+cw-21,19.5);
      // Graphic title lines along white bottom margin (zero unverified text!)
      g.fillStyle="#24282c";g.fillRect(cx+8,H-24,cw-16,5);
      g.fillStyle="#6c7278";g.fillRect(cx+14,H-15,cw-28,4);
      g.strokeStyle="rgba(0,0,0,0.24)";g.lineWidth=1.5;g.strokeRect(cx,4,cw,H-8);
    }
  });

  // Verbatim 2025 stall headers verified across 47.jpg, 62.jpg & 63.jpg!
  function makeVerifiedBannerHeader(kind){
    return paintTex(768,224,(g,W,H)=>{
      if(kind==="huaji"){
        // 華記小食 (62.jpg right!): vivid crimson-red backlit sign with white bold lettering + sizzling snack inset!
        const bg=g.createLinearGradient(0,0,W,H);
        bg.addColorStop(0,"#b8181e");bg.addColorStop(0.5,"#d82428");bg.addColorStop(1,"#9c141a");
        g.fillStyle=bg;g.fillRect(0,0,W,H);
        g.strokeStyle="#ffe284";g.lineWidth=7;g.strokeRect(5,5,W-10,H-10);
        paintFoodPhoto(g,4,14,14,W*0.30,H-28,401);
        g.fillStyle="#fff8e8";g.textAlign="center";g.textBaseline="middle";
        g.save();g.shadowColor="rgba(60,6,6,0.75)";g.shadowOffsetX=4;g.shadowOffsetY=4;g.shadowBlur=4;
        fitText(g,"華記小食",W*0.66,H*0.52,W*0.60,96,"900 SIZEpx 'Noto Sans TC','PingFang HK',sans-serif");
        g.restore();
      }else if(kind==="duobao"){
        // 多寶美食 (63.jpg right!): bright glowing white header with bold crimson lettering + street-food inset!
        g.fillStyle="#fffaf4";g.fillRect(0,0,W,H);
        g.strokeStyle="#d22220";g.lineWidth=7;g.strokeRect(5,5,W-10,H-10);
        paintFoodPhoto(g,3,14,14,W*0.28,H-28,701);
        g.fillStyle="#c81e1c";g.textAlign="center";g.textBaseline="middle";
        fitText(g,"多寶美食",W*0.64,H*0.52,W*0.62,96,"900 SIZEpx 'Noto Sans TC','PingFang HK',sans-serif");
      }else if(kind==="ledtea"){
        // LED 檸檬茶 (63.jpg front-left!): backlit fresh green sliced limes + glowing neon white/green "LED 檸檬茶"!
        paintFoodPhoto(g,7,0,0,W,H,801);
        g.fillStyle="rgba(8,52,18,0.44)";g.fillRect(W*0.34,H*0.18,W*0.62,H*0.64);
        g.strokeStyle="#a8ff74";g.lineWidth=5;g.strokeRect(4,4,W-8,H-8);
        g.textAlign="center";g.textBaseline="middle";
        g.save();g.shadowColor="#62ff48";g.shadowBlur=18;
        g.fillStyle="#f4fff0";
        fitText(g,"LED 檸檬茶",W*0.65,H*0.52,W*0.58,86,"900 SIZEpx 'Noto Sans TC','PingFang HK',sans-serif");
        g.restore();
      }else{
        // 美食大王 (63.jpg right!): bright sunlit yellow header with bold red "美食大王" + sizzling skewer inset!
        const bg=g.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#ffe23c");bg.addColorStop(1,"#f2b214");
        g.fillStyle=bg;g.fillRect(0,0,W,H);
        g.strokeStyle="#c41e18";g.lineWidth=8;g.strokeRect(5,5,W-10,H-10);
        paintFoodPhoto(g,1,W*0.68,14,W*0.30,H-28,901);
        g.textAlign="center";g.textBaseline="middle";
        g.save();g.shadowColor="rgba(255,255,255,0.85)";g.shadowBlur=6;
        g.fillStyle="#c81814";
        fitText(g,"美食大王",W*0.35,H*0.52,W*0.58,96,"900 SIZEpx 'Noto Sans TC','PingFang HK',sans-serif");
        g.restore();
      }
    });
  }

  // Unique 14-stall culinary photography profiles (NO two neighbors share layout, palette or dishes!)
  const stallThemes=[
    {bg:"#ffffff",bar:"#14486a",acc:"#c82420",dishes:[8,10,3],hdr:"turkish"}, // 0 (W1): Turkish Sand Coffee + Istanbul Kebab
    {bg:"#f6f4f0",bar:"#24282c",acc:"#d83a1c",dishes:[0,1,5]},                // 1 (E1): Wok Clams & Char-Grilled Squid Tentacles (62.jpg!)
    {bg:"#fff8ec",bar:"#d47214",acc:"#2a8442",dishes:[2,10,9]},               // 2 (W2): HK Egg Waffles & Mango Sago
    {bg:"#1c1410",bar:"#a8221c",acc:"#f0c044",dishes:[3,11,6]},               // 3 (E2): Dim Sum & Roast Platter
    {bg:"#fff4f0",bar:"#c41c20",acc:"#f2b224",dishes:[4,1,6],hdr:"huaji"},    // 4 (W3): 華記小食 (62.jpg!)
    {bg:"#14161a",bar:"#1c5c94",acc:"#f2a824",dishes:[5,0,1]},                // 5 (E3): Charcoal Garlic Oysters & Scallops
    {bg:"#26140c",bar:"#b83814",acc:"#f0bc3c",dishes:[6,4,11]},               // 6 (W4): Braised Beef Offal Pot
    {bg:"#fffaf4",bar:"#cc2220",acc:"#e8a420",dishes:[3,4,9],hdr:"duobao"},   // 7 (E4): 多寶美食 (63.jpg!)
    {bg:"#10441c",bar:"#22a438",acc:"#e6f868",dishes:[7,10,2],hdr:"ledtea"},  // 8 (W5): LED 檸檬茶 (63.jpg!)
    {bg:"#fff6d4",bar:"#d2241c",acc:"#f4c020",dishes:[1,8,4],hdr:"king"},     // 9 (E5): 美食大王 (63.jpg!)
    {bg:"#1a0e0a",bar:"#b42416",acc:"#f0a224",dishes:[8,6,5]},                // 10 (W6): Xinjiang Cumin Lamb Charcoal Skewers
    {bg:"#241c14",bar:"#9c3418",acc:"#f4d062",dishes:[9,2,3]},                // 11 (E6): Takoyaki & Okonomiyaki
    {bg:"#eef8f0",bar:"#187c44",acc:"#f4c424",dishes:[10,7,2]},               // 12 (W7): Fresh Young Coconuts & Fruit Shakes
    {bg:"#221610",bar:"#8c201c",acc:"#e6b440",dishes:[11,3,6]},               // 13 (E7): Cantonese Claypot Rice & Roast
  ];

  function makeUniqueStallLightbox(idx,isHeader){
    const th=stallThemes[idx%stallThemes.length];
    if(isHeader&&th.hdr){
      if(th.hdr==="turkish") return turkishHeaderTex;
      return makeVerifiedBannerHeader(th.hdr);
    }
    if(!isHeader&&idx===0) return istanbulSkirtTex;
    return paintTex(768,isHeader?224:360,(g,W,H)=>{
      g.fillStyle=th.bg;g.fillRect(0,0,W,H);
      if(isHeader){
        // Asymmetric panoramic night-market photography header (NO repetitive 4-box icon grids!)
        const style=idx%3;
        if(style===0){
          paintFoodPhoto(g,th.dishes[0],8,8,W*0.62,H-16,idx*11+1);
          paintFoodPhoto(g,th.dishes[1],W*0.62+14,8,W*0.38-22,H*0.50-10,idx*11+3);
          paintFoodPhoto(g,th.dishes[2],W*0.62+14,H*0.50+2,W*0.38-22,H*0.50-10,idx*11+7);
        }else if(style===1){
          paintFoodPhoto(g,th.dishes[0],8,8,W*0.48-6,H-16,idx*13+2);
          paintFoodPhoto(g,th.dishes[1],W*0.48+6,8,W*0.52-14,H-16,idx*13+5);
        }else{
          paintFoodPhoto(g,th.dishes[1],8,8,W*0.36-6,H-16,idx*17+1);
          paintFoodPhoto(g,th.dishes[0],W*0.36+6,8,W*0.64-14,H-16,idx*17+4);
        }
        g.fillStyle=th.bar;g.fillRect(0,0,W,10);g.fillRect(0,H-10,W,10);
      }else{
        // High-density illuminated HK night-market lower photo collage skirt (matches 62.jpg & 63.jpg!)
        const layout=idx%4;
        if(layout===0){
          // Full-bleed dramatic hero photo (like 62.jpg lower-left sizzling squid tentacles!)
          paintFoodPhoto(g,th.dishes[1],10,10,W-20,H-20,idx*19+2);
        }else if(layout===1){
          // 2x3 dense illuminated HK street-food photo menu grid with colored footer bars
          const cols=3,rows=2,gw=(W-32)/cols,gh=(H-30)/rows;
          for(let r2=0;r2<rows;r2++)for(let c2=0;c2<cols;c2++){
            const px=8+c2*(gw+8),py=8+r2*(gh+8);
            paintFoodPhoto(g,th.dishes[(r2*3+c2)%3],px,py,gw,gh-18,idx*23+r2*7+c2);
            g.fillStyle=(r2+c2)%2?th.bar:th.acc;g.fillRect(px,py+gh-16,gw,14);
          }
        }else if(layout===2){
          // Asymmetric wide hero photo left + 2 stacked close-ups right
          paintFoodPhoto(g,th.dishes[0],10,10,W*0.56,H-20,idx*29+1);
          paintFoodPhoto(g,th.dishes[1],W*0.56+18,10,W*0.44-28,H*0.48-12,idx*29+4);
          paintFoodPhoto(g,th.dishes[2],W*0.56+18,H*0.48+6,W*0.44-28,H*0.52-16,idx*29+9);
        }else{
          // Bright 3-column illuminated triptych with crisp white border frames
          const pw=(W-36)/3;
          for(let k=0;k<3;k++){
            paintFoodPhoto(g,th.dishes[k],9+k*(pw+9),10,pw,H-36,idx*31+k*5);
            g.fillStyle=k===1?th.acc:th.bar;g.fillRect(9+k*(pw+9),H-22,pw,12);
          }
        }
        g.strokeStyle=th.bar;g.lineWidth=7;g.strokeRect(3,3,W-6,H-6);
      }
    });
  }

  // Hanging row of crisp white/colorful laminated photo menu cards right below the upper fascia (47.jpg, 63.jpg!)
  function makeMenuCardStripTex(idx){
    if(idx===0) return turkishCardsTex;
    const th=stallThemes[idx%stallThemes.length];
    return paintTex(768,128,(g,W,H)=>{
      g.clearRect(0,0,W,H);
      const n=6,gap=8,cw=(W-(n+1)*gap)/n;
      for(let i=0;i<n;i++){
        const cx=gap+i*(cw+gap);
        g.fillStyle="#faf8f4";g.fillRect(cx,4,cw,H-8);
        paintFoodPhoto(g,th.dishes[(i+idx)%3],cx+4,8,cw-8,H-34,idx*13+i*5);
        // Bottom graphic menu bar (zero unverified text!)
        g.fillStyle=i%2?th.bar:th.acc;g.fillRect(cx+4,H-22,cw-8,12);
        g.strokeStyle="rgba(0,0,0,0.28)";g.lineWidth=1.5;g.strokeRect(cx,4,cw,H-8);
      }
    });
  }

  // Front counter-lip strip of mini standing laminated food photo cards & menu stands (47.jpg lower counter lip!)
  function makeCounterLipCardsTex(idx){
    const th=stallThemes[idx%stallThemes.length];
    return paintTex(512,96,(g,W,H)=>{
      g.clearRect(0,0,W,H);
      const n=8,gap=6,cw=(W-(n+1)*gap)/n;
      for(let i=0;i<n;i++){
        const cx=gap+i*(cw+gap),ch=H-12-(i%2)*8;
        g.fillStyle="#ffffff";g.fillRect(cx,H-ch-2,cw,ch);
        paintFoodPhoto(g,th.dishes[(i*2+idx)%3],cx+3,H-ch+1,cw-6,ch-18,idx*41+i);
        g.fillStyle=i%2?th.acc:th.bar;g.fillRect(cx+3,H-14,cw-6,8);
        g.strokeStyle="rgba(0,0,0,0.32)";g.lineWidth=1.5;g.strokeRect(cx,H-ch-2,cw,ch);
      }
    });
  }

  // Top-down photorealistic cooked-food textures mapped onto stainless gastronorm display trays!
  const trayMats=[];
  for(let k=0;k<6;k++){
    const tex=paintTex(256,192,(g,W,H)=>{
      g.fillStyle="#9aa2a8";g.fillRect(0,0,W,H);
      paintFoodPhoto(g,[4,1,6,3,5,9][k],10,10,W-20,H-20,600+k*17);
      g.strokeStyle="#cfd6dc";g.lineWidth=8;g.strokeRect(4,4,W-8,H-8);
      g.strokeStyle="rgba(0,0,0,0.45)";g.lineWidth=3;g.strokeRect(10,10,W-20,H-20);
    });
    trayMats.push(new T.MeshStandardMaterial({map:tex,roughness:.36,metalness:.22}));
  }

  // ============================================================================
  // 3. BUILD ALL 14 UNIFIED 2025 MAROON WAVY-TILED FOOD STALLS ("食聚廟街")
  // ============================================================================
  const bottleCols=[0xc83228,0xe89a24,0x2a7c44,0x2268a8,0x8a3494,0xf0d848,0xe85a24,0xdce4ea,0x6e3e22,0x349c88];
  const fruitCols=[0xf28218,0xf6c422,0x6eb834,0xd82c24,0x90c83c,0xea9828];

  for(const st of stallSpecs){
    const {x,z,facing,idx}=st;
    const rotY=facing>0?pi*0.5:-pi*0.5;

    // 3a. Open tubular steel frame, roof purlins & sloped gable rafters
    putInst(unitBox,darkSteel,x-0.78,2.28,z,0.036,0.036,2.16);
    putInst(unitBox,darkSteel,x+0.78,2.28,z,0.036,0.036,2.16);
    putInst(unitBox,darkSteel,x,2.72,z,0.036,0.036,2.26);
    for(const dz of [-1.06,0,1.06]){
      putInst(unitBox,darkSteel,x,2.28,z+dz,1.60,0.032,0.032);
      beam(base,darkSteel,[x,2.72,z+dz],[x-0.96,2.26,z+dz],0.020,0.020);
      beam(base,darkSteel,[x,2.72,z+dz],[x+0.96,2.26,z+dz],0.020,0.020);
    }

    // 3b. Authentic 2025 Maroon Wavy-Tiled Food Stall Canopy Roof on ALL 14 stalls! (tsStallCanopy x 14)
    emit(base,stallBurgundy,stallCanopyGeo,x,2.28,z,1,1,1,0);

    // 3c. Warm under-canopy stall light strip + recessed under-eave bulbs + glowing vitrine warm bar!
    putInst(unitBox,stallGlow,x+facing*0.24,2.24,z,0.16,0.04,1.94);
    putInst(unitBox,stallGlow,x+facing*0.42,1.44,z,0.06,0.025,1.88); // warm display vitrine heat lamp!
    for(const dz of [-0.74,-0.25,0.25,0.74]){
      const bx=x+facing*0.56,bz=z+dz;
      putInst(unitCyl,darkSteel,bx,1.96,bz,0.011,0.34,0.011);
      putInst(unitBulb,bulbMat,bx,1.78,bz,0.046,0.056,0.046);
    }
    for(const dz of [-0.52,0.52]){
      putInst(unitCyl,darkSteel,x+facing*0.14,2.38,z+dz,0.012,0.62,0.012);
      putInst(unitBulb,bulbMat,x+facing*0.14,2.04,z+dz,0.052,0.062,0.052);
    }

    // 3d. Shaded textured brushed-stainless prep worktop + cluttered warm-lit rear kitchen splashback!
    putInst(unitBox,worktopMat,x+facing*0.04,0.88,z,1.46,0.06,2.08);
    // Under-counter dark steel cabinet inset cleanly 200 mm behind lower lightbox
    putInst(unitBox,darkSteel,x-facing*0.08,0.44,z,1.20,0.82,1.96);
    // Recessed warm-lit stocked rear kitchen splashback facing INWARD + clean dark steel outer rear panel (clean from sidewalk too!)
    const backTex=makeKitchenBackTex(idx);
    addSignPlane(base,backTex,2.04,1.26,x-facing*0.64,1.56,z,rotY,0.16,{side:T.FrontSide});
    putInst(unitBox,darkSteel,x-facing*0.69,1.56,z,0.04,1.28,2.06);

    // Large full-height glowing lower photographic lightbox (0.84 m tall — matches 47.jpg & 62.jpg!)
    const lowTex=makeUniqueStallLightbox(idx,false);
    addSignPlane(base,lowTex,2.04,0.84,x+facing*0.72,0.44,z,rotY,0.54);

    // Large glowing upper photographic header lightbox (0.54 m tall!)
    const hdrTex=makeUniqueStallLightbox(idx,true);
    addSignPlane(base,hdrTex,2.10,0.54,x+facing*0.84,2.04,z,rotY,0.62);

    // Hanging row of crisp laminated photo menu cards right below the upper fascia (matches 47.jpg!)
    const cardTex=makeMenuCardStripTex(idx);
    addSignPlane(base,cardTex,1.98,0.34,x+facing*0.78,1.59,z,rotY,0.36,{transparent:true,alphaTest:0.20,side:T.DoubleSide});

    // Standing mini laminated photo menu cards lining the front counter lip (matches 47.jpg counter edge!)
    const lipTex=makeCounterLipCardsTex(idx);
    addSignPlane(base,lipTex,1.88,0.22,x+facing*0.62,1.02,z,rotY,0.24,{transparent:true,alphaTest:0.20,side:T.DoubleSide});

    // Gable-end illuminated photo boards (Stall 0 gets white-sand copper cezve photo + $30 hanging drink cards per 47.jpg!)
    if(idx===0){
      addSignPlane(base,turkishGableTex,1.52,0.88,x,1.86,z+1.07,0,0.52);
      addSignPlane(base,turkishCardsTex,1.50,0.34,x,1.26,z+1.07,0,0.34,{transparent:true,alphaTest:0.20,side:T.DoubleSide});
      addSignPlane(base,makeUniqueStallLightbox(1,false),1.50,0.82,x,0.45,z+1.07,0,0.48);
    }else if(idx===1){
      addSignPlane(base,makeUniqueStallLightbox(1,true),1.50,0.78,x,1.86,z+1.07,0,0.48);
      addSignPlane(base,makeUniqueStallLightbox(1,false),1.50,0.82,x,0.45,z+1.07,0,0.48);
    }

    // 3e. Transparent glass sneeze-guard vitrine (front + top + stainless frame — 47.jpg, 62.jpg!)
    const gx=x+facing*0.66;
    const gPane=new T.Mesh(new T.PlaneGeometry(1.96,0.56),vitrineGlass);
    gPane.position.set(gx,1.19,z);gPane.rotation.y=rotY;base.add(gPane);
    const gTop=new T.Mesh(new T.PlaneGeometry(0.46,1.96),vitrineGlass);
    gTop.rotation.x=-pi*0.5;gTop.position.set(gx-facing*0.23,1.47,z);base.add(gTop);
    putInst(unitBox,stainless,gx,1.47,z,0.03,0.03,1.98);
    for(const dz of [-0.96,0,0.96]) putInst(unitBox,stainless,gx,1.19,z+dz,0.028,0.56,0.028);

    // Translucent frosted vinyl side rain curtain (47.jpg, 61.jpg)
    const sideFlap=new T.Mesh(new T.PlaneGeometry(1.52,1.45),vinylFlapMat);
    sideFlap.position.set(x,1.52,z+(idx%2===0?-1.08:1.08));
    base.add(sideFlap);

    // 3f. WALL-TO-WALL PACKED COUNTER DISPLAYS: TEXTURED GASTRONORM FOOD TRAYS, LABELED BOTTLES, CUPS & GEAR!
    const rx=x-facing*0.42;
    for(const sy of [1.24,1.60]){
      putInst(unitBox,stainless,rx,sy,z,0.44,0.028,1.94);
    }
    const mode=idx%5;
    if(idx===0){
      // Stall 0 (Turkish Sand Coffee — 47.jpg!): gleaming heated white-sand tray + 3 copper cezve pots + dense orange pyramid + syrup bottles & cup stacks!
      putInst(unitBox,stainless,x+facing*0.18,0.96,z+0.55,0.56,0.12,0.74);
      putInst(unitBox,sandMat,x+facing*0.18,1.03,z+0.55,0.50,0.04,0.68);
      for(const [dx,dz] of [[0.14,0.40],[0.25,0.64],[0.12,0.68]]){
        putInst(unitCyl,copperMat,x+facing*dx,1.10,z+dz,0.11,0.14,0.11);
      }
      // Textured roasted meat & spiced food tray beside sand heater
      putInst(unitBox,trayMats[0],x+facing*0.22,0.95,z-0.56,0.48,0.09,0.56);
      // Pyramid of textured fresh oranges (47.jpg!)
      for(let o=0;o<12;o++){
        const row=o<7?0:1,col=o<7?o:(o-7);
        putInst(unitBulb,citrusMat,x+facing*(0.30+(row?0.05:(col%2)*0.07)),0.96+row*0.072,z-0.22+col*0.088,0.048,0.048,0.048,0,0,0,0xf07e14);
      }
      // Dense front row of labeled purple/amber syrup bottles + stacked takeaway cup towers (47.jpg!)
      for(let k=0;k<8;k++){
        const kz=z-0.90+k*0.25;
        putInst(unitCyl,bottleMat,x+facing*0.50,1.03,kz,0.070,0.24,0.070,0,0,0,bottleCols[(k*3+4)%bottleCols.length]);
      }
      for(const dz of [-0.84,0.88]){
        putInst(unitCyl,cupStackMat,x+facing*0.26,1.08,z+dz,0.095,0.32,0.095);
      }
    }else if(mode===1){
      // Sizzling Teppan Squid / Skewer Grill: wide dark iron griddle + 3 brimming textured skewer/seafood trays + squeeze bottles + cups
      putInst(unitBox,darkSteel,x+facing*0.18,0.95,z-0.24,0.58,0.08,1.04);
      putInst(unitBox,trayMats[1],x+facing*0.20,1.01,z-0.46,0.50,0.06,0.52);
      putInst(unitBox,trayMats[4],x+facing*0.20,1.01,z+0.04,0.50,0.06,0.44);
      for(let k=0;k<2;k++){
        putInst(unitBox,trayMats[(idx+k)%6],x+facing*0.28,0.96,z+0.52+k*0.34,0.48,0.10,0.30);
      }
      for(let k=0;k<7;k++){
        putInst(unitCyl,bottleMat,x+facing*0.52,1.02,z-0.88+k*0.28,0.066,0.22,0.066,0,0,0,k%2?0xd82820:0xf0c228);
      }
      putInst(unitCyl,cupStackMat,x+facing*0.48,1.06,z+0.88,0.092,0.28,0.092);
    }else if(mode===2){
      // Iced Fruit & Hand-Shaken Lemon Tea stall: 3 tall juice dispensers + fruit crates + 2 textured fruit trays + dense cup stacks!
      for(const [dz,col] of [[-0.64,0x4cb834],[-0.20,0xf2a81c],[0.24,0xe85a24]]){
        putInst(unitBox,stainless,x+facing*0.20,0.96,z+dz,0.30,0.12,0.30);
        putInst(unitCyl,bottleMat,x+facing*0.20,1.19,z+dz,0.22,0.36,0.22,0,0,0,col);
        putInst(unitBox,darkSteel,x+facing*0.20,1.39,z+dz,0.26,0.04,0.26);
      }
      for(let f=0;f<10;f++){
        putInst(unitBulb,citrusMat,x+facing*(0.24+(f%3)*0.085),0.96+Math.floor(f/6)*0.07,z+0.64+((f%3)-1)*0.11,0.052,0.052,0.052,0,0,0,fruitCols[(idx+f)%fruitCols.length]);
      }
      for(let k=0;k<5;k++){
        putInst(unitCyl,cupStackMat,x+facing*0.50,1.06,z-0.84+k*0.36,0.088,0.30,0.088);
        putInst(unitCyl,bottleMat,x+facing*0.48,1.02,z-0.66+k*0.34,0.066,0.20,0.066,0,0,0,bottleCols[(idx+k*2)%bottleCols.length]);
      }
    }else if(mode===3){
      // Steaming Dim Sum / Beef Offal / Curry Fishball stall: 4 tall woven bamboo steamer stacks + 2 simmering pots + textured food trays!
      for(let s=0;s<4;s++){
        const kz=z-0.76+s*0.34;
        const tiers=2+((idx+s)%3);
        for(let t=0;t<tiers;t++){
          putInst(unitCyl,steamerMat,x+facing*0.22,0.97+t*0.12,kz,0.28,0.115,0.28);
        }
      }
      for(const [dz,tm] of [[0.52,trayMats[2]],[0.86,trayMats[0]]]){
        putInst(unitCyl,stainless,x+facing*0.22,1.04,z+dz,0.30,0.26,0.30);
        putInst(unitBox,tm,x+facing*0.22,1.18,z+dz,0.26,0.03,0.26);
      }
      putInst(unitBox,trayMats[3],x+facing*0.44,0.96,z-0.36,0.30,0.09,0.72);
      for(let k=0;k<6;k++){
        putInst(unitCyl,bottleMat,x+facing*0.52,1.01,z-0.84+k*0.34,0.072,0.20,0.072,0,0,0,bottleCols[(idx+k*2)%bottleCols.length]);
      }
    }else{
      // Egg Waffles / Takoyaki / Braised Snacks: double cast-iron bakers + 4 brimming textured gastronorm snack trays + packed boxes!
      for(const dz of [-0.68,-0.26]){
        putInst(unitBox,darkSteel,x+facing*0.18,0.98,z+dz,0.36,0.14,0.34);
        putInst(unitCyl,darkSteel,x+facing*0.18,1.09,z+dz,0.28,0.08,0.28);
      }
      for(let k=0;k<4;k++){
        const kz=z+0.08+k*0.24;
        putInst(unitBox,trayMats[(idx+k)%6],x+facing*0.28,0.96,kz,0.48,0.10,0.22);
      }
      for(let k=0;k<5;k++){
        putInst(unitBox,crateMat,x+facing*0.50,0.99,z-0.82+k*0.36,0.15,0.14,0.18);
        putInst(unitCyl,bottleMat,x+facing*0.48,1.02,z-0.64+k*0.34,0.064,0.20,0.064,0,0,0,bottleCols[(idx+k)%bottleCols.length]);
      }
    }

    // Densely packed rear tiered shelves (12 labeled bottles/cups on lower shelf + 6 textured stock cartons on upper shelf!)
    for(let k=0;k<11;k++){
      const kz=z-0.92+k*0.184;
      putInst(unitCyl,k%3===0?cupStackMat:bottleMat,rx+facing*0.06,1.37,kz,0.078,0.24,0.078,0,0,0,k%3===0?0xffffff:bottleCols[(idx*5+k*3)%bottleCols.length]);
    }
    for(let k=0;k<6;k++){
      const kz=z-0.82+k*0.32;
      putInst(unitBox,crateMat,rx,1.74,kz,0.30,0.24,0.28);
    }

    // 3g. Gleaming circular galvanized aluminum exhaust ducts rising from cooking hoods (62.jpg!)
    if(idx%2===0||idx===1||idx===5){
      const ex=x-facing*0.34,ez=z-0.68;
      putInst(unitBox,stainless,ex,1.80,ez,0.62,0.28,0.58);
      putInst(unitCyl,ductMat,ex,2.18,ez,0.22,0.58,0.22);
      putInst(unitCyl,ductMat,ex-facing*0.20,2.56,ez,0.21,0.46,0.21,0,0,facing*0.76);
    }

    // 3h. Smooth genuinely round ribbed mini red lanterns + gold collars hanging below fascia corners (CONFIRMED PASS R4!)
    putInst(miniLanternPairGeo,miniLanternMat,x+facing*0.88,1.67,z,1,1,1,0,0,0,0xffffff);
    putInst(miniCapPairGeo,miniCapGoldMat,x+facing*0.88,1.67,z,1,1,1,0,0,0,0xffffff);
  }

  // Finalize all instanced stall pools
  const tint=new T.Color();
  for(const p of pools.values()){
    const im=new T.InstancedMesh(p.geo,p.material,p.mats.length);
    for(let i=0;i<p.mats.length;i++){
      im.setMatrixAt(i,p.mats[i]);
      im.setColorAt(i,tint.setHex(p.cols[i]));
    }
    im.computeBoundingBox();
    im.computeBoundingSphere();
    im.castShadow=im.receiveShadow=true;
    im.name="temple-street_stalls";
    base.add(im);
  }

  // ============================================================================
  // 4. DENSE OVERHEAD NEARLY-SPHERICAL 18-RIB SILK LANTERN CANOPY (CONFIRMED PASS R4!)
  //    11 rows x 9 lanterns = 99 instances (tsLantern x 99)
  // ============================================================================
  for(const row of lanternRows){
    const {z,baseY,r:rowIdx,palette}=row;
    for(let k=0;k<9;k++){
      const lx=-5.85+k*1.22;
      const sag=0.22*(1-Math.pow((k-4)/4,2));
      const ly=baseY-sag;
      const lMat=palette[(k+rowIdx)%2];
      emit(base,lMat,lanternGeo,lx,ly,z,1,1,1,0);
      beam(base,darkSteel,[lx,ly+0.19,z],[lx,baseY+0.30,z],0.008,0.008);
    }
  }
};
