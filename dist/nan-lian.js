// Diamond Hill, in metres. X is east and Z is south.
window.buildNanLianGarden=(detail="studio")=>{
  const plan=window.NAN_LIAN_PLAN,T=window.THREE,map=detail==="map",root=new T.Group();
  const group=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  const grounds=group("nan_lian_grounds"),architecture=group("nan_lian_architecture"),trees=group("nan_lian_planting");
  const lights=group("nan_lian_night_lights"),context=group("nan_lian_street_context");
  const pi=Math.PI,tau=pi*2,clamp=T.MathUtils.clamp,mix=T.MathUtils.lerp,smooth=T.MathUtils.smoothstep;
  const v=(x,y,z)=>new T.Vector3(x,y,z),unit=v(0,1,0);
  const cube=new T.BoxGeometry(1,1,1),pole=new T.CylinderGeometry(1,1,1,map?7:11),faceted=new T.IcosahedronGeometry(1,0);
  const temp=new T.Object3D(),batches=new Map(),surfaces=new Map();
  const random=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  function texture(w,h,draw,tile=true){
    const c=document.createElement("canvas");
    c.width=w;c.height=h;draw(c.getContext("2d"),w,h);
    const x=new T.CanvasTexture(c);
    x.colorSpace=T.SRGBColorSpace;x.anisotropy=map?2:8;
    if(tile)x.wrapS=x.wrapT=T.RepeatWrapping;
    return x;
  }
  function material(color,roughness=.8,other={}){
    return new T.MeshStandardMaterial({color,roughness,...other});
  }
  function grain(base,palette,seed,mode){
    return texture(384,384,(g,W,H)=>{
      const r=random(seed);
      g.fillStyle=base;g.fillRect(0,0,W,H);
      for(let i=0;i<15600;i++){
        const x=r()*W,y=r()*H,w=.3+r()*3,h=.4+r()*3.4;
        g.fillStyle=palette[i%palette.length];
        g.fillRect(x,y,mode==="wood"?w*.62:w,mode==="wood"?1+(r()**2)*79:h);
      }
      if(mode==="stone"){
        for(let i=0;i<620;i++){
          const x=r()*W,y=r()*H;
          g.fillStyle=palette[i%palette.length];g.fillRect(x,y,.35+r()*.8,.45+r()*2);
        }
      }
    });
  }
  function paving(){
    return texture(512,512,(g,W,H)=>{
      const r=random(632),w=64,h=32;
      g.fillStyle="#a78f7c";g.fillRect(0,0,W,H);
      for(let j=0;j<H/h;j++){
        for(let i=-1;i<=W/w;i++){
          const x=i*w+(j%2)*w*.5,y=j*h,shade=165+r()*34;
          g.fillStyle=`rgb(${shade},${shade*.79},${shade*.68})`;
          g.fillRect(x+1.2,y+1.2,w-2.35,h-2.35);
          g.fillStyle="#e8d4b54e";g.fillRect(x+2,y+2,w-4,1);
        }
      }
      for(let i=0;i<8800;i++){
        g.fillStyle=i%2?"#eee0bb41":"#75625123";g.fillRect(r()*W,r()*H,1+r()*2.7,1+r()*2.5);
      }
    });
  }
  const stone=grain("#c1bcaa",["#a29e92a3","#f2eadaad","#89867c6b","#cccbbaa1"],51,"stone");
  const wood=grain("#b49073",["#eac6a353","#44322450","#6b503276","#a17d5d6e","#e1c8aa50"],779,"wood");
  const tile=grain("#a2a4a1",["#ccc7b56c","#5c606345","#7c817457","#c4bdad51"],415);
  const soil=grain("#aaa489",["#7169577b","#c5bb9777","#a0997d58","#c3be9872"],602);
  const b=(map,bumpScale)=>({map,bumpMap:map,bumpScale});
  const m={
    granite:material("#c1bdb0",.93,b(stone,.058)),pale:material("#e2dcca",.9,b(stone,.033)),
    stoneDark:material("#8f9080",.94,b(stone,.050)),rock:material("#bcaf90",.92,b(stone,.093)),rockGrey:material("#9b9d90",.92,b(stone,.089)),
    rockRed:material("#9d674e",.96,b(soil,.072)),gravel:material("#dad3bb",.98,b(soil,.063)),curb:material("#999786",.89,b(stone,.028)),
    timber:material("#ae7657",.79,b(wood,.027)),timberDark:material("#745843",.83,b(wood,.031)),timberLite:material("#d29861",.76,b(wood,.017)),
    bark:material("#67644d",.96,b(wood,.083)),barkLite:material("#827962",.96,b(wood,.068)),
    red:material("#c83c2a",.66,{bumpMap:wood,bumpScale:.015}),redTrim:material("#d9442d",.61,{bumpMap:wood,bumpScale:.011}),redShade:material("#8b3b2b",.80,b(wood,.017)),
    gold:material("#eaba52",.42,{metalness:.21}),brightGold:material("#f7ce73",.37,{metalness:.27}),
    darkGold:material("#ae7335",.56,{metalness:.21}),copper:material("#55524b",.53,{metalness:.37}),
    tile:material("#7c8079",.89,b(tile,.034)),tileCap:material("#8d8e87",.88,b(tile,.027)),tileDeep:material("#535955",.89,b(tile,.037)),
    thatch:material("#9b8562",.96,b(wood,.088)),shingle:material("#827964",.98,b(wood,.069)),
    plaster:material("#d4c8af",.97,b(stone,.030)),glass:material("#6e7d6c",.49,{metalness:.18}),
    shadow:material("#343e34",.95),path:material("#dac2aa",.94,b(paving(),.026)),deck:material("#a8906e",.90,b(wood,.028)),
    ground:material("#e4dfd2",.97,{vertexColors:true,...b(soil,.053)}),
    water:material("#365956",.21,{metalness:.29}),waterShallow:material("#5b7162",.84,b(stone,.034)),
    leaf:material("#647f49",.89,{side:T.DoubleSide}),leafLight:material("#87994e",.86,{side:T.DoubleSide}),
    pink:material("#c77b8e",.87),lightPink:material("#ddb0ab",.90),cream:material("#d6c27e",.91),
    lantern:material("#fff4cf",.61,{emissive:"#ffd393",emissiveIntensity:.34}),
    lamp:material("#fff2ba",.36,{emissive:"#ffbc68",emissiveIntensity:1.18})
  };
  const leafDetail=grain("#d5d8b8",["#777f6c8c","#c0c3a988","#e4e1bb85","#5a6a536d","#f0e6c37a"],253,"stone");
  const leafPalette=["#44694a","#5e794c","#3c624b","#507748","#708950","#4c7149","#7d9256","#5b7040"]
    .map(c=>material(c,.94,{map:leafDetail,bumpMap:leafDetail,bumpScale:.038}));
  const depositTogether=new Set(["","nan_lian_pruned_pine","nan_lian_chinese_banyan","nan_lian_deciduous_tree"]);
  function inst(p,m,g,at,scale,rot=0){
    // Batch repeated brackets and tree components in the parent frame.
    const parent=depositTogether.has(p.name)&&p.parent?p.parent:p;
    const key=`${parent.id}:${m.id}:${g.id}`;
    if(!batches.has(key))batches.set(key,{p:parent,m,g,matrices:[]});
    temp.position.copy(at);temp.scale.copy(scale);
    if(typeof rot==="number")temp.rotation.set(0,rot,0);else temp.quaternion.copy(rot);
    temp.updateMatrix();
    const matrix=temp.matrix.clone();
    if(parent!==p){p.updateMatrix();matrix.premultiply(p.matrix);}
    batches.get(key).matrices.push(matrix);
  }
  function box(p,m,x,y,z,w,h,d,rot=0){
    if(Math.min(w,h,d)>.0005)inst(p,m,cube,v(x,y,z),v(w,h,d),rot);
  }
  function column(p,m,x,y,z,r,h){
    inst(p,m,pole,v(x,y,z),v(r,h,r));
  }
  function beam(p,m,a,b,w,d=w,g=cube){
    const span=b.clone().sub(a),len=span.length();
    if(len<.0005)return;
    inst(p,m,g,a.clone().lerp(b,.5),v(w,len,d),new T.Quaternion().setFromUnitVectors(unit,span.multiplyScalar(1/len)));
  }
  function skin(p,m,points,uv=null,up=null){
    let key=`${p.id}:${m.id}`;
    if(!surfaces.has(key))surfaces.set(key,{p,m,vertices:[],uvs:[]});
    const s=surfaces.get(key),ix=points.length===3?[0,1,2]:[0,1,2,0,2,3];
    const n=points[1].clone().sub(points[0]).cross(points[2].clone().sub(points[0]));
    if(up&&n.dot(up)<0)ix.reverse();
    for(const i of ix){
      const a=points[i];s.vertices.push(a.x,a.y,a.z);
      s.uvs.push(...(uv?.[i]??[a.x*.35+a.z*.18,a.y*.44+a.z*.35]));
    }
  }
  function mesh(p,m,g,cast=true){
    const o=new T.Mesh(g,m);
    o.castShadow=cast&&!map&&!m.transparent;o.receiveShadow=!map;
    p.add(o);return o;
  }
  function polygonGeometry(poly,Y,holes=[],u=.75){
    const C=poly.map(([x,z])=>new T.Vector2(x,z)),H=holes.map(h=>h.map(([x,z])=>new T.Vector2(x,z)));
    const coordinates=[...C,...H.flat()];
    const p=[],uv=[];
    for(const tri of T.ShapeUtils.triangulateShape(C,H)){
      const a=coordinates[tri[0]],b=coordinates[tri[1]],c=coordinates[tri[2]];
      if((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)>0)tri.reverse();
      for(const i of tri){
        const {x,y:z}=coordinates[i];p.push(x,typeof Y==="number"?Y:Y(x,z),z);uv.push(x*u,z*u);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();return g;
  }
  function pointIn(x,z,points){
    let inside=false;
    for(let i=0,j=points.length-1;i<points.length;j=i++){
      const [ax,az]=points[i],[bx,bz]=points[j];
      if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)inside=!inside;
    }
    return inside;
  }
  function distance(x,z,poly,closed=true){
    let result=Infinity;
    for(let i=0;i<poly.length-(closed?0:1);i++){
      const a=poly[i],b=poly[(i+1)%poly.length],d=b[0]-a[0],e=b[1]-a[1],den=d*d+e*e;
      const s=den?clamp(((x-a[0])*d+(z-a[1])*e)/den,0,1):0;
      result=Math.min(result,(x-a[0]-s*d)**2+(z-a[1]-s*e)**2);
    }
    return Math.sqrt(result);
  }
  function local(name,parent,x,y,z,rot=0){
    const p=group(name,parent);p.position.set(x,y,z);p.rotation.y=rot;return p;
  }
  const signs=new Map();
  function sign(p,text,width,height,x,y,z,options={}){
    if(map)return;
    const {ink="#edd4a4",base="#674836",angle=0,vertical=false}=options;
    const key=[text,ink,base,vertical].join("|");
    if(!signs.has(key)){
      const tex=texture(vertical?164:480,vertical?512:174,(g,w,h)=>{
        g.fillStyle=base;g.fillRect(0,0,w,h);
        g.strokeStyle=ink;g.globalAlpha=.48;g.lineWidth=4;g.strokeRect(11,11,w-22,h-22);g.globalAlpha=1;
        g.fillStyle=ink;g.textAlign="center";g.textBaseline="middle";
        const line=Array.from(text);
        g.font=vertical?"bold 78px 'STKaiti','KaiTi','Songti TC',serif":"600 72px 'STKaiti','KaiTi','Songti TC',serif";
        if(vertical)line.forEach((a,i)=>g.fillText(a,w/2,((i+.59)/line.length)*h));
        else g.fillText(text,w*.5,h*.53,w-23);
      },false);
      signs.set(key,new T.MeshBasicMaterial({map:tex}));
    }
    const o=mesh(p,signs.get(key),new T.PlaneGeometry(width,height),false);
    o.position.set(x,y,z);o.rotation.y=angle;
    return o;
  }
  function spotlight(x,y,z,intensity,color,range){
    if(map)return;
    const o=new T.PointLight(color,intensity,range,2);
    o.position.set(x,y,z);lights.add(o);
  }
  const k={T,plan,map,root,grounds,architecture,trees,lights,context,group,local,random,texture,material,m,leafPalette,
    v,unit,pi,tau,clamp,mix,smooth,box,column,beam,skin,mesh,inst,faceted,cube,pole,polygonGeometry,pointIn,distance,sign,spotlight};
  const site=window.buildNanLianLandscape(k);
  const result=window.buildNanLianArchitecture(k,site);
  window.plantNanLianGarden(k,site);
  for(const {p,m,g,matrices} of batches.values()){
    const o=new T.InstancedMesh(g,m,matrices.length);
    matrices.forEach((matrix,i)=>o.setMatrixAt(i,matrix));
    o.castShadow=!map&&!m.transparent;o.receiveShadow=!map;
    p.add(o);
  }
  for(const {p,m,vertices,uvs} of surfaces.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));g.setAttribute("uv",new T.Float32BufferAttribute(uvs,2));
    g.computeVertexNormals();mesh(p,m,g);
  }
  const sun=[.88,.92,.73],bright=[.92,1.02,.81],night=[.19,.13,.27];
  root.userData.detailViews={
    garden:{target:[42,4,17],theta:-.56,phi:.93,span:215,frameWidth:286,lightScale:bright,
      mobile:{theta:-.32,phi:.85,span:278,frameWidth:249}},
    lotus:{target:[-6.7,3.85,21.8],theta:-.40,phi:1.276,distance:32.5,fieldOfView:57,lightScale:bright,
      mobile:{theta:-.48,phi:1.275,distance:35.8,fieldOfView:62}},
    pavilion:{target:[-6.6,5.44,22.5],theta:-.83,phi:1.39,distance:19.0,fieldOfView:47,lightScale:bright,
      mobile:{distance:23.5,fieldOfView:54}},
    zi:{target:[2.9,2.7,9.4],theta:.65,phi:1.53,distance:16.5,fieldOfView:58,lightScale:sun,
      mobile:{theta:.51,distance:18.5,fieldOfView:64}},
    waterfall:{target:[-16.3,1.83,3.13],theta:.11,phi:1.57,distance:11.60,fieldOfView:60,lightScale:sun,
      mobile:{distance:12.4,theta:.085,fieldOfView:65}},
    tea:{target:[92,3.3,39.2],theta:-.355,phi:1.43,distance:31.3,fieldOfView:61,lightScale:bright,
      mobile:{distance:37,phi:1.36,fieldOfView:69}},
    fragrance:{target:[24.0,2.65,79.6],theta:2.42,phi:1.359,distance:7.12,fieldOfView:75,lightScale:sun,
      mobile:{distance:7.8,theta:2.48,phi:1.28,fieldOfView:79}},
    mill:{target:[153.6,3.65,34.8],theta:-.67,phi:1.53,distance:13.5,fieldOfView:65,lightScale:sun,animate:true,
      mobile:{distance:17.6,fieldOfView:66}},
    gate:{target:[-58.1,3.16,-25.35],theta:1.742,phi:1.487,distance:11.6,fieldOfView:63,lightScale:sun,
      mobile:{distance:13.8,theta:1.65,fieldOfView:65}},
    link:{target:[32.9,5.5,-35.5],theta:-.38,phi:1.215,distance:56,fieldOfView:57,lightScale:bright,
      mobile:{distance:58,fieldOfView:64}},
    night:{target:[-5.4,3.35,20.9],theta:-.41,phi:1.272,distance:34.5,fieldOfView:57,
      lightScale:night,exposure:1.18,mobile:{distance:42,fieldOfView:64}}
  };
  root.userData.setPreviewView=view=>{
    lights.visible=!map&&view==="night";
    site.setPreviewView(view);
  };
  root.userData.advancePreview=t=>result.setTime(t);
  root.userData.nanLian={datum:plan.datum,water:site.waterLevels,ground:site.height};
  lights.visible=false;
  return root;
};
