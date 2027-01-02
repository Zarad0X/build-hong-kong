// 淺水灣影灣園 · The Repulse Bay — Close-tier Subtropical Woodland (HK_PROPS.garden),
// Sculpted Palms & Chunky Courtyard Fan Palms, Craggy Taihu Rockery, Chinese Bridge Railings,
// Mid-Wall Clipped Hedge, Car Park Bougainvillea Cascades & Repulse Bay Road (HK_PROPS.roadside).
// Loaded ONLY for mapExterior & viewer (ZERO distant "map" leakage).
window.repulseBayLandscape=(kit,ctx)=>{
  const {T,hk,pi,mat,box,body,base,roof,ground}=kit;
  const {isViewer,cyl,colGrey,teakWood,bridgeRed,bronzeMetal,redBloom,Y,wallEdgeA,wallEdgeB,cpAng,cpPt,roadPts,hillHeight}=ctx;

  // =========================================================================
  // 1. OFFICIAL HK_PROPS.garden SUBTROPICAL WOODLAND, NORFOLK PINES, SHRUBS & FERNS
  //    Podium-deck gardens (base) vs street/hillside gardens (ground, < 20 m on mapExterior -> terrain 0/0!)
  // =========================================================================
  const g=window.HK_PROPS.garden({group:ground,seed:"repulse-bay"});
  const gp=window.HK_PROPS.garden({group:base,seed:"repulse-bay-podium"});
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const rSeed=hk.rng(19890623);

  // Iconic Norfolk Island Pines east of The Verandah portico (02.jpg & 03.jpg — clear of twin stairs!)
  gp.norfolk(35.2,Y.arcade+0.12,49.4,15.5,{age:0.72,spread:4.8,bare:0.18,seed:11});
  gp.norfolk(44.2,Y.arcade+0.12,50.4,12.2,{age:0.58,spread:3.8,bare:0.20,seed:12});

  // Zarad0X Fix #3 & #35 (02/03/05/07.jpg!): DENSE SUBTROPICAL CANOPY SCREENING FRONT GARDEN & ARCADE
  // Removed center balustrade trees blocking 05.jpg sightline to Feng Shui Hole (#35) + trimmed deeply overlapped duplicates!
  const westPodiumWoods=[
    [-26.5,Y.arcade+0.1,42.0,14.2,"big",11.8,1],
    [-40.5,Y.arcade+0.1,34.0,14.6,"big",12.2,3],
    [-48.0,Y.arcade+0.1,37.0,15.0,"feather",12.2,4],
    [-34.5,Y.arcade+0.1,47.0,14.0,"olive",11.8,9],
    [-19.0,Y.arcade+0.1,41.0,12.6,"big",10.4,13],
    [-21.5,Y.arcade+0.1,54.0,11.2,"olive",9.2,21],
    [40.5,Y.arcade+0.1,50.5,13.0,"big",10.4,18],
    [40.0,Y.arcade+0.1,41.0,12.6,"olive",10.2,22],
    [72.5,Y.arcade+0.1,44.0,12.8,"big",10.4,20],
    [76.0,Y.arcade+0.1,30.5,12.8,"olive",10.2,24]
  ];
  for(const [tx,ty,tz,th,kind,spread,s] of westPodiumWoods){
    gp.broadleaf(tx,ty,tz,th,{kind,spread,seed:100+s});
  }
  const westSlopeWoods=[
    [-57.5,3.0,39.0,14.4,"olive",12.2,22],
    [-60.0,2.0,24.0,14.0,"big",11.8,23],
    [-44.5,4.0,58.0,13.0,"olive",11.4,26],
    [-32.5,4.0,60.5,11.8,"big",10.4,27],
    [-63.5,0.6,45.0,13.4,"big",11.6,28],
    // Dense East flank & Car Park Repulse Bay Road woodland screening (03.jpg right foreground!)
    [82.5,3.6,36.0,13.8,"big",11.4,34],
    [84.0,3.4,20.0,14.0,"olive",11.4,35],
    [78.0,2.2,47.0,12.4,"olive",10.2,37]
  ];
  for(const [tx,ty,tz,th,kind,spread,s] of westSlopeWoods){
    g.broadleaf(tx,ty,tz,th,{kind,spread,seed:140+s});
  }

  // Dense Poolside, Middle Arcade, East Deck & Tower Piloti-Base screening trees (02.jpg & 03.jpg!)
  gp.broadleaf(-53.5,Y.poolDeck+0.12,-14.0,11.6,{kind:"big",spread:9.2,seed:201});
  gp.broadleaf(-48.5,Y.poolDeck+0.12,-21.8,12.2,{kind:"olive",spread:9.6,seed:202});
  gp.broadleaf(-36.5,Y.poolDeck+0.12,-22.2,11.6,{kind:"feather",spread:9.0,seed:206});
  gp.broadleaf(-10.5,Y.poolDeck+0.12,-18.5,11.0,{kind:"olive",spread:8.8,seed:207});
  gp.broadleaf(-56.5,Y.poolDeck+0.12,-4.0,11.2,{kind:"big",spread:9.0,seed:208});
  gp.broadleaf(2.0,15.72,-4.2,10.8,{kind:"big",spread:8.6,seed:216});
  gp.broadleaf(9.2,15.72,-3.8,10.4,{kind:"olive",spread:8.2,seed:203});
  gp.broadleaf(20.4,15.72,-5.2,10.4,{kind:"big",spread:8.2,seed:204});
  gp.broadleaf(10.5,15.72,-12.6,11.0,{kind:"feather",spread:8.6,seed:205});
  gp.broadleaf(20.2,15.72,-12.4,10.8,{kind:"big",spread:8.4,seed:209});
  // Lush upper Chinese Garden terrace canopy clothing the plain grey upper backdrop in 12.jpg (#42!)
  gp.broadleaf(15.6,21.32,-17.2,10.4,{kind:"big",spread:8.6,seed:231});
  gp.broadleaf(21.4,21.32,-16.8,11.2,{kind:"olive",spread:8.8,seed:232});
  gp.broadleaf(12.2,21.32,-17.6,8.8,{kind:"feather",spread:7.2,seed:233});
  // East retaining-wall deck & east Marquee flank dense foliage screening lower Nicholson base (02/03.jpg right!)
  gp.broadleaf(30.5,Y.eastDeck+0.12,-2.2,9.8,{kind:"olive",spread:7.8,seed:217});
  gp.broadleaf(52.5,Y.eastDeck+0.12,-2.2,9.8,{kind:"big",spread:7.8,seed:218});
  gp.broadleaf(66.5,Y.eastDeck+0.12,-4.0,9.6,{kind:"olive",spread:7.6,seed:223});
  gp.broadleaf(75.5,Y.eastDeck+0.12,-3.0,10.6,{kind:"big",spread:8.4,seed:222});
  gp.broadleaf(79.5,Y.arcade+0.12,15.0,12.8,{kind:"big",spread:9.4,seed:220});
  gp.broadleaf(80.5,Y.arcade+0.12,35.5,12.4,{kind:"olive",spread:9.2,seed:221});
  // Sparse rooftop shrubs beside Nicholson mechanical box (Finding #2, 02.jpg!)
  gp.broadleaf(48.5,Y.nichRoof+0.25,-14.2,2.6,{kind:"shrub",spread:2.8,seed:225});
  gp.broadleaf(51.2,Y.nichRoof+0.25,-14.8,2.2,{kind:"shrub",spread:2.4,seed:226});

  // Finding #19 (12.jpg): Chinese Rockery Garden — STRICTLY CLEAR of bridge (x in [12.4, 16.6]) so ZERO grass pokes through!
  const gardenFerns=[
    [7.2,-13.8],[9.5,-13.4],[11.4,-13.0],[17.6,-13.2],[20.2,-13.4],[22.0,-12.2],
    [7.4,-8.6],[8.8,-6.2],[10.4,-3.2],[18.6,-3.4],[20.8,-6.8],[21.8,-9.6],
    [8.2,-1.8],[11.6,-1.6],[17.8,-1.8],[21.2,-2.2]
  ];
  for(let i=0;i<gardenFerns.length;i++){
    const [fx,fz]=gardenFerns[i];
    gp.fern(fx,15.74,fz,1.35+(i%3)*0.22,{fronds:10,seed:300+i});
    if(i%2===0) gp.clump(fx+(fx<14.5?-0.4:0.4),15.74,fz+0.35,"grass",0.85,{seed:320+i});
  }

  // Finding #19 & #42 (12.jpg): Rugged, craggy DARK weathered porous Hong Kong granite/karst rockery & wet stream boulders!
  // Uses true 3D finite-difference micro-bump normal perturbation + deep porous crevices + dark-olive moss (ZERO clay clouds or flat tris!)
  const karstMat=mat(0x36342f,.95,.03);
  hk.shader(karstMat,"rb-karst-8",`
    vec3 kn=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);
    vec3 kp=hkPos;
    vec3 tw=pow(abs(kn),vec3(3.0)); tw/=(tw.x+tw.y+tw.z+1e-4);
    // Multi-octave craggy porous karst heightfield sampled in triplanar world metres
    float h0=rkF(kp,tw);
    float eps=0.045;
    float hx=rkF(kp+vec3(eps,0.,0.),tw)-h0;
    float hy=rkF(kp+vec3(0.,eps,0.),tw)-h0;
    float hz=rkF(kp+vec3(0.,0.,eps),tw)-h0;
    // Perturb lighting normal strongly with micro-rock crags & porous pits so sunlight carves crisp jagged rock relief!
    vec3 bumpN=normalize(kn-vec3(hx,hy,hz)*7.5);
    vec3 sunD=normalize(vec3(.45,.78,.42));
    float microLit=clamp(dot(bumpN,sunD)*0.72+0.36,0.16,1.15);
    float n1=rkV(kp.xz*1.8)*tw.y+rkV(kp.xy*1.8)*tw.z+rkV(kp.zy*1.8)*tw.x;
    float n2=rkV(kp.xz*6.4+3.1)*tw.y+rkV(kp.xy*6.4+3.1)*tw.z+rkV(kp.zy*6.4+3.1)*tw.x;
    float n3=rkV(kp.xz*19.0+7.2)*tw.y+rkV(kp.xy*19.0+7.2)*tw.z+rkV(kp.zy*19.0+7.2)*tw.x;
    float grit=rkV(kp.xz*52.0)*tw.y+rkV(kp.xy*52.0)*tw.z+rkV(kp.zy*52.0)*tw.x;
    // Deep pitted porous pockets & weathered charcoal-umber granite crevices (matching 12.jpg dark wet rockery!)
    float cavity=smoothstep(0.18,0.68,h0);
    float pores=mix(0.58,1.08,smoothstep(0.22,0.72,n3*0.65+grit*0.35));
    float damp=mix(0.32,1.0,smoothstep(15.72,16.45,kp.y));
    vec3 darkGranite=mix(vec3(.11,.105,.095),vec3(.29,.27,.235),clamp(n1*.55+h0*.45,0.,1.));
    vec3 rockCol=darkGranite*mix(0.55,1.08,cavity)*pores*microLit*damp;
    // Wet glossy sheen along the lower water-splashed boulder band
    float wetBand=1.-smoothstep(15.78,16.24,kp.y);
    rockCol+=vec3(.045,.052,.048)*wetBand*pow(clamp(dot(bumpN,normalize(vec3(.25,.85,.45))),0.,1.),6.0);
    // Rich deep emerald-olive moss & damp lichen clinging organically to crevices & upper ledges
    float mossField=bumpN.y*0.76+n2*0.42+n3*0.22-0.36;
    float mossMask=smoothstep(0.16,0.52,mossField)*smoothstep(15.80,16.32,kp.y);
    vec3 mossCol=mix(vec3(.045,.105,.025),vec3(.15,.25,.055),clamp(n2*.5+n3*.5,0.,1.))*microLit*(.82+.32*grit);
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=mix(rockCol,mossCol,mossMask*0.80)*clamp(lum*1.12,0.42,1.25);
  `,{},`
    uniform mat4 hkLocal;
    float rkH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float rkV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(rkH(i),rkH(i+vec2(1.,0.)),f.x),mix(rkH(i+vec2(0.,1.)),rkH(i+vec2(1.,1.)),f.x),f.y);}
    float rkTri(vec3 p,vec3 tw,float sc){
      return rkV(p.xz*sc)*tw.y+rkV(p.xy*sc)*tw.z+rkV(p.zy*sc)*tw.x;
    }
    float rkF(vec3 p,vec3 tw){
      float a=1.-abs(rkTri(p,tw,2.4)*2.-1.);
      float b=1.-abs(rkTri(p+3.7,tw,6.8)*2.-1.);
      float c=rkTri(p+9.2,tw,18.5);
      float d=rkTri(p+1.9,tw,44.0);
      return a*0.44+b*0.30+c*0.18+d*0.08;
    }
  `);
  function makeCraggyBoulderGeo(radius,seed,flatness=1.0){
    const wSeg=radius<0.85?12:22, hSeg=radius<0.85?9:16;
    const geo=new T.SphereGeometry(radius,wSeg,hSeg);
    const pa=geo.attributes.position;
    for(let v=0;v<pa.count;v++){
      const vx=pa.getX(v), vy=pa.getY(v), vz=pa.getZ(v);
      const len=Math.hypot(vx,vy,vz)||1;
      const ux=vx/len, uy=vy/len, uz=vz/len;
      // Sharp ridged multi-octave karst strata & stepped crags (zero smooth balloon look, zero unshared flat tris!)
      const r1=1.0-Math.abs(Math.sin(ux*3.1+uz*2.6+seed)*Math.cos(uy*2.7-ux*1.9+seed*0.6));
      const r2=1.0-Math.abs(Math.cos(ux*6.4-uz*5.8+seed*1.3)*Math.sin(uy*5.5+uz*4.1));
      const r3=Math.sin(ux*11.2+uy*9.6-uz*10.8+seed*2.1);
      const stepY=Math.floor((uy+1.2)*4.5)/4.5;
      const ledge=0.09*Math.sin(stepY*8.0+ux*3.0+seed);
      const rScale=0.72+0.34*r1+0.17*r2+0.065*r3+ledge;
      pa.setXYZ(v,vx*rScale,vy*rScale*flatness,vz*rScale);
    }
    geo.computeVertexNormals();
    const na=geo.attributes.normal;
    for(let iy=0;iy<=hSeg;iy++){
      const i0=iy*(wSeg+1), i1=i0+wSeg;
      const nx=na.getX(i0)+na.getX(i1), ny=na.getY(i0)+na.getY(i1), nz=na.getZ(i0)+na.getZ(i1);
      const nl=Math.hypot(nx,ny,nz)||1;
      na.setXYZ(i0,nx/nl,ny/nl,nz/nl); na.setXYZ(i1,nx/nl,ny/nl,nz/nl);
    }
    return geo;
  }
  function addKarstCluster(cx,cz,baseW,peakH,seed){
    const kr=hk.rng(seed);
    const nRocks=4;
    for(let i=0;i<nRocks;i++){
      const gRaw=makeCraggyBoulderGeo(baseW*(0.46+kr()*0.34),seed+i*17.3,0.88+kr()*0.44);
      const rm=new T.Mesh(gRaw,karstMat);
      const ang=i*2.1+seed;
      const rad=(i===0?0:baseW*0.44*(0.5+kr()*0.55));
      rm.position.set(cx+Math.cos(ang)*rad, 15.72+peakH*(i===0?0.46:0.20+kr()*0.36), cz+Math.sin(ang)*rad);
      rm.rotation.set(kr()*0.35,kr()*pi*2,kr()*0.30);
      rm.scale.set(0.90+kr()*0.38, 0.92+kr()*0.58, 0.86+kr()*0.36);
      base.add(rm);
    }
  }
  // Towering rugged dark weathered karst rockeries framing the dark reflective koi stream (12.jpg!)
  addKarstCluster(8.4,-11.8,2.0,3.2,1201);
  addKarstCluster(11.0,-14.0,2.2,4.0,1202);
  addKarstCluster(18.8,-13.6,2.2,3.8,1203);
  addKarstCluster(21.2,-9.8,1.9,3.0,1204);
  addKarstCluster(19.6,-5.8,1.7,2.4,1205);
  addKarstCluster(8.8,-5.2,1.6,2.1,1206);
  // Half-submerged jagged dark wet river-stone clusters + lush arching ferns softening shoreline entry into water (#42, 12.jpg!)
  const streamBankPts=[
    [12.4,-3.8,0.52],[12.9,-5.0,0.44],[12.1,-6.5,0.58],[12.6,-8.2,0.48],[12.2,-9.9,0.54],
    [16.7,-3.9,0.50],[16.2,-5.3,0.46],[17.0,-6.9,0.60],[16.4,-8.6,0.48],[16.9,-10.2,0.56],
    [11.1,-4.4,0.66],[18.0,-4.6,0.70],[11.6,-5.6,0.46],[17.4,-5.9,0.48]
  ];
  for(let i=0;i<streamBankPts.length;i++){
    const [rx,rz,rr]=streamBankPts[i];
    const rb=new T.Mesh(makeCraggyBoulderGeo(rr*1.12,1500+i*13,0.48),karstMat);
    rb.position.set(rx,15.80,rz);
    rb.rotation.y=i*1.7;
    base.add(rb);
    gp.fern(rx+(rx<14.5?-0.35:0.35),15.96,rz,0.88+(i%3)*0.16,{fronds:8,seed:1550+i});
  }
  // Abundant lush overhanging broadleaf shrubs & dark-green ferns cloaking the rockery ledges beside the bridge (#42, 12.jpg!)
  const rockTuftRng=g.near("rock-tufts");
  const rockLedges=[
    [10.4,16.8,-5.4],[11.4,17.3,-7.2],[11.8,17.9,-9.6],[12.2,18.5,-11.8],
    [17.6,16.9,-5.2],[17.2,17.4,-7.0],[18.0,18.1,-9.4],[17.4,18.7,-11.6],
    [10.8,18.2,-10.8],[18.6,17.6,-7.8]
  ];
  for(let li=0;li<rockLedges.length;li++){
    const [tx,ty,tz]=rockLedges[li];
    for(let k=0;k<7;k++){
      gp.clip(V(tx+(rockTuftRng()-0.5)*1.4,ty+(rockTuftRng()-0.5)*0.9,tz+(rockTuftRng()-0.5)*1.2),V(0,0.65,0.76).normalize(),0.50+rockTuftRng()*0.18,0.62+0.34*rockTuftRng(),rockTuftRng,0.34);
    }
    gp.fern(tx,ty-0.25,tz+0.35,1.05+(li%2)*0.22,{fronds:9,seed:1620+li});
  }

  // Cascading green vine curtains spilling over the top lip & flanking walls of the Chinese Garden (#37, 12.jpg!)
  const hedgeRng=g.near("front-hedge");
  for(let vx=6.0;vx<=23.5;vx+=0.75){
    for(let j=0;j<7;j++){
      const oy=-0.15-hedgeRng()*2.4;
      gp.clip(V(vx+(hedgeRng()-0.5)*0.5,21.2+oy,-15.45+hedgeRng()*0.36),V(0,0.2,0.98).normalize(),0.62,0.74+0.25*hedgeRng(),hedgeRng,0.34);
    }
  }
  for(let vz=-14.8;vz<=-4.2;vz+=1.15){
    for(let j=0;j<4;j++){
      const oy=16.8+hedgeRng()*3.8;
      gp.clip(V(5.55+hedgeRng()*0.25,oy,vz+(hedgeRng()-0.5)*0.5),V(0.98,0.2,0).normalize(),0.58,0.74,hedgeRng,0.34);
      gp.clip(V(23.45-hedgeRng()*0.25,oy,vz+(hedgeRng()-0.5)*0.5),V(-0.98,0.2,0).normalize(),0.58,0.74,hedgeRng,0.34);
    }
  }

  // Slender Dark Cedar Chinese Lattice Railings stepping over the narrow 1.56 m arched timber bridge (#42, 12.jpg!)
  const nBrSteps=8;
  for(const side of [-0.76, 0.76]){
    const rx=14.5+side;
    for(let s=0;s<nBrSteps;s++){
      const u0=s/nBrSteps, u1=(s+1)/nBrSteps, um=(u0+u1)/2;
      const z0=-10.6+7.6*u0, z1=-10.6+7.6*u1, zm=-10.6+7.6*um;
      const y0=15.96+0.72*Math.sin(pi*u0), y1=15.96+0.72*Math.sin(pi*u1), ym=15.96+0.72*Math.sin(pi*um);
      cyl(base,bronzeMetal,rx,y0,z0,0.048,0.048,0.08,8);
      box(base,bridgeRed,rx,y0+0.48,z0,0.065,0.88,0.065);
      const dz=z1-z0, dy=y1-y0, segL=Math.hypot(dz,dy);
      const tilt=Math.atan2(dy,dz);
      for(const ryOff of [0.86, 0.72, 0.20]){
        const bar=new T.Mesh(new T.BoxGeometry(0.055,0.05,segL+0.04),bridgeRed);
        bar.position.set(rx,ym+ryOff,zm);
        bar.rotation.x=-tilt;
        base.add(bar);
      }
      for(let b=1;b<=3;b++){
        const f=b/4;
        box(base,bridgeRed,rx,(y0+(y1-y0)*f)+0.46,z0+dz*f,0.032,0.54,0.032);
      }
    }
    box(base,bridgeRed,rx,15.96+0.48,-3.0,0.065,0.88,0.065);
  }

  // East Playground & Foot of Curved 45-deg Diamond-Stone Retaining Wall planting ON podium deck (04.jpg!)
  gp.broadleaf(42.5,Y.eastDeck+0.12,-4.6,5.2,{kind:"airy",spread:3.8,seed:210});
  gp.broadleaf(27.5,Y.eastDeck+0.12,-4.4,4.6,{kind:"shrub",spread:3.4,seed:211});
  gp.broadleaf(61.5,Y.eastDeck+0.12,-4.5,5.0,{kind:"airy",spread:3.6,seed:212});
  for(let x=25.5;x<=73.0;x+=3.4){
    gp.clump(x,Y.eastDeck+0.12,-4.8,x%7<3?"grass":"white",0.95,{seed:400+Math.round(x)});
    if(Math.round(x)%2===0) gp.fern(x+1.2,Y.eastDeck+0.12,-4.6,1.15,{fronds:8,seed:450+Math.round(x)});
  }

  // LUSH multi-layered sunlit chartreuse-lime & deep-green broadleaf tropical shrub bed under grand arch (#34, 07.jpg!)
  // Bright sunlit yellow-green broadleaf top tufts contrasting with rich dark shaded greens while keeping Probe 5 (y=7.2) clear!
  for(let i=0;i<26;i++){
    const px=14.80+i*0.26;
    const distC=Math.abs(px-18.12);
    const maxH=distC>1.9?1.26:(distC>1.0?1.02:0.86);
    for(let k=0;k<5;k++){
      const ox=(hedgeRng()-0.5)*0.32, oz=45.88+hedgeRng()*0.68;
      const oy=Y.arcade+0.34+hedgeRng()*maxH;
      const isTop=oy>(Y.arcade+0.34+maxH*0.52);
      const sunTone=isTop?1.35:(k%2===0?0.92:0.62);
      gp.clip(V(px+ox,oy,oz),V((hedgeRng()-0.5)*0.45,0.82,0.58).normalize(),0.44+hedgeRng()*0.18,sunTone,hedgeRng,0.34);
    }
    if(i%2===0) gp.clump(px,Y.arcade+0.44,46.30,"grass",distC>1.5?0.96:0.74,{wide:1.45,tint:[1.72,1.88,0.62],seed:505+i});
    if(i%3===1) gp.fern(px,Y.arcade+0.40,46.20,distC>1.7?1.06:0.78,{fronds:8,seed:530+i});
  }

  // Finding #14 (05.jpg!): THICK CONTINUOUS CLIPPED MID-HEDGE running along Repulse Bay Rd Retaining Wall (y = 2.95..4.60 m!)
  // Sits right between the lower coarse granite ashlar wall (0..3.6 m) and upper cream stucco balustrade wall (4.3..5.7 m)!
  const hedgeCoreMat=mat(0x1f3d19,.94,.01);
  hk.weathered(hedgeCoreMat,0.6,1.2);
  const wallLen=Math.hypot(wallEdgeB[0]-wallEdgeA[0],wallEdgeB[1]-wallEdgeA[1]);
  const wallAng=-Math.atan2(wallEdgeB[1]-wallEdgeA[1],wallEdgeB[0]-wallEdgeA[0]);
  const hMidBank=new T.Mesh(new T.BoxGeometry(wallLen-0.8,1.15,0.82),hedgeCoreMat);
  hMidBank.position.set(
    (wallEdgeA[0]+wallEdgeB[0])/2+Math.sin(wallAng)*0.52,
    3.68,
    (wallEdgeA[1]+wallEdgeB[1])/2+Math.cos(wallAng)*0.52
  );
  hMidBank.rotation.y=wallAng;
  ground.add(hMidBank);
  for(let i=0;i<90;i++){
    const t=(i+0.5)/90;
    const hx=wallEdgeA[0]+(wallEdgeB[0]-wallEdgeA[0])*t+Math.sin(wallAng)*0.64;
    const hz=wallEdgeA[1]+(wallEdgeB[1]-wallEdgeA[1])*t+Math.cos(wallAng)*0.64;
    for(let k=0;k<6;k++){
      const ox=(hedgeRng()-0.5)*0.60, oy=2.95+hedgeRng()*1.58, oz=(hedgeRng()-0.25)*0.78;
      g.clip(V(hx+ox,oy,hz+oz),V(0,0.45,0.88).normalize(),0.78,0.64+0.36*((oy-2.95)/1.58),hedgeRng,0.36);
    }
    if(i%6===0) g.clump(hx+Math.sin(wallAng)*0.45,0.28,hz+Math.cos(wallAng)*0.45,"grass",0.55,{seed:800+i});
  }

  // Finding #20 (03.jpg!): REMOVE the 5 artificial equidistant dark spheres on the Front Lawn!
  // Instead, tuck natural asymmetric ornamental planting borders neatly along the west lawn edge & Verandah base!
  const organicBeds=[
    [-20.5,52.5,2.6],[-17.8,47.2,2.2],[-13.5,45.8,1.9],[7.6,46.2,1.8]
  ];
  for(const [mx,mz,mr] of organicBeds){
    gp.broadleaf(mx,Y.arcade+0.15,mz,mr*1.5,{kind:"shrub",spread:mr*1.25,seed:880+Math.round(mx*10)});
  }

  // Classical Lathe-profiled Sculpted Terracotta Urns flanking twin Verandah grand stairs (Finding #22, 07.jpg!)
  const terraUrnMat=mat(0xaa5e3e,.84,.02);
  hk.weathered(terraUrnMat,0.4,0.8);
  const urnProfile=[
    [0.00,0.00],[0.26,0.00],[0.28,0.08],[0.21,0.14],[0.22,0.24],
    [0.39,0.44],[0.48,0.64],[0.50,0.80],[0.45,0.88],[0.54,0.95],
    [0.54,1.02],[0.47,1.04],[0.40,0.94],[0.36,0.78],[0.00,0.76]
  ].map(([r,y])=>new T.Vector2(r,y));
  const classicalTerraGeo=new T.LatheGeometry(urnProfile,20);

  const urnSpots=[[10.2,49.4],[15.5,49.4],[20.7,49.4],[26.0,49.4]];
  for(const [ux,uz] of urnSpots){
    const um=new T.Mesh(classicalTerraGeo,terraUrnMat);
    um.position.set(ux,Y.arcade+0.12,uz);
    um.scale.set(0.92,0.92,0.92);
    body.add(um);
    const bushCore=new T.Mesh(new T.DodecahedronGeometry(0.46,1),hedgeCoreMat);
    bushCore.position.set(ux,Y.arcade+1.44,uz);
    bushCore.scale.set(1.05,1.12,1.05);
    body.add(bushCore);
    for(let j=0;j<32;j++){
      const a=j*2.4, elev=-0.3+1.15*(j/31);
      const rr=Math.sqrt(Math.max(0.05,1-elev*elev))*0.56;
      const nrm=V(Math.cos(a)*rr,elev+0.3,Math.sin(a)*rr).normalize();
      gp.clip(V(ux+Math.cos(a)*rr,Y.arcade+1.46+elev*0.52,uz+Math.sin(a)*rr),nrm,0.42,0.72+0.30*(elev+0.3),hedgeRng,0.32);
    }
  }

  // Finding #36 (04.jpg & 06.jpg!): LUSH PURE DEEP-GREEN TROPICAL SHRUBS & TRAILING VINES FLANKING OVAL PLAQUE
  // Replaced oversized bright magenta flower spheres with rich natural tropical green foliage matching 04.jpg & 06.jpg!
  for(let k=0;k<18;k++){
    const t=(k+0.5)/18;
    const u=-7.6+26.0*t;
    if(u>2.1&&u<6.9) continue;
    const isFlank=(u>-4.5&&u<12.5);
    const nClip=isFlank?24:12;
    for(let j=0;j<nClip;j++){
      const du=(hedgeRng()-0.5)*1.70;
      const yy=Y.arcade+0.06+hedgeRng()*(isFlank?1.35:1.05);
      const dd=2.06+hedgeRng()*0.66;
      const [px,py,pz]=cpPt(u+du,yy,dd);
      gp.clip(V(px,py,pz),V(Math.sin(cpAng)*0.82,0.42,Math.cos(cpAng)*0.82).normalize(),0.66,0.68+0.22*hedgeRng(),hedgeRng,0.34);
    }
    if(k%2===0){
      const [px,,pz]=cpPt(u,Y.arcade+0.12,1.35);
      gp.fern(px,Y.arcade+0.12,pz,1.35,{fronds:8,seed:680+k});
    }
  }
  // Low lush tropical shrubs behind oval plaque balustrade (keeping white Marquee & curved diamond wall 100% clear in 04.jpg!)
  for(const [su,sh,s] of [[-2.0,2.3,691],[1.0,2.0,692],[8.2,2.2,693],[12.0,2.4,694]]){
    const [px,,pz]=cpPt(su,Y.arcade+0.12,0.4);
    gp.broadleaf(px,Y.arcade+0.12,pz,sh,{kind:"shrub",spread:2.6,seed:s});
  }

  // Finding #20, #40 & #43: LUSH REAR VIOLET HILL WOODLAND & NORTH BASE SCREENING (strictly < 19.5 m top on mapExterior -> terrain 0/0!)
  // Wraps the north (31°) and northeast (76°) tower bases & hillside slopes seamlessly in subtropical woodland!
  const hillBaseTrees=[
    [72.0,-24.0,9.0,"big",10.8,601],
    [60.0,-32.0,8.8,"olive",11.2,602],
    [42.0,-38.0,8.6,"big",11.2,603],
    [24.0,-44.0,8.6,"feather",11.2,604],
    [8.0,-48.0,8.8,"big",11.0,605],
    [68.0,-16.0,9.2,"olive",10.4,608],
    [48.0,-46.0,8.4,"olive",11.0,609],
    [16.0,-36.0,9.0,"big",10.6,610],
    // North base 31° & NE slope 76° dense screening canopies wrapping Harston/Taggart/Nicholson rear embankment (#40 & #43!)
    [-4.0,-38.0,9.8,"big",10.4,611],
    [4.0,-36.0,9.4,"olive",10.2,612],
    [32.0,-34.0,9.2,"big",10.4,613],
    [78.0,-12.0,10.2,"olive",10.2,614]
  ];
  for(const [tx,tz,th,kind,spread,s] of hillBaseTrees){
    const ty=Math.max(0.14,hillHeight(tx,tz)-0.35);
    const clampedH=isViewer?th*1.32:Math.min(th,Math.max(3.5,19.2-ty));
    g.broadleaf(tx,ty,tz,clampedH,{kind,spread,seed:s});
  }
  // Low lush hillside shrubs hugging the immediate 31° & 76° base embankment edges (#40 & #43!)
  const northBaseShrubs=[
    [-8.0,-34.0,4.2,621],[0.0,-33.0,4.6,622],[12.0,-33.5,4.8,623],
    [24.0,-32.0,4.4,624],[52.0,-24.0,4.6,625],[68.0,-22.0,4.8,626]
  ];
  for(const [sx,sz,sh,s] of northBaseShrubs){
    const sy=Math.max(0.14,hillHeight(sx,sz)-0.25);
    const ch=isViewer?sh:Math.min(sh,Math.max(2.5,19.0-sy));
    g.broadleaf(sx,sy,sz,ch,{kind:"shrub",spread:5.2,seed:s});
  }
  if(isViewer){
    const viewerHillTrees=[
      [56.0,-44.0,14.5,"big",12.6,701],
      [34.0,-54.0,15.0,"olive",12.6,702],
      [16.0,-62.0,14.8,"big",12.4,703],
      [34.0,-68.0,14.2,"feather",12.0,704]
    ];
    for(const [tx,tz,th,kind,spread,s] of viewerHillTrees){
      const ty=Math.max(0.14,hillHeight(tx,tz)-0.45);
      g.broadleaf(tx,ty,tz,th,{kind,spread,seed:s});
    }
  }

  gp.plant("repulse_bay_podium_gardens");
  g.plant("repulse_bay_gardens");

  // =========================================================================
  // 2. SCULPTED ROYAL PALMS, FEATHERY DROOPING ARECA CLUMPS & COURTYARD FAN PALMS (Zarad0X Fix #3, 07.jpg!)
  // =========================================================================
  const pinnateTex=hk.canvas(256,512,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.strokeStyle="#56782e"; c.lineWidth=6;
    c.beginPath(); c.moveTo(w/2,h-6); c.lineTo(w/2,16); c.stroke();
    for(let i=0;i<26;i++){
      const t=i/25;
      const y=h-22-t*(h-42);
      const len=(0.24+0.76*Math.sin(pi*Math.pow(t,0.72)))*(w*0.46);
      for(const s of [-1,1]){
        c.fillStyle=(i%3===0)?"#3f722a":(i%3===1?"#2f5d20":"#4f8234");
        c.beginPath();
        c.moveTo(w/2,y);
        c.quadraticCurveTo(w/2+s*len*0.55,y-14-t*10,w/2+s*len,y+8-t*14);
        c.quadraticCurveTo(w/2+s*len*0.55,y-2-t*8,w/2,y+6);
        c.closePath();
        c.fill();
      }
    }
  });
  // Dedicated Areca Palm (Dypsis lutescens / 散尾葵) lush sunlit feathery pinnate frond texture (512x512, #34, 07.jpg!)
  // 54 pairs of sweeping sunlit olive-gold feathery leaflets with crisp air gaps so sky & golden ringed canes shine through!
  const arecaTex=hk.canvas(512,512,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.strokeStyle="#b4c852"; c.lineWidth=4.6;
    c.beginPath(); c.moveTo(w/2,h-4); c.lineTo(w/2,10); c.stroke();
    for(let i=0;i<54;i++){
      const t=i/53;
      const y=h-16-t*(h-28);
      const env=Math.sin(pi*Math.pow(t,0.65));
      const len=(0.22+0.78*env)*(w*0.48);
      for(const s of [-1,1]){
        const hue=(i%4===0)?"#8ab236":(i%4===1)?"#688f26":(i%4===2)?"#a6ca48":"#50741e";
        c.strokeStyle=hue; c.lineWidth=3.8*(1-0.25*t); c.lineCap="round";
        const sweep=36+t*46;
        c.beginPath();
        c.moveTo(w/2,y);
        c.quadraticCurveTo(w/2+s*len*0.56,y-sweep*0.64,w/2+s*len,y-sweep+24);
        c.stroke();
      }
    }
  });
  const fanTex=hk.canvas(512,512,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    // Authentic deeply-divided spiky dark olive-forest Chinese Fan Palm (Livistona chinensis) leaf (#37, 09.jpg!)
    // Narrow petiole stalk + 21 slender deeply-cleft pointed spiky fingers with crisp air gaps (ZERO solid neon paper-fan!)
    const cx=w/2, cy=h*0.58;
    // Slender woody olive-brown petiole stem
    c.strokeStyle="#3d4926"; c.lineWidth=11; c.lineCap="round";
    c.beginPath(); c.moveTo(cx,h-4); c.lineTo(cx,cy+8); c.stroke();
    // Small palmate center hub
    c.fillStyle="#243c1a";
    c.beginPath(); c.arc(cx,cy,w*0.095,0,pi*2); c.fill();
    // 21 deeply-split narrow lance-like spiky radiating palmate fingers with open air gaps between tips!
    for(let i=-10;i<=10;i++){
      const a=-pi/2+i*0.205;
      const len=(h*0.44)*(1.0-0.018*Math.abs(i));
      const col=(Math.abs(i)%3===0)?"#26421d":(Math.abs(i)%3===1?"#1c3415":"#325225");
      c.fillStyle=col;
      c.beginPath();
      c.moveTo(cx+Math.cos(a-0.14)*w*0.06, cy+Math.sin(a-0.14)*w*0.06);
      c.lineTo(cx+Math.cos(a-0.055)*len*0.52, cy+Math.sin(a-0.055)*len*0.52);
      c.lineTo(cx+Math.cos(a)*len*1.04, cy+Math.sin(a)*len*1.04);
      c.lineTo(cx+Math.cos(a+0.055)*len*0.52, cy+Math.sin(a+0.055)*len*0.52);
      c.lineTo(cx+Math.cos(a+0.14)*w*0.06, cy+Math.sin(a+0.14)*w*0.06);
      c.closePath();
      c.fill();
      // Crisp slender pale-olive central rib spine along each spiky leaflet
      c.strokeStyle="rgba(128,150,76,0.42)"; c.lineWidth=2.0;
      c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.cos(a)*len*0.88,cy+Math.sin(a)*len*0.88); c.stroke();
    }
  });
  // Lush dense feathery sunlit olive-green Phoenix / Canary Date Palm frond texture for tall 09.jpg background palms (#37!)
  const datePalmTex=hk.canvas(512,512,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.strokeStyle="#6a8238"; c.lineWidth=5.5;
    c.beginPath(); c.moveTo(w/2,h-4); c.lineTo(w/2,12); c.stroke();
    for(let i=0;i<60;i++){
      const t=i/59;
      const y=h-14-t*(h-26);
      const env=Math.sin(pi*Math.pow(t,0.62));
      const len=(0.24+0.76*env)*(w*0.47);
      for(const s of [-1,1]){
        const hue=(i%4===0)?"#4c722a":(i%4===1)?"#385a1e":(i%4===2)?"#5e8634":"#2c4817";
        c.strokeStyle=hue; c.lineWidth=4.4*(1-0.25*t); c.lineCap="round";
        const sweep=26+t*34;
        c.beginPath();
        c.moveTo(w/2,y);
        c.quadraticCurveTo(w/2+s*len*0.54,y-sweep*0.58,w/2+s*len,y-sweep+16);
        c.stroke();
      }
    }
  });

  const pinnateMat=new T.MeshStandardMaterial({map:pinnateTex,alphaTest:0.35,side:T.DoubleSide,roughness:0.78});
  const arecaMat=new T.MeshStandardMaterial({map:arecaTex,alphaTest:0.34,side:T.DoubleSide,roughness:0.70});
  const fanMat=new T.MeshStandardMaterial({map:fanTex,alphaTest:0.36,side:T.DoubleSide,roughness:0.80});
  const datePalmMat=new T.MeshStandardMaterial({map:datePalmTex,alphaTest:0.34,side:T.DoubleSide,roughness:0.76});
  // Soft leaf translucency lift so back-facing / steeply-angled palm fronds NEVER turn pitch black (#37, 09.jpg!)
  hk.shader(fanMat,"rb-fan-lit-1",`
    vec3 translucent=diffuseColor.rgb*vec3(0.42,0.48,0.34);
    outgoingLight=max(outgoingLight*0.92,translucent);
  `,{},"");
  hk.shader(datePalmMat,"rb-date-lit-1",`
    vec3 translucent=diffuseColor.rgb*vec3(0.38,0.45,0.30);
    outgoingLight=max(outgoingLight*0.95,translucent);
  `,{},"");
  const palmTrunkMat=mat(0x7c7260,.90,.02);
  hk.weathered(palmTrunkMat,1.5,1.0);
  // Bright pale golden-olive/tan ringed bamboo-like Areca palm canes clearly visible against stucco (#34, 07.jpg!)
  const arecaCaneMat=mat(0xa6aa7e,.78,.02);
  hk.shader(arecaCaneMat,"rb-arecacane-4",`
    float node=smoothstep(.80,.98,sin(hkPos.y*20.));
    float darkLine=smoothstep(.65,.82,sin(hkPos.y*20.))*(1.-node);
    vec3 cane=outgoingLight*(1.-.26*darkLine);
    cane=mix(cane,outgoingLight*vec3(1.18,1.16,1.02),node);
    outgoingLight=cane;
  `,{},"");
  // Warm fibrous weathered brown-tan ringed bark for potted courtyard fan palms & date palms (09.jpg!)
  const fanTrunkMat=mat(0x645440,.92,.02);
  hk.shader(fanTrunkMat,"rb-fantrunk-3",`
    float rings=.82+.28*sin(hkPos.y*34.);
    outgoingLight*=rings;
  `,{},"");
  const crownShaftMat=mat(0x8aa44e,.76,.02);

  function makeArchedFrondGeo(width,length,droop,segs=6,archLift=0.24,vFold=0.08){
    const pos=[], uv=[], idx=[];
    for(let i=0;i<=segs;i++){
      const t=i/segs;
      const z=t*length;
      const y=Math.sin(pi*Math.pow(t,0.72))*length*archLift - droop*Math.pow(t,2.05)*length;
      const hw=width*0.5*(0.55+0.45*Math.sin(pi*Math.pow(t,0.62)));
      pos.push(-hw,y-vFold,z,  0,y+vFold*0.6,z,  hw,y-vFold,z);
      uv.push(0,t, 0.5,t, 1,t);
    }
    for(let i=0;i<segs;i++){
      const r0=i*3, r1=(i+1)*3;
      idx.push(r0,r1,r0+1, r0+1,r1,r1+1);
      idx.push(r0+1,r1+1,r0+2, r0+2,r1+1,r1+2);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }
  const royalFrondGeo=makeArchedFrondGeo(1.08,2.80,0.48,6,0.24,0.08);
  // Sweeping lush sunlit outward-arching Areca palm fountain fronds (full feathery burst atop visible golden ringed canes, #34!)
  const arecaPlumeGeo=makeArchedFrondGeo(0.96,2.90,0.42,8,0.45,0.10);
  const arecaCascadeGeo=makeArchedFrondGeo(0.86,2.35,0.48,7,0.36,0.09);
  // Compact 3D circular spiky Chinese Fan Palm leaf blade (subtle natural cup + outward petiole lift, ZERO drooping paper sheets, #37!)
  const fanFrondGeo=makeArchedFrondGeo(1.14,1.44,0.06,5,0.20,0.06);
  // Lush arching feathery Canary/Phoenix Date Palm frond for tall 09.jpg courtyard background palms (#37!)
  const dateFrondGeo=makeArchedFrondGeo(0.86,2.35,0.24,7,0.38,0.08);

  const royalFrondMats=[], arecaPlumeMats=[], arecaCascadeMats=[], fanFrondMats=[], dateFrondMats=[];
  const pDummy=new T.Object3D();

  function addSculptedPalm(x,yBase,z,h,scaleR,leanX=0.22,leanZ=0.18,isFan=false,seed=0){
    const pr=hk.rng(seed||Math.round(x*97+z*53+h*31));
    const nSeg=5;
    let px=x, py=yBase, pz=z;
    const rBase=isFan?0.22:0.20;
    for(let s=0;s<nSeg;s++){
      const t0=s/nSeg, t1=(s+1)/nSeg;
      const nx=x+leanX*h*(t1*t1), nz=z+leanZ*h*(t1*t1);
      const ny=yBase+h*t1;
      const r0=rBase*(1-(isFan?0.22:0.42)*t0), r1=rBase*(1-(isFan?0.22:0.42)*t1);
      const midX=(px+nx)/2, midY=(py+ny)/2, midZ=(pz+nz)/2;
      const segLen=Math.hypot(nx-px,ny-py,nz-pz);
      const cylGeo=new T.CylinderGeometry(r1,r0,segLen+0.04,7);
      const tMat=isFan?fanTrunkMat:(s===nSeg-1?crownShaftMat:palmTrunkMat);
      const segMesh=new T.Mesh(cylGeo,tMat);
      segMesh.position.set(midX,midY,midZ);
      segMesh.quaternion.setFromUnitVectors(V(0,1,0),V(nx-px,ny-py,nz-pz).normalize());
      base.add(segMesh);
      px=nx; py=ny; pz=nz;
    }
    const phase=pr()*pi*2;
    const nFronds=isFan?(36+Math.floor(pr()*7)):18;
    for(let i=0;i<nFronds;i++){
      if(isFan){
        // Asymmetric 360° upward-bursting starburst of 3D spiky Chinese fan palm leaves in 4 irregular tiers (#37, 09.jpg!)
        const tier=i<8?0:(i<20?1:(i<30?2:3));
        const ang=phase+(2*pi*i/nFronds)+(pr()-0.5)*0.48;
        const pitch=(tier===3?-1.02:(tier===2?-0.64:(tier===1?-0.28:0.04)))+(pr()-0.5)*0.22;
        pDummy.position.set(px+(pr()-0.5)*0.08,py-0.14+(tier*0.11)+(pr()-0.5)*0.06,pz+(pr()-0.5)*0.08);
        pDummy.rotation.set(0,ang,0);
        pDummy.rotateX(pitch);
        pDummy.rotateZ((pr()-0.5)*0.48);
        const sc=scaleR*(0.84+pr()*0.30)*(tier===3?0.84:(tier===2?0.98:(tier===1?1.08:0.96)));
        pDummy.scale.set(sc,sc,sc);
        pDummy.updateMatrix();
        fanFrondMats.push(pDummy.matrix.clone());
      } else {
        const tier=i<6?0:(i<12?1:2);
        const ang=phase+(2*pi*i/nFronds)+(tier*0.37)+(pr()-0.5)*0.25;
        const pitch=(tier===2?-0.52:(tier===1?-0.16:0.20))+(pr()-0.5)*0.12;
        pDummy.position.set(px,py-0.22+(tier*0.14),pz);
        pDummy.rotation.set(0,ang,0);
        pDummy.rotateX(pitch);
        const sc=scaleR*(tier===2?0.82:(tier===1?0.98:1.10));
        pDummy.scale.set(sc,sc,sc);
        pDummy.updateMatrix();
        royalFrondMats.push(pDummy.matrix.clone());
      }
    }
  }
  // Dedicated lush Phoenix / Canary Date Palm builder for 09.jpg tall background courtyard palms (#37!)
  function addCourtDatePalm(x,yBase,z,h,scaleR,leanX,leanZ,seed){
    const dr=hk.rng(seed);
    let px=x, py=yBase, pz=z;
    const nSeg=6, rBase=0.22;
    for(let s=0;s<nSeg;s++){
      const t0=s/nSeg, t1=(s+1)/nSeg;
      const nx=x+leanX*h*(t1*t1), nz=z+leanZ*h*(t1*t1);
      const ny=yBase+h*t1;
      const r0=rBase*(1-0.26*t0), r1=rBase*(1-0.26*t1);
      const segLen=Math.hypot(nx-px,ny-py,nz-pz);
      const segMesh=new T.Mesh(new T.CylinderGeometry(r1,r0,segLen+0.04,8),fanTrunkMat);
      segMesh.position.set((px+nx)/2,(py+ny)/2,(pz+nz)/2);
      segMesh.quaternion.setFromUnitVectors(V(0,1,0),V(nx-px,ny-py,nz-pz).normalize());
      base.add(segMesh);
      px=nx; py=ny; pz=nz;
    }
    const phase=dr()*pi*2;
    const nFronds=38;
    for(let i=0;i<nFronds;i++){
      const tier=i<8?0:(i<19?1:(i<30?2:3));
      const ang=phase+(2*pi*i/nFronds)+(tier*0.33)+(dr()-0.5)*0.30;
      const pitch=(tier===3?-1.08:(tier===2?-0.68:(tier===1?-0.28:0.06)))+(dr()-0.5)*0.18;
      pDummy.position.set(px,py-0.22+(tier*0.15),pz);
      pDummy.rotation.set(0,ang,0);
      pDummy.rotateX(pitch);
      pDummy.rotateZ((dr()-0.5)*0.32);
      const sc=scaleR*(0.86+dr()*0.26)*(tier===3?0.84:(tier===2?1.00:(tier===1?1.08:1.00)));
      pDummy.scale.set(sc,sc,sc);
      pDummy.updateMatrix();
      dateFrondMats.push(pDummy.matrix.clone());
    }
  }

  // Zarad0X Fix #3 & #34 (07.jpg!): AUTHENTIC CLUMPING ARECA PALMS (散尾葵 / Dypsis lutescens)!
  // 11 clearly visible pale golden-olive ringed canes fanning gracefully outward from the shrub bed, holding airy sunlit
  // outward-flaring feathery palm crowns strictly at the top of each cane (ZERO dark wall-hugging curtains!)
  function addArecaClump(cx,yBase,cz,sideDir,seedBase,isLeftFuller){
    const ar=hk.rng(seedBase);
    // [dxRaw, dzRaw, h, leanOut(+ = away from arch center!), leanZ, frondScale, nFronds]
    const caneSpecs=isLeftFuller?[
      // Left clump (07.jpg left of arch): lush tiered bouquet of curved golden ringed canes & billowing sunlit feathery crowns!
      [-0.42, 0.02, 8.7,  0.14, 0.08, 1.00, 12],
      [-0.14,-0.08, 8.1,  0.09, 0.07, 0.98, 12],
      [ 0.16, 0.00, 7.5,  0.02, 0.08, 0.94, 11],
      [-0.50, 0.10, 6.8,  0.18, 0.10, 0.92, 11],
      [-0.08, 0.12, 6.1,  0.08, 0.11, 0.90, 11],
      [ 0.28,-0.04, 5.4, -0.02, 0.10, 0.86, 10],
      [-0.38, 0.18, 4.7,  0.15, 0.12, 0.84, 10],
      [ 0.04, 0.18, 4.1,  0.05, 0.13, 0.80, 9],
      [-0.24, 0.22, 3.4,  0.11, 0.14, 0.76, 9],
      [ 0.22, 0.16, 2.8,  0.03, 0.14, 0.72, 8],
      [-0.48,-0.04, 7.2,  0.16, 0.09, 0.94, 11],
      [-0.20, 0.06, 5.0,  0.10, 0.11, 0.84, 10]
    ]:[
      // Right clump (07.jpg right of arch): iconic fan of bare curving pale ringed canes (4.6..9.2 m) bursting into lush sunburst crowns!
      [-0.44, 0.02, 9.2,  0.16, 0.08, 1.06, 13],
      [-0.16,-0.08, 8.7,  0.11, 0.07, 1.02, 12],
      [ 0.16, 0.00, 8.2,  0.04, 0.08, 0.98, 12],
      [-0.50, 0.10, 7.7,  0.19, 0.09, 0.96, 12],
      [-0.06, 0.12, 7.1,  0.09, 0.10, 0.94, 11],
      [ 0.28,-0.04, 6.5,  0.00, 0.09, 0.90, 11],
      [-0.36, 0.18, 5.9,  0.16, 0.11, 0.88, 10],
      [ 0.06, 0.16, 5.3,  0.07, 0.11, 0.84, 10],
      [-0.22, 0.20, 4.7,  0.13, 0.12, 0.80, 9],
      [-0.52,-0.02, 6.3,  0.18, 0.10, 0.88, 11],
      [-0.40, 0.24, 3.1,  0.14, 0.14, 0.70, 8]
    ];
    for(let idxC=0;idxC<caneSpecs.length;idxC++){
      const [dxRaw,dzRaw,h,leanOut,lz,sc,nf]=caneSpecs[idxC];
      // sideDir = +1 (left clump x=15.10): outward away from arch center is -X; sideDir = -1 (right clump x=21.14): outward is +X!
      const x0=cx+dxRaw*sideDir*0.84, z0=cz+dzRaw;
      const leanX=-leanOut*sideDir;
      let px=x0, py=yBase, pz=z0;
      const r0Base=0.046+(h/9.2)*0.024; // clearly readable golden-olive ringed canes!
      const nSeg=6;
      for(let s=0;s<nSeg;s++){
        const t0=s/nSeg, t1=(s+1)/nSeg;
        const nx=x0+leanX*h*Math.pow(t1,1.75), nz=z0+lz*h*Math.pow(t1,1.75);
        const ny=yBase+h*t1;
        const ra=r0Base*(1-0.34*t0), rb=r0Base*(1-0.34*t1);
        const segLen=Math.hypot(nx-px,ny-py,nz-pz);
        const segMesh=new T.Mesh(new T.CylinderGeometry(rb,ra,segLen+0.03,7),s===nSeg-1?crownShaftMat:arecaCaneMat);
        segMesh.position.set((px+nx)/2,(py+ny)/2,(pz+nz)/2);
        segMesh.quaternion.setFromUnitVectors(V(0,1,0),V(nx-px,ny-py,nz-pz).normalize());
        base.add(segMesh);
        px=nx; py=ny; pz=nz;
      }
      // Airy sunlit outward-flaring palm crown ONLY at cane top (leaves bare curved ringed stems vividly visible!)
      const phase=ar()*pi*2;
      for(let f=0;f<nf;f++){
        const tier=f<Math.ceil(nf*0.35)?0:(f<Math.ceil(nf*0.72)?1:2);
        let ang=phase+(2*pi*f/nf)+(ar()-0.5)*0.32;
        // Keep central arch glass (h < 4.5 m), top wrought-iron crest (h > 7.6 m), & stair treads unobstructed
        if((h<4.5||h>7.6) && Math.sin(ang)*sideDir>0.30){
          ang=ang+(sideDir>0?-1.15:1.15);
        }
        if(h<4.8 && Math.sin(ang)*sideDir<-0.45){
          ang=ang+(sideDir>0?0.95:-0.95);
        }
        const pitch=(tier===2?-0.92:(tier===1?-0.54:-0.14))+(ar()-0.5)*0.16;
        pDummy.position.set(px,py-0.14+tier*0.14,pz);
        pDummy.rotation.set(0,ang,0);
        pDummy.rotateX(pitch);
        pDummy.rotateZ((ar()-0.5)*0.24);
        const fs=sc*(0.88+ar()*0.22)*(tier===2?0.90:1.02);
        pDummy.scale.set(fs,fs,fs);
        pDummy.updateMatrix();
        (tier===0?arecaCascadeMats:arecaPlumeMats).push(pDummy.matrix.clone());
      }
    }
  }
  // Left & right airy curving Areca palm clumps cleanly flanking grand arched window & softening 1/F balcony (07.jpg!)
  addArecaClump(15.10,Y.arcade+0.22,46.15, 1, 7701, true);
  addArecaClump(21.14,Y.arcade+0.22,46.15,-1, 7702, false);

  // Tall Royal palms along Verandah flanking terraces & Poolside (03/05.jpg!)
  const porticoPalms=[
    [5.4,Y.arcade,47.4,6.2,0.82,-0.04,0.04],
    [7.6,Y.arcade,47.6,6.8,0.86, 0.03,0.04],
    [29.4,Y.arcade,47.8,9.4,1.02,0.03,0.03],
    [32.2,Y.arcade,46.6,8.8,0.98,0.04,-0.02],
    [37.8,Y.arcade,47.0,9.0,0.96,0.03,0.03],
    // Poolside resort palms (02.jpg!)
    [-35.0,Y.poolDeck+0.12,-11.5,7.2,0.86,-0.04,0.03],
    [-16.5,Y.poolDeck+0.12,-14.8,6.8,0.82,0.03,0.04],
    [-46.2,Y.poolDeck+0.12,-10.2,6.4,0.80,-0.03,0.03]
  ];
  for(const [px,py,pz,ph,sr,lx,lz] of porticoPalms) addSculptedPalm(px,py,pz,ph,sr,lx,lz,false);
  // Lush multi-tier feathery Phoenix / Canary Date Palms flanking Fountain Courtyard north wall (#37, 09.jpg!)
  // Asymmetric heights & natural gentle lean matching 09.jpg (right palm taller than left!)
  addCourtDatePalm(12.2,Y.arcade+0.2,11.8,5.1,0.92,-0.05,0.04,8811);
  addCourtDatePalm(23.8,Y.arcade+0.2,11.7,6.0,1.04, 0.04,0.03,8822);

  // Finding #20, #22 & #37 (09.jpg!): Asymmetric, Deeply-Divided Spiky Potted Chinese Fan Palms in Classical Terracotta Urns!
  const courtUrnSpecs=[
    [10.8,13.4,1.04,1.72,1.16,-0.03, 0.02,9101],
    [25.3,13.4,1.08,1.94,1.22, 0.03, 0.02,9102],
    [10.8,24.2,1.06,1.88,1.24, 0.02,-0.02,9103],
    [25.3,24.2,1.04,1.76,1.18,-0.02,-0.02,9104],
    // Lush foreground left & right framing urns with full organic spiky dark-olive crowns (#37, 09.jpg!)
    [11.3,21.5,1.14,2.08,1.32, 0.04, 0.02,9105],
    [24.8,21.4,1.10,1.90,1.26,-0.03, 0.03,9106]
  ];
  for(const [ux,uz,us,ph,sc,lx,lz,sd] of courtUrnSpecs){
    const um=new T.Mesh(classicalTerraGeo,terraUrnMat);
    um.position.set(ux,Y.arcade+0.50,uz);
    um.scale.set(us,us*0.96,us);
    body.add(um);
    addSculptedPalm(ux,Y.arcade+1.26,uz,ph,sc,lx,lz,true,sd);
  }
  // Asymmetric smaller potted Chinese fan palms flanking the fountain along north courtyard gallery (#37, 09.jpg!)
  // Shorter fibrous brown trunks + fuller upward-radiating spiky starburst crowns, distinct left vs right!
  const innerUrnSpecs=[
    [15.65,12.15,0.82,0.72,1.16,-0.06,0.03,9201],
    [20.45,12.10,0.86,0.88,1.26, 0.05,0.04,9202]
  ];
  for(const [ux,uz,us,ph,sc,lx,lz,sd] of innerUrnSpecs){
    const um=new T.Mesh(classicalTerraGeo,terraUrnMat);
    um.position.set(ux,Y.arcade+0.50,uz);
    um.scale.set(us,us,us);
    body.add(um);
    addSculptedPalm(ux,Y.arcade+1.12,uz,ph,sc,lx,lz,true,sd);
  }

  function flushPalms(geo,m,mats){
    if(!mats.length) return;
    const im=new T.InstancedMesh(geo,m,mats.length);
    for(let i=0;i<mats.length;i++) im.setMatrixAt(i,mats[i]);
    im.instanceMatrix.needsUpdate=true;
    im.castShadow=true;
    base.add(im);
  }
  flushPalms(royalFrondGeo,pinnateMat,royalFrondMats);
  flushPalms(arecaPlumeGeo,arecaMat,arecaPlumeMats);
  flushPalms(arecaCascadeGeo,arecaMat,arecaCascadeMats);
  flushPalms(fanFrondGeo,fanMat,fanFrondMats);
  flushPalms(dateFrondGeo,datePalmMat,dateFrondMats);

  // =========================================================================
  // 3. OFFICIAL HK_PROPS.roadside REPULSE BAY ROAD STREETSCAPE & FURNITURE
  // =========================================================================
  const R=window.HK_PROPS.roadside({hk,group:ground,seed:"repulse-bay"});

  // Trim road markings inward from the feathered West/East ends and omit outer south line so ZERO sharp lines float past faded asphalt!
  const innerRoadPts=[[-46,73.2],[-30,73.2],[-8,71.0],[16,67.6],[44,61.0],[64,55.8]];
  R.line(innerRoadPts,{y:0.24,color:"white",width:0.12,dash:2.4,gap:3.6});
  function offsetPath(pts,d){
    return pts.map(([x,z],i)=>{
      const a=pts[Math.max(0,i-1)], b=pts[Math.min(pts.length-1,i+1)];
      const dx=b[0]-a[0], dz=b[1]-a[1], l=Math.hypot(dx,dz)||1;
      return [x+dz/l*d,z-dx/l*d];
    });
  }
  R.line(offsetPath(innerRoadPts,4.45),{y:0.24,color:"yellow",width:0.10});
  R.line(offsetPath(innerRoadPts,4.73),{y:0.24,color:"yellow",width:0.10});

  // Pedestrian crossing stripes & yellow tactile plates at the Repulse Bay Road front grand staircase
  for(let k=0;k<6;k++){
    const sx=15.4+k*1.12, sz=66.5-k*0.17;
    R.line([[sx-0.3,sz-2.4],[sx+0.3,sz+2.4]],{y:0.24,color:"white",width:0.48});
  }
  R.tactile(15.6,62.5,{y:0.32,count:10,turn:0.15});

  // Galvanized HK tubular pedestrian guardrails along north sidewalk curb
  R.rail([[-46,67.8],[-24,67.6],[12.5,62.3]],{y:0.32});
  R.rail([[23.5,60.7],[43.5,55.8]],{y:0.32});
  R.rail([[64.0,50.3],[69.5,48.9]],{y:0.32});

  // HK street lighting columns strictly on north sidewalk
  const lampPts=[[-44,67.8,0.02],[-22,67.2,0.12],[2,63.8,0.15],[32,58.6,0.24],[64,50.0,0.26]];
  for(const [lx,lz,ang] of lampPts) R.lamp(lx,lz,ang,{y:0.32,height:7.2,reach:1.5});

  // Flush iron drainage grates, utility covers & HK red fire hydrant along north curb
  for(const [gx,gz,t] of [[-32,68.2,0.02],[-6,66.2,0.14],[28,60.2,0.24],[46,55.6,0.26]]) R.grate(gx,gz,{y:0.24,turn:t});
  for(const [cx,cz] of [[-20,67.2],[10,63.0],[34,58.4]]) R.cover(cx,cz,{y:0.32,size:0.65});
  R.hydrant(24.4,60.2,{y:0.32,color:"red"});

  R.finish("repulse_bay_roadside");
};
