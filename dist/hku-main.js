/* HKU Main Building. Metres along the OSM 2424275 outline and its four
 * courtyard rings, informed by the original elevation and current 1/F plan.
 * North is the entrance terrace. The 1950s south wing completes the plan. */
window.buildHKUMain=function buildHKUMain(detail){
  const T=window.THREE,root=new T.Group(),onMap=detail==="map";
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const {lerp}=T.MathUtils, PI=Math.PI;
  const group=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  const front=group("hku_main_north_elevation"),wings=group("hku_main_east_west_and_south_wings");
  const tower=group("hku_main_chater_clock_tower"),turrets=group("hku_main_four_cupolas");
  const quads=group("hku_main_four_courtyards"),roofs=group("hku_main_flat_roofs_and_parapets");
  const hallRoof=group("hku_main_loke_yew_hall_roof"),hall=group("hku_main_loke_yew_hall");
  const hallCeiling=group("hku_main_hall_coffered_ceiling",hall);
  const stair=group("hku_main_granite_stair_hall"),grounds=group("hku_main_entrance_terrace");
  const plants=group("hku_main_balconies_and_planting"),context=group("hku_main_studio_slope");
  const daylight=group("hku_main_interior_lighting"),night=group("hku_main_night_lighting");
  const cube=new T.BoxGeometry(),columnGeo=new T.CylinderGeometry(1,1,1,16),rod=new T.CylinderGeometry(1,1,1,8);
  const leaf=new T.IcosahedronGeometry(1,1),shrub=new T.IcosahedronGeometry(1,0);
  const q=new T.Object3D(),up=v(0,1,0),batches=new Map(),facets=new Map();
  let seed=19120311;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const std=(color,roughness=.83,extras={})=>new T.MeshStandardMaterial({color,roughness,...extras});
  function texture(w,h,f,repeat=true){
    const image=document.createElement("canvas");
    image.width=w;image.height=h;f(image.getContext("2d"),w,h);
    const map=new T.CanvasTexture(image);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    if(repeat)map.wrapS=map.wrapT=T.RepeatWrapping;
    return map;
  }
  function tiles(base,joint,size,variation,stagger=true){
    return texture(384,384,(ctx,w,h)=>{
      ctx.fillStyle=joint;ctx.fillRect(0,0,w,h);
      const [sx,sy]=size;
      for(let j=0,y=0;y<h;y+=sy,j++)for(let x=-sx;x<w;x+=sx){
        const d=(random()-.50)*variation,a=x+(stagger&&j%2?sx*.5:0);
        ctx.fillStyle="rgb("+base.map(c=>Math.round(c+d)).join(",")+")";
        ctx.fillRect(a+.95,y+1.03,sx-1.68,sy-1.71);
        ctx.fillStyle="#f5e5cb31";ctx.fillRect(a+1,y+1.1,sx-1.85,.71);
      }
      for(let i=0;i<10000;i++){
        ctx.fillStyle=i%3?"#65554222":"#f9f0df38";
        ctx.fillRect(random()*w,random()*h,.4+1.86*random(),.38+1.38*random());
      }
    });
  }
  const brick=std(0xffffff,.88,{map:tiles([156,105,91],"#b2a192",[48,16],29)});
  const darkBrick=std(0xffffff,.87,{map:tiles([136,96,86],"#9d8a7d",[48,16],25)});
  const rearBrick=std(0xffffff,.89,{map:tiles([149,109,96],"#ac9b89",[48,16],21)});
  const granite=std(0xffffff,.87,{map:tiles([178,169,157],"#a89d90",[96,48],19)});
  const wallGranite=std(0xffffff,.90,{map:tiles([150,144,132],"#817a6e",[96,48],23)});
  const cream=std("#d8cbba",.78),marble=std("#e2d6c6",.78),stoneShade=std("#b7a996",.87);
  const stucco=std("#dcd1bd",.87),innerWhite=std("#e5d9c9",.81);
  const railDark=std("#474e4b",.64,{metalness:.19}),railWhite=std("#ccc0ab",.72);
  const bronze=std("#84734e",.64,{metalness:.27}),charcoal=std("#3e403d",.87);
  const wood=std("#6f472e",.69),woodEdge=std("#a07451",.67),doorDark=std("#58412e",.71);
  const sash=std("#655843",.69),windowGlass=std("#414e50",.39),paleGlass=std("#859493",.47);
  const lamp=std("#f8ebcd",.60,{emissive:"#ffe8bc",emissiveIntensity:1});
  const floorStone=std(0xffffff,.86,{map:tiles([192,184,167],"#a59b89",[48,48],19,false)});
  const courtyardFloor=std(0xffffff,.88,{map:tiles([180,162,143],"#94836e",[64,64],22,false)});
  const redStones=std(0xffffff,.92,{map:tiles([155,119,96],"#8d8070",[56,26],21)});
  const concrete=std(0xffffff,.91,{map:tiles([158,152,140],"#8b8377",[96,96],24,false)});
  const roofing=std(0xffffff,.91,{map:tiles([89,88,84],"#63615c",[192,96],14)});
  const seamRoof=std(0xffffff,.86,{map:tiles([173,174,164],"#939791",[48,383],16,false)});
  const curtain=std("#947641",.86),curtainShade=std("#806333",.91),softBlack=std("#3e382d",.92);
  const turf=std(0xffffff,.96,{map:tiles([108,120,74],"#72784e",[384,384],21)});
  const soil=std("#6c5f43",.97),bark=std("#817561",.90),palmBark=std("#9c9581",.85);
  const greens=["#465c36","#688153","#526c48","#718653","#526448","#839761"].map(c=>std(c,.92,{side:T.DoubleSide}));
  const pond=std("#435d52",.32,{metalness:.23}),planted=std("#b06f53",.91);

  function put(p,g,m,x,y,z,w,h,d,rotation=0){
    const key=p.uuid+g.uuid+m.uuid;
    if(!batches.has(key))batches.set(key,{p,g,m,poses:[]});
    q.position.set(x,y,z);q.scale.set(w,h,d);
    if(typeof rotation==="number")q.rotation.set(0,rotation,0);
    else q.quaternion.copy(rotation);
    q.updateMatrix();batches.get(key).poses.push(q.matrix.clone());
  }
  const box=(g,m,x,y,z,w,h,d,a)=>put(g,cube,m,x,y,z,w,h,d,a);
  function bar(p,m,a,b,r,d=r,g=rod){
    const axis=b.clone().sub(a),len=axis.length();
    if(len<.0001)return;
    axis.multiplyScalar(1/len);
    const ctr=a.clone().lerp(b,.5);
    put(p,g,m,ctr.x,ctr.y,ctr.z,r,len,d,new T.Quaternion().setFromUnitVectors(up,axis));
  }
  function poly(p,m,points,uv){
    const key=p.uuid+m.uuid;
    if(!facets.has(key))facets.set(key,{p,m,positions:[],idx:[],uv:[]});
    const o=facets.get(key),a=o.positions.length/3;
    for(const s of points)o.positions.push(s.x,s.y,s.z);
    o.uv.push(...uv);
    for(let i=2;i<points.length;i++)o.idx.push(a,a+i-1,a+i);
  }
  function quad(p,m,a,b,c,d,sx=2.25,sy=sx){
    const w=a.distanceTo(b)/sx,h=a.distanceTo(d)/sy;
    poly(p,m,[a,b,c,d],[0,0,w,0,w,h,0,h]);
  }
  function flat(p,m,shape,y,s=3.45){
    const v2=shape.map(([x,z])=>new T.Vector2(x,-z));
    for(const ix of T.ShapeUtils.triangulateShape(v2,[])){
      if(v2[ix[1]].clone().sub(v2[ix[0]]).cross(v2[ix[2]].clone().sub(v2[ix[0]]))<0)ix.reverse();
      poly(p,m,ix.map(i=>v(v2[i].x,y,-v2[i].y)),ix.flatMap(i=>[v2[i].x/s,-v2[i].y/s]));
    }
  }
  const rect=(l,r,n,s)=>[[l,n],[l,s],[r,s],[r,n]];
  function face(a,b){
    const w=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/w,uz=(b[1]-a[1])/w;
    return {w,a:Math.atan2(-uz,ux),at:(i,y,p=0)=>v(a[0]+ux*i-uz*p,y,a[1]+uz*i+ux*p)};
  }
  function panel(p,m,f,u,y,w,h,offset=.025,d=.16){
    if(w<.001||h<.001)return;
    if(m.map){
      const wall=m===brick||m===darkBrick||m===rearBrick;
      quad(p,m,f.at(u-w/2,y-h/2,offset+d*.5),f.at(u+w/2,y-h/2,offset+d*.5),
        f.at(u+w/2,y+h/2,offset+d*.5),f.at(u-w/2,y+h/2,offset+d*.5),wall?1.89:2.37,wall?1.52:1.96);
    }else{
      const o=f.at(u,y,offset);box(p,m,o.x,o.y,o.z,w,h,d,f.a);
    }
  }
  function wall(p,m,shape,y0,y1){
    for(let i=0;i<shape.length;i++){
      const f=face(shape[i],shape[(i+1)%shape.length]);
      panel(p,m,f,f.w*.5,(y0+y1)*.5,f.w,y1-y0);
    }
  }
  function plaque(p,f,text,x,y,w,h,offset=.15,fg="#584c40",bg=null){
    if(onMap)return;
    const map=texture(1024,144,(c)=>{
      if(bg){c.fillStyle=bg;c.fillRect(0,0,1024,144);}
      c.font="600 90px Georgia, serif";c.fillStyle=fg;c.textAlign="center";c.textBaseline="middle";
      c.fillText(text,512,73,994);
    },false);
    const mat=new T.MeshBasicMaterial({map,transparent:!bg,depthWrite:!!bg});
    const o=new T.Mesh(new T.PlaneGeometry(w,h),mat);
    o.rotation.y=f.a;o.position.copy(f.at(x,y,offset));p.add(o);
  }
  function cornice(p,f,y,m=cream){
    for(const [dy,h,d] of [[-.138,.132,.216],[0,.151,.318],[.146,.115,.418]]){
      panel(p,m,f,f.w*.5,y+dy,f.w+.073,h,d*.42,d);
    }
  }
  function arch(p,f,c,y0,spring,cap,w,thickness,inside=cream,material=brick,yTop=cap+.24){
    const rise=cap-spring,segments=onMap?7:15;
    for(let j=0;j<segments;j++){
      const a=PI-j*PI/segments,b=PI-(j+1)*PI/segments;
      const x0=c+Math.cos(a)*w*.5,x1=c+Math.cos(b)*w*.5,y1=spring+Math.sin(a)*rise,y2=spring+Math.sin(b)*rise;
      const ps=f.at(x0,y1,.108),qs=f.at(x1,y2,.108);
      quad(p,material,ps,qs,f.at(x1,yTop,.108),f.at(x0,yTop,.108),1.89,1.52);
      const l=c+Math.cos(a)*(w*.5+thickness),r=c+Math.cos(b)*(w*.5+thickness);
      quad(p,inside,f.at(x0,y1,.179),f.at(x1,y2,.179),f.at(r,spring+Math.sin(b)*(rise+thickness),.179),
        f.at(l,spring+Math.sin(a)*(rise+thickness),.179),2.5);
      quad(p,inside,qs,ps,f.at(x0,y1,-.67),f.at(x1,y2,-.67),1.95);
    }
    for(const s of [-1,1]){
      panel(p,inside,f,c+s*(w*.5+thickness*.46),(y0+spring)*.5,thickness,spring-y0,.128,.16);
    }
  }
  function floorRailing(p,a,b,useStone=false,space=.24,h=.99){
    const c=Math.max(1,Math.ceil(a.distanceTo(b)/(onMap?.77:space))),m=useStone?railWhite:railDark;
    bar(p,m,a.clone().add(v(0,h,0)),b.clone().add(v(0,h,0)),useStone?.113:.035,useStone?.106:.045,cube);
    if(useStone)bar(p,m,a.clone().add(v(0,.08,0)),b.clone().add(v(0,.08,0)),.132,.118,cube);
    for(let i=0;i<=c;i++){
      const t=a.clone().lerp(b,i/c);
      if(useStone){
        put(p,rod,m,t.x,t.y+h*.57,t.z,.055,h*.63,.055);
        put(p,rod,m,t.x,t.y+h*.36,t.z,.078,h*.17,.078);
      }else{
        bar(p,m,t,t.clone().add(v(0,h,0)),.022);
        if(!onMap&&i%2===0)put(p,shrub,m,t.x,t.y+.51,t.z,.058,.12,.052);
      }
    }
  }
  function ionic(p,x,z,y,h,r){
    put(p,columnGeo,graniteColumn,x,y+h*.49,z,r,h*.88,r);
    for(const [dy,w,d] of [[.035,2.87,.19],[.194,2.46,.137],[h-.22,2.48,.22],[h-.042,3.19,.14]]){
      box(p,cream,x,y+dy,z,r*w,d,r*w);
    }
    if(!onMap){
      for(let i=0;i<16;i++){
        const a=i*PI/8,px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;
        bar(p,cream,v(px,y+.37,pz),v(px,y+h-.45,pz),.013);
      }
      for(const dx of [-1,1]){
        const o=new T.Quaternion().setFromUnitVectors(up,v(0,0,1));
        put(p,rod,cream,x+r*.91*dx,y+h-.285,z-r*.89,r*.34,r*.54,r*.34,o);
      }
    }
  }
  const graniteColumn=std("#c8c0b3",.83);
  function windowUnit(p,f,x,y0,w,h,style="sash"){
    const top=y0+h,arched=style==="round",hRect=arched?h-w*.30:h;
    panel(p,windowGlass,f,x,y0+hRect*.5,w,hRect,-.096,.061);
    if(arched){
      const pts=[f.at(x,top-w*.3,-.077)];
      const a0=top-w*.3;
      for(let j=0;j<=10;j++){
        const a=PI-j*PI/10;
        pts.push(f.at(x+Math.cos(a)*w*.5,a0+Math.sin(a)*w*.3,-.077));
      }
      poly(p,windowGlass,pts,pts.flatMap((_,i)=>[i/10,0]));
    }
    for(const s of [-1,1]){
      panel(p,cream,f,x+s*(w/2+.092),y0+hRect*.5,.147,hRect,.107,.116);
      panel(p,sash,f,x+s*(w/2-.039),y0+hRect*.5,.083,hRect,.024,.106);
    }
    panel(p,cream,f,x,y0-.08,w+.34,.163,.126,.219);
    if(!arched)panel(p,cream,f,x,top+.051,w+.24,.151,.126,.186);
    panel(p,sash,f,x,y0+hRect*.53,.078,hRect,.011,.088);
    panel(p,sash,f,x,y0+hRect*.74,w,.082,.019,.092);
    panel(p,sash,f,x,y0+hRect*.42,w,.067,.019,.088);
    if(!onMap){
      for(const z of [0.23,.53,.84]){
        panel(p,sash,f,x,y0+hRect*z,w-.095,.028,.022,.042);
      }
      panel(p,paleGlass,f,x-w*.218,y0+hRect*.825,w*.355,hRect*.095,.019,.012);
    }
  }
  function bays(p,f,base,levels,n,cladding,mode="closed",opts={}){
    const step=f.w/n;
    for(let j=0,y=base;j<levels.length;y+=levels[j++]){
      const h=levels[j],style=Array.isArray(mode)?mode[j]:mode;
      const open=style==="loggia"||style==="arcade",rounded=style==="round"||style==="arcade";
      const m=Array.isArray(cladding)?cladding[j]:cladding,W=step*(opts.width??(open?.73:.56));
      const y0=y+h*(open?.06:.19),cap=y+h*(open?.89:.78),spr=cap-(rounded?Math.min(W*.38,h*.33):0);
      for(let i=0;i<n;i++){
        const x=(i+.5)*step;
        for(const s of [-1,1]){
          panel(p,m,f,x+s*(step+W)*.25,y+h*.5,(step-W)*.5+.018,h,.021,.17);
          if(open)panel(p,cream,f,x+s*(W*.5+.064),y+h*.49,.116,h*.962,.107,.183);
        }
        panel(p,m,f,x,(y0+y)*.5,W,y0-y,.021,.17);
        if(rounded)arch(p,f,x,y0,spr,cap,W,.113,cream,m,y+h);
        else panel(p,m,f,x,(cap+y+h)*.5,W,y+h-cap,.021,.17);
        if(!open)windowUnit(p,f,x,y0,W,cap-y0,style);
        else if(j>0){
          floorRailing(p,f.at(x-W*.5,y0,.08),f.at(x+W*.5,y0,.08),true,.25,.83);
        }
        if(opts.lit&&!onMap&&j>0&&i%4===1&&!open){
          panel(night,lamp,f,x,y0+(cap-y0)*.42,W*.72,(cap-y0)*.62,-.011,.042);
        }
      }
      cornice(p,f,y+h-.079,opts.band??cream);
    }
  }
  function steps(p,m,a,b,w,count){
    const d=v(b.x-a.x,0,b.z-a.z),run=d.length()/count;
    d.normalize();
    const angle=Math.atan2(d.x,d.z);
    for(let i=0;i<count;i++){
      const y=lerp(a.y,b.y,(i+1)/count),o=a.clone().addScaledVector(d,run*(i+.5));
      box(p,m,o.x,y-.15,o.z,w,.30,run+.018,angle);
      if(!onMap)box(p,stoneShade,o.x+d.x*(run*.43),y+.008,o.z+d.z*(run*.43),w-.016,.027,.043,angle);
    }
  }

  const y1=4.45,y2=9.16,eaves=14.65;
  const north=(x0,x1,z)=>face([x1,z],[x0,z]);
  for(const [x0,x1,z] of [[-38.31,-15.39,-19.48],[14.29,37.61,-17.98]]){
    const F=north(x0,x1,z),inner=north(x0,x1,z+2.16);
    bays(front,F,.24,[4.14],7,granite,"round",{width:.56});
    bays(front,inner,y1,[4.66,5.41],7,[brick,darkBrick],["closed","closed"],{width:.52,lit:true});
    for(const y of [y1,y2,14.52]){
      flat(front,cream,rect(x0,x1,z+.03,z+2.32),y);
      panel(front,cream,F,F.w/2,y-.066,F.w,.177,.057,.307);
      if(y!==14.52)floorRailing(front,F.at(.27,y,.03),F.at(F.w-.23,y,.03),true,.29,.94);
    }
    for(let i=0;i<8;i++){
      const p=F.at(F.w*(.042+i*.916/7),y1+.06,.034);
      ionic(front,p.x,p.z,y1+.06,9.89,.262);
    }
    cornice(front,F,14.63);
  }
  for(const [l,r,z,w,n] of [[-42.27,-38.32,-19.49,4.0,2],[-15.39,-5.40,-21.74,10,3],
    [4.76,14.29,-21.70,9.5,3],[37.60,41.65,-17.93,4.0,2]]){
    const p=north(l,r,z);
    bays(front,p,.24,[4.14,4.77,5.55],n,[granite,brick,brick],["round","closed","round"],{width:.56,lit:true});
    for(const x of [.28,w-.32])for(let i=0;i<20;i++){
      panel(front,cream,p,x,.51+i*.687,i%2?.729:.434,.333,.125,.163);
    }
  }
  for(const z of [-21.73,-19.50,-17.95]){
    const xs=z===-21.73?[-15.38,-5.41,4.76,14.29]:z===-19.50?[-42.26]:[41.64];
    for(const x of xs){
      if(x<-.05){
        const e=face([x,z],[x,z+2.16]);
        for(const [l,h,m] of [[.12,4.35,granite],[4.35,14.62,brick]])panel(front,m,e,e.w*.5,(l+h)*.5,e.w,h-l);
      }else{
        const e=face([x,z+2.16],[x,z]);
        for(const [l,h,m] of [[.12,4.35,granite],[4.35,14.62,brick]])panel(front,m,e,e.w*.5,(l+h)*.5,e.w,h-l);
      }
    }
  }

  function pediment(p,f,u,y,w,h,curved=false){
    const l=f.at(u-w*.50,y,.219),r=f.at(u+w*.50,y,.219);
    const center=f.at(u,y,.219);
    const points=curved?Array.from({length:17},(_,i)=>f.at(u+w*.5*Math.cos(i*PI/16),y+h*Math.sin(i*PI/16),.219))
      :[r,f.at(u,y+h,.219),l];
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i];
      poly(p,cream,[a,b,center],[0,0,1,0,.5,1]);
      bar(p,marble,a.clone().add(v(0,.048,-.067)),b.clone().add(v(0,.048,-.067)),.114,.261,cube);
      if(!onMap)bar(p,stoneShade,a,b,.056,.17,cube);
    }
    bar(p,cream,l,r,.143,.247,cube);
  }
  const portico=north(-5.40,4.80,-25.50);
  const portalL=portico.w/2;
  panel(front,granite,portico,1.24,2.54,2.47,5.08,.078,.24);
  panel(front,granite,portico,portico.w-1.23,2.54,2.48,5.08,.078,.24);
  arch(front,portico,portalL,.0,3.10,5.17,5.26,.343,cream,granite,6.21);
  for(const [x,w] of [[-4.06,2.18],[3.54,2.18]]){
    box(front,cream,x,2.82,-25.18,w,5.64,.86);
    for(let k=0;k<9;k++)box(front,stoneShade,x,.48+k*.54,-25.68,w+.035,.042,.117);
    box(front,cream,x,5.48,-25.37,w+.31,.30,.95);
  }
  for(const [z,y] of [[-25.0,6.32],[-24.43,6.45]])box(front,cream,-.31,y,z,10.46,.35,1.62);
  const big=north(-5.41,4.76,-24.59);
  bays(front,big,6.36,[3.78,4.45],3,brick,["closed","round"],{width:.61,lit:true});
  for(const x of [-5.21,4.52])ionic(front,x,-24.78,6.58,7.89,.283);
  pediment(front,big,big.w*.5,14.56,10.71,1.78);
  plaque(front,big,"VNIVERSITY  OF  HONG  KONG",big.w*.5,13.99,7.71,.46,.17,"#6e5c4a");
  plaque(front,portico,"MAIN BUILDING",9.08,2.34,1.08,.40,.207,"#ede7d9","#555c58");
  for(const p of [
    face([-5.40,-25.50],[-5.40,-21.72]),face([4.76,-21.70],[4.76,-25.50])
  ])bays(front,p,0,[4.45,4.71,5.42],1,[granite,brick,brick],["closed","closed","round"],{width:.54});
  if(!onMap){
    for(const [x,s] of [[-3.44,-1],[2.85,1]]){
      box(stair,granite,x,2.38,-20.49,.71,4.75,10.11);
      box(stair,cream,x,4.83,-20.49,.78,.25,10.21);
      floorRailing(stair,v(x-s*.21,.251,-25.59),v(x-s*.21,y1, -16.19),false,.203,.96);
    }
    steps(stair,granite,v(-.32,.24,-25.65),v(-.32,y1,-16.16),5.54,25);
    flat(stair,floorStone,rect(-4.03,3.45,-16.31,-11.12),y1,2.58);
    box(stair,cream,-.33,7.21,-20.32,7.54,.25,10.29);
    for(let i=0;i<6;i++){
      const z=-24.43+i*1.55;
      box(stair,stoneShade,-.33,7.02,z,6.9,.081,1.15);
      box(stair,lamp,-.33,6.965,z,.285,.059,.285);
    }
    const rearDoor=north(-3.0,2.39,-11.17);
    for(const s of [-1,1]){
      panel(stair,doorDark,rearDoor,rearDoor.w*.5+s*1.245,5.85,2.49,2.83,.016,.227);
      for(let i=0;i<3;i++)panel(stair,wood,rearDoor,rearDoor.w*.5+s*1.245,4.98+i*.86,2.16,.67,.158,.11);
    }
    for(const [x,z] of [[-2.65,-15.54],[2.45,-15.44]]){
      box(stair,granite,x,y1+.38,z,.68,.77,.68);
      put(stair,leaf,bronze,x,y1+.98,z,.232,.28,.183);
      put(stair,shrub,bronze,x,y1+1.22,z,.162,.218,.145);
    }
    const light=new T.PointLight("#fff0d6",270,16,2);light.position.set(-.32,6.60,-18.45);daylight.add(light);
  }

  // The end and inner turrets have a stone cupola. The central tower has
  // four inset faces, gabled shoulders and two progressively smaller stages.
  const greyRoof=std("#b7ad9e",.80);
  function cupola(p,x,z,bottom,span,rise,flagLength){
    const edges=8,r=span*.5;
    const ring=(y,radius)=>Array.from({length:edges},(_,i)=>{
      const a=(i+.5)*2*PI/edges;
      return v(x+Math.cos(a)*radius,y,z+Math.sin(a)*radius);
    });
    for(const [y,f,h] of [[0,1.24,.26],[.31,1.12,.18],[rise*.19,.98,.26],[rise*.70,1.09,.139],[rise*.76,1.18,.21]]){
      const a=ring(bottom+y,r*f),b=ring(bottom+y+h,r*f);
      for(let i=0;i<edges;i++)quad(p,cream,a[(i+1)%edges],a[i],b[i],b[(i+1)%edges],2.5);
    }
    const lower=ring(bottom+rise*.25,r*.98),upper=ring(bottom+rise*.68,r*.98);
    for(let i=0;i<edges;i++){
      const a=lower[i],b=lower[(i+1)%edges],c=upper[(i+1)%edges],d=upper[i],f=face([b.x,b.z],[a.x,a.z]);
      const w=f.w,lo=a.y,hi=d.y;
      panel(p,stoneShade,f,w*.5,(lo+hi)*.5,w*.77,hi-lo,-.054,.123);
      if(i%2===0)windowUnit(p,f,w*.5,lo+.056,w*.45,hi-lo-.125,"round");
      bar(p,cream,a,d,.111);
      if(!onMap)bar(p,marble,a.clone().lerp(b,.15),d.clone().lerp(c,.15),.046);
    }
    const curve=[[.76,1.19],[.85,1.05],[.94,.90],[1.06,.72],[1.14,.45],[1.165,.14],[1.166,.0]];
    for(let j=1;j<curve.length;j++){
      const [ha,ra]=curve[j-1],[hb,rb]=curve[j],A=ring(bottom+rise*ha,r*ra),B=ring(bottom+rise*hb,r*rb);
      for(let i=0;i<edges;i++)quad(p,greyRoof,A[(i+1)%edges],A[i],B[i],B[(i+1)%edges],1.49);
    }
    const y=bottom+1.163*rise;
    put(p,leaf,bronze,x,y+.038,z,.107,.12,.107);
    bar(p,railDark,v(x,y+.047,z),v(x,y+flagLength,z),.028);
  }
  for(const [x,z,s] of [[-39.38,-17.51,1],[-12.61,-19.43,.91],[11.94,-19.44,.91],[38.83,-16.01,1]]){
    const w=2.76*s;
    box(turrets,cream,x,15.56,z,w+.48,1.7,w+.41);
    for(const [y,h,c] of [[16.17,.17,.47],[16.45,.21,.38],[16.72,.18,.27]]){
      box(turrets,marble,x,y,z,w+c,h,w+c);
    }
    cupola(turrets,x,z,16.78,2.53*s,3.39*s,2.78);
  }
  const TX=-.29,TZ=-21.02,total=5.54,towerFoot=rect(TX-total/2,TX+total/2,TZ-total/2,TZ+total/2);
  for(let i=0;i<4;i++){
    const e=face(towerFoot[i],towerFoot[(i+1)%4]);
    panel(tower,brick,e,e.w*.5,18.54,e.w,7.46);
    for(const x of [.35,e.w-.35]){
      for(let j=0;j<12;j++)panel(tower,cream,e,x,15.03+j*.663,j%2?.682:.51,.531,.13,.199);
    }
    panel(tower,cream,e,e.w*.5,22.75,e.w,2.24,.087,.267);
    cornice(tower,e,23.87);
    pediment(tower,e,e.w*.5,23.92,e.w+.2,1.18);
  }
  const dial=texture(384,384,(ctx)=>{
    const x=192,y=192;
    ctx.fillStyle="#efe7d4";ctx.fillRect(0,0,384,384);
    ctx.beginPath();ctx.arc(x,y,189,0,2*PI);ctx.fillStyle="#344346";ctx.fill();
    ctx.strokeStyle="#141f21";ctx.lineWidth=9;ctx.stroke();
    for(let i=0;i<60;i++){
      const a=i*PI/30;
      ctx.beginPath();ctx.moveTo(x+Math.sin(a)*174,y-Math.cos(a)*174);
      ctx.lineTo(x+Math.sin(a)*(i%5?166:157),y-Math.cos(a)*(i%5?166:157));
      ctx.strokeStyle="#e6dbc3";ctx.lineWidth=i%5?2:4;ctx.stroke();
    }
    const numerals=["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"];
    ctx.font="500 32px Georgia";ctx.fillStyle="#e7dcc5";ctx.textBaseline="middle";ctx.textAlign="center";
    for(let i=0;i<12;i++){
      const a=i*PI/6;
      ctx.fillText(numerals[i],x+Math.sin(a)*130,y-Math.cos(a)*130);
    }
    for(const [a,l,w] of [[5.35,98,9],[.78,141,7]]){
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.sin(a)*l,y-Math.cos(a)*l);
      ctx.strokeStyle="#f0dfb9";ctx.lineWidth=w;ctx.stroke();
    }
    ctx.beginPath();ctx.arc(x,y,10,0,2*PI);ctx.fill();
  },false);
  const dialMaterial=new T.MeshBasicMaterial({map:dial});
  const clockFace=new T.CircleGeometry(1.014,48);
  for(let i=0;i<4;i++){
    const e=face(towerFoot[i],towerFoot[(i+1)%4]),p=e.at(e.w/2,22.96,.233);
    const o=new T.Mesh(clockFace,dialMaterial);o.position.copy(p);o.rotation.y=e.a;tower.add(o);
    const axis=v(Math.sin(e.a),0,Math.cos(e.a));
    const ringCenter=p.clone().addScaledVector(axis,-.01);
    const frameG=new T.RingGeometry(1.012,1.128,48);
    const frame=new T.Mesh(frameG,marble);frame.position.copy(ringCenter);frame.rotation.y=e.a;tower.add(frame);
  }
  box(tower,cream,TX,24.20,TZ,4.12,1.38,4.18);
  cupola(tower,TX,TZ,24.81,3.98,4.60,.27);
  cupola(tower,TX,TZ,29.39,2.49,2.86,3.38);

  const perimeter=[[-42.29,-19.49],[-42.20,51.42],[-23.99,51.40],[-23.99,47.71],[-8.54,47.71],
    [-8.54,50.83],[10.31,50.82],[10.32,47.72],[27.01,47.73],[27.01,50.55],[41.62,50.55],
    [41.69,-17.91],[14.30,-17.91],[14.30,-21.71],[4.76,-21.72],[4.76,-25.52],[-5.41,-25.52],
    [-5.41,-21.76],[-15.39,-21.76],[-15.39,-19.51]];
  const courts=[
    [[-22.38,-3.78],[-22.51,7.64],[-19.68,7.67],[-19.70,10.60],[-8.42,10.72],[-8.27,-3.63]],
    [[9.96,-3.15],[9.91,10.63],[21.21,10.67],[21.21,8.48],[23.61,8.49],[23.66,-3.10]],
    [[-19.27,21.25],[-19.28,23.70],[-21.63,23.70],[-21.72,36.26],[-8.60,36.36],[-8.49,21.33]],
    [[10.06,21.42],[21.06,21.50],[21.03,23.66],[23.81,23.68],[23.72,36.17],[9.95,36.08]]
  ];
  const hallHole=rect(-7.95,9.61,-3.57,36.48);
  function roofSurface(p,m,outer,other,y,scale=5.41){
    const convert=shape=>shape.map(([x,z])=>new T.Vector2(x,-z));
    const shape=convert(outer),holes=other.map(convert),points=shape.concat(...holes);
    for(const ix of T.ShapeUtils.triangulateShape(shape,holes)){
      const a=points[ix[0]],b=points[ix[1]],c=points[ix[2]];
      if(b.clone().sub(a).cross(c.clone().sub(a))<0)ix.reverse();
      poly(p,m,ix.map(i=>v(points[i].x,y,-points[i].y)),ix.flatMap(i=>[points[i].x/scale,-points[i].y/scale]));
    }
  }
  roofSurface(roofs,roofing,perimeter,[...courts,hallHole],14.38);
  wall(roofs,cream,perimeter,14.34,14.62);
  for(let i=0;i<perimeter.length;i++){
    const f=face(perimeter[i],perimeter[(i+1)%perimeter.length]),y=14.64;
    panel(roofs,cream,f,f.w*.5,y,f.w+.099,.167,.095,.24);
    if(i<11){
      panel(roofs,cream,f,f.w*.5,y+.304,f.w,.654,-.010,.229);
      panel(roofs,marble,f,f.w*.5,y+.647,f.w+.092,.138,.003,.285);
    }else{
      floorRailing(roofs,f.at(0,y,.065),f.at(f.w,y,.065),true,.33,.77);
      for(let k=1;k<f.w;k+=2.61)panel(roofs,cream,f,k,y+.43,.38,.89,.10,.43);
    }
  }
  for(const [x,z,countX,countZ,w,d] of [[-33.51,-11.62,6,1,11.0,3.62],[27.12,-10.37,5,1,10.0,3.12],
    [-35.61,14.85,1,5,3.7,12.2],[32.85,15.48,1,4,3.86,8.66],[20.36,43.23,3,1,5.8,2.91],
    [-19.67,43.11,2,1,3.6,2.66],[-29.53,38.2,1,1,2.8,3.3],[-1.03,-6.9,1,1,2.0,2.0]]){
    box(roofs,concrete,x,14.63,z,w,.512,d);
    for(let i=0;i<countX;i++)for(let j=0;j<countZ;j++){
      const px=x+w*((i+.5)/countX-.5),pz=z+d*((j+.5)/countZ-.5);
      const wx=w/countX*.86,dz=d/countZ*.86;
      box(roofs,stoneShade,px,14.96,pz,wx,.25,dz);
      box(roofs,greyRoof,px,15.109,pz,wx+.065,.083,dz+.07);
      if(!onMap)for(let k=0;k<5;k++)box(roofs,railDark,px-.38*wx+k*.19*wx,15.16,pz,.046,.022,dz*.91);
    }
  }
  const outerSides=[
    [[-42.29,-19.49],[-42.20,51.42],18],
    [[41.62,50.55],[41.69,-17.91],18]
  ];
  for(const [a,b,count] of outerSides){
    const e=face(a,b);
    bays(wings,e,.23,[4.19,4.74,5.5],count,[granite,brick,brick],["round","closed","round"],{width:.58,lit:true});
    for(const x of [e.w*.296,e.w*.734])pediment(wings,e,x,14.55,7.18,1.58);
    for(const x of [2.97,e.w-2.97]){
      for(const dy of [4.65,9.43]){
        const p=e.at(x,dy,.325);
        box(wings,cream,p.x,p.y,p.z,.855,.28,4.37,e.a);
        floorRailing(wings,e.at(x-1.82,dy+.142,.83),e.at(x+1.82,dy+.142,.83),true,.28,.88);
      }
    }
  }
  for(let i=1;i<=9;i++){
    const f=face(perimeter[i],perimeter[i+1]);
    bays(wings,f,.30,[4.07,4.72,5.5],Math.max(1,Math.round(f.w/3.11)),[granite,rearBrick,rearBrick],
      ["closed","closed","closed"],{width:.51,lit:true});
  }

  const courtY=4.455,levels=[4.73,5.26];
  for(let k=0;k<4;k++){
    const p=group(["hku_main_northwest_court","hku_main_northeast_court","hku_main_southwest_court","hku_main_southeast_court"][k],quads);
    const shape=courts[k].
      map(([x,z])=>new T.Vector2(x,z));
    if(T.ShapeUtils.area(shape)<0)shape.reverse();
    const inside=shape.map(t=>t.toArray());
    flat(p,k<2?redStones:courtyardFloor,inside,courtY,3.48);
    for(let i=0;i<inside.length;i++){
      const a=inside[i],b=inside[(i+1)%inside.length],f=face(a,b),n=Math.max(1,Math.round(f.w/(k<2?2.68:2.82)));
      const sharedWithHall=Math.abs((a[0]+b[0])*.5)<11.0&&Math.abs(a[0]-b[0])<.51;
      const depth=sharedWithHall?.33:3.58;
      const center=f.at(f.w*.5,0,-depth*.5);
      bays(p,f,courtY,levels,n,[brick,brick],sharedWithHall?["closed","round"]:
        k<2?["loggia","arcade"]:["loggia","arcade"],{width:sharedWithHall?.51:.73});
      if(sharedWithHall)continue;
      for(const y of [courtY,9.24,14.49]){
        if(f.w<.50)continue;
        box(p,cream,center.x,y-.09,center.z,f.w+.01,.18,depth,f.a);
      }
      const deepA=f.at(0,0,-3.19),deepB=f.at(f.w,0,-3.19);
      const back=face([deepA.x,deepA.z],[deepB.x,deepB.z]);
      for(const [y0,y] of [[courtY,9.225],[9.26,14.49]]){
        panel(p,y0<1?stucco:brick,back,back.w*.5,(y0+y)*.5,back.w,y-y0,0,.19);
        for(let j=0;j<n;j++){
          const x=(j+.5)*back.w/n;
          panel(p,doorDark,back,x,y0+1.38,.97,2.77,.125,.097);
          panel(p,wood,back,x,y0+1.00,.79,1.61,.19,.083);
          panel(p,windowGlass,back,x,y0+2.56,.78,.545,.218,.06);
          if(!onMap){
            panel(p,woodEdge,back,x-.378,y0+1.24,.042,2.50,.243,.06);
            panel(p,woodEdge,back,x+.378,y0+1.24,.042,2.50,.243,.06);
            panel(p,cream,back,x+.118,y0+1.26,.057,.084,.257,.07);
          }
        }
      }
      if(!onMap&&f.w>3){
        const a1=f.at(0,9.44,.05),b1=f.at(f.w,9.44,.05);
        bar(p,cream,a1,b1,.12,.083,cube);
        for(let x=.64;x<f.w;x+=2.45){
          const q=f.at(x,9.15,-1.48);
          box(p,lamp,q.x,q.y,q.z,.155,.054,.303,f.a);
        }
      }
    }
  }

  function palm(p,x,y,z,h,r=1){
    const tip=v(x+.188,y+h,z-.064),trunk=v(x,y,z);
    for(let i=0;i<18;i++){
      const a=trunk.clone().lerp(tip,i/18),b=trunk.clone().lerp(tip,(i+1)/18);
      const radius=(.172+.059*Math.pow(1-i/18,2))*r;
      bar(p,palmBark,a,b,radius);
      if(!onMap)put(p,rod,bark,a.x,a.y+.011,a.z,radius*1.041,.027,radius*1.041);
    }
    for(let n=0;n<14;n++){
      const angle=n*2.39996,reach=(2.09+random()*1.12)*r;
      const point=(g,s)=>v(tip.x+Math.cos(angle)*g*reach-Math.sin(angle)*s,
        tip.y+(1.13*Math.sin(g*PI*.83)-g*g*1.11)*r+Math.sin(n)*.23,
        tip.z+Math.sin(angle)*g*reach+Math.cos(angle)*s);
      for(let j=0;j<9;j++){
        const a=j/9,b=(j+1)/9,wa=Math.sin(a*PI)*.077*r,wb=Math.sin(b*PI)*.077*r;
        quad(p,greens[n%greens.length],point(a,-wa),point(b,-wb),point(b,wb),point(a,wa),2.0);
        for(const s of [-1,1]){
          const spread=Math.sin(b*PI)*.61*r,tip=point(Math.min(b+.17,1),s*spread);
          poly(p,greens[(n+j)%greens.length],[point(a,0),point(b,0),tip],[0,0,1,0,0,1]);
        }
      }
    }
  }
  function bush(p,x,y,z,r){
    for(let j=0;j<8;j++){
      const a=j*2.39996,d=r*(.05+.56*random());
      put(p,j%3===0?leaf:shrub,greens[j%greens.length],x+Math.cos(a)*d,y+r*(.42+.21*random()),
        z+Math.sin(a)*d,r*.61,r*.591,r*.65,a);
    }
  }
  function roundPool(p,x,z,r,y){
    const ring=(d)=>Array.from({length:36},(_,i)=>[x+Math.cos(i*2*PI/36)*d,z+Math.sin(i*2*PI/36)*d]);
    const a=ring(r),b=ring(r-.224);
    flat(p,pond,b,y+.274,2.2);
    for(let i=0;i<36;i++){
      const j=(i+1)%36,A=v(a[i][0],y+.528,a[i][1]),B=v(a[j][0],y+.528,a[j][1]),
        C=v(b[i][0],y+.517,b[i][1]),D=v(b[j][0],y+.517,b[j][1]);
      quad(p,granite,B,A,C,D,2.75);
      quad(p,granite,A,B,B.clone().add(v(0,-.52,0)),A.clone().add(v(0,-.52,0)),2.75);
      quad(p,granite,D,C,C.clone().add(v(0,-.26,0)),D.clone().add(v(0,-.26,0)),2.75);
    }
    for(let j=0;j<15;j++){
      const a=j*2.39996,rr=r*.70*random(),d=.09+.106*random();
      put(p,rod,greens[j%4],x+Math.cos(a)*rr,y+.286,z+Math.sin(a)*rr,d,.012,d,a);
    }
  }
  if(!onMap){
    const courtLandscape=group("hku_main_court_gardens",plants);
    courtLandscape.position.y=courtY-.249;
    for(const [x,z,n] of [[-15.72,3.02,0],[16.37,3.36,1],[-14.83,29.48,2],[16.93,29.76,3]]){
      if(n>=2){
        roundPool(courtLandscape,x,z,2.05,.249);
        for(const s of [-1,1]){
          flat(courtLandscape,granite,rect(x-4.32,x+4.32,z+s*4.59-.108,z+s*4.59+.108),.254,2.8);
          for(const [l,r] of [[x-4.53,x-4.37],[x+4.40,x+4.57]])
            flat(courtLandscape,granite,rect(l,r,z-4.5,z+4.39),.254,3.05);
        }
      }else{
        for(const sx of [-1,1])for(const sz of [-1,1]){
          const cx=x+sx*3.09,cz=z+sz*3.17;
          flat(courtLandscape,turf,rect(cx-1.86,cx+1.86,cz-1.93,cz+1.93),.271,2.4);
          for(const s of [-1,1]){
            box(courtLandscape,cream,cx,.308,cz+s*1.94,3.86,.104,.079);
            box(courtLandscape,cream,cx+s*1.87,.308,cz,.079,.104,3.92);
          }
          for(let i=0;i<3;i++)bush(courtLandscape,cx+.97*Math.cos(i*2.39996),.28,cz+.97*Math.sin(i*2.39996),.45+random()*.22);
        }
        palm(courtLandscape,x+.2,.256,z+.2,n===0?11.0:10.25,.91);
        if(n===1)palm(courtLandscape,x+3.44,.256,z+3.38,8.9,.73);
      }
      for(const [xoff,zoff] of [[-4.25,2.42],[4.23,-2.27]]){
        box(courtLandscape,railDark,x+xoff,.465,z+zoff,.432,.092,2.33);
        box(courtLandscape,wood,x+xoff,.504,z+zoff,.449,.066,2.47);
        for(const s of [-1,1])box(courtLandscape,railDark,x+xoff,.358,z+zoff+s*.84,.229,.213,.086);
      }
    }
  }

  const hallLeft=-8.10,hallRight=9.71,hallX=(hallLeft+hallRight)/2,hallNorth=-3.72,hallSouth=37.02;
  const hallEave=14.11,hallRidge=17.92;
  function hallPoint(x,z){
    return v(x,hallRidge-(hallRidge-hallEave)*Math.abs(x-hallX)/((hallRight-hallLeft)*.50),z);
  }
  for(const [a,b] of [[hallLeft,hallX],[hallX,hallRight]]){
    quad(hallRoof,seamRoof,hallPoint(a,hallSouth),hallPoint(b,hallSouth),
      hallPoint(b,hallNorth),hallPoint(a,hallNorth),3.62,8.16);
  }
  for(const z of [hallNorth,hallSouth]){
    const s=z===hallNorth?-1:1,face=north(hallLeft,hallRight,z),mid=hallPoint(hallX,z);
    const L=hallPoint(hallLeft,z),R=hallPoint(hallRight,z);
    poly(hallRoof,rearBrick,s<0?[R,L,mid]:[L,R,mid],[0,0,8.13,0,4.04,2.64]);
    for(const point of [L,R])bar(hallRoof,greyRoof,point,mid,.103,.138,cube);
    panel(hallRoof,cream,face,face.w*.5,hallEave-.145,face.w+.1,.19,.23,.342);
  }
  for(const [x,z0,z1] of [[hallLeft,hallNorth,hallSouth],[hallRight,hallNorth,hallSouth],[hallX,hallNorth,hallSouth]]){
    bar(hallRoof,greyRoof,hallPoint(x,z0),hallPoint(x,z1),.113,.164,cube);
  }
  if(!onMap)for(let x=hallLeft+.42;x<hallRight-.27;x+=.56){
    bar(hallRoof,greyRoof,hallPoint(x,hallNorth+.028).add(v(0,.034,0)),hallPoint(x,hallSouth-.019).add(v(0,.034,0)),.031,.047,cube);
  }
  const hl=face([hallLeft,hallNorth],[hallLeft,hallSouth]),hr=face([hallRight,hallSouth],[hallRight,hallNorth]);
  for(const e of [hl,hr])bays(hallRoof,e,.244,[4.19,4.73,5.01],9,[granite,brick,brick],["closed","closed","round"],{width:.41});

  const hallFloor=4.455,ceilingY=13.37;
  if(!onMap){
    const honey=(h,set)=>{
      const parquet=texture(384,384,(c,w)=>{
        for(let i=0;i<8;i++)for(let j=0;j<8;j++){
          c.save();c.translate((i+.5)*48,(j+.5)*48);c.rotate((i+j)%2*PI*.5);
          for(let a=0;a<5;a++){
            const f=1+(random()-.49)*.235;
            c.fillStyle="rgb("+set.map(n=>Math.round(n*f)).join(",")+")";
            c.fillRect(-24+a*9.61,-24,9.56,48);
            for(let n=1;n<5;n++){
              c.fillStyle=n%2?"#402a1330":"#e0b57c3c";
              c.fillRect(-23.7+a*9.61+n*1.43,-23.5,.26,47);
            }
          }
          c.restore();
        }
      });
      return std("#ffffff",h,{map:parquet});
    };
    const parquet=honey(.61,[127,85,49]),stageWood=honey(.67,[119,79,54]);
    const left=hallLeft+.48,right=hallRight-.55,northZ=-2.19,southZ=36.66;
    flat(hall,parquet,rect(left,right,northZ,southZ),hallFloor,4.84);
    const panelHeight=2.02,wallHeight=ceilingY-hallFloor;
    for(const s of [-1,1]){
      const edgeX=s<0?left:right;
      const edge=face([edgeX,s<0?southZ:northZ],[edgeX,s<0?northZ:southZ]);
      panel(hall,innerWhite,edge,edge.w*.5,hallFloor+wallHeight*.5,edge.w,wallHeight,0,.289);
      panel(hall,wood,edge,edge.w*.5,hallFloor+panelHeight*.5,edge.w,panelHeight,.170,.149);
      for(const y of [hallFloor+.19,hallFloor+1.88,hallFloor+2.09,ceilingY-.28,ceilingY-.78]){
        panel(hall,y>11?marble:woodEdge,edge,edge.w*.5,y,edge.w+.053,.107,.271,.197);
      }
      for(let i=0;i<Math.ceil(edge.w/1.05);i++){
        const x=(i+.52)*edge.w/Math.ceil(edge.w/1.05);
        panel(hall,woodEdge,edge,x,hallFloor+1.0,.047,1.72,.265,.089);
      }
      for(let i=0;i<8;i++){
        const x=2.72+i*4.68;
        const panelTall=5.0,low=hallFloor+.36;
        panel(hall,doorDark,edge,x,low+panelTall*.5,2.54,panelTall,.29,.187);
        panel(hall,woodEdge,edge,x,low+panelTall+.16,2.83,.223,.36,.257);
        for(const os of [-1,1]){
          panel(hall,woodEdge,edge,x+os*1.28,low+panelTall*.5,.137,panelTall,.348,.17);
          for(const [y,h] of [[low+.66,.90],[low+2.33,1.9],[low+4.47,.53]]){
            panel(hall,wood,edge,x+os*.584,y,1.04,h,.401,.118);
            panel(hall,woodEdge,edge,x+os*.584,y+h*.5,1.05,.052,.46,.075);
            panel(hall,woodEdge,edge,x+os*.584,y-h*.5,1.05,.052,.46,.075);
          }
          panel(hall,bronze,edge,x+os*.115,low+1.13,.043,.128,.509,.075);
        }
        const o=edge.at(x,low+5.67,.31),quaternion=new T.Quaternion().setFromUnitVectors(up,v(Math.sin(edge.a),0,Math.cos(edge.a)));
        put(hall,rod,woodEdge,o.x,o.y,o.z,.521,.16,.521,quaternion);
        put(hall,rod,windowGlass,o.x+Math.sin(edge.a)*.09,o.y,o.z+Math.cos(edge.a)*.09,.409,.053,.409,quaternion);
        const p=edge.at(x+2.34,hallFloor+4.64,.271);
        box(hall,marble,p.x,p.y,p.z,.268,3.42,.253,edge.a);
        const q=edge.at(x+2.34,hallFloor+6.37,.32);
        box(hall,cream,q.x,q.y,q.z,.423,.295,.394,edge.a);
      }
    }
    const stage=group("hku_main_raised_stage",hall),stageY=hallFloor+.83;
    box(stage,doorDark,hallX,stageY-.41,33.28,15.84,.82,6.12);
    flat(stage,stageWood,rect(hallLeft+.98,hallRight-1.02,30.20,36.51),stageY);
    const PF=north(hallLeft+.48,hallRight-.55,30.54),opening=13.15;
    for(const s of [-1,1]){
      panel(stage,innerWhite,PF,PF.w*.5+s*(opening+1.2)*.5,(stageY+ceilingY)*.5,2.4,ceilingY-stageY,.15,.31);
      steps(stage,wood,v(hallX+s*7.04,hallFloor,29.29),v(hallX+s*7.04,stageY,30.48),1.04,5);
      floorRailing(stage,v(hallX+s*7.59,hallFloor,29.26),v(hallX+s*7.59,stageY,30.48),false,.22,.84);
      box(stage,marble,hallX+s*6.61,9.12,30.29,.338,7.72,.403);
    }
    box(stage,marble,hallX,12.9,30.28,13.73,.322,.43);
    box(stage,curtain,hallX,11.91,30.68,12.94,1.82,.17);
    for(let i=0;i<77;i++){
      const x=hallX+(i-38)*.166;
      box(stage,i%3===0?curtainShade:curtain,x,11.86,30.54,.111,1.71+.15*random(),.119);
      const outer=Math.abs(i-38)>25;
      box(stage,outer?curtainShade:curtain,x,(stageY+11.15)*.50,outer?31.12:34.92,.143,11.15-stageY,.113);
    }
    for(const [x,z] of [[hallX-6.88,32.8],[hallX+6.94,32.02]]){
      box(stage,softBlack,x,stageY+.33,z,.305,.663,.251);
    }
    const balcony=group("hku_main_loke_yew_balcony",hall);
    const galleryY=8.42,bz=2.64;
    box(balcony,doorDark,hallX,galleryY-.227,.085,16.55,.467,5.03);
    flat(balcony,parquet,rect(left,right,-2.38,bz),galleryY);
    for(let i=0;i<15;i++){
      const x=hallX+(i-7)*1.111;
      box(balcony,wood,x,galleryY+.43,bz,.941,.861,.221);
      box(balcony,woodEdge,x,galleryY+.43,bz+.131,.755,.593,.067);
      box(balcony,doorDark,x-.517,galleryY+.416,bz+.088,.087,.881,.119);
    }
    box(balcony,woodEdge,hallX,galleryY+.92,bz,16.79,.147,.367);
    box(balcony,innerWhite,hallX,10.75,-2.42,17.02,4.73,.346);
    for(const x of [hallX-5.98,hallX+5.98]){
      box(balcony,woodEdge,x,10.51,-2.215,1.18,1.59,.134);
      box(balcony,windowGlass,x,10.49,-2.138,.91,1.30,.055);
    }
    const hClock=new T.Mesh(new T.CircleGeometry(.45,40),dialMaterial);
    hClock.position.set(hallX,11.11,-2.195);balcony.add(hClock);

    // Two-level recessed ceiling panels, mouldings and luminaires.
    box(hallCeiling,innerWhite,hallX,ceilingY+.223,17.342,17.24,.47,39.64);
    for(let i=0;i<=5;i++){
      const x=left+.22+i*(right-left-.44)/5;
      box(hallCeiling,marble,x,ceilingY-.16,17.1,.138,.313,39.44);
      box(hallCeiling,stoneShade,x,ceilingY-.315,17.1,.054,.047,39.46);
    }
    for(let i=0;i<=13;i++){
      const z=northZ+.24+i*(southZ-northZ-.5)/13;
      box(hallCeiling,marble,hallX,ceilingY-.197,z,17.11,.286,.139);
      box(hallCeiling,stoneShade,hallX,ceilingY-.333,z,17.12,.047,.067);
      if(i>0&&i<13){
        for(const x of [hallX-3.29,hallX+3.29]){
          box(hallCeiling,lamp,x,ceilingY-.155,z+1.23,.49,.064,.67);
        }
        if(i%2===0){
          put(hallCeiling,rod,stoneShade,hallX,ceilingY-.032,z+1.05,.38,.087,.38);
          put(hallCeiling,rod,railDark,hallX,ceilingY-.076,z+1.05,.278,.039,.278);
        }
      }
    }
    const hallLighting=group("hku_main_hall_lighting",daylight);
    for(const z of [4.6,11.75,20.18,27.72,34.17]){
      const p=new T.PointLight("#fff0d4",248,18,2);p.position.set(hallX,12.34,z);hallLighting.add(p);
    }
  }
  const plaza=[[-46.7,-20.6],[-43.96,-35.63],[-37.8,-40.0],[-20.6,-40.6],[-19.82,-36.70],
    [17.04,-36.7],[17.02,-40.42],[32.01,-39.66],[44.28,-32.90],[45.47,-18.51],[40.83,-15.15],
    [14.05,-18.31],[5.05,-22.69],[-5.56,-22.66],[-14.68,-18.49]];
  flat(grounds,redStones,plaza,.013,3.83);
  for(const [x0,x1,z,d] of [[-42.17,-5.3,-20.03,1.53],[4.93,41.34,-18.57,1.62],[-6.02,5.48,-25.52,2.67]]){
    box(grounds,granite,(x0+x1)*.5,-.038,z,x1-x0,.235,d);
    flat(grounds,granite,rect(x0,x1,z-d/2,z+d/2),.087,2.93);
  }
  for(const [a,b] of [[[-38.3,-40.0],[-20.62,-40.53]],[[17.03,-40.37],[31.91,-39.71]],[[-43.9,-35.62],[-38.3,-40.0]]]){
    const e=face(b,a);
    panel(grounds,granite,e,e.w*.5,.43,e.w,.902,.027,.242);
    panel(grounds,cream,e,e.w*.5,.916,e.w+.07,.13,.042,.366);
  }
  if(!onMap){
    const terraceEdge=[[-43.96,-35.63],[-37.8,-40.0],[-20.6,-40.6],[-19.82,-36.70],
      [17.04,-36.7],[17.02,-40.42],[32.01,-39.66],[44.28,-32.90]];
    const lowerWest=[[-40.58,-50.14],[-22.49,-48.05],[-20.53,-40.58],[-37.8,-40.0],[-45.53,-42.97]];
    const lowerEast=[[19.66,-48.35],[34.89,-49.65],[42.33,-41.22],[32.01,-39.66],[17.16,-40.43]];
    flat(context,concrete,lowerWest,-4.88,4.05);
    flat(context,concrete,lowerEast,-4.88,4.05);
    for(let i=1;i<terraceEdge.length;i++){
      const F=face(terraceEdge[i],terraceEdge[i-1]);
      panel(context,wallGranite,F,F.w*.5,-2.38,F.w,4.77,0,.34);
      if(i!==4)floorRailing(context,F.at(.11,.071,.06),F.at(F.w-.09,.071,.06),false,.26,.86);
    }
    flat(context,concrete,[[-53.4,-47.42],[-47.10,-29.16],[-41.26,-18.6],[-42.00,50.95],
      [-51.54,54.17],[-55.02,43.28],[-52.59,-28.19]],-.341,4.7);
    flat(context,concrete,[[41.74,-17.66],[44.62,-30.46],[54.13,-31.33],[59.38,-26.11],
      [53.83,-11.42],[52.18,30.0],[54.83,47.43],[41.62,50.75]],-.279,4.7);
    const westPath=[[-44.1,-20.5,-.18],[-46.31,6.32,3.77],[-46.76,19.3,4.84],[-45.15,43.74,5.13],[-43.32,54.66,5.58]];
    const eastPath=[[47.94,-32.9,-2.97],[46.37,-15.56,-.61],[48.27,5.8,3.33],[47.73,30.2,5.43],[48.57,48.64,8.41]];
    for(const route of [westPath,eastPath])for(let i=1;i<route.length;i++){
      const [x,z,y]=route[i-1],[b,c,h]=route[i],axis=v(c-z,0,x-b).normalize();
      const A=v(x,y,z),B=v(b,h,c),L=A.clone().addScaledVector(axis,2.1),R=B.clone().addScaledVector(axis,2.1);
      quad(context,concrete,L,R,B.clone().addScaledVector(axis,-2.1),A.clone().addScaledVector(axis,-2.1),3.43);
      const C=L.clone().add(v(0,-1.79,0)),D=R.clone().add(v(0,-1.79,0));
      quad(context,wallGranite,R,L,C,D,2.82);
      quad(context,wallGranite,L,R,D,C,2.82);
      if(i!==1)floorRailing(context,L,R,false,.26,1.03);
    }
    for(const [x,z,h,r] of [[-30.0,-20.72,7.99,.81],[-24.37,-20.52,9.42,.90],[-17.86,-21.17,8.25,.90],
      [15.98,-20.95,8.77,.87],[21.42,-19.93,7.86,.83],[27.79,-20.09,9.2,.92]]){
      const p=plants;
      put(p,rod,granite,x,.299,z,.528,.592,.528);
      put(p,rod,soil,x,.617,z,.463,.052,.463);
      palm(p,x,.61,z,h,r);
    }
    for(const [x,z,r] of [[-37.9,-32.71,.91],[-31.91,-35.12,.81],[-25.2,-34.65,.73],[-17.7,-34.75,.64],
      [18.2,-36.05,.71],[24.63,-35.58,.74],[30.65,-35.41,.73],[36.54,-31.34,.81]]){
      put(plants,columnGeo,planted,x,.26,z,.36,.52,.36);
      put(plants,rod,soil,x,.519,z,.311,.026,.311);bush(plants,x,.516,z,r);
    }
    for(const [x,z] of [[-26.43,-26.16],[21.44,-26.27],[-41.19,-23.67],[34.77,-27.44]]){
      bar(plants,railDark,v(x,0,z),v(x,3.24,z),.058);
      box(plants,railDark,x,3.13,z,.331,.49,.334);
      box(plants,cream,x,3.14,z,.304,.362,.305);
      box(plants,lamp,x,3.14,z,.278,.324,.279);
    }
    for(const [x,z,w] of [[-41.93,-25.48,2.81],[-23.39,-29.78,2.16],[17.53,-31.28,2.36],[36.08,-25.27,2.49]]){
      box(plants,doorDark,x,.487,z,w,.087,.526);
      for(const s of [-1,1])box(plants,railDark,x+s*w*.31,.226,z,.145,.452,.472);
      box(plants,wood,x,.799,z+.248,w,.39,.084);
    }
    for(const [x,y,z,power] of [[-30,5.3,-24.72,720],[-11.7,9.43,-25,1170],[11.21,9.31,-24.81,940],
      [28,5.92,-20.83,657],[-.29,19.38,-24.10,535],[-.29,4.87,-25.52,490]]){
      const L=new T.PointLight("#ffdbae",power*.55,31,2);L.position.set(x,y,z);night.add(L);
    }
  }

  for(const {p,m,positions,idx,uv} of facets.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(positions,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);g.computeVertexNormals();
    const o=new T.Mesh(g,m);o.castShadow=!onMap;o.receiveShadow=!onMap;p.add(o);
  }
  for(const {p,g,m,poses} of batches.values()){
    const o=new T.InstancedMesh(g,m,poses.length);
    poses.forEach((matrix,i)=>o.setMatrixAt(i,matrix));
    o.computeBoundingBox();o.castShadow=!onMap;o.receiveShadow=!onMap;p.add(o);
  }
  root.userData.courtRings=courts;
  root.userData.detailViews={
    front:{target:[-3.6,12.1,.6],theta:-2.88,phi:1.37,span:56,frameWidth:113},
    overview:{target:[.2,10.3,10.9],theta:-2.66,phi:.665,span:99,frameWidth:115,
      mobile:{target:[-.4,9.2,13],frameWidth:127}},
    clock:{target:[-.32,24.75,-20.8],theta:2.80,phi:1.34,span:29,frameWidth:39},
    court:{target:[-15.79,8.96,2.44],theta:2.48,phi:1.91,distance:6.72,fieldOfView:81,
      mobile:{target:[-15.82,8.99,2.39],theta:2.46,distance:6.79,fieldOfView:87}},
    entry:{target:[-.32,3.25,-20.45],theta:PI,phi:1.71,distance:10.92,fieldOfView:59,
      mobile:{target:[-.32,3.24,-20.51],distance:12.55,fieldOfView:60}},
    hall:{target:[.8,8.0,23.4],theta:PI,phi:1.63,distance:22.0,fieldOfView:54,
      mobile:{target:[.72,8.23,23.4],distance:21.82,fieldOfView:65},exposure:1.07,lightScale:[.50,.14,.18]},
    night:{target:[0,10.35,-13.25],theta:-2.84,phi:1.32,span:57,frameWidth:109,exposure:1.03,lightScale:[.40,.23,.28]}
  };
  root.userData.setPreviewView=view=>{
    context.visible=!onMap&&["overview","entry"].includes(view);
    daylight.visible=!onMap&&["hall","entry"].includes(view);
    night.visible=!onMap&&view==="night";
  };
  root.userData.setPreviewView("map");
  return root;
};
