// Close-detail & 7-piece Blender sculpted assembly for full 800 m Central–Mid-Levels Escalator (mapExterior & viewer ONLY)
// Instantiates ALL 7 Blender 5.2.6 LTS sculpted geometries identically in mapExterior (flat y=0) and viewer (135 m hillside):
//   1. mleCanopyArch (281 barrel-vault arch ribs across Central, SoHo & Mid-Levels)
//   2. mleViaductPier (19 slender vertical-ribbed tiled piers in Central & Mid-Levels; 7 road piers are chamfered square concrete T-piers)
//   3. mleEscalatorNewel (72 sculpted curved 180-deg stainless balustrade newels from 5T to 23E)
//   4. mleStairHood (25 curved barrel-vault staircase exit hood bays incl. 2021 QRC steel stair & Robinson Rd stair)
//   5. mleStreetSignPost (14 official HK double-arrow street sign posts from QRC to Conduit Rd)
//   6. mleLampPost (22 HK Highways Dept cobra-head street lamps along the full 800 m corridor)
//   7. mleConduitPortal (sculpted Conduit Road Terminus 23E curved portal canopy & twin rounded entry piers)
window.mleMakeCloseMats=(T,hk,mat,repeatTex)=>{
  const weatheredGirderTex=repeatTex(hk.canvas(256,256,(c,w,h)=>{
    const rng=hk.rng(40911);
    c.fillStyle="#cbc7bf";c.fillRect(0,0,w,h);
    for(let i=0;i<160;i++){
      c.fillStyle=rng()<0.5?"rgba(82,78,70,0.08)":"rgba(235,232,224,0.08)";
      c.fillRect(rng()*w,rng()*h,8+rng()*28,12+rng()*36);
    }
    for(let k=0;k<36;k++){
      const x=rng()*w, len=h*(0.32+rng()*0.58), gw=2+rng()*6;
      const sg=c.createLinearGradient(0,0,0,len);
      sg.addColorStop(0,"rgba(58,56,50,0.24)");sg.addColorStop(1,"rgba(58,56,50,0)");
      c.fillStyle=sg;c.fillRect(x,0,gw,len);
    }
    c.fillStyle="rgba(64,62,56,0.26)";
    for(let x=0;x<w;x+=64) c.fillRect(x,0,2,h);
  }),1,1);

  const brushedSteelTex=repeatTex(hk.canvas(128,256,(c,w,h)=>{
    const rng=hk.rng(91024);
    const g=c.createLinearGradient(0,0,w,0);
    g.addColorStop(0,"#aeb6be");g.addColorStop(0.28,"#eef3f8");g.addColorStop(0.54,"#bcc5ce");
    g.addColorStop(0.78,"#f2f6fa");g.addColorStop(1,"#aeb6be");
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=2){
      c.fillStyle=rng()<0.5?"rgba(255,255,255,0.16)":"rgba(50,58,66,0.14)";
      c.fillRect(x,0,1.5,h);
    }
  }),1,1);

  const railPicketTex=repeatTex(hk.canvas(256,128,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.fillStyle="#243c30";
    c.fillRect(0,0,w,10);c.fillRect(0,h-10,w,10);
    for(let x=6;x<w;x+=16){
      c.fillStyle="#233b2f";c.fillRect(x,8,5,h-16);
      c.fillStyle="#3a5948";c.fillRect(x+1,8,1.5,h-16);
    }
  }),1,1);

  const soffitPanelTex=repeatTex(hk.canvas(256,256,(c,w,h)=>{
    c.fillStyle="#9e9c96";c.fillRect(0,0,w,h);
    const rng=hk.rng(707);
    for(let i=0;i<180;i++){
      c.fillStyle=rng()<0.5?"rgba(70,68,62,0.08)":"rgba(210,208,200,0.07)";
      c.fillRect(rng()*w,rng()*h,16+rng()*42,10+rng()*30);
    }
    c.fillStyle="#52524e";c.fillRect(w*0.5-2,0,4,h);
    for(let y=0;y<h;y+=64){c.fillStyle="#565650";c.fillRect(0,y,w,3);c.fillStyle="#b8b6b0";c.fillRect(0,y+3,w,2);}
  }),1,4);

  const asphaltTex=repeatTex(hk.canvas(256,256,(c,w,h)=>{
    const rng=hk.rng(1118);
    c.fillStyle="#494d52";c.fillRect(0,0,w,h);
    for(let i=0;i<1400;i++){
      const v=56+Math.floor(rng()*40);
      c.fillStyle=`rgba(${v},${v+2},${v+4},0.35)`;
      c.fillRect(rng()*w,rng()*h,2+rng()*3,2+rng()*3);
    }
    c.fillStyle="rgba(30,32,36,0.22)";c.fillRect(w*0.20,0,w*0.18,h);c.fillRect(w*0.62,0,w*0.18,h);
  }),1,1);

  function makeShopMat(kind){
    const tex=hk.canvas(256,256,(c,w,h)=>{
      const bg=c.createLinearGradient(0,0,0,h);
      if(kind===0){
        bg.addColorStop(0,"#241b14");bg.addColorStop(0.35,"#6d5236");bg.addColorStop(0.72,"#b8986c");bg.addColorStop(1,"#4c3e32");
        c.fillStyle=bg;c.fillRect(0,0,w,h);
        for(const lx of [0.24,0.52,0.80]){c.fillStyle="#fff2cc";c.beginPath();c.arc(w*lx,h*0.20,10,0,Math.PI*2);c.fill();}
        c.fillStyle="#ede6d6";c.fillRect(22,h*0.30,w-44,34);
        c.fillStyle="#3a281c";for(let i=0;i<5;i++) c.fillRect(30+i*42,h*0.35,28,4);
        c.fillStyle="#7c4c2c";c.fillRect(16,h*0.64,w-32,20);c.fillStyle="#5a341c";c.fillRect(24,h*0.72,w-48,h*0.24);
      }else if(kind===1){
        bg.addColorStop(0,"#1e140e");bg.addColorStop(0.45,"#52321e");bg.addColorStop(1,"#2e1c10");
        c.fillStyle=bg;c.fillRect(0,0,w,h);
        c.fillStyle="#7a4e2c";for(let r=0;r<4;r++) for(let k=0;k<6;k++) c.fillRect(18+k*37,h*0.26+r*22,31,17);
        c.fillStyle="#e2be68";for(let r=0;r<4;r++) for(let k=0;k<6;k++) c.fillRect(30+k*37,h*0.29+r*22,7,3);
        c.fillStyle="#fff0c0";for(const lx of [0.30,0.70]){c.beginPath();c.arc(w*lx,h*0.16,12,0,Math.PI*2);c.fill();}
        c.fillStyle="#8a603a";c.fillRect(12,h*0.68,w-24,h*0.28);
      }else if(kind===2){
        bg.addColorStop(0,"#161210");bg.addColorStop(0.40,"#44261c");bg.addColorStop(0.75,"#7e4a2c");bg.addColorStop(1,"#241a16");
        c.fillStyle=bg;c.fillRect(0,0,w,h);
        for(const lx of [0.22,0.42,0.62,0.82]){
          const rd=c.createRadialGradient(w*lx,h*0.24,2,w*lx,h*0.24,36);
          rd.addColorStop(0,"rgba(255,220,140,0.92)");rd.addColorStop(1,"rgba(255,180,80,0)");
          c.fillStyle=rd;c.fillRect(w*lx-38,0,76,h*0.48);
        }
        c.fillStyle="#2a1c16";c.fillRect(18,h*0.46,w-36,8);c.fillRect(18,h*0.66,w-36,16);
        c.fillStyle="#c89248";for(let i=0;i<8;i++) c.fillRect(28+i*25,h*0.36,8,24);
      }else if(kind===3){
        bg.addColorStop(0,"#2a2826");bg.addColorStop(0.35,"#c2bab0");bg.addColorStop(0.85,"#9a9288");bg.addColorStop(1,"#524d46");
        c.fillStyle=bg;c.fillRect(0,0,w,h);
        for(const lx of [0.26,0.50,0.74]){c.fillStyle="#fffaf0";c.fillRect(w*lx-14,h*0.14,28,6);}
        c.fillStyle="#3a3e46";for(let i=0;i<6;i++) c.fillRect(26+i*34,h*0.38,20,66);
        c.fillStyle="#d8d2c8";c.fillRect(36,h*0.76,w-72,18);
      }else if(kind===4){
        bg.addColorStop(0,"#241c16");bg.addColorStop(0.30,"#8c6c4a");bg.addColorStop(0.75,"#d4b68c");bg.addColorStop(1,"#46382c");
        c.fillStyle=bg;c.fillRect(0,0,w,h);
        c.fillStyle="#6c4e32";for(let x=0;x<w;x+=18) c.fillRect(x,h*0.18,5,h*0.44);
        c.fillStyle="#f4ead4";c.fillRect(20,h*0.56,w-40,44);
        c.fillStyle="#b87838";for(let i=0;i<6;i++) c.fillRect(28+i*33,h*0.66,22,12);
      }else{
        bg.addColorStop(0,"#d8e2e8");bg.addColorStop(0.5,"#eef4f6");bg.addColorStop(1,"#bcc6cc");
        c.fillStyle=bg;c.fillRect(0,0,w,h);
        c.fillStyle="#ffffff";c.fillRect(18,12,w-36,16);
        c.fillStyle="#c4d0d8";for(let r=0;r<3;r++) c.fillRect(18,h*0.30+r*42,w-36,6);
        c.fillStyle="#8a9aa6";for(let k=0;k<4;k++) c.strokeRect(20+k*56,h*0.26,48,h*0.56);
      }
      c.fillStyle="rgba(26,28,32,0.55)";for(let x=0;x<w;x+=85) c.fillRect(x,0,4,h);
    });
    const isCool=(kind===5||kind===3);
    return mat(isCool?0xe4ecf0:0xe8d8c2,.42,.04,{map:tex,emissive:isCool?0xd8ecff:0xffd896,emissiveMap:tex,emissiveIntensity:isCool?0.48:0.54});
  }
  return {weatheredGirderTex,brushedSteelTex,railPicketTex,soffitPanelTex,asphaltTex,shopMats:[0,1,2,3,4,5].map(makeShopMat)};
};
// Clamps only bottom surface root flare (y < 0.28) on this landmark's column-trunk HK_PROPS.tree instance so single trunk seats neatly inside granite tree pit!
window.mleSeatTreeInPit=(tr,maxR=0.74)=>{
  tr.traverse(o=>{
    if(!o.isMesh||o.name.includes("leaf")||o.name.includes("crown")||o.name.includes("contact")) return;
    o.geometry=o.geometry.clone();
    const p=o.geometry.attributes.position;
    if(!p) return;
    for(let i=0;i<p.count;i++){
      const y=p.getY(i);
      if(y<0.30){
        const x=p.getX(i), z=p.getZ(i), r=Math.hypot(x,z);
        if(r>maxR){
          const k=(maxR+(r-maxR)*0.12)/r;
          p.setXYZ(i,x*k,Math.max(0.0,y),z*k);
        }
      }
    }
    p.needsUpdate=true;
  });
};
window.mleDetails=(kit,M)=>{
  const {T,hk,body,base,roof,ground,box,tube}=kit;
  const {
    flatMap,OX,OZ,Lx,Lz,gY,gYHill,deckYMain,conduitBaseY,girderGrey,girderWarm,burgundy,taupeStripe,
    soffitGrey,whiteTile,pierTile,pierConcrete,pierWarm,pierBase,tealTile,troughTaupe,canopyEaves,eavesGreen,
    railGreen,railPicketMat,eavesTan,ribChampagne,spineGrey,steelSatin,galvSteel,railBronze,rubberBlack,deckSteel,tileWalk,tileTerra,
    yellowSafety,polyRoof,asphalt,concreteRd,brickPave,boxPave,redSidewalk,granite,qrcGranite,retainStone,kerbDark,
    soilDark,leafDark,leafLight,plasterGrey,plasterCream,concreteHood,plasterSage,plasterMint,plasterBlue,plasterLav,
    plasterPink,plasterPeach,plasterTerra,mosqueGreen,bronzeCross,purpleFin,limeGreen,graniteBeige,darkMetal,
    frameMetal,voronoiWhite,voronoiLouver,woodSign,woodWarm,awningRed,awningGreen,blue1F,hoardingGrey,roofDark,
    roofLight,acWhite,innerDark,balGlass,towerGlass,winGlass,shopGlass,liftGlass,tubeGlow,soffitGlow,shopGlow,
    coolShopGlow,lanternGlow,arrowGreen,stopRed,lampAmber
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
    if(len<0.01) return null;
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,len),m);
    mesh.position.set(Lx((x0+x1)/2),(y0+y1)/2,Lz((z0+z1)/2));
    mesh.rotation.order="YXZ";
    mesh.rotation.set(-Math.atan2(dy,Math.hypot(dx,dz)),Math.atan2(dx,dz),0);
    grp.add(mesh);
    return mesh;
  }

  // Projecting Hong Kong street signboard with twin steel brackets & double-sided graphic panels
  function addProjectingSign(wallX,y,z,dirX,w,h,bg,border,fg,zh,en,vertical=false){
    const cx=wallX+dirX*(0.28+w*0.5);
    bBox(body,steelSatin,wallX+dirX*(0.15+w*0.25),y+h*0.42,z,0.34+w*0.5,0.035,0.035);
    bBox(body,steelSatin,wallX+dirX*(0.15+w*0.25),y-h*0.42,z,0.34+w*0.5,0.035,0.035);
    bBox(body,frameMetal,cx,y,z,w+0.06,h+0.06,0.12);
    const paint=(c,W,H)=>{
      c.fillStyle=bg;c.fillRect(0,0,W,H);
      c.strokeStyle=border;c.lineWidth=10;c.strokeRect(10,10,W-20,H-20);
      c.fillStyle=fg;c.textAlign="center";c.textBaseline="middle";
      if(vertical){
        const chars=[...zh];
        const step=(H-56)/Math.max(1,chars.length);
        c.font="700 58px 'Noto Serif TC','PingFang HK',serif";
        chars.forEach((ch,i)=>c.fillText(ch,W/2,36+step*(i+0.42)));
        c.font="700 20px system-ui,sans-serif";
        c.fillText(en,W/2,H-22);
      }else{
        c.font="700 66px 'Noto Serif TC','PingFang HK',serif";c.fillText(zh,W/2,H*0.38);
        c.font="700 30px system-ui,sans-serif";c.fillText(en,W/2,H*0.76);
      }
    };
    const cw=vertical?160:384, ch=vertical?384:180;
    signPanel(body,w,h,cx,y,z+0.068,0,paint,cw,ch,0.30);
    signPanel(body,w,h,cx,y,z-0.068,Math.PI,paint,cw,ch,0.30);
  }

  // Alpha-tested feathered pinnate tropical palm frond & soft organic leafy shrub card textures + geometries (05/07.jpg — ZERO origami spikes!)
  const palmFrondTex=hk.canvas(256,256,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    // Arching central rachis stem
    c.strokeStyle="#3c6e2c";c.lineWidth=5;c.lineCap="round";
    c.beginPath();c.moveTo(w*0.5,h*0.97);c.quadraticCurveTo(w*0.5,h*0.48,w*0.5,h*0.04);c.stroke();
    // 28 delicate tapered pinnate palm leaflets fanning gracefully along both sides
    for(let i=0;i<14;i++){
      const t=0.10+i*0.062;
      const y=h*(1-t);
      const len=w*(0.44*Math.sin(Math.pow(t,0.75)*Math.PI*0.94)+0.06);
      const droop=14+t*26;
      for(const s of [-1,1]){
        c.fillStyle=(i%3===0)?"#4d8e3b":((i%3===1)?"#36722f":"#62a447");
        c.beginPath();
        c.moveTo(w*0.5,y+2);
        c.quadraticCurveTo(w*0.5+s*len*0.55,y-10-t*6,w*0.5+s*len,y+droop);
        c.quadraticCurveTo(w*0.5+s*len*0.52,y+2-t*2,w*0.5,y-3);
        c.closePath();c.fill();
      }
    }
  });
  palmFrondTex.colorSpace=T.SRGBColorSpace;
  const palmFrondMat=new T.MeshStandardMaterial({
    map:palmFrondTex,alphaTest:0.36,roughness:0.74,metalness:0.01,side:T.DoubleSide
  });

  const shrubCardTex=hk.canvas(256,256,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    const rngL=hk.rng(7741);
    const cols=["#2d5e2c","#3a7434","#4b8c3f","#5ea14a","#244d24","#6ab050"];
    for(let i=0;i<36;i++){
      const ang=rngL()*Math.PI*2, rad=rngL()*76;
      const cx=w*0.5+Math.cos(ang)*rad, cy=h*0.54+Math.sin(ang)*rad*0.86;
      const rx=18+rngL()*22, ry=9+rngL()*11;
      c.save();c.translate(cx,cy);c.rotate(ang+(rngL()-0.5)*0.9);
      c.fillStyle=cols[Math.floor(rngL()*cols.length)];
      c.beginPath();c.ellipse(0,0,rx,ry,0,0,Math.PI*2);c.fill();
      c.restore();
    }
  });
  shrubCardTex.colorSpace=T.SRGBColorSpace;
  const shrubCardMat=new T.MeshStandardMaterial({
    map:shrubCardTex,alphaTest:0.36,roughness:0.78,metalness:0.01,side:T.DoubleSide
  });

  function buildFeatheredPalmGeo(){
    const pos=[], uv=[];
    const frondCount=9, segs=4;
    for(let f=0;f<frondCount;f++){
      const ang=(f/frondCount)*Math.PI*2+(f%2)*0.18;
      const ca=Math.cos(ang), sa=Math.sin(ang), tx=-sa, tz=ca;
      const reach=0.86+(f%3)*0.16, apexY=0.82+(f%2)*0.20, halfW=0.34+(f%2)*0.06;
      const pts=[];
      for(let s=0;s<=segs;s++){
        const v=s/segs;
        const r=0.05+reach*v;
        const y=0.04+apexY*Math.sin(v*Math.PI*0.72)-0.22*v*v;
        pts.push([ca*r,y,sa*r,v]);
      }
      for(let s=0;s<segs;s++){
        const [x0,y0,z0,v0]=pts[s], [x1,y1,z1,v1]=pts[s+1];
        const a=[x0-tx*halfW,y0,z0-tz*halfW], b=[x0+tx*halfW,y0,z0+tz*halfW];
        const c=[x1+tx*halfW,y1,z1+tz*halfW], d=[x1-tx*halfW,y1,z1-tz*halfW];
        pos.push(...a,...b,...c,...a,...c,...d);
        uv.push(0,v0, 1,v0, 1,v1, 0,v0, 1,v1, 0,v1);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();
    return g;
  }

  function buildShrubCardGeo(){
    const pos=[], uv=[];
    const cards=[0, Math.PI/3, 2*Math.PI/3, Math.PI/6];
    for(let i=0;i<cards.length;i++){
      const ang=cards[i], ca=Math.cos(ang), sa=Math.sin(ang);
      const tilt=(i===3)?0.42:0.14;
      const r=0.52, h=0.72;
      const a=[-ca*r,0.0,-sa*r], b=[ca*r,0.0,sa*r];
      const c=[ca*r-sa*tilt,h,sa*r+ca*tilt], d=[-ca*r-sa*tilt,h,-sa*r+ca*tilt];
      pos.push(...a,...b,...c,...a,...c,...d);
      uv.push(0,0, 1,0, 1,1, 0,0, 1,1, 0,1);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();
    return g;
  }

  const nightGroup=new T.Group();
  nightGroup.name="midlevels-escalator_night_accents";
  nightGroup.visible=false;
  body.add(nightGroup);

  function build(viaductSpans,pierCoords,exitStairs,spanByRef){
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
    // 2. BLENDER SCULPT #2: SLENDER VERTICAL-RIBBED TILED VIADUCT PIERS (mleViaductPier × 19; concrete road T-piers built in main script!)
    // =======================================================================
    const pierGeo=window.mleViaductPier(T);
    const piersTiled=pierCoords.filter(p=>p[4]==="tiled").map(([px,pyTop,pz,yaw])=>[px,pyTop,pz,0,yaw,0]);
    const piersMid=pierCoords.filter(p=>p[4]==="mid").map(([px,pyTop,pz,yaw])=>[px,pyTop,pz,0,yaw,0]);
    buildInstanced(base,pierGeo,pierTile,piersTiled);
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
    // 4. BLENDER SCULPT #4: CURVED STAIRCASE EXIT HOOD BAYS (mleStairHood — incl. 2021 QRC dark-grey steel!)
    // =======================================================================
    const stairHoodGeo=window.mleStairHood(T);
    const hoodSteel2021=[], hoodCentral=[], hoodSoho=[], hoodMid=[];
    for(const [x0,y0,z0,x1,y1,z1,zone,count,,,st21] of exitStairs){
      const bucket=st21?hoodSteel2021:((zone==="soho")?hoodSoho:((zone==="mid")?hoodMid:hoodCentral));
      const horiz=Math.hypot(x1-x0,z1-z0), yaw=Math.atan2(x1-x0,z1-z0);
      const hy0=y0+2.30, hy1=y1+2.48, pitch=-Math.atan2(hy1-hy0,horiz);
      for(let i=0;i<count;i++){
        const t=(i+0.5)/count;
        bucket.push([x0+(x1-x0)*t,hy0+(hy1-hy0)*t,z0+(z1-z0)*t,pitch,yaw,0]);
      }
    }
    buildInstanced(roof,stairHoodGeo,canopyEaves,hoodSteel2021);
    buildInstanced(roof,stairHoodGeo,ribChampagne,hoodCentral);
    buildInstanced(roof,stairHoodGeo,eavesGreen,hoodSoho);
    buildInstanced(roof,stairHoodGeo,eavesTan,hoodMid);

    // =======================================================================
    // 5. BLENDER SCULPT #5: 14 OFFICIAL HK DOUBLE-ARROW STREET SIGNS (mleStreetSignPost)
    // =======================================================================
    const streetSigns=[
      [ 10.60, 109.60,  0.00, "Queen's Road Central","皇 后 大 道 中","100-118","80-98"  ],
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
      const baseY=Math.max(0.25,gY(z)+0.13), sy=baseY+2.28, ox=Math.sin(ry)*0.022, oz=Math.cos(ry)*0.022;
      if(flatMap) bBox(ground,granite,x,0.13,z,0.28,0.26,0.28);
      hk.contact(ground,Lx(x),gY(z)+0.03,Lz(z),0.75,0.75,0.40);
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
      const by=Math.max(0.35,gY(z)+0.13);
      bBox(body,lampAmber,x+Math.cos(ry)*1.46,by+6.52,z-Math.sin(ry)*1.46,0.34,0.06,0.20);
      if(flatMap) bBox(ground,granite,x,0.18,z,0.36,0.36,0.36);
      hk.contact(ground,Lx(x),gY(z)+0.03,Lz(z),0.95,0.95,0.42);
    }

    // =======================================================================
    // 7. BLENDER SCULPT #7: CONDUIT ROAD TERMINUS PORTAL (mleConduitPortal, 19.jpg!)
    // =======================================================================
    {
      const cx=-35.2, cy=conduitBaseY, cz=-558.3;
      const dxDown=-26.6-cx, dzDown=-530.0-cz;
      const pYaw=Math.atan2(-dxDown,-dzDown);
      const pMesh=new T.Mesh(window.mleConduitPortal(T),eavesTan);
      pMesh.position.set(Lx(cx),cy,Lz(cz));
      pMesh.rotation.y=pYaw;
      body.add(pMesh);
      const cg=new T.Group();cg.position.set(Lx(cx),cy,Lz(cz));cg.rotation.y=pYaw;body.add(cg);
      box(cg,polyRoof,0,3.16,0.06,2.42,0.12,1.10);
      box(cg,innerDark,0,2.50,0.26,0.68,0.26,0.03);
      box(cg,arrowGreen,0,2.50,0.28,0.24,0.18,0.02);
      signPanel(cg,0.92,0.62,-1.65,1.65,0.45,0,(c,w,h)=>{
        c.fillStyle="#d8dce0";c.fillRect(0,0,w,h);
        c.strokeStyle="#2a3038";c.lineWidth=4;c.strokeRect(4,4,w-8,h-8);
        c.fillStyle="#182a46";c.fillRect(4,4,w-8,h*0.30);
        c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
        c.font="700 32px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("23E · 干德道終點",w/2,h*0.16);
        c.fillStyle="#1a2028";c.font="700 24px system-ui,sans-serif";c.fillText("CONDUIT ROAD TERMINUS",w/2,h*0.48);
        c.font="600 20px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("中環至半山自動扶手電梯系統",w/2,h*0.76);
      },360,240,0.20,true,true);
      for(const gx of [-2.4,-5.4]){
        box(cg,retainStone,gx,1.25,0.4,0.82,2.50,0.82);
        const sph=new T.Mesh(new T.SphereGeometry(0.28,10,8),granite);
        sph.position.set(gx,2.70,0.4);cg.add(sph);
      }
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
      // Open wide foreground access to 23E yellow-hatch entrance (guardrail ONLY along right drop-off edge! 19.jpg!)
      bBox(ground,granite,-32.2,gY(-562.2)+0.14,-562.2,11.8,0.24,2.8);
      spanBox(body,galvSteel,-31.2,gY(-563.2)+0.98,-563.2,-26.5,gY(-563.2)+0.98,-563.2,0.06,0.06);
      spanBox(body,galvSteel,-31.2,gY(-563.2)+0.52,-563.2,-26.5,gY(-563.2)+0.52,-563.2,0.04,0.04);
      for(let bx=-31.2;bx<=-26.6;bx+=1.5){
        const by=gY(-563.2)+0.12;
        bCyl(body,galvSteel,bx,by,-563.2,bx,by+0.90,-563.2,0.032,8);
      }
      // Bollards flanking the open Conduit Rd entrance path (NEVER blocking yellow hatch or hitting signpost!)
      for(const [px,pz] of [[-30.4,-561.2],[-28.2,-561.2],[-37.8,-561.6]]){
        const py=gY(pz)+0.12;
        bCyl(body,granite,px,py,pz,px,py+0.92,pz,0.085,10);
        bCyl(body,whiteTile,px,py+0.72,pz,px,py+0.82,pz,0.089,10);
        bCyl(body,darkMetal,px,py+0.88,pz,px,py+0.94,pz,0.088,10);
      }
    }

    // =======================================================================
    // 8. STAINLESS POSTS, PAIRED OVERHEAD CCTV CAMERAS, TWIN SOFFIT DOWNLIGHTS & STEPS
    // =======================================================================
    const pMatsSteel=[], stepMats=[], noseMats=[], soffitMats=[], soffitFrameMats=[], cctvMats=[];
    const pushM=(arr,x,y,z,ry=0,sx=1,sy=1,sz=1,rx=0)=>{
      dummy.position.set(Lx(x),y,Lz(z));
      dummy.rotation.order="YXZ";
      dummy.rotation.set(rx,ry,0);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();
      arr.push(dummy.matrix.clone());
    };
    for(const [x0,y0,z0,x1,y1,z1,kind,zone,ref] of viaductSpans){
      if(kind==="cross") continue;
      const dx=x1-x0,dy=y1-y0,dz=z1-z0,horiz=Math.hypot(dx,dz);
      const ux=dx/horiz,uz=dz/horiz,rx=-uz,rz=ux,yaw=Math.atan2(dx,dz);
      const isViaduct=(zone==="central")||ref==="15E"||ref==="Caine"||ref==="19E"||ref==="MJct"||ref==="20E"||ref==="21E"||ref==="RobN"||ref==="RobS";
      const isCentral=(zone==="central");

      if(isViaduct){
        const nP=Math.max(4,Math.round(horiz/1.25));
        for(let i=1;i<nP;i++){
          const t=i/nP,px=x0+dx*t,py=y0+dy*t,pz=z0+dz*t;
          pushM(pMatsSteel,px-rx*1.90,py+0.64,pz-rz*1.90);
          if(isCentral&&kind==="bridge") pushM(pMatsSteel,px+rx*1.90,py+0.64,pz+rz*1.90);
          if(kind!=="bridge") pushM(pMatsSteel,px-rx*0.02,py+0.64,pz-rz*0.02);
        }
        // Twin rows of recessed square soffit downlights protruding crisply below precast soffit underside (07.jpg!)
        const nSof=Math.max(2,Math.round(horiz/5.4));
        for(let i=1;i<nSof;i++){
          const t=i/nSof, px=x0+dx*t, py=y0+dy*t-0.895, pz=z0+dz*t;
          for(const sOff of [-0.86,0.86]){
            pushM(soffitFrameMats,px+rx*sOff,py,pz+rz*sOff,yaw);
            pushM(soffitMats,px+rx*sOff,py-0.018,pz+rz*sOff,yaw);
          }
        }
      }
      // Paired horizontal cylindrical CCTV bullet cameras mounted along the grey central lighting spine (23.jpg!)
      const nCam=Math.max(1,Math.round(horiz/8.5));
      for(let i=1;i<nCam;i++){
        const t=i/nCam, cx=x0+dx*t, cy=y0+dy*t+(isViaduct?2.88:2.76), cz=z0+dz*t;
        if(isViaduct){
          pushM(cctvMats,cx-rx*0.18,cy,cz-rz*0.18,yaw,1,1,1,Math.PI*0.44);
          pushM(cctvMats,cx+rx*0.18,cy,cz+rz*0.18,yaw+Math.PI,1,1,1,Math.PI*0.44);
        }else{
          pushM(cctvMats,cx,cy,cz,yaw,0.85,0.85,0.85,Math.PI*0.44);
        }
      }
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
    commitIM(body,new T.BoxGeometry(0.036,0.90,0.036),steelSatin,pMatsSteel);
    commitIM(body,new T.BoxGeometry(1.04,0.16,0.42),deckSteel,stepMats);
    commitIM(body,new T.BoxGeometry(1.02,0.025,0.05),yellowSafety,noseMats);
    commitIM(body,new T.BoxGeometry(0.42,0.04,0.42),darkMetal,soffitFrameMats);
    commitIM(body,new T.BoxGeometry(0.32,0.04,0.32),soffitGlow,soffitMats);
    commitIM(roof,new T.CylinderGeometry(0.055,0.068,0.28,8),spineGrey,cctvMats);

    // Yellow cross-hatched keep-clear safety decals at ALL key entries/exits (03/06/13/19.jpg!)
    const hatchTex=hk.canvas(256,128,(c,w,h)=>{
      c.fillStyle="#8a8278";c.fillRect(0,0,w,h);
      c.strokeStyle="#ecc022";c.lineWidth=12;c.strokeRect(8,8,w-16,h-16);
      for(let x=-h;x<w+h;x+=34){
        c.beginPath();c.moveTo(x,8);c.lineTo(x+h-16,h-8);c.stroke();
        c.beginPath();c.moveTo(x+h-16,8);c.lineTo(x,h-8);c.stroke();
      }
    });
    const hatchMat=new T.MeshStandardMaterial({map:hatchTex,roughness:0.84});
    const yQrc=spanByRef["QRC"][4], yWell=spanByRef["Well"][4], yLynd0=spanByRef["Lynd"][1], yLynd1=spanByRef["Lynd"][4];
    for(const [ex,ey,ez,ry,sw,sd,onSlope] of [
      [  0.0, yQrc+0.055,  106.8, 0,    4.6, 3.8, false], // Spacious 100 QRC atrium landing yellow cross-hatch (06.jpg!)
      [ -0.9, yQrc+0.055,  103.4, 0,    2.4, 1.8, false], // 5T entry mouth
      [ -0.2, yWell+0.055,  38.6, 0,    3.3, 1.8, false],
      [ -0.2, yLynd0+0.055,-31.4, 0,    3.3, 1.8, false],
      [-11.8, yLynd1+0.055,-44.4, 0.65, 3.3, 1.8, false],
      [ -3.8, 0.0,        -105.0, 0,    2.6, 1.8, true ], // Hollywood / 8E entry
      [ -4.9, 0.0,        -144.2, 0,    2.8, 2.1, true ], // Shelley St 11E frontal entry landing (03/08.jpg!)
      [ -5.1, 0.0,        -165.0, 0,    2.6, 1.9, true ], // Staunton St 12E
      [ -6.5, 0.0,        -226.4, 0,    2.6, 1.8, true ], // Elgin St north side (13.jpg!)
      [ -6.7, 0.0,        -232.0, 0,    2.6, 1.8, true ], // Elgin St south side 14E (13.jpg!)
      [ -7.4, 0.0,        -270.0, 0,    2.6, 1.8, true ], // Caine Rd entry
      [ -1.5, 0.0,        -409.5, 0,    2.6, 1.9, true ], // Mosque St entry
      [-35.5, conduitBaseY+0.05, -559.8, 0.28, 2.8, 2.2, !flatMap], // Conduit Rd 23E open terminus (19.jpg!)
    ]){
      const m=new T.Mesh(new T.PlaneGeometry(sw,sd),hatchMat);
      const yPos=onSlope?(gY(ez)+0.12):ey;
      const slopeTilt=(onSlope&&!flatMap)?Math.atan2(gY(ez-sd*0.5)-gY(ez+sd*0.5),sd):0;
      m.rotation.order="YXZ";
      m.rotation.set(-Math.PI/2+slopeTilt,ry,0);
      m.position.set(Lx(ex),yPos,Lz(ez));body.add(m);
    }

    // Rounded overhead directional lightboxes: Glowing Green UP Arrow on front, Red NO-ENTRY Circle on reverse (02/06/08/10/12.jpg!)
    const ledUpTex=hk.canvas(256,128,(c,w,h)=>{
      c.fillStyle="#787e84";c.fillRect(0,0,w,h);
      c.fillStyle="#181c20";c.beginPath();c.roundRect(10,10,w-20,h-20,22);c.fill();
      c.fillStyle="#22ee68";
      c.beginPath();c.moveTo(w*0.5,24);c.lineTo(w*0.72,62);c.lineTo(w*0.58,62);c.lineTo(w*0.58,104);
      c.lineTo(w*0.42,104);c.lineTo(w*0.42,62);c.lineTo(w*0.28,62);c.closePath();c.fill();
    });
    ledUpTex.colorSpace=T.SRGBColorSpace;
    const ledUpMat=new T.MeshStandardMaterial({map:ledUpTex,roughness:0.30,metalness:0.12,emissive:0xffffff,emissiveMap:ledUpTex,emissiveIntensity:0.85});
    const ledStopTex=hk.canvas(256,128,(c,w,h)=>{
      c.fillStyle="#787e84";c.fillRect(0,0,w,h);
      c.fillStyle="#181c20";c.beginPath();c.roundRect(10,10,w-20,h-20,22);c.fill();
      c.fillStyle="#f02428";c.beginPath();c.arc(w*0.5,h*0.5,40,0,Math.PI*2);c.fill();
      c.fillStyle="#ffffff";c.fillRect(w*0.5-28,h*0.5-9,56,18);
    });
    ledStopTex.colorSpace=T.SRGBColorSpace;
    const ledStopMat=new T.MeshStandardMaterial({map:ledStopTex,roughness:0.30,metalness:0.12,emissive:0xffffff,emissiveMap:ledStopTex,emissiveIntensity:0.85});

    function addLedBox(x,y,z,rotY){
      const g=new T.Group();g.position.set(Lx(x),y,Lz(z));g.rotation.y=rotY;body.add(g);
      box(g,steelSatin,0,0,0,0.92,0.46,0.16);
      const front=new T.Mesh(new T.PlaneGeometry(0.86,0.40),ledUpMat);
      front.position.set(0,0,0.084);g.add(front);
      const back=new T.Mesh(new T.PlaneGeometry(0.86,0.40),ledStopMat);
      back.position.set(0,0,-0.084);back.rotation.y=Math.PI;g.add(back);
      tube(g,steelSatin,-0.30,0.48,0,0.018,0.52,0.018,6);
      tube(g,steelSatin, 0.30,0.48,0,0.018,0.52,0.018,6);
    }
    addLedBox( -0.85, yQrc+2.20,               106.8, 0);    // 100 QRC Atrium (06.jpg!)
    addLedBox( -0.95, deckYMain(82.0)+2.16,     82.0, 0);    // 5T mid
    addLedBox( -0.95, yWell+2.18,               37.5, 0);    // Wellington St
    addLedBox( -0.95, deckYMain(8.0)+2.16,       8.0, 0);    // 6T mid (visible in deck view!)
    addLedBox( -0.95, deckYMain(-18.0)+2.16,   -18.0, 0);    // 6T upper (visible in deck view 10.jpg!)
    addLedBox(-12.6,  yLynd1+2.18,             -45.2, 0.65); // Lyndhurst / 7T
    addLedBox( -3.8,  spanByRef["8E/9E"][1]+2.08,-105.0, 0); // 8E/9E entry
    addLedBox( -4.9,  spanByRef["11E"][1]+2.08,-146.2, 0);   // 11E frontal entry portal (03/08.jpg!)
    addLedBox( -5.1,  spanByRef["12E"][1]+2.06,-167.8, 0);   // 12E Staunton
    addLedBox( -6.2,  spanByRef["13E"][1]+2.06,-205.5, 0);   // 13E entry
    addLedBox( -6.7,  spanByRef["14E"][1]+2.06,-233.2, 0);   // 14E Elgin (13.jpg!)
    addLedBox( -6.0,  spanByRef["16E"][1]+2.06,-302.5, 0);   // 16E Caine
    addLedBox( -0.7,  spanByRef["19E"][1]+2.06,-413.0,-0.5); // 19E Mosque
    addLedBox(-19.6,  spanByRef["RobS"][4]+2.06,-506.2,0.28);// Robinson Rd

    // Amber dot-matrix LED direction & schedule boards inside covered corridor (23-28.jpg!)
    const dotMatrixTex=hk.canvas(512,128,(c,w,h)=>{
      c.fillStyle="#14181e";c.fillRect(0,0,w,h);
      c.strokeStyle="#6a7078";c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#222018";
      for(let y=16;y<h-16;y+=6) for(let x=16;x<w-16;x+=6) c.fillRect(x,y,3,3);
      c.fillStyle="#ffae24";c.textAlign="center";c.textBaseline="middle";
      c.font="700 22px monospace";c.fillText("DOWNHILL 06:00-10:00  |  UPHILL 10:00-24:00",w/2,h*0.34);
      c.font="700 26px 'Noto Sans TC','PingFang HK',monospace";c.fillText("自動扶梯方向：上午下行 · 10:00起上行 ↑",w/2,h*0.72);
    });
    dotMatrixTex.colorSpace=T.SRGBColorSpace;
    const dotMatrixMat=new T.MeshStandardMaterial({map:dotMatrixTex,roughness:0.32,metalness:0.15,emissive:0xffb838,emissiveMap:dotMatrixTex,emissiveIntensity:0.95});
    function addDotMatrixBoard(x,y,z,rotY){
      const g=new T.Group();g.position.set(Lx(x),y,Lz(z));g.rotation.y=rotY;body.add(g);
      box(g,steelSatin,0,0,0,1.52,0.38,0.14);
      const p1=new T.Mesh(new T.PlaneGeometry(1.44,0.32),dotMatrixMat);p1.position.set(0,0,0.074);g.add(p1);
      const p2=new T.Mesh(new T.PlaneGeometry(1.44,0.32),dotMatrixMat);p2.position.set(0,0,-0.074);p2.rotation.y=Math.PI;g.add(p2);
      tube(g,steelSatin,-0.56,0.44,0,0.016,0.50,0.016,6);
      tube(g,steelSatin, 0.56,0.44,0,0.016,0.50,0.016,6);
    }
    addDotMatrixBoard( 0.0, deckYMain(92.0)+2.32,  92.0, 0);
    addDotMatrixBoard( 0.0, deckYMain(24.0)+2.32,  24.0, 0);
    addDotMatrixBoard( 0.0, deckYMain(-2.0)+2.32,  -2.0, 0);  // Right inside `deck` view (23-28.jpg!)
    addDotMatrixBoard(-22.0,spanByRef["7T"][1]+(spanByRef["7T"][4]-spanByRef["7T"][1])*0.5+2.30,-61.0,0.56);
    addDotMatrixBoard(-5.3, spanByRef["12E"][1]+2.22,-176.0, 0);
    addDotMatrixBoard(-6.9, spanByRef["14E"][1]+2.22,-242.0, 0);

    // Flush column-mounted cream bilingual escalator usage rules plaques on front (+Z) face of stout tiled cylindrical entry piers (03/08.jpg!)
    const rulesTex=hk.canvas(256,340,(c,w,h)=>{
      c.fillStyle="#ebeae2";c.fillRect(0,0,w,h);
      c.strokeStyle="#2c4a3a";c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#2c4a3a";c.fillRect(8,8,w-16,58);
      c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
      c.font="700 22px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("自動扶梯使用守則",w/2,26);
      c.font="700 14px system-ui,sans-serif";c.fillText("GUIDELINES FOR USE",w/2,50);
      c.fillStyle="#222a24";c.textAlign="left";
      for(let i=0;i<6;i++){
        c.fillStyle=i%2?"#2e5440":"#1a2024";
        c.fillRect(22,84+i*38,24,24);
        c.fillStyle="#2a3034";c.fillRect(58,88+i*38,w-80,7);c.fillRect(58,100+i*38,w-105,5);
      }
    });
    rulesTex.colorSpace=T.SRGBColorSpace;
    const rulesMat=new T.MeshStandardMaterial({map:rulesTex,roughness:0.46,metalness:0.06});
    for(const [rx,ry,rz,rotY] of [
      [ 2.24, yQrc+1.22,               107.0,-Math.PI/2], // Flush on 100 QRC east white-tiled parapet (06.jpg!)
      [-3.60, spanByRef["11E"][1]+1.42,-145.32, 0.0],     // Flush on front (+Z) face of 11E right tiled cylindrical pier (03/08.jpg!)
      [-6.20, spanByRef["11E"][1]+1.42,-145.32, 0.0],     // Flush on front (+Z) face of 11E left tiled cylindrical pier
      [-3.80, spanByRef["12E"][1]+1.42,-166.90, 0.0],     // Flush on 12E Staunton St right tiled entry pier
      [-5.40, spanByRef["14E"][1]+1.42,-232.50, 0.0],     // Flush on 14E Elgin St right tiled entry pier
    ]){
      const m=new T.Mesh(new T.PlaneGeometry(0.48,0.68),rulesMat);
      m.position.set(Lx(rx),ry,Lz(rz));m.rotation.y=rotY;body.add(m);
    }

    // Overhead system title headers (positioned strictly forward of fan ribs & spine beam — ZERO clipping in 29-r3!) & hanging safety signs
    bBox(body,canopyEaves,0.4,yQrc+2.34,110.50,3.88,0.62,0.10);
    signPanel(body,3.8,0.56,0.4,yQrc+2.34,110.58,0,(c,w,h)=>{
      c.fillStyle="#24384e";c.fillRect(0,0,w,h);
      c.fillStyle="#c83044";c.fillRect(0,h-14,w,14);
      c.fillStyle="#f7f6f0";c.textAlign="center";c.textBaseline="middle";
      c.font="700 44px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("中環至半山自動扶手電梯系統",w/2,h*0.36);
      c.font="700 28px system-ui,sans-serif";c.fillText("CENTRAL – MID-LEVELS ESCALATOR · 100QRC",w/2,h*0.72);
    },680,120,0.28,true);
    signPanel(body,3.55,0.52,0.0,yWell+2.54,47.0,0,(c,w,h)=>{
      c.fillStyle="#24384e";c.fillRect(0,0,w,h);
      c.fillStyle="#c83044";c.fillRect(0,h-14,w,14);
      c.fillStyle="#f7f6f0";c.textAlign="center";c.textBaseline="middle";
      c.font="700 44px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("中環至半山自動扶手電梯系統",w/2,h*0.36);
      c.font="700 28px system-ui,sans-serif";c.fillText("CENTRAL – MID-LEVELS ESCALATOR",w/2,h*0.72);
    },640,120,0.26,true);
    const paintSafety=(c,w,h)=>{
      c.fillStyle="#f2f3f0";c.fillRect(0,0,w,h);
      c.strokeStyle="#2c3238";c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#182028";c.textAlign="center";c.textBaseline="middle";
      c.font="700 32px system-ui,sans-serif";c.fillText("STEEP GRADIENT · HOLD THE HANDRAIL",w/2,h*0.35);
      c.font="700 38px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("小心斜路 · 緊握扶手",w/2,h*0.72);
    };
    for(const sz of [76.0, 18.0, -10.5]){
      signPanel(body,1.55,0.44,0.0,deckYMain(sz)+2.25,sz,0,paintSafety,512,140,0.20,true);
    }
    const yHollyMid=(spanByRef["Holly"][1]+spanByRef["Holly"][4])*0.5;
    signPanel(body,1.8,0.62,-19.2,yHollyMid+2.20,-92.4,0.95,(c,w,h)=>{
      c.fillStyle="#9e2a56";c.fillRect(0,0,w,h);c.strokeStyle="#fff";c.lineWidth=3;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";
      c.font="700 34px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("荷李活道 · 蘇豪區 · 大館",w/2,h*0.35);
      c.font="600 24px system-ui,sans-serif";c.fillText("Hollywood Rd · SoHo · Tai Kwun",w/2,h*0.72);
    },480,160,0.28,true);
    const yRobMid=(spanByRef["RobS"][1]+spanByRef["RobS"][4])*0.5;
    signPanel(body,1.8,0.62,-3.0,yRobMid+2.20,-506.4,1.50,(c,w,h)=>{
      c.fillStyle="#9e2a56";c.fillRect(0,0,w,h);c.strokeStyle="#fff";c.lineWidth=3;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";
      c.font="700 34px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("↑ 干德道  Conduit Road",w/2,h*0.36);
      c.font="600 24px system-ui,sans-serif";c.fillText("羅便臣道  Robinson Road ↓",w/2,h*0.74);
    },480,160,0.28,true);

    // =======================================================================
    // 9. MTR FARE SAVER KIOSK (港鐵特惠站) & NEAT ROBINSON RD UNDER-EAVE HANGING BASKETS (18.jpg!)
    // =======================================================================
    const shrubCardGeo=buildShrubCardGeo();
    const shrubMats=[];
    {
      const yLyndMid=(yLynd0+yLynd1)*0.5;
      const kx=-4.35,ky=yLyndMid+0.02,kz=-37.15,kry=0.72;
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
      signPanel(body,1.38,0.72,-7.6,yLyndMid+2.18,-40.2,0.68,(c,w,h)=>{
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
      bCyl(body,steelSatin,-7.9,yLyndMid+2.54,-39.9,-7.9,yLyndMid+3.05,-39.9,0.018,6);
      bCyl(body,steelSatin,-7.3,yLyndMid+2.54,-40.5,-7.3,yLyndMid+3.05,-40.5,0.018,6);
    }

    // Neat small terracotta hanging baskets tucked cleanly UNDER Robinson Rd bridge eaves (ZERO baskets on Lyndhurst; ZERO piercing of concrete bridge wall! 18.jpg!)
    const terraPot=kit.mat(0x9a5436,.84,.02);
    hk.weathered(terraPot,0.4,1.2);
    {
      const rS=spanByRef["RobS"];
      for(const t of [0.18,0.38,0.58,0.78]){
        const bx=rS[0]+(rS[3]-rS[0])*t, by=rS[1]+(rS[4]-rS[1])*t+2.10, bz=rS[2]+(rS[5]-rS[2])*t;
        for(const side of [-1,1]){
          const pz=bz+side*1.62;
          bCyl(body,steelSatin,bx,by+0.06,pz,bx,by+0.38,pz,0.011,6);
          bCyl(body,terraPot,bx,by-0.12,pz,bx,by+0.04,pz,0.14,8);
          pushM(shrubMats,bx,by+0.02,pz,t*4,0.38,0.32,0.38);
        }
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
    // 10. VERIFIED PERMANENT HK SHOP, HERITAGE & PROJECTING STREET SIGNS
    // =======================================================================
    // 100 QRC cyan architectural signage mounted cleanly on stepped stone arcade lower fascia (04.jpg!) & upper fascia (ZERO bridge burial!)
    const paint100Qrc=(c,w,h)=>{
      c.fillStyle="#1c252e";c.fillRect(0,0,w,h);c.fillStyle="#52b8d8";c.textAlign="center";c.textBaseline="middle";
      c.font="900 84px system-ui,sans-serif";c.fillText("100QRC",w/2,h*0.52);
    };
    signPanel(body,4.6,0.92,-8.06,gY(96.0)+8.55,100.0,Math.PI/2,paint100Qrc,420,108,0.42);
    signPanel(body,3.2,0.72,-8.08,gY(96.0)+3.25,94.8,Math.PI/2,paint100Qrc,380,96,0.42);
    signPanel(body,4.8,1.10,-6.05,gY(67.0)+4.05,67.0,Math.PI/2,(c,w,h)=>{
      c.fillStyle="#5e2418";c.fillRect(0,0,w,h);c.strokeStyle="#d6ad52";c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);
      c.fillStyle="#e6be58";c.textAlign="center";c.textBaseline="middle";
      c.font="700 72px 'Noto Serif TC','Songti TC',serif";c.fillText("行 藥 堂 回 春",w/2,h*0.42);
      c.font="italic 600 24px Georgia,serif";c.fillText("Good Spring Company Limited",w/2,h*0.80);
    },512,130,0.26);

    // Classic projecting HK vertical & horizontal shop signs along Cochrane St & SoHo Shelley St (04/05/11/13/14.jpg!)
    addProjectingSign(-6.2,gY(65.0)+7.8, 65.0, 1,0.95,2.45,"#1a3828","#d8b254","#f5e4a8","春回堂涼茶","HERBAL TEA",true);
    addProjectingSign( 5.8,gY(62.0)+6.8, 62.0,-1,1.65,0.88,"#b82428","#f6e8c8","#ffffff","茶餐廳","CAFE",false);
    addProjectingSign( 5.8,gY(57.5)+6.2, 57.5,-1,1.75,0.88,"#d43228","#ffffff","#fff4d4","優の良品","SNACKS",false);
    addProjectingSign(-9.5,gY(14.0)+6.4, 14.0, 1,1.85,0.92,"#a81e24","#f2d282","#fff4d4","年華時裝","LINVA TAILOR",false);
    addProjectingSign(-9.4,gY(9.2)+8.2,   9.2, 1,0.90,2.30,"#1c3e5e","#d6c494","#f4f2ec","中環茶室","TEA HOUSE",true);
    addProjectingSign(-7.9,gY(-9.0)+6.6, -9.0, 1,1.65,0.86,"#1b5c3e","#e8d89c","#ffffff","洋服裁縫","TAILOR",false);
    addProjectingSign( 4.9,gY(-16.5)+7.2,-16.5,-1,0.88,2.20,"#6c2230","#e8c87a","#fff0d0","舊城畫廊","GALLERY",true);
    addProjectingSign(-8.2,gY(-51.5)+6.4,-51.5,-1,1.55,0.86,"#c82428","#f8e8c8","#ffffff","美心 MX","MAXIM'S MX",false);
    addProjectingSign(-10.0,gY(-136.0)+6.5,-136.0, 1,1.55,0.82,"#223c52","#e0c688","#f8f4e8","蘇豪餐室","SOHO BISTRO",false);
    addProjectingSign(  0.6,gY(-154.0)+6.0,-154.0,-1,0.84,2.10,"#8c2428","#f2d488","#ffffff","利豐瓷藝","ANTIQUES",true);
    addProjectingSign(-10.0,gY(-155.5)+6.2,-155.5, 1,1.55,0.82,"#6a2834","#f0d494","#ffffff","荷南酒廊","SOHO BAR",false);
    addProjectingSign(-10.2,gY(-185.0)+6.8,-185.0, 1,1.60,0.84,"#245642","#e6d696","#ffffff","藝苑咖啡","CAFE & BAR",false);
    addProjectingSign(  0.2,gY(-192.0)+6.4,-192.0,-1,0.86,2.15,"#283044","#d8a852","#f6e6b8","荷南小館","DINING",true);
    addProjectingSign(-9.8, gY(-220.0)+9.0,-220.0, 1,0.92,2.40,"#f2efe8","#8c2428","#9e1e24","潮人生命堂","CHURCH",true);
    addProjectingSign(-11.5,gY(-248.0)+7.0,-248.0, 1,1.55,0.84,"#5c2848","#f0d088","#fff6de","半山書店","BOOKSHOP",false);

    // SER WONG FUN RESTAURANT 蛇王芬飯店 (30 Cochrane St)
    {
      const y0=gY(4.8);
      signPanel(body,4.15,3.25,-9.06,y0+1.82,4.8,Math.PI/2,(c,w,h)=>{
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
      signPanel(body,4.35,0.88,-8.88,y0+3.55,4.8,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#24150d";c.fillRect(0,0,w,h);c.strokeStyle="#c99e42";c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);
        c.fillStyle="#e2ba52";c.textAlign="center";c.textBaseline="middle";
        c.font="700 84px 'Noto Serif TC','Songti TC',serif";c.fillText("店 飯 芬 王 蛇",w/2,h*0.52);
      },640,140,0.28);
      for(const lz of [3.2,4.0,4.8,5.6,6.4]){
        const lan=new T.Mesh(new T.SphereGeometry(0.16,8,6),lanternGlow);
        lan.scale.set(1,1.15,1);lan.position.set(Lx(-8.60),y0+2.92,Lz(lz));body.add(lan);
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
      signPanel(body,4.75,0.88,-11.0,y0+3.95,47.24,Math.PI,paintAlice,512,110,0.30);
      signPanel(body,4.75,0.88,-8.44,y0+3.95,50.1,Math.PI/2,paintAlice,512,110,0.30);
      signPanel(body,0.72,0.72,-8.43,y0+5.35,47.8,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#669462";c.fillRect(0,0,w,h);c.fillStyle="#f2d67c";c.textAlign="center";c.textBaseline="middle";
        c.font="700 64px system-ui,sans-serif";c.fillText("18",w/2,h/2);
      },128,128,0.12);
      signPanel(body,3.15,0.88,-15.2,y0+3.65,47.24,Math.PI,(c,w,h)=>{
        c.fillStyle="#16181c";c.fillRect(0,0,w,h);c.fillStyle="#f4f4f0";c.textAlign="center";c.textBaseline="middle";
        c.font="700 44px 'Noto Serif TC','PingFang HK',serif";c.fillText("霍 士 眼 鏡",w/2,h*0.36);
        c.font="600 22px system-ui,sans-serif";c.fillText("FOX OPTICAL CO., LTD.",w/2,h*0.74);
      },420,120,0.24);
      signPanel(body,2.65,0.88,-18.35,y0+3.65,47.24,Math.PI,(c,w,h)=>{
        c.fillStyle="#18362a";c.fillRect(0,0,w,h);c.fillStyle="#e2ca88";c.textAlign="center";c.textBaseline="middle";
        c.font="700 44px 'Noto Serif TC','PingFang HK',serif";c.fillText("錦 邦 珠 寶",w/2,h*0.42);
        c.font="600 18px system-ui,sans-serif";c.fillText("KAM BONG JEWELLERY",w/2,h*0.78);
      },380,120,0.20);
      const y83=gY(51.0);
      signPanel(body,3.2,0.72,9.8,y83+4.05,48.64,Math.PI,(c,w,h)=>{
        c.fillStyle="#e6e4de";c.fillRect(0,0,w,h);c.fillStyle="#1a1d20";c.textAlign="center";c.textBaseline="middle";
        c.font="700 56px system-ui,sans-serif";c.fillText("ZEROONE",w/2,h*0.52);
      },384,96,0.22);
      const yJ=gY(27.5);
      signPanel(body,3.8,0.74,-11.54,yJ+4.65,27.2,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#24282e";c.fillRect(0,0,w,h);c.fillStyle="#e8e6e0";c.textAlign="center";c.textBaseline="middle";
        c.font="700 42px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("翡 翠 中 心",w/2,h*0.38);
        c.font="600 22px system-ui,sans-serif";c.fillText("JADE CENTRE · 98 WELLINGTON ST",w/2,h*0.76);
      },480,110,0.22);
      signPanel(body,4.8,0.82,-18.2,yJ+4.25,35.96,0,(c,w,h)=>{
        c.fillStyle="#8a1e24";c.fillRect(0,0,w,h);c.fillStyle="#f8df8a";c.textAlign="center";c.textBaseline="middle";
        c.font="700 48px 'Noto Serif TC','PingFang HK',serif";c.fillText("沾 仔 記  TSIM CHAI KEE",w/2,h*0.52);
      },512,96,0.30);
    }

    // LUSH, 7-ELEVEN, SWATOW CHURCH, JAMIA MOSQUE, LINLEE, ONE DIM SUM, THE MOOD, NATURES VILLAGE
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
    {
      const y0=gY(-21.0);
      const paintLush=(c,w,h)=>{c.fillStyle="#1d2024";c.fillRect(0,0,w,h);c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";c.font="800 84px system-ui,sans-serif";c.fillText("L U S H",w/2,h*0.52);};
      signPanel(body,4.6,1.05,-6.82,y0+4.55,-21.0,Math.PI/2,paintLush,420,110,0.40);
      signPanel(body,4.8,1.05,-13.2,y0+4.55,-25.08,Math.PI,paintLush,420,110,0.40);
      bBox(body,darkMetal,-6.25,y0+7.8,-24.6,1.35,1.25,0.22);
      const paintSpa=(c,w,h)=>{c.fillStyle="#181b1f";c.fillRect(0,0,w,h);c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";c.font="800 54px system-ui,sans-serif";c.fillText("LUSH",w/2,h*0.36);c.font="700 44px system-ui,sans-serif";c.fillText("SPA",w/2,h*0.72);};
      signPanel(body,1.30,1.20,-6.25,y0+7.8,-24.47,0,paintSpa,256,240,0.36);
      signPanel(body,1.30,1.20,-6.25,y0+7.8,-24.73,Math.PI,paintSpa,256,240,0.36);
    }
    {
      const y7=gY(-21.5);
      signPanel(body,7.6,0.92,4.72,y7+4.04,-25.6,-Math.PI/2,paint711,512,96,0.52);
      signPanel(body,5.2,0.92,8.35,y7+4.04,-30.56,Math.PI,paint711,420,96,0.52);
      signPanel(body,7.8,3.2,4.80,y7+1.82,-25.6,-Math.PI/2,paint711Int,512,280,0.56);
      const y7s=gY(64.0);
      signPanel(body,5.6,0.88,5.64,y7s+3.95,64.0,-Math.PI/2,paint711,420,96,0.50);
      const y7e=gY(-218.0);
      signPanel(body,8.8,0.92,4.2,y7e+3.95,-225.72,Math.PI,paint711,512,96,0.54);
      signPanel(body,8.4,3.1,4.2,y7e+1.80,-225.65,Math.PI,paint711Int,512,280,0.54);
      signPanel(body,2.8,0.68,7.4,y7e+5.25,-225.66,Math.PI,(c,w,h)=>{
        c.fillStyle="#eeeae3";c.fillRect(0,0,w,h);c.fillStyle="#181c22";c.textAlign="center";c.textBaseline="middle";
        c.font="700 68px system-ui,sans-serif";c.fillText("urban:",w/2,h*0.52);
      },256,84,0.16);
      signPanel(body,5.2,0.86,-9.66,y7e+4.8,-218.0,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#b87e74";c.fillRect(0,0,w,h);c.strokeStyle="#eeeae3";c.lineWidth=4;c.strokeRect(4,4,w-8,h-8);
        c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";
        c.font="700 42px 'Noto Serif TC','PingFang HK',sans-serif";c.fillText("基督教香港潮人生命堂",w/2,h*0.38);
        c.font="600 22px system-ui,sans-serif";c.fillText("HONG KONG SWATOW CHRISTIAN CHURCH",w/2,h*0.76);
      },560,112,0.22);
      const yM=gY(-370.0);
      signPanel(body,4.6,0.84,-7.35,yM+4.4,-370.5,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#245c46";c.fillRect(0,0,w,h);c.strokeStyle="#e0c268";c.lineWidth=5;c.strokeRect(6,6,w-12,h-12);
        c.fillStyle="#f4e6b4";c.textAlign="center";c.textBaseline="middle";
        c.font="700 40px 'Noto Serif TC','PingFang HK',sans-serif";c.fillText("回 教 清 真 禮 拜 總 堂",w/2,h*0.38);
        c.font="700 24px Georgia,serif";c.fillText("JAMIA MOSQUE · EST. 1890",w/2,h*0.76);
      },512,112,0.24);
    }
    {
      const yL=gY(-41.0);
      for(let s=0;s<9;s++) bBox(body,darkMetal,2.48,yL+0.35+s*0.29,-42.5,0.03,0.04,2.44);
      const duckYel=kit.mat(0xf5c828,.42,.04), duckOrng=kit.mat(0xe86c20,.45,.04);
      const duckS=new T.Mesh(new T.SphereGeometry(0.54,10,8),duckYel);duckS.position.set(Lx(5.4),yL+1.95,Lz(-39.68));body.add(duckS);
      const duckH=new T.Mesh(new T.SphereGeometry(0.36,10,8),duckYel);duckH.position.set(Lx(5.4),yL+2.58,Lz(-39.65));body.add(duckH);
      bBox(body,duckOrng,5.4,yL+2.48,-39.28,0.28,0.12,0.22);
      const paintLinlee=(c,w,h)=>{
        c.fillStyle="#5eb348";c.fillRect(0,0,w,h);c.fillStyle="#e9ffdc";c.textAlign="center";c.textBaseline="middle";
        c.font="900 62px system-ui,sans-serif";c.fillText("LINLEE®",w/2,h*0.35);
        c.fillStyle="#ffffff";c.font="700 44px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("〈手打〉檸檬茶",w/2,h*0.74);
      };
      signPanel(body,5.2,1.25,5.4,yL+3.85,-39.68,0,paintLinlee,420,128,0.44);
      signPanel(body,5.2,1.25,2.48,yL+3.85,-42.5,-Math.PI/2,paintLinlee,420,128,0.44);
      signPanel(body,7.4,0.95,13.0,yL+4.05,-40.02,0,(c,w,h)=>{
        c.fillStyle="#dcd6c8";c.fillRect(0,0,w,h);c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";
        c.shadowColor="#ffb850";c.shadowBlur=10;c.font="700 54px system-ui,sans-serif";c.fillText("ONE DIM SUM  一點心",w/2,h*0.52);
      },640,104,0.54);
      const yM=gY(-44.0);
      const g=new T.Group();g.position.set(Lx(-24.2),0,Lz(-45.2));g.rotation.y=-0.58;body.add(g);
      signPanel(g,2.3,0.42,-4.55,yM+3.65,6.84,0,(c,w,h)=>{
        c.fillStyle="#eeeae3";c.fillRect(0,0,w,h);c.fillStyle="#22262c";c.textAlign="center";c.textBaseline="middle";
        c.font="700 44px system-ui,sans-serif";c.fillText("THE MOOD",w/2,h*0.52);
      },320,72,0.22,false,true);
      const y36=gY(-37.0);
      const g2=new T.Group();g2.position.set(Lx(-30.4),0,Lz(-37.8));g2.rotation.y=-0.58;body.add(g2);
      signPanel(g2,5.4,0.72,0,y36+3.85,5.12,0,(c,w,h)=>{
        c.fillStyle="#f4f2ec";c.fillRect(0,0,w,h);c.fillStyle="#28683e";c.textAlign="center";c.textBaseline="middle";
        c.font="700 42px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("樂 健 坊  Natures Village",w/2,h*0.52);
      },480,84,0.26,false,true);
    }

    // Cultural poster frames mid-bay along Cochrane St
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
    // 11. FEATHERED ALPHA-TESTED PALM PLANTERS (05/07.jpg!), BROKEN GUARDRAILS, SIGNALS, DRAINAGE & ROAD ARROWS
    // =======================================================================
    const rng=hk.rng(58019);
    const palmGeo=buildFeatheredPalmGeo();
    const palmMats=[];
    for(const [pz0,pz1] of [[56.0,67.5],[12.5,21.5],[-2.5,7.5],[-16.5,-7.5]]){
      const pm=(pz0+pz1)/2,plen=pz1-pz0,yLo=gY(pz1),yHi=gY(pz0);
      const wallBot=Math.max(0.0,yLo),wallTop=yHi+0.72;
      bBox(ground,tealTile,0.0,(wallBot+wallTop)/2,pm,2.08,wallTop-wallBot,plen);
      bBox(ground,granite,0.0,wallTop+0.04,pm,2.16,0.08,plen+0.08);
      bBox(ground,soilDark,0.0,wallTop+0.06,pm,1.84,0.05,plen-0.22);
      hk.contact(ground,Lx(0.0),wallBot+0.03,Lz(pm),2.6,plen+0.6,0.42);
      // Lush feathered alpha-tested tropical palms + soft leafy underplanting (05/07.jpg!)
      const nPalms=Math.max(5,Math.round(plen*0.72));
      for(let i=0;i<nPalms;i++){
        const sz=pz0+0.75+(plen-1.5)*(i/(nPalms-1))+(rng()-0.5)*0.22, sx=(rng()-0.5)*0.52;
        const sc=1.08+rng()*0.34;
        pushM(palmMats,sx,wallTop+0.05,sz,rng()*Math.PI*2,sc,sc*(1.05+rng()*0.26),sc);
      }
      const nShrub=Math.max(12,Math.round(plen*1.6));
      for(let i=0;i<nShrub;i++){
        const sz=pz0+0.40+(plen-0.8)*(i/(nShrub-1))+(rng()-0.5)*0.20, sx=(rng()-0.5)*0.88, sy=wallTop+0.04;
        pushM(shrubMats,sx,sy,sz,rng()*Math.PI*2,0.72+rng()*0.28,0.62+rng()*0.26,0.72+rng()*0.28);
      }
    }
    // Robinson Rd Pocket Rest Terrace wooden benches + grounded solid stair cheek walls & bottom landing plinth (ZERO floating green polygons under bridge! 18.jpg!)
    {
      const ty=gY(-494.0)+(flatMap?0.30:5.65);
      for(const bz of [-494.5,-490.0]){
        bBox(ground,woodWarm,17.2,ty+0.44,bz,0.55,0.08,1.85);
        bBox(ground,darkMetal,17.2,ty+0.22,bz-0.65,0.48,0.44,0.08);
        bBox(ground,darkMetal,17.2,ty+0.22,bz+0.65,0.48,0.44,0.08);
      }
      // Solid grounded side cheek walls & bottom granite landing plinth closing exitStairs[4] bottom cleanly on Robinson Rd south sidewalk (18-r4.jpg!)
      const yRobG=gY(-506.0), yRobTop=spanByRef["RobS"][4]-0.1;
      for(let s=0;s<6;s++){
        const xA=-14.5+s*3.0, xB=xA+3.05;
        const tMid=(s+0.5)/6;
        const ySt=yRobTop*(1-tMid)+(yRobG+0.22)*tMid;
        const hW=Math.max(0.35,ySt-yRobG-0.18);
        bBox(body,girderWarm,(xA+xB)*0.5,yRobG+hW*0.5,-506.0,3.06,hW,2.16);
      }
      bBox(body,granite,3.6,yRobG+0.24,-506.0,3.2,0.48,2.45);
      bBox(body,granite,5.6,yRobG+0.12,-506.0,1.2,0.24,2.45);
      hk.contact(ground,Lx(4.2),yRobG+0.03,Lz(-506.0),3.2,2.8,0.44);
    }
    // Close-tier urban horizon closure buildings (0 KB distant script cost! Closes 11-r4, 18-r4 & 19-r4 sky gaps cleanly!)
    {
      // A. 16-30 Lyndhurst Terrace 6F commercial shophouse west of LUSH (xOld >= -35.2, +11.9 m clear of Tai Kwun! Closes 11-r4 right sky gap!)
      const y16=gY(-20.0), y16Bot=flatMap?0.0:Math.max(0.0,y16-0.5), h16=22.0;
      bBox(body,plasterCream,-27.5,(y16Bot+y16+h16)*0.5,-19.4,15.4,y16+h16-y16Bot,10.8);
      bBox(roof,roofLight,-27.5,y16+h16+0.06,-19.4,15.0,0.12,10.4);
      bBox(body,darkMetal,-27.5,y16+2.1,-24.85,14.2,3.8,0.22);
      bBox(body,shopGlow,-27.5,y16+2.0,-24.95,13.4,3.4,0.06);
      bBox(body,shopGlass,-27.5,y16+2.0,-25.00,13.6,3.5,0.03);
      for(let k=0;k<5;k++) bBox(body,darkMetal,-33.2+k*2.85,y16+2.0,-25.02,0.09,3.5,0.08);
      bBox(body,granite,-27.5,y16+0.12,-25.02,14.4,0.24,0.36);
      for(let fl=1;fl<=5;fl++){
        const fy=y16+fl*3.4+1.3;
        for(let k=0;k<4;k++){
          const wx=-33.2+k*3.8;
          bBox(body,winGlass,wx,fy,-24.85,2.4,1.65,0.06);
          bBox(body,concreteHood,wx,fy+0.92,-25.02,2.65,0.12,0.34);
        }
      }
      if(!flatMap){
        // B. Robinson Rd far-west turning backdrop tower & granite wall closing far asphalt horizon into sky (18-r4.jpg! Viewer-only, zero flatMap effect!)
        const yRb=gY(-500.0);
        bBox(ground,retainStone,-38.8,yRb+2.2,-499.5,2.2,4.6,22.0);
        bBox(body,plasterCream,-42.5,yRb+14.5,-499.5,7.2,29.0,20.0);
        bBox(roof,roofLight,-42.5,yRb+29.1,-499.5,6.8,0.16,19.6);
        for(let fl=1;fl<=8;fl++){
          const fy=yRb+fl*3.2+1.2;
          for(let k=0;k<4;k++){
            const wz=-506.5+k*4.6;
            bBox(body,winGlass,-38.86,fy,wz,0.06,1.65,2.8);
            bBox(body,concreteHood,-38.72,fy+0.92,wz,0.34,0.12,3.0);
          }
        }
        // C. Conduit Rd right-side white tiled square-window residential tower wing (19.jpg! Viewer-only, zero flatMap effect!)
        const yCd=gY(-548.0);
        bBox(body,voronoiWhite,-42.4,yCd+17.0,-547.2,9.8,34.0,22.6);
        bBox(roof,roofLight,-42.4,yCd+34.1,-547.2,9.4,0.16,22.2);
        for(let fl=1;fl<=9;fl++){
          const fy=yCd+fl*3.3+1.4;
          for(let k=0;k<3;k++){
            const wx=-45.4+k*3.0;
            bBox(body,darkMetal,wx,fy,-558.56,1.55,1.55,0.12);
            bBox(body,winGlass,wx,fy,-558.60,1.35,1.35,0.06);
            bBox(body,concreteHood,wx,fy+0.88,-558.72,1.72,0.12,0.32);
          }
        }
      }
    }
    commitIM(ground,palmGeo,palmFrondMat,palmMats);
    commitIM(ground,shrubCardGeo,shrubCardMat,shrubMats);

    // Galvanized HK Highways Dept tubular street pedestrian guardrails — CLEANLY BROKEN around EVERY pier, planter & litter bin! (02/08/11/14/18/29.jpg!)
    function addGalvGuardrail(x0,z0,x1,z1){
      const y0=gY(z0)+0.06, y1=gY(z1)+0.06, len=Math.hypot(x1-x0,z1-z0);
      spanBox(body,galvSteel,x0,y0+0.96,z0,x1,y1+0.96,z1,0.048,0.048);
      spanBox(body,galvSteel,x0,y0+0.54,z0,x1,y1+0.54,z1,0.036,0.036);
      const nPosts=Math.max(2,Math.round(len/1.6));
      for(let i=0;i<=nPosts;i++){
        const t=i/nPosts, px=x0+(x1-x0)*t, pz=z0+(z1-z0)*t, py=gY(pz)+0.06;
        bCyl(body,galvSteel,px,py,pz,px,py+0.96,pz,0.026,6);
      }
    }
    addGalvGuardrail(-3.4, 110.2,  0.4, 110.2); // QRC 2021 kerb guardrail west of tiled column (29.jpg!)
    addGalvGuardrail( 2.8, 110.2,  6.2, 110.2); // QRC 2021 kerb guardrail east of traffic pole (29.jpg!)
    addGalvGuardrail( 2.0,  36.0,  2.0,  24.0); // Cochrane St east kerb (07.jpg!)
    addGalvGuardrail( 2.0,   6.0,  2.0, -14.0);
    addGalvGuardrail(-6.0,  47.2,-17.5,  47.2); // Wellington St corner kerb
    addGalvGuardrail(-7.4, -47.4, -2.0, -47.4); // Lyndhurst kerb — stops cleanly BEFORE concrete bridge piers (11.jpg!)
    addGalvGuardrail(-1.65,-141.5,-1.65,-144.3);// Shelley St east kerb south of planter (cleanly broken around planter & bin! 02/08.jpg!)
    addGalvGuardrail(-1.65,-150.4,-1.65,-161.2);// Shelley St east kerb north of purple bin (ZERO piercing!)
    addGalvGuardrail(-8.8,-142.0, -8.8,-161.2); // Shelley St west sidewalk slope rail (14.jpg!)
    addGalvGuardrail(-9.0,-171.0, -9.0,-224.0); // Staunton-Elgin pedestrian slope rail (14.jpg!)
    addGalvGuardrail(-2.2,-171.0, -2.2,-224.0);
    addGalvGuardrail(-18.5,-504.7, 14.0,-504.7);// Robinson Rd south raised sidewalk terrace kerb rail (18.jpg!)

    // HK Traffic Signals (29.jpg QRC pedestrian signal right in front of tiled round column + Wellington / Hollywood / Elgin signals!)
    function addTrafficSignal(x,z,rotY,hasVehicleHead=false){
      const y=gY(z)+0.06;
      const sg=new T.Group();sg.position.set(Lx(x),y,Lz(z));sg.rotation.y=rotY;body.add(sg);
      tube(sg,darkMetal,0,1.85,0,0.065,3.70,0.065,8);
      box(sg,whiteTile,0,1.20,0,0.138,0.42,0.138); // HK pole white stripe band
      box(sg,darkMetal,0,2.55,0.14,0.26,0.56,0.20); // Pedestrian green-man / red-man box
      box(sg,stopRed,0,2.68,0.245,0.14,0.14,0.02);
      box(sg,arrowGreen,0,2.42,0.245,0.14,0.14,0.02);
      if(hasVehicleHead){
        box(sg,darkMetal,0,3.45,0.16,0.32,0.88,0.24);
        box(sg,stopRed,0,3.72,0.285,0.16,0.16,0.02);
        box(sg,lampAmber,0,3.45,0.285,0.16,0.16,0.02);
        box(sg,arrowGreen,0,3.18,0.285,0.16,0.16,0.02);
      }
      hk.contact(ground,Lx(x),y,Lz(z),0.65,0.65,0.38);
    }
    addTrafficSignal( 2.0, 109.6, 0.0,  true ); // 29.jpg QRC traffic light right in front of x=1.5 tiled round column!
    addTrafficSignal(-7.4,  47.0, 0.2,  true ); // Wellington St intersection
    addTrafficSignal(-9.6, -47.2, 0.6,  true ); // Lyndhurst / Hollywood Rd (11.jpg!)
    addTrafficSignal(-9.4,-227.5, 0.0,  false); // Elgin St pedestrian signal (13.jpg!)

    // Cast-iron street drainage grates (03/07.jpg) & rectangular manhole covers on Shelley St slope (14.jpg!)
    const grateTex=hk.canvas(128,128,(c,w,h)=>{
      c.fillStyle="#2c3035";c.fillRect(0,0,w,h);
      c.fillStyle="#525860";c.strokeStyle="#525860";c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);
      for(let x=14;x<w-10;x+=14) c.fillRect(x,10,6,h-20);
      c.fillRect(8,h/2-4,w-16,8);
    });
    const grateMat=new T.MeshStandardMaterial({map:grateTex,roughness:0.62,metalness:0.48});
    const grateMats=[];
    for(const [gx,gz,sx,sz] of [
      [ 1.8, 102.0, 0.62, 0.44],[ 1.8,  86.0, 0.62, 0.44],[ 1.8,  68.0, 0.62, 0.44],
      [ 1.8,  26.0, 0.62, 0.44],[ 1.8,   4.0, 0.62, 0.44],[ 1.8, -14.0, 0.62, 0.44],
      [-3.5,  14.0, 0.56, 0.56],[-3.5,  -8.0, 0.56, 0.56],
      [-4.9,-142.9, 2.50, 0.36],[-2.5,-141.2, 0.74, 0.56],[-7.2,-142.0, 0.60, 0.46], // 11E entry trench grate & manhole covers (03/08/14.jpg!)
      [-2.6,-152.5, 0.74, 0.56],[-7.5,-158.0, 0.74, 0.56],[-7.6,-178.0, 0.70, 0.54],
      [-2.8,-196.0, 0.60, 0.46],[-7.8,-214.0, 0.70, 0.54],[-8.0,-244.0, 0.70, 0.54],[-2.4,-298.0, 0.70, 0.54],
    ]){
      pushM(grateMats,gx,gY(gz)+0.085,gz,0,sx,0.03,sz);
    }
    commitIM(ground,new T.BoxGeometry(1,1,1),grateMat,grateMats);

    // Properly scaled weathered Hong Kong fire hydrants (0.68 m tall, slender 0.085 m barrel — NO cartoon giant!)
    const hydRed=kit.mat(0x9e2428,.56,.16);
    hk.weathered(hydRed,0.5,1.2);
    for(const [hx,hz] of [[4.8,74.0],[-8.2,37.8],[2.8,-38.6],[-8.8,-165.0],[-1.8,-231.0],[11.0,-497.0]]){
      const hy=gY(hz)+0.10;
      bCyl(ground,hydRed,hx,hy,hz,hx,hy+0.68,hz,0.085,8);
      bCyl(ground,hydRed,hx,hy+0.66,hz,hx,hy+0.74,hz,0.060,8);
      bBox(ground,hydRed,hx,hy+0.44,hz,0.24,0.09,0.09);
      hk.contact(ground,Lx(hx),hy-0.06,Lz(hz),0.45,0.45,0.34);
    }

    // Authentic HK Government FEHD purple round litter bins (02.jpg!) + Mid-Levels orange bins (strictly clear of guardrails & signposts!)
    const binPurple=kit.mat(0x5b3b7c,.48,.10), binOrange=kit.mat(0xd85c22,.50,.08);
    for(const [bx,bz,isOrange] of [
      [ 3.8, 105.0, false],[ 3.9,  47.5, false],[-5.6,  22.2, false],[ 3.8, -27.5, false],
      [-6.6, -25.8, false],[-1.85,-149.4,false],[-8.6,-167.0, false],[-8.6,-229.0, false],
      [16.0,-492.0, true ],[-37.4,-560.8, true ],
    ]){
      const by=gY(bz)+0.10;
      bCyl(ground,isOrange?binOrange:binPurple,bx,by,bz,bx,by+0.86,bz,0.20,10);
      bCyl(ground,steelSatin,bx,by+0.86,bz,bx,by+0.94,bz,0.21,10);
      bBox(ground,innerDark,bx,by+0.62,bz+0.19,0.18,0.14,0.04);
      hk.contact(ground,Lx(bx),by-0.06,Lz(bz),0.68,0.68,0.36);
    }

    // Road markings, kerbs, zebra crossings & crisp white carriageway lane arrows (QRC 29.jpg, Lyndhurst 11.jpg, Elgin 13.jpg, Robinson 18.jpg!)
    for(const dz of [39.45,39.68,46.35,46.58]) spanBox(ground,yellowSafety,-23.0,gY(dz)+0.05,dz,16.5,gY(dz)+0.05,dz,0.10,0.02);
    for(const dx of [2.25,2.45,7.35,7.55]) spanBox(ground,yellowSafety,dx,gY(36.0)+0.05,36.0,dx,gY(-26.0)+0.05,-26.0,0.10,0.02);
    // QRC dashed white lane centerline (29.jpg!)
    for(let k=0;k<7;k++) spanBox(ground,whiteTile,-18.0+k*5.5,gY(110.8)+0.05,110.8,-15.2+k*5.5,gY(110.8)+0.05,110.8,0.16,0.02);
    // Zebra crossing stripes at Wellington St & Lyndhurst (Elgin/Staunton aligned cleanly inside kerbs by kind==="cross"!)
    for(let i=-3;i<=3;i++) bBox(ground,whiteTile,i*1.15+3.5,gY(43.0)+0.05,43.0,0.52,0.02,2.4);
    for(let i=-2;i<=2;i++) bBox(ground,whiteTile,-4.8+i*1.10,gY(-46.5)+0.05,-46.5,0.48,0.02,2.2);
    // Lyndhurst Terrace bold white carriageway lane dashes & foreground straight road turn arrow (11.jpg!)
    for(let k=0;k<6;k++){
      const lx0=-18.0+k*6.4, lx1=lx0+3.2;
      const lz0=-31.8-(lx0+18.0)*0.18, lz1=-31.8-(lx1+18.0)*0.18;
      spanBox(ground,whiteTile,lx0,gY(lz0)+0.08,lz0,lx1,gY(lz1)+0.08,lz1,0.16,0.02);
    }
    spanBox(ground,whiteTile,-4.5,gY(-42.5)+0.09,-42.5,-8.5,gY(-41.8)+0.09,-41.8,0.30,0.02);
    spanBox(ground,whiteTile,-7.4,gY(-42.4)+0.09,-42.4,-8.7,gY(-41.8)+0.09,-41.8,0.22,0.02);
    spanBox(ground,whiteTile,-7.2,gY(-41.3)+0.09,-41.3,-8.7,gY(-41.8)+0.09,-41.8,0.22,0.02);
    // Road center lane dashes on Hollywood Rd & crisp double white curved centerline on Robinson Rd (18.jpg!)
    for(let k=0;k<6;k++) spanBox(ground,whiteTile,-26.0+k*7.2,gY(-96.0)+0.05,-96.0,-22.5+k*7.2,gY(-96.0)+0.05,-96.0,0.14,0.02);
    for(const roff of [-0.14, 0.14]){
      for(let k=0;k<9;k++){
        const rx0=-34.0+k*6.8, rx1=rx0+6.8;
        const rz0=-500.2+roff+(rx0<-6?(-6-rx0)*0.04:(rx0+6)*0.045), rz1=-500.2+roff+(rx1<-6?(-6-rx1)*0.04:(rx1+6)*0.045);
        spanBox(ground,whiteTile,rx0,gY(rz0)+0.07,rz0,rx1,gY(rz1)+0.07,rz1,0.12,0.02);
      }
    }

    // Instanced Hong Kong wall-mounted A/C units across Central, SoHo & Mid-Levels facades
    const acMats=[];
    for(let fl=2;fl<=4;fl++) for(const az of [-15.2,-9.8,-3.5,0.5,4.5,9.5,14.2]) pushM(acMats,-8.85+(az<-6?1.15:0),gY(az)+fl*3.1+1.55,az);
    for(let fl=1;fl<=3;fl++) for(const az of [-28.0,-23.0,-18.0,-14.5]) pushM(acMats,4.62,gY(-21.5)+fl*3.3+1.45,az);
    for(let fl=1;fl<=4;fl++) for(const az of [58.0,63.0,68.0]) pushM(acMats,-5.92,gY(az)+fl*3.3+1.3,az);
    for(let fl=1;fl<=3;fl++) for(const az of [-114.0,-134.0,-142.0,-155.0,-180.0,-188.0,-196.0,-242.0,-252.0,-295.0,-332.0]) pushM(acMats,-9.85,gY(az)+fl*3.2+1.4,az);
    for(let fl=1;fl<=3;fl++) for(const az of [-154.0,-180.0,-194.0,-214.0,-221.0,-244.0,-254.0]) pushM(acMats,-0.25,gY(az)+fl*3.2+1.35,az);
    for(let fl=1;fl<=3;fl++) for(const az of [-462.0,-474.0,-516.0,-522.0]) pushM(acMats,29.9,gY(az)+fl*3.3+1.4,az);
    commitIM(body,new T.BoxGeometry(0.56,0.40,0.50),acWhite,acMats);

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
    bBox(nightGroup,warmAccent,-8.86,gY(4.8)+4.08,4.8,0.12,0.08,4.5);
    bBox(nightGroup,warmAccent,5.4,gY(-41.0)+4.68,-39.65,5.3,0.10,0.08);
    bBox(nightGroup,warmAccent,4.2,gY(-218.0)+4.45,-225.7,8.8,0.10,0.08);

    // Viewer-only atmospheric point lights along the full 800 m climb (NEVER in mapExterior!)
    if(!hk.atlas){
      for(const [col,inten,dist,lx,ly,lz] of [
        [0xd8eeff, 34, 48,   0.0,  10.0,  80.0],
        [0xffd699, 36, 36,  -6.0,  12.0,   4.8],
        [0xffe0a0, 34, 38,  -4.0,  17.0, -36.0],
        [0xd8f4ff, 34, 52,  -6.5,  66.0,-222.0],
        [0xd8f0ff, 34, 52,  -4.0,  96.0,-370.0],
        [0xffe6b8, 38, 56,   4.0, 122.0,-502.0],
        [0xffe8c0, 34, 44, -34.0, 138.0,-556.0],
      ]){
        const pt=new T.PointLight(col,inten,dist,1.5);
        pt.position.set(Lx(lx),ly,Lz(lz));
        nightGroup.add(pt);
      }
    }
  }

  return {build,nightGroup};
};
