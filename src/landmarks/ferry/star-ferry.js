// The pier frame follows the long wings; positive Z points out into Victoria Harbour.
window.buildStarFerryPier=(detail="studio")=>{
  const T=window.THREE,map=detail==="map",root=new T.Group();
  const hk=window.makeHKFinishes(root,detail==="streets"?"mapExterior":detail),connected=hk.atlas||detail==="district";
  root.userData.toLocal=hk.toLocal;
  const group=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  const pier=group("star_ferry_pier_structure"),vessels=group("star_ferry_vessels"),ground=group("star_ferry_street_context"),
    sea=group("star_ferry_harbour_water"),lights=group("star_ferry_night_lighting");
  const v=(x,y,z)=>new T.Vector3(x,y,z),up=v(0,1,0),pi=Math.PI,tau=2*pi;
  const clamp=T.MathUtils.clamp,mix=T.MathUtils.lerp,smooth=T.MathUtils.smoothstep,batches=new Map(),faces=new Map(),signs=new Map();
  const cube=new T.BoxGeometry(1,1,1),tube=new T.CylinderGeometry(1,1,1,map?7:12,1,true),
    solid=new T.CylinderGeometry(1,1,1,map?8:16),sphere=new T.IcosahedronGeometry(1,1);
  const temp=new T.Object3D(),uvP=new T.Vector3();
  const spec={
    water:0,base:2.48,upper:5.97,roof:9.91,datumHKPD:1.22,
    heading:36.95,origin:[114.16858,22.29386],
    west:{x:-27.82,curve:67.32,root:1.03,width:15.36,opening:[37.65,43.1]},
    east:{x:47.76,curve:80.19,root:14.00,width:15.53,opening:[49.20,55.46]},
    ferry:{length:35.63,breadth:8.57,x:34.89,z:59.32,lower:1.38,upper:3.73}
  };
  const random=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  function texture(w,h,brush,tile=true){
    const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;brush(canvas.getContext("2d"),w,h);
    const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=map?2:8;
    if(tile)tex.wrapS=tex.wrapT=T.RepeatWrapping;
    return tex;
  }
  function grain({base,scuffs,runs=0,grain="concrete",seed=414}){
    return texture(384,384,(g,w,h)=>{
      const r=random(seed);
      g.fillStyle=base;g.fillRect(0,0,w,h);
      for(let i=0;i<16600;i++){
        const x=r()*w,y=r()*h,W=.4+r()*2.53;
        g.fillStyle=scuffs[i%scuffs.length];
        g.fillRect(x,y,grain==="wood"?W*.40:W,grain==="wood"?3+r()**2*82:W*(.61+r()));
      }
      for(let i=0;i<runs;i++){
        const x=r()*w,y=r()*h,l=7+r()**2*90,t=.67+r()*2.4;
        const fade=g.createLinearGradient(0,y,0,y+l);
        fade.addColorStop(0,"#52534d61");fade.addColorStop(1,"#6f695c00");
        g.fillStyle=fade;g.fillRect(x,y,t,l);
      }
    });
  }
  function tileMap(){
    return texture(512,512,(g,W,H)=>{
      const r=random(782),a=32;
      g.fillStyle="#85827b";g.fillRect(0,0,W,H);
      for(let j=0;j<H/a;j++)for(let i=0;i<W/a;i++){
        const shade=174+Math.round(r()*29);
        g.fillStyle=`rgb(${shade},${shade-5},${shade-13})`;
        g.fillRect(i*a+1,j*a+1,a-1.55,a-1.55);
      }
      for(let j=0;j<10200;j++){
        g.fillStyle=j%2?"#484b3b38":"#ede9d958";g.fillRect(r()*W,r()*H,.6+r()*2.25,.7+r()*1.72);
      }
    });
  }
  const coastal=grain({base:"#cfcbc0",scuffs:["#f6f0e0aa","#9b95886d","#77787145","#e3dfd593"],runs:104,seed:43});
  const cement=grain({base:"#bcbab4",scuffs:["#ebeadd79","#85868177","#aaa59c77","#d2cab966"],runs:27,seed:61});
  const oldTimber=grain({base:"#7f796c",scuffs:["#c4b8a569","#382b1d64","#514b3f75","#b29c8561"],grain:"wood",runs:49,seed:93});
  const marine=grain({base:"#ddd9c8",scuffs:["#f2ecd069","#8e94896e","#b3a69365","#eae4d56d"],runs:100,seed:124});
  const steel=grain({base:"#aeb1ad",scuffs:["#e9eae374","#686f6359","#8d918969","#cfd2c853"],runs:62,seed:116});
  const rust=grain({base:"#8d7763",scuffs:["#b2957580","#493a305f","#b68e685a","#766d5e64"],runs:89,seed:380});
  const tile=tileMap();
  const M=(color,roughness=.83,options={})=>new T.MeshStandardMaterial({color,roughness,...options});
  const coat=(map,bumpScale)=>({map,bumpMap:map,bumpScale});
  const m={
    pierWhite:M("#edeadd",.87,coat(coastal,.026)),pale:M("#eeeee0",.83,coat(coastal,.020)),
    weather:M("#bec1b5",.92,coat(cement,.058)),edge:M("#9d9f92",.9,coat(cement,.057)),
    pierGreen:M("#46816d",.83,coat(marine,.027)),darkGreen:M("#385b4b",.79,coat(marine,.032)),
    slab:M("#d4d4c8",.94,coat(cement,.066)),plaza:M("#d0ccc0",.94,coat(tile,.033)),
    roof:M("#c5c3b7",.94,coat(cement,.043)),road:M("#848a89",.95,coat(cement,.052)),
    black:M("#333a36",.84),dark:M("#2c3433",.89),net:M("#7d8c84",.68,{metalness:.27}),
    iron:M("#64716c",.64,{metalness:.34,...coat(steel,.027)}),steel:M("#a2aaa4",.54,{metalness:.42,...coat(steel,.024)}),
    railWhite:M("#dedfd0",.75,{metalness:.14,...coat(marine,.017)}),blackRubber:M("#303633",.96,coat(oldTimber,.058)),
    fender:M("#525a54",.93,coat(oldTimber,.100)),fenderWet:M("#4f6254",.95,coat(oldTimber,.071)),
    barnacle:M("#aca38e",.95,coat(cement,.058)),rust:M("#996b48",.91,coat(rust,.052)),
    yellow:M("#d8a948",.88,coat(cement,.013)),zinc:M("#cbc9b7",.63,{metalness:.28}),
    hullUpper:M("#38705a",.65,coat(marine,.025)),hullLow:M("#32473c",.88,coat(marine,.029)),
    hullWet:M("#343d37",.89,coat(marine,.039)),waterline:M("#674d3e",.89,coat(rust,.038)),
    awning:M("#7e9290",.36,{metalness:.21}),glass:M("#78918d",.26,{metalness:.13,transparent:true,opacity:.39,depthWrite:false,side:T.DoubleSide}),
    glassDark:M("#49665f",.30,{metalness:.20}),glassCool:M("#899c97",.38,{metalness:.26}),
    blackout:M("#202d29",.83),cream:M("#fff6df",.73,coat(marine,.018)),funnel:M("#f0ead9",.69,coat(marine,.018)),
    cleanDeck:M("#8f8e7e",.88,coat(oldTimber,.024)),deckWood:M("#726458",.84,coat(oldTimber,.050)),
    bench:M("#67554a",.79,coat(oldTimber,.028)),upperBench:M("#9a795d",.78,coat(oldTimber,.027)),
    cork:M("#c0b59b",.96,coat(oldTimber,.041)),rope:M("#b0a78d",.92,coat(oldTimber,.046)),
    gold:M("#ceb37b",.7,{metalness:.18}),orange:M("#db7246",.79),red:M("#a54b42",.7),line:M("#e5e3d7",.90),
    lamp:M("#fff2d2",.48,{emissive:"#ffe7a2",emissiveIntensity:.90}),
    coldLamp:M("#e6f5e8",.57,{emissive:"#d0e9ee",emissiveIntensity:.38}),
    redLamp:M("#d44c3b",.54,{emissive:"#c7200c",emissiveIntensity:.96}),
    greenLamp:M("#5cb078",.54,{emissive:"#37a25b",emissiveIntensity:1.24})
  };
  hk.glass("saloon",m.glass,.34,12,1.15);
  hk.glass("green",m.glassDark,.36,11,1.17);
  hk.glass("landing",m.glassCool,.29,12,1.23);
  hk.masonry(m.slab,1.32,.68,2);hk.masonry(m.plaza,.48,.24,1);
  for(const metal of [m.zinc,m.steel,m.iron,m.awning])hk.satin(metal,.52);
  function local(name,parent,x,y,z,angle=0){
    const p=group(name,parent);p.position.set(x,y,z);p.rotation.y=angle;return p;
  }
  function inst(p,m,g,point,size,rotation=0){
    const q=!p.name&&p.parent?p.parent:p,key=`${q.id}:${m.id}:${g.id}`;
    if(!batches.has(key))batches.set(key,{p:q,m,g,l:[]});
    temp.position.copy(point);temp.scale.copy(size);
    if(typeof rotation==="number")temp.rotation.set(0,rotation,0);
    else temp.quaternion.copy(rotation);
    temp.updateMatrix();
    const matrix=temp.matrix.clone();
    if(q!==p){p.updateMatrix();matrix.premultiply(p.matrix);}
    batches.get(key).l.push(matrix);
  }
  function box(p,m,x,y,z,w,h,d,turn=0){
    if(Math.min(w,h,d)>.0003)inst(p,m,cube,v(x,y,z),v(w,h,d),turn);
  }
  function cylinder(p,m,x,y,z,r,h,g=solid){
    if(r>.0003&&h>.0003)inst(p,m,g,v(x,y,z),v(r,h,r));
  }
  function beam(p,m,a,b,w,d=w,g=cube){
    const dir=b.clone().sub(a),length=dir.length();
    if(length>.0001)inst(p,m,g,a.clone().lerp(b,.5),v(w,length,d),new T.Quaternion().setFromUnitVectors(up,dir.divideScalar(length)));
  }
  function mesh(p,m,g,casts=true){
    const o=new T.Mesh(g,m);o.castShadow=casts&&!map&&!m.transparent;o.receiveShadow=!map;p.add(o);return o;
  }
  function surface(p,m,points,normal=null,custom=null){
    const key=`${p.id}:${m.id}`;
    if(!faces.has(key))faces.set(key,{p,m,xyz:[],uv:[]});
    const f=faces.get(key),order=points.length===3?[0,1,2]:[0,1,2,0,2,3];
    if(normal&&points[1].clone().sub(points[0]).cross(uvP.copy(points[2]).sub(points[0])).dot(normal)<0)order.reverse();
    for(const i of order){
      const a=points[i];
      f.xyz.push(a.x,a.y,a.z);f.uv.push(...(custom?.[i]??[a.x*.28+a.z*.33,a.y*.30+a.z*.28]));
    }
  }
  function polygon(p,m,outline,y,u=.47,holes=[],normal=up){
    const of=out=>out.map(([x,z])=>new T.Vector2(x,z));
    const q=of(outline),h=holes.map(of),all=[...q,...h.flat()];
    for(const t of T.ShapeUtils.triangulateShape(q,h)){
      const points=t.map(i=>v(all[i].x,typeof y==="number"?y:y(all[i].x,all[i].y),all[i].y));
      surface(p,m,points,normal,points.map(a=>[a.x*u,a.z*u]));
    }
  }
  function prism(p,m,outline,lo,hi,cap=m){
    polygon(p,cap,outline,hi);
    polygon(p,m,outline,lo,.47,[],v(0,-1,0));
    const cw=T.ShapeUtils.isClockWise(outline.map(([x,z])=>new T.Vector2(x,z)));
    for(let i=0;i<outline.length;i++){
      const [x,z]=outline[i],[X,Z]=outline[(i+1)%outline.length];
      const n=v(Z-z,0,x-X).multiplyScalar(cw?-1:1);
      surface(p,m,[v(x,lo,z),v(X,lo,Z),v(X,hi,Z),v(x,hi,z)],n);
    }
  }
  function sign(p,text,x,y,z,w,h,{angle=0,ink="#ece9da",bg="#315d52",align="center",star=false,serif=false}={}){
    if(map)return null;
    const lines=Array.isArray(text)?text:[text],key=JSON.stringify([text,ink,bg,w/h,align,star,serif]);
    if(!signs.has(key)){
      const W=Math.round(Math.max(212,Math.min(1100,w/h*140))),H=170;
      const map=texture(W,H,(c,width,height)=>{
        if(bg){c.fillStyle=bg;c.fillRect(0,0,width,height);}
        c.fillStyle=ink;c.textBaseline="middle";
        c.textAlign=align;
        const family=serif?"Georgia, serif":"'Arial', 'PingFang TC', sans-serif";
        let pad=width*.035;
        if(star){
          const X=40,Y=height/2;
          c.fillStyle="#faf4e4";c.beginPath();c.arc(X,Y,30,0,tau);c.fill();
          c.fillStyle=ink==="#faf4e4"?"#214e45":bg??"#214e45";c.beginPath();
          for(let i=0;i<10;i++){
            const r=i%2?10:24,a=-pi/2+pi*i/5;
            c.lineTo(X+r*Math.cos(a),Y+r*Math.sin(a));
          }
          c.closePath();c.fill();pad=81;c.fillStyle=ink;
        }
        lines.forEach((line,i)=>{
          const size=lines.length>1?i===0?.32:.231:.50;
          c.font=`600 ${Math.round(height*size)}px ${family}`;
          const pos=align==="left"?pad:(width+pad)*.5;
          c.fillText(line,pos,(lines.length>1?.32+i*.40:.51)*height,width-pad*1.55);
        });
      },false);
      signs.set(key,new T.MeshBasicMaterial({map,transparent:!bg,depthWrite:!!bg,alphaTest:bg?0:.035}));
    }
    const o=mesh(p,signs.get(key),new T.PlaneGeometry(w,h),false);
    o.position.set(x,y,z);o.rotation.y=angle;return o;
  }
  let count=0;
  function lamp(p,x,y,z,intensity=36,color="#ffdd9a",dist=12){
    if(map||connected||(p===lights&&count++%4!==0))return;
    const a=new T.PointLight(color,intensity,dist,2);a.position.set(x,y,z);p.add(a);
  }
  const k={T,map,connected,hk,root,pier,vessels,sea,ground,lights,group,local,v,up,pi,tau,spec,m,M,mix,clamp,smooth,texture,random,
    cube,tube,solid,sphere,box,cylinder,beam,mesh,surface,polygon,prism,inst,sign,lamp};
  const streets=detail==="streets";
  const ship=!streets&&window.buildStarFerryVessel(k);
  const building=!streets&&window.buildStarFerryTerminal(k);
  const harbour=map||(hk.atlas&&!streets)?null:window.buildStarFerrySetting(k);
  for(const {p,m,g,l} of batches.values()){
    const mesh=new T.InstancedMesh(g,m,l.length);
    l.forEach((a,i)=>mesh.setMatrixAt(i,a));mesh.castShadow=!map&&!m.transparent;mesh.receiveShadow=!map;p.add(mesh);
  }
  for(const {p,m,xyz,uv} of faces.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(xyz,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();mesh(p,m,g);
  }
  if(streets){ground.userData.facade=root.userData.facade;return ground;}
  const warm=[.91,1.03,.83],soft=[.70,.66,.75],overcast=[.86,.90,.92],night=[.24,.20,.30];
  root.userData.detailViews={
    harbour:{target:[21.5,15.3,32.7],theta:-.42,phi:1.19,span:134,frameWidth:184,lightScale:overcast,
      mobile:{theta:-.33,phi:1.03,span:166,frameWidth:159}},
    street:{target:[46.4,5.24,-8.80],theta:-2.87,phi:1.545,distance:22.7,fieldOfView:64,lightScale:warm,
      mobile:{theta:-2.89,phi:1.510,distance:24.5,fieldOfView:66}},
    terminal:{target:[22,4.26,-10.90],theta:-1.744,phi:1.568,distance:29.1,fieldOfView:57,lightScale:soft,
      mobile:{theta:-1.75,distance:27.5,fieldOfView:64}},
    roof:{target:[14,5.92,33.2],theta:.05,phi:.31,span:116,frameWidth:131,lightScale:overcast,
      mobile:{theta:.39,phi:.40,span:153,frameWidth:127}},
    hall:{target:[47.55,7.26,36.0],theta:pi,phi:1.583,distance:15.0,fieldOfView:60,lightScale:soft,
      mobile:{fieldOfView:69}},
    berth:{target:[40.8,3.38,55.4],theta:-1.17,phi:1.49,distance:17.8,fieldOfView:60,lightScale:overcast,
      mobile:{theta:-1.10,phi:1.48,distance:21.0,fieldOfView:65}},
    vessel:{target:[28.3,4.78,62.2],theta:-1.24,phi:1.301,distance:32.8,fieldOfView:58,lightScale:warm,
      mobile:{theta:-.77,phi:1.30,distance:43,fieldOfView:63}},
    lower:{target:[34.90,2.65,72.55],theta:pi,phi:1.585,distance:8.8,fieldOfView:69,lightScale:soft,
      mobile:{distance:9.20,fieldOfView:75}},
    cabin:{target:[34.89,5.10,69.2],theta:pi,phi:1.56,distance:14.01,fieldOfView:64,lightScale:soft,
      mobile:{distance:13.5,fieldOfView:71}},
    arrival:{target:[22,5.73,96],theta:-1.02,phi:1.354,distance:92,fieldOfView:49,animate:true,controls:true,lightScale:overcast,mobile:{distance:103,fieldOfView:63}},
    shops:{target:[-6.5,3.71,-8.42],theta:-2.79,phi:1.535,distance:6.01,fieldOfView:48},
    gate:{target:[48.13,4.07,-10.37],theta:3.04,phi:1.564,distance:6.43,fieldOfView:49},
    grille:{target:[50.5,7.51,29.85],theta:-2.24,phi:1.564,distance:3.81,fieldOfView:58},
    departure:{target:[27,3.88,104],theta:-.94,phi:1.375,distance:65,fieldOfView:59,lightScale:overcast,animate:true,controls:true,
      mobile:{theta:-.75,distance:67,fieldOfView:65}},
    night:{target:[19,13.2,43.9],theta:-.75,phi:1.22,span:119,frameWidth:177,lightScale:night,exposure:1.12,
      mobile:{theta:-.51,phi:1.17,span:138,frameWidth:151}}
  };
  root.userData.starFerry=spec;
  // The model's origin is the pier datum, below the promenade the map stands on.
  root.userData.mapDatum=-spec.base;
  root.userData.setPreviewView=id=>{
    lights.visible=!map&&id==="night";
    hk.strength.value=id==="night"?.12:1;
    m.glassDark.emissive.setHex(id==="night"?0x583915:0);
    m.coldLamp.emissiveIntensity=id==="night"?1.6:.43;
    building.setView(id);
    ship.setView(id);harbour?.setView(id);
  };
  root.userData.advancePreview=time=>ship.advance(time);
  lights.visible=false;
  return root;
};
