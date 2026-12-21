// 利東街近景與單體細部 · Close-up & viewer details (loaded ONLY in mapExterior & viewer, NEVER in distant "map")
// Mounts all 5 Blender 5.2.6 LTS sculpted assets (ltaLamp, ltaLantern, ltaBaluster, ltaBench, ltaCouple)
// identically in mapExterior & viewer, plus the crimson-and-gold LEE TUNG AVENUE ceremonial archway,
// giant crimson 囍 sculpture, official HK street plaques, photo-verified tenant signs, arched residential portal,
// lotus-pod benches, overhead catenary lantern cables, and magical night fairy-light tree illumination.
window.ltaDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,box,tube,beam,edge,oval,body,base}=kit;
  const {
    creamStone,paleTrim,kerbStone,darkIron,bronzeDark,bronzeGold,
    woodWarm,crimsonLacquer,lampBulb,lanternRedMat,lanternGoldMat,
    fairyLightMat,uplightMat
  }=ctx;

  // Reusable Blender 5.2.6 geometries (attached directly to Mesh/InstancedMesh for hybrid.mjs verification!)
  const lampGeo=window.ltaLamp(T);
  const lanternGeo=window.ltaLantern(T);
  const balusterGeo=window.ltaBaluster(T);
  const benchGeo=window.ltaBench(T);
  const coupleGeo=window.ltaCouple(T);

  const emissiveSigns=[];
  const nightOnlyMeshes=[];

  function signMat(w,h,paint,glow=false){
    const tex=hk.canvas(w,h,paint);
    if(glow){
      const m=new T.MeshStandardMaterial({map:tex,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:0.42,roughness:0.36,metalness:0.06});
      emissiveSigns.push(m);
      return m;
    }
    return new T.MeshStandardMaterial({map:tex,roughness:0.48,metalness:0.06});
  }
  function addSign(grp,w,h,x,y,z,rotY,texW,texH,paint,glow=false,depth=0.07){
    const m=signMat(texW,texH,paint,glow);
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,depth),m);
    mesh.position.set(x,y,z);
    mesh.rotation.y=rotY;
    grp.add(mesh);
    return mesh;
  }

  function addInstances(grp,geo,material,list){
    if(!list.length) return null;
    const im=new T.InstancedMesh(geo,material,list.length);
    const dummy=new T.Object3D();
    list.forEach((it,i)=>{
      dummy.position.set(it.pos[0],it.pos[1],it.pos[2]);
      dummy.rotation.set(it.rotX||0,it.rotY||0,it.rotZ||0);
      const s=it.scale??1;
      if(Array.isArray(s)) dummy.scale.set(s[0],s[1],s[2]);
      else dummy.scale.set(s,s,s);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    });
    im.instanceMatrix.needsUpdate=true;
    grp.add(im);
    return im;
  }

  function build(boulevardTrees,northAng){
    const cosN=Math.cos(northAng),sinN=Math.sin(northAng);
    // Point along northern leg centerline [4.68,-35.63] -> [-17.9,-73.2]
    const nPt=(t,side=0)=>{
      const bx=4.68+(-17.9-4.68)*t,bz=-35.63+(-73.2-(-35.63))*t;
      return [bx+side*cosN,bz-side*sinN];
    };
    // Exact northern leg wall edge frames (guaranteed flush with actual podium walls!)
    const nEastEdge=edge([-5.38,-63.91],[9.07,-40.11]);   // outward +t points into boulevard (-SW)
    const nWestEdge=edge([-2.26,-40.05],[-21.22,-71.21]); // outward +t points into boulevard (+NE)
    const jNorthEdge=edge([-21.22,-71.21],[-33.95,-63.51]); // outward +t points NNW onto Johnston Rd!

    // =========================================================================
    // 1. BLENDER ASSET 1: 5.2 m HERITAGE GAS-STYLE STREETLAMPS (ltaLamp × 20)
    // =========================================================================
    const lampSpecs=[
      {pos:[1.65,0.08,68.2],rotY:0},
      {pos:[7.65,0.08,64.0],rotY:0},
      {pos:[1.65,0.08,56.0],rotY:0},
      {pos:[7.65,0.08,50.5],rotY:0},
      {pos:[1.65,0.08,43.5],rotY:0},
      {pos:[7.65,0.08,38.0],rotY:0},
      {pos:[1.65,0.08,30.5],rotY:0},
      {pos:[6.25,0.08,21.5],rotY:0},
      {pos:[6.15,0.08,9.0],rotY:0},
      {pos:[6.10,0.08,-3.5],rotY:0},
      {pos:[6.05,0.08,-16.0],rotY:0},
      {pos:[-3.15,0.08,16.4],rotY:pi/2},
      {pos:[-4.55,0.08,-1.5],rotY:pi/2},
      {pos:[-1.25,0.08,-19.5],rotY:0},
      {pos:[5.85,0.08,-29.5],rotY:0},
      {pos:[...nPt(0.16,3.20)].reduce((_,__,___,a)=>[a[0],0.08,a[1]]),rotY:northAng},
      {pos:[...nPt(0.38,-3.35)].reduce((_,__,___,a)=>[a[0],0.08,a[1]]),rotY:northAng},
      {pos:[...nPt(0.54,3.15)].reduce((_,__,___,a)=>[a[0],0.08,a[1]]),rotY:northAng},
      {pos:[...nPt(0.74,-3.35)].reduce((_,__,___,a)=>[a[0],0.08,a[1]]),rotY:northAng},
      {pos:[...nPt(0.84,2.95)].reduce((_,__,___,a)=>[a[0],0.08,a[1]]),rotY:northAng},
    ];
    addInstances(base,lampGeo,darkIron,lampSpecs);
    for(const sp of lampSpecs){
      oval(base,lampBulb,sp.pos[0],sp.pos[1]+4.56,sp.pos[2],0.12,0.18,0.12);
    }

    // =========================================================================
    // 2. BLENDER ASSET 2: RIBBED RED & GOLD PALACE LANTERN CANOPY (ltaLantern × 182)
    // =========================================================================
    const redLanterns=[];
    const goldLanterns=[];
    // 2A. Southern straight boulevard overhead catenary strands (18 rows × 5 = 90 lanterns!)
    for(let r=0;r<18;r++){
      const z=65.0-r*5.4;
      const xL=(z>22.5||z<-11.5)?0.85:-0.4;
      const xR=(z>30.5)?8.45:6.85;
      beam(base,darkIron,[xL,7.85,z],[xR,7.85,z],0.022);
      for(let k=0;k<5;k++){
        const f=(k+0.5)/5;
        const x=xL+(xR-xL)*f;
        const sag=0.55*(1-Math.pow(2*f-1,2));
        const y=7.60-sag;
        ((r+k)%3===1?goldLanterns:redLanterns).push({pos:[x,y,z],rotY:(r*0.4+k*0.7),scale:1.10});
      }
    }
    // 2B. Northern angled leg overhead catenary strands (8 rows × 6 = 48 lanterns — dense lantern sea!)
    for(let r=0;r<8;r++){
      const t=0.06+r*0.092;
      const pL=nPt(t,-4.1),pR=nPt(t,3.9);
      beam(base,darkIron,[pL[0],7.85,pL[1]],[pR[0],7.85,pR[1]],0.022);
      for(let k=0;k<6;k++){
        const f=(k+0.5)/6;
        const x=pL[0]+(pR[0]-pL[0])*f,z=pL[1]+(pR[1]-pL[1])*f;
        const sag=0.58*(1-Math.pow(2*f-1,2));
        ((r+k)%2===0?goldLanterns:redLanterns).push({pos:[x,7.60-sag,z],rotY:northAng+k*0.5,scale:1.12});
      }
    }
    // 2C. Festive red mini-lantern strands dangling from 11 boulevard streetlamp cross-arms (44 lanterns!)
    for(let idx=0;idx<11;idx++){
      const sp=lampSpecs[idx+1];
      if(!sp) continue;
      const cR=Math.cos(sp.rotY),sR=Math.sin(sp.rotY);
      for(const side of [-0.36,0.36]){
        const lx=sp.pos[0]+side*cR,lz=sp.pos[2]-side*sR;
        beam(base,darkIron,[lx,sp.pos[1]+3.90,lz],[lx,sp.pos[1]+2.85,lz],0.014);
        redLanterns.push({pos:[lx,sp.pos[1]+3.52,lz],rotY:sp.rotY,scale:0.54});
        redLanterns.push({pos:[lx,sp.pos[1]+2.96,lz],rotY:sp.rotY+0.5,scale:0.54});
      }
    }
    addInstances(base,lanternGeo,lanternRedMat,redLanterns);
    addInstances(base,lanternGeo,lanternGoldMat,goldLanterns);

    // =========================================================================
    // 3. BLENDER ASSET 3: NEOCLASSICAL STONE BALUSTERS (ltaBaluster × 116)
    // =========================================================================
    const balSpecs=[];
    const addBalRow=(x0,z0,x1,z1,y,count,rotY=0)=>{
      for(let i=0;i<count;i++){
        const f=(i+0.5)/count;
        balSpecs.push({pos:[x0+(x1-x0)*f,y,z0+(z1-z0)*f],rotY});
      }
    };
    // Cooshti Central Piazza 1/F recessed arched balcony balustrade (10, 11, 12!)
    addBalRow(-9.9,-10.52,-5.3,-10.62,4.98,12,0);
    // QRE West Corner (Vincenzo Capuano) 1/F & 2/F stone balustrades (proud t=0.72!)
    addBalRow(1.16,57.2,1.24,67.8,5.08,24,pi/2);
    addBalRow(1.10,57.2,1.18,67.8,9.44,24,pi/2);
    addBalRow(-8.9,72.76,-3.5,72.68,5.08,12,0);
    addBalRow(-8.9,72.70,-3.5,72.62,9.44,12,0);
    // KING Bakery ochre 1/F stone balustrade (27!)
    addBalRow(0.96,34.8,1.04,44.2,5.08,18,pi/2);
    // Central Piazza East sage-mint shophouse 1/F stone balustrade (36!)
    addBalRow(6.28,-4.2,6.34,4.6,5.08,14,pi/2);
    addInstances(body,balusterGeo,paleTrim,balSpecs);

    // =========================================================================
    // 4. BLENDER ASSET 4: EUROPEAN SLATTED IRON BOULEVARD BENCHES (ltaBench × 12)
    // =========================================================================
    const benchSpecs=[
      {pos:[1.72,0.08,60.5],rotY:pi/2},
      {pos:[7.55,0.08,54.5],rotY:-pi/2},
      {pos:[1.72,0.08,47.5],rotY:pi/2},
      {pos:[7.55,0.08,41.5],rotY:-pi/2},
      {pos:[1.72,0.08,34.5],rotY:pi/2},
      {pos:[6.20,0.08,11.5],rotY:-pi/2},
      {pos:[6.15,0.08,-0.5],rotY:-pi/2},
      {pos:[-4.55,0.08,12.5],rotY:pi/2},
      {pos:[-4.55,0.08,3.2],rotY:pi/2},
      {pos:[14.2,0.08,26.8],rotY:pi},
      {pos:[...nPt(0.32,-3.25)].reduce((_,__,___,a)=>[a[0],0.08,a[1]]),rotY:northAng+pi/2},
      {pos:[...nPt(0.62,3.05)].reduce((_,__,___,a)=>[a[0],0.08,a[1]]),rotY:northAng-pi/2},
    ];
    addInstances(base,benchGeo,darkIron,benchSpecs);

    // =========================================================================
    // 5. BLENDER ASSET 5: ROSANNA LI 'JOYOUS ENCOUNTER (喜相逢)' SCULPTURES (ltaCouple × 2)
    // =========================================================================
    // Paint multi-tone ceramic glaze vertex colors directly onto coupleGeo (matching 05_sculpture.jpg & 06_2023_01.jpg):
    // stone plinth, cream shoes, dark trousers, auspicious crimson & gold-brocade robes, warm ivory faces, dark hair!
    {
      const pos=coupleGeo.attributes.position,cnt=pos.count;
      const cols=new Float32Array(cnt*3);
      const col=new T.Color();
      for(let i=0;i<cnt;i++){
        const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
        if(y<0.06){
          col.setHex(0x9a948c); // subtle stone base plinth
        } else if(x<0){
          // Groom (left, u=-0.44): cream shoes, espresso trousers, crimson Mandarin jacket w/ gold cuffs, ivory face, dark hair
          if(y<0.16) col.setHex(0xe0d5c0);
          else if(y<0.55) col.setHex(0x3b2c25);
          else if(y<1.24) col.setHex(z>0.18&&y>0.70&&y<0.90?0xd8b86a:0xc42c28);
          else if(y<1.52) col.setHex(0xead7ba);
          else col.setHex(0x362a26);
        } else {
          // Bride (right, u=+0.44): crimson wedding kwa & pleated skirt, gold-brocade sleeves/collar, ivory face, dark chignon
          if(y<1.18){
            const isSleeve=(Math.abs(x-0.44)>0.22&&y>0.72&&y<1.08)||(z>0.17&&y>0.68&&y<0.88)||(y>1.12);
            col.setHex(isSleeve?0xd8b86a:0xc42c28);
          } else if(y<1.445) col.setHex(0xead7ba);
          else col.setHex(0x362a26);
        }
        cols[i*3]=col.r;cols[i*3+1]=col.g;cols[i*3+2]=col.b;
      }
      coupleGeo.setAttribute("color",new T.BufferAttribute(cols,3));
    }
    const ceramicGlaze=mat(0xffffff,.38,.10,{vertexColors:true});
    addInstances(base,coupleGeo,ceramicGlaze,[
      {pos:[1.35,0.08,70.2],rotY:0.35,scale:1.05},                // QRE entrance corner (06!)
      {pos:[-13.8,0.08,-68.8],rotY:northAng+pi-0.25,scale:1.05},  // Johnston Rd gateway (07!)
    ]);

    // =========================================================================
    // 6. CEREMONIAL CRIMSON & GOLD 'LEE TUNG AVENUE 利東街' ARCHWAY (03, 38!)
    // =========================================================================
    {
      const pL=nPt(0.30,-3.65),pR=nPt(0.30,3.45);
      const ax=(pL[0]+pR[0])/2,az=(pL[1]+pR[1])/2;
      const span=Math.hypot(pR[0]-pL[0],pR[1]-pL[1]);
      const archG=new T.Group();
      archG.position.set(ax,0.08,az);
      archG.rotation.y=northAng;
      base.add(archG);
      for(const s of [-1,1]){
        const px=s*(span/2);
        box(archG,crimsonLacquer,px,3.35,0,0.46,6.7,0.46);
        box(archG,darkIron,px,0.22,0,0.58,0.44,0.58);
        box(archG,crimsonLacquer,px,5.85,0,0.92,0.28,0.58);
        box(archG,crimsonLacquer,px,6.52,0,0.74,0.32,0.58);
      }
      box(archG,crimsonLacquer,0,5.58,0,span+1.25,0.34,0.42);
      box(archG,crimsonLacquer,0,6.62,0,span+0.85,0.34,0.42);
      box(archG,bronzeGold,0,6.10,0,span-0.55,0.74,0.14);
      for(let i=-2;i<=2;i++) box(archG,crimsonLacquer,i*1.12,6.10,0,0.14,0.78,0.22);
      for(const side of [-1,1]){
        addSign(archG,3.85,1.18,0,4.78,side*0.09,side>0?0:pi,640,200,(c,W,H)=>{
          c.fillStyle="#9b1922";c.fillRect(0,0,W,H);
          c.strokeStyle="#e8c35a";c.lineWidth=7;c.strokeRect(10,10,W-20,H-20);
          c.lineWidth=3;c.strokeRect(20,20,W-40,H-40);
          for(const [cx,cy] of [[10,10],[W-42,10],[10,H-42],[W-42,H-42]]) c.strokeRect(cx,cy,32,32);
          c.fillStyle="#f7de8a";c.textAlign="center";c.textBaseline="middle";
          c.font="700 44px Georgia,'Times New Roman',serif";
          c.fillText("LEE TUNG AVENUE",W/2,H*0.38);
          c.font="700 46px 'Noto Serif TC','Songti TC',serif";
          c.fillText("利 東 街",W/2,H*0.74);
        },true,0.06);
      }
    }

    // =========================================================================
    // 7. GIANT CRIMSON SCULPTURAL '囍' (DOUBLE HAPPINESS) LANDMARK AT JOHNSTON RD (07!)
    // =========================================================================
    {
      const gX=new T.Group();
      gX.position.set(-16.8,0.10,-70.4);
      gX.rotation.y=northAng+pi;
      base.add(gX);
      box(gX,kerbStone,0,0.12,0,2.4,0.24,0.75);
      for(const sx of [-0.58,0.58]){
        box(gX,crimsonLacquer,sx,2.15,0,0.18,1.55,0.26);
        for(const [hy,hw] of [[2.72,0.88],[2.32,0.68],[1.92,0.96],[1.32,0.96],[0.96,0.78],[0.48,0.78]]){
          box(gX,crimsonLacquer,sx,hy,0,hw,0.18,0.26);
        }
        for(const s2 of [-0.30,0.30]){
          box(gX,crimsonLacquer,sx+s2,1.62,0,0.16,0.52,0.26);
          box(gX,crimsonLacquer,sx+s2,0.72,0,0.16,0.54,0.26);
        }
      }
      box(gX,crimsonLacquer,0,1.92,0,0.42,0.18,0.26);
      box(gX,crimsonLacquer,0,1.32,0,0.42,0.18,0.26);
    }

    // =========================================================================
    // 8. MONUMENTAL ARCHED RESIDENTIAL LOBBY PORTAL & BRONZE LATTICE SCREEN (01, 13, 31!)
    // =========================================================================
    {
      const [lx,ly,lz]=nWestEdge.pt(2.0,0.08,0.26);
      const lob=new T.Group();
      lob.position.set(lx,ly,lz);
      lob.rotation.y=nWestEdge.r;
      body.add(lob);
      box(lob,creamStone,-2.2,4.4,0.12,0.78,8.8,0.44);
      box(lob,creamStone,2.2,4.4,0.12,0.78,8.8,0.44);
      box(lob,creamStone,0,4.85,0.16,5.1,1.15,0.48);
      tube(lob,paleTrim,0,4.85,0.42,0.42,0.08,0.42,16);
      box(lob,bronzeDark,0,7.0,0.04,3.6,2.8,0.16);
      for(let i=-3;i<=3;i++){
        beam(lob,bronzeGold,[i*0.42,5.6,0.15],[i*0.42+0.9,8.4,0.15],0.04);
        beam(lob,bronzeGold,[i*0.42+0.9,5.6,0.15],[i*0.42,8.4,0.15],0.04);
      }
      for(const s of [-1,1]) box(lob,bronzeDark,s*1.58,1.85,0.28,0.12,3.4,0.90);
    }

    // =========================================================================
    // 9. TWIN SCULPTED BRONZE & SILVER LOTUS-POD BENCHES AT SPRING GARDEN PASSAGE (37!)
    // =========================================================================
    const bronzePod=metal(0x4b382c,.45),silverPod=metal(0xaeb6bc,.58);
    tube(base,bronzePod,10.2,0.32,20.8,0.92,0.52,0.56,14);
    tube(base,silverPod,11.6,0.30,22.2,0.88,0.48,0.52,14);

    // =========================================================================
    // 10. PERMANENT STREET PLAQUES, DIRECTORY TOTEMS & PHOTO-VERIFIED TENANT SIGNAGE
    // =========================================================================
    addSign(base,1.18,0.54,9.2,2.55,69.52,0,256,128,(c,W,H)=>{
      c.fillStyle="#f4f2ec";c.fillRect(0,0,W,H);
      c.strokeStyle="#222";c.lineWidth=6;c.strokeRect(5,5,W-10,H-10);
      c.fillStyle="#181a1c";c.textAlign="center";c.textBaseline="middle";
      c.font="700 32px 'Noto Sans TC',sans-serif";c.fillText("皇后大道東",W/2,H*0.26);
      c.font="700 30px sans-serif";c.fillText("200",W/2,H*0.54);
      c.font="700 20px sans-serif";c.fillText("QUEEN'S ROAD EAST",W/2,H*0.80);
    },false,0.05);

    {
      const [jx,jy,jz]=jNorthEdge.pt(-4.6,2.85,2.22);
      addSign(base,1.25,0.54,jx,jy,jz,jNorthEdge.r,256,128,(c,W,H)=>{
        c.fillStyle="#f4f2ec";c.fillRect(0,0,W,H);
        c.strokeStyle="#222";c.lineWidth=6;c.strokeRect(5,5,W-10,H-10);
        c.fillStyle="#181a1c";c.textAlign="center";c.textBaseline="middle";
        c.font="700 34px 'Noto Sans TC',sans-serif";c.fillText("莊士敦道",W/2,H*0.34);
        c.font="700 22px sans-serif";c.fillText("JOHNSTON ROAD",W/2,H*0.74);
      },false,0.05);
    }

    // Official Maroon 'LEE TUNG AVE 利東街' Directory Totems at QRE, Piazza & Johnston Rd (20!)
    for(const [tx,tz,rot] of [[1.55,66.2,0.15],[-4.65,14.2,pi/2],[-14.6,-66.5,northAng+pi]]){
      box(base,bronzeDark,tx,1.18,tz,0.78,2.24,0.22,rot);
      box(base,bronzeGold,tx,2.32,tz,0.82,0.08,0.26,rot);
      addSign(base,0.70,2.08,tx+Math.sin(rot)*0.12,1.18,tz+Math.cos(rot)*0.12,rot,192,512,(c,W,H)=>{
        c.fillStyle="#6c2320";c.fillRect(0,0,W,H);
        c.strokeStyle="#efe6d2";c.lineWidth=4;
        c.strokeRect(14,18,W-28,44);c.strokeRect(46,62,W-92,54);
        c.fillStyle="#f5efe2";c.textAlign="center";c.textBaseline="middle";
        c.font="700 18px sans-serif";c.fillText("L E E   T U N G   A V E",W/2,40);
        c.font="700 32px 'Noto Serif TC',serif";c.fillText("利 東 街",W/2,90);
        c.font="600 16px sans-serif";c.fillText("DIRECTORY 商舖指南",W/2,150);
        c.fillStyle="#8a3d38";
        for(let row=0;row<11;row++) c.fillRect(16,184+row*26,W-32,16);
      },true,0.03);
    }

    // Central Piazza Basement Arcade & MTR Exit D Header Fascia (28, 29!)
    addSign(base,4.95,0.68,-8.4,3.88,12.28,0,512,96,(c,W,H)=>{
      c.fillStyle="#24272c";c.fillRect(0,0,W,H);
      c.fillStyle="#f6f4ee";c.textAlign="center";c.textBaseline="middle";
      c.font="700 28px 'Noto Sans TC',sans-serif";c.fillText("↓ 地庫商場 BASEMENT ARCADE",W/2,H*0.34);
      c.font="700 24px 'Noto Sans TC',sans-serif";c.fillText("港鐵站 MTR STATION  Exit D",W/2,H*0.72);
    },true,0.06);

    // Spring Garden Lane / Amoy Street Directional Plaque on 永華日常 corner (37!)
    addSign(base,1.15,0.68,7.6,2.15,18.45,0,256,144,(c,W,H)=>{
      c.fillStyle="#e8e2d4";c.fillRect(0,0,W,H);
      c.strokeStyle="#5c6c46";c.lineWidth=8;c.strokeRect(4,4,W-8,H-8);
      c.fillStyle="#2a3222";c.textAlign="left";c.textBaseline="middle";
      c.font="700 22px 'Noto Sans TC',sans-serif";c.fillText("← 廈門街 AMOY ST",18,H*0.36);
      c.fillText("春園街 SPRING GARDEN →",18,H*0.72);
    },false,0.04);

    // Photo-Verified Permanent Tenant Shopfront Fascias (proud t=+0.34 flush on dark fascia backing!)
    const paintFascia=(bg,fg,line1,line2="",accent=null)=>(c,W,H)=>{
      c.fillStyle=bg;c.fillRect(0,0,W,H);
      if(accent){c.strokeStyle=accent;c.lineWidth=6;c.strokeRect(8,8,W-16,H-16);}
      c.fillStyle=fg;c.textAlign="center";c.textBaseline="middle";
      if(line2){
        c.font="700 48px Georgia,'Noto Serif TC',serif";c.fillText(line1,W/2,H*0.38,W-32);
        c.font="600 28px 'Noto Sans TC',sans-serif";c.fillText(line2,W/2,H*0.74,W-32);
      } else {
        c.font="700 54px Georgia,'Noto Sans TC',serif";c.fillText(line1,W/2,H*0.52,W-32);
      }
    };

    // West-South Podium (+X face facing boulevard: rotY = +pi/2, proud of fascia backing!)
    addSign(base,4.6,0.72,-6.2,4.24,72.52,0,512,96,paintFascia("#286e70","#f3ddb0","Vincenzo Capuano","WORLD PIZZA CHAMPION"),true);
    addSign(base,3.8,0.68,0.88,4.24,62.5,pi/2,448,96,paintFascia("#64181e","#f5d68a","金 滿 庭","MODERN CHINA RESTAURANT","#d4a84c"),true);
    addSign(base,3.6,0.68,0.78,4.24,50.8,pi/2,448,96,paintFascia("#f3ede2","#3a251c","山 手 作","SHAN SHAU JOK"),true);
    addSign(base,4.2,0.76,0.68,4.24,39.5,pi/2,512,104,paintFascia("#15717e","#ffd646","蛋撻王餅店","KING Bakery","#ffd646"),true);
    addSign(base,4.2,0.76,0.58,4.24,28.5,pi/2,512,104,paintFascia("#4a2d1d","#f2c95e","PASSIONE","Panetteria · Pasticceria","#c99b3c"),true);
    // PASSIONE signature brown canvas café awning & al fresco cafe tables (23_passione.jpg!)
    box(base,woodWarm,1.25,3.45,28.5,1.55,0.08,8.4);
    for(const tz of [26.2,28.5,30.8]){
      box(base,darkIron,1.72,0.74,tz,0.76,0.06,0.76);
      tube(base,darkIron,1.72,0.38,tz,0.04,0.72,0.04,6);
    }

    // East-South Podium (-X face facing boulevard: rotY = -pi/2)
    addSign(base,4.2,0.76,8.26,4.24,64.2,-pi/2,512,104,paintFascia("#1b2636","#f7eed8","The Baker &","The Bottleman"),true);
    addSign(base,4.0,0.72,8.40,4.24,54.6,-pi/2,448,96,paintFascia("#1e1b18","#f5dc98","金子半之助","TEMPURA TENDON","#c59b46"),true);
    addSign(base,4.0,0.72,8.52,4.24,45.0,-pi/2,448,96,paintFascia("#4a3a26","#f5ecd6","VIVIENNE TAM"),true);
    addSign(base,4.2,0.74,8.66,4.24,35.4,-pi/2,512,104,paintFascia("#6e532b","#ffffff","GRACE & FAVOUR","小生有禮"),true);

    // East-North Podium (-X face facing Central Piazza: rotY = -pi/2)
    addSign(base,4.2,0.74,6.70,4.24,11.8,-pi/2,512,104,paintFascia("#282622","#f7f4ec","永 華 日 常","WING WAH ALLDAY"),true);
    addSign(base,3.6,0.68,6.60,4.24,0.2,-pi/2,448,96,paintFascia("#2c3832","#f0d8a0","les Halles","BOULANGERIE"),true);
    addSign(base,3.6,0.68,6.54,4.24,-10.2,-pi/2,448,96,paintFascia("#34241e","#f5e4c0","Bistro Seoul"),true);

    // Central Piazza North Pavilion (Cooshti: 10, 11, 12!)
    addSign(base,4.2,0.72,-7.6,4.24,-10.68,0,448,96,paintFascia("#2c2420","#f4d896","Cooshti"),true);

    // Northern NNW Leg Signs — mounted FLUSH onto nEastEdge & nWestEdge fascia backing (t=0.33, ZERO gap!)
    const addEdgeSign=(ed,u,w,h,bg,fg,l1,l2="",awningMat=null)=>{
      const [sx,sy,sz]=ed.pt(u,4.24,0.33);
      addSign(base,w,h,sx,sy,sz,ed.r,448,96,paintFascia(bg,fg,l1,l2),true);
      if(awningMat){
        ed.panel(base,awningMat,u,3.55,0.85,w+0.3,0.12,1.25);
      }
    };
    const benefitPink=mat(0xd84672,.76,.02);
    // nEastEdge runs 27.8 m from Johnston corner (u=-13.9) to bend (u=+13.9):
    addEdgeSign(nEastEdge,-10.2,3.4,0.70,"#d84672","#ffffff","benefit","SAN FRANCISCO",benefitPink);
    addEdgeSign(nEastEdge,-5.2,3.2,0.68,"#f6f2eb","#262426","PANDORA");
    addEdgeSign(nEastEdge,0.2,3.4,0.68,"#1e2228","#e8f6ff","logitech");
    addEdgeSign(nEastEdge,5.4,3.4,0.68,"#242424","#f2d896","CASKELLS");
    addEdgeSign(nEastEdge,10.2,3.2,0.68,"#181818","#ffffff","らくらく","RAKURAKU RAMEN");

    // nWestEdge runs 36.5 m from bend (u=-18.2) to Johnston corner (u=+18.2):
    addEdgeSign(nWestEdge,-11.0,3.2,0.68,"#2b2420","#f6ecd8","Silk.");
    addEdgeSign(nWestEdge,11.0,4.2,0.74,"#231f1c","#f2dfb2","LE PAIN QUOTIDIEN","Bakery & Restaurant");

    // DAN RYAN'S CHICAGO GRILL glowing marquee inside Tower 1 Johnston Road colonnade portal (07, 30!)
    {
      const [dx,dy,dz]=jNorthEdge.pt(0,4.22,0.44);
      addSign(base,5.8,1.08,dx,dy,dz,jNorthEdge.r,640,128,(c,W,H)=>{
        c.fillStyle="#163c2b";c.fillRect(0,0,W,H);
        c.strokeStyle="#d6b462";c.lineWidth=5;c.strokeRect(6,6,W-12,H-12);
        c.fillStyle="#fff7d6";c.textAlign="center";c.textBaseline="middle";
        c.font="700 44px Georgia,serif";c.fillText("DAN RYAN'S",W/2,H*0.38);
        c.font="700 28px sans-serif";c.fillText("★ CHICAGO GRILL ★",W/2,H*0.74);
      },true,0.12);
    }

    // =========================================================================
    // 11. MAGICAL NIGHT FAIRY-LIGHT TREE GARLANDS & SKY-BRIDGE LIGHT CURTAINS (19, 24!)
    // =========================================================================
    const fairyGroup=new T.Group();
    fairyGroup.name="lee-tung-ave_night_fairy_lights";
    const beadGeo=new T.OctahedronGeometry(0.068,0);
    const beadMats=[];
    for(const [tx,tz,th] of boulevardTrees){
      for(let i=0;i<22;i++){
        const a=i*1.18;
        const h=0.55+i*(th*0.040);
        const r=i<10?0.18:0.34+(i-10)*0.17;
        beadMats.push([tx+Math.cos(a)*r,h,tz+Math.sin(a)*r]);
      }
    }
    // Warm golden fairy-light curtain strands draped beneath the Piazza & Northern sky-bridges (19_bridge_night_2015.jpg!)
    for(let z=-9.5;z<=21.5;z+=2.2){
      for(const dy of [10.95,10.55,10.15]) beadMats.push([-5.75,dy,z]);
    }
    for(let i=0;i<8;i++){
      const f=(i+0.5)/8;
      const bx=-2.1+(6.9-(-2.1))*f,bz=-31.4+(-25.6-(-31.4))*f;
      for(const dy of [11.15,10.75,10.35]) beadMats.push([bx,dy,bz]);
    }
    const fairyIM=new T.InstancedMesh(beadGeo,fairyLightMat,beadMats.length);
    const dObj=new T.Object3D();
    beadMats.forEach(([x,y,z],i)=>{
      dObj.position.set(x,y,z);dObj.updateMatrix();fairyIM.setMatrixAt(i,dObj.matrix);
    });
    fairyIM.instanceMatrix.needsUpdate=true;
    fairyGroup.add(fairyIM);
    fairyGroup.visible=false;
    base.add(fairyGroup);
    nightOnlyMeshes.push(fairyGroup);

    for(let z=64;z>=-24;z-=8.0){
      for(const ux of [0.85,8.35]){
        if(z<22&&z>-11&&ux<2) continue;
        box(base,uplightMat,ux,0.12,z,0.22,0.03,0.22);
      }
    }

    return {
      setNight(isNight){
        for(const sm of emissiveSigns) sm.emissiveIntensity=isNight?1.45:0.42;
        for(const nObj of nightOnlyMeshes) nObj.visible=isNight;
      }
    };
  }

  return {build};
};
