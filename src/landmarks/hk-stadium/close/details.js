// Hong Kong Stadium close-exterior & viewer architectural details (loaded on demand in close/).
// Mounts all 5 Blender 5.2.6 LTS sculpted geometries identically in mapExterior & viewer (53 instances),
// plus 100% photo-verified compact architectural signage (ZERO unverified text!), flush alpha-cutout
// thrust-block lettering, detailed HKJC bronze medallion, deep recessed 4-leaf transparent red iron
// Executive Level portal with climbing vines, translucent NW Pavilion atrium escalators, sunken Box Office
// stairs/accordion barriers, recessed dark vomitories, pitch furniture & night match floodlight rig.
window.hkStadiumCloseDetails=({T,hk,M,groups,helpers,data})=>{
  const {pitchGrp,bowlGrp,concourseGrp,roofGrp,nightGrp,roadGrp,rotunda,bridgeGrp,nwPav}=groups;
  const {boxGeo,cylGeo,addBox,makeInst,M4,rodMat}=helpers;
  const {rakerSlots,floodSlots,landingTier,nTiers}=data;

  function signPlane(parent,w,h,x,y,z,ry,cw,ch,paint,opts={}){
    const {emissive=0,rx=0,rz=0,alpha=false}=opts;
    const tex=hk.canvas(cw,ch,paint);
    tex.anisotropy=4;
    const mat=new T.MeshStandardMaterial({
      map:tex,roughness:.48,metalness:.06,
      transparent:alpha,alphaTest:alpha?.12:0,depthWrite:!alpha,
      polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
      emissive:emissive?0xffffff:0x000000,
      emissiveMap:emissive?tex:null,
      emissiveIntensity:emissive
    });
    const m=new T.Mesh(new T.PlaneGeometry(w,h),mat);
    m.position.set(x,y,z);m.rotation.set(rx,ry,rz);
    parent.add(m);
    return {mesh:m,mat};
  }

  // Compact 3D brushed-aluminium framed architectural lightbox sign (fixes flat giant poster look — 32.jpg, 01.jpg!)
  function lightboxSign(parent,w,h,d,x,y,z,ry,cw,ch,paint){
    addBox(parent,M.darkSteel,x,y,z,w+.08,h+.08,d,ry);
    const nx=Math.sin(ry),nz=Math.cos(ry);
    return signPlane(parent,w,h,x+nx*(d*.5+.030),y,z+nz*(d*.5+.030),ry,cw,ch,paint);
  }

  // Authentic Hong Kong Stadium dynamic red-circle sports emblem (verified verbatim from 29.jpg & 33.jpg!)
  function drawStadiumEmblem(ctx,cx,cy,r){
    ctx.save();
    ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fillStyle="#c9242b";ctx.fill();
    // Dynamic curved white running/stadium figure swooshes inside crimson disc (29.jpg, 33.jpg)
    ctx.strokeStyle="#f4f5f0";ctx.lineCap="round";
    ctx.lineWidth=r*.15;
    ctx.beginPath();ctx.moveTo(cx-r*.72,cy+r*.42);ctx.quadraticCurveTo(cx-r*.05,cy-r*.20,cx+r*.62,cy-r*.38);ctx.stroke();
    ctx.lineWidth=r*.13;
    ctx.beginPath();ctx.moveTo(cx-r*.48,cy+r*.72);ctx.quadraticCurveTo(cx+r*.12,cy+r*.10,cx+r*.68,cy+r*.20);ctx.stroke();
    ctx.lineWidth=r*.11;
    ctx.beginPath();ctx.moveTo(cx-r*.55,cy-r*.10);ctx.quadraticCurveTo(cx-.08*r,cy-r*.52,cx+r*.32,cy-r*.08);ctx.stroke();
    ctx.fillStyle="#f4f5f0";
    ctx.beginPath();ctx.arc(cx+r*.06,cy-r*.48,r*.14,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }

  // =========================================================================
  // 1. BLENDER 5.2.6 LTS SCULPTED HYBRID ASSETS (identical in mapExterior & viewer!)
  // =========================================================================

  // 1a. Doubly-Curved 12-Bay White PTFE Tensile Roof Wings (hkStadiumRoofMembrane x 2)
  const roofGeo=window.hkStadiumRoofMembrane(T);
  makeInst(roofGrp,roofGeo,M.ptfe,[M4(0,0,0,1,1,1,0),M4(0,0,0,1,1,1,Math.PI)]);

  // 1b. 240 m-Arc, 12 deg Inclined 36-Panel Smooth Tubular Steel Warren Main Arches (hkStadiumMainArch x 2)
  const archGeo=window.hkStadiumMainArch(T);
  makeInst(roofGrp,archGeo,M.archSteel,[M4(0,0,0,1,1,1,0),M4(0,0,0,1,1,1,Math.PI)]);

  // 1c. Sculpted Curved Concrete Raker Buttresses with Large Rounded-Triangle Cutouts (hkStadiumRakerFin x 25)
  const rakerGeo=window.hkStadiumRakerFin(T);
  const rakerMats=rakerSlots.map(r=>M4(r.x,r.y,r.z,1,r.yScale,1,r.ry));
  makeInst(concourseGrp,rakerGeo,M.concrete,rakerMats);

  // 1d. Smooth-Planed Fair-Faced Concrete Arch Thrust Blocks & Rounded Steel Clevis Pin-Hinges (hkStadiumThrustBlock x 4)
  const thrustGeo=window.hkStadiumThrustBlock(T);
  const thrustLocs=[
    {x:29.8,y:1.6,z:112.0,ry:0},
    {x:-29.8,y:1.6,z:112.0,ry:0},
    {x:29.8,y:1.6,z:-112.0,ry:Math.PI},
    {x:-29.8,y:1.6,z:-112.0,ry:Math.PI},
  ];
  makeInst(concourseGrp,thrustGeo,M.concreteThrust,thrustLocs.map(t=>M4(t.x,t.y,t.z,1,1,1,t.ry)));

  // 1e. Arch-Mounted 12-Lamp Stadium Floodlight Banks & Catwalk Gantries (hkStadiumFloodBank x 20)
  const floodGeo=window.hkStadiumFloodBank(T);
  makeInst(roofGrp,floodGeo,M.darkSteel,floodSlots.map(f=>M4(f.x,f.y,f.z,1,1,1,f.ry)));
  const lampStripMats=floodSlots.map(f=>M4(f.x-f.side*.58,f.y-1.24,f.z,.20,.84,7.6,f.ry,0,f.side*.56));
  makeInst(roofGrp,boxGeo,M.lampLens,lampStripMats);

  // =========================================================================
  // 2. PERMANENT ARCHITECTURAL SIGNAGE (100% VERBATIM FROM DATED PHOTOS — ZERO INVENTED TEXT!)
  // =========================================================================

  // 2a. Compact Recessed Central Bridge Plaque nested strictly INSIDE fascia beam: Emblem + "香港大球場 HONG KONG STADIUM" (33.jpg, 29.jpg, 32.jpg)
  lightboxSign(bridgeGrp,2.30,1.52,.10,0,3.34,1.31,0,512,340,(ctx,w,h)=>{
    ctx.fillStyle="#dfdfd9";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#aeb2ac";ctx.lineWidth=6;ctx.strokeRect(4,4,w-8,h-8);
    drawStadiumEmblem(ctx,w/2,92,48);
    ctx.fillStyle="#222d38";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 54px 'Noto Serif TC','Noto Sans TC',serif";
    ctx.fillText("香港大球場",w/2,208);
    ctx.font="700 31px 'Georgia',serif";
    ctx.fillText("HONG KONG STADIUM",w/2,276);
  });

  // 2b. Compact 3D Lightbox Entrance Signs over OPEN left/right sunken stair portals (32.jpg, 18.jpg, 01.jpg):
  //     "BOX OFFICE / 售票處", "出口 / OUT", "入口 / IN", "東院道55號"
  lightboxSign(bridgeGrp,1.95,1.08,.16,-11.0,2.96,1.35,0,384,216,(ctx,w,h)=>{
    ctx.fillStyle="#e2e3dc";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#545c62";ctx.lineWidth=8;ctx.strokeRect(8,8,w-16,h-16);
    ctx.fillStyle="#1f2c38";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 44px sans-serif";ctx.fillText("BOX OFFICE",w/2,76);
    ctx.font="700 46px 'Noto Sans TC',sans-serif";ctx.fillText("售票處",w/2,148);
  });
  lightboxSign(bridgeGrp,.88,1.08,.16,-12.82,2.96,1.35,0,160,216,(ctx,w,h)=>{
    ctx.fillStyle="#e0e1db";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#50585e";ctx.lineWidth=6;ctx.strokeRect(6,6,w-12,h-12);
    ctx.fillStyle="#1f2830";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 44px 'Noto Sans TC',sans-serif";ctx.fillText("出口",w/2,76);
    ctx.font="700 36px sans-serif";ctx.fillText("OUT",w/2,158);
  });
  lightboxSign(bridgeGrp,.88,1.08,.16,11.6,2.96,1.35,0,160,216,(ctx,w,h)=>{
    ctx.fillStyle="#e0e1db";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#50585e";ctx.lineWidth=6;ctx.strokeRect(6,6,w-12,h-12);
    ctx.fillStyle="#1f2830";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 44px 'Noto Sans TC',sans-serif";ctx.fillText("入口",w/2,76);
    ctx.font="700 36px sans-serif";ctx.fillText("IN",w/2,158);
  });
  lightboxSign(bridgeGrp,1.32,.46,.08,-15.1,2.90,1.32,0,280,104,(ctx,w,h)=>{
    ctx.fillStyle="#e4e6e0";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#82888c";ctx.lineWidth=4;ctx.strokeRect(4,4,w-8,h-8);
    ctx.fillStyle="#222a32";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 40px 'Noto Sans TC',sans-serif";ctx.fillText("東院道55號",w/2,h/2);
  });

  // 2c. Flush Embossed Alpha-Cutout Lettering DIRECTLY on Smooth Weathered Concrete Arch Thrust Blocks (02.jpg, 28.jpg, 30.jpg!)
  //     ZERO floating rectangular white boards! Mathematically aligned to planar thrust-block faces!
  for(const sx of [-1,1]){
    const tx=sx*29.8,ty=1.6,tz=112.0;
    // Front sloped nose plane: Z_local = 5.70 - (4.50/5.20)*Y_local, angle = atan2(4.5,5.2) = 0.7133 rad
    const noseAng=Math.atan2(4.5,5.2);
    const yLocN=2.45,zLocN=5.70-(4.5/5.2)*yLocN;
    signPlane(concourseGrp,1.32,3.55,tx,ty+yLocN+Math.sin(noseAng)*.032,tz+zLocN+Math.cos(noseAng)*.032,0,200,512,(ctx,w,h)=>{
      ctx.clearRect(0,0,w,h);
      ctx.fillStyle="#222a33";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="700 76px 'Noto Serif TC','Noto Sans TC',serif";
      ["香","港","大","球","場"].forEach((ch,i)=>ctx.fillText(ch,w/2,76+i*88));
    },{rx:-noseAng,alpha:true});

    // Outer flat concrete cheek plane: X_local = sx*(1.65 - 0.125*Y_local - 0.045*Z_local)
    // Exact outward unit normal in Three.js: (sx*0.9912, 0.1239, 0.0446)
    const yLocC=2.35,zLocC=1.55;
    const xLocC=sx*(1.65-0.125*yLocC-0.045*zLocC);
    const cheekNormal=new T.Vector3(sx,0.125,0.045).normalize();
    const cheekTex=hk.canvas(384,260,(ctx,w,h)=>{
      ctx.clearRect(0,0,w,h);
      ctx.fillStyle="#222a33";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="700 48px Georgia,serif";
      ctx.fillText("HONG",w/2,62);
      ctx.fillText("KONG",w/2,130);
      ctx.fillText("STADIUM",w/2,198);
    });
    cheekTex.anisotropy=4;
    const cheekMat=new T.MeshStandardMaterial({
      map:cheekTex,roughness:.52,metalness:.14,transparent:true,alphaTest:.12,depthWrite:false,
      polygonOffset:true,polygonOffsetFactor:-2
    });
    const cheekMesh=new T.Mesh(new T.PlaneGeometry(2.45,1.65),cheekMat);
    cheekMesh.position.set(tx+xLocC+cheekNormal.x*.032,ty+yLocC+cheekNormal.y*.032,tz+zLocC+cheekNormal.z*.032);
    cheekMesh.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),cheekNormal);
    concourseGrp.add(cheekMesh);
  }

  // 2d. Museum-Fidelity Patinated Dark-Green Bronze HKJC Medallion on Open-Upper Red Rotunda (04.jpg, 40.jpg, 33.jpg!)
  const crest=new T.Mesh(new T.CylinderGeometry(1.34,1.36,.12,32),M.goldBronze);
  crest.rotation.x=Math.PI/2;crest.position.set(0,2.55,6.68);
  rotunda.add(crest);
  signPlane(rotunda,2.58,2.58,0,2.55,6.76,0,512,512,(ctx,w,h)=>{
    ctx.clearRect(0,0,w,h);
    const cx=w/2,cy=h/2,R=244;
    // Deep patinated dark-green bronze face (04.jpg, 40.jpg!)
    ctx.fillStyle="#22332a";ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.fill();
    // Double bevelled champagne-gold cast bronze rim
    ctx.strokeStyle="#c9b27e";ctx.lineWidth=18;ctx.beginPath();ctx.arc(cx,cy,R-9,0,Math.PI*2);ctx.stroke();
    ctx.strokeStyle="#7c683d";ctx.lineWidth=4;ctx.beginPath();ctx.arc(cx,cy,R-22,0,Math.PI*2);ctx.stroke();
    ctx.strokeStyle="#d6c292";ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,R-28,0,Math.PI*2);ctx.stroke();
    // Detailed cast-gold relief engraving of twin-arched Hong Kong Stadium & NW Pavilion at top (40.jpg!)
    ctx.strokeStyle="#d5c08c";ctx.lineWidth=4.0;
    ctx.beginPath();ctx.ellipse(cx-58,cy-82,82,36,-0.24,Math.PI*1.05,Math.PI*1.98);ctx.stroke();
    ctx.beginPath();ctx.ellipse(cx+46,cy-88,88,42,0.16,Math.PI*1.02,Math.PI*1.95);ctx.stroke();
    ctx.lineWidth=2.2;
    for(let k=0;k<6;k++){
      const o=k*4;
      ctx.beginPath();ctx.ellipse(cx-58+o*.4,cy-80+o*.8,78-o*1.8,30-k*3.2,-0.24,Math.PI*1.08,Math.PI*1.92);ctx.stroke();
      ctx.beginPath();ctx.ellipse(cx+46-o*.3,cy-86+o*.8,82-o*1.8,34-k*3.5,0.16,Math.PI*1.06,Math.PI*1.90);ctx.stroke();
    }
    // Engraved stadium lower facade & NW pavilion terrace plinth
    ctx.strokeRect(cx-128,cy-54,256,12);
    ctx.strokeRect(cx+88,cy-72,56,20);
    // Flanking twin ornate Jockey Club monogram medallions (left & right of inscription in 40.jpg!)
    for(const sx of [-1,1]){
      const mx=cx+sx*158,my=cy+18;
      ctx.strokeStyle="#cfb882";ctx.lineWidth=3;
      ctx.beginPath();ctx.ellipse(mx,my,16,22,0,0,Math.PI*2);ctx.stroke();
      ctx.beginPath();ctx.moveTo(mx,my-34);ctx.lineTo(mx,my+36);ctx.stroke();
      ctx.beginPath();ctx.moveTo(mx-22,my);ctx.lineTo(mx+22,my);ctx.stroke();
    }
    // Engraved horizontal & vertical bilingual dedication plaque relief rhythm (clean graphic strokes, no micro-text pollution!)
    ctx.fillStyle="rgba(213,192,140,.78)";
    for(const [ry,rw] of [[cy-12,188],[cy+8,224],[cy+26,64],[cy+46,214],[cy+64,196]])ctx.fillRect(cx-rw/2,ry,rw,5);
    for(let c=-2;c<=3;c++)ctx.fillRect(cx+c*28-14,cy+88,6,92-(c<0?18:0));
  },{alpha:true});

  // 2e. NE Diagonal Upper-Level Escalator Beam: "東翼高層 UPPER LEVEL EAST" (02.jpg, 32.jpg, 01.jpg)
  signPlane(concourseGrp,18.0,1.55,-50.5,13.4,85.9,.42,1024,96,(ctx,w,h)=>{
    ctx.fillStyle="#d8dad4";ctx.fillRect(0,0,w,h);
    ctx.fillStyle="#1c2d42";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 48px 'Noto Sans TC',sans-serif";
    ctx.fillText("東翼高層  UPPER LEVEL EAST",w/2,h/2);
  },{rz:-.45});

  // 2f. Deep Recessed "Executive Level / 廂房層" Portal with 4 See-Through Red Iron Gates,
  //     Emerald-Green Bottom Louvers, Bright Interior Ramp, Pilasters, Info Board & Climbing Vines (37.jpg, 35.jpg!)
  const emLouverTex=hk.canvas(128,128,(ctx,w,h)=>{
    ctx.fillStyle="#1a764f";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=8){
      ctx.fillStyle="#269262";ctx.fillRect(0,y,w,4);
      ctx.fillStyle="#104e34";ctx.fillRect(0,y+4,w,3);
    }
  });
  emLouverTex.wrapS=emLouverTex.wrapT=T.RepeatWrapping;emLouverTex.repeat.set(2,3);
  const emLouverMat=new T.MeshStandardMaterial({map:emLouverTex,roughness:.54,metalness:.14});
  const gateMeshTex=hk.canvas(64,64,(ctx,w,h)=>{
    ctx.clearRect(0,0,w,h);
    ctx.strokeStyle="rgba(36,42,46,.52)";ctx.lineWidth=2;
    for(let i=0;i<=w;i+=8){
      ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,h);ctx.stroke();
      ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(w,i);ctx.stroke();
    }
  });
  gateMeshTex.wrapS=gateMeshTex.wrapT=T.RepeatWrapping;gateMeshTex.repeat.set(8,6);
  const gateMeshMat=new T.MeshStandardMaterial({map:gateMeshTex,transparent:true,alphaTest:.05,opacity:.55,depthWrite:false,side:T.DoubleSide});
  // High-resolution botanical alpha-cutout climbing ivy wall decal (replaces floating green cubes — 37.jpg!)
  const ivyTex=hk.canvas(512,512,(ctx,w,h)=>{
    ctx.clearRect(0,0,w,h);
    const ir=hk.rng(3791);
    const drawVine=(x0,y0,x1,y1,thick)=>{
      ctx.strokeStyle="#2d3b1e";ctx.lineWidth=thick;ctx.lineCap="round";
      ctx.beginPath();ctx.moveTo(x0,y0);
      const cx=(x0+x1)*.5+(ir()-.5)*46,cy=(y0+y1)*.5+(ir()-.5)*36;
      ctx.quadraticCurveTo(cx,cy,x1,y1);ctx.stroke();
      const steps=Math.max(14,Math.round(Math.hypot(x1-x0,y1-y0)/10));
      for(let i=0;i<=steps;i++){
        const t=i/steps,mt=1-t;
        const px=mt*mt*x0+2*mt*t*cx+t*t*x1,py=mt*mt*y0+2*mt*t*cy+t*t*y1;
        for(let c=0;c<3;c++){
          const lx=px+(ir()-.5)*38,ly=py+(ir()-.5)*30,ang=ir()*Math.PI*2;
          const sz=9+ir()*12;
          const g=52+Math.round(ir()*54),r=24+Math.round(ir()*32),b=18+Math.round(ir()*22);
          ctx.save();ctx.translate(lx,ly);ctx.rotate(ang);
          ctx.fillStyle=`rgb(${r},${g},${b})`;
          ctx.beginPath();
          ctx.moveTo(0,-sz*.6);
          ctx.bezierCurveTo(sz*.75,-sz*.85,sz*.95,sz*.25,0,sz*.95);
          ctx.bezierCurveTo(-sz*.95,sz*.25,-sz*.75,-sz*.85,0,-sz*.6);
          ctx.closePath();ctx.fill();
          ctx.strokeStyle=`rgba(148,178,94,${(.22+ir()*.22).toFixed(2)})`;ctx.lineWidth=1.2;
          ctx.beginPath();ctx.moveTo(0,-sz*.4);ctx.lineTo(0,sz*.72);ctx.stroke();
          ctx.restore();
        }
      }
    };
    // Dense naturalistic climbing ivy curtain along right pilaster & vertical concrete wall bay (37.jpg!)
    drawVine(340,510,330,20,4.5);
    drawVine(395,510,382,15,4.2);
    drawVine(448,510,435,30,3.8);
    drawVine(300,510,315,110,3.4);
    drawVine(365,390,260,310,2.8);
    drawVine(355,215,235,145,2.8);
    drawVine(345,130,185,95,2.6);
    drawVine(370,70,220,38,2.5);
    drawVine(420,280,480,190,3.0);
    drawVine(380,460,470,400,3.0);
  });
  ivyTex.anisotropy=4;
  const ivyDecalMat=new T.MeshStandardMaterial({
    map:ivyTex,roughness:.76,metalness:0,transparent:true,alphaTest:.32,
    polygonOffset:true,polygonOffsetFactor:-3,side:T.DoubleSide
  });
  // Secondary small creeping ivy sprig above right side of plaque (exact match to 37.jpg!)
  const ivySprigTex=hk.canvas(256,160,(ctx,w,h)=>{
    ctx.clearRect(0,0,w,h);
    const ir=hk.rng(3799);
    ctx.strokeStyle="#2c3a1d";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.moveTo(248,108);ctx.quadraticCurveTo(160,72,22,122);ctx.stroke();
    ctx.beginPath();ctx.moveTo(190,82);ctx.quadraticCurveTo(148,38,106,16);ctx.stroke();
    ctx.beginPath();ctx.moveTo(132,76);ctx.quadraticCurveTo(96,52,58,86);ctx.stroke();
    for(let i=0;i<140;i++){
      const t=ir(),px=24+t*222,py=104-Math.sin(t*Math.PI)*42+(ir()-.5)*46;
      const sz=5.5+ir()*7.5,ang=ir()*Math.PI*2;
      ctx.save();ctx.translate(px,py);ctx.rotate(ang);
      ctx.fillStyle=`rgb(${28+Math.round(ir()*34)},${58+Math.round(ir()*58)},${20+Math.round(ir()*22)})`;
      ctx.beginPath();
      ctx.moveTo(0,-sz*.6);ctx.bezierCurveTo(sz*.75,-sz*.8,sz*.9,sz*.25,0,sz*.9);
      ctx.bezierCurveTo(-sz*.9,sz*.25,-sz*.75,-sz*.8,0,-sz*.6);
      ctx.closePath();ctx.fill();
      ctx.restore();
    }
  });
  ivySprigTex.anisotropy=4;
  const ivySprigMat=new T.MeshStandardMaterial({
    map:ivySprigTex,roughness:.76,metalness:0,transparent:true,alphaTest:.30,
    polygonOffset:true,polygonOffsetFactor:-3,side:T.DoubleSide
  });
  // Aged rough matte dark weathered concrete apron outside Executive Level gates (replaces stark white tiled pad — 37.jpg!)
  const execApronTex=hk.canvas(256,256,(ctx,w,h)=>{
    const er=hk.rng(3711);
    ctx.fillStyle="#6c706a";ctx.fillRect(0,0,w,h);
    for(let i=0;i<180;i++){
      const x=er()*w,y=er()*h,rad=10+er()*36;
      const g=ctx.createRadialGradient(x,y,1,x,y,rad);
      g.addColorStop(0,er()<.5?"rgba(42,46,44,.16)":"rgba(138,140,132,.12)");
      g.addColorStop(1,"rgba(0,0,0,0)");
      ctx.fillStyle=g;ctx.fillRect(x-rad,y-rad,rad*2,rad*2);
    }
    for(let i=0;i<2600;i++){
      ctx.fillStyle=i%2?"rgba(32,36,34,.18)":"rgba(162,164,156,.12)";
      ctx.fillRect(er()*w,er()*h,2,2);
    }
  });
  execApronTex.wrapS=execApronTex.wrapT=T.RepeatWrapping;execApronTex.repeat.set(3,5);
  const execApronMat=new T.MeshStandardMaterial({map:execApronTex,roughness:.96,metalness:0});

  for(const side of [-1,1]){
    const xFace=side*83.2;
    // Deep recessed concrete portal surround (left/right jamb walls, top header & bright interior alcove back at +-79.8!)
    addBox(concourseGrp,M.concrete,side*81.5,5.35,24.0,3.4,3.1,9.6);          // Upper weathered concrete wall above doorway
    addBox(concourseGrp,M.concrete,side*81.5,1.90,20.0,3.4,3.8,1.8);          // South concrete jamb wall
    addBox(concourseGrp,M.concrete,side*81.5,1.90,28.0,3.4,3.8,1.8);          // North concrete jamb wall
    // Projecting weathered concrete vertical pilasters framing doorway & right wall bay (37.jpg!)
    addBox(concourseGrp,M.concrete,xFace+side*.16,3.45,19.35,.36,6.9,.65);
    addBox(concourseGrp,M.concrete,xFace+side*.16,3.45,28.55,.36,6.9,.65);
    // Top concrete horizontal drip ledge / beam cornice above plaque (37.jpg!)
    addBox(concourseGrp,M.concreteDark,xFace+side*.20,6.65,24.0,.45,.42,9.8);
    // Aged rough matte dark weathered concrete apron directly outside red gates blending into ring road (37.jpg! 3.5 cm above ring road -> zero z-fight!)
    addBox(roadGrp,execApronMat,xFace+side*2.25,.100,24.0,4.3,.050,11.6);
    // Bright sunlit recessed interior ramp vestibule & window frames clearly visible THROUGH the red iron gates (37.jpg!)
    addBox(concourseGrp,M.concreteWhite,side*79.9,2.1,24.0,.25,4.2,6.4);      // Pale sunlit rear interior wall
    addBox(concourseGrp,M.concreteDark,side*81.5,3.85,24.0,3.3,.25,6.4);      // Alcove ceiling soffit
    addBox(concourseGrp,M.concrete,side*80.9,1.35,24.0,.35,.95,5.6,0,0,0);    // Interior concrete ramp parapet
    addBox(concourseGrp,M.concrete,side*80.9,1.85,24.0,.35,1.15,5.6,0,.22,0); // Sloped interior concrete ramp stringer
    // White-framed interior vestibule glass windows visible through upper iron bars (37.jpg!)
    for(const wz of [22.2,24.0,25.8]){
      addBox(concourseGrp,M.glassTeal,side*80.08,2.65,wz,.08,1.45,1.35);
      addBox(concourseGrp,M.concreteWhite,side*80.14,2.65,wz-.68,.10,1.52,.09);
      addBox(concourseGrp,M.concreteWhite,side*80.14,2.65,wz+.68,.10,1.52,.09);
      addBox(concourseGrp,M.concreteWhite,side*80.14,2.65,wz,.10,.08,1.38);
    }
    // 4 Separate SEE-THROUGH Crimson-Red Steel-Framed Iron Gate Leaves recessed 0.25m inside doorway (37.jpg!)
    const xGate=xFace-side*.18;
    const leafW=1.42;
    for(let lf=0;lf<4;lf++){
      const zc=24.0-2.13+lf*leafW;
      // Outer red perimeter frame (2 stiles + top/bottom rails)
      addBox(concourseGrp,M.stadiumRed,xGate,1.90,zc-leafW*.48,.09,3.72,.08);
      addBox(concourseGrp,M.stadiumRed,xGate,1.90,zc+leafW*.48,.09,3.72,.08);
      addBox(concourseGrp,M.stadiumRed,xGate,3.72,zc,.10,.10,leafW);
      addBox(concourseGrp,M.stadiumRed,xGate,.08,zc,.10,.10,leafW);
      // 7 crisp horizontal red iron bars with open transparent gaps between them!
      for(let b=1;b<=7;b++)addBox(concourseGrp,M.stadiumRed,xGate,.08+b*.455,zc,.07,.065,leafW-.06);
      // Bottom 1/4: emerald-green corrugated horizontal metal louver panel (exact match to 37.jpg!)
      addBox(concourseGrp,emLouverMat,xGate-side*.03,.54,zc,.04,.84,leafW-.10);
      // Upper 3/4: subtle see-through fine wire mesh screen
      const meshP=new T.Mesh(new T.PlaneGeometry(leafW-.10,2.70),gateMeshMat);
      meshP.position.set(xGate-side*.03,2.35,zc);
      meshP.rotation.y=side*Math.PI/2;
      concourseGrp.add(meshP);
    }
    // Rounded-corner dark charcoal "Executive Level / 廂房層" plaque centered above portal (37.jpg!)
    signPlane(concourseGrp,2.25,.82,xFace+side*.06,4.78,24.0,side*Math.PI/2,320,120,(ctx,w,h)=>{
      ctx.clearRect(0,0,w,h);
      ctx.fillStyle="#1c2732";
      ctx.beginPath();ctx.roundRect(4,4,w-8,h-8,18);ctx.fill();
      ctx.fillStyle="#f2f5f7";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="700 34px sans-serif";ctx.fillText("Executive Level",w/2,40);
      ctx.font="700 30px 'Noto Sans TC',sans-serif";ctx.fillText("廂房層",w/2,86);
    },{alpha:true});
    // Wall-mounted dark rectangular info showcase board securely anchored on twin dark-grey horizontal cylindrical brackets (37.jpg!)
    const zInfo=24.0+side*-5.0;
    const zPilNear=side>0?19.35:28.55;
    addBox(concourseGrp,M.darkSteel,xFace+side*.54,4.25,zInfo,.16,1.35,2.25);
    // Two slim dark-grey horizontal cylindrical metal mounting brackets visibly anchoring left/near edge & back into concrete wall/pilaster (37.jpg!)
    const brGeo=new T.CylinderGeometry(.036,.036,.58,8);
    brGeo.rotateZ(Math.PI/2);
    for(const by of [4.62,3.88]){
      // Near visible bracket pair (left edge of display box in 37.jpg -> anchored cleanly into wall/pilaster!)
      const bNear=new T.Mesh(brGeo,M.darkSteel);
      bNear.position.set(xFace+side*.26,by,zInfo+side*1.04);
      concourseGrp.add(bNear);
      // Wall mounting flange plate on concrete face
      addBox(concourseGrp,M.darkSteel,xFace+side*.03,by,zInfo+side*1.04,.05,.15,.15);
      // Center pilaster anchor bracket
      const bMid=new T.Mesh(brGeo,M.darkSteel);
      bMid.position.set(xFace+side*.38,by,zPilNear);
      concourseGrp.add(bMid);
    }
    // Flat wall-hugging botanical climbing ivy decal panels strictly FLUSH with concrete wall & pilaster (ZERO floating cubes — 37.jpg!)
    const zRightBay=24.0+side*-3.75;
    const ivyWall=new T.Mesh(new T.PlaneGeometry(3.2,6.2),ivyDecalMat);
    ivyWall.position.set(xFace+side*.035,3.25,zRightBay);
    ivyWall.rotation.y=side*Math.PI/2;
    concourseGrp.add(ivyWall);
    const zPil=side>0?19.35:28.55;
    const ivyPil=new T.Mesh(new T.PlaneGeometry(1.15,6.2),ivyDecalMat);
    ivyPil.position.set(xFace+side*.365,3.25,zPil);
    ivyPil.rotation.y=side*Math.PI/2;
    concourseGrp.add(ivyPil);
    // Trailing horizontal ivy sprig creeping cleanly across upper right concrete above Executive Level plaque (37.jpg!)
    const ivySprig=new T.Mesh(new T.PlaneGeometry(2.1,1.3),ivySprigMat);
    ivySprig.position.set(xFace+side*.038,5.45,24.0+side*-1.85);
    ivySprig.rotation.y=side*Math.PI/2;
    concourseGrp.add(ivySprig);
  }

  // 2g. South-East & South-West Concrete Fascia Corner Lettering (verified in 24.jpg!)
  for(const [sx,txt] of [[-46.5,"HONG KONG STADIUM"],[46.5,"香港大球場"]]){
    signPlane(bowlGrp,11.2,1.15,sx,12.2,-78.5,sx<0?Math.PI*.18:-Math.PI*.18,512,64,(ctx,w,h)=>{
      ctx.fillStyle="#c8cac3";ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#1f2c38";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="700 36px 'Noto Sans TC',sans-serif";ctx.fillText(txt,w/2,h/2);
    });
  }

  // =========================================================================
  // 3. PITCH DETAILS: FINE-MESH GOALS, PENALTY ARCS, CORNER FLAGS, DUGOUTS,
  //    ADVERTISING-FREE PITCHSIDE BOARDS & GALVANIZED PERIMETER RAILINGS (10.jpg, 24.jpg, 31.jpg)
  // =========================================================================
  const goalMats=[];
  for(const s of [-1,1]){
    const gz=s*52.5;
    goalMats.push(
      M4(-3.66,1.44,gz,.13,2.44,.13),M4(3.66,1.44,gz,.13,2.44,.13),M4(0,2.64,gz,7.46,.13,.13),
      M4(-3.66,1.44,gz+s*2.1,.08,2.44,.08),M4(3.66,1.44,gz+s*2.1,.08,2.44,.08),
      M4(0,2.64,gz+s*2.1,7.40,.08,.08),M4(0,.28,gz+s*2.1,7.40,.08,.08),
      M4(-3.66,.28,gz+s*1.05,.08,.08,2.1),M4(3.66,.28,gz+s*1.05,.08,.08,2.1)
    );
    const pSpot=new T.Mesh(new T.CircleGeometry(.22,12),M.pitchLine);
    pSpot.rotation.x=-Math.PI/2;pSpot.position.set(0,.266,s*(52.5-11));pitchGrp.add(pSpot);
    const pArc=new T.Mesh(new T.RingGeometry(9.05,9.22,20,1,s>0?Math.PI*.18:Math.PI*1.18,Math.PI*.64),M.pitchLine);
    pArc.rotation.x=-Math.PI/2;pArc.position.set(0,.266,s*(52.5-11));pitchGrp.add(pArc);
  }
  makeInst(pitchGrp,boxGeo,M.pitchLine,goalMats);

  const netTex=hk.canvas(128,128,(ctx,w,h)=>{
    ctx.clearRect(0,0,w,h);
    ctx.strokeStyle="rgba(242,246,242,.72)";ctx.lineWidth=2.5;
    for(let i=0;i<=w;i+=16){
      ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,h);ctx.stroke();
      ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(w,i);ctx.stroke();
    }
  });
  netTex.wrapS=netTex.wrapT=T.RepeatWrapping;netTex.repeat.set(6,3);
  const netMat=new T.MeshStandardMaterial({map:netTex,transparent:true,alphaTest:.12,roughness:.85,side:T.DoubleSide});
  for(const s of [-1,1]){
    const gz=s*52.5;
    const back=new T.Mesh(new T.PlaneGeometry(7.32,2.40),netMat);
    back.position.set(0,1.44,gz+s*2.10);pitchGrp.add(back);
    const top=new T.Mesh(new T.PlaneGeometry(7.32,2.10),netMat);
    top.rotation.x=Math.PI/2;top.position.set(0,2.63,gz+s*1.05);pitchGrp.add(top);
    for(const sx of [-1,1]){
      const sideNet=new T.Mesh(new T.PlaneGeometry(2.10,2.40),netMat);
      sideNet.rotation.y=Math.PI/2;sideNet.position.set(sx*3.66,1.44,gz+s*1.05);pitchGrp.add(sideNet);
    }
  }

  const flagPoleMats=[],flagClothMats=[];
  for(const sx of [-1,1])for(const sz of [-1,1]){
    flagPoleMats.push(M4(sx*34.0,.96,sz*52.5,.035,1.5,.035));
    flagClothMats.push(M4(sx*34.0-.20,1.54,sz*52.5,.40,.28,.02));
  }
  makeInst(pitchGrp,cylGeo,M.pitchLine,flagPoleMats);
  makeInst(pitchGrp,boxGeo,M.stadiumRed,flagClothMats);

  const dugoutRoofGeo=new T.CylinderGeometry(1.15,1.15,8.2,10,1,true,0,Math.PI*.55);
  dugoutRoofGeo.rotateX(Math.PI/2);
  const dugoutRoofMat=new T.MeshStandardMaterial({color:0x4a6470,roughness:.25,metalness:.2,transparent:true,opacity:.55,side:T.DoubleSide});
  for(const dz of [-14,14]){
    const sh=new T.Mesh(dugoutRoofGeo,dugoutRoofMat);
    sh.position.set(37.4,1.15,dz);sh.rotation.y=Math.PI;pitchGrp.add(sh);
    addBox(pitchGrp,M.darkSteel,38.45,1.02,dz,.14,1.65,8.2);
    addBox(pitchGrp,M.seatGreen,37.85,.62,dz,.55,.45,7.8);
  }

  const boardMats=[
    M4(-37.8,.68,0,.18,.92,118),M4(37.8,.68,0,.18,.92,118),
    M4(0,.68,-62.2,74.0,.92,.18),M4(0,.68,62.2,74.0,.92,.18),
  ];
  makeInst(pitchGrp,boxGeo,M.darkSteel,boardMats);

  const bowlRailMats=[];
  const addFenceRun=(x0,z0,x1,z1,yBase,h=1.02,step=7.5)=>{
    const len=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(len/step));
    bowlRailMats.push(rodMat(new T.Vector3(x0,yBase+h,z0),new T.Vector3(x1,yBase+h,z1),.040));
    bowlRailMats.push(rodMat(new T.Vector3(x0,yBase+h*.52,z0),new T.Vector3(x1,yBase+h*.52,z1),.026));
    for(let i=0;i<=n;i++){
      const t=i/n;
      bowlRailMats.push(M4(x0+(x1-x0)*t,yBase+h*.5,z0+(z1-z0)*t,.030,h,.030));
    }
  };
  addFenceRun(-39.4,-67,-39.4,67,1.25);
  addFenceRun(39.4,-67,39.4,67,1.25);
  addFenceRun(-39.4,-67.5,39.4,-67.5,1.25);
  addFenceRun(-39.4,67.5,39.4,67.5,1.25);

  // =========================================================================
  // 4. DEEP RECESSED DARK VOMITORY TUNNELS & WEATHERED PARAPETS (10.jpg, 24.jpg, 31.jpg)
  // =========================================================================
  const vomWallMats=[],vomVoidMats=[];
  const deepDarkMat=new T.MeshStandardMaterial({color:0x0e1216,roughness:.96,metalness:0});
  for(const side of [1,-1]){
    for(let k=-4;k<=4;k++){
      const z=k*13.6,s=z/84.0,eOut=89.2-25.8*s*s;
      const xU0=52.5-5.2*s*s,xU1=eOut-4.4;
      const yU0=15.6-1.8*s*s,yU1=28.8-10.4*s*s;
      const t=0.22;
      const xV=side*(xU0+(xU1-xU0)*t),yV=yU0+(yU1-yU0)*t;
      vomVoidMats.push(M4(xV+side*.55,yV+.35,z,2.4,1.35,2.55));
      vomWallMats.push(M4(xV+side*.45,yV+.45,z-1.42,2.4,1.15,.26));
      vomWallMats.push(M4(xV+side*.45,yV+.45,z+1.42,2.4,1.15,.26));
      vomWallMats.push(M4(xV+side*1.55,yV+.72,z,.28,1.35,3.10));
      bowlRailMats.push(
        rodMat(new T.Vector3(xV-side*.55,yV+1.08,z-1.42),new T.Vector3(xV+side*1.55,yV+1.52,z-1.42),.034),
        rodMat(new T.Vector3(xV-side*.55,yV+1.08,z+1.42),new T.Vector3(xV+side*1.55,yV+1.52,z+1.42),.034),
        rodMat(new T.Vector3(xV+side*1.55,yV+1.52,z-1.42),new T.Vector3(xV+side*1.55,yV+1.52,z+1.42),.034)
      );
    }
    for(let k=-4;k<=4;k+=2){
      const z=k*13.6,s=z/84.0,eOut=89.2-25.8*s*s;
      const x0=side*(52.5-5.2*s*s),x1=side*(eOut-4.8);
      const y0=15.6-1.8*s*s,y1=28.8-10.4*s*s;
      bowlRailMats.push(rodMat(new T.Vector3(x0,y0+.95,z),new T.Vector3(x1,y1+.95,z),.032));
    }
  }
  for(const vx of [-28,-11.2,11.2,28]){
    const s=vx/48,curve=8.5*s*s,z0=-68+curve,z1=-91.5+curve*.85,y1=14.4-2.4*s*s;
    const t=0.42,vz=z0+(z1-z0)*t,vy=1.25+(y1-1.25)*t;
    vomVoidMats.push(M4(vx,vy+.48,vz-.25,2.6,1.55,2.6));
    vomWallMats.push(M4(vx-1.42,vy+.58,vz-.25,.28,1.50,2.7));
    vomWallMats.push(M4(vx+1.42,vy+.58,vz-.25,.28,1.50,2.7));
    vomWallMats.push(M4(vx,vy+.80,vz-1.50,3.12,1.68,.30));
    bowlRailMats.push(rodMat(new T.Vector3(vx-1.42,vy+1.82,vz-1.50),new T.Vector3(vx+1.42,vy+1.82,vz-1.50),.036));
  }
  // Galvanized stadium-bowl safety guardrail at open NW breezeway portal edge (frames wide open bowl sightline in 34.jpg!)
  addFenceRun(24.5,67.5,40.4,68.2,.14,1.06,2.2);
  makeInst(bowlGrp,boxGeo,deepDarkMat,vomVoidMats);
  makeInst(bowlGrp,boxGeo,M.concrete,vomWallMats);
  makeInst(bowlGrp,cylGeo,M.galvSteel,bowlRailMats);

  // =========================================================================
  // 5. TRANSLUCENT NW PAVILION CURTAIN-WALL MULLIONS, OPEN ATRIUM SLABS &
  //    VISIBLE DIAGONAL ESCALATORS + WARM LIGHTING (28.jpg, 03.jpg, 34.jpg!)
  // =========================================================================
  const pavMullMats=[];
  for(let i=0;i<28;i++){
    const a=(i/28)*Math.PI*2;
    pavMullMats.push(M4(Math.cos(a)*12.20,4.5,Math.sin(a)*12.20,.13,9.0,.16,-a));
  }
  for(const y of [1.5,4.5,7.5]){
    const ring=new T.Mesh(new T.TorusGeometry(12.20,.085,6,32),M.darkSteel);
    ring.rotation.x=Math.PI/2;ring.position.y=y;nwPav.add(ring);
  }
  makeInst(nwPav,boxGeo,M.darkSteel,pavMullMats);

  // Open circular gallery ring slab (leaves central atrium open!) + twin crisp diagonal escalators visible right through translucent glass!
  const galShape=new T.Shape();galShape.absarc(0,0,11.6,0,Math.PI*2,false);
  const galHole=new T.Path();galHole.absarc(0,0,5.2,0,Math.PI*2,true);galShape.holes.push(galHole);
  const galGeo=new T.ExtrudeGeometry(galShape,{depth:.38,bevelEnabled:false,curveSegments:24});
  galGeo.rotateX(Math.PI/2);
  const galMesh=new T.Mesh(galGeo,M.concreteWhite);galMesh.position.y=4.85;nwPav.add(galMesh);
  // Twin diagonal sunlit escalators (steel truss sides + brushed steps + glass balustrades!) clearly visible from 28.jpg & 03.jpg
  for(const [ey,ex,ez,ry,rz] of [[2.4,-0.8,7.4,-.18,.44],[6.9,1.2,6.4,.18,-.42]]){
    addBox(nwPav,M.concreteWhite,ex,ey,ez,8.8,.92,1.6,ry,0,rz);
    addBox(nwPav,M.galvSteel,ex,ey+.65,ez+.78,8.8,.12,.12,ry,0,rz);
    addBox(nwPav,M.galvSteel,ex,ey+.65,ez-.78,8.8,.12,.12,ry,0,rz);
    addBox(nwPav,M.darkSteel,ex,ey-.46,ez,8.8,.14,1.65,ry,0,rz);
  }
  // Warm interior architectural ceiling light rings glowing softly inside glass pavilion (28.jpg, 03.jpg, night!)
  for(const ly0 of [4.42,8.82]){
    const lRing=new T.Mesh(new T.TorusGeometry(8.8,.16,6,24),M.warmLamp);
    lRing.rotation.x=Math.PI/2;lRing.position.y=ly0;nwPav.add(lRing);
  }
  // Warm recessed soffit downlights strictly on outer NW pavilion arc (cleanly separated from interior concourse fluorescent strips — zero overlap in 27.jpg!)
  const pavDownMats=[];
  for(const a of [.25,.85,1.45,2.05]){
    pavDownMats.push(M4(Math.cos(a)*9.1,-1.44,Math.sin(a)*9.1,.34,.06,.34));
  }
  makeInst(nwPav,cylGeo,M.warmLamp,pavDownMats);

  // =========================================================================
  // 5b. ENCLOSED SEMI-INDOOR UNDER-BOWL SPECTATOR CONCOURSE GALLERY (27.jpg!)
  //     Realistic mid-light shaded grey-beige ceramic-tiled floor with column contact shadows,
  //     warm-lit recessed stadium concession kiosk bays (crimson/emerald fascia, dark roller-shutter
  //     header, backlit geometric menu lightboxes — ZERO unverified text!, stainless serving counter &
  //     warm golden floor-wash), grounded concrete columns & transverse ceiling beams, dark concrete
  //     ceiling with twin curved linear fluorescent light strips & overhead utility conduits,
  //     and grounded architectural slatted-louver outer screen wall (ZERO sky leak, ZERO 315 deg overhang!).
  // =========================================================================
  const concInt=new T.Group();
  concInt.name="hk_stadium_interior_concourse";
  concourseGrp.add(concInt);
  const concLightMat=new T.MeshStandardMaterial({color:0xf8fcff,roughness:.15,emissive:0xf4f9ff,emissiveIntensity:1.65});
  const concWarmBayMat=new T.MeshStandardMaterial({color:0xf5e2bc,roughness:.60,emissive:0xffcb78,emissiveIntensity:.85});
  const concWarmWallMat=new T.MeshStandardMaterial({color:0xd8d0c2,roughness:.84,metalness:.02});
  // Realistic mid-light shaded warm grey-beige ceramic square-tiled concourse floor (27.jpg & 34.jpg — replaces stark white!)
  const concFloorTex=hk.canvas(256,256,(ctx,w,h)=>{
    const fr=hk.rng(2727);
    ctx.fillStyle="#8a847b";ctx.fillRect(0,0,w,h);
    const n=8,cell=w/n;
    for(let iy=0;iy<n;iy++)for(let ix=0;ix<n;ix++){
      const v=128+Math.round((fr()-.5)*16);
      ctx.fillStyle=`rgb(${v+6},${v+1},${v-5})`;
      ctx.fillRect(ix*cell+2,iy*cell+2,cell-3,cell-3);
    }
    ctx.strokeStyle="#5c5750";ctx.lineWidth=2;
    for(let i=0;i<=n;i++){
      ctx.beginPath();ctx.moveTo(i*cell,0);ctx.lineTo(i*cell,h);ctx.stroke();
      ctx.beginPath();ctx.moveTo(0,i*cell);ctx.lineTo(w,i*cell);ctx.stroke();
    }
    // Subtle realistic foot-traffic speckle
    for(let i=0;i<900;i++){
      ctx.fillStyle=i%2?"rgba(48,44,38,.09)":"rgba(205,198,186,.07)";
      ctx.fillRect(fr()*w,fr()*h,2,2);
    }
  });
  concFloorTex.wrapS=concFloorTex.wrapT=T.RepeatWrapping;concFloorTex.repeat.set(.35,.35);concFloorTex.anisotropy=4;
  const concFloorMat=new T.MeshStandardMaterial({map:concFloorTex,roughness:.84,metalness:.03});
  // Clean backlit geometric concession menu lightbox strip (pure graphic food-court colour panels — ZERO unverified text!)
  const menuBoxTex=hk.canvas(512,96,(ctx,w,h)=>{
    ctx.fillStyle="#24292e";ctx.fillRect(0,0,w,h);
    const cols=["#f7e8cc","#f2c97d","#e49862","#cfe0c4","#f6e5c0","#e8b574"];
    const nw=cols.length,pad=10,pw=(w-pad*(nw+1))/nw;
    for(let i=0;i<nw;i++){
      const x=pad+i*(pw+pad);
      ctx.fillStyle=cols[i];ctx.fillRect(x,10,pw,h-20);
      ctx.fillStyle="rgba(185,48,42,.35)";ctx.fillRect(x+4,14,pw-8,14);
      ctx.fillStyle="rgba(42,58,48,.22)";ctx.fillRect(x+6,38,pw-12,8);
      ctx.fillRect(x+6,52,pw*.65,6);
      ctx.fillStyle="rgba(255,250,235,.55)";ctx.fillRect(x+6,66,pw*.45,10);
    }
  });
  menuBoxTex.anisotropy=4;
  const menuBoxMat=new T.MeshStandardMaterial({map:menuBoxTex,emissive:0xffe4b2,emissiveMap:menuBoxTex,emissiveIntensity:1.15,roughness:.25,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  // Architectural horizontal slatted ventilation louver texture for outer concourse screen wall (27.jpg!)
  const concLouverTex=hk.canvas(128,128,(ctx,w,h)=>{
    ctx.fillStyle="#2a333a";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=8){
      ctx.fillStyle="#5a656d";ctx.fillRect(0,y,w,3);
      ctx.fillStyle="#899aa6";ctx.fillRect(0,y+3,w,1.5);
      ctx.fillStyle="#1c2328";ctx.fillRect(0,y+4.5,w,3.5);
    }
  });
  concLouverTex.wrapS=concLouverTex.wrapT=T.RepeatWrapping;concLouverTex.repeat.set(3,4);
  const concLouverMat=new T.MeshStandardMaterial({map:concLouverTex,roughness:.58,metalness:.26});
  // Soft radial contact-shadow AO texture grounding columns onto concourse tiles & warm floor-wash glow spilling from concession bays!
  const aoTex=hk.canvas(128,128,(ctx,w,h)=>{
    const g=ctx.createRadialGradient(w/2,h/2,w*.14,w/2,h/2,w*.50);
    g.addColorStop(0,"rgba(18,20,22,.42)");g.addColorStop(.55,"rgba(18,20,22,.18)");g.addColorStop(1,"rgba(18,20,22,0)");
    ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  });
  const colAoMat=new T.MeshBasicMaterial({map:aoTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  const washTex=hk.canvas(128,128,(ctx,w,h)=>{
    const g=ctx.createLinearGradient(0,0,0,h);
    g.addColorStop(0,"rgba(255,204,120,.34)");g.addColorStop(.55,"rgba(255,196,110,.14)");g.addColorStop(1,"rgba(255,190,100,0)");
    ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  });
  const warmWashMat=new T.MeshBasicMaterial({map:washTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-3});

  // Continuous level mid-light warm grey-beige square-tiled floor seated cleanly above pavTerrace (top y=0.255!)
  {
    const flSh=new T.Shape();
    const flPts=[[26,95],[48,99],[63,96],[65,86],[64,74],[66,56],[66,36],[54,36],[50,58],[42,72],[26,72],[26,84]];
    flSh.moveTo(flPts[0][0],-flPts[0][1]);
    for(let i=1;i<flPts.length;i++)flSh.lineTo(flPts[i][0],-flPts[i][1]);
    flSh.closePath();
    const flGeo=new T.ExtrudeGeometry(flSh,{depth:.16,bevelEnabled:false});
    flGeo.rotateX(-Math.PI/2);
    const flMesh=new T.Mesh(flGeo,concFloorMat);
    flMesh.position.y=.095;
    concInt.add(flMesh);
  }
  // Subtle ambient contact-shadow rings grounding NW Pavilion square columns onto concourse floor (27.jpg & 34.jpg!)
  const aoPlaneGeo=new T.PlaneGeometry(3.2,3.2);aoPlaneGeo.rotateX(-Math.PI/2);
  const aoMats=[];
  for(let k=0;k<8;k++){
    const a=(k/8)*Math.PI*2+.22;
    aoMats.push(M4(48.5+Math.cos(a)*10.2,.262,88.5+Math.sin(a)*10.2));
  }

  // Continuous weathered dark concrete concourse ceiling slab (y=4.68..4.98) strictly tucked INSIDE NW Pavilion & nwEsc (ZERO 315 deg/34.jpg protrusion!)
  {
    const clSh=new T.Shape();
    const clPts=[[31.5,91.8],[39.0,91.2],[48.5,94.2],[57.2,92.5],[61.2,91.2],[62.5,85.0],[62.0,75.0],[61.8,60.0],[62.0,42.0],[54.0,42.0],[51.0,62.0],[45.0,73.5],[36.0,79.5],[31.5,84.0]];
    clSh.moveTo(clPts[0][0],-clPts[0][1]);
    for(let i=1;i<clPts.length;i++)clSh.lineTo(clPts[i][0],-clPts[i][1]);
    clSh.closePath();
    const clGeo=new T.ExtrudeGeometry(clSh,{depth:.30,bevelEnabled:false});
    clGeo.rotateX(-Math.PI/2);
    const clMesh=new T.Mesh(clGeo,M.concreteDark);
    clMesh.position.y=4.68;
    concInt.add(clMesh);
  }

  // Iconic warm-lit Stadium Concession Kiosk Bays along the visible left/center-left curved interior concourse wall (27.jpg!)
  // Runs cleanly along North face of nwEsc (47.2, 75.8) -> (61.2, 75.4) facing +Z directly into 27.jpg AND keeps 34.jpg bowl vista wide open!
  const kioskFrontPts=[
    [47.2,75.8],[52.0,75.65],[56.6,75.55],[61.0,75.45]
  ];
  const concPierMats=[],concBeamMats=[],concStripMats=[],concPipeMats=[];
  for(let i=0;i<kioskFrontPts.length-1;i++){
    const [x0,z0]=kioskFrontPts[i],[x1,z1]=kioskFrontPts[i+1];
    const mx=(x0+x1)*.5,mz=(z0+z1)*.5,dx=x1-x0,dz=z1-z0;
    const L=Math.hypot(dx,dz),ry=-Math.atan2(dz,dx);
    // Outward normal facing +Z into the concourse corridor toward 27.jpg
    let nx=dz/L,nz=-dx/L;
    if(nz<0){nx=-nx;nz=-nz;}
    // Solid tiled kiosk rear bulkhead wall & lower ceramic counter base (y=0.25..4.68)
    addBox(concInt,concWarmWallMat,mx,2.46,mz,L+.15,4.46,.42,ry);
    addBox(concInt,concWarmWallMat,mx+nx*.28,.64,mz+nz*.28,L-.42,.78,.42,ry);
    // Projecting brushed stainless steel serving counter ledge (y=1.06)
    addBox(concInt,M.galvSteel,mx+nx*.44,1.06,mz+nz*.44,L-.34,.10,.58,ry);
    // Deep recessed warm-lit concession opening + glowing interior back wall + dark frame mullions (27.jpg!)
    addBox(concInt,M.darkSteel,mx+nx*.22,1.86,mz+nz*.22,L-.32,1.56,.10,ry);
    addBox(concInt,concWarmBayMat,mx+nx*.27,1.80,mz+nz*.27,L-.48,1.38,.08,ry);
    for(const fm of [-.18,.18])addBox(concInt,M.darkSteel,mx+dx*fm+nx*.32,1.80,mz+dz*fm+nz*.32,.07,1.42,.08,ry);
    // Dark-framed roller-shutter header box + glowing backlit geometric menu lightboxes (ZERO unverified text!)
    addBox(concInt,M.darkSteel,mx+nx*.34,2.62,mz+nz*.34,L-.28,.34,.22,ry);
    const mb=new T.Mesh(new T.PlaneGeometry(L-.42,.44),menuBoxMat);
    mb.position.set(mx+nx*.48,2.62,mz+nz*.48);mb.rotation.y=ry;
    concInt.add(mb);
    // Vibrant emerald-green horizontal fascia band + crimson-red upper header panel (iconic 27.jpg palette!)
    addBox(concInt,M.signGreen,mx+nx*.36,3.12,mz+nz*.36,L-.20,.46,.22,ry);
    addBox(concInt,M.stadiumRed,mx+nx*.32,3.84,mz+nz*.32,L+.12,.98,.20,ry);
    // Subtle warm golden floor-wash spill & yellow queue line on concourse tiles in front of counter (27.jpg!)
    const fw=new T.Mesh(new T.PlaneGeometry(L+.1,3.4),warmWashMat);
    fw.rotation.x=-Math.PI/2;fw.rotation.z=-ry;
    fw.position.set(mx+nx*2.15,.264,mz+nz*2.15);
    concInt.add(fw);
    addBox(concInt,M.tactileYellow,mx+nx*1.35,.262,mz+nz*1.35,L+.06,.014,.10,ry);
    // Grounded concrete wall piers framing each kiosk bay + contact shadow
    concPierMats.push(M4(x0+nx*.28,2.46,z0+nz*.28,.64,4.46,.64,ry));
    aoMats.push(M4(x0+nx*.28,.262,z0+nz*.28,.75,1,.75));
  }
  concPierMats.push(M4(kioskFrontPts.at(-1)[0],2.46,kioskFrontPts.at(-1)[1]+.24,.64,4.46,.64));

  // Secondary curved inner service back wall sealing West Lower Stand underside deeper down the corridor
  const innerWallPts=[
    [47.2,75.8],[51.5,70.5],[55.5,64.0],[58.2,56.5],[60.4,48.5],[61.8,40.0]
  ];
  for(let i=0;i<innerWallPts.length-1;i++){
    const [x0,z0]=innerWallPts[i],[x1,z1]=innerWallPts[i+1];
    const mx=(x0+x1)*.5,mz=(z0+z1)*.5,dx=x1-x0,dz=z1-z0;
    const L=Math.hypot(dx,dz),ry=-Math.atan2(dz,dx);
    addBox(concInt,M.concrete,mx,2.48,mz,L+.25,4.72,.44,ry);
  }

  // Grounded curved outer concourse enclosure screen wall strictly tucked at x<=63.0 behind nwEsc (ZERO 315 deg overhang, seals right side of 27.jpg!)
  const outerWallPts=[
    [60.5,75.2],[62.6,81.0],[63.0,87.5],[62.4,93.5]
  ];
  for(let i=0;i<outerWallPts.length-1;i++){
    const [x0,z0]=outerWallPts[i],[x1,z1]=outerWallPts[i+1];
    const mx=(x0+x1)*.5,mz=(z0+z1)*.5,dx=x1-x0,dz=z1-z0;
    const L=Math.hypot(dx,dz),ry=-Math.atan2(dz,dx);
    addBox(concInt,M.concrete,mx,.92,mz,L+.25,1.52,.42,ry);
    addBox(concInt,concLouverMat,mx,3.02,mz,L+.15,2.82,.26,ry);
    addBox(concInt,M.concrete,mx,4.66,mz,L+.25,.56,.46,ry);
    concPierMats.push(M4(x0,2.46,z0,.88,4.62,.88,ry));
    aoMats.push(M4(x0,.262,z0,.85,1,.85));
  }
  concPierMats.push(M4(outerWallPts.at(-1)[0],2.46,outerWallPts.at(-1)[1],.88,4.62,.88));

  // Grounded concourse structural columns, clean transverse ceiling beams & twin curved linear fluorescent light strips (27.jpg!)
  // Every linear light strip has wide clear separation from outer pavDownMats discs (ZERO overlap!)
  const concSpine=[
    [39.2,88.6],[44.8,85.6],[50.2,82.0],[54.8,77.6],[58.2,71.8],[60.4,64.8],[61.8,56.5],[62.8,48.0]
  ];
  for(let i=0;i<concSpine.length;i++){
    const [cx,cz]=concSpine[i];
    const prev=concSpine[Math.max(0,i-1)],next=concSpine[Math.min(concSpine.length-1,i+1)];
    const tx=next[0]-prev[0],tz=next[1]-prev[1],tl=Math.hypot(tx,tz)||1;
    const ux=tx/tl,uz=tz/tl;
    const nx=-uz,nz=ux,ry=-Math.atan2(uz,ux);
    // Transverse weathered concrete ceiling beams strictly outside NW Pavilion open circular soffit
    if(Math.hypot(cx-48.5,cz-88.5)>10.8){
      concBeamMats.push(M4(cx,4.46,cz,.56,.42,8.4,ry));
    }
    if(Math.hypot(cx-48.5,cz-88.5)>12.2){
      concPierMats.push(M4(cx-nx*4.2,2.44,cz-nz*4.2,.92,4.58,.92,ry));
      aoMats.push(M4(cx-nx*4.2,.262,cz-nz*4.2,.85,1,.85));
    }
    // Twin parallel rows of bright glowing white linear fluorescent tube strips + overhead galvanized service conduit (27.jpg!)
    if(i<concSpine.length-1){
      const [cx1,cz1]=concSpine[i+1];
      for(const off of [-2.0,2.0]){
        const a=new T.Vector3(cx+nx*off,4.54,cz+nz*off);
        const b=new T.Vector3(cx1+nx*off,4.54,cz1+nz*off);
        const segM=a.clone().lerp(b,.5),segL=a.distanceTo(b);
        const sRy=-Math.atan2(b.z-a.z,b.x-a.x);
        concStripMats.push(M4(segM.x,4.54,segM.z,segL*.58,.08,.18,sRy));
      }
      // Twin exposed silver overhead utility pipes running along the concession side of the ceiling (27.jpg!)
      for(const pOff of [-3.3,-3.8]){
        concPipeMats.push(rodMat(new T.Vector3(cx+nx*pOff,4.36,cz+nz*pOff),new T.Vector3(cx1+nx*pOff,4.36,cz1+nz*pOff),.08));
      }
    }
  }
  makeInst(concInt,aoPlaneGeo,colAoMat,aoMats);
  makeInst(concInt,boxGeo,M.concrete,concPierMats);
  makeInst(concInt,boxGeo,M.concrete,concBeamMats);
  makeInst(concInt,boxGeo,concLightMat,concStripMats);
  makeInst(concInt,cylGeo,M.galvSteel,concPipeMats);

  // Interior structural steel radial columns inside open pavilion atrium
  const pavInCols=[];
  for(let k=0;k<6;k++){
    const a=(k/6)*Math.PI*2;
    pavInCols.push(M4(Math.cos(a)*5.5,4.5,Math.sin(a)*5.5,.34,9.0,.34));
  }
  makeInst(nwPav,cylGeo,M.concrete,pavInCols);

  // =========================================================================
  // 6. RICH NORTH MAIN ENTRANCE PLAZA, MUTED OCHRE TACTILE, STAINLESS HANDRAILS,
  //    OPEN SUNKEN BOX OFFICE STAIR RAILS, FOLDING BARRIERS & PLAZA MASTS
  // =========================================================================
  // 6a. Dual continuous curved MUTED OCHRE TACTILE WARNING BANDS along weathered mid-level stair walkway (03.jpg!)
  //     Terminates cleanly at +0.21*PI alongside west grand stairs (ZERO intrusion into NW Pavilion!)
  const fLand=landingTier/nTiers;
  const yLand=6.0*(1-fLand)+.035;
  const rXLIn=55.5+fLand*19.2+.38,rZLIn=33.5+fLand*24.2+.38;
  const rXLOut=55.5+(landingTier+1)/nTiers*19.2+2.6-.38,rZLOut=33.5+(landingTier+1)/nTiers*24.2+2.6-.38;
  for(const [rx,rz] of [[rXLIn,rZLIn],[rXLOut,rZLOut]]){
    const tRings=[];
    for(let i=0;i<=24;i++){
      const ang=(-0.39+0.575*(i/24))*Math.PI;
      const ca=Math.cos(ang),sa=Math.sin(ang);
      tRings.push([[sa*(rx-.24),yLand,64+ca*(rz-.24)],[sa*(rx+.24),yLand,64+ca*(rz+.24)]]);
    }
    helpers.addLoft(concourseGrp,M.tactileYellow,tRings,false);
  }

  // 6b. Twin-rail brushed stainless steel curved-stair handrails (28.jpg, 36.jpg, 18.jpg)
  //     Stops at aIdx=3 (0.216*PI) — ZERO floating handrail inside NW Pavilion undercroft (34.jpg!)
  const railMats=[];
  for(let aIdx=-5;aIdx<=2;aIdx++){
    const ang=aIdx*0.072*Math.PI;
    const ca=Math.cos(ang),sa=Math.sin(ang);
    const flights=[
      [sa*56.2,6.0,64+ca*34.2, sa*(rXLIn-.4),yLand,64+ca*(rZLIn-.4)],
      [sa*(rXLOut+.4),yLand,64+ca*(rZLOut+.4), sa*77.2,0.0,64+ca*60.2]
    ];
    for(const [x0,y0,z0,x1,y1,z1] of flights){
      const p0Top=new T.Vector3(x0,y0+.96,z0),p1Top=new T.Vector3(x1,y1+.96,z1);
      const p0Mid=new T.Vector3(x0,y0+.52,z0),p1Mid=new T.Vector3(x1,y1+.52,z1);
      railMats.push(rodMat(p0Top,p1Top,.036),rodMat(p0Mid,p1Mid,.026));
      for(const t of [0,.5,1]){
        const px=x0+(x1-x0)*t,py=y0+(y1-y0)*t,pz=z0+(z1-z0)*t;
        railMats.push(M4(px,py+.48,pz,.030,.98,.030));
      }
    }
  }

  // 6c. Deep Shadowed Box Office Counter Windows (subtle smoked dark grilles — ZERO bright blue blocks!)
  //     + Stainless Sunken Stair Handrails + Retracted Stainless Accordion Folding Crowd Gates (32.jpg, 01.jpg, 18.jpg)
  const darkBoxGlass=new T.MeshStandardMaterial({color:0x141d22,roughness:.18,metalness:.28});
  for(let w=-2;w<=2;w++){
    addBox(bridgeGrp,darkBoxGlass,w*2.6,1.35,-5.52,1.8,1.15,.08);
    addBox(bridgeGrp,M.galvSteel,w*2.6,.78,-5.36,1.9,.08,.36);
    addBox(bridgeGrp,M.darkSteel,w*2.6-.92,1.35,-5.48,.07,1.2,.10);
  }
  const accMats=[];
  for(const sx of [-1,1]){
    // Descending stainless handrail inside left/right open sunken stair passages (32.jpg, 01.jpg!)
    const p0=new T.Vector3(sx*13.1,1.02,127.6),p1=new T.Vector3(sx*13.1,.78,123.6);
    railMats.push(rodMat(p0,p1,.035),M4(p0.x,.51,p0.z,.03,1.02,.03),M4(p1.x,.39,p1.z,.03,.78,.03));
    // Retracted multi-bar stainless steel accordion crowd barrier parked flush beside outer wing wall (32.jpg!)
    for(let k=0;k<7;k++){
      accMats.push(M4(sx*(18.4+k*.24),.68,1.72,.045,1.25,.55));
    }
  }
  makeInst(bridgeGrp,boxGeo,M.galvSteel,accMats);

  // 6d. 4 Tall Matte-Black Square Plaza Floodlight Masts on Sage-Grey Tiled Plinths (28.jpg, 18.jpg, 32.jpg)
  //     West-most mast [44, 104] sits outside the trimmed west stair arc directly on the flat NW Pavilion terrace (y=0.20) so ZERO mast floats!
  const mastPoleMats=[],mastHeadMats=[],plinthMats=[];
  const mastTopY=yLand+11.2;
  for(const [mx,mz,baseY] of [[-46,104,yLand],[-19,116,yLand],[19,116,yLand],[44,104,.20]]){
    const plinthTop=baseY+.82,plinthBot=baseY-.24;
    const poleH=mastTopY-plinthTop;
    plinthMats.push(M4(mx,(plinthBot+plinthTop)*.5,mz,1.10,plinthTop-plinthBot,1.10));
    mastPoleMats.push(M4(mx,plinthTop+poleH*.5,mz,.15,poleH,.15));
    mastHeadMats.push(M4(mx,mastTopY,mz,.92,.34,.50));
  }
  makeInst(concourseGrp,boxGeo,M.stairWing,plinthMats);
  makeInst(concourseGrp,boxGeo,M.darkSteel,mastPoleMats);
  makeInst(concourseGrp,boxGeo,M.warmLamp,mastHeadMats);

  // 6e. 3 Tall Silver Stadium Flagpoles behind North Concourse Red Gates (10.jpg, 36.jpg)
  const flagPoles=[];
  for(const fx of [-16,-12,-8])flagPoles.push(M4(fx,13.2,89.8,.08,14.5,.08));
  makeInst(concourseGrp,cylGeo,M.galvSteel,flagPoles);

  // 6f. Warm Under-Canopy Downlights along continuous turnstile arc (trimmed cleanly at +0.185*PI!)
  const canopyLampMats=[];
  for(let i=0;i<=14;i++){
    const ang=(-0.38+0.565*(i/14))*Math.PI;
    if(Math.abs(ang)<0.13)continue;
    const gx=Math.sin(ang)*55.5,gz=63.2+Math.cos(ang)*33.5;
    canopyLampMats.push(M4(gx+Math.sin(ang)*1.3,9.62,gz+Math.cos(ang)*1.3,.38,.06,.38,ang));
  }
  makeInst(concourseGrp,boxGeo,M.warmLamp,canopyLampMats);

  // 6g. Brushed Stainless Cylindrical Bollards lining Eastern Hospital Road brick sidewalk (01.jpg, 18.jpg, 32.jpg, 38.jpg, 25.jpg)
  for(let i=-13;i<=13;i++){
    const bx=i*4.2,bz=133.9+Math.pow(i/13,2)*10.5;
    railMats.push(M4(bx,.50,bz,.085,1.00,.085));
  }
  makeInst(concourseGrp,cylGeo,M.galvSteel,railMats);

  // 6h. Perimeter Globe Walkway Lamps along East & West Ring Service Road (verified in 35.jpg!)
  const lampPoleMats=[],lampGlobeMats=[];
  const promLamps=[
    [-82,52],[-87,15],[-88,-25],[-80,-65],
    [80,38],[86,10],[86,-25],[80,-65]
  ];
  for(const [lx,lz] of promLamps){
    lampPoleMats.push(M4(lx,2.5,lz,.095,5.0,.095));
    lampGlobeMats.push(M4(lx,5.15,lz,.34,.34,.34));
  }
  makeInst(roadGrp,cylGeo,M.darkSteel,lampPoleMats);
  makeInst(roadGrp,new T.SphereGeometry(1,8,6),M.warmLamp,lampGlobeMats);

  // =========================================================================
  // 7. CRISP HONG KONG STADIUM NIGHT MATCH FLOODLIGHT RIG (visible ONLY in view === "night")
  // =========================================================================
  const makeRadialTex=(r,g,b,a0)=>hk.canvas(128,128,(ctx,w,h)=>{
    const gr=ctx.createRadialGradient(w/2,h/2,2,w/2,h/2,w*.48);
    gr.addColorStop(0,`rgba(${r},${g},${b},${a0})`);
    gr.addColorStop(.28,`rgba(${r},${g},${b},${(a0*.48).toFixed(3)})`);
    gr.addColorStop(.60,`rgba(${r},${g},${b},${(a0*.12).toFixed(3)})`);
    gr.addColorStop(1,`rgba(${r},${g},${b},0.0)`);
    ctx.fillStyle=gr;ctx.fillRect(0,0,w,h);
  });
  const flareMat=new T.MeshBasicMaterial({
    map:makeRadialTex(245,252,255,.92),transparent:true,opacity:.86,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending
  });
  const hazeMat=new T.MeshBasicMaterial({
    map:makeRadialTex(210,235,255,.52),transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending
  });
  const warmGlowMat=new T.MeshBasicMaterial({
    map:makeRadialTex(255,214,148,.68),transparent:true,opacity:.62,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending
  });

  const flareGeo=new T.PlaneGeometry(7.5,7.5);
  const hazeGeo=new T.PlaneGeometry(24,22);
  const flareMats=[],hazeMats=[],warmMats=[];
  for(const f of floodSlots){
    const fx=f.x-f.side*.9,fy=f.y-1.3,fz=f.z;
    flareMats.push(M4(fx,fy,fz,1,1,1,0),M4(fx,fy,fz,1,1,1,Math.PI/2));
    hazeMats.push(M4(fx-f.side*5.5,fy-4.8,fz,1,1,1,0),M4(fx-f.side*5.5,fy-4.8,fz,1,1,1,Math.PI/2));
  }
  // Continuous warm amber Executive Suites glow pools along BOTH East & West bowls at night (10.jpg, view-night.png!)
  for(const side of [-1,1]){
    for(let k=-5;k<=5;k++){
      const z=k*13.0,s=z/75.0;
      const xg=side*(56.8-5.4*s*s),yg=12.8-1.0*s*s;
      warmMats.push(M4(xg,yg,z,2.0,.85,2.0,Math.PI/2));
    }
  }
  for(const [mx,mz] of [[-46,104],[-19,116],[19,116],[44,104]]){
    warmMats.push(M4(mx,yLand+11.1,mz,.75,.75,.75,0),M4(mx,yLand+11.1,mz,.75,.75,.75,Math.PI/2));
  }
  warmMats.push(M4(0,9.5,97,1.4,1.1,1.4,0),M4(48.5,11.5,88.5,1.8,1.5,1.8,0));

  makeInst(nightGrp,flareGeo,flareMat,flareMats);
  makeInst(nightGrp,hazeGeo,hazeMat,hazeMats);
  makeInst(nightGrp,flareGeo,warmGlowMat,warmMats);

  const nightLights=[
    [0,34,0,0xeef6ff,1150,185],
    [22,32,38,0xe8f3ff,680,150],
    [-22,32,-38,0xe8f3ff,680,150],
    [0,22,-78,0xc4deff,460,110],
    [0,14,104,0xffe0ad,420,95],
  ];
  for(const [lx,ly,lz,col,pow,dist] of nightLights){
    const pt=new T.PointLight(col,pow,dist,1.5);
    pt.position.set(lx,ly,lz);
    nightGrp.add(pt);
  }

  return {};
};
