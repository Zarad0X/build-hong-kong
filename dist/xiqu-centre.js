/* Xiqu Centre, West Kowloon. Metres in the surveyed Canton Road envelope.
 * Revery/RLP plans and sections inform the atrium and elevated theatre. The
 * curtain blades are individually formed in alternating orientations. */
window.buildXiquCentre=function buildXiquCentre(detail){
  const T=window.THREE;
  const simplified=detail==="map";
  const root=new T.Group();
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
  const interiorLighting=group("xiqu_atrium_fill");
  const cube=new T.BoxGeometry(1,1,1),tube=new T.CylinderGeometry(1,1,1,12);
  const twig=new T.IcosahedronGeometry(1,1),dummy=new T.Object3D(),up=v(0,1,0);
  const batches=new Map();
  const TAU=Math.PI*2,lerp=T.MathUtils.lerp,clamp=T.MathUtils.clamp;
  const eased=x=>{const z=clamp(x,0,1);return z*z*(3-2*z);};
  let state=88263;
  const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const mat=(color,roughness=.75,extra={})=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide,...extra});
  function texture(width,height,paint,repeat=true){
    const canvas=document.createElement("canvas");canvas.width=width;canvas.height=height;
    paint(canvas.getContext("2d"),width,height);
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    if(repeat) map.wrapS=map.wrapT=T.RepeatWrapping;
    return map;
  }
  function tiles(base,joints,size,variance,stagger=false){
    return texture(512,512,(g,w,h)=>{
      g.fillStyle=joints;g.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=size){
        for(let x=-size;x<w;x+=size){
          const dx=stagger&&(y/size)%2?size*.5:0,q=(rand()-.5)*variance;
          g.fillStyle=`rgb(${base.map(n=>Math.round(n+q)).join(",")})`;
          g.fillRect(x+dx+.73,y+.84,size-1.02,size-1.16);
          g.fillStyle="#f0e7db30";g.fillRect(x+dx+1,y+1,size-2,.74);
        }
      }
      for(let i=0;i<9000;i++){
        g.fillStyle=rand()<.5?"#ffffff22":"#3a3f3622";
        g.fillRect(rand()*w,rand()*h,.54+rand()*2.02,.29+rand()*1.27);
      }
    });
  }
  const groundMap=tiles([154,153,142],"#797a73",64,32,true);
  const lightMap=tiles([211,210,204],"#a6a69e",128,15);
  const bandsMap=texture(1024,512,(g,w,h)=>{
    g.fillStyle="#a0a8a7";g.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=64) for(let x=-128;x<w;x+=128){
      const n=159+rand()*15,xx=x+(y%128?64:0);
      g.fillStyle=`rgb(${n},${n+4},${n+2})`;
      g.fillRect(xx+1,y+1,126,62);
      g.fillStyle="#edefe362";g.fillRect(xx+1,y+1,126,1.1);
      g.fillStyle="#404a4865";g.fillRect(xx+1,y+62,126,1);
      const offset=rand()*78;
      g.fillStyle="#f5f5e61f";g.fillRect(xx+offset,y+2,39,60);
    }
    for(let i=0;i<14000;i++){
      g.fillStyle=rand()<.5?"#eef0dc22":"#404e4827";
      g.fillRect(rand()*w,rand()*h,.4+rand()*2.9,.4+rand()*1.65);
    }
  });
  const glassMap=texture(256,256,(g,w,h)=>{
    const grad=g.createLinearGradient(0,0,0,h);
    ["#859ba2","#5c7990","#567372","#293a44"].forEach((c,i)=>grad.addColorStop(i/3,c));
    g.fillStyle=grad;g.fillRect(0,0,w,h);
    g.fillStyle="#dae6d830";g.beginPath();g.moveTo(0,39);g.lineTo(w,13);g.lineTo(w,68);g.lineTo(0,131);g.fill();
    g.fillStyle="#253d4640";g.fillRect(0,175,w,34);
  });
  const soil=mat(0x5d5948,.94),grass=mat(0x6e7d4a,.92);
  const white=mat(0xe2e1d8,.64),ivory=mat(0xf2f0e8,.71,{map:lightMap,bumpMap:lightMap,bumpScale:.011});
  const plaster=mat(0xe6e5de,.78,{emissive:0xc7c6b5,emissiveIntensity:.12});
  const soffitWhite=mat(0xf5f2e4,.60,{emissive:0xe3e2ca,emissiveIntensity:.28});
  const dark=mat(0x262d30,.74),shadow=mat(0x313946,.73);
  const frame=mat(0x4a5256,.47,{metalness:.48}),trim=mat(0xb8c2c1,.39,{metalness:.42});
  const liner=mat(0x828c8d,.59,{metalness:.30});
  const backing=mat(0x8e9a9b,.61,{metalness:.31,vertexColors:true});
  const aluminium=mat(0xd8dad6,.49,{metalness:.32,vertexColors:true});
  const roofPlate=mat(0xdaDDD1,.58,{map:bandsMap,bumpMap:bandsMap,bumpScale:.021,metalness:.19});
  const clear=mat(0x97b1b9,.32,{map:glassMap,transparent:true,opacity:.47,depthWrite:false,metalness:.20});
  const mirror=mat(0x8dabae,.38,{map:glassMap,metalness:.29});
  const glassNight=mat(0x7a9595,.49,{map:glassMap,emissive:0xfbdba0,emissiveIntensity:.19});
  const red=mat(0xba323b,.47,{emissive:0xd32431,emissiveIntensity:.23});
  const claret=mat(0x813841,.60);
  const led=new T.MeshBasicMaterial({color:0xffedcc,side:T.DoubleSide});
  const roofLight=new T.MeshBasicMaterial({color:0xf8e9d3,side:T.DoubleSide});
  const paving=mat(0xd5d5c9,.92,{map:groundMap,bumpMap:groundMap,bumpScale:.018});
  const groundBands=mat(0x847e76,.91);
  const tinted=[0x859576,0x718362,0x8a976e,0x677f58,0x596e4b].map(c=>mat(c,.90));
  const bark=mat(0x746657,.88);
  const road=mat(0x555b5b,.93);
  const leafSpray=(()=>{
    const g=new T.BufferGeometry(),positions=[],colors=[];
    for(let i=0;i<34;i++){
      const a=i*2.399963,t=(i+.5)/34*2-1,r=Math.sqrt(1-t*t);
      const centre=v(Math.cos(a)*r,.84*t,Math.sin(a)*r);
      const z=v(-Math.sin(a),.4*rand(),Math.cos(a));
      const x=v(z.z,.13,-z.x);
      const a0=centre.clone().addScaledVector(z,-.15),a1=centre.clone().addScaledVector(z,.20+.052*rand());
      const left=centre.clone().addScaledVector(x,.069),right=centre.clone().addScaledVector(x,-.069);
      const ridge=centre.clone().add(v(0,.031,0)),n=.67+rand()*.33;
      for(const q of [a0,left,ridge,left,a1,ridge,a1,right,ridge,right,a0,ridge]){
        positions.push(...q.toArray());colors.push(n*.62,n*.75,n*.47);
      }
    }
    g.setAttribute("position",new T.Float32BufferAttribute(positions,3));
    g.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    g.computeVertexNormals();return g;
  })();
  const leafMaterial=mat(0xafbca0,.84,{vertexColors:true});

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
    if(axis.lengthSq()<1e-10) return;
    inst(p,g,m,a.clone().lerp(b,.5),v(w,axis.length(),d),0,axis.normalize());
  }
  function surface(p,m,pos,idx,uv=null,colors=null,name){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    if(uv) g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    if(colors) g.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    g.setIndex(idx);g.computeVertexNormals();
    const mesh=new T.Mesh(g,m);mesh.name=name??"";
    p.add(mesh);return mesh;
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
  const rimPoints=[
    [-45.22,24.99],[-45.48,-23.74],[-44.46,-27.53],[-42.37,-30.75],[-39.27,-33.35],[-35.64,-34.91],[-31.52,-35.32],[-9.85,-35.15],
    [26.37,-34.86],[34.79,-34.79],[38.03,-34.33],[41.06,-32.90],[43.85,-30.68],[46.07,-27.40],[47.24,-23.87],[47.44,-21.71],
    [46.84,-17.65],[38.97,3.97],[31.11,25.59],[28.78,29.82],[25.67,33.13],[21.07,35.99],[16.79,37.30],[14.75,37.44],
    [-9.10,37.58],[-31.74,37.69],[-35.82,37.11],[-39.70,35.27],[-43.12,31.77],[-44.83,27.84]
  ];
  const path=new T.CatmullRomCurve3(rimPoints.map(([x,z])=>v(x,0,z)),true,"chordal");
  path.arcLengthDivisions=1400;path.updateArcLengths();
  const perimeter=path.getLength(),cut=18,edgeHeight=44.5;
  const normal=(s)=>{
    const t=path.getTangentAt(((s+cut)%perimeter+perimeter)%perimeter/perimeter);
    return v(t.z,0,-t.x).normalize();
  };
  const rim=(s)=>path.getPointAt(((s+cut)%perimeter+perimeter)%perimeter/perimeter);
  const ground=-.62;
  const portalsSpec=[
    {s:43,w:6.75,h:17.2,drift:-1.7,arch:7.5,depth:2.55},
    {s:129,w:8.55,h:30.4,drift:3.15,arch:10.8,depth:3.9},
    {s:197.5,w:11.89,h:38.2,drift:-5.25,arch:13.13,depth:4.65},
    {s:265.3,w:9.84,h:31.42,drift:4.28,arch:12.35,depth:4.25}
  ];
  const openings=[
    {kind:"eye",s:9.5,w:1.82,lo:12.5,hi:28.2,drift:-1.35},
    {...portalsSpec[0],kind:"gate",lo:ground,hi:portalsSpec[0].h},
    {kind:"eye",s:84.7,w:1.89,lo:16.4,hi:33.1,drift:-1.8},
    {...portalsSpec[1],kind:"gate",lo:ground,hi:portalsSpec[1].h},
    {kind:"garden",s:133,w:8.3,lo:35.8,hi:edgeHeight,drift:-2.1},
    {kind:"eye",s:166.4,w:1.66,lo:15.6,hi:32.8,drift:.80},
    {...portalsSpec[2],kind:"gate",lo:ground,hi:portalsSpec[2].h},
    {kind:"eye",s:229.2,w:2.19,lo:12.35,hi:30.6,drift:1.74},
    {kind:"garden",s:256.8,w:8.6,lo:34.35,hi:edgeHeight,drift:2.51},
    {...portalsSpec[3],kind:"gate",lo:ground,hi:portalsSpec[3].h}
  ].map((hole,index)=>({...hole,index}));
  function range(opening,y){
    if(y<opening.lo-1e-6||y>opening.hi+1e-6) return null;
    const f=clamp((y-opening.lo)/(opening.hi-opening.lo),0,1);
    let halfWidth,center;
    if(opening.kind==="gate"){
      halfWidth=opening.w*(1-f)**1.17*(1-.07*Math.sin(f*TAU));
      center=opening.s+opening.drift*Math.sin(f*Math.PI*.8);
    }else if(opening.kind==="eye"){
      halfWidth=opening.w*Math.sin(Math.PI*f)**1.47;
      center=opening.s+opening.drift*(f-.5);
    }else{
      halfWidth=opening.w*(Math.sin(f*Math.PI*.5)**.66);
      center=opening.s+opening.drift*(1-f);
    }
    return [center-halfWidth,center+halfWidth];
  }
  const rowPitch=2.356;
  const unwrapped=(s,y,add=0)=>{
    const f=clamp((y-ground)/(edgeHeight-ground),0,1),r=rim(s);
    let fold=0;
    for(const door of portalsSpec){
      const d=s-door.s;
      if(Math.abs(d)<22){
        fold+=2.23*Math.exp(-((d-4.6*Math.sin(f*Math.PI))**2)/98)*Math.sin(Math.PI*f)**1.31;
      }
    }
    for(const corner of [131,257]){
      fold-=1.93*Math.exp(-((s-corner+4)**2)/49)*Math.sin(Math.PI*f)**1.25;
    }
    const swell=.31*Math.sin(s*.093+f*3.05)*Math.sin(Math.PI*f)-.67*(1-f)**2;
    return r.setY(y).addScaledVector(normal(s),fold+swell+add);
  };
  function linerDepth(s,y){
    let depth=2.26+.49*Math.sin(s*.157+y*.035)**2;
    for(const gate of portalsSpec){
      const near=1-eased((Math.abs(s-gate.s)-gate.w)/3.65);
      if(near>0&&y<=gate.h){
        const f=clamp((y-ground)/(gate.h-ground),0,1);
        depth=lerp(depth,gate.depth*(1-f)**.58,near);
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
  // Tessellate the wall in strips at each opening datum so there is no
  // coplanar "window" in the circulation route beneath the metal curtain.
  const wallHeights=[ground,edgeHeight,...openings.flatMap(o=>[o.lo,o.hi])];
  for(let y=0;y<edgeHeight;y+=.62) wallHeights.push(y);
  const heights=[...new Set(wallHeights)].sort((a,b)=>a-b);
  {
    const ps=[],colors=[],indices=[],inner=[],innerUV=[];
    for(let j=0;j<heights.length-1;j++){
      const a=heights[j],b=heights[j+1];
      for(const segment of pieces((a+b)/2)){
        const n=Math.max(1,Math.ceil((segment.r-segment.l)/1.63)),offset=ps.length/3;
        for(let i=0;i<=n;i++) for(const y of [a,b]){
          const left=segment.before?range(segment.before,y)[1]:0;
          const right=segment.after?range(segment.after,y)[0]:perimeter;
          const s=lerp(left,right,i/n),q=unwrapped(s,y);
          const shade=.85+.055*Math.cos(s*.16+y*.245)+.025*Math.cos(s*1.48-y*.90);
          ps.push(q.x,q.y,q.z);colors.push(shade*.90,shade*.96,shade);
          const lining=q.clone().addScaledVector(normal(s),-linerDepth(s,y));
          inner.push(lining.x,lining.y,lining.z);innerUV.push(s/7.6,y/3.8);
          if(i&&y===b){const i0=offset+i*2;indices.push(i0-2,i0,i0+1,i0-2,i0+1,i0-1);}
        }
      }
    }
    surface(envelope,backing,ps,indices,null,colors,"xiqu_panelised_aluminium_backing");
    surface(concourse,ivory,inner,indices,innerUV,null,"xiqu_white_inner_wall_liner");
  }
  {
    const ps=[],indices=[],colors=[];
    const columns=Math.round(perimeter/.410);
    const pitch=perimeter/columns;
    const steps=simplified?2:4;
    const profile=simplified?[[0,.018,0,.72],[.61,.039,.62,.98],[1,0,1,.87]]:
      [[0,.018,0,.72],[.33,.055,.30,.93],[.72,0,.84,1.01],[1,0,1,.87]];
    for(let column=0;column<columns;column++){
      const s=(column+.5)*pitch;
      const tone=.84+.088*Math.sin(s*.53)+.068*(rand()-.5);
      const offset=.18*Math.sin(s*.15)+.11*Math.sin(.38+s*.37);
      for(let y=ground+offset-rowPitch,row=-1;y<edgeHeight-.09;y+=rowPitch,row++){
        const begin=Math.max(ground,y+.036),end=Math.min(edgeHeight-.033,y+rowPitch-.039);
        if(end-begin<.035) continue;
        const first=ps.length/3;
        let last=null;
        for(let j=0;j<=steps;j++){
          const f=j/steps,h=lerp(begin,end,f);
          const mod=(row+column%2)%2?1-f:f;
          const fold=.18+.82*Math.sin(Math.PI*(.16+.79*mod))**.69*(1-.52*mod);
          const twist=.049*Math.sin((mod-.15)*TAU)+.026*(mod-.5);
          const halfWidth=.141+.018*Math.sin(s*.56+row*.39)+.018*Math.sin(mod*Math.PI);
          const s0=s-halfWidth+twist,s1=s+halfWidth+twist;
          const aperture=openings.some(item=>{
            const r=range(item,h);
            return r&&s1>r[0]-.045&&s0<r[1]+.045;
          });
          if(aperture){last=null;continue;}
          const relief=.114+.252*fold;
          const n=ps.length/3;
          for(const [u,depth,scale,shade] of profile){
            const q=unwrapped(lerp(s0,s1,u),h,depth+scale*relief);
            const light=tone*shade*(.96+.063*Math.sin(f*Math.PI));
            ps.push(q.x,q.y,q.z);colors.push(light*.97,light*.99,light);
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

  // At each corner, the white metal soffit turns the curtain edge back to
  // the building. Only the upper fan is glazed; the plaza route is open.
  function lanternGate(spec){
    const opening={...spec,kind:"gate",lo:ground,hi:spec.h};
    const edge=(f,s,depth=0)=>{
      const y=lerp(ground,spec.h,f),r=range(opening,y);
      return unwrapped(r[s],y,depth);
    };
    for(const s of [0,1]){
      strip(portals,ivory,u=>edge(u,s,.023),u=>edge(u,s,-spec.depth*(1-u)**.58),53,18);
      for(let i=0;i<46;i++){
        const a=i/46,b=(i+1)/46;
        beam(portals,trim,edge(a,s,.062),edge(b,s,.062),.055,.042,cube);
        for(const depth of [-.42,-1.41]){
          beam(fine,liner,edge(a,s,depth*(1-a)**.6),edge(b,s,depth*(1-b)**.6),.024,.029,cube);
        }
      }
    }
    const pane=(u,s)=>{
      const f=lerp((spec.arch-ground)/(spec.h-ground),.993,u),y=lerp(ground,spec.h,f),r=range(opening,y);
      return unwrapped(lerp(r[0],r[1],s),y,-spec.depth*.77*(1-f)**.58);
    };
    grid(portals,clear,pane,24,16,"xiqu_corner_fanlight",(u,s)=>[2*s,u]);
    for(let i=0;i<=8;i++){
      const n=i/8;
      for(let j=0;j<13;j++){
        beam(portals,frame,pane(j/13,n),pane((j+1)/13,n),.071,.091,cube);
      }
      if(i>0) beam(portals,frame,pane(0,(i-1)/8),pane(0,n),.093,.096,cube);
    }
    for(const h of [.19,.42,.66]){
      for(let i=0;i<14;i++){
        beam(portals,frame,pane(h,i/14),pane(h,(i+1)/14),.072,.068,cube);
      }
    }
    for(const s of [.14,.32,.50,.68,.86]){
      const q=pane(0,s);
      const inside=q.clone().addScaledVector(normal(spec.s),-1.43);
      beam(night,led,q.clone().setY(spec.arch-.13),inside.setY(spec.arch-.13),.066);
    }
  }
  portalsSpec.forEach(lanternGate);
  for(const opening of openings.filter(o=>o.kind==="eye")){
    const get=(u,s,depth=-.56)=>{
      const y=lerp(opening.lo,opening.hi,u),r=range(opening,y);
      return unwrapped(lerp(r[0],r[1],s),y,depth);
    };
    grid(portals,glassNight,(u,s)=>get(u,s),36,6,"xiqu_leaf_louvre",(u,s)=>[s,u*2]);
    for(let i=0;i<36;i++){
      for(const s of [0,1]){
        beam(portals,trim,get(i/36,s,.071),get((i+1)/36,s,.071),.058,.071,cube);
      }
    }
    for(let j=1;j<10;j++){
      const u=j/10;
      beam(portals,j%3===0?claret:frame,get(u,0,-.32),get(u,1,-.32),.081,.071,cube);
    }
    grid(portals,red,(u,s)=>get(lerp(.47,.77,u),lerp(.29,.66,s),-.54),14,2);
  }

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
  grid(roof,roofPlate,domed,142,42,"xiqu_gently_domed_metal_roof",roofUV);
  for(const [dy,dy2,r0,r1,m] of [[-.26,.04,0,.21,frame],[.035,.33,.21,.43,trim],[.33,.43,.43,.25,roofPlate],[-.30,-.05,.09,.45,liner]]){
    strip(roof,m,u=>eave(u*perimeter,dy,r0),u=>eave(u*perimeter,dy2,r1),196,30);
  }
  strip(night,roofLight,u=>eave(u*perimeter,-.217,.445),u=>eave(u*perimeter,-.165,.447),195);
  for(let i=0;i<144;i++){
    const t=i/144,a=eave(t*perimeter,.39,.26),b=a.clone().addScaledVector(normal(t*perimeter),-.49);
    beam(fine,frame,a,b,.019,.024,cube);
  }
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
  const roofEdge=Array.from({length:162},(_,i)=>domed(i/162,1));
  function onRoof(x,z){
    const dx=x-roofCentre.x,dz=z-roofCentre.z;
    const edge=ringIntersection(roofEdge,roofCentre.x,roofCentre.z,dx,dz);
    if(!edge||edge.t<1.018) return null;
    return v(x,domed((edge.i+edge.mix)/roofEdge.length,1/edge.t).y+.033,z);
  }
  const tilt=.58;
  for(let i=-31;i<=30;i++){
    const b=i*1.71;
    let last;
    for(let a=-67;a<=66;a+=2.75){
      const q=onRoof(a*Math.cos(tilt)-b*Math.sin(tilt),a*Math.sin(tilt)+b*Math.cos(tilt));
      if(q&&last) beam(fine,liner,last,q,.025,.029,cube);
      last=q;
    }
  }

  function shape(points,samples=40){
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

  const theatreSides=group("xiqu_side_wings",concourse);
  const backWing=[[-43.56,-23],[-41.3,-29.5],[-32.5,-33.5],[24.35,-33.4],[27.5,-30.4],
    [28.9,-21.9],[22.8,-13.4],[13.8,-10.2],[6.7,-12.7],[-4.0,-18.2],
    [-13.5,-15.2],[-21.6,-9.6],[-23.65,4.02],[-22.3,12.48],[-27.56,17.42],[-41.8,18.0]];
  slab(theatreSides,plaster,backWing,.012,5.27);
  const eastWing=[[40.4,-19.25],[44.5,-17.9],[31.1,22.9],[25.6,27.1],[24.25,24.8],
    [30.11,12.1],[35.8,-4.3]];
  slab(theatreSides,plaster,eastWing,.03,6.05);
  const southWing=[[-27.1,34.8],[-20.8,30.2],[13.7,30.7],[19.5,35.0],[17.2,36.65],[-30.7,36.96]];
  slab(theatreSides,plaster,southWing,.025,6.08);
  for(const [x,z,w,h,a,N] of [
    [-31.82,17.09,17.0,3.66,0,10],[-23.68,5.48,8.6,3.63,Math.PI/2,6],
    [-4.07,-14.4,14.7,3.52,-.30,8],[17.82,-12.75,10.6,3.45,.45,6],
    [35.6,-3.0,13.75,3.49,-1.22,8],[-9.26,30.55,21.69,3.73,0,14]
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
  function wallLabel(x,y,z,w,h,angle,title,subtitle,fg="#272f34"){
    const map=texture(1024,256,(g,W,H)=>{
      g.fillStyle=fg;g.textAlign="center";g.textBaseline="middle";
      g.font="600 108px 'PingFang TC','Heiti TC',sans-serif";g.fillText(title,W/2,H*.32,W*.94);
      if(subtitle){g.font="600 47px Arial,sans-serif";g.fillText(subtitle,W/2,H*.79,W*.97);}
    },false);
    const a=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide}));
    a.position.set(x,y,z);a.rotation.y=angle;circulation.add(a);
  }
  wallLabel(-32.9,4.64,17.48,7.25,1.04,0,"戲曲中心","Xiqu Centre");
  wallLabel(-7.89,3.97,30.38,4.11,.88,Math.PI,"票務處","TICKETING");
  wallLabel(-21.9,8.44,-7.79,3.98,.77,Math.PI/2,"茶館劇場","TEA HOUSE THEATRE");

  // Ground-level amphitheatre. The off-centre horseshoe extends the public
  // concourse; the small oval at its heart is about 25 by 17 metres.
  const atriumCentre=[1.32,7.07],atriumAngle=.34;
  const ringPoint=(angle,rx,rz,y,centre=atriumCentre,spin=atriumAngle)=>{
    const x=Math.cos(angle)*rx,z=Math.sin(angle)*rz;
    return v(centre[0]+x*Math.cos(spin)-z*Math.sin(spin),y,centre[1]+x*Math.sin(spin)+z*Math.cos(spin));
  };
  const ellipse=(cx,cz,rx,rz,angle=0)=>Array.from({length:64},(_,i)=>{
    const p=ringPoint(i/64*TAU,rx,rz,0,[cx,cz],angle);return [p.x,p.z];
  });
  slab(concourse,paving,ellipse(...atriumCentre,12.42,8.45,atriumAngle),.016,.063,5.96);
  const horseshoe=t=>lerp(-1.79,1.31,t);
  function seatingEdge(t,step,y){
    const angle=horseshoe(t),f=Math.sin(Math.PI*t);
    const delta=step*(.77+.18*f);
    const q=ringPoint(angle,12.1+delta,8.95+delta*.92,y);
    q.x+=1.4*Math.sin(t*2.72)*step/6.8;
    q.z+=step*.13*(t-.5);
    return q;
  }
  for(let i=0;i<7;i++){
    const bottom=.084+i*.335,top=bottom+.328;
    strip(concourse,i%2?ivory:white,t=>seatingEdge(t,i,bottom),t=>seatingEdge(t,i,top),67,6);
    grid(concourse,paving,(u,s)=>seatingEdge(u,i+s,top),67,1,undefined,(u,s,q)=>[q.x/5.93,q.z/5.93]);
    for(let j=0;j<32;j++){
      const a=seatingEdge(j/32,i+.08,top-.012),b=seatingEdge((j+1)/32,i+.08,top-.012);
      beam(fine,liner,a,b,.021,.030,cube);
    }
  }
  const seatBack=t=>seatingEdge(t,6.93,2.43);
  strip(circulation,clear,t=>seatBack(t),t=>seatBack(t).add(v(0,1.02,0)),59,12);
  for(let i=0;i<32;i++){
    const a=seatBack(i/32),b=seatBack((i+1)/32);
    beam(circulation,trim,a,a.clone().add(v(0,1.03,0)),.036);
    beam(circulation,trim,a.clone().add(v(0,1.03,0)),b.clone().add(v(0,1.03,0)),.041);
  }
  const steppedEnds=[[18.05,-9.85,2.36,-.93],[16.35,23.49,2.34,.97]];
  function stairs(parent,x,z,angle,w,rise,run,y,steps){
    const forward=v(Math.cos(angle),0,Math.sin(angle)),along=v(-forward.z,0,forward.x);
    for(let i=0;i<steps;i++){
      const p=v(x,0,z).addScaledVector(forward,run*(i+.5)/steps);
      const h=rise*(i+1)/steps;
      box(parent,ivory,p.x,y+h*.5,p.z,run/steps+.02,h,w,-angle);
      const lip=p.clone().addScaledVector(forward,-run/steps*.46).setY(y+h+.014);
      beam(fine,liner,lip.clone().addScaledVector(along,-w/2),lip.clone().addScaledVector(along,w/2),.018,.031,cube);
    }
    for(const lateral of [-1,1]){
      const a=v(x,y+.95,z).addScaledVector(along,lateral*w*.502),b=a.clone().addScaledVector(forward,run).add(v(0,rise,0));
      beam(parent,trim,a,b,.047);
      for(let i=0;i<=5;i++){
        const top=a.clone().lerp(b,i/5);beam(parent,trim,top,top.clone().add(v(0,-.93,0)),.035);
      }
    }
  }
  for(const [x,z,rise,angle] of steppedEnds) stairs(circulation,x,z,angle,2.73,rise,5.32,.014,13);

  function railing(parent,path,y,height=1.12,sections=44){
    strip(parent,clear,u=>path(u,y+.06),u=>path(u,y+height-.032),sections,10);
    for(let i=0;i<sections;i++){
      const a=i/sections,b=(i+1)/sections;
      beam(parent,trim,path(a,y),path(a,y+height),.038);
      for(const offset of [.074,height]) beam(parent,trim,path(a,y+offset),path(b,y+offset),.042,.043);
    }
  }
  // The balconies continue around the suspended theatre in broad sweeps,
  // leaving openings over the east and south approaches.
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
    const enclosure=Array.from({length:100},(_,i)=>{
      const s=i/100*perimeter;return unwrapped(s,y,-linerDepth(s,y)+.21);
    });
    const walk=(u,elevation,f)=>{
      const front=balcony(u,elevation),dx=front.x-atriumCentre[0],dz=front.z-atriumCentre[1];
      const wall=ringIntersection(enclosure,...atriumCentre,dx,dz);
      if(!wall||wall.t<1.001) return balcony(u,elevation,f*span);
      return v(lerp(front.x,atriumCentre[0]+wall.t*dx,f),elevation,lerp(front.z,atriumCentre[1]+wall.t*dz,f));
    };
    grid(circulation,paving,(u,s)=>walk(u,y,s),60,5,undefined,
      (u,s,p)=>[p.x/6,p.z/6]);
    grid(circulation,plaster,(u,s)=>walk(u,y-.61,s),59,5);
    strip(circulation,finish,t=>balcony(t,y-.61),t=>balcony(t,y+.139),63,9);
    strip(circulation,soffitWhite,t=>balcony(t,y-.516,-.031),t=>balcony(t,y-.425,-.033),61,2);
    railing(circulation,(u,h)=>balcony(u,h,.045),y+.14,.94,51);
    for(const t of [0,1]){
      for(let s=0;s<4;s++){
        const a=walk(t,y-.59,s/4),b=walk(t,y-.59,(s+1)/4);
        const c=b.clone().setY(y+.14),d=a.clone().setY(y+.14);
        surface(circulation,finish,[...a.toArray(),...b.toArray(),...c.toArray(),...d.toArray()],[0,1,2,0,2,3],[0,0,1,0,1,1,0,1]);
      }
    }
  }
  function escalators(x,z,angle,length,rise,y,width=2.4){
    const along=v(Math.cos(angle),0,Math.sin(angle)),cross=v(-along.z,0,along.x);
    for(const lane of [-1,1]){
      const a=v(x,y,z).addScaledVector(cross,lane*width*.5);
      const b=a.clone().addScaledVector(along,length).add(v(0,rise,0));
      beam(circulation,white,a.clone().add(v(0,-.27,0)),b.clone().add(v(0,-.27,0)),width-.13,.46,cube);
      for(const s of [-1,1]){
        const c=a.clone().addScaledVector(cross,s*(width-.07)*.5);
        const d=b.clone().addScaledVector(cross,s*(width-.07)*.5);
        strip(circulation,clear,t=>c.clone().lerp(d,t),t=>c.clone().lerp(d,t).add(v(0,.91,0)),9);
        beam(circulation,dark,c.clone().add(v(0,.91,0)),d.clone().add(v(0,.91,0)),.104,.105,cube);
        beam(circulation,trim,c.clone().add(v(0,.67,0)),d.clone().add(v(0,.67,0)),.045);
        for(let i=0;i<=5;i++){
          const r=c.clone().lerp(d,i/5);
          beam(circulation,trim,r,r.clone().add(v(0,.88,0)),.039,.039,cube);
        }
      }
      const steps=Math.round(length/.305);
      for(let i=0;i<steps;i++){
        const t=(i+.5)/steps,p=a.clone().lerp(b,t);
        box(circulation,dark,p.x,p.y-.041,p.z,length/steps+.031,.148,width-.17,-angle);
        if(i%2===0) box(fine,trim,p.x,p.y+.037,p.z,.023,.013,width-.21,-angle);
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

  // The underside of the lifted auditorium reads as a white, ribbed shell
  // above the atrium rather than a second opaque floor across the opening.
  const theatreCentre=[1.25,4.91],theatreAngle=.42;
  const shell=(r,a,dy=0)=>ringPoint(a,24.9*r,20.15*r,
    18.86+8.28*r**1.94+.27*Math.sin(a*2+.43)*r*r+dy,theatreCentre,theatreAngle);
  grid(bowl,dark,(u,s)=>shell(lerp(.09,1,u),s*TAU,.14),22,92,"xiqu_under_auditorium_shell");
  for(let i=0;i<60;i++){
    const start=(i+.078)/60,finish=(i+.927)/60;
    grid(bowl,i%6===0?ivory:soffitWhite,(u,s)=>{
      const r=lerp(.111,1.002,u),a=TAU*lerp(start,finish,s);
      return shell(r,a,-.048-.097*Math.sin(Math.PI*s));
    },13,3,undefined,(u,s)=>[s,u*6]);
    if(i%3===0){
      for(let j=0;j<11;j++){
        const a=shell(lerp(.48,.994,j/11),TAU*start,-.073);
        const b=shell(lerp(.48,.994,(j+1)/11),TAU*start,-.073);
        beam(fine,trim,a,b,.021,.034,cube);
      }
    }
  }
  for(const r of [.796,.924,.988]){
    strip(bowl,led,u=>shell(r,u*TAU,-.177),u=>shell(r+.006,u*TAU,-.161),138);
  }
  strip(bowl,white,u=>shell(1,u*TAU),u=>shell(1.062,u*TAU,.69),124);
  const mainHouse=[[-17.8,-18.34],[5.89,-26.7],[22.85,-16.5],[29.98,-2.26],
    [21.27,17.25],[11.80,25.92],[-.52,26.35],[-18.56,14.83],[-23.64,-6.11]];
  slab(bowl,white,mainHouse,27.02,31.94,8.6);

  // The suspended red-and-white light sculpture is visible through the gates.
  const sculpture=group("xiqu_red_lantern",bowl);
  const lampCentre=[1.1,4.62],lampAngle=.49,lampT=(u,r,y)=>ringPoint(u*TAU,7.24*r,5.29*r,y,lampCentre,lampAngle);
  strip(sculpture,red,u=>lampT(u,.962,17.51),u=>lampT(u,1.012,18.05),106);
  strip(sculpture,claret,u=>lampT(u,1.012,18.05),u=>lampT(u,1.006,18.37),106);
  strip(sculpture,led,u=>lampT(u,.948,17.39),u=>lampT(u,.991,17.42),106);
  for(let i=0;i<32;i++){
    const t=i/32;
    const a=lampT(t,1.0,18.27),b=lampT(t,1.0,19.81);
    beam(sculpture,trim,a,b,.019);
    const c=lampT(t,.89,17.38);
    beam(sculpture,trim,c,lampT((i+.6)/32,.33,16.6),.027,.041,cube);
  }
  const lampPrisms=[0xedece3,0xf3dad3,0xbbc8ca,0xe1e6df].map(c=>mat(c,.41,{emissive:0xffffdf,emissiveIntensity:.16}));
  const lampPanels=lampPrisms.map(m=>({m,positions:[],indices:[]}));
  for(let ring=0;ring<8;ring++){
    for(let i=0;i<24;i++){
      const t=(i+.5*(ring%2))/24,dist=(ring+.52)/8.68;
      const y=16.39+1.16*dist**1.69+.06*Math.sin(TAU*t*3);
      const a=lampT(t,dist,y),b=lampT(t+.018,dist,y+.493);
      const c=lampT(t+.016,dist+.065,y+.137),d=lampT(t-.009,dist+.042,y+.292);
      const panel=lampPanels[(i+ring)%4],n=panel.positions.length/3;
      panel.positions.push(...a.toArray(),...b.toArray(),...c.toArray(),...d.toArray());
      panel.indices.push(n,n+1,n+2,n,n+2,n+3);
    }
  }
  for(const {m,positions,indices} of lampPanels) surface(sculpture,m,positions,indices);

  function tree(parent,x,z,y,height,seed){
    let n=seed|0;
    const r=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
    const base=v(x,y,z),crown=v(x+.17,y+height*.62,z-.18);
    beam(parent,bark,base,crown,height*.027);
    for(let i=0;i<9;i++){
      const angle=i*2.399963,radius=height*(.11+r()*.153);
      const q=crown.clone().add(v(Math.cos(angle)*radius,height*(.09+r()*.28),Math.sin(angle)*radius));
      beam(parent,bark,base.clone().lerp(crown,.64),q,height*.0105);
      for(let d=0;d<6;d++){
        const center=q.clone().add(v((r()-.5)*height*.171,(r()-.5)*height*.17,(r()-.5)*height*.19));
        const s=height*(.057+.039*r());
        const spin=r()*TAU;
        inst(parent,twig,tinted[(d+i)%5],center,v(s*1.05,s*.84,s*.93),spin);
        if(d%2===0) inst(fine,leafSpray,leafMaterial,center,v(s*1.4,s*1.1,s*1.24),spin);
      }
    }
  }
  for(const [x,z,w,d,h] of [[-4.17,-2.10,2.24,2.28,7.24],[-2.2,1.83,2.35,2.17,6.65],[-7.56,6.10,2.22,2.2,6.24]]){
    box(concourse,white,x,.072,z,w,.138,d,.09);
    box(concourse,soil,x,.149,z,w-.19,.048,d-.18,.09);
    tree(concourse,x,z,.152,h,173+Math.round(9*x+z));
  }
  const benchWood=mat(0x8f7659,.83);
  for(let i=0;i<7;i++){
    const t=.06+.14*i,a=seatingEdge(t,1.07,.45),b=seatingEdge(t+.065,1.07,.45);
    beam(circulation,benchWood,a,b,.078,.51,cube);
  }
  for(const [x,z,y,side] of [[35.58,-24.11,32.45,1],[-33.76,25.53,31.72,-1]]){
    const outline=shape([[x-6.6,z-3.7],[x-3.4,z-5.51],[x+3.63,z-4],
      [x+5.21,z-1.2],[x+4.45,z+2.91],[x+.45,z+5],[x-4.3,z+3.3],[x-6.6,z-3.7]],40);
    slab(terraces,ivory,outline,y-.40,y,5.1);
    const path=(u,elevation)=>ringPoint(lerp(-1.65,1.84,u)+(side<0?Math.PI:0),
      5.03,4.32,elevation,[x-.54,z],.27);
    railing(terraces,path,y,1.09,29);
    for(const [dx,dz,w,d,h] of [[-1.2,1.48,4.3,2.51,4.7],[.36,-2.52,3.23,1.67,3.54],[2.66,-.72,1.79,2.22,3.67]]){
      box(terraces,ivory,x+dx,y+.21,z+dz,w,.408,d);
      box(terraces,soil,x+dx,y+.399,z+dz,w-.13,.053,d-.15);
      tree(terraces,x+dx,z+dz,y+.405,h,872+Math.round(x+dx*61));
    }
  }

  // Public planting and paths along Canton Road, Austin Road and the south plaza.
  const planterPaths=[
    [[49.3,-21.8],[52.52,-27.31],[56.24,-26.81],[55.84,-14.6],[53.03,-6.56],[50.0,-5.9],[47.1,-8.75],[49.3,-21.8]],
    [[45.95,-1.1],[50.13,-3.1],[54.97,-1.15],[53.17,8.13],[49.41,15.38],[45.17,13.95],[44.3,5.45],[45.95,-1.1]],
    [[40.10,15.28],[45.04,15.6],[48.21,19.57],[44.76,28.23],[42.89,33.9],[38.06,33.1],[37.1,23.34],[40.10,15.28]],
    [[40.8,-49.5],[52.6,-50.9],[57.06,-47.1],[55.11,-39.45],[46.17,-39.43],[41.37,-42.56],[40.8,-49.5]],
    [[-49.5,40.35],[-41.45,40.92],[-37.71,44.12],[-41.55,46.9],[-50.53,47.8],[-49.5,40.35]],
    [[-53.59,16.44],[-48.33,18.11],[-47.98,27.55],[-51.97,33.82],[-54.0,29.06],[-53.59,16.44]]
  ];
  for(const points of planterPaths){
    const edge=shape(points,34).slice(0,-1);
    slab(landscape,white,edge,-.56,-.313,6.4);
    const xs=points.map(a=>a[0]),zs=points.map(a=>a[1]);
    const xc=xs.reduce((a,b)=>a+b,0)/xs.length,zc=zs.reduce((a,b)=>a+b,0)/zs.length;
    const inside=edge.map(([x,z])=>[lerp(x,xc,.083),lerp(z,zc,.076)]);
    slab(landscape,grass,inside,-.31,-.29);
    for(let j=0;j<inside.length;j++){
      const [x,z]=inside[j],[a,b]=inside[(j+1)%inside.length],n=Math.ceil(Math.hypot(a-x,b-z)/.48);
      for(let k=0;k<n;k++){
        const t=k/n,r=.29+rand()*.32;
        inst(furniture,twig,tinted[(j+k)%5],v(lerp(x,a,t),-.21+r*.23,lerp(z,b,t)),v(r,.61*r,r),rand()*TAU);
      }
    }
  }
  for(const [x,z,h] of [[53.1,-19.3,7.31],[54.11,-12.1,6.95],[50.52,2.84,7.16],[48.18,10.13,6.5],
    [42.74,21.73,7.19],[41.39,28.56,6.87],[47.2,-45.87,7.08],[54.32,-44.09,6.21],
    [-46.54,43.22,6.9],[-51.08,23.12,6.72],[-51.47,32.08,6.5],[-18.99,43.61,5.34],
    [-8.27,43.36,5.72],[1.42,43.56,5.58]]){
    tree(furniture,x,z,-.29,h,1607+Math.round(x*82+z*7));
  }
  for(const spec of portalsSpec){
    const d=normal(spec.s),q=rim(spec.s),tangent=v(-d.z,0,d.x);
    const width=spec.w*1.39;
    grid(landscape,paving,(u,s)=>{
      const f=lerp(-width*.5,width*.5,u),out=lerp(-4.22,6.58,s);
      return q.clone().setY(lerp(.014,-.547,eased(s))).addScaledVector(tangent,f).addScaledVector(d,out);
    },8,5,undefined,(u,s,q)=>[q.x/6.04,q.z/6.04]);
    for(const edge of [-width*.34,width*.34]){
      const q1=q.clone().setY(-.48).addScaledVector(tangent,edge).addScaledVector(d,6.81);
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
    box(night,led,light.x,light.y-.09,light.z,.492,.024,.24,-theta);
    if(z>-35&&z<31&&x>40){
      const o=b.clone().setY(4.55).addScaledVector(d,-.57);
      beam(furniture,frame,o,o.clone().addScaledVector(d,.62),.025);
      const u=o.clone().addScaledVector(d,.07);
      box(furniture,claret,u.x,3.59,u.z,.79,1.89,.031,-theta);
      box(furniture,red,u.x,3.86,u.z+.019,.66,.78,.015,-theta);
    }
  }
  const stationKerb=[[13.57,-50.75],[26.0,-50.89],[26.44,-41.06],[24.39,-37.78],
    [14.17,-37.79],[12.69,-40.91]];
  const below=[[-52.0,-44.95],[-36.5,-50.18],[-8.16,-57.2],[54.0,-57.2],[58.6,-53.24],
    [57.13,-51.67],[23.62,-51.58],[-8.0,-52.96],[-37.0,-46.83],[-51.34,-41.55]];
  slab(landscape,groundBands,below,-.68,-.552,7.8);
  slab(landscape,frame,stationKerb,-.59,-.545,6);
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
  }

  for(const [x,y,z] of [[0,10.1,6.1],[-11,7.5,-4],[13,10.4,8],[6.5,11.4,-6.5]]){
    const l=new T.PointLight(0xfff2dd,215,34,2);l.position.set(x,y,z);interiorLighting.add(l);
  }
  for(const [s,power] of [[43,930],[129,1800],[197.5,2300],[265.3,1790]]){
    const q=rim(s).addScaledVector(normal(s),-4.45),light=new T.PointLight(0xffdfad,power,39,2);
    light.position.copy(q).setY(8.13);night.add(light);
  }
  for(const s of [35,53,117,138,186,208,255,274]){
    const q=rim(s).addScaledVector(normal(s),2.91),spot=new T.SpotLight(0xe4f2ff,1060,63,.72,.96,2);
    spot.position.copy(q).setY(.07);
    spot.target.position.copy(q).addScaledVector(normal(s),-3.65).setY(33.18);
    night.add(spot,spot.target);
  }
  for(const {p,m,g,items} of batches.values()){
    const mesh=new T.InstancedMesh(g,m,items.length);
    items.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix));
    mesh.computeBoundingBox();p.add(mesh);
  }
  for(const cluster of [envelope,roof,concourse,terraces,landscape]){
    cluster.traverse(part=>{
      if(!part.isMesh||part.material.transparent) return;
      part.castShadow=part.parent!==fins&&part.parent!==bowl;
      part.receiveShadow=part.parent!==fins;
    });
  }
  root.userData.detailViews={
    canton:{target:[.2,24.9,1.9],theta:.90,phi:1.31,span:85,frameWidth:128},
    gateway:{target:[22.6,12.44,25.8],theta:.83,phi:1.72,distance:44.2,fieldOfView:53,
      mobile:{target:[20.5,12.65,25.5],theta:.84,phi:1.71,distance:50.5,fieldOfView:52}},
    atrium:{target:[.58,10.74,2.55],theta:.844366,phi:1.934312,distance:20.92458,fieldOfView:72},
    gallery:{target:[5.7,8.7,6.3],theta:-1.10,phi:1.657,distance:19.75,fieldOfView:74,
      mobile:{target:[5.7,9.6,6.32],phi:1.681,distance:21.48,fieldOfView:74}},
    roof:{target:[.7,27.5,1.6],theta:.86,phi:.57,span:101,frameWidth:128},
    fins:{target:[39.7,16.2,18.0],theta:1.23,phi:1.67,distance:21.2,fieldOfView:39},
    night:{target:[.2,24.7,1.9],theta:.92,phi:1.30,span:83,frameWidth:127,exposure:1.24,lightScale:[.23,.12,.33]}
  };
  root.userData.setPreviewView=view=>{
    fine.visible=view!=="map";
    night.visible=view==="night";
    interiorLighting.visible=["gateway","atrium","gallery","night"].includes(view);
  };
  root.userData.setPreviewView("map");
  return root;
};
