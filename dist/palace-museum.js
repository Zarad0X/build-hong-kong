/* Hong Kong Palace Museum. Metre coordinates tied to the as-built roof
 * outline (OSM 791245504) and Rocco's completed floor plans and sections.
 * East is the Museum Plaza, south is the Art Park. */
window.buildHongKongPalaceMuseum=function buildHongKongPalaceMuseum(detail){
  const T=window.THREE,root=new T.Group();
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
  const cube=new T.BoxGeometry(1,1,1),tube=new T.CylinderGeometry(1,1,1,12);
  const core=new T.IcosahedronGeometry(1,1),dummy=new T.Object3D(),up=v(0,1,0),instances=new Map(),surfaces=new Map();
  const lerp=T.MathUtils.lerp,clamp=T.MathUtils.clamp,TAU=Math.PI*2;
  let seed=40622;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const mat=(color,roughness=.78,extra={})=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide,...extra});
  function texture(w,h,fn,repeat=true){
    const c=document.createElement("canvas");
    c.width=w;c.height=h;fn(c.getContext("2d"),w,h);
    const map=new T.CanvasTexture(c);
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    if(repeat)map.wrapS=map.wrapT=T.RepeatWrapping;
    return map;
  }
  function screed(base,joint,w0,h0,variation,flag=false){
    return texture(512,512,(c,w,h)=>{
      c.fillStyle=joint;c.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=h0) for(let x=-w0;x<w;x+=w0){
        const xx=x+(flag&&(Math.floor(y/h0)%2)?w0/2:0);
        const tint=(rand()-.5)*variation;
        c.fillStyle=`rgb(${base.map(q=>Math.round(q+tint)).join(",")})`;
        c.fillRect(xx+.82,y+.73,w0-1.03,h0-1.11);
        c.fillStyle="#eeeecc37";c.fillRect(xx+.87,y+.78,w0-1.13,.70);
      }
      for(let i=0;i<10500;i++){
        c.fillStyle=i%2?"#eee5ce25":"#53555022";
        c.fillRect(rand()*w,rand()*h,.46+rand()*1.81,.39+rand()*1.63);
      }
    });
  }
  const bronzeMap=texture(512,256,(c,w,h)=>{
    c.fillStyle="#cbb9a1";c.fillRect(0,0,w,h);
    for(let i=0;i<7700;i++){
      const y=rand()*h;
      c.fillStyle=i%3?"#d9c8ad26":"#594e3d2b";
      c.fillRect(rand()*w,y,5+rand()*51,.26+rand()*.60);
    }
  });
  const grayMap=screed([169,168,156],"#777a76",128,64,19,true);
  const courtMap=screed([170,169,159],"#81837d",64,32,33,true);
  const paleMap=screed([202,202,191],"#a5a69d",64,32,18,true);
  const baseMap=screed([156,154,143],"#96918a",128,128,11);
  const roofMap=screed([128,132,125],"#666c65",64,64,15);
  const glassMap=texture(256,256,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);
    ["#85a8af","#617e85","#3e565e","#273d40"].forEach((o,i)=>g.addColorStop(i/3,o));
    c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle="#bad7da3a";
    c.beginPath();c.moveTo(0,44);c.lineTo(w,26);c.lineTo(w,72);c.lineTo(0,122);c.closePath();c.fill();
    c.fillStyle="#24312f30";c.fillRect(0,190,w,49);
  });
  const metal=mat(0xa5aca3,.46,{metalness:.48});
  const gold=mat(0xeee1cd,.54,{metalness:.26,map:bronzeMap,vertexColors:true});
  const underside=mat(0xbfa489,.71,{map:bronzeMap});
  const backing=mat(0x736655,.79);
  const bronze=mat(0x7a5a42,.64,{map:bronzeMap,metalness:.28});
  const dark=mat(0x36423e,.71);
  const copper=mat(0x704744,.52,{map:bronzeMap,metalness:.24});
  const brickRed=mat(0x91473d,.60,{map:bronzeMap});
  const vermilion=mat(0xb24036,.66);
  const ribRed=mat(0x742e26,.69);
  const goldLetter=mat(0xd2b483,.55,{metalness:.37});
  const concrete=mat(0xc3c4b9,.9,{map:baseMap,bumpMap:baseMap,bumpScale:.013});
  const trim=mat(0xc5c1b0,.72);
  const deck=mat(0xcdcec3,.90,{map:grayMap,bumpMap:grayMap,bumpScale:.02});
  const paving=mat(0xc9c7b9,.86,{map:courtMap,bumpMap:courtMap,bumpScale:.013});
  const brightPave=mat(0xe3e3d7,.87,{map:paleMap,bumpMap:paleMap,bumpScale:.012});
  const charcoalPave=mat(0x737972,.91,{map:grayMap,bumpMap:grayMap,bumpScale:.012});
  const roofFinish=mat(0xb2b4a5,.86,{map:roofMap,bumpMap:roofMap,bumpScale:.019});
  const glazing=mat(0x729494,.39,{map:glassMap,metalness:.24});
  const glass=mat(0x8fa9aa,.35,{map:glassMap,transparent:true,opacity:.43,depthWrite:false,metalness:.24});
  const greyGlass=mat(0x73908f,.29,{transparent:true,opacity:.57,depthWrite:false,metalness:.18});
  const warmGlass=mat(0x8a9184,.52,{map:glassMap,emissive:0xe9bb78,emissiveIntensity:.18});
  const oak=mat(0xb29470,.68,{map:bronzeMap});
  const plaster=mat(0xe2dfd2,.82,{emissive:0xcec8b1,emissiveIntensity:.10});
  const ceiling=mat(0xd6be99,.61,{map:bronzeMap,vertexColors:true,emissive:0xe1b781,emissiveIntensity:.14});
  const lawnMap=texture(256,256,(c,w,h)=>{
    c.fillStyle="#acb490";c.fillRect(0,0,w,h);
    for(let i=0;i<9000;i++){
      const x=rand()*w,y=rand()*h,f=4+rand()*12;
      c.fillStyle=i%3?"#6e795431":"#cad7a028";
      c.fillRect(x,y,f,(.45+rand()*.20)*f);
    }
  });
  const soil=mat(0x655d47,.94),lawn=mat(0x9ca876,.96,{map:lawnMap,bumpMap:lawnMap,bumpScale:.025}),bark=mat(0x6c5c45,.94);
  const foliage=[0x566a47,0x60774b,0x71845a,0x849063,0x4e6442].map(n=>mat(n,.90));
  const light=new T.MeshBasicMaterial({color:0xffe3ac,side:T.DoubleSide});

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
    if(e.lengthSq()<.00000001) return;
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
    if(name){
      addMesh(p,m,positions,indices,uv,colors,name);
      return;
    }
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
      if(i&&j){
        const k=i*(cols+1)+j;
        ix.push(k-cols-2,k-1,k,k-cols-2,k,k-cols-1);
      }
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
  const curve=(points,n)=>way(points).getPoints(n).map(q=>[q.x,q.y]);
  const zmin=-30.91,zmax=35.13,yBase=4.59,yTop=42.80;
  function extents(y){
    const t=clamp((y-yBase)/(yTop-yBase),0,1);
    const cantilever=t*.83+Math.sqrt(t)*.17;
    return [-32.13-12.93*cantilever,17.96+14.42*cantilever,lerp(-28.32,zmin,t),lerp(32.51,zmax,t)];
  }
  const faces=[
    {id:"east",x:true,max:true,opening:[-8.61,11.89,12.49,yTop]},
    {id:"west",x:true,max:false,opening:[-8.33,10.61,24.88,yTop]},
    {id:"south",x:false,max:true,opening:[-23.11,-3.64,5.93,31.76]},
    {id:"north",x:false,max:false,opening:[-24.17,-5.27,7.84,34.76]},
  ];
  const lengthLimits=(face,y)=>{const e=extents(y);return face.x?[e[2],e[3]]:[e[0],e[1]];};
  function facade(face,s,y,depth=0){
    const e=extents(y),span=face.x?[e[2],e[3]]:[e[0],e[1]];
    const u=clamp((s-span[0])/(span[1]-span[0]),0,1);
    const crown=Math.sin(Math.PI*u)**2*(face.x?.47:.31);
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
    const cuts=[yBase,bottom,upper,yTop];
    for(let y=yBase;y<yTop;y+=1.309)cuts.push(y);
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
        grid(envelope,backing,(u,s)=>at(u,lerp(a,b,s),-.042),n,1,
          (u,s,q)=>[u*(to-from)/5.5,q.y/2.6]);
        if(b-a<.07)continue;
        for(let i=0;i<n;i++){
          const shift=(r%2===0?.113:-.113)/n;
          const l=i===0?0:i/n+shift,rEnd=i===n-1?1:(i+1)/n+shift;
          const shade=wallColor(face)*(.925+rand()*.071+.018*Math.sin(i*.49+r*.33));
          const j=p.length/3,eps=.011/n;
          const profile=detail==="map"?[[.02,.038,.83],[.26,.237,.96],[.953,.048,.99]]:
            [[.019,.05,.81],[.171,.196,.92],[.364,.229,.98],[.681,.134,1.02],[.967,.045,1.01]];
          for(let h=0;h<profile.length;h++){
            const [f,dep,tint]=profile[h];
            const y=lerp(a+.019,b-.027,f);
            for(let k=0;k<=2;k++){
              const x=k/2,q=at(lerp(l+eps,rEnd-eps,x),y,dep+(.028*Math.sin(Math.PI*x))*Math.sin(Math.PI*f));
              const tone=shade*tint;
              p.push(q.x,q.y,q.z);uv.push((face.x?q.z:q.x)/1.96,q.y/1.21);
              colors.push(tone,tone*.98,tone*.96);
              if(h&&k){const c=j+h*3+k;ix.push(c-4,c-1,c,c-4,c,c-3);}
            }
          }
          panelCount++;
        }
      }
    }
    surface(panels,gold,p,ix,uv,colors,"palace_"+face.id+"_curved_aluminium_courses");
    const a=facade(face,left,bottom),b=facade(face,right,bottom);
    beam(envelope,trim,a,b,.112,.12,cube);
  }

  const frontRoof=[
    [-45.08,zmin],[32.18,zmin],[32.18,-8.61],[.86,-8.61],[.87,11.89],[32.52,11.89],[32.52,zmax],
    [-45.01,zmax],[-45.01,10.61],[-33.59,10.61],[-33.59,-8.33],[-45.08,-8.33]
  ];
  slab(crown,roofFinish,frontRoof,yTop-.33,yTop+.064,roofFinish,6.19);
  for(let i=0;i<frontRoof.length;i++){
    const [x,z]=frontRoof[i],[a,b]=frontRoof[(i+1)%frontRoof.length];
    beam(crown,bronze,v(x,yTop+.08,z),v(a,yTop+.08,b),.155,.221,cube);
    beam(crown,trim,v(x,yTop+.185,z),v(a,yTop+.185,b),.071,.14,cube);
  }

  // Each notch has its own depth and banding. The deep east recess contains
  // balconies; the smaller west notch opens out to the fourth-floor deck.
  function atriumWindow(face,offset,limits,levels,dayGlass,returnLimit){
    const [l,r,start,end]=limits;
    const opening=(s,y)=>facade(face,s,clamp(y,yBase,yTop),offset(y)).setY(y);
    for(const pos of [l,r]){
      strip(envelope,concrete,u=>facade(face,pos,lerp(start,returnLimit,u),.053),
        u=>opening(pos,lerp(start,returnLimit,u)),44,11);
    }
    const divide=[start,...levels.filter(y=>y>start&&y<end),end];
    for(let j=0;j<divide.length-1;j++){
      const a=divide[j],b=divide[j+1],n=Math.max(2,Math.round((r-l)/1.34));
      for(let i=0;i<n;i++){
        const x=lerp(l,r,i/n),xx=lerp(l,r,(i+1)/n);
        grid(glazingGroup,dayGlass,(u,s)=>opening(lerp(x+.036,xx-.036,u),lerp(a+.056,b-.056,s)),1,1);
        beam(glazingGroup,dark,opening(x,a),opening(x,b),.089,.098,cube);
      }
      beam(glazingGroup,trim,opening(l,a),opening(r,a),.124,.13,cube);
    }
    beam(glazingGroup,metal,opening(l,end),opening(r,end),.091,.14,cube);
    return opening;
  }
  const east=faces[0],westFace=faces[1],southFace=faces[2],northFace=faces[3];
  const eastDepth=y=>-lerp(2.74,16.3,clamp((y-12.49)/30,0,1));
  const eastGlass=atriumWindow(east,eastDepth,[-8.61,11.89,12.49,39.65],
    [16.6,20.77,27.81,33.61],glass,yTop);
  const rearGlass=atriumWindow(westFace,y=>-lerp(2.77,10.85,clamp((y-24.88)/17.92,0,1)),
    [-8.33,10.61,24.88,40.5],[29.4,35.25],glass,yTop);
  const parkGlass=atriumWindow(southFace,y=>-1.88,[-23.11,-3.64,5.93,31.76],
    [10.44,16.22,22.61,27.51],glass,31.76);
  const northGlass=atriumWindow(northFace,y=>-1.21,[-24.17,-5.27,7.84,34.76],
    [13.24,19.87,26.67,30.92],warmGlass,34.76);
  for(const [get,l,r,grades,m] of [
    [eastGlass,-8.61,11.89,[[15.23,17.12],[24.58,25.81],[33.41,35.78]],copper],
    [rearGlass,-8.33,10.61,[[24.9,25.56],[35.76,38.31]],copper],
    [parkGlass,-23.11,-3.64,[[13.41,15.28],[27.68,30.36]],copper],
    [northGlass,-24.17,-5.27,[[8.76,10.04],[23.81,30.15]],brickRed],
  ]){
    for(const [lo,hi] of grades) grid(glazingGroup,m,(u,s)=>get(lerp(l,r,u),lerp(lo,hi,s)),14,2,
      (u,s)=>[7*u,s]);
  }
  grid(glazingGroup,concrete,(u,s)=>eastGlass(lerp(-8.61,11.89,u),lerp(37.8,42.94,s)),14,4,(u,s)=>[6*u,s*2.5]);
  for(const [x,y,depth] of [[23.8,16.35,7.85],[20.35,25.75,8.4],[16.95,31.95,9.4]]){
    slab(glazingGroup,concrete,[[x-depth,-8.42],[x,-8.42],[x,11.61],[x-depth,11.61]],y-.36,y,deck);
    for(let i=0;i<14;i++){
      const z=lerp(-8.38,11.57,i/13);
      beam(glazingGroup,metal,v(x,y+.08,z),v(x,y+1.05,z),.041);
    }
    grid(glazingGroup,greyGlass,(u,s)=>v(x+.032,y+.11+.92*s,lerp(-8.38,11.57,u)),15,1);
    beam(glazingGroup,trim,v(x,y+1.062,-8.38),v(x,y+1.062,11.57),.044);
  }
  const deckW=[[-44.62,-8.3],[-33.69,-8.3],[-33.69,10.59],[-44.62,10.59]];
  slab(glazingGroup,concrete,deckW,24.52,24.93,deck);
  strip(glazingGroup,greyGlass,u=>v(-44.62,25.02,lerp(-8.23,10.50,u)),
    u=>v(-44.62,26.03,lerp(-8.23,10.50,u)),15);
  beam(glazingGroup,trim,v(-44.62,26.09,-8.23),v(-44.62,26.09,10.50),.042);

  const roofServices=group("palace_museum_screened_roof_plant",crown);
  function plantScreen(x,z,w,d,h){
    const base=yTop+.08;
    const outline=[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
    slab(roofServices,dark,outline,base,base+.36);
    for(let i=0;i<outline.length;i++){
      const [a,b]=outline[i],[c,e]=outline[(i+1)%outline.length],start=v(a,base,b),end=v(c,base,e);
      const length=start.distanceTo(end),count=Math.ceil(length/.63);
      for(let j=0;j<=count;j++){
        const p=start.clone().lerp(end,j/count);
        box(roofServices,metal,p.x,base+h/2,p.z,.117,h,.117);
      }
      for(let y=base+.35;y<base+h;y+=.226){
        beam(roofServices,bronze,start.clone().setY(y),end.clone().setY(y),.067,.071,cube);
      }
      beam(roofServices,dark,start.clone().setY(base+h),end.clone().setY(base+h),.158,.134,cube);
    }
    for(let i=0;i<Math.floor(w/3.4);i++){
      const a=x-w*.5+1.8+i*3.36;
      box(roofServices,roofFinish,a,base+.88,z,2.21,1.09,d*.52);
      box(roofServices,metal,a,base+1.44,z,2.27,.072,d*.54);
      for(let k=0;k<3;k++)box(fine,dark,a-.6+k*.6,base+1.483,z,.45,.071,d*.49);
    }
    for(let a=-w/2;a<w/2;a+=.78){
      beam(roofServices,metal,v(x+a,base+h-.14,z-d/2+.16),v(x+a,base+h-.14,z+d/2-.16),.065,.083,cube);
    }
  }
  plantScreen(-.7,-20.42,52.8,13.36,3.79);
  plantScreen(-.9,23.26,52.9,14.94,3.53);
  plantScreen(-27.93,1.69,9.45,27.8,3.13);
  for(const [cx,cz,w,d] of [[-13.55,1.72,9.1,14.8],[12.26,-28.16,11.9,2.25],[12.67,32.88,14.16,2.16]]){
    box(crown,trim,cx,yTop+.23,cz,w,.314,d);
    box(crown,glazing,cx,yTop+.404,cz,w-.33,.082,d-.29);
    for(let i=1;i<8;i++)box(crown,metal,cx-w/2+i*w/8,yTop+.46,cz,.071,.061,d);
  }

  const datum=-4.62;
  const plinth=[[-33.13,-28.68],[19.22,-28.68],[19.37,33.21],[-33.47,33.21]];
  slab(entry,concrete,plinth,datum,-.038,deck);
  slab(entry,deck,plinth,.001,.10,deck);
  const underhang=[[-32.67,-28.42],[18.0,-28.42],[18.0,32.74],[-32.67,32.74]];
  top(envelope,underside,underhang,4.33,5.9,[[[-21.2,-13.1],[17.75,-13.1],[17.75,13.4],[-21.2,13.4]]]);
  // Glazed café, bookshop and the lower gallery doors sit below the cantilever.
  function rectangularGlass(parent,xz,from,to,base,upper,c,opaque=false){
    const lo=(s,y)=>xz?v(c,y,s):v(s,y,c),n=Math.max(2,Math.round((to-from)/1.48));
    for(let i=0;i<n;i++){
      const a=lerp(from,to,i/n),b=lerp(from,to,(i+1)/n);
      grid(parent,opaque?warmGlass:glass,(u,s)=>lo(lerp(a+.034,b-.034,u),lerp(base+.07,upper-.07,s)),1,1);
      beam(parent,dark,lo(a,base),lo(a,upper),.064,.112,cube);
      if(i%5===0){
        const q=lo(a+.38,base+1.02);
        beam(parent,metal,q,q.clone().add(v(0,.26,0)),.027);
      }
    }
    for(const y of [base,.67*upper+.33*base,upper])beam(parent,dark,lo(from,y),lo(to,y),.071,.101,cube);
  }
  rectangularGlass(entry,true,-28.17,-13.96,.09,4.34,17.07,true);
  rectangularGlass(entry,true,15.63,32.68,.09,4.34,17.07,true);
  rectangularGlass(entry,false,-32.5,17.42,.13,4.35,32.5,true);
  rectangularGlass(entry,false,-32.34,17.42,.13,4.35,-28.65,true);
  rectangularGlass(entry,true,-28,32.60,-4.27,4.38,-32.87,true);
  const supports=[[-29.9,-25.4],[-12.55,-25.4],[4.56,-25.4],[14.92,-25.4],[-29.9,27.8],[-12.55,27.8],[4.42,27.8],[14.92,27.8]];
  for(const [x,z] of supports)box(entry,concrete,x,2.23,z,1.36,4.46,1.21);

  const entranceX=18.66,gateZ=.87,gateW=15.1;
  box(entry,brickRed,entranceX-.18,2.26,gateZ,.61,4.55,29.46);
  box(entry,ribRed,entranceX+.196,2.02,gateZ,.23,3.85,gateW+.35);
  for(let i=0;i<7;i++){
    const z=gateZ+gateW*((i+.5)/7-.5);
    box(entry,i%3?vermilion:brickRed,entranceX+.334,1.79,z,.176,3.42,gateW/7-.045);
    for(let y=.35;y<3.4;y+=.55)box(entry,ribRed,entranceX+.427,y,z,.014,.024,gateW/7-.075);
    if(i>0){
      put(entry,tube,goldLetter,v(entranceX+.438,1.271,z-.186),v(.073,.039,.073),0,v(1,0,0));
      put(entry,tube,goldLetter,v(entranceX+.446,1.27,z+.103),v(.072,.039,.072),0,v(1,0,0));
    }
  }
  box(entry,dark,entranceX+.438,3.57,gateZ,.084,.201,gateW+.24);
  for(let i=0;i<12;i++){
    const z=lerp(gateZ-gateW*.48,gateZ+gateW*.48,i/11);
    put(night,tube,light,v(entranceX+.467,3.59,z),v(.033,.031,.033),0,v(1,0,0));
  }
  const bladeRoof=[[17.92,-15.1],[22.63,-15.1],[22.71,16.9],[17.92,16.92]];
  slab(entry,brickRed,bladeRoof,4.04,4.41,brickRed);
  for(const z of [-10.67,-8.83,10.27,12.09]){
    const q=v(entranceX+3.43,0,z);
    beam(entry,metal,q,q.clone().setY(1.12),.083);
    put(entry,tube,trim,q.clone().setY(.068),v(.138,.09,.138));
  }
  function sign(parent,label,x,y,z,w,h,angle,style){
    const map=texture(1024,200,(g,W,H)=>{
      g.fillStyle="#d9b991";g.textAlign="center";g.textBaseline="middle";g.font=style;
      g.fillText(label,W/2,H/2,W*.97);
    },false);
    const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide}));
    m.position.set(x,y,z);m.rotation.y=angle;parent.add(m);
  }
  sign(entry,"香港故宮文化博物館",entranceX+.476,2.24,11.9,6.8,.52,Math.PI/2,
    "600 122px 'PingFang TC','Heiti TC',sans-serif");
  sign(entry,"HONG KONG PALACE MUSEUM",entranceX+.477,2.23,-10.24,7.16,.48,Math.PI/2,"600 88px Arial");

  function grainWall(p,xz,plane,from,to,height,y,spacing=.214){
    const dim=to-from,n=Math.ceil(dim/spacing);
    box(p,plaster,xz?plane:(from+to)*.5,y+height*.5,xz?(from+to)*.5:plane,
      xz?.35:dim,height,xz?dim:.31);
    for(let i=0;i<n;i++){
      const q=from+(i+.5)*dim/n;
      box(p,i%3===0?trim:concrete,xz?plane:q,y+height*.5,xz?q:plane,
        xz?.427:.054,height,xz?.054:.388);
    }
  }
  // Parallel rolls of curved beige-gold panels, interrupted by the dark
  // transverse catwalk and the real stair openings rather than painted ribs.
  function tileCeiling(parent,x1,x2,z1,z2,height,bands,pitch){
    const pos=[],uv=[],index=[],color=[];
    const n=Math.ceil((x2-x1)/pitch);
    for(let j=0;j<bands;j++){
      const za=lerp(z1,z2,j/bands),zb=lerp(z1,z2,(j+1)/bands),gap=(zb-za)*.071;
      for(let i=0;i<n;i++){
        const a=lerp(x1,x2,i/n)+.022,b=lerp(x1,x2,(i+1)/n)-.022;
        const start=pos.length/3,tint=.88+.087*rand()+.027*Math.cos(j*.58);
        for(let r=0;r<=1;r++)for(let k=0;k<5;k++){
          const x=r?b:a,z=lerp(za+gap,zb-gap,k/4),fold=(1-Math.sin(k/4*Math.PI))*.183;
          const y=height(x,z)+fold;
          pos.push(x,y,z);uv.push(x/2.77,z/1.4);
          const tone=tint*(.95+.055*Math.sin(Math.PI*k/4));
          color.push(tone,tone*.94,tone*.86);
          if(r&&k){const d=start+r*5+k;index.push(d-6,d-1,d,d-6,d,d-5);}
        }
      }
    }
    surface(parent,ceiling,pos,index,uv,color,"palace_individual_curved_ceiling_tiles");
    grid(parent,bronze,(u,s)=>{
      const x=lerp(x1,x2,u),z=lerp(z1,z2,s);return v(x,height(x,z)+.234,z);
    },43,13,(u,s,q)=>[q.x/5.6,q.z/3.8]);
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
    const lower=get(0,0,0),upper=get(1,0,rise);
    beam(parent,concrete,lower.clone().add(v(0,-.243,0)),upper.clone().add(v(0,-.243,0)),width+.32,.44,cube);
    for(let i=0;i<N;i++){
      const t=(i+.5)/N,stepRise=rise/N,a=get(t,0,(i+.5)*stepRise);
      box(parent,escalator?dark:deck,a.x,a.y,a.z,length/N+.031,stepRise+.036,width,-angle);
      const edge=get(t-.44/N,0,(i+1)*stepRise+.019);
      beam(fine,escalator?metal:charcoalPave,edge.clone().addScaledVector(cross,-width*.49),
        edge.clone().addScaledVector(cross,width*.49),.022,.063,cube);
      if(!escalator&&i%4===0){
        const b=get(t,.34,(i+1)*stepRise+.035);
        box(parent,dark,b.x,b.y,b.z,length/N*.7,.04,.72,-angle);
      }
    }
    for(const s of [-.5,.5]){
      const a=get(0,s,.14),b=get(1,s,rise+.15);
      const d=escalator?.83:1.01;
      if(escalator)strip(parent,greyGlass,u=>a.clone().lerp(b,u),u=>a.clone().lerp(b,u).add(v(0,d,0)),9);
      if(!escalator&&s<0){
        strip(parent,plaster,u=>a.clone().lerp(b,u).add(v(0,-.61,0)),
          u=>a.clone().lerp(b,u).add(v(0,.92,0)),24);
      }
      beam(parent,escalator?dark:metal,a.clone().add(v(0,d,0)),b.clone().add(v(0,d,0)),escalator?.077:.052);
      for(let i=0;i<=8;i++){
        const c=a.clone().lerp(b,i/8);
        beam(parent,metal,c,c.clone().add(v(0,d,0)),.032);
      }
    }
  }
  // Atrium A crosses the axis of the entrance plaza.
  const lowerOutline=[[-22.71,-13.4],[17.55,-13.4],[17.55,12.88],[-22.71,12.88]];
  slab(lower,paving,lowerOutline,.105,.131,brightPave);
  grainWall(lower,false,-13.11,-22.5,17.24,14.28,0);
  grainWall(lower,false,12.98,-22.5,17.24,10.98,0);
  grainWall(lower,true,-22.44,-13.16,12.93,18.25,0);
  const waveA=(x,z)=>10.59+6.84*(Math.cos(Math.PI*(x+22.0)/79.5)**2)+.098*(z-1.2)**2/11;
  tileCeiling(lower,-22.39,17.34,-12.92,12.56,waveA,42,.995);
  slab(lower,plaster,[[-11.4,-13.29],[-7.26,-13.29],[-7.26,12.91],[-11.4,12.91]],8.54,9.18,deck);
  rail(lower,u=>v(-7.26,0,lerp(-12.98,12.67,u)),9.18,1.03,18);
  for(let i=0;i<13;i++)box(lower,light,-10.32,8.495,lerp(-12.5,12.31,i/12),.35,.036,.17);
  for(const z of [7.4,9.85]){
    stair(lower,5.6,z,Math.PI,1.98,15.65,8.42,.132,48,true);
  }
  box(lower,plaster,-13.15,8.24,8.62,4.51,1.18,5.73);
  for(const x of [-17.4,-7.3,3.35]){
    box(lower,ribRed,x,2.42,-12.887,3.38,4.61,.28);
    sign(lower,x<0?"展廳一":"展廳一  Gallery 1",x,4.69,-12.72,3.4,.45,0,
      "600 88px 'PingFang TC','Heiti TC',sans-serif");
  }
  box(lower,whiteDesk(),7.7,.611,-7.4,4.01,1.202,1.12,.169);
  function whiteDesk(){return mat(0xe0dcce,.73,{map:baseMap});}

  // Atrium B sits on the south face, where the seats in the grand stair
  // connect the second and third floors.
  const floorB=12.36;
  const planB=[[-23.12,9.75],[-3.96,9.75],[-3.96,31.98],[-23.12,31.98]];
  slab(south,deck,planB,floorB-.52,floorB,deck);
  grainWall(south,true,-23.04,9.91,31.75,13.89,floorB);
  grainWall(south,true,-4.23,10.25,27.92,14.15,floorB);
  const waveB=(x,z)=>26.65-4.93*Math.cos(Math.PI*(z-10)/41)**2+.31*Math.cos((x+11)*.19);
  tileCeiling(south,-22.82,-4.36,10.62,31.81,waveB,29,.88);
  stair(south,-13.22,25.96,-Math.PI/2,8.23,12.25,6.44,floorB,37);
  slab(south,plaster,[[-18.44,9.4],[-8.07,9.4],[-8.07,13.82],[-18.44,13.82]],18.5,18.72,deck);
  rail(south,u=>v(lerp(-18.35,-8.21,u),0,9.72),18.72,1.04,9);
  box(south,ribRed,-22.74,20.92,20.21,.182,.46,14.88);
  for(let i=0;i<9;i++){
    box(south,light,-22.65,20.64,lerp(13.5,27.06,i/8),.082,.037,.19);
  }

  // Atrium C ends at the west viewing deck.
  const floorC=24.94;
  slab(west,deck,[[-35.95,-8.31],[-13.25,-8.31],[-13.25,10.61],[-35.95,10.61]],24.40,floorC,deck);
  grainWall(west,false,-8.42,-35.49,-13.48,11.63,floorC);
  grainWall(west,false,10.65,-35.49,-13.48,11.55,floorC);
  grainWall(west,true,-13.44,-8.51,10.67,10.87,floorC);
  const waveC=(x,z)=>35.02+2.76*Math.sin(Math.PI*(x+37.0)/37)+.078*(z-.53)**2/11;
  tileCeiling(west,-35.94,-13.44,-8.28,10.56,waveC,36,.79);
  box(west,ribRed,-23.43,32.49,10.47,19.96,.47,.31);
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

  const anchored=group("palace_museum_gallery_blocks",envelope);
  const rooms=[
    [[-31.91,-27.93],[-20.84,-27.93],[-20.84,-14.38],[-31.91,-14.38]],
    [[-19.87,-27.93],[15.42,-27.93],[15.42,-14.37],[-19.87,-14.37]],
    [[-31.92,14.08],[-23.48,14.08],[-23.48,31.96],[-31.92,31.96]],
    [[-3.14,14.08],[16.53,14.08],[16.53,31.89],[-3.14,31.89]]
  ];
  for(const room of rooms)slab(anchored,concrete,room,4.48,39.91);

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
  for(let i=0;i<10;i++){
    const z=-18.9+i*4.12;
    top(plaza,deck,[[33.24,z],[35.64,z],[35.64,z+.14],[33.24,z+.14]],-.021,5.11);
  }
  const glassCanopy=group("palace_museum_plaza_glass_walkway",plaza);
  const shelter=(x1,z1,x2,z2,width)=>{
    const diff=v(x2-x1,0,z2-z1),length=diff.length(),dx=diff.clone().normalize(),normal=v(-dx.z,0,dx.x);
    const at=(r,t,h)=>v(x1,h,z1).addScaledVector(dx,length*r).addScaledVector(normal,t*width);
    const N=Math.ceil(length/2.66);
    for(let i=0;i<N;i++){
      const from=i/N,to=(i+1)/N;
      grid(glassCanopy,greyGlass,(u,s)=>at(lerp(from+.001,to-.001,u),s-.5,3.87),1,1);
      beam(glassCanopy,metal,at(from,-.50,3.841),at(from,.50,3.841),.094,.074,cube);
      beam(glassCanopy,trim,at(from,-.50,3.851),at(to,-.50,3.851),.13,.076,cube);
      beam(glassCanopy,trim,at(from,.50,3.851),at(to,.50,3.851),.13,.076,cube);
      if(i%3===0){
        const top=at(from,-.44,3.842);
        beam(glassCanopy,metal,top,top.clone().setY(-.036),.11,.16,cube);
      }
    }
    beam(glassCanopy,dark,at(0,0,3.768),at(1,0,3.768),.093,.151,cube);
  };
  shelter(23.48,-28.82,76.32,-28.82,5.74);
  shelter(76.94,-28.09,76.94,25.75,5.10);
  const ticketBox=[[77.15,-2.32],[84.32,-2.26],[84.29,6.08],[77.09,6.03]];
  slab(plaza,brickRed,ticketBox,-.038,2.59,bronze);
  rectangularGlass(plaza,true,-1.96,5.70,.19,2.34,76.996,true);
  sign(plaza,"票務處  TICKETS",77.018,2.34,1.95,4.65,.38,-Math.PI/2,
    "600 82px 'PingFang TC',sans-serif");

  const waterMap=texture(512,256,(g,w,h)=>{
    g.fillStyle="#718d91";g.fillRect(0,0,w,h);
    for(let i=0;i<7000;i++){
      g.fillStyle=rand()>.46?"#9cc3c423":"#21373b22";
      g.fillRect(rand()*w,rand()*h,1+rand()*21,.3+rand()*1.08);
    }
  });
  const reflection=mat(0x779a9a,.27,{map:waterMap,bumpMap:waterMap,bumpScale:.028,metalness:.28});
  const darkStone=mat(0x505850,.83,{map:grayMap});
  const brook=[[24.6,-39.12],[76.91,-39.12],[77.77,-37.12],[23.98,-37.03]];
  slab(plaza,darkStone,brook,-.031,.124);
  top(plaza,reflection,[[24.81,-38.88],[76.70,-38.88],[77.39,-37.31],[24.36,-37.26]],.149,12.44);
  for(let k=0;k<19;k++){
    const x=lerp(25.6,76.02,k/18);
    box(night,light,x,.164,-37.33,1.22,.014,.027);
  }

  // The south edge curls down into the Art Park. Site geometry uses
  // the traced retaining-wall line and keeps the forecourt at its own datum.
  const ramp=way([[28.66,33.06],[43.96,36.63],[51.77,39.87],[54.13,44.63],[54.34,48.0],
    [51.64,52.35],[45.58,56.13],[31.96,63.97]]);
  const rampAt=(u,s)=>{
    const p=ramp.getPointAt(u),d=ramp.getTangentAt(u);
    return v(p.x-d.y*s,lerp(-.049,datum+.062,u**1.45),p.y+d.x*s);
  };
  grid(plaza,paving,(u,s)=>rampAt(u,lerp(-2.61,2.76,s)),46,8,
    (u,s,q)=>[q.x/6.3,q.z/6.3]);
  for(const s of [-2.61,2.73]){
    strip(plaza,concrete,u=>rampAt(u,s).setY(datum+.051),u=>rampAt(u,s).add(v(0,.214,0)),58,13);
    for(let i=0;i<37;i++){
      const a=rampAt(i/37,s).add(v(0,.21,0)),b=rampAt((i+1)/37,s).add(v(0,.21,0));
      beam(plaza,metal,a,a.clone().add(v(0,.846,0)),.044);
      beam(plaza,metal,a.clone().add(v(0,.846,0)),b.clone().add(v(0,.846,0)),.047);
    }
  }
  stair(plaza,33.0,59.05,2.04,4.50,8.36,2.79,datum+.047,17);
  const groundTrace=[[-76.30,-53.01],[-39.7,-53.1],[16,-46.7],[75.5,-45.8],[97,-33.8],
    [98.2,33.3],[93.7,55.8],[88.24,80.95],[82.17,93.78],[40.42,97.31],[-5.21,84.28],
    [-48.11,70.1],[-70.55,51.38],[-78.3,28.77],[-78.92,-26.1]];
  slab(grounds,concrete,groundTrace,datum-1.27,datum,lawn,31.9);
  const coastal=[[-80.87,-53.5],[-74.88,-54.0],[-73.91,29.2],[-67.04,51.78],[-46.1,69.60],
    [-45.84,77.01],[-57.73,67.66],[-72.32,54.85],[-79.71,31.84]];
  slab(grounds,deck,coastal,datum-.31,datum+.066,paving);
  const seaWall=way([[-81.17,-54.71],[-82.08,-29.03],[-81.4,2.3],[-80.34,29.61],
    [-72.55,51.33],[-58.85,65.14],[-45.75,75.7]]);
  for(let i=0;i<44;i++){
    const a=seaWall.getPointAt(i/44),b=seaWall.getPointAt((i+1)/44);
    const p=v(a.x,datum+.07,a.y),q=v(b.x,datum+.07,b.y);
    beam(grounds,metal,p,p.clone().add(v(0,.93,0)),.052);
    beam(grounds,metal,p.clone().add(v(0,.93,0)),q.clone().add(v(0,.93,0)),.041);
    beam(grounds,metal,p.clone().add(v(0,.47,0)),q.clone().add(v(0,.47,0)),.027);
    const direction=q.clone().sub(p).normalize(),out=v(-direction.z,0,direction.x).negate();
    for(let j=0;j<3;j++){
      const f=.21+rand()*.47,r=.48+rand()*.57;
      const rock=p.clone().lerp(q,f).setY(datum-.63-j*.24).addScaledVector(out,.64+j*.83);
      put(grounds,core,j%2?concrete:deck,rock,v(r,r*.55,r*.78),rand()*TAU);
    }
  }
  const southPath=way([[-74.9,33.9],[-58.7,44.1],[-40.9,52.24],[-21.8,57.33],[-3.5,59.46],
    [16.35,64.49],[31.54,80.74],[44.87,89.38],[65.46,90.11],[83.1,88.01]]);
  grid(grounds,paving,(u,s)=>{
    const a=southPath.getPointAt(u),d=southPath.getTangentAt(u),z=lerp(-1.65,1.70,s);
    return v(a.x-d.y*z,datum+.039,a.y+d.x*z);
  },83,7,(u,s,q)=>[q.x/6.32,q.z/6.32]);
  const terraced=group("palace_museum_art_park_lawn",grounds);
  function tree(parent,x,y,z,h){
    const a=v(x,y,z),b=v(x+.194,y+h*.68,z-.12);
    beam(parent,bark,a,b,h*.031);
    for(let j=0;j<10;j++){
      const angle=j*2.399963,r=h*(.10+.19*rand());
      const p=b.clone().add(v(Math.cos(angle)*r,h*(.083+.24*rand()),Math.sin(angle)*r));
      beam(parent,bark,a.clone().lerp(b,.74),p,h*.0123);
      for(let k=0;k<7;k++){
        const q=p.clone().add(v((rand()-.5)*h*.19,(rand()-.5)*h*.173,(rand()-.5)*h*.194));
        const s=h*(.073+.038*rand());
        put(parent,core,foliage[(k+j)%foliage.length],q,v(s*1.11,.77*s,s),rand()*TAU);
      }
    }
  }
  const gardenTrees=[[-66.7,-37.4,5.4],[-70.3,-22.3,5.27],[-70.77,-6.62,5.21],[-68.32,10.83,5.83],
    [-68.47,23.33,5.24],[-63.15,34.55,6.2],[-51.29,38.64,6.43],[-43.7,46.58,6.5],
    [-47.15,58.82,6.11],[-36.66,62.95,5.71],[-25.34,51.64,5.82],[-11.75,60.85,6.51],
    [-9.86,73.38,6.09],[-25.9,72.80,5.83],[7.63,69.77,6.03],[17.61,76.69,5.78],
    [28.74,87.15,5.23],[44.57,73.52,4.61],[71.03,74.97,4.68],[81.36,70.8,4.95]];
  for(const [x,z,hh] of gardenTrees) tree(terraced,x,datum+.055,z,hh);
  for(const [x,z,h] of [[26.45,-41.03,4.59],[36.54,-42.14,4.44],[45.65,-42.04,4.54],
    [54.94,-42.05,4.22],[66.84,-42.18,4.40],[79.97,-36.82,4.93],[82.11,-25.77,4.77]]){
    box(plaza,concrete,x,.080,z,1.47,.233,1.51);
    box(plaza,soil,x,.201,z,1.34,.054,1.40);
    tree(plaza,x,.242,z,h);
  }
  for(const [x,z] of [[15.60,-6.8],[15.44,9.47],[14.18,4.94]]){
    box(glazingGroup,concrete,x,32.06,z,1.33,.203,1.34);
    box(glazingGroup,soil,x,32.167,z,1.22,.064,1.17);
    tree(glazingGroup,x,32.17,z,2.03);
  }
  for(const [x,z] of [[-40.38,-4.27],[-40.76,5.43]]){
    box(glazingGroup,concrete,x,25.22,z,2.36,.54,1.89);
    box(glazingGroup,soil,x,25.493,z,2.13,.063,1.69);
    tree(glazingGroup,x,25.52,z,3.6);
  }
  // Low arcs of white seats on the sloped lawn beside Museum Drive.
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
  const harbour=[[-136.32,-70.66],[-81.23,-65.53],[-82.16,-23.02],[-81.02,21.84],[-75.86,49.47],
    [-59.21,69.84],[-43.04,78.43],[-93.06,129.92],[-144.41,114.81]];
  top(context,reflection,harbour,datum-1.31,17.51);
  const skyMap=texture(512,256,(g,w,h)=>{
    const paint=g.createLinearGradient(0,0,0,h);
    paint.addColorStop(0,"#94b8ca");paint.addColorStop(.60,"#b5cbcf");paint.addColorStop(.70,"#dbe5dd");
    paint.addColorStop(.735,"#9fb4af");paint.addColorStop(.77,"#8faeaf");paint.addColorStop(1,"#6b8c91");
    g.fillStyle=paint;g.fillRect(0,0,w,h);
    for(let i=0;i<20;i++){
      const x=rand()*w,y=h*(.34+rand()*.33);
      g.fillStyle="#eef2ee16";g.beginPath();g.ellipse(x,y,28+rand()*70,1.7+rand()*4.1,0,0,TAU);g.fill();
    }
  },false);
  const sky=new T.MeshBasicMaterial({map:skyMap,side:T.DoubleSide,toneMapped:false});
  grid(westHorizon,sky,(u,s)=>v(-122.5,lerp(-16.8,91.5,s),lerp(-83,83,u)),1,1);

  for(const [x,y,z,power] of [[6.1,8.79,0,243],[-13.78,11.19,.23,179],[-13.4,21.39,17.2,219],[-23.19,32.4,.8,222]]){
    const l=new T.PointLight(0xffead3,power,32,2);
    l.position.set(x,y,z);interiorLight.add(l);
  }
  const wash=(x,y,z,a,b,c,intensity,color=0xffd498)=>{
    const l=new T.SpotLight(color,intensity,81,.61,.94,2);
    l.position.set(x,y,z);l.target.position.set(a,b,c);night.add(l,l.target);
  };
  for(const z of [-24.04,-16.72,19.83,26.81]){
    wash(24.1,.10,z,28.65,27.46,z,4200);
  }
  wash(-25.18,-3.82,38.59,-33.5,23.14,32.63,4200);
  wash(7.25,-3.82,38.22,12.15,26.46,33.24,4570);
  wash(31.46,.38,.15,17.23,21.51,.92,2870,0xffb599);
  const under=new T.PointLight(0xffdcb1,545,23,2);
  under.position.set(21.25,3.53,.93);night.add(under);
  for(const {p,m,positions,indices,uv,colors} of surfaces.values())addMesh(p,m,positions,indices,uv,colors);
  for(const {p,m,g,items} of instances.values()){
    const batch=new T.InstancedMesh(g,m,items.length);
    items.forEach((matrix,i)=>batch.setMatrixAt(i,matrix));
    batch.computeBoundingBox();p.add(batch);
  }
  for(const cluster of [envelope,crown,entry,internal,plaza]){
    cluster.traverse(part=>{
      if(!part.isMesh||part.material.transparent) return;
      part.castShadow=part.parent!==fine;part.receiveShadow=true;
    });
  }
  root.userData.panelCount=panelCount;
  root.userData.detailViews={
    plaza:{target:[13.0,22.9,9.43],theta:1.06,phi:1.304,span:91,frameWidth:153},
    harbour:{target:[-15.3,18.73,19.43],theta:-1.13,phi:1.22,span:91,frameWidth:126},
    gate:{target:[18.25,3.97,1.03],theta:1.50,phi:1.625,distance:30.6,fieldOfView:54,
      mobile:{target:[18.56,4.15,.88],theta:1.56,distance:38.05,fieldOfView:60}},
    lobby:{target:[-8.1,7.8,.86],theta:1.475,phi:1.796,distance:24.5,fieldOfView:66,
      mobile:{target:[-8.6,7.8,1.17],theta:1.48,phi:1.786,distance:24.87,fieldOfView:67}},
    south:{target:[-13.04,18.5,17.66],theta:.119,phi:1.856,distance:12.22,fieldOfView:67,
      mobile:{target:[-13.35,18.91,18.06],theta:.10,phi:1.905,distance:12.23,fieldOfView:68}},
    west:{target:[-30.3,30.1,1.45],theta:1.51,phi:1.77,distance:15.1,fieldOfView:63},
    roof:{target:[-3.71,29.5,2.35],theta:1.05,phi:.55,span:93,frameWidth:130},
    night:{target:[13.0,21.85,10.9],theta:1.06,phi:1.261,span:91,frameWidth:153,exposure:1.27,
      lightScale:[.28,.14,.20]}
  };
  root.userData.setPreviewView=view=>{
    context.visible=["plaza","harbour","night","west"].includes(view);
    westHorizon.visible=view==="west";
    fine.visible=view!=="map";
    night.visible=view==="night";
    interiorLight.visible=["lobby","south","west","gate","night"].includes(view);
  };
  root.userData.setPreviewView("map");
  return root;
};
