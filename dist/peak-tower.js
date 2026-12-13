/* The Peak Tower. Local metres follow OSM 143716612; +x points toward the
 * downhill tram approach and +z toward the plaza. The terrain grid is sampled
 * from Esri WorldElevation3D at 5 m intervals, relative to the upper station. */
const peakTowerElevation = [
  [1.9, -1.1, -7, -13.2, -18.8, -21, -21.6, -27.6, -30.1, -32.9, -35.7, -38.6, -41.1, -44.4, -48, -50.9, -53.6, -54.4, -54.5, -53.6, -53.4, -53.1, -53.6, -54.8, -55.3, -57.9, -59.6, -60.1, -59.2, -58.9, -59.9, -60.3, -60.4, -59.3, -58.3, -57.3],
  [-1, -4.6, -9, -14.3, -20.6, -20.9, -24.8, -28.8, -31.5, -34.1, -36.6, -39.3, -42, -45, -48.2, -50.5, -51.6, -52.1, -51.5, -50.4, -49.8, -49.4, -50, -51, -53.5, -54.3, -56.2, -57.2, -56.4, -55.4, -55.4, -55.1, -54.8, -54.3, -53.9, -52.9],
  [-4.3, -7.3, -11.1, -15.3, -19.7, -21.9, -26.5, -29.9, -32.3, -34.4, -37.1, -40, -42.4, -44.6, -46.2, -48.1, -49.1, -49.1, -48.4, -47.5, -46.4, -46.4, -46.8, -47.6, -50.5, -52.9, -52.9, -53.5, -53.2, -52.1, -50.9, -49.9, -49.3, -49.6, -49.9, -49.2],
  [-6.2, -9.7, -13.5, -16.7, -20.5, -24, -27.5, -30.2, -33.1, -34.8, -36.8, -39.4, -41.1, -42.2, -43.9, -45.3, -46, -45.4, -45.4, -44.8, -43.4, -43.2, -43.8, -44.9, -47.3, -50.5, -51.8, -51.2, -50.8, -50, -49, -48.1, -47.6, -47.1, -46.9, -46.4],
  [-6.2, -11, -13.8, -14.7, -20.7, -23.7, -26.4, -29.4, -31.1, -32.8, -35.2, -37.6, -39.2, -40.4, -41.4, -42.5, -42.3, -41.9, -41.9, -41.7, -40.5, -40.3, -41, -42.1, -44.2, -47.9, -49.2, -49.3, -48.7, -46.7, -44.4, -42.8, -42.7, -42.9, -43.3, -43.9],
  [-4.6, -8.8, -13.1, -14.4, -18.7, -23.3, -23.8, -28.1, -30.3, -31.8, -33.9, -35.3, -36.8, -38, -38.4, -37.9, -36.8, -37.9, -38, -38.4, -37.3, -37.3, -38.2, -39.8, -41.9, -45, -45.6, -46.4, -44.8, -42.6, -40.4, -38.8, -38.2, -38.4, -39.3, -40.5],
  [-1.5, -5.1, -9.2, -12.9, -16.5, -21.6, -23.4, -25.2, -28.5, -30.3, -31.4, -32.9, -34.1, -34.7, -35.3, -34.3, -32.2, -33, -34.3, -34.8, -34.1, -34.1, -35.1, -36.8, -39.7, -41.5, -42.3, -42.7, -41.1, -38.6, -36, -35.6, -35.8, -36.2, -37, -38.1],
  [0.6, -2.2, -5.6, -11.4, -15.7, -19.1, -23, -23.4, -26.7, -27.6, -28.5, -29, -30.3, -31.2, -32, -30.6, -28.5, -28.6, -29.9, -30.6, -30.3, -30.8, -32.2, -34.4, -37.2, -38, -38.7, -39.2, -38, -36, -34.7, -34.8, -33.7, -33.4, -34, -37.1],
  [0.8, -2, -6.5, -10.9, -15.2, -17.4, -21.4, -23.4, -23.7, -24.2, -24.6, -24.8, -25.1, -27.4, -28.2, -27.1, -25.4, -25.8, -26.5, -27.3, -28, -28.6, -29.7, -31.7, -33.3, -34.6, -35.5, -35.9, -34.6, -34, -34, -33.7, -33.4, -33.1, -33.2, -33.9],
  [0.6, -2.8, -7.6, -10.4, -13.7, -17.2, -18.2, -22, -21.3, -20.5, -20.8, -21.6, -22.5, -23.3, -24.1, -24.1, -23.1, -22.9, -23.4, -23.7, -24.6, -25.8, -27.8, -29.6, -30.5, -31.2, -32.3, -32.5, -32.9, -32.5, -32.6, -32.3, -33.2, -33.3, -33.3, -33.1],
  [0, -3.7, -7.4, -9, -11.3, -15.3, -17.6, -18.4, -18.3, -18.1, -18.7, -18.9, -18.9, -19.7, -21.1, -19.8, -18.9, -19.2, -19.6, -20.2, -21.2, -22.3, -23.4, -25.2, -27.4, -29.6, -30.4, -30.8, -29.3, -27.7, -28.2, -28.6, -32, -33.4, -33.4, -33.2],
  [0, -2.9, -2.8, -7.1, -7.1, -12.4, -13.3, -15.3, -17.1, -18, -17.7, -17.7, -17.8, -18.1, -18.1, -18, -18, -18, -17.8, -17.1, -17.6, -18.8, -20.2, -21.4, -23.3, -25.4, -27.1, -26.3, -25.3, -23.5, -22.1, -23.4, -26.9, -29.5, -32.5, -33.4],
  [0.9, 0.3, 0.4, 0.8, 0.9, -2.7, -7.5, -11.7, -13.4, -15.9, -17.7, -18.9, -17.8, -17, -15.9, -15.2, -15.1, -15.3, -15.5, -15, -14.3, -15.3, -16.3, -17.6, -19.6, -22.1, -23.7, -22.7, -21.1, -19.1, -18.1, -18.7, -21.9, -24.1, -26.9, -30.6],
  [2.2, 1.2, 0.7, 0.8, 0.8, -0.3, -4.5, -8.1, -9.6, -11.8, -13.5, -14.2, -13.4, -12.5, -11.4, -10.8, -10.6, -10.8, -11.2, -11.6, -10.8, -11.7, -12.9, -14.5, -16.2, -18.2, -20.2, -18.6, -16.9, -14.8, -14.1, -14.7, -16.4, -19.8, -22.9, -25.3],
  [1.4, 1, 0.5, 0.4, 0.6, 0.6, -1.5, -4.4, -5.7, -7.3, -8.8, -9, -8.4, -7.6, -6.9, -6.4, -6.2, -6.4, -6.8, -7.4, -8.3, -9.2, -10.4, -12.1, -13.3, -14.6, -16.4, -15, -12.7, -11.3, -11.6, -12.6, -13.8, -16.1, -18.9, -21],
  [-0.1, 0, 0, 0.1, 0.3, 0.4, 0.7, -0.6, -1.7, -2.8, -3.7, -3.8, -3.4, -2.8, -2.3, -1.9, -1.9, -1.8, -2.5, -4.2, -6.3, -7.4, -8.3, -9.7, -10.2, -11.7, -12, -11.3, -9.8, -10.3, -11.3, -12.6, -13.8, -15.1, -16.4, -17.8],
  [0.2, 0, 0, 0, 0.1, 0.2, 1, 1.6, 1.5, 1.3, 1.1, 1, 1.3, 1.7, 1.9, 2.2, 2.1, 2.1, 0.7, -1.6, -2.8, -3.5, -4.9, -7.1, -7.7, -8.9, -9.3, -8.7, -7.7, -8.5, -9.6, -11.1, -12.6, -14.3, -15.7, -16.9],
  [0.4, 0.2, 0, -0.1, 0.1, 0.4, 0.7, 1, 1.3, 1.5, 1.7, 2, 2.2, 2.4, 2.4, 2.6, 2.6, 2.8, 2.8, 2.5, 2.1, 1.4, -0.5, -2.4, -4.6, -5.6, -5.8, -4.3, -3, -2.3, -2.9, -4.3, -5.2, -7.1, -8.8, -10.1],
  [0.2, 0.2, -0.1, -0.1, 0.1, 0.3, 0.7, 0.9, 1.2, 1.5, 1.7, 2, 2.2, 2.4, 2.8, 3, 3.1, 3.2, 3.2, 3.3, 3.3, 3.5, 3.5, 2.4, 1.3, -1.7, -2.5, 0.3, 3.5, 3, 1.6, -0.3, -2.1, -3.9, -5.6, -6.7],
  [0.2, 0.1, -0.2, -0.2, 0.2, 0.6, 1.5, 1.8, 1.9, 2, 2.1, 2.3, 2.5, 2.7, 6.1, 9.9, 11.9, 12.9, 11.4, 10, 7.5, 4.4, 5.4, 6.8, 5.6, 3.7, 2.4, 4.8, 4.9, 5.3, 4.8, 2.8, 0.6, -1.5, -2.7, -4],
  [0.1, 0, -0.2, -0.3, 0.8, 1.9, 2, 2.2, 2.2, 2.2, 2.8, 3.1, 2.8, 2.9, 15, 17.8, 17.8, 17.9, 17.9, 17.9, 17.7, 15.8, 13.8, 13.2, 12.1, 8.2, 6.6, 7.1, 7.6, 7.5, 6.3, 5.6, 4.5, 2.3, 0, -1.9],
  [0, -0.2, -0.4, -0.4, 1, 2, 2.1, 2.2, 2.2, 2.4, 3.1, 3.2, 3.1, 3.1, 10, 17.9, 17.8, 17.8, 17.8, 17.8, 17.8, 17.1, 17.4, 19.4, 17.5, 16.1, 14, 13.1, 13.5, 12.5, 9.7, 8.1, 6.3, 5.8, 4.2, 0.9],
  [-0.2, -0.3, -0.4, -0.5, 1.1, 2.2, 2.1, 2.2, 2.4, 3, 3.2, 3.3, 3.3, 3.3, 8.7, 18, 17.9, 17.9, 17.8, 17.8, 17.9, 17.9, 22.9, 24.6, 23.9, 22.2, 20.6, 18.9, 17.7, 15.8, 13.9, 12.5, 10, 7.4, 6.1, 3.7],
  [-0.4, -0.4, -0.4, -0.4, 1.4, 2.6, 2.4, 2.5, 3, 3.1, 3.1, 3.1, 3.3, 3.3, 7.6, 18, 18, 17.9, 17.9, 18.2, 18.6, 22.3, 25.8, 25.9, 25.8, 25.3, 24.4, 23.4, 22, 19.5, 17.3, 15, 13, 10.1, 6.7, 5.4]
];

window.buildPeakTower = function buildPeakTower(detail) {
  const T=window.THREE, root=new T.Group(), map=detail==="map";
  const hk=window.makeHKFinishes(root,detail),{atlas}=hk;
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const {lerp,clamp,smoothstep}=T.MathUtils, PI=Math.PI;
  const cube=new T.BoxGeometry(1,1,1), post=new T.CylinderGeometry(1,1,1,8);
  const leaf=new T.IcosahedronGeometry(1,1), brush=new T.IcosahedronGeometry(1,0);
  const shim=new T.Object3D(), up=v(0,1,0), batches=new Map();
  let seed=24680;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  function group(name,parent=root) {
    const result=new T.Group();
    result.name=name;parent.add(result);
    return result;
  }
  const shell=group("peak_curved_aluminium_wok");
  const crown=group("peak_three_sky_terrace_decks");
  const body=group("peak_concrete_pylons_and_atrium");
  const pod=group("peak_podium_and_portal");
  const plaza=group("peak_public_plaza");
  const setting=group("peak_wooded_ridge");
  const rail=group("peak_tram_approach");
  const train=group("peak_sixth_generation_tram",rail);
  const inspection=group("peak_inspection_detail");
  const within=group("peak_atrium_internal_light");
  const night=group("peak_night_lighting");

  const mat=(color,roughness=.76,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});
  function texture(w,h,paint) {
    const c=document.createElement("canvas");
    c.width=w;c.height=h;paint(c.getContext("2d"),w,h);
    const map=new T.CanvasTexture(c);
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    return map;
  }
  function finish(base,chip,tints,layout) {
    const map=texture(256,256,(ctx,w,h)=>{
      ctx.fillStyle=base;ctx.fillRect(0,0,w,h);
      if(layout){
        const [pitchX,pitchY,joint]=layout;
        for(let y=0;y<h;y+=pitchY) for(let x=-pitchX;x<w;x+=pitchX){
          const x0=x+(Math.floor(y/pitchY)%2)*pitchX*.5;
          ctx.fillStyle=tints[Math.floor(rand()*tints.length)];
          ctx.fillRect(x0,y,pitchX-1.2,pitchY-1.1);
          ctx.fillStyle=joint;ctx.fillRect(x0,y+.3,pitchX-.7,.55);
        }
      }
      for(let i=0;i<5200;i++){
        ctx.fillStyle=chip[i%chip.length];
        ctx.fillRect(rand()*w,rand()*h,.55+rand()*(layout?2:13),.38+rand()*.77);
      }
    });
    map.wrapS=map.wrapT=T.RepeatWrapping;
    return map;
  }

  const silver=mat(0xffffff,.62,{map:finish("#aeb3b4",["#f0ece437","#43545d24","#d9dfe535"])});
  const silverDark=mat("#879196",.72), cap=mat("#d3d7d9",.54), joint=mat("#5b6469",.74);
  const stone=mat(0xffffff,.86,{map:finish("#c5c3b5",["#514f4b26","#f7ebd63b","#92877b27"],
    ["#c0bdb0","#c9c5b7","#c5c2b5","#bfbbae"],[32,32,"#706d6130"])});
  const concrete=mat("#b3b1a5",.85), darkConcrete=mat("#77776e",.93), white=mat("#e3ddd0",.8);
  const pavement=mat(0xffffff,.88,{map:finish("#9f9990",["#fcf0dd29","#655b5123","#847a7229"],
    ["#bab4a6","#c6c0b4","#aca99f","#b8ad9f"],[64,32,"#e9e4dd67"])});
  const deck=mat(0xffffff,.84,{map:finish("#aaa395",["#f8ebd82d","#4a453239"],
    ["#b5afa2","#c3b9a9","#b3a391","#b9b3a5","#a6a497"],[64,64,"#ebe4cd50"])});
  const retaining=mat(0xffffff,.87,{map:finish("#8d7869",["#442e2845","#dfc6a63e"],
    ["#8f7c6a","#7f7161","#a18c76","#9b8976"],[64,24,"#d6ba927a"])});
  const asphalt=mat(0xffffff,.91,{map:finish("#777974",["#cbd0c438","#323b3526","#9e9e9239"])});
  const steel=mat("#626f74",.4,{metalness:.37}), brightSteel=mat("#bbc6c9",.41,{metalness:.23});
  const charcoal=mat("#343c40",.8), black=mat("#242a28",.76), red=mat("#983a30",.66);
  const timber=mat("#68534a",.77), soil=mat("#675c42",.94);
  const shadowGlass=mat("#30464d",.47), teal=mat("#5b797f",.45), blue=mat("#708a91",.4);
  const windowTint=mat(0xffffff,.38,{vertexColors:true,map:finish("#a0b1b3",["#d6e1e243","#566e7c2e"])});
  const windowColors=["#526970","#587780","#63848a","#799197","#6d8689","#466772"].map(c=>new T.Color(c));
  const glass=mat("#809fa5",.27,{opacity:.32,transparent:true,depthWrite:false,side:T.DoubleSide});
  const guardGlass=mat("#b1c5cc",.34,{opacity:.31,transparent:true,depthWrite:false,side:T.DoubleSide});
  const tramPaint=mat("#21493f",.51), tramShade=mat("#18372f",.57), cream=mat("#d4c899",.65);
  const seat=mat("#6b6253",.82), lamp=mat("#f6e5b9",.61,{emissive:"#f2c57b",emissiveIntensity:1.25});
  const interiorWall=mat("#b8a99a",.81), ballast=mat("#8c8577",.86);
  const green=["#314b30","#435f39","#526b3f","#627748","#405538","#596b45","#6b8051"].map(c=>mat(c,.96));
  const bark=mat("#655c49",.98);

  function instance(p,g,m,x,y,z,w,h,d,orientation) {
    const key=p.uuid+g.uuid+m.uuid;
    if(!batches.has(key))batches.set(key,{p,g,m,poses:[]});
    shim.position.set(x,y,z);shim.scale.set(w,h,d);
    if(typeof orientation==="number")shim.rotation.set(0,orientation,0);
    else if(orientation)shim.quaternion.copy(orientation);
    else shim.rotation.set(0,0,0);
    shim.updateMatrix();batches.get(key).poses.push(shim.matrix.clone());
  }
  const box=(p,m,x,y,z,w,h,d,angle)=>instance(p,cube,m,x,y,z,w,h,d,angle);
  function beam(p,m,a,b,r,d=r,g=post) {
    const axis=b.clone().sub(a),len=axis.length();
    if(len<.0001)return;
    const center=a.clone().addScaledVector(axis,.5);
    const q=new T.Quaternion().setFromUnitVectors(up,axis.normalize());
    instance(p,g,m,center.x,center.y,center.z,r,len,d,q);
  }
  function mesh(p,m,xyz,indices,uv,colors) {
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
    if(uv)g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    if(colors)g.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    g.setIndex(indices);g.computeVertexNormals();
    const object=new T.Mesh(g,m);
    object.castShadow=!map&&!m.transparent;object.receiveShadow=!map;
    p.add(object);return object;
  }
  const panels=new Map();
  function quad(p,m,a,b,c,d,uvScale=1,color=null) {
    const key=p.uuid+m.uuid;
    if(!panels.has(key))panels.set(key,{p,m,xyz:[],ix:[],uv:[],colors:color?[]:null});
    const batch=panels.get(key),start=batch.xyz.length/3;
    for(const t of [a,b,c,d]){
      batch.xyz.push(t.x,t.y,t.z);
      if(color)batch.colors.push(color.r,color.g,color.b);
    }
    batch.ix.push(start,start+1,start+2,start,start+2,start+3);
    const surfaceWidth=Math.max(a.distanceTo(b),.01)/uvScale;
    const surfaceHeight=Math.max(a.distanceTo(d),.01)/uvScale;
    batch.uv.push(0,0,surfaceWidth,0,surfaceWidth,surfaceHeight,0,surfaceHeight);
  }
  function floor(p,m,x,z,w,d,y,scale) {
    quad(p,m,v(x-w/2,y,z+d/2),v(x+w/2,y,z+d/2),v(x+w/2,y,z-d/2),v(x-w/2,y,z-d/2),scale);
  }
  function sign(p,text,x,y,z,w,h,rot=0,foreground="#f8f5ea",background=null) {
    if(map)return;
    const m=new T.MeshBasicMaterial({transparent:!background,depthWrite:!!background,
      map:texture(768,124,(ctx)=>{
        if(background){ctx.fillStyle=background;ctx.fillRect(0,0,768,124);}
        ctx.font="600 78px Arial, sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
        ctx.fillStyle=foreground;ctx.fillText(text,384,64,732);
      })});
    const o=new T.Mesh(new T.PlaneGeometry(w,h),m);
    o.rotation.y=rot;o.position.set(x,y,z);p.add(o);
  }

  // The bowl flares on its long east–west axis. The two long faces are
  // different: full-height braced restaurant glazing to the harbour and a
  // horizontal screened facade toward the entrance plaza.
  const half=34.42,width=14.25;
  function belly(x,z) {
    const a=Math.abs(x)/half,b=Math.abs(z)/width;
    return 19.45+13.12*Math.pow(a,2.81)+1.45*b*b*(1-.63*a);
  }
  function upper(x) {
    const a=Math.abs(x);
    if(a>32.82)return lerp(32.68,33.28,(a-32.82)/(half-32.82));
    if(a>29.9)return 32.68;
    return 32.32;
  }
  const at=(x,z)=>v(x,belly(x,z),z);
  const xSeg=map?32:58,zSeg=map?8:19;
  const tint=new T.Color(),skin=silver.clone();
  hk.glass("sky",windowTint,.58,34,1.2);
  hk.glass("recess",shadowGlass,.43,34,1.2);
  hk.glass("doors",glass,.45,34,1.8);
  hk.glass("roof",teal,.47,34,1.6);
  for(const m of [skin,brightSteel,cap,silverDark])hk.satin(m,.47);
  hk.masonry(concrete,2.44,1.22,1);
  hk.masonry(stone,1.24,.61,2);
  skin.vertexColors=true;skin.side=T.DoubleSide;
  silverDark.side=T.DoubleSide;cap.side=T.DoubleSide;
  for(let i=0;i<xSeg;i++){
    const a=lerp(-half,half,i/xSeg),b=lerp(-half,half,(i+1)/xSeg);
    for(let j=0;j<zSeg;j++){
      const z0=lerp(-width,width,j/zSeg),z1=lerp(-width,width,(j+1)/zSeg);
      const endGlass=(i>2&&i<Math.ceil(.14*xSeg)&&j>=zSeg*.23&&j<zSeg*.76)||
        (i>=Math.floor(xSeg*.855)&&i<xSeg-2&&j>=zSeg*.23&&j<zSeg*.76);
      tint.setScalar(.85+rand()*.15);
      if(endGlass){
        quad(shell,shadowGlass,at(a,z0),at(b,z0),at(b,z1),at(a,z1));
        beam(shell,steel,at(a,z0),at(a,z1),.048,.039,cube);
        if(!map)beam(shell,steel,at(a,z0),at(b,z0),.038,.043,cube);
      }else{
        quad(shell,skin,at(a,z0),at(b,z0),at(b,z1),at(a,z1),5.5,tint);
      }
      if(!map&&!endGlass){
        const inner=z0+Math.min(.024,(z1-z0)*.25);
        const edge=at(a,z0),next=at(b,z0);
        quad(inspection,silverDark,edge.clone().add(v(0,-.016,0)),next.clone().add(v(0,-.016,0)),
          at(b,inner).add(v(0,-.017,0)),at(a,inner).add(v(0,-.017,0)));
      }
    }
    if(!map)beam(inspection,silverDark,at(a,-width).add(v(0,-.013,0)),at(a,width).add(v(0,-.013,0)),.016,.024,cube);
  }
  for(const s of [-1,1]){
    const z=s*width;
    const line=(x,y,offset=0)=>v(x,y,z+s*offset);
    const cut=(x)=>belly(x,z)+.96;
    const frontTop=(x)=>upper(x)-.75;
    for(let i=0;i<xSeg;i++){
      const a=lerp(-half,half,i/xSeg),b=lerp(-half,half,(i+1)/xSeg);
      const bottomA=belly(a,z),bottomB=belly(b,z), yA=upper(a),yB=upper(b);
      if(!map){
        beam(inspection,brightSteel,line(a,yA,.025),line(b,yB,.025),.059,.119,cube);
        beam(inspection,joint,line(a,bottomA,.02),line(b,bottomB,.02),.062,.11,cube);
        beam(inspection,brightSteel,line(a,bottomA+.06,.053),line(b,bottomB+.06,.053),.034,.13,cube);
        if(!atlas)beam(night,lamp,line(a,bottomA+.1,.054),line(b,bottomB+.1,.054),.027,.085,cube);
      }
      const wing=Math.abs((a+b)*.5)>(s===1?21.2:27.1);
      tint.setScalar(.89+rand()*.11);
      if(wing){
        quad(shell,skin,line(a,bottomA),line(b,bottomB),line(b,yB),line(a,yA),4,tint);
        if(!map){
          for(const f of [.34,.66])beam(inspection,silverDark,line(a,lerp(bottomA,yA,f),.008),
            line(b,lerp(bottomB,yB,f),.008),.016,.032,cube);
          beam(inspection,silverDark,line(a,bottomA,.009),line(a,yA,.009),.017,.032,cube);
        }
        continue;
      }
      quad(shell,cap,line(a,bottomA),line(b,bottomB),line(b,cut(b)),line(a,cut(a)));
      quad(shell,cap,line(a,frontTop(a)),line(b,frontTop(b)),line(b,yB),line(a,yA));
      const a0=line(a,cut(a),-.23),b0=line(b,cut(b),-.23),a1=line(a,frontTop(a),-.23),b1=line(b,frontTop(b),-.23);
      if(s===1){
        const louver=(i%3?shadowGlass:charcoal);
        quad(shell,louver,a0,b0,b1,a1);
        for(let y=23.22;y<32;y+=1.39){
          const lo=Math.max(y,cut(a)),hi=Math.max(y,cut(b));
          if(lo+ .07<frontTop(a)&&hi+.07<frontTop(b)){
            beam(shell,cap,line(a,lo,-.012),line(b,hi,-.012),.12,.27,cube);
            if(!map)beam(inspection,steel,line(a,lo+.19,-.075),line(b,hi+.19,-.075),.052,.09,cube);
          }
        }
        if(i%2===0||!map)beam(shell,brightSteel,a0,a1,.057,.09,cube);
      }else{
        // Dark reveals and sloped structural mullions remain readable behind the clear glass.
        const levels=[6.3,4.79,2.65,0];
        for(let j=0;j<levels.length;j++){
          const p0=j===0?a0.y:Math.max(a0.y,a1.y-levels[j-1]);
          const q0=j===0?b0.y:Math.max(b0.y,b1.y-levels[j-1]);
          const p1=Math.max(a0.y,a1.y-levels[j]);
          const q1=Math.max(b0.y,b1.y-levels[j]);
          if(p1-p0<.016&&q1-q0<.016)continue;
          const wColor=windowColors[(i*3+j*2)%windowColors.length];
          quad(shell,windowTint,line(b,q0,-.23),line(a,p0,-.23),line(a,p1,-.23),line(b,q1,-.23),3.4,wColor);
          if(!map&&i%2===0)box(night,lamp,(a+b)*.5,Math.max(p0,q0)+.17,z+.237,Math.max(.21,b-a-.22),.094,.068);
        }
        for(let y=23.9;y<32;y+=2.17){
          if(y<Math.max(cut(a),cut(b))||y>frontTop(a))continue;
          beam(shell,steel,line(a,y,-.101),line(b,y,-.101),.066,.11,cube);
        }
        beam(shell,steel,a0,a1,.063,.096,cube);
      }
    }
    for(const x of (s===1?[-21.25,21.25]:[-27.05,-17.78,-7.57,6.75,17.14,27.05])){
      const a=line(x-.7,cut(x),.02),b=line(x+.35,frontTop(x)+.35,.021);
      beam(shell,cap,a,b,.39,.34,cube);
      if(s===-1&&Math.abs(x)<26){
        const cross=x+(x<0?5.2:-5.2);
        beam(shell,cap,line(x,cut(x),.013),line(cross,frontTop(cross),.013),.238,.244,cube);
      }
    }
  }
  for(const s of [-1,1]){
    const x=s*half;
    quad(shell,cap,v(x,belly(x,-width),-width),v(x,belly(x,width),width),v(x,upper(x),width),v(x,upper(x),-width));
  }

  function railing(p,a,b,glazing=true,pitch=1.65) {
    const length=a.distanceTo(b),count=Math.max(1,Math.ceil(length/pitch)),h=1.18;
    for(let i=0;i<count;i++){
      const l=a.clone().lerp(b,i/count),r=a.clone().lerp(b,(i+1)/count);
      const lo=l.clone().add(v(0,.1,0)),hi=r.clone().add(v(0,.1,0));
      const ltop=l.clone().add(v(0,h,0)),rtop=r.clone().add(v(0,h,0));
      if(glazing&&!map)quad(p,guardGlass,lo,hi,rtop,ltop);
      beam(p,brightSteel,ltop,rtop,.045,.064,cube);
      beam(p,steel,l,ltop,.048);
      if(!glazing)beam(p,steel,l.clone().add(v(0,.58,0)),r.clone().add(v(0,.58,0)),.031,.041,cube);
    }
    beam(p,steel,b,b.clone().add(v(0,h,0)),.048);
  }
  function stairs(p,m,x,z,start,w,rise,run,steps,direction=1) {
    for(let i=0;i<steps;i++){
      const y=start+rise*(i+1)/steps;
      box(p,m,x,y-.13,z+direction*run*(i+.5)/steps,w,.26,run/steps+.036);
    }
  }

  // The viewing-terrace plan places both raised decks along the north
  // half, wrapping the east and west ends of a lower horseshoe walkway.
  // The south band contains roof plant and the second stair exit.
  const lowerY=30.78, upperY=32.02;
  box(crown,silverDark,0,lowerY-.17,0,64.2,.31,26.22);
  floor(crown,deck,0,0,64.18,26.20,lowerY,3.2);
  const sideDeck=[[-28.70,-7.16],[-14.35,-7.16],[-14.35,-3.61],[-9.34,-3.61],
    [-9.34,-5.64],[-5.72,-5.64],[-5.72,.97],[-26.46,.97],[-26.46,7.78],[-28.7,7.78]];
  for(const s of [-1,1]){
    const profile=sideDeck.map(([x,z])=>[-s*x,z]);
    planar(crown,deck,profile,upperY,2.72);
    for(let i=0;i<profile.length;i++){
      const [x,z]=profile[i],[a,b]=profile[(i+1)%profile.length];
      const l=v(x,upperY,z),r=v(a,upperY,b);
      quad(crown,cap,l,r,r.clone().add(v(0,-1.24,0)),l.clone().add(v(0,-1.24,0)));
      quad(crown,cap,r,l,l.clone().add(v(0,-1.24,0)),r.clone().add(v(0,-1.24,0)));
      if(i!==2&&i!==3)railing(crown,l,r,true,map?3.1:1.72);
    }
    stairs(crown,concrete,s*11.83,-7.46,lowerY,3.57,1.20,3.85,8);
    stairs(crown,concrete,s*27.56,10.12,lowerY,2.11,1.20,2.40,8,-1);
    for(const z of [-13.05,13.05]){
      box(crown,cap,s*16.01,lowerY+.09,z,32.09,.20,.30);
      railing(crown,v(0,lowerY+.113,z),v(s*32.06,lowerY+.113,z),true,map?3.4:1.82);
    }
    box(crown,cap,s*32.06,lowerY+.083,0,.221,.18,26.20);
    railing(crown,v(s*32.06,lowerY+.113,-13.05),v(s*32.06,lowerY+.113,13.05),true,map?3.4:1.79);
    for(const x of [s*18.4,s*23.94]){
      box(crown,steel,x,upperY+.151,-5.87,1.77,.308,.44);
      box(crown,timber,x,upperY+.345,-5.87,1.85,.085,.47);
    }
  }
  box(crown,teal,.47,31.86,-5.74,8.40,2.13,12.47);
  box(crown,blue,.47,32.99,-5.74,8.65,.15,12.65);
  for(let i=0;i<10;i++)box(crown,brightSteel,.47,33.081,-12.04+i*12.60/9,8.6,.047,.049);
  for(let i=0;i<6;i++)box(crown,brightSteel,-3.8+i*8.51/5,33.087,-5.74,.049,.054,12.58);
  sign(crown,"SKY TERRACE 428",.47,32.45,.525,7.4,.61,0,"#f5f4e6","#35484b");
  box(crown,concrete,.7,31.66,6.36,9.68,1.69,8.53);
  box(crown,white,.7,32.546,6.36,9.89,.19,8.72);
  box(crown,shadowGlass,5.557,31.71,7.14,.062,1.64,3.16);

  if(!map){
    // Split paving joints, edge drains and paired viewing barrels on the public deck.
    for(const side of [-1,1]){
      for(let i=0;i<32;i++){
        const x=side*(i+.5);
        box(crown,joint,x,30.80,-12.51,.98,.042,.16);
        for(let k=0;k<10;k++)box(crown,brightSteel,x-.45+k*.1,30.826,-12.51,.037,.014,.152);
        box(crown,brightSteel,x,30.80,-7.48,.014,.037,10.01);
      }
      for(const dx of [8,16.6,23.8,29]){
        const x=side*dx,z=-11.73;
        for(const [dy,r,h,m] of [[.05,.29,.09,steel],[.13,.17,.11,brightSteel],[.65,.088,1.0,steel],[1.16,.18,.14,brightSteel],[1.32,.096,.25,steel]]){
          instance(crown,post,m,x,lowerY+dy,z,r,h,r);
        }
        box(crown,steel,x,32.22,z,.39,.14,.27);
        for(const s of [-1,1]){
          const a=v(x+s*.102,32.26,z+.26),b=v(x+s*.102,32.32,z-.23);
          beam(crown,brightSteel,a,b,.089);
          beam(crown,black,a,a.clone().add(v(0,-.007,.064)),.068);
          beam(crown,shadowGlass,b,b.clone().add(v(0,.003,-.032)),.082);
        }
        hk.contact(crown,x,30.81,z,1.1,1.05,.56);
      }
    }
    for(let j=0;j<8;j++)box(crown,joint,.47,31.88-j*.125,.514,8.3,.034,.064);
  }
  const hvac=group("peak_roof_services",crown);
  for(const [x,z,w,d] of [[-25.7,5.74,4.25,6.28],[-17.1,6.35,12.0,5.2],
    [-8.64,6.89,3.67,4.2],[10.22,6.21,2.77,5.13],[21.6,6.35,12.14,5.11]]){
    box(hvac,steel,x,lowerY+.35,z,w,.70,d);
    box(hvac,concrete,x,lowerY+.735,z,w+.14,.103,d+.08);
    const vents=Math.floor(w/.4);
    for(let i=0;i<vents;i++){
      box(hvac,steel,x+(i+.5)*w/vents-w/2,lowerY+.81,z,.059,.056,d-.31);
    }
  }
  for(const z of [4.43,6.14,7.96]){
    beam(hvac,cap,v(15.81,31.78,z),v(23.70,31.78,z),.34);
    beam(hvac,cap,v(23.70,31.78,z),v(24.31,31.61,z+.92),.34);
    beam(hvac,cap,v(24.31,31.61,z+.92),v(27.12,31.61,z+.92),.34);
    for(const x of [17.82,23.14]){
      beam(hvac,steel,v(x,31.75,z),v(x+.065,31.75,z),.395);
    }
  }
  for(const x of [-25.65,-19.91,-16.61,-13.54,-8.30,11.37,17.46,22.85,26.33]){
    box(hvac,charcoal,x,31.567,9.23,.47,.25,.76);
    box(hvac,white,x,31.711,9.23,.41,.105,.70);
  }
  for(const z of [2.49,10.06]){
    const l=v(-28.24,30.82,z),r=v(29.11,30.82,z);
    box(hvac,silverDark,.34,30.80,z,57.13,.118,.26);
    railing(hvac,l,r,false,map?5:2.2);
  }

  // Four tapering tiled pylons rise from the podium. Their upper ends expose
  // separate horizontal louvre bands and the steelwork to the inclined shell.
  function pier(x,z,y0,y1,dx,dz,w,d){
    const corners=(y,cx,cz,a,b)=>[v(cx-a/2,y,cz-b/2),v(cx+a/2,y,cz-b/2),v(cx+a/2,y,cz+b/2),v(cx-a/2,y,cz+b/2)];
    const [a,b,c,e]=corners(y0,x,z,w,d);
    const [a1,b1,c1,e1]=corners(y1,x+dx,z+dz,w*.73,d*.81);
    for(const [p,q,r,s] of [[b,a,a1,b1],[c,b,b1,c1],[e,c,c1,e1],[a,e,e1,a1]])
      quad(body,stone,p,q,r,s,5.26);
    for(let i=0;i<11;i++){
      const t=i/10;
      const topY=lerp(y1-.68,y1+5.1,t);
      box(body,i%3?steel:cap,x+dx,topY,z+dz,w*.764,.17,d*.845);
      if(!map&&i%2===0)box(inspection,shadowGlass,x+dx,topY+.222,z+dz,w*.689,.30,d*.8);
    }
  }
  for(const s of [-1,1]){
    pier(-19.0,s*(s===1?9.39:11.31),s===1?1.10:-10.65,17.17,2.1,-s*.61,5.18,3.86);
    pier(20.5,s*(s===1?9.41:11.13),s===1?1.29:-10.85,17.08,-2.66,-s*.64,5.45,3.94);
  }
  function facade(p,z,x0,x1,y0,y1,out,skin=glass,pitch=1.8){
    const cells=Math.max(1,Math.ceil((x1-x0)/pitch));
    const sections=Math.max(1,Math.ceil((y1-y0)/3.12));
    const side=(x,y)=>v(x,y,z);
    for(let i=0;i<cells;i++){
      const a=lerp(x0,x1,i/cells),b=lerp(x0,x1,(i+1)/cells);
      for(let j=0;j<sections;j++){
        const bot=lerp(y0,y1,j/sections),topY=lerp(y0,y1,(j+1)/sections);
        const points=[side(a,bot),side(b,bot),side(b,topY),side(a,topY)];
        quad(p,skin,...(out>0?points:points.reverse()));
        if(skin!==glass&&i%3===0&&!map)box(inspection,teal,(a+b)*.5,topY-.076,z+.007*out,b-a,.084,.03);
      }
      box(p,steel,a,(y0+y1)*.5,z+.014*out,.087,y1-y0,.113);
    }
    box(p,steel,x1,(y0+y1)*.5,z+.014*out,.10,y1-y0,.113);
    for(let i=0;i<=sections;i++)box(p,brightSteel,(x0+x1)*.5,lerp(y0,y1,i/sections),z+.02*out,x1-x0,.147,.114);
  }
  for(const side of [-1,1]){
    const z=side*9.53;
    facade(body,z,-15.81,15.83,5.5,20.44,side,map?teal:glass);
    for(const x of [-15.84,15.88]){
      for(let i=0;i<8;i++){
        const za=lerp(-9.51,9.51,i/8),zb=lerp(-9.51,9.51,(i+1)/8);
        quad(body,map?teal:glass,v(x,5.49,za),v(x,5.49,zb),v(x,20.44,zb),v(x,20.44,za));
        box(body,steel,x,13.02,za,.097,15.0,.138);
      }
      for(const y of [5.49,9.06,12.95,16.74,20.38])box(body,steel,x,y,0,.15,.15,19.06);
    }
  }
  for(const y of [5.63,9.42,13.24,17.0,20.46]){
    for(const x of [-12.6,12.6]){
      box(body,concrete,x,y,0,6.45,.29,18.92);
      box(body,steel,x*.748,y+.19,-.02,.199,.33,18.93);
      if(!map)railing(inspection,v(x*.756,y+.25,-9.27),v(x*.756,y+.25,9.27),true,1.67);
    }
    box(body,white,0,y,-8.57,20.4,.20,1.65);
    box(body,white,0,y,8.57,20.4,.20,1.38);
  }
  for(let i=0;i<6;i++){
    const y=1.15+i*3.77,z=i%2?-2.35:2.0,dir=i%2?-1:1;
    const a=v(-8.21*dir,y,z),b=v(6.47*dir,y+3.77,z);
    beam(body,steel,a,b,1.7,.29,cube);
    for(const side of [-1,1]){
      beam(body,cap,a.clone().add(v(0,.26,side*.83)),b.clone().add(v(0,.26,side*.83)),.119,.139,cube);
      beam(body,charcoal,a.clone().add(v(0,1.05,side*.84)),b.clone().add(v(0,1.05,side*.84)),.061);
      if(!map){
        quad(inspection,glass,a.clone().add(v(0,.22,side*.83)),b.clone().add(v(0,.22,side*.83)),
          b.clone().add(v(0,1.04,side*.83)),a.clone().add(v(0,1.04,side*.83)));
      }
    }
    if(!map)for(let j=0;j<33;j++){
      const r=a.clone().lerp(b,j/32);
      box(inspection,charcoal,r.x,r.y+.15,r.z,.479,.15,1.63);
      box(inspection,brightSteel,r.x+dir*.209,r.y+.232,r.z,.021,.016,1.6);
    }
    box(body,concrete,b.x+dir*1.1,b.y-.075,z,2.29,.33,2.75);
  }
  box(body,steel,6.94,13.01,-4.85,2.15,14.95,1.77);
  facade(body,-5.78,5.92,7.99,5.63,20.40,-1,map?shadowGlass:glass,.76);

  // The north face drops below the forecourt. Lower-height punched windows
  // and coloured entrance panels are visible above the wooded hillside.
  function wallWithOpenings(z,columns,y0,y1,windowRows){
    const sep=columns[1]-columns[0],depth=.37;
    const ranges=[];
    let floorY=y0;
    for(const h of windowRows){
      ranges.push([floorY,h-.57]);
      floorY=h+.57;
    }
    ranges.push([floorY,y1]);
    for(const [a,b] of ranges){
      if(b<=a)continue;
      box(pod,stone,(columns[0]+columns.at(-1))*.5,(a+b)*.5,z,
        columns.at(-1)-columns[0]+sep,b-a,depth);
    }
    for(const h of windowRows){
      for(let i=0;i<columns.length;i++){
        const x=columns[i];
        for(const q of [-1,1]){
          const edge=x+q*(.5+(sep-1)/4);
          box(pod,stone,edge,h,z,(sep-1)/2,1.14,depth);
        }
        box(pod,shadowGlass,x,h,z+.14,.98,1.13,.056);
        box(pod,stone,x,h-.52,z-.218,1.19,.162,.24);
        if(!map)for(const dx of [-.38,0,.38])box(inspection,steel,x+dx,h,z-.045,.029,1.07,.045);
      }
    }
  }
  wallWithOpenings(-10.46,[-28,-24.4,-20.8,-17.2,-13.6,-10],-13.40,5.07,[-8.05,-4.31,.43]);
  wallWithOpenings(-10.46,[8,11.6,15.2,18.8,22.4,26],-13.40,5.07,[-8.05,-4.31,.43]);
  facade(pod,-10.51,-8.23,6.25,-8.91,5.18,-1,map?teal:glass,1.93);
  box(pod,red,-.97,-10.68,-10.27,13.79,3.1,.62);
  facade(pod,-10.82,-4.9,4.9,-12.37,-9.50,-1,shadowGlass,2.42);
  for(const y of [-12.54,-8.87,-4.56,.93,5.30]){
    box(pod,concrete,-.65,y,-6.25,58.39,.382,8.4);
  }
  box(pod,concrete,-.6,3.82,-.9,56.63,.48,20.38);
  box(pod,concrete,-29.48,-4.47,-1.62,.78,18.06,18.02);
  box(pod,concrete,28.39,-4.46,-1.28,.7,18.15,17.77);
  box(pod,darkConcrete,-.89,-12.96,-2.2,59.2,.78,21.27);

  // Plaza entry and lower station are offset; the east end of the station
  // has an open loading slot between the flank walls, with a footway above.
  box(pod,concrete,-12.54,4.84,10.96,36.16,.46,5.33);
  box(pod,white,-20.23,4.14,13.48,19.65,.74,.33);
  facade(pod,13.41,-29.89,-10.58,.3,4.15,1,map?teal:glass,2.18);
  facade(pod,10.10,-10.43,12.88,.33,4.30,1,map?shadowGlass:glass,2.5);
  if(!map){
    box(pod,shadowGlass,-20.1,1.94,10.4,19.5,3.84,.18);
    box(pod,tramShade,-20.2,4.28,13.67,19.58,1.02,.036);
    for(let j=0;j<17;j++){
      const x=-29.46+j*1.166;
      box(pod,brightSteel,x,2.01,13.49,.046,3.82,.109);
      box(pod,brightSteel,x,3.71,14.23,.052,.057,1.47);
      box(pod,glass,x+.55,3.74,14.23,1.093,.034,1.46);
      box(pod,timber,x,1.89,10.57,.091,3.67,.12);
      box(pod,lamp,x,3.46,11.6,.72,.045,.088);
    }
    box(pod,brightSteel,-20.1,3.71,14.98,19.97,.097,.085);
    box(pod,steel,-20.1,2.86,13.63,19.59,.163,.155);
    for(const x of [-28,-24.88,-20.61,-16.05,-11.86]){
      beam(pod,steel,v(x,3.74,14.92),v(x,4.15,13.72),.025);
      box(pod,steel,x,1.39,13.31,.13,2.82,.13);
    }
    hk.contact(pod,-20.2,.041,13.54,23,4.1,.8);
  }
  sign(pod,"T H E   P E A K   T O W E R",-20.08,4.55,13.69,15.75,.56);
  sign(pod,"凌 霄 閣",-20.03,4.04,13.707,3.16,.39,0,"#ffffff","#4a595c");
  for(const x of [-22.83,-18.33,-13.83]){
    if(!map){
      for(const s of [-1,1]){
        box(pod,brightSteel,x+.853*s,1.41,13.56,.079,2.79,.14);
        box(pod,brightSteel,x+.057*s,1.35,13.64,.03,2.69,.058);
        beam(pod,brightSteel,v(x+s*.141,.8,13.72),v(x+s*.141,1.58,13.72),.026);
      }
      box(pod,tramShade,x,.07,13.96,1.81,.044,1.03);
      box(pod,cream,x,1.15,13.63,1.61,.032,.016);
    }
    box(pod,glass,x,1.47,13.58,1.56,2.43,.047);
    box(pod,brightSteel,x+.581,1.40,13.64,.041,.48,.075);
  }
  for(const [x,w,z] of [[-16.8,27.1,15.25],[3.08,12.23,12.92]]){
    box(pod,concrete,x,-.31,z,w,.62,2.64);
    floor(pod,pavement,x,z,w,2.62,.008,4.4);
  }
  const trackZ=x=>13.03+.0132*x;
  const grade=x=>x<27?-.192-.055*x:-1.677-.138*(x-27)-.00055*(x-27)**2;
  const westTrack=.48,eastTrack=102.4;
  for(const [x,w] of [[10.11,17.65],[23.71,9.55]]){
    box(pod,concrete,x,4.43,trackZ(x),w,.44,8.41);
    box(pod,concrete,x,1.42,trackZ(x)+4.15,w,6.45,.64);
    box(pod,concrete,x,1.29,trackZ(x)-4.17,w,6.55,.64);
  }
  const portalX=29.36,portalZ=trackZ(portalX);
  box(pod,concrete,portalX,3.93,portalZ,.97,1.33,8.32);
  for(const s of [-1,1]){
    box(pod,concrete,portalX,.405,portalZ+s*3.91,1.61,6.48,1.012);
    box(pod,black,portalX+.56,3.09,portalZ+s*2.22,.16,.30,2.08);
    box(pod,lamp,portalX+.668,3.09,portalZ+s*2.22,.056,.066,1.79);
    sign(pod,s===1?"PEAK TRAM":"山頂纜車",portalX+.614,4.19,portalZ+s*1.12,2.39,.505,PI/2,"#f7ead0","#273e38");
  }
  for(const [x,z] of [[-32.44,14.55],[31.17,20.46]]){
    box(pod,stone,x,2.43,z,3.59,4.89,2.7);
    box(pod,cap,x,4.93,z,3.75,.24,2.73);
    for(let i=0;i<5;i++)box(pod,steel,x,3.8+i*.19,z+1.37,2.21,.104,.072);
  }

  const axles=[];
  function alignTrain(x){
    // Chord between the two outer axles. Adjust each bogie locally over the vertical curve.
    const run=11.7/Math.hypot(1,(grade(x+11.7)-grade(x-11.7))/23.4);
    const lo=grade(x-run),hi=grade(x+run),pitch=Math.atan2(hi-lo,run*2);
    const y=.5*(lo+hi)+.368;
    train.position.set(x,y,trackZ(x));
    train.rotation.set(0,-Math.atan(.0132),pitch,"YXZ");
    for(const [dx,axle] of axles){
      const delta=grade(x+dx*Math.cos(pitch))+.368-y-dx*Math.sin(pitch);
      axle.position.y=delta/Math.cos(pitch);
    }
  }
  if(!map){
    // Raked edges, ceramic cladding joints and the rolled lip above the approach.
    box(pod,steel,portalX+.52,4.59,portalZ,.20,.134,8.65);
    box(pod,brightSteel,portalX+.62,4.51,portalZ,.15,.055,8.62);
    for(const side of [-1,1]){
      const z=portalZ+3.91*side;
      for(let j=0;j<11;j++)box(pod,joint,portalX+.815,-2.28+j*.566,z,.027,.018,1.017);
      box(pod,brightSteel,portalX+.822,.64,z-side*.479,.061,5.65,.069);
      box(pod,tramShade,portalX+.83,.01,z,.062,1.28,.26);
      for(const y of [-.33,-.065,.20])box(pod,cream,portalX+.874,y,z,.027,.063,.25);
    }
    function linear(p,m,x0,x1,centerZ,w,offset,thickness=.16) {
      const z0=trackZ(x0)+centerZ,z1=trackZ(x1)+centerZ;
      const y0=grade(x0)+offset,y1=grade(x1)+offset;
      const a=v(x0,y0,z0+w/2),b=v(x1,y1,z1+w/2),c=v(x1,y1,z1-w/2),d=v(x0,y0,z0-w/2);
      quad(p,m,a,b,c,d,5.0);
      quad(p,m,b,a,a.clone().add(v(0,-thickness,0)),b.clone().add(v(0,-thickness,0)),5.0);
      quad(p,m,d,c,c.clone().add(v(0,-thickness,0)),d.clone().add(v(0,-thickness,0)),5.0);
    }
    for(let x=westTrack;x<eastTrack;x+=2.4){
      const b=Math.min(x+2.4,eastTrack),y0=grade(x),y1=grade(b);
      linear(rail,ballast,x,b,0,3.3,-.24,.35);
      for(const s of [-1,1]){
        const gauge=.7875;
        const a=v(x,y0,trackZ(x)+s*gauge),d=v(b,y1,trackZ(b)+s*gauge);
        beam(rail,steel,a,d,.108,.108,cube);
        beam(rail,brightSteel,a.clone().add(v(0,.098,0)),d.clone().add(v(0,.098,0)),.066,.048,cube);
      }
      beam(rail,charcoal,v(x,y0-.034,trackZ(x)-.11),v(b,y1-.034,trackZ(b)-.11),.022);
      beam(rail,charcoal,v(x,y0-.034,trackZ(x)+.11),v(b,y1-.034,trackZ(b)+.11),.022);
      if(x>=16)linear(rail,concrete,x,b,2.30,.91,-.026,.26);
      if(x<portalX){
        linear(rail,concrete,x,b,2.677,2.26,1.02,.45);
        linear(rail,cream,x,b,1.634,.19,1.051,.078);
      }
      if(x>28)linear(rail,retaining,x,b,-2.19,.389,.52,.86);
    }
    for(let x=westTrack+.21,i=0;x<eastTrack-.3;x+=.69,i++){
      const z=trackZ(x),y=grade(x);
      box(rail,i%5?timber:concrete,x,y-.146,z,.244,.149,2.42,.013);
      if(i%5===0){
        instance(rail,post,black,x,y-.06,z,.12,.23,.12,new T.Quaternion().setFromAxisAngle(v(1,0,0),PI/2));
      }
      for(const s of [-1,1])box(rail,steel,x,y-.033,z+s*.7875,.21,.042,.24);
    }
    for(let x=31.63;x<eastTrack-1.8;x+=2.53){
      const a=v(x,grade(x)+.026,trackZ(x)+2.72),b=v(x+2.53,grade(x+2.53)+.026,trackZ(x+2.53)+2.72);
      beam(rail,steel,a,a.clone().add(v(0,.98,0)),.032);
      for(const h of [.47,.97])beam(rail,steel,a.clone().add(v(0,h,0)),b.clone().add(v(0,h,0)),.026);
    }
    for(let x=2.05;x<27.6;x+=2.21){
      const y=grade(x)+1.035,z=trackZ(x)+1.67;
      box(rail,glass,x,y+1.01,z,2.11,1.93,.094);
      box(rail,steel,x+1.06,y+1.02,z,.095,2.04,.132);
      box(rail,steel,x,y+2.03,z,2.22,.089,.15);
      if(x%4<2)sign(rail,"月台  PLATFORM",x,y+1.77,z+.069,1.42,.27,0,"#e5ebd7","#234039");
      box(rail,lamp,x,4.176,z+.49,1.83,.037,.094);
    }

    // Sixth-generation car. Reference: operator's OITAF project photos.
    // Compartment glazing, seats, step treads and wheel bogies are separate.
    for(const s of [-1,1]){
      const edge=trackZ(13.8)+s*3.78;
      for(let i=0;i<10;i++){
        const x=2.45+2.68*i,y=grade(x);
        box(rail,darkConcrete,x,1.69,edge,2.57,1.19,.073);
        box(rail,steel,x,2.31,edge,.403,.083,.085);
        box(rail,timber,x,1.099,edge,2.64,.062,.099);
        box(rail,darkConcrete,x,y+.24,edge,2.53,.422,.112);
      }
      box(rail,s===1?tramShade:darkConcrete,15.0,3.51,edge,26.2,.24,.135);
      box(rail,steel,15.0,3.72,edge,26.1,.033,.08);
    }
    sign(rail,"下 山     TO CENTRAL",5.87,3.58,trackZ(5.8)+.85,3.21,.46,PI/2,"#f4ecdb","#214239");
    sign(rail,"山 頂     THE PEAK",27.93,3.64,trackZ(27.9)+2.22,3.37,.48,PI/2,"#f5ead0","#214239");
    const center=56.6,length=30.65,carWidth=2.72;
    alignTrain(center);
    const car=group("peak_tram_carbody",train);
    box(car,black,0,.27,0,length,.34,carWidth-.22);
    box(car,tramPaint,0,.84,0,length-.14,.96,carWidth);
    box(car,cream,0,1.300,0,length-.20,.094,carWidth+.025);
    box(car,tramShade,0,2.76,0,length-.12,.24,carWidth+.067);
    box(car,cap,0,2.91,0,length-.19,.19,carWidth-.09);
    box(car,silverDark,0,3.028,0,length-.45,.119,carWidth-.48);
    for(const s of [-1,1]){
      const z=s*carWidth/2;
      for(let i=0;i<14;i++){
        const x=(i-6.5)*2.157,door=i%3===1;
        box(car,glass,x,2.035,z,door?1.88:1.97,1.326,.031);
        box(car,tramShade,x+1.026,2.035,z,.122,1.464,.13);
        box(car,brightSteel,x,1.478,z,1.948,.072,.111);
        if(door){
          box(car,cream,x,2.06,z+.029*s,.042,1.464,.047);
          box(car,tramShade,x,.87,z+.029*s,1.93,.85,.047);
          box(car,cream,x-.129,1.51,z+.06*s,.052,.197,.036);
          box(car,cream,x+.129,1.51,z+.06*s,.052,.197,.036);
          box(car,cap,x,.39,z+.124*s,1.939,.135,.262);
        }
        const y=.93-((i+1)%3)*.117;
        box(car,seat,x,y,z-.41*s,1.24,.13,.61);
        box(car,seat,x+.49,y+.32,z-.41*s,.116,.65,.60);
        box(car,silverDark,x,.385,z*.48,1.93,.15,.87);
        box(car,brightSteel,x,2.96,z-.213*s,1.665,.055,.03);
      }
      sign(car,"山 頂 纜 車   THE PEAK TRAM",-6.53,1.016,z+.024*s,5.18,.384,s<0?PI:0,"#d3c691","#244536");
    }
    for(const s of [-1,1]){
      const x=s*(length/2-.10);
      box(car,tramPaint,x,1.42,0,.239,2.356,carWidth-.075);
      box(car,black,x+s*.126,2.086,0,.098,1.052,carWidth-.256);
      box(car,glass,x+s*.178,2.086,0,.029,1.019,carWidth-.305);
      box(car,brightSteel,x+s*.189,1.594,0,.025,.055,carWidth-.262);
      box(car,cream,x+s*.192,2.084,0,.02,1.061,.042);
      box(car,black,x+s*.214,.337,0,.14,.17,carWidth-.34);
      for(const z of [-.86,.86]){
        instance(car,post,brightSteel,x+s*.198,.927,z,.145,.08,.145,new T.Quaternion().setFromAxisAngle(v(0,0,1),PI/2));
        instance(car,post,lamp,x+s*.243,.927,z,.104,.021,.104,new T.Quaternion().setFromAxisAngle(v(0,0,1),PI/2));
      }
      sign(car,"PEAK TRAM",x+s*.268,1.246,0,1.73,.32,s*PI/2,"#e2d5a6","#244536");
    }
    for(const x of [-11.7,-9.92,-5.53,5.53,9.92,11.7]){
      const axle=group("peak_running_gear",train);
      axles.push([x,axle]);
      beam(axle,steel,v(x,.057,-1.16),v(x,.057,1.16),.084);
      for(const s of [-1,1])instance(axle,post,black,x,.043,s*.796,.285,.209,.285,
        new T.Quaternion().setFromAxisAngle(v(1,0,0),PI/2));
    }
    for(const x of [-12.4,-4.5,6.7,13.22]){
      box(car,silverDark,x,3.115,0,2.43,.162,1.98);
      for(let i=0;i<10;i++)box(car,brightSteel,x-1+i*.22,3.211,0,.06,.044,1.86);
    }
    for(const side of [-1,1]){
      const x=side*15.45,z=side*1.387;
      for(const dz of [-1,1]){
        beam(car,steel,v(x,1.64,dz*.94),v(x,2.27,dz*.29),.017);
        beam(car,black,v(x,2.44,dz*.76),v(x,2.13,dz*.09),.026);
        box(car,brightSteel,x,.586,dz*1.08,.065,.09,.188);
        box(car,red,x,.596,dz*1.08,.068,.076,.15);
      }
      for(let j=0;j<14;j++){
        const dx=(j-6.5)*2.157;
        box(car,cream,dx,.48,z,2.146,.037,.028);
        box(car,tramPaint,dx,2.62,z,2.148,.066,.037);
        box(car,brightSteel,dx+.946,2.011,z-.3*side,.033,1.35,.035);
        box(car,lamp,dx,2.73,z-.51*side,1.52,.024,.087);
        if(j%3===1)for(const sign of [-1,1]){
          box(car,black,dx+.94*sign,1.55,z,.044,2.17,.041);
          box(car,brightSteel,dx+.13*sign,1.14,z,.032,.29,.029);
        }
      }
      for(let j=0;j<29;j++)box(car,brightSteel,j-14,3.094,z*.66,.04,.042,.36);
    }
    for(let i=0;i<26;i++){
      const x=1.5+i*1.034,z=trackZ(x),y=grade(x);
      for(const sign of [-1,1]){
        box(rail,tramShade,x,1.46,z+sign*3.59,.085,5.29,.095);
        for(const dy of [1.16,1.55,1.99,2.92,3.24])box(rail,steel,x,dy,z+sign*3.54,1.032,.027,.055);
        box(rail,timber,x,2.45,z+sign*3.55,1.02,.095,.097);
        box(rail,brightSteel,x,3.83,z+sign*3.13,.082,.65,.09);
      }
      box(rail,steel,x,4.037,z,.099,.18,7.48);
      box(rail,lamp,x,3.933,z-2.19,.92,.037,.115);
      box(rail,cream,x,y+1.05,z+1.96,.98,.035,.23);
      for(let k=0;k<5;k++)box(rail,tramPaint,x-.39+k*.19,y+1.08,z+1.96,.038,.024,.145);
    }
    for(let x=30;x<eastTrack;x+=.69)for(const side of [-1,1]){
      box(rail,black,x,grade(x)-.04,trackZ(x)+side*.7875,.19,.058,.34);
      for(const dz of [-.13,.13])box(rail,steel,x,grade(x)+.01,trackZ(x)+side*.7875+dz,.068,.066,.071);
    }
    for(const x of [4.6,13.2,21.15,29.62]){
      const p=new T.PointLight("#ffe6bd",52,11,2);p.position.set(x,3.15,trackZ(x)+1.15);within.add(p);
    }
  }

  function elevation(x,z){
    const u=clamp((x+60)/2.5,0,69.99), q=clamp((z+65)/2.5,0,45.99);
    const i=Math.floor(u),j=Math.floor(q);
    const a=window.peakRelief.cm[j],b=window.peakRelief.cm[j+1];
    return lerp(lerp(a[i],a[i+1],u-i),lerp(b[i],b[i+1],u-i),q-j)*.01;
  }
  const forecourt=[[ -55,13],[-42,9],[-35,8],[-31,14],[-11,16],[25,17.5],
    [38,18.31],[46,22.19],[43,26.64],[30,28.85],[13,25.4],[-2.42,29.76],
    [-13,35.3],[-27.8,45.03],[-43.6,40.6],[-54.6,37.2]];
  function planar(p,m,polygon,y,scale=4.2){
    const flat=polygon.map(([x,z])=>new T.Vector2(x,-z));
    const index=T.ShapeUtils.triangulateShape(flat,[]);
    mesh(p,m,polygon.flatMap(([x,z])=>[x,y,z]),index.flatMap(a=>{
      const [p,q,r]=a;
      const d=flat[q].clone().sub(flat[p]).cross(flat[r].clone().sub(flat[p]));
      return d<0?[p,r,q]:a;
    }),polygon.flatMap(([x,z])=>[x/scale,z/scale]));
  }
  function inCourt(x,z){
    let inside=false;
    for(let j=0,i=forecourt.length-1;j<forecourt.length;i=j++){
      const a=forecourt[i],b=forecourt[j];
      if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])inside=!inside;
    }
    return inside;
  }
  planar(plaza,pavement,forecourt,.027);
  if(!map){
    for(let i=0;i<forecourt.length;i++){
      const [x,z]=forecourt[i],[a,b]=forecourt[(i+1)%forecourt.length];
      const axis=v(x,.014,z),end=v(a,.014,b);
      beam(plaza,stone,axis,end,.27,.23,cube);
    }
    function contextHeight(x,z) {
      let y=elevation(x,z);
      if(Math.abs(x+1)<30.1&&z>-10.2&&z<10.6){
        y=Math.min(y,-6.5);
      }
      if(inCourt(x,z)||(x>-32&&x<0&&z>=8&&z<19.2))return -.29;
      if(x>-.2&&Math.abs(z-trackZ(x))<5.6){
        const distance=Math.abs(z-trackZ(x));
        y=lerp(grade(x)-.39,y,smoothstep(distance,3.12,5.6));
      }
      return y;
    }
    const turf=mat("#ffffff",.96,{vertexColors:true}), rock=mat("#ffffff",.96,{vertexColors:true});
    const mottling=finish("#d1c9b1",["#747a6d29","#353b3436","#d8d3bd36"]);
    turf.map=mottling;
    const earthColors=["#67734f","#737a59","#566744","#5d7047","#7b7e59"].map(c=>new T.Color(c));
    const cut=new T.Color("#606961"), vec2=(x,z)=>new T.Vector2(x,z);
    const radius=(angle)=>vec2(27+84*Math.sign(Math.cos(angle))*Math.abs(Math.cos(angle))**.79,
      -9+54*Math.sign(Math.sin(angle))*Math.abs(Math.sin(angle))**.80);
    // Fan of rings shares vertices so lighting follows the slopes. The edge
    // rolls into shallow contour bands around the site to close the section.
    const count=280,rings=90;
    const xyz=[],indices=[],uv=[],colors=[];
    function vertex(x,y,z,color){
      xyz.push(x,y,z);uv.push(x/17,z/17);colors.push(color.r,color.g,color.b);
    }
    vertex(27,contextHeight(27,-9),-9,earthColors[1]);
    for(let i=1;i<=rings;i++) for(let j=0;j<count;j++){
      const angle=j*2*PI/count, r=i/rings, xy=radius(angle).lerp(vec2(27,-9),1-r);
      const y=contextHeight(xy.x,xy.y), n=Math.sin(xy.x*.23)*Math.cos(xy.y*.18);
      const c=earthColors[j%earthColors.length].clone().lerp(earthColors[i%earthColors.length],.65);
      c.multiplyScalar(.89+.085*n+.105*rand());
      vertex(xy.x,y,xy.y,c);
      const a=1+(i-1)*count+j,b=1+(i-1)*count+(j+1)%count;
      if(i===1)indices.push(0,b,a);
      if(i>1)indices.push(a-count,b,a,a-count,b-count,b);
    }
    mesh(setting,turf,xyz,indices,uv,colors);
    const clip=group("peak_cut_terrain_base",setting);
    for(let j=0;j<count;j++){
      const a=radius(j*2*PI/count),b=radius((j+1)*2*PI/count);
      const ay=contextHeight(a.x,a.y),by=contextHeight(b.x,b.y);
      const bevelDepth=5.38;
      const bands=[0,.27,.59,1];
      for(let i=0;i<3;i++){
        const f=bands[i],g=bands[i+1];
        const c=cut.clone().multiplyScalar(lerp(.87,.47,g)+.068*rand());
        const contour=(point,y,f)=>v(lerp(point.x,27,.045*f),y-bevelDepth*f,lerp(point.y,-9,.045*f));
        quad(clip,rock,contour(a,ay,f),contour(b,by,f),contour(b,by,g),contour(a,ay,g),2.5,c);
      }
    }
    const path=[[ -56,-12],[-53,-2],[-50,5],[-45,10],[-39,13],[-34,16]];
    for(let i=1;i<path.length;i++){
      const [x,z]=path[i-1],[a,b]=path[i];
      const d=v(b-z,0,x-a).normalize().multiplyScalar(1.47);
      const p=v(x,contextHeight(x,z)+.14,z),q=v(a,contextHeight(a,b)+.14,b);
      quad(setting,asphalt,p.clone().add(d),q.clone().add(d),q.clone().sub(d),p.clone().sub(d),3.4);
      if(i>1)railing(setting,p.clone().sub(d),q.clone().sub(d),false,2.11);
    }

    const wooded=group("peak_ridge_woodland",setting);
    const blades=hk.spray(367,17);
    const tips=["#507638","#879b48","#73944b","#547441","#779b5e"].map(c=>mat(c,.93,{side:T.DoubleSide,vertexColors:true}));
    const granite=window.peakRelief.stone.map(coords=>{
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(coords,3));
      g.computeVertexNormals();
      return g;
    });
    const strata=["#877f6d","#6e695c","#999582"].map(c=>mat(c,.94));
    function tree(p,x,y,z,h,type=0){
      const trunk=v(x,y,z),head=v(x+h*.048,y+h*.74,z-h*.037);
      beam(p,bark,trunk,head,h*.024);
      const clusters=type===1?12:6;
      const hue=Math.floor(rand()*5);
      for(let i=0;i<clusters;i++){
        const a=i*2.39996+(x+z)*.177,rad=h*(.08+.204*rand());
        const end=head.clone().add(v(Math.cos(a)*rad,h*(.04+.24*rand()),Math.sin(a)*rad));
        beam(p,bark,trunk.clone().lerp(head,.57+rand()*.25),end,h*.0087);
        instance(p,blades,tips[hue],end.x,end.y+h*.07,end.z,h*.252,h*.208,h*.252,a);
        for(let j=0;j<(type===1?5:2);j++){
          const l=h*(.104+.116*rand());
          instance(p,type===1&&j===0?leaf:brush,green[(hue+j)%green.length],end.x+(.5-rand())*h*.236,
            end.y+(.5-rand())*h*.183,end.z+(.5-rand())*h*.227,l*(1.39+.58*rand()),l*.98,l*1.44,a);
        }
      }
    }
    for(let i=0;i<3900;i++){
      const x=lerp(-54,107,rand()),z=lerp(-60,42,rand());
      const r=((x-27)/84)**2+((z+9)/54)**2;
      if(r>.92||inCourt(x,z)||(x<34&&x>-33&&z>-13.2&&z<19.2)||
        (x>-.8&&Math.abs(z-trackZ(x))<4.0)||path.some(([a,b])=>Math.hypot(a-x,b-z)<3.1))continue;
      const y=contextHeight(x,z),distance=Math.abs(z-trackZ(x));
      if(i>=1480||x>30&&distance<10&&z>trackZ(x)){
        const scale=Math.min(1.24+rand()*2.27,x>30?distance-2.11:4);
        if((i%4===0||distance<6.6)&&y<0){
          instance(wooded,granite[i%3],strata[(i>>3)%3],x,y-.43,z,scale,scale*.75,scale*.79,rand()*.8);
        }else{
          instance(wooded,blades,tips[i%5],x,y+.53,z,scale,scale*.77,scale,rand()*PI);
        }
        continue;
      }
      const h=Math.min(x>0?distance*1.24:13,lerp(4.3,10.8,rand())*(1-.56*smoothstep(r,.74,.95)));
      tree(wooded,x,contextHeight(x,z)-.07,z,h);
    }
    // A final belt of crowns overlaps the end of the rail cutting from above.
    for(let i=0;i<14;i++){
      const x=96+rand()*8,z=trackZ(x)+(i%2?1:-1)*(6.43+rand()*1.9);
      tree(wooded,x,Math.min(grade(x)+.74,contextHeight(x,z))-.32,z,6.8+rand()*1.53);
    }
    seed=271828;
    for(const [x,z,w,d] of [[-8.6,30.1,14.81,3.92],[-22.3,35.6,11.97,3.19],
      [-38.1,32.76,6.44,4.40],[-45.55,19.5,4.94,2.53],[1.66,25.57,5.31,2.49],[17.13,23.69,4.36,2.18]]){
      box(plaza,retaining,x,.254,z,w,.510,d);
      box(plaza,stone,x,.543,z,w+.15,.128,d+.15);
      box(plaza,soil,x,.609,z,w-.492,.085,d-.41);
      for(let i=0;i<Math.floor(w*3.8);i++){
        const px=x+lerp(-.46,.46,rand())*w,pz=z+lerp(-.36,.36,rand())*d;
        const r=lerp(.21,.46,rand());
        instance(plaza,leaf,green[i%green.length],px,.68+r*.49,pz,r*1.4,r*.71,r,rand()*PI*2);
      }
      if(w>5.2)tree(plaza,x,.638,z,lerp(3.55,5.2,rand()),1);
    }
    for(const [x,z,y] of [[-46.61,23.47,.0],[-32.7,30.1,.0],[-15.92,24.6,.0],[-1.80,26.52,.0],[28.14,21.8,.0]]){
      const a=v(x,y,z),b=v(x,y+3.85,z),c=v(x+.84,y+3.85,z);
      beam(plaza,steel,a,b,.057);
      beam(plaza,steel,b,c,.038);
      box(plaza,steel,c.x,c.y,c.z,.34,.093,.241);
      box(night,lamp,c.x,c.y-.065,c.z,.22,.045,.17);
    }
    for(const [x,z] of [[-40.12,27.71],[-25.88,32.0],[-11.4,28.10],[-.34,24.08]]){
      box(plaza,darkConcrete,x,.208,z,2.83,.416,.72);
      box(plaza,timber,x,.45,z,2.88,.078,.708);
    }
    for(const [x,z,y,col] of [[-25.3,-11.18,6.4,0xffedcf],[24.3,-11.18,6.4,0xffedcf],
      [-16.7,9.19,8.59,0xffe9bb],[16.84,8.26,8.59,0xffe9bb],
      [0.28,-8.84,11.37,0xffdcb4],[-21.9,-11.8,22.26,0xffd2a6],[21.9,-11.8,22.26,0xffd2a6]]){
      const p=new T.PointLight(col,567,36,2);p.position.set(x,y,z);night.add(p);
    }
    const p=new T.PointLight("#ffedd9",710,25,2);p.position.set(-5,11.8,3.6);within.add(p);
  }

  for(const {p,m,xyz,ix,uv,colors} of panels.values())mesh(p,m,xyz,ix,uv,colors);
  for(const {p,g,m,poses} of batches.values()){
    const o=new T.InstancedMesh(g,m,poses.length);
    poses.forEach((matrix,i)=>o.setMatrixAt(i,matrix));
    o.computeBoundingBox();o.castShadow=!map&&!m.transparent;
    o.receiveShadow=!map;p.add(o);
  }

  root.userData.detailViews={
    ride:{target:[44,-1.71,13.56],theta:1.576,phi:1.605,distance:64,fieldOfView:29,animate:true,controls:true,note:"上站路段示意 · 拖曳旋轉"},
    portal:{target:[33,-.55,13.72],theta:1.433,phi:1.477,distance:23.1,fieldOfView:34,animate:true,controls:true,note:"進出月台示意 · 拖曳旋轉"},
    entry:{target:[-20.07,2.2,13.54],theta:-.18,phi:1.557,distance:14.3,fieldOfView:38,mobile:{distance:22}},
    lookout:{target:[15.84,31.99,-11.76],theta:-1.17,phi:1.45,distance:6.35,fieldOfView:42},
    ridge:{target:[17,5.0,-7],theta:2.57,phi:1.19,span:93,frameWidth:133},
    north:{target:[-.9,12.5,-1.0],theta:2.91,phi:1.48,span:59,frameWidth:86},
    plaza:{target:[-6.9,10,3.43],theta:-.41,phi:1.35,span:53,frameWidth:102},
    deck:{target:[.18,30.1,-.03],theta:.30,phi:.30,span:38,frameWidth:78},
    track:{target:[41.0,13.0,10],theta:1.85,phi:1.34,span:73,frameWidth:77,
      mobile:{target:[35,13,1],span:75,frameWidth:84}},
    station:{target:[16.8,1.57,13.9],theta:1.52,phi:1.555,distance:15.8,fieldOfView:59,
      mobile:{target:[16.1,1.61,13.77],distance:13.10,fieldOfView:64}},
    night:{target:[.3,11.2,-1.03],theta:2.82,phi:1.40,span:60,frameWidth:95,exposure:1.07,lightScale:[.41,.25,.31]}
  };
  root.userData.trackGeometry={gauge:1.575,length:eastTrack-westTrack};
  let motorStart=0,motorEnd=85;
  root.userData.advancePreview=seconds=>{
    const duration=motorEnd<30?8:16;
    const u=((seconds+motorStart)%(duration*2))/duration;
    alignTrain(lerp(motorEnd,17,smoothstep(1-Math.abs(1-u),0,.95)));
  };
  root.userData.setPreviewView=view=>{
    motorStart=view==="portal"?3.7:5.2;
    motorEnd=view==="portal"?27:61;
    hk.strength.value=view==="night"?.12:1;
    if(!map){
      if(view==="ride"||view==="portal")root.userData.advancePreview(0);
      else alignTrain(56.6);
    }
    setting.visible=!map&&(atlas||["ridge","track","night","orbit","ride","portal","entry"].includes(view));
    rail.visible=!map&&view!=="plaza"&&view!=="north"&&view!=="deck"&&view!=="lookout";
    plaza.visible=view!=="north"&&view!=="lookout";
    inspection.visible=!map;
    night.visible=!map&&view==="night";
    within.visible=!map&&["station","night","north"].includes(view);
  };
  root.userData.setPreviewView("map");
  hk.finish();
  return root;
};
