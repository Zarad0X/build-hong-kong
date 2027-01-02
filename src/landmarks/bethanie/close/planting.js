// Close-tier subtropical planting for 伯大尼修院 · Béthanie (2026-04 state).
// Uses official HK_PROPS.garden (broadleaf trees, shrubs, ferns, grasses, leaf-card clipped hedges)
// plus photo-verified Hong Kong fan palms (relocated inside North Gate driveway per 01/02.jpg,
// lush clustered SE forecourt palms per 39/40.jpg, and dense Pok Fu Lam woodland canopy per 28/37.jpg).
window.bethaniePlanting=(kit,ctx)=>{
  const {T,hk,pi,box,emit,ground}=kit;
  const {Y,MX,Z1,slopeY,mats}=ctx;
  const P=window.HK_PROPS,V=(x,y,z)=>new T.Vector3(x,y,z);
  const k=P.garden({group:ground,seed:"bethanie"}),r=hk.rng(1875);

  const leafbase=new T.MeshStandardMaterial({color:0x203018,roughness:0.96,metalness:0});
  mats.shade(leafbase,"leafbase",`vec2 q=hkPos.xz;outgoingLight*=.60+.55*hsValue(q*2.6)+.35*(hsHash(floor(q*20.))-.5);`);

  // --- 1. Clipped Leaf-Card Hedges (South forecourt & mid-terrace; 2017 North Gate boxy hedge REMOVED per 2026-04 photos 01–03!) ---
  function clippedHedge(x0,x1,z0,z1,y0,h,tint,step=0.28){
    const cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0,d=z1-z0;
    box(ground,leafbase,cx,y0+h/2-0.02,cz,Math.max(0.1,w-0.14),Math.max(0.1,h-0.08),Math.max(0.1,d-0.14));
    const lay=(p,n,lit)=>{
      const j=V(r()-.5,r()-.5,r()-.5);
      const f=n.clone().addScaledVector(j,0.85).normalize();
      const u=V(r()-.5,r()-.5,r()-.5).cross(f).normalize();
      const q=lit*(0.78+0.38*r());
      k.card(p.addScaledVector(n,(r()-0.55)*0.05),f,u,0.34,0.34,"box",n.clone().add(V(0,0.28,0)).normalize(),tint.map(v=>v*q),r);
    };
    const na=Math.max(2,Math.ceil(w/step)),nb=Math.max(2,Math.ceil(d/step)),nc=Math.max(2,Math.ceil(h/step));
    for(let i=0;i<na;i++)for(let j=0;j<nb;j++)lay(V(x0+(i+r())*w/na,y0+h,z0+(j+r())*d/nb),V(0,1,0),1.04);
    for(let j=0;j<nc;j++){
      const y=y0+(j+r()*0.8)*h/nc,l=0.60+0.36*(j/nc);
      for(let i=0;i<na;i++)for(const s of [-1,1])lay(V(x0+(i+r())*w/na,y,s<0?z0:z1),V(0,0.12,s),l);
      for(let i=0;i<nb;i++)for(const s of [-1,1])lay(V(s<0?x0:x1,y,z0+(i+r())*d/nb),V(s,0.12,0),l);
    }
  }

  const H_GREEN=[0.56,0.72,0.42],H_DEEP=[0.46,0.62,0.38];
  // South forecourt SW & SE low manicured hedges (39, 40, 41!)
  clippedHedge(MX-11.95,MX-5.15,Z1+0.58,Z1+2.52,Y.plaza+0.12,0.74,H_GREEN,0.34);
  clippedHedge(MX+4.30,MX+10.90,Z1+0.58,Z1+2.52,Y.plaza+0.12,0.74,H_GREEN,0.34);
  // Mid-terrace two layered garden hedges between forecourt & Wellcome Theatre
  clippedHedge(1.0,22.0,55.2,57.5,Y.midTerrace+0.04,0.92,H_DEEP,0.42);
  clippedHedge(1.5,23.2,59.8,62.0,Y.midTerrace+0.04,0.88,H_GREEN,0.42);

  // --- 2. Photo-Verified Forecourt Trees & Dense Pok Fu Lam Deep-Green Woodland Canopy (HK_PROPS.garden) ---
  // SW forecourt fuller spreading broadleaf tree + cycad/fern cluster beside Directory Monolith (39, 41, 46!)
  k.broadleaf(MX-10.2,Y.plaza+0.15,Z1+1.55,6.6,{kind:"olive",spread:5.4,base:0.38,seed:11});
  k.broadleaf(MX-8.0,Y.plaza+0.15,Z1+1.75,4.2,{kind:"airy",spread:3.6,base:0.42,seed:13});
  k.fern(MX-6.6,Y.plaza+0.25,Z1+1.85,1.45,{fronds:10,seed:12});
  // SE forecourt lush broadleaf trees framing East veranda corner (kept cleanly south-west of East colonnade probe! 39, 40!)
  k.broadleaf(MX+7.6,Y.plaza+0.15,Z1+2.10,5.8,{kind:"olive",spread:4.5,base:0.36,seed:14});
  k.broadleaf(MX+5.5,Y.plaza+0.15,Z1+1.85,4.8,{kind:"airy",spread:3.8,base:0.40,seed:15});

  // Dense East Pok Fu Lam Road wooded hillside (eliminates bare bright-green lawn look on 77°/122°/32°! 28, 37!)
  const eastTrees=[
    [23.2,-24.0,9.8,"olive",8.2,20],[25.5,-14.0,10.2,"big",8.4,21],[23.8,-2.0,9.6,"olive",7.8,19],
    [29.0,6.5,10.4,"big",8.6,22],[24.6,18.0,9.4,"olive",7.6,18],[28.2,23.5,9.6,"airy",7.6,23],
    [24.2,37.0,9.2,"big",7.8,17],[32.5,43.5,10.2,"olive",8.6,24],[34.0,53.5,9.4,"feather",7.8,25],
    [39.5,73.5,9.0,"airy",7.2,26],[14.2,-37.5,9.2,"olive",7.6,27],
    // Dense woodland backdrop directly behind & flanking the North Gate uphill driveway (ZERO sky void! 01, 02!)
    [-14.0,-38.5,10.2,"big",8.6,28],[-10.5,-45.5,9.2,"olive",7.8,29],[-5.2,-47.5,8.4,"big",7.2,30],
    [-1.2,-55.5,8.8,"olive",7.4,16],[-7.5,-54.5,9.8,"big",8.2,15],[-12.0,-52.5,10.2,"olive",8.4,39]
  ];
  for(const [x,z,h,kind,sp,sd] of eastTrees){
    const y=slopeY(x,z);
    k.broadleaf(x,Math.max(0.12,y-0.12),z,h,{kind,spread:sp,seed:sd});
  }

  // Dense West coastal hillside woodland flanking Béthanie & curved driveway (28, 29, 37!)
  const westTrees=[
    [-22.2,-27.0,10.8,"olive",8.6,31],[-23.2,-2.0,10.2,"big",8.2,32],[-22.6,12.0,9.8,"olive",7.8,33],
    [-21.8,36.5,10.8,"olive",8.8,34],[-18.2,49.5,10.0,"big",8.2,35],[-16.8,63.5,9.4,"feather",7.6,36],
    [-13.5,77.5,8.8,"airy",7.0,37],[-4.5,87.0,7.6,"olive",6.2,38],
    [-25.0,6.0,9.6,"big",8.0,44],[-24.5,20.0,9.8,"olive",8.2,45],[-22.5,44.0,9.2,"big",7.8,46]
  ];
  for(const [x,z,h,kind,sp,sd] of westTrees){
    const y=slopeY(x,z);
    k.broadleaf(x,Math.max(0.12,y-0.12),z,h,{kind,spread:sp,seed:sd});
  }

  // Young slender deciduous saplings in front of the Wellcome Theatre pure-white parapet wall (44.jpg!)
  for(const [x,z,h,sd] of [[21.5,92.0,4.6,41],[28.0,92.2,5.0,42],[34.5,92.0,4.5,43]]){
    k.broadleaf(x,Math.max(0.14,slopeY(x,z)),z,h,{kind:"slim",spread:2.8,base:0.46,seed:sd});
  }

  // Dense hillside undergrowth shrubs & lush foliage banks carpeting slopes & North Gate uphill verge
  const shrubSpots=[
    [-20.6,28,2.2,2.8],[-20.8,16,2.4,3.0],[-20.6,4,2.2,2.6],[-20.4,-8,2.3,2.8],[-20.2,-20,2.2,2.8],
    [-16.4,56,2.4,3.0],[-15.0,68,2.2,2.8],[-11.0,80,2.0,2.6],
    [22.4,36,2.4,3.0],[23.6,24,2.5,3.2],[23.2,12,2.6,3.2],[22.8,0,2.4,3.0],[21.6,-12,2.3,2.8],[20.0,-26,2.4,3.0],
    [28.5,56,2.3,2.8],[32.0,66,2.2,2.8],[27.0,44,2.4,3.0],[27.5,28,2.4,3.0],[27.0,16,2.5,3.2],
    [2.8,58.5,1.6,2.0],[12.0,58.5,1.7,2.2],[20.2,58.5,1.6,2.1],
    // Dense green shrub bank hugging North Gate uphill driveway sides & right outer fence backdrop (01, 02, 05!)
    [2.2,-44.8,2.1,2.6],[-3.8,-44.2,2.4,3.0],[-7.2,-48.2,2.6,3.2],[-4.5,-52.2,2.8,3.4],
    [-8.5,-51.0,3.0,3.8],[-11.5,-46.8,2.8,3.4],[11.5,-41.2,2.2,2.8],[-2.2,-55.8,2.8,3.4],
    [-3.6,-54.0,2.5,3.2],[-5.8,-52.5,2.8,3.4]
  ];
  shrubSpots.forEach(([x,z,h,sp],i)=>{
    const y=Math.max(0.14,slopeY(x,z)-0.20);
    k.broadleaf(x,y,z,h,{kind:"shrub",spread:sp,seed:60+i});
  });

  // Ferns & grassy drifts carpeting retaining wall toes & garden terraces
  for(let i=0;i<54;i++){
    const side=i%3;
    let x,z;
    if(side===0){x=-19.4-r()*6.5;z=-30+r()*105;}
    else if(side===1){x=20.4+r()*12.0;z=-32+r()*98;}
    else{x=0.5+r()*23.0;z=53.8+r()*9.0;}
    const y=slopeY(x,z);
    if(y<0.32)continue;
    if(i%3===0)k.fern(x,y-0.06,z,0.90+r()*0.65,{fronds:7,seed:120+i});
    else k.clump(x,y-0.06,z,"grass",0.68+r()*0.50,{count:5,seed:200+i,tint:[0.62,0.78,0.46]});
  }

  k.plant("bethanie");

  // --- 3. Photo-Verified Hong Kong Fan Palms (Chinese Fan Palm / Livistona) ---
  const FROND_SHADE=`outgoingLight=mix(outgoingLight,diffuseColor.rgb*(.48+.26*smoothstep(-.4,.9,btN.y)+.14*hsValue(hkPos.xz*1.8+hkPos.y))*(.48+.52*hkStrength),.72);if(btNight>.5)outgoingLight+=diffuseColor.rgb*.06;`;
  const palmBark=new T.MeshStandardMaterial({color:0x574c3f,roughness:0.95});
  mats.shade(palmBark,"palm-bark",mats.HOLD+`vec3 n=btN;float y=hkPos.y;outgoingLight*=.74+.28*step(.5,fract(y*7.5))*(1.-smoothstep(.01,.05,fwidth(y)))+.28*hsValue(vec2(y*3.,hkPos.x*8.+hkPos.z*7.));${mats.LAMPS}`);
  const palmLeaf=new T.MeshStandardMaterial({color:0x425b34,roughness:0.78,side:T.DoubleSide});
  mats.shade(palmLeaf,"palm-leaf",`outgoingLight*=.82+.32*hsValue(hkPos.xz*4.5+hkPos.y*3.);`+FROND_SHADE);
  const palmDead=new T.MeshStandardMaterial({color:0x665642,roughness:0.95,side:T.DoubleSide});
  mats.shade(palmDead,"palm-dead",FROND_SHADE);

  function buildFanBlade(tilt,spread,nSegs,hang,seed){
    const q=hk.rng(seed),p=[],idx=[],c=Math.cos(tilt),s=Math.sin(tilt);
    const out=(x,d,u)=>[x,d*s+u*c,d*c-u*s];
    const push=v=>(p.push(...v),p.length/3-1);
    const strip=rows=>{let prev=null;for(const [a,b] of rows){const cur=[push(a),push(b)];if(prev)idx.push(prev[0],prev[1],cur[1],prev[0],cur[1],cur[0]);prev=cur;}};
    const STALK=0.78;
    strip([[out(-0.02,0,0),out(0.02,0,0)],[out(-0.015,STALK,0),out(0.015,STALK,0)]]);
    for(let i=0;i<nSegs;i++){
      const a=(i/(nSegs-1)*2-1)*spread,L1=(0.88+0.12*Math.cos(a))*(0.86+0.26*q());
      const dx=Math.sin(a),dd=Math.cos(a),drop=hang*(0.7+0.6*q());
      strip([[0.05,0.015],[0.48,0.068],[0.80,0.026],[1.0,0.008]].map(([t,w])=>{
        const rr=t*L1,sag=drop*Math.pow(Math.max(0,t-0.38)/0.62,1.6)*L1;
        const m=out(dx*rr,STALK+dd*rr,-0.16*Math.abs(dx)*rr);m[1]-=sag;
        const e=out(dd*w,-dx*w,0);
        return [[m[0]-e[0],m[1]-e[1],m[2]-e[2]],[m[0]+e[0],m[1]+e[1],m[2]+e[2]]];
      }));
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(p,3));
    g.setIndex(idx);g.computeVertexNormals();
    return g;
  }

  const fanGeos=[1.15,0.65,0.18,-0.32,-0.78].map((t,i)=>buildFanBlade(t,1.95,8,0.32+0.12*i,301+i));
  const deadGeo=buildFanBlade(-1.24,0.95,5,0.12,350);
  const turn=new T.Object3D();

  function addFanPalm(x,y,z,h,lean=0.8,leanAng=0,scale=1.0,skirt=6){
    const at=t=>V(x+Math.cos(leanAng)*lean*t*t,y+h*t,z+Math.sin(leanAng)*lean*t*t);
    const curve=new T.CatmullRomCurve3([0,0.33,0.67,1].map(at));
    const trunk=new T.Mesh(new T.TubeGeometry(curve,8,0.15*scale,6,false),palmBark);
    ground.add(trunk);
    const top=at(1);
    for(let i=0;i<16;i++){
      const f=(i+0.5)/16,j=Math.min(4,Math.floor(Math.pow(f,0.88)*5));
      turn.rotation.set((r()-0.5)*0.26,i*2.4+r()*0.5,(r()-0.5)*0.26,"YXZ");turn.updateMatrix();
      const s=scale*(0.88+0.34*r());
      emit(ground,palmLeaf,fanGeos[j],top.x,top.y+0.20*scale-0.28*f*scale,top.z,s,s,s,turn.quaternion.clone());
    }
    for(let i=0;i<skirt;i++){
      turn.rotation.set((r()-0.5)*0.18,i*2.4+r()*0.5,(r()-0.5)*0.18,"YXZ");turn.updateMatrix();
      const s=scale*(0.72+0.32*r());
      emit(ground,palmDead,deadGeo,top.x,top.y-0.08*scale-0.55*(i/Math.max(1,skirt))*scale,top.z,s,s,s,turn.quaternion.clone());
    }
  }

  // Two iconic tall fan palms RELOCATED inside the North Gate flanking the uphill driveway (exact 01, 02.jpg — NOT against North Wing windows!)
  addFanPalm(-0.4,0.40,-45.2,9.6,1.1,2.2,1.05,11);
  addFanPalm(-6.2,1.25,-48.2,8.4,0.8,1.5,0.98,10);
  // Lush clustered multi-stem low fan palms in the SE South forecourt bed right of Porte-Cochère (exact 39, 40.jpg, Finding #19!)
  addFanPalm(MX+5.8,Y.plaza+0.12,Z1+1.55,2.3,0.35,0.5,0.82,7);
  addFanPalm(MX+7.0,Y.plaza+0.12,Z1+1.68,2.9,0.42,-0.5,0.88,8);
  addFanPalm(MX+8.2,Y.plaza+0.12,Z1+1.65,2.6,0.36,0.8,0.84,7);
  addFanPalm(MX+9.4,Y.plaza+0.12,Z1+1.75,2.0,0.30,-0.8,0.74,6);
  addFanPalm(MX+6.4,Y.plaza+0.12,Z1+2.10,1.5,0.22,1.2,0.68,5);
  // Two tall fan palms on the West coastal slope just outside the SW forecourt (39, 27.jpg!)
  addFanPalm(-19.8,slopeY(-19.8,39.0),39.0,6.8,0.9,2.8,0.94,9);
  addFanPalm(-19.4,slopeY(-19.4,43.2),43.2,5.8,0.7,2.5,0.88,8);
};
