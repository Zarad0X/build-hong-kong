/* Hong Kong Convention and Exhibition Centre, waterfront extension.
 * Local +z points toward the harbour. The three roof surfaces are interpreted
 * from SOM photographs, the published level-four plan and aerial views.
 */
window.buildHKCECWaterfrontWing=function buildHKCECWaterfrontWing(detail){
  const T=window.THREE;
  const root=new T.Group();
  const finish=window.makeHKFinishes(root,detail),{far,atlas}=finish;
  const group=(name,p=root)=>{
    const g=new T.Group();
    g.name=name;
    p.add(g);
    return g;
  };
  const roofs=group("three_swept_aluminium_roofs");
  const building=group("harbour_curtain_wall_and_foyer");
  const link=group("atrium_link_expansion");
  const shore=group("expo_promenade");
  const mat=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.73,...options});
  const vec=(x,y,z)=>new T.Vector3(x,y,z);
  const up=vec(0,1,0);
  const cube=new T.BoxGeometry(1,1,1);
  const cylinder=new T.CylinderGeometry(1,1,1,16);
  const leaf=new T.IcosahedronGeometry(1,1);
  const pose=new T.Object3D();
  const identity=new T.Quaternion();
  const batches=new Map();
  function instance(p,g,m,position,size,rotation=identity){
    const key=`${p.id}/${g.id}/${m.id}`;
    if(!batches.has(key)) batches.set(key,{p,g,m,transforms:[]});
    pose.position.copy(position);
    pose.scale.set(...size);
    pose.quaternion.copy(rotation);
    pose.updateMatrix();
    batches.get(key).transforms.push(pose.matrix.clone());
  }
  function box(p,m,w,h,d,x,y,z){instance(p,cube,m,vec(x,y,z),[w,h,d]);}
  function round(p,m,r,h,x,y,z){instance(p,cylinder,m,vec(x,y,z),[r,h,r]);}
  function bar(p,m,a,b,w,d=w,tube=false){
    const dir=b.clone().sub(a);
    if(dir.lengthSq()<1e-6) return;
    const turn=new T.Quaternion().setFromUnitVectors(up,dir.clone().normalize());
    instance(p,tube?cylinder:cube,m,a.clone().lerp(b,.5),[w,dir.length(),d],turn);
  }
  function mesh(p,g,m){
    const object=new T.Mesh(g,m);
    p.add(object);
    return object;
  }
  function random(seed){
    return ()=>{
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      return seed/4294967296;
    };
  }
  function art(w,h,make){
    const canvas=document.createElement("canvas");
    canvas.width=w;canvas.height=h;
    make(canvas.getContext("2d"),w,h);
    const t=new T.CanvasTexture(canvas);
    t.colorSpace=T.SRGBColorSpace;
    t.anisotropy=8;
    return t;
  }
  const alloyMap=art(512,512,(ctx,w,h)=>{
    const rnd=random(97);
    ctx.fillStyle="#d1d4d1";ctx.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=4){
      const shade=203+rnd()*28;
      ctx.fillStyle=`rgb(${shade},${shade+3},${shade+2})`;
      ctx.fillRect(x,0,3,h);
      ctx.fillStyle="#6d787750";ctx.fillRect(x,0,.75,h);
    }
    for(let i=0;i<65;i++){
      ctx.fillStyle=rnd()>.7?"#aec0ba23":"#fafbeb27";
      ctx.fillRect(rnd()*w,rnd()*h,2+3*rnd(),20+rnd()*270);
    }
  });
  const metal=mat(0xdbddda,{map:alloyMap,metalness:.20,roughness:.55,side:T.DoubleSide});
  const brightMetal=mat(0xe3e2da,{map:alloyMap,metalness:.20,roughness:.51,side:T.DoubleSide});
  const soffit=mat(0x5f6763,{roughness:.81,side:T.DoubleSide});
  const silver=mat(0xb1b9b7,{metalness:.17,roughness:.48,side:T.DoubleSide});
  const gutter=mat(0x919d9b,{metalness:.14,side:T.DoubleSide});
  const roofGlass=mat(0x435d65,{metalness:.16,roughness:.45,side:T.DoubleSide});
  const pale=mat(0xb9bbb3);
  const cream=mat(0xc8c6b9);
  const stone=mat(0x9e9e90);
  const darkStone=mat(0x737b76);
  const framing=mat(0xa1aba8,{metalness:.16,roughness:.50});
  const darkFrame=mat(0x627c80,{metalness:.22});
  const deep=mat(0x345054);
  const glow=mat(0xe4d7b3,{emissive:0xd9b985,emissiveIntensity:.25});
  const glass=mat(0xffffff,{vertexColors:true,roughness:.37,metalness:.12,side:T.DoubleSide});
  const frontGlass=mat(0xffffff,{
    vertexColors:true,roughness:.36,metalness:.11,opacity:.60,
    transparent:true,depthWrite:false,side:T.DoubleSide
  });
  const lawn=mat(0x67815d);
  const hedge=mat(0x4b664c);
  const leaves=[0x4b654f,0x5b7456,0x667d5b,0x46614e].map(c=>mat(c));
  const bark=mat(0x68604c);
  const gold=mat(0xc6912b,{metalness:.39,roughness:.35});
  const redGranite=mat(0x9c5751);
  const graphite=mat(0x374a51,{metalness:.24}),warm=mat(0xffdf9a,{emissive:0xffdb93,emissiveIntensity:.48});
  const ridge=mat(0x9caaae,{side:T.DoubleSide,metalness:.32,roughness:.49});
  const trim=mat(0xd2d7d4,{metalness:.22,roughness:.42});
  const brass=mat(0xefad3b,{metalness:.34,roughness:.37,side:T.DoubleSide});
  const tuft=finish.spray(893,48);
  const canopy=leaves.map(m=>mat(m.color,{vertexColors:true,side:T.DoubleSide}));
  finish.glass("foyer",frontGlass,.43,45,2.82);
  finish.glass("flank",glass,.58,42,3.3);
  finish.glass("clerestory",roofGlass,.38,51,2.3);
  finish.masonry(pale,2.44,1.22,2);finish.masonry(stone,1.2,.6,1);
  [metal,brightMetal,ridge,silver,framing,trim,brass,gold].forEach(m=>finish.satin(m,.52));
  function surf(p,m,cols,rows,at,uvScale=1){
    const positions=[],uv=[],indices=[];
    for(let j=0;j<=rows;j++){
      const t=j/rows;
      for(let i=0;i<=cols;i++){
        const u=i/cols;
        const point=at(u,t);
        positions.push(point.x,point.y,point.z);
        uv.push(u*uvScale,t);
        if(i<cols&&j<rows){
          const k=j*(cols+1)+i;
          indices.push(k,k+cols+1,k+1,k+1,k+cols+1,k+cols+2);
        }
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(positions,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(indices);
    g.computeVertexNormals();
    return mesh(p,g,m);
  }
  function deck(p,m,outline,low,high){
    const s=new T.Shape();
    outline.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));
    s.closePath();
    const object=mesh(p,new T.ExtrudeGeometry(s,{depth:high-low,bevelEnabled:false}),m);
    object.rotation.x=-Math.PI/2;
    object.position.y=low;
    return object;
  }
  function spline(values,t){
    const index=Math.min(values.length-2,Math.floor(t*(values.length-1)));
    const f=t*(values.length-1)-index;
    const a=values[Math.max(index-1,0)], b=values[index];
    const c=values[index+1], d=values[Math.min(index+2,values.length-1)];
    return b.map((x,i)=>{
      const m=(c[i]-a[i])*.5,n=(d[i]-x)*.5;
      return (2*f*f*f-3*f*f+1)*x+(f*f*f-2*f*f+f)*m+
        (-2*f*f*f+3*f*f)*c[i]+(f*f*f-f*f)*n;
    });
  }
  function moveY(point,h){point.y+=h;return point;}

  // The belly of the outer wing drops beside the wall and lifts at both ends.
  const lowerStations=[
    [-70,37,61,31.1,34.3],[-47,24,81,34.0,33.4],[-14,22,88.5,36.5,25.8],
    [26,19,84,38.9,25.1],[57,11,70,38.3,27.25],[85,0,55,33.7,31.6]
  ];
  const upperStations=[
    [-67,38.4,40.0,2.15],[-59,58,45.2,5.55],[-34,67,47.3,7.1],
    [5,65,48.2,8.3],[35,55,46.6,7.8],[65,22.7,40.4,5.6]
  ];
  const hoodStations=[
    [14,11,43.7,2.55],[30,27,45.15,5.4],[52,35,47.3,9.6],
    [74,41.1,48.6,14.8],[102,41.7,47.85,18.9],[120,40.6,47.1,20.3]
  ];
  const axis=z=>-2.8-z*.045;
  function outer(side,u,t){
    const [z,inside,outside,crest,eave]=spline(lowerStations,t);
    const x=inside+(outside-inside)*u;
    const y=crest+(eave-crest)*u+1.68*Math.sin(Math.PI*u)*(1-.7*t);
    return vec(axis(z)+side*x,y,z+(3.9+1.5*side)*u*Math.sin(t*Math.PI));
  }
  function upper(u,t){
    const [z,width,y,fall]=spline(upperStations,t);
    const f=u*2-1;
    const edge=Math.pow(Math.abs(f),1.72);
    return vec(axis(z)+width*f,y-fall*edge,z+edge*(3.2-7.9*t));
  }
  function hood(u,t){
    const [z,width,y,fall]=spline(hoodStations,t);
    const f=u*2-1;
    const edge=Math.pow(Math.abs(f),1.85);
    return vec(axis(z)+width*f,y-fall*edge,z-edge*28*t*t);
  }
  function shell(name,profile,material){
    const patch=group(name,roofs);
    surf(patch,material,far?38:108,far?30:84,profile);
    if(!far){
      // Triangular standing seams laid on the same loft as the raised vents.
      const N=name.includes("outer")?39:name.includes("rear")?94:64;
      const positions=[],indices=[];
      const rows=atlas?32:52;
      for(let n=1;n<N;n++){
        const u=n/N;
        for(let k=0;k<=rows;k++){
          const t=k/rows,base=positions.length/3;
          for(const d of [-1,0,1]){
            const p=profile(u+d*.029/N,t);
            positions.push(p.x,p.y+(d?.027:.113),p.z);
          }
          if(k)for(let r=0;r<2;r++){
            const a=base+r;
            indices.push(a-3,a,a-2,a-2,a,a+1);
          }
        }
      }
      const seams=new T.BufferGeometry();
      seams.setAttribute("position",new T.Float32BufferAttribute(positions,3));seams.setIndex(indices);
      seams.computeVertexNormals();mesh(patch,seams,ridge);
      for(const side of [0,1]){
        for(const edge of [u=>profile(u,side),u=>profile(side,u)]){
          for(let k=0;k<72;k++){
            const a=edge(k/72),b=edge((k+1)/72);
            bar(patch,trim,a,b,.189,.183);
            bar(patch,graphite,moveY(a.clone(),-.619),moveY(b.clone(),-.619),.121,.116);
            bar(patch,ridge,moveY(a.clone(),-.88),moveY(b.clone(),-.88),.169,.197);
            if(!(k%2))bar(patch,darkFrame,a,moveY(a.clone(),-.862),.056,.099);
          }
        }
      }
      for(let k=1;k<=26;k++){
        const t=k/27;
        for(let n=0;n<24;n++){
          const a=moveY(profile(n/24,t),-.941),b=moveY(profile((n+1)/24,t),-.941);
          bar(patch,silver,a,b,.165,.182);
        }
      }
    }
    surf(patch,soffit,36,30,(u,t)=>moveY(profile(u,t),-.84));
    for(const edge of [(u,v)=>profile(u,0),(u,v)=>profile(u,1),(u,v)=>profile(0,u),(u,v)=>profile(1,u)])
      surf(patch,silver,46,1,(u,t)=>moveY(edge(u),-.92*t));
    for(let s=1;s<(far?5:12);s++){
      const t=s/(far?5:12);
      for(let i=0;i<30;i++){
        const a=moveY(profile(i/30,t),.028),b=moveY(profile((i+1)/30,t),.028);
        bar(patch,gutter,a,b,.042,.055);
      }
    }
    return patch;
  }
  const loft=(i,profile)=>far?profile:window.makeWingSurface(i,profile);
  for(const side of [-1,1]){
    const outerProfile=loft(side<0?0:1,(u,t)=>outer(side,side===1?u:1-u,t));
    const wing=shell(side<0?"east_outer_wing":"west_outer_wing",outerProfile,metal);
    surf(wing,gutter,4,32,(u,t)=>moveY(outerProfile(side>0?.89+u*.017:.11-u*.017,.12+t*.79),.133));
  }
  const rear=loft(2,upper),fore=loft(3,hood);
  const back=shell("rear_pair_of_rising_sails",rear,metal);
  const front=shell("harbour_forehead_and_upswept_hood",fore,brightMetal);
  for(const [parent,profile,width] of [[back,rear,.032],[front,fore,.047]]){
    const spine=(u,t)=>moveY(profile(.5+(u-.5)*width,t),.151);
    surf(parent,gutter,6,48,spine);
    if(!far)for(let j=0;j<48;j++){
      for(const q of [0,.333,.666,1])bar(parent,trim,spine(q,j/48),spine(q,(j+1)/48),.113,.119);
      if(j%2===0)bar(parent,graphite,spine(0,j/48),spine(1,j/48),.077,.084);
    }
    for(const side of [-1,1]){
      for(let i=0;i<6;i++){
        const t=.23+i*.084;
        const center=parent===back?.375:.338;
        const vent=(u,v)=>moveY(profile(.5+side*(center+(u-.5)*.058),t+(v-.5)*.016+side*(u-.5)*.012),far?.085:.374);
        surf(parent,roofGlass,8,4,vent);
        if(!far){
          for(const edge of [u=>vent(0,u),u=>vent(1,u),u=>vent(u,0),u=>vent(u,1)]){
            surf(parent,ridge,8,1,(u,v)=>moveY(edge(u),-.47*v));
            for(let j=0;j<8;j++)bar(parent,trim,edge(j/8),edge((j+1)/8),.131,.136);
          }
          for(let j=1;j<6;j++)bar(parent,trim,vent(j/6,0),vent(j/6,1),.074,.078);
        }
      }
    }
  }

  const windowSurfaces={positions:[],colors:[],indices:[]};
  const clearSurfaces={positions:[],colors:[],indices:[]};
  function quad(buffer,a,b,c,d,color){
    const start=buffer.positions.length/3;
    for(const q of [a,b,c,d]){
      buffer.positions.push(q.x,q.y,q.z);
      buffer.colors.push(color.r,color.g,color.b);
    }
    buffer.indices.push(start,start+1,start+2,start,start+2,start+3);
  }
  function windowMesh(p,data,m){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(data.positions,3));
    g.setAttribute("color",new T.Float32BufferAttribute(data.colors,3));
    g.setIndex(data.indices);
    g.computeVertexNormals();
    return mesh(p,g,m);
  }
  const glassPanel=mat(0x245060,{roughness:.26});
  finish.glass("doors",glassPanel,.36,45,1.3);
  const shadeColors=[0x4c7686,0x456e80,0x537d89,0x447283,0x54818c,0x406a79].map(c=>new T.Color(c));
  // The harbour end is semicircular in plan and aligns with the curved hood
  // above. The taller entrance bays are set inside its horizontal stone bands.
  function harborPoint(t){
    const f=t*2-1;
    const angle=f*Math.PI*.5;
    const x=-7.0+74*Math.sin(angle);
    const z=61+50.6*Math.cos(angle);
    const h=23.9+20.8*Math.pow(Math.max(0,1-(f*1.25)**2),2.7);
    return vec(x,h,z);
  }
  const sideStations=[
    [-7,-69,30],[48,-70,31],[65,-61,29],[79,-43,27],[83.6,-14,22.9],
    [78.3,18.5,22.6],[73.7,42,24],[67,61,23.9]
  ];
  const eastStations=[
    [-7,-69,30],[-46,-72,31],[-62,-58,29],[-79,-40,27],[-84,-12,22.9],
    [-82,20,22.6],[-78,42,24],[-81,61,23.9]
  ];
  function sideProfile(points,t){
    const [x,z,h]=spline(points,t);
    return vec(x,h,z);
  }
  function wall(point,count,hat,highFoyer=false) {
    const steps=[1.15,4.1,7.2,10.33,13.45,16.55,19.65,22.8,25.9,29,32.1,35.2,38.3,41.4,44.5];
    for(let col=0;col<count;col++){
      const a=point(col/count),b=point((col+1)/count);
      const main=highFoyer&&Math.abs(col/count-.5)<.305;
      const endY=Math.max(a.y,b.y);
      for(let row=0;row<steps.length-1&&steps[row]<endY;row++){
        const l=steps[row],h=steps[row+1];
        const lowA=a.clone().setY(Math.min(a.y,l));
        const lowB=b.clone().setY(Math.min(b.y,l));
        const upA=a.clone().setY(Math.min(a.y,h));
        const upB=b.clone().setY(Math.min(b.y,h));
        const i=(col*3+row*5+Math.floor(col/5))%shadeColors.length;
        const color=shadeColors[i];
        const material=main?clearSurfaces:windowSurfaces;
        quad(material,lowA,lowB,upB,upA,color);
        if(row%2===0||main)
          bar(building,hat,lowA,lowB,main?.16:.25,main?.13:.23);
        if([2,4,6].includes(row)&&!main)
          bar(building,cream,lowA,lowB,.48,.36);
      }
      if(!far){
        const tangent=b.clone().sub(a).setY(0).normalize();
        const normal=vec(-tangent.z,0,tangent.x).multiplyScalar(highFoyer?1:-1);
        const pos=(p,y,r)=>p.clone().setY(y).addScaledVector(normal,r);
        bar(building,silver,pos(a,1.06,.14),pos(a,a.y,.14),.087,.18);
        for(let y=4.1;y<Math.min(a.y,b.y)-.1;y+=3.11){
          bar(building,darkFrame,pos(a,y-.209,.067),pos(b,y-.209,.067),.055,.079);
          if(main){
            bar(building,trim,pos(a,y,-.76),pos(a,y,.27),.109,.126);
            bar(building,framing,pos(a,y,-.76),pos(b,y,-.76),.064,.079);
            if(y+3.11<a.y)bar(building,silver,pos(a,y,-.76),pos(a,y+3.11,0),.048,.048,true);
          }
        }
        if(main){
          bar(building,framing,pos(a,1.14,-.77),pos(a,a.y-.51,-.77),.18,.18,true);
          if(col%3===0)bar(building,glow,pos(a,1.19,-.867),pos(a,a.y-.81,-.867),.075,.081);
        }
      }
      bar(building,hat,a.clone().setY(1.04),a,.18,.21);
      bar(building,darkFrame,a,b,.53,.34);
    }
  }
  wall(harborPoint,82,framing,true);
  wall(t=>sideProfile(sideStations,t),50,framing);
  wall(t=>sideProfile(eastStations,t),50,framing);
  windowMesh(building,windowSurfaces,glass);
  windowMesh(building,clearSurfaces,frontGlass);
  const bodyOutline=[[-81,59],[-83,34],[-84,-5],[-77,-45],[-58,-69],[49,-69],[71,-53],[82,-24],[83,11],[76,40],[67,60]];
  deck(building,darkStone,bodyOutline,0,1.18);
  const foyerOutline=[];
  for(let i=0;i<=30;i++){
    const p=harborPoint(i/30);foyerOutline.push([p.x*.95,p.z-1.5]);
  }
  foyerOutline.push([51,52],[-52,52]);
  for(const [y,h] of [[.3,.79],[7.1,.56],[13.4,.61],[19.8,.65]]){
    const tray=foyerOutline.map(([x,z])=>[x,z+(y>0?2.38:0)]);
    deck(building,pale,tray,y,y+h);
  }
  // Join the arc to the perimeter wings. Each landing follows its own
  // height instead of relying on a rectangular hall poking through the skin.
  for(const sign of [-1,1]){
    const canopyEdge=u=>{
      const p=harborPoint(.5+sign*(.157+.343*u));
      const dir=p.clone().sub(vec(-7,p.y,61)).normalize();
      return p.addScaledVector(dir,1.25);
    };
    surf(building,ridge,56,5,(u,v)=>{
      const p=canopyEdge(u);
      const q=p.clone().lerp(vec(-7,21.3,44),.51*v);
      q.y=Math.min(p.y-.09,24)+2.62*v;
      return q;
    });
  }
  const galleries=group("curved_white_foyer_balconies",building);
  for(const [y,start,end,projection] of [[5.8,.084,.93,2.3],[11.8,.12,.87,2.85],[17.78,.225,.767,2.15]]){
    const profile=(u,t)=>{
      const p=harborPoint(T.MathUtils.lerp(start,end,u));
      const offset=projection*(.82+.18*Math.sin(u*Math.PI));
      return vec(p.x+(p.x+7)*offset*t/92,y,p.z+offset*t);
    };
    surf(galleries,pale,48,2,profile);
    const fascia=mat(0xb9b8ad,{side:T.DoubleSide});
    surf(galleries,fascia,48,1,(u,t)=>moveY(profile(u,1),-.60*t));
    surf(galleries,soffit,48,1,(u,t)=>moveY(profile(u,t),-.60));
    for(let i=0;i<35;i++){
      const a=moveY(profile(i/35,.89),.71),b=moveY(profile((i+1)/35,.89),.71);
      bar(galleries,framing,a,b,.069,.069,true);
      bar(galleries,framing,moveY(profile(i/35,.89),.05),a,.044,.051,true);
    }
  }
  for(let i=3;i<=21;i++){
    const p=harborPoint(i/24);
    const x=-7+(p.x+7)*.91,z=58+(p.z-58)*.91;
    const h=p.y-3.6;
    round(building,cream,.70,h,x,h*.5+1.0,z);
  }
  box(building,deep,114,21.94,104,-5.4,13.29,-5);
  box(building,deep,54,19.4,50,-7,25.68,45);
  // Visible terraces and curtains behind the tall harbour windows.
  for(const y of [7.9,14.2,20.61,28.95]){
    for(let i=0;i<10;i++){
      const a=harborPoint(.20+i*.06),b=harborPoint(.20+(i+1)*.06);
      a.z-=4.3;b.z-=4.3;a.y=b.y=y;
      bar(building,glow,a,b,.091,.23);
    }
  }

  if(!far){
    for(let i=0;i<17;i++){
      const x=(i-8)*2.8-7;
      const z=61+50.6*Math.sqrt(1-((x+7)/74)**2)+.54;
      const door=group("harbour_glazed_entrance",building);
      door.position.set(x,1.09,z);door.rotation.y=.0095*(x+7);
      box(door,deep,2.793,3.57,.14,0,1.8,0);
      for(const s of [-1,1]){
        box(door,glassPanel,1.29,2.875,.074,s*.676,1.47,.139);
        for(const k of [.032,1.323])box(door,trim,.056,2.98,.083,s*k,1.49,.21);
        box(door,silver,1.29,.18,.096,s*.676,.148,.201);
        box(door,brass,.038,.79,.054,s*.143,1.26,.33);
      }
      box(door,trim,2.8,.12,.22,0,3,.15);
      box(door,graphite,2.858,.51,.29,0,3.312,.08);
      box(door,warm,2.77,.063,.09,0,3.584,.145);
      if(i%4===0)finish.lettering(door,"HKCEC",1.575,.388,0,3.31,.239,0,"#e1edf1","Arial");
      for(let k=0;k<3;k++)box(door,stone,2.875,.141,.374,0,-.063-k*.138,.41+k*.341);
    }
  }

  const sideHalls=group("side_halls_and_expo_drive_entrance",building);
  for(const [direction,start,end] of [[-1,-29,27],[1,-23,32]]){
    const x=direction*81.0-2.1;
    for(const y of [4.6,8.25,11.95,15.69,19.46]){
      for(let i=0;i<18;i++){
        const step=(end-start)/18,z=start+(i+.5)*step;
        const xx=x-direction*2.35*((z-(start+end)/2)/29)**2;
        box(sideHalls,pale,.48,.66,step+.095,xx,y,z);
        if(y<19) box(sideHalls,deep,.19,2.27,step-.25,xx-direction*.14,y+1.44,z);
      }
    }
    for(let i=0;i<12;i++){
      const z=-51+i*3.3;
      const xx=x-direction*(4.0+(z+29)**2*.013);
      box(sideHalls,darkFrame,.85,16.5,3.11,xx,9.8,z);
      for(let j=0;j<9;j++)
        box(sideHalls,pale,.21,.18,3.24,xx+direction*.47,5.85+j*1.13,z);
    }
  }
  const entry=group("expo_drive_east_entry_canopy",sideHalls);
  for(let i=0;i<9;i++){
    const z=3.5+i*3.69;
    const x=-81.2+(z-14.0)**2*.0077;
    bar(entry,silver,vec(x,16.9,z),vec(x-10.2,13.6,z),.52,.51);
    bar(entry,pale,vec(x-10.1,13.6,z),vec(x-8.7,1.0,z),.66,.62);
    if(i<8) bar(entry,framing,vec(x-10.2,13.6,z),vec(x-10.2,13.6,z+3.69),.39,.29);
  }
  surf(entry,roofGlass,16,14,(u,t)=>{
    const z=3.5+u*29.52;
    const x=-81.2+(z-14.0)**2*.0077-t*10.2;
    return vec(x,16.93-t*3.3,z);
  });

  const promo=[[-104,-42],[-91,-72],[-64,-93],[-49,-116],[-39,-126],[38,-126],
    [70,-87],[91,-54],[101,-14],[98,36],[80,83],[57,116],[31,140],[3,148],
    [-29,145],[-54,130],[-82,116],[-88,89],[-103,54],[-110,11]];
  deck(shore,darkStone,promo,-.92,-.19);
  deck(shore,stone,promo,-.19,.53);
  const inner=p=>[p[0]*.966,p[1]*.967];
  deck(shore,pale,promo.map(inner),.52,.69);
  for(let i=0;i<promo.length;i++){
    const [x0,z0]=promo[i],[x1,z1]=promo[(i+1)%promo.length];
    if(z0<40&&z1<40) continue;
    const len=Math.hypot(x1-x0,z1-z0);
    const n=Math.ceil(len/2.9);
    const a=vec(x0*.982,1.36,z0*.985),b=vec(x1*.982,1.36,z1*.985);
    bar(shore,framing,a,b,.091,.090,true);
    for(let j=0;j<n;j++){
      const p=a.clone().lerp(b,j/n);
      round(shore,darkFrame,.049,.71,p.x,.997,p.z);
    }
  }
  const pathMaterial=mat(0xa88d77);
  const flowerSquare=group("golden_bauhinia_square_context",shore);
  flowerSquare.position.set(-64,0,103);
  box(flowerSquare,cream,28.7,.123,20.2,0,.727,1.11);
  for(let z=-7;z<=11;z+=2.44)
    box(flowerSquare,pathMaterial,28.2,.026,.135,0,.81,z);
  for(let x=-13;x<14;x+=2.45)
    box(flowerSquare,pathMaterial,.135,.026,19.15,x,.811,1.0);
  box(flowerSquare,darkStone,7.05,.64,7.05,0,1.04,1.02);
  const plinth=new T.CylinderGeometry(1.5,2.48,2.27,48);
  const redMap=art(512,384,(c,w,h)=>{
    const r=random(932);
    c.fillStyle="#ad7566";c.fillRect(0,0,w,h);
    for(let i=0;i<42000;i++){
      c.fillStyle=i%3===0?"#ffe8b858":"#130c1283";
      c.fillRect(r()*w,r()*h,r()*2.9,r()*2.4);
    }
    for(let i=0;i<8;i++){c.fillStyle="#190f155a";c.fillRect(0,h*i/8,w,1)}
  });
  redMap.wrapS=T.RepeatWrapping;redMap.repeat.x=4;
  redGranite.map=redMap;redGranite.color.setHex(0xdbb7b1);
  finish.satin(redGranite,.37);
  const granite=mesh(flowerSquare,plinth,redGranite);
  granite.position.set(0,2.455,1.02);
  // The petal shells flare, curl back and gather into a lobed base.
  const bulb=new T.SphereGeometry(1,far?10:24,far?7:14);
  const flower=(m,x,y,z,w,h,d)=>instance(flowerSquare,bulb,m,vec(x,y,z+1.02),[w,h,d]);
  round(flowerSquare,gold,1.02,.19,0,3.66,1.02);
  flower(brass,0,3.79,0,.983,.326,.983);
  round(flowerSquare,brass,.422,1.053,0,4.38,1.02);
  for(let i=0;i<15;i++){
    const a=i*2*Math.PI/15;
    flower(gold,.751*Math.sin(a),3.875,.751*Math.cos(a),.213,.147,.213);
  }
  for(let i=0;i<5;i++){
    const angle=i*Math.PI*.4+.166;
    const radial=(r,y,offset)=>vec(Math.sin(angle)*r+offset*Math.cos(angle),y,1.02+Math.cos(angle)*r-offset*Math.sin(angle));
    const petal=(u,t)=>{
      const w=u*2-1;
      const r=.233+1.491*Math.sin(t*2.26)+.195*w*w+.037*Math.cos(15*w)*t;
      const y=4.74+2.806*t-1.08*t**7*w*w-.188*Math.sin(t*Math.PI)-.152*Math.cos(6*w)*t**5+.197*Math.cos(angle)*t;
      return radial(r,y,w*(.17+.685*Math.sin(Math.PI*t*.714)));
    };
    surf(flowerSquare,brass,far?9:36,far?13:42,petal);
    if(!far){
      for(const at of [u=>petal(u,1),u=>petal(0,u),u=>petal(1,u)]){
        for(let j=0;j<18;j++)bar(flowerSquare,gold,at(j/18),at((j+1)/18),.043,.043,true);
      }
      bar(flowerSquare,gold,radial(.355,3.94,0),radial(.43,4.854,0),.165,.165,true);
      const end=radial(.648,6.28+.27*Math.sin(angle),0);
      bar(flowerSquare,brass,radial(.184,4.76,0),end,.062,.062,true);
      flower(gold,end.x,end.y,end.z-1.02,.16,.185,.16);
    }
  }
  if(!far){
    for(let k=0;k<12;k++){
      const a=(k+.5)*Math.PI/6;
      const plate=group("granite_joint",flowerSquare);
      plate.position.set(0,0,1.02);plate.rotation.y=a;
      bar(plate,darkStone,vec(0,1.35,2.42),vec(0,3.585,1.46),.025,.026);
    }
    round(flowerSquare,darkStone,2.55,.068,0,1.386,1.02);
    round(flowerSquare,gold,1.524,.056,0,3.556,1.02);
    for(const sign of [-1,1]){
      const lettering=finish.lettering(flowerSquare,"永遠盛開的紫荊花",2.265,.386,0,2.575,1.02+sign*2.008,sign>0?0:Math.PI,"#fee19c");
      lettering.rotation.order="YXZ";lettering.rotateX(-.406);
    }
    finish.contact(flowerSquare,0,.85,1,13,12,.65);
    for(const sign of [-1,1]){
      const x=8.7+sign*2.1,z=8;
      round(flowerSquare,stone,.68,.52,x,1.04,z);
      round(flowerSquare,silver,.123,13.2,x,7.85,z);
      flower(brass,x,14.5,z-1.02,.165,.165,.165);
      for(const m of [1.55,1.77,1.88])round(flowerSquare,trim,.148,.051,x,m,z);
    }
    const bollard=mat(0x636b6d);
    for(let i=0;i<30;i++){
      const a=i*Math.PI/15,b=(i+1)*Math.PI/15;
      const at=(a,h)=>vec(Math.sin(a)*5.77,h,1.02+Math.cos(a)*5.77);
      const p=at(a,1.18);
      round(flowerSquare,bollard,.076,.756,p.x,p.y,p.z);
      round(flowerSquare,trim,.088,.049,p.x,1.576,p.z);
      bar(flowerSquare,bollard,at(a,1.428),at(b,1.428),.037,.037,true);
    }
    for(let i=8;i<17;i++){
      const a=promo[i],b=promo[i+1],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/9);
      for(let j=0;j<n;j++){
        const x=T.MathUtils.lerp(a[0],b[0],j/n)*.947,z=T.MathUtils.lerp(a[1],b[1],j/n)*.934;
        round(shore,graphite,.088,3.75,x,2.55,z);
        round(shore,trim,.29,.091,x,4.47,z);
        round(shore,warm,.214,.169,x,4.329,z);
      }
    }
  }
  const plantRandom=random(65);
  function landscapeTree(p,x,z,y,h) {
    round(p,bark,.15,h*.69,x,y+h*.346,z);
    for(let i=0;i<8;i++){
      const angle=i*Math.PI*.73;
      const reach=plantRandom()*h*.32;
      const r=h*(.27+.095*plantRandom());
      if(!far){
        const xx=x+reach*Math.cos(angle),zz=z+reach*Math.sin(angle);
        bar(p,bark,vec(x,y+h*.405,z),vec(xx,y+h*.73,zz),.068,.067,true);
        for(let j=0;j<4;j++){
          const a=2.39*j+angle;
          instance(p,tuft,canopy[(i+j)%4],vec(xx+.658*r*Math.cos(a),y+h*.75+.42*r*Math.sin(a*5),zz+.665*r*Math.sin(a)),[r*.877,r*.921,r*.796]);
        }
      }
      instance(p,leaf,leaves[i%4],vec(x+reach*Math.cos(angle),y+h*(.65+.23*plantRandom()),z+reach*Math.sin(angle)),[r,r*.85,r]);
    }
  }
  for(const [x,z,h] of [[-67,81,4.3],[-81,80,4.2],[-81,93,4.5],[-77,117,4.38],
    [-48,127,4.9],[-37,135,4.8],[-22,137,4.6],[-7,142,4.6],[9,139,4.8],[22,134,4.4],
    [39,124,4.7],[54,113,4.6],[61,103,4.7],[70,88,4.57],[84,60,4.1]]){
    box(shore,darkStone,4.20,.39,3.1,x,.85,z);
    box(shore,hedge,3.92,.19,2.81,x,1.11,z);
    landscapeTree(shore,x,z,1.16,h);finish.contact(shore,x,.702,z,9.1,8.9,.52);
  }

  const mezz=[[-48,-64],[51,-64],[44,-90],[36,-122],[-29,-124],[-42,-103]];
  const linkFloor=mat(0xa0a4a1);
  const linkGlass=mat(0x567b7e,{metalness:.13,roughness:.45});
  finish.glass("link",linkGlass,.47,31,2.85);
  finish.masonry(linkFloor,1.81,.89,1);
  deck(link,darkStone,mezz,.58,4.1);
  deck(link,linkGlass,mezz,4.1,25.65);
  for(const y of [6.25,12.65,18.66,24.8]) deck(link,pale,mezz,y,y+.58);
  deck(link,linkFloor,mezz,25.64,26.26);
  for(const [i,a] of mezz.entries()){
    const b=mezz[(i+1)%mezz.length];
    const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2.85);
    for(let k=1;k<n;k++){
      const t=k/n,x=T.MathUtils.lerp(a[0],b[0],t),z=T.MathUtils.lerp(a[1],b[1],t);
      box(link,framing,.21,21.75,.24,x,14.95,z);
    }
  }
  const gardenTop=group("atrium_roof_garden_and_long_span_trusses",link);
  function gardenArc(inner,outer,from,to){
    const g=new T.RingGeometry(inner,outer,66,1,from,to-from);
    const item=mesh(gardenTop,g,lawn);
    item.rotation.x=-Math.PI/2;
    item.scale.set(1.26,.81,1);
    item.position.set(1,26.31,-94.4);
  }
  for(const [fromA,toA] of [[.04,1.37],[1.70,2.78],[3.13,4.44],[4.69,6.01]])
    gardenArc(14.4,23.4,fromA,toA);
  for(const [fromA,toA] of [[.12,1.4],[1.72,3.02],[3.32,4.6],[4.87,6.13]])
    gardenArc(6.8,11.1,fromA,toA);
  for(const x of [-14.7,14.7]){
    const low=t=>vec(x,26.5,-122+t*58.4);
    const top=t=>vec(x,30+12.5*Math.sin(Math.PI*t),-122+t*58.4);
    for(let i=0;i<9;i++){
      const a=i/9,b=(i+1)/9;
      bar(gardenTop,cream,low(a),low(b),.62,.91);
      bar(gardenTop,silver,top(a),top(b),.86,.93);
      bar(gardenTop,pale,low(a+.012),top(b-.009),.52,.52);
    }
  }
  for(let i=0;i<=9;i++){
    const a=i/9,b=(i+1)/9;
    const y=30+12.5*Math.sin(a*Math.PI), z=-122+a*58.4;
    bar(gardenTop,framing,vec(-14.7,y,z),vec(14.7,y,z),.52,.55);
    if(i<9) bar(gardenTop,pale,vec(i%2?14.7:-14.7,y,z),
      vec(i%2?-14.7:14.7,30+12.5*Math.sin(b*Math.PI),-122+b*58.4),.39,.43);
  }

  if(!far){
    for(const [r1,r2,arcs] of [[14.4,23.4,[[.04,1.37],[1.7,2.78],[3.13,4.44],[4.69,6.01]]],[6.8,11.1,[[.12,1.4],[1.72,3.02],[3.32,4.6],[4.87,6.13]]]]){
      const arc=(r,a)=>vec(1+r*1.26*Math.cos(a),26.397,-94.4-r*.81*Math.sin(a));
      for(const [lo,hi] of arcs){
        for(let j=0;j<36;j++){
          const a=lo+(hi-lo)*j/36,b=lo+(hi-lo)*(j+1)/36;
          for(const r of [r1,r2])bar(gardenTop,stone,arc(r,a),arc(r,b),.223,.195);
          const p=arc(r2-.761,a);
          instance(gardenTop,tuft,canopy[j%4],p,[.89,.93,.85]);
        }
      }
    }
    for(const sign of [-1,1]){
      const x=sign*31.9;
      for(let j=0;j<7;j++){
        const z=-109+5.5*j;
        const xx=x*(.77+.036*j);
        box(gardenTop,stone,3.5,.58,4.88,xx,26.55,z);
        box(gardenTop,hedge,3.24,.38,4.69,xx,26.957,z);
        for(let k=-2;k<3;k++)instance(gardenTop,tuft,canopy[(k+j+4)%4],vec(xx,27.12,z+k*.896),[1.51,1.21,1.03]);
      }
    }
    for(let i=0;i<9;i++){
      const z=3.5+i*3.69,x=-81.2+(z-14)**2*.0077;
      for(let j=0;j<6;j++){
        const t=j/6;
        bar(entry,silver,vec(x-10.2*t,17.02-t*3.3,z),vec(x-10.2*t,16.36-t*3.3,z),.131,.14);
      }
      bar(entry,trim,vec(x,16.16,z),vec(x-10.2,12.93,z),.19,.185);
      box(entry,trim,.88,.26,.91,x-8.7,1.02,z);
      if(i===8)continue;
      box(entry,deep,.279,5.1,3.696,-84.36,3.20,z+1.855);
      for(let j=0;j<3;j++){
        box(entry,glassPanel,.143,4.31,1.128,-84.575,2.908,z+.618+j*1.23);
        box(entry,silver,.22,4.39,.084,-84.673,2.91,z+j*1.23);
        box(entry,trim,.112,.92,.077,-84.778,1.942,z+1.091+j*1.23);
      }
      box(entry,glow,.145,.083,3.688,-84.601,5.486,z+1.845);
    }
    box(entry,graphite,.186,1.264,17.19,-91.74,13.21,17.97);
    for(const zz of [10.88,14.57,18.26,21.95,25.64]){
      box(entry,silver,.105,.47,.15,-91.536,13.435,zz);
    }
    finish.lettering(entry,"香港會議展覽中心  ·  HKCEC",15.63,1.196,-91.858,13.216,17.97,-Math.PI/2);
  }
  for(const {p,g,m,transforms} of batches.values()){
    const object=new T.InstancedMesh(g,m,transforms.length);
    transforms.forEach((matrix,i)=>object.setMatrixAt(i,matrix));
    object.computeBoundingBox();
    p.add(object);
  }
  finish.finish();
  if(!far&&!atlas)root.userData.setPreviewView=view=>{
    const night=view==="night";
    finish.strength.value=night?.25:1;
    for(const [m,c,k] of [[warm,0xffce7a,2],[glow,0xffd792,2.2],[frontGlass,0xffb750,.34],[glass,0x4786ac,.17],[brass,0xf9ae36,.55],[gold,0xf9aa23,.5],[ridge,0x537799,.24],[glassPanel,0xffb453,.31]]){
      m.emissive.setHex(c);m.emissiveIntensity=night?k:m===warm?.48:m===glow?.25:0;
    }
  };
  root.userData.detailViews={
    eaves:{target:[17,34,103],theta:1.05,phi:1.66,distance:51,fieldOfView:46},
    skylights:{target:[-32.2,42.1,49.2],theta:-.74,phi:.85,distance:34,fieldOfView:42},
    flower:{target:[-64,4.13,104],theta:-.186,phi:1.61,distance:12.8,fieldOfView:42,mobile:{distance:15.7}},
    foyer:{target:[-4,10,111],theta:.631,phi:1.816,distance:31,fieldOfView:53},
    drive:{target:[-84,7.1,16],theta:-1.364,phi:1.744,distance:25.124,mobile:{distance:34.9,phi:1.699},fieldOfView:54},
    garden:{target:[1,29,-94],theta:2.86,phi:.689,span:70,frameWidth:96},
    night:{target:[-9,19,78],theta:-.438,phi:1.525,distance:177,fieldOfView:38,lightScale:[.116,.182,.26],exposure:1.06,mobile:{distance:344}},

    harbour:{target:[-2,17,9],theta:-.71,phi:1.20,span:175,frameWidth:290},
    roof:{target:[-2,13,6],theta:-.15,phi:.34,span:301,frameWidth:208},
    promenade:{target:[-34,15,76],theta:-.35,phi:1.56,distance:111,fieldOfView:58,mobile:{distance:171}}
  };
  return root;
};
