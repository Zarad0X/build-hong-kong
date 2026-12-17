// The as-built heritage compound, in metres above the Grand Piazza (+3.2 mPD).
// +Z faces Salisbury Road. The atlas aligns the main facade with the Lands Department orthophoto.
window.buildHeritage1881=(detail="studio")=>{
  const T=window.THREE,map=detail==="map",root=new T.Group();
  const hk=makeHKFinishes(root,detail),connected=map||hk.atlas||detail==="district";
  root.userData.toLocal=hk.toLocal;
  const group=(name,parent=root)=>{
    const child=new T.Group();child.name=name;parent.add(child);return child;
  };
  const buildings=group("heritage_1881_monuments"),site=group("heritage_1881_levels");
  const landscape=group("heritage_1881_landscape"),streets=group("heritage_1881_streets");
  const fittings=group("heritage_1881_fittings"),lights=group("heritage_1881_lights");
  const v=(x,y,z)=>new T.Vector3(x,y,z),up=v(0,1,0);
  const lerp=T.MathUtils.lerp,tau=Math.PI*2;
  const levels={piazza:0,street:.91,first:3.7,second:7.1,tower:8.68,hotel:11.30};
  const position={tower:[-28.1,74.2],gardenTree:[-10.75,54.4],eastTree:[33.8,36.2],stable:[-35.25,-38.2],
    fire:[29.6,74.1],barracks:[31.55,59.35],headquarters:[-.32,0]};
  const boxGeo=new T.BoxGeometry(1,1,1),columnGeo=new T.CylinderGeometry(1,1,1,map?8:18);
  const globe=new T.SphereGeometry(1,map?12:28,map?8:18),cluster=new T.IcosahedronGeometry(1,map?0:1);
  const mould=new T.LatheGeometry([[.91,0],[1,.05],[.76,.12],[.62,.20],[.79,.36],[.67,.49],[.39,.66],[.37,.79],[.64,.90],[.79,.93],[.83,1]]
    .map(([x,y])=>new T.Vector2(x,y-.5)),map?6:8);
  const faces=new Map(),sets=new Map(),obj=new T.Object3D();
  function random(seed){
    return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  }
  function tex(w,h,paint){
    const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
    paint(canvas.getContext("2d"),w,h);
    const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;
    t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=map?2:8;
    return t;
  }
  const mat=(color,roughness=.8,options={})=>new T.MeshStandardMaterial({color,roughness,...options});
  function grain(base,grainColors,seed,bricks=false){
    return tex(256,256,(g,w,h)=>{
      const rng=random(seed);
      g.fillStyle=base;g.fillRect(0,0,w,h);
      if(bricks)for(let row=0;row<8;row++){
        for(let i=-1;i<4;i++){
          const x=i*64+(row%2)*32;
          const y=row*32;
          g.fillStyle=grainColors[Math.floor(rng()*grainColors.length)];
          g.fillRect(x+1,y+1,62,29);
          g.fillStyle="#f1dfc970";g.fillRect(x+1,y+1,62,.75);
          g.fillStyle="#4e291f94";g.fillRect(x+1,y+29,62,.9);
        }
      }
      for(let i=0;i<5200;i++){
        const x=rng()*w,y=rng()*h,a=.22+rng()**2*2.64;
        g.fillStyle=grainColors[i%grainColors.length];g.fillRect(x,y,a,a*(.25+rng()*.82));
      }
    });
  }
  const lime=grain("#dfd5bf",["#ebdec249","#988c724c","#f5ead673","#aa94783d"],932);
  const sand=grain("#b7a18b",["#7b695b5c","#e4cbb195","#b099825d","#685a4d57"],52);
  const brick=grain("#c2aa90",["#8b4b3c","#a35747","#914e40","#965743","#ad654e"],918,true);
  const granite=grain("#a49485",["#635c5a78","#e3cec49d","#70615b8d","#d3c9b270"],86);
  const grass=grain("#58723e",["#a2a95ba8","#40583790","#617846aa","#323f3190","#85965c80"],406);
  const tile=tex(256,256,(g,w,h)=>{
    const rng=random(4544);
    g.fillStyle="#a9684c";g.fillRect(0,0,w,h);
    for(let i=0;i<16;i++){
      const x=i*w/16;
      const grad=g.createLinearGradient(x,0,x+w/16,0);
      grad.addColorStop(0,"#5e4536");grad.addColorStop(.26,"#b47d63");grad.addColorStop(.54,"#d19b7d");grad.addColorStop(1,"#8f594b");
      g.fillStyle=grad;g.fillRect(x,0,w/16,h);
      for(let j=0;j<8;j++){
        const y=j*h/8;
        g.fillStyle=rng()<.5?"#663c2f49":"#deb29641";g.fillRect(x,y,w/16,h/8);
        g.fillStyle="#754d4055";g.fillRect(x,y,w/16,1.2);
      }
    }
  });
  const timber=tex(192,192,(g,w,h)=>{
    const rng=random(82);g.fillStyle="#8a5c42";g.fillRect(0,0,w,h);
    for(let i=0;i<800;i++){
      g.fillStyle=i%3===0?"#c99f684a":"#42291853";
      g.fillRect(rng()*w,rng()*h,rng()*1.25+0.15,5+rng()*133);
    }
  });
  const stoneMap=tex(256,256,(g,w,h)=>{
    const rng=random(75);
    g.fillStyle="#9b8573";g.fillRect(0,0,w,h);
    for(let j=0;j<8;j++)for(let i=-1;i<7;i++){
      const x=i*43+(j%2)*21.5,y=j*32,c=157+Math.floor(rng()*10);
      g.fillStyle=`rgb(${c+13},${c+1},${c-12})`;g.fillRect(x+.5,y+.5,42,31);
      g.fillStyle="#f1e2c05e";g.fillRect(x+1,y+1,41,.6);
      for(let k=0;k<44;k++){g.fillStyle=k%2?"#f4ddbc63":"#62564668";g.fillRect(x+rng()*42,y+rng()*31,.5+rng(),.43);}
    }
  });
  const m={
    plaster:mat("#f7edd9",.87,{map:lime,bumpMap:lime,bumpScale:.035}),
    white:mat("#ebe1cd",.70),bright:mat("#f2e9d4",.72),shadow:mat("#b0a48b",.88),
    stone:mat("#d7c1ac",.84,{map:sand,bumpMap:sand,bumpScale:.029}),
    blocks:mat("#d5bca4",.88,{map:stoneMap,bumpMap:stoneMap,bumpScale:.039}),
    rubble:mat("#ab927b",.9,{map:stoneMap,bumpMap:stoneMap,bumpScale:.10}),
    pavers:mat("#ded1bc",.89,{map:stoneMap,bumpMap:sand,bumpScale:.015}),
    granite:mat("#c4bab0",.89,{map:granite,bumpMap:granite,bumpScale:.045}),
    red:mat("#af786d",.84,{map:sand}),greenStone:mat("#819196",.81,{map:granite}),
    darkStone:mat("#505d62",.81,{map:granite}),cement:mat("#aa9482",.91,{map:lime}),
    brick:mat("#cda68f",.85,{map:brick,bumpMap:brick,bumpScale:.029}),
    tile:mat("#d3a38a",.79,{map:tile,bumpMap:tile,bumpScale:.018}),
    ridge:mat("#a26951",.75),charcoalTile:mat("#80766a",.89,{map:tile,bumpMap:tile,bumpScale:.028}),
    tar:mat("#d2bb9c",.89,{map:sand}),wood:mat("#97694e",.63,{map:timber,bumpMap:timber,bumpScale:.024}),
    woodDark:mat("#654934",.67,{map:timber}),iron:mat("#2e4037",.54,{metalness:.30}),
    brass:mat("#b69b62",.45,{metalness:.59}),steel:mat("#a0aaac",.47,{metalness:.49}),
    glass:mat("#729393",.20,{transparent:true,opacity:map?.88:.47,depthWrite:false,side:T.DoubleSide,metalness:.26}),
    darkGlass:mat("#354749",.29,{metalness:.40,side:T.DoubleSide}),
    opal:mat("#f4e8b8",.36,{emissive:"#fff0bf",emissiveIntensity:.55}),
    lawn:mat("#8da85f",.93,{map:grass,bumpMap:grass,bumpScale:.036}),
    earth:mat("#5d5044",.9),asphalt:mat("#4b5051",.95,{map:granite}),
    bark:mat("#635c49",.97,{map:timber}),water:mat("#6f9c96",.18,{transparent:true,opacity:.79,metalness:.22,depthWrite:false,side:T.DoubleSide}),
    silver:mat("#bdc2c0",.36,{metalness:.56}),
  };
  m.leaves=["#3b5634","#415e35","#4c673b","#53713e","#627d44","#7a9147","#304d36"].map(c=>mat(c,.94));
  function inst(parent,geo,material,at,scale,turn=0){
    const key=`${parent.id}/${geo.id}/${material.id}`;
    if(!sets.has(key))sets.set(key,{parent,geo,material,data:[]});
    obj.position.copy(at);obj.scale.copy(scale);
    if(typeof turn==="number")obj.rotation.set(0,turn,0);else obj.quaternion.copy(turn);
    obj.updateMatrix();sets.get(key).data.push(obj.matrix.clone());
  }
  function box(p,m,x,y,z,w,h,d,a=0){if(w>.0001&&h>.0001&&d>.0001)inst(p,boxGeo,m,v(x,y,z),v(w,h,d),a);}
  function cyl(p,m,x,y,z,r,h){inst(p,columnGeo,m,v(x,y,z),v(r,h,r));}
  function sphere(p,m,x,y,z,r,vertical=r){inst(p,globe,m,v(x,y,z),v(r,vertical,r));}
  function beam(p,m,a,b,w,d=w,geometry=boxGeo){
    const dir=b.clone().sub(a),length=dir.length();
    if(length<.0001)return;
    inst(p,geometry,m,a.clone().lerp(b,.5),v(w,length,d),new T.Quaternion().setFromUnitVectors(up,dir.divideScalar(length)));
  }
  function frame(parent,x,z,a=0){
    const c=Math.cos(a),s=Math.sin(a);
    const at=(u,y,d)=>v(x+u*c+d*s,y,z-u*s+d*c);
    return {parent,at,box:(m,u,y,d,w,h,k)=>box(parent,m,x+u*c+d*s,y,z-u*s+d*c,w,h,k,a)};
  }
  function addMesh(p,geo,material,shadow=true){
    const o=new T.Mesh(geo,material);
    o.castShadow=shadow&&!map&&!material.transparent;o.receiveShadow=!map;p.add(o);return o;
  }
  function face(p,material,points,uv=null){
    const key=`${p.id}/${material.id}`;
    if(!faces.has(key))faces.set(key,{p,material,vertices:[],uvs:[]});
    const {vertices,uvs}=faces.get(key);
    for(const i of points.length===3?[0,1,2]:[0,1,2,0,2,3]){
      const q=points[i];vertices.push(q.x,q.y,q.z);
      uvs.push(...(uv?.[i]??[q.x*.38,q.z*.38+q.y*.43]));
    }
  }
  function flatPoly(p,m,points,y,holes=[],scale=.34,down=false){
    const loops=[points,...holes],vertices=loops.flat();
    const obj=loops.map(outline=>outline.map(([x,z])=>new T.Vector2(x,-z)));
    for(const tri of T.ShapeUtils.triangulateShape(obj[0],obj.slice(1))){
      const [a,b,c]=tri.map(i=>v(vertices[i][0],y,vertices[i][1]));
      const inv=b.clone().sub(a).cross(c.clone().sub(a)).y<0;
      const corners=inv!==down?[a,c,b]:[a,b,c];
      face(p,m,corners,corners.map(q=>[q.x*scale,q.z*scale]));
    }
  }
  function wall(p,m,points,y0,y1){
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[a,b]=points[i],distance=Math.hypot(a-x,b-z);
      const points3=[v(x,y0,z),v(a,y0,b),v(a,y1,b),v(x,y1,z)];
      const uv=[[0,0],[distance*.45,0],[distance*.45,(y1-y0)*.64],[0,(y1-y0)*.64]];
      face(p,m,points3,uv);
      if(m.side!==T.DoubleSide)face(p,m,points3.toReversed(),uv.toReversed());
    }
  }
  function solid(p,top,side,points,low,high,holes=[]){
    flatPoly(p,top,points,high,holes);
    flatPoly(p,side,points,low,holes,.34,true);
    for(const ring of [points,...holes])wall(p,side,[...ring,ring[0]],low,high);
  }
  const rect=(x,z,a,b)=>[[x,z],[a,z],[a,b],[x,b]];
  function ellipse(x,z,a,b,start=0,end=tau,n=map?20:70){
    return Array.from({length:n+1},(_,i)=>{
      const t=lerp(start,end,i/n);return [x+Math.cos(t)*a,z+Math.sin(t)*b];
    });
  }
  function outline(x,z,a,b,n){return ellipse(x,z,a,b,0,tau,n).slice(0,-1);}
  function trace(p,m,corners,y,wide,height=wide){
    for(let i=1;i<corners.length;i++){
      const [x,z]=corners[i-1],[a,b]=corners[i];
      beam(p,m,v(x,y,z),v(a,y,b),height,wide);
    }
  }
  function ring(p,m,x,z,a,b,width,low,high,n){
    solid(p,m,m,outline(x,z,a,b,n),low,high,[outline(x,z,a-width,b-width,n)]);
  }
  function panel(f,at,y,d,w,h,lines,{background=null,ink="#e9dabc",serif=false}={}){
    const pic=tex(640,Math.min(448,Math.max(100,Math.round(640*h/w))),(c,l,k)=>{
      if(background){c.fillStyle=background;c.fillRect(0,0,l,k);}
      c.textAlign="center";c.textBaseline="middle";c.fillStyle=ink;
      lines.forEach((text,i)=>{
        c.font=`600 ${Math.round(k*.68/lines.length)}px ${serif?"Georgia,":" "} PingFang TC, sans-serif`;
        c.fillText(text,l*.50,k*(i+.53)/lines.length,l*.95);
      });
    });
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:pic,transparent:!background,depthWrite:!!background,
      polygonOffset:true,polygonOffsetFactor:-2,side:T.FrontSide}));
    mesh.position.copy(f.at(at,y,d));mesh.rotateY(Math.atan2(f.at(0,0,1).x-f.at(0,0,0).x,f.at(0,0,1).z-f.at(0,0,0).z));
    f.parent.add(mesh);
  }
  function rail(p,points,y,type="stone"){
    const stone=type==="stone",metal=type==="iron";
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[a,b]=points[i],len=Math.hypot(a-x,b-z);
      const count=Math.max(1,Math.ceil(len/(stone?(map?1.27:.32):metal?.21:1.4)));
      beam(p,stone?m.stone:m.iron,v(x,y+.985,z),v(a,y+.985,b),stone?.135:.044,stone?.23:.076);
      beam(p,stone?m.stone:m.steel,v(x,y+.075,z),v(a,y+.075,b),.15,stone?.22:.053);
      for(let j=0;j<count;j++){
        const t=(j+.5)/count,c=lerp(x,a,t),d=lerp(z,b,t);
        if(stone)inst(p,mould,m.stone,v(c,y+.50,d),v(.103,.84,.103));
        else if(metal)cyl(p,m.iron,c,y+.511,d,.020,.91);
        else cyl(p,m.steel,c,y+.51,d,.032,.96);
      }
      if(!stone&&!metal)face(p,m.glass,[v(x,y+.105,z),v(a,y+.105,b),v(a,y+.951,b),v(x,y+.951,z)]);
    }
  }
  function point(p,x,y,z,intensity,distance,color="#ffd39a"){
    if(connected)return;
    const lamp=new T.PointLight(color,intensity,distance,2);
    lamp.position.set(x,y,z);p.add(lamp);
  }
  hk.glass("heritage",m.darkGlass,.49,26,1.32);
  hk.glass("balustrades",m.glass,.36,19,1.1);
  for(const s of [m.brass,m.steel,m.silver])hk.satin(s,.47);
  for(const [s,w,h,t] of [[m.blocks,.82,.36,1],[m.pavers,.58,.45,2],[m.stone,1.04,.41,1],[m.granite,.68,.31,1],[m.brick,.254,.088,1]])hk.masonry(s,w,h,t);
  m.blocks.color.set("#f5eddf");m.stone.color.set("#f9efdf");m.pavers.color.set("#eee6d8");
  const data={T,map,hk,connected,group,buildings,site,landscape,streets,fittings,lights,v,levels,position,lerp,tau,m,random,
    mat,tex,frame,box,cyl,sphere,beam,face,flatPoly,wall,solid,rect,ellipse,outline,ring,trace,panel,rail,point,inst,
    columnGeo,boxGeo,globe,cluster,mould};
  const terraceAudit=window.buildHeritage1881Terraces(data);
  const buildingAudit=window.buildHeritage1881Buildings(data);

  for(const {p,material,vertices,uvs} of faces.values()){
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
    geo.setAttribute("uv",new T.Float32BufferAttribute(uvs,2));geo.computeVertexNormals();
    addMesh(p,geo,material);
  }
  for(const {parent,geo,material,data} of sets.values()){
    const mesh=new T.InstancedMesh(geo,material,data.length);
    data.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix));mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingBox();
    mesh.castShadow=!map&&!material.transparent;mesh.receiveShadow=!map;parent.add(mesh);
  }

  root.userData.detailViews={
    overview:{target:[-1,9,22],theta:.575,phi:1.08,span:112,frameWidth:152,
      mobile:{target:[-1,8,20],phi:.94,span:152}},
    piazza:{target:[0,9.3,25.3],theta:.026,phi:1.63,distance:51,fieldOfView:63,
      mobile:{target:[.9,9,28.1],distance:54,fieldOfView:63}},
    chart:{target:[8.87,.09,51.13],theta:.07,phi:.441,distance:18,fieldOfView:47},
    shops:{target:[11,2.99,36.45],theta:-.53,phi:1.657,distance:9.35,fieldOfView:52},
    cascade:{target:[.03,10.48,15.83],theta:.027,phi:1.755,distance:9.73,fieldOfView:60},
    banyan:{target:[-10.75,8.22,54.4],theta:.81,phi:1.452,distance:23,fieldOfView:54},
    headquarters:{target:[-.52,16.93,6.1],theta:-.23,phi:1.58,distance:41.3,fieldOfView:52,
      mobile:{target:[-.1,16.0,6.1],theta:-.34,distance:43.5,fieldOfView:64}},
    colonnade:{target:[3,14.35,4.2],theta:-1.13,phi:1.575,distance:17.8,fieldOfView:51,
      mobile:{theta:-1.08,distance:16.5,fieldOfView:59}},
    court:{target:[-2,14.44,-27.1],theta:.199,phi:1.20,distance:15.2,fieldOfView:61,
      mobile:{theta:.21,phi:1.12,distance:15.0,fieldOfView:68}},
    terraces:{target:[-.3,7.2,29.5],theta:.76,phi:1.10,distance:44.0,fieldOfView:55,
      mobile:{theta:.57,phi:1.12,distance:50,fieldOfView:61}},
    tower:{target:[-28.2,12.36,74.2],theta:3.04,phi:1.53,distance:15,fieldOfView:46,
      mobile:{theta:3.04,distance:14.4,fieldOfView:50}},
    fire:{target:[28.0,4.5,70.0],theta:.55,phi:1.46,distance:27,fieldOfView:54,
      mobile:{theta:.65,distance:28.2,fieldOfView:57}},
    stable:{target:[-35.5,14.7,-38.5],theta:.37,phi:1.54,distance:13.7,fieldOfView:58,
      mobile:{theta:.42,distance:15.1,fieldOfView:60}},
    roof:{target:[-1,4.0,20.9],theta:.006,phi:.039,span:148,frameWidth:134,
      mobile:{theta:.004,span:153,frameWidth:97}},
    night:{target:[-.2,8.2,28],theta:.24,phi:1.54,distance:60.5,fieldOfView:58,
      mobile:{theta:.20,distance:64,fieldOfView:62}}
  };
  hk.finish();
  root.userData.setPreviewView=key=>{
    const dark=lights.visible=key==="night";
    hk.strength.value=dark?.14:1;
    m.darkGlass.emissive.setHex(dark?0x99542a:0);
    m.opal.emissiveIntensity=dark?2.81:.55;
    m.white.emissive.setHex(dark?0x402511:0);
  };
  root.userData.setPreviewView("overview");
  root.userData.heritageAudit={levels,position,terraces:terraceAudit,buildings:buildingAudit};
  return root;
};
