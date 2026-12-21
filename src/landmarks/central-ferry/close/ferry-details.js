/* Close-tier architectural details & Blender sculpted meshes for Central Star Ferry Pier 7 & 8.
 * Loaded ONLY in mapExterior and single viewer (NEVER in distant "map").
 * Mounts all 4 Blender sculpted factories identically in BOTH mapExterior & viewer.
 */
window.buildCentralFerryCloseDetails=function buildCentralFerryCloseDetails(k){
  const {T,hk,staticMap,spec,m,v,PI,TAU,lerp,rand,
    pier7G,pier8G,ctbG,vesselG,promG,waterG,nightG,
    cube,cyl,cylThin,ball,put,box,cylAt,beam,quad,rail,canvasTex,columnPedestals}=k;

  // ── 1. MOUNT ALL 4 BLENDER 5.2.6 LTS SCULPTED ASSETS IDENTICALLY IN mapExterior & viewer ──
  // 1a. Edwardian Clock Tower Ribbed Ogee Cupola, Bracketed Cornice, Corner Finials & Weathervane Spire (x1)
  {
    const cupolaGeo=window.makeCentralFerryClockCupola(T);
    const cupolaMesh=new T.Mesh(cupolaGeo,m.cupolaStone);
    cupolaMesh.position.set(0,spec.cupolaY,-48.0);
    cupolaMesh.castShadow=!staticMap;cupolaMesh.receiveShadow=!staticMap;
    ctbG.add(cupolaMesh);
    // Glowing illuminated arched lucarne dormer windows nestled cleanly inside cupola dormers (glows at night, ref 04.jpg!)
    const lucarneMat=m.clockFaceGlow;
    for(let side=0;side<4;side++){
      const a=side*PI*.5,g=new T.Mesh(new T.CircleGeometry(.54,16,0,PI),lucarneMat);
      g.position.set(Math.sin(a)*2.32,spec.cupolaY+1.90,-48.0+Math.cos(a)*2.32);
      g.rotation.y=a;
      ctbG.add(g);
    }
    // Pier-end marine navigation beacons on northernmost corners of Pier 7 (green) & Pier 8 (red)
    const navGreen=new T.MeshStandardMaterial({color:"#36d47c",emissive:"#22e876",emissiveIntensity:1.1});
    const navRed=new T.MeshStandardMaterial({color:"#e84538",emissive:"#ff3828",emissiveIntensity:1.1});
    cylAt(pier7G,navGreen,spec.p7X-12.9,spec.eaveY+.75,spec.pierZ1+.2,.14,.32,cylThin);
    cylAt(pier8G,navRed,spec.p8X+12.9,spec.eaveY+.75,spec.pierZ1+.2,.14,.32,cylThin);
  }

  // 1b. Star Ferry Double-Ended Lofted Naval Hull (x1, moored at Pier 7 East Berth)
  {
    const hullGeo=window.makeCentralFerryVesselHull(T);
    const hullMesh=new T.Mesh(hullGeo,m.hullGreen);
    hullMesh.position.set(spec.ferryX,spec.waterY,spec.ferryZ);
    hullMesh.castShadow=!staticMap;hullMesh.receiveShadow=!staticMap;
    vesselG.add(hullMesh);
    // Rust-red anti-fouling waterline stripe & hanging rubber tire fenders along hull sides (ref 20.jpg)
    for(const side of [-1,1]){
      for(const dz of [-9.0,-4.5,0.0,4.5,9.0]){
        const tire=new T.Mesh(new T.TorusGeometry(.36,.13,8,14),m.rubber);
        tire.position.set(spec.ferryX+side*4.36,1.18,spec.ferryZ+dz);
        tire.rotation.y=PI*.5;vesselG.add(tire);
      }
      // Crisp row of iconic white lifebuoy rings lining the upper deck railing (ref 20.jpg, 27.jpg!)
      for(let dz=-13.2;dz<=13.2;dz+=1.65){
        if(Math.abs(dz)<2.0)continue; // central gangplank gate
        const ring=new T.Mesh(new T.TorusGeometry(.34,.095,7,14),m.whiteRing);
        ring.position.set(spec.ferryX+side*4.14,4.28,spec.ferryZ+dz);
        ring.rotation.y=PI*.5;vesselG.add(ring);
      }
    }
    // Black 5-pointed Star Ferry emblem on both sides of cream funnel!
    const starTex=canvasTex(128,128,(c,w,h)=>{
      c.clearRect(0,0,w,h);c.fillStyle="#1c2420";c.beginPath();
      for(let i=0;i<10;i++){
        const r=i%2?18:46,a=-PI*.5+PI*i/5;
        c.lineTo(64+r*Math.cos(a),64+r*Math.sin(a));
      }
      c.closePath();c.fill();
    });
    const starMat=new T.MeshBasicMaterial({map:starTex,transparent:true,depthWrite:false,alphaTest:.1});
    for(const side of [-1,1]){
      const s=new T.Mesh(new T.PlaneGeometry(1.05,1.05),starMat);
      s.position.set(spec.ferryX+side*1.08,7.32,spec.ferryZ);
      s.rotation.y=side>0?PI*.5:-PI*.5;vesselG.add(s);
    }
    // Traditional Star Ferry vessel nameplate on bow & stern green quarters (ref 20.jpg: 輝星 TWINKLING STAR)
    const shipNameTex=canvasTex(512,96,(c,w,h)=>{
      c.clearRect(0,0,w,h);c.fillStyle="#efe5c0";c.textAlign="center";c.textBaseline="middle";
      c.font="700 44px Georgia, 'PingFang TC', serif";c.fillText("★  輝 星  TWINKLING STAR  ★",w*.5,h*.52);
    });
    const shipNameMat=new T.MeshBasicMaterial({map:shipNameTex,transparent:true,depthWrite:false,alphaTest:.05});
    for(const side of [-1,1])for(const sgn of [-1,1]){
      const nm=new T.Mesh(new T.PlaneGeometry(4.4,.62),shipNameMat);
      nm.position.set(spec.ferryX+side*4.26,1.88,spec.ferryZ+sgn*8.2);
      nm.rotation.y=side>0?PI*.5:-PI*.5;vesselG.add(nm);
    }
  }

  // 1c. Neo-Edwardian Sculpted Column Plinths & Tuscan Collars InstancedMesh (identical count in mapExterior & viewer!)
  {
    const colGeo=window.makeCentralFerryColumnCapital(T);
    const colIM=new T.InstancedMesh(colGeo,m.sage,columnPedestals.length);
    const dummy=new T.Object3D();
    for(let i=0;i<columnPedestals.length;i++){
      const c=columnPedestals[i];
      dummy.position.set(c.x,c.y,c.z);
      dummy.rotation.set(0,0,0);
      dummy.scale.set(c.sx,c.sy,c.sz);
      dummy.updateMatrix();
      colIM.setMatrixAt(i,dummy.matrix);
    }
    colIM.computeBoundingBox();colIM.computeBoundingSphere();
    colIM.castShadow=!staticMap;colIM.receiveShadow=!staticMap;
    ctbG.add(colIM);
  }

  // 1d. Monumental Stockless Ship Anchor Display on Pier 8 Waterfront Forecourt (x1, clear of Wheel!)
  {
    const ax=-66.2,az=-28.2,ay=spec.deckY;
    // Stepped ripple-inspired granite display plinth & maritime bollards
    box(pier8G,m.seawall,ax,ay+.22,az,5.4,.44,4.2);
    box(pier8G,m.slab,ax,ay+.56,az,4.2,.28,3.2);
    box(pier8G,m.seawall,ax,ay+.84,az,3.2,.30,2.2);
    const anchorGeo=window.makeCentralFerryMaritimeAnchor(T);
    const anchorMesh=new T.Mesh(anchorGeo,m.anchorIron);
    anchorMesh.position.set(ax,ay+.98,az);
    anchorMesh.rotation.y=.35;
    anchorMesh.castShadow=!staticMap;anchorMesh.receiveShadow=!staticMap;
    pier8G.add(anchorMesh);
    for(const [dx,dz] of [[-2.3,-1.7],[2.3,-1.7],[-2.3,1.7],[2.3,1.7]]){
      cylAt(pier8G,m.railGreen,ax+dx,ay+.48,az+dz,.11,.92,cylThin);
      cylAt(pier8G,m.gold,ax+dx,ay+.98,az+dz,.13,.08,cylThin);
    }
  }

  // ── 2. ILLUMINATED 4-FACED ROMAN CLOCK DIALS WITH LIVE HONG KONG TIME HANDS ──
  const clockHands=[];
  {
    const dialTex=canvasTex(512,512,(c,w,h)=>{
      const cx=256,cy=256;
      const bg=c.createRadialGradient(cx,cy,20,cx,cy,240);
      bg.addColorStop(0,"#fffdf5");bg.addColorStop(.82,"#f5efdc");bg.addColorStop(1,"#d8d2be");
      c.fillStyle=bg;c.beginPath();c.arc(cx,cy,250,0,TAU);c.fill();
      c.strokeStyle="#2f4236";c.lineWidth=14;c.beginPath();c.arc(cx,cy,238,0,TAU);c.stroke();
      c.lineWidth=4;c.beginPath();c.arc(cx,cy,204,0,TAU);c.stroke();
      c.beginPath();c.arc(cx,cy,138,0,TAU);c.stroke();
      for(let i=0;i<60;i++){
        const a=i*TAU/60-PI*.5,r0=i%5===0?194:208,r1=230;
        c.lineWidth=i%5===0?6:2.5;
        c.beginPath();c.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);
        c.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);c.stroke();
      }
      const romans=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];
      c.fillStyle="#1d2822";c.font="700 40px Georgia, serif";c.textAlign="center";c.textBaseline="middle";
      for(let i=0;i<12;i++){
        const a=i*TAU/12-PI*.5;
        c.save();c.translate(cx+Math.cos(a)*168,cy+Math.sin(a)*168);c.rotate(a+PI*.5);
        c.fillText(romans[i],0,0);c.restore();
      }
    });
    const dialMat=new T.MeshStandardMaterial({map:dialTex,roughness:.45,emissive:"#ffefc0",emissiveMap:dialTex,emissiveIntensity:.35});
    const handMat=new T.MeshStandardMaterial({color:"#1a221e",roughness:.45,metalness:.4});
    const pavZc=-48.0,cy=spec.clockY;
    for(const [dx,dz,ry] of [[0,2.40,0],[0,-2.40,PI],[2.40,0,PI*.5],[-2.40,0,-PI*.5]]){
      // Moulded concentric sage-green circular bezel ring
      const bezel=new T.Mesh(new T.TorusGeometry(1.38,.18,10,32),m.sage);
      bezel.position.set(dx,cy,pavZc+dz);bezel.rotation.y=ry;ctbG.add(bezel);
      const face=new T.Mesh(new T.CircleGeometry(1.28,32),dialMat);
      face.position.set(dx*1.01,cy,pavZc+dz*1.01);face.rotation.y=ry;ctbG.add(face);
      const pivot=new T.Group();pivot.position.set(dx*1.03,cy,pavZc+dz*1.03);pivot.rotation.y=ry;ctbG.add(pivot);
      const hr=new T.Mesh(new T.BoxGeometry(.11,.74,.04),handMat);hr.position.y=.30;
      const mn=new T.Mesh(new T.BoxGeometry(.075,1.06,.04),handMat);mn.position.y=.46;
      const hp=new T.Group(),mp=new T.Group();hp.add(hr);mp.add(mn);pivot.add(hp,mp);
      const boss=new T.Mesh(new T.CylinderGeometry(.09,.09,.07,12),m.gold);boss.rotation.x=PI*.5;pivot.add(boss);
      clockHands.push({hp,mp,dialMat});
    }
  }
  function updateClock(){
    // Hong Kong Time (UTC+8); deterministic 10:10 default if desired, or live HK time
    const now=new Date(),hkMin=((now.getUTCHours()+8)%12)*60+now.getUTCMinutes();
    const hAng=-(hkMin/720)*TAU,mAng=-((hkMin%60)/60)*TAU;
    for(const {hp,mp} of clockHands){hp.rotation.z=hAng;mp.rotation.z=mAng;}
  }
  updateClock();

  // ── 3. PERMANENT EVIDENCE-BACKED BILINGUAL SIGNAGE (ZERO INVENTED SHOP NAMES!) ──
  function makeSign(p,w,h,x,y,z,rotY,paint,transparent=true){
    const W=Math.min(1024,Math.max(256,Math.round(w/h*180))),H=180;
    const tex=canvasTex(W,H,paint,false);
    const mat=new T.MeshBasicMaterial({map:tex,transparent,depthWrite:!transparent,alphaTest:transparent?.04:0});
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),mat);
    mesh.position.set(x,y,z);mesh.rotation.y=rotY;p.add(mesh);return mesh;
  }

  // 3a. CTB Central Pavilion North & South Crimson-Red Raised Lettering: 中 環 碼 頭 + curved CENTRAL PIERS / CENTRAL PIER (ref 04.jpg, 08.jpg)
  for(const [fz,ry,enText] of [[-36.74,0,"CENTRAL PIERS"],[-59.26,PI,"CENTRAL PIER"]]){
    // Straight top frieze Chinese characters cleanly below cornice (y = 12.82, zero overlap with arc!)
    makeSign(ctbG,8.0,.86,0,12.82,fz,ry,(c,w,h)=>{
      c.clearRect(0,0,w,h);
      c.fillStyle="#a82226";c.font="700 104px 'PingFang TC','Noto Serif TC',Georgia,serif";
      c.textAlign="center";c.textBaseline="middle";
      const chars=["中","環","碼","頭"];
      chars.forEach((ch,i)=>c.fillText(ch,w*(.16+i*.227),h*.52));
    });
    // Curved English lettering arcing cleanly ABOVE the 4.05 m arch rim and BELOW 中環碼頭 (y_crown = 11.98!)
    const arcTex=canvasTex(1024,512,(c,w,h)=>{
      c.clearRect(0,0,w,h);
      c.fillStyle="#a82226";c.font="700 66px 'Arial Narrow',Arial,sans-serif";
      c.textAlign="center";c.textBaseline="middle";
      const cx=w*.5,cy=h*.98,R=432,span=1.46;
      for(let i=0;i<enText.length;i++){
        const t=(i/(enText.length-1))-.5,a=-PI*.5+t*span;
        c.save();c.translate(cx+Math.cos(a)*R,cy+Math.sin(a)*R);c.rotate(a+PI*.5);
        c.fillText(enText[i],0,0);c.restore();
      }
    });
    const arcM=new T.Mesh(new T.PlaneGeometry(10.2,5.1),new T.MeshBasicMaterial({map:arcTex,transparent:true,depthWrite:false,alphaTest:.05}));
    arcM.position.set(0,9.85,fz+(ry===0?.08:-.08));arcM.rotation.y=ry;ctbG.add(arcM);
  }

  // 3b. Pier 7 North Harbour Pediment Curved Crimson Lettering: CENTRAL PIER (ref 19.jpg, 26.jpg)
  {
    const arcTex=canvasTex(1024,420,(c,w,h)=>{
      c.clearRect(0,0,w,h);c.fillStyle="#a82226";c.font="700 66px 'Arial Narrow',Arial,sans-serif";
      c.textAlign="center";c.textBaseline="middle";
      const str="CENTRAL PIER",cx=w*.5,cy=h*.98,R=355,span=1.42;
      for(let i=0;i<str.length;i++){
        const t=(i/(str.length-1))-.5,a=-PI*.5+t*span;
        c.save();c.translate(cx+Math.cos(a)*R,cy+Math.sin(a)*R);c.rotate(a+PI*.5);
        c.fillText(str[i],0,0);c.restore();
      }
    });
    const m7=new T.Mesh(new T.PlaneGeometry(8.8,3.6),new T.MeshBasicMaterial({map:arcTex,transparent:true,depthWrite:false,alphaTest:.05}));
    m7.position.set(spec.p7X,14.95,spec.pierZ1+.54);pier7G.add(m7);
  }

  // 3c. Pier 7 Entry Pillar & Concourse Gantry Signs (ref 10.jpg, 21.jpg, 22.jpg)
  {
    // Monumental white entry pillar on Pier 7 South Ground Entrance: 7 / STAR FERRY / 天星小輪 + Navy Upper Sign (clears L2 slab at y=6.0!)
    const px=spec.p7X+5.4,pz=-22.2;
    box(pier7G,m.warmWhite,px,spec.deckY+1.25,pz,2.1,2.5,.70);
    makeSign(pier7G,1.95,2.30,px,spec.deckY+1.22,pz-.38,PI,(c,w,h)=>{
      c.fillStyle="#f4f1e8";c.fillRect(0,0,w,h);
      c.fillStyle="#1f4739";c.textAlign="center";c.textBaseline="middle";
      c.font="700 84px Georgia, serif";c.fillText("7",w*.5,h*.28);
      c.font="600 22px Georgia, serif";c.fillText("STAR",w*.5,h*.57);
      c.fillText("FERRY",w*.5,h*.71);
      c.font="600 26px 'PingFang TC', serif";c.fillText("天星小輪",w*.5,h*.87);
    },false);
    // Navy blue directional header casing seated directly atop pillar: 往尖沙咀 (下層入口) To Tsim Sha Tsui (y = 5.10 .. 5.84)
    box(pier7G,m.museumBlue,px,spec.deckY+2.86,pz-.16,2.38,.74,.44);
    makeSign(pier7G,2.34,.70,px,spec.deckY+2.86,pz-.39,PI,(c,w,h)=>{
      c.fillStyle="#1c3572";c.fillRect(0,0,w,h);
      c.fillStyle="#f6f7fa";c.textAlign="left";c.textBaseline="middle";
      c.font="600 44px 'PingFang TC',sans-serif";c.fillText("往尖沙咀 (下層入口)",22,h*.34);
      c.font="600 32px Arial,sans-serif";c.fillText("To Tsim Sha Tsui (Lower Deck)",22,h*.74);
    },false);
    // Level 2 Concourse Overhead Gantry Banner (ref 10.jpg): backed steel box suspended under L3 slab soffit
    box(pier7G,m.railGreen,spec.p7X,spec.l2Y+2.36,-20.50,10.68,.98,.18);
    makeSign(pier7G,10.6,.92,spec.p7X,spec.l2Y+2.36,-20.61,PI,(c,w,h)=>{
      c.fillStyle="#1c3572";c.fillRect(0,0,w,h);
      c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
      c.font="700 50px 'PingFang TC',sans-serif";c.fillText("7 號中環碼頭  ·  往尖沙咀 (上層入口)",w*.5,h*.34);
      c.font="600 34px Arial,sans-serif";c.fillText("CENTRAL PIER NO. 7  ·  TO TSIM SHA TSUI (UPPER DECK)",w*.5,h*.74);
    },false);
    // Green Star Ferry heritage fascia sign flush-mounted onto CTB West Wing L2 slab beam (with solid backing casing!)
    box(ctbG,m.ferryGreen,spec.p7X,spec.l2Y-.06,-57.10,9.48,.96,.22);
    makeSign(ctbG,9.40,.90,spec.p7X,spec.l2Y-.06,-57.23,PI,(c,w,h)=>{
      c.fillStyle="#1d4d3c";c.fillRect(0,0,w,h);
      c.strokeStyle="#e5dfb8";c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);
      c.fillStyle="#f7f3e4";c.textAlign="center";c.textBaseline="middle";
      c.font="700 56px 'PingFang TC',serif";c.fillText("天星碼頭   STAR FERRY",w*.5,h*.38);
      c.font="600 34px Arial,sans-serif";c.fillText("7 號中環碼頭  CENTRAL PIER NO. 7",w*.5,h*.76);
    },false);
    // Classic Compass Rose terrazzo mosaic inlaid on Pier 7 Level 2 Concourse floor (ref 10.jpg!)
    const compassTex=canvasTex(512,512,(c,w,h)=>{
      const cx=256,cy=256;
      c.fillStyle="#d7dfd9";c.fillRect(0,0,w,h);
      c.strokeStyle="#c79e4a";c.lineWidth=16;c.beginPath();c.arc(cx,cy,224,0,TAU);c.stroke();
      c.lineWidth=10;c.beginPath();c.arc(cx,cy,142,0,TAU);c.stroke();
      c.fillStyle="#c79e4a";
      for(let i=0;i<8;i++){
        const a=i*PI*.25,len=i%2===0?210:125;
        c.beginPath();c.moveTo(cx,cy);
        c.lineTo(cx+Math.cos(a-.12)*38,cy+Math.sin(a-.12)*38);
        c.lineTo(cx+Math.cos(a)*len,cy+Math.sin(a)*len);
        c.lineTo(cx+Math.cos(a+.12)*38,cy+Math.sin(a+.12)*38);
        c.closePath();c.fill();
      }
    });
    const comp=new T.Mesh(new T.PlaneGeometry(7.2,7.2),new T.MeshStandardMaterial({map:compassTex,roughness:.72}));
    comp.rotation.x=-PI*.5;comp.position.set(spec.p7X,spec.l2Y+.075,-26.5);pier7G.add(comp);
  }

  // 3d. Pier 8 (Hong Kong Maritime Museum) Iconic Sailboat Crest & Bilingual Signage (ref 13.jpg, 17.jpg, 23.jpg, 24.jpg, 26.jpg)
  function paintHKMMLogo(c,cx,cy,r){
    c.fillStyle="#c4d9eb";c.beginPath();c.ellipse(cx,cy,r*1.12,r*.88,0,0,TAU);c.fill();
    c.strokeStyle="#295284";c.lineWidth=Math.max(3,r*.07);c.stroke();
    // Stylized 3 blue Chinese junk sails inside oval emblem
    c.fillStyle="#2462a6";
    for(const [ox,sh,sw] of [[-r*.42,r*.78,r*.32],[0,r*1.08,r*.40],[r*.42,r*.72,r*.30]]){
      c.beginPath();c.moveTo(cx+ox-sw*.4,cy+r*.32);
      c.quadraticCurveTo(cx+ox-sw*.1,cy-sh*.4,cx+ox+sw*.45,cy-sh*.62);
      c.quadraticCurveTo(cx+ox+sw*.55,cy+r*.05,cx+ox+sw*.25,cy+r*.32);
      c.closePath();c.fill();
    }
    // Wave hull stroke below sails
    c.fillStyle="#1a3b68";c.fillRect(cx-r*.72,cy+r*.36,r*1.44,r*.14);
  }
  // Pier 8 North Pediment Signage (ref 17.jpg, 24.jpg, 26.jpg)
  makeSign(pier8G,16.8,3.4,spec.p8X,14.50,spec.pierZ1+.54,0,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    paintHKMMLogo(c,w*.5,h*.28,h*.24);
    c.fillStyle="#1c242a";c.textAlign="center";c.textBaseline="middle";
    c.font="700 58px 'PingFang TC',sans-serif";c.fillText("香 港 海 事 博 物 館",w*.5,h*.67);
    c.font="700 30px Arial,sans-serif";c.fillText("HONG KONG MARITIME MUSEUM",w*.5,h*.90);
  });
  // Pier 8 East & West Central Side Gable Emblem + Bilingual Title (mounted cleanly proud of eaves cornice at +-14.52, zero slicing!)
  for(const side of [-1,1]){
    box(pier8G,m.museumGable,spec.p8X+side*(spec.pierW*.5+.96),12.65,spec.gableZ,.14,4.0,6.0);
    makeSign(pier8G,5.8,3.8,spec.p8X+side*(spec.pierW*.5+1.06),12.65,spec.gableZ,side>0?PI*.5:-PI*.5,(c,w,h)=>{
      c.clearRect(0,0,w,h);
      paintHKMMLogo(c,w*.5,h*.34,h*.28);
      c.fillStyle="#1f2830";c.textAlign="center";c.textBaseline="middle";
      c.font="700 32px 'PingFang TC',sans-serif";c.fillText("香港海事博物館",w*.5,h*.71);
      c.font="600 18px Arial,sans-serif";c.fillText("HONG KONG MARITIME MUSEUM",w*.5,h*.88);
    });
  }
  // Pier 8 South Link Bridge Fascia Sign & Backed CTB East Wing Street Sign (flush on L2 slab beam!)
  makeSign(pier8G,12.2,1.15,spec.p8X-7.15,spec.l2Y+.18,-29.2,-PI*.5,(c,w,h)=>{
    c.fillStyle="#dad9d2";c.fillRect(0,0,w,h);
    paintHKMMLogo(c,w*.48,h*.5,h*.36);
    c.fillStyle="#243a54";c.textBaseline="middle";
    c.textAlign="right";c.font="700 54px 'PingFang TC',sans-serif";c.fillText("香港海事博物館",w*.41,h*.52);
    c.textAlign="left";c.font="600 34px Arial,sans-serif";c.fillText("HONG KONG MARITIME MUSEUM",w*.55,h*.52);
  },false);
  box(ctbG,m.museumBlue,spec.p8X,spec.l2Y-.06,-57.10,9.48,.96,.22);
  makeSign(ctbG,9.40,.90,spec.p8X,spec.l2Y-.06,-57.23,PI,(c,w,h)=>{
    c.fillStyle="#1c446e";c.fillRect(0,0,w,h);
    c.strokeStyle="#c9dcf0";c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);
    c.fillStyle="#f4f8fc";c.textAlign="center";c.textBaseline="middle";
    c.font="700 54px 'PingFang TC',sans-serif";c.fillText("香港海事博物館  ·  8 號碼頭",w*.5,h*.38);
    c.font="600 30px Arial,sans-serif";c.fillText("HONG KONG MARITIME MUSEUM · CENTRAL PIER 8",w*.5,h*.76);
  },false);

  // ── 4. CURVED CANTILEVERED SWITCHBACK STAIRCASES AT SOUTH CORNERS OF PIER 7 & PIER 8 (ref 11.jpg, 14.jpg, 16.jpg, 21.jpg) ──
  // Flights zig-zag E-W between the Link Bridge/Pier South Entrance (cx + side*7.0) and the circular cantilevered half-landings (cx + side*14.65)!
  function addCornerStair(p,cx,side){
    const sx=cx+side*(spec.pierW*.5+1.15),sz=spec.pierZ0-1.6,inX=cx+side*7.0;
    // Cylindrical concrete spine column supporting the cantilevered circular half-landings & top landing
    cylAt(p,m.warmWhite,sx,(spec.deckY+spec.eaveY)*.5,sz,.36,spec.eaveY-spec.deckY);
    // Circular cantilevered half-landings (y=4.30 & y=7.70) + top L3 landing (y=9.40) tied solidly into pier corner!
    for(const ly of [4.30,7.70,spec.l3Y]){
      cylAt(p,m.cream,sx,ly-.16,sz,2.35,.32);
      for(let j=0;j<8;j++){
        const a0=-PI*.5+PI*j/8,a1=-PI*.5+PI*(j+1)/8;
        const p0=v(sx+side*Math.cos(a0)*2.20,ly,sz+Math.sin(a0)*2.20);
        const p1=v(sx+side*Math.cos(a1)*2.20,ly,sz+Math.sin(a1)*2.20);
        rail(p,p0,p1,1.06,m.railGreen,.95);
      }
    }
    // Solid L3 bridge apron linking the top circular landing cleanly back onto Pier 7/8 L3 deck (z = -20.7)
    box(p,m.cream,sx-side*1.0,spec.l3Y-.16,sz+1.2,2.4,.32,2.8);
    // Helper for sloped concrete stair flight + supported inclined handrail with vertical balusters (ZERO floating rails!)
    function stairRun(xA,yA,xB,yB,zRun){
      const a=v(xA,yA,zRun),b=v(xB,yB,zRun);
      beam(p,m.cream,a.clone().add(v(0,-.15,0)),b.clone().add(v(0,-.15,0)),.32,1.65);
      for(const dz of [-.78,.78]){
        const ra=v(xA,yA,zRun+dz),rb=v(xB,yB,zRun+dz);
        beam(p,m.railGreen,ra.clone().add(v(0,1.05,0)),rb.clone().add(v(0,1.05,0)),.06,.06);
        beam(p,m.railGreen,ra.clone().add(v(0,.52,0)),rb.clone().add(v(0,.52,0)),.035,.035);
        for(let s=0;s<=6;s++){
          const pt=ra.clone().lerp(rb,s/6);
          beam(p,m.railGreen,pt,pt.clone().add(v(0,1.05,0)),.04,.04);
        }
      }
    }
    // 4 continuous switchback runs: G/F promenade -> Mid1(4.3) -> L2 Link(6.0) -> Mid2(7.7) -> L3 Link/Pier(9.4)
    stairRun(inX,spec.deckY,sx,4.30,sz-1.05);
    stairRun(sx,4.30,inX,spec.l2Y,sz+.95);
    stairRun(inX,spec.l2Y,sx,7.70,sz-1.05);
    stairRun(sx,7.70,inX,spec.l3Y,sz+.95);
    // Grounded stairhead roof posts squarely INSIDE the r=2.35 m circular L3 landing (r=1.95 m!) + inner piers
    const cy=spec.eaveY-.15,cr=spec.eaveY+1.55;
    for(const [px,pz] of [
      [sx+side*1.45,sz-1.30],[sx+side*1.45,sz+1.30],
      [sx-side*1.45,sz-1.30],[sx-side*1.45,sz+1.30]
    ])cylAt(p,m.warmWhite,px,(spec.l3Y+cy)*.5,pz,.13,cy-spec.l3Y,cylThin);
    quad(p,m.roofTeal,v(sx-2.1,cy,sz-2.2),v(sx-2.1,cy,sz+2.2),v(sx,cr,sz+2.2),v(sx,cr,sz-2.2),2);
    quad(p,m.roofTeal,v(sx,cr,sz-2.2),v(sx,cr,sz+2.2),v(sx+2.1,cy,sz+2.2),v(sx+2.1,cy,sz-2.2),2);
  }
  addCornerStair(pier7G,spec.p7X,-1);
  addCornerStair(pier7G,spec.p7X,1);
  addCornerStair(pier8G,spec.p8X,-1);
  addCornerStair(pier8G,spec.p8X,1);

  // ── 5. PIER 7 ROOF GANTRY (GROUNDED TO ROOF TRACKS), CURVED NORTH WINDSCREENS, BOARDING GATES & PIER 8 SOLAR ARRAY ──
  // Pier 7 central steel roof-maintenance gantry trolley seated solidly on longitudinal roof rails at y=15.42 (ref 11.jpg, 12.jpg, 27.jpg)
  {
    const gx=spec.p7X,gz=spec.gableZ-3.2,yRail=15.42,yBot=17.22,yTop=17.92;
    // Longitudinal steel maintenance guide tracks seated on both roof slopes at dx=+-3.8 m
    for(const side of [-1,1]){
      const rx=gx+side*3.8;
      beam(pier7G,m.steel,v(rx,yRail,gz-5.5),v(rx,yRail,gz+5.5),.14,.14);
      // Grounded vertical A-frame gantry end legs descending cleanly from truss (17.92) straight onto rail (15.42)!
      for(const dz of [-.55,.55]){
        beam(pier7G,m.steel,v(rx,yRail,gz+dz),v(rx,yTop,gz+dz*.4),.11,.11);
      }
      // Cross brace & wheel bogie housing
      box(pier7G,m.steel,rx,yRail+.14,gz,.30,.24,1.35);
      beam(pier7G,m.steel,v(rx,yRail+.4,gz),v(rx-side*1.2,yBot,gz),.09,.09);
    }
    // Overhead bridge truss spanning cleanly above glazed clerestory apex (17.05 m)
    beam(pier7G,m.steel,v(gx-3.8,yBot,gz),v(gx+3.8,yBot,gz),.12,.12);
    beam(pier7G,m.steel,v(gx-3.8,yTop,gz),v(gx+3.8,yTop,gz),.10,.10);
    for(const u of [-3.8,-1.9,0,1.9,3.8])beam(pier7G,m.steel,v(gx+u,yBot,gz),v(gx+u,yTop,gz),.08,.08);
    // Curved clear glass windscreens wrapping the north-east/north-west observation corners of Pier 7 (ref 12.jpg, 19.jpg)
    for(const side of [-1,1])for(const ry of [spec.l2Y,spec.l3Y]){
      box(pier7G,m.glassClerestory,gx+side*12.8,ry+1.15,spec.pierZ1-4.8,.08,2.1,8.5);
    }
    // Star Ferry boarding gates & amber warning beacons inside Pier 7 central berth (ref 03.jpg)
    for(const dz of [-2.4,2.4]){
      box(pier7G,m.railGreen,gx-12.5,spec.deckY+.65,spec.gableZ+dz,.16,1.3,1.8);
      cylAt(pier7G,m.amberBeacon,gx-12.5,spec.deckY+1.45,spec.gableZ+dz,.11,.22,cylThin);
    }
  }
  // Pier 8 rooftop photovoltaic solar panel banks mounted cleanly ABOVE roof slope (y_roof=14.78 at |dx|=6.8 -> py=14.94, slope=0.214 rad, ref 18.jpg!)
  {
    const solarTex=canvasTex(256,256,(c,w,h)=>{
      c.fillStyle="#182a44";c.fillRect(0,0,w,h);
      c.strokeStyle="#88a6c4";c.lineWidth=4;
      for(let i=0;i<=4;i++){c.beginPath();c.moveTo(i*w/4,0);c.lineTo(i*w/4,h);c.stroke();}
      for(let j=0;j<=6;j++){c.beginPath();c.moveTo(0,j*h/6);c.lineTo(w,j*h/6);c.stroke();}
      c.strokeStyle="#d6e2ec";c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);
    });
    const solarPanelMat=new T.MeshStandardMaterial({color:"#264062",roughness:.24,metalness:.55,map:solarTex});
    for(const side of [-1,1]){
      const q=new T.Quaternion().setFromAxisAngle(v(0,0,1),-side*.214);
      for(let z=-12;z<=48;z+=6.6){
        const px=spec.p8X+side*6.8;
        // Aluminum mounting rack + photovoltaic panel sitting cleanly proud of teal roof (14.78 m)
        put(pier8G,cube,m.steel,px,14.84,z,4.8,.08,5.4,q);
        put(pier8G,cube,solarPanelMat,px,14.94,z,4.9,.09,5.5,q);
      }
    }
  }

  // ── 6. HANGING VINTAGE PENDANT GLOBE LAMPS, PROMENADE LAMP POSTS & HARBOURFRONT GARDEN TREES (hk.spray!) ──
  // Vintage hanging globe lamps beneath Pier 7 & CTB colonnades (ref 10.jpg!)
  for(const lz of [-36,-31,-26,-21,-10,2,14,28,42]){
    for(const lx of [spec.p7X-4.6,spec.p7X+4.6]){
      cylAt(pier7G,m.railGreen,lx,spec.l2Y+2.95,lz,.03,.75,cylThin);
      put(pier7G,ball,m.warmGlow,lx,spec.l2Y+2.52,lz,.20,.20,.20);
    }
  }
  for(let x=-54;x<=54;x+=9.0){
    if(Math.abs(x)<14)continue;
    for(const cz of [-39.9,-56.1]){
      cylAt(ctbG,m.railGreen,x,spec.l2Y-.55,cz,.03,.65,cylThin);
      put(ctbG,ball,m.warmGlow,x,spec.l2Y-.92,cz,.19,.19,.19);
    }
  }
  // Modern cantilevered promenade waterfront lamps & lifebuoys along central seawall (ref 11.jpg, 25.jpg)
  for(const lx of [-28,-14,0,14,28]){
    cylAt(promG,m.steel,lx,spec.deckY+2.2,-21.4,.07,4.4,cylThin);
    beam(promG,m.steel,v(lx,spec.deckY+4.3,-21.4),v(lx,spec.deckY+4.5,-22.6),.07,.07);
    box(promG,m.warmGlow,lx,spec.deckY+4.42,-22.6,.42,.12,.56);
    if(lx%28===0){
      const buoy=new T.Mesh(new T.TorusGeometry(.34,.09,8,14),m.crimson);
      buoy.position.set(lx+3.5,spec.deckY+.65,-20.78);promG.add(buoy);
    }
  }

  // Airy hk.spray() tropical palms & manicured waterfront cypress shrubs in the terraced CTB garden (ref 04.jpg, 11.jpg, 25.jpg)
  const sprayA=hk.spray(707,28),sprayB=hk.spray(808,26);
  function palmTree(x,y0,z,h){
    const lean=(rand()-.5)*.40;
    beam(promG,m.bark,v(x,y0,z),v(x+lean,y0+h,z+(rand()-.5)*.30),.18,.18,cylThin);
    const crown=v(x+lean,y0+h,z);
    for(let i=0;i<10;i++){
      const a=i*TAU/10+rand()*.25,r=2.1+rand()*.65;
      // Graceful arching royal/foxtail palm frond: rises upward then arches down
      const p1=crown.clone().add(v(Math.cos(a)*r*.48,.78,Math.sin(a)*r*.48));
      const p2=crown.clone().add(v(Math.cos(a)*r,-.45-rand()*.45,Math.sin(a)*r));
      beam(promG,m.foliage[0],crown,p1,.07,.09);
      beam(promG,m.foliage[1],p1,p2,.05,.07);
      put(promG,i%2?sprayA:sprayB,m.foliage[i%m.foliage.length],p1.x,p1.y,p1.z,.95,.62,.95,a);
      put(promG,i%2?sprayB:sprayA,m.foliage[(i+1)%m.foliage.length],p2.x,p2.y,p2.z,.85,.58,.85,a+.6);
    }
    hk.contact(promG,x,y0+.04,z,2.4,2.4,.28);
  }
  function gardenShrub(x,y0,z,h,w){
    put(promG,sprayA,m.foliage[0],x,y0+h*.42,z,w,h*.55,w,rand()*TAU);
    put(promG,sprayB,m.foliage[2],x,y0+h*.82,z,w*.68,h*.48,w*.68,rand()*TAU);
  }
  // Royal/foxtail palms flanking the Clock Tower Pavilion & promenade gardens (ref 04.jpg, 11.jpg, 26.jpg)
  for(const [px,pz,ph] of [
    [-16.2,-35.5,6.8],[-22.5,-35.8,6.2],[-29.0,-35.4,6.6],[-34.2,-34.8,5.9],
    [16.2,-35.5,6.8],[22.5,-35.8,6.3],[29.0,-35.4,6.5],[34.2,-34.8,6.0],
    [-10.8,-32.0,5.2],[10.8,-32.0,5.2]
  ])palmTree(px,spec.deckY+.84,pz,ph);
  // Conical cypress & lush foliage hedges along the stepped terraces (ref 04.jpg, 25.jpg)
  for(const [x0,x1] of [[-35,-16.5],[16.5,35]]){
    for(let x=x0;x<=x1;x+=3.2){
      gardenShrub(x,spec.deckY+.86,-29.8,2.1,1.15);
      gardenShrub(x+1.1,spec.deckY+.86,-32.5,1.5,1.35);
    }
  }
  for(const x of [-11.5,-7.5,-5.0,5.0,7.5,11.5])gardenShrub(x,spec.deckY+.80,-31.4,1.35,1.25);

  // ── 7. SINGLE-VIEWER VICTORIA HARBOUR WATER & SPARKLING NIGHT REFLECTIONS ──
  let waterMat=null;
  if(!staticMap){
    const waterTex=canvasTex(512,512,(c,w,h)=>{
      c.fillStyle="#2f5f6d";c.fillRect(0,0,w,h);
      for(let i=0;i<3600;i++){
        const x=rand()*w,y=rand()*h,len=4+rand()*18;
        c.fillStyle=i%3?"#1d414d48":"#9ad6da42";
        c.fillRect(x,y,len,1.2+rand()*1.8);
      }
    },true);
    waterMat=new T.MeshStandardMaterial({
      color:"#346874",roughness:.24,metalness:.36,map:waterTex,transparent:true,vertexColors:true,depthWrite:false
    });
    const nx=84,nz=64,pos=[],uv=[],col=[],idx=[];
    for(let iz=0;iz<=nz;iz++)for(let ix=0;ix<=nx;ix++){
      const sx=ix/nx,sz=iz/nz;
      const x=lerp(-112,114,sx),z=lerp(-22,118,sz);
      const y=spec.waterY+.04*Math.sin(x*.19)*Math.cos(z*.23);
      const fadeX=T.MathUtils.smoothstep(sx,0,.14)*(1-T.MathUtils.smoothstep(sx,.86,1));
      const fadeZ=1-T.MathUtils.smoothstep(sz,.76,1);
      pos.push(x,y,z);uv.push(x/16,z/16);col.push(.96,.99,1,fadeX*fadeZ*.94);
      const a=iz*(nx+1)+ix;
      // Counter-clockwise from above -> +Y upward normals so Victoria Harbour renders crisply!
      if(iz<nz&&ix<nx)idx.push(a,a+nx+2,a+1,a,a+nx+1,a+nx+2);
    }
    const wg=new T.BufferGeometry();
    wg.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    wg.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    wg.setAttribute("color",new T.Float32BufferAttribute(col,4));
    wg.setIndex(idx);wg.computeVertexNormals();
    const ocean=new T.Mesh(wg,waterMat);ocean.renderOrder=1;waterG.add(ocean);

    // Sparkling night water reflections (warm amber clock tower shimmer, emerald ferry reflections, cobalt museum glints!)
    const glintTex=canvasTex(768,512,(c,w,h)=>{
      c.clearRect(0,0,w,h);
      for(let i=0;i<3200;i++){
        const t=rand(),y=t*h,band=i%3;
        const cx=band===0?w*.50:band===1?w*.76:w*.24;
        const spread=(.14+.16*t)*w,x=cx+(rand()-.5)*spread;
        const falloff=(1-t)**1.25;
        c.fillStyle=band===0?"#ffd37a":band===1?"#6be6b0":"#6bb8ff";
        c.globalAlpha=rand()*falloff*.68;
        c.fillRect(x-6,y,6+rand()*20,1.4+rand()*2.2);
      }
    });
    const glints=new T.Mesh(new T.PlaneGeometry(150,96),new T.MeshBasicMaterial({
      map:glintTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,opacity:.86
    }));
    glints.rotation.x=-PI*.5;glints.position.set(0,spec.waterY+.07,40);glints.renderOrder=2;nightG.add(glints);

    // Warm architectural uplights on Clock Tower, Pier 7, Star Ferry & Pier 8 for sparkling night mode (ref 04.jpg!)
    const lightDefs=[
      ["#ffe2a6",780,48,0,18,-34],["#ffe2a6",720,46,0,18,-62],["#fff0c2",680,38,0,24,-48],
      ["#ffd68a",460,40,spec.p7X,9,18],["#ffd68a",380,36,spec.p7X,10,55],
      ["#ffe2a8",340,34,spec.ferryX,6.5,spec.ferryZ],["#90ccff",480,42,spec.p8X,10,18],
      ["#88c8ff",420,38,spec.p8X,11,55],["#ffd490",320,32,-34,7,-42],["#ffd490",320,32,34,7,-42]
    ];
    for(const [colHex,power,dist,lx,ly,lz] of lightDefs){
      const pl=new T.PointLight(colHex,power,dist,2);pl.position.set(lx,ly,lz);nightG.add(pl);
    }
  }

  return {
    tick:updateClock,
    setView(view,dark){
      for(const {dialMat} of clockHands)dialMat.emissiveIntensity=dark?1.35:.22;
      if(waterMat)waterMat.color.set(dark?"#122732":"#346874");
    }
  };
};
