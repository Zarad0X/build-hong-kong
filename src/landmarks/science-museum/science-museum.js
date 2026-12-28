/* Hong Kong Science Museum (香港科學館), 2 Science Museum Road, Tsim Sha Tsui East.
 * Designed by Palmer & Turner (P&T Group), completed Nov 1990, opened 18 Apr 1991.
 * Local metres, Y up from Granville Road / Lower Piazza datum (0.0 m).
 * Upper Piazza main entrance deck sits at Y = 5.50 m (1/F).
 * With heading 138.29 deg:
 *   +Z faces 318 deg NW (Main Upper Piazza entrance portal & shared plaza to History Museum)
 *   -Z faces 138 deg SE (Granville Road facade, open drop-off colonnade & barrel-arch entrance)
 *   +X faces 228 deg SW (Curved Lecture Hall drum, Piazza Stairs, Lower Piazza & SW Forecourt)
 *   -X faces  48 deg NE (Mechanical/service wing facing carpark & Science Museum Path)
 * Map tier stays lightweight here; close exterior & viewer delegate to close/*.js.
 */
window.buildScienceMuseum=function buildScienceMuseum(detail){
  const T=window.THREE;
  const root=new T.Group();
  const hk=window.makeHKFinishes(root,detail);
  const far=hk.far,atlas=detail==="mapExterior";
  const pi=Math.PI,TAU=pi*2;
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const up=v(0,1,0);
  const Y1=5.50,YROOF=22.60;

  function makeGroup(name,parent=root){
    const g=new T.Group();g.name=name;parent.add(g);return g;
  }
  const building=makeGroup("science_museum_building");
  const entrance=makeGroup("science_museum_entrance");
  const crown=makeGroup("science_museum_crown");
  const piazza=makeGroup("science_museum_piazza");
  const ground=makeGroup("science_museum_ground");
  const trees=makeGroup("science_museum_trees");
  const nightGroup=makeGroup("science_museum_night");
  nightGroup.visible=false;

  // ---- Shared unit geometries & instanced batcher ----
  const unitBox=new T.BoxGeometry(1,1,1);
  const cylCache=new Map();
  const batches=new Map();
  const dummy=new T.Object3D();

  function emit(g,m,geo,x,y,z,sx,sy,sz,rot=0){
    if(!batches.has(g))batches.set(g,new Map());
    const byM=batches.get(g);
    if(!byM.has(m))byM.set(m,new Map());
    const byG=byM.get(m);
    if(!byG.has(geo))byG.set(geo,[]);
    dummy.position.set(x,y,z);
    dummy.scale.set(sx,sy,sz);
    if(typeof rot==="number")dummy.rotation.set(0,rot,0);
    else if(rot&&rot.isQuaternion)dummy.quaternion.copy(rot);
    else if(Array.isArray(rot))dummy.rotation.set(rot[0],rot[1],rot[2]);
    dummy.updateMatrix();
    byG.get(geo).push(dummy.matrix.clone());
  }
  const box=(g,m,x,y,z,w,h,d,rot=0)=>emit(g,m,unitBox,x,y,z,w,h,d,rot);
  function cyl(g,m,x,y,z,r,h,rTop=r,segs=far?10:20,rot=0){
    const ratio=r>1e-5?(rTop/r):1;
    const key=`${segs}/${ratio.toFixed(4)}`;
    if(!cylCache.has(key))cylCache.set(key,new T.CylinderGeometry(ratio,1,1,segs));
    emit(g,m,cylCache.get(key),x,y,z,r,h,r,rot);
  }
  function rod(g,m,a,b,r,segs=far?6:10){
    const pa=v(...a),pb=v(...b),dir=pb.clone().sub(pa),len=dir.length();
    if(len<1e-4)return;
    const key=`${segs}/1.0000`;
    if(!cylCache.has(key))cylCache.set(key,new T.CylinderGeometry(1,1,1,segs));
    const q=new T.Quaternion().setFromUnitVectors(up,dir.normalize());
    emit(g,m,cylCache.get(key),(pa.x+pb.x)/2,(pa.y+pb.y)/2,(pa.z+pb.z)/2,r,len,r,q);
  }
  function beam(g,m,a,b,w,d=w){
    const pa=v(...a),pb=v(...b),dir=pb.clone().sub(pa),len=dir.length();
    if(len<1e-4)return;
    const q=new T.Quaternion().setFromUnitVectors(up,dir.normalize());
    emit(g,m,unitBox,(pa.x+pb.x)/2,(pa.y+pb.y)/2,(pa.z+pb.z)/2,w,len,d,q);
  }
  function addMesh(g,geo,m,x=0,y=0,z=0,ry=0){
    const mesh=new T.Mesh(geo,m);
    mesh.position.set(x,y,z);
    if(ry)mesh.rotation.y=ry;
    g.add(mesh);
    return mesh;
  }
  function flush(){
    for(const [g,byM] of batches){
      for(const [m,byG] of byM){
        for(const [geo,mats] of byG){
          const inst=new T.InstancedMesh(geo,m,mats.length);
          for(let i=0;i<mats.length;i++)inst.setMatrixAt(i,mats[i]);
          inst.computeBoundingBox();inst.computeBoundingSphere();
          g.add(inst);
        }
      }
    }
    batches.clear();
  }

  function makeSignPlane(parent,w,h,paint,x,y,z,ry=0){
    const tex=hk.canvas(1024,Math.max(128,Math.round(1024*h/w)),paint);
    tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;
    const plane=new T.Mesh(
      new T.PlaneGeometry(w,h),
      new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,toneMapped:false})
    );
    plane.position.set(x,y,z);
    plane.rotation.y=ry;
    parent.add(plane);
    return plane;
  }

  function drawMuseumLogo(ctx,cx,cy,size){
    ctx.save();
    ctx.translate(cx,cy);
    ctx.fillStyle="#c92e36";
    ctx.beginPath();
    ctx.moveTo(0,-size*.55);
    ctx.lineTo(size*.54,size*.42);
    ctx.lineTo(-size*.54,size*.42);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle="#eef2f4";
    ctx.beginPath();
    ctx.arc(0,size*.42,size*.27,pi,0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle="#e97e24";ctx.lineWidth=size*.09;ctx.lineCap="round";
    ctx.beginPath();ctx.arc(0,size*.08,size*.44,-0.35,1.65);ctx.stroke();
    ctx.fillStyle="#d82b33";
    ctx.beginPath();ctx.arc(-size*.32,-size*.22,size*.10,0,TAU);ctx.fill();
    ctx.restore();
  }

  let setNight=null;
  if(!far&&window.scienceMuseumMaterials){
    const L={
      T,hk,root,far,atlas,pi,TAU,Y1,YROOF,
      building,entrance,crown,piazza,ground,trees,nightGroup,
      emit,box,cyl,rod,beam,addMesh,flush,makeSignPlane,drawMuseumLogo
    };
    const mats=window.scienceMuseumMaterials(L);
    window.scienceMuseumBuilding?.(L);
    window.scienceMuseumPiazza?.(L);
    window.scienceMuseumPlanting?.(L);
    flush();
    L.aged?.finish(root);
    setNight=on=>mats.setNight(on);
  }else{
    buildDistant();
    flush();
  }

  // =========================================================================
  // DISTANT MAP MODEL ("map" tier): muted grey-salmon & weathered slate-blue,
  // taller slender cone with silver-grey cap, flat shared NW plaza (no brick wall!),
  // darker terracotta/grey paving & dark map-blended base apron.
  // =========================================================================
  function buildDistant(){
    const mat=(color,roughness=.80,metalness=.04,extra={})=>
      new T.MeshStandardMaterial({color,roughness,metalness,...extra});
    const M={
      pinkWall:mat(0xc8999d,.66,.04),
      sePinkWall:mat(0xb88186,.68,.04),
      blushWall:mat(0xdcd0d3,.64,.04),
      steelBlue:mat(0x637d8b,.74,.04),
      frameBlue:mat(0xb0bec6,.70,.05),
      conePink:mat(0xdfbfc3,.50,.05),
      spireSilver:mat(0xd6dde2,.28,.65),
      domeWhite:mat(0xdedbd3,.58,.04),
      roofDeck:mat(0xc8c6bf,.88,.02),
      neRoofDeck:mat(0xb2a99a,.88,.02),
      gfConcrete:mat(0xb2b0a9,.84,.02),
      darkGranite:mat(0x433e3a,.78,.04),
      chrome:mat(0xdde4e9,.20,.65),
      silverPaint:mat(0xd0d6da,.42,.26),
      portalGlass:mat(0x142622,.12,.30,{transparent:true,opacity:.88}),
      lobbyGlass:mat(0x3a5c68,.20,.20),
      skylightGlass:mat(0x52788c,.22,.20),
      upperPave:mat(0x7d7670,.90,.02),
      forecourtPave:mat(0x7c544e,.90,.02),
      piazzaBrick:mat(0x8a6358,.82,.02),
      graniteStep:mat(0xa8a7a1,.86,.02),
      whiteTile:mat(0xdcd6cc,.78,.02),
      podiumShadow:mat(0x283238,.94,.01),
      mapApron:mat(0x222c32,.96,.01),
      grass:mat(0x586638,.94,.01),
      foliage:mat(0x486d34,.92,.01),
      limeFoliage:mat(0x7e9e32,.92,.01),
      bark:mat(0x52463a,.94,.01),
      paleBark:mat(0xc8c2b2,.92,.01),
    };
    hk.glass("portal",M.portalGlass,.55,22,1.5);
    hk.glass("lobby",M.lobbyGlass,.50,24,1.6);

    // Central main exhibition block
    box(building,M.gfConcrete,2.25,11.0,0,39.8,22.0,37.8);
    box(building,M.roofDeck,2.25,YROOF-.35,0,40.5,.7,40.2);
    box(building,M.lobbyGlass,2.25,Y1+2.35,19.65,40.2,4.7,.18);
    for(const [by,bh] of [[10.65,1.20],[16.30,1.25],[22.05,1.45]])box(building,M.steelBlue,2.25,by,19.92,40.6,bh,.72);
    box(building,M.blushWall,2.25,13.48,19.85,40.4,4.52,.45);
    box(building,M.pinkWall,2.25,19.12,19.85,40.4,4.46,.45);
    for(const vx of [-11.5,-3.2,5.0,13.5])box(building,M.frameBlue,vx,14.1,19.96,.82,17.2,.78);
    // SE Granville Road facade (recessed dark-granite drop-off colonnade + glass entrance!)
    box(building,M.darkGranite,2.25,2.45,-17.8,40.2,4.9,4.2);
    box(building,M.lobbyGlass,5.0,2.1,-19.65,6.8,4.1,.20);
    for(const [by,bh] of [[5.25,1.20],[10.80,1.20],[16.35,1.22],[22.05,1.45]])box(building,M.steelBlue,2.25,by,-19.92,40.6,bh,.72);
    for(const cy of [8.02,13.58,19.15])box(building,M.sePinkWall,2.25,cy,-19.85,40.4,4.42,.45);

    // Twin exposed structural portal frames (NE & SW)
    for(const [xc,x0,x1,hTop] of [[-20.25,-22.15,-18.35,27.0],[25.0,22.85,27.15,27.55]]){
      const w=x1-x0+.95;
      box(building,M.gfConcrete,xc,10.9,0,w-.4,21.8,37.0);
      box(building,M.roofDeck,xc,YROOF-.35,0,w-.2,.7,39.8);
      for(const px of [x0,x1]){
        box(building,M.frameBlue,px,hTop/2,19.85,.92,hTop,1.05);
        box(building,M.frameBlue,px,hTop/2,-19.85,.92,hTop,1.05);
        box(building,M.frameBlue,px,hTop,15.2,.88,1.15,9.6);
      }
      for(const pz of [19.85,-19.85])box(building,M.frameBlue,xc,hTop,pz,w,1.18,1.05);
    }
    cyl(building,M.lobbyGlass,25.0,15.8,18.2,2.15,15.2,undefined,12);
    cyl(building,M.pinkWall,25.0,24.4,18.2,2.22,2.2,undefined,12);
    box(building,M.skylightGlass,25.0,YROOF+1.1,-8.2,4.4,1.2,20.5);

    // NE mechanical wing
    box(building,M.gfConcrete,-33.85,10.5,0,22.3,21.0,38.8);
    box(building,M.neRoofDeck,-33.85,21.55,0,22.7,.7,40.0);
    box(building,M.gfConcrete,-33.85,2.45,19.65,22.6,4.9,.8);
    box(building,M.lobbyGlass,-33.85,Y1+2.35,19.65,22.6,4.7,.18);
    box(building,M.blushWall,-33.85,13.52,19.85,22.6,4.45,.45);
    box(building,M.pinkWall,-33.85,19.15,19.85,22.6,4.45,.45);
    for(const cy of [2.45,8.02,13.52,19.15])box(building,M.sePinkWall,-33.85,cy,-19.85,22.6,4.42,.45);
    for(const [zSide,dir] of [[19.85,1],[-19.85,-1]]){
      for(const [by,bh] of [[5.25,1.20],[10.75,1.20],[16.35,1.22],[22.05,1.45]])box(building,M.steelBlue,-33.85,by,zSide+dir*.08,22.8,bh,.72);
    }
    box(building,M.gfConcrete,-44.8,2.45,0,.8,4.9,39.6);
    for(const cy of [8.02,13.58,19.15])box(building,M.pinkWall,-44.92,cy,0,.45,4.42,39.6);
    for(const [by,bh] of [[5.25,1.20],[10.78,1.20],[16.35,1.22],[22.05,1.45]])box(building,M.steelBlue,-45.02,by,0,.72,bh,40.3);
    box(building,M.frameBlue,-42.2,23.25,0,5.2,3.1,5.4);
    for(const cz of [15.4,10.2,-14.0])box(building,M.silverPaint,-32.5,22.65,cz,11.6,1.6,3.4);

    // SW curved lecture hall wing (NO detached front outer cage!)
    const makeCurved=(yBot,yTop,R,mChoice)=>{
      const s=new T.Shape(),zSpan=19.2-R;
      s.moveTo(27.3,-(zSpan+R));s.lineTo(35.8,-(zSpan+R));
      s.absarc(35.8,-zSpan,R,-pi/2,0,false);s.lineTo(35.8+R,zSpan);
      s.absarc(35.8,zSpan,R,0,pi/2,false);s.lineTo(27.3,zSpan+R);s.closePath();
      const g=new T.ExtrudeGeometry(s,{depth:yTop-yBot,bevelEnabled:false,curveSegments:12});
      g.rotateX(-pi/2);addMesh(building,g,mChoice,0,yBot,0);
    };
    makeCurved(0.0,4.9,7.2,M.pinkWall);
    makeCurved(4.9,11.2,8.1,M.pinkWall);
    makeCurved(11.2,13.6,7.75,M.lobbyGlass);
    makeCurved(13.6,22.2,8.1,M.pinkWall);
    makeCurved(22.2,22.75,8.15,M.roofDeck);
    for(const [by,bh] of [[5.25,1.15],[11.15,1.22],[16.65,1.22],[22.10,1.40]]){
      box(building,M.steelBlue,36.1,by,19.55,17.2,bh,.92);
      box(building,M.steelBlue,36.1,by,-19.55,17.2,bh,.92);
      box(building,M.steelBlue,44.02,by,0,.62,bh,22.4);
    }
    for(const [cx,cz] of [[44.2,19.55],[44.2,-19.55],[36.2,19.55],[36.2,-19.55]])box(building,M.frameBlue,cx,11.4,cz,.90,22.8,.90);
    box(building,M.frameBlue,35.6,23.55,-2.5,7.4,1.9,11.6);

    // Taller slender rooftop cone with silver-grey cap + hemispherical dome
    cyl(crown,M.conePink,-8.5,YROOF+5.58,11.2,4.45,11.15,0.88,16);
    cyl(crown,M.spireSilver,-8.5,YROOF+11.15+1.38,11.2,0.90,2.75,0.02,8);
    addMesh(crown,new T.SphereGeometry(5.05,16,9,0,TAU,0,pi*.48),M.domeWhite,-8.5,YROOF+.35,-10.5);
    cyl(crown,M.lobbyGlass,-8.5,YROOF+5.4,-10.5,2.1,.45,1.9,14);

    // NW Portal & Granville barrel canopy (distant simplified)
    box(entrance,M.portalGlass,11.5,Y1+3.9,29.0,9.66,7.8,.14);
    const ringFar=new T.TorusGeometry(2.81,.32,8,18);ringFar.rotateX(pi/2);
    addMesh(entrance,ringFar,M.chrome,11.5,Y1+4.84,29.0);
    box(entrance,M.skylightGlass,11.5,Y1+4.58,24.45,9.4,.08,8.8,[.16,0,0]);
    for(const [x0,x1] of [[-26.5,6.4],[16.6,27.5]])box(entrance,M.silverPaint,(x0+x1)/2,Y1+3.30,23.1,x1-x0,.40,5.9);
    const archFar=new T.CylinderGeometry(3.35,3.35,3.5,12,1,false,0,pi);
    archFar.rotateZ(pi/2);archFar.rotateY(pi/2);
    addMesh(entrance,archFar,M.chrome,5.0,3.22,-21.85);

    // Upper Piazza dropping smoothly down to street grade (y=0) on NW edge — ZERO floating thick slab or black cliff!
    {
      const flatD=new T.Mesh(new T.PlaneGeometry(51.5,32.2,1,1).rotateX(-pi/2),M.upperPave);
      flatD.position.set(-0.75,Y1,36.2);piazza.add(flatD);
      const xs=[-26.5,25.0,45.6],z0=52.3,z1=60.8,nz=6,pos=[],idx=[];
      const stairH=x=>x<=25.0?Y1:Y1*Math.max(0,1-(x-25.0)/20.6);
      for(let iz=0;iz<=nz;iz++){
        const tz=iz/nz,z=z0+(z1-z0)*tz,drop=0.5+0.5*Math.cos(pi*tz);
        for(const x of xs)pos.push(x,stairH(x)*drop,z);
      }
      for(let iz=0;iz<nz;iz++)for(let ix=0;ix<xs.length-1;ix++){
        const a=iz*xs.length+ix,b=a+1,c=a+xs.length,d=c+1;
        idx.push(a,c,b,b,c,d);
      }
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
      g.setIndex(idx);g.computeVertexNormals();
      piazza.add(new T.Mesh(g,M.podiumShadow));
    }
    cyl(piazza,M.piazzaBrick,-11.5,Y1+.56,42.6,7.75,1.12,6.75,18);
    cyl(piazza,M.grass,-11.5,Y1+1.16,42.6,6.6,.20,6.1,16);
    for(const zc of [28.0,48.6])box(piazza,M.graniteStep,34.8,2.75,zc,20.8,5.5,6.8,[0,0,-0.26]);
    box(piazza,M.grass,34.8,2.5,38.1,21.4,4.8,12.8,[0,0,-0.25]);
    for(const wz of [31.75,44.45])box(piazza,M.piazzaBrick,34.8,2.95,wz,22.0,5.2,1.25,[0,0,-0.26]);
    cyl(piazza,M.whiteTile,60.5,.23,5.5,4.62,.46,4.62,18);
    cyl(piazza,M.chrome,60.5,.79,5.5,3.30,.70,3.30,18);
    // Warm red-brick forecourt & dark map-blended street-level pad
    box(ground,M.forecourtPave,56.5,-.04,14.0,25.0,.08,68.0);
    box(ground,M.mapApron,8.0,-.08,18.0,114.0,.14,88.0);

    // Distant perimeter Banyans (HK_PROPS.tree) + wide domed 22 m Phoenix Tree + tall HK_PROPS.grove Paperbarks + avenue trees
    const P=window.HK_PROPS;
    for(const [tx,ty,tz,h,sp,sd] of [[68.2,0,49.5,13.2,14.0,63],[69.5,0,22.5,12.6,13.2,79]]){
      const tr=P.tree({species:"banyan",height:h,spread:sp,seed:sd},"map");
      tr.position.set(tx,ty,tz);trees.add(tr);
    }
    const crownGeo=new T.IcosahedronGeometry(1,0);
    // Wide, tall domed 22.2 m (2.4x planter diameter) Phoenix Tree with strongly curved trunk in SW Forecourt
    cyl(trees,M.bark,59.7,2.6,5.8,.30,4.8,.20,6,[.14,0,.34]);
    emit(trees,M.limeFoliage,crownGeo,59.9,9.0,5.6,11.0,4.0,11.0,60);
    // Tall pale-bark Paperbarks surrounding the open Lower Piazza via HK_PROPS.grove("map")
    const gMap=P.grove({group:trees,seed:"science-museum-pb"},"map");
    for(const [tx,tz,h,sp,sd] of [[48.0,22.8,18.6,8.8,11],[52.4,22.4,19.0,9.0,33],[61.6,33.8,20.0,9.8,77],[61.6,40.6,19.6,9.6,88],[55.2,49.4,19.0,9.4,121]]){
      gMap.tree(tx,0,tz,h,{kind:"paperbark",spread:sp,tint:[.92,1.02,.84],seed:sd});
    }
    gMap.plant("science-museum-pb");
    for(const [tx,ty,tz,h,r] of [
      [-11.5,Y1+1.2,42.6,8.8,3.8],
      [-43.5,.5,-22.8,12.4,3.6],[-36.2,.5,-22.8,13.0,3.8],[-28.8,.5,-22.8,12.6,3.6],
    ]){
      cyl(trees,M.bark,tx,ty+h*.34,tz,.20,h*.68,.12,6);
      emit(trees,M.foliage,crownGeo,tx,ty+h*.72,tz,r,r*.64,r,tx);
    }
  }

  root.userData.detailViews={
    orbit:{
      theta:0.62,phi:1.12,target:[4,12,8],span:68,frameWidth:118,
      mobile:{theta:0.56,phi:1.10,target:[6,12,8],span:80,frameWidth:106}
    },
    portal:{
      theta:0.24,phi:1.66,target:[11.4,10.2,27.0],distance:16.5,fieldOfView:54,
      mobile:{theta:0.22,phi:1.64,target:[11.4,10.2,27.0],distance:20.5,fieldOfView:58}
    },
    rooftop:{
      theta:-0.52,phi:0.96,target:[-6,25.0,2],span:42,frameWidth:76,
      mobile:{theta:-0.48,phi:0.94,target:[-6,25.0,2],span:50,frameWidth:68}
    },
    stairs:{
      theta:0.68,phi:1.18,target:[34,5.0,36],distance:30,fieldOfView:54,
      mobile:{theta:0.66,phi:1.16,target:[34,5.0,36],distance:38,fieldOfView:58}
    },
    granville:{
      theta:3.22,phi:1.45,target:[0,11.5,-20],distance:44,fieldOfView:52,
      mobile:{theta:3.20,phi:1.43,target:[0,11.5,-20],distance:54,fieldOfView:56}
    },
    lecture:{
      theta:1.68,phi:1.36,target:[46,9.0,3.5],distance:38,fieldOfView:54,
      mobile:{theta:1.66,phi:1.34,target:[46,9.0,3.5],distance:46,fieldOfView:56}
    },
    east:{
      theta:-1.38,phi:1.20,target:[-32,12.5,0],span:48,frameWidth:76,
      mobile:{theta:-1.36,phi:1.18,target:[-32,12.5,0],span:56,frameWidth:70}
    },
    night:{
      theta:0.54,phi:1.16,target:[4,13,10],span:64,frameWidth:112,
      lightScale:[0.28,0.32,0.48],exposure:1.08,
      mobile:{theta:0.50,phi:1.14,target:[6,13,10],span:76,frameWidth:102}
    }
  };

  root.userData.setPreviewView=id=>{
    const isNight=id==="night";
    nightGroup.visible=isNight;
    hk.strength.value=isNight?0.16:1.0;
    setNight?.(isNight);
  };

  hk.finish();
  return root;
};
