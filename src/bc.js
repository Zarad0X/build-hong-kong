/* Broadway Cinematheque (百老匯電影中心), 3 Public Square Street, Prosperous Garden, Yau Ma Tei.
 * Footprint follows OSM way 160323956 (heading 80.5°, height 17 m).
 * Local +x runs south along the colonnade toward Public Square Street; +z looks west
 * onto the Prosperous Garden plaza.
 * Exterior render, mitered timber window surrounds, white mosaic-tiled colonnade pillars,
 * tall forest-teal poster lightboxes, Kubrick bookshop/cafe facade with director-name
 * glass decals, giant south-end illuminated feature billboard above McDonald's, Royal Palms,
 * tropical border planter, vintage triple-globe courtyard lamps, Prosperous Garden archway
 * and 2026 foyer interior follow EDGE drawings and 2020–2026 Wikimedia Commons photographs.
 * All film posters and the south billboard use original placeholder artwork.
 */
window.buildBroadwayCinematheque=function buildBroadwayCinematheque(detail){
  const T=window.THREE;
  const root=new T.Group();
  root.name="broadway_cinematheque";
  const hk=window.makeHKFinishes(root,detail),{far,atlas}=hk;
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
  const courtyard=group("prosperous_garden_context");
  const nightGroup=group("bc_night_lighting");
  nightGroup.visible=false;
  const foyerLights=group("bc_foyer_lights");
  foyerLights.visible=false;

  const solid=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.8,...extra});
  const boxGeometry=new T.BoxGeometry(1,1,1);
  const cylinder=new T.CylinderGeometry(1,1,1,far?10:24);
  const leafCoarse=new T.IcosahedronGeometry(1,0);
  const sprayA=far?leafCoarse:hk.spray(607,30);
  const sprayB=far?leafCoarse:hk.spray(733,28);
  const batches=new Map();
  const transform=new T.Object3D();
  const transformDefault=new T.Quaternion();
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
  const box=(p,m,w,h,d,x,y,z)=>brush(p,m,boxGeometry,x,y,z,w,h,d);
  const round=(p,m,r,h,x,y,z)=>brush(p,m,cylinder,x,y,z,r,h,r);
  function rail(parent,material,a,b,r,depth=r,roundSection=false){
    const delta=b.clone().sub(a);
    const len=delta.length();
    if(len<1e-5) return;
    const center=a.clone().lerp(b,.5);
    const quaternion=new T.Quaternion().setFromUnitVectors(up,delta.multiplyScalar(1/len));
    brush(parent,material,roundSection?cylinder:boxGeometry,...center.toArray(),r,len,depth,quaternion);
  }
  function mesh(p,geometry,m,x=0,y=0,z=0){
    const object=new T.Mesh(geometry,m);
    object.position.set(x,y,z);
    p.add(object);
    return object;
  }
  function art(width,height,painter){
    const canvas=document.createElement("canvas");
    canvas.width=width;canvas.height=height;
    painter(canvas.getContext("2d"),width,height);
    const result=new T.CanvasTexture(canvas);
    result.colorSpace=T.SRGBColorSpace;
    result.anisotropy=far?2:8;
    return result;
  }
  function sign(parent,texture,w,h,x,y,z,alpha=true,matExtra={}){
    return mesh(parent,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
      map:texture,toneMapped:false,transparent:alpha,alphaTest:alpha?.035:0,...matExtra
    }),x,y,z);
  }
  function seeded(seed){
    return ()=>{
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return seed/4294967296;
    };
  }
  function repeat(texture,x,y=x){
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

  // Calibrated real-photo materials (ref0 & ref7: bright cool-white render & white micro-mosaic tiles!)
  const soffit=solid(0x6d706c,{roughness:.76});
  const inset=solid(0x282d2d,{roughness:.84});
  const steel=solid(0x202c30,{metalness:.46,roughness:.38});
  const teal=solid(0x1b4b4c,{metalness:.26,roughness:.44});
  const metal=solid(0x88908e,{metalness:.52,roughness:.36});
  const signsTeal=solid(0x183c40,{metalness:.36,roughness:.40});
  const signsFace=solid(0x4c8a82,{metalness:.22,roughness:.42,emissive:0x306a64,emissiveIntensity:.14});
  const light=solid(0xffe1ad,{emissive:0xffc36e,emissiveIntensity:.95,roughness:.38});
  const warm=solid(0xe6be82,{emissive:0x9e632b,emissiveIntensity:.48});
  const warmGlow=new T.MeshBasicMaterial({color:0xffe4ad,toneMapped:false});
  const lampOrb=new T.MeshBasicMaterial({color:0xfff0c8,toneMapped:false});
  const mosaicTile=art(far?128:256,far?128:256,(ctx,w,h)=>{
    const rand=seeded(54);
    ctx.fillStyle="#9da19e";ctx.fillRect(0,0,w,h);
    const step=w/16;
    for(let y=0;y<h;y+=step) for(let x=0;x<w;x+=step){
      const t=226+Math.floor(rand()*16);
      ctx.fillStyle=`rgb(${t},${t+1},${t})`;
      ctx.fillRect(x,y,step-1,step-1);
    }
  });
  const glazedTile=solid(0xdedfda,{map:repeat(mosaicTile,2.6,6.6),roughness:.46});
  const friezeTile=solid(0xd4d6d1,{map:repeat(mosaicTile,14,1.2),roughness:.52});
  const timber=art(far?256:512,far?96:192,(ctx,w,h)=>{
    const rand=seeded(22);
    ctx.fillStyle="#784f34";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y++){
      const t=rand();
      ctx.fillStyle=t>.53?`rgba(222,162,102,${rand()*.32})`:`rgba(36,24,18,${rand()*.42})`;
      ctx.fillRect(0,y,w,1);
    }
    for(let i=0;i<(far?400:1500);i++){
      ctx.fillStyle=rand()>.45?"#c292663c":"#38262245";
      ctx.fillRect(rand()*w,rand()*h,3+rand()*75,1+rand()*2);
    }
    ctx.fillStyle="#24191376";ctx.fillRect(0,0,w,3);ctx.fillRect(0,h-5,w,5);
  });
  const wood=solid(0xb8865c,{map:timber,roughness:.66,side:T.DoubleSide});
  const darkWood=solid(0x634532,{map:timber,roughness:.72,side:T.DoubleSide});
  const posterWood=solid(0xb8895a,{map:timber,roughness:.64});
  // Reflective architectural glazing via makeHKFinishes (matching keys across far & mapExterior!)
  const upperGlass=solid(0x3a5a5d,{metalness:.26,roughness:.18,emissive:0x142428,emissiveIntensity:.25});
  const shopGlass=new T.MeshStandardMaterial({
    color:0x4a706e,roughness:.16,metalness:.24,opacity:.30,
    transparent:true,depthWrite:false,side:T.DoubleSide
  });
  const kubrickGlass=new T.MeshStandardMaterial({
    color:0x456968,roughness:.16,metalness:.24,opacity:.32,
    transparent:true,depthWrite:false,side:T.DoubleSide
  });
  hk.glass("upper",upperGlass,.52,18,1.6);
  hk.glass("shop",shopGlass,.38,14,1.5);
  hk.glass("kubrick",kubrickGlass,.40,14,1.3);

  const shade=solid(0x323635,{roughness:.84});
  const wallMap=repeat(art(256,256,(ctx,w,h)=>{
    const rand=seeded(92);
    ctx.fillStyle="#e8e9e5";ctx.fillRect(0,0,w,h);
    for(let i=0;i<(far?2400:9500);i++){
      ctx.fillStyle=rand()>.5?"#a6a8a220":"#ffffff2c";
      ctx.fillRect(rand()*w,rand()*h,1+rand()*2,1+rand()*2);
    }
    ctx.fillStyle="#a8aaa488";ctx.fillRect(0,0,w,1.5);ctx.fillRect(0,0,1.5,h);
    ctx.fillStyle="#ffffffaa";ctx.fillRect(1.5,1.5,w,1);ctx.fillRect(1.5,1.5,1,h);
  }),1);
  const walls=solid(0xeeefec,{map:wallMap,roughness:.72,side:T.DoubleSide});
  const floorMaterial=solid(0x6c7173,{roughness:.84,map:repeat(art(far?256:512,far?256:512,(ctx,w,h)=>{
    const rand=seeded(19);
    const step=w/16;
    ctx.fillStyle="#5b5f61";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=step) for(let x=-step;x<w;x+=step){
      const t=118+Math.floor(rand()*22);
      ctx.fillStyle=`rgb(${t},${t+2},${t+4})`;
      ctx.fillRect(x+(Math.round(y/step)%2)*step*.5,y,step-1.5,step-1.5);
    }
  }),28,12)});
  const hallFloor=solid(0x383a3c,{roughness:.24,metalness:.14,map:repeat(art(256,256,(ctx,w,h)=>{
    const rand=seeded(117);
    ctx.fillStyle="#242729";ctx.fillRect(0,0,w,h);
    for(let i=0;i<5000;i++){
      ctx.fillStyle=rand()>.48?"#494b4a36":"#1013162e";
      ctx.fillRect(rand()*w,rand()*h,2,2);
    }
    ctx.fillStyle="#6c6e70";ctx.fillRect(0,0,w,1.2);ctx.fillRect(0,0,1.2,h);
  }),15,12)});
  const planterTile=solid(0xc98a5b,{roughness:.64,map:repeat(art(128,128,(ctx,w,h)=>{
    const rand=seeded(33);
    ctx.fillStyle="#9b6642";ctx.fillRect(0,0,w,h);
    const cols=["#d49b6a","#c77e4e","#e3bd8a","#b46b40"];
    for(let y=0;y<h;y+=16) for(let x=0;x<w;x+=16){
      ctx.fillStyle=cols[Math.floor(rand()*cols.length)];
      ctx.fillRect(x+1,y+1,14,14);
    }
  }),12,1)});
  const leafMats=[0x4d7334,0x3c5f2c,0x789c3a,0x5e8238,0x7a343b].map(c=>
    solid(c,{vertexColors:!far,side:far?T.FrontSide:T.DoubleSide,roughness:.84}));
  const treeBark=solid(0x6d6150,{roughness:.92});
  const palmBark=solid(0x9a9386,{roughness:.88});
  const soilMat=solid(0x4b4638,{roughness:.95});
  const frondMat=solid(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.80});
  const archWhite=solid(0xe9eae6,{map:repeat(mosaicTile,4,4),roughness:.58});
  const estateRed=solid(0xb82c2a,{roughness:.52});
  const estateGreen=solid(0x3a8a6c,{roughness:.56});
  const estateOrange=solid(0xd66a34,{roughness:.54});
  if(!far){
    for(const m of [metal,steel,signsTeal,teal]) hk.satin(m,.36);
    hk.masonry(walls,3.2,2.4,2);
    hk.masonry(floorMaterial,1.8,1.8,1);
  }

  function shape(points){
    const path=new T.Shape();
    points.forEach(([x,y],i)=>i===0?path.moveTo(x,y):path.lineTo(x,y));
    path.closePath();
    return path;
  }
  function slab(p,m,poly,from,to,insetBy=0){
    const pts=insetBy?poly.map(([x,z])=>{
      const len=Math.hypot(x,z)||1;
      return [x-x/len*insetBy,z-z/len*insetBy];
    }):poly;
    const g=new T.ExtrudeGeometry(shape(pts.map(([x,z])=>[x,-z])),{depth:to-from,bevelEnabled:false});
    mesh(p,g,m,0,from).rotation.x=-Math.PI/2;
  }
  function edgeFrame(a,b){
    const edge=group("exterior_wall",shell);
    edge.position.set((a[0]+b[0])/2,0,(a[1]+b[1])/2);
    edge.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);
    return edge;
  }
  function elevation(parent,width,openings=[]){
    const outline=shape([[-width/2,eaves],[width/2,eaves],[width/2,top],[-width/2,top]]);
    for(const [x,y,w,h] of openings)
      outline.holes.push(shape([[x-w/2,y-h/2],[x-w/2,y+h/2],[x+w/2,y+h/2],[x+w/2,y-h/2]]));
    const wall=new T.ShapeGeometry(outline);
    const uv=wall.attributes.uv,pos=wall.attributes.position;
    for(let i=0;i<uv.count;i++) uv.setXY(i,(pos.getX(i)+width/2)/4.05,(pos.getY(i)-eaves)/3.54);
    mesh(parent,wall,walls);
    box(parent,soffit,width,.24,.50,0,eaves-.08,-.24);
  }
  function glazingFrame(parent,x,y,w,h,central){
    const ring=(sx,sy,z)=>[[x-sx/2,y-sy/2,z],[x+sx/2,y-sy/2,z],[x+sx/2,y+sy/2,z],[x-sx/2,y+sy/2,z]];
    const outer=ring(w+.18,h+.18,.06);
    const outerLip=ring(w-.20,h-.19,.28);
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
    box(parent,upperGlass,w-.48,h-.42,.08,x,y,-.405);
    if(!far){
      if(central){
        for(const m of w>6?[-1.8,0,1.8]:[0]) box(parent,steel,.084,h-.42,.085,x+m,y,-.342);
      }else{
        const strips=Math.floor((w-.55)/.118);
        for(let i=0;i<strips;i++) box(parent,warm,.017,h-.49,.021,x+(i-(strips-1)/2)*.118,y,-.352);
      }
    }
  }

  // ── 1. HEXAGONAL MAIN SHELL, TIMBER WINDOWS & GIANT SOUTH FEATURE BILLBOARD ──
  const front=group("west_elevation_timber_reveals",shell);
  front.position.set(.405,0,frontZ);
  elevation(front,57.43,facadeWindows.map(([x,y,w,h])=>[x-.405,y,w,h]));
  facadeWindows.forEach(([x,y,w,h],i)=>glazingFrame(front,x-.405,y,w,h,i>=3&&i<=8));
  // Subtle recessed architectural frieze strip & micro-mosaic soffit under overhang (ref7)
  if(!far) box(front,friezeTile,57.4,.32,.10,0,eaves+.14,-.02);

  const endWalls=new Map();
  for(const [i,j] of [[0,1],[1,2],[3,4],[4,5],[5,0]]){
    const a=footprint[i],b=footprint[j],end=edgeFrame(a,b);
    const width=Math.hypot(b[0]-a[0],b[1]-a[1]);
    endWalls.set(i,{face:end,width});
    elevation(end,width);
    if(i===0||i===4){
      for(const x of [-width*.23,width*.22]){
        box(end,shade,1.65,2.3,.13,x,12.85,.09);
        if(!far) for(let k=0;k<15;k++) box(end,metal,1.54,.039,.07,x,11.82+k*.14,.18);
      }
    }
    if(i===5) box(end,walls,width,eaves,.29,0,eaves/2,-.32);
  }

  // ICONIC GIANT ILLUMINATED ARTHOUSE FILM BILLBOARD ON SOUTH END WALL FACING PUBLIC SQUARE ST (ref1/ref2/ref6!)
  // Uses 100% original placeholder artwork celebrating Hong Kong cinema in Yau Ma Tei.
  const southWall=endWalls.get(4).face;
  const billboardArt=art(far?256:1024,far?160:640,(ctx,W,H)=>{
    const bg=ctx.createLinearGradient(0,0,W,H);
    bg.addColorStop(0,"#143347");bg.addColorStop(.52,"#215a6e");bg.addColorStop(1,"#b94834");
    ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    // Original cinematic moon, harbour ripples & filmstrip frame composition
    ctx.fillStyle="#f7dca4";ctx.beginPath();ctx.arc(W*.72,H*.34,H*.24,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#102533";
    ctx.beginPath();ctx.moveTo(0,H*.68);ctx.lineTo(W*.22,H*.46);ctx.lineTo(W*.46,H*.62);
    ctx.lineTo(W*.70,H*.48);ctx.lineTo(W,H*.64);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();
    // Stylized warm harbour light reflections
    for(let i=0;i<18;i++){
      ctx.fillStyle=i%2?"rgba(247,212,138,.45)":"rgba(232,126,90,.35)";
      ctx.fillRect(W*(.12+i*.045),H*(.70+(i%3)*.06),W*.035,H*.014);
    }
    // Original Traditional Chinese film programme typography
    ctx.fillStyle="#faf3e2";ctx.textAlign="left";
    ctx.font=`800 ${Math.round(H*.18)}px 'Songti TC','PingFang HK',serif`;
    ctx.fillText("光影油麻地",W*.07,H*.36);
    ctx.font=`600 ${Math.round(H*.055)}px Arial,sans-serif`;
    ctx.fillStyle="#f4d8a2";
    ctx.fillText("YAU MA TEI  ·  CINEMATHEQUE SEASON",W*.07,H*.47);
    ctx.fillStyle="rgba(255,248,232,.85)";
    ctx.font=`500 ${Math.round(H*.045)}px 'PingFang HK',sans-serif`;
    ctx.fillText("百老匯電影中心專題放映  ·  原創示意海報",W*.07,H*.86);
    // Film perforation border top & bottom
    ctx.fillStyle="rgba(255,255,255,.16)";
    for(let x=W*.02;x<W;x+=W*.05){ctx.fillRect(x,H*.03,W*.026,H*.028);ctx.fillRect(x,H*.94,W*.026,H*.028);}
  });
  const billboardMat=new T.MeshStandardMaterial({map:billboardArt,roughness:.58,emissiveMap:billboardArt,emissive:0xffeed6,emissiveIntensity:.14});
  box(southWall,steel,10.9,6.8,.16,0,8.35,.06);
  mesh(southWall,new T.PlaneGeometry(10.55,6.45),billboardMat,0,8.35,.16);
  if(!far){
    // Hanging steel tension cables & lower tie-down clips under billboard (ref2!)
    for(let x=-4.8;x<=4.8;x+=1.6){
      box(southWall,metal,.025,.65,.04,x,4.62,.12);
    }
  }

  // ── 2. ROOFTOP 3D MARQUEE SIGN, HVAC PLANT & GOOSE-NECK FLOODLIGHTS ──
  const deck=solid(0x6b7474,{map:wallMap,roughness:.84});
  const roofLight=solid(0x969990,{roughness:.78});
  const roofEdge=solid(0xb6b8b2,{roughness:.66});
  slab(shell,soffit,footprint,4.18,4.43,.14);
  slab(roof,deck,footprint,14.40,14.94,.16);
  footprint.forEach(([x,z],i)=>{
    const [nx,nz]=footprint[(i+1)%footprint.length];
    rail(roof,roofEdge,vector(x,15.01,z),vector(nx,15.01,nz),.24,.24);
    rail(roof,teal,vector(x,15.49,z),vector(nx,15.49,nz),.065,.065,true);
    const step=far?5.4:2.7;
    const n=Math.max(1,Math.ceil(Math.hypot(nx-x,nz-z)/step));
    for(let k=0;k<n;k++){
      const t=k/n;
      round(roof,teal,.037,.48,x+(nx-x)*t,15.26,z+(nz-z)*t);
    }
  });
  for(const [x,len,width,z] of [[-21,19,7.3,4.0],[.45,17.9,8.25,3.75],[22,17.7,6.9,3.85]]){
    box(roof,roofLight,len,.25,width,x,15.0,z);
    if(!far){
      box(roof,roofLight,len-.34,.06,width-.36,x,15.16,z);
      box(roof,roofEdge,len-.4,.35,.17,x,15.21,z+width/2-.12);
    }
  }
  for(const [x,z] of [[-23,-1],[-14,-2],[2,-.5],[23,-1],[28,-3]]){
    box(roof,metal,2.35,.85,1.25,x,15.45,z);
    if(!far){
      for(let k=0;k<8;k++) box(roof,steel,.055,.05,1.12,x-1.02+k*.29,15.90,z);
      // Chiller fans & service ducts on roof plant
      round(roof,steel,.38,.12,x-.55,15.92,z);
      round(roof,steel,.38,.12,x+.55,15.92,z);
    }
  }
  if(!far){
    // Rooftop duct runs & maintenance access penthouse
    box(roof,roofEdge,6.2,1.65,4.2,-6.5,15.76,-3.2);
    box(roof,metal,6.4,.14,4.4,-6.5,16.62,-3.2);
    box(roof,steel,1.1,1.3,.12,-6.5,15.6,-1.08);
    rail(roof,metal,vector(-23,15.4,-2.4),vector(28,15.4,-2.4),.34,.28);
  }

  // Iconic rooftop marquee: bc disc + "broadway 百老匯電影中心 cinematheque"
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
  function trace(ctx,points,x,y,w,h){
    ctx.beginPath();let move=true;
    for(const pt of points){
      if(!pt){move=true;continue;}
      const [px,py]=pt;
      if(move) ctx.moveTo(x+px*w,y+py*h);else ctx.lineTo(x+px*w,y+py*h);
      move=false;
    }
  }
  function wordmark(parent,word,left,span,y,z,letterHeight){
    const step=span/word.length,w=Math.min(step*.87,letterHeight*1.4);
    const outlineArt=art(word.length*96,96,(ctx,pixels)=>{
      ctx.lineJoin="round";ctx.lineCap="square";
      [...word].forEach((letter,i)=>{
        trace(ctx,glyphs[letter],i*96+(1-w/step)*48,8,Math.min(96*w/step,pixels),79);
        for(const [color,weight] of [["#132a2c",20],["#6fa298",12],["#2b5551",5]]){
          ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.stroke();
        }
      });
    });
    if(!far){
      for(const [i,letter] of [...word].entries()){
        const x=left+(i+.5)*step;
        box(parent,signsTeal,.055,.55,.075,x,y-.41,z-.09);
        const path=glyphs[letter];
        for(let k=1;k<path.length;k++){
          if(!path[k-1]||!path[k]) continue;
          const pt=([p,q])=>vector(x+(p-.5)*w,y+(.5-q)*letterHeight,z-.065);
          rail(parent,signsTeal,pt(path[k-1]),pt(path[k]),.11,.12);
        }
      }
    }
    sign(parent,outlineArt,span,letterHeight,left+span/2,y,z+.012);
  }
  wordmark(roof,"broadway",-19.35,15,15.72,10.27,1.28);
  const chinese=art(864,132,(ctx,w,h)=>{
    ctx.font="800 94px 'PingFang TC', sans-serif";
    ctx.textBaseline="middle";ctx.textAlign="center";ctx.lineJoin="round";
    [..."百老匯電影中心"].forEach((letter,i)=>{
      const x=(i+.5)*w/7;
      ctx.lineWidth=9;ctx.strokeStyle="#153235";ctx.strokeText(letter,x,h*.51);
      ctx.fillStyle="#7fb3a7";ctx.fillText(letter,x,h*.51);
      ctx.strokeStyle="#234d49";ctx.lineWidth=2;ctx.strokeText(letter,x,h*.51);
    });
  });
  sign(roof,chinese,14.1,1.30,3.5,15.70,10.29);
  if(!far){
    for(let i=0;i<7;i++) box(roof,signsTeal,.055,.52,.075,-2.5+2*i,15.28,10.18);
    box(nightGroup,warmGlow,48,.12,.12,4.2,15.12,10.22);
  }
  wordmark(roof,"cinematheque",10.4,17.65,15.68,10.27,1.10);
  const logo=art(256,256,(ctx,w,h)=>{
    ctx.beginPath();ctx.arc(w/2,h/2,w*.448,0,Math.PI*2);
    ctx.fillStyle="#ced5b2";ctx.fill();ctx.strokeStyle="#1d4440";ctx.lineWidth=14;ctx.stroke();
    trace(ctx,[[.05,.75],[.05,.16],[.23,.16],[.23,.75],[.80,.75],[.80,.44],[.47,.44]],49,40,182,176);
    ctx.lineWidth=17;ctx.strokeStyle="#26544f";ctx.stroke();
    ctx.lineWidth=7;ctx.strokeStyle="#faf5d2";ctx.stroke();
  });
  const disc=mesh(roof,new T.CylinderGeometry(1.08,1.08,.18,far?18:48),signsTeal,-26.05,15.94,10.16);
  disc.rotation.x=Math.PI/2;
  sign(roof,logo,2.24,2.24,-26.05,15.94,10.27);
  // Roof-mounted gooseneck floodlights illuminating both end walls (esp. south billboard per ref6!)
  for(const [x,z,dx,dz] of [[-33.8,3.2,-1,0],[-33.55,-.3,-1,0],[-33.6,-3.76,-1,0],[-33.6,-7.15,-1,0],
    [35.3,2.6,1,0],[35.3,.4,1,0],[35.3,-1.8,1,0],[35.3,-4.0,1,0],[35.3,-6.2,1,0],[35.3,-8.2,1,0]]){
    rail(roof,steel,vector(x,15.35,z),vector(x+dx*1.15,15.68,z+dz),.045,.045,true);
    box(roof,steel,.36,.12,.48,x+dx*1.14,15.70,z+dz);
    box(roof,light,.28,.03,.38,x+dx*1.14,15.63,z+dz);
    if(!far) box(nightGroup,warmGlow,.30,.05,.40,x+dx*1.14,15.60,z+dz);
  }

  // ── 3. ORIGINAL ARTHOUSE POSTERS & TALL TEAL PILLAR LIGHTBOX CABINETS (ref7!) ──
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
    ctx.fillStyle=ink;ctx.globalAlpha=.92;
    ctx.beginPath();ctx.arc(75+index*4,66+index*5,37-index*2,0,Math.PI*2);ctx.fill();
    ctx.globalAlpha=.52;
    ctx.beginPath();ctx.moveTo(0,142);ctx.lineTo(51,73+index*4);ctx.lineTo(144,140);ctx.lineTo(w,111);
    ctx.lineTo(w,178);ctx.lineTo(0,178);ctx.fill();ctx.globalAlpha=1;
    ctx.fillStyle=background;ctx.fillRect(0,156,w,68);
    ctx.textAlign="center";ctx.fillStyle=ink;
    ctx.font="bold 24px 'PingFang TC', sans-serif";ctx.fillText(zh,w/2,180);
    ctx.font="bold 8px Arial";ctx.fillText(en,w/2,195);
    for(let k=0;k<3;k++) ctx.fillRect(50+k*23,207,16,1);
    ctx.textAlign="left";ctx.font="bold 7px Arial";ctx.fillText("bc  /  FILM PROGRAMME",10,16);
  }));
  const pillarHeaderArt=[["現正放映","NOW SHOWING"],["下期放映","NEXT ATTRACTION"]].map(([zh,en])=>art(256,96,(ctx,w,h)=>{
    ctx.fillStyle="#184748";ctx.fillRect(0,0,w,h);
    ctx.fillStyle="#c9362b";ctx.fillRect(18,16,32,32);
    ctx.fillStyle="#fff";ctx.font="bold 24px Arial";ctx.textAlign="center";ctx.fillText("b",34,40);
    ctx.fillStyle="#eef2ee";ctx.textAlign="left";ctx.font="700 28px 'PingFang HK',sans-serif";ctx.fillText(zh,62,40);
    ctx.font="600 18px Arial";ctx.fillStyle="#cfe0dc";ctx.fillText(en,20,76);
  }));
  function caseWithPoster(parent,x,y,z,index,w=.74,h=1.12){
    box(parent,teal,w+.14,h+.14,.14,x,y,z);
    box(parent,warm,w+.02,h+.02,.025,x,y,z+.076);
    sign(parent,posterArt[index%posterArt.length],w,h,x,y,z+.095,false);
  }
  // Tall deep forest-teal lightbox cabinet mounted on every round colonnade pillar (ref7!)
  function pillarCabinet(parent,x,z,index){
    const w=.84,h=2.06,d=.30,cy=1.84;
    box(parent,teal,w,h,d,x,cy,z+.56);
    box(parent,signsTeal,w+.04,.06,d+.04,x,cy+h/2,z+.56);
    box(parent,signsTeal,w+.04,.06,d+.04,x,cy-h/2,z+.56);
    if(!far){
      sign(parent,pillarHeaderArt[index%2],w-.06,.34,x,cy+.74,z+.718,false);
      box(parent,steel,w-.10,1.16,.04,x,cy-.04,z+.70);
      sign(parent,posterArt[index%posterArt.length],w-.18,1.08,x,cy-.04,z+.726,false);
    }
  }

  // ── 4. COURTYARD PLAZA, PROSPEROUS GARDEN ARCHWAY, PALMS & STREET LAMPS (ref0/ref1/ref6!) ──
  const plazaFloor=mesh(plaza,new T.PlaneGeometry(82,39),floorMaterial,2.5,.009,10.0);
  plazaFloor.rotation.x=-Math.PI/2;
  box(arcade,solid(0x5a5d5b),70.2,.055,4.3,.55,.036,8.2);
  const rose=solid(0xb08b7d);
  const buff=solid(0xc2b89f);
  const drain=solid(0x4c5250);
  for(let i=0;i<=8;i++){
    const x=-33+i*8.16;
    rail(plaza,rose,vector(x,.017,10.36),vector(x,.017,29.5),.17,.014);
    if(i<8){
      rail(plaza,buff,vector(x,.019,15.8),vector(x+8.16,.019,27.0),.09,.013);
      rail(plaza,buff,vector(x+8.16,.019,15.8),vector(x,.019,27.0),.09,.013);
    }
  }
  for(const z of [12.6,15.8,21.4,27.0]) box(plaza,rose,72,.017,.18,.4,.021,z);
  box(plaza,drain,57.5,.023,.10,.4,.021,10.69);
  if(!far) for(let i=0;i<31;i++) box(plaza,metal,.085,.009,.08,-26.4+i*1.83,.034,10.69);

  // Colonnade round white-mosaic pillars + tall teal poster lightboxes + uplights (ref0/ref7!)
  const uprights=[...pilasters.map((x,i)=>[x,9.74,i]),[-33.6,3.48,8],[34.92,3.25,9]];
  for(const [x,z,i] of uprights){
    round(arcade,glazedTile,.54,4.34,x,2.21,z);
    round(arcade,metal,.56,.09,x,.081,z);
    round(arcade,soffit,.55,.11,x,4.37,z);
    box(arcade,shade,.23,.40,.22,x,4.69,z+.49);
    box(arcade,warm,.20,.05,.12,x,4.90,z+.52);
    if(i<=7) pillarCabinet(arcade,x,z,i);
    if(!far) hk.contact(arcade,x,.038,z,1.9,1.9,.42);
  }
  for(let i=0;i<pilasters.length-1;i++){
    const x=(pilasters[i]+pilasters[i+1])/2;
    box(arcade,shade,.46,.082,.20,x,4.14,8.6);
    box(arcade,light,.38,.018,.14,x,4.094,8.6);
    box(arcade,soffit,pilasters[i+1]-pilasters[i],.19,.24,x,4.0,7.22);
    if(!far) box(nightGroup,warmGlow,.40,.03,.16,x,4.08,8.6);
  }

  // Vintage triple-globe dark-grey courtyard street lamps (ref1 & ref6!)
  function courtyardLamp(parent,x,z,triple=true){
    round(parent,steel,.12,.55,x,.28,z);
    round(parent,steel,.07,4.2,x,2.45,z);
    const heads=triple?[[-.55,4.45,-.12],[0,4.78,.15],[.55,4.45,-.12]]:[[0,4.55,0]];
    for(const [dx,hy,dz] of heads){
      if(dx!==0) rail(parent,steel,vector(x,4.25,z),vector(x+dx,hy+.28,z+dz),.03,.03,true);
      round(parent,metal,.28,.12,x+dx,hy+.18,z+dz);
      round(parent,light,.14,.18,x+dx,hy+.02,z+dz);
      if(!far) round(nightGroup,lampOrb,.15,.19,x+dx,hy+.02,z+dz);
    }
    if(!far) hk.contact(parent,x,.028,z,1.1,1.1,.34);
  }

  // Lush Royal Palms + Tropical Border Planter along the South Public Square St Wall (ref1/ref2/ref6!)
  const palmPos=[],palmCol=[];
  const prnd=seeded(917);
  function addPalm(x,z,h){
    const topP=vector(x+(prnd()-.5)*.45,h,z+(prnd()-.5)*.45);
    rail(courtyard,palmBark,vector(x,.55,z),topP,.20,.20,true);
    if(!far) round(courtyard,leafMats[0],.23,1.25,topP.x,topP.y-.45,topP.z);
    const count=far?6:11;
    for(let i=0;i<count;i++){
      const a=i*Math.PI*2/count+prnd()*.35;
      const dir=vector(Math.cos(a),0,Math.sin(a)),acr=vector(Math.sin(a),0,-Math.cos(a));
      const len=2.3+prnd()*.75;
      const fPt=t=>topP.clone().addScaledVector(dir,len*t).addScaledVector(up,2.1*t-2.65*t*t);
      const segs=far?5:10;
      const ribC=new T.Color(0x637d3d);
      for(let k=1;k<=segs;k++){
        const t=k/(segs+1),bp=fPt(t),bk=fPt(t-.07);
        const bw=Math.pow(Math.sin(t*Math.PI),.68)*.58;
        for(const s of [-1,1]){
          const tip=bp.clone().addScaledVector(acr,bw*s).addScaledVector(dir,.28).addScaledVector(up,-.22);
          const mid=bp.clone().lerp(tip,.42);
          const c=new T.Color(prnd()<.5?0x4c6e34:0x60813d);
          for(const [pt,col] of [[bp,ribC],[mid,c],[tip,c],[bk,ribC]]){
            palmPos.push(...pt.toArray());palmCol.push(col.r,col.g,col.b);
          }
        }
      }
    }
  }
  // Tropical terraced planter bed with terracotta-mosaic kerb right below the giant billboard (ref1/ref6!)
  box(courtyard,planterTile,2.75,.52,13.6,39.4,.26,-1.6);
  box(courtyard,soilMat,2.35,.10,13.2,39.4,.50,-1.6);
  for(const [px,pz,ph] of [[39.3,-6.9,11.9],[39.5,-4.6,12.7],[39.4,-2.3,11.5]]) addPalm(px,pz,ph);
  if(!far){
    for(let z=-7.8;z<=4.6;z+=.85){
      const s=.55+prnd()*.32;
      brush(courtyard,leafMats[2],sprayA,38.45,.72,z,s*1.15,s*.78,s);
      brush(courtyard,leafMats[z>-3&&z<1?4:0],sprayB,39.85,.92+prnd()*.35,z,s*1.3,s*.95,s*1.1);
    }
    hk.contact(courtyard,39.4,.025,-1.6,4.0,15.0,.36);
  }
  courtyardLamp(courtyard,38.6,3.4,true);
  courtyardLamp(courtyard,38.8,-5.2,true);
  courtyardLamp(courtyard,34.5,14.5,true);
  courtyardLamp(courtyard,18.0,26.8,false);
  courtyardLamp(courtyard,-4.5,25.2,false);

  // Iconic Prosperous Garden (駿發花園) Courtyard Portal Archway & Spreading Shade Tree across plaza (ref0/ref6!)
  const arch=group("prosperous_garden_portal_arch",courtyard);
  arch.position.set(-19.5,0,24.8);
  arch.rotation.y=-.38;
  box(arch,archWhite,.85,5.2,.85,-6.2,2.6,0);
  box(arch,archWhite,.85,5.2,.85,-1.8,2.6,0);
  box(arch,archWhite,.85,5.2,.85,4.8,2.6,0);
  box(arch,archWhite,12.4,1.15,.95,-.7,4.95,0);
  if(!far){
    const pgSign=art(768,96,(ctx,w,h)=>{
      ctx.fillStyle="#e4e6e2";ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#2a3538";ctx.font="700 58px 'PingFang HK',sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.fillText("駿   發",w*.26,h*.52);
      ctx.fillStyle="#b82c2a";ctx.beginPath();ctx.arc(w*.50,h*.50,28,0,Math.PI*2);ctx.fill();
      ctx.fillStyle="#fff";ctx.font="bold 34px Arial";ctx.fillText("H",w*.50,h*.52);
      ctx.fillStyle="#2a3538";ctx.font="700 58px 'PingFang HK',sans-serif";ctx.fillText("花   園",w*.74,h*.52);
    });
    sign(arch,pgSign,10.6,.96,-.7,4.95,-.50,false).rotation.y=Math.PI;
    sign(arch,pgSign,10.6,.96,-.7,4.95,.50,false);
    // Estate metal swing gates beneath the archway (ref0)
    for(const gx of [-4.0,1.5]){
      box(arch,metal,3.4,.08,.06,gx,2.2,0);
      box(arch,metal,3.4,.08,.06,gx,.25,0);
      for(let b=-1.5;b<=1.5;b+=.30) box(arch,metal,.035,1.95,.04,gx+b,1.22,0);
    }
    hk.contact(arch,-.7,.025,0,13.5,2.4,.35);
  }
  // Curved sculptural estate emblem sign at the SW courtyard corner (ref6 left: 駿發花園 PROSPEROUS GARDEN)
  if(!far){
    const emb=group("prosperous_garden_corner_sign",courtyard);
    emb.position.set(34.5,0,21.5);
    emb.rotation.y=Math.PI*.36;
    round(emb,archWhite,2.95,.62,0,.31,0);
    round(emb,soilMat,2.70,.08,0,.64,0);
    box(emb,archWhite,4.9,2.1,.18,.65,1.65,-.42);
    box(emb,estateOrange,1.9,.34,.22,-1.55,1.25,0);
    box(emb,estateGreen,1.45,.32,.22,-1.40,1.90,0);
    box(emb,estateRed,1.75,.34,.22,-1.60,2.55,0);
    const cornerText=art(384,128,(ctx,w,h)=>{
      ctx.fillStyle="#e4e6e2";ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#242e30";ctx.font="700 44px 'PingFang HK',sans-serif";ctx.textAlign="center";
      ctx.fillText("駿 發 花 園",w/2,58);
      ctx.font="600 22px Arial,sans-serif";ctx.fillStyle="#455052";
      ctx.fillText("PROSPEROUS GARDEN",w/2,98);
    });
    sign(emb,cornerText,2.7,.92,1.22,1.68,-.31,false);
    for(let a=0;a<6;a++) brush(emb,leafMats[a%3],sprayA,Math.cos(a)*1.7,.95,Math.sin(a)*1.7,.8,.65,.8);
    hk.contact(emb,0,.025,0,6.6,6.6,.34);
  }
  // Big spreading courtyard shade trees beside the archway & street corner (ref0 & ref6!)
  function shadeTree(x,z,h){
    const topT=vector(x+.25,h*.52,z-.15);
    rail(courtyard,treeBark,vector(x,.05,z),topT,.22,.22,true);
    const br=far?4:9;
    for(let i=0;i<br;i++){
      const a=i*2.39996+prnd()*.2,rad=h*(.20+prnd()*.24);
      const end=topT.clone().add(vector(Math.cos(a)*rad,h*(.18+prnd()*.25),Math.sin(a)*rad));
      if(!far) rail(courtyard,treeBark,topT,end,.06,.06,true);
      const cl=far?2:5;
      for(let j=0;j<cl;j++){
        const p=end.clone().add(vector((prnd()-.5)*h*.24,(prnd()-.4)*h*.16,(prnd()-.5)*h*.24));
        const s=h*(.11+.06*prnd());
        brush(courtyard,leafMats[(i+j)%4],(i+j)%2?sprayA:sprayB,p.x,p.y,p.z,s*1.28,s*.78,s*1.16,
          new T.Quaternion().setFromAxisAngle(up,prnd()*Math.PI*2));
      }
    }
    if(!far) hk.contact(courtyard,x,.028,z,h*.65,h*.65,.32);
  }
  shadeTree(22.5,25.5,7.8);
  shadeTree(-5.5,26.8,7.6);
  shadeTree(-27.5,25.2,8.2);
  shadeTree(36.5,11.5,6.8);

  const palmGeo=new T.BufferGeometry();
  palmGeo.setAttribute("position",new T.Float32BufferAttribute(palmPos,3));
  palmGeo.setAttribute("color",new T.Float32BufferAttribute(palmCol,3));
  const palmIdx=[];
  for(let s=0;s<palmPos.length/3;s+=4) palmIdx.push(s,s+1,s+2,s,s+2,s+3);
  palmGeo.setIndex(palmIdx);palmGeo.computeVertexNormals();
  mesh(courtyard,palmGeo,frondMat);

  // ── 5. GROUND-FLOOR SHOPFRONTS, KUBRICK BOOKSHOP & CAFE, 7-ELEVEN & MCDONALD'S ──
  function shopfront(parent,min,max,z,{step=1.5,height=3.71,doors=null,glassMat=shopGlass}={}) {
    const bottom=.072,head=bottom+height,w=max-min,x=(min+max)/2,transom=head-.70;
    box(parent,steel,w,.14,.13,x,head,z);
    box(parent,teal,w,.096,.12,x,transom,z);
    box(parent,steel,w,.061,.13,x,bottom,z);
    const bays=Math.max(1,Math.round(w/(far?step*2:step)));
    for(let i=0;i<bays;i++){
      const split=min+i*w/bays,next=min+(i+1)*w/bays,middle=(split+next)/2;
      const openMullion=doors&&split>doors[0]+.02&&split<doors[1]-.02;
      if(openMullion) box(parent,steel,.092,head-transom,.12,split,(transom+head)/2,z);
      else box(parent,steel,.092,height,.12,split,(bottom+head)/2,z);
      mesh(parent,new T.PlaneGeometry(next-split-.096,.54),upperGlass,middle,transom+.33,z-.025);
      if(doors&&middle>=doors[0]&&middle<=doors[1]) continue;
      mesh(parent,new T.PlaneGeometry(next-split-.10,transom-bottom-.095),glassMat,middle,(bottom+transom)/2,z);
      box(parent,steel,next-split,.053,.096,middle,1.02,z+.008);
    }
    box(parent,steel,.09,height,.12,max,(bottom+head)/2,z);
  }
  const lettering=(text,color="#eee5c7",font="600 100px Arial",background=null)=>
    art(600,144,(ctx,w,h)=>{
      if(background){ctx.fillStyle=background;ctx.fillRect(0,0,w,h);}
      ctx.font=font;ctx.textBaseline="middle";ctx.textAlign="center";ctx.fillStyle=color;
      ctx.fillText(text,w/2,h/2,w*.95);
    });

  for(const [index,brand] of [[0,"north"],[1,"north"],[3,"south"],[4,"south"]]){
    const {face,width}=endWalls.get(index);
    const endShop=group(`${brand}_shopfront_return`,face);
    shopfront(endShop,-width/2+.14,width/2-.14,-.95,{step:1.5,height:3.55});
    box(endShop,inset,width,.44,.23,0,3.9,-.98);
    box(endShop,inset,width,3.82,.2,0,1.94,-2.8);
    box(endShop,soffit,width+1.4,.08,3.6,0,.041,-1.1);
    if(!far){
      for(let x=-width/2+.75;x<width/2-.6;x+=2.3){
        box(endShop,warm,.86,.05,.11,x,3.59,-1.75);
        box(endShop,darkWood,1.28,.11,.52,x,.95,-2.01);
        box(endShop,soffit,.08,.87,.077,x,.50,-2.01);
      }
    }
    if(brand==="north"){
      for(const [y,c] of [[3.95,0xa54735],[3.78,0xb78143],[3.61,0x306756]])
        box(endShop,solid(c),width-.23,.083,.033,0,y,-.83);
    }
  }

  const stockColors=[0x426776,0x7b583a,0xb68f50,0x765446,0xbdb6a3,0x63585f,0x49605a,0x976357].map(c=>solid(c));
  const booksRandom=seeded(208);
  function bookcase(parent,x,z,w,shelves,depth=.52,turn=0){
    const unit=group("bookcases",parent);
    unit.position.set(x,0,z);unit.rotation.y=turn;
    const h=.40+shelves*.35;
    box(unit,darkWood,w,h,.12,0,h/2,-depth/2);
    for(const xx of [-w/2,w/2]) box(unit,wood,.12,h,depth,xx,h/2,0);
    for(let level=0;level<=shelves;level++){
      const y=.31+level*.35;
      box(unit,wood,w,.048,depth,0,y,0);
      if(level===shelves||far) continue;
      for(let offset=-w/2+.15;offset<w/2-.15;){
        const spine=.045+booksRandom()*.09;
        const height=.16+booksRandom()*.155;
        const color=stockColors[Math.floor(booksRandom()*stockColors.length)];
        box(unit,color,spine,height,.17,offset,y+height/2+.027,depth/2-.109);
        offset+=spine+.024+booksRandom()*.05;
      }
    }
  }

  // Kubrick Bookshop & Cafe (ref7: reflective glass + horizontal band of director/author typography decals!)
  box(kubrick,hallFloor,16.05,.06,10.8,-12.2,.05,1.8);
  box(kubrick,inset,15.8,3.92,.28,-12.2,2,-3.57);
  box(kubrick,wood,.25,3.96,10.2,-20.1,2,1.64);
  box(kubrick,inset,.24,3.96,11.3,-4.20,2,1.65);
  shopfront(kubrick,-20.04,-4.25,7.15,{step:1.23,height:3.75,glassMat:kubrickGlass});
  if(!far){
    // Iconic horizontal band of white director & filmmaker names etched across Kubrick's glass window (ref7!)
    const decal=art(1024,96,(ctx,w,h)=>{
      ctx.fillStyle="rgba(242,244,238,.86)";
      ctx.font="600 22px Arial,sans-serif";
      ctx.fillText("kubrick.book.cafe.disc   Stanley Kubrick   Wong Kar-wai   Agnès Varda   Ken Loach   Hou Hsiao-hsien   Edward Yang",12,30);
      ctx.font="500 18px Arial,sans-serif";ctx.fillStyle="rgba(230,235,230,.72)";
      ctx.fillText("Yasujirō Ozu   Ingmar Bergman   Akira Kurosawa   François Truffaut   Ann Hui   Krzysztof Kieślowski   Wim Wenders",12,62);
    });
    sign(kubrick,decal,15.4,.62,-12.15,1.88,7.20);
    // Warm sidewalk wooden book display rack beside the pillar (ref7!)
    box(kubrick,wood,1.05,.72,.38,-13.6,.38,8.55);
    box(kubrick,darkWood,1.08,.06,.42,-13.6,.74,8.55);
    for(const x of [-18.1,-14.26,-10.39,-6.55]){
      bookcase(kubrick,x,-2.9,3.66,8);
      bookcase(kubrick,x,5.92,3.11,3);
      box(kubrick,warm,2.74,.05,.08,x,3.85,4.46);
      box(nightGroup,warmGlow,2.6,.05,.08,x,3.82,4.46);
    }
    for(const x of [-17.6,-13.8,-9.9]){
      box(kubrick,posterWood,2.16,.095,1.1,x,.784,2.42);
      for(const dx of [-.91,.91]) for(const dz of [-.38,.38]) box(kubrick,darkWood,.072,.69,.072,x+dx,.427,2.42+dz);
      box(kubrick,light,.54,.04,.085,x,3.62,2.42);
    }
    for(const x of [-17.7,-14.3,-10.7,-7.0]){
      const n=Math.round((x+18)/3.55);
      sign(kubrick,posterArt[n],.54,.76,x,1.00,6.67,false);
    }
  }
  sign(kubrick,lettering("kubrick","#ece4cc","600 98px Arial"),2.60,.625,-11.8,3.5,7.23);

  const seven=group("north_corner_shop",arcade);
  box(seven,inset,12.95,3.99,.32,-26.45,2,-.88);
  box(seven,inset,.23,4.1,8.01,-32.85,2,3.0);
  box(seven,solid(0x878881),12.4,.07,8.0,-26.45,.044,3.2);
  shopfront(seven,-31.28,-20.11,6.97,{step:1.32,height:3.64});
  box(seven,shade,11.17,.54,.165,-25.695,3.55,7.025);
  for(const [y,c] of [[3.75,0xa54735],[3.58,0xb78143],[3.41,0x306756]])
    box(seven,solid(c),11.12,.112,.031,-25.695,y,7.114);
  if(!far){
    for(const x of [-30.7,-27.6,-24.52,-21.44]){
      bookcase(seven,x,1.6,2.93,6);
      box(seven,light,2.7,.036,.105,x,3.92,3.4);
    }
  }

  const ticketWood=group("cinema_programme_wall",arcade);
  const woodColors=[0x977453,0xa1794e,0xb38b63,0x8f6a4e,0xa48665].map(c=>solid(c));
  const ticketRandom=seeded(84);
  box(ticketWood,darkWood,7.88,3.69,.37,8.04,1.93,7.13);
  if(!far){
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
  }

  const south=group("south_arcade_shops",arcade);
  box(south,inset,22.1,4,.23,23.16,2,-1.90);
  box(south,hallFloor,19.6,.052,9.1,21.8,.057,2.67);
  shopfront(south,11.99,32.05,7.10,{step:1.45,height:3.65});
  box(south,darkWood,.19,3.75,8.9,22.8,1.98,2.61);
  box(south,shade,9.15,.60,.15,27.44,3.53,7.157);
  sign(south,lettering("McDonald's","#f4f2ec","bold 85px Arial"),3.34,.689,27.9,3.50,7.249);
  const southEnd=endWalls.get(4).face.getObjectByName("south_shopfront_return");
  sign(southEnd,lettering("McDonald's","#f4f2ec","bold 88px Arial"),3.30,.62,0,3.92,-.80);
  if(!far){
    for(const [x,z] of [[15.4,3.7],[19.4,3.7],[26.5,3.9],[30.6,3.9]]){
      box(south,posterWood,2.16,.08,.83,x,.82,z);
      box(south,darkWood,.32,.76,.43,x,.43,z);
      box(south,light,1.1,.023,.082,x,3.72,z);
    }
    for(const x of [14.1,18.05,25.2,29.1,32.1]) caseWithPoster(south,x,1.68,6.51,Math.round(x),.48,.67);
  }

  // ── 6. 2026 FOYER INTERIOR: DUCTS, LIFT, TICKET KIOSKS, BCINEPHILE & COUNTER (ref3/ref5!) ──
  const entryX=-.17,entryZ=7.18;
  shopfront(foyer,-4.21,4.17,entryZ,{step:1.4,height:3.83,doors:[-1.417,1.377]});
  for(const [x,hinge] of [[-1.41,-.54],[1.27,.54]]){
    const door=group("open_glass_entry_door",foyer);
    door.position.set(x,.084,entryZ);
    door.rotation.y=hinge*1.43;
    box(door,steel,1.28,.071,.075,-hinge,0,0);
    box(door,steel,1.28,.071,.075,-hinge,2.93,0);
    box(door,steel,.067,2.96,.08,-hinge-.628,1.47,0);
    box(door,steel,.067,2.96,.08,-hinge+.628,1.47,0);
    mesh(door,new T.PlaneGeometry(1.17,2.84),shopGlass,-hinge,1.47,0);
    if(!far) rail(door,metal,vector(-hinge*1.74,.94,.078),vector(-hinge*1.74,1.43,.078),.024,.024,true);
  }
  const threshold=solid(0xb5ada0);
  box(foyer,threshold,5.9,.078,1.49,entryX,.037,6.79);
  box(foyer,hallFloor,8.25,.074,13.3,entryX,.031,.05);
  box(foyer,shade,.24,3.98,12.85,-4.25,2.04,.68);
  box(foyer,inset,.24,3.96,12.8,4.05,2.06,.45);
  box(foyer,steel,8.46,3.98,.30,-.05,2.06,-6.2);

  if(!far&&!atlas){
    // White rear wall + brushed stainless passenger lift (ref3 left!)
    box(foyer,solid(0xebe9e2,{roughness:.74}),4.2,3.85,.15,-1.74,1.98,-5.96);
    box(foyer,metal,1.52,2.52,.14,-.54,1.34,-5.83);
    box(foyer,steel,1.32,2.38,.08,-.54,1.34,-5.74);
    box(foyer,metal,.025,2.38,.09,-.54,1.34,-5.69);
    box(foyer,warm,1.04,.14,.07,-.54,2.69,-5.74);

    // Cantilevered dark-grey bcinephile hood + retail bookshop nook (ref3/ref5!)
    const niche=group("bcinephile_display",foyer);
    box(niche,solid(0x7d807e,{roughness:.64}),3.05,1.15,.95,-2.53,3.15,-3.65);
    sign(niche,lettering("bcinephile","#1b2022","700 94px Arial"),2.2,.50,-2.54,2.82,-3.14);
    bookcase(niche,-2.54,-3.85,2.82,6);
    for(const x of [-3.4,-2.53,-1.72]) box(niche,warm,.58,.035,.22,x,2.45,-3.35);

    // Round white columns with glowing LCD trailer screens & column posters (ref3/ref5!)
    const screenTex=art(256,144,(ctx,w,h)=>{
      const g=ctx.createLinearGradient(0,0,w,h);
      g.addColorStop(0,"#1c3f58");g.addColorStop(.5,"#784836");g.addColorStop(1,"#202b38");
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#f8dfab";ctx.font="bold 17px 'PingFang HK',sans-serif";ctx.textAlign="center";
      ctx.fillText("現正放映 · NOW SHOWING",w/2,h*.43);
      ctx.fillStyle="#ffffffcc";ctx.font="12px Arial";ctx.fillText("BROADWAY CINEMATHEQUE",w/2,h*.69);
    });
    for(const [x,z] of [[-.62,2.50],[.41,-2.4]]){
      round(foyer,glazedTile,.44,4.04,x,2.11,z);
      round(foyer,shade,.46,.14,x,.12,z);
      box(foyer,steel,.86,.52,.10,x,3.02,z+.46);
      sign(foyer,screenTex,.78,.44,x,3.02,z+.525,false);
      caseWithPoster(foyer,x,1.62,z+.44,3,.52,.74);
    }

    // Curved teal-tiled ticket & snack counter + warm vertical wooden ceiling fins (ref3/ref5!)
    const service=group("tiled_service_counter",foyer);
    service.position.set(2.88,0,-.5);
    service.rotation.y=-Math.PI/2;
    const counterSurface=solid(0x285658,{map:mosaicTile,roughness:.44});
    box(service,counterSurface,5.26,1.04,.74,0,.57,0);
    box(service,posterWood,5.42,.10,.92,0,1.13,.02);
    round(service,counterSurface,.37,1.03,2.63,.57,0);
    round(service,posterWood,.45,.10,2.63,1.13,.01);
    for(let i=0;i<26;i++){
      const c=woodColors[Math.floor(ticketRandom()*woodColors.length)];
      box(service,c,.095,1.48,.20,-2.60+i*.21,3.26,-.64);
    }
    for(let i=0;i<4;i++){
      const x=-2.08+i*1.21;
      box(service,steel,.96,.58,.12,x,2.33,-.59);
      sign(service,posterArt[i],.88,.50,x,2.33,-.518,false);
      box(service,wood,.92,.07,.36,x,1.86,-.48);
      for(let j=0;j<5;j++){
        const c=stockColors[(i+j)%stockColors.length];
        box(service,c,.11,.12+j*.02,.11,x-.33+j*.16,1.94+j*.01,-.34);
      }
    }
    for(const x of [-1.72,.36,1.75]){
      box(service,metal,.26,.35,.14,x,1.32,.22);
      box(service,upperGlass,.223,.27,.032,x,1.34,.305);
    }

    // Left lobby perforated white wall with glowing self-service ticket kiosks (ref5 right!)
    const kioskTex=art(180,280,(ctx,w,h)=>{
      ctx.fillStyle="#163554";ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#c92e36";ctx.fillRect(26,70,w-52,44);
      ctx.fillStyle="#e24a42";ctx.fillRect(26,130,w-52,44);
      ctx.fillStyle="#246c98";ctx.fillRect(26,190,w-52,44);
      ctx.fillStyle="#fff";ctx.font="bold 20px 'PingFang HK',sans-serif";ctx.textAlign="center";
      ctx.fillText("選擇電影",w/2,99);ctx.fillText("領取戲票",w/2,159);ctx.fillText("即將上映",w/2,219);
    });
    const lobbyWall=group("lobby_film_display",foyer);
    lobbyWall.position.set(-4.06,0,.22);
    lobbyWall.rotation.y=Math.PI/2;
    box(lobbyWall,glazedTile,4.6,3.4,.08,0,1.75,0);
    for(let i=0;i<4;i++) caseWithPoster(lobbyWall,-1.65+i*1.10,2.45,.045,i+2,.68,.92);
    for(const kx of [-.82,.62]){
      box(lobbyWall,steel,.76,1.18,.09,kx,1.12,.05);
      sign(lobbyWall,kioskTex,.64,1.02,kx,1.12,.105,false);
    }

    // Exposed industrial galvanized ceiling ducts & warm track spotlights (ref3!)
    for(const [x,j] of [[-3.55,0],[3.51,1]]){
      rail(foyer,metal,vector(x,3.67,6.38),vector(x,3.67,-5.52),.18,.18,true);
      for(let k=0;k<5;k++){
        const z=5.5-k*2.26;
        box(foyer,steel,7.8,.084,.075,0,3.85,z+j*.06);
        box(foyer,light,.30,.048,.09,x+(j===0?.31:-.31),3.62,z);
      }
    }
    for(const [x,z] of [[.03,-.75],[1.5,-3.35],[1.35,3.99]]){
      round(foyer,light,.14,.05,x,3.63,z);
      round(foyer,metal,.18,.10,x,3.70,z);
    }

    // Warm interior foyer & cinema night lighting rigs
    for(const [x,y,z,pow] of [[0,3.25,2.5,52],[0,3.25,-2.5,48],[2.2,3.1,-.5,46],[-2.5,2.75,-2.5,40]]){
      const pt=new T.PointLight(0xffebd0,pow,15,2);pt.position.set(x,y,z);foyerLights.add(pt);
    }
    // Night illumination: warm architectural floodlights on giant south billboard + courtyard & arcade glow (ref6!)
    for(const [x,y,z,pow,col,dist] of [
      [40.2,14.0,-1.5,280,0xffe0a4,28],[38.5,5.0,3.5,190,0xffd796,22],[38.5,5.0,-5.0,180,0xffd796,22],
      [-12,3.4,10.5,180,0xffe2b0,20],[0,3.4,10.5,210,0xffe6b8,22],[16,3.4,10.5,180,0xffe2b0,20],
      [28,3.4,10.5,180,0xffe2b0,20],[34.5,4.2,21.0,160,0xffdca0,20],[-18,5.0,24.5,160,0xffdca0,22]
    ]){
      const pt=new T.PointLight(col,pow,dist,2);pt.position.set(x,y,z);nightGroup.add(pt);
    }
  }

  for(const {parent,material,geometry,matrices} of batches.values()){
    const instances=new T.InstancedMesh(geometry,material,matrices.length);
    matrices.forEach((matrix,index)=>instances.setMatrixAt(index,matrix));
    instances.computeBoundingBox();instances.computeBoundingSphere();
    parent.add(instances);
  }
  hk.finish();
  if(!far&&!atlas){
    plaza.traverse(p=>{if(p.isMesh) p.castShadow=false;});
  }

  root.userData.setPreviewView=view=>{
    const isNight=view==="night";
    nightGroup.visible=isNight;
    foyerLights.visible=view==="foyer"||view==="entrance"||view==="kubrick"||isNight;
    hk.strength.value=isNight?.14:1;
    billboardMat.emissiveIntensity=isNight?.42:.14;
    upperGlass.emissiveIntensity=isNight?.55:.25;
    light.emissiveIntensity=isNight?1.85:.95;
    warm.emissiveIntensity=isNight?.95:.48;
  };
  root.userData.detailViews={
    plaza:{target:[1.5,7.4,7.5],theta:-.46,phi:1.47,span:27,frameWidth:80,mobile:{span:34,frameWidth:92}},
    corner:{target:[31.5,6.8,1.5],theta:1.05,phi:1.58,distance:32.5,fieldOfView:50,mobile:{distance:41,fieldOfView:54}},
    kubrick:{target:[-11.8,3.2,8.4],theta:-.26,phi:1.61,distance:14.8,fieldOfView:50,mobile:{distance:19,fieldOfView:54}},
    entrance:{target:[-1.8,3.1,7.5],theta:-.20,phi:1.62,distance:16.8,fieldOfView:52,mobile:{distance:21.5,fieldOfView:56}},
    foyer:{target:[.25,1.88,-1.75],theta:.20,phi:1.59,distance:6.95,fieldOfView:66,lightScale:[.72,.64,.74],mobile:{distance:7.8,fieldOfView:70}},
    orbit:{target:[4.0,7.2,8.5],theta:.42,phi:1.06,span:46,frameWidth:96,mobile:{span:56,frameWidth:108}},
    roof:{target:[1.5,14.2,2.0],theta:.32,phi:.64,span:56,frameWidth:88,mobile:{span:66,frameWidth:102}},
    night:{target:[21.0,6.8,7.0],theta:.90,phi:1.52,distance:44.5,fieldOfView:48,exposure:1.15,lightScale:[.18,.12,.22],mobile:{distance:56,fieldOfView:52}}
  };
  return root;
};
