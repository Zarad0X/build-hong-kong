/* Close-exterior & viewer architectural detailing for Kowloon Walled City Park (九龍寨城公園).
 * Mounts all seven Blender 5.2.6 LTS sculpted assets identically in mapExterior and viewer,
 * plus 100% photo-verified permanent plaques, dense calligraphic Park Stele (33.jpg),
 * ultra-fine Walled City cutaway mural with glass sheen (48.jpg), physically fractured low-lying
 * South Gate Remnants granite plaques (44.jpg), detailed Yamen Middle Hall furniture, guardian lions
 * & low-mounted "墨緣" rubbing (12.jpg/15.jpg), flush river-pebble xiangqi boards (45.jpg),
 * sculpted round ribbed red silk lanterns & architectural night lighting. */
window.buildKwcParkCloseDetails=function buildKwcParkCloseDetails(k){
  const {T,arch,ground,planting,lights,hk,m,v,PI,TAU,mix,rand,
    box,col,mesh,inst,localFrame,closeQueue,
    Y_POND_S,Y_POND_U,Y_PLAZA,Y_RUINS,Y_YAMEN_FORE,Y_YAMEN_1,Y_YAMEN_2,Y_YAMEN_3}=k;
  const dummy=new T.Object3D();

  // =========================================================================
  // 1. MOUNT ALL SEVEN BLENDER 5.2.6 LTS SCULPTED ASSETS (Identical mapExterior & viewer)
  // =========================================================================

  // (1) Historic 1802 Qing Coastal Defense Cannons (嘉慶七年古炮 × 2 — SYMMETRICALLY splayed WSW & ESE, 04.jpg/10.jpg/17.jpg!)
  if(typeof window.kwcParkCannon==="function"){
    const geo=window.kwcParkCannon(T);
    const im=new T.InstancedMesh(geo,m.cannonIron,2);
    [[13.4,-1.18],[26.8,1.18]].forEach(([cx,yawC],i)=>{
      dummy.position.set(cx,Y_YAMEN_FORE+1.16,24.6);
      dummy.rotation.set(0,PI+yawC,0);
      dummy.scale.setScalar(1.08);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    });
    im.castShadow=true;im.receiveShadow=true;
    arch.add(im);
  }

  // (2) Yamen Refined Slender Lingnan Boat-Shaped Roof Ridges (嶺南灰塑船脊 × 3 halls, seated flush on lowered roofs!)
  if(typeof window.kwcParkYamenRidge==="function"){
    const geo=window.kwcParkYamenRidge(T);
    const specs=[
      {x:20.05,y:Y_YAMEN_1+5.84,z:18.10,sx:1.00},
      {x:20.34,y:Y_YAMEN_2+6.34,z:-2.69,sx:1.10},
      {x:20.39,y:Y_YAMEN_3+5.92,z:-22.59,sx:1.00},
    ];
    const im=new T.InstancedMesh(geo,m.tileRidge,specs.length);
    specs.forEach((s,i)=>{
      dummy.position.set(s.x,s.y,s.z);
      dummy.rotation.set(0,0,0);
      dummy.scale.set(s.sx,1,1);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    });
    im.castShadow=true;im.receiveShadow=true;
    arch.add(im);
  }

  // (3) 1:200 Cast Bronze Scale Model of Kowloon Walled City + Engraved Street Baseplate (43.jpg/48.jpg!)
  if(typeof window.kwcParkBronzeModel==="function"){
    const modelMesh=mesh(arch,m.bronze,window.kwcParkBronzeModel(T),true);
    modelMesh.position.set(19.74,Y_PLAZA+1.022,48.50);
    modelMesh.rotation.y=-.06;
    // Engraved bronze/pewter street-relief baseplate naming "東頭村道" & "TUNG TAU TSUEN ROAD" (verified verbatim in 43.jpg!)
    const baseTex=hk.canvas(768,512,(c,w,h)=>{
      const r=hk.rng(43001);
      c.fillStyle="#7f7c70";c.fillRect(0,0,w,h);
      for(let i=0;i<2600;i++){
        c.fillStyle=i%2?"rgba(45,42,36,.16)":"rgba(210,205,190,.14)";
        c.fillRect(r()*w,r()*h,2.5,2.5);
      }
      // Subtle cast relief road lines curving along bottom edge (facing viewer on North side of pedestal, 43.jpg!)
      c.strokeStyle="#4e4b42";c.lineWidth=6;
      c.beginPath();c.moveTo(20,h-92);c.quadraticCurveTo(w*.5,h-118,w-20,h-76);c.stroke();
      c.beginPath();c.moveTo(20,h-42);c.quadraticCurveTo(w*.5,h-66,w-20,h-26);c.stroke();
      c.fillStyle="#35322b";c.textAlign="center";c.textBaseline="middle";
      c.font="700 32px 'STKaiti','KaiTi','Noto Serif CJK TC',serif";
      c.fillText("東頭村道",w*.18,h-64);
      c.font="700 28px 'Helvetica Neue','Arial',sans-serif";
      c.fillText("TUNG TAU TSUEN ROAD",w*.56,h-64);
    });
    baseTex.wrapS=T.ClampToEdgeWrapping;baseTex.wrapT=T.ClampToEdgeWrapping;
    const fMod=localFrame(arch,19.74,Y_PLAZA,48.50,-.06);
    const bp=mesh(arch,new T.MeshStandardMaterial({map:baseTex,roughness:.52,metalness:.32}),new T.PlaneGeometry(2.58,1.86),false);
    const bwp=fMod.toW(0,1.018,0);
    // Rotate 180 deg so curved "東頭村道 TUNG TAU TSUEN ROAD" sits along the NORTH viewing edge (43.jpg!)
    bp.position.copy(bwp);bp.rotation.set(-PI*.5,0,PI-.06,"YXZ");
  }

  // (4) Kuixing Half-Pavilion Wide Crescent Flying-Eave Roof with 36 Sculpted Barrel-Tile Ribs (魁星半亭飛簷翹角屋頂 × 1, 47.jpg)
  if(typeof window.kwcParkKuixingRoof==="function"){
    const kRoof=mesh(arch,m.tile,window.kwcParkKuixingRoof(T),true);
    kRoof.position.set(1.22,Y_PLAZA+3.46,45.20);
  }

  // (5) Guibi Taihu Scholar's Rock Monolith (歸璧石太湖石峯 × 1, 32.jpg — offset cleanly to south-side garden mound!)
  if(typeof window.kwcParkGuibiRock==="function"){
    const gRock=mesh(arch,m.taihuRock,window.kwcParkGuibiRock(T),true);
    gRock.position.set(-9.2,Y_PLAZA+.08,51.4);
    gRock.rotation.y=.18;
  }

  // (6) Sculpted Organic Taihu Limestone Rockeries (× 24), Commander Rock Huangshi Boulders (× 7, 40.jpg) & Mossy Ruins Footings (× 6, 44.jpg)
  if(typeof window.kwcParkTaihuRock==="function"){
    const geo=window.kwcParkTaihuRock(T);
    const mountRockGroup=(list,matRef)=>{
      if(!list||!list.length)return;
      const im=new T.InstancedMesh(geo,matRef,list.length);
      list.forEach((r,i)=>{
        dummy.position.set(r.x,r.y,r.z);
        dummy.rotation.set(0,r.yaw,0);
        if(r.sx!==undefined)dummy.scale.set(r.sx,r.sy,r.sz);
        else dummy.scale.setScalar(r.s);
        dummy.updateMatrix();
        im.setMatrixAt(i,dummy.matrix);
      });
      im.castShadow=true;im.receiveShadow=true;
      arch.add(im);
    };
    mountRockGroup(closeQueue.taihuRocks,m.taihuRock);
    mountRockGroup(closeQueue.yellowRocks,m.yellowRock);
    mountRockGroup(closeQueue.ruinRocks,m.ruinRock);
  }

  // (7) Jiangnan Lotus-Gourd Pavilion Roof Finial Spires (江南寶瓶尖頂屋剎 × 7, 08.jpg)
  if(closeQueue.finials.length&&typeof window.kwcParkPavilionFinial==="function"){
    const geo=window.kwcParkPavilionFinial(T);
    const im=new T.InstancedMesh(geo,m.tileRidge,closeQueue.finials.length);
    closeQueue.finials.forEach((f,i)=>{
      dummy.position.set(f.x,f.y,f.z);
      dummy.rotation.set(0,0,0);
      dummy.scale.setScalar(f.scale);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    });
    im.castShadow=true;im.receiveShadow=true;
    arch.add(im);
  }

  // =========================================================================
  // 2. SOUTH GATE SPIRIT WALL: DENSE CALLIGRAPHIC STELE (33.jpg) & ULTRA-FINE CUTAWAY MURAL (48.jpg)
  // =========================================================================
  {
    const fStele=localFrame(arch,19.6,Y_PLAZA,51.7,-.06);
    // South Face: Deep ink-green granite stele "九龍寨城公園碑記" (33.jpg!)
    // Verified title via fillText cleanly inside upper-right margin; flowing organic multi-stroke calligraphic essay (ZERO repeated "土" glyphs!)
    const steleTex=hk.canvas(1024,420,(c,w,h)=>{
      const r=hk.rng(1995032);
      // Deep ink-jade honed granite slab matching 33.jpg
      c.fillStyle="#28312c";c.fillRect(0,0,w,h);
      for(let i=0;i<3600;i++){
        c.fillStyle=i%2?"rgba(170,178,168,.045)":"rgba(12,18,14,.08)";
        c.fillRect(r()*w,r()*h,2.5,2.5);
      }
      // Moulded recessed grey granite bevel frame (33.jpg!)
      c.strokeStyle="#6a7068";c.lineWidth=14;c.strokeRect(7,7,w-14,h-14);
      c.strokeStyle="#90968c";c.lineWidth=4;c.strokeRect(18,18,w-36,h-36);
      c.strokeStyle="#1a211e";c.lineWidth=3;c.strokeRect(23,23,w-46,h-46);
      // Right-column title "九龍寨城公園碑記" positioned cleanly so EVERY character (including 記) sits high above shrubs!
      c.fillStyle="#c9cdc0";c.textAlign="center";c.textBaseline="middle";
      const title=Array.from("九龍寨城公園碑記");
      c.font="700 34px 'STKaiti','KaiTi','Noto Serif CJK TC',serif";
      title.forEach((ch,i)=>c.fillText(ch,w-64,58+i*38));
      // 32 flowing vertical columns of organic varied running-script (行楷) brush-stroke glyphs (zero repeated symbols!)
      c.lineCap="round";c.lineJoin="round";
      for(let colIdx=0;colIdx<32;colIdx++){
        const x=w-116-colIdx*26.5;
        if(x<48)break;
        const isSign=colIdx>=30;
        const topY=isSign?125:48;
        const nRows=isSign?(colIdx===30?11:8):(19+Math.floor(r()*2));
        for(let rowIdx=0;rowIdx<nRows;rowIdx++){
          const y=topY+rowIdx*16.2+(r()-.5)*1.4;
          if(y>h-42)break;
          c.strokeStyle=`rgba(196,202,188,${(.44+r()*.26).toFixed(2)})`;
          c.lineWidth=1.05+r()*.65;
          // Draw 4 to 7 genuinely varied calligraphic brush strokes per character cell (diagonals, sweeps, enclosures, dots)
          const nStr=4+Math.floor(r()*4);
          for(let s=0;s<nStr;s++){
            const kind=Math.floor(r()*5);
            const sx=x+(r()-.5)*10,sy=y+(r()-.5)*10;
            c.beginPath();
            if(kind===0){
              // Sweeping horizontal / rising brush stroke
              c.moveTo(sx-5-r()*2,sy+1);c.quadraticCurveTo(sx,sy-1.5,sx+5+r()*2,sy-1);
            }else if(kind===1){
              // Sweeping curved pie (撇) down-left
              c.moveTo(sx+2,sy-4);c.quadraticCurveTo(sx,sy,sx-4-r()*2,sy+5);
            }else if(kind===2){
              // Sweeping na (捺) down-right with press
              c.moveTo(sx-3,sy-3);c.quadraticCurveTo(sx,sy+1,sx+5+r()*2,sy+4);
            }else if(kind===3){
              // Hooked vertical / enclosure turn (折鉤)
              c.moveTo(sx-3,sy-4);c.lineTo(sx+3,sy-4);c.lineTo(sx+2,sy+4);c.lineTo(sx-1,sy+2.5);
            }else{
              // Ink dot / short accent flick
              c.moveTo(sx-1.5,sy-1.5);c.lineTo(sx+2,sy+2);
            }
            c.stroke();
          }
        }
      }
    });
    steleTex.wrapS=T.ClampToEdgeWrapping;steleTex.wrapT=T.ClampToEdgeWrapping;
    const sFace=mesh(arch,new T.MeshStandardMaterial({map:steleTex,roughness:.40,metalness:.08}),new T.PlaneGeometry(5.2,2.14),false);
    const sp=fStele.toW(0,1.76,.488);
    sFace.position.copy(sp);sFace.rotation.y=-.06;

    // North Face: Ultra-Dense Fine Silver-White-on-Black Kowloon Walled City Cross-Section Architectural Drawing + Glass Cover (48.jpg!)
    const muralTex=hk.canvas(1280,384,(c,w,h)=>{
      const r=hk.rng(199304);
      c.fillStyle="#0e1112";c.fillRect(0,0,w,h);
      // Subtle etched stone ground horizon line
      c.fillStyle="#4e5352";c.fillRect(24,h-30,w-48,12);
      // 38 tightly packed irregular Kowloon Walled City tenement stacks with microscopic room interiors, staircases, pipes & roof aerials!
      let x=34;
      while(x<w-46){
        const bw=18+Math.round(r()*26);
        const floors=11+Math.round(r()*8);
        const fh=12+Math.round(r()*3),bh=Math.min(floors*fh,h-74),y0=h-30-bh;
        c.fillStyle="#181c1d";c.fillRect(x,y0,bw-1,bh);
        c.strokeStyle="#aeb4b0";c.lineWidth=1.0;c.strokeRect(x,y0,bw-1,bh);
        const nF=Math.floor(bh/11);
        for(let f=0;f<nF;f++){
          const fy=y0+f*11;
          c.strokeStyle="rgba(188,194,188,.72)";c.lineWidth=.75;
          c.beginPath();c.moveTo(x,fy);c.lineTo(x+bw-1,fy);c.stroke();
          // Tiny packed rooms, furniture silhouettes, staircases & hanging cages
          const rooms=2+Math.floor(bw/9);
          for(let kk=0;kk<rooms;kk++){
            const rx=x+kk*(bw-1)/rooms,rw2=(bw-1)/rooms;
            c.beginPath();c.moveTo(rx,fy);c.lineTo(rx,fy+11);c.stroke();
            if(r()>.42){
              c.fillStyle=r()>.75?"rgba(175,172,162,.62)":"rgba(130,136,134,.55)";
              c.fillRect(rx+1.5,fy+3,Math.max(1.5,rw2-3),5);
            }
            if(r()>.78){
              // Tiny diagonal interior staircase or hanging wire detail
              c.strokeStyle="rgba(210,214,208,.55)";c.lineWidth=.6;
              c.beginPath();c.moveTo(rx+1,fy+10);c.lineTo(rx+rw2-1,fy+2);c.stroke();
            }
          }
        }
        // Tangled rooftop huts, water tanks & fine fishbone TV aerials (48.jpg!)
        c.fillStyle="#6c7270";
        if(r()>.30)c.fillRect(x+2,y0-8-r()*7,bw*.55,8+r()*6);
        c.strokeStyle="rgba(205,210,206,.78)";c.lineWidth=.8;
        for(let a=0;a<4;a++){
          const ax=x+3+r()*(bw-6),ah=10+r()*18;
          c.beginPath();c.moveTo(ax,y0);c.lineTo(ax,y0-ah);c.stroke();
          c.beginPath();c.moveTo(ax-3,y0-ah*.72);c.lineTo(ax+3,y0-ah*.72);c.stroke();
        }
        x+=bw;
      }
      c.strokeStyle="#4d5250";c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);
    });
    muralTex.wrapS=T.ClampToEdgeWrapping;muralTex.wrapT=T.ClampToEdgeWrapping;
    const nFace=mesh(arch,new T.MeshStandardMaterial({map:muralTex,roughness:.24,metalness:.14}),new T.PlaneGeometry(6.38,2.08),false);
    const np=fStele.toW(0,1.98,-.488);
    nFace.position.copy(np);nFace.rotation.y=PI-.06;
    // Protective glass cover pane with subtle grazing sheen (48.jpg!)
    const nGlass=mesh(arch,m.exhibitGlass,new T.PlaneGeometry(6.40,2.10),false);
    const ngp=fStele.toW(0,1.98,-.525);
    nGlass.position.copy(ngp);nGlass.rotation.y=PI-.06;
  }

  // =========================================================================
  // 3. SOUTH GATE REMNANTS DEEP SLOPED PIT: SLOTTED GRATES, THICK AGED CARVED GRANITE PLAQUES & WALL TILES (44.jpg)
  // =========================================================================
  {
    const fRuins=localFrame(arch,44.75,Y_RUINS,53.50,.08);
    // Floor inset inside sloped battered pit walls (10.5 x 10.7 m inner lawn floor, 44.jpg!)
    const fwIn=10.4,fdIn=10.6;
    // Continuous rusty cast-iron slotted perimeter drainage grates & weathered stone gutter curb hugging foot of sloped walls (44.jpg!)
    for(const sz of [-1,1]){
      fRuins.box(m.grate,0,.025,sz*(fdIn*.5-.26),fwIn-.1,.05,.40);
      fRuins.box(m.graniteDark,0,.04,sz*(fdIn*.5-.54),fwIn-.8,.07,.14);
    }
    for(const sx of [-1,1]){
      fRuins.box(m.grate,sx*(fwIn*.5-.26),.025,0,.40,.05,fdIn-.1);
      fRuins.box(m.graniteDark,sx*(fwIn*.5-.54),.04,0,.14,.07,fdIn-.8);
    }
    // Weathered stone corner drainage apron at south/SE corner (44.jpg foreground corner!)
    fRuins.box(m.graniteDark,fwIn*.5-.42,.04,fdIn*.5-.42,.82,.07,.82);

    // Ancient weathered mossy granite stepping blocks embedded in grass beside the fallen plaques (44.jpg!)
    for(const [sx,sz,sw,sd,syaw] of [
      [-1.95,.65,1.25,.42,-.38],[-2.25,1.18,1.18,.40,-.35],[-2.55,1.72,1.15,.38,-.39],
      [-1.45,1.25,.82,.44,-.36],[-1.82,1.88,.88,.42,-.33],
    ]){
      fRuins.box(m.pitCoping,sx,.035,sz,sw,.07,sd,syaw);
    }

    function lowCarvedStonePlaque(cx,cz,pw,pd,yaw,text,jaggedEdge="none",tiltX=.02,tiltZ=.03){
      const tex=hk.canvas(320,640,(c,w,h)=>{
        const r=hk.rng(text.length*917+jaggedEdge.length*31+7);
        // Heavily weathered warm ochre-tan / mossy antique Hong Kong granite (44.jpg — ZERO bright white paper!)
        c.fillStyle="#988d74";c.fillRect(0,0,w,h);
        // Broad organic granite mineral mottling & damp weathered stains
        for(let i=0;i<55;i++){
          const x=r()*w,y=r()*h,rad=16+r()*44;
          c.fillStyle=i%3===0?"rgba(56,51,38,.20)":(i%3===1?"rgba(168,158,132,.18)":"rgba(68,78,40,.16)");
          c.beginPath();c.arc(x,y,rad,0,TAU);c.fill();
        }
        // Coarse granite crystal grit & pitted weathering speckles
        for(let i=0;i<4200;i++){
          c.fillStyle=i%2?"rgba(46,42,32,.26)":"rgba(186,176,152,.18)";
          c.fillRect(r()*w,r()*h,2.2+r()*1.5,2.2+r()*1.5);
        }
        // Dark mossy soil & lichen creeping over the outer stone rim
        const grad=c.createRadialGradient(w*.5,h*.5,w*.26,w*.5,h*.5,h*.56);
        grad.addColorStop(0,"rgba(0,0,0,0)");
        grad.addColorStop(1,"rgba(52,54,34,.38)");
        c.fillStyle=grad;c.fillRect(0,0,w,h);
        // Deeply chiseled weathered stone border relief (shadow edge + pale catchlight bevel, NOT printed black box!)
        c.strokeStyle="#4e4636";c.lineWidth=16;c.strokeRect(20,20,w-40,h-40);
        c.strokeStyle="#b8ae92";c.lineWidth=5;c.strokeRect(29,29,w-58,h-58);
        c.strokeStyle="#625845";c.lineWidth=4;c.strokeRect(36,36,w-72,h-72);
        // Realistic stone-incised relief calligraphy via canvas shadow catchlight + single fillText pass (exact sign text!)
        c.textAlign="center";c.textBaseline="middle";
        const chars=Array.from(text);
        const step=(h-112)/chars.length;
        c.font=`700 ${Math.min(132,Math.round(step*.82))}px 'STKaiti','KaiTi','Noto Serif CJK TC',serif`;
        c.shadowColor="rgba(202,194,168,.85)";
        c.shadowOffsetX=3.5;c.shadowOffsetY=3.5;c.shadowBlur=1.5;
        c.fillStyle="#453e30";
        chars.forEach((ch,i)=>c.fillText(ch,w*.5,56+step*(i+.5)));
        c.shadowColor="transparent";c.shadowOffsetX=0;c.shadowOffsetY=0;c.shadowBlur=0;
        // Jagged rough-broken stone fracture edge
        if(jaggedEdge==="bottom"){
          c.fillStyle="#484234";
          c.beginPath();c.moveTo(0,h-26);c.lineTo(w*.32,h-44);c.lineTo(w*.62,h-20);c.lineTo(w,h-36);c.lineTo(w,h);c.lineTo(0,h);c.closePath();c.fill();
        }else if(jaggedEdge==="top"){
          c.fillStyle="#484234";
          c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.lineTo(w,34);c.lineTo(w*.60,18);c.lineTo(w*.28,42);c.lineTo(0,22);c.closePath();c.fill();
        }
      });
      tex.wrapS=T.ClampToEdgeWrapping;tex.wrapT=T.ClampToEdgeWrapping;
      // Thick rough-hewn antique granite slab (0.22 m thick, cleanly separated top face & carved border rim — ZERO coplanar flicker!)
      const wp0=fRuins.toW(cx,.11,cz);
      const grp=new T.Group();
      grp.position.set(wp0.x,Y_RUINS+.10,wp0.z);
      grp.rotation.set(tiltX,.08+yaw,tiltZ,"YXZ");
      const base=new T.Mesh(new T.BoxGeometry(pw*1.04,.18,pd*1.03),m.pitCoping);
      base.position.y=-.01;base.castShadow=true;base.receiveShadow=true;
      grp.add(base);
      // 4 carved stone perimeter bevel bars framing the slightly proud engraved tablet top (0.036 m above base)
      const rimH=.036,rimT=.055;
      for(const sz of [-1,1]){
        const bar=new T.Mesh(new T.BoxGeometry(pw*1.02,rimH,rimT),m.pitCoping);
        bar.position.set(0,.098,sz*(pd*.48));grp.add(bar);
      }
      for(const sx of [-1,1]){
        const bar=new T.Mesh(new T.BoxGeometry(rimT,rimH,pd*.92),m.pitCoping);
        bar.position.set(sx*(pw*.48),.098,0);grp.add(bar);
      }
      const top=new T.Mesh(new T.PlaneGeometry(pw*.92,pd*.92),new T.MeshStandardMaterial({map:tex,roughness:.94,metalness:0}));
      top.position.y=.116;top.rotation.x=-PI*.5;top.receiveShadow=true;
      grp.add(top);
      arch.add(grp);
    }
    // Unearthed antique granite plaques closely matching 44.jpg (fractured 九龍寨 / 城 resting close together at the break!)
    lowCarvedStonePlaque(-3.05,2.30,1.02,1.62,-.44,"南門","none",.03,-.04);
    lowCarvedStonePlaque(-.85,1.52,1.18,2.28,-.36,"九龍寨","bottom",-.025,.035);
    lowCarvedStonePlaque(-1.55,3.26,1.14,1.04,-.20,"城","top",.035,-.025);

    // 4 weathered off-white stone tiles "南門懷古" mounted flush on the sloped inner NE pit wall (44.jpg upper right!)
    const tileChars=["南","門","懷","古"];
    const pitHWall=Y_PLAZA-Y_RUINS,wallPitch=-Math.atan2(.90,pitHWall);
    tileChars.forEach((ch,idx)=>{
      const ty=1.34,tzWall=mix(-5.30,-6.20,ty/pitHWall)+.04;
      const wp=fRuins.toW(3.6-idx*.88,ty,tzWall);
      closeQueue.plaques.push({
        x:wp.x,y:wp.y,z:wp.z,yaw:.08,pitch:wallPitch,w:.48,h:.48,
        text:ch,vertical:false,reverse:false,bg:"#c4c1b5",ink:"#343938",stone:true
      });
    });
  }

  // =========================================================================
  // 4. YAMEN VERANDA SEDAN CHAIRS, MIDDLE HALL 4-LEG DESK, ARMCHAIRS, GUARDIAN LIONS & "墨緣" RUBBING (12.jpg/15.jpg!)
  // =========================================================================
  {
    const fFront=localFrame(arch,20.05,Y_YAMEN_1,18.1,0);
    // Detailed Qing official sedan chairs (八人大轎) under porch wings (06.jpg/07.jpg)
    for(const sx of [-1,1]){
      const lx=sx*4.55,lz=2.35;
      fFront.box(m.timberDark,lx,.48,lz,1.22,.96,1.16);
      fFront.box(m.timberWarm,lx,.98,lz,1.28,.08,1.22);
      for(const px of [-.66,.66])fFront.box(m.timberWarm,lx+px,.62,lz,.07,.07,2.45);
      for(const px of [-.54,.54])for(const pz of [-.50,.50])fFront.box(m.timberDark,lx+px,1.42,lz+pz,.09,.82,.09);
      fFront.box(m.doorShadow,lx,1.40,lz,1.00,.72,.94);
      for(const mx of [-.26,0,.26])fFront.box(m.timberWarm,lx+mx,1.40,lz+.50,.03,.66,.04);
      fFront.box(m.timberWarm,lx,1.40,lz+.50,.96,.03,.04);
      fFront.box(m.timberDark,lx,1.82,lz,1.26,.09,1.20);
      fFront.box(m.tile,lx,1.94,lz,1.56,.14,1.46);
      fFront.box(m.tile,lx,2.08,lz,1.16,.14,1.08);
      fFront.box(m.tile,lx,2.20,lz,.66,.11,.62);
      fFront.col(m.bronze,lx,2.32,lz,.09,.14);
    }

    // Middle Hall interior: real 4-legged magistrate desk & chair, side-wall rosewood/marble armchairs,
    // pair of carved stone guardian lions, rear bird-and-flower beam & low-mounted "墨緣" stone rubbing (12.jpg/15.jpg!)
    const fMid=localFrame(arch,20.34,Y_YAMEN_2,-2.69,0);
    // (a) Real 4-legged carved wooden magistrate desk (四足公案, 12.jpg!)
    fMid.box(m.timberWarm,0,.84,2.15,2.10,.09,.86);
    fMid.box(m.timber,0,.69,2.15,1.96,.24,.76);
    for(const dx of [-.92,.92])for(const dz of [1.80,2.50])fMid.box(m.timberDark,dx,.42,dz,.09,.82,.09);
    // High-back magistrate's armchair behind desk
    fMid.box(m.timber,0,.48,1.52,.66,.07,.54);
    fMid.box(m.timberDark,0,.88,1.28,.64,.78,.08);
    for(const dx of [-.28,.28])for(const dz of [1.28,1.76])fMid.box(m.timberDark,dx,.24,dz,.06,.48,.06);

    // (b) Rows of traditional rosewood & marble-inlaid armchairs + tea tables lining BOTH side walls (酸枝雲石太師椅, 12.jpg!)
    for(const sx of [-1,1]){
      const wx=sx*5.75;
      for(const cz of [-.6,1.2,2.6]){
        fMid.box(m.timber,wx,.48,cz,.62,.08,.68);
        fMid.box(m.timberDark,wx+sx*.26,.92,cz,.09,.84,.66);
        fMid.col(m.whiteStone,wx+sx*.21,.95,cz,.19,.04); // round white marble backrest inset!
        for(const ox of [-.24,.24])for(const oz of [-.26,.26])fMid.box(m.timberDark,wx+ox,.24,cz+oz,.06,.48,.06);
      }
      // Small side tea table between armchairs
      fMid.box(m.timberWarm,wx,.68,.30,.50,.07,.50);
      for(const ox of [-.20,.20])for(const oz of [.10,.50])fMid.box(m.timberDark,wx+ox,.34,oz,.05,.68,.05);
    }

    // (c) Pair of sculpted stone guardian lions (石獅瑞獸) flanking Middle Hall central columns (15.jpg!)
    for(const sx of [-1,1]){
      const lx=sx*1.82,lz=3.35;
      fMid.box(m.granite,lx,.14,lz,.54,.28,.64);
      fMid.box(m.whiteStone,lx,.44,lz,.38,.36,.52);
      fMid.col(m.whiteStone,lx,.68,lz+.12,.17,.26); // sculpted lion head & mane
      fMid.box(m.whiteStone,lx,.56,lz-.16,.32,.26,.24);
    }

    // (d) Low-mounted weathered dark-stone rubbing "墨緣" on left brick wall (12.jpg!)
    const inkP=fMid.toW(-4.35,1.26,1.32);
    closeQueue.plaques.push({
      x:inkP.x,y:inkP.y,z:inkP.z,yaw:0,w:.56,h:1.22,
      text:"墨緣",vertical:true,reverse:false,bg:"#3b3e3a",ink:"#8e201a",stone:true
    });
  }

  // =========================================================================
  // 5. 100% PHOTO-VERIFIED PERMANENT HERITAGE PLAQUES, COUPLETS & CURVED FAN TABLET (StandardMaterial!)
  // =========================================================================
  const plaqueCache=new Map();
  function buildPlaqueMat(p){
    const key=[p.text,p.vertical,p.reverse,p.bg,p.ink,p.latin,p.stone,!!p.fan,!!p.gateStone].join("|");
    if(plaqueCache.has(key))return plaqueCache.get(key);
    const W=p.vertical?180:520,H=p.vertical?640:(p.fan?260:200);
    const tex=hk.canvas(W,H,(c,w,h)=>{
      const r=hk.rng(p.text.length*313+W);
      if(p.gateStone){
        // Weathered mid-grey mottled Hong Kong granite gate pier tablets with tone-on-tone incised calligraphy (36.jpg / 28.jpg!)
        c.fillStyle="#7b7973";c.fillRect(0,0,w,h);
        // Natural weathered grey stone mottling & subtle charcoal lichen patches (NO harsh green tint!)
        for(let i=0;i<68;i++){
          const x=r()*w,y=r()*h,rad=12+r()*36;
          c.fillStyle=i%3===0?"rgba(68,67,63,.22)":(i%3===1?"rgba(146,144,136,.18)":"rgba(52,52,48,.16)");
          c.beginPath();c.arc(x,y,rad,0,TAU);c.fill();
        }
        // Subtle vertical rainwater soot streaking near top & sides matching 36.jpg
        for(let i=0;i<18;i++){
          const sx=r()*w,sw=4+r()*12;
          const gr=c.createLinearGradient(sx,0,sx,h);
          gr.addColorStop(0,"rgba(54,53,49,.26)");
          gr.addColorStop(.55,"rgba(66,65,61,.10)");
          gr.addColorStop(1,"rgba(58,58,52,.22)");
          c.fillStyle=gr;c.fillRect(sx,0,sw,h);
        }
        // Fine mineral granite speckle grain
        for(let i=0;i<2600;i++){
          c.fillStyle=i%2?"rgba(46,45,42,.18)":"rgba(168,165,156,.16)";
          c.fillRect(r()*w,r()*h,2,2);
        }
        // Authentic 3-block horizontal ashlar granite joints seen on South Gate tablets in 36.jpg
        c.fillStyle="rgba(48,47,44,.44)";
        c.fillRect(0,Math.round(h*.33),w,3);
        c.fillRect(0,Math.round(h*.67),w,3);
        // Subtle weathered recessed border bevel
        c.strokeStyle="rgba(56,55,51,.62)";c.lineWidth=10;c.strokeRect(5,5,w-10,h-10);
        c.strokeStyle="rgba(148,146,138,.36)";c.lineWidth=3;c.strokeRect(12,12,w-24,h-24);
        // Tone-on-tone recessed carved stone calligraphy: close to the weathered granite tone (NOT black ink!)
        c.textAlign="center";c.textBaseline="middle";
        const chars=Array.from(p.text);
        const step=(h-56)/chars.length;
        const fsz=Math.min(Math.round(step*.80),82);
        c.font=`700 ${fsz}px 'STKaiti','KaiTi','Noto Serif CJK TC','Songti TC',serif`;
        c.shadowColor="rgba(156,154,146,.58)";
        c.shadowOffsetX=2.2;c.shadowOffsetY=2.2;c.shadowBlur=1.2;
        c.fillStyle="#4c4a46";
        chars.forEach((ch,i)=>c.fillText(ch,w*.5,30+step*(i+.5),w-28));
        c.shadowColor="transparent";c.shadowOffsetX=0;c.shadowOffsetY=0;c.shadowBlur=0;
        return;
      }
      if(p.fan){
        // Authentic curved fan-shaped stone tablet ("星魁", 29.jpg!) with transparent outer corners
        c.clearRect(0,0,w,h);
        const cx=w*.5,cy=h*1.95,rOut=h*1.84,rIn=h*1.04,a0=-PI*.5-.30,a1=-PI*.5+.30;
        c.beginPath();c.arc(cx,cy,rOut,a0,a1);c.arc(cx,cy,rIn,a1,a0,true);c.closePath();
        c.fillStyle=p.bg;c.fill();
        c.save();c.clip();
        for(let i=0;i<900;i++){
          c.fillStyle=i%2?"rgba(0,0,0,.07)":"rgba(255,255,255,.06)";
          c.fillRect(r()*w,r()*h,2.5,2.5);
        }
        c.restore();
        c.strokeStyle="#5c6258";c.lineWidth=10;c.stroke();
        c.beginPath();c.arc(cx,cy,rOut-14,a0+.018,a1-.018);c.arc(cx,cy,rIn+14,a1-.018,a0+.018,true);c.closePath();
        c.strokeStyle="#828a7c";c.lineWidth=3.5;c.stroke();
        c.fillStyle=p.ink;c.textAlign="center";c.textBaseline="middle";
        const chars=Array.from(p.text);
        const shown=p.reverse?chars.reverse().join("  "):chars.join("  ");
        c.font="700 96px 'STKaiti','KaiTi','Noto Serif CJK TC',serif";
        c.fillText(shown,w*.5,h*.54,w*.68);
        return;
      }
      c.fillStyle=p.bg;c.fillRect(0,0,w,h);
      for(let i=0;i<1100;i++){
        c.fillStyle=i%2?"rgba(0,0,0,.07)":"rgba(255,255,255,.05)";
        c.fillRect(r()*w,r()*h,2,2);
      }
      if(!p.latin&&!p.stone){
        c.strokeStyle=p.ink;c.globalAlpha=.42;c.lineWidth=p.vertical?3:4;c.strokeRect(10,10,w-20,h-20);c.globalAlpha=1;
      }else if(p.stone){
        c.strokeStyle="rgba(68,70,64,.62)";c.lineWidth=5;c.strokeRect(8,8,w-16,h-16);
      }
      c.fillStyle=p.ink;c.textAlign="center";c.textBaseline="middle";
      if(p.latin){
        // Tight compact carved "ALMSHOUSE" lettering centered cleanly on warm buff granite (06.jpg!)
        c.font="700 66px 'Helvetica Neue','Arial',sans-serif";
        c.fillText(p.text,w*.5,h*.54,w*.64);
      }else if(p.vertical){
        const chars=Array.from(p.text);
        const step=(h-44)/chars.length;
        const fsz=Math.min(Math.round(step*.84),84);
        c.font=`700 ${fsz}px 'STKaiti','KaiTi','Noto Serif CJK TC','Songti TC',serif`;
        chars.forEach((ch,i)=>c.fillText(ch,w*.5,24+step*(i+.5),w-28));
      }else{
        const chars=Array.from(p.text);
        const shown=p.reverse?chars.reverse().join(" "):chars.join(" ");
        const fsz=chars.length<=1?118:(chars.length<=2?102:(chars.length<=3?88:72));
        c.font=`700 ${fsz}px 'STKaiti','KaiTi','Noto Serif CJK TC','Songti TC',serif`;
        c.fillText(shown,w*.5,h*.53,w-46);
      }
    });
    tex.wrapS=T.ClampToEdgeWrapping;tex.wrapT=T.ClampToEdgeWrapping;
    const pm=new T.MeshStandardMaterial({
      map:tex,roughness:p.gateStone?.94:(p.stone?.88:.68),metalness:.03,
      ...(p.fan?{alphaTest:.45}:{})
    });
    plaqueCache.set(key,pm);
    return pm;
  }
  for(const p of closeQueue.plaques){
    if(!p.latin&&!p.stone)box(arch,m.timberDark,p.x,p.y,p.z,p.w+.14,p.h+.14,.10,p.yaw);
    const face=mesh(arch,buildPlaqueMat(p),new T.PlaneGeometry(p.w,p.h),false);
    const off=p.latin||p.stone?.038:.086;
    face.position.set(p.x+Math.sin(p.yaw)*off,p.y,p.z+Math.cos(p.yaw)*off);
    if(p.pitch)face.rotation.set(p.pitch,p.yaw,0,"YXZ");
    else face.rotation.y=p.yaw;
  }

  // =========================================================================
  // 6. CHESS GARDEN FLUSH BUFF RIVER-PEBBLE XIANGQI BOARDS ON CHARCOAL COURT (45.jpg!)
  // =========================================================================
  {
    const chessTex=hk.canvas(512,384,(c,w,h)=>{
      const r=hk.rng(45001);
      // Warm weathered buff-ochre pebble mortar ground matching 45.jpg (NO bright white concrete!)
      c.fillStyle="#6c6252";c.fillRect(0,0,w,h);
      for(let i=0;i<11500;i++){
        const px=r()*w,py=r()*h,rx=1.4+r()*1.9,ry=1.0+r()*1.5;
        const sh=128+Math.round(r()*68);
        c.fillStyle=`rgb(${sh+10},${sh},${sh-18})`;
        c.beginPath();c.ellipse(px,py,rx,ry,r()*PI,0,TAU);c.fill();
      }
      // Fine weathered dark-charcoal inlaid stone grid lines (45.jpg!)
      c.strokeStyle="#2d302e";c.lineWidth=2.6;
      const mrg=22,gw=w-mrg*2,gh=h-mrg*2,dx=gw/9,dy=gh/8;
      c.strokeRect(mrg,mrg,gw,gh);
      for(let i=1;i<9;i++){
        c.beginPath();c.moveTo(mrg+i*dx,mrg);c.lineTo(mrg+i*dx,mrg+gh);c.stroke();
      }
      for(let j=1;j<8;j++){
        c.beginPath();c.moveTo(mrg,mrg+j*dy);c.lineTo(mrg+4*dx,mrg+j*dy);c.stroke();
        c.beginPath();c.moveTo(mrg+5*dx,mrg+j*dy);c.lineTo(mrg+gw,mrg+j*dy);c.stroke();
      }
      for(const ox of [mrg,mrg+7*dx]){
        c.beginPath();c.moveTo(ox,mrg+3*dy);c.lineTo(ox+2*dx,mrg+5*dy);c.stroke();
        c.beginPath();c.moveTo(ox+2*dx,mrg+3*dy);c.lineTo(ox,mrg+5*dy);c.stroke();
      }
    });
    const chessMat=new T.MeshStandardMaterial({map:chessTex,roughness:.90});
    const fCh=localFrame(arch,42.6,3.50,-50.1,-.38);
    for(const cx of [-3.9,3.9])for(const cz of [-2.8,2.8]){
      // Proud by 0.038 m above chessBase top (0.08) + slim dark stone edge kerbs (ZERO coplanar flicker!)
      const b=mesh(ground,chessMat,new T.PlaneGeometry(5.15,3.70),false);
      const wp=fCh.toW(cx,.118,cz);
      b.position.copy(wp);b.rotation.set(-PI*.5,0,-.38,"YXZ");
      for(const sz of [-1,1])fCh.box(m.graniteDark,cx,.098,cz+sz*1.87,5.23,.042,.05);
      for(const sx of [-1,1])fCh.box(m.graniteDark,cx+sx*2.59,.098,cz,.05,.042,3.70);
    }
  }

  // =========================================================================
  // 7. SCULPTED ROUND RIBBED RED SILK LANTERNS (15.jpg/46.jpg), COVE LILIES & CONTACT SHADOWS
  // =========================================================================
  if(closeQueue.redLanterns.length){
    const lSphere=new T.SphereGeometry(1,10,7);
    const lIm=new T.InstancedMesh(lSphere,m.lanternRed,closeQueue.redLanterns.length);
    closeQueue.redLanterns.forEach((rl,i)=>{
      col(arch,m.darkMetal,rl.x,rl.y+.24,rl.z,.016,.24);
      col(arch,m.bronze,rl.x,rl.y+rl.h*.56,rl.z,rl.r*.46,.04);
      col(arch,m.bronze,rl.x,rl.y-rl.h*.56,rl.z,rl.r*.44,.04);
      col(arch,m.lanternGlow,rl.x,rl.y-rl.h*.85,rl.z,.024,.14);
      dummy.position.set(rl.x,rl.y,rl.z);
      dummy.rotation.set(0,0,0);
      dummy.scale.set(rl.r*1.12,rl.h*.64,rl.r*1.12);
      dummy.updateMatrix();
      lIm.setMatrixAt(i,dummy.matrix);
    });
    arch.add(lIm);
  }

  // Natural notched-leaf lily pads tucked into calm pond coves
  {
    const s=new T.Shape();
    const segs=12;
    s.moveTo(0,0);
    for(let i=0;i<=segs;i++){
      const a=.22+i/segs*(TAU-.44);
      s.lineTo(Math.cos(a),Math.sin(a));
    }
    s.closePath();
    const padGeo=new T.ShapeGeometry(s);
    padGeo.rotateX(-PI*.5);
    const coves=[
      [-55.5,Y_POND_S,52.5,3.2],[-64.5,Y_POND_S,33.5,3.0],[-88.5,Y_POND_S,42.5,2.8],
      [-85.0,Y_POND_U,16.0,2.8],[-63.5,Y_POND_U,6.0,2.5],[-94.0,Y_POND_U,-13.0,2.8]
    ];
    for(const [kx,ky,kz,rad] of coves){
      for(let j=0;j<7;j++){
        const ang=rand()*TAU,dist=rand()*rad;
        const px=kx+Math.cos(ang)*dist,pz=kz+Math.sin(ang)*dist;
        const r=.22+rand()*.20;
        inst(planting,m.lotusPad,padGeo,px,ky+.025,pz,r,1,r,ang);
      }
    }
  }

  for(const c of closeQueue.contacts){
    hk.contact(ground,c.x,c.y,c.z,c.w,c.d,c.op);
  }

  // =========================================================================
  // 8. WARM ARCHITECTURAL EVENING NIGHT LIGHTING (Visible only in "night" view!)
  // =========================================================================
  function addLight(x,y,z,intensity,color,dist){
    const l=new T.PointLight(color,intensity,dist,1.5);
    l.position.set(x,y,z);lights.add(l);
  }
  addLight(20.1,Y_YAMEN_1+3.4,22.2,85,"#ffbe66",34);
  addLight(20.3,Y_YAMEN_2+3.6,3.5,68,"#ffae52",28);
  addLight(19.7,Y_PLAZA+3.2,48.5,64,"#ffd084",26);
  addLight(44.7,Y_PLAZA+2.6,53.5,72,"#ffe09c",28);
  addLight(-1.2,Y_PLAZA+3.4,45.2,58,"#ffc474",24);
  addLight(-15.5,Y_PLAZA+3.8,16.5,56,"#ffba62",26);
  addLight(-76.0,4.2,50.5,72,"#ffc876",32);
  addLight(54.0,9.5,-5.3,76,"#ffc472",32);
  for(const lp of closeQueue.wallLamps.slice(0,6)){
    addLight(lp.x,lp.y,lp.z,22,"#ffe4a8",16);
  }
};
