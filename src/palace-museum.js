/* Hong Kong Palace Museum (香港故宮文化博物館), 8 Museum Drive, West Kowloon Cultural District.
 * Metre coordinates tied to the as-built roof outline (OSM way 791245504, heading -0.27°, height 46.6 m)
 * and Rocco Design Architects' completed floor plans and sections.
 * +X is East (Museum Plaza & crimson main gate), +Z is South (Art Park), -X is West (seawall & Lantau view).
 * Satin champagne-bronze origami-creased facade, smooth lower cantilevered apron, projecting oxidized
 * Corten-copper east atrium box, 9-row gold-studded crimson gate with verdigris lintel, scalloped
 * imperial-tile walkway cornice, plaza glass floor skylights, and sculptural curved white balustrade
 * in the South Atrium follow 2022–2026 Wikimedia Commons photographs and official architectural records.
 */
window.buildHongKongPalaceMuseum=function buildHongKongPalaceMuseum(detail){
  const T=window.THREE,root=new T.Group();
  root.name="hong_kong_palace_museum";
  const hk=window.makeHKFinishes(root,detail),{far,atlas}=hk;
  const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
  const group=(name,p=root)=>{const o=new T.Group();o.name=name;p.add(o);return o;};

  const envelope=group("palace_museum_sloping_envelope");
  const panels=group("palace_museum_formed_panels",envelope);
  const glazingGroup=group("palace_museum_glazed_atrium_cuts",envelope);
  const crown=group("palace_museum_roof_and_services");
  const entry=group("palace_museum_red_entrance");
  const internal=group("palace_museum_three_atriums");
  const lower=group("palace_museum_entry_atrium",internal);
  const south=group("palace_museum_south_atrium",internal);
  const west=group("palace_museum_west_atrium",internal);
  const plaza=group("palace_museum_public_plaza");
  const grounds=group("palace_museum_landscape",plaza);
  const context=group("palace_museum_studio_context");
  const westHorizon=group("palace_museum_west_horizon",context);
  const fine=group("palace_museum_inspection_detail");
  const night=group("palace_museum_night_lighting");
  const interiorLight=group("palace_museum_atrium_lighting");

  const cube=new T.BoxGeometry(1,1,1);
  const tube=new T.CylinderGeometry(1,1,1,far?8:14);
  const core=new T.IcosahedronGeometry(1,far?0:1);
  const sprayA=far?core:hk.spray(719,32);
  const sprayB=far?core:hk.spray(853,30);
  const dummy=new T.Object3D(),up=v(0,1,0),instances=new Map(),surfaces=new Map();
  const lerp=T.MathUtils.lerp,clamp=T.MathUtils.clamp,TAU=Math.PI*2;
  let seed=40622;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const mat=(color,roughness=.78,extra={})=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide,...extra});

  function texture(w,h,fn,repeat=true){
    const c=document.createElement("canvas");
    c.width=w;c.height=h;fn(c.getContext("2d"),w,h);
    const map=new T.CanvasTexture(c);
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=far?2:8;
    if(repeat)map.wrapS=map.wrapT=T.RepeatWrapping;
    return map;
  }
  function screed(base,joint,w0,h0,variation,flag=false){
    const sz=far?256:512;
    const sc=sz/512;
    return texture(sz,sz,(c,w,h)=>{
      c.fillStyle=joint;c.fillRect(0,0,w,h);
      const sw=w0*sc,sh=h0*sc;
      for(let y=0;y<h;y+=sh) for(let x=-sw;x<w;x+=sw){
        const xx=x+(flag&&(Math.floor(y/sh)%2)?sw/2:0);
        const tint=(rand()-.5)*variation;
        c.fillStyle=`rgb(${base.map(q=>clamp(Math.round(q+tint),0,255)).join(",")})`;
        c.fillRect(xx+.7,y+.7,sw-1.1,sh-1.1);
        c.fillStyle="#f2ebd82a";c.fillRect(xx+.8,y+.8,sw-1.3,.8);
      }
      for(let i=0;i<(far?1800:8000);i++){
        c.fillStyle=i%2?"#eee5ce22":"#4a4d4820";
        c.fillRect(rand()*w,rand()*h,.5+rand()*1.6,.4+rand()*1.5);
      }
    });
  }

  // Calibrated real-photo luminous champagne-gold brushed metallic cladding (ref5 & ref8!)
  const bronzeMap=texture(far?256:512,far?128:256,(c,w,h)=>{
    c.fillStyle="#dfd0b8";c.fillRect(0,0,w,h);
    for(let i=0;i<(far?1500:6500);i++){
      const y=rand()*h;
      c.fillStyle=i%3?"#f4e7d026":"#7d695220";
      c.fillRect(rand()*w,y,6+rand()*48,.3+rand()*.65);
    }
  });
  // Horizontal-ribbed texture for lightweight far LOD upper facade (matches 3D courses closely!)
  const farRibMap=texture(256,256,(c,w,h)=>{
    c.fillStyle="#d8c6ac";c.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=16){
      const g=c.createLinearGradient(0,y,0,y+16);
      g.addColorStop(0,"#847059");g.addColorStop(.18,"#dfd0b8");g.addColorStop(.48,"#efe2cc");
      g.addColorStop(.86,"#ccb79c");g.addColorStop(1,"#99836a");
      c.fillStyle=g;c.fillRect(0,y,w,16);
      c.fillStyle="rgba(96,80,62,.24)";
      for(let x=(Math.floor(y/16)%2)*32;x<w;x+=64) c.fillRect(x,y,1.5,16);
    }
  });
  // Smooth large-format composite panel map for the lower cantilevered apron (ref5/ref8!)
  const apronMap=texture(far?256:512,far?256:512,(c,w,h)=>{
    c.fillStyle="#d7c3a6";c.fillRect(0,0,w,h);
    for(let i=0;i<(far?800:3500);i++){
      c.fillStyle=i%2?"#efe1ca20":"#806c5618";
      c.fillRect(rand()*w,rand()*h,8+rand()*44,.5+rand()*1.0);
    }
    const rows=4,cols=4;
    c.fillStyle="#7e6a5470";
    for(let r=0;r<rows;r++) c.fillRect(0,r*h/rows,w,1.8);
    for(let k=0;k<cols;k++) c.fillRect(k*w/cols,0,1.4,h);
    c.fillStyle="#f7ecd860";
    for(let r=0;r<rows;r++) c.fillRect(0,r*h/rows+2,w,1);
  });
  // Oxidized Corten-copper texture for the projecting East Atrium balcony box (ref5!)
  const cortenMap=texture(far?128:256,far?128:256,(c,w,h)=>{
    c.fillStyle="#8a4437";c.fillRect(0,0,w,h);
    for(let i=0;i<(far?900:4000);i++){
      c.fillStyle=i%3===0?"#ad5d4830":i%3===1?"#54251e2c":"#c4795822";
      c.fillRect(rand()*w,rand()*h,2+rand()*18,4+rand()*26);
    }
  });
  const grayMap=screed([152,155,152],"#6a6f6d",128,64,18,true);
  const courtMap=screed([124,129,131],"#5e6466",64,32,24,true);
  const paleMap=screed([198,200,196],"#9b9e99",64,32,16,true);
  const baseMap=screed([174,174,167],"#989790",128,128,10);
  const roofMap=screed([118,122,118],"#5e6460",64,64,14);

  const metal=mat(0x88918d,.38,{metalness:.52});
  const gold=mat(0xf2e4ce,.42,{metalness:.24,map:far?farRibMap:bronzeMap,vertexColors:!far});
  const apronGold=mat(0xe6d4b8,.40,{metalness:.25,map:apronMap});
  const underside=mat(0xc9b398,.54,{metalness:.22,map:apronMap});
  const backing=mat(0x6b5b4b,.76);
  const bronze=mat(0x83644a,.48,{map:bronzeMap,metalness:.30});
  const dark=mat(0x283230,.52,{metalness:.36});
  const copper=mat(0x91483b,.46,{map:cortenMap,metalness:.22});
  const brickRed=mat(0x8f2c27,.54,{map:bronzeMap});
  const vermilion=mat(0xa82e29,.48,{metalness:.14});
  const ribRed=mat(0x661f1c,.58);
  const verdigris=mat(0x1f4538,.52,{metalness:.26});
  const goldLetter=mat(0xe0be86,.32,{metalness:.68});
  const concrete=mat(0xc8c8bf,.84,{map:baseMap,bumpMap:baseMap,bumpScale:.012});
  const trim=mat(0xbdb9a8,.56,{metalness:.22});
  const deck=mat(0xc9cac0,.86,{map:grayMap,bumpMap:grayMap,bumpScale:.018});
  const paving=mat(0xa6abac,.82,{map:courtMap,bumpMap:courtMap,bumpScale:.013});
  const brightPave=mat(0xd8dad4,.84,{map:paleMap,bumpMap:paleMap,bumpScale:.011});
  const charcoalPave=mat(0x565c5d,.86,{map:grayMap,bumpMap:grayMap,bumpScale:.012});
  const roofFinish=mat(0x9a9f96,.84,{map:roofMap,bumpMap:roofMap,bumpScale:.018});
  const slateStep=mat(0x4c5256,.78,{map:grayMap});
  const warmStep=mat(0xcdb696,.72,{emissive:0xffcc88,emissiveIntensity:.14});

  // Reflective architectural glazing via makeHKFinishes (identical keys across far, atlas & single!)
  const glazing=mat(0x5a7f86,.18,{metalness:.30});
  const glass=mat(0x7fa3a8,.16,{transparent:true,opacity:.44,depthWrite:false,metalness:.28});
  const groundGlass=mat(0x6c8d92,.16,{transparent:true,opacity:.56,depthWrite:false,metalness:.28,emissive:0x322618,emissiveIntensity:.14});
  const greyGlass=mat(0x78989c,.18,{transparent:true,opacity:.48,depthWrite:false,metalness:.22});
  const floorSkylight=mat(0x88aaac,.20,{metalness:.24,emissive:0xd4e2dc,emissiveIntensity:.10});
  hk.glass("skylight",glazing,.56,14,1.6);
  hk.glass("atrium",glass,.50,20,1.4);
  hk.glass("ground",groundGlass,.46,18,1.5);
  hk.glass("rail",greyGlass,.38,14,1.5);

  const oak=mat(0xb28f68,.62,{map:bronzeMap});
  const plaster=mat(0xe6e3d8,.80,{emissive:0xd6d0bc,emissiveIntensity:.08});
  const slatLight=mat(0xd8d5c9,.82);
  const ceiling=mat(0xd9be93,.44,{metalness:.36,map:bronzeMap,vertexColors:true,emissive:0xdfae68,emissiveIntensity:.16});
  const lawnMap=texture(256,256,(c,w,h)=>{
    c.fillStyle="#97a676";c.fillRect(0,0,w,h);
    for(let i=0;i<(far?2000:7500);i++){
      const x=rand()*w,y=rand()*h,f=4+rand()*12;
      c.fillStyle=i%3?"#5e6d4732":"#c2d1982a";
      c.fillRect(x,y,f,(.45+rand()*.20)*f);
    }
  });
  const soil=mat(0x5e5642,.94),lawn=mat(0x8fa06b,.94,{map:lawnMap,bumpMap:lawnMap,bumpScale:.022}),bark=mat(0x645540,.92);
  const foliage=[0x4c683d,0x587444,0x6a8250,0x7b8d5b,0x3f5a34].map(n=>
    mat(n,.86,{vertexColors:!far,side:far?T.FrontSide:T.DoubleSide}));
  const light=new T.MeshBasicMaterial({color:0xffe2a8,side:T.DoubleSide,toneMapped:false});
  const stepGlow=new T.MeshBasicMaterial({color:0xffd89c,side:T.DoubleSide,toneMapped:false});

  if(!far){
    for(const m of [metal,gold,apronGold,underside,bronze,copper,goldLetter,ceiling]) hk.satin(m,.34);
    hk.masonry(concrete,3.4,2.4,2);
    hk.masonry(paving,2.4,2.4,1);
    hk.masonry(brightPave,2.4,2.4,1);
  }

  function put(p,g,m,at,size,r=0,axis=null){
    const id=p.id+"/"+g.id+"/"+m.id;
    if(!instances.has(id)) instances.set(id,{p,g,m,items:[]});
    dummy.position.copy(at);dummy.scale.copy(size);
    if(axis)dummy.quaternion.setFromUnitVectors(up,axis);
    else dummy.rotation.set(0,r,0);
    dummy.updateMatrix();instances.get(id).items.push(dummy.matrix.clone());
  }
  const box=(p,m,x,y,z,w,h,d,r=0)=>put(p,cube,m,v(x,y,z),v(w,h,d),r);
  function beam(p,m,a,b,w,d=w,g=tube){
    const e=b.clone().sub(a);
    if(e.lengthSq()<1e-8) return;
    put(p,g,m,a.clone().lerp(b,.5),v(w,e.length(),d),0,e.normalize());
  }
  function addMesh(p,m,positions,indices,uv,colors,name){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(positions,3));
    if(uv)g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    if(colors)g.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    g.setIndex(indices);g.computeVertexNormals();
    const mesh=new T.Mesh(g,m);mesh.name=name??"";
    p.add(mesh);
  }
  function surface(p,m,positions,indices,uv=null,colors=null,name){
    if(name){addMesh(p,m,positions,indices,uv,colors,name);return;}
    const cell=m.transparent?"/"+Math.floor(positions[0]/13)+"/"+Math.floor(positions[2]/13):"";
    const key=p.id+"/"+m.id+"/"+Boolean(uv)+"/"+Boolean(colors)+cell;
    if(!surfaces.has(key))surfaces.set(key,{p,m,positions:[],indices:[],uv:uv?[]:null,colors:colors?[]:null});
    const target=surfaces.get(key),offset=target.positions.length/3;
    for(const position of positions)target.positions.push(position);
    for(const index of indices)target.indices.push(offset+index);
    if(uv)for(const point of uv)target.uv.push(point);
    if(colors)for(const color of colors)target.colors.push(color);
  }
  function grid(p,m,fn,rows,cols,uvFn=(u,s)=>[u,s],name){
    const pos=[],ix=[],uv=[];
    for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
      const u=i/rows,s=j/cols,q=fn(u,s);
      pos.push(q.x,q.y,q.z);uv.push(...uvFn(u,s,q));
      if(i&&j){const k=i*(cols+1)+j;ix.push(k-cols-2,k-1,k,k-cols-2,k,k-cols-1);}
    }
    return surface(p,m,pos,ix,uv,null,name);
  }
  function strip(p,m,a,b,n=20,uvU=1){
    return grid(p,m,(t,s)=>a(t).lerp(b(t),s),n,1,(u,s)=>[u*uvU,s]);
  }
  function top(p,m,outline,y,scale=5.77,holes=[]){
    const rings=[outline,...holes].map(r=>r.map(([x,z])=>new T.Vector2(x,z)));
    const points=[outline,...holes].flat(1),idx=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1)).flat();
    return surface(p,m,points.flatMap(([x,z])=>[x,y,z]),idx,points.flatMap(([x,z])=>[x/scale,z/scale]));
  }
  function slab(p,m,outline,y0,y1,finish=m,scale=5.77){
    top(p,finish,outline,y1,scale);
    if(y1-y0<.002) return;
    const pos=[],uv=[],ix=[];
    for(let i=0;i<outline.length;i++){
      const [x,z]=outline[i],[X,Z]=outline[(i+1)%outline.length],j=pos.length/3;
      pos.push(x,y0,z,X,y0,Z,X,y1,Z,x,y1,z);
      const l=Math.hypot(X-x,Z-z)/scale;
      uv.push(0,y0/scale,l,y0/scale,l,y1/scale,0,y1/scale);
      ix.push(j,j+1,j+2,j,j+2,j+3);
    }
    surface(p,m,pos,ix,uv);
  }
  const way=points=>new T.SplineCurve(points.map(a=>new T.Vector2(...a)));

  // ── 1. CANTILEVERED DING-VESSEL ENVELOPE: SMOOTH LOWER APRON + ORIGAMI-CREASED FLUTED UPPER COURSES ──
  const zmin=-30.91,zmax=35.13,yBase=4.59,yTop=42.80,yApron=12.48;
  function extents(y){
    const t=clamp((y-yBase)/(yTop-yBase),0,1);
    const cantilever=t*.83+Math.sqrt(t)*.17;
    return [-32.13-12.93*cantilever,17.96+14.42*cantilever,lerp(-28.32,zmin,t),lerp(32.51,zmax,t)];
  }
  const faces=[
    {id:"east",x:true,max:true,opening:[-8.61,11.89,12.49,yTop],apron:yApron},
    {id:"west",x:true,max:false,opening:[-8.33,10.61,24.88,yTop],apron:8.5},
    {id:"south",x:false,max:true,opening:[-23.11,-3.64,5.93,31.76],apron:9.6},
    {id:"north",x:false,max:false,opening:[-24.17,-5.27,7.84,34.76],apron:9.6},
  ];
  const lengthLimits=(face,y)=>{const e=extents(y);return face.x?[e[2],e[3]]:[e[0],e[1]];};
  function facade(face,s,y,depth=0){
    const e=extents(y),span=face.x?[e[2],e[3]]:[e[0],e[1]];
    const u=clamp((s-span[0])/(span[1]-span[0]),0,1);
    const ty=clamp((y-yBase)/(yTop-yBase),0,1);
    // Subtle sculptural origami diagonal crease sweeping out from upper cutout corners (ref8 & ref9!)
    const midOpening=(face.opening[0]+face.opening[1])*.5;
    const distFromCut=Math.abs(s-midOpening)/Math.max(1,(span[1]-span[0])*.5);
    const origami=.28*Math.max(0,1-Math.abs(ty-.72*distFromCut-.22)*2.6)*Math.sin(Math.PI*u);
    const crown=Math.sin(Math.PI*u)**2*(face.x?.46:.34)+origami;
    const outer=face.x?e[face.max?1:0]:e[face.max?3:2];
    const i=outer+(face.max?1:-1)*(crown+depth);
    return face.x?v(i,y,s):v(s,y,i);
  }
  function interval(face,part,y){
    const [a,b]=lengthLimits(face,y);
    if(part===0)return[a,b];
    if(part===-1)return[a,face.opening[0]];
    return[face.opening[1],b];
  }
  const wallColor=face=>face.max?1:.945;
  let panelCount=0;
  for(const face of faces){
    const [left,right,bottom,upper]=face.opening;
    // Smooth satin champagne-bronze lower cantilevered apron (ref5 & ref8!)
    if(face.id==="east"){
      // Full-width smooth trapezoidal apron right above the crimson entrance (y = 4.59..12.48 m)
      grid(panels,apronGold,(u,s)=>{
        const y=lerp(yBase,yApron,s);
        const [a,b]=lengthLimits(face,y);
        return facade(face,lerp(a,b,u),y,.055);
      },far?10:28,far?3:8,(u,s)=>[u*6,s*1.2]);
      // Crisp metallic drip bead at apron top & bottom
      for(const yy of [yBase+.06,yApron-.02]){
        const [a,b]=lengthLimits(face,yy);
        beam(envelope,bronze,facade(face,a,yy,.09),facade(face,b,yy,.09),.08,.11,cube);
      }
    }
    const startFlute=face.id==="east"?yApron:yBase;
    if(far){
      // Lightweight faceted shell for far map view (cuts 90%+ triangles while keeping exact silhouette & horizontal ribs)
      const bands=[[startFlute,Math.max(startFlute,bottom),[0]],[Math.max(startFlute,bottom),upper,[-1,1]],[upper,yTop,[0]]];
      for(const [ya,yb,parts] of bands){
        if(yb-ya<.1) continue;
        for(const part of parts){
          grid(panels,gold,(u,s)=>{
            const y=lerp(ya,yb,s);
            const [a,b]=interval(face,part,y);
            return facade(face,lerp(a,b,u),y,.10);
          },10,Math.max(2,Math.round((yb-ya)/6)),(u,s,q)=>[(face.x?q.z:q.x)/8.2,(q.y-yBase)/5.4]);
        }
      }
    } else {
      const cuts=[startFlute,Math.max(startFlute,bottom),upper,yTop];
      for(let y=startFlute;y<yTop;y+=1.309)cuts.push(y);
      const heights=[...new Set(cuts)].sort((a,b)=>a-b);
      const p=[],uv=[],ix=[],colors=[];
      for(let r=0;r<heights.length-1;r++){
        const a=heights[r],b=heights[r+1],mid=(a+b)*.5;
        if(b-a<.008)continue;
        for(const part of mid>bottom&&mid<upper?[-1,1]:[0]){
          const [from,to]=interval(face,part,mid),n=Math.max(1,Math.round((to-from)/1.77));
          const at=(u,y,dep=0)=>{
            const [start,end]=interval(face,part,y);
            return facade(face,lerp(start,end,u),y,dep);
          };
          grid(envelope,backing,(u,s)=>at(u,lerp(a,b,s),-.042),n,1,(u,s,q)=>[u*(to-from)/5.5,q.y/2.6]);
          if(b-a<.07)continue;
          for(let i=0;i<n;i++){
            const shift=(r%2===0?.113:-.113)/n;
            const l=i===0?0:i/n+shift,rEnd=i===n-1?1:(i+1)/n+shift;
            const shade=wallColor(face)*(.91+rand()*.075+.022*Math.sin(i*.49+r*.33));
            const j=p.length/3,eps=.011/n;
            const profile=[[0.02,.042,.74],[.18,.205,.92],[.36,.238,1.03],[.68,.140,1.01],[.97,.045,.95]];
            for(let h=0;h<profile.length;h++){
              const [f,dep,tint]=profile[h];
              const y=lerp(a+.018,b-.026,f);
              for(let k=0;k<=2;k++){
                const x=k/2,q=at(lerp(l+eps,rEnd-eps,x),y,dep+(.028*Math.sin(Math.PI*x))*Math.sin(Math.PI*f));
                const tone=shade*tint;
                p.push(q.x,q.y,q.z);uv.push((face.x?q.z:q.x)/1.96,q.y/1.21);
                colors.push(tone,tone*.96,tone*.91);
                if(h&&k){const c=j+h*3+k;ix.push(c-4,c-1,c,c-4,c,c-3);}
              }
            }
            panelCount++;
          }
        }
      }
      surface(panels,gold,p,ix,uv,colors,"palace_"+face.id+"_curved_aluminium_courses");
    }
    const a=facade(face,left,bottom),b=facade(face,right,bottom);
    beam(envelope,trim,a,b,.12,.14,cube);
    // Crisp glowing gold angled upper soffit frame at South & North atrium cutouts (ref8!)
    if(upper<yTop-.5){
      const ua=facade(face,left,upper,.06),ub=facade(face,right,upper,.06);
      const ia=facade(face,left,upper,-1.9),ib=facade(face,right,upper,-1.9);
      strip(envelope,apronGold,t=>ua.clone().lerp(ub,t),t=>ia.clone().lerp(ib,t),far?4:12,4);
      beam(envelope,goldLetter,ua,ub,.16,.18,cube);
    }
  }

  // Roof deck & dark bronze parapet coping
  const frontRoof=[
    [-45.08,zmin],[32.18,zmin],[32.18,-8.61],[.86,-8.61],[.87,11.89],[32.52,11.89],[32.52,zmax],
    [-45.01,zmax],[-45.01,10.61],[-33.59,10.61],[-33.59,-8.33],[-45.08,-8.33]
  ];
  slab(crown,roofFinish,frontRoof,yTop-.33,yTop+.064,roofFinish,6.19);
  for(let i=0;i<frontRoof.length;i++){
    const [x,z]=frontRoof[i],[a,b]=frontRoof[(i+1)%frontRoof.length];
    beam(crown,bronze,v(x,yTop+.08,z),v(a,yTop+.08,b),.16,.24,cube);
    beam(crown,trim,v(x,yTop+.19,z),v(a,yTop+.19,b),.075,.14,cube);
  }

  // ── 2. RECESSED ATRIUM CUTOUTS, REFLECTIVE CURTAIN WALLS & PROJECTING CORTEN EAST BOX (ref5!) ──
  function atriumWindow(face,offset,limits,levels,dayGlass,returnLimit){
    const [l,r,start,end]=limits;
    const opening=(s,y)=>facade(face,s,clamp(y,yBase,yTop),offset(y)).setY(y);
    for(const pos of [l,r]){
      strip(envelope,concrete,u=>facade(face,pos,lerp(start,returnLimit,u),.053),
        u=>opening(pos,lerp(start,returnLimit,u)),far?10:36,11);
    }
    const divide=[start,...levels.filter(y=>y>start&&y<end),end];
    for(let j=0;j<divide.length-1;j++){
      const a=divide[j],b=divide[j+1],n=Math.max(2,Math.round((r-l)/(far?2.8:1.36)));
      for(let i=0;i<n;i++){
        const x=lerp(l,r,i/n),xx=lerp(l,r,(i+1)/n);
        grid(glazingGroup,dayGlass,(u,s)=>opening(lerp(x+.036,xx-.036,u),lerp(a+.056,b-.056,s)),1,1);
        beam(glazingGroup,dark,opening(x,a),opening(x,b),.09,.10,cube);
      }
      beam(glazingGroup,trim,opening(l,a),opening(r,a),.125,.13,cube);
    }
    beam(glazingGroup,metal,opening(l,end),opening(r,end),.095,.14,cube);
    return opening;
  }
  const east=faces[0],westFace=faces[1],southFace=faces[2],northFace=faces[3];
  const eastDepth=y=>-lerp(2.74,16.3,clamp((y-12.49)/30,0,1));
  const eastGlass=atriumWindow(east,eastDepth,[-8.61,11.89,12.49,39.65],[16.6,20.77,27.81,33.61],glass,yTop);
  const rearGlass=atriumWindow(westFace,y=>-lerp(2.77,10.85,clamp((y-24.88)/17.92,0,1)),[-8.33,10.61,24.88,40.5],[29.4,35.25],glass,yTop);
  const parkGlass=atriumWindow(southFace,y=>-1.88,[-23.11,-3.64,5.93,31.76],[10.44,16.22,22.61,27.51],glass,31.76);
  const northGlass=atriumWindow(northFace,y=>-1.21,[-24.17,-5.27,7.84,34.76],[13.24,19.87,26.67,30.92],groundGlass,34.76);

  // Projecting oxidized Corten-copper architectural box cantilevered inside the East Atrium recess (ref5!)
  if(!far){
    const cx0=16.0,cx1=24.6,cy0=24.3,cy1=34.2,cz0=-8.5,cz1=11.7;
    // Bold oxidized Corten-red side framing + lower projecting fascia beam + dark soffit
    slab(glazingGroup,copper,[[cx0,cz0],[cx1,cz0],[cx1,cz1],[cx0,cz1]],cy0-.45,cy0+1.15,deck);
    box(glazingGroup,dark,cx0+(cx1-cx0)*.5,cy0-.52,(cz0+cz1)*.5,cx1-cx0-.2,.12,cz1-cz0-.2);
    // Tall projecting reflective glass bay above the Corten fascia (ref5 center!)
    const nBay=12;
    for(let i=0;i<nBay;i++){
      const za=lerp(cz0+.15,cz1-.15,i/nBay),zb=lerp(cz0+.15,cz1-.15,(i+1)/nBay);
      grid(glazingGroup,glass,(u,s)=>v(cx1-.05,lerp(cy0+1.15,cy1-1.3,s),lerp(za+.03,zb-.03,u)),1,1);
      beam(glazingGroup,dark,v(cx1-.03,cy0+1.15,za),v(cx1-.03,cy1-1.3,za),.09,.12,cube);
    }
    beam(glazingGroup,copper,v(cx1,cy1-1.25,cz0),v(cx1,cy1-1.25,cz1),.22,.40,cube);
    // Bold diagonal Corten upper-right return framing the east recess (ref5!)
    box(glazingGroup,copper,cx0+3.6,cy1-.4,cz0+.6,8.2,3.4,1.3);
    box(glazingGroup,copper,cx0+3.6,cy1-.4,cz1-.6,8.2,3.4,1.3);
  }
  for(const [face,get,l,r,grades,m] of [
    [east,eastGlass,-8.61,11.89,[[15.23,17.12],[33.41,35.78]],copper],
    [westFace,rearGlass,-8.33,10.61,[[24.9,25.56],[35.76,38.31]],copper],
    [southFace,parkGlass,-23.11,-3.64,[[13.41,15.28],[27.68,30.36]],copper],
    [northFace,northGlass,-24.17,-5.27,[[8.76,10.04],[23.81,30.15]],copper],
  ]){
    const nOff=face.x?v(face.max?-.16:.16,0,0):v(0,0,face.max?-.16:.16);
    for(const [lo,hi] of grades) grid(glazingGroup,m,(u,s)=>get(lerp(l,r,u),lerp(lo,hi,s)).add(nOff),far?6:14,2,(u,s)=>[7*u,s]);
  }
  grid(glazingGroup,concrete,(u,s)=>eastGlass(lerp(-8.61,11.89,u),lerp(37.8,42.94,s)),far?6:14,4,(u,s)=>[6*u,s*2.5]);
  for(const [x,y,depth] of [[23.8,16.35,7.85],[16.95,31.95,9.4]]){
    slab(glazingGroup,concrete,[[x-depth,-8.42],[x,-8.42],[x,11.61],[x-depth,11.61]],y-.36,y,deck);
    if(!far){
      for(let i=0;i<14;i++){
        const z=lerp(-8.38,11.57,i/13);
        beam(glazingGroup,metal,v(x,y+.08,z),v(x,y+1.05,z),.041);
      }
    }
    grid(glazingGroup,greyGlass,(u,s)=>v(x+.032,y+.11+.92*s,lerp(-8.38,11.57,u)),far?4:15,1);
    beam(glazingGroup,trim,v(x,y+1.062,-8.38),v(x,y+1.062,11.57),.044);
  }
  const deckW=[[-44.62,-8.3],[-33.69,-8.3],[-33.69,10.59],[-44.62,10.59]];
  slab(glazingGroup,concrete,deckW,24.52,24.93,deck);
  strip(glazingGroup,greyGlass,u=>v(-44.62,25.02,lerp(-8.23,10.50,u)),u=>v(-44.62,26.03,lerp(-8.23,10.50,u)),far?4:15);
  beam(glazingGroup,trim,v(-44.62,26.09,-8.23),v(-44.62,26.09,10.50),.042);

  // Dark charcoal-bronze louvered rooftop MEP penthouses & skylights (ref9!)
  const roofServices=group("palace_museum_screened_roof_plant",crown);
  function plantScreen(x,z,w,d,h){
    const base=yTop+.08;
    const outline=[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
    if(far){
      slab(roofServices,dark,outline,base,base+h,roofFinish);
      return;
    }
    slab(roofServices,dark,outline,base,base+.36);
    for(let i=0;i<outline.length;i++){
      const [a,b]=outline[i],[c,e]=outline[(i+1)%outline.length],start=v(a,base,b),end=v(c,base,e);
      const length=start.distanceTo(end),count=Math.ceil(length/1.25);
      for(let j=0;j<=count;j++){
        const p=start.clone().lerp(end,j/count);
        box(roofServices,dark,p.x,base+h/2,p.z,.115,h,.115);
      }
      for(let y=base+.36;y<base+h;y+=.28){
        beam(roofServices,dark,start.clone().setY(y),end.clone().setY(y),.065,.075,cube);
      }
      beam(roofServices,dark,start.clone().setY(base+h),end.clone().setY(base+h),.16,.14,cube);
    }
    for(let i=0;i<Math.floor(w/3.4);i++){
      const a=x-w*.5+1.8+i*3.36;
      box(roofServices,roofFinish,a,base+.88,z,2.21,1.09,d*.52);
      box(roofServices,metal,a,base+1.44,z,2.27,.072,d*.54);
      for(let k=0;k<3;k++)box(fine,dark,a-.6+k*.6,base+1.483,z,.45,.071,d*.49);
    }
    for(let a=-w/2;a<w/2;a+=1.2){
      beam(roofServices,dark,v(x+a,base+h-.14,z-d/2+.16),v(x+a,base+h-.14,z+d/2-.16),.065,.083,cube);
    }
  }
  plantScreen(-.7,-20.42,52.8,13.36,3.79);
  plantScreen(-.9,23.26,52.9,14.94,3.53);
  plantScreen(-27.93,1.69,9.45,27.8,3.13);
  for(const [cx,cz,w,d] of [[-13.55,1.72,9.1,14.8],[12.26,-28.16,11.9,2.25],[12.67,32.88,14.16,2.16]]){
    box(crown,trim,cx,yTop+.23,cz,w,.314,d);
    box(crown,glazing,cx,yTop+.404,cz,w-.33,.082,d-.29);
    if(!far) for(let i=1;i<8;i++)box(crown,metal,cx-w/2+i*w/8,yTop+.46,cz,.071,.061,d);
  }

  // ── 3. GROUND-FLOOR GLAZING & IMPERIAL 9-ROW GOLD-STUDDED CRIMSON GATE (ref5!) ──
  const datum=-4.62;
  const plinth=[[-33.13,-28.68],[19.22,-28.68],[19.37,33.21],[-33.47,33.21]];
  slab(entry,concrete,plinth,datum,-.038,deck);
  slab(entry,deck,plinth,.001,.10,deck);
  const underhang=[[-32.67,-28.42],[18.0,-28.42],[18.0,32.74],[-32.67,32.74]];
  top(envelope,underside,underhang,4.33,5.9,[[[-21.2,-13.1],[17.75,-13.1],[17.75,13.4],[-21.2,13.4]]]);

  function rectangularGlass(parent,xz,from,to,base,upper,c,matChoice=groundGlass){
    const lo=(s,y)=>xz?v(c,y,s):v(s,y,c),n=Math.max(2,Math.round((to-from)/(far?3.2:1.48)));
    for(let i=0;i<n;i++){
      const a=lerp(from,to,i/n),b=lerp(from,to,(i+1)/n);
      grid(parent,matChoice,(u,s)=>lo(lerp(a+.034,b-.034,u),lerp(base+.07,upper-.07,s)),1,1);
      beam(parent,dark,lo(a,base),lo(a,upper),.064,.112,cube);
      if(!far&&i%5===0){
        const q=lo(a+.38,base+1.02);
        beam(parent,metal,q,q.clone().add(v(0,.26,0)),.027);
      }
    }
    for(const y of [base,.67*upper+.33*base,upper])beam(parent,dark,lo(from,y),lo(to,y),.071,.101,cube);
  }
  // Crisp reflective ground-floor glazing with dark recessed lobby interiors behind (ref5!)
  rectangularGlass(entry,true,-28.17,-13.96,.09,4.34,17.07,groundGlass);
  rectangularGlass(entry,true,15.63,32.68,.09,4.34,17.07,groundGlass);
  rectangularGlass(entry,false,-32.5,17.42,.13,4.35,32.5,groundGlass);
  rectangularGlass(entry,false,-32.34,17.42,.13,4.35,-28.65,groundGlass);
  rectangularGlass(entry,true,-28,32.60,-4.27,4.38,-32.87,groundGlass);
  const supports=[[-29.9,-25.4],[-12.55,-25.4],[4.56,-25.4],[14.92,-25.4],[-29.9,27.8],[-12.55,27.8],[4.42,27.8],[14.92,27.8]];
  for(const [x,z] of supports)box(entry,concrete,x,2.23,z,1.36,4.46,1.21);

  // Iconic Crimson Main Gate (朱紅正門): 7 uniform crimson leaves + 9 rows of brass/gold door studs (門釘) + verdigris lintel (ref5!)
  const entranceX=18.66,gateZ=.87,gateW=15.1;
  box(entry,brickRed,entranceX-.18,2.26,gateZ,.61,4.55,29.46);
  box(entry,ribRed,entranceX+.196,2.02,gateZ,.23,3.85,gateW+.35);
  // Deep imperial verdigris-green lintel band above the crimson doors (ref5!)
  box(entry,verdigris,entranceX+.36,3.62,gateZ,.24,.34,gateW+.12);
  // Studded crimson door texture so even mid-distance map views show the 9x9 imperial brass studs crisply!
  const doorStudTex=texture(far?128:256,far?256:512,(g,W,H)=>{
    g.fillStyle="#a62c28";g.fillRect(0,0,W,H);
    g.strokeStyle="#6a1b18";g.lineWidth=4;g.strokeRect(2,2,W-4,H-4);
    for(let row=0;row<9;row++){
      const ry=H*(.08+row*.102);
      g.fillStyle="rgba(85,20,18,.45)";g.fillRect(4,ry+12,W-8,2);
      for(let col=0;col<9;col++){
        const cx=W*(.09+col*.102);
        g.fillStyle="#4f1614";g.beginPath();g.arc(cx+1.5,ry+2,W*.022,0,TAU);g.fill();
        g.fillStyle="#e6c88f";g.beginPath();g.arc(cx,ry,W*.020,0,TAU);g.fill();
        g.fillStyle="#fff3d2";g.beginPath();g.arc(cx-1,ry-1,W*.008,0,TAU);g.fill();
      }
    }
  },false);
  const studdedDoorMat=mat(0xffffff,.42,{map:doorStudTex,metalness:.26});
  if(!far) hk.satin(studdedDoorMat,.28);
  const leafW=gateW/7;
  for(let i=0;i<7;i++){
    const z=gateZ+gateW*((i+.5)/7-.5);
    box(entry,vermilion,entranceX+.32,1.76,z,.14,3.44,leafW-.045);
    const face=new T.Mesh(new T.PlaneGeometry(leafW-.06,3.40),studdedDoorMat);
    face.position.set(entranceX+.40,1.76,z);face.rotation.y=Math.PI/2;entry.add(face);
    // Physical 3D gold door studs & brass pull handles in close-up (ref5!)
    if(!far){
      for(let r=0;r<9;r++){
        const sy=.36+r*.34;
        for(let c=0;c<9;c++){
          const sz=z+(c-4)*.20;
          put(fine,tube,goldLetter,v(entranceX+.412,sy,sz),v(.026,.024,.026),0,v(1,0,0));
        }
      }
      if(i>0&&i<6){
        put(entry,tube,goldLetter,v(entranceX+.43,1.26,z-.16),v(.048,.045,.048),0,v(1,0,0));
        put(entry,tube,goldLetter,v(entranceX+.43,1.26,z+.16),v(.048,.045,.048),0,v(1,0,0));
      }
    }
  }
  box(entry,dark,entranceX+.44,3.80,gateZ,.10,.16,gateW+.28);
  for(let i=0;i<12;i++){
    const z=lerp(gateZ-gateW*.48,gateZ+gateW*.48,i/11);
    put(night,tube,light,v(entranceX+.47,3.78,z),v(.035,.031,.035),0,v(1,0,0));
  }
  const bladeRoof=[[17.92,-15.1],[22.63,-15.1],[22.71,16.9],[17.92,16.92]];
  slab(entry,brickRed,bladeRoof,4.04,4.41,brickRed);
  box(entry,vermilion,22.68,4.22,.90,.12,.38,32.04);
  for(const z of [-10.67,-8.83,10.27,12.09]){
    const q=v(entranceX+3.43,0,z);
    beam(entry,metal,q,q.clone().setY(1.12),.075);
    put(entry,tube,trim,q.clone().setY(.068),v(.13,.09,.13));
  }
  function sign(parent,label,x,y,z,w,h,angle,style){
    const map=texture(1024,200,(g,W,H)=>{
      g.fillStyle="#e2c390";g.textAlign="center";g.textBaseline="middle";g.font=style;
      g.fillText(label,W/2,H/2,W*.96);
    },false);
    const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide}));
    m.position.set(x,y,z);m.rotation.y=angle;parent.add(m);
  }
  sign(entry,"香港故宮文化博物館",entranceX+.48,2.24,11.9,6.8,.52,Math.PI/2,"600 122px 'PingFang TC','Heiti TC',sans-serif");
  sign(entry,"HONG KONG PALACE MUSEUM",entranceX+.48,2.23,-10.24,7.16,.48,Math.PI/2,"600 88px Arial");

  // ── 4. THREE STACKED ATRIUMS (SINGLE-MODEL INTERIOR + VISIBLE CEILINGS IN ATLAS) ──
  function grainWall(p,xz,plane,from,to,height,y,spacing=.24){
    const dim=to-from,n=Math.ceil(dim/spacing);
    box(p,plaster,xz?plane:(from+to)*.5,y+height*.5,xz?(from+to)*.5:plane,xz?.35:dim,height,xz?dim:.31);
    if(far||atlas) return;
    for(let i=0;i<n;i++){
      const q=from+(i+.5)*dim/n;
      box(p,i%3===0?plaster:slatLight,xz?plane:q,y+height*.5,xz?q:plane,xz?.415:.052,height,xz?.052:.375);
    }
  }
  function tileCeiling(parent,x1,x2,z1,z2,height,bands,pitch){
    if(far) return;
    const stepX=atlas?pitch*2.4:pitch,bCount=atlas?Math.round(bands*.45):bands;
    const pos=[],uv=[],index=[],color=[];
    const n=Math.ceil((x2-x1)/stepX);
    for(let j=0;j<bCount;j++){
      const za=lerp(z1,z2,j/bCount),zb=lerp(z1,z2,(j+1)/bCount),gap=(zb-za)*.071;
      for(let i=0;i<n;i++){
        const a=lerp(x1,x2,i/n)+.022,b=lerp(x1,x2,(i+1)/n)-.022;
        const start=pos.length/3,tint=.88+.085*rand()+.028*Math.cos(j*.58);
        for(let r=0;r<=1;r++)for(let k=0;k<5;k++){
          const x=r?b:a,z=lerp(za+gap,zb-gap,k/4),fold=(1-Math.sin(k/4*Math.PI))*.183;
          const y=height(x,z)+fold;
          pos.push(x,y,z);uv.push(x/2.77,z/1.4);
          const tone=tint*(.95+.055*Math.sin(Math.PI*k/4));
          color.push(tone,tone*.94,tone*.85);
          if(r&&k){const d=start+r*5+k;index.push(d-6,d-1,d,d-6,d,d-5);}
        }
      }
    }
    surface(parent,ceiling,pos,index,uv,color,"palace_individual_curved_ceiling_tiles");
    grid(parent,bronze,(u,s)=>{
      const x=lerp(x1,x2,u),z=lerp(z1,z2,s);return v(x,height(x,z)+.234,z);
    },atlas?14:38,atlas?6:13,(u,s,q)=>[q.x/5.6,q.z/3.8]);
  }
  function rail(parent,path,y,height=1.09,segments=20){
    strip(parent,greyGlass,u=>path(u).setY(y+.065),u=>path(u).setY(y+height-.052),segments);
    for(let i=0;i<segments;i++){
      const a=path(i/segments).setY(y),b=path((i+1)/segments).setY(y);
      beam(parent,metal,a,a.clone().setY(y+height),.037);
      beam(parent,metal,a.clone().setY(y+height),b.clone().setY(y+height),.042);
    }
  }
  function stair(parent,x,z,angle,width,length,rise,y,N,escalator=false){
    const axis=v(Math.cos(angle),0,Math.sin(angle)),cross=v(-axis.z,0,axis.x);
    const get=(u,t,h)=>v(x,y+h,z).addScaledVector(axis,u*length).addScaledVector(cross,t*width);
    const lowerP=get(0,0,0),upperP=get(1,0,rise);
    beam(parent,concrete,lowerP.clone().add(v(0,-.243,0)),upperP.clone().add(v(0,-.243,0)),width+.32,.44,cube);
    for(let i=0;i<N;i++){
      const t=(i+.5)/N,stepRise=rise/N,a=get(t,0,(i+.5)*stepRise);
      box(parent,escalator?dark:deck,a.x,a.y,a.z,length/N+.031,stepRise+.036,width,-angle);
      if(!far&&!atlas){
        const edge=get(t-.44/N,0,(i+1)*stepRise+.019);
        beam(fine,escalator?metal:charcoalPave,edge.clone().addScaledVector(cross,-width*.49),
          edge.clone().addScaledVector(cross,width*.49),.022,.063,cube);
      }
    }
    for(const s of [-.5,.5]){
      const a=get(0,s,.14),b=get(1,s,rise+.15);
      const d=escalator?.83:1.01;
      if(escalator)strip(parent,greyGlass,u=>a.clone().lerp(b,u),u=>a.clone().lerp(b,u).add(v(0,d,0)),9);
      beam(parent,escalator?dark:metal,a.clone().add(v(0,d,0)),b.clone().add(v(0,d,0)),escalator?.077:.052);
      for(let i=0;i<=8;i++){
        const c=a.clone().lerp(b,i/8);
        beam(parent,metal,c,c.clone().add(v(0,d,0)),.032);
      }
    }
  }

  // Sculpted South Atrium Grand Staircase (ref0!): dark slate seating steps (left 2/3) + warm lit steps (right 1/3) + sweeping curved white balustrade wall!
  function southGrandStair(parent,x,z,width,length,rise,y){
    const axis=v(0,0,-1),cross=v(1,0,0); // runs from z=25.96 toward -Z (z=13.71)
    const get=(u,t,h)=>v(x,y+h,z).addScaledVector(axis,u*length).addScaledVector(cross,t*width);
    beam(parent,concrete,get(0,0,-.28),get(1,0,rise-.28),width+.4,.5,cube);
    // Left 65% = dark grey stone amphitheatre seating tiers (every 2 steps = 1 wide seat with warm under-glow!)
    const seatW=width*.64,walkW=width*.34;
    const seatOff=-width*.5+seatW*.5,walkOff=width*.5-walkW*.5;
    const N=36;
    for(let i=0;i<N;i++){
      const t=(i+.5)/N,sr=rise/N;
      // Right circulation steps with crisp warm step-edge LED glow (ref0 right!)
      const wp=get(t,walkOff/width,(i+.5)*sr);
      box(parent,warmStep,wp.x,wp.y,wp.z,walkW,sr+.03,length/N+.04);
      const wl=get(t-.46/N,walkOff/width,(i+1)*sr+.018);
      box(parent,stepGlow,wl.x,wl.y,wl.z,walkW-.08,.025,.04);
      // Left wide dark charcoal seating tiers (pairs of steps -> 18 benches like ref0!)
      if(i%2===0){
        const st=(i+1)/N,sp=get(st,seatOff/width,(i+1)*sr);
        box(parent,slateStep,sp.x,sp.y,sp.z,seatW,sr*2+.03,length*2/N+.05);
        const sl=get(st-.46/(N/2),seatOff/width,(i+2)*sr+.015);
        box(parent,stepGlow,sl.x,sl.y,sl.z,seatW-.14,.022,.035);
      }
    }
    // Sweeping sculptural white curved balustrade wall on the left side of the stair (ref0 left!)
    const bx=x-width*.5-.26;
    const wallH=(u)=>{
      // Curves smoothly up from low podium pier (u=0) -> sweeping S-curve rising into upper gallery wall (u=1)!
      const base=y+u*rise;
      const topSweep=u<.12?y+1.22:base+1.18+Math.pow(clamp((u-.55)/.45,0,1),2.1)*3.6;
      return [base-.25,topSweep];
    };
    for(const dx of [-.18,.18]){
      grid(parent,plaster,(u,s)=>{
        const [lo,hi]=wallH(u);
        return v(bx+dx,lerp(lo,hi,s),z-u*length);
      },28,2);
    }
    strip(parent,plaster,u=>v(bx-.18,wallH(u)[1],z-u*length),u=>v(bx+.18,wallH(u)[1],z-u*length),28,4);
    // Crisp dark architectural handrail on right wall edge (ref0 right!)
    const rx=x+width*.5+.04;
    beam(parent,dark,v(rx,y+.98,z),v(rx,y+rise+.98,z-length),.048);
    for(let i=0;i<=8;i++){
      const p=v(rx,y+i/8*rise,z-i/8*length);
      beam(parent,dark,p,p.clone().add(v(0,.98,0)),.032);
    }
  }

  // Build visible golden ceilings in atlas & single; deep interior fixtures in single only!
  const waveA=(x,z)=>10.59+6.84*(Math.cos(Math.PI*(x+22.0)/79.5)**2)+.098*(z-1.2)**2/11;
  const waveB=(x,z)=>26.65-4.93*Math.cos(Math.PI*(z-10)/41)**2+.31*Math.cos((x+11)*.19);
  const waveC=(x,z)=>35.02+2.76*Math.sin(Math.PI*(x+37.0)/37)+.078*(z-.53)**2/11;
  tileCeiling(lower,-22.39,17.34,-12.92,12.56,waveA,42,.995);
  tileCeiling(south,-22.82,-4.36,10.62,31.81,waveB,29,.88);
  tileCeiling(west,-35.94,-13.44,-8.28,10.56,waveC,36,.79);

  if(!far&&!atlas){
    // Atrium A (East Entry Atrium)
    const lowerOutline=[[-22.71,-13.4],[17.55,-13.4],[17.55,12.88],[-22.71,12.88]];
    slab(lower,paving,lowerOutline,.105,.131,brightPave);
    grainWall(lower,false,-13.11,-22.5,17.24,14.28,0);
    grainWall(lower,false,12.98,-22.5,17.24,10.98,0);
    grainWall(lower,true,-22.44,-13.16,12.93,18.25,0);
    slab(lower,plaster,[[-11.4,-13.29],[-7.26,-13.29],[-7.26,12.91],[-11.4,12.91]],8.54,9.18,deck);
    rail(lower,u=>v(-7.26,0,lerp(-12.98,12.67,u)),9.18,1.03,18);
    for(let i=0;i<13;i++)box(lower,light,-10.32,8.495,lerp(-12.5,12.31,i/12),.35,.036,.17);
    for(const z of [7.4,9.85]) stair(lower,5.6,z,Math.PI,1.98,15.65,8.42,.132,48,true);
    box(lower,plaster,-13.15,8.24,8.62,4.51,1.18,5.73);
    for(const [x,lbl] of [[-17.4,"展廳三  Gallery 3"],[-7.3,"展廳二  Gallery 2"],[3.35,"展廳一  Gallery 1"]]){
      box(lower,ribRed,x,2.42,-12.887,3.38,4.61,.28);
      box(lower,dark,x,1.72,-12.73,2.30,3.20,.08);
      sign(lower,lbl,x,4.10,-12.71,3.2,.42,0,"600 76px 'PingFang TC','Heiti TC',sans-serif");
    }
    const deskMat=mat(0xe2dfd2,.64,{map:baseMap});
    box(lower,deskMat,7.7,.61,-7.4,4.2,1.18,1.12,.169);
    box(lower,goldLetter,7.7,1.21,-7.4,4.22,.04,1.14,.169);

    // Atrium B (South Atrium & Sculptural Grand Stair)
    const floorB=12.36;
    const planB=[[-23.12,9.75],[-3.96,9.75],[-3.96,31.98],[-23.12,31.98]];
    slab(south,deck,planB,floorB-.52,floorB,deck);
    grainWall(south,true,-23.04,9.91,31.75,13.89,floorB);
    grainWall(south,true,-4.23,10.25,27.92,14.15,floorB);
    southGrandStair(south,-13.22,25.96,8.4,12.25,6.44,floorB);
    slab(south,plaster,[[-18.44,9.4],[-8.07,9.4],[-8.07,13.82],[-18.44,13.82]],18.5,18.72,deck);
    rail(south,u=>v(lerp(-18.35,-8.21,u),0,9.72),18.72,1.04,9);
    box(south,ribRed,-22.74,20.92,20.21,.22,.48,14.88);
    for(let i=0;i<9;i++)box(south,light,-22.62,20.64,lerp(13.5,27.06,i/8),.085,.037,.19);

    // Atrium C (West Atrium & Viewing Deck)
    const floorC=24.94;
    slab(west,deck,[[-35.95,-8.31],[-13.25,-8.31],[-13.25,10.61],[-35.95,10.61]],24.40,floorC,deck);
    grainWall(west,false,-8.42,-35.49,-13.48,11.63,floorC);
    grainWall(west,false,10.65,-35.49,-13.48,11.55,floorC);
    grainWall(west,true,-13.44,-8.51,10.67,10.87,floorC);
    box(west,ribRed,-23.43,32.49,10.47,19.96,.48,.32);
    for(let i=0;i<12;i++)box(west,light,lerp(-32.57,-14.22,i/11),32.22,10.47,.259,.044,.187);
    function oakSeat(p,x,y,z,a){
      const put=(u,s,offset=0)=>{
        const theta=lerp(-1.2,1.2,u);
        const dx=Math.sin(theta)*.46,dz=(s-.5)*.94;
        return v(x+dx*Math.cos(a)-dz*Math.sin(a),y+.23+Math.cos(theta)*.26+offset,z+dx*Math.sin(a)+dz*Math.cos(a));
      };
      for(const dy of [0,-.094])grid(p,oak,(u,s)=>put(u,s,dy),14,4);
      for(const side of [0,1])strip(p,oak,u=>put(u,side,-.094),u=>put(u,side),15);
      for(const side of [-1,1]){
        const q=v(x+side*.25*Math.cos(a),y+.162,z+side*.25*Math.sin(a));
        box(p,oak,q.x,q.y,q.z,.15,.313,.99,-a);
      }
    }
    for(const [x,z,a] of [[-32.76,-3.96,.16],[-32.67,2.01,-.15],[-31.11,5.31,-.42],[-28.39,-5.43,.24],[-28.36,-1.51,.45],
      [-27.12,3.93,-.32],[-25,5.8,.49],[-23.94,-2.83,.24],[-23.25,3.1,-.48],[-20.65,-4.08,-.71],[-21.36,5.7,.48],[-18.86,.66,.81]]){
      oakSeat(west,x,floorC,z,a);
    }
    oakSeat(south,-19.84,floorB,25.98,.69);
    oakSeat(south,-19.12,floorB,28.57,.79);
    for(const [x,z] of [[5.7,3.4],[5.23,-2.69],[4.64,5.82]])oakSeat(lower,x,.133,z,1.05);
  }

  const anchored=group("palace_museum_gallery_blocks",envelope);
  const rooms=[
    [[-31.91,-27.93],[-20.84,-27.93],[-20.84,-14.38],[-31.91,-14.38]],
    [[-19.87,-27.93],[15.42,-27.93],[15.42,-14.37],[-19.87,-14.37]],
    [[-31.92,14.08],[-23.48,14.08],[-23.48,31.96],[-31.92,31.96]],
    [[-3.14,14.08],[16.53,14.08],[16.53,31.89],[-3.14,31.89]]
  ];
  for(const room of rooms)slab(anchored,concrete,room,4.48,39.91);

  // ── 5. MUSEUM PLAZA, FLOOR SKYLIGHTS, SCALLOPED IMPERIAL-TILE WALKWAY & ART PARK (ref7!) ──
  const forecourt=[
    [-33.08,-31.64],[-13,-34.02],[14.3,-35.6],[14.61,-44.71],[72.17,-44.70],
    [89.7,-34.72],[86.26,-15.25],[82.67,-5.2],[79.06,8.21],[77.65,30.14],
    [71.44,39.3],[52.81,42.1],[43.53,38.88],[30.82,35.44],[-32.72,35.21]
  ];
  slab(plaza,concrete,forecourt,datum,-.048,paving);
  const courtLane=[[21.12,-5.87],[77.67,-5.82],[76.79,8.43],[21.12,8.45]];
  top(plaza,brightPave,courtLane,-.029,6.35);
  for(const [z,z1] of [[-5.31,-4.11],[6.65,7.86]]){
    top(plaza,charcoalPave,[[22.12,z],[65.92,z],[74.32,z+.35],[74.32,z1+.35],[65.92,z1],[22.12,z1]],-.018,3.73);
  }
  // Recessed frosted-glass floor skylight strips flanking the central ceremonial axis in Museum Plaza (ref7!)
  for(const z of [-23.2,-18.8,-14.4,-10.0,11.6,16.0,20.4,24.8]){
    box(plaza,dark,34.4,-.028,z,3.0,.04,1.02);
    box(plaza,floorSkylight,34.4,-.010,z,2.75,.025,.82);
    if(!far) box(night,stepGlow,34.4,-.004,z,2.6,.012,.72);
  }
  // Covered Plaza Walkway with signature scalloped / sawtooth imperial-tile eave frieze (ref7!)
  const glassCanopy=group("palace_museum_plaza_glass_walkway",plaza);
  const shelter=(x1,z1,x2,z2,width)=>{
    const diff=v(x2-x1,0,z2-z1),length=diff.length(),dx=diff.clone().normalize(),normal=v(-dx.z,0,dx.x);
    const at=(r,t,h)=>v(x1,h,z1).addScaledVector(dx,length*r).addScaledVector(normal,t*width);
    const N=Math.ceil(length/(far?5.2:2.66));
    for(let i=0;i<N;i++){
      const from=i/N,to=(i+1)/N;
      grid(glassCanopy,greyGlass,(u,s)=>at(lerp(from+.001,to-.001,u),s-.5,3.87),1,1);
      beam(glassCanopy,metal,at(from,-.50,3.841),at(from,.50,3.841),.094,.074,cube);
      beam(glassCanopy,dark,at(from,-.50,3.851),at(to,-.50,3.851),.14,.18,cube);
      beam(glassCanopy,dark,at(from,.50,3.851),at(to,.50,3.851),.14,.18,cube);
      if(i%3===0){
        const topP=at(from,-.44,3.842);
        beam(glassCanopy,dark,topP,topP.clone().setY(-.036),.14,.18,cube);
      }
    }
    // Rhythmic scalloped imperial roof-tile trim (筒瓦／瓦當 edge profile per ref7!)
    if(!far){
      const teeth=Math.floor(length/.65);
      for(let k=0;k<teeth;k++){
        const u=(k+.5)/teeth;
        for(const side of [-.51,.51]){
          const tp=at(u,side,3.96);
          put(glassCanopy,tube,metal,tp,v(.16,.24,.16),0,normal);
        }
      }
      for(let k=0;k<Math.ceil(length/4.5);k++){
        const lp=at((k+.5)/Math.ceil(length/4.5),0,3.74);
        box(night,light,lp.x,lp.y,lp.z,.8,.03,.14);
      }
    }
    beam(glassCanopy,dark,at(0,0,3.768),at(1,0,3.768),.093,.151,cube);
  };
  shelter(23.48,-28.82,76.32,-28.82,5.74);
  shelter(76.94,-28.09,76.94,25.75,5.10);
  // Crimson-red architectural pavilion wall & ticket office along the east plaza edge (ref1 & ref7!)
  const ticketBox=[[77.15,-2.32],[84.32,-2.26],[84.29,6.08],[77.09,6.03]];
  slab(plaza,brickRed,ticketBox,-.038,2.68,bronze);
  box(plaza,brickRed,79.8,1.52,-15.2,.36,3.10,18.0);
  rectangularGlass(plaza,true,-1.96,5.70,.19,2.38,76.996,groundGlass);
  sign(plaza,"票務處  TICKETS",77.018,2.42,1.95,4.65,.38,-Math.PI/2,"600 82px 'PingFang TC',sans-serif");

  const waterMap=texture(256,128,(g,w,h)=>{
    g.fillStyle="#5f7f85";g.fillRect(0,0,w,h);
    for(let i=0;i<(far?900:4500);i++){
      g.fillStyle=rand()>.46?"#9bc5c828":"#1d343826";
      g.fillRect(rand()*w,rand()*h,2+rand()*20,.4+rand()*1.0);
    }
  });
  const reflection=mat(0x6d9398,.20,{map:waterMap,bumpMap:waterMap,bumpScale:.024,metalness:.36});
  const darkStone=mat(0x4b534d,.83,{map:grayMap});
  const brook=[[24.6,-39.12],[76.91,-39.12],[77.77,-37.12],[23.98,-37.03]];
  slab(plaza,darkStone,brook,-.031,.124);
  top(plaza,reflection,[[24.81,-38.88],[76.70,-38.88],[77.39,-37.31],[24.36,-37.26]],.149,12.44);
  for(let k=0;k<19;k++){
    const x=lerp(25.6,76.02,k/18);
    box(night,light,x,.164,-37.33,1.22,.014,.027);
  }

  // Curved south ramp into Art Park + seawall promenade
  const ramp=way([[28.66,33.06],[43.96,36.63],[51.77,39.87],[54.13,44.63],[54.34,48.0],
    [51.64,52.35],[45.58,56.13],[31.96,63.97]]);
  const rampAt=(u,s)=>{
    const p=ramp.getPointAt(u),d=ramp.getTangentAt(u);
    return v(p.x-d.y*s,lerp(-.049,datum+.062,u**1.45),p.y+d.x*s);
  };
  grid(plaza,paving,(u,s)=>rampAt(u,lerp(-2.61,2.76,s)),far?16:40,far?2:6,(u,s,q)=>[q.x/6.3,q.z/6.3]);
  for(const s of [-2.61,2.73]){
    strip(plaza,concrete,u=>rampAt(u,s).setY(datum+.051),u=>rampAt(u,s).add(v(0,.214,0)),far?16:42,13);
    const rn=far?12:32;
    for(let i=0;i<rn;i++){
      const a=rampAt(i/rn,s).add(v(0,.21,0)),b=rampAt((i+1)/rn,s).add(v(0,.21,0));
      beam(plaza,metal,a,a.clone().add(v(0,.846,0)),.044);
      beam(plaza,metal,a.clone().add(v(0,.846,0)),b.clone().add(v(0,.846,0)),.047);
    }
  }
  if(!far) stair(plaza,33.0,59.05,2.04,4.50,8.36,2.79,datum+.047,17);
  const groundTrace=[[-76.30,-53.01],[-39.7,-53.1],[16,-46.7],[75.5,-45.8],[97,-33.8],
    [98.2,33.3],[93.7,55.8],[88.24,80.95],[82.17,93.78],[40.42,97.31],[-5.21,84.28],
    [-48.11,70.1],[-70.55,51.38],[-78.3,28.77],[-78.92,-26.1]];
  slab(grounds,concrete,groundTrace,datum-1.27,datum,lawn,31.9);
  const coastal=[[-80.87,-53.5],[-74.88,-54.0],[-73.91,29.2],[-67.04,51.78],[-46.1,69.60],
    [-45.84,77.01],[-57.73,67.66],[-72.32,54.85],[-79.71,31.84]];
  slab(grounds,deck,coastal,datum-.31,datum+.066,paving);
  const seaWall=way([[-81.17,-54.71],[-82.08,-29.03],[-81.4,2.3],[-80.34,29.61],
    [-72.55,51.33],[-58.85,65.14],[-45.75,75.7]]);
  const sN=far?14:38;
  for(let i=0;i<sN;i++){
    const a=seaWall.getPointAt(i/sN),b=seaWall.getPointAt((i+1)/sN);
    const p=v(a.x,datum+.07,a.y),q=v(b.x,datum+.07,b.y);
    beam(grounds,metal,p,p.clone().add(v(0,.93,0)),.052);
    beam(grounds,metal,p.clone().add(v(0,.93,0)),q.clone().add(v(0,.93,0)),.041);
    if(!far){
      beam(grounds,metal,p.clone().add(v(0,.47,0)),q.clone().add(v(0,.47,0)),.027);
      const direction=q.clone().sub(p).normalize(),out=v(-direction.z,0,direction.x).negate();
      for(let j=0;j<2;j++){
        const f=.22+rand()*.46,r=.48+rand()*.55;
        const rock=p.clone().lerp(q,f).setY(datum-.63-j*.24).addScaledVector(out,.64+j*.83);
        put(grounds,core,j%2?concrete:deck,rock,v(r,r*.55,r*.78),rand()*TAU);
      }
    }
  }
  const southPath=way([[-74.9,33.9],[-58.7,44.1],[-40.9,52.24],[-21.8,57.33],[-3.5,59.46],
    [16.35,64.49],[31.54,80.74],[44.87,89.38],[65.46,90.11],[83.1,88.01]]);
  grid(grounds,paving,(u,s)=>{
    const a=southPath.getPointAt(u),d=southPath.getTangentAt(u),z=lerp(-1.65,1.70,s);
    return v(a.x-d.y*z,datum+.039,a.y+d.x*z);
  },far?24:64,far?2:5,(u,s,q)=>[q.x/6.32,q.z/6.32]);

  // Airy multi-layered hk.spray() foliage replacing blobby icosahedrons!
  const terraced=group("palace_museum_art_park_lawn",grounds);
  function tree(parent,x,y,z,h){
    const a=v(x,y,z),b=v(x+.18,y+h*.56,z-.12);
    beam(parent,bark,a,b,h*.034);
    const br=far?3:8;
    for(let j=0;j<br;j++){
      const angle=j*2.399963,r=h*(.14+.22*rand());
      const p=b.clone().add(v(Math.cos(angle)*r,h*(.12+.24*rand()),Math.sin(angle)*r));
      if(!far) beam(parent,bark,a.clone().lerp(b,.76),p,h*.014);
      const cl=far?2:4;
      for(let k=0;k<cl;k++){
        const q=p.clone().add(v((rand()-.5)*h*.24,(rand()-.45)*h*.18,(rand()-.5)*h*.24));
        const s=h*(.12+.055*rand());
        put(parent,(k+j)%2?sprayA:sprayB,foliage[(k+j)%foliage.length],q,v(s*1.25,.82*s,s*1.12),rand()*TAU);
      }
    }
    if(!far) hk.contact(parent,x,y+.025,z,h*.65,h*.65,.28);
  }
  const gardenTrees=[[-66.7,-37.4,5.8],[-70.3,-22.3,5.6],[-70.77,-6.62,5.5],[-68.32,10.83,6.1],
    [-68.47,23.33,5.6],[-63.15,34.55,6.5],[-51.29,38.64,6.7],[-43.7,46.58,6.8],
    [-47.15,58.82,6.4],[-36.66,62.95,6.0],[-25.34,51.64,6.1],[-11.75,60.85,6.8],
    [-9.86,73.38,6.3],[-25.9,72.80,6.1],[7.63,69.77,6.3],[17.61,76.69,6.0],
    [28.74,87.15,5.5],[44.57,73.52,5.0],[71.03,74.97,5.0],[81.36,70.8,5.3]];
  for(const [x,z,hh] of gardenTrees) tree(terraced,x,datum+.055,z,hh);
  for(const [x,z,h] of [[26.45,-41.03,5.0],[36.54,-42.14,4.9],[45.65,-42.04,5.0],
    [54.94,-42.05,4.7],[66.84,-42.18,4.9],[79.97,-36.82,5.4],[82.11,-25.77,5.2]]){
    box(plaza,concrete,x,.080,z,1.47,.233,1.51);
    box(plaza,soil,x,.201,z,1.34,.054,1.40);
    tree(plaza,x,.242,z,h);
  }
  for(const [x,z] of [[15.60,-6.8],[15.44,9.47],[14.18,4.94]]){
    box(glazingGroup,concrete,x,32.06,z,1.33,.203,1.34);
    box(glazingGroup,soil,x,32.167,z,1.22,.064,1.17);
    tree(glazingGroup,x,32.17,z,2.3);
  }
  for(const [x,z] of [[-40.38,-4.27],[-40.76,5.43]]){
    box(glazingGroup,concrete,x,25.22,z,2.36,.54,1.89);
    box(glazingGroup,soil,x,25.493,z,2.13,.063,1.69);
    tree(glazingGroup,x,25.52,z,4.0);
  }
  // Low arcs of white seats on the sloped lawn beside Museum Drive + promenade benches & lamp posts
  if(!far){
    for(let row=0;row<3;row++)for(let s=0;s<3;s++){
      const x=48.66+row*8.6,z=62.8+s*7.61+Math.cos(row)*2.98;
      for(let i=0;i<7;i++){
        const ss=(i+.5)/7-.5,p=v(x+.52*Math.cos(ss*2.3),datum+.163+.055*row,z+ss*5.43);
        box(terraced,concrete,p.x,p.y,p.z,.51,.325,.83,.20+ss*.44-row*.085);
      }
    }
    for(const [x,z,angle] of [[27.85,-34.04,0],[55.16,-34.1,0],[77.73,-20.66,-Math.PI/2],[76.65,19.1,-Math.PI/2],
      [34.74,23.7,0],[-51.9,49.51,-.34],[-23.68,53.87,-.49]]){
      const y=x>0?-.042:datum+.027;
      box(grounds,concrete,x,y+.206,z,2.5,.414,.49,angle);
      box(grounds,oak,x,y+.442,z,2.52,.059,.53,angle);
    }
    for(const [x,z,y] of [[43.57,-32.5,0],[57.38,-32.6,0],[68.45,-32.3,0],[78.64,-16.15,0],[78.91,13.2,0],
      [-75.22,16.5,datum],[-74.58,-16.1,datum],[-61.58,46.3,datum],[-34.97,55.2,datum],[12.3,61.6,datum]]){
      beam(grounds,dark,v(x,y,z),v(x,y+4.54,z),.083);
      beam(grounds,dark,v(x,y+4.54,z),v(x+.47,y+4.54,z),.062);
      box(grounds,metal,x+.47,y+4.51,z,.51,.108,.289);
      box(night,light,x+.47,y+4.445,z,.39,.03,.197);
    }
  }

  // Harbour water & western horizon backdrop (studio viewer only)
  if(!far&&!atlas){
    const harbour=[[-136.32,-70.66],[-81.23,-65.53],[-82.16,-23.02],[-81.02,21.84],[-75.86,49.47],
      [-59.21,69.84],[-43.04,78.43],[-93.06,129.92],[-144.41,114.81]];
    top(context,reflection,harbour,datum-1.31,17.51);
    const skyMap=texture(512,256,(g,w,h)=>{
      const paint=g.createLinearGradient(0,0,0,h);
      paint.addColorStop(0,"#8ab2c6");paint.addColorStop(.58,"#b2c9cf");paint.addColorStop(.70,"#dce4dc");
      paint.addColorStop(.74,"#96aea9");paint.addColorStop(.78,"#82a4a6");paint.addColorStop(1,"#5f848b");
      g.fillStyle=paint;g.fillRect(0,0,w,h);
      // Distant Lantau ridge silhouette
      g.fillStyle="rgba(105,126,132,.42)";
      g.beginPath();g.moveTo(0,h*.74);g.lineTo(w*.18,h*.67);g.lineTo(w*.36,h*.71);g.lineTo(w*.58,h*.65);
      g.lineTo(w*.78,h*.69);g.lineTo(w,h*.73);g.lineTo(w,h*.78);g.lineTo(0,h*.78);g.fill();
      for(let i=0;i<18;i++){
        const x=rand()*w,y=h*(.32+rand()*.32);
        g.fillStyle="#eef2ee18";g.beginPath();g.ellipse(x,y,28+rand()*68,1.7+rand()*4.0,0,0,TAU);g.fill();
      }
    },false);
    const sky=new T.MeshBasicMaterial({map:skyMap,side:T.DoubleSide,toneMapped:false});
    grid(westHorizon,sky,(u,s)=>v(-122.5,lerp(-16.8,91.5,s),lerp(-83,83,u)),1,1);

    // Balanced warm interior atrium lighting & architectural golden night uplighting (zero blowout!)
    for(const [x,y,z,power] of [[6.1,8.8,0,125],[-13.8,11.2,.23,95],[-13.4,21.4,17.2,115],[-23.2,32.4,.8,110]]){
      const l=new T.PointLight(0xffe5c2,power,34,2);
      l.position.set(x,y,z);interiorLight.add(l);
    }
    const wash=(x,y,z,a,b,c,intensity,color=0xffd698)=>{
      const l=new T.SpotLight(color,intensity,92,.76,.95,2);
      l.position.set(x,y,z);l.target.position.set(a,b,c);night.add(l,l.target);
    };
    for(const z of [-24.0,-16.7,19.8,26.8]) wash(29.8,.5,z,28.5,27.5,z,1450);
    wash(-25.2,-3.0,42.0,-33.5,24.5,32.6,1500);
    wash(7.3,-3.0,41.5,12.2,27.0,33.2,1550);
    wash(31.5,.6,.15,18.0,22.5,.92,980,0xffc49c);
    // Warm golden glow spilling out of the East, South & West atrium cutouts at night!
    for(const [x,y,z,pow] of [[21.0,22.0,1.5,420],[-13.5,20.0,28.0,380],[-38.0,31.0,1.2,340],[21.2,3.4,.9,150]]){
      const pt=new T.PointLight(0xffd28e,pow,28,2);pt.position.set(x,y,z);night.add(pt);
    }
  }

  for(const {p,m,positions,indices,uv,colors} of surfaces.values())addMesh(p,m,positions,indices,uv,colors);
  for(const {p,m,g,items} of instances.values()){
    const batch=new T.InstancedMesh(g,m,items.length);
    items.forEach((matrix,i)=>batch.setMatrixAt(i,matrix));
    batch.computeBoundingBox();batch.computeBoundingSphere();p.add(batch);
  }
  hk.finish();
  if(!far&&!atlas){
    for(const cluster of [envelope,crown,entry,internal,plaza]){
      cluster.traverse(part=>{
        if(!part.isMesh||part.material.transparent) return;
        part.castShadow=part.parent!==fine&&part.parent!==plaza&&part.parent!==grounds;
        part.receiveShadow=true;
      });
    }
  }

  root.userData.panelCount=panelCount;
  root.userData.detailViews={
    plaza:{target:[13.0,22.9,9.43],theta:1.06,phi:1.304,span:91,frameWidth:153},
    harbour:{target:[-15.3,18.73,19.43],theta:-1.13,phi:1.22,span:91,frameWidth:126},
    facade:{target:[19.5,22.5,2.2],theta:1.22,phi:1.42,distance:46,fieldOfView:48,mobile:{distance:58,fieldOfView:52}},
    gate:{target:[18.25,4.15,1.03],theta:1.50,phi:1.615,distance:28.5,fieldOfView:52,
      mobile:{target:[18.56,4.15,.88],theta:1.56,distance:36.5,fieldOfView:58}},
    lobby:{target:[-8.1,7.8,.86],theta:1.475,phi:1.796,distance:24.5,fieldOfView:66,lightScale:[.76,.62,.76],
      mobile:{target:[-8.6,7.8,1.17],theta:1.48,phi:1.786,distance:24.87,fieldOfView:67}},
    south:{target:[-13.04,18.2,17.66],theta:.16,phi:1.80,distance:13.4,fieldOfView:66,lightScale:[.78,.64,.78],
      mobile:{target:[-13.35,18.6,18.06],theta:.14,phi:1.84,distance:13.8,fieldOfView:68}},
    west:{target:[-30.3,30.1,1.45],theta:1.51,phi:1.77,distance:15.1,fieldOfView:63,lightScale:[.78,.66,.78]},
    roof:{target:[-3.71,29.5,2.35],theta:1.05,phi:.55,span:93,frameWidth:130},
    night:{target:[13.0,21.85,10.9],theta:1.06,phi:1.261,span:91,frameWidth:153,exposure:1.18,
      lightScale:[.22,.11,.18]}
  };
  root.userData.setPreviewView=view=>{
    const isNight=view==="night";
    context.visible=["plaza","harbour","night","west","facade"].includes(view);
    westHorizon.visible=view==="west";
    fine.visible=view!=="map";
    night.visible=isNight;
    interiorLight.visible=["lobby","south","west","gate","night"].includes(view);
    hk.strength.value=isNight?.18:1;
    ceiling.emissiveIntensity=isNight?.55:.16;
    floorSkylight.emissiveIntensity=isNight?.52:.10;
  };
  root.userData.setPreviewView("map");
  return root;
};
