/* K11 MUSEA, Victoria Dockside. Metres from the OSM podium centroid;
 * +X follows the harbour elevation, +Z faces the harbour. KPF / RLP plans
 * and as-built photographs inform the stepped façades and openings.
 */
window.buildK11Musea=function buildK11Musea(detail){
  const T=window.THREE;
  const root=new T.Group();
  const group=(name,p=root)=>{
    const result=new T.Group();
    result.name=name;
    p.add(result);
    return result;
  };
  const finish=window.makeHKFinishes(root,detail),{far,atlas}=finish;
  const connected=far||atlas||detail==="district";
  root.userData.toLocal=finish.toLocal;
  const architecture=group("k11_musea_podium");
  const envelope=group("k11_envelope",architecture);
  const entries=group("k11_retail_and_entrances",architecture);
  const portal=group("k11_harbour_portal",architecture);
  const gardens=group("k11_roof_gardens",architecture);
  const promenade=group("k11_promenade");
  const publicSpace=group("k11_public_space",promenade);
  const water=group("k11_water_preview");
  const artHouse=group("k11_arthouse_preview");
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const mat=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.72,...options});
  const unit=new T.BoxGeometry(1,1,1);
  const plane=new T.PlaneGeometry(1,1);
  const cylinder=new T.CylinderGeometry(1,1,1,9);
  const trunk=new T.CylinderGeometry(.71,1,1,8);
  const twig=new T.IcosahedronGeometry(1,0);
  const dummy=new T.Object3D();
  const batches=new Map();
  const north=v(0,1,0);
  function inst(p,g,m,x,y,z,w,h,d,angle=0,rotation=null){
    const key=p.id+"/"+g.id+"/"+m.id;
    if(!batches.has(key)) batches.set(key,{p,g,m,items:[]});
    dummy.position.set(x,y,z);
    dummy.scale.set(w,h,d);
    dummy.rotation.set(0,angle,0);
    if(rotation) dummy.quaternion.copy(rotation);
    dummy.updateMatrix();
    batches.get(key).items.push(dummy.matrix.clone());
  }
  const box=(p,m,x,y,z,w,h,d,angle=0)=>inst(p,unit,m,x,y,z,w,h,d,angle);
  const round=(p,m,x,y,z,r,h)=>inst(p,cylinder,m,x,y,z,r,h,r);
  const panel=(p,m,x,y,z,w,h,angle=0)=>inst(p,plane,m,x,y,z,w,h,1,angle);
  function beam(p,m,a,b,w,d=w,geometry=unit){
    const direction=b.clone().sub(a);
    const q=new T.Quaternion().setFromUnitVectors(north,direction.clone().normalize());
    const center=a.clone().addScaledVector(direction,.5);
    inst(p,geometry,m,center.x,center.y,center.z,w,direction.length(),d,0,q);
  }
  function mesh(p,g,m){
    const result=new T.Mesh(g,m);
    p.add(result);
    return result;
  }
  function random(seed){
    return ()=>{
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      return seed/4294967296;
    };
  }
  function texture(w,h,paint){
    const c=document.createElement("canvas");
    c.width=w;c.height=h;
    paint(c.getContext("2d"),w,h);
    const map=new T.CanvasTexture(c);
    map.colorSpace=T.SRGBColorSpace;
    map.wrapS=map.wrapT=T.RepeatWrapping;
    map.anisotropy=8;
    return map;
  }
  // Warm Moleanos limestone with the small calcite inclusions and fine
  // sediment visible in the supplier's close photographs of the podium.
  const stoneMap=texture(512,512,(ctx,w,h)=>{
    const rand=random(131);
    const slab=ctx.createLinearGradient(0,0,w,h);
    slab.addColorStop(0,"#e2d4bd");slab.addColorStop(.41,"#e7d8c2");slab.addColorStop(1,"#d8c8b0");
    ctx.fillStyle=slab;ctx.fillRect(0,0,w,h);
    for(let i=0;i<17000;i++){
      ctx.fillStyle=i%3===0?"#87725d45":"#fff2d837";
      ctx.fillRect(rand()*w,rand()*h,.46+rand()*1.37,.50+rand()*1.08);
    }
    for(let i=0;i<235;i++){
      const x=rand()*w,y=rand()*h,size=.52+rand()*2.69;
      ctx.fillStyle=i%2?"#97795b4d":"#fbedd268";
      ctx.beginPath();ctx.ellipse(x,y,size*1.8,size*.43,rand()*.77,0,Math.PI*2);ctx.fill();
      ctx.fillStyle="#aa92762f";ctx.fillRect(x+size*.25,y+.42,size,1);
    }
    for(let i=0;i<29;i++){
      const x=rand()*w,y=rand()*h,width=18+rand()*83;
      ctx.strokeStyle=i%2?"#90775d24":"#fcf7e65e";ctx.lineWidth=.55+rand()*.78;
      ctx.beginPath();ctx.moveTo(x,y);
      ctx.bezierCurveTo(x+width*.39,y+rand()*4,x+width*.69,y-1-rand()*6,x+width,y+rand()*3);
      ctx.stroke();
    }
  });
  const dark=mat(0x39302a);
  const coping=mat(0xf1dfc4,{map:stoneMap,bumpMap:stoneMap,bumpScale:.014});
  const stone=mat(0xe1cbb0,{map:stoneMap,bumpMap:stoneMap,bumpScale:.026});
  const flush=mat(0xc9b194,{map:stoneMap,bumpMap:stoneMap,bumpScale:.024});
  const striation=mat(0x8c775e);
  const stoneJoint=mat(0x827466);
  const deck=mat(0x99877b);
  const warmMetal=mat(0x6d5b4a,{metalness:.36,roughness:.46});
  const brightMetal=mat(0xab8c63,{metalness:.34,roughness:.39});
  const glassFrame=mat(0x3f4240,{metalness:.32,roughness:.36});
  const pin=mat(0x5a5851,{metalness:.22,roughness:.45});
  const gasket=mat(0x343c39,{roughness:.85});
  const lit=mat(0xe8bf80,{emissive:0xffae56,emissiveIntensity:.35});
  const tinyLamp=new T.MeshBasicMaterial({color:0xeec48b});
  const soil=mat(0x5f6644);
  const paving=texture(768,768,(ctx,w,h)=>{
    const rand=random(177);
    ctx.fillStyle="#75716a";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=18) for(let x=-36;x<w;x+=36){
      const xx=x+(y/18%3)*12;
      const c=157+Math.floor(rand()*27);
      const shade=ctx.createLinearGradient(xx,y,xx+36,y+18);
      shade.addColorStop(0,`rgb(${c+6},${c+3},${c-4})`);
      shade.addColorStop(.26,`rgb(${c},${c-3},${c-8})`);
      shade.addColorStop(1,`rgb(${c-6},${c-9},${c-15})`);
      ctx.fillStyle=shade;ctx.fillRect(xx,y,35.2,17.25);
      ctx.fillStyle="#dbd4bd75";ctx.fillRect(xx+.6,y+.4,34,.60);
      for(let i=0;i<39;i++){
        ctx.fillStyle=rand()>.5?"#eee2c35d":"#4b484147";
        ctx.fillRect(xx+rand()*35,y+rand()*17,.37+rand()*.66,.21+rand()*.62);
      }
    }
  });
  const paver=mat(0xb7aea0,{map:paving,bumpMap:paving,bumpScale:.016});
  const road=mat(0x565753);
  const turfMap=texture(256,256,(ctx,w,h)=>{
    const rand=random(218);
    for(let y=0;y<h;y+=4) for(let x=0;x<w;x+=4){
      const u=x/w*2*Math.PI,v=y/h*2*Math.PI;
      const shade=Math.round(12*Math.sin(u+Math.cos(v))*Math.cos(3*v)+6*Math.sin(3*u-2*v));
      const mowing=(Math.floor(x/16)%2)*7;
      ctx.fillStyle=`rgb(${86+shade+mowing},${115+shade+mowing},${57+shade})`;
      ctx.fillRect(x,y,4,4);
    }
    for(let i=0;i<9200;i++){
      ctx.fillStyle=["#b9c17050","#587a3770","#31492455","#9baa6089"][i%4];
      const x=rand()*w,y=rand()*h;
      ctx.fillRect(x,y,.46+rand()*1.39,.54+rand()*2.5);
    }
  });
  const turf=mat(0xa6ae79,{map:turfMap,bumpMap:turfMap,bumpScale:.012});
  const foliage=[0x2b412b,0x3d522f,0x4c6538,0x58743b,0x6f8147,0x81974a,0x4b6236].map(c=>mat(c));
  const foliageTrim=mat(0x293524);
  const wallMap=texture(512,512,(ctx,w,h)=>{
    const rng=random(6775);
    const patch=(x,y)=>Math.sin(x/46+y/81+.33*Math.sin(y/27))+.75*Math.cos(x/87+y/38);
    for(let y=0;y<h;y+=4) for(let x=0;x<w;x+=4){
      const p=45+Math.round(patch(x,y)*12+rng()*5);
      ctx.fillStyle=`rgb(${Math.round(p*.79)},${p+14},${Math.round(p*.53)})`;
      ctx.fillRect(x,y,4,4);
    }
    for(let i=0;i<6400;i++){
      const x=rng()*w,y=rng()*h,size=.9+rng()*3.55;
      const stripe=patch(x,y);
      const tone=72+Math.floor(rng()*54+stripe*26);
      const angle=Math.atan2(y-h*.4,x-w*.4)+rng()*2.1;
      ctx.fillStyle=`rgb(${Math.round(tone*.82)},${tone+17},${Math.round(tone*.54)})`;
      ctx.beginPath();ctx.ellipse(x,y,size*.69,size*1.38,angle,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle=i%3===1?"#adc98b3f":"#121a0f40";ctx.lineWidth=.41;
      ctx.beginPath();ctx.moveTo(x-.9*Math.sin(angle),y+.9*Math.cos(angle));
      ctx.lineTo(x+.9*Math.sin(angle),y-.9*Math.cos(angle));ctx.stroke();
    }
  });
  const wallLeaf=mat(0xa4ac79,{map:wallMap,bumpMap:wallMap,bumpScale:.08});
  const bark=mat(0x706658);
  const palmBarkMap=texture(128,384,(ctx,w,h)=>{
    const rng=random(194);
    const bark=ctx.createLinearGradient(0,0,w,0);
    bark.addColorStop(0,"#826f60");bark.addColorStop(.26,"#b4a08a");
    bark.addColorStop(.64,"#a48f7a");bark.addColorStop(1,"#826f60");
    ctx.fillStyle=bark;ctx.fillRect(0,0,w,h);
    for(let y=10;y<h;y+=9.3+rng()*6.4){
      ctx.strokeStyle="#584e437e";ctx.lineWidth=.84;
      ctx.beginPath();ctx.moveTo(0,y);ctx.quadraticCurveTo(w*.49,y+3,w,y);ctx.stroke();
      ctx.strokeStyle="#d1b59768";ctx.lineWidth=.76;
      ctx.beginPath();ctx.moveTo(0,y+1.15);ctx.quadraticCurveTo(w*.49,y+4,w,y+1.15);ctx.stroke();
    }
    for(let i=0;i<470;i++){
      ctx.fillStyle=i%3===0?"#ecdbbf55":"#68574644";
      ctx.fillRect(rng()*w,rng()*h,.30+rng()*.73,.64+rng()*4.4);
    }
  });
  const palmBark=mat(0x9e907c,{map:palmBarkMap,bumpMap:palmBarkMap,bumpScale:.018});
  const transparentGlass=mat(0x8aabab,{metalness:.14,roughness:.27,transparent:true,opacity:.34,depthWrite:false,side:T.DoubleSide});
  const glassMap=texture(768,384,(ctx,w,h)=>{
    const shade=ctx.createLinearGradient(0,0,0,h);
    shade.addColorStop(0,"#a7bac0");shade.addColorStop(.32,"#6f8e99");
    shade.addColorStop(.65,"#4e6468");shade.addColorStop(1,"#b6b2a0");
    ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
    const rand=random(1927);
    for(let i=0;i<24;i++){
      const x=(i+.16)*w/24,y=142+rand()*103;
      ctx.fillStyle=rand()>.5?"#c2d0c527":"#2f454f42";
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+15+rand()*16,y-16);
      ctx.lineTo(x+27,h);ctx.lineTo(x-6,h);ctx.fill();
      ctx.fillStyle="#d5dbcf52";ctx.fillRect(x+.6,y+5,.72,h-y);
    }
    const glare=ctx.createLinearGradient(0,0,w,h*.9);
    glare.addColorStop(0,"#dde6dd10");glare.addColorStop(.46,"#d4ebb130");
    glare.addColorStop(.50,"#e2e6e043");glare.addColorStop(.545,"#d5ebe018");glare.addColorStop(1,"#9da39a11");
    ctx.fillStyle=glare;ctx.fillRect(0,0,w,h);
  });
  const glazing=mat(0xaabfc6,{map:glassMap,metalness:.13,roughness:.26,emissive:0x748e94,emissiveIntensity:.08});
  const deeperGlass=mat(0x8eaaa6,{map:glassMap,metalness:.12,roughness:.34,emissive:0x667877,emissiveIntensity:.06});
  const amberGlass=mat(0xb28f6f,{map:glassMap,metalness:.1,roughness:.34,emissive:0xffb67a,emissiveIntensity:.07});
  const storefronts=mat(0x778889,{map:glassMap,metalness:.13,roughness:.3,emissive:0x687372,emissiveIntensity:.08});
  const signBacking=mat(0x345245,{metalness:.24,roughness:.33});
  for(const [name,m,amount] of [["glazing",glazing,.49],["deep",deeperGlass,.42],["foyer",amberGlass,.24],["shops",storefronts,.48],["clear",transparentGlass,.38]])
    finish.glass(name,m,amount,135);
  finish.masonry(stone,1.78,.78,2);
  finish.masonry(coping,1.78,.63,2);
  finish.masonry(paver,1.26,.63,1);
  const bronze=mat(0x956a43,{roughness:.33,metalness:.38});
  const cream=mat(0xffdda0,{emissive:0xffb35b,emissiveIntensity:.68});
  const shade=mat(0x233531);
  const detailSeed=random(8442);
  const ivy=finish.spray(21,atlas?11:23),ivyMat=[0x638234,0x8d9b50,0x395f35,0x92a74e].map(color=>mat(color,{side:T.DoubleSide,vertexColors:true}));


  // Contour rings use quadratic returns at the corners, keeping the surveyed
  // outline while capturing the stone fascia's visibly soft bends.
  function contour(points,radius=3){
    const path=[];
    points.forEach((center,i)=>{
      const prev=points.at(i-1);
      const next=points[(i+1)%points.length];
      const a=Math.min(.35,radius/Math.hypot(prev[0]-center[0],prev[1]-center[1]));
      const b=Math.min(.35,radius/Math.hypot(next[0]-center[0],next[1]-center[1]));
      const start=center.map((x,k)=>x+(prev[k]-x)*a);
      const end=center.map((x,k)=>x+(next[k]-x)*b);
      for(let n=0;n<=4;n++){
        const t=n/4;
        path.push(center.map((x,k)=>(1-t)**2*start[k]+2*t*(1-t)*x+t*t*end[k]));
      }
    });
    return path;
  }
  function area(points){
    return points.reduce((sum,[x,z],i)=>{
      const [px,pz]=points.at(i-1);
      return sum+px*z-x*pz;
    },0);
  }
  function shrink(points,x,z,dx,dz){
    const [minX,maxX,minZ,maxZ]=points.reduce(([a,b,c,d],[px,pz])=>
      [Math.min(a,px),Math.max(b,px),Math.min(c,pz),Math.max(d,pz)],
    [Infinity,-Infinity,Infinity,-Infinity]);
    return points.map(([px,pz])=>[px+(x-px)*dx/(maxX-minX),pz+(z-pz)*dz/(maxZ-minZ)]);
  }
  function edges(points,visit){
    const winding=area(points)>0?1:-1;
    points.forEach(([x,z],i)=>{
      const [xx,zz]=points[(i+1)%points.length];
      const l=Math.hypot(xx-x,zz-z);
      if(l>.02) visit({x,z,xx,zz,l,ux:(xx-x)/l,uz:(zz-z)/l,nx:winding*(zz-z)/l,nz:winding*(x-xx)/l});
    });
  }
  function volume(p,m,points,bottom,top,openings=[],capMaterial=null){
    if(area(points)>0) points=points.slice().reverse();
    const holes=openings.map(path=>area(path)<0?path.slice().reverse():path);
    const pos=[],uv=[],idx=[];
    function vert(x,y,z,u,vv){pos.push(x,y,z);uv.push(u,vv);}
    const shapes=points.map(([x,z])=>new T.Vector2(x,z));
    const cutouts=holes.map(path=>path.map(([x,z])=>new T.Vector2(x,z)));
    const cap=T.ShapeUtils.triangulateShape(shapes,cutouts);
    const all=[...points,...holes.flat()];
    for(const [x,z] of all) vert(x,top,z,x/15,z/15);
    cap.forEach(([a,b,c])=>{
      const [ax,az]=all[a],[bx,bz]=all[b],[cx,cz]=all[c];
      if((bz-az)*(cx-ax)-(bx-ax)*(cz-az)>0) idx.push(a,b,c);
      else idx.push(a,c,b);
    });
    const capCount=idx.length;
    for(const outline of [points,...holes]){
      let metre=0;
      const glass=m===glazing||m===deeperGlass||m===amberGlass;
      edges(outline,({x,z,xx,zz,l})=>{
        const i=pos.length/3,tw=glass?11.8:10,th=glass?1:(top-bottom)/6;
        vert(x,bottom,z,metre/tw,0);vert(xx,bottom,zz,(metre+l)/tw,0);
        vert(xx,top,zz,(metre+l)/tw,th);vert(x,top,z,metre/tw,th);
        idx.push(i,i+1,i+2,i,i+2,i+3);
        metre+=l;
      });
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);g.computeVertexNormals();
    if(capMaterial){
      g.addGroup(0,capCount,0);
      g.addGroup(capCount,idx.length-capCount,1);
    }
    return mesh(p,g,capMaterial?[capMaterial,m]:m);
  }
  function face(p,m,points,bottom,top){
    edges(points,e=>{
      const angle=Math.atan2(-e.uz,e.ux);
      box(p,m,(e.x+e.xx)/2,(bottom+top)/2,(e.z+e.zz)/2,e.l+.035,top-bottom,.055,angle);
    });
  }
  function grid(p,points,bottom,top,step=1.36,depth=.06){
    edges(points,e=>{
      const n=Math.max(1,Math.round(e.l/step));
      const height=top-bottom;
      for(let j=0;j<n;j++){
        const k=(j+.5)/n;
        const x=e.x+e.ux*e.l*k+e.nx*depth,z=e.z+e.uz*e.l*k+e.nz*depth;
        const angle=Math.atan2(e.nx,e.nz);
        box(p,gasket,x,(bottom+top)/2,z,.112,height,.056,angle);
        box(p,glassFrame,x+e.nx*.031,(bottom+top)/2,z+e.nz*.031,.064,height,.086,angle);
        if(j%4===0){
          box(p,brightMetal,x+e.nx*.07,(bottom+top)/2,z+e.nz*.07,.021,height-.072,.027,angle);
        }
      }
    });
  }
  const fasciaMeshes=new Map();
  function band(p,m,outline,a,b){
    const key=p.id+"/"+m.id;
    if(!fasciaMeshes.has(key)) fasciaMeshes.set(key,{p,m,pos:[],uv:[],idx:[]});
    const batch=fasciaMeshes.get(key);
    const winding=area(outline)>0?1:-1;
    const normals=[];
    edges(outline,e=>normals.push(e));
    if(normals.length!==outline.length) return;
    let along=0;
    function offset(i,[y,d],u){
      const e=normals[i],prior=normals.at(i-1);
      const divisor=1+e.nx*prior.nx+e.nz*prior.nz;
      const normalX=(prior.nx+e.nx)/divisor,normalZ=(prior.nz+e.nz)/divisor;
      batch.pos.push(e.x+normalX*d,y,e.z+normalZ*d);
      batch.uv.push(u/3.4,(y+d*.49)/1.28);
    }
    normals.forEach(({l},i)=>{
      const j=(i+1)%outline.length;
      const at=batch.pos.length/3;
      offset(i,a,along);offset(j,a,along+l);offset(j,b,along+l);offset(i,b,along);
      if(winding<0) batch.idx.push(at,at+1,at+2,at,at+2,at+3);
      else batch.idx.push(at,at+2,at+1,at,at+3,at+2);
      along+=l;
    });
  }
  function cladding(p,outline,base,thickness){
    const skirt=[[dark,-.09,.017],[warmMetal,.019,.024],[coping,.061,.14],[stone,.09,.19],
      [stone,.545,.19],[striation,.555,.157],[flush,.594,.157],[flush,.725,.157],
      [stone,.734,.15],[stone,.956,.15],[coping,.994,.095],[coping,1.0,.018]];
    for(let i=1;i<skirt.length;i++){
      const [,y0,d0]=skirt[i-1],[m,y1,d1]=skirt[i];
      band(p,m,outline,[base+y0*thickness,d0],[base+y1*thickness,d1]);
    }
    let phase=.37;
    edges(outline,e=>{
      const angle=Math.atan2(e.nx,e.nz);
      for(let s=phase;s<e.l;s+=1.78){
        const x=e.x+e.ux*s,z=e.z+e.uz*s;
        box(p,stoneJoint,x+e.nx*.195,base+thickness*.326,z+e.nz*.195,.012,thickness*.465,.011,angle);
        box(p,stoneJoint,x+e.nx*.158,base+thickness*.841,z+e.nz*.158,.010,thickness*.22,.010,angle);
      }
      phase=(phase-e.l)%1.78;
      if(phase<0) phase+=1.78;
    });
  }
  const leaves=random(1792);
  const canopyLeaf=mat(0xffffff,{side:T.DoubleSide,vertexColors:true,roughness:.68});
  const leafDetailGroups=new Map();
  function sprays(kind){
    const rng=random(61+kind),positions=[],colors=[];
    const bases=[0x4e6235,0x798550,0x596e40].map(color=>new T.Color(color));
    function blade(a,b,width,brightness){
      const middle=a.clone().lerp(b,.48);
      const across=v(a.z-b.z,.071*(rng()-.5),b.x-a.x).normalize().multiplyScalar(width);
      const ridge=middle.clone().add(v(0,width*.19,0));
      const left=middle.clone().add(across),right=middle.clone().sub(across);
      for(const [k,point] of [a,left,ridge,left,b,ridge,b,right,ridge,right,a,ridge].entries()){
        positions.push(point.x,point.y,point.z);
        const color=bases[kind].clone().multiplyScalar(brightness*(k%3===2?1.11:1));
        colors.push(color.r,color.g,color.b);
      }
    }
    if(kind===1){
      // Narrow grasses arc from a common crown, with a distinct thin blade.
      for(let i=0;i<6;i++){
        const a=i*2.399,z=Math.sin(a),x=Math.cos(a);
        blade(v(x*.08,-.48,z*.08),v(x*(.39+rng()*.43),.24+rng()*.76,z*(.38+rng()*.34)),.039+rng()*.038,.75+rng()*.45);
      }
    } else {
      for(let i=0;i<6;i++){
        const a=i*2.399,z=Math.sin(a),x=Math.cos(a);
        const start=.08+rng()*.29,end=start+.31+rng()*.41,up=-.25+rng()*.65;
        blade(v(x*start,up-.22,z*start),v(x*end,up-.36+rng()*.54,z*end),
          kind===0?.12+rng()*.10:.052+rng()*.089,.67+rng()*.55);
      }
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.Float32BufferAttribute(positions,3));
    geometry.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    geometry.computeVertexNormals();
    return geometry;
  }
  const species=[0,1,2].map(sprays);
  function sprig(p,x,y,z,w,h,d,variant,rotation=0){
    if(far)return;
    if(!leafDetailGroups.has(p)) leafDetailGroups.set(p,group("k11_studio_leaf_detail",p));
    inst(leafDetailGroups.get(p),species[variant],canopyLeaf,x,y,z,w,h,d,rotation);
  }
  function planting(p,x,y,z,w,h,d){
    const i=Math.floor(leaves()*foliage.length),angle=leaves()*6.283;
    if(p!==envelope||i%3!==2){
      inst(p,twig,foliage[i],x,y-h*.155,z,w*.63,h*.51,d*.701,angle);
    }
    sprig(p,x,y+h*.17,z,w*1.26,h*1.05,d*1.29,i%2===1?1:0,angle);
  }
  function hedge(p,points,y,density,mask=()=>true,continuous=false){
    let nextPlant=0;
    edges(points,e=>{
      let k=nextPlant;
      for(;k<e.l;k+=density){
        const f=k/e.l;
        const x=T.MathUtils.lerp(e.x,e.xx,f),z=T.MathUtils.lerp(e.z,e.zz,f);
        if(!mask(x,z,e)) continue;
        const d=.02+leaves()*.39;
        if(!far){
          const drape=.24+.2*Math.sin(x*.56+z*.4)+.29*detailSeed();
          const a=Math.atan2(e.nx,e.nz);
          inst(p,ivy,ivyMat[Math.floor(detailSeed()*4)],x+e.nx*.41,y+.055,z+e.nz*.41,.48,.39,.41,a);
          if(drape>.21)inst(p,ivy,ivyMat[Math.floor(detailSeed()*4)],x+e.nx*.51,y-.07-drape*.58,z+e.nz*.51,.253,drape,.26,a);
        }
        planting(p,x+e.nx*d,y-.15+leaves()*.29,z+e.nz*d,.24+leaves()*.39,.21+leaves()*.46,.20+leaves()*.33);
        if((Math.floor(k/density)%7===3)&&e.l>4){
          sprig(p,x+e.nx*(d+.17),y-.13,z+e.nz*(d+.17),.36,.48,.32,2,Math.atan2(e.nx,e.nz));
        }
      }
      if(continuous) nextPlant=k-e.l;
    });
  }
  function edgeRail(p,points,base,mask=()=>true){
    edges(points,e=>{
      if(!mask((e.x+e.xx)/2,(e.z+e.zz)/2,e)) return;
      const angle=Math.atan2(-e.uz,e.ux);
      const x=(e.x+e.xx)/2,z=(e.z+e.zz)/2;
      box(p,warmMetal,x,base+1.08,z,e.l+.06,.052,.085,angle);
      box(p,brightMetal,x,base+1.108,z,e.l+.061,.009,.052,angle);
      box(p,transparentGlass,x,base+.565,z,e.l-.035,.939,.021,angle);
      box(p,glassFrame,x,base+.082,z,e.l+.04,.058,.122,angle);
      for(let k=.14;k<e.l;k+=1.74){
        box(p,glassFrame,e.x+e.ux*k,base+.55,e.z+e.uz*k,.043,1.08,.046,angle);
        box(p,brightMetal,e.x+e.ux*k,base+.115,e.z+e.uz*k,.112,.077,.091,angle);
      }
    });
  }
  function level(p,outline,y,height,fascia,centre,planted,glazingMaterial=glazing){
    const ring=contour(outline,3.9);
    const [x,z]=centre;
    const inset=contour(shrink(outline,x,z,2.3,2.35),3.4);
    const glassBottom=y+fascia;
    volume(p,deck,ring,y-.45,glassBottom);
    cladding(p,ring,y,fascia);
    volume(p,glazingMaterial,inset,glassBottom,glassBottom+height-fascia,[],paver);
    grid(p,inset,glassBottom,glassBottom+height-fascia);
    band(p,glassFrame,inset,[glassBottom+.194,.045],[glassBottom+.266,.045]);
    band(p,brightMetal,inset,[glassBottom+height-fascia-.272,.062],[glassBottom+height-fascia-.227,.063]);
    if(planted){
      hedge(p,ring,glassBottom+.13,.56,planted);
      face(p,foliageTrim,ring,glassBottom+.045,glassBottom+.17);
    }
    return ring;
  }
  function palmFrond(age){
    const rand=random(age?1779:1768),positions=[],colors=[];
    const palette=(age?[0x657d3e,0x7e914f,0x4a642f]:[0x557343,0x6f8c54,0x3e6638]).map(c=>new T.Color(c));
    const stem=new T.Color(age?0x858659:0x829356);
    const spine=t=>v(.046*Math.sin(t*3.88),.332*Math.sin(t*Math.PI*.91)-t*t*.29,t);
    function tri(a,b,c,base,tone=1){
      for(const [i,p] of [a,b,c].entries()){
        positions.push(p.x,p.y,p.z);
        colors.push(base.r*tone,base.g*tone,base.b*tone*(i===2?1.09:.95));
      }
    }
    for(let i=0;i<18;i++){
      const t=i/18,a=spine(t),b=spine((i+1)/18),r=.012*(1-t*.77);
      const e=v(r,.002,0);
      tri(a.clone().sub(e),a.clone().add(e),b.clone().add(e),stem);
      tri(a.clone().sub(e),b.clone().add(e),b.clone().sub(e),stem,.85);
    }
    for(let i=0;i<12;i++) for(const side of [-1,1]){
      const t=.12+i*.067+(side>0?.012:0);
      const a=spine(t);
      const span=(.039+.22*Math.sin(t*Math.PI)**.76)*(1+rand()*.14);
      const b=a.clone().add(v(side*span,-span*(.42+t*.58),.057+t*.052));
      const ridge=a.clone().lerp(b,.42).add(v(0,span*.083,-.012));
      const width=(.008+.017*Math.sin(t*Math.PI))*(.81+rand()*.31);
      const left=ridge.clone().add(v(-side*.005,-.009,-width));
      const right=ridge.clone().add(v(side*.006,-.005,width));
      const c=palette[(i+Math.round(rand()*2))%palette.length];
      tri(a,left,ridge,c,.86);tri(left,b,ridge,c,.95);
      tri(b,right,ridge,c,1.09);tri(right,a,ridge,c,1.08);
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.Float32BufferAttribute(positions,3));
    geometry.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    geometry.computeVertexNormals();
    return geometry;
  }
  const fronds=[palmFrond(0),palmFrond(1)];
  function tree(p,x,y,z,h,seed,kind="broadleaf",spread=1){
    const rand=random(seed);
    if(kind==="palm"){
      const mid=v(x+.12,y+h*.57,z-.15),tip=v(x+.43,y+h,z-.24);
      beam(p,palmBark,v(x,y,z),mid,.14,.145,trunk);
      beam(p,palmBark,mid,tip,.117,.119,trunk);
      inst(p,twig,foliage[2],tip.x,tip.y-.049,tip.z,.178,.24,.183);
      for(let k=0;k<10;k++){
        const age=k%4===0?1:0;
        const spread=h*(k<6?.27+rand()*.14:.167+rand()*.048);
        const angle=seed*.088+k*2.399+(rand()-.5)*.22;
        const rotation=new T.Quaternion().setFromEuler(new T.Euler((k<6?.20:.55)+rand()*.15,angle,0,"YXZ"));
        inst(p,fronds[age],canopyLeaf,tip.x,tip.y+(k<6?0:.083),tip.z,spread,spread,spread,0,rotation);
      }
      return;
    }
    beam(p,bark,v(x,y,z),v(x+.12,y+h*.77,z-.17),h*.032,h*.032,trunk);
    for(let k=0;k<8;k++){
      const a=rand()*6.283;
      const r=(.07+rand()*.14)*h*spread;
      const bx=x+Math.cos(a)*r,bz=z+Math.sin(a)*r,by=y+h*(.60+rand()*.35);
      beam(p,bark,v(x,y+h*.47,z),v(bx,by,bz),h*.012,h*.012,trunk);
      for(let m=0;m<3;m++){
        const shape=(.07+rand()*.075)*h;
        const x=bx+(rand()-.5)*h*.14,y=by+rand()*h*.09,z=bz+(rand()-.5)*h*.14;
        const angle=rand()*6.28;
        inst(p,twig,foliage[(k+m+seed)%foliage.length],x,y,z,shape*.87*spread,shape*.63,shape*.83*spread,angle);
        if(!far)for(let n=0;n<(atlas?2:3);n++){
          const phi=angle+n*2.09;
          inst(p,ivy,ivyMat[(m+n+k)%4],x+Math.sin(phi)*shape*.56*spread,y+shape*.22,z+Math.cos(phi)*shape*.56*spread,
            shape*.85*spread,shape*.84,shape*.81*spread,phi);
        }
        sprig(p,x,y+shape*.22,z,shape*1.33*spread,shape*.93,shape*1.39*spread,0,angle);
      }
    }
  }

  // OSM way 1044263638 is the podium footprint. The ground-floor drawing
  // opens its eastern lobe into the Visual Corridor, beneath the bridges.
  const baseWest=[[-86.4,-3.4],[-57.2,-20.8],[-33,-28.8],[-5.6,-31.4],[10.4,-29.9],
    [24.3,-25.0],[28,-14],[30,1],[37,18],[51,35],[48,49.8],[24.7,58.3],
    [-51.3,58.2],[-59.6,50.2],[-85.5,50.6]];
  const baseEast=[[36.9,-52.7],[51.5,-56.6],[57.6,-58.2],[76.7,-55.3],[77.2,-27],
    [83.9,-16.7],[84.9,32.5],[78.2,36.2],[68.5,37],[66,18],[59,7],[52,-9],[49,-22],[37.9,-34]];
  const upperWest=[
    baseWest,
    [[-85,-3],[-55,-22],[-32,-28],[-5,-30],[10,-28],[23,-22],[27,-9],[32,6],[40,23],
      [48,40],[37,52],[17,57],[-50,57],[-58,48],[-85,48]],
    [[-82,-1],[-53,-20],[-25,-25],[1,-25],[15,-22],[24,-14],[26,-2],[33,15],[43,28],
      [45,44],[27,53],[7,54],[-47,54],[-55,46],[-82,45]],
    [[-78,-1],[-56,-14],[-34,-20],[-14,-19],[-4,-12],[9,-9],[12,6],[27,16],
      [44,32],[39,45],[22,51],[-12,51],[-48,50],[-55,42],[-77,42]],
    [[-75.5,1.6],[-60,-10],[-43,-17],[-26,-19],[-6,-18],[8,-12],[11,-1],[5,15],[5,22],
      [20,32],[33,42],[17,50],[-37,51],[-50,47],[-57,41],[-76,41]],
    [[-71,4],[-62,-4],[-54,-6],[-48,-3],[-47,12],[-48,22],[-52,28],[-61,32],[-72,36]]
  ];
  const upperEast=[
    baseEast,
    [[38,-52],[56,-57],[75,-54],[77,-25],[83,-16],[84,31],[72,35],[67,26],[62,13],[55,-3],[50,-19],[39,-33]],
    [[40,-49],[57,-54],[73,-52],[74,-25],[81,-13],[81,29],[73,32],[66,22],[62,10],[54,-5],[50,-22]],
    [[47,-45],[58,-50],[71,-48],[72,-23],[78,-13],[79,27],[72,28],[66,19],[61,5],[55,-12]],
    [[48,-44],[56,-49],[72,-47],[73,-21],[77,-12],[77,21],[71,25],[66,14],[58,-7]]
  ];
  const plantedWest=(x,z,e)=>e.nz<-.23||x< -68||z>49;
  const plantedEast=(x,z,e)=>x<64||z>17;
  const mainDatum=[8.9,13.12,17.24,21.35,25.63,30.05,34.63];
  const plazaDatum=[8.65,13.12,17.35,21.49,25.62,30.1];
  upperWest.forEach((points,i)=>{
    const fascia=[2.22,2.30,2.13,2.21,1.86,1.43][i];
    level(envelope,points,mainDatum[i],mainDatum[i+1]-mainDatum[i],fascia,
      [-24,15],plantedWest,i===1?deeperGlass:glazing);
  });
  upperEast.forEach((points,i)=>{
    level(envelope,points,plazaDatum[i],plazaDatum[i+1]-plazaDatum[i],i===0?2.04:1.93,[60,-14],plantedEast);
  });
  const westRoof=contour(upperWest.at(-1),3.8);
  const eastRoof=contour(upperEast.at(-1),3.35);
  volume(gardens,flush,westRoof,34.45,35.39,[],paver);
  cladding(gardens,westRoof,34.50,.98);
  volume(gardens,paver,eastRoof,29.94,30.31);
  edgeRail(gardens,contour(shrink(upperWest.at(-1),-61,13,.65,.65),3),35.40);
  edgeRail(gardens,contour(shrink(upperEast.at(-1),68,-9,.8,.8),3),30.31);

  function blankShop(p,x,y,z,w,h,angle,caption,color="#f1e4c8"){
    const map=texture(768,192,(ctx,width,height)=>{
      ctx.fillStyle=color;ctx.font="550 85px 'Helvetica Neue', Arial, sans-serif";
      ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.fillText(caption,width*.5,height*.5,width-28);
    });
    panel(p,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,alphaTest:.18}),x,y,z,w,h,angle);
  }
  function local(p,x,z,angle){
    const cos=Math.cos(angle),sin=Math.sin(angle);
    return {
      box:(m,a,y,b,w,h,d)=>box(p,m,x+a*cos+b*sin,y,z-a*sin+b*cos,w,h,d,angle),
      panel:(m,a,y,b,w,h)=>panel(p,m,x+a*cos+b*sin,y,z-a*sin+b*cos,w,h,angle),
      point:(a,y,b)=>v(x+a*cos+b*sin,y,z-a*sin+b*cos)
    };
  }
  function wall(p,x,z,angle,w,bottom,top,seed){
    const a=local(p,x,z,angle);
    const rand=random(seed);
    const h=top-bottom;
    a.box(foliageTrim,0,(top+bottom)/2,-.09,w,h,.30);
    a.panel(wallLeaf,0,(top+bottom)/2,.078,w,h);
    if(!far)for(let i=0;i<w*h*1.34;i++){
      const xx=(rand()-.5)*w,yy=bottom+rand()*h;
      const tone=Math.sin(.72*xx+.5*yy)+Math.sin(yy*1.8+xx*.41);
      const t=a.point(xx,yy,.21+tone*.059);
      inst(p,ivy,ivyMat[tone>.76?1:tone<-.62?2:0],t.x,t.y,t.z,.47,.28+.41*rand(),.29,angle);
    }
    for(let i=0;i<w*h*.75;i++){
      const xx=(rand()-.5)*w,yy=bottom+rand()*h;
      const stripes=Math.sin(xx*.44+yy*.68)+Math.cos(xx*.19+yy*1.33);
      const index=Math.max(0,Math.min(foliage.length-1,Math.floor(rand()*2.2+2.18+stripes*1.43)));
      const crimp=.22+rand()*.30;
      const q=a.point(xx,yy,.135+crimp*.21+Math.max(0,stripes)*.083);
      if(i%3===0) inst(p,twig,foliage[index],q.x,q.y,q.z,crimp*.62,crimp*.62,.115,angle+rand()*.5);
      sprig(p,q.x,q.y,q.z,crimp*1.57,crimp*1.09,crimp*1.08,stripes>1?1:stripes<-.75?2:0,angle+rand()*1.6);
    }
    a.box(warmMetal,0,bottom-.07,.09,w+.065,.16,.47);
    a.box(brightMetal,0,top+.012,.064,w+.045,.06,.30);
    for(let xx=-w*.45;xx<w*.48;xx+=1.24){
      a.box(warmMetal,xx,bottom-.064,.327,.018,.073,.020);
    }
  }
  const letterPaths=[[[0,0],[0,1],[.5,.33],[1,1],[1,0]],[[0,1],[0,.21],[.17,.03],[.83,.03],[1,.21],[1,1]],
    [[1,.92],[.81,1],[.15,.98],[.04,.66],[.85,.49],[1,.34],[.94,.10],[.72,.03],[.14,.04],[0,.16]],
    [[1,1],[0,1],[0,0],[1,0]],[[0,0],[.46,1],[.57,1],[1,0]]];
  function museaLetters(p,frame,y,b,width,height){
    letterPaths.forEach((path,i)=>{
      const x=(i-2.31)*width/5.2;
      const point=([u,t])=>frame.point(x+u*width*.113,y+(t-.5)*height,b);
      for(let j=1;j<path.length;j++) beam(p,brightMetal,point(path[j-1]),point(path[j]),height*.101,.047);
      if(i===3) beam(p,brightMetal,point([0,.52]),point([.87,.52]),height*.09,.047);
      if(i===4) beam(p,brightMetal,point([.25,.35]),point([.77,.35]),height*.10,.047);
    });
  }
  function logo(p,x,y,z,width,height,angle,style){
    const frame=local(p,x,z,angle);
    frame.box(warmMetal,0,y,-.12,width+.36,height+.32,.48);
    frame.box(brightMetal,0,y-height*.498,.292,width+.275,.11,.108);
    frame.box(brightMetal,0,y+height*.499,.289,width+.275,.091,.11);
    frame.box(style==="harbour"?deeperGlass:signBacking,0,y,.16,width,height,.27);
    for(let i=1;i<11;i++) frame.box(pin,(i/11-.5)*width,y,.302,.018,height-.08,.022);
    if(!far){
      for(let i=0;i<43;i++){
        const a=(i-21)*width/43;
        frame.box(i%4?shade:bronze,a,y,.302,.022,height-.14,.034);
      }
      for(const side of [-1,1]){
        frame.box(brightMetal,side*(width*.5+.07),y,.291,.078,height+.11,.097);
        for(let i=0;i<11;i++)frame.box(cream,side*width*.494,y+(i-5)*height/11,.343,.031,.078,.04);
      }
    }
    const normal=new T.Quaternion().setFromUnitVectors(north,v(Math.sin(angle),0,Math.cos(angle)));
    const glyphs=[
      ["10001","10010","10100","11000","10100","10010","10001"],
      ["00100","01100","00100","00100","00100","00100","01110"],
      ["00100","01100","00100","00100","00100","00100","01110"]
    ];
    const step=Math.min(width/21,height/11);
    glyphs.forEach((glyph,g)=>{
      glyph.forEach((row,r)=>{
        Array.from(row).forEach((cell,c)=>{
          if(cell==="0") return;
          const xx=(g*6+c-8)*step,yy=y+(4.25-r)*step;
          const q=frame.point(xx,yy,.350),lamp=frame.point(xx,yy,.401);
          inst(p,cylinder,brightMetal,q.x,q.y,q.z,step*.277,.104,step*.277,0,normal);
          inst(p,cylinder,tinyLamp,lamp.x,lamp.y,lamp.z,step*.207,.037,step*.207,0,normal);
        });
      });
    });
    museaLetters(p,frame,y-height*.327,.353,width*.49,height*.092);
  }
  function shopFace(p,x,z,angle,w,height,mode="retail",caption="",seed=1){
    const a=local(p,x,z,angle);
    const g=mode==="foyer"?amberGlass:storefronts;
    if(mode==="service"){
      a.box(flush,0,height*.5,-.17,w,height,.54);
      a.box(dark,0,1.77,.131,w*.62,3.4,.056);
      for(let yy=.65;yy<3.2;yy+=.21) a.box(warmMetal,0,yy,.172,w*.58,.018,.048);
    } else if(mode==="green"){
      wall(p,x,z,angle,w,.25,height,seed);
    } else {
      const lobby=mode==="foyer";
      const threshold=lobby?-.86:-.12;
      if(far)a.box(g,0,height*.5,threshold,w-.09,height-.14,.19);
      else{
        // Keep the real glazing outboard of the display, inside the stone jambs.
        const back=lobby?-4.14:-2.02;
        const skin=lobby?-.646:-.084;
        const n=Math.max(2,Math.ceil(w/1.5));
        a.box(lobby?dark:g,0,height*.5,back,w-.09,height-.14,.14);
        a.box(warmMetal,0,height-.16,back*.5,w,.16,-back);
        a.box(paver,0,.071,back*.5,w,.137,-back);
        for(const side of [-1,1])a.box(warmMetal,side*(w/2-.089),height*.5,back*.5,.14,height,-back);
        for(let i=0;i<n;i++){
          const u=w*((i+.5)/n-.5);
          a.panel(transparentGlass,u,height*.5,skin,w/n-.048,height-.14);
          a.box(brightMetal,u-w/n*.5,height*.5,skin+.021,.054,height-.05,.094);
          a.box(cream,u,height-.258,back*.64,w/n-.24,.062,.08);
          if(!lobby){
            const h=.52+(i%3)*.24;
            a.box(i%2?stone:bronze,u,h*.5+.144,-1.08,w/n*.59,h,.69);
            a.box(coping,u,h+.18,-1.08,w/n*.63,.07,.74);
            a.box(cream,u,3.98,-1.89,.033,6.79,.04);
          }else{
            a.box(bronze,u,4.25,back+.104,.10,8.18,.12);
            a.box(lit,u,4.25,back+.19,.021,8.15,.034);
            for(const b of [-1.25,-2.6,-3.66])a.box(cream,u,3.56,b,.14,.065,.095);
          }
        }
        if(lobby){
          a.box(warmMetal,0,3.644,-2.39,w,.14,3.29);
          a.box(lit,0,3.556,-.793,w-.14,.035,.069);
          for(let i=-2;i<=2;i++)for(let j=0;j<6;j++)
            a.box(coping,(i+(j-2.5)/7)*w/7,1.54,-.553,.051,.042,.015);
        }
      }
      if(lobby){
        a.box(warmMetal,0,.09,-.06,w,.18,1.3);
        a.box(coping,0,height-.10,-.49,w,.28,1.03);
        a.box(warmMetal,0,height*.52,-.407,w,.068,.082);
        for(const i of [-2,-1,0,1,2]){
          const xx=w*i/7;
          a.box(lit,xx,height*.61,-.69,.031,height*.59,.047);
          a.box(glassFrame,xx,1.66,-.562,.045,3.05,.073);
          a.box(brightMetal,xx,1.11,-.476,.036,.50,.049);
          a.box(brightMetal,xx,1.34,-.518,.037,.036,.117);
          a.box(brightMetal,xx,.88,-.516,.037,.036,.115);
          a.box(pin,xx,.18,-.37,w*.099,.19,.044);
        }
        a.box(brightMetal,0,3.21,-.525,w-.12,.106,.102);
        a.box(coping,0,.062,.66,w-.065,.123,1.05);
        a.box(gasket,0,.126,.69,w-.088,.008,.64);
        for(let xx=-w*.48;xx<w*.48;xx+=.135) a.box(pin,xx,.134,.69,.025,.009,.61);
      } else {
        a.box(brightMetal,0,height*.71,-.02,w,.10,.11);
        a.box(warmMetal,0,3.07,-.02,w,.048,.12);
        for(let xx=-w*.5+.64;xx<w*.5;xx+=1.33){
          a.box(gasket,xx,height*.5,.003,.135,height-.06,.119);
          a.box(warmMetal,xx,height*.5,.045,.081,height-.09,.113);
          a.box(brightMetal,xx,height*.5,.106,.031,height-.15,.029);
        }
      }
      a.box(warmMetal,0,.10,.019,w,.20,.23);
      for(const sign of [-1,1]) a.box(brightMetal,sign*w*.486,height*.5,.075,.161,height,.20);
      if(caption){
        a.box(lobby?dark:warmMetal,0,height-.58,.094,w*.79,.81,.113);
        const point=a.point(0,height-.59,.158);
        blankShop(p,point.x,point.y,point.z,w*.69,.68,angle,caption);
      }
    }
  }
  function ground(p,foot,which){
    const centre=which==="west"?[-28,17]:[64,-15];
    volume(p,dark,contour(shrink(foot,...centre,11,13),2.1),.13,8.4);
    let id=0;
    edges(foot,e=>{
      const angle=Math.atan2(e.nx,e.nz);
      const bays=Math.max(1,Math.round(e.l/8.4));
      const step=e.l/bays;
      const harbour=e.nz>.7;
      const road=e.nz<-.75;
      for(let j=0;j<bays;j++){
        id++;
        const at=(j+.5)*step;
        const x=e.x+e.ux*at,z=e.z+e.uz*at;
        const westSide=which==="west"&&e.nx<-.98;
        if(westSide&&z>5.6&&z<23.6)continue;
        const harbourEntry=which==="west"&&harbour&&x>-3&&x<9;
        const salisburyEntry=which==="west"&&road&&x<-58&&x> -75;
        const portalEntry=which==="east"&&harbour&&x>73;
        const depth=which==="west"&&x<-84?.36:.19;
        const caption=harbourEntry?"MUSEA":portalEntry?"K11 MUSEA":"";
        const mode=harbourEntry||salisburyEntry||portalEntry?"foyer":
          which==="west"&&road&&id%3===0?"green":
          e.nx>.7&&which==="east"&&z< -28?"service":"retail";
        shopFace(p,x-e.nx*depth,z-e.nz*depth,angle,Math.max(1,step-.67),8.63,mode,caption,id*145);
        const colx=e.x+e.ux*j*step,colz=e.z+e.uz*j*step;
        box(p,which==="west"?stone:flush,colx,4.38,colz,.57,8.6,.70,angle);
        for(let y=1.04;y<8.45;y+=1.42){
          box(p,stoneJoint,colx+e.nx*.357,y,colz+e.nz*.357,.545,.013,.016,angle);
        }
      }
    });
  }
  ground(entries,baseWest,"west");
  ground(entries,baseEast,"east");

  const roadAngle=Math.atan2(-17.4,-29.2);
  logo(entries,-68.7,11.6,-15.82,14.2,6.12,roadAngle,"salisbury");
  logo(entries,3.4,10.75,58.6,13.1,5.9,0,"harbour");
  logo(entries,74.3,13.15,34.52,12.5,5.45,.45,"harbour");
  // West elevation, opposite the Regent. Along-wall distances increase
  // towards the harbour. Both green faces return to the recessed podium.
  const west=group("k11_west_gardens",entries);
  function plantedScreen(start,w,base,top,depth,back,seed,high){
    const rng=random(seed),tau=Math.PI*2;
    // Broken sweeps of variegated foliage. Distances are metres so the two
    // panels share a planting scale, not a repeated, stretched square tile.
    const pattern=(x,y)=>{
      const a=x+(high?4.13:0),b=y-(high?.59:.48)*a+.46*Math.sin(a*.63)+.22*Math.sin(a*1.13+y*.73);
      const t=b*1.54+.59*Math.sin(a*.43+y*.24)+.23*Math.cos(a*1.32-y*.92);
      const wave=Math.sin(t)+.43*Math.cos(.83*a-.43*b)+.19*Math.sin(2.9*b);
      const fringe=.32*Math.sin(x*3.52-y*4.6)*Math.cos(x*1.92+y*3.15)+.12*Math.sin(x*6.3+7.6*y);
      const vein=wave+fringe;
      if(vein>1.18)return 4;
      if(vein>.87)return 3;
      if(vein>.43)return 0;
      return Math.cos(2.28*b+.31*Math.cos(a))+.56*Math.sin(a*.74+.47*y)+fringe>.28?2:1;
    };
    const tones=[0x345923,0x547e2a,0x799833,0xa9b946,0xd6d26e];
    const paint=tones.map(n=>[n>>16,(n>>8)&255,n&255]);
    const h=top-base,n=far?9:atlas?16:43,W=Math.round(w*n),H=Math.round(h*n);
    const map=texture(W,H,(ctx,W,H)=>{
      const grain=random(seed+97),im=ctx.createImageData(W,H);
      for(let j=0;j<H;j++)for(let i=0;i<W;i++){
        const x=i/n,y=(H-j)/n,u=x+.084*grain(),v=y+.1*grain();
        const c=paint[pattern(u,v)],k=4*(j*W+i);
        const l=.65+.51*grain()+.1*Math.sin(14*x+8*y)*Math.cos(y*23)+.078*Math.cos(6*x-9*y);
        for(let q=0;q<3;q++)im.data[k+q]=c[q]*l;
        im.data[k+3]=255;
      }
      ctx.putImageData(im,0,0);
      if(!far&&!atlas)for(let i=0;i<w*h*85;i++){
        const x=grain()*w,y=grain()*h,heading=.91+grain()*2.24;
        const c=paint[pattern(x,y)],l=.89+grain()*.39;
        ctx.fillStyle="rgb("+c.map(v=>Math.round(v*l)).join(",")+")";
        ctx.beginPath();ctx.ellipse(x*n,H-y*n,n*.028,n*(.044+grain()*.056),heading,0,tau);ctx.fill();
      }
    });
    map.wrapS=map.wrapT=T.ClampToEdgeWrapping;
    const screenMat=mat(0xffffff,{map,bumpMap:map,bumpScale:.033,side:T.DoubleSide,roughness:.92});
    const foot=u=>high?base+.13*Math.sin(6*u):base+.54*Math.cos(5.63*u+1.32)+.61*Math.sin(9.36*u-2.1)+.18*Math.cos(15*u);
    const at=(u,t)=>{
      const y=T.MathUtils.lerp(foot(u),top,t),x=u*w;
      const roundEnd=Math.max(0,1-Math.min(x,w-x)/.78);
      const relief=.087*Math.sin(x*1.7+y*.58)+.048*Math.sin(x*3.72-y*2.33);
      const bow=high?.19*Math.sin(4.74*u)-2.98*t:.418*Math.cos(7.66*u+1.87)*(1-t);
      return v(-depth-bow-relief+.61*roundEnd**2,y,start+x);
    };
    const nx=Math.ceil(w*(far?1.55:3.55)),ny=Math.ceil(h*(far?.82:2.56));
    const points=[],uv=[],indices=[];
    for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
      const u=i/nx,t=j/ny;
      points.push(...at(u,t).toArray());uv.push(u,t);
      if(i&&j){
        const d=j*(nx+1)+i,c=d-1,b=d-nx-1,a=b-1;
        indices.push(a,b,c,c,b,d);
      }
    }
    const skin=new T.BufferGeometry();
    skin.setAttribute("position",new T.Float32BufferAttribute(points,3));
    skin.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    skin.setIndex(indices);skin.computeVertexNormals();
    mesh(west,skin,screenMat).name=high?"west_upper_planting":"west_lower_planting";
    // Fold the planting back to the stonework. The fascia and return are
    // closed on all sides, including the undulating soffit above the drive.
    const sides=[],returns=[];
    function close(a,b,to,buffer){
      const c=b.clone().setX(-to),d=a.clone().setX(-to);
      buffer.push(...a.toArray(),...b.toArray(),...d.toArray(),...d.toArray(),...b.toArray(),...c.toArray());
    }
    for(let i=0;i<nx;i++){
      const a=i/nx,b=(i+1)/nx;
      close(at(a,0),at(b,0),back,sides);
      const lip=at(a,1),soilDepth=-back-lip.x;
      const step=w/nx;
      box(west,stone,lip.x+soilDepth*.5,top+.069,lip.z+step*.5,soilDepth,.17,step+.005);
      box(west,soil,lip.x+.76,top+.167,lip.z+step*.5,1.06,.027,step+.006);
      if(!far||!(i%2)){
        const sz=.18+.12*rng();
        inst(west,twig,foliage[i%5],lip.x+.63,top+.24,lip.z,sz*1.91,sz,far?.83:.394,rng()*.31);
        if(!far)inst(west,ivy,ivyMat[i%3],lip.x+.61,top+.35,lip.z,.59,.36,.44,rng()*6);
      }
      for(const t of [0,1]){
        const l=at(a,t),r=at(b,t);
        l.y+=t?.042:-.045;r.y+=t?.042:-.045;
        beam(west,t?brightMetal:warmMetal,l,r,.085,.117);
      }
    }
    for(const a of [0,1])for(let j=0;j<ny;j++){
      const l=at(a,j/ny),r=at(a,(j+1)/ny);
      close(l,r,back,returns);
      if(!far&&j%3===1){
        const d=-l.x-back;
        box(west,striation,l.x+d*.5,l.y,l.z+(a?.012:-.012),d,.028,.034);
      }
    }
    for(const [buffer,tone] of [[sides,0x574734],[returns,0xcabc9d]]){
      const casing=new T.BufferGeometry();
      casing.setAttribute("position",new T.Float32BufferAttribute(buffer,3));casing.computeVertexNormals();
      mesh(west,casing,mat(tone,{side:T.DoubleSide}));
    }
    if(far)return;
    // Fan-shaped clusters rooted in the same colour field as the textured
    // substrate. Cupped blades and trailing tips break up the cut edges.
    const verts=[],colours=[];
    const palette=tones.map(n=>new T.Color(n));
    function triangle(c,a,b,d,k){
      verts.push(...a.toArray(),...b.toArray(),...d.toArray());
      for(const factor of [.52*k,.96*k,1.22*k])colours.push(c.r*factor,c.g*factor,c.b*factor);
    }
    const count=Math.round(w*h*(atlas?6.2:11.2));
    for(let i=0;i<count;i++){
      const u=rng(),t=i%8===0?.006:rng(),p=at(u,t);
      p.x-=.028;
      const c=palette[pattern(u*w,t*h)],size=.104+.149*rng(),angle=tau*rng();
      const blades=atlas?5:7;
      for(let j=0;j<blades;j++){
        const a=angle+tau*(j+.38*rng())/blades,r=size*(.42+.69*rng()),sy=Math.sin(a),sz=Math.cos(a);
        const curl=t<.035?.82:.24;
        const tip=p.clone().add(v(-r*.84,r*(sy-curl),r*sz));
        const mid=p.clone().add(v(-r*.69,r*(sy*.54+.036),r*sz*.54));
        const side=v(0,sz,-sy).multiplyScalar(.218*r);
        const l=mid.clone().add(side),b=mid.clone().sub(side);
        l.x+=r*.16;b.x+=r*.16;
        triangle(c,p,l,tip,.83);triangle(c,p,tip,b,1.07);
      }
    }
    const growth=new T.BufferGeometry();
    growth.setAttribute("position",new T.Float32BufferAttribute(verts,3));
    growth.setAttribute("color",new T.Float32BufferAttribute(colours,3));
    growth.computeVertexNormals();mesh(west,growth,canopyLeaf);
  }
  plantedScreen(4.6,21.54,6.87,17.26,87.57,83.35,1171,false);
  plantedScreen(32.38,12.52,12.75,23.56,86.38,77.34,1715,true);

  // Stone returns and the recessed louvres below the higher garden.
  const faceWest=local(west,-86.56,0,-Math.PI/2);
  function pier(z,w,lo,hi,d){
    const depth=d+9.43;
    faceWest.box(stone,z,(lo+hi)/2,d-depth*.5,w,hi-lo,depth);
    for(let y=lo+1.6;y<hi;y+=3.78)faceWest.box(flush,z,y,d+.021,w,.28,.052);
    for(let y=lo+.91;y<hi;y+=1.29)faceWest.box(stoneJoint,z,y,d,w,.029,.021);
    for(let q=z-w/2+1.69;q<z+w/2;q+=1.69)faceWest.box(stoneJoint,q,(lo+hi)/2,d,.018,hi-lo,.022);
  }
  pier(35.7,19.3,8.41,12.87,.51);
  pier(29.21,6.28,12.86,17.21,-.39);
  pier(29.21,6.28,17.21,23.53,-2.03);
  for(const [h,d] of [[17.21,-.37],[23.53,-2.01]]){
    faceWest.box(coping,29.21,h,d-.85,6.33,.13,1.91);
    for(let i=0;i<17;i++)inst(west,twig,foliage[(i+1)%5],-86.56-d+.63,h+.21,26.39+i*.36,.39,.19,.33,i);
  }
  faceWest.box(glassFrame,35.74,10.26,.59,19.14,1.38,.074);
  for(let k=0;k<12;k++)faceWest.box(warmMetal,35.74,9.64+k*.114,.662,19.16,.048,.104);
  for(let k=0;k<18;k++)faceWest.box(brightMetal,26.3+k*1.112,10.26,.694,.032,1.39,.06);

  // Low planting belt along the return from the recessed drive.
  faceWest.box(flush,36.84,3.96,.03,23.82,.61,.89);
  faceWest.box(soil,36.84,4.28,.13,23.75,.09,.66);
  const bedSeed=random(883);
  for(let i=0;i<64;i++){
    const z=25.25+i*.368;
    inst(west,twig,foliage[i%6],-86.84,4.52,z,.47,.44+bedSeed()*.28,.46,bedSeed());
    if(!far)inst(west,ivy,ivyMat[i%3],-87.05,4.65,z,.6,.92,.54,i);
  }
  // Sheltered lane and recessed doors under the lower wall.
  const drive=local(west,-86.42,17.38,-Math.PI/2);
  drive.box(gasket,-2.78,4.32,-2.44,18.09,8.41,.26);
  drive.box(pin,0,.193,-1.36,12.76,.038,.77);
  drive.box(bronze,0,3.17,-1.57,12.76,.29,.41);
  for(let j=-3;j<=3;j++){
    drive.box(lit,j*1.85,3.012,-1.519,1.45,.034,.093);
    drive.box(glassFrame,j*1.85,1.81,-1.74,.06,3.27,.107);
  }
  drive.box(flush,-9.38,4.29,-.32,4.84,8.41,.62);
  for(let i=0;i<36;i++)drive.box(bronze,-11.7+i*.131,3.73,.03,.07,5.32,.18);
  for(let i=0;i<10;i++)drive.box(bronze,-6.74+i*1.36,7.21,-.46,1.34,2.63,.441);
  drive.box(paver,0,.125,.86,18.27,.132,6.11);
  for(let s of [-1,1]){
    const u=6.76*s;
    drive.box(coping,u,3.59,.27,.85,6.86,.83);
    drive.box(bronze,u,.51,.27,.926,.68,.91);
    for(let j=0;j<5;j++)drive.box(stoneJoint,u,1.12+j*1.07,.693,.86,.025,.018);
    for(const q of [1.6,4.8]){
      const xx=q*s;
      drive.box(storefronts,xx,1.83,-1.91,3.15,3.33,.176);
      for(let k=-1;k<=1;k++)drive.box(bronze,xx+1.55*k,1.83,-1.78,.087,3.34,.16);
      drive.box(warmMetal,xx,2.99,-1.76,3.16,.073,.12);
      drive.box(brightMetal,xx+s*.17,1.53,-1.649,.047,1.28,.107);
    }
  }
  for(let j=0;j<69;j++)drive.box(warmMetal,-6.47+j*.19,4.98,-1.82,.082,2.99,.2);
  const plate=contour([[-84.46,9.52],[-89.32,9.52],[-90.19,10.48],[-90.19,24.36],[-89.31,25.19],[-84.46,25.19]],1.17);
  volume(west,warmMetal,plate,3.43,3.63);
  volume(west,coping,plate,3.63,3.91);
  face(west,brightMetal,plate,3.67,3.74);
  for(let i=0;i<15;i++){
    drive.box(lit,i*.96-6.72,3.407,2.96,.122,.057,.122);
    if(!far)drive.box(pin,i*.96-6.72,3.92,1.13,.014,.024,5.05);
    if(!far)drive.box(warmMetal,i*.96-6.72,3.413,1.1,.051,.026,3.41);
  }
  for(let j=0;j<4;j++){
    drive.box(bronze,(j-1.5)*2.47,.62,4.28,.165,.95,.17);
    drive.box(brightMetal,(j-1.5)*2.47,1.024,4.28,.18,.066,.18);
  }
  {
    // The patterned silver entrance screen beside the Salisbury Road entry.
    const entrance=local(entries,-68.1,-14.45,roadAngle);
    const silver=mat(0x858984,{metalness:.48,roughness:.43});
    const glint=mat(0xb7b4a8,{metalness:.43,roughness:.37});
    entrance.box(gasket,-9.26,4.24,.42,5.19,7.70,.176);
    entrance.box(silver,-9.26,.35,.585,5.21,.17,.091);
    entrance.box(silver,-9.26,8.09,.585,5.21,.16,.091);
    for(const side of [-1,1]) entrance.box(silver,-9.26+side*2.57,4.22,.587,.118,7.78,.108);
    for(let i=0;i<15;i++) for(let j=0;j<10;j++){
      const y=.58+i*.505,x=-11.58+j*.497;
      const radius=.13+.10*(.5+.5*Math.sin(i*.59+j*.91));
      const a=entrance.point(x,y-radius,.577),b=entrance.point(x+radius,y,.642);
      const c=entrance.point(x,y+radius,.577),d=entrance.point(x-radius,y,.620);
      for(const [start,end] of [[a,b],[b,c],[c,d],[d,a]]) beam(entries,(i+j)%4===0?glint:silver,start,end,.024,.040);
      if((i+2*j)%4===0) beam(entries,glint,a,c,.022,.027);
    }
  }
  if(!far){
    const frame=local(entries,-68.7,-15.82,roadAngle);
    // The pale bronze soffit beneath the projecting green marquee.
    frame.box(warmMetal,0,8.395,-.83,14.46,.141,2.36);
    for(let i=-23;i<=23;i++){
      frame.box(bronze,i*.302,8.294,-.82,.043,.106,2.35);
      if(i%3===0)frame.box(cream,i*.302,8.24,-.32,.078,.033,.14);
    }
    for(const sign of [-1,1]){
      frame.box(cream,sign*6.99,8.401,-.02,.065,.094,.55);
      frame.box(brightMetal,sign*7.136,11.55,.195,.123,6.434,.26);
    }
    for(let i=0;i<8;i++)frame.box(lit,0,8.53+i*.026,.157,13.78,.013,.094);
  }
  if(!far){
    const trim=local(entries,-68.7,-15.82,roadAngle);
    // The entrance carpet follows the door, leaving the road-side planter clear.
    trim.box(gasket,0,.169,.37,7.48,.014,1.57);
    for(let i=-31;i<=31;i++)trim.box(pin,i*.117,.183,.37,.026,.015,1.52);
    for(const side of [-1,1]){
      trim.box(bronze,3.76*side,.181,.37,.061,.024,1.57);
      trim.box(bronze,0,.181,.37+side*.79,7.59,.024,.032);
    }
  }
  // Align the sign with its chamfer. The reverse yaw left a dark blade projecting into the path.
  const shopYaw=-Math.atan2(8,8.3);
  const moma=local(entries,-55.69,54.46,shopYaw);
  moma.box(foliageTrim,0,6.1,.05,11.7,2.31,.17);
  {
    const name=moma.point(0,6.45,.152),subtitle=moma.point(0,5.69,.158);
    blankShop(entries,name.x,name.y,name.z,8.08,1.61,shopYaw,"MoMA");
    blankShop(entries,subtitle.x,subtitle.y,subtitle.z,8.96,.71,shopYaw,"Design Store");
  }

  // Triangulated stainless-steel and bronze ceiling panels at the Visual Corridor.
  const facets=[0x504739,0x6b6354,0x8f8067,0xb5a28a,0x716e66,0x9eab9f,0xacb7ae]
    .map(c=>new T.Color(c));
  const corridorMetal=mat(0xffffff,{vertexColors:true,metalness:.28,roughness:.45,side:T.DoubleSide,
    emissive:0xb99e79,emissiveIntensity:.43});
  finish.glass("folds",corridorMetal,.27,94);
  function tessellation(p,x,z,w,d,y,angle,cell=1.52){
    const f=local(p,x,z,angle);
    const pos=[],colors=[];
    const nx=Math.ceil(w/cell),nz=Math.ceil(d/cell);
    for(let i=0;i<nx;i++) for(let j=0;j<nz;j++){
      const x0=i*w/nx-w/2,x1=(i+1)*w/nx-w/2;
      const z0=j*d/nz-d/2,z1=(j+1)*d/nz-d/2;
      const points=[
        f.point(x0,y,z0),f.point(x1,y,z0),f.point(x1,y,z1),f.point(x0,y,z1),
        f.point(x0+(x1-x0)*.5,y-.30-.11*Math.sin(i+j),z0+(z1-z0)*.5)
      ];
      for(let n=0;n<4;n++){
        const c=facets[(i*43+j*11+n*3+(i*j)%7)%facets.length];
        const center=points[n].clone().add(points[(n+1)%4]).add(points[4]).divideScalar(3);
        for(const pp of [points[n],points[(n+1)%4],points[4]]){
          const point=pp.clone().lerp(center,.016);
          pos.push(point.x,point.y,point.z);colors.push(c.r,c.g,c.b);
        }
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    g.computeVertexNormals();
    mesh(p,g,corridorMetal);
  }
  function bridge(x,z,base,width,depth,angle,canopy=false){
    const a=local(portal,x,z,angle);
    a.box(warmMetal,0,base-.33,0,width,.67,depth);
    a.box(coping,0,base+.17,0,width-.14,.26,depth+.09);
    a.box(amberGlass,0,base+1.77,0,width-.49,3,depth-.24);
    a.box(dark,0,base+3.32,0,width,.20,depth+.35);
    a.box(coping,0,base+3.51,0,width+.19,.19,depth+.63);
    for(const d of [-1,1]){
      a.box(glassFrame,0,base+1.46,d*depth*.49,width,.064,.075);
      for(let xx=-width*.5+.43;xx<width*.5;xx+=1.37){
        a.box(glassFrame,xx,base+1.82,d*(depth*.5-.07),.083,3.04,.086);
      }
    }
    if(canopy) tessellation(portal,x,z,width-.25,depth-.29,base-.69,angle);
  }
  bridge(42.6,4.8,17.53,38.4,6.5,.18);
  bridge(56.1,27.9,22.19,43,9.67,.42,true);
  {
    const x=63.3,z=27.8,angle=-.12;
    const lobby=local(portal,x,z,angle);
    const drawnMetal=texture(192,512,(ctx,w,h)=>{
      const rng=random(701);
      const surface=ctx.createLinearGradient(0,0,w,0);
      surface.addColorStop(0,"#73624f");surface.addColorStop(.28,"#ac9273");
      surface.addColorStop(.51,"#b29c81");surface.addColorStop(.87,"#9a8369");surface.addColorStop(1,"#796953");
      ctx.fillStyle=surface;ctx.fillRect(0,0,w,h);
      for(let i=0;i<1160;i++){
        ctx.fillStyle=i%3===0?"#e9d3af34":"#58463223";
        ctx.fillRect(rng()*w,rng()*h,.38+rng()*.37,4+rng()*61);
      }
    });
    const bronzeColumn=mat(0xc2a88b,{map:drawnMetal,metalness:.43,roughness:.44});
    lobby.box(warmMetal,0,8.02,0,24.5,.67,14.85);
    lobby.box(brightMetal,0,7.72,7.405,24.57,.085,.085);
    lobby.box(lit,0,7.67,7.443,23.68,.036,.026);
    lobby.box(brightMetal,0,7.71,-7.402,24.56,.072,.082);
    lobby.box(coping,0,8.47,0,24.7,.22,14.99);
    lobby.box(foliageTrim,0,9,4.9,23.5,.83,4.83);
    tessellation(portal,x,z,24.3,14.55,7.64,angle,1.17);
    for(const xx of [-7.59,-2.79,3.62,9.11]) for(const zz of [-5.4,-1.42,2.55,5.33]){
      lobby.box(brightMetal,xx,7.449,zz,.23,.062,.23);
      lobby.box(tinyLamp,xx,7.41,zz,.10,.023,.101);
    }
    for(const xx of [-9.6,8.6]) for(const zz of [-5.15,5.03]){
      lobby.box(bronzeColumn,xx,3.92,zz,1.73,7.85,1.75);
      lobby.box(warmMetal,xx,.38,zz,1.79,.40,1.80);
      lobby.box(brightMetal,xx,.58,zz,1.80,.052,1.83);
      for(const side of [-1,1]){
        lobby.box(gasket,xx+side*.647,4.01,zz+.879,.018,7.0,.029);
        lobby.box(brightMetal,xx+side*.672,4.01,zz+.878,.028,7,.053);
      }
      lobby.box(brightMetal,xx,4.41,zz+.914,.35,.58,.115);
      lobby.box(lit,xx,4.4,zz+.985,.070,.39,.082);
      const sign=lobby.point(xx,2.11,zz+.902),sub=lobby.point(xx,1.71,zz+.909);
      blankShop(portal,sign.x,sign.y,sign.z,.975,.605,angle,"K11");
      blankShop(portal,sub.x,sub.y,sub.z,.96,.33,angle,"M U S E A");
      lobby.box(brightMetal,xx,7.48,zz,1.91,.26,1.94);
      if(!far){
        const base=lobby.point(xx,0,zz);
        finish.contact(portal,base.x,.16,base.z,4.8,4.7);
        for(let i=0;i<39;i++){
          const a=i*2.4,r=.999+.19*detailSeed(),h=.31+detailSeed()*.99;
          const tip=lobby.point(xx+Math.sin(a)*r,7.39-h*.44,zz+Math.cos(a)*r);
          inst(portal,ivy,ivyMat[i%4],tip.x,tip.y,tip.z,.315,h,.339,a);
          if(!(i%5))beam(portal,foliageTrim,lobby.point(xx,7.56,zz),tip,.028,.035);
        }
        for(const side of [-1,1]){
          lobby.box(cream,xx,7.375,zz+side*.963,1.91,.054,.063);
          for(let i=-7;i<=7;i++)
            lobby.box(i%4===0?bronze:pin,xx+side*.875,3.95,zz+i*.11,.025,6.66,.018);
        }
      }
      const q=lobby.point(xx,7.6,zz);
      for(let i=0;i<21;i++) planting(portal,q.x+(leaves()-.5)*2.23,7.2-leaves()*1.03,q.z+(leaves()-.5)*2.06,
        .21+leaves()*.22,.43+leaves()*.49,.23);
    }
    if(!far){
      for(const sign of [-1,1]){
        const h=sign*7.35;
        lobby.box(lit,0,7.62,h,23.8,.056,.072);
        lobby.box(bronze,0,7.69,h,23.8,.057,.109);
      }
      for(let i=0;i<75;i++){
        const t=lobby.point((i-37)*.315,8.86,7.064);
        inst(portal,ivy,ivyMat[i%4],t.x,t.y,t.z,.48,.4+detailSeed()*.49,.74,i);
      }
    }
    for(let i=0;i<125;i++){
      const q=lobby.point((leaves()-.5)*23.5,9.41+leaves()*.32,2.6+leaves()*4.26);
      planting(portal,q.x,q.y,q.z,.31,.31,.28);
    }
  }

  const lanterns=group("k11_evening");
  lanterns.visible=false;
  if(!atlas&&!far){
    for(const [x,y,z,power,color] of [[53.2,6.28,31.5,71,0xffbb5d],[71.3,6.26,32.8,64,0xffcc89],[62.5,5.54,25.4,73,0xffeac1]]){
      const light=new T.PointLight(color,power,12,2);
      light.position.set(x,y,z);lanterns.add(light);
    }
  }
  const plaza=contour(connected?[
    [-96,-8],[-71,-27],[-43,-37],[-9,-40],[29,-39],[31,-61],[54,-66],[74,-66],[76,-28],
    [88,7],[67,51],[54,74],[-15,76],[-16,57],[-54,54],[-95,50]
  ]:[[-96,-8],[-71,-27],[-43,-37],[-9,-40],[29,-39],[31,-61],[54,-66],
    [79,-66],[83,-42],[88,-17],[102,12],[70,55],[54,74],[-15,76],[-28,64],[-72,62],[-96,58]],3.2);
  const ellipse=(x,z,rx,rz)=>Array.from({length:48},(_,i)=>{
    const a=i*Math.PI/24;
    return [x+Math.cos(a)*rx,z+Math.sin(a)*rz];
  });
  const sunken=ellipse(35,-30.25,8.85,6.82);
  volume(publicSpace,paver,plaza,-.37,.16,[sunken]);
  {
    // The roughly 2,000 square foot event court steps down from Salisbury Road.
    volume(publicSpace,deck,sunken,-3.4,-2.94);
    for(let i=0;i<7;i++){
      const outer=ellipse(35,-30.25,8.86-i*.61,6.84-i*.38);
      const inner=ellipse(35,-30.25,8.24-i*.61,6.46-i*.38);
      volume(publicSpace,i%2===0?stone:coping,outer,-3.2,.14-i*.44,[inner]);
    }
    face(publicSpace,transparentGlass,sunken,.18,1.18);
    face(publicSpace,warmMetal,sunken,1.18,1.24);
    const display=mat(0x263d42,{emissive:0x31717b,emissiveIntensity:.36,roughness:.28});
    for(let n=0;n<12;n++){
      const a=(n/11-.5)*1.2;
      box(publicSpace,display,35+Math.sin(a)*4.65,-1.78,-29.35+Math.cos(a)*3.60,
        .59,2.0,.09,a);
    }
  }
  {
    const medallion=texture(512,512,(ctx,w,h)=>{
      ctx.translate(w/2,h/2);
      for(const [r,color] of [[250,"#a69b89"],[235,"#5d574e"],[215,"#b7a88f"],
          [198,"#78695d"],[187,"#af9b85"],[109,"#62554c"],[98,"#b9a48d"]]){
        ctx.fillStyle=color;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();
      }
      ctx.fillStyle="#6d6054";
      for(let i=0;i<32;i++){
        ctx.rotate(Math.PI/16);
        ctx.beginPath();ctx.moveTo(117,0);ctx.lineTo(178,-11);ctx.lineTo(151,0);ctx.lineTo(178,11);ctx.fill();
      }
      ctx.strokeStyle="#bfb3a25e";ctx.lineWidth=1.1;
      for(let i=0;i<48;i++){
        ctx.rotate(Math.PI/24);
        ctx.beginPath();ctx.moveTo(211,0);ctx.lineTo(248,0);ctx.stroke();
        ctx.beginPath();ctx.moveTo(99,0);ctx.lineTo(108,0);ctx.stroke();
      }
      for(const radius of [66,121,153,172,242]){
        ctx.beginPath();ctx.arc(0,0,radius,0,Math.PI*2);ctx.stroke();
      }
    });
    const mosaic=mesh(publicSpace,new T.PlaneGeometry(8.3,8.3),mat(0xffffff,{map:medallion,transparent:true,alphaTest:.2}));
    mosaic.position.set(64.2,.176,29.11);
    mosaic.rotation.x=-Math.PI/2;
  }
  const seasidePoints=[[-91,55.6],[-62,56.7],[-20,62.7],[-14.9,76.4],[54.22,74.32],
    [71.51,55.99],[119.55,5.09],[128.58,-7.11],[138.5,-24.81]];
  const railCourse=[[-20.7,113],[-18.5,143],[-10.7,144.2],[76.8,52.9],[118.6,9.35],[129.8,-5.9],
    [140.7,-24.9],[151.6,-48.2]];
  function strip(p,points,width,bottom,top,finish){
    const near=[],far=[];
    points.forEach(([x,z],i)=>{
      const prev=points[Math.max(i-1,0)],next=points[Math.min(i+1,points.length-1)];
      const l=Math.hypot(next[0]-prev[0],next[1]-prev[1]);
      const n=[-(next[1]-prev[1])/l,(next[0]-prev[0])/l];
      near.push([x+n[0]*width/2,z+n[1]*width/2]);
      far.push([x-n[0]*width/2,z-n[1]*width/2]);
    });
    volume(p,finish,[...near,...far.reverse()],bottom,top);
  }
  const quartzTones=[0x938575,0x8b857e,0x888474,0x928c80,0xa09586].map(c=>mat(c));
  const boardwalkMetal=mat(0x7f8d88,{metalness:.39,roughness:.31});
  const topRail=mat(0x9d7c5d,{metalness:.12,roughness:.44});
  function promenadeRails(points,p){
    points.slice(1).forEach(([x,z],i)=>{
      const [px,pz]=points[i],l=Math.hypot(x-px,z-pz),angle=Math.atan2(pz-z,x-px);
      box(p,topRail,(x+px)*.5,1.29,(z+pz)*.5,l+.037,.123,.187,angle);
      for(const yy of [.34,.59,.86,1.12]) box(p,boardwalkMetal,(x+px)*.5,yy,(z+pz)*.5,l+.03,.043,.051,angle);
      const n=Math.ceil(l/1.68);
      for(let j=0;j<=n;j++){
        const xx=T.MathUtils.lerp(px,x,j/n),zz=T.MathUtils.lerp(pz,z,j/n);
        box(p,boardwalkMetal,xx,.67,zz,.073,1.22,.085,angle);
        box(p,warmMetal,xx,.19,zz,.159,.078,.15,angle);
      }
    });
  }
  // The Avenue of Stars is a continuous shore path and an outer boardwalk.
  if(!connected){
    strip(promenade,seasidePoints,4.2,-1.12,.14,coping);
    strip(promenade,railCourse,6.33,-.61,.13,paver);
    strip(promenade,railCourse,6.70,-.76,-.58,flush);
    promenadeRails(seasidePoints.slice(2),promenade);
    promenadeRails(railCourse,promenade);
    for(let i=0;i<21;i++){
      const x=-14.8+i*4.26,z=143.4-i*4.43;
      box(promenade,dark,x,-1.6,z,1.20,2.1,1.42,.82);
      if(i%2===0){
        box(promenade,topRail,x-1.17,.48,z-1.19,1.72,.14,.53,.82);
        box(promenade,boardwalkMetal,x-1.17,.25,z-1.19,.25,.46,.33,.82);
      }
    }
  }
  volume(publicSpace,paver,[[-88,-17],[-69,-28],[-42,-37],[-11,-42],[20,-39],[27,-34],[-9,-39],[-43,-35],[-72,-25]],-.13,.21);
  const roadAxis=[[-101,-20],[-74,-36],[-45,-44],[-8,-49],[26,-46],[39,-57],[54,-68],[78,-68]];
  strip(publicSpace,roadAxis,5.0,-.26,-.025,road);
  for(let i=1;i<roadAxis.length;i++){
    const [a,b]=roadAxis[i-1],[x,z]=roadAxis[i],l=Math.hypot(x-a,z-b);
    for(let f=.13;f<.99;f+=6.1/l){
      box(publicSpace,coping,T.MathUtils.lerp(a,x,f),-.010,T.MathUtils.lerp(b,z,f),2.26,.026,.082,Math.atan2(b-z,x-a));
    }
  }
  // Retain each original sampling length so clearing the drop-off does not
  // shift the seeded planting sequence on the independently surveyed roof.
  for(const [x,z,w,d,sample=Math.max(w,d)] of [[-94,0,1.55,13],[-92,9,1.44,5,13],[-93,27,1.59,7],[-94,40,1.79,17,15],
      [-78,-20.4,8.9,1.40],[-44,-32,13,1.8],[-26,-38,13,1.6],[6,-39,13,1.5],[20,-36,8,1.3]]){
    box(publicSpace,flush,x,.29,z,w,.36,d);
    box(publicSpace,soil,x,.46,z,w-.15,.032,d-.16);
    const alongRoad=w>d;
    for(let j=.14;j<sample;j+=.42+leaves()*.32){
      const dist=(j/sample-.5)*Math.max(w,d);
      const px=x+(alongRoad?dist:(leaves()-.5)*w*.65);
      const pz=z+(alongRoad?(leaves()-.5)*d*.6:dist);
      const yy=.518+leaves()*.11;
      planting(publicSpace,px,yy,pz,.257+leaves()*.21,.142+leaves()*.114,.26+leaves()*.14);
    }
    const n=Math.max(1,Math.floor(Math.max(w,d)/(w<2?2.91:4)));
    for(let j=0;j<n;j++){
      const f=(j+.5)/n-.5;
      tree(publicSpace,x+f*(w-.8),.4,z+f*(d-.7),w<2?7.91+1.04*Math.cos(z+j*4.81):Math.max(w,d)*.28+2,j+Math.ceil(x+120),w<2?"palm":"broadleaf");
    }
  }
  for(let i=0;i<16;i++){
    const x=-90+i*12.6,z=54+Math.sin(i*.59)*1.3;
    if(i>11) continue;
    box(promenade,quartzTones[i%5],x,.25,z,1.4,.31,.72);
    box(promenade,topRail,x,.45,z,1.45,.11,.75);
  }
  for(const [x,z] of [[-81,57],[-67,60],[-42,61],[-14,65],[18,63],[54,63],[79,43],[98,29],[117,9]]){
    round(promenade,boardwalkMetal,x,2.15,z,.075,4.05);
    box(promenade,lit,x,4.15,z,.42,.07,.29);
  }
  {
    const angle=.045;
    const kube=local(promenade,43.95,65.18,angle);
    const metal=mat(0xcaad77,{metalness:.48,roughness:.43});
    kube.box(dark,0,.36,0,3.61,.42,3.39);
    kube.box(metal,0,1.84,-.04,3.76,3.0,3.54);
    kube.box(warmMetal,0,1.94,1.75,3.26,1.26,.038);
    kube.box(metal,0,2.67,2.27,3.74,.069,1.27);
    kube.box(brightMetal,0,1.33,1.92,3.45,.14,.53);
    for(const x of [-1.61,1.63]) kube.box(warmMetal,x,1.98,1.99,.06,1.31,.062);
    kube.box(lit,0,.54,1.73,3.65,.037,.045);
    const sign=kube.point(0,2.97,1.75);
    blankShop(promenade,sign.x,sign.y,sign.z,2.9,.38,angle,"KUBE","#373a35");
    for(const [x,z,h] of [[-4.4,.12,.45],[-5.4,1.28,.31],[-3.7,1.47,.65],[-5.82,-.13,.42],[-4.45,2.46,.37]]){
      kube.box(dark,x,.17+h*.5,z,1.07,h,.97);
    }
  }

  {
    // Let the studio water meet the actual shore and fade beyond the boardwalk.
    const ripple=texture(512,512,(ctx,w,h)=>{
      const pixels=ctx.createImageData(w,h);
      const rand=random(76),smooth=T.MathUtils.smoothstep;
      for(let j=0;j<h;j++) for(let i=0;i<w;i++){
        const u=i/(w-1),v=1-j/(h-1),k=(j*w+i)*4;
        const r=Math.sin(v*325+u*335+Math.sin(u*41-v*24)*2.4)
          +Math.sin(u*198-v*523)*.32+(rand()-.5)*.55;
        pixels.data[k]=26+r*2;
        pixels.data[k+1]=65+r*4;
        pixels.data[k+2]=74+r*4;
        pixels.data[k+3]=232*smooth(Math.min(u,1-u),0,.135)*(1-smooth(v,.28,1));
      }
      ctx.putImageData(pixels,0,0);
    });
    ripple.wrapS=ripple.wrapT=T.ClampToEdgeWrapping;
    const waterline=[[-125,56],...seasidePoints,[161,-67]];
    const positions=[],uv=[],indices=[];
    for(let i=0;i<waterline.length;i++){
      const [x,z]=waterline[i],a=waterline[Math.max(0,i-1)],b=waterline[Math.min(waterline.length-1,i+1)];
      const outward=v(a[1]-b[1],0,b[0]-a[0]).normalize();
      for(const offset of [-3,111]){
        positions.push(x+offset*outward.x,-1.01,z+offset*outward.z);
        uv.push(i/(waterline.length-1),offset===-3?0:1);
      }
      if(i){
        const n=i*2;
        indices.push(n-2,n-1,n,n,n-1,n+1);
      }
    }
    const seaGeometry=new T.BufferGeometry();
    seaGeometry.setAttribute("position",new T.Float32BufferAttribute(positions,3));
    seaGeometry.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    seaGeometry.setIndex(indices);
    mesh(water,seaGeometry,new T.MeshBasicMaterial({map:ripple,transparent:true,depthWrite:false,side:T.DoubleSide}));
  }

  // The orthophoto locates the roof edges. LAAB's overhead photographs show
  // the lawn, green roofs and tree planters within each of the two terraces.
  const bohemian=group("k11_7f_bohemian_garden",gardens);
  const nature=group("k11_8f_nature_discovery_park",gardens);
  const playGarden=group("k11_7f_playground_planting",bohemian);
  const cafeGarden=group("k11_7f_cafe_planting",bohemian);
  const bohoY=30.31,natureY=35.43;
  const bohoEdge=contour([[-48,-6],[-39,-12],[-31,-17],[-12,-20],[14,-21],[23,-19],
    [23,-10],[21,-1],[17,1],[9,1],[9,27],[6,32],[-11,33],[-36,34],[-45,31],[-48,23]],2.05);
  volume(bohemian,paver,bohoEdge,29.78,bohoY);
  edgeRail(bohemian,bohoEdge,bohoY,(x,z)=>!(x<-41&&z>-9&&z<15)&&!(z>27&&x>-40&&x<6));
  // Main lawn boundary read from the registered orthophoto. The two smaller
  // turfs belong to the cafe terrace beyond the planted roofs.
  const lawn=contour([[-34.65,1.4],[-32.33,-2.3],[-24.13,-4.4],[-13.15,-4.9],[-4.4,-4.38],
    [2.85,-2.5],[5.45,.15],[5.95,3.44],[2.35,7.44],[-6.48,10.02],[-19.4,10.48],
    [-29.12,8.79],[-33.7,5.73]],3.35);
  function lawnInset(p,outline,y){
    volume(p,turf,outline,y,y+.076);
    band(p,coping,outline,[y+.053,.21],[y+.097,-.022]);
  }
  lawnInset(bohemian,lawn,bohoY);

  const natureEdge=contour([[47,-22],[56,-21.2],[62,-21.2],[74,-20.4],[78.8,-17.1],
    [83.2,-12.1],[84.1,-4.4],[84,2],[79.5,4.7],[74.6,5.6],[68.8,8.0],[63.5,10.7],
    [56.4,13.0],[47.4,16.8],[42.5,16.4],[43.0,10],[43.4,3.7],[44.8,-3],[45.8,-11],[46.4,-17]],1.05);
  volume(gardens,deeperGlass,natureEdge,30.22,35.06,[],deck);
  grid(gardens,natureEdge,30.31,34.85);
  volume(nature,stone,natureEdge,35.06,natureY,[],paver);
  cladding(nature,natureEdge,35.09,.34);
  edgeRail(nature,natureEdge,natureY,(x,z,e)=>e.nz>0.26||e.nx>.52);

  const terraceTimberMap=texture(512,512,(ctx,w,h)=>{
    const rng=random(887);
    ctx.fillStyle="#6c5945";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=9) for(let x=-64;x<w;x+=64){
      const xx=x+(y/9%4)*16;
      const shade=108+Math.floor(rng()*40);
      ctx.fillStyle=`rgb(${shade+18},${shade},${shade-23})`;
      ctx.fillRect(xx,y,63.4,8.65);
      for(let i=0;i<10;i++){
        ctx.fillStyle=i%3===0?"#e2c7a04b":"#4a3a282c";
        ctx.fillRect(xx+rng()*7,y+rng()*8.3,46+rng()*11,.31);
      }
      if(y%2===0){
        ctx.fillStyle="#4d463a";ctx.fillRect(xx+2.1,y+2,.57,.62);ctx.fillRect(xx+2.1,y+6,.57,.62);
      }
    }
  });
  const terraceTimber=mat(0xbdad93,{map:terraceTimberMap,bumpMap:terraceTimberMap,bumpScale:.018});
  function deckPath(p,points,width,y,finish=terraceTimber){
    const curve=new T.SplineCurve(points.map(([x,z])=>new T.Vector2(x,z)));
    const path=curve.getPoints(23).map(q=>[q.x,q.y]);
    strip(p,path,width+.12,y-.02,y+.009,brightMetal);
    strip(p,path,width,y+.007,y+.042,finish);
  }
  // The playground, covered approach and Ovals occupy the landward terrace.
  const playSurface=mat(0x2b776e);
  const playInlays=[0x3f997b,0xd69b49,0xb86e46,0x7daa63].map(color=>mat(color));
  const playEdge=contour([[-18.8,-13],[-15.8,-15.6],[-10.2,-17.2],[-3.0,-16.9],[1.5,-15.7],
    [4.1,-13.2],[4.3,-10.3],[.6,-9.3],[-5.8,-10.6],[-12.24,-8.16],[-17.65,-9.9]],1.8);
  volume(bohemian,playSurface,playEdge,bohoY,bohoY+.031);
  volume(bohemian,playInlays[0],contour([[-15.9,-14.5],[-9.7,-16.3],[-6.97,-15.45],[-5.76,-13.77],
    [-1.56,-13.18],[1.39,-14.25],[2.97,-12.72],[2.1,-10.8],[-1.68,-10.42],[-5.48,-11.31],
    [-9.2,-11.39],[-12.2,-10.07],[-15.8,-10.81]],.77),bohoY+.031,bohoY+.038);
  for(const [x,z,rx,rz,index] of [
    [-15,-12.6,2.2,1.45,1],[-9.3,-10.9,1.49,.67,2],[-3.1,-15.58,2.24,.91,1],[1.52,-11.93,1.16,.83,3]
  ]) volume(bohemian,playInlays[index],ellipse(x,z,rx,rz),bohoY+.038,bohoY+.044);
  {
    const peacock=local(bohemian,-9.6,-13.15,.24);
    const blue=mat(0x265f71),turquoise=mat(0x3b8b86),lime=mat(0x839c48);
    const cageRim=mat(0x797d75,{metalness:.36,roughness:.4});
    const slide=mat(0xbdc4bf,{metalness:.64,roughness:.26});
    const low=bohoY+.14;
    const cage=ellipse(-9.6,-13.15,1.17,.96);
    volume(bohemian,warmMetal,cage,low-.11,low);
    volume(bohemian,warmMetal,cage,low+2.73,low+2.83);
    for(let i=0;i<36;i++){
      const angle=i*Math.PI/18;
      const a=Math.cos(angle)*1.15,b=Math.sin(angle)*.93;
      peacock.box(cageRim,a,low+1.31,b,.039,2.66,.042);
    }
    for(let i=0;i<15;i++){
      const u=(i-7)/7;
      const a=u*1.94,r=1-u*u*.52;
      beam(bohemian,[blue,turquoise,lime][i%3],
        peacock.point(a*.29,low+2.33,-.65),peacock.point(a,low+2.62+3.94*r,-1.15-.8*r),.184,.119);
    }
    peacock.box(blue,.01,low+3.13,.48,.78,.64,1.55);
    beam(bohemian,turquoise,peacock.point(.03,low+3.2,.95),peacock.point(.03,low+4.43,1.2),.32,.33);
    const head=peacock.point(.03,low+4.49,1.25);
    inst(bohemian,twig,blue,head.x,head.y,head.z,.28,.237,.325);
    const chute=Array.from({length:30},(_,i)=>{
      const u=i/29,phase=u*Math.PI*3.1;
      return peacock.point(1.52*Math.sin(phase),low+2.8-u*2.58,1.65-1.48*Math.cos(phase)+u*1.1);
    });
    mesh(bohemian,new T.TubeGeometry(new T.CatmullRomCurve3(chute),42,.24,8,false),slide);
  }
  function ovalShelter(x,z,rx,rz){
    const rings=[0,1].map(s=>ellipse(x,z,rx+s*.33,rz+s*.33));
    const glazed=mat(0x608589,{metalness:.3,roughness:.26,transparent:true,opacity:.81});
    const slats=mat(0x584336,{roughness:.66});
    for(let i=0;i<48;i++){
      const [x0,z0]=rings[0][i],[x1,z1]=rings[0][(i+1)%48];
      const [xx,zz]=rings[1][i];
      const y=bohoY+3.47+.31*Math.sin(i*Math.PI/24);
      const y1=bohoY+3.47+.31*Math.sin((i+1)*Math.PI/24);
      beam(bohemian,warmMetal,v(x0,y,z0),v(x1,y1,z1),.14,.115);
      if(i%4===0){
        beam(bohemian,warmMetal,v(xx,y-.23,zz),v(x0,y,z0),.056,.049);
        sprig(bohemian,x0,y+.061,z0,.47,.30,.47,0,i*.738);
      }
      if(i%12===0){
        const foot=v(x+(x0-x)*.48,bohoY,z+(z0-z)*.48);
        beam(bohemian,warmMetal,foot,v(x0,y,z0),.124,.128,cylinder);
        const [tx,tz]=rings[0][(i+5)%48];
        beam(bohemian,warmMetal,foot.clone().lerp(v(x0,y,z0),.47),v(tx,y,tz),.074,.073,cylinder);
      }
    }
    for(const side of [-1,1]){
      const outline=contour([[x+.68*side,z-rz*.878],[x+rx*.48*side,z-rz*.78],
        [x+rx*.83*side,z-rz*.5],[x+rx*.93*side,z],[x+rx*.81*side,z+rz*.5],
        [x+rx*.49*side,z+rz*.78],[x+.68*side,z+rz*.878]],.27);
      volume(bohemian,glazed,outline,bohoY+3.43,bohoY+3.49);
    }
    for(let i=-4;i<=4;i++){
      const zz=z+i*rz*.186;
      box(bohemian,warmMetal,x,bohoY+3.46,zz,2*rx*Math.sqrt(1-(i*.186)**2),.077,.065);
      for(let j=0;j<4;j++) box(bohemian,slats,x,bohoY+3.487,zz+j*.115,1.30,.042,.028);
    }
  }
  ovalShelter(-34.7,-8.1,3.57,4.55);
  ovalShelter(-39.4,-1.8,2.71,4.10);
  deckPath(bohemian,[[-44,-3.6],[-42,-8.4],[-40,-11.9],[-35,-14.8],[-25,-17.8],[-14,-19]],1.62,bohoY+.02);
  const lawnWalk=contour([[-36.05,1.4],[-33.66,-3.56],[-24.38,-5.83],[-13.21,-6.37],[-3.81,-5.78],
    [3.61,-3.99],[6.76,-.51],[7.35,3.63],[3.04,8.67],[-6.19,11.4],[-19.49,11.77],
    [-29.63,10.13],[-34.88,6.7]],3.3);
  volume(bohemian,terraceTimber,lawnWalk,bohoY,bohoY+.04,[lawn]);
  const leafLitterMap=texture(256,256,(ctx,w,h)=>{
    const rng=random(1014);
    ctx.fillStyle="#626434";ctx.fillRect(0,0,w,h);
    for(let i=0;i<4800;i++){
      const x=rng()*w,y=rng()*h,shade=Math.round(rng()*40);
      ctx.fillStyle=`rgba(${74+shade},${82+shade},${38+shade},.37)`;
      ctx.beginPath();
      ctx.ellipse(x,y,.5+rng()*2.7,1.6+rng()*4,rng()*Math.PI,0,Math.PI*2);
      ctx.fill();
    }
  });
  const gardenSoil=mat(0x83905c,{map:leafLitterMap,bumpMap:leafLitterMap,bumpScale:.03});
  const flowers=[0xb16f8d,0xb8995e,0xa68bab,0xd3bc8c].map(color=>mat(color));
  function bed(p,outline,y,dense=true,rise=.239,clear=()=>false){
    const edge=contour(outline,.88);
    const top=y+rise;
    const woodland=p===nature;
    volume(p,woodland||dense?gardenSoil:soil,edge,y-.04,top);
    face(p,coping,edge,y,top-.039);
    band(p,coping,edge,[top-.035,.035],[top+.016,.052]);
    hedge(p,edge,top+.076,dense?.44:.58,undefined,true);
    const minX=Math.min(...edge.map(([x])=>x)),maxX=Math.max(...edge.map(([x])=>x));
    const minZ=Math.min(...edge.map(([,z])=>z)),maxZ=Math.max(...edge.map(([,z])=>z));
    const step=woodland?.88:dense?1.16:1.73;
    for(let z=minZ+.41;z<maxZ;z+=step){
      for(let x=minX+.39;x<maxX;x+=step){
        const px=x+(leaves()-.5)*step*.42,pz=z+(leaves()-.5)*step*.42;
        let inside=false;
        for(let i=0;i<edge.length;i++){
          const [ax,az]=edge[i], [bx,bz]=edge.at(i-1);
          if((az>pz)!==(bz>pz)&&px<(bx-ax)*(pz-az)/(bz-az)+ax) inside=!inside;
        }
        if(!inside||clear(px,pz)) continue;
        const r=.31+leaves()*.29,kind=leaves()>.6?2:0;
        if(woodland){
          planting(p,px,top+r*.31,pz,r*1.2,r*.99,r);
          planting(p,px+r*.3,top+r*.27,pz-r*.3,r*.80,r*.67,r*.89);
          if(leaves()>.74){
            for(let i=0;i<4;i++){
              const dx=Math.sin(i*2.4)*r*.35,dz=Math.cos(i*2.4)*r*.35;
              const bloom=flowers[Math.floor(leaves()*flowers.length)];
              inst(p,twig,bloom,px+dx,top+.18+leaves()*.16,pz+dz,.093,.061,.08,i);
            }
          }
        }else{
          inst(p,twig,foliage[kind+1],px,top+r*.33,pz,r,r*.38,r*.84,leaves()*7);
          sprig(p,px,top+.07+r*.25,pz,r*1.08,r*.63,r,kind,leaves()*7);
        }
      }
    }
  }
  for(const outline of [
    [[-46,-8],[-39,-12],[-36,-12.5],[-39,-9.7],[-42,-5.6],[-45,-2.2]],
    [[-36,-14.6],[-31,-17.4],[-23,-19.3],[-9.6,-19.8],[2.6,-19.7],[6.3,-18.9],[6.4,-17.6],
      [-6.8,-17.7],[-15.2,-18.0],[-24.2,-17.39],[-32.5,-15.52]],
    [[-47,8.6],[-43.8,10.2],[-42.7,14.9],[-44.0,20.2],[-46.2,21.1]],
    [[-44.5,20],[-41.6,21.2],[-40.4,24.8],[-43.9,25.7],[-46,22.0]],
    [[-32.3,18.0],[-28.4,16.1],[-25.6,16.7],[-26.0,19.0],[-29.0,20.5],[-32,20.4]],
    [[-19.77,-10.7],[-17.84,-11.03],[-16.42,-9.56],[-16.76,-8.1],[-18.76,-8.45]]
  ]) bed(bohemian,outline,bohoY,false);

  // The playground approach runs under a glazed gallery. The planting
  // wraps its lawn-side edge, then forks around the small oval island.
  const gallery=local(playGarden,1.22,-7.34,.078);
  const galleryWidth=11.54,galleryDepth=2.70;
  const galleryGlass=mat(0x779ca4,{transparent:true,opacity:.73,depthWrite:false,metalness:.24,roughness:.31});
  // The curved bronze return is bevelled in Blender. Repeat a single rib
  // along the registered axis and keep every foot on the existing 7/F deck.
  const archMaterial=mat(0x86533b,{metalness:.31,roughness:.43});
  const galleryArch=far?null:window.makeGardenRib(T);
  for(let j=0;j<=8;j++){
    const x=(j/8-.5)*galleryWidth;
    const foot=gallery.point(x,bohoY+.037,0);
    if(galleryArch)inst(playGarden,galleryArch,archMaterial,foot.x,foot.y,foot.z,1,1,1,.078);
    else{
      for(const side of [-1,1])gallery.box(archMaterial,x,bohoY+1.45,side*1.335,.14,2.82,.14);
      gallery.box(archMaterial,x,bohoY+2.86,0,.14,.16,2.82);
    }
    if(j===8)continue;
    const mid=x+galleryWidth/16;
    for(const side of [-1,1]){
      gallery.box(glassFrame,mid,bohoY+2.33,side*1.335,1.42,.084,.069);
      if(!far){
        gallery.box(galleryGlass,mid,bohoY+1.2,side*1.335,1.29,2.23,.027);
        for(let i=-1;i<=1;i++)gallery.box(bronze,mid+i*.349,bohoY+1.19,side*1.34,.031,2.23,.048);
      }
    }
  }
  const glassPath=[[-1.335,2.36],[-1.289,2.59],[-1.159,2.784],[-.965,2.914],[-.735,2.96],
    [.735,2.96],[.965,2.914],[1.159,2.784],[1.289,2.59],[1.335,2.36]];
  for(let j=1;j<glassPath.length;j++){
    const [a,b]=glassPath[j-1],[c,d]=glassPath[j],pt=gallery.point(0,bohoY+.037+(b+d)/2,(a+c)/2);
    const rot=new T.Quaternion().setFromEuler(new T.Euler(-Math.atan2(d-b,c-a),.078,0,"YXZ"));
    inst(playGarden,unit,galleryGlass,pt.x,pt.y,pt.z,galleryWidth,.034,Math.hypot(c-a,d-b),0,rot);
  }
  gallery.box(terraceTimber,0,bohoY+.026,0,galleryWidth,.048,2.55);
  bed(playGarden,[[-4.75,-5.80],[-1.50,-5.73],[2.65,-5.70],[6.3,-5.43],[8.86,-4.1],
    [10.0,-3.98],[11.22,-4.55],[11.2,-3.52],[9.15,-2.75],[7.06,-3.42],
    [4.57,-4.01],[.25,-4.67],[-3.6,-4.78]],bohoY,true,.34);
  bed(playGarden,ellipse(14.05,-5.49,2.82,1.61),bohoY,true,.32);
  deckPath(playGarden,[[7.78,-3.85],[10.16,-3.52],[12.12,-3.09],[14.73,-3.31],
    [17.51,-4.27],[17.71,-6.13],[15.99,-7.86],[13.07,-8.01],[10.77,-6.67]],1.22,bohoY+.013,paver);
  bed(playGarden,[[13.55,-1.99],[16.75,-2.36],[18.76,-3.28],[19.37,-4.98],
    [19.65,-8.87],[20.6,-11.19],[21.5,-10.86],[21.15,-4.00],
    [20.25,-2.13],[17.1,-1.1],[13.37,-1.18]],bohoY,true,.29);
  bed(playGarden,[[8.36,-17.37],[11.49,-17.03],[11.53,-13.0],[10.22,-12.00],[8.91,-13.39]],bohoY,true,.34);
  const bohoTrees=[
    [-42.7,-7.6,2.85],[-31.2,-16.95,2.51],[-24.9,-18.4,2.08],
    [-44.3,15.3,3.20],[-42.7,23.0,3.44],[-18.23,-9.68,2.64]
  ];
  for(const [x,z,h] of bohoTrees) tree(bohemian,x,bohoY+.23,z,h,Math.round(211+x*4-z));
  for(const [x,z,h,rise] of [[10.32,-15.42,2.86,.34],[3.92,-4.97,3.55,.34],
    [-.56,-5.12,3.02,.34],[20.30,-6.59,2.55,.29]]){
    tree(playGarden,x,bohoY+rise,z,h,Math.round(211+x*4-z));
  }
  // The oblique photo shows that the two lawn trees are staggered in depth.
  const lawnTrees=group("k11_7f_east_lawn_trees",bohemian);
  for(const [x,z,height,seed,spread] of [[-.61,2.91,4.62,152,1.33],[2.16,.52,3.62,183,.89]]){
    tree(lawnTrees,x,bohoY+.076,z,height,seed,"broadleaf",spread);
    for(const angle of [0,2.094,4.188]){
      beam(lawnTrees,warmMetal,v(x+Math.cos(angle)*.67,bohoY+.10,z+Math.sin(angle)*.67),
        v(x,bohoY+1.12,z),.036,.036,cylinder);
    }
  }

  // Low green roofs and the covered café on the harbour side of the lawn.
  const plantedCap=mat(0x889750,{map:leafLitterMap,bumpMap:leafLitterMap,bumpScale:.032});
  function plantedRoof(p,points,base,height){
    const outline=contour(points,.53);
    const top=base+height;
    volume(p,flush,outline,base,top);
    const x=points.reduce((sum,q)=>sum+q[0],0)/points.length;
    const z=points.reduce((sum,q)=>sum+q[1],0)/points.length;
    const inset=contour(shrink(points,x,z,.57,.66),.44);
    volume(p,plantedCap,inset,top-.012,top+.071);
    if(!far){
      // Shallow sedum plugs form irregular runs inside the existing coping.
      // Keep their tops inside the surveyed parapet profile.
      edges(inset,e=>{
        for(let k=.23;k<e.l-.15;k+=.35){
          const x=e.x+e.ux*k-e.nx*.21,z=e.z+e.uz*k-e.nz*.21;
          inst(p,ivy,ivyMat[Math.floor(detailSeed()*4)],x,top+.076,z,.225,.059,.22,k);
        }
      });
    }
    band(p,coping,outline,[top-.035,.028],[top+.14,.019]);
  }
  plantedRoof(bohemian,[[-27.9,-16.1],[-21.6,-16.62],[-21.45,-11.45],[-27.75,-10.95]],bohoY,2.43);
  plantedRoof(bohemian,[[12.25,-18.05],[20.35,-17.9],[19.9,-10.22],[12.27,-10.34]],bohoY,2.62);
  plantedRoof(bohemian,[[-22.2,11.83],[-16.0,12.16],[1.3,10.61],[1.3,14.1],[-8.5,14.2],
    [-8.7,18.7],[-22.4,18.5],[-22.4,15.9],[-25.2,15.8],[-25.0,13.5],[-22.2,13.5]],bohoY,1.47);
  plantedRoof(bohemian,[[-17.9,11.25],[-12.0,11.25],[-12.0,12.55],[-2.0,12.55],
    [-2.0,15.3],[-10,15.3],[-10,17.5],[-17.9,17.5]],bohoY+1.44,.83);
  plantedRoof(bohemian,[[1.15,8.15],[7.15,8.2],[7.15,18.95],[2.25,18.95],[1.15,17.6]],bohoY,2.51);
  const cafeLawn=contour([[-7.0,22.65],[-5.55,20.6],[-1.7,19.85],[2.2,20.45],[3.7,22.1],
    [2.81,23.85],[2.1,26.2],[-1.15,26.65],[-4.4,25.9],[-6.78,26.1]],1.25);
  lawnInset(cafeGarden,cafeLawn,bohoY+.075);
  bed(cafeGarden,[[2.65,20.4],[4.86,19.7],[5.29,22.0],[4.7,26.4],[2.9,26.8],[3.2,24.4],[3.75,22.3]],bohoY,true);
  bed(cafeGarden,[[-6.65,25.4],[-4.35,25.83],[-1.9,26.45],[-2.1,27.42],[-6.9,27.34],[-7.6,26.0]],bohoY,true);
  const tableLawn=contour([[-36.1,16.65],[-34.1,16.55],[-32.28,18.18],[-31.34,21.21],
    [-31.79,23.18],[-33.91,23.02],[-35.99,21.25],[-36.72,18.63]],1.17);
  lawnInset(cafeGarden,tableLawn,bohoY+.039);
  round(cafeGarden,brightMetal,-33.95,bohoY+.73,19.96,.74,.09);
  round(cafeGarden,warmMetal,-33.95,bohoY+.44,19.96,.12,.53);
  for(let i=0;i<7;i++){
    const angle=i*Math.PI*2/7;
    box(cafeGarden,coping,-33.95+1.48*Math.cos(angle),bohoY+.27,19.96+2.13*Math.sin(angle),.40,.36,.43,angle);
  }
  for(let i=0;i<5;i++){
    const z=11.4+i*.86,top=bohoY+.11+(4-i)*.105;
    for(const [x,w] of [[-38.3,7.2],[-27.8,4.3]]){
      box(bohemian,deck,x,(top+bohoY)/2,z,w,top-bohoY,.82);
      box(bohemian,deeperGlass,x,top+.028,z-.10,w-.20,.027,.55);
      box(bohemian,coping,x,top+.053,z+.27,w,.072,.123);
      for(const offset of [-w*.28,w*.15]){
        round(cafeGarden,soil,x+offset,top+.126,z,.24,.20);
        planting(cafeGarden,x+offset,top+.29,z,.41,.43,.39);
      }
    }
  }
  bed(cafeGarden,[[-29.08,18.35],[-27.23,17.95],[-26.13,19.88],[-27.04,21.33],[-29.66,20.14]],
    bohoY,true,.38);
  tree(cafeGarden,-27.81,bohoY+.38,19.56,3.54,210,"broadleaf",1.24);
  const cafeOutline=contour([[-34.2,22.1],[-32.2,19.2],[-25.2,17.5],[-18.2,18.1],[-12.1,18.3],
    [-6.4,15.1],[-.3,14.1],[-.1,15.3],[-8.2,21.1],[-10.8,22.9],[-9.55,26.45],[-33.3,26.45]],.72);
  volume(bohemian,terraceTimber,cafeOutline,bohoY,bohoY+.04);
  const cafeGlass=mat(0x587c83,{metalness:.22,roughness:.25,transparent:true,opacity:.8,depthWrite:false,side:T.DoubleSide});
  const cafeHexagons=[[-32.2,23.6,2.05],[-29.05,20.6,2.15],[-25.7,19.0,2.15],[-22.2,19.9,2.1],
    [-18.8,20.3,1.99],[-15.4,20.5,2.11],[-12,19.8,1.97],[-8.45,17.5,2.10],[-4.9,15.76,1.97],
    [-29.1,24.07,1.83],[-26,24.29,1.9],[-22.83,24.2,1.83],[-19.59,24.18,1.94],
    [-16.44,24.02,1.84],[-13.28,24.03,1.90],[-10.39,23.1,1.71],[-1.85,14.52,1.15]];
  const cafePanels=[];
  for(const [x,z,r] of cafeHexagons){
    const outline=Array.from({length:6},(_,i)=>[x+Math.cos(.36+i*Math.PI/3)*r,z+Math.sin(.36+i*Math.PI/3)*r*.91]);
    const y=bohoY+2.78+r*.13;
    const drain=v(x-.39,y-.37,z+.28);
    edges(outline,({x,z,xx,zz})=>{
      const a=v(x,y,z),b=v(xx,y,zz);
      beam(bohemian,brightMetal,a,b,.071,.108);
      beam(bohemian,warmMetal,a,drain,.048,.078);
      cafePanels.push(...a.toArray(),...drain.toArray(),...b.toArray());
    });
    beam(bohemian,warmMetal,v(drain.x,bohoY,drain.z),drain,.128,.128,cylinder);
  }
  const cafeCanopy=new T.BufferGeometry();
  cafeCanopy.setAttribute("position",new T.Float32BufferAttribute(cafePanels,3));
  cafeCanopy.computeVertexNormals();
  mesh(bohemian,cafeCanopy,cafeGlass);

  const lowerTerraces=group("k11_setback_roof_planting",gardens);
  plantedRoof(lowerTerraces,[[-49.4,40.5],[-44,40.6],[-31.7,47.9],[-35.3,49],[-48.1,47.1]],30.08,.78);
  plantedRoof(lowerTerraces,[[50.9,-46.0],[69.1,-46.7],[72.6,-43.4],[72.8,-36.55],
    [63.8,-36.25],[63.8,-34.75],[51.3,-35.05]],30.29,5.77);
  plantedRoof(lowerTerraces,[[51.3,-35.4],[60.2,-35.4],[60.7,-26.6],[52.1,-26.75]],30.31,4.16);
  plantedRoof(lowerTerraces,[[56.45,-32.55],[64.25,-32.55],[64.6,-26.25],[56.75,-26.0]],34.42,1.06);
  plantedRoof(lowerTerraces,[[68.9,-34.6],[73.7,-35.4],[74.9,-30.7],[75.1,-25.6],
    [67.8,-24.8],[67.4,-28.15],[68.5,-28.34]],30.31,4.77);
  bed(bohemian,[[-41.2,27.1],[-31,27.28],[-18,27.8],[-4.2,27.55],[4.45,27.1],[4.35,28.12],
    [-9.5,28.69],[-26,28.58],[-40.4,28.14]],bohoY,false,.40);
  const seatingDeck=contour([[-41.7,28.57],[-34.4,28.75],[-21,28.9],[-5.2,28.8],[5.9,28.16],
    [5.55,30.54],[-3.95,31.3],[-22,31.6],[-37.6,31.44],[-40.75,30.47]],.47);
  volume(bohemian,terraceTimber,seatingDeck,bohoY-.04,bohoY+.036);
  for(const [x,z,height,wing] of [[-35.62,29.63,2.65,3.2],[-27.06,29.82,2.87,0],
    [-19.05,29.90,3.13,2.74],[-13.46,29.90,2.75,0],[-4.13,29.62,3.29,3.68]]){
    const planter=[[x-.91,z-.89],[x+.84,z-.89],[x+.93,z+.36],[x+.93+wing,z+.36],
      [x+.93+wing,z+.96],[x-.94,z+.96]];
    bed(cafeGarden,planter,bohoY,true,.43);
    tree(cafeGarden,x,bohoY+.43,z-.14,height,Math.round(739+x*3),"broadleaf",1.18);
    if(wing) box(cafeGarden,coping,x+1.8,bohoY+.31,z-.34,1.29,.09,.79);
  }
  // The long harbour terrace below the café is visible in the district
  // aerial. Two paths separate its skylight, central planting and edge beds.
  const harbourTerrace=group("k11_harbour_terrace_planting",lowerTerraces);
  const harbourY=31.31;
  const harbourRoof=contour([[-25.6,36.9],[-16.4,36.8],[-16.2,38.4],[-6,38.3],
    [-6,37.1],[20.9,37.4],[23.2,40.5],[21.7,45.9],[18.9,49.44],[-22.9,49.74],
    [-26.0,46.04]],1.10);
  volume(harbourTerrace,flush,harbourRoof,30.08,harbourY,[],coping);
  const harbourPlanting=[[-12.8,40.76],[-8.0,40.76],[-8.0,44.1],[15.96,44.1],[15.96,42.67],
    [19.67,42.67],[20.23,45.88],[18.60,47.63],[7.4,47.61],[7.4,46.95],
    [-8.8,47.10],[-8.8,47.85],[-13.18,47.85]];
  bed(harbourTerrace,harbourPlanting,harbourY,true,.38);
  for(const outline of [
    [[-24.87,40.83],[-22.82,40.1],[-21.59,40.55],[-21.56,44.21],[-24.49,44.52]],
    [[-23.55,46.23],[-21.38,45.3],[-16.05,45.26],[-16.07,47.65],[-21.68,48.22]],
    [[-14.18,37.44],[-7.3,37.42],[-7.3,38.53],[-14.18,38.61]],
    [[-4.30,37.55],[3.95,37.55],[3.95,38.62],[-4.30,38.62]],
    [[7.3,37.97],[14.15,38.08],[14.15,39.45],[7.3,39.30]],
    [[16.35,39.15],[19.42,39.61],[20.36,41.29],[18.97,41.66],[16.40,41.62]]
  ]) bed(harbourTerrace,outline,harbourY,true,.31);
  for(const [x,z,h,kind] of [[-23.25,42.11,2.19],[-21.76,46.97,2.03],[-11.22,45.80,2.33],
    [-5.41,45.71,2.37],[.13,45.68,2.66,"palm"],[5.63,45.88,2.05],
    [11.78,46.29,2.41],[17.74,45.47,2.19],[18.83,40.77,2.11]]){
    tree(harbourTerrace,x,harbourY+.38,z,h,Math.round(701+x*2),kind);
  }
  const roofGlazing=mat(0x566e6c,{map:glassMap,metalness:.29,roughness:.32});
  box(harbourTerrace,stone,-.76,harbourY+.132,41.83,23.16,.264,3.24);
  for(let i=0;i<12;i++){
    const x=-11.4+i*1.93;
    box(harbourTerrace,roofGlazing,x,harbourY+.287,41.83,1.84,.091,2.73);
    box(harbourTerrace,glassFrame,x-.94,harbourY+.342,41.83,.061,.061,2.81);
  }
  for(const z of [40.44,41.83,43.22]){
    box(harbourTerrace,brightMetal,-.76,harbourY+.352,z,23.17,.050,.064);
  }
  for(const outline of [
    [[-68.8,7],[-66.05,5.6],[-65,12],[-66.8,17.3],[-68.45,19.45]],
    [[-68.8,21.5],[-66.5,21.0],[-65.25,24],[-66.5,29],[-69.3,31.25]],
    [[-64.3,28.2],[-59.2,22.5],[-57.8,23.5],[-59.2,26.9],[-62.7,30.7],[-64.9,31.4]]
  ]) bed(lowerTerraces,outline,35.39,false);

  // Rectified aerial control points in the podium's X/Z frame:
  // the stepped green roofs are west of the Conservatory, the sunlit crop
  // beds east of it, and the two walled gardens on the Salisbury Road side.
  const greenhouse={x:61.36,z:-3.72,angle:-Math.PI/2+.018,w:12.77,d:8.62};
  const gardenWalk=mat(0xc1b9a7,{map:stoneMap,bumpMap:stoneMap,bumpScale:.015});
  const gardenWall=mat(0xd0c9b5,{map:stoneMap,bumpMap:stoneMap,bumpScale:.022});
  const serviceRoofs=[
    {perimeter:[[44.05,1.4],[46.25,-9.17],[51.33,-9.62],[51.48,-4.64],[50.1,-2.21],
      [50.27,3.45],[52.38,4.32],[51.97,12.24],[49.51,14.05],[43.91,13.28]],height:2.44},
    {perimeter:[[51.65,-10.02],[55.55,-10.19],[55.71,2.38],[54.62,3.45],[52.65,3.16],
      [52.19,-3.1],[51.56,-4.7]],height:2.94},
    {perimeter:[[45.33,-7.90],[48.48,-8.15],[48.31,-4.95],[45.09,-4.77]],height:3.03},
    {perimeter:[[44.33,4.07],[48.19,3.27],[48.08,7.28],[44.12,8.06]],height:3.19}
  ];
  const plantRoomCaps=group("k11_8f_green_service_roofs",nature);
  for(const {perimeter,height} of serviceRoofs) plantedRoof(plantRoomCaps,perimeter,natureY,height);
  // A narrow passage separates the green-roof blocks from the Conservatory.
  deckPath(nature,[[49.7,-10.93],[54.8,-10.89],[57.12,-10.39],[56.44,-6.94],
    [56.48,-1.72],[56.47,2.65],[57.86,3.88],[64.02,3.47],[68.28,4.41],[72.62,3.78],
    [78.77,2.22],[81.4,2.50]],1.12,natureY+.011,gardenWalk);
  deckPath(nature,[[47.93,-11.53],[52.73,-11.46],[57.17,-11.16],[62.06,-11.23],[65.1,-11.85],
    [68.76,-12.51],[72.98,-11.29],[76.25,-10.85],[79.15,-9.51],[81.52,-6.31]],1.18,natureY+.012,gardenWalk);
  deckPath(nature,[[57.91,-12.02],[57.55,-15.43],[57.48,-18.65],[58.31,-21.58]],
    1.63,natureY+.012,gardenWalk);
  deckPath(nature,[[63.82,-10.94],[65.05,-8.29],[65.76,-2.83],[66.21,1.58],[68.01,3.11]],
    1.03,natureY+.017,gardenWalk);

  const farmEdge=contour([[65.78,-9.92],[67.35,-11.33],[69.28,-12.08],[71.1,-10.53],
    [73.81,-10.07],[76.82,-9.24],[78.2,-7.42],[78.32,-4.46],[77.72,-2.11],
    [78.59,-.95],[77.5,.51],[74.11,.97],[72.2,2.2],[68.9,2.56],[66.81,1.51]],1.28);
  const farm=group("k11_8f_east_crop_garden",nature);
  volume(farm,turf,farmEdge,natureY,natureY+.086);
  band(farm,gardenWall,farmEdge,[natureY+.067,.102],[natureY+.186,-.052]);
  const cropRows=[
    [67.75,-4.46,-1.53,.98,[2.38,2.32,1.58]],
    [69.78,-4.82,-1.55,1.04,[2.67,2.58,2.06]],
    [71.75,-4.72,-1.53,1.03,[2.56,2.51,1.96]],
    [73.71,-5.36,-1.52,.99,[2.31,2.41,1.91]],
    [75.56,-5.52,-1.48,.89,[2.25,1.91]]
  ];
  for(const [row,[x,z,angle,depth,sections]] of cropRows.entries()){
    const f=local(farm,x,z,angle), y=natureY+.086, gap=.46;
    let edge=-(sections.reduce((sum,width)=>sum+width,0)+gap*(sections.length-1))/2;
    for(const [index,width] of sections.entries()){
      const center=edge+width/2;
      f.box(gardenWall,center,y+.044,0,width,.088,depth);
      f.box(soil,center,y+.091,0,width-.105,.018,depth-.116);
      for(let a=edge+.19;a<edge+width-.15;a+=.31) for(const b of [-.23,.20]){
        const kind=(row+index)%3;
        const q=f.point(a,y+.18+leaves()*.13,b+(leaves()-.5)*.09);
        const radius=.13+leaves()*.10;
        inst(farm,twig,foliage[kind+1],q.x,q.y,q.z,radius*.8,radius*.62,radius*.77,a);
        sprig(farm,q.x,q.y+.035,q.z,radius*1.17,radius*1.34,radius*1.01,kind,a);
      }
      edge+=width+gap;
    }
  }

  // The glazed rectangle at the outside of the crop garden is a skylight.
  const skylight=local(nature,81.45,-.82,.014);
  skylight.box(coping,0,natureY+.21,0,3.84,.42,4.93);
  skylight.box(glassFrame,0,natureY+.451,0,3.48,.12,4.56);
  for(let i=0;i<6;i++){
    const z=-1.9+i*.76, y=natureY+.64+z*.053;
    skylight.box(transparentGlass,0,y,z,3.22,.087,.69);
    skylight.box(brightMetal,0,y+.075,z-.37,3.35,.054,.073);
    for(const x of [-1.61,0,1.61]) skylight.box(glassFrame,x,y+.061,z,.051,.058,.765);
  }

  const landwardGardens=[
    {
      height:.78,
      perimeter:[[46.72,-13.38],[46.98,-18.75],[48.83,-20.65],[52.33,-20.06],[55.13,-18.54],
        [55.68,-15.37],[54.53,-12.67],[50.73,-12.28]],
      inside:[[47.45,-13.88],[47.66,-18.34],[49.14,-19.84],[52.05,-19.35],[54.47,-18.16],
        [54.82,-15.57],[53.94,-13.36],[50.8,-13.05]],
      path:[[48.07,-17.61],[49.47,-17.13],[51.02,-17.39],[51.89,-16.31],
        [51.12,-15.4],[49.59,-15.91],[49.20,-16.79]],
      trees:[[49.68,-18.63,3.15],[50.57,-16.45,3.9],[53.62,-15.05,3.23]]
    },
    {
      height:.94,
      perimeter:[[60.24,-13.22],[60.48,-17.90],[62.94,-20.44],[67.06,-20.03],[69,-18.66],
        [72.34,-19.48],[74.99,-18.15],[75.85,-15.37],[74.03,-13.33],[70.18,-13.18],
        [67.20,-11.99],[64.01,-12.89]],
      inside:[[61.07,-13.87],[61.13,-17.58],[63.19,-19.55],[66.76,-19.18],[68.76,-17.94],
        [72.13,-18.69],[74.40,-17.70],[74.90,-15.47],[73.69,-14.09],[70.05,-13.96],
        [67.16,-12.79],[64.02,-13.63]],
      path:[[62.17,-16.07],[64.02,-15.44],[64.45,-17.48],[66.18,-18.11],
        [67.68,-17.47],[69.24,-16.04],[70.89,-15.43],[72.49,-16.02],[73.23,-17.38]],
      trees:[[62.35,-18.14,3.52],[65.86,-16.62,4.31,"palm"],[67.21,-18.19,3.17],
        [71.76,-17.37,3.55],[72.81,-14.76,2.86]]
    }
  ];
  const raisedGardens=group("k11_8f_landward_woodland_gardens",nature);
  const panelJoint=mat(0x454743);
  for(const {height,perimeter,inside,path,trees} of landwardGardens){
    const outline=contour(perimeter,.46), rim=contour(inside,.44), top=natureY+height;
    volume(raisedGardens,gardenWall,outline,natureY-.03,top+.45,[rim]);
    volume(raisedGardens,gardenSoil,rim,natureY,top);
    band(raisedGardens,coping,outline,[top+.39,.01],[top+.48,.043]);
    edges(perimeter,e=>{
      if(e.nz>-.20||e.l<1.42) return;
      for(let at=.56;at<e.l-.17;at+=1.61){
        const x=e.x+at*e.ux+e.nx*.034,z=e.z+at*e.uz+e.nz*.034;
        box(raisedGardens,panelJoint,x,(natureY+top+.37)*.5,z,.019,top+.37-natureY,.021,
          Math.atan2(-e.uz,e.ux));
      }
    });
    const curve=new T.SplineCurve(path.map(([x,z])=>new T.Vector2(x,z)));
    const clear=curve.getPoints(44);
    const [x,z]=inside.reduce(([sx,sz],[px,pz])=>[sx+px/inside.length,sz+pz/inside.length],[0,0]);
    bed(nature,shrink(inside,x,z,.44,.43),top-.022,false,.034,
      (x,z)=>clear.some(q=>(q.x-x)**2+(q.y-z)**2<.33));
    deckPath(raisedGardens,path,.63,top+.034,gardenWalk);
    for(const [tx,tz,h,kind] of trees){
      tree(raisedGardens,tx,top+.021,tz,h,Math.round(593+tx*3+tz),kind,1.12);
    }
  }

  // Low continuous beds along the harbour edge, visible behind the lawn.
  const harbourBorder=[[57.15,4.76],[62.63,4.76],[66.8,5.7],[73.24,4.82],[79.68,3.63],
    [79.29,4.82],[73.43,6.42],[68.94,8.34],[63.72,10.53],[57.14,12.28],[53.82,12.92],
    [53.83,11.39],[58.46,9.4],[62.04,7.17],[58.26,6.79]];
  bed(nature,harbourBorder,natureY,false,.30);
  const skylightGarden=group("k11_8f_skylight_planting",nature);
  bed(skylightGarden,[[77.58,-14.63],[78.74,-13.26],[80.46,-11.16],[81.93,-9.0],
    [81.21,-8.03],[79.89,-8.59],[78.81,-10.76],[76.78,-12.96]],natureY,true,.34);
  bed(skylightGarden,[[78.92,1.44],[79.64,1.91],[83.43,1.96],[82.74,3.29],[79.23,3.48]],
    natureY,true,.27);
  for(const [x,z,h,kind] of [
    [55.8,11.6,2.55],[60.59,9.06,2.91],[64.52,7.96,3.61,"palm"],[68.69,6.74,2.73],
    [73.34,5.79,2.85],[77.31,4.45,2.47]
  ]) tree(nature,x,natureY+.29,z,h,Math.round(511+x*3+z),kind,.87);
  tree(skylightGarden,79.53,natureY+.34,-11.1,2.66,783,"broadleaf",.98);
  tree(skylightGarden,81.36,natureY+.27,2.41,2.28,829,"broadleaf",.88);

  {
    // LAAB Conservatory: thin steel mullions, partially opened sliding
    // walls, a low asymmetric roof pitch, and growing benches inside.
    const {x,z,angle,w,d}=greenhouse, y=natureY+.12;
    const f=local(nature,x,z,angle);
    const pitch=b=>y+2.85-b*.115;
    const greenhouseRoof=mat(0x856e58,{metalness:.28,roughness:.29,side:T.DoubleSide,transparent:true,opacity:.75,depthWrite:false});
    finish.glass("conservatory",greenhouseRoof,.37,137);
    f.box(terraceTimber,0,y-.032,0,w+.25,.10,d+.18);
    if(!far){
      for(let i=-3;i<=3;i++){
        const b=i*1.173;
        f.box(bronze,0,pitch(b)+.049,b,w,.054,.063);
        f.box(brightMetal,0,pitch(b)-.19,b,w,.054,.061);
      }
      for(const side of [-1,1]){
        const b=d*.5*side;
        f.box(bronze,0,pitch(b)-.245,b,w,.051,.125);
        for(let j=-10;j<=10;j++){
          const a=j*.61;
          f.box(bronze,a,(pitch(b)+y)*.5,b,.034,pitch(b)-y,.139);
        }
      }
    }
    const roofPositions=[];
    for(const [a,b] of [[-w/2,-d/2],[-w/2,d/2],[w/2,d/2],[w/2,-d/2]]){
      const point=f.point(a,pitch(b),b);
      roofPositions.push(...point.toArray());
    }
    const roofGlass=new T.BufferGeometry();
    roofGlass.setAttribute("position",new T.Float32BufferAttribute(roofPositions,3));
    roofGlass.setIndex([0,1,2,0,2,3]);roofGlass.computeVertexNormals();
    mesh(nature,roofGlass,greenhouseRoof);
    for(let i=1;i<18;i++){
      const a=-w/2+w*i/18;
      beam(nature,warmMetal,f.point(a,pitch(-d/2)+.035,-d/2),f.point(a,pitch(d/2)+.035,d/2),.033,.042);
    }
    for(const side of [-1,1]){
      const b=side*d*.5;
      f.box(warmMetal,0,pitch(b),b,w+.18,.115,.134);
      f.box(brightMetal,0,y+.075,b,w+.13,.049,.197);
      for(let a=-w*.5;a<w*.5+.09;a+=w/10){
        f.box(glassFrame,a,(pitch(b)+y)*.5,b,.051,pitch(b)-y,.113);
        beam(nature,glassFrame,f.point(a,pitch(-b)-.052,-b),f.point(a,pitch(b)-.052,b),.051,.054);
      }
      for(const a of [-5.73,-4.45,-3.06,2.73,4.28,5.65]){
        f.panel(transparentGlass,a,(pitch(b)+y)*.5,b+(a>0?.047:0),1.36,pitch(b)-y-.13);
        f.box(brightMetal,a+.538,y+1.23,b+.079,.027,.17,.052);
      }
      beam(nature,glassFrame,f.point(side*w*.5,pitch(-d*.5),-d*.5),f.point(side*w*.5,pitch(d*.5),d*.5),.089,.098);
      for(const b1 of [-1.53,0,1.53]) f.box(glassFrame,side*w*.5,(y+pitch(b1))*.5,b1,.11,pitch(b1)-y,.063);
    }
    for(const a of [-4.7,0,4.6]){
      f.box(terraceTimber,a,y+.78,-.91,2.12,.116,.83);
      for(const side of [-1,1]) f.box(glassFrame,a+side*.82,y+.375,-.91,.063,.75,.65);
      f.box(soil,a,y+.88,-.91,1.92,.087,.54);
      for(let k=0;k<9;k++){
        const q=f.point(a-.83+k*.199,y+.956,-.86+Math.sin(k)*.19);
        sprig(nature,q.x,q.y,q.z,.15,.17,.17,k%3,k);
      }
    }
    const plaque=f.point(-5.16,y+1.67,d*.5+.035);
    blankShop(nature,plaque.x,plaque.y,plaque.z,2.98,.35,angle,"NATURE DISCOVERY PARK");
  }

  // The 4/F cinema foyer is isolated for the inspector. The compact view
  // reconstructs the ticket-counter frontage pictured by OFT Interiors.
  function cinema(){
    const woodMap=texture(512,512,(ctx,w,h)=>{
      const rand=random(6135);
      ctx.fillStyle="#947357";ctx.fillRect(0,0,w,h);
      for(let x=0;x<w;x+=32){
        ctx.fillStyle=rand()>.45?"#a4876969":"#2e1d1257";ctx.fillRect(x,0,31,h);
        ctx.fillStyle="#2d211942";ctx.fillRect(x,0,.8,h);
        for(let i=0;i<105;i++){
          ctx.fillStyle=rand()>.26?"#f4deb326":"#30201839";
          ctx.fillRect(x+rand()*31,rand()*h,.6+rand()*1.20,4+rand()*61);
        }
      }
    });
    const timber=mat(0x886448,{map:woodMap});
    const trim=mat(0x5e3b26,{map:woodMap});
    const rafters=mat(0x3d3025,{map:woodMap});
    const concrete=mat(0x5a4d44,{map:stoneMap});
    const stage=new T.MeshStandardMaterial({color:0x493a30,roughness:.7});
    const floorMap=texture(1024,1024,(ctx,w,h)=>{
      const rand=random(15026);
      ctx.fillStyle="#5d4736";ctx.fillRect(0,0,w,h);
      for(let x=0;x<w;x+=64) for(let y=-80;y<h+80;y+=13){
        const offset=(x/64)%2===0?0:64;
        const other=64-offset;
        const warm=109+Math.round(rand()*33);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(x+.3,y+offset+.3);ctx.lineTo(x+63.8,y+other+.3);
        ctx.lineTo(x+63.8,y+other+12.8);ctx.lineTo(x+.3,y+offset+12.8);ctx.closePath();
        ctx.clip();
        ctx.fillStyle=`rgb(${warm+30},${warm+3},${warm-24})`;
        ctx.fillRect(x,y,w,79);
        ctx.strokeStyle="#e6bb8929";ctx.lineWidth=.56;
        for(let i=0;i<9;i++){
          const grain=rand()*14;
          ctx.beginPath();ctx.moveTo(x,y+offset+grain);
          ctx.lineTo(x+64,y+other+grain+rand()*3);ctx.stroke();
        }
        ctx.restore();
      }
    });
    const woodFloor=mat(0xd1ae8e,{map:floorMap,roughness:.51});
    const lamps=mat(0xeacf92,{emissive:0xffc178,emissiveIntensity:1.45});
    const bulbGlass=new T.MeshBasicMaterial({color:0xffdda1});
    const black=mat(0x362b24);
    const casing=mat(0x6c4f32,{metalness:.24,roughness:.44});
    const ticketScreen=texture(256,192,(ctx,w,h)=>{
      const bg=ctx.createLinearGradient(0,0,0,h);
      bg.addColorStop(0,"#172738");bg.addColorStop(1,"#304b5f");
      ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#d2c9af";ctx.fillRect(18,19,w-36,1.3);
      ctx.font="21px Georgia,serif";ctx.fillText("Art House",19,46);
      ctx.font="11px Arial";ctx.fillText("TICKETS",21,70);
      for(let row=0;row<3;row++){
        const y=80+row*26;
        ctx.fillStyle="#7597a6";ctx.fillRect(20,y,141,13);
        ctx.fillStyle="#b19b76";ctx.fillRect(170,y,62,13);
        ctx.fillStyle="#203642";ctx.fillRect(25,y+6,113-row*12,1.1);
      }
    });
    const led=mat(0xadc5cb,{map:ticketScreen,emissive:0x637f95,emissiveIntensity:.27});
    const p=artHouse;
    // Original photographic references inform the proportions and woodwork;
    // the small theatre posters are hand-drawn graphic fills.
    box(p,stage,0,-.21,1,21.35,.24,13.6);
    box(p,woodFloor,0,-.063,1,21.35,.126,13.6);
    box(p,rafters,0,4.35,.68,21.3,.28,13.0);
    box(p,trim,0,2.12,-5.54,21.38,4.26,.32);
    for(let i=0;i<4;i++){
      const z=-4.65+i*3.2;
      box(p,trim,0,4.00,z,21.09,.36,.40);
      for(const x of [-8.3,-4.14,0,4.14,8.3]){
        box(p,brightMetal,x,3.85,z-.29,.23,.06,.15);
        box(p,bulbGlass,x,3.813,z-.29,.14,.02,.095);
      }
    }
    for(const sign of [-1,1]){
      const x=sign*10.53;
      box(p,trim,x,2.14,.4,.34,4.23,12.05);
      box(p,rafters,x,4,.4,.46,.39,12.18);
      for(let i=0;i<5;i++){
        const z=-4.71+i*2.34;
        box(p,trim,x-sign*.13,2.08,z,.42,4.18,.21);
        box(p,concrete,x-sign*.187,2.0,z+.94,.15,2.93,1.44);
        box(p,bulbGlass,x-sign*.27,2.65,z,.10,.26,.09);
        box(p,brightMetal,x-sign*.267,2.5,z,.14,.05,.12);
      }
    }
    box(p,trim,0,3.76,6.32,20.98,.78,.88);
    box(p,rafters,0,3.329,6.35,20.97,.085,.98);
    for(const x of [-9.9,9.9]){
      box(p,trim,x,1.87,6.3,.95,3.73,.91);
      for(let i=0;i<7;i++) box(p,rafters,x+(i-3)*.105,1.87,6.77,.024,3.72,.025);
    }
    const wordMark=texture(640,176,(ctx,w,h)=>{
      ctx.fillStyle="#ffdca3";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="italic 104px 'Snell Roundhand','Apple Chancery', cursive";
      ctx.fillText("Art House",w*.44,h*.54,w*.68);
      ctx.font="600 46px Georgia, serif";
      ctx.fillText("K11",w*.86,h*.62);
    });
    const lettering=new T.MeshBasicMaterial({map:wordMark,alphaTest:.12,transparent:true});
    panel(p,lettering,0,3.73,6.771,3.91,.97,0);
    panel(p,lettering,3.42,2.60,-5.21,2.69,.735,0);
    box(p,casing,6.17,1.94,-5.211,.73,.34,.061);
    blankShop(p,6.17,1.942,-5.174,.65,.298,0,"415 · 4F");

    // The stepped ticket desk sits in front of the dark framed display wall.
    box(p,concrete,1.27,2.57,-5.34,16.85,2.69,.16);
    box(p,trim,1.27,3.84,-5.17,17.1,.19,.39);
    box(p,lit,1.27,3.74,-4.96,16.44,.062,.02);
    box(p,black,1.48,.10,-3.48,11.95,.19,1.54);
    box(p,timber,1.48,.555,-3.48,11.9,.83,1.43);
    box(p,trim,1.48,1.02,-3.48,12.09,.146,1.66);
    box(p,lit,1.48,.903,-2.765,11.75,.025,.066);
    for(let x=-4.29;x<7.27;x+=.31) box(p,trim,x,.556,-2.755,.018,.81,.04);
    for(const x of [-3.91,-1.92,.14,2.16,4.15,6.34]){
      box(p,black,x,1.095,-3.4,.57,.10,.43);
      box(p,led,x,1.35,-3.45,.40,.32,.054);
    }
    for(const [x,z] of [[-7.21,-.64],[-7.17,-2.54],[-8.75,-3.62]]){
      box(p,timber,x,.53,z,1.27,1.06,.76);
      box(p,trim,x,1.10,z,1.39,.09,.89);
      box(p,black,x,1.34,z,.88,.37,.18);
      box(p,led,x,1.38,z+.096,.76,.26,.017);
    }
    const posterPalettes=[["#687780","#101e2b"],["#b89d76","#3d2b20"],["#777a88","#1a2938"],["#767570","#23272d"]];
    function movie(x,y,z,width,height,angle,index){
      const a=local(p,x,z,angle);
      a.box(rafters,0,y,0,width+.17,height+.17,.12);
      const palette=posterPalettes[index%posterPalettes.length];
      const image=texture(192,224,(ctx,w,h)=>{
        const gr=ctx.createLinearGradient(0,0,0,h);
        gr.addColorStop(0,palette[0]);gr.addColorStop(1,palette[1]);
        ctx.fillStyle=gr;ctx.fillRect(0,0,w,h);
        ctx.fillStyle="#d9d4c1a8";
        ctx.beginPath();ctx.arc(w*.62,h*.32,20+index*2,0,Math.PI*2);ctx.fill();
        ctx.fillStyle=palette[1];
        ctx.beginPath();ctx.moveTo(0,h*.66);
        ctx.lineTo(w*.35,h*.27);ctx.lineTo(w*.56,h*.58);ctx.lineTo(w*.72,h*.47);
        ctx.lineTo(w,h*.63);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill();
        ctx.fillStyle="#f0d7b8";ctx.textAlign="center";ctx.font="600 22px Georgia";
        ctx.fillText(["PASSAGE","NIGHTFALL","OCEAN","NORTH"][index%4],w*.5,h*.82,w*.92);
        ctx.fillStyle="#dec29d9c";for(let y=h*.9;y<h*.969;y+=4) ctx.fillRect(w*.26,y,w*.49,1);
      });
      a.panel(mat(0xc3c1b8,{map:image,emissive:0x725d4c,emissiveIntensity:.12}),0,y,.065,width,height);
    }
    movie(-1.37,2.73,-5.14,4.35,1.73,0,0);
    movie(7.41,2.73,-5.14,3.16,1.64,0,1);
    for(const [n,z] of [-4.17,-2.18,-.04,2.08,4.53].entries()){
      movie(-10.26,2.42,z,1.19,1.77,Math.PI*.5,n);
      movie(10.26,2.42,z,1.18,1.71,-Math.PI*.5,n+1);
    }
    // Recessed brass floor studs and the line of fittings under the ticket desk.
    for(let i=-7;i<=7;i++)for(const z of [.18,3.95,5.87]){
      round(p,casing,i*1.21,.002,z,.046,.009);
      round(p,bulbGlass,i*1.21,.009,z,.021,.007);
    }
    box(p,casing,1.47,.138,-2.689,11.89,.075,.036);
    const wheel=new T.TorusGeometry(1,.041,8,36);
    for(const [x,z,r] of [[1.34,-.61,1.19],[3.67,2.16,.73]]){
      const ring=mesh(p,wheel,brightMetal);
      ring.position.set(x,3.14,z);
      ring.scale.setScalar(r);
      ring.rotation.x=Math.PI*.5;
      beam(p,brightMetal,v(x,3.14,z),v(x,4.03,z),.024,.024,cylinder);
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6;
        const q=v(x+r*Math.cos(a),3.13,z+r*Math.sin(a));
        if(i%2===0) beam(p,brightMetal,v(x,3.88,z),q,.024,.023,cylinder);
        round(p,casing,q.x,3.16,q.z,.045,.068);
        round(p,lamps,q.x,3.27,q.z,.043,.17);
      }
    }
    // Recessed display cabinet, brass desk inlays and prismatic pendant glass.
    for(let x=-4.19;x<7.36;x+=.621){
      box(p,casing,x,.56,-2.735,.034,.79,.028);
      box(p,trim,x+.055,.56,-2.732,.021,.79,.022);
    }
    for(const x of [-3.91,-1.92,.14,2.16,4.15,6.34]){
      box(p,black,x,1.23,-3.457,.062,.19,.055);
      box(p,casing,x,1.348,-3.466,.441,.354,.04);
      box(p,black,x+.41,1.149,-3.12,.196,.123,.242);
      box(p,led,x+.41,1.177,-2.993,.141,.063,.019);
    }
    for(const x of [-5.37,1.51,5.364,9.41]){
      box(p,trim,x,2.41,-5.172,.235,2.55,.204);
      for(const side of [-1,1])box(p,casing,x+side*.097,2.41,-5.056,.016,2.55,.039);
    }
    for(const x of [-6.43,-4.52,2.36,4.58,8.96])for(const y of [1.55,2.12,3.47]){
      box(p,timber,x,y,-5.04,1.05,.058,.42);
      box(p,lamps,x,y-.037,-4.91,.87,.013,.032);
      for(let i=0;i<5;i++)box(p,[dark,trim,casing][i%3],x-.38+i*.18,y+.154,-5.005,.125,.244,.13);
    }
    for(let i=-10;i<=10;i++){
      box(p,rafters,i*.94,4.159,1,.051,.121,12.54);
      for(const z of [-4.39,-1.24,1.96,5.16])box(p,casing,i*.94,4.074,z,.119,.123,.143);
    }
    for(const [x,z,r] of [[1.34,-.61,1.19],[3.67,2.16,.73]]){
      for(let i=0;i<48;i++){
        const a=i*Math.PI/24,u=x+r*Math.cos(a),w=z+r*Math.sin(a);
        const l=.081+.083*Math.sin(3*a)**2;
        round(p,casing,u,3.105,w,.016,.08);
        inst(p,twig,i%4===0?lamps:brightMetal,u,3.041-l*.4,w,.026,l,.026,a);
      }
      finish.contact(p,x,.009,z,4.55,3.71,.18);
    }
    for(const x of [-7.21,-4.1,2.91,6.91])finish.contact(p,x,.008,-2.91,5,2.71,.58);
    for(let x=-8.2;x<9;x+=.286)box(p,casing,x,3.766,6.767,.019,.68,.018);
    for(const x of [-8.89,8.94]){
      box(p,trim,x,1.66,5.55,1.08,3.21,.51);
      for(const y of [.34,1.06,1.75,2.45,3.12]){
        box(p,casing,x,y,5.87,1.131,.073,.23);
        box(p,lamps,x,y-.052,5.921,.91,.026,.012);
      }
    }
    const light=new T.PointLight(0xffbb7b,51,13,1.72);
    light.position.set(1.34,3.28,-.61);
    p.add(light);
    const fill=new T.PointLight(0xffc48b,26,12,1.65);
    fill.position.set(-5.45,3.15,2.51);
    p.add(fill);
  }
  if(!connected)cinema();

  for(const {p,m,pos,uv,idx} of fasciaMeshes.values()){
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geometry.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    geometry.setIndex(idx);
    geometry.computeVertexNormals();
    mesh(p,geometry,m);
  }
  for(const {p,g,m,items} of batches.values()){
    const batch=new T.InstancedMesh(g,m,items.length);
    items.forEach((matrix,i)=>batch.setMatrixAt(i,matrix));
    batch.computeBoundingBox();
    p.add(batch);
  }
  finish.finish();
  root.userData.detailViews={
    night:{target:[60.1,5.1,24.4],theta:.32,phi:1.69,distance:22,fieldOfView:55,lightScale:[.24,.18,.29],exposure:1.28},
    threshold:{target:[-68.6,3.36,-14.5],theta:-2.81,phi:1.692,distance:10.68,fieldOfView:49,mobile:{distance:13.8,phi:1.664}},
    folds:{target:[62.4,6.35,29.12],theta:.48,phi:1.891,distance:11.9,fieldOfView:63},
    living:{target:[-85,13.2,22.33],theta:-2.044,phi:1.338,distance:47,fieldOfView:43,mobile:{distance:68,fieldOfView:55}},
    arches:{target:[1.1,31.93,-7.22],theta:1.28,phi:1.39,distance:12.5,fieldOfView:43},
    greenhouse:{target:[61.28,36.62,-3.71],theta:1.81,phi:1.269,distance:15.55,fieldOfView:43,mobile:{distance:19.45,phi:1.125}},
    tickets:{target:[1.26,1.82,-3.83],theta:-.44,phi:1.53,distance:6.65,fieldOfView:57,exposure:.83},
    marquee:{target:[0,2.53,5.5],theta:.14,phi:1.68,distance:7.46,fieldOfView:53,exposure:.92},
    salisbury:{target:[1,14,11],theta:-2.63,phi:1.24,span:110,frameWidth:224},
    entrance:{target:[-68.4,6.9,-15.6],theta:-2.64,phi:1.726,distance:19.7,fieldOfView:59,mobile:{distance:21.1,phi:1.71}},
    harbour:{target:[5,12,27],theta:.29,phi:1.18,span:114,frameWidth:228},
    portal:{target:[55.05,7.0,11],theta:.21,phi:1.648,distance:33.1,fieldOfView:59,exposure:1.25},
    roofplan:{target:[-1,25,1.5],theta:0,phi:.115,span:107,frameWidth:185,mobile:{span:135,frameWidth:181}},
    roof:{target:[-15,31,5.0],theta:-.20,phi:.49,span:58,frameWidth:80},
    nature:{target:[63.8,36.5,-4.5],theta:.49,phi:.57,span:44,frameWidth:59},
    arthouse:{target:[.23,1.95,-2.41],theta:-.035,phi:1.571,distance:10.25,fieldOfView:72,exposure:.77}
  };
  root.userData.setPreviewView=view=>{
    const night=view==="night";
    lanterns.visible=night&&!connected;
    finish.strength.value=night?.12:1;
    corridorMetal.emissiveIntensity=night?.56:.43;
    lit.emissiveIntensity=night?1.6:.35;
    const interior=["arthouse","tickets","marquee"].includes(view);
    architecture.visible=!interior;
    promenade.visible=!interior;
    artHouse.visible=interior;
    water.visible=!connected&&(view==="harbour"||night);
    for(const group of leafDetailGroups.values()) group.visible=view!=="map"&&!interior;
  };
  root.userData.setPreviewView(atlas?"salisbury":"map");
  return root;
};
