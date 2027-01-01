// The Star Ferry's double-ended boats (built on the measurements of the Northern Star, 35.63 by 8.57 m), and the small building kit
// they share with the Tsim Sha Tsui pier. One boat, on its own, with its water line at y 0 and its keel along z:
//   const boat=HK_PROPS.starferry({hk,name:["SILVER STAR","銀星"]},detail);group.add(boat);
// Options: name [English, Chinese], letters (what is painted on the bows, in its order), star (the operator's star on the funnel, off unless asked for), closed (white paint, separate dark-framed windows, green posts below, as in 2022–23).
// Taken from the Tsim Sha Tsui pier (src/landmarks/ferry), which still draws its own copy: any change to that folder asks for a new
// review of that pier. `.kit` and `.vessel` take the pier's own groups, so that it can use this file when it is next reviewed.
window.HK_PROPS=window.HK_PROPS||{};
window.HK_PROPS.starferry=(()=>{
const kit=({root,hk,detail,connected=false,lights=null,flat=false,spec})=>{
  const T=window.THREE,map=detail==="map";
  const group=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  const v=(x,y,z)=>new T.Vector3(x,y,z),up=v(0,1,0),pi=Math.PI,tau=2*pi;
  const clamp=T.MathUtils.clamp,mix=T.MathUtils.lerp,smooth=T.MathUtils.smoothstep,batches=new Map(),faces=new Map(),signs=new Map();
  const cube=new T.BoxGeometry(1,1,1),tube=new T.CylinderGeometry(1,1,1,map?7:12,1,true),
    solid=new T.CylinderGeometry(1,1,1,map?8:16),sphere=new T.IcosahedronGeometry(1,1),sheet=new T.PlaneGeometry(1,1);
  const temp=new T.Object3D(),uvP=new T.Vector3();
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
  // Textures and materials are made when something first asks for them.
  const lazy=make=>{let made;return ()=>made??=make();};
  const coastal=lazy(()=>grain({base:"#cfcbc0",scuffs:["#f6f0e0aa","#9b95886d","#77787145","#e3dfd593"],runs:104,seed:43}));
  const cement=lazy(()=>grain({base:"#bcbab4",scuffs:["#ebeadd79","#85868177","#aaa59c77","#d2cab966"],runs:27,seed:61}));
  const oldTimber=lazy(()=>grain({base:"#7f796c",scuffs:["#c4b8a569","#382b1d64","#514b3f75","#b29c8561"],grain:"wood",runs:49,seed:93}));
  const marine=lazy(()=>grain({base:"#ddd9c8",scuffs:["#f2ecd069","#8e94896e","#b3a69365","#eae4d56d"],runs:100,seed:124}));
  const steel=lazy(()=>grain({base:"#aeb1ad",scuffs:["#e9eae374","#686f6359","#8d918969","#cfd2c853"],runs:62,seed:116}));
  const rust=lazy(()=>grain({base:"#8d7763",scuffs:["#b2957580","#493a305f","#b68e685a","#766d5e64"],runs:89,seed:380}));
  const tile=lazy(()=>tileMap());
  const M=(color,roughness=.83,options={})=>new T.MeshStandardMaterial({color,roughness,...options});
  const coat=(paint,bumpScale)=>{const map=paint();return {map,bumpMap:map,bumpScale};};
  const shut=spec.ferry?.closed,recipe={
    // Of the closed boat only: dark window panes, cream bulkheads, the worn rubbing strake, the blue-grey roof.
    pane:()=>M("#1e2827",.16,{metalness:.25,emissive:"#ffdf9e",emissiveIntensity:0}),casing:()=>M("#cfc2a3",.8,coat(marine,.02)),strake:()=>M("#66574b",.9,coat(rust,.04)),roofPaint:()=>M("#a7b3ba",.7,coat(marine,.015)),
    pierWhite:()=>M("#edeadd",.87,coat(coastal,.026)),pale:()=>M("#eeeee0",.83,coat(coastal,.020)),
    weather:()=>M("#bec1b5",.92,coat(cement,.058)),edge:()=>M("#9d9f92",.9,coat(cement,.057)),
    pierGreen:()=>M("#46816d",.83,coat(marine,.027)),darkGreen:()=>M(shut?"#3b6f50":"#385b4b",.79,coat(marine,.032)),
    slab:()=>M("#d4d4c8",.94,coat(cement,.066)),plaza:()=>M("#d0ccc0",.94,coat(tile,.033)),
    roof:()=>M("#c5c3b7",.94,coat(cement,.043)),road:()=>M("#848a89",.95,coat(cement,.052)),
    black:()=>M("#333a36",.84),dark:()=>M("#2c3433",.89),net:()=>M("#7d8c84",.68,{metalness:.27}),
    iron:()=>M("#64716c",.64,{metalness:.34,...coat(steel,.027)}),steel:()=>M("#a2aaa4",.54,{metalness:.42,...coat(steel,.024)}),
    railWhite:()=>M("#dedfd0",.75,{metalness:.14,...coat(marine,.017)}),blackRubber:()=>M("#303633",.96,coat(oldTimber,.058)),
    fender:()=>M("#525a54",.93,coat(oldTimber,.100)),fenderWet:()=>M("#4f6254",.95,coat(oldTimber,.071)),
    barnacle:()=>M("#aca38e",.95,coat(cement,.058)),rust:()=>M("#996b48",.91,coat(rust,.052)),
    yellow:()=>M("#d8a948",.88,coat(cement,.013)),zinc:()=>M("#cbc9b7",.63,{metalness:.28}),
    hullUpper:()=>M(shut?"#5d8472":"#38705a",.65,coat(marine,.025)),hullLow:()=>M(shut?"#285a3c":"#32473c",.88,coat(marine,.029)),
    hullWet:()=>M("#343d37",.89,coat(marine,.039)),waterline:()=>M("#674d3e",.89,coat(rust,.038)),
    awning:()=>M("#7e9290",.36,{metalness:.21}),glass:()=>M("#78918d",.26,{metalness:.13,transparent:true,opacity:.39,depthWrite:false,side:T.DoubleSide}),
    glassDark:()=>M("#49665f",.30,{metalness:.20}),glassCool:()=>M("#899c97",.38,{metalness:.26}),
    blackout:()=>M("#202d29",.83),cream:()=>M(shut?"#f4f6f3":"#fff6df",.73,coat(marine,.018)),funnel:()=>M("#f0ead9",.69,coat(marine,.018)),
    cleanDeck:()=>M("#8f8e7e",.88,coat(oldTimber,.024)),deckWood:()=>M("#726458",.84,coat(oldTimber,.050)),
    bench:()=>M("#67554a",.79,coat(oldTimber,.028)),upperBench:()=>M("#9a795d",.78,coat(oldTimber,.027)),
    cork:()=>M("#c0b59b",.96,coat(oldTimber,.041)),rope:()=>M("#b0a78d",.92,coat(oldTimber,.046)),
    gold:()=>M("#ceb37b",.7,{metalness:.18}),orange:()=>M("#db7246",.79),red:()=>M("#a54b42",.7),line:()=>M("#e5e3d7",.90),
    lamp:()=>M("#fff2d2",.48,{emissive:"#ffe7a2",emissiveIntensity:.90}),
    coldLamp:()=>M("#e6f5e8",.57,{emissive:"#d0e9ee",emissiveIntensity:.38}),
    redLamp:()=>M("#d44c3b",.54,{emissive:"#c7200c",emissiveIntensity:.96}),
    greenLamp:()=>M("#5cb078",.54,{emissive:"#37a25b",emissiveIntensity:1.24})
  };
  const satin=a=>hk.satin(a,.52),dress={glass:a=>hk.glass("saloon",a,.34,12,1.15),glassDark:a=>hk.glass("green",a,.36,11,1.17),
    glassCool:a=>hk.glass("landing",a,.29,12,1.23),slab:a=>hk.masonry(a,1.32,.68,2),plaza:a=>hk.masonry(a,.48,.24,1),
    zinc:satin,steel:satin,iron:satin,awning:satin};
  const m={};
  for(const name of Object.keys(recipe)){const made=lazy(()=>{const a=recipe[name]();dress[name]?.(a);return a;});Object.defineProperty(m,name,{get:made,enumerable:true});}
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
    if(flat)return inst(p,signs.get(key),sheet,v(x,y,z),v(w,h,1),angle);
    const o=mesh(p,signs.get(key),new T.PlaneGeometry(w,h),false);
    o.position.set(x,y,z);o.rotation.y=angle;return o;
  }
  let count=0;
  function lamp(p,x,y,z,intensity=36,color="#ffdd9a",dist=12){
    if(map||connected||(p===lights&&count++%4!==0))return;
    const a=new T.PointLight(color,intensity,dist,2);a.position.set(x,y,z);p.add(a);
  }
  function flush(){
    // `flat`: one batch for each material and shape, whatever group the parts were put in.
    if(flat){
      root.updateMatrixWorld(true);
      const home=root.matrixWorld.clone().invert(),at=p=>home.clone().multiply(p.matrixWorld),all=[...batches.values()],sheets=[...faces.values()];
      batches.clear();faces.clear();
      for(const {p,m,g,l} of all){
        const key=`${m.id}:${g.id}`,to=at(p);if(!batches.has(key))batches.set(key,{p:root,m,g,l:[]});
        batches.get(key).l.push(...l.map(a=>to.clone().multiply(a)));
      }
      for(const {p,m,xyz,uv} of sheets){
        const to=at(p);if(!faces.has(m.id))faces.set(m.id,{p:root,m,xyz:[],uv:[]});
        const f=faces.get(m.id);for(let i=0;i<xyz.length;i+=3){const a=v(xyz[i],xyz[i+1],xyz[i+2]).applyMatrix4(to);f.xyz.push(a.x,a.y,a.z);}for(const a of uv)f.uv.push(a);
      }
    }
    for(const {p,m,g,l} of batches.values()){
      const mesh=new T.InstancedMesh(g,m,l.length);
      l.forEach((a,i)=>mesh.setMatrixAt(i,a));mesh.castShadow=!map&&!m.transparent;mesh.receiveShadow=!map;p.add(mesh);
    }
    for(const {p,m,xyz,uv} of faces.values()){
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(xyz,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
      g.computeVertexNormals();mesh(p,m,g);
    }
  }
  return {T,map,connected,hk,root,lights,group,local,v,up,pi,tau,spec,m,M,mix,clamp,smooth,texture,random,
    cube,tube,solid,sphere,box,cylinder,beam,mesh,surface,polygon,prism,inst,sign,lamp,flush};
};
// Northern Star, the conventional double-ended ferry in the operator's measured comparison.
const vessel=k=>{
  const {T,map,spec,m,M,v,up,pi,tau,group,local,vessels,box,beam,cylinder,mesh,inst,sign,surface,polygon,
    tube,solid,sphere,random,mix,smooth,clamp}=k;
  const {ferry}=spec,{name:[english,chinese]=["NORTHERN STAR","北星"],mark="A2971",letters=[mark,english,chinese].filter(Boolean).join("  "),star=true,closed=false}=ferry,H=ferry.length/2,B=ferry.breadth/2;
  const shuttle=local("star_ferry_northern_star",vessels,ferry.x,0,ferry.z);
  const shell=group("star_ferry_double_ended_hull",shuttle),upper=group("star_ferry_upper_deck",shuttle),
    lower=group("star_ferry_lower_deck",shuttle),cabin=group("star_ferry_wheelhouses",shuttle),
    outfit=group("star_ferry_roof_outfit",shuttle);
  const rows=[[0,B],[4,4.284],[7.9,4.194],[10.9,3.977],[12.95,3.653],[14.55,3.111],[16.01,2.285],[17.09,1.216],[H,closed?0:.026]];
  const rnd=random(3061),paint=M("#dfddd0",.74,{metalness:.11}),snag=M("#b16747",.85),white=M("#fbf0dc",.75);
  function breadth(z){
    const p=Math.abs(z);
    for(let i=1;i<rows.length;i++)if(p<=rows[i][0]){
      const [a,R]=rows[i-1],[b,S]=rows[i];
      const x=clamp((p-a)/(b-a),0,1);
      return mix(R,S,x);
    }
    return rows.at(-1)[1];
  }
  const sheer=z=>closed?.85*(Math.abs(z)/H)**2.5:.34*(Math.abs(z)/H)**4;
  // The upper deck of the closed boat is blunter than the hull: half its width at each z, and how far the sheer lifts it.
  const plan=[[0,4.17],[7.9,4.085],[10.9,3.87],[12.95,3.56],[14.55,3.08],[15.6,2.62],[16.4,2.05],[16.95,1.4],[17.25,.72],[17.36,0]];
  const wide=z=>{const p=Math.min(Math.abs(z),17.36),i=plan.findIndex((q,j)=>j&&p<=q[0]);return mix(plan[i-1][1],plan[i][1],(p-plan[i-1][0])/(plan[i][0]-plan[i-1][0]));},lift=z=>.7*sheer(z);
  const stations=Array.from({length:map?41:103},(_,i)=>mix(-H,H,i/((map?41:103)-1)));
  const hullBreadth=breadth,hullStations=stations;
  function board(out,p,level,scale=1,holes=[],top=false){
    const breadth=top?z=>wide(z)*.985/scale:hullBreadth,stations=top?hullStations.filter(z=>Math.abs(z)<17.3):hullStations;
    const ring=stations.map(z=>[breadth(z)*scale,z]).concat(stations.slice().reverse().map(z=>[-breadth(z)*scale,z]));
    const height=z=>level+(top?lift(z):sheer(z)*.94);
    const cutouts=holes.map(loop=>{
      const X=loop.map(o=>o[0]),Z=loop.map(o=>o[1]);
      return {left:Math.min(...X),right:Math.max(...X),lo:Math.min(...Z),hi:Math.max(...Z)};
    });
    const rows=[...new Set([...stations,...cutouts.flatMap(({lo,hi})=>[lo,hi])])].sort((a,b)=>a-b);
    for(let j=1;j<rows.length;j++){
      const z=rows[j-1],Z=rows[j],a=breadth(z)*scale,b=breadth(Z)*scale,center=(z+Z)*.5;
      const spans=[],intersections=cutouts.filter(c=>center>c.lo&&center<c.hi).sort((m,n)=>m.left-n.left);
      let A=-a,B=-b;
      for(const hole of intersections){
        spans.push([A,B,hole.left,hole.left]);A=B=hole.right;
      }
      spans.push([A,B,a,b]);
      for(const [x,X,e,E] of spans){
        const points=[v(x,height(z),z),v(e,height(z),z),v(E,height(Z),Z),v(X,height(Z),Z)];
        const uv=points.map(o=>[o.x*.91,o.z*.94]);
        surface(out,p,points,up,uv);
        surface(out,m.cream,points.map(o=>o.clone().add(v(0,-.086,0))),v(0,-1,0),uv);
      }
    }
    for(let i=1;i<ring.length;i++){
      const [x,z]=ring[i-1],[X,Z]=ring[i];
      const y=height(z),Y=height(Z);
      surface(out,p,[v(x,y-.09,z),v(X,Y-.09,Z),v(X,Y,Z),v(x,y,z)],v(x+X,0,z+Z).normalize());
    }
  }
  const waterSections=[
    [-2.19,.25,.94,m.hullWet],[-1.62,.55,.96,m.hullWet],[-.78,.79,.977,m.hullWet],
    [-.12,.91,.985,m.hullWet],[.13,.945,.992,closed?m.hullWet:m.waterline],...(closed?[[.3,.955,.994,m.hullWet]]:[]),[.76,.981,.999,m.hullLow],
    [1.03,1,1,closed?m.hullLow:m.hullUpper],[1.38,.998,1,m.hullUpper]
  ];
  // Use shared station vertices so the hull reflects light continuously between the frames.
  for(let j=1;j<waterSections.length;j++){
    const a=waterSections[j-1],b=waterSections[j],g=new T.BufferGeometry(),pts=[],uv=[],index=[];
    for(const s of [-1,1]){
      const start=pts.length/3;
      for(const [y,w,l] of [a,b])for(const z of stations){
        pts.push(s*breadth(z)*w,y+sheer(z)*(closed?(y>.9?1:y>.5?.9:0):y>0?1:.28),z*l);
        uv.push(z*.34,y*.67);
      }
      const n=stations.length;
      for(let i=1;i<n;i++){
        const A=start+i-1,B=A+1,C=A+n,D=B+n;
        if(s>0)index.push(A,C,D,A,D,B);else index.push(A,D,C,A,B,D);
      }
    }
    g.setIndex(index);
    g.setAttribute("position",new T.Float32BufferAttribute(pts,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();mesh(shell,b[3],g);
  }
  const companionways=[[[-1.24,-1.81],[-.115,-1.81],[-.115,.20],[-1.24,.20]],
    [[.115,-.21],[1.24,-.21],[1.24,1.81],[.115,1.81]]];
  board(lower,m.deckWood,ferry.lower,.99);
  board(upper,m.cleanDeck,ferry.upper,.978,companionways,closed);
  const roof=group("star_ferry_vessel_roof",shuttle);
  const roofWeight=closed?z=>wide(z)+.03:z=>Math.max(.959*breadth(z),2.13*smooth(Math.abs(z),15.9,16.7)*(1-smooth(Math.abs(z),17.25,H)));
  for(let i=1;i<stations.length;i++){
    const z=stations[i-1],Z=stations[i];
    const y=closed?5.72+lift(z):5.97+sheer(z)*.62,Y=closed?5.72+lift(Z):5.97+sheer(Z)*.62;
    for(const s of [-1,1]){
      const a=s*roofWeight(z),b=s*roofWeight(Z);
      surface(roof,closed?m.roofPaint:m.cream,[v(0,y+.104,z),v(a,y,z),v(b,Y,Z),v(0,Y+.104,Z)],up);
      surface(roof,m.cream,[v(0,y+.027,z),v(a,y-.089,z),v(b,Y-.089,Z),v(0,Y+.026,Z)],v(0,-1,0));
      beam(roof,m.railWhite,v(a,y-.042,z),v(b,Y-.042,Z),.051,.064);
    }
  }
  if(closed)dress();else{
  for(const s of [-1,1]){
    for(let i=1;i<stations.length;i++){
      const z=stations[i-1],Z=stations[i],y=sheer(z),Y=sheer(Z);
      const f=s*breadth(z),g=s*breadth(Z);
      beam(shell,m.blackRubber,v(f,1.047+y,z),v(g,1.047+Y,Z),.072,.086);
      if(Math.abs((z+Z)*.5)>1.30){
        const height=mix(.69,.83,smooth(Math.abs(Z),11,17.5));
        const n=v(s,0,Math.sign(z)*.29);
        surface(lower,m.hullUpper,[v(f*.985,ferry.lower+y,z),v(g*.985,ferry.lower+Y,Z),v(g*.985,ferry.lower+height+Y,Z),
          v(f*.985,ferry.lower+height+y,z)],n);
        if(!map)beam(lower,m.darkGreen,v(f*.983,ferry.lower+height+y,z),v(g*.983,ferry.lower+height+Y,Z),.035,.047);
      }
      const high=ferry.upper+.47;
      const a=f*.976,b=g*.976;
      surface(upper,m.hullUpper,[v(a,ferry.upper-.20+y*.84,z),v(b,ferry.upper-.20+Y*.84,Z),
        v(b,ferry.upper+(closed?.31:.033)+Y*.84,Z),v(a,ferry.upper+(closed?.31:.031)+y*.84,z)],v(s,0,0));
      if(Math.abs((z+Z)*.5)>1.20){
        const extra=smooth(Math.abs((z+Z)*.5),6.92,9.0)*.20;
        surface(upper,m.cream,[v(a,ferry.upper+(closed?.30:.019)+y*.88,z),v(b,ferry.upper+(closed?.30:.019)+Y*.88,Z),v(b,high+Y*.80+extra,Z),
          v(a,high+y*.80+extra,z)],v(s,0,Math.sign(z)*.31));
      }
    }

    for(const i of [-16.2,-15,-13.8,-12.5,-11.25,-9.9,-8.52,-6.95,-5.71,-4.39,-2.94,-1.5,1.5,2.94,4.39,5.71,6.95,8.52,9.9,11.25,12.5,13.8,15,16.2]){
      const y=sheer(i),X=s*breadth(i)*.974;
      const enclosed=Math.abs(i)>8.0,y0=ferry.upper+(enclosed?.63:.52)+y*.80;
      const roofY=5.90+sheer(i)*.62;
      box(upper,m.cream,X,(roofY+y0)*.5,i,enclosed?.092:.058,roofY-y0,enclosed?(closed?.36:.123):.067);
      box(lower,closed?m.darkGreen:m.cream,X*.963,(ferry.upper+ferry.lower)*.5+y,i,.102,ferry.upper-ferry.lower-.12,.105);
      if(enclosed){
        const Z=Math.abs(i)>15.2?i+.52:i+.61;
        const x0=X*.995,x1=s*breadth(Z)*.972;
        const h=.85+sheer(i)*.68;
        surface(upper,m.glass,[v(x0,4.92+y*.72,i+.062),v(x1,4.92+sheer(Z)*.71,Z),
          v(x1,4.92+h+sheer(Z)*.71,Z),v(x0,4.92+h+y*.72,i+.062)],v(s,0,0));
        // Separate windows: a dark frame between white posts.
        if(closed&&!map)for(const e of [0,.84])beam(upper,m.blackout,v(x0+s*.01,4.94+e*.95+y*.71,i+.17),v(x1+s*.01,4.94+e*.95+sheer(Z)*.71,Z),.03,.05);
      }
    }
    
    const nacelle=group("star_ferry_vessel_side_openings",upper);
    for(const d of [-1,1]){
      // Rectangular quarter windows. Curved liners round into the wide open promenade at midships.
      let previous=8.45;
      for(let j=1;j<=8;j++){
        const U=mix(8.45,17.55,j/8);
        const z=d*previous,Z=d*U,x=s*breadth(z)*.970,X=s*breadth(Z)*.970;
        const y=sheer(z),Y=sheer(Z);
        surface(nacelle,m.cream,[v(x,4.38+y*.8,z),v(X,4.38+Y*.8,Z),v(X,4.94+Y*.75,Z),v(x,4.94+y*.75,z)],v(s,0,0));
        surface(nacelle,m.cream,[v(x,5.70+y*.69,z),v(X,5.70+Y*.69,Z),v(X,5.91+Y*.61,Z),v(x,5.91+y*.61,z)],v(s,0,0));
        previous=U;
      }
      const c=group("",upper);
      for(let j=0;j<13;j++){
        const a=j/13,Z=d*(7.55+a*1.18),z=d*(7.55+(j+1)/13*1.18);
        const lo=5.70-.99*(a**2.15);
        surface(c,m.cream,[v(s*breadth(Z)*.972,lo,Z),v(s*breadth(z)*.972,5.70-.99*((j+1)/13)**2.15,z),
          v(s*breadth(z)*.972,5.91,z),v(s*breadth(Z)*.972,5.91,Z)],v(s,0,0));
      }
      for(let j=0;j<2;j++){
        const y=4.35+j*.24;
        beam(upper,m.railWhite,v(s*4.14,y,d*1.61),v(s*4.10,y,d*8.2),.028,.030,tube);
      }
      for(const y of [5.76,5.87])beam(upper,m.cream,v(s*4.13,y,d*1.46),v(s*4.13,y,d*8.53),.057,.055);
    }

    const x=s*4.18;
    const doorZ=1.47;
    for(const level of [1.38,3.74]){
      box(shuttle,m.darkGreen,x,level+.07,0,.119,.16,doorZ*2.02);
      for(const z of [-doorZ,doorZ])box(shuttle,level>3?m.cream:m.darkGreen,x,level+1.10,z,.159,2.22,.164);
      if(!map)for(const y of [.42,1.08])
        beam(shuttle,m.net,v(x,level+y,-doorZ*.91),v(x,level+y,doorZ*.91),.019,.020,tube);
    }
    // Folding boarding grilles stack at the jambs.
    for(const k of [-1,1])for(const level of [ferry.lower,ferry.upper]){
      const signz=k*1.47;
      for(let j=0;j<5;j++)box(shuttle,level<2?m.darkGreen:m.cream,x+s*.035,level+.93,signz-k*j*.049,.030,1.75,.025);
      box(shuttle,m.iron,x+s*.055,level+.96,signz-k*.24,.062,.14,.057);
    }

    if(!map){
      const whiteRing=new T.TorusGeometry(.316,.057,8,22).rotateY(pi/2);
      const ringBand=new T.TorusGeometry(.316,.060,6,3,pi/7).rotateY(pi/2);
      const tyre=new T.TorusGeometry(.320,.130,8,17).rotateY(pi/2);
      for(const z of [-16.5,-15.62,-14.76,-13.90,-13.04,-12.18,-11.32,-10.46,-9.6,-8.73,-7.82,-6.86,-5.86,
        -4.89,-3.92,-2.93,-1.98,1.98,2.93,3.92,4.89,5.86,6.86,7.82,8.73,9.6,10.46,11.32,12.18,13.04,13.90,14.76,15.62,16.50]){
        const x=s*(breadth(z)*.971+.10),y=4.17+sheer(z)*.81;
        const angle=Math.atan((breadth(z+.10)-breadth(z-.10))*s*5);
        inst(upper,white,whiteRing,v(x,y,z),v(1,1,1),angle);
        if(Math.abs(z)>12.5){
          box(upper,m.rope,x,y-.04,z,.082,.69,.022,angle);
        }
      }
      for(const z of [-5.89,-3.32,3.34,5.90]){
        const x=s*(breadth(z)+.055);
        inst(lower,m.blackRubber,tyre,v(x,1.80,z),v(1,1,1));
        beam(lower,m.rope,v(x-s*.07,2.47,z-.076),v(x+s*.01,1.95,z),.022,.022,tube);
        box(lower,m.rust,x-s*.064,2.43,z-.065,.106,.082,.107);
      }
      for(const z of [-13.9,-9.4,-3.2,3.2,9.4,13.9]){
        inst(lower,snag,whiteRing,v(s*breadth(z)*.87,2.24,z),v(1.04,1.04,1.04));
        for(const angle of [0,pi])inst(lower,m.cream,ringBand,v(s*breadth(z)*.869,2.24,z),v(1.039,1.04,1.04),
          new T.Quaternion().setFromAxisAngle(v(1,0,0),angle));
      }
      for(const d of [-1,1]){
        const name=Array.from(letters);
        for(let j=0;j<name.length;j++){
          if(name[j]===" ")continue;
          const big=closed?1.55:1,z=d*(closed?13.1:13.80)+(j-(name.length-1)/2)*.17*big*(-s),derivative=(breadth(z+.055)-breadth(z-.055))/.11;
          const X=s*(breadth(z)*.985+.062),normal=Math.atan2(s,-derivative);
          sign(lower,name[j],X,1.88+sheer(z)*.94,z,.181*big,.220*big,
            {angle:normal,bg:null,ink:"#f0d298"});
        }
      }
    }
  }

  for(const d of [-1,1]){
    const front=group("star_ferry_curved_end_panels",upper);
    const face=Array.from({length:17},(_,i)=>{
      const X=mix(-2.14,2.14,i/16);
      return [X,d*(17.56-.270*Math.abs(X)**1.63)];
    });
    for(let j=1;j<face.length;j++){
      const [a,b]=face[j-1],[A,B]=face[j];
      const dir=v(0,0,d);
      surface(front,m.cream,[v(a,4.37,b),v(A,4.37,B),v(A,5.02,B),v(a,5.02,b)],dir);
      surface(front,m.cream,[v(a,5.70,b),v(A,5.70,B),v(A,6.076,B),v(a,6.076,b)],dir);
      surface(front,m.glass,[v(a,5.02,b),v(A,5.02,B),v(A,5.70,B),v(a,5.70,b)],dir);
      if(j%3===1)box(front,m.cream,a,5.378,b,.075,.79,.065);
    }
  }
  }
  // Two fully fitted passenger decks, with reversible slat benches and distinct finishes.
  const interior=group("star_ferry_passenger_fittings",shuttle);
  function bench(p,x,y,z,width,finish,facing){
    for(let i=0;i<4;i++)
      box(p,finish,x,y+.445,z+(i-1.5)*.102,width,.046,.091);
    for(const s of [-1,1]){
      const X=x+s*width*.415;
      for(let j=0;j<3;j++){
        const Z=z-facing*(.13+j*.029);
        box(p,m.gold,X,y+.62+j*.069,Z+facing*.032,.033,.028,.018);
      }
      box(p,m.zinc,X,y+.643,z-facing*.236,.068,.28,.048);
      box(p,m.iron,X,y+.046,z,.093,.047,.409);
      for(const a of [-1,1])box(p,m.iron,X,y+.218,z+a*.148,.047,.419,.044);
      box(p,m.iron,X,y+.59,z-facing*.07,.049,.391,.057);
      beam(p,m.iron,v(X,y+.46,z-facing*.08),v(X,y+.75,z-facing*.23),.04,.039);
    }
    for(let i=0;i<3;i++)box(p,finish,x,y+.62+i*.069,z-facing*(.13+i*.029),width,.047,.051);
  }
  for(const level of [ferry.lower,ferry.upper]){
    if(map)break;
    const top=level>2,finish=top?m.upperBench:m.bench;
    for(const s of [-1,1]){
      for(let i=0;i<11;i++)for(const d of [-1,1]){
        if(closed&&!top&&(i<5||i>7))continue;
        const z=d*(2.22+i*1.00),W=top?2.60:closed?1.4:2.49;
        bench(interior,s*(closed&&!top?2.6:1.98),level+sheer(z)*.94,z,W,finish,d*(i%3===0?1:-1));
      }
      for(let j=0;j<8;j++){
        const z=-10.5+j*3;
        cylinder(interior,m.iron,s*.92,level+2,z,.017,.31);
        beam(interior,m.gold,v(s*.92,level+1.86,z-1.51),v(s*.92,level+1.86,z+1.51),.019,.019,tube);
        if(!closed&&j%2===0&&j!==2){
          const x=s*1.94;
          box(interior,m.darkGreen,x,level+1.935,z,1.52,.277,.041);
          sign(interior,"救生衣  LIFEJACKETS",x,level+1.935,z-.026,1.438,.211,{angle:pi});
          for(const d of [-1,1])cylinder(interior,m.iron,x+.59*d,level+2.103,z,.016,.14);
        }
      }
      for(const z of [-12.7,-7.96,-3.29,3.23,7.92,12.63])
        cylinder(interior,m.cream,s*1.42,level+1.12,z,.053,2.22);
      for(let j=0;j<11;j++){
        const z=(j-5)*2.52+(.19*s),y=level+2.11;
        box(interior,m.iron,s*1.30,y,z,.076,.087,1.16);
        box(interior,m.coldLamp,s*1.30,y-.065,z,.066,.058,1.045);
      }
    }
    for(let j=0;j<27;j++)box(interior,m.cream,0,level+2.205,(j-13)*1.116,breadth((j-13)*1.116)*1.74,.106,.087);
    for(let j=0;j<38;j++){
      const z=(j-18.5)*.759;
      box(interior,top?m.roof:m.black,0,level+sheer(z)*.9+.005,z,.918,.011,.018);
    }
    beam(interior,m.red,v(-1.30,level+2.15,-13.7),v(-1.30,level+2.15,13.7),.036,.036,tube);
  }
  if(!closed)for(const s of [-1,1]){
    const frame=local("star_ferry_end_wheelhouse",cabin,0,ferry.lower+sheer(14.3)*.94,14.2*s,s===1?0:pi);
    box(frame,m.cream,0,.77,0,3.92,1.51,2.36);
    box(frame,m.cream,0,1.94,.01,4.16,.17,2.59);
    for(const x of [-1.59,-.54,.54,1.59]){
      box(frame,m.blackout,x,1.382,1.186,.845,.726,.084);
      box(frame,m.glassCool,x,1.392,1.238,.741,.626,.027);
    }
    for(const x of [-1.97,1.97]){
      box(frame,m.glassCool,x,1.384,0,.103,.649,1.623);
      box(frame,m.cream,x,1.39,.04,.111,.72,.075);
    }
    if(!map){
      for(const x of [-1.38,-.46,.46,1.38]){
        box(frame,m.bench,x,1.026,-1.188,.708,1.91,.081);
        box(frame,m.glassDark,x,1.42,-1.234,.568,.689,.021);
        for(const y of [.793,1.795])box(frame,m.zinc,x,y,-1.240,.581,.048,.024);
      }
      box(frame,m.cream,0,1.955,-1.27,3.6,.19,.14);
      sign(frame,"上落船小心",0,1.949,-1.345,1.40,.168,{angle:pi,bg:null,ink:"#4d5148"});
      box(frame,m.iron,.72,.778,-.35,1.27,.103,.31);
      const wheel=new T.TorusGeometry(.276,.033,8,26);
      inst(frame,m.bench,wheel,v(.72,1.12,-.23),v(1,1,1));
      for(let i=0;i<8;i++){
        const t=i*tau/8;
        beam(frame,m.bench,v(.72,1.12,-.23),v(.72+Math.cos(t)*.327,1.12+Math.sin(t)*.327,-.23),.019,.019,tube);
      }
      sign(frame,chinese,0,.59,-1.287,1.02,.22,{angle:pi,ink:"#e8d9bb",bg:"#4b4e43"});
    }
  }
  if(!map){
    for(const [side,z] of [[1,-.88],[-1,.88]]){
      const frame=local("star_ferry_companionway",shuttle,side*.68,1.39,z,side<0?pi:0);
      for(let j=1;j<=10;j++)box(frame,m.cleanDeck,0,j*.218-.057,j*.241,1.01,.19,.256);
      for(const x of [-.53,.53]){
        beam(frame,m.iron,v(x,.08,.13),v(x,2.33,2.53),.073,.090);
        beam(frame,m.iron,v(x,.99,.19),v(x,3.10,2.50),.034,.034,tube);
      }
    }
  }

  const funnel=group("star_ferry_black_star_funnel",outfit);
  for(const [x,radius,z,y,h,mat] of [[0,.65,0,6.07,.24,m.black],[0,.661,0,6.60,1.10,m.funnel],[0,.682,0,7.27,.31,m.black],[0,.59,0,7.46,.129,m.black]]){
    inst(funnel,mat,solid,v(x,y,z),v(radius,h,radius*1.64));
  }
  cylinder(funnel,m.blackout,0,7.53,.218,.224,.24);
  cylinder(funnel,m.iron,0,7.53,-.244,.165,.21);
  if(star)for(const s of [-1,1])for(const z of [-.416,.416])
    sign(funnel,"★",s*.662,6.82,z,.376,.37,{angle:s*pi/2,ink:"#202a25",bg:null});
  for(const s of [-1,1]){
    const z=s*12.65;
    const cap=v(.13,11.18,z+s*.15);
    beam(outfit,m.cream,v(.13,6.13,z),cap,.048,.046,tube);
    beam(outfit,m.cream,v(.13,6.39,z),v(.13,7.51,z+s*.042),.093,.092,tube);
    beam(outfit,m.zinc,v(-.842,10.15,z+s*.11),v(.926,10.15,z+s*.11),.028,.029,tube);
    box(outfit,m.black,.14,11.205,z+s*.147,.286,.077,.102);
    box(outfit,m.zinc,.167,10.00,z+s*.07,.109,.183,.112);
    for(const d of [-1,1]){
      beam(outfit,m.net,v(.13,10.18,z+s*.10),v(d*2.78,6.00,z-s*5.72),.009,.009,tube);
      box(outfit,m.darkGreen,d*2.84,6.10,z-s*4.44,.222,.216,.219);
      box(outfit,d>0?m.greenLamp:m.redLamp,d*2.84,6.25,z-s*4.44,.17,.115,.165);
    }
    beam(outfit,m.net,v(.13,9.25,z+s*.07),v(0,6.29,z+s*4.6),.009,.009,tube);
    box(outfit,m.cream,0,6.182,z-s*2.84,1.08,.28,.98);
    for(const x of [-2.56,2.56])for(const a of [5.67,9.87]){
      const p=local("",outfit,x,6.16,s*a,0);
      for(const sign of [-1,1]){
        beam(p,m.iron,v(-.41,-.16,sign*.72),v(.41,-.16,sign*.72),.06,.06);
        beam(p,m.lamp,v(-.34,.02,sign*.69),v(.33,.02,sign*.69),.144,.14,tube);
      }
      for(let j=0;j<7;j++){
        const z=(j-3)*.258;
        beam(p,closed||j%3===0?m.cream:m.red,v(-.49,0,z),v(.49,0,z),.143,.143,solid);
      }
      for(const x of [-.27,.27])beam(p,m.rope,v(x,.148,-.91),v(x,.148,.91),.029,.029,tube);
    }
  }
  if(!map){
    const ropeCoil=new T.TorusGeometry(.244,.036,7,20).rotateX(pi/2);
    for(const s of [-1,1]){
      for(const x of [-.98,.95]){
        for(let j=0;j<3;j++)inst(lower,m.rope,ropeCoil,
          v(x+.011*j,ferry.lower+sheer(15.9)+.071+j*.051,15.91*s),v(1.08+.1*j,1,1.13+.08*j));
        cylinder(lower,m.black,x,ferry.lower+sheer(15.9)+.22,16.57*s,.105,.423);
        cylinder(lower,m.iron,x,ferry.lower+sheer(15.9)+.446,16.57*s,.13,.069);
        beam(lower,m.net,v(-1.17,2.31,16.93*s),v(1.17,2.31,16.93*s),.027,.028,tube);
      }
      box(lower,m.yellow,.035,1.707,s*16.49,.44,.014,1.08);
    }
  }
  return {shuttle};

  // The closed boat, read from photographs of the Silver Star, Meridian Star and Night Star of 2 January 2023: each half of a side has
  // nine windows in a solid white wall, then a wide opening with a rounded end, and a folding door amidships. Measured along z.
  function dress(){
    const W=[[8.54,9.2],[9.55,10.43],[10.58,11.42],[11.57,12.43],[12.71,13.33],[13.62,14.39],[14.5,15.14],[15.24,15.86],[16.06,16.44]];
    const foot=3.73,sill=3.97,head=5.33,top=5.69,curve=[[6.3,3.97],[6.75,4.01],[7.2,4.17],[7.55,4.42],[7.76,4.72],[7.9,5.05],[7.96,5.33]];
    const at=(s,z,y,o=0)=>v(s*(wide(z)+o),y+lift(z),z+(Math.abs(z)>16.5?Math.sign(z)*o:0)),norm=(s,z,Z)=>v(s*Math.abs(Z-z),0,-(wide(Z)-wide(z))*Math.sign(Z-z)).normalize();
    const wall=(p,k,s,z,Z,a,b,A=a,B=b,o=0)=>{const n=norm(s,z,Z);surface(p,k,[at(s,z,a,o),at(s,Z,A,o),at(s,Z,B,o),at(s,z,b,o)],n);return n;};
    const both=(s,z,Z,a,b,A,B)=>{const n=wall(upper,m.cream,s,z,Z,a,b,A,B);if(!map)surface(upper,m.cream,[at(s,z,a,-.05),at(s,Z,A??a,-.05),at(s,Z,B??b,-.05),at(s,z,b,-.05)],n.clone().negate());};
    const run=map?[7.96,10,12,13.5,14.6,15.6,16.4,16.95,17.25,17.36]:[7.96,8.8,9.6,10.4,11.2,12,12.7,13.4,14,14.55,15.1,15.6,16,16.4,16.7,16.95,17.1,17.25,17.36];
    for(const s of [-1,1]){
      for(let i=1;i<stations.length;i++){
        const z=stations[i-1],Z=stations[i],y=sheer(z),Y=sheer(Z),f=s*breadth(z),g=s*breadth(Z),n=v(s,0,Math.sign(z)*.29);
        beam(shell,m.strake,v(f*1.01,1.03+y,z),v(g*1.01,1.03+Y,Z),.15,.13);
        surface(lower,m.hullUpper,[v(f*.99,1.36+y,z),v(g*.99,1.36+Y,Z),v(g*.985,1.72+Y,Z),v(f*.985,1.72+y,z)],n);
        if(!map){surface(lower,m.hullUpper,[v(f*.965,1.36+y,z),v(g*.965,1.36+Y,Z),v(g*.965,1.72+Y,Z),v(f*.965,1.72+y,z)],n.clone().negate());beam(lower,m.darkGreen,v(f*.98,1.73+y,z),v(g*.98,1.73+Y,Z),.09,.05);}
      }
      for(const d of [-1,1]){
        for(let i=1;i<run.length;i++)both(s,d*run[i-1],d*run[i],foot,top);
        for(const [a,b] of [[1.02,3],[3,4.7],[4.7,6.3]]){both(s,d*a,d*b,foot,sill);both(s,d*a,d*b,head,top);}
        for(let i=1;i<curve.length;i++){const [a,y]=curve[i-1],[b,Y]=curve[i];both(s,d*a,d*b,foot,y,foot,Y);both(s,d*a,d*b,head,top);if(!map)beam(upper,m.railWhite,at(s,d*a,y,.01),at(s,d*b,Y,.01),.05,.05);}
        const band=[0,1.02,3,4.7,6.3,...run];for(let i=1;i<band.length;i++){wall(upper,m.hullUpper,s,d*band[i-1],d*band[i],3.31,foot,3.31,foot,.012);if(!map)beam(upper,m.darkGreen,at(s,d*band[i-1],3.31),at(s,d*band[i],3.31),.08,.06);}
        for(const [a,b] of W){
          const z=d*a,Z=d*b,l=4.43,h=5.25,cut=[a,...run.filter(q=>q>a&&q<b),b];for(let i=1;i<cut.length;i++)wall(upper,m.pane,s,d*cut[i-1],d*cut[i],l,h,l,h,.014);if(map)continue;
          for(const y of [l,h])beam(upper,m.blackout,at(s,z,y,.012),at(s,Z,y,.012),.05,.05);for(const q of [z,Z])beam(upper,m.blackout,at(s,q,l,.012),at(s,q,h,.012),.05,.05);
        }
        // Green sides of the lower deck: two high panels, a low bay, a middling one; posts between them.
        for(const [a,b,h] of [[8.35,11,2.28],[11,13.07,2.28],[1.84,5.33,2.05]]){const q=[a,(a+b)/2,b];for(let i=1;i<3;i++){const z=d*q[i-1],Z=d*q[i],e=v(s,0,Math.sign(z)*.2);
          for(const [o,k] of [[.988,1],[.968,-1]])surface(lower,m.hullUpper,[v(s*breadth(z)*o,1.7+sheer(z),z),v(s*breadth(Z)*o,1.7+sheer(Z),Z),v(s*breadth(Z)*o,h+lift(Z)*1.1,Z),v(s*breadth(z)*o,h+lift(z)*1.1,z)],e.clone().multiplyScalar(k));}}
        for(const z of [1.84,5.33,8.35,11,13.07,15.75,16.9])beam(lower,m.darkGreen,v(s*breadth(z)*.97,1.6+sheer(z),d*z),v(s*Math.min(breadth(z)*.97,wide(z)),3.34+lift(z),d*z),.11,.12);
        if(map)continue;
        beam(lower,m.darkGreen,v(s*breadth(16.8)*.95,1.8+sheer(16.8),d*16.8),v(s*breadth(15.85)*.95,3.25+lift(15.85),d*15.85),.06,.06,tube);
        for(const z of [3.5,5.05,6.47])beam(upper,m.railWhite,at(s,d*z,sill-.02),at(s,d*z,head+.02),.05,.05);
        beam(upper,m.railWhite,at(s,d*1.1,4.36,.02),at(s,d*7.5,4.36,.02),.035,.035,tube);
        for(const z of [7.05,7.3])beam(upper,m.railWhite,at(s,d*z,4.1,-.06),at(s,d*z,5.4,-.06),.025,.025);for(let j=0;j<5;j++)beam(upper,m.railWhite,at(s,d*7.05,4.3+j*.22,-.06),at(s,d*7.3,4.3+j*.22,-.06),.02,.02);
        // Lifebuoys: eleven under the windows, six along the opening. Four tyres to a side.
        const ring=new T.TorusGeometry(.30,.062,8,20).rotateY(pi/2),tyre=new T.TorusGeometry(.30,.13,8,17).rotateY(pi/2);
        for(const z of [...Array.from({length:11},(_,i)=>8.6+i*.79),...Array.from({length:6},(_,i)=>2.24+i*.762)]){const n=norm(s,d*(z-.1),d*(z+.1));inst(upper,white,rings(ring),at(s,d*z,4.0,.07),v(1,1,1),Math.atan2(-n.z,n.x));}
        for(const z of [2.72,4.68]){const x=s*(breadth(z)+.10);inst(lower,m.blackRubber,rings(tyre),v(x,1.42,d*z),v(1,1,1));beam(lower,m.rope,v(x-s*.12,2.1,d*z),v(x,1.68,d*z),.022,.022,tube);}
        // Name on the bulwark, draught marks at the stem.
        const name=Array.from(letters),slope=z=>(breadth(z+.05)-breadth(z-.05))/.1,ink=(t,z,y,o,w,h,c)=>sign(lower,t,s*(breadth(z)*o+.03),y+sheer(z),z,w,h,{angle:Math.atan2(s,-slope(z)),bg:null,ink:c});
        name.forEach((t,j)=>{if(t!==" ")ink(t,d*15.3-s*(j-(name.length-1)/2)*.15,1.5,.99,.38,.50,"#e0c48c");});
        [["10",.62],["9",.30],["8",.02]].forEach(([t,y])=>ink(t,d*17.2,y-.35,.97,.34,.36,"#eef0ea"));
      }
      // Folding doors, white above and green below, standing proud of the side.
      box(upper,m.cream,s*4.19,4.58,0,.12,2.1,2.04);box(upper,m.zinc,s*4.2,5.66,0,.2,.07,2.16);box(lower,m.hullUpper,s*4.30,2.05,0,.12,1.98,2.5);box(lower,m.darkGreen,s*4.31,3.06,0,.2,.09,2.9);
      if(!map){for(const z of [-.98,-.5,0,.5,.98])box(upper,m.zinc,s*4.255,4.55,z,.03,1.98,.03);for(const z of [-1.15,-.7,-.23,.23,.7,1.15])box(lower,m.darkGreen,s*4.375,2.05,z,.05,1.8,.09);}
    }
    for(const d of [-1,1]){
      // Three windows in the rounded end.
      const end=x=>{const a=Math.abs(x),i=plan.findIndex((q,j)=>j&&q[1]<=a);return d*mix(plan[i-1][0],plan[i][0],(plan[i-1][1]-a)/(plan[i-1][1]-plan[i][1]));},pt=(x,y)=>v(x,y+lift(17.3),end(x)+d*.02);
      for(const [a,b] of [[-.95,-.38],[-.28,.28],[.38,.95]]){const cut=[a,...[-.72,0,.72].filter(x=>x>a&&x<b),b];for(let i=1;i<cut.length;i++)surface(upper,m.pane,[pt(cut[i-1],4.43),pt(cut[i],4.43),pt(cut[i],5.2),pt(cut[i-1],5.2)],v(0,0,d));if(!map){for(const y of [4.43,5.2])beam(upper,m.blackout,pt(a,y),pt(b,y),.05,.05);for(const x of [a,b])beam(upper,m.blackout,pt(x,4.43),pt(x,5.2),.05,.05);}}
      // Lower deck: crew house in cream with tall dark windows, stairs, dark stores behind the high panels, engine casing.
      const z=d*14.15,y=1.38+sheer(14.15);
      box(lower,m.casing,0,(y+3.3+lift(14.15))/2,z,4.5,3.3+lift(14.15)-y,2.2);
      for(const s of [-1,1]){for(const [a,w] of [[-.72,.5],[0,.62],[.72,.5]])box(lower,m.pane,s*2.255,y+1.25,z+a,.03,1.05,w);box(lower,m.pane,s*.55,y+1.25,z+d*1.105,.8,1.05,.03);box(lower,m.pane,s*1.6,y+1.25,z+d*1.105,.8,1.05,.03);}
      box(lower,m.blackout,0,2.5,d*10.9,2.6,1.9,3.6);box(lower,m.casing,0,2.4,d*5.9,3,1.95,2.9);
      if(map)continue;
      for(const s of [-1,1]){
        for(let j=0;j<8;j++)box(lower,m.hullUpper,s*2.35,1.5+j*.23,d*(8.75+j*.25),.9,.05,.26);for(const x of [1.88,2.82])beam(lower,m.hullUpper,v(s*x,1.5,d*8.7),v(s*x,3.2,d*10.6),.05,.14);
        for(const a of [5,6.2])box(lower,m.pane,s*1.515,2.6,d*a,.02,.8,.6);box(lower,m.zinc,s*1.53,1.95,d*5.6,.04,.06,2.6);
        cylinder(lower,m.casing,s*3.1,2.0,d*12,.16,1.1);inst(lower,m.casing,solid,v(s*3.22,2.62,d*12),v(.24,.34,.24),new T.Quaternion().setFromAxisAngle(v(0,0,1),s*1.1));
        inst(lower,m.orange,rings(new T.TorusGeometry(.30,.062,8,20)),v(s*1.08,2.35+sheer(15.3),d*15.33),v(1,1,1));
      }
      // Air plant on the roof.
      box(outfit,m.cream,-.4,5.98+lift(6),d*6.1,1.5,.3,1.9);box(outfit,m.cream,-.3,6.2+lift(6),d*5.4,.8,.5,.8);box(outfit,m.zinc,.5,5.98+lift(9),d*9.2,1.3,.3,1.6);
    }
  }
  function rings(g){const o=g.parameters,key=`${o.radius}:${o.tube}:${g.attributes.position.getX(0).toFixed(3)}`;return (rings.made??={})[key]??=g;}
};
// A boat by itself.
const starferry=({hk,name,letters,star=false,closed=false},detail)=>{
  const root=new window.THREE.Group();root.name="star_ferry_boat";
  const k=kit({root,hk,detail,connected:true,flat:true,spec:{ferry:{length:35.63,breadth:8.57,x:0,z:0,lower:1.38,upper:3.73,name,letters,star,closed}}});
  k.vessels=root;
  vessel(k);k.flush();
  const still=[];root.traverse(o=>{if(o!==root&&o.isGroup&&!o.children.length)still.push(o);});for(const o of still)o.removeFromParent();
  // Night: the saloon lamps.
  root.userData.night=on=>{k.m.coldLamp.emissiveIntensity=on?1.6:.43;if(closed)k.m.pane.emissiveIntensity=on?.5:0;};
  return root;
};
return Object.assign(starferry,{kit,vessel});
})();
