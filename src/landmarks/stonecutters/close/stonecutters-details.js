// Close-up architectural fittings, container-port seawall headlands, Rambler Channel water,
// motorway furniture, and dramatic nighttime architectural lighting for Stonecutters Bridge.
// Loaded on demand for mapExterior and viewer only (never downloaded for distant map).
window.buildStonecuttersDetails=kit=>{
  const {
    T,hk,spec,deckY,towerRadius,stayRecords,
    deck,cables,shores,water,lights,traffic,
    m,mat,v,pi,mix,clamp,cube,cylGeo,box,beam,face,addMesh
  }=kit;

  const rng=hk.rng(20091220);
  const labelMat=(lines,w,h,bg="#205442",ink="#f1f4ea")=>{
    const tex=hk.canvas(512,Math.max(96,Math.round(512*h/w)),(g,W,H)=>{
      g.fillStyle=bg;g.fillRect(0,0,W,H);
      g.strokeStyle="#e5ede6";g.lineWidth=6;g.strokeRect(8,8,W-16,H-16);
      g.fillStyle=ink;g.textAlign="center";g.textBaseline="middle";
      g.font=`650 ${Math.floor(H*.56/lines.length)}px "PingFang TC", Arial, sans-serif`;
      lines.forEach((s,i)=>g.fillText(s,W*.5,H*(i+.53)/lines.length,W*.9));
    });
    tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;
    return new T.MeshBasicMaterial({map:tex,polygonOffset:true,polygonOffsetFactor:-2});
  };

  // Materials unique to close-up & night illumination
  const mDetail={
    stripe:mat("#e7e8df",.86),
    yellow:mat("#d2a84c",.85),
    boot:mat("#2b3238",.62,{metalness:.36}),
    collar:mat("#adb6bd",.36,{metalness:.68}),
    gantry:mat("#9ba4ab",.46,{metalness:.54}),
    lampPole:mat("#b9c2c8",.38,{metalness:.64}),
    lampHead:mat("#fff2d4",.38,{emissive:"#ffdf9a",emissiveIntensity:.65}),
    // Night-only architectural emitters
    nightLantern:new T.MeshBasicMaterial({color:"#eefcff"}),
    nightSlot:new T.MeshBasicMaterial({color:"#a8eeff"}),
    nightGold:new T.MeshBasicMaterial({color:"#ffd28a"}),
    nightBeacon:new T.MeshBasicMaterial({color:"#ff3324"}),
    // Seawall & port quay finishes (weathered marine concrete & dark asphalt port yards)
    riprap:mat("#6b6962",.96),
    quayEdge:mat("#626562",.93),
    quayAsphalt:mat("#4c5054",.95),
    greenStrip:mat("#495d41",.96),
    bollard:mat("#383f44",.74,{metalness:.35}),
    curbLine:mat("#8a8c86",.92),
    // Realistic Hong Kong Route 8 traffic vehicles
    cars:["#d7d8d2","#5a6470","#7e8a8d","#a44b3e","#36414c","#c5b378"].map(c=>mat(c,.44,{metalness:.28})),
    taxiRed:mat("#b63228",.42,{metalness:.26}),
    taxiRoof:mat("#d7d9d4",.48,{metalness:.20}),
    busGold:mat("#c9a868",.48,{metalness:.22}),
    container:["#9b3b31","#2d567a","#3a6a50","#b87a38"].map(c=>mat(c,.72,{metalness:.22})),
    carGlass:mat("#2c3a42",.22,{metalness:.42}),
    headlight:mat("#fff6dc",.35,{emissive:"#ffeab4",emissiveIntensity:1.1}),
    taillight:mat("#c92d22",.40,{emissive:"#ff2b1c",emissiveIntensity:1.2})
  };
  hk.satin(mDetail.lampPole,.32);
  hk.satin(mDetail.collar,.38);

  // ---- 1. Stay-Cable Deck Anchorages, Damper Boots & Multi-Rail Highway Parapets ----
  for(const st of stayRecords){
    const dirVec=st.p0.clone().sub(st.p1).normalize();
    const bootTop=st.p1.clone().addScaledVector(dirVec,3.4);
    const collarTop=st.p1.clone().addScaledVector(dirVec,1.1);
    // Black hydraulic damper boot + steel guide pipe emerging through outer deck fairing
    beam(cables,mDetail.boot,st.p1,bootTop,.24,.24,cylGeo);
    beam(cables,mDetail.collar,st.p1,collarTop,.36,.36,cylGeo);
    // Steel anchor blister housing welded along outer nose (|z| = 25.85 m)
    box(deck,m.steelDeck,st.dx,st.dy-.18,st.s*25.92,1.65,.78,.95);
  }

  // Multi-rail galvanized crash barriers along inner (|z| = 7.88) and outer (|z| = 25.38) deck edges
  const stepRail=18.0;
  for(let x=spec.westEnd;x<spec.eastEnd-.5;x+=stepRail){
    const xb=Math.min(x+stepRail,spec.eastEnd),ya=deckY(x),yb=deckY(xb);
    for(const s of [-1,1]){
      // 3-lane Route 8 dashed white lane markings & continuous edge lines
      for(const lz of [8.75,24.35]){
        face(deck,mDetail.stripe,[v(x,ya+.032,s*(lz-.10)),v(xb,yb+.032,s*(lz-.10)),v(xb,yb+.032,s*(lz+.10)),v(x,ya+.032,s*(lz+.10))],null,s>0);
      }
      for(const lz of [13.95,19.15]){
        const xm=mix(x,xb,.46);
        const ym=deckY(xm);
        face(deck,mDetail.stripe,[v(x+.4,ya+.032,s*(lz-.09)),v(xm,ym+.032,s*(lz-.09)),v(xm,ym+.032,s*(lz+.09)),v(x+.4,ya+.032,s*(lz+.09))],null,s>0);
      }
      for(const rz of [7.88,25.38]){
        // Horizontal multi-bar railings (4 rails: 0.36, 0.68, 0.98, 1.24 m)
        for(const h of [.38,.70,1.00,1.26]){
          beam(deck,m.rail,v(x,ya+h,s*rz),v(xb,yb+h,s*rz),.08,.07);
        }
        // Vertical stanchion posts every 4.5 m
        for(let px=x;px<xb-.1;px+=4.5){
          const py=deckY(px);
          box(deck,m.rail,px,py+.64,s*rz,.12,1.28,.14);
        }
        // Concrete kerb plinth beneath parapet
        beam(deck,m.verge,v(x,ya+.14,s*rz),v(xb,yb+.14,s*rz),.32,.28);
      }
    }
  }

  // ---- 2. Highway Street Lamps (Inner Edge Curving Over Carriageway, Ref: Tower-2 photo) ----
  const lampXs=[];
  for(let x=spec.westEnd+20;x<=spec.eastEnd-20;x+=36){
    if(Math.abs(Math.abs(x)-spec.eastTower)<14) continue;
    lampXs.push(x);
    const y=deckY(x);
    for(const s of [-1,1]){
      const z0=s*8.05,zOut=s*11.0;
      box(deck,m.verge,x,y+.25,z0,.45,.50,.45);
      beam(deck,mDetail.lampPole,v(x,y+.45,z0),v(x,y+11.2,z0),.11,.11,cylGeo);
      beam(deck,mDetail.lampPole,v(x,y+11.1,z0),v(x,y+11.45,zOut),.075,.075,cylGeo);
      box(deck,mDetail.lampPole,x,y+11.50,zOut,.42,.16,.88);
      box(deck,mDetail.lampHead,x,y+11.38,zOut,.36,.07,.76);
    }
  }

  // ---- 3. Route 8 Overhead Motorway Sign Gantries Near Both Towers (Ref: Tower-2 photo) ----
  for(const [gx,linesA,linesB] of [
    [-445,["青衣 · 機場","Tsing Yi · Airport"],["九龍 · 沙田","Kowloon · Sha Tin"]],
    [445,["青衣 · 機場","Tsing Yi · Airport"],["九龍 · 沙田","Kowloon · Sha Tin"]]
  ]){
    const y=deckY(gx);
    for(const s of [-1,1]){
      // Portal legs straddling each 3-lane carriageway (z = +/-8.2 & +/-25.0 m)
      beam(deck,mDetail.gantry,v(gx,y,s*8.15),v(gx,y+8.4,s*8.15),.30,.30);
      beam(deck,mDetail.gantry,v(gx,y,s*25.05),v(gx,y+8.4,s*25.05),.30,.30);
      beam(deck,mDetail.gantry,v(gx,y+7.8,s*8.15),v(gx,y+7.8,s*25.05),.34,.42);
      beam(deck,mDetail.gantry,v(gx,y+6.9,s*8.15),v(gx,y+6.9,s*25.05),.22,.26);
      // Overhead green directional board + overhead lane-signal housings
      const signZ=s*16.6;
      box(deck,m.darkMetal,gx,y+7.8,signZ,.35,2.2,9.2);
      const board=new T.Mesh(new T.PlaneGeometry(8.9,2.0),labelMat(s>0?linesA:linesB,8.9,2.0));
      board.position.set(gx+(s>0?.20:-.20),y+7.8,signZ);
      board.rotation.y=s>0?pi/2:-pi/2;
      deck.add(board);
      for(const lz of [11.4,16.6,21.8]) box(deck,mDetail.boot,gx,y+6.6,s*lz,.42,.72,.68);
    }
  }

  // ---- 4. Under-Deck Maintenance Gantry Rails & Travelling Inspection Platform (Ref: Peeks photo) ----
  for(let x=-500;x<500;x+=36){
    const xb=Math.min(x+36,500),ya=deckY(x),yb=deckY(xb);
    for(const s of [-1,1]){
      beam(deck,m.darkMetal,v(x,ya-3.98,s*12.2),v(xb,yb-3.98,s*12.2),.14,.14);
      beam(deck,m.darkMetal,v(x,ya-3.98,s*20.3),v(xb,yb-3.98,s*20.3),.14,.14);
    }
  }
  // Travelling maintenance gantry slung under central gap at x = -180 m & +216 m
  for(const mx of [-180,216]){
    const y=deckY(mx)-4.35;
    box(deck,mDetail.gantry,mx,y,0,1.6,.22,15.4);
    for(const sx of [-.75,.75]){
      box(deck,m.rail,mx+sx,y+.55,0,.06,.06,15.4);
      for(let z=-7.2;z<=7.2;z+=1.8) box(deck,m.rail,mx+sx,y+.35,z,.06,.75,.06);
    }
  }

  // ---- 5. Tsing Yi (West) & Stonecutters Island (East) Seawall Quays (OSM Coastlines) ----
  // West seawall x = -470.5 m (Tsing Yi CT9 headland), East seawall x = +474.0 m (Stonecutters Island).
  // Weathered marine concrete quays with angled riprap flanks, port roadways, and seawall bollards.
  function buildQuay(side){
    const seaX=side<0?spec.westSeaWall:spec.eastSeaWall;
    const farX=side<0?-828:828;
    const cx=(seaX+farX)*.5,len=Math.abs(farX-seaX);
    // Main weathered port concrete quay deck (y = 0..2.4 m, compact 106 m width framing towers & piers)
    box(shores,m.quay,cx,1.18,0,len,2.36,106);
    // Vertical seawall coping edge facing Rambler Channel & flanks
    box(shores,mDetail.quayEdge,seaX+side*1.2,1.28,0,2.4,2.56,108);
    for(const sz of [-1,1]) box(shores,mDetail.quayEdge,cx,1.24,sz*53.5,len,2.48,1.6);
    // Container-port dark asphalt access roads & planted median around the pier alignment
    box(shores,mDetail.quayAsphalt,cx+side*18,2.40,34,len-38,.08,20);
    box(shores,mDetail.quayAsphalt,cx+side*18,2.40,-34,len-38,.08,20);
    box(shores,mDetail.greenStrip,cx+side*8,2.41,0,len-26,.10,16);
    box(shores,mDetail.curbLine,cx+side*18,2.44,23.6,len-38,.12,.55);
    box(shores,mDetail.curbLine,cx+side*18,2.44,-23.6,len-38,.12,.55);
    // Armor rock / tetrapod seawall toe along the channel edge & corners (ref: Night-2, Night-3)
    for(let z=-52;z<=52;z+=4.4){
      const jx=(rng()-.5)*1.2,sz=1.9+rng()*1.4,sy=1.0+rng()*1.0;
      box(shores,mDetail.riprap,seaX-side*(1.6+rng()*2.4)+jx,sy*.5,z,sz,sy,sz*.92,rng()*pi);
    }
    // Marine mooring bollards along seawall coping
    for(let z=-44;z<=44;z+=11){
      box(shores,mDetail.bollard,seaX+side*1.1,2.78,z,.62,.52,.62);
    }
    // Crisp quay contact shadow under tower & piers
    hk.contact(shores,side*spec.eastTower,2.44,0,28,36,.42);
    for(const off of spec.backPierOffsets){
      hk.contact(shores,side*(spec.eastTower+off),2.44,0,14,18,.34);
    }
  }
  buildQuay(-1);
  buildQuay(1);

  // ---- 6. Realistic Route 8 Traffic Vehicles (Cars, HK Red Taxis, Buses, Container Trucks) ----
  for(const s of [-1,1]){
    const travel=-s; // HK left-hand traffic: +Z carriageway moves -X (toward Tsing Yi), -Z moves +X
    for(let i=0;i<26;i++){
      const x=-745+i*58+(rng()-.5)*28;
      const lane=Math.floor(rng()*3);
      const z=s*(11.2+lane*5.2);
      const y=deckY(x)+.03;
      const roll=rng();
      if(roll<.18){
        // Container truck (Kwai Tsing Port freight)
        const cCol=mDetail.container[Math.floor(rng()*mDetail.container.length)];
        box(traffic,mDetail.cars[0],x+travel*4.2,y+1.45,z,2.5,2.4,2.35);
        box(traffic,mDetail.carGlass,x+travel*5.48,y+1.85,z,.08,.85,2.1);
        box(traffic,cCol,x-travel*1.8,y+1.95,z,9.4,2.7,2.42);
        box(traffic,mDetail.boot,x-travel*.5,y+.48,z,11.4,.55,2.2);
      }else if(roll<.30){
        // Hong Kong double-decker franchised bus
        box(traffic,mDetail.busGold,x,y+2.15,z,11.6,4.0,2.48);
        box(traffic,mDetail.carGlass,x,y+3.0,z,11.0,.95,2.52);
        box(traffic,mDetail.carGlass,x,y+1.4,z,10.6,.85,2.52);
      }else if(roll<.46){
        // Hong Kong urban red taxi with silver roof
        box(traffic,mDetail.taxiRed,x,y+.56,z,4.5,.74,1.76);
        box(traffic,mDetail.taxiRoof,x-travel*.2,y+1.16,z,2.4,.52,1.58);
        box(traffic,mDetail.carGlass,x-travel*.2,y+1.12,z,2.5,.42,1.52);
      }else{
        // Private saloon / SUV
        const col=mDetail.cars[Math.floor(rng()*mDetail.cars.length)];
        box(traffic,col,x,y+.54,z,4.4,.72,1.82);
        box(traffic,mDetail.carGlass,x-travel*.25,y+1.12,z,2.3,.52,1.58);
      }
      // Subtle headlights & red taillights
      box(traffic,mDetail.headlight,x+travel*2.35,y+.58,z,.08,.18,1.3);
      box(traffic,mDetail.taillight,x-travel*2.35,y+.58,z,.08,.18,1.3);
    }
  }

  // ---- 7. Rambler Channel Harbor Water Shader (Viewer only; daytime ripples + night reflections!) ----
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
        float swell=noise(p*vec2(0.004,0.006));
        float wave=noise(p*vec2(0.018,0.22)+vec2(noise(p*0.07)*1.4));
        float crest=smoothstep(0.56,0.95,wave*0.72+noise(p*vec2(0.14,0.52))*0.28);
        vec3 day=mix(vec3(0.032,0.095,0.118),vec3(0.072,0.185,0.212),swell*0.75);
        day+=vec3(0.030,0.046,0.050)*crest;
        // Night harbor water with iconic cyan tower reflections & warm amber deck ribbon reflection!
        float ripple=noise(p*vec2(0.09,0.42))*(0.4+crest*0.6);
        vec3 late=vec3(0.014,0.030,0.062)+crest*vec3(0.008,0.016,0.032);
        float towerRefl=(exp(-abs(p.x+509.0)/48.0)+exp(-abs(p.x-509.0)/48.0))*exp(-abs(p.y)/290.0);
        float deckRefl=exp(-abs(p.y)/52.0)*(1.0-smoothstep(490.0,820.0,abs(p.x)));
        late+=towerRefl*(0.24+0.68*ripple)*vec3(0.10,0.42,0.72);
        late+=deckRefl*(0.16+0.48*ripple)*vec3(0.42,0.26,0.08);
        float fade=(1.0-smoothstep(920.0,1320.0,abs(p.x)))*(1.0-smoothstep(320.0,560.0,abs(p.y)));
        gl_FragColor=vec4(mix(day,late,night),fade*0.97);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
  const waterMesh=addMesh(water,seaMat,new T.PlaneGeometry(2650,1150),false);
  waterMesh.rotation.x=-pi/2;
  waterMesh.position.y=.04;
  waterMesh.renderOrder=-1;

  // ---- 8. Dramatic Night Illumination (Lanterns, Vertical Tower Slots, Azure Uplights, Deck Ribbon) ----
  const glowPos=[],glowCol=[],glowSize=[];
  function glow(x,y,z,hex,size){
    const c=new T.Color(hex);
    glowPos.push(x,y,z);glowCol.push(c.r,c.g,c.b);glowSize.push(size);
  }
  const nightDrumGeo=new T.CylinderGeometry(3.22,3.26,3.68,24);
  for(const tx of [spec.westTower,spec.eastTower]){
    // 1) Brilliant ice-white glowing glass lantern drum at +293..+297.2 m
    const lanternGlow=addMesh(lights,mDetail.nightLantern,nightDrumGeo,false);
    lanternGlow.position.set(tx,295.30,0);
    glow(tx,295.3,0,"#e8fbff",24.0);
    glow(tx,295.3,0,"#78dcff",38.0);
    // Pinpoint red aviation warning beacon atop finial (+298.0 m)
    box(lights,mDetail.nightBeacon,tx,298.02,0,.48,.26,.48);
    glow(tx,298.05,0,"#ff3b28",9.5);

    // 2) Luminous cyan-white vertical architectural slot ribbons running up +/-X faces (+175.5..+292.6 m)
    for(const sx of [-1,1]){
      const pBot=v(tx+sx*(5.5-.62),175.8,0),pTop=v(tx+sx*(3.5-.44),292.5,0);
      beam(lights,mDetail.nightSlot,pBot,pTop,.42,.42);
      for(let j=0;j<=18;j++){
        const u=j/18,y=mix(178,291,u),r=towerRadius(y);
        glow(tx+sx*(r-.22),y,0,"#84e4ff",7.8);
      }
    }

    // 3) Balanced azure-cyan floodlights washing concrete lower shaft & stainless upper tower (Ref: Night-1..3)
    const addLight=(x,y,z,col,power,dist)=>{
      const pl=new T.PointLight(col,power,dist,1.88);
      pl.position.set(x,y,z);lights.add(pl);
    };
    for(const sz of [-1,1]){
      addLight(tx,52,sz*17,"#1a9cff",3800,105);
      addLight(tx,118,sz*15,"#2cb4ff",6200,132);
      addLight(tx,194,sz*13,"#5ed0ff",5000,122);
      addLight(tx,260,sz*11,"#8ce0ff",4200,102);
      addLight(tx,295,sz*7,"#e4f8ff",4000,76);
    }
    for(const sx of [-1,1]){
      addLight(tx+sx*12,135,0,"#28b0ff",4800,125);
      addLight(tx+sx*9,235,0,"#74dcff",4400,118);
    }
  }

  // 4) Continuous warm amber-gold "ribbon of light" along outer deck fascia, cross-girders & streetlamps
  for(const x of lampXs){
    const y=deckY(x);
    for(const s of [-1,1]){
      box(lights,mDetail.nightGold,x,y+11.35,s*11.0,.55,.22,.92);
      glow(x,y+11.3,s*11.0,"#ffd58a",6.4);
    }
  }
  for(let x=spec.westEnd+12;x<=spec.eastEnd-12;x+=18){
    const y=deckY(x);
    for(const s of [-1,1]){
      box(lights,mDetail.nightGold,x,y-1.30,s*26.55,1.6,.26,.16);
      glow(x,y-1.25,s*26.6,"#ffc978",4.6);
    }
    if(Math.abs(x)<spec.eastTower-8){
      box(lights,mDetail.nightGold,x,y-2.20,0,1.1,.28,14.2);
    }
  }

  // Additive optical glow sprites for night lanterns, vertical slots & golden deck ribbon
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
      m.lanternCore.emissiveIntensity=dark?2.4:0.16;
      m.lanternGlass.opacity=dark?0.42:0.72;
      m.beaconRed.emissiveIntensity=dark?2.8:1.1;
    }
  };
};
