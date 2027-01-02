// Lai Tak Tsuen (勵德邨), close-tier lived-in residential facade detailing & iconic circular atrium interiors.
// Adds authentic unit-by-unit domestic life verified in 2021–2026 photographs (01/02/03/04/10/11/19/23.jpg):
//   - Recessed dark rectangular AC opening slots & irregular window/split AC units on all 17 wide blush-pink cylinder piers
//   - Projecting stainless/bamboo laundry poles & draped clothing in varied Hong Kong domestic colors
//   - Scattered blue/green balcony sunshade canopies
//   - 4-floor × 10-unit non-repeating circular interior atrium corridor walls with deeper recessed doorways,
//     metallic folding scissor gates, overhead transoms, bicycles, weathered concrete grime, radial fluorescent
//     batten tubes, 12-o'clock red fire riser clamped flush against every floor's protruding square concrete block,
//     corridor door mats, and terracotta geometric lobby floor.
window.laiTakTsuenFacades=(kit,ctx)=>{
  const {T,hk,pi,mat,tube,body,roof}=kit;
  const {Y,CYLINDERS,TW_WINGS,N_SEC,R_IN,R_CORR,R_WIN,m}=ctx;

  const rng=hk.rng(20261224);
  const dummy=new T.Object3D();
  const unitBox=new T.BoxGeometry(1,1,1);
  const unitQuad=new T.PlaneGeometry(1,1);
  const unitTop=new T.PlaneGeometry(1,1);unitTop.rotateX(-pi/2);
  const tint=new T.Color();

  const acList=[],slotList=[],hoodList=[],poleList=[],clothList=[],awnList=[];

  const acPalette=[0xe9e6dc,0xdedbd2,0xd4d2c9,0xc9c6bc,0xf0ede4,0xccc9bf];
  const clothPalette=[
    0xf2f0ea,0xe6e2d8,0xaec4d8,0x7e9bb8,0x3c4f66,0xd8a8a8,
    0xc47b78,0x484d52,0x8ea48c,0xdcc898,0x64786a,0xb8b2a8,
    0x323842,0xe8d4c0,0x6d8aa6,0xa85858
  ];
  const awnPalette=[0x2c6e8c,0x2f7058,0x3c6278,0x4c7862,0x66747e,0x2a5872];

  function pushInst(arr,x,y,z,sx,sy,sz,ry,rx,colHex){
    dummy.position.set(x,y,z);
    dummy.rotation.set(rx,ry,0,"YXZ");
    dummy.scale.set(sx,sy,sz);
    dummy.updateMatrix();
    arr.push({mat:dummy.matrix.clone(),col:colHex});
  }

  function flushInst(grp,material,arr,name,geo=unitBox){
    if(!arr.length)return;
    const im=new T.InstancedMesh(geo,material,arr.length);
    im.name=name;
    arr.forEach((it,i)=>{
      im.setMatrixAt(i,it.mat);
      if(it.col!==null){tint.setHex(it.col);im.setColorAt(i,tint);}
    });
    im.computeBoundingBox();im.computeBoundingSphere();
    im.castShadow=false;im.receiveShadow=true;
    grp.add(im);
  }

  // =========================================================================
  // 1. TWIN CYLINDRICAL TOWERS (17-SECTOR PIERS WITH RECESSED AC SLOTS & DOMESTIC LIFE!)
  // =========================================================================
  for(const cyl of CYLINDERS){
    const {cx,cz,bridgeAng}=cyl;
    for(let f=0;f<Y.nCylVis;f++){
      const fy=Y.cylPodTop+f*Y.flCyl;
      for(let s=1;s<N_SEC;s++){
        const secAng=bridgeAng+s*(2*pi/N_SEC);
        const pierAng=bridgeAng+(s+0.5)*(2*pi/N_SEC);

        // (a) Iconic rectangular AC opening slot on EVERY wide blush-pink radial concrete pier (04.jpg!)
        const slotY=fy+1.52;
        const sx=cx+13.84*Math.sin(pierAng),sz=cz+13.84*Math.cos(pierAng);
        pushInst(slotList,sx,slotY,sz,0.68,0.44,1,pierAng,0,null);

        // Window AC unit protruding directly out of the blush-pink pier AC slot (~50% occupied, varied depth/tone!)
        if(rng()<0.50){
          const acW=0.56+rng()*0.12,acH=0.36+rng()*0.06,acD=0.36+rng()*0.12;
          const rAc=13.78;
          const ax=cx+rAc*Math.sin(pierAng),az=cz+rAc*Math.cos(pierAng);
          pushInst(acList,ax,slotY,az,acW,acH,acD,pierAng,0,acPalette[Math.floor(rng()*acPalette.length)]);
          pushInst(hoodList,ax+0.04*Math.sin(pierAng),slotY+acH*0.56,az+0.04*Math.cos(pierAng),
                   acW+0.06,1,acD+0.08,pierAng,0.16,null);
        }

        // (b) Occasional irregular balcony-bay AC unit
        if(rng()<0.14){
          const ba=secAng+(rng()<0.5?-1:1)*(2.6+rng()*1.6)*pi/180;
          const acW=0.48+rng()*0.12,acH=0.34+rng()*0.05,acD=0.34+rng()*0.08;
          const acY=fy+1.90+(rng()-0.5)*0.24;
          const ax=cx+13.38*Math.sin(ba),az=cz+13.38*Math.cos(ba);
          pushInst(acList,ax,acY,az,acW,acH,acD,ba,0,acPalette[Math.floor(rng()*acPalette.length)]);
        }

        // (c) Projecting bamboo/metal laundry poles & draped clothing inside the narrow curved bays (04.jpg, 19.jpg!)
        if(rng()<0.32){
          const la=secAng+(rng()-0.5)*(5.5*pi/180);
          const poleLen=0.52+rng()*0.36;
          const rPole=13.52+poleLen*0.36;
          const py=fy+1.26+rng()*0.18;
          pushInst(poleList,cx+rPole*Math.sin(la),py,cz+rPole*Math.cos(la),0.026,0.026,poleLen,la,-0.12,null);
          const nItems=1+Math.floor(rng()*2.5);
          for(let k=0;k<nItems;k++){
            const da=la+(k-0.6)*(1.6*pi/180)+(rng()-0.5)*(0.8*pi/180);
            const cw=0.30+rng()*0.28,ch=0.44+rng()*0.36;
            const rc=13.55+0.12+rng()*0.24;
            pushInst(clothList,cx+rc*Math.sin(da),py-ch*0.44,cz+rc*Math.cos(da),cw,ch,1,da,(rng()-0.5)*0.12,
                     clothPalette[Math.floor(rng()*clothPalette.length)]);
          }
        }

        // (d) Occasional sloped balcony sunshade canopy (~4% of units)
        if(rng()<0.04){
          pushInst(awnList,cx+13.52*Math.sin(secAng),fy+2.26,cz+13.52*Math.cos(secAng),
                   1.4+rng()*0.7,1,0.62,secAng,0.34,awnPalette[Math.floor(rng()*awnPalette.length)]);
        }
      }
    }
  }

  // =========================================================================
  // 2. TSUEN WING LAU (邨榮樓, 4 STAGGERED WINGS) DENSE LIVED-IN DOMESTIC LIFE
  // =========================================================================
  for(let wi=0;wi<TW_WINGS.length;wi++){
    const w=TW_WINGS[wi];
    const len=w.x1-w.x0;
    const coreStart=w.hasCore?61.2:999,coreEnd=w.hasCore?73.8:-999;
    const bayW=4.25;
    const nBays=Math.floor((len-4.4)/bayW);
    const startX=w.x0+2.2;

    for(let b=0;b<nBays;b++){
      const bx=startX+(b+0.5)*bayW;
      if(bx>coreStart-0.5 && bx<coreEnd+3.6)continue;

      for(const side of [1,-1]){
        const fz=side>0?w.z1:w.z0;
        const ry=side>0?0:pi;
        const backScale=side>0?1.0:0.28;

        for(let f=0;f<w.floors;f++){
          const fy=Y.twPodTop+f*Y.flTW;

          if(rng()<0.48*backScale){
            const count=rng()<0.18?2:1;
            for(let a=0;a<count;a++){
              const offX=count===2?(a===0?-1.18:1.18)+(rng()-0.5)*0.22:(rng()<0.5?-1.15:1.15)+(rng()-0.5)*0.55;
              const acW=0.54+rng()*0.18,acH=0.36+rng()*0.08,acD=0.38+rng()*0.12;
              const acY=fy+1.22+rng()*0.82;
              const az=fz-side*0.18;
              pushInst(acList,bx+offX,acY,az,acW,acH,acD,ry,0,acPalette[Math.floor(rng()*acPalette.length)]);
              pushInst(hoodList,bx+offX,acY+acH*0.56,az+side*0.04,acW+0.06,1,acD+0.07,ry,0.16,null);
            }
          }

          if(rng()<0.34*backScale){
            const px=bx+(rng()-0.5)*2.0;
            const py=fy+1.16+rng()*0.28;
            const pLen=0.58+rng()*0.44;
            const pz=fz+side*(pLen*0.35-0.06);
            pushInst(poleList,px,py,pz,0.03,0.03,pLen,ry,-0.14,null);
            const nCloth=1+Math.floor(rng()*2.6);
            for(let k=0;k<nCloth;k++){
              const cx0=px+(k-0.7)*0.42+(rng()-0.5)*0.16;
              const cw=0.32+rng()*0.34,ch=0.45+rng()*0.42;
              const cz0=fz+side*(0.10+rng()*0.32);
              pushInst(clothList,cx0,py-ch*0.44,cz0,cw,ch,1,ry,(rng()-0.5)*0.14,
                       clothPalette[Math.floor(rng()*clothPalette.length)]);
            }
          }

          if(side>0 && rng()<0.085){
            const aw=1.5+rng()*1.4;
            const ax=bx+(rng()-0.5)*0.9;
            pushInst(awnList,ax,fy+2.24,fz+0.12,aw,1,0.78,ry,0.38,
                     awnPalette[Math.floor(rng()*awnPalette.length)]);
          }
        }
      }
    }
  }

  flushInst(body,m.innerDark,slotList,"ltt_ac_slots",unitQuad);
  flushInst(body,m.acBody,acList,"ltt_ac_units",unitBox);
  flushInst(body,m.darkMetal,hoodList,"ltt_ac_hoods",unitTop);
  flushInst(body,m.steelPipe,poleList,"ltt_laundry_poles",unitBox);
  flushInst(body,m.laundryCloth,clothList,"ltt_laundry_clothes",unitQuad);
  flushInst(body,m.awningMat,awnList,"ltt_balcony_awnings",unitTop);

  // =========================================================================
  // 3. ICONIC CIRCULAR INTERIOR ATRIUM DETAILING (10.jpg Eugene Lim photo!)
  // =========================================================================
  // 4-floor × 10-unit = 40 distinct weathered bays with recessed shadowed doors, metallic folding gates,
  // overhead louvered transoms, exposed conduit pipes, bicycles, door numbers, and floor grime!
  const atriumWallTex=hk.canvas(2048,1024,(g,W,H)=>{
    const q=hk.rng(19761212);
    const fh=H/4,bay=W/10;
    for(let fl=0;fl<4;fl++){
      const y0=fl*fh;
      // Aged warm cream upper plaster + weathered pale mustard-olive mosaic tile dado (10.jpg!)
      g.fillStyle="#dcd6c4";g.fillRect(0,y0,W,fh*0.42);
      g.fillStyle="#c9be8e";g.fillRect(0,y0+fh*0.42,W,fh*0.58);

      // Realistic blotchy damp grime & vertical moisture stains
      for(let s=0;s<65;s++){
        g.fillStyle=`rgba(72,66,48,${0.05+q()*0.09})`;
        g.fillRect(q()*W,y0+q()*fh*0.35,10+q()*44,fh*0.65);
      }
      // Fine mosaic tile grid on lower dado
      g.strokeStyle="rgba(86,80,58,0.28)";g.lineWidth=1;
      for(let yy=y0+fh*0.42;yy<y0+fh;yy+=9){g.beginPath();g.moveTo(0,yy);g.lineTo(W,yy);g.stroke();}
      for(let xx=0;xx<W;xx+=13){g.beginPath();g.moveTo(xx,y0+fh*0.42);g.lineTo(xx,y0+fh);g.stroke();}

      for(let i=0;i<10;i++){
        const x0=i*bay;
        // Exposed surface-mounted metal conduit pipes & junction boxes
        g.fillStyle="#8a9092";g.fillRect(x0+4,y0+6,3.5,fh-10);
        g.fillStyle="#6c7274";g.fillRect(x0+9,y0+fh*0.12,2.5,fh*0.86);
        g.fillStyle="#b0b4b2";g.fillRect(x0+2,y0+fh*0.38,10,8);

        if(i===0){
          // 12 o'clock lift-lobby bridge passage archway (10.jpg!)
          g.fillStyle="#1e2226";g.fillRect(x0+16,y0+fh*0.08,bay-32,fh*0.92);
          g.fillStyle="#bcb08a";g.fillRect(x0+34,y0+fh*0.18,bay-68,fh*0.82);
          g.fillStyle="#3f464e";g.fillRect(x0+42,y0+fh*0.24,28,fh*0.76);
          g.fillStyle="#3f464e";g.fillRect(x0+bay-70,y0+fh*0.24,28,fh*0.76);
          g.fillStyle="#d4b878";g.fillRect(x0+bay*0.5-12,y0+fh*0.19,24,8);
          continue;
        }
        if(i===2){
          // 2:30 o'clock open concrete stairwell with blue-grey dado & concrete steps (10.jpg!)
          g.fillStyle="#2e343a";g.fillRect(x0+10,y0+fh*0.06,bay-20,fh*0.94);
          g.fillStyle="#788490";g.fillRect(x0+14,y0+fh*0.52,bay-28,fh*0.48);
          g.fillStyle="#b8b4a6";
          g.beginPath();g.moveTo(x0+16,y0+fh);g.lineTo(x0+bay-16,y0+fh*0.20);g.lineTo(x0+bay-16,y0+fh);g.closePath();g.fill();
          g.strokeStyle="#4c5258";g.lineWidth=2.2;
          for(let st=0;st<8;st++){
            const sy=y0+fh-st*(fh*0.095);
            g.beginPath();g.moveTo(x0+16+st*14,sy);g.lineTo(x0+bay-16,sy);g.stroke();
          }
          continue;
        }

        // Deeply recessed apartment doorway jamb shadow + wooden door + gleaming stainless folding scissor-gate!
        const dx=x0+20,dw=78,dy=y0+fh*0.17,dh=fh*0.83;
        // Dark 3D recess jamb shadow on top & left side of doorway!
        g.fillStyle="rgba(16,18,20,0.78)";
        g.fillRect(dx-6,dy-6,dw+12,dh+6);
        const doorTones=["#a48a62","#8c724e","#b4a07a","#7c6244","#98805c","#6e583e"];
        g.fillStyle=doorTones[Math.floor(q()*doorTones.length)];
        g.fillRect(dx+5,dy+5,dw-7,dh-5);
        // Dark interior gap if inner wooden door left open behind locked stainless gate
        if(q()<0.32){
          g.fillStyle="#181714";g.fillRect(dx+9,dy+8,dw*0.48,dh-8);
        }
        // Gleaming brushed stainless steel collapsible scissor-gate (outer dark groove + bright specular bar highlight!)
        g.strokeStyle="#343a40";g.lineWidth=3.0;g.strokeRect(dx+1,dy+1,dw-2,dh-1);
        for(let gx=dx+8;gx<dx+dw-4;gx+=10){
          g.strokeStyle="#363c42";g.lineWidth=2.6;g.beginPath();g.moveTo(gx,dy+1);g.lineTo(gx,dy+dh);g.stroke();
          g.strokeStyle="#d6dce2";g.lineWidth=1.1;g.beginPath();g.moveTo(gx-1,dy+1);g.lineTo(gx-1,dy+dh);g.stroke();
        }
        g.strokeStyle="rgba(198,206,214,0.65)";g.lineWidth=1.4;
        for(let gy=dy+14;gy<dy+dh-16;gy+=24){
          g.beginPath();g.moveTo(dx+2,gy);g.lineTo(dx+dw-2,gy+16);g.stroke();
          g.beginPath();g.moveTo(dx+dw-2,gy);g.lineTo(dx+2,gy+16);g.stroke();
        }
        // Small brass/white unit plaque & auspicious red Earth God shrine box beside door (10.jpg!)
        g.fillStyle="#e2dfd6";g.fillRect(dx-2,dy+22,12,7);
        if(q()<0.65){
          g.fillStyle="#9e1e1c";g.fillRect(x0+8,y0+fh*0.65,10,19);
          g.fillStyle="#e2b438";g.fillRect(x0+10,y0+fh*0.69,6,4);
        }
        if(q()<0.42){
          g.fillStyle="#a8201c";g.fillRect(dx+22,dy+11,34,9);
        }

        // Recessed high horizontal ventilation transom louver window beside apartment door (10.jpg!)
        const tx=x0+110,tw=78,ty=y0+fh*0.16,th=fh*0.22;
        g.fillStyle="#181c20";g.fillRect(tx-3,ty-3,tw+6,th+6);
        g.fillStyle=q()<0.30?"#7c7258":"#232b32";g.fillRect(tx,ty,tw,th);
        g.strokeStyle="#bcc2c8";g.lineWidth=2;g.strokeRect(tx,ty,tw,th);
        for(let ly=ty+6;ly<ty+th-2;ly+=6.5){g.beginPath();g.moveTo(tx+2,ly);g.lineTo(tx+tw-2,ly);g.stroke();}

        // Subtle weathered corridor base wall scuff & lower utility pipe trim
        if(q()<0.25){
          g.fillStyle="rgba(60,54,42,0.22)";
          g.fillRect(tx+14,y0+fh*0.74,42,fh*0.24);
        }
      }
      // Heavy top soffit shadow & bottom floor baseboard grime band
      const topAO=g.createLinearGradient(0,y0,0,y0+28);
      topAO.addColorStop(0,"rgba(18,20,22,0.56)");topAO.addColorStop(1,"rgba(18,20,22,0)");
      g.fillStyle=topAO;g.fillRect(0,y0,W,28);
      g.fillStyle="rgba(28,26,20,0.42)";g.fillRect(0,y0+fh-14,W,14);
    }
  });
  atriumWallTex.wrapS=atriumWallTex.wrapT=T.RepeatWrapping;
  atriumWallTex.repeat.set(1,(Y.nAtrium+1)/4);
  atriumWallTex.anisotropy=8;

  const atriumWallMat=new T.MeshStandardMaterial({
    map:atriumWallTex,roughness:0.86,metalness:0.06,side:T.BackSide,
    emissive:new T.Color(0xfff0cc),emissiveMap:atriumWallTex,emissiveIntensity:0.22
  });

  // Glowing terracotta & ochre geometric square-in-square circular lobby floor (10.jpg!)
  const lobbyFloorTex=hk.canvas(512,512,(g,w,h)=>{
    g.fillStyle="#d8b882";g.fillRect(0,0,w,h);
    g.strokeStyle="#944622";g.lineWidth=30;g.strokeRect(52,52,w-104,h-104);
    g.strokeStyle="#c07438";g.lineWidth=22;g.strokeRect(122,122,w-244,h-244);
    g.fillStyle="#8c3e1e";g.fillRect(188,188,w-376,h-376);
    g.fillStyle="#e8cb92";g.fillRect(214,214,w-428,h-428);
    g.strokeStyle="rgba(75,40,20,0.24)";g.lineWidth=2;
    for(let k=0;k<=w;k+=32){
      g.beginPath();g.moveTo(k,0);g.lineTo(k,h);g.stroke();
      g.beginPath();g.moveTo(0,k);g.lineTo(w,k);g.stroke();
    }
    const q=hk.rng(76);
    for(let i=0;i<200;i++){
      g.fillStyle=`rgba(60,34,16,${q()*0.07})`;
      g.fillRect(q()*w,q()*h,16+q()*28,16+q()*28);
    }
  });
  const lobbyDiscMat=new T.MeshStandardMaterial({
    map:lobbyFloorTex,roughness:0.56,metalness:0.04,
    emissive:new T.Color(0xffb454),emissiveMap:lobbyFloorTex,emissiveIntensity:0.78
  });

  const ringCount=CYLINDERS.length*Y.nAtrium;
  const copingGeo=new T.CylinderGeometry(R_IN-0.02,R_IN-0.02,0.12,44,1,true);
  const copingTopGeo=new T.RingGeometry(R_IN-0.02,R_IN+0.32,44);
  copingTopGeo.rotateX(-pi/2);
  const walkDeckGeo=new T.RingGeometry(R_IN+0.26,R_CORR-0.02,36);
  walkDeckGeo.rotateX(-pi/2);

  const copingTopMesh=new T.InstancedMesh(copingTopGeo,m.atriumMosaic,ringCount);
  const copingSideMesh=new T.InstancedMesh(copingGeo,m.atriumMosaic,ringCount);
  const walkDeckMesh=new T.InstancedMesh(walkDeckGeo,m.atriumFloor,ringCount);

  const atriumDrumGeo=new T.CylinderGeometry(R_CORR-0.05,R_CORR-0.05,Y.cylRoof-Y.lobby,44,1,true);
  const lobbyDiscGeo=new T.CircleGeometry(R_CORR-0.04,36);
  lobbyDiscGeo.rotateX(-pi/2);

  const skyRimMat=mat(0xcce6f8,.4,0,{emissive:0xaad6f5,emissiveIntensity:0.74,side:T.DoubleSide});
  const skyRimGeo=new T.RingGeometry(R_IN-0.04,R_IN+0.42,44);
  skyRimGeo.rotateX(pi/2);

  const battenList=[],matList=[];
  const matColors=[0x7a312c,0x344a3c,0x3c4044,0x6a4e3a,0x424a52];

  let aIdx=0;
  for(const c of CYLINDERS){
    const drum=new T.Mesh(atriumDrumGeo,atriumWallMat);
    drum.position.set(c.cx,(Y.lobby+Y.cylRoof)*0.5,c.cz);
    drum.rotation.y=c.bridgeAng;
    body.add(drum);

    const floorDisc=new T.Mesh(lobbyDiscGeo,lobbyDiscMat);
    floorDisc.position.set(c.cx,Y.lobby+0.04,c.cz);
    floorDisc.rotation.y=c.bridgeAng;
    body.add(floorDisc);

    const skyRim=new T.Mesh(skyRimGeo,skyRimMat);
    skyRim.position.set(c.cx,Y.cylRoof+1.16,c.cz);
    roof.add(skyRim);

    // 12 o'clock crimson vertical fire-main riser pipe clamped right onto the protruding square concrete blocks (R=3.50, 10.jpg!)
    const px=c.cx+3.50*Math.sin(c.bridgeAng),pz=c.cz+3.50*Math.cos(c.bridgeAng);
    tube(body,m.firePipeRed,px,(Y.lobby+Y.cylRoof)*0.5,pz,0.082,Y.cylRoof-Y.lobby,0.082,10);

    for(let f=0;f<Y.nAtrium;f++){
      const fy=Y.atriumStart+f*Y.flAtrium;
      dummy.position.set(c.cx,fy+1.158,c.cz);
      dummy.rotation.set(0,c.bridgeAng,0);
      dummy.scale.set(1,1,1);
      dummy.updateMatrix();
      copingTopMesh.setMatrixAt(aIdx,dummy.matrix);

      dummy.position.set(c.cx,fy+1.09,c.cz);
      dummy.updateMatrix();
      copingSideMesh.setMatrixAt(aIdx,dummy.matrix);

      dummy.position.set(c.cx,fy+0.012,c.cz);
      dummy.updateMatrix();
      walkDeckMesh.setMatrixAt(aIdx,dummy.matrix);
      aIdx++;

      // 6 radial fluorescent tube light battens on ring ceiling soffit (visible looking UP in atrium view!)
      for(let l=0;l<6;l++){
        const la=c.bridgeAng+(l+0.5)*(2*pi/6);
        const lr=R_IN+0.88;
        pushInst(battenList,c.cx+lr*Math.sin(la),fy-0.285,c.cz+lr*Math.cos(la),0.14,1,1.05,la,pi,null);
      }

      // Scattered colored apartment door mats lying flat on the circular corridor deck (10.jpg!)
      for(let u=1;u<10;u++){
        if(u===2||rng()>0.30)continue;
        const ua=c.bridgeAng+u*(2*pi/10);
        const ur=R_CORR-0.46;
        pushInst(matList,c.cx+ur*Math.sin(ua),fy+0.022,c.cz+ur*Math.cos(ua),
                 0.62,1,0.38,ua,0,matColors[Math.floor(rng()*matColors.length)]);
      }
    }
  }
  copingTopMesh.computeBoundingBox();copingTopMesh.computeBoundingSphere();
  copingSideMesh.computeBoundingBox();copingSideMesh.computeBoundingSphere();
  walkDeckMesh.computeBoundingBox();walkDeckMesh.computeBoundingSphere();
  body.add(copingTopMesh,copingSideMesh,walkDeckMesh);

  flushInst(body,m.atriumGlow,battenList,"ltt_atrium_battens",unitTop);
  flushInst(body,m.laundryCloth,matList,"ltt_corridor_mats",unitTop);

  return {
    setNight:(isNight,isAtrium)=>{
      atriumWallMat.emissiveIntensity=isAtrium?0.44:isNight?0.42:0.22;
      lobbyDiscMat.emissiveIntensity=isAtrium?0.95:isNight?0.88:0.78;
      skyRimMat.emissiveIntensity=isNight?0.18:0.84;
    }
  };
};
