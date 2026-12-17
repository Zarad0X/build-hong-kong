/* Hong Kong Coliseum (紅館), above the MTR Hung Hom Station podium.
 * Local +z faces the harbour (Blue Gate), -z faces Cheong Wan Road / Hung Hom Station
 * (Yellow Gate), -x faces the main west piazza (Green Gate), +x faces east (Red Gate).
 * OSM way 33613733 fixes the footprint; published AA/BB sections fix the inverted-pyramid
 * profile elevations (concourse 4.30 m, soffit 7.37–19.50 m, fascia 19.50–24.23 m,
 * roof 29.10 m). Present-day cool-white reflective roof coating, fluted soffit/fascia ribs,
 * Green Gate turquoise foyer, upturned steel-tree canopy, five lattice shade structures,
 * flagpole row and station approaches follow 2021–2026 field photographs and LCSD records.
 */
window.buildHongKongColiseum=function buildHongKongColiseum(detail){
  const T=window.THREE;
  const root=new T.Group();
  root.name="hong_kong_coliseum";
  const hk=window.makeHKFinishes(root,detail),{far,atlas}=hk;
  const group=(name,parent=root)=>{
    const result=new T.Group();
    result.name=name;
    parent.add(result);
    return result;
  };
  const structure=group("coliseum_inverted_pyramid");
  const rooftop=group("coliseum_space_frame_roof_cover");
  const concourse=group("coliseum_four_gates_and_concourse");
  const westFoyer=group("coliseum_green_gate_and_foyer");
  const site=group("coliseum_piazza_and_podium");
  const furniture=group("coliseum_piazza_fittings");
  const northLanding=group("coliseum_station_approach");
  const nightGroup=group("coliseum_night_lighting");
  nightGroup.visible=false;
  const interiorLight=group("coliseum_foyer_fill_lights");
  interiorLight.visible=false;

  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const up=v(0,1,0);
  const mat=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.82,...options});
  const cube=new T.BoxGeometry(1,1,1);
  const pole=new T.CylinderGeometry(1,1,1,far?6:10);
  const ring=new T.TorusGeometry(1,.012,far?5:8,far?36:72);
  const lampCover=new T.ConeGeometry(1,1,4);
  const textPlane=new T.PlaneGeometry(1,1);
  const item=new T.Object3D();
  const noRotation=new T.Quaternion();
  const flatRotation=new T.Quaternion().setFromAxisAngle(v(1,0,0),Math.PI/2);
  const batches=new Map();

  function batch(parent,geometry,material,position,scale,rotation=noRotation){
    const key=`${parent.id}/${geometry.id}/${material.id}`;
    if(!batches.has(key)) batches.set(key,{parent,geometry,material,matrices:[]});
    item.position.copy(position);
    item.scale.set(...scale);
    item.quaternion.copy(rotation);
    item.updateMatrix();
    batches.get(key).matrices.push(item.matrix.clone());
  }
  const box=(parent,material,w,h,d,x,y,z)=>batch(parent,cube,material,v(x,y,z),[w,h,d]);
  const cylinder=(parent,material,r,h,x,y,z)=>batch(parent,pole,material,v(x,y,z),[r,h,r]);
  function beam(parent,material,a,b,w,d=w,rounded=false){
    const delta=b.clone().sub(a);
    const len=delta.length();
    if(len<1e-5) return;
    const rotation=new T.Quaternion().setFromUnitVectors(up,delta.multiplyScalar(1/len));
    batch(parent,rounded?pole:cube,material,a.clone().lerp(b,.5),[w,len,d],rotation);
  }
  function mesh(parent,geometry,material){
    const result=new T.Mesh(geometry,material);
    parent.add(result);
    return result;
  }
  function seedRandom(seed){
    return ()=>{
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return seed/4294967296;
    };
  }
  function art(width,height,paint,repeat=false){
    const canvas=document.createElement("canvas");
    canvas.width=width;canvas.height=height;
    paint(canvas.getContext("2d"),width,height);
    const texture=new T.CanvasTexture(canvas);
    texture.colorSpace=T.SRGBColorSpace;
    texture.anisotropy=far?2:8;
    if(repeat) texture.wrapS=texture.wrapT=T.RepeatWrapping;
    return texture;
  }
  function tiles(seed,columns,rows,base,wash,joint,stagger=false){
    return art(far?256:512,far?256:512,(ctx,width,height)=>{
      const rand=seedRandom(seed);
      const dx=width/columns,dy=height/rows;
      for(let row=0;row<rows;row++){
        const offset=stagger&&row%2?dx*.5:0;
        for(let col=-1;col<columns;col++){
          const x=col*dx+offset,y=row*dy;
          const tone=(rand()-.5)*wash;
          ctx.fillStyle=`rgb(${base.map(c=>Math.max(0,Math.min(255,Math.round(c+tone)))).join(",")})`;
          ctx.fillRect(x,y,dx+.2,dy+.2);
          ctx.fillStyle=`rgba(44,45,42,${joint})`;
          ctx.fillRect(x,y,1.4,dy);ctx.fillRect(x,y,dx,1.5);
          ctx.fillStyle="rgba(252,250,244,.14)";
          ctx.fillRect(x+1.4,y+1.5,dx-1.4,1);
          ctx.fillRect(x+1.4,y+1.5,.7,dy-1.5);
        }
      }
      const specks=far?1200:5400;
      for(let i=0;i<specks;i++){
        const alpha=rand()*.07;
        ctx.fillStyle=rand()>.5?`rgba(255,255,255,${alpha})`:`rgba(42,38,32,${alpha})`;
        ctx.fillRect(rand()*width,rand()*height,rand()*2.8+.6,rand()*2.0+.5);
      }
    },true);
  }
  // Ribbed precast architectural cladding texture for the inverted-pyramid soffit and fascia.
  function ribbedCladding(columns,rows,seed,bump=false,coolWhite=false){
    const w=far?512:1024,h=far?384:768;
    const texture=art(w,h,(ctx,W,H)=>{
      const rnd=seedRandom(seed);
      const pw=W/columns,ph=H/rows;
      for(let col=0;col<columns;col++){
        const colTone=(rnd()-.5)*6;
        for(let row=0;row<rows;row++){
          const x=col*pw,y=row*ph;
          const base=coolWhite?236:228;
          const l=base+colTone+(rnd()-.5)*5;
          if(bump){
            ctx.fillStyle="#8a8a8a";
            ctx.fillRect(x,y,pw+.3,ph+.3);
            ctx.fillStyle="#484848";
            ctx.fillRect(x,y,2.8,ph);
            ctx.fillRect(x,y,pw,1.8);
            ctx.fillStyle="#ababab";
            ctx.fillRect(x+2.8,y+1.8,2.2,ph-1.8);
          }else{
            const g=ctx.createLinearGradient(x,y,x+pw,y+ph*.4);
            g.addColorStop(0,`rgb(${l+2},${l+2},${coolWhite?l+3:l-1})`);
            g.addColorStop(.5,`rgb(${l-3},${l-3},${coolWhite?l-1:l-7})`);
            g.addColorStop(1,`rgb(${l-9},${l-9},${coolWhite?l-6:l-13})`);
            ctx.fillStyle=g;
            ctx.fillRect(x,y,pw+.3,ph+.3);
            // Deep vertical panel seam & subtle rib shadow
            ctx.fillStyle="rgba(56,58,60,.36)";
            ctx.fillRect(x,y,2.4,ph);
            ctx.fillStyle="rgba(68,69,66,.26)";
            ctx.fillRect(x,y,pw,1.5);
            // Highlight on adjacent rib arris
            ctx.fillStyle="rgba(255,255,252,.42)";
            ctx.fillRect(x+2.5,y+1.5,1.5,ph-1.5);
          }
        }
      }
      if(!bump){
        const specks=far?2500:14000;
        for(let i=0;i<specks;i++){
          ctx.fillStyle=rnd()>.46?"rgba(55,56,52,.075)":"rgba(255,255,255,.14)";
          ctx.fillRect(rnd()*W,rnd()*H,.5+rnd()*1.8,.5+rnd()*1.8);
        }
      }
    },true);
    if(bump) texture.colorSpace=T.NoColorSpace;
    return texture;
  }
  function shellSurface(parent,material,corners,uvs){
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.Float32BufferAttribute(corners.flat(),3));
    geometry.setAttribute("uv",new T.Float32BufferAttribute(uvs.flat(),2));
    geometry.setIndex([0,1,2,0,2,3]);
    geometry.computeVertexNormals();
    return mesh(parent,geometry,material);
  }
  function surface(parent,material,polygon,elevation,repeat=4,holes=[]){
    const vertices=polygon.concat(...holes);
    const positions=vertices.flatMap(([x,z])=>[x,elevation,z]);
    const toPoints=loop=>loop.map(([x,z])=>new T.Vector2(x,z));
    const points=toPoints(vertices);
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.Float32BufferAttribute(positions,3));
    geometry.setAttribute("uv",new T.Float32BufferAttribute(vertices.flatMap(([x,z])=>[x/repeat,z/repeat]),2));
    const triangles=T.ShapeUtils.triangulateShape(toPoints(polygon),holes.map(toPoints));
    geometry.setIndex(triangles.flatMap(([a,b,c])=>{
      const ab=points[b].clone().sub(points[a]),ac=points[c].clone().sub(points[a]);
      return ab.cross(ac)>0?[a,c,b]:[a,b,c];
    }));
    geometry.computeVertexNormals();
    return mesh(parent,geometry,material);
  }
  function rectangle(parent,material,x,z,w,d,y,repeat){
    return surface(parent,material,[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]],y,repeat);
  }
  function profileRing(x,z,y){
    return [[-x,y,z],[x,y,z],[x,y,-z],[-x,y,-z]];
  }
  function skin(parent,materials,lower,upper,repeatX,repeatY,weather){
    for(let i=0;i<4;i++){
      const next=(i+1)%4;
      const lo=Math.hypot(lower[next][0]-lower[i][0],lower[next][2]-lower[i][2])/2/repeatX;
      const hi=Math.hypot(upper[next][0]-upper[i][0],upper[next][2]-upper[i][2])/2/repeatX;
      const run=i%2===0?upper[i][2]-lower[i][2]:upper[i][0]-lower[i][0];
      const rise=Math.hypot(upper[i][1]-lower[i][1],run)/repeatY;
      shellSurface(parent,materials[i%materials.length],
        [lower[i],lower[next],upper[next],upper[i]],[[-lo,0],[lo,0],[hi,rise],[-hi,rise]]);
      if(weather&&!far){
        const normal=v(...lower[next]).sub(v(...lower[i])).cross(v(...upper[i]).sub(v(...lower[i]))).normalize();
        const corners=[lower[i],lower[next],upper[next],upper[i]].map(pos=>v(...pos).addScaledVector(normal,.016).toArray());
        const atlasUV=[[.5-lo/(2*hi),0],[.5+lo/(2*hi),0],[1,1],[0,1]];
        const weatherUV=i%2===0?atlasUV:atlasUV.map(([u,vv])=>[1-u,vv]);
        shellSurface(parent,weather,corners,weatherUV);
      }
    }
  }

  // Materials: calibrated to May 2024 & April 2021 field photos (crisp pale cool-white shell
  // and solar-reflective white standing-seam roof, brushed metalwork, metric stone paving).
  const stone=mat(0xd3cfc6,{roughness:.84});
  const parapet=mat(0xe1ddd4,{roughness:.78});
  const cutStone=mat(0xb2afa6,{roughness:.82});
  const paleRoofMetal=mat(0xc8ccc9,{roughness:.54,metalness:.26});
  const roofTrim=mat(0xd6d9d5,{metalness:.28,roughness:.46});
  const copingDark=mat(0x63686a,{metalness:.36,roughness:.48});
  // Reflective solar-coated white standing-seam roof membrane (2024 aerial & elevation evidence)
  const roofMembrane=art(far?384:1024,far?384:1024,(ctx,W,H)=>{
    ctx.fillStyle="#d8dcd9";ctx.fillRect(0,0,W,H);
    const rand=seedRandom(312);
    const seamStep=W/64;
    for(let x=0;x<W;x+=seamStep){
      const tone=Math.round(214+rand()*12);
      ctx.fillStyle=`rgb(${tone},${tone+2},${tone+2})`;
      ctx.fillRect(x,0,seamStep,H);
      ctx.fillStyle="rgba(128,136,138,.42)";
      ctx.fillRect(x,0,Math.max(1,W/512),H);
      ctx.fillStyle="rgba(252,254,255,.45)";
      ctx.fillRect(x+Math.max(1,W/512),0,Math.max(1,W/768),H);
    }
    // Subtle weathering & maintenance patches
    for(const [rx,ry,rw,rh,fill] of [[.74,.04,.16,.21,"#ccd1cf"],[.58,.12,.13,.42,"#d3d7d5"],
      [.28,.82,.23,.12,"#c6cbca"],[.04,.12,.24,.14,"#d6dad8"],[.19,.16,.20,.11,"#ced2d0"]]){
      ctx.globalAlpha=.34;ctx.fillStyle=fill;ctx.fillRect(rx*W,ry*H,rw*W,rh*H);
    }
    // Roof perimeter drainage gutter line & walkway track
    ctx.globalAlpha=.35;ctx.strokeStyle="#8b9294";ctx.lineWidth=Math.max(2,W/256);
    ctx.strokeRect(W*.022,H*.022,W*.956,H*.956);
    for(let i=0;i<(far?1200:7500);i++){
      ctx.globalAlpha=rand()*.07;ctx.fillStyle=rand()>.5?"#ffffff":"#6e7376";
      ctx.fillRect(rand()*W,rand()*H,rand()*3.5+.4,rand()*3.5+.4);
    }
    ctx.globalAlpha=1;
  });
  const roofBase=mat(0xdce0de,{map:roofMembrane,roughness:.74,metalness:.06});
  const roofSkirtMap=ribbedCladding(24,3,14,false,true);
  const roofSkirt=mat(0xe0e3e0,{map:roofSkirtMap,roughness:.66,metalness:.08});
  const ceramic=ribbedCladding(12,6,27,false,false);
  const ceramicBump=ribbedCladding(12,6,27,true,false);
  const fasciaPanels=ribbedCladding(16,2,28,false,true);
  const fasciaBump=ribbedCladding(16,2,28,true,true);
  function panelWeather(side,soffitFlag){
    const texture=art(1024,256,(ctx,w,h)=>{
      const rnd=seedRandom(187+side);
      const wash=ctx.createLinearGradient(0,0,0,h);
      if(soffitFlag){
        wash.addColorStop(0,"rgba(56,58,54,.10)");
        wash.addColorStop(.82,"rgba(70,68,62,.02)");
        wash.addColorStop(1,"rgba(44,46,44,.22)");
      }else{
        wash.addColorStop(0,"rgba(58,60,60,.26)");
        wash.addColorStop(.18,"rgba(66,68,66,.04)");
        wash.addColorStop(1,"rgba(60,60,56,.14)");
      }
      ctx.fillStyle=wash;ctx.fillRect(0,0,w,h);
      for(let i=0;i<(soffitFlag?44:110);i++){
        const x=rnd()*w,y=soffitFlag?h-rnd()*30:rnd()*10;
        const len=6+rnd()**1.8*(soffitFlag?22:95);
        const edge=soffitFlag?Math.max(0,y-len):y;
        const streak=ctx.createLinearGradient(x,edge,x,edge+len);
        streak.addColorStop(soffitFlag?1:0,`rgba(55,56,52,${(.035+rnd()*.18).toFixed(2)})`);
        streak.addColorStop(soffitFlag?0:1,"rgba(70,70,66,0)");
        ctx.fillStyle=streak;
        ctx.fillRect(x,edge,.8+rnd()**2*8,len);
      }
    });
    return new T.MeshBasicMaterial({map:texture,transparent:true,opacity:soffitFlag?.58:.48,depthWrite:false,toneMapped:false});
  }
  const soffitMats=[0xeae8e0,0xe5e3da,0xdcdad2,0xe3e1d9].map(color=>mat(color,{
    map:ceramic,bumpMap:ceramicBump,bumpScale:.048,roughness:.76,
    emissiveMap:ceramic,emissive:0xd4cfc2,emissiveIntensity:.18
  }));
  const fasciaMats=[mat(0xf4f4f0,{
    map:fasciaPanels,bumpMap:fasciaBump,bumpScale:.036,roughness:.68,
    emissiveMap:fasciaPanels,emissive:0xdcdcd4,emissiveIntensity:.12
  })];
  const ribMat=mat(0xe6e6e0,{roughness:.72});
  const fasciaRibMat=mat(0xf0f1ec,{roughness:.64});
  const shadowGroove=mat(0x7c8082,{roughness:.82});
  const soffitWeather=panelWeather(1,true);
  const fasciaWeather=panelWeather(3,false);
  const vent=mat(0x30363a,{metalness:.26,roughness:.64});
  const ventFrame=mat(0x888d8b,{metalness:.30,roughness:.50});
  const steel=mat(0xadb3b2,{metalness:.42,roughness:.38});
  const whiteSteel=mat(0xeef0ea,{metalness:.18,roughness:.42});
  const canopySteel=mat(0xe6eae5,{metalness:.22,roughness:.40});
  const roofMast=mat(0xbcc0bc,{metalness:.46,roughness:.36});
  const louver=mat(0x525756,{metalness:.28,roughness:.58});
  const shadow=mat(0x282d2f,{roughness:.88});
  const innerWall=mat(0x9a9488,{roughness:.80});
  const innerFloor=mat(0xb8b2a2,{roughness:.74});
  const concourseGlass=mat(0x243b42,{roughness:.18,metalness:.24});
  const foyerGlass=mat(0x3b7a72,{roughness:.16,metalness:.20,transparent:true,opacity:.62,depthWrite:false});
  const foyerGlassAlt=mat(0x4c8d82,{roughness:.18,metalness:.18,transparent:true,opacity:.56,depthWrite:false});
  const canopyGlass=mat(0xc2d8d6,{roughness:.16,metalness:.18,transparent:true,opacity:.36,depthWrite:false,side:T.DoubleSide});
  const boxGlass=mat(0x9cb9b6,{roughness:.20,metalness:.18,transparent:true,opacity:.34,depthWrite:false});
  const lampHead=mat(0x404646,{metalness:.32,roughness:.52});
  const lampLens=mat(0xf5f0dc,{emissive:0xf2c574,emissiveIntensity:.35,roughness:.4});
  const warmGlow=new T.MeshBasicMaterial({color:0xffe4ad,toneMapped:false});
  const coolGlow=new T.MeshBasicMaterial({color:0xe5f6f3,toneMapped:false});
  const roadAsphalt=mat(0x64686a,{roughness:.92});
  const roadConcrete=mat(0x9b9e9c,{map:tiles(413,4,4,[168,171,169],12,.30),roughness:.88});
  const redBrick=mat(0x9e635a,{map:tiles(419,14,18,[168,108,98],22,.36,true),roughness:.88});
  const yellowLine=mat(0xd7b33a,{roughness:.76});
  const blackRail=mat(0x272c2e,{metalness:.35,roughness:.46});
  const bollardGrey=mat(0x7c8284,{metalness:.28,roughness:.54});

  // Register reusable architectural finishes (glass keys match across far & mapExterior!)
  hk.glass("concourse",concourseGlass,.52,28,1.55);
  hk.glass("foyer",foyerGlass,.44,24,1.74);
  hk.glass("canopy",canopyGlass,.40,20,3.0);
  if(!far){
    hk.glass("foyerAlt",foyerGlassAlt,.38,24,1.74);
    hk.glass("boxGlass",boxGlass,.32,16,1.8);
    for(const m of [steel,whiteSteel,canopySteel,roofTrim,roofMast,paleRoofMetal]) hk.satin(m,.34);
  }

  function tactileTexture(color,ridge){
    return art(256,256,(ctx,w,h)=>{
      ctx.fillStyle=color;ctx.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=64){
        ctx.fillStyle="rgba(73,62,46,.28)";ctx.fillRect(0,y,w,1.8);
        for(const x of [27,78,128,179,230]){
          ctx.fillStyle="rgba(89,58,39,.24)";ctx.fillRect(x+1,y+6,10,53);
          ctx.fillStyle=ridge;ctx.fillRect(x,y+5,8,52);
        }
      }
    },true);
  }
  const tactile=mat(0xc7ad6f,{map:tactileTexture("#c4aa62","#ebd49b")});
  const pavers=mat(0xb8b6b0,{map:tiles(911,8,10,[194,193,188],18,.42,true),roughness:.88});
  const pavedLane=mat(0xa8a6a0,{map:tiles(971,7,9,[176,175,170],14,.36,true),roughness:.88});
  const undercroftPavers=mat(0x88847c,{map:tiles(317,7,9,[180,176,166],12,.30,true),roughness:.88});
  const paverDark=mat(0x636765,{map:tiles(156,7,9,[174,174,168],18,.30,true),roughness:.86});
  const entryPavers=mat(0xcac7bc,{map:tiles(270,6,8,[204,200,191],17,.30,true),roughness:.84});
  const terracotta=mat(0xb89672,{map:tiles(71,12,6,[198,176,152],18,.33,true),roughness:.86});
  if(!far){
    hk.masonry(pavers,1.6,1.2,1);
    hk.masonry(entryPavers,1.4,1.1,1);
    hk.masonry(stone,2.4,1.2,2);
    hk.masonry(parapet,2.0,1.0,2);
  }
  const pavingEdge=mat(0xa2a29b,{roughness:.80});
  const podiumEdge=mat(0x8c8d87,{roughness:.84});
  const soil=mat(0x524c3c,{roughness:.95});
  const awningFabric=mat(0xe6e3d4,{side:T.DoubleSide,transparent:true,opacity:.84,depthWrite:false,roughness:.7});
  const trunk=mat(0x665a42,{roughness:.92});
  const bark=mat(0x746952,{map:tiles(911,16,4,[172,165,145],21,.26),roughness:.92});
  const earth=mat(0x6e7054,{map:tiles(171,13,13,[154,158,116],36,.06),roughness:.94});
  const warmSeat=mat(0x9e7452,{roughness:.70});
  // Lush double-sided folded leaf clusters via makeHKFinishes spray (far falls back to coarse ico)
  const leafCoarse=new T.IcosahedronGeometry(1,0);
  const sprayA=far?leafCoarse:hk.spray(107,30);
  const sprayB=far?leafCoarse:hk.spray(219,28);
  const leafMats=[0x4d6b38,0x3d5c32,0x5f7b44,0x2f4d2d,0x6a824a].map(color=>
    mat(color,{vertexColors:!far,side:far?T.FrontSide:T.DoubleSide,roughness:.86}));
  const cypressMats=[0x29442a,0x315031,0x223b24].map(color=>
    mat(color,{vertexColors:!far,side:far?T.FrontSide:T.DoubleSide,roughness:.88}));
  const frondMaterial=mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.82});

  // ── 1. INVERTED PYRAMID SHELL WITH 3D FLUTED RIBS, DRIP REVEAL & COPING ──
  const soffitLo=profileRing(35.9,34.78,7.37);
  const soffitHi=profileRing(50.02,51.02,19.50);
  const roofEave=profileRing(51.77,52.82,24.23);
  const eaveTop=profileRing(51.76,52.81,24.44);
  const skirtLo=profileRing(48.15,49.2,24.29);
  const skirtHi=profileRing(45.03,46.08,29.10);

  skin(structure,soffitMats,soffitLo,soffitHi,7.65,5.95,soffitWeather);
  skin(structure,fasciaMats,soffitHi,roofEave,10.5,9.45,fasciaWeather);
  skin(structure,[roofTrim],roofEave,eaveTop,8,1);
  skin(rooftop,[ventFrame],eaveTop,skirtLo,8,3);
  skin(rooftop,[roofSkirt],skirtLo,skirtHi,6.7,3.9);
  shellSurface(rooftop,roofBase,
    [[-45.03,29.10,46.08],[45.03,29.10,46.08],[45.03,29.10,-46.08],[-45.03,29.10,-46.08]],
    [[0,0],[1,0],[1,1],[0,1]]);

  // 3D architectural ribs, corner miter seams, shadow drip channel & top coping brackets
  if(!far){
    for(let i=0;i<4;i++){
      const next=(i+1)%4;
      const a0=v(...soffitLo[i]),a1=v(...soffitLo[next]);
      const b0=v(...soffitHi[i]),b1=v(...soffitHi[next]);
      const c0=v(...roofEave[i]),c1=v(...roofEave[next]);
      const s0=v(...skirtLo[i]),s1=v(...skirtLo[next]);
      const t0=v(...skirtHi[i]),t1=v(...skirtHi[next]);
      const soffitN=a1.clone().sub(a0).cross(b0.clone().sub(a0)).normalize();
      const fasciaN=b1.clone().sub(b0).cross(c0.clone().sub(b0)).normalize();
      // Pronounced corner miter seam ribs on all 4 inverted-pyramid edges
      beam(structure,ribMat,a0.clone().addScaledVector(soffitN,.04),b0.clone().addScaledVector(soffitN,.04),.26,.22);
      beam(structure,fasciaRibMat,b0.clone().addScaledVector(fasciaN,.05),c0.clone().addScaledVector(fasciaN,.05),.28,.22);
      // Horizontal shadow drip reveal along y=19.50 soffit/fascia break & top coping lip y=24.23
      beam(structure,copingDark,b0.clone().addScaledVector(fasciaN,.03),b1.clone().addScaledVector(fasciaN,.03),.16,.14);
      beam(structure,copingDark,c0.clone().addScaledVector(fasciaN,.06),c1.clone().addScaledVector(fasciaN,.06),.20,.18);
      beam(structure,roofTrim,c0.clone().add(v(0,.22,0)).addScaledVector(fasciaN,.12),c1.clone().add(v(0,.22,0)).addScaledVector(fasciaN,.12),.26,.24);
      // Rhythmic vertical fluted precast ribs along the cantilevered soffit and upper fascia (ref6/ref7/ref11)
      const ribCount=46;
      for(let k=1;k<ribCount;k++){
        const u=k/ribCount;
        const pLo=a0.clone().lerp(a1,u).addScaledVector(soffitN,.055);
        const pHi=b0.clone().lerp(b1,u).addScaledVector(soffitN,.055);
        beam(structure,ribMat,pLo,pHi,.13,.09);
        const fLo=b0.clone().lerp(b1,u).addScaledVector(fasciaN,.05);
        const fHi=c0.clone().lerp(c1,u).addScaledVector(fasciaN,.05);
        beam(structure,fasciaRibMat,fLo,fHi,.12,.08);
      }
      // Standing-seam ridges on the sloped roof skirt
      const skirtN=s1.clone().sub(s0).cross(t0.clone().sub(s0)).normalize();
      for(let k=1;k<36;k++){
        const u=k/36;
        beam(rooftop,roofTrim,s0.clone().lerp(s1,u).addScaledVector(skirtN,.04),t0.clone().lerp(t1,u).addScaledVector(skirtN,.04),.07,.05);
      }
      // Subtle recessed horizontal expansion band mid-way up the soffit
      for(const f of [.34,.68]){
        const m0=a0.clone().lerp(b0,f).addScaledVector(soffitN,.026);
        const m1=a1.clone().lerp(b1,f).addScaledVector(soffitN,.026);
        beam(structure,shadowGroove,m0,m1,.055,.04);
      }
      // Perimeter roof parapet coping & maintenance railing along the eave gutter (visible in ref7/ref11)
      for(let k=0;k<=52;k++){
        const u=k/52;
        const ep=c0.clone().lerp(c1,u).addScaledVector(fasciaN,.05);
        beam(rooftop,roofTrim,ep.clone().add(v(0,.16,0)),ep.clone().add(v(0,.54,0)),.065,.08);
      }
      beam(rooftop,steel,c0.clone().add(v(0,.52,0)).addScaledVector(fasciaN,.05),c1.clone().add(v(0,.52,0)).addScaledVector(fasciaN,.05),.055,.055,true);
    }
  }
  const roofEdge=profileRing(45.03,46.08,29.15);
  for(let side=0;side<4;side++){
    beam(rooftop,roofTrim,v(...roofEdge[side]),v(...roofEdge[(side+1)%4]),.18,.16);
  }

  // ── 2. ROOFTOP MECHANICAL PENTHOUSES, CATWALKS, LOUVERS & LIGHTNING MASTS ──
  function ventGrille(parent,x,y,z,w,h){
    box(parent,ventFrame,w+.14,h+.13,.105,x,y,z-.015);
    box(parent,vent,w,h,.095,x,y,z+.045);
    if(!far) for(let k=-2;k<=2;k++) box(parent,steel,w,.041,.11,x,y+k*h/5,z+.08);
  }
  const services=group("coliseum_roof_vents",rooftop);
  for(const [x,z,w,d,h] of [
    [-7,-18,5.7,4.9,.75],[9.6,-18,5.5,4.8,.75],[-7.7,10.5,5.9,4.8,.75],[9.5,10.7,5.5,4.7,.75],
    [-41,-39,2.2,1.8,.55],[-23.3,40,2.1,1.8,.55],[41.6,-27.4,1.8,2.1,.55],[23,32.6,1.8,1.5,.55],[-14.5,20,3.8,3.7,.68]
  ]){
    box(services,roofTrim,w+.36,.12,d+.36,x,29.16,z);
    box(services,ventFrame,w,h,d,x,29.22+h*.5,z);
    box(services,paleRoofMetal,w+.20,.11,d+.20,x,29.22+h+.05,z);
    ventGrille(services,x,29.22+h*.5,z+d*.5,w*.86,h*.72);
    if(!far){
      ventGrille(services,x,29.22+h*.5,z-d*.5,w*.86,h*.72);
      // Top exhaust cowls / fan units on main four central units
      if(w>5){
        cylinder(services,steel,.58,.32,x-w*.22,29.22+h+.26,z);
        cylinder(services,copingDark,.66,.08,x-w*.22,29.22+h+.44,z);
        cylinder(services,steel,.58,.32,x+w*.22,29.22+h+.26,z);
        cylinder(services,copingDark,.66,.08,x+w*.22,29.22+h+.44,z);
      }
    }
  }
  // Raised roof maintenance walkways / catwalks and standing-seam ridge strips + 4 corner lightning masts
  if(!far){
    for(const z of [-18,10.6,-36,36]){
      box(services,paleRoofMetal,78,.06,1.05,0,29.15,z);
      for(let x=-38;x<=38;x+=3.8) box(services,copingDark,.08,.07,1.08,x,29.16,z);
    }
    for(const x of [-16,18,-36,36]){
      box(services,paleRoofMetal,1.05,.06,74,x,29.15,0);
    }
    // Tall slender lightning masts near the corners (clearly visible in ref11 & ref6)
    for(const [x,z] of [[-44.2,45.1],[44.2,45.1],[44.2,-45.1],[-44.2,-45.1]]){
      box(services,roofTrim,.48,.22,.48,x,29.21,z);
      cylinder(services,roofMast,.045,5.8,x,32.15,z);
      cylinder(services,steel,.020,1.4,x,35.6,z);
    }
  }
  const skirtVents=[[-35,-29,-23,-17,29,44],[-35,-29,-14,9,29,38],[-32,-26,-21,-15,28],[-35]];
  for(let i=0;i<4;i++){
    const side=group(`coliseum_roof_elevation_${i+1}`,rooftop);
    side.rotation.y=i*Math.PI/2;
    const edge=i%2?48.15:49.2;
    const grilleRotation=new T.Quaternion().setFromAxisAngle(v(1,0,0),.575);
    for(const x of skirtVents[i]){
      const z=edge-1.73;
      batch(side,cube,roofTrim,v(x,26.97,z),[1.92,1.64,.16],grilleRotation);
      batch(side,cube,vent,v(x,26.99,z+.10),[1.62,1.38,.14],grilleRotation);
      if(!far){
        for(let j=-2;j<=2;j++){
          batch(side,cube,ventFrame,v(x,27+j*.206,z+.18-j*.134),[1.60,.042,.13],grilleRotation);
        }
      }
    }
    if(!far){
      for(const x of [-40.8,40.8]) box(side,roofTrim,.24,.16,2.6,x,24.52,edge+.76);
      for(const x of [-39.8,22.3,42]) cylinder(side,roofMast,.036,.86,x,24.84,edge+2.3);
      for(let x=-46;x<=46;x+=1.86) box(side,roofTrim,.085,.065,.24,x,24.42,edge+.94);
      for(const x of i===0?[-38.6,29.4]:i===1?[37.0]:[]){
        for(const dx of [-.24,.24]){
          beam(side,paleRoofMetal,v(x+dx,24.42,edge+.24),v(x+dx,29.39,edge-3.31),.024,.024,true);
          beam(side,paleRoofMetal,v(x+dx,29.39,edge-3.31),v(x+dx,29.39,edge-3.71),.024,.024,true);
        }
        for(let rung=0;rung<17;rung++){
          const t=rung/16;
          beam(side,steel,v(x-.242,24.6+4.45*t,edge+.094-3.12*t),v(x+.242,24.6+4.45*t,edge+.094-3.12*t),.014,.014,true);
        }
      }
    }
  }

  // ── 3. FOUR STRUCTURAL CORNER BOX COLUMNS & CONCOURSE RING ──
  for(const x of [-32.3,31.55]) for(const z of [-31.45,31.1]){
    box(concourse,stone,6.7,7.65,6.6,x,3.825,z);
    box(concourse,parapet,7.05,.32,6.95,x,6.52,z);
    box(concourse,cutStone,6.90,.30,6.80,x,.15,z);
    if(!far){
      // Articulated structural corner bearings & recessed concrete flutes on the 4 piers
      box(concourse,parapet,7.25,.42,7.15,x,7.20,z);
      for(const dx of [-2.4,-1.2,0,1.2,2.4]){
        box(concourse,cutStone,.16,6.1,.14,x+dx,3.3,z+(z>0?3.32:-3.32));
        box(concourse,cutStone,.14,6.1,.16,x+(x>0?3.37:-3.37),3.3,z+dx);
      }
      hk.contact(concourse,x,.03,z,8.6,8.6,.42);
    }
  }
  box(concourse,shadow,69.5,7.31,67.3,-.41,3.655,-.05);
  box(concourse,stone,79.46,.52,77.48,-.42,4.15,-.06);
  box(concourse,innerFloor,85.18,.36,82.46,-.42,4.30,-.06);

  const gateColors=[0x1266b8,0xaa2c28,0xdfb31f,0x148264];
  const gateInitials=["B","R","Y","G"];
  const gates=gateColors.map(color=>mat(color,{roughness:.54,metalness:.06}));
  const plaque=mat(0xb8bcbb,{metalness:.36,roughness:.38});
  const ivoryPanel=mat(0xebeae3,{roughness:.72});
  const fixtureDark=mat(0x3f4342,{metalness:.26,roughness:.54});
  const noticePaper=mat(0xe7e3d4,{roughness:.84});
  const antiSlip=mat(0x555650,{roughness:.92});
  const slate=mat(0x636769,{map:tiles(550,6,8,[148,154,160],11,.25,true),roughness:.76});
  const charcoal=mat(0x454c4e,{map:tiles(552,5,7,[116,124,130],13,.29,true),roughness:.82});
  if(!far){hk.satin(plaque,.35);}

  function lettering(parent,text,x,y,z,w,h,style={}){
    const {color="#f5f3ea",background,align="center",font=90,fontWeight=650,fontFamily="'PingFang HK',Arial,sans-serif"}=style;
    const textureWidth=Math.max(128,Math.min(1536,Math.round(144*w/h)));
    const texture=art(textureWidth,128,(ctx,width)=>{
      const height=160;
      ctx.scale(1,.8);
      if(background){ctx.fillStyle=background;ctx.fillRect(0,0,width,height);}
      ctx.fillStyle=color;
      ctx.textAlign=align;
      ctx.textBaseline="middle";
      ctx.font=`${fontWeight} ${font}px ${fontFamily}`;
      ctx.fillText(text,align==="left"?15:width/2,height*.53,width-30);
    });
    batch(parent,textPlane,new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,alphaTest:.16,toneMapped:false}),v(x,y,z),[w,h,1]);
  }
  function gateBand(parent,side,width,z){
    if(far) return;
    const texture=art(3072,64,(ctx,pixels,height)=>{
      ctx.fillStyle=side===2?"#24221a":"#f7f7f2";
      ctx.textBaseline="middle";
      ctx.textAlign="center";
      const first=[59,49,79,69][side];
      const numbers=[-28,-23,-18,-13,-8,8,13,18,23,28];
      ctx.font="700 36px Arial";
      numbers.forEach((x,index)=>{
        ctx.fillText(String(first-index),(x/width+.5)*pixels,height*.52,32);
      });
      ctx.font="600 28px 'PingFang HK', Arial, sans-serif";
      ctx.fillText("AISLE 段",pixels*.5,height*.52,130);
      // Directional range sign at ends of band (verified in ref7: "69-60 →")
      const nextRange=["49-40 →","79-70 →","69-60 →","59-50 →"][side];
      ctx.font="700 26px Arial";
      ctx.fillText(nextRange,pixels*.94,height*.52,140);
    });
    const ink=new T.MeshBasicMaterial({map:texture,transparent:true,alphaTest:.14,depthWrite:false,toneMapped:false});
    batch(parent,textPlane,ink,v(0,6.01,z),[width,.62,1]);
  }
  function gatePlaque(parent,side,x,y,z,w=2.65,h=.97,arrow=false){
    const textColor=side===2?"#21231b":"#f6f7f2";
    box(parent,plaque,w+.09,h+.09,.11,x,y,z-.034);
    box(parent,gates[side],w,h,.068,x,y,z+.024);
    if(!far){
      lettering(parent,gateInitials[side],x-w*.265,y,z+.062,w*.44,h*.95,{color:textColor,font:139,fontWeight:640});
      box(parent,plaque,.024,h,.016,x-w*.018,y,z+.063);
      const tag=art(112,280,(ctx,ww,hh)=>{
        ctx.fillStyle=textColor;ctx.textBaseline="middle";ctx.textAlign="center";
        ctx.font="500 50px 'PingFang HK',sans-serif";ctx.fillText("閘",ww/2,hh*.16);
        ctx.save();ctx.translate(ww/2,hh*.64);ctx.rotate(-Math.PI/2);
        ctx.font="600 40px Arial";ctx.fillText("GATE",0,0);ctx.restore();
      });
      batch(parent,textPlane,new T.MeshBasicMaterial({map:tag,transparent:true,alphaTest:.17,depthWrite:false,toneMapped:false}),
        v(x+w*.09,y,z+.063),[w*.18,h*.87,1]);
      if(arrow) lettering(parent,"↓",x+w*.345,y,z+.063,w*.29,h*.87,{color:textColor,font:139});
    }
  }
  function guardrail(parent,x1,z1,x2,z2,y1,y2,material=steel,posts=1.75,lower=true){
    for(const h of lower?(far?[.98]:[.24,.59,1.035]):[.96]){
      const radius=h>.9?.028:.019;
      beam(parent,material,v(x1,y1+h,z1),v(x2,y2+h,z2),radius,radius,true);
    }
    const step=far?posts*2.6:posts;
    const count=Math.max(1,Math.ceil(Math.hypot(x2-x1,z2-z1)/step));
    for(let i=0;i<=count;i++){
      const t=i/count;
      const x=x1+(x2-x1)*t,y=y1+(y2-y1)*t,z=z1+(z2-z1)*t;
      cylinder(parent,material,.028,1.055,x,y+.522,z);
      if(!far) cylinder(parent,ventFrame,.050,.030,x,y+.025,z);
    }
  }
  function door(parent,x,z,y,w,h,material=concourseGlass){
    box(parent,shadow,w+.18,h+.16,.20,x,y+h*.5,z-.14);
    box(parent,material,w,h,.10,x,y+h*.5,z-.02);
    if(!far){
      for(const s of [-1,0,1]) box(parent,steel,.050,h,.09,x+s*w/2,y+h*.5,z+.058);
      for(const lv of [.02,.45,.83,.985]) box(parent,steel,w,.046,.09,x,y+h*lv,z+.058);
      for(const s of [-1,1]) box(parent,whiteSteel,.20,.034,.08,x+s*.17,y+.98,z+.092);
    }
  }
  function solidSlope(parent,material,x,w,inside,outside,low,high,thickness){
    const dist=outside-inside;
    const run=Math.hypot(dist,high-low);
    const rotation=new T.Quaternion().setFromAxisAngle(v(1,0,0),Math.atan2(high-low,dist));
    batch(parent,cube,material,v(x,(low+high)*.5-thickness*.5,(inside+outside)*.5),[w,thickness,run],rotation);
  }
  function stairs(parent,x,w,topZ,bottomZ,topY,bottomY,split=true){
    if(far){
      solidSlope(parent,stone,x,w,topZ,bottomZ,bottomY,topY,.45);
      for(const s of [-1,1]) solidSlope(parent,parapet,x+s*(w/2+.16),.32,topZ,bottomZ,bottomY+.75,topY+.75,.85);
      return;
    }
    const count=Math.max(2,Math.round((topY-bottomY)/.155));
    const landingDepth=split?1.38:0;
    const tread=(bottomZ-topZ-landingDepth)/count;
    const halfway=Math.floor(count/2);
    const riser=(topY-bottomY)/count;
    for(let i=0;i<count;i++){
      const landing=split&&i===halfway?landingDepth:0;
      const z=topZ+i*tread+(i>halfway?landingDepth:0);
      const y=topY-i*riser;
      box(parent,stone,w,y-bottomY+.12,tread+landing,x,(y+bottomY-.12)*.5,z+(tread+landing)/2);
      box(parent,cutStone,w,.027,.032,x,y+.004,z+tread+landing-.026);
      box(parent,antiSlip,w-.06,.012,.075,x,y+.016,z+tread+landing-.073);
      box(parent,parapet,w-.016,.031,.014,x,y-riser*.64,z+tread+landing+.004);
    }
    for(const s of [-1,1]){
      const edge=x+s*(w/2+.15);
      solidSlope(parent,parapet,edge,.32,topZ-.21,(topZ+bottomZ-landingDepth)/2,topY+.8-(topY-bottomY)/2,topY+.8,.89);
      solidSlope(parent,parapet,edge,.32,(topZ+bottomZ+landingDepth)/2,bottomZ+.13,bottomY+.78,(topY+bottomY)/2+.8,.89);
      if(split) box(parent,parapet,.32,.9,landingDepth,edge,(topY+bottomY)*.5+.35,(topZ+bottomZ)*.5);
      guardrail(parent,edge,topZ,edge,bottomZ,topY-.1,bottomY-.06,steel,3,false);
    }
    for(let i=1;i<Math.ceil(w/3.6);i++){
      const line=x-w/2+i*w/Math.ceil(w/3.6);
      guardrail(parent,line,topZ,line,bottomZ,topY,bottomY,steel,2.6,false);
    }
    for(const z of [topZ-.65,bottomZ+.51]){
      const y=z<topZ?topY:bottomY;
      rectangle(parent,tactile,x,z,w,.36,y+.03,1.3);
    }
  }

  // ── 4. FOUR COLOURED GATES (BLUE=0/S, RED=1/E, YELLOW=2/N, GREEN=3/W) ──
  for(let i=0;i<4;i++){
    const side=group(`coliseum_gate_${["blue","red","yellow","green"][i]}`,concourse);
    side.rotation.y=i*Math.PI/2;
    const setback=i%2?36.3:35.16;
    const deckFront=i%2?42.54:41.21;
    const deckHalf=i%2?41.14:42.56;
    const halfWall=i%2?30.3:32.1;
    const accent=gates[i];
    box(side,shadow,2*halfWall,3.9,.52,0,1.96,setback-.11);
    box(side,ventFrame,2*halfWall,.21,.22,0,7.37,setback+.115);
    box(side,louver,2*halfWall,1.04,.38,0,6.76,setback+.19);
    if(!far){
      for(let row=0;row<16;row++) box(side,steel,2*halfWall,.014,.44,0,6.275+row*.063,setback+.22);
      for(let x=-halfWall+2.75;x<halfWall;x+=4) box(side,ventFrame,.042,1.036,.038,x,6.76,setback+.45);
    }
    box(side,accent,2*halfWall,.58,.45,0,5.99,setback+.25);
    const deckLen=i===3?50:i===0?64:34;
    const deckCx=i===0?0:i===1?4:i===2?13:3;
    box(side,ivoryPanel,deckLen,.80,.36,deckCx,3.77,deckFront+.09);
    box(side,accent,deckLen,.20,.40,deckCx,3.28,deckFront+.09);
    // Gate plaques matching real photos: Blue Gate has B plaques flanking stairs & east deck (ref0)
    if(i===0){
      gatePlaque(side,0,-11.3,3.79,deckFront+.30);
      gatePlaque(side,0,10.7,3.79,deckFront+.30);
      gatePlaque(side,0,26.8,3.79,deckFront+.30,2.35,.86);
    }else if(i===1){
      gatePlaque(side,1,10.7,3.79,deckFront+.30);
    }else if(i===2){
      gatePlaque(side,2,9.7,3.79,deckFront+.30);
      if(!far){
        // Bold 3D-feel lettering on Yellow Gate facing Cheong Wan Road (ref7)
        box(side,accent,16.5,.24,.40,17.25,3.30,deckFront+.10);
        lettering(side,"香港體育館",17.25,3.96,deckFront+.29,9.4,.54,{color:"#26292c",font:145,fontWeight:740});
        lettering(side,"HONG KONG COLISEUM",17.25,3.56,deckFront+.29,11.6,.31,{color:"#313538",font:116,fontWeight:760});
        box(side,shadow,14.7,2.54,.20,13.1,1.77,deckFront-.15);
        box(side,ivoryPanel,14.8,.85,.25,13.1,.83,deckFront-.044);
        box(side,plaque,14.59,.084,.24,13.1,1.279,deckFront-.030);
        for(let x=5.8;x<20.48;x+=.175){
          box(side,ventFrame,.052,1.70,.21,x,1.974,deckFront-.010);
          box(side,steel,.052,.074,.23,x,1.18,deckFront+.012);
        }
        // White corner security / ticket pavilion beside Yellow Gate stairs (ref7 left, clear of north ramp)
        const sec=group("coliseum_yellow_gate_pavilion",side);
        box(sec,ivoryPanel,4.6,3.10,3.6,-10.6,1.55,46.6);
        box(sec,parapet,4.95,.24,3.95,-10.6,3.18,46.6);
        box(sec,concourseGlass,3.2,1.50,.16,-10.6,1.72,48.38);
        for(const dx of [-1.6,-.55,.55,1.6]) box(sec,steel,.05,1.56,.18,-10.6+dx,1.72,48.42);
        box(sec,concourseGlass,.16,1.50,2.0,-12.88,1.72,46.6);
        hk.contact(sec,-10.6,.02,46.6,5.8,4.8,.42);
      }
    }
    gateBand(side,i,2*halfWall,setback+.49);
    // Upper concourse glazed portal band (reflective glass instead of plain black box!)
    box(side,concourseGlass,2*halfWall,1.42,.18,0,5.095,setback+.24);
    if(!far){
      for(let x=-halfWall+1.5;x<halfWall;x+=3.2){
        box(side,steel,.055,1.42,.22,x,5.095,setback+.29);
      }
      box(side,steel,2*halfWall,.055,.22,0,4.42,setback+.29);
      box(side,steel,2*halfWall,.055,.22,0,5.70,setback+.29);
      // Warm interior concourse light coves visible in night mode
      const nSide=group(`coliseum_night_gate_${i}`,nightGroup);
      nSide.rotation.y=i*Math.PI/2;
      box(nSide,warmGlow,2*halfWall-2,.16,.14,0,5.58,setback+.30);
      box(nSide,warmGlow,deckLen-2,.12,.12,deckCx,3.14,deckFront-.02);
      // Warm uplights washing the cantilevered inverted-pyramid soffit
      for(const x of [-24,-12,0,12,24]){
        box(nSide,warmGlow,.42,.12,.22,x,7.28,setback+.58);
      }
    }
    for(const x of [-26,-19,-12,-5,5,12,19,26]){
      box(side,stone,.44,1.64,.64,x,5.26,setback+.30);
    }
    for(let x=-halfWall+.8;x<halfWall;x+=4.55){
      box(side,stone,.54,3.88,4.56,x,1.94,setback+2.06);
      if(i!==3){
        door(side,x+1.32,setback+.58,.04,1.95,2.5);
        box(side,innerWall,1.28,3.77,.44,x+3.24,1.89,setback+.39);
      }
    }
    if(!far){
      for(const x of [-25,-18,-11,-4,4,11,18,25]){
        box(side,ventFrame,.52,.17,.24,x,7.28,setback+.5);
        box(side,lampLens,.35,.09,.078,x,7.31,setback+.64);
        box(side,steel,.91,.042,.19,x,7.154,setback+.48);
      }
      for(const x of [-26,-17,-8,9,18,27]){
        box(side,fixtureDark,.21,.34,.15,x,2.90,deckFront-.14);
        box(side,lampLens,.12,.21,.018,x,2.90,deckFront-.054);
      }
    }
    if(i===0||i===2){
      const w=i===0?14.6:12.1;
      const x=i===0?-.38:.1;
      stairs(side,x,w,deckFront,54.02,4.46,0);
      guardrail(side,-deckHalf,deckFront,x-w/2-.19,deckFront,4.45,4.45);
      guardrail(side,x+w/2+.19,deckFront,deckHalf,deckFront,4.45,4.45);
      if(i===0&&!far){
        const barrier=group("coliseum_blue_gate_steel_barricades",side);
        for(const bx of [-11.15,-8.79,8.61,10.97]){
          const bz=53.95;
          for(const y of [.16,.21,.99]) beam(barrier,steel,v(bx-1.06,y,bz),v(bx+1.06,y,bz),.022,.022,true);
          for(let bar=-9;bar<=9;bar++) cylinder(barrier,steel,.014,.795,bx+bar*.111,.598,bz);
          for(const dx of [-1.065,1.065]){
            cylinder(barrier,steel,.024,.98,bx+dx,.513,bz);
            beam(barrier,steel,v(bx+dx,.056,bz-.22),v(bx+dx,.056,bz+.22),.025,.025,true);
          }
        }
      }
    }else{
      guardrail(side,-deckHalf,deckFront,deckHalf,deckFront,4.45,4.45);
    }
  }

  // ── 5. WEST GREEN GATE TURQUOISE GLASS FOYER, URBTIX BOX OFFICE & STEEL-TREE CANOPY ──
  westFoyer.rotation.y=-Math.PI/2;
  const foyerGreen=mat(0x286f64,{roughness:.52,metalness:.14});
  const foldedPanel=mat(0xb8bdb9,{roughness:.54,metalness:.30});
  const paleTactile=mat(0xc8bca8,{map:tactileTexture("#c6bca5","#e2d9c6")});
  const lobbySoffit=mat(0x9ca098,{roughness:.68});
  const lobbyWall=mat(0xb2b6aa,{roughness:.76});
  const matting=mat(0x783836,{roughness:.92});
  const seed=seedRandom(231);
  if(!far) hk.satin(foldedPanel,.32);

  box(westFoyer,ivoryPanel,52.5,.63,9.25,1.2,4.19,40.89);
  box(westFoyer,ivoryPanel,30.9,.52,.41,-.05,3.61,45.45);
  box(westFoyer,lobbyWall,29.5,.12,.22,-.05,3.29,45.52);
  box(westFoyer,gates[3],5.8,.90,.26,15.75,3.55,46.15);
  gatePlaque(westFoyer,3,14.45,3.55,46.32,2.77,.87,true);
  // Overhead directional signage on Green Gate fascia (verified in ref4: P / B↑ R→)
  if(!far){
    box(westFoyer,fixtureDark,2.6,.78,.18,-16.8,3.60,46.05);
    lettering(westFoyer,"P  B↑ R→",-16.8,3.60,46.16,2.4,.54,{color:"#eef4f2",background:"#1e4d6c",font:88});
  }
  rectangle(westFoyer,charcoal,.1,47.84,41.2,9.0,.055,3.4);
  rectangle(westFoyer,slate,.1,41.8,28.9,7.35,.066,3.4);
  if(!far){
    rectangle(westFoyer,paleTactile,-.32,50.8,36.2,.21,.059,1.3);
    rectangle(westFoyer,paleTactile,-6,48.45,.25,4.50,.061,1.3);
    rectangle(westFoyer,paleTactile,-6,50.8,.49,.43,.064,1.3);
  }
  box(westFoyer,charcoal,29.35,.135,.41,-.18,.11,45.43);
  box(westFoyer,lobbyWall,27.8,3.3,.17,-.05,1.66,38.2);
  box(westFoyer,stone,27.83,.15,7.4,-.05,3.48,41.92);
  if(!far){
    for(let x=-13.7;x<14;x+=.25) box(westFoyer,lobbySoffit,.064,.048,7.6,x,3.374,41.8);
    // Interior foyer ceiling light coves, turquoise columns & reception counter
    for(const x of [-11,-5,1,7,12]){
      for(const z of [39.1,43.1]){
        cylinder(westFoyer,steel,.094,.055,x,3.343,z);
        cylinder(westFoyer,lampLens,.073,.044,x,3.306,z);
      }
      cylinder(westFoyer,foyerGreen,.29,3.23,x,1.74,42.3);
      hk.contact(westFoyer,x,.072,42.3,1.2,1.2,.4);
    }
    // Illuminated interior signage & reception counter depth
    box(westFoyer,innerWall,4.4,.96,1.25,6.1,.56,39.85);
    box(westFoyer,ivoryPanel,4.5,.10,1.36,6.1,1.08,39.85);
    box(westFoyer,warmGlow,4.1,.05,.08,6.1,.96,40.50);
    lettering(westFoyer,"詢問處  ENQUIRY",6.1,2.65,38.35,4.6,.42,{color:"#eef4f0",background:"#225a52",font:92});
    box(westFoyer,matting,4.1,.043,1.95,-6,.20,45.32);
    for(const [w,d,y,z] of [[4.4,.46,.105,46.27],[4.4,.37,.17,45.93]]){
      box(westFoyer,charcoal,w,y,d,-6,.5*y,z);
      box(westFoyer,ivoryPanel,w,.018,.043,-6,y+.014,z+d*.5-.027);
    }
    guardrail(westFoyer,-8.13,45.78,-8.13,46.55,.14,.043,steel,.62,false);
    // Night lighting inside Green Gate foyer
    const nWest=group("coliseum_night_west_foyer",nightGroup);
    nWest.rotation.y=-Math.PI/2;
    for(const z of [39.2,43.2]) box(nWest,coolGlow,25.5,.08,.18,-.05,3.28,z);
    box(nWest,warmGlow,5.4,.12,.14,15.75,3.04,46.15);
    // Tactile location map kiosk
    const mapKiosk=group("coliseum_tactile_map_stand",westFoyer);
    mapKiosk.position.set(10.43,.057,47.3);
    box(mapKiosk,fixtureDark,.64,.105,.44,0,.052,0);
    box(mapKiosk,plaque,.59,.55,.32,0,.334,0);
    box(mapKiosk,ventFrame,.67,.75,.20,0,.965,.005);
    box(mapKiosk,plaque,.58,.59,.031,0,.927,.115);
    rectangle(westFoyer,tactile,10.43,47.87,.56,.52,.061,1.6);
    const mapDiagram=art(432,512,(ctx,w,h)=>{
      ctx.fillStyle="#ece9db";ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#304e5a";ctx.fillRect(0,0,w,65);
      ctx.fillStyle="#eeead7";ctx.textAlign="center";ctx.font="700 38px 'PingFang HK', sans-serif";
      ctx.fillText("香港體育館",w*.5,47);
      ctx.fillStyle="#404e48";ctx.font="650 24px Arial";ctx.fillText("HONG KONG COLISEUM",w*.5,102);
      ctx.lineWidth=5;ctx.strokeStyle="#45636f";ctx.strokeRect(79,142,265,252);
      ctx.fillStyle="#739d91";ctx.fillRect(145,197,136,120);
      for(const [mx,my,col] of [[145,181,"#cfba55"],[145,319,"#597f9e"],[124,213,"#71a56c"],[283,213,"#b16657"]]){
        ctx.fillStyle=col;ctx.fillRect(mx,my,18,18);
      }
      ctx.fillStyle="#556769";ctx.textAlign="center";ctx.font="600 28px 'PingFang HK',sans-serif";
      ctx.fillText("位置圖  LOCATION MAP",w*.50,450);
    });
    batch(mapKiosk,textPlane,new T.MeshBasicMaterial({map:mapDiagram,toneMapped:false}),v(0,.94,.134),[.50,.53,1]);
  }
  // Glazed turquoise curtain wall of Green Gate foyer (uses hk.glass("foyer") in ALL tiers!)
  for(let i=0;i<(far?8:16);i++){
    const step=far?3.48:1.74;
    const x=-13.77+(far?step*.5:0)+i*step;
    const z=45.45;
    const paneMat=(!far&&i%2===1)?foyerGlassAlt:foyerGlass;
    box(westFoyer,paneMat,step-.06,3.06,.055,x,1.69,z);
    box(westFoyer,foyerGreen,.04,3.08,.14,x-step*.5,1.69,z+.02);
    if(!far){
      for(const y of [.30,1.04,2.25,3.11]){
        box(westFoyer,steel,step-.08,.024,.032,x,y,z+.036);
        for(const dx of [-.64,.64]) box(westFoyer,steel,.070,.044,.048,x+dx,y+.025,z+.062);
      }
      if(i===4||i===5||i===10||i===11){
        const hand=x+(i%2?-.46:.46);
        beam(westFoyer,whiteSteel,v(hand,.86,z+.14),v(hand,1.65,z+.14),.018,.018,true);
        for(const y of [.926,1.55]) beam(westFoyer,steel,v(hand,y,z+.03),v(hand,y,z+.14),.012,.012,true);
      }
    }
  }
  for(const x of [-13.91,-5.4,5.49,14.01]){
    box(westFoyer,foyerGreen,.20,3.02,.44,x,1.54,45.54);
    if(!far) box(westFoyer,foyerGlass,.10,1.72,.36,x,1.94,45.80);
  }
  for(const x of [-14.3,14.2]){
    for(let i=0;i<(far?2:6);i++){
      const step=far?4.56:1.52;
      const z=36.5+(far?step*.35:0)+i*step;
      box(westFoyer,foyerGlass,.14,3.0,step-.08,x,1.55,z);
      box(westFoyer,foyerGreen,.21,3.12,.064,x,1.56,z-step*.48);
    }
  }
  box(westFoyer,stone,11.0,3.75,.65,-22.5,1.89,43.32);
  ventGrille(westFoyer,-22.5,1.85,43.67,6.55,2.44);
  door(westFoyer,-26.6,43.72,.03,1.51,2.67,innerWall);

  // URBTIX Box Office (South of Green Gate foyer)
  const ticketOffice=group("coliseum_box_office",westFoyer);
  ticketOffice.position.set(21.25,0,42.9);
  const satin=mat(0xb8bdba,{roughness:.36,metalness:.42});
  const blackGranite=mat(0x22292b,{map:tiles(40,4,5,[130,136,136],6,.12),roughness:.44});
  const counterInterior=mat(0xc7ba9d,{emissive:0xa68c5e,emissiveIntensity:.24});
  if(!far) hk.satin(satin,.45);
  box(ticketOffice,ivoryPanel,9.9,3.41,1.65,0,1.71,-1.18);
  box(ticketOffice,fixtureDark,8.08,.16,.44,.03,3.22,.055);
  box(ticketOffice,satin,7.98,.56,.19,.03,2.86,.46);
  box(ticketOffice,blackGranite,7.84,.94,.46,.05,.488,.15);
  box(ticketOffice,blackGranite,7.96,.12,.70,.05,.989,.19);
  if(!far){
    lettering(ticketOffice,"城市售票網售票處",-1.9,2.87,.562,3.62,.43,{color:"#222626",font:121,fontFamily:"'Songti TC',serif"});
    lettering(ticketOffice,"URBTIX BOX OFFICE",1.8,2.86,.562,3.43,.42,{color:"#222626",font:117,fontFamily:"Georgia,serif"});
    box(ticketOffice,blackGranite,1.90,.165,.77,2.70,.801,.30);
    for(const [idx,x] of [-.94,1.0].entries()){
      box(ticketOffice,counterInterior,1.82,1.56,.40,x,1.79,-.44);
      box(ticketOffice,boxGlass,1.81,1.49,.028,x,1.80,.288);
      box(ticketOffice,ivoryPanel,1.8,.47,.027,x,2.32,.245);
      lettering(ticketOffice,String(idx+1),x,2.31,.278,.23,.27,{color:"#283139",background:"#e9dbb6",font:139});
      box(ticketOffice,fixtureDark,.55,.36,.105,x-.49,1.35,-.11);
      lettering(ticketOffice,"URBTIX",x-.49,1.35,-.050,.50,.26,{color:"#e9e9e0",background:"#1e4756",font:97});
      for(let slat=0;slat<13;slat++) box(ticketOffice,ivoryPanel,1.68,.023,.045,x,1.18+slat*.069,.135);
      // Pass-through dish & intercom grille
      cylinder(ticketOffice,steel,.12,.02,x+.32,1.06,.30);
      cylinder(ticketOffice,satin,.09,.018,x+.32,1.56,.30);
    }
    for(const x of [-3.82,-1.91,0,1.92,3.87]) box(ticketOffice,satin,.066,1.63,.080,x,1.842,.311);
    for(const [x,y] of [[-3.3,1.44],[-2.58,1.44],[-3.3,2.03],[-2.58,2.03],[2.72,1.33],[3.37,2.05]]){
      box(ticketOffice,noticePaper,.56,.44,.012,x,y,.288);
      for(let row=0;row<5;row++) box(ticketOffice,ventFrame,.40,.008,.014,x,y+.128-row*.045,.294);
    }
    guardrail(ticketOffice,-3.75,1.2,3.85,1.2,0,0,steel,1.47);
    guardrail(ticketOffice,-3.75,2.48,2.65,2.48,0,0,steel,1.47);
    for(const x of [-4.7,4.65]){
      box(ticketOffice,ivoryPanel,.66,1.76,.40,x,.88,.50);
      box(ticketOffice,steel,.62,.98,.050,x,1.25,.71);
      lettering(ticketOffice,"URBTIX",x,1.46,.742,.50,.29,{background:"#1d455e",font:103});
      box(ticketOffice,fixtureDark,.48,.32,.070,x,1.14,.728);
    }
    const nBox=group("coliseum_night_boxoffice",nightGroup);
    nBox.rotation.y=-Math.PI/2;
    box(nBox,warmGlow,7.4,.12,.14,21.28,3.12,43.25);
  }

  // Sculptural upturned steel-tree glazed canopy (ref6 & ref11: long projecting white antler tails!)
  const yCanopy=x=>6.35+3.45*(Math.abs(x)/36)**2.55;
  const facadeCanopy=group("coliseum_glazed_canopy",westFoyer);
  const canopyGlassPositions=[];
  const canopyCols=far?12:24;
  const canopyStep=72/canopyCols;
  for(let i=0;i<=canopyCols;i++){
    const x=-36+i*canopyStep,xNext=x+canopyStep;
    const y=yCanopy(x),yn=yCanopy(xNext);
    // Rafter projects 1.65 m past the front longitudinal purlin & tilts upward like real antler tips (ref6/ref11)
    const tailY=y+.68+1.15*(Math.abs(x)/36)**2.2;
    beam(facadeCanopy,canopySteel,v(x,6.07,40.4),v(x,y,53.20),.084,.084,true);
    if(!far) beam(facadeCanopy,whiteSteel,v(x,y,53.15),v(x,tailY,55.05),.074,.074,true);
    if(i===canopyCols) continue;
    beam(facadeCanopy,whiteSteel,v(x,y,53.12),v(xNext,yn,53.12),.098,.098,true);
    beam(facadeCanopy,whiteSteel,v(x,6.05,40.62),v(xNext,6.05,40.62),.078,.078,true);
    if(!far){
      // Intermediate longitudinal glass purlins & spider-glass joint bars
      for(const t of [.32,.66]){
        const zp=40.64+(53.05-40.64)*t;
        const yp1=6.15+(y-6.15)*t,yp2=6.15+(yn-6.15)*t;
        beam(facadeCanopy,steel,v(x,yp1,zp),v(xNext,yp2,zp),.036,.036,true);
      }
      // Subtle diagonal tension rod bracing on alternating bays
      if(i%2===0){
        beam(facadeCanopy,steel,v(x,6.12,42.5),v(xNext,yn-.04,52.8),.018,.018,true);
      }
    }
    canopyGlassPositions.push(x,6.16,40.64,xNext,6.16,40.64,xNext,yn+.04,53.02,
      x,6.16,40.64,xNext,yn+.04,53.02,x,y+.04,53.02);
  }
  const canopyGlazing=new T.BufferGeometry();
  canopyGlazing.setAttribute("position",new T.Float32BufferAttribute(canopyGlassPositions,3));
  canopyGlazing.computeVertexNormals();
  mesh(facadeCanopy,canopyGlazing,canopyGlass);
  for(let i=0;i<9;i++){
    const x=-32+i*8.0;
    const y=yCanopy(x);
    cylinder(facadeCanopy,canopySteel,.145,4.1,x,2.05,50.26);
    if(!far){
      cylinder(facadeCanopy,steel,.33,.07,x,.043,50.26);
      cylinder(facadeCanopy,canopySteel,.20,.16,x,.14,50.26);
      hk.contact(facadeCanopy,x,.062,50.26,1.3,1.3,.46);
      for(const z of [50.03,50.49]) for(const dx of [-.17,.17]) cylinder(facadeCanopy,fixtureDark,.028,.024,x+dx,.082,z);
    }
    const split=v(x,4.03,50.26);
    for(const delta of [-3.63,3.63]){
      beam(facadeCanopy,canopySteel,split,v(x+delta,yCanopy(x+delta),53.17),.084,.084,true);
      beam(facadeCanopy,canopySteel,split,v(x+delta,6.07,41.0),.060,.060,true);
    }
    beam(facadeCanopy,canopySteel,split,v(x,y,53.18),.066,.066,true);
  }

  // Deli-C Refreshment Kiosk beside Blue Gate (ref0 & ref11)
  const ticketBooth=group("coliseum_piazza_refreshment_kiosk",concourse);
  ticketBooth.position.set(-27,0,3.55);
  box(ticketBooth,stone,17.5,3.31,4.2,0,1.655,43.42);
  box(ticketBooth,parapet,16.2,1.06,.24,-.58,.73,45.59);
  for(let i=0;i<6;i++){
    const x=-7.65+i*2.62;
    box(ticketBooth,ventFrame,2.29,1.35,.12,x,1.941,45.59);
    if(!far){
      for(let slat=0;slat<14;slat++) box(ticketBooth,parapet,2.25,.020,.061,x,1.321+slat*.088,45.65);
      box(ticketBooth,ventFrame,2.32,.10,.22,x,1.28,45.66);
      box(ticketBooth,steel,.053,1.34,.12,x,1.94,45.68);
    }
  }
  box(ticketBooth,matting,16.2,.40,.28,-.59,2.99,45.65);
  if(!far){
    for(const x of [-5.1,0,5.05]) lettering(ticketBooth,"Deli-C",x,3.0,45.80,2.4,.30,{color:"#f4eae0",font:104});
    hk.contact(ticketBooth,0,.03,43.4,19.2,6.2,.42);
  }
  const kioskProfile=[[-8.9,0],[-8.9,2.06],[-8.36,3.03],[-7.6,3.49],[-6.55,3.81],[8.79,3.81]];
  const kioskSkin=mat(0xb2b8b4,{side:T.DoubleSide,metalness:.26,roughness:.48});
  if(!far) hk.satin(kioskSkin,.32);
  for(let k=0;k<kioskProfile.length-1;k++){
    const [x,y]=kioskProfile[k],[nx,ny]=kioskProfile[k+1];
    shellSurface(ticketBooth,kioskSkin,
      [[x,y,40.5],[nx,ny,40.5],[nx,ny,46.26],[x,y,46.26]],[[0,0],[1,0],[1,1],[0,1]]);
    if(!far){
      for(let i=0;i<22;i++){
        const z=40.54+i*.27;
        beam(ticketBooth,foldedPanel,v(x,y+.05,z),v(nx,ny+.05,z),.052,.082);
      }
    }
  }

  // ── 6. RAMPS, STAIRS & FIXED NORTH STATION APPROACH ──
  const redApproach=group("coliseum_red_gate_ramp",concourse);
  redApproach.rotation.y=Math.PI/2;
  function ramp(parent,x,w,topZ,bottomZ,high,low){
    solidSlope(parent,stone,x,w,topZ,bottomZ,low,high,.32);
    for(const s of [-1,1]){
      const edge=x+w*.5*s;
      solidSlope(parent,parapet,edge,.42,topZ,bottomZ,low+.35,high+.35,.35);
      guardrail(parent,edge,topZ,edge,bottomZ,high,low,steel,2.65);
    }
  }
  const parallelRamp=group("coliseum_accessible_switchback",redApproach);
  parallelRamp.rotation.y=-Math.PI/2;
  parallelRamp.position.set(0,0,43.55);
  ramp(parallelRamp,0,3.8,4,28,4.46,1.91);
  ramp(parallelRamp,4.29,3.8,4,28,0,1.91);
  rectangle(parallelRamp,entryPavers,2.145,29.60,8.36,3.24,1.91);
  box(parallelRamp,stone,8.36,.28,3.24,2.145,1.77,29.60);
  guardrail(parallelRamp,-2.04,31.22,6.32,31.22,1.91,1.91);
  box(redApproach,stone,9.5,.32,4.9,-6.0,4.28,44.25);
  guardrail(redApproach,-10.75,46.70,-1.25,46.70,4.44,4.44);
  stairs(redApproach,21.8,9.3,42.54,54.2,4.46,0);
  const westSteps=group("coliseum_west_piazza_access",concourse);
  westSteps.rotation.y=-Math.PI/2;
  stairs(westSteps,-23.5,8.3,43.2,52.28,4.46,0);

  // Fixed North Accessible Switchback Ramp: descends smoothly from y=4.46 concourse deck (z=-41.21)
  // down to intermediate landing at z=-53.5 (y=2.23) and then down to piazza y=0 at z=-64.5
  const stationRamp=group("coliseum_station_drop_off_paths",northLanding);
  stationRamp.rotation.y=Math.PI;
  ramp(stationRamp,-17.37,4.10,41.21,54.2,4.46,2.18);
  ramp(stationRamp,-21.85,4.10,54.2,65.1,2.18,0);
  rectangle(stationRamp,entryPavers,-19.61,55.55,8.65,2.75,2.18);
  box(stationRamp,stone,8.65,.30,2.75,-19.61,2.02,55.55);
  guardrail(stationRamp,-23.9,56.9,-15.3,56.9,2.18,2.18);
  if(!far){
    for(const cx of [-23.4,-15.8]) cylinder(stationRamp,stone,.22,2.05,cx,1.02,55.55);
  }

  // ── 7. PIAZZA PODIUM, CHEONG WAN ROAD DROP-OFF & HUNG HOM STATION SUBWAY ──
  const perimeter=[[-112,-55.4],[-40,-56.8],[-30.1,-60.4],[58.8,-64.7],[70.1,-65.2],[93.8,-46.2],
    [103.5,30],[105.4,45],[109.2,84.8],[30,85.5],[-80.7,85.54],[-112.2,85.15]];
  const lowerStairOpening=[[91,22.4],[99,22.4],[99,49.7],[91,49.7]];
  surface(site,pavers,perimeter,.002,4.5,[lowerStairOpening]);
  for(let i=0;i<perimeter.length;i++){
    const [x,z]=perimeter[i],[nx,nz]=perimeter[(i+1)%perimeter.length];
    shellSurface(site,podiumEdge,[[nx,-.48,nz],[x,-.48,z],[x,.02,z],[nx,.02,nz]],[[0,0],[1,0],[1,1],[0,1]]);
    beam(site,pavingEdge,v(x,.021,z),v(nx,.021,nz),.16,.21);
  }
  // Cheong Wan Road coach drop-off carriageway (north-west & north strip, ref5/ref6/ref7)
  rectangle(site,roadConcrete,-86,-34.2,46,42.2,.018,4.5);
  rectangle(site,roadConcrete,-22,-51.5,112,11.5,.018,4.5);
  rectangle(site,entryPavers,0,49.2,98,14.37,.020,4.5);
  rectangle(site,entryPavers,76.5,14,22.6,81,.020,4.5);
  rectangle(site,pavedLane,-.8,65.3,147.8,9.7,.018,4.5);
  rectangle(site,undercroftPavers,-.4,-.1,85.3,82.85,.023,4.5);
  rectangle(site,undercroftPavers,-47.3,.15,9.2,74.4,.022,4.5);
  rectangle(site,paverDark,-70.5,18,.49,85,.03,4.5);
  rectangle(site,paverDark,-15.8,60.6,136,.64,.034,4.5);
  rectangle(site,paverDark,-16,65.1,136,.54,.034,4.5);
  rectangle(site,paverDark,-20,69.6,129,.45,.034,4.5);
  rectangle(site,paverDark,-106.5,14,.72,123,.031,4.5);
  rectangle(site,terracotta,-92,48.4,31,.58,.024,4.5);
  rectangle(site,terracotta,-91,29.6,30,.55,.024,4.5);
  if(!far){
    // Red-brick Hung Hom Station approach sidewalk strip & black pedestrian railings + bollards (ref4/ref6)
    rectangle(northLanding,redBrick,-68,-54.8,76,4.2,.032,3.0);
    guardrail(northLanding,-104,-52.8,-36,-52.8,.03,.03,blackRail,2.0,true);
    for(let x=-102;x<=-42;x+=3.2){
      cylinder(northLanding,bollardGrey,.11,.88,x,.44,-46.4);
      cylinder(northLanding,steel,.115,.06,x,.86,-46.4);
    }
    // Yellow double no-stopping lines along Cheong Wan Road kerb (ref6/ref7)
    for(const dz of [-46.9,-47.25]) rectangle(northLanding,yellowLine,-68,dz,74,.14,.026,4);
    // Low white concrete podium edge wall facing Cheong Wan Road (ref7)
    box(northLanding,parapet,44,.95,.34,-26,.48,-46.0);
    // Cheong Wan Road street sign (ref5, legible from Cheong Wan Road & Yellow Gate)
    const cwSign=group("coliseum_cheong_wan_sign",northLanding);
    cwSign.position.set(-35.2,0,-52.4);
    cylinder(cwSign,steel,.045,2.75,0,1.38,0);
    box(cwSign,fixtureDark,1.65,.46,.07,0,2.52,0);
    lettering(cwSign,"暢運道  Cheong Wan Rd",0,2.52,.042,1.55,.36,{color:"#f4f3ec",font:76});
    const cwBack=group("coliseum_cheong_wan_sign_back",cwSign);
    cwBack.rotation.y=Math.PI;
    lettering(cwBack,"暢運道  Cheong Wan Rd",0,2.52,.042,1.55,.36,{color:"#f4f3ec",font:76});

    // Tactile paving & stainless drainage grates
    rectangle(site,tactile,-92.5,11.5,26,.28,.036,1.15);
    rectangle(site,tactile,-78.1,33.1,.28,42.0,.037,1.15);
    rectangle(site,tactile,-39.25,57.8,78,.28,.038,1.15);
    rectangle(site,tactile,1.0,-57.2,29.9,.28,.035,1.15);
    rectangle(site,tactile,6.5,55.8,.28,10.3,.038,1.15);
    rectangle(site,tactile,-8.6,55.9,31.3,.28,.043,1.15);
    const drainage=group("coliseum_piazza_drains",site);
    function drain(x,z,w,d){
      box(drainage,ventFrame,w+.06,.024,d+.05,x,.043,z);
      box(drainage,vent,w-.044,.026,d-.054,x,.046,z);
      for(let dx=-w*.41;dx<w*.44;dx+=.072) box(drainage,steel,.024,.019,d-.036,x+dx,.061,z);
    }
    for(const [x,z,w,d] of [[-5,61.8,1.02,.30],[13,61.8,1.03,.31],[30,61.8,1.03,.31],[-32.7,56.5,.65,.37],
      [-49.3,60.6,.63,.58],[-66.8,34.9,.63,.39],[-76.4,42.2,.48,.27],[-91.5,51.3,.52,.38],[77,41.0,.51,.38]]){
      drain(x,z,w,d);
    }
  }
  const landing=[[12,-58],[28,-58],[29,-67],[35,-70],[30,-78],[18,-75],[18,-66],[12,-64]];
  surface(northLanding,pavers,landing,.052,4.5);
  box(northLanding,podiumEdge,11.1,.46,10.4,22.4,-.19,-69.15);
  for(const [a,b,c,d] of [[12,-58,12,-64],[12,-64,17.9,-66],[18,-66,18,-75],[29,-67,35,-70]]){
    guardrail(northLanding,a,b,c,d,.06,.06,steel,1.6);
  }

  // East subway stairs to MTR Hung Hom Station (ref10: yellow "請小心梯級" header + "紅磡站 Hung Hom Station")
  const approach=group("coliseum_east_podium_stairs",site);
  rectangle(site,pavedLane,95.1,24.7,8.26,12.8,-3.31,4.5);
  for(const x of [90.96,99.02]){
    box(site,podiumEdge,.22,3.3,27.3,x,-1.65,36.0);
    guardrail(site,x,22.4,x,49.7,.03,.03,steel,2.1);
  }
  guardrail(site,91,22.4,99,22.4,.03,.03,steel,2.0);
  approach.position.set(95.0,0,30.5);
  approach.rotation.y=Math.PI;
  stairs(approach,0,7.4,-19.3,7.3,.13,-3.29);
  if(!far){
    // Subway portal header wall at the bottom of the east stairs (ref10)
    box(site,ivoryPanel,8.1,1.35,.45,95.0,-.68,22.4);
    box(site,yellowLine,7.6,.44,.08,95.0,-.28,22.65);
    lettering(site,"請小心梯級  PLEASE MIND THE STEPS",95.0,-.28,22.71,7.0,.32,{color:"#1f2324",font:76});
    lettering(site,"紅磡站  Hung Hom Station",95.0,-.94,22.69,5.8,.36,{color:"#22282c",font:86});
    box(nightGroup,warmGlow,7.2,.14,.14,95.0,-1.32,22.75);
  }
  rectangle(site,paverDark,85,28.6,.51,57,.03,4.5);
  // Fixed east perimeter guardrails aligned cleanly along the actual podium polygon edges!
  guardrail(site,103.5,30,108.8,84.4,.03,.03,steel,2.5);
  guardrail(site,93.7,-46.1,103.3,29.5,.03,.03,steel,2.6);
  guardrail(site,70.2,-65.0,93.7,-46.1,.03,.03,steel,2.6);
  guardrail(site,-111,-51,-111,83,.03,.03,steel,2.5);

  // ── 8. REALISTIC HONG KONG VEGETATION (Ficus / Cypress / Palms) & FLAGPOLE ROW ──
  const palms=[],palmTones=[];
  function streetTree(x,z,scale=1,kind="broad"){
    const palm=kind==="palm",cypress=kind==="cypress";
    const h=(palm?4.8:cypress?5.4:3.2)*scale;
    const wobble=cypress?0:(seed()-.5)*1.05*scale;
    const base=v(x,.36,z),bend=v(x+wobble*.58,h*.52,z+.10*scale),top=v(x+wobble,h,z);
    if(cypress){
      // Tall conical dark-green juniper / cypress trees lining the south-west piazza (ref0 & ref8)
      cylinder(furniture,trunk,.11*scale,h*.55,x,h*.28+.32,z);
      const layers=far?3:7;
      for(let l=0;l<layers;l++){
        const t=l/(layers-1);
        const r=(1.15*(1-t*.78)+.18)*scale;
        const y=.95*scale+t*(h-.75*scale);
        const sub=far?1:3;
        for(let k=0;k<sub;k++){
          const a=k*2.094+l*1.3+seed()*.5;
          const off=far?0:r*.26;
          batch(furniture,l%2?sprayA:sprayB,cypressMats[(l+k)%cypressMats.length],
            v(x+Math.cos(a)*off,y,z+Math.sin(a)*off),[r*.92,r*.78,r*.92],
            new T.Quaternion().setFromAxisAngle(up,a));
        }
      }
      if(!far) hk.contact(furniture,x,.55,z,2.4*scale,2.4*scale,.35);
      return;
    }
    beam(furniture,trunk,base,bend,(palm?.125:.18)*scale,(palm?.125:.18)*scale,true);
    beam(furniture,bark,bend,top,(palm?.11:.14)*scale,(palm?.11:.14)*scale,true);
    if(palm){
      const frondCount=far?6:10;
      for(let i=0;i<frondCount;i++){
        const a=i*Math.PI*2/frondCount+seed()*.38;
        const direction=v(Math.cos(a),0,Math.sin(a));
        const across=v(Math.sin(a),0,-Math.cos(a));
        const length=(1.8+seed()*.82)*scale;
        const frond=t=>top.clone().addScaledVector(direction,length*t).addScaledVector(up,scale*(2.14*t-2.56*t*t));
        const ribColor=new T.Color(0x6d7f46);
        if(!far) for(let k=1;k<6;k++) beam(furniture,trunk,frond((k-1)/5),frond(k/5),.012*scale,.012*scale,true);
        const segs=far?6:12;
        for(let k=1;k<=segs;k++){
          const t=k/(segs+1);
          const bPt=frond(t),back=frond(t-.065);
          const broad=Math.pow(Math.sin(t*Math.PI),.68)*scale*.54;
          for(const s of [-1,1]){
            const tip=bPt.clone().addScaledVector(across,broad*s).addScaledVector(direction,.28*scale).addScaledVector(up,-.19*scale);
            const middle=bPt.clone().lerp(tip,.40).addScaledVector(direction,.11*scale);
            const tone=new T.Color(seed()<.5?0x587242:0x6d814c);
            for(const [pt,col] of [[bPt,ribColor],[middle,tone],[tip,tone],[back,ribColor]]){
              palms.push(...pt.toArray());
              palmTones.push(col.r,col.g,col.b);
            }
          }
        }
      }
    }else{
      const branches=far?4:9;
      for(let i=0;i<branches;i++){
        const a=2.399963*i+seed()*.15;
        const radius=(.45+seed()*1.25)*scale;
        const b=top.clone().add(v(Math.cos(a)*radius,(seed()-.25)*1.45*scale,Math.sin(a)*radius));
        if(!far) beam(furniture,bark,bend,b,.046*scale,.046*scale,true);
        const tufts=far?2:5;
        for(let j=0;j<tufts;j++){
          const angle=j*Math.PI*.4+a;
          const size=(.65+seed()*.48)*scale;
          const lp=b.clone().add(v(Math.cos(angle)*size*.85,(seed()-.25)*.72*scale,Math.sin(angle)*size*.85));
          const rot=new T.Quaternion().setFromAxisAngle(up,angle);
          batch(furniture,(i+j)%2?sprayA:sprayB,leafMats[(i+j)%leafMats.length],lp,[size*1.16,size*.82,size],rot);
        }
      }
      if(!far) hk.contact(furniture,x,.56,z,3.4*scale,3.4*scale,.32);
    }
  }

  for(const [x,z] of [[-101.9,37.6],[-101.9,49.6],[-101.9,61.2],[-101.9,72.9]]){
    box(site,parapet,8.4,.59,7.1,x,.305,z);
    box(site,earth,7.55,.10,6.28,x,.623,z);
    if(!far){
      for(const [dx,dz] of [[-2.7,-2.0],[2.4,-2.1],[-.8,-2.26],[2,2.03],[-2.3,1.63]]){
        batch(furniture,sprayA,leafMats[1],v(x+dx,.82,z+dz),[.95,.46,.72]);
        batch(furniture,sprayB,leafMats[2],v(x+dx+.28,.84,z+dz+.22),[.68,.52,.62]);
      }
    }
    streetTree(x-.4,z,1.02,"broad");
  }
  for(const [x,z] of [[-98,-14],[-92,-15],[-87,-15.5],[-81,-16]]){
    box(site,parapet,4.24,.59,4.24,x,.30,z);
    box(site,soil,3.82,.10,3.82,x,.626,z);
    streetTree(x,z,.88,"palm");
  }
  const palmGeometry=new T.BufferGeometry();
  palmGeometry.setAttribute("position",new T.Float32BufferAttribute(palms,3));
  palmGeometry.setAttribute("color",new T.Float32BufferAttribute(palmTones,3));
  const frondIndices=[];
  for(let start=0;start<palms.length/3;start+=4) frondIndices.push(start,start+1,start+2,start,start+2,start+3);
  palmGeometry.setIndex(frondIndices);
  palmGeometry.computeVertexNormals();
  mesh(furniture,palmGeometry,frondMaterial);

  const ventPlaza=group("coliseum_west_vent_shaft_courtyard",furniture);
  box(ventPlaza,parapet,11.6,.38,20.4,-98,.19,6.83);
  box(ventPlaza,soil,10.85,.09,19.55,-98,.39,6.83);
  for(const z of [1.1,6.4,11.7]){
    const x=-100.1;
    box(ventPlaza,stone,2.85,2.9,3.2,x,1.68,z);
    box(ventPlaza,vent,2.52,.68,2.87,x,3.03,z);
    shellSurface(ventPlaza,parapet,
      [[x-1.45,3.28,z+1.64],[x+2.34,4.38,z+1.64],[x+2.34,4.38,z-1.64],[x-1.45,3.28,z-1.64]],
      [[0,0],[1,0],[1,1],[0,1]]);
    for(const dz of [-1.59,1.59]){
      beam(ventPlaza,parapet,v(x-1.45,3.28,z+dz),v(x+2.34,4.38,z+dz),.18,.18);
      beam(ventPlaza,parapet,v(x+1.17,2.83,z+dz),v(x+2.33,4.39,z+dz),.37,.29);
    }
  }

  // Harbour-edge south planter strip: conical dark-green cypresses on west half, broad shade trees on east half (ref0!)
  const treeStrip=group("coliseum_harbour_edge_planting",furniture);
  box(treeStrip,parapet,123,.45,3.75,6,.235,79.6);
  box(treeStrip,earth,122.28,.1,3.26,6,.495,79.6);
  for(const [x,s,kind] of [
    [-53,.96,"cypress"],[-47,.88,"cypress"],[-39,.92,"cypress"],[-31,.82,"cypress"],[-23,.95,"cypress"],
    [-14,.92,"cypress"],[-5,.88,"broad"],[6,.95,"broad"],[17,1.06,"broad"],
    [27,.82,"broad"],[37,.92,"broad"],[47,1.12,"broad"],[57,.94,"broad"]
  ]){
    streetTree(x,79.5,s,kind);
    if(!far) for(const dx of [-1.05,.95]) batch(furniture,sprayA,leafMats[2],v(x+dx,.68,78.64),[1.05,.42,.60]);
  }

  // Row of 8 brushed-steel flagpoles along the south-west piazza (verified in ref0 & ref8!)
  const flagpoles=group("coliseum_piazza_flagpoles",furniture);
  const flagClothRed=mat(0xb82422,{side:T.DoubleSide,roughness:.76});
  const flagClothTeal=mat(0x1f6e5c,{side:T.DoubleSide,roughness:.76});
  const flagClothGold=mat(0xc99c28,{side:T.DoubleSide,roughness:.76});
  for(let i=0;i<8;i++){
    const x=-68.5+i*3.45,z=74.8;
    cylinder(flagpoles,cutStone,.26,.48,x,.24,z);
    cylinder(flagpoles,steel,.055,9.6,x,5.05,z);
    cylinder(flagpoles,roofMast,.095,.14,x,9.90,z);
    if(!far&&(i===2||i===3||i===4||i===5)){
      // Gently rippled solid ceremonial banners on central poles (original non-logo geometry)
      const cloth=i===3||i===4?flagClothRed:i===2?flagClothGold:flagClothTeal;
      const fg=new T.PlaneGeometry(1.75,1.12,6,2);
      const pos=fg.attributes.position;
      for(let k=0;k<pos.count;k++){
        const px=pos.getX(k)+.875;
        pos.setZ(k,Math.sin(px*3.2+i)*.12*(px/1.75));
      }
      fg.computeVertexNormals();
      const fm=mesh(flagpoles,fg,cloth);
      fm.position.set(x+.90,9.12,z);
    }
    if(!far) hk.contact(flagpoles,x,.028,z,1.1,1.1,.34);
  }

  guardrail(site,-105,84.8,-13,84.8,.02,.02,steel,2.7);
  guardrail(site,-12,84.8,56,84.8,.02,.02,steel,2.7);
  guardrail(site,57,84.8,84,84.6,.02,.02,steel,2.7);
  guardrail(site,-109,-53,-96,-53,.03,.03,steel,2.6);
  for(const [x,z] of [[-108,-32],[-108,-12],[-108,24],[-77,-55],[-48,-56],[-25,-59],[27,-61],[51,-62],[74,-55],[99,-11],[104,60],[86,81],[58,81],[24,82],[-16,82],[-53,81],[-90,79]]){
    box(furniture,cutStone,.45,.25,.45,x,.135,z);
    cylinder(furniture,steel,.065,5.05,x,2.64,z);
    const luminaire=new T.Quaternion().setFromAxisAngle(up,Math.PI*.25);
    batch(furniture,lampCover,lampHead,v(x+.05,5.333,z),[.37,.29,.32],luminaire);
    box(furniture,lampLens,.47,.039,.39,x+.05,5.14,z);
    if(!far) box(nightGroup,warmGlow,.44,.06,.36,x+.05,5.10,z);
  }
  const piazzaPosts=group("coliseum_piazza_information_and_lights",furniture);
  for(const [x,z] of [[-34.6,56.6],[-15.4,57.8],[15.6,56.5],[38.7,56.3]]){
    box(piazzaPosts,parapet,.425,.102,.39,x,.06,z);
    box(piazzaPosts,plaque,.34,3.75,.23,x,1.936,z);
    box(piazzaPosts,foyerGlass,.28,3.31,.05,x,1.776,z+.135);
    box(piazzaPosts,ivoryPanel,.17,.54,.025,x,1.111,z+.167);
    cylinder(piazzaPosts,steel,.033,1.05,x,4.18,z);
    batch(piazzaPosts,lampCover,lampHead,v(x,4.766,z),[.37,.37,.29]);
    box(piazzaPosts,lampLens,.494,.035,.366,x,4.565,z);
    if(!far){
      box(nightGroup,warmGlow,.46,.06,.34,x,4.52,z);
      hk.contact(piazzaPosts,x,.028,z,1.2,1.2,.38);
    }
  }

  // ── 9. FIVE STEEL LATTICE RING SHADE STRUCTURES (2009 East Asian Games Piazza) ──
  const shelterRims=[0x26627c,0xc9ac48,0x1d6c53,0xa93e3a,0x374c4c].map(color=>mat(color,{roughness:.44,metalness:.14}));
  const capGeometry=new T.RingGeometry(.29,1,far?24:64);
  const shelterGeometry=new T.CylinderGeometry(1,.96,1,far?16:36);
  const slats=[0x81624b,0x9b7858,0x886c55,0xa07d60].map(color=>mat(color,{roughness:.76}));
  for(const [index,x,z,R] of [[0,-89.2,37.3,4.28],[1,-79.3,26.4,3.56],[2,-87.9,28.6,3.91],[3,-79.8,34.1,3.63],[4,-80.0,42.4,3.28]]){
    const height=4.85+R*.2;
    const baseR=R*.55;
    batch(furniture,shelterGeometry,podiumEdge,v(x,.127,z),[baseR+.15,.25,baseR+.15]);
    batch(furniture,shelterGeometry,ventFrame,v(x,.305,z),[baseR+.32,.14,baseR+.32]);
    batch(furniture,shelterGeometry,stone,v(x,.412,z),[baseR+.40,.092,baseR+.40]);
    batch(furniture,shelterGeometry,warmSeat,v(x,.505,z),[baseR+.34,.092,baseR+.34]);
    batch(furniture,shelterGeometry,parapet,v(x,.675,z),[baseR-.19,.29,baseR-.19]);
    if(!far){
      batch(furniture,ring,steel,v(x,.554,z),[baseR+.21,baseR+.21,1.3],flatRotation);
      hk.contact(furniture,x,.028,z,R*2.2,R*2.2,.36);
      box(nightGroup,warmGlow,.5,.08,.5,x,height-.38,z);
    }
    const ribs=far?6:10,segs=far?6:14;
    for(const sign of [-1,1]){
      for(let i=0;i<ribs;i++){
        const phase=i*Math.PI*2/ribs;
        let prior;
        for(let j=0;j<=segs;j++){
          const t=j/segs;
          const r=R*(.35-.62*t+.94*t*t+.33*t**3);
          const a=phase+sign*t*1.53;
          const pt=v(x+Math.cos(a)*r,.85+t*(height-.85),z+Math.sin(a)*r);
          if(prior) beam(furniture,whiteSteel,prior,pt,.046,.046,true);
          prior=pt;
        }
      }
    }
    batch(furniture,ring,shelterRims[index],v(x,height,z),[R,R,7.0],flatRotation);
    batch(furniture,ring,whiteSteel,v(x,height-.10,z),[R*.96,R*.96,3.0],flatRotation);
    batch(furniture,capGeometry,awningFabric,v(x,height-.14,z),[R*.89,R*.89,1],flatRotation);
    batch(furniture,ring,whiteSteel,v(x,height-.184,z),[R*.274,R*.274,1.7],flatRotation);
    if(!far){
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4;
        beam(furniture,whiteSteel,v(x,height-.45,z),v(x+Math.cos(a)*R*.94,height-.10,z+Math.sin(a)*R*.94),.045,.045,true);
      }
      const slatCount=Math.ceil(2*Math.PI*baseR/.16);
      for(let j=0;j<slatCount;j++){
        const a=j*Math.PI*2/slatCount;
        const dir=new T.Quaternion().setFromAxisAngle(up,a);
        const rot=dir.clone().multiply(new T.Quaternion().setFromAxisAngle(v(1,0,0),-.245));
        batch(furniture,cube,slats[j%slats.length],v(x+Math.sin(a)*(baseR-.19),.82,z+Math.cos(a)*(baseR-.19)),[.129,.61,.071],rot);
      }
      batch(furniture,ring,steel,v(x,1.118,z),[baseR-.265,baseR-.265,.9],flatRotation);
    }
  }

  const rings=group("coliseum_southern_piazza_ring_sculpture",furniture);
  rings.position.set(-62.3,0,62.1);
  for(const [i,x,z,height,tilt] of [[0,-.87,.17,5.18,.42],[1,-.30,-.32,5.66,.73],
    [2,.27,.36,5.56,.29],[3,.89,-.23,5.28,.58]]){
    const m=shelterRims[[1,0,3,2][i]];
    cylinder(rings,m,.044,height,x,height*.5,z);
    const rot=new T.Quaternion().setFromEuler(new T.Euler(tilt,.22*(i-1),-.25*(i-1)));
    batch(rings,ring,m,v(x,height+.37,z),[.58,.43,2.3],rot);
    cylinder(rings,steel,.079,.075,x,.059,z);
  }

  // Night architectural lighting & foyer interior fill lights (single-model only)
  if(!far&&!atlas){
    for(const [x,y,z,power,col,dist] of [
      [-50,9.5,2,1400,0xffe4b8,68],[-44,2.8,0,620,0xcff8f0,26],[-44,2.8,21,540,0xffdfa8,22],
      [0,10.5,48,1500,0xffe0b2,72],[0,10.5,-48,1400,0xffe2b5,72],[48,10.5,0,1200,0xffe0b2,66],
      [-84,5.2,34,680,0xffdfb0,34]
    ]){
      const pt=new T.PointLight(col,power,dist,2);
      pt.position.set(x,y,z);
      nightGroup.add(pt);
    }
    for(const [x,y,z,power] of [[-42,2.9,-6,260],[-42,2.9,6,260],[-43,2.8,21,220]]){
      const pt=new T.PointLight(0xfff0d6,power,20,2);
      pt.position.set(x,y,z);
      interiorLight.add(pt);
    }
  }

  for(const {parent,geometry,material,matrices} of batches.values()){
    const result=new T.InstancedMesh(geometry,material,matrices.length);
    matrices.forEach((matrix,index)=>result.setMatrixAt(index,matrix));
    result.computeBoundingBox();
    result.computeBoundingSphere();
    parent.add(result);
  }
  hk.finish();
  if(!far&&!atlas){
    // Keep flat site paving receiving shadows cleanly without self-shadow acne
    site.traverse(part=>{
      if(part.isMesh) part.castShadow=false;
    });
  }

  root.userData.setPreviewView=view=>{
    const night=view==="night";
    nightGroup.visible=night;
    interiorLight.visible=view==="entrance"||view==="canopy"||night;
    hk.strength.value=night?.14:1;
    lampLens.emissiveIntensity=night?1.85:.35;
    counterInterior.emissiveIntensity=night?.95:.24;
    for(const m of soffitMats) m.emissiveIntensity=night?.24:.18;
    for(const m of gates) m.emissive.set(night?m.color.clone().multiplyScalar(.38):0);
    foyerGlass.emissive.set(night?0x1f5f58:0);
    foyerGlassAlt.emissive.set(night?0x266d64:0);
    concourseGlass.emissive.set(night?0x3a3220:0);
  };
  root.userData.detailViews={
    piazza:{target:[-8,11.9,10],theta:-.79,phi:1.385,span:87,frameWidth:168,mobile:{span:104,frameWidth:186}},
    entrance:{target:[-45.35,3.67,5.6],theta:-1.18,phi:1.619,distance:26.5,fieldOfView:55,mobile:{distance:33,fieldOfView:58}},
    canopy:{target:[-51.5,5.6,18.5],theta:-.72,phi:1.58,distance:36,fieldOfView:48,mobile:{distance:44,fieldOfView:52}},
    bluegate:{target:[-11.5,6.6,41.7],theta:-.47,phi:1.67,distance:37.5,fieldOfView:51,mobile:{distance:44,fieldOfView:54}},
    yellow:{target:[-6.5,7.2,-42.5],theta:2.82,phi:1.64,distance:38,fieldOfView:50,mobile:{distance:46,fieldOfView:54}},
    station:{target:[0,10.45,-12],theta:2.78,phi:1.37,span:82,frameWidth:153,mobile:{span:98,frameWidth:176}},
    roof:{target:[-1,18.2,2.7],theta:.22,phi:.57,span:127,frameWidth:156,mobile:{span:145,frameWidth:176}},
    night:{target:[-12,11.6,12],theta:-.76,phi:1.40,span:90,frameWidth:172,exposure:1.18,lightScale:[.22,.16,.24],mobile:{span:108,frameWidth:188}}
  };
  return root;
};
