/* Hong Kong Cultural Centre. Coordinates are metres from the main auditoria.
 * The two cable roofs follow the LCSD sections and the valley visible in the
 * orthoimagery. OSM 37664345 locates the splayed perimeter at plaza level. */
window.buildHongKongCulturalCentre=function buildHongKongCulturalCentre(detail){
  const T=window.THREE;
  const root=new T.Group();
  const hk=window.makeHKFinishes(root,detail),connected=hk.atlas||detail==="district";
  root.userData.toLocal=hk.toLocal;
  const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
  const group=(name,p=root)=>{const g=new T.Group();g.name=name;p.add(g);return g;};
  const concert=group("cultural_concert_hall");
  const theatre=group("cultural_grand_theatre");
  const seam=group("cultural_roof_valley");
  const columnade=group("cultural_harbour_colonnade");
  const foyer=group("cultural_salisbury_foyer");
  const service=group("cultural_studio_and_admin");
  const grounds=group("cultural_centre_piazza");
  const setting=group("cultural_centre_studio_waterfront");
  const night=group("cultural_centre_architectural_lighting");
  const cube=new T.BoxGeometry(1,1,1),cylinder=new T.CylinderGeometry(1,1,1,12);
  const post=new T.CylinderGeometry(1,1,1,28);
  const twig=new T.IcosahedronGeometry(1,1);
  const yAxis=v(0,1,0),dummy=new T.Object3D(),batches=new Map();
  const lerp=T.MathUtils.lerp;
  let seed=61724;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const mat=(color,roughness=.79,extras={})=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide,...extras});
  function texture(width,height,paint,repeat=true){
    const canvas=document.createElement("canvas");
    canvas.width=width;canvas.height=height;
    paint(canvas.getContext("2d"),width,height);
    const map=new T.CanvasTexture(canvas);
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    if(repeat) map.wrapS=map.wrapT=T.RepeatWrapping;
    return map;
  }
  function masonry(base,joint,w,h,stagger,variation){
    return texture(512,512,(ctx,width,height)=>{
      ctx.fillStyle=joint;ctx.fillRect(0,0,width,height);
      for(let y=0;y<height;y+=h){
        for(let x=-w;x<width;x+=w){
          const xx=x+(stagger&&Math.round(y/h)%2?w/2:0);
          const tint=(rand()-.5)*variation+2*Math.sin(x*.030);
          ctx.fillStyle=`rgb(${base.map(c=>Math.round(c+tint)).join(",")})`;
          ctx.fillRect(xx+.76,y+.61,w-.89,h-.77);
          ctx.fillStyle="#ede2d728";
          ctx.fillRect(xx+.82,y+.61,w-1.08,.64);
          ctx.fillStyle="#45332e25";
          ctx.fillRect(xx+.74,y+h-.93,w-1.01,.60);
        }
      }
      for(let i=0;i<12300;i++){
        ctx.fillStyle=rand()<.53?"#eddec926":"#65524723";
        ctx.fillRect(rand()*width,rand()*height,.43+rand()*1.94,.4+rand()*2.15);
      }
    });
  }
  const tileMap=masonry([198,166,148],"#a48476",32,32,false,11);
  const bollardMap=masonry([194,195,183],"#77776d",128,64,true,26);
  const paverMap=masonry([163,151,140],"#6f6b64",64,64,true,56);
  const walkMap=masonry([180,164,152],"#8c7b6e",64,64,true,24);
  const roofMap=texture(512,512,(ctx,w,h)=>{
    ctx.fillStyle="#9d877e";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=32){
      for(let x=-128;x<w;x+=128){
        const xx=x+(y%64===32?64:0),n=135+Math.floor(rand()*13);
        ctx.fillStyle=`rgb(${n+12},${n},${n-6})`;
        ctx.fillRect(xx+.57,y+.65,127.4,31.22);
        ctx.fillStyle="#daccb832";ctx.fillRect(xx+.92,y+1.3,126.2,.64);
      }
    }
    for(let i=0;i<9000;i++){
      ctx.fillStyle=rand()<.52?"#d9cdba21":"#514b4121";
      ctx.fillRect(rand()*w,rand()*h,.5+rand()*2.2,.4+rand()*1.72);
    }
  });
  const glassMap=texture(256,256,(ctx,w,h)=>{
    const g=ctx.createLinearGradient(0,0,0,h);
    ["#a5b3b0","#617979","#445b62","#283937"].forEach((c,i)=>g.addColorStop(i/3,c));
    ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    ctx.fillStyle="#d1e0dd31";ctx.beginPath();ctx.moveTo(0,47);ctx.lineTo(w,17);
    ctx.lineTo(w,60);ctx.lineTo(0,123);ctx.fill();
    ctx.fillStyle="#162e3331";ctx.fillRect(0,171,w,63);
  });
  const stone=mat(0xeee7df,.86,{map:tileMap,bumpMap:tileMap,bumpScale:.011});
  const baseStone=mat(0xdacabd,.90,{map:tileMap,bumpMap:tileMap,bumpScale:.013});
  const underside=mat(0xb9a390,.91,{map:tileMap});
  const cap=mat(0xccb5a5,.72);
  const panelRoof=mat(0xdec9bb,.88,{map:roofMap,bumpMap:roofMap,bumpScale:.018});
  const roofEdge=mat(0x7b6962,.75);
  const glass=mat(0x769496,.34,{map:glassMap,metalness:.25});
  const litGlass=mat(0xb69c75,.35,{map:glassMap,metalness:.12,emissive:0xffbf7a,emissiveIntensity:.16});
  const glazing=mat(0x72949b,.26,{transparent:true,opacity:.46,depthWrite:false,metalness:.19});
  const dark=mat(0x373a36);
  const bronze=mat(0x403e37,.49,{metalness:.31});
  const copper=mat(0x735f4f,.63,{metalness:.27});
  const metal=mat(0xa5a69b,.43,{metalness:.54});
  const stairColor=mat(0x766b60,.86);
  const granite=mat(0xd1d1c8,.94,{map:bollardMap,bumpMap:bollardMap,bumpScale:.016});
  const coarsePaving=mat(0xd7d2c6,.91,{map:paverMap,bumpMap:paverMap,bumpScale:.020});
  const smoothPaving=mat(0xd1c5bb,.91,{map:walkMap,bumpMap:walkMap,bumpScale:.014});
  const soil=mat(0x56523d,.98),turf=mat(0x687846,.96);
  const lamp=mat(0xf5e5bf,.39,{emissive:0xffce88,emissiveIntensity:.30});
  hk.glass("lobby",glass,.45,42,1.37);hk.glass("lights",litGlass,.34,35,1.72);
  hk.glass("entrance",glazing,.35,14,1.42);
  hk.masonry(stone,.26,.135,2);hk.masonry(baseStone,.26,.135,2);
  hk.masonry(cap,1.23,.42,2);
  for(const m of [bronze,metal,copper])hk.satin(m,.46);
  function batch(p,g,m,pos,size,angle=0,axis=null){
    const id=p.id+"/"+g.id+"/"+m.id;
    if(!batches.has(id)) batches.set(id,{p,g,m,items:[]});
    dummy.position.copy(pos);dummy.scale.copy(size);
    if(axis) dummy.quaternion.setFromUnitVectors(yAxis,axis);
    else dummy.rotation.set(0,angle,0);
    dummy.updateMatrix();
    batches.get(id).items.push(dummy.matrix.clone());
  }
  const box=(p,m,x,y,z,w,h,d,a=0)=>batch(p,cube,m,v(x,y,z),v(w,h,d),a);
  function beam(p,m,a,b,r,depth=r,g=cylinder){
    const axis=b.clone().sub(a);
    if(axis.lengthSq()<.00000001) return;
    batch(p,g,m,a.clone().lerp(b,.5),v(r,axis.length(),depth),0,axis.normalize());
  }
  function surface(p,m,points,uv,indices,name){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(points.flatMap(a=>a.toArray()),3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv.flat(),2));
    g.setIndex(indices);g.computeVertexNormals();
    const part=new T.Mesh(g,m);part.name=name??"";
    p.add(part);return part;
  }
  function grid(p,m,f,rows,cols,uv,range=[0,1,0,1],name){
    const points=[],tex=[],indices=[];
    for(let i=0;i<=rows;i++){
      for(let j=0;j<=cols;j++){
        const u=lerp(range[0],range[1],i/rows),s=lerp(range[2],range[3],j/cols);
        const q=f(u,s);
        points.push(q);tex.push(uv(u,s,q));
        if(i&&j){
          const n=points.length-1,a=n-cols-2,b=n-1,c=n-cols-1;
          indices.push(a,b,n,a,n,c);
        }
      }
    }
    return surface(p,m,points,tex,indices,name);
  }
  function top(p,m,outline,y,scale=5.22,holes=[]){
    const rings=[outline,...holes].map(a=>a.map(([x,z])=>new T.Vector2(x,z)));
    const coordinates=[outline,...holes].flat(1);
    const indices=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1)).flat();
    return surface(p,m,coordinates.map(([x,z])=>v(x,y,z)),coordinates.map(([x,z])=>[x/scale,z/scale]),indices);
  }
  function strip(p,m,a,b,length=1,scale=[4.0,2.56],name){
    return grid(p,m,(u,s)=>a(u).lerp(b(u),s),length,1,
      (u,s,q)=>[u*(a(0).distanceTo(a(1))+b(0).distanceTo(b(1)))*.5/scale[0],q.y/scale[1]],undefined,name);
  }
  function prism(p,m,outline,bottom,upper,finish=m){
    top(p,finish,outline,upper);
    for(let i=0;i<outline.length;i++){
      const [x,z]=outline[i],[xx,zz]=outline[(i+1)%outline.length];
      strip(p,m,u=>v(lerp(x,xx,u),bottom,lerp(z,zz,u)),u=>v(lerp(x,xx,u),upper,lerp(z,zz,u)));
    }
  }
  const line=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
  const curve=points=>new T.SplineCurve(points.map(q=>new T.Vector2(...q)));
  function point(path,u,y){
    const q=path.getPointAt(T.MathUtils.clamp(u,0,1));return v(q.x,y,q.y);
  }
  function offset(path,u,dist){
    const a=point(path,u-.002,0),b=point(path,u+.002,0),d=b.sub(a).normalize();
    return v(-d.z*dist,0,d.x*dist);
  }
  const westFace=curve([[-57.8,-23.05],[-46.8,-19.31],[-33.4,-14.85],[-24.0,-10.68],
    [-16.2,-5.9],[-8.02,.73]]);
  const eastFace=curve([[-8.02,.73],[-2.58,7.14],[1.46,14.62],[5.76,25.4],
    [10.47,37.61],[15.66,50.06],[19.97,57.55]]);
  const valleyRear=[53.05,-37.32];
  const westRear=u=>u<.874?line([-57.8,-51.48],[45.07,-51.48],u/.874):
    line([45.07,-51.48],valleyRear,(u-.874)/.126);
  const eastRear=u=>u<.118?line(valleyRear,[59.22,-28.19],u/.118):
    line([59.22,-28.19],[59.22,57.55],(u-.118)/.882);
  function roofPoint(path,rear,u,s,height){
    const f=point(path,u,0),[x,z]=rear(u);
    return f.lerp(v(x,0,z),s).setY(height(u,s));
  }
  const wingWest=(u,s)=>roofPoint(westFace,westRear,u,s,
    (a,b)=>18.81+13.2*(1-a)**1.88+b*(1.48*a+.95*Math.sin(Math.PI*a)));
  const wingEast=(u,s)=>roofPoint(eastFace,eastRear,u,s,
    (a,b)=>18.81+23.05*a**1.92+b*(1.48*(1-a)+.44*a+.48*Math.sin(Math.PI*a)));
  const roofUV=(u,s,q)=>[q.x/9.6,q.z/8.8];
  const westCut=.984,eastCut=.014;
  grid(concert,panelRoof,wingWest,78,27,roofUV,[0,westCut,0,1],"cultural_concert_cable_roof");
  grid(theatre,panelRoof,wingEast,78,27,roofUV,[eastCut,1,0,1],"cultural_theatre_cable_roof");
  const glazedValley=(u,s)=>wingWest(westCut,u).lerp(wingEast(eastCut,u),s).add(v(0,.045,0));
  grid(seam,glass,glazedValley,48,2,(u,s)=>[s,u*18],undefined,"cultural_diagonal_valley_glazing");
  for(let i=0;i<=49;i++){
    const t=i/49;
    beam(seam,metal,glazedValley(t,0),glazedValley(t,1),.076,.075,cube);
    if(i){
      for(const k of [0,1]) beam(seam,roofEdge,glazedValley((i-1)/49,k),glazedValley(t,k),.119,.136,cube);
    }
  }
  if(!hk.far){
    const flashing=mat(0xbaa090,.52,{metalness:.18}),joint=mat(0x94786a,.81);
    const roll=(f,section,m,n)=>{
      grid(seam,m,(u,t)=>{
        const [d,h]=section[Math.round(t*(section.length-1))];
        const forward=f(Math.min(u+.0005,1)).sub(f(Math.max(0,u-.0005))).setY(0).normalize();
        return f(u).add(v(-forward.z*d,h,forward.x*d));
      },n,section.length-1,(u,t)=>[u*45,t]);
    };
    for(const [wing,start,end,n] of [[wingWest,0,westCut,42],[wingEast,eastCut,1,39]]){
      roll(t=>wing(lerp(start,end,t),0),window.hkccProfiles.coping,flashing,108);
      roll(t=>wing(lerp(end,start,t),1),window.hkccProfiles.coping,flashing,108);
      // Lines of drainage run with the fall. The section of each run
      // follows the actual spline rather than a chord between eaves.
      for(let j=1;j<n;j++){
        const s=j/n;
        const f=t=>wing(lerp(start,end,t),s);
        const segments=50;
        for(let i=0;i<segments;i++){
          const a=f(i/segments),b=f((i+1)/segments);
          beam(seam,j%5?flashing:joint,a,b,.044,.052,cube);
          if(j%5===0)beam(seam,cap,a.add(v(0,.046,0)),b.add(v(0,.046,0)),.061,.051,cube);
        }
      }
      for(let j=1;j<26;j++){
        const t=lerp(start,end,j/26);
        beam(seam,joint,wing(t,0),wing(t,1),.03,.03,cube);
      }
    }
    for(const s of [0,.5,1])roll(t=>glazedValley(t,s),window.hkccProfiles.cap,s===.5?metal:bronze,49);
    for(let j=0;j<=49;j++){
      const a=glazedValley(j/49,0),b=glazedValley(j/49,1);
      beam(seam,metal,a.clone().add(v(0,.061,0)),b.clone().add(v(0,.061,0)),.056,.067,cube);
      for(const t of [.09,.91])batch(seam,cylinder,copper,a.clone().lerp(b,t).add(v(0,.105,0)),v(.042,.036,.042));
      if(j%4===0)beam(seam,bronze,a.add(v(0,-.17,0)),b.add(v(0,-.17,0)),.135,.22,cube);
    }
  }
  function frontWing(p,roof,start,end){
    const edge=u=>roof(lerp(start,end,u),0);
    strip(p,stone,u=>edge(u).setY(7.57),edge,76,[2.53,2.61]);
    strip(p,cap,u=>edge(u).add(v(0,-.132,0)),u=>edge(u).add(v(0,.038,0)),76);
    for(let i=1;i<11;i++){
      const q=edge(i/11),a=edge(i/11-.002),b=edge(i/11+.002);
      const d=b.clone().sub(a).setY(0).normalize();
      const n=v(-d.z,0,d.x).multiplyScalar(.018);
      const u=q.clone().add(n);
      beam(p,cap,u.clone().setY(7.66),u.clone().setY(q.y-.18),.021,.025,cube);
    }
  }
  frontWing(concert,wingWest,0,westCut);
  frontWing(theatre,wingEast,eastCut,1);
  strip(seam,glass,u=>glazedValley(0,u).setY(7.57),u=>glazedValley(0,u),2);
  strip(seam,glass,u=>glazedValley(1,u).setY(7.31),u=>glazedValley(1,u),2);
  for(let y=8.34;y<18.4;y+=1.27){
    beam(seam,bronze,glazedValley(0,0).setY(y),glazedValley(0,1).setY(y),.057,.057,cube);
  }
  const outerWest=u=>wingWest(0,1-u);
  const outerSouth=u=>wingEast(1,u);
  strip(concert,stone,u=>outerWest(u).setY(7.57),outerWest,20,[2.57,2.56]);
  strip(theatre,stone,u=>outerSouth(u).setY(7.57),outerSouth,25,[2.57,2.56]);
  const northVestibule=x=>x>-47.3&&x<-3.8;
  const westBack=u=>wingWest(lerp(0,westCut,u),1);
  const eastBack=u=>wingEast(lerp(eastCut,1,u),1);
  strip(concert,stone,u=>{const p=westBack(u);return p.setY(northVestibule(p.x)?Math.min(p.y-.45,13.35):6.94);},westBack,105,[2.58,2.58]);
  strip(theatre,stone,u=>eastBack(u).setY(5.11),eastBack,77,[2.63,2.53]);
  prism(concert,dark,[[-54.8,-47.3],[-21.8,-46],[-16.3,-16.3],[-50.8,-27.7]],.0,4.23);
  prism(theatre,dark,[[22,53.0],[56,53.0],[56,-25],[47.9,-32],[5.2,9.25]],.0,4.23);

  // The plastered piers splay outward at grade. Real openings are retained
  // between the bays, with glazed foyer doors and dim circulation beyond.
  const walkFront=curve([[-57.9,-23.12],[-46.8,-19.31],[-33.4,-14.85],[-24,-10.68],
    [-16.2,-5.9],[-8.02,.73],[-2.58,7.14],[1.46,14.62],[5.76,25.4],[10.47,37.61],[15.66,50.06],[19.97,57.55]]);
  const straightWest=curve([[-57.8,-51.49],[-57.8,-36.75],[-57.9,-23.17]]);
  const straightSouth=curve([[19.97,57.55],[38,57.55],[59.15,57.55]]);
  function plinth(path,bays,flare,openStart=false,openEnd=false){
    const at=(u,y,d)=>point(path,u,y).add(offset(path,u,d));
    grid(columnade,smoothPaving,(u,s)=>at(u,.062,lerp(-3.74,4.46,s)),bays*4,2,(u,s)=>[u*bays,s*2]);
    for(const d of [-3.35,-.48,.07])strip(columnade,granite,u=>at(u,.072,d),u=>at(u,.072,d+.12),bays*4);
    const upper=7.57;
    const fasciaBase=u=>lerp(4.52,7.14,Math.max(openStart?1-Math.min(1,u*bays):0,openEnd?1-Math.min(1,(1-u)*bays):0));
    strip(columnade,baseStone,u=>at(u,fasciaBase(u),flare*(1-fasciaBase(u)/upper)),
      u=>at(u,upper,0),bays*3,[2.62,2.62]);
    strip(columnade,underside,u=>at(u,fasciaBase(u)-.04,-4.05),
      u=>at(u,fasciaBase(u),flare*(1-fasciaBase(u)/upper)),bays*3);
    strip(columnade,glass,u=>at(u,.13,-3.68),u=>at(u,4.41,-3.68),bays*3,[3.2,3.98]);
    for(let i=0;i<bays;i++){
      const a=i/bays,b=(i+1)/bays,mid=(a+b)/2;
      const width=i===0||i===bays-1?.61:.70+(i%3)*.039;
      const start=mid-(b-a)*width/2,end=mid+(b-a)*width/2;
      const pierAt=(u,top,inset)=>{
        const widen=(i===0&&openStart?.31:i===bays-1&&openEnd?-.31:0)*(b-a);
        const f=lerp(start-(top?.003:0),end+(top?.003:0),u)+(top?0:widen);
        return top?at(f,fasciaBase(f)+.018,flare*(1-fasciaBase(f)/upper)-inset):at(f,.015,flare-inset);
      };
      const toe=u=>pierAt(u,false,0),topEdge=u=>pierAt(u,true,0);
      const toeInner=u=>pierAt(u,false,.56),topInner=u=>pierAt(u,true,.59);
      strip(columnade,baseStone,toe,topEdge,3,[2.55,2.55]);
      // A substantial return in each bay creates shade even at map scale.
      for(const r of [0,1]){
        strip(columnade,underside,u=>toe(r).lerp(toeInner(r),u),u=>topEdge(r).lerp(topInner(r),u),1);
      }
      const c=at(i/bays,.1,-3.612),d=c.clone().setY(4.46);
      beam(columnade,bronze,c,d,.09,.10,cube);
      if(!hk.far){
        for(const h of [.39,1.02,2.14,3.27,4.26])beam(columnade,bronze,at(a,h,-3.58),at(b,h,-3.58),.04,.068,cube);
        for(const k of [.43,.5,.57]){
          const t=lerp(a,b,k);
          beam(columnade,k===.5?bronze:metal,at(t,k===.5?.14:.91,-3.54),at(t,k===.5?4.44:1.43,-3.54),.031);
        }
        const pos=at(mid,4.405,-1.95);
        batch(columnade,cylinder,lamp,pos,v(.117,.043,.117));
        const foot=at(mid,.09,flare);
        hk.contact(columnade,foot.x,.092,foot.z,3.84,3.66,.58);
      }
      const door=at(b-.001,.09,-3.59);
      beam(columnade,metal,door.clone().setY(.97),door.clone().setY(1.40),.054);
      const s=at(mid,4.42,-1.95);
      beam(columnade,dark,s,s.clone().setY(4.26),.149);
    }
    const sill=u=>at(u,.19,-3.72);
    strip(columnade,bronze,u=>sill(u).setY(.09),sill,bays);
    strip(columnade,bronze,u=>sill(u).setY(2.27),u=>sill(u).setY(2.35),bays);
  }
  plinth(straightWest,8,4.87,false,true);
  plinth(walkFront,35,4.37,true,true);
  plinth(straightSouth,12,3.76,true,true);

  function skylight(parent,roof,u,s,w,l){
    const frame=(a,b,h=.02)=>roof(a,b).add(v(0,h,0));
    const du=l/2,dv=w/2;
    const pane=(a,b,h)=>frame(lerp(u-du,u+du,a),lerp(s-dv,s+dv,b),h);
    grid(parent,roofEdge,(a,b)=>pane(a,b,.016),10,8,(a,b)=>[a,b]);
    grid(parent,glass,(a,b)=>pane(lerp(.048,.952,a),lerp(.072,.928,b),.116),8,6,(a,b)=>[a*2,b*5]);
    for(let i=0;i<=8;i++){
      const t=i/8;
      beam(parent,metal,pane(t,.05,.169),pane(t,.95,.169),.064,.064,cube);
    }
    for(const b of [.05,.48,.95]){
      for(let i=0;i<12;i++){
        beam(parent,metal,pane(i/12,b,.157),pane((i+1)/12,b,.157),.07,.077,cube);
      }
    }
  }
  skylight(concert,wingWest,.262,.548,.123,.085);
  skylight(theatre,wingEast,.783,.558,.505,.074);

  // Salisbury Road side: the public concourse remains visible beneath the
  // signed canopy. Two tiled cylinders continue past the upper curved hood.
  const stairsX=-23.25,stairsWidth=23.9;
  const northDeck=[[-60,-76.05],[-4.45,-75.85],[1.2,-70.8],[1.2,-51.4],[-61.0,-51.4]];
  top(foyer,smoothPaving,northDeck,.035);
  box(foyer,underside,-24.95,.30,-49.78,44.45,.55,3.84);
  const nStart=-45.6,nEnd=-3.9;
  for(let i=0;i<18;i++){
    const y=.154+(i+1)*.234,z=-62.19+(i+.5)*.63;
    box(foyer,stairColor,stairsX,y-.117,z,stairsWidth,.234,.66);
    box(foyer,cap,stairsX,y-.008,z-.311,stairsWidth,.027,.048);
    if(i<17) box(foyer,underside,stairsX,(y-.234)/2,z,stairsWidth,y-.234,.648);
  }
  box(foyer,stairColor,stairsX,4.333,-49.6,stairsWidth,.28,2.96);
  for(const x of [stairsX-stairsWidth/2-.22,-23.35,stairsX+stairsWidth/2+.22]){
    const start=v(x,1.08,-62.99),end=v(x,5.36,-51.08);
    beam(foyer,metal,start,end,.045);
    beam(foyer,metal,start.clone().add(v(0,-.39,0)),end.clone().add(v(0,-.39,0)),.035);
    for(let i=0;i<=7;i++){
      const head=start.clone().lerp(end,i/7);
      beam(foyer,metal,head,head.clone().add(v(0,-.94,0)),.037);
    }
    if(x!==-23.35){
      strip(foyer,baseStone,u=>start.clone().lerp(end,u).add(v(0,-1.05,-.29)),
        u=>start.clone().lerp(end,u).add(v(0,-.64,-.29)),15);
    }
  }
  function northGlazing(x1,x2,base,height,z,inside=false){
    const m=inside?litGlass:glass,bays=Math.round((x2-x1)/1.46);
    for(let i=0;i<bays;i++){
      const a=lerp(x1,x2,i/bays),b=lerp(x1,x2,(i+1)/bays);
      grid(foyer,m,(u,s)=>v(lerp(a,b,u),base+height*s,z),1,1,(u,s)=>[u,s]);
      box(foyer,bronze,a,base+height*.5,z-.042,.078,height,.104);
      if(base<5){
        box(foyer,bronze,(a+b)*.5,base+.225,z-.042,b-a,.136,.10);
        box(foyer,metal,a+.33,base+1.035,z-.123,.035,.21,.065);
      }
    }
    for(const y of [base,base+height*.66,base+height]){
      box(foyer,bronze,(x1+x2)*.5,y,z-.051,x2-x1,.085,.094);
    }
  }
  northGlazing(-57.2,-49.65,.25,3.32,-50.39,true);
  northGlazing(-45.35,-35.48,.23,3.52,-50.22,true);
  northGlazing(-10.96,1.71,.23,3.52,-50.22,true);
  northGlazing(nStart,nEnd,4.63,4.71,-51.03);
  northGlazing(nStart+1.77,nEnd-1.09,10.38,2.29,-51.16);
  strip(foyer,baseStone,u=>v(lerp(nStart,nEnd,u),9.34,-51.21),u=>v(lerp(nStart,nEnd,u),10.38,-51.21),24);
  strip(foyer,baseStone,u=>v(lerp(nStart,nEnd,u),12.67,-51.23),u=>v(lerp(nStart,nEnd,u),13.43,-51.23),24);
  for(const x of [-44.97,-4.55]){
    box(foyer,baseStone,x,2.41,-53.41,1.34,4.82,5.2);
    box(foyer,baseStone,x,8.75,-51.08,1.34,9.15,.98);
  }
  function roundTile(p,x,z,r,height){
    grid(p,stone,(u,s)=>v(x+Math.cos(u*Math.PI*2)*r,height*s,z+Math.sin(u*Math.PI*2)*r),32,1,
      (u,s)=>[u*2*Math.PI*r/2.56,height*s/2.56]);
    batch(p,post,cap,v(x,height-.035,z),v(r,.07,r));
    batch(p,post,underside,v(x,.105,z),v(r+.024,.21,r+.024));
  }
  roundTile(foyer,-42.34,-59.27,.80,14.95);
  roundTile(foyer,-8.58,-58.47,1.02,17.18);
  roundTile(foyer,-30.76,-51.34,.86,15.29);
  const canopyOutline=[[-48.8,-62.72],[-2.18,-62.72],[-2.18,-58.83],[1.32,-57.66],
    [1.32,-52.15],[-48.8,-52.15]];
  // Cut the staircase through the podium. Keep the full fascia over
  // the first riser and an open landing all the way to the glazed doors.
  prism(foyer,stone,[[-48.8,-62.72],[-2.18,-62.72],[-2.18,-60.89],[-48.8,-60.89]],3.80,4.94,cap);
  prism(foyer,stone,[[-48.8,-60.89],[-35.65,-60.89],[-35.65,-52.15],[-48.8,-52.15]],3.80,4.94,cap);
  prism(foyer,stone,[[-10.85,-60.89],...canopyOutline.slice(2,5),[-10.85,-52.15]],3.80,4.94,cap);
  if(!hk.far){
    for(const x of [-35.68,-10.82]){
      for(let j=0;j<9;j++)box(foyer,bronze,x,5.48,-60.97+j*1.09,.059,1.12,.07);
      for(const y of [5.1,5.53,6.03])box(foyer,metal,x,y,-56.56,.083,.072,9.02);
    }
    for(let j=0;j<28;j++){
      const x=nStart+(j+.5)*(nEnd-nStart)/28;
      box(foyer,bronze,x,7.03,-51.14,.053,4.75,.12);
      for(const side of [-1,1]){
        box(foyer,metal,x+.13*side,5.71,-51.309,.037,.62,.049);
        for(const y of [5.47,5.95])box(foyer,copper,x+.13*side,y,-51.216,.05,.049,.2);
      }
      box(foyer,cap,x,5.59,-51.22,1.39,.054,.025);
      if(j%3===1)box(foyer,lamp,x,7.67,-51.18,.88,.092,.08);
    }
    for(const [x,label] of [[-29.3,"音樂廳   CONCERT HALL"],[-17.7,"大劇院   GRAND THEATRE"]]){
      box(foyer,bronze,x,7.18,-51.28,5.25,.59,.2);
      hk.lettering(foyer,label,4.76,.41,x,7.18,-51.39,Math.PI,"#fff0cb","Arial");
    }
    for(let i=0;i<33;i++){
      const x=-47.2+i*1.301;
      for(let j=0;j<8;j++)beam(foyer,copper,overhang(i/32,j/8).add(v(0,-.415,0)),overhang(i/32,(j+1)/8).add(v(0,-.415,0)),.05,.083,cube);
      box(foyer,lamp,x,3.771,-61.68,.61,.072,.14);
    }
    for(let i=0;i<18;i++){
      const y=.154+(i+1)*.234,z=-62.19+i*.63;
      for(let j=0;j<10;j++)box(foyer,baseStone,stairsX-10.75+j*2.39,y+.004,z+.32,.016,.012,.58);
      for(const x of [-34.97,-23.38,-11.58])box(foyer,granite,x,y+.014,z+.32,.162,.023,.598);
    }
  }
  strip(foyer,metal,u=>v(lerp(-48.8,-2.18,u),4.92,-62.73),u=>v(lerp(-48.8,-2.18,u),5.01,-62.73),18);
  function overhang(u,s){
    const z=lerp(-63.74,-51.81,s)+1.24*Math.cos(u*Math.PI*2)*(1-s);
    return v(lerp(-47.7,-5.0,u),11.39+2.16*u*u+1.18*s+.41*Math.sin(Math.PI*s),z);
  };
  for(const [dy,m] of [[.26,stone],[-.41,underside]]){
    grid(foyer,m,(u,s)=>overhang(u,s).add(v(0,dy,0)),35,8,(u,s)=>[u*16,s*4.6]);
  }
  for(const s of [0,1]){
    strip(foyer,stone,u=>overhang(u,s).add(v(0,-.42,0)),u=>overhang(u,s).add(v(0,.26,0)),42);
    strip(foyer,bronze,u=>overhang(u,s).add(v(0,-.43,0)),u=>overhang(u,s).add(v(0,-.37,0)),42);
  }
  for(const u of [0,1]){
    strip(foyer,stone,s=>overhang(u,s).add(v(0,-.42,0)),s=>overhang(u,s).add(v(0,.27,0)),20);
  }

  const namePlate=texture(1536,144,(ctx,w,h)=>{
    const gradient=ctx.createLinearGradient(0,0,0,h);
    gradient.addColorStop(0,"#3b3028");gradient.addColorStop(1,"#261f19");
    ctx.fillStyle=gradient;ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="600 56px 'PingFang TC','Heiti TC',sans-serif";
    ctx.fillText("香港文化中心",w/2,h*.30,w*.88);
    ctx.font="600 45px Georgia,serif";
    ctx.fillText("HONG KONG CULTURAL CENTRE",w/2,h*.76,w*.98);
  },false);
  const nameMaterial=new T.MeshBasicMaterial({map:namePlate,transparent:true,depthWrite:false,side:T.DoubleSide});
  grid(foyer,nameMaterial,(u,s)=>v(lerp(-17.28,-39.46,u),3.854+s*1.01,-62.733),1,1,(u,s)=>[u,s]);
  for(const x of [-46.5,-43.8,-17.1,-14.4,-12,-7.43,-5.2]){
    batch(foyer,cylinder,dark,v(x,3.753,-61.77),v(.13,.13,.13));
    batch(foyer,cylinder,lamp,v(x,3.67,-61.77),v(.078,.028,.078));
  }
  for(const [x,z] of [[-49.45,-61.14],[-42.4,-64.1],[-34.55,-64.08],[-6.1,-64.02],[-1.88,-64.04]]){
    batch(foyer,post,metal,v(x,.526,z),v(.086,1.04,.086));
    batch(foyer,post,granite,v(x,.046,z),v(.128,.094,.128));
  }
  for(const [x,caption] of [[-50.9,"售票處  BOX OFFICE"],[-6.65,"大堂  FOYER"]]){
    const info=texture(512,64,(ctx,w,h)=>{
      ctx.fillStyle="#d5cdbb";ctx.fillRect(0,0,w,h);
      ctx.font="600 27px Arial,'PingFang TC',sans-serif";ctx.fillStyle="#473a32";
      ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.fillText(caption,w/2,h/2,w-20);
    },false);
    const sign=mat(0xf6efdf,.9,{map:info});
    grid(foyer,sign,(u,s)=>v(x+1.35-2.7*u,2.72+.31*s,-51.01),1,1,(u,s)=>[u,s]);
  }

  const studios=[[-4.43,-55.86],[3.03,-62.97],[3.01,-74.86],[44.17,-74.38],[44,-55.74]];
  prism(service,stone,studios,.02,10.75,granite);
  strip(service,glass,u=>v(lerp(6.82,42.46,u),.59,-74.83),u=>v(lerp(6.82,42.46,u),2.73,-74.83),23);
  strip(service,glass,u=>v(lerp(5.70,42.54,u),7.89,-55.71),u=>v(lerp(5.70,42.54,u),9.19,-55.71),22);
  for(const z of [-74.86,-55.70]) for(let i=0;i<22;i++){
    box(service,bronze,7.06+i*1.661,z<-60?1.68:8.54,z,.077,z<-60?2.2:1.30,.1);
  }
  for(const [x,z,w,d,height] of [[14,-67.2,5.7,3.9,1.41],[37.8,-64.9,4.6,2.9,.91],[4.4,-60.4,2.7,1.85,.62]]){
    box(service,underside,x,10.75+height/2,z,w,height,d);
    box(service,cap,x,10.75+height,z,w+.17,.085,d+.18);
  }
  // East service lane at the gallery connection.
  const serviceBase=[[52.0,-51.45],[60.45,-40.95],[60.45,57.55],[58.25,59.3],[58.25,-28.2],[49.2,-45.9]];
  top(service,smoothPaving,serviceBase,.055);
  strip(theatre,baseStone,u=>eastBack(u).setY(.09),u=>eastBack(u).setY(5.14),76,[2.61,2.54]);
  for(const [x,z,w] of [[59.25,-22.6,2.51],[59.25,-13.7,2.51],[59.25,30.6,4.5],[59.25,43.8,3.54]]){
    box(theatre,bronze,x,1.62,z,.162,3.15,w);
    box(theatre,glass,x+.096,1.69,z,.081,2.86,w-.27);
    box(theatre,metal,x+.145,1.21,z,.076,.23,.095);
  }

  // The jointed granite court ties in with the existing Clock Tower model.
  const square=[[-72.0,-54.1],[-60.2,-55.9],[-55.1,-49.0],[-55.1,-22.2],[-24.65,-11.1],
    [-9.65,-3.2],[1.4,10.8],[6.5,22.7],[21.5,60.68],[63.25,60.68],[62.85,76.2],
    [-25.75,76.2],[-42.29,72.13],[-54.28,65.36],[-64.74,56.08],[-74.15,42.16],
    [-79.4,29.77],[-80.46,23.5],[-78.22,17.2],[-74.0,5.9],[-74.0,-23.37],[-72.0,-43.4]];
  top(grounds,coarsePaving,square,.025,5.28);
  const approach=curve([[-68.6,-39.7],[-68.3,-27.7],[-54.9,-22.3],[-33.0,-15.9],[-13.5,-6.98],
    [-3.9,1.35],[4.8,16.8],[11.4,33.3],[20.1,54.6],[25.2,67.4],[52.8,69.85]]);
  grid(grounds,smoothPaving,(u,s)=>point(approach,u,.033).add(offset(approach,u,lerp(3.02,6.43,s))),
    94,2,(u,s)=>[u*28,s*.8]);
  for(const delta of [3.09,6.39]){
    grid(grounds,granite,(u,s)=>point(approach,u,.041).add(offset(approach,u,delta+.125*s)),
      94,1,(u,s)=>[u*26,s]);
  }
  const leafMap=texture(128,128,(ctx,w,h)=>{
    ctx.fillStyle="#818c68";ctx.fillRect(0,0,w,h);
    for(let i=0;i<2900;i++){
      ctx.fillStyle=i%3?"#52634323":"#e4daa044";
      ctx.fillRect(rand()*w,rand()*h,1.43+rand()*2.63,.79+rand()*1.42);
    }
  });
  const plantPalette=[0x64794e,0x728755,0x5f7448,0x7b8b5b,0x778a52].map(c=>mat(c,.95,{map:leafMap}));
  const figLeaves=(()=>{
    const points=[],colors=[];
    for(let i=0;i<52;i++){
      const y=(i+.5)/52*2-1,r=Math.sqrt(1-y*y),a=i*2.399963;
      const center=v(Math.cos(a)*r,y,Math.sin(a)*r).multiplyScalar(.76+rand()*.38);
      const direction=v(-Math.sin(a),.16+.47*rand(),Math.cos(a)).normalize();
      const across=v(direction.z,.23,-direction.x).normalize();
      const length=.12+rand()*.18,width=.042+rand()*.045;
      const start=center.clone().addScaledVector(direction,-length);
      const end=center.clone().addScaledVector(direction,length);
      const left=center.clone().addScaledVector(across,width),right=center.clone().addScaledVector(across,-width);
      const ridge=center.clone().add(v(0,.042,0)),tint=.52+rand()*.44;
      for(const a of [start,left,ridge,left,end,ridge,end,right,ridge,right,start,ridge]){
        points.push(...a.toArray());colors.push(tint*.49,tint*.57,tint*.34);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(points,3));
    g.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    g.computeVertexNormals();return g;
  })();
  const figLeafMaterial=mat(0x9fac83,.95,{vertexColors:true});
  const bark=mat(0x645042,.98);
  const palmLeaf=mat(0xb3bd91,.83,{vertexColors:true});
  const inspectionLeaves=group("cultural_piazza_leaf_detail",grounds);
  const fronds=(()=>{
    const geometry=new T.BufferGeometry();
    const points=[],colors=[];
    function leaflet(p,q,w,tint){
      const axis=q.clone().sub(p).normalize(),side=v(-axis.z,.17,axis.x).normalize().multiplyScalar(w);
      const mid=p.clone().lerp(q,.45).add(v(0,.038,0));
      for(const a of [p,mid.clone().add(side),q,p,q,mid.clone().sub(side)]){
        points.push(...a.toArray());colors.push(.48*tint,.65*tint,.34*tint);
      }
    }
    const spine=t=>v(t,.31*Math.sin(Math.PI*t)-.31*t*t,.11*t*t);
    for(let i=1;i<=21;i++){
      const t=i/23,p=spine(t);
      leaflet(spine((i-1)/23),p,.011,.95);
      for(const sign of [-1,1]){
        const extent=(.26+.11*Math.sin(Math.PI*t))*Math.sin(Math.PI*t)**.66;
        leaflet(p,p.clone().add(v(.093+.052*t,-.041-.14*t,sign*extent)),.038*(1-.57*t),.87+rand()*.19);
      }
    }
    geometry.setAttribute("position",new T.Float32BufferAttribute(points,3));
    geometry.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    geometry.computeVertexNormals();
    return geometry;
  })();
  function palm(p,x,z,h,lean){
    const arc=t=>v(x+lean*t*t,h*t,z+.38*t*t);
    for(let i=0;i<9;i++) beam(p,bark,arc(i/9),arc((i+1)/9),.194-.008*i);
    for(let i=0;i<27;i++){
      const t=(i+.33)/27,point=arc(t);
      batch(p,cylinder,underside,point,v(.182-.058*t,.042,.179-.055*t));
    }
    const top=arc(1);batch(p,cylinder,bark,top,v(.20,.48,.20));
    for(let i=0;i<13;i++){
      const scale=h*(.32+rand()*.14);
      const centre=top.clone().add(v(0,.013*(i%4),0));
      batch(p,fronds,palmLeaf,centre,v(scale,scale*(i<8?1.08:.68),scale),i*2.39+rand()*.34);
    }
  }
  function fig(p,x,z,h){
    const middle=v(x,h*.66,z);
    beam(p,bark,v(x,0,z),middle,h*.033);
    for(let j=0;j<12;j++){
      const angle=j*2.39996,r=(.09+rand()*.20)*h;
      const end=middle.clone().add(v(Math.cos(angle)*r,h*(rand()*.26),Math.sin(angle)*r));
      beam(p,bark,middle.clone().setY(h*.41),end,h*.013);
      for(let k=0;k<8;k++){
        const scale=(.074+rand()*.08)*h;
        const center=end.clone().add(v((rand()-.5)*h*.24,(rand()-.5)*h*.19,(rand()-.5)*h*.24));
        const angle=rand()*6.28;
        batch(p,twig,plantPalette[(j+k)%plantPalette.length],center,v(scale*1.04,scale*.59,scale*.90),angle);
        if(k%2===0){
          batch(inspectionLeaves,figLeaves,figLeafMaterial,center.clone().add(v(0,scale*.19,0)),
            v(scale*1.43,scale*.98,scale*1.25),angle);
        }
      }
    }
  }
  const greens=[
    {x:-35.52,z:4.23,w:15.9,d:5.3,a:.48,trees:[[-4.8,0,5.95],[2.1,0,5.31]]},
    {x:-23.2,z:14.5,w:17.6,d:5.65,a:.57,trees:[[-5.5,0,5.33],[.14,0,6.82],[5.9,-.15,5.71]]},
    {x:-14.23,z:31.85,w:21.1,d:6.05,a:1.09,trees:[[-6.9,0,6.21],[-.4,.3,5.9],[6.1,-.25,5.43]]},
    {x:-2.12,z:48.86,w:18.15,d:5.6,a:1.09,trees:[[-6.1,0,5.93],[.26,0,6.28],[6.01,.1,5.37]]},
    {x:6.8,z:64.66,w:13.4,d:4.65,a:.65,trees:[[-3.6,0,5.72],[3.3,.2,5.42]]}
  ];
  for(const {x,z,w,d,a,trees} of greens){
    const shift=(u,s)=>[x+u*Math.cos(a)-s*Math.sin(a),z+u*Math.sin(a)+s*Math.cos(a)];
    const ring=[[-w/2,-d*.35],[-w/2+.78,-d/2],[w/2-.68,-d/2],[w/2,-d/2+.61],
      [w/2,d/2-.65],[w/2-.65,d/2],[-w/2+.70,d/2],[-w/2,d/2-.66]].map(([u,s])=>shift(u,s));
    prism(grounds,granite,ring,.02,.23,soil);
    top(grounds,turf,ring.map(([a,b])=>[lerp(a,x,.09),lerp(b,z,.13)]),.242,3.7);
    for(const [u,s,h] of trees){const [a,b]=shift(u,s);fig(grounds,a,b,h);}
    for(let i=0;i<Math.round(w*3.7);i++){
      const [a,b]=shift((rand()-.5)*(w-1.44),(rand()-.5)*(d-1.11)),s=.17+rand()*.31;
      batch(grounds,twig,plantPalette[i%5],v(a,.23+s*.35,b),v(s,.48*s,s));
    }
    for(const u of [-w*.28,w*.27]){
      const [px,pz]=shift(u,d*.54);
      box(grounds,granite,px,.27,pz,2.52,.48,.46,-a);
      box(grounds,copper,px,.525,pz,2.56,.065,.51,-a);
    }
  }
  const palmCentres=[[-63.2,-15.4],[-54.6,-11.8],[-46.4,-8.9],[-38.0,-5.45],
    [-29.5,-1.2],[-22.6,2.55],[-14.3,9.1],[-9.0,15.6],[-5.2,23.9],
    [-1.5,33.6],[2.72,44.3],[6.48,53.8],[12.3,64.2],[22.0,67.7],[31.1,67.6],
    [40.0,67.6],[48.8,67.6],[56.8,67.6]];
  for(let i=0;i<palmCentres.length;i++){
    const [x,z]=palmCentres[i];
    box(grounds,granite,x,.076,z,1.45,.144,1.45,-.13);
    box(grounds,soil,x,.154,z,1.30,.031,1.30,-.13);
    palm(grounds,x,z,4.59+rand()*1.18,(rand()-.5)*.59);
  }
  function lightPost(p,x,z,angle=0){
    const arm=v(Math.cos(angle)*.78,0,Math.sin(angle)*.78);
    const origin=v(x,0,z),end=origin.clone().setY(4.32);
    beam(p,bronze,origin,end,.069);
    batch(p,cylinder,granite,v(x,.20,z),v(.14,.38,.14));
    beam(p,bronze,end,end.clone().add(arm),.042);
    const light=end.clone().add(arm);
    box(p,bronze,light.x,4.31,light.z,.51,.104,.215,-angle);
    box(p,lamp,light.x,4.25,light.z,.39,.024,.144,-angle);
  }
  for(const [x,z,a] of [[-65.2,-24.1,1.51],[-51.3,-2.9,.93],[-33.3,10.4,.91],
    [-18.7,24.9,.4],[-11.1,43.82,.14],[-7.1,60.0,-.6],[15.7,69.6,-.66],
    [38.9,71.2,-1.24],[59.3,69.1,-1.55],[-57.9,-67.3,.66],[-31.6,-74.0,.68]]){
    lightPost(grounds,x,z,a);
  }
  for(const [x,z,angle] of [[-58.7,-14.49,-.28],[-9.1,36.04,-1.08],[-2.4,54.96,-1.09],[34.7,65.27,0]]){
    box(grounds,granite,x,.193,z,.07,.383,2.39,angle);
    box(grounds,bronze,x,.404,z,.084,.073,2.40,angle);
  }
  const rails=curve([[-78.86,27.85],[-76.12,39.53],[-68.07,53.05],[-55.18,65.38],
    [-42.68,71.72],[-27.3,74.82],[-8.3,75.31],[24.59,75.34],[61.13,75.35]]);
  for(let i=0;i<73;i++){
    const a=i/73,b=(i+1)/73;
    const upright=point(rails,a,.04);
    beam(grounds,metal,upright,upright.clone().setY(1.07),.047);
    for(const y of [.22,.56,1.07]) beam(grounds,metal,point(rails,a,y),point(rails,b,y),y>1?.041:.023);
  }
  const lowerPier=[[-90.63,25.37],[-82.28,23.65],[-78.66,34.75],[-72.51,45.24],[-65.63,54.63],
    [-56.33,62.87],[-46.61,69.16],[-35.17,73.1],[-24.8,74.36],[63.39,75.36],[64.22,84.9],
    [-67.21,85.29],[-76.69,81.74],[-79.8,76.67]];
  prism(setting,granite,lowerPier,-1.93,-1.06,coarsePaving);
  const drop=[[-80.46,23.5],[-79.4,29.77],[-74.15,42.16],[-64.74,56.08],[-54.28,65.36],
    [-42.29,72.13],[-25.75,76.2],[62.85,76.2]];
  const retaining=curve(drop);
  strip(setting,granite,u=>point(retaining,u,-1.23).add(offset(retaining,u,.54)),
    u=>point(retaining,u,.028),82,[4.25,2.69]);
  for(let i=0;i<7;i++){
    box(setting,granite,-75.7+i*.216,-.98+i*.154,28.0+i*.190,3.52-i*.184,.15,4.54,-.49);
  }
  const pierCoping=curve([[-89.9,26.8],[-82.08,68.5],[-78.5,79.13],[-68.25,84.36],[-29.21,84.52],[64.11,84.54]]);
  for(let i=0;i<56;i++){
    const a=i/56,b=(i+1)/56;
    const at=point(pierCoping,a,-1.02);
    beam(setting,metal,at,at.clone().setY(.02),.044);
    for(const y of [-.75,-.41,-.01]) beam(setting,metal,point(pierCoping,a,y),point(pierCoping,b,y),.026);
  }

  const sconce=new T.MeshBasicMaterial({color:0xffd599});
  for(let i=0;i<29;i++){
    const t=(i+.30)/29,p=point(walkFront,t,1.57).add(offset(walkFront,t,3.93));
    batch(night,cylinder,sconce,p,v(.133,.069,.13));
  }
  const glow=(color,intensity,x,y,z,tx,ty,tz,distance,angle)=>{
    const light=new T.SpotLight(color,intensity,distance,angle,.96,2);
    if(detail==="district")light.intensity*=.57;
    light.position.set(x,y,z);light.target.position.set(tx,ty,tz);night.add(light,light.target);
  };
  glow(0xffebd1,3800,-50.0,1.45,-9.3,-45,19,-19,48,.98);
  glow(0xffdcb5,5000,-18.2,1.42,10,-12,16.6,-4,45,1.00);
  glow(0xffecd3,5800,-1.0,1.50,34,6.5,19,25.1,48,1.00);
  glow(0xffe2bd,6700,15.75,1.51,67,21.2,24.63,56.05,62,.94);
  glow(0xffdbc6,4700,47.0,1.65,66.8,47,19.7,56.8,52,.92);
  for(const {p,g,m,items} of batches.values()){
    const part=new T.InstancedMesh(g,m,items.length);
    items.forEach((matrix,i)=>part.setMatrixAt(i,matrix));
    part.computeBoundingBox();p.add(part);
  }
  for(const cluster of [concert,theatre,seam,columnade,foyer,service,grounds,setting]){
    cluster.traverse(part=>{
      if(!part.isMesh||part.material.transparent) return;
      part.castShadow=part.parent!==grounds||part.isInstancedMesh;
      part.receiveShadow=true;
    });
  }
  root.userData.detailViews={
    harbour:{target:[-10.65,20.5,17.3],theta:-.77,phi:1.465,span:87,frameWidth:169},
    roof:{target:[.5,19.5,-.5],theta:-.55,phi:.46,span:112,frameWidth:158},
    colonnade:{target:[-16.6,9.32,2.81],theta:-1.42,phi:1.73,distance:34,fieldOfView:53,
      mobile:{target:[-16.2,8.18,3.15],distance:42,fieldOfView:56}},
    entrance:{target:[-23.9,6.65,-56.32],theta:-2.89,phi:1.65,distance:26.7,fieldOfView:56,
      mobile:{target:[-24.2,6.85,-56.16],theta:-2.84,distance:35.7,fieldOfView:62}},
    valley:{target:[20,20,-17],theta:-.96,phi:.68,distance:26,fieldOfView:48},
    landing:{target:[-18.1,6.42,-51.12],theta:2.997,phi:1.64,distance:7.49,fieldOfView:62},
    arcade:{target:[-32.1,2.32,-14.79],theta:-1.961,phi:1.62,distance:11,fieldOfView:59},
    piazza:{target:[-39.0,14.28,34.72],theta:-.56,phi:1.07,span:83,frameWidth:111},
    night:{target:[-10.65,20.5,17.3],theta:-.77,phi:1.43,span:89,frameWidth:171,
      exposure:1.11,lightScale:[.27,.082,.20]}
  };
  let clock;
  root.userData.setPreviewView=view=>{
    setting.visible=!connected&&(view==="piazza"||view==="harbour"||view==="night");
    hk.strength.value=view==="night"?.16:1;
    night.visible=view==="night";
    lamp.emissiveIntensity=view==="night"?1.42:.30;
    glass.emissive.setHex(view==="night"?0x402005:0);
    inspectionLeaves.visible=connected||view!=="map";
    if(setting.visible&&!clock){
      clock=window.buildTsimShaTsuiClockTower();
      clock.position.set(-71.30,.033,10.88);
      clock.rotation.y=-T.MathUtils.degToRad(45.52);
      setting.add(clock);
    }
    if(setting.visible) clock.userData.setPreviewView();
  };
  root.userData.setPreviewView("map");
  return root;
};
