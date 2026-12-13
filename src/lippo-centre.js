// Final Wong & Ouyang plans and elevations, registered to the LandsD ground footprints.
// X follows the two cores from Cotton Tree Drive toward Tamar Street. +Z faces Queensway.
window.buildLippoCentre=(detail="studio")=>{
  const T=window.THREE,map=detail==="map",root=new T.Group();
  const group=(name,parent=root)=>{
    const p=new T.Group();p.name=name;parent.add(p);return p;
  };
  const towers=group("lippo_towers"),podium=group("lippo_podium"),ground=group("lippo_local_ground");
  const street=group("lippo_queensway_context"),fittings=group("lippo_fittings"),skywalk=group("lippo_footbridges");
  const lamps=group("lippo_night_lighting"),warm=group("lippo_interior_lighting");
  const levels={queensway:0,drake:.59,bridge:5.57,lobby:5.0,mezzanine:13.0,podium2:17,podium3:23,podium4:29};
  const pos={west:-24.55,east:24.46};
  const v=(x,y,z)=>new T.Vector3(x,y,z),up=v(0,1,0),tau=Math.PI*2;
  const lerp=T.MathUtils.lerp,cube=new T.BoxGeometry(1,1,1);
  const columnGeo=new T.CylinderGeometry(1,1,1,map?12:30);
  const leafGeo=new T.IcosahedronGeometry(1,map?0:1);
  const ballGeo=new T.SphereGeometry(1,14,11);
  const q=new T.Object3D(),buckets=new Map(),surfaces=new Map();

  function random(seed){
    return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  }
  function canvas(w,h,draw){
    const c=document.createElement("canvas");c.width=w;c.height=h;
    draw(c.getContext("2d"),w,h);return c;
  }
  function texture(w,h,draw){
    const t=new T.CanvasTexture(canvas(w,h,draw));
    t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=map?2:8;return t;
  }
  const mat=(color,roughness=.7,opt={})=>new T.MeshStandardMaterial({color,roughness,...opt});
  function speckle(base,colors,seed){
    return texture(256,256,(g,w,h)=>{
      const rnd=random(seed);
      g.fillStyle=base;g.fillRect(0,0,w,h);
      for(let i=0;i<185;i++){
        const x=rnd()*w,y=rnd()*h,d=2+rnd()*8.3;
        const cloud=g.createRadialGradient(x,y,0,x,y,d);
        cloud.addColorStop(0,colors[i%colors.length]);cloud.addColorStop(1,"#92837800");
        g.fillStyle=cloud;g.fillRect(x-d,y-d,d*2,d*2);
      }
      for(let i=0;i<13500;i++){
        const x=rnd()*w,y=rnd()*h,a=.19+rnd()**2*2.28;
        g.fillStyle=colors[i%colors.length];g.fillRect(x,y,a,a*(.49+.62*rnd()));
      }
    });
  }
  function reflections(){
    const t=new T.CanvasTexture(canvas(1024,512,(g,w,h)=>{
      const rnd=random(1995);
      const sky=g.createLinearGradient(0,0,0,h);
      for(const [x,c] of [[0,"#466f93"],[.25,"#759db1"],[.45,"#c9d8ce"],[.52,"#849a98"],[.73,"#506a6b"],[1,"#293b40"]]){
        sky.addColorStop(x,c);
      }
      g.fillStyle=sky;g.fillRect(0,0,w,h);
      for(let i=0;i<97;i++){
        const x=rnd()*w,y=134+rnd()*116,rad=18+rnd()*85;
        const haze=g.createRadialGradient(x,y,0,x,y,rad);
        haze.addColorStop(0,"#e8e8d02e");haze.addColorStop(1,"#dee9d900");
        g.fillStyle=haze;g.fillRect(x-rad,y-rad,rad*2,rad*2);
      }
      // An angular, low-frequency horizon reflection in the glass. It does not add buildings to the atlas.
      for(let i=0;i<51;i++){
        const x=i*20+rnd()*36,y=251-rnd()**2*82,a=6+rnd()*23,b=22+rnd()*72;
        const C=["#607a7d","#526e78","#78817b","#a49b82","#5d7377","#719098","#677d87"][i%7];
        g.fillStyle=C;g.globalAlpha=.55+rnd()*.33;g.fillRect(x,y,a,b);
        g.fillStyle="#c7d5bd5e";g.fillRect(x+.44,y,a*.27,b);
        if(i%4===0){g.fillStyle="#758a8a";g.fillRect(x+a*.22,y-3,a*.48,3);}
        if(a>12)for(let j=3;j<b*.75;j+=4){
          g.fillStyle=i%2===0?"#bbcec32c":"#1f3b4b34";g.fillRect(x+2,y+j,a-3,.75);
        }
      }
      g.globalAlpha=1;
      const fog=g.createLinearGradient(0,283,0,397);
      fog.addColorStop(0,"#6b858400");fog.addColorStop(1,"#3c5359e8");
      g.fillStyle=fog;g.fillRect(0,283,w,114);
    }));
    t.colorSpace=T.SRGBColorSpace;t.mapping=T.EquirectangularReflectionMapping;
    return t;
  }
  const env=map?null:reflections();
  const granite=speckle("#c0a695",["#675f5a88","#e3c9b993","#89796faa","#e6d2bd7b"],267);
  const pale=speckle("#bab8ac",["#e8e1c581","#554f4984","#d1c7b381","#918e8580"],934);
  const roadMap=speckle("#84867d",["#68695e83","#bab6a84c","#53595169","#797a7273"],3708);
  const aluminum=texture(256,128,(g,w,h)=>{
    const rnd=random(716);
    const c=g.createLinearGradient(0,0,w,0);
    c.addColorStop(0,"#a6b5b9");c.addColorStop(.4,"#e6ebde");c.addColorStop(.73,"#bfc6bd");c.addColorStop(1,"#a6b5b9");
    g.fillStyle=c;g.fillRect(0,0,w,h);
    for(let i=0;i<1640;i++){
      const y=rnd()*h;
      g.fillStyle=i%2?"#49575811":"#f3efdd1c";g.fillRect(rnd()*w,y,32+rnd()*96,rnd()*.52+.18);
    }
  });
  const waterMap=texture(256,256,(g,w,h)=>{
    const r=random(536);
    g.fillStyle="#3c615f";g.fillRect(0,0,w,h);
    for(let i=0;i<1020;i++){
      const x=r()*w,y=r()*h,a=.5+r()*6.7;
      g.strokeStyle=["#82a4a254","#263e43a1","#a4b7aa66","#41656671"][i%4];
      g.lineWidth=.30+r()*.8;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+a*.63,y-1.86,x+a,y+.65);g.stroke();
    }
  });
  const skin=mat("#a0b8ba",.208,{metalness:map?.16:.56,vertexColors:true,envMap:env,envMapIntensity:.71});
  const m={
    skin,
    silver:mat("#ccc9bd",.42,{metalness:.33,map:aluminum,envMap:env,envMapIntensity:.59}),
    satin:mat("#bec4be",.43,{metalness:.40,map:aluminum,envMap:env,envMapIntensity:.64}),
    paleMetal:mat("#b6bfbb",.45,{metalness:.29}),
    graphite:mat("#34444a",.59,{metalness:.25}),
    cap:mat("#6d7979",.44,{metalness:.34,envMap:env,envMapIntensity:.48}),
    gasket:mat("#334f55",.63),frame:mat("#899b9b",.55,{metalness:.33}),
    rail:mat("#556562",.48,{metalness:.53}),mesh:mat("#47565a",.66,{metalness:.22}),
    soffit:mat("#9b9e95",.73,{map:pale,bumpMap:pale,bumpScale:.013}),
    concrete:mat("#a9a69b",.90,{map:pale,bumpMap:pale,bumpScale:.036}),
    granite:mat("#d2b19e",.73,{map:granite,bumpMap:granite,bumpScale:.036}),
    brownStone:mat("#ad8d7c",.80,{map:granite,bumpMap:granite,bumpScale:.035}),
    darkStone:mat("#695e56",.78,{map:granite,bumpMap:granite,bumpScale:.026}),
    paving:mat("#dcc1ab",.86,{map:granite,bumpMap:granite,bumpScale:.03}),
    polished:mat("#c9b19e",.30,{map:granite,bumpMap:granite,bumpScale:.016,envMap:env,envMapIntensity:.29}),
    darkPolished:mat("#73665b",.39,{map:granite,envMap:env,envMapIntensity:.25}),
    clear:mat("#8eb7bd",.19,{metalness:.12,envMap:env,envMapIntensity:.57,
      transparent:true,opacity:map?.67:.32,depthWrite:false,side:T.DoubleSide}),
    canopy:mat("#a1c8c3",.27,{metalness:.21,envMap:env,envMapIntensity:.71,
      transparent:true,opacity:.61,depthWrite:false,side:T.DoubleSide}),
    opaqueGlass:mat("#547879",.28,{metalness:.34,envMap:env,envMapIntensity:.68,side:T.DoubleSide}),
    pool:mat("#638681",.27,{map:waterMap,bumpMap:waterMap,bumpScale:.046,metalness:.31,envMap:env,envMapIntensity:.47}),
    channel:mat("#82b1ad",.32,{map:waterMap,emissive:"#3a655f",emissiveIntensity:.10,side:T.DoubleSide}),
    asphalt:mat("#5d6057",.95,{map:roadMap,bumpMap:roadMap,bumpScale:.024}),
    earth:mat("#423d35",.96),bark:mat("#585145",.93),
    wood:mat("#604634",.70),brass:mat("#bda16d",.42,{metalness:.52}),
    red:mat("#95292c",.62,{metalness:.12}),
    opal:mat("#f4e6bf",.37,{emissive:"#ffe0a4",emissiveIntensity:.66}),
    turf:mat("#667b46",.95,{map:pale}),
  };
  m.leaves=["#3e5b3c","#526b42","#617c47","#385644","#4c744b","#788f4f"].map(c=>mat(c,.95));
  const skinColor=(r,g,b)=>new T.Color(r,g,b);
  function inst(p,g,m,at,scale,rotate=0){
    const key=`${p.id}:${g.id}:${m.id}`;
    if(!buckets.has(key))buckets.set(key,{p,g,m,items:[]});
    q.position.copy(at);q.scale.copy(scale);
    if(typeof rotate==="number")q.rotation.set(0,rotate,0);else q.quaternion.copy(rotate);
    q.updateMatrix();buckets.get(key).items.push(q.matrix.clone());
  }
  function box(p,m,x,y,z,a,b,c,t=0){
    if(a>.0009&&b>.0009&&c>.0009)inst(p,cube,m,v(x,y,z),v(a,b,c),t);
  }
  function circle(p,m,x,y,z,r,h){if(h>.0009)inst(p,columnGeo,m,v(x,y,z),v(r,h,r));}
  function sphere(p,m,x,y,z,r,h=r){inst(p,ballGeo,m,v(x,y,z),v(r,h,r));}
  function beam(p,m,a,b,w,d=w,geometry=cube){
    const delta=b.clone().sub(a),l=delta.length();
    if(l>.0008)inst(p,geometry,m,a.clone().lerp(b,.5),v(w,l,d),
      new T.Quaternion().setFromUnitVectors(up,delta.divideScalar(l)));
  }
  function frame(p,x,z,a=0){
    const c=Math.cos(a),s=Math.sin(a),at=(u,y,d)=>v(x+c*u+s*d,y,z-s*u+c*d);
    return {p,a,at,box:(m,u,y,d,w,h,k)=>{
      const o=at(u,y,d);box(p,m,o.x,o.y,o.z,w,h,k,a);
    }};
  }
  function mesh(p,g,m,cast=true){
    const o=new T.Mesh(g,m);o.receiveShadow=!map;o.castShadow=cast&&!map&&!m.transparent;p.add(o);return o;
  }
  const ring=(x,z,r,n=map?12:30)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i*tau/n),z+r*Math.sin(i*tau/n)]);
  const rect=(x,z,u,a)=>[[x,z],[u,z],[u,a],[x,a]];
  function face(p,m,ps,uvs=null,col=null){
    const key=`${p.id}:${m.id}`;
    if(!surfaces.has(key))surfaces.set(key,{p,m,coords:[],uv:[],rgb:[]});
    const r=surfaces.get(key);
    for(const i of ps.length===3?[0,1,2]:[0,1,2,0,2,3]){
      const a=ps[i];r.coords.push(a.x,a.y,a.z);r.uv.push(...(uvs?.[i]??[a.x*.34,a.z*.34+a.y*.61]));
      if(m.vertexColors)r.rgb.push(col?.[i]?.r??1,col?.[i]?.g??1,col?.[i]?.b??1);
    }
  }
  function polygon(p,m,ps,y,{holes=[],scale=.48,bottom=false}={}){
    const polygons=[ps,...holes],points=polygons.flat();
    const loops=polygons.map(shape=>shape.map(([x,z])=>new T.Vector2(x,-z)));
    for(const indices of T.ShapeUtils.triangulateShape(loops[0],loops.slice(1))){
      const trip=indices.map(i=>v(points[i][0],y,points[i][1]));
      const sign=trip[1].clone().sub(trip[0]).cross(trip[2].clone().sub(trip[0])).y<0;
      if(sign!==bottom)trip.reverse();
      face(p,m,trip,trip.map(a=>[a.x*scale,a.z*scale]));
    }
  }
  function wall(p,m,path,y0,y1,double=false,scale=.53){
    for(let i=1;i<path.length;i++){
      const [a,b]=path[i-1],[x,z]=path[i],l=Math.hypot(x-a,z-b);
      const patch=[v(a,y0,b),v(a,y1,b),v(x,y1,z),v(x,y0,z)];
      const uv=[[0,0],[0,(y1-y0)*scale],[l*scale,(y1-y0)*scale],[l*scale,0]];
      face(p,m,patch,uv);
      if(double&&!m.transparent)face(p,m,patch.toReversed(),uv.toReversed());
    }
  }
  function solid(p,top,side,pts,y0,y1,holes=[]){
    polygon(p,top,pts,y1,{holes});
    polygon(p,side,pts,y0,{holes,bottom:true});
    for(const [i,path] of [pts,...holes].entries()){
      const points=i===0?path:path.toReversed();
      wall(p,side,[...points,points[0]],y0,y1);
    }
  }
  function trace(p,m,path,y,wide,height=wide){
    for(let i=1;i<path.length;i++){
      const [a,b]=path[i-1],[x,z]=path[i];
      beam(p,m,v(a,y,b),v(x,y,z),height,wide);
    }
  }
  function sign(f,u,y,z,w,h,lines,{bg=null,ink="#efe6ce",weight=600}={}){
    if(map)return;
    const tex=texture(768,Math.max(128,Math.min(500,Math.round(768*h/w))),(g,x,y)=>{
      if(bg){g.fillStyle=bg;g.fillRect(0,0,x,y);}
      g.fillStyle=ink;g.textAlign="center";g.textBaseline="middle";
      lines.forEach((label,i)=>{
        g.font=`${weight} ${Math.round(y*.69/lines.length)}px "PingFang TC", Arial, sans-serif`;
        g.fillText(label,x/2,y*(i+.53)/lines.length,x*.96);
      });
    });
    const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:!bg,depthWrite:!!bg,
      polygonOffset:true,polygonOffsetFactor:-1,side:T.FrontSide}));
    o.position.copy(f.at(u,y,z));o.rotation.y=f.a;f.p.add(o);
  }
  function point(p,x,y,z,intensity,distance,color="#ffdda8"){
    if(map)return;
    const light=new T.PointLight(color,intensity,distance,2);
    light.position.set(x,y,z);p.add(light);
  }
  const data={T,map,group,towers,podium,ground,street,fittings,skywalk,lamps,warm,levels,pos,v,lerp,tau,random,texture,
    m,mat,skinColor,inst,box,circle,sphere,beam,frame,mesh,face,wall,ring,rect,polygon,solid,trace,sign,point,columnGeo,cube,leafGeo};
  const towerData=window.buildLippoTowers(data);
  const baseData=window.buildLippoPodium(data);

  for(const {p,m,coords,uv,rgb} of surfaces.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(coords,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    if(rgb.length)g.setAttribute("color",new T.Float32BufferAttribute(rgb,3));
    g.computeVertexNormals();mesh(p,g,m);
  }
  for(const {p,g,m,items} of buckets.values()){
    const o=new T.InstancedMesh(g,m,items.length);
    items.forEach((t,i)=>o.setMatrixAt(i,t));o.instanceMatrix.needsUpdate=true;o.computeBoundingBox();
    o.castShadow=!map&&!m.transparent;o.receiveShadow=!map;p.add(o);
  }
  root.userData.detailViews={
    queensway:{target:[-1.8,84.0,1.8],theta:.34,phi:1.345,span:212,frameWidth:143,
      mobile:{target:[-1.7,86,-1],theta:.33,phi:1.28,span:215,frameWidth:100}},
    drake:{target:[0,83,0],theta:3.485,phi:1.36,span:213,frameWidth:151,mobile:{theta:3.43,span:212,frameWidth:100}},
    cantilevers:{target:[6.7,108.3,-4.0],theta:.40,phi:1.69,distance:115.0,fieldOfView:54,
      mobile:{target:[5.9,111,-2.0],theta:.44,distance:124,fieldOfView:59}},
    columns:{target:[-2.0,24.0,9.1],theta:.03,phi:1.74,distance:67.0,fieldOfView:54,
      mobile:{target:[-.4,25.0,11.9],theta:.14,distance:65.0,fieldOfView:62}},
    fountains:{target:[-3.4,4.15,19.5],theta:.48,phi:1.445,distance:32.0,fieldOfView:61,
      mobile:{target:[1.4,4.4,18.0],theta:.54,distance:36.6,fieldOfView:66}},
    lobby:{target:[-3.2,9.65,-7.1],theta:3.19,phi:1.64,distance:14.7,fieldOfView:64,
      mobile:{target:[-.8,9.3,-6.2],theta:3.15,distance:15.05,fieldOfView:66}},
    skywalk:{target:[32.8,10.65,22.9],theta:1.24,phi:1.49,distance:50.0,fieldOfView:53,
      mobile:{target:[35.5,10.8,24.9],theta:1.25,distance:51.9,fieldOfView:62}},
    roof:{target:[0,175,1.1],theta:.36,phi:.64,span:118,frameWidth:123,mobile:{theta:.33,phi:.47,span:151,frameWidth:94}},
    night:{target:[-1.1,85.1,2.2],theta:.36,phi:1.42,span:210,frameWidth:135,
      mobile:{target:[-1,88,1.34],theta:.36,phi:1.33,span:213,frameWidth:103}}
  };
  root.userData.setPreviewView=key=>{
    const night=key==="night";
    lamps.visible=night;warm.visible=key==="lobby"||night;
    m.skin.color.set(night?"#70929c":"#a0b8ba");
    m.skin.envMapIntensity=night?.38:.71;
  };
  root.userData.setPreviewView("queensway");
  root.userData.lippoAudit={levels,pos,towers:towerData,base:baseData};
  return root;
};
