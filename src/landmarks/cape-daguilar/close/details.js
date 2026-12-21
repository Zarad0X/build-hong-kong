// Close-only surface textures, world-space UV projection for Blender meshes, verified
// permanent signage, and sculpted mounts for Cape D'Aguilar Lighthouse (鶴咀燈塔 · HK-158).
// Never loaded by the distant "map" tier.
window.cdCloseDetails=(kit,cfg)=>{
  const T=window.THREE;
  const {hk,body,base,roof,ground}=kit;
  const {Y0,mats}=cfg;

  function makeTex(w,h,paint,rx=1,ry=1,isColor=true){
    const tex=hk.canvas(w,h,paint);
    tex.wrapS=tex.wrapT=T.RepeatWrapping;
    tex.repeat.set(rx,ry);
    tex.anisotropy=8;
    if(!isColor) tex.colorSpace=T.NoColorSpace;
    return tex;
  }

  // Generate metric box-projected UVs directly on a UV-less Blender BufferGeometry instance
  // (preserves BufferGeometry object identity for hybrid.mjs mesh verification!)
  function addBoxUV(geo,scale=0.5){
    const pos=geo.attributes.position;
    let norm=geo.attributes.normal;
    if(!norm){geo.computeVertexNormals();norm=geo.attributes.normal;}
    const uv=new Float32Array(pos.count*2);
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
      const nx=Math.abs(norm.getX(i)),ny=Math.abs(norm.getY(i)),nz=Math.abs(norm.getZ(i));
      if(ny>=nx&&ny>=nz){uv[i*2]=x*scale;uv[i*2+1]=z*scale;}
      else if(nx>=nz){uv[i*2]=z*scale;uv[i*2+1]=y*scale;}
      else{uv[i*2]=x*scale;uv[i*2+1]=y*scale;}
    }
    geo.setAttribute("uv",new T.BufferAttribute(uv,2));
    return geo;
  }

  // 1. Whitewashed coursed Hong Kong granite ashlar masonry (tower shaft & cornice)
  //    Subtle horizontal & vertical dressed-block joints under white limewash (02.jpg, amo_4_upper.jpg)
  const rngW=hk.rng(18751);
  const limeMap=makeTex(512,512,(ctx,w,h)=>{
    ctx.fillStyle="#f0efe9";ctx.fillRect(0,0,w,h);
    const rows=12,cols=6,rh=h/rows,cw=w/cols;
    for(let r=0;r<rows;r++){
      const off=(r%2)*0.5;
      for(let c=-1;c<=cols;c++){
        const x=(c+off)*cw,y=r*rh;
        const v=235+Math.floor((rngW()-0.5)*12);
        ctx.fillStyle=`rgb(${v},${v-1},${v-4})`;
        ctx.fillRect(x+1.5,y+1.5,cw-3,rh-3);
        ctx.strokeStyle="rgba(176,174,166,0.38)";
        ctx.lineWidth=1.6;
        ctx.strokeRect(x+0.5,y+0.5,cw-1,rh-1);
      }
    }
    for(let i=0;i<8000;i++){
      ctx.fillStyle=rngW()>0.5?"rgba(255,255,252,0.14)":"rgba(162,160,152,0.09)";
      ctx.fillRect(rngW()*w,rngW()*h,1+rngW()*3,1+rngW()*3);
    }
    for(let i=0;i<32;i++){
      const sx=rngW()*w,sy=rngW()*h*0.4;
      const g=ctx.createLinearGradient(sx,sy,sx,sy+45+rngW()*110);
      g.addColorStop(0,"rgba(134,134,126,0.11)");
      g.addColorStop(1,"rgba(134,134,126,0)");
      ctx.fillStyle=g;ctx.fillRect(sx,sy,2+rngW()*5,140);
    }
  },4,3,true);

  const limeBump=makeTex(512,512,(ctx,w,h)=>{
    ctx.fillStyle="#d8d8d8";ctx.fillRect(0,0,w,h);
    const rows=12,cols=6,rh=h/rows,cw=w/cols;
    for(let r=0;r<rows;r++){
      const off=(r%2)*0.5;
      for(let c=-1;c<=cols;c++){
        const x=(c+off)*cw,y=r*rh;
        ctx.strokeStyle="#787878";ctx.lineWidth=2.4;
        ctx.strokeRect(x+0.5,y+0.5,cw-1,rh-1);
      }
    }
    const r2=hk.rng(18752);
    for(let i=0;i<5000;i++){
      ctx.fillStyle=r2()>0.5?"#ebebeb":"#bebebe";
      ctx.fillRect(r2()*w,r2()*h,2,2);
    }
  },4,3,false);

  mats.lime.map=limeMap;mats.lime.bumpMap=limeBump;mats.lime.bumpScale=0.016;mats.lime.needsUpdate=true;
  mats.corniceWhite.map=limeMap;mats.corniceWhite.bumpMap=limeBump;mats.corniceWhite.bumpScale=0.010;mats.corniceWhite.needsUpdate=true;

  // 2. Exposed speckled silver-grey / warm-buff Hong Kong granite (base plinth & Gibbs arch, 03.jpg & 14.jpg)
  const rngG=hk.rng(18753);
  const graniteMap=makeTex(512,512,(ctx,w,h)=>{
    ctx.fillStyle="#c0bbb2";ctx.fillRect(0,0,w,h);
    // Warm ochre-grey coastal mineral clouds
    for(let i=0;i<90;i++){
      const t=rngG();
      ctx.fillStyle=t<0.35?"rgba(176,158,132,0.22)":t<0.7?"rgba(138,136,132,0.20)":"rgba(222,218,210,0.22)";
      ctx.fillRect(rngG()*w,rngG()*h,14+rngG()*48,10+rngG()*34);
    }
    // Fine salt-and-pepper Hong Kong biotite/quartz granite speckles
    for(let i=0;i<28000;i++){
      const t=rngG();
      ctx.fillStyle=t<0.26?"rgba(74,72,68,0.42)":t<0.62?"rgba(218,214,205,0.40)":"rgba(186,172,148,0.34)";
      ctx.fillRect(rngG()*w,rngG()*h,1+rngG()*2.4,1+rngG()*2.2);
    }
  },1,1,true);

  const graniteBump=makeTex(256,256,(ctx,w,h)=>{
    ctx.fillStyle="#8a8a8a";ctx.fillRect(0,0,w,h);
    const rb=hk.rng(18754);
    for(let i=0;i<9000;i++){
      const v=86+Math.floor(rb()*130);
      ctx.fillStyle=`rgb(${v},${v},${v})`;
      ctx.fillRect(rb()*w,rb()*h,1+rb()*2.6,1+rb()*2.6);
    }
  },1,1,false);

  mats.granite.color.setHex(0xd4d0c8);
  mats.granite.map=graniteMap;mats.granite.bumpMap=graniteBump;mats.granite.bumpScale=0.026;mats.granite.needsUpdate=true;

  // 3. White-pointed coursed grey-brown rubble-stone masonry retaining wall (amo_3_side.jpg!)
  //    Mapped cleanly onto metric-UV battered perimeter retaining walls (1 tile = 2.8 m x 1.9 m)
  const rngR=hk.rng(18755);
  const rubbleMap=makeTex(512,384,(ctx,w,h)=>{
    // Crisp bright white-grey lime mortar pointing channels (signature look of amo_3_side.jpg!)
    ctx.fillStyle="#e2e0d8";ctx.fillRect(0,0,w,h);
    const rows=6,rh=h/rows;
    for(let r=0;r<rows;r++){
      let x=-(rngR()*28);
      const y=r*rh;
      while(x<w){
        const bw=52+rngR()*64;
        const bh=rh-8-(rngR()*2);
        const shade=rngR();
        // Mix of warm buff granite & cool grey Hong Kong rubble blocks
        const warm=rngR()>0.45?1:0;
        const cr=Math.floor((warm?136:120)+shade*44);
        const cg=Math.floor((warm?124:118)+shade*38);
        const cb=Math.floor((warm?104:114)+shade*34);
        ctx.fillStyle=`rgb(${cr},${cg},${cb})`;
        ctx.beginPath();
        const pad=4.2;
        ctx.moveTo(x+pad+rngR()*4,y+pad+rngR()*3);
        ctx.lineTo(x+bw-pad-rngR()*4,y+pad+rngR()*3);
        ctx.lineTo(x+bw-pad-rngR()*3,y+bh-rngR()*3);
        ctx.lineTo(x+pad+rngR()*3,y+bh-rngR()*3);
        ctx.closePath();ctx.fill();
        // Subtle light top highlight & bottom shadow bevel on each rubble block
        ctx.strokeStyle="rgba(68,64,58,0.34)";ctx.lineWidth=2;ctx.stroke();
        for(let s=0;s<22;s++){
          ctx.fillStyle=rngR()>0.5?"rgba(225,216,198,0.22)":"rgba(58,54,48,0.24)";
          ctx.fillRect(x+pad+rngR()*(bw-2*pad),y+pad+rngR()*(bh-pad),2+rngR()*4,2+rngR()*3);
        }
        x+=bw;
      }
    }
  },1,1,true);

  const rubbleBump=makeTex(512,384,(ctx,w,h)=>{
    ctx.fillStyle="#2e2e2e";ctx.fillRect(0,0,w,h);
    const rb=hk.rng(18755);
    const rows=6,rh=h/rows;
    for(let r=0;r<rows;r++){
      let x=-(rb()*28);
      const y=r*rh;
      while(x<w){
        const bw=52+rb()*64,bh=rh-8-(rb()*2);
        rb();rb();
        ctx.fillStyle="#dfdfdf";
        ctx.fillRect(x+5,y+5,bw-10,bh-5);
        for(let s=0;s<22;s++){rb();rb();rb();rb();rb();}
        x+=bw;
      }
    }
  },1,1,false);

  mats.rubble.color.setHex(0xdad6ce);
  mats.rubble.map=rubbleMap;mats.rubble.bumpMap=rubbleBump;mats.rubble.bumpScale=0.036;mats.rubble.needsUpdate=true;

  // 4. Weathered ochre-buff & coastal granite-grey Hong Kong headland cliff rock (05.jpg & amo_1_overview.jpg)
  const rngC=hk.rng(18756);
  const cliffMap=makeTex(512,512,(ctx,w,h)=>{
    ctx.fillStyle="#a6957c";ctx.fillRect(0,0,w,h);
    // Warm sunlit ochre granite ledges + pale grey rhyolite faces + dark coastal moss/crevices
    for(let i=0;i<160;i++){
      const t=rngC();
      ctx.fillStyle=t<0.34?"rgba(196,168,128,0.40)":t<0.66?"rgba(132,126,118,0.36)":t<0.86?"rgba(82,76,68,0.34)":"rgba(78,90,56,0.28)";
      ctx.fillRect(rngC()*w,rngC()*h,18+rngC()*86,8+rngC()*46);
    }
    // Crisp geological diagonal/vertical fracture streaks (05.jpg!)
    ctx.strokeStyle="rgba(54,48,42,0.35)";
    for(let i=0;i<26;i++){
      const x0=rngC()*w,y0=rngC()*h;
      ctx.lineWidth=1.5+rngC()*2.5;
      ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+(rngC()-0.5)*70,y0+40+rngC()*110);ctx.stroke();
    }
    for(let i=0;i<18000;i++){
      ctx.fillStyle=rngC()>0.5?"rgba(222,204,174,0.24)":"rgba(56,50,44,0.24)";
      ctx.fillRect(rngC()*w,rngC()*h,1+rngC()*3,1+rngC()*3);
    }
  },1,1,true);

  mats.rock.color.setHex(0xc8beac);
  mats.rock.map=cliffMap;mats.rock.bumpMap=graniteBump;mats.rock.bumpScale=0.042;mats.rock.needsUpdate=true;

  // 5. Weathered concrete paving / terrace slab texture (14.jpg)
  const rngP=hk.rng(18757);
  const concMap=makeTex(256,256,(ctx,w,h)=>{
    ctx.fillStyle="#c0bcb0";ctx.fillRect(0,0,w,h);
    for(let i=0;i<6000;i++){
      ctx.fillStyle=rngP()>0.5?"rgba(235,231,222,0.22)":"rgba(118,114,104,0.20)";
      ctx.fillRect(rngP()*w,rngP()*h,1+rngP()*3,1+rngP()*3);
    }
    ctx.strokeStyle="rgba(98,96,88,0.26)";ctx.lineWidth=1.5;
    for(let y=0;y<h;y+=64){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
  },3,3,true);
  mats.concrete.map=concMap;mats.concrete.needsUpdate=true;

  // 6. Mount all six Blender 5.2.6 LTS sculpted meshes identically in mapExterior & viewer
  //    with world-space box UVs added in-place so granite & rock maps render razor-sharp!
  const basePlinth=new T.Mesh(addBoxUV(window.cdBasePlinth(T),0.62),mats.granite);
  basePlinth.position.set(0,Y0,0);
  body.add(basePlinth);

  const doorArch=new T.Mesh(addBoxUV(window.cdDoorArch(T),0.68),mats.granite);
  doorArch.position.set(0,Y0,0);
  base.add(doorArch);

  const fanlight=new T.Mesh(window.cdFanlight(T),mats.fanlightIron);
  fanlight.position.set(0,Y0+3.55,2.225);
  base.add(fanlight);

  const cornice=new T.Mesh(addBoxUV(window.cdCornice(T),0.22),mats.corniceWhite);
  cornice.position.set(0,Y0,0);
  roof.add(cornice);

  const lantern=new T.Mesh(window.cdLantern(T),mats.lanternWhite);
  lantern.position.set(0,Y0+10.72,0);
  roof.add(lantern);

  const headland=new T.Mesh(addBoxUV(window.cdHeadland(T),0.14),mats.rock);
  headland.position.set(0,0,0);
  ground.add(headland);

  // 7. Verified Permanent Signage (100% photographed — ZERO invented signs!)

  // 7a. Marine Department black navigational number "158" curved along the whitewashed tower wall
  //     directly beneath the upper arched-hood window (02.jpg, 04.jpg, 14.jpg, amo_2_front.jpg)
  const tex158=hk.canvas(256,112,(ctx,w,h)=>{
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle="#181b1e";
    ctx.font="700 94px 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif";
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText("158",w/2,h/2+4);
  });
  const r158=2.482;
  const arc158=0.36;
  const geo158=new T.CylinderGeometry(r158-0.012,r158+0.012,0.38,16,1,true,-arc158/2,arc158);
  const mat158=new T.MeshStandardMaterial({
    map:tex158,transparent:true,alphaTest:0.15,roughness:0.78,metalness:0.02,
    polygonOffset:true,polygonOffsetFactor:-2
  });
  const mesh158=new T.Mesh(geo158,mat158);
  mesh158.position.set(0,Y0+6.66,0);
  body.add(mesh158);

  // 7b. Riveted metallic "DANGER · HIGH VOLTAGE · 危險 · 高壓電力" plaque on upper-right iron door leaf
  //     Exact layout & bilingual text verified from crop_fanlight_08.jpg & crop_door_03.jpg
  const texVolt=hk.canvas(256,210,(ctx,w,h)=>{
    ctx.fillStyle="#b2b7b9";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#585d60";ctx.lineWidth=6;ctx.strokeRect(3,3,w-6,h-6);
    ctx.fillStyle="#454a4d";
    for(const [rx,ry] of [[14,14],[w-14,14],[14,h-14],[w-14,h-14]]){
      ctx.beginPath();ctx.arc(rx,ry,4.5,0,Math.PI*2);ctx.fill();
    }
    ctx.fillStyle="#9b1c18";
    ctx.beginPath();
    ctx.moveTo(48,38);ctx.lineTo(30,95);ctx.lineTo(49,92);ctx.lineTo(34,136);
    ctx.lineTo(52,132);ctx.lineTo(42,182);ctx.lineTo(74,122);ctx.lineTo(54,125);
    ctx.lineTo(70,82);ctx.lineTo(52,85);ctx.lineTo(66,38);ctx.closePath();ctx.fill();
    ctx.fillStyle="#1c1f22";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 28px Arial, sans-serif";ctx.fillText("DANGER",166,34);
    ctx.fillRect(98,51,136,2.5);
    ctx.font="700 20px Arial, sans-serif";ctx.fillText("HIGH",166,76);
    ctx.fillText("VOLTAGE",166,100);
    ctx.font="700 42px 'Noto Sans TC', 'Microsoft JhengHei', sans-serif";ctx.fillText("危險",166,144);
    ctx.fillRect(108,167,116,2);
    ctx.font="700 18px 'Noto Sans TC', 'Microsoft JhengHei', sans-serif";ctx.fillText("高壓電力",166,186);
  });
  const voltPlaque=new T.Mesh(
    new T.BoxGeometry(0.26,0.22,0.008),
    new T.MeshStandardMaterial({map:texVolt,roughness:0.42,metalness:0.48})
  );
  voltPlaque.position.set(0.28,Y0+3.02,2.212);
  base.add(voltPlaque);

  // 7c. Lower door warning plates verified from crop_door_14.jpg ("請勿攀爬 NO CLIMBING" / "危險 DANGER")
  function doorSign(line1,line2,x,y){
    const tx=hk.canvas(192,128,(ctx,w,h)=>{
      ctx.fillStyle="#dcdad2";ctx.fillRect(0,0,w,h);
      ctx.strokeStyle="#8b3a34";ctx.lineWidth=4;ctx.strokeRect(6,6,w-12,h-12);
      ctx.fillStyle="#8e2822";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="700 32px 'Noto Sans TC', sans-serif";ctx.fillText(line1,w/2,44);
      ctx.font="700 21px Arial, sans-serif";ctx.fillText(line2,w/2,88);
    });
    const m=new T.Mesh(
      new T.PlaneGeometry(0.24,0.16),
      new T.MeshStandardMaterial({map:tx,roughness:0.75,metalness:0.05})
    );
    m.position.set(x,y,2.210);
    base.add(m);
  }
  doorSign("請勿攀爬","NO CLIMBING",-0.26,Y0+2.14);
  doorSign("危險","DANGER",0.28,Y0+2.14);
};
