// Close-tier Pok Fu Lam Road transition, street furniture & street nameplate (03.jpg) for 伯大尼修院 · Béthanie.
// Follows exact OpenStreetMap Pok Fu Lam Road alignment (way/944309272) and 2014/2017/2026 photos.
window.bethanieStreet=(kit,ctx)=>{
  const {T,hk,pi,box,tube,face,ground}=kit;
  const {PFL_KERB,mats}=ctx;
  const atlas=hk.atlas;

  function buildRibbon(pts,d0,d1,y0,y1,mat,name="",i0=0,i1=pts.length-1,shared=null){
    const pos=[],uv=[],idx=[];
    let norms,sLen,totalLen;
    if(shared){({norms,sLen,totalLen}=shared);}
    else{
      norms=[];sLen=[0];
      for(let i=1;i<pts.length;i++)sLen.push(sLen[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
      for(let i=0;i<pts.length;i++){
        const p0=pts[Math.max(0,i-1)],p1=pts[Math.min(pts.length-1,i+1)];
        const dx=p1[0]-p0[0],dz=p1[1]-p0[1],dl=Math.hypot(dx,dz)||1;
        norms.push([-dz/dl,dx/dl]);
      }
      totalLen=sLen[sLen.length-1]||1;
    }
    for(let i=i0;i<=i1;i++){
      const [px,pz]=pts[i],[nx,nz]=norms[i],u=sLen[i]/totalLen;
      pos.push(px+nx*d0,y0,pz+nz*d0);uv.push(u,0);
      pos.push(px+nx*d1,y1,pz+nz*d1);uv.push(u,1);
      if(i>i0){
        const k=(i-i0-1)*2;
        idx.push(k,k+3,k+2,k,k+1,k+3);
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    geo.setIndex(idx);geo.computeVertexNormals();
    const mesh=new T.Mesh(geo,mat);
    if(name)mesh.name=name;
    mesh.receiveShadow=true;
    ground.add(mesh);
    return {mesh,norms,sLen,totalLen};
  }

  const whiteTex=mats.street.white;
  const DUSK=atlas?`outgoingLight=mix(outgoingLight,vec3(.014,.032,.041),(1.-fade)*.96);`:"";

  // 1. Interlocking Grey Brick Footway along Pok Fu Lam Road (opaque middle frontage so site ground is watertight; only outer ends fade!)
  const FOOT_SHADER=`
    vec2 q=hkPos.xz,s=vec2(.22,.11),g=q/s;g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g),r=min(fract(g),1.-fract(g))*s;
    float fw=btFine(q),near=1.-smoothstep(.003,.016,fw);
    float j=1.-smoothstep(.004,.010+fw,min(r.x,r.y));
    vec3 c=mix(vec3(.21,.20,.19),vec3(.27,.255,.235),hsHash(id))*(.84+.28*hsValue(q*.48));
    c*=1.-.42*j*min(1.,.014/fw+.08);
    c*=1.+near*.18*(hsHash(floor(q*170.))-.5);
    c*=1.-.22*smoothstep(.58,.84,hsValue(q*1.2+5.));
    float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    outgoingLight=c*light*${atlas?".68":".86"};
    if(btNight>.5)outgoingLight+=c*.24;
  `;
  const footMatSolid=new T.MeshStandardMaterial({color:0x86817a,map:whiteTex,roughness:0.94,transparent:false,depthWrite:true,side:T.DoubleSide});
  footMatSolid.userData.quiet="studio_only_road_extension";
  mats.shade(footMatSolid,"pfl-footway-solid",FOOT_SHADER);

  const footMat=new T.MeshStandardMaterial({color:0x86817a,map:whiteTex,roughness:0.94,transparent:true,depthWrite:false,side:T.DoubleSide});
  footMat.userData.quiet="studio_only_road_extension";
  mats.shade(footMat,"pfl-footway",FOOT_SHADER+`
    float fade=smoothstep(0.,.12,vMapUv.x)*(1.-smoothstep(.88,1.,vMapUv.x));
    ${DUSK}
    diffuseColor.a=fade;
  `);

  // 2. Granite Kerb along Pok Fu Lam Road (opaque middle frontage; only outer ends fade!)
  const KERB_SHADER=`
    vec2 q=hkPos.xz;float fw=btFine(q);
    float seg=abs(fract(vMapUv.x*160.)-.5);
    outgoingLight*=.76+.22*hsHash(vec2(floor(vMapUv.x*160.),3.))+.12*(hsValue(q*18.)-.5);
    outgoingLight*=1.-.40*smoothstep(.44,.49,seg)*min(1.,.02/fw);
  `;
  const kerbMatSolid=new T.MeshStandardMaterial({color:atlas?0x68655e:0x969188,map:whiteTex,roughness:0.90,transparent:false,depthWrite:true,side:T.DoubleSide});
  kerbMatSolid.userData.quiet="studio_only_road_extension";
  mats.shade(kerbMatSolid,"pfl-kerb-solid",KERB_SHADER);

  const kerbMat=new T.MeshStandardMaterial({color:atlas?0x68655e:0x969188,map:whiteTex,roughness:0.90,transparent:true,depthWrite:false,side:T.DoubleSide});
  kerbMat.userData.quiet="studio_only_road_extension";
  mats.shade(kerbMat,"pfl-kerb",KERB_SHADER+`
    float fade=smoothstep(0.,.12,vMapUv.x)*(1.-smoothstep(.88,1.,vMapUv.x))${atlas?"*(1.-vMapUv.y*.32)":""};
    ${DUSK}
    diffuseColor.a=fade;
  `);

  // 3. Pok Fu Lam Road Worn Asphalt Carriageway
  const roadW=atlas?3.6:7.8;
  const roadMat=new T.MeshStandardMaterial({color:0x5e6062,map:whiteTex,roughness:0.95,transparent:true,depthWrite:false,side:T.DoubleSide});
  roadMat.userData.quiet="studio_only_road_extension";
  mats.shade(roadMat,"pfl-asphalt",`
    vec2 q=hkPos.xz;float fw=btFine(q),near=1.-smoothstep(.003,.016,fw);
    float n1=hsValue(q*.35),n2=hsValue(q*1.8+6.),grain=hsHash(floor(q*150.));
    vec3 c=vec3(.17,.175,.18)*(.78+.32*n1+.14*n2)*(1.+near*.22*(grain-.5));
    float lat=vMapUv.y*${roadW.toFixed(2)};
    c*=1.-.28*exp(-lat*2.8);
    c*=1.-.12*smoothstep(.5,.0,abs(lat-1.7));
    float worn=smoothstep(.18,.52,hsValue(q*5.)*.6+hsValue(q*18.)*.4);
    float dy1=1.-smoothstep(.03,.055+fw,abs(lat-.28));
    float dy2=1.-smoothstep(.03,.055+fw,abs(lat-.48));
    c=mix(c,vec3(.48,.33,.06)*(.85+.25*n2),max(dy1,dy2)*mix(.45,.90,worn)*${atlas?".30":"1.0"});
    ${atlas?"":`
      float dash=step(.45,fract(vMapUv.x*32.));
      float cl=(1.-smoothstep(.04,.075+fw,abs(lat-3.65)))*dash;
      c=mix(c,vec3(.50,.50,.47)*(.85+.25*n2),cl*mix(.35,.88,worn));
    `}
    float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    outgoingLight=c*light*${atlas?".62":".92"};
    if(btNight>.5)outgoingLight+=c*vec3(.78,.66,.46)*.38;
    float alongFade=smoothstep(0.,.14,vMapUv.x)*(1.-smoothstep(.86,1.,vMapUv.x));
    float outFade=1.-smoothstep(${atlas?"0.04,0.84":"0.68,1.0"},vMapUv.y);
    float fade=alongFade*outFade;
    ${DUSK}
    diffuseColor.a=fade;
  `);

  // Split Pok Fu Lam Road footway & kerb into opaque middle frontage (1..9) + fading outer ends (0..1, 9..10)
  const rib=buildRibbon(PFL_KERB,-2.6,0.0,0.14,0.14,footMat,"studio_only_road_extension",0,1);
  buildRibbon(PFL_KERB,-2.6,0.0,0.14,0.14,footMatSolid,"studio_only_road_extension",1,9,rib);
  buildRibbon(PFL_KERB,-2.6,0.0,0.14,0.14,footMat,"studio_only_road_extension",9,10,rib);
  buildRibbon(PFL_KERB,0.0,0.24,0.14,0.14,kerbMat,"studio_only_road_extension",0,1,rib);
  buildRibbon(PFL_KERB,0.0,0.24,0.14,0.14,kerbMatSolid,"studio_only_road_extension",1,9,rib);
  buildRibbon(PFL_KERB,0.0,0.24,0.14,0.14,kerbMat,"studio_only_road_extension",9,10,rib);
  buildRibbon(PFL_KERB,0.24,0.28,0.14,0.01,kerbMat,"studio_only_road_extension",0,1,rib);
  buildRibbon(PFL_KERB,0.24,0.28,0.14,0.01,kerbMatSolid,"studio_only_road_extension",1,9,rib);
  buildRibbon(PFL_KERB,0.24,0.28,0.14,0.01,kerbMat,"studio_only_road_extension",9,10,rib);
  buildRibbon(PFL_KERB,0.24,0.24+roadW,0.01,0.01,roadMat,"studio_only_road_extension",0,10,rib);

  // 4. Official HK_PROPS.roadside Furniture along Pok Fu Lam Road
  const r=window.HK_PROPS.roadside({hk,group:ground,seed:"bethanie"});
  function sampleKerb(idx,t,latOff){
    const a=PFL_KERB[idx],b=PFL_KERB[idx+1];
    const dx=b[0]-a[0],dz=b[1]-a[1],dl=Math.hypot(dx,dz)||1;
    const nx=-dz/dl,nz=dx/dl;
    const x=a[0]+dx*t+nx*latOff,z=a[1]+dz*t+nz*latOff;
    return {x,z,heading:Math.atan2(nx,nz),along:Math.atan2(dx,dz)};
  }

  const railRun1=PFL_KERB.slice(2,8).map((p,idx)=>{
    const n=rib.norms[idx+2];
    return [p[0]-n[0]*0.32,p[1]-n[1]*0.32];
  });
  r.rail(railRun1,{y:0.14,height:1.05});
  const railRun2=PFL_KERB.slice(9).map((p,idx)=>{
    const n=rib.norms[idx+9];
    return [p[0]-n[0]*0.32,p[1]-n[1]*0.32];
  });
  if(railRun2.length>=2)r.rail(railRun2,{y:0.14,height:1.05});

  for(const [si,st] of [[3,0.4],[5,0.6],[7,0.2],[9,0.5]]){
    const s=sampleKerb(si,st,-0.48);
    r.lamp(s.x,s.z,s.heading,{y:0.14,height:8.8,reach:1.55});
  }
  for(const [si,st] of [[4,0.5],[6,0.5],[7,0.8],[8,0.6]]){
    const s=sampleKerb(si,st,0.52);
    r.grate(s.x,s.z,{y:0.015,turn:s.along});
  }
  for(const [si,st] of [[5,0.2],[7,0.5],[8,0.2]]){
    const s=sampleKerb(si,st,-1.25);
    r.cover(s.x,s.z,{y:0.142,size:0.62,turn:s.along});
  }
  const tac=sampleKerb(7,0.92,-1.10);
  r.tactile(tac.x,tac.z,{y:0.142,count:5,turn:tac.along});

  // Black cast-iron entrance bollards across North Gate driveway mouth (16.jpg!)
  const bollardMat=ctx.bronzeDark;
  for(const t of [0.18,0.42,0.66,0.88]){
    const b=sampleKerb(8,t,-0.65);
    tube(ground,bollardMat,b.x,0.14+0.44,b.z,0.068,0.88,0.052,10);
    tube(ground,bollardMat,b.x,0.14+0.91,b.z,0.075,0.08,0.02,10);
  }

  // Official Hong Kong Street Nameplate at North Gate footway (verbatim from 2026-04-25 photo 03.jpg, Finding #16!)
  // Placed cleanly beside the drainage channel so it frames 03.jpg without blocking "伯大尼" in 01/02.jpg, and pole stops cleanly at plaque base!
  const stSpot=sampleKerb(7,0.28,-0.52);
  const stTex=hk.canvas(512,192,(c,w,h)=>{
    c.fillStyle="#14181c";c.fillRect(0,0,w,h);
    // Iconic HK white arrow-ended street plaque inset
    c.fillStyle="#e8eae6";
    c.beginPath();c.moveTo(46,12);c.lineTo(w-46,12);c.lineTo(w-10,h/2);c.lineTo(w-46,h-12);c.lineTo(46,h-12);c.lineTo(10,h/2);c.closePath();c.fill();
    c.fillStyle="#12161a";c.textAlign="center";c.textBaseline="middle";
    c.font="700 44px sans-serif";c.fillText("Pok Fu Lam Road",w/2,64);
    c.font="700 48px 'Noto Sans TC', sans-serif";c.fillText("薄 扶 林 道",w/2,130);
    c.font="700 26px sans-serif";c.fillText("147-141",92,130);c.fillText("139-131",w-92,130);
  });
  stTex.colorSpace=T.SRGBColorSpace;
  const postMat=kit.metal(0x6e747a,0.42);
  // Stop pole neatly AT the bottom edge of the street plaque (0.14 + 2.01 = 2.15, plaque centered at 2.32!) -> ZERO pole crossing the text!
  tube(ground,postMat,stSpot.x,0.14+1.00,stSpot.z,0.036,2.00,0.036,8);
  const sg=new T.Group();sg.position.set(stSpot.x,0.14+2.18,stSpot.z);sg.rotation.y=stSpot.heading;
  const pl=new T.Mesh(new T.BoxGeometry(0.96,0.34,0.03),kit.mat(0x24282c,0.6,0.2));
  sg.add(pl);
  for(const s of [-1,1]){
    const pf=new T.Mesh(new T.PlaneGeometry(0.94,0.32),new T.MeshStandardMaterial({map:stTex,roughness:0.45,metalness:0.05}));
    pf.position.z=s*0.017;if(s<0)pf.rotation.y=pi;sg.add(pf);
  }
  ground.add(sg);

  r.finish("pokfulam");
};
