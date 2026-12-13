// The origin is the survey centre of the cylindrical tower. X follows Queen's Road East.
window.buildHopewellCentre=(detail="studio")=>{
  const T=window.THREE,map=detail==="map",root=new T.Group();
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
    tube=new T.CylinderGeometry(1,1,1,map?8:14),ball=new T.IcosahedronGeometry(1,map?0:1);
  const temp=new T.Object3D(),instances=new Map(),faces=new Map(),signs=new Map();

  function texture(res,paint){
    const canvas=document.createElement("canvas");canvas.width=canvas.height=res;
    paint(canvas.getContext("2d"),res);
    const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;
    tex.anisotropy=map?2:8;return tex;
  }
  function grains(base,mark,seed,runs=0){
    return texture(384,(c,n)=>{
      const r=rand(seed);
      c.fillStyle=base;c.fillRect(0,0,n,n);
      for(let i=0;i<9650;i++){
        c.fillStyle=mark[i%mark.length];
        const w=.21+r()**2*2.57;
        c.fillRect(r()*n,r()*n,w,w*(.63+r()*.77));
      }
      for(let i=0;i<runs;i++){
        const x=r()*n,y=r()*n,h=12+r()**2*108,w=.55+r()**2*1.75;
        const fade=c.createLinearGradient(x,y,x,y+h);
        fade.addColorStop(0,"#5a524400");fade.addColorStop(.19,"#5a524448");fade.addColorStop(1,"#5a524400");
        c.fillStyle=fade;c.fillRect(x,y,w,h);
      }
    });
  }
  const stoneMap=grains("#dedbd1",["#a09e9270","#f2ede4a0","#d3cab378"],190,76);
  const bronzeMap=grains("#b6947c",["#cca9976b","#8d6d5c92","#f1ceab55"],76,125);
  const roadMap=grains("#8c8d8b",["#6e726e88","#bdbeb377","#d1d2c453"],173);
  const timberMap=texture(384,(c,n)=>{
    const r=rand(293);c.fillStyle="#8c715d";c.fillRect(0,0,n,n);
    for(let y=0;y<n;y+=16) for(let x=-96;x<n;x+=96){
      const dx=x+(y%48)*2,shade=105+Math.round(r()*36);
      c.fillStyle=`rgb(${shade+20},${shade+2},${shade-11})`;c.fillRect(dx,y+.7,95.25,15.2);
      for(let j=0;j<15;j++){
        c.fillStyle=j%3?"#5b493454":"#d5b9984b";
        c.fillRect(dx+r()*18,y+r()*15,r()*74,.3+r()*.42);
      }
    }
  });
  const terrazzo=texture(384,(c,n)=>{
    const r=rand(903);c.fillStyle="#b5a38d";c.fillRect(0,0,n,n);
    for(let y=0;y<n;y+=48)for(let x=0;x<n;x+=48){
      const t=168+Math.round(r()*33);
      c.fillStyle=`rgb(${t+10},${t},${t-14})`;c.fillRect(x+1,y+1,46,46);
      for(let i=0;i<30;i++){
        c.fillStyle=i%2?"#7b70584b":"#f1dbc360";c.fillRect(x+r()*47,y+r()*47,.4+r()*1.4,.4+r()*1.3);
      }
    }
  });
  const glassMap=texture(256,(c,n)=>{
    const g=c.createLinearGradient(n*.12,0,n*.46,n);g.addColorStop(0,"#374347");
    g.addColorStop(.15,"#546266");g.addColorStop(.43,"#7d8d88");g.addColorStop(.67,"#5d6e72");
    g.addColorStop(.85,"#44565a");g.addColorStop(1,"#2a3234");c.fillStyle=g;c.fillRect(0,0,n,n);
    c.fillStyle="#dce1d618";c.fillRect(n*.10,0,n*.055,n);c.fillRect(n*.78,0,n*.011,n);
    c.fillStyle="#18293153";c.fillRect(0,n*.78,n,n*.22);c.fillRect(0,0,n,n*.066);
  });
  const waterMap=texture(256,(c,n)=>{
    const data=c.createImageData(n,n);const r=rand(43);
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const u=x/n*tau,z=y/n*tau,j=(y*n+x)*4;
      const wave=Math.sin(6*u+7*z+2.4*Math.sin(4*z))*Math.sin(5*z+2*u)+.4*Math.cos(8*u-9*z+1.6*Math.cos(3*z));
      const light=Math.max(0,wave)**2*23+(r()-.55)*6;
      data.data[j]=40+light;data.data[j+1]=150+light;data.data[j+2]=158+light;data.data[j+3]=255;
    }
    c.putImageData(data,0,0);
  });
  const M=(color,roughness=.78,options={})=>new T.MeshStandardMaterial({color,roughness,...options});
  const grain=(map,bumpScale)=>({map,bumpMap:map,bumpScale});
  const m={
    stone:M("#e5e3da",.81,grain(stoneMap,.044)),precast:M("#c8c7bd",.87,grain(stoneMap,.048)),
    edge:M("#f5efe2",.78,grain(stoneMap,.041)),reveal:M("#9a9b90",.86,grain(stoneMap,.045)),
    plaza:M("#d8cab9",.83,grain(terrazzo,.031)),darkTile:M("#72766e",.89,grain(terrazzo,.024)),
    lobbyTile:M("#ebdcc1",.39,grain(terrazzo,.013)),sidewalk:M("#c9bfb2",.87,grain(terrazzo,.04)),
    brick:M("#a78169",.87,grain(terrazzo,.046)),poolDeck:M("#c79378",.82,grain(terrazzo,.036)),
    podiumCoping:M("#bd8062",.71,grain(bronzeMap,.05)),spandrel:M("#af826d",.53,grain(bronzeMap,.018)),
    spandrels:["#a08480","#ac8a82","#b38d86","#9e827c","#ab8e88"].map(c=>M(c,.56,grain(bronzeMap,.018))),
    asphalt:M("#777b7b",.99,grain(roadMap,.052)),stripes:M("#e3e1ce",.86),yellow:M("#dcb65b",.85),
    black:M("#272b2a",.84),line:M("#373934",.84),rubber:M("#272c2b",.85,grain(roadMap,.013)),
    dark:M("#242d30",.81),lightMetal:M("#c6c8bd",.4,{metalness:.5}),bronze:M("#8f7961",.42,{metalness:.47}),
    silver:M("#a4aaa6",.36,{metalness:.54}),gold:M("#c6a36a",.39,{metalness:.42}),
    glass:M("#849ea6",.37,{map:glassMap,metalness:.19,emissive:"#486267",emissiveIntensity:.13}),
    panes:["#8f9eaa","#96a7ac","#a4aaab","#687e8b","#a5b3b7","#869098","#7e969d"].map(color=>M(color,.33,
      {map:glassMap,metalness:.13,emissive:"#4e5f61",emissiveIntensity:.16})),
    curtain:M("#84958e",.28,{color:"#91a8aa",transparent:true,opacity:.29,side:T.DoubleSide,depthWrite:false}),
    aqua:M("#7bcbd0",.41,{map:waterMap,metalness:.17,bumpMap:waterMap,bumpScale:.05,emissive:"#2b7e83",emissiveIntensity:.36}),
    aquaTile:M("#458977",.57,grain(terrazzo,.014)),
    leather:M("#96705a",.76,grain(bronzeMap,.025)),sand:M("#c3ab88",.93),fabric:M("#d4cab1",.88),
    wood:M("#bc9a73",.67,grain(timberMap,.027)),smokedWood:M("#876b59",.7,grain(timberMap,.029)),
    white:M("#f4f0e4",.68),glassware:M("#a8c5c4",.24,{metalness:.18,side:T.DoubleSide,transparent:true,depthWrite:false,opacity:.57}),
    warm:M("#ffecca",.56,{emissive:"#ffcf91",emissiveIntensity:1.72}),
    neutral:M("#edf6ef",.68,{emissive:"#d8ece5",emissiveIntensity:1.02}),
    wine:M("#832c2e",.57),leaf:[0x4a6038,0x587044,0x64794a,0x78855a,0x465a46].map(c=>M(c,.91)),
    soil:M("#696955",.97,grain(roadMap,.044)),hill:M("#829077",.97,grain(roadMap,.038)),
    trimGreen:M("#385c4d",.86),bark:M("#6d5a48",.91,grain(timberMap,.05)),
    nightGlass:[0xb09d74,0xcdbe98,0xa8c1c8,0xd0d6bc].map(c=>M(c,.68,{emissive:c,emissiveIntensity:.78}))
  };

  function mesh(p,g,material){
    const result=new T.Mesh(g,material);p.add(result);return result;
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
  function sphere(p,mat,x,y,z,w,h=w,d=w,angle=0){
    inst(p,mat,ball,v(x,y,z),v(w,h,d),angle);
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
  function circular(p,mat,r1,r2,y1,y2,start=0,end=tau,count=Math.ceil((end-start)*16),flip=false,repeat=1){
    for(let i=0;i<count;i++){
      const a=lerp(start,end,i/count),b=lerp(start,end,(i+1)/count);
      const q=[radial(r1,y1,a),radial(r1,y1,b),radial(r2,y2,b),radial(r2,y2,a)];
      const u0=i/count*repeat,u1=(i+1)/count*repeat;
      if(flip)quad(p,mat,q[1],q[0],q[3],q[2],[[u0,0],[u1,0],[u1,1],[u0,1]]);
      else quad(p,mat,...q,[[u0,0],[u1,0],[u1,1],[u0,1]]);
    }
  }
  function ring(p,mat,inner,outer,y,segments=map?60:120,start=0,end=tau){
    for(let i=0;i<segments;i++){
      const a=lerp(start,end,i/segments),b=lerp(start,end,(i+1)/segments);
      const points=[radial(inner,y,a),radial(outer,y,a),radial(outer,y,b),radial(inner,y,b)];
      quad(p,mat,...points,points.map(({x,z})=>[x/9,z/9]));
    }
  }
  function slab(p,mat,inner,outer,y,depth){
    ring(p,mat,inner,outer,y);circular(p,mat,outer,outer,y-depth,y);
    if(inner>.01)circular(p,mat,inner,inner,y-depth,y,0,tau,map?54:120,true);
  }
  function local(name,p,x,y,z,turn=0){
    const child=group(name,p);child.position.set(x,y,z);child.rotation.y=turn;return child;
  }
  function label(p,lines,x,y,z,w,h,angle=0,style={}){
    const opts={text:"#ede7d9",color:null,align:"center",font:"sans-serif",...style};
    const key=JSON.stringify([lines,opts,w/h]);
    if(!signs.has(key)){
      const canvas=document.createElement("canvas");canvas.width=768;canvas.height=Math.max(64,Math.round(canvas.width*h/w));
      const ctx=canvas.getContext("2d"),row=canvas.height/(lines.length+.32);
      if(opts.color){ctx.fillStyle=opts.color;ctx.fillRect(0,0,canvas.width,canvas.height);}
      ctx.textBaseline="middle";ctx.textAlign=opts.align;ctx.fillStyle=opts.text;
      for(let i=0;i<lines.length;i++){
        ctx.font=`${i===0?600:500} ${Math.floor(row*(i===0?.67:.52))}px ${opts.font}`;
        ctx.fillText(lines[i],opts.align==="left"?18:canvas.width/2,row*(i+.67),canvas.width-36);
      }
      const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
      signs.set(key,new T.MeshBasicMaterial({map,transparent:!opts.color,alphaTest:opts.color?0:.31,
        side:T.FrontSide,toneMapped:false}));
    }
    panel(p,signs.get(key),x,y,z,w,h,angle);
  }

  const kit={T,map,spec,m,v,pi,tau,rand,lerp,clamp,radial,group,texture,mesh,inst,box,pipe,sphere,beam,panel,
    quad,ground,outline,mass,circular,ring,slab,local,label,cube,tube,ball};
  const lifts=window.addHopewellTower(kit,tower,lights);
  window.addHopewellPodium(kit,podium,context,planting);
  let deck;
  if(!map){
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
    items.forEach((x,i)=>draw.setMatrixAt(i,x));draw.computeBoundingBox();p.add(draw);
  }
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
    night:{target:[1,111,1],theta:-2.39,phi:1.31,span:246,frameWidth:152,lightScale:[.53,.44,.44,.60],exposure:1.02}
  };
  let currentView;
  root.userData.setPreviewView=view=>{
    currentView=view;
    const dining=view==="restaurant"||view==="revolve";
    const inside=dining||view==="lobby";
    tower.visible=!inside;
    podium.visible=!inside;
    context.visible=!map&&!inside&&view!=="lift"&&view!=="cabin"&&view!=="crown"&&view!=="roof";
    skyline.visible=!map&&view==="restaurant";
    lobby.visible=!map&&view==="lobby";
    meals.visible=!map&&dining;
    meals.userData.setMode?.(view);
    lights.visible=!map&&view==="night";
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
  root.userData.setPreviewView(map?"map":"overlook");
  return root;
};
