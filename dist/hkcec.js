/* Hong Kong Convention and Exhibition Centre, waterfront extension.
 * Local +z points toward the harbour. The three roof surfaces are interpreted
 * from SOM photographs, the published level-four plan and aerial views.
 */
window.buildHKCECWaterfrontWing=function buildHKCECWaterfrontWing(){
  const T=window.THREE;
  const root=new T.Group();
  const group=(name,p=root)=>{
    const g=new T.Group();
    g.name=name;
    p.add(g);
    return g;
  };
  const roofs=group("three_swept_aluminium_roofs");
  const building=group("harbour_curtain_wall_and_foyer");
  const link=group("atrium_link_expansion");
  const shore=group("expo_promenade");
  const mat=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.73,...options});
  const vec=(x,y,z)=>new T.Vector3(x,y,z);
  const up=vec(0,1,0);
  const cube=new T.BoxGeometry(1,1,1);
  const cylinder=new T.CylinderGeometry(1,1,1,16);
  const leaf=new T.IcosahedronGeometry(1,1);
  const pose=new T.Object3D();
  const identity=new T.Quaternion();
  const batches=new Map();
  function instance(p,g,m,position,size,rotation=identity){
    const key=`${p.id}/${g.id}/${m.id}`;
    if(!batches.has(key)) batches.set(key,{p,g,m,transforms:[]});
    pose.position.copy(position);
    pose.scale.set(...size);
    pose.quaternion.copy(rotation);
    pose.updateMatrix();
    batches.get(key).transforms.push(pose.matrix.clone());
  }
  function box(p,m,w,h,d,x,y,z){instance(p,cube,m,vec(x,y,z),[w,h,d]);}
  function round(p,m,r,h,x,y,z){instance(p,cylinder,m,vec(x,y,z),[r,h,r]);}
  function bar(p,m,a,b,w,d=w,tube=false){
    const dir=b.clone().sub(a);
    if(dir.lengthSq()<1e-6) return;
    const turn=new T.Quaternion().setFromUnitVectors(up,dir.clone().normalize());
    instance(p,tube?cylinder:cube,m,a.clone().lerp(b,.5),[w,dir.length(),d],turn);
  }
  function mesh(p,g,m){
    const object=new T.Mesh(g,m);
    p.add(object);
    return object;
  }
  function random(seed){
    return ()=>{
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      return seed/4294967296;
    };
  }
  function art(w,h,make){
    const canvas=document.createElement("canvas");
    canvas.width=w;canvas.height=h;
    make(canvas.getContext("2d"),w,h);
    const t=new T.CanvasTexture(canvas);
    t.colorSpace=T.SRGBColorSpace;
    t.anisotropy=8;
    return t;
  }
  const alloyMap=art(512,512,(ctx,w,h)=>{
    const rnd=random(97);
    ctx.fillStyle="#d1d4d1";ctx.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=4){
      const shade=203+rnd()*28;
      ctx.fillStyle=`rgb(${shade},${shade+3},${shade+2})`;
      ctx.fillRect(x,0,3,h);
      ctx.fillStyle="#6d787750";ctx.fillRect(x,0,.75,h);
    }
    for(let i=0;i<65;i++){
      ctx.fillStyle=rnd()>.7?"#aec0ba23":"#fafbeb27";
      ctx.fillRect(rnd()*w,rnd()*h,2+3*rnd(),20+rnd()*270);
    }
  });
  const metal=mat(0xdbddda,{map:alloyMap,metalness:.20,roughness:.55,side:T.DoubleSide});
  const brightMetal=mat(0xe3e2da,{map:alloyMap,metalness:.20,roughness:.51,side:T.DoubleSide});
  const soffit=mat(0x5f6763,{roughness:.81,side:T.DoubleSide});
  const silver=mat(0xb1b9b7,{metalness:.17,roughness:.48,side:T.DoubleSide});
  const gutter=mat(0x919d9b,{metalness:.14,side:T.DoubleSide});
  const roofGlass=mat(0x435d65,{metalness:.16,roughness:.45,side:T.DoubleSide});
  const pale=mat(0xb9bbb3);
  const cream=mat(0xc8c6b9);
  const stone=mat(0x9e9e90);
  const darkStone=mat(0x737b76);
  const framing=mat(0xa1aba8,{metalness:.16,roughness:.50});
  const darkFrame=mat(0x627c80,{metalness:.22});
  const deep=mat(0x345054);
  const glow=mat(0xe4d7b3,{emissive:0xd9b985,emissiveIntensity:.25});
  const glass=mat(0xffffff,{vertexColors:true,roughness:.37,metalness:.12,side:T.DoubleSide});
  const frontGlass=mat(0xffffff,{
    vertexColors:true,roughness:.36,metalness:.11,opacity:.60,
    transparent:true,depthWrite:false,side:T.DoubleSide
  });
  const lawn=mat(0x67815d);
  const hedge=mat(0x4b664c);
  const leaves=[0x4b654f,0x5b7456,0x667d5b,0x46614e].map(c=>mat(c));
  const bark=mat(0x68604c);
  const gold=mat(0xc6912b,{metalness:.39,roughness:.35});
  const redGranite=mat(0x9c5751);
  function surf(p,m,cols,rows,at,uvScale=1){
    const positions=[],uv=[],indices=[];
    for(let j=0;j<=rows;j++){
      const t=j/rows;
      for(let i=0;i<=cols;i++){
        const u=i/cols;
        const point=at(u,t);
        positions.push(point.x,point.y,point.z);
        uv.push(u*uvScale,t);
        if(i<cols&&j<rows){
          const k=j*(cols+1)+i;
          indices.push(k,k+cols+1,k+1,k+1,k+cols+1,k+cols+2);
        }
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(positions,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(indices);
    g.computeVertexNormals();
    return mesh(p,g,m);
  }
  function deck(p,m,outline,low,high){
    const s=new T.Shape();
    outline.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));
    s.closePath();
    const object=mesh(p,new T.ExtrudeGeometry(s,{depth:high-low,bevelEnabled:false}),m);
    object.rotation.x=-Math.PI/2;
    object.position.y=low;
    return object;
  }
  function spline(values,t){
    const index=Math.min(values.length-2,Math.floor(t*(values.length-1)));
    const f=t*(values.length-1)-index;
    const a=values[Math.max(index-1,0)], b=values[index];
    const c=values[index+1], d=values[Math.min(index+2,values.length-1)];
    return b.map((x,i)=>{
      const m=(c[i]-a[i])*.5,n=(d[i]-x)*.5;
      return (2*f*f*f-3*f*f+1)*x+(f*f*f-2*f*f+f)*m+
        (-2*f*f*f+3*f*f)*c[i]+(f*f*f-f*f)*n;
    });
  }
  function moveY(point,h){point.y+=h;return point;}

  // The belly of the outer wing drops beside the wall and lifts at both ends.
  const lowerStations=[
    [-70,37,61,31.1,34.3],[-47,24,81,34.0,33.4],[-14,22,88.5,36.5,25.8],
    [26,19,84,38.9,25.1],[57,11,70,38.3,27.25],[85,0,55,33.7,31.6]
  ];
  const upperStations=[
    [-67,38.4,40.0,2.15],[-59,58,45.2,5.55],[-34,67,47.3,7.1],
    [5,65,48.2,8.3],[35,55,46.6,7.8],[65,22.7,40.4,5.6]
  ];
  const hoodStations=[
    [14,11,43.7,2.55],[30,27,45.15,5.4],[52,35,47.3,9.6],
    [74,41.1,48.6,14.8],[102,41.7,47.85,18.9],[120,40.6,47.1,20.3]
  ];
  const axis=z=>-2.8-z*.045;
  function outer(side,u,t){
    const [z,inside,outside,crest,eave]=spline(lowerStations,t);
    const x=inside+(outside-inside)*u;
    const y=crest+(eave-crest)*u+1.68*Math.sin(Math.PI*u)*(1-.7*t);
    return vec(axis(z)+side*x,y,z+(3.9+1.5*side)*u*Math.sin(t*Math.PI));
  }
  function upper(u,t){
    const [z,width,y,fall]=spline(upperStations,t);
    const f=u*2-1;
    const edge=Math.pow(Math.abs(f),1.72);
    return vec(axis(z)+width*f,y-fall*edge,z+edge*(3.2-7.9*t));
  }
  function hood(u,t){
    const [z,width,y,fall]=spline(hoodStations,t);
    const f=u*2-1;
    const edge=Math.pow(Math.abs(f),1.85);
    return vec(axis(z)+width*f,y-fall*edge,z-edge*28*t*t);
  }
  function shell(name,profile,material){
    const patch=group(name,roofs);
    surf(patch,material,64,48,profile);
    surf(patch,soffit,36,30,(u,t)=>moveY(profile(u,t),-.84));
    for(const edge of [(u,v)=>profile(u,0),(u,v)=>profile(u,1),(u,v)=>profile(0,u),(u,v)=>profile(1,u)])
      surf(patch,silver,46,1,(u,t)=>moveY(edge(u),-.92*t));
    for(let s=1;s<5;s++){
      const t=s/5;
      for(let i=0;i<30;i++){
        const a=moveY(profile(i/30,t),.028),b=moveY(profile((i+1)/30,t),.028);
        bar(patch,gutter,a,b,.042,.055);
      }
    }
    return patch;
  }
  for(const side of [-1,1]){
    const outerProfile=(u,t)=>outer(side,side===1?u:1-u,t);
    const wing=shell(side<0?"east_outer_wing":"west_outer_wing",outerProfile,metal);
    surf(wing,gutter,4,32,(u,t)=>moveY(outer(side,.89+u*.017,.12+t*.79),.065));
  }
  const back=shell("rear_pair_of_rising_sails",upper,metal);
  const front=shell("harbour_forehead_and_upswept_hood",hood,brightMetal);
  for(const [parent,profile,width] of [[back,upper,.032],[front,hood,.047]]){
    surf(parent,gutter,6,40,(u,t)=>moveY(profile(.5+(u-.5)*width,t),.041));
    for(const side of [-1,1]){
      for(let i=0;i<6;i++){
        const t=.23+i*.084;
        const center=parent===back?.375:.338;
        surf(parent,roofGlass,4,4,(u,v)=>moveY(profile(.5+side*(center+(u-.5)*.058),
          t+(v-.5)*.016+side*(u-.5)*.012),.077));
      }
    }
  }

  const windowSurfaces={positions:[],colors:[],indices:[]};
  const clearSurfaces={positions:[],colors:[],indices:[]};
  function quad(buffer,a,b,c,d,color){
    const start=buffer.positions.length/3;
    for(const q of [a,b,c,d]){
      buffer.positions.push(q.x,q.y,q.z);
      buffer.colors.push(color.r,color.g,color.b);
    }
    buffer.indices.push(start,start+1,start+2,start,start+2,start+3);
  }
  function windowMesh(p,data,m){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(data.positions,3));
    g.setAttribute("color",new T.Float32BufferAttribute(data.colors,3));
    g.setIndex(data.indices);
    g.computeVertexNormals();
    return mesh(p,g,m);
  }
  const shadeColors=[0x4c7686,0x456e80,0x537d89,0x447283,0x54818c,0x406a79].map(c=>new T.Color(c));
  // The harbour end is semicircular in plan and aligns with the curved hood
  // above. The taller entrance bays are set inside its horizontal stone bands.
  function harborPoint(t){
    const f=t*2-1;
    const angle=f*Math.PI*.5;
    const x=-7.0+74*Math.sin(angle);
    const z=61+50.6*Math.cos(angle);
    const h=23.9+20.8*Math.pow(Math.max(0,1-(f*1.25)**2),2.7);
    return vec(x,h,z);
  }
  const sideStations=[
    [-7,-69,30],[48,-70,31],[65,-61,29],[79,-43,27],[83.6,-14,22.9],
    [78.3,18.5,22.6],[73.7,42,24],[67,61,23.9]
  ];
  const eastStations=[
    [-7,-69,30],[-46,-72,31],[-62,-58,29],[-79,-40,27],[-84,-12,22.9],
    [-82,20,22.6],[-78,42,24],[-81,61,23.9]
  ];
  function sideProfile(points,t){
    const [x,z,h]=spline(points,t);
    return vec(x,h,z);
  }
  function wall(point,count,hat,highFoyer=false) {
    const steps=[1.15,4.1,7.2,10.33,13.45,16.55,19.65,22.8,25.9,29,32.1,35.2,38.3,41.4,44.5];
    for(let col=0;col<count;col++){
      const a=point(col/count),b=point((col+1)/count);
      const main=highFoyer&&Math.abs(col/count-.5)<.305;
      const endY=Math.max(a.y,b.y);
      for(let row=0;row<steps.length-1&&steps[row]<endY;row++){
        const l=steps[row],h=steps[row+1];
        const lowA=a.clone().setY(Math.min(a.y,l));
        const lowB=b.clone().setY(Math.min(b.y,l));
        const upA=a.clone().setY(Math.min(a.y,h));
        const upB=b.clone().setY(Math.min(b.y,h));
        const i=(col*3+row*5+Math.floor(col/5))%shadeColors.length;
        const color=shadeColors[i];
        const material=main?clearSurfaces:windowSurfaces;
        quad(material,lowA,lowB,upB,upA,color);
        if(row%2===0||main)
          bar(building,hat,lowA,lowB,main?.16:.25,main?.13:.23);
        if([2,4,6].includes(row)&&!main)
          bar(building,cream,lowA,lowB,.48,.36);
      }
      bar(building,hat,a.clone().setY(1.04),a,.18,.21);
      bar(building,darkFrame,a,b,.53,.34);
    }
  }
  wall(harborPoint,82,framing,true);
  wall(t=>sideProfile(sideStations,t),50,framing);
  wall(t=>sideProfile(eastStations,t),50,framing);
  windowMesh(building,windowSurfaces,glass);
  windowMesh(building,clearSurfaces,frontGlass);
  const bodyOutline=[[-81,59],[-83,34],[-84,-5],[-77,-45],[-58,-69],[49,-69],[71,-53],[82,-24],[83,11],[76,40],[67,60]];
  deck(building,darkStone,bodyOutline,0,1.18);
  const foyerOutline=[];
  for(let i=0;i<=30;i++){
    const p=harborPoint(i/30);foyerOutline.push([p.x*.95,p.z-1.5]);
  }
  foyerOutline.push([51,52],[-52,52]);
  for(const [y,h] of [[.3,.79],[7.1,.56],[13.4,.61],[19.8,.65]]){
    const tray=foyerOutline.map(([x,z])=>[x,z+(y>0?2.38:0)]);
    deck(building,pale,tray,y,y+h);
  }
  const galleries=group("curved_white_foyer_balconies",building);
  for(const [y,start,end,projection] of [[5.8,.084,.93,2.3],[11.8,.12,.87,2.85],[17.78,.225,.767,2.15]]){
    const profile=(u,t)=>{
      const p=harborPoint(T.MathUtils.lerp(start,end,u));
      const offset=projection*(.82+.18*Math.sin(u*Math.PI));
      return vec(p.x+(p.x+7)*offset*t/92,y,p.z+offset*t);
    };
    surf(galleries,pale,48,2,profile);
    const fascia=mat(0xb9b8ad,{side:T.DoubleSide});
    surf(galleries,fascia,48,1,(u,t)=>moveY(profile(u,1),-.60*t));
    surf(galleries,soffit,48,1,(u,t)=>moveY(profile(u,t),-.60));
    for(let i=0;i<35;i++){
      const a=moveY(profile(i/35,.89),.71),b=moveY(profile((i+1)/35,.89),.71);
      bar(galleries,framing,a,b,.069,.069,true);
      bar(galleries,framing,moveY(profile(i/35,.89),.05),a,.044,.051,true);
    }
  }
  for(let i=3;i<=21;i++){
    const p=harborPoint(i/24);
    const x=-7+(p.x+7)*.91,z=58+(p.z-58)*.91;
    const h=p.y-3.6;
    round(building,cream,.70,h,x,h*.5+1.0,z);
  }
  box(building,deep,126,27.9,104,-5.4,16.27,-5);
  box(building,deep,63,23.7,50,-7,27.83,45);
  // Visible terraces and curtains behind the tall harbour windows.
  for(const y of [7.9,14.2,20.61,28.95]){
    for(let i=0;i<10;i++){
      const a=harborPoint(.20+i*.06),b=harborPoint(.20+(i+1)*.06);
      a.z-=4.3;b.z-=4.3;a.y=b.y=y;
      bar(building,glow,a,b,.091,.23);
    }
  }

  const sideHalls=group("side_halls_and_expo_drive_entrance",building);
  for(const [direction,start,end] of [[-1,-29,27],[1,-23,32]]){
    const x=direction*81.0-2.1;
    for(const y of [4.6,8.25,11.95,15.69,19.46]){
      for(let i=0;i<18;i++){
        const step=(end-start)/18,z=start+(i+.5)*step;
        const xx=x-direction*2.35*((z-(start+end)/2)/29)**2;
        box(sideHalls,pale,.48,.66,step+.095,xx,y,z);
        if(y<19) box(sideHalls,deep,.19,2.27,step-.25,xx-direction*.14,y+1.44,z);
      }
    }
    for(let i=0;i<12;i++){
      const z=-51+i*3.3;
      const xx=x-direction*(4.0+(z+29)**2*.013);
      box(sideHalls,darkFrame,.85,16.5,3.11,xx,9.8,z);
      for(let j=0;j<9;j++)
        box(sideHalls,pale,.21,.18,3.24,xx+direction*.47,5.85+j*1.13,z);
    }
  }
  const entry=group("expo_drive_east_entry_canopy",sideHalls);
  for(let i=0;i<9;i++){
    const z=3.5+i*3.69;
    const x=-81.2+(z-14.0)**2*.0077;
    bar(entry,silver,vec(x,16.9,z),vec(x-10.2,13.6,z),.52,.51);
    bar(entry,pale,vec(x-10.1,13.6,z),vec(x-8.7,1.0,z),.66,.62);
    if(i<8) bar(entry,framing,vec(x-10.2,13.6,z),vec(x-10.2,13.6,z+3.69),.39,.29);
  }
  surf(entry,roofGlass,16,14,(u,t)=>{
    const z=3.5+u*29.52;
    const x=-81.2+(z-14.0)**2*.0077-t*10.2;
    return vec(x,16.93-t*3.3,z);
  });

  const promo=[[-104,-42],[-91,-72],[-64,-93],[-49,-116],[-39,-126],[38,-126],
    [70,-87],[91,-54],[101,-14],[98,36],[80,83],[57,116],[31,140],[3,148],
    [-29,145],[-54,130],[-82,116],[-88,89],[-103,54],[-110,11]];
  deck(shore,darkStone,promo,-.92,-.19);
  deck(shore,stone,promo,-.19,.53);
  const inner=p=>[p[0]*.966,p[1]*.967];
  deck(shore,pale,promo.map(inner),.52,.69);
  for(let i=0;i<promo.length;i++){
    const [x0,z0]=promo[i],[x1,z1]=promo[(i+1)%promo.length];
    if(z0<40&&z1<40) continue;
    const len=Math.hypot(x1-x0,z1-z0);
    const n=Math.ceil(len/2.9);
    const a=vec(x0*.982,1.36,z0*.985),b=vec(x1*.982,1.36,z1*.985);
    bar(shore,framing,a,b,.091,.090,true);
    for(let j=0;j<n;j++){
      const p=a.clone().lerp(b,j/n);
      round(shore,darkFrame,.049,.71,p.x,.997,p.z);
    }
  }
  const pathMaterial=mat(0xa88d77);
  const flowerSquare=group("golden_bauhinia_square_context",shore);
  flowerSquare.position.set(-64,0,103);
  box(flowerSquare,cream,28.7,.123,20.2,0,.727,1.11);
  for(let z=-7;z<=11;z+=2.44)
    box(flowerSquare,pathMaterial,28.2,.026,.135,0,.81,z);
  for(let x=-13;x<14;x+=2.45)
    box(flowerSquare,pathMaterial,.135,.026,19.15,x,.811,1.0);
  box(flowerSquare,darkStone,7.05,.64,7.05,0,1.04,1.02);
  const plinth=new T.CylinderGeometry(1.5,2.48,2.27,12);
  const granite=mesh(flowerSquare,plinth,redGranite);
  granite.position.set(0,2.455,1.02);
  round(flowerSquare,gold,.30,1.80,0,4.26,1.02);
  for(let i=0;i<5;i++){
    const a=i/5*Math.PI*2;
    const petal=mesh(flowerSquare,new T.SphereGeometry(1,22,12),gold);
    petal.scale.set(.62,1.66,.44);
    petal.position.set(Math.sin(a)*.96,5.72,1.02+Math.cos(a)*.96);
    petal.rotation.order="YXZ";
    petal.rotation.set(.58,a,0);
  }
  const plantRandom=random(65);
  function landscapeTree(p,x,z,y,h) {
    round(p,bark,.15,h*.69,x,y+h*.346,z);
    for(let i=0;i<8;i++){
      const angle=i*Math.PI*.73;
      const reach=plantRandom()*h*.32;
      const r=h*(.27+.095*plantRandom());
      instance(p,leaf,leaves[i%4],vec(x+reach*Math.cos(angle),y+h*(.65+.23*plantRandom()),z+reach*Math.sin(angle)),[r,r*.85,r]);
    }
  }
  for(const [x,z,h] of [[-67,81,4.3],[-81,80,4.2],[-81,93,4.5],[-77,117,4.38],
    [-48,127,4.9],[-37,135,4.8],[-22,137,4.6],[-7,142,4.6],[9,139,4.8],[22,134,4.4],
    [39,124,4.7],[54,113,4.6],[61,103,4.7],[70,88,4.57],[84,60,4.1]]){
    box(shore,darkStone,4.20,.39,3.1,x,.85,z);
    box(shore,hedge,3.92,.19,2.81,x,1.11,z);
    landscapeTree(shore,x,z,1.16,h);
  }

  const mezz=[[-48,-64],[51,-64],[44,-90],[36,-122],[-29,-124],[-42,-103]];
  const linkFloor=mat(0xa0a4a1);
  const linkGlass=mat(0x567b7e,{metalness:.13,roughness:.45});
  deck(link,darkStone,mezz,.58,4.1);
  deck(link,linkGlass,mezz,4.1,25.65);
  for(const y of [6.25,12.65,18.66,24.8]) deck(link,pale,mezz,y,y+.58);
  deck(link,linkFloor,mezz,25.64,26.26);
  for(const [i,a] of mezz.entries()){
    const b=mezz[(i+1)%mezz.length];
    const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2.85);
    for(let k=1;k<n;k++){
      const t=k/n,x=T.MathUtils.lerp(a[0],b[0],t),z=T.MathUtils.lerp(a[1],b[1],t);
      box(link,framing,.21,21.75,.24,x,14.95,z);
    }
  }
  const gardenTop=group("atrium_roof_garden_and_long_span_trusses",link);
  function gardenArc(inner,outer,from,to){
    const g=new T.RingGeometry(inner,outer,66,1,from,to-from);
    const item=mesh(gardenTop,g,lawn);
    item.rotation.x=-Math.PI/2;
    item.scale.set(1.26,.81,1);
    item.position.set(1,26.31,-94.4);
  }
  for(const [fromA,toA] of [[.04,1.37],[1.70,2.78],[3.13,4.44],[4.69,6.01]])
    gardenArc(14.4,23.4,fromA,toA);
  for(const [fromA,toA] of [[.12,1.4],[1.72,3.02],[3.32,4.6],[4.87,6.13]])
    gardenArc(6.8,11.1,fromA,toA);
  for(const x of [-14.7,14.7]){
    const low=t=>vec(x,26.5,-122+t*58.4);
    const top=t=>vec(x,30+12.5*Math.sin(Math.PI*t),-122+t*58.4);
    for(let i=0;i<9;i++){
      const a=i/9,b=(i+1)/9;
      bar(gardenTop,cream,low(a),low(b),.62,.91);
      bar(gardenTop,silver,top(a),top(b),.86,.93);
      bar(gardenTop,pale,low(a+.012),top(b-.009),.52,.52);
    }
  }
  for(let i=0;i<=9;i++){
    const a=i/9,b=(i+1)/9;
    const y=30+12.5*Math.sin(a*Math.PI), z=-122+a*58.4;
    bar(gardenTop,framing,vec(-14.7,y,z),vec(14.7,y,z),.52,.55);
    if(i<9) bar(gardenTop,pale,vec(i%2?14.7:-14.7,y,z),
      vec(i%2?-14.7:14.7,30+12.5*Math.sin(b*Math.PI),-122+b*58.4),.39,.43);
  }

  for(const {p,g,m,transforms} of batches.values()){
    const object=new T.InstancedMesh(g,m,transforms.length);
    transforms.forEach((matrix,i)=>object.setMatrixAt(i,matrix));
    object.computeBoundingBox();
    p.add(object);
  }
  root.userData.detailViews={
    harbour:{target:[-2,17,9],theta:-.71,phi:1.20,span:175,frameWidth:290},
    roof:{target:[-2,13,6],theta:-.15,phi:.34,span:301,frameWidth:208},
    promenade:{target:[-34,15,76],theta:-.35,phi:1.56,distance:111,fieldOfView:58}
  };
  return root;
};
