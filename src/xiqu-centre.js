/* Xiqu Centre (戲曲中心), West Kowloon Cultural District — 88 Austin Road West.
 * Revery Architecture (Bing Thom) & Ronald Lu & Partners, opened 2019.
 * Footprint follows OSM way 545997140 (heading -4.08°, height 58.26 m).
 * Sweeping diagonal CNC-cut marine-grade aluminium curtain fins, crossing white
 * parted-curtain ribs, four pointed corner moon-gates, luminous almond facade slits,
 * crimson-and-silver hanging-baffle atrium lantern ceiling, Canton Road timber steps
 * and Chinese-lantern night lighting follow architect sections, WKCD atrium plans
 * and 2019–2026 field photographs.
 */
window.buildXiquCentre=function buildXiquCentre(detail){
  const T=window.THREE;
  const root=new T.Group();
  root.name="xiqu_centre";
  const hk=window.makeHKFinishes(root,detail),{far,atlas}=hk;
  const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
  const group=(name,p=root)=>{const g=new T.Group();g.name=name;p.add(g);return g;};

  const envelope=group("xiqu_woven_curtain_wall");
  const fins=group("xiqu_marine_grade_fins",envelope);
  const portals=group("xiqu_corner_portals",envelope);
  const roof=group("xiqu_domed_theatre_roof");
  const concourse=group("xiqu_public_atrium");
  const bowl=group("xiqu_suspended_theatre_soffit",concourse);
  const circulation=group("xiqu_balconies_and_escalators",concourse);
  const terraces=group("xiqu_sky_gardens");
  const landscape=group("xiqu_canton_road_plaza");
  const furniture=group("xiqu_plaza_fixtures",landscape);
  const fine=group("xiqu_inspection_detail");
  const night=group("xiqu_night_lighting");
  night.visible=false;
  const interiorLighting=group("xiqu_atrium_fill");
  interiorLighting.visible=false;

  const cube=new T.BoxGeometry(1,1,1),tube=new T.CylinderGeometry(1,1,1,far?6:10);
  const twig=new T.IcosahedronGeometry(1,0),dummy=new T.Object3D(),up=v(0,1,0);
  const sprayA=far?twig:hk.spray(401,30);
  const sprayB=far?twig:hk.spray(509,28);
  const batches=new Map();
  const TAU=Math.PI*2,lerp=T.MathUtils.lerp,clamp=T.MathUtils.clamp;
  const eased=x=>{const z=clamp(x,0,1);return z*z*(3-2*z);};
  let state=88263;
  const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const mat=(color,roughness=.75,extra={})=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide,...extra});

  function texture(width,height,paint,repeat=true){
    const canvas=document.createElement("canvas");canvas.width=width;canvas.height=height;
    paint(canvas.getContext("2d"),width,height);
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=far?2:8;
    if(repeat) map.wrapS=map.wrapT=T.RepeatWrapping;
    return map;
  }
  function tiles(base,joints,size,variance,stagger=false){
    const s=far?256:512;
    return texture(s,s,(g,w,h)=>{
      const step=size*(s/512);
      g.fillStyle=joints;g.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=step){
        for(let x=-step;x<w;x+=step){
          const dx=stagger&&Math.round(y/step)%2?step*.5:0,q=(rand()-.5)*variance;
          g.fillStyle=`rgb(${base.map(n=>Math.max(0,Math.min(255,Math.round(n+q)))).join(",")})`;
          g.fillRect(x+dx+.75,y+.85,step-1.05,step-1.15);
          g.fillStyle="#f5efe636";g.fillRect(x+dx+1,y+1,step-2,.75);
        }
      }
      for(let i=0;i<(far?1500:7500);i++){
        g.fillStyle=rand()<.5?"#ffffff22":"#3a3f3622";
        g.fillRect(rand()*w,rand()*h,.5+rand()*2.0,.3+rand()*1.3);
      }
    });
  }

  // Architectural finishes calibrated to 2019–2026 Xiqu Centre photos (ref0–ref6)
  const groundMap=tiles([172,170,162],"#888982",64,26,true);
  const lightMap=tiles([232,230,224],"#b5b5ae",128,12);
  const bandsMap=texture(far?512:1024,far?256:512,(g,w,h)=>{
    g.fillStyle="#7b8386";g.fillRect(0,0,w,h);
    const sx=w/8,sy=h/8;
    for(let y=0;y<h;y+=sy) for(let x=-sx;x<w;x+=sx){
      const n=134+rand()*16,xx=x+(Math.round(y/sy)%2?sx*.5:0);
      g.fillStyle=`rgb(${n},${n+4},${n+6})`;
      g.fillRect(xx+1,y+1,sx-2,sy-2);
      g.fillStyle="#eef2f258";g.fillRect(xx+1,y+1,sx-2,1.2);
      g.fillStyle="#2f363a6c";g.fillRect(xx+1,y+sy-2,sx-2,1.2);
    }
    for(let i=0;i<(far?1800:10000);i++){
      g.fillStyle=rand()<.5?"#eef0e41f":"#323c4024";
      g.fillRect(rand()*w,rand()*h,.4+rand()*2.5,.4+rand()*1.5);
    }
  });
  const soil=mat(0x524d3e,.94),grass=mat(0x5f7341,.92);
  const white=mat(0xebeae3,.60),ivory=mat(0xf5f4ee,.66,{map:lightMap,bumpMap:lightMap,bumpScale:.010});
  const plaster=mat(0xeeede6,.74,{emissive:0xcac6b8,emissiveIntensity:.10});
  const soffitWhite=mat(0xf7f5ec,.54,{emissive:0xe6e0cc,emissiveIntensity:.22});
  const jambWhite=mat(0xeef0ec,.46,{metalness:.20,map:lightMap});
  const dark=mat(0x21272b,.76);
  const frame=mat(0x3a4247,.40,{metalness:.52}),trim=mat(0xc9d0d0,.34,{metalness:.52});
  const liner=mat(0x768083,.50,{metalness:.36});
  const backing=mat(0x4c5458,.64,{metalness:.38,vertexColors:true});
  // Lustrous brushed pewter-silver marine-grade aluminium fins (matches ref3/ref5)
  const aluminium=mat(0xd3d8da,.36,{metalness:.54,vertexColors:true});
  const roofPlate=mat(0xadb4b6,.44,{map:bandsMap,bumpMap:bandsMap,bumpScale:.024,metalness:.40});
  const fanlightGlass=mat(0x708b94,.18,{transparent:true,opacity:.56,depthWrite:false,metalness:.26});
  const railingGlass=mat(0x88a4aa,.20,{transparent:true,opacity:.36,depthWrite:false,metalness:.20});
  const slitGlass=mat(0x4c626a,.18,{transparent:true,opacity:.40,depthWrite:false,metalness:.28});
  const glassNight=mat(0x5b767c,.28,{metalness:.22,emissive:0xf4cd8c,emissiveIntensity:.14});
  // Luminous theatrical crimson/vermilion slit accent & deep burgundy-crimson ceiling vault (ref1/ref2/ref3)
  const crimsonVault=mat(0x630f18,.62,{emissive:0x4a0a12,emissiveIntensity:.22});
  const slitGlow=mat(0xdc2230,.38,{emissive:0xe6242c,emissiveIntensity:.68});
  const slitAmber=mat(0xea7a22,.40,{emissive:0xe06e18,emissiveIntensity:.58});
  const claret=mat(0x7d2932,.56);
  const baffleSilver=mat(0xeef0ec,.34,{metalness:.36,emissive:0xe8dec8,emissiveIntensity:.16});
  const led=new T.MeshBasicMaterial({color:0xffebc2,side:T.DoubleSide,toneMapped:false});
  const roofLight=new T.MeshBasicMaterial({color:0xffe6b3,side:T.DoubleSide,toneMapped:false});
  const paving=mat(0xdad9cf,.86,{map:groundMap,bumpMap:groundMap,bumpScale:.016});
  const groundBands=mat(0x747672,.88);
  const timberStep=mat(0x7d583c,.72);
  const timberStepEdge=mat(0x5c3e29,.76);
  const benchWood=mat(0x937556,.78);
  const bark=mat(0x6d5e4d,.90);
  const road=mat(0x4d5355,.92);
  const leafMats=[0x4d6c3c,0x3d5c32,0x5f7b46,0x6e854d,0x35502d].map(c=>
    mat(c,.86,{vertexColors:!far,side:far?T.FrontSide:T.DoubleSide}));

  // Register shared finishes (matching keys across far & mapExterior!)
  hk.glass("fanlight",fanlightGlass,.52,50,1.65);
  hk.glass("slit",slitGlass,.42,46,1.4);
  hk.glass("shop",glassNight,.40,18,1.5);
  if(!far){
    hk.glass("railing",railingGlass,.24,30,1.5);
    for(const m of [aluminium,roofPlate,trim,jambWhite,baffleSilver,liner]) hk.satin(m,.42);
    hk.masonry(paving,1.5,1.2,1);
    hk.masonry(ivory,2.4,1.2,2);
    hk.masonry(plaster,2.4,1.2,2);
  }

  function inst(p,g,m,q,size,rotation=0,axis=null){
    const key=p.id+"/"+m.id+"/"+g.id;
    if(!batches.has(key)) batches.set(key,{g,m,p,items:[]});
    dummy.position.copy(q);dummy.scale.copy(size);
    if(axis) dummy.quaternion.setFromUnitVectors(up,axis);
    else dummy.rotation.set(0,rotation,0);
    dummy.updateMatrix();
    batches.get(key).items.push(dummy.matrix.clone());
  }
  const box=(p,m,x,y,z,w,h,d,a=0)=>inst(p,cube,m,v(x,y,z),v(w,h,d),a);
  function beam(p,m,a,b,w,d=w,g=tube){
    const axis=b.clone().sub(a);
    const len=axis.length();
    if(len<1e-5) return;
    inst(p,g,m,a.clone().lerp(b,.5),v(w,len,d),0,axis.multiplyScalar(1/len));
  }
  function surface(p,m,pos,idx,uv=null,colors=null,name){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    if(uv) g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    if(colors) g.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    g.setIndex(idx);g.computeVertexNormals();
    const msh=new T.Mesh(g,m);msh.name=name??"";
    p.add(msh);return msh;
  }
  function grid(p,m,get,nu,nv,name,uv=(u,s)=>[u,s]){
    const points=[],tex=[],indices=[];
    for(let i=0;i<=nu;i++) for(let j=0;j<=nv;j++){
      const u=i/nu,s=j/nv,q=get(u,s);
      points.push(q.x,q.y,q.z);tex.push(...uv(u,s,q));
      if(i&&j){const n=i*(nv+1)+j;indices.push(n-nv-2,n-1,n,n-nv-2,n,n-nv-1);}
    }
    return surface(p,m,points,indices,tex,null,name);
  }
  function slab(p,m,outline,y0,y1,scale=4.8){
    const ring=outline.map(([x,z])=>new T.Vector2(x,z));
    surface(p,m,outline.flatMap(([x,z])=>[x,y1,z]),T.ShapeUtils.triangulateShape(ring,[]).flat(),
      outline.flatMap(([x,z])=>[x/scale,z/scale]));
    if(y1-y0>.002){
      const ps=[],ix=[],uv=[];
      for(let i=0;i<outline.length;i++){
        const [x,z]=outline[i],[a,b]=outline[(i+1)%outline.length],n=ps.length/3;
        const span=Math.hypot(x-a,z-b)/scale;
        ps.push(x,y0,z,a,y0,b,a,y1,b,x,y1,z);
        ix.push(n,n+1,n+2,n,n+2,n+3);
        uv.push(0,y0/scale,span,y0/scale,span,y1/scale,0,y1/scale);
      }
      surface(p,m,ps,ix,uv);
    }
  }
  function strip(p,m,a,b,steps=28,uScale=1){
    return grid(p,m,(u,s)=>a(u).lerp(b(u),s),steps,1,undefined,(u,s)=>[u*uScale,s]);
  }

  // ── 1. ENVELOPE CURVE, FOUR CORNER PORTALS & LUMINOUS ALMOND SLITS ──
  const rimPoints=[
    [-45.22,24.99],[-45.48,-23.74],[-44.46,-27.53],[-42.37,-30.75],[-39.27,-33.35],[-35.64,-34.91],[-31.52,-35.32],[-9.85,-35.15],
    [26.37,-34.86],[34.79,-34.79],[38.03,-34.33],[41.06,-32.90],[43.85,-30.68],[46.07,-27.40],[47.24,-23.87],[47.44,-21.71],
    [46.84,-17.65],[38.97,3.97],[31.11,25.59],[28.78,29.82],[25.67,33.13],[21.07,35.99],[16.79,37.30],[14.75,37.44],
    [-9.10,37.58],[-31.74,37.69],[-35.82,37.11],[-39.70,35.27],[-43.12,31.77],[-44.83,27.84]
  ];
  const path=new T.CatmullRomCurve3(rimPoints.map(([x,z])=>v(x,0,z)),true,"chordal");
  path.arcLengthDivisions=1400;path.updateArcLengths();
  const perimeter=path.getLength(),cut=18,edgeHeight=44.5;
  const normal=s=>{
    const t=path.getTangentAt(((s+cut)%perimeter+perimeter)%perimeter/perimeter);
    return v(t.z,0,-t.x).normalize();
  };
  const rim=s=>path.getPointAt(((s+cut)%perimeter+perimeter)%perimeter/perimeter);
  const ground=-.62;
  const portalsSpec=[
    {s:43,w:6.9,h:19.5,drift:-1.6,arch:8.2,depth:2.65},
    {s:129,w:8.9,h:31.5,drift:3.0,arch:11.2,depth:4.0},
    {s:197.5,w:12.6,h:36.8,drift:-4.2,arch:14.2,depth:4.85},
    {s:265.3,w:10.0,h:31.8,drift:3.9,arch:12.5,depth:4.3}
  ];
  // Tall vertical almond slits along the parted-curtain rib seams (matches ref3 & ref5!)
  const openings=[
    {kind:"eye",s:9.5,w:1.75,lo:9.0,hi:31.5,drift:-2.8,accent:"red"},
    {...portalsSpec[0],kind:"gate",lo:ground,hi:portalsSpec[0].h},
    {kind:"eye",s:84.7,w:1.85,lo:13.5,hi:36.5,drift:-3.2,accent:"red"},
    {...portalsSpec[1],kind:"gate",lo:ground,hi:portalsSpec[1].h},
    {kind:"garden",s:133,w:8.2,lo:35.8,hi:edgeHeight,drift:-2.1},
    {kind:"eye",s:161.2,w:1.95,lo:16.0,hi:40.2,drift:3.6,accent:"red"},
    {kind:"eye",s:177.8,w:1.82,lo:1.2,hi:22.4,drift:2.9,accent:"red"},
    {...portalsSpec[2],kind:"gate",lo:ground,hi:portalsSpec[2].h},
    {kind:"eye",s:225.0,w:1.95,lo:15.5,hi:39.2,drift:-3.4,accent:"amber"},
    {kind:"eye",s:242.5,w:1.75,lo:1.8,hi:21.0,drift:-2.6,accent:"red"},
    {kind:"garden",s:256.8,w:8.5,lo:34.35,hi:edgeHeight,drift:2.51},
    {...portalsSpec[3],kind:"gate",lo:ground,hi:portalsSpec[3].h}
  ].map((hole,index)=>({...hole,index}));

  function range(opening,y){
    if(y<opening.lo-1e-6||y>opening.hi+1e-6) return null;
    const f=clamp((y-opening.lo)/(opening.hi-opening.lo),0,1);
    let halfWidth,center;
    if(opening.kind==="gate"){
      halfWidth=opening.w*(1-f)**1.14*(1-.06*Math.sin(f*TAU));
      center=opening.s+opening.drift*Math.sin(f*Math.PI*.78);
    }else if(opening.kind==="eye"){
      halfWidth=opening.w*Math.sin(Math.PI*f)**1.25;
      center=opening.s+opening.drift*(f-.5);
    }else{
      halfWidth=opening.w*(Math.sin(f*Math.PI*.5)**.66);
      center=opening.s+opening.drift*(1-f);
    }
    return [center-halfWidth,center+halfWidth];
  }
  const unwrapped=(s,y,add=0)=>{
    const f=clamp((y-ground)/(edgeHeight-ground),0,1),r=rim(s);
    let fold=0;
    for(const door of portalsSpec){
      const d=s-door.s;
      if(Math.abs(d)<22){
        fold+=2.35*Math.exp(-((d-4.2*Math.sin(f*Math.PI))**2)/96)*Math.sin(Math.PI*f)**1.28;
      }
    }
    for(const corner of [131,257]){
      fold-=1.95*Math.exp(-((s-corner+4)**2)/49)*Math.sin(Math.PI*f)**1.25;
    }
    const swell=.36*Math.sin(s*.093+f*3.05)*Math.sin(Math.PI*f)-.65*(1-f)**2;
    return r.setY(y).addScaledVector(normal(s),fold+swell+add);
  };
  function linerDepth(s,y){
    let depth=2.30+.48*Math.sin(s*.157+y*.035)**2;
    for(const gate of portalsSpec){
      const near=1-eased((Math.abs(s-gate.s)-gate.w)/3.65);
      if(near>0&&y<=gate.h){
        const f=clamp((y-ground)/(gate.h-ground),0,1);
        depth=lerp(depth,gate.depth*(1-f)**.55,near);
      }
    }
    return depth;
  }
  function pieces(y){
    const slots=openings.map(item=>({item,r:range(item,y)})).filter(q=>q.r&&q.r[1]-q.r[0]>1e-5);
    slots.sort((a,b)=>(a.r[0]+a.r[1])-(b.r[0]+b.r[1]));
    const out=[];
    let start=0,preceding=null;
    for(const {item,r} of slots){
      out.push({l:start,r:r[0],before:preceding,after:item});start=r[1];preceding=item;
    }
    out.push({l:start,r:perimeter,before:preceding,after:null});
    return out;
  }

  // Backing dark-metallic liner + white interior wall liner (cut cleanly around all portals & slits)
  const wallHeights=[ground,edgeHeight,...openings.flatMap(o=>[o.lo,o.hi])];
  const yStep=far?2.1:.72;
  for(let y=0;y<edgeHeight;y+=yStep) wallHeights.push(y);
  const heights=[...new Set(wallHeights)].sort((a,b)=>a-b);
  {
    const ps=[],colors=[],indices=[],inner=[],innerUV=[];
    for(let j=0;j<heights.length-1;j++){
      const a=heights[j],b=heights[j+1];
      for(const segment of pieces((a+b)/2)){
        const n=Math.max(1,Math.ceil((segment.r-segment.l)/(far?3.6:1.85))),offset=ps.length/3;
        for(let i=0;i<=n;i++) for(const y of [a,b]){
          const left=segment.before?range(segment.before,y)[1]:0;
          const right=segment.after?range(segment.after,y)[0]:perimeter;
          const s=lerp(left,right,i/n),q=unwrapped(s,y);
          const shade=.74+.08*Math.cos(s*.16+y*.24)+.04*Math.cos(s*1.3-y*.85);
          ps.push(q.x,q.y,q.z);colors.push(shade*.88,shade*.94,shade);
          if(!far){
            const lining=q.clone().addScaledVector(normal(s),-linerDepth(s,y));
            inner.push(lining.x,lining.y,lining.z);innerUV.push(s/7.6,y/3.8);
          }
          if(i&&y===b){const i0=offset+i*2;indices.push(i0-2,i0,i0+1,i0-2,i0+1,i0-1);}
        }
      }
    }
    surface(envelope,backing,ps,indices,null,colors,"xiqu_panelised_aluminium_backing");
    if(!far) surface(concourse,ivory,inner,indices,innerUV,null,"xiqu_white_inner_wall_liner");
  }

  // ── 2. SWEEPING DIAGONAL CNC-CUT ALUMINIUM CURTAIN FINS (ref0/ref3/ref5) ──
  // Unlike straight vertical siding, Xiqu Centre's fins flow in sweeping diagonal
  // woven streams that part gracefully around every corner gateway and slit!
  {
    const ps=[],indices=[],colors=[];
    const rowPitch=far?4.4:2.30;
    const columns=Math.round(perimeter/(far?1.42:.48));
    const pitch=perimeter/columns;
    const steps=far?2:4;
    const profile=far?[[0,.04,0,.64],[.52,.10,.88,1.04],[1,.02,0,.74]]:
      [[0,.02,0,.62],[.30,.08,.48,.94],[.66,.12,1.02,1.06],[1,.02,.10,.76]];
    // Smooth continuous C-infinity diagonal curtain flow (zero discontinuities or gaps!)
    const finSweep=(s0,y)=>{
      const f=(y-ground)/(edgeHeight-ground);
      return 6.2*(f-.45)*Math.sin(TAU*s0/perimeter*2.0-.55)+.95*Math.sin(f*Math.PI*1.5+s0*.08);
    };
    for(let column=0;column<columns;column++){
      const sBase=(column+.5)*pitch;
      const tone=.84+.10*Math.sin(sBase*.48)+.06*(rand()-.5);
      const offset=.24*Math.sin(sBase*.16)+.14*Math.sin(.4+sBase*.39);
      for(let y=ground+offset-rowPitch,row=-1;y<edgeHeight-.08;y+=rowPitch,row++){
        const begin=Math.max(ground,y+.045),end=Math.min(edgeHeight-.04,y+rowPitch-.045);
        if(end-begin<.05) continue;
        const first=ps.length/3;
        let last=null;
        for(let j=0;j<=steps;j++){
          const f=j/steps,h=lerp(begin,end,f);
          const s=(sBase+finSweep(sBase,h)+perimeter*2)%perimeter;
          const mod=(row+column%2)%2?1-f:f;
          // Deep sculpted convex/concave wave fin relief (ref4 right edge close-up!)
          const fold=.16+.84*Math.sin(Math.PI*(.12+.80*mod))**.65*(1-.46*mod);
          const twist=.075*Math.sin((mod-.15)*TAU);
          const halfWidth=(far?.46:.175)+.024*Math.sin(mod*Math.PI);
          const s0=s-halfWidth+twist,s1=s+halfWidth+twist;
          const aperture=openings.some(item=>{
            const r=range(item,h);
            return r&&s1>r[0]-.08&&s0<r[1]+.08;
          });
          if(aperture){last=null;continue;}
          const relief=(far?.26:.16)+.36*fold;
          const n=ps.length/3;
          for(const [u,depth,scale,shade] of profile){
            const q=unwrapped(lerp(s0,s1,u),h,depth+scale*relief);
            const light=tone*shade*(.92+.12*Math.sin(f*Math.PI));
            ps.push(q.x,q.y,q.z);colors.push(light*.97,light*.99,light*1.01);
          }
          if(last!==null) for(let k=0;k<profile.length-1;k++){
            indices.push(last+k,n+k,n+k+1,last+k,n+k+1,last+k+1);
          }
          last=n;
        }
        if(ps.length/3===first+profile.length){
          ps.length-=profile.length*3;colors.length-=profile.length*3;
        }
      }
    }
    surface(fins,aluminium,ps,indices,null,colors,"xiqu_cnc_cut_aluminium_blades");
  }

  // ── 3. SCULPTURAL PARTED-CURTAIN GATEWAYS, CROSSING X-RIBS & ALMOND SLITS ──
  function lanternGate(spec){
    const opening={...spec,kind:"gate",lo:ground,hi:spec.h};
    const edge=(f,s,depth=0)=>{
      const y=lerp(ground,spec.h,f),r=range(opening,y);
      return unwrapped(r[s],y,depth);
    };
    const segs=far?16:48;
    for(const s of [0,1]){
      // Monumental smooth white-aluminium arch cheek wall (ref4!)
      strip(portals,jambWhite,u=>edge(u,s,.26),u=>edge(u,s,-spec.depth*(1-u)**.54),segs,16);
      // Wide outer curved white arch trim band facing the plaza (smoothly masks fin ends — no sawtooth!)
      const sign=s===0?-1:1;
      strip(portals,jambWhite,
        u=>{const y=lerp(ground,spec.h,u),r=range(opening,y);return unwrapped(r[s],y,.26);},
        u=>{const y=lerp(ground,spec.h,u),r=range(opening,y);return unwrapped(r[s]+sign*lerp(2.15,.55,u),y,.34);},
        segs,12);
      // Sweeping crossing X-rib continuing tangentially past the apex all the way to the curved roof eave (ref0/ref3/ref5!)
      const topSteps=far?8:22;
      const apexY=spec.h, apexS=spec.s+spec.drift*Math.sin(Math.PI*.78);
      const slopeS=(edgeHeight-apexY)/(spec.h-ground)*spec.w*.92;
      for(let i=0;i<topSteps;i++){
        const u0=i/topSteps,u1=(i+1)/topSteps;
        const y0=lerp(apexY,edgeHeight,u0),y1=lerp(apexY,edgeHeight,u1);
        const s0=apexS-sign*(u0*slopeS),s1=apexS-sign*(u1*slopeS);
        beam(portals,jambWhite,unwrapped(s0,y0,.36),unwrapped(s1,y1,.36),.46,.32,cube);
      }
      if(!far){
        for(let i=0;i<36;i++){
          const a=i/36,b=(i+1)/36;
          beam(portals,trim,edge(a,s,.30),edge(b,s,.30),.07,.06,cube);
          for(const depth of [-.55,-1.55]){
            beam(fine,liner,edge(a,s,depth*(1-a)**.55),edge(b,s,depth*(1-b)**.55),.03,.03,cube);
          }
        }
      }
    }
    // Gently arched upper curtain-wall fanlight glass (ref4: curved lower soffit, clean reflective glass!)
    const pane=(u,s)=>{
      const archCurve=spec.arch+1.35*Math.sin(Math.PI*s);
      const y=lerp(archCurve,spec.h-.15,u);
      const r=range(opening,y);
      const f=clamp((y-ground)/(spec.h-ground),0,1);
      return unwrapped(lerp(r[0],r[1],s),y,-spec.depth*.62*(1-f)**.55);
    };
    grid(portals,fanlightGlass,pane,far?8:20,far?6:16,"xiqu_corner_fanlight",(u,s)=>[2*s,u]);
    // Curved white soffit lip framing the bottom edge of the fanlight glass (ref4!)
    strip(portals,jambWhite,s=>pane(0,s),s=>pane(0,s).addScaledVector(normal(spec.s),-1.15),far?8:24,6);
    if(!far){
      for(let i=0;i<=8;i++){
        const n=i/8;
        for(let j=0;j<12;j++) beam(portals,frame,pane(j/12,n),pane((j+1)/12,n),.065,.085,cube);
        if(i>0) beam(portals,trim,pane(0,(i-1)/8),pane(0,n),.11,.12,cube);
      }
      for(const h of [.22,.46,.70]){
        for(let i=0;i<14;i++) beam(portals,frame,pane(h,i/14),pane(h,(i+1)/14),.065,.065,cube);
      }
      for(const s of [.14,.32,.50,.68,.86]){
        const q=pane(0,s);
        const inside=q.clone().addScaledVector(normal(spec.s),-1.4);
        beam(night,led,q.clone().add(v(0,-.09,0)),inside.add(v(0,-.09,0)),.075);
      }
    }
  }
  portalsSpec.forEach(lanternGate);

  // Luminous almond slits + full-height sweeping rib seams (ref3/ref5/ref6)
  for(const opening of openings.filter(o=>o.kind==="eye")){
    const get=(u,s,depth=-.52)=>{
      const y=lerp(opening.lo,opening.hi,u),r=range(opening,y);
      return unwrapped(lerp(r[0],r[1],s),y,depth);
    };
    grid(portals,slitGlass,(u,s)=>get(u,s,-.28),far?10:28,far?2:6,"xiqu_leaf_louvre",(u,s)=>[s,u*2]);
    // Deep crimson/amber theatrical lantern glow recessed inside each slit (visible through translucent slitGlass!)
    const accentMat=opening.accent==="amber"?slitAmber:slitGlow;
    grid(portals,accentMat,(u,s)=>get(lerp(.04,.96,u),lerp(.08,.92,s),-.54),far?8:18,2);
    // Dark backing behind the slit liner so red glow does not bleed into interior atrium gallery
    grid(portals,dark,(u,s)=>get(lerp(.04,.96,u),lerp(.08,.92,s),-.78),far?6:12,2);
    // Bright warm lantern glow pouring through each slit at night (ref6!)
    if(!far) grid(night,led,(u,s)=>get(lerp(.05,.95,u),lerp(.12,.88,s),-.40),16,2);
    // Smooth curved silver-white parted-curtain rim framing each almond slit + sweeping seam ribs above/below (ref3/ref5)
    const segs=far?10:28;
    for(const s of [0,1]){
      strip(portals,jambWhite,u=>get(u,s,.28),u=>get(u,s,-.44),segs,6);
      for(let i=0;i<segs;i++){
        beam(portals,trim,get(i/segs,s,.32),get((i+1)/segs,s,.32),.10,.08,cube);
      }
    }
    if(!far){
      // Extending vertical seam rib above & below each almond slit (characteristic of ref3 & ref5!)
      const topS=opening.s+opening.drift*.5, botS=opening.s-opening.drift*.5;
      if(opening.hi<edgeHeight-1){
        for(let i=0;i<10;i++){
          const y0=lerp(opening.hi,edgeHeight,i/10),y1=lerp(opening.hi,edgeHeight,(i+1)/10);
          beam(portals,jambWhite,unwrapped(topS+i*.15*Math.sign(opening.drift),y0,.32),unwrapped(topS+(i+1)*.15*Math.sign(opening.drift),y1,.32),.28,.22,cube);
        }
      }
      if(opening.lo>ground+1){
        for(let i=0;i<10;i++){
          const y0=lerp(ground,opening.lo,i/10),y1=lerp(ground,opening.lo,(i+1)/10);
          beam(portals,jambWhite,unwrapped(botS-(10-i)*.15*Math.sign(opening.drift),y0,.32),unwrapped(botS-(9-i)*.15*Math.sign(opening.drift),y1,.32),.28,.22,cube);
        }
      }
      for(let j=1;j<9;j++){
        const u=j/9;
        beam(portals,j%3===0?claret:frame,get(u,0,-.22),get(u,1,-.22),.06,.06,cube);
      }
    }
  }

  // ── 4. DOMED METALLIC SHELL ROOF & GOLDEN CORNICE HALO (ref3 & ref6) ──
  const eave=(s,dy=0,dx=0)=>rim(s).setY(edgeHeight+dy).addScaledVector(normal(s),dx);
  const ridgeY=58.26,roofCentre=v(1.2,0,1.85);
  const domed=(s,r)=>{
    const from=roofCentre.clone().lerp(eave(s*perimeter),r);
    const wave=Math.cos(Math.PI*.5*r)**1.83;
    const curvature=(1-r)*.74*Math.cos(TAU*s*2+.44)*Math.sin(Math.PI*r);
    from.y=edgeHeight+(ridgeY-edgeHeight)*wave+curvature;
    return from;
  };
  function roofUV(u,s,p){
    const a=.58;
    return [(p.x*Math.cos(a)+p.z*Math.sin(a))/22.4,(p.z*Math.cos(a)-p.x*Math.sin(a))/13.6];
  }
  grid(roof,roofPlate,domed,far?48:136,far?14:38,"xiqu_gently_domed_metal_roof",roofUV);
  const corniceSegs=far?64:180;
  for(const [dy,dy2,r0,r1,m] of [[-.28,.05,0,.38,frame],[.04,.38,.36,.58,trim],[.38,.48,.58,.32,roofPlate],[-.32,-.04,.10,.58,liner]]){
    strip(roof,m,u=>eave(u*perimeter,dy,r0),u=>eave(u*perimeter,dy2,r1),corniceSegs,24);
  }
  // Warm golden LED rim tracing the entire curved roof cornice (clearly visible in ref3 & ref6!)
  strip(roof,led,u=>eave(u*perimeter,-.18,.59),u=>eave(u*perimeter,-.08,.59),corniceSegs);
  strip(night,roofLight,u=>eave(u*perimeter,-.26,.61),u=>eave(u*perimeter,-.06,.61),corniceSegs);

  function ringIntersection(ring,ox,oz,dx,dz){
    let result=null;
    for(let i=0;i<ring.length;i++){
      const a=ring[i],b=ring[(i+1)%ring.length],u=b.x-a.x,w=b.z-a.z,k=dx*w-dz*u;
      if(Math.abs(k)<1e-7) continue;
      const xm=a.x-ox,zm=a.z-oz,mix=(xm*dz-zm*dx)/k,t=(xm*w-zm*u)/k;
      if(t>0&&mix>=0&&mix<=1&&(!result||t<result.t)) result={t,i,mix};
    }
    return result;
  }
  if(!far){
    for(let i=0;i<144;i++){
      const t=i/144,a=eave(t*perimeter,.44,.36),b=a.clone().addScaledVector(normal(t*perimeter),-.55);
      beam(fine,frame,a,b,.024,.028,cube);
    }
    const roofEdge=Array.from({length:140},(_,i)=>domed(i/140,1));
    function onRoof(x,z){
      const dx=x-roofCentre.x,dz=z-roofCentre.z;
      const edge=ringIntersection(roofEdge,roofCentre.x,roofCentre.z,dx,dz);
      if(!edge||edge.t<1.018) return null;
      return v(x,domed((edge.i+edge.mix)/roofEdge.length,1/edge.t).y+.04,z);
    }
    const tilt=.58;
    for(let i=-28;i<=28;i++){
      const b=i*1.9;
      let last;
      for(let a=-66;a<=66;a+=3.1){
        const q=onRoof(a*Math.cos(tilt)-b*Math.sin(tilt),a*Math.sin(tilt)+b*Math.cos(tilt));
        if(q&&last) beam(fine,liner,last,q,.034,.034,cube);
        last=q;
      }
    }
  }

  // ── 5. SITE PLAZA, CANTON ROAD TIMBER STEPS & ATRIUM GROUND ──
  function shape(points,samples=36){
    const c=new T.SplineCurve(points.map(q=>new T.Vector2(...q)));
    return c.getPoints(samples).map(q=>[q.x,q.y]);
  }
  const site=[[-52,-43],[-37.98,-48.67],[-8.1,-54.41],[53.4,-54.88],[59.42,-47.79],
    [54.35,30.59],[53.66,42.02],[25.61,44.0],[-24.06,43.28],[-29.06,50.9],[-50.06,53.22],
    [-56.6,42.34],[-56.55,-10.21]];
  const base=[[-45.6,-31.5],[-33.2,-37.4],[33.3,-37.1],[47.55,-32.1],[49.5,-19.8],
    [32.3,29.9],[20.83,38.95],[-34.0,39.0],[-45.78,34.25]];
  slab(landscape,paving,site,-.85,-.55,6.04);
  slab(concourse,paving,base,-.62,.011,6.04);
  slab(landscape,road,[[58.0,-55.39],[70.5,-56.82],[64.2,47.2],[52.78,49.63],[53.15,31.03]],-.86,-.63,14);
  const rearLane=[[-52.0,43.4],[-31.6,46.7],[54.2,46.9],[53.1,50.88],[-49.5,53.6]];
  slab(landscape,groundBands,rearLane,-.64,-.54,8.9);

  // Side wings recessed cleanly behind portal jambs (fixes old white blocks clipping through SE gateway!)
  const theatreSides=group("xiqu_side_wings",concourse);
  const backWing=[[-43.2,-22.5],[-40.8,-29.0],[-32.0,-33.0],[23.5,-32.8],[26.8,-29.8],
    [28.2,-21.4],[22.2,-13.0],[13.5,-9.8],[6.5,-12.5],[-4.0,-18.0],
    [-13.5,-15.0],[-21.4,-9.4],[-23.4,4.0],[-22.1,12.2],[-27.2,17.0],[-41.4,17.6]];
  slab(theatreSides,plaster,backWing,.012,5.27);
  const eastWing=[[39.4,-17.5],[43.2,-16.4],[31.8,14.5],[27.6,17.8],[26.2,16.0],[30.5,8.2],[35.2,-4.0]];
  slab(theatreSides,plaster,eastWing,.03,5.45);
  const southWing=[[-25.5,33.4],[-19.5,29.6],[9.8,30.2],[12.6,33.6],[10.4,35.6],[-28.6,35.8]];
  slab(theatreSides,plaster,southWing,.025,5.45);

  if(!far){
    for(const [x,z,w,h,a,N] of [
      [-31.82,17.09,17.0,3.66,0,10],[-23.68,5.48,8.6,3.63,Math.PI/2,6],
      [-4.07,-14.4,14.7,3.52,-.30,8],[17.82,-12.75,10.6,3.45,.45,6],
      [34.6,-2.5,12.5,3.49,-1.22,7],[-8.5,29.9,19.2,3.70,0,12]
    ]){
      const tangent=v(Math.cos(a),0,-Math.sin(a)),front=v(Math.sin(a),0,Math.cos(a));
      for(let i=0;i<N;i++){
        const d=(i+.5)*w/N-w/2,q=v(x,0,z).addScaledVector(tangent,d);
        box(theatreSides,frame,q.x,h*.52,q.z,w/N-.021,h,.114,a);
        q.addScaledVector(front,.07);
        box(theatreSides,glassNight,q.x,h*.52,q.z,w/N-.125,h-.32,.095,a);
        if(i%3===0) box(theatreSides,trim,q.x+front.x*.072,1.07,q.z+front.z*.072,.18,.035,.09,a);
      }
    }
    function wallLabel(x,y,z,w,h,angle,title,subtitle,fg="#222a2f"){
      const map=texture(1024,256,(g,W,H)=>{
        g.fillStyle=fg;g.textAlign="center";g.textBaseline="middle";
        g.font="600 108px 'PingFang TC','Heiti TC',sans-serif";g.fillText(title,W/2,H*.32,W*.94);
        if(subtitle){g.font="600 47px Arial,sans-serif";g.fillText(subtitle,W/2,H*.79,W*.97);}
      },false);
      const a=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false}));
      a.position.set(x,y,z);a.rotation.y=angle;circulation.add(a);
    }
    wallLabel(-32.9,4.64,17.48,7.25,1.04,0,"戲曲中心","Xiqu Centre");
    wallLabel(-7.89,3.97,29.65,4.11,.88,Math.PI,"票務處","TICKETING");
    wallLabel(-21.9,8.44,-7.79,3.98,.77,Math.PI/2,"茶館劇場","TEA HOUSE THEATRE");

    // Hanging vertical theatrical programme banners along the atrium wall (ref2, original abstract stage motifs)
    const bannerPalettes=[["#7e1d24","#f3d69b","戲韻"],["#1f3a4a","#ecd9b0","粵劇"],["#5c2d3a","#f0cfb0","茶館"],["#2b4a3d","#e8d6a8","雅集"]];
    bannerPalettes.forEach(([bg,ink,zh],idx)=>{
      const bm=texture(160,420,(g,W,H)=>{
        g.fillStyle=bg;g.fillRect(0,0,W,H);
        g.strokeStyle=ink;g.lineWidth=4;g.strokeRect(10,10,W-20,H-20);
        g.fillStyle=ink;g.globalAlpha=.25;
        g.beginPath();g.arc(W/2,H*.38,52,0,TAU);g.fill();
        g.globalAlpha=1;g.font="700 46px 'Songti TC',serif";g.textAlign="center";
        g.fillText(zh[0],W/2,H*.32);g.fillText(zh[1],W/2,H*.48);
        g.fillRect(36,H*.62,W-72,2);
        g.font="600 16px Arial";g.fillText("XIQU CENTRE",W/2,H*.74);
      },false);
      const msh=new T.Mesh(new T.PlaneGeometry(1.45,3.8),new T.MeshStandardMaterial({map:bm,roughness:.75,side:T.DoubleSide}));
      msh.position.set(-18.8+idx*3.1,2.65,-13.4+idx*.9);
      msh.rotation.y=.30;
      concourse.add(msh);
    });
  }

  // ── 6. ATRIUM AMPHITHEATRE, CURVED GALLERIES, ESCALATORS & CRIMSON-SILVER LANTERN DOME ──
  const atriumCentre=[1.32,7.07],atriumAngle=.34;
  const ringPoint=(angle,rx,rz,y,centre=atriumCentre,spin=atriumAngle)=>{
    const x=Math.cos(angle)*rx,z=Math.sin(angle)*rz;
    return v(centre[0]+x*Math.cos(spin)-z*Math.sin(spin),y,centre[1]+x*Math.sin(spin)+z*Math.cos(spin));
  };
  const ellipse=(cx,cz,rx,rz,angle=0)=>Array.from({length:far?24:64},(_,i)=>{
    const p=ringPoint(i/(far?24:64)*TAU,rx,rz,0,[cx,cz],angle);return [p.x,p.z];
  });
  const horseshoe=t=>lerp(-1.79,1.31,t);
  function seatingEdge(t,step,y){
    const angle=horseshoe(t),f=Math.sin(Math.PI*t);
    const delta=step*(.77+.18*f);
    const q=ringPoint(angle,12.1+delta,8.95+delta*.92,y);
    q.x+=1.4*Math.sin(t*2.72)*step/6.8;
    q.z+=step*.13*(t-.5);
    return q;
  }

  // Build detailed atrium seating, galleries, escalators & soaring lantern dome (in single-model & visible through portals in atlas!)
  if(!far){
    slab(concourse,paving,ellipse(...atriumCentre,12.42,8.45,atriumAngle),.016,.063,5.96);
    for(let i=0;i<7;i++){
      const bottom=.084+i*.335,top=bottom+.328;
      strip(concourse,i%2?ivory:white,t=>seatingEdge(t,i,bottom),t=>seatingEdge(t,i,top),56,6);
      grid(concourse,paving,(u,s)=>seatingEdge(u,i+s,top),56,1,undefined,(u,s,q)=>[q.x/5.93,q.z/5.93]);
      if(!atlas){
        for(let j=0;j<28;j++){
          const a=seatingEdge(j/28,i+.08,top-.012),b=seatingEdge((j+1)/28,i+.08,top-.012);
          beam(fine,liner,a,b,.021,.030,cube);
        }
      }
    }
    const seatBack=t=>seatingEdge(t,6.93,2.43);
    strip(circulation,railingGlass,t=>seatBack(t),t=>seatBack(t).add(v(0,1.02,0)),48,12);
    for(let i=0;i<30;i++){
      const a=seatBack(i/30),b=seatBack((i+1)/30);
      beam(circulation,trim,a,a.clone().add(v(0,1.03,0)),.036);
      beam(circulation,trim,a.clone().add(v(0,1.03,0)),b.clone().add(v(0,1.03,0)),.041);
    }
    function stairs(parent,x,z,angle,w,rise,run,y,steps){
      const forward=v(Math.cos(angle),0,Math.sin(angle)),along=v(-forward.z,0,forward.x);
      for(let i=0;i<steps;i++){
        const p=v(x,0,z).addScaledVector(forward,run*(i+.5)/steps);
        const h=rise*(i+1)/steps;
        box(parent,ivory,p.x,y+h*.5,p.z,run/steps+.02,h,w,-angle);
      }
      for(const lateral of [-1,1]){
        const a=v(x,y+.95,z).addScaledVector(along,lateral*w*.502),b=a.clone().addScaledVector(forward,run).add(v(0,rise,0));
        beam(parent,trim,a,b,.047);
        for(let i=0;i<=5;i++){
          const top=a.clone().lerp(b,i/5);beam(parent,trim,top,top.clone().add(v(0,-.93,0)),.035);
        }
      }
    }
    for(const [x,z,rise,angle] of [[18.05,-9.85,2.36,-.93],[16.35,23.49,2.34,.97]]){
      stairs(circulation,x,z,angle,2.73,rise,5.32,.014,13);
    }
    function railing(parent,rPath,y,height=1.12,sections=40){
      strip(parent,railingGlass,u=>rPath(u,y+.06),u=>rPath(u,y+height-.032),sections,10);
      for(let i=0;i<sections;i++){
        const a=i/sections,b=(i+1)/sections;
        beam(parent,trim,rPath(a,y),rPath(a,y+height),.038);
        for(const offset of [.074,height]) beam(parent,trim,rPath(a,y+offset),rPath(b,y+offset),.042,.043);
      }
    }
    for(const level of [
      {y:5.49,a:-3.16,b:.22,rx:19.3,rz:15.1,span:4.1,white:ivory},
      {y:5.49,a:.96,b:2.89,rx:20.2,rz:15.8,span:4.6,white:ivory},
      {y:10.95,a:-3.60,b:.60,rx:20.55,rz:15.97,span:4.3,white:plaster},
      {y:10.95,a:.86,b:2.29,rx:21.34,rz:16.70,span:3.5,white:plaster},
      {y:16.46,a:-3.41,b:1.44,rx:21.60,rz:16.51,span:3.15,white:ivory},
      {y:21.94,a:-3.68,b:2.52,rx:21.93,rz:17.68,span:2.95,white:ivory},
    ]){
      const {y,a,b,rx,rz,span,white:finish}=level;
      const balcony=(t,elevation,add=0)=>{
        const u=lerp(a,b,t),wave=.4*Math.cos(2*u+.28);
        return ringPoint(u,rx+wave+add,rz+wave*.65+add*.75,elevation);
      };
      const enclosure=Array.from({length:80},(_,i)=>{
        const s=i/80*perimeter;return unwrapped(s,y,-linerDepth(s,y)+.21);
      });
      const walk=(u,elevation,f)=>{
        const front=balcony(u,elevation),dx=front.x-atriumCentre[0],dz=front.z-atriumCentre[1];
        const wall=ringIntersection(enclosure,...atriumCentre,dx,dz);
        if(!wall||wall.t<1.001) return balcony(u,elevation,f*span);
        return v(lerp(front.x,atriumCentre[0]+wall.t*dx,f),elevation,lerp(front.z,atriumCentre[1]+wall.t*dz,f));
      };
      grid(circulation,paving,(u,s)=>walk(u,y,s),48,4,undefined,(u,s,p)=>[p.x/6,p.z/6]);
      grid(circulation,plaster,(u,s)=>walk(u,y-.61,s),48,4);
      strip(circulation,finish,t=>balcony(t,y-.61),t=>balcony(t,y+.14),52,8);
      // Warm architectural LED cove strip underneath every sweeping white gallery edge (ref1/ref2!)
      strip(circulation,led,t=>balcony(t,y-.54,-.04),t=>balcony(t,y-.46,-.04),52,2);
      railing(circulation,(u,h)=>balcony(u,h,.045),y+.14,.94,42);
      for(const t of [0,1]){
        for(let s=0;s<4;s++){
          const p0=walk(t,y-.59,s/4),p1=walk(t,y-.59,(s+1)/4);
          const p2=p1.clone().setY(y+.14),p3=p0.clone().setY(y+.14);
          surface(circulation,finish,[...p0.toArray(),...p1.toArray(),...p2.toArray(),...p3.toArray()],[0,1,2,0,2,3],[0,0,1,0,1,1,0,1]);
        }
      }
    }
    if(!atlas){
      function escalators(x,z,angle,length,rise,y,width=2.4){
        const along=v(Math.cos(angle),0,Math.sin(angle)),cross=v(-along.z,0,along.x);
        for(const lane of [-1,1]){
          const a=v(x,y,z).addScaledVector(cross,lane*width*.5);
          const b=a.clone().addScaledVector(along,length).add(v(0,rise,0));
          beam(circulation,white,a.clone().add(v(0,-.27,0)),b.clone().add(v(0,-.27,0)),width-.13,.46,cube);
          for(const s of [-1,1]){
            const c=a.clone().addScaledVector(cross,s*(width-.07)*.5);
            const d=b.clone().addScaledVector(cross,s*(width-.07)*.5);
            strip(circulation,railingGlass,t=>c.clone().lerp(d,t),t=>c.clone().lerp(d,t).add(v(0,.91,0)),8);
            beam(circulation,dark,c.clone().add(v(0,.91,0)),d.clone().add(v(0,.91,0)),.104,.105,cube);
            beam(circulation,trim,c.clone().add(v(0,.67,0)),d.clone().add(v(0,.67,0)),.045);
          }
          const steps=Math.round(length/.32);
          for(let i=0;i<steps;i++){
            const t=(i+.5)/steps,p=a.clone().lerp(b,t);
            box(circulation,dark,p.x,p.y-.041,p.z,length/steps+.03,.148,width-.17,-angle);
          }
          for(const [p,sign] of [[a,-1],[b,1]]){
            const q=p.clone().addScaledVector(along,sign*.62);
            box(circulation,trim,q.x,q.y-.08,q.z,1.24,.16,width-.018,-angle);
          }
        }
      }
      escalators(-26.52,26.45,-.02,16.90,10.93,.017,1.62);
      escalators(30.65,16.45,-1.22,13.61,5.48,.057,1.52);
      escalators(-15.7,-4.52,-1.80,10.18,5.50,.039,1.45);
      escalators(18.92,-42.91,1.45,6.08,3.94,-3.91,1.29);
      stairs(circulation,-18.84,12.37,-1.92,3.19,5.49,10.1,.01,29);
    }

    // Soaring ribbed underside of the elevated Grand Theatre + iconic crimson-and-silver
    // woven hanging-baffle lantern ceiling (matches ref1, ref2, ref4!)
    const theatreCentre=[1.25,4.91],theatreAngle=.42;
    const shell=(r,a,dy=0)=>ringPoint(a,24.9*r,20.15*r,
      18.86+8.28*r**1.94+.27*Math.sin(a*2+.43)*r*r+dy,theatreCentre,theatreAngle);
    // Outer ring (r = 0.42..1.0): dark acoustic backing + 60 crisp radial white curved fins
    grid(bowl,dark,(u,s)=>shell(lerp(.40,1,u),s*TAU,.16),16,72,"xiqu_under_auditorium_shell");
    for(let i=0;i<60;i++){
      const start=(i+.09)/60,finish=(i+.91)/60;
      grid(bowl,i%6===0?ivory:soffitWhite,(u,s)=>{
        const r=lerp(.42,1.002,u),a=TAU*lerp(start,finish,s);
        return shell(r,a,-.06-.11*Math.sin(Math.PI*s));
      },10,3,undefined,(u,s)=>[s,u*6]);
    }
    // Deep crimson central dome vault (r = 0..0.42, recessed smoothly above the hanging baffles — ref1/ref2!)
    grid(bowl,crimsonVault,(u,s)=>shell(u*.43,s*TAU,1.15*(1-u*u)+.22),12,56,"xiqu_crimson_dome_vault");
    // Continuous warm LED halo rings & recessed downlight beads around the vault perimeter (ref1/ref2!)
    for(const r of [.435,.79,.935]){
      strip(bowl,led,u=>shell(r,u*TAU,-.18),u=>shell(r+.010,u*TAU,-.16),96);
    }
    for(let i=0;i<36;i++){
      const pt=shell(.44,i/36*TAU,-.22);
      box(bowl,led,pt.x,pt.y,pt.z,.22,.08,.22);
    }
    strip(bowl,white,u=>shell(1,u*TAU),u=>shell(1.062,u*TAU,.69),96);
    const mainHouse=[[-17.8,-18.34],[5.89,-26.7],[22.85,-16.5],[29.98,-2.26],
      [21.27,17.25],[11.80,25.92],[-.52,26.35],[-18.56,14.83],[-23.64,-6.11]];
    slab(bowl,white,mainHouse,27.02,31.94,8.6);

    // Sculptural hanging wavy silver/pearl-white leaf baffles suspended across the ENTIRE crimson vault (ref1 & ref2!)
    const sculpture=group("xiqu_woven_lantern_baffles",bowl);
    const rxV=24.9*.425,rzV=20.15*.425,cosT=Math.cos(theatreAngle),sinT=Math.sin(theatreAngle);
    const toWorld=(lx,ly,lz)=>v(theatreCentre[0]+lx*cosT-lz*sinT,ly,theatreCentre[1]+lx*sinT+lz*cosT);
    const bafflePos=[],baffleIdx=[];
    const rows=atlas?12:19;
    for(let r=0;r<rows;r++){
      const zNorm=(r/(rows-1))*2-1;
      const lz=zNorm*rzV*.94;
      const maxX=rxV*.94*Math.sqrt(Math.max(0,1-zNorm*zNorm));
      if(maxX<1.4) continue;
      const segs=atlas?18:36;
      const off=bafflePos.length/3;
      const phase=r%2?Math.PI:0;
      for(let i=0;i<=segs;i++){
        const u=i/segs,lx=lerp(-maxX,maxX,u);
        const rad=Math.min(1,Math.hypot(lx/rxV,lz/rzV));
        // Exact shell surface elevation at rShell = rad * 0.425 (hanging cleanly BELOW the crimson dome!)
        const rShell=rad*.425;
        const vaultY=18.86+8.28*rShell**1.94+1.10*(1-rad*rad)+.18;
        // Deep sculpted hanging wave filigree (deepest at center, tapering cleanly toward the golden rim!)
        const wave=.50+.50*Math.sin(lx*1.45+phase);
        const drop=(.68+1.95*(1-rad*rad*.82))*(.46+.54*wave);
        const sway=.30*Math.sin(lx*1.45+phase);
        const pTop=toWorld(lx,vaultY,lz+sway);
        const pBot=toWorld(lx,vaultY-drop,lz+sway);
        bafflePos.push(pTop.x,pTop.y,pTop.z,pBot.x,pBot.y,pBot.z);
        if(i>0){
          const k=off+i*2;
          baffleIdx.push(k-2,k,k+1,k-2,k+1,k-1);
        }
      }
    }
    surface(sculpture,baffleSilver,bafflePos,baffleIdx,null,null,"xiqu_lantern_hanging_baffles");
  }

  // ── 7. AIRY FOLDED-LEAF TREES (hk.spray) IN ATRIUM, SKY GARDENS & CANTON ROAD PLAZA ──
  function tree(parent,x,z,y,height,seed){
    let n=seed|0;
    const r=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
    const base=v(x,y,z),crown=v(x+.15,y+height*.56,z-.15);
    beam(parent,bark,base,crown,height*.022);
    const branches=far?4:8;
    for(let i=0;i<branches;i++){
      const angle=i*2.399963+r()*.25,radius=height*(.14+r()*.18);
      const q=crown.clone().add(v(Math.cos(angle)*radius,height*(.10+r()*.30),Math.sin(angle)*radius));
      if(!far) beam(parent,bark,base.clone().lerp(crown,.58),q,height*.009);
      const clusters=far?2:5;
      for(let d=0;d<clusters;d++){
        const center=q.clone().add(v((r()-.5)*height*.19,(r()-.5)*height*.16,(r()-.5)*height*.19));
        const s=height*(.075+.055*r());
        inst(parent,(i+d)%2?sprayA:sprayB,leafMats[(d+i)%leafMats.length],center,v(s*1.25,s*.84,s*1.12),r()*TAU);
      }
    }
    if(!far) hk.contact(parent,x,y+.02,z,height*.46,height*.46,.30);
  }

  // Indoor courtyard ficus trees (ref2 & ref4: flush stone grates, airy delicate canopies!)
  if(!far){
    for(const [x,z,h] of [[-4.17,-2.10,7.24],[-2.2,1.83,6.65],[-7.56,6.10,6.24]]){
      box(concourse,groundBands,x,.03,z,1.85,.04,1.85,.09);
      box(concourse,soil,x,.055,z,1.45,.03,1.45,.09);
      tree(concourse,x,z,.06,h,173+Math.round(9*x+z));
      box(night,led,x+.85,.06,z+.85,.18,.04,.18);
    }
    for(let i=0;i<7;i++){
      const t=.06+.14*i,a=seatingEdge(t,1.07,.45),b=seatingEdge(t+.065,1.07,.45);
      beam(circulation,benchWood,a,b,.078,.51,cube);
    }
  }

  // Upper sky garden terraces visible through the high curved facade notches
  for(const [x,z,y,side] of [[35.58,-24.11,32.45,1],[-33.76,25.53,31.72,-1]]){
    const outline=shape([[x-6.6,z-3.7],[x-3.4,z-5.51],[x+3.63,z-4],
      [x+5.21,z-1.2],[x+4.45,z+2.91],[x+.45,z+5],[x-4.3,z+3.3],[x-6.6,z-3.7]],far?16:36);
    slab(terraces,ivory,outline,y-.40,y,5.1);
    if(!far){
      const rPath=(u,elevation)=>ringPoint(lerp(-1.65,1.84,u)+(side<0?Math.PI:0),
        5.03,4.32,elevation,[x-.54,z],.27);
      strip(terraces,railingGlass,u=>rPath(u,y+.06),u=>rPath(u,y+1.06),24,8);
      for(let i=0;i<24;i++){
        const a=i/24,b=(i+1)/24;
        beam(terraces,trim,rPath(a,y),rPath(a,y+1.09),.038);
        beam(terraces,trim,rPath(a,y+1.09),rPath(b,y+1.09),.042);
      }
    }
    for(const [dx,dz,w,d,h] of [[-1.2,1.48,4.3,2.51,4.7],[.36,-2.52,3.23,1.67,3.54],[2.66,-.72,1.79,2.22,3.67]]){
      box(terraces,ivory,x+dx,y+.21,z+dz,w,.408,d);
      box(terraces,soil,x+dx,y+.399,z+dz,w-.13,.053,d-.15);
      tree(terraces,x+dx,z+dz,y+.405,h,872+Math.round(x+dx*61));
    }
  }

  // Public planting, Canton Road timber entrance steps (ref0/ref3/ref5) & WKCD signage totems
  const planterPaths=[
    [[49.3,-21.8],[52.52,-27.31],[56.24,-26.81],[55.84,-14.6],[53.03,-6.56],[50.0,-5.9],[47.1,-8.75],[49.3,-21.8]],
    [[45.95,-1.1],[50.13,-3.1],[54.97,-1.15],[53.17,8.13],[49.41,15.38],[45.17,13.95],[44.3,5.45],[45.95,-1.1]],
    [[40.10,15.28],[45.04,15.6],[48.21,19.57],[44.76,28.23],[42.89,33.9],[38.06,33.1],[37.1,23.34],[40.10,15.28]],
    [[40.8,-49.5],[52.6,-50.9],[57.06,-47.1],[55.11,-39.45],[46.17,-39.43],[41.37,-42.56],[40.8,-49.5]],
    [[-49.5,40.35],[-41.45,40.92],[-37.71,44.12],[-41.55,46.9],[-50.53,47.8],[-49.5,40.35]],
    [[-53.59,16.44],[-48.33,18.11],[-47.98,27.55],[-51.97,33.82],[-54.0,29.06],[-53.59,16.44]]
  ];
  for(const points of planterPaths){
    const edge=shape(points,far?14:32).slice(0,-1);
    slab(landscape,white,edge,-.56,-.31,6.4);
    const xs=points.map(a=>a[0]),zs=points.map(a=>a[1]);
    const xc=xs.reduce((a,b)=>a+b,0)/xs.length,zc=zs.reduce((a,b)=>a+b,0)/zs.length;
    const inside=edge.map(([x,z])=>[lerp(x,xc,.083),lerp(z,zc,.076)]);
    slab(landscape,grass,inside,-.31,-.29);
    if(!far){
      for(let j=0;j<inside.length;j++){
        const [x,z]=inside[j],[a,b]=inside[(j+1)%inside.length],n=Math.ceil(Math.hypot(a-x,b-z)/.62);
        for(let k=0;k<n;k++){
          const t=k/n,r=.32+rand()*.34;
          inst(furniture,(j+k)%2?sprayA:sprayB,leafMats[(j+k)%leafMats.length],v(lerp(x,a,t),-.16+r*.25,lerp(z,b,t)),v(r*1.1,.68*r,r*1.1),rand()*TAU);
        }
      }
    }
  }
  for(const [x,z,h] of [[53.1,-19.3,7.31],[54.11,-12.1,6.95],[50.52,2.84,7.16],[48.18,10.13,6.5],
    [42.74,21.73,7.19],[41.39,28.56,6.87],[47.2,-45.87,7.08],[54.32,-44.09,6.21],
    [-46.54,43.22,6.9],[-51.08,23.12,6.72],[-51.47,32.08,6.5],[-18.99,43.61,5.34],
    [-8.27,43.36,5.72],[1.42,43.56,5.58]]){
    tree(furniture,x,z,-.29,h,1607+Math.round(x*82+z*7));
  }

  for(const [idx,spec] of portalsSpec.entries()){
    const d=normal(spec.s),q=rim(spec.s),tangent=v(-d.z,0,d.x);
    const width=spec.w*1.39;
    if(idx===2&&!far){
      // Broad warm timber stepped approach at the main Canton Rd / Austin Rd West corner (ref0/ref3/ref5!)
      const yaw=Math.atan2(d.x,d.z);
      const stepCount=6;
      for(let k=0;k<stepCount;k++){
        const out=lerp(3.2,8.4,k/stepCount),y=lerp(-.02,-.52,k/stepCount);
        const c=q.clone().addScaledVector(d,out);
        box(landscape,timberStep,c.x,y-.045,c.z,width*1.15,.09,.92,yaw);
        box(landscape,timberStepEdge,c.x+d.x*.46,y-.08,c.z+d.z*.46,width*1.15,.06,.05,yaw);
      }
      // Flanking low concrete wing walls & stainless steel handrails (ref3/ref5)
      for(const s of [-1,1]){
        const a=q.clone().addScaledVector(tangent,s*width*.58).addScaledVector(d,2.8).setY(.02);
        const b=q.clone().addScaledVector(tangent,s*width*.58).addScaledVector(d,8.8).setY(-.52);
        beam(furniture,trim,a.clone().add(v(0,.92,0)),b.clone().add(v(0,.92,0)),.038);
        for(let j=0;j<=3;j++){
          const p=a.clone().lerp(b,j/3);
          beam(furniture,trim,p,p.clone().add(v(0,.92,0)),.030);
        }
      }
      // Signature dark WKCD wayfinding totem beside the main corner steps (ref3/ref5: 戲曲中心 Xiqu Centre)
      const signPos=q.clone().addScaledVector(tangent,width*.68).addScaledVector(d,6.4);
      const tot=group("xiqu_wkcd_totem",furniture);
      tot.position.set(signPos.x,-.54,signPos.z);
      tot.rotation.y=yaw;
      box(tot,dark,0,1.25,0,1.05,2.50,.18);
      const tMap=texture(256,512,(g,W,H)=>{
        g.fillStyle="#181c1e";g.fillRect(0,0,W,H);
        g.fillStyle="#d82a34";g.fillRect(18,22,W-36,10);
        g.fillStyle="#f4f3ec";g.textAlign="center";
        g.font="700 42px 'PingFang HK',sans-serif";g.fillText("戲曲中心",W/2,125);
        g.font="600 24px Arial";g.fillText("Xiqu Centre",W/2,168);
        g.fillStyle="#a8b4b8";g.font="500 20px 'PingFang HK',sans-serif";
        g.fillText("大劇院  Grand Theatre",W/2,260);
        g.fillText("茶館劇場  Tea House",W/2,300);
        g.fillText("中庭  Atrium",W/2,340);
      },false);
      const tp=new T.Mesh(new T.PlaneGeometry(.96,2.2),new T.MeshBasicMaterial({map:tMap,toneMapped:false}));
      tp.position.set(0,1.32,.10);tot.add(tp);
      hk.contact(tot,0,.02,0,1.6,.9,.42);
    }else{
      grid(landscape,paving,(u,s)=>{
        const f=lerp(-width*.5,width*.5,u),out=lerp(-4.22,6.58,s);
        return q.clone().setY(lerp(.014,-.547,eased(s))).addScaledVector(tangent,f).addScaledVector(d,out);
      },6,4,undefined,(u,s,pt)=>[pt.x/6.04,pt.z/6.04]);
    }
    for(const edge of [-width*.34,width*.34]){
      const q1=q.clone().setY(-.48).addScaledVector(tangent,edge).addScaledVector(d,7.4);
      box(furniture,trim,q1.x,.004,q1.z,.118,1.03,.118);
      box(furniture,frame,q1.x,.473,q1.z,.143,.055,.143);
    }
  }
  for(const [x,z,theta] of [[52.77,-34.9,.01],[56.1,-19.86,0],[54.1,-3.7,.09],[50.69,14.21,.19],
    [47.52,31.29,.23],[-41.38,42.75,Math.PI/2],[-18.27,41.98,Math.PI/2],[-49.5,-24.38,0],[-18.5,-44.86,0]]){
    const a=v(x,-.47,z),b=a.clone().setY(5.63),d=v(Math.cos(theta),0,Math.sin(theta));
    beam(furniture,frame,a,b,.078);
    beam(furniture,frame,b,b.clone().addScaledVector(d,.89),.046);
    const light=b.clone().addScaledVector(d,.89);
    box(furniture,frame,light.x,light.y-.031,light.z,.53,.096,.274,-theta);
    if(!far) box(night,led,light.x,light.y-.09,light.z,.492,.024,.24,-theta);
    if(z>-35&&z<31&&x>40){
      const o=b.clone().setY(4.55).addScaledVector(d,-.57);
      beam(furniture,frame,o,o.clone().addScaledVector(d,.62),.025);
      const u=o.clone().addScaledVector(d,.07);
      box(furniture,claret,u.x,3.59,u.z,.79,1.89,.031,-theta);
      box(furniture,slitGlow,u.x,3.86,u.z+.019,.66,.78,.015,-theta);
    }
  }
  const stationKerb=[[13.57,-50.75],[26.0,-50.89],[26.44,-41.06],[24.39,-37.78],[14.17,-37.79],[12.69,-40.91]];
  const below=[[-52.0,-44.95],[-36.5,-50.18],[-8.16,-57.2],[54.0,-57.2],[58.6,-53.24],
    [57.13,-51.67],[23.62,-51.58],[-8.0,-52.96],[-37.0,-46.83],[-51.34,-41.55]];
  slab(landscape,groundBands,below,-.68,-.552,7.8);
  slab(landscape,frame,stationKerb,-.59,-.545,6);
  if(!far){
    for(const x of [13.58,25.99]){
      const z1=-50.9,z2=-42.95;
      beam(furniture,trim,v(x,.50,z1),v(x,.50,z2),.044);
      for(let j=0;j<8;j++){
        const z=lerp(z1,z2,j/7);beam(furniture,trim,v(x,-.55,z),v(x,.50,z),.04);
      }
    }
    for(const [x,z,a] of [[50.47,-12.5,1.79],[47.15,10.81,1.54],[41.72,27,1.97],[-9.97,42.62,.07],[-41.66,41.98,.3]]){
      box(furniture,white,x,.067,z,.92,.97,.46,-a);
      box(furniture,benchWood,x,.587,z,2.38,.116,.55,-a);
      hk.contact(furniture,x,-.52,z,2.6,.9,.34);
    }
  }

  // Lighting (single-model only: warm lantern glow pouring from all 4 gates + atrium fill)
  if(!far&&!atlas){
    for(const [x,y,z,pow] of [[0,11.5,6.1,420],[-11,8.5,-4,300],[13,11.0,8,340],[6.5,12.0,-6.5,300],[1.25,18.2,4.9,520]]){
      const l=new T.PointLight(0xfff0d4,pow,38,2);l.position.set(x,y,z);interiorLighting.add(l);
    }
    for(const [s,power] of [[43,1400],[129,2200],[197.5,2800],[265.3,2200]]){
      const q=rim(s).addScaledVector(normal(s),-4.2),light=new T.PointLight(0xffdca3,power,46,2);
      light.position.copy(q).setY(8.8);night.add(light);
    }
    for(const s of [35,53,117,138,184,210,254,275]){
      const q=rim(s).addScaledVector(normal(s),3.6),spot=new T.SpotLight(0xfff0d8,1350,68,.76,.94,2);
      spot.position.copy(q).setY(.12);
      spot.target.position.copy(q).addScaledVector(normal(s),-3.8).setY(34.5);
      night.add(spot,spot.target);
    }
  }

  for(const {p,m,g,items} of batches.values()){
    const msh=new T.InstancedMesh(g,m,items.length);
    items.forEach((matrix,i)=>msh.setMatrixAt(i,matrix));
    msh.computeBoundingBox();msh.computeBoundingSphere();p.add(msh);
  }
  hk.finish();
  if(!far&&!atlas){
    for(const cluster of [fins,bowl,landscape]){
      cluster.traverse(part=>{if(part.isMesh) part.castShadow=false;});
    }
  }

  root.userData.detailViews={
    canton:{target:[.2,24.9,1.9],theta:.90,phi:1.31,span:85,frameWidth:128,mobile:{span:102,frameWidth:148}},
    gateway:{target:[23.2,13.0,26.2],theta:.82,phi:1.68,distance:44.5,fieldOfView:52,
      mobile:{target:[21.0,13.2,25.8],theta:.83,phi:1.68,distance:52,fieldOfView:54}},
    atrium:{target:[.58,10.74,2.55],theta:.844,phi:1.934,distance:20.9,fieldOfView:72,mobile:{distance:23.5,fieldOfView:75}},
    lantern:{target:[1.25,18.2,4.9],theta:.62,phi:2.12,distance:16.5,fieldOfView:66,mobile:{distance:19.5,fieldOfView:70}},
    gallery:{target:[5.7,8.7,6.3],theta:-1.10,phi:1.657,distance:19.75,fieldOfView:74,
      mobile:{target:[5.7,9.6,6.32],phi:1.681,distance:21.5,fieldOfView:74}},
    roof:{target:[.7,27.5,1.6],theta:.86,phi:.57,span:101,frameWidth:128,mobile:{span:116,frameWidth:146}},
    fins:{target:[38.5,17.2,17.2],theta:1.18,phi:1.62,distance:23.5,fieldOfView:42,mobile:{distance:28,fieldOfView:46}},
    night:{target:[.2,24.7,1.9],theta:.92,phi:1.30,span:83,frameWidth:127,exposure:1.22,lightScale:[.22,.14,.30],mobile:{span:102,frameWidth:146}}
  };
  root.userData.setPreviewView=view=>{
    const isNight=view==="night";
    fine.visible=!far&&view!=="map";
    night.visible=isNight;
    interiorLighting.visible=["gateway","atrium","lantern","gallery","night"].includes(view);
    hk.strength.value=isNight?.14:1;
    slitGlow.emissiveIntensity=isNight?1.45:.58;
    slitAmber.emissiveIntensity=isNight?1.25:.45;
    crimsonVault.emissiveIntensity=isNight?.55:.26;
    glassNight.emissiveIntensity=isNight?.58:.14;
  };
  root.userData.setPreviewView("map");
  return root;
};
