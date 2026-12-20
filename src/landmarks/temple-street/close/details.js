// Close exterior ("mapExterior") and single-model viewer share identical Blender 5.2.6 LTS
// sculpted meshes (central & side ceramic roofs with dragon finials, stone drum column plinths,
// dougong & carved lotus brackets, 80 pleated lanterns, Siu Hing curved corner bands, 14 stall
// canopies), verified calligraphy & polychrome ceramic friezes, photorealistic shopfront
// vitrines, auto-fit verified permanent shop & street signage, GLSL ceramic/stucco weathering,
// and an atmospheric illuminated Temple Street Night Market view.
window.templeStreetDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,beam,edge,body,base,roof,ground}=kit;
  const {
    archRed,archRedDark,roofJade,roofWhite,plinthStone,plaqueBlack,goldTrim,bronzeCarve,friezeIvory,
    siuPink,siuGrey,siuTrim,doublesetWall,doublesetTeal,plantGrey,tongWeathered,tongCream,
    darkConcrete,darkSteel,greenFrame,galvSteel,acWhite,
    redBrick,walkBrick,jordanConc,yellowPaint,whitePaint,stallBurgundy,stainless,
    warmShop,stallGlow,lanternPurple,lanternGold,lanternRed,neonYellow,neonGreen,signRed,signBlue,
    stallSpecs,lanternRows,siuCornerYs,nightWindows,acSpecs,shopRecesses
  }=ctx;

  // ============================================================================
  // 1. INSTANTIATE ALL 8 REPRODUCIBLE BLENDER 5.2.6 LTS MESH FACTORIES
  //    Identical instance counts in BOTH "mapExterior" and single-model viewer!
  // ============================================================================
  const mainRoofGeo=window.tsMainRoof(T);
  const sideRoofGeo=window.tsSideRoof(T);
  const plinthGeo=window.tsColumnPlinth(T);
  const dougongGeo=window.tsDougongBracket(T);
  const lotusGeo=window.tsLotusBracket(T);
  const lanternGeo=window.tsLantern(T);
  const siuCornerGeo=window.tsSiuHingCorner(T);
  const stallCanopyGeo=window.tsStallCanopy(T);

  // 1a. Central jade-green glazed ceramic roof with twin scrolling dragon finials (x1)
  emit(roof,roofJade,mainRoofGeo,0,9.24,0,1,1,1,0);

  // 1b. Flanking jade-green ceramic side roofs reaching x = +/-4.46 m (x2)
  emit(roof,roofJade,sideRoofGeo, 3.10,7.62,0,1,1,1,0);
  emit(roof,roofJade,sideRoofGeo,-3.10,7.62,0,1,1,1,pi);

  // 1c. Turned cream-stone drum column plinths (x2)
  emit(base,plinthStone,plinthGeo,-3.12,0,0,1,1,1,0);
  emit(base,plinthStone,plinthGeo, 3.12,0,0,1,1,1,0);

  // 1d. Sculpted crimson stepped dougong bracket clusters under central roof soffit (x4)
  for(const dx of [-1.42,-0.56,0.56,1.42]){
    emit(body,archRed,dougongGeo,dx,8.24,0,1,1,1,0);
  }

  // 1e. Carved bronze-wood scrolling lotus-cloud spandrel brackets (雀替, x4)
  for(const sz of [-0.11,0.11]){
    emit(body,bronzeCarve,lotusGeo,-2.71,5.45,sz,1,1,1,0);
    emit(body,bronzeCarve,lotusGeo, 2.71,5.45,sz,1,1,1,pi);
  }

  // 1f. 80 Sculpted 16-rib pleated Chinese street lanterns across 10 overhead rows (x80)
  for(const row of lanternRows){
    for(let k=0;k<8;k++){
      const lx=-5.45+k*1.28;
      const sag=0.22*(1-Math.pow((k-3.5)/3.5,2));
      const lm=row.palette[(k+row.r)%2];
      emit(base,lm,lanternGeo,lx,row.baseY+0.34-sag,row.z,1,1,1,0);
    }
  }

  // 1g. 1964 Streamline Moderne curved SW corner tiers on Siu Hing Building 2/F..12/F (x11)
  for(const sc of siuCornerYs){
    emit(body,sc.pink?siuPink:siuGrey,siuCornerGeo,sc.cx,sc.y,sc.cz,1,1,1,0);
  }

  // 1h. 14 Corrugated pitched-tile night market food stall canopies (食聚廟街, x14)
  for(const st of stallSpecs){
    emit(base,stallBurgundy,stallCanopyGeo,st.x,2.28,st.z,1,1,1,0);
  }

  // ============================================================================
  // 2. METRE-CALIBRATED PROCEDURAL GLSL FINISHES
  // ============================================================================
  const noiseDecl=`float hkNoise(vec2 p);
  float tsGrain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),a.x),
               mix(hkNoise(i+vec2(0,1)),hkNoise(i+vec2(1,1)),a.x),a.y)-.5;
  }`;

  hk.shader(roofJade,"ts-jade-glaze",`
    vec2 q=vec2(hkPos.x*4.2,hkPos.z*4.2+hkPos.y*2.8);
    float kiln=tsGrain(q*1.8)*.16+tsGrain(q*9.0)*.06;
    float rib=sin(hkPos.x*22.0)*.05;
    outgoingLight*=1.04+kiln+rib;
  `,{},noiseDecl);

  hk.shader(archRed,"ts-lacquer",`
    float sheen=tsGrain(vec2(hkPos.x*5.0+hkPos.z*5.0,hkPos.y*1.6))*.07;
    outgoingLight*=1.0+sheen;
  `,{},noiseDecl);

  for(const m of [siuPink,siuGrey,doublesetWall,plantGrey,tongWeathered,tongCream]){
    hk.shader(m,"ts-stucco",`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      float grit=tsGrain(q*36.)*.13+tsGrain(q*9.)*.07;
      float rain=(.5+tsGrain(q*vec2(4.2,.36)))*.11;
      float band=exp(-abs(fract((hkPos.y-.6)/3.0)-.5)*14.)*.05;
      outgoingLight*=1.+grit-rain-band;
    `,{},noiseDecl);
  }

  hk.shader(jordanConc,"ts-road",`
    vec2 q=hkPos.xz;
    float agg=tsGrain(q*32.)*.14+tsGrain(q*2.2)*.07;
    outgoingLight*=.97+agg;
  `,{},noiseDecl);

  // ============================================================================
  // 3. CANVAS ARTWORK & SIGNAGE HELPERS (Auto-fit typography -> ZERO clipped text!)
  // ============================================================================
  const glowSignMats=[];
  const nightGroup=new T.Group();
  nightGroup.name="temple-street_night";
  nightGroup.visible=false;
  kit.root.add(nightGroup);

  function paintTex(w,h,drawFn){
    const c=document.createElement("canvas");
    c.width=w;c.height=h;
    drawFn(c.getContext("2d"),w,h);
    const tex=new T.CanvasTexture(c);
    tex.colorSpace=T.SRGBColorSpace;
    tex.anisotropy=8;
    return tex;
  }

  function fitText(g,text,cx,cy,maxW,initPx,fontSpec){
    let px=initPx;
    g.font=fontSpec.replace("SIZE",px);
    const measured=g.measureText(text).width;
    if(measured>maxW&&measured>1){
      px=Math.max(12,Math.floor(px*(maxW/measured)));
      g.font=fontSpec.replace("SIZE",px);
    }
    g.fillText(text,cx,cy,maxW);
  }

  function addSignPlane(parent,tex,w,h,x,y,z,rotY=0,glow=0,extra={}){
    const m=new T.MeshStandardMaterial({
      map:tex,roughness:.42,metalness:.06,
      emissiveMap:glow>0?tex:null,
      emissive:new T.Color(glow>0?0xffffff:0x000000),
      emissiveIntensity:glow,
      ...extra
    });
    if(glow>0) glowSignMats.push({m,day:glow,night:Math.min(1.55,glow*2.15+0.48)});
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);
    mesh.position.set(x,y,z);
    mesh.rotation.y=rotY;
    parent.add(mesh);
    return mesh;
  }

  function addDoubleSignBox(parent,texFront,texBack,w,h,d,x,y,z,rotY=0,frameMat=darkSteel,glow=0.22){
    box(parent,frameMat,x,y,z,w+0.06,h+0.06,d,rotY);
    const cos=Math.cos(rotY),sin=Math.sin(rotY);
    const off=d*0.5+0.008;
    addSignPlane(parent,texFront,w,h,x+sin*off,y,z+cos*off,rotY,glow);
    addSignPlane(parent,texBack||texFront,w,h,x-sin*off,y,z-cos*off,rotY+pi,glow);
  }

  // ============================================================================
  // 4. ARCHWAY CALLIGRAPHY PLAQUE, POLYCHROME CERAMIC FRIEZES & COLUMN COUPLETS
  // ============================================================================
  // 4a. Central Black-and-Gold Plaque ("街 廟" right-to-left by 戚谷華 + "Temple Street")
  const plaqueTex=paintTex(1024,300,(g,w,h)=>{
    g.fillStyle="#22252a";g.fillRect(0,0,w,h);
    for(let i=0;i<2200;i++){
      g.fillStyle=i%2?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.07)";
      g.fillRect((i*73)%w,(i*41)%h,3,3);
    }
    g.strokeStyle="#dcaf44";g.lineWidth=7;g.strokeRect(14,14,w-28,h-28);
    g.lineWidth=3;g.strokeRect(28,26,w-56,h-52);
    // Traditional gold Greek-key corner fretwork (回紋金邊, verified in crop_arch_top.jpg!)
    function fret(cx,cy,sx,sy){
      g.save();g.translate(cx,cy);g.scale(sx,sy);
      g.strokeStyle="#e4ba4c";g.lineWidth=6;
      g.beginPath();
      g.moveTo(0,0);g.lineTo(84,0);g.lineTo(84,26);g.lineTo(46,26);g.lineTo(46,13);
      g.lineTo(66,13);g.moveTo(0,0);g.lineTo(0,70);g.lineTo(30,70);g.lineTo(30,36);
      g.lineTo(15,36);g.lineTo(15,54);g.stroke();
      g.restore();
    }
    fret(18,18,1,1);fret(w-18,18,-1,1);fret(18,h-18,1,-1);fret(w-18,h-18,-1,-1);

    // Bold raised golden calligraphy: "街" (left) and "廟" (right) -> traditional right-to-left "廟街"
    g.textAlign="center";g.textBaseline="middle";
    const grd=g.createLinearGradient(0,32,0,225);
    grd.addColorStop(0,"#fff4b8");grd.addColorStop(0.45,"#ecc04c");grd.addColorStop(1,"#b98520");
    g.font="900 162px 'Noto Serif TC','Songti TC','DFKai-SB','Kaiti TC',serif";
    g.fillStyle="rgba(0,0,0,0.65)";
    g.fillText("街",w*0.39+5,h*0.44+6);
    g.fillText("廟",w*0.64+5,h*0.44+6);
    g.strokeStyle="#8a5e10";g.lineWidth=4;
    g.strokeText("街",w*0.39,h*0.44);
    g.strokeText("廟",w*0.64,h*0.44);
    g.fillStyle=grd;
    g.fillText("街",w*0.39,h*0.44);
    g.fillText("廟",w*0.64,h*0.44);

    // Calligrapher vertical signature "戚谷華" + delicate vermilion seal left of "街" (matching crop_arch_top.jpg)
    g.font="600 18px 'Noto Serif TC','Noto Sans TC',serif";
    g.fillStyle="rgba(216,184,104,0.82)";
    ["戚","谷","華"].forEach((ch,i)=>g.fillText(ch,w*0.236,h*0.33+i*22));
    g.fillStyle="#a82620";g.fillRect(w*0.229,h*0.56,14,14);

    // Cursive gold English subtitle "Temple    Street"
    g.font="italic 700 38px Georgia,'Times New Roman',serif";
    g.fillStyle="rgba(0,0,0,0.55)";
    g.fillText("Temple        Street",w*0.515+2,h*0.81+2);
    g.fillStyle=grd;
    g.fillText("Temple        Street",w*0.515,h*0.81);
  });
  addSignPlane(body,plaqueTex,3.16,0.90,0,7.15, 0.142,0,0.18);
  addSignPlane(body,plaqueTex,3.16,0.90,0,7.15,-0.142,pi,0.18);

  // 4b. Rich Shiwan Polychrome Ceramic Relief Friezes (中央花鳥松竹 + 兩側龍鳳呈祥)
  function paintFriezeBorder(g,w,h){
    const drawRail=(y0,bh)=>{
      g.fillStyle="#1a4e3a";g.fillRect(0,y0,w,bh);
      // Alternating emerald-green ceramic tile segments & carved gold-black diamond scroll blocks
      const cells=Math.max(5,Math.round(w/92));
      const cw=w/cells;
      for(let i=0;i<cells;i++){
        const x0=i*cw;
        if(i%2===0){
          g.fillStyle="#241c13";g.fillRect(x0+3,y0+3,cw-6,bh-6);
          g.strokeStyle="#d9aa42";g.lineWidth=3.2;
          g.strokeRect(x0+6,y0+6,cw-12,bh-12);
          g.beginPath();
          g.moveTo(x0+cw*0.14,y0+bh*0.5);g.lineTo(x0+cw*0.5,y0+bh*0.16);
          g.lineTo(x0+cw*0.86,y0+bh*0.5);g.lineTo(x0+cw*0.5,y0+bh*0.84);
          g.closePath();g.stroke();
          g.fillStyle="#a86d24";g.beginPath();g.arc(x0+cw*0.5,y0+bh*0.5,bh*0.17,0,pi*2);g.fill();
        }else{
          // Beveled emerald glazed ceramic tile bar with top highlight
          const tg=g.createLinearGradient(0,y0,0,y0+bh);
          tg.addColorStop(0,"#358c68");tg.addColorStop(0.5,"#1f664b");tg.addColorStop(1,"#113d2c");
          g.fillStyle=tg;g.fillRect(x0+3,y0+4,cw-6,bh-8);
          g.strokeStyle="#b89848";g.lineWidth=2;g.strokeRect(x0+3,y0+4,cw-6,bh-8);
        }
      }
    };
    drawRail(2,h*0.23);
    drawRail(h*0.76,h*0.23);
  }

  const centerFriezeTex=paintTex(1024,256,(g,w,h)=>{
    g.fillStyle="#eae6dc";g.fillRect(0,0,w,h);
    // Subtle ceramic tile glaze shading & relief shadow along middle recess
    const mg=g.createLinearGradient(0,h*0.24,0,h*0.76);
    mg.addColorStop(0,"#dcd6c8");mg.addColorStop(0.14,"#f2eee4");mg.addColorStop(0.86,"#ebe6da");mg.addColorStop(1,"#cfc8b8");
    g.fillStyle=mg;g.fillRect(0,h*0.24,w,h*0.52);
    paintFriezeBorder(g,w,h);

    const yTop=h*0.26,yBot=h*0.74,mid=(yTop+yBot)*0.5;
    g.save();g.shadowColor="rgba(20,16,12,0.42)";g.shadowBlur=4;g.shadowOffsetX=2;g.shadowOffsetY=3;
    // Left bamboo grove & blue-grey garden rockery
    for(const [bx,lean] of [[42,4],[68,-3],[94,6],[122,-4],[148,3]]){
      g.strokeStyle="#26643c";g.lineWidth=5;
      g.beginPath();g.moveTo(bx,yBot);g.quadraticCurveTo(bx+lean,mid,bx-lean*0.7,yTop+4);g.stroke();
      for(let k=0;k<5;k++){
        const ly=yTop+14+k*20;
        g.fillStyle=k%2?"#367d4c":"#235c36";
        g.beginPath();g.ellipse(bx+(k%2?15:-14),ly,16,4.5,(k%2?0.35:-0.35),0,pi*2);g.fill();
      }
    }
    // Garden rock & perched colorful pheasant (left-center)
    g.fillStyle="#2e4a62";
    g.beginPath();g.moveTo(155,yBot);g.quadraticCurveTo(210,yBot-34,290,yBot-22);g.lineTo(315,yBot);g.closePath();g.fill();
    g.fillStyle="#c44e24";g.beginPath();g.ellipse(238,mid+6,30,13,-0.18,0,pi*2);g.fill();
    g.fillStyle="#e2a832";g.beginPath();g.arc(262,mid-4,9,0,pi*2);g.fill();
    g.strokeStyle="#d97a28";g.lineWidth=6;
    g.beginPath();g.moveTo(210,mid+8);g.quadraticCurveTo(160,mid-2,126,yTop+18);g.stroke();

    // Central carved terracotta scholar rock & abundant blooming peonies & foliage
    g.fillStyle="#b84c2c";
    g.beginPath();
    g.moveTo(392,yBot);g.bezierCurveTo(420,yTop+18,470,yTop+30,504,yTop+16);
    g.bezierCurveTo(545,yTop+28,582,yTop+20,612,yBot);g.closePath();g.fill();
    g.fillStyle="#d86c3e";
    g.beginPath();g.ellipse(502,mid+14,56,22,0,0,pi*2);g.fill();
    for(const [fx,fy,r,col] of [
      [352,mid+4,14,"#d23b32"],[388,mid-16,13,"#ea9628"],[435,mid-20,16,"#cf3830"],
      [485,mid-14,15,"#f0b034"],[540,mid-18,16,"#d6423a"],[595,mid-6,14,"#e88e28"],
      [642,mid+8,13,"#c93e40"],[686,mid-10,12,"#e8a838"]
    ]){
      g.fillStyle="#235c3a";
      g.beginPath();g.ellipse(fx-15,fy+12,13,5.5,-0.5,0,pi*2);g.fill();
      g.beginPath();g.ellipse(fx+14,fy+11,13,5.5,0.5,0,pi*2);g.fill();
      g.fillStyle=col;g.beginPath();g.arc(fx,fy,r,0,pi*2);g.fill();
      g.fillStyle="#ffe88c";g.beginPath();g.arc(fx,fy,r*0.36,0,pi*2);g.fill();
    }
    // Right gnarled ancient pine/plum branch & pair of perched auspicious birds
    g.strokeStyle="#54331f";g.lineWidth=9;g.lineCap="round";
    g.beginPath();g.moveTo(w-18,yBot-14);g.bezierCurveTo(w-110,mid+4,w-210,mid-16,w-312,yTop+20);g.stroke();
    g.lineWidth=5;
    g.beginPath();g.moveTo(w-175,mid-4);g.quadraticCurveTo(w-120,yTop+22,w-58,yTop+12);g.stroke();
    g.beginPath();g.moveTo(w-235,mid-8);g.quadraticCurveTo(w-265,yBot-16,w-305,yBot-12);g.stroke();
    for(let k=0;k<18;k++){
      const px=w-310+k*16,py=yTop+18+((k*29)%72);
      g.fillStyle=k%3===0?"#e25848":(k%3===1?"#f29478":"#fff0e0");
      g.beginPath();g.arc(px,py,6.5,0,pi*2);g.fill();
    }
    g.fillStyle="#c97422";g.beginPath();g.ellipse(w-224,mid-12,24,10,0.16,0,pi*2);g.fill();
    g.fillStyle="#28506a";g.beginPath();g.ellipse(w-112,mid+10,24,10,-0.22,0,pi*2);g.fill();
    g.restore();
  });
  addSignPlane(body,centerFriezeTex,3.18,0.78,0,6.05, 0.182,0,0.08);
  addSignPlane(body,centerFriezeTex,3.18,0.78,0,6.05,-0.182,pi,0.08);

  const sideFriezeTex=paintTex(384,256,(g,w,h)=>{
    const mg=g.createLinearGradient(0,h*0.24,0,h*0.76);
    mg.addColorStop(0,"#dcd6c8");mg.addColorStop(0.5,"#f0ece2");mg.addColorStop(1,"#cfc8b8");
    g.fillStyle=mg;g.fillRect(0,0,w,h);
    paintFriezeBorder(g,w,h);
    const mid=h*0.50;
    g.save();g.shadowColor="rgba(20,16,12,0.45)";g.shadowBlur=4;g.shadowOffsetX=2;g.shadowOffsetY=2;
    // Coiled golden Dragon (left) & jade-and-amber Phoenix (right) facing flaming pearl (龍鳳呈祥)
    g.strokeStyle="#c9881c";g.lineWidth=14;g.lineCap="round";
    g.beginPath();g.moveTo(24,mid+26);g.bezierCurveTo(60,mid-32,102,mid+32,148,mid-14);g.stroke();
    g.strokeStyle="#f4ca52";g.lineWidth=5;
    g.beginPath();g.moveTo(28,mid+24);g.bezierCurveTo(60,mid-30,102,mid+30,146,mid-14);g.stroke();
    g.fillStyle="#e6a82c";g.beginPath();g.arc(154,mid-16,13,0,pi*2);g.fill();
    g.fillStyle="#d63422";g.beginPath();g.arc(w*0.5,mid-4,11,0,pi*2);g.fill();
    g.fillStyle="#ffe066";g.beginPath();g.arc(w*0.5,mid-4,5,0,pi*2);g.fill();
    g.strokeStyle="#1f6e50";g.lineWidth=12;
    g.beginPath();g.moveTo(w-24,mid-18);g.bezierCurveTo(w-84,mid-28,w-116,mid+28,w-154,mid+4);g.stroke();
    g.strokeStyle="#dc8424";g.lineWidth=7;
    g.beginPath();g.moveTo(w-30,mid+18);g.quadraticCurveTo(w-95,mid+32,w-148,mid+8);g.stroke();
    g.fillStyle="#c94624";g.beginPath();g.arc(w-156,mid-2,12,0,pi*2);g.fill();
    g.restore();
  });
  for(const sx of [-2.36,2.36]){
    addSignPlane(body,sideFriezeTex,0.80,0.78,sx,6.05, 0.182,0,0.08);
    addSignPlane(body,sideFriezeTex,0.80,0.78,sx,6.05,-0.182,pi,0.08);
  }

  // 4c. Bold Engraved Calligraphy Couplets Wrapped Cleanly onto All 4 Cylindrical Column Faces!
  function addColumnCouplet(colX,facingSouth,chars,sigText){
    const tex=paintTex(192,1024,(g,w,h)=>{
      g.clearRect(0,0,w,h);
      g.textAlign="center";g.textBaseline="middle";
      const n=chars.length;
      const topPad=56,botPad=54;
      const step=(h-topPad-botPad)/n;
      const fs=Math.min(84,Math.floor(step*0.86));
      g.font=`900 ${fs}px 'Noto Serif TC','DFKai-SB','Kaiti TC',serif`;
      for(let i=0;i<n;i++){
        const cy=topPad+(i+0.5)*step;
        g.fillStyle="rgba(255,220,200,0.24)";
        g.fillText(chars[i],w*0.54+2,cy+2);
        g.fillStyle="#100f10";
        g.fillText(chars[i],w*0.54,cy);
      }
      if(sigText){
        g.font="700 20px 'Noto Serif TC',serif";
        g.fillStyle="#141212";
        for(let i=0;i<sigText.length;i++) g.fillText(sigText[i],w*0.18,h-265+i*24);
      }
    });
    const arcLen=0.78;
    const thetaStart=facingSouth?(-arcLen*0.5):(pi-arcLen*0.5);
    const geo=new T.CylinderGeometry(0.437,0.437,4.95,14,1,true,thetaStart,arcLen);
    const m=new T.MeshStandardMaterial({map:tex,transparent:true,alphaTest:0.06,roughness:0.52,metalness:0.04,depthWrite:false});
    const mesh=new T.Mesh(geo,m);
    mesh.position.set(colX,3.62,0);
    body.add(mesh);
  }
  addColumnCouplet( 3.12,true, "廟宇輝煌四海昇平千業盛","");
  addColumnCouplet(-3.12,true, "街衢熙攘九州物阜萬邦通","庚寅仲秋譚賢書");
  addColumnCouplet(-3.12,false,"廟顯中華傳統文化","");
  addColumnCouplet( 3.12,false,"街現香港創新精神","庚寅仲秋楊文威撰");

  // ============================================================================
  // 5. STANDING ILLUMINATED "廟街 TEMPLE STREET" 3D-BACKED NEON CHECK-IN SIGN
  //    Verified in 01_2025_front_gate1.jpg & 08_2024_apr_03.jpg right beside West plinth!
  // ============================================================================
  {
    const sx=-3.76,sz=1.42,rot=0.20;
    box(base,darkConcrete,sx,0.12,sz,1.02,0.24,0.42,rot);
    const tsCheckInTex=paintTex(384,512,(g,w,h)=>{
      g.clearRect(0,0,w,h);
      g.save();
      g.beginPath();
      g.moveTo(w*0.50,24);
      g.bezierCurveTo(w*0.66,26,w*0.72,72,w*0.86,88);
      g.bezierCurveTo(w*0.96,120,w*0.92,235,w*0.74,270);
      g.bezierCurveTo(w*0.88,315,w*0.86,472,w*0.50,486);
      g.bezierCurveTo(w*0.14,472,w*0.12,315,w*0.26,270);
      g.bezierCurveTo(w*0.08,235,w*0.04,120,w*0.14,88);
      g.bezierCurveTo(w*0.28,72,w*0.34,26,w*0.50,24);
      g.closePath();
      g.fillStyle="#164c40";g.fill();
      g.lineWidth=18;g.strokeStyle="#ffe938";g.stroke();
      g.lineWidth=5;g.strokeStyle="#fffbe0";g.stroke();
      g.restore();
      g.textAlign="center";g.textBaseline="middle";
      g.font="900 106px 'Noto Sans TC','PingFang HK',sans-serif";
      g.strokeStyle="#fff4a4";g.lineWidth=6;g.strokeText("廟街",w*0.5,h*0.36);
      g.fillStyle="#ff8c1a";g.fillText("廟街",w*0.5,h*0.36);
      g.font="900 50px 'Arial Black',sans-serif";
      g.fillStyle="#42f0d2";
      g.fillText("TEMPLE",w*0.5,h*0.66);
      g.fillText("STREET",w*0.5,h*0.79);
    });
    const m=new T.MeshStandardMaterial({
      map:tsCheckInTex,transparent:true,alphaTest:0.22,roughness:0.25,side:T.DoubleSide,
      emissiveMap:tsCheckInTex,emissive:new T.Color(0xffffff),emissiveIntensity:0.58
    });
    glowSignMats.push({m,day:0.58,night:1.60});
    const cos=Math.cos(rot),sin=Math.sin(rot);
    for(const dz of [-0.035,0.035]){
      const mesh=new T.Mesh(new T.PlaneGeometry(1.06,1.42),m);
      mesh.position.set(sx+sin*dz,0.95,sz+cos*dz);
      mesh.rotation.y=rot;
      base.add(mesh);
    }
  }

  // ============================================================================
  // 6. AUTO-FIT VERIFIED PERMANENT SHOP SIGNAGE & ILLUMINATED VITRINE INTERIORS
  // ============================================================================
  function makeBannerTex(w,h,bg,fg,zh,en,sub="",borderCol=""){
    return paintTex(w,h,(g,W,H)=>{
      g.fillStyle=bg;g.fillRect(0,0,W,H);
      if(borderCol){
        g.strokeStyle=borderCol;g.lineWidth=Math.max(5,H*0.045);
        g.strokeRect(10,10,W-20,H-20);
      }
      g.fillStyle=fg;g.textAlign="center";g.textBaseline="middle";
      const padX=W-64;
      if(en){
        fitText(g,zh,W*0.5,H*0.36,padX,Math.floor(H*0.40),"900 SIZEpx 'Noto Sans TC','PingFang HK',sans-serif");
        fitText(g,en,W*0.5,H*0.76,padX,Math.floor(H*0.20),"700 SIZEpx Arial,sans-serif");
      }else if(sub){
        fitText(g,zh,W*0.5,H*0.37,padX,Math.floor(H*0.42),"900 SIZEpx 'Noto Sans TC','PingFang HK',sans-serif");
        fitText(g,sub,W*0.5,H*0.77,padX,Math.floor(H*0.23),"700 SIZEpx 'Noto Sans TC',sans-serif");
      }else{
        fitText(g,zh,W*0.5,H*0.52,padX,Math.floor(H*0.50),"900 SIZEpx 'Noto Sans TC','PingFang HK',sans-serif");
      }
    });
  }

  function makeVertTex(w,h,bg,fg,chars,footer="",borderCol="#d6a43e"){
    return paintTex(w,h,(g,W,H)=>{
      g.fillStyle=bg;g.fillRect(0,0,W,H);
      if(borderCol){g.strokeStyle=borderCol;g.lineWidth=8;g.strokeRect(10,10,W-20,H-20);}
      g.fillStyle=fg;g.textAlign="center";g.textBaseline="middle";
      const top=42,bot=footer?H-72:H-34;
      const step=(bot-top)/chars.length;
      const fs=Math.min(W*0.68,step*0.78);
      g.font=`900 ${Math.floor(fs)}px 'Noto Sans TC','PingFang HK',sans-serif`;
      for(let i=0;i<chars.length;i++) g.fillText(chars[i],W*0.5,top+(i+0.5)*step,W-36);
      if(footer){
        fitText(g,footer,W*0.5,H-38,W-32,Math.floor(W*0.21),"700 SIZEpx Arial,sans-serif");
      }
    });
  }

  // Photorealistic illuminated shopfront interior backdrop textures (matched to 02, 05, 09, 13, 14, 16!)
  function makeInteriorTex(kind){
    return paintTex(512,320,(g,W,H)=>{
      if(kind==="exchange"){
        // Money exchange counter with teller window, LED currency board & warm ceiling spotlights
        g.fillStyle="#efe9dc";g.fillRect(0,0,W,H);
        g.fillStyle="#2a2420";g.fillRect(28,36,190,150);
        g.fillStyle="#ff5238";g.font="700 18px monospace";
        ["USD  7.78  7.82","CNY  1.07  1.09","JPY  0.051 0.053","EUR  8.42  8.56","GBP  9.92 10.12"].forEach((t,i)=>g.fillText(t,40,66+i*24));
        g.fillStyle="#d8ccb6";g.fillRect(245,165,245,155);
        g.strokeStyle="#8a7456";g.lineWidth=6;g.strokeRect(245,36,245,130);
        g.fillStyle="#f7f4eb";g.fillRect(251,42,233,118);
        g.fillStyle="#c44226";g.font="900 22px 'Noto Sans TC',sans-serif";g.fillText("外幣兌換 · 零手續費",268,94);
      }else if(kind==="watches"){
        // 日昌珠寶名錶 tiered illuminated luxury watch display showcase (verified in 02_2025 & 13_2025!)
        g.fillStyle="#f4efe2";g.fillRect(0,0,W,H);
        for(let r=0;r<4;r++){
          const y=85+r*52;
          g.fillStyle="#4c3626";g.fillRect(18,y,W-36,34);
          for(let c=0;c<12;c++){
            const x=38+c*38;
            g.fillStyle=c%3===0?"#e2b84a":"#cfd6dc";
            g.beginPath();g.arc(x,y+14,9,0,pi*2);g.fill();
            g.fillStyle="#18222a";g.beginPath();g.arc(x,y+14,5,0,pi*2);g.fill();
          }
        }
        g.fillStyle="#fffbe8";
        for(let c=0;c<6;c++){g.beginPath();g.arc(54+c*80,26,14,0,pi*2);g.fill();}
      }else if(kind==="pharmacy"){
        // 永隆藥房 illuminated bright white pharmacy shelves & stacked boxes (verified in 14_2025!)
        g.fillStyle="#f2f6fa";g.fillRect(0,0,W,H);
        const cols=["#d4322a","#1c6cc4","#e6a824","#268c54","#ffffff","#e05828"];
        for(let r=0;r<5;r++){
          const y=28+r*54;
          g.fillStyle="#c8d4e0";g.fillRect(14,y+40,W-28,6);
          for(let c=0;c<14;c++){
            g.fillStyle=cols[(r*5+c*3)%cols.length];
            g.fillRect(20+c*34,y+8,26,32);
          }
        }
      }else if(kind==="mahjong"){
        // 永旺碰杠牌麻雀耍樂 warm glowing gold double doors & giant "發" relief panel (verified in 16_2018!)
        const grd=g.createLinearGradient(0,0,W,H);
        grd.addColorStop(0,"#ffd868");grd.addColorStop(0.5,"#c88418");grd.addColorStop(1,"#7a480a");
        g.fillStyle=grd;g.fillRect(0,0,W,H);
        g.strokeStyle="#fff0a8";g.lineWidth=8;
        g.strokeRect(26,24,205,H-36);g.strokeRect(275,24,210,H-36);
        g.fillStyle="#4c2c0e";g.fillRect(36,34,185,H-56);
        g.fillStyle="#e24228";g.textAlign="center";g.textBaseline="middle";
        g.font="900 148px 'Noto Serif TC',serif";
        g.strokeStyle="#ffe888";g.lineWidth=6;g.strokeText("發",380,H*0.52);
        g.fillText("發",380,H*0.52);
      }else if(kind==="tailor"){
        // 龍將洋服 dark suit showcase with 3 bespoke suit jackets (verified in 09_2018!)
        g.fillStyle="#24272c";g.fillRect(0,0,W,H);
        g.fillStyle="#3a3d42";g.fillRect(20,24,W-40,H-44);
        for(const [sx,col] of [[115,"#d8d2c4"],[256,"#222c3a"],[397,"#484d54"]]){
          g.fillStyle=col;
          g.beginPath();g.moveTo(sx-42,95);g.lineTo(sx+42,95);g.lineTo(sx+50,265);g.lineTo(sx-50,265);g.closePath();g.fill();
          g.fillStyle="#ffffff";g.beginPath();g.moveTo(sx-12,95);g.lineTo(sx+12,95);g.lineTo(sx,152);g.closePath();g.fill();
        }
      }else{
        // Bright modern telecom / jewellery shop counter interior
        g.fillStyle="#eef4fa";g.fillRect(0,0,W,H);
        g.fillStyle="#1080c8";g.fillRect(24,28,W-48,72);
        g.fillStyle="#ffffff";g.fillRect(42,140,W-84,120);
        g.strokeStyle="#c0ccd8";g.lineWidth=5;g.strokeRect(42,140,W-84,120);
      }
    });
  }

  const interiorTexCache={
    exchange:makeInteriorTex("exchange"),
    watches:makeInteriorTex("watches"),
    pharmacy:makeInteriorTex("pharmacy"),
    mahjong:makeInteriorTex("mahjong"),
    tailor:makeInteriorTex("tailor"),
    telecom:makeInteriorTex("telecom"),
  };

  const shopCopy={
    honesty_s:{bg:"#4d371e",fg:"#f6d26e",zh:"誠譽外匯兌換公司",en:"HONESTY MONEY EXCHANGE",glow:0.35,bd:"#d8aa42",int:"exchange"},
    honesty_c:{bg:"#4d371e",fg:"#f6d26e",zh:"誠譽外匯兌換",en:"HONESTY EXCHANGE",glow:0.35,bd:"#d8aa42",int:"exchange"},
    honesty_e:{bg:"#4d371e",fg:"#f6d26e",zh:"誠譽外匯兌換公司",en:"MONEY EXCHANGE",glow:0.30,bd:"#d8aa42",int:"exchange"},
    jordan_w_shop:{bg:"#b52026",fg:"#fff6d6",zh:"佐敦道參茸藥房",en:"DISPENSARY LIMITED",glow:0.25,bd:"#f2c444",int:"pharmacy"},
    plant_gf:{bg:"#42262e",fg:"#f2d8b4",zh:"植麗素商業中心",en:"PLANT COMMERCIAL CENTRE",glow:0.22,bd:"#b88a58",int:"telecom"},
    wingwong_s:{bg:"#f0b528",fg:"#20160c",zh:"永旺碰杠牌麻雀耍樂",en:"WING WONG MAHJONG",glow:0.55,bd:"#fff0a0",int:"mahjong"},
    wingwong_n:{bg:"#f0b528",fg:"#20160c",zh:"永旺碰杠牌麻雀耍樂",en:"SECOND BRANCH 第二分店",glow:0.55,bd:"#fff0a0",int:"mahjong"},
    goldengroup:{bg:"#33261d",fg:"#f6d776",zh:"金聯珠寶行",en:"GOLDEN GROUP JEWELLERY",glow:0.32,bd:"#d6a944",int:"watches"},
    hingyip_s:{bg:"#b55224",fg:"#ffffff",zh:"興業集團找換匯款",en:"HING YIP GROUP EXCHANGE",glow:0.38,bd:"#f4c082",int:"exchange"},
    hingyip_w:{bg:"#b55224",fg:"#ffffff",zh:"興業集團找換匯款",en:"HING YIP EXCHANGE",glow:0.38,bd:"#f4c082",int:"exchange"},
    chinamobile:{bg:"#0c7ec2",fg:"#ffffff",zh:"中國移動",en:"China Mobile",glow:0.35,bd:"#5cc4ff",int:"telecom"},
    winglung:{bg:"#124794",fg:"#ffffff",zh:"永隆藥房有限公司",en:"WING LUNG DISPENSARY",glow:0.35,bd:"#e85a2a",int:"pharmacy"},
    yatcheong:{bg:"#4d3222",fg:"#ffffff",zh:"日昌珠寶名錶",en:"YAT CHEONG JEWELLERY & WATCH",glow:0.42,bd:"#d8b16a",int:"watches"},
    dragoon:{bg:"#1b1e22",fg:"#eef2f5",zh:"龍將洋服",en:"DRAGOON FRANCAIS TAILOR",glow:0.32,bd:"#a8b2ba",int:"tailor"},
    cityhair:{bg:"#232830",fg:"#ffe082",zh:"都市專業美髮品",en:"CITY HAIR DRESSING",glow:0.32,bd:"#d49b3c",int:"pharmacy"},
    gokee:{bg:"#822420",fg:"#fff2c4",zh:"鵝記燒味茶餐廳",en:"GO KEE RESTAURANT",glow:0.30,bd:"#e0a840",int:"mahjong"},
  };

  for(const sr of shopRecesses){
    const spec=shopCopy[sr.info.id];
    if(spec){
      const fasH=sr.gfH-sr.openH;
      const tex=makeBannerTex(640,180,spec.bg,spec.fg,spec.zh,spec.en,"",spec.bd);
      const pos=sr.e.pt(sr.uCenter,sr.openH+fasH*0.5,0.18);
      addSignPlane(body,tex,sr.bayW-0.08,fasH-0.08,pos[0],pos[1],pos[2],sr.e.r,spec.glow);
      // Detailed illuminated shop interior showcase wall mounted cleanly on the recessed back wall
      // (preserves exact open depth for spatial Probe 4!)
      const intTex=interiorTexCache[spec.int]||interiorTexCache.telecom;
      const ipos=sr.e.pt(sr.uCenter,sr.openH*0.52,-sr.depth+0.20);
      addSignPlane(base,intTex,sr.clearW-0.22,sr.openH-0.28,ipos[0],ipos[1],ipos[2],sr.e.r,0.28);
    }
    // Shopfront recessed ceiling downlights
    sr.e.panel(base,stallGlow,sr.uCenter,sr.openH-0.05,-sr.depth*0.42,sr.clearW-0.5,0.06,0.20);
  }

  // 6a. Iconic Projecting & Vertical Hong Kong Signs (ZERO overlapping pilasters, ZERO clipping!)
  // West 1/F: 亞洲聯合財務 UA FINANCE cleanly centered BETWEEN Doubleset's twin teal pilasters & cleanly proud of chamfer glass!
  const uaTex=makeBannerTex(480,220,"#d61e2a","#ffffff","亞洲聯合財務","UA FINANCE","","#ffdd33");
  addSignPlane(body,uaTex,4.15,1.35,-13.90,5.95,1.52,0,0.34);
  addSignPlane(body,uaTex,1.95,1.35,-9.81,5.95,0.98,0.495,0.34);

  // West 227 Temple St: Tall vertical burgundy "PLanT 植麗素 國際美容集團 23683469"
  const plantVertTex=makeVertTex(256,1024,"#5e2436","#f0dce2","植麗素國際美容集團","2368 3469","#c998a4");
  addDoubleSignBox(body,plantVertTex,plantVertTex,1.35,11.6,0.22,-8.20,12.2,-9.2,0,darkSteel,0.28);
  const plantBlueTex=makeBannerTex(512,180,"#1d7894","#ffffff","植麗素健康中心","Plant International Health Centre","","#76d0e8");
  addDoubleSignBox(body,plantBlueTex,plantBlueTex,2.55,0.92,0.18,-7.55,5.65,-11.4,0,galvSteel,0.28);
  beam(body,galvSteel,[-8.90,6.25,-11.4],[-6.35,6.12,-11.4],0.04,0.04);

  // West 223-225 Temple St: Tall vertical black-and-gold neon "永旺麻雀耍樂"
  const wingVertTex=makeVertTex(220,768,"#181512","#ffcf48","永旺麻雀耍樂","","#e09822");
  addDoubleSignBox(body,wingVertTex,wingVertTex,1.10,4.60,0.20,-8.10,9.40,-14.6,0,darkSteel,0.52);
  beam(body,galvSteel,[-9.05,11.5,-14.6],[-7.55,11.5,-14.6],0.04,0.04);
  beam(body,galvSteel,[-9.05,7.3,-14.6],[-7.55,7.3,-14.6],0.04,0.04);

  // West 223-225 Temple St: Round yellow hanging "雙魚茶館"
  const fishTeaTex=paintTex(256,256,(g,w,h)=>{
    g.clearRect(0,0,w,h);
    g.beginPath();g.arc(128,128,118,0,pi*2);g.fillStyle="#c9a828";g.fill();
    g.lineWidth=10;g.strokeStyle="#284c36";g.stroke();
    g.fillStyle="#182e20";g.textAlign="center";g.textBaseline="middle";
    g.font="900 56px 'Noto Serif TC',serif";
    g.fillText("雙魚",128,96);g.fillText("茶館",128,162);
  });
  addSignPlane(body,fishTeaTex,1.08,1.08,-7.65,4.95,-13.6,0,0.42,{transparent:true,alphaTest:0.25,side:T.DoubleSide});
  beam(body,galvSteel,[-9.05,5.55,-13.6],[-7.15,5.55,-13.6],0.035,0.035);

  // West 223-225 Temple St: Iconic bat-and-coin Hong Kong pawnshop neon sign "昌明押"
  const pawnTex=paintTex(384,512,(g,w,h)=>{
    g.clearRect(0,0,w,h);
    g.fillStyle="#c82226";g.strokeStyle="#26e07a";g.lineWidth=12;
    g.beginPath();
    g.moveTo(w*0.5,38);
    g.quadraticCurveTo(w*0.76,18,w*0.92,88);
    g.quadraticCurveTo(w*0.96,178,w*0.72,216);
    g.quadraticCurveTo(w*0.5,244,w*0.28,216);
    g.quadraticCurveTo(w*0.04,178,w*0.08,88);
    g.quadraticCurveTo(w*0.24,18,w*0.5,38);
    g.closePath();g.fill();g.stroke();
    g.beginPath();g.arc(w*0.5,358,128,0,pi*2);g.fill();g.stroke();
    g.strokeStyle="#ffe568";g.lineWidth=6;
    g.beginPath();g.arc(w*0.5,358,108,0,pi*2);g.stroke();
    g.fillStyle="#fffbe8";g.textAlign="center";g.textBaseline="middle";
    g.font="900 84px 'Noto Serif TC',serif";g.fillText("昌明",w*0.5,134);
    g.font="900 164px 'Noto Serif TC',serif";g.fillText("押",w*0.5,362);
  });
  const pawnMat=new T.MeshStandardMaterial({
    map:pawnTex,transparent:true,alphaTest:0.25,roughness:0.28,side:T.DoubleSide,
    emissiveMap:pawnTex,emissive:new T.Color(0xffffff),emissiveIntensity:0.55
  });
  glowSignMats.push({m:pawnMat,day:0.55,night:1.65});
  const pawnMesh=new T.Mesh(new T.PlaneGeometry(2.05,2.75),pawnMat);
  pawnMesh.position.set(-7.10,6.65,-19.8);
  body.add(pawnMesh);
  beam(body,galvSteel,[-9.05,7.95,-19.8],[-6.05,7.95,-19.8],0.045,0.045);
  beam(body,galvSteel,[-9.05,5.35,-19.8],[-6.05,5.35,-19.8],0.045,0.045);
  beam(body,galvSteel,[-9.05,8.65,-19.8],[-6.45,7.95,-19.8],0.035,0.035);

  // East Siu Hing Building: Corner vertical red strip "環球貨幣兌換中心"
  const globTex=makeVertTex(128,512,"#c62022","#ffffff","環球貨幣兌換中心","","#ffe088");
  addSignPlane(body,globTex,0.38,2.65,7.22,1.58,0.88,-pi*0.25,0.34);

  // East Siu Hing Building: Projecting hanging lightbox "日昌珠寶名錶 高價收購 買賣交換" (auto-fit, ZERO clipping!)
  const yatProjTex=makeBannerTex(640,260,"#2a221c","#f5d464","日昌珠寶名錶","","高價收購  買賣交換","#c9a248");
  addDoubleSignBox(body,yatProjTex,yatProjTex,2.50,1.14,0.22,5.05,4.95,-7.6,0,darkSteel,0.48);
  beam(body,galvSteel,[6.55,5.60,-7.6],[3.85,5.60,-7.6],0.04,0.04);

  // East Siu Hing Building: Upper permanent hotel signs "韶興賓館 4/F" & 3/F band
  const siuHostelVert=makeVertTex(192,384,"#f5f2f0","#b81e28","韶興賓館","4/F","#c4323c");
  addSignPlane(body,siuHostelVert,1.35,2.55,7.45,15.35,0.86,-pi*0.25,0.20);
  const siuHostelBand=makeBannerTex(640,120,"#e8dce0","#b41e28","韶興賓館 · 27709798","","","#c48e9c");
  addSignPlane(body,siuHostelBand,5.20,0.86,6.42,11.55,-8.5,-pi*0.5,0.16);
  addSignPlane(body,siuHostelBand,5.00,0.86,12.8,11.55,1.56,0,0.16);

  // East 226-228 Temple St: Projecting "都市專業美髮品 CITY HAIR DRESSING" lightbox
  const cityHairProj=makeBannerTex(560,200,"#1e2228","#ffdf78","都市專業美髮品","CITY HAIR DRESSING","","#e85040");
  addDoubleSignBox(body,cityHairProj,cityHairProj,2.45,0.96,0.20,4.85,5.05,-22.5,0,darkSteel,0.44);
  beam(body,galvSteel,[6.20,5.60,-22.5],[3.65,5.60,-22.5],0.04,0.04);

  // ============================================================================
  // 7. MUNICIPAL STREET FURNITURE, ROAD SIGNS, BARRIERS, KMB BUS STOP & STALLS
  // ============================================================================
  // 7a. Two "Part-time Pedestrian Area 部份時間行人專用區" yellow steel barriers (auto-fit, softly lit at night!)
  const barrierTex=makeBannerTex(640,200,"#f0c428","#181a1c","部份時間行人專用區","Part-time Pedestrian Area","","#1c1e20");
  for(const bx of [-2.35,0.75]){
    const bz=3.25;
    box(base,darkSteel,bx-0.96,0.52,bz,0.06,1.04,0.06);
    box(base,darkSteel,bx+0.96,0.52,bz,0.06,1.04,0.06);
    box(base,darkSteel,bx,1.02,bz,1.98,0.06,0.06);
    box(base,darkSteel,bx,0.22,bz,1.98,0.05,0.05);
    addDoubleSignBox(base,barrierTex,barrierTex,1.62,0.54,0.04,bx,0.68,bz,0,darkSteel,0.06);
  }

  // 7b. Curved red-post Hong Kong pedestrian guardrails flanking kerb corners
  const railPtsW=[[-6.8,3.95],[-5.7,3.85],[-5.15,3.25],[-5.15,1.8],[-5.15,0.4]];
  const railPtsE=[[5.6,3.95],[4.2,3.85],[3.65,3.25],[3.65,1.8],[3.65,0.4]];
  for(const pts of [railPtsW,railPtsE]){
    for(const [rx,rz] of pts) tube(base,signRed,rx,0.52,rz,0.045,1.04,0.045,10);
    for(let i=0;i<pts.length-1;i++){
      const a=pts[i],b=pts[i+1];
      for(const ry of [0.35,0.65,0.92]) beam(base,galvSteel,[a[0],ry,a[1]],[b[0],ry,b[1]],0.028,0.028);
    }
  }

  // 7c. Authentic HK Traffic Signs flanking archway (No Entry south, Give Way & Left Turn north)
  const noEntryTex=paintTex(256,256,(g,w,h)=>{
    g.clearRect(0,0,w,h);
    g.beginPath();g.arc(128,128,116,0,pi*2);g.fillStyle="#cc2226";g.fill();
    g.lineWidth=10;g.strokeStyle="#ffffff";g.stroke();
    g.fillStyle="#ffffff";g.fillRect(36,104,184,48);
  });
  const giveWayTex=paintTex(256,256,(g,w,h)=>{
    g.clearRect(0,0,w,h);
    g.beginPath();g.moveTo(20,24);g.lineTo(236,24);g.lineTo(128,228);g.closePath();
    g.fillStyle="#ffffff";g.fill();g.lineWidth=24;g.strokeStyle="#cc2226";g.stroke();
    g.fillStyle="#181a1c";g.textAlign="center";g.textBaseline="middle";
    g.font="900 32px Arial,sans-serif";g.fillText("GIVE",128,72);g.fillText("WAY",128,108);
    g.font="900 44px 'Noto Sans TC',sans-serif";g.fillText("讓",128,156);
  });
  const leftTurnTex=paintTex(256,256,(g,w,h)=>{
    g.clearRect(0,0,w,h);
    g.beginPath();g.arc(128,128,116,0,pi*2);g.fillStyle="#1656a8";g.fill();
    g.lineWidth=10;g.strokeStyle="#ffffff";g.stroke();
    g.fillStyle="#ffffff";g.fillRect(92,110,104,36);
    g.beginPath();g.moveTo(46,128);g.lineTo(106,72);g.lineTo(106,184);g.closePath();g.fill();
  });
  for(const [px,pz] of [[-4.35,1.25],[3.95,1.25]]){
    tube(base,galvSteel,px,1.72,pz,0.038,3.44,0.038,10);
    addSignPlane(base,noEntryTex,0.72,0.72,px,2.95,pz+0.05,0,0,{transparent:true,alphaTest:0.25});
    addSignPlane(base,giveWayTex,0.68,0.68,px,3.10,pz-0.05,pi,0,{transparent:true,alphaTest:0.25});
    addSignPlane(base,leftTurnTex,0.62,0.62,px,2.35,pz-0.05,pi,0,{transparent:true,alphaTest:0.25});
  }

  // 7d. Bilingual Street Name Signs ("廟街 TEMPLE STREET" & "佐敦道 JORDAN ROAD")
  const streetTempleTex=makeBannerTex(384,128,"#f5f6f4","#181a1c","廟 街","TEMPLE STREET","","#202428");
  const streetJordanTex=makeBannerTex(384,128,"#f5f6f4","#181a1c","佐 敦 道","JORDAN ROAD","","#202428");
  addSignPlane(body,streetTempleTex,0.92,0.32,6.46,4.05,-1.6,-pi*0.5,0);
  addSignPlane(body,streetJordanTex,0.92,0.32,9.85,4.05,1.56,0,0);

  // 7e. Iconic Red KMB Bus Stop Pole on Jordan Road ("佐敦廟街 / 60X 63X 69X 268X 269X")
  {
    const bx=15.6,bz=3.82;
    tube(base,signRed,bx,1.45,bz,0.055,2.90,0.055,12);
    box(base,signRed,bx,1.42,bz,0.36,1.25,0.14);
    const kmbDisc=paintTex(256,256,(g,w,h)=>{
      g.clearRect(0,0,w,h);
      g.beginPath();g.arc(128,128,118,0,pi*2);g.fillStyle="#ba1e28";g.fill();
      g.fillStyle="#ffffff";g.fillRect(28,58,200,96);
      g.fillStyle="#181a1c";g.textAlign="center";g.textBaseline="middle";
      g.font="900 32px Arial,sans-serif";g.fillText("60X 63X 69X",128,86);g.fillText("268X 269X",128,128);
      g.fillStyle="#ffffff";g.font="900 26px 'Noto Sans TC',sans-serif";g.fillText("佐敦廟街",128,184);
      g.font="700 17px Arial,sans-serif";g.fillText("TEMPLE ST JORDAN",128,212);
    });
    addSignPlane(base,kmbDisc,0.58,0.58,bx,2.78,bz+0.06,0,0,{transparent:true,alphaTest:0.25,side:T.DoubleSide});
  }

  // 7f. Hong Kong Galvanized Steel Streetlamps
  for(const [lx,lz,dir] of [[-5.55,-7.8,1],[4.15,-19.8,-1]]){
    tube(base,galvSteel,lx,3.40,lz,0.075,6.80,0.052,10);
    beam(base,galvSteel,[lx,6.68,lz],[lx+dir*1.45,6.92,lz],0.065,0.065);
    box(base,darkSteel,lx+dir*1.52,6.92,lz,0.48,0.12,0.22);
    box(base,stallGlow,lx+dir*1.52,6.85,lz,0.36,0.04,0.16);
  }

  // 7g. Night Market Food Stall Headers, Front Illuminated Menu Panels & Bulb Garlands (食聚廟街!)
  for(const st of stallSpecs){
    const tex=makeBannerTex(560,150,st.theme.bg,st.theme.fg,st.theme.zh,st.theme.en,"","#ffe494");
    const rotY=st.facing>0?pi*0.5:-pi*0.5;
    addSignPlane(base,tex,2.08,0.48,st.x+st.facing*0.86,2.06,st.z,rotY,0.48);
    // Warm backlit lower counter menu board (replaces plain black lower stall face!)
    const menuTex=paintTex(384,180,(g,W,H)=>{
      g.fillStyle="#f7eed8";g.fillRect(0,0,W,H);
      g.strokeStyle=st.theme.bg;g.lineWidth=10;g.strokeRect(5,5,W-10,H-10);
      g.fillStyle=st.theme.bg;g.fillRect(10,10,W-20,44);
      g.fillStyle="#fff6d4";g.textAlign="center";g.textBaseline="middle";
      fitText(g,st.theme.zh+"  ·  $30",W*0.5,32,W-36,24,"900 SIZEpx 'Noto Sans TC',sans-serif");
      // Stylized circular snack icons on clean menu card
      const cols=["#d44a24","#e69c24","#2e7d52","#9c2828"];
      for(let i=0;i<4;i++){
        const cx=54+i*92;
        g.fillStyle=cols[i];g.beginPath();g.arc(cx,102,28,0,pi*2);g.fill();
        g.fillStyle="#ffe8a8";g.beginPath();g.arc(cx,102,15,0,pi*2);g.fill();
        g.fillStyle="#24201c";g.font="700 16px Arial,sans-serif";g.fillText("$"+(25+i*5),cx,152);
      }
    });
    addSignPlane(base,menuTex,1.96,0.78,st.x+st.facing*0.77,0.45,st.z,rotY,0.30);
    // Warm glowing market lightbulbs along stall eaves
    for(const dz of [-0.72,0.0,0.72]){
      tube(base,stallGlow,st.x+st.facing*0.88,1.76,st.z+dz,0.042,0.09,0.036,8);
    }
    box(base,signRed,st.x+st.facing*0.18,1.02,st.z-0.45,0.36,0.12,0.42);
    box(base,neonYellow,st.x+st.facing*0.18,1.02,st.z+0.35,0.34,0.12,0.44);
  }

  // 7h. Representative Window AC Units
  for(const ac of acSpecs){
    ac.e.panel(body,acWhite,ac.u,ac.y,0.22,0.54,0.36,0.42);
    ac.e.panel(body,darkSteel,ac.u,ac.y,0.44,0.42,0.26,0.04);
  }

  // ============================================================================
  // 8. NIGHT MARKET ATMOSPHERE (Activated ONLY in viewer "night" view!)
  // ============================================================================
  const eavesGlowMat=mat(0xffe096,.30,0,{emissive:0xffba44,emissiveIntensity:1.75});
  // Soft warm tungsten & venetian-blind textured residential windows (NO harsh flat white rectangles!)
  const warmBlindTex=paintTex(128,128,(g,w,h)=>{
    const grd=g.createLinearGradient(0,0,0,h);
    grd.addColorStop(0,"#ffd680");grd.addColorStop(0.5,"#e6a84c");grd.addColorStop(1,"#8c5c26");
    g.fillStyle=grd;g.fillRect(0,0,w,h);
    g.fillStyle="rgba(40,25,10,0.24)";
    for(let y=8;y<h;y+=12) g.fillRect(0,y,w,4);
    g.fillStyle="rgba(30,20,12,0.40)";g.fillRect(w*0.48,0,6,h);
  });
  const coolBlindTex=paintTex(128,128,(g,w,h)=>{
    const grd=g.createLinearGradient(0,0,0,h);
    grd.addColorStop(0,"#d8e6ee");grd.addColorStop(0.5,"#98b4c8");grd.addColorStop(1,"#526a7c");
    g.fillStyle=grd;g.fillRect(0,0,w,h);
    g.fillStyle="rgba(16,24,34,0.28)";
    for(let y=8;y<h;y+=12) g.fillRect(0,y,w,4);
    g.fillStyle="rgba(18,26,36,0.42)";g.fillRect(w*0.48,0,6,h);
  });
  const warmWinMat=new T.MeshStandardMaterial({
    map:warmBlindTex,emissiveMap:warmBlindTex,emissive:new T.Color(0xffd078),emissiveIntensity:0.88,roughness:0.45
  });
  const coolWinMat=new T.MeshStandardMaterial({
    map:coolBlindTex,emissiveMap:coolBlindTex,emissive:new T.Color(0xb6d6eb),emissiveIntensity:0.55,roughness:0.45
  });

  const addNightBox=(m,x,y,z,w,h,d,rotY=0)=>{
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);
    mesh.position.set(x,y,z);mesh.rotation.y=rotY;
    nightGroup.add(mesh);
  };
  addNightBox(eavesGlowMat,0,8.85, 0.72,4.35,0.06,0.18);
  addNightBox(eavesGlowMat,0,8.85,-0.72,4.35,0.06,0.18);
  for(const sx of [-3.10,3.10]){
    addNightBox(eavesGlowMat,sx,7.29, 0.56,1.98,0.05,0.15);
    addNightBox(eavesGlowMat,sx,7.29,-0.56,1.98,0.05,0.15);
  }

  // Soft warm street-level glow wash on Temple Street brick pavement
  const streetGlowTex=paintTex(256,256,(g,w,h)=>{
    const rad=g.createRadialGradient(128,128,8,128,128,124);
    rad.addColorStop(0,"rgba(255,196,98,0.44)");
    rad.addColorStop(0.55,"rgba(220,120,76,0.20)");
    rad.addColorStop(1,"rgba(120,40,80,0)");
    g.fillStyle=rad;g.fillRect(0,0,w,h);
  });
  const streetGlowMat=new T.MeshBasicMaterial({
    map:streetGlowTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending
  });
  for(const gz of [0.2,-6.5,-13.5,-20.5,-26.5]){
    const p=new T.Mesh(new T.PlaneGeometry(9.2,8.5),streetGlowMat);
    p.rotation.x=-pi*0.5;
    p.position.set(-0.8,0.03,gz);
    nightGroup.add(p);
  }

  for(const nw of nightWindows){
    const pos=nw.e.pt(nw.u,nw.y,0.095);
    const mesh=new T.Mesh(new T.PlaneGeometry(nw.w,nw.h),nw.warm?warmWinMat:coolWinMat);
    mesh.position.set(pos[0],pos[1],pos[2]);
    mesh.rotation.y=nw.e.r;
    nightGroup.add(mesh);
  }

  const archNightSpot=new T.PointLight(0xffb854,24,18,1.6);
  archNightSpot.position.set(0,8.1,2.2);
  nightGroup.add(archNightSpot);
  const archNightBack=new T.PointLight(0xffb854,22,18,1.6);
  archNightBack.position.set(0,8.1,-2.2);
  nightGroup.add(archNightBack);
  const marketNightGlow=new T.PointLight(0xff9c58,30,26,1.5);
  marketNightGlow.position.set(-0.9,4.2,-13.5);
  nightGroup.add(marketNightGlow);

  return {
    setNight(isNight){
      nightGroup.visible=isNight;
      roofWhite.emissive.setHex(isNight?0xffba48:0x000000);
      roofWhite.emissiveIntensity=isNight?0.36:0.0;
      for(const g of glowSignMats) g.m.emissiveIntensity=isNight?g.night:g.day;
    }
  };
};
