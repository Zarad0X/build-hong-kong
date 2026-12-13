// Estate footprint and floor levels from LandsD. +X faces Tan Fung House from the courts.
window.buildChoiHung=(detail="studio")=>{
  const T=window.THREE,map=detail==="map",root=new T.Group();
  const v=(x,y,z)=>new T.Vector3(x,y,z),up=v(0,1,0),tau=Math.PI*2;
  const group=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  const buildings=group("choi_hung_housing"),deck=group("choi_hung_car_park"),site=group("choi_hung_site"),context=group("choi_hung_context");
  const planting=group("choi_hung_planting"),lamps=group("choi_hung_night_lighting"),shops=group("choi_hung_market_shops");
  const cube=new T.BoxGeometry(1,1,1),cylinder=new T.CylinderGeometry(1,1,1,map?8:18);
  const sphereGeo=new T.SphereGeometry(1,map?8:15,map?6:10),leaf=new T.IcosahedronGeometry(1,0);
  const q=new T.Object3D(),batches=new Map(),faces=new Map(),labels=new Map(),stats={};
  const plan=window.CHOI_HUNG_LAYOUT;

  function random(seed){
    return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
  }
  function tex(w,h,draw,repeat=true){
    const c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"),w,h);
    const a=new T.CanvasTexture(c);a.colorSpace=T.SRGBColorSpace;
    if(repeat)a.wrapS=a.wrapT=T.RepeatWrapping;
    a.anisotropy=map?2:8;return a;
  }
  const mat=(color,roughness=.86,opt={})=>new T.MeshStandardMaterial({color,roughness,...opt});
  function noise(base,shades,seed,{marks=9500,speckle=.93,streak=0}={}){
    return tex(256,256,(g,w,h)=>{
      const r=random(seed);g.fillStyle=base;g.fillRect(0,0,w,h);
      for(let i=0;i<marks;i++){
        const x=r()*w,y=r()*h,a=(r()**2+.21)*speckle;
        g.fillStyle=shades[i%shades.length];g.fillRect(x,y,a*(.58+r()),a*(.60+r()));
      }
      for(let i=0;i<streak;i++){
        const x=r()*w,y=r()*h,length=8+r()**2*118;
        const a=g.createLinearGradient(x,y,x,y+length);
        a.addColorStop(0,"#514a371f");a.addColorStop(1,"#72675400");
        g.fillStyle=a;g.fillRect(x,y,.6+r()**2*1.6,length);
      }
    });
  }
  const painted=noise("#e2dfd3",["#aa9f8f65","#d1c9ba82","#f2f1df6e","#988a7341"],901,{speckle:1.68,streak:70});
  const lime=noise("#edece0",["#b3ad9d44","#837a6137","#fffae99e","#d1cdc064"],776,{speckle:1.57,streak:45});
  const concrete=noise("#a8a49a",["#645f5866","#ccc8bc84","#837f776a","#504b4429"],246,{speckle:2.4,streak:12});
  const roofWear=tex(512,512,(g,w,h)=>{
    const r=random(791);g.fillStyle="#6b6760";g.fillRect(0,0,w,h);
    for(let i=0;i<90;i++){
      const x=r()*w,y=r()*h,a=6+r()*33;
      const d=g.createRadialGradient(x,y,0,x,y,a);d.addColorStop(0,i%3===0?"#d1cbb150":"#36352e83");d.addColorStop(1,"#69655300");
      g.fillStyle=d;g.fillRect(x-a,y-a,a*2,a*2);
    }
    for(let i=0;i<17500;i++){
      g.fillStyle=i%4===0?"#e8dfc799":"#2d2e2940";g.fillRect(r()*w,r()*h,.24+r()*2,.24+r()*2);
    }
    for(let i=0;i<6;i++){
      const d=i*h/6;g.fillStyle="#534e48cd";g.fillRect(d,0,1.54,h);g.fillRect(0,d,w,1.07);
      g.fillStyle="#cabfa94b";g.fillRect(d+1.5,0,.66,h);g.fillRect(0,d+1,w,.87);
    }
  });
  const rubber=noise("#d9d6c9",["#5f5942a3","#f5eee685","#c0b7a798","#867b6250"],909,{speckle:2.6});
  const paving=tex(512,512,(g,w,h)=>{
    const p=["#ac9480","#9a806f","#a08571","#b7a18b","#9d8070","#a29079","#a58e7d"],r=random(162);
    g.fillStyle="#756b61";g.fillRect(0,0,w,h);
    for(let z=0;z<16;z++)for(let x=-1;x<8;x++){
      g.fillStyle=p[Math.floor(r()*p.length)];g.fillRect(x*64+(z%2)*32+1,z*32+1,61,30);
    }
    for(let i=0;i<9300;i++){
      g.fillStyle=i%2?"#5c483343":"#d8c3ad4d";g.fillRect(r()*w,r()*h,1+r()*2,.1+r()*2.6);
    }
  });
  const spec=(map,bumpScale=.021)=>({map,bumpMap:map,bumpScale});
  const m={
    white:mat("#f1ede0",.9,spec(lime)), warmed:mat("#d7cfbe",.89,spec(lime)), grey:mat("#e2ded3",.92,spec(concrete,.031)),
    grayRoof:mat("#dcd6c8",.95,spec(roofWear,.045)), pitch:mat("#c9c1b0",.94,spec(roofWear,.049)),
    interior:mat("#57584e",.96,spec(concrete)), dark:mat("#323933",.79), lattice:mat("#a55847",.90,spec(painted)),
    metal:mat("#a9aaa2",.58,{metalness:.34}), railing:mat("#667575",.68,{metalness:.19}),
    teal:mat("#388295",.66,{metalness:.27}), paleBlue:mat("#a3b7bc",.91,spec(lime)), rust:mat("#8c5941",.94),
    yellow:mat("#d6a936",.82), red:mat("#a33f36",.75), paleYellow:mat("#d4b16d",.92,spec(painted)),
    foil:mat("#c2c3b5",.63,{metalness:.18}), black:mat("#252925",.96),
    earth:mat("#625543",.96,spec(roofWear,.054)), walk:mat("#e0d6c9",.98,spec(paving,.038)),
    tarmac:mat("#817b71",.97,spec(concrete,.042)),
    grass:mat("#6e8050",.96,spec(concrete,.045)), parquet:mat("#98805b",.89,spec(painted,.023)),
    opal:mat("#efe4c9",.48,{emissive:"#ffdda4",emissiveIntensity:.44}),
    whiteLine:mat("#f3e9c4",.84), safety:mat("#c19a50",.89),
    blue:mat("#3c85b6",.91,spec(rubber,.027)), green:mat("#468364",.94,spec(rubber,.027)),
    golden:mat("#d6a33f",.91,spec(rubber,.023)), terra:mat("#b4604c",.95,spec(rubber,.027)),
    clear:mat("#b9c4c2",.28,{metalness:.18,transparent:true,opacity:.38,depthWrite:false,side:T.DoubleSide}),
    bark:mat("#6f6655",.94,spec(concrete,.021))
  };
  m.panes=["#4d605e","#748480","#53696e","#52666a","#6a6e62","#7e8783","#373c3a","#526266","#647d88","#83867d",
    "#89958b","#3e514f","#344343","#6f8d96","#858575"].map(c=>mat(c,.38,{metalness:.16}));
  m.band=["#c9a382","#e4deb9","#c0d2bd","#a9c6d4","#c8bccd","#cebfa4","#b3c5ad","#ba8881","#d0c8c3"].map(c=>mat(c,.89,spec(painted,.013)));
  m.leaf=["#3a5736","#43643b","#597547","#69834d","#385c38","#7d9153","#62794a"].map(c=>mat(c,.96));
  m.cloth=["#667ea0","#809ea5","#9d5058","#ece6c8","#c4a8a9","#574e4e","#7b8e69","#b38963","#7b748f","#98a28f"].map(c=>mat(c,.96));
  m.cars=["#b5b0a8","#465460","#586356","#c1c2b3","#9e5346","#8c9a9a"].map(c=>mat(c,.47,{metalness:.34}));

  const paintedInstances=new Map();
  for(const materials of [m.panes,m.band,m.leaf,m.cars]){
    const base=materials[0].clone();base.color.set(0xffffff);
    for(const material of materials)paintedInstances.set(material.id,{base,color:material.color});
  }
  function instance(p,g,material,point,scale,rot=0){
    const paint=paintedInstances.get(material.id);
    if(paint)material=paint.base;
    const key=`${p.id}:${g.id}:${material.id}`;
    if(!batches.has(key))batches.set(key,{p,g,material,items:[],colors:paint?[]:null});
    q.position.copy(point);q.scale.copy(scale);
    if(typeof rot==="number")q.rotation.set(0,rot,0);else q.quaternion.copy(rot);
    q.updateMatrix();
    const batch=batches.get(key);batch.items.push(q.matrix.clone());
    if(paint)batch.colors.push(paint.color);
  }
  function box(p,m,x,y,z,w,h,d,rot=0){
    if(Math.min(w,h,d)>.001)instance(p,cube,m,v(x,y,z),v(w,h,d),rot);
  }
  function cyl(p,m,x,y,z,r,h){instance(p,cylinder,m,v(x,y,z),v(r,h,r));}
  function ball(p,m,x,y,z,r,h=r){instance(p,sphereGeo,m,v(x,y,z),v(r,h,r));}
  function beam(p,m,a,b,w,d=w,g=cube){
    const delta=b.clone().sub(a),len=delta.length();
    if(len>.002)instance(p,g,m,a.clone().lerp(b,.5),v(w,len,d),new T.Quaternion().setFromUnitVectors(up,delta.divideScalar(len)));
  }
  function frame(p,x=0,z=0,a=0){
    const c=Math.cos(a),s=Math.sin(a),at=(u,y,d)=>v(x+c*u+s*d,y,z-s*u+c*d);
    return {p,a,at,box:(m,u,y,d,w,h,t)=>{const o=at(u,y,d);box(p,m,o.x,y,o.z,w,h,t,a);}};
  }
  function line(f,m,a,b,w,d=w,g=cube){beam(f.p,m,f.at(...a),f.at(...b),w,d,g);}
  function face(p,m,vertices,uvs=null,flip=false){
    const key=`${p.id}:${m.id}`;
    if(!faces.has(key))faces.set(key,{p,m,xyz:[],uv:[]});
    const a=faces.get(key),indices=vertices.length===3?[0,1,2]:[0,1,2,0,2,3];
    if(flip)indices.reverse();
    for(const i of indices){
      const f=vertices[i];a.xyz.push(f.x,f.y,f.z);
      a.uv.push(...(uvs?.[i]??[f.x*.44+f.z*.21,f.y*.58+f.z*.34]));
    }
  }
  function rect(x0,x1,z0,z1){return [[x0,z0],[x1,z0],[x1,z1],[x0,z1]];}
  function shape(p,m,poly,y,{holes=[],bottom=false,repeat=.50}={}){
    const loops=[poly,...holes],coords=loops.flat(),pts=loops.map(o=>o.map(([x,z])=>new T.Vector2(x,-z)));
    for(const tri of T.ShapeUtils.triangulateShape(pts[0],pts.slice(1))){
      const a=tri.map(i=>v(coords[i][0],y,coords[i][1]));
      const n=a[1].clone().sub(a[0]).cross(a[2].clone().sub(a[0])).y;
      if((n<0)!==bottom)a.reverse();
      face(p,m,a,a.map(t=>[t.x*repeat,t.z*repeat]));
    }
  }
  function perimeter(p,m,poly,y0,y1,flip=false){
    const path=T.ShapeUtils.isClockWise(poly.map(([x,z])=>new T.Vector2(x,z)))===flip?poly:poly.toReversed();
    for(let i=0;i<path.length;i++){
      const [x,z]=path[i],[X,Z]=path[(i+1)%path.length];
      const l=Math.hypot(X-x,Z-z);
      face(p,m,[v(x,y0,z),v(x,y1,z),v(X,y1,Z),v(X,y0,Z)],[[0,y0*.43],[0,y1*.43],[l*.45,y1*.43],[l*.45,y0*.43]]);
    }
  }
  function slab(p,m,cap,poly,y0,y1,holes=[]){
    shape(p,cap,poly,y1,{holes});shape(p,m,poly,y0,{holes,bottom:true});perimeter(p,m,poly,y0,y1);
    for(const hole of holes)perimeter(p,m,hole,y0,y1,true);
  }
  function label(f,u,y,d,w,h,strings,{bg=null,color="#eae4d1",family="sans-serif",weight=650,factor=.68}={}){
    if(map)return;
    const a=Array.isArray(strings)?strings:[strings],k=JSON.stringify([w,h,a,bg,color,family,weight,factor]);
    if(!labels.has(k)){
      let tw=Math.max(100,Math.min(512,512*w/h)),th=Math.max(48,Math.min(480,tw*h/w));
      labels.set(k,tex(Math.round(tw),Math.round(th),(g,W,H)=>{
        if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H);}
        g.textAlign="center";g.textBaseline="middle";g.fillStyle=color;
        g.font=`${weight} ${Math.floor(H*factor/a.length)}px "${family}", "PingFang TC", sans-serif`;
        a.forEach((s,i)=>g.fillText(s,W*.5,H*(i+.52)/a.length,W*.95));
      },false));
    }
    const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:labels.get(k),transparent:!bg,depthWrite:!!bg,polygonOffset:true,polygonOffsetFactor:-2}));
    o.position.copy(f.at(u,y,d));o.rotation.y=f.a;f.p.add(o);
  }
  function point(p,x,y,z,power,distance,color="#fee3b0"){
    if(!map){
      const light=new T.PointLight(color,power,distance,2);light.position.set(x,y,z);p.add(light);
    }
  }
  function fence(f,x,X,y,z,{height=.92,step=.16,paint=m.railing,rail=.042}={}){
    f.box(paint,(x+X)*.5,y+height,z,X-x,rail,rail);
    f.box(paint,(x+X)*.5,y+.12,z,X-x,rail*.8,rail*.8);
    const n=Math.ceil((X-x)/(map?step*2.6:step));
    for(let i=0;i<=n;i++)f.box(paint,T.MathUtils.lerp(x,X,i/n),y+height*.54,z,i%10===0?rail*1.45:rail*.58,height-.068,rail*.72);
  }

  const kit={T,map,root,group,deck,buildings,site,context,planting,lamps,shops,plan,stats,m,tex,mat,random,v,box,cyl,ball,beam,
    frame,line,face,slab,rect,shape,perimeter,label,point,fence,instance,cylinder,sphereGeo,leaf,tau};
  window.buildChoiHungHousing(kit);
  window.buildChoiHungCourts(kit);
  window.buildChoiHungSite(kit);
  for(const {p,g,material,items,colors} of batches.values()){
    const o=new T.InstancedMesh(g,material,items.length);
    items.forEach((a,i)=>o.setMatrixAt(i,a));
    if(colors)colors.forEach((a,i)=>o.setColorAt(i,a));
    o.castShadow=!map&&!material.transparent;
    o.receiveShadow=!map;p.add(o);
  }
  for(const {p,m,xyz,uv} of faces.values()){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const o=new T.Mesh(g,m);o.castShadow=!map&&!m.transparent;o.receiveShadow=!map;p.add(o);
  }
  const sun=[.76,.88,.71],night=[.22,.09,.22];
  root.userData.choiHung={stats,plan,deckLevel:5.70};
  root.userData.detailViews={
    overview:{target:[4,17,-60],theta:-.46,phi:.77,span:394,frameWidth:360,lightScale:sun,
      mobile:{target:[4,22,-62],theta:-.32,phi:.74,span:422,frameWidth:285}},
    roofs:{target:[10,19,-58],theta:-.08,phi:.28,span:481,frameWidth:307,lightScale:sun,
      mobile:{span:492,frameWidth:297}},
    courts:{target:[34,21,82],theta:-2.16,phi:.66,span:128,frameWidth:144,lightScale:sun,
      mobile:{target:[38,23,77],span:131,frameWidth:111}},
    facade:{target:[68,23,66],theta:-1.54,phi:1.61,distance:48,fieldOfView:70,lightScale:sun,
      mobile:{target:[68,22,67],distance:48,fieldOfView:72}},
    windows:{target:[75.52,17.6,64.82],theta:-1.37,phi:1.62,distance:12.8,fieldOfView:56,lightScale:[.86,.95,.78],
      mobile:{distance:13.4,fieldOfView:65}},
    game:{target:[55.5,12.6,94.4],theta:-1.65,phi:1.695,distance:40.9,fieldOfView:71,lightScale:sun,
      mobile:{target:[53,12.1,94.5],phi:1.70,distance:36.7,fieldOfView:78}},
    garden:{target:[41,9.3,56.7],theta:-1.79,phi:1.68,distance:17.4,fieldOfView:79,lightScale:sun,
      mobile:{target:[35.7,8.3,56],theta:-1.78,distance:15.9,fieldOfView:75}},
    parking:{target:[53.2,3.7,53.7],theta:1.22,phi:1.68,distance:16.9,fieldOfView:68,lightScale:sun,
      mobile:{target:[53.2,3.85,54.91],theta:1.29,distance:16.20,fieldOfView:78}},
    portal:{target:[-104.30,3.17,-20.2],theta:-1.59,phi:1.70,distance:13.1,fieldOfView:70,lightScale:sun,
      mobile:{theta:-1.59,distance:12.4,fieldOfView:76}},
    market:{target:[-83.06,1.73,-107.0],theta:-.155,phi:1.56,distance:9.48,fieldOfView:65,lightScale:[.62,.51,.51],exposure:1.29,
      mobile:{fieldOfView:68}},
    night:{target:[37,19,80],theta:-2.07,phi:.72,span:123,frameWidth:143,lightScale:night,exposure:1.23,
      mobile:{span:138,frameWidth:114}}
  };
  root.userData.setPreviewView=id=>{lamps.visible=id==="night";};
  return root;
};
