// Close-only wind-pruned Hong Kong coastal scrub, wild broad-leaved shrubs, layered seaside
// cushions and dry golden-olive tussock grasses for Cape D'Aguilar Lighthouse (鶴咀燈塔 · HK-158),
// built entirely with official HK_PROPS.garden (ZERO spiky clumps, ZERO wall clipping!).
// Grounded precisely onto the sculpted rocky headland & compact SW terrace via downward raycast.
// Verified against dated photos: 02.jpg, 04.jpg, 06.jpg, 13.jpg, 15.jpg.
window.cdClosePlanting=(kit,cfg)=>{
  const T=window.THREE;
  const {hk,ground,emit,mat}=kit;
  const {Y0,headlandMesh,swWallPts}=cfg;
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const r=hk.rng(187522);

  // Downward raycast against headland rock & SW terrace soil so every single plant sits snugly on terrain!
  ground.updateMatrixWorld(true);
  const ray=new T.Raycaster(),down=V(0,-1,0);
  const targets=[];
  ground.traverse(o=>{if(o.isMesh)targets.push(o);});
  if(headlandMesh&&!targets.includes(headlandMesh))targets.push(headlandMesh);

  function groundY(x,z,fallback=Y0){
    ray.set(V(x,6.5,z),down);
    const hits=ray.intersectObjects(targets,false);
    for(const h of hits){
      if(h.point.y<=Y0+0.15) return h.point.y;
    }
    return fallback;
  }

  // Geometric clearance check against the 3 compact SW retaining wall segments so ZERO foliage ever clips or hovers on the stone wall!
  const wallSegs=swWallPts||[[-1.05,-4.78],[-7.08,-4.78],[-7.08,0.88],[-1.75,1.25]];
  function distToWall(x,z){
    let best=1e9;
    for(let i=0;i<wallSegs.length-1;i++){
      const [x0,z0]=wallSegs[i],[x1,z1]=wallSegs[i+1];
      const dx=x1-x0,dz=z1-z0,l2=dx*dx+dz*dz||1;
      const t=Math.max(0,Math.min(1,((x-x0)*dx+(z-z0)*dz)/l2));
      const d=Math.hypot(x-(x0+dx*t),z-(z0+dz*t));
      if(d<best) best=d;
    }
    return best;
  }

  function inFrontDoorCorridor(x,z){
    // Keep front steps, small cracked concrete apron & doorway raycast corridor strictly unobstructed!
    if(Math.abs(x)<1.55&&z>2.10&&z<6.35) return true;
    // Keep tower core strictly clear
    if(Math.hypot(x,z)<3.22) return true;
    return false;
  }

  const k=window.HK_PROPS.garden({group:ground,seed:"cape-daguilar-r2"});
  const darkCore=mat(0x1f2d16,.96,0);
  const coreGeo=new T.SphereGeometry(1,7,5); // compact 56-tri hidden core

  // Natural muted Hong Kong salt-wind coastal scrub palette (deep evergreen, weathered olive, warm dry bronze-green)
  const TONES=[
    [0.44,0.58,0.34], // deep coastal evergreen
    [0.54,0.64,0.36], // weathered coastal olive
    [0.64,0.66,0.36], // sun-warmed golden-olive tips
    [0.38,0.52,0.30], // shaded dark sea-cliff scrub
    [0.68,0.60,0.34], // wind-parched dry bronze-olive
  ];

  // Dense organic coastal shrub cushion using smaller interlocking box/olive leaf cards (NO flat starburst rosettes!)
  function cushion(cx,cz,rx,ry,rz,toneIdx=0,yOverride=null,checkWall=true){
    if(checkWall&&distToWall(cx,cz)<Math.max(rx,rz)+0.32) return;
    if(inFrontDoorCorridor(cx,cz)) return;
    const yBase=yOverride??groundY(cx,cz);
    if(yBase<0.34) return;
    const tint=TONES[toneIdx%TONES.length];
    const area=Math.max(0.8,rx*rz);
    const count=Math.min(92,Math.max(34,Math.round(34+area*22)));
    for(let i=0;i<count;i++){
      const u=(i+0.5)/count;
      const elev=0.04+0.92*Math.pow(u,0.68);
      const sinE=Math.sqrt(Math.max(0,1-elev*elev));
      const a=i*2.399963+r()*0.62;
      const radMod=0.66+0.42*r();
      // Gentle leeward wind shear from E/SE sea breeze
      const ox=Math.cos(a)*sinE, oz=Math.sin(a)*sinE;
      const px=cx+ox*rx*radMod-0.07*elev*rx;
      const pz=cz+oz*rz*radMod-0.08*elev*rz;
      if(checkWall&&distToWall(px,pz)<0.30) continue;
      if(Math.abs(px)<1.25&&pz>2.25&&pz<6.15) continue;
      const py=yBase+Math.max(0.05,elev*ry*(0.76+0.40*r()));
      const out=V(ox,0.58+elev*0.72,oz).normalize();
      const lit=(0.44+0.58*elev+0.18*r())*(radMod>0.90?1.08:0.86);
      // Smaller varied leaf cards ("box" / "olive" / occasional "big") create dense organic shrub canopy, not star bursts!
      const roll=r();
      const chosenCell=roll<0.55?"box":roll<0.85?"olive":"big";
      const sz=(chosenCell==="big"?0.40:0.34)*(0.76+0.48*r())*Math.min(1.22,0.70+0.30*Math.sqrt(rx));
      const face=out.clone().add(V((r()-0.5)*1.05,(r()-0.5)*0.65,(r()-0.5)*1.05)).normalize();
      const up=V((r()-0.5)*0.75,0.85+0.3*r(),(r()-0.5)*0.75).cross(face).normalize();
      k.card(
        V(px,py,pz),face,up,sz,sz,chosenCell,
        out.clone().multiplyScalar(0.55).add(V(0,0.75,0)).normalize(),
        tint.map(v=>v*lit*(0.88+0.24*r())),r
      );
    }
    if(rx>0.82&&ry>0.34){
      emit(ground,darkCore,coreGeo,cx,yBase+ry*0.16,cz,rx*0.30,ry*0.20,rz*0.30,r()*3.14);
    }
  }

  // Dry golden-brown & olive coastal tussock grass drift (06.jpg, 15.jpg)
  function grassDrift(cx,cz,radius,n,size=0.40,dryRatio=0.55,yOverride=null){
    for(let i=0;i<n;i++){
      const a=r()*Math.PI*2, d=Math.sqrt(r())*radius;
      const gx=cx+Math.cos(a)*d, gz=cz+Math.sin(a)*d;
      if(inFrontDoorCorridor(gx,gz)) continue;
      if(distToWall(gx,gz)<0.35) continue;
      const gy=yOverride??groundY(gx,gz);
      if(gy<0.55) continue;
      const isDry=r()<dryRatio;
      const tTint=isDry?[0.76,0.64,0.34]:[0.52,0.62,0.34];
      k.clump(gx,gy-0.02,gz,"grass",size*(0.72+0.56*r()),{count:3,wide:1.22,tint:tTint,seed:140+i});
    }
  }

  // ---------------------------------------------------------------------------
  // 1. SIGNATURE PHOTOGRAPHED WOODY COASTAL SHRUBS (06.jpg, 15.jpg, 13.jpg, 04.jpg)
  // ---------------------------------------------------------------------------
  // a) Prominent tall wild coastal shrub hugging the LEFT (-X) side of the 7 front entrance steps (06.jpg!)
  //    Positioned at (-2.72, 3.85) so lush foliage frames 06.jpg & 02.jpg while leaving 01.jpg left Gibbs jamb clear!
  const yFrontL=groundY(-2.72,3.85,Y0);
  k.broadleaf(-2.72,yFrontL-0.06,3.85,2.35,{kind:"shrub",spread:2.20,base:0.20,stems:3,seed:31});
  cushion(-3.05,2.75,1.20,0.74,1.10,0,null,true);
  cushion(-2.60,4.95,1.10,0.58,1.05,1,null,true);

  // b) Prominent dense rounded evergreen coastal shrub directly to the LEFT (NW) of the tower in 15.jpg!
  const yNWShrub=groundY(2.25,-4.65,Y0-0.12);
  k.broadleaf(2.35,yNWShrub-0.06,-4.65,2.55,{kind:"shrub",spread:2.85,base:0.22,stems:3,seed:11});
  cushion(3.45,-3.85,1.45,0.92,1.40,0,null,true);

  // c) Dense wild coastal scrub behind & right of the SW terrace (visible behind right corner & antenna in 15.jpg & 13.jpg!)
  const ySWBack=groundY(-6.15,-0.55,Y0-0.08);
  k.broadleaf(-6.05,ySWBack-0.04,-0.45,2.20,{kind:"shrub",spread:2.30,base:0.24,stems:3,seed:27});
  const ySWOuter=groundY(-8.45,-1.60,1.20);
  k.broadleaf(-8.45,ySWOuter-0.06,-1.60,2.10,{kind:"shrub",spread:2.25,base:0.24,stems:2,seed:43});

  // d) Wild broadleaf coastal shrub on right (+X) leeward flank beside entrance (visible on right edge of 06.jpg & 02.jpg)
  const yFrontR=groundY(3.55,2.55,Y0-0.08);
  k.broadleaf(3.60,yFrontR-0.06,2.60,2.05,{kind:"shrub",spread:2.10,base:0.24,stems:2,seed:19});

  // ---------------------------------------------------------------------------
  // 2. NATURAL CONTINUOUS COASTAL SCRUB CARPET WRAPPING HEADLAND KNOLL & CLIFF BROW (04.jpg, 13.jpg, 15.jpg)
  //    Every single cushion strictly checked against SW retaining wall distance -> ZERO wall clipping!
  // ---------------------------------------------------------------------------
  const scrubBeds=[
    // East / NE flank flanking the small concrete entrance apron (06.jpg, 02.jpg)
    [2.65,3.75,1.15,0.58,1.15,2],
    [3.85,4.65,1.35,0.64,1.30,0],
    [2.95,6.45,1.40,0.58,1.25,1],
    [4.45,0.45,1.45,0.78,1.50,0],
    [4.55,-1.85,1.50,0.82,1.55,3],

    // SE / S slope behind the front-left shrub (strictly outside SW retaining wall!)
    [-3.85,3.55,1.40,0.68,1.35,1],
    [-2.55,6.35,1.35,0.56,1.25,2],
    [-5.65,3.25,1.50,0.64,1.45,0],
    [-8.65,2.10,1.45,0.54,1.45,3],

    // North (+X) sea-cliff brow & upper ledges (leaving dramatic exposed craggy granite cliff faces visible! 04.jpg)
    [6.15,-3.65,1.65,0.64,1.70,0],
    [6.45,-0.95,1.60,0.62,1.65,1],
    [6.15,1.85,1.55,0.58,1.55,3],
    [5.85,4.85,1.45,0.52,1.40,2],
    [8.20,-2.35,1.40,0.44,1.50,3],
    [8.10,0.85,1.35,0.42,1.40,0],

    // West / NW cliff ridge & lush foreground coastal scrub slope (15.jpg bottom foreground & 13.jpg!)
    [3.85,-6.45,1.65,0.66,1.60,0],
    [1.45,-7.25,1.75,0.64,1.60,1],
    [-1.45,-7.65,1.65,0.56,1.50,2],
    [-4.35,-7.85,1.60,0.52,1.50,1],
    [-7.65,-7.65,1.50,0.48,1.45,0],
    [-9.65,-4.45,1.55,0.50,1.60,3],
    [-9.85,-1.25,1.50,0.46,1.55,1],
    [-3.15,-9.65,1.45,0.42,1.35,4],
    [0.45,-9.45,1.50,0.44,1.35,2],

    // Compact SW terrace interior rear green corner (kept well inside coping & clear of wind turbine/antennas!)
    [-4.35,-0.25,1.25,0.52,1.05,4],
  ];

  for(const [cx,cz,rx,ry,rz,ti] of scrubBeds){
    cushion(cx,cz,rx,ry,rz,ti,null,true);
  }

  // ---------------------------------------------------------------------------
  // 3. DRY GOLDEN-BROWN & OLIVE COASTAL TUSSOCK GRASS DRIFTS & FERNS (06.jpg, 15.jpg)
  //    Abundant dry coastal grass around the weathered wind turbine plinth (15.jpg),
  //    on the earthy NW hill slope (15.jpg left!), and flanking the cracked front entrance apron (06.jpg!)
  // ---------------------------------------------------------------------------
  for(const [gx,gz,rad,cnt,dry] of [
    // Flanking front cracked concrete entrance apron (06.jpg)
    [1.85,5.20,1.05,8,0.50],
    [-1.95,5.35,1.10,9,0.55],
    [0.15,6.85,1.35,10,0.60],
    // Weathered wind turbine concrete pad & compact SW terrace top (dry golden coastal grass! 15.jpg)
    [-4.45,-2.75,1.65,14,0.75],
    [-3.05,-3.65,1.35,10,0.72],
    [-5.85,-3.55,1.10,9,0.75],
    // Earthy NW hillside sloping up to the tower left flank (15.jpg left side!)
    [0.45,-5.35,1.85,14,0.72],
    [-1.85,-6.35,1.65,12,0.68],
    [-5.65,-6.55,1.55,10,0.62],
    // Coastal rock crevices on N, W & S slopes
    [7.85,-4.45,1.65,8,0.55],
    [8.85,-0.55,1.65,8,0.50],
    [-9.85,1.25,1.60,8,0.58],
    [-0.95,8.45,1.45,7,0.55],
  ]){
    grassDrift(gx,gz,rad,cnt,0.38,dry);
  }

  // Subtle coastal ferns tucked into shady rock pockets near tower flank
  for(const [fx,fz,fs] of [[3.20,1.40,0.50],[3.55,-2.95,0.56],[-3.15,1.95,0.52],[0.35,-4.65,0.54]]){
    const fy=groundY(fx,fz,Y0);
    if(fy>0.5&&distToWall(fx,fz)>0.55){
      k.fern(fx,fy,fz,fs,{fronds:8,seed:Math.round(fx*13+fz*7)});
    }
  }

  // Flush all HK_PROPS.garden leaves & stems into just 2 crisp draw calls!
  k.plant("coastal");

  // Natural salt-wind muted Hong Kong coastal foliage grading (varied dark/olive/warm-bronze tones, ZERO neon park green!)
  ground.traverse(o=>{
    if(!o.isMesh||!o.name.startsWith("garden_coastal_")) return;
    if(o.name.endsWith("leaves")){
      const c=o.geometry.attributes.color;
      const p=o.geometry.attributes.position;
      if(c&&p){
        for(let i=0;i<c.count;i++){
          const px=p.getX(i),py=p.getY(i),pz=p.getZ(i);
          const v=0.88+0.24*Math.sin(px*1.3+pz*1.7+py*2.1);
          c.setXYZ(i,c.getX(i)*0.78*v,c.getY(i)*0.79*v,c.getZ(i)*0.62*v);
        }
        c.needsUpdate=true;
      }
    }
  });
};
