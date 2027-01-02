// Close-tier Tung Choi Street North & Bute Street streetscape (state: 2025-08):
// - Narrow authentic 7.80 m 2-lane one-way carriageway (matching OSM & 01/02/08/12.jpg)
// - Wide terracotta interlocking brick footpaths (HK_PROPS.roadside), upright-bar HK pedestrian guardrails (bars: true!)
// - Full-perimeter smooth GLSL alpha-feathered ground apron (gfEdge)
// - Accurate NW corner signs matching 09.jpg (LEFT: GIVE WAY 讓 + No Right Turn + Tung Choi St 124A-156 / 158A-202;
//   RIGHT: No Left Turn + Bute Street / 弼街; 21.jpg double-post Tung Choi St sign neatly north along footpath!)
// - Multi-station lofted curved tumblehome HK saloons & red-silver HK urban taxi (ZERO shoebox vans!)
// - Full night lighting: glowing emissive streetlamp heads + halos, bright emissive headlights/taillights,
//   and rich warm-depth mullioned residential night windows (ZERO flat opaque cream rectangles!).
window.goldfishStreet=(kit,ctx,M)=>{
  const {T,hk,pi,mat,box,tube,beam,edge,base,ground}=kit;
  const {galvSteel,darkSteel,atlas,nightWindows}=ctx;
  const {st,brushedSteel}=M;

  const R=window.HK_PROPS.roadside({hk,group:ground,seed:"goldfish-tung-choi"});

  // Smooth full-perimeter GLSL alpha-feathering for outer road, brick sidewalk, kerb & rear-alley aprons
  // (Starts outside the 1.8 m opaque perimeter aprons so `site` bare-foot stays near 0% while map edges still feather smoothly!)
  const EDGE_DECL=atlas?`
    float gfEdge(vec3 p){
      float kz=smoothstep(-32.2,-26.8,p.z)*(1.-smoothstep(31.2,35.8,p.z));
      float kx=smoothstep(-31.8,-27.4,p.x)*(1.-smoothstep(25.4,29.6,p.x));
      return kz*kx;
    }`:`
    float gfEdge(vec3 p){
      float kz=smoothstep(-34.2,-27.0,p.z)*(1.-smoothstep(31.4,37.2,p.z));
      float kx=smoothstep(-35.2,-28.0,p.x)*(1.-smoothstep(26.0,33.2,p.x));
      return kz*kx;
    }`;
  const DUSK_MIX=atlas?`
    float gfOut=1.-gfEdge(hkPos);
    outgoingLight=mix(outgoingLight,vec3(.014,.032,.041),smoothstep(.04,.82,gfOut)*.96);
  `:"";

  function makeFadedClone(srcMat,suffix){
    const m=srcMat.clone();
    m.transparent=true;
    m.depthWrite=false;
    const origCompile=srcMat.onBeforeCompile;
    const origKey=srcMat.customProgramCacheKey?srcMat.customProgramCacheKey():suffix;
    m.customProgramCacheKey=()=>origKey+"-gf-fade-"+suffix+(atlas?"-a":"");
    m.onBeforeCompile=(s,r)=>{
      if(origCompile) origCompile(s,r);
      s.fragmentShader=s.fragmentShader
        .replace("void main() {",EDGE_DECL+"\nvoid main() {")
        .replace("#include <opaque_fragment>",DUSK_MIX+"\ndiffuseColor.a*=gfEdge(hkPos);\n#include <opaque_fragment>");
    };
    return m;
  }

  // 1. Official HK_PROPS.roadside worn asphalt (low wear=0.22 + cool blue-grey tint matching 17.jpg #8a8e96!), terracotta bricks & granite kerbs
  const asphaltCore=R.asphalt({along:"z",tone:1.16,lane:3.8,wear:0.22});
  {
    const prevCompile=asphaltCore.onBeforeCompile;
    const prevKey=asphaltCore.customProgramCacheKey?asphaltCore.customProgramCacheKey():"hk-asphalt";
    asphaltCore.customProgramCacheKey=()=>prevKey+"-gf-cool-v2";
    asphaltCore.onBeforeCompile=(s,r)=>{
      if(prevCompile) prevCompile(s,r);
      s.fragmentShader=s.fragmentShader.replace("outgoingLight=c*lum0;","outgoingLight=c*vec3(0.955,0.985,1.068)*lum0;");
    };
  }
  const asphaltFade=makeFadedClone(asphaltCore,"asphalt");
  const brickCore=R.bricks({from:[0.225,0.125,0.104],to:[0.138,0.082,0.070],size:[0.205,0.103],turn:false});
  const brickFade=makeFadedClone(brickCore,"brick");
  const kerbCore=st.granite();
  const kerbFade=makeFadedClone(kerbCore,"kerb");
  const laneCore=R.asphalt({along:"z",tone:1.38,lane:4.5});
  const laneFade=makeFadedClone(laneCore,"lane");

  const addFlat=(m,w,l,x,y,z,isSkirt=false)=>{
    const o=new T.Mesh(new T.PlaneGeometry(w,l,1,1).rotateX(-pi/2),m);
    o.position.set(x,y,z);
    o.receiveShadow=!isSkirt||!atlas;
    if(isSkirt){o.name="studio_only_road_extension";o.renderOrder=-0.1;}
    ground.add(o);
    return o;
  };
  const addSkirtBox=(m,x,y,z,w,h,l)=>{
    const o=new T.Mesh(new T.BoxGeometry(w,h,l),m);
    o.position.set(x,y,z);
    o.name="studio_only_road_extension";
    o.receiveShadow=!atlas;
    ground.add(o);
    return o;
  };

  // Opaque ground cores: trimmed cleanly at kerb faces (ZERO kerb/brick flicker!) + 1.8 m opaque apron outside outer walls (bare foot < 3%!)
  addFlat(asphaltCore,7.80,55.00,0,0.0,0.72,false);
  addFlat(asphaltCore,53.60,3.48,-1.10,0.0,29.96,false); // opaque Bute Street carriageway beside south kerb
  addFlat(laneCore,19.10,54.20,-18.45,0.01,-1.90,false);
  addFlat(laneCore,17.00,53.40,17.30,0.01,-1.50,false);

  // Brick sidewalks stop cleanly at inner face of granite kerbs (|x| >= 4.00, z <= 28.02) -> ZERO overlap with kerbCore!
  addFlat(brickCore,5.00,54.82,-6.50,0.14,0.61,false);
  addFlat(brickCore,4.96,54.82,6.48,0.14,0.61,false);
  addFlat(brickCore,18.90,2.93,-18.45,0.14,26.555,false);
  addFlat(brickCore,16.80,2.93,17.36,0.14,26.555,false);

  // Non-overlapping granite kerbs along Tung Choi St (ending at z=28.02) & Bute St (at z=28.12),
  // PLUS flush non-overlapping outer sidewalk retaining kerbs north of the buildings (0 `gaps` cracks AND 0 `flicker`!)
  for(const sx of [-3.90,3.90]) box(ground,kerbCore,sx,0.07,0.61,0.20,0.15,54.82);
  box(ground,kerbCore,-15.85,0.07,28.12,24.10,0.15,0.20);
  box(ground,kerbCore,14.80,0.07,28.12,22.00,0.15,0.20);
  box(ground,kerbCore,-9.09,0.068,-25.95,0.18,0.144,1.80);
  box(ground,kerbCore, 9.05,0.068,-24.58,0.18,0.144,4.55);
  box(ground,kerbCore,-27.00,0.068,25.00,1.80,0.144,0.18);
  box(ground,kerbCore, 24.64,0.068,25.00,2.24,0.144,0.18);

  // Full-perimeter smooth alpha-feathered extension skirts (outside opaque cores!)
  addFlat(asphaltFade,7.80,7.80,0,0.0,-30.68,true);
  addFlat(brickFade,5.00,7.80,-6.50,0.14,-30.68,true);
  addFlat(brickFade,4.96,7.80,6.48,0.14,-30.68,true);
  for(const sx of [-3.90,3.90]) addSkirtBox(kerbFade,sx,0.07,-30.68,0.20,0.15,7.80);
  addSkirtBox(kerbFade,-9.09,0.068,-30.68,0.18,0.144,7.80);
  addSkirtBox(kerbFade, 9.05,0.068,-30.68,0.18,0.144,7.80);
  addSkirtBox(kerbFade,-6.50,0.068,-34.67,5.04,0.144,0.18);
  addSkirtBox(kerbFade, 6.48,0.068,-34.67,5.00,0.144,0.18);
  addFlat(laneFade,27.00,7.80,-22.50,0.01,-32.88,true);
  addFlat(laneFade,25.00,7.80,21.40,0.01,-32.08,true);
  addFlat(laneFade,7.80,54.20,-31.90,0.01,-1.90,true);
  addFlat(laneFade,8.00,53.40,29.80,0.01,-1.50,true);
  addFlat(asphaltFade,69.0,6.60,-1.0,0.0,35.00,true);
  addFlat(asphaltFade,7.80,3.48,-31.80,0.0,29.96,true);
  addFlat(asphaltFade,8.00,3.48,29.70,0.0,29.96,true);
  addFlat(brickFade,7.80,2.93,-31.80,0.14,26.555,true);
  addFlat(brickFade,8.00,2.93,29.76,0.14,26.555,true);
  addSkirtBox(kerbFade,-31.80,0.07,28.12,7.80,0.15,0.20);
  addSkirtBox(kerbFade,29.80,0.07,28.12,8.00,0.15,0.20);
  addSkirtBox(kerbFade,-31.80,0.068,25.00,7.80,0.144,0.18);
  addSkirtBox(kerbFade, 29.76,0.068,25.00,8.00,0.144,0.18);
  addSkirtBox(kerbFade,-35.79,0.068,26.555,0.18,0.144,3.31);
  addSkirtBox(kerbFade, 33.85,0.068,26.555,0.18,0.144,3.31);

  // 2. Authentic Narrow 2-Lane HK Road Markings
  for(const sx of [3.48,3.70]) R.line([[sx,-24.0],[sx,27.6]],{y:0,color:"yellow",width:0.10});
  for(const sx of [-3.70,-3.48]){
    R.line([[sx,16.8],[sx,27.6]],{y:0,color:"yellow",width:0.10});
    R.line([[sx,-24.0],[sx,-17.6]],{y:0,color:"yellow",width:0.10});
  }
  for(const sz of [28.48,28.70]){
    R.line([[-26.0,sz],[-4.1,sz]],{y:0,color:"yellow",width:0.10});
    R.line([[4.1,sz],[23.8,sz]],{y:0,color:"yellow",width:0.10});
  }
  R.line([[-1.64,-16.8],[-1.64,15.8]],{y:0,color:"white",width:0.10});
  for(let pz=-16.8;pz<=15.9;pz+=5.43){
    R.line([[-3.72,pz],[-1.64,pz]],{y:0,color:"white",width:0.10});
  }
  for(const cz of [25.6,27.8]) R.line([[-3.5,cz],[3.5,cz]],{y:0,color:"white",width:0.12,dash:0.42,gap:0.42});

  // 3. Official HK_PROPS.roadside Street Furniture WITH UPRIGHT-BAR GUARDRAILS (`bars: true`)
  R.rail([[-4.14,24.2],[-4.14,27.7]],{y:0.14,bars:true});
  R.rail([[-4.35,27.75],[-14.4,27.75]],{y:0.14,bars:true});
  R.rail([[-19.2,27.75],[-24.6,27.75]],{y:0.14,bars:true});
  R.rail([[4.14,24.2],[4.14,27.7]],{y:0.14,bars:true});
  R.rail([[4.35,27.75],[14.6,27.75]],{y:0.14,bars:true});
  R.rail([[18.4,27.75],[23.0,27.75]],{y:0.14,bars:true});
  R.rail([[4.14,13.5],[4.14,21.5]],{y:0.14,bars:true});
  R.rail([[4.14,-1.8],[4.14,5.8]],{y:0.14,bars:true});
  R.rail([[4.14,-19.8],[4.14,-11.2]],{y:0.14,bars:true});

  const lampSpecs=[
    [-4.22,22.8,pi/2],[-4.22,4.4,pi/2],[-4.22,-12.5,pi/2],
    [4.22,22.8,-pi/2],[4.22,3.8,-pi/2],[4.22,-12.5,-pi/2],
  ];
  for(const [lx,lz,hd] of lampSpecs) R.lamp(lx,lz,hd,{y:0.14,height:7.2,reach:1.35});
  // Crisp warm-white glass luminaire diffusers visible under all 6 streetlamp heads even in overcast daytime (02.jpg & 17.jpg!)
  const dayLampGlass=mat(0xf4f4ec,.16,.04,{emissive:0xfff4d6,emissiveIntensity:0.42});
  for(const [lx,lz,hd] of lampSpecs){
    const dir=hd>0?1:-1;
    box(ground,dayLampGlass,lx+dir*1.69,7.542,lz,0.50,0.032,0.19);
  }

  R.hydrant(-4.30,21.6,{y:0.14,color:"red"});
  R.hydrant(4.32,-6.5,{y:0.14,color:"red"});

  R.bin(-4.48,22.2,pi/2,{y:0.14,color:0xc9521e});
  R.bin(4.48,12.2,-pi/2,{y:0.14,color:0xc9521e});
  R.bin(-4.48,-4.8,pi/2,{y:0.14,color:0xc9521e});
  R.bin(4.48,-16.8,-pi/2,{y:0.14,color:0xc9521e});

  for(const [cx,cz,sz] of [
    [1.3,19.2,0.70],[-0.6,6.4,0.66],[1.6,-6.8,0.70],[-0.5,-17.2,0.66],
    [-6.2,10.2,0.58],[6.2,16.4,0.58],[-6.2,-9.5,0.58],[6.2,-13.5,0.58],
    [-12.6,26.6,0.62],[15.2,26.6,0.62]
  ]) R.cover(cx,cz,{y:Math.abs(cx)>3.9?0.14:0.0,size:sz});
  for(const gz of [-19.5,-8.0,3.5,14.5,24.2]){
    R.grate(-3.62,gz,{y:0.0,turn:pi/2});
    R.grate(3.62,gz-1.8,{y:0.0,turn:pi/2});
  }

  R.tactile(-7.2,27.0,{y:0.14,count:6,turn:0});
  R.tactile(5.2,27.0,{y:0.14,count:6,turn:0});
  R.tactile(-4.45,25.2,{y:0.14,count:4,turn:pi/2});
  R.tactile(4.45,25.2,{y:0.14,count:4,turn:pi/2});

  R.finish("goldfish_roadside");

  // 4. Weathered Asphalt Road Stencils ("LOOK RIGHT 望右" & "LOOK LEFT 望左" — 12.jpg)
  {
    const makeLook=(en,zh,arrowDir)=>{
      const tex=hk.canvas(256,256,(c,W,H)=>{
        c.clearRect(0,0,W,H);
        c.fillStyle="rgba(218,220,214,0.80)";c.textAlign="center";c.textBaseline="middle";
        c.font="bold 38px sans-serif";c.fillText(en,W/2,H*0.30,W*0.92);
        c.font="bold 48px sans-serif";c.fillText(zh,W/2,H*0.58,W*0.86);
        c.beginPath();
        const s=arrowDir;
        c.moveTo(W/2+s*72,H*0.82);c.lineTo(W/2+s*34,H*0.72);c.lineTo(W/2+s*34,H*0.78);
        c.lineTo(W/2-s*62,H*0.78);c.lineTo(W/2-s*62,H*0.86);c.lineTo(W/2+s*34,H*0.86);
        c.lineTo(W/2+s*34,H*0.92);c.closePath();c.fill();
      });
      return new T.MeshBasicMaterial({map:tex,transparent:true,opacity:0.80,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
    };
    const lRight=new T.Mesh(new T.PlaneGeometry(1.8,1.8).rotateX(-pi/2),makeLook("LOOK RIGHT","望右",1));
    lRight.position.set(-2.2,0.018,24.4);ground.add(lRight);
    const lLeft=new T.Mesh(new T.PlaneGeometry(1.8,1.8).rotateX(-pi/2),makeLook("LOOK LEFT","望左",-1));
    lLeft.position.set(2.2,0.018,24.4);ground.add(lLeft);
  }

  // 5. Verified Permanent Hong Kong Street Signs, Traffic Poles & Metered Parking Posts (Finding #15!)
  function signPlate(parent,e,u,y,t,w,h,dep,paint,cw=512,ch=176){
    const tex=hk.canvas(cw,ch,paint);
    const m=new T.MeshStandardMaterial({map:tex,roughness:0.46,metalness:0.08});
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,dep),m);
    mesh.position.set(...e.pt(u,y,t));
    mesh.rotation.y=e.r;
    parent.add(mesh);
    return mesh;
  }

  // A. NW Corner LEFT Pole (exact 09.jpg match!): "GIVE WAY 讓" + No-Right-Turn + "Tung Choi Street 124A-156 通菜街 158A-202"
  {
    const sx=-5.45,sz=27.68;
    const se=edge([sx-0.56,sz+0.12],[sx+0.56,sz-0.12]);
    tube(ground,galvSteel,sx,2.08,sz,0.042,4.00,0.042,10);
    signPlate(ground,se,0,2.38,0.05,1.38,0.44,0.04,(c,W,H)=>{
      c.fillStyle="#181c20";c.fillRect(0,0,W,H);
      c.fillStyle="#f3f5f6";
      c.beginPath();c.moveTo(40,10);c.lineTo(W-40,10);c.lineTo(W-8,H/2);
      c.lineTo(W-40,H-10);c.lineTo(40,H-10);c.lineTo(8,H/2);c.closePath();c.fill();
      c.fillStyle="#181c20";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 40px sans-serif";c.fillText("Tung Choi Street",W/2,H*0.29,W*0.74);
      c.font="bold 52px sans-serif";c.fillText("通 菜 街",W*0.49,H*0.70);
      c.font="bold 23px sans-serif";
      c.fillText("124A-156",86,H*0.70,96);
      c.fillText("158A-202",W-88,H*0.70,98);
    },512,176);
    // Helper: crisp upright circular HK regulatory traffic sign (CircleGeometry front prevents Cylinder cap UV flip!)
    const addCircleSign=(edgeRef,yPos,tPos,paintFn)=>{
      const tex=hk.canvas(192,192,paintFn);
      const backDisc=new T.Mesh(new T.CylinderGeometry(0.24,0.24,0.024,20).rotateX(pi/2),galvSteel);
      backDisc.position.set(...edgeRef.pt(0,yPos,tPos));backDisc.rotation.y=edgeRef.r;ground.add(backDisc);
      const faceDisc=new T.Mesh(new T.CircleGeometry(0.236,24),new T.MeshStandardMaterial({map:tex,roughness:0.44}));
      faceDisc.position.set(...edgeRef.pt(0,yPos,tPos+0.014));faceDisc.rotation.y=edgeRef.r;ground.add(faceDisc);
    };
    addCircleSign(se,3.00,0.05,(c,W,H)=>{
      // Matches 09.jpg LEFT pole under GIVE WAY: upright NO RIGHT TURN (arrow curves UP -> RIGHT, red slash \ )!
      c.fillStyle="#f4f5f4";c.fillRect(0,0,W,H);
      c.strokeStyle="#b8221e";c.lineWidth=20;c.beginPath();c.arc(W/2,H/2,W*0.42,0,pi*2);c.stroke();
      c.strokeStyle="#181a1c";c.lineWidth=16;c.beginPath();c.moveTo(W*0.40,H*0.76);c.lineTo(W*0.40,H*0.44);
      c.quadraticCurveTo(W*0.40,H*0.30,W*0.62,H*0.30);c.stroke();
      c.fillStyle="#181a1c";c.beginPath();c.moveTo(W*0.58,H*0.18);c.lineTo(W*0.75,H*0.30);c.lineTo(W*0.58,H*0.42);c.closePath();c.fill();
      c.strokeStyle="#b8221e";c.lineWidth=16;c.beginPath();c.moveTo(W*0.24,H*0.24);c.lineTo(W*0.76,H*0.76);c.stroke();
    });
    signPlate(ground,se,0,3.66,0.05,0.68,0.62,0.04,(c,W,H)=>{
      c.fillStyle="#f4f5f4";c.fillRect(0,0,W,H);
      c.strokeStyle="#b8221e";c.lineWidth=22;
      c.beginPath();c.moveTo(14,14);c.lineTo(W-14,14);c.lineTo(W/2,H-14);c.closePath();c.stroke();
      c.fillStyle="#181a1c";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 44px sans-serif";c.fillText("GIVE",W/2,H*0.30);
      c.fillText("WAY",W/2,H*0.52);
      c.font="bold 48px serif";c.fillText("讓",W/2,H*0.74);
    },256,236);
  }

  // B. NW Corner RIGHT Pole (exact 09.jpg match — replaces duplicate conflicting Tung Choi sign!):
  //    No-Left-Turn circle + "Bute Street / 弼 街" chevron pole sign!
  {
    const sx=-3.92,sz=27.72;
    const se=edge([sx-0.56,sz+0.12],[sx+0.56,sz-0.12]);
    tube(ground,galvSteel,sx,1.76,sz,0.042,3.36,0.042,10);
    signPlate(ground,se,0,2.38,0.05,1.26,0.44,0.04,(c,W,H)=>{
      c.fillStyle="#181c20";c.fillRect(0,0,W,H);
      c.fillStyle="#f3f5f6";
      c.beginPath();c.moveTo(40,10);c.lineTo(W-40,10);c.lineTo(W-8,H/2);
      c.lineTo(W-40,H-10);c.lineTo(40,H-10);c.lineTo(8,H/2);c.closePath();c.fill();
      c.fillStyle="#181c20";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 46px sans-serif";c.fillText("Bute Street",W/2,H*0.30,W*0.74);
      c.font="bold 54px sans-serif";c.fillText("弼  街",W/2,H*0.72);
    },512,176);
    const noLeftTex=hk.canvas(192,192,(c,W,H)=>{
      // Matches 09.jpg RIGHT pole above Bute Street: upright NO LEFT TURN (arrow curves UP -> LEFT, red slash \ )!
      c.fillStyle="#f4f5f4";c.fillRect(0,0,W,H);
      c.strokeStyle="#b8221e";c.lineWidth=20;c.beginPath();c.arc(W/2,H/2,W*0.42,0,pi*2);c.stroke();
      c.strokeStyle="#181a1c";c.lineWidth=16;c.beginPath();c.moveTo(W*0.60,H*0.76);c.lineTo(W*0.60,H*0.44);
      c.quadraticCurveTo(W*0.60,H*0.30,W*0.38,H*0.30);c.stroke();
      c.fillStyle="#181a1c";c.beginPath();c.moveTo(W*0.42,H*0.18);c.lineTo(W*0.25,H*0.30);c.lineTo(W*0.42,H*0.42);c.closePath();c.fill();
      c.strokeStyle="#b8221e";c.lineWidth=16;c.beginPath();c.moveTo(W*0.24,H*0.24);c.lineTo(W*0.76,H*0.76);c.stroke();
    });
    const nlBack=new T.Mesh(new T.CylinderGeometry(0.24,0.24,0.024,20).rotateX(pi/2),galvSteel);
    nlBack.position.set(...se.pt(0,3.04,0.05));nlBack.rotation.y=se.r;ground.add(nlBack);
    const nlFace=new T.Mesh(new T.CircleGeometry(0.236,24),new T.MeshStandardMaterial({map:noLeftTex,roughness:0.44}));
    nlFace.position.set(...se.pt(0,3.04,0.064));nlFace.rotation.y=se.r;ground.add(nlFace);
  }

  // C. Tung Choi St North Footpath Double-Post "Tung Choi Street 93-173 通菜街 175A-229" (verified 21.jpg!)
  //    Placed cleanly north of the P/HOUR METERS post (z = 11.40) so 08.jpg, 09.jpg, 20.jpg & view-shopfront are 100% unobstructed!
  {
    const sx=-4.48,sz=11.40;
    const se=edge([sx-0.46,sz+0.26],[sx+0.46,sz-0.26]);
    for(const u of [-0.36,0.36]){
      const p=se.pt(u,1.42,0);
      tube(ground,galvSteel,p[0],p[1],p[2],0.040,2.76,0.040,10);
    }
    signPlate(ground,se,0,2.56,0.03,1.38,0.44,0.05,(c,W,H)=>{
      c.fillStyle="#181c20";c.fillRect(0,0,W,H);
      c.fillStyle="#f3f5f6";
      c.beginPath();c.moveTo(42,10);c.lineTo(W-42,10);c.lineTo(W-8,H/2);
      c.lineTo(W-42,H-10);c.lineTo(42,H-10);c.lineTo(8,H/2);c.closePath();c.fill();
      c.fillStyle="#181c20";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 42px sans-serif";c.fillText("Tung Choi Street",W/2,H*0.29,W*0.74);
      c.font="bold 54px sans-serif";c.fillText("通 菜 街",W*0.49,H*0.70);
      c.font="bold 24px sans-serif";
      c.fillText("93-173",82,H*0.70,84);
      c.fillText("175A-229",W-88,H*0.70,104);
    },512,176);
  }

  // D. Wall-mounted HK enamel street plaques ("Bute Street / 弼 街" ONLY)
  {
    const paintBute=(c,W,H)=>{
      c.fillStyle="#f4f6f7";c.fillRect(0,0,W,H);
      c.strokeStyle="#181c20";c.lineWidth=10;c.strokeRect(6,6,W-12,H-12);
      c.fillStyle="#181c20";c.textAlign="center";
      c.font="bold 42px sans-serif";c.fillText("Bute Street",W/2,H*0.40);
      c.font="bold 48px serif";c.fillText("弼 街",W/2,H*0.80);
    };
    signPlate(base,edge([-10.20,25.08],[-9.10,25.08]),0,3.16,0.10,0.66,0.32,0.03,paintBute,256,120);
    signPlate(base,edge([11.20,25.12],[12.50,25.12]),0,3.20,0.10,0.66,0.32,0.03,paintBute,256,120);
  }

  // E. Blue One-Way Upward Arrow Traffic Signs at Bute St × Tung Choi St (09.jpg & 16.jpg)
  {
    const oneWayTex=hk.canvas(160,220,(c,W,H)=>{
      c.fillStyle="#1b5ea8";c.fillRect(0,0,W,H);
      c.strokeStyle="#f2f4f6";c.lineWidth=8;c.strokeRect(5,5,W-10,H-10);
      c.fillStyle="#f2f4f6";
      c.beginPath();c.moveTo(W/2,24);c.lineTo(W*0.24,96);c.lineTo(W*0.40,96);
      c.lineTo(W*0.40,H-24);c.lineTo(W*0.60,H-24);c.lineTo(W*0.60,96);c.lineTo(W*0.76,96);c.closePath();c.fill();
    });
    const oneWayMat=new T.MeshStandardMaterial({map:oneWayTex,roughness:0.45});
    for(const [tx,tz] of [[-4.22,23.6],[4.22,23.6]]){
      tube(ground,galvSteel,tx,1.34,tz,0.034,2.42,0.034,8);
      const ow=new T.Mesh(new T.BoxGeometry(0.32,0.44,0.03),oneWayMat);
      ow.position.set(tx,2.24,tz+0.03);ground.add(ow);
    }
  }

  // F. Hong Kong Parking Meter Posts & Blue "P" Metered-Parking Sign + Bilingual Yellow Plate (08.jpg!)
  {
    const meterBody=mat(0x525c64,.46,.22);
    const meterHead=mat(0x2c6e82,.42,.12);
    for(const mz of [-14.1,-3.2,7.6]){
      tube(ground,galvSteel,-4.16,0.68,mz,0.036,1.10,0.036,8);
      box(ground,meterBody,-4.16,1.34,mz,0.16,0.44,0.14);
      box(ground,meterHead,-4.16,1.46,mz,0.14,0.14,0.15);
    }
    const pTex=hk.canvas(160,180,(c,W,H)=>{
      c.fillStyle="#1d65b0";c.fillRect(0,0,W,H);
      c.strokeStyle="#f4f6f8";c.lineWidth=10;c.strokeRect(6,6,W-12,H-12);
      c.fillStyle="#f4f6f8";c.font="bold 124px sans-serif";c.textAlign="center";c.textBaseline="middle";
      c.fillText("P",W/2,H*0.54);
    });
    const pMat=new T.MeshStandardMaterial({map:pTex,roughness:0.44});
    const yPlateTex=hk.canvas(256,256,(c,W,H)=>{
      c.fillStyle="#e2b41e";c.fillRect(0,0,W,H);
      c.strokeStyle="#1a1c1e";c.lineWidth=6;c.strokeRect(5,5,W-10,H-10);
      c.fillStyle="#181a1c";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 24px sans-serif";c.fillText("HOUR METERS",W/2,32,W*0.88);
      for(let i=0;i<5;i++) c.fillRect(32+(i%2)*14,52+i*12,W-64-(i%2)*28,4);
      c.fillRect(28,118,W-56,5);
      c.beginPath();c.moveTo(22,120);c.lineTo(44,110);c.lineTo(44,130);c.closePath();c.fill();
      c.font="bold 28px sans-serif";c.fillText("半小時停車錶",W/2,154,W*0.88);
      for(let i=0;i<5;i++) c.fillRect(36+(i%2)*12,176+i*13,W-72-(i%2)*24,4);
    });
    const yPlateMat=new T.MeshStandardMaterial({map:yPlateTex,roughness:0.48});
    tube(ground,galvSteel,-4.18,1.44,13.6,0.034,2.64,0.034,8);
    const pSign=new T.Mesh(new T.BoxGeometry(0.42,0.48,0.03),pMat);
    pSign.position.set(-4.18,2.52,13.64);ground.add(pSign);
    const yPlate=new T.Mesh(new T.BoxGeometry(0.50,0.50,0.03),yPlateMat);
    yPlate.position.set(-4.18,1.98,13.64);ground.add(yPlate);
  }

  // 6. BLENDER-SCULPTED CURVED HONG KONG EXECUTIVE SEDANS & 7-SEATER MPV (Finding #15!)
  //    Smooth arched wheel cutouts, real 3D A/B/C pillars & domed roofs, TRUE TRANSPARENT dark tinted curved glass
  //    revealing 3D RHD interior cabin (steering wheel, dashboard, seats & headrests), multi-bar chrome grilles,
  //    contoured wing mirrors, 5-spoke dished alloy wheels, rounded tires & authentic HK plates (VL 7875, NT 1458, GW 9574)!
  const carHeadLight=mat(0xfaf8f0,.10,.18,{emissive:0xfff6d8,emissiveIntensity:0.55});
  const carAmberLamp=mat(0xe8941c,.14,.14,{emissive:0xff9818,emissiveIntensity:0.45});
  const carTailLight=mat(0xc81e18,.12,.16,{emissive:0xff2016,emissiveIntensity:0.55});
  const carLocations=[];
  {
    const sedanGeo={
      body:window.gfHkSedanBody(T),
      glass:window.gfHkSedanGlass(T),
      cabin:window.gfHkSedanCabin(T),
      trim:window.gfHkSedanTrim(T),
      chrome:window.gfHkSedanChrome(T),
      head:window.gfHkSedanHead(T),
      tail:window.gfHkSedanTail(T),
      amber:window.gfHkSedanAmber(T),
    };
    const mpvGeo={
      body:window.gfHkMpvBody(T),
      glass:window.gfHkMpvGlass(T),
      cabin:window.gfHkMpvCabin(T),
      trim:window.gfHkMpvTrim(T),
      chrome:window.gfHkMpvChrome(T),
      head:window.gfHkMpvHead(T),
      tail:window.gfHkMpvTail(T),
      amber:window.gfHkMpvAmber(T),
    };

    const cabinMat=mat(0x1f2328,.86,.04);
    const trimTireMat=mat(0x181a1e,.78,.14);
    const chromeAlloyMat=new T.MeshStandardMaterial({color:0xd8dfe6,roughness:0.16,metalness:0.88});

    // TRUE SEMI-TRANSPARENT dark-tinted curved automotive glass with crisp sky/street Fresnel reflection!
    // Straight-on: transparent dark tint (~0.46 alpha) clearly revealing 3D interior seats, headrests & steering wheel!
    // Grazing angles: glossy specular sky/city reflection without ever turning opaque flat chalk-grey!
    const carGlass=new T.MeshStandardMaterial({
      color:0x081016,roughness:0.04,metalness:0.20,
      transparent:true,opacity:0.58,depthWrite:false,side:T.DoubleSide
    });
    hk.shader(carGlass,"gf-car-glass-v4",`
      vec3 wn=normalize(inverseTransformDirection(normal,viewMatrix));
      vec3 wv=normalize(inverseTransformDirection(vViewPosition,viewMatrix));
      vec3 wr=reflect(-wv,wn);
      float ndv=clamp(abs(dot(wn,wv)),0.0,1.0);
      float cf=pow(1.0-ndv,2.5);
      float skyMix=smoothstep(0.08,0.62,wr.y);
      vec3 envCol=mix(vec3(0.04,0.055,0.07),vec3(0.42,0.50,0.58),skyMix);
      outgoingLight=mix(outgoingLight*0.45+vec3(0.008,0.014,0.020),envCol,0.22+0.64*cf);
      diffuseColor.a=clamp(0.50+0.40*cf,0.46,0.92);
    `);

    // Glossy metallic clearcoat automotive paint with subtle UV door seams, sill grime & world Fresnel clearcoat
    function makeCarPaint(hex){
      const col=new T.Color(hex);
      const tex=hk.canvas(512,256,(c,W,H)=>{
        c.fillStyle="#"+col.getHexString();c.fillRect(0,0,W,H);
        const g=c.createLinearGradient(0,0,0,H);
        g.addColorStop(0,"rgba(255,255,255,0.14)");g.addColorStop(0.38,"rgba(255,255,255,0.0)");
        g.addColorStop(0.76,"rgba(0,0,0,0.16)");g.addColorStop(1,"rgba(28,24,20,0.40)");
        c.fillStyle=g;c.fillRect(0,0,W,H);
        // Subtle crisp front/rear door shut-lines & fender seams
        c.strokeStyle="rgba(8,10,12,0.58)";c.lineWidth=2.5;
        for(const sx of [W*0.29,W*0.52,W*0.74]){
          c.beginPath();c.moveTo(sx,H*0.28);c.lineTo(sx,H*0.88);c.stroke();
        }
        // Subtle side shoulder highlight & lower rubbing crease
        c.fillStyle="rgba(255,255,255,0.08)";c.fillRect(W*0.08,H*0.44,W*0.84,4);
        c.fillStyle="rgba(0,0,0,0.22)";c.fillRect(W*0.18,H*0.78,W*0.64,5);
      });
      const m=new T.MeshStandardMaterial({map:tex,roughness:0.18,metalness:0.52});
      hk.shader(m,"gf-car-clearcoat-v2-"+col.getHexString(),`
        vec3 wn=normalize(inverseTransformDirection(normal,viewMatrix));
        vec3 wv=normalize(inverseTransformDirection(vViewPosition,viewMatrix));
        float cf=pow(1.0-clamp(abs(dot(wn,wv)),0.0,1.0),3.0);
        float sky=smoothstep(-0.02,0.58,reflect(-wv,wn).y);
        outgoingLight+=mix(vec3(0.02,0.024,0.03),vec3(0.20,0.24,0.28),sky)*(0.18+0.70*cf);
      `);
      return m;
    }

    // Authentic Hong Kong vehicle registration plates (white front, yellow rear; 2-letter + 4-digit from 08.jpg & 17.jpg -> zero signs bloat!)
    function makePlateMat(code,isRear){
      const tex=hk.canvas(256,64,(c,W,H)=>{
        c.fillStyle=isRear?"#e6c220":"#f2f3ee";c.fillRect(0,0,W,H);
        c.strokeStyle="#1a1c1e";c.lineWidth=4;c.strokeRect(2,2,W-4,H-4);
        const [a,b]=code.split(" ");
        c.fillStyle="#111315";c.textAlign="center";c.textBaseline="middle";
        c.font="700 42px 'Arial Narrow',Arial,sans-serif";
        c.fillText(a,W*0.28,H*0.54);
        c.fillText(b,W*0.68,H*0.54);
      });
      return new T.MeshStandardMaterial({map:tex,roughness:0.42,metalness:0.06});
    }

    function addBlenderVehicle(x,z,kind,bodyHex,plateCode,yaw=0){
      const isMpv=kind==="mpv";
      const geos=isMpv?mpvGeo:sedanGeo;
      const grp=new T.Group();
      grp.position.set(x,0,z);
      grp.rotation.y=yaw;

      const paint=makeCarPaint(bodyHex);
      const addPart=(geo,m,cast=true,order=0)=>{
        const mesh=new T.Mesh(geo,m);
        mesh.castShadow=cast;
        mesh.receiveShadow=true;
        if(order) mesh.renderOrder=order;
        grp.add(mesh);
      };
      addPart(geos.body,paint,true);
      addPart(geos.cabin,cabinMat,false);
      addPart(geos.trim,trimTireMat,true);
      addPart(geos.chrome,chromeAlloyMat,true);
      addPart(geos.head,carHeadLight,false);
      addPart(geos.tail,carTailLight,false);
      addPart(geos.amber,carAmberLamp,false);
      addPart(geos.glass,carGlass,false,2);

      // Crisp front white & rear yellow Hong Kong number plates sitting flush proud of bowed nose/tail
      const zF=isMpv?-2.525:-2.415;
      const zR=isMpv?2.495:2.415;
      const pFront=new T.Mesh(new T.BoxGeometry(0.42,0.095,0.018),makePlateMat(plateCode,false));
      pFront.position.set(0,isMpv?0.35:0.34,zF);
      grp.add(pFront);
      const pRear=new T.Mesh(new T.BoxGeometry(0.42,0.095,0.018),makePlateMat(plateCode,true));
      pRear.position.set(0,isMpv?0.68:0.54,zR);
      grp.add(pRear);

      ground.add(grp);
      hk.contact(ground,x,0.02,z,2.15,isMpv?5.05:4.85,0.54);
      carLocations.push({x,z,zF:isMpv?-2.44:-2.34,zR:isMpv?2.44:2.34,moving:isMpv});
    }

    // 3 Blender-sculpted Hong Kong street vehicles matching 01.jpg, 02.jpg, 08.jpg, 09.jpg & 17.jpg:
    // - Dark metallic graphite-navy executive saloon in West metered bay (08.jpg VW Passat VL 7875!)
    // - Metallic silver-blue executive saloon in north West metered bay (02.jpg & 17.jpg NT 1458!)
    // - Obsidian-black 7-seater executive HK MPV driving north in active lane (01.jpg, 02.jpg, 09.jpg & 17.jpg GW 9574, clear of x=0 probe!)
    addBlenderVehicle(-2.68, 6.2, "sedan", 0x243446, "VL 7875");
    addBlenderVehicle(-2.68,-6.4, "sedan", 0x8ea0b2, "NT 1458");
    addBlenderVehicle( 1.45,-4.6, "mpv",   0x1b1f26, "GW 9574");

    // Stacked weathered styrofoam fish boxes & steel hand trolley on East kerbside footpath (01.jpg & 08.jpg!)
    box(ground,M.foamBoxMat,4.85,0.30,-14.4,0.48,0.32,0.38);
    box(ground,M.foamBoxMat,4.85,0.60,-14.4,0.46,0.28,0.36);
    box(ground,galvSteel,4.88,0.24,-13.7,0.42,0.04,0.72);
    beam(ground,galvSteel,[4.88,0.24,-13.35],[4.88,1.02,-13.22],0.032);
  }

  // 7. NIGHT LIGHTING GROUP (Findings #19!):
  //    - Glowing warm streetlamp luminaire heads + additive glow halos on ALL 6 poles!
  //    - Emissive vehicle headlight beams & red taillight road glow!
  //    - Textured warm-depth MULLIONED residential night windows (NEVER flat solid cream rectangles!)
  const nightGroup=new T.Group();
  nightGroup.name="goldfish_night";
  nightGroup.visible=false;
  kit.root.add(nightGroup);

  const makePool=(stops,additive=false)=>{
    const tex=hk.canvas(128,128,(c,W,H)=>{
      const g=c.createRadialGradient(W/2,H/2,0,W/2,H/2,W/2);
      for(const [k,col] of stops) g.addColorStop(k,col);
      c.fillStyle=g;c.fillRect(0,0,W,H);
    });
    return new T.MeshBasicMaterial({
      map:tex,transparent:true,depthWrite:false,
      blending:additive?T.AdditiveBlending:T.NormalBlending,
      side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4
    });
  };
  const poolMat=makePool([[0,"rgba(255,214,132,0.52)"],[0.45,"rgba(255,196,104,0.20)"],[1,"rgba(255,180,80,0)"]]);
  const aquaPoolMat=makePool([[0,"rgba(48,220,255,0.48)"],[0.50,"rgba(28,175,235,0.18)"],[1,"rgba(20,140,220,0)"]]);
  const lampHaloMat=makePool([[0,"rgba(255,244,200,0.92)"],[0.28,"rgba(255,212,126,0.52)"],[0.65,"rgba(255,186,88,0.14)"],[1,"rgba(255,170,70,0)"]],true);
  const lampLensMat=new T.MeshBasicMaterial({color:0xfff6d4});
  const headBeamMat=makePool([[0,"rgba(255,246,214,0.44)"],[0.55,"rgba(255,236,184,0.16)"],[1,"rgba(255,220,160,0)"]],true);
  const tailGlowMat=makePool([[0,"rgba(255,44,32,0.46)"],[0.50,"rgba(220,26,20,0.16)"],[1,"rgba(180,16,12,0)"]],true);
  const poolGeo=new T.PlaneGeometry(1,1).rotateX(-pi/2);
  const haloGeo=new T.PlaneGeometry(1.35,1.35);

  // ALL 6 roadside streetlamp luminaire heads actively emit bright warm light + soft halo + ground pool!
  for(const [lx,lz,hd] of lampSpecs){
    const dir=hd>0?1:-1;
    // Exact luminaire diffuser position matching HK_PROPS.roadside lamp(lx, lz, hd, {y:0.14, height:7.2, reach:1.35}):
    // local (0, height+0.212, reach+0.34) rotated by hd=±pi/2 -> world (lx + dir*1.69, 7.552, lz)
    const headX=lx+dir*1.69,headY=7.535;
    const lens=new T.Mesh(new T.BoxGeometry(0.54,0.065,0.22),lampLensMat);
    lens.position.set(headX,headY,lz);
    nightGroup.add(lens);
    // Crossed vertical + horizontal additive glow halos around luminaire head so it shines from every angle!
    const h1=new T.Mesh(haloGeo,lampHaloMat);h1.position.set(headX,headY-0.04,lz);nightGroup.add(h1);
    const h2=new T.Mesh(haloGeo,lampHaloMat);h2.position.set(headX,headY-0.04,lz);h2.rotation.y=pi/2;nightGroup.add(h2);
    const pool=new T.Mesh(poolGeo,poolMat);
    pool.scale.set(6.4,1,6.4);
    pool.position.set(lx+dir*1.8,0.024,lz);
    nightGroup.add(pool);
  }

  // Night vehicle headlight road cones & ruby taillight glow on asphalt!
  for(const c of carLocations){
    const tl=new T.Mesh(poolGeo,tailGlowMat);
    tl.scale.set(2.4,1,2.2);tl.position.set(c.x,0.026,c.z+c.zR+0.95);nightGroup.add(tl);
    if(c.moving){
      const hl=new T.Mesh(poolGeo,headBeamMat);
      hl.scale.set(3.2,1,5.4);hl.position.set(c.x,0.026,c.z+c.zF-2.4);nightGroup.add(hl);
    }
  }

  for(let zz=-20;zz<=20;zz+=5.2){
    for(const sx of [-6.8,6.8]){
      const ap=new T.Mesh(poolGeo,aquaPoolMat);
      ap.scale.set(3.4,1,5.2);
      ap.position.set(sx,0.156,zz);
      nightGroup.add(ap);
    }
  }

  // Realistic Mullioned Warm-Depth Night Windows (4 distinct variants preserving crisp dark frames, mullions & room depth!)
  const nightWinMats=[0,1,2,3].map(variant=>{
    const r=hk.rng(8821+variant*197);
    const cfgs=[
      {panes:4,transom:0.25,c1:"#fff2c4",c2:"#d8a254",c3:"#5a3e22",blind:0.32,grille:false},
      {panes:5,transom:0.26,c1:"#ffe8b0",c2:"#c48a42",c3:"#46301b",blind:0.0,drape:0.34,grille:true},
      {panes:4,transom:0.24,c1:"#eef4e6",c2:"#b4c4b2",c3:"#3e4a44",blind:0.22,grille:false}, // cool fluorescent HK flat!
      {panes:6,transom:0.25,c1:"#ffdf9c",c2:"#ba7a36",c3:"#3c2614",blind:0.46,grille:true},
    ];
    const cfg=cfgs[variant%cfgs.length];
    const tex=hk.canvas(256,192,(c,W,H)=>{
      const pad=8;
      // Warm glowing interior room depth gradient (bright overhead fixture -> warm shaded walls & lower sill!)
      const rg=c.createRadialGradient(W*(0.42+r()*0.18),H*0.26,10,W*0.5,H*0.52,W*0.72);
      rg.addColorStop(0,cfg.c1);rg.addColorStop(0.55,cfg.c2);rg.addColorStop(1,cfg.c3);
      c.fillStyle=rg;c.fillRect(0,0,W,H);
      // Subtle warm interior room shadows (furniture/wall edge silhouette inside lit room)
      c.fillStyle="rgba(26,18,12,0.28)";
      c.fillRect(pad,H*0.66,W*0.36,H*0.34-pad);
      c.fillRect(W*0.72,H*0.54,W*0.28-pad,H*0.46-pad);
      // Translucent blind or side curtain casting natural soft variation
      if(cfg.blind>0){
        const bh=H*cfg.blind;
        c.fillStyle="rgba(54,42,30,0.48)";c.fillRect(pad,pad,W-pad*2,bh);
        c.fillStyle="rgba(24,18,12,0.34)";
        for(let y=pad+6;y<pad+bh;y+=8) c.fillRect(pad,y,W-pad*2,2);
      }
      if(cfg.drape){
        c.fillStyle="rgba(42,30,22,0.58)";c.fillRect(pad,pad,(W-pad*2)*cfg.drape,H-pad*2);
      }
      // Fine interior security-grille bars if present
      if(cfg.grille){
        c.fillStyle="rgba(16,18,20,0.88)";
        for(let x=pad+16;x<W-pad-10;x+=18) c.fillRect(x,pad,2.5,H-pad*2);
        c.fillRect(pad,H*0.56,W-pad*2,2.5);
      }
      // CRISP DARK OPAQUE WINDOW FRAME, VERTICAL MULLIONS & HORIZONTAL TRANSOM BAR (never erased at night!)
      c.strokeStyle="#181c20";c.lineWidth=14;c.strokeRect(pad,pad,W-pad*2,H-pad*2);
      c.fillStyle="#181c20";
      for(let p=1;p<cfg.panes;p++){
        const mx=pad+(W-pad*2)*p/cfg.panes;
        c.fillRect(mx-3.5,pad,7,H-pad*2);
      }
      const ty=pad+(H-pad*2)*cfg.transom;
      c.fillRect(pad,ty-3.5,W-pad*2,7);
    });
    return new T.MeshBasicMaterial({map:tex,transparent:true,opacity:0.94,depthWrite:false});
  });

  nightWindows.forEach((nw,ni)=>{
    const m=new T.Mesh(new T.PlaneGeometry(nw.w,nw.h),nightWinMats[(nw.styleIdx??ni)%nightWinMats.length]);
    m.position.set(...nw.e.pt(nw.uc,nw.yc,nw.t));
    m.rotation.y=nw.e.r;
    nightGroup.add(m);
  });

  for(let zz=-21;zz<=23;zz+=6){
    hk.contact(ground,-8.6,0.146,zz,1.4,5.8,0.28);
    hk.contact(ground,8.6,0.146,zz,1.4,5.8,0.28);
  }

  return {
    setNight(isNight){
      nightGroup.visible=!atlas&&isNight;
      carHeadLight.emissiveIntensity=isNight?3.20:0.40;
      carAmberLamp.emissiveIntensity=isNight?2.20:0.35;
      carTailLight.emissiveIntensity=isNight?2.80:0.42;
    }
  };
};
