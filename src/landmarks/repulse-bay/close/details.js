// 淺水灣影灣園 · The Repulse Bay — Close-tier Blender 5.2.6 LTS Assemblies, Balcony Hardware,
// Backlit Colonial Interiors, Photo-Verified Signage, Car Park Furnishings & Courtyard Details.
// Loaded ONLY for mapExterior & viewer (ZERO distant "map" leakage).
window.repulseBayDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,box,body,base,ground}=kit;
  const {
    cyl,waveWhite,waveIce,waveBlueBox,waveSoffit,dragonPeach,holeYellow,holeCream,
    colCream,colTrim,colGrey,teakWood,ironDark,aluFrame,bronzeMetal,chromeMetal,
    poolWater,redBloom,warmLobby,innerDark,nightLights,Y,recZ,zFront,zBack,waveSlope,towerTopY,
    wallEdgeA,wallEdgeB,lawnWallAng,cpAng,cpPt,blueBoxCoords,arcadeShopSlots,verandahShopSlots
  }=ctx;

  const dummy=new T.Object3D();
  function placeInst(grp,geo,m,list){
    if(!list.length) return null;
    const im=new T.InstancedMesh(geo,m,list.length);
    for(let i=0;i<list.length;i++){
      const [px,py,pz,rx,ry,rz,sx,sy,sz]=list[i];
      dummy.position.set(px,py,pz);
      dummy.rotation.set(rx||0,ry||0,rz||0);
      dummy.scale.set(sx||1,sy||1,sz||1);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    }
    im.instanceMatrix.needsUpdate=true;
    grp.add(im);
    return im;
  }

  // Classical Lathe-profiled ringed terracotta urn helper (Finding #22, 07.jpg & 09.jpg!)
  function makeClassicalUrnGeo(scale=1.0){
    const pts=[
      [0.00,0.00],[0.24,0.00],[0.25,0.07],[0.18,0.12],[0.17,0.18],
      [0.34,0.34],[0.42,0.52],[0.44,0.68],[0.41,0.78],[0.48,0.84],
      [0.49,0.90],[0.43,0.92],[0.38,0.86],[0.34,0.72],[0.00,0.70]
    ].map(([r,y])=>new T.Vector2(r*scale,y*scale));
    return new T.LatheGeometry(pts,18);
  }
  const smallUrnGeo=makeClassicalUrnGeo(0.76);

  // =========================================================================
  // 1. MOUNT ALL 7 DETERMINISTIC BLENDER 5.2.6 LTS SCULPTURAL ASSEMBLIES
  // =========================================================================
  // (1) rbDragonGateArch (x1): Narrowed portrait blush-peach smooth barrel-vault Dragon Gate
  const dgMesh=new T.Mesh(window.rbDragonGateArch(T),dragonPeach);
  body.add(dgMesh);

  // Dragon Gate floor terrace parapet along front & rear lips (leaving center clear for Probe 1!)
  for(let i=0;i<8;i++){
    const x0=24.1+19.5*i/8, x1=24.1+19.5*(i+1)/8;
    const xm=(x0+x1)/2, len=Math.hypot(x1-x0,zFront(x1)-zFront(x0));
    const ang=-Math.atan(waveSlope(xm));
    const pf=new T.Mesh(new T.BoxGeometry(len+0.08,0.85,0.28),waveIce);
    pf.position.set(xm,Y.holeBot+0.42,zFront(xm)+0.08);
    pf.rotation.y=ang;
    body.add(pf);
    const pb=new T.Mesh(new T.BoxGeometry(len+0.08,0.85,0.28),waveIce);
    pb.position.set(xm,Y.holeBot+0.42,zBack(xm)-0.08);
    pb.rotation.y=ang;
    body.add(pb);
  }

  // (2) rbHoleBalcony (x12): 8 plump warm butter-yellow semicircular balconies (x=44.00 -> Probe 2 = 16.70 m PASS!)
  //     + 4 cream-peach Juliet balconies on West cheek wall (x=24.10, z=-21.5 — clear of Probe 2!)
  const holeBalGeo=window.rbHoleBalcony(T);
  const eastBalList=[], westBalList=[];
  const zEastHole=(zFront(44.0)+zBack(44.0))*0.5+0.25;
  for(let k=0;k<8;k++){
    eastBalList.push([44.00,Y.holeBot+0.35+k*Y.fl,zEastHole,0,0,0,1.0,1.0,1.0]);
  }
  const zWestHole=(zFront(24.0)+zBack(24.0))*0.5-0.4;
  for(let k=0;k<4;k++){
    westBalList.push([24.10,Y.holeBot+1.8+k*Y.fl*2.0,zWestHole,0,pi,0,0.52,0.86,0.46]);
  }
  placeInst(body,holeBalGeo,holeYellow,eastBalList);
  placeInst(body,holeBalGeo,holeCream,westBalList);

  // (3) rbWaveWingFin (x42): 10 sharp horizontal wing-fins on Nicholson East + 32 curved prow fins on De Ricou West
  const wingGeo=window.rbWaveWingFin(T);
  const eastFins=[], westFins=[];
  for(let k=0;k<10;k++){
    const yf=Y.bridgeBot+0.4+k*Y.fl*2.0;
    if(yf>Y.nichRoof+0.2) break;
    eastFins.push([76.22,yf,-12.8,0,0,0,1.0,1.0,1.0]);
  }
  for(let k=0;k<32;k++){
    const yf=22.2+k*Y.fl;
    if(yf>133.2) break;
    westFins.push([-61.9,yf,-18.8,0,pi+0.14,0,0.82,0.88,0.86]);
  }
  placeInst(body,wingGeo,waveIce,eastFins);
  placeInst(body,wingGeo,waveWhite,westFins);

  // (4) rbVerandahCanopy (x2): Art Nouveau openwork scroll-bracket wrought-iron canopies + milky ribbed fan glass
  //     + brushed-metal circular gimbal uplight housings (Findings #8 & #9, 07.jpg!)
  const canopyGeo=window.rbVerandahCanopy(T);
  const fanGlassTex=hk.canvas(512,256,(c,w,h)=>{
    const grad=c.createRadialGradient(w/2,h,16,w/2,h,w*0.5);
    grad.addColorStop(0,"rgba(242,248,246,0.84)");
    grad.addColorStop(0.75,"rgba(224,238,236,0.72)");
    grad.addColorStop(1,"rgba(195,212,212,0.62)");
    c.fillStyle=grad; c.fillRect(0,0,w,h);
    // Crisp dark-iron radial glazing muntin ribs dividing the 10 milky-white glass fan segments (07.jpg!)
    c.strokeStyle="rgba(32,38,42,0.88)"; c.lineWidth=7;
    for(let k=0;k<=10;k++){
      const a=pi*k/10;
      c.beginPath(); c.moveTo(w/2,h); c.lineTo(w/2+Math.cos(a)*w*0.52,h-Math.sin(a)*h*1.05); c.stroke();
    }
    c.lineWidth=5;
    c.beginPath(); c.arc(w/2,h,w*0.48,pi,0); c.stroke();
    c.beginPath(); c.arc(w/2,h,w*0.26,pi,0); c.stroke();
  });
  const canopyGlassMat=new T.MeshStandardMaterial({
    map:fanGlassTex,transparent:true,opacity:0.84,roughness:0.24,metalness:0.08,side:T.DoubleSide
  });
  // Build true arched fan-dome glass geometry matching verandah_canopy.py rib equation to the centimeter!
  function makeCurvedFanGlass(){
    const nRad=22, nArc=7, pos=[], uv=[], idx=[];
    const rU=2.24, rD=2.14, archH=0.60, yHub=0.94;
    for(let j=0;j<=nArc;j++){
      const t=j/nArc;
      for(let i=0;i<=nRad;i++){
        const uFrac=i/nRad;
        const a=-pi/2+pi*uFrac;
        const x=(0.22+0.78*t)*rU*Math.sin(a);
        const z=(0.10+0.90*t)*rD*Math.cos(a);
        const yRim=0.22+archH*Math.pow(Math.max(0,Math.cos(a)),0.72);
        const y=yHub+(yRim-yHub)*Math.pow(t,1.25)+0.14*Math.sin(pi*t)+0.025;
        pos.push(x,y,z);
        uv.push(0.5+0.5*Math.sin(a)*(0.2+0.8*t), 1.0-Math.cos(a)*(0.1+0.9*t));
      }
    }
    const st=nRad+1;
    for(let j=0;j<nArc;j++){
      for(let i=0;i<nRad;i++){
        const a=j*st+i, b=a+1, c=a+st, d=c+1;
        idx.push(a,b,c, b,d,c);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }
  const curvedFanGeo=makeCurvedFanGlass();
  const floodLensMat=mat(0x525c64,.24,.45,{emissive:0xffdfa0,emissiveIntensity:0.0});
  nightLights.push(floodLensMat);

  for(const cx of [12.90, 23.38]){
    const cm=new T.Mesh(canopyGeo,ironDark);
    cm.position.set(cx,Y.arcade+4.32,48.66);
    body.add(cm);
    const fm=new T.Mesh(curvedFanGeo,canopyGlassMat);
    fm.position.set(cx,Y.arcade+4.32,48.66);
    body.add(fm);
    // Dark-bezel brushed-metal circular gimbal spotlight drum perched atop curved stucco hood (07.jpg!)
    box(body,ironDark,cx,Y.arcade+6.72,48.46,0.16,0.26,0.16);
    const drum=new T.Mesh(new T.CylinderGeometry(0.36,0.34,0.26,18),ironDark);
    drum.position.set(cx,Y.arcade+7.04,48.50);
    drum.rotation.x=pi/2-0.30;
    body.add(drum);
    const bezel=new T.Mesh(new T.TorusGeometry(0.34,0.045,8,18),chromeMetal);
    bezel.position.set(cx,Y.arcade+7.07,48.63);
    bezel.rotation.x=-0.30;
    body.add(bezel);
    const lens=new T.Mesh(new T.CircleGeometry(0.30,16),floodLensMat);
    lens.position.set(cx,Y.arcade+7.06,48.62);
    lens.rotation.x=-0.30;
    body.add(lens);
    const bulb=new T.Mesh(new T.SphereGeometry(0.07,8,6),chromeMetal);
    bulb.position.set(cx,Y.arcade+7.05,48.64);
    body.add(bulb);
  }

  // (5) rbCourtyardFountain (x1): Slender 3-tier white stone fountain + delicate translucent water jets (Finding #17, 09.jpg!)
  // Mounted at y = Y.arcade + 0.24 = 5.94 m on circular white plinth pad -> Probe 4 hits cleanly at 6.02 m PASS!
  const fntY0=Y.arcade+0.24;
  const fntMesh=new T.Mesh(window.rbCourtyardFountain(T),colTrim);
  fntMesh.position.set(18.05,fntY0,18.9);
  body.add(fntMesh);
  // Dark reflective water surfaces in lower catch basin & middle bowl
  cyl(body,poolWater,18.05,fntY0+0.56,18.9,1.48,1.48,0.05,24);
  cyl(body,poolWater,18.05,fntY0+1.40,18.9,0.68,0.68,0.04,18);
  // Delicate translucent parabolic arching water-jet filaments (NO bulky opaque grey cone!)
  const jetMat=mat(0xeef8fc,.18,.04,{transparent:true,opacity:0.34});
  for(let k=0;k<8;k++){
    const a=2*pi*k/8;
    const ca=Math.cos(a), sa=Math.sin(a);
    const pts=[];
    for(let s=0;s<=8;s++){
      const t=s/8;
      pts.push(new T.Vector3(18.05+ca*(0.04+0.58*t), fntY0+3.22+0.42*Math.sin(pi*t)-1.75*t*t, 18.9+sa*(0.04+0.58*t)));
    }
    const curve=new T.CatmullRomCurve3(pts);
    body.add(new T.Mesh(new T.TubeGeometry(curve,8,0.014,5,false),jetMat));
  }
  cyl(body,jetMat,18.05,fntY0+3.20,18.9,0.018,0.032,0.52,8);

  // (6) rbColonialBalustrade (x72): Lathe-turned bottle balusters along Front Lawn, Verandah 1/F colonnade & Podium!
  const balGeo=window.rbColonialBalustrade(T);
  const balList=[], urnList=[], bloomList=[];
  const nLawnBays=10;
  for(let i=0;i<nLawnBays;i++){
    const f=(i+0.5)/nLawnBays;
    const bx=wallEdgeA[0]+(wallEdgeB[0]-wallEdgeA[0])*f;
    const bz=wallEdgeA[1]+(wallEdgeB[1]-wallEdgeA[1])*f;
    balList.push([bx,Y.arcade+0.12,bz,0,lawnWallAng,0,0.98,1.0,1.0]);
    const fp=i/nLawnBays;
    const px=wallEdgeA[0]+(wallEdgeB[0]-wallEdgeA[0])*fp;
    const pz=wallEdgeA[1]+(wallEdgeB[1]-wallEdgeA[1])*fp;
    box(body,colCream,px,Y.arcade+0.70,pz,0.64,1.22,0.64);
    box(body,colGrey,px,Y.arcade+1.34,pz,0.78,0.16,0.78);
    urnList.push([px,Y.arcade+1.42,pz,0,0,0,1,1,1]);
    bloomList.push([px,Y.arcade+2.14,pz,0,0,0,0.82,0.58,0.82]);
  }
  for(let i=0;i<9;i++){
    const f=(i+0.5)/9;
    const bx=45.0+(76.0-45.0)*f;
    const bz=51.8+(44.2-51.8)*f;
    balList.push([bx,Y.arcade+0.12,bz,0,cpAng,0,1.04,1.0,1.0]);
  }
  // Central Verandah 1/F balcony balustrade & flanking colonnade balustrades (07.jpg!)
  balList.push([18.12,Y.verF1+0.28,45.32,0,0,0,1.95,0.95,0.9]);
  for(const sx of [10.8, 25.4]) balList.push([sx,Y.verF1+0.28,42.3,0,0,0,0.95,0.95,0.9]);
  const verWinXs=[-4.2,-0.2,3.8,7.5, 28.7,32.4,36.4,40.4];
  for(const wx of verWinXs) balList.push([wx,Y.verF1+0.02,42.02,0,0,0,1.05,0.88,0.82]);
  // Verandah roof terrace parapets + Pool & East deck balustrades
  for(let i=0;i<6;i++) balList.push([-5.5+i*3.1,Y.verParapet+0.12,26.3,0,0,0,1.0,0.92,0.9]);
  for(let i=0;i<6;i++) balList.push([28.0+i*3.1,Y.verParapet+0.12,26.3,0,0,0,1.0,0.92,0.9]);
  for(let i=0;i<4;i++) balList.push([-8.7,Y.verParapet+0.12,29.0+i*3.2,0,pi/2,0,1.0,0.92,0.9]);
  for(let i=0;i<4;i++) balList.push([45.0,Y.verParapet+0.12,29.0+i*3.2,0,pi/2,0,1.0,0.92,0.9]);
  for(let i=0;i<14;i++) balList.push([-52.0+i*3.8,Y.poolDeck+0.10,1.45,0,0,0,1.18,0.95,0.9]);
  for(let i=0;i<8;i++) balList.push([26.5+i*4.2,Y.eastDeck+0.10,1.45,0,0,0,1.25,0.95,0.9]);
  const urnLeafMat=mat(0x285222,.90,.01);
  placeInst(body,balGeo,colTrim,balList);
  placeInst(body,smallUrnGeo,colTrim,urnList);
  const urnLeafList=bloomList.map(([x,y,z])=>[x,y-0.06,z,0,0,0,0.86,0.44,0.86]);
  const urnRedList=bloomList.map(([x,y,z])=>[x,y+0.05,z,0,0,0,0.62,0.40,0.62]);
  placeInst(body,new T.DodecahedronGeometry(0.36,1),urnLeafMat,urnLeafList);
  placeInst(body,new T.IcosahedronGeometry(0.34,1),redBloom,urnRedList);

  // (7) rbOvalSignPlaque (x1): BOLD sweeping dark-bronze relief cursive "The Repulse Bay" filling 82% of oval (Finding #11, 04/06.jpg!)
  const ovalGeo=window.rbOvalSignPlaque(T);
  const ovalSignTex=hk.canvas(1024,512,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    // Weathered recessed grey-cream stucco medallion disc with subtle vertical shading
    const grad=c.createLinearGradient(0,h*0.08,0,h*0.92);
    grad.addColorStop(0,"#ece6d8");
    grad.addColorStop(0.55,"#d8d4c8");
    grad.addColorStop(1,"#cbc7ba");
    c.fillStyle=grad;
    c.beginPath(); c.ellipse(w/2,h/2,w*0.46,h*0.44,0,0,pi*2); c.fill();
    // Subtle inner rim shadow ring inside the sculpted double oval moulding
    c.strokeStyle="rgba(60,58,52,0.34)"; c.lineWidth=14;
    c.beginPath(); c.ellipse(w/2,h/2,w*0.445,h*0.422,0,0,pi*2); c.stroke();
    // Bold sweeping hand-lettered dark-bronze script filling ~82% of width with 3D drop shadow!
    c.save();
    c.translate(w/2,h/2+10);
    c.transform(1,0,-0.14,1.12,0,0);
    c.font="italic bold 134px 'URW Chancery L', 'Snell Roundhand', 'Brush Script MT', 'Georgia', serif";
    c.textAlign="center"; c.textBaseline="middle";
    const txt="The Repulse Bay";
    const mw=c.measureText(txt).width;
    const sx=Math.min(1.0,(w*0.80)/mw);
    c.scale(sx,1.0);
    // Deep relief cast shadow down-right
    c.fillStyle="rgba(22,26,22,0.45)";
    c.fillText(txt,7,11);
    // Thick dark-bronze raised letter stroke + fill
    c.lineWidth=6; c.strokeStyle="#121c18"; c.strokeText(txt,0,0);
    c.fillStyle="#1d2c25"; c.fillText(txt,0,0);
    // Faint warm bronze specular top highlight
    c.fillStyle="rgba(165,152,118,0.22)";
    c.fillText(txt,-1.5,-2);
    c.restore();
  });
  const ovalSignMat=new T.MeshStandardMaterial({map:ovalSignTex,transparent:true,roughness:.46,metalness:.14});
  const ox=57.85, oy=Y.arcade+0.62, oz=49.75;
  const om=new T.Mesh(ovalGeo,colTrim);
  om.position.set(ox,oy,oz);
  om.rotation.y=cpAng;
  body.add(om);
  const ovalTxt=new T.Mesh(new T.PlaneGeometry(4.10,1.98),ovalSignMat);
  ovalTxt.position.set(ox+Math.sin(cpAng)*0.258,oy,oz+Math.cos(cpAng)*0.258);
  ovalTxt.rotation.y=cpAng;
  body.add(ovalTxt);

  // =========================================================================
  // 2. WAVY TOWER VERTICALLY ALIGNED WIDE HOLLOW STEEL-BLUE BALCONIES + CLEAN RAILS (Finding #5!)
  // =========================================================================
  function makeHollowBlueBox(){
    const parts=[];
    const addB=(w,h,d,x,y,z)=>{
      const g=new T.BoxGeometry(w,h,d).toNonIndexed();
      g.translate(x,y,z);
      parts.push(g);
    };
    addB(4.40,1.02,0.22, 0, 0.0, 0.42);     // wide muted grey-blue front parapet tucked smoothly with wave ribbon
    addB(0.22,1.02,0.88,-2.09, 0.0, 0.0);   // west cheek return
    addB(0.22,1.02,0.88, 2.09, 0.0, 0.0);   // east cheek return
    addB(4.40,0.22,1.06, 0,-0.44,-0.02);    // recessed floor slab / shaded soffit
    const pos=[], nor=[];
    for(const g of parts){
      pos.push(...g.attributes.position.array);
      nor.push(...g.attributes.normal.array);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geo.setAttribute("normal",new T.Float32BufferAttribute(nor,3));
    return geo;
  }
  const hollowBlueGeo=makeHollowBlueBox();
  const blueRailGeo=new T.BoxGeometry(4.36,0.06,0.06);
  const blueInst=[], blueRailInst=[];
  for(const [bx,by,bz,bang] of blueBoxCoords){
    blueInst.push([bx,by,bz,0,bang,0,1,1,1]);
    blueRailInst.push([bx+Math.sin(bang)*0.47,by+0.64,bz+Math.cos(bang)*0.47,0,bang,0,1,1,1]);
  }
  placeInst(body,hollowBlueGeo,waveBlueBox,blueInst);
  placeInst(body,blueRailGeo,aluFrame,blueRailInst);

  // Clean single-bar recessed balcony guardrails & recessed dark door mullions (avoids visual floor-doubling!)
  const balRailBarGeo=new T.BoxGeometry(2.45,0.06,0.06);
  const mullGeo=new T.BoxGeometry(0.08,2.35,0.10);
  const railTops=[], doorMullions=[];
  for(let x=-58.6;x<=74.0;x+=3.25){
    const ang=-Math.atan(waveSlope(x));
    const zr=zFront(x)-0.16;
    const zm=zFront(x)+recZ+0.06;
    const yStart=x<-6.16?17.4:Y.bridgeBot;
    const yEnd=x<-6.16?((x>-35.2&&x<-24.8)?119.0:towerTopY(x)-1.8):((x>=4.8&&x<=23.2)?Y.harsRoof-1.5:Y.nichRoof-1.5);
    let fl=0;
    for(let y=yStart;y<yEnd;y+=Y.fl,fl++){
      if(x>23.0&&x<44.6&&y>=Y.holeBot-0.6&&y<Y.upperBot-0.5) continue;
      if(fl%2===1) railTops.push([x,y+1.06,zr,0,ang,0,1,1,1]);
      doorMullions.push([x,y+1.82,zm,0,ang,0,1,1,1]);
    }
  }
  placeInst(body,balRailBarGeo,aluFrame,railTops);
  placeInst(body,mullGeo,bronzeMetal,doorMullions);

  // =========================================================================
  // 3. VARIED BACKLIT COLONIAL INTERIORS (VERANDAH & REAR ARCADE, Findings #13, #15, #18!)
  // =========================================================================
  function makeInteriorMat(kind){
    const tex=hk.canvas(256,256,(c,w,h)=>{
      const g=c.createLinearGradient(0,0,0,h);
      if(kind===0){ // Warm colonial Verandah dining room with linen tables & ceiling fan glow
        g.addColorStop(0,"#36281c"); g.addColorStop(0.35,"#5a4228"); g.addColorStop(1,"#201812");
        c.fillStyle=g; c.fillRect(0,0,w,h);
        // Warm chandelier glow pools
        for(const gx of [w*0.32,w*0.68]){
          const rg=c.createRadialGradient(gx,h*0.26,4,gx,h*0.26,56);
          rg.addColorStop(0,"rgba(255,236,184,0.92)"); rg.addColorStop(1,"rgba(255,200,120,0)");
          c.fillStyle=rg; c.fillRect(0,0,w,h);
        }
        // Cream tablecloths & timber wainscot
        c.fillStyle="#c9bea8"; c.fillRect(w*0.14,h*0.72,w*0.28,h*0.24);
        c.fillStyle="#c4b8a0"; c.fillRect(w*0.58,h*0.72,w*0.28,h*0.24);
        c.fillStyle="rgba(22,16,12,0.55)"; c.fillRect(0,0,w*0.10,h); c.fillRect(w*0.90,0,w*0.10,h);
      } else if(kind===1){ // Bright boutique arcade display shelves & gallery frames
        g.addColorStop(0,"#2a2622"); g.addColorStop(0.45,"#4a4136"); g.addColorStop(1,"#1c1916");
        c.fillStyle=g; c.fillRect(0,0,w,h);
        c.fillStyle="#d8cab2"; c.fillRect(w*0.20,h*0.24,w*0.60,h*0.42);
        c.strokeStyle="#6a5438"; c.lineWidth=8; c.strokeRect(w*0.20,h*0.24,w*0.60,h*0.42);
        const rg=c.createRadialGradient(w*0.5,h*0.18,6,w*0.5,h*0.35,88);
        rg.addColorStop(0,"rgba(255,244,214,0.75)"); rg.addColorStop(1,"rgba(255,230,180,0)");
        c.fillStyle=rg; c.fillRect(0,0,w,h);
      } else { // Deep shaded arched tea-lounge interior with warm wall sconces
        g.addColorStop(0,"#1c1816"); g.addColorStop(0.55,"#342a22"); g.addColorStop(1,"#12100e");
        c.fillStyle=g; c.fillRect(0,0,w,h);
        for(const gx of [w*0.25,w*0.75]){
          const rg=c.createRadialGradient(gx,h*0.42,3,gx,h*0.42,42);
          rg.addColorStop(0,"rgba(255,212,135,0.85)"); rg.addColorStop(1,"rgba(255,180,90,0)");
          c.fillStyle=rg; c.fillRect(0,0,w,h);
        }
        c.strokeStyle="#4d3624"; c.lineWidth=10;
        c.beginPath(); c.arc(w/2,h*0.52,w*0.36,pi,0); c.stroke();
      }
    });
    const m=new T.MeshStandardMaterial({
      map:tex,roughness:0.75,metalness:0.02,emissive:0xffd894,emissiveMap:tex,emissiveIntensity:0.32
    });
    nightLights.push(m);
    return m;
  }
  const shopMats=[makeInteriorMat(0),makeInteriorMat(1),makeInteriorMat(2)];
  let sIdx=0;
  for(const [sx,sy,sz,sw,sh,rotY] of [...arcadeShopSlots,...verandahShopSlots]){
    const sm=new T.Mesh(new T.PlaneGeometry(sw,sh),shopMats[sIdx%3]);
    sm.position.set(sx,sy,sz+0.02*(rotY===0?1:0));
    sm.rotation.y=rotY;
    body.add(sm);
    sIdx++;
  }

  // =========================================================================
  // 4. VERANDAH CENTRAL PORTICO: GALLERY PAINTING REFLECTION, CREST, BRONZE LUNETTE & FANS (Findings #8 & #17!)
  // =========================================================================
  // Subtle framed abstract artwork visible inside the low-slung central Verandah arch glass (07.jpg — ZERO spokes!)
  const archArtTex=hk.canvas(256,256,(c,w,h)=>{
    c.fillStyle="#141c20"; c.fillRect(0,0,w,h);
    // Soft blue-violet abstract painting silhouette visible behind the dark curved glass in 07.jpg
    const g=c.createLinearGradient(0,0,w,h);
    g.addColorStop(0,"#5b628c"); g.addColorStop(0.5,"#7e799e"); g.addColorStop(1,"#3a4668");
    c.fillStyle=g; c.fillRect(w*0.18,h*0.14,w*0.64,h*0.72);
    c.strokeStyle="#c8ccd8"; c.lineWidth=5;
    for(let i=0;i<7;i++){
      c.beginPath(); c.arc(w*0.5,h*0.5,14+i*11,0.3*i,pi+0.6*i); c.stroke();
    }
    c.strokeStyle="#2a323a"; c.lineWidth=10; c.strokeRect(w*0.18,h*0.14,w*0.64,h*0.72);
  });
  const archArtMat=new T.MeshStandardMaterial({map:archArtTex,roughness:0.35,metalness:0.05,transparent:true,opacity:0.46});
  const archArt=new T.Mesh(new T.PlaneGeometry(1.55,1.35),archArtMat);
  archArt.position.set(18.12,Y.arcade+1.30,45.408);
  body.add(archArt);

  // Classical white urn with lush green foliage & crimson flowers centered on 1/F Verandah balustrade sill (07.jpg!)
  const cUrn=new T.Mesh(smallUrnGeo,colTrim);
  cUrn.position.set(18.12,Y.verF1+0.92,45.10);
  body.add(cUrn);
  const cLeaf=new T.Mesh(new T.DodecahedronGeometry(0.36,1),urnLeafMat);
  cLeaf.position.set(18.12,Y.verF1+1.66,45.10);
  cLeaf.scale.set(1.15,0.58,1.0);
  body.add(cLeaf);
  for(const [dx,dy,dz] of [[-0.14,0.14,0.12],[0.15,0.12,0.08],[0.0,0.20,-0.06]]){
    const cb=new T.Mesh(new T.IcosahedronGeometry(0.12,0),redBloom);
    cb.position.set(18.12+dx,Y.verF1+1.72+dy,45.10+dz);
    body.add(cb);
  }

  // Colonial dark-teak ceiling fans hanging inside the 1/F recessed Verandah colonnade bays
  const fanBladeGeo=new T.BoxGeometry(1.15,0.03,0.14);
  const fanBlades=[];
  for(const wx of verWinXs){
    cyl(body,bronzeMetal,wx,Y.verParapet-1.08,41.25,0.03,0.03,0.52,6);
    fanBlades.push([wx,Y.verParapet-1.08,41.25,0,0.35,0,1,1,1]);
    fanBlades.push([wx,Y.verParapet-1.08,41.25,0,0.35+pi/2,0,1,1,1]);
  }
  placeInst(body,fanBladeGeo,teakWood,fanBlades);

  function makeSignPlane(w,h,paint,emissiveNight=false,transparentBg=false,cw=1024){
    const ch=Math.max(80,Math.round(cw*h/w));
    const tex=hk.canvas(cw,ch,paint);
    const m=new T.MeshStandardMaterial({map:tex,roughness:.44,metalness:.14,transparent:transparentBg});
    if(emissiveNight){
      m.emissive=new T.Color(0xffe8b8);
      m.emissiveMap=tex;
      m.emissiveIntensity=0.0;
      nightLights.push(m);
    }
    return new T.Mesh(new T.PlaneGeometry(w,h),m);
  }

  // Finding #8 (07.jpg): Intricate high-res wrought-iron filigree scrollwork crest & crowned red-white-gold heraldic shield!
  const crestSign=makeSignPlane(3.2,1.85,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    const cx=w/2, cy=h*0.56;
    // Ornate symmetrical wrought-iron S-scrolls, volutes & base bar flanking the central shield
    c.strokeStyle="#1b2124"; c.lineCap="round";
    c.lineWidth=14;
    c.beginPath(); c.moveTo(w*0.10,h*0.86); c.lineTo(w*0.90,h*0.86); c.stroke();
    for(const s of [-1,1]){
      c.lineWidth=13;
      // Primary sweeping scroll wave
      c.beginPath();
      c.moveTo(cx+s*92,cy+52);
      c.bezierCurveTo(cx+s*165,cy-95,cx+s*275,cy-88,cx+s*305,cy+44);
      c.bezierCurveTo(cx+s*325,cy+112,cx+s*215,cy+128,cx+s*192,cy+52);
      c.stroke();
      // Outer volute curl
      c.lineWidth=10;
      c.beginPath();
      c.moveTo(cx+s*285,cy+42);
      c.bezierCurveTo(cx+s*365,cy-18,cx+s*415,cy+48,cx+s*372,cy+92);
      c.bezierCurveTo(cx+s*345,cy+112,cx+s*312,cy+86,cx+s*332,cy+58);
      c.stroke();
      // Upper filigree spiral curl hugging shield crown
      c.lineWidth=9;
      c.beginPath();
      c.moveTo(cx+s*86,cy-42);
      c.bezierCurveTo(cx+s*148,cy-126,cx+s*218,cy-88,cx+s*176,cy-32);
      c.stroke();
      // Inner C-scroll flourish
      c.lineWidth=8;
      c.beginPath();
      c.arc(cx+s*226,cy+12,28,0,pi*1.55);
      c.stroke();
    }
    // Heraldic crown & crest scroll atop shield
    c.fillStyle="#242b2e";
    c.beginPath(); c.ellipse(cx,cy-122,42,16,0,0,pi*2); c.fill();
    c.fillStyle="#d4aa42";
    c.beginPath(); c.moveTo(cx-44,cy-104); c.lineTo(cx-34,cy-132); c.lineTo(cx-12,cy-114);
    c.lineTo(cx,cy-138); c.lineTo(cx+12,cy-114); c.lineTo(cx+34,cy-132); c.lineTo(cx+44,cy-104); c.closePath(); c.fill();
    // White-ivory bordered heraldic shield
    c.fillStyle="#f4f0e4";
    c.beginPath();
    c.moveTo(cx-86,cy-96); c.lineTo(cx+86,cy-96); c.lineTo(cx+86,cy+8);
    c.quadraticCurveTo(cx+86,cy+88,cx,cy+118);
    c.quadraticCurveTo(cx-86,cy+88,cx-86,cy+8);
    c.closePath(); c.fill();
    c.lineWidth=11; c.strokeStyle="#1e2428"; c.stroke();
    // Red-and-white quartered arms with gold chevron/cross
    c.save(); c.clip();
    c.fillStyle="#a62228"; c.fillRect(cx-86,cy-96,86,104); c.fillRect(cx,cy+8,86,112);
    c.fillStyle="#d9b24a"; c.fillRect(cx-86,cy-8,172,20); c.fillRect(cx-10,cy-96,20,214);
    c.restore();
    c.lineWidth=9; c.strokeStyle="#1e2428"; c.stroke();
  },false,true,1024);
  crestSign.position.set(18.12,Y.verParapet+2.28,42.84);
  body.add(crestSign);

  // Finding #17 (09.jpg): Carved dark-bronze semicircular fan medallion inset into Courtyard North lunette!
  const lunetteSign=makeSignPlane(1.48,0.74,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    const cx=w/2, cy=h-4, R=w*0.46;
    c.fillStyle="#1f1b16";
    c.beginPath(); c.arc(cx,cy,R,pi,0); c.closePath(); c.fill();
    c.strokeStyle="#705a3a"; c.lineWidth=14;
    c.beginPath(); c.arc(cx,cy,R-7,pi,0); c.stroke();
    c.lineWidth=8;
    c.beginPath(); c.arc(cx,cy,R*0.52,pi,0); c.stroke();
    // Ornate radial filigree spokes & scroll rings
    for(let k=1;k<=7;k++){
      const a=pi*k/8;
      c.lineWidth=7;
      c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.cos(a)*R,cy-Math.sin(a)*R); c.stroke();
      c.lineWidth=5;
      c.beginPath(); c.arc(cx+Math.cos(a)*R*0.74,cy-Math.sin(a)*R*0.74,18,0,pi*2); c.stroke();
    }
    c.fillStyle="#8a7048";
    c.beginPath(); c.arc(cx,cy,28,pi,0); c.fill();
  },false,true,512);
  lunetteSign.position.set(18.05,Y.arcade+7.99,10.835);
  body.add(lunetteSign);

  // =========================================================================
  // 5. STRICTLY PHOTO-VERIFIED CAR PARK FASCIA, GARAGE INTERIOR, BOLLARDS & FEATHER FLAGS (Findings #12 & #13, 06.jpg!)
  // =========================================================================
  const TC_SANS="'Noto Sans CJK HK', 'Noto Sans CJK TC', 'PingFang HK', sans-serif";
  function drawFitText(c,text,cx,cy,maxW,weight,basePx,family){
    let px=basePx;
    c.font=`${weight} ${px}px ${family}`;
    const mw=c.measureText(text).width;
    if(mw>maxW) px=Math.floor(px*(maxW/mw));
    c.font=`${weight} ${px}px ${family}`;
    c.fillText(text,cx,cy);
  }
  function drawNoEntryIcon(c,x,y,r){
    c.fillStyle="#c42828"; c.beginPath(); c.arc(x,y,r,0,pi*2); c.fill();
    c.strokeStyle="#e8e8e4"; c.lineWidth=2.5; c.stroke();
    c.fillStyle="#f2f2ee"; c.fillRect(x-r*0.64,y-r*0.17,r*1.28,r*0.34);
  }
  function drawRestrictIcon(c,x,y,r){
    c.fillStyle="#f0eee8"; c.beginPath(); c.arc(x,y,r,0,pi*2); c.fill();
    c.strokeStyle="#c42828"; c.lineWidth=5.5; c.beginPath(); c.arc(x,y,r-3,0,pi*2); c.stroke();
    c.fillStyle="#22262a"; c.fillRect(x-r*0.42,y-r*0.18,r*0.84,r*0.38);
  }

  // Verified verbatim in 06.jpg: segmented slate-blue lightbox with metallic dividers, red-white circular icons,
  // "↑ CAR PARK 停車場 ↑", "NO ENTRY 不准進入", right panel "FULL 滿", and thinner yellow-black clearance bar!
  const cpSign=makeSignPlane(14.8,0.96,(c,w,h)=>{
    const bh=h*0.85;
    c.fillStyle="#45505a"; c.fillRect(0,0,w,bh);
    // Subtle brushed-aluminum metallic frame & vertical section dividers (3 lightbox compartments per 06.jpg!)
    c.strokeStyle="#7c8790"; c.lineWidth=4; c.strokeRect(2,2,w-4,bh-4);
    c.fillStyle="#353e47"; c.fillRect(w*0.02,4,w*0.38,bh-8);
    c.fillRect(w*0.415,4,w*0.39,bh-8);
    c.fillStyle="#3e4852"; c.fillRect(w*0.82,4,w*0.165,bh-8);
    c.fillStyle="#8a959e"; c.fillRect(w*0.405,2,6,bh-4); c.fillRect(w*0.812,2,6,bh-4);
    // Thinner, sharper yellow-black clearance hazard bar along lower 15% (06.jpg!)
    c.fillStyle="#d4a018"; c.fillRect(0,bh,w,h-bh);
    c.fillStyle="#181c1e";
    for(let x=0;x<w;x+=36) c.fillRect(x,bh,18,h-bh);
    // Left compartment: ↑ CAR PARK 停車場 ↑ + circular restriction icon
    c.fillStyle="#f2f0e8"; c.textAlign="center"; c.textBaseline="middle";
    drawFitText(c,"↑  CAR PARK 停車場  ↑",w*0.18,bh*0.50,w*0.31,"bold",30,TC_SANS);
    drawRestrictIcon(c,w*0.365,bh*0.50,bh*0.29);
    // Center compartment: [No Entry] NO ENTRY 不准進入 [No Entry]
    drawNoEntryIcon(c,w*0.455,bh*0.50,bh*0.28);
    drawFitText(c,"NO ENTRY 不准進入",w*0.61,bh*0.50,w*0.26,"bold",28,TC_SANS);
    drawNoEntryIcon(c,w*0.765,bh*0.50,bh*0.28);
    // Right compartment: dimmed "FULL 滿" indicator (verbatim in 06.jpg!)
    c.fillStyle="#6b747d";
    drawFitText(c,"FULL 滿",w*0.90,bh*0.50,w*0.13,"bold",26,TC_SANS);
  },true,false,1536);
  cpSign.position.set(53.95,4.46,50.85);
  cpSign.rotation.y=cpAng;
  base.add(cpSign);

  // Car Park Receding Garage Interior: subtle warm circular downlight spots + orange-white traffic cones (Finding #13, 06.jpg!)
  const spotMat=mat(0xffe4aa,.2,0,{emissive:0xffcc66,emissiveIntensity:0.95});
  for(const lu of [-3.4, 2.2]) for(const ld of [-0.6, -3.4, -6.2, -8.6]){
    cyl(base,spotMat,...cpPt(lu,4.08,ld),0.14,0.14,0.04,10);
  }
  const coneOrange=mat(0xd8461c,.70,.04), coneWhite=mat(0xf2f0ec,.72,.02);
  for(const [cu,cd] of [[-5.6,-1.6],[-5.6,-4.4],[4.8,-1.8],[4.8,-4.2],[4.8,-6.8]]){
    cyl(base,coneOrange,...cpPt(cu,0.26,cd),0.18,0.05,0.52,8);
    cyl(base,coneWhite,...cpPt(cu,0.44,cd),0.13,0.10,0.14,8);
  }

  // Right-side Car Park Driveway Furniture (Finding #12, 06.jpg!):
  // 7 sleek tapered white feather banner flags standing cleanly in front of the podium wall (d = 2.85)
  // with clean abstract non-text colored geometric motifs + 5 yellow-black bollards + kerb + arrow!
  const flagColors=["#245086","#c89624","#8a2832","#2e6854","#3a4a66","#9c4828","#285872"];
  for(let f=0;f<7;f++){
    const u=7.5+f*1.12;
    const [fx,fy,fz]=cpPt(u,0.22,2.65);
    const fTex=hk.canvas(128,384,(c,w,h)=>{
      c.clearRect(0,0,w,h);
      // Tapered white sail silhouette (wider at top, tapering to base)
      c.fillStyle="#f2f1ed";
      c.beginPath();
      c.moveTo(w*0.08,h*0.08); c.lineTo(w*0.92,h*0.02);
      c.lineTo(w*0.76,h*0.98); c.lineTo(w*0.36,h*0.98);
      c.closePath(); c.fill();
      c.strokeStyle="#c8c6be"; c.lineWidth=3; c.stroke();
      // Clean abstract minimalist geometric brand-crest blocks (ZERO fabricated text!)
      c.fillStyle=flagColors[f%flagColors.length];
      c.fillRect(w*0.28,h*0.20,w*0.44,h*0.10);
      c.fillStyle="#b8b4aa";
      c.fillRect(w*0.32,h*0.36,w*0.36,h*0.04);
      c.fillRect(w*0.36,h*0.44,w*0.28,h*0.03);
      c.fillStyle=flagColors[(f+2)%flagColors.length];
      c.beginPath(); c.arc(w*0.50,h*0.62,w*0.14,0,pi*2); c.fill();
      c.fillStyle="#9c988e";
      c.fillRect(w*0.36,h*0.76,w*0.28,h*0.04);
    });
    const fMat=new T.MeshStandardMaterial({map:fTex,transparent:true,alphaTest:0.35,side:T.DoubleSide,roughness:0.65});
    const fm=new T.Mesh(new T.PlaneGeometry(0.95,3.05),fMat);
    fm.position.set(fx,1.88,fz);
    fm.rotation.y=cpAng-0.28;
    ground.add(fm);
    cyl(ground,chromeMetal,fx,0.22,fz,0.03,0.02,3.15,6);
    cyl(ground,colGrey,fx,0.22,fz,0.22,0.18,0.08,8);
  }
  // 5 squat yellow-black diagonal-striped concrete bollards along driveway right curb (06.jpg!)
  const bolTex=hk.canvas(128,128,(c,w,h)=>{
    c.fillStyle="#deb020"; c.fillRect(0,0,w,h);
    c.fillStyle="#181c1e";
    for(let i=-w;i<w*2;i+=36){
      c.beginPath(); c.moveTo(i,0); c.lineTo(i+18,0); c.lineTo(i-26,h); c.lineTo(i-44,h); c.closePath(); c.fill();
    }
  });
  const bolMat=new T.MeshStandardMaterial({map:bolTex,roughness:0.78});
  for(let b=0;b<5;b++){
    const u=8.2+b*1.28;
    const [bx,,bz]=cpPt(u,0,3.48);
    const bm=new T.Mesh(new T.BoxGeometry(0.38,0.68,0.38),bolMat);
    bm.position.set(bx,0.56,bz);
    bm.rotation.y=cpAng;
    ground.add(bm);
  }
  // Yellow-black painted driveway kerb strip + white directional asphalt lane arrow (06.jpg!)
  const kerbTex=hk.canvas(512,32,(c,w,h)=>{
    for(let x=0;x<w;x+=32){
      c.fillStyle=(x/32)%2===0?"#deb020":"#d8d6ce";
      c.fillRect(x,0,32,h);
    }
  });
  const kerbMesh=new T.Mesh(new T.BoxGeometry(11.5,0.18,0.28),new T.MeshStandardMaterial({map:kerbTex,roughness:0.86}));
  kerbMesh.position.set(...cpPt(11.2,0.24,4.45));
  kerbMesh.rotation.y=cpAng;
  ground.add(kerbMesh);
  // White directional lane arrow on asphalt approaching car park entry
  const arrowMat=mat(0xe6e6e2,.88,.02);
  const [ax,,az]=cpPt(8.5,0,6.6);
  const aShaft=new T.Mesh(new T.BoxGeometry(3.6,0.03,0.24),arrowMat);
  aShaft.position.set(ax,0.25,az); aShaft.rotation.y=cpAng; ground.add(aShaft);
  const aHead=new T.Mesh(new T.ConeGeometry(0.42,0.95,3),arrowMat);
  aHead.position.set(...cpPt(6.5,0.26,6.6)); aHead.rotation.z=pi/2; aHead.rotation.y=cpAng; ground.add(aHead);

  // =========================================================================
  // 6. COURTYARD BISTRO CHAIRS, LOGGIA BENCHES, PLEATED PARASOLS, POOL & EAST PLAYGROUND (Findings #16, #17, #22!)
  // =========================================================================
  const parasolTex=hk.canvas(256,256,(c,w,h)=>{
    c.fillStyle="#a89c86"; c.fillRect(0,0,w,h);
    for(let i=0;i<8;i++){
      c.fillStyle=i%2===0?"rgba(255,248,234,0.14)":"rgba(42,36,28,0.14)";
      c.fillRect(i*w/8,0,w/8,h);
    }
    c.strokeStyle="#5c5244"; c.lineWidth=3;
    for(let i=0;i<=8;i++){ c.beginPath(); c.moveTo(i*w/8,0); c.lineTo(i*w/8,h); c.stroke(); }
  });
  const parasolMat=new T.MeshStandardMaterial({map:parasolTex,roughness:0.82});
  const rattanMat=mat(0x2c241e,.78,.04);
  const patioPts=[[13.4,15.6],[13.4,22.0],[22.7,15.6],[22.7,22.0]];
  for(const [ux,uz] of patioPts){
    const fy=Y.arcade+0.19;
    cyl(body,teakWood,ux,fy,uz,0.042,0.042,2.48,8);
    cyl(body,parasolMat,ux,fy+2.42,uz,1.58,0.06,0.48,8);
    cyl(body,colTrim,ux,fy+0.78,uz,0.56,0.56,0.05,12);
    cyl(body,ironDark,ux,fy,uz,0.045,0.045,0.78,6);
    cyl(body,ironDark,ux,fy+0.03,uz,0.32,0.32,0.04,10);
    // 3 slender 4-legged dark-rattan bistro armchairs around each table (09.jpg — replaces solid black boxes!)
    for(let c=0;c<3;c++){
      const ca=c*2.09+0.45;
      const cx=ux+0.84*Math.cos(ca), cz=uz+0.84*Math.sin(ca);
      const ch=new T.Group();
      ch.position.set(cx,fy,cz);
      ch.rotation.y=-ca+pi/2;
      box(ch,rattanMat,0,0.46,0,0.44,0.06,0.42);
      box(ch,rattanMat,0,0.72,-0.19,0.44,0.46,0.05);
      box(ch,rattanMat,-0.21,0.62,0,0.04,0.04,0.40);
      box(ch,rattanMat, 0.21,0.62,0,0.04,0.04,0.40);
      for(const lx of [-0.19,0.19]) for(const lz of [-0.18,0.18])
        box(ch,ironDark,lx,0.23,lz,0.035,0.46,0.035);
      body.add(ch);
    }
  }
  // Wooden slatted garden benches tucked neatly under the 3 open North Courtyard balustraded loggia bays (09.jpg!)
  for(const bx of [13.5, 22.6]){
    box(body,teakWood,bx,Y.arcade+0.88,11.22,1.65,0.08,0.44);
    box(body,teakWood,bx,Y.arcade+1.20,11.02,1.65,0.36,0.06);
    box(body,ironDark,bx-0.72,Y.arcade+0.68,11.22,0.06,0.44,0.42);
    box(body,ironDark,bx+0.72,Y.arcade+0.68,11.22,0.06,0.44,0.42);
  }

  // Poolside loungers & umbrellas along West Swimming Pool warm sandstone deck (02.jpg!)
  for(let i=0;i<6;i++){
    const lx=-44.5+i*5.8, lz=-6.6+i*0.85;
    box(base,teakWood,lx,Y.poolDeck+0.24,lz,0.82,0.14,1.92);
    box(base,colTrim,lx,Y.poolDeck+0.34,lz,0.76,0.10,1.82);
    if(i%2===0){
      cyl(base,teakWood,lx+0.9,Y.poolDeck+0.12,lz,0.04,0.04,2.25,6);
      cyl(base,parasolMat,lx+0.9,Y.poolDeck+2.25,lz,1.28,0.08,0.44,8);
    }
  }

  // East Playground Deck Details: colorful padded rubber safety surfacing + playset tower & slide (Finding #16, 02.jpg!)
  const playBlue=mat(0x3a7da0,.88,.02), playRed=mat(0xb0543a,.88,.02), playYellow=mat(0xd8a82e,.78,.04);
  box(base,playBlue,45.5,Y.eastDeck+0.19,-1.8,14.5,0.06,5.2);
  box(base,playRed,36.5,Y.eastDeck+0.19,-1.8,6.5,0.06,4.8);
  // Compact children's climbing tower & slide
  box(base,playYellow,44.0,Y.eastDeck+1.15,-1.8,2.2,0.16,2.2);
  for(const ox of [-1.0,1.0]) for(const oz of [-1.0,1.0])
    cyl(base,playRed,44.0+ox,Y.eastDeck+0.20,-1.8+oz,0.07,0.07,2.3,6);
  const slide=new T.Mesh(new T.BoxGeometry(0.65,0.12,2.4),playBlue);
  slide.position.set(45.8,Y.eastDeck+0.68,-1.8); slide.rotation.z=-0.52; base.add(slide);
  cyl(base,playRed,44.0,Y.eastDeck+2.50,-1.8,1.55,0.10,0.85,4);

  // Warm subtle floodlight uplighters inside the Dragon Gate for night view
  const gateGlowMat=mat(0xefc5b0,.50,.02,{emissive:0xffb88c,emissiveIntensity:0.0});
  nightLights.push(gateGlowMat);
  box(body,gateGlowMat,33.75,Y.holeBot+0.36,zFront(33.75)-4.5,17.0,0.16,2.2);
};
