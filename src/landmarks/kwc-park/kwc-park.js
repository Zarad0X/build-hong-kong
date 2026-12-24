/* Kowloon Walled City Park (九龍寨城公園), Tung Tsing Road / Tung Tau Tsuen Road, Kowloon City.
 * Local metres: heading = -15 deg (+Z points SSE 165 deg out through South Gate & Yamen front,
 * -Z points NNW 345 deg toward Tung Tau Tsuen Road & Lion Rock, +X ENE, -X WSW).
 * Y = 0 sits at the park outer perimeter datum so every sunken basin (South Gate Remnants pit at
 * Y = 0.55 m and Southern Pond bed at Y = 0.14 m / water at Y = 0.65 m) stays strictly above the
 * flat Mapbox ground plane. Close-tier shaders, garden foliage & streetscape live in close/. */
window.buildKwcPark=function buildKwcPark(detail){
  const T=window.THREE,far=detail==="map",root=new T.Group();
  const hk=window.makeHKFinishes(root,detail);
  const P=window.HK_PROPS;
  const PI=Math.PI,TAU=PI*2,mix=T.MathUtils.lerp,clamp=T.MathUtils.clamp,smooth=T.MathUtils.smoothstep;
  const v=(x,y,z)=>new T.Vector3(x,y,z),UP=v(0,1,0);
  const rand=hk.rng(19951222);

  const grp=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  const arch=grp("kwc_park_architecture");
  const ground=grp("kwc_park_ground");
  const planting=grp("kwc_park_planting");
  const lights=grp("kwc_park_night_lights");

  const cube=new T.BoxGeometry(1,1,1);
  const cyl=new T.CylinderGeometry(1,1,1,far?7:12);
  const cone=new T.ConeGeometry(1,1,far?6:10);
  const tuftGeo=new T.IcosahedronGeometry(1,0);
  {
    const pa=tuftGeo.attributes.position,jr=hk.rng(8471);
    for(let i=0;i<pa.count;i++){
      const x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i);
      const n=.86+.26*Math.abs(Math.sin(x*4.9+z*4.1+y*3.5)+.38*(jr()-.5));
      pa.setXYZ(i,x*n,y*(.88+.20*Math.cos(x*3.2-z*2.4)),z*n);
    }
    tuftGeo.computeVertexNormals();
  }
  const rockGeo=new T.DodecahedronGeometry(1,0);
  const dummy=new T.Object3D();
  const batches=new Map(),surfaces=new Map();

  function inst(p,m,g,x,y,z,sx,sy,sz,rot=0){
    const key=`${p.id}:${m.id}:${g.id}`;
    if(!batches.has(key))batches.set(key,{p,m,g,mats:[]});
    dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);
    if(typeof rot==="number")dummy.rotation.set(0,rot,0);else dummy.quaternion.copy(rot);
    dummy.updateMatrix();
    batches.get(key).mats.push(dummy.matrix.clone());
  }
  const box=(p,m,x,y,z,w,h,d,r=0)=>{if(Math.min(w,h,d)>.0005)inst(p,m,cube,x,y,z,w,h,d,r);};
  const col=(p,m,x,y,z,r,h)=>inst(p,m,cyl,x,y,z,r,h,r,0);
  function beam(p,m,a,b,w,d=w,g=cube){
    const s=b.clone().sub(a),len=s.length();
    if(len<.0005)return;
    const mid=a.clone().lerp(b,.5);
    const q=new T.Quaternion().setFromUnitVectors(UP,s.multiplyScalar(1/len));
    inst(p,m,g,mid.x,mid.y,mid.z,w,len,d,q);
  }
  function quad(p,m,pts,uvs=null,up=null){
    const key=`${p.id}:${m.id}`;
    if(!surfaces.has(key))surfaces.set(key,{p,m,pos:[],uv:[]});
    const s=surfaces.get(key);
    const ix=pts.length===3?[0,1,2]:[0,1,2,0,2,3];
    if(up){
      const n=pts[1].clone().sub(pts[0]).cross(pts[2].clone().sub(pts[0]));
      if(n.dot(up)<0)ix.reverse();
    }
    for(const i of ix){
      const q=pts[i];s.pos.push(q.x,q.y,q.z);
      s.uv.push(...(uvs?uvs[i]:[q.x*.30+q.z*.15,q.y*.36+q.z*.30]));
    }
  }
  function mesh(p,m,g,cast=true){
    const o=new T.Mesh(g,m);
    o.castShadow=cast&&!far&&!m.transparent;o.receiveShadow=!far;
    p.add(o);return o;
  }

  // Exact OSM footprints in heading = -15 deg local metres (relation 1650915 & 18506822)
  const PARK_POLY=[
    [26,71.8],[23.2,63.1],[17.9,64],[11.1,64.8],[10.1,72.1],[3.6,77.9],[-5.4,82.2],[-18,84.9],
    [-33,85.2],[-42.5,85.7],[-52.1,87.2],[-73.5,95.2],[-82.1,96.5],[-91.2,94.5],[-97.6,89.3],
    [-117.4,52.8],[-109.7,51.2],[-115.5,11.9],[-121.9,13],[-127.4,-13.6],[-129.2,-22.1],
    [-126.7,-35.2],[-129.2,-47.8],[-121.8,-48],[-55.6,-50.2],[-36.8,-52.2],[-17.5,-57],
    [-5.2,-60.5],[18.6,-71.6],[26.6,-71.7],[50.4,-83.1],[71.1,-96.6],[78.4,-97.4],[84.8,-96],
    [101.3,-68.7],[113.6,-13],[115.7,-5.4],[117.5,0.9],[113.7,10.1],[118.6,31.6],[125.8,60.5],
    [118.1,61.4],[46.5,71],[28.4,73.5]
  ];
  const SOUTH_POND=[
    [-86.3,30.9],[-88.4,34.2],[-91.3,36.6],[-92.8,39.3],[-91.3,43.3],[-91.6,49.1],[-86.8,55.8],
    [-82.7,52.8],[-79.6,45.1],[-76.5,47.9],[-73.3,50.8],[-76.1,53.8],[-78.6,56.6],[-72.5,61.3],
    [-65.8,62.2],[-62.1,61.2],[-55,60.1],[-54.1,56.2],[-52.9,53.3],[-50.2,51.2],[-49.7,48.1],
    [-53.6,41.9],[-58.7,37.3],[-60.8,32.8],[-64.2,30.2],[-68.9,28.2],[-74.8,30],[-78.1,30.5],
    [-81.2,29.8],[-84.2,28.7]
  ];
  const UPPER_POND=[
    [-99,-22.8],[-101.2,-13.4],[-98.8,-7.3],[-95.4,-5.9],[-90.9,-6.8],[-88.7,-10.5],[-84.5,-16.4],
    [-80.1,-19.1],[-76.7,-18.2],[-73.7,-14.2],[-68.7,-10.1],[-65.2,-10.2],[-60.9,-9.1],[-56.5,-3.4],
    [-58.7,5.9],[-59.1,10.5],[-66.6,9.4],[-70.5,9.5],[-77.4,12.7],[-84.6,11.5],[-89.4,12.6],
    [-94.9,17.9],[-92.8,22.7],[-85.4,20.7],[-82.9,23.4],[-81.9,19.1],[-76.2,18.8],[-76.6,15.2],
    [-69.7,11],[-61.5,13.3],[-58.1,12.4],[-57.2,6.2],[-55.1,-3.8],[-57.2,-8.5],[-60.4,-12],
    [-65,-12.2],[-72.4,-15.6],[-76.3,-20.1],[-80.5,-20.6],[-84.9,-18.4],[-89.4,-17.1],[-94.6,-21.6]
  ];
  const RUINS_POLY=[[38.5,48.0],[50.0,47.1],[51.0,59.0],[39.5,59.9]];

  function pointIn(x,z,poly){
    let ins=false;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const [ax,az]=poly[i],[bx,bz]=poly[j];
      if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)ins=!ins;
    }
    return ins;
  }
  function distPoly(x,z,poly,closed=true){
    let best=Infinity;
    for(let i=0;i<poly.length-(closed?0:1);i++){
      const [ax,az]=poly[i],[bx,bz]=poly[(i+1)%poly.length];
      const dx=bx-ax,dz=bz-az,t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1),0,1);
      best=Math.min(best,Math.hypot(x-ax-t*dx,z-az-t*dz));
    }
    return best;
  }
  function nearestPolyPt(x,z,poly){
    let bestD=Infinity,bx=x,bz=z;
    for(let i=0;i<poly.length;i++){
      const [ax,az]=poly[i],[cx,cz]=poly[(i+1)%poly.length];
      const dx=cx-ax,dz=cz-az,t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1),0,1);
      const px=ax+t*dx,pz=az+t*dz,d=Math.hypot(x-px,z-pz);
      if(d<bestD){bestD=d;bx=px;bz=pz;}
    }
    return [bx,bz];
  }
  function polygonGeo(poly,yFn,holes=[],uvScale=.32){
    const C=poly.map(([x,z])=>new T.Vector2(x,z));
    const H=holes.map(h=>h.map(([x,z])=>new T.Vector2(x,z)));
    const all=[...C,...H.flat()],pos=[],uv=[];
    for(const tri of T.ShapeUtils.triangulateShape(C,H)){
      const a=all[tri[0]],b=all[tri[1]],c=all[tri[2]];
      if((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)>0)tri.reverse();
      for(const i of tri){
        const pt=all[i];
        pos.push(pt.x,typeof yFn==="number"?yFn:yFn(pt.x,pt.y),pt.y);
        uv.push(pt.x*uvScale,pt.y*uvScale);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();
    return g;
  }

  // Cantonese blue-and-white glazed scroll frieze under Yamen eaves (06.jpg)
  // Glazed turquoise-green & cobalt-blue Cantonese drip-tile eave frieze (琉璃瓦當滴水, 06.jpg/16.jpg)
  function makeFriezeTex(){
    const t=hk.canvas(512,96,(c,w,h)=>{
      // Upper dark-green scalloped glazed drip tiles (滴水瓦當)
      c.fillStyle="#18523d";c.fillRect(0,0,w,28);
      for(let x=0;x<w;x+=24){
        c.fillStyle="#247457";c.beginPath();c.arc(x+12,14,10,0,PI*2);c.fill();
        c.fillStyle="#123a2c";c.beginPath();c.arc(x+12,14,5,0,PI*2);c.fill();
      }
      // Cream glazed scroll band with cobalt-blue Cantonese vine scrolls
      c.fillStyle="#d8dcd8";c.fillRect(0,28,w,h-42);
      c.strokeStyle="#174082";c.lineWidth=4.5;
      for(let x=16;x<w;x+=32){
        c.beginPath();c.arc(x-4,52,11,0,PI*1.65);c.stroke();
        c.beginPath();c.arc(x+8,52,7,PI*.6,PI*2.1);c.stroke();
      }
      c.fillStyle="#163c7a";c.fillRect(0,26,w,4);c.fillRect(0,h-18,w,4);
      // Lower jade-green scalloped drip lip
      c.fillStyle="#1f664b";c.fillRect(0,h-14,w,14);
      c.fillStyle="#123d2d";
      for(let x=0;x<w;x+=16)c.fillRect(x,h-8,4,8);
    });
    t.wrapS=T.RepeatWrapping;t.wrapT=T.ClampToEdgeWrapping;return t;
  }

  const mat=(color,roughness=.86,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});
  const m={
    qingBrick:mat("#1f2428",.88),
    qingBrickDark:mat("#444744",.93),
    qingBrickCourtyard:mat("#525d68",.89),
    plaster:mat("#e2ded4",.92),
    plasterWarm:mat("#d6d0c2",.92),
    granite:mat("#9c978b",.86),
    graniteLight:mat("#b8b1a0",.85),
    graniteDark:mat("#62655e",.90),
    paving:mat("#666c70",.87),
    pavingDark:mat("#4c5358",.86),
    pebblePath:mat("#65635d",.86),
    courtyardFloor:mat("#6e6b63",.88),
    timber:mat("#44251c",.72),
    timberRed:mat("#5f221c",.68),
    timberDark:mat("#32201a",.78),
    timberWarm:mat("#724a32",.72),
    tile:mat("#2f2f2e",.80),
    tileYamen:mat("#383430",.80),
    tileRidge:mat("#7c7d77",.88),
    frieze:far?mat("#225674",.64):new T.MeshStandardMaterial({map:makeFriezeTex(),roughness:.44,metalness:.06}),
    bronze:mat("#726a58",.28,{metalness:.80}),
    cannonIron:mat("#282c30",.78,{metalness:.34}),
    darkMetal:mat("#222528",.56,{metalness:.44}),
    steel:mat("#9da4a8",.30,{metalness:.82}),
    doorShadow:mat("#181310",.96),
    curtainGreen:mat("#1a352c",.92),
    water:mat("#212e18",.08,{metalness:.10}),
    waterBed:mat("#162012",.96),
    waterfall:mat("#d8e6e4",.20,{transparent:true,opacity:.82,depthWrite:false}),
    ground:mat("#9ca88c",.96,{vertexColors:true}),
    moss:mat("#50722b",.95),
    soil:mat("#4c3c2d",.98),
    taihuRock:mat("#7d8079",.93),
    yellowRock:mat("#7a5842",.94),
    ruinRock:mat("#656754",.97),
    whiteStone:mat("#bab6ab",.84),
    lotusPad:mat("#385d28",.86,{side:T.DoubleSide}),
    lotusPink:mat("#e589a8",.74),
    lotusWhite:mat("#f5f0e6",.76),
    bark:mat("#4b3d30",.94),
    bamboo:mat("#4c6030",.76),
    lanternRed:mat("#b8241b",.46,{emissive:"#961812",emissiveIntensity:.30}),
    lanternGlow:mat("#ffd488",.34,{emissive:"#ffae42",emissiveIntensity:.88}),
    interiorGlow:mat("#f7d89c",.54,{emissive:"#e8a244",emissiveIntensity:.38}),
    glass:mat("#363732",.16,{metalness:.14}),
    exhibitGlass:mat("#b4bebc",.10,{transparent:true,opacity:.22}),
    chessBase:mat("#323738",.90),
    grate:mat("#44352a",.76,{metalness:.36}),
    wetRock:mat("#252924",.38,{metalness:.08}),
  };
  const greens=["#25401d","#314f26","#1d3618","#3a592b","#2b4722","#436231"].map(c=>mat(c,.94));

  // Attach close-tier metric GLSL shaders (masonry, clay tiles, turf, pebble mosaics, reflective pond water)
  const matCtrl=(!far&&typeof window.buildKwcParkMaterials==="function")
    ?window.buildKwcParkMaterials({T,hk,detail,m})
    :null;

  // =========================================================================
  // ELEVATION MODEL (100% >= 0.0 m so Mapbox flat ground never clips basins)
  // =========================================================================
  const Y_POND_S=.65,Y_POND_U=3.85,Y_PLAZA=2.05,Y_RUINS=.55,Y_YAMEN_FORE=2.15,Y_YAMEN_1=2.65,Y_YAMEN_2=3.15,Y_YAMEN_3=3.45;
  const Y_SIXARTS=2.15,Y_WEST_CORR=4.55,Y_MTV=4.90,Y_HILLTOP=5.40,Y_ZODIAC=3.20,Y_CHESS=3.50,Y_TWIN=4.40;

  function hill(x,z,cx,cz,r,h){
    const d=Math.hypot(x-cx,z-cz);
    if(d>=r)return 0;
    const t=1-d/r;
    return h*t*t*(3-2*t);
  }
  function groundY(x,z){
    if(pointIn(x,z,RUINS_POLY))return Y_RUINS-.12;
    if(pointIn(x,z,SOUTH_POND)||distPoly(x,z,SOUTH_POND)<1.8)return .15;
    if(pointIn(x,z,UPPER_POND)||distPoly(x,z,UPPER_POND)<2.3)return 3.22;

    let y=1.85+clamp((25-z)/120,0,1)*1.55+clamp((x+30)/160,0,1)*.55;

    if(x>=-44&&x<=55&&z>=-30&&z<=65){
      let target=Y_PLAZA;
      if(x>=10&&x<=31&&z>=-27&&z<=22){
        target=(z>9.5?Y_YAMEN_1:(z>-7?Y_YAMEN_2:Y_YAMEN_3))-.48;
      }else if(x>=8&&x<=34&&z>22&&z<=35.5){
        target=Y_PLAZA-.18;
      }else if(x>=-44&&x<=-10&&z>=-6&&z<=32){
        target=Y_SIXARTS;
      }
      const dRuins=distPoly(x,z,RUINS_POLY);
      if(dRuins<2.6)target=Y_PLAZA;
      const edge=Math.min(x-(-44),55-x,z-(-30),65-z);
      y=mix(y,target,smooth(edge,0,6.5));
    }

    if(x<-45&&z<28.5&&z>-44){
      const wBlend=smooth(28.5-z,0,3.2)*smooth(-45-x,0,8.0);
      y=mix(y,Y_WEST_CORR,wBlend);
    }
    if(x<-36&&z>=28.5){
      const dSP=distPoly(x,z,SOUTH_POND);
      const sBlend=smooth(z-28.5,0,3.5);
      y=mix(y,dSP<5?1.35:1.65,sBlend*.88);
    }

    y+=hill(x,z,54,-5,24,2.45);
    y+=hill(x,z,82.5,37.2,26,3.35);
    y+=hill(x,z,-14,-44,24,1.85);
    y+=hill(x,z,66,-68.5,20,1.45);

    if(x>=33&&x<=53&&z>=-58&&z<=-42){
      const e=Math.min(x-33,53-x,z-(-58),-42-z);
      y=mix(y,Y_CHESS,smooth(e,0,3.5));
    }
    if(x>=46&&x<=82&&z>=-40&&z<=-14){
      const e=Math.min(x-46,82-x,z-(-40),-14-z);
      y=mix(y,Y_ZODIAC,smooth(e,0,4.5));
    }
    if(Math.hypot(x-54,z+5.3)<8.2)y=mix(y,Y_MTV,smooth(8.2-Math.hypot(x-54,z+5.3),0,2.5));
    if(Math.hypot(x-82.5,z-37.2)<6.5)y=mix(y,Y_HILLTOP,smooth(6.5-Math.hypot(x-82.5,z-37.2),0,2.2));

    // Smoothly grade East Gate entrance avenue (28.jpg!) from Tung Tsing Rd cleanly into interior walk
    if(x>=84&&x<=120&&z>=-10&&z<=5){
      const tE=clamp((x-84)/32.3,0,1);
      const targetE=mix(2.65,.55,tE);
      const eBand=smooth(7.5-Math.abs(z+2.6),0,4.5)*smooth(x-84,0,6);
      y=mix(y,targetE,eBand*.92);
    }
    const dEastG=Math.hypot(x-116.3,z+2.4);
    if(dEastG<11.0)y=mix(y,.55,smooth(11.0-dEastG,0,6.5));
    const dNorthG=Math.hypot(x+16.2,z+57.3);
    if(dNorthG<11.0)y=mix(y,.55,smooth(11.0-dNorthG,0,7.5));

    return clamp(y,.15,6.2);
  }

  function localFrame(parent,ox,oy,oz,yaw=0){
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const toW=(x,y,z)=>v(ox+x*c+z*s,oy+y,oz-x*s+z*c);
    return {
      ox,oy,oz,yaw,toW,
      box:(mt,x,y,z,w,h,d,r=0)=>{const p=toW(x,y,z);box(parent,mt,p.x,p.y,p.z,w,h,d,yaw+r);},
      col:(mt,x,y,z,rad,h)=>{const p=toW(x,y,z);col(parent,mt,p.x,p.y,p.z,rad,h);},
      beam:(mt,a,b,w,d=w,g=cube)=>beam(parent,mt,toW(a.x,a.y,a.z),toW(b.x,b.y,b.z),w,d,g),
      quad:(mt,pts,uvs=null,up=null)=>quad(parent,mt,pts.map(q=>toW(q.x,q.y,q.z)),uvs,up?v(up.x*c+up.z*s,up.y,-up.x*s+up.z*c):null),
    };
  }

  // Pierced Chinese key-fret transom / railing panel (掛落 / 回紋欄杆)
  function addFret(f,mt,x,y,z,w,h,yawOff=0){
    if(far||!mt)return;
    const g=new T.PlaneGeometry(w,h);
    const rep=Math.max(1,Math.round(w/.9));
    const uvs=g.attributes.uv;
    for(let i=0;i<uvs.count;i++)uvs.setX(i,uvs.getX(i)*rep);
    const o=mesh(arch,mt,g,false);
    const wp=f.toW(x,y,z);
    o.position.copy(wp);o.rotation.y=f.yaw+yawOff;
  }

  const closeQueue={
    plaques:[],
    finials:[],
    taihuRocks:[],
    yellowRocks:[],
    ruinRocks:[],
    redLanterns:[],
    wallLamps:[],
    contacts:[],
  };

  // =========================================================================
  // 1. WATERTIGHT PARK TERRAIN (snapped cleanly to PARK_POLY!), RETAINING SKIRT & HISTORIC GATES
  // =========================================================================
  {
    const step=far?5.2:2.6,x0=-132,x1=128,z0=-100,z1=98;
    const cols=Math.ceil((x1-x0)/step)+1,rows=Math.ceil((z1-z0)/step)+1;
    const pos=[],uv=[],color=[],idx=[],ins=[],used=[];
    const cGrass=new T.Color("#365025"),cLush=new T.Color("#243b1a"),cDry=new T.Color("#4a582e"),cPlaza=new T.Color("#6b7072"),cBed=new T.Color("#1d2b18");
    // Pass 1: classify interior vertices
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      ins.push(pointIn(x0+i*step,z0+j*step,PARK_POLY));
      used.push(false);
    }
    // Pass 2: snap boundary-adjacent exterior vertices exactly onto PARK_POLY so ZERO saw-tooth gaps exist at the perimeter!
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const k=j*cols+i;
      let x=x0+i*step,z=z0+j*step;
      let keep=ins[k];
      if(!keep){
        for(let dj=-1;dj<=1&&!keep;dj++)for(let di=-1;di<=1&&!keep;di++){
          const ni=i+di,nj=j+dj;
          if(ni>=0&&ni<cols&&nj>=0&&nj<rows&&ins[nj*cols+ni])keep=true;
        }
        if(keep){const [px,pz]=nearestPolyPt(x,z,PARK_POLY);x=px;z=pz;}
      }
      used[k]=keep;
      const y=groundY(x,z);
      const n1=.5+.45*Math.sin(x*.075+z*.062+1.2);
      const n2=.5+.45*Math.cos(x*.13-z*.11+.5);
      let colC=cGrass.clone().lerp(cLush,n1*.72).lerp(cDry,n2*.24);
      const inPlaza=(x>=-10&&x<=55&&z>=20&&z<=65&&!pointIn(x,z,RUINS_POLY))||(x>=-44&&x<=-18&&z>=-4&&z<=32)||(x>=34&&x<=51&&z>=-56&&z<=-44);
      if(pointIn(x,z,SOUTH_POND)||pointIn(x,z,UPPER_POND))colC=cBed.clone();
      else if(pointIn(x,z,RUINS_POLY))colC=new T.Color("#567c30");
      else if(inPlaza)colC=cPlaza.clone();
      else if(distPoly(x,z,PARK_POLY)<11)colC.lerp(cLush,.45);
      colC.multiplyScalar(.90+.16*Math.sin(x*.21-z*.17));
      pos.push(x,y,z);uv.push(x*.18,z*.18);color.push(colC.r,colC.g,colC.b);
    }
    for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){
      const a=j*cols+i,b=a+cols;
      if(used[a]&&used[b]&&used[a+1]&&(ins[a]||ins[b]||ins[a+1]))idx.push(a,b,a+1);
      if(used[b]&&used[b+1]&&used[a+1]&&(ins[b]||ins[b+1]||ins[a+1]))idx.push(a+1,b,b+1);
    }
    const tg=new T.BufferGeometry();
    tg.setIndex(idx);
    tg.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    tg.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    tg.setAttribute("color",new T.Float32BufferAttribute(color,3));
    tg.computeVertexNormals();
    mesh(ground,m.ground,tg,false);
    // Solid dark-earth base slab at Y=0.0 across PARK_POLY (seals ground bottom so no eye view can ever peek into blue sky!)
    mesh(ground,m.soil,polygonGeo(PARK_POLY,0.0,[],.12),false);
  }

  // Park perimeter weathered grey-brick retaining wall & tile-coped boundary wall
  const gateOpenings=[
    {x:17.9,z:64.0,r:6.5,name:"south"},   // South Gate (南門 4-pier opening — clears outer side-piers cleanly!)
    {x:116.3,z:-2.4,r:6.0,name:"east"},   // East Gate (東正門, on true Tung Tsing Rd edge, 28.jpg!)
    {x:-16.2,z:-57.3,r:4.2,name:"north"}, // North Gate (北門, on true Tung Tau Tsuen Rd edge!)
    {x:71.0,z:-93.5,r:3.0,name:"ne"},     // North East Gate (艮門)
    {x:-121.5,z:-48.0,r:3.0,name:"nw"},   // North West Gate (乾門)
  ];
  for(let i=0;i<PARK_POLY.length;i++){
    const a=PARK_POLY[i],b=PARK_POLY[(i+1)%PARK_POLY.length];
    const segLen=Math.hypot(b[0]-a[0],b[1]-a[1]);
    const steps=Math.max(1,Math.ceil(segLen/(far?14:6.5)));
    for(let s=0;s<steps;s++){
      const ax=mix(a[0],b[0],s/steps),az=mix(a[1],b[1],s/steps);
      const bx=mix(a[0],b[0],(s+1)/steps),bz=mix(a[1],b[1],(s+1)/steps);
      const mx=(ax+bx)*.5,mz=(az+bz)*.5,ya=groundY(ax,az),yb=groundY(bx,bz);
      const outN=v(bz-az,0,ax-bx).normalize();
      const inGate=gateOpenings.some(g=>Math.hypot(mx-g.x,mz-g.z)<g.r);
      // Continuous double-sided weathered grey-brick retaining skirt solidly anchored to Y=-0.05 (ZERO floating edge or sky leak!)
      if(!inGate){
        quad(ground,m.qingBrickDark,[v(ax,-.05,az),v(bx,-.05,bz),v(bx,yb+.14,bz),v(ax,ya+.14,az)],null,outN);
        quad(ground,m.qingBrickDark,[v(ax,-.05,az),v(ax,ya+.14,az),v(bx,yb+.14,bz),v(bx,-.05,bz)],null,outN.clone().negate());
      }else{
        quad(ground,m.graniteDark,[v(ax,-.05,az),v(bx,-.05,bz),v(bx,Math.min(yb,.45),bz),v(ax,Math.min(ya,.45),az)],null,outN);
        quad(ground,m.graniteDark,[v(ax,-.05,az),v(ax,Math.min(ya,.45),az),v(bx,Math.min(yb,.45),bz),v(bx,-.05,bz)],null,outN.clone().negate());
        continue;
      }
      // Lower weathered grey-brick perimeter wall (0.98 m) topped with open see-through black wrought-iron fence (09.jpg/36.jpg!)
      const wh=.98;
      quad(arch,m.qingBrickDark,[v(ax,ya,az),v(bx,yb,bz),v(bx,yb+wh,bz),v(ax,ya+wh,az)],null,outN);
      quad(arch,m.qingBrickDark,[v(ax,ya,az),v(ax,ya+wh,az),v(bx,yb+wh,bz),v(bx,yb,bz)],null,outN.clone().negate());
      beam(arch,m.tile,v(ax,ya+wh+.06,az),v(bx,yb+wh+.06,bz),.42,.44);
      if(!far){
        // Open black wrought-iron upper perimeter rail (0.75 m tall) using lightweight 12-tri square pickets
        beam(arch,m.darkMetal,v(ax,ya+wh+.76,az),v(bx,yb+wh+.76,bz),.045,.045);
        beam(arch,m.darkMetal,v(ax,ya+wh+.40,az),v(bx,yb+wh+.40,bz),.035,.035);
        const subLen=Math.hypot(bx-ax,bz-az);
        const np=Math.max(1,Math.round(subLen/2.2));
        for(let p=0;p<np;p++){
          const t=(p+.5)/np;
          box(arch,m.darkMetal,mix(ax,bx,t),mix(ya,yb,t)+wh+.42,mix(az,bz,t),.04,.72,.04);
        }
      }
    }
  }

  // Historic weathered grey-brick entrance piers with TRUE SEE-THROUGH open wrought-iron gates (28.jpg/30.jpg/36.jpg!)
  function buildGatePiers(cx,cz,yaw,leftTxt,rightTxt,gap=4.4,sidePiers=false,closedGate=false){
    const y0=groundY(cx,cz);
    const f=localFrame(arch,cx,y0,cz,yaw);
    // Dark slate granite sett threshold across gate (36.jpg!)
    f.box(m.pavingDark,0,-.04,0,gap+(sidePiers?7.6:3.0),.16,3.6);
    if(!far&&!closedGate){
      // Authentic curved steel gate-swing floor rails embedded in granite threshold (36.jpg!)
      for(const s of [-1,1]){
        const hx=s*(gap*.5);
        for(let k=0;k<8;k++){
          const a0=k/8*PI*.5,a1=(k+1)/8*PI*.5;
          const r=gap*.48;
          f.beam(m.darkMetal,v(hx-s*Math.cos(a0)*r,.05,-Math.sin(a0)*r),v(hx-s*Math.cos(a1)*r,.05,-Math.sin(a1)*r),.035,.035);
        }
      }
    }
    for(const s of [-1,1]){
      const px=s*(gap*.5+.68);
      f.box(m.qingBrickDark,px,.24,0,1.50,.48,1.46);
      f.box(m.qingBrickDark,px,1.76,0,1.26,2.62,1.22);
      f.box(m.qingBrickDark,px,3.16,0,1.40,.22,1.36);
      f.box(m.qingBrickDark,px,3.38,0,1.52,.24,1.48);
      f.box(m.graniteDark,px,3.54,0,1.56,.10,1.52);
      // Recessed weathered dark-grey granite inscription tablet on exterior face (36.jpg/28.jpg!)
      f.box(m.graniteDark,px,1.80,.62,.78,2.14,.06);
      const pw=f.toW(px,0,0);
      closeQueue.contacts.push({x:pw.x,y:y0+.04,z:pw.z,w:2.3,d:2.3,op:.42});
      if(!far){
        // TRUE SEE-THROUGH open wrought-iron double gate leaves swung inward (NO solid black box!)
        const gx=px-s*.64,gl=gap*.46;
        if(closedGate){
          f.box(m.darkMetal,s*gl*.5,2.08,0,gl,.055,.055);
          f.box(m.darkMetal,s*gl*.5,1.12,0,gl,.05,.05);
          f.box(m.darkMetal,s*gl*.5,.22,0,gl,.055,.055);
          for(let k=0;k<=8;k++)f.box(m.darkMetal,s*(k/8)*gl,1.15,0,.025,1.90,.025);
        }else{
          f.box(m.darkMetal,gx,2.08,-gl*.5,.055,.055,gl);
          f.box(m.darkMetal,gx,1.12,-gl*.5,.05,.05,gl);
          f.box(m.darkMetal,gx,.22,-gl*.5,.055,.055,gl);
          f.box(m.darkMetal,gx,1.15,-.04,.06,1.92,.06);
          f.box(m.darkMetal,gx,1.15,-gl,.055,1.92,.055);
          for(let k=1;k<8;k++)f.box(m.darkMetal,gx,1.15,-gl*(k/8),.024,1.86,.024);
        }
      }
      const txt=s<0?leftTxt:rightTxt;
      if(txt){
        const pWorld=f.toW(px,1.80,.66);
        closeQueue.plaques.push({
          x:pWorld.x,y:pWorld.y,z:pWorld.z,yaw,w:.72,h:2.02,
          text:txt,vertical:true,reverse:false,bg:"#7f817c",ink:"#2d312e",stone:true
        });
      }
      if(sidePiers){
        const spx=s*(gap*.5+3.35);
        f.box(m.qingBrickDark,spx,.20,0,1.14,.40,1.12);
        f.box(m.qingBrickDark,spx,1.38,0,.96,1.98,.94);
        f.box(m.qingBrickDark,spx,2.50,0,1.12,.28,1.10);
        f.box(m.graniteDark,spx,1.40,.48,.52,1.52,.05);
        if(!far){
          const sgx=s*(gap*.5+2.02);
          f.box(m.darkMetal,sgx,1.08,0,1.52,.05,.05);
          f.box(m.darkMetal,sgx,.22,0,1.52,.05,.05);
          f.box(m.darkMetal,sgx,1.92,0,1.52,.05,.05);
          for(let k=-3;k<=3;k++)f.box(m.darkMetal,sgx+k*.20,1.08,0,.025,1.74,.025);
        }
      }
    }
  }
  // 100% photo-verified gate pier stone inscriptions + NE/NW secondary iron gates closing perimeter wall gaps (45.jpg!)
  buildGatePiers(18.6,64.0,-.12,"南門","九龍寨城",4.5,true,false);
  buildGatePiers(116.3,-2.4,PI*.5-.28,"東正門","九龍寨城",4.6,true,false);
  buildGatePiers(-16.2,-57.3,PI+.28,null,null,4.2,false,false);
  buildGatePiers(71.0,-93.5,PI-.55,null,null,3.8,false,true);
  buildGatePiers(-121.5,-48.0,-PI*.5,null,null,3.6,false,true);
  // East Gate shaded interior crazy-paving entrance plaza & wood-roofed park info kiosk (28.jpg!)
  {
    const fEG=localFrame(arch,111.0,groundY(111.0,-2.6),-2.6,PI*.5-.26);
    if(!far){
      // Timber-roofed park information kiosk just inside East Gate right side (seen clearly in 28.jpg!)
      const fK=localFrame(arch,107.8,groundY(107.8,-5.2),-5.2,PI*.5-.20);
      for(const sx of [-.95,.95])fK.col(m.timberDark,sx,1.25,0,.07,2.45);
      fK.box(m.timberDark,0,1.55,0,1.82,1.15,.12);
      fK.box(m.graniteLight,0,1.55,.07,1.58,.92,.04);
      fK.box(m.timberRed,0,2.48,-.28,2.25,.12,.92,.35);
      fK.box(m.timberRed,0,2.48,.28,2.25,.12,.92,-.35);
      fK.box(m.tile,0,2.64,0,2.30,.16,.18);
    }
  }

  // Paved granite & Jiangnan pebble-mosaic plazas
  function flatPlaza(x0,z0,x1,z1,y,matP=m.paving,holes=[]){
    const poly=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
    mesh(ground,matP,polygonGeo(poly,y,holes,.24),false);
  }
  // South Gate & Bronze Model Plaza (Voronoi slate crazy-paving, 07.jpg/29.jpg, with exact hole for Ruins Pit!)
  flatPlaza(1.4,24.0,54.5,64.2,Y_PLAZA+.02,m.paving,[RUINS_POLY]);
  // Kuixing & Guibi Courtyard west of moon-gate wall: authentic Jiangnan octagonal pebble mosaic (花街鋪地, 47.jpg!)
  flatPlaza(-10.5,35.5,1.4,54.8,Y_PLAZA+.02,m.pebblePath);
  // Yamen forecourt (crazy-paving) & central rectilinear dark granite ashlar strip + solid riser curb sealing z=34.5 seam (07.jpg/10.jpg!)
  flatPlaza(8.5,21.5,33.5,34.5,Y_YAMEN_FORE+.02,m.paving);
  box(ground,m.granite,21.0,Y_PLAZA+.08,34.5,25.0,.16,.30);
  box(ground,m.pavingDark,20.1,Y_YAMEN_FORE+.04,28.5,3.2,.05,13.5);
  // Six Arts Terrace: dark blue-grey granite pavers + central pebble-mosaic runner to Bamboo Pavilion (46.jpg!)
  flatPlaza(-43.0,-3.8,-18.8,31.2,Y_SIXARTS+.02,m.pavingDark);
  box(ground,m.pebblePath,-27.5,Y_SIXARTS+.045,16.65,14.2,.04,3.4);
  // Kwong Yam Square (Garden of Four Seasons central paved court — weathered granite!)
  flatPlaza(-10.5,-6.5,8.5,26.5,Y_PLAZA+.03,m.courtyardFloor);

  // =========================================================================
  // 2. REUSABLE JIANGNAN ARCHITECTURE BUILDERS (Curved Roofs, Moon Gates, Corridors)
  // =========================================================================
  function jiangnanRoof(f,w,d,eaveY,rise,opt={}){
    const {kind="xieshan",flare=.48,ridgeRatio=.56,finialScale=0,yamenRidge=false,tileMat=m.tile}=opt;
    const hw=w*.5,hd=d*.5,rl=kind==="cuanjian"?0:(kind==="yingshan"?hw:hw*ridgeRatio);
    const nx=far?6:14,nz=far?3:6;
    const ridgeY=eaveY+rise;

    const hipStart=kind==="xieshan"?.56:1.0;
    function slopePt(u,t,sz){
      const sx=u*2-1,au=Math.abs(sx);
      const tx=kind==="xieshan"?Math.min(1,t/hipStart):t;
      const x=sx*mix(hw,rl,tx);
      const z=sz*mix(hd,0,t);
      const corner=Math.max(0,(au-.58)/.42)**2.2*(1-t*.72);
      const sag=Math.pow(t,1.38);
      const y=eaveY+rise*sag+flare*corner;
      return v(x,y,z);
    }
    for(const sz of [-1,1]){
      for(let ix=0;ix<nx;ix++)for(let iz=0;iz<nz;iz++){
        const u0=ix/nx,u1=(ix+1)/nx,t0=iz/nz,t1=(iz+1)/nz;
        const p00=slopePt(u0,t0,sz),p10=slopePt(u1,t0,sz),p11=slopePt(u1,t1,sz),p01=slopePt(u0,t1,sz);
        f.quad(tileMat,[p00,p10,p11,p01],[[u0*4,t0*2],[u1*4,t0*2],[u1*4,t1*2],[u0*4,t1*2]],UP);
        const off=v(0,-.12,0);
        f.quad(m.timberDark,[p00.clone().add(off),p01.clone().add(off),p11.clone().add(off),p10.clone().add(off)],null,v(0,-1,0));
      }
      // Subtle eave fascia / drip lip along lower eave edge (replaces bloated small-dense cylinders!)
      if(!far){
        for(let ix=0;ix<nx;ix++){
          const a=slopePt(ix/nx,0,sz).add(v(0,-.04,0)),b=slopePt((ix+1)/nx,0,sz).add(v(0,-.04,0));
          f.beam(m.tileRidge,a,b,.07,.10);
        }
      }
    }

    if(kind==="yingshan"){
      for(const sx of [-1,1]){
        const x=sx*hw;
        f.quad(m.qingBrickDark,[v(x,eaveY-.08,-hd),v(x,eaveY-.08,hd),v(x,ridgeY,0)],null,v(sx,0,0));
        f.beam(m.tileRidge,v(x,eaveY+flare*.6,-hd),v(x,ridgeY+.14,0),.22,.22);
        f.beam(m.tileRidge,v(x,eaveY+flare*.6,hd),v(x,ridgeY+.14,0),.22,.22);
      }
    }else{
      const sideNz=far?4:8,sideNt=far?2:4;
      for(const sx of [-1,1]){
        const uEnd=sx<0?0:1;
        function sidePt(vSpan,t){
          const av=Math.abs(vSpan);
          const tx=kind==="xieshan"?Math.min(1,t/hipStart):t;
          const x=sx*mix(hw,rl,tx);
          const z=vSpan*mix(hd,0,t);
          const corner=Math.max(0,(av-.58)/.42)**2.2*(1-t*.72);
          const y=eaveY+rise*(t**1.38)+flare*corner;
          return v(x,y,z);
        }
        for(let iz=0;iz<sideNz;iz++)for(let it=0;it<sideNt;it++){
          const a0=-1+2*iz/sideNz,a1=-1+2*(iz+1)/sideNz;
          const t0=hipStart*(it/sideNt),t1=hipStart*((it+1)/sideNt);
          const p00=sidePt(a0,t0),p10=sidePt(a1,t0),p11=sidePt(a1,t1),p01=sidePt(a0,t1);
          f.quad(tileMat,[p00,p10,p11,p01],null,v(sx,.6,0));
          const off=v(0,-.11,0);
          f.quad(m.timberDark,[p00.clone().add(off),p01.clone().add(off),p11.clone().add(off),p10.clone().add(off)],null,v(0,-1,0));
        }
        if(kind==="xieshan"){
          const gx=sx*rl,gy=eaveY+rise*(hipStart**1.38),gd=hd*(1-hipStart);
          f.quad(m.plaster,[v(gx,gy,-gd),v(gx,gy,gd),v(gx,ridgeY,0)],null,v(sx,0,0));
          // Subtle sculpted grey-plaster gable relief boss inside white mountain flower (山花, 35.jpg/08.jpg)
          if(!far)f.box(m.tileRidge,gx+sx*.04,mix(gy,ridgeY,.42),0,.08,(ridgeY-gy)*.34,gd*.62);
          f.beam(m.tileRidge,v(gx,gy,-gd),v(gx,ridgeY+.08,0),.18,.20);
          f.beam(m.tileRidge,v(gx,gy,gd),v(gx,ridgeY+.08,0),.18,.20);
        }
        for(const sz of [-1,1]){
          const segs=5;
          for(let k=0;k<segs;k++){
            const t0=hipStart*k/segs,t1=hipStart*(k+1)/segs;
            const a=slopePt(uEnd,t0,sz).add(v(0,.09,0));
            const b=slopePt(uEnd,t1,sz).add(v(0,.09,0));
            f.beam(m.tileRidge,a,b,.15,.19);
          }
        }
      }
    }

    if(rl>.1){
      if(yamenRidge&&!far){
        // Close mode replaces main ridge with Blender kwcParkYamenRidge!
      }else{
        f.beam(m.tileRidge,v(-rl,ridgeY+.10,0),v(rl,ridgeY+.10,0),.24,.30);
        if(yamenRidge){
          f.box(m.tileRidge,-rl-.15,ridgeY+.36,0,.35,.44,.22);
          f.box(m.tileRidge,rl+.15,ridgeY+.36,0,.35,.44,.22);
        }
      }
    }
    if(finialScale>0){
      const fp=f.toW(0,ridgeY+.08,0);
      if(far)col(arch,m.tileRidge,fp.x,fp.y+.65*finialScale,fp.z,.16*finialScale,1.3*finialScale);
      else closeQueue.finials.push({x:fp.x,y:fp.y,z:fp.z,scale:finialScale});
    }
  }

  // Genuine pierced circular Moon Gate garden wall (月洞門白粉牆, 29.jpg/41.jpg/47.jpg)
  function moonGateWall(x,y,z,yaw,len,h,gateOffset=0,gateR=1.22,stepped=false,winMode="both"){
    const f=localFrame(arch,x,y,z,yaw);
    const hl=len*.5,gx=gateOffset,th=.44;
    const leftEnd=gx-gateR,rightStart=gx+gateR;
    if(leftEnd>-hl+.1){
      const lw=leftEnd-(-hl),lx=(-hl+leftEnd)*.5;
      f.box(m.graniteDark,lx,.22,0,lw,.44,th+.06);
      f.box(m.plaster,lx,h*.5+.1,0,lw,h-.2,th);
      f.box(m.tile,lx,h+.16,0,lw+.12,.22,th+.36);
      f.box(m.tileRidge,lx,h+.30,0,lw+.14,.12,.24);
    }
    if(hl>rightStart+.1){
      const rw=hl-rightStart,rx=(rightStart+hl)*.5;
      f.box(m.graniteDark,rx,.22,0,rw,.44,th+.06);
      f.box(m.plaster,rx,h*.5+.1,0,rw,h-.2,th);
      f.box(m.tile,rx,h+.16,0,rw+.12,.22,th+.36);
      f.box(m.tileRidge,rx,h+.30,0,rw+.14,.12,.24);
    }
    const cy=gateR+.06,topH=stepped?h+2.35:h;
    const archSegs=far?10:20;
    const gBayW=gateR*2+.16;
    for(const faceZ of [-th*.5,th*.5]){
      const norm=v(0,0,faceZ>0?1:-1);
      for(let i=0;i<archSegs;i++){
        const a0=i/archSegs*TAU,a1=(i+1)/archSegs*TAU;
        const p0=v(gx+Math.cos(a0)*gateR,cy+Math.sin(a0)*gateR,faceZ);
        const p1=v(gx+Math.cos(a1)*gateR,cy+Math.sin(a1)*gateR,faceZ);
        if(p0.y<.04&&p1.y<.04)continue;
        const ox0=clamp(gx+Math.cos(a0)*gateR*2.2,gx-gBayW*.5,gx+gBayW*.5);
        const oy0=clamp(cy+Math.sin(a0)*gateR*2.2,0,topH);
        const ox1=clamp(gx+Math.cos(a1)*gateR*2.2,gx-gBayW*.5,gx+gBayW*.5);
        const oy1=clamp(cy+Math.sin(a1)*gateR*2.2,0,topH);
        f.quad(m.plaster,[p0,p1,v(ox1,oy1,faceZ),v(ox0,oy0,faceZ)],null,norm);
      }
    }
    for(let i=0;i<archSegs;i++){
      const a0=i/archSegs*TAU,a1=(i+1)/archSegs*TAU;
      const y0a=cy+Math.sin(a0)*gateR,y1a=cy+Math.sin(a1)*gateR;
      if(y0a<.02&&y1a<.02)continue;
      const p0a=v(gx+Math.cos(a0)*gateR,Math.max(0,y0a),-th*.5);
      const p1a=v(gx+Math.cos(a1)*gateR,Math.max(0,y1a),-th*.5);
      const p1b=v(gx+Math.cos(a1)*gateR,Math.max(0,y1a),th*.5);
      const p0b=v(gx+Math.cos(a0)*gateR,Math.max(0,y0a),th*.5);
      f.quad(m.graniteDark,[p0a,p1a,p1b,p0b],null,v(-Math.cos((a0+a1)*.5),-Math.sin((a0+a1)*.5),0));
    }
    const archTop=cy+gateR;
    if(topH>archTop+.05)f.box(m.plaster,gx,(archTop+topH)*.5,0,gBayW,topH-archTop+.08,th);
    if(stepped){
      // Authentic 3-tier Jiangnan stepped horse-head wall with moulded brick cornice & barrel-tile eaves (29.jpg/47.jpg!)
      f.box(m.plaster,gx,h+1.18,0,gBayW+2.10,2.36,th+.04);
      f.box(m.graniteDark,gx,topH+.06,0,gBayW+2.36,.20,th+.28);
      f.box(m.tile,gx,topH+.26,0,gBayW+2.64,.26,th+.64);
      f.box(m.tileRidge,gx,topH+.46,0,gBayW+2.54,.22,.34);
      for(const s of [-1,1]){
        const swx=gx+s*(gBayW*.5+1.84);
        f.box(m.plaster,swx,h+.66,0,1.68,1.34,th+.02);
        f.box(m.graniteDark,swx,h+1.34,0,1.92,.18,th+.24);
        f.box(m.tile,swx,h+1.52,0,2.14,.24,th+.56);
        f.box(m.tileRidge,swx,h+1.70,0,2.04,.16,.28);
      }
    }else{
      f.box(m.tile,gx,topH+.16,0,gBayW+.2,.22,th+.36);
      f.box(m.tileRidge,gx,topH+.30,0,gBayW+.2,.12,.24);
    }
    if(!far&&winMode!=="none"){
      const wList=winMode==="right"?[gx+gateR+3.6]:(winMode==="left"?[gx-gateR-3.6]:[gx-gateR-2.8,gx+gateR+2.8]);
      for(const wx of wList){
        if(wx>-hl+1.1&&wx<hl-1.1){
          // Traditional Chinese carved lattice leak window (花窗, 47.jpg/41.jpg)
          f.box(m.graniteDark,wx,1.82,0,1.18,1.18,th+.06);
          f.box(m.doorShadow,wx,1.82,0,.96,.96,th+.08);
          for(let k=-1;k<=1;k++){
            f.box(m.granite,wx+k*.26,1.82,0,.05,.94,th+.10);
            f.box(m.granite,wx,1.82+k*.26,0,.94,.05,th+.10);
          }
          f.box(m.granite,wx,1.82,0,.58,.58,th+.09,PI*.25);
        }
      }
    }
    return f;
  }

  function gardenWallLine(pts,h=2.75,baseOff=0,plasterWall=true){
    for(let i=0;i<pts.length-1;i++){
      const [ax,az]=pts[i],[bx,bz]=pts[i+1];
      const len=Math.hypot(bx-ax,bz-az);
      if(len<.3)continue;
      const yaw=Math.atan2(bx-ax,bz-az)-PI*.5;
      const mx=(ax+bx)*.5,mz=(az+bz)*.5,y0=groundY(mx,mz)+baseOff;
      const f=localFrame(arch,mx,y0,mz,yaw);
      f.box(m.graniteDark,0,.22,0,len+.08,.44,.42);
      f.box(plasterWall?m.plaster:m.qingBrickDark,0,h*.5+.1,0,len+.04,h-.2,.36);
      f.box(m.tile,0,h+.14,0,len+.24,.20,.68);
      f.box(m.tileRidge,0,h+.28,0,len+.24,.12,.22);
    }
  }

  // Covered Jiangnan Zigzag Corridor (曲廊, 25.jpg/08.jpg/31.jpg) with 美人靠 parapet & pierced 掛落!
  function coveredCorridor(pts,yFn,width=2.6,colH=2.95,wallSide=1){
    for(let i=0;i<pts.length-1;i++){
      const [ax,az]=pts[i],[bx,bz]=pts[i+1];
      const len=Math.hypot(bx-ax,bz-az);
      if(len<.5)continue;
      const yaw=Math.atan2(bx-ax,bz-az)-PI*.5;
      const mx=(ax+bx)*.5,mz=(az+bz)*.5,y0=typeof yFn==="number"?yFn:yFn(mx,mz);
      const f=localFrame(arch,mx,y0,mz,yaw);
      f.box(m.pavingDark,0,.08,0,len+.12,.16,width+.24);
      if(wallSide!==0){
        // Outer whitewashed wall + low inner 美人靠 bench parapet with granite coping (25.jpg!)
        f.box(m.plaster,0,colH*.52,wallSide*(width*.48),len+.06,colH,.26);
        f.box(m.plaster,0,.38,-wallSide*(width*.47),len+.06,.64,.24);
        f.box(m.graniteLight,0,.72,-wallSide*(width*.47),len+.10,.08,.34);
        f.box(m.timberRed,0,colH-.14,-wallSide*(width*.46),len+.12,.22,.16);
        addFret(f,m.fretRed,0,colH-.46,-wallSide*(width*.46),len-.1,.42);
      }
      const nCols=Math.max(2,Math.round(len/3.2));
      for(let k=0;k<=nCols;k++){
        const cx=mix(-len*.48,len*.48,k/nCols);
        for(const s of (wallSide===0?[-1,1]:[-wallSide])){
          f.col(m.whiteStone,cx,.14,s*(width*.46),.16,.24);
          f.col(m.timberRed,cx,colH*.5+.12,s*(width*.46),.11,colH);
        }
      }
      const rw=width+1.25,rH=1.05;
      for(const sz of [-1,1]){
        f.quad(m.tile,[
          v(-len*.52,colH-.05,sz*rw*.5),v(len*.52,colH-.05,sz*rw*.5),
          v(len*.52,colH+rH,0),v(-len*.52,colH+rH,0)
        ],null,UP);
        // Dark timber roof soffit underside so covered corridors NEVER show sky when looking up inside (25.jpg!)
        if(!far){
          f.quad(m.timberDark,[
            v(-len*.52,colH-.08,sz*rw*.48),v(len*.52,colH-.08,sz*rw*.48),
            v(len*.52,colH+rH-.04,0),v(-len*.52,colH+rH-.04,0)
          ],null,v(0,-1,0));
        }
      }
      f.beam(m.tileRidge,v(-len*.52,colH+rH+.08,0),v(len*.52,colH+rH+.08,0),.18,.22);
    }
  }

  // Carved Hong Kong granite balustrade (石欄杆, 34.jpg/35.jpg)
  function stoneBalustrade(x0,z0,x1,z1,y,h=.88){
    const len=Math.hypot(x1-x0,z1-z0);
    if(len<.25)return;
    const yaw=Math.atan2(x1-x0,z1-z0)-PI*.5;
    const f=localFrame(arch,(x0+x1)*.5,y,(z0+z1)*.5,yaw);
    f.box(m.graniteLight,0,h,0,len+.08,.11,.16);
    f.box(m.granite,0,.14,0,len,.20,.18);
    const n=Math.max(2,Math.round(len/1.55));
    for(let i=0;i<=n;i++){
      const px=mix(-len*.5,len*.5,i/n);
      f.box(m.graniteLight,px,h*.52,0,.17,h+.18,.18);
      if(!far){
        // Carved lotus-bud stone finial atop each balustrade post (蓮花望柱, 35.jpg!)
        f.box(m.whiteStone,px,h+.13,0,.20,.08,.20);
        f.box(m.whiteStone,px,h+.24,0,.13,.14,.13,PI*.25);
        f.box(m.whiteStone,px,h+.33,0,.08,.07,.08,PI*.25);
      }
      // Recessed carved balustrade panel with subtle shadow reveal between posts (35.jpg!)
      if(i<n){
        const mx=mix(-len*.5,len*.5,(i+.5)/n),bw=len/n-.22;
        if(bw>.2){
          f.box(m.granite,mx,h*.52,0,bw,.44,.07);
          if(!far)f.box(m.graniteDark,mx,h*.52,0,bw*.72,.26,.09);
        }
      }
    }
  }

  // =========================================================================
  // 3. CENTERPIECE: 1847 FORMER YAMEN BUILDING (前九龍寨城衙門, 04.jpg-07.jpg, 12.jpg, 19.jpg)
  // =========================================================================
  {
    // --- A. YAMEN FRONT HALL (前殿, z: 14.6..21.6, floor Y = 2.65 m) ---
    const fFront=localFrame(arch,20.05,Y_YAMEN_1,18.1,0);
    fFront.box(m.granite,0,-.26,0,13.3,.52,7.15);
    fFront.box(m.courtyardFloor,0,-.02,0,13.45,.08,7.25);
    for(let s=0;s<4;s++)fFront.box(m.granite,0,-.06-s*.125,3.72+s*.36,3.4,.13,.38);
    // Accessible brushed stainless-steel entrance ramp & tubular handrails flanking steps (06.jpg/07.jpg/21.jpg!)
    if(!far){
      fFront.beam(m.steel,v(1.05,-.02,3.55),v(1.05,-.48,5.25),.05,1.05);
      for(const rx of [.55,1.55]){
        fFront.beam(m.steel,v(rx,.78,3.55),v(rx,.34,5.25),.035,.035);
        fFront.col(m.steel,rx,.38,3.62,.024,.82);
        fFront.col(m.steel,rx,.14,4.45,.024,.82);
        fFront.col(m.steel,rx,-.08,5.22,.024,.82);
      }
      for(const sx of [-1,1]){
        fFront.col(m.steel,sx*3.22,.46,3.26,.022,.90);
        fFront.col(m.steel,sx*5.75,.46,3.26,.022,.90);
        fFront.beam(m.steel,v(sx*3.22,.82,3.26),v(sx*5.75,.82,3.26),.026,.026);
      }
    }

    // Unified ultra-dark charcoal water-ground Cantonese brick walls on front & gable flanks (04.jpg/06.jpg!)
    for(const sx of [-1,1]){
      fFront.box(m.qingBrick,sx*6.38,2.15,0,.38,4.30,7.08);
      fFront.box(m.tileRidge,sx*6.46,4.15,3.45,.24,.44,.22);
    }
    // Recessed water-ground grey-brick front entrance wall (凹斗門廊 at z = +1.72, 06.jpg!)
    fFront.box(m.qingBrick,-3.72,2.15,1.72,5.08,4.30,.36);
    fFront.box(m.qingBrick,3.72,2.15,1.72,5.08,4.30,.36);
    fFront.box(m.qingBrick,0,3.68,1.72,2.60,1.24,.36);
    // Double-sided warm buff Hong Kong granite doorway surround, lintel & door-pillow stones (05.jpg/06.jpg!)
    for(const sx of [-1,1]){
      fFront.box(m.graniteLight,sx*1.28,1.52,1.72,.28,3.04,.58);
      fFront.box(m.granite,sx*1.24,.26,1.98,.34,.52,.28);
    }
    fFront.box(m.graniteLight,0,3.06,1.72,2.86,.40,.60);
    // Recessed dark timber inner doorframe jambs & exposed pitched ceiling rafters/purlins (05.jpg/14.jpg!)
    fFront.box(m.timberDark,-1.13,1.46,1.72,.08,2.92,.54);
    fFront.box(m.timberDark,1.13,1.46,1.72,.08,2.92,.54);
    if(!far){
      for(const pz of [-2.8,-2.0,-1.2,-.4,.4,1.2])fFront.box(m.timberDark,0,3.55,pz,2.9,.14,.14);
      for(let rx=-1.1;rx<=1.15;rx+=.26)fFront.box(m.timberWarm,rx,3.68,-.8,.06,.08,4.6);
      for(const pz of [2.15,2.75,3.22])fFront.box(m.timberDark,0,3.88,pz,5.4,.14,.14);
      for(let rx=-2.4;rx<=2.45;rx+=.32)fFront.box(m.timber,rx,4.00,2.58,.06,.08,1.85);
    }
    // Open rear wall of Front Hall with matching warm granite inner doorframe leading into Front Courtyard (05.jpg!)
    fFront.box(m.qingBrickDark,-3.85,2.15,-3.35,4.82,4.30,.32);
    fFront.box(m.qingBrickDark,3.85,2.15,-3.35,4.82,4.30,.32);
    fFront.box(m.qingBrickDark,0,3.68,-3.35,2.90,1.24,.32);
    for(const sx of [-1,1])fFront.box(m.graniteLight,sx*1.36,1.52,-3.35,.22,3.04,.40);
    fFront.box(m.graniteLight,0,3.06,-3.35,2.94,.32,.40);

    // TWO signature square warm-buff granite porch pillars with stepped moulded collars & timber brackets (06.jpg!)
    for(const sx of [-1,1]){
      const px=sx*2.65,pz=3.26;
      fFront.box(m.granite,px,.18,pz,.58,.36,.58);
      fFront.box(m.graniteLight,px,.44,pz,.50,.16,.50);
      fFront.box(m.granite,px,.56,pz,.44,.10,.44);
      fFront.box(m.graniteLight,px,2.38,pz,.36,3.52,.36);
      fFront.box(m.timberDark,px,3.78,2.52,.22,.28,1.65);
      fFront.box(m.timberDark,px,3.52,2.98,.20,.26,.46);
      fFront.box(m.timberDark,sx*4.52,3.45,2.58,3.4,.14,.14);
    }
    // Stepped 3D glazed turquoise-green & cobalt Cantonese scroll frieze + drip-tile lip (06.jpg/16.jpg!)
    fFront.box(m.timberDark,0,4.18,3.46,12.8,.22,.22);
    fFront.box(m.frieze,0,4.04,3.58,12.85,.36,.10);
    fFront.box(m.tile,0,4.24,3.62,13.0,.10,.26);
    for(const lx of [-5.4,-4.6,-3.8,-3.1,3.1,3.8,4.6,5.4]){
      const wp=fFront.toW(lx,3.12,2.60);
      closeQueue.redLanterns.push({x:wp.x,y:wp.y,z:wp.z,r:.22,h:.26});
    }
    // Authentic low-slung Qing Yamen roof pitch (rise 1.68 m matching 07.jpg/10.jpg!)
    jiangnanRoof(fFront,13.4,7.6,4.22,1.68,{kind:"yingshan",flare:.22,yamenRidge:true,tileMat:m.tileYamen});

    // Verified permanent inscriptions from 06.jpg & 16.jpg (compact ALMSHOUSE on warm buff granite & legible mahogany couplets!)
    closeQueue.plaques.push({
      x:20.05,y:Y_YAMEN_1+3.06,z:18.1+2.03,yaw:0,w:2.28,h:.34,
      text:"ALMSHOUSE",vertical:false,reverse:false,bg:"#c4bba4",ink:"#1c1f22",latin:true
    });
    closeQueue.plaques.push({
      x:20.05+1.66,y:Y_YAMEN_1+1.78,z:18.1+1.94,yaw:0,w:.38,h:2.55,
      text:"西母不能臣域外龍兒幽恨敢隨孤夢去",vertical:true,reverse:false,bg:"#5e2f24",ink:"#dfd2b8"
    });
    closeQueue.plaques.push({
      x:20.05-1.66,y:Y_YAMEN_1+1.78,z:18.1+1.94,yaw:0,w:.38,h:2.55,
      text:"離人應已老村中燕子多情還覓故城來",vertical:true,reverse:false,bg:"#5e2f24",ink:"#dfd2b8"
    });
    // Red guided-tour notice box with dark-green glazed-tile pitched mini-roof (06.jpg: 導賞團 寨城公園)
    fFront.box(m.graniteDark,2.38,.45,2.08,.06,.90,.06);
    fFront.box(m.lanternRed,2.38,1.12,2.08,.56,.78,.10);
    fFront.box(m.curtainGreen,2.38,1.56,2.08,.70,.12,.26);
    fFront.box(m.curtainGreen,2.38,1.66,2.08,.56,.12,.16);
    if(!far){
      const gt=fFront.toW(2.47,1.12,2.14),gt2=fFront.toW(2.28,1.12,2.14);
      closeQueue.plaques.push({x:gt.x,y:gt.y,z:gt.z,yaw:0,w:.16,h:.56,text:"導賞團",vertical:true,reverse:false,bg:"#b8271f",ink:"#f0ead8",stone:true});
      closeQueue.plaques.push({x:gt2.x,y:gt2.y,z:gt2.z,yaw:0,w:.16,h:.56,text:"寨城公園",vertical:true,reverse:false,bg:"#b8271f",ink:"#f0ead8",stone:true});
    }

    // TWO 1802 Qing Coastal Defense Cannons — SYMMETRICALLY splayed outward ~68 deg (WSW & ESE, matching 04.jpg/10.jpg/17.jpg!)
    for(const [cx,yawC] of [[13.4,-1.18],[26.8,1.18]]){
      const cz=24.6;
      const fC=localFrame(arch,cx,Y_YAMEN_FORE,cz,yawC);
      fC.box(m.graniteLight,0,.12,0,1.48,.24,2.36);
      closeQueue.contacts.push({x:cx,y:Y_YAMEN_FORE+.03,z:cz,w:2.2,d:3.0,op:.46});
      for(const sx of [-.39,.39]){
        fC.box(m.timberDark,sx,.60,-.58,.14,.74,.14);
        fC.box(m.timberDark,sx,.68,.54,.14,.88,.14);
        fC.box(m.timberDark,sx,.32,0,.14,.14,1.38);
        fC.beam(m.timberDark,v(sx,.92,-.62),v(sx,1.06,.60),.15,.18);
        fC.beam(m.timberDark,v(sx,.34,-.56),v(sx,.98,.52),.11,.11);
        if(!far){
          for(const [bx,by] of [[-.58,.42],[-.58,.80],[.54,.42],[.54,.92]]){
            fC.box(m.darkMetal,sx+(sx>0?.08:-.08),by,bx,.02,.05,.05);
          }
        }
      }
      fC.box(m.timberDark,0,.34,-.58,.88,.14,.14);
      fC.box(m.timberDark,0,.34,.54,.88,.14,.14);
      fC.box(m.timberDark,0,.94,-.06,.88,.16,.28);
      if(!far)fC.box(m.bronze,0,.64,.56,.34,.18,.03);
      if(far)fC.beam(m.cannonIron,v(0,1.16,-.95),v(0,1.18,1.15),.30,.30,cyl);
    }

    // --- B. FRONT COURTYARD & SIDE WINGS (前院與東西廂房, 05.jpg/15.jpg!) ---
    box(arch,m.courtyardFloor,20.3,Y_YAMEN_1-.08,12.6,12.8,.22,5.4);
    for(let s=0;s<4;s++)box(arch,m.granite,20.3,Y_YAMEN_1+.06+s*.125,12.1-s*.36,11.6,.14,.44);
    box(arch,m.courtyardFloor,20.3,Y_YAMEN_2-.06,6.0,12.6,.16,10.8);
    box(arch,m.granite,20.3,Y_YAMEN_2+.02,6.0,1.65,.04,10.5);

    // West Wing (outer body matches unified charcoal brick; inner east courtyard wall is dusty blue-grey Cantonese brick, 05.jpg/15.jpg!)
    const fFW=localFrame(arch,14.15,Y_YAMEN_1,8.25,0);
    fFW.box(m.qingBrickDark,0,2.25,0,5.6,4.50,12.6);
    fFW.box(m.qingBrickCourtyard,2.80,2.25,0,.06,4.46,12.56);
    if(!far){
      for(const dz of [-3.6,-.4,2.8]){
        fFW.box(m.timberDark,2.81,1.35,dz,.08,2.22,1.16);
        fFW.box(m.doorShadow,2.84,1.32,dz,.04,2.04,.94);
        fFW.box(m.timberDark,2.81,3.30,dz,.08,1.18,.96);
        fFW.box(m.doorShadow,2.84,3.30,dz,.04,1.02,.80);
        for(let b=-2;b<=2;b++)fFW.box(m.timberWarm,2.86,3.30,dz+b*.15,.03,1.00,.035);
      }
      // Lingnan black-and-white plaster gable scroll ornament (灰塑草尾飾, 15.jpg!)
      fFW.box(m.plaster,2.82,4.45,-5.8,.12,.38,.95);
      fFW.box(m.qingBrick,2.85,4.45,-5.8,.06,.20,.72);
    }
    jiangnanRoof(localFrame(arch,14.15,Y_YAMEN_1,8.25,PI*.5),12.8,6.4,4.52,1.38,{kind:"yingshan",flare:.14,tileMat:m.tileYamen});

    // East Wing (smooth weathered whitewashed lime plaster courtyard wall + brick south quoin, 05.jpg/15.jpg!)
    const fFE=localFrame(arch,26.5,Y_YAMEN_1,8.25,0);
    fFE.box(m.qingBrickDark,0,2.25,0,5.6,4.50,12.6);
    fFE.box(m.plaster,-2.81,2.20,-.3,.08,4.35,11.2);
    if(!far){
      for(const dz of [-3.4,1.4]){
        fFE.box(m.granite,-2.83,1.45,dz,.08,2.28,1.26);
        fFE.box(m.doorShadow,-2.86,1.42,dz,.04,2.12,1.04);
      }
      for(const dz of [-1.2,3.4]){
        fFE.box(m.timberDark,-2.83,1.78,dz,.08,1.10,.68);
        fFE.box(m.doorShadow,-2.86,1.78,dz,.04,.94,.54);
        for(let b=-1;b<=1;b++)fFE.box(m.timberWarm,-2.87,1.78,dz+b*.16,.03,.92,.03);
      }
      fFE.box(m.plaster,-2.82,4.45,-5.8,.12,.38,.95);
      fFE.box(m.qingBrick,-2.85,4.45,-5.8,.06,.20,.72);
    }
    jiangnanRoof(localFrame(arch,26.5,Y_YAMEN_1,8.25,PI*.5),12.8,6.4,4.52,1.38,{kind:"yingshan",flare:.14,tileMat:m.tileYamen});

    // --- C. YAMEN MIDDLE HALL (中進大堂, 05.jpg/12.jpg/13.jpg/15.jpg!) ---
    const fMid=localFrame(arch,20.34,Y_YAMEN_2,-2.69,0);
    fMid.box(m.granite,0,-.18,0,14.4,.36,7.6);
    fMid.box(m.courtyardFloor,0,.01,0,14.1,.04,7.3);
    for(const sx of [-1,1])fMid.box(m.qingBrickDark,sx*6.95,2.30,0,.38,4.60,7.5);
    for(const cx of [-5.2,-2.4,2.4,5.2]){
      fMid.col(m.granite,cx,.16,3.35,.22,.30);
      fMid.col(m.timberDark,cx,2.15,3.35,.15,3.85);
    }
    fMid.box(m.timberDark,0,4.18,3.38,14.1,.28,.24);
    fMid.box(m.frieze,0,4.08,3.52,14.0,.28,.08);
    if(!far){
      for(const bx of [-5.2,-2.4,2.4,5.2])fMid.box(m.timberDark,bx,4.08,0,.22,.26,6.8);
      for(const pz of [-2.8,-1.8,-.8,.2,1.2,2.2,3.0])fMid.box(m.timberDark,0,4.35,pz,13.6,.14,.14);
      for(let rx=-6.2;rx<=6.25;rx+=.44)fMid.box(m.timberWarm,rx,4.48,0,.06,.08,7.0);
    }
    // 4-leaf DOUBLE-SIDED ALPHA-CUTOUT CARVED REDWOOD SCREEN DOORS (透雕屏門, visible front 12.jpg & rear 13.jpg!)
    if(far){
      fMid.box(m.timberRed,0,1.95,1.15,5.15,3.85,.18);
    }else if(m.yamenScreen){
      for(const sx of [-1,1])fMid.box(m.timberDark,sx*2.62,1.95,1.15,.16,3.90,.24);
      fMid.box(m.timberDark,0,3.92,1.15,5.4,.16,.24);
      const sc=mesh(arch,m.yamenScreen,new T.PlaneGeometry(5.12,3.82),false);
      sc.position.copy(fMid.toW(0,1.95,1.15));
      for(const sx of [-1,1])fMid.box(m.qingBrickDark,sx*4.85,2.15,1.15,4.15,4.2,.30);
    }
    // ALL 12 round ribbed red silk lanterns along Middle Hall front eave (3 left + 6 center + 3 right, 15.jpg!)
    for(const lx of [-5.65,-4.75,-3.85,-2.10,-1.26,-.42,.42,1.26,2.10,3.85,4.75,5.65]){
      const wp=fMid.toW(lx,3.42,3.34);
      closeQueue.redLanterns.push({x:wp.x,y:wp.y,z:wp.z,r:.22,h:.26});
    }
    fMid.box(m.qingBrickDark,-4.65,2.25,-3.55,4.5,4.5,.42);
    fMid.box(m.qingBrickDark,4.65,2.25,-3.55,4.5,4.5,.42);
    fMid.box(m.qingBrickDark,0,4.05,-3.55,5.0,.90,.42);
    if(!far){
      fMid.box(m.timberDark,0,3.55,-3.56,4.85,.34,.14);
      fMid.box(m.granite,0,.04,-3.85,4.9,.08,.45);
      fMid.box(m.grate,0,.02,-4.35,5.2,.04,.28);
    }
    jiangnanRoof(fMid,14.8,8.4,4.52,1.88,{kind:"yingshan",flare:.24,yamenRidge:true,tileMat:m.tileYamen});

    // --- D. REAR COURTYARD, REAR WINGS & REAR HALL (後院與後進, 19.jpg/20.jpg!) ---
    box(arch,m.courtyardFloor,20.4,Y_YAMEN_3-.08,-12.6,6.4,.18,12.5);
    for(const [wx,s] of [[15.85,-1],[24.95,1]]){
      const fRW=localFrame(arch,wx,Y_YAMEN_3,-12.57,0);
      fRW.box(m.qingBrickDark,0,1.95,0,3.8,3.90,12.3);
      if(!far){
        fRW.box(m.timberDark,-s*1.91,1.30,3.2,.10,2.45,1.45);
        fRW.box(s>0?m.curtainGreen:m.doorShadow,-s*1.95,1.28,3.2,.06,2.28,1.26);
        fRW.box(m.timberDark,-s*1.91,1.30,-3.2,.10,2.45,1.28);
        fRW.box(m.doorShadow,-s*1.95,1.28,-3.2,.06,2.28,1.08);
        for(const dz of [-.2,-4.8]){
          fRW.box(m.timberDark,-s*1.91,1.72,dz,.10,1.36,1.04);
          fRW.box(m.doorShadow,-s*1.94,1.72,dz,.05,1.18,.88);
          for(let b=-2;b<=2;b++)fRW.box(m.timber,-s*1.96,1.72,dz+b*.17,.03,1.16,.04);
        }
      }
      jiangnanRoof(localFrame(arch,wx,Y_YAMEN_3,-12.57,PI*.5),12.6,4.4,3.92,1.12,{kind:"yingshan",flare:.12,tileMat:m.tileYamen});
    }
    const fRear=localFrame(arch,20.39,Y_YAMEN_3,-22.59,0);
    fRear.box(m.granite,0,-.15,0,13.1,.30,7.8);
    fRear.box(m.qingBrickDark,0,2.15,0,12.9,4.30,7.6);
    fRear.box(m.doorShadow,0,1.35,3.82,2.15,2.55,.10);
    if(!far){
      for(let b=0;b<10;b++)fRear.box(m.timberWarm,0,.30+b*.23,3.87,2.04,.06,.06);
      fRear.box(m.granite,0,2.68,3.84,2.45,.18,.16);
    }
    jiangnanRoof(fRear,13.4,8.2,4.30,1.68,{kind:"yingshan",flare:.22,yamenRidge:true,tileMat:m.tileYamen});
  }

  // =========================================================================
  // 4. SOUTH GATE PLAZA: EXHIBITION SPIRIT WALL, 1:200 BRONZE MODEL & SOUTH GATE REMNANTS
  // =========================================================================
  {
    // --- A. Tile-Coped Stone Exhibition Spirit Wall with Authentic 2-Tier Clay Barrel-Tile Eave Roof (33.jpg/36.jpg/48.jpg) ---
    const fStele=localFrame(arch,19.6,Y_PLAZA,51.7,-.06);
    fStele.box(m.graniteDark,0,.18,0,7.5,.36,1.42);
    fStele.box(m.granite,0,1.72,0,7.15,2.76,.90);
    // Moulded stepped granite cornice supporting pitched 2-tier clay barrel-tile eave roof (36.jpg/48.jpg!)
    fStele.box(m.graniteDark,0,3.16,0,7.42,.18,1.12);
    fStele.box(m.granite,0,3.30,0,7.62,.14,1.28);
    jiangnanRoof(fStele,7.92,2.05,3.36,.58,{kind:"yingshan",flare:.06});
    if(!far){
      for(const sx of [-1,1]){
        fStele.box(m.graniteDark,sx*3.05,1.68,.46,.82,2.06,.06);
        fStele.box(m.tileRidge,sx*3.82,3.96,0,.32,.26,.38);
      }
      // Vertical fluted old-stone plinth ribs on north cutaway face (48.jpg!)
      for(let k=-14;k<=14;k++)fStele.box(m.graniteDark,k*.24,.50,-.47,.09,.88,.07);
    }
    // Lowered rustic stone-bordered flowerbed on south face so ALL stele characters including "記" are 100% unobstructed (33.jpg/36.jpg!)
    fStele.box(m.graniteDark,0,.15,.98,6.6,.30,1.06);
    fStele.box(m.soil,0,.28,.98,6.2,.08,.86);
    closeQueue.contacts.push({x:19.6,y:Y_PLAZA+.03,z:51.7,w:8.2,d:3.2,op:.42});

    // --- B. Authentic 45-Deg Sloped-Wing Granite Pedestal for 1:200 Cast Bronze Walled City Model (43.jpg/48.jpg!) ---
    const fMod=localFrame(arch,19.74,Y_PLAZA,48.50,-.06);
    fMod.box(m.graniteDark,0,.44,0,2.72,.88,1.88);
    fMod.box(m.granite,0,.92,0,2.84,.12,1.98);
    // Outward 45-degree flared granite side wings + angled dark bronze explanatory plates (48.jpg!)
    for(const sx of [-1,1]){
      const wing=mesh(arch,m.granite,new T.BoxGeometry(.22,.62,2.06));
      const wp=fMod.toW(sx*1.46,1.12,.06);
      wing.position.copy(wp);wing.rotation.set(0,-.06,-sx*.68,"YXZ");
      const plate=mesh(arch,m.darkMetal,new T.BoxGeometry(.16,.04,1.52));
      const pp=fMod.toW(sx*1.58,1.34,.06);
      plate.position.copy(pp);plate.rotation.set(0,-.06,-sx*.68,"YXZ");
    }
    // Two dark-charcoal rectangular planter tubs on north side (48.jpg!)
    if(!far){
      fMod.box(m.darkMetal,-.86,.24,-1.82,1.55,.46,.52);
      fMod.box(m.darkMetal,.86,.24,-1.82,1.55,.46,.52);
    }
    closeQueue.contacts.push({x:19.74,y:Y_PLAZA+.03,z:48.50,w:3.8,d:2.9,op:.45});
    if(far)fMod.box(m.bronze,0,1.14,0,1.65,.26,1.16);

    // --- C. Excavated Sunken South Gate Remnants (南門懷古, 44.jpg!) ---
    const fRuins=localFrame(arch,44.75,Y_RUINS,53.50,.08);
    const rw=11.7,rd=12.0,pitH=Y_PLAZA-Y_RUINS;
    fRuins.box(m.moss,0,-.04,0,rw-.2,.08,rd-.2);
    // 4 mossy antique grey-brick walls topped with rough-hewn weathered dark granite coping blocks (44.jpg!)
    for(const sz of [-1,1]){
      fRuins.box(m.qingBrickDark,0,pitH*.5,sz*(rd*.5+.18),rw+.7,pitH,.42);
      fRuins.box(m.graniteDark,0,pitH+.08,sz*(rd*.5+.26),rw+1.25,.18,.82);
      fRuins.box(m.qingBrickDark,0,pitH+.19,sz*(rd*.5+.56),rw+1.55,.08,.24);
    }
    for(const sx of [-1,1]){
      fRuins.box(m.qingBrickDark,sx*(rw*.5+.18),pitH*.5,0,.42,pitH,rd+.7);
      fRuins.box(m.graniteDark,sx*(rw*.5+.26),pitH+.08,0,.82,.18,rd+1.25);
      fRuins.box(m.qingBrickDark,sx*(rw*.5+.56),pitH+.19,0,.24,.08,rd+1.55);
    }
    // Organic irregular weathered mossy rubble footings (sculpted Blender boulders + low broken masonry courses, ZERO Minecraft cubes, 44.jpg!)
    if(!far){
      for(const [rx,rz,sx,sy,sz,ry] of [
        [-1.8,-2.1,.52,.42,.48,.4],[1.1,-2.2,.56,.48,.50,1.6],[3.8,-2.0,.46,.38,.44,2.8],
        [-1.4,.25,.50,.40,.46,.9],[1.5,.35,.55,.46,.52,2.1],[3.7,.45,.45,.36,.44,.2],
      ]){
        const wp=fRuins.toW(rx,-.06,rz);
        closeQueue.ruinRocks.push({x:wp.x,y:wp.y,z:wp.z,sx,sy,sz,yaw:.08+ry});
      }
    }else{
      for(const [fx,fz] of [[-1.8,-2.1],[1.1,-2.2],[3.8,-2.0],[-1.4,.25],[1.5,.35],[3.7,.45]]){
        fRuins.box(m.ruinRock,fx,.38,fz,1.15,.76,1.05);
      }
    }
    // Low broken mossy stone connecting wall stubs & ancient stone paving slabs (44.jpg!)
    for(const [fx,fz,fw,fh,fd,fr] of [
      [-.2,-2.15,2.2,.34,.42,.04],[2.5,-2.10,2.0,.30,.38,-.05],
      [-.1,.35,2.1,.32,.40,-.04],[2.6,.42,1.9,.28,.38,.05],
      [-1.65,-.95,.42,.38,2.2,.03],[1.45,-.90,.44,.42,2.3,-.03],[3.95,-.75,.38,.34,2.1,.04],
    ])fRuins.box(m.ruinRock,fx,fh*.5,fz,fw,fh,fd,fr);
    for(let k=0;k<7;k++)fRuins.box(m.graniteDark,0,.03,-2.4+k*.48,2.1,.06,.36);
    for(let s=0;s<6;s++)fRuins.box(m.qingBrickDark,-5.2,.14+s*.22,-4.8+s*.28,.92,.22,.28);
  }

  // =========================================================================
  // 5. KUIXING HALF-PAVILION (魁星半亭), MOON-GATE WALL & GUIBI ROCK (29.jpg/32.jpg/47.jpg)
  // =========================================================================
  {
    // "right" winMode puts the ONLY carved lattice flower window on the north/west-left side (matches BOTH 29.jpg & 47.jpg!)
    const fKWall=moonGateWall(1.42,Y_PLAZA,45.2,PI*.5,19.5,3.25,0,1.24,true,"right");
    // Verbatim east-face carved buff-granite couplets (vermilion calligraphy) & curved green-ink "星魁" fan tablet (29.jpg!)
    for(const [off,txt] of [
      [-2.12,"是知津也願從此源尋流溯平分蘇海韓潮"],
      [2.12,"其猶龍乎卜他年鯉化蛟騰盡洗蠻煙蛋雨"]
    ]){
      fKWall.box(m.graniteLight,off,1.72,.30,.46,3.30,.24);
      fKWall.box(m.granite,off,.12,.30,.56,.24,.32);
      const wp=fKWall.toW(off,1.72,.44);
      closeQueue.plaques.push({
        x:wp.x,y:wp.y,z:wp.z,yaw:PI*.5,w:.38,h:3.05,
        text:txt,vertical:true,reverse:false,bg:"#cfc4ad",ink:"#7d1d18",stone:true
      });
    }
    const fTop=fKWall.toW(0,2.94,.29);
    closeQueue.plaques.push({
      x:fTop.x,y:fTop.y,z:fTop.z,yaw:PI*.5,w:.96,h:.46,
      text:"魁星",vertical:false,reverse:true,bg:"#c4beb0",ink:"#2c4e36",stone:true,fan:true
    });
    // Authentic East-face red-wood railing mini-bridge over dark pebble-mosaic runner & flanking rocks (29.jpg!)
    if(!far){
      fKWall.box(m.pebblePath,0,.04,1.85,1.75,.06,3.4);
      fKWall.box(m.graniteDark,-.92,.06,1.85,.12,.10,3.4);
      fKWall.box(m.graniteDark,.92,.06,1.85,.12,.10,3.4);
      // Red-wood handrail on left (south) side of moon-gate bridge (seen clearly in 29.jpg!)
      fKWall.box(m.timberRed,-.86,.94,1.85,.08,.09,3.1);
      fKWall.box(m.timberRed,-.86,.48,1.85,.06,.06,3.1);
      for(const bz of [.45,1.35,2.25,3.15])fKWall.box(m.timberRed,-.86,.52,bz,.09,1.02,.09);
      // Flanking organic dark garden border boulders & small ceramic planters (29.jpg — ZERO square blocks!)
      for(const [rx,rz,rs] of [[-1.32,1.2,.30],[-1.36,2.1,.26],[1.28,1.3,.32],[1.32,2.2,.25]]){
        const wp=fKWall.toW(rx,.14,rz);
        inst(arch,m.taihuRock,rockGeo,wp.x,wp.y,wp.z,rs*1.3,rs*.75,rs*1.1,rx*2.1);
      }
      for(const sx of [-1.45,1.45])fKWall.col(m.timberWarm,sx,.26,.92,.24,.50);
    }

    // Kuixing Half-Pavilion dark mahogany structure on WEST side of moon-gate wall (47.jpg!)
    // Full double-row pairs of columns on white 美人靠 benches + interior black-lacquered wood couplet boards!
    const fKuix=localFrame(arch,1.22,Y_PLAZA,45.2,0);
    for(const sz of [-1,1]){
      fKuix.box(m.plaster,-1.35,.44,sz*1.85,2.55,.88,.54);
      fKuix.box(m.timberWarm,-1.35,.91,sz*1.85,2.62,.08,.62);
      // Authentic double-pair columns sitting on each bench wall (47.jpg!)
      for(const cx of [-2.42,-1.68,-.65]){
        fKuix.col(m.whiteStone,cx,.98,sz*1.92,.14,.14);
        fKuix.col(m.timber,cx,2.12,sz*1.92,.12,2.40);
        fKuix.col(m.whiteStone,cx,.98,sz*1.38,.14,.14);
        fKuix.col(m.timber,cx,2.12,sz*1.38,.12,2.40);
      }
      fKuix.box(m.timber,-1.28,3.28,sz*1.92,2.55,.24,.18);
      fKuix.box(m.timber,-1.28,3.28,sz*1.38,2.55,.22,.16);
      // Interior dark-lacquered vertical wood couplet boards flanking circular moon gate (47.jpg!)
      if(!far)fKuix.box(m.timberDark,-.05,1.88,sz*1.58,.08,2.20,.30);
    }
    fKuix.box(m.timber,-2.42,3.28,0,.22,.26,4.25);
    addFret(fKuix,m.fretDark,-2.42,2.94,0,3.85,.44,-PI*.5);
    addFret(fKuix,m.fretDark,-1.28,2.94,1.92,2.4,.42);
    addFret(fKuix,m.fretDark,-1.28,2.94,-1.92,2.4,.42);
    if(far){
      fKuix.box(m.tile,-1.25,3.78,0,2.9,.55,5.8);
      fKuix.box(m.tileRidge,-1.25,4.15,0,.30,.32,6.4);
    }

    // Guibi Rock (歸璧石, 32.jpg) set cleanly on its planted rockery mound OFFSET to south-side (-9.2, 51.4)
    // so Kuixing Half-Pavilion moon gate sightline (47.jpg!) stays 100% unobstructed!
    closeQueue.taihuRocks.push({x:-9.2,y:Y_PLAZA-.10,z:51.4,s:.88,yaw:1.4});
    closeQueue.contacts.push({x:-9.2,y:Y_PLAZA+.03,z:51.4,w:3.8,d:3.8,op:.48});
    if(far)inst(arch,m.taihuRock,rockGeo,-9.2,Y_PLAZA+1.9,51.4,.95,1.75,1.25,.2);
  }

  // =========================================================================
  // 6. GARDEN OF FOUR SEASONS (廣蔭庭), CRAPE MYRTLE PATH (紫薇徑), SIX ARTS & BAMBOO PAVILION (46.jpg)
  // =========================================================================
  {
    gardenWallLine([[1.5,43.1],[2.3,27.1],[8.6,27.3],[8.8,18.7],[13.5,18.8]],3.15);
    gardenWallLine([[-10.1,9.3],[-9.3,0.4],[-18.6,-0.4],[-21.7,-0.6]],2.85);
    gardenWallLine([[-18.1,-5.3],[-17.3,-12.5],[-2.8,-11.2],[-2.6,-14.5],[1.5,-14.3],[2.2,-21.7],[13.9,-20.9]],2.85);
    gardenWallLine([[-27.4,-20.4],[-18.5,-16.8],[-12.1,-18.5],[-9.6,-24.0],[13.1,-35.2],[19.5,-42.7]],2.65);

    // Crape Myrtle Path (紫薇徑, 41.jpg!): stepped tile-coped moon-gate wall, carved leak window & ascending granite steps!
    moonGateWall(-5.0,Y_PLAZA,26.7,.04,14.4,3.05,-1.3,1.18,false,"right");
    if(!far){
      const fCM=localFrame(arch,-13.4,Y_PLAZA,28.5,-.18);
      for(let s=0;s<6;s++)fCM.box(m.granite,0,.10+s*.18,-s*.46,2.1,.18,.48);
      fCM.box(m.pebblePath,0,.04,2.8,2.4,.06,5.2);
      fCM.box(m.graniteDark,-1.25,.06,2.8,.14,.10,5.2);
      fCM.box(m.graniteDark,1.25,.06,2.8,.14,.10,5.2);
    }

    // Kwong Yam Square (Garden of Four Seasons) stone penjing stands
    const bonsaiStands=[[-5.5,16.5],[-1.5,16.5],[3.5,16.5],[-5.5,9.5],[3.5,9.5],[-5.5,2.5],[3.5,2.5]];
    bonsaiStands.forEach(([bx,bz],i)=>{
      box(arch,m.granite,bx,Y_PLAZA+.45,bz,1.15,.85,1.15);
      box(arch,m.graniteDark,bx,Y_PLAZA+.92,bz,1.30,.12,1.30);
      closeQueue.contacts.push({x:bx,y:Y_PLAZA+.04,z:bz,w:1.8,d:1.8,op:.38});
      const pot=P.topiary({form:"pot",height:1.35,spread:.92,seed:40+i},detail);
      pot.position.set(bx,Y_PLAZA+.98,bz);
      planting.add(pot);
    });
    // Four Seasons gallery pavilion on north edge
    {
      const fFS=localFrame(arch,-12.24,Y_PLAZA,-3.96,.08);
      fFS.box(m.plaster,0,1.65,-1.1,11.6,3.30,.32);
      for(const cx of [-5.2,-2.6,0,2.6,5.2])fFS.col(m.timber,cx,1.65,1.1,.13,3.25);
      addFret(fFS,m.fretDark,0,2.95,1.1,10.4,.42);
      jiangnanRoof(fFS,12.6,4.2,3.35,1.35,{kind:"xieshan",flare:.28});
    }

    // Bamboo Pavilion (竹桐軒, 46.jpg: EXACT 8 front columns on drum bases, 6 ribbed red lanterns,
    // 3 glass display windows per side wall, sealed eave corners, weathered dark-wood eave board with ZERO unverified text!)
    {
      const fBam=localFrame(arch,-15.3,Y_SIXARTS,16.65,-PI*.5+.08);
      fBam.box(m.graniteDark,0,.22,0,16.2,.44,9.6);
      fBam.box(m.courtyardFloor,0,.46,0,16.4,.08,9.8);
      fBam.box(m.granite,0,.22,5.12,4.8,.28,.68);
      // EXACT 8 espresso round columns across front & rear (4 left + 4 right, 46.jpg!)
      for(const cx of [-7.3,-5.7,-4.1,-2.35,2.35,4.1,5.7,7.3]){
        for(const cz of [-4.2,4.2]){
          fBam.col(m.whiteStone,cx,.60,cz,.22,.24);
          fBam.col(m.timber,cx,2.24,cz,.14,3.34);
        }
      }
      // Left & right whitewashed screen walls each with 3 glass-framed exhibition display windows (46.jpg!)
      for(const sx of [-1,1]){
        fBam.box(m.plaster,sx*4.1,2.10,0,.24,3.16,7.0);
        for(const dz of [-2.2,0,2.2]){
          fBam.box(m.timberDark,sx*4.1,2.18,dz,.29,1.42,1.35);
          fBam.box(m.doorShadow,sx*4.1,2.18,dz,.31,1.22,1.16);
          if(!far)fBam.box(m.exhibitGlass,sx*4.1,2.18,dz,.33,1.20,1.14);
        }
      }
      // Deep timber eave beams + continuous dark-timber upper closure valance sealing BOTH corner sky gaps (46.jpg!)
      fBam.box(m.timber,0,3.84,4.2,15.6,.28,.26);
      fBam.box(m.timber,0,3.84,-4.2,15.6,.28,.26);
      fBam.box(m.timberDark,0,4.08,4.2,16.2,.42,.34);
      fBam.box(m.timberDark,0,4.08,-4.2,16.2,.42,.34);
      fBam.box(m.timberDark,-7.3,4.02,0,.32,.42,8.8);
      fBam.box(m.timberDark,7.3,4.02,0,.32,.42,8.8);
      addFret(fBam,m.fretDark,0,3.48,4.2,14.6,.48);
      addFret(fBam,m.fretDark,0,3.48,-4.2,14.6,.48);
      // Weathered dark grey-brown carved timber eave board in deep shadow (46.jpg — NO bright gold frame, NO unverified text!)
      fBam.box(m.timberDark,0,3.62,4.35,2.25,.66,.10);
      fBam.box(m.timber,0,3.62,4.38,2.08,.52,.06);
      if(!far){
        // EXACT 6 round ribbed red silk lanterns (3 left + 3 right, 46.jpg!)
        for(const lx of [-6.5,-4.9,-3.25,3.25,4.9,6.5]){
          const wp=fBam.toW(lx,3.34,4.38);
          closeQueue.redLanterns.push({x:wp.x,y:wp.y,z:wp.z,r:.24,h:.26});
        }
      }
      // Three-segment gracefully upturned charcoal clay tile roof seated flush on eave valance (ZERO sky gap!)
      jiangnanRoof(fBam,18.2,11.8,3.84,2.35,{kind:"xieshan",flare:.62});
    }

    gardenWallLine([[-43.2,30.8],[-41.2,-0.5],[-37.8,-4.2],[-18.5,-3.6]],2.45);
    closeQueue.taihuRocks.push({x:-35.7,y:Y_SIXARTS,z:8.6,s:1.45,yaw:.6});
    if(far)inst(arch,m.taihuRock,rockGeo,-35.7,Y_SIXARTS+1.4,8.6,1.6,1.4,1.3,.4);
  }

  // =========================================================================
  // 7. WESTERN SCENIC PONDS, LUNG NAM PAVILION, ZIGZAG BRIDGE, WATERFALL & WEST CORRIDOR
  // =========================================================================
  {
    mesh(ground,m.waterBed,polygonGeo(SOUTH_POND,.18),false);
    const sWater=mesh(ground,m.water,polygonGeo(SOUTH_POND,Y_POND_S),false);
    sWater.name="kwc_south_pond_water";

    mesh(ground,m.waterBed,polygonGeo(UPPER_POND,3.34),false);
    const uWater=mesh(ground,m.water,polygonGeo(UPPER_POND,Y_POND_U),false);
    uWater.name="kwc_upper_pond_water";

    // Natural organic dark stacked-stone pond shoreline embankment (replaces straight white concrete curb, 34.jpg/35.jpg!)
    for(const [poly,wy] of [[SOUTH_POND,Y_POND_S],[UPPER_POND,Y_POND_U]]){
      for(let i=0;i<poly.length;i++){
        const a=poly[i],b=poly[(i+1)%poly.length];
        const len=Math.hypot(b[0]-a[0],b[1]-a[1]);
        const n=Math.max(1,Math.ceil(len/(far?4.5:1.8)));
        const yaw=Math.atan2(b[0]-a[0],b[1]-a[1])-PI*.5;
        for(let k=0;k<n;k++){
          const x=mix(a[0],b[0],(k+.5)/n),z=mix(a[1],b[1],(k+.5)/n);
          const j=((i*13+k*7)%5-2)*.07;
          box(ground,k%2?m.ruinRock:m.taihuRock,x+j,wy+.08+(k%3)*.06,z-j,len/n*1.12,.42+(k%2)*.18,.88,yaw+j*.6);
        }
      }
    }

    // --- B. Lung Nam Pavilion (龍南榭, 34.jpg/35.jpg) + Over-Water Terrace & Zigzag Stone Bridge ---
    {
      const yawLN=.74;
      const fLN=localFrame(arch,-79.1,1.45,50.8,yawLN);
      const deckW=10.6,deckD=13.2;
      fLN.box(m.granite,0,-.14,1.8,deckW,.28,deckD);
      fLN.box(m.courtyardFloor,0,.01,1.8,deckW-.3,.02,deckD-.3);
      for(const px of [-4.6,-1.6,1.6,4.6])for(const pz of [-4.0,-.6,2.8,6.2,8.0]){
        fLN.box(m.granite,px,-.66,pz,.48,1.25,.48);
      }
      const dC=[
        fLN.toW(-5.1,0,-4.4),fLN.toW(5.1,0,-4.4),fLN.toW(5.1,0,8.2),fLN.toW(-5.1,0,8.2)
      ];
      stoneBalustrade(dC[0].x,dC[0].z,dC[1].x,dC[1].z,1.45,.86);
      stoneBalustrade(dC[1].x,dC[1].z,dC[2].x,dC[2].z,1.45,.86);
      stoneBalustrade(dC[3].x,dC[3].z,dC[0].x,dC[0].z,1.45,.86);
      stoneBalustrade(dC[2].x,dC[2].z,mix(dC[2].x,dC[3].x,.35),mix(dC[2].z,dC[3].z,.35),1.45,.86);

      fLN.box(m.granite,0,.12,-.8,7.4,.24,6.4);
      for(const cx of [-3.4,-1.2,1.2,3.4])for(const cz of [-3.7,2.1]){
        fLN.col(m.whiteStone,cx,.30,cz,.18,.18);
        fLN.col(m.timberRed,cx,1.95,cz,.13,3.30);
      }
      // Side walls with octagonal carved lattice flower windows + red-wood key-fret 美人靠 railing (35.jpg!)
      for(const sx of [-1,1]){
        fLN.box(m.plaster,sx*3.2,1.85,-.8,.24,3.15,4.2);
        fLN.box(m.graniteDark,sx*3.2,1.95,-.8,.28,1.08,1.08);
        fLN.box(m.doorShadow,sx*3.2,1.95,-.8,.30,.86,.86,PI*.125);
        fLN.box(m.timberRed,sx*3.4,.92,-.8,.14,.10,5.6);
        addFret(fLN,m.fretRed,sx*3.4,.58,-.8,5.6,.60,PI*.5);
      }
      // Rear whitewashed wall with circular moon gate opening + front/side red-wood key-fret railings (35.jpg!)
      fLN.box(m.plaster,-2.1,1.85,-3.6,2.2,3.15,.26);
      fLN.box(m.plaster,2.1,1.85,-3.6,2.2,3.15,.26);
      fLN.box(m.plaster,0,3.05,-3.6,2.0,.76,.26);
      fLN.box(m.timberRed,-2.3,.92,2.1,2.2,.10,.14);
      fLN.box(m.timberRed,2.3,.92,2.1,2.2,.10,.14);
      addFret(fLN,m.fretRed,-2.3,.58,2.1,2.2,.60);
      addFret(fLN,m.fretRed,2.3,.58,2.1,2.2,.60);
      fLN.box(m.timberRed,0,3.48,2.1,7.2,.24,.18);
      addFret(fLN,m.fretRed,0,3.15,2.1,6.8,.44);
      addFret(fLN,m.fretRed,0,3.15,-3.7,6.8,.44);
      if(!far){
        for(const lx of [-2.4,2.4]){
          const rl=fLN.toW(lx,2.95,2.20);
          closeQueue.redLanterns.push({x:rl.x,y:rl.y,z:rl.z,r:.20,h:.26});
        }
      }
      // Dramatic high-soaring Jiangnan flying eaves (flare 0.88 matching 35.jpg!)
      jiangnanRoof(fLN,11.2,9.8,3.56,2.65,{kind:"xieshan",flare:.88,finialScale:.85});

      const bPts=[[-71.2,53.4],[-67.2,57.1],[-64.0,56.8],[-63.8,62.4]];
      for(let i=0;i<bPts.length-1;i++){
        const [ax,az]=bPts[i],[bx,bz]=bPts[i+1];
        const len=Math.hypot(bx-ax,bz-az),yaw=Math.atan2(bx-ax,bz-az)-PI*.5;
        const fB=localFrame(arch,(ax+bx)*.5,1.45,(az+bz)*.5,yaw);
        fB.box(m.granite,0,-.12,0,len+.55,.24,2.15);
        fB.box(m.graniteDark,0,-.62,0,.55,1.05,1.75);
        const ux=(bx-ax)/len,uz=(bz-az)/len,nx=-uz*.98,nz=ux*.98;
        const inset0=i>0?.52:0,inset1=i<bPts.length-2?.52:0;
        stoneBalustrade(ax+ux*inset0+nx,az+uz*inset0+nz,bx-ux*inset1+nx,bz-uz*inset1+nz,1.45,.78);
        stoneBalustrade(ax+ux*inset0-nx,az+uz*inset0-nz,bx-ux*inset1-nx,bz-uz*inset1-nz,1.45,.78);
      }
    }

    // --- C. Whitewashed Waterfall Retaining Wall & Deep Wet Mossy Cliff Waterfall (34.jpg!) ---
    {
      const wfWall=[[-101.2,29.0],[-87.2,28.8],[-74.7,28.5],[-70.7,22.2],[-59.8,22.8],[-54.2,32.5]];
      for(let i=0;i<wfWall.length-1;i++){
        const [ax,az]=wfWall[i],[bx,bz]=wfWall[i+1];
        const len=Math.hypot(bx-ax,bz-az),yaw=Math.atan2(bx-ax,bz-az)-PI*.5;
        const fW=localFrame(arch,(ax+bx)*.5,Y_POND_S,(az+bz)*.5,yaw);
        const hW=Y_WEST_CORR-Y_POND_S;
        fW.box(m.plaster,0,hW*.5,0,len+.15,hW,.65);
        fW.box(m.granite,0,hW+.06,0,len+.25,.16,.82);
        if(!far){
          const nv=Math.max(2,Math.floor(len/2.1));
          for(let k=1;k<nv;k++){
            const ux=mix(-len*.46,len*.46,k/nv);
            fW.box(m.graniteDark,ux,hW-.45,.34,.18,.18,.04,PI*.25);
          }
        }
      }
      // Deep wet charcoal-moss cliff chute + layered foaming white water curtains & natural plunge boulders (34.jpg!)
      const wfX=-83.4,wfZ=28.85;
      box(arch,m.wetRock,wfX,Y_POND_S+1.85,wfZ+.08,5.2,3.80,1.35);
      box(arch,m.wetRock,wfX-2.6,Y_POND_S+1.92,wfZ+.42,1.25,3.88,1.52,.12);
      box(arch,m.wetRock,wfX+2.6,Y_POND_S+1.92,wfZ+.42,1.25,3.88,1.52,-.10);
      if(!far){
        box(arch,m.wetRock,wfX-.7,Y_POND_S+2.55,wfZ+.62,1.9,.46,.56,.14);
        box(arch,m.wetRock,wfX+.8,Y_POND_S+1.35,wfZ+.68,2.1,.50,.62,-.16);
        box(arch,m.wetRock,wfX-.2,Y_POND_S+.48,wfZ+.85,2.8,.52,.82,.06);
      }
      box(arch,m.waterfall,wfX,Y_POND_S+1.78,wfZ+.82,3.5,3.52,.18);
      box(arch,m.waterfall,wfX-.4,Y_POND_S+1.62,wfZ+.94,2.4,3.15,.14);
      box(arch,m.waterfall,wfX,Y_POND_S+.18,wfZ+1.45,4.6,.28,1.65);
      closeQueue.taihuRocks.push({x:wfX-3.4,y:Y_POND_S+.05,z:wfZ+1.35,s:1.05,yaw:.5});
      closeQueue.taihuRocks.push({x:wfX+3.4,y:Y_POND_S+.05,z:wfZ+1.25,s:1.02,yaw:1.9});
      closeQueue.taihuRocks.push({x:-58.5,y:Y_POND_S+.05,z:42.5,s:1.05,yaw:2.3});
      closeQueue.taihuRocks.push({x:-88.5,y:Y_POND_S+.05,z:42.0,s:.95,yaw:.9});
    }

    // --- D. Lung Tsun Arched Stone Bridge (龍津石橋) ---
    {
      const fLT=localFrame(arch,-55.8,Y_POND_U,-2.9,-.18);
      const nSeg=6,bLen=4.8;
      for(let k=0;k<nSeg;k++){
        const t0=k/nSeg,t1=(k+1)/nSeg,x0=mix(-bLen*.5,bLen*.5,t0),x1=mix(-bLen*.5,bLen*.5,t1);
        const y0=.35+.55*Math.sin(t0*PI),y1=.35+.55*Math.sin(t1*PI);
        fLT.beam(m.granite,v(x0,y0,0),v(x1,y1,0),.24,2.15);
        for(const sz of [-.95,.95])fLT.beam(m.whiteStone,v(x0,y0+.58,sz),v(x1,y1+.58,sz),.12,.14);
      }
    }

    // --- E. West Zigzag Covered Corridor & Pavilions ---
    const westCorrSpine=[
      [-12.5,28.5],[-24.8,33.5],[-40.2,33.0],[-53.0,32.0],[-58.0,22.0],[-71.5,20.0],
      [-75.0,26.8],[-87.0,27.0],[-99.8,27.2],[-102.5,12.0],[-103.5,-6.5],[-108.5,-23.5],
      [-98.0,-32.5],[-88.0,-34.8],[-76.0,-35.5],[-60.5,-32.0],[-51.5,-32.5]
    ];
    coveredCorridor(westCorrSpine,(x)=>x<-56?Y_WEST_CORR:(x<-46?mix(Y_SIXARTS,Y_WEST_CORR,(-46-x)/10):Y_SIXARTS),2.55,2.95,1);

    for(const [px,pz,yaw,pw,pd,fScale] of [
      [-92.0,-21.5,.75,5.8,5.2,.75],
      [-103.2,4.5,.15,5.4,5.4,.72],
      [-58.5,-32.0,.25,5.6,5.2,.72]
    ]){
      const fP=localFrame(arch,px,Y_WEST_CORR,pz,yaw);
      fP.box(m.granite,0,.12,0,pw,.24,pd);
      for(const sx of [-1,1])for(const sz of [-1,1])fP.col(m.timberRed,sx*(pw*.42),1.72,sz*(pd*.42),.13,3.25);
      fP.box(m.plaster,0,1.65,-pd*.42,pw*.85,3.10,.22);
      addFret(fP,m.fretRed,0,3.02,pd*.42,pw*.84,.42);
      jiangnanRoof(fP,pw+2.2,pd+2.2,3.38,2.10,{kind:"cuanjian",flare:.64,finialScale:fScale});
    }
  }

  // =========================================================================
  // 8. EASTERN SCENIC ZONE: MOUNTAIN VIEW PAVILION, COMMANDER ROCK, EAST CORRIDOR, ZODIAC, CHESS & HILL TOP
  // =========================================================================
  {
    // --- A. Mountain View Pavilion (邀山樓, 08.jpg: soaring double-eave boat pavilion, 7 redwood lattice windows, Taihu rockery!) ---
    const fMTV=localFrame(arch,54.0,Y_MTV,-5.3,0);
    fMTV.box(m.graniteDark,0,-.65,0,11.6,1.35,8.6);
    fMTV.box(m.courtyardFloor,0,.10,0,11.4,.22,8.4);
    for(const [rx,rz,rs,ry] of [
      [48.2,-1.0,1.52,.2],[50.8,-.3,1.62,1.1],[53.8,-.1,1.58,2.0],[56.8,-.4,1.55,2.8],[59.6,-1.5,1.46,.7],
      [60.4,-5.4,1.38,1.8],[47.4,-5.6,1.35,3.1],[54.0,-10.2,1.28,.5],[49.8,1.3,1.28,1.5],[55.8,1.2,1.25,2.6]
    ]){
      closeQueue.taihuRocks.push({x:rx,y:Y_MTV-1.72,z:rz,s:rs,yaw:ry});
      if(far)inst(arch,m.taihuRock,rockGeo,rx,Y_MTV-.85,rz,rs*1.1,rs*.9,rs,ry);
    }
    for(const cx of [-5.0,-2.5,0,2.5,5.0])for(const cz of [-3.6,3.6]){
      fMTV.col(m.whiteStone,cx,.26,cz,.19,.18);
      fMTV.col(m.timberRed,cx,1.88,cz,.14,3.30);
    }
    fMTV.box(m.timberRed,0,3.52,3.6,10.6,.24,.20);
    fMTV.box(m.timberRed,0,3.52,-3.6,10.6,.24,.20);
    fMTV.box(m.qingBrickDark,2.4,1.85,-.2,4.4,3.30,5.2);
    // Authentic hexagonal carved lattice flower window (六角花窗) on 1st-floor stern wall (08.jpg!)
    fMTV.box(m.graniteDark,2.4,1.95,2.42,1.24,1.24,.08,PI*.25);
    fMTV.box(m.doorShadow,2.4,1.95,2.45,.96,.96,.06,PI*.25);
    fMTV.box(m.granite,2.4,1.95,2.47,.94,.06,.05);
    fMTV.box(m.granite,2.4,1.95,2.47,.06,.94,.05);
    addFret(fMTV,m.fretRed,0,3.18,3.6,10.0,.46);
    addFret(fMTV,m.fretRed,0,3.18,-3.6,10.0,.46);
    addFret(fMTV,m.fretRed,-5.0,3.18,0,7.0,.46,PI*.5);
    addFret(fMTV,m.fretDark,0,.64,3.6,9.8,.62);
    jiangnanRoof(fMTV,14.2,11.0,3.60,1.85,{kind:"xieshan",flare:.82});

    // Upper 2nd-storey cabin with 7-bay traditional DARK-REDWOOD LATTICE clerestory windows + warm muted glass (08.jpg!)
    const fMTV2=localFrame(arch,55.2,Y_MTV+4.85,-5.3,0);
    fMTV2.box(m.timberRed,0,1.15,0,6.6,2.30,5.2);
    for(const sz of [-1,1]){
      fMTV2.box(m.doorShadow,0,1.20,sz*2.58,5.9,1.56,.06);
      fMTV2.box(m.glass,0,1.20,sz*2.62,5.84,1.48,.04);
      fMTV2.box(m.timberRed,0,1.96,sz*2.65,5.98,.11,.09);
      fMTV2.box(m.timberRed,0,.44,sz*2.65,5.98,.11,.09);
      fMTV2.box(m.timberRed,0,1.62,sz*2.65,5.94,.06,.08);
      for(let k=0;k<=7;k++){
        const wx=mix(-2.90,2.90,k/7);
        fMTV2.box(m.timberRed,wx,1.20,sz*2.65,k===0||k===7?.12:.075,1.60,.09);
      }
    }
    for(const sx of [-1,1]){
      fMTV2.box(m.doorShadow,sx*3.28,1.20,0,.06,1.56,4.45);
      fMTV2.box(m.glass,sx*3.32,1.20,0,.04,1.48,4.4);
      fMTV2.box(m.timberRed,sx*3.35,1.96,0,.09,.11,4.52);
      fMTV2.box(m.timberRed,sx*3.35,.44,0,.09,.11,4.52);
      for(let k=0;k<=5;k++){
        const wz=mix(-2.18,2.18,k/5);
        fMTV2.box(m.timberRed,sx*3.35,1.20,wz,.09,1.60,k===0||k===5?.12:.075);
      }
    }
    // Dark timber upper-eave closure fascia sealing skylight corners cleanly under flying roof (08.jpg!)
    fMTV2.box(m.timberDark,0,2.26,0,7.1,.34,5.7);
    jiangnanRoof(fMTV2,10.8,8.8,2.34,2.45,{kind:"xieshan",flare:.88,finialScale:1.18});

    const eastCorrSpine=[
      [48.4,-6.8],[44.6,-14.4],[37.6,-30.8],[48.5,-33.2],[54.0,-38.4],
      [66.8,-43.4],[66.5,-49.4],[72.2,-51.4],[68.2,-65.5]
    ];
    coveredCorridor(eastCorrSpine,(x,z)=>clamp(groundY(x,z)+.1,3.5,4.9),2.45,2.85,1);

    // Commander Rock (司令石 / 龍城鎮將, 40.jpg!): warm reddish-ochre sculpted organic Huangshi rockery wall on crazy-paving!
    {
      const crY=groundY(50.5,-24.5);
      const fCR=localFrame(arch,50.5,crY,-24.5,.24);
      fCR.box(m.paving,0,.04,2.8,10.2,.08,5.4);
      const crBoulders=[
        [-3.4,-.15,-.2,1.05,1.28,.85,.4],[-1.5,-.10,-.3,.95,1.38,.82,1.9],
        [.2,-.10,-.55,.92,1.05,.72,3.1],[2.0,-.12,-.1,1.12,1.52,.92,.8],
        [3.6,-.12,.35,.85,1.02,.78,2.4],[-2.4,-.10,.95,.68,.58,.62,1.2],
        [2.2,-.10,1.05,.72,.64,.66,4.0],
      ];
      if(!far){
        for(const [rx,ry,rz,sx,sy,sz,rr] of crBoulders){
          const wp=fCR.toW(rx,ry,rz);
          closeQueue.yellowRocks.push({x:wp.x,y:wp.y,z:wp.z,sx,sy,sz,yaw:.24+rr});
        }
      }else{
        for(const [rx,,rz,sx,sy,sz] of crBoulders)fCR.box(m.yellowRock,rx,sy*.8,rz,sx*1.5,sy*1.6,sz*1.3);
      }
      // Recessed weathered stone niche backing inside rockery arch (40.jpg!)
      fCR.box(m.granite,0,1.25,.10,1.65,1.05,.16);
    }

    // Twin Pavilion (橘中秘亭)
    {
      const fTwin=localFrame(arch,65.9,Y_TWIN,-68.5,.12);
      fTwin.box(m.granite,0,.16,0,7.2,.32,6.8);
      for(const sx of [-1,1])for(const sz of [-1,1])fTwin.col(m.timberRed,sx*2.6,1.72,sz*2.5,.14,3.25);
      addFret(fTwin,m.fretRed,0,3.04,2.5,5.2,.42);
      jiangnanRoof(fTwin,9.4,9.0,3.38,2.25,{kind:"cuanjian",flare:.66,finialScale:.82});
    }

    // Chess Garden (棋壇比弈・弈園, 45.jpg: seamless deep charcoal fine-pebble court + flush buff-pebble boards, stone table & lectern!)
    {
      const fCh=localFrame(arch,42.6,Y_CHESS,-50.1,-.38);
      fCh.box(m.chessBase,0,.04,0,16.8,.12,12.6);
      // Rough-hewn speckled granite benches + round stone table & 4 stools + park explanatory lectern (45.jpg!)
      for(const bx of [-6.8,0,6.8])for(const bz of [-5.6,5.6]){
        fCh.box(m.granite,bx,.46,bz,1.68,.15,.50);
        fCh.box(m.graniteDark,bx-.52,.22,bz,.24,.44,.42);
        fCh.box(m.graniteDark,bx+.52,.22,bz,.24,.44,.42);
      }
      if(!far){
        // Round stone chess table & 4 stools + explanatory plaque lectern on NW corner (45.jpg!)
        fCh.col(m.granite,-6.4,.72,-7.4,.52,.12);
        fCh.col(m.graniteDark,-6.4,.36,-7.4,.22,.68);
        for(let k=0;k<4;k++){
          const a=k*PI*.5+.4;
          fCh.col(m.granite,-6.4+Math.cos(a)*1.05,.42,-7.4+Math.sin(a)*1.05,.20,.44);
        }
        fCh.col(m.darkMetal,-8.6,.56,-4.4,.04,1.12);
        fCh.box(m.graniteLight,-8.6,1.12,-4.4,.72,.44,.05);
      }
    }

    // Garden of Chinese Zodiac (生肖倩影・童樂苑)
    {
      col(ground,m.granite,63.8,Y_ZODIAC+.04,-25.3,12.8,.08);
      col(ground,m.moss,63.8,Y_ZODIAC+.09,-25.3,10.2,.08);
      for(let i=0;i<12;i++){
        const a=i*TAU/12,rx=63.8+Math.cos(a)*8.2,rz=-25.3+Math.sin(a)*6.8;
        col(arch,m.granite,rx,Y_ZODIAC+.42,rz,.44,.75);
        col(arch,m.whiteStone,rx,Y_ZODIAC+1.06,rz,.30,.64);
        if(!far)inst(arch,m.whiteStone,rockGeo,rx,Y_ZODIAC+1.35,rz,.24,.30,.32,a);
      }
    }

    // Hill Top Pavilion (敬惜字紙亭 / 山頂亭, 24.jpg!)
    {
      const fHT=localFrame(arch,82.5,Y_HILLTOP,37.2,-.15);
      fHT.box(m.granite,0,.18,0,6.8,.36,6.8);
      for(const sx of [-1,1])for(const sz of [-1,1]){
        fHT.box(m.graniteLight,sx*2.35,1.82,sz*2.35,.54,3.45,.54);
        fHT.box(m.timberDark,sx*2.35,3.05,sz*2.35,.68,.24,.68);
      }
      fHT.box(m.timberDark,0,3.15,2.35,4.8,.28,.24);
      fHT.box(m.timberDark,0,3.15,-2.35,4.8,.28,.24);
      jiangnanRoof(fHT,8.8,8.6,3.55,2.35,{kind:"xieshan",flare:.82,finialScale:.70});
      closeQueue.taihuRocks.push({x:78.2,y:Y_HILLTOP-.4,z:41.0,s:.95,yaw:1.2});
      closeQueue.taihuRocks.push({x:86.8,y:Y_HILLTOP-.4,z:34.5,s:.88,yaw:2.5});
    }

    // Park Restroom / Service Pavilions
    for(const [tx,tz,tw,td,yaw] of [[89.5,-58.1,10.8,13.2,.18],[-118.2,36.2,11.6,15.5,.15]]){
      const fT=localFrame(arch,tx,groundY(tx,tz),tz,yaw);
      fT.box(m.plaster,0,1.75,0,tw,3.50,td);
      fT.box(m.qingBrickDark,0,.65,0,tw+.06,1.30,td+.06);
      jiangnanRoof(fT,tw+1.6,td+1.6,3.55,1.85,{kind:"xieshan",flare:.26});
    }

    // Named Scholar's Rocks (Lau Chi Sham Rock & Plaza Rockeries — moved clean of Yamen cannon sightlines!)
    closeQueue.taihuRocks.push({x:-13.5,y:groundY(-13.5,-40.3),z:-40.3,s:1.45,yaw:1.5});
    closeQueue.taihuRocks.push({x:-12.9,y:groundY(-12.9,-8.2),z:-8.2,s:1.05,yaw:.4});
    closeQueue.taihuRocks.push({x:9.4,y:Y_YAMEN_FORE-.05,z:28.5,s:.92,yaw:.9});
    closeQueue.taihuRocks.push({x:30.6,y:Y_YAMEN_FORE-.05,z:28.2,s:.85,yaw:2.1});
    closeQueue.taihuRocks.push({x:34.5,y:Y_PLAZA-.05,z:50.5,s:.90,yaw:1.6});
    closeQueue.taihuRocks.push({x:54.2,y:Y_PLAZA-.05,z:52.0,s:1.00,yaw:.3});
  }

  // =========================================================================
  // 9. MEANDERING JIANGNAN PEBBLE-MOSAIC FOOTPATHS (八徑異趣, 28.jpg/31.jpg/41.jpg) & PLANTING
  // =========================================================================
  function gardenPath(pts,w=2.3,matP=m.pebblePath){
    const sampled=[];
    for(let i=0;i<pts.length-1;i++){
      const [ax,az]=pts[i],[bx,bz]=pts[i+1],len=Math.hypot(bx-ax,bz-az),n=Math.max(2,Math.ceil(len/3.5));
      for(let s=0;s<n;s++)sampled.push([mix(ax,bx,s/n),mix(az,bz,s/n)]);
    }
    sampled.push(pts[pts.length-1]);
    const hw=w*.5,left=[],right=[];
    for(let i=0;i<sampled.length;i++){
      const prev=sampled[Math.max(0,i-1)],next=sampled[Math.min(sampled.length-1,i+1)];
      const dx=next[0]-prev[0],dz=next[1]-prev[1],dl=Math.hypot(dx,dz)||1;
      const nx=-dz/dl*hw,nz=dx/dl*hw;
      const [x,z]=sampled[i];
      left.push(v(x+nx,groundY(x+nx,z+nz)+.08,z+nz));
      right.push(v(x-nx,groundY(x-nx,z-nz)+.08,z-nz));
    }
    for(let i=0;i<sampled.length-1;i++){
      quad(ground,matP,[left[i],right[i],right[i+1],left[i+1]],null,UP);
      if(!far){
        beam(ground,m.graniteDark,left[i].clone().add(v(0,.02,0)),left[i+1].clone().add(v(0,.02,0)),.13,.13);
        beam(ground,m.graniteDark,right[i].clone().add(v(0,.02,0)),right[i+1].clone().add(v(0,.02,0)),.13,.13);
      }
    }
  }
  const GARDEN_PATHS=[
    [[18,64],[5,66],[-15,67],[-38,68],[-62,64]],
    [[54,55],[68,52],[88,46],[102,28],[105.5,3.5]],
    // Continuous wide crazy-paving entrance avenue straight from East Gate (116.3, -2.4) into interior walk (28.jpg!)
    [[116.8,-2.4],[108,-2.8],[94,-3.8],[76,-5.2],[59,-5.0]],
    [[32,20],[39,10],[47,-1]],
    [[20,-28],[12,-42],[-2,-48],[-16,-57]],
    // Fragrant Flowers Path (香花徑, 31.jpg!): curving pebble walk below elevated East Corridor
    [[52,-44],[60,-47],[69,-52],[78,-62],[72,-88]],
    [[-30,-20],[-44,-32],[-56,-34]],
  ];
  GARDEN_PATHS.forEach((pts,i)=>gardenPath(pts,i===2?4.6:2.4,i===2?m.paving:m.pebblePath));
  // Fragrant Flowers Path dark wooden sign lectern alongside curving pebble path (31.jpg!)
  if(!far){
    const fy=groundY(61.5,-45.2);
    col(arch,m.darkMetal,61.5,fy+.55,-45.2,.04,1.10);
    box(arch,m.graniteLight,61.5,fy+1.06,-45.2,.68,.46,.05,.45);
  }

  // A. 7 Landmark Old Hong Kong Banyan & Mature Subtropical Canopy Trees (HK_PROPS.tree: lush rounded crowns, ZERO protruding needles!)
  const BANYANS=[
    [-69.0,31.8,11.6,13.2,.74,101,"lopsided"],  // Overlooking Waterfall & Southern Pond (34.jpg/35.jpg — clear of West Corridor!)
    [4.8,34.6,11.2,12.6,.68,102,"spreading"],   // Overhanging banyan framing Yamen forecourt LEFT (10.jpg!)
    [36.2,34.0,11.4,13.0,.64,103,"spreading"],  // Overhanging banyan framing Yamen forecourt RIGHT (10.jpg!)
    [3.8,68.2,11.8,14.2,.66,104,"dome"],        // South Gate West banyan backdrop (30.jpg/36.jpg!)
    [12.2,40.6,11.6,13.2,.18,105,"spreading"],  // Spirit Wall LEFT mature backdrop canopy (30.jpg/36.jpg — keeps Bronze Model open!)
    [27.6,40.6,11.8,13.4,.18,106,"dome"],       // Spirit Wall RIGHT mature backdrop canopy (30.jpg/36.jpg — keeps Bronze Model open!)
    [-13.5,55.8,11.4,13.0,.14,107,"dome"],      // Guibi Rock lush rounded backdrop tree (32.jpg/47.jpg!)
  ];
  for(const [bx,bz,bh,bsp,ar,sd,form] of BANYANS){
    const tree=P.tree({species:"banyan",height:bh,spread:bsp,aerialRoots:ar,form,seed:sd},detail);
    tree.position.set(bx,groundY(bx,bz)-.05,bz);
    planting.add(tree);
  }

  // B. OSM-verified Six Arts Terrace clipped courtyard trees (HK_PROPS.topiary)
  //    (Yamen & South Gate sculpted layered multi-tier bonsai are built in close/planting.js to avoid identical round spheres!)
  const SIX_ARTS_TREES=[[-24.1,-0.3],[-29.7,-0.5],[-35.4,-0.7],[-26.0,28.9],[-31.9,28.6],[-37.5,28.2]];
  SIX_ARTS_TREES.forEach(([tx,tz],i)=>{
    const tr=P.topiary({form:"tree",height:5.6+(i%3)*.35,bed:"square",bedSize:1.6,seed:20+i},detail);
    tr.position.set(tx,groundY(tx,tz),tz);
    planting.add(tr);
  });

  // C. Lush 70%+ Mature Subtropical Woodland Canopy List (09.jpg aerial forest cover — wide crowns, phone-friendly count!)
  const WOODLAND_TREES=[
    [-104,76,12.2,7.4],[-86,84,11.8,7.2],[-64,82,11.6,7.0],[-42,76,11.4,6.8],[-18,74,11.2,6.8],
    [-105,54,11.8,7.2],[-106,36,11.4,6.8],[-44,58,11.2,6.8],[-26,56,11.2,6.8],
    [-116,12,12.2,7.4],[-118,-14,12.4,7.6],[-115,-36,11.8,7.2],[-96,-44,12.2,7.4],[-74,-46,11.8,7.2],
    [-50,-44,11.6,7.0],[-28,-48,11.8,7.2],[-6,-50,12.2,7.4],[14,-60,11.8,7.2],[34,-66,11.6,7.0],
    [56,-78,12.4,7.4],[80,-80,12.4,7.6],[94,-64,11.8,7.2],[96,-40,12.0,7.2],[98,-20,11.6,7.0],
    [102,14,12.0,7.2],[106,32,11.6,7.0],[104,52,11.4,6.8],[84,58,11.4,6.8],[66,58,11.2,6.8],
    [72,16,11.2,6.8],[82,-16,11.4,6.8],[37,26,10.2,6.0],[6,-14,11.0,6.6],
    [-26,-26,11.4,6.8],[-42,-16,11.2,6.8],[-72,-26,10.8,6.4],
    // Dense interior hillock & lawn crowns bringing total canopy coverage to ~72% (09.jpg!)
    [-86,68,11.8,7.2],[-52,66,11.4,6.8],[-42,42,11.2,6.6],[-86,-6,11.6,7.0],[-74,-2,11.2,6.6],
    [-88,-28,11.6,7.0],[-16,-36,12.0,7.2],[6,-38,12.2,7.4],[26,-44,11.8,7.0],[46,-64,11.6,7.0],
    [84,-44,11.8,7.2],[88,-10,11.4,6.8],[94,14,11.6,7.0],[88,32,11.6,7.0],[68,38,11.4,6.8],
    [38,18,10.6,6.2],[66,6,11.0,6.6],
  ];
  const BAMBOO_GROVES=[[-27,29],[-27,3],[-39,24],[-11,39],[76,34],[88,41],[78,43]];

  if(far){
    // Distant map-tier ONLY: rich overlapping dark-emerald mature woodland silhouettes matching 09.jpg aerial forest!
    for(const [tx,tz,th,tr] of WOODLAND_TREES){
      const y=groundY(tx,tz);
      col(planting,m.bark,tx,y+th*.26,tz,tr*.09,th*.52);
      const gm=greens[Math.abs(Math.round(tx*3+tz*5))%greens.length];
      const gm2=greens[(Math.abs(Math.round(tx*7+tz*2))+1)%greens.length];
      inst(planting,gm,tuftGeo,tx,y+th*.72,tz,tr*1.28,th*.32,tr*1.22,rand()*TAU);
      inst(planting,gm2,tuftGeo,tx+tr*.42,y+th*.62,tz-tr*.28,tr*.88,th*.26,tr*.84,rand()*TAU);
    }
    for(const [bx,bz] of BAMBOO_GROVES){
      const y=groundY(bx,bz);
      inst(planting,greens[3],tuftGeo,bx,y+3.2,bz,2.4,2.4,2.4,0);
    }
  }

  // Heritage black fluted cast-iron park lampposts with conical pagoda hoods (27.jpg/31.jpg!)
  for(const [lx,lz] of [
    [12.0,32.5],[27.8,32.5],[10.5,43.0],[28.5,44.5],[36.2,55.5],[14.0,57.5],[25.5,57.5],
    [-25.0,22.0],[-26.0,6.0],[-59.5,58.5],[42.2,4.8],[53.5,-16.0]
  ]){
    const ly=groundY(lx,lz);
    col(arch,m.darkMetal,lx,ly+.42,lz,.12,.84);
    col(arch,m.darkMetal,lx,ly+2.05,lz,.065,3.45);
    col(arch,m.lanternGlow,lx,ly+3.92,lz,.14,.32);
    inst(arch,m.darkMetal,cone,lx,ly+4.22,lz,.38,.28,.38,0);
    closeQueue.wallLamps.push({x:lx,y:ly+3.95,z:lz});
  }

  // =========================================================================
  // 10. CLOSE-ONLY DETAILS, LUSH GARDEN PLANTING, STREETSCAPE & ALL 7 BLENDER ASSETS
  // =========================================================================
  if(!far&&typeof window.buildKwcParkPlanting==="function"){
    window.buildKwcParkPlanting({
      T,ground,planting,hk,m,v,PI,TAU,mix,clamp,smooth,rand,
      col,beam,mesh,groundY,PARK_POLY,SOUTH_POND,UPPER_POND,
      Y_POND_S,Y_POND_U,Y_PLAZA,Y_YAMEN_FORE,Y_YAMEN_1,Y_MTV,Y_HILLTOP,Y_CHESS,Y_ZODIAC,
      WOODLAND_TREES,BAMBOO_GROVES,GARDEN_PATHS,
    });
  }
  if(!far&&typeof window.buildKwcParkCloseDetails==="function"){
    window.buildKwcParkCloseDetails({
      T,root,arch,ground,planting,lights,hk,m,greens,v,UP,PI,TAU,mix,rand,
      box,col,beam,quad,mesh,inst,cube,cyl,localFrame,closeQueue,
      SOUTH_POND,UPPER_POND,Y_POND_S,Y_POND_U,Y_PLAZA,Y_RUINS,Y_YAMEN_FORE,Y_YAMEN_1,Y_YAMEN_2,Y_YAMEN_3,
    });
  }

  for(const {p,m:matItem,g,mats} of batches.values()){
    const im=new T.InstancedMesh(g,matItem,mats.length);
    mats.forEach((mt,i)=>im.setMatrixAt(i,mt));
    im.castShadow=!far&&!matItem.transparent;im.receiveShadow=!far;
    p.add(im);
  }
  for(const {p,m:matItem,pos,uv} of surfaces.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();
    mesh(p,matItem,g,true);
  }

  hk.finish();
  lights.visible=false;

  const day=[1.0,1.0,1.0],night=[.19,.18,.27];
  root.userData.detailViews={
    overview:{target:[2,5,8],theta:-.45,phi:1.00,span:235,frameWidth:265,lightScale:day,
      mobile:{theta:-.36,phi:.94,span:255,frameWidth:220}},
    yamen:{target:[20.2,5.6,18.2],theta:-.34,phi:1.44,distance:19.2,fieldOfView:48,lightScale:day,
      mobile:{distance:22.0,fieldOfView:54}},
    courtyard:{target:[20.3,4.9,-0.8],theta:.06,phi:1.43,distance:12.6,fieldOfView:56,lightScale:day,
      mobile:{distance:13.2,fieldOfView:62}},
    southgate:{target:[27.0,3.2,52.0],theta:.34,phi:1.15,distance:29.5,fieldOfView:50,lightScale:day,
      mobile:{distance:33.5,fieldOfView:56}},
    kuixing:{target:[-1.4,4.6,45.3],theta:-1.36,phi:1.42,distance:13.6,fieldOfView:50,lightScale:day,
      mobile:{distance:16.0,fieldOfView:56}},
    sixarts:{target:[-12.8,4.2,16.2],theta:-.85,phi:1.30,distance:28.5,fieldOfView:48,lightScale:day,
      mobile:{distance:33.5,fieldOfView:55}},
    pond:{target:[-74.5,3.4,43.5],theta:.68,phi:1.32,distance:31.5,fieldOfView:48,lightScale:day,
      mobile:{distance:36.5,fieldOfView:55}},
    mountain:{target:[53.8,7.8,-5.3],theta:-.42,phi:1.38,distance:21.5,fieldOfView:48,lightScale:day,
      mobile:{distance:25.5,fieldOfView:55}},
    night:{target:[22.0,4.8,24.0],theta:-.40,phi:1.28,distance:44.0,fieldOfView:50,
      lightScale:night,exposure:1.25,mobile:{distance:50.0,fieldOfView:56}},
  };
  root.userData.setPreviewView=view=>{
    const isNight=!far&&view==="night";
    lights.visible=isNight;
    m.lanternRed.emissiveIntensity=isNight?1.45:.34;
    m.lanternGlow.emissiveIntensity=isNight?1.75:.88;
    hk.strength.value=isNight?.18:1;
    matCtrl?.setNight(isNight);
  };
  return root;
};
