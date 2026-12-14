/* Hopewell Centre (合和中心), 183 Queen's Road East / 17 Kennedy Road, Wan Chai.
 * Origin is the survey centre of the 222 m cylindrical tower (OSM way 88391069, heading 29.45°).
 * X follows Queen's Road East; negative Z faces Wan Chai / Victoria Harbour; positive Z climbs to
 * Kennedy Road (17/F, +46.83 m). Upgrades integrate makeHKFinishes (Fresnel sky-reflecting tower,
 * crown, podium & panoramic lift glass, satin metals, metric stonework, airy hk.spray subtropical
 * hillside foliage, contact shadows), 3-tier map LOD (far / atlas / single), Queen's Road East
 * dark-bronze portal & backlit HH plaque, and Wan Chai golden halo crown night illumination.
 */
window.buildHopewellCentre=(detail="studio")=>{
  const T=window.THREE,root=new T.Group();
  root.name="hopewell_centre";
  const hk=window.makeHKFinishes(root,detail),{far,atlas}=hk;
  const staticMap=far||atlas;
  const group=(name,parent=root)=>{const child=new T.Group();child.name=name;parent.add(child);return child;};
  const tower=group("hopewell_cylindrical_tower"),podium=group("hopewell_podium"),
    context=group("hopewell_street_context"),planting=group("hopewell_planting",context),
    meals=group("hopewell_rotating_dining_room"),lobby=group("hopewell_17f_lift_lobby"),
    lights=group("hopewell_night_lighting"),skyline=group("hopewell_distant_skyline");
  const v=(x,y,z)=>new T.Vector3(x,y,z),pi=Math.PI,tau=pi*2,up=v(0,1,0);
  const spec={
    origin:[114.1715879,22.2746705],heading:29.45,datum:7,
    radius:22.85,glassRadius:21.70,fins:48,bodyTop:195.44,
    street:0,level2:5.63,level3:11.36,level7:21.652,level17:46.83,
    floorPitch:3.35,level56:177.48,level62:204.41,
    crownTop:218.94,poolRim:221.43,poolSurface:221.07,highPoint:222,
    liftAngle:-2.64,queensDoor:[22.69,-23],kennedyDoor:[-10.15,20.45],
    footprint:[[-37.68,42.31],[-33.37,15.47],[-23.55,16.96],[-20.29,10.56],[-22.74,2.41],
      [-22.75,-22.63],[-.85,-22.84],[52.19,-22.93],[52.75,7.35],[30.11,7.69],
      [30.61,25.95],[5.45,26.06],[-10.22,54.18],[-13.43,50.65],[-20.88,45.51]]
  };
  const rand=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const lerp=T.MathUtils.lerp,clamp=T.MathUtils.clamp;
  const radial=(r,h,a)=>v(Math.sin(a)*r,h,Math.cos(a)*r);
  const cube=new T.BoxGeometry(1,1,1),plane=new T.PlaneGeometry(1,1),
    tube=new T.CylinderGeometry(1,1,1,far?7:atlas?10:12),
    ball=new T.IcosahedronGeometry(1,0),
    smoothBall=new T.IcosahedronGeometry(1,1),
    sprayA=far?ball:hk.spray(613,26),sprayB=far?ball:hk.spray(751,24);
  const temp=new T.Object3D(),instances=new Map(),faces=new Map(),signs=new Map();

  function texture(res,paint){
    const sz=far?Math.min(res,192):res;
    const canvas=document.createElement("canvas");canvas.width=canvas.height=sz;
    paint(canvas.getContext("2d"),sz);
    const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;
    tex.anisotropy=far?2:8;return tex;
  }
  function grains(base,mark,seed,runs=0){
    return texture(384,(c,n)=>{
      const r=rand(seed),sc=n/384;
      c.fillStyle=base;c.fillRect(0,0,n,n);
      for(let i=0;i<Math.round(7800*sc*sc);i++){
        c.fillStyle=mark[i%mark.length];
        const w=(.24+r()**2*2.4)*sc;
        c.fillRect(r()*n,r()*n,w,w*(.65+r()*.75));
      }
      for(let i=0;i<Math.round(runs*sc);i++){
        const x=r()*n,y=r()*n,h=(14+r()**2*96)*sc,w=(.6+r()**2*1.6)*sc;
        const fade=c.createLinearGradient(x,y,x,y+h);
        fade.addColorStop(0,"#5a524400");fade.addColorStop(.19,"#5a524438");fade.addColorStop(1,"#5a524400");
        c.fillStyle=fade;c.fillRect(x,y,w,h);
      }
    });
  }
  const stoneMap=grains("#e4e1d8",["#aba89c62","#f7f3ea96","#d6cfc06a"],190,64);
  const bronzeMap=grains("#a67e6a",["#be978462","#7e5c4e8a","#e4be9c4c"],76,105);
  const roadMap=grains("#787c7e",["#5c606088","#a8aba470","#c2c4ba48"],173);
  const timberMap=texture(384,(c,n)=>{
    const r=rand(293),sc=n/384;c.fillStyle="#8c6e58";c.fillRect(0,0,n,n);
    const rh=Math.max(4,Math.round(16*sc)),rw=Math.max(16,Math.round(96*sc));
    for(let y=0;y<n;y+=rh) for(let x=-rw;x<n;x+=rw){
      const dx=x+(y%(rh*3))*2,shade=104+Math.round(r()*36);
      c.fillStyle=`rgb(${shade+22},${shade+3},${shade-12})`;c.fillRect(dx,y+.5,rw-.8,rh-.8);
      for(let j=0;j<12;j++){
        c.fillStyle=j%3?"#5b493450":"#d5b99848";
        c.fillRect(dx+r()*rw*.2,y+r()*rh,r()*rw*.75,.4+r()*.4);
      }
    }
  });
  const terrazzo=texture(384,(c,n)=>{
    const r=rand(903),step=Math.max(12,Math.round(48*n/384));c.fillStyle="#b4a38d";c.fillRect(0,0,n,n);
    for(let y=0;y<n;y+=step)for(let x=0;x<n;x+=step){
      const t=172+Math.round(r()*28);
      c.fillStyle=`rgb(${t+10},${t+2},${t-10})`;c.fillRect(x+1,y+1,step-2,step-2);
      for(let i=0;i<22;i++){
        c.fillStyle=i%2?"#7b705844":"#f1dbc358";c.fillRect(x+r()*step,y+r()*step,.5+r()*1.2,.5+r()*1.2);
      }
    }
  });
  const glassMap=texture(256,(c,n)=>{
    const g=c.createLinearGradient(n*.1,0,n*.5,n);
    g.addColorStop(0,"#2a3a42");g.addColorStop(.22,"#425a66");g.addColorStop(.52,"#688490");
    g.addColorStop(.78,"#3d525e");g.addColorStop(1,"#202d34");
    c.fillStyle=g;c.fillRect(0,0,n,n);
    c.fillStyle="#e4f0f422";c.fillRect(n*.11,0,n*.05,n);c.fillRect(n*.77,0,n*.014,n);
    c.fillStyle="#14222a4e";c.fillRect(0,n*.78,n,n*.22);c.fillRect(0,0,n,n*.06);
  });
  const waterMap=texture(256,(c,n)=>{
    const data=c.createImageData(n,n),r=rand(43);
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const u=x/n*tau,z=y/n*tau,j=(y*n+x)*4;
      const wave=Math.sin(6*u+7*z+2.4*Math.sin(4*z))*Math.sin(5*z+2*u)+.4*Math.cos(8*u-9*z+1.6*Math.cos(3*z));
      const light=Math.max(0,wave)**2*30+(r()-.5)*8;
      data.data[j]=36+light;data.data[j+1]=164+light;data.data[j+2]=176+light;data.data[j+3]=255;
    }
    c.putImageData(data,0,0);
  });

  const M=(color,roughness=.78,options={})=>new T.MeshStandardMaterial({color,roughness,...options});
  const grain=(map,bumpScale)=>({map,bumpMap:map,bumpScale});
  const m={
    stone:M("#eceae1",.76,grain(stoneMap,.036)),precast:M("#d2d0c7",.82,grain(stoneMap,.040)),
    edge:M("#f7f3e8",.74,grain(stoneMap,.034)),reveal:M("#97988e",.84,grain(stoneMap,.042)),
    plaza:M("#dcd2c4",.78,grain(terrazzo,.026)),darkTile:M("#6a6e6a",.84,grain(terrazzo,.022)),
    lobbyTile:M("#efe1c8",.32,grain(terrazzo,.011)),sidewalk:M("#ccc4b8",.84,grain(terrazzo,.034)),
    brick:M("#a57d66",.84,grain(terrazzo,.040)),poolDeck:M("#c89378",.80,grain(terrazzo,.032)),
    podiumCoping:M("#4e3e36",.48,{metalness:.26}),spandrel:M("#9c6e5d",.54,grain(bronzeMap,.018)),
    spandrels:["#92695c","#a17464","#8b6458"].map(c=>M(c,.56,grain(bronzeMap,.018))),
    asphalt:M("#6e7376",.95,grain(roadMap,.048)),stripes:M("#e6e4d2",.84),yellow:M("#e0b858",.82),
    black:M("#222628",.80),line:M("#313536",.78),rubber:M("#252a2b",.82,grain(roadMap,.012)),
    dark:M("#1f282c",.74),lightMetal:M("#cfd2c8",.34,{metalness:.54}),bronze:M("#7d644f",.34,{metalness:.52}),
    silver:M("#b2b8b5",.30,{metalness:.58}),gold:M("#d4ae6a",.32,{metalness:.54}),
    // Sky-reflecting architectural glazing via makeHKFinishes (identical keys across far/atlas/single!)
    glass:M("#2c4654",.16,{map:glassMap,metalness:.26}),
    crownGlass:M("#203644",.14,{map:glassMap,metalness:.28}),
    panes:["#263a44","#2e444e","#1e303a"].map(color=>M(color,.17,{map:glassMap,metalness:.24})),
    curtain:M("#78a2aa",.16,{metalness:.24,transparent:true,opacity:.36,side:T.DoubleSide,depthWrite:false}),
    aqua:M("#6ad0d8",.26,{map:waterMap,metalness:.24,bumpMap:waterMap,bumpScale:.045,emissive:"#24828a",emissiveIntensity:.34}),
    aquaTile:M("#3e8678",.52,grain(terrazzo,.014)),
    leather:M("#96705a",.72,grain(bronzeMap,.022)),sand:M("#c4ac8a",.90),fabric:M("#d6ccb5",.86),
    wood:M("#be9b72",.62,grain(timberMap,.024)),smokedWood:M("#806350",.66,grain(timberMap,.026)),
    white:M("#f5f1e6",.66),glassware:M("#a8c8ca",.20,{metalness:.20,side:T.DoubleSide,transparent:true,depthWrite:false,opacity:.56}),
    warm:M("#ffefc8",.44,{emissive:"#ffd086",emissiveIntensity:2.35}),
    haloGold:M("#ffd97d",.36,{emissive:"#ffba42",emissiveIntensity:3.1}),
    amberGlow:M("#ffdfa2",.42,{emissive:"#ffbe62",emissiveIntensity:1.75}),
    neutral:M("#f2f8ff",.52,{emissive:"#dceeff",emissiveIntensity:1.85}),
    wine:M("#852c30",.54),
    leaf:["#3f6236","#4c703e","#5a7c48","#6c8852","#365532"].map(c=>
      M(c,.88,{vertexColors:!far,side:far?T.FrontSide:T.DoubleSide})),
    potLeaf:["#3f6236","#4c703e","#5a7c48","#6c8852","#365532"].map(c=>M(c,.88)),
    soil:M("#5f5d4b",.95,grain(roadMap,.04)),hill:M("#687a5e",.94,grain(roadMap,.036)),
    trimGreen:M("#345c4b",.84),bark:M("#6b5845",.90,grain(timberMap,.045)),
    nightGlass:["#ffe0a8","#ffcb82","#d8ecfa","#fff0cc"].map(c=>M(c,.45,{emissive:c,emissiveIntensity:1.35})),
    nightDining:M("#ffc674",.38,{emissive:"#ffb24c",emissiveIntensity:1.55}),
    nightRibWash:M("#fff0d4",.58,{emissive:"#ffcf8c",emissiveIntensity:.52,transparent:true,opacity:.48,depthWrite:false})
  };

  hk.glass("podium",m.glass,.44,14,1.5);
  hk.glass("crown",m.crownGlass,.42,14,1.5);
  hk.glass("tower0",m.panes[0],.34,14,1.5);
  hk.glass("tower1",m.panes[1],.34,14,1.5);
  hk.glass("tower2",m.panes[2],.34,14,1.5);
  hk.glass("lift",m.curtain,.42,12,1.4);
  if(!far){
    for(const mt of [m.lightMetal,m.bronze,m.silver,m.gold,m.podiumCoping])hk.satin(mt,.34);
    hk.masonry(m.stone,3.2,3.2,1);
    hk.masonry(m.precast,3.0,3.0,1);
    hk.masonry(m.plaza,2.4,2.4,1);
    hk.masonry(m.sidewalk,2.2,2.2,1);
    hk.masonry(m.lobbyTile,1.8,1.8,1);
  }

  function mesh(p,g,material){
    const result=new T.Mesh(g,material);
    result.castShadow=!staticMap&&!material.transparent;
    result.receiveShadow=!staticMap;
    p.add(result);return result;
  }
  function inst(p,material,g,at,size,rotation=0){
    const key=`${p.id}:${material.id}:${g.id}`;
    if(!instances.has(key))instances.set(key,{p,material,g,items:[]});
    temp.position.copy(at);temp.scale.copy(size);
    if(typeof rotation==="number")temp.rotation.set(0,rotation,0);
    else temp.quaternion.copy(rotation);
    temp.updateMatrix();instances.get(key).items.push(temp.matrix.clone());
  }
  function box(p,mat,x,y,z,w,h,d,angle=0){
    if(Math.min(w,h,d)>0)inst(p,mat,cube,v(x,y,z),v(w,h,d),angle);
  }
  function pipe(p,mat,x,y,z,r,h){
    inst(p,mat,tube,v(x,y,z),v(r,h,r));
  }
  function sphere(p,mat,x,y,z,w,h=w,d=w,angle=0,smooth=false){
    inst(p,mat,smooth?smoothBall:ball,v(x,y,z),v(w,h,d),angle);
  }
  function spray(p,mat,x,y,z,w,h=w,d=w,angle=0,alt=false){
    inst(p,mat,alt?sprayB:sprayA,v(x,y,z),v(w,h,d),angle);
  }
  function beam(p,mat,a,b,w,d=w,g=cube){
    const dir=b.clone().sub(a);const len=dir.length();
    if(len>.00001)inst(p,mat,g,a.clone().lerp(b,.5),v(w,len,d),new T.Quaternion().setFromUnitVectors(up,dir.divideScalar(len)));
  }
  function panel(p,mat,x,y,z,w,h,angle=0){
    inst(p,mat,plane,v(x,y,z),v(w,h,1),angle);
  }
  function batch(p,material){
    const key=`${p.id}:${material.id}`;
    if(!faces.has(key))faces.set(key,{p,material,pos:[],uv:[],idx:[]});
    return faces.get(key);
  }
  function quad(p,material,a,b,c,d,uvs=[[0,0],[1,0],[1,1],[0,1]]){
    const g=batch(p,material),base=g.pos.length/3;
    for(const q of [a,b,c,d])g.pos.push(q.x,q.y,q.z);
    for(const q of uvs)g.uv.push(q[0],q[1]);
    g.idx.push(base,base+1,base+2,base,base+2,base+3);
  }
  function ground(p,material,points,y,holes=[]){
    const vectors=points.map(([x,z])=>new T.Vector2(x,z)),cuts=holes.map(h=>h.map(([x,z])=>new T.Vector2(x,z)));
    const g=batch(p,material),base=g.pos.length/3;
    const all=vectors.concat(...cuts);
    for(const {x,y:z} of all){g.pos.push(x,y,z);g.uv.push(x/8,z/8);}
    T.ShapeUtils.triangulateShape(vectors,cuts).forEach(([a,b,c])=>{
      const A=all[a],B=all[b],C=all[c];
      if((B.x-A.x)*(C.y-A.y)-(B.y-A.y)*(C.x-A.x)<0)g.idx.push(base+a,base+b,base+c);
      else g.idx.push(base+a,base+c,base+b);
    });
  }
  function outline(p,material,points,base,top,tile=8){
    const winding=Math.sign(points.reduce((sum,[x,z],i)=>{
      const [a,b]=points[(i+1)%points.length];return sum+x*b-a*z;
    },0));
    let metre=0;
    for(let i=0;i<points.length;i++){
      let [x,z]=points[i],[a,b]=points[(i+1)%points.length];const len=Math.hypot(a-x,b-z);
      if(winding>0){[x,a]=[a,x];[z,b]=[b,z];}
      quad(p,material,v(x,base,z),v(a,base,b),v(a,top,b),v(x,top,z),
        [[metre/tile,base/tile],[(metre+len)/tile,base/tile],[(metre+len)/tile,top/tile],[metre/tile,top/tile]]);
      metre+=len;
    }
  }
  function mass(p,mat,points,low,high,cap=mat){
    outline(p,mat,points,low,high);ground(p,cap,points,high);
  }
  function circular(p,mat,r1,r2,y1,y2,start=0,end=tau,count=Math.ceil((end-start)*(far?8:atlas?12:16)),flip=false,repeat=1){
    for(let i=0;i<count;i++){
      const a=lerp(start,end,i/count),b=lerp(start,end,(i+1)/count);
      const q=[radial(r1,y1,a),radial(r1,y1,b),radial(r2,y2,b),radial(r2,y2,a)];
      const u0=i/count*repeat,u1=(i+1)/count*repeat;
      if(flip)quad(p,mat,q[1],q[0],q[3],q[2],[[u0,0],[u1,0],[u1,1],[u0,1]]);
      else quad(p,mat,...q,[[u0,0],[u1,0],[u1,1],[u0,1]]);
    }
  }
  function ring(p,mat,inner,outer,y,segments=far?42:atlas?72:120,start=0,end=tau){
    for(let i=0;i<segments;i++){
      const a=lerp(start,end,i/segments),b=lerp(start,end,(i+1)/segments);
      const points=[radial(inner,y,a),radial(outer,y,a),radial(outer,y,b),radial(inner,y,b)];
      quad(p,mat,...points,points.map(({x,z})=>[x/9,z/9]));
    }
  }
  function slab(p,mat,inner,outer,y,depth){
    const segs=far?42:atlas?72:120;
    ring(p,mat,inner,outer,y,segs);circular(p,mat,outer,outer,y-depth,y,0,tau,segs);
    if(inner>.01)circular(p,mat,inner,inner,y-depth,y,0,tau,segs,true);
  }
  function local(name,p,x,y,z,turn=0){
    const child=group(name,p);child.position.set(x,y,z);child.rotation.y=turn;return child;
  }
  function label(p,lines,x,y,z,w,h,angle=0,style={}){
    const opts={text:"#ede7d9",color:null,align:"center",font:"sans-serif",...style};
    const key=JSON.stringify([lines,opts,Math.round(w/h*100)]);
    if(!signs.has(key)){
      const canvas=document.createElement("canvas");canvas.width=far?384:768;
      canvas.height=Math.max(48,Math.round(canvas.width*h/w));
      const ctx=canvas.getContext("2d"),row=canvas.height/(lines.length+.32);
      if(opts.color){ctx.fillStyle=opts.color;ctx.fillRect(0,0,canvas.width,canvas.height);}
      ctx.textBaseline="middle";ctx.textAlign=opts.align;ctx.fillStyle=opts.text;
      for(let i=0;i<lines.length;i++){
        ctx.font=`${i===0?700:500} ${Math.floor(row*(i===0?.67:.52))}px ${opts.font}`;
        ctx.fillText(lines[i],opts.align==="left"?18:canvas.width/2,row*(i+.67),canvas.width-36);
      }
      const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=far?2:4;
      signs.set(key,new T.MeshBasicMaterial({map,transparent:!opts.color,alphaTest:opts.color?0:.31,
        side:T.FrontSide,toneMapped:false}));
    }
    panel(p,signs.get(key),x,y,z,w,h,angle);
  }

  const kit={T,hk,far,atlas,map:staticMap,spec,m,v,pi,tau,rand,lerp,clamp,radial,group,texture,mesh,inst,
    box,pipe,sphere,spray,beam,panel,quad,ground,outline,mass,circular,ring,slab,local,label,cube,tube,ball};
  const lifts=window.addHopewellTower(kit,tower,lights);
  window.addHopewellPodium(kit,podium,context,planting,lights);
  let deck;
  if(!staticMap){
    deck=window.addHopewellInteriors(kit,meals,lobby,skyline);
  }
  for(const {p,material,pos,uv,idx} of faces.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
    mesh(p,g,material);
  }
  for(const {p,material,g,items} of instances.values()){
    if(!items.length)continue;
    const draw=new T.InstancedMesh(g,material,items.length);
    items.forEach((x,i)=>draw.setMatrixAt(i,x));
    draw.computeBoundingBox();draw.computeBoundingSphere();
    draw.castShadow=!staticMap&&!material.transparent;draw.receiveShadow=!staticMap;
    p.add(draw);
  }
  hk.finish();

  root.userData.detailViews={
    overlook:{target:[.9,106,1.7],theta:-2.52,phi:1.275,span:253,frameWidth:165,mobile:{span:252,frameWidth:118}},
    street:{target:[22.1,8.1,-23],theta:-2.72,phi:1.72,distance:29.8,fieldOfView:59,mobile:{distance:25.7,fieldOfView:74}},
    escalators:{target:[22.6,3.9,-18.45],theta:3.081,phi:1.68,distance:10.3,fieldOfView:68,mobile:{distance:9.5,fieldOfView:84}},
    hillside:{target:[2.2,42.5,10.2],theta:.99,phi:1.041,span:102,frameWidth:143,mobile:{span:122,frameWidth:103}},
    kennedy:{target:[-14.1,49.25,23.4],theta:-.40,phi:1.522,distance:33,fieldOfView:62,mobile:{distance:30,fieldOfView:72}},
    lobby:{target:[-2.68,48.48,6.85],theta:.55,phi:1.55,distance:10.3,fieldOfView:70,mobile:{distance:10.4,fieldOfView:84}},
    lift:{target:[-10.2,122.4,-19.6],theta:-2.65,phi:1.46,span:168,frameWidth:62,animate:true},
    cabin:{target:[-11.3,130.6,-19.8],theta:-2.37,phi:1.27,span:22,frameWidth:26,mobile:{span:28,frameWidth:25}},
    crown:{target:[.0,203.9,.4],theta:2.55,phi:.79,span:59,frameWidth:61,mobile:{span:72,frameWidth:59}},
    roof:{target:[0,219.7,0],theta:-.39,phi:.245,span:42,frameWidth:56,mobile:{span:59,frameWidth:46}},
    restaurant:{target:[-10.45,206.07,-14.92],theta:.73,phi:1.533,distance:6.4,fieldOfView:72,far:1776,
      mobile:{distance:6.11,fieldOfView:82},lightScale:[.86,.80,.60,.82],exposure:1.23},
    revolve:{target:[0,205,.2],theta:-.34,phi:.32,span:42,frameWidth:47,animate:true,mobile:{span:55,frameWidth:43}},
    night:{target:[1,111,1],theta:-2.39,phi:1.31,span:246,frameWidth:152,lightScale:[.28,.18,.22,.34],exposure:1.12}
  };
  let currentView;
  root.userData.setPreviewView=view=>{
    currentView=view;
    const dining=view==="restaurant"||view==="revolve";
    const inside=dining||view==="lobby";
    const dark=view==="night";
    tower.visible=!inside;
    podium.visible=!inside;
    context.visible=!staticMap&&!inside&&view!=="lift"&&view!=="cabin"&&view!=="crown"&&view!=="roof";
    skyline.visible=!staticMap&&view==="restaurant";
    lobby.visible=!staticMap&&view==="lobby";
    meals.visible=!staticMap&&dining;
    meals.userData.setMode?.(view);
    lights.visible=!staticMap&&dark;
    hk.strength.value=dark?.22:inside?.35:1;
    lifts[0].position.y=view==="lift"?92:view==="cabin"?128.16:spec.level17+.22;
    lifts[1].position.y=view==="lift"?147:view==="cabin"?130.38:128.23;
    if(deck)deck.rotation.y=0;
  };
  root.userData.advancePreview=seconds=>{
    if(currentView==="lift"){
      const phase=(seconds%18)/18,dist=spec.level56-spec.level17-.4;
      const journey=.5-.5*Math.cos(tau*phase);
      lifts[0].position.y=spec.level17+.21+dist*journey;
      lifts[1].position.y=spec.level56-.15-dist*journey;
    }
    if(currentView==="revolve"&&deck)deck.rotation.y=seconds*.21;
  };
  root.userData.hopewellSpec=spec;
  root.userData.setPreviewView(atlas?"atlas":far?"map":"overlook");
  return root;
};
