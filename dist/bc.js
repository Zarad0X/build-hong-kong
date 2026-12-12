/* Broadway Cinematheque, Yau Ma Tei. Metres in the OSM 160323956 footprint.
 * Local +x runs south along the colonnade and +z looks out onto the plaza.
 * HKTB photographs inform the elevation. EDGE drawings and 2026 photographs
 * inform the visible part of the foyer. Posters are original placeholders.
 */
window.buildBroadwayCinematheque = function buildBroadwayCinematheque() {
  const T=window.THREE;
  const root=new T.Group();
  const group=(name,parent=root)=>{
    const result=new T.Group();
    result.name=name;
    parent.add(result);
    return result;
  };
  const shell=group("chamfered_cinema_shell");
  const roof=group("roof_and_marquee");
  const arcade=group("plaza_colonnade");
  const foyer=group("cinema_entrance_and_foyer");
  const kubrick=group("kubrick_glass_bookshop");
  const plaza=group("square_paving");
  const solid=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.8,...extra});
  const boxGeometry=new T.BoxGeometry(1,1,1);
  const cylinder=new T.CylinderGeometry(1,1,1,30);
  const batches=new Map();
  const transform=new T.Object3D();
  const vector=(x,y,z)=>new T.Vector3(x,y,z);
  const up=vector(0,1,0);
  const brush=(parent,material,geometry,x,y,z,w,h,d,quaternion)=>{
    const key=[parent.id,material.id,geometry.id].join("/");
    if(!batches.has(key)) batches.set(key,{parent,material,geometry,matrices:[]});
    transform.position.set(x,y,z);
    transform.scale.set(w,h,d);
    transform.quaternion.copy(quaternion??transformDefault);
    transform.updateMatrix();
    batches.get(key).matrices.push(transform.matrix.clone());
  };
  const transformDefault=new T.Quaternion();
  const box=(p,m,w,h,d,x,y,z)=>brush(p,m,boxGeometry,x,y,z,w,h,d);
  const round=(p,m,r,h,x,y,z)=>brush(p,m,cylinder,x,y,z,r,h,r);
  function rail(parent,material,a,b,r,depth=r,roundSection=false) {
    const delta=b.clone().sub(a);
    const center=a.clone().lerp(b,.5);
    const quaternion=new T.Quaternion().setFromUnitVectors(up,delta.clone().normalize());
    brush(parent,material,roundSection?cylinder:boxGeometry,...center.toArray(),r,delta.length(),depth,quaternion);
  }
  function mesh(p,geometry,m,x=0,y=0,z=0) {
    const object=new T.Mesh(geometry,m);
    object.position.set(x,y,z);
    p.add(object);
    return object;
  }
  function art(width,height,painter) {
    const canvas=document.createElement("canvas");
    canvas.width=width;canvas.height=height;
    painter(canvas.getContext("2d"),width,height);
    const result=new T.CanvasTexture(canvas);
    result.colorSpace=T.SRGBColorSpace;
    result.anisotropy=8;
    return result;
  }
  function sign(parent,texture,w,h,x,y,z,alpha=true) {
    return mesh(parent,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
      map:texture,toneMapped:false,transparent:alpha,alphaTest:alpha ? .035 : 0
    }),x,y,z);
  }
  function seeded(seed) {
    return ()=>{
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      return seed/4294967296;
    };
  }
  function repeat(texture,x,y=x) {
    texture.wrapS=texture.wrapT=T.RepeatWrapping;
    texture.repeat.set(x,y);
    return texture;
  }

  const footprint=[[-34.27,-8.91],[-34.29,3.85],[-28.31,10.19],
                   [29.12,10.22],[35.50,3.43],[35.50,-9.27]];
  const frontZ=10.20;
  const eaves=4.42;
  const top=15.05;
  const pilasters=[-28.22,-20.1,-12.4,-4.25,3.9,12.03,20.18,28.35];
  const facadeWindows=[
    [-24.0,8.84,3.65,1.78],[-19.5,12.08,4.45,2.48],[-10.65,7.68,1.75,1.90],
    [1.15,10.45,4.37,2.66],[8.0,10.45,7.55,2.66],[14.95,10.45,4.42,2.66],
    [1.15,6.79,4.37,1.75],[8.0,6.79,7.55,1.75],[14.95,6.79,4.42,1.75],
    [21.45,9.75,1.85,1.81],[22.6,6.62,1.08,1.86],[26.75,7.39,3.08,1.67]
  ];

  const chalk=0xc0bab0;
  const soffit=solid(0x5e5c55);
  const inset=solid(0x343935);
  const steel=solid(0x263438,{metalness:.38});
  const teal=solid(0x274749,{metalness:.27});
  const metal=solid(0x6a706c,{metalness:.53,roughness:.53});
  const signsTeal=solid(0x1b3437,{metalness:.35});
  const light=solid(0xffdcaa,{emissive:0xffc074,emissiveIntensity:.88,roughness:.43});
  const warm=solid(0xe3bd80,{emissive:0x8f5728,emissiveIntensity:.43});
  const tile=art(256,256,(ctx,w,h)=>{
    const rand=seeded(54);
    ctx.fillStyle="#84837b";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=16) for(let x=0;x<w;x+=16){
      const t=207+Math.floor(rand()*22);
      ctx.fillStyle=`rgb(${t},${t-1},${t-6})`;
      ctx.fillRect(x,y,15,15);
    }
  });
  const glazedTile=solid(0xc4c2b8,{map:repeat(tile,2.4,6.2),roughness:.55});
  const timber=art(512,192,(ctx,w,h)=>{
    const rand=seeded(22);
    ctx.fillStyle="#885e41";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y++){
      const t=rand();
      ctx.fillStyle=t>.53?`rgba(231,174,113,${rand()*.35})`:`rgba(40,28,24,${rand()*.41})`;
      ctx.fillRect(0,y,w,1);
    }
    for(let i=0;i<1500;i++){
      ctx.fillStyle=rand()>.45?"#c599713c":"#3f2e2c45";
      ctx.fillRect(rand()*w,rand()*h,3+rand()*81,1+rand()*2);
    }
    ctx.fillStyle="#24191376";
    ctx.fillRect(0,0,w,3);ctx.fillRect(0,h-5,w,5);
  });
  const wood=solid(0xc79e79,{map:timber,side:T.DoubleSide});
  const darkWood=solid(0x806953,{map:timber,side:T.DoubleSide});
  const posterWood=solid(0xbd8d5d,{map:timber});
  const pane=art(512,256,(ctx,w,h)=>{
    const grad=ctx.createLinearGradient(0,0,w,h);
    grad.addColorStop(0,"#6a8587");grad.addColorStop(.40,"#355255");
    grad.addColorStop(.55,"#1d373a");grad.addColorStop(1,"#425452");
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
    ctx.fillStyle="#d3e3de25";
    for(const offset of [-110,140,246]) {
      ctx.beginPath();ctx.moveTo(offset,0);ctx.lineTo(offset+56,0);
      ctx.lineTo(offset+w*.39,h);ctx.lineTo(offset+w*.39-50,h);ctx.fill();
    }
    ctx.fillStyle="#0d252f34";ctx.fillRect(0,h*.66,w,h*.34);
    ctx.fillStyle="#f2db9945";ctx.fillRect(w*.13,h*.23,w*.125,3);
  });
  const glass=solid(0x7c9f9e,{map:pane,metalness:.14,roughness:.43,emissive:0x142226,emissiveIntensity:.45});
  const clear=new T.MeshStandardMaterial({
    color:0x466c69,map:pane,roughness:.39,metalness:.13,opacity:.22,
    transparent:true,depthWrite:false,side:T.DoubleSide
  });
  const shade=solid(0x393b38);
  const wallMap=repeat(art(256,256,(ctx,w,h)=>{
    const rand=seeded(92);
    ctx.fillStyle="#e0ded7";ctx.fillRect(0,0,w,h);
    for(let i=0;i<10500;i++){
      ctx.fillStyle=rand()>.5?"#a4a09524":"#fffaf326";
      ctx.fillRect(rand()*w,rand()*h,1+rand()*2,1+rand()*2);
    }
    ctx.fillStyle="#9a968c80";ctx.fillRect(0,0,w,1);ctx.fillRect(0,0,1,h);
    ctx.fillStyle="#f9f3eaae";ctx.fillRect(1,1,w,1);ctx.fillRect(1,1,1,h);
  }),1);
  const walls=solid(chalk,{map:wallMap,side:T.DoubleSide});
  const floorMaterial=solid(0x626667,{map:repeat(art(512,512,(ctx,w,h)=>{
    const rand=seeded(19);
    ctx.fillStyle="#575856";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=32) for(let x=-32;x<w;x+=32){
      const t=113+Math.floor(rand()*21);
      ctx.fillStyle=`rgb(${t},${t+2},${t+4})`;
      ctx.fillRect(x+((y/32)%2)*16,y,30,30);
    }
  }),26,10)});
  const hallFloor=solid(0x535251,{roughness:.36,map:repeat(art(256,256,(ctx,w,h)=>{
    const rand=seeded(117);
    ctx.fillStyle="#252728";ctx.fillRect(0,0,w,h);
    for(let i=0;i<7000;i++){
      ctx.fillStyle=rand()>.48?"#46464339":"#10131630";
      ctx.fillRect(rand()*w,rand()*h,2,2);
    }
    ctx.fillStyle="#737170";ctx.fillRect(0,0,w,1);ctx.fillRect(0,0,1,h);
  }),15,12)});

  function shape(points) {
    const path=new T.Shape();
    points.forEach(([x,y],i)=>i===0?path.moveTo(x,y):path.lineTo(x,y));
    path.closePath();
    return path;
  }
  function slab(p,m,poly,from,to) {
    const g=new T.ExtrudeGeometry(shape(poly.map(([x,z])=>[x,-z])),{
      depth:to-from,bevelEnabled:false
    });
    mesh(p,g,m,0,from).rotation.x=-Math.PI/2;
  }
  function edgeFrame(a,b) {
    const edge=group("exterior_wall",shell);
    edge.position.set((a[0]+b[0])/2,0,(a[1]+b[1])/2);
    edge.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);
    return edge;
  }
  function elevation(parent,width,openings=[]) {
    const outline=shape([[-width/2,eaves],[width/2,eaves],[width/2,top],[-width/2,top]]);
    for(const [x,y,w,h] of openings)
      outline.holes.push(shape([[x-w/2,y-h/2],[x-w/2,y+h/2],[x+w/2,y+h/2],[x+w/2,y-h/2]]));
    const wall=new T.ShapeGeometry(outline);
    const uv=wall.attributes.uv;
    const pos=wall.attributes.position;
    for(let i=0;i<uv.count;i++) uv.setXY(i,(pos.getX(i)+width/2)/4.05,(pos.getY(i)-eaves)/3.54);
    mesh(parent,wall,walls);
    box(parent,soffit,width,.23,.47,0,eaves-.08,-.23);
  }
  function glazingFrame(parent,x,y,w,h,central) {
    // The wood surrounds are mitered and project beyond the wall. Behind
    // them are sloped timber reveals; the glazing sits inside the opening.
    const ring=(sx,sy,z)=>[
      [x-sx/2,y-sy/2,z],[x+sx/2,y-sy/2,z],[x+sx/2,y+sy/2,z],[x-sx/2,y+sy/2,z]
    ];
    const outer=ring(w+.16,h+.16,.055);
    const outerLip=ring(w-.20,h-.19,.24);
    const throat=ring(w-.53,h-.46,-.37);
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      for(const [a,b,m] of [[outer,outerLip,darkWood],[outerLip,throat,wood]]){
        const g=new T.BufferGeometry();
        g.setAttribute("position",new T.Float32BufferAttribute([...a[i],...a[j],...b[j],...b[i]],3));
        g.setAttribute("uv",new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));
        g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();
        mesh(parent,g,m);
      }
    }
    box(parent,glass,w-.48,h-.42,.08,x,y,-.405);
    if(central){
      for(const m of w>6?[-1.8,0,1.8]:[0])
        box(parent,steel,.084,h-.42,.085,x+m,y,-.342);
    } else {
      const strips=Math.floor((w-.55)/.108);
      for(let i=0;i<strips;i++)
        box(parent,warm,.017,h-.49,.021,x+(i-(strips-1)/2)*.108,y,-.352);
    }
  }

  const front=group("west_elevation_timber_reveals",shell);
  front.position.set(.405,0,frontZ);
  elevation(front,57.43,facadeWindows.map(([x,y,w,h])=>[x-.405,y,w,h]));
  facadeWindows.forEach(([x,y,w,h],i)=>glazingFrame(front,x-.405,y,w,h,i>=3&&i<=8));
  const endWalls=new Map();
  for(const [i,j] of [[0,1],[1,2],[3,4],[4,5],[5,0]]){
    const a=footprint[i],b=footprint[j],end=edgeFrame(a,b);
    const width=Math.hypot(b[0]-a[0],b[1]-a[1]);
    endWalls.set(i,{face:end,width});
    elevation(end,width);
    if(i===0||i===4){
      for(const x of [-width*.23,width*.22]){
        box(end,shade,1.65,2.3,.13,x,11.66,.09);
        for(let k=0;k<17;k++) box(end,metal,1.54,.039,.07,x,10.64+k*.125,.18);
      }
    }
    if(i===5) box(end,walls,width,eaves,.29,0,eaves/2,-.32);
  }
  const deck=solid(0x626d6d,{map:wallMap});
  const roofLight=solid(0x8a8c81);
  const roofEdge=solid(0xa7a69e);
  slab(shell,soffit,footprint,4.18,4.43);
  slab(roof,deck,footprint,14.40,14.94);
  footprint.forEach(([x,z],i)=>{
    const [nx,nz]=footprint[(i+1)%footprint.length];
    rail(roof,roofEdge,vector(x,15.01,z),vector(nx,15.01,nz),.23,.23);
    rail(roof,teal,vector(x,15.49,z),vector(nx,15.49,nz),.063,.063,true);
    const n=Math.ceil(Math.hypot(nx-x,nz-z)/2.7);
    for(let k=0;k<n;k++){
      const t=k/n;
      round(roof,teal,.037,.48,x+(nx-x)*t,15.26,z+(nz-z)*t);
    }
  });
  // The aerial shows a flat roof, with three service areas on the plaza side.
  for(const [x,len,width,z] of [[-21,19,7.3,4.0],[.45,17.9,8.25,3.75],[22,17.7,6.9,3.85]]){
    box(roof,roofLight,len,.25,width,x,15.0,z);
    box(roof,roofLight,len-.34,.06,width-.36,x,15.157,z);
    box(roof,roofEdge,len-.4,.35,.17,x,15.21,z+width/2-.12);
  }
  for(const [x,z] of [[-23,-1],[-14,-2],[2,-.5],[23,-1],[28,-3]]){
    box(roof,metal,2.22,.65,1.13,x,15.36,z);
    for(let k=0;k<8;k++) box(roof,steel,.053,.046,1.02,x-1+k*.285,15.71,z);
  }

  const glyphs={
    b:[[.12,.07],[.12,.82],[.82,.82],[.82,.36],[.16,.36]],
    r:[[.13,.82],[.13,.33],[.76,.33]],
    o:[[.12,.32],[.86,.32],[.86,.81],[.12,.81],[.12,.32]],
    a:[[.15,.34],[.83,.34],[.83,.81],[.12,.81],[.12,.58],[.83,.58]],
    d:[[.86,.07],[.86,.82],[.15,.82],[.15,.35],[.81,.35]],
    w:[[.1,.33],[.1,.82],[.85,.82],[.85,.32],null,[.47,.34],[.47,.79]],
    y:[[.1,.31],[.1,.74],[.82,.74],[.82,.32],null,[.82,.74],[.82,.96],[.13,.96]],
    c:[[.84,.34],[.12,.34],[.12,.82],[.83,.82]],
    i:[[.5,.37],[.5,.82],null,[.50,.13],[.50,.19]],
    n:[[.12,.82],[.12,.34],[.84,.34],[.84,.82]],
    e:[[.86,.81],[.13,.81],[.13,.33],[.81,.33],[.81,.57],[.14,.57]],
    m:[[.09,.82],[.09,.34],[.9,.34],[.9,.82],null,[.5,.38],[.5,.82]],
    t:[[.32,.15],[.32,.81],[.83,.81],null,[.12,.38],[.82,.38]],
    h:[[.12,.07],[.12,.82],null,[.17,.35],[.83,.35],[.83,.82]],
    q:[[.79,.81],[.13,.81],[.13,.34],[.80,.34],[.80,.96]],
    u:[[.12,.31],[.12,.82],[.84,.82],[.84,.31]]
  };
  function trace(ctx,points,x,y,w,h) {
    ctx.beginPath();
    let move=true;
    for(const point of points){
      if(!point){move=true;continue;}
      const [px,py]=point;
      if(move) ctx.moveTo(x+px*w,y+py*h);else ctx.lineTo(x+px*w,y+py*h);
      move=false;
    }
  }
  function wordmark(parent,word,left,span,y,z,letterHeight) {
    const step=span/word.length;
    const w=Math.min(step*.87,letterHeight*1.4);
    const outlineArt=art(word.length*96,96,(ctx,pixels)=>{
      ctx.lineJoin="round";ctx.lineCap="square";
      [...word].forEach((letter,i)=>{
        trace(ctx,glyphs[letter],i*96+(1-w/step)*48,8,Math.min(96*w/step,pixels),79);
        for(const [color,weight] of [["#162a2b",19],["#648a82",11],["#294a48",5]]){
          ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.stroke();
        }
      });
    });
    for(const [i,letter] of [...word].entries()){
      const x=left+(i+.5)*step;
      box(parent,signsTeal,.053,.55,.073,x,y-.41,z-.09);
      const path=glyphs[letter];
      for(let k=1;k<path.length;k++){
        if(!path[k-1]||!path[k]) continue;
        const point=([p,q])=>vector(x+(p-.5)*w,y+(.5-q)*letterHeight,z-.065);
        rail(parent,signsTeal,point(path[k-1]),point(path[k]),.108,.11);
      }
    }
    sign(parent,outlineArt,span,letterHeight,left+span/2,y,z+.006);
  }
  wordmark(roof,"broadway",-19.35,15,15.69,10.27,1.25);
  const chinese=art(864,132,(ctx,w,h)=>{
    ctx.font="800 93px 'PingFang TC', sans-serif";
    ctx.textBaseline="middle";ctx.textAlign="center";ctx.lineJoin="round";
    [..."百老匯電影中心"].forEach((letter,i)=>{
      const x=(i+.5)*w/7;
      ctx.lineWidth=8;ctx.strokeStyle="#193638";ctx.strokeText(letter,x,h*.51);
      ctx.fillStyle="#73958b";ctx.fillText(letter,x,h*.51);
      ctx.strokeStyle="#254a46";ctx.lineWidth=2;ctx.strokeText(letter,x,h*.51);
    });
  });
  sign(roof,chinese,14,1.28,3.5,15.68,10.285);
  for(let i=0;i<7;i++) box(roof,signsTeal,.053,.51,.073,-2.5+2*i,15.28,10.18);
  wordmark(roof,"cinematheque",10.4,17.65,15.66,10.27,1.08);
  const logo=art(256,256,(ctx,w,h)=>{
    ctx.beginPath();ctx.arc(w/2,h/2,w*.448,0,Math.PI*2);
    ctx.fillStyle="#c0c7a4";ctx.fill();ctx.strokeStyle="#244843";ctx.lineWidth=14;ctx.stroke();
    trace(ctx,[[.05,.75],[.05,.16],[.23,.16],[.23,.75],[.80,.75],[.80,.44],[.47,.44]],49,40,182,176);
    ctx.lineWidth=17;ctx.strokeStyle="#2b5751";ctx.stroke();
    ctx.lineWidth=7;ctx.strokeStyle="#f3efca";ctx.stroke();
  });
  const disc=mesh(roof,new T.CylinderGeometry(1.06,1.06,.15,51),signsTeal,-26.05,15.92,10.16);
  disc.rotation.x=Math.PI/2;
  sign(roof,logo,2.2,2.2,-26.05,15.92,10.25);
  for(const [x,z,dx,dz] of [[-33.8,3.2,-1,0],[-33.55,-.3,-1,0],[-33.6,-3.76,-1,0],[-33.6,-7.15,-1,0],
    [35.26,2.9,1,0],[35.3,-.6,1,0],[35.32,-4.3,1,0],[35.36,-7.5,1,0]]){
    rail(roof,steel,vector(x,15.35,z),vector(x+dx*1.05,15.67,z+dz),.045,.045,true);
    box(roof,steel,.34,.11,.46,x+dx*1.03,15.69,z+dz);
    box(roof,light,.26,.023,.35,x+dx*1.03,15.63,z+dz);
  }

  const posterPlans=[
    ["夜航","NIGHT PASSAGE","#173e46","#f9d591"],
    ["往來","THE CROSSING","#a84539","#edc57d"],
    ["半日光","HALF LIGHT","#cfaa5e","#292c44"],
    ["城市之間","BETWEEN CITIES","#5b6e55","#f2dfbd"],
    ["遠方","THE DISTANCE","#304867","#f6d9ae"],
    ["慢鏡","IN SLOW MOTION","#b0354a","#f2d7c7"]
  ];
  const posterArt=posterPlans.map(([zh,en,background,ink],index)=>art(160,224,(ctx,w,h)=>{
    ctx.fillStyle=background;ctx.fillRect(0,0,w,h);
    ctx.fillStyle=ink;ctx.globalAlpha=.9;
    ctx.beginPath();ctx.arc(75+index*4,66+index*5,37-index*2,0,Math.PI*2);ctx.fill();
    ctx.globalAlpha=.5;
    ctx.beginPath();ctx.moveTo(0,142);ctx.lineTo(51,73+index*4);ctx.lineTo(144,140);ctx.lineTo(w,111);
    ctx.lineTo(w,178);ctx.lineTo(0,178);ctx.fill();ctx.globalAlpha=1;
    ctx.fillStyle=background;ctx.fillRect(0,156,w,68);
    ctx.textAlign="center";ctx.fillStyle=ink;
    ctx.font="bold 24px 'PingFang TC', sans-serif";ctx.fillText(zh,w/2,180);
    ctx.font="bold 8px Arial";ctx.fillText(en,w/2,195);
    for(let k=0;k<3;k++) ctx.fillRect(50+k*23,207,16,1);
    ctx.textAlign="left";ctx.font="bold 7px Arial";ctx.fillText("bc  /  FILM PROGRAMME",10,16);
  }));
  function caseWithPoster(parent,x,y,z,index,w=.74,h=1.12) {
    box(parent,teal,w+.14,h+.14,.13,x,y,z);
    box(parent,warm,w+.02,h+.02,.025,x,y,z+.074);
    sign(parent,posterArt[index%posterArt.length],w,h,x,y,z+.092,false);
  }

  const plazaFloor=mesh(plaza,new T.PlaneGeometry(74.5,35.5),floorMaterial,.4,.009,10.12);
  plazaFloor.rotation.x=-Math.PI/2;
  box(arcade,solid(0x565651),69.7,.055,4.2,.55,.036,8.2);
  const rose=solid(0x9e786a);
  const buff=solid(0xa79d82);
  const drain=solid(0x4d5351);
  for(let i=0;i<=8;i++){
    const x=-33+i*8.16;
    rail(plaza,rose,vector(x,.017,10.36),vector(x,.017,27.53),.17,.014);
    if(i<8){
      rail(plaza,buff,vector(x,.019,16),vector(x+8.16,.019,26.94),.083,.013);
      rail(plaza,buff,vector(x+8.16,.019,16),vector(x,.019,26.94),.083,.013);
    }
  }
  for(const z of [12.6,16,21.46,26.94])
    box(plaza,rose,71.4,.017,.18,.4,.021,z);
  box(plaza,drain,57.5,.023,.10,.4,.021,10.69);
  for(let i=0;i<31;i++) box(plaza,metal,.085,.009,.08,-26.4+i*1.83,.034,10.69);

  const uprights=[...pilasters.map((x,i)=>[x,9.74,i]),[-33.6,3.48,8],[34.92,3.25,9]];
  for(const [x,z,i] of uprights){
    round(arcade,glazedTile,.53,4.34,x,2.21,z);
    round(arcade,metal,.55,.084,x,.081,z);
    round(arcade,soffit,.54,.11,x,4.37,z);
    box(arcade,shade,.225,.39,.22,x,4.69,z+.49);
    box(arcade,warm,.196,.047,.113,x,4.897,z+.52);
    if(i<=7) caseWithPoster(arcade,x,1.80,z+.565,i,.66,1.035);
  }
  for(let i=0;i<pilasters.length-1;i++){
    const x=(pilasters[i]+pilasters[i+1])/2;
    box(arcade,shade,.45,.082,.20,x,4.14,8.6);
    box(arcade,light,.36,.013,.13,x,4.094,8.6);
    box(arcade,soffit,pilasters[i+1]-pilasters[i],.19,.24,x,4.0,7.22);
  }

  function shopfront(parent,min,max,z,{step=1.5,height=3.71,doors=null}={}) {
    const bottom=.072;
    const head=bottom+height;
    const w=max-min;
    const x=(min+max)/2;
    const transom=head-.70;
    box(parent,steel,w,.14,.13,x,head,z);
    box(parent,teal,w,.096,.12,x,transom,z);
    box(parent,steel,w,.061,.13,x,bottom,z);
    const bays=Math.round(w/step);
    for(let i=0;i<bays;i++){
      const split=min+i*w/bays;
      const next=min+(i+1)*w/bays;
      const middle=(split+next)/2;
      const openMullion=doors&&split>doors[0]+.02&&split<doors[1]-.02;
      if(openMullion) box(parent,steel,.092,head-transom,.12,split,(transom+head)/2,z);
      else box(parent,steel,.092,height,.12,split,(bottom+head)/2,z);
      mesh(parent,new T.PlaneGeometry(next-split-.096,.54),glass,middle,transom+.33,z-.025);
      if(doors&&middle>=doors[0]&&middle<=doors[1]) continue;
      mesh(parent,new T.PlaneGeometry(next-split-.10,transom-bottom-.095),clear,middle,(bottom+transom)/2,z);
      box(parent,steel,next-split,.053,.096,middle,1.02,z+.008);
    }
    box(parent,steel,.09,height,.12,max,(bottom+head)/2,z);
  }
  // The glass at each end is recessed under the upper wall on the chamfer.
  for(const [index,brand] of [[0,"north"],[1,"north"],[3,"south"],[4,"south"]]){
    const {face,width}=endWalls.get(index);
    const endShop=group(`${brand}_shopfront_return`,face);
    shopfront(endShop,-width/2+.14,width/2-.14,-.95,{step:1.5,height:3.55});
    box(endShop,inset,width,.44,.23,0,3.9,-.98);
    box(endShop,inset,width,3.82,.2,0,1.94,-2.8);
    box(endShop,soffit,width,.08,2.55,0,.041,-1.4);
    for(let x=-width/2+.75;x<width/2-.6;x+=2.3){
      box(endShop,warm,.86,.05,.11,x,3.59,-1.75);
      box(endShop,darkWood,1.28,.11,.52,x,.95,-2.01);
      box(endShop,soffit,.08,.87,.077,x,.50,-2.01);
    }
    if(brand==="north"){
      for(const [y,c] of [[3.95,0xa54735],[3.78,0xb78143],[3.61,0x306756]])
        box(endShop,solid(c),width-.23,.083,.033,0,y,-.83);
    }
  }
  const stockColors=[0x426776,0x7b583a,0xb68f50,0x765446,0xbdb6a3,0x63585f,0x49605a,0x976357].map(c=>solid(c));
  const booksRandom=seeded(208);
  function bookcase(parent,x,z,w,shelves,depth=.52,turn=0) {
    const unit=group("bookcases",parent);
    unit.position.set(x,0,z);unit.rotation.y=turn;
    const h=.40+shelves*.35;
    box(unit,darkWood,w,h,.12,0,h/2,-depth/2);
    for(const xx of [-w/2,w/2]) box(unit,wood,.12,h,depth,xx,h/2,0);
    for(let level=0;level<=shelves;level++){
      const y=.31+level*.35;
      box(unit,wood,w,.048,depth,0,y,0);
      if(level===shelves) continue;
      for(let offset=-w/2+.15;offset<w/2-.15;){
        const spine=.040+booksRandom()*.09;
        const height=.16+booksRandom()*.155;
        const color=stockColors[Math.floor(booksRandom()*stockColors.length)];
        box(unit,color,spine,height,.17,offset,y+height/2+.027,depth/2-.109);
        offset+=spine+.020+booksRandom()*.045;
      }
    }
  }
  box(kubrick,hallFloor,16.05,.06,10.8,-12.2,.05,1.8);
  box(kubrick,inset,15.8,3.92,.28,-12.2,2,-3.57);
  box(kubrick,wood,.25,3.96,10.2,-20.1,2,1.64);
  box(kubrick,inset,.24,3.96,11.3,-4.20,2,1.65);
  shopfront(kubrick,-20.04,-4.25,7.15,{step:1.23,height:3.75});
  for(const x of [-18.1,-14.26,-10.39,-6.55]){
    bookcase(kubrick,x,-2.9,3.66,8);
    bookcase(kubrick,x,5.92,3.11,3);
    box(kubrick,warm,2.74,.045,.07,x,3.85,4.46);
  }
  for(const x of [-17.6,-13.8,-9.9]){
    box(kubrick,posterWood,2.16,.095,1.1,x,.784,2.42);
    for(const dx of [-.91,.91]) for(const dz of [-.38,.38])
      box(kubrick,darkWood,.072,.69,.072,x+dx,.427,2.42+dz);
    box(kubrick,light,.54,.04,.085,x,3.62,2.42);
  }
  const lettering=(text,color="#eee5c7",font="600 100px Arial",background=null)=>
    art(600,144,(ctx,w,h)=>{
      if(background){ctx.fillStyle=background;ctx.fillRect(0,0,w,h);}
      ctx.font=font;ctx.textBaseline="middle";ctx.textAlign="center";ctx.fillStyle=color;
      ctx.fillText(text,w/2,h/2,w*.95);
    });
  sign(kubrick,lettering("kubrick", "#dfd5bc","600 98px Arial"),2.60,.625,-11.8,3.5,7.23);
  for(const x of [-17.7,-14.3,-10.7,-7.0]){
    const n=Math.round((x+18)/3.55);
    sign(kubrick,posterArt[n],.54,.76,x,1.00,6.67,false);
  }

  const seven=group("north_corner_shop",arcade);
  box(seven,inset,12.95,3.99,.32,-26.45,2,-.88);
  box(seven,inset,.23,4.1,8.01,-32.85,2,3.0);
  box(seven,solid(0x878881),12.4,.07,8.0,-26.45,.044,3.2);
  shopfront(seven,-31.28,-20.11,6.97,{step:1.32,height:3.64});
  box(seven,shade,11.17,.54,.165,-25.695,3.55,7.025);
  for(const [y,c] of [[3.75,0xa54735],[3.58,0xb78143],[3.41,0x306756]])
    box(seven,solid(c),11.12,.112,.031,-25.695,y,7.114);
  for(const x of [-30.7,-27.6,-24.52,-21.44]){
    bookcase(seven,x,1.6,2.93,6);
    box(seven,light,2.7,.036,.105,x,3.92,3.4);
  }

  const ticketWood=group("cinema_programme_wall",arcade);
  const woodColors=[0x977453,0xa1794e,0xb38b63,0x8f6a4e,0xa48665].map(c=>solid(c));
  const ticketRandom=seeded(84);
  box(ticketWood,darkWood,7.88,3.69,.37,8.04,1.93,7.13);
  for(let i=0;i<43;i++){
    const c=woodColors[Math.floor(ticketRandom()*woodColors.length)];
    box(ticketWood,c,.176,3.61,.055,4.19+i*.183,1.94,7.346);
  }
  sign(ticketWood,lettering("b r o a d w a y","#252e31","bold 65px Arial"),2.65,.44,6.22,2.44,7.386);
  sign(ticketWood,lettering("c i n e m a t h e q u e","#252e31","bold 65px Arial"),3.2,.44,6.22,2.11,7.386);
  box(ticketWood,shade,3.36,1.83,.058,10.03,2.11,7.383);
  const programme=art(600,318,(ctx,w,h)=>{
    ctx.fillStyle="#748579";ctx.fillRect(0,0,w,h);
    for(let i=0;i<8;i++){
      const x=16+(i%4)*146,y=15+Math.floor(i/4)*147;
      ctx.fillStyle=i%3===1?"#ece1bf":"#d9dfca";ctx.fillRect(x,y,127,128);
      ctx.fillStyle=["#525b31","#8b5045","#354d61"][i%3];ctx.fillRect(x+8,y+10,111,39);
      ctx.fillStyle="#6a7164";
      for(let j=0;j<7;j++) ctx.fillRect(x+12,y+58+j*7,87+(j%3)*9,1.4);
    }
  });
  sign(ticketWood,programme,3.25,1.73,10.03,2.11,7.422,false);

  const south=group("south_arcade_shops",arcade);
  box(south,inset,22.1,4,.23,23.16,2,-1.90);
  box(south,hallFloor,22.15,.052,9.1,23.16,.057,2.67);
  shopfront(south,11.99,32.05,7.10,{step:1.45,height:3.65});
  box(south,darkWood,.19,3.75,8.9,22.8,1.98,2.61);
  box(south,shade,9.15,.60,.15,27.44,3.53,7.157);
  sign(south,lettering("McDonald's","#e9e5db","bold 85px Arial"),3.34,.689,27.9,3.50,7.249);
  const southEnd=endWalls.get(4).face.getObjectByName("south_shopfront_return");
  sign(southEnd,lettering("McDonald's","#e9e5db","bold 85px Arial"),3.06,.57,0,3.94,-.822);
  for(const [x,z] of [[15.4,3.7],[19.4,3.7],[26.5,3.9],[30.6,3.9]]){
    box(south,posterWood,2.16,.08,.83,x,.82,z);
    box(south,darkWood,.32,.76,.43,x,.43,z);
    box(south,light,1.1,.023,.082,x,3.72,z);
  }
  for(const x of [14.1,18.05,25.2,29.1,32.1])
    caseWithPoster(south,x,1.68,6.51,Math.round(x),.48,.67);

  // The 2026 foyer photos show exposed ducts, a tiled service counter,
  // white columns, a timber fin screen and the bcinephile retail nook.
  const entryX=-.17;
  const entryZ=7.18;
  shopfront(foyer,-4.21,4.17,entryZ,{step:1.4,height:3.83,doors:[-1.417,1.377]});
  for(const [x,hinge] of [[-1.41,-.54],[1.27,.54]]){
    const door=group("open_glass_entry_door",foyer);
    door.position.set(x,.084,entryZ);
    door.rotation.y=hinge*1.43;
    box(door,steel,1.28,.071,.075,-hinge,0,0);
    box(door,steel,1.28,.071,.075,-hinge,2.93,0);
    box(door,steel,.067,2.96,.08,-hinge-.628,1.47,0);
    box(door,steel,.067,2.96,.08,-hinge+.628,1.47,0);
    mesh(door,new T.PlaneGeometry(1.17,2.84),clear,-hinge,1.47,0);
    rail(door,metal,vector(-hinge*1.74,.94,.078),vector(-hinge*1.74,1.43,.078),.024,.024,true);
  }
  const threshold=solid(0xb5ada0);
  box(foyer,threshold,5.9,.078,1.49,entryX,.037,6.79);
  box(foyer,hallFloor,8.25,.074,13.3,entryX,.031,.05);
  box(foyer,shade,.24,3.98,12.85,-4.25,2.04,.68);
  box(foyer,inset,.24,3.96,12.8,4.05,2.06,.45);
  box(foyer,steel,8.46,3.98,.30,-.05,2.06,-6.2);
  box(foyer,solid(0xa09989),4.01,3.68,.145,-1.74,1.91,-5.97);
  box(foyer,metal,1.39,2.45,.14,-.54,1.34,-5.83);
  box(foyer,steel,1.25,2.34,.08,-.54,1.34,-5.738);
  box(foyer,warm,1.04,.14,.07,-.54,2.69,-5.74);
  const niche=group("bcinephile_display",foyer);
  box(niche,glazedTile,2.88,.65,.26,-2.53,2.65,-3.72);
  sign(niche,lettering("bcinephile","#232b2e","700 94px Arial"),2.38,.544,-2.54,2.62,-3.57);
  bookcase(niche,-2.54,-3.73,2.77,6);
  for(const x of [-3.4,-2.53,-1.72]) box(niche,warm,.54,.025,.21,x,2.31,-3.38);

  for(const [x,z] of [[-.62,2.50],[.41,-2.4]]){
    round(foyer,glazedTile,.426,4.04,x,2.11,z);
    round(foyer,shade,.444,.14,x,.12,z);
    box(foyer,steel,.67,.39,.11,x,2.98,z+.42);
    box(foyer,solid(0x668eac,{emissive:0x44728e,emissiveIntensity:.51}),.61,.329,.027,x,2.98,z+.49);
    caseWithPoster(foyer,x,1.62,z+.416,3,.45,.66);
  }
  const service=group("tiled_service_counter",foyer);
  service.position.set(2.88,0,-.5);
  service.rotation.y=-Math.PI/2;
  const counterSurface=solid(0x3a5859,{map:tile,roughness:.52});
  box(service,counterSurface,5.26,1.04,.74,0,.57,0);
  box(service,posterWood,5.40,.102,.91,0,1.133,.02);
  round(service,counterSurface,.37,1.03,2.63,.57,0);
  round(service,posterWood,.45,.103,2.63,1.133,.01);
  for(let i=0;i<25;i++){
    const c=woodColors[Math.floor(ticketRandom()*woodColors.length)];
    box(service,c,.089,1.42,.19,-2.58+i*.216,3.254,-.64);
  }
  for(let i=0;i<4;i++){
    const x=-2.08+i*1.21;
    box(service,steel,.93,.54,.12,x,2.33,-.59);
    sign(service,posterArt[i],.85,.46,x,2.33,-.521,false);
    box(service,wood,.9,.07,.35,x,1.86,-.48);
    for(let j=0;j<5;j++){
      const c=stockColors[(i+j)%stockColors.length];
      box(service,c,.11,.12+j*.02,.11,x-.33+j*.16,1.94+j*.01,-.34);
    }
  }
  for(const x of [-1.72,.36,1.75]){
    box(service,metal,.26,.35,.14,x,1.32,.22);
    box(service,glass,.223,.27,.032,x,1.34,.305);
  }
  for(const [x,j] of [[-3.55,0],[3.51,1]]){
    rail(foyer,metal,vector(x,3.67,6.38),vector(x,3.67,-5.52),.17,.17,true);
    for(let k=0;k<5;k++){
      const z=5.5-k*2.26;
      box(foyer,steel,7.8,.084,.075,0,3.85,z+j*.06);
      box(foyer,light,.28,.041,.08,x+(j===0?.31:-.31),3.62,z);
    }
  }
  for(const [x,z] of [[.03,-.75],[1.5,-3.35],[1.35,3.99]]){
    round(foyer,light,.12,.045,x,3.63,z);
    round(foyer,metal,.16,.10,x,3.70,z);
  }
  for(const x of [2.75,-2.77]){
    box(foyer,steel,.45,1.35,.28,x,.82,5.29);
    box(foyer,glass,.36,.58,.047,x,1.19,5.456);
    box(foyer,threshold,.29,.046,.023,x,.73,5.447);
  }
  const lobbyWall=group("lobby_film_display",foyer);
  lobbyWall.position.set(-4.06,0,.22);
  lobbyWall.rotation.y=Math.PI/2;
  box(lobbyWall,glazedTile,4.1,2.6,.07,0,1.75,0);
  for(let i=0;i<4;i++) caseWithPoster(lobbyWall,-1.48+i*.96,2.1,.038,i+2,.64,.90);
  box(lobbyWall,metal,2.99,.055,.30,0,1.46,.113);
  for(let i=0;i<5;i++) box(lobbyWall,stockColors[i],.205,.20,.16,-.96+i*.44,1.58,.125);

  for(const {parent,material,geometry,matrices} of batches.values()){
    const instances=new T.InstancedMesh(geometry,material,matrices.length);
    matrices.forEach((matrix,index)=>instances.setMatrixAt(index,matrix));
    instances.computeBoundingBox();
    parent.add(instances);
  }
  root.userData.bcViews={
    plaza:{target:[-1.75,7.15,4.5],theta:-.57,phi:1.505,span:24,frameWidth:73},
    entrance:{target:[-3.65,3.19,7.1],theta:-.20,phi:1.63,distance:16.4,fieldOfView:52},
    foyer:{target:[1.02,1.78,-1.45],theta:.035,phi:1.60,distance:6.55,fieldOfView:65},
    orbit:{target:[0,6.7,4.0],theta:-.45,phi:.96,span:38,frameWidth:81}
  };
  return root;
};
