// Blue House Cluster, close-range street connections & roadside furniture:
// Connects Stone Nullah Lane (+Z), Hing Wan Street (+X), King Sing Street (-X) & rear service lane (-Z)
// at exact OSM widths with rough brushed Hong Kong poured-concrete carriageways (tar expansion joints,
// utility patches, coarse aggregate grit & weathered granite kerbs), HK_PROPS.roadside grates/covers/
// tactile/lines/lamps/floodlights, and smooth alpha-feathering (+ dark basemap harmonization in atlas
// AND edge-faded road paint markings) so ZERO hard-cut grey slab or protruding line ever appears.
window.blueHouseStreet=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,box,tube,beam,face,edge,ground,roof}=kit;
  const {gY,uFromX,bhFront,bhKingSing,bhHingWan,ohCourt,OH,stoneGranite,whiteTrim,noEntryRed,atlas,bhMaterials}=ctx;
  const {shade,HOLD}=bhMaterials;

  // King Sing St exact parallel frame (unit outward normal across King Sing St: [-0.9328, +0.3604])
  const ksN=[-0.9328,0.3604],ksT=[-0.3604,-0.9328];
  const dKS=(x,z)=>(x+1.92)*ksN[0]+(z-16.81)*ksN[1];

  // Smooth outer edge feather mask in local metres:
  // - In atlas (mapExterior): dark-blended feathering melting seamlessly into Wan Chai dark basemap without covering opposite blocks.
  // - In viewer: full real street width to opposite kerbs & opposite sidewalks on Stone Nullah Ln (+Z), Hing Wan St (+X) & King Sing St (-X),
  //   including the Stone Nullah Ln NW junction bend toward [-20, 36], fading smoothly ONLY past the opposite sidewalks!
  const EDGE_FN=`
    float bhKsD(vec2 p){return (p.x+1.92)*(-0.9328)+(p.y-16.81)*(0.3604);}
    float bhEdge(vec3 pos){
      vec2 p=pos.xz;
      float ks=bhKsD(p);
      float k=1.;
      ${atlas?`
      k*=1.-smoothstep(21.0,26.5,p.y);
      k*=1.-smoothstep(17.4,21.0,p.x);
      k*=1.-smoothstep(2.0,5.6,ks);
      k*=smoothstep(-20.5,-17.5,p.y);
      k*=smoothstep(-12.0,-6.5,p.x+(p.y-16.8)*(-0.36));
      `:`
      float onSNL=smoothstep(18.5,24.5,p.y);
      k*=1.-smoothstep(37.5,45.5,p.y);
      k*=1.-smoothstep(24.5,32.5,p.x);
      k*=smoothstep(-32.5,-24.0,p.y);
      // Down King Sing St (z<19): fade past opposite kerb (ks=9.5..16.5); out on Stone Nullah Ln (z>24): stay full-width along NW bend to x=-25..-34!
      k*=mix(1.-smoothstep(9.5,16.5,ks), smoothstep(-34.0,-25.0,p.x), onSNL);
      `}
      return clamp(k,0.,1.);
    }
  `;
  const DUSK=atlas?`
    float bhFadeM=1.-bhEdge(hkPos);
    outgoingLight=mix(outgoingLight,vec3(.011,.024,.033),smoothstep(.02,.72,bhFadeM)*.96);
  `:"";

  // Helper: create smoothly feathered ground material
  const feathered=(hex,key,body,rough=.94,extra="")=>{
    const m=new T.MeshStandardMaterial({color:hex,roughness:rough,metalness:0,transparent:true,depthWrite:false});
    shade(m,key,body+DUSK+"diffuseColor.a=bhEdge(hkPos);",EDGE_FN+extra);
    return m;
  };

  // Helper: wrap an existing material (such as HK_PROPS.roadside paint lines!) with the exact same bhEdge fade
  function wrapPaintFade(mat0,suffix){
    const m=mat0.clone();
    m.transparent=true;m.depthWrite=false;
    const prev=mat0.onBeforeCompile,prevKey=mat0.customProgramCacheKey?mat0.customProgramCacheKey():"";
    m.userData={...mat0.userData};
    m.customProgramCacheKey=()=>prevKey+"-bhpf-"+suffix+(atlas?"-m":"-v");
    m.onBeforeCompile=s=>{
      if(prev) prev(s);
      Object.assign(s.uniforms,{hkLocal:{value:hk.toLocal}});
      if(!s.vertexShader.includes("varying vec3 hkPos;")){
        s.vertexShader="varying vec3 hkPos;uniform mat4 hkLocal;\n"+s.vertexShader.replace("#include <project_vertex>",`
          vec4 hkV0=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            hkV0=instanceMatrix*hkV0;
          #endif
          hkPos=(hkLocal*modelMatrix*hkV0).xyz;
          #include <project_vertex>`);
      }
      if(!s.fragmentShader.includes("varying vec3 hkPos;")) s.fragmentShader="varying vec3 hkPos;\n"+s.fragmentShader;
      s.fragmentShader=s.fragmentShader
        .replace("void main() {",EDGE_FN+"\nvoid main() {")
        .replace("#include <opaque_fragment>",`
          float bhPA=bhEdge(hkPos);
          ${atlas?"outgoingLight=mix(vec3(.011,.024,.033),outgoingLight,smoothstep(.05,.88,bhPA));":""}
          diffuseColor.a*=smoothstep(.08,.75,bhPA);
          #include <opaque_fragment>`);
    };
    return m;
  }

  // ---- 1. Rough Brushed Hong Kong Poured-Concrete Carriageway Shader (48.jpg, 03.jpg, 50.jpg!)
  // Crisp tarred expansion joints, coarse broom-brushed aggregate visible at street distance,
  // utility trench patches, hairline cracks, tyre tracks & gutter grit!
  const roadMat=feathered(0x88837d,"road",`
    vec2 q=hkPos.xz;float fw=bhFine(q),near=1.-smoothstep(.004,.075,fw);
    float ks=bhKsD(q);
    vec2 uv=q;
    if(ks>1.35&&q.y<20.2) uv=vec2((q.x+1.92)*(-0.3604)+(q.y-16.81)*(-0.9328),ks);
    else if(q.x>16.1&&q.y<19.4) uv=vec2(q.y,q.x-16.3);
    vec2 cell=vec2(4.0,3.2),g=uv/cell,id=floor(g),r=abs(fract(g+.5)-.5)*cell;
    float n1=hsValue(q*.46+3.),n2=hsValue(q*2.4+9.),h=hsHash(id);
    // Authentic warm-grey Hong Kong concrete carriageway (calibrated brightness to 03.jpg; dark-blended in atlas!)
    vec3 c=vec3(${atlas?".098,.097,.094":".242,.234,.224"})*(.84+.24*n1+.12*(n2-.5))*(.88+.20*h);
    // Prominent dark tar-filled concrete expansion joints clearly readable from street distance (48.jpg!)
    float joint=(1.-smoothstep(.010,.028+fw,min(r.x,r.y)))*min(1.,.042/fw+.08);
    float bevelEdge=(1.-smoothstep(.024,.065+fw,min(r.x,r.y)))*(1.-joint)*.14;
    c*=1.-.64*joint+bevelEdge;
    // Coarse brushed concrete aggregate & broom-dragged striations clearly visible in 48.jpg & 50.jpg!
    float grit=(hsHash(floor(q*115.))-.5)*.28+(hsValue(q*26.)-.5)*.16;
    float broom=(hsValue(uv*vec2(1.8,32.))-.5)*.12;
    c*=1.+near*(grit+broom);
    // Irregular hairline slab cracks & darker asphalt/concrete utility reinstatement patches (48.jpg!)
    float crack=abs(hsValue(q*vec2(.95,1.25)+hsValue(q*3.0)*.34)-.5);
    c*=1.-.36*(1.-smoothstep(.0,.006+fw*.35,crack))*near*step(.48,hsValue(q*.38+17.));
    float patchS=step(.80,hsHash(floor(uv/vec2(3.4,2.0)+5.)));
    c=mix(c,c*.70,patchS*.68);
    // Tyre-wear tracks along traffic lanes & dark damp kerbside gutter grit
    float lane=abs(fract(uv.y/3.2)-.5);
    c*=1.-.15*smoothstep(.15,.0,abs(lane-.22))-.12*smoothstep(.14,.0,lane)*n2;
    float dGutter=min(min(min(abs(q.y-18.78),abs(q.y-31.50)),min(abs(q.x-16.32),abs(q.x-20.80))),min(abs(ks-1.45),abs(ks-6.20)));
    c*=1.-.36*exp(-dGutter*3.2);
    float lum=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    outgoingLight=c*lum*.94;
    if(bhNight>.5){
      float pool=exp(-dot(q-vec2(2.2,19.8),q-vec2(2.2,19.8))*.025)+.6*exp(-dot(q-vec2(16.5,5.5),q-vec2(16.5,5.5))*.03);
      outgoingLight+=c*vec3(.85,.68,.42)*(.05+.32*pool);
    }
  `,.95);

  // Opposite sidewalk concrete (viewer only, feathered seamlessly)
  const oppWalkMat=feathered(0x827f78,"oppwalk",`
    vec2 q=hkPos.xz;float fw=bhFine(q),near=1.-smoothstep(.003,.045,fw);
    vec2 s=vec2(1.25,1.25),g=q/s,id=floor(g),r=min(fract(g),1.-fract(g))*s;
    float joint=(1.-smoothstep(.004,.010+fw,min(r.x,r.y)))*min(1.,.018/fw+.05);
    vec3 c=vec3(.238,.232,.222)*(.86+.20*hsHash(id))*(.86+.22*hsValue(q*.5+7.));
    c*=1.+near*.20*(hsHash(floor(q*135.))-.5);
    c*=1.-.46*joint;
    float lum=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    outgoingLight=c*lum*.94;
  `,.92);

  // Weathered rough Hong Kong granite kerb stones (90 cm blocks, speckled grain, dark gutter grime & chipped joints, 48.jpg!)
  const kerbMat=new T.MeshStandardMaterial({color:atlas?0x666664:0x949086,roughness:.90,metalness:0});
  shade(kerbMat,"kerb",HOLD+`
    vec3 n=bhN;vec2 q=bhFace(hkPos,n);float fw=bhFine(q),near=1.-smoothstep(.003,.040,fw);
    float j=abs(fract((hkPos.x+hkPos.z)/.90)-.5)*.90;
    float speck=hsHash(floor(q*160.))-.5;
    outgoingLight*=.78+.26*hsHash(vec2(floor((hkPos.x+hkPos.z)/.90),4.))+near*(.24*speck+.14*(hsValue(q*24.)-.5));
    outgoingLight*=1.-.56*smoothstep(.435,.45+fw,j)*min(1.,.018/fw+.06);
    outgoingLight*=mix(.62,1.,smoothstep(-.12,.04,hkPos.y-bhGround(hkPos)+.14));
  `);

  // Feathered opposite granite kerb material (viewer only, melts cleanly with bhEdge at street ends)
  const oppKerbMat=feathered(0x949086,"oppkerb",HOLD+`
    vec3 n=bhN;vec2 q=bhFace(hkPos,n);float fw=bhFine(q),near=1.-smoothstep(.003,.040,fw);
    float j=abs(fract((hkPos.x+hkPos.z)/.90)-.5)*.90;
    float speck=hsHash(floor(q*160.))-.5;
    outgoingLight*=.78+.26*hsHash(vec2(floor((hkPos.x+hkPos.z)/.90),4.))+near*(.24*speck+.14*(hsValue(q*24.)-.5));
    outgoingLight*=1.-.56*smoothstep(.435,.45+fw,j)*min(1.,.018/fw+.06);
  `,.90);

  // Smooth terrain-following carriageway surface: eases smoothly to y=0.02 at outer atlas fade edges
  const roadY=(x,z)=>{
    const base=gY(x,z)-0.14;
    if(!atlas) return base;
    const outZ=Math.max(0,(z-21.0)/5.5),outX=Math.max(0,(x-17.4)/3.6),outK=Math.max(0,(dKS(x,z)-2.0)/3.6),outB=Math.max(0,(-17.5-z)/3.0);
    const f=Math.min(1,Math.max(outZ,outX,outK,outB));
    return base*(1-f*f)+0.02*(f*f);
  };
  function slopedGrid(matRef,corners,nx,nz,yFn,isExt=true){
    const [p00,p10,p11,p01]=corners;
    const pos=[],uv=[],idx=[];
    for(let j=0;j<=nz;j++){
      const v=j/nz;
      for(let i=0;i<=nx;i++){
        const u=i/nx;
        const x=(1-u)*(1-v)*p00[0]+u*(1-v)*p10[0]+u*v*p11[0]+(1-u)*v*p01[0];
        const z=(1-u)*(1-v)*p00[1]+u*(1-v)*p10[1]+u*v*p11[1]+(1-u)*v*p01[1];
        pos.push(x,yFn(x,z),z);
        uv.push(x,z);
      }
    }
    const stride=nx+1;
    for(let j=0;j<nz;j++){
      for(let i=0;i<nx;i++){
        const a=j*stride+i,b=a+1,c=a+stride+1,d=a+stride;
        idx.push(a,d,c,a,c,b);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const nArr=g.attributes.normal.array;
    if(nArr[1]<0){
      for(let k=0;k<idx.length;k+=3){const t=idx[k+1];idx[k+1]=idx[k+2];idx[k+2]=t;}
      g.setIndex(idx);g.computeVertexNormals();
    }
    const mesh=new T.Mesh(g,matRef);
    mesh.receiveShadow=!atlas;
    mesh.castShadow=false;
    mesh.renderOrder=-0.1;
    if(isExt) mesh.name="studio_only_road_extension";
    ground.add(mesh);
    return mesh;
  }

  // ---- 2. Cluster Sidewalk Island with Rounded 14 cm Granite Kerbs
  const R=1.25;
  const arcPts=(cx,cz,r,a0,a1,n)=>Array.from({length:n+1},(_,i)=>{
    const a=a0+(a1-a0)*i/n;return [cx+Math.cos(a)*r,cz+Math.sin(a)*r];
  });
  const islandLoop=[
    ...arcPts(-2.15,17.53,R,Math.PI*0.86,Math.PI*0.50,5),
    ...arcPts(15.07,17.53,R,Math.PI*0.50,0.0,5),
    [16.32,-16.85],
    [-16.45,-17.05],
    [-9.95,-0.15],
  ];

  {
    // Split sidewalk island strictly along the gY x=-1.92 slope hinge so every triangle sits flush on gY(x,z)
    // and NEVER bows above the courtyard grass pavers!
    const islandLeft=[
      ...arcPts(-2.15,17.53,R,Math.PI*0.86,Math.PI*0.50,5),
      [-1.92,18.78],[-1.92,-16.95],[-16.45,-17.05],[-9.95,-0.15],
    ];
    const islandRight=[
      [-1.92,18.78],
      ...arcPts(15.07,17.53,R,Math.PI*0.50,0.0,5),
      [16.32,-16.85],[-1.92,-16.95],
    ];
    for(const poly of [islandLeft,islandRight]){
      const topPts=poly.map(([x,z])=>[x,gY(x,z),z]);
      const v2=poly.map(([x,z])=>new T.Vector2(x,z));
      for(const [a,b,c] of T.ShapeUtils.triangulateShape(v2,[])){
        face(ground,ctx.footpath,topPts[c],topPts[b],topPts[a]);
      }
    }
    for(let i=0;i<islandLoop.length;i++){
      const j=(i+1)%islandLoop.length;
      const [x0,z0]=islandLoop[i],[x1,z1]=islandLoop[j];
      const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz);
      if(len<0.05)continue;
      let nx=-dz/len,nz=dx/len;
      if((0-x0)*nx+(0-z0)*nz<0){nx=-nx;nz=-nz;}
      const y0=gY(x0,z0),y1=gY(x1,z1);
      const y0b=roadY(x0,z0)-0.04,y1b=roadY(x1,z1)-0.04;
      const kw=0.22;
      face(ground,kerbMat,[x0,y0b,z0],[x1,y1b,z1],[x1,y1+0.006,z1],[x0,y0+0.006,z0]);
      face(ground,kerbMat,[x0,y0+0.008,z0],[x1,y1+0.008,z1],[x1+nx*kw,y1+0.008,z1+nz*kw],[x0+nx*kw,y0+0.008,z0+nz*kw]);
    }
  }

  // Linear galvanized steel drainage grating strip along King Sing St courtyard edge (verified 43.jpg!)
  {
    const drainEdge=edge([-8.36,0.05],[-13.26,-12.22]);
    const drainTex=hk.canvas(512,64,(c,W,H)=>{
      c.fillStyle="#6c7074";c.fillRect(0,0,W,H);
      c.fillStyle="#222528";
      for(let x=6;x<W;x+=14) c.fillRect(x,8,7,H-16);
      c.strokeStyle="#949a9e";c.lineWidth=4;c.strokeRect(2,2,W-4,H-4);
    });
    drainTex.wrapS=T.RepeatWrapping;drainTex.repeat.set(6,1);
    const drainMat=new T.MeshStandardMaterial({map:drainTex,roughness:.52,metalness:.35});
    const yA=gY(-8.36,0.05)+0.046,yB=gY(-13.26,-12.22)+0.046;
    const [ax,,az]=drainEdge.pt(-drainEdge.w/2,0,0.0), [bx,,bz]=drainEdge.pt(drainEdge.w/2,0,0.0);
    const [cx,,cz]=drainEdge.pt(drainEdge.w/2,0,0.28), [dx,,dz]=drainEdge.pt(-drainEdge.w/2,0,0.28);
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute([ax,yA,az, bx,yB,bz, cx,yB,cz, dx,yA,dz],3));
    g.setAttribute("uv",new T.Float32BufferAttribute([0,0, 1,0, 1,1, 0,1],2));
    g.setIndex([0,2,1, 0,3,2]);g.computeVertexNormals();
    const dm=new T.Mesh(g,drainMat);dm.receiveShadow=true;ground.add(dm);
    // Light grey square concrete border tile strip inside courtyard along Orange House (43.jpg left edge!)
    const ohStrip=edge([-13.20,-11.78],[-3.70,-11.62]);
    const yC=gY(-13.20,-11.78)+0.045,yD=gY(-3.70,-11.62)+0.045;
    face(ground,stoneGranite,
      [...ohStrip.pt(-ohStrip.w/2,0,-0.45)].map((v,k)=>k===1?yC:v),
      [...ohStrip.pt(ohStrip.w/2,0,-0.45)].map((v,k)=>k===1?yD:v),
      [...ohStrip.pt(ohStrip.w/2,0,0.45)].map((v,k)=>k===1?yD:v),
      [...ohStrip.pt(-ohStrip.w/2,0,0.45)].map((v,k)=>k===1?yC:v));
  }

  // ---- 3. Full-Width Feathered Concrete Streets extending cleanly across to opposite kerbs & sidewalks!
  {
    const xL=atlas?-24:-36, xR=atlas?24:36, zB=atlas?-23:-34, zF=atlas?28:48;
    slopedGrid(roadMat,[[xL,zB],[xR,zB],[xR,zF],[xL,zF]],atlas?18:24,atlas?18:24,roadY,true);
  }
  if(!atlas){
    // Helper: feathered opposite granite kerb riser + top cap along polyline [[x0,z0],[x1,z1]]
    const oppKerb=(a,b,outN)=>{
      const segs=12,kw=0.22;
      const pos=[],idx=[];
      for(let i=0;i<=segs;i++){
        const f=i/segs, x=a[0]+(b[0]-a[0])*f, z=a[1]+(b[1]-a[1])*f;
        const yb=roadY(x,z)-0.02, yt=roadY(x,z)+0.146;
        pos.push(x,yb,z, x,yt,z, x+outN[0]*kw,yt,z+outN[1]*kw);
      }
      for(let i=0;i<segs;i++){
        const k=i*3, n=(i+1)*3;
        idx.push(k,k+1,n+1, k,n+1,n);
        idx.push(k+1,k+2,n+2, k+1,n+2,n+1);
      }
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
      g.setIndex(idx);g.computeVertexNormals();
      const m=new T.Mesh(g,oppKerbMat);m.receiveShadow=true;m.name="studio_only_road_extension";ground.add(m);
    };
    // Stone Nullah Lane opposite sidewalk & granite kerb (z=33.5 straight section to x=-12 + smooth NW bend, staying strictly outside yellow kerb line!)
    slopedGrid(oppWalkMat,[[-12,33.5],[34,33.5],[34,42.5],[-12,42.5]],12,4,(x,z)=>roadY(x,z)+0.14,true);
    oppKerb([-12,33.5],[34,33.5],[0,1]);
    slopedGrid(oppWalkMat,[[-32,48.5],[-12,33.5],[-12,42.5],[-32,55.5]],8,3,(x,z)=>roadY(x,z)+0.14,true);
    oppKerb([-32,48.5],[-12,33.5],[0.60,0.80]);
    // Hing Wan Street opposite sidewalk & granite kerb (x=20.8..27.5, real OSM carriageway width ~4.5 m!)
    slopedGrid(oppWalkMat,[[20.8,-32],[27.5,-32],[27.5,19.0],[20.8,19.0]],4,14,(x,z)=>roadY(x,z)+0.14,true);
    oppKerb([20.8,-32],[20.8,19.0],[1,0]);
    // King Sing Street opposite sidewalk & granite kerb (dKS=6.2..10.2, neatly clear of Stone Nullah Ln junction!)
    const ksPt=(s,d)=>[-1.92+ksT[0]*s+ksN[0]*d, 16.81+ksT[1]*s+ksN[1]*d];
    slopedGrid(oppWalkMat,[ksPt(1.5,6.2),ksPt(39,6.2),ksPt(39,10.2),ksPt(1.5,10.2)],12,3,(x,z)=>roadY(x,z)+0.14,true);
    oppKerb(ksPt(1.5,6.2),ksPt(39,6.2),ksN);
  }

  // ---- 4. Official HK_PROPS.roadside Street Furniture, Tactile Paving, Grates, Covers & Markings!
  const r=window.HK_PROPS.roadside({hk,group:ground,seed:"blue-house-wanchai"});

  // 4A. Worn single yellow kerbside line along King Sing St & Stone Nullah Ln + clipped/feathered white stop dashes!
  {
    const ksLinePts=[];
    for(let s=2.2;s<=33.5;s+=3.2){
      const x=-1.92+ksT[0]*s+ksN[0]*1.90, z=16.81+ksT[1]*s+ksN[1]*1.90;
      ksLinePts.push([x,z]);
    }
    for(let i=0;i<ksLinePts.length-1;i++){
      const [ax,az]=ksLinePts[i],[bx,bz]=ksLinePts[i+1];
      const ym=roadY((ax+bx)/2,(az+bz)/2);
      r.line([[ax,az],[bx,bz]],{y:ym,color:"yellow",width:0.11});
    }
    for(let x=-1.5;x<=14.0;x+=3.1){
      const x2=Math.min(14.5,x+3.1);
      r.line([[x,19.16],[x2,19.16]],{y:roadY((x+x2)/2,19.16),color:"yellow",width:0.11});
    }
    // White dashed give-way line across King Sing St mouth (48.jpg!) — strictly kept inside fade mask in atlas!
    const dEnd=atlas?3.6:6.0;
    const a1=[-1.92+ksT[0]*(-0.6)+ksN[0]*1.8, 16.81+ksT[1]*(-0.6)+ksN[1]*1.8];
    const b1=[-1.92+ksT[0]*(-0.6)+ksN[0]*dEnd, 16.81+ksT[1]*(-0.6)+ksN[1]*dEnd];
    r.line([a1,b1],{y:roadY((a1[0]+b1[0])/2,(a1[1]+b1[1])/2),color:"white",width:0.14,dash:0.6,gap:0.4});
    // Opposite kerbside single yellow line along Stone Nullah Lane & Hing Wan Street in viewer (03.jpg & 60.jpg!)
    if(!atlas){
      for(let x=-11.5;x<=24.0;x+=3.6){
        const x2=Math.min(25.0,x+3.6);
        r.line([[x,33.12],[x2,33.12]],{y:roadY((x+x2)/2,33.12),color:"yellow",width:0.11});
      }
      // Subtle worn white dashed lane divider along Stone Nullah Lane center (z=25.2, visible in 03.jpg & 60.jpg!)
      for(let x=-3.5;x<=22.0;x+=5.0){
        const x2=Math.min(23.0,x+5.0);
        r.line([[x,25.20],[x2,25.20]],{y:roadY((x+x2)/2,25.20),color:"white",width:0.12,dash:1.6,gap:3.4});
      }
      // Opposite yellow kerb line along Hing Wan Street (x=20.42)
      for(let z=-24.0;z<=17.0;z+=3.6){
        const z2=Math.min(18.0,z+3.6);
        r.line([[20.42,z],[20.42,z2]],{y:roadY(20.42,(z+z2)/2),color:"yellow",width:0.11});
      }
    }
  }

  // 4B. Yellow tactile warning paving tiles at Hing Wan St × Stone Nullah Ln & King Sing St × Stone Nullah Ln (50.jpg!)
  {
    const yHW=gY(15.65,17.45);
    r.tactile(15.62,17.30,{y:yHW,count:5,turn:pi/2,size:0.36});
    r.tactile(15.26,17.30,{y:yHW,count:5,turn:pi/2,size:0.36});
    const yKS=gY(-2.0,18.25);
    r.tactile(-1.45,18.15,{y:yKS,count:4,turn:0,size:0.36});
  }

  // 4C. Cast-iron roadside gully grates along kerbs & manhole covers (50.jpg, 48.jpg, 43.jpg!)
  const hwTurn=pi/2, ksTurn=Math.atan2(ksT[0],ksT[1]);
  for(const [gx,gz,tr] of [
    [16.58,15.6,hwTurn],[16.58,5.8,hwTurn],[16.58,-6.2,hwTurn],
    [1.2,19.05,0],[10.8,19.05,0],
    [-6.1,10.5,ksTurn],[-11.6,-3.8,ksTurn],
  ]){
    r.grate(gx,gz,{y:roadY(gx,gz),turn:tr});
  }
  for(const [cx,cz,sz,tr,onWalk] of [
    [18.1,11.2,0.72,hwTurn,false],[17.9,-2.4,0.68,hwTurn,false],
    [-6.5,14.8,0.64,ksTurn,false],[-13.8,-6.2,0.66,ksTurn,false],
    [4.2,21.2,0.72,0,false],[12.4,17.85,0.52,0,true],[-10.4,-11.2,0.50,0,true],
  ]){
    r.cover(cx,cz,{y:onWalk?gY(cx,cz):roadY(cx,cz),size:sz,turn:tr});
  }

  // 4D. Hong Kong galvanized streetlamp on Stone Nullah Lane sidewalk in front of No. 72/72A (03.jpg & 59.jpg!)
  {
    const lx=2.08,lz=18.38,ly=gY(lx,lz);
    r.lamp(lx,lz,0,{y:ly,height:8.4,reach:1.35});
  }
  // 4E. Exterior floodlights mounted atop Orange House courtyard wall (47.jpg!)
  for(const fu of [0.45,3.75]){
    const [fx,fy,fz]=ohCourt.pt(fu,OH.parapet-0.25,0.06);
    r.floodlight(fx,fy,fz,ohCourt.r,0.58);
  }
  r.finish("blue-house-street");

  // ---- 5. Photo-Verified Street Signs (ONLY signs confirmed on Blue House side in 2022-2026 photos!)
  const galvPole=metal(0x8e959a,.44,.32);
  function signCard(e,u,y,t,w,h,paint,dep=0.03){
    const cw=512,ch=Math.max(128,Math.min(1024,Math.round(cw*h/w)));
    const tex=hk.canvas(cw,ch,paint);tex.anisotropy=8;
    const m=new T.MeshStandardMaterial({map:tex,roughness:.42,metalness:.10});
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,dep),m);
    mesh.position.set(...e.pt(u,y,t));mesh.rotation.y=e.r;
    mesh.castShadow=mesh.receiveShadow=true;ground.add(mesh);return mesh;
  }

  // 5A. Red No-Entry disc on red pole at King Sing St / Stone Nullah Ln corner (03.jpg, 48.jpg, 52.jpg!)
  {
    const [nx,,nz]=bhKingSing.pt(7.62,0,0.52);
    const ny=gY(nx,nz);
    tube(ground,noEntryRed,nx,ny+1.38,nz,0.026,2.76,0.026,10);
    const disc=new T.Mesh(new T.CylinderGeometry(0.30,0.30,0.026,20),noEntryRed);
    disc.rotation.x=pi/2;disc.rotation.z=-bhFront.r;
    disc.position.set(nx,ny+2.56,nz);ground.add(disc);
    box(ground,whiteTrim,nx,ny+2.56,nz+0.018,0.42,0.085,0.016);
    box(ground,galvPole,nx,ny+2.56,nz-0.016,0.46,0.46,0.008);
  }

  // 5B. Hing Wan Street corner pointed arrow sign: "Hing Wan Street / 慶雲街 8→2" + Blue One-Way sign (50.jpg Jan 2026!)
  {
    const [hx,,hz]=bhHingWan.pt(-4.55,0,1.05);
    const hy=gY(hx,hz);
    tube(ground,galvPole,hx,hy+1.32,hz,0.028,2.64,0.028,10);
    signCard(bhFront,uFromX(hx),hy+2.10,hz-16.81+0.042,0.96,0.34,(c,W,H)=>{
      c.fillStyle="#181a1c";c.fillRect(0,0,W,H);
      c.fillStyle="#f2f1ec";
      c.beginPath();c.moveTo(14,14);c.lineTo(W-44,14);c.lineTo(W-12,H/2);c.lineTo(W-44,H-14);c.lineTo(14,H-14);c.closePath();c.fill();
      c.fillStyle="#16181a";c.textAlign="center";c.textBaseline="middle";
      c.font='600 44px "Helvetica Neue",Arial,sans-serif';c.fillText("Hing Wan Street",W*0.47,H*0.33);
      c.font='700 48px "PingFang TC","Noto Sans CJK TC",serif';c.fillText("慶 雲 街",W*0.38,H*0.74);
      c.font='600 28px "Helvetica Neue",Arial,sans-serif';c.fillText("8→2",W*0.76,H*0.74);
    });
    signCard(bhFront,uFromX(hx),hy+2.54,hz-16.81+0.042,0.28,0.42,(c,W,H)=>{
      c.fillStyle="#1a5896";c.fillRect(0,0,W,H);
      c.strokeStyle="#f4f4f0";c.lineWidth=14;c.strokeRect(10,10,W-20,H-20);
      c.fillStyle="#f4f4f0";
      c.fillRect(W*0.42,H*0.40,W*0.16,H*0.44);
      c.beginPath();c.moveTo(W*0.50,H*0.14);c.lineTo(W*0.78,H*0.44);c.lineTo(W*0.22,H*0.44);c.closePath();c.fill();
    });
    const [px,,pz]=bhHingWan.pt(2.65,0,1.12);
    const py=gY(px,pz);
    tube(ground,galvPole,px,py+1.18,pz,0.024,2.36,0.024,8);
    signCard(bhFront,uFromX(px),py+2.20,pz-16.81,0.28,0.34,(c,W,H)=>{
      c.fillStyle="#1a5896";c.fillRect(0,0,W,H);
      c.strokeStyle="#f2f2ee";c.lineWidth=14;c.strokeRect(10,10,W-20,H-20);
      c.fillStyle="#f2f2ee";c.font='800 180px "Helvetica Neue",Arial,sans-serif';c.textAlign="center";c.textBaseline="middle";
      c.fillText("P",W/2,H*0.54);
    });
    box(ground,metal(0x5a6268,.46,.35),px,py+0.68,pz-0.42,0.22,1.15,0.16);
  }
  // 5C. Small galvanized streetlamp mounted on Yellow House Hing Wan St gap wall (02.jpg & 50.jpg!)
  {
    const [lx,,lz]=bhHingWan.pt(6.2,0,0.45);
    const ly=gY(lx,lz);
    tube(ground,galvPole,lx,ly+3.2,lz,0.045,6.4,0.032,8);
    beam(ground,galvPole,[lx,ly+6.3,lz],[lx+1.1,ly+6.65,lz],0.04,0.04);
    box(ground,galvPole,lx+1.18,ly+6.64,lz,0.38,0.09,0.20);
  }

  return {
    after(){
      // Apply the exact same bhEdge alpha-feather mask to all HK_PROPS.roadside painted road markings
      // so zero yellow or white dashes ever protrude outside the faded street surface on dark basemaps!
      const cache=new Map();
      let idx=0;
      ground.traverse(o=>{
        if(!o.isMesh||!o.name) return;
        if(o.name.includes("paint")||o.name.includes("line")){
          if(!cache.has(o.material)) cache.set(o.material,wrapPaintFade(o.material,"p"+(++idx)));
          o.material=cache.get(o.material);
          o.renderOrder=0;
        }
      });
    }
  };
};
