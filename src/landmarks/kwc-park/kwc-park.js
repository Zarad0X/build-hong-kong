/* Kowloon Walled City Park (九龍寨城公園), Tung Tsing Road / Tung Tau Tsuen Road, Kowloon City.
 * Local metres: heading = -15 deg (+Z points SSE 165 deg out through South Gate & Yamen front,
 * -Z points NNW 345 deg toward Tung Tau Tsuen Road & Lion Rock, +X ENE, -X WSW).
 * Y = 0 sits at the park outer perimeter datum so every sunken basin (South Gate Remnants pit at
 * Y = 0.55 m and Southern Pond bed at Y = 0.14 m / water at Y = 0.65 m) stays strictly above the
 * flat Mapbox ground plane. */
window.buildKwcPark=function buildKwcPark(detail){
  const T=window.THREE,far=detail==="map",root=new T.Group();
  const hk=window.makeHKFinishes(root,detail);
  const PI=Math.PI,TAU=PI*2,mix=T.MathUtils.lerp,clamp=T.MathUtils.clamp,smooth=T.MathUtils.smoothstep;
  const v=(x,y,z)=>new T.Vector3(x,y,z),UP=v(0,1,0);
  const rand=hk.rng(19951222);

  const grp=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  const arch=grp("kwc_park_architecture");
  const ground=grp("kwc_park_ground");
  const planting=grp("kwc_park_planting");
  const lights=grp("kwc_park_night_lights");

  const cube=new T.BoxGeometry(1,1,1);
  const cyl=new T.CylinderGeometry(1,1,1,far?7:14);
  const tileCyl=new T.CylinderGeometry(1,1,1,far?4:6,1,true);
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

  // High-key neutral procedural textures (mean ~0.85 so material.color drives authentic sRGB albedo)
  function makeGrain(base,strokes,seed,vertical){
    const t=hk.canvas(256,256,(c,w,h)=>{
      const r=hk.rng(seed);
      c.fillStyle=base;c.fillRect(0,0,w,h);
      for(let i=0;i<3600;i++){
        c.fillStyle=strokes[i%strokes.length];
        const x=r()*w,y=r()*h;
        c.fillRect(x,y,vertical?.9+r()*1.5:1+r()*3.5,vertical?10+r()*38:1+r()*3.5);
      }
    });
    t.wrapT=T.RepeatWrapping;return t;
  }
  function makeQingBrick(){
    const t=hk.canvas(256,256,(c,w,h)=>{
      const r=hk.rng(1847),rows=16,cols=6,bh=h/rows,bw=w/cols;
      c.fillStyle="#e2e3df";c.fillRect(0,0,w,h); // fine crisp white-grey lime mortar joints
      for(let j=0;j<rows;j++)for(let i=-1;i<=cols;i++){
        const x=i*bw+(j%2)*bw*.5,y=j*bh,s=150+Math.round((r()-.5)*28);
        c.fillStyle=`rgb(${s},${s+3},${s+7})`;
        c.fillRect(x+1.5,y+1.4,bw-3.0,bh-2.8);
      }
      for(let i=0;i<1800;i++){
        c.fillStyle=i%2?"#ffffff14":"#22262b1c";
        c.fillRect(r()*w,r()*h,2,1.5);
      }
    });
    t.wrapT=T.RepeatWrapping;return t;
  }
  function makeCrazyPaving(){
    const t=hk.canvas(512,512,(c,w,h)=>{
      const r=hk.rng(9501),N=46,pts=[];
      for(let i=0;i<N;i++)pts.push([r()*w,r()*h,202+Math.round((r()-.5)*28)]);
      // True seamless organic Voronoi polygonal slate flagstones (matching yamen_front.jpg!)
      const img=c.createImageData(w,h),dat=img.data;
      for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2){
        let d1=1e9,d2=1e9,sh=210;
        for(let k=0;k<N;k++){
          let dx=Math.abs(x-pts[k][0]),dy=Math.abs(y-pts[k][1]);
          if(dx>w*.5)dx=w-dx;if(dy>h*.5)dy=h-dy;
          const d=dx*dx+dy*dy;
          if(d<d1){d2=d1;d1=d;sh=pts[k][2];}else if(d<d2){d2=d;}
        }
        const edge=Math.sqrt(d2)-Math.sqrt(d1)<3.2;
        const v0=edge?146:sh+Math.round((r()-.5)*8);
        for(let oy=0;oy<2;oy++)for(let ox=0;ox<2;ox++){
          const idx=((y+oy)*w+(x+ox))*4;
          dat[idx]=v0;dat[idx+1]=v0+1;dat[idx+2]=v0-2;dat[idx+3]=255;
        }
      }
      c.putImageData(img,0,0);
    });
    t.wrapT=T.RepeatWrapping;return t;
  }
  function makeTileTex(){
    const t=hk.canvas(256,256,(c,w,h)=>{
      const r=hk.rng(7221);
      c.fillStyle="#c0c6cc";c.fillRect(0,0,w,h);
      const ribs=16,rw=w/ribs;
      for(let i=0;i<ribs;i++){
        const x=i*rw,s=184+Math.round((r()-.5)*18);
        c.fillStyle=`rgb(${s},${s+4},${s+6})`;c.fillRect(x+2,0,rw-4,h);
        c.fillStyle="#eef3f852";c.fillRect(x+4,0,2.8,h);
        c.fillStyle="#565e646e";c.fillRect(x+rw-3,0,3,h);
      }
      for(let y=0;y<h;y+=22){c.fillStyle="#4c545b42";c.fillRect(0,y,w,1.8);}
    });
    t.wrapT=T.RepeatWrapping;return t;
  }
  function makeFriezeTex(){
    const t=hk.canvas(512,64,(c,w,h)=>{
      c.fillStyle="#247456";c.fillRect(0,0,w,h);
      c.fillStyle="#e8edf2";c.fillRect(0,8,w,h-16);
      c.strokeStyle="#1f498c";c.lineWidth=4.5;
      for(let x=16;x<w;x+=32){
        c.beginPath();c.arc(x-4,h*.5,11,0,PI*1.65);c.stroke();
        c.beginPath();c.arc(x+8,h*.5,7,PI*.6,PI*2.1);c.stroke();
      }
      c.fillStyle="#1f498c";c.fillRect(0,6,w,4);c.fillRect(0,h-10,w,4);
    });
    t.wrapS=T.RepeatWrapping;t.wrapT=T.ClampToEdgeWrapping;return t;
  }

  const woodTex=far?null:makeGrain("#dcd2ca",["#ad94884c","#efe5dc46","#8f75683a","#f5ece438"],107,true);
  const stoneTex=far?null:makeGrain("#e2e1da",["#c2c0b758","#f6f4ec52","#a9a79d38","#ebe9e048"],209,false);
  const brickTex=far?null:makeQingBrick();
  const paveTex=far?null:makeCrazyPaving();
  const tileTex=far?null:makeTileTex();
  const friezeTex=far?null:makeFriezeTex();

  const mat=(color,roughness=.84,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});
  const m={
    qingBrick:mat("#5c6368",.88,brickTex?{map:brickTex,bumpMap:brickTex,bumpScale:.024}:{}),
    qingBrickDark:mat("#495055",.90,brickTex?{map:brickTex,bumpMap:brickTex,bumpScale:.026}:{}),
    plaster:mat("#f1efe8",.90,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.010}:{}),
    plasterWarm:mat("#e5e2d8",.92,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.012}:{}),
    granite:mat("#cfcdc4",.86,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.022}:{}),
    graniteLight:mat("#e3e1d9",.82,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.016}:{}),
    graniteDark:mat("#999a94",.90,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.028}:{}),
    paving:mat("#c9cac3",.86,paveTex?{map:paveTex,bumpMap:paveTex,bumpScale:.016}:{}),
    pavingDark:mat("#8a8e8b",.88,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.016}:{}),
    timber:mat("#593328",.74,woodTex?{map:woodTex,bumpMap:woodTex,bumpScale:.018}:{}),
    timberRed:mat("#7e3028",.68,woodTex?{map:woodTex,bumpMap:woodTex,bumpScale:.016}:{}),
    timberDark:mat("#3f261e",.80,woodTex?{map:woodTex,bumpMap:woodTex,bumpScale:.016}:{}),
    timberWarm:mat("#8a583f",.70,woodTex?{map:woodTex,bumpMap:woodTex,bumpScale:.015}:{}),
    tile:mat("#4a5359",.64,tileTex?{map:tileTex,bumpMap:tileTex,bumpScale:.026}:{}),
    tileRidge:mat("#888e92",.74,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.016}:{}),
    tileRim:mat("#9ba2a8",.70),
    frieze:friezeTex?new T.MeshStandardMaterial({map:friezeTex,roughness:.52}):mat("#2c5a8a",.64),
    bronze:mat("#484237",.36,{metalness:.66}),
    cannonIron:mat("#373c40",.42,{metalness:.58}),
    darkMetal:mat("#2b2f33",.48,{metalness:.52}),
    doorShadow:mat("#231915",.94),
    water:mat("#2e6156",.16,{metalness:.26}),
    waterBed:mat("#1f423b",.95),
    waterfall:mat("#d8ece8",.26,{transparent:true,opacity:.78,depthWrite:false}),
    ground:mat("#e2e0d4",.94,{vertexColors:true,...(stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.035}:{})}),
    moss:mat("#5c873e",.92),
    soil:mat("#6b5c49",.96),
    taihuRock:mat("#b6b8b1",.88,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.048}:{}),
    ruinRock:mat("#757664",.94,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.055}:{}),
    whiteStone:mat("#ecebe4",.80,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.014}:{}),
    lotusPad:mat("#4b843b",.84,{side:T.DoubleSide}),
    lotusPink:mat("#ef8fb0",.70),
    lotusWhite:mat("#faf6ee",.74),
    bark:mat("#64513f",.94),
    bamboo:mat("#6a8a3e",.72),
    lanternRed:mat("#d22f24",.42,{emissive:"#b51e16",emissiveIntensity:.38}),
    lanternGlow:mat("#ffd27d",.32,{emissive:"#ffae42",emissiveIntensity:.95}),
    interiorGlow:mat("#ffe2a8",.52,{emissive:"#f4ae4c",emissiveIntensity:.45}),
    glass:mat("#c9d9d8",.24,{metalness:.20}),
  };
  const greens=["#436d37","#527d41","#365f32","#5f8a48","#4a763a","#6a924a"].map(c=>mat(c,.90));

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
    // Exact sunken South Gate Remnants archaeological pit
    if(pointIn(x,z,RUINS_POLY))return Y_RUINS;
    // Exact Southern Pond basin (slight shore buffer so water never clips terrain)
    if(pointIn(x,z,SOUTH_POND)||distPoly(x,z,SOUTH_POND)<1.8)return .15;
    // Exact Upper West Pond basin (generous buffer along narrow stream arm so water stays 100% open!)
    if(pointIn(x,z,UPPER_POND)||distPoly(x,z,UPPER_POND)<2.3)return 3.22;

    // Smooth regional terrace base rising gently from south/SW (~1.6 m) to north/NE (~3.5 m)
    let y=1.85+clamp((25-z)/120,0,1)*1.55+clamp((x+30)/160,0,1)*.55;

    // Flat paved South Gate Plaza, Bronze Model Plaza, Kuixing, Yamen, Four Seasons, Six Arts
    if(x>=-44&&x<=55&&z>=-30&&z<=65){
      let target=Y_PLAZA;
      if(x>=10&&x<=31&&z>=-27&&z<=22){
        // Keep terrain cleanly below Yamen paved halls & courtyards so zero grass ever pokes through!
        target=(z>13?Y_YAMEN_1:(z>-7?Y_YAMEN_2:Y_YAMEN_3))-.35;
      }else if(x>=8&&x<=34&&z>22&&z<=34){
        target=Y_YAMEN_FORE-.04;
      }else if(x>=-44&&x<=-10&&z>=-6&&z<=32){
        target=Y_SIXARTS;
      }
      const dRuins=distPoly(x,z,RUINS_POLY);
      if(dRuins<2.6)target=Y_PLAZA;
      const edge=Math.min(x-(-44),55-x,z-(-30),65-z);
      y=mix(y,target,smooth(edge,0,6.5));
    }

    // Western Upper Pond terrace & corridor shelf (North of waterfall retaining wall at z ~ 28.5)
    if(x<-45&&z<28.5&&z>-44){
      const wBlend=smooth(28.5-z,0,3.2)*smooth(-45-x,0,8.0);
      y=mix(y,Y_WEST_CORR,wBlend);
    }
    // Lower promenade south of Southern Pond
    if(x<-36&&z>=28.5){
      const dSP=distPoly(x,z,SOUTH_POND);
      const sBlend=smooth(z-28.5,0,3.5);
      y=mix(y,dSP<5?1.35:1.65,sBlend*.88);
    }

    // Scenic Jiangnan mounds (Mountain View rockery hillock, Hill Top mound, Northern wooded ridge)
    y+=hill(x,z,54,-5,24,2.45);
    y+=hill(x,z,82.5,37.2,26,3.35);
    y+=hill(x,z,-14,-44,24,1.85);
    y+=hill(x,z,66,-68.5,20,1.45);

    // Level Zodiac & Chess garden terraces
    if(x>=33&&x<=53&&z>=-58&&z<=-42){
      const e=Math.min(x-33,53-x,z-(-58),-42-z);
      y=mix(y,Y_CHESS,smooth(e,0,3.5));
    }
    if(x>=46&&x<=82&&z>=-40&&z<=-14){
      const e=Math.min(x-46,82-x,z-(-40),-14-z);
      y=mix(y,Y_ZODIAC,smooth(e,0,4.5));
    }
    // Level Mountain View Pavilion & Hill Top pads
    if(Math.hypot(x-54,z+5.3)<8.2)y=mix(y,Y_MTV,smooth(8.2-Math.hypot(x-54,z+5.3),0,2.5));
    if(Math.hypot(x-82.5,z-37.2)<6.5)y=mix(y,Y_HILLTOP,smooth(6.5-Math.hypot(x-82.5,z-37.2),0,2.2));

    return clamp(y,.15,6.2);
  }

  // Local coordinate frame helper (for rotated pavilions, halls & walls)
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

  const closeQueue={
    roofRibs:[],
    plaques:[],
    finials:[],
    taihuRocks:[],
    redLanterns:[],
    wallLamps:[],
    gardenBenches:[],
  };

  // =========================================================================
  // 1. CONTINUOUS PARK TERRAIN, PERIMETER BRICK WALL & HISTORIC GATES
  // =========================================================================
  {
    const step=far?5.2:2.6,x0=-132,x1=128,z0=-100,z1=98;
    const cols=Math.ceil((x1-x0)/step)+1,rows=Math.ceil((z1-z0)/step)+1;
    const pos=[],uv=[],color=[],idx=[],ins=[];
    const cGrass=new T.Color("#5c8142"),cLush=new T.Color("#4a7038"),cPlaza=new T.Color("#c4c3bb"),cBed=new T.Color("#3b5548");
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const x=x0+i*step,z=z0+j*step,y=groundY(x,z);
      const inP=pointIn(x,z,PARK_POLY);
      ins.push(inP);
      let colC=cGrass.clone().lerp(cLush,.5+.42*Math.sin(x*.09+z*.07));
      const inPlaza=(x>=-8&&x<=55&&z>=20&&z<=65&&!pointIn(x,z,RUINS_POLY))||(x>=-44&&x<=-18&&z>=-4&&z<=32)||(x>=34&&x<=51&&z>=-56&&z<=-44);
      if(pointIn(x,z,SOUTH_POND)||pointIn(x,z,UPPER_POND))colC=cBed.clone();
      else if(pointIn(x,z,RUINS_POLY))colC=new T.Color("#63943c");
      else if(inPlaza)colC=cPlaza.clone();
      colC.multiplyScalar(.92+.14*Math.sin(x*.23-z*.19));
      pos.push(x,y,z);uv.push(x*.18,z*.18);color.push(colC.r,colC.g,colC.b);
    }
    for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){
      const a=j*cols+i,b=a+cols;
      if(ins[a]&&ins[b]&&ins[a+1])idx.push(a,b,a+1);
      if(ins[b]&&ins[b+1]&&ins[a+1])idx.push(a+1,b,b+1);
    }
    const tg=new T.BufferGeometry();
    tg.setIndex(idx);
    tg.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    tg.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    tg.setAttribute("color",new T.Float32BufferAttribute(color,3));
    tg.computeVertexNormals();
    mesh(ground,m.ground,tg,false);
  }

  // Park perimeter grey-brick retaining wall & tile-coped boundary wall with real gate openings
  const gateOpenings=[
    {x:17.9,z:64.0,r:3.2,name:"south"},   // South Gate (南門)
    {x:114.8,z:-2.9,r:3.4,name:"east"},   // East Gate (東正門)
    {x:-16.0,z:-55.0,r:3.2,name:"north"}, // North Gate (北門)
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
      // Continuous masonry skirt from Y=0.0 to terrain edge (seals park cleanly on Mapbox)
      quad(ground,m.qingBrickDark,[v(ax,0,az),v(bx,0,bz),v(bx,yb+.12,bz),v(ax,ya+.12,az)],null,outN);
      // Park grey-brick boundary garden wall above retaining skirt (skip at entrance gates!)
      if(gateOpenings.some(g=>Math.hypot(mx-g.x,mz-g.z)<g.r))continue;
      const wh=1.65;
      quad(arch,m.qingBrick,[v(ax,ya,az),v(bx,yb,bz),v(bx,yb+wh,bz),v(ax,ya+wh,az)],null,outN);
      quad(arch,m.qingBrick,[v(ax,ya,az),v(ax,ya+wh,az),v(bx,yb+wh,bz),v(bx,yb,bz)],null,outN.clone().negate());
      beam(arch,m.tile,v(ax,ya+wh+.08,az),v(bx,yb+wh+.08,bz),.42,.48);
    }
  }

  // Twin massive grey-brick stone-faced historic entrance piers (South Gate 南門/九龍寨城, East Gate, North Gate)
  function buildGatePiers(cx,cz,yaw,leftTxt,rightTxt,gap=4.4){
    const y0=groundY(cx,cz);
    const f=localFrame(arch,cx,y0,cz,yaw);
    // Stepped stone threshold down to perimeter datum
    f.box(m.pavingDark,0,-.06,0,gap+2.8,.16,3.2);
    for(const s of [-1,1]){
      const px=s*(gap*.5+.65);
      f.box(m.qingBrickDark,px,.24,0,1.42,.48,1.38);
      f.box(m.qingBrick,px,1.72,0,1.22,2.55,1.18);
      f.box(m.qingBrickDark,px,3.15,0,1.38,.36,1.34);
      f.box(m.graniteDark,px,3.40,0,1.48,.16,1.44);
      // Stone recessed tablet face on south/exterior side
      f.box(m.graniteLight,px,1.76,.60,.74,2.10,.06);
      if(!far){
        // Open black wrought-iron double gate leaves swung inward
        f.box(m.darkMetal,px-s*.62,1.18,-.85,.08,2.10,1.55);
        for(let k=0;k<5;k++)f.box(m.darkMetal,px-s*.62,1.18,-.22-k*.32,.04,1.95,.04);
      }
      const pWorld=f.toW(px,1.76,.64);
      closeQueue.plaques.push({
        x:pWorld.x,y:pWorld.y,z:pWorld.z,yaw,w:.68,h:1.96,
        text:s<0?leftTxt:rightTxt,vertical:true,reverse:false,bg:"#a9aba4",ink:"#4d524f",stone:true
      });
    }
  }
  buildGatePiers(18.6,64.0,-.12,"南門","九龍寨城",4.5);
  buildGatePiers(114.6,-2.8,PI*.5-.2,"東正門","九龍寨城公園",4.6);
  buildGatePiers(-16.2,-55.5,PI-.15,"北門","九龍寨城",4.2);

  // Clean paved granite plazas (South Gate Plaza, Yamen Forecourt, Six Arts Terrace, Chess Garden)
  function flatPlaza(x0,z0,x1,z1,y,matP=m.paving,holes=[]){
    const poly=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
    mesh(ground,matP,polygonGeo(poly,y,holes,.24),false);
  }
  // Main South Gate & Model Plaza (with exact hole cut out for the sunken South Gate Remnants pit!)
  flatPlaza(1.4,24.0,54.5,64.2,Y_PLAZA+.02,m.paving,[RUINS_POLY]);
  // Kuixing & Guibi courtyard west of moon-gate wall
  flatPlaza(-10.5,35.5,1.4,54.8,Y_PLAZA+.02,m.paving);
  // Yamen forecourt & axial dark-granite runner strip leading straight to Yamen steps
  flatPlaza(8.5,21.5,33.5,34.5,Y_YAMEN_FORE+.02,m.paving);
  box(ground,m.pavingDark,20.2,Y_YAMEN_FORE+.04,28.5,3.2,.05,13.5);
  // Six Arts Terrace paved plaza
  flatPlaza(-43.0,-3.8,-18.8,31.2,Y_SIXARTS+.02,m.paving);
  // Kwong Yam Square (Garden of Four Seasons central paved court)
  flatPlaza(-10.5,-6.5,8.5,26.5,Y_PLAZA+.03,m.graniteLight);

  // =========================================================================
  // 2. REUSABLE JIANGNAN ARCHITECTURE BUILDERS (Curved Roofs, Moon Gates, Corridors)
  // =========================================================================
  function jiangnanRoof(f,w,d,eaveY,rise,opt={}){
    const {kind="xieshan",flare=.48,ridgeRatio=.56,finialScale=0,ribs=false,yamenRidge=false}=opt;
    const hw=w*.5,hd=d*.5,rl=kind==="cuanjian"?0:(kind==="yingshan"?hw:hw*ridgeRatio);
    const nx=far?6:14,nz=far?3:6;
    const ridgeY=eaveY+rise;

    // Front & back curved catenary slopes with authentic watertight Chinese xieshan gable-and-hip geometry!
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
        f.quad(m.tile,[p00,p10,p11,p01],[[u0*4,t0*2],[u1*4,t0*2],[u1*4,t1*2],[u0*4,t1*2]],UP);
        // Dark eave underside soffit
        const off=v(0,-.12,0);
        f.quad(m.timberDark,[p00.clone().add(off),p01.clone().add(off),p11.clone().add(off),p10.clone().add(off)],null,v(0,-1,0));
      }
      if(!far&&ribs)closeQueue.roofRibs.push({f,ptFn:(u,t)=>slopePt(u,t,sz),spanW:w});
    }

    // Side hips (xieshan / cuanjian) or gable walls (yingshan)
    if(kind==="yingshan"){
      for(const sx of [-1,1]){
        const x=sx*hw;
        f.quad(m.qingBrick,[v(x,eaveY-.08,-hd),v(x,eaveY-.08,hd),v(x,ridgeY,0)],null,v(sx,0,0));
        // Raised Lingnan plaster gable verge coping (博風灰塑脊)
        f.beam(m.plaster,v(x,eaveY+flare*.6,-hd),v(x,ridgeY+.14,0),.22,.22);
        f.beam(m.plaster,v(x,eaveY+flare*.6,hd),v(x,ridgeY+.14,0),.22,.22);
      }
    }else{
      // Watertight curved side hip slopes sharing exact corner curve slopePt(uEnd, t, sz) -> ZERO corner gap!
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
          f.quad(m.tile,[p00,p10,p11,p01],null,v(sx,.6,0));
          const off=v(0,-.11,0);
          f.quad(m.timberDark,[p00.clone().add(off),p01.clone().add(off),p11.clone().add(off),p10.clone().add(off)],null,v(0,-1,0));
        }
        // Vertical white plaster xieshan gable tympanum (山花) sitting cleanly at x = sx * rl!
        if(kind==="xieshan"){
          const gx=sx*rl,gy=eaveY+rise*(hipStart**1.38),gd=hd*(1-hipStart);
          f.quad(m.plaster,[v(gx,gy,-gd),v(gx,gy,gd),v(gx,ridgeY,0)],null,v(sx,0,0));
          f.beam(m.tileRidge,v(gx,gy,-gd),v(gx,ridgeY+.08,0),.18,.20);
          f.beam(m.tileRidge,v(gx,gy,gd),v(gx,ridgeY+.08,0),.18,.20);
        }
        // Sweeping curved diagonal corner hip ridges (戧脊)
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

    // Main horizontal ridge (or Blender Lingnan boat-shaped plaster ridge on Yamen halls!)
    if(rl>.1){
      if(yamenRidge&&!far){
        // Close mode replaces main ridge with Blender kwcParkYamenRidge!
      }else{
        f.beam(m.tileRidge,v(-rl,ridgeY+.10,0),v(rl,ridgeY+.10,0),.24,.30);
        if(yamenRidge){
          // Lightweight far-LOD boat-ridge silhouette
          f.box(m.plaster,-rl-.15,ridgeY+.36,0,.35,.44,.22);
          f.box(m.plaster,rl+.15,ridgeY+.36,0,.35,.44,.22);
        }
      }
    }
    if(finialScale>0){
      const fp=f.toW(0,ridgeY+.08,0);
      if(far)col(arch,m.tileRidge,fp.x,fp.y+.65*finialScale,fp.z,.16*finialScale,1.3*finialScale);
      else closeQueue.finials.push({x:fp.x,y:fp.y,z:fp.z,scale:finialScale});
    }
  }

  // Genuine pierced circular Moon Gate garden wall (月洞門白粉牆, NEVER a fake painted circle!)
  function moonGateWall(x,y,z,yaw,len,h,gateOffset=0,gateR=1.22,stepped=false){
    const f=localFrame(arch,x,y,z,yaw);
    const hl=len*.5,gx=gateOffset,th=.44;
    const leftEnd=gx-gateR,rightStart=gx+gateR;
    // Left solid whitewashed wall segment
    if(leftEnd>-hl+.1){
      const lw=leftEnd-(-hl),lx=(-hl+leftEnd)*.5;
      f.box(m.graniteDark,lx,.22,0,lw,.44,th+.06);
      f.box(m.plaster,lx,h*.5+.1,0,lw,h-.2,th);
      f.box(m.tile,lx,h+.16,0,lw+.12,.22,th+.36);
      f.box(m.tileRidge,lx,h+.30,0,lw+.14,.12,.24);
    }
    // Right solid whitewashed wall segment
    if(hl>rightStart+.1){
      const rw=hl-rightStart,rx=(rightStart+hl)*.5;
      f.box(m.graniteDark,rx,.22,0,rw,.44,th+.06);
      f.box(m.plaster,rx,h*.5+.1,0,rw,h-.2,th);
      f.box(m.tile,rx,h+.16,0,rw+.12,.22,th+.36);
      f.box(m.tileRidge,rx,h+.30,0,rw+.14,.12,.24);
    }
    // Pierced circular Moon Gate spandrel bay (cx=gx, cy=gateR + 0.08 -> open round tunnel!)
    const cy=gateR+.06,topH=stepped?h+2.35:h;
    const archSegs=far?10:20;
    const gBayW=gateR*2+.16;
    // Spandrel infill triangles between circle perimeter and rectangular outer portal frame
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
    // Inner circular granite/dark-brick portal reveal ring (open right through!)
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
    // Header lintel wall above circular arch + stepped horse-head wall coping (馬頭牆)
    const archTop=cy+gateR;
    if(topH>archTop+.05){
      f.box(m.plaster,gx,(archTop+topH)*.5,0,gBayW,topH-archTop+.08,th);
    }
    if(stepped){
      // Tall stepped horse-head wall crown rising cleanly ABOVE Kuixing roof center (kuixing.jpg & south_gate_ruins.jpg!)
      f.box(m.plaster,gx,h+1.18,0,gBayW+2.15,2.38,th+.04);
      f.box(m.granite,gx,topH+.08,0,gBayW+2.35,.22,th+.22);
      f.box(m.tile,gx,topH+.28,0,gBayW+2.55,.26,th+.52);
      f.box(m.tileRidge,gx,topH+.46,0,gBayW+2.42,.18,.30);
      for(const s of [-1,1]){
        f.box(m.plaster,gx+s*(gBayW*.5+1.82),h+.68,0,1.72,1.38,th+.02);
        f.box(m.granite,gx+s*(gBayW*.5+1.82),h+1.38,0,1.88,.18,th+.18);
        f.box(m.tile,gx+s*(gBayW*.5+1.82),h+1.54,0,2.02,.22,th+.44);
      }
    }else{
      f.box(m.tile,gx,topH+.16,0,gBayW+.2,.22,th+.36);
      f.box(m.tileRidge,gx,topH+.30,0,gBayW+.2,.12,.24);
    }
    // Carved grey lattice window (花窗) in solid wings when wide enough
    if(!far){
      for(const wx of [gx-gateR-2.6,gx+gateR+2.6]){
        if(wx>-hl+1.1&&wx<hl-1.1){
          f.box(m.graniteDark,wx,1.85,0,1.15,1.15,th+.06);
          f.box(m.doorShadow,wx,1.85,0,.92,.92,th+.08);
          f.box(m.graniteLight,wx,1.85,0,.92,.09,th+.10);
          f.box(m.graniteLight,wx,1.85,0,.09,.92,th+.10);
          f.box(m.graniteLight,wx,1.85,0,.64,.64,th+.09,PI*.25);
        }
      }
    }
    return f;
  }

  // Whitewashed Jiangnan tile-coped wall along polyline
  function gardenWallLine(pts,h=2.75,baseOff=0,plasterWall=true){
    for(let i=0;i<pts.length-1;i++){
      const [ax,az]=pts[i],[bx,bz]=pts[i+1];
      const len=Math.hypot(bx-ax,bz-az);
      if(len<.3)continue;
      const yaw=Math.atan2(bx-ax,bz-az)-PI*.5;
      const mx=(ax+bx)*.5,mz=(az+bz)*.5,y0=groundY(mx,mz)+baseOff;
      const f=localFrame(arch,mx,y0,mz,yaw);
      f.box(m.graniteDark,0,.22,0,len+.08,.44,.42);
      f.box(plasterWall?m.plaster:m.qingBrick,0,h*.5+.1,0,len+.04,h-.2,.36);
      f.box(m.tile,0,h+.14,0,len+.24,.20,.68);
      f.box(m.tileRidge,0,h+.28,0,len+.24,.12,.22);
    }
  }

  // Covered Jiangnan Zigzag Corridor (曲廊) following OSM polyline
  function coveredCorridor(pts,yFn,width=2.6,colH=2.95,wallSide=1){
    for(let i=0;i<pts.length-1;i++){
      const [ax,az]=pts[i],[bx,bz]=pts[i+1];
      const len=Math.hypot(bx-ax,bz-az);
      if(len<.5)continue;
      const yaw=Math.atan2(bx-ax,bz-az)-PI*.5;
      const mx=(ax+bx)*.5,mz=(az+bz)*.5,y0=typeof yFn==="number"?yFn:yFn(mx,mz);
      const f=localFrame(arch,mx,y0,mz,yaw);
      // Stone floor curb
      f.box(m.graniteLight,0,.08,0,len+.12,.16,width+.24);
      // Whitewashed back wall on outer side (if wallSide != 0)
      if(wallSide!==0){
        f.box(m.plaster,0,colH*.52,wallSide*(width*.48),len+.06,colH,.26);
        // Dark timber fretwork frieze along open garden side
        f.box(m.timber,0,colH-.14,-wallSide*(width*.46),len+.12,.22,.16);
      }
      // Open-side mahogany columns & benches
      const nCols=Math.max(2,Math.round(len/3.2));
      for(let k=0;k<=nCols;k++){
        const cx=mix(-len*.48,len*.48,k/nCols);
        for(const s of (wallSide===0?[-1,1]:[-wallSide])){
          f.col(m.whiteStone,cx,.14,s*(width*.46),.16,.24);
          f.col(m.timber,cx,colH*.5+.12,s*(width*.46),.11,colH);
        }
        if(k<nCols&&!far){
          const bxMid=mix(-len*.48,len*.48,(k+.5)/nCols);
          f.box(m.timberRed,bxMid,colH-.42,-wallSide*(width*.46),len/nCols-.3,.24,.08);
        }
      }
      // Pitched grey barrel-tile corridor roof
      const rw=width+1.25,rH=1.05;
      for(const sz of [-1,1]){
        f.quad(m.tile,[
          v(-len*.52,colH-.05,sz*rw*.5),v(len*.52,colH-.05,sz*rw*.5),
          v(len*.52,colH+rH,0),v(-len*.52,colH+rH,0)
        ],null,UP);
      }
      f.beam(m.tileRidge,v(-len*.52,colH+rH+.08,0),v(len*.52,colH+rH+.08,0),.18,.22);
    }
  }

  // Carved pale granite garden balustrade (石欄杆)
  function stoneBalustrade(x0,z0,x1,z1,y,h=.88){
    const len=Math.hypot(x1-x0,z1-z0);
    if(len<.25)return;
    const yaw=Math.atan2(x1-x0,z1-z0)-PI*.5;
    const f=localFrame(arch,(x0+x1)*.5,y,(z0+z1)*.5,yaw);
    f.box(m.graniteLight,0,h,0,len+.08,.11,.15);
    f.box(m.granite,0,.14,0,len,.20,.17);
    f.box(m.graniteLight,0,h*.52,0,len,.44,.08);
    const n=Math.max(2,Math.round(len/1.6));
    for(let i=0;i<=n;i++){
      const px=mix(-len*.5,len*.5,i/n);
      f.box(m.graniteLight,px,h*.52,0,.16,h+.18,.18);
      if(!far)f.box(m.whiteStone,px,h+.14,0,.18,.12,.18);
    }
  }

  // =========================================================================
  // 3. CENTERPIECE: 1847 FORMER YAMEN BUILDING (前九龍寨城衙門, 3 Halls, 2 Courtyards)
  // =========================================================================
  {
    const YX=20.2;
    // --- A. YAMEN FRONT HALL (前殿, z: 14.6..21.6, floor Y = 2.65 m) ---
    const fFront=localFrame(arch,20.05,Y_YAMEN_1,18.1,0);
    // Granite raised podium & 4 broad front entrance steps down to Yamen forecourt (Y = 2.15)
    fFront.box(m.granite,0,-.26,0,13.3,.52,7.15);
    fFront.box(m.graniteLight,0,-.02,0,13.45,.08,7.25);
    for(let s=0;s<4;s++){
      fFront.box(m.graniteLight,0,-.06-s*.125,3.72+s*.36,3.4,.13,.38);
    }
    // Side walls (east & west Qing grey-brick gable walls extending to the front veranda line)
    for(const sx of [-1,1]){
      fFront.box(m.qingBrick,sx*6.38,2.15,0,.36,4.30,7.02);
      // White plaster gable shoulder trim matching yamen_front.jpg
      fFront.box(m.plaster,sx*6.46,4.15,3.45,.26,.48,.24);
    }
    // Recessed main entrance wall (凹斗式退縮青磚正門牆 at z = +1.75 inside porch!)
    // Left & right solid grey-brick wall wings leaving OPEN central doorway (x in [-1.18, +1.18], h = 2.95 m!)
    fFront.box(m.qingBrick,-3.72,2.15,1.72,5.08,4.30,.36);
    fFront.box(m.qingBrick,3.72,2.15,1.72,5.08,4.30,.36);
    fFront.box(m.qingBrick,0,3.68,1.72,2.60,1.24,.36); // wall above doorway lintel
    // Granite door surround (jambs + lintel carved with permanent "ALMSHOUSE")
    fFront.box(m.graniteLight,-1.28,1.52,1.82,.26,3.04,.38);
    fFront.box(m.graniteLight,1.28,1.52,1.82,.26,3.04,.38);
    fFront.box(m.graniteLight,0,3.06,1.82,2.82,.38,.40);
    // Open rear wall of Front Hall (aligned doorway opening straight into Front Courtyard!)
    fFront.box(m.qingBrick,-3.85,2.15,-3.35,4.82,4.30,.32);
    fFront.box(m.qingBrick,3.85,2.15,-3.35,4.82,4.30,.32);
    fFront.box(m.qingBrick,0,3.68,-3.35,2.90,1.24,.32);

    // TWO signature tall SQUARE GRANITE PILLARS framing the front veranda (yamen_entrance.jpg!)
    for(const sx of [-1,1]){
      const px=sx*2.65,pz=3.26;
      fFront.box(m.granite,px,.26,pz,.56,.52,.56);     // stepped moulded plinth base
      fFront.box(m.graniteLight,px,.56,pz,.48,.14,.48);
      fFront.box(m.graniteLight,px,2.35,pz,.36,3.52,.36); // monolithic pale-granite shaft
      // Exposed heavy dark timber veranda beams tying pillars back to brick wall
      fFront.box(m.timberDark,px,3.78,2.52,.22,.26,1.65);
      fFront.box(m.timberDark,sx*4.52,3.45,2.58,3.4,.14,.14); // lantern hanging bar
    }
    // Front eave timber fascia & signature BLUE-AND-WHITE CERAMIC SCROLL FRIEZE (青花卷草飾帶)
    fFront.box(m.timberDark,0,4.16,3.46,12.8,.22,.22);
    fFront.box(m.frieze,0,4.06,3.58,12.75,.28,.06);
    // 8 Hanging red silk lanterns under left & right front veranda bays!
    for(const lx of [-5.4,-4.6,-3.8,-3.1,3.1,3.8,4.6,5.4]){
      const wp=fFront.toW(lx,3.12,2.60);
      closeQueue.redLanterns.push({x:wp.x,y:wp.y,z:wp.z,r:.22,h:.28});
    }
    // Authentic Yamen Front Hall Roof (hard gable 硬山頂 + Blender Lingnan boat-shaped ridge!)
    jiangnanRoof(fFront,13.4,7.6,4.24,2.15,{kind:"yingshan",flare:.28,ribs:true,yamenRidge:true});

    // Permanent ALMSHOUSE lintel plaque & flanking wooden couplet boards
    closeQueue.plaques.push({
      x:20.05,y:Y_YAMEN_1+3.06,z:18.1+2.03,yaw:0,w:2.35,h:.34,
      text:"ALMSHOUSE",vertical:false,reverse:false,bg:"#dcdad0",ink:"#25292d",latin:true
    });
    closeQueue.plaques.push({
      x:20.05+1.66,y:Y_YAMEN_1+1.78,z:18.1+1.94,yaw:0,w:.38,h:2.55,
      text:"西母不能臣域外龍兒幽恨敢隨孤夢去",vertical:true,reverse:false,bg:"#592720",ink:"#1a1412"
    });
    closeQueue.plaques.push({
      x:20.05-1.66,y:Y_YAMEN_1+1.78,z:18.1+1.94,yaw:0,w:.38,h:2.55,
      text:"離人應已老村中燕子多情還覓故城來",vertical:true,reverse:false,bg:"#592720",ink:"#1a1412"
    });
    // Small green-roofed red guided tour notice box on right of doorway (yamen_entrance.jpg!)
    fFront.box(m.graniteDark,2.38,.45,2.08,.06,.90,.06);
    fFront.box(m.lanternRed,2.38,1.12,2.08,.56,.78,.10);
    fFront.box(m.moss,2.38,1.58,2.08,.68,.18,.24);

    // TWO 1802 Qing Coastal Defense Cannons on X-braced dark timber carriages & granite plinths!
    for(const cx of [13.5,26.8]){
      const cz=24.8;
      // Low granite base plinth
      box(arch,m.graniteLight,cx,Y_YAMEN_FORE+.12,cz,1.45,.24,2.35);
      // Heavy 4-post X-braced timber naval/fortress gun carriage (matching yamen_cannon.jpg!)
      for(const sx of [-.38,.38]){
        box(arch,m.timberDark,cx+sx,Y_YAMEN_FORE+.66,cz-.58,.14,.84,.14);
        box(arch,m.timberDark,cx+sx,Y_YAMEN_FORE+.62,cz+.58,.14,.76,.14);
        box(arch,m.timberDark,cx+sx,Y_YAMEN_FORE+.32,cz,.14,.14,1.38);
        box(arch,m.timberDark,cx+sx,Y_YAMEN_FORE+.98,cz,.16,.18,1.48);
        beam(arch,m.timberDark,v(cx+sx,Y_YAMEN_FORE+.34,cz-.56),v(cx+sx,Y_YAMEN_FORE+.92,cz+.56),.11,.11);
      }
      box(arch,m.timberDark,cx,Y_YAMEN_FORE+.34,cz-.58,.86,.14,.14);
      box(arch,m.timberDark,cx,Y_YAMEN_FORE+.34,cz+.58,.86,.14,.14);
      box(arch,m.timberDark,cx,Y_YAMEN_FORE+.90,cz-.18,.88,.16,.24);
      if(far){
        // Lightweight far-LOD barrel silhouette
        beam(arch,m.cannonIron,v(cx,Y_YAMEN_FORE+1.16,cz-.95),v(cx,Y_YAMEN_FORE+1.18,cz+1.15),.30,.30,cyl);
      }
    }

    // --- B. FRONT COURTYARD & SIDE WINGS (前院與東西廂房, z: 1.0..14.6) ---
    // Lower courtyard threshold (z: 12.2..14.6 at Y=2.65) -> 4 steps up to main courtyard (z: 1.0..12.2 at Y=3.15!)
    box(arch,m.paving,20.3,Y_YAMEN_1-.06,13.4,12.4,.14,2.8);
    for(let s=0;s<4;s++)box(arch,m.graniteLight,20.3,Y_YAMEN_1+.06+s*.125,12.1-s*.36,8.8,.13,.38);
    box(arch,m.paving,20.3,Y_YAMEN_2-.06,6.0,12.4,.14,10.5);
    box(arch,m.graniteLight,20.3,Y_YAMEN_2+.02,6.0,1.65,.04,10.5); // central stone runner

    // West Wing (grey brick inner courtyard wall with doors & upper wooden slatted windows — yamen_courtyard.jpg!)
    const fFW=localFrame(arch,14.15,Y_YAMEN_1,8.25,0);
    fFW.box(m.qingBrick,0,2.25,0,5.6,4.50,12.6);
    if(!far){
      for(const dz of [-4.0,-1.4,1.3,3.8]){
        fFW.box(m.doorShadow,2.82,1.15,dz,.08,2.15,1.05);
        fFW.box(m.timber,2.82,3.15,dz,.08,1.05,.88);
      }
    }
    jiangnanRoof(fFW,6.4,12.8,4.52,1.45,{kind:"yingshan",flare:.14});

    // East Wing (whitewashed plaster courtyard wall with brick jambs — yamen_courtyard.jpg!)
    const fFE=localFrame(arch,26.5,Y_YAMEN_1,8.25,0);
    fFE.box(m.qingBrick,0,2.25,0,5.6,4.50,12.6);
    fFE.box(m.plaster,-2.81,2.20,0,.08,4.35,12.2); // real whitewashed inner wall facing courtyard!
    if(!far){
      for(const dz of [-3.6,-.6,2.8]){
        fFE.box(m.doorShadow,-2.84,1.25,dz,.08,2.25,1.15);
      }
    }
    jiangnanRoof(fFE,6.4,12.8,4.52,1.45,{kind:"yingshan",flare:.14});

    // --- C. YAMEN MIDDLE HALL (中進大堂, cx=20.34, cz=-2.69, floor Y=3.15 m) ---
    const fMid=localFrame(arch,20.34,Y_YAMEN_2,-2.69,0);
    fMid.box(m.granite,0,-.18,0,14.4,.36,7.6);
    // Side grey-brick walls
    for(const sx of [-1,1])fMid.box(m.qingBrick,sx*6.95,2.30,0,.38,4.60,7.5);
    // Front open veranda colonnade (dark round timber columns on white granite drum bases)
    for(const cx of [-5.2,-2.4,2.4,5.2]){
      fMid.col(m.graniteLight,cx,.14,3.35,.22,.28);
      fMid.col(m.timberDark,cx,2.15,3.35,.15,3.85);
    }
    fMid.box(m.timberDark,0,4.18,3.38,14.1,.28,.24);
    fMid.box(m.frieze,0,4.10,3.52,14.0,.24,.06);
    // Iconic CARVED DARK-RED WOODEN SCREEN DOORS (屏門, z = +1.15, directly visible through Yamen front gate!)
    fMid.box(m.timberRed,0,1.95,1.15,5.15,3.85,.18);
    if(!far){
      // Pierced lattice panel highlights & gold/wood carving rhythm
      for(let k=-2;k<=2;k++){
        const dx=k*.96;
        fMid.box(m.timberDark,dx,1.95,1.25,.08,3.75,.08);
        if(k<2){
          fMid.box(m.timberWarm,dx+.48,2.35,1.26,.72,1.65,.06);
          fMid.box(m.interiorGlow,dx+.48,2.55,1.20,.56,1.15,.04); // backlit pierced carving glow!
        }
      }
      // Flanking side wall bays & rear hall passage
      for(const sx of [-1,1])fMid.box(m.qingBrick,sx*4.75,2.15,1.15,4.1,4.2,.30);
    }
    // 6 hanging red silk lanterns across Middle Hall front veranda (yamen_courtyard.jpg!)
    for(const lx of [-3.6,-2.1,-.7,.7,2.1,3.6]){
      const wp=fMid.toW(lx,3.45,3.32);
      closeQueue.redLanterns.push({x:wp.x,y:wp.y,z:wp.z,r:.22,h:.28});
    }
    // Rear wall of Middle Hall opening to Rear Courtyard
    fMid.box(m.qingBrick,-4.1,2.25,-3.6,5.6,4.5,.32);
    fMid.box(m.qingBrick,4.1,2.25,-3.6,5.6,4.5,.32);
    fMid.box(m.qingBrick,0,3.80,-3.6,2.8,1.4,.32);
    jiangnanRoof(fMid,14.8,8.4,4.55,2.45,{kind:"yingshan",flare:.32,ribs:true,yamenRidge:true});

    // --- D. REAR COURTYARD, REAR WINGS & REAR HALL (後院與後進, z: -26.5..-6.4, Y=3.45 m) ---
    box(arch,m.paving,20.4,Y_YAMEN_3-.08,-12.6,6.4,.18,12.5);
    for(const [wx,s] of [[15.85,-1],[24.95,1]]){
      const fRW=localFrame(arch,wx,Y_YAMEN_3,-12.57,0);
      fRW.box(m.qingBrick,0,1.95,0,3.8,3.90,12.3);
      if(!far){
        for(const dz of [-3.4,0,3.4]){
          fRW.box(m.timberDark,-s*1.92,1.65,dz,.08,1.25,.95); // wooden shuttered windows (yamen_rear.jpg!)
        }
      }
      jiangnanRoof(fRW,4.4,12.6,3.92,1.15,{kind:"yingshan",flare:.12});
    }
    // Rear Hall (後進, cx=20.39, cz=-22.59)
    const fRear=localFrame(arch,20.39,Y_YAMEN_3,-22.59,0);
    fRear.box(m.granite,0,-.15,0,13.1,.30,7.8);
    fRear.box(m.qingBrick,0,2.15,0,12.9,4.30,7.6);
    fRear.box(m.timberDark,0,1.35,3.82,2.15,2.55,.14); // dark timber arched/slatted door (yamen_rear.jpg)
    jiangnanRoof(fRear,13.4,8.2,4.32,2.15,{kind:"yingshan",flare:.28,ribs:true,yamenRidge:true});
  }

  // =========================================================================
  // 4. SOUTH GATE PLAZA: EXHIBITION SPIRIT WALL, 1:200 BRONZE MODEL & SOUTH GATE REMNANTS
  // =========================================================================
  {
    // --- A. Tile-Coped Stone Exhibition Spirit Wall (way 120319763: 九龍寨城公園碑記 / Walled City Cutaway Mural) ---
    const fStele=localFrame(arch,19.6,Y_PLAZA,51.7,-.06);
    // Raised planter & stone plinth
    fStele.box(m.graniteDark,0,.16,0,7.4,.32,1.38);
    fStele.box(m.granite,0,1.72,0,7.15,2.88,.88);
    fStele.box(m.graniteLight,0,3.26,0,7.48,.24,1.16);
    // Double pitched grey barrel-tile roof coping with corner scroll blocks (r12s_106.jpg & main_exhibit.jpg!)
    fStele.box(m.tile,0,3.52,0,7.62,.30,1.42);
    fStele.box(m.tileRidge,0,3.84,0,7.38,.36,.44);
    // Low hedged flowerbed framing south face
    fStele.box(m.moss,0,.38,.95,6.4,.52,.85);

    // --- B. Sloped Trapezoidal Granite Pedestal for 1:200 Cast Bronze Kowloon Walled City Model ---
    const fMod=localFrame(arch,19.74,Y_PLAZA,48.50,-.06);
    fMod.box(m.graniteDark,0,.46,0,2.75,.92,1.88);
    fMod.box(m.graniteLight,0,.96,0,2.85,.12,1.98);
    // Signature angled trapezoidal granite side cheeks (main_exhibit.jpg & south_gate_ruins.jpg!)
    for(const sx of [-1,1]){
      fMod.box(m.graniteLight,sx*1.32,1.12,.10,.22,.46,2.08);
      fMod.box(m.darkMetal,sx*1.32,1.36,.10,.14,.04,1.45); // sloped bronze info plaque on side wall
    }
    // Far-LOD placeholder block for the bronze city relief (close mode mounts Blender kwcParkBronzeModel!)
    if(far)fMod.box(m.bronze,0,1.14,0,1.65,.26,1.16);

    // --- C. Excavated Sunken South Gate Remnants (南門懷古, OSM way 263310044) ---
    const fRuins=localFrame(arch,44.75,Y_RUINS,53.50,.08);
    const rw=11.7,rd=12.0,pitH=Y_PLAZA-Y_RUINS; // 1.50 m genuine sunken depth!
    // Recessed lawn floor
    fRuins.box(m.moss,0,-.04,0,rw-.2,.08,rd-.2);
    // 4 inner weathered grey-brick retaining walls rising cleanly to Y_PLAZA rim with stone coping slabs!
    for(const sz of [-1,1]){
      fRuins.box(m.qingBrickDark,0,pitH*.5,sz*(rd*.5+.18),rw+.7,pitH,.42);
      fRuins.box(m.graniteDark,0,pitH+.05,sz*(rd*.5+.20),rw+.9,.12,.64);
    }
    for(const sx of [-1,1]){
      fRuins.box(m.qingBrickDark,sx*(rw*.5+.18),pitH*.5,0,.42,pitH,rd+.7);
      fRuins.box(m.graniteDark,sx*(rw*.5+.20),pitH+.05,0,.64,.12,rd+.9);
    }
    // Historic exposed mossy granite & concrete wall footings (matching south_gate_plaques.jpg & south_gate_old.jpg!)
    // Rear north-east structural footing grid + ancient granite flagstone paving strip
    for(const [fx,fz,fw,fh,fd] of [
      [-1.8,-2.2,1.3,1.25,1.2],[1.2,-2.2,1.2,1.35,1.2],[4.0,-2.0,1.1,1.15,1.2],
      [-1.5,.2,1.3,1.15,1.3],[1.6,.4,1.3,1.40,1.3],[3.9,.5,1.1,1.05,1.1],
    ]){
      fRuins.box(m.ruinRock,fx,fh*.5,fz,fw,fh,fd);
    }
    // Connecting weathered concrete foundation beams spanning the piers (seen clearly in south_gate_old.jpg!)
    fRuins.box(m.ruinRock,1.1,1.15,-2.15,6.8,.36,.42);
    fRuins.box(m.ruinRock,1.2,1.10,.35,6.2,.38,.44);
    fRuins.box(m.ruinRock,-1.65,1.08,-.95,.42,.36,3.2);
    fRuins.box(m.ruinRock,1.45,1.22,-.90,.44,.38,3.2);
    fRuins.box(m.ruinRock,3.95,1.02,-.75,.38,.34,3.0);
    // Ancient flagstone street slabs uncovered beneath the gate
    for(let k=0;k<7;k++)fRuins.box(m.granite,0,.04,-2.4+k*.48,2.1,.08,.36);
    for(let k=0;k<5;k++)fRuins.box(m.granite,-2.2,.04,1.8+k*.46,1.8,.08,.34,.45);
    // Corner brick access steps descending into the pit
    for(let s=0;s<6;s++)fRuins.box(m.qingBrick,-5.2,.14+s*.22,-4.8+s*.28,.92,.22,.28);
    // Low metal safety railing along outer edge of pit
    if(!far){
      for(const sz of [-1,1])fRuins.box(m.darkMetal,0,pitH+.48,sz*(rd*.5+.58),rw+1.1,.05,.05);
      for(const sx of [-1,1])fRuins.box(m.darkMetal,sx*(rw*.5+.58),pitH+.48,0,.05,.05,rd+1.1);
    }
  }

  // =========================================================================
  // 5. KUIXING HALF-PAVILION (魁星半亭), MOON-GATE WALL & GUIBI ROCK (歸璧石)
  // =========================================================================
  {
    // Stepped whitewashed Moon-Gate Wall along X = 1.4 facing east onto South Gate Plaza!
    // Yaw = +PI/2 so wall local +X runs north-south (-Z) and local +Z faces EAST (+X) onto South Gate Plaza!
    const fKWall=moonGateWall(1.42,Y_PLAZA,45.2,PI*.5,19.5,3.25,0,1.24,true);
    // Carved granite couplet pillars flanking the Moon Gate on the east face (south_gate_ruins.jpg!)
    for(const [off,txt] of [
      [-2.12,"其猶龍乎卜他年蛻化騰飛盡洗蠻煙蜃雨"],
      [2.12,"是知津也願從此源尋派溯平分蘇海韓潮"]
    ]){
      fKWall.box(m.granite,off,1.72,.30,.46,3.30,.24);
      const wp=fKWall.toW(off,1.72,.44);
      closeQueue.plaques.push({
        x:wp.x,y:wp.y,z:wp.z,yaw:PI*.5,w:.38,h:3.05,
        text:txt,vertical:true,reverse:false,bg:"#c4c1b7",ink:"#2f312f",stone:true
      });
    }
    // Small curved fan-shaped plaque above the Moon Gate (south_gate_ruins.jpg!)
    const fTop=fKWall.toW(0,2.92,.28);
    closeQueue.plaques.push({
      x:fTop.x,y:fTop.y,z:fTop.z,yaw:PI*.5,w:.86,h:.40,
      text:"歸璧",vertical:false,reverse:true,bg:"#4a4d4c",ink:"#e0dcd2"
    });

    // Kuixing Half-Pavilion timber structure on WEST side of moon-gate wall (x: -1.35..+1.35, z: 42.6..47.8)
    const fKuix=localFrame(arch,1.22,Y_PLAZA,45.2,0);
    // Dark espresso timber columns, carved fretwork fascia & low white stucco benches (kuixing.jpg!)
    for(const sz of [-1,1]){
      fKuix.box(m.plaster,-1.35,.44,sz*1.85,2.55,.88,.48);
      fKuix.box(m.timberWarm,-1.35,.91,sz*1.85,2.62,.08,.56); // wooden bench seat
      for(const cx of [-2.42,-.65]){
        fKuix.col(m.timber,cx,1.75,sz*1.92,.13,3.25);
        fKuix.col(m.timber,cx,1.75,sz*1.32,.13,3.25);
      }
      fKuix.box(m.timber,0,3.28,sz*1.92,5.0,.24,.18);
    }
    fKuix.box(m.timber,-2.42,3.28,0,.22,.26,4.25);
    // Pierced fretwork transom (掛落) framing the Moon Gate view
    if(!far){
      fKuix.box(m.timber,-2.42,2.92,0,.09,.44,2.55);
      fKuix.box(m.timber,-2.42,2.92,-1.62,.09,.44,.55);
      fKuix.box(m.timber,-2.42,2.92,1.62,.09,.44,.55);
    }
    // Far-LOD curved roof proxy (close mode mounts Blender kwcParkKuixingRoof!)
    if(far){
      fKuix.box(m.tile,-1.25,3.78,0,2.9,.55,5.8);
      fKuix.box(m.tileRidge,-1.25,4.15,0,.30,.32,6.4);
    }

    // Guibi Rock (歸璧石) nestled in natural Taihu rockery stones & shrubs directly west of Kuixing Moon Gate!
    closeQueue.taihuRocks.push({x:-6.44,y:Y_PLAZA-.10,z:45.52,s:.72,yaw:1.4});
    for(const [sx,sz,sr] of [[-7.3,44.4,.52],[-5.7,46.6,.48],[-7.1,46.7,.45],[-5.5,44.4,.42]]){
      inst(planting,greens[1],tuftGeo,sx,Y_PLAZA+.36,sz,sr,.38,sr,sx);
    }
    if(far)inst(arch,m.taihuRock,rockGeo,-6.44,Y_PLAZA+1.9,45.52,.95,1.75,1.25,.2);
  }

  // =========================================================================
  // 6. GARDEN OF FOUR SEASONS (廣蔭庭), SIX ARTS TERRACE (六藝台) & BAMBOO PAVILION (竹桐軒)
  // =========================================================================
  {
    // Connecting whitewashed Jiangnan garden walls enclosing Garden of Four Seasons (OSM exact walls!)
    gardenWallLine([[1.5,43.1],[2.3,27.1],[8.6,27.3],[8.8,18.7],[13.5,18.8]],3.15);
    gardenWallLine([[-10.1,9.3],[-9.3,0.4],[-18.6,-0.4],[-21.7,-0.6]],2.85);
    gardenWallLine([[-18.1,-5.3],[-17.3,-12.5],[-2.8,-11.2],[-2.6,-14.5],[1.5,-14.3],[2.2,-21.7],[13.9,-20.9]],2.85);
    gardenWallLine([[-27.4,-20.4],[-18.5,-16.8],[-12.1,-18.5],[-9.6,-24.0],[13.1,-35.2],[19.5,-42.7]],2.65);

    // Pierced circular Moon Gate entering Garden of Four Seasons from the south (OSM node 6101576376 at [-6.3, 26.7])
    moonGateWall(-5.0,Y_PLAZA,26.7,.04,14.4,3.05,-1.3,1.18,false);

    // Kwong Yam Square (Garden of Four Seasons) bonsai penjing stands & seasonal flowerbeds
    for(const [bx,bz] of [[-5.5,16.5],[-1.5,16.5],[3.5,16.5],[-5.5,9.5],[3.5,9.5],[-5.5,2.5],[3.5,2.5]]){
      box(arch,m.graniteLight,bx,Y_PLAZA+.45,bz,1.15,.85,1.15);
      box(arch,m.granite,bx,Y_PLAZA+.92,bz,1.30,.12,1.30);
      // Lingnan penjing bonsai cluster
      col(planting,m.bark,bx,Y_PLAZA+1.35,bz,.09,.75);
      inst(planting,greens[0],tuftGeo,bx+.18,Y_PLAZA+1.82,bz-.10,.55,.32,.48,.4);
      inst(planting,greens[2],tuftGeo,bx-.22,Y_PLAZA+1.65,bz+.16,.44,.26,.40,1.2);
    }
    // Small Four Seasons pavilion gallery on north edge (way 1348695121, cx=-12.24, cz=-3.96)
    {
      const fFS=localFrame(arch,-12.24,Y_PLAZA,-3.96,.08);
      fFS.box(m.plaster,0,1.65,-1.1,11.6,3.30,.32);
      for(const cx of [-5.2,-2.6,0,2.6,5.2])fFS.col(m.timber,cx,1.65,1.1,.13,3.25);
      jiangnanRoof(fFS,12.6,4.2,3.35,1.35,{kind:"xieshan",flare:.28});
    }

    // Bamboo Pavilion (竹桐軒, OSM way 263310103, cx=-15.29, cz=16.63, facing west onto Six Arts Terrace!)
    {
      const fBam=localFrame(arch,-15.3,Y_SIXARTS,16.65,-PI*.5+.08);
      // Raised pale granite platform + central entrance steps (bamboo_pav.jpg!)
      fBam.box(m.granite,0,.22,0,15.4,.44,9.6);
      fBam.box(m.graniteLight,0,.46,0,15.6,.08,9.8);
      fBam.box(m.graniteLight,0,.22,5.12,4.4,.28,.65);
      // 3-bay open front & back dark espresso round columns on white carved drum bases
      for(const cx of [-6.8,-4.6,-2.4,2.4,4.6,6.8]){
        for(const cz of [-4.2,4.2]){
          fBam.col(m.whiteStone,cx,.60,cz,.22,.24);
          fBam.col(m.timber,cx,2.30,cz,.15,3.45);
        }
      }
      // Side whitewashed screen walls with framed openings (bamboo_pav.jpg!)
      for(const sx of [-1,1]){
        fBam.box(m.plaster,sx*4.6,2.15,0,.24,3.20,6.8);
        fBam.box(m.timberDark,sx*4.6,2.15,0,.30,1.45,2.2); // framed window aperture
      }
      fBam.box(m.timber,0,3.88,4.2,14.2,.24,.20);
      fBam.box(m.timber,0,3.88,-4.2,14.2,.24,.20);
      if(!far){
        for(const lx of [-6.4,-4.5,-2.6,2.6,4.5,6.4]){
          const wp=fBam.toW(lx,3.42,4.35);
          closeQueue.redLanterns.push({x:wp.x,y:wp.y,z:wp.z,r:.22,h:.28});
        }
        const bp=fBam.toW(0,3.62,4.35);
        closeQueue.plaques.push({
          x:bp.x,y:bp.y,z:bp.z,yaw:-PI*.5+.08,w:2.25,h:.72,
          text:"竹桐軒",vertical:false,reverse:true,bg:"#2d241f",ink:"#d4bd82"
        });
      }
      jiangnanRoof(fBam,17.2,11.6,4.05,2.45,{kind:"xieshan",flare:.52,ribs:true});
    }

    // Six Arts Terrace perimeter low whitewashed wall & central Jackie Pullinger Rockery ([-35.7, 8.6])
    gardenWallLine([[-43.2,30.8],[-41.2,-0.5],[-37.8,-4.2],[-18.5,-3.6]],2.45);
    closeQueue.taihuRocks.push({x:-35.7,y:Y_SIXARTS,z:8.6,s:1.45,yaw:.6});
    if(far)inst(arch,m.taihuRock,rockGeo,-35.7,Y_SIXARTS+1.4,8.6,1.6,1.4,1.3,.4);
  }

  // =========================================================================
  // 7. WESTERN SCENIC PONDS, LUNG NAM PAVILION, ZIGZAG BRIDGE, WATERFALL & WEST CORRIDOR
  // =========================================================================
  {
    // --- A. Southern Pond & Upper Pond Water Surfaces + Natural Stone Embankments ---
    mesh(ground,m.waterBed,polygonGeo(SOUTH_POND,.18),false);
    const sWater=mesh(ground,m.water,polygonGeo(SOUTH_POND,Y_POND_S),false);
    sWater.name="kwc_south_pond_water";

    mesh(ground,m.waterBed,polygonGeo(UPPER_POND,3.34),false);
    const uWater=mesh(ground,m.water,polygonGeo(UPPER_POND,Y_POND_U),false);
    uWater.name="kwc_upper_pond_water";

    // Natural granite shore curbing ringing both ponds
    for(const [poly,wy] of [[SOUTH_POND,Y_POND_S],[UPPER_POND,Y_POND_U]]){
      for(let i=0;i<poly.length;i++){
        const a=poly[i],b=poly[(i+1)%poly.length];
        const len=Math.hypot(b[0]-a[0],b[1]-a[1]);
        const n=Math.max(1,Math.ceil(len/(far?4.5:2.2)));
        const yaw=Math.atan2(b[0]-a[0],b[1]-a[1])-PI*.5;
        for(let k=0;k<n;k++){
          const x=mix(a[0],b[0],(k+.5)/n),z=mix(a[1],b[1],(k+.5)/n);
          box(ground,k%2?m.graniteDark:m.granite,x,wy+.06,z,len/n*1.04,.34,.72,yaw);
        }
      }
    }

    // --- B. Lung Nam Pavilion (龍南榭, cx=-79.1, cz=50.8) + Over-Water Terrace & Zigzag Stone Bridge! ---
    {
      const yawLN=.74; // matches OSM lungNam rotated 42.4 deg over Southern Pond (pond_bridge.jpg!)
      const fLN=localFrame(arch,-79.1,1.45,50.8,yawLN);
      // Granite deck & extended viewing terrace supported on square piers rising from pond water!
      const deckW=10.6,deckD=13.2;
      fLN.box(m.graniteLight,0,-.14,1.8,deckW,.28,deckD);
      for(const px of [-4.6,-1.6,1.6,4.6])for(const pz of [-4.0,-.6,2.8,6.2,8.0]){
        fLN.box(m.granite,px,-.66,pz,.48,1.25,.48);
      }
      // Carved white-granite balustrades ringing the over-water terrace (lung_nam.jpg & pond_bridge.jpg!)
      const dC=[
        fLN.toW(-5.1,0,-4.4),fLN.toW(5.1,0,-4.4),fLN.toW(5.1,0,8.2),fLN.toW(-5.1,0,8.2)
      ];
      stoneBalustrade(dC[0].x,dC[0].z,dC[1].x,dC[1].z,1.45,.86);
      stoneBalustrade(dC[1].x,dC[1].z,dC[2].x,dC[2].z,1.45,.86);
      stoneBalustrade(dC[3].x,dC[3].z,dC[0].x,dC[0].z,1.45,.86);
      // Leave clean bridge opening along front-south edge (dC[2]..dC[3])
      stoneBalustrade(dC[2].x,dC[2].z,mix(dC[2].x,dC[3].x,.35),mix(dC[2].z,dC[3].z,.35),1.45,.86);

      // Pavilion body: whitewashed screen walls with circular moon-door & octagonal windows + mahogany colonnade
      fLN.box(m.granite,0,.12,-.8,7.4,.24,6.4);
      for(const cx of [-3.4,-1.2,1.2,3.4])for(const cz of [-3.7,2.1]){
        fLN.col(m.whiteStone,cx,.30,cz,.18,.18);
        fLN.col(m.timber,cx,1.95,cz,.13,3.30);
      }
      for(const sx of [-1,1]){
        fLN.box(m.plaster,sx*3.2,1.85,-.8,.24,3.15,4.2);
        fLN.box(m.doorShadow,sx*3.2,1.95,-.8,.28,1.18,.82); // octagonal window aperture
      }
      fLN.box(m.plaster,0,1.85,-3.6,6.4,3.15,.26);
      // Dark timber fretwork railings & frieze
      fLN.box(m.timber,0,3.48,2.1,7.2,.24,.18);
      if(!far){
        fLN.box(m.timberRed,0,3.12,2.1,6.8,.36,.08);
        const lp=fLN.toW(0,3.26,2.24);
        closeQueue.plaques.push({x:lp.x,y:lp.y,z:lp.z,yaw:yawLN,w:1.85,h:.62,text:"龍南榭",vertical:false,reverse:true,bg:"#2c211b",ink:"#e0c686"});
        for(const lx of [-2.4,2.4]){
          const rl=fLN.toW(lx,2.95,2.20);
          closeQueue.redLanterns.push({x:rl.x,y:rl.y,z:rl.z,r:.20,h:.26});
        }
      }
      // Dramatic sweeping Jiangnan xieshan roof + Blender finial spire
      jiangnanRoof(fLN,10.8,9.4,3.62,2.55,{kind:"xieshan",flare:.72,finialScale:.85,ribs:true});

      // Zigzag granite stone bridge (曲橋, OSM way 263310492) linking Lung Nam deck to south bank!
      const bPts=[[-71.2,53.4],[-67.2,57.1],[-64.0,56.8],[-63.8,62.4]];
      for(let i=0;i<bPts.length-1;i++){
        const [ax,az]=bPts[i],[bx,bz]=bPts[i+1];
        const len=Math.hypot(bx-ax,bz-az),yaw=Math.atan2(bx-ax,bz-az)-PI*.5;
        const fB=localFrame(arch,(ax+bx)*.5,1.45,(az+bz)*.5,yaw);
        fB.box(m.graniteLight,0,-.12,0,len+.55,.24,2.15);
        fB.box(m.granite,0,-.62,0,.55,1.05,1.75); // bridge support pier in pond
        const ux=(bx-ax)/len,uz=(bz-az)/len,nx=-uz*.98,nz=ux*.98;
        const inset0=i>0?.52:0,inset1=i<bPts.length-2?.52:0;
        stoneBalustrade(ax+ux*inset0+nx,az+uz*inset0+nz,bx-ux*inset1+nx,bz-uz*inset1+nz,1.45,.78);
        stoneBalustrade(ax+ux*inset0-nx,az+uz*inset0-nz,bx-ux*inset1-nx,bz-uz*inset1-nz,1.45,.78);
      }
    }

    // --- C. Whitewashed Waterfall Retaining Wall & Cascading Dark-Stone Waterfall (lung_nam.jpg!) ---
    {
      const wfWall=[[-101.2,29.0],[-87.2,28.8],[-74.7,28.5],[-70.7,22.2],[-59.8,22.8],[-54.2,32.5]];
      for(let i=0;i<wfWall.length-1;i++){
        const [ax,az]=wfWall[i],[bx,bz]=wfWall[i+1];
        const len=Math.hypot(bx-ax,bz-az),yaw=Math.atan2(bx-ax,bz-az)-PI*.5;
        const fW=localFrame(arch,(ax+bx)*.5,Y_POND_S,(az+bz)*.5,yaw);
        const hW=Y_WEST_CORR-Y_POND_S;
        fW.box(m.plaster,0,hW*.5,0,len+.15,hW,.65);
        fW.box(m.graniteLight,0,hW+.06,0,len+.25,.16,.82);
      }
      // Dramatic dark wet-granite waterfall chute at OSM node 13770813971 ([-83.4, 28.7])!
      const wfX=-83.4,wfZ=28.85;
      box(arch,m.qingBrickDark,wfX,Y_POND_S+1.85,wfZ,4.6,3.70,1.25);
      box(arch,m.darkMetal,wfX-2.3,Y_POND_S+1.95,wfZ+.40,1.05,3.88,1.40);
      box(arch,m.darkMetal,wfX+2.3,Y_POND_S+1.95,wfZ+.40,1.05,3.88,1.40);
      box(arch,m.waterfall,wfX,Y_POND_S+1.70,wfZ+.72,3.4,3.42,.26);
      box(arch,m.whiteStone,wfX-.8,Y_POND_S+1.75,wfZ+.84,.45,3.25,.08);
      box(arch,m.whiteStone,wfX+.6,Y_POND_S+1.72,wfZ+.84,.52,3.25,.08);
      box(arch,m.waterfall,wfX,Y_POND_S+.16,wfZ+1.35,4.2,.28,1.35); // foaming splash pool
      closeQueue.taihuRocks.push({x:wfX-3.4,y:Y_POND_S+.1,z:wfZ+1.3,s:.95,yaw:.5});
      closeQueue.taihuRocks.push({x:wfX+3.4,y:Y_POND_S+.1,z:wfZ+1.2,s:.92,yaw:1.9});
      closeQueue.taihuRocks.push({x:-58.5,y:Y_POND_S+.1,z:42.5,s:1.05,yaw:2.3});
      closeQueue.taihuRocks.push({x:-88.5,y:Y_POND_S+.1,z:42.0,s:.95,yaw:.9});
    }

    // --- D. Lung Tsun Arched Stone Bridge (龍津石橋, OSM way 1348666187 at [-55.8, -2.9]) ---
    {
      const fLT=localFrame(arch,-55.8,Y_POND_U,-2.9,-.18);
      const nSeg=6,bLen=4.8;
      for(let k=0;k<nSeg;k++){
        const t0=k/nSeg,t1=(k+1)/nSeg,x0=mix(-bLen*.5,bLen*.5,t0),x1=mix(-bLen*.5,bLen*.5,t1);
        const y0=.35+.55*Math.sin(t0*PI),y1=.35+.55*Math.sin(t1*PI);
        fLT.beam(m.graniteLight,v(x0,y0,0),v(x1,y1,0),.24,2.15);
        for(const sz of [-.95,.95])fLT.beam(m.whiteStone,v(x0,y0+.58,sz),v(x1,y1+.58,sz),.12,.14);
      }
    }

    // --- E. Sweeping West Zigzag Covered Corridor (way 1348666177) — smoothly steps up from Six Arts to Upper Pond! ---
    const westCorrSpine=[
      [-12.5,28.5],[-24.8,33.5],[-40.2,33.0],[-53.0,32.0],[-58.0,22.0],[-71.5,20.0],
      [-75.0,26.8],[-87.0,27.0],[-99.8,27.2],[-102.5,12.0],[-103.5,-6.5],[-108.5,-23.5],
      [-98.0,-32.5],[-88.0,-34.8],[-76.0,-35.5],[-60.5,-32.0],[-51.5,-32.5]
    ];
    coveredCorridor(westCorrSpine,(x)=>x<-56?Y_WEST_CORR:(x<-46?mix(Y_SIXARTS,Y_WEST_CORR,(-46-x)/10):Y_SIXARTS),2.55,2.95,1);

    // Brook Chamber (溪堂, [-92.0, -21.5]), Yuk Tong Pavilion (玉堂亭, [-103.5, 4.0]), Lung Tsun Pavilion (龍津亭, [-58.5, -32.2])
    for(const [px,pz,yaw,pw,pd,txt,fScale] of [
      [-92.0,-21.5,.75,5.8,5.2,"溪堂",.75],
      [-103.2,4.5,.15,5.4,5.4,"玉堂亭",.72],
      [-58.5,-32.0,.25,5.6,5.2,"龍津亭",.72]
    ]){
      const fP=localFrame(arch,px,Y_WEST_CORR,pz,yaw);
      fP.box(m.granite,0,.12,0,pw,.24,pd);
      for(const sx of [-1,1])for(const sz of [-1,1])fP.col(m.timber,sx*(pw*.42),1.72,sz*(pd*.42),.13,3.25);
      fP.box(m.plaster,0,1.65,-pd*.42,pw*.85,3.10,.22);
      if(!far&&txt){
        const pt=fP.toW(0,3.02,pd*.45);
        closeQueue.plaques.push({x:pt.x,y:pt.y,z:pt.z,yaw,w:1.6,h:.54,text:txt,vertical:false,reverse:true,bg:"#2d221c",ink:"#e0c686"});
      }
      jiangnanRoof(fP,pw+2.2,pd+2.2,3.38,2.10,{kind:"cuanjian",flare:.58,finialScale:fScale});
    }
  }

  // =========================================================================
  // 8. EASTERN SCENIC ZONE: MOUNTAIN VIEW PAVILION, EAST CORRIDOR, ZODIAC, CHESS & HILL TOP
  // =========================================================================
  {
    // --- A. Mountain View Pavilion (邀山樓, 2-storey boat-shaped pavilion on Taihu rockeries!) ---
    const fMTV=localFrame(arch,54.0,Y_MTV,-5.3,0);
    // Rugged stone plinth & rockery foundation (mountain_view.jpg!)
    fMTV.box(m.graniteDark,0,-.65,0,11.6,1.35,8.6);
    fMTV.box(m.graniteLight,0,.10,0,11.4,.22,8.4);
    // Dense layered sculpted Taihu rockeries cradling the cliffside base of Mountain View Pavilion (mountain_view.jpg!)
    for(const [rx,rz,rs,ry] of [
      [48.5,-1.2,1.45,.2],[51.2,-.5,1.55,1.1],[54.2,-.3,1.52,2.0],[57.0,-.6,1.48,2.8],[59.6,-1.6,1.40,.7],
      [60.2,-5.5,1.35,1.8],[47.5,-5.8,1.30,3.1],[54.0,-10.2,1.25,.5],[50.2,1.2,1.22,1.5],[55.6,1.1,1.18,2.6]
    ]){
      closeQueue.taihuRocks.push({x:rx,y:Y_MTV-1.72,z:rz,s:rs,yaw:ry});
      if(far)inst(arch,m.taihuRock,rockGeo,rx,Y_MTV-.85,rz,rs*1.1,rs*.9,rs,ry);
    }
    // Ground-floor open boat veranda (crimson-mahogany columns, fretwork 掛落, grey-brick stern cabin)
    for(const cx of [-5.0,-2.5,0,2.5,5.0])for(const cz of [-3.6,3.6]){
      fMTV.col(m.whiteStone,cx,.26,cz,.19,.18);
      fMTV.col(m.timberRed,cx,1.88,cz,.14,3.30);
    }
    fMTV.box(m.timberRed,0,3.52,3.6,10.6,.24,.20);
    fMTV.box(m.timberRed,0,3.52,-3.6,10.6,.24,.20);
    // Grey-brick rear stern room with octagonal lattice window (mountain_view.jpg!)
    fMTV.box(m.qingBrick,2.4,1.85,-.2,4.4,3.30,5.2);
    fMTV.box(m.doorShadow,2.4,1.95,2.44,1.15,1.15,.08);
    if(!far){
      fMTV.box(m.timber,0,.72,3.6,9.8,.88,.10); // carved lower balcony rail
      fMTV.box(m.timberRed,0,3.18,3.6,9.8,.36,.08); // pierced fretwork frieze
      const mp=fMTV.toW(0,3.36,3.72);
      closeQueue.plaques.push({x:mp.x,y:mp.y,z:mp.z,yaw:0,w:2.0,h:.66,text:"邀山樓",vertical:false,reverse:true,bg:"#2b201b",ink:"#e4ca88"});
    }
    // Lower sweeping boat-prow roof
    jiangnanRoof(fMTV,13.6,10.6,3.66,1.75,{kind:"xieshan",flare:.72,ribs:true});

    // Upper 2nd-storey pavilion cabin (with continuous white clerestory window panes, mountain_view.jpg!)
    const fMTV2=localFrame(arch,55.2,Y_MTV+4.85,-5.3,0);
    fMTV2.box(m.timberRed,0,1.15,0,6.6,2.30,5.2);
    for(const sz of [-1,1]){
      fMTV2.box(m.glass,0,1.20,sz*2.62,5.8,1.55,.06);
      for(let k=-3;k<=3;k++)fMTV2.box(m.timberRed,k*.84,1.20,sz*2.65,.11,1.65,.08);
    }
    for(const sx of [-1,1]){
      fMTV2.box(m.glass,sx*3.32,1.20,0,.06,1.55,4.4);
      for(let k=-2;k<=2;k++)fMTV2.box(m.timberRed,sx*3.35,1.20,k*.95,.08,1.65,.11);
    }
    // Upper soaring Jiangnan roof crowned by tall slender Blender gourd spire!
    jiangnanRoof(fMTV2,10.4,8.6,2.38,2.35,{kind:"xieshan",flare:.76,finialScale:1.18,ribs:true});

    // --- B. East Zigzag Covered Corridor (way 1348955492) linking Mountain View -> Chess -> Twin Pavilion ---
    const eastCorrSpine=[
      [48.4,-6.8],[44.6,-14.4],[37.6,-30.8],[48.5,-33.2],[54.0,-38.4],
      [66.8,-43.4],[66.5,-49.4],[72.2,-51.4],[68.2,-65.5]
    ];
    coveredCorridor(eastCorrSpine,(x,z)=>clamp(groundY(x,z)+.1,3.5,4.9),2.45,2.85,1);

    // --- C. Twin Pavilion (橘中秘亭, cx=65.9, cz=-68.5, Y=4.4 m) ---
    {
      const fTwin=localFrame(arch,65.9,Y_TWIN,-68.5,.12);
      fTwin.box(m.granite,0,.16,0,7.2,.32,6.8);
      for(const sx of [-1,1])for(const sz of [-1,1])fTwin.col(m.timberRed,sx*2.6,1.72,sz*2.5,.14,3.25);
      jiangnanRoof(fTwin,9.4,9.0,3.38,2.25,{kind:"cuanjian",flare:.62,finialScale:.82});
    }

    // --- D. Chess Garden (棋壇比弈・弈園, cx=42.6, cz=-50.1, Y=3.5 m) ---
    {
      const fCh=localFrame(arch,42.6,Y_CHESS,-50.1,-.38);
      fCh.box(m.pavingDark,0,.04,0,16.4,.12,12.2);
      // 4 giant inlaid pebble Chinese Chessboards (象棋盤, matching chess_garden.jpg!)
      for(const cx of [-3.9,3.9])for(const cz of [-2.8,2.8]){
        fCh.box(m.graniteLight,cx,.11,cz,5.6,.04,4.2);
        fCh.box(m.pavingDark,cx,.125,cz,5.0,.02,3.6);
        fCh.box(m.graniteLight,cx,.135,cz,4.8,.02,3.4);
      }
      // Stone garden benches around Chess Garden perimeter
      for(const bx of [-6.8,0,6.8])for(const bz of [-5.4,5.4]){
        fCh.box(m.graniteLight,bx,.46,bz,1.65,.12,.48);
        fCh.box(m.graniteDark,bx-.52,.22,bz,.22,.44,.40);
        fCh.box(m.graniteDark,bx+.52,.22,bz,.22,.44,.40);
      }
    }

    // --- E. Garden of Chinese Zodiac (生肖倩影・童樂苑, cx=63.8, cz=-25.3, Y=3.2 m) ---
    {
      col(ground,m.graniteLight,63.8,Y_ZODIAC+.04,-25.3,12.8,.08);
      col(ground,m.moss,63.8,Y_ZODIAC+.09,-25.3,10.2,.08);
      // 12 Chinese Zodiac white-stone sculptures on octagonal pedestals arranged in cosmological circle
      for(let i=0;i<12;i++){
        const a=i*TAU/12,rx=63.8+Math.cos(a)*8.2,rz=-25.3+Math.sin(a)*6.8;
        col(arch,m.granite,rx,Y_ZODIAC+.42,rz,.44,.75);
        col(arch,m.whiteStone,rx,Y_ZODIAC+1.06,rz,.30,.64);
        if(!far)inst(arch,m.whiteStone,tuftGeo,rx,Y_ZODIAC+1.35,rz,.26,.32,.34,a);
      }
    }

    // --- F. Hill Top Pavilion (敬惜字紙亭 / 山頂亭, cx=82.5, cz=37.2, Y=5.4 m, hilltop_pav.jpg!) ---
    {
      const fHT=localFrame(arch,82.5,Y_HILLTOP,37.2,-.15);
      fHT.box(m.granite,0,.18,0,6.8,.36,6.8);
      // Signature 4 square pale-granite corner piers with protruding dark timber beam ends (hilltop_pav.jpg!)
      for(const sx of [-1,1])for(const sz of [-1,1]){
        fHT.box(m.graniteLight,sx*2.35,1.82,sz*2.35,.54,3.45,.54);
        fHT.box(m.timberDark,sx*2.35,3.05,sz*2.35,.68,.24,.68);
      }
      fHT.box(m.timberDark,0,3.15,2.35,4.8,.28,.24);
      fHT.box(m.timberDark,0,3.15,-2.35,4.8,.28,.24);
      jiangnanRoof(fHT,8.8,8.6,3.55,2.35,{kind:"xieshan",flare:.78,finialScale:.70,ribs:true});
      closeQueue.taihuRocks.push({x:78.2,y:Y_HILLTOP-.4,z:41.0,s:.95,yaw:1.2});
      closeQueue.taihuRocks.push({x:86.8,y:Y_HILLTOP-.4,z:34.5,s:.88,yaw:2.5});
    }

    // --- G. Park Restroom / Service Pavilions (NE & SW traditional grey-brick & tile roofs) ---
    for(const [tx,tz,tw,td,yaw] of [[89.5,-58.1,10.8,13.2,.18],[-118.2,36.2,11.6,15.5,.15]]){
      const fT=localFrame(arch,tx,groundY(tx,tz),tz,yaw);
      fT.box(m.plaster,0,1.75,0,tw,3.50,td);
      fT.box(m.qingBrick,0,.65,0,tw+.06,1.30,td+.06);
      jiangnanRoof(fT,tw+1.6,td+1.6,3.55,1.85,{kind:"xieshan",flare:.26});
    }

    // Famous Named Scholar's Rocks (Commander Rock, Lau Chi Sham Rock, Yamen Forecourt Rockery)
    closeQueue.taihuRocks.push({x:-13.5,y:groundY(-13.5,-40.3),z:-40.3,s:1.45,yaw:1.5});
    closeQueue.taihuRocks.push({x:-12.9,y:groundY(-12.9,-8.2),z:-8.2,s:1.05,yaw:.4});
    closeQueue.taihuRocks.push({x:11.6,y:Y_YAMEN_FORE-.05,z:28.5,s:.92,yaw:.9});
    closeQueue.taihuRocks.push({x:29.8,y:Y_YAMEN_FORE-.05,z:28.2,s:.85,yaw:2.1});
    closeQueue.taihuRocks.push({x:34.5,y:Y_PLAZA-.05,z:50.5,s:.90,yaw:1.6});
    closeQueue.taihuRocks.push({x:54.2,y:Y_PLAZA-.05,z:52.0,s:1.00,yaw:.3});
  }

  // =========================================================================
  // 9. MEANDERING GARDEN FOOTPATHS (八徑異趣) & LUSH SUBTROPICAL JIANGNAN PLANTING
  // =========================================================================
  function gardenPath(pts,w=2.3){
    // Smooth continuous ribbon quads hugging groundY cleanly with zero sawtooth steps!
    const sampled=[];
    for(let i=0;i<pts.length-1;i++){
      const [ax,az]=pts[i],[bx,bz]=pts[i+1],len=Math.hypot(bx-ax,bz-az),n=Math.max(2,Math.ceil(len/4.2));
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
      quad(ground,m.graniteLight,[left[i],right[i],right[i+1],left[i+1]],null,UP);
    }
  }
  // Major historic named park walkways (strictly outside South Gate Remnants sunken pit!)
  gardenPath([[18,64],[5,66],[-15,67],[-38,68],[-62,64]],2.4);
  gardenPath([[54,55],[68,52],[88,46],[102,28],[108,2]],2.3);
  gardenPath([[108,-3],[88,-4],[66,-6],[59,-5]],2.4);
  gardenPath([[32,20],[39,10],[47,-1]],2.2);
  gardenPath([[20,-28],[12,-42],[-2,-48],[-16,-54]],2.3);
  gardenPath([[52,-44],[68,-54],[82,-64],[72,-88]],2.2);
  gardenPath([[-30,-20],[-44,-32],[-56,-34]],2.1);

  function banyanTree(x,z,h=8.2,r=4.2){
    const y=groundY(x,z);
    col(planting,m.bark,x,y+h*.26,z,r*.10,h*.52);
    const gm=greens[Math.abs(Math.round(x*3+z*5))%greens.length];
    const gm2=greens[(Math.abs(Math.round(x*7+z*2))+1)%greens.length];
    const gm3=greens[(Math.abs(Math.round(x*5-z*3))+3)%greens.length];
    // Wide, layered spreading subtropical banyan cloud silhouette (never uniform round lollipops!)
    inst(planting,gm,tuftGeo,x,y+h*.72,z,r*1.08,h*.30,r*.98,rand()*TAU);
    inst(planting,gm2,tuftGeo,x+r*.38,y+h*.62,z-r*.25,r*.72,h*.24,r*.68,rand()*TAU);
    inst(planting,gm3,tuftGeo,x-r*.36,y+h*.66,z+r*.28,r*.68,h*.26,r*.64,rand()*TAU);
    if(!far){
      for(let k=0;k<3;k++){
        const a=k*TAU/3+rand()*.8,d=r*.52;
        inst(planting,k%2?gm2:gm3,tuftGeo,x+Math.cos(a)*d,y+h*(.54+.14*(k%2)),z+Math.sin(a)*d,r*.56,h*.20,r*.52,a);
      }
    }
  }
  function bambooGrove(x,z,count=6){
    const y=groundY(x,z);
    for(let i=0;i<count;i++){
      const a=i*TAU/count+rand()*.5,d=.35+rand()*1.35,h=4.4+rand()*2.4;
      const bx=x+Math.cos(a)*d,bz=z+Math.sin(a)*d;
      col(planting,m.bamboo,bx,y+h*.5,bz,.036,h);
      // Graceful tiered feathery bamboo foliage sprays (never single ball on stick!)
      for(let t=0;t<(far?2:4);t++){
        const fy=y+h*(.54+t*.14),ang=a+t*1.8,off=.20+t*.05;
        inst(planting,greens[3],tuftGeo,bx+Math.cos(ang)*off,fy,bz+Math.sin(ang)*off,.38,.10,.19,ang);
      }
    }
  }
  function cypressRow(x0,z0,x1,z1,n){
    for(let i=0;i<n;i++){
      const t=n>1?i/(n-1):.5,x=mix(x0,x1,t),z=mix(z0,z1,t),y=groundY(x,z),h=3.6+rand()*1.2;
      col(planting,m.bark,x,y+.6,z,.09,1.2);
      inst(planting,greens[2],tuftGeo,x,y+h*.56,z,.68,h*.52,.68,i*.9);
    }
  }

  // Clipped cypress hedges flanking Yamen east/west garden edges (matching yamen_front.jpg & yamen_cannon.jpg!)
  cypressRow(31.2,22.0,32.5,32.0,5);
  cypressRow(33.5,14.0,35.5,24.0,4);
  // Bamboo groves around Bamboo Pavilion, Six Arts Terrace, Kuixing west & Hill Top Pavilion!
  for(const [bx,bz] of [[-27,29],[-27,3],[-39,24],[-11,39],[76,34],[88,41],[78,43]])bambooGrove(bx,bz,far?3:6);
  // Lush subtropical perimeter groves & hillock tree clusters (100% clear of all camera views & probes!)
  for(const [tx,tz,th,tr] of [
    // South & SW perimeter framing Southern Pond
    [-104,76,10.5,5.6],[-94,82,9.2,4.8],[-84,84,9.8,5.2],[-74,80,8.8,4.6],[-62,82,9.4,4.9],
    [-48,76,9.0,4.8],[-36,74,9.5,5.0],[-22,74,9.2,4.8],[-8,72,8.8,4.6],[3,69,8.4,4.4],
    [-105,54,10.0,5.2],[-106,36,9.5,4.8],[-44,58,8.8,4.6],[-34,48,8.4,4.4],[-22,52,8.6,4.5],
    // West & NW perimeter around Upper Pond
    [-116,12,10.2,5.4],[-118,-14,10.6,5.5],[-115,-36,9.8,5.0],[-102,-42,9.6,5.0],[-90,-45,10.4,5.4],
    [-76,-46,10.0,5.2],[-62,-44,9.4,4.9],[-46,-44,9.6,5.0],[-32,-48,9.8,5.2],[-6,-50,10.2,5.4],
    [10,-58,9.8,5.0],[24,-62,9.5,4.8],[38,-68,9.8,5.0],
    // NE & East hills around Zodiac, Twin Pavilion & Hill Top
    [54,-78,10.4,5.5],[78,-82,10.8,5.6],[92,-68,10.0,5.2],[94,-42,10.2,5.2],[98,-26,9.8,5.0],
    [98,-12,9.5,4.9],[102,14,10.0,5.2],[106,28,9.6,5.0],[108,42,9.6,5.0],[106,54,9.2,4.8],
    [92,56,9.0,4.7],[76,58,9.4,4.8],[64,60,9.0,4.6],[66,20,8.8,4.6],[74,10,8.6,4.5],
    [76,-4,8.6,4.5],[82,-16,9.0,4.7],[37,26,8.0,4.0],
    // Inner scenic specimen trees (strictly clear of Yamen front, Bronze Model, Kuixing, Lung Nam & Mountain View!)
    [6,-14,8.8,4.4],[-26,-26,9.2,4.8],[-36,-14,8.8,4.5],[-58,28,7.8,3.8],[-72,-26,8.4,4.2],
  ]){
    banyanTree(tx,tz,th,tr);
  }

  // Park classical twin-globe lampposts along main plazas (r12s_327.jpg & south_gate_ruins.jpg!)
  for(const [lx,lz] of [
    [12.0,32.5],[27.8,32.5],[10.5,43.0],[28.5,44.5],[36.2,55.5],[14.0,57.5],[25.5,57.5],
    [-25.0,22.0],[-26.0,6.0],[-59.5,58.5],[47.0,2.5],[53.5,-16.0]
  ]){
    const ly=groundY(lx,lz);
    col(arch,m.darkMetal,lx,ly+1.95,lz,.075,3.90);
    box(arch,m.darkMetal,lx,ly+3.72,lz,.72,.08,.08);
    box(arch,m.lanternGlow,lx-.32,ly+3.98,lz,.22,.34,.22);
    box(arch,m.lanternGlow,lx+.32,ly+3.98,lz,.22,.34,.22);
    closeQueue.wallLamps.push({x:lx,y:ly+4.0,z:lz});
  }

  // =========================================================================
  // 10. CLOSE-ONLY DETAILS & ALL 7 BLENDER 5.2.6 LTS SCULPTED ASSETS
  //     (Identical in mapExterior & viewer; NEVER executed in distant "map"!)
  // =========================================================================
  if(!far&&typeof window.buildKwcParkCloseDetails==="function"){
    window.buildKwcParkCloseDetails({
      T,root,arch,ground,planting,lights,hk,m,greens,v,UP,PI,TAU,mix,rand,
      box,col,beam,quad,mesh,inst,cube,cyl,tileCyl,tuftGeo,localFrame,closeQueue,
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
    southgate:{target:[29.5,3.2,50.8],theta:2.66,phi:1.24,distance:24.8,fieldOfView:50,lightScale:day,
      mobile:{distance:29.0,fieldOfView:56}},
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
    m.lanternRed.emissiveIntensity=isNight?1.45:.38;
    m.lanternGlow.emissiveIntensity=isNight?1.75:.95;
    hk.strength.value=isNight?.18:1;
  };
  return root;
};
