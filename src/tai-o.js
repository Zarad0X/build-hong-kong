window.buildTaiO = (detail="studio") => {
  const T=window.THREE, map=detail==="map";
  const root=new T.Group(), data=window.TAI_O_LAYOUT;
  const area=(name,p=root)=>{
    const group=new T.Group();
    group.name=name;
    p.add(group);
    return group;
  };
  const crest=area("tai_o_tai_chung_bridge");
  const pierGroup=area("tai_o_bridge_piers",crest);
  const spanGroup=area("tai_o_bridge_lifting_span",crest);
  const landing=area("tai_o_bridge_landings",crest);
  const timber=area("tai_o_stilt_houses");
  const town=area("tai_o_canal_frontage");
  const context=area("tai_o_context_buildings");
  const trails=area("tai_o_streets");
  const shore=area("tai_o_shore_and_tidal_mud");
  const plants=area("tai_o_planting");
  const harbour=area("tai_o_boats");
  const nightLights=area("tai_o_night");
  const river=area("tai_o_water");
  const tide={calm:.63,low:-1.17};
  const v=(x,y,z)=>new T.Vector3(x,y,z), up=v(0,1,0);
  const range=n=>Array.from({length:n},(_,i)=>i);
  const lerp=T.MathUtils.lerp, clamp=T.MathUtils.clamp, TAU=Math.PI*2;
  const channelBed=-1.75;
  const cube=new T.BoxGeometry(1,1,1);
  const round=new T.CylinderGeometry(1,1,1,map?6:10);
  const flatRock=new T.IcosahedronGeometry(1,0);
  const treeLeaf=new T.IcosahedronGeometry(1,map?0:1);
  const stamp=new T.Object3D(), sets=new Map(), surfaces=new Map();
  let seed=19960929;
  function random(){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    return seed/4294967296;
  }
  function seeded(n){
    let value=(Math.imul(n,13579087)+20173487)>>>0;
    return ()=>{
      value=(Math.imul(1664525,value)+1013904223)>>>0;
      return value/4294967296;
    };
  }
  const color=(c,r=.8,extra={})=>new T.MeshStandardMaterial({color:c,roughness:r,...extra});
  function texture(w,h,paint){
    const c=document.createElement("canvas");
    c.width=w;c.height=h;
    paint(c.getContext("2d"),w,h);
    const t=new T.CanvasTexture(c);
    t.colorSpace=T.SRGBColorSpace;
    t.wrapS=t.wrapT=T.RepeatWrapping;
    t.anisotropy=map?2:7;
    return t;
  }
  function scratch(c,w,h,amount){
    for(let i=0;i<amount;i++){
      const size=.3+random()**2*1.8;
      c.fillStyle=random()>.53?"rgba(227,218,192,.24)":"rgba(57,45,37,.21)";
      c.fillRect(random()*w,random()*h,size,.46+random()*2.6);
    }
  }
  function cladding(base,pattern="paint",n=12){
    return texture(144,168,(c,w,h)=>{
      c.fillStyle=base;c.fillRect(0,0,w,h);
      if(pattern==="wood"||pattern==="tin"){
        for(let i=0;i<n;i++){
          const x=i*w/n;
          const grad=c.createLinearGradient(x,0,x+w/n,0);
          const gap=pattern==="wood"?.18:.22;
          grad.addColorStop(0,"rgba(24,23,21,"+gap+")");
          grad.addColorStop(.30,"rgba(255,245,222,.12)");
          grad.addColorStop(.72,"rgba(255,245,222,0)");
          grad.addColorStop(1,"rgba(33,38,31,.06)");
          c.fillStyle=grad;c.fillRect(x,0,w/n,h);
          if(pattern==="wood"){
            for (const y of [3+h*.33,1+h*.80]){
              c.fillStyle="rgba(41,32,23,.44)";
              c.fillRect(x+2,y,1.0,1.3);
            }
          }
        }
      }
      if(pattern==="brick"){
        c.strokeStyle="rgba(78,74,67,.28)";c.lineWidth=.7;
        for(let j=0;j<12;j++){
          c.beginPath();c.moveTo(0,j*14);c.lineTo(w,j*14);c.stroke();
          for(let i=-1;i<9;i++){const x=(i+(j%2)*.5)*18;c.beginPath();c.moveTo(x,j*14);c.lineTo(x,j*14+14);c.stroke();}
        }
      }
      for(let i=0;i<33;i++){
        const x=random()*w,y=6+random()**2*108;
        const grad=c.createLinearGradient(0,0,0,y);
        grad.addColorStop(0,"rgba(51,44,30,.11)");grad.addColorStop(1,"rgba(51,44,30,0)");
        c.fillStyle=grad;c.fillRect(x,0,1+random()*3.9,y);
      }
      scratch(c,w,h,map?830:3200);
    });
  }
  const paint=(base,pattern="paint",r=.88)=>color("#f2eadc",r,{map:cladding(base,pattern)});
  const steel=paint("#6bb1cf","paint",.53), lightBlue=paint("#9accdf","paint",.64);
  const blueEdge=color("#427992",.53,{metalness:.18});
  const trim=color("#c2cbca",.54,{metalness:.19});
  const white=color("#e2ded2",.79);
  const paintedGray=paint("#a39d91","paint",.89), stone=paint("#afaaa0","brick",.92);
  const cutStone=paint("#969286","brick"), pier=paint("#a4a398","paint",.94);
  const lowConcrete=paint("#837c6b","paint",.94);
  const wet=paint("#575c4b","paint",.91), moss=color("#536347",.95);
  const paving=paint("#bdb5a5","brick"), road=paint("#a8a396","paint");
  const wood=paint("#7d6451","wood"), agedWood=paint("#61584b","wood");
  const paleWood=paint("#9f8970","wood");
  const rusty=paint("#956449","paint",.9), chain=color("#303738",.61,{metalness:.55});
  const bumper=color("#343b36",.85);
  const dark=color("#363c37",.92), black=color("#292f2c",.92);
  const pane=color("#59727b",.29,{metalness:.11});
  const paneDark=color("#37494e",.38);
  const greenPane=color("#485e54",.38);
  const brass=color("#b4a480",.51,{metalness:.35});
  const gold=color("#d6b163",.61);
  const warm=color("#eebd72",.64,{emissive:"#e3a051",emissiveIntensity:.50});
  const darkRed=color("#a94837",.79);
  const roofPaint={
    zinc:paint("#868d8c","tin",.64), gray:paint("#6a7278","tin",.73), light:paint("#bdbeb4","tin",.72),
    blue:paint("#649aa9","tin",.59), red:paint("#a47a61","tin",.81), green:paint("#668e85","tin",.70),
    white:paint("#d4d1c8","tin",.78), tile:paint("#8a8983","wood",.86), felt:paint("#aaa69b","paint",.91)
  };
  const wallPaint={
    silver:paint("#b4b4a6","tin"), white:paint("#d6d4c5","paint"), paper:paint("#bfbaa6","paint"),
    gray:paint("#909a98","tin"), mint:paint("#92b3a4","paint"), green:paint("#709f99","tin"),
    tide:paint("#619baf","tin"), wood:paint("#86755f","wood"), brown:paint("#9b8068","wood"),
    peach:paint("#ce9f83","paint"), pink:paint("#c89c97","paint"), coral:paint("#d88878","paint"),
    sand:paint("#b6ae96","paint"), ochre:paint("#e3af4e","paint")
  };
  const under=paint("#4b5447","paint");
  const vine=["#597b52","#516d44","#46644b","#405c42","#68854e","#698449"].map(c=>color(c,.93));
  const bark=color("#716250",.94);
  const laundry=["#d1d0bc","#8dabb4","#b7766d","#bb9c57","#8c7d87","#568a82"].map(c=>color(c,.90,{side:T.DoubleSide}));
  const plastics=["#468991","#b35445","#bdaa66","#536c8e","#9d9d77"].map(c=>color(c,.77));

  function inst(group,geo,mat,p,s,r=0){
    const id=group.id+"/"+geo.id+"/"+mat.id;
    if(!sets.has(id))sets.set(id,{group,geo,mat,matrices:[]});
    stamp.position.copy(p);stamp.scale.copy(s);
    if(typeof r==="number")stamp.rotation.set(0,r,0);
    else stamp.quaternion.copy(r);
    stamp.updateMatrix();
    sets.get(id).matrices.push(stamp.matrix.clone());
  }
  function box(p,m,x,y,z,w,h,d,r=0){
    inst(p,cube,m,v(x,y,z),v(w,h,d),r);
  }
  function tube(p,m,x,y,z,r,h){
    inst(p,round,m,v(x,y,z),v(r,h,r));
  }
  function beam(p,m,a,b,w,d=w,geo=cube){
    const dir=b.clone().sub(a),len=dir.length();
    if(len<.00005)return;
    const q=new T.Quaternion().setFromUnitVectors(up,dir.divideScalar(len));
    inst(p,geo,m,a.clone().lerp(b,.5),v(w,len,d),q);
  }
  function mesh(p,g,m,shadows=true){
    const o=new T.Mesh(g,m);
    o.castShadow=shadows&&!map&&!m.transparent;
    o.receiveShadow=!map;
    p.add(o);
    return o;
  }
  function frame(p,x,z,a=0){
    const c=Math.cos(a),s=Math.sin(a);
    return {
      point:(u,y,n)=>v(x+c*u+s*n,y,z-s*u+c*n),
      box:(m,u,y,n,w,h,d)=>box(p,m,x+c*u+s*n,y,z-s*u+c*n,w,h,d,a),
      p,x,z,a
    };
  }
  function quad(p,m,a,b,c,d,uv=null){
    const name=p.id+"/"+m.id;
    if(!surfaces.has(name))surfaces.set(name,{p,m,xyz:[],uv:[]});
    const out=surfaces.get(name),pts=[a,b,c,d];
    for(const i of [0,1,2,0,2,3]){
      out.xyz.push(...pts[i].toArray());
      out.uv.push(...(uv?.[i]??[pts[i].x/3.2,pts[i].z/3.2]));
    }
  }
  function plane(p,m,pts,y,spacing=4){
    const vertices=pts.map(([x,z])=>new T.Vector2(x,-z));
    const faces=T.ShapeUtils.triangulateShape(vertices,[]);
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pts.flatMap(([x,z])=>[x,y,z]),3));
    g.setAttribute("uv",new T.Float32BufferAttribute(pts.flatMap(([x,z])=>[x/spacing,z/spacing]),2));
    g.setIndex(faces.flatMap(tri=>{
      const [a,b,c]=tri.map(i=>vertices[i]);
      const n=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
      return n>0?tri:[tri[0],tri[2],tri[1]];
    }));
    g.computeVertexNormals();
    return mesh(p,g,m,false);
  }
  function sign(f,x,y,z,w,h,lines,{paper="#e0dacb",ink="#514942",size=1}={}){
    const g=new T.PlaneGeometry(1,1);
    const t=texture(416,Math.round(clamp(416*h/w,96,400)),(c,w1,h1)=>{
      c.fillStyle=paper;
      c.fillRect(0,0,w1,h1);
      c.fillStyle=ink;c.textAlign="center";c.textBaseline="middle";
      for(const [i,str] of lines.entries()){
        c.font="700 "+(size*(lines.length>1?.47:.56)*h1/lines.length)+"px PingFang TC, Arial, sans-serif";
        c.fillText(str,w1/2,h1*(i+.50)/lines.length,w1*.94);
      }
      scratch(c,w1,h1,900);
    });
    inst(f.p,g,color("#f9f3e5",.94,{map:t}),f.point(x,y,z),v(w,h,1),f.a);
  }

  const bridge={
    north:[-13.0,-3.42],
    south:[-9.47,10.86],
    deckWidth:4.04,
    towerHeight:8.57
  };
  const bridgeDelta=v(bridge.south[0]-bridge.north[0],0,bridge.south[1]-bridge.north[1]);
  const chord=bridgeDelta.length(), turn=Math.atan2(bridgeDelta.x,bridgeDelta.z);
  const bridgeX=(bridge.north[0]+bridge.south[0])/2, bridgeZ=(bridge.north[1]+bridge.south[1])/2;
  const sb=frame(spanGroup,bridgeX,bridgeZ,turn);
  const deckY=s=>3.38+.53*Math.sin(Math.PI*clamp(s/chord+.5,0,1));

  function railPattern(p,x0,y0,z0,x1,y1,z1,{height=1.08,modules=0,outer=steel,hold=trim,posts=white,detailed=true}={}){
    const a=v(x0,y0,z0),b=v(x1,y1,z1),dist=a.distanceTo(b);
    const n=modules||Math.ceil(dist/1.30);
    const xy=(t,h)=>a.clone().lerp(b,t).add(v(0,h,0));
    for(const [h,w,m] of [[.064,.063,outer],[height-.117,.048,outer],[height,.049,hold]]){
      beam(p,m,xy(0,h),xy(1,h),w,w);
    }
    for(let i=0;i<=n;i++){
      const t=i/n;
      beam(p,posts,xy(t,.041),xy(t,height+.019),.068,.066);
    }
    if(map||!detailed)return;
    const keys=[
      [[0,.31],[.21,.31],[.21,.76],[.45,.76],[.45,.91],[.67,.91],[.67,.53],[.90,.53],[.90,.31],[1,.31]],
      [[0,.62],[.102,.62],[.102,.43],[.34,.43],[.34,.197],[.568,.197],[.568,.359],[.75,.359],[.75,.74],[.91,.74],[.91,.83],[1,.83]]
    ];
    for(let i=0;i<n;i++){
      for(const line of keys){
        for(let k=0;k<line.length-1;k++){
          const [u,h]=line[k],[w,y]=line[k+1];
          beam(p,outer,xy((i+u)/n,h*(height-.10)+.043),xy((i+w)/n,y*(height-.10)+.043),.023,.031);
        }
      }
    }
  }
  function pierFender(p,f,x,y,z,scale=1){
    const q=f.point(x,y,z);
    const tire=new T.TorusGeometry(.38*scale,.117*scale,map?5:8,map?8:18);
    inst(p,tire,bumper,q,v(1,1,1),f.a);
    for(const s of [-1,1])f.box(rusty,x+s*.43*scale,y,z+.016,.078,1.02*scale,.109);
  }

  function mainBridge(){
    const link=new T.TorusGeometry(.44,.075,5,12);
    const xAxis=v(1,0,0);
    const polar=(from,to,t,sag)=>{
      const p=from.clone().lerp(to,t);
      p.y-=sag*4*t*(1-t);
      return p;
    };
    function suspension(a,b,thickness=.039){
      const length=a.distanceTo(b);
      const segments=map?7:Math.ceil(length/.125);
      for(let i=0;i<segments;i++){
        const u=polar(a,b,i/segments,.085),w=polar(a,b,(i+1)/segments,.085);
        if(map){
          beam(spanGroup,chain,u,w,thickness,thickness,round);
          continue;
        }
        const d=w.clone().sub(u).normalize(),rot=new T.Quaternion().setFromUnitVectors(xAxis,d);
        rot.multiply(new T.Quaternion().setFromAxisAngle(xAxis,Math.PI/2*(i%2)));
        inst(spanGroup,link,chain,u.lerp(w,.5),v(length/segments*1.17,.092,.095),rot);
      }
    }
    const panels=map?13:28;
    for(const i of range(panels)){
      const u=-chord/2+chord*i/panels,w=u+chord/panels;
      const y=deckY(u),z=deckY(w),middle=(u+w)/2;
      const p=sb.point(0,(y+z)/2,middle);
      const rot=new T.Quaternion().setFromEuler(new T.Euler(-Math.atan2(z-y,w-u),turn,0,"YXZ"));
      inst(spanGroup,cube,i%7===0?agedWood:paleWood,p,v(bridge.deckWidth,.106,chord/panels+.016),rot);
      for(const s of [-1,1]){
        beam(spanGroup,steel,sb.point(s*1.99,y-.154,u),sb.point(s*1.99,z-.154,w),.172,.189);
        if(!map)beam(spanGroup,blueEdge,sb.point(s*1.99,y-.239,u),sb.point(s*1.99,z-.239,w),.035,.104);
      }
      beam(spanGroup,blueEdge,sb.point(-1.94,p.y-.32,middle),sb.point(1.94,p.y-.32,middle),.105,.099);
    }
    const spanRailing=map?10:14;
    for(const side of [-1,1]){
      for(let i=0;i<spanRailing;i++){
        const a=-chord/2+chord*i/spanRailing,b=-chord/2+chord*(i+1)/spanRailing;
        const p0=sb.point(side*1.96,deckY(a)+.052,a),p1=sb.point(side*1.96,deckY(b)+.052,b);
        railPattern(spanGroup,...p0.toArray(),...p1.toArray(),{height:.99,modules:1,outer:lightBlue,posts:trim});
      }
    }
    for(const s of [-1,1]){
      const n=s*chord/2,d=bridge.towerHeight, f=frame(pierGroup,bridgeX,bridgeZ,turn);
      f.box(lowConcrete,0,-.319,n,7.09,.574,4.86);
      f.box(wet,0,.302,n,6.66,.74,4.73);
      f.box(pier,0,.94,n,6.55,.63,4.57);
      f.box(pier,0,2.16,n,4.64,1.98,2.53);
      f.box(pier,0,3.19,n,4.87,.42,2.47);
      f.box(white,0,3.398,n,4.77,.086,2.39);
      f.box(lightBlue,0,d-.42,n,4.17,.389,.284);
      f.box(steel,0,d-.612,n,4.18,.054,.311);
      f.box(cutStone,0,-.14,n-s*2.20,6.38,.81,.31);
      for(const side of [-1,1]){
        f.box(steel,side*1.89,(3.41+d)/2,n,.316,d-3.41,.311);
        f.box(lightBlue,side*1.89,d,n,.716,.17,.715);
        f.box(steel,side*1.89,d+.105,n,.444,.073,.429);
        f.box(blueEdge,side*1.89,3.503,n,.572,.277,.594);
        f.box(trim,side*1.89,3.668,n,.346,.085,.356);
        f.box(paintedGray,side*1.878,5.98,n-.151*s,.410,.471,.379);
        f.box(chain,side*1.918,5.87,n-.392*s,.311,.217,.176);
        f.box(dark,side*1.967,6.54,n-.18*s,.113,.30,.123);
        for(const off of [-.20,.0,.20]){
          f.box(brass,side*1.89+off,3.576,n+.199,.039,.039,.046);
        }
        for(let i=0;i<3;i++){
          const high=[7.49,6.84,6.30][i], join=[-1.47,.48,2.04][i];
          suspension(sb.point(side*(1.89+i*.023),high,n),sb.point(side*1.97,deckY(s*join)+.245,s*join));
        }
      }
      for(const x of [-2.33,-1.20,.02,1.25,2.48]){
        pierFender(pierGroup,f,x,.514,n-s*2.313,1.08);
        if(!map){
          const sc=seeded(Math.round(x*791+11*s));
          for(let i=0;i<19;i++){
            const t=.73+sc()*.39;
            inst(pierGroup,flatRock,i%3===0?moss:cutStone,
              f.point(x+(sc()-.5)*.97,t-.53,n-s*(2.32+sc()*.19)),v(.047+sc()*.075,.041+sc()*.05,.052),turn);
          }
        }
      }
      f.box(rusty,0,.97,n-s*2.39,6.55,.107,.088);
      f.box(rusty,-3.28,.741,n, .085,.78,4.49);
      f.box(rusty,3.28,.741,n,.085,.78,4.49);
      if(!map){
        const edge=f.point(-3.29,0,n), side=frame(pierGroup,edge.x,edge.z,turn-Math.PI/2);
        for(const x of [-1.29,-.04,1.27]){
          pierFender(pierGroup,side,x,.62,.043,.97);
          side.box(wet,x,.062,.077,1.07,.17,.155);
        }
        const p=f.point(2.45,2.026,n), sf=frame(pierGroup,p.x,p.z,turn+Math.PI/2);
        sign(sf,0,2.15,.047,1.38,.39,["當吊橋開合時","船隻嚴禁通過"],{paper:"#c8bbae",ink:"#994632"});
      }
    }
    if(!map){
      const p=sb.point(-2.002,3.0,0);
      const rail=frame(spanGroup,p.x,p.z,turn-Math.PI/2);
      rail.box(paintedGray,0,4.505,0,1.88,.482,.048);
      sign(rail,0,4.505,.033,1.81,.444,["小心橫過橋面","MIND THE BRIDGE DECK"],{paper:"#cbbbae",ink:"#a14f42"});
      const f=frame(spanGroup,bridgeX,bridgeZ,turn);
      f.box(chain,0,3.861,0,4.05,.022,.071);
    }
  }
  mainBridge();

  function surfacedPath(group,points,width,topMaterial,sideMaterial=null){
    for(let i=0;i<points.length-1;i++){
      const a=points[i],b=points[i+1],c0=points[Math.max(i-1,0)],d0=points[Math.min(i+2,points.length-1)];
      const n0=v(a[2]-b[2]+c0[2]-a[2],0,b[0]-c0[0]).normalize();
      const n1=v(a[2]-d0[2],0,d0[0]-a[0]).normalize();
      const l=v(...a).addScaledVector(n0,-width/2),r=v(...a).addScaledVector(n0,width/2);
      const ll=v(...b).addScaledVector(n1,-width/2),rr=v(...b).addScaledVector(n1,width/2);
      quad(group,topMaterial,l,r,rr,ll);
      if(sideMaterial){
        quad(group,sideMaterial,l.clone().add(v(0,-.26,0)),l,ll,ll.clone().add(v(0,-.26,0)),[[0,0],[0,1],[2,1],[2,0]]);
        quad(group,sideMaterial,r, r.clone().add(v(0,-.26,0)),rr.clone().add(v(0,-.26,0)),rr,[[0,1],[0,0],[2,0],[2,1]]);
      }
    }
  }
  function landingWalks(){
    const north=[[-.64,2.89,-13.49],[-3.31,2.91,-10.38],[-13.58,3.04,-7.65],[-13.0,3.37,-3.42]];
    const south=[[-.49,2.86,14.70],[-6.02,2.92,17.02],[-8.02,3.08,15.81],[-9.47,3.38,10.86]];
    for(const path of [north,south]){
      surfacedPath(landing,path,3.12,paving,lowConcrete);
      for(let i=0;i<path.length-1;i++){
        const a=path[i],b=path[i+1],perp=v(a[2]-b[2],0,b[0]-a[0]).normalize();
        for(const dir of [-1,1]){
          const x=v(...a).addScaledVector(perp,1.515*dir);
          const z=v(...b).addScaledVector(perp,1.515*dir);
          const count=map?2:Math.ceil(x.distanceTo(z)/1.42);
          railPattern(landing,...x.toArray(),...z.toArray(),{height:.89,modules:count,outer:lightBlue,posts:cutStone});
          for(let j=0;j<count;j++){
            const p=x.clone().lerp(z,j/count);
            box(landing,paintedGray,p.x,p.y+.45,p.z,.153,.96,.159);
          }
        }
      }
    }
  }
  landingWalks();

  function shoreZ(chain,x){
    for(let i=1;i<chain.length;i++){
      const [a,z]=chain[i-1],[b,next]=chain[i];
      if(x<=b)return lerp(z,next,clamp((x-a)/(b-a),0,1));
    }
    return chain.at(-1)[1];
  }
  function eastBank(x,z){
    const p=data.eastIsland;
    let inside=false,shortest=Infinity;
    for(let i=0;i<p.length;i++){
      const [a,b]=p[i],[c,d]=p[(i+1)%p.length];
      if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inside=!inside;
      const dx=c-a,dz=d-b,u=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz),0,1);
      shortest=Math.min(shortest,Math.hypot(x-a-u*dx,z-b-u*dz));
    }
    return inside?shortest:-shortest;
  }
  function bankDistance(x,z){
    return Math.max(shoreZ(data.northBank,x)-z,z-shoreZ(data.southBank,x),eastBank(x,z));
  }
  function elevation(x,z){
    const gr=data.terrain;
    const i=clamp((x-gr.x)/gr.step,0,gr.columns-1.001),j=clamp((z-gr.z)/gr.step,0,gr.rows-1.001);
    const a=Math.floor(i),b=Math.floor(j);
    const y=(c,d)=>gr.y[d*gr.columns+c];
    return lerp(lerp(y(a,b),y(a+1,b),i-a),lerp(y(a,b+1),y(a+1,b+1),i-a),j-b);
  }
  const smooth=T.MathUtils.smoothstep;
  function landY(x,z,d=bankDistance(x,z)){
    const tidalWidth=10+.7*Math.sin(x*.21)+12*smooth(-x,23,83);
    const surfaceNoise=(Math.sin(x*.93)*Math.cos(z*.61)+Math.sin(x*.14+z*.082))*.058;
    if(d<0){
      const slope=smooth(d,-tidalWidth,1.42)*.95+smooth(d,-tidalWidth*.64,.77)*.97;
      return channelBed+slope+surfaceNoise;
    }
    const plateau=2.67+.04*Math.sin(.063*x);
    const edge=smooth(d,0,3.8);
    const townY=lerp(.93,plateau,edge);
    const nearVillage=z>-80&&z<55&&x>-104&&x<132;
    const weight=smooth(d,nearVillage?29:16,nearVillage?66:43);
    const hill=Math.max(2.66,elevation(x,z));
    return lerp(townY,hill,weight)+surfaceNoise*(.05+weight);
  }
  const frontage=window.buildTaiOFrontage({
    T,map,data,timber,town,context,trails,nightLights,v,area,box,beam,tube,inst,
    frame,quad,plane,sign,surfacedPath,seeded,color,paint,round,treeLeaf,landY,
    roofPaint,wallPaint,wood,agedWood,paleWood,rusty,white,dark,black,trim,steel,blueEdge,pane,
    paneDark,greenPane,warm,under,bark,vine,plastics,laundry,stone,paving,wet,darkRed
  });
  const groundMap=texture(512,512,(c,w,h)=>{
    c.fillStyle="#b6b0a0";c.fillRect(0,0,w,h);
    for(let i=0;i<25500;i++){
      const x=random()*w,z=random()*h,s=random()**2*2.9;
      c.fillStyle=i%3===0?"#92947b73":i%4===0?"#e8dccd77":"#56594439";
      c.fillRect(x,z,s,s*.57);
    }
    for(let i=0;i<160;i++){
      const x=random()*w,z=random()*h,s=7+random()*36;
      const g=c.createRadialGradient(x,z,0,x,z,s);
      g.addColorStop(0,i%2?"#a4a38c6b":"#737b5e4d");g.addColorStop(1,"#98998700");
      c.fillStyle=g;c.fillRect(x-s,z-s,2*s,2*s);
    }
  });
  function terrainHorizon(){
    if(map)return;
    const gr=data.hills, pos=[],rgb=[],uv=[],indices=[];
    const forest=new T.Color("#506946"),scrub=new T.Color("#777c4e"),stone=new T.Color("#9d9472");
    const hazy=new T.Color("#708783");
    for(let j=0;j<gr.rows;j++)for(let i=0;i<gr.columns;i++){
      const x=gr.x+i*gr.step,z=gr.z+j*gr.step,k=j*gr.columns+i,alt=gr.y[k];
      const distance=Math.hypot(x*.85,z);
      const covered=Math.min(smooth(x,-138,-106),smooth(z,-156,-124),1-smooth(x,172,213),1-smooth(z,87,119));
      const mixed=forest.clone().lerp(scrub,.45+.21*Math.sin(x*.052+z*.073)*Math.sin(z*.047)
        +.17*Math.cos(x*.024-z*.016));
      mixed.lerp(stone,smooth(alt,78,183)*(.18+.21*(.5+.5*Math.sin(z*.08+x*.047))));
      mixed.lerp(hazy,.65*smooth(distance,162,910));
      const edge=1-smooth(distance,571,982);
      rgb.push(mixed.r,mixed.g,mixed.b,edge*(1-covered)*smooth(alt,.22,2.1));
      pos.push(x,alt-.37,z);uv.push(x/77,z/77);
      if(i&&j)indices.push(k,k-gr.columns,k-gr.columns-1,k,k-gr.columns-1,k-1);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("color",new T.Float32BufferAttribute(rgb,4));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(indices);
    g.computeVertexNormals();
    const hill=mesh(shore,g,color("#ffffff",1,{map:groundMap,vertexColors:true,transparent:true,depthWrite:false}),false);
    hill.name="tai_o_lantau_hills";
    hill.renderOrder=-7;
  }
  terrainHorizon();
  function tidalLand(){
    if(map)return;
    const points=[],uv=[],tones=[],indices=[];
    const x=-224,z=-187,step=2.8,cols=179,rows=134;
    const channel=new T.Color("#555843"),mud=new T.Color("#81785e"),wetEdge=new T.Color("#919182");
    const townland=new T.Color("#b7b29e"),grass=new T.Color("#637346"),forest=new T.Color("#48613e"),rock=new T.Color("#9a9279");
    for(let j=0;j<rows;j++){
      for(let i=0;i<cols;i++){
        const a=x+i*step,b=z+j*step,d=bankDistance(a,b),y=landY(a,b,d);
        points.push(a,y,b);uv.push(a/15,b/15);
        const variation=.5+.17*Math.sin(a*.31+b*.83)+.15*Math.sin(a*.07+b*.108);
        const tone=channel.clone().lerp(mud,smooth(d,-13,.25)).lerp(wetEdge,smooth(d,-2,1.0));
        tone.lerp(townland,smooth(d,.6,3.8));
        const green=grass.clone().lerp(forest,.13+.62*variation);
        green.lerp(rock,smooth(variation,.67,.87)*smooth(y,10,23)*.64);
        tone.lerp(green,smooth(d,9.0,33)*smooth(y,2.95,10.3));
        const border=Math.min(smooth(i,0,18),smooth(j,0,17),smooth(cols-1-i,0,20),smooth(rows-1-j,0,17));
        tones.push(tone.r,tone.g,tone.b,border);
        if(i&&j){
          const k=j*cols+i;
          indices.push(k,k-cols,k-cols-1,k,k-cols-1,k-1);
        }
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(points,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setAttribute("color",new T.Float32BufferAttribute(tones,4));
    g.setIndex(indices);
    g.computeVertexNormals();
    const terrain=mesh(shore,g,color("#ffffff",.93,{vertexColors:true,map:groundMap,transparent:true}),false);
    terrain.name="tai_o_continuous_shore";
    terrain.renderOrder=-5;
  }
  tidalLand();

  function seawall(group,path,width,height,cap){
    for(let i=0;i<path.length-1;i++){
      const [x,y,z]=path[i],[xx,yy,zz]=path[i+1];
      const m=v(x,y,z),n=v(xx,yy,zz);
      const perp=v(z-zz,0,xx-x).normalize();
      const a=m.clone().addScaledVector(perp,-width*.49),b=n.clone().addScaledVector(perp,-width*.49);
      const c=m.clone().addScaledVector(perp,width*.49),d=n.clone().addScaledVector(perp,width*.49);
      const l=m.distanceTo(n),bands=map?2:5;
      quad(group,cap,a,c,d,b);
      for(let k=0;k<bands;k++){
        const h0=height*k/bands,h1=height*(k+1)/bands,mat=k===0?cutStone:k>=bands-2?wet:lowConcrete;
        quad(group,mat,a.clone().add(v(0,-h0,0)),b.clone().add(v(0,-h0,0)),b.clone().add(v(0,-h1,0)),a.clone().add(v(0,-h1,0)),
          [[0,0],[l/2.5,0],[l/2.5,.47],[0,.47]]);
        quad(group,mat,d.clone().add(v(0,-h0,0)),c.clone().add(v(0,-h0,0)),c.clone().add(v(0,-h1,0)),d.clone().add(v(0,-h1,0)),
          [[0,0],[l/2.5,0],[l/2.5,.47],[0,.47]]);
      }
      beam(group,cap,a.clone().add(v(0,.04,0)),b.clone().add(v(0,.04,0)),.122,.14);
      for(let j=1;j<l/(map?2.7:1.12);j++){
        const p=a.clone().lerp(b,j*(map?2.7:1.12)/l);
        const q=c.clone().lerp(d,j*(map?2.7:1.12)/l);
        const near=z<0?q:p;
        if(!map){
          const rng=seeded(Math.round(x*13+z*131+j));
          for(let t=0;t<5;t++){
            const p=near.clone().add(v((rng()-.50)*1.21,-height*.875+rng()*.30,(rng()-.53)*1.14));
            inst(shore,flatRock,t===2?moss:t===3?cutStone:wet,p,v(.20+rng()*.36,.13+rng()*.18,.18+rng()*.40),rng()*6);
          }
        }
      }
    }
  }
  const marketQuay=[[-21.1,2.68,-14.9],[-15.8,2.69,-14.36],[-10.3,2.76,-14.40],[-5.42,2.76,-15.04],
    [.46,2.79,-17.12],[7.18,2.77,-18.49],[16.13,2.76,-20.05],[23.55,2.76,-22.19],[31.10,2.73,-24.22]];
  const wingQuay=[[-9.82,2.64,19.70],[-6.05,2.71,18.27],[.97,2.75,15.91],[6.11,2.76,14.50],
    [12.44,2.78,12.66],[20.55,2.66,12.12],[29.0,2.62,8.68]];
  seawall(shore,marketQuay,1.05,2.76,paving);
  seawall(shore,wingQuay,.98,2.68,stone);
  seawall(shore,[[83.26,2.61,-9.65],[90.20,2.62,-8.35],[99.41,2.64,-8.29],[104.8,2.60,-7.69]],.88,2.61,stone);
  surfacedPath(trails,marketQuay,2.9,paving,stone);
  surfacedPath(trails,wingQuay,2.25,paving,stone);
  function quayRails(points){
    for(let i=0;i<points.length-1;i++){
      const a=v(...points[i]),b=v(...points[i+1]),len=a.distanceTo(b);
      const out=v(a.z-b.z,0,b.x-a.x).normalize().multiplyScalar(a.z<0?.54:-.54);
      if(i===2||i===3)continue;
      const p=a.clone().add(out),q=b.clone().add(out);
      beam(trails,trim,p.clone().add(v(0,.96,0)),q.clone().add(v(0,.96,0)),.059,.058);
      beam(trails,agedWood,p.clone().add(v(0,.114,0)),q.clone().add(v(0,.114,0)),.070,.064);
      for(let j=0;j<Math.floor(len/(map?.97:.147));j++){
        const m=p.clone().lerp(q,j*(map?.97:.147)/len);
        beam(trails,j%7===0?white:trim,m.clone().add(v(0,.148,0)),m.clone().add(v(0,.965,0)),j%7===0?.072:.029,.047);
      }
    }
  }
  quayRails(marketQuay);
  quayRails(wingQuay);

  function gangway(x,z,angle,width,length,top,bottom,index){
    const f=frame(trails,x,z,angle);
    const end=map?4:Math.round(length/.236);
    for(let i=0;i<end;i++){
      const frac=i/(end-1),n=frac*length,y=lerp(top,bottom,frac);
      f.box(i%6===1?paleWood:agedWood,0,y,n,width,.083,length/end+.016);
    }
    for(const s of [-1,1]){
      beam(trails,agedWood,f.point(s*width*.42,top-.18,0),f.point(s*width*.42,bottom-.17,length),.09,.12);
      for(const n of [1,length*.52,length]){
        const y=lerp(top,bottom,n/length);
        beam(trails,index%3===0?stone:agedWood,f.point(s*width*.48,-1.52,n),f.point(s*width*.48,y+.02,n),.137,.15,round);
      }
      if(index%4===0){
        beam(trails,dark,f.point(s*width*.45,top+.82,0),f.point(s*width*.45,bottom+.81,length),.043,.046);
        for(const n of [0,length*.55,length]){
          const y=lerp(top,bottom,n/length);
          beam(trails,agedWood,f.point(s*width*.45,y,n),f.point(s*width*.45,y+.84,n),.061,.064);
        }
      }
    }
  }
  gangway(4.56,-18.21,.189,1.39,5.15,2.80,.86,0);
  gangway(-3.02,17.90,2.97,1.18,5.17,2.76,.91,4);
  gangway(-22.97,19.30,2.78,1.27,6.43,2.52,.92,5);
  gangway(28.15,9.07,2.94,1.18,4.41,2.55,.76,8);
  gangway(34.08,-23.0,.22,1.23,4.50,2.57,.70,3);
  gangway(57.0,-31.33,.35,1.31,4.81,2.53,.59,6);
  if(!map){
    for(const [i,[x,z]] of [[-89,2],[-76,9],[-54,8],[-38,2],[-25,.32],[40,-21.6],[67,-29.9],[78,-34.4]].entries()){
      const f=frame(trails,x,z,.10+i*.042);
      for(const side of [-1,1]){
        for(const n of [0,1.72,3.59]){
          const q=f.point(side*.45,0,n);
          beam(trails,agedWood,v(q.x,-1.4,q.z),v(q.x,1.66,q.z),.102,.119,round);
        }
      }
      f.box(paleWood,0,1.62,1.81,1.10,.082,3.76);
      for(let j=0;j<=17;j++)f.box(j%5===1?wood:paleWood,0,1.66,.06+j*.198,1.12,.036,.188);
      const q=f.point(.60,0,3.82);
      beam(trails,agedWood,v(q.x,-1.39,q.z),v(q.x,2.01,q.z),.114,.111,round);
    }
  }

  const leafGround=color("#667b50",.96);
  const canopy=[...vine,color("#80934c",.94),color("#a29e55",.93)];
  const reedsGeometry=new T.BufferGeometry();
  reedsGeometry.setAttribute("position",new T.Float32BufferAttribute([
    0,0,0,.078,.59,-.025,.154,1,.071,0,0,0,.043,.83,.04,-.127,.63,.24,
    0,0,0,-.046,.77,-.021,-.20,1.07,-.14,0,0,0,.12,.34,-.095,.295,.69,-.237
  ],3));
  reedsGeometry.computeVertexNormals();
  const grassBlade=color("#6f7948",.94,{side:T.DoubleSide});
  const seeds=seeded(92104);
  if(!map){
    // Low salt-tolerant plants at the water and taller scattered crowns
    // above the village. Positions are restricted to the surveyed land mesh.
    for(let i=0;i<1620;i++){
      const x=-126+seeds()*337,z=-133+seeds()*242,d=bankDistance(x,z),y=landY(x,z,d);
      if(d<1.7||(y<4.5&&d<8)||((x>-37&&x<122)&&z>-81&&z<65))continue;
      if(seeds()>.16+.69*smooth(y,4.6,31))continue;
      const cluster=.74+seeds()*.75;
      const radius=(.71+seeds()**2*2.54)*cluster;
      const tall=seeds()>.55;
      if(tall)beam(plants,bark,v(x,y-.06,z),v(x+.21,y+radius*1.42,z-.13),.074*radius,.079*radius,round);
      const parts=tall?5:3;
      for(let j=0;j<parts;j++){
        const a=j*2.40,offset=radius*(j?.55:0);
        const at=v(x+offset*Math.cos(a),y+radius*(tall?1.39:.59)+seeds()*.38,z+offset*Math.sin(a));
        inst(plants,treeLeaf,canopy[(i+j*2)%canopy.length],at,
          v(radius*(.55+seeds()*.31),radius*(.44+seeds()*.43),radius*(.65+seeds()*.27)),a);
      }
    }
    for(let i=0;i<560;i++){
      const x=-101+seeds()*249,z=seeds()<.5?shoreZ(data.northBank,x)+(seeds()-.64)*5.8:
        shoreZ(data.southBank,x)+(seeds()-.37)*5.8;
      const y=landY(x,z);
      if(y<-.31||y>2.5||(x>-26&&x<30))continue;
      const s=.22+seeds()*.60;
      inst(plants,reedsGeometry,grassBlade,v(x,y-.012,z),v(s,s,s),seeds()*TAU);
      if(i%8===0)inst(plants,flatRock,leafGround,v(x,y+.012,z),v(s*1.01,s*.26,s*.71),seeds()*TAU);
    }
  }
  function quayTree(x,z,y,h,index){
    const r=seeded(index*98+8712);
    beam(plants,bark,v(x,y-.21,z),v(x+.19,y+h*.81,z+.17),.127,.118,round);
    for(let i=0;i<13;i++){
      const a=i*2.399,q=h*(.11+r()*.278),target=v(x+Math.cos(a)*q,y+h*(.78+r()*.41),z+Math.sin(a)*q);
      if(i%3===0)beam(plants,bark,v(x,y+h*.55,z),target,.031,.030,round);
      const ft=h*(.18+r()*.11);
      inst(plants,treeLeaf,canopy[(index+i)%canopy.length],target,v(ft,ft*.73,ft*.91),a);
      if(!map){
        inst(plants,flatRock,canopy[(index+i+2)%canopy.length],target.clone().add(v(.15,.26,-.09)),v(ft*.63,ft*.81,ft*.76),a);
      }
    }
  }
  for(const [i,[x,z,h]] of [[-28,-17,2.37],[-24,-13,1.9],[17,-21.7,2.3],[27.4,-23.1,2.37],
    [36.4,-25.8,2.54],[40.7,-28,2.86],[49.1,-5.78,3.10],[53.5,-5.0,3.63],[56.12,-10.2,2.8],
    [57.9,-8.98,2.71],[62.87,-13.04,3.59],[69.7,-11.89,2.99],[77.9,-9.15,3.18],[85.45,-8.22,3.33],
    [96.07,-10.65,2.1],[-46,33,2.5],[-18.6,27.01,2.84],[-9.42,32.3,2.7],[84.7,11.3,3.7]].entries()){
    quayTree(x,z,Math.max(landY(x,z),i<15?2.23:2.57),h,i);
  }

  const boatPaint=[
    paint("#327b9b","paint",.55),paint("#5b8878","paint",.62),paint("#bd583d","paint",.59),
    paint("#ddd1a8","paint",.61),paint("#446979","paint",.56),paint("#50764e","paint",.66),
    paint("#cec2a3","paint",.68)
  ];
  const boatInner=color("#4a5550",.83);
  const deckPaint=paint("#ad9b76","wood",.75);
  const lifeRing=color("#e0985f",.68);
  const rope=color("#aea188",.88);
  const canvasBlue=color("#5f95a4",.74,{side:T.DoubleSide});
  const canvasOld=color("#688775",.82,{side:T.DoubleSide});
  const canvasRed=color("#b97152",.74,{side:T.DoubleSide});
  const ropeFloat=new T.TorusGeometry(.15,.043,map?5:7,map?10:18);
  const fenderMesh=new T.TorusGeometry(.132,.045,6,12);
  const buoyGeo=new T.SphereGeometry(1,8,5);
  const boats=[];
  function hullRecord(i,x,z,angle,w,len,hue,cruise=false){
    const l=area("tai_o_boat_"+i,harbour);
    const f=frame(l,x,z,angle);
    const rng=seeded(i*798+44),c=boatPaint[hue],gunwale=cruise?roofPaint.green:trim;
    const rise=cruise?.68:.37;
    const scale=cruise?.72:.49;
    // The transverse sections form the bow flare, hard chine and flat transom.
    const cross=[[-.51,.66,-.07],[-.36,.92,-.05],[-.13,1,-.023],[.18,.93,.024],
      [.32,.75,.096],[.43,.45,.172],[.51,.018,.236]];
    const rings=cross.map(([n,body,crown])=>{
      const r=(side,u,y)=>f.point(side*w*.5*body*u,y,n*len);
      return [
        r(-1,1,rise+crown),r(-1,.90,.073+crown*.46),r(-1,.50,-scale*.45+crown*.38),
        r(1,.50,-scale*.45+crown*.38),r(1,.9,.073+crown*.46),r(1,1,rise+crown)
      ];
    });
    for(let i=0;i<rings.length-1;i++){
      const a=rings[i],b=rings[i+1];
      for(let j=0;j<a.length-1;j++){
        const mat=j===0||j===a.length-2?c:j===1||j===a.length-3?dark:boatInner;
        quad(l,mat,b[j],a[j],a[j+1],b[j+1],[[i*.22,0],[0,0],[0,1],[i*.22,1]]);
      }
      const below=v(0,-.05,0);
      for(const side of [0,5]){
        beam(l,gunwale,a[side],b[side],cruise?.077:.049,cruise?.106:.069);
        if(!map)beam(l,hue===2?wood:boatPaint[3],a[side].clone().add(below),b[side].clone().add(below),.035,.020);
      }
      const left=a[0].clone().lerp(a[2],.88),right=a[5].clone().lerp(a[3],.88);
      const leftNext=b[0].clone().lerp(b[2],.88),rightNext=b[5].clone().lerp(b[3],.88);
      quad(l,deckPaint,left,leftNext,rightNext,right);
      if(i>2){
        const n=cross[i][0]*len;
        f.box(c,0,.153,n,w*cross[i][1]*.86,.10,len*.172);
      }
    }
    const a=rings[0];
    quad(l,c,a[0],a[5],a[3],a[2]);
    beam(l,gunwale,a[0],a[5],.086,.061);
    for(const n of [-.32,-.09,.16,.34]){
      const w1=w*(.86-Math.abs(n)*.52);
      f.box(cruise?agedWood:deckPaint,0,rise*.77,n*len,w1,.069,cruise?.37:.213);
      if(cruise){
        f.box(boatPaint[3],0,rise*.73+.20,n*len-.141,w1,.328,.064);
      }
    }
    const engine=f.point(0,-.02,-len*.60);
    f.box(dark,0,.53,-len*.527,cruise?.426:.355,cruise?.455:.376,cruise?.46:.33);
    f.box(boatPaint[4],.02,.58,-len*.546,cruise?.447:.370,.188,.271);
    beam(l,black,engine,f.point(0,.423,-len*.544),.141,.12);
    f.box(dark,0,-.04,-len*.602,.255,.098,.164);
    if(!map){
      for(let i=0;i<(cruise?7:4);i++){
        const zz=len*(rng()*.67-.33),side=i%2===0?1:-1;
        const p=f.point(side*w*.44,rise+.073,zz);
        if(i%2===0){
          inst(l,fenderMesh,bumper,p.clone().add(v(side*.106,-.10,0)),v(1,1,1),angle+Math.PI/2);
        }else{
          inst(l,buoyGeo,creamFloat,p,v(.079,.13,.086));
        }
        const end=f.point(side*w*.44,.21,zz+.28);
        beam(l,rope,p,end,.022,.025,round);
      }
      const ring=f.point(w*.23,rise*.77,len*.24);
      const q=new T.Quaternion().setFromEuler(new T.Euler(-Math.PI/2,0,0));
      inst(l,ropeFloat,lifeRing,ring,v(1,1,1),q);
      f.box(boatPaint[3],w*.17,rise*.75,len*.1,w*.33,.19,len*.123);
      const q1=f.point(-w*.24,rise*.68,.044);
      tube(l,plastics[(i+2)%plastics.length],q1.x,q1.y,q1.z,.091,.20);
    }
    if(cruise){
      const top=1.92+len*.031,spread=w*.516;
      for(const side of [-1,1]){
        for(const n of [-.382,-.087,.208,.35]){
          beam(l,darkRed,f.point(side*spread*.93,rise*.75,n*len),f.point(side*spread,top,n*len),.039,.052);
        }
        beam(l,trim,f.point(side*spread,rise+.30,-len*.369),f.point(side*spread,rise+.30,len*.314),.031,.065);
      }
      const covering=i%2===0?canvasOld:canvasBlue;
      for(const side of [-1,1]){
        const a=f.point(side*spread,top,-len*.386),b=f.point(side*spread,top,len*.354);
        const c=f.point(0,top+.111,len*.346),d=f.point(0,top+.110,-len*.382);
        quad(l,covering,a,b,c,d);
        beam(l,i%2===0?darkRed:trim,a,b,.041,.063);
      }
      if(!map){
        const width=w*.83;
        f.box(boatPaint[2],0,rise+.322,-len*.382,width,.065,.079);
        f.box(pane,0,top-.467,len*.301,width,.42,.016);
        for(const s of [-1,1])f.box(trim,s*width*.46,top-.451,len*.303,.038,.425,.022);
        f.box(warm,0,top-.084,len*.308,.18,.075,.084);
      }
    }else if(!map&&i%3===1){
      const n=-len*.14;
      quad(l,i%2===0?canvasOld:canvasBlue,f.point(-w*.40,rise,n-len*.19),f.point(-w*.40,rise+.09,n+len*.19),
        f.point(w*.40,rise-.046,n+len*.19),f.point(w*.40,rise+.037,n-len*.19));
      beam(l,rope,f.point(-w*.405,rise+.013,n-len*.157),f.point(w*.406,rise+.007,n+len*.173),.017,.017,round);
    }
    l.position.y=tide.calm;
    boats.push({group:l,x,z,ground:landY(x,z)+.227});
  }
  const creamFloat=color("#c7b98e");
  const boatLayout=[
    [-20.97,17.1,1.048,2.24,7.8,2,true], [4.26,-12.09,-.253,2.1,7.4,2,true],
    [11.71,-12.28,1.02,1.80,5.70,3], [-2.51,10.2,2.9,1.46,5.93,0],
    [1.4,10.35,2.94,1.41,5.9,4], [13.4,8.64,1.1,1.43,6.93,1],
    [25.31,6.1,1.3,1.47,5.46,0], [27.9,3.56,1.16,1.41,5.07,5],
    [35.5,1.21,2.67,1.50,5.88,0], [42.6,-3.45,2.89,1.48,5.09,1],
    [49.11,-10.3,2.72,1.62,6.44,0], [64.41,-17.16,1.78,1.37,5.38,0],
    [89.96,-21.65,-.24,1.34,5.41,6], [102.3,-13.5,-.35,1.21,4.61,3],
    [107.3,-13.88,2.71,1.29,5.21,4], [116.21,-14.28,2.84,1.4,5.07,2],
    [120.1,-15.07,3.06,1.63,5.83,2], [137.38,-16.77,2.8,1.53,5.29,0],
    [-88.5,8.3,1.34,1.23,4.71,1], [-75.6,11.14,1.32,1.37,4.88,0],
    [-62.4,11.29,1.21,1.54,5.03,3], [-42.4,5.89,1.52,1.27,5.00,5],
    [-56.29,17.9,1.07,1.66,6.02,1], [-46.77,15.52,1.10,1.49,5.41,2],
    [-34.62,12.42,1.67,1.23,4.56,3], [-30.18,4.46,.37,1.41,5.29,0],
    [-24.89,3.62,.83,1.60,5.64,1],[59.86,-26.49,.718,1.57,6.45,0],
    [74.53,-29.49,2.29,1.09,5.03,2],[86.79,-36.89,-.33,1.55,6.00,5],
    [110.56,-46.09,.2,1.74,6.11,0],[128.6,-27.18,-1.29,1.19,4.73,5]
  ];
  boatLayout.forEach((record,i)=>{
    if(!map||i<16||i%2===0)hullRecord(i,...record);
  });

  if(!map){
    const lamp=paint("#626b64","paint",.58);
    for(const [x,z,y,h] of [[-2.55,-13.66,2.9,3.41],[-13.19,-8.66,3.04,3.40],[-7.86,16.41,3.11,3.14],
      [5.84,-18.29,2.76,3.21],[13.2,13.06,2.70,3.53],[32.80,-26.9,2.69,3.78],[-3.12,-30.52,2.89,3.75]]){
      beam(trails,lamp,v(x,y,z),v(x+.033,y+h,z),.058,.062,round);
      beam(trails,lamp,v(x+.031,y+h-.022,z),v(x-.316,y+h+.14,z+.13),.048,.052,round);
      box(trails,lamp,x-.353,y+h+.123,z+.14,.283,.089,.149);
      box(nightLights,warm,x-.35,y+h+.081,z+.14,.255,.041,.114);
      const light=new T.PointLight(x>-5&&x<10?"#ffbd76":"#ffcf8c",19,7.8,1.87);
      light.position.set(x-.33,y+h-.19,z+.19);
      nightLights.add(light);
    }
    for(const [x,z,y,n] of [[-12.5,-13.42,4.69,4],[-19.03,-13.66,6.92,3],[6.07,-20.00,6.2,4],[11.05,-20.2,8.41,4],
      [-31.4,-.40,4.16,2],[11.98,12.72,4.2,2]]){
      const lt=new T.PointLight("#ffc686",n*2.15,6.13,1.82);
      lt.position.set(x,y,z);
      nightLights.add(lt);
    }
  }
  for(const {p,m,xyz,uv} of surfaces.values()){
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
    geometry.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    geometry.computeVertexNormals();
    mesh(p,geometry,m,p!==shore&&p!==trails);
  }
  for(const {group,geo,mat,matrices} of sets.values()){
    const node=new T.InstancedMesh(geo,mat,matrices.length);
    for(const [i,matrix] of matrices.entries())node.setMatrixAt(i,matrix);
    node.instanceMatrix.needsUpdate=true;
    node.computeBoundingBox();
    node.castShadow=!map&&!mat.transparent&&group!==nightLights;
    node.receiveShadow=!map;
    group.add(node);
  }
  const reflection=map?null:window.taiOReflectiveWater(T,river,tide.calm,654,480);
  root.userData.detailViews={
    overview:{target:[21,4,-9],theta:-.91,phi:.791,span:136,frameWidth:187,
      mobile:{target:[8,3.0,-4.50],theta:-.81,span:153,frameWidth:149}},
    bridge:{target:[-9.05,4.97,3.10],theta:-1.62,phi:1.323,distance:25.8,fieldOfView:59,far:1250,
      mobile:{target:[-9.45,4.60,3.72],theta:-1.586,phi:1.312,distance:29.6,fieldOfView:63}},
    mechanism:{target:[-11.64,5.38,-4.17],theta:1.087,phi:1.31,distance:12.8,fieldOfView:52,
      mobile:{target:[-11.73,5.5,-3.99],theta:1.05,distance:14.1,fieldOfView:58}},
    creek:{target:[-5.45,3.44,4.40],theta:-1.336,phi:1.584,distance:38.8,fieldOfView:55,far:1250,
      mobile:{target:[-5.6,3.56,4.1],theta:-1.331,distance:39.3,fieldOfView:64}},
    stilts:{target:[-54.89,2.99,6.76],theta:.60,phi:1.40,distance:17.3,fieldOfView:58,
      mobile:{target:[-54.35,3.15,6.8],theta:.54,distance:18.5,fieldOfView:65}},
    waterfront:{target:[40.20,3.10,-17.31],theta:-1.173,phi:1.525,distance:54.8,fieldOfView:58,far:1250,
      mobile:{target:[39.81,2.96,-16.78],theta:-1.182,phi:1.524,distance:54.4,fieldOfView:67}},
    market:{target:[-3.96,4.31,-25.9],theta:.219,phi:1.58,distance:12.50,fieldOfView:58,
      mobile:{target:[-4.02,4.3,-26.4],theta:.164,distance:13.50,fieldOfView:63}},
    lowtide:{target:[-63.17,1.64,6.06],theta:.526,phi:1.338,distance:17.1,fieldOfView:58,
      mobile:{target:[-62.17,1.68,6.08],theta:.531,phi:1.334,distance:18.6,fieldOfView:67}},
    aerial:{target:[19,1.5,-7],theta:-.119,phi:.24,span:211,frameWidth:289,
      mobile:{target:[15,1.5,-4],theta:-.233,phi:.21,span:232,frameWidth:255}},
    night:{target:[-10.4,4.3,4.24],theta:-1.354,phi:1.283,distance:31.05,fieldOfView:53,far:1250,
      lightScale:[.22,.13,.42],exposure:1.18,
      mobile:{theta:-1.41,phi:1.29,distance:33.8,fieldOfView:62}}
  };
  root.userData.survey={
    onWater:frontage.onWater,streetBuildings:frontage.streets,boats:boats.length,
    bridge:{north:bridge.north,south:bridge.south,centre:[bridgeX,bridgeZ],span:chord,deckWidth:bridge.deckWidth},
    highWater:tide.calm,lowWater:tide.low
  };
  root.userData.setPreviewView=view=>{
    const night=view==="night",waterline=view==="lowtide"?tide.low:tide.calm;
    nightLights.visible=!map&&night;
    if(reflection){
      reflection.setLevel(waterline,night);
      for(const {group,ground} of boats)group.position.y=Math.max(ground,waterline);
    }
  };
  root.userData.setPreviewView("map");
  return root;
};
