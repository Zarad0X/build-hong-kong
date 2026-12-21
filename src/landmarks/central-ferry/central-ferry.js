/* Central Star Ferry Pier 7 & Central Pier 8 (Hong Kong Maritime Museum) + Central Terminal Building & Edwardian Clock Tower.
 * Built 2006 (neo-Edwardian heritage style), HKMM relocated to Pier 8 in 2013.
 * Origin at symmetry center between Pier 7 (+X, west) and Pier 8 (-X, east).
 * +Z points seaward (22.2° NNE into Victoria Harbour); -Z points landward (202.2° SSW toward Man Kwong Street).
 * Y = 0.0 is Victoria Harbour waterline; Y = 2.60 m is promenade & lower deck (mapDatum = -2.60).
 */
window.buildCentralFerry=function buildCentralFerry(detail="studio"){
  const T=window.THREE,root=new T.Group();
  root.name="central_star_ferry_pier_complex";
  const hk=window.makeHKFinishes(root,detail),{far,atlas}=hk;
  const staticMap=far||atlas;
  const v=(x,y,z)=>new T.Vector3(x,y,z),UP=v(0,1,0),PI=Math.PI,TAU=2*PI;
  const clamp=T.MathUtils.clamp,lerp=T.MathUtils.lerp;
  const grp=(name,p=root)=>{const g=new T.Group();g.name=name;p.add(g);return g;};

  const spec={
    waterY:0.0,deckY:2.60,l2Y:6.00,l3Y:9.40,eaveY:12.80,ridgeY:16.20,
    ctbL2Y:7.00,ctbRoofY:13.40,towerBaseY:14.50,clockY:18.85,cupolaY:21.20,
    p7X:49.05,p8X:-49.05,pierW:27.0,pierZ0:-20.7,pierZ1:57.1,fenderZ1:59.3,
    ctbZ0:-59.1,ctbZ1:-36.9,ctbWingZ0:-56.7,ctbWingZ1:-39.3,
    gableZ:18.3,gableW:7.4,
    ferryX:30.10,ferryZ:18.30,
    colZs:[-20.2,-14.3,-8.4,-2.5,3.4,9.3,14.6,22.0,27.3,33.2,39.1,45.0,50.9,56.8]
  };

  // Top-level named groups (promenade, harbour_water & night_lighting are listed in scenery)
  const pier7G=grp("central_ferry_pier7"),pier8G=grp("central_ferry_pier8"),
    ctbG=grp("central_ferry_ctb_clock"),vesselG=grp("central_ferry_vessel"),
    promG=grp("central_ferry_promenade"),waterG=grp("central_ferry_harbour_water"),
    nightG=grp("central_ferry_night_lighting");

  const cube=new T.BoxGeometry(1,1,1),
    cyl=new T.CylinderGeometry(1,1,1,far?8:16),
    cylThin=new T.CylinderGeometry(1,1,1,far?6:10),
    ball=new T.IcosahedronGeometry(1,1);
  const shim=new T.Object3D();
  const batches=new Map(),quads=new Map();

  let rngState=20061112;
  const rand=()=>((rngState=(Math.imul(rngState,1664525)+1013904223)>>>0)/4294967296);

  function canvasTex(w,h,paint,tile=false){
    const c=document.createElement("canvas");c.width=w;c.height=h;
    paint(c.getContext("2d"),w,h);
    const tex=new T.CanvasTexture(c);
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=far?2:8;
    if(tile)tex.wrapS=tex.wrapT=T.RepeatWrapping;
    return tex;
  }

  // Procedural textures matching 2006 Neo-Edwardian Central Pier 7 & 8 palette from reference photos
  const plasterTex=canvasTex(far?128:384,far?128:384,(c,w,h)=>{
    c.fillStyle="#efeae0";c.fillRect(0,0,w,h);
    for(let i=0;i<(far?900:6000);i++){
      c.fillStyle=i%2?"#d9d2c430":"#fffdf738";
      c.fillRect(rand()*w,rand()*h,1+rand()*2.6,1+rand()*2.6);
    }
  },true);

  const roofSeamTex=canvasTex(far?128:384,far?128:384,(c,w,h)=>{
    c.fillStyle="#4da19a";c.fillRect(0,0,w,h);
    const step=w/16;
    for(let x=0;x<w;x+=step){
      c.fillStyle="#357570";c.fillRect(x,0,Math.max(1.2,step*.16),h);
      c.fillStyle="#73c2bb66";c.fillRect(x+step*.16,0,Math.max(1,step*.12),h);
    }
    for(let i=0;i<(far?600:4000);i++){
      c.fillStyle=i%3?"#2b5d5a24":"#a6dfda22";
      c.fillRect(rand()*w,rand()*h,1.2,4+rand()*18);
    }
  },true);

  const brickTex=canvasTex(far?128:384,far?128:384,(c,w,h)=>{
    c.fillStyle="#8a5a4e";c.fillRect(0,0,w,h);
    const bw=w/12,bh=h/24;
    for(let row=0;row<24;row++)for(let col=-1;col<13;col++){
      const ox=(row%2)*bw*.5,sh=(rand()-.5)*22;
      c.fillStyle=`rgb(${clamp(Math.round(166+sh),120,210)},${clamp(Math.round(111+sh*.7),80,150)},${clamp(Math.round(97+sh*.6),70,135)})`;
      c.fillRect(col*bw+ox+1,row*bh+1,bw-1.8,bh-1.8);
    }
  },true);

  const stoneTex=canvasTex(far?128:384,far?128:384,(c,w,h)=>{
    c.fillStyle="#9da39a";c.fillRect(0,0,w,h);
    const a=w/8;
    for(let j=0;j<8;j++)for(let i=0;i<8;i++){
      const d=(rand()-.5)*18;
      c.fillStyle=`rgb(${Math.round(186+d)},${Math.round(184+d)},${Math.round(174+d)})`;
      c.fillRect(i*a+1,j*a+1,a-2,a-2);
    }
  },true);

  const std=(color,roughness=.8,opt={})=>new T.MeshStandardMaterial({color,roughness,...opt});
  const m={
    cream:std("#f2ede2",.82,{map:plasterTex}),
    warmWhite:std("#f7f4ec",.78,{map:plasterTex}),
    sage:std("#98aa96",.78,{map:plasterTex}),
    sageDark:std("#5b7462",.74),
    ferryGreen:std("#24523f",.62,{metalness:.14}),
    railGreen:std("#284a3d",.54,{metalness:.36}),
    roofTeal:std("#4ea39b",.52,{metalness:.26,map:roofSeamTex,side:T.DoubleSide}),
    cupolaStone:std("#d9dfd3",.68,{metalness:.10}),
    copperSpire:std("#4c7e74",.44,{metalness:.52}),
    timberDark:std("#242220",.92),
    seawall:std("#9e9b90",.90,{map:stoneTex}),
    brick:std("#c48a78",.88,{map:brickTex}),
    slab:std("#d2cfc4",.88,{map:stoneTex}),
    asphalt:std("#6e7376",.94),
    museumGrey:std("#454c50",.64,{metalness:.22}),
    museumBlue:std("#256eb8",.36,{metalness:.20}),
    museumGable:std("#c6c9c5",.82,{map:plasterTex}),
    glassPier:std("#587e84",.20,{metalness:.26,transparent:!far,opacity:far?1:.52,depthWrite:far,side:T.DoubleSide}),
    glassMuseum:std("#4e7488",.18,{metalness:.32,side:T.DoubleSide}),
    glassCanopy:std("#2d6658",.22,{metalness:.20,transparent:true,opacity:.68,depthWrite:false,side:T.DoubleSide}),
    glassClerestory:std("#8db6be",.22,{metalness:.24,transparent:!far,opacity:far?1:.62,depthWrite:far,side:T.DoubleSide}),
    glassWarm:std("#556862",.28,{metalness:.18,emissive:"#ffbe6a",emissiveIntensity:0}),
    hullGreen:std("#1f4d3b",.56,{metalness:.16}),
    hullWaterline:std("#7a2c24",.74),
    ferryCream:std("#f6f1e4",.64),
    ferryDeck:std("#735d49",.84),
    ferryBlack:std("#222628",.62,{metalness:.28}),
    anchorIron:std("#252a2e",.48,{metalness:.66}),
    crimson:std("#a82428",.54,{metalness:.10}),
    gold:std("#d4ad58",.38,{metalness:.46}),
    solar:std("#203048",.26,{metalness:.52}),
    bark:std("#665745",.90),
    soil:std("#4e4637",.95),
    foliage:["#375d34","#466d3c","#2e4f2d","#577b43"].map(c=>std(c,.86,{vertexColors:!far,side:far?T.FrontSide:T.DoubleSide})),
    warmGlow:std("#fff0c8",.38,{emissive:"#ffd378",emissiveIntensity:.85}),
    clockFaceGlow:std("#fffaf0",.42,{emissive:"#fff0c4",emissiveIntensity:.35}),
    amberBeacon:std("#e88c24",.40,{emissive:"#ff9818",emissiveIntensity:1.1}),
    whiteRing:std("#f5f3ec",.66),
    rubber:std("#252829",.94),
    steel:std("#98a2a6",.42,{metalness:.56})
  };

  // Register reflective skyline glass with identical names across map / mapExterior / viewer
  hk.glass("pier",m.glassPier,.42,12,1.2);
  hk.glass("museum",m.glassMuseum,.54,14,1.3);
  hk.glass("clerestory",m.glassClerestory,.40,12,1.2);
  hk.glass("shop",m.glassWarm,.36,10,1.1);
  if(!far){
    hk.masonry(m.slab,1.6,.8,1);
    hk.masonry(m.seawall,1.4,.7,1);
    for(const mt of [m.roofTeal,m.railGreen,m.copperSpire,m.anchorIron,m.steel,m.gold])hk.satin(mt,.38);
  }

  // Instanced primitive batching & quad batching helpers
  function put(p,g,mat,x,y,z,sx,sy,sz,rot=0){
    if(Math.min(Math.abs(sx),Math.abs(sy),Math.abs(sz))<1e-4)return;
    const key=`${p.uuid}:${g.uuid}:${mat.uuid}`;
    if(!batches.has(key))batches.set(key,{p,g,mat,list:[]});
    shim.position.set(x,y,z);shim.scale.set(sx,sy,sz);
    if(typeof rot==="number")shim.rotation.set(0,rot,0);
    else shim.quaternion.copy(rot);
    shim.updateMatrix();
    batches.get(key).list.push(shim.matrix.clone());
  }
  const box=(p,mat,x,y,z,w,h,d,rot=0)=>put(p,cube,mat,x,y,z,w,h,d,rot);
  const cylAt=(p,mat,x,y,z,r,h,g=cyl)=>put(p,g,mat,x,y,z,r,h,r,0);
  function beam(p,mat,a,b,w,d=w,g=cube){
    const dir=b.clone().sub(a),len=dir.length();
    if(len<1e-4)return;
    const q=new T.Quaternion().setFromUnitVectors(UP,dir.clone().divideScalar(len));
    put(p,g,mat,(a.x+b.x)*.5,(a.y+b.y)*.5,(a.z+b.z)*.5,w,len,d,q);
  }
  function poly(p,mat,pts,uv){
    const key=`${p.uuid}:${mat.uuid}`;
    if(!quads.has(key))quads.set(key,{p,mat,pos:[],idx:[],uv:[]});
    const o=quads.get(key),base=o.pos.length/3;
    for(const pt of pts)o.pos.push(pt.x,pt.y,pt.z);
    for(let i=2;i<pts.length;i++)o.idx.push(base,base+i-1,base+i);
    o.uv.push(...uv);
  }
  function quad(p,mat,a,b,c,d,s=4){
    const w=a.distanceTo(b)/s,h=a.distanceTo(d)/s;
    poly(p,mat,[a,b,c,d],[0,0,w,0,w,h,0,h]);
  }
  function tri(p,mat,a,b,c,s=4){
    const w=a.distanceTo(b)/s,h=a.distanceTo(c)/s;
    poly(p,mat,[a,b,c],[0,0,w,0,w*.5,h]);
  }
  function rail(p,a,b,h=1.10,mat=m.railGreen,pitch=far?3.2:1.15){
    beam(p,mat,a.clone().add(v(0,h,0)),b.clone().add(v(0,h,0)),.055,.055,cube);
    beam(p,mat,a.clone().add(v(0,.12,0)),b.clone().add(v(0,.12,0)),.04,.04,cube);
    if(!far){
      beam(p,mat,a.clone().add(v(0,h-.16,0)),b.clone().add(v(0,h-.16,0)),.035,.035,cube);
    }
    const len=a.distanceTo(b),n=Math.max(1,Math.round(len/pitch));
    for(let i=0;i<=n;i++){
      const pt=a.clone().lerp(b,i/n),major=i===0||i===n||i%4===0;
      const w=major?.065:.028;
      beam(p,mat,pt,pt.clone().add(v(0,major?h+.06:h,0)),w,w,cube);
    }
  }

  // Record column base positions for Blender InstancedMesh mounting in close tier!
  const columnPedestals=[];
  function pierColumn(p,x,z,y0,y1,r=.34,addBase=true){
    cylAt(p,m.warmWhite,x,(y0+y1)*.5,z,r,y1-y0);
    if(far){
      // Lightweight cap & base collar in distant map
      box(p,m.sage,x,y0+.32,z,r*2.4,.64,r*2.4);
      box(p,m.sage,x,y1-.22,z,r*2.5,.44,r*2.5);
    }else{
      if(addBase)columnPedestals.push({x,y:y0,z,sx:r/.34,sy:1,sz:r/.34});
      // Classical necking astragal & square abacus capital at top
      cylAt(p,m.sage,x,y1-.36,z,r*1.16,.14);
      cylAt(p,m.sage,x,y1-.20,z,r*1.32,.20);
      box(p,m.sage,x,y1-.08,z,r*2.65,.18,r*2.65);
    }
  }

  // ── 1. SHARED NEO-EDWARDIAN FINGER PIER SHELL (PIER 7 & PIER 8) ──
  function buildFingerPier(p,cx,isMuseum){
    const {deckY,l2Y,l3Y,eaveY,ridgeY,pierW,pierZ0,pierZ1,fenderZ1,gableZ,gableW,colZs}=spec;
    const hw=pierW*.5,fhw=hw+.95;
    const zMid=(pierZ0+pierZ1)*.5,len=pierZ1-pierZ0;

    // 1a. Marine substructure concrete deck & perimeter creosoted timber fender piles (y = 0 .. deckY)
    box(p,m.seawall,cx,deckY-.45,(pierZ0+fenderZ1)*.5,pierW+1.8,.90,fenderZ1-pierZ0);
    box(p,m.slab,cx,deckY-.06,(pierZ0+fenderZ1)*.5,pierW+1.6,.12,fenderZ1-pierZ0);

    // Timber piles around East, West and North harbour edges (skip central boarding recess on active berth side!)
    const pilePitch=far?2.6:1.05;
    for(const side of [-1,1]){
      const px=cx+side*fhw;
      for(let z=pierZ0+.6;z<=fenderZ1-.3;z+=pilePitch){
        if(Math.abs(z-gableZ)<3.1&&(!isMuseum||side===1))continue; // berth ramp notch
        box(p,m.timberDark,px,deckY*.5-.08,z,.30,deckY+.12,.30);
      }
      // Twin horizontal timber waling beams
      for(const wy of [0.85,1.95]){
        box(p,m.timberDark,px+side*.08,wy,(pierZ0+gableZ-3.2)*.5,.18,.26,gableZ-3.2-pierZ0);
        box(p,m.timberDark,px+side*.08,wy,(gableZ+3.2+fenderZ1)*.5,.18,.26,fenderZ1-(gableZ+3.2));
      }
    }
    for(let x=cx-fhw;x<=cx+fhw+.01;x+=pilePitch){
      box(p,m.timberDark,x,deckY*.5-.08,fenderZ1,.30,deckY+.12,.30);
    }
    for(const wy of [0.85,1.95])box(p,m.timberDark,cx,wy,fenderZ1+.08,fhw*2+.2,.26,.18);

    // 1b. Upper floor slabs (L2 at y=6.0, L3 at y=9.4, Eaves entablature at y=12.8)
    box(p,m.cream,cx,l2Y-.18,zMid,pierW+.8,.36,len+.8);
    box(p,m.sage,cx,l2Y-.02,zMid,pierW+1.05,.16,len+1.05);
    box(p,m.cream,cx,l3Y-.18,zMid,pierW+.4,.36,len+.4);
    box(p,m.sage,cx,l3Y-.02,zMid,pierW+.75,.14,len+.75);
    // Classical perimeter eaves entablature cornice
    box(p,m.cream,cx,eaveY-.30,zMid,pierW+.9,.60,len+.9);
    box(p,m.sage,cx,eaveY+.06,zMid,pierW+1.5,.28,len+1.5);
    box(p,m.sageDark,cx,eaveY+.26,zMid,pierW+1.8,.16,len+1.8);

    // 1c. Perimeter Classical Columns: single-storey G/F (2.6->6.0) + Giant-Order Upper (6.0->12.6)
    const sideX=[cx-hw+.45,cx+hw-.45];
    for(const z of colZs){
      const isGablePier=Math.abs(z-14.6)<.2||Math.abs(z-22.0)<.2;
      for(const sx of sideX){
        if(isGablePier){
          // Square fluted/panelled pilasters flanking the central gabled boarding bay
          box(p,m.cream,sx,4.3,z,.95,3.4,.95);
          box(p,m.cream,sx,9.3,z,.95,6.6,.95);
          box(p,m.sage,sx,2.95,z,1.12,.70,1.12);
          box(p,m.sage,sx,6.35,z,1.10,.66,1.10);
        }else{
          pierColumn(p,sx,z,deckY,l2Y-.22,.33,true);
          pierColumn(p,sx,z,l2Y+.05,eaveY-.35,.34,true);
        }
      }
    }
    // North harbourfront end colonnade: 5 columns (4 equal bays across 27 m)
    for(const dx of [-6.55,0,6.55]){
      pierColumn(p,cx+dx,pierZ1-.45,deckY,l2Y-.22,.34,true);
      if(!isMuseum)pierColumn(p,cx+dx,pierZ1-.45,l2Y+.05,eaveY-.35,.35,true);
      else pierColumn(p,cx+dx,pierZ1-.45,l2Y+.05,l3Y-.22,.34,false);
    }

    // 1d. Central Side Gables on BOTH East & West faces (proud of eaves cornice at +-14.44 so zero cornice slicing!)
    const gTop=eaveY+2.95;
    for(const side of [-1,1]){
      const gx=cx+side*(hw+.58),gw=gableW*.5;
      // Gable wall extending cleanly from L3 to eaveY proud of the eaves fascia
      box(p,isMuseum?m.museumGable:m.cream,gx,(l3Y+eaveY+.28)*.5,gableZ,.72,eaveY+.28-l3Y,gableW);
      // Triangular pediment & raking sage-green cornice
      const a=v(gx+side*.38,eaveY+.24,gableZ-gw-.3),b=v(gx+side*.38,eaveY+.24,gableZ+gw+.3),c=v(gx+side*.38,gTop,gableZ);
      tri(p,isMuseum?m.museumGable:m.cream,side>0?a:b,side>0?b:a,c,3);
      beam(p,m.sage,a.clone().add(v(side*.08,0,0)),c.clone().add(v(side*.08,.12,0)),.28,.34);
      beam(p,m.sage,b.clone().add(v(side*.08,0,0)),c.clone().add(v(side*.08,.12,0)),.28,.34);
      // Side gable ridge roof tying back into main roof slope
      const rIn=v(cx+side*(hw-4.6),gTop-.15,gableZ);
      quad(p,m.roofTeal,a,c,rIn,v(rIn.x,eaveY+1.4,gableZ-gw-.3),2.5);
      quad(p,m.roofTeal,c,b,v(rIn.x,eaveY+1.4,gableZ+gw+.3),rIn,2.5);
      if(!isMuseum){
        // Pier 7 semicircular dark-green fanlight window + recessed framed panel below
        const fan=new T.Mesh(new T.CircleGeometry(2.15,far?10:20,0,PI),m.glassPier);
        fan.position.set(gx+side*.40,eaveY+.28,gableZ);fan.rotation.y=side>0?PI*.5:-PI*.5;p.add(fan);
        box(p,m.sage,gx+side*.40,l3Y+1.75,gableZ,.14,1.65,4.2);
        box(p,m.cream,gx+side*.45,l3Y+1.75,gableZ,.10,1.25,3.7);
      }
    }

    // 1e. Iconic Patinated Copper-Teal Standing-Seam Pitched Roof + Glazed Clerestory Skylight Ridge
    const ov=1.15,z0=pierZ0-ov,z1=pierZ1+ov;
    const clW=3.4,clY0=ridgeY-.68,clY1=ridgeY+.85;
    // Left & Right pitched roof planes from eaves (hw+ov) up to clerestory curb (clW)
    for(const side of [-1,1]){
      const e0=v(cx+side*(hw+ov),eaveY+.28,z0),e1=v(cx+side*(hw+ov),eaveY+.28,z1);
      const r0=v(cx+side*clW,clY0,z0+2.2),r1=v(cx+side*clW,clY0,z1-2.2);
      const t0=v(cx+side*clW,clY0,z0),t1=v(cx+side*clW,clY0,z1);
      quad(p,m.roofTeal,side>0?e0:e1,side>0?e1:e0,side>0?t1:t0,side>0?t0:t1,3.2);
      // Clerestory end ridge slopes filling cleanly up to pediment apex at north & south ends
      quad(p,m.roofTeal,side>0?t0:r0,side>0?r0:t0,v(cx,ridgeY+.05,z0+2.2),v(cx,ridgeY+.05,z0),2.4);
      quad(p,m.roofTeal,side>0?r1:t1,side>0?t1:r1,v(cx,ridgeY+.05,z1),v(cx,ridgeY+.05,z1-2.2),2.4);
      // Clerestory vertical glazing wall & upper sloped skylight
      const c0=v(cx+side*clW,clY0+.68,z0+2.4),c1=v(cx+side*clW,clY0+.68,z1-2.4);
      const apex0=v(cx,clY1,z0+2.4),apex1=v(cx,clY1,z1-2.4);
      quad(p,m.glassClerestory,side>0?r0:r1,side>0?r1:r0,side>0?c1:c0,side>0?c0:c1,2.4);
      quad(p,m.glassClerestory,side>0?c0:c1,side>0?c1:c0,side>0?apex1:apex0,side>0?apex0:apex1,2.4);
      // Clerestory sill & ridge trim beam
      beam(p,m.sage,r0,r1,.18,.22);
      beam(p,m.sage,c0,c1,.16,.18);
    }
    beam(p,m.sage,v(cx,clY1+.06,z0+2.4),v(cx,clY1+.06,z1-2.4),.22,.22);
    // Clerestory end caps
    for(const zCap of [z0+2.4,z1-2.4]){
      box(p,m.sage,cx,clY0+.38,zCap,clW*2,.78,.18);
    }

    // 1f. North & South Main Triangular Neo-Edwardian Pediments
    for(const [zEnd,dir] of [[pierZ1+.35,1],[pierZ0-.35,-1]]){
      const pL=v(cx-hw-.95,eaveY+.28,zEnd),pR=v(cx+hw+.95,eaveY+.28,zEnd),pTop=v(cx,ridgeY+.04,zEnd);
      tri(p,isMuseum?m.museumGable:m.cream,dir>0?pL:pR,dir>0?pR:pL,pTop,3.5);
      // Thick gable wall backing so no thin single-face gaps from behind
      tri(p,m.cream,dir>0?pR.clone().add(v(0,0,-dir*.55)):pL.clone().add(v(0,0,-dir*.55)),
        dir>0?pL.clone().add(v(0,0,-dir*.55)):pR.clone().add(v(0,0,-dir*.55)),pTop.clone().add(v(0,0,-dir*.55)),3.5);
      beam(p,m.sage,pL.clone().add(v(0,.05,dir*.12)),pTop.clone().add(v(0,.10,dir*.12)),.36,.32);
      beam(p,m.sage,pR.clone().add(v(0,.05,dir*.12)),pTop.clone().add(v(0,.10,dir*.12)),.36,.32);
      if(!isMuseum){
        // Pier 7 Semicircular dark-green arched fanlight in North & South pediments
        const fan=new T.Mesh(new T.CircleGeometry(3.2,far?12:24,0,PI),m.glassPier);
        fan.position.set(cx,eaveY+.42,zEnd+dir*.14);fan.rotation.y=dir>0?0:PI;p.add(fan);
        // Vertical pilaster mullions dividing the cream pediment cleanly (ref 19.jpg)
        for(const dx of [-10.0,-6.55,6.55,10.0]){
          const hPed=Math.max(.5,(ridgeY-eaveY)*(1-Math.abs(dx)/(hw+.9)));
          box(p,m.sage,cx+dx,eaveY+.28+hPed*.5,zEnd+dir*.10,.26,hPed,.16);
        }
      }
    }

    // 1g. Pier-Specific Enclosures (Pier 7 Open Star Ferry Terminal vs Pier 8 Hong Kong Maritime Museum!)
    if(!isMuseum){
      // PIER 7: Recessed glazed central concourse core on L1 & L2, Watermark glazed pavilion on north half of L3,
      // open perimeter walkways with dark-green wrought-iron railings!
      box(p,m.cream,cx,4.3,zMid-12,pierW-9.2,3.1,26);
      box(p,m.glassWarm,cx,4.3,zMid+10,pierW-10.2,2.9,14);
      // L2 Upper boarding hall recessed dark-framed glass enclosure (leaving generous open side walkways!)
      box(p,m.glassPier,cx,7.6,zMid-2,pierW-8.0,3.1,len-14);
      box(p,m.cream,cx,7.6,zMid-2,pierW-9.0,3.0,len-16);
      // L3 Public Viewing Deck & Watermark Restaurant (glazed north panoramic dining hall + open south terrace)
      box(p,m.glassPier,cx,10.95,zMid+14,pierW-5.6,3.1,36);
      box(p,m.glassWarm,cx,10.95,zMid+14,pierW-6.4,2.8,34);
      // Classic green wrought-iron perimeter balustrades along L1, L2 & L3 walkways
      for(const side of [-1,1]){
        const rx=cx+side*(hw-.35);
        for(const ry of [deckY,l2Y,l3Y]){
          rail(p,v(rx,ry,pierZ0+.6),v(rx,ry,gableZ-3.6),1.08);
          rail(p,v(rx,ry,gableZ+3.6),v(rx,ry,pierZ1-.6),1.08);
        }
      }
      for(const ry of [deckY,l2Y,l3Y])rail(p,v(cx-hw+.5,ry,pierZ1-.35),v(cx+hw-.5,ry,pierZ1-.35),1.08);
    }else{
      // PIER 8 (HONG KONG MARITIME MUSEUM):
      // Deep charcoal gallery enclosure + iconic BRIGHT COBALT-BLUE lower band curtain walls (ref 13.jpg, 17.jpg, 18.jpg)!
      // Ground floor dark service/exhibition core (set back slightly behind perimeter columns)
      box(p,m.museumGrey,cx,4.3,zMid,pierW-2.8,3.2,len-2.2);
      // East side (x = cx - hw = -62.6): full-height enclosed 2-storey museum curtain wall (L2 + L3) with blue lower half!
      for(let i=0;i<colZs.length-1;i++){
        if(i===6)continue; // central HKMM gable bay
        const zA=colZs[i]+.48,zB=colZs[i+1]-.48,zc=(zA+zB)*.5,zw=zB-zA;
        const ex=cx-hw+.78;
        box(p,m.museumGrey,ex,9.3,zc,.45,6.4,zw+.2);
        // Cobalt-blue lower panel band (L2 -> mid L3) + reflective upper gallery glass
        box(p,m.museumBlue,ex-.20,7.75,zc,.12,3.15,zw-.18);
        box(p,m.glassMuseum,ex-.20,10.95,zc,.12,3.15,zw-.18);
        // West side (x = cx + hw = -35.5): open colonnade on L2, cobalt-blue + glazed gallery on L3 (ref 15.jpg, 24.jpg)!
        const wx=cx+hw-1.25;
        box(p,m.museumGrey,wx,11.0,zc,.55,3.25,zw+.2);
        box(p,m.museumBlue,wx+.24,9.95,zc,.14,.95,zw-.15);
        box(p,m.glassMuseum,wx+.24,11.45,zc,.14,2.15,zw-.15);
      }
      // Central East & West museum core walls
      box(p,m.museumGrey,cx,9.4,zMid,pierW-3.4,6.4,len-2.6);
      // Iconic CANTILEVERED NORTH HARBOURFRONT PANORAMIC OBSERVATION GALLERY (L3 full-width wrap-around glass + blue spandrel!)
      box(p,m.museumBlue,cx,9.85,pierZ1-.05,pierW+.35,.95,4.2);
      box(p,m.glassMuseum,cx,11.42,pierZ1-.05,pierW+.30,2.25,4.1);
      box(p,m.museumGrey,cx,11.42,pierZ1-.35,pierW-.9,2.10,3.2);
      // Lower L2 gallery glazing & cobalt accent panels on north end
      box(p,m.glassMuseum,cx,7.6,pierZ1-1.6,pierW-2.4,3.1,1.4);
      box(p,m.museumBlue,cx-6.8,7.6,pierZ1-1.3,6.0,3.1,.35);
      // West side open walkways railings on L1 & L2
      const wxR=cx+hw-.35;
      for(const ry of [deckY,l2Y]){
        rail(p,v(wxR,ry,pierZ0+.6),v(wxR,ry,gableZ-3.6),1.08);
        rail(p,v(wxR,ry,gableZ+3.6),v(wxR,ry,pierZ1-.6),1.08);
      }
    }

    // 1h. Two-Storey South Link Bridge connecting Pier 7 / Pier 8 back to Central Terminal Building (z = -39.3 .. -20.2)
    const linkZ0=-39.3,linkZ1=pierZ0+.4,linkZc=(linkZ0+linkZ1)*.5,linkLen=linkZ1-linkZ0,linkW=14.0;
    // Lower open walkway ceiling / L2 floor slab + L3 open rooftop viewing deck slab
    box(p,m.cream,cx,l2Y-.18,linkZc,linkW+.6,.38,linkLen);
    box(p,m.sage,cx,l2Y-.02,linkZc,linkW+.9,.16,linkLen);
    box(p,m.cream,cx,l3Y-.18,linkZc,linkW+.6,.38,linkLen);
    box(p,m.sage,cx,l3Y-.02,linkZc,linkW+.9,.16,linkLen);
    // Support columns along link bridge sides
    for(const lz of [-36.2,-30.8,-25.4]){
      for(const side of [-1,1]){
        pierColumn(p,cx+side*(linkW*.5-.45),lz,deckY,l2Y-.24,.32,true);
        pierColumn(p,cx+side*(linkW*.5-.45),lz,l2Y+.05,l3Y-.24,.28,false);
      }
    }
    // Railings along L2 & L3 link bridge walkways (stopping cleanly at z=-24.3 to open directly onto corner switchback stairs!)
    for(const side of [-1,1]){
      const rx=cx+side*(linkW*.5-.25);
      rail(p,v(rx,l2Y,linkZ0),v(rx,l2Y,-24.3),1.08);
      rail(p,v(rx,l3Y,linkZ0),v(rx,l3Y,-24.3),1.12);
    }
  }

  buildFingerPier(pier7G,spec.p7X,false);
  buildFingerPier(pier8G,spec.p8X,true);

  // ── 2. CENTRAL TERMINAL BUILDING (CTB) & ICONIC EDWARDIAN CLOCK TOWER ──
  {
    const {deckY,l2Y,ctbL2Y,ctbRoofY,towerBaseY,cupolaY,ctbZ0,ctbZ1,ctbWingZ0,ctbWingZ1}=spec;
    const pavW=28.5,pavD=ctbZ1-ctbZ0,pavZc=(ctbZ0+ctbZ1)*.5; // x in [-14.25, +14.25], z in [-59.1, -36.9]

    // 2a. Central Neo-Edwardian Pavilion Ground Floor: Open walk-through concourse on 8 massive square piers (ref 04.jpg, 08.jpg)
    for(const pz of [ctbZ1-.95,ctbZ0+.95]){
      for(const px of [-12.6,-5.6,5.6,12.6]){
        // Square cream shaft with sage-green stepped base plinth & capital
        box(ctbG,m.seawall,px,deckY+.38,pz,2.45,.76,2.25);
        box(ctbG,m.sage,px,deckY+.88,pz,2.15,.26,1.98);
        box(ctbG,m.cream,px,(deckY+1.0+ctbL2Y-.45)*.5,pz,1.82,ctbL2Y-deckY-1.45,1.68);
        box(ctbG,m.sage,px,ctbL2Y-.30,pz,2.15,.34,1.98);
      }
      // Continuous horizontal entablature beam spanning the 4 piers
      box(ctbG,m.cream,0,ctbL2Y-.05,pz,pavW+.2,.62,1.85);
      box(ctbG,m.sage,0,ctbL2Y+.28,pz,pavW+.65,.24,2.10);
    }
    // Side walls on ground floor east/west flanks (open arched passage underneath center!)
    for(const side of [-1,1]){
      box(ctbG,m.cream,side*12.6,(deckY+ctbL2Y)*.5,pavZc,1.8,ctbL2Y-deckY,pavD-2.2);
    }
    // Ground floor slab & ceiling soffit under pavilion (OPEN CLEAR PASSAGE from z=-59 to z=-37!)
    box(ctbG,m.slab,0,deckY-.08,pavZc,pavW+2,.16,pavD+2);
    box(ctbG,m.cream,0,ctbL2Y-.20,pavZc,pavW-.4,.40,pavD-.6);

    // South (Man Kwong Street) sloped dark-green glazed entrance canopy (ref 08.jpg!)
    {
      const cz0=ctbZ0,cz1=ctbZ0-3.15,cy0=ctbL2Y-.15,cy1=ctbL2Y-1.15;
      const cw=pavW*.5+1.1;
      quad(ctbG,m.glassCanopy,v(-cw,cy1,cz1),v(cw,cy1,cz1),v(cw-1.0,cy0,cz0),v(-cw+1.0,cy0,cz0),3);
      quad(ctbG,m.glassCanopy,v(-cw,cy1,cz1),v(-cw+1.0,cy0,cz0),v(-cw+1.0,cy0,cz0+1.5),v(-cw,cy1,cz0+1.5),2);
      quad(ctbG,m.glassCanopy,v(cw-1.0,cy0,cz0),v(cw,cy1,cz1),v(cw,cy1,cz0+1.5),v(cw-1.0,cy0,cz0+1.5),2);
      beam(ctbG,m.railGreen,v(-cw,cy1,cz1),v(cw,cy1,cz1),.14,.16);
      for(let x=-13;x<=13;x+=2.6)beam(ctbG,m.railGreen,v(x,cy0,cz0),v(x,cy1,cz1),.09,.12);
    }

    // 2b. Central Pavilion Upper Level (y = 7.0 .. 13.4): Grand Semicircular Arched Window & Flanking Edwardian Bays!
    const upH=ctbRoofY-ctbL2Y;
    // Recessed warm-lit upper hall core inside pavilion (kept cleanly well inside outer cream walls!)
    box(ctbG,m.glassWarm,0,ctbL2Y+upH*.5,pavZc,pavW-3.8,upH-.6,pavD-2.8);
    for(const [fz,dir] of [[ctbZ1,1],[ctbZ0,-1]]){
      // Left & Right classical panelled flanking wings (x in [-14.25, -5.8] and [+5.8, +14.25])
      for(const side of [-1,1]){
        const wx=side*10.0,ww=8.5;
        // Solid wing wall piers around narrow arched flank window (centered at x = side*10.0)
        box(ctbG,m.cream,side*12.6,ctbL2Y+upH*.5,fz-dir*.45,3.3,upH,.90);
        box(ctbG,m.cream,side*7.4,ctbL2Y+upH*.5,fz-dir*.45,3.3,upH,.90);
        box(ctbG,m.cream,wx,ctbL2Y+.65,fz-dir*.45,2.2,1.30,.90);
        box(ctbG,m.cream,wx,ctbRoofY-.62,fz-dir*.45,2.2,1.24,.90);
        // Clean arched window surround & muntin frame (zero z-fighting!)
        box(ctbG,m.glassPier,wx,ctbL2Y+2.90,fz-dir*.26,1.95,3.15,.16);
        const wArch=new T.Mesh(new T.CircleGeometry(.98,far?10:18,0,PI),m.glassPier);
        wArch.position.set(wx,ctbL2Y+4.46,fz-dir*.18);wArch.rotation.y=dir>0?0:PI;ctbG.add(wArch);
        // Vertical & horizontal dark muntins on flank window
        box(ctbG,m.railGreen,wx,ctbL2Y+3.35,fz-dir*.14,.08,4.0,.08);
        box(ctbG,m.railGreen,wx,ctbL2Y+2.85,fz-dir*.14,1.96,.08,.08);
        box(ctbG,m.railGreen,wx,ctbL2Y+4.44,fz-dir*.14,1.96,.09,.08);
        box(ctbG,m.sage,wx,ctbL2Y+1.26,fz+dir*.08,2.35,.22,.28); // window sill
        // Vertical sage-green classical pilasters & horizontal fascia bands (3 recessed panels per wing, ref 04.jpg, 08.jpg)
        for(const px of [5.85,8.55,11.45,14.10]){
          box(ctbG,m.sage,side*px,ctbL2Y+upH*.5,fz+dir*.04,.42,upH,.22);
        }
        box(ctbG,m.sage,wx,ctbL2Y+4.05,fz+dir*.02,ww,.22,.14);
      }
      // Center bay above & framing the GRAND SEMICIRCULAR THERMAL WINDOW (arch radius 4.05 m leaving 2.0 m frieze, ref 04.jpg, 08.jpg)
      const rArch=4.05,archCy=ctbL2Y+.38;
      box(ctbG,m.cream,0,ctbRoofY-.95,fz-dir*.45,11.8,1.90,.90); // generous top frieze carrying 中環碼頭 + CENTRAL PIER
      // Flanking spandrel jamb piers filling between x=+-4.05 and wing pilasters at x=+-5.85
      for(const side of [-1,1])box(ctbG,m.cream,side*4.95,ctbL2Y+2.5,fz-dir*.45,1.82,5.0,.90);
      // Left/right arched spandrel corners
      const nSp=far?8:16;
      for(let i=0;i<nSp;i++){
        const a0=PI*i/nSp,a1=PI*(i+1)/nSp;
        const x0=Math.cos(a0)*rArch,y0=archCy+Math.sin(a0)*rArch;
        const x1=Math.cos(a1)*rArch,y1=archCy+Math.sin(a1)*rArch;
        const topY=ctbRoofY-1.85;
        const p0=v(x0,y0,fz),p1=v(x1,y1,fz),p2=v(x1,topY,fz),p3=v(x0,topY,fz);
        quad(ctbG,m.cream,dir>0?p1:p0,dir>0?p0:p1,dir>0?p3:p2,dir>0?p2:p3,3);
        // Sculpted sage-green archivolt rim tracing the grand arch!
        beam(ctbG,m.sage,v(x0,y0,fz+dir*.08),v(x1,y1,fz+dir*.08),.26,.22);
      }
      // Grand semicircular glazed thermal window & bold dark-green steel mullion bars
      const archGlass=new T.Mesh(new T.CircleGeometry(rArch-.05,far?16:32,0,PI),m.glassPier);
      archGlass.position.set(0,archCy,fz-dir*.32);archGlass.rotation.y=dir>0?0:PI;ctbG.add(archGlass);
      box(ctbG,m.sage,0,archCy-.18,fz+dir*.05,rArch*2+.6,.36,.32);
      // Major vertical & horizontal mullions inside grand arched window (ref 04.jpg, 08.jpg)
      for(const mx of [-2.0,0,2.0]){
        const mh=Math.sqrt(Math.max(.1,rArch*rArch-mx*mx));
        box(ctbG,m.railGreen,mx,archCy+mh*.5,fz-dir*.22,.16,mh,.16);
      }
      for(const my of [1.0,2.0,3.0]){
        const mw=2*Math.sqrt(Math.max(.1,rArch*rArch-my*my));
        box(ctbG,m.railGreen,0,archCy+my,fz-dir*.22,mw,.10,.14);
      }
      // Projecting upper cornice & dentil frieze across full pavilion width
      box(ctbG,m.sage,0,ctbRoofY+.10,fz+dir*.18,pavW+1.2,.38,.78);
      box(ctbG,m.cream,0,ctbRoofY+.36,fz+dir*.26,pavW+1.6,.22,.92);
    }
    // East & West flank walls of Central Pavilion upper floor
    for(const side of [-1,1]){
      box(ctbG,m.cream,side*(pavW*.5-.45),ctbL2Y+upH*.5,pavZc,.90,upH,pavD-.8);
      box(ctbG,m.sage,side*(pavW*.5+.12),ctbRoofY+.10,pavZc,.62,.38,pavD+1.1);
    }
    // Roof terrace deck + raised central clock-tower platform + iconic 6 square rooftop balustrade piers per side (ref 04.jpg, 08.jpg)
    box(ctbG,m.slab,0,ctbRoofY+.15,pavZc,pavW-.2,.30,pavD-.2);
    box(ctbG,m.cream,0,ctbRoofY+.65,pavZc,12.2,1.15,11.6);
    box(ctbG,m.sage,0,towerBaseY+.08,pavZc,12.7,.24,12.1);
    for(const pz of [ctbZ1-.35,ctbZ0+.35]){
      rail(ctbG,v(-13.9,ctbRoofY+.35,pz),v(13.9,ctbRoofY+.35,pz),1.15);
      for(const px of [-13.9,-5.8,5.8,13.9]){
        const tall=Math.abs(px)<10;
        const ph=tall?2.55:1.95;
        box(ctbG,m.sage,px,ctbRoofY+.35+ph*.5,pz,.74,ph,.74);
        box(ctbG,m.sage,px,ctbRoofY+.35+ph+.08,pz,1.22,.18,1.22);
      }
    }
    for(const side of [-1,1]){
      const px=side*13.9;
      rail(ctbG,v(px,ctbRoofY+.35,ctbZ0+.35),v(px,ctbRoofY+.35,ctbZ1-.35),1.15);
      // Inner raised platform balustrades around clock tower base
      rail(ctbG,v(side*5.9,towerBaseY+.20,pavZc-5.6),v(side*5.9,towerBaseY+.20,pavZc+5.6),1.10);
    }
    rail(ctbG,v(-5.9,towerBaseY+.20,pavZc+5.6),v(5.9,towerBaseY+.20,pavZc+5.6),1.10);
    rail(ctbG,v(-5.9,towerBaseY+.20,pavZc-5.6),v(5.9,towerBaseY+.20,pavZc-5.6),1.10);

    // 2c. THE ICONIC EDWARDIAN CLOCK TOWER SHAFT (x = 0.0, z = -48.0, y = 14.5 .. 21.2; Cupola y = 21.2 .. 29.55)
    // Lower louvred belfry stage (y = 14.5 .. 16.5)
    box(ctbG,m.cream,0,15.5,pavZc,4.55,2.0,4.55);
    box(ctbG,m.sage,0,16.55,pavZc,5.10,.34,5.10);
    for(const side of [0,1,2,3]){
      const a=side*PI*.5,ca=Math.cos(a),sa=Math.sin(a);
      for(const u of [-.75,.75]){
        box(ctbG,m.railGreen,u*ca+2.30*sa,15.5,pavZc+u*sa+2.30*ca,.88,1.25,.14,a);
      }
    }
    // Main Clock Chamber (y = 16.65 .. 21.20) with chamfered sage-green corner pilasters & circular clock bezels
    box(ctbG,m.cream,0,18.92,pavZc,4.72,4.55,4.72);
    for(const sx of [-1,1])for(const sz of [-1,1]){
      box(ctbG,m.sage,sx*2.24,18.92,pavZc+sz*2.24,.66,4.55,.66);
      box(ctbG,m.sage,sx*2.32,16.95,pavZc+sz*2.32,.80,.55,.80);
      box(ctbG,m.sage,sx*2.32,20.88,pavZc+sz*2.32,.80,.52,.80);
    }
    // Circular moulded clock face surrounds on all 4 cardinal sides (distant map gets clean discs; close tier adds crisp Roman dials & hands!)
    if(far){
      for(const [dx,dz,ry] of [[0,2.42,0],[0,-2.42,PI],[2.42,0,PI*.5],[-2.42,0,-PI*.5]]){
        const ring=new T.Mesh(new T.CircleGeometry(1.48,18),m.sage);
        ring.position.set(dx,spec.clockY,pavZc+dz);ring.rotation.y=ry;ctbG.add(ring);
        const dial=new T.Mesh(new T.CircleGeometry(1.22,18),m.clockFaceGlow);
        dial.position.set(dx*1.02,spec.clockY,pavZc+dz*1.02);dial.rotation.y=ry;ctbG.add(dial);
      }
      // Lightweight distant silhouette for cupola & spire (NEVER loads Blender asset in "map"!)
      box(ctbG,m.sage,0,cupolaY+.45,pavZc,5.8,.85,5.8);
      cylAt(ctbG,m.cupolaStone,0,cupolaY+2.05,pavZc,2.15,2.45);
      cylAt(ctbG,m.copperSpire,0,cupolaY+5.55,pavZc,.09,5.4);
    }

    // 2d. CTB East & West Arcaded Wings (connecting Central Pavilion to Pier 7 & Pier 8)
    for(const [x0,x1] of [[-62.6,-14.25],[14.25,63.6]]){
      const xc=(x0+x1)*.5,xw=x1-x0,wd=ctbWingZ1-ctbWingZ0,wzc=(ctbWingZ0+ctbWingZ1)*.5;
      // Ground slab, L2 walkway slab, roof eave fascia
      box(ctbG,m.slab,xc,deckY-.08,wzc,xw,.16,wd+1.4);
      box(ctbG,m.cream,xc,l2Y-.18,wzc,xw,.36,wd+.6);
      box(ctbG,m.sage,xc,l2Y-.02,wzc,xw,.15,wd+.9);
      box(ctbG,m.cream,xc,10.65,wzc,xw,.52,wd+.8);
      box(ctbG,m.sage,xc,10.96,wzc,xw,.22,wd+1.3);
      // Recessed 2-storey glazed retail/concourse core inside open arcades
      box(ctbG,m.glassWarm,xc,4.3,wzc,xw-3.2,3.2,wd-5.8);
      box(ctbG,m.glassWarm,xc,8.2,wzc,xw-3.2,3.4,wd-6.0);
      box(ctbG,m.cream,xc,6.3,wzc,xw-4.2,7.2,wd-7.0);
      // Perimeter cylindrical classical columns along BOTH North (garden) & South (Man Kwong St) arcades
      const nCols=Math.round(xw/6.1);
      for(let i=0;i<=nCols;i++){
        const cx=lerp(x0+1.1,x1-1.1,i/nCols);
        for(const cz of [ctbWingZ0+.55,ctbWingZ1-.55]){
          pierColumn(ctbG,cx,cz,deckY,10.42,.34,true);
        }
      }
      // L2 continuous wrought-iron balustrade along north & south arcades
      rail(ctbG,v(x0+.5,l2Y,ctbWingZ1-.35),v(x1-.5,l2Y,ctbWingZ1-.35),1.08);
      rail(ctbG,v(x0+.5,l2Y,ctbWingZ0+.35),v(x1-.5,l2Y,ctbWingZ0+.35),1.08);
      // Hipped copper-teal standing-seam roof (flush against Central Pavilion at x=+-14.25 so ZERO penetration!)
      const ry=13.95,ey=11.05,ov=1.1;
      const isEast=x1<0,xl=isEast?x0-ov:x0,xr=isEast?x1:x1+ov;
      const rx0=isEast?x0+5.5:x0+.6,rx1=isEast?x1-.6:x1-5.5;
      const a0=v(xl,ey,ctbWingZ0-ov),a1=v(xr,ey,ctbWingZ0-ov),
        b0=v(xl,ey,ctbWingZ1+ov),b1=v(xr,ey,ctbWingZ1+ov),
        r0=v(rx0,ry,wzc),r1=v(rx1,ry,wzc);
      quad(ctbG,m.roofTeal,a0,a1,r1,r0,3.2);
      quad(ctbG,m.roofTeal,b1,b0,r0,r1,3.2);
      tri(ctbG,m.roofTeal,b0,a0,r0,3.2);
      tri(ctbG,m.roofTeal,a1,b1,r1,3.2);
      beam(ctbG,m.sage,r0,r1,.24,.24);
    }
  }

  // ── 3. STAR FERRY DOUBLE-ENDED VESSEL (MOORED AT PIER 7 EAST BERTH: X=30.1, Z=18.3) ──
  {
    const fx=spec.ferryX,fz=spec.ferryZ;
    // Distant map lightweight green-and-white double-ended Star Ferry silhouette; close tier mounts Blender sculpted hull!
    if(far){
      box(vesselG,m.hullGreen,fx,1.15,fz,8.2,2.1,26.5);
      // Pointed bow & stern wedges
      for(const sgn of [-1,1]){
        put(vesselG,cyl,m.hullGreen,fx,1.15,fz+sgn*13.25,4.1,2.1,4.6,0);
      }
    }
    // Lower deck open-air stanchions & inner bench deck (y = 1.45 .. 3.65)
    box(vesselG,m.ferryDeck,fx,1.52,fz,7.1,.14,28.4);
    for(const side of [-1,1]){
      for(let dz=-11.5;dz<=11.5;dz+=2.88){
        box(vesselG,m.hullGreen,fx+side*3.85,2.75,fz+dz,.14,1.65,.14);
      }
      // Wooden slatted bench rows visible through lower deck open sides
      box(vesselG,m.ferryDeck,fx+side*1.85,1.95,fz,1.35,.55,19.5);
    }
    // Iconic Cream-White Upper Saloon Deck with curved rounded ends (y = 3.65 .. 6.10, ref 20.jpg!)
    box(vesselG,m.ferryCream,fx,3.72,fz,8.18,.22,25.6);
    box(vesselG,m.ferryCream,fx,4.28,fz,8.10,.98,25.2); // solid lower cream waist panel
    box(vesselG,m.glassWarm,fx,5.20,fz,7.72,1.02,21.6); // upper saloon continuous windows
    box(vesselG,m.ferryCream,fx,5.88,fz,8.08,.36,25.4); // upper eaves band
    // Rounded bow & stern curved upper deck overhangs + dark-green window mullions
    for(const sgn of [-1,1]){
      put(vesselG,cyl,m.ferryCream,fx,3.72,fz+sgn*12.8,4.06,.22,3.4,0);
      put(vesselG,cyl,m.ferryCream,fx,4.28,fz+sgn*12.6,4.02,.98,3.2,0);
      put(vesselG,cyl,m.ferryCream,fx,5.88,fz+sgn*12.7,4.00,.34,3.1,0);
    }
    for(const side of [-1,1]){
      for(let dz=-10.4;dz<=10.4;dz+=1.6){
        box(vesselG,m.ferryGreen,fx+side*3.90,5.20,fz+dz,.10,1.06,.11);
      }
      // 4 white life-raft pods along each upper roof edge (ref 20.jpg!)
      for(const dz of [-7.5,-3.6,3.6,7.5]){
        box(vesselG,m.whiteRing,fx+side*2.75,6.68,fz+dz,1.35,.52,2.45);
      }
    }
    // Twin symmetrical rounded wheelhouses at fore & aft ends + main arched saloon roof
    box(vesselG,m.ferryCream,fx,6.22,fz,7.85,.38,24.4);
    box(vesselG,m.slab,fx,6.44,fz,7.15,.18,22.4);
    for(const sgn of [-1,1]){
      box(vesselG,m.ferryCream,fx,5.15,fz+sgn*13.4,3.4,1.65,3.0);
      box(vesselG,m.glassPier,fx,5.42,fz+sgn*14.92,2.7,.72,.12);
      box(vesselG,m.ferryGreen,fx,6.05,fz+sgn*13.4,3.8,.18,3.4);
      // Fore & aft slender white rigging masts + diagonal stays
      cylAt(vesselG,m.ferryCream,fx,7.7,fz+sgn*11.4,.07,3.1,cylThin);
      beam(vesselG,m.ferryCream,v(fx,6.2,fz+sgn*13.0),v(fx,8.6,fz+sgn*11.4),.04,.04);
    }
    // Iconic central Cream-and-Black Funnel (smokestack) at midship!
    cylAt(vesselG,m.ferryCream,fx,7.25,fz,1.05,1.65);
    cylAt(vesselG,m.ferryBlack,fx,8.22,fz,1.07,.48);
    // Double-level boarding gangplanks bridging Pier 7 East Berth (x=34.6) to Star Ferry boarding gate!
    box(vesselG,m.ferryGreen,fx+4.35,2.55,fz,2.2,.24,3.4);
    box(vesselG,m.ferryGreen,fx+4.35,4.95,fz,2.2,.24,3.2);
  }

  // ── 4. HARBOURFRONT PROMENADE, SEAWALL & TERRACED GARDEN (STRICTLY CLEAR OF WHEEL & IFC!) ──
  // Strictly bounded within X in [-71.5, +72.5], Z in [-64.0, -20.7] -> >13m from Wheel Pier 9, >10.7m from Wheel Park!
  {
    const {deckY}=spec;
    // Seawall face along Victoria Harbour basin (between Pier 8 & Pier 7, plus Pier 8 Anchor Plaza flank)
    box(promG,m.seawall,-1.0,deckY*.5,-20.7,140,deckY,1.2);
    // Red-brick harbourfront promenade deck (z = -20.7 .. -39.5)
    box(promG,m.brick,-1.0,deckY-.12,-30.0,140,.24,18.8);
    // Light granite coping strip right along seawall edge (z = -20.7 .. -22.2)
    box(promG,m.slab,0,deckY+.02,-21.4,72,.10,1.5);
    // East flank seawall coping & railing around Pier 8 Anchor Plaza (-71..-62.6)
    box(promG,m.seawall,-71.0,deckY*.5,-30.0,1.0,deckY,18.8);
    rail(promG,v(-70.6,deckY,-20.85),v(-70.6,deckY,-38.8),1.05,m.steel,far?4.0:1.6);
    rail(promG,v(-70.6,deckY,-20.85),v(-63.2,deckY,-20.85),1.05,m.steel,far?4.0:1.6);
    // Stone/concrete promenade apron & Man Kwong Street sidewalk cleanly trimmed flush with CTB ends (x in [-64.2, +65.2])
    box(promG,m.slab,.5,deckY-.12,-60.2,129.4,.24,7.4);
    box(promG,m.asphalt,.5,deckY-.18,-62.6,129.4,.12,2.6);
    // Promenade railing along central basin seawall between Pier 8 (-35.5) and Pier 7 (+35.5)
    rail(promG,v(-34.6,deckY,-20.85),v(34.6,deckY,-20.85),1.05,m.steel,far?4.0:1.6);
    // Raised stepped green planting beds flanking the central Clock Tower courtyard (ref 04.jpg, 11.jpg, 25.jpg)
    for(const [bx0,bx1] of [[-36.5,-15.5],[15.5,36.5]]){
      const bxc=(bx0+bx1)*.5,bw=bx1-bx0;
      box(promG,m.seawall,bxc,deckY+.42,-33.2,bw,.84,9.8);
      box(promG,m.soil,bxc,deckY+.86,-33.2,bw-.4,.08,9.4);
      rail(promG,v(bx0,deckY+.86,-28.35),v(bx1,deckY+.86,-28.35),.92,m.railGreen,far?3.6:1.4);
    }
    // Central landscaped low planting border framing the Clock Tower promenade steps (ref 04.jpg)
    box(promG,m.seawall,0,deckY+.38,-31.8,26.5,.76,5.2);
    box(promG,m.soil,0,deckY+.78,-31.8,25.9,.08,4.6);
    // Pedestrian stone walkway bridge across garden to Clock Tower central concourse
    box(promG,m.slab,0,deckY+.06,-30.5,8.4,.20,14.0);
  }

  // ── 5. CLOSE-TIER SCULPTED BLENDER ASSETS, SIGNAGE, CLOCK DIALS, STAIRS & HARBOUR WATER ──
  const closeCtrl=(!far&&window.buildCentralFerryCloseDetails)
    ?window.buildCentralFerryCloseDetails({
      T,root,hk,far,atlas,staticMap,spec,m,v,UP,PI,TAU,lerp,clamp,rand,
      pier7G,pier8G,ctbG,vesselG,promG,waterG,nightG,
      cube,cyl,cylThin,ball,put,box,cylAt,beam,quad,tri,rail,canvasTex,columnPedestals
    })
    :null;

  // Flush all instanced primitive batches & custom polygon meshes
  for(const {p,g,mat,list} of batches.values()){
    const im=new T.InstancedMesh(g,mat,list.length);
    for(let i=0;i<list.length;i++)im.setMatrixAt(i,list[i]);
    im.computeBoundingBox();im.computeBoundingSphere();
    im.castShadow=!staticMap&&!mat.transparent;im.receiveShadow=!staticMap;
    p.add(im);
  }
  for(const {p,mat,pos,idx,uv} of quads.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);g.computeVertexNormals();
    const o=new T.Mesh(g,mat);
    o.castShadow=!staticMap&&!mat.transparent;o.receiveShadow=!staticMap;
    p.add(o);
  }

  hk.finish();
  root.userData.mapDatum=-spec.deckY;

  // Viewer camera angles (all 8 registered views in landmark.json)
  const day=[1.0,1.0,1.0],warm=[1.04,.98,.92],nightScale=[.22,.24,.34];
  root.userData.detailViews={
    harbour:{target:[2,12.5,8],theta:-.32,phi:1.25,span:104,frameWidth:156,lightScale:day,
      mobile:{theta:-.26,phi:1.18,span:132,frameWidth:136}},
    clock:{target:[0,15.8,-48],theta:.38,phi:1.28,distance:36,fieldOfView:50,lightScale:warm,
      mobile:{theta:.34,phi:1.26,distance:44,fieldOfView:54}},
    street:{target:[0,12.5,-48],theta:2.82,phi:1.34,distance:56,fieldOfView:52,lightScale:warm,
      mobile:{theta:2.88,phi:1.30,distance:68,fieldOfView:56}},
    pier7:{target:[40,8.2,18.3],theta:-1.02,phi:1.33,distance:58,fieldOfView:50,lightScale:day,
      mobile:{theta:-.96,phi:1.30,distance:68,fieldOfView:56}},
    concourse:{target:[49.05,7.05,-24.0],theta:3.14,phi:1.47,distance:11.8,fieldOfView:62,lightScale:warm,
      mobile:{distance:13.2,fieldOfView:68}},
    pier8:{target:[-49,9.2,16],theta:-.82,phi:1.32,distance:62,fieldOfView:50,lightScale:day,
      mobile:{theta:-.76,phi:1.28,distance:74,fieldOfView:56}},
    roof:{target:[0,10.0,0],theta:-.48,phi:.56,span:154,frameWidth:182,lightScale:day,
      mobile:{theta:-.38,phi:.52,span:172,frameWidth:162}},
    night:{target:[2,12.8,-6],theta:-.34,phi:1.24,span:104,frameWidth:156,lightScale:nightScale,exposure:1.16,
      mobile:{theta:-.28,phi:1.18,span:130,frameWidth:138}}
  };

  root.userData.setPreviewView=view=>{
    const dark=view==="night";
    nightG.visible=!staticMap&&dark;
    waterG.visible=!staticMap;
    hk.strength.value=dark?.14:1;
    m.glassWarm.emissiveIntensity=dark?1.15:0;
    m.clockFaceGlow.emissiveIntensity=dark?1.45:.25;
    m.warmGlow.emissiveIntensity=dark?1.85:.55;
    closeCtrl?.setView?.(view,dark);
  };
  if(closeCtrl?.tick)root.userData.tick=closeCtrl.tick;
  root.userData.setPreviewView(atlas?"mapExterior":"harbour");
  return root;
};
