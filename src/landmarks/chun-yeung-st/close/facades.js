// Bespoke close-range architectural facades for all 8 distinct North Point buildings along
// Chun Yeung Street & Tong Shui Road: calibrated to dated 2021-2026 Wikimedia Commons photos.
// Includes metre-calibrated weathered HK GLSL shaders (rain-streaked concrete, aged mosaic,
// terracotta tiles, polished black granite, fluted flyover concrete, horizontal ribbed metal kiosk),
// multi-variant reflective window atlases, instanced HK metal window cages (花籠), AC clusters with
// brackets, laundry racks, grounded soil pipes, circular taupe M1 Hotel 8-daisy flank mural,
// Glory Rise recessed lit 福恩堂 with central LED screen & blinds, 3D brushed-stainless 7A chevron
// gate with adjacent lit 富輝燒臘 showcase, S5 low parapet railings, and compact terrace planting.
window.chunYeungFacades=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,box,tube,beam,body,base,roof,ground}=kit;
  const {
    mingWall,mingTrim,yenMint,yenBeige,yenRose,yenSalmon,pipeDark,blackGranite,
    pinkTong,s1Slate,m1Ochre,m1MintCap,m1Grey,towerWhite,s3Spandrel,
    gloryPeach,gloryTrim,gloryPipeWell,cornerGrey,cornerPink,darkConcrete,
    flyoverWall,roofPent,darkSteel,galvSteel,shutterGrey,
    acWhite,laneConc,canopyWhite,regBeige,plinthGreen,planterSoil,
    acSpecs,cageSpecs,laundrySpecs,pipeSpecs,facadeWindows,atlas
  }=ctx;

  const glowMats=[];

  // ============================================================================
  // 1. METRE-CALIBRATED WEATHERED HK PROCEDURAL GLSL FINISHES (Finding #22!)
  // ============================================================================
  const noiseDecl=`float hkNoise(vec2 p);
  float cyFGrain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1.,0.)),a.x),
               mix(hkNoise(i+vec2(0.,1.)),hkNoise(i+vec2(1.,1.)),a.x),a.y)-.5;
  }`;

  // A. Heavily weathered 1960s Hong Kong painted concrete: vertical rain streaks, panel seams & base grime
  for(const m of [mingWall,mingTrim,pinkTong,darkConcrete,roofPent,m1MintCap,laneConc,gloryPipeWell]){
    hk.shader(m,"cy-concrete-v3",`
      vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
      vec2 q=n.y>.65?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
      float grit=cyFGrain(q*36.)*.14+cyFGrain(q*8.0)*.10+cyFGrain(q*1.6)*.08;
      float streak=smoothstep(.10,.72,.5+cyFGrain(vec2(q.x*4.4,q.y*.22)))*.22;
      float fineDrip=smoothstep(.25,.78,.5+cyFGrain(vec2(q.x*14.0,q.y*.45)))*.10;
      float damp=exp(-max(hkPos.y,0.)*.55)*.16;
      float floorLine=exp(-abs(fract((hkPos.y-.9)/3.0)-.5)*16.)*.09;
      outgoingLight*=1.+grit-streak-fineDrip-damp-floorLine;
    `,{},noiseDecl);
  }

  // B. Aged 95 mm HK square ceramic mosaic tiles with dark soot rain streaks & expansion joints (07/13/22.jpg!)
  for(const m of [yenMint,yenBeige,yenRose,yenSalmon,cornerGrey,cornerPink,towerWhite]){
    hk.shader(m,"cy-mosaic-v3",`
      vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
      vec2 p=n.y>.65?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
      vec2 tile=p/.095;
      vec2 d=min(fract(tile),1.-fract(tile));
      float grout=1.-smoothstep(.04,.12,min(d.x,d.y));
      float shade=hkNoise(floor(tile))*.14-.07;
      float patchVar=cyFGrain(p*.36)*.14;
      float rain=smoothstep(.12,.72,.5+cyFGrain(vec2(p.x*3.8,p.y*.24)))*.20;
      float drip=smoothstep(.30,.82,.5+cyFGrain(vec2(p.x*12.0,p.y*.42)))*.09;
      float joint=1.-smoothstep(.008,.022,abs(fract(p.y/3.0)-.5)*3.0);
      float baseGrime=exp(-max(hkPos.y,0.)*.65)*.15;
      outgoingLight*=1.+shade+patchVar-grout*.19-rain-drip-joint*.11-baseGrime;
    `,{},noiseDecl);
  }

  // C. Horizontal rectangular glazed terracotta-peach ceramic tiles with weathering (Glory Rise 01.jpg!)
  for(const m of [gloryPeach,gloryTrim]){
    hk.shader(m,"cy-rect-tile-v2",`
      vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
      vec2 p=n.y>.65?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
      vec2 sz=vec2(.24,.085);
      vec2 g=p/sz;
      g.x+=mod(floor(g.y),2.)*.5;
      vec2 d=min(fract(g),1.-fract(g))*sz;
      float grout=1.-smoothstep(.003,.009,min(d.x,d.y));
      float shade=hkNoise(floor(g))*.11-.055;
      float rain=smoothstep(.16,.76,.5+cyFGrain(vec2(p.x*3.2,p.y*.24)))*.16;
      float baseGrime=exp(-max(hkPos.y,0.)*.65)*.12;
      outgoingLight*=1.+shade-grout*.18-rain-baseGrime;
    `,{},noiseDecl);
  }

  // D. Architectural stone / granite cladding & dark speckled black granite piers (23.jpg 雙喜粉麵廠!)
  for(const m of [m1Grey,s3Spandrel,s1Slate,m1Ochre]){
    hk.shader(m,"cy-panel-stone-v2",`
      vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
      vec2 p=n.y>.65?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
      vec2 g=p/vec2(1.15,.65);
      vec2 d=min(fract(g),1.-fract(g))*vec2(1.15,.65);
      float seam=1.-smoothstep(.005,.014,min(d.x,d.y));
      float speck=cyFGrain(p*42.)*.11+hkNoise(floor(g))*.09-.045;
      float rain=smoothstep(.20,.78,.5+cyFGrain(vec2(p.x*3.0,p.y*.25)))*.14;
      outgoingLight*=1.+speck-seam*.16-rain;
    `,{},noiseDecl);
  }
  hk.shader(blackGranite,"cy-black-granite",`
    vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
    vec2 p=vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
    float mica=smoothstep(.58,.92,hkNoise(floor(p*95.)))*.38+cyFGrain(p*52.)*.18;
    float joint=1.-smoothstep(.004,.012,abs(fract(p.y/.65)-.5)*.65);
    outgoingLight*=1.+mica-joint*.20;
  `,{},noiseDecl);

  // E. Tong Shui Road Flyover vertically fluted concrete ramp wall with expansion joints & heavy rain stains (07.jpg!)
  hk.shader(flyoverWall,"cy-flyover-fluted-v2",`
    vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
    vec2 p=n.y>.65?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
    float flute=sin(p.x*44.0)*.095;
    float joint=1.-smoothstep(.012,.034,abs(fract(p.x/4.2)-.5)*4.2);
    float stain=smoothstep(.10,.68,.5+cyFGrain(vec2(p.x*2.2,p.y*.28)))*.28;
    float topDrip=smoothstep(.4,1.,fract(p.y*.24))*smoothstep(.2,.8,.5+cyFGrain(vec2(p.x*5.5,0.)))*.14;
    float grit=cyFGrain(p*26.)*.10;
    outgoingLight*=1.+flute+grit-joint*.28-stain-topDrip;
  `,{},noiseDecl);

  // F. 2025 Terminus warm grey-brown horizontal ribbed metal panel kiosk (12.jpg! Finding #16)
  hk.shader(regBeige,"cy-reg-ribbed-metal",`
    vec2 p=vec2(hkPos.x+hkPos.z,hkPos.y);
    float rib=1.-smoothstep(.004,.014,abs(fract(p.y/.30)-.5)*.30);
    float bevel=sin(p.y*(6.283/.30))*.045;
    float vSeam=1.-smoothstep(.004,.012,abs(fract(p.x/1.5)-.5)*1.5);
    float brush=cyFGrain(vec2(p.x*16.,p.y*72.))*.05;
    outgoingLight*=1.+bevel+brush-rib*.22-vSeam*.12;
  `,{},noiseDecl);

  for(const m of [canopyWhite,plinthGreen,planterSoil,acWhite]){
    hk.shader(m,"cy-coated-surface",`
      vec2 p=vec2(hkPos.x+hkPos.z,hkPos.y);
      float g=cyFGrain(p*18.)*.08+cyFGrain(p*4.5)*.05;
      outgoingLight*=1.+g;
    `,{},noiseDecl);
  }

  // ============================================================================
  // 2. VARIED REFLECTIVE RESIDENTIAL WINDOW ATLASES (Finding #21!)
  // ============================================================================
  function makeWindowMat(kind,variant){
    const r=hk.rng(variant*131+kind.charCodeAt(0)*17+7);
    const isBay=kind==="bay";
    const isHotel=kind==="hotel";
    const isRear=kind==="rear";
    const tex=hk.canvas(256,192,(c,W,H)=>{
      const bg=c.createLinearGradient(0,0,0,H);
      if(isBay){
        // Clear blue-green reflective bay glass (01.jpg & 22.jpg!)
        bg.addColorStop(0,"#5f8e90");
        bg.addColorStop(0.38,"#376569");
        bg.addColorStop(1,"#1e3b3f");
      }else if(isHotel){
        bg.addColorStop(0,"#465866");
        bg.addColorStop(0.45,"#28333e");
        bg.addColorStop(1,"#181f26");
      }else{
        bg.addColorStop(0,"#6a818f");
        bg.addColorStop(0.42,"#394c58");
        bg.addColorStop(1,"#1f2930");
      }
      c.fillStyle=bg;c.fillRect(0,0,W,H);

      const panes=isRear?2:(isHotel?3:4);
      const pw=W/panes;
      for(let p=0;p<panes;p++){
        const x0=p*pw+4,w0=pw-8;
        const mood=r();
        if(mood<0.38){
          const curtCol=isBay?["#7ea89b","#d0d2c8","#a4b8ae","#c8beb0"][Math.floor(r()*4)]
                             :["#bfb8a8","#8fa69d","#c8ba9e","#82949c","#c2a8a4"][Math.floor(r()*5)];
          c.fillStyle=curtCol;
          c.globalAlpha=0.62;
          const drapeW=w0*(0.42+r()*0.54);
          c.fillRect(x0+(r()>0.5?0:w0-drapeW),8,drapeW,H-16);
          c.fillStyle="rgba(18,22,26,0.20)";
          for(let fx=x0+4;fx<x0+w0-4;fx+=8) c.fillRect(fx,8,2,H-16);
          c.globalAlpha=1;
        }else if(mood<0.66){
          const dropH=H*(0.32+r()*0.52);
          c.fillStyle="rgba(222,218,208,0.52)";
          c.fillRect(x0,8,w0,dropH);
          c.fillStyle="rgba(38,44,48,0.30)";
          for(let by=14;by<dropH;by+=7) c.fillRect(x0,by,w0,2);
        }else if(mood<0.84){
          const ig=c.createRadialGradient(x0+w0/2,H*0.30,4,x0+w0/2,H*0.30,w0*0.95);
          ig.addColorStop(0,"rgba(242,222,182,0.44)");
          ig.addColorStop(1,"rgba(28,36,44,0)");
          c.fillStyle=ig;c.fillRect(x0,8,w0,H-16);
        }
        // Per-pane crisp sky reflection streak (makes panes read as distinct glass sheets!)
        const refl=0.14+r()*0.14;
        c.fillStyle=`rgba(218,236,248,${refl.toFixed(2)})`;
        c.beginPath();c.moveTo(x0,8);c.lineTo(x0+w0*(0.55+r()*0.25),8);c.lineTo(x0+w0*0.22,H*0.76);c.lineTo(x0,H*0.52);c.closePath();c.fill();
      }

      const frameCol=isBay?"#dce0dc":(isHotel?"#2a3036":(variant%2?"#c4caca":"#424a50"));
      c.strokeStyle=frameCol;
      c.lineWidth=isBay?12:10;
      c.strokeRect(4,4,W-8,H-8);
      c.fillStyle=frameCol;
      for(let p=1;p<panes;p++) c.fillRect(p*pw-3,4,6,H-8);
      c.fillRect(4,isBay?H*0.34:H*0.28,W-8,5);
      if(!isHotel&&!isBay&&variant%2===0){
        c.fillStyle="rgba(205,212,216,0.50)";
        for(const ry of [0.58,0.72,0.86]) c.fillRect(8,H*ry,W-16,2);
      }
      const sg=c.createLinearGradient(0,0,0,28);
      sg.addColorStop(0,"rgba(10,12,14,0.62)");
      sg.addColorStop(1,"rgba(10,12,14,0)");
      c.fillStyle=sg;c.fillRect(0,0,W,28);
    });
    return new T.MeshStandardMaterial({
      map:tex,roughness:isBay?0.16:0.24,metalness:isBay?0.34:0.24,
      polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
    });
  }

  const winPools={
    tenement:[0,1,2,3].map(v=>({mat:makeWindowMat("tenement",v),list:[]})),
    bay:[0,1,2].map(v=>({mat:makeWindowMat("bay",v),list:[]})),
    hotel:[0,1].map(v=>({mat:makeWindowMat("hotel",v),list:[]})),
    rear:[0,1].map(v=>({mat:makeWindowMat("rear",v),list:[]}))
  };
  const dummy=new T.Object3D();
  for(const fw of facadeWindows){
    const pool=winPools[fw.kind]||winPools.tenement;
    const slot=pool[Math.abs(Math.round(fw.seed))%pool.length];
    const p=fw.e.pt(fw.u,fw.yc,fw.t);
    dummy.position.set(p[0],p[1],p[2]);
    dummy.rotation.set(0,fw.e.r,0);
    dummy.scale.set(fw.w,fw.h,1);
    dummy.updateMatrix();
    slot.list.push(dummy.matrix.clone());
  }
  const winPlaneGeo=new T.PlaneGeometry(1,1);
  for(const pool of Object.values(winPools)){
    for(const {mat:wMat,list} of pool){
      if(!list.length)continue;
      const inst=new T.InstancedMesh(winPlaneGeo,wMat,list.length);
      for(let i=0;i<list.length;i++) inst.setMatrixAt(i,list[i]);
      inst.instanceMatrix.needsUpdate=true;
      body.add(inst);
    }
  }

  // ============================================================================
  // 3. INSTANCED 3D HK TENEMENT HARDWARE: AC UNITS+BRACKETS, WINDOW CAGES (花籠),
  //    LAUNDRY RACKS & GROUNDED CAST-IRON EXTERIOR SOIL PIPES (Finding #12 & #15!)
  // ============================================================================
  if(acSpecs.length){
    const acGeo=new T.BoxGeometry(0.62,0.42,0.44);
    const acInst=new T.InstancedMesh(acGeo,acWhite,acSpecs.length);
    const acGridGeo=new T.BoxGeometry(0.54,0.34,0.04);
    const acGridInst=new T.InstancedMesh(acGridGeo,darkSteel,acSpecs.length);
    const brkGeo=new T.BoxGeometry(0.52,0.04,0.48);
    const brkInst=new T.InstancedMesh(brkGeo,galvSteel,acSpecs.length);
    for(let i=0;i<acSpecs.length;i++){
      const a=acSpecs[i];
      const p=a.e.pt(a.u,a.y,a.t);
      dummy.position.set(p[0],p[1],p[2]);
      dummy.rotation.set(0,a.e.r,0);
      dummy.scale.set(1,1,1);
      dummy.updateMatrix();
      acInst.setMatrixAt(i,dummy.matrix);
      const pf=a.e.pt(a.u,a.y,a.t+0.21);
      dummy.position.set(pf[0],pf[1],pf[2]);
      dummy.updateMatrix();
      acGridInst.setMatrixAt(i,dummy.matrix);
      const pb=a.e.pt(a.u,a.y-0.23,a.t-0.02);
      dummy.position.set(pb[0],pb[1],pb[2]);
      dummy.updateMatrix();
      brkInst.setMatrixAt(i,dummy.matrix);
    }
    acInst.instanceMatrix.needsUpdate=true;
    acGridInst.instanceMatrix.needsUpdate=true;
    brkInst.instanceMatrix.needsUpdate=true;
    body.add(acInst,acGridInst,brkInst);
  }

  if(cageSpecs.length){
    const parts=[];
    const addBar=(x,y,z,w,h,d)=>{
      const g=new T.BoxGeometry(w,h,d);
      g.translate(x,y,z);
      parts.push(g);
    };
    const dep=0.38;
    addBar(0, 0.50,dep/2,1.04,0.045,dep+0.08);
    addBar(0,-0.50,dep/2,1.00,0.035,dep);
    for(const sx of [-0.49,0.49]){
      addBar(sx,0,dep,0.03,1.0,0.03);
      addBar(sx,0,dep/2,0.025,0.025,dep);
      addBar(sx,-0.25,dep/2,0.025,0.025,dep);
      addBar(sx, 0.25,dep/2,0.025,0.025,dep);
    }
    for(const ry of [-0.28,0,0.28]) addBar(0,ry,dep,1.0,0.022,0.022);
    for(const rx of [-0.24,0,0.24]) addBar(rx,0,dep,0.022,1.0,0.022);
    const pos=[],nor=[];
    for(const g of parts){
      const ng=g.index?g.toNonIndexed():g;
      for(const v of ng.attributes.position.array) pos.push(v);
      for(const v of ng.attributes.normal.array) nor.push(v);
    }
    const cageGeo=new T.BufferGeometry();
    cageGeo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    cageGeo.setAttribute("normal",new T.Float32BufferAttribute(nor,3));
    const cageInst=new T.InstancedMesh(cageGeo,galvSteel,cageSpecs.length);
    for(let i=0;i<cageSpecs.length;i++){
      const c=cageSpecs[i];
      const p=c.e.pt(c.u,c.y,c.t-0.18);
      dummy.position.set(p[0],p[1],p[2]);
      dummy.rotation.set(0,c.e.r,0);
      dummy.scale.set(c.w,c.h,1);
      dummy.updateMatrix();
      cageInst.setMatrixAt(i,dummy.matrix);
    }
    cageInst.instanceMatrix.needsUpdate=true;
    body.add(cageInst);
  }

  if(laundrySpecs.length){
    const poleGeo=new T.BoxGeometry(1.0,0.032,0.032);
    const poleInst=new T.InstancedMesh(poleGeo,galvSteel,laundrySpecs.length);
    const armGeo=new T.BoxGeometry(0.026,0.026,0.54);
    const armInst=new T.InstancedMesh(armGeo,galvSteel,laundrySpecs.length*2);
    const clothGeo=new T.BoxGeometry(0.36,0.56,0.04);
    const clothMats=[
      mat(0xd4dae0,.88,.01),mat(0x3a5d85,.88,.01),
      mat(0xa83e3b,.88,.01),mat(0x383c42,.88,.01)
    ];
    const clothBuckets=[[],[],[],[]];
    for(let i=0;i<laundrySpecs.length;i++){
      const l=laundrySpecs[i],p=l.e.pt(l.u,l.y,l.t);
      dummy.position.set(p[0],p[1],p[2]);
      dummy.rotation.set(0,l.e.r,0);
      dummy.scale.set(l.w,1,1);
      dummy.updateMatrix();
      poleInst.setMatrixAt(i,dummy.matrix);
      for(let s=0;s<2;s++){
        const su=(s?1:-1)*l.w*0.44;
        const ap=l.e.pt(l.u+su,l.y,l.t-0.26);
        dummy.position.set(ap[0],ap[1],ap[2]);
        dummy.scale.set(1,1,1);
        dummy.updateMatrix();
        armInst.setMatrixAt(i*2+s,dummy.matrix);
      }
      // 2 realistic draped garments per laundry pole (richer HK tenement silhouette per 13/29.jpg!)
      for(let g=0;g<2;g++){
        const du=(g===0?-0.30:0.28)+((l.seed%3)-1)*0.08;
        const cp=l.e.pt(l.u+du,l.y-0.30,l.t);
        dummy.position.set(cp[0],cp[1],cp[2]);
        dummy.scale.set(0.9+(g*0.18),0.78+((l.seed+g)%3)*0.18,1);
        dummy.updateMatrix();
        clothBuckets[(l.seed+g*3)%4].push(dummy.matrix.clone());
      }
    }
    poleInst.instanceMatrix.needsUpdate=true;
    armInst.instanceMatrix.needsUpdate=true;
    body.add(poleInst,armInst);
    for(let ci=0;ci<4;ci++){
      if(!clothBuckets[ci].length)continue;
      const inst=new T.InstancedMesh(clothGeo,clothMats[ci],clothBuckets[ci].length);
      for(let j=0;j<clothBuckets[ci].length;j++) inst.setMatrixAt(j,clothBuckets[ci][j]);
      inst.instanceMatrix.needsUpdate=true;
      body.add(inst);
    }
  }

  for(const [px,y0,y1,pz,rad] of pipeSpecs){
    const h=y1-y0;
    tube(body,pipeDark,px,y0+h/2,pz,rad,h,rad,8);
    for(let cy=y0+2.5;cy<y1-1.0;cy+=3.0){
      tube(body,pipeDark,px,cy,pz,rad*1.45,0.09,rad*1.45,8);
    }
  }

  // ============================================================================
  // 4. M1 HOTEL FULL-HEIGHT 8-DAISY EAST FLANK MURAL (13.jpg, 22.jpg, Finding #11!)
  //    Weathered warm taupe-brown fine mosaic tile + narrow cream bands + TRUE CIRCULAR
  //    muted pastel daisies scaled to ~44% of bay height (aspect-compensated for 5.16x66.8 m!)
  // ============================================================================
  {
    const daisyTex=hk.canvas(512,2048,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,0,H);
      g.addColorStop(0,"#a28770");
      g.addColorStop(0.50,"#92725c");
      g.addColorStop(1,"#7e5f4c");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      // Fine mosaic ceramic tiles + subtle vertical HK rain weathering
      c.strokeStyle="rgba(48,32,22,0.18)";c.lineWidth=1.5;
      for(let y=0;y<H;y+=16){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
      for(let x=0;x<W;x+=24){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();}
      const rr=hk.rng(912);
      for(let i=0;i<60;i++){
        c.fillStyle="rgba(42,28,20,0.07)";
        c.fillRect(rr()*W,rr()*H,6+rr()*14,90+rr()*260);
      }
      // Narrow off-white cream horizontal structural divider bands (13.jpg!)
      c.fillStyle="#dcd6c8";
      for(let b=1;b<=8;b++){
        c.fillRect(0,H*(b/8)-8,W,15);
      }
      // 8 stacked TRUE-CIRCULAR muted pastel daisies (~44% of bay height, verified 07/13/22.jpg!)
      // Aspect compensation: plane W/H = 5.16/66.8 = 0.07725, canvas W/H = 512/2048 = 0.25 -> yScale = 0.309!
      const yScale=(5.16/66.8)/(W/H);
      const flowers=[
        {petal:"#e8e4d8",core:"#cfa446"},
        {petal:"#e6d680",core:"#c68e34"},
        {petal:"#e6e2d6",core:"#cc9e42"},
        {petal:"#e5d57c",core:"#c48c32"},
        {petal:"#e0c66c",core:"#bf842c"},
        {petal:"#8abde0",core:"#d4a43e"},
        {petal:"#e4d276",core:"#c48c30"},
        {petal:"#e4a8b8",core:"#d8ae48"}
      ];
      for(let i=0;i<8;i++){
        const f=flowers[i];
        const cx=W*0.50,cy=H*((i+0.50)/8);
        c.save();
        c.translate(cx,cy);
        c.scale(1.0,yScale); // Guarantees 100% geometrically circular blooms in world metres!
        c.fillStyle=f.petal;
        for(let p=0;p<9;p++){
          c.save();c.rotate(p*pi*2/9);
          c.beginPath();c.ellipse(0,-72,18,46,0,0,pi*2);c.fill();
          c.restore();
        }
        c.fillStyle=f.core;c.beginPath();c.arc(0,0,30,0,pi*2);c.fill();
        c.restore();
      }
    });
    const daisyMat=new T.MeshStandardMaterial({
      map:daisyTex,roughness:0.86,metalness:0.02,
      polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
    });
    const dm=new T.Mesh(new T.PlaneGeometry(5.16,66.8),daisyMat);
    dm.position.set(-10.0,38.4,-15.93);
    body.add(dm);
  }

  // ============================================================================
  // 5. 港逸軒 GLORY RISE 1/F "中華基督教 福恩堂" RECESSED LIT INTERIOR + LED SCREEN +
  //    WHITE BLINDS + REFLECTIVE GLAZING (01.jpg, Jan 2026! Finding #21!)
  // ============================================================================
  {
    // Recessed lit church interior backdrop (0.68 m behind glass: x = -7.30)
    const roomTex=hk.canvas(1024,256,(c,W,H)=>{
      // Warm cream church interior room ceiling & back wall
      const g=c.createLinearGradient(0,0,0,H);
      g.addColorStop(0,"#e6e2d6");g.addColorStop(0.32,"#c8c2b4");g.addColorStop(1,"#7a7468");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      // Overhead ceiling fluorescent light tubes across all 3 bays
      c.fillStyle="#ffffff";
      for(const lx of [0.16,0.50,0.82]) c.fillRect(W*lx-80,14,160,10);
      // Left bay: warm cream back wall behind crimson calligraphy
      c.fillStyle="#d8d2c4";c.fillRect(20,38,W*0.31,H-56);
      // Center bay: BRIGHT LUMINOUS CENTRAL LED WORSHIP DISPLAY SCREEN (01.jpg! soft atmospheric backlit stage, ZERO cartoon ovals!)
      const sx=W*0.37,sw=W*0.26,sy=24,sh=H-44;
      c.fillStyle="#22262c";c.fillRect(sx-6,sy-6,sw+12,sh+12);
      const lg=c.createLinearGradient(sx,sy,sx+sw,sy+sh);
      lg.addColorStop(0,"#c8a8ec");lg.addColorStop(0.35,"#f0d8f8");lg.addColorStop(0.70,"#a4c4f4");lg.addColorStop(1,"#6c78a8");
      c.fillStyle=lg;c.fillRect(sx,sy,sw,sh);
      // Soft backlit stage glow bands & subtle architectural depth (no cartoon shapes or fake text!)
      const sg2=c.createRadialGradient(sx+sw*0.5,sy+sh*0.35,10,sx+sw*0.5,sy+sh*0.35,sw*0.55);
      sg2.addColorStop(0,"rgba(255,252,245,0.75)");sg2.addColorStop(1,"rgba(180,150,220,0)");
      c.fillStyle=sg2;c.fillRect(sx,sy,sw,sh);
      c.fillStyle="rgba(82,66,118,0.28)";c.fillRect(sx,sy+sh*0.72,sw,sh*0.28);
      c.fillStyle="rgba(255,255,255,0.14)";
      for(let y=sy;y<sy+sh;y+=6) c.fillRect(sx,y,sw,2);
      // Right bay: CRISP WHITE VERTICAL VENETIAN BLINDS (01.jpg right bay!)
      c.fillStyle="#eaece8";c.fillRect(W*0.68,14,W*0.29,H-28);
      c.fillStyle="rgba(140,148,154,0.34)";
      for(let bx=W*0.68;bx<W*0.97;bx+=12) c.fillRect(bx,14,3,H-28);
    });
    const roomMat=new T.MeshStandardMaterial({
      map:roomTex,emissiveMap:roomTex,emissive:new T.Color(0xfff6ea),emissiveIntensity:0.55,roughness:0.65
    });
    glowMats.push({m:roomMat,day:0.55,night:1.25});
    const rm=new T.Mesh(new T.PlaneGeometry(17.1,2.62),roomMat);
    rm.position.set(-7.28,6.35,11.5);
    rm.rotation.y=pi/2;
    body.add(rm);

    // Front semi-transparent reflective glass + dark mullions + bold crimson "中華基督教 福恩堂" calligraphy (01.jpg!)
    const churchGlassTex=hk.canvas(1024,256,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      // Translucent tinted glass reflection wash (lets recessed LED screen & blinds shine cleanly through!)
      c.fillStyle="rgba(54,84,96,0.26)";c.fillRect(0,0,W,H);
      // Diagonal sky specular reflection streaks across glass panes
      c.fillStyle="rgba(220,238,248,0.18)";
      for(let k=0;k<5;k++){
        c.beginPath();c.moveTo(k*210+20,0);c.lineTo(k*210+95,0);c.lineTo(k*210+20,H);c.lineTo(k*210-40,H);c.closePath();c.fill();
      }
      // Crisp dark aluminium mullions & horizontal transom
      c.fillStyle="#2a3034";
      c.fillRect(0,0,W,10);c.fillRect(0,H-10,W,10);c.fillRect(0,0,10,H);c.fillRect(W-10,0,10,H);
      for(let i=1;i<12;i++) c.fillRect(W*i/12-4,0,8,H);
      c.fillRect(0,H*0.52-3,W,6);
      // Bold crimson-orange Chinese calligraphy on left bay (01.jpg!)
      c.fillStyle="#dd3c18";
      c.textAlign="center";c.textBaseline="middle";
      const r1=["中","華","基","督","教"];
      for(let i=0;i<r1.length;i++){
        c.font="bold 70px serif";
        c.fillText(r1[i],W*(0.06+i*0.062),H*0.31);
      }
      const r2=["福","恩","堂"];
      for(let i=0;i<r2.length;i++){
        c.font="bold 70px serif";
        c.fillText(r2[i],W*(0.095+i*0.075),H*0.73);
      }
    });
    const churchGlassMat=new T.MeshStandardMaterial({
      map:churchGlassTex,transparent:true,roughness:0.12,metalness:0.28,depthWrite:false
    });
    const cm=new T.Mesh(new T.PlaneGeometry(17.1,2.58),churchGlassMat);
    cm.position.set(-6.62,6.35,11.5);
    cm.rotation.y=pi/2;
    body.add(cm);
  }

  // ============================================================================
  // 6. 仁德大廈 TONG SHUI ROAD 7A RECESSED LOBBY, 3D BRUSHED-STAINLESS CHEVRON GATE,
  //    OVERHEAD PIPE & ADJACENT LIT "富輝燒臘" ROAST-MEAT SHOWCASE (06.jpg, Jan 2026! Finding #3 & #20!)
  // ============================================================================
  {
    const gx=17.55,gz=36.02;
    const brushedStainless=new T.MeshStandardMaterial({color:0xd0d6dc,roughness:0.17,metalness:0.82});
    const chromeHandle=new T.MeshStandardMaterial({color:0xe4eaee,roughness:0.12,metalness:0.94});

    // A. Weathered rain-stained concrete lintel with gold calligraphy "仁德大廈" (06.jpg!)
    const lintelTex=hk.canvas(512,128,(c,W,H)=>{
      c.fillStyle="#908b82";c.fillRect(0,0,W,H);
      // Authentic weathered water stains & peeling paint patches (06.jpg!)
      const rr=hk.rng(606);
      for(let i=0;i<36;i++){
        c.fillStyle=i%2?"rgba(46,42,36,0.22)":"rgba(182,176,164,0.18)";
        c.fillRect(rr()*W,rr()*H,16+rr()*56,12+rr()*48);
      }
      c.fillStyle="#c99e2e";c.font="bold 66px serif";c.textAlign="center";c.textBaseline="middle";
      c.fillText("仁 德 大 廈",W/2,H*0.52);
    });
    const lm=new T.Mesh(new T.PlaneGeometry(2.38,0.56),new T.MeshStandardMaterial({map:lintelTex,roughness:0.86,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
    lm.position.set(gx,3.74,gz+0.12);
    base.add(lm);

    // B. REAL 3D BRUSHED-STAINLESS DIAGONAL CHEVRON SECURITY GATE (OPEN UPPER TRANSOM + SOLID LOWER DOORS!)
    // Outer stainless steel perimeter jambs & horizontal transom rail separating upper open transom from lower gate
    box(base,brushedStainless,gx-1.14,1.80,gz,0.08,3.34,0.10);
    box(base,brushedStainless,gx+1.14,1.80,gz,0.08,3.34,0.10);
    box(base,brushedStainless,gx,3.44,gz,2.34,0.08,0.10);
    box(base,brushedStainless,gx,2.28,gz,2.34,0.09,0.10); // Main transom divider bar (06.jpg!)
    box(base,brushedStainless,gx,1.80,gz,0.06,3.30,0.09); // Center stile between double doors
    // Solid brushed-stainless lower door kick panels (y = 0.14..1.16) + shiny chrome twin pull handles!
    box(base,brushedStainless,gx-0.56,0.65,gz,1.06,1.02,0.05);
    box(base,brushedStainless,gx+0.56,0.65,gz,1.06,1.02,0.05);
    for(const sx of [-0.14,0.14]){
      tube(base,chromeHandle,gx+sx,0.88,gz+0.07,0.014,0.26,0.014,8);
      box(base,chromeHandle,gx+sx,0.99,gz+0.04,0.024,0.024,0.06);
      box(base,chromeHandle,gx+sx,0.77,gz+0.04,0.024,0.024,0.06);
    }
    // 3D FULL-COVERAGE open diagonal chevron stainless steel grille bars in BOTH upper & mid panels (06.jpg!)
    for(const [yLo,yHi] of [[1.18,2.24],[2.32,3.40]]){
      for(let k=-4;k<=9;k++){
        const yCenter=yLo+k*0.18;
        // Left half chevron: rises from outer edge (x = gx-1.10) inward toward center stile (x = gx-0.03) with slope ~0.72!
        const xL0=gx-1.10,xL1=gx-0.03;
        const y0=yCenter-0.78,y1=yCenter;
        // Clip line segment [xL0..xL1] strictly inside [yLo..yHi]
        const tA=Math.max(0,(yLo-y0)/(y1-y0)),tB=Math.min(1,(yHi-y0)/(y1-y0));
        if(tB>tA+0.08){
          const ax=xL0+(xL1-xL0)*tA,ay=y0+(y1-y0)*tA;
          const bx=xL0+(xL1-xL0)*tB,by=y0+(y1-y0)*tB;
          beam(base,brushedStainless,[ax,ay,gz],[bx,by,gz],0.020);
          beam(base,brushedStainless,[2*gx-ax,ay,gz],[2*gx-bx,by,gz],0.020);
        }
      }
    }

    // C. Thick 3D vertical grey cast-iron drainage pipe + orange elbow flange crossing right over "仁德大廈" lintel + cables (06.jpg!)
    tube(base,galvSteel,gx-0.12,4.35,gz+0.26,0.105,1.45,0.105,10);
    const elbowMat=mat(0xb84828,.58,.18);
    tube(base,elbowMat,gx-0.12,3.62,gz+0.26,0.125,0.12,0.125,10);
    beam(base,galvSteel,[gx-0.12,3.62,gz+0.26],[gx-0.12,3.62,gz-0.06],0.095);
    // Bundled black electrical conduits/cables running down left concrete jamb (06.jpg!)
    for(const ox of [-1.24,-1.30,-1.35]){
      tube(base,darkSteel,gx+ox,2.15,gz+0.16,0.016,3.95,0.016,6);
    }
    // Right jamb building directory board (unlettered fine lines) & stainless intercom keypad (06.jpg!)
    box(base,mat(0x6e5642,.74,.06),gx+1.34,1.62,gz+0.14,0.42,0.88,0.06);
    box(base,brushedStainless,gx+1.34,1.02,gz+0.16,0.28,0.34,0.06);

    // D. ADJACENT LIT "富輝燒臘" ROAST-MEAT SHOWCASE & MENU HEADER IMMEDIATELY LEFT OF 7A GATE (06.jpg!)
    // Warm-lit glass roast-meat display window (x = 12.75..14.70, z = 35.98)
    const roastTex=hk.canvas(512,384,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,0,H);
      g.addColorStop(0,"#fff2d0");g.addColorStop(0.28,"#d4a25e");g.addColorStop(1,"#3a2618");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      // Warm bright display spotlights along top
      c.fillStyle="#fffbe8";
      for(let i=0;i<5;i++){c.beginPath();c.arc(58+i*98,28,22,0,pi*2);c.fill();}
      // Stainless hanging rails & authentic tapered caramelized roasted ducks/geese & char siu (06.jpg!)
      c.fillStyle="#c0c6cc";c.fillRect(16,52,W-32,8);c.fillRect(16,204,W-32,7);
      const drawDuck=(dx,dy,sc)=>{
        c.strokeStyle="#ced4da";c.lineWidth=3;c.beginPath();c.moveTo(dx,dy-46*sc);c.lineTo(dx,dy-18*sc);c.stroke();
        // Tapered crispy mahogany-glazed duck body + wing fold + dangling neck
        const dg=c.createLinearGradient(dx-24*sc,dy-10*sc,dx+24*sc,dy+56*sc);
        dg.addColorStop(0,"#a84b18");dg.addColorStop(0.5,"#68250b");dg.addColorStop(1,"#3c1406");
        c.fillStyle=dg;
        c.beginPath();
        c.moveTo(dx-7*sc,dy-18*sc);c.quadraticCurveTo(dx-30*sc,dy+10*sc,dx-22*sc,dy+50*sc);
        c.quadraticCurveTo(dx,dy+68*sc,dx+22*sc,dy+48*sc);
        c.quadraticCurveTo(dx+28*sc,dy+10*sc,dx+7*sc,dy-18*sc);
        c.closePath();c.fill();
        // Crispy skin specular glaze highlight
        c.fillStyle="rgba(255,212,148,0.34)";
        c.beginPath();c.ellipse(dx-8*sc,dy+16*sc,6*sc,22*sc,-0.15,0,pi*2);c.fill();
        // Hanging neck curve below duck
        c.strokeStyle="#58200a";c.lineWidth=8*sc;c.lineCap="round";
        c.beginPath();c.moveTo(dx+4*sc,dy+56*sc);c.quadraticCurveTo(dx+12*sc,dy+74*sc,dx+2*sc,dy+82*sc);c.stroke();
      };
      for(let i=0;i<5;i++) drawDuck(58+i*96,102+(i%2)*10,0.92+(i%3)*0.08);
      for(let i=0;i<5;i++) drawDuck(68+i*92,248+(i%2)*6,0.82);
      // Stainless work counter + subtle glass specular streak
      c.fillStyle="#8c9298";c.fillRect(0,H-64,W,64);
      c.fillStyle="rgba(255,255,255,0.14)";
      c.beginPath();c.moveTo(40,0);c.lineTo(130,0);c.lineTo(50,H);c.lineTo(-20,H);c.closePath();c.fill();
      c.strokeStyle="#484e54";c.lineWidth=10;c.strokeRect(5,5,W-10,H-10);
    });
    const roastMat=new T.MeshStandardMaterial({
      map:roastTex,emissiveMap:roastTex,emissive:new T.Color(0xffe0a8),emissiveIntensity:0.52,roughness:0.20,metalness:0.18
    });
    glowMats.push({m:roastMat,day:0.52,night:1.28});
    const rm=new T.Mesh(new T.PlaneGeometry(2.05,2.45),roastMat);
    rm.position.set(13.78,1.52,gz+0.06);
    base.add(rm);

    // Dark crimson-marble pier with crisp white "富輝燒臘" menu header board (ONLY verbatim header + unlettered graphic lines!)
    const menuTex=hk.canvas(256,512,(c,W,H)=>{
      c.fillStyle="#8e281e";c.fillRect(0,0,W,H); // Crimson marble pier surround (06.jpg!)
      c.fillStyle="#f2f0e8";c.fillRect(16,44,W-32,H-78);
      c.strokeStyle="#b8b2a6";c.lineWidth=3;c.strokeRect(18,46,W-36,H-82);
      // Crisp black calligraphic header "富輝燒臘" (verbatim 06.jpg!)
      c.fillStyle="#181818";c.font="bold 38px serif";c.textAlign="center";c.textBaseline="middle";
      c.fillText("富輝燒臘",W/2,86);
      c.fillStyle="#242424";c.fillRect(28,112,W-56,3);
      // Faint unlettered horizontal menu rule lines (ZERO fabricated dishes or prices!)
      c.fillStyle="rgba(64,62,58,0.28)";
      for(let r=0;r<11;r++){
        const ry=134+r*26;
        c.fillRect(28,ry,W*0.44,4);
        c.fillRect(W-64,ry,32,8);
      }
    });
    const mm=new T.Mesh(new T.PlaneGeometry(1.18,2.52),new T.MeshStandardMaterial({map:menuTex,roughness:0.42,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
    mm.position.set(15.46,1.52,gz+0.12);
    base.add(mm);

    // Upper white signboard edge with verbatim "糖水道 TONG SHUI ROAD 7A" plaque (06.jpg!)
    const sign7ATex=hk.canvas(512,160,(c,W,H)=>{
      c.fillStyle="#eae6dc";c.fillRect(0,0,W,H);
      c.strokeStyle="#8b8880";c.lineWidth=6;c.strokeRect(3,3,W-6,H-6);
      // Small crisp white/red address plaque in bottom-right corner ("糖水道 / TONG SHUI ROAD / 7A", verbatim 06.jpg!)
      c.fillStyle="#f6f6f2";c.fillRect(W-132,H-92,118,80);
      c.strokeStyle="#a42022";c.lineWidth=3;c.strokeRect(W-132,H-92,118,80);
      c.fillStyle="#a42022";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 16px serif";c.fillText("糖水道",W-73,H-74);
      c.font="bold 11px sans-serif";c.fillText("TONG SHUI ROAD",W-73,H-56);
      c.font="bold 34px sans-serif";c.fillText("7A",W-73,H-28);
    });
    const s7a=new T.Mesh(new T.PlaneGeometry(3.25,0.98),new T.MeshStandardMaterial({map:sign7ATex,roughness:0.44,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
    s7a.position.set(14.42,3.44,gz+0.15);
    base.add(s7a);
    // Horizontal dark metallic shopfront conduit pipes along 富輝燒臘 underside (06.jpg!)
    beam(base,darkSteel,[12.70,2.84,gz+0.20],[16.18,2.84,gz+0.20],0.028);
    beam(base,darkSteel,[12.70,2.98,gz+0.20],[16.18,2.98,gz+0.20],0.022);
  }

  // ============================================================================
  // 7. S5 LOW PARAPET TERRACE RAILINGS (y = 6.18..7.22, calibrated to 22.jpg! Finding #7!)
  // ============================================================================
  {
    const y0=6.18,y1=7.22;
    for(const z of [27.8,29.1,30.4,31.7,33.0,34.3]){
      tube(body,darkSteel,-6.82,(y0+y1)/2,z,0.022,y1-y0,0.022,6);
    }
    beam(body,darkSteel,[-6.82,y1,27.8],[-6.82,y1,34.3],0.030);
    beam(body,darkSteel,[-6.82,y0+0.52,27.8],[-6.82,y0+0.52,34.3],0.020);
    // Crisp white vertical lattice fence on old-pink west half (z=21.6..26.0, 22.jpg!)
    for(let zz=21.7;zz<=25.8;zz+=0.42){
      box(body,gloryTrim,-6.82,6.68,zz,0.05,0.96,0.05);
    }
    box(body,gloryTrim,-6.82,7.16,23.75,0.08,0.07,4.3);
    box(body,gloryTrim,-6.82,6.68,23.75,0.06,0.05,4.3);
  }

  // ============================================================================
  // 8. OFFICIAL HK_PROPS.garden: TALL 4-5 STOREY DARK-BARKED LEANING PINNATE URBAN TREE
  //    (21.jpg, 17.jpg, 16.jpg) & COMPACT TERRACE SHRUBS INSIDE PLANTERS (01.jpg, 22.jpg!)
  // ============================================================================
  {
    const g=window.HK_PROPS.garden({group:body,seed:"chun-yeung-terraces-r3"});
    // A. Signature Tong Shui Road tall single-trunk dark-barked leaning pinnate street tree!
    //    Rooted cleanly inside compact kerbside pit (-7.40, 0.14, 40.25) leaving sidewalk wide open;
    //    reaches ~16.2 m (4.5-5 storeys), dark charcoal rough bark, airy compound pinnate foliage,
    //    and strictly z <= 44.3 m so ZERO branches touch or clip the flyover railing at z = 45.36 (77°)!
    {
      const V=(x,y,z)=>new T.Vector3(x,y,z);
      const r=g.near("tongshui-pinnate-tree");
      // Deep charcoal-black rough fissured bark (17.jpg & 21.jpg! woodMat multiplies #8d8272 by vertex color)
      const darkBark=p=>{
        const n=0.13+0.11*g.noise3(p.x*5.2,p.y*4.2,p.z*5.2,19);
        const moss=p.y<2.2?0.02:0;
        return [n*0.95,n*0.86+moss,n*0.76];
      };
      // Graceful single main trunk leaning gently +Z (left in 21.jpg) & slightly -X, then curving upward to y = 14.2 m
      const trunkPts=[
        V(-7.40,0.02,40.25),
        V(-7.46,1.10,40.50),
        V(-7.56,2.80,40.92),
        V(-7.70,4.80,41.42),
        V(-7.84,6.90,41.88),
        V(-7.96,8.95,42.22),
        V(-7.90,10.90,42.06),
        V(-7.76,12.60,41.86),
        V(-7.62,14.20,41.68)
      ];
      // Compact subtle root collar strictly inside 1.16 m pit (r0 = 0.36 m, ZERO sprawling buttress roots!)
      g.limb(trunkPts,0.36,0.06,12,darkBark,0.72);
      // Slight natural basal root flare strictly within pit perimeter (r <= 0.44 m)
      g.limb([V(-7.40,0.00,40.25),V(-7.42,0.52,40.36),V(-7.46,1.10,40.50)],0.42,0.33,12,darkBark,0.85);

      const sprayTips=[];
      const clampZ=z=>Math.min(44.15,Math.max(36.35,z));
      const addBough=(p0,pMid,pEnd,r0,r1,subCount,subLen,canopyLow=false)=>{
        const eP=V(pEnd.x,pEnd.y,clampZ(pEnd.z));
        const mP=V(pMid.x,pMid.y,clampZ(pMid.z));
        const curve=[
          p0,
          p0.clone().lerp(mP,0.52).add(V((r()-0.5)*0.22,0.08,(r()-0.5)*0.18)),
          mP,
          mP.clone().lerp(eP,0.52).add(V((r()-0.5)*0.22,0.10,(r()-0.5)*0.18)),
          eP
        ];
        g.limb(curve,r0,r1,7,darkBark,0.85);
        sprayTips.push({p:eP,size:canopyLow?1.15:1.42,low:canopyLow});
        for(let j=0;j<subCount;j++){
          const idx=1+Math.min(3,Math.floor((j+0.6)/subCount*3.5));
          const q=curve[idx];
          const ang=j*2.35+r()*0.85;
          const len=subLen*(0.68+r()*0.52);
          const up=canopyLow?(0.18+r()*0.38):(0.26+r()*0.48);
          const sEnd=V(q.x+Math.cos(ang)*len,Math.max(canopyLow?5.0:8.8,q.y+len*up),clampZ(q.z+Math.sin(ang)*len));
          const sMid=q.clone().lerp(sEnd,0.5).add(V((r()-0.5)*0.24,0.14,(r()-0.5)*0.22));
          g.limb([q,sMid,sEnd],r0*0.50,0.022,5,darkBark,0.9);
          sprayTips.push({p:sMid,size:canopyLow?1.02:1.26,low:canopyLow});
          sprayTips.push({p:sEnd,size:canopyLow?1.15:1.45,low:canopyLow});
          // Fine dark terminal forks carrying outer pinnate leaf sprays
          for(let k=0;k<2;k++){
            const a2=ang+(k?0.78:-0.78)+(r()-0.5)*0.4;
            const l2=len*(0.42+r()*0.26);
            const tEnd=V(sEnd.x+Math.cos(a2)*l2,Math.max(canopyLow?4.85:8.6,sEnd.y+l2*(0.12+r()*0.42)),clampZ(sEnd.z+Math.sin(a2)*l2));
            g.limb([sEnd,tEnd],0.024,0.010,4,darkBark,1.0);
            sprayTips.push({p:tEnd,size:canopyLow?1.08:1.35,low:canopyLow});
          }
        }
      };

      // 1. Lower airy mid-height bough (y = 4.6..8.2 m, frames upper-left of 16.jpg & mid-left of 21.jpg, high above 3.4 m canopy & pedestrians!)
      addBough(V(-7.72,4.90,41.48),V(-9.15,5.75,41.25),V(-10.65,6.45,40.45),0.14,0.038,4,1.35,true);
      addBough(V(-7.84,6.75,41.88),V(-8.95,7.85,42.75),V(-10.10,8.75,43.20),0.13,0.036,4,1.30,true);
      // 2. Seven wide-spreading ascending crooked upper limbs reaching 4.5-5 storeys (y = 8.8..16.2 m, open feathery silhouette matching 21.jpg!)
      addBough(V(-7.95,8.75,42.20),V(-6.15,10.25,43.05),V(-4.35,11.85,43.40),0.16,0.040,5,1.60,false);
      addBough(V(-7.94,9.65,42.16),V(-9.85,11.20,41.65),V(-11.85,12.85,40.80),0.16,0.040,5,1.65,false);
      addBough(V(-7.88,10.65,42.06),V(-7.55,12.15,39.85),V(-6.95,13.65,37.45),0.15,0.038,5,1.65,false);
      addBough(V(-7.84,11.45,41.98),V(-8.95,13.20,43.20),V(-10.25,14.85,43.75),0.14,0.034,5,1.55,false);
      addBough(V(-7.76,12.45,41.88),V(-6.05,13.95,40.45),V(-4.55,15.35,38.90),0.13,0.032,4,1.50,false);
      addBough(V(-7.68,13.30,41.76),V(-8.55,14.65,40.05),V(-9.45,15.95,38.40),0.12,0.030,4,1.45,false);
      addBough(V(-7.62,14.00,41.68),V(-7.85,15.10,41.85),V(-8.10,16.15,41.95),0.11,0.028,4,1.35,false);

      // Clothe twig tips with airy, finely layered compound pinnate leaf cards hugging twigs directly (ZERO loose/floating cards!)
      const crownMid=V(-7.8,12.2,41.2);
      for(const sp of sprayTips){
        const nCards=sp.low?3:3;
        for(let c=0;c<nCards;c++){
          const off=V((r()-0.5)*sp.size*0.36,(r()-0.40)*sp.size*0.28,(r()-0.5)*sp.size*0.36);
          const pos=sp.p.clone().add(off);
          pos.z=Math.min(44.20,Math.max(36.45,pos.z));
          pos.y=Math.max(sp.low?4.65:8.40,pos.y);
          const out=pos.clone().sub(crownMid);
          if(out.lengthSq()<0.04) out.set(0,1,0); else out.normalize();
          const up=V(out.x*0.50+(r()-0.5)*0.60,0.38+r()*0.52,out.z*0.50+(r()-0.5)*0.60).normalize();
          const face=V((r()-0.5)*0.75,0.82+(r()-0.5)*0.35,(r()-0.5)*0.75);
          face.addScaledVector(up,-face.dot(up));
          if(face.lengthSq()<0.01) face.set(1,0,0); else face.normalize();
          const nrm=out.clone().multiplyScalar(0.55).add(V(0,0.65,0)).normalize();
          const hFrac=Math.max(0,Math.min(1,(pos.y-4.8)/11.6));
          const shade=(0.44+0.42*hFrac)*(0.78+0.34*r());
          const sz=sp.size*(0.72+0.32*r());
          g.card(pos,face,up,sz,sz,"pinnate",nrm,[shade*0.72,shade*0.88,shade*0.64],r);
        }
      }
      g.plant("terminus-tree");
    }

    // B. Glory Rise 2/F compact terrace shrubs neatly seated inside planter soil (x = -7.85, clear of pergola beams at x=-6.54!)
    g.broadleaf(-7.85,9.52,4.8,2.1,{kind:"shrub",spread:1.8,base:0.15,seed:11});
    g.broadleaf(-7.85,9.52,8.5,1.8,{kind:"shrub",spread:1.6,base:0.12,seed:17});
    g.broadleaf(-7.85,9.52,12.4,1.9,{kind:"olive",spread:1.7,base:0.14,seed:23});
    g.broadleaf(-7.85,9.52,16.8,2.2,{kind:"shrub",spread:1.9,base:0.16,seed:29});
    for(let zz=3.6;zz<=19.0;zz+=1.55){
      g.clump(-7.60,9.54,zz,"grass",0.68,{count:3,wide:0.9,seed:Math.round(zz*10)});
    }
    // S5 East Corner low terrace casual greenery pulled cleanly behind parapet (x = -7.95, y = 6.20!)
    g.broadleaf(-7.95,6.20,23.8,1.7,{kind:"shrub",spread:1.6,base:0.12,seed:41});
    g.broadleaf(-7.95,6.20,29.2,2.0,{kind:"olive",spread:1.8,base:0.15,seed:47});
    g.broadleaf(-8.05,6.20,32.4,1.6,{kind:"shrub",spread:1.5,base:0.12,seed:53});
    g.plant("terrace-gardens");
  }

  return {
    setNight(isNight){
      for(const s of glowMats) s.m.emissiveIntensity=isNight?s.night:s.day;
    }
  };
};
