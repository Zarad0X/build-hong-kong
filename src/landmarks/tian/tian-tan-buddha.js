window.buildTianTanBuddha = (detail="studio") => {
  const T=window.THREE,map=detail==="map";
  const root=new T.Group();
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const lerp=T.MathUtils.lerp,blend=T.MathUtils.smoothstep;
  const tau=2*Math.PI, clamp=T.MathUtils.clamp;
  const range=n=>Array.from({length:n},(_,i)=>i);
  const boxGeo=new T.BoxGeometry(1,1,1);
  const tubeGeo=new T.CylinderGeometry(1,1,1,map?7:13);
  const ballGeo=new T.SphereGeometry(1,map?9:19,map?5:12);
  const rockGeo=new T.IcosahedronGeometry(1,0);
  const leaves=new T.IcosahedronGeometry(1,map?0:1);
  const finial=new T.SphereGeometry(1,10,6);
  const up=v(0,1,0), dummy=new T.Object3D(), instances=new Map();
  const area = (name,p=root) => {
    const o=new T.Group();
    o.name=name;
    p.add(o);
    return o;
  };
  const floor=42.82, tier2=floor+3.15, mezz=floor+5.58, seat=floor+7.6;
  const landscape=area("tian_muk_yue_terrain");
  const planting=area("tian_muk_yue_planting");
  const deck=area("tian_terrace_centre");
  const podium=area("tian_granite_podium",deck);
  const lotus=area("tian_lotus_throne",deck);
  const offerings=area("tian_six_devas",deck);
  const stairs=area("tian_main_stair");
  const publicCourt=area("tian_ngong_ping_piazza");
  const upperLights=area("tian_night");

  let state=83652183;
  function rnd(){
    state=(Math.imul(1664525,state)+1013904223)>>>0;
    return state/4294967296;
  }
  function texture(w,h,draw){
    const canvas=document.createElement("canvas");
    canvas.width=w;
    canvas.height=h;
    draw(canvas.getContext("2d"),w,h);
    const tex=new T.CanvasTexture(canvas);
    tex.colorSpace=T.SRGBColorSpace;
    tex.anisotropy=map?2:8;
    tex.wrapS=tex.wrapT=T.RepeatWrapping;
    return tex;
  }
  const material=(c,roughness=.87,extra={})=>new T.MeshStandardMaterial({color:c,roughness,...extra});
  function stoneMasonry(a,b,rows=8,cols=9){
    return texture(256,256,(c,w,h)=>{
      c.fillStyle=b;
      c.fillRect(0,0,w,h);
      const w0=w/cols,h0=h/rows;
      for(const j of range(rows))for(let i=-1;i<=cols;i++){
        const gain=.82+rnd()*.22;
        const s=a.map(x=>Math.round(x*gain));
        c.fillStyle="rgb("+s.join(",")+")";
        c.fillRect(w0*(i+(j%2)*.5)+.6,j*h0+.7,w0-1.2,h0-1.2);
      }
      for(let i=0;i<4500;i++){
        const t=.27+rnd()*1.32;
        c.fillStyle=rnd()<.5?"rgba(244,235,213,.21)":"rgba(40,40,35,.16)";
        c.fillRect(rnd()*w,rnd()*h,t,t);
      }
    });
  }
  const flush=material("#d7d1bb",.89), white=material("#c9c8b7",.87), pale=material("#e2dfcd",.85);
  const gray=material("#b3ad9d",.90), darkStone=material("#827c6d",.91);
  const granite=material("#a59f8c",.92,{map:stoneMasonry([192,178,148],"#97927d",7,8)});
  const ringRock=material("#b3a897",.91,{map:stoneMasonry([184,167,140],"#c4b8a3",7,9)});
  const pinkSandstone=material("#dbc8b4",.92,{map:stoneMasonry([223,198,178],"#bdb09f",7,8)});
  const pathStone=material("#dcd1c1",.92,{map:stoneMasonry([211,191,172],"#aea298",7,7)});
  const slate=material("#898879",.90);
  const deep=material("#494943",.95);
  const road=material("#878475",.96,{map:stoneMasonry([158,154,141],"#9d998c",17,15)});
  const ink=material("#42483e",.78);
  const vermilion=material("#932d24",.83);
  const gold=material("#b28a46",.61,{metalness:.34});
  const pot=material("#39534b",.49,{metalness:.21});
  const bronze=material("#706052",.62,{metalness:.23});
  const bronzeEdge=material("#8b745a",.56,{metalness:.29});
  const bronzeDark=material("#504539",.64,{metalness:.24});
  const darkerMetal=material("#4e483f",.82,{metalness:.36});
  const jade=material("#426655",.54,{metalness:.17});
  const bark=material("#625944",.96);
  const lamp=material("#f0c092",.70,{emissive:"#eab571",emissiveIntensity:.63});
  const treeMat=["#496048","#596945","#3c523c","#516650","#627548","#708050","#415341","#5d7149","#3e5847"].map(c=>material(c,.96));
  const petals=["#b47974","#e6c6a8","#c48987","#7f5e88"].map(c=>material(c,.81));

  function inst(parent,g,m,p,s,rotation=0){
    const key=parent.id+":"+g.id+":"+m.id;
    if(!instances.has(key))instances.set(key,{parent,g,m,transforms:[]});
    dummy.position.copy(p);dummy.scale.copy(s);
    if(typeof rotation==="number")dummy.rotation.set(0,rotation,0);
    else dummy.quaternion.copy(rotation);
    dummy.updateMatrix();
    instances.get(key).transforms.push(dummy.matrix.clone());
  }
  function box(p,m,x,y,z,w,h,d,a=0){
    inst(p,boxGeo,m,v(x,y,z),v(w,h,d),a);
  }
  function tube(p,m,x,y,z,r,height){
    inst(p,tubeGeo,m,v(x,y,z),v(r,height,r));
  }
  function ball(p,m,x,y,z,w,h,d,a=0){
    inst(p,ballGeo,m,v(x,y,z),v(w,h,d),a);
  }
  function beam(p,m,a,b,w,d=w,g=boxGeo){
    const q=b.clone().sub(a),len=q.length();
    if(len<1e-4)return;
    const rot=new T.Quaternion().setFromUnitVectors(up,q.divideScalar(len));
    inst(p,g,m,a.clone().lerp(b,.5),v(w,len,d),rot);
  }
  function mesh(p,g,m,shadow=true){
    const o=new T.Mesh(g,m);
    o.castShadow=!map&&shadow&&!m.transparent;
    o.receiveShadow=!map;
    p.add(o);
    return o;
  }
  function face(p,x,z,a=0){
    const c=Math.cos(a),s=Math.sin(a);
    return {
      origin:[x,z],angle:a,group:p,
      at:(u,y,d=0)=>v(x+c*u+s*d,y,z-s*u+c*d),
      box:(m,u,y,d,w,h,w0)=>box(p,m,x+c*u+s*d,y,z-s*u+c*d,w,h,w0,a)
    };
  }
  function interpolate(array,t){
    const l=array.length-1, f=clamp(t,0,1)*l;
    const i=Math.min(l-1,Math.floor(f)), s=f-i;
    return array[i].map((p,k)=>{
      const a=array[Math.max(0,i-1)][k],b=p,c=array[i+1][k],d=array[Math.min(l,i+2)][k];
      return .5*((-a+3*b-3*c+d)*s**3+(2*a-5*b+4*c-d)*s*s+(-a+c)*s+2*b);
    });
  }
  function sample(profile,y){
    const last=profile.length-1;
    let i=0;
    while(i<last-1&&y>profile[i+1][0])i++;
    return interpolate(profile,(i+clamp((y-profile[i][0])/(profile[i+1][0]-profile[i][0]),0,1))/last);
  }
  function skin(n,m,point,capped=false){
    const pos=[],uv=[],idx=[];
    for(let i=0;i<=m;i++)for(let j=0;j<n;j++){
      const p=point(j*tau/n,i/m);
      pos.push(p.x,p.y,p.z);
      uv.push(j/n,i/m);
      if(i<m){
        const a=i*n+j,b=i*n+(j+1)%n,c=b+n,d=a+n;
        idx.push(a,b,c,a,c,d);
      }
    }
    if(capped){
      for(const end of [0,m]){
        const start=end*n,center=v(0,0,0);
        for(const j of range(n))center.add(v(...pos.slice(3*(start+j),3*(start+j)+3)));
        center.divideScalar(n);
        const tip=pos.length/3;
        pos.push(...center.toArray());uv.push(.5,end/m);
        for(let j=0;j<n;j++){
          const k=start+j,q=start+(j+1)%n;
          idx.push(tip,end===0?q:k,end===0?k:q);
        }
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);g.computeVertexNormals();
    return g;
  }
  function loft(profile,n,m,ripple=()=>0){
    return skin(n,m,(a,t)=>{
      const y=lerp(profile[0][0],profile[profile.length-1][0],t);
      const [,xR,z0,frontR,backR,x0=0]=sample(profile,y);
      const s=Math.sin(a),c=Math.cos(a);
      const x=x0+xR*s,z=z0+(c>=0?frontR:backR)*c;
      const d=ripple(x,y,z,a);
      return v(x+.14*d*s,y,z+d*c);
    },true);
  }
  function sweep(path,n,m,wrinkle=()=>0,guide=v(1,0,0)){
    return skin(n,m,(a,t)=>{
      const [x,y,z,rx,rz]=interpolate(path,t);
      const [x0,y0,z0]=interpolate(path,t-.002),[x1,y1,z1]=interpolate(path,t+.002);
      const tang=v(x1-x0,y1-y0,z1-z0).normalize();
      const basis=Math.abs(tang.dot(guide))<.96?guide:v(0,0,1);
      const perp=basis.clone().addScaledVector(tang,-basis.dot(tang)).normalize();
      const other=perp.clone().cross(tang).normalize();
      const fold=wrinkle(t,a);
      return v(x,y,z).addScaledVector(perp,Math.sin(a)*Math.max(.008,rx+fold))
        .addScaledVector(other,Math.cos(a)*Math.max(.008,rz+fold));
    },true);
  }
  function pipe(p,m,path,r=.07,n=9){
    if(path.length===2){beam(p,m,v(...path[0]),v(...path[1]),r,r,tubeGeo);return;}
    const curve=new T.CatmullRomCurve3(path.map(x=>v(...x)),false,"centripetal");
    mesh(p,new T.TubeGeometry(curve,Math.min(96,Math.max(6,path.length*4)),r,n,false),m);
  }
  const sculpt={T,map,v,tau,material,mesh,inst,pipe,loft,sweep,skin,sample,interpolate,texture};

  function pol(x,z,r,a,y){
    return v(x+r*Math.sin(a),y,z+r*Math.cos(a));
  }
  function disk(p,m,x,z,y,r,height,segments=map?48:108,inside=0){
    if(inside){
      const pos=[],uv=[],tri=[];
      for(let i=0;i<=segments;i++){
        const a=tau*i/segments;
        for(const s of [inside,r]){
          const q=pol(x,z,s,a,y);
          pos.push(...q.toArray());uv.push(q.x/5,q.z/5);
        }
        if(i<segments){
          const j=i*2;
          tri.push(j,j+1,j+2,j+1,j+3,j+2);
        }
      }
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
      g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
      g.setIndex(tri);g.computeVertexNormals();
      return mesh(p,g,m,false);
    }
    const g=new T.CylinderGeometry(r,r,height,segments,1,false);
    const uv=g.attributes.uv,positions=g.attributes.position;
    for(let i=0;i<uv.count;i++){
      if(i<(segments+1)*2)uv.setXY(i,uv.getX(i)*r*.90,uv.getY(i)*height*.23);
      else uv.setXY(i,(x+positions.getX(i))/5,(z+positions.getZ(i))/5);
    }
    const diskMesh=mesh(p,g,m);
    diskMesh.position.set(x,y-height/2,z);
    return diskMesh;
  }
  function ringLine(p,m,x,z,y,r,w,n=map?54:96,start=0,end=tau){
    for(let i=0;i<n;i++){
      const a=lerp(start,end,i/n), b=lerp(start,end,(i+1)/n);
      beam(p,m,pol(x,z,r,a,y),pol(x,z,r,b,y),w,w);
    }
  }
  function signed(a){return Math.atan2(Math.sin(a),Math.cos(a));}
  function railing(p,x,z,a,y,r,floorWidth,skip=()=>false){
    const n=Math.round(tau*r/floorWidth);
    for(let i=0;i<n;i++){
      const b=a+tau*i/n,c=a+tau*(i+1)/n,m=(b+c)/2;
      const q=pol(x,z,r,b,y);
      if(!skip(b)){
        box(p,pale,q.x,y+.322,q.z,.228,.644,.227,b);
        box(p,gray,q.x,y+.064,q.z,.294,.128,.261,b);
        tube(p,white,q.x,y+.670,q.z,.129,.10);
        if(!map)inst(p,finial,pale,v(q.x,y+.751,q.z),v(.108,.099,.111));
      }
      if(skip(m))continue;
      const d=pol(x,z,r,c,y);
      beam(p,flush,q.clone().add(v(0,.154,0)),d.clone().add(v(0,.154,0)),.118,.15);
      beam(p,pale,q.clone().add(v(0,.565,0)),d.clone().add(v(0,.565,0)),.104,.129);
      beam(p,gray,q.clone().add(v(0,.247,0)),d.clone().add(v(0,.247,0)),.081,.124);
      for(const s of [0.21,.4,.60,.79]){
        const o=q.clone().lerp(d,s),a0=map?.068:.088;
        box(p,white,o.x,y+.384,o.z,a0,.295,.115,m);
        if(!map)box(p,pale,o.x,y+.442,o.z,.161,.075,.110,m);
      }
    }
  }
  const panelGeometry=new T.PlaneGeometry(1,1);
  function inscription(f,u,y,z,w,h,lines,{bg="#9f553e",color="#eed6a4",font="Songti TC, Noto Serif CJK TC, serif"}={}){
    const pic=texture(576,Math.round(clamp(576*h/w,112,512)),(c,ww,hh)=>{
      c.fillStyle=bg;c.fillRect(0,0,ww,hh);
      c.strokeStyle=color;c.lineWidth=2.3;c.strokeRect(5,5,ww-10,hh-10);
      for(let i=0;i<lines.length;i++){
        c.fillStyle=color;c.textAlign="center";c.textBaseline="middle";
        c.font="600 "+(.60*hh/lines.length)+"px "+font;
        c.fillText(lines[i],ww/2,(i+.5)*hh/lines.length,ww*.87);
      }
    });
    const point=f.at(u,y,z);
    inst(f.group,panelGeometry,material("#ffffff",.76,{map:pic}),point,v(w,h,1),f.angle);
  }
  // Granite rings and three circulation levels, registered to the foot of the hill.
  function buildTerraces(){
    const topR=26.26, secondR=16.02, highR=11.91;
    disk(podium,granite,0,0,floor-.21,topR-.08,4.55);
    disk(podium,slate,0,0,floor-3.81,topR+.09,.22);
    disk(podium,white,0,0,floor-.95,topR+.13,.29);
    disk(podium,flush,0,0,floor-.37,topR+.24,.30);
    disk(podium,pinkSandstone,0,0,floor,topR,.22);
    disk(podium,ringRock,0,0,tier2-.31,secondR-.20,tier2-floor-.25);
    disk(podium,pale,0,0,tier2-.19,secondR+.12,.21);
    disk(podium,pinkSandstone,0,0,tier2,secondR,.19);
    disk(podium,ringRock,0,0,mezz-.35,highR-.21,mezz-tier2-.24);
    disk(podium,white,0,0,mezz-.19,highR+.11,.24);
    disk(podium,pinkSandstone,0,0,mezz,highR,.18);
    if(!map){
      const cut=(r,n,base)=>{
        for(let j=0;j<n;j++){
          const a=tau*j/n;
          const x=pol(0,0,r-.76,a,base),z=pol(0,0,r+.012,a,base);
          beam(podium,gray,x,z,.010,.019);
        }
      };
      for(const [r,y,n] of [[26.2,floor+.006,110],[15.92,tier2+.006,83],[11.85,mezz+.006,68]])cut(r,n,y);
      for(const r of [21.60,23.66,25.98])ringLine(podium,gray,0,0,floor+.007,r,.024,132);
      for(const r of [14.41,15.71])ringLine(podium,gray,0,0,tier2+.007,r,.023,100);
    }
    railing(podium,0,0,.02,floor,topR-.26,1.19,a=>Math.abs(signed(a))<.153);
    railing(podium,0,0,.02,tier2,secondR-.34,1.12,a=>Math.abs(signed(a))<.255||Math.abs(Math.abs(signed(a))-1.45)<.186);
    railing(podium,0,0,.009,mezz,highR-.26,1.03,a=>Math.abs(signed(a))<.31);

    // Low oval openings in the lower gallery and the recessed red doors above.
    for(let i=0;i<30;i++){
      const a=tau*i/30;
      if(Math.abs(signed(a))<.28||Math.abs(Math.abs(signed(a))-1.45)<.18)continue;
      const q=pol(0,0,secondR-.16,a,floor+1.18);
      ball(podium,white,q.x,q.y,q.z,.50,.258,.105,a);
      const c=pol(0,0,secondR-.062,a,q.y);
      ball(podium,deep,c.x,c.y,c.z,.382,.168,.079,a);
    }
    for(const a of [-1.92,-1.14,-.43,0,.43,1.14,1.92,Math.PI]){
      const p=pol(0,0,highR-.174,a,tier2+.04);
      const f=face(podium,p.x,p.z,a);
      f.box(deep,0,tier2+.950,.026,2.16,1.84,.081);
      f.box(vermilion,0,tier2+.83,.072,1.84,1.57,.068);
      for(const s of [-1,1]){
        f.box(bronzeDark,s*.867,tier2+.87,.104,.055,1.67,.031);
        f.box(gold,s*.142,tier2+.906,.125,.062,.11,.049);
      }
      f.box(darkStone,0,tier2+1.741,.135,2.07,.148,.208);
      if(a===0&&!map)inscription(f,0,tier2+1.64,.192,1.79,.205,["天壇大佛"]);
    }
  }
  buildTerraces();

  const petalPoint=(a,t)=>{
    const b=Math.pow(Math.sin(Math.PI*clamp(t,.003,.998)),.61), w=(.73+.38*t)*b;
    const n=Math.cos(a);
    const x=Math.sin(a)*w;
    const thickness=(.18+.32*t)*b;
    const curve=-.46+.84*t+.21*Math.sin(t*Math.PI);
    const veins=.045*Math.cos(x*23+t*.9)*Math.max(0,n)*b;
    const z=curve+thickness*n+veins+.09*t**7;
    return v(x,t,z);
  };
  const flowerShape=skin(map?14:27,map?11:28,petalPoint,true);
  const smallFlower=skin(map?8:15,map?6:12,petalPoint,true);
  function flowersAround(p,x,y,z,r,w,h,depth,m,count,phase=.0){
    for(let i=0;i<count;i++){
      const a=tau*(i/count+phase);
      const pos=pol(x,z,r,a,y);
      inst(p,w<.45?smallFlower:flowerShape,i%9===0?bronzeEdge:m,pos,v(w,h,depth),a);
    }
  }
  disk(lotus,bronzeDark,0,0,seat-.20,9.66,1.28);
  disk(lotus,bronzeDark,0,0,seat-.05,9.74,.235);
  disk(lotus,bronze,0,0,seat+.001,9.42,.131);
  flowersAround(lotus,0,seat-1.99,0,9.80,1.21,2.30,1.48,bronze,28);
  flowersAround(lotus,0,seat-1.99,0,9.01,.775,.87,1.14,bronzeDark,40,.0131);
  if(!map){
    for(const [radius,y] of [[9.58,seat-.13],[9.58,seat-.195],[9.29,seat-1.69],[9.39,seat-.34]])ringLine(lotus,bronzeEdge,0,0,y,radius,.027,132);
    for(const i of range(29)){
      const a=tau*i/29;
      const q=pol(0,0,9.55,a,seat-.335);
      ball(lotus,bronzeEdge,q.x,q.y,q.z,.066,.061,.059);
    }
  }
  window.sculptTianTanBuddha(sculpt,deck,seat);

  function deva(kind,a,index){
    const q=pol(0,0,23.48,a,floor);
    const p=area("tian_offering_"+kind,offerings);
    p.position.copy(q);
    p.rotation.y=a+Math.PI;
    const base=0.57;
    const alloy=material(index%2===0?"#886345":"#846649",.49,{metalness:.36});
    const ornament=material("#a07b55",.50,{metalness:.33});
    const dif=material("#634a35",.55,{metalness:.26});
    const scale=[1.00,.98,1.01,1.00,1.04,1.02][index];
    p.scale.setScalar(scale);
    disk(p,granite,0,0,.161,1.57,.16,35);
    disk(p,dif,0,0,.615,1.27,.39,40);
    disk(p,alloy,0,0,.745,1.18,.155,40);
    flowersAround(p,0,.415,0,1.03,.233,.35,.339,alloy,19);
    flowersAround(p,0,.206,0,1.17,.251,.28,.324,alloy,19,.024);
    flowersAround(p,0,.655,0,.992,.203,.26,.27,alloy,16,.016);
    disk(p,alloy,0,0,.9,.996,.18,40);

    const flip=index%2===0?1:-1;
    const anatomy=(path,loops=map?10:26,rows=map?9:30,m=alloy,wrinkle)=>
      mesh(p,sweep(path,loops,rows,wrinkle),m);
    const skirt=[
      [.845,.68,-.06,.62,.52],[.98,.73,-.11,.66,.66],[1.135,.70,-.14,.62,.61],
      [1.37,.56,-.11,.54,.55],[1.67,.45,-.12,.45,.47],[1.91,.41,-.14,.37,.41],[2.02,.38,-.14,.37,.36]
    ];
    mesh(p,loft(skirt,map?20:44,map?19:46,(x,y,z,t)=>.058*Math.sin(t*12+Math.sin(y*4))+.019*Math.cos(t*21-y*5.1)),alloy);
    anatomy([[flip*.35,1.53,.15,.39,.36],[flip*.52,1.66,.44,.35,.36],[flip*.57,1.76,.64,.247,.233],[flip*.62,1.50,.80,.215,.19],
      [flip*.64,1.04,.68,.186,.216],[flip*.60,.92,.92,.227,.13]],map?12:25,map?12:38,alloy,(s,t)=>.042*Math.sin(8.3*t+s*11));
    anatomy([[-flip*.24,1.36,.16,.346,.345],[-flip*.39,1.15,.51,.292,.241],[-flip*.41,1.00,.76,.264,.165],[-flip*.22,.93,.97,.075,.09]]);
    const body=[
      [1.72,.37,-.15,.301,.30],[1.97,.38,-.14,.332,.29],[2.18,.39,-.12,.343,.28],
      [2.43,.47,-.10,.363,.32],[2.65,.52,-.075,.343,.31],[2.79,.38,-.06,.261,.261],
      [2.90,.21,-.01,.204,.223]
    ];
    mesh(p,loft(body,map?16:43,map?14:41,(x,y,z,t)=>.041*Math.sin(9*t-y*8)*(Math.abs(x)+.32)),alloy);
    const headCenter=[.05*flip,3.17,.032];
    const neck=loft([[2.75,.148,0,.169,.148],[2.92,.16,.039,.17,.17],[3.04,.169,.065,.174,.161]],map?13:24,17,()=>0);
    mesh(p,neck,alloy);
    const head=[
      [2.95,.047,.14,.077,.086,headCenter[0]],[3.015,.192,.068,.221,.196,headCenter[0]],
      [3.15,.251,.032,.243,.22,headCenter[0]],[3.29,.265,.011,.271,.236,headCenter[0]],
      [3.45,.245,-.03,.238,.231,headCenter[0]],[3.54,.169,-.037,.159,.166,headCenter[0]]
    ];
    mesh(p,loft(head,map?18:50,map?16:44,(x,y,z,t)=>{
      const broad=Math.max(0,Math.cos(t));
      return broad*.073*Math.exp(-(((x-headCenter[0])/.079)**2)-(((y-3.225)/.097)**2));
    }),alloy);
    ball(p,dif,headCenter[0],3.49,-.04,.246,.192,.238);
    ball(p,dif,headCenter[0]-.032*flip,3.665,-.105,.167,.177,.166);
    tube(p,ornament,headCenter[0],3.634,-.065,.178,.069);
    ball(p,ornament,headCenter[0],3.77,-.11,.085,.11,.09);
    for(const side of [-1,1]){
      ball(p,alloy,side*.255+headCenter[0],3.206,-.004,.055,.103,.057);
      ball(p,ornament,side*.26+headCenter[0],3.127,.031,.054,.074,.043);
      if(!map){
        pipe(p,dif,[[headCenter[0]+side*.08,3.274,.267],[headCenter[0]+side*.145,3.265,.251],[headCenter[0]+side*.201,3.271,.207]],.0095,6);
        pipe(p,dif,[[headCenter[0]+side*.048,3.115,.267],[headCenter[0],3.12,.281]],.009,5);
      }
    }

    const reach={
      flower:[-.14,3.13,1.10],incense:[-.10,3.22,1.09],lamp:[.16,3.03,1.12],
      ointment:[-.16,2.97,1.19],fruit:[-.16,3.02,1.18],music:[.29,2.38,.71]
    }[kind];
    const upArm=kind==="flower"||kind==="incense";
    const leftW=reach[0]-.19,rightW=reach[0]+.22;
    const [cx,cy,cz]=reach;
    const arm=(s,x)=>{
      const palmY=cy-.09, elbowY=cy-(upArm?.42:.58);
      const elbowX=s*(upArm?.61:.60), elbowZ=.408+(upArm?.19:.05);
      const points=[[s*.402,2.61,.015,.193,.184],[s*.55,2.46,.244,.157,.148],
        [elbowX,elbowY,elbowZ,.134,.130],[x+s*.080,palmY-.13,cz-.25,.113,.092],
        [x,palmY,cz-.075,.091,.084]];
      anatomy(points,map?13:23,map?15:44);
      ball(p,alloy,x,palmY+.032,cz,.130,.071,.204);
      for(let i=0;i<4;i++){
        const w=x-.09+i*.056;
        if(!map)anatomy([[w,palmY+.050,cz-.005,.032,.031],[w+.019*s,palmY+.065,cz+.111,.033,.026],[w+.008*s,palmY+.115,cz+.147,.021,.022]],9,13);
      }
      if(!map){
        ball(p,ornament,x+s*.080,palmY-.12,cz-.25,.127,.043,.115);
        pipe(p,ornament,[[s*.504,2.55,.13],[s*.51,2.18,.494],[s*.37,1.75,.62],[s*.42,1.112,.62]],.045,9);
      }
    };
    arm(-1,leftW);
    arm(1,rightW);
    if(!map){
      for(const j of range(3)){
        const arc=range(12).map(i=>{
          const a=.55+Math.PI*1.63*i/11;
          return [.42*Math.cos(a),2.59-.254*j-.115*Math.sin(a),.35+.11*Math.sin(a)];
        });
        pipe(p,ornament,arc,.023,6);
      }
      for(const j of range(6))ball(p,ornament,-.19+j*.074,2.11+.007*j,.205,.031,.034,.036);
    }
    const dish=(radius,yOff=.02)=>{
      return disk(p,ornament,cx,cz,cy+yOff,radius,.069,26);
    };
    if(kind==="flower"){
      dish(.273);
      tube(p,alloy,cx,cy+.16,cz,.033,.310);
      flowersAround(p,cx,cy+.23,cz,.073,.103,.263,.15,ornament,7);
      tube(p,gold,cx,cy+.28,cz,.095,.123);
    }
    if(kind==="incense"){
      dish(.28);
      ball(p,alloy,cx,cy+.125,cz,.242,.10,.20);
      for(const s of [-1,0,1]){
        beam(p,bronzeEdge,v(cx+s*.079,cy+.15,cz),v(cx+s*.115,cy+.493,cz+.02),.011,.011,tubeGeo);
      }
    }
    if(kind==="lamp"){
      dish(.30);
      tube(p,alloy,cx,cy+.162,cz,.083,.312);
      disk(p,ornament,cx,cz,cy+.341,.173,.067,24);
      ball(p,gold,cx,cy+.463,cz,.042,.133,.048);
    }
    if(kind==="ointment"){
      dish(.233);
      ball(p,alloy,cx,cy+.215,cz,.151,.214,.148);
      disk(p,ornament,cx,cz,cy+.376,.156,.058,24);
      ball(p,gold,cx,cy+.4,cz,.043,.058,.045);
    }
    if(kind==="fruit"){
      dish(.323);
      for(let i=0;i<6;i++){
        const a=tau*i/6;
        ball(p,ornament,cx+.155*Math.cos(a),cy+.138,cz+.148*Math.sin(a),.092,.085,.089);
      }
      ball(p,gold,cx,cy+.247,cz,.102,.094,.087);
    }
    if(kind==="music"){
      const orient=new T.Quaternion().setFromAxisAngle(v(0,0,1),-.96);
      inst(p,ballGeo,ornament,v(cx-.24,cy-.112,cz+.04),v(.23,.40,.09),orient);
      beam(p,ornament,v(cx-.12,cy+.028,cz+.07),v(cx+.45,cy+.69,cz+.09),.078,.053);
      for(const t of [-1,1])for(const o of [0,.101]){
        box(p,gold,cx+.43+.024*t,cy+.67+o,cz+.069,.135,.048,.033,-.04);
      }
      if(!map)for(let i=0;i<3;i++)beam(p,dif,v(cx-.305+i*.028,cy-.17,cz+.125),v(cx+.409+i*.018,cy+.65,cz+.121),.009);
    }
    if(!map){
      const border=face(p,0,-1.34,Math.PI);
      border.box(bronzeDark,0,.15,.05,.64,.17,.040);
      const labels={flower:"花",incense:"香",lamp:"燈",ointment:"塗",fruit:"果",music:"樂"};
      inscription(border,0,.173,.081,.49,.119,[labels[kind]],{bg:"#6a5140",color:"#ceb38a"});
      for(let i=0;i<16;i++){
        const a=tau*i/16;
        const r=1.45,y=.16, q=pol(0,0,r,a,y);
        tube(p,ornament,q.x,y+.31,q.z,.033,.618);
        ball(p,ornament,q.x,y+.65,q.z,.053,.045,.055);
      }
      ringLine(p,dif,0,0,.635,1.45,.032,42);
      ringLine(p,dif,0,0,.271,1.45,.026,42);
    }
  }

  const reliefs=[["incense",-1.18],["ointment",-.90],["music",-.62],["fruit",.62],["lamp",.87],["flower",1.136]];
  reliefs.forEach(([kind,a],i)=>deva(kind,a,i));

  function stairRail(p,f,u,y0,z0,y1,z1,{half=false}={}){
    const run=Math.abs(z1-z0);
    const intervals=Math.max(1,Math.round(run/(half?1.45:1.7)));
    for(let i=0;i<intervals;i++){
      const t=i/intervals,s=(i+1)/intervals;
      const a=f.at(u,lerp(y0,y1,t),lerp(z0,z1,t));
      const b=f.at(u,lerp(y0,y1,s),lerp(z0,z1,s));
      const cap=half?.67:.76;
      beam(p,white,a.clone().add(v(0,cap,0)),b.clone().add(v(0,cap,0)),.126,.182);
      beam(p,gray,a.clone().add(v(0,.133,0)),b.clone().add(v(0,.133,0)),.160,.214);
      const c=a.clone().lerp(b,.47);
      f.box(pale,u,a.y+.420,lerp(z0,z1,t),.192,.809,.201);
      f.box(gray,u,a.y+.832,lerp(z0,z1,t),.226,.086,.229);
      if(!map)inst(p,finial,pale,v(a.x,a.y+.903,a.z),v(.095,.115,.092));
      for(const offset of (map?[0]:[-.19,.02,.22])){
        const q=c.clone().lerp(offset<0?a:b,Math.abs(offset));
        box(p,flush,q.x,q.y+.420,q.z,.082,.465,.086,f.angle);
      }
      if(!half&&!map){
        const q=c.clone().add(v(0,.256,0));
        inst(p,rockGeo,gray,q,v(.076,.073,.071),f.angle);
      }
    }
  }
  function flight(parent,{x,z,angle,bottom,top,count,run,width,split=false,steps=granite,rails=true}){
    const f=face(parent,x,z,angle);
    const going=run/count;
    const rise=(top-bottom)/count;
    const stripe=split?.69:0;
    for(let i=0;i<count;i++){
      const z0=(i+.5)*going,y=bottom+(i+1)*rise;
      for(const side of (split?[-1,1]:[0])){
        const w=split?(width-stripe)/2:width;
        const u=side*(w+stripe)/2;
        f.box(steps,u,y-rise*.95,z0,w,rise*1.90+.038,going+.010);
        if(!map){
          f.box(gray,u,y+.010,z0-going*.35,w-.02,.014,.039);
          for(const off of [-.052,.058])f.box(slate,u,y+.014,z0-going*.25+off,w-.06,.007,.012);
        }
      }
    }
    f.box(slate,0,bottom-.095,run*.50,width-.03,.167,run);
    if(split){
      beam(parent,flush,f.at(0,bottom+.12,0),f.at(0,top+.12,run),.45,.205);
      if(rails)for(const side of [-1,1])stairRail(parent,f,side*.298,bottom,0,top,run,{half:true});
    }
    if(rails)for(const side of [-1,1])stairRail(parent,f,side*(width*.5+.01),bottom,0,top,run);
  }

  function burner(parent,x,y,z,k,orientation=0){
    const f=face(parent,x,z,orientation);
    const p=area("tian_bronze_incense_vessel",parent);
    p.position.set(x,y,z);p.rotation.y=orientation;
    const profile=[[.80*k,.63*k,0,.63*k,.63*k],[.96*k,.89*k,0,.89*k,.89*k],
      [1.23*k,1.01*k,0,1.01*k,1.01*k],[1.57*k,1.09*k,0,1.09*k,1.09*k],
      [1.68*k,1.01*k,0,1.01*k,1.01*k],[1.76*k,1.14*k,0,1.14*k,1.14*k],[1.87*k,1.13*k,0,1.13*k,1.13*k]];
    mesh(p,loft(profile,map?17:k<.4?22:46,map?11:k<.4?19:39,(x,h,z,t)=>.032*k*Math.sin(t*12)),darkerMetal);
    disk(p,bronzeDark,0,0,1.89*k,1.17*k,.11*k,44);
    disk(p,bronzeEdge,0,0,1.92*k,1.07*k,.026*k,44,.89*k);
    for(const i of range(3)){
      const a=tau*i/3+.21;
      const q=pol(0,0,.681*k,a,.46*k);
      tube(p,darkerMetal,q.x,q.y,q.z,.196*k,.86*k);
      box(p,bronzeDark,q.x,.134*k,q.z,.373*k,.228*k,.381*k,a);
    }
    for(const s of [-1,1]){
      box(p,darkerMetal,s*1.0*k,2.068*k,.044*k,.22*k,.44*k,.20*k);
      box(p,darkerMetal,s*1.03*k,2.277*k,.044*k,.29*k,.136*k,.24*k);
      box(p,bronzeDark,s*.955*k,1.96*k,.044*k,.40*k,.13*k,.27*k);
    }
    if(!map&&k>.4){
      for(const n of range(12)){
        const a=n*tau/12;
        const corners=[
          [-.131,-.101],[-.133,.069],[.107,.105],[.143,-.065],[.006,-.068],[.006,.035],[.064,.035]
        ];
        const cross=pol(0,0,1.028*k,a,1.42*k);
        const h=face(p,cross.x,cross.z,a);
        const coords=corners.map(([u,y])=>h.at(u*k,cross.y+y*k,.04*k).toArray());
        pipe(p,bronzeEdge,coords,.017*k,7);
        const knob=h.at(0,cross.y-.16*k,.062*k);
        ball(p,bronzeDark,knob.x,knob.y,knob.z,.061*k,.051*k,.044*k,a);
      }
    }
    f.box(slate,0,-.015,0,2.45*k,.18*k,2.33*k);
  }

  const mainFlightTotal=250, upperFlightSteps=18, footY=1.63, footZ=138.38, highZ=22.83;
  const decks=[22,23,21,22,20,21,23,20,22,20,20,16];
  const gap=1.75, going=(footZ-highZ-gap*(decks.length-1))/mainFlightTotal;
  const riser=(floor-footY)/mainFlightTotal;
  const stairMarks=[];
  function buildStairway(){
    let climb=0, offset=0;
    for(const [i,count] of decks.entries()){
      const startY=footY+climb*riser, startZ=footZ-offset, length=going*count;
      flight(stairs,{x:.31,z:startZ,angle:Math.PI,bottom:startY,top:startY+count*riser,count,
        run:length,width:7.82,split:true,steps:granite});
      for(let j=0;j<count;j++)stairMarks.push([startZ-(j+.5)*going,startY+(j+1)*riser]);
      climb+=count;offset+=length;
      if(i===decks.length-1)continue;
      const y=footY+climb*riser;
      const f=face(stairs,.31,footZ-offset,Math.PI);
      f.box(granite,0,y-.145,gap/2,8.29,.290,gap+.01);
      f.box(pinkSandstone,0,y+.010,gap/2,1.29,.029,gap+.02);
      for(const u of [-4.04,4.04])stairRail(stairs,f,u,y,0,y,gap);
      if([1,3,5,7,9].includes(i))burner(stairs,.31,y,footZ-offset-gap*.5,.295,Math.PI);
      offset+=gap;
    }
    const plinthLevel=face(stairs,0,23.01,Math.PI);
    for(const x of [-3.98,4.05]){
      const q=plinthLevel.at(x,floor-.01,.12);
      box(stairs,white,q.x,q.y+.690,q.z,.333,1.379,.349);
      ball(stairs,pale,q.x,q.y+1.47,q.z,.181,.154,.169);
    }
    flight(stairs,{x:.07,z:22.85,angle:Math.PI,bottom:floor,top:tier2,count:upperFlightSteps,
      run:8.74,width:7.47,split:true,steps:pinkSandstone});
    for(const side of [-1,1]){
      flight(stairs,{x:side*23.05,z:-1.88,angle:-side*Math.PI/2,bottom:floor,top:tier2,count:22,
        run:9.11,width:4.09,steps:pinkSandstone});
    }
    flight(stairs,{x:-.12,z:15.87,angle:Math.PI,bottom:tier2,top:mezz,count:15,
      run:5.77,width:5.22,steps:pinkSandstone});
    const approach=area("tian_stair_entry",publicCourt);
    box(approach,pinkSandstone,.28,footY-.151,146.19,19.46,.298,15.73);
    box(approach,gray,.28,footY-.071,148.23,18.9,.063,.248);
    box(approach,slate,.28,footY+.367,143.35,3.91,.715,3.669);
    box(approach,bronzeDark,.28,footY+.776,143.35,3.52,.18,3.44);
    burner(approach,.28,footY+.826,143.35,1.27,0);
    if(!map){
      const sign=face(approach,.28,145.30);
      sign.box(darkerMetal,0,footY+.50,.013,3.43,.43,.09);
      inscription(sign,0,footY+.489,.069,2.47,.297,["普天同慶"],{bg:"#56453c",color:"#ae9b81"});
      const pillar=face(approach,.27,146.7);
      pillar.box(pinkSandstone,0,footY+.24,0,.82,.48,.67);
      pillar.box(gold,0,footY+.69,.273,.486,.65,.033);
      inscription(pillar,0,footY+.694,.301,.476,.61,["香油箱"],{bg:"#dbad4f",color:"#962c1e"});
      for(const s of [-1,1])for(const z of [144.41,146.31]){
        for(const x of [2.71,4.26,5.83]){
          const u=s*x;
          tube(approach,jade,u,footY+.296,z,.389,.54);
          ball(approach,pot,u,footY+.469,z,.448,.227,.432);
          for(const j of range(12)){
            const a=j*tau/12;
            inst(approach,leaves,treeMat[j%9],v(u+.31*Math.sin(a),footY+.75+(j%4)*.082,z+.31*Math.cos(a)),
              v(.224,.290,.174),a);
          }
        }
      }
      for(const [name,en,x] of [["入口","ENTRANCE",5.75],["出口","EXIT",-5.75]]){
        const g=face(approach,x,143.38);
        g.box(ink,-.33,footY+.594,0,.053,1.187,.056);
        g.box(ink,.33,footY+.594,0,.053,1.187,.056);
        g.box(white,0,footY+1.24,.027,.748,.362,.034);
        inscription(g,0,footY+1.24,.052,.726,.348,[name,en],{bg:"#e1ded1",color:"#9b342b"});
      }
    }
    for(const a of [-1,+1]){
      const f=face(stairs,3.97*a,24.97,Math.PI);
      f.box(white,0,floor+.119,.72,.23,.24,4.6);
    }
  }
  buildStairway();

  const data=window.TIAN_TAN_TERRAIN;
  const encoded=atob(data.heights);
  const heights=new Float32Array(data.width*data.rows);
  for(let i=0;i<heights.length;i++){
    const code=encoded.charCodeAt(i*2)|(encoded.charCodeAt(i*2+1)<<8);
    heights[i]=((code<<16)>>16)/10;
  }
  function sampled(x,z){
    const a=clamp((x-data.x)/data.step,0,data.width-1.0001);
    const b=clamp((z-data.z)/data.step,0,data.rows-1.0001);
    const i=Math.floor(a),j=Math.floor(b),ac=a-i,bc=b-j;
    const k=j*data.width+i;
    return lerp(lerp(heights[k],heights[k+1],ac),lerp(heights[k+data.width],heights[k+data.width+1],ac),bc);
  }
  const mountRoad=[[19.97,-26.29],[29.99,-40.33],[39.21,-53.44],[41.49,-64.52],[48.32,-68.24],[59.22,-63.69],
    [69.45,-49.59],[75.08,-36.11],[75.43,-22.85],[71.24,-1.25],[66.21,7.75],[52.31,20.75],
    [40.21,34.46],[28.97,48.19],[19.18,55.33],[15.63,64.61],[19.99,68.77],[24.90,70.56],[39.06,58.96],
    [52.18,49.14],[74.74,41.74],[95.21,33.30],[115.35,25.39],[128.95,22.50]];
  const piazzaWays=[
    [[.3,144],[.37,156],[.42,166],[.4,180]],
    [[.2,191],[18,176],[29,165],[50,148],[68,132],[86,116],[105,101],[122,87]],
    [[.4,191],[-19,211],[-28,219],[-46,230]]
  ];
  function lineDist(x,z,line){
    let nearest=Infinity;
    for(let i=0;i<line.length-1;i++){
      const a=line[i],b=line[i+1],dx=b[0]-a[0],dz=b[1]-a[1];
      const t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1);
      nearest=Math.min(nearest,Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz));
    }
    return nearest;
  }
  function landHeight(x,z){
    let y=Math.max(-.59,sampled(x,z));
    const r=Math.hypot(x,z);
    const plateau=blend(r,23.0,28.75);
    if(r<28.75)y=lerp(Math.min(y,floor-2.45),y,plateau);
    if(z>highZ-1&&z<footZ+1){
      const low=lerp(floor,footY,(z-highZ)/(footZ-highZ))-1.27;
      const cap=blend(Math.abs(x-.31),4.18,7.60);
      y=lerp(Math.min(y,low),y,cap);
    }
    const s=Math.hypot(x-.40,z-191.08), plaza=blend(s,27.9,37);
    if(s<37)y=lerp(Math.min(y,1.421),y,plaza);
    return y;
  }
  function terrainSurface(){
    const minX=-122.0,minZ=-86.0,maxX=129.0,maxZ=229.0;
    const nx=map?50:114,nz=map?63:145;
    const positions=[],rgb=[],index=[];
    const tmp=new T.Color(), light=new T.Color("#576449"), shade=new T.Color("#37483d"), dust=new T.Color("#817560");
    for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
      const x=lerp(minX,maxX,i/nx),z=lerp(minZ,maxZ,j/nz),y=landHeight(x,z);
      const r=Math.hypot(x,z);
      const ed=1-Math.hypot((x-1.5)/132.5,(z-59.0)/174.0)*.80;
      const edge=Math.min(x-minX,maxX-x,z-minZ,maxZ-z);
      const alpha=blend(ed,.02,.163)*blend(edge,0,z>210?12:19);
      const coverage=.5+.24*Math.sin(x*.081+z*.013)*Math.cos(z*.215-x*.047)+.12*Math.sin(x*.38-z*.51);
      const nearPiazza=Math.max(0,1-Math.hypot(x,z-184)/32), nearSummit=Math.max(0,1-r/41)*.30;
      const stone=(nearPiazza+nearSummit)*.38;
      tmp.copy(shade).lerp(light,clamp(coverage,.03,.98)).lerp(dust,stone);
      positions.push(x,y,z);
      rgb.push(tmp.r,tmp.g,tmp.b,alpha);
      if(i<nx&&j<nz){
        const k=j*(nx+1)+i;
        const m=k+nx+1;
        index.push(k,m,k+1,k+1,m,m+1);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(positions,3));
    g.setAttribute("color",new T.Float32BufferAttribute(rgb,4));
    g.setIndex(index);g.computeVertexNormals();
    const m=material("#ffffff",.98,{vertexColors:true,transparent:true,depthWrite:!map});
    mesh(landscape,g,m,false).renderOrder=-3;
  }
  terrainSurface();

  function ribbon(parent,line,width,mat,height,subdivision=4.1){
    const pos=[],uv=[],indices=[];
    const points=[line[0]];
    let arc=0;
    for(const [i,a] of line.slice(0,-1).entries()){
      const b=line[i+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/subdivision));
      for(let j=1;j<=n;j++)points.push([lerp(a[0],b[0],j/n),lerp(a[1],b[1],j/n)]);
    }
    for(let i=0;i<points.length;i++){
      const [x,z]=points[i];
      const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
      const norm=v(a[1]-b[1],0,b[0]-a[0]).normalize();
      if(i)arc+=Math.hypot(x-a[0],z-a[1]);
      const y=height(x,z);
      for(const side of [-1,1]){
        const t=side*width/2;
        pos.push(x+t*norm.x,y,z+t*norm.z);
        uv.push(side<0?0:width/4,arc/4);
      }
      if(i<points.length-1){const j=i*2;indices.push(j,j+1,j+2,j+1,j+3,j+2);}
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(indices);g.computeVertexNormals();
    if(g.attributes.normal.getY(2)<0){
      g.setIndex(indices.flatMap((j,i)=>i%3===0?[j,indices[i+2],indices[i+1]]:[]));
      g.computeVertexNormals();
    }
    mesh(parent,g,mat,false);
  }
  ribbon(landscape,mountRoad,4.28,road,(x,z)=>landHeight(x,z)+.078);
  for(const [i,line] of piazzaWays.entries()){
    ribbon(publicCourt,line,i===0?12.6:i===1?9.15:6.3,pathStone,(x,z)=>Math.max(1.61,Math.min(2.31,landHeight(x,z)+.127)));
  }

  function buildPiazza(){
    const x=.40,z=191.08,y=1.65;
    disk(publicCourt,pathStone,x,z-.87,y,27.8,.19,76);
    disk(publicCourt,gray,x,z,y+.19,14.70,.195,76);
    disk(publicCourt,flush,x,z,y+.40,14.09,.20,76);
    disk(publicCourt,pale,x,z,y+.59,13.63,.19,76);
    disk(publicCourt,white,x,z,y+.76,12.96,.18,76);
    disk(publicCourt,pinkSandstone,x,z,y+.791,12.75,.055,76);
    for(const r of [3.0,6.12,10.6,12.6])ringLine(publicCourt,gray,x,z,y+.810,r,.037,92);
    for(const r of [15.37,20.37,25.96])ringLine(publicCourt,gray,x,z,y+.008,r,.074,96);
    for(let i=0;i<24;i++){
      const a=tau*i/24;
      const aa=pol(x,z,15.3,a,y+.011),bb=pol(x,z,25.96,a,y+.011);
      beam(publicCourt,gray,aa,bb,.028,.084);
    }
    const gate=area("tian_stair_gateway",publicCourt);
    for(const s of [-1,1]){
      const x0=s*7.12,z0=153.67;
      box(gate,pale,x0,1.80,z0,1.81,.41,1.192);
      box(gate,white,x0,2.48,z0,1.63,1.48,1.04);
      box(gate,flush,x0,3.31,z0,1.78,.23,1.17);
      if(map)continue;
      ball(gate,pale,x0,3.54,z0,.292,.26,.29);
      for(let i=0;i<4;i++){
        const q=s*(8.01+(i+.5)*1.50);
        const bed=face(gate,q,152.87,.05*s);
        bed.box(white,0,1.64,0,1.48,.27,1.18);
        bed.box(granite,0,1.781,0,1.56,.038,1.26);
        for(let j=0;j<8;j++)inst(gate,leaves,treeMat[j%9],
          bed.at((rnd()-.5)*1.05,1.94+rnd()*.18,(rnd()-.5)*.76),v(.21,.22,.244),j);
      }
    }
    if(!map){
      for(let i=0;i<12;i++){
        const a=i*tau/12+.19;
        if(Math.abs(signed(a))<.31||Math.abs(signed(a-Math.PI))<.35)continue;
        const pt=pol(x,z,26.24,a,y);
        box(publicCourt,pale,pt.x,pt.y+.183,pt.z,1.53,.35,.379,a+Math.PI/2);
      }
      for(const pair of [[-10.8,160.7],[9.7,159.9],[-24.9,181.9],[24.6,178.8],[-19.6,205.6],[21.1,205.9],[-3,218.3]]){
        const [x0,z0]=pair;
        tube(publicCourt,granite,x0,y+.11,z0,.261,.21);
        tube(publicCourt,bronzeDark,x0,y+1.12,z0,.074,2.22);
        box(publicCourt,bronzeDark,x0,y+2.31,z0,.323,.158,.266);
        box(publicCourt,lamp,x0,y+2.294,z0,.232,.092,.202);
      }
    }
  }
  buildPiazza();

  function tree(x,z,y,h,w,seed0){
    const m=treeMat[seed0%treeMat.length];
    const trunk=v(x,y,z),knee=v(x+.10*h,y+h*.64,z-.083*h);
    if(!map||seed0%4===0)beam(planting,bark,trunk,knee,h*.014,h*.016,tubeGeo);
    const detailed=!map&&Math.abs(x)<31&&z>-30&&z<150;
    const top=map?4:detailed?11:8;
    for(const j of range(top)){
      const a=j*2.399963+seed0*.37;
      const r=w*(.15+rnd()*.38);
      const size=w*(.18+rnd()*.26);
      const q=v(x+r*Math.sin(a),y+h*(.59+rnd()*.39),z+r*Math.cos(a)*.818);
      if(j<4&&!map)beam(planting,bark,knee,q,h*.0064,h*.0071,tubeGeo);
      inst(planting,detailed?leaves:rockGeo,treeMat[(seed0+j*(j%3+1))%treeMat.length],q,v(size,size*.82,size*.93),a);
      if(detailed&&j%2===0){
        for(const s of [-1,1]){
          const f=s*.66*size;
          inst(planting,rockGeo,m,q.clone().add(v(f*Math.cos(a),-.12*f,f*Math.sin(a))),v(.6*size,size*.50,.62*size),a);
        }
      }
    }
  }
  function grove(){
    const minX=map?-65:-112,maxX=map?79:121,minZ=map?-47:-78,maxZ=map?186:221;
    const spacing=map?8.2:5.45;
    let key=0;
    for(let z=minZ;z<maxZ;z+=spacing)for(let x=minX;x<maxX;x+=spacing){
      const dx=x+(rnd()-.5)*spacing,dz=z+(rnd()-.5)*spacing;
      const outside=1-Math.hypot((dx-1.5)/132.5,(dz-59.0)/174.0)*.80;
      const r=Math.hypot(dx,dz),al=Math.hypot(dx-.40,dz-191.08);
      if(outside<.188||r<28.94||al<29.7||dz>215)continue;
      if(dz>21&&dz<156&&Math.abs(dx-.3)<7.6)continue;
      if(lineDist(dx,dz,mountRoad)<3.65||piazzaWays.some(line=>lineDist(dx,dz,line)<6.45))continue;
      const horizontal=.88+.08*Math.sin(dx*.11)+.06*Math.sin(dz*.084-dx*.047);
      if(rnd()>horizontal)continue;
      const h=2.52+rnd()**.70*4.45;
      const q=landHeight(dx,dz);
      tree(dx,dz,q-.175,h,1.57+.80*h*.58,key++);
    }
    if(map)return;
    for(let z=34;z<141;z+=6.0)for(const side of [-1,1]){
      const x=side*(5.2+rnd()*.93);
      const y=landHeight(x,z);
      for(let i=0;i<5;i++){
        const m=treeMat[(i+Math.floor(z))%9];
        const q=v(x+(rnd()-.5)*1.34,y+.24+rnd()*.32,z+(rnd()-.5)*2.96);
        inst(planting,leaves,m,q,v(.312+rnd()*.29,.37,.43),rnd()*tau);
        if(i%2===0&&z%3>1.9)ball(planting,petals[i%4],q.x,q.y+.27,q.z,.082,.060,.078);
      }
    }
    for(const [x,z,h,w] of [[24.41,37.1,6.7,3.88],[-22.34,26.6,4.4,3.32],[21.9,68.7,5.4,3.43],[-19.5,124.6,5.25,4.23],
      [11.95,133.86,6.82,4.2],[-12.5,135.4,6.56,4.04],[11.6,142.8,4.96,3.7],[-11.4,147.0,5.25,4.0]]){
      if(lineDist(x,z,mountRoad)<3.2)continue;
      tree(x,z,landHeight(x,z),h,w,key++);
    }
  }
  grove();

  if(!map){
    for(const [x,z,c] of [[-12,11,"#ffdab0"],[13,11,"#ffd8a7"],[.3,16.6,"#ffca8b"],[.25,141,"#e4a66e"]]){
      const y=z<30?tier2:footY;
      const light=new T.PointLight(c,z<30?110:32,z<30?42:18,1.9);
      light.position.set(x,y+.85,z);
      upperLights.add(light);
      if(z<30)box(upperLights,bronzeDark,x,y+.08,z,.22,.16,.17);
    }
  }

  for(const {parent,g,m,transforms} of instances.values()){
    const o=new T.InstancedMesh(g,m,transforms.length);
    for(const [i,matrix] of transforms.entries())o.setMatrixAt(i,matrix);
    o.instanceMatrix.needsUpdate=true;
    o.computeBoundingBox();
    o.castShadow=!map&&!m.transparent;
    o.receiveShadow=!map;
    parent.add(o);
  }

  root.userData.detailViews={
    summit:{target:[0,52.6,4.5],theta:.37,phi:1.16,span:61,frameWidth:76,
      mobile:{target:[0,51.9,5.5],theta:.33,phi:1.14,span:78,frameWidth:69}},
    approach:{target:[0,37,18],theta:.017,phi:1.797,distance:149,fieldOfView:36,
      mobile:{target:[0,38,18],theta:.011,phi:1.795,distance:151,fieldOfView:40}},
    terraces:{target:[0,51.25,2.3],theta:-.67,phi:1.09,span:62,frameWidth:65,
      mobile:{target:[0,51.,1.3],theta:-.59,span:71,frameWidth:57}},
    sculpture:{target:[0,63.55,1.22],theta:.084,phi:1.55,distance:43,fieldOfView:45,
      mobile:{target:[-.17,63.76,1.9],theta:.08,phi:1.55,distance:51,fieldOfView:45}},
    face:{target:[0,72.72,.46],theta:-.14,phi:1.493,distance:15.25,fieldOfView:37,exposure:1.25,
      mobile:{theta:-.12,distance:17.6,fieldOfView:39}},
    palm:{target:[-4.65,63.10,4.22],theta:-.33,phi:1.551,distance:13.4,fieldOfView:39,exposure:1.25,
      mobile:{target:[-4.91,63.02,4.74],theta:-.38,distance:13.6,fieldOfView:42}},
    devas:{target:[-18,44.71,14.18],theta:1.02,phi:1.513,distance:13.14,fieldOfView:61,
      mobile:{theta:1.01,target:[-17.49,44.60,14.69],distance:12.7,fieldOfView:69}},
    top:{target:[0,29.7,91.0],theta:.004,phi:.281,span:252,frameWidth:149,
      mobile:{target:[0,28,85],phi:.229,span:269,frameWidth:130}},
    piazza:{target:[.40,4.39,179.1],theta:.64,phi:1.00,span:72,frameWidth:107,
      mobile:{theta:.42,phi:.96,span:98,frameWidth:84}},
    night:{target:[0,57.7,4.3],theta:.43,phi:1.22,distance:70,fieldOfView:47,lightScale:[.28,.16,.30,.42],exposure:1.09,
      mobile:{theta:.22,distance:80,phi:1.29,fieldOfView:49}}
  };
  root.userData.stairAudit={stairMarks,majorCount:mainFlightTotal,upperCount:upperFlightSteps};
  root.userData.setPreviewView=view=>{
    upperLights.visible=!map&&view==="night";
  };
  upperLights.visible=false;
  return root;
};
