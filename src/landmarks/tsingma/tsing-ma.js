// Metres. Local east runs down the measured bridge centre line toward Tsing Yi.
window.buildTsingMa=(detail="studio")=>{
  const T=window.THREE,map=detail==="map",root=new T.Group();
  const group=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  const bridge=group("tsingma_bridge"),site=group("tsingma_landscape"),lights=group("tsingma_lighting");
  const towers=group("tsingma_towers",bridge),suspension=group("tsingma_suspension",bridge),spans=group("tsingma_spans",bridge);
  const landings=group("tsingma_abutments",bridge),traffic=group("tsingma_scene_traffic"),section=group("tsingma_section");
  const spec=Object.freeze({
    maWan:-688.5,tsingYi:688.5,westEnd:-1183.5,eastEnd:976.5,westPier2:-1044,westPier1:-1120.5,
    width:41,depth:7.6,saddle:206.4,sag:125.18,mainCable:.55,airSlot:3.50,
    supports:[760.5,832.5,904.5,976.5],
    bays:18,sectionLength:36,trackCentres:[-3.67,3.67]
  });
  const {maWan:W,tsingYi:E,saddle,sag}=spec;
  const v=(x,y,z)=>new T.Vector3(x,y,z),up=v(0,1,0),pi=Math.PI,tau=2*pi;
  const clamp=T.MathUtils.clamp,mix=T.MathUtils.lerp;
  const keyframes=[[-1630,50.4],[-1183.5,59.1],[-1044,62.5],[-688.5,69.05],[-300,74.62],
    [0,75.76],[340,74.89],[688.5,71.82],[976.5,69.80],[1230,64.03],[1590,56.16]];
  function upper(x){
    for(let i=1;i<keyframes.length;i++){
      const [a,h]=keyframes[i-1],[b,H]=keyframes[i];
      if(x<=b){
        const prev=keyframes[Math.max(0,i-2)],next=keyframes[Math.min(keyframes.length-1,i+1)];
        const l=(H-prev[1])/(b-prev[0]),r=(next[1]-h)/(next[0]-a),t=clamp((x-a)/(b-a),0,1);
        return mix(h,H,t*t*(3-2*t))+(b-a)*t*(1-t)*(l*(1-t)-r*t);
      }
    }
    return keyframes.at(-1)[1];
  }
  function cableY(x){
    if(x<W){
      const t=(W-x)/(W-spec.westEnd+11.2);
      return saddle-199.7*t+19.4*t*t;
    }
    if(x>E){
      const t=(x-E)/(spec.eastEnd-E+13.8);
      return saddle-163.1*t+4.0*t*t;
    }
    return saddle-sag+sag*(x/E)**2;
  }
  function cableZ(x){
    if(x<W)return 18.0+7.3*((W-x)/(W-spec.westEnd+11.2))**1.53;
    if(x>E)return 18.0+13.7*((x-E)/(spec.eastEnd-E+13.8))**1.53;
    return 18.0+.28*(1-(x/E)**2);
  }
  const cube=new T.BoxGeometry(1,1,1),cylGeo=new T.CylinderGeometry(1,1,1,map?7:14);
  const orb=new T.IcosahedronGeometry(1,0),temp=new T.Object3D(),batches=new Map(),surfaces=new Map(),labelMaps=new Map();
  function random(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};}
  function texture(w,h,paint,repeat=true){
    const c=document.createElement("canvas");c.width=w;c.height=h;paint(c.getContext("2d"),w,h);
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=map?2:8;
    if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping;
    return t;
  }
  const mat=(color,roughness=.78,opt={})=>new T.MeshStandardMaterial({color,roughness,...opt});
  function grain(base,shades,seed,dim=1,runs=0){
    return texture(320,320,(g,w,h)=>{
      const r=random(seed);g.fillStyle=base;g.fillRect(0,0,w,h);
      for(let i=0;i<15500;i++){
        const x=r()*w,y=r()*h,d=(.35+r()*2.42)*dim;
        g.fillStyle=shades[i%shades.length];g.fillRect(x,y,d*.54,d*(.67+r()));
      }
      for(let i=0;i<runs;i++){
        const x=r()*w,y=r()*h,d=.57+r()*2.12,L=7+r()**.75*95,fade=g.createLinearGradient(0,y,0,y+L);
        fade.addColorStop(0,"#3e3d3044");fade.addColorStop(1,"#49443800");g.fillStyle=fade;g.fillRect(x,y,d,L);
      }
    });
  }
  const stone=grain("#bebeb3",["#f0ecd772","#6b685e64","#8d887883","#d9d4bc6c"],307,1.55,105);
  const asphalt=grain("#8f8c83",["#d5cdb24d","#31333068","#66635a51","#c3c3ab61"],963,1.51);
  const rock=grain("#a49b84",["#3a3f345e","#e1d6ba83","#7171607e","#d6c3a356"],92,1.45,35);
  const steel=texture(256,256,(g,w,h)=>{
    const r=random(51),a=g.createLinearGradient(0,0,0,h);
    for(const [t,c] of [[0,"#b6bbad"],[.32,"#c4c8be"],[.71,"#a4a99f"],[1,"#b6bbad"]])a.addColorStop(t,c);
    g.fillStyle=a;g.fillRect(0,0,w,h);
    for(let i=0;i<3500;i++){
      g.fillStyle=i%2?"#4f575126":"#eee8d72d";g.fillRect(r()*w,r()*h,.25+r()*28,.3+r()*.62);
    }
  });
  const mx=(map,bumpScale=.027)=>({map,bumpMap:map,bumpScale});
  const m={
    concrete:mat("#d3d2c8",.93,mx(stone,.024)), cab:mat("#dbd6c5",.88,mx(stone,.057)), foot:mat("#a9aaa0",.88,mx(stone,.041)),
    seam:mat("#7c7f73",.94), exposed:mat("#9e9e85",.88,mx(rock,.074)), riprap:mat("#b2a389",.94,mx(rock,.05)),
    truss:mat("#748782",.64,{metalness:.36}), web:mat("#5a6f6c",.68,{metalness:.32}),
    fairing:mat("#a5b0aa",.48,{metalness:.42,...mx(steel,.018)}), fairingLow:mat("#83928d",.61,{metalness:.35,...mx(steel,.025)}),
    galvanized:mat("#a1a9a2",.53,{metalness:.46}), iron:mat("#4d5a59",.64,{metalness:.35}),
    bearing:mat("#444f4a",.77), cable:mat("#778784",.61,{metalness:.24}), hanger:mat("#899891",.61,{metalness:.32}),
    cowl:mat("#5b6d68",.62,{metalness:.33}), dark:mat("#303b3b",.78),
    road:mat("#888a82",.96,mx(asphalt,.046)), lowerRoad:mat("#969182",.86,mx(asphalt,.039)),
    gutter:mat("#6d736c",.94,mx(stone,.018)), steelDeck:mat("#8b9387",.73,{metalness:.31,...mx(steel,.022)}),
    stripe:mat("#e5e5d4",.87), yellow:mat("#cda250",.88), red:mat("#a44937",.82),
    cladding:mat("#c2c9c1",.86,mx(stone,.031)), warning:mat("#a84d3e",.72),
    glass:mat("#50656b",.25,{metalness:.4}), blueGlass:mat("#647d87",.33,{metalness:.37}),
    lamp:mat("#fff1d4",.44,{emissive:"#ffe09b",emissiveIntensity:.8}),
    guide:mat("#fbe6aa",.45,{emissive:"#ffd589",emissiveIntensity:1.91}),
    blueLamp:mat("#a0c7df",.43,{emissive:"#3b97d0",emissiveIntensity:1.22}),
    redLamp:mat("#c7654d",.46,{emissive:"#ed3727",emissiveIntensity:1.66}),
    flange:mat("#798b86",.66,{metalness:.48}),
    grass:mat("#768556",.98,mx(rock,.047)), bark:mat("#686451",.92),
    ground:mat("#efede0",.98,{vertexColors:true,...mx(rock,.047)}), plainGround:mat("#efede0",.98,{vertexColors:true})
  };
  const leaves=["#36523e","#506849","#67824f","#586c48","#728251","#81925a"].map(x=>mat(x,.97));
  function inst(p,material,g,pos,scale,rot=0){
    const key=`${p.id}:${material.id}:${g.id}`;
    if(!batches.has(key))batches.set(key,{p,material,g,items:[]});
    temp.position.copy(pos);temp.scale.copy(scale);
    if(typeof rot==="number")temp.rotation.set(0,rot,0);else temp.quaternion.copy(rot);
    temp.updateMatrix();batches.get(key).items.push(temp.matrix.clone());
  }
  function box(p,m,x,y,z,w,h,d,rot=0){
    if(Math.min(w,h,d)>.0005)inst(p,m,cube,v(x,y,z),v(w,h,d),rot);
  }
  function beam(p,m,a,b,h,d=h,g=cube){
    const delta=b.clone().sub(a),length=delta.length();
    if(length>.001)inst(p,m,g,a.clone().lerp(b,.5),v(h,length,d),new T.Quaternion().setFromUnitVectors(up,delta.divideScalar(length)));
  }
  function cyl(p,m,x,y,z,r,h){inst(p,m,cylGeo,v(x,y,z),v(r,h,r));}
  function mesh(p,m,g,cast=true){
    const o=new T.Mesh(g,m);o.castShadow=!map&&cast&&!m.transparent;o.receiveShadow=!map;p.add(o);return o;
  }
  function face(p,m,ps,uv=null,flip=false){
    const key=`${p.id}:${m.id}`;
    if(!surfaces.has(key))surfaces.set(key,{p,m,xyz:[],uv:[]});
    const r=surfaces.get(key),order=ps.length===3?[0,1,2]:[0,1,2,0,2,3];
    if(flip)order.reverse();
    for(const i of order){
      const q=ps[i];r.xyz.push(q.x,q.y,q.z);r.uv.push(...(uv?.[i]??[q.x*.15+q.z*.17,q.y*.18-q.z*.19]));
    }
  }
  function shape(p,m,poly,y){
    const loops=poly.map(([x,z])=>new T.Vector2(x,-z));
    for(const t of T.ShapeUtils.triangulateShape(loops,[])){
      const points=t.map(j=>v(poly[j][0],y,poly[j][1]));
      face(p,m,points,points.map(a=>[a.x*.22,a.z*.22]),points[1].clone().sub(points[0]).cross(points[2].clone().sub(points[0])).y<0);
    }
  }
  function slab(p,top,side,poly,y0,y1){
    shape(p,top,poly,y1);
    for(let i=0;i<poly.length;i++){
      const [x,z]=poly[i],[X,Z]=poly[(i+1)%poly.length];
      face(p,side,[v(x,y0,z),v(x,y1,z),v(X,y1,Z),v(X,y0,Z)]);
    }
  }
  function label(p,x,y,z,w,h,content,{rotate=0,bg="#284e42",ink="#e9edd8",size=.64}={}){
    if(map)return;
    const lines=Array.isArray(content)?content:[content],id=JSON.stringify([lines,w/h,bg,ink,size]);
    if(!labelMaps.has(id)){
      const cw=512,ch=Math.round(clamp(512*h/w,64,500));
      labelMaps.set(id,texture(cw,ch,(g,W,H)=>{
        if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H);}
        g.fillStyle=ink;g.textBaseline="middle";g.textAlign="center";
        g.font=`650 ${Math.floor(H*size/lines.length)}px "PingFang TC", Arial, sans-serif`;
        lines.forEach((s,i)=>g.fillText(s,W*.5,H*(i+.53)/lines.length,W*.94));
      },false));
    }
    const sign=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:labelMaps.get(id),transparent:!bg,depthWrite:!!bg,polygonOffset:true,polygonOffsetFactor:-2}));
    sign.position.set(x,y,z);sign.rotation.y=rotate;p.add(sign);
  }
  function lamp(p,x,y,z,power,dist,color){
    if(map)return;
    const n=new T.PointLight(color,power,dist,2);n.position.set(x,y,z);p.add(n);
  }
  class Profile extends T.Curve {
    constructor(a,b,s){super();this.a=a;this.b=b;this.s=s;}
    getPoint(t,out=new T.Vector3()){
      const x=mix(this.a,this.b,t);return out.set(x,cableY(x),this.s*cableZ(x));
    }
  }
  const leftCancel=spec.westEnd-11.2,rightCancel=spec.eastEnd+13.8,hangerXs=[];
  for(let i=-38;i<38;i++)hangerXs.push((i+.5)*spec.bays);
  const westHangers=[];
  for(let k=1;k<=19;k++)westHangers.push(W-k*18);
  for(const s of [-1,1]){
    for(const [a,b] of [[leftCancel,W],[W,E],[E,rightCancel]]){
      const path=new Profile(a,b,s);
      mesh(suspension,m.cable,new T.TubeGeometry(path,Math.ceil((b-a)/(map?13:6.0)),map?.68:spec.mainCable,map?7:13,false));
    }
    for(const x of [...hangerXs,...westHangers]){
      const top=cableY(x),z=s*cableZ(x),floor=upper(x);
      if(top<floor+.89)continue;
      const d=cableY(x+1)-cableY(x-1);
      beam(suspension,m.flange,v(x-.36,top-d*.18,z),v(x+.36,top+d*.18,z),.639,.639,cylGeo);
      for(const a of map?[0]:[-.23,.23]){
        beam(suspension,m.hanger,v(x+a,top-.37,z),v(x+a,floor-2.59,s*18.42),map?.19:.076,map?.19:.076,cylGeo);
        if(!map){
          beam(suspension,m.galvanized,v(x+a,top-.63,z),v(x+a,top-1.41,z),.108,.108,cylGeo);
          box(suspension,m.flange,x+a,floor-2.44,s*18.35,.24,.63,.38);
        }
      }
    }
    if(!map){
      for(const [a,b] of [[leftCancel,W],[W,E],[E,rightCancel]]){
        const count=Math.ceil((b-a)/18);
        for(let i=1;i<count;i++){
          const x=mix(a,b,i/count);
          box(lights,m.guide,x,cableY(x)+.64,s*cableZ(x),.39,.23,.32);
        }
      }
    }
  }
  function tapered(p,m,x,z,knots,{segments=10}={}){
    function loop([y,dx,dz,shift=0]){
      const cx=x,cz=z+shift,a=dx/2,b=dz/2;
      return Array.from({length:segments},(_,i)=>{
        const t=tau*i/segments,s=Math.cos(t),c=Math.sin(t);
        const power=.53;
        return v(cx+a*Math.sign(s)*Math.abs(s)**power,y,cz+b*Math.sign(c)*Math.abs(c)**power);
      });
    }
    for(let l=1;l<knots.length;l++){
      const prev=loop(knots[l-1]),now=loop(knots[l]);
      for(let i=0;i<segments;i++){
        const n=(i+1)%segments;
        face(p,m,[prev[i],now[i],now[n],prev[n]],
          [[prev[i].x*.28+prev[i].z*.3,prev[i].y*.25],[now[i].x*.28+now[i].z*.3,now[i].y*.25],
           [now[n].x*.28+now[n].z*.3,now[n].y*.25],[prev[n].x*.28+prev[n].z*.3,prev[n].y*.25]]);
      }
      if(l===knots.length-1)for(let i=1;i<segments-1;i++)face(p,m,[now[0],now[i+1],now[i]]);
    }
  }
  function portal(p,x,bot,top,span,th,haunch){
    const z=span*.5,r=haunch;
    const line=[[-z,top],[z,top],[z,bot-r],[z-.55*r,bot-.40*r],[z-r,bot],
      [-z+r,bot],[-z+.55*r,bot-.40*r],[-z,bot-r]];
    const verts=line.map(([y,v])=>new T.Vector2(y,v));
    for(const tri of T.ShapeUtils.triangulateShape(verts,[])){
      for(const s of [-1,1]){
        const a=tri.map(i=>v(x+s*th/2,line[i][1],line[i][0]));
        const normal=a[1].clone().sub(a[0]).cross(a[2].clone().sub(a[0]));
        face(p,m.concrete,a,null,normal.x*s<0);
      }
    }
    for(let i=0;i<line.length;i++){
      const [a,b]=line[i],[c,d]=line[(i+1)%line.length];
      face(p,m.concrete,[v(x-th/2,b,a),v(x-th/2,d,c),v(x+th/2,d,c),v(x+th/2,b,a)]);
    }
    if(!map){
      box(p,m.seam,x,bot+.13,0,th+.058,.089,span-2*r);
      for(const z of [-span*.42,span*.42]){
        box(p,m.seam,x+th*.501,bot+(top-bot)*.48,z,.035,.072,.13);
      }
      for(const z of [-span*.48,span*.48]){
        box(p,m.cab,x,top-.041,z,th+.083,.085,.48);
      }
    }
  }
  for(const [index,x] of [W,E].entries()){
    const p=group(index===0?"tsingma_ma_wan_tower":"tsingma_tsing_yi_tower",towers),base=index===0?3.55:6.05;
    const sill=upper(x)-8.18;
    for(const s of [-1,1]){
      const z=s*20;
      const stages=[[base,18.0,6.19,0],[18.9,16.79,6.04,-s*.17],[56,14.3,5.91,-s*.51],
        [83,12.7,5.81,-s*.77],[107,11.8,5.74,-s*1.04],[153,10.28,5.57,-s*1.54],[200.98,9.02,5.50,-s*2]];
      box(p,m.foot,x,base-.73,z,23.85,2.41,10.19);
      box(p,m.cab,x,base+.25,z,18.48,1.02,6.78);
      tapered(p,m.concrete,x,z,stages,{segments:map?12:24});
      const crown=group("tsingma_saddle_cover",p);
      tapered(crown,m.cowl,x,s*18,[[200.43,10.72,6.83],[203.24,11.1,6.90],[205.09,10.73,6.79],[206.64,9.50,6.41],[207.85,7.97,6.00],[208.85,5.99,5.40],[209.52,4.03,4.37],[209.79,2.45,3.19]],{segments:map?12:24});
      box(crown,m.flange,x,201.24,s*18,11.01,.83,6.98);
      for(const end of [-1,1]){
        const zo=s*18;
        const start=x+end*5.01,stop=x+end*7.22;
        beam(crown,m.cowl,v(start,cableY(start),zo),v(stop,cableY(stop),s*cableZ(stop)),.71,.71,cylGeo);
        if(!map)for(let i=0;i<3;i++){
          const A=x+end*(7.29+i*.61),B=x+end*(7.47+i*.61);
          beam(crown,m.flange,v(A,cableY(A),s*cableZ(A)),v(B,cableY(B),s*cableZ(B)),.604,.604,cylGeo);
        }
      }
      if(!map){
        const sea=x<0?"馬灣橋塔":"青衣橋塔";
        label(p,x,base+7.4,s*23.21,5.82,.53,sea,{rotate:s<0?pi:0,bg:null,ink:"#6c7469"});
        box(p,m.dark,x+.41,base+1.31,s*23.12,1.06,2.34,.13);
        box(p,m.galvanized,x+.42,base+1.27,s*23.19,.96,2.14,.059);
        for(const [y,w] of [[53.2,15.18],[104.0,11.96],[151.9,10.4],[192,9.24]]){
          const zz=s*(20-2*y/201);
          box(p,m.seam,x+w*.476,y,zz,.09,1.61,.574);
          box(p,m.galvanized,x+w*.480,y-.06,zz+.029,.10,1.41,.449);
          box(p,m.concrete,x+w*.45,y+1.15,zz-.03,.80,.198,.632);
        }
        for(let y=18.4;y<200;y+=4.28){
          const dz=19.96-2*y/201,dummy=18-9*y/201;
          box(p,m.seam,x,y,s*(dz+2.958-y*.00112),dummy*.71,.032,.035);
        }
        box(lights,m.redLamp,x,210.32,s*18,.459,.265,.507);
        lamp(lights,x-5.3,base+4.55,s*24.8,8500,104,"#477cff");
        lamp(lights,x+4.5,113,s*24.0,3100,52,"#ffab72");
        lamp(lights,x+4.6,191,s*21.5,2100,39,"#a1bdff");
      }
    }
    for(const [y,top,z,th,r] of [[sill-11.4,sill,38.8,11.93,2.58],[98.1,108.42,37.27,8.62,2.17],
      [146.6,154.76,36.78,7.58,1.81],[187.3,195.18,36.24,7.98,1.56]]){
      portal(p,x,y,top,z,th,r);
    }
    for(const s of [-1,1])for(const a of [-1,1]){
      box(p,m.bearing,x+a*2.21,sill+.43,s*12.42,2.19,.819,1.92);
      box(p,m.flange,x+a*2.21,sill+.90,s*12.42,2.30,.170,2.20);
    }
  }

  const kit={T,map,root,group,bridge,site,spans,landings,traffic,lights,section,spec,upper,cableY,
    m,leaves,mat,texture,random,box,beam,face,shape,slab,mesh,label,lamp,v,inst,cyl,cylGeo,cube,orb,clamp,mix,pi,tau};
  const views=window.buildTsingMaDeck(kit);
  if(!map)window.buildTsingMaShore(kit);
  for(const {p,material,g,items} of batches.values()){
    const o=new T.InstancedMesh(g,material,items.length);
    items.forEach((a,i)=>o.setMatrixAt(i,a));
    o.castShadow=!map&&!material.transparent;o.receiveShadow=!map;p.add(o);
  }
  for(const {p,m,xyz,uv} of surfaces.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(xyz,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();mesh(p,m,g);
  }
  if(!map){
    const points=[],colors=[],sizes=[];
    function glow(x,y,z,color,size){
      const c=new T.Color(color);
      points.push(x,y,z);colors.push(c.r,c.g,c.b);sizes.push(size);
    }
    for(const s of [-1,1]){
      for(const [a,b] of [[leftCancel,W],[W,E],[E,rightCancel]]){
        const n=Math.ceil((b-a)/18);
        for(let j=1;j<n;j++){
          const x=mix(a,b,j/n);
          glow(x,cableY(x)+.69,s*cableZ(x),"#ffedbd",4.65);
        }
      }
      for(let x=spec.westEnd+17;x<spec.eastEnd;x+=13.8)
        glow(x,upper(x)-.78,s*20.06,"#ffd695",4.57);
      for(let x=spec.westEnd+3;x<spec.eastEnd;x+=36)
        glow(x,upper(x)+9.85,s*2.6,"#ffca7e",4.39);
      for(const x of [W,E])glow(x,208.1,s*18,"#d7e6ff",8.2);
    }
    const g=new T.BufferGeometry();
    for(const [key,values,n] of [["position",points,3],["color",colors,3],["aSize",sizes,1]])
      g.setAttribute(key,new T.Float32BufferAttribute(values,n));
    const glowMat=new T.ShaderMaterial({
      vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:`
        attribute float aSize;
        varying vec3 tint;
        void main(){
          tint=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
          gl_PointSize=aSize;
        }`,
      fragmentShader:`
        varying vec3 tint;
        void main(){
          float d=length((gl_PointCoord-.5)*2.0);
          float alpha=(exp(-d*d*11.0)*.98+(1.0-smoothstep(.05,.91,d))*.29)*.82;
          gl_FragColor=vec4(tint,alpha);
          #include <colorspace_fragment>
        }`
    });
    lights.add(new T.Points(g,glowMat));
  }
  const sun=[.87,1.03,.79],shade=[.64,.56,.54],dark=[.21,.13,.29],cool=[.80,.92,.88];
  root.userData.tsingMa={...spec,hangers:hangerXs,westHangers,upper,cableY};
  root.userData.detailViews={
    orbit:{target:[-36,60,0],theta:.235,phi:1.27,span:1050,frameWidth:2370,lightScale:sun,distanceScale:3100,
      mobile:{theta:.31,phi:1.10,span:1355,frameWidth:2295}},
    elevation:{target:[-96,86,0],theta:.00,phi:1.535,span:535,frameWidth:2320,lightScale:sun,distanceScale:3100,
      mobile:{target:[-91,95,0],span:680,frameWidth:2260}},
    mawan:{target:[-692,70,-3],theta:-.69,phi:1.14,span:274,frameWidth:365,lightScale:sun,distanceScale:1200,
      mobile:{span:356,frameWidth:305,theta:-.65}},
    tsingyi:{target:[838,74,-37],theta:.62,phi:.91,span:495,frameWidth:638,lightScale:sun,distanceScale:1450,
      mobile:{span:573,frameWidth:510}},
    tower:{target:[-688.4,115,0],theta:.95,phi:1.53,distance:232,fieldOfView:59,far:4500,lightScale:sun,
      mobile:{distance:255,fieldOfView:62}},
    saddle:{target:[-688.5,196.3,2.8],theta:.705,phi:1.32,distance:55,fieldOfView:59,far:4500,lightScale:cool,
      mobile:{distance:64,fieldOfView:64}},
    road:{target:[588,93,0],theta:-1.587,phi:1.664,distance:116,fieldOfView:56,far:4300,lightScale:sun,
      mobile:{target:[590,90,0],distance:123,fieldOfView:64}},
    under:{target:[-686,77,0],theta:1.10,phi:1.91,distance:172,fieldOfView:67,far:4800,lightScale:sun,
      mobile:{target:[-690,81,-.4],distance:196,theta:1.07,fieldOfView:60}},
    rail:{target:[127,72.15,8.7],theta:-1.70,phi:1.62,distance:22.5,fieldOfView:60,far:2600,lightScale:shade,
      mobile:{fieldOfView:68}},
    section:{target:[.2,5.06,0],theta:-.82,phi:1.09,span:38,frameWidth:55,lightScale:sun,
      mobile:{span:52,frameWidth:58}},
    night:{target:[65,63,1],theta:.63,phi:1.22,span:884,frameWidth:2120,lightScale:dark,distanceScale:2800,exposure:1.13,
      mobile:{span:1150,frameWidth:2200,theta:.57}}
  };
  root.userData.setPreviewView=id=>{
    const slice=id==="section";
    bridge.visible=!slice;site.visible=!slice;traffic.visible=!slice;section.visible=slice;
    lights.visible=id==="night";
    views?.setPreviewView(id);
    for(const o of site.children)if(o.userData?.setNight)o.userData.setNight(id==="night");
  };
  section.visible=false;lights.visible=false;
  return root;
};
