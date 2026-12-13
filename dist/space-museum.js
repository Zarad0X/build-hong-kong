/* Hong Kong Space Museum. Coordinates are metres, +z toward Victoria Harbour.
 * The museum footprint and the exposed shell line are from OSM 37664428,
 * 184731572 and 184731574. The envelope and arrivals follow the museum's
 * photographs, archival exterior views and plan-aligned aerial imagery. */
window.buildHongKongSpaceMuseum=function buildHongKongSpaceMuseum(detail){
  const T=window.THREE;
  const root=new T.Group();
  const hk=window.makeHKFinishes(root,detail);
  root.userData.toLocal=hk.toLocal;
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const TAU=Math.PI*2;
  const lerp=T.MathUtils.lerp;
  const up=v(0,1,0);
  const group=(name,p=root)=>{
    const g=new T.Group();g.name=name;p.add(g);return g;
  };
  const shell=group("space_museum_egg_shell");
  const west=group("space_museum_west_wing");
  const doors=group("space_museum_public_entrance",west);
  const skylights=group("space_museum_west_roof",west);
  const drum=group("space_museum_dome_apron");
  const plaza=group("space_museum_site_plaza");
  const foliage=group("space_museum_plaza_trees",plaza);
  const night=group("space_museum_shell_lighting");
  const staging=group("space_museum_studio_streets");
  const cube=new T.BoxGeometry(1,1,1);
  const rodShape=new T.CylinderGeometry(1,1,1,8);
  const tapered=new T.CylinderGeometry(.60,1,1,8);
  const sphere=new T.IcosahedronGeometry(1,1);
  const flat=new T.PlaneGeometry(1,1);
  const dummy=new T.Object3D();
  const batches=new Map();
  let state=3388321;
  const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const mat=(color,roughness=.78,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});
  function texture(w,h,paint,repeat=true){
    const c=document.createElement("canvas");c.width=w;c.height=h;
    paint(c.getContext("2d"),w,h);
    const map=new T.CanvasTexture(c);
    map.colorSpace=T.SRGBColorSpace;
    map.anisotropy=8;
    if(repeat) map.wrapS=map.wrapT=T.RepeatWrapping;
    return map;
  }
  function mosaic(base,mortar,tw,th,noise){
    return texture(512,512,(ctx,w,h)=>{
      ctx.fillStyle=mortar;ctx.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=th) for(let x=0;x<w;x+=tw){
        const l=(rand()-.5)*noise;
        ctx.fillStyle=`rgb(${base.map(c=>Math.round(c+l)).join(",")})`;
        ctx.fillRect(x+.55,y+.57,tw-.72,th-.80);
        ctx.fillStyle="rgba(238,225,203,.22)";ctx.fillRect(x+.7,y+.63,tw-1.0,.67);
        ctx.fillStyle="rgba(63,42,33,.26)";ctx.fillRect(x+.72,y+th-.87,tw-.88,.51);
      }
      for(let i=0;i<10000;i++){
        ctx.fillStyle=rand()>.47?"#f2e7d621":"#5a4c4828";
        ctx.fillRect(rand()*w,rand()*h,.57+rand()*1.45,.52+rand()*1.82);
      }
    });
  }
  function metreMaterial(color,map,roughness,sx,sy,bump=.008){
    const m=mat(color,roughness,{map,bumpMap:map,bumpScale:bump});
    m.customProgramCacheKey=()=>`space-museum-metres:${sx}:${sy}`;
    m.onBeforeCompile=shader=>{
      shader.vertexShader=shader.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        vec3 dimensions=vec3(1.0);
        #ifdef USE_INSTANCING
          dimensions=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        #endif
        vec3 q=position*dimensions;
        vec2 planes=abs(normal.y)>.58?q.xz:(abs(normal.x)>.65?q.zy:q.xy);
        vMapUv=planes/vec2(${sx.toFixed(4)},${sy.toFixed(4)});
        vBumpMapUv=vMapUv;
      `);
    };
    return m;
  }
  const tiles=mosaic([204,177,162],"#a7897b",32,32,13);
  const redBrick=mosaic([162,102,86],"#796256",32,21,27);
  const apronFinish=mosaic([177,164,139],"#7c7769",64,64,17);
  const concreteFinish=mosaic([185,177,166],"#7a776d",64,64,19);
  const darkFinish=mosaic([81,85,78],"#474941",64,128,17);
  const glassFinish=texture(256,256,(ctx,w,h)=>{
    const sky=ctx.createLinearGradient(0,0,0,h);
    sky.addColorStop(0,"#879fa0");sky.addColorStop(.29,"#637a7b");sky.addColorStop(.63,"#536567");
    sky.addColorStop(.70,"#435758");sky.addColorStop(1,"#273d41");
    ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
    for(let i=0;i<9;i++){
      ctx.fillStyle=i%2?"#b0c7c324":"#13252726";
      ctx.beginPath();ctx.moveTo(i*29,28);ctx.lineTo(i*29+23,91);
      ctx.lineTo(i*29+10,185);ctx.lineTo(i*29-9,147);ctx.closePath();ctx.fill();
    }
  });
  const domeFinish=texture(2048,1024,(ctx,w,h)=>{
    ctx.fillStyle="#d8d9d0";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=5) for(let x=0;x<w;x+=5){
      const tint=216+(rand()-.5)*13-7*Math.sin(Math.PI*y/h)**3*Math.sin(x*.012+y*.006);
      ctx.fillStyle=`rgb(${tint},${tint+.5},${tint-6.0})`;
      ctx.fillRect(x+.25,y+.22,4.74,4.77);
    }
    for(let i=0;i<20000;i++){
      ctx.fillStyle=i%3?"#e4e9db21":"#657b7030";
      ctx.fillRect(rand()*w,rand()*h,.86+rand()*3.3,.86+rand()*2.2);
    }
    const shaded=ctx.createLinearGradient(0,0,0,h);
    shaded.addColorStop(0,"#285d5613");shaded.addColorStop(.17,"#78877c0b");shaded.addColorStop(.34,"#78877c00");
    shaded.addColorStop(.81,"#69797400");shaded.addColorStop(1,"#455e6135");
    ctx.fillStyle=shaded;ctx.fillRect(0,0,w,h);
  });
  const m={
    tile:metreMaterial(0xf3e8e0,tiles,.77,3.32,2.02,.012),
    soffit:metreMaterial(0xc7aa98,tiles,.86,3.52,2.15,.010),
    brick:metreMaterial(0xffe2da,redBrick,.91,3.56,2.29,.024),
    apron:metreMaterial(0xf3ebd6,apronFinish,.89,3.49,3.51,.019),
    concrete:metreMaterial(0xe7e2d9,concreteFinish,.88,4.16,4.05,.018),
    dark:metreMaterial(0xada9a0,darkFinish,.89,1.84,2.21,.013),
    cream:mat(0xcbb39d,.81), coping:mat(0xd8beab,.68), grout:mat(0x8a8171),
    rose:mat(0x9a6150), slate:mat(0x707b79,.75), rubber:mat(0x393e3c,.97),
    steel:mat(0xa7b3ad,.47,{metalness:.43}), gunmetal:mat(0x404c49,.53,{metalness:.30}),
    trim:mat(0x634b44,.58,{metalness:.20}),
    glazing:[0x779494,0x839891,0x697f7f,0x72898d,0x9ca6a1].map(color=>mat(color,.39,{map:glassFinish,metalness:.21})),
    inside:mat(0x333e3c,.90), warm:mat(0xffdc9d,.50,{emissive:0xfdb963,emissiveIntensity:.22}),
    shell:mat(0xece9df,.84,{map:domeFinish,bumpMap:domeFinish,bumpScale:.064}),
    wall:mat(0xb99474), grass:mat(0x576747,.95), earth:mat(0x665843,.95),
    asphalt:mat(0x495152,.96), roadWhite:mat(0xc6c2ab,.82), yolk:mat(0xc3a249,.86),
    trunk:mat(0x5c4b3b,.92), shrubs:[0x344b32,0x44653c,0x64804b,0x7b8749,0x4c673b,0x52735a].map(c=>mat(c,.86,{side:T.DoubleSide}))
  };
  m.glazing.forEach((mat,i)=>hk.glass("entry"+i,mat,.48,16,1.39));
  for(const metal of [m.steel,m.trim,m.gunmetal])hk.satin(metal,.48);
  hk.masonry(m.coping,1.24,.42,2);hk.masonry(m.wall,1.13,.44,1);
  function batch(parent,geometry,material,position,size,angle=0,axis=null){
    const id=parent.id+"/"+geometry.id+"/"+material.id;
    if(!batches.has(id)) batches.set(id,{parent,geometry,material,transforms:[]});
    dummy.position.copy(position);dummy.scale.copy(size);
    if(axis){
      dummy.quaternion.setFromUnitVectors(up,axis);
      if(angle)dummy.rotateY(angle);
    }else dummy.rotation.set(0,angle,0);
    dummy.updateMatrix();batches.get(id).transforms.push(dummy.matrix.clone());
  }
  const box=(p,m,x,y,z,sx,sy,sz,a=0)=>batch(p,cube,m,v(x,y,z),v(sx,sy,sz),a);
  const cylinder=(p,m,x,y,z,r,h)=>batch(p,rodShape,m,v(x,y,z),v(r,h,r));
  function beam(p,m,a,b,r,depth=r,shape=rodShape){
    const d=b.clone().sub(a);
    batch(p,shape,m,a.clone().lerp(b,.5),v(r,d.length(),depth),0,d.normalize());
  }
  function sheet(p,m,x,y,z,w,h,angle=0){
    const mesh=new T.Mesh(flat,m);
    mesh.position.set(x,y,z);mesh.scale.set(w,h,1);mesh.rotation.y=angle;p.add(mesh);
  }
  function surface(p,m,points,indices,uv){
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.Float32BufferAttribute(points.flatMap(t=>Array.isArray(t)?t:t.toArray()),3));
    geometry.setAttribute("uv",new T.Float32BufferAttribute(uv.flat(),2));
    geometry.setIndex(indices);geometry.computeVertexNormals();
    const mesh=new T.Mesh(geometry,m);p.add(mesh);return mesh;
  }
  function quad(p,m,a,b,c,d,uv=[[0,0],[1,0],[1,1],[0,1]]){
    return surface(p,m,[a,b,c,d],[0,1,2,0,2,3],uv);
  }
  const close=(points)=>points.concat([points[0]]);
  function paved(p,m,outline,y,depth=.19,holes=[]){
    const outer=outline.map(([x,z])=>new T.Vector2(x,z));
    const cuts=holes.map(a=>a.map(([x,z])=>new T.Vector2(x,z)));
    const tris=T.ShapeUtils.triangulateShape(outer,cuts);
    const points=[...outer,...cuts.flat()];
    const idx=[];
    for(const [a,b,c] of tris){
      const A=points[a],B=points[b],C=points[c];
      if((B.x-A.x)*(C.y-A.y)-(B.y-A.y)*(C.x-A.x)>0)idx.push(a,c,b);
      else idx.push(a,b,c);
    }
    surface(p,m,points.map(q=>v(q.x,y,q.y)),idx,points.map(q=>[q.x*.18,q.y*.18]));
    if(depth>0) for(const ring of [outline,...holes]){
      const line=close(ring);
      for(let i=1;i<line.length;i++){
        const [x,z]=line[i-1],[xx,zz]=line[i],length=Math.hypot(xx-x,zz-z);
        box(p,m,(x+xx)*.5,y-depth*.5,(z+zz)*.5,length+.006,depth,.055,Math.atan2(z-zz,xx-x));
      }
    }
  }

  // The actual shell outline is an egg spread at a slight angle in plan.
  // The west springing is flatter where the public pavilion meets the dome.
  const foot=[
    [-2.04,-15.02],[-0.36,-17.68],[0.99,-19.08],[1.84,-19.96],[4.45,-21.72],
    [7.37,-22.93],[10.48,-23.54],[13.65,-23.5],[16.74,-22.82],[20.42,-21.35],
    [23.91,-19.48],[27.16,-17.21],[30.13,-14.58],[32.77,-11.64],[35.05,-8.41],
    [36.94,-4.93],[38.41,-1.27],[39.29,2.68],[39.37,6.73],[38.65,10.7],
    [37.13,14.47],[34.91,17.85],[32.06,20.73],[28.69,22.99],[24.95,24.54],
    [20.96,25.33],[16.89,25.31],[12.91,24.5],[9.16,22.92],[5.82,20.64],
    [2.98,17.74],[1.61,15.87],[0.71,14.61],[-1.17,11.23],[-2.62,7.66],
    [-3.65,3.93],[-4.23,0.11],[-4.36,-3.74],[-4.23,-5.22],[-4.04,-7.58],
    [-3.26,-11.36]
  ];
  const outline=new T.CatmullRomCurve3(foot.map(([x,z])=>v(x,0,z)),true,"centripetal");
  const center=[17.75,1.28],apex=[16.6,-.43];
  const steps=188,rises=64,baseY=1.18,rise=23.86;
  const lower=[];
  for(let i=0;i<steps;i++){
    const p=outline.getPointAt(i/steps);
    lower.push([p.x,p.z]);
  }
  const shellCoords=[],shellIndices=[],shellUV=[];
  for(let j=0;j<=rises;j++){
    const t=j/rises,lat=t*Math.PI*.5;
    const radius=Math.max(.000045,Math.cos(lat));
    for(let i=0;i<=steps;i++){
      const [x,z]=lower[i%steps];
      const cx=lerp(center[0],apex[0],t),cz=lerp(center[1],apex[1],t);
      const fade=(1-t)*(1-t);
      const y=baseY+rise*Math.sin(lat)+fade*.254*Math.sin(TAU*i/steps-.82);
      shellCoords.push(v(cx+radius*(x-center[0]),y,cz+radius*(z-center[1])));
      shellUV.push([i/steps,t]);
      if(i&&j){
        const n=j*(steps+1)+i,prev=n-steps-1;
        shellIndices.push(prev-1,prev,n-1,prev,n,n-1);
      }
    }
  }
  const tipIndex=shellCoords.length,tipRing=rises*(steps+1);
  shellCoords.push(v(apex[0],baseY+rise,apex[1]));
  shellUV.push([.5,1]);
  for(let i=0;i<steps;i++) shellIndices.push(tipRing+i,tipRing+i+1,tipIndex);
  const egg=surface(shell,m.shell,shellCoords,shellIndices,shellUV);
  egg.geometry.computeBoundingSphere();
  // The measured outline is clockwise as seen from above in x/z coordinates.
  // Reconcile the winding automatically so the shell lights from the exterior.
  const p=egg.geometry.getAttribute("position"),normal=egg.geometry.getAttribute("normal");
  const test=steps*8+7;
  if((p.getX(test)-center[0])*normal.getX(test)+(p.getZ(test)-center[1])*normal.getZ(test)<0){
    const idx=egg.geometry.index;
    for(let i=0;i<idx.count;i+=3){
      const b=idx.getX(i+1);idx.setX(i+1,idx.getX(i+2));idx.setX(i+2,b);
    }
    idx.needsUpdate=true;egg.geometry.computeVertexNormals();
  }
  if(!hk.far){
    // Twin diagonal seal bands follow the aspherical ceramic surface. Work
    // on mesh edges so a straight chord never falls inside the dome.
    const grout=mat(0xb5b3a7,.9),lip=mat(0xe1daca,.73);
    const rim=(i,j,h)=>{
      const k=j*(steps+1)+(i+steps*3)%steps;
      return shellCoords[k].clone().addScaledVector(v(0,0,0).fromBufferAttribute(normal,k),h);
    };
    for(const sign of [-1,1])for(let i=0;i<steps;i+=4){
      for(let j=0;j<61;j++){
        const r=(a,j)=>rim(Math.floor(a),j,.009).lerp(rim(Math.ceil(a),j,.009),a%1===0?0:.5);
        const w=.027*(1-j*.011);
        beam(shell,grout,r(i+sign*j/2,j),r(i+sign*(j+1)/2,j+1),w,w,cube);
      }
    }
    for(let i=0;i<steps;i++){
      for(const j of [1,61])beam(shell,lip,rim(i,j,.027),rim(i+1,j,.027),.043,.072,cube);
      const at=(k,d,y)=>{
        const [x,z]=lower[k%steps],u=v(x-center[0],0,z-center[1]).normalize();
        return v(x,y,z).addScaledVector(u,d);
      };
      for(const d of [.08,.19,.54])beam(drum,m.trim,at(i,d,1.265),at(i+1,d,1.265),.024,.035,cube);
      if(i%2===0)beam(drum,m.steel,at(i,.09,1.272),at(i,.54,1.272),.037,.027,cube);
      if(i%8===0)for(let j=0;j<8;j++){
        const q=at(i,1.94,.641);
        box(drum,j===0?m.gunmetal:m.steel,q.x,.637+.01*(j>0),q.z+(j?j*.054-.22:0),.48,.023,j?.016:.42);
      }
    }
    cylinder(shell,m.steel,apex[0],baseY+rise+.011,apex[1],.725,.061);
    cylinder(shell,m.cream,apex[0],baseY+rise+.052,apex[1],.617,.037);
    for(let i=0;i<12;i++)cylinder(shell,m.trim,apex[0]+.64*Math.cos(i*TAU/12),baseY+rise+.061,apex[1]+.64*Math.sin(i*TAU/12),.025,.035);
  }
  const bedOutline=lower.filter((_,i)=>i%2===0);
  const offset=(ring,n)=>ring.map(([x,z])=>{
    const dx=x-center[0],dz=z-center[1],len=Math.hypot(dx,dz);
    return [x+n*dx/len,z+n*dz/len];
  });
  const apronPath=offset(bedOutline,4.15);
  paved(drum,m.dark,bedOutline,1.08,1.04);
  paved(drum,m.wall,offset(bedOutline,.42),1.22,.19,[offset(bedOutline,-.11)]);
  paved(drum,m.coping,offset(bedOutline,.61),1.25,.13,[offset(bedOutline,.24)]);
  paved(drum,m.apron,apronPath,.62,.49,[offset(bedOutline,.29)]);
  const apronOuter=offset(apronPath,.085);
  for(let i=0;i<apronOuter.length;i++){
    const [x,z]=apronOuter[i],[xx,zz]=apronOuter[(i+1)%apronOuter.length];
    if(x<-.8&&z>-13&&z<16) continue;
    beam(drum,m.wall,v(x,.52,z),v(xx,.52,zz),.21,.18,cube);
    for(const r of [.77,1.45]) beam(drum,m.trim,v(x,r,z),v(xx,r,zz),.037,.056,cube);
    if(i%2===0){
      const a=v(x,.63,z),b=v(x,1.47,z);
      beam(drum,m.trim,a,b,.047,.051,cube);
      box(drum,m.gunmetal,x,.648,z,.13,.038,.13);
    }
  }
  const warmWindow=mat(0xffdaae,.54,{emissive:0xffbd6d,emissiveIntensity:1.8});
  for(let i=0;i<lower.length;i+=5){
    const [x,z]=lower[i];
    if(x<-1.0&&z>-15&&z<17) continue;
    const dx=x-center[0],dz=z-center[1],r=Math.hypot(dx,dz);
    const bx=x+dx*.72/r,bz=z+dz*.72/r;
    box(drum,m.gunmetal,bx,.654,bz,.23,.062,.134,Math.atan2(dx,dz));
    box(night,warmWindow,bx,.692,bz,.137,.021,.091,Math.atan2(dx,dz));
    if(i%15===0){
      const light=new T.PointLight(0xffb568,74,8.1,1.68);
      light.position.set(x+dx*1.82/r,1.13,z+dz*1.82/r);
      night.add(light);
    }
  }

  const westFoot=[[-45.2,-4.94],[-26.1,-5.4],[-15.4,-5.4],[-4.3,-5.22],[-4.15,1],[-2.63,7.66],[.71,14.61],[1.6,15.87],[-5.85,15.93],
    [-10.22,20.38],[-23.26,20.44],[-23.25,21.27],[-45.02,21.41]];
  paved(west,m.concrete,westFoot,.93,.82);
  box(west,m.inside,-25.7,2.56,8.68,36.55,5.20,18.4);
  box(west,m.inside,-29.0,7.00,9.20,28.2,4.43,15.5);
  const topProfile=[
    [-45.21,13.16,-4.91],[-41.9,12.53,-5.17],[-36.6,11.01,-5.03],
    [-31.0,10.86,-4.80],[-25.5,11.18,-4.49],[-19.2,11.98,-4.76],[-12.4,13.30,-5.28],[-6.2,14.53,-5.14]
  ];
  const curve=new T.CatmullRomCurve3(topProfile.map(row=>v(...row)),false,"centripetal");
  const shape=curve.getPoints(76);
  const panels=new Map();
  function ribbon(p,material,positions,uv,idx){
    if(!panels.has(material))panels.set(material,{positions:[],uv:[],idx:[]});
    const data=panels.get(material),first=data.positions.length;
    data.positions.push(...positions);data.uv.push(...uv);data.idx.push(...idx.map(i=>i+first));
  }
  const ribbonBreak=p=>({bottom:p.y*.53-.77,top:p.y});
  for(let i=1;i<shape.length;i++){
    const a=shape[i-1],b=shape[i],P=ribbonBreak(a),Q=ribbonBreak(b);
    const bands=[[0,.30],[.30,.327],[.327,.63],[.63,.659],[.659,1]];
    for(let j=0;j<bands.length;j++){
      const [low,high]=bands[j],isCourse=j===1||j===3,w=isCourse?.021:0;
      const v0=v(a.x,lerp(P.bottom,P.top,low),a.z+w),v1=v(b.x,lerp(Q.bottom,Q.top,low),b.z+w);
      const v2=v(b.x,lerp(Q.bottom,Q.top,high),b.z+w),v3=v(a.x,lerp(P.bottom,P.top,high),a.z+w);
      ribbon(west,isCourse?m.soffit:m.tile,[v0,v1,v2,v3],[[0,0],[1,0],[1,1],[0,1]],[0,2,1,0,3,2]);
    }
    const endZ=3.1;
    ribbon(west,m.soffit,[v(a.x,P.bottom,a.z),v(b.x,Q.bottom,b.z),v(b.x,Q.bottom-.71,endZ),v(a.x,P.bottom-.71,endZ)],
      [[0,0],[1,0],[1,1],[0,1]],[0,1,2,0,2,3]);
    ribbon(west,m.tile,[v(a.x,P.top,a.z),v(b.x,Q.top,b.z),v(b.x,Q.top,15.15),v(a.x,P.top,15.15)],
      [[0,0],[1,0],[1,1],[0,1]],[0,2,1,0,3,2]);
    ribbon(west,m.tile,[v(a.x,5.63,15.15),v(b.x,5.63,15.15),v(b.x,Q.top,15.15),v(a.x,P.top,15.15)],
      [[0,0],[1,0],[1,1],[0,1]],[0,1,2,0,2,3]);
    beam(west,m.coping,v(a.x,P.top+.032,a.z),v(b.x,Q.top+.032,b.z),.051,.065,cube);
  }
  for(const [m,data] of panels)surface(west,m,data.positions,data.idx,data.uv);
  box(west,m.tile,-45.15,6.63,7.41,.68,12.91,25.23);
  box(west,m.tile,-5.31,10.82,-4.67,1.86,18.37,1.33);
  box(west,m.coping,-5.30,20.02,-4.65,1.91,.126,1.41);
  box(west,m.tile,-6.55,7.81,4.33,.84,13.78,13.11);
  box(west,m.soffit,-5.20,10.25,13.1,3.15,4.39,6.93);
  box(west,m.tile,-25.56,4.22,19.63,37.98,5.03,2.55);
  box(west,m.coping,-25.61,6.79,20.97,38.12,.19,.42);
  for(let bay=0;bay<15;bay++){
    const x=-44.1+bay*2.56;
    box(west,m.glazing[(bay+2)%5],x,3.40,21.02,2.42,2.51,.107);
    box(west,m.trim,x-1.18,3.40,21.11,.089,2.65,.1);
    box(west,m.gunmetal,x,4.43,21.097,2.42,.065,.092);
    if(bay%3===0)box(west,m.tile,x,2.02,21.05,2.21,.335,.31);
  }

  // Tilted roof monitor and lower maintenance terrace.
  function roofMonitor(x,z,w,d,low,high){
    const x0=x-w*.5,x1=x+w*.5,z0=z-d*.5,z1=z+d*.5;
    quad(skylights,m.tile,v(x0,low,z0),v(x0,high,z1),v(x1,high,z1),v(x1,low,z0));
    quad(skylights,m.soffit,v(x0,low,z1),v(x1,low,z1),v(x1,high,z1),v(x0,high,z1));
    for(const xx of [x0,x1]){
      surface(skylights,m.tile,[v(xx,low,z0),v(xx,low,z1),v(xx,high,z1)],xx===x0?[0,1,2]:[0,2,1],[[0,0],[1,0],[1,1]]);
    }
    for(let i=1;i<11;i++){
      const xx=lerp(x0,x1,i/11);
      beam(skylights,m.coping,v(xx,low+.049,z0),v(xx,high+.048,z1),.067,.089,cube);
      box(skylights,m.gunmetal,xx,high-.47,z1+.044,.56,.32,.046);
    }
    beam(skylights,m.coping,v(x0,high+.083,z1),v(x1,high+.083,z1),.109,.109,cube);
  }
  roofMonitor(-21.4,9.86,13.13,10.9,12.68,16.60);
  box(skylights,m.tile,-41.1,13.3,9.8,5.11,1.79,8.94);
  box(skylights,m.coping,-41.1,14.25,9.79,5.44,.16,9.15);
  for(const [x,z,y,w,d] of [[-34.8,10.1,11.78,4.3,1.93],[-34.0,14.2,11.87,4.65,1.15],[-12.7,11.3,13.8,3.74,2.06]]){
    box(skylights,m.cream,x,y,z,w,.43,d);
    for(let i=0;i<10;i++)box(skylights,m.gunmetal,x+(i-4.5)*w/10,y+.235,z,.075,.058,d*.80);
  }
  for(const z of [15.45,19.48]){
    beam(skylights,m.steel,v(-43,12.25,z),v(-11,12.25,z),.033);
    for(let i=0;i<17;i++)beam(skylights,m.steel,v(-43+i*2.0,11.3,z),v(-43+i*2.0,12.27,z),.037);
  }

  // Recessed entrance, bronze mullions and working pedestrian approaches.
  for(let bay=0;bay<13;bay++){
    const x=-39.8+bay*2.51;
    const y=2.97;
    box(doors,m.glazing[bay%5],x,y,-3.28,2.39,3.71,.135);
    box(doors,m.trim,x-1.16,y,-3.42,.124,3.79,.18);
    box(doors,m.trim,x,y+.25,-3.45,2.435,.093,.11);
    box(doors,m.cream,x,1.061,-3.45,2.36,.104,.31);
    if(bay>=7&&bay<=11){
      box(doors,m.gunmetal,x,y-.15,-3.458,.085,3.53,.143);
      for(const side of [-1,1]){
        box(doors,m.steel,x+side*.126,2.134,-3.55,.031,.56,.119);
        box(doors,m.gunmetal,x+side*.44,1.46,-3.523,.91,.066,.031);
      }
    }
  }
  for(const x of [-38.1,-31.4,-23.6,-16.27,-9.6]){
    box(doors,m.tile,x,3.7,-4.27,1.03,5.58,.91);
    box(doors,m.gunmetal,x,6.435,-3.07,.462,.07,.235);
    box(doors,m.warm,x,6.38,-3.10,.32,.06,.179);
  }
  box(doors,m.dark,-17.5,1.008,-4.19,11.73,.071,1.36);
  box(doors,m.soffit,-20.0,5.69,-2.08,36.53,.129,6.09);
  for(let i=0;i<17;i++){
    box(doors,m.trim,-39.3+i*1.92,5.62,-3.1,.083,.075,4.1);
    if(i%2===0)box(doors,m.warm,-39.23+i*1.92,5.548,-4.55,.135,.045,.124);
  }
  if(!hk.far){
    for(let j=0;j<13;j++){
      const x=-39.8+2.51*j;
      for(const h of [1.17,2.34,4.61])box(doors,h===2.34?m.cream:m.trim,x,h,-3.486,2.32,.047,.047);
      for(const side of [-1,1]){
        box(doors,m.gunmetal,x+side*1.068,2.19,-3.54,.061,2.19,.071);
        box(doors,m.steel,x+side*.559,3.078,-3.55,.312,.136,.081);
        for(const h of [1.89,2.38])box(doors,m.steel,x+side*.128,h,-3.586,.033,.041,.185);
        for(let i=0;i<4;i++)box(doors,m.cream,x+side*(.23+i*.21),2.19,-3.558,.061,.066,.02);
      }
    }
    for(const [x,text] of [[-19.72,"出口  EXIT"],[-14.7,"入口  ENTRANCE"],[-12.19,"入口  ENTRANCE"]]){
      box(doors,m.trim,x,3.63,-3.531,2.12,.374,.088);
      hk.lettering(doors,text,1.72,.243,x,3.63,-3.581,Math.PI,"#fff5ce","Arial");
      box(doors,m.warm,x,3.862,-3.58,1.72,.04,.077);
      hk.contact(doors,x,1.064,-4.32,3.46,1.39,.84);
    }
    for(let j=0;j<25;j++){
      const x=-39.24+j*1.39;
      for(let i=0;i<3;i++)box(doors,m.trim,x,5.594,-4.23+i*.094,1.224,.054,.049);
      box(doors,m.warm,x,5.564,-3.83,.547,.051,.111);
    }
    box(doors,m.brick,-19.57,.501,-7.94,3.01,.83,2.45);
    for(let j=0;j<19;j++){
      const z=-13.21+j*.441;
      for(let i=0;i<4;i++)box(doors,m.yolk,-12.72+i*.105,.921,z,.051,.022,.349);
    }
    for(let j=0;j<4;j++)for(let i=0;i<58;i++)cylinder(doors,m.yolk,-15.68+i*.146,.922,-13.44+j*.113,.025,.02);
    for(const x of [-15.65,-7.56]){
      for(let i=0;i<6;i++)cylinder(doors,m.steel,x,1.39,-12.94+i*.968,.036,.985);
      for(const y of [1.07,1.51,1.88])box(doors,m.steel,x,y,-10.515,.048,.052,4.91);
    }
    hk.contact(doors,-22.2,.155,-12.9,15.8,2.96,.81);
  }
  const bilingual=texture(1024,300,(ctx,w,h)=>{
    ctx.textAlign="center";ctx.fillStyle="#27302b";
    ctx.font="650 137px 'PingFang HK', 'Heiti TC', sans-serif";
    ctx.fillText("香港太空館",w*.5,141,w-49);
    ctx.font="620 59px 'Helvetica Neue', sans-serif";
    ctx.fillText("HONG KONG SPACE MUSEUM",w*.5,236,w-20);
  },false);
  const lettering=new T.MeshBasicMaterial({map:bilingual,alphaTest:.20,transparent:true,depthWrite:false});
  box(doors,m.tile,-22.2,1.70,-12.48,10.91,2.05,1.04,-.042);
  box(doors,m.coping,-22.2,2.745,-12.48,11.03,.105,1.135,-.042);
  sheet(doors,lettering,-22.2,1.92,-13.024,8.97,2.14,Math.PI-.042);
  const entryName=texture(744,142,(ctx,w,h)=>{
    ctx.textAlign="center";ctx.fillStyle="#eddaca";
    ctx.font="44px 'PingFang HK', sans-serif";ctx.fillText("天象廳  SPACE THEATRE",w*.5,57,w-18);
    ctx.font="26px 'Helvetica Neue', sans-serif";ctx.fillText("展覽廳  ·  EXHIBITION HALL",w*.5,110,w-22);
  },false);
  const directions=new T.MeshBasicMaterial({map:entryName,transparent:true,depthWrite:false});
  box(doors,m.gunmetal,-12.91,5.15,-3.45,5.36,.89,.15);
  sheet(doors,directions,-12.91,5.15,-3.534,5.14,.92,Math.PI);

  const site=[[ -45.25,-4.98],[-10.89,-27.81],[2.46,-28.53],[34.86,-27.03],
    [45.29,-12.72],[45.88,27.0],[29.64,38.75],[.61,38.79],[-4.93,33.45],[-5.01,21.15],
    [-23.25,21.27],[-45.02,21.41]];
  paved(plaza,m.concrete,site,.075,.19);
  const redCourt=[[-18.36,-22.55],[-7.25,-23.3],[-5.54,-17.96],[-4.76,-4.82],
    [-19.77,-5.04],[-30.18,-5.33],[-30.16,-13.82],[-22.32,-13.72],[-19.7,-17.55]];
  paved(plaza,m.brick,redCourt,.144,.038);
  for(let j=0;j<5;j++){
    const w=10.39+j*.22,z=-16.41+j*.596,y=.146+(j+1)*.157;
    box(doors,m.brick,-11.38,y*.5,z,w,y,.62);
    box(doors,m.slate,-11.38,y-.019,z-.292,w+.027,.072,.137);
    for(const x of [-16.05,-6.80])box(doors,m.cream,x,y+.007,z,.20,.019,.594);
  }
  box(doors,m.brick,-12.18,.505,-8.58,11.80,.80,11.52);
  for(const [x,a,z,b,c] of [[-16.34,.15,-16.8,.933,-13.4],[-6.15,.15,-16.8,.933,-13.4]]){
    beam(doors,m.steel,v(x,a+1.04,z),v(x,b+1.04,c),.039);
    for(let i=0;i<=4;i++){
      const y=lerp(a,b,i/4),zz=lerp(z,c,i/4);
      beam(doors,m.steel,v(x,y,zz),v(x,y+1.04,zz),.028);
    }
  }
  function ramp(p,finish,x0,z0,y0,x1,z1,y1,w){
    const direction=v(x1-x0,0,z1-z0).normalize(),n=v(-direction.z,0,direction.x).multiplyScalar(w/2);
    const a=v(x0,y0,z0),b=v(x1,y1,z1);
    quad(p,finish,a.clone().sub(n),a.clone().add(n),b.clone().add(n),b.clone().sub(n));
    for(const s of [-1,1]){
      const c=a.clone().addScaledVector(n,s),d=b.clone().addScaledVector(n,s);
      for(const y of [.16,.98])beam(p,m.steel,c.clone().add(v(0,y,0)),d.clone().add(v(0,y,0)),.031);
      for(let i=0;i<=10;i++){
        const k=c.clone().lerp(d,i/10);
        beam(p,m.steel,k,k.clone().add(v(0,.99,0)),.028);
      }
    }
  }
  ramp(doors,m.concrete,-34.26,-10.96,.145,-20.9,-8.00,.928,2.16);
  for(let i=0;i<29;i++){
    const x=-33.8+i*.445,z=lerp(-10.78,-8.03,i/28),y=lerp(.164,.953,i/28);
    for(const off of [-.239,-.095,.056,.208])box(doors,m.yolk,x,y,z+off,.291,.017,.027,-.214);
  }
  for(let i=0;i<12;i++) for(let j=0;j<4;j++){
    cylinder(doors,m.yolk,-14.09+i*.150,.155,-18.35+j*.160,.032,.018);
  }
  const panelMap=texture(520,360,(ctx,w,h)=>{
    ctx.fillStyle="#a5b8b4";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#314643";ctx.lineWidth=6;
    ctx.strokeRect(31,28,458,303);
    ctx.fillStyle="#324841";ctx.font="25px 'PingFang HK', sans-serif";ctx.fillText("香港太空館  Hong Kong Space Museum",43,62,w-74);
    ctx.strokeRect(81,115,185,153);ctx.beginPath();ctx.arc(336,200,72,0,TAU);ctx.stroke();
    ctx.fillStyle="#846541";ctx.font="24px Helvetica";ctx.fillText("G/F",100,241);
    ctx.fillStyle="#6f543c";ctx.fillRect(262,194,58,11);
  },false);
  const tactile=new T.Mesh(new T.PlaneGeometry(.74,.47),new T.MeshBasicMaterial({map:panelMap}));
  tactile.rotation.x=-1.19;tactile.position.set(-17.38,1.76,-6.18);doors.add(tactile);
  box(doors,m.steel,-17.36,1.36,-6.12,.097,.775,.094);
  box(doors,m.gunmetal,-17.36,.997,-6.12,.33,.044,.39);

  // Salisbury Road planting and the low planted retaining wall beside the West Wing.
  const gardens=[
    [[-43.5,-6.1],[-33.3,-6.2],[-33.65,-10],[-29.57,-13.89],[-25.1,-14.92],[-17.11,-17.4],
      [-17.75,-23.2],[-25.02,-21.57],[-34.98,-15.68],[-42.53,-10.7]],
    [[-31.41,-12.5],[-23.55,-14.41],[-19.1,-15.0],[-19.4,-12.2],[-27.13,-9.08],[-31.5,-9.52]],
    [[34.31,-24.82],[41.73,-18.22],[43.92,-11.85],[42.18,-7.44],[37.77,-8.22],[35.47,-16.43]],
    [[38.8,27.52],[44.79,22.81],[43.6,11.73],[41.38,14.89],[37.31,25.13]]
  ];
  function within(poly,x,z){
    let inside=false;
    for(let i=0;i<poly.length;i++){
      const [a,b]=poly[i],[c,d]=poly.at(i-1);
      if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a) inside=!inside;
    }
    return inside;
  }
  const leafBlade=new T.PlaneGeometry(1,1,2,3);
  const lp=leafBlade.getAttribute("position");
  for(let i=0;i<lp.count;i++){
    const x=lp.getX(i),y=lp.getY(i),t=y+.5;
    lp.setXYZ(i,x*(.14+.86*Math.sin(t*Math.PI)),y,.18*Math.sin(t*Math.PI)-Math.abs(x)*.17);
  }
  leafBlade.computeVertexNormals();
  for(const [index,bed] of gardens.entries()){
    paved(foliage,m.tile,bed,.28,.212);
    paved(foliage,m.grass,bed.map(([x,z])=>[x+.12,z+.12]),.31,0);
    const x0=Math.min(...bed.map(a=>a[0])),x1=Math.max(...bed.map(a=>a[0]));
    const z0=Math.min(...bed.map(a=>a[1])),z1=Math.max(...bed.map(a=>a[1]));
    for(let x=x0+.32;x<x1;x+=.69) for(let z=z0+.38;z<z1;z+=.63){
      const X=x+(rand()-.5)*.42,Z=z+(rand()-.5)*.43;
      if(!within(bed,X,Z)) continue;
      if(index===0&&X>-33.8&&X<-22.45&&Z>-17.10&&Z<-8.3) continue;
      const r=.22+rand()*.28;
      const y=.32+r*.35,tone=Math.floor(rand()*m.shrubs.length);
      batch(foliage,sphere,m.shrubs[tone],v(X,y,Z),v(r,r*.40,r*.84),rand()*TAU);
      for(let j=0;j<4;j++){
        const a=rand()*TAU;
        const radius=.085+rand()*r*.69;
        batch(foliage,leafBlade,m.shrubs[(tone+j*2)%6],
          v(X+Math.cos(a)*radius,y+r*.25+rand()*.09,Z+Math.sin(a)*radius),
          v(.15+rand()*.11,.19+rand()*.14,1),a,v(Math.cos(a),rand()*1.12,Math.sin(a)).normalize());
      }
    }
  }
  function tree(x,z,y,h,spread){
    const base=v(x,y,z),fork=v(x+.18,y+.57*h,z-.14);
    beam(foliage,m.trunk,base,fork,.10+h*.014,.11+h*.013,tapered);
    beam(foliage,m.trunk,fork,v(x+.26,y+h*.84,z-.11),.101,.086,tapered);
    for(let i=0;i<9;i++){
      const a=i*2.399+rand()*.23,re=spread*(.51+rand()*.34);
      const middle=v(x+Math.cos(a)*re*.57,y+h*(.67+rand()*.13),z+Math.sin(a)*re*.58);
      const end=v(x+Math.cos(a)*re,y+h*(.76+rand()*.21),z+Math.sin(a)*re);
      beam(foliage,m.trunk,fork,middle,.058,.067,tapered);
      beam(foliage,m.trunk,middle,end,.033,.039,tapered);
      for(let j=0;j<5;j++){
        const p=middle.clone().lerp(end,j*.221);
        p.add(v((rand()-.5)*spread*.67,rand()*h*.133,(rand()-.5)*spread*.61));
        const rr=spread*(.22+rand()*.12);
        batch(foliage,sphere,m.shrubs[(j*3+i)%6],p,v(rr*.76,rr*.51,rr*.71),rand()*TAU);
        for(let k=0;k<21;k++){
          const ang=k*2.399+rand()*.94;
          const off=v(Math.cos(ang)*rr*(.41+rand()*.51),(.13+rand()*.54)*rr,Math.sin(ang)*rr*(.56+rand()*.31));
          batch(foliage,leafBlade,m.shrubs[(k+j+i)%6],p.clone().add(off),
            v(.19+rand()*.20,.32+rand()*.35,1),rand()*2,v(Math.cos(ang),rand()-.29,Math.sin(ang)).normalize());
        }
      }
    }
  }
  tree(-40.82,-10.27,.32,8.7,5.95);
  tree(-35.50,-15.09,.32,6.80,4.08);
  tree(-27.49,-17.58,.34,5.03,3.38);
  tree(38.9,-18.81,.34,8.64,5.52);
  tree(42.63,19.26,.34,5.94,3.83);
  for(const [x,z,d] of [[14.2,-27.51,1],[25.7,-27.02,1],[-11.2,-27.8,1],[44.95,0,0],[45.18,19.28,0]]){
    const h=4.45;
    cylinder(plaza,m.gunmetal,x,.43,z,.12,.85);
    beam(plaza,m.gunmetal,v(x,.0,z),v(x,h,z),.055);
    const a=v(x,h,z),b=v(x+(d?0:-.73),h+.08,z+(d?.78:0));
    beam(plaza,m.gunmetal,a,b,.039);
    box(plaza,m.gunmetal,b.x,b.y,b.z,.38,.115,.229);
    box(plaza,m.warm,b.x,b.y-.062,b.z,.24,.023,.158);
  }
  for(const [x,z,angle] of [[-27.9,-14.83,-.42],[-34.6,-13.18,-.27],[39.9,-15.75,.86],[41.44,13.05,1.5],[29.0,34.73,-.38]]){
    box(plaza,m.wall,x,.37,z,2.16,.46,.68,angle);
    for(let i=0;i<4;i++)box(plaza,m.coping,x+Math.sin(angle)*(i-1.5)*.143,.614,z+Math.cos(angle)*(i-1.5)*.143,2.23,.054,.122,angle);
  }
  for(let i=0;i<9;i++){
    const x=6+i*3.8;
    box(plaza,m.slate,x,.10,-26.96,.457,.043,.365);
    for(let j=0;j<7;j++) box(plaza,m.gunmetal,x+(j-3)*.053,.125,-26.96,.018,.025,.304);
  }
  const curb=[[-43.7,-11.0],[-18.8,-27],[-10.7,-29.2],[34.79,-28.95],[39.5,-24.03]];
  for(let i=1;i<curb.length;i++){
    const [x,z]=curb[i-1],[xx,zz]=curb[i];
    beam(plaza,m.concrete,v(x,.11,z),v(xx,.11,zz),.268,.189,cube);
    for(const h of [.55,1.13])beam(plaza,m.steel,v(x,h,z),v(xx,h,zz),.025,.052,cube);
    const n=Math.ceil(Math.hypot(xx-x,zz-z)/2.10);
    for(let j=0;j<=n;j++){
      const a=v(lerp(x,xx,j/n),.125,lerp(z,zz,j/n));
      beam(plaza,m.gunmetal,a,a.clone().add(v(0,1.05,0)),.042);
    }
  }
  const softRoad=texture(512,128,(ctx,w,h)=>{
    const image=ctx.createImageData(w,h),D=image.data;
    for(let y=0;y<h;y++) for(let x=0;x<w;x++){
      const k=4*(y*w+x),u=x/(w-1),v0=y/(h-1),n=(rand()-.5)*8;
      D[k]=53+n;D[k+1]=60+n;D[k+2]=61+n;
      D[k+3]=235*T.MathUtils.smoothstep(Math.min(u,1-u),0,.12)*T.MathUtils.smoothstep(Math.min(v0,1-v0),0,.2);
    }
    ctx.putImageData(image,0,0);
  },false);
  quad(staging,new T.MeshBasicMaterial({map:softRoad,transparent:true,side:T.DoubleSide,depthWrite:false}),
    v(-59,.01,-44.0),v(58,.01,-44.0),v(58,.01,-25.6),v(-59,.01,-25.6));
  for(let i=0;i<10;i++){
    if(i!==5&&i!==6)box(staging,m.roadWhite,-48+i*10,.022,-35.9,4.94,.011,.104);
  }
  for(let i=0;i<8;i++)box(staging,m.yolk,30.61+i*.866,.027,-36.09,.351,.013,11.64,.012);

  for(const data of batches.values()){
    const m=new T.InstancedMesh(data.geometry,data.material,data.transforms.length);
    for(const [i,transform] of data.transforms.entries())m.setMatrixAt(i,transform);
    m.computeBoundingBox();m.computeBoundingSphere();data.parent.add(m);
  }
  hk.finish();
  root.userData.detailViews={
    lobby:{target:[-13.65,3.18,-3.66],theta:2.98,phi:1.641,distance:8.08,fieldOfView:47},
    ceramic:{target:[30,5,-16],theta:2.70,phi:1.49,distance:10.81,fieldOfView:56},
    ramp:{target:[-22,2.15,-12],theta:-2.08,phi:1.53,distance:16.8,fieldOfView:56},
    salisbury:{target:[-1.4,8,-4],theta:2.51,phi:1.12,span:61,frameWidth:110,exposure:1.06},
    entrance:{target:[-15.45,3.42,-8.40],theta:2.62,phi:1.59,distance:17.45,fieldOfView:61,exposure:1.09,
      mobile:{target:[-18.66,3.48,-8.53],distance:23.0,fieldOfView:62}},
    shell:{target:[20.65,12.91,-8.5],theta:2.35,phi:1.34,distance:47.2,fieldOfView:48,exposure:1.04},
    roof:{target:[-4.3,11.9,4.2],theta:-.63,phi:.48,span:82,frameWidth:109,exposure:1.06},
    night:{target:[4.44,8.05,-6.1],theta:2.69,phi:1.23,span:62,frameWidth:113,exposure:.94,
      lightScale:[.18,.08,.33]}
  };
  root.userData.setPreviewView=view=>{
    night.visible=view==="night";
    for(const pane of m.glazing)pane.emissive.setHex(view==="night"?0x593716:0);
    m.warm.emissiveIntensity=view==="night"?1.92:.24;
    staging.visible=detail!=="district"&&(view==="salisbury"||view==="entrance"||view==="night");
    hk.strength.value=view==="night"?.19:1;
  };
  root.userData.setPreviewView("map");
  return root;
};
