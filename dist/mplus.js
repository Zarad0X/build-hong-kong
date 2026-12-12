/* M+, West Kowloon Cultural District. Local +z is the harbour-facing side.
 * Dimensions follow the museum's published data. H&dM photographs and
 * drawings inform the exterior, the entrance and the roof garden.
 */
window.buildMPlusMuseum=function buildMPlusMuseum(){
  const T=window.THREE;
  const root=new T.Group();
  const group=(name,p=root)=>{
    const g=new T.Group();
    g.name=name;p.add(g);return g;
  };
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
  const stripTube=new T.CylinderGeometry(1,1,1,8,1,false,Math.PI*.5,Math.PI*2);
  const leaf=new T.IcosahedronGeometry(1,1);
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
  const blackGlass=mat(0x2b4447,{roughness:.38,metalness:.16});
  const shutter=mat(0x384747,{roughness:.45,metalness:.16});
  const lobbyGlass=new T.MeshStandardMaterial({
    color:0x5b7777,roughness:.38,metalness:.15,opacity:.36,transparent:true,
    depthWrite:false,side:T.DoubleSide
  });
  const columnTexture=art(512,512,(ctx,w,h)=>{
    const rng=random(11);
    ctx.fillStyle="#b6b3a7";ctx.fillRect(0,0,w,h);
    for(let i=0;i<14000;i++){
      ctx.fillStyle=rng()>.55?"#ddd6bf32":"#6e685644";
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
  const concrete=mat(0x9b998e,{map:repeat(columnTexture,1.6,1.2)});
  const warmerConcrete=mat(0xa59f90,{map:repeat(columnTexture,1.4,1.0)});
  const paving=art(384,384,(ctx,w,h)=>{
    const rng=random(401);
    ctx.fillStyle="#686b66";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=12) for(let x=-24;x<w;x+=24){
      const val=148+rng()*24;
      ctx.fillStyle=`rgb(${val},${val+1},${val-5})`;
      ctx.fillRect(x+(y/12)%2*12,y,23,11);
    }
  });
  const promenadeFloor=mat(0xa9aca1,{map:repeat(paving,14,14)});
  const podiumCeiling=mat(0x9b9281,{map:repeat(columnTexture,24,20)});
  const ceramicMap=art(96,640,(ctx,w,h)=>{
    const stripe=ctx.createLinearGradient(0,0,w,0);
    stripe.addColorStop(0,"#667a6e");stripe.addColorStop(.23,"#b4c0ac");
    stripe.addColorStop(.46,"#78897d");stripe.addColorStop(.70,"#435749");stripe.addColorStop(1,"#667a6e");
    ctx.fillStyle=stripe;ctx.fillRect(0,0,w,h);
    for(let i=0;i<19;i++){
      const y=i*h/19;
      ctx.fillStyle="#141d1bab";ctx.fillRect(0,y,w,2.2);
      ctx.fillStyle="#cbd7bf5e";ctx.fillRect(0,y+2,w,1.0);
    }
  });
  const ribs=[0x304137,0x364537,0x384938,0x27372f,0x3c463a,0x344639].map(c=>
    mat(c,{map:ceramicMap,roughness:.43,metalness:.15}));
  const louvre=[0x394941,0x34433d,0x3c4941,0x303d37].map(c=>
    mat(c,{roughness:.40,metalness:.18}));
  const leafTones=[0x5b7853,0x718e53,0x42683e,0x6e8550,0x7d8054,0x4f704c].map(c=>mat(c));
  const gardenTones=[0x789058,0x718453,0x66814e,0x8a934e,0x6d784f,0x7e7161,0x9b873c].map(c=>mat(c));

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

  box(podium,facadeGreen,width-.27,11.90,depth-.22,0,22.19,0);
  box(podium,podiumCeiling,width-.2,.34,depth-.17,0,canopyY+.07,0);
  box(podium,roofStone,width+.3,.24,depth+.3,0,mediaBottom-.12,0);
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
      const color=ribs[(n*7+i*11+Math.floor(n/7))%ribs.length];
      const cut=glazingCuts[i].find(([min,max])=>x>min&&x<max);
      const lengths=cut?[[canopyY,cut[2]],[cut[3],mediaBottom]]:[[canopyY,mediaBottom]];
      for(const [bottom,top] of lengths){
        const mid=(bottom+top)/2;
        object(front,stripTube,color,v(x,mid,.218),[.205,top-bottom+.034,.219]);
        if(i%2===0) object(front,stripTube,color,v(x,20.2,.373),[.197,7.82,.20]);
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
      const color=louvre[(row+i)%louvre.length];
      const pieces=isBroad?10:1;
      const w=along/pieces;
      for(let j=0;j<pieces;j++){
        const x=-along/2+(j+.5)*w;
        box(elevation,color,w-.075,.197,.35,x,y,.22);
      }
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
  box(base,concrete,93.0,6.7,101.8,0,3.35,0);
  box(base,promenadeFloor,111.8,.28,129.3,0,podiumFloorY-.14,0);
  const darkCeiling=mat(0x5d5a50,{map:repeat(columnTexture,6,2)});
  const wallPanels=[
    [[-40,-19], [16,30], [38,43]],
    [[-50,-36],[-22,-8],[17,47]],
    [[-43,-21],[-7,4],[23,42]],
    [[-49,-31],[-17,-5],[21,37],[44,49]]
  ];
  const foyerCut=[[-16,14],[-7,16],[5,22],[-3,19]];
  for(const [i,angle] of faceAngles.entries()){
    const distance=i%2===0?44.6:41.25;
    const f=side(base,"recessed_glass_and_concrete_entry",angle,distance);
    const [doorLeft,doorRight]=foyerCut[i];
    const limits=i%2===0?45:50;
    const opaquePanels=wallPanels[i];
    const frontStops=[-limits,...opaquePanels.flat(),limits].sort((a,b)=>a-b);
    for(let n=0;n<frontStops.length-1;n++){
      const left=frontStops[n],right=frontStops[n+1];
      if(right-left<.05) continue;
      const x=(left+right)/2;
      if(opaquePanels.some(([a,b])=>x>a&&x<b)){
        box(f,warmerConcrete,right-left,9.44,2.55,x,11.48,-.86);
      }else{
        plane(f,lobbyGlass,right-left,8.89,x,11.36,.205);
        for(let s=left+.29;s<right;s+=1.69){
          box(f,edge,.072,9.16,.19,s,11.35,.24);
          if(s>=doorLeft&&s<=doorRight) box(f,steel,.05,1.24,.17,s+.43,8.06,.30);
        }
        box(f,edge,right-left,.105,.18,x,11.39,.27);
        box(f,concrete,right-left,.20,.31,x,15.83,.15);
        box(f,blackGlass,right-left,7.65,.31,x,10.61,-6.45);
        box(f,darkCeiling,right-left,.37,6.2,x,15.58,-3.1);
        for(let s=left+.65;s<right;s+=1.56)
          box(f,lampWhite,.18,.052,4.63,s,15.382,-3.45);
      }
    }
    for(const [x,w] of [[-40,2.12],[-16,1.49],[22,1.88],[40,2.07]]){
      box(f,concrete,w,9.52,1.51,x,11.55,8.04);
    }
    if(i===0||i===3) label(f,i===3?13:18,10.53,.41,5.9,2.20,"M+");
    if(i===2) label(f,-12.5,10.72,.44,7.8,2.1,"M+","上／落客區   Pickup–Drop-off");
    if(i===1) label(f,-29,10.58,.41,5.9,1.95,"M+");

    const lampSet=group("market_inspired_pendant_lamps",f);
    for(let j=0;j<10;j++){
      const x=(doorLeft+doorRight)/2+(j-4.5)*1.86;
      const z=6.80+(j%2)*2.63;
      const endY=10.05+(j%3)*.23;
      for(let k=0;k<3;k++){
        const a=k/3*Math.PI*2;
        beam(lampSet,warmerSteel,v(x+.95*Math.sin(a),15.95,z+.95*Math.cos(a)),
          v(x,endY+.10,z),.023,.023,true);
      }
      object(lampSet,lampDome,warmerSteel,v(x,endY,z),[1,.78,1]);
      cylinder(lampSet,lampWhite,.718,.064,x,endY-.02,z);
    }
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
  box(park,concrete,25.50,6.25,83.6,-55.90,3.39,-17.55);
  box(park,promenadeFloor,25.66,.31,83.60,-55.90,6.625,-17.55);
  const ramp=new T.BufferGeometry();
  ramp.setAttribute("position",new T.Float32BufferAttribute([
    -79.1,.45,-59.35,-79.1,.45,24.25,-68.65,6.78,-59.35,-68.65,6.78,24.25
  ],3));
  ramp.setIndex([0,1,2,1,3,2]);
  ramp.computeVertexNormals();
  mesh(park,ramp,hedge);
  box(park,walkway,8.9,.48,129.0,62.86,.53,-1.5);
  for(const x of [-58.8,58.65]){
    box(park,concrete,1.15,5.66,27.3,x,3.12,50.3);
  }
  const parkSeed=random(738);
  function tree(p,x,z,y,height){
    const bark=matTreeBark;
    cylinder(p,bark,.100,height*.68,x,y+height*.34,z);
    for(let i=0;i<6;i++){
      const a=i*2.40,range=parkSeed()*height*.42;
      const r=height*(.25+parkSeed()*.14);
      object(p,leaf,leafTones[i%leafTones.length],
        v(x+range*Math.cos(a),y+height*(.58+parkSeed()*.35),z+range*Math.sin(a)),
        [r,r*.8,r]);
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

  function shapePatch(p,m,points,y,smooth=true){
    const outline=new T.Shape();
    outline.moveTo(points[0][0],-points[0][1]);
    if(smooth) outline.splineThru(points.slice(1).concat([points[0]]).map(([x,z])=>new T.Vector2(x,-z)));
    else for(const [x,z] of points.slice(1)) outline.lineTo(x,-z);
    outline.closePath();
    const item=mesh(p,new T.ShapeGeometry(outline,28),m,0,y);
    item.rotation.x=-Math.PI/2;
    return item;
  }
  const sandyRoof=mat(0xb4ac98,{map:repeat(paving,12,12),side:T.DoubleSide});
  const roofPaving=mesh(landscape,new T.PlaneGeometry(116.72,132.6),sandyRoof,0,28.214,0);
  roofPaving.rotation.x=-Math.PI/2;
  for(const [x,z,w,d,k] of [
    [-41,17,19,13,2],[-17,17,17,10,4],[8,16,18,10,1],[34,16,22,12,2],
    [-43,36,15,14,4],[-18,34,15,14,1],[7,37,20,11,3],[37,35,19,18,0],
    [-41,55,22,13,0],[-12,54,24,13,5],[15,55,18,10,1],[42,54,19,15,4],
    [-41,-18,16,14,1],[-17,-15,20,12,0],[12,-18,25,12,3],[41,-15,19,13,2],
    [-41,-44,20,24,4],[-9,-45,17,19,0],[16,-56,18,9,1],[39,-55,19,11,2]
  ]){
    const bends=[[-.49,-.09],[-.28,-.50],[.11,-.39],[.46,-.22],[.49,.12],[.22,.44],[-.11,.43],[-.46,.18]];
    const island=bends.map(([u,t])=>[x+(u+(parkSeed()-.5)*.27)*w,z+(t+(parkSeed()-.5)*.29)*d]);
    shapePatch(landscape,gardenTones[k],island,28.247);
    const strip=island.map(([xx,zz])=>[x+(xx-x)*.64+.965,z+(zz-z)*.61-.59]);
    shapePatch(landscape,gardenTones[(k+3)%gardenTones.length],strip,28.265);
    for(let i=0;i<24;i++){
      const a=i*2.388;
      const radius=.17+parkSeed()*.78;
      const dx=Math.cos(a)*w*.45*radius,dz=Math.sin(a)*d*.38*radius;
      const r=.45+parkSeed()*.62;
      object(landscape,leaf,leafTones[(i+k)%leafTones.length],
        v(x+dx,28.45+r*.10,z+dz),[r,.29+r*.21,r*.91]);
    }
  }
  const pavilion=group("low_roof_garden_pavilions",landscape);
  box(pavilion,facadeGreen,19.7,3.25,12.24,-35.6,29.84,43.45);
  box(pavilion,facadeGreen,14.05,3.50,15.6,32.8,29.96,-37.2);
  box(pavilion,blackGlass,19.25,2.63,.19,-35.60,29.60,49.62);
  const skylight=mat(0x657c77,{metalness:.15,roughness:.38});
  const frame=group("north_garden_sawtooth_skylights",landscape);
  for(let i=0;i<10;i++){
    const x=-45.5+i*4.6;
    const prism=mesh(frame,new T.PlaneGeometry(4.30,12.16),skylight,x,29.37,-52.8);
    prism.rotation.x=-Math.PI/2+.14;
    box(frame,roofStone,4.52,.24,12.33,x,28.39,-52.8);
    beam(frame,edge,v(x-2.12,30.18,-46.74),v(x-2.12,28.48,-58.9),.19,.27);
    beam(frame,edge,v(x+2.12,30.18,-46.74),v(x+2.12,28.48,-58.9),.19,.27);
  }
  for(const [x,z,h] of [[-44,15,2.6],[-11,16,2.41],[12,17,2.81],[37,14,2.45],
    [-20,39,2.60],[6,40,2.8],[30,39,2.81],[45,49,2.75],[-19,-19,2.64],[14,-22,2.96],[-36,-33,2.37]]){
    tree(landscape,x,z,28.34,h);
  }
  const ventFrames=group("perimeter_terrace_railings",landscape);
  for(const [i,angle] of faceAngles.entries()){
    const length=i%2===0?116.0:131.9,distance=i%2===0?65.88:58.04;
    const f=side(ventFrames,"roof_garden_edge",angle,distance);
    box(f,edge,length,.098,.112,0,29.29,0);
    for(let x=-length/2+.48;x<length/2;x+=2.19)
      box(f,edge,.065,1.07,.081,x,28.78,0);
  }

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
  facadeDisplay.visible=false;

  for(const {p,geometry,material,instances} of batches.values()){
    const result=new T.InstancedMesh(geometry,material,instances.length);
    instances.forEach((matrix,i)=>result.setMatrixAt(i,matrix));
    result.computeBoundingBox();p.add(result);
  }
  root.userData.detailViews={
    harbour:{target:[0,44,2],theta:-.60,phi:1.315,span:147,frameWidth:192},
    podium:{target:[-44.3,10.98,8.5],theta:-1.19,phi:1.676,distance:25.3,fieldOfView:60},
    roof:{target:[0,28,35.8],theta:-.37,phi:.83,span:92,frameWidth:152},
    media:{target:[0,61.35,4.8],theta:.035,phi:1.559,span:78,frameWidth:120,exposure:.65}
  };
  root.userData.setPreviewView=view=>{facadeDisplay.visible=view==="media";};
  return root;
};
