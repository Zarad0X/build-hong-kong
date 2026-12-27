// Central Market, post-revitalisation. Metres from OSM 988672084.
// +X faces Des Voeux Road Central; +Z faces Queen Victoria Street.
//
// detail: "map" is the light distant model. "mapExterior" replaces it when the map comes close
// and is the viewer's daytime model with the same finishes, less what only the viewer can
// carry: its fading ground and the stair that lands on it, the stand-in block for the bank
// across Des Voeux Road (the base map draws that building), the lamps, and floor fittings a
// few centimetres across that cannot be made out from outside. With no argument it builds
// the viewer.
window.buildCentralMarket=(detail="studio")=>{
  const T=window.THREE,map=detail==="map";
  const root=new T.Group();
  const hk=window.makeHKFinishes(root,detail),atlas=hk.atlas,studio=!map&&!atlas;
  const section=(name,p=root)=>{
    const g=new T.Group();
    g.name=name;p.add(g);
    return g;
  };
  const building=section("central_market_structure");
  const exterior=section("central_market_facades",building);
  const glassEnd=section("central_market_des_voeux_end",building);
  const roof=section("central_market_roof",building);
  const floors=[0,1,2].map(i=>section("central_market_floor_"+i,building));
  const upperWalk=section("central_market_atrium_bridges",building);
  const history=section("central_market_grand_staircase",building);
  const lanes=section("central_market_footbridges");
  const lowerContext=section("central_market_streetscape");
  const traffic=section("central_market_tram_and_street_fittings");
  const props=section("central_market_market_furnishings");
  const electrical=section("central_market_studio_lights");
  const night=section("central_market_night_lights");
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const up=v(0,1,0), twoPi=2*Math.PI;
  const clamp=T.MathUtils.clamp, lerp=T.MathUtils.lerp;
  const range=n=>Array.from({length:n},(_,i)=>i);
  const cube=new T.BoxGeometry(1,1,1);
  const post=new T.CylinderGeometry(1,1,1,map?6:12);
  const leafGeo=new T.IcosahedronGeometry(1,map?0:1);
  const signPlane=new T.PlaneGeometry(1,1);
  const sets=new Map(),faces=new Map(),temp=new T.Object3D();
  const levels={g:.18,one:5.12,two:10.19,roof:15.41,parapet:16.48};
  const dims={left:-49.21,right:49.22,north:-19.76,south:19.76};
  const atrium={left:-32.18,right:28.22,north:-5.38,south:5.34,crossing:4.76,width:5.46};
  const stairBounds={left:-40.86,right:-32.46,north:-6.45,south:6.42};

  function random(seed){
    return ()=>{
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return seed/4294967296;
    };
  }
  function bitmap(size,draw){
    const c=document.createElement("canvas");
    c.width=c.height=size;
    draw(c.getContext("2d"),size);
    const texture=new T.CanvasTexture(c);
    texture.colorSpace=T.SRGBColorSpace;
    texture.anisotropy=map?2:8;
    texture.wrapS=texture.wrapT=T.RepeatWrapping;
    return texture;
  }
  const material=(color,roughness=.77,options={})=>new T.MeshStandardMaterial({color,roughness,...options});
  function speckle(background,tones,count,seed,mode){
    return bitmap(256,(c,n)=>{
      const r=random(seed);
      c.fillStyle=background;c.fillRect(0,0,n,n);
      if(mode==="stone"){
        for(let i=0;i<100;i++){
          const x=r()*n,y=r()*n,radius=5+19*r(),fog=c.createRadialGradient(x,y,0,x,y,radius);
          fog.addColorStop(0,r()<.62?"#807c601e":"#c5b79f23");fog.addColorStop(1,"#f0ebd900");
          c.fillStyle=fog;c.fillRect(x-radius,y-radius,radius*2,radius*2);
        }
      }
      for(let i=0;i<count;i++){
        const x=r()*n,y=r()*n,w=(mode==="terrazzo"?.55:.36)+r()**2*(mode==="terrazzo"?2.83:1.25);
        c.fillStyle=tones[i%tones.length];
        if(mode==="terrazzo"&&i%3===0){
          c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y+.55);c.lineTo(x+w*.46,y+w*.85);c.lineTo(x-w*.23,y+w*.43);c.fill();
        }else c.fillRect(x,y,w,w*(.42+r()*.84));
      }
    });
  }
  const shanghaiMap=speckle("#e7e0d3",["#726f6038","#fffaf09f","#aaa08f3a","#66635635"],9500,559,"stone");
  const terrazzoMap=speckle("#a9a59b",["#8282778a","#d2cebd8f","#5d5e5780","#d6d2c895","#85827a7f"],10600,704,"terrazzo");
  const plasterMap=speckle("#d4bb97",["#9e724a4d","#ffe2b978","#a58d714d","#b8967262"],7700,1186,"stone");
  const roofMap=speckle("#aba696",["#6e6b5990","#e0d6bb58","#7c7e5a56","#9e9a8260"],9600,725,"stone");
  const soilMap=speckle("#789150",["#525d366e","#d6d77c50","#9ca6559b","#566a3e8f"],12000,14703,"stone");
  const brassMap=speckle("#bca577",["#76613e50","#edcea059","#e4d19b90"],4800,6267);
  const woodMap=bitmap(256,(c,n)=>{
    const r=random(846);
    c.fillStyle="#ad885b";c.fillRect(0,0,n,n);
    for(let x=0;x<n;x+=16){
      c.fillStyle=r()<.5?"#d7b58545":"#78553341";c.fillRect(x,0,16,n);
      c.fillStyle="#675b423d";c.fillRect(x,0,1,n);
      for(let i=0;i<98;i++){
        c.fillStyle=r()<.68?"#603d2640":"#ecd2a052";
        c.fillRect(x+r()*14,r()*n,.3+r()*1.2,13+r()*90);
      }
    }
  });
  const glassMap=bitmap(160,(c,n)=>{
    const g=c.createLinearGradient(0,0,n,n);
    g.addColorStop(0,"#aabdbc");g.addColorStop(.25,"#8b9ea3");
    g.addColorStop(.63,"#5d7780");g.addColorStop(1,"#b2bdb9");
    c.fillStyle=g;c.fillRect(0,0,n,n);
    c.fillStyle="#e7e1ca19";c.fillRect(0,n*.15,n,n*.13);
    c.fillStyle="#dce1d11d";c.fillRect(n*.07,0,n*.9,n*.08);
  });
  const concrete=material("#fff6e9",.88,{map:shanghaiMap,bumpMap:shanghaiMap,bumpScale:.021});
  const soffit=material("#d6c7ab",.86,{map:shanghaiMap});
  const greyConcrete=material("#969789",.89,{map:roofMap,bumpMap:roofMap,bumpScale:.016});
  const bone=material("#ded9c8",.79);
  const white=material("#ece5d9",.71);
  const grey=material("#6e746b",.74);
  const frameBlack=material("#293337",.53,{metalness:.28});
  const steel=material("#88938c",.55,{metalness:.53});
  const trim=material("#474a46",.6);
  const grit=material("#c7bda8",.91,{map:terrazzoMap,bumpMap:terrazzoMap,bumpScale:.019});
  const stone=material("#e1d2b7",.80,{map:terrazzoMap,bumpMap:terrazzoMap,bumpScale:.014});
  const slate=material("#c9c5b7",.91,{map:terrazzoMap,bumpMap:terrazzoMap,bumpScale:.019});
  const oldPlaster=material("#f2dcb7",.82,{map:plasterMap,bumpMap:plasterMap,bumpScale:.014});
  const asphalt=material("#484d4d",.93,{map:roofMap,bumpMap:roofMap,bumpScale:.029});
  const tar=material("#b9b4a6",.93,{map:roofMap,bumpMap:roofMap,bumpScale:.025});
  const wood=material("#d3b084",.76,{map:woodMap,bumpMap:woodMap,bumpScale:.017});
  const honey=material("#c7a674",.74,{map:woodMap});
  const brass=material("#cfb17b",.52,{map:brassMap,metalness:.32});
  const moss=material("#a0b16c",.96,{map:soilMap,bumpMap:soilMap,bumpScale:.049});
  const soil=material("#544d3d",.97);
  const yellowLine=material("#d9ad49",.88);
  const accent=material("#a33852",.65);
  const wine=material("#9d303e",.76);
  const milk=material("#cbd7d1",.42,{metalness:.22});
  const glass=material("#d1e1dc",.27,{map:glassMap,metalness:.18,transparent:true,opacity:map?.90:.64,depthWrite:false,side:T.DoubleSide});
  const clear=material("#9dc3c5",.19,{metalness:.17,transparent:true,opacity:map?.74:.30,depthWrite:false,side:T.DoubleSide});
  const frost=material("#a9c5c1",.44,{map:glassMap,metalness:.11,transparent:true,opacity:.80,depthWrite:false,side:T.DoubleSide});
  const laminated=material("#c5cab1",.56,{metalness:.13,transparent:true,opacity:.73,side:T.DoubleSide,depthWrite:false});
  const opal=material("#d4cbb0",.37,{emissive:"#fff1ba",emissiveIntensity:.71});
  const coolLight=material("#e3e5d7",.29,{emissive:"#e0e8d4",emissiveIntensity:.63});
  const treeMat=["#40543a","#506847","#597449","#71854a","#818a4d","#54704d","#44623c"].map(c=>material(c,.94));
  const bark=material("#6d5b45",.89);
  // Finishes for the viewer and the close map model; from afar the plain colours stand in.
  // Each glazing has one name in all three details, so the map can borrow it at mid distance.
  // The walls are smooth painted render with no joints (Commons photographs of the Queen's
  // Road Central corner, 2024, and of a street entrance, 2023), so they are given none.
  hk.glass("central_market_windows",glass,.3,levels.parapet,1.13);
  hk.glass("central_market_clear_glass",clear,.16,levels.parapet,1.05);
  hk.glass("central_market_fritted_glass",frost,.14,levels.parapet,1.28);
  hk.glass("central_market_canopy_glass",laminated,.14,levels.parapet,1.28);
  hk.satin(steel,.3);hk.satin(frameBlack,.2);hk.satin(milk,.22);hk.satin(brass,.3);

  function instance(p,g,m,at,scale,rotation=0){
    const key=p.id+"/"+g.id+"/"+m.id;
    if(!sets.has(key))sets.set(key,{p,g,m,items:[]});
    temp.position.copy(at);temp.scale.copy(scale);
    if(typeof rotation==="number")temp.rotation.set(0,rotation,0);
    else temp.quaternion.copy(rotation);
    temp.updateMatrix();
    sets.get(key).items.push(temp.matrix.clone());
  }
  function box(p,m,x,y,z,w,h,d,angle=0){
    instance(p,cube,m,v(x,y,z),v(w,h,d),angle);
  }
  function cylinder(p,m,x,y,z,r,h){
    instance(p,post,m,v(x,y,z),v(r,h,r));
  }
  function beam(p,m,a,b,w,d=w,shape=cube){
    const delta=b.clone().sub(a);
    if(delta.lengthSq()<.000001)return;
    const length=delta.length();
    const q=new T.Quaternion().setFromUnitVectors(up,delta.multiplyScalar(1/length));
    instance(p,shape,m,a.clone().lerp(b,.5),v(w,length,d),q);
  }
  function frame(p,x,z,angle){
    const c=Math.cos(angle),s=Math.sin(angle);
    return {
      p,angle,
      at:(a,y,b)=>v(x+c*a+s*b,y,z-s*a+c*b),
      box:(m,a,y,b,w,h,d)=>box(p,m,x+c*a+s*b,y,z-s*a+c*b,w,h,d,angle)
    };
  }
  function quad(p,m,a,b,c,d,uv=null){
    const key=p.id+"/"+m.id;
    if(!faces.has(key))faces.set(key,{p,m,xy:[],uv:[]});
    const o=faces.get(key),pts=[a,b,c,d];
    for(const i of [0,1,2,0,2,3]){
      o.xy.push(...pts[i].toArray());
      o.uv.push(...(uv?.[i]??[pts[i].x/2.8,pts[i].z/2.8]));
    }
  }
  function mesh(p,g,m,shadows=true){
    const o=new T.Mesh(g,m);
    o.castShadow=shadows&&studio&&!m.transparent;
    o.receiveShadow=studio;
    p.add(o);
    return o;
  }
  const rect=(x1,z1,x2,z2)=>[[x1,z1],[x2,z1],[x2,z2],[x1,z2]];
  function rounded(x1,z1,x2,z2,radii,n=map?4:13){
    const corners=[[x1,z1,Math.PI],[x2,z1,-Math.PI/2],[x2,z2,0],[x1,z2,Math.PI/2]];
    const r=Array.isArray(radii)?radii:corners.map(()=>radii);
    return corners.flatMap(([x,z,a],i)=>{
      if(!r[i])return[[x,z]];
      const c=x+(i===0||i===3?1:-1)*r[i],d=z+(i<2?1:-1)*r[i];
      return range(n+1).map(j=>{
        const t=a+(Math.PI/2)*j/n;
        return[c+r[i]*Math.cos(t),d+r[i]*Math.sin(t)];
      });
    });
  }
  function slab(p,m,outline,top,bottom,holes=[],n=3.15){
    const viz=outline.map(([x,z])=>new T.Vector2(x,-z));
    const gaps=holes.map(g=>g.map(([x,z])=>new T.Vector2(x,-z)));
    const points=[...outline,...holes.flat()];
    const triangles=T.ShapeUtils.triangulateShape(viz,gaps).map(([a,b,c])=>{
      const [x,z]=points[a],[x1,z1]=points[b],[x2,z2]=points[c];
      return (z1-z)*(x2-x)-(x1-x)*(z2-z)>0?[a,b,c]:[a,c,b];
    });
    const count=points.length;
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute([
      ...points.flatMap(([x,z])=>[x,top,z]),...points.flatMap(([x,z])=>[x,bottom,z])
    ],3));
    g.setAttribute("uv",new T.Float32BufferAttribute([...points,...points].flatMap(([x,z])=>[x/n,z/n]),2));
    g.setIndex(triangles.flatMap(([a,b,c])=>[a,b,c,a+count,c+count,b+count]));
    g.computeVertexNormals();
    mesh(p,g,m);
    for(const [j,ring] of [outline,...holes].entries()){
      ring.forEach(([x,z],i)=>{
        const [a,b]=ring[(i+1)%ring.length],l=Math.hypot(a-x,b-z);
        if(j===0)quad(p,m,v(x,bottom,z),v(a,bottom,b),v(a,top,b),v(x,top,z),[[0,0],[l/n,0],[l/n,(top-bottom)/n],[0,(top-bottom)/n]]);
        else quad(p,m,v(a,bottom,b),v(x,bottom,z),v(x,top,z),v(a,top,b),[[0,0],[l/n,0],[l/n,(top-bottom)/n],[0,(top-bottom)/n]]);
      });
    }
  }
  function wall(p,m,points,low,high,unit=3.6){
    points.slice(0,-1).forEach(([x,z],i)=>{
      const [xx,zz]=points[i+1],length=Math.hypot(xx-x,zz-z);
      quad(p,m,v(x,low,z),v(xx,low,zz),v(xx,high,zz),v(x,high,z),
        [[0,0],[length/unit,0],[length/unit,(high-low)/unit],[0,(high-low)/unit]]);
      if(m.side!==T.DoubleSide){
        quad(p,m,v(xx,low,zz),v(x,low,z),v(x,high,z),v(xx,high,zz),
          [[0,0],[length/unit,0],[length/unit,(high-low)/unit],[0,(high-low)/unit]]);
      }
    });
  }
  function trace(p,m,points,y,w,h=w){
    points.slice(0,-1).forEach(([x,z],i)=>{
      const [xx,zz]=points[i+1];
      beam(p,m,v(x,y,z),v(xx,y,zz),h,w);
    });
  }
  function label(f,x,y,z,w,h,lines,options={}){
    const {bg=null,ink="#2d3836",weight=600}=options;
    const c=document.createElement("canvas");
    c.width=512;c.height=Math.round(clamp(512*h/w,90,380));
    const ctx=c.getContext("2d");
    if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height);}
    ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle=ink;
    lines.forEach((line,i)=>{
      const size=Math.max(19,(lines.length===1?.62:.70)*c.height/lines.length);
      ctx.font=`${weight} ${Math.round(size)}px PingFang TC, Arial, sans-serif`;
      ctx.fillText(line,c.width*.5,c.height*(i+.50)/lines.length,c.width*.94);
    });
    const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
    const m=new T.MeshBasicMaterial({map:tex,transparent:!bg,depthWrite:!!bg,polygonOffset:true,polygonOffsetFactor:-1});
    instance(f.p,signPlane,m,f.at(x,y,z),v(w,h,1),f.angle);
  }

  // True floor openings leave the court and the paired-return staircase open.
  const exteriorOutline=rounded(dims.left,dims.north,dims.right,dims.south,[.93,1.62,1.62,.91]);
  const roofHole=rect(-32.16,-5.45,36.18,5.44);
  const wholeVoid=rect(atrium.left,atrium.north,atrium.right,atrium.south);
  const stairHole=rounded(stairBounds.left,stairBounds.north,stairBounds.right,stairBounds.south,.28);
  const liftHoles=[rect(38.42,-7.49,48.02,8.37),rect(-43.18,-17.10,-41.08,-14.04)];
  const floorOutline=rounded(-48.95,-19.51,48.93,19.51,[.67,1.40,1.40,.72]);
  slab(floors[0],slate,floorOutline,levels.g,levels.g-.31,[],2.81);
  slab(floors[1],slate,floorOutline,levels.one,levels.one-.41,[wholeVoid,stairHole,...liftHoles],2.81);
  slab(floors[2],stone,floorOutline,levels.two,levels.two-.43,[wholeVoid,stairHole,...liftHoles],2.81);
  slab(roof,tar,exteriorOutline,levels.roof,levels.roof-.25,[roofHole],4.8);
  function windowBand(p,points,lo,hi,{m=glass,div=3,spacing=1.16,rails=true,side=false}={}){
    points.slice(0,-1).forEach(([x,z],i)=>{
      const [xx,zz]=points[i+1],d=Math.hypot(xx-x,zz-z);
      const count=Math.max(1,Math.round(d/(map?spacing*1.32:spacing)));
      const arc=d<.43&&points.length>6;
      for(let k=0;k<count;k++){
        const a=k/count,b=(k+1)/count,u=lerp(x,xx,a),w=lerp(z,zz,a),x2=lerp(x,xx,b),z2=lerp(z,zz,b);
        const t=arc?i/(points.length-1):0,t2=arc?(i+1)/(points.length-1):1;
        quad(p,m,v(u,lo,w),v(x2,lo,z2),v(x2,hi,z2),v(u,hi,w),[[t,0],[t2,0],[t2,1],[t,1]]);
        if(rails){
          if(!arc||i%(map?2:4)===0)beam(p,frameBlack,v(u,lo,w),v(u,hi,w),side?.061:.066,.061);
          if(k===count-1&&i===points.length-2)beam(p,frameBlack,v(x2,lo,z2),v(x2,hi,z2),.069,.064);
        }
        if(!map&&rails&&d>2.4&&k%5===2){
          const dx=(x2-u)*.053,dz=(z2-w)*.053,cy=lo+(hi-lo)*.41;
          beam(p,steel,v(u+dx,cy,w+dz),v(u+dx,cy+.07,w+dz),.014,.021);
        }
      }
      if(rails){
        for(let k=0;k<=div;k++){
          const y=lerp(lo,hi,k/div);
          beam(p,frameBlack,v(x,y,z),v(xx,y,zz),k===0||k===div?.069:.036,k===0||k===div?.078:.046);
        }
      }
    });
  }
  function ribbonSide(sign){
    const z=dims.south*sign;
    const profile=[[-48.27,z],[35.94,z],[42.45,z]];
    const bands=[
      [levels.one-.132,7.263,9.392,levels.two-.17],
      [levels.two-.17,12.324,14.29,levels.roof-.14]
    ];
    for(const [low,sill,top,high] of bands){
      wall(exterior,concrete,profile,low,sill);
      wall(exterior,concrete,profile,top,high);
      windowBand(exterior,profile.map(([x,z])=>[x,z-sign*.12]),sill,top,{spacing:1.13,side:true});
      for(const [start,end,out] of [[-48.24,-15.32,.207],[-15.32,38.66,.81],[38.66,42.36,.184]]){
        box(exterior,soffit,(start+end)/2,top+.029,z+sign*(out-.19)/2,end-start,.176,out+.47);
        box(exterior,trim,(start+end)/2,top+.076,z+sign*out,end-start,.068,.083);
        box(exterior,greyConcrete,(start+end)/2,sill-.070,z+sign*.015,end-start,.121,.243);
      }
    }
    const openings=sign>0?[[-45.44,-43.00],[-35.0,-32.67],[-24.63,-15.7],[-11.72,-2.84],[6.88,16.44],[25.46,35.82],[38.83,42.14]]:
      [[-33.5,-29.66],[-17.95,-11.51],[-6.55,2.48],[17.74,27.81],[32.46,42.14]];
    let start=-48.23;
    for(const [a,b] of openings){
      wall(exterior,concrete,[[start,z],[a,z]],-.03,levels.one-.132);
      start=b;
      wall(exterior,concrete,[[a,z],[b,z]],4.33,levels.one-.132);
      windowBand(exterior,[[a,z-sign*.171],[b,z-sign*.171]],2.9,4.31,{spacing:1.02,div:2});
      if(b-a>4.10){
        const c=(a+b)/2,doorW=2.43;
        windowBand(exterior,[[a,z-sign*.17],[c-doorW/2,z-sign*.17]],.19,2.91,{spacing:1.05,div:1,m:clear});
        windowBand(exterior,[[c+doorW/2,z-sign*.17],[b,z-sign*.17]],.19,2.91,{spacing:1.05,div:1,m:clear});
        box(exterior,frameBlack,c,2.87,z,doorW,.08,.22);
        for(const d of [-.49,.49])box(exterior,trim,c+d*doorW,1.37,z,.084,2.76,.196);
      }else{
        wall(exterior,concrete,[[a,z],[b,z]],.02,.32);
        windowBand(exterior,[[a,z-sign*.171],[b,z-sign*.171]],.34,2.90,{spacing:.92,div:1,m:clear});
      }
    }
    wall(exterior,concrete,[[start,z],[42.45,z]],-.02,levels.one-.13);
    trace(exterior,trim,[[-48.22,z],[41.18,z]],levels.one-.153,.088,.096);
  }
  ribbonSide(-1);
  ribbonSide(1);

  // Jubilee's original ribbon glazing wraps the QRC corner. The other
  // corner has wider individual openings at the higher street entrance.
  {
    const west=-49.21;
    const jw=rounded(west,-19.76,-41.5,-11.42,[.93,0,0,0]).slice(0,map?5:14).reverse();
    const vw=rounded(west,11.42,-41.5,19.76,[0,0,0,.91]).slice(3).reverse();
    const westCorner=[...jw,[west,-10.90]];
    const eastCorner=[[west,11.46],...vw];
    for(const path of [westCorner,eastCorner]){
      wall(exterior,concrete,path,.02,7.260);
      wall(exterior,concrete,path,9.374,12.324);
      wall(exterior,concrete,path,14.285,levels.parapet);
      for(const y of [9.435,14.317])trace(exterior,trim,path,y,.139,.081);
    }
    for(const [y,h] of [[7.263,9.379],[12.326,14.28]]){
      windowBand(exterior,westCorner,y,h,{spacing:1.07});
      windowBand(exterior,eastCorner,y+.15,h-.08,{spacing:2.59,div:1});
      const intervals=[[-9.90,-6.32],[-5.66,-2.36],[-1.68,3.13],[3.79,7.29],[7.93,11.4]];
      let n=-10.90;
      for(const [z1,z2] of intervals){
        wall(exterior,concrete,[[west,n],[west,z1]],y,h);
        windowBand(exterior,[[west+.043,z1],[west+.043,z2]],y+.053,h-.049,
          {spacing:y>10?2.05:1.49,div:1});
        n=z2;
      }
      wall(exterior,concrete,[[west,n],[west,11.49]],y,h);
    }
    wall(exterior,concrete,[[west,-10.94],[west,11.49]],9.38,12.33);
    wall(exterior,concrete,[[west,-10.94],[west,11.49]],14.29,levels.parapet);
    wall(exterior,concrete,[[west,-10.9],[west,-3.58]],-.01,7.29);
    wall(exterior,concrete,[[west,3.11],[west,11.48]],-.01,7.29);
    wall(exterior,concrete,[[west,-3.58],[west,3.11]],7.46,8.01);
    wall(exterior,concrete,[[west,-3.58],[west,3.11]],-.01,levels.one);
    box(exterior,frameBlack,west+.041,levels.one+2.485,-.23,.149,.116,6.71);
    const doorFrame=frame(exterior,west-.105,-.23,-Math.PI/2);
    for(const x of [-2.89,2.89])doorFrame.box(frameBlack,x,levels.one+1.23,.032,.142,2.49,.157);
    doorFrame.box(frameBlack,0,levels.one+2.50,.034,5.90,.106,.162);
    for(const x of [-2.63,2.63])doorFrame.box(clear,x,levels.one+1.19,.048,.486,2.37,.034);
    label(doorFrame,0,7.89,.084,3.38,.66,["中 環 街 市","CENTRAL MARKET"]);
    // Sign and awning on the raised front, below the upper ribbon windows.
    box(exterior,concrete,west-.35,8.42,-.19,.67,.31,7.77);
    box(exterior,trim,west-.71,8.54,-.17,.083,.068,7.87);
  }

  // The rebuilt Des Voeux Road end leaves the diagonals of the two linked
  // escalators visible through the curved corners and the fritted glass.
  {
    const n=map?4:13, end=dims.right;
    const endCap=rounded(42.43,-19.76,end,19.76,[0,1.62,1.62,0],n);
    const curved=endCap.slice(1,-1);
    const left=curved.slice(0,n+1),right=curved.slice(n+1);
    const route=[[42.44,-19.76],...left,...right,[42.44,19.76]];
    const joints=[levels.g,4.24,6.01,8.67,10.23,12.75,14.91];
    for(let i=0;i<joints.length-1;i++){
      const a=joints[i],b=joints[i+1],frosted=i===1||i===3;
      for(const side of [-1,1]){
        const run=side<0?[[42.45,-19.75],...left, [end,-13.74]]:[[end,13.74],...right,[42.45,19.75]];
        windowBand(glassEnd,run,a,b,{m:frosted?frost:glass,spacing:1.28,div:i===2||i===4?2:1});
      }
      if(i!==0){
        windowBand(glassEnd,[[end,-13.73],[end,13.73]],a,b,{m:frosted?frost:glass,spacing:1.52,div:i===2?2:1});
      }
    }
    trace(glassEnd,frameBlack,route,14.92,.191,.174);
    wall(glassEnd,milk,route,14.96,levels.parapet-.033);
    trace(glassEnd,trim,route,levels.parapet-.024,.161,.119);
    for(const z of [-13.70,13.70])box(glassEnd,oldPlaster,end-.077,2.27,z,1.23,4.30,1.11);
    const f=frame(glassEnd,end,.02,Math.PI/2);
    f.box(frameBlack,0,3.28,.02,12.83,1.55,.19);
    f.box(frameBlack,0,2.52,.02,12.91,.18,.29);
    for(const z of [-6.35,6.35]){
      f.box(frameBlack,z,1.35,.10,.193,2.68,.24);
      windowBand(glassEnd,[[end,z>0?6.44:-13.66],[end,z>0?13.66:-6.44]],.20,4.234,
        {m:clear,div:2,spacing:1.33});
    }
    label(f,0,3.19,.129,4.51,.91,["CENTRAL MARKET","中　環　街　市"],{ink:"#d6b877",weight:650});
    for(const z of [-17.88,17.88]){
      const h=levels.roof+.83;
      box(roof,concrete,39.3,h,z,1.64,1.81,1.28);
      box(roof,trim,39.3,h+.97,z,1.79,.16,1.46);
      box(roof,grey,39.31,h+1.17,z,1.51,.37,1.10);
      box(roof,concrete,39.31,h+1.39,z,1.87,.102,1.38);
    }
  }

  const wrap=rounded(-49.25,-19.80,49.24,19.80,[.95,1.67,1.67,.95]);
  wall(roof,concrete,[...wrap,wrap[0]],levels.roof-.167,levels.parapet);
  trace(roof,trim,[...wrap,wrap[0]],levels.parapet,.127,.079);
  const roofCore=rounded(-44.2,-9.31,42.97,10.53,1.06);
  const coreCut=rounded(-39.83,-6.13,38.63,6.91,.60);
  slab(roof,concrete,roofCore,16.52,levels.roof+.025,[coreCut]);
  const louver=material("#64706c",.85,{map:roofMap});
  const mechMetal=material("#9b9d92",.62,{metalness:.21});
  const solar=material("#324f66",.36,{metalness:.28});
  const tubeDark=material("#414d49",.68);
  const solarLine=material("#99acb7",.54,{metalness:.36});
  hk.satin(mechMetal,.24);

  function plantedStrip(p,x1,z1,x2,z2,base,seed){
    slab(p,concrete,rounded(x1-.16,z1-.16,x2+.16,z2+.16,.27),base+.08,base-.04);
    slab(p,moss,rounded(x1,z1,x2,z2,.34),base+.116,base+.06);
    if(map)return;
    const r=random(seed),area=(x2-x1)*(z2-z1),n=Math.ceil(area*.90);
    for(let i=0;i<n;i++){
      const x=lerp(x1+.24,x2-.24,r()),z=lerp(z1+.24,z2-.24,r()),s=.119+r()*.186;
      instance(p,leafGeo,treeMat[i%treeMat.length],v(x,base+.073+r()*.083,z),v(s,s*.56,s*.89),r()*twoPi);
    }
  }
  for(const [i,patch] of [[-46.61,-16.88,-13.54,-9.69],[-47.3,10.62,-29.23,17.41],[4.28,10.62,12.43,16.97],[34.54,10.59,43.71,17.0]].entries()){
    plantedStrip(roof,...patch,levels.roof+.043,407*i+35);
  }
  // The Queen's Road / Queen Victoria corner plot turns back up the short side.
  const cornerGreen=levels.roof+.043;
  slab(roof,concrete,rect(-47.46,6.27,-41.56,10.79),cornerGreen+.079,cornerGreen-.04);
  slab(roof,moss,rect(-47.30,6.43,-41.72,10.62),cornerGreen+.116,cornerGreen+.062);
  if(!map){
    const rng=random(95939);
    for(let i=0;i<27;i++){
      const size=.115+rng()*.174;
      instance(roof,leafGeo,treeMat[i%treeMat.length],v(lerp(-47.08,-41.94,rng()),cornerGreen+.13,lerp(6.63,10.43,rng())),
        v(size,size*.55,size*.89),rng()*twoPi);
    }
  }
  const units=[
    [-11.67,-15.4,3,2,2.34,2.62],[-26.29,13.74,5,2,2.33,2.22],[-14.43,13.48,2,2,2.02,2.58],
    [13.78,13.38,6,2,1.78,2.55],[39.9,-3.17,2,5,1.53,1.60],[-46.15,-4.76,2,4,1.08,1.93]
  ];
  function rooftopUnits(x,z,n,k,dx,dz){
    for(let j=0;j<k;j++)for(let i=0;i<n;i++){
      const a=x+i*dx,b=z+j*dz,y=levels.roof+.177;
      if((i+2*j)%9===6)continue;
      box(roof,greyConcrete,a,y-.06,b,1.19,.16,1.16);
      box(roof,mechMetal,a,y+.29,b,.99,.64,.97);
      cylinder(roof,louver,a,y+.617,b,.317,.064);
      if(!map){
        for(let slat=-3;slat<=3;slat++)box(roof,trim,a+slat*.071,y+.65,b,.024,.014,
          2*Math.sqrt(.309*.309-(slat*.071)**2));
        box(roof,louver,a,y+.295,b+.489,.874,.37,.019);
        box(roof,steel,a+.61,y+.09,b,.231,.102,1.10);
        for(const f of [-.28,.44])box(roof,white,a+.59,y+.084,b+f,.087,.088,.041);
      }
    }
  }
  for(const line of units)rooftopUnits(...line);
  for(const [x,z,w,d,h] of [[-2.6,-13.82,7.23,7.6,.88],[-.55,14.60,7.65,5.84,.75],
    [28.8,13.86,6.13,6.71,.74],[-40.12,-1.30,4.95,11.12,.70]]){
    box(roof,concrete,x,levels.roof+h/2,z,w,h,d);
    box(roof,soffit,x,levels.roof+h+.062,z,w+.41,.126,d+.37);
    box(roof,louver,x,levels.roof+h*.46,z+d/2+.029,w*.77,.38,.051);
  }
  for(const z of [-15.73,-11.68]){
    for(const x0 of [8.35,14.54,20.41,26.77,32.78,38.88]){
      for(let i=0;i<6;i++){
        const x=x0+(i-2.5)*.68,y=levels.roof+.36;
        beam(roof,grey,v(x,y-.244,z-.81),v(x,y-.22,z+.77),.045,.055);
        const a=v(x-.329,y+.12,z-.84),b=v(x-.329,y-.071,z+.84),c=v(x+.329,y-.071,z+.84),d=v(x+.329,y+.12,z-.84);
        quad(roof,solar,a,b,c,d,[[0,0],[0,1],[1,1],[1,0]]);
        for(const [u,r] of [[a,b],[b,c],[c,d],[d,a]])beam(roof,steel,u,r,.024,.022);
        if(!map){
          for(const t of [.24,.49,.74])beam(roof,solarLine,a.clone().lerp(b,t).add(v(0,.005,0)),
            d.clone().lerp(c,t).add(v(0,.005,0)),.007,.012);
        }
      }
    }
  }
  function skylight(p,x1,z1,x2,z2,y,mat=laminated,spacing=1.28){
    const panels=Math.ceil((x2-x1)/spacing),rows=Math.max(2,Math.ceil((z2-z1)/1.55));
    for(let i=0;i<panels;i++){
      const a=lerp(x1,x2,i/panels),b=lerp(x1,x2,(i+1)/panels);
      for(let j=0;j<rows;j++){
        const c=lerp(z1,z2,j/rows),d=lerp(z1,z2,(j+1)/rows);
        quad(p,mat,v(a,y,c),v(a,y,d),v(b,y,d),v(b,y,c),[[0,0],[0,1],[1,1],[1,0]]);
        if(!map&&mat===laminated)beam(p,steel,v(a,y+.026,c),v(b,y+.026,c),.031,.041);
      }
      beam(p,frameBlack,v(a,y+.029,z1),v(a,y+.029,z2),.054,.075);
    }
    for(const z of [z1,z2])beam(p,steel,v(x1,y+.047,z),v(x2,y+.047,z),.068,.081);
    for(const x of [x1,x2])beam(p,steel,v(x,y+.047,z1),v(x,y+.047,z2),.068,.081);
  }
  skylight(roof,29.21,-5.37,36.35,5.36,15.63,laminated,1.27);
  slab(roof,concrete,rect(27.97,-5.48,29.21,5.49),15.67,15.37);
  slab(roof,concrete,rect(-32.18,-5.38,-31.76,5.34),15.64,15.32);
  skylight(roof,2.81,-4.81,7.11,4.81,13.53,laminated,1.11);
  for(const y0 of [15.42,16.11]){
    for(const side of [-1,1]){
      trace(roof,tubeDark,[[-44.30,side*9.83],[-38.9,side*9.83],[-37.7,side*10.21],
        [-14.85,side*10.21],[-14.4,side*9.75],[35.18,side*9.75],[38.81,side*9.32],[41.98,side*9.32]],y0,.061,.067);
    }
  }
  if(!map){
    const jacket=material("#999a91",.62,{metalness:.25});
    function pipeRun(points,y,radius){
      for(const [i,[x,z]] of points.slice(0,-1).entries()){
        const [a,b]=points[i+1],start=v(x,y,z),end=v(a,y,b),length=start.distanceTo(end);
        beam(roof,jacket,start,end,radius,radius,post);
        for(let d=.47;d<length;d+=2.27){
          const foot=start.clone().lerp(end,d/length);
          box(roof,trim,foot.x,y-.12,foot.z,.24,.125,.27);
          const along=end.clone().sub(start).normalize().multiplyScalar(.037);
          beam(roof,steel,foot.clone().sub(along),foot.clone().add(along),radius+.017,radius+.017,post);
        }
      }
    }
    pipeRun([[-36.67,-7.65],[-31.39,-7.65],[-31.19,-7.21],[-14.4,-7.21],[-14.11,-7.71],
      [20.08,-7.71],[20.4,-7.39],[33.75,-7.39],[34.27,-7.87],[38.64,-7.87]],16.62,.076);
    pipeRun([[-37.42,8.47],[-30.55,8.47],[-30.39,8.17],[-10.66,8.17],[-10.40,8.65],
      [5.64,8.65],[6.16,7.93],[24.9,7.93],[25.15,8.34],[38.47,8.34]],16.64,.084);
    pipeRun([[-39.49,-6.14],[-39.49,6.91],[-38.96,7.75],[-33.8,7.75]],16.60,.062);
    for(const [x1,z1,x2,z2] of [[-12.96,-17.96,-6.35,-10.61],[-28.79,10.69,-20.26,17.69],
      [-19.44,10.65,-11.12,17.65],[-10.27,10.68,-4.84,17.65],[12.94,10.65,17.52,17.36],
      [18.03,10.64,25.22,17.38],[38.74,-4.49,43.56,5.75]]){
      const outline=rect(x1,z1,x2,z2);
      trace(roof,jacket,[...outline,outline[0]],15.64,.098,.072);
      trace(roof,tubeDark,[[x1+.29,z1+.28],[x1+.29,z2-.36],[x2-.24,z2-.36]],15.54,.064,.051);
      for(const x of [x1,x2])for(const z of [z1,z2])box(roof,greyConcrete,x,15.51,z,.26,.184,.26);
    }
    for(const [x,z,a,b] of [[-41.3,-7.42,-37.28,-7.42],[-39.8,7.05,-36.75,7.05],
      [2.05,-9.45,2.05,-16.75],[39.11,-9.40,39.11,-16.90],[43.58,-7.61,46.92,-7.61]]){
      pipeRun([[x,z],[a,b]],15.66,.051);
    }
  }

  function bridgeLink(points,wide,y,{heritage=false,terminal=false}={}){
    const deckTop=y+.024;
    for(let i=0;i<points.length-1;i++){
      const [x,z]=points[i],[xx,zz]=points[i+1],angle=Math.atan2(-(zz-z),xx-x);
      const metres=Math.hypot(xx-x,zz-z),cx=(x+xx)/2,cz=(z+zz)/2;
      const f=frame(lanes,cx,cz,angle),edge=wide/2;
      f.box(heritage?concrete:milk,0,deckTop-.41,0,metres+.02,.86,wide+.20);
      f.box(stone,0,deckTop-.036,0,metres+.076,.081,wide);
      f.box(heritage?trim:steel,0,deckTop+3.01,0,metres+.19,.14,wide+.52);
      if(heritage){
        f.box(laminated,0,deckTop+2.952,0,metres-.09,.021,wide+.37);
      }else{
        f.box(milk,0,deckTop+3.10,0,metres-.018,.158,wide+.41);
        f.box(steel,0,deckTop+2.823,0,metres-.018,.05,wide-.097);
      }
      for(const s of [-1,1]){
        const u=edge*s;
        f.box(heritage?concrete:milk,0,deckTop+.51,u,metres+.046,1.18,.176);
        f.box(heritage?wine:grey,0,deckTop+.34,u+s*.106,metres,.073,.036);
        if(heritage)f.box(wine,0,deckTop-.32,u+s*.085,metres,.061,.031);
        f.box(heritage?steel:milk,0,deckTop+2.768,u,metres+.06,.38,.21);
        beam(lanes,steel,f.at(-metres*.5,deckTop+1.24,u),f.at(metres*.5,deckTop+1.24,u),.054,.052);
        const n=Math.ceil(metres/(map?2.4:1.46));
        for(let j=0;j<n;j++){
          const a=-metres/2+j*metres/n,b=a+metres/n;
          f.box(heritage?steel:trim,a,deckTop+1.93,u,.079,1.65,.081);
          if(!heritage){
            quad(lanes,clear,f.at(a,deckTop+1.14,u),f.at(b,deckTop+1.14,u),
              f.at(b,deckTop+2.64,u),f.at(a,deckTop+2.64,u),[[0,0],[1,0],[1,1],[0,1]]);
            if(!map){
              f.box(steel,a,deckTop-.42,u+s*.095,.024,.823,.045);
              f.box(milk,a,deckTop+3.168,u,.033,.026,.201);
            }
          }else if(!map){
            for(let k=1;k<7;k++)f.box(steel,a+(b-a)*k/7,deckTop+1.02,u,.026,.48,.032);
            beam(lanes,steel,f.at(a,deckTop+2.69,-u),f.at(a+metres/n*.43,deckTop+3.03,u),.051,.081);
          }
        }
      }
      if(!map){
        for(let j=0;j<metres/2.5;j++){
          const u=-metres*.47+j*2.5;
          f.box(steel,u,deckTop-.85,0,.033,.019,wide*.81);
          f.box(opal,u,deckTop+2.814,0,1.11,.031,.087);
        }
      }
    }
    if(terminal){
      const [x,z]=points.at(-1);
      box(lanes,mechMetal,x,deckTop+1.53,z,.87,3.39,wide+.49);
    }
  }
  // On the map the bank's own model (hang-seng) carries the two bridges and Des Voeux Road with
  // its trams, crossings and wires. The viewer keeps them here, where there is no bank.
  if(studio){
    bridgeLink([[48.42,-10.87],[74.07,-11.07]],5.62,levels.two,{terminal:true});
    bridgeLink([[48.42,11.66],[74.06,11.42]],5.66,levels.two,{terminal:true});
  }
  bridgeLink([[-48.87,-11.76],[-60.85,-2.00],[-68.00,4.08]],5.53,levels.two,{heritage:true});
  {
    const x=-60.44,z=-2.4,base=3.86;
    cylinder(lanes,greyConcrete,x,(base+9.74)/2,z,.567,9.74-base);
    cylinder(lanes,concrete,x,9.72,z,.91,.482);
  }
  // A plain stand-in for the bank the two footbridges land on. The base map draws that building.
  if(studio){
    const bank=section("central_market_neighbouring_podium",lowerContext);
    const base=rounded(74.16,-20.89,91.53,19.74,[1.61,.4,.47,1.57]);
    slab(bank,soffit,base,levels.two-.168,.22);
    slab(bank,concrete,base,levels.two+2.72,levels.two+2.48);
    slab(bank,concrete,rounded(77.75,-18.62,87.23,17.80,1.30),levels.two+3.15,levels.two+2.70);
    const front=[[74.14,-18.23],[74.14,17.12]];
    windowBand(bank,front,.30,levels.two+2.52,{m:glass,spacing:1.67,div:7});
    for(const z of [-16.54,-12.17,-6.59,-.04,6.41,12.34,16.51]){
      box(bank,milk,74.08,5.03,z,.30,9.72,.278);
    }
    for(const y of [4.51,8.91,12.69]){
      box(bank,milk,74.015,y,-.44,.217,.154,36.15);
    }
  }

  const audit=window.buildCentralMarketInterior({
    T,map,studio,hk,section,floors,upperWalk,history,props,electrical,v,range,lerp,random,material,bitmap,
    box,cylinder,beam,instance,frame,quad,slab,rect,rounded,wall,trace,windowBand,label,plantedStrip,skylight,
    levels,atrium,stairBounds,post,leafGeo,treeMat,bark,concrete,white,bone,soffit,grey,greyConcrete,
    frameBlack,steel,trim,grit,stone,slate,oldPlaster,tar,wood,honey,brass,accent,wine,clear,glass,
    laminated,opal,coolLight,soil,moss
  });

  // The pavements are small brick pavers, about 0.2 by 0.1 m, laid lengthwise in running bond
  // (Commons photograph of a street entrance, 2023). Their joints are the masonry
  // finish, set out in metres; the texture only carries the grain.
  const sidewalkPaver=speckle("#a5a29c",["#7f7b6a61","#e6e0c76c","#8f8b7c4d","#c4bfad55"],9000,450,"stone");
  const pavers=material("#d4cabb",.87,{map:sidewalkPaver,bumpMap:sidewalkPaver,bumpScale:.017});
  hk.masonry(pavers,.2,.1,1);
  function grade(x,z){
    return .03+clamp((49.05-x)/105.4,0,1)*4.72+.010*z;
  }
  // The viewer's backdrop, fading out at its edges. On the map the base map is the ground.
  function surroundingGround(){
    if(!studio)return;
    const xs=[-97,-87,-75,-66,-57,-49.17,-36,-23,-12,0,13,26,38,49.17,54,62,67,76,88,101];
    const zs=[-58,-49,-39,-32,-26,-19.71,-13.4,0,13.4,19.71,26,32,39,49,58];
    const points=[],rgb=[],uv=[],indices=[];
    const gray=new T.Color("#62615a"),darker=new T.Color("#353d3c"),pave=new T.Color("#918c7c");
    const smooth=T.MathUtils.smoothstep;
    for(let j=0;j<zs.length;j++)for(let i=0;i<xs.length;i++){
      const x=xs[i],z=zs[j],k=j*xs.length+i;
      const y=grade(x,z)-.081;
      points.push(x,y,z);uv.push(x/8.9,z/8.9);
      const tone=gray.clone().lerp(pave,(1-smooth(Math.abs(z),20,34))*.37);
      tone.lerp(darker,smooth(Math.abs(z),34,55)*.68);
      const fade=(1-smooth(Math.abs(z),38,58))*(1-smooth(Math.abs(x),76,97));
      rgb.push(tone.r,tone.g,tone.b,fade);
      if(i&&j){
        const inside=xs[i-1]>=-49.17&&x<=49.17&&zs[j-1]>=-19.71&&z<=19.71;
        if(!inside)indices.push(k,k-xs.length,k-xs.length-1,k,k-xs.length-1,k-1);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(points,3));
    g.setAttribute("color",new T.Float32BufferAttribute(rgb,4));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(indices);g.computeVertexNormals();
    const terrain=mesh(lowerContext,g,material("#fff8e9",.96,{map:roofMap,vertexColors:true,transparent:true}),false);
    terrain.renderOrder=-3;
  }
  surroundingGround();
  function roadway(points,width,mat,offset){
    const p=lowerContext;
    for(let i=0;i<points.length-1;i++){
      const a=points[i],b=points[i+1],first=points[Math.max(i-1,0)],next=points[Math.min(i+2,points.length-1)];
      const p0=v(a[0],grade(...a)+offset,a[1]),p1=v(b[0],grade(...b)+offset,b[1]);
      const n0=v(first[1]-b[1],0,b[0]-first[0]).normalize();
      const n1=v(a[1]-next[1],0,next[0]-a[0]).normalize();
      const q0=p0.clone().addScaledVector(n0,-width*.50),q1=p0.clone().addScaledVector(n0,width*.50);
      const q2=p1.clone().addScaledVector(n1,width*.50),q3=p1.clone().addScaledVector(n1,-width*.50);
      for(const q of [q0,q1,q2,q3])q.y=grade(q.x,q.z)+offset;
      quad(p,mat,q0,q1,q2,q3);
    }
  }
  function stripe(x1,z1,x2,z2,w,mat=yellowLine,offset=.079){
    const a=v(x1,grade(x1,z1)+offset,z1),b=v(x2,grade(x2,z2)+offset,z2);
    beam(traffic,mat,a,b,.011,w);
  }
  const jubilee=[[-67.0,-24.87],[-39.78,-25.23],[-15.28,-25.43],[20.76,-26.65],...(studio?[[55.81,-27.32],[79.8,-27.01]]:[[52.7,-27.26]])];
  const victoria=[[-67.15,27.23],[-48.64,27.33],[-3.48,28.09],[47.06,28.93],...(studio?[[55.83,28.88],[77.13,28.6]]:[[52.7,28.9]])];
  const qrc=[[-74.19,-42.72],[-71.06,-24.44],[-67.92,-10.64],[-64.80,2.85],[-59.75,21.47],[-58.90,27.16],[-54,42]];
  const dvs=[[57.51,-50],[57.25,-29.9],[57.16,20.73],[57.05,49.19]];
  // On the map the street surface of the district (src/districts) draws the roads.
  if(studio){
    roadway(jubilee,10.56,asphalt,.008);
    roadway(victoria,10.57,asphalt,.018);
    roadway(qrc,9.90,asphalt,.013);
    roadway(dvs,19.2,asphalt,-.012);
  }
  roadway([[-49.87,-21.84],[-19.82,-21.92],[47.85,-22.13],[49.58,-22.30]],4.03,pavers,.206);
  roadway([[-49.87,22.28],[-19.82,23.07],[47.85,23.47],[49.58,23.85]],5.34,pavers,.215);
  roadway([[50.85,-22.97],[50.89,23.82]],3.49,pavers,.219);
  const plaza=rounded(-58.9,-18.64,-49.21,19.44,[.75,.14,.00,1.19]);
  // QRC opens onto the first-floor landing; Jubilee approaches the same
  // landing via stone steps, while QVS has a long narrow accessible ramp.
  slab(lowerContext,pavers,plaza,4.67,3.97);
  slab(lowerContext,concrete,rounded(-54.35,-12.31,-49.04,14.23,[1.27,0,0,.62]),levels.one,4.53);
  for(let i=0;i<5;i++){
    const slope=4.23+(i+1)*.155,z=-21.56+.355*i;
    box(lowerContext,stone,-55.21,slope-.38,z,5.22,.76,.366);
    box(lowerContext,trim,-55.21,slope-.012,z-.149,5.03,.008,.058);
  }
  for(let i=0;i<9;i++){
    const y=4.65+(i+1)*.052,x=-56.94+.295*i;
    box(lowerContext,pavers,x,y-.112,2.48,.318,.224,5.29);
  }
  const rampA=v(-52.08,4.73,17.88),rampB=v(-52.50,levels.one-.002,6.22);
  beam(lowerContext,stone,rampA,rampB,.152,1.48);
  for(const s of [-1,1]){
    const x0=s*.70;
    beam(lowerContext,steel,rampA.clone().add(v(x0,.887,0)),rampB.clone().add(v(x0,.887,0)),.045,.047,post);
    if(!map)for(let j=0;j<=6;j++){
      const p=rampA.clone().lerp(rampB,j/6).add(v(x0,0,0));
      beam(lowerContext,steel,p,p.clone().add(v(0,.88,0)),.042,.045,post);
    }
  }
  function parkPlant(x,z,w,d,h,seed){
    const gr=Math.max(grade(x,z)+.22,4.67*(x< -49&&x> -60&&Math.abs(z)<21));
    const p=traffic,r=random(seed);
    slab(p,greyConcrete,rounded(x-w*.5,z-d*.5,x+w*.5,z+d*.5,.43),gr+.22,gr-.04);
    slab(p,soil,rounded(x-w*.5+.15,z-d*.5+.17,x+w*.5-.15,z+d*.5-.15,.31),gr+.215,gr+.187);
    const n=map?22:74;
    for(let i=0;i<n;i++){
      const a=x+(r()-.50)*w*.87,b=z+(r()-.50)*d*.82,s=.106+r()*.275;
      instance(p,leafGeo,treeMat[i%treeMat.length],v(a,gr+.247+s*.26,b),v(s,s*.62,s*.91),r()*twoPi);
    }
    const top=v(x+.29,gr+.2+h*.88,z-.13);
    beam(p,bark,v(x,gr+.21,z),top,.103,.092,post);
    for(let i=0;i<(map?7:25);i++){
      const a=i*2.39996,s=h*(.10+.20*r()),point=v(x+Math.cos(a)*s,gr+.17+h*(.66+r()*.38),z+Math.sin(a)*s);
      if(i%3===0)beam(p,bark,top,point,.035,.033,post);
      const w=h*(.11+r()*.135);
      instance(p,leafGeo,treeMat[i%treeMat.length],point,v(w,w*(.62+r()*.26),w*.89),a);
    }
  }
  for(const [i,a] of [[-56.08,-13.16,5.6,6.36,5.21],[-54.44,13.46,4.58,5.74,5.06],
    [-15.87,22.25,3.11,1.86,3.42],[3.35,22.71,3.11,1.84,3.56],[21.40,23.04,3.02,1.86,3.62],[33.21,23.28,3.05,1.85,3.60]].entries()){
    parkPlant(...a,791+i*91);
  }

  // Two tracks and the yellow cross-hatched junctions under the bridges.
  if(studio){
    for(const x of [61.10,63.12]){
      for(const side of [-1,1])stripe(x+side*.533,-46.53,x+side*.521,46.37,.067,steel,.017);
    }
    for(const z of [-28.08,28.50]){
      for(const x of [55.12,67.75])stripe(x,z-5.62,x,z+5.62,.126,yellowLine,.079);
      for(const s of [-1,1])stripe(55.1,z+s*5.6,67.8,z+s*5.6,.13);
      for(const side of [-1,1]){
        for(let j=-5;j<=5;j++){
          const rise=1.09,start=clamp((-5.62-j*2.21)/(rise*side),0,12.61),end=clamp((5.62-j*2.21)/(rise*side),0,12.61);
          const a=Math.min(start,end),b=Math.max(start,end);
          if(b-a>.09)stripe(55.16+a,z+j*2.21+rise*side*a,55.16+b,z+j*2.21+rise*side*b,.084);
        }
      }
      for(let i=0;i<6;i++){
        const x=58.22+i*.63;
        stripe(x,z+6.25,x,z+8.35,.245);
      }
    }
  }
  if(!map){
    for(const side of [-1,1]){
      for(const count of [0,1])stripe(-48.98,side*(25.14+count*.189),43.49,side*(25.75+count*.189),.071,yellowLine,.073);
      for(let i=0;i<6;i++){
        const x=-54.76+i*.565;
        stripe(x,side*23.56,x,side*30.26,.20,yellowLine,.089);
      }
    }
    for(const [x,z] of [[53.77,24.27],[53.71,-23.18],...(studio?[[67.77,-32.83],[67.91,34.5]]:[]),[-59.52,-24.69],[-57.06,25.2]]){
      const y=grade(x,z)+.205;
      const f=frame(traffic,x,z,x>50?Math.PI/2:-Math.PI/2);
      cylinder(traffic,greyConcrete,x,y+.059,z,.21,.12);
      cylinder(traffic,grey,x,y+1.61,z,.058,3.18);
      f.box(frameBlack,0,y+2.70,0,.278,.686,.217);
      for(const [i,c] of ["#b43d35","#7a5938","#37785d"].entries()){
        const a=f.at(0,y+2.94-i*.21,.125);
        const m=material(c,.36,{emissive:c,emissiveIntensity:i===0?.45:.087});
        instance(traffic,post,m,a,v(.071,.034,.071),new T.Quaternion().setFromEuler(new T.Euler(Math.PI/2,0,f.angle)));
        f.box(frameBlack,0,a.y+.072,.174,.18,.035,.114);
      }
    }
    for(const [x,z,angle,name,english] of [[51.28,21.79,Math.PI/2,"德輔道中","Des Voeux Road Central"],
      [-53.0,23.04,0,"皇后大道中","Queen’s Road Central"],[-49.56,-21.84,Math.PI,"租庇利街","Jubilee Street"],
      [48.96,22.55,0,"域多利皇后街","Queen Victoria Street"]]){
      const y=grade(x,z)+.18,f=frame(traffic,x,z,angle);
      cylinder(traffic,grey,x,y+1.36,z,.034,2.71);
      f.box(white,0,y+2.36,0,1.23,.226,.062);
      label(f,0,y+2.364,.035,1.226,.219,[name,english],{bg:"#dbd8c9",ink:"#4a5148"});
    }
    for(const [x,z,h] of [[-52.58,-23.4,5.32],[-20.9,-22.96,5.67],[14.1,-23.57,5.71],[46.72,-23.84,5.45],
      [-51.77,23.67,5.65],[-14.44,24.36,5.33],[18.9,24.39,5.66],[46.59,24.84,5.45]]){
      const y=grade(x,z)+.21,s=z<0?-1:1;
      beam(traffic,steel,v(x,y,z),v(x,y+h,z),.057,.058,post);
      beam(traffic,steel,v(x,y+h-.021,z),v(x-.17,y+h+.20,z+s*.86),.041,.052,post);
      box(traffic,frameBlack,x-.19,y+h+.176,z+s*.89,.26,.075,.249);
      box(traffic,opal,x-.19,y+h+.137,z+s*.90,.198,.018,.19);
    }
    for(let i=0;i<19;i++){
      const x=-52.07+i*5.20,z=i%2?24.13:-23.36,y=grade(x,z)+.207;
      cylinder(traffic,steel,x,y+.437,z,.060,.88);
      cylinder(traffic,brass,x,y+.820,z,.063,.064);
    }
    for(const [x,z,w] of [[48.8,19.09,8.2],[-51.89,9.1,10.28],[-57.39,-13.2,7.12]]){
      const y=x>0?.327:4.72;
      const f=frame(traffic,x,z,Math.PI/2);
      for(let i=0;i<=Math.floor(w/1.25);i++)f.box(steel,-w/2+i*1.24,y+.416,0,.049,.83,.051);
      f.box(steel,0,y+.847,0,w,.058,.062);
      f.box(steel,0,y+.384,0,w,.042,.045);
    }
  }

  const glassDark=material("#5a7474",.34,{metalness:.21});
  hk.glass("central_market_tram_windows",glassDark,.18,5,.94);
  function tram(){
    const x=63.13,z=21.38,y=.10;
    const carriage=section("central_market_tram",traffic);
    const f=frame(carriage,x,z,0);
    const enamelTram=material("#d7ded6",.59);
    const tramBand=material("#53726b",.67);
    const body=rounded(x-1.18,z-4.03,x+1.18,z+4.03,.694);
    slab(carriage,frameBlack,body,y+.741,y+.365);
    slab(carriage,enamelTram,body,2.34,y+.72);
    slab(carriage,enamelTram,body,4.68,4.52);
    for(const y0 of [2.321,4.599])trace(carriage,tramBand,[...body,body[0]],y0,.060,.054);
    const loop=[...body,body[0]];
    windowBand(carriage,loop,3.15,4.50,{m:glassDark,spacing:.94,div:1});
    wall(carriage,enamelTram,loop,2.35,3.126);
    for(const side of [-1,1]){
      const pos=x+side*1.161;
      windowBand(carriage,[[pos,z-3.29],[pos,z+3.23]],1.31,2.48,{m:glassDark,spacing:1.08,div:1});
      for(const a of [-2.35,2.36]){
        const outer=f.at(side*.941,y+.304,a);
        instance(carriage,post,frameBlack,outer,v(.275,.144,.275),
          new T.Quaternion().setFromEuler(new T.Euler(0,0,Math.PI/2)));
        const hub=f.at(side*1.023,y+.305,a);
        instance(carriage,post,grey,hub,v(.134,.045,.135),
          new T.Quaternion().setFromEuler(new T.Euler(0,0,Math.PI/2)));
        f.box(enamelTram,side*1.14,.799,a,.241,.267,1.26);
      }
    }
    for(const s of [-1,1]){
      const e=frame(carriage,x,z+s*4.014,s>0?0:Math.PI);
      e.box(frameBlack,0,1.88,0,1.48,.927,.13);
      e.box(glassDark,0,1.88,.071,1.34,.792,.031);
      for(const k of [-1,1])e.box(steel,k*.56,1.232,.095,.10,.121,.041);
      label(e,0,2.717,.045,1.20,.275,["北角"],{bg:"#414f48",ink:"#e6bf66"});
      label(e,0,4.733,.041,.76,.192,["149"],{bg:"#d4d7cd",ink:"#303532"});
      cylinder(carriage,steel,x,.459,z+s*3.55,.139,.381);
    }
    f.box(frameBlack,0,4.79,-1.02,.43,.184,.975);
    beam(carriage,trim,v(x,4.84,z-.81),v(x+.089,5.56,z-2.58),.027,.032,post);
  }
  if(studio){
    tram();
    for(const a of [-10.62,12.28,37.2]){
      beam(traffic,steel,v(53.31,5.55,a),v(69.75,5.52,a+.30),.017,.019,post);
      for(const x of [61.06,63.12])beam(traffic,frameBlack,v(x,5.51,a-11.6),v(x-.035,5.51,a+11.8),.011,.016,post);
    }
  }
  // The covered stair beyond the Queen's Road Central bridge comes down onto the viewer's sloping
  // ground. The base map is flat there, so on the map it goes on down to the pavement across the road.
  {
    const base=studio?4.83:.1,top=levels.two,run=studio?8.614:14.4,turn=.76570;
    const t=frame(lowerContext,-71.105-(run-8.614)/2*Math.cos(turn),7.065+(run-8.614)/2*Math.sin(turn),turn);
    beam(lowerContext,greyConcrete,t.at(-run/2,base-.147,0),t.at(run/2,top-.287,0),.43,2.42);
    for(const s of [-1,1]){
      const z=s*1.12;
      beam(lowerContext,trim,t.at(-run/2,base+.89,z),t.at(run/2,top+.87,z),.071,.069);
      beam(lowerContext,steel,t.at(-run/2,base+2.68,z),t.at(run/2,top+2.42,z),.069,.093);
      for(let i=0;i<7;i++){
        const a=i/6,x=lerp(-run/2,run/2,a),y=lerp(base,top,a);
        beam(lowerContext,steel,t.at(x,y,z),t.at(x,y+lerp(2.68,2.42,a),z),.054,.052,post);
      }
    }
    const steps=studio?22:map?18:44;
    for(let k=0;k<steps;k++){
      const a=k/steps,b=(k+1)/steps;
      const x=(a-.5)*run,y=lerp(base,top,a);
      t.box(k%4===0?steel:frameBlack,x+run/steps/2,y,0,run/steps+.041,.113,1.89);
      const nx=(b-.5)*run;
      quad(lowerContext,laminated,t.at(x,y+lerp(2.69,2.44,a),-1.17),t.at(x,y+lerp(2.69,2.44,a),1.17),
        t.at(nx,lerp(base,top,b)+lerp(2.69,2.44,b),1.17),t.at(nx,lerp(base,top,b)+lerp(2.69,2.44,b),-1.17));
    }
  }

  if(studio){
    for(const [x,z,y,w,h] of [[-1.02,-8.81,2.98,1,6],[17.9,8.87,4.02,1,8],[-14.55,9.49,4.00,1,6],
      [44.84,-2.92,3.41,1,7],[43.71,4.93,12.91,1,7],[48.44,0,3.70,1,9],[-48.33,-.44,7.17,1,6]]){
      const lamp=new T.PointLight("#ffca86",w*24,h,1.83);
      lamp.position.set(x,y,z);
      (x>36||x< -45?night:electrical).add(lamp);
    }
    for(const z of [-11.0,11.52])for(const x of [51.32,62.39,72.29]){
      const lamp=new T.PointLight("#e7dec1",12.8,6.2,1.9);
      lamp.position.set(x,levels.two+2.21,z);
      night.add(lamp);
    }
  }

  for(const {p,m,xy,uv} of faces.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(xy,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();
    mesh(p,g,m);
  }
  for(const {p,g,m,items} of sets.values()){
    const part=new T.InstancedMesh(g,m,items.length);
    items.forEach((matrix,i)=>part.setMatrixAt(i,matrix));
    part.instanceMatrix.needsUpdate=true;part.computeBoundingBox();
    part.castShadow=studio&&!m.transparent;
    part.receiveShadow=studio;
    p.add(part);
  }

  root.userData.detailViews={
    overview:{target:[3.6,6.75,-.9],theta:2.19,phi:1.089,span:66,frameWidth:132,
      mobile:{target:[6.3,6.88,-1.4],theta:2.19,phi:1.07,span:98,frameWidth:107}},
    queens:{target:[-32.4,8.70,3.98],theta:-.989,phi:1.62,distance:49.0,fieldOfView:57,
      mobile:{target:[-35.2,8.73,3.33],theta:-1.03,distance:50.8,fieldOfView:62}},
    desvoeux:{target:[36.43,7.18,9.12],theta:1.065,phi:1.608,distance:48.2,fieldOfView:53,
      mobile:{target:[37.9,7.65,6.67],theta:1.072,distance:49.5,fieldOfView:62}},
    jubilee:{target:[-25.91,8.13,-9.18],theta:-2.17,phi:1.596,distance:52.9,fieldOfView:54,
      mobile:{theta:-2.15,distance:54.3,fieldOfView:62}},
    oasis:{target:[14.27,5.06,.62],theta:-1.486,phi:1.675,distance:30.21,fieldOfView:68,
      mobile:{target:[14.48,4.96,.60],theta:-1.484,phi:1.666,distance:30.18,fieldOfView:75}},
    stairs:{target:[-34.61,2.68,.018],theta:-Math.PI/2+.011,phi:1.66,distance:11.04,fieldOfView:58,exposure:1.18,
      mobile:{theta:-Math.PI/2,phi:1.644,distance:11.58,fieldOfView:65}},
    stalls:{target:[-34.34,6.41,-14.83],theta:-.121,phi:1.502,distance:5.19,fieldOfView:67,exposure:1.22,
      mobile:{target:[-34.38,6.32,-14.83],theta:-.13,distance:6.02,fieldOfView:67}},
    passage:{target:[-12.2,12.2,-10.61],theta:Math.PI/2+.010,phi:1.588,distance:38.4,fieldOfView:66,
      mobile:{theta:Math.PI/2+.019,distance:38.2,fieldOfView:71}},
    roof:{target:[1.35,13.15,0],theta:.015,phi:.238,span:60,frameWidth:114,
      mobile:{theta:1.62,phi:.27,span:115,frameWidth:62}},
    cutaway:{target:[-1,5.5,.14],theta:.48,phi:.58,span:69,frameWidth:106,
      mobile:{theta:1.93,phi:.46,span:115,frameWidth:70}},
    night:{target:[36.0,6.62,9.0],theta:1.08,phi:1.565,distance:44.9,fieldOfView:55,
      lightScale:[.24,.18,.40],exposure:1.29,mobile:{theta:1.07,distance:47.1,fieldOfView:64}}
  };
  root.userData.audit={...audit,levels,atrium,dimensions:dims,links:3};
  root.userData.setPreviewView=view=>{
    const cut=view==="cutaway",interior=["oasis","stairs","stalls","passage","cutaway"].includes(view);
    roof.visible=!cut;
    glassEnd.visible=!cut;
    exterior.visible=!cut;
    lanes.visible=!cut;
    lowerContext.visible=!cut;
    traffic.visible=!cut;
    props.visible=!map;
    electrical.visible=studio&&interior;
    night.visible=studio&&view==="night";
    // The glazing reflects a painted daytime sky. After dark it is turned down with the lights;
    // on the map the swap logic drives the same value.
    if(studio)hk.strength.value=view==="night"?.15:1;
  };
  root.userData.setPreviewView("map");
  return root;
};
