/* M+, West Kowloon Cultural District. Local +z is the harbour-facing side.
 * Dimensions follow the museum's published data. H&dM photographs and
 * drawings inform the exterior, the entrance and the roof garden.
 */
window.buildMPlusMuseum=function buildMPlusMuseum(detail){
  const T=window.THREE;
  const root=new T.Group();
  const group=(name,p=root)=>{
    const g=new T.Group();
    g.name=name;p.add(g);return g;
  };
  const finish=window.makeHKFinishes(root,detail),{far,atlas}=finish;
  const podium=group("cantilevered_galleries_and_ceramic_fins");
  const tower=group("slender_tower_and_horizontal_louvres");
  const base=group("public_space_beneath_the_cantilever");
  const landscape=group("roof_garden_and_skylights");
  const park=group("museum_edges_and_art_park");
  const facadeDisplay=group("illustrative_media_facade");
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const up=v(0,1,0);
  const mat=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.76,...options});
  const unitBox=new T.BoxGeometry(1,1,1);
  const unitPlane=new T.PlaneGeometry(1,1);
  const tube=new T.CylinderGeometry(1,1,1,12);
  const stemTube=new T.CylinderGeometry(1,1,1,8);
  const leaf=new T.IcosahedronGeometry(1,far?0:1);
  const lampDome=new T.SphereGeometry(.76,16,8,0,Math.PI*2,0,Math.PI*.49);
  const sample=new T.Object3D();
  const identity=new T.Quaternion();
  const batches=new Map();
  function object(p,geometry,material,position,size,rotation=identity){
    const key=`${p.id}/${geometry.id}/${material.id}`;
    if(!batches.has(key)) batches.set(key,{p,geometry,material,instances:[]});
    sample.position.copy(position);
    sample.scale.set(...size);
    sample.quaternion.copy(rotation);
    sample.updateMatrix();
    batches.get(key).instances.push(sample.matrix.clone());
  }
  const box=(p,m,w,h,d,x,y,z)=>object(p,unitBox,m,v(x,y,z),[w,h,d]);
  const cylinder=(p,m,r,h,x,y,z)=>object(p,tube,m,v(x,y,z),[r,h,r]);
  const plane=(p,m,w,h,x,y,z)=>object(p,unitPlane,m,v(x,y,z),[w,h,1]);
  function beam(p,m,a,b,w,d=w,rounded=false){
    const delta=b.clone().sub(a);
    const rotation=new T.Quaternion().setFromUnitVectors(up,delta.clone().normalize());
    object(p,rounded?stemTube:unitBox,m,a.clone().lerp(b,.5),[w,delta.length(),d],rotation);
  }
  function mesh(p,geometry,material,x=0,y=0,z=0){
    const result=new T.Mesh(geometry,material);
    result.position.set(x,y,z);p.add(result);return result;
  }
  function random(seed){
    return ()=>{
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      return seed/4294967296;
    };
  }
  function art(w,h,paint){
    const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
    paint(canvas.getContext("2d"),w,h);
    const tex=new T.CanvasTexture(canvas);
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;return tex;
  }
  function repeat(tex,x,y){
    const map=tex.clone();map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(x,y);
    map.needsUpdate=true;return map;
  }
  function label(p,x,y,z,w,h,text,subtitle=""){
    const texture=art(768,256,(ctx,width,height)=>{
      ctx.fillStyle="#edede6";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="800 186px Arial";
      ctx.fillText(text,width/2,subtitle?height*.35:height*.53,width*.95);
      if(subtitle){
        ctx.font="600 49px Arial, 'PingFang TC', sans-serif";
        ctx.fillText(subtitle,width/2,height*.77,width*.95);
      }
    });
    plane(p,new T.MeshBasicMaterial({map:texture,toneMapped:false,transparent:true,alphaTest:.05}),w,h,x,y,z);
  }
  const facadeGreen=mat(0x1d2826,{roughness:.63});
  const recess=mat(0x202928,{roughness:.89});
  const edge=mat(0x4a5450,{metalness:.15,roughness:.58});
  const steel=mat(0x757d75,{metalness:.25,roughness:.52});
  const warmerSteel=mat(0x8c7856,{metalness:.33,roughness:.57});
  const lampWhite=mat(0xede0bd,{
    emissive:0xffc270,emissiveIntensity:.38,roughness:.53
  });
  const hedge=mat(0x667354);
  const walkway=mat(0xc0bbae);
  const roofStone=mat(0xb2b0a1);
  const blackGlass=mat(0x233336,{roughness:.38,metalness:.16});
  const shutter=mat(0x384747,{roughness:.45,metalness:.16});
  const lobbyGlass=new T.MeshStandardMaterial({
    color:0x5b7777,roughness:.38,metalness:.15,opacity:.36,transparent:true,
    depthWrite:false,side:T.DoubleSide
  });
  const columnTexture=art(512,512,(ctx,w,h)=>{
    const rng=random(11);
    ctx.fillStyle="#b6b3a7";ctx.fillRect(0,0,w,h);
    for(let i=0;i<14000;i++){
      ctx.fillStyle=rng()>.55?"#ddd6bf1a":"#6e68561f";
      ctx.fillRect(rng()*w,rng()*h,.75+rng()*2,2+rng()*5);
    }
    for(let x=2;x<w;x+=20){
      ctx.fillStyle="#615c573e";ctx.fillRect(x,0,.9,h);
      ctx.fillStyle="#e1dccc25";ctx.fillRect(x+1,0,.95,h);
    }
    for(let y=0;y<h;y+=128){
      ctx.fillStyle="#77736b2b";ctx.fillRect(0,y,w,.9);
    }
  });
  const concrete=mat(0xd0c9ba,{map:repeat(columnTexture,1.6,1.2)});
  const warmerConcrete=mat(0xd6cbb7,{map:repeat(columnTexture,1.4,1.0)});
  const paving=art(384,384,(ctx,w,h)=>{
    const rng=random(401);
    ctx.fillStyle="#686b66";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=12) for(let x=-24;x<w;x+=24){
      const val=148+rng()*24;
      ctx.fillStyle=`rgb(${val},${val+1},${val-5})`;
      ctx.fillRect(x+(y/12)%2*12,y,23,11);
    }
  });
  const boardPaving=art(512,512,(ctx,w,h)=>{
    const rng=random(310);
    ctx.fillStyle="#8c8779";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=16) for(let x=-128;x<w;x+=128){
      const n=Math.floor(174+rng()*28);
      ctx.fillStyle=`rgb(${n},${n-2},${n-9})`;
      const xx=x+(y/16%4)*32;
      ctx.fillRect(xx,y,127,15.25);
      ctx.fillStyle=rng()>.5?"#d2cbb438":"#4d47301c";
      for(let i=0;i<6;i++) ctx.fillRect(xx,y+1+rng()*14,126,.47);
    }
  });
  const promenadeFloor=mat(0xa9aca1,{map:repeat(boardPaving,14,18)});
  const podiumCeiling=mat(0x9b9281,{map:repeat(columnTexture,24,20)});
  finish.glass("gallery",blackGlass,.255,94,1.96);
  finish.glass("foyer",lobbyGlass,.56,86);
  finish.masonry(concrete,2.48,1.49);
  finish.masonry(warmerConcrete,2.48,1.49);
  finish.masonry(promenadeFloor,.86,.43,1);
  finish.masonry(podiumCeiling,1.22,2.44,2);
  // Extruded glazed half-pipes have an open back, a dark inner lip and a
  // return at the bottom. Shortened pipes retain the same course height.
  function flutedSection(){
    const n=far?4:atlas?7:12,pts=[],uv=[],idx=[];
    for(let i=0;i<=n;i++){
      const a=Math.PI*i/n;
      for(const [y,r] of [[0,.99],[1,.99],[0,.80],[1,.80]]){
        pts.push(Math.cos(a)*r,y-.5,Math.sin(a)*r);uv.push(i/n,y);
      }
      if(!i)continue;
      const k=4*(i-1);
      idx.push(k,k+1,k+5,k,k+5,k+4);
      if(!far)idx.push(k+2,k+7,k+3,k+2,k+6,k+7,k,k+4,k+6,k,k+6,k+2,k+1,k+7,k+5,k+1,k+3,k+7);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pts,3));
    geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();return geo;
  }
  const flutes=flutedSection();
  const enamel=art(256,256,(ctx,w,h)=>{
    const r=random(995);
    ctx.fillStyle="#c3c8bc";ctx.fillRect(0,0,w,h);
    for(let j=0;j<1900;j++){
      ctx.fillStyle=j%2?"#e0dcb817":"#28382a12";
      ctx.fillRect(r()*w,r()*h,1+r()*2,1+r()*38);
    }
    ctx.fillStyle="#101a16";ctx.fillRect(0,0,w,6);
    ctx.fillStyle="#f0e4ca";ctx.fillRect(0,6,w,3);ctx.fillRect(0,h-3,w,2);
    for(const x of [1,w-5])ctx.fillRect(x,0,3,h);
  });
  const ceramic=new Map(),tones=[0x43524a,0x576358,0x4f5c51,0x45544a,0x5c6653,0x48594e];
  function glaze(index,length,across=false){
    const repeats=Math.max(1,Math.round(length/(across?.79:.61)));
    const key=[index,repeats,across].join("/");
    if(!ceramic.has(key)){
      const tex=repeat(enamel,1,repeats);
      if(across){tex.rotation=Math.PI/2;tex.repeat.set(1,repeats)}
      ceramic.set(key,mat(tones[index],{map:tex,roughness:.245,metalness:.12,side:T.DoubleSide}));
    }
    return ceramic.get(key);
  }
  const lampRail=mat(0x87918b,{metalness:.55,roughness:.34});
  const blade=new T.CylinderGeometry(.5,.5,1,atlas?6:8,1,false,Math.PI/8).rotateZ(Math.PI/2);
  const lampsOff=mat(0xb9beb1,{roughness:.43});
  const leafTones=[0x5b7853,0x718e53,0x42683e,0x6e8550,0x7d8054,0x4f704c].map(c=>mat(c));

  const width=117;
  const depth=133;
  const podiumX=width/2;
  const podiumZ=depth/2;
  const canopyY=16.25;
  const mediaBottom=28.20;
  const top=94.0;
  const centreZ=-.75;
  const mediaFront=4.99;
  const faceAngles=[0,Math.PI/2,Math.PI,-Math.PI/2];
  function side(p,name,angle,distance,y=0){
    const g=group(name,p);
    g.rotation.y=angle;
    g.position.set(distance*Math.sin(angle),y,distance*Math.cos(angle));
    return g;
  }

  const roofStair={x0:-9.35,x1:-.1,z0:37.8,z1:42.85};
  function podiumPlate(material,w,h,d,y){
    // Disjoint slabs retain the actual roof opening at every height beneath the top landing.
    const cut=roofStair;
    for(const [a,b,c,e] of [[-w/2,w/2,-d/2,cut.z0],[-w/2,cut.x0,cut.z0,cut.z1],
      [cut.x1,w/2,cut.z0,cut.z1],[-w/2,w/2,cut.z1,d/2]]){
      box(podium,material,b-a,h,e-c,(a+b)/2,y,(c+e)/2);
    }
  }
  podiumPlate(facadeGreen,width-.27,11.90,depth-.22,22.19);
  podiumPlate(podiumCeiling,width-.2,.34,depth-.17,canopyY+.07);
  podiumPlate(roofStone,width+.3,.24,depth+.3,mediaBottom-.12);
  const glazingCuts=[
    [[-51,-26,19.80,24.55],[30,52,18.81,23.5]],
    [[-43,-28,19.80,25.15],[25,44,21.12,25.1]],
    [[-31,-13,19.75,24.7]],
    [[-48,-27,20.01,24.65],[39,53,18.4,23.4]]
  ];
  for(const [i,angle] of faceAngles.entries()){
    const along=i%2===0?width:depth;
    const distance=i%2===0?podiumZ:podiumX;
    const front=side(podium,"vertical_ceramic_rib_elevation",angle,distance);
    const stations=Math.round(along/.54);
    for(let n=0;n<stations;n++){
      const x=(n+.5)*along/stations-along/2;
      const tone=far?0:(n*7+i*11+Math.floor(n/7))%tones.length;
      const cut=glazingCuts[i].find(([min,max])=>x>min&&x<max);
      const lengths=cut?[[canopyY,cut[2]],[cut[3],mediaBottom]]:[[canopyY,mediaBottom]];
      for(const [bottom,top] of lengths){
          const split=21.56;
        for(const [lo,hi,offset] of [[bottom,Math.min(top,split),.094],[Math.max(bottom,split),top,.31]]){
          if(hi<=lo)continue;
          object(front,flutes,glaze(tone,hi-lo),v(x,(lo+hi)*.5,offset),[.208,hi-lo-.017,.218]);
          if(!far)box(front,edge,.074,hi-lo,.165,x,(lo+hi)*.5,offset-.075);
        }
      }
    }
    for(const [x0,x1,y0,y1] of glazingCuts[i]){
      const a=x1-x0,center=(x1+x0)/2;
      plane(front,blackGlass,a,y1-y0,center,(y1+y0)/2,.04);
      for(let x=x0+.43;x<x1;x+=.58) box(front,edge,.088,y1-y0,.22,x,(y1+y0)/2,.24);
      box(front,edge,a,.135,.26,center,y0,.18);
      box(front,edge,a,.135,.26,center,y1,.18);
    }
    box(front,edge,along,.14,.46,0,mediaBottom+.05,.04);
  }

  const facadeDepth=10.64;
  const towerWidth=110;
  box(tower,blackGlass,107.08,63.7,9.37,0,60.75,centreZ);
  box(tower,recess,106.90,1.12,9.5,0,28.87,centreZ);
  box(tower,roofStone,102.5,.42,8.8,0,91.20,centreZ);
  const towerFace=group("continuous_terracotta_louvre_screen",tower);
  const count=122;
  const increment=(top-mediaBottom)/count;
  for(const [i,angle] of faceAngles.entries()){
    const isBroad=i%2===0;
    const elevation=side(towerFace,isBroad?"long_terracotta_elevation":"ceramic_screen_return",
      angle,isBroad?facadeDepth/2:towerWidth/2);
    elevation.position.z+=centreZ;
    const along=isBroad?towerWidth:facadeDepth;
    // Steel mullions and dark glazing are visible through the louvres.
    const n=Math.round(along/(isBroad?1.95:1.31));
    for(let col=0;col<n;col++){
      const x=-along/2+(col+.5)*along/n;
      box(elevation,edge,.092,65.7,.36,x,61.10,.123);
      if(col%4===1&&isBroad) box(elevation,shutter,.32,61.28,.19,x,60.49,-.32);
    }
    for(let row=0;row<count;row++){
      const y=mediaBottom+(row+.43)*increment;

      const pieces=isBroad?10:1;
      const w=along/pieces;
      for(let j=0;j<pieces;j++){
        const x=-along/2+(j+.5)*w;
        const tone=far?0:(row+3*i+j*7)%tones.length;
        if(far)box(elevation,glaze(tone,w,true),w-.066,.195,.36,x,y,.22);
        else{
          object(elevation,blade,glaze(tone,w),v(x,y,.218),[w-.044,.218,.395]);
          if(i===0){
            box(elevation,lampRail,w-.05,.048,.091,x,y+.094,.355);
            box(elevation,lampsOff,w-.07,.019,.032,x,y+.101,.404);
          }
        }
      }
    }
    if(!far)for(let j=0;j<=n;j++){
      const x=(j/n-.5)*along;
      box(elevation,edge,.071,65.6,.48,x,61.05,.15);
      box(elevation,lampRail,.033,65.5,.048,x,61.05,.392);
      if(!atlas)for(let y=29.38;y<93.8;y+=3.78)box(elevation,steel,.159,.15,.23,x,y,.305);
    }
    for(let i=0;i<16;i++) box(elevation,blackGlass,along-.66,.81,.078,0,31.52+i*3.80,-.07);
    box(elevation,edge,along,.28,.43,0,top-.14,.251);
  }
  for(const [x,w,h] of [[-33,29,1.24],[-6,19,1.65],[20,27,1.08],[44,13,1.71]]){
    box(tower,concrete,w,h,6.6,x,91.42+h*.5,centreZ);
    for(let n=0;n<Math.floor(w/2);n++)
      box(tower,steel,.063,.08,5.77,x-w*.5+(n+.54)*2,91.46+h,centreZ);
  }

  const podiumFloorY=6.78;
  const groundTimber=mat(0xafa48e,{map:repeat(boardPaving,8,8)});
  const timberTrim=mat(0xa18461);
  const shadowGlass=mat(0x354647,{roughness:.29,metalness:.11});
  const brushed=mat(0x898e86,{roughness:.47,metalness:.38});
  const offWhite=mat(0xb9bab0);
  const terrazzo=mat(0x88857a);
  finish.masonry(groundTimber,2.45,.145,1);
  finish.masonry(terrazzo,.76,.76,2);
  const groundHalls=group("ground_floor_approaches",base);
  const westEntry=side(groundHalls,"art_park_entrance_and_main_hall",-Math.PI/2,38.7);
  const northEntry=side(groundHalls,"artist_square_entrance",Math.PI,42.65);
  const eastEntry=side(groundHalls,"east_entrance_and_cinema",Math.PI/2,40.1);
  const horizon=group("horizon_terrace_and_waterfront_entrance",base);
  const ceilingY=canopyY-.16;
  const roomH=ceilingY-podiumFloorY;
  function floorBlock(p,m,x0,x1,z0,z1,y,thickness){
    box(p,m,x1-x0,thickness,z1-z0,(x0+x1)/2,y-thickness/2,(z0+z1)/2);
  }
  function wallRun(p,m,a,b,y0,y1,depth){
    const mid=a.map((x,i)=>(x+b[i])/2);
    const angle=Math.atan2(a[1]-b[1],b[0]-a[0]);
    const spin=new T.Quaternion().setFromAxisAngle(up,angle);
    object(p,unitBox,m,v(mid[0],(y0+y1)/2,mid[1]),[Math.hypot(b[0]-a[0],b[1]-a[1]),y1-y0,depth],spin);
  }
  function crossWall(p,x0,x1,z,y0=podiumFloorY,y1=ceilingY,material=concrete){
    wallRun(p,material,[x0,z],[x1,z],y0,y1,.62);
  }
  function sideWall(p,x,z0,z1,y0=podiumFloorY,y1=ceilingY,material=concrete){
    wallRun(p,material,[x,z0],[x,z1],y0,y1,.64);
  }
  function glassFront(p,x0,x1,z,y0,y1,{door,spacing=1.68}={}){
    const sill=y0+.105, lintel=y1-.13;
    const doorStop=door??[];
    const stops=[x0,...doorStop,x1];
    for(let i=0;i<stops.length-1;i++){
      const start=stops[i],end=stops[i+1],leaves=door&&i===1;
      const count=leaves?4:Math.ceil((end-start)/spacing);
      for(let j=0;j<count;j++){
        const a=start+(end-start)*j/count,b=start+(end-start)*(j+1)/count;
        if(leaves){
          const top=sill+3.12;
          plane(p,lobbyGlass,b-a-.094,top-sill,(a+b)/2,(top+sill)/2,z+.14);
          box(p,recess,b-a-.045,.085,.09,(a+b)/2,top,z+.155);
          box(p,recess,.052,top-sill,.09,b-.032,(sill+top)/2,z+.16);
          cylinder(p,brushed,.035,.78,b-.24,sill+1.19,z+.24);
          if(!far){
            for(const y of [.93,1.45])box(p,brushed,.05,.055,.11,b-.24,sill+y,z+.19);
            for(let n=0;n<8;n++)box(p,offWhite,.05,.05,.014,a+(n+.5)*(b-a)/8,sill+1.37,z+.156);
            box(p,brushed,b-a-.07,.113,.081,(a+b)/2,sill+.053,z+.148);
          }
          plane(p,lobbyGlass,b-a-.05,lintel-top,(a+b)/2,(lintel+top)/2,z);
        }else{
          plane(p,lobbyGlass,b-a-.055,lintel-sill,(a+b)/2,(sill+lintel)/2,z);
          box(p,edge,b-a,.043,.07,(a+b)/2,sill+(lintel-sill)*.448,z+.034);
        }
        box(p,recess,.066,lintel-sill,.11,a,(sill+lintel)/2,z+.018);
      }
    }
    box(p,recess,.066,lintel-sill,.116,x1,(sill+lintel)/2,z+.019);
    for(const y of [sill,lintel]) box(p,edge,x1-x0,.116,.168,(x0+x1)/2,y,z+.045);
  }
  function lightStrips(p,x0,x1,z0,z1,y){
    const start=Math.ceil(x0/.95)*.95;
    for(let a=start;a<x1;a+=.95){
      box(p,recess,.162,.075,z1-z0,a,y,(z0+z1)/2);
      box(p,lampWhite,.062,.025,z1-z0-.12,a,y-.044,(z0+z1)/2);
    }
  }
  function suspendedLights(p,positions,y){
    for(const [x,z,bottom,scale] of positions){
      for(let k=0;k<3;k++){
        const a=k/3*Math.PI*2;
        beam(p,warmerSteel,v(x+scale*.94*Math.sin(a),y,z+scale*.94*Math.cos(a)),
          v(x,bottom+.11,z),.027,.027,true);
      }
      object(p,lampDome,warmerSteel,v(x,bottom,z),[scale,scale*.76,scale]);
      cylinder(p,lampWhite,scale*.707,.061,x,bottom-.026,z);
      if(!far){
        cylinder(p,warmerSteel,scale*.76,.049,x,bottom+.018,z);
        cylinder(p,brushed,.093,.23,x,bottom+.409*scale,z);
        cylinder(p,lampWhite,.142,.093,x,bottom-.068,z);
        for(let k=0;k<3;k++){
          const a=k/3*Math.PI*2;
          cylinder(p,warmerSteel,.069,.101,x+scale*.94*Math.sin(a),y-.045,z+scale*.94*Math.cos(a));
        }
      }
    }
  }
  // Open the west forecourt and the two lower-level harbour approaches in the base.
  floorBlock(base,concrete,-46.5,46.5,-51,37.5,podiumFloorY-.29,6.45);
  floorBlock(base,concrete,-46.5,-15,37.5,52.5,podiumFloorY-.29,6.45);
  floorBlock(base,concrete,8,46.5,37.5,52.5,podiumFloorY-.29,6.45);
  floorBlock(base,promenadeFloor,-57.2,57.2,-63.3,43.2,podiumFloorY,.26);
  floorBlock(base,promenadeFloor,-57.2,-16.3,43.2,64.65,podiumFloorY,.26);
  floorBlock(base,promenadeFloor,9.7,57.2,43.2,64.65,podiumFloorY,.26);

  // G/F: the Art Park doors sit between two projecting concrete volumes.
  crossWall(westEntry,-61.5,1.8,13.1);
  crossWall(westEntry,16.8,38.1,11.4);
  crossWall(westEntry,38.1,58.7,7.45);
  sideWall(westEntry,1.8,-9.7,13.1);
  sideWall(westEntry,16.8,-7.0,11.4);
  sideWall(westEntry,38.1,7.45,11.4);
  glassFront(westEntry,1.8,16.8,-.15,podiumFloorY,14.6,{door:[4.3,13.7]});
  label(westEntry,-1.9,9.84,13.48,4.74,1.84,"M+");
  // The recessed lintel and return cheeks remain visible through the portico.
  box(westEntry,warmerConcrete,15.76,1.16,13.88,9.28,15.51,6.58);
  box(westEntry,offWhite,18.62,.23,14.07,8.87,16.08,15.0);
  for(let i=0;i<6;i++) box(westEntry,edge,18.58,.012,.036,8.87,15.962,9.10+i*2.18);
  lightStrips(westEntry,2.13,16.51,-.15,11.75,14.894);
  lightStrips(westEntry,4.3,15.9,-8.8,-.18,14.65);
  floorBlock(westEntry,terrazzo,1.52,20.2,-11.8,.14,podiumFloorY+.018,.061);
  sideWall(westEntry,18.3,-11.8,-3.5,podiumFloorY,13.98,warmerConcrete);
  crossWall(westEntry,3.0,10.8,-11.8,podiumFloorY,13.98,warmerConcrete);
  box(westEntry,concrete,4.15,1.17,1.67,14.11,7.405,-7.8);
  box(westEntry,offWhite,4.31,.106,1.78,14.11,7.999,-7.8);
  box(westEntry,brushed,.105,1.33,.105,2.28,7.435,10.7);
  const parkPortico=group("art_park_concrete_piers",westEntry);
  for(const [x,z,w,d] of [[-16,18.1,2.72,1.8],[19.4,16.1,2.65,1.72],[41.65,13.55,2.03,1.85]]){
    box(parkPortico,concrete,w,roomH,d,x,podiumFloorY+roomH/2,z);
  }
  suspendedLights(westEntry,[[5.1,8.4,10.1,.84],[9.8,9.7,10.3,.76],[13.8,8.7,9.95,.75],
    [18.75,9.4,10.22,.64],[9.06,4.24,10.27,.58],[13.75,4.4,10.02,.66]],ceilingY);

  if(!far){
    const hall=group("art_park_recess_and_wayfinding",westEntry);
    for(const [x,z] of [[1.95,13.18],[16.65,11.46],[19.4,17.0],[-16,19.08]]){
      finish.contact(hall,x,6.798,z,6,4);
    }
    finish.contact(hall,9.28,6.804,1.8,28,18,.66);
    for(let i=0;i<35;i++)box(hall,recess,.088,6.84,.118,2.92+i*.23,10.51,-11.36);
    for(const x of [4.3,9,13.7]){
      box(hall,brushed,.058,2.74,.058,x,11.8,-.01);
      box(hall,lampWhite,.083,.024,1.28,x,13.43,-1.62);
    }
    box(hall,recess,3.4,.76,.084,14.56,9.17,-6.02);
    label(hall,14.56,9.17,-5.966,3.29,.71,"M+","詢問處  Information");
    for(const x of [2.57,15.94]){
      box(hall,brushed,.59,1.16,.39,x,7.36,2.13);
      box(hall,recess,.495,.09,.024,x,7.75,2.34);
      box(hall,offWhite,.66,.04,.46,x,7.96,2.13);
    }
    for(const x of [3.2,7.8,12.4,16.5])for(const z of [14.2,18.1]){
      cylinder(hall,brushed,.098,.035,x,15.95,z);
      cylinder(hall,lampWhite,.062,.015,x,15.922,z);
    }
    for(const x of [3.45,7.72,12.05,16.08]){
      const z=13.9+Math.cos(x)*.96;
      suspendedLights(hall,[[x,z,10.4+Math.sin(x)*.24,.79]],15.95);
    }
  }

  // The north and east doors flank the main hall and have their own setbacks.
  crossWall(northEntry,-54.9,-14.8,8.25);
  crossWall(northEntry,14.8,55,13.15);
  sideWall(northEntry,-14.8,-2.6,8.25);
  sideWall(northEntry,14.8,-2.6,13.15);
  glassFront(northEntry,-14.7,14.7,-2.6,podiumFloorY,15.31,{door:[-8.45,3.7],spacing:2.01});
  box(northEntry,concrete,29.8,.64,12.6,0,15.73,3.46);
  for(const u of [-17.5,17.9]) box(northEntry,concrete,2.4,roomH,1.92,u,podiumFloorY+roomH/2,17.28);
  label(northEntry,19.2,9.6,13.52,4.4,1.69,"M+");
  lightStrips(northEntry,-14.5,14.66,-.5,7.7,15.365);
  suspendedLights(northEntry,[[-11.9,13.29,10.33,.92],[-5.26,14.88,9.95,1.03],
    [2.26,12.2,10.51,.84],[7.7,15.5,10.21,.92],[12.65,11.82,10.1,.82],
    [-8.6,8.84,10.59,.73],[-1.8,7.9,10.34,.83],[4.85,9.77,10.52,.63],
    [10.25,7.8,9.99,.71]],ceilingY);
  crossWall(eastEntry,-59.5,-33.3,9.7);
  crossWall(eastEntry,-18.1,-13,11.2);
  crossWall(eastEntry,17.1,26.5,12.6);
  crossWall(eastEntry,48.0,62.2,9.6);
  glassFront(eastEntry,-33.3,-18.1,4.35,podiumFloorY,14.8,{door:[-30.91,-21.25]});
  glassFront(eastEntry,-13,17.1,-3.6,podiumFloorY,14.1,{door:[-4.8,7.3]});
  glassFront(eastEntry,26.5,48,7.9,podiumFloorY,14.9);
  for(const [u,depth] of [[-33.3,5.35],[-18.1,6.85],[-13,14.8],[17.1,16.2],[26.5,4.70],[48,1.7]]){
    sideWall(eastEntry,u,4.35-depth,4.35+depth*.45);
  }
  for(const u of [-45.55,-18,23.28,52.4]) box(eastEntry,concrete,2.13,roomH,1.28,u,podiumFloorY+roomH/2,15.25);
  lightStrips(eastEntry,-12.62,16.83,-3.6,4.22,14.24);

  // South: a timber terrace cuts into the centre of the podium above the B1 entrance.
  const south=side(groundHalls,"harbour_level_recesses",0,44.9);
  crossWall(south,-49,-17.6,7.62);
  crossWall(south,12.7,55.8,9.1);
  sideWall(south,-17.6,-6.2,11.55);
  sideWall(south,12.7,-6.2,13.15);
  glassFront(south,-14.2,9.8,-6.2,podiumFloorY,15.3,{door:[-7.6,3.36]});
  floorBlock(horizon,groundTimber,-16.3,9.7,43.2,49.7,6.69,.36);
  const terraceTiers=group("horizon_terrace_timber_seating_and_steps",horizon);
  for(let i=0;i<6;i++){
    const z=49.7+2.25*i,y=6.67-.46*(i+1);
    floorBlock(terraceTiers,concrete,-16.3,9.7,z,z+2.25,y,.56);
    floorBlock(terraceTiers,groundTimber,-16.19,9.59,z+.06,z+2.20,y+.086,.085);
    if(i%2===1) floorBlock(terraceTiers,timberTrim,-14.9,-3.03,z-.23,z+.45,y+.255,.17);
    for(let j=0;j<3;j++){
      const d=z+.75*j;
      floorBlock(terraceTiers,groundTimber,5.59,9.69,d,d+.754,y+.083+.145*(2-j),.235);
    }
  }
  for(const x of [-16.28,9.72]){
    box(horizon,concrete,.75,3.18,13.74,x,5.26,55.75);
    beam(horizon,edge,v(x,7.49,49.55),v(x,4.80,63.29),.049,.055,true);
    for(let i=0;i<9;i++){
      const zz=49.62+i*1.70;
      cylinder(horizon,steel,.027,1.02,x,7.86-i*.338,zz);
    }
  }
  floorBlock(horizon,concrete,-16.18,9.58,47.6,62.61,4.16,.72);
  for(const x of [-15.18,8.63]){
    box(horizon,concrete,1.38,4.32,7.15,x,2.21,56.46);
    box(horizon,concrete,1.79,.54,13.49,x,4.17,55.66);
  }
  for(const [x,z,w,d] of [[-44.1,57.9,2.5,3.15],[-18.1,55.25,2.46,2.1],[13.4,56.0,2.25,1.91],[43.7,60.2,2.57,2.55]]){
    box(horizon,concrete,w,roomH,d,x,podiumFloorY+roomH/2,z);
  }
  floorBlock(horizon,promenadeFloor,-39.2,34.7,50.4,70.4,.695,.27);
  crossWall(horizon,-46.3,-14.95,51.35,.64,6.43,concrete);
  crossWall(horizon,12.76,46.85,51.35,.64,6.43,concrete);
  glassFront(horizon,-14.95,12.76,48.05,.65,6.34,{door:[-8.39,2.45],spacing:1.94});
  crossWall(horizon,-12.8,10.8,36.95,.66,6.4,shadowGlass);
  lightStrips(horizon,-13.5,10.8,47.74,53.05,6.41);
  suspendedLights(horizon,[[-10.6,55.72,3.71,.61],[-3.89,54.30,3.62,.58],[2.24,54.25,3.46,.54],[9.1,55.52,3.74,.58]],6.37);

  // Public access next to the Learning Hub. Model the visible approach flights and rail profiles.
  function accessEscalator(p,x,z0,z1,y0,y1){
    const run=z1-z0,w=2.03,steps=Math.ceil(Math.abs(run)/.43);
    for(let i=0;i<steps;i++){
      const a=i/steps,b=(i+1)/steps,za=z0+run*a,zb=z0+run*b;
      const y=y0+(y1-y0)*a;
      floorBlock(p,brushed,x-w/2,x+w/2,Math.min(za,zb),Math.max(za,zb)+.004,y,.164);
      box(p,recess,w-.105,.02,.038,x,y+.01,za);
    }
    for(const s of [-1,1]){
      const xx=x+s*(w/2+.074);
      beam(p,brushed,v(xx,y0-.53,z0),v(xx,y1-.53,z1),.21,1.06);
      beam(p,edge,v(xx,y0+1.01,z0-.05),v(xx,y1+1.01,z1),.086,.104,true);
      for(let i=0;i<=7;i++){
        const t=i/7,z=z0+run*t,y=y0+(y1-y0)*t;
        cylinder(p,brushed,.021,1.02,xx,y+.51,z);
      }
    }
  }
  const escalators=group("art_park_public_escalator_approaches",base);
  for(const [x,z] of [[-53.3,64.8],[-20.3,61.7]]){
    for(const off of [-1.14,1.14]) accessEscalator(escalators,x+off,z,z-16.85,6.79,14.32);
    box(escalators,concrete,5.86,.49,2.66,x,14.03,z-17.88);
    for(const side of [-1,1]) box(escalators,concrete,.4,roomH,2.7,x+side*2.9,podiumFloorY+roomH/2,z-17.85);
  }

  const stair=group("art_park_public_stairs",park);
  for(let i=0;i<30;i++){
    const h=.216*(i+1);
    box(stair,promenadeFloor,.67,h,24.9,-61.84+i*.67,h/2,43.8);
    box(stair,edge,.054,.025,24.72,-62.15+i*.67,h+.006,43.8);
  }
  for(const z of [31.32,43.8,56.28]){
    beam(stair,steel,v(-62.4,.90,z),v(-41.3,7.42,z),.046,.046,true);
    for(let i=0;i<9;i++){
      const x=-62.10+i*2.56,h=.94+i*.79;
      cylinder(stair,steel,.031,.94,x,h-.48,z);
    }
  }
  // The broad harbour and east landings follow the podium edge.
  box(park,promenadeFloor,146,.46,150,-.85,.21,1.3);
  box(park,promenadeFloor,111.1,.38,20.7,0,.47,70.2);
  box(park,concrete,29.9,6.25,88.5,-58.15,3.39,-19.35);
  box(park,promenadeFloor,30.08,.31,88.5,-58.15,6.628,-19.35);
  const ramp=new T.BufferGeometry();
  ramp.setAttribute("position",new T.Float32BufferAttribute([
    -81,.45,-63.6,-81,.45,24.67,-73.19,6.78,-63.6,-73.19,6.78,24.67
  ],3));
  ramp.setIndex([0,1,2,1,3,2]);
  ramp.computeVertexNormals();
  mesh(park,ramp,hedge);
  box(park,walkway,8.9,.48,129.0,62.86,.53,-1.5);
  for(const x of [-58.8,58.65]){
    box(park,concrete,1.15,5.66,27.3,x,3.12,50.3);
  }
  const parkSeed=random(738);
  const drift=random(8378),sprigs=finish.spray(98,atlas?13:32);
  const fronds=[0x798447,0x496431,0x869453,0x95a24e,0x734136].map(c=>mat(c,{vertexColors:true,side:T.DoubleSide}));
  function tree(p,x,z,y,height){
    const bark=matTreeBark;
    cylinder(p,bark,.100,height*.68,x,y+height*.34,z);
    for(let i=0;i<6;i++){
      const a=i*2.40,range=parkSeed()*height*.42;
      const r=height*(.25+parkSeed()*.14);
      const tip=v(x+range*Math.cos(a),y+height*(.58+parkSeed()*.35),z+range*Math.sin(a));
      object(p,leaf,leafTones[i%leafTones.length],tip,[r*.82,r*.72,r*.86]);
      if(!far){
        beam(p,bark,v(x,y+height*.28,z),tip,.042,.042,true);
        for(let j=0;j<7;j++){
          const t=j*2.4;
          object(p,sprigs,fronds[(i+j)%4],tip.clone().add(v(.65*r*Math.sin(t),r*(drift()-.44),.65*r*Math.cos(t))),[r*.61,r*.54,r*.57]);
        }
      }
    }
  }
  const matTreeBark=mat(0x675e46);
  for(const [x,z,h] of [[-56,69,2.85],[-53,75,3.26],[-35,75,3.66],[-21,75,3.32],
    [5,74,3.5],[18,74.6,3.43],[42,74.6,3.45],[56,72.5,3.67],[-65,-18,3.80],
    [-65,-32,4.11],[-64,-49,3.92],[64,-30,3.1],[65,-45,3.75]]){
    const base=x<-60?6.34:0;
    box(park,roofStone,3.85,.31,3.6,x,.58+base,z);
    box(park,hedge,3.6,.078,3.30,x,.76+base,z);
    tree(park,x,z,.83+base,h);
  }

  if(!far){
    const blades=finish.spray(180,14);
    for(let j=0;j<111;j++){
      const z=-62+j*.77;
      for(const side of [0,1]){
        const u=side?.92:.06;
        object(park,blades,fronds[(j+side)%4],v(-81+u*7.81,.56+u*6.33,z),[.61,.56,.59]);
      }
    }
    for(const [x,z] of [[-65,-18],[-65,-32],[-64,-49],[-56,69],[-53,75],[-35,75],[-21,75],[5,74.6],[18,74.6],[42,74.6],[56,72.5]]){
      const y=x<-60?7.16:.82;
      finish.contact(park,x,y+.014,z,4.47,3.33);
      for(let j=0;j<14;j++)object(park,blades,fronds[j%3],v(x+1.36*Math.cos(j*2.4),y+.13,z+1.29*Math.sin(j*2.4)),[.49,.38,.47]);
    }
    for(const x of [-48,-32,24,47]){
      box(park,concrete,4.15,.383,.57,x,.848,70.54);
      for(let j=0;j<5;j++)box(park,timberTrim,4.19,.063,.10,x,1.076,70.31+j*.115);
    }
    finish.contact(park,0,.68,64,103,13,.58);
    for(let j=0;j<3;j++){
      const z=33+j*10.25;
      for(const x of [-54,52])box(park,roofStone,.047,.027,10.24,x,6.787,z);
    }
    for(const x of [-46,-26,24,45])for(let i=0;i<5;i++){
      cylinder(park,brushed,.085,.82,x+1.3*i,1.09,79.25);
      cylinder(park,offWhite,.089,.034,x+1.3*i,1.456,79.25);
    }
  }
  const roofY=28.214;
  const deckGroup=group("roof_promenade_and_visitable_paths",landscape);
  const garden=group("mapped_roof_garden_planting_beds",landscape);
  const roofDetails=group("roof_access_and_service_structures",landscape);
  const deckMat=mat(0xb7b29f,{map:repeat(boardPaving,5.6,4.5)});
  const bedKerb=mat(0x6f7664);
  const metalRoof=mat(0x3c4d4a,{roughness:.49,metalness:.24});
  const roofGlazing=mat(0x607476,{roughness:.33,metalness:.19});
  const raisedTimber=mat(0xaca38b);
  finish.glass("skylights",roofGlazing,.56,94);
  finish.masonry(deckMat,2.17,.16,1);
  finish.masonry(raisedTimber,.138,2.71,2);
  const darkRib=mat(0x273832,{roughness:.61});
  const skirt=mat(0x303c33);
  const plantPalette=[[0x586e4c,0x607b46,0x537344],[0x82964c,0x889b57,0x789050],
    [0x814a50,0x763d4b,0x865057]].map(family=>family.map(c=>mat(c)));
  const tuft=new T.BufferGeometry();
  const leaves=[];
  for(let i=0;i<9;i++){
    const a=i*Math.PI*2/9, x=Math.cos(a), z=Math.sin(a);
    const h=.72+(i%3)*.14;
    leaves.push(-z*.14,0,x*.14,z*.14,0,-x*.14,x*.77,h,z*.77);
    leaves.push(-z*.1+x*.24,.25,x*.1+z*.24,z*.1+x*.24,.25,-x*.1+z*.24,x*.91,h*.76,z*.91);
  }
  tuft.setAttribute("position",new T.Float32BufferAttribute(leaves,3));
  tuft.computeVertexNormals();
  plantPalette.flat().forEach(m=>{m.side=T.DoubleSide;});
  const turf=art(256,256,(ctx,w,h)=>{
    const rng=random(905);
    ctx.fillStyle="#c7c3ac";ctx.fillRect(0,0,w,h);
    for(let i=0;i<4800;i++){
      ctx.fillStyle=rng()>.48?"#f3eacd35":"#544c3239";
      const size=.35+rng()*3.9;
      ctx.fillRect(rng()*w,rng()*h,size,size*(.5+rng()));
    }
  });
  const plantedColors=[0x697a49,0x607345,0x657850,0x7b653d,0x66533d,0x735744]
    .map(c=>mat(c,{map:repeat(turf,5,5)}));
  floorBlock(deckGroup,deckMat,-58,58,-66,roofStair.z0,roofY,.073);
  floorBlock(deckGroup,deckMat,-58,roofStair.x0,roofStair.z0,roofStair.z1,roofY,.073);
  floorBlock(deckGroup,deckMat,roofStair.x1,58,roofStair.z0,roofStair.z1,roofY,.073);
  floorBlock(deckGroup,deckMat,-58,58,roofStair.z1,66,roofY,.073);

  function curvedOutline(points){
    const curve=new T.CatmullRomCurve3(points.map(([x,z])=>v(x,0,z)),true,"centripetal");
    return curve.getPoints(points.length*3).slice(0,-1).map(c=>[
      T.MathUtils.clamp(c.x,-57.63,57.63),T.MathUtils.clamp(c.z,-65.79,65.79)
    ]);
  }
  function includesPoint(points,x,z){
    let contained=false;
    for(let i=0,j=points.length-1;i<points.length;j=i++){
      const [ax,az]=points[i],[bx,bz]=points[j];
      if((az>z)!==(bz>z) && x<(bx-ax)*(z-az)/(bz-az)+ax) contained=!contained;
    }
    return contained;
  }
  function plantingBed(name,points,k){
    const smooth=curvedOutline(points);
    const path=new T.Shape(smooth.map(([x,z])=>new T.Vector2(x,-z)));
    if(name==="South pavilion garden"){
      path.holes.push(new T.Path([[-46,37.8],[-12.6,37.8],[-12.6,57.2],[-46,57.2]]
        .map(([x,z])=>new T.Vector2(x,-z))));
    }
    const geom=new T.ExtrudeGeometry(path,{depth:k%5===0?.34:.19,bevelEnabled:false,curveSegments:1});
    const uv=geom.attributes.uv;
    for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)/10.1,uv.getY(i)/10.1);
    const bed=mesh(garden,geom,[plantedColors[k%plantedColors.length],bedKerb],0,roofY+.016,0);
    bed.name=name;
    bed.rotation.x=-Math.PI/2;
    const minX=Math.min(...points.map(p=>p[0])),maxX=Math.max(...points.map(p=>p[0]));
    const minZ=Math.min(...points.map(p=>p[1])),maxZ=Math.max(...points.map(p=>p[1]));
    for(let z=minZ+.8;z<maxZ;z+=1.38) for(let x=minX+.8;x<maxX;x+=1.41){
      const dx=x+(parkSeed()-.5)*.86,dz=z+(parkSeed()-.5)*.84;
      if(!includesPoint(smooth,dx,dz)||!includesPoint(smooth,dx+.32,dz)||!includesPoint(smooth,dx-.32,dz)
        ||!includesPoint(smooth,dx,dz+.32)||!includesPoint(smooth,dx,dz-.32)) continue;
      const northLight=dx>16.9&&dx<39.7&&dz>-63.8&&dz<-23.6;
      const towerClearance=Math.abs(dz)<5.9;
      const serviceBlock=dx>-46.6&&dx<-11.6&&dz>36.4&&dz<57.5;
      const access=dx>-10.1&&dx<.6&&dz>35.1&&dz<44.6;
      const lift=dx>-48.5&&dx<-43.5&&dz>25.5&&dz<30.9;
      if(northLight||towerClearance||serviceBlock||access||lift) continue;
      const radius=.52+parkSeed()*.47;
      const terrain=Math.sin(dx*.128+dz*.12+k*1.2)+.62*Math.sin(dz*.31-dx*.19+k*2.3);
      const family=terrain>.84 ? (k%4===0?2:1) : terrain<-.94&&k>7 ? 2 : 0;
      const shrub=plantPalette[family][Math.floor(parkSeed()*3)];
      const height=.41+parkSeed()*.35;
      object(garden,family===2?tuft:leaf,shrub,v(dx,roofY+.39,dz),[radius,height,radius*.91]);
      const accent=parkSeed()>.37;
      if(!far){
        if(accent)object(garden,tuft,shrub,v(dx+.20,roofY+.32,dz-.19),[radius*.76,height+.17,radius*.75]);
        const tone=family===2?4:family===1?3:Math.floor(drift()*3);
        object(garden,sprigs,fronds[tone],v(dx,roofY+.49+height*.37,dz),[radius*1.03,height*1.2,radius],new T.Quaternion().setFromAxisAngle(up,drift()*6.28));
      }
    }
  }
  const plantingOutlines=[
    ["North west bank",[[-57.2,-65.4],[-32.9,-65.4],[-34.4,-61.9],[-38.3,-55.3],[-39.1,-45.5],[-40.9,-38.5],[-46.1,-31.3],[-48.1,-21.6],[-51.8,-13.6],[-57.1,-10.1]]],
    ["North east bank",[[-32.2,-65.4],[57.2,-65.4],[57.2,-9.2],[52.4,-13.1],[41.8,-14.1],[36.7,-16.4],[29.9,-19.2],[23.9,-20.1],[16.4,-20.4],[11.7,-23.6],[9.5,-30.8],[8.5,-35.5],[2.9,-40.9],[-5.0,-42.7],[-12.1,-44.8],[-17.8,-47.9],[-21.8,-54.6],[-26.6,-60.0]]],
    ["North west kidney",[[-32.8,-42.3],[-29.5,-42.8],[-26.6,-40.6],[-24.3,-35.3],[-23.4,-30.1],[-25.0,-26.9],[-28.6,-27.2],[-32.9,-29.0],[-35.3,-32.0],[-35.8,-35.7],[-34.7,-40.0]]],
    ["North central island",[[-20.0,-44.4],[-16.9,-44.6],[-11.3,-41.6],[-5.4,-40.0],[-0.2,-38.5],[4.1,-35.3],[6.5,-32.0],[5.0,-29.2],[1.1,-27.2],[-5.2,-26.2],[-9.5,-23.7],[-12.6,-21.1],[-15.5,-20.6],[-17.3,-24.3],[-18.7,-28.8],[-19.8,-34.3],[-20.9,-40.0]]],
    ["North small island",[[-31.1,-22.5],[-28.8,-24.3],[-26.8,-23.4],[-24.8,-21.1],[-24.3,-18.7],[-26.3,-16.2],[-29.2,-15.2],[-31.3,-16.9],[-32.2,-19.5]]],
    ["North tower verge",[[-54.4,-6.6],[-49.9,-9.6],[-44.6,-11.5],[-41.8,-10.4],[-39.6,-9.2],[-37.1,-9.2],[-33.5,-11.1],[-29.3,-12.4],[-26.5,-11.0],[-24.5,-8.1],[-24.8,-6.2]]],
    ["North central verge",[[-19.6,-7.4],[-17.5,-12.0],[-14.4,-14.3],[-10.3,-18.0],[-6.8,-17.4],[-2.5,-15.7],[0.4,-14.6],[3.8,-14.1],[6.8,-14.6],[11.5,-15.7],[15.3,-16.2],[19.1,-13.9],[20.5,-11.1],[21.4,-7.3]]],
    ["North east tower verge",[[25.0,-7.1],[27.0,-10.6],[29.3,-13.4],[32.6,-13.6],[37.1,-10.8],[42.5,-9.6],[47.9,-11.5],[52.6,-11.3],[54.9,-7.8],[54.7,-6.2],[45.4,-6.2],[34.9,-6.6]]],
    ["South low west beds",[[-53.8,7.1],[-24.1,7.1],[-24.8,11.3],[-27.5,14.3],[-30.8,15.3],[-34.2,13.8],[-36.4,11.5],[-39.6,9.4],[-42.7,9.6],[-45.7,11.1],[-49.1,12.0],[-52.2,10.4]]],
    ["South tower islands",[[-19.3,5.5],[21.4,6.0],[20.9,11.8],[20.2,16.4],[18.4,18.5],[14.8,20.8],[8.1,22.0],[3.2,21.1],[-0.9,20.1],[-4.3,18.3],[-7.6,17.1],[-12.2,16.9],[-16.6,19.5],[-18.9,16.6],[-19.6,11.1]]],
    ["South east tower verge",[[25.7,6.4],[54.0,6.4],[53.1,10.3],[49.7,13.1],[45.4,13.9],[40.0,11.7],[37.4,10.1],[33.3,11.0],[29.7,13.2],[26.8,13.2],[25.2,11.3]]],
    ["West planting island",[[-51.5,19.0],[-49.7,15.5],[-46.4,15.0],[-43.4,16.9],[-41.0,18.3],[-37.6,17.3],[-34.2,17.4],[-32.6,20.1],[-33.7,22.7],[-36.5,24.3],[-43.2,25.1],[-48.1,25.0],[-50.4,23.0]]],
    ["South east crescent",[[23.0,18.7],[27.0,18.7],[31.1,20.8],[36.2,22.7],[40.1,22.3],[45.4,19.4],[48.6,16.7],[51.1,16.9],[52.0,19.7],[50.0,23.4],[45.7,26.5],[40.9,29.2],[36.4,30.6],[31.9,30.2],[27.5,28.7],[23.2,25.7],[21.4,22.9]]],
    ["South central island",[[4.7,27.8],[9.4,24.6],[12.4,23.9],[16.7,25.1],[20.5,27.8],[24.1,30.9],[25.0,34.3],[21.4,35.3],[17.1,35.1],[13.0,36.5],[8.8,37.2],[5.9,36.4],[4.3,34.1]]],
    ["South pavilion garden",[[-51.3,36.0],[-47.9,33.2],[-44.3,34.8],[-40.1,36.4],[-34.4,36.4],[-31.7,35.3],[-31.1,32.0],[-27.5,29.2],[-22.9,27.6],[-17.3,28.5],[-13.0,30.6],[-9.7,31.1],[-5.4,29.2],[-3.1,28.1],[0.2,33.4],[-0.4,37.1],[-9.7,37.6],[-12.4,43.2],[-12.2,47.8],[-7.9,50.4],[-2.0,45.3],[-0.5,47.6],[-1.1,52.8],[-2.9,57.6],[-7.4,59.1],[-13.9,57.6],[-18.2,57.7],[-23.0,58.6],[-27.4,58.6],[-33.3,60.0],[-37.6,58.6],[-43.2,58.3],[-49.1,57.7],[-51.1,54.6],[-52.0,47.8],[-51.8,42.0]]],
    ["South lower middle island",[[6.7,49.0],[8.8,46.3],[12.1,45.6],[14.6,48.6],[15.7,52.3],[16.2,56.7],[14.8,59.8],[12.2,60.5],[9.4,59.1],[7.4,56.2],[5.6,52.7]]],
    ["South east middle island",[[36.0,35.7],[39.4,33.7],[43.7,33.2],[47.9,33.9],[50.8,36.5],[50.4,39.9],[48.8,43.0],[45.5,45.6],[41.8,46.7],[38.5,45.5],[36.0,42.3],[35.3,39.3]]],
    ["South east large island",[[35.6,55.6],[39.4,52.0],[43.6,49.9],[47.7,49.7],[50.8,51.4],[52.6,54.4],[51.8,57.7],[48.8,59.8],[43.7,61.4],[38.7,61.2],[35.5,59.5],[34.6,58.1]]],
    ["Harbour perimeter",[[-56.9,58.6],[-53.8,62.6],[-48.8,64.7],[-42.7,64.2],[-37.8,63.5],[-33.7,63.7],[-28.4,64.9],[-20.2,63.9],[-12.2,64.6],[-7.2,64.0],[-2.7,61.9],[1.3,60.5],[4.7,62.5],[9.9,64.4],[14.4,65.1],[18.9,64.2],[23.2,63.2],[27.9,63.0],[32.2,63.7],[37.3,64.7],[42.5,64.7],[49.0,64.2],[53.6,62.1],[55.6,59.5],[56.3,53.5],[55.6,46.5],[55.6,40.0],[55.1,33.0],[56.2,26.2],[56.9,18.1],[57.2,10.1],[57.4,64.0],[57.2,65.4],[-57.1,65.4]]],
    ["West perimeter",[[-57.2,11.8],[-55.8,13.8],[-54.7,18.1],[-53.8,23.6],[-54.4,28.7],[-55.8,34.4],[-56.0,40.6],[-57.1,44.9],[-57.4,51.3]]],
  ];
  plantingOutlines.forEach(([name,points],i)=>plantingBed(name,points,i));

  // L3 map outlines use metres from the centre of the 117 × 133 m podium.
  // The roof uses one long north-east bank of sawtooth skylights.
  const skylights=group("north_east_sawtooth_skylight_bank",roofDetails);
  const skyWest=17.9,skyEast=39.1,skyNorth=-63.6,skySouth=-24.0;
  floorBlock(skylights,skirt,skyWest-.25,skyEast+.25,skyNorth-.24,skySouth+.24,roofY+.55,.52);
  const pitch=(skySouth-skyNorth)/12;
  for(let i=0;i<12;i++){
    const z=skyNorth+i*pitch;
    const top=roofY+2.67, bottom=roofY+.52;
    const verts=[skyWest,top,z,skyEast,top,z,skyEast,bottom,z+pitch,skyWest,bottom,z+pitch];
    const slope=new T.BufferGeometry();
    slope.setAttribute("position",new T.Float32BufferAttribute(verts,3));
    slope.setIndex([0,2,1,0,3,2]);slope.computeVertexNormals();
    mesh(skylights,slope,metalRoof);
    box(skylights,roofGlazing,skyEast-skyWest,2.13,.067,(skyWest+skyEast)/2,(top+bottom)/2,z+.036);
    box(skylights,steel,skyEast-skyWest+.25,.099,.161,(skyWest+skyEast)/2,top,z+.08);
    for(let j=0;j<13;j++){
      const x=skyWest+(skyEast-skyWest)*j/12;
      beam(skylights,edge,v(x,bottom,z+pitch),v(x,top,z),.062,.069);
      box(skylights,edge,.079,2.13,.119,x,(top+bottom)/2,z+.067);
    }
  }
  for(const x of [skyWest-.17,skyEast+.17])
    box(skylights,concrete,.35,1.24,skySouth-skyNorth,x,roofY+.62,(skyNorth+skySouth)/2);

  // Toilets and two clerestory roofs read as separate parts of the southwest pavilion.
  const amenities=group("south_west_roof_amenities",roofDetails);
  floorBlock(amenities,terrazzo,-46,-12.6,37.8,57.2,roofY+.22,.21);
  const toilets=side(amenities,"roof_toilets_entrance",Math.PI,37.47,roofY);
  box(amenities,skirt,13.5,3.12,17.88,-30.96,roofY+1.56,47.15);
  box(amenities,metalRoof,13.87,.185,18.42,-30.96,roofY+3.14,47.15);
  for(const x of [27.93,34.02]){
    plane(toilets,shadowGlass,1.61,2.25,x,1.45,.735);
    box(toilets,edge,.075,2.26,.091,x,1.45,.823);
  }
  box(toilets,concrete,13.69,.28,1.09,30.96,2.75,.41);
  for(const [left,right] of [[-46.0,-37.5],[-24.27,-12.6]]){
    const mid=(left+right)/2,w=right-left;
    box(amenities,darkRib,w,1.63,18.24,mid,roofY+.81,47.4);
    const textureGroup=group("amenity_longitudinal_skylights",amenities);
    floorBlock(textureGroup,roofGlazing,left+.24,right-.23,40.19,54.78,roofY+1.81,.107);
    for(let u=left+.25;u<=right-.20;u+=.96){
      beam(textureGroup,metalRoof,v(u,roofY+1.9,39.96),v(u,roofY+1.9,54.86),.076,.092);
    }
    for(let z=40.2;z<55;z+=2.02) box(textureGroup,edge,w-.36,.093,.077,mid,roofY+1.91,z);
    for(const z of [38.57,56.73]) box(amenities,roofStone,w,.29,1.68,mid,roofY+1.75,z);
  }
  const elevator=group("roof_garden_lift_from_art_park",roofDetails);
  box(elevator,concrete,3.43,3.72,4.15,-46.35,roofY+1.87,27.95);
  box(elevator,roofStone,3.66,.22,4.28,-46.35,roofY+3.75,27.92);
  plane(elevator,shadowGlass,1.68,2.44,-46.35,roofY+1.29,30.05);
  box(elevator,brushed,.049,2.44,.103,-46.35,roofY+1.29,30.101);
  box(elevator,metalRoof,2.11,.186,.245,-46.35,roofY+2.66,30.15);
  floorBlock(elevator,deckMat,-49.25,-43.38,29.96,32.18,roofY+.01,.09);

  // The terrace opening is cut through the roof slab and lined. The visible stair descends below the parapet.
  const roofAccess=group("south_roof_open_escalator_landing",roofDetails);
  const ra=roofStair;
  for(const z of [ra.z0,ra.z1]){
    box(roofAccess,concrete,ra.x1-ra.x0+.32,5.7,.23,(ra.x0+ra.x1)/2,roofY-2.57,z);
    box(roofAccess,metalRoof,ra.x1-ra.x0,.093,.117,(ra.x0+ra.x1)/2,roofY+.98,z);
    for(let x=ra.x0+.22;x<ra.x1;x+=.77) box(roofAccess,edge,.043,.92,.052,x,roofY+.54,z);
  }
  for(const [x,top] of [[ra.x0,roofY-.11],[ra.x1,roofY-.18]])
    box(roofAccess,concrete,.23,4.74,ra.z1-ra.z0,x,top-2.37,(ra.z0+ra.z1)/2);
  floorBlock(roofAccess,recess,ra.x0,ra.x1,ra.z0,ra.z1,roofY-4.76,.2);
  for(let i=0;i<19;i++){
    const z=ra.z0+.44, x=ra.x0+.2+i*(ra.x1-ra.x0-.45)/19;
    const y=roofY-3.7+i*.20;
    floorBlock(roofAccess,brushed,x,x+.45,z,z+4.19,y,.235);
  }
  for(const z of [ra.z0+.32,ra.z1-.33]){
    beam(roofAccess,steel,v(ra.x0+.18,roofY-2.69,z),v(ra.x1-.14,roofY+.92,z),.083,.085,true);
  }

  // Open timber pergola. Its crossed beams leave daylight visible between the members.
  const pergola=group("harbour_view_pergola",roofDetails);
  const pergolaX=26.45,pergolaZ=46.15;
  floorBlock(pergola,deckMat,19.65,33.25,38.1,54.22,roofY+.025,.1);
  for(const x of [-5.33,0,5.33]) for(const z of [-7.05,0,7.05]){
    if(x===0&&z===0) continue;
    box(pergola,raisedTimber,.285,3.20,.295,pergolaX+x,roofY+1.61,pergolaZ+z);
  }
  for(const z of [-7.05,0,7.05]) box(pergola,timberTrim,12.32,.309,.292,pergolaX,roofY+3.19,pergolaZ+z);
  for(let x=-5.92;x<=5.93;x+=.61) box(pergola,raisedTimber,.202,.243,15.09,pergolaX+x,roofY+3.425,pergolaZ);
  for(let z=-7.27;z<=7.28;z+=.735) box(pergola,timberTrim,12.27,.124,.148,pergolaX,roofY+3.53,pergolaZ+z);
  for(const [x,z,length] of [[-34,62.37,7.1],[-5.25,61.77,4.55],[37.18,60.82,5.05],[-44.75,-42.07,4.58],[-18.17,-30.59,4.54]]){
    box(roofDetails,concrete,length,.35,.48,x,roofY+.185,z);
    box(roofDetails,timberTrim,length+.07,.073,.57,x,roofY+.392,z);
  }
  const terraceRails=group("roof_edge_parapets_and_railing",landscape);
  for(const [i,angle] of faceAngles.entries()){
    const length=i%2===0?116.17:132.05,distance=i%2===0?66.13:58.02;
    const f=side(terraceRails,"roof_edge",angle,distance);
    box(f,roofStone,length,.17,.5,0,roofY+.063,.002);
    for(const y of [.19,.68,1.22]) box(f,edge,length,.062,.094,0,roofY+y,0);
    for(let x=-length/2+.13;x<length/2;x+=1.21){
      box(f,edge,.044,1.17,.054,x,roofY+.612,0);
    }
  }

  if(!far){
    const railCap=mat(0x84867a,{roughness:.29,metalness:.47});
    for(const [i,angle] of faceAngles.entries()){
      const length=i%2===0?116.17:132.05;
      const f=side(terraceRails,"mesh_guard",angle,i%2===0?66.13:58.02);
      for(let j=0;j<6;j++)box(f,edge,length,.014,.014,0,roofY+.28+j*.151,0);
      box(f,railCap,length,.043,.144,0,roofY+1.269,0);
    }
    const joinery=group("pergola_joinery",pergola);
    for(const x of [-5.33,0,5.33])for(const z of [-7.05,0,7.05]){
      if(!x&&!z)continue;
      const px=pergolaX+x,pz=pergolaZ+z;
      box(joinery,metalRoof,.325,.218,.332,px,roofY+.137,pz);
      box(joinery,metalRoof,.412,.045,.42,px,roofY+.051,pz);
      for(const dz of [-.155,.155]){
        box(joinery,steel,.19,.49,.023,px,roofY+3.09,pz+dz);
        for(const h of [2.95,3.18])box(joinery,metalRoof,.042,.042,.052,px,roofY+h,pz+dz);
      }
      finish.contact(joinery,px,roofY+.03,pz,1.3,1.1);
    }
    for(let i=0;i<12;i++)for(const x of [skyWest,skyEast]){
      const z=skyNorth+i*pitch;
      box(skylights,edge,.15,.068,pitch,x,roofY+.58,z+pitch*.5);
      box(skylights,steel,.125,2.21,.12,x,roofY+1.62,z);
      beam(skylights,steel,v(x,roofY+.57,z+pitch),v(x,roofY+2.72,z),.109,.115);
    }
  }
  if(!far&&!atlas){
  // Original preview artwork sampled onto LED modules. It appears only when
  // the media-facade view is selected in the single-building inspector.
  const ledCols=145,ledRows=122;
  const pixelPositions=[],pixelColors=[],pixelIndices=[];
  const lights=[0x081822,0x157578,0x51c8b8,0xd1f0be,0xffbe6e].map(c=>new T.Color(c));
  function ledColor(u,t){
    const curve=.52-.22*Math.cos(u*4.58+.18)+.10*Math.sin(u*10.4+t*2.2);
    const ripple=.075*Math.sin(u*14.1-t*4.9)+.045*Math.cos(t*12.1+u*18.2);
    const main=Math.max(0,1-Math.abs(t-curve+ripple)*5.7);
    const tail=Math.max(0,1-Math.abs(t-curve+.26+ripple*.81)*9.5)*.54;
    const strength=Math.min(.999,Math.max(main,tail));
    const phase=strength*(lights.length-1);
    const index=Math.floor(phase);
    return lights[index].clone().lerp(lights[index+1],phase-index)
      .multiplyScalar(.79+.23*Math.sin(u*12.3+t*3.19)**2);
  }
  for(let row=0;row<ledRows;row++){
    for(let col=0;col<ledCols;col++){
      const u=(col+.5)/ledCols,t=(row+.5)/ledRows;
      const x=(u-.5)*109.8,y=mediaBottom+(row+.48)*increment+.09;
      const color=ledColor(u,t);
      if(color.g<.014&&color.b<.021) continue;
      const i=pixelPositions.length/3;
      const halfWidth=.304,halfHeight=.122;
      pixelPositions.push(x-halfWidth,y-halfHeight,mediaFront,x+halfWidth,y-halfHeight,mediaFront,
        x+halfWidth,y+halfHeight,mediaFront,x-halfWidth,y+halfHeight,mediaFront);
      for(let n=0;n<4;n++) pixelColors.push(color.r,color.g,color.b);
      pixelIndices.push(i,i+1,i+2,i,i+2,i+3);
    }
  }
  const led=new T.BufferGeometry();
  led.setAttribute("position",new T.Float32BufferAttribute(pixelPositions,3));
  led.setAttribute("color",new T.Float32BufferAttribute(pixelColors,3));
  led.setIndex(pixelIndices);
  mesh(facadeDisplay,led,new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}));
  }
  facadeDisplay.visible=false;

  for(const {p,geometry,material,instances} of batches.values()){
    const result=new T.InstancedMesh(geometry,material,instances.length);
    instances.forEach((matrix,i)=>result.setMatrixAt(i,matrix));
    result.computeBoundingBox();p.add(result);
  }
  finish.finish();
  root.userData.detailViews={
    tiles:{target:[-15.4,21.54,66.64],theta:-.96,phi:1.75,distance:10.6,fieldOfView:46},
    blades:{target:[-10,36.3,4.88],theta:.95,phi:1.39,distance:9.65,fieldOfView:47},
    portico:{target:[-46.5,10.28,6.6],theta:-1.88,phi:1.69,distance:21.5,fieldOfView:52,mobile:{distance:27}},
    pergola:{target:[26.4,29.2,46.1],theta:-.83,phi:1.27,distance:21.6,fieldOfView:46,mobile:{distance:30}},
    north:{target:[23,28.7,-38.8],theta:2.38,phi:.72,span:49,frameWidth:66},
    harbour:{target:[0,44,2],theta:-.60,phi:1.315,span:147,frameWidth:192},
    podium:{target:[-42.7,10.23,13.25],theta:-1.91,phi:1.613,distance:32.6,fieldOfView:57,exposure:1.19},
    roof:{target:[1.6,27,32.4],theta:.39,phi:.66,span:91,frameWidth:139},
    media:{target:[0,61.35,4.8],theta:.035,phi:1.559,span:78,frameWidth:120,exposure:.65,lightScale:[.53,.45,.45],note:"燈光示意 · 拖曳旋轉 · 滾動縮放"}
  };
  root.userData.setPreviewView=view=>{facadeDisplay.visible=view==="media";finish.strength.value=view==="media"?.02:1;};
  return root;
};
