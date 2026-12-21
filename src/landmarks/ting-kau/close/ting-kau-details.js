// Close-up architectural fittings, Route 3 motorway furniture, reclaimed ship-impact protection island,
// Ting Kau / Tsing Yi headlands, Rambler Channel water & dramatic nighttime illumination for Ting Kau Bridge.
// Loaded on demand for mapExterior and viewer only (never downloaded for distant map).
window.buildTingKauDetails=kit=>{
  const {
    T,hk,spec,deckY,stayRecords,
    deck,cables,shores,water,lights,traffic,
    m,mat,v,pi,mix,clamp,cylGeo,box,beam,face,inst,addMesh
  }=kit;

  const rng=hk.rng(19980505);
  const labelMat=(lines,w,h,bg="#1f5440",ink="#f2f5eb")=>{
    const tex=hk.canvas(512,Math.max(96,Math.round(512*h/w)),(g,W,H)=>{
      g.fillStyle=bg;g.fillRect(0,0,W,H);
      g.strokeStyle="#e5ede6";g.lineWidth=6;g.strokeRect(8,8,W-16,H-16);
      g.fillStyle=ink;g.textAlign="center";g.textBaseline="middle";
      g.font=`650 ${Math.floor(H*.55/lines.length)}px "PingFang TC", Arial, sans-serif`;
      lines.forEach((s,i)=>g.fillText(s,W*.5,H*(i+.53)/lines.length,W*.9));
    });
    tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;
    return new T.MeshBasicMaterial({map:tex,polygonOffset:true,polygonOffsetFactor:-2});
  };

  // Materials unique to close-up, shores & night illumination
  const mD={
    stripe:mat("#eaebe2",.86),
    damperWhite:mat("#f1f3ef",.36,{metalness:.26}),
    collarGrey:mat("#adb5bc",.38,{metalness:.58}),
    postWhite:mat("#e8ece9",.42,{metalness:.22}),
    cableWire:mat("#b8c1c6",.36,{metalness:.60}),
    tealTrim:mat("#1f7465",.52,{metalness:.26}),
    gantry:mat("#a4adb3",.46,{metalness:.52}),
    matrixBox:mat("#2b3136",.58,{metalness:.42}),
    lampPole:mat("#b6bfc5",.38,{metalness:.62}),
    lampHead:mat("#fff3d4",.38,{emissive:"#ffdf9a",emissiveIntensity:.62}),
    // Night architectural emitters
    nightWarm:new T.MeshBasicMaterial({color:"#ffe8b0"}),
    nightGold:new T.MeshBasicMaterial({color:"#ffd078"}),
    nightWhite:new T.MeshBasicMaterial({color:"#f5f9ff"}),
    nightBeacon:new T.MeshBasicMaterial({color:"#ff3424"}),
    nightNavGreen:new T.MeshBasicMaterial({color:"#36f082"}),
    // Reclaimed ship-impact island & coastal shores (Ref: Ting Kau Bridge 2.jpg & 2020.jpg)
    riprap:mat("#7b7870",.96),
    rockSlope:mat("#6b6a61",.96),
    islandGround:mat("#566647",.95),
    hillGreen:mat("#495e3d",.96),
    hillDark:mat("#3b4f33",.96),
    foliage:["#3d5434","#4a623c","#546b42","#35492e"].map(c=>mat(c,.95)),
    trunk:mat("#5a4a3c",.94),
    beachSand:mat("#b6a788",.94),
    jettyConc:mat("#8c8f8a",.92),
    // HK Route 3 heavy freight & passenger vehicles
    cars:["#dcdcd6","#5d6772","#849093","#a84a3c","#38434e","#c8b87d"].map(c=>mat(c,.44,{metalness:.28})),
    taxiRed:mat("#b83328",.42,{metalness:.26}),
    taxiRoof:mat("#d9dbd6",.48,{metalness:.20}),
    busRed:mat("#b22d26",.46,{metalness:.22}),
    busGold:mat("#caa866",.48,{metalness:.22}),
    container:["#9f3c31","#2d577c","#376a4f","#ba7c36","#c6b89e"].map(c=>mat(c,.72,{metalness:.22})),
    carGlass:mat("#2b3840",.22,{metalness:.42}),
    headlight:mat("#fff6dc",.35,{emissive:"#ffeab4",emissiveIntensity:1.1}),
    taillight:mat("#c92d22",.40,{emissive:"#ff2b1c",emissiveIntensity:1.2})
  };
  hk.satin(mD.lampPole,.32);
  hk.satin(mD.collarGrey,.38);

  // ---- 1. Stay-Cable White Hydraulic Damper Sleeves & Inner Teal Trim (Ref: Ting Kau Bridge 201811.jpg) ----
  for(const st of stayRecords){
    const dirVec=st.p0.clone().sub(st.p1).normalize();
    const bootTop=st.p1.clone().addScaledVector(dirVec,st.isLong?5.2:3.2);
    const collarTop=st.p1.clone().addScaledVector(dirVec,1.1);
    beam(cables,mD.damperWhite,st.p1,bootTop,st.isLong?.26:.19,st.isLong?.26:.19,cylGeo);
    beam(cables,mD.collarGrey,st.p1,collarTop,st.isLong?.34:.26,st.isLong?.34:.26,cylGeo);
  }

  // ---- 2. Signature White Box-Post & 4-Wire Highway Parapets + Secondary Under-Deck Floor Beams ----
  // Ref: File:Ting Kau Bridge 201811.jpg & File:Ting Kau Bridge 3.jpg!
  // Crisp white rectangular stanchion post blocks every 4.5 m with 4 silver horizontal tension cables,
  // plus continuous teal-green inner baffle strips & secondary steel floor cross-beams every 4.5 m.
  const stepRail=18.0;
  for(let x=spec.tkEnd;x<spec.tyEnd-.5;x+=stepRail){
    const xb=Math.min(x+stepRail,spec.tyEnd),ya=deckY(x),yb=deckY(xb);
    for(const s of [-1,1]){
      // Route 3 continuous shoulder/edge lines & 3-lane dashed lane markings (each deck |z| = 3.25..19.65 m)
      for(const lz of [3.55,16.45,19.35]){
        face(deck,mD.stripe,[
          v(x,ya+.032,s*(lz-.09)),v(xb,yb+.032,s*(lz-.09)),
          v(xb,yb+.032,s*(lz+.09)),v(x,ya+.032,s*(lz+.09))
        ],null,s>0);
      }
      for(const lz of [7.85,12.15]){
        const xm=mix(x,xb,.44),ym=deckY(xm);
        face(deck,mD.stripe,[
          v(x+.4,ya+.032,s*(lz-.08)),v(xm,ym+.032,s*(lz-.08)),
          v(xm,ym+.032,s*(lz+.08)),v(x+.4,ya+.032,s*(lz+.08))
        ],null,s>0);
      }
      // Subtle teal-green longitudinal inner gap shelf trim (clearly visible in ref-2018.jpg!)
      beam(deck,mD.tealTrim,v(x,ya-.18,s*2.92),v(xb,yb-.18,s*2.92),.52,.12);

      // 4 horizontal tension barrier rails along inner (|z|=2.74) & outer (|z|=20.14) deck edges
      for(const rz of [2.74,20.14]){
        for(const h of [.36,.64,.92,1.18]){
          beam(deck,mD.cableWire,v(x,ya+h,s*rz),v(xb,yb+h,s*rz),.05,.05);
        }
        // Signature crisp white vertical rectangular parapet post housings every 4.5 m!
        for(let px=x;px<xb-.1;px+=4.5){
          const py=deckY(px);
          box(deck,mD.postWhite,px,py+.66,s*rz,.36,1.32,.26);
        }
      }
      // Secondary under-deck transverse steel floor beams every 9.0 m (visible beneath yellow girder in ref-pylon-rigging.jpg)
      for(let bx=x+4.5;bx<xb;bx+=9.0){
        box(deck,m.tealSoffit,bx,deckY(bx)-1.32,s*11.45,.28,.82,17.2);
      }
    }
  }

  // Tall white vertical-slat wind/pedestrian safety barriers flanking the central gap near each tower (ref: ref-traffic.jpg)
  for(const t of spec.towers){
    for(let dx=-36;dx<=36;dx+=4.5){
      const x=t.x+dx,y=deckY(x);
      for(const s of [-1,1]){
        box(deck,mD.postWhite,x,y+1.15,s*2.82,4.2,.10,.08);
        box(deck,mD.postWhite,x,y+1.82,s*2.82,4.2,.10,.08);
        box(deck,mD.postWhite,x,y+1.15,s*2.82,.14,1.45,.14);
      }
    }
  }

  // ---- 3. Inner-Edge Slender Straight-Arm Highway Street Lamps (Ref: ref-2018.jpg & ref-approach-08.jpg) ----
  const lampXs=[];
  for(let x=spec.tkEnd+24;x<=spec.tyEnd-24;x+=36){
    if(spec.towers.some(t=>Math.abs(x-t.x)<15)) continue;
    lampXs.push(x);
    const y=deckY(x);
    for(const s of [-1,1]){
      const z0=s*2.96,zOut=s*6.40;
      box(deck,m.verge,x,y+.22,z0,.42,.44,.42);
      beam(deck,mD.lampPole,v(x,y+.40,z0),v(x,y+10.8,z0),.10,.10,cylGeo);
      beam(deck,mD.lampPole,v(x,y+10.72,z0),v(x,y+10.82,zOut),.07,.07,cylGeo);
      box(deck,mD.lampPole,x,y+10.86,zOut,.42,.15,.85);
      box(deck,mD.lampHead,x,y+10.75,zOut,.36,.07,.74);
    }
  }

  // ---- 4. Route 3 Overhead Directional Sign & Lane-Control Matrix Gantries (Ref: ref-2018.jpg & ref-pylon-rigging.jpg) ----
  const gantries=[
    {x:-435, nb:["大欖隧道 · 屯門","Tai Lam Tunnel · Tuen Mun"], sb:["青衣 · 機場 · 九龍","Tsing Yi · Airport · Kowloon"]},
    {x:32,   nb:["屯門 · 元朗","Tuen Mun · Yuen Long"],       sb:["青衣 · 機場","Tsing Yi · Airport"]},
    {x:430,  nb:["汀九 · 大欖隧道","Ting Kau · Tai Lam Tunnel"], sb:["九龍 · 葵涌","Kowloon · Kwai Chung"]}
  ];
  for(const gt of gantries){
    const y=deckY(gt.x);
    for(const s of [-1,1]){
      // Portal legs straddling each 17.7 m carriageway (|z| = 2.95 & 19.95 m)
      beam(deck,mD.gantry,v(gt.x,y,s*2.95),v(gt.x,y+8.2,s*2.95),.28,.28);
      beam(deck,mD.gantry,v(gt.x,y,s*19.95),v(gt.x,y+8.2,s*19.95),.28,.28);
      beam(deck,mD.gantry,v(gt.x,y+7.6,s*2.95),v(gt.x,y+7.6,s*19.95),.32,.40);
      beam(deck,mD.gantry,v(gt.x,y+6.7,s*2.95),v(gt.x,y+6.7,s*19.95),.20,.24);
      const signZ=s*11.45;
      box(deck,m.darkMetal,gt.x,y+7.65,signZ,.34,2.1,9.0);
      const board=new T.Mesh(new T.PlaneGeometry(8.7,1.9),labelMat(s>0?gt.nb:gt.sb,8.7,1.9));
      board.position.set(gt.x+(s>0?.20:-.20),y+7.65,signZ);
      board.rotation.y=s>0?pi/2:-pi/2;
      deck.add(board);
      // 3 variable lane-control signal housings underneath cross-truss
      for(const lz of [6.0,10.3,14.6]) box(deck,mD.matrixBox,gt.x,y+6.35,s*lz,.44,.75,.72);
    }
  }

  // ---- 5. Central Reclaimed Ship-Impact Island & Organic Ting Kau / Tsing Yi Headlands (Viewer only) ----
  // Helper: natural multi-lobe coastal woodland tree cluster (no uniform toy spheres!)
  const crownGeo=new T.IcosahedronGeometry(1,1);
  function addTree(tx,ty,tz,h){
    beam(shores,mD.trunk,v(tx,ty-1.8,tz),v(tx,ty+h*.52,tz),h*.055,h*.055,cylGeo);
    const lobes=4+Math.floor(rng()*3);
    for(let l=0;l<lobes;l++){
      const a=l/lobes*2*pi+rng()*.6,r=h*(.16+rng()*.18);
      const cx=tx+Math.cos(a)*r,cz=tz+Math.sin(a)*r,cy=ty+h*(.56+rng()*.32);
      const sx=h*(.26+rng()*.14),sy=h*(.20+rng()*.12),sz=h*(.26+rng()*.14);
      inst(shores,mD.foliage[Math.floor(rng()*mD.foliage.length)],crownGeo,v(cx,cy,cz),v(sx,sy,sz),rng()*pi);
    }
  }
  // Helper: sculpted organic rounded coastal peninsula headland mesh (smooth curved waterline, no rectangular corners!)
  function buildPeninsula(cx,zHalf,rxInland,rxSea,seaDir,maxH,towerFlat){
    // Polar-radial organic mound (rings from peak out to feathered shoreline at y = -0.25 m)
    const rings=10,segs=32;
    const grid=[];
    for(let ir=0;ir<=rings;ir++){
      const t=ir/rings; // 0 = center ridge, 1 = submerged shoreline skirt
      const row=[];
      for(let is=0;is<segs;is++){
        const a=is/segs*2*pi;
        const ca=Math.cos(a),sa=Math.sin(a);
        // Stretch inland vs seaward smoothly + organic headland lobe undulation
        const rx=(ca*seaDir>0)?rxSea:rxInland;
        const lobe=1.0+0.09*Math.sin(a*3+cx*.02)+0.06*Math.cos(a*2-cx*.01);
        const x=cx+ca*rx*t*lobe;
        const z=sa*zHalf*t*lobe;
        // Higher toward the inland abutment/viaduct side, gently sloping down toward Rambler Channel
        const inlandBias=clamp(0.5-0.5*ca*seaDir,0,1);
        const profile=t<1?Math.pow(1-t*t,.75):0;
        let y=t===1?-0.25:(profile*(mix(maxH*.38,maxH,inlandBias)+1.6*Math.sin(x*.04+z*.05)));
        if(towerFlat&&t<1){
          const d=Math.hypot((x-towerFlat.x)/24,z/18);
          if(d<1.15) y=mix(towerFlat.y,y,clamp((d-.60)/.55,0,1));
        }
        row.push(v(x,y,z));
      }
      grid.push(row);
    }
    for(let ir=0;ir<rings;ir++){
      for(let is=0;is<segs;is++){
        const j=(is+1)%segs;
        const a=grid[ir][is],b=grid[ir][j],c=grid[ir+1][j],d=grid[ir+1][is];
        const yAvg=(a.y+b.y+c.y+d.y)*.25;
        const paint=yAvg<2.4?mD.rockSlope:(yAvg>15?mD.hillDark:mD.hillGreen);
        // Outward-upward winding for CCW polar rings expanding outward:
        face(shores,paint,[a,b,c,d],null,false);
      }
    }
    return (x,z)=>{
      // Exact surface elevation matching the polar mesh formula above (smooth ca, lobe & undulation!)
      const dx=x-cx,rx=(dx*seaDir>0)?rxSea:rxInland;
      const a=Math.atan2(z/zHalf,dx/rx),ca=Math.cos(a);
      const lobe=1.0+0.09*Math.sin(a*3+cx*.02)+0.06*Math.cos(a*2-cx*.01);
      const t=Math.hypot(dx/rx,z/zHalf)/lobe;
      if(t>=.86) return 0;
      const inlandBias=clamp(0.5-0.5*ca*seaDir,0,1);
      let y=Math.pow(1-t*t,.75)*(mix(maxH*.38,maxH,inlandBias)+1.6*Math.sin(x*.04+z*.05));
      if(towerFlat){
        const d=Math.hypot((x-towerFlat.x)/24,z/18);
        if(d<1.15) y=mix(towerFlat.y,y,clamp((d-.60)/.55,0,1));
      }
      return y;
    };
  }

  // 5a. Central Tower Reclaimed Ship-Impact Protection Island (x = -13.5 m, OSM way 157175881: ~82 m X x ~116 m Z!)
  {
    const cx=spec.mainTower;
    const islGeo=new T.CylinderGeometry(1,1.15,4.1,32);
    inst(shores,mD.riprap,islGeo,v(cx,1.95,0),v(37.5,1,54.5));
    const capGeo=new T.CylinderGeometry(.92,.96,.52,32);
    inst(shores,mD.islandGround,capGeo,v(cx,4.15,0),v(36.0,1,52.5));
    box(shores,mD.jettyConc,cx,4.48,0,22,.22,18);
    box(shores,m.concrete,cx+12.5,5.55,14.5,5.2,2.1,3.6);
    box(shores,mD.jettyConc,cx+4.0,1.45,-58.5,7.2,2.9,14.0);
    for(let i=0;i<60;i++){
      const a=i/60*2*pi;
      const rx=41.5*Math.cos(a)+(rng()-.5)*2.0,rz=60.0*Math.sin(a)+(rng()-.5)*2.0;
      const sz=2.1+rng()*1.7,sy=1.0+rng()*1.1;
      box(shores,mD.riprap,cx+rx,sy*.5,rz,sz,sy,sz*.88,rng()*pi);
    }
    for(const [tx,tz,h] of [[-15,24,7.2],[-10,33,6.0],[13,27,7.8],[17,-25,6.8],[-12,-30,6.5],[9,-38,5.6],[19,15,6.2]]){
      addTree(cx+tx,4.35,tz,h);
    }
    hk.contact(shores,cx,4.62,0,20,14,.38);
  }

  // 5b. Ting Kau Organic Rocky Headland Cape & Coastal Slope (x = -368..-626 m)
  {
    const tkSurf=buildPeninsula(-512,72,116,138,+1,25.5,{x:spec.tkTower,y:6.2});
    // Coastal stone armor boulders along the curved Ting Kau seawall tip
    for(let i=0;i<24;i++){
      const a=-pi*.42+(i/23)*pi*.84;
      const rx=-512+132*Math.cos(a),rz=68*Math.sin(a);
      const sz=2.4+rng()*1.8,sy=1.1+rng()*1.2;
      box(shores,mD.riprap,rx,sy*.5,rz,sz,sy,sz*.9,rng()*pi);
    }
    for(let i=0;i<42;i++){
      const tx=-608+rng()*218,tz=(rng()-.5)*112;
      if(Math.abs(tx-spec.tkTower)<17&&Math.abs(tz)<14) continue;
      if(Math.abs(tx-spec.tkEnd)<13&&Math.abs(tz)<22) continue;
      const ty=tkSurf(tx,tz);
      if(ty<3.0) continue;
      addTree(tx,ty-.6,tz,6.2+rng()*5.2);
    }
    hk.contact(shores,spec.tkTower,6.25,0,18,12,.38);
  }

  // 5c. Tsing Yi NW Organic Steep Vegetated Coastal Headland (x = +468..+632 m)
  {
    const tySurf=buildPeninsula(560,74,78,94,-1,41.0,null);
    for(let i=0;i<20;i++){
      const a=pi*.58+(i/19)*pi*.84;
      const rx=560+90*Math.cos(a),rz=70*Math.sin(a);
      const sz=2.4+rng()*1.8,sy=1.1+rng()*1.2;
      box(shores,mD.riprap,rx,sy*.5,rz,sz,sy,sz*.9,rng()*pi);
    }
    for(let i=0;i<38;i++){
      const tx=484+rng()*138,tz=(rng()-.5)*114;
      if(tx>574&&Math.abs(tz)<26) continue;
      const ty=tySurf(tx,tz);
      if(ty<3.5) continue;
      addTree(tx,ty-.6,tz,6.5+rng()*5.4);
    }
  }

  // ---- 6. Realistic Hong Kong Route 3 Traffic (Container Freight, KMB Buses, HK Red Taxis, Cars) ----
  // HK Left-Hand Traffic: +Z (SW) carriageway moves -X (toward Ting Kau / Tai Lam Tunnel);
  // -Z (NE) carriageway moves +X (toward Tsing Yi / Kowloon).
  for(const s of [-1,1]){
    const travel=-s;
    for(let i=0;i<22;i++){
      const x=-555+i*51+(rng()-.5)*22;
      const lane=Math.floor(rng()*3);
      const z=s*(5.7+lane*4.3);
      const y=deckY(x)+.03;
      const roll=rng();
      if(roll<.24){
        // Heavy container truck (Route 3 port freight corridor!)
        const cCol=mD.container[Math.floor(rng()*mD.container.length)];
        box(traffic,mD.cars[0],x+travel*4.2,y+1.45,z,2.5,2.4,2.35);
        box(traffic,mD.carGlass,x+travel*5.48,y+1.85,z,.08,.85,2.1);
        box(traffic,cCol,x-travel*1.8,y+1.95,z,9.4,2.7,2.42);
        box(traffic,mD.matrixBox,x-travel*.5,y+.48,z,11.4,.55,2.2);
      }else if(roll<.38){
        // Hong Kong double-decker KMB/Citybus
        const bMat=rng()<.5?mD.busRed:mD.busGold;
        box(traffic,bMat,x,y+2.15,z,11.6,4.0,2.48);
        box(traffic,mD.carGlass,x,y+3.0,z,11.0,.95,2.52);
        box(traffic,mD.carGlass,x,y+1.4,z,10.6,.85,2.52);
      }else if(roll<.52){
        // HK urban red taxi with silver roof
        box(traffic,mD.taxiRed,x,y+.56,z,4.5,.74,1.76);
        box(traffic,mD.taxiRoof,x-travel*.2,y+1.16,z,2.4,.52,1.58);
        box(traffic,mD.carGlass,x-travel*.2,y+1.12,z,2.5,.42,1.52);
      }else{
        const col=mD.cars[Math.floor(rng()*mD.cars.length)];
        box(traffic,col,x,y+.54,z,4.4,.72,1.82);
        box(traffic,mD.carGlass,x-travel*.25,y+1.12,z,2.3,.52,1.58);
      }
      box(traffic,mD.headlight,x+travel*2.35,y+.58,z,.08,.18,1.3);
      box(traffic,mD.taillight,x-travel*2.35,y+.58,z,.08,.18,1.3);
    }
  }

  // ---- 7. Rambler Channel Water Shader (Viewer only: emerald-teal daytime ripples + warm gold/white night reflections!) ----
  const seaMat=new T.ShaderMaterial({
    uniforms:{night:{value:0}},transparent:true,depthWrite:false,
    vertexShader:`
      varying vec2 coord;
      void main(){
        coord=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }
    `,
    fragmentShader:`
      varying vec2 coord;
      uniform float night;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.0),f.x),f.y);
      }
      void main(){
        vec2 p=coord;
        float swell=noise(p*vec2(0.0045,0.0065));
        float wave=noise(p*vec2(0.020,0.22)+vec2(noise(p*0.075)*1.3));
        float crest=smoothstep(0.56,0.95,wave*0.72+noise(p*vec2(0.14,0.52))*0.28);
        vec3 day=mix(vec3(0.036,0.115,0.135),vec3(0.082,0.205,0.225),swell*0.76);
        day+=vec3(0.030,0.048,0.052)*crest;
        // Night harbor water with shimmering triple-tower golden-white floodlight reflections & deck ribbon!
        float ripple=noise(p*vec2(0.09,0.42))*(0.42+crest*0.58);
        vec3 late=vec3(0.014,0.028,0.056)+crest*vec3(0.008,0.014,0.028);
        float tRefl=(exp(-abs(p.x+461.5)/26.0)+exp(-abs(p.x+13.5)/32.0)+exp(-abs(p.x-461.5)/26.0))*exp(-abs(p.y)/240.0);
        float dRefl=exp(-abs(p.y)/40.0)*(1.0-smoothstep(540.0,635.0,abs(p.x)));
        late+=tRefl*(0.24+0.68*ripple)*vec3(0.54,0.43,0.20);
        late+=dRefl*(0.15+0.44*ripple)*vec3(0.44,0.28,0.09);
        float fade=(1.0-smoothstep(740.0,1080.0,abs(p.x)))*(1.0-smoothstep(290.0,510.0,abs(p.y)));
        gl_FragColor=vec4(mix(day,late,night),fade*0.97);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
  const waterMesh=addMesh(water,seaMat,new T.PlaneGeometry(2200,1050),false);
  waterMesh.rotation.x=-pi/2;
  waterMesh.position.y=.04;
  waterMesh.renderOrder=-1;

  // ---- 8. Dramatic Architectural Night Illumination (Triple Towers, Golden Heads, Cross-Struts, Nav Lights & Highway Ribbon) ----
  const glowPos=[],glowCol=[],glowSize=[];
  function glow(x,y,z,hex,size){
    const c=new T.Color(hex);
    glowPos.push(x,y,z);glowCol.push(c.r,c.g,c.b);glowSize.push(size);
  }
  const addLight=(x,y,z,col,power,dist)=>{
    const pl=new T.PointLight(col,power,dist,1.88);
    pl.position.set(x,y,z);lights.add(pl);
  };

  for(const t of spec.towers){
    const yDeck=deckY(t.x),ySoffit=yDeck-spec.deckDepth;
    const mastH=t.key==="ty"?1.05:1.65;
    // 1) Pinpoint red aviation warning beacon atop each tower finial
    box(lights,mD.nightBeacon,t.x,t.topY+mastH+.18,0,.48,.28,.48);
    glow(t.x,t.topY+mastH+.22,0,"#ff3b28",9.5);

    // 2) Balanced architectural champagne-gold & warm-white uplighting washing each concrete monoleg & golden head
    for(const sz of [-1,1]){
      addLight(t.x,yDeck-20,sz*18,"#ffd688",2100,98);
      addLight(t.x,mix(yDeck,t.headBot,.52),sz*16,"#ffe9be",2800,115);
      addLight(t.x,mix(t.headBot,t.topY,.52),sz*12,"#ffcb5e",3400,105);
      // Soft crisp-white architectural accents illuminating the white horizontal cross-strut wings & wingtips!
      addLight(t.x,ySoffit-6.5,sz*19,"#e6f0ff",1650,62);
      glow(t.x,ySoffit-0.8,sz*24.8,"#fff0cc",6.5);
    }
    for(const sx of [-1,1]){
      addLight(t.x+sx*13,mix(yDeck,t.headBot,.45),0,"#ffeac2",2400,108);
      addLight(t.x+sx*10,mix(t.headBot,t.topY,.55),0,"#ffc852",2800,98);
      // Crisp luminous accent strip along the yellow cable-head corners
      const pBot=v(t.x+sx*2.92,t.headBot+1.5,0),pTop=v(t.x+sx*2.62,t.topY-1.5,0);
      beam(lights,mD.nightWarm,pBot,pTop,.18,.18);
    }
    glow(t.x,t.topY-8,0,"#ffd268",18.0);
    glow(t.x,t.topY-17,0,"#ffe6aa",13.0);
  }

  // 3) Warm amber highway streetlamp ribbon & golden edge-girder grazing glow along the full 1,177 m deck
  for(const x of lampXs){
    const y=deckY(x);
    for(const s of [-1,1]){
      box(lights,mD.nightGold,x,y+10.72,s*6.40,.52,.20,.88);
      glow(x,y+10.7,s*6.40,"#ffd482",6.2);
    }
  }
  for(let x=spec.tkEnd+14;x<=spec.tyEnd-14;x+=18){
    const y=deckY(x);
    for(const s of [-1,1]){
      box(lights,mD.nightGold,x,y-.92,s*20.48,1.5,.24,.14);
      glow(x,y-.90,s*20.52,"#ffc862",4.4);
    }
  }

  // 4) Official Marine Department Rambler Channel navigation markers beneath both main spans (Ref: OSM seamark:light)
  // Iso White at mid-channel of both 448 m & 475 m main spans, flanked by Green & Red lateral underpass limit markers!
  for(const [cx,spanHalf] of [[-237.5,110],[224.0,120]]){
    const yC=deckY(cx)-spec.deckDepth-.45;
    for(const s of [-1,1]){
      box(lights,mD.nightWhite,cx,yC,s*20.3,.7,.7,.5);
      glow(cx,yC,s*20.5,"#ffffff",7.0);
      box(lights,mD.nightNavGreen,cx-spanHalf,deckY(cx-spanHalf)-spec.deckDepth-.45,s*20.3,.6,.6,.45);
      glow(cx-spanHalf,deckY(cx-spanHalf)-spec.deckDepth-.45,s*20.5,"#36f082",6.0);
      box(lights,mD.nightBeacon,cx+spanHalf,deckY(cx+spanHalf)-spec.deckDepth-.45,s*20.3,.6,.6,.45);
      glow(cx+spanHalf,deckY(cx+spanHalf)-spec.deckDepth-.45,s*20.5,"#ff3424",6.0);
    }
  }

  // Additive optical glow sprites for night beacons, tower heads, streetlamps & navigation lights
  const glowGeo=new T.BufferGeometry();
  glowGeo.setAttribute("position",new T.Float32BufferAttribute(glowPos,3));
  glowGeo.setAttribute("color",new T.Float32BufferAttribute(glowCol,3));
  glowGeo.setAttribute("aSize",new T.Float32BufferAttribute(glowSize,1));
  const glowMat=new T.ShaderMaterial({
    vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      attribute float aSize;
      varying vec3 tint;
      void main(){
        tint=color;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
        gl_PointSize=aSize;
      }
    `,
    fragmentShader:`
      varying vec3 tint;
      void main(){
        float d=length((gl_PointCoord-0.5)*2.0);
        float a=(exp(-d*d*9.5)*0.95+(1.0-smoothstep(0.05,0.92,d))*0.28)*0.85;
        gl_FragColor=vec4(tint,a);
        #include <colorspace_fragment>
      }
    `
  });
  lights.add(new T.Points(glowGeo,glowMat));

  return {
    setNight(dark){
      seaMat.uniforms.night.value=dark?1:0;
      m.beaconRed.emissiveIntensity=dark?2.8:1.1;
    }
  };
};
