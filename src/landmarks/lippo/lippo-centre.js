// Lippo Centre (力寶中心), 89 Queensway, Admiralty.
// Final Wong & Ouyang / Paul Rudolph plans and elevations, registered to LandsD ground footprints.
// X follows the two cores from Cotton Tree Drive toward Tamar Street. +Z faces Queensway.
// Integrates makeHKFinishes (consistent Fresnel sky-mirror glass across far/mapExterior/single,
// satin metallic mega-columns, hk.spray foliage & contact shadows) alongside studio envMap reflections.
window.buildLippoCentre=(detail="studio")=>{
  const T=window.THREE,root=new T.Group();
  root.name="lippo_centre";
  const hk=window.makeHKFinishes(root,detail),{far,atlas}=hk;
  const map=far;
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
  const columnGeo=new T.CylinderGeometry(1,1,1,far?12:28);
  const leafCoarse=new T.IcosahedronGeometry(1,0);
  const sprayA=far?leafCoarse:hk.spray(823,28);
  const sprayB=far?leafCoarse:hk.spray(947,26);
  const ballGeo=new T.SphereGeometry(1,far?8:14,far?6:11);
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
    t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=far?2:8;return t;
  }
  const mat=(color,roughness=.7,opt={})=>new T.MeshStandardMaterial({color,roughness,...opt});
  function speckle(base,colors,seed){
    const sz=far?128:256;
    return texture(sz,sz,(g,w,h)=>{
      const rnd=random(seed);
      g.fillStyle=base;g.fillRect(0,0,w,h);
      for(let i=0;i<(far?70:185);i++){
        const x=rnd()*w,y=rnd()*h,d=(2+rnd()*8.3)*(sz/256);
        const cloud=g.createRadialGradient(x,y,0,x,y,d);
        cloud.addColorStop(0,colors[i%colors.length]);cloud.addColorStop(1,"#92837800");
        g.fillStyle=cloud;g.fillRect(x-d,y-d,d*2,d*2);
      }
      for(let i=0;i<(far?2800:12000);i++){
        const x=rnd()*w,y=rnd()*h,a=(.19+rnd()**2*2.28)*(sz/256);
        g.fillStyle=colors[i%colors.length];g.fillRect(x,y,a,a*(.49+.62*rnd()));
      }
    });
  }
  function reflections(){
    const t=new T.CanvasTexture(canvas(1024,512,(g,w,h)=>{
      const rnd=random(1995);
      const sky=g.createLinearGradient(0,0,0,h);
      for(const [x,c] of [[0,"#2f6294"],[.24,"#6ca1c9"],[.44,"#d7e5ea"],[.52,"#8da9b2"],[.74,"#4a6875"],[1,"#223540"]]){
        sky.addColorStop(x,c);
      }
      g.fillStyle=sky;g.fillRect(0,0,w,h);
      for(let i=0;i<95;i++){
        const x=rnd()*w,y=115+rnd()*120,rad=22+rnd()*92;
        const haze=g.createRadialGradient(x,y,0,x,y,rad);
        haze.addColorStop(0,"#ffffff3c");haze.addColorStop(1,"#e4f0f500");
        g.fillStyle=haze;g.fillRect(x-rad,y-rad,rad*2,rad*2);
      }
      // Crisp angular skyline reflections mirroring Central / Admiralty towers (fac4!)
      for(let i=0;i<54;i++){
        const x=i*19+rnd()*30,y=252-rnd()**2*92,a=6+rnd()*24,b=26+rnd()*82;
        const C=["#567888","#46667a","#7c8d94","#a6a89c","#4c6e7e","#6d92a4","#5a788b"][i%7];
        g.fillStyle=C;g.globalAlpha=.56+rnd()*.32;g.fillRect(x,y,a,b);
        g.fillStyle="#d9e8ec66";g.fillRect(x+.4,y,a*.28,b);
        if(a>11)for(let j=3;j<b*.76;j+=4){
          g.fillStyle=i%2===0?"#cfe2e838":"#1b36483e";g.fillRect(x+2,y+j,a-3,.8);
        }
      }
      g.globalAlpha=1;
      const fog=g.createLinearGradient(0,285,0,400);
      fog.addColorStop(0,"#5e7e8c00");fog.addColorStop(1,"#2f4854e8");
      g.fillStyle=fog;g.fillRect(0,285,w,115);
    }));
    t.colorSpace=T.SRGBColorSpace;t.mapping=T.EquirectangularReflectionMapping;
    return t;
  }
  const env=(far||atlas)?null:reflections();
  const granite=speckle("#c4a896",["#6a5f5888","#e6cebe95","#8e7b70a8","#ead7c27c"],267);
  const pale=speckle("#c6c4ba",["#eee8d084","#5d575080","#d8d0be82","#98948b80"],934);
  const roadMap=speckle("#7c8078",["#62655d84","#b4b0a448","#4d524c68","#73756f72"],3708);
  const aluminum=texture(256,128,(g,w,h)=>{
    const rnd=random(716);
    const c=g.createLinearGradient(0,0,w,0);
    c.addColorStop(0,"#b6c2c6");c.addColorStop(.4,"#eef2ee");c.addColorStop(.73,"#ccd2cc");c.addColorStop(1,"#b6c2c6");
    g.fillStyle=c;g.fillRect(0,0,w,h);
    for(let i=0;i<1400;i++){
      const y=rnd()*h;
      g.fillStyle=i%2?"#4c5a5c12":"#f7f5e820";g.fillRect(rnd()*w,y,30+rnd()*92,rnd()*.5+.18);
    }
  });
  const waterMap=texture(256,256,(g,w,h)=>{
    const r=random(536);
    g.fillStyle="#497476";g.fillRect(0,0,w,h);
    for(let i=0;i<1200;i++){
      const x=r()*w,y=r()*h,a=.6+r()*7.5;
      g.strokeStyle=["#cde4e268","#2a484e90","#e8f4f258","#58828478"][i%4];
      g.lineWidth=.35+r()*.9;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+a*.63,y-1.6,x+a,y+.6);g.stroke();
    }
  });
  // Sparkling cascading waterfall curtain texture (ref7!)
  const cascadeMap=texture(256,128,(g,w,h)=>{
    const r=random(771);
    const gr=g.createLinearGradient(0,0,0,h);
    gr.addColorStop(0,"#edf6f5");gr.addColorStop(.35,"#a8cbc9");gr.addColorStop(.82,"#7ca6a8");gr.addColorStop(1,"#e2f1f0");
    g.fillStyle=gr;g.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=2){
      g.fillStyle=r()>.45?`rgba(255,255,255,${.28+r()*.42})`:`rgba(62,102,106,${.18+r()*.22})`;
      g.fillRect(x,0,1.2+r()*1.8,h);
    }
  });

  // Rich sapphire-teal mirror glass matching Paul Rudolph's real Lippo Centre beside BOC (fac4 & ref3!)
  const skin=mat("#50849c",.16,{metalness:far?.28:.38,vertexColors:true,envMap:env,envMapIntensity:.46});
  const m={
    skin,
    silver:mat("#d8dcda",.36,{metalness:.36,map:aluminum,envMap:env,envMapIntensity:.54}),
    satin:mat("#cfd5d2",.38,{metalness:.42,map:aluminum,envMap:env,envMapIntensity:.58}),
    paleMetal:mat("#c4ccc8",.42,{metalness:.30}),
    graphite:mat("#2b3b42",.54,{metalness:.28}),
    cap:mat("#8c9aa0",.38,{metalness:.38,envMap:env,envMapIntensity:.46}),
    gasket:mat("#243e48",.58),frame:mat("#9bb0b6",.46,{metalness:.36}),
    rail:mat("#5c6c6a",.44,{metalness:.50}),mesh:mat("#3c4d54",.62,{metalness:.24}),
    soffit:mat("#a6aaa3",.72,{map:pale,bumpMap:pale,bumpScale:.013}),
    concrete:mat("#b2afa6",.88,{map:pale,bumpMap:pale,bumpScale:.032}),
    granite:mat("#d4b4a0",.70,{map:granite,bumpMap:granite,bumpScale:.034}),
    brownStone:mat("#ad8c7b",.76,{map:granite,bumpMap:granite,bumpScale:.032}),
    darkStone:mat("#665b53",.74,{map:granite,bumpMap:granite,bumpScale:.024}),
    paving:mat("#dcc2ac",.84,{map:granite,bumpMap:granite,bumpScale:.028}),
    polished:mat("#cfb6a2",.26,{map:granite,bumpMap:granite,bumpScale:.014,envMap:env,envMapIntensity:.34}),
    darkPolished:mat("#706257",.32,{map:granite,envMap:env,envMapIntensity:.30}),
    clear:mat("#8ebfd0",.14,{metalness:.16,envMap:env,envMapIntensity:.62,
      transparent:true,opacity:far?.62:.34,depthWrite:false,side:T.DoubleSide}),
    canopy:mat("#9ec8cc",.22,{metalness:.22,envMap:env,envMapIntensity:.68,
      transparent:true,opacity:.58,depthWrite:false,side:T.DoubleSide}),
    opaqueGlass:mat("#3c6b7e",.18,{metalness:.30,envMap:env,envMapIntensity:.52,side:T.DoubleSide}),
    podiumGlass:mat("#467a90",.16,{metalness:.32,envMap:env,envMapIntensity:.54,side:T.DoubleSide}),
    darkGlass:mat("#325968",.22,{metalness:.24,envMap:env,envMapIntensity:.46,side:T.DoubleSide}),
    pool:mat("#669294",.20,{map:waterMap,bumpMap:waterMap,bumpScale:.042,metalness:.30,envMap:env,envMapIntensity:.52}),
    cascade:mat("#cde4e4",.24,{map:cascadeMap,transparent:true,opacity:.86,side:T.DoubleSide}),
    channel:mat("#9ad0cc",.26,{map:waterMap,emissive:"#4b7c78",emissiveIntensity:.14,side:T.DoubleSide}),
    asphalt:mat("#5c6059",.94,{map:roadMap,bumpMap:roadMap,bumpScale:.022}),
    earth:mat("#423d35",.96),bark:mat("#585145",.93),
    wood:mat("#664a36",.68),brass:mat("#caa86e",.36,{metalness:.58}),
    red:mat("#b82428",.42,{metalness:.18,emissive:"#7a1014",emissiveIntensity:.12}),
    burgundyUrn:mat("#5e1820",.24,{metalness:.18}),
    opal:mat("#fff0c8",.32,{emissive:"#ffd892",emissiveIntensity:.75}),
    warmStrip:new T.MeshBasicMaterial({color:0xffd896,side:T.DoubleSide,toneMapped:false}),
    turf:mat("#5f7842",.94,{map:pale}),
    flower:mat("#c43d78",.82,{vertexColors:!far,side:far?T.FrontSide:T.DoubleSide})
  };
  m.leaves=["#3c5e38","#4e6e3e","#5e7e46","#345640","#497246","#748d4d"].map(c=>
    mat(c,.88,{vertexColors:!far,side:far?T.FrontSide:T.DoubleSide}));

  // Consistent Fresnel sky/harbour reflections across far, atlas, and single (matching BOC & ICC!)
  hk.glass("skin",m.skin,.52,18,1.75);
  hk.glass("podium",m.podiumGlass,.50,16,1.75);
  hk.glass("opaque",m.opaqueGlass,.46,16,1.65);
  hk.glass("dark",m.darkGlass,.42,16,1.60);
  hk.glass("clear",m.clear,.42,14,1.50);
  hk.glass("canopy",m.canopy,.44,14,1.55);
  if(!far){
    for(const mt of [m.silver,m.satin,m.cap,m.brass,m.paleMetal]) hk.satin(mt,.34);
    hk.masonry(m.granite,2.6,1.8,2);
    hk.masonry(m.paving,2.4,2.4,1);
  }

  const skinColor=(r,g,b)=>new T.Color(r,g,b);
  function inst(p,g,mt,at,scale,rotate=0){
    const key=`${p.id}:${g.id}:${mt.id}`;
    if(!buckets.has(key))buckets.set(key,{p,g,m:mt,items:[]});
    q.position.copy(at);q.scale.copy(scale);
    if(typeof rotate==="number")q.rotation.set(0,rotate,0);else q.quaternion.copy(rotate);
    q.updateMatrix();buckets.get(key).items.push(q.matrix.clone());
  }
  function box(p,mt,x,y,z,a,b,c,t=0){
    if(a>.0009&&b>.0009&&c>.0009)inst(p,cube,mt,v(x,y,z),v(a,b,c),t);
  }
  function circle(p,mt,x,y,z,r,h){if(h>.0009)inst(p,columnGeo,mt,v(x,y,z),v(r,h,r));}
  function sphere(p,mt,x,y,z,r,h=r){inst(p,ballGeo,mt,v(x,y,z),v(r,h,r));}
  function beam(p,mt,a,b,w,d=w,geometry=cube){
    const delta=b.clone().sub(a),l=delta.length();
    if(l>.0008)inst(p,geometry,mt,a.clone().lerp(b,.5),v(w,l,d),
      new T.Quaternion().setFromUnitVectors(up,delta.divideScalar(l)));
  }
  function frame(p,x,z,a=0){
    const c=Math.cos(a),s=Math.sin(a),at=(u,y,d)=>v(x+c*u+s*d,y,z-s*u+c*d);
    return {p,a,at,box:(mt,u,y,d,w,h,k)=>{
      const o=at(u,y,d);box(p,mt,o.x,o.y,o.z,w,h,k,a);
    }};
  }
  function mesh(p,g,mt,cast=true){
    const o=new T.Mesh(g,mt);o.receiveShadow=!far&&!atlas;o.castShadow=cast&&!far&&!atlas&&!mt.transparent;p.add(o);return o;
  }
  const ring=(x,z,r,n=far?12:28)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i*tau/n),z+r*Math.sin(i*tau/n)]);
  const rect=(x,z,u,a)=>[[x,z],[u,z],[u,a],[x,a]];
  function face(p,mt,ps,uvs=null,col=null){
    const key=`${p.id}:${mt.id}`;
    if(!surfaces.has(key))surfaces.set(key,{p,m:mt,coords:[],uv:[],rgb:[]});
    const r=surfaces.get(key);
    for(const i of ps.length===3?[0,1,2]:[0,1,2,0,2,3]){
      const a=ps[i];r.coords.push(a.x,a.y,a.z);r.uv.push(...(uvs?.[i]??[a.x*.34,a.z*.34+a.y*.61]));
      if(mt.vertexColors)r.rgb.push(col?.[i]?.r??1,col?.[i]?.g??1,col?.[i]?.b??1);
    }
  }
  function polygon(p,mt,ps,y,{holes=[],scale=.48,bottom=false}={}){
    const polygons=[ps,...holes],points=polygons.flat();
    const loops=polygons.map(shape=>shape.map(([x,z])=>new T.Vector2(x,-z)));
    for(const indices of T.ShapeUtils.triangulateShape(loops[0],loops.slice(1))){
      const trip=indices.map(i=>v(points[i][0],y,points[i][1]));
      const sign=trip[1].clone().sub(trip[0]).cross(trip[2].clone().sub(trip[0])).y<0;
      if(sign!==bottom)trip.reverse();
      face(p,mt,trip,trip.map(a=>[a.x*scale,a.z*scale]));
    }
  }
  function wall(p,mt,path,y0,y1,double=false,scale=.53){
    for(let i=1;i<path.length;i++){
      const [a,b]=path[i-1],[x,z]=path[i],l=Math.hypot(x-a,z-b);
      const patch=[v(a,y0,b),v(a,y1,b),v(x,y1,z),v(x,y0,z)];
      const uv=[[0,0],[0,(y1-y0)*scale],[l*scale,(y1-y0)*scale],[l*scale,0]];
      face(p,mt,patch,uv);
      if(double&&!mt.transparent)face(p,mt,patch.toReversed(),uv.toReversed());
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
  function trace(p,mt,path,y,wide,height=wide){
    for(let i=1;i<path.length;i++){
      const [a,b]=path[i-1],[x,z]=path[i];
      beam(p,mt,v(a,y,b),v(x,y,z),height,wide);
    }
  }
  function sign(f,u,y,z,w,h,lines,{bg=null,ink="#efe6ce",weight=600,always=false}={}){
    if(far&&!always)return null;
    const tex=texture(768,Math.max(128,Math.min(500,Math.round(768*h/w))),(g,x,y)=>{
      if(bg){g.fillStyle=bg;g.fillRect(0,0,x,y);}
      g.fillStyle=ink;g.textAlign="center";g.textBaseline="middle";
      lines.forEach((label,i)=>{
        g.font=`${weight} ${Math.round(y*.69/lines.length)}px "PingFang TC", Arial, sans-serif`;
        g.fillText(label,x/2,y*(i+.53)/lines.length,x*.96);
      });
    });
    const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:!bg,depthWrite:!!bg,
      polygonOffset:true,polygonOffsetFactor:-1,side:T.FrontSide,toneMapped:false}));
    o.position.copy(f.at(u,y,z));o.rotation.y=f.a;f.p.add(o);
    return o;
  }
  function point(p,x,y,z,intensity,distance,color="#ffdda8"){
    if(far||atlas)return;
    const light=new T.PointLight(color,intensity,distance,2);
    light.position.set(x,y,z);p.add(light);
  }
  const data={T,hk,far,atlas,map,group,towers,podium,ground,street,fittings,skywalk,lamps,warm,levels,pos,v,lerp,tau,random,texture,
    m,mat,skinColor,inst,box,circle,sphere,beam,frame,mesh,face,wall,ring,rect,polygon,solid,trace,sign,point,columnGeo,cube,sprayA,sprayB};
  const towerData=window.buildLippoTowers(data);
  const baseData=window.buildLippoPodium(data);

  for(const {p,m:mt,coords,uv,rgb} of surfaces.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(coords,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    if(rgb.length)g.setAttribute("color",new T.Float32BufferAttribute(rgb,3));
    g.computeVertexNormals();mesh(p,g,mt);
  }
  for(const {p,g,m:mt,items} of buckets.values()){
    const o=new T.InstancedMesh(g,mt,items.length);
    items.forEach((t,i)=>o.setMatrixAt(i,t));o.instanceMatrix.needsUpdate=true;o.computeBoundingBox();o.computeBoundingSphere();
    o.castShadow=!far&&!atlas&&!mt.transparent;o.receiveShadow=!far&&!atlas;p.add(o);
  }
  hk.finish();

  root.userData.detailViews={
    queensway:{target:[-1.8,84.0,1.8],theta:.34,phi:1.345,span:212,frameWidth:143,
      mobile:{target:[-1.7,86,-1],theta:.33,phi:1.28,span:215,frameWidth:100}},
    drake:{target:[0,83,0],theta:3.485,phi:1.36,span:213,frameWidth:151,mobile:{theta:3.43,span:212,frameWidth:100}},
    cantilevers:{target:[6.7,108.3,-4.0],theta:.40,phi:1.69,distance:115.0,fieldOfView:54,
      mobile:{target:[5.9,111,-2.0],theta:.44,distance:124,fieldOfView:59}},
    columns:{target:[-2.0,24.0,9.1],theta:.03,phi:1.74,distance:67.0,fieldOfView:54,
      mobile:{target:[-.4,25.0,11.9],theta:.14,distance:65.0,fieldOfView:62}},
    fountains:{target:[-3.4,4.45,19.5],theta:.48,phi:1.445,distance:32.0,fieldOfView:61,
      mobile:{target:[1.4,4.4,18.0],theta:.54,distance:36.6,fieldOfView:66}},
    lobby:{target:[-3.2,9.65,-7.1],theta:3.19,phi:1.64,distance:14.7,fieldOfView:64,lightScale:[.78,.62,.78],
      mobile:{target:[-.8,9.3,-6.2],theta:3.15,distance:15.05,fieldOfView:66}},
    skywalk:{target:[32.8,10.65,22.9],theta:1.24,phi:1.49,distance:50.0,fieldOfView:53,
      mobile:{target:[35.5,10.8,24.9],theta:1.25,distance:51.9,fieldOfView:62}},
    roof:{target:[0,175,1.1],theta:.36,phi:.64,span:118,frameWidth:123,mobile:{theta:.33,phi:.47,span:151,frameWidth:94}},
    night:{target:[-1.1,84.0,2.2],theta:.36,phi:1.42,span:210,frameWidth:135,exposure:1.18,lightScale:[.22,.12,.20],
      mobile:{target:[-1,88,1.34],theta:.36,phi:1.33,span:213,frameWidth:103}}
  };
  root.userData.setPreviewView=key=>{
    const night=key==="night";
    lamps.visible=night;
    warm.visible=key==="lobby"||key==="fountains"||key==="columns"||night;
    street.visible=!far&&!atlas;
    hk.strength.value=night?.20:1;
    m.skin.color.set(night?"#4a7086":"#50849c");
    m.skin.envMapIntensity=night?.28:.46;
    m.red.emissiveIntensity=night?1.25:.12;
    m.opal.emissiveIntensity=night?1.65:.75;
    if(baseData.daySign&&baseData.nightSign){
      baseData.daySign.visible=!night;
      baseData.nightSign.visible=night;
    }
  };
  root.userData.setPreviewView("queensway");
  root.userData.lippoAudit={levels,pos,towers:towerData,base:baseData};
  return root;
};
