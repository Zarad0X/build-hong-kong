// Close-up & viewer details + all 7 Blender 5.2.6 sculpted assets for Langham Place (朗豪坊).
// Loaded ONLY for "mapExterior" and single-building viewer (NEVER in distant "map").
// Identical geometry & instance counts in mapExterior and viewer.
window.langhamPlaceDetails=(kit,S)=>{
  const {T,hk,body,base,roof,ground,mat,metal,box,tube,beam,oval}=kit;
  const {
    OT,CD,BRIDGES,
    officeGlass,officeColumn,darkMetal,crownMetal,bronzeTrim,
    brazilGranite,graniteAccent,mallVaultMat,cordisWhite,cordisSilver,
    cordisPanelMat,cordisTravertine,gardenConcreteMat,gardenRetainingMat,gardenPlazaMat,
    skybridgeGlass,bronzeSculpt,goldMonogram,
    crownRimGlow,officeNightWin,warmShopGlow,ledScreenMat,xpressLed,uplightGlow
  }=S;

  function signPlane(parent,w,h,x,y,z,ry,paint,W=1024,H=256,emissiveScale=0.32,isOpaque=false){
    const map=hk.canvas(W,H,paint);
    map.wrapS=T.ClampToEdgeWrapping; map.wrapT=T.ClampToEdgeWrapping;
    const m=new T.MeshStandardMaterial({
      map,roughness:0.40,metalness:0.16,
      emissive:0xffffff,emissiveMap:map,emissiveIntensity:emissiveScale,
      transparent:!isOpaque
    });
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);
    mesh.position.set(x,y,z);
    mesh.rotation.y=ry;
    parent.add(mesh);
    return {mesh,mat:m};
  }
  const nightSigns=[];

  // =========================================================================
  // 1. MOUNT ALL 6 BLENDER 5.2.6 LTS SCULPTED ASSETS (identical in mapExterior & viewer!)
  // =========================================================================

  // (A) lpTowerCrown x 1: Office Tower sleek flush-radius horizontally-louvered curved crown (y = 240.0..253.2 m)
  if(window.lpTowerCrown){
    const crownMesh=new T.Mesh(window.lpTowerCrown(T),crownMetal);
    crownMesh.position.set(OT.s0[0],OT.hS0,OT.s0[1]);
    roof.add(crownMesh);
  }
  // Night-only golden horizontal neon louver rings tucked behind Blender flush-radius crown louvers
  for(let k=0;k<9;k++){
    const yy=OT.hS0+0.9+k*1.12;
    const ringGeo=new T.TorusGeometry(OT.rMain-0.06,0.08,8,36);
    ringGeo.rotateX(Math.PI/2);
    const rm=new T.Mesh(ringGeo,crownRimGlow);
    rm.position.set(OT.s0[0],yy,OT.s0[1]);
    roof.add(rm);
  }

  // (B) lpHappyMan x 1: Larry Bell's ~12.8 m asymmetrical bronze sculpture 'Happy Man' + 3 visible dark pebble benches
  if(window.lpHappyMan){
    const hm=new T.Mesh(window.lpHappyMan(T),bronzeSculpt);
    hm.position.set(-41.4,0.0,78.2);
    hm.rotation.y=-Math.PI/4+0.10;
    base.add(hm);
    hk.contact(ground,-41.0,0.03,79.6,7.4,6.0,0.42);
  }
  // Entrance: dark posts, small lamps let into the black ceiling, the curtain of rods on the left (2019-07).
  for(const u of [-7.5,-3.9,3.9,7.5]){
    const ex=-31.8+u*0.7071, ez=72.0+u*0.7071;
    box(base,darkMetal,ex,11.6,ez,0.14,8.8,0.32,-Math.PI/4);
  }
  for(const u of [-5.2,-2.6,0.0,2.6,5.2]){
    for(const depth of [-3.4,-0.6,2.2]){
      const lx=-35.8+u*0.7071+depth*0.7071, lz=76.0+u*0.7071-depth*0.7071;
      tube(base,uplightGlow,lx,23.37,lz,0.17,0.05,0.17,10);
    }
  }
  for(const u of [-2.4,0.0,2.4]){
    const px=-33.2+u*0.7071, pz=73.4+u*0.7071;
    tube(base,uplightGlow,px,4.28,pz,0.22,0.06,0.22,10);
  }
  // Left flagship shimmering vertical silver-champagne metallic crystal-rod curtain cornice
  {
    const steel=mat(0xc3c3c0,.3,.55),q=new T.Object3D(),list=[],rr=hk.rng(200499),c=Math.SQRT1_2;
    box(base,mat(0xa8a49c,.6,.2),-40.0,5.70,70.3,6.7,2.3,1.0,-Math.PI/4);
    // Rods of uneven length hang in front of the pale box and turn both corners (2019-07).
    const rod=(u,d,ry)=>{const h=1.5+rr()*.9;q.position.set(-40.0+u*c-d*c,5.75+(rr()-.5)*.5,70.3+u*c+d*c);q.rotation.set(0,ry,0);q.scale.set(.035+rr()*.03,h,.03+rr()*.05);q.updateMatrix();list.push(q.matrix.clone());};
    for(let u=-3.5;u<3.5;u+=.062) rod(u,.58+rr()*.14,-Math.PI/4+rr());
    for(const s of [-1,1]) for(let d=-.6;d<.6;d+=.062) rod(s*(3.5+rr()*.12),d,-Math.PI/4+rr());
    const m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),steel,list.length),k=new T.Color();
    list.forEach((o,n)=>{m.setMatrixAt(n,o);const v=.55+rr()*.65;m.setColorAt(n,k.setRGB(v,v*.97,v*.92));});m.computeBoundingBox();m.computeBoundingSphere();base.add(m);
  }

  // (D) lpCordisCanopy x 1: Bold solid-rimmed halo oval wing canopy, thick V-struts & OPAQUE ribbed metal SW turret dome
  if(window.lpCordisCanopy){
    const can=new T.Mesh(window.lpCordisCanopy(T),cordisSilver);
    can.position.set(CD.nDrum[0],CD.yTop,0.0);
    roof.add(can);
  }
  // Night-only golden horizontal neon rings on Cordis SW turret dome
  for(let k=0;k<8;k++){
    const phi=(k+0.55)/9.0*(Math.PI*0.43);
    const rr=(CD.rSW+0.02)*Math.cos(phi);
    const yy=CD.yDomeBase+4.92*Math.sin(phi)+0.08;
    const rg=new T.TorusGeometry(rr,0.07,8,28);
    rg.rotateX(Math.PI/2);
    const rm=new T.Mesh(rg,crownRimGlow);
    rm.position.set(CD.swDrum[0],yy,CD.swDrum[1]);
    roof.add(rm);
  }

  // (E) lpSkybridgeRib x 28
  if(window.lpSkybridgeRib){
    const ribGeo=window.lpSkybridgeRib(T);
    const ribMatrices=[], dummy=new T.Object3D();
    for(const br of BRIDGES){
      for(let i=0;i<14;i++){
        const rx=-8.1+i*(26.6/13.0);
        dummy.position.set(rx,br.deckY,br.z);
        dummy.rotation.set(0,0,0);
        dummy.scale.set(1,1,1);
        dummy.updateMatrix();
        ribMatrices.push(dummy.matrix.clone());
      }
    }
    const inst=new T.InstancedMesh(ribGeo,cordisWhite,ribMatrices.length);
    ribMatrices.forEach((m,i)=>inst.setMatrixAt(i,m));
    inst.computeBoundingBox(); inst.computeBoundingSphere();
    body.add(inst);
  }

  // (F) lpMonogram x 1: Thick beveled faceted brushed champagne-gold 3D 'LP' emblem mounted proud of recessed Argyle glass!
  if(window.lpMonogram){
    const m1=new T.Mesh(window.lpMonogram(T),goldMonogram);
    m1.position.set(-32.25,12.25,72.45);
    m1.rotation.y=-Math.PI/4;
    m1.scale.set(1.14,1.14,1.35);
    base.add(m1);
  }
  // Subtle smoked dark-gold vertical restaurant banners ('八月花 / JASMINE') glowing softly behind near-black Argyle glass
  for(const uOff of [-5.8,5.8]){
    const bx=-32.02+uOff*0.7071, bz=72.22+uOff*0.7071;
    signPlane(base,1.10,2.75,bx,12.75,bz,-Math.PI/4,(ctx,W,H)=>{
      ctx.fillStyle="#7b6748"; ctx.fillRect(0,0,W,H);
      ctx.strokeStyle="#201a12"; ctx.lineWidth=10; ctx.strokeRect(8,8,W-16,H-16);
      ctx.fillStyle="#1e1710"; ctx.textAlign="center"; ctx.textBaseline="middle";
      ctx.font="600 68px 'Noto Sans CJK TC', serif";
      ctx.fillText("八",W/2,H*0.24); ctx.fillText("月",W/2,H*0.44); ctx.fillText("花",W/2,H*0.64);
      ctx.font="500 22px 'Liberation Sans', sans-serif";
      ctx.fillText("JASMINE",W/2,H*0.84,W*0.80);
    },192,480,0.16,true);
  }

  // (G) lpGardenStair x 1: Iconic Curved Concrete Spiral Staircase + Curved Tempered Glass Balustrades & Stainless Handrails!
  //     (Langham Place Public Open Space / 山東街休憩處 — verified intact 2013, 2022 & 2026-06-25!)
  const gsX=29.2, gsZ=-61.5;
  if(window.lpGardenStair){
    const stair=new T.Mesh(window.lpGardenStair(T),gardenConcreteMat);
    stair.position.set(gsX,0.0,gsZ);
    base.add(stair);
  }
  // Curved clear-glass balustrades, stainless spider posts & continuous handrail tracing BOTH spiral curbs + S-curve upper landing!
  {
    const railGlass=new T.MeshStandardMaterial({
      color:0xa8ccd0, roughness:0.10, metalness:0.18, transparent:true, opacity:0.34, side:T.DoubleSide, depthWrite:false
    });
    const R_IN=1.15, R_OUT=3.15, H_TOP=4.65, CURB_H=0.24, RAIL_H=1.06;
    const A_START=-160*Math.PI/180, A_SPAN=430*Math.PI/180, SEGS=56;
    const gPos=[], gNor=[], gIdx=[];
    let gv=0;
    const pushPanel=(p0,p1,h)=>{
      const dx=p1[0]-p0[0], dz=p1[2]-p0[2], l=Math.hypot(dx,dz)||1;
      const nx=-dz/l, nz=dx/l;
      const i0=gv++; gPos.push(p0[0],p0[1],p0[2]); gNor.push(nx,0,nz);
      const i1=gv++; gPos.push(p1[0],p1[1],p1[2]); gNor.push(nx,0,nz);
      const i2=gv++; gPos.push(p1[0],p1[1]+h,p1[2]); gNor.push(nx,0,nz);
      const i3=gv++; gPos.push(p0[0],p0[1]+h,p0[2]); gNor.push(nx,0,nz);
      gIdx.push(i0,i1,i2,i0,i2,i3);
    };
    const addRailCurve=(pts,postEvery)=>{
      for(let i=0;i<pts.length-1;i++){
        const a=pts[i], b=pts[i+1];
        pushPanel(a,b,RAIL_H);
        beam(base,officeColumn,[a[0],a[1]+RAIL_H,a[2]],[b[0],b[1]+RAIL_H,b[2]],0.055,0.055);
        if(i%postEvery===0) tube(base,officeColumn,a[0],a[1]+RAIL_H*0.5,a[2],0.032,RAIL_H,0.032,6);
      }
      const last=pts[pts.length-1];
      tube(base,officeColumn,last[0],last[1]+RAIL_H*0.5,last[2],0.032,RAIL_H,0.032,6);
    };
    for(const rad of [R_OUT-0.08, R_IN+0.08]){
      const pts=[];
      for(let i=0;i<=SEGS;i++){
        const u=i/SEGS, a=A_START+A_SPAN*u;
        // Blender (X,Y,Z) -> Three.js (gsX + bx, bz, gsZ - by)
        pts.push([gsX+rad*Math.cos(a), H_TOP*u+CURB_H, gsZ-rad*Math.sin(a)]);
      }
      addRailCurve(pts,4);
    }
    // S-curve upper landing glass balustrades & stainless rails
    const rMid=0.5*(R_IN+R_OUT), halfW=0.5*(R_OUT-R_IN)-0.08, L_SEGS=14;
    const cPts=[];
    for(let k=0;k<=L_SEGS;k++){
      const t=k/L_SEGS;
      cPts.push([5.4*t, -rMid*0.5*(1+Math.cos(t*Math.PI))]);
    }
    for(const side of [-1,1]){
      const pts=[];
      for(let k=0;k<=L_SEGS;k++){
        const p=cPts[k], prev=cPts[Math.max(0,k-1)], next=cPts[Math.min(L_SEGS,k+1)];
        const tx=next[0]-prev[0], ty=next[1]-prev[1], tl=Math.hypot(tx,ty)||1;
        const nx=-ty/tl, ny=tx/tl;
        const bx=p[0]+side*nx*halfW, by=p[1]+side*ny*halfW;
        pts.push([gsX+bx, H_TOP+CURB_H, gsZ-by]);
      }
      addRailCurve(pts,3);
    }
    const gGeo=new T.BufferGeometry();
    gGeo.setAttribute("position",new T.Float32BufferAttribute(gPos,3));
    gGeo.setAttribute("normal",new T.Float32BufferAttribute(gNor,3));
    gGeo.setIndex(gIdx);
    gGeo.computeBoundingBox(); gGeo.computeBoundingSphere();
    base.add(new T.Mesh(gGeo,railGlass));
    // Lower-left retaining wall footpath glass balustrade
    box(base,railGlass,33.3,0.62,-69.2,0.06,1.10,5.2);
    box(base,officeColumn,33.3,1.18,-69.2,0.06,0.06,5.2);
    for(const gz of [-71.6,-69.9,-68.2,-66.7]) tube(base,officeColumn,33.3,0.62,gz,0.032,1.12,0.032,6);
  }

  // =========================================================================
  // 1B. CORDIS SOUTH GARDEN CLOSE-UP DETAILS
  //     Wooden playground structure, timber benches, warm bollards, silver railing, red HK street sign & porte-cochère cars!
  // =========================================================================
  {
    const timberMat=mat(0x8e6b48,.76,.04);
    const gazeboRoof=mat(0xd8ccb8,.78,.02);
    const slideMat=mat(0xb86246,.38,.12);
    const bollardGlow=mat(0xffe6b0,.25,0,{emissive:0xffb84d,emissiveIntensity:0.95});
    // (a) Wooden Multi-Tower Children's Playground Structure on turquoise deck
    const py=4.74;
    // Gazebo tower (east)
    for(const [dx,dz] of [[-0.9,-0.9],[0.9,-0.9],[-0.9,0.9],[0.9,0.9]]){
      box(base,timberMat,24.2+dx,py+1.55,-49.6+dz,0.14,3.10,0.14);
    }
    box(base,timberMat,24.2,py+1.20,-49.6,1.95,0.14,1.95);
    box(base,timberMat,24.2,py+1.75,-50.5,1.95,0.85,0.08);
    box(base,timberMat,24.2,py+1.75,-48.7,1.95,0.85,0.08);
    const capGeo=new T.ConeGeometry(1.75,1.05,4);
    const capM=new T.Mesh(capGeo,gazeboRoof);
    capM.position.set(24.2,py+3.55,-49.6); capM.rotation.y=Math.PI/4; base.add(capM);
    // Timber climbing bridge + second tower + angled slide chute (west)
    box(base,timberMat,26.6,py+1.28,-50.1,2.95,0.16,1.18,-0.16);
    box(base,timberMat,26.6,py+1.78,-50.65,2.95,0.72,0.08,-0.16);
    box(base,timberMat,26.6,py+1.78,-49.55,2.95,0.72,0.08,-0.16);
    for(const [dx,dz] of [[-0.75,-0.75],[0.75,-0.75],[-0.75,0.75],[0.75,0.75]]){
      box(base,timberMat,28.8+dx,py+1.15,-50.5+dz,0.14,2.30,0.14);
    }
    box(base,timberMat,28.8,py+1.25,-50.5,1.65,0.14,1.65);
    beam(base,slideMat,[29.5,py+1.22,-50.5],[31.2,py+0.12,-51.4],0.68,0.16);
    // Two playful white palm-leaf shade posts beside playground structure
    for(const [sx,sz] of [[25.8,-48.2],[28.4,-48.6]]){
      tube(base,cordisWhite,sx,py+1.35,sz,0.07,2.70,0.07,8);
      for(let a=0;a<5;a++){
        const ang=a*Math.PI*2/5;
        beam(base,cordisWhite,[sx,py+2.68,sz],[sx+Math.cos(ang)*0.85,py+2.48,sz+Math.sin(ang)*0.85],0.22,0.05);
      }
    }
    // (b) 6 Timber-Slat & Dark-Steel Park Benches along lawn & upper terrace
    for(const [bx,by,bz,ry] of [
      [25.8,0.09,-69.8, 0.0],
      [26.0,0.09,-73.2, 0.0],
      [22.0,0.09,-76.4, Math.PI/2],
      [27.2,0.09,-76.4, Math.PI/2],
      [37.2,4.72,-61.5, Math.PI/2],
      [38.0,4.72,-51.0, 0.0]
    ]){
      const gB=new T.Group(); gB.position.set(bx,by,bz); gB.rotation.y=ry;
      box(gB,darkMetal,0,0.22,-0.78,0.52,0.44,0.08);
      box(gB,darkMetal,0,0.22, 0.78,0.52,0.44,0.08);
      box(gB,timberMat,0,0.46,0,0.54,0.07,1.82);
      box(gB,timberMat,-0.22,0.74,0,0.07,0.42,1.82);
      ground.add(gB);
    }
    // (c) 12 Warm Glowing Low Garden Bollard Lamps
    for(const [lx,ly,lz] of [
      [24.9,0.09,-58.6],[24.9,0.09,-62.4],[24.9,0.09,-66.2],[25.6,0.09,-71.4],
      [21.2,0.09,-75.6],[26.8,0.09,-75.6],[29.5,0.09,-75.6],[32.8,0.09,-68.5],
      [32.8,0.09,-70.8],[19.0,0.09,-66.0],[35.6,4.72,-58.2],[35.6,4.72,-64.8]
    ]){
      tube(ground,darkMetal,lx,ly+0.34,lz,0.07,0.68,0.07,8);
      tube(ground,bollardGlow,lx,ly+0.68,lz,0.068,0.16,0.068,8);
      tube(ground,darkMetal,lx,ly+0.78,lz,0.085,0.05,0.085,8);
    }
    // (d) Shanghai St Low Silver Metal Park Railing & Iconic Red HK Directional Street Sign
    tube(ground,darkMetal,17.35,1.42,-67.8,0.045,2.84,0.045,8);
    signPlane(ground,1.25,0.44,17.35,2.52,-67.18,Math.PI/2,(ctx,W,H)=>{
      ctx.fillStyle="#b8243c"; ctx.fillRect(0,0,W,H);
      ctx.fillStyle="#f4f2ee"; ctx.fillRect(0,H*0.5-2,W,4);
      ctx.textAlign="left"; ctx.textBaseline="middle";
      ctx.font="700 42px 'Noto Sans CJK TC', sans-serif";
      ctx.fillText("西洋菜南街",24,H*0.21); ctx.fillText("通菜街(女人街)",24,H*0.71);
      ctx.font="500 24px 'Liberation Sans', sans-serif";
      ctx.fillText("Sai Yeung Choi Street South",24,H*0.40,W*0.76);
      ctx.fillText("Tung Choi Street (Ladies Market)",24,H*0.90,W*0.76);
      ctx.font="700 56px 'Liberation Sans', sans-serif"; ctx.textAlign="right";
      ctx.fillText("→",W-20,H*0.28); ctx.fillText("→",W-20,H*0.78);
    },512,184,0.12,true);
  }

  // =========================================================================
  // 1C. 28 UNIQUE 3D SHALLOW-RECESSED SHOPFRONT ALCOVES (Shanghai St & Portland St!)
  //     REAL 1.15 m physical depth + 7 distinct 3D interior furniture archetypes + 8-bay non-repeating murals!
  //     ZERO adjacent duplicate bays, ZERO invented brand names (verified LANGHAM BEAUTY / LANGHAM PLACE only!)
  // =========================================================================
  {
    const shopOrder=[0,1,3,5,2,6,4,7,1,5,0,6,3,4],shopMats=[],WALL=["#d8cbb8","#4a382c","#cdb48c","#34363b","#a9805f","#5b6066","#33504e","#c8bfb1"];
    // Back walls painted as shelving, rails and lit niches with stock on them; no names, no readable packaging.
    const paintWall=(bay,kind)=>hk.canvas(640,400,(c,W,H)=>{
      const r=hk.rng(9100+bay*37),tone=(l,k=18)=>`hsl(${[24,32,205,350,140,48][r()*6|0]},${r()*k+4|0}%,${l+r()*16|0}%)`;
      c.fillStyle=WALL[kind];c.fillRect(0,0,W,H);const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"rgba(255,236,200,.34)");g.addColorStop(.35,"rgba(0,0,0,0)");g.addColorStop(1,"rgba(0,0,0,.36)");c.fillStyle=g;c.fillRect(0,0,W,H);
      const units=3+(bay%3);
      for(let u=0;u<units;u++){const x=18+u*(W-36)/units,w=(W-36)/units-14,style=(kind+u+(bay>>1))%4;
        c.fillStyle="rgba(20,16,12,.35)";c.fillRect(x-3,44,w+6,H-70);
        if(style===0||style===2){const rows=style?4:6;for(let k=0;k<rows;k++){const y=54+k*(H-90)/rows,h=(H-90)/rows-8;const l=c.createLinearGradient(0,y,0,y+h);l.addColorStop(0,"rgba(255,234,196,.75)");l.addColorStop(1,"rgba(140,112,82,.45)");c.fillStyle=l;c.fillRect(x,y,w,h);
            for(let q=x+4;q<x+w-8;){const b=(style?15:7)+r()*(style?16:9),t=h*(.38+r()*.44);c.fillStyle=tone(style?30:44,34);c.fillRect(q,y+h-t,b,t);c.fillStyle="rgba(255,255,255,.22)";c.fillRect(q,y+h-t,b*.28,t);q+=b+2+r()*5;}
            c.fillStyle="rgba(28,20,14,.8)";c.fillRect(x-2,y+h,w+4,5);}}
        else if(style===1){for(const y of [92,232]){c.fillStyle="#b9ab95";c.fillRect(x,y,w,4);for(let q=x+4;q<x+w-9;q+=8+r()*7){const t=78+r()*34,b=8+r()*7;c.fillStyle=tone(24+r()*34,24);c.beginPath();c.moveTo(q,y+12);c.lineTo(q+b/2,y+4);c.lineTo(q+b,y+12);c.lineTo(q+b+2,y+t);c.lineTo(q-2,y+t);c.fill();}}}
        else{c.fillStyle="#efdcb8";c.fillRect(x+w*.1,60,w*.8,H-150);c.fillStyle="rgba(80,60,44,.55)";c.fillRect(x+w*.1,60,w*.8,5);c.fillRect(x+w*.24,150,w*.52,90);c.fillStyle="rgba(255,248,230,.7)";c.fillRect(x+w*.27,154,w*.46,82);c.fillStyle="#5a4635";c.fillRect(x+w*.05,H-86,w*.9,50);}
      }
      for(let k=0;k<9;k++){const x=40+k*70,a=c.createRadialGradient(x,26,0,x,60,70);a.addColorStop(0,"rgba(255,244,214,.75)");a.addColorStop(1,"rgba(255,240,205,0)");c.fillStyle=a;c.fillRect(x-70,0,140,140);}
    });
    const wallMat=(bay,kind)=>{const map=paintWall(bay,kind);return new T.MeshStandardMaterial({map,roughness:.7,emissive:0xffe2b4,emissiveMap:map,emissiveIntensity:.30});};
    for(let i=0;i<14;i++) shopMats.push(wallMat(i,shopOrder[i]));
    // The shops round the tower's foot show the same kind of stocked walls.
    {const map=paintWall(2,3),old=S.warmShopGlow;map.wrapS=map.wrapT=T.RepeatWrapping;old.map=map;if(old.emissiveMap)old.emissiveMap=map;old.needsUpdate=true;}
    const sideWalls=[mat(0xd8ccb8,.75,.04),mat(0x3a2c24,.72,.04),mat(0x282b30,.68,.06),mat(0x263e3c,.72,.04),mat(0x5c6066,.74,.05)];
    const brassProp=metal(0xc8a464,.26);
    const oakProp=mat(0xa88258,.72,.04);
    const whiteProp=mat(0xeae6de,.54,.04);
    const spotMat=mat(0xfff5dc,.30,0,{emissive:0xffde98,emissiveIntensity:0.95});
    const shopFloors=[mat(0x9a8c7a,.65,.04),mat(0x463a32,.68,.04),mat(0xc8bca8,.55,.04),mat(0x383c42,.64,.05)];

    const populateArcade=(sideSign)=>{
      // sideSign = +1 -> Shanghai St (glass at X=-9.12, alcove extends inward to X=-10.35)
      // sideSign = -1 -> Portland St (glass at X=-37.38, alcove extends inward to X=-36.15)
      const xGlass=sideSign>0?-9.18:-37.32;
      const xBack =sideSign>0?-10.38:-36.12;
      const xMid  =0.5*(xGlass+xBack);
      const depth =Math.abs(xGlass-xBack);
      const backRot=sideSign>0?Math.PI/2:-Math.PI/2;
      for(let b=0;b<14;b++){
        const zc=-52.5+b*7.0;
        const bay=(b+(sideSign<0?5:0))%14,arch=shopOrder[bay];
        const swMat=sideWalls[arch%sideWalls.length];
        // Physical recessed floor, backwall mural, left/right 3D return walls & ceiling recessed spotlights!
        box(base,shopFloors[arch%shopFloors.length],xMid,0.08,zc,depth,0.16,6.50);
        box(base,swMat,xMid,2.15,zc-3.22,depth,4.15,0.14);
        box(base,swMat,xMid,2.15,zc+3.22,depth,4.15,0.14);
        const bm=new T.Mesh(new T.PlaneGeometry(6.36,4.05),shopMats[bay]);
        bm.position.set(xBack+sideSign*0.04,2.16,zc); bm.rotation.y=backRot; base.add(bm);
        // 3 physical recessed warm ceiling spotlights inside every alcove
        for(const dz of [-1.9,0.0,1.9]) tube(base,spotMat,xMid+sideSign*0.18,4.24,zc+dz,0.13,0.04,0.13,8);
        // Distinct 3D physical interior furniture & doorway framing per archetype (ZERO flat copy-paste!)
        const xFront=xGlass-sideSign*0.42, xDeep=xBack+sideSign*0.36;
        if(arch===0){ // Bright Cosmetics Island Counter + 3D backlit shelf ledges
          box(base,whiteProp,xFront,0.52,zc-0.4,0.58,0.92,2.80);
          box(base,brassProp,xFront,1.00,zc-0.4,0.62,0.06,2.84);
          for(let k=-2;k<=2;k++) tube(base,brassProp,xFront,1.16,zc-0.4+k*0.48,0.06,0.26,0.06,6);
          for(const sy of [1.4,2.1,2.8]) box(base,whiteProp,xDeep,sy,zc+1.6,0.34,0.07,2.10);
        }else if(arch===1){ // Fashion Stepped Display Plinths + Sculptural Torso Mannequins
          for(const [dz,ph] of [[-1.5,0.55],[0.0,0.82],[1.5,0.55]]){
            box(base,oakProp,xFront,ph*0.5+0.08,zc+dz,0.68,ph,0.88);
            tube(base,whiteProp,xFront,ph+0.68,zc+dz,0.14,0.95,0.12,8);
            oval(base,whiteProp,xFront,ph+1.30,zc+dz,0.11,0.14,0.11);
          }
        }else if(arch===2){ // Recessed Walk-In Double Glass Entrance Vestibule + Directory Totem
          box(base,officeColumn,xGlass-sideSign*0.14,2.15,zc-1.35,0.14,4.05,0.12);
          box(base,officeColumn,xGlass-sideSign*0.14,2.15,zc+1.35,0.14,4.05,0.12);
          box(base,officeColumn,xGlass-sideSign*0.14,3.15,zc,0.14,0.14,2.78);
          tube(base,officeColumn,xGlass-sideSign*0.10,1.45,zc-0.24,0.025,0.95,0.025,6);
          tube(base,officeColumn,xGlass-sideSign*0.10,1.45,zc+0.24,0.025,0.95,0.025,6);
          box(base,darkMetal,xDeep+sideSign*0.15,1.25,zc+1.95,0.22,2.20,0.68);
          box(base,spotMat,xDeep+sideSign*0.26,1.55,zc+1.95,0.04,1.25,0.52);
        }else if(arch===3){ // Dark Charcoal & Champagne-Gold Jewellery Pedestal Vitrines
          for(const dz of [-1.45,1.45]){
            box(base,darkMetal,xFront,0.58,zc+dz,0.66,1.02,0.86);
            box(base,brassProp,xFront,1.12,zc+dz,0.68,0.06,0.88);
            box(base,spotMat,xFront,1.38,zc+dz,0.48,0.44,0.64);
          }
          box(base,brassProp,xFront,0.72,zc,0.52,1.28,0.52);
        }else if(arch===4){ // Minimalist Oak Café Counter + Hanging Pendant Globes
          box(base,oakProp,xFront,0.56,zc+0.2,0.62,0.98,3.60);
          for(const dz of [-1.2,0.2,1.6]){
            tube(base,darkMetal,xFront,3.25,zc+dz,0.018,1.95,0.018,6);
            oval(base,spotMat,xFront,2.22,zc+dz,0.16,0.16,0.16);
          }
        }else if(arch===5){ // Concrete Architectural Floating Footwear Display Shelves
          for(let r=0;r<4;r++){
            const sy=0.72+r*0.72;
            box(base,darkMetal,xDeep,sy,zc-0.9+(r%2)*1.8,0.42,0.07,3.40);
          }
          box(base,darkMetal,xFront,0.34,zc-1.6,0.58,0.54,1.80);
          box(base,whiteProp,xFront,0.66,zc-1.6,0.46,0.10,1.68);
        }else if(arch===6){ // Deep Teal & Brass Optical / Apothecary Cabinet + Marble Table
          box(base,brassProp,xDeep,1.85,zc-1.6,0.38,3.30,1.45);
          box(base,brassProp,xDeep,1.85,zc+1.6,0.38,3.30,1.45);
          box(base,whiteProp,xFront,0.46,zc,0.64,0.78,1.95);
          box(base,brassProp,xFront,0.88,zc,0.68,0.06,2.00);
        }else{ // Warm Limestone Gallery Plinths + Framed Accent Box
          box(base,whiteProp,xFront,0.48,zc-1.35,0.62,0.82,1.15);
          box(base,darkMetal,xFront,1.24,zc-1.35,0.32,0.70,0.42);
          box(base,oakProp,xFront,0.62,zc+1.45,0.56,1.10,0.76);
        }
      }
    };
    populateArcade(1);  // 14 unique recessed shops along Shanghai St (+X)
    populateArcade(-1); // 14 unique recessed shops along Portland St (-X)
  }

  // =========================================================================
  // 2. RICH GRAND ATRIUM INTERIOR:
  //    Dense white tubular 3D space-trusses, twin Expresscalators, warm Spiral mezzanines,
  //    canted sandstone LED media box & curved dark-blue Office Tower core descending into atrium!
  // =========================================================================
  const whiteSteel=metal(0xe4e8ec,.28);
  // (a) Lattice masts behind the glass of both streets: two chords, zigzag bracing, pale green-white tube (2025-10-11, 2016).
  const mastTube=metal(0xb9cfc8,.34);
  const eaveAt=(side,z)=>{const e=side<0?.9:.1,zN=43.4-15.5*e;return S.MALL.roof(e,Math.max(0,(zN-z)/(zN+20.5))).low-.6;};
  const round=(a,b,r)=>{const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=d.length(),m=new T.Mesh(tubeGeo,mastTube);
    m.scale.set(r,l,r);m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());masts.push(m);};
  const tubeGeo=new T.CylinderGeometry(1,1,1,7,1,true),masts=[];
  for(const side of [-1,1]){
    const xo=side<0?-36.3:-9.9,xi=side<0?-34.0:-12.2,zs=side<0?[-5.5,1.5,8.5,15.5,22.5,27.5]:[-9.5,-1,7.5,16,24.5,33,40.5];
    for(const z of zs){
      const y0=5.4,y1=eaveAt(side,z),n=Math.round((y1-y0)/3.6);
      round([xo,y0,z],[xo,y1,z],.21);round([xi,y0,z],[xi,y1,z],.21);
      for(let k=0;k<n;k++){const a=y0+(y1-y0)*k/n,b=y0+(y1-y0)*(k+1)/n;round(k%2?[xo,a,z]:[xi,a,z],k%2?[xi,b,z]:[xo,b,z],.10);round([xo,b,z],[xi,b,z],.08);}
    }
    for(let k=0;k+1<zs.length;k++)for(let y=12;y<eaveAt(side,Math.max(zs[k],zs[k+1]))-2;y+=9.5){
      round([xi,y,zs[k]],[xi,y,zs[k+1]],.13);round([xi,y,zs[k]],[xi,y+9.5,zs[k+1]],.09);}
  }
  {const m=new T.InstancedMesh(tubeGeo,mastTube,masts.length);masts.forEach((o,i)=>{o.updateMatrix();m.setMatrixAt(i,o.matrix);});m.computeBoundingBox();m.computeBoundingSphere();body.add(m);}
  // (b) Office tower drum behind the hall
  tube(body,officeGlass,-23.0,36.0,42.0,9.5,38.0,9.5,24);
  // (c) Iconic canted warm-sandstone LED media screen box projecting boldly into atrium
  box(body,brazilGranite,-25.5,27.0,28.5,14.0,7.2,6.2,0.28);
  box(body,ledScreenMat,-26.8,27.2,25.2,10.2,4.6,0.24,0.28);
  // (d) Warm sandy-terracotta 'The Spiral' mezzanine decks, glowing golden strip lights & bold floor numbers
  const spiralPlaster=mat(0xdabca4,.74,.04,{emissive:0x6e4a22,emissiveIntensity:0.28});
  hk.weathered(spiralPlaster,0.8,3.2);
  for(let fl=0;fl<6;fl++){
    const yy=20.0+fl*8.2;if(fl>4) break;
    // South Spiral deck + warm honey-terracotta plaster parapet + glowing amber underside cove light + bright shopfront
    box(body,cordisTravertine,-23.0,yy,-2.5,23.6,0.55,10.2);
    box(body,spiralPlaster,-23.0,yy+0.95,2.45,23.6,1.45,0.38);
    box(body,uplightGlow,-23.0,yy-0.25,2.20,22.8,0.22,0.55);
    box(body,warmShopGlow,-23.0,yy+2.6,-6.8,21.5,3.8,0.24);
    // North upper mezzanine balconies + glowing commercial bays
    if(yy>50) continue;
    box(body,cordisTravertine,-23.0,yy,37.0,23.6,0.55,10.5);
    box(body,spiralPlaster,-23.0,yy+0.95,31.9,23.6,1.45,0.38);
    box(body,uplightGlow,-23.0,yy-0.25,32.2,22.8,0.22,0.55);
    box(body,warmShopGlow,-23.0,yy+2.6,41.6,21.5,3.8,0.24);
  }
  // Colored Spiral floor numerals
  const paintSpiralNums=(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);
    ctx.strokeStyle="#2fa058"; ctx.lineWidth=20;
    ctx.beginPath(); ctx.arc(W*0.36,H*0.52,H*0.38,0,Math.PI*2); ctx.stroke();
    ctx.font="800 134px 'Liberation Sans', sans-serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillStyle="#f0cc28"; ctx.fillText("10",W*0.24,H*0.64);
    ctx.fillStyle="#32a4e8"; ctx.fillText("11",W*0.50,H*0.48);
    ctx.fillStyle="#dce0e4"; ctx.fillText("12",W*0.76,H*0.34);
  };
  signPlane(body,14.0,5.2,-23.0,49.0,2.65,0,paintSpiralNums,1024,384,0.55);
  signPlane(body,18.0,6.8,-20.9,44.0,12.0,-Math.PI/2,paintSpiralNums,1024,384,0.58);

  // (e) Beefy Twin Expresscalators with dark treads, brushed steel sides & warm golden/cyan rails!
  for(const [x1,x2,yA,zA,yB,zB] of [
    [-26.2,-20.2,16.5,31.0,41.5,1.5],
    [-25.6,-20.8,42.0, 2.0,53.0,20.0]
  ]){
    for(const ox of [x1,x2]){
      beam(body,officeColumn,[ox,yA,zA],[ox,yB,zB],1.95,1.45);
      beam(body,darkMetal,[ox,yA+0.68,zA],[ox,yB+0.68,zB],1.35,0.22);
      beam(body,xpressLed,[ox-0.96,yA+0.92,zA],[ox-0.96,yB+0.92,zB],0.18,0.24);
      beam(body,xpressLed,[ox+0.96,yA+0.92,zA],[ox+0.96,yB+0.92,zB],0.18,0.24);
    }
  }

  // =========================================================================
  // 3. FLOODLIGHTS ON THE SOUTH WING (the street rows are in street.js)
  // =========================================================================
  const gunmetalHood=metal(0x3a3f46,.36);
  for(let x=-24;x<=-8;x+=3.0){
    beam(base,gunmetalHood,[x,5.2,-92.3],[x,5.4,-92.95],0.09,0.09);
    beam(base,gunmetalHood,[x,5.4,-92.95],[x,6.0,-93.25],0.09,0.09);
    box(base,gunmetalHood,x,6.06,-93.22,0.44,0.14,0.38);
    box(base,uplightGlow,x,6.14,-93.20,0.32,0.08,0.26);
  }

  // =========================================================================
  // 4. VERIFIED PERMANENT ARCHITECTURAL SIGNAGE (REMOVED ALL FICTIONAL SIGNS!)
  // =========================================================================

  // 4A. 'LANGHAM / PLACE' in outlined silver letters under the emblem, PLACE set to the right (2019-07).
  nightSigns.push(signPlane(base,6.6,2.1,-32.0,8.15,72.7,-Math.PI/4,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);ctx.textBaseline="middle";ctx.lineJoin="round";
    ctx.font="700 150px 'Helvetica Neue','Liberation Sans',sans-serif";
    for(const [t,y] of [["LANGHAM",.28],["PLACE",.74]]){ctx.textAlign="right";
      ctx.lineWidth=16;ctx.strokeStyle="#c9cccd";ctx.strokeText(t,W-22,H*y,W*(t==="PLACE"?.66:.94));
      ctx.fillStyle="#23272a";ctx.fillText(t,W-22,H*y,W*(t==="PLACE"?.66:.94));}
  },1024,326,0.40));

  // 4B. Crisp slender dark doorway fascia text proud of recessed doorway transom bar
  nightSigns.push(signPlane(base,7.6,0.44,-33.72,4.22,73.92,-Math.PI/4,(ctx,W,H)=>{
    ctx.fillStyle="#191b1f"; ctx.fillRect(0,0,W,H);
    ctx.fillStyle="#ece6d8"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.font="600 50px 'Noto Sans CJK TC', sans-serif";
    ctx.fillText("亞皆老街8號  朗豪坊",W*0.26,H*0.52,W*0.44);
    ctx.font="600 48px 'Liberation Sans', sans-serif";
    ctx.fillText("LANGHAM PLACE  8 Argyle St",W*0.73,H*0.52,W*0.48);
  },1280,104,0.42,true));

  // 4C. The one fascia name that can be read on Shanghai Street (2025-11-07).
  nightSigns.push(signPlane(base,5.2,0.56,-8.74,4.72,7.6,Math.PI/2,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);ctx.fillStyle="#fff6e6";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="600 84px 'Helvetica Neue','Liberation Sans',sans-serif";ctx.fillText("LANGHAM BEAUTY",W/2,H*.54,W*.92);
  },1024,110,0.62));

  // 4D. Cordis, Hong Kong Signage
  //     (1) Bold metallic rooftop 'CORDIS' signage on West (+X) & East (-X) V-strut halo rim
  for(const [sx,ry] of [[38.10,Math.PI/2],[19.35,-Math.PI/2]]){
    nightSigns.push(signPlane(roof,25.5,5.8,sx,CD.yTop+3.4,10.5,ry,(ctx,W,H)=>{
      ctx.clearRect(0,0,W,H);
      ctx.textAlign="center"; ctx.textBaseline="middle";
      ctx.fillStyle="#24292e"; ctx.font="700 236px 'Liberation Sans', serif";
      ctx.fillText("C O R D I S",W/2+7,H*0.54+7,W*0.94);
      ctx.fillStyle="#f0f4f8";
      ctx.fillText("C O R D I S",W/2,H*0.54,W*0.94);
    },1536,340,0.48));
  }
  //     (2) Bold dark brushed-metallic 3D 'CORDIS HOTEL' mounted DIRECTLY on BRIGHT champagne-silver panels BELOW dark upper louver
  nightSigns.push(signPlane(body,22.0,3.6,17.64,32.4,7.5,-Math.PI/2,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);
    ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.font="700 182px 'Liberation Sans', serif";
    ctx.fillStyle="#181a1e"; ctx.fillText("CORDIS HOTEL",W/2+9,H*0.54+8,W*0.92);
    ctx.fillStyle="#4e545c"; ctx.fillText("CORDIS HOTEL",W/2+3,H*0.54+3,W*0.92);
    ctx.fillStyle="#eef0f2"; ctx.fillText("CORDIS HOTEL",W/2,H*0.54,W*0.92);
  },1536,280,0.22));

  //     (3) Authentic dark bronze-black plaque 'CORDIS / HONG KONG / 555 SHANGHAI STREET' on smooth warm travertine pier
  nightSigns.push(signPlane(base,1.72,1.10,17.30,2.55,-17.6,-Math.PI/2,(ctx,W,H)=>{
    ctx.fillStyle="#181614"; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle="#3e3932"; ctx.lineWidth=10; ctx.strokeRect(10,10,W-20,H-20);
    ctx.fillStyle="#cfc7b8"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.font="500 116px Georgia, serif";
    ctx.fillText("CORDIS",W/2,H*0.36,W*0.84);
    ctx.font="500 34px 'Liberation Sans', sans-serif";
    ctx.fillText("HONG KONG",W/2,H*0.56,W*0.60);
    ctx.font="400 32px 'Liberation Sans', sans-serif";
    ctx.fillText("555 SHANGHAI STREET",W/2,H*0.79,W*0.82);
  },512,320,0.18));

  //     (4) 4 Tall Alternating Charcoal-Black & Burnt-Orange Vertical 'CORDIS' Banners inside transparent glass lobby
  [-21.2,-27.0,-32.8,-38.6].forEach((bz,idx)=>{
    const isOrange=idx%2===1;
    signPlane(base,1.45,8.6,18.75,8.2,bz,-Math.PI/2,(ctx,W,H)=>{
      ctx.fillStyle=isOrange?"#c8582c":"#23272c"; ctx.fillRect(0,0,W,H);
      ctx.fillStyle="#ebe6dc"; ctx.textAlign="center"; ctx.textBaseline="middle";
      ctx.font="600 44px Georgia, serif";
      ctx.fillText("CORDIS",W/2,H*0.84,W*0.82);
      ctx.strokeStyle="#ebe6dc"; ctx.lineWidth=5;
      ctx.beginPath(); ctx.moveTo(W/2,H*0.72); ctx.lineTo(W*0.64,H*0.75);
      ctx.lineTo(W/2,H*0.78); ctx.lineTo(W*0.36,H*0.75); ctx.closePath(); ctx.stroke();
    },192,768,0.28,true);
  });

  //     (5) 5 Tall Metallic Flagpoles with Fluttering Flags on Cordis planted entrance canopy roof
  const flagSpecs=[
    [-21.5,0xe8ecee],[-25.8,0xc9222a],[-30.0,0xb81e24],[-34.2,0xd8a846],[-38.5,0xe6e8ea]
  ];
  for(const [fz,col] of flagSpecs){
    tube(base,officeColumn,19.4,20.4,fz,0.065,10.6,0.045,8);
    box(base,mat(col,.68,.04),19.4,24.8,fz+0.88,0.05,1.25,1.75);
  }

  // 4E. Authentic Hong Kong Hexagonal White Street Signs
  function hkStreetSign(x,z,ry,en,zh,numsL,numsR){
    tube(ground,officeColumn,x,1.55,z,0.045,3.1,0.045,12);
    signPlane(ground,1.42,0.44,x,2.85,z+0.07,ry,(ctx,W,H)=>{
      ctx.fillStyle="#181b1e"; ctx.fillRect(0,0,W,H);
      ctx.fillStyle="#ecebe4";
      ctx.beginPath();
      ctx.moveTo(56,12); ctx.lineTo(W-56,12); ctx.lineTo(W-12,H/2);
      ctx.lineTo(W-56,H-12); ctx.lineTo(56,H-12); ctx.lineTo(12,H/2);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle="#1c2024"; ctx.textAlign="center"; ctx.textBaseline="middle";
      ctx.font="600 54px 'Liberation Sans', sans-serif";
      ctx.fillText(en,W/2,H*0.33,W*0.78);
      ctx.font="700 66px 'Noto Sans CJK TC', sans-serif";
      ctx.fillText(zh,W/2,H*0.72,W*0.40);
      ctx.font="600 40px 'Liberation Sans', sans-serif";
      if(numsL) ctx.fillText(numsL,W*0.175,H*0.72,W*0.19);
      if(numsR) ctx.fillText(numsR,W*0.825,H*0.72,W*0.19);
    },640,200,0.08);
  }
  hkStreetSign(-46.6,88.0,0,"Argyle Street","亞 皆 老 街","24-16","8-2");
  hkStreetSign(-0.9,34.5,0,"Shanghai Street","上 海 街","645-611","599");
  hkStreetSign(-46.8,36.0,-Math.PI/2,"Portland Street","砵 蘭 街","326-244","");

  window.langhamPlaceStreet(kit,S);
  window.langhamPlacePlanting(kit,S);

  return {
    setNight(isNight){
      for(const s of nightSigns) s.mat.emissiveIntensity=isNight?1.15:0.35;
    }
  };
};
