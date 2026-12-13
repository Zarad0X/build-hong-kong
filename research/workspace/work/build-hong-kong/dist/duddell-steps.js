// Local +Z follows the stair downhill toward Duddell Street.
window.buildDuddellSteps=(detail="studio")=>{
  const T=THREE,map=detail==="map",root=new T.Group();
  const V=(x,y,z)=>new T.Vector3(x,y,z),tau=2*Math.PI;
  const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const clamp=T.MathUtils.clamp,lerp=T.MathUtils.lerp;
  function group(name,parent=root){
    const part=new T.Group();part.name=name;parent.add(part);return part;
  }
  function material(color,roughness=.85,options={}){
    return new T.MeshStandardMaterial({color,roughness,...options});
  }
  function canvasTexture(size,paint){
    const c=document.createElement("canvas");c.width=c.height=size;
    paint(c.getContext("2d"),size);
    const tex=new T.CanvasTexture(c);
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=map?2:8;
    return tex;
  }
  function grain(seed,base,dots,lichen){
    const image=canvasTexture(map?128:512,(c,n)=>{
      const r=rng(seed);c.fillStyle=base;c.fillRect(0,0,n,n);
      if(lichen)for(let i=0;i<80;i++){
        const x=r()*n,y=r()*n,s=(.008+r()**2*.13)*n;
        const stain=c.createRadialGradient(x,y,0,x,y,s);
        stain.addColorStop(0,lichen[i%lichen.length]);stain.addColorStop(1,"#99938800");
        c.fillStyle=stain;c.fillRect(x-s,y-s,2*s,2*s);
      }
      for(let i=0;i<(map?5400:63500);i++){
        const size=(.00075+r()**3*.0064)*n;
        c.fillStyle=dots[i%dots.length];
        c.fillRect(r()*n,r()*n,size,size*(.63+r()*.91));
      }
    });
    image.wrapS=image.wrapT=T.RepeatWrapping;
    return image;
  }
  const granite=grain(8406,"#a5a39a",["#494847a0","#e6e5dd9e","#594f4a59","#b4aaa19c"],["#6d706b5b","#a39a7464"]);
  const ashlar=grain(1919,"#a9a291",["#33291f40","#e3d9c591","#6b665a86","#7f79642a"],["#6d6f415b","#7052465b","#a1966f63"]);
  const railStone=grain(1965,"#b9b6a6",["#5f5c517b","#f7efe282","#504a3d4c"],["#61563e5e","#8b875960"]);
  const tiling=(texture,bump)=>({map:texture,bumpMap:texture,bumpScale:bump});
  const stones=[0xc1bdb1,0xcac9c1,0xbcbcaf,0xd0cbc0,0xc4beb7,0xbbbaa9,0xc7c9c6]
    .map(color=>material(color,.91,tiling(granite,.013)));
  const walls=[0xa6a194,0xbeb9ac,0xaaa397,0xb3b1a5,0xbab19e,0xc6bbae,0xb9b7aa]
    .map(color=>material(color,.93,tiling(ashlar,.029)));
  const limestone=material(0xc9c5b3,.86,tiling(railStone,.019));
  const faceStone=material(0xbbbaa9,.91,tiling(railStone,.016));
  const moulding=material(0xd7d3c7,.83,tiling(granite,.013));
  const blockJoint=material(0x69655b,.99,tiling(ashlar,.018));
  const seam=material(0x4c4b45);
  const iron=material(0x232627,.37,{metalness:.39});
  const ironEdge=material(0x4c4940,.47,{metalness:.33});
  const brass=material(0xad894e,.5,{metalness:.48});
  const enamel=material(0xe3dfca,.37);
  const oldPaint=material(0x41332a,.88,tiling(ashlar,.026));
  const rose=[0xba8b7c,0xaa8174,0xb28c79].map(color=>material(color,.87,tiling(ashlar,.011)));
  const glass=material(0xd6d4bc,.2,{transparent:true,opacity:.30,depthWrite:false,side:T.DoubleSide});
  const glassLip=material(0xb4b2a3,.3,{metalness:.21,transparent:true,opacity:.76,depthWrite:false});
  const mantle=material(0xe2dece,.87,{emissive:0xffad46,emissiveIntensity:0});
  const flame=material(0xf1c57d,.48,{emissive:0xffab31,emissiveIntensity:2.5});
  const concrete=material(0x78746b,.98,tiling(ashlar,.029));
  const cube=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(1,1,1,map?10:18);
  const polyball=new T.IcosahedronGeometry(1,map?0:1);
  const plane=new T.PlaneGeometry();
  const instanced=new Map(),surfaces=new Map(),temp=new T.Object3D();
  function instance(p,m,geometry,at,scale,rotation=0){
    const key=p.id+"/"+m.id+"/"+geometry.id;
    if(!instanced.has(key))instanced.set(key,{p,m,geometry,items:[]});
    temp.position.copy(at);temp.scale.copy(scale);
    if(typeof rotation==="number")temp.rotation.set(0,rotation,0);
    else temp.quaternion.copy(rotation);
    temp.updateMatrix();instanced.get(key).items.push(temp.matrix.clone());
  }
  function box(p,m,x,y,z,w,h,d,yaw=0){
    instance(p,m,cube,V(x,y,z),V(w,h,d),yaw);
  }
  function round(p,m,x,y,z,r,h){
    instance(p,m,cylinder,V(x,y,z),V(r,h,r));
  }
  function blob(p,m,x,y,z,w,h,d){
    instance(p,m,polyball,V(x,y,z),V(w,h,d));
  }
  function flat(p,m,x,y,z,w,h,yaw=0){
    instance(p,m,plane,V(x,y,z),V(w,h,1),yaw);
  }
  function beam(p,m,a,b,w,d=w,geometry=cube){
    const direction=b.clone().sub(a),length=direction.length();
    if(length<.00001)return;
    const q=new T.Quaternion().setFromUnitVectors(V(0,1,0),direction.divideScalar(length));
    instance(p,m,geometry,a.clone().lerp(b,.5),V(w,length,d),q);
  }
  function mesh(p,g,m){
    const result=new T.Mesh(g,m);
    result.castShadow=!map&&!m.transparent;result.receiveShadow=!m.transparent;
    p.add(result);return result;
  }
  function tube(p,m,points,r,n=24){
    const curve=new T.CatmullRomCurve3(points);
    return mesh(p,new T.TubeGeometry(curve,map?Math.ceil(n*.65):n,r,map?5:8,false),m);
  }
  function lathe(profile,segments=map?12:24){
    return new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),segments);
  }
  function geometryBatch(p,m){
    const key=p.id+"/"+m.id;
    if(!surfaces.has(key))surfaces.set(key,{p,m,pos:[],uv:[],indices:[]});
    return surfaces.get(key);
  }
  function polygon(p,m,points,tex,normal){
    const data=geometryBatch(p,m),start=data.pos.length/3;
    const basis=points.map(tex);
    const planePoints=points.map(normal==="x"?v=>new T.Vector2(v.z,v.y):normal==="z"?v=>new T.Vector2(v.x,v.y):v=>new T.Vector2(v.x,v.z));
    for(const q of points)data.pos.push(q.x,q.y,q.z);
    for(const [u,v] of basis)data.uv.push(u,v);
    T.ShapeUtils.triangulateShape(planePoints,[]).forEach(([a,b,c])=>{
      const n=points[b].clone().sub(points[a]).cross(points[c].clone().sub(points[a]));
      const positive=normal==="x"?n.x:normal==="z"?n.z:n.y;
      if(positive>0)data.indices.push(start+a,start+b,start+c);
      else data.indices.push(start+a,start+c,start+b);
    });
  }
  function quad(p,m,a,b,c,d,uv=[[0,0],[1,0],[1,1],[0,1]]){
    const data=geometryBatch(p,m),i=data.pos.length/3;
    for(const q of [a,b,c,d])data.pos.push(q.x,q.y,q.z);
    for(const st of uv)data.uv.push(...st);
    data.indices.push(i,i+1,i+2,i,i+2,i+3);
  }
  function ground(p,m,points,y){
    const pts=points.map(([x,z])=>V(x,typeof y==="function"?y(x,z):y,z));
    polygon(p,m,pts,q=>[q.x/2.6,q.z/2.6],"y");
  }
  function label(p,lines,x,y,z,w,h,yaw,opts={}){
    const {back="#233955",color="#f8f0d8",align="center",font="Arial, sans-serif",weight=600}=opts;
    const tex=canvasTexture(512,(c,n)=>{
      if(back){c.fillStyle=back;c.fillRect(0,0,n,n);}
      c.textAlign=align;c.textBaseline="middle";c.fillStyle=color;
      const row=n/lines.length;
      lines.forEach((text,i)=>{
        c.font=weight+" "+Math.min(row*.64,n*.54)+"px "+font;
        c.fillText(text,align==="left"?n*.07:n*.5,row*(i+.5),n*.92);
      });
    });
    flat(p,material(0xffffff,.76,{map:tex,transparent:!back,alphaTest:back?0:.18}),x,y,z,w,h,yaw);
  }

  const monument=group("duddell_monument");
  const steps=group("duddell_granite_steps",monument),landings=group("duddell_double_x_landings",monument);
  const balusters=group("duddell_balustrades",monument),newels=group("duddell_box_newels",monument);
  const lamps=group("duddell_rochester_lamps",monument),masonry=group("duddell_masonry",monument);
  const undercrofts=group("duddell_storerooms",monument),parapets=group("duddell_ice_house_parapets",monument);
  const gasGlow=group("duddell_gas_glow"),fixtures=[];
  const rise=.15,width=3.6,landingRun=1.85,railX=1.975;
  const measures=[[19,6.2,16,16],[18,5.85,17,15],[19,6.2,16,15]];
  const runs=measures.map(([count,length])=>Math.hypot(Math.sqrt(length*length-(count*rise)**2)));
  const run=runs.reduce((total,x)=>total+x,2*landingRun);
  const toe=run/2,crest=-toe;
  let z=toe,y=0;
  const sections=[],rests=[],stairs=[];
  measures.forEach(([count,incline,south,north],index)=>{
    const length=runs[index],depth=length/count;
    const nextZ=z-length,nextY=y+count*rise;
    sections.push({count,incline,south,north,z0:z,z1:nextZ,y0:y,y1:nextY,depth});
    const flight=group("duddell_flight_"+(index+1),steps);
    for(let i=0;i<count;i++){
      const treadZ=z-i*depth,treadY=y+(i+1)*rise;
      const tread=group("duddell_tread_"+(stairs.length+1),flight);
      const count=(i+index)%2===0?2:3;
      const pieceWidth=width/count;
      for(let j=0;j<count;j++){
        const x=-width/2+(j+.5)*pieceWidth,stone=stones[(stairs.length*3+j*2)%stones.length];
        const middle=treadZ-depth*.5,nose=treadZ+.006;
        const half=pieceWidth/2-.0034;
        box(tread,stone,x,treadY-.089,middle,2*half,.160,depth+.004);
        // Small chamfers pick up daylight at the front of the rough granite.
        const outline=[[treadZ-depth,treadY],[nose-.014,treadY],[nose,treadY-.014],[nose,treadY-.025],
          [treadZ-depth,treadY-.025]];
        for(let k=0;k<outline.length-1;k++){
          const [a,b]=outline[k],[c,d]=outline[k+1];
          quad(tread,stone,V(x-half,b,a),V(x+half,b,a),V(x+half,d,c),V(x-half,d,c),
            [[x*.38,a/2.6],[x*.38+2*half/2.6,a/2.6],[x*.38+2*half/2.6,c/2.6],[x*.38,c/2.6]]);
        }
      }
      stairs.push({z:treadZ-depth/2,y:treadY});
    }
    z=nextZ;y=nextY;
    if(index<2){
      const landing=group("duddell_landing_"+(index+1),landings),end=z-landingRun;
      const edge=[[-width/2,end],[width/2,end],[width/2,z],[-width/2,z]];
      box(landing,blockJoint,0,y-.106,(z+end)/2,width,.2,landingRun);
      const margin=.168,bar=.105;
      const pavedY=y;
      function flags(poly,index){
        const center=poly.reduce(([sx,sz],[x,z])=>[sx+x/poly.length,sz+z/poly.length],[0,0]);
        const inset=poly.map(([x,z])=>[lerp(x,center[0],.0048),lerp(z,center[1],.0048)]);
        ground(landing,stones[index%stones.length],inset,pavedY);
      }
      for(const [j,x0,x1] of [[0,-1.8+margin,-bar],[1,bar,1.8-margin]]){
        const a=[x0,end+margin],b=[x1,end+margin],c=[x1,z-margin],d=[x0,z-margin];
        const center=[(x0+x1)/2,(end+z)/2];
        for(const [k,side] of [[a,b],[b,c],[c,d],[d,a]].entries())flags([...side,center],k+j+2);
      }
      flags([[-bar,end+margin],[bar,end+margin],[bar,z-margin],[-bar,z-margin]],2);
      flags([edge[0],edge[1],[1.8,end+margin],[-1.8,end+margin]],3);
      flags([[-1.8,z-margin],[1.8,z-margin],edge[2],edge[3]],1);
      flags([[-1.8,end+margin],[-1.8+margin,end+margin],[-1.8+margin,z-margin],[-1.8,z-margin]],0);
      flags([[1.8-margin,end+margin],[1.8,end+margin],[1.8,z-margin],[1.8-margin,z-margin]],4);
      rests.push({z0:z,z1:end,y});
      z=end;
    }
  });
  const highY=y;
  const stations=[[toe,0],...rests.flatMap(r=>[[r.z0,r.y],[r.z1,r.y]]),[crest,highY]];
  const line=stations.map(([z,y])=>[z,y+.172]);
  const upperAt=z=>{
    const i=line.findIndex(([zz])=>zz<=z);
    if(i<=0)return line[i===0?0:line.length-1][1];
    const a=line[i-1],b=line[i];return lerp(a[1],b[1],(z-a[0])/(b[0]-a[0]));
  };
  const passageY=z=>.96*clamp((toe-z)/20,0,1);
  const balusterProfile=lathe([[.048,.06],[.064,.074],[.073,.115],[.089,.134],[.103,.177],
    [.111,.218],[.109,.259],[.092,.301],[.064,.345],[.049,.382],[.046,.426],
    [.048,.468],[.061,.486],[.066,.504],[.055,.522],[.044,.551],[.043,.575]],map?9:18);
  const smallBase=new T.BoxGeometry(1,1,1);
  const balusterCap=new T.CylinderGeometry(.69,1,1,4,1,false);
  let balusterCount=0;
  function baluster(p,x,y,z,index){
    const coat=index%5===0?faceStone:limestone;
    instance(p,coat,smallBase,V(x,y+.031,z),V(.225,.062,.225));
    instance(p,coat,balusterCap,V(x,y+.079,z),V(.156,.059,.156),Math.PI/4);
    instance(p,coat,balusterProfile,V(x,y,z),V(1,1,1));
    instance(p,coat,balusterCap,V(x,y+.576,z),V(.136,.063,.136),Math.PI*1.25);
    balusterCount++;
  }
  function rail(p,x,z0,z1,y0,y1,steps,flat=false){
    const inset=flat?.183:.173;
    const a=z0-inset,b=z1+inset;
    const slope=z=>(y1-y0)*(z-z0)/(z1-z0)+y0;
    const t0=slope(a),t1=slope(b);
    const bands=[
      {dy:.095,w:.427,h:.20,m:faceStone},{dy:.175,w:.367,h:.071,m:limestone},
      {dy:.801,w:.305,h:.060,m:faceStone},{dy:.846,w:.348,h:.066,m:limestone},
      {dy:.901,w:.400,h:.046,m:moulding}
    ];
    for(const {dy,w,h,m} of bands)beam(p,m,V(x,t0+dy,a),V(x,t1+dy,b),w,h);
    // The rails were assembled in lengths with fine joints through the coping.
    for(let seg=1;seg<=Math.floor((a-b)/1.58);seg++){
      const z=lerp(a,b,seg/(Math.floor((a-b)/1.58)+1));
      beam(p,blockJoint,V(x-.203,slope(z)+.926,z),V(x+.203,slope(z)+.926,z),.010,.008);
    }
    const margin=flat?.30:.085;
    for(let j=0;j<steps;j++){
      const z=lerp(a-margin,b+margin,(j+.5)/steps);
      baluster(p,x,slope(z)+.212,z,j);
    }
  }
  for(const [index,flight] of sections.entries()){
    for(const side of [-1,1]){
      const part=group("duddell_rail_"+(index+1)+(side<0?"_south":"_north"),balusters);
      rail(part,side*railX,flight.z0,flight.z1,flight.y0,flight.y1,side<0?flight.south:flight.north);
    }
  }
  for(const [index,landing] of rests.entries())for(const side of [-1,1]){
    if(index===1&&side===1)continue;
    const part=group("duddell_landing_rail_"+(index+1)+(side<0?"_south":"_north"),balusters);
    rail(part,side*railX,landing.z0,landing.z1,landing.y,landing.y,2,true);
  }

  const capY=1.019;
  function pedestal(p,x,y,z,terminal){
    const lower=terminal?.568:.442;
    box(p,faceStone,x,y+.108,z,lower,.215,lower);
    box(p,moulding,x,y+.213,z,lower-.020,.056,lower-.02);
    box(p,limestone,x,y+.535,z,lower-.104,.606,lower-.104);
    box(p,faceStone,x,y+.824,z,lower-.080,.061,lower-.08);
    box(p,limestone,x,y+.878,z,lower+.021,.053,lower+.021);
    box(p,moulding,x,y+.935,z,lower+.100,.061,lower+.100);
    box(p,limestone,x,y+.986,z,lower-.014,.066,lower-.014);
    for(const side of [-1,1]){
      const edge=(lower-.104)/2+.002;
      box(p,faceStone,x,y+.541,z+side*edge,lower*.48,.361,.018);
      box(p,faceStone,x+side*edge,y+.541,z,.018,.361,lower*.48);
      box(p,limestone,x,y+.553,z+side*(edge+.012),lower*.405,.311,.019);
      box(p,limestone,x+side*(edge+.012),y+.553,z,.019,.311,lower*.405);
    }
  }
  const baseProfile=lathe([[0,.05],[.175,.05],[.175,.087],[.143,.11],[.135,.143],[.148,.175],
    [.141,.197],[.106,.227],[.096,.257],[.09,.301],[.121,.329],[.119,.349],[.09,.373],
    [.071,.39],[.063,.408]],map?14:36);
  const postProfile=lathe([[.072,.385],[.074,.42],[.058,.444],[.057,.487],[.048,.515],
    [.047,1.426],[.043,1.487],[.064,1.534],[.077,1.55],[.078,1.588],[.063,1.615],
    [.066,1.653],[.075,1.672],[.069,1.74],[.079,1.755],[.089,1.785],[.089,1.812],
    [.067,1.84],[.049,1.91],[.061,1.938],[.042,1.966],[.033,2.212]],map?14:32);
  const saucer=lathe([[.017,2.364],[.16,2.365],[.255,2.334],[.352,2.303],[.363,2.312],
    [.370,2.325],[.319,2.365],[.23,2.404],[.13,2.416],[.094,2.441],[.048,2.48],[0,2.49]],map?20:56);
  const reflector=lathe([[.075,2.325],[.115,2.341],[.177,2.341],[.281,2.322],[.357,2.306],
    [.36,2.312],[.319,2.334],[.224,2.365],[.113,2.371]],map?20:56);
  enamel.side=T.DoubleSide;
  const dome=lathe([[0,2.052],[.075,2.055],[.121,2.079],[.159,2.113],[.173,2.159],
    [.179,2.212],[.164,2.266],[.137,2.293],[.133,2.326]],map?18:48);
  const lip=lathe([[.130,2.288],[.145,2.290],[.151,2.308],[.150,2.324],[.134,2.329]],map?18:40);
  const burner=lathe([[0,0],[.031,0],[.041,.028],[.041,.066],[.031,.102],[.017,.116],[0,.12]],map?10:18);
  const signBrass=material(0xa08452,.68,{metalness:.34});
  for(const [index,[z,y]] of stations.entries())for(const side of [-1,1]){
    const terminal=index===0||index===stations.length-1,x=side*railX;
    const name=(index+1)+(side<0?"s":"n"),pier=group("duddell_newel_"+name,newels);
    pedestal(pier,x,y,z,terminal);
    if(!terminal)continue;
    const post=group("duddell_lamp_"+name,lamps);
    post.position.set(x,y+capY,z);
    box(post,iron,0,.047,0,.447,.094,.446);
    instance(post,iron,baseProfile,V(0,0,0),V(1,1,1));
    instance(post,iron,postProfile,V(0,0,0),V(1,1,1));
    for(let k=0;k<16;k++){
      const a=k*tau/16;
      const pos=(r,h)=>V(Math.sin(a)*r,h,Math.cos(a)*r);
      beam(post,k%2===0?brass:ironEdge,pos(.051,.517),pos(.047,1.49),.008,.006,cylinder);
      beam(post,k%2===0?brass:ironEdge,pos(.067,1.644),pos(.075,1.756),.007,.008,cylinder);
      if(k%2===0)beam(post,brass,pos(.098,.229),pos(.077,.306),.008,.007,cylinder);
      if(k%4===0)round(post,ironEdge,.174*Math.sin(a+Math.PI/4),.101,.174*Math.cos(a+Math.PI/4),.017,.018);
    }
    for(const s of [-1,1]){
      tube(post,iron,[V(0,1.83,0),V(s*.093,1.855,0),V(s*.170,1.901,0),V(s*.228,1.918,0),
        V(s*.268,1.873,0),V(s*.251,1.825,0),V(s*.205,1.826,0),V(s*.205,1.858,0)],.014,27);
      const xs=s*.217;
      tube(post,iron,[V(s*.056,1.821,0),V(s*.129,1.78,0),V(xs,1.949,0),V(xs,2.17,0),
        V(s*.238,2.311,0)],.009,22);
    }
    for(const s of [-1,1]){
      tube(post,iron,[V(0,1.852,s*.056),V(0,1.919,s*.133),V(0,1.990,s*.179),V(0,2.316,s*.211)],.009,16);
    }
    instance(post,iron,saucer,V(0,0,0),V(1,1,1));
    instance(post,enamel,reflector,V(0,0,0),V(1,1,1));
    instance(post,glass,dome,V(0,0,0),V(1,1,1));
    instance(post,glassLip,lip,V(0,0,0),V(1,1,1));
    for(const s of [-1,1]){
      instance(post,mantle,burner,V(s*.057,2.125,0),V(.82,.92,.82));
      if(!map)instance(gasGlow,flame,burner,V(x+s*.057,y+capY+2.125,z),V(.68,.81,.68));
    }
    if(map)continue;
    const light=new T.PointLight(0xffbd70,24,6.8,2);
    light.position.set(x,y+capY+2.197,z);gasGlow.add(light);
    fixtures.push(light);
  }
  if(!map){
    const halo=canvasTexture(128,(c,n)=>{
      const g=c.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);
      g.addColorStop(0,"#fff3b9be");g.addColorStop(.17,"#ffd3824b");g.addColorStop(.42,"#ec9b3820");
      g.addColorStop(1,"#f4a95100");c.fillStyle=g;c.fillRect(0,0,n,n);
    });
    const lightHalo=new T.SpriteMaterial({map:halo,opacity:.80,transparent:true,depthWrite:false,
      blending:T.AdditiveBlending,color:0xffdba4});
    for(const light of fixtures){
      const aura=new T.Sprite(lightHalo);aura.position.copy(light.position);
      aura.scale.set(1.45,1.45,1);gasGlow.add(aura);
    }
  }

  // The course polygons are clipped along the stepped crest and around
  // both storeroom apertures. The doorway reveals continue into the wall.
  const southX=-2.205,northX=2.205;
  const doors=[
    {name:"arch",z:-5.78,width:1.52,base:passageY(-5.78),jamb:1.57,arch:.388},
    {name:"grille",z:-.73,width:.91,base:passageY(-.73),jamb:1.91,arch:0}
  ];
  function aperture({z,width,base,jamb,arch},frame=0){
    const half=width/2+frame;
    const p=[[z-half,base-.18],[z+half,base-.18],[z+half,base+jamb+(arch?0:frame)]];
    if(arch)for(let index=1;index<12;index++){
      const theta=index*Math.PI/12;
      p.push([z+half*Math.cos(theta),base+jamb+(arch+frame)*Math.sin(theta)]);
    }
    p.push([z-half,base+jamb+(arch?0:frame)]);
    return p;
  }
  function clip(points,fn){
    const result=[];
    for(let i=0;i<points.length;i++){
      const a=points[i],b=points[(i+1)%points.length],va=fn(a),vb=fn(b);
      if(va>=-.000001)result.push(a);
      if((va>0&&vb<0)||(va<0&&vb>0)){
        const t=va/(va-vb);
        result.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t)]);
      }
    }
    return result;
  }
  function cut(poly,opening){
    const out=[];
    let remaining=poly;
    for(let i=0;i<opening.length&&remaining.length>=3;i++){
      const a=opening[i],b=opening[(i+1)%opening.length];
      const cross=p=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
      const outside=clip(remaining,p=>-cross(p));
      if(outside.length>=3)out.push(outside);
      remaining=clip(remaining,cross);
    }
    return out;
  }
  function wallSurface(p,mat,x,poly,out){
    const vertices=poly.map(([z,y])=>V(x,y,z));
    // The stair walls use back-to-back planes to retain each ashlar edge.
    if(out<0)vertices.reverse();
    const data=geometryBatch(p,mat),i=data.pos.length/3;
    for(const q of vertices){data.pos.push(q.x,q.y,q.z);data.uv.push(q.z/1.83,q.y/1.83);}
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(vertices.map(q=>new T.Vector2(q.z,q.y)),[])){
      const direction=vertices[b].clone().sub(vertices[a]).cross(vertices[c].clone().sub(vertices[a])).x;
      if(direction*out>0)data.indices.push(i+a,i+b,i+c);else data.indices.push(i+a,i+c,i+b);
    }
  }
  for(const side of [-1,1]){
    const wx=side<0?southX:northX,ss=group(side<0?"duddell_south_wall":"duddell_north_wall",masonry);
    const openings=side<0?doors.map(d=>aperture(d)):[];
    const stoneRandom=rng(523+side);
    for(let i=0;i<line.length-1;i++){
      const [a,ay]=line[i],[b,by]=line[i+1],sloped=z=>lerp(ay,by,(z-a)/(b-a));
      const foot=z=>side<0?passageY(z)-.03:Math.max(-.06,(toe-z-5)*.31);
      let base=[[b,foot(b)],[a,foot(a)],[a,ay],[b,by]];
      if(foot(a)>ay||foot(b)>by)base=clip(base,p=>sloped(p[0])-p[1]);
      for(const poly of openings.reduce((parts,opening)=>parts.flatMap(p=>cut(p,opening)),[base])){
        if(poly.length>=3)wallSurface(ss,blockJoint,wx-side*.033,poly,side);
      }
      for(let row=0;row<29;row++){
        const bottom=row*.308-.04,top=bottom+.298;
        if(bottom>Math.max(ay,by))break;
        let cursor=crest-(row%2)*.851-.037;
        for(let column=0;cursor<toe;column++){
          const length=1.70+(stoneRandom()-.5)*.35;
          const start=Math.max(b,cursor+.013),end=Math.min(a,cursor+length-.011);
          cursor+=length;
          if(end-start<.008)continue;
          let piece=[[start,bottom],[end,bottom],[end,top],[start,top]];
          piece=clip(clip(piece,p=>sloped(p[0])-p[1]),p=>p[1]-foot(p[0]));
          if(piece.length<3)continue;
          const stone=walls[(row*3+column+i+(side<0?1:0))%walls.length];
          const x=wx+side*(stoneRandom()-.3)*.025;
          for(const poly of openings.reduce((parts,opening)=>parts.flatMap(p=>cut(p,opening)),[piece])){
            if(poly.length>=3)wallSurface(ss,stone,x,poly,side);
          }
        }
      }
      beam(ss,limestone,V(side*2.078,ay-.033,a),V(side*2.078,by-.033,b),.314,.186);
    }
  }
  for(const door of doors){
    const p=group("duddell_door_"+door.name,undercrofts);
    const ring=aperture(door),outer=aperture(door,door.arch?.164:.076);
    const {z,width:w,base:y,jamb,arch}=door;
    const face=southX-.017,reveal=southX+.24;
    wallSurface(p,oldPaint,reveal+.024,ring,-1);
    for(let i=1;i<ring.length;i++){
      const a=ring[i],b=ring[(i+1)%ring.length],c=outer[i],d=outer[(i+1)%ring.length];
      wallSurface(p,arch?rose[i%3]:moulding,face,[[...a],[...b],[...d],[...c]],-1);
      quad(p,wallStoneForDoor(arch),V(face,a[1],a[0]),V(reveal,a[1],a[0]),
        V(reveal,b[1],b[0]),V(face,b[1],b[0]));
    }
    const thresholdX=(face+reveal)/2;
    box(p,faceStone,thresholdX,y-.028,z,.36,.09,w+.28);
    if(arch){
      for(let col=0;col<14;col++){
        const dz=(col-6.5)*w/14;
        const h=jamb+arch*Math.sqrt(1-(dz/(w/2))**2)-.026;
        box(p,col%3?oldPaint:ironEdge,reveal,y+h/2,z+dz,.039,h,w/14-.005);
      }
      for(const g of [-.38,.38]){
        for(const h of [.30,1.23])box(p,iron,reveal-.028,y+h,z+g,.046,.041,.47);
      }
      for(const g of [-.093,.093]) round(p,iron,reveal-.052,y+.92,z+g,.026,.044);
      box(p,iron,reveal-.032,y+.98,z,.055,.206,.024);
    }else{
      box(p,moulding,southX-.034,y+jamb+.077,z,.105,.157,w+.151);
      for(let i=0;i<10;i++){
        const zz=z+(i-4.5)*w/10;
        beam(p,iron,V(reveal-.14,y+.048,zz),V(reveal-.14,y+jamb-.039,zz),.020,.016);
      }
      for(const height of [.12,.46,1.16,1.81])box(p,iron,reveal-.152,y+height,z,.035,.036,w);
      beam(p,ironEdge,V(reveal-.164,y+.16,z-w*.43),V(reveal-.164,y+1.72,z+w*.43),.022,.028);
      beam(p,ironEdge,V(reveal-.164,y+.16,z+w*.43),V(reveal-.164,y+1.72,z-w*.43),.022,.028);
    }
  }
  function wallStoneForDoor(arch){return arch?rose[1]:faceStone;}
  for(const side of [-1,1]){
    const length=side<0?3.7:2.7,height=side<0?1.4:.75;
    const z=crest+.006,x=side*(railX+.21+length/2),m=faceStone;
    box(parapets,blockJoint,x,highY+height/2,z,length,height,.405);
    for(let row=0;row<Math.ceil(height/.283);row++){
      const h=Math.min(.277,height-row*.283);
      for(let i=0;i<3;i++){
        const w=length/3,dx=(i-1)*w;
        box(parapets,walls[(row*2+i+5)%walls.length],x+dx,highY+row*.283+h*.5,z,w-.010,h,.416);
      }
    }
    box(parapets,moulding,x,highY+height+.014,z,length+.055,.079,.467);
    box(parapets,limestone,x,highY+.12,z,length+.030,.208,.445);
    if(side<0&&!map){
      box(parapets,signBrass,x-.38,highY+.91,z-.221,.584,.448,.037);
      label(parapets,["都爹利街石階及煤氣路燈","DUDDELL STREET STEPS & GAS LAMPS","法定古蹟  ·  DECLARED MONUMENT"],x-.38,highY+.91,z-.245,.543,.393,Math.PI,
        {back:"#ad8c59",color:"#382b20"});
    }
  }

  const access=group("duddell_baskerville_access",monument),upper=rests[1],accessZ=(upper.z0+upper.z1)/2;
  for(let i=0;i<6;i++){
    const x=railX+.224+(i+.5)*.245,h=(i+1)*.146;
    box(access,stones[(i+3)%stones.length],x,upper.y+(h-.23)/2,accessZ,.245,h+.23,1.50);
  }
  box(access,faceStone,railX+1.83,upper.y+.788,accessZ,.38,.177,1.50);
  if(!map){
    for(const s of [-1,1]){
      const z=accessZ+s*.761;
      beam(access,brass,V(railX+.22,upper.y+.84,z),V(railX+1.89,upper.y+1.79,z),.029,.029,cylinder);
      for(const x of [.32,1.12,1.86])beam(access,iron,V(railX+x,upper.y+x*.59,z),V(railX+x,upper.y+.703+x*.59,z),.022,.017);
    }
  }
  box(monument,concrete,0,-.108,toe+.29,4.5,.20,.58);
  const specs={rise,width,toe,crest,highY,landingRun,stations,sections,rests,stairs,balusterCount,railX,doors,southX,
    northX,accessZ};
  const context=map?null:window.addDuddellStreetContext({T,root,group,V,tau,rng,material,grain,tiling,label,
    box,round,blob,flat,beam,mesh,tube,quad,ground,wallSurface,capY,moulding,limestone,faceStone,walls,iron,brass,
    seam,blockJoint,granite,ashlar,passageY,upperAt,specs});

  for(const {p,m,pos,uv,indices} of surfaces.values()){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();
    mesh(p,g,m);
  }
  for(const {p,m,geometry,items} of instanced.values()){
    const batch=new T.InstancedMesh(geometry,m,items.length);
    items.forEach((matrix,i)=>batch.setMatrixAt(i,matrix));
    batch.computeBoundingBox();batch.castShadow=!map&&!m.transparent;batch.receiveShadow=!m.transparent;p.add(batch);
  }
  root.userData.duddellSpec=specs;
  root.userData.detailViews={
    overview:{target:[-.2,4.3,-1.2],theta:-.65,phi:.95,span:20.4,frameWidth:32.2,mobile:{span:24,frameWidth:26}},
    street:{target:[0,3.42,-1],theta:.037,phi:1.673,distance:15.8,fieldOfView:52,mobile:{distance:16.5,fieldOfView:57}},
    crest:{target:[.05,6.56,3.9],theta:3.01,phi:1.32,distance:18.7,fieldOfView:53,mobile:{distance:19.5,fieldOfView:61}},
    upper:{target:[.21,9.25,-10.43],theta:2.81,phi:1.18,distance:10.4,fieldOfView:52,mobile:{distance:12.5,fieldOfView:62}},
    landing:{target:[.0,4.53,-1.32],theta:-.19,phi:.74,distance:6.6,fieldOfView:53,mobile:{distance:8.0,fieldOfView:59}},
    branch:{target:[1.46,6.69,accessZ],theta:-.77,phi:1.50,distance:6.0,fieldOfView:56,mobile:{distance:7.3,fieldOfView:60}},
    alley:{target:[-2.04,3.36,-2.91],theta:-1.49,phi:1.30,span:8.62,frameWidth:16.0,mobile:{span:10.5,frameWidth:13.6}},
    stones:{target:[-1.75,3.38,3.81],theta:.96,phi:1.24,distance:3.46,fieldOfView:53,mobile:{distance:4.5,fieldOfView:55}},
    lamp:{target:[1.90,2.33,9.97],theta:.56,phi:1.55,distance:3.82,fieldOfView:54,mobile:{distance:4.3,fieldOfView:55}},
    night:{target:[-.05,3.24,-.48],theta:-.11,phi:1.645,distance:15.7,fieldOfView:52,
      exposure:1.18,lightScale:[.21,.26,.32,.29],animate:true,mobile:{distance:16.5,fieldOfView:57}}
  };
  root.userData.setPreviewView=view=>{
    gasGlow.visible=!map&&view==="night";
    mantle.emissiveIntensity=gasGlow.visible?2.54:0;
    for(const light of fixtures)light.intensity=26;
    if(context)context.show(view);
  };
  root.userData.advancePreview=time=>{
    fixtures.forEach((light,i)=>light.intensity=26+.80*Math.sin(time*3.3+i*.57)+.42*Math.sin(time*7.4-i*.9));
  };
  root.userData.setPreviewView(map?"map":"overview");
  return root;
};
