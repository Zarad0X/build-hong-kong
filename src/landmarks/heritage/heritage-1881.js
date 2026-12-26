// The 1881 Heritage compound as it stood in December 2026, in metres above the Grand Piazza (+3.25 mPD).
// +Z faces Salisbury Road. Plan positions are read off the landscape plan of planning application A/K1/260 (2020),
// laid over the Lands Department orthophoto; levels are the spot levels written on it.
window.buildHeritage1881=(detail="studio")=>{
  const T=window.THREE,map=detail==="map",root=new T.Group();
  const hk=makeHKFinishes(root,detail),connected=map||hk.atlas||detail==="district";
  root.userData.toLocal=hk.toLocal;
  const named=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  // The map draws the whole compound from one group, so that equal materials share a draw call.
  const compound=map&&named("heritage_1881_compound");
  const group=(name,parent)=>map?compound:named(name,parent);
  const streets=named("heritage_1881_streets"),fittings=named("heritage_1881_fittings"),lights=named("heritage_1881_lights");
  const v=(x,y,z)=>new T.Vector3(x,y,z),up=v(0,1,0),tau=Math.PI*2,lerp=T.MathUtils.lerp;
  const L={piazza:0,street:.9,canton:1.1,first:3.55,second:7.0,deck:11.3,hotel:11.65};
  const position={tower:[-27.4,74.3],drum:[-10.4,53.9],eastTree:[31,28.9],fountain:[9.6,75.8]};
  function random(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}

  // ---------- Geometry: instanced unit shapes and one mesh of faces for each material ----------
  const boxGeo=new T.BoxGeometry(1,1,1),drum=new T.CylinderGeometry(1,1,1,map?8:16),globe=new T.SphereGeometry(1,map?10:18,map?7:12);
  const lathe=(pts,n)=>new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),n);
  const baluster=lathe([[.9,0],[.9,.1],[.5,.14],[.62,.22],[1,.38],[.72,.56],[.42,.78],[.7,.86],[.9,.9],[.9,1]],map?4:8);
  const cone=new T.CylinderGeometry(1,.72,1,map?8:16);
  const faces=new Map(),sets=new Map(),obj=new T.Object3D();
  function inst(p,geo,m,at,scale,turn=0){
    const key=`${p.id}/${geo.id}/${m.id}`;
    if(!sets.has(key))sets.set(key,{p,geo,m,data:[]});
    obj.position.copy(at);obj.scale.copy(scale);
    if(typeof turn==="number")obj.rotation.set(0,turn,0);else obj.quaternion.copy(turn);
    obj.updateMatrix();sets.get(key).data.push(obj.matrix.clone());
  }
  const box=(p,q,x,y,z,w,h,d,a=0)=>{if(w>1e-4&&h>1e-4&&d>1e-4)inst(p,boxGeo,q===m.warm&&m.warms?m.warms[Math.abs(Math.round(x*3.1+z*1.7))%4]:q,v(x,y,z),v(w,h,d),a);};
  const cyl=(p,q,x,y,z,r,h)=>inst(p,drum,q===m.stoneTrim?m.curveTrim:q,v(x,y,z),v(r,h,r));
  const sphere=(p,m,x,y,z,r,tall=r)=>inst(p,globe,m,v(x,y,z),v(r,tall,r));
  function beam(p,m,a,b,w,d=w,geo=boxGeo){
    const dir=b.clone().sub(a),l=dir.length();
    if(l>1e-4)inst(p,geo,m,a.clone().lerp(b,.5),v(w,l,d),new T.Quaternion().setFromUnitVectors(up,dir.divideScalar(l)));
  }
  // Corners run counter-clockwise as seen from outside.
  function face(p,m,q,uv,normals){
    const key=`${p.id}/${m.id}`;
    if(!faces.has(key))faces.set(key,{p,m,at:[],uv:[],n:[]});
    const f=faces.get(key),n=q[1].clone().sub(q[0]).cross(q[2].clone().sub(q[0]));
    if(n.lengthSq()<1e-12&&q[3])n.copy(q[2]).sub(q[0]).cross(q[3].clone().sub(q[0]));
    n.normalize();
    for(const i of q.length===3?[0,1,2]:[0,1,2,0,2,3]){
      const a=q[i],k=normals?.[i]??n;f.at.push(a.x,a.y,a.z);f.n.push(k.x,k.y,k.z);
      f.uv.push(...(uv?.[i]??(Math.abs(n.y)>.7?[a.x,a.z]:[Math.abs(n.x)>Math.abs(n.z)?a.z:a.x,a.y])));
    }
  }
  // u runs to the right as you face the wall from outside, d comes towards you.
  function frame(p,x,z,a=0){
    const c=Math.cos(a),s=Math.sin(a),at=(u,y,d)=>v(x+u*c+d*s,y,z-u*s+d*c);
    return {p,a,at,box:(m,u,y,d,w,h,k)=>box(p,m,x+u*c+d*s,y,z-u*s+d*c,w,h,k,a),
      cyl:(m,u,y,d,r,h)=>{const q=at(u,y,d);cyl(p,m,q.x,q.y,q.z,r,h);},
      quad:(m,q,uv)=>face(p,m,q.map(([u,y,d])=>at(u,y,d)),uv??q.map(([u,y])=>[u,y]))};
  }
  // A frame half way from a to b; walls that run west to east face south.
  const between=(p,[x,z],[a,b])=>Object.assign(frame(p,(x+a)/2,(z+b)/2,Math.atan2(z-b,a-x)),{w:Math.hypot(a-x,b-z)});
  const area=q=>q.reduce((s,[x,z],i)=>{const [a,b]=q[(i+1)%q.length];return s+x*b-a*z;},0);
  const outward=q=>area(q)<0?q:q.toReversed();
  function flat(p,m,points,y,{holes=[],down=false}={}){
    const all=[points,...holes].flat(),loops=[points,...holes].map(o=>o.map(([x,z])=>new T.Vector2(x,-z)));
    for(const tri of T.ShapeUtils.triangulateShape(loops[0],loops.slice(1))){
      const [a,b,c]=tri.map(i=>v(all[i][0],y,all[i][1])),wrong=b.clone().sub(a).cross(c.clone().sub(a)).y<0;
      face(p,m,wrong!==down?[a,c,b]:[a,b,c]);
    }
  }
  function wall(p,m,line,y0,y1,closed=false){
    let s=0;
    for(let i=0;i<line.length-(closed?0:1);i++){
      const [x,z]=line[i],[a,b]=line[(i+1)%line.length],l=Math.hypot(a-x,b-z);
      face(p,m,[v(x,y0,z),v(a,y0,b),v(a,y1,b),v(x,y1,z)],[[s,y0],[s+l,y0],[s+l,y1],[s,y1]]);s+=l;
    }
  }
  function solid(p,top,side,points,y0,y1,{holes=[],under=false}={}){
    flat(p,top,points,y1,{holes});if(under)flat(p,side,points,y0,{holes,down:true});
    wall(p,side,outward(points),y0,y1,true);
    for(const h of holes)wall(p,side,outward(h).toReversed(),y0,y1,true);
  }
  // The line moved `d` metres outwards, mitred at its corners.
  function offset(line,d,closed=false){
    const n=line.length,dir=i=>{const [x,z]=line[(i+n)%n],[a,b]=line[(i+1+n)%n],l=Math.hypot(a-x,b-z)||1;return [-(b-z)/l,(a-x)/l];};
    return line.map(([x,z],i)=>{
      const a=closed||i?dir(i-1):dir(0),b=closed||i<n-1?dir(i):dir(n-2),k=d/Math.max(.35,1+a[0]*b[0]+a[1]*b[1]);
      return [x+(a[0]+b[0])*k,z+(a[1]+b[1])*k];
    });
  }
  // A moulding drawn along a line: profile points are [out, height], from the bottom up.
  function sweep(p,m,line,profile,{closed=false,ends=false}={}){
    const rings=profile.map(([d,y])=>offset(line,d,closed).map(([x,z])=>v(x,y,z)));
    for(let k=1;k<rings.length;k++)for(let i=0;i<line.length-(closed?0:1);i++){
      const j=(i+1)%line.length;face(p,m,[rings[k-1][i],rings[k-1][j],rings[k][j],rings[k][i]]);
    }
    if(ends)for(const [i,s] of [[0,1],[line.length-1,0]]){
      const q=rings.map(r=>r[i]);
      for(let k=1;k<q.length-1;k++)face(p,m,s?[q[0],q[k+1],q[k]].reverse():[q[0],q[k+1],q[k]]);
    }
  }
  // A surface turned about a vertical axis, smooth around and creased along the profile.
  function turned(p,m,x,z,profile,{n=map?20:64,from=0,to=tau}={}){
    for(let k=1;k<profile.length;k++){
      const [r0,y0]=profile[k-1],[r1,y1]=profile[k],l=Math.hypot(r1-r0,y1-y0)||1,nr=(y1-y0)/l,ny=-(r1-r0)/l;
      for(let i=0;i<n;i++){
        const a=lerp(to,from,i/n),b=lerp(to,from,(i+1)/n),P=(r,y,t)=>v(x+r*Math.cos(t),y,z+r*Math.sin(t)),N=t=>v(nr*Math.cos(t),ny,nr*Math.sin(t));
        face(p,m,[P(r0,y0,a),P(r0,y0,b),P(r1,y1,b),P(r1,y1,a)],[[-a*r0,y0],[-b*r0,y0],[-b*r0,y1],[-a*r0,y1]],[N(a),N(b),N(b),N(a)]);
      }
    }
  }
  const rect=(x,z,a,b)=>[[x,z],[a,z],[a,b],[x,b]];
  const arc=(x,z,r,from,to,n=map?8:24)=>Array.from({length:n+1},(_,i)=>{const t=lerp(from,to,i/n);return [x+r*Math.cos(t),z+r*Math.sin(t)];});
  const circle=(x,z,r,n=map?20:56)=>arc(x,z,r,0,tau,n).slice(0,-1);
  // A wall bay with a round or segmental opening: reveal, archivolt, imposts and keystone.
  function archBay(f,m,trim,u,w,y0,y1,{open,spring,rise,d=0,thick=.4,ring=.2,key=.24,impost=true,sill=y0}){
    const n=map?8:24,a=open/2,q=(y,x)=>[u+x,y,d];
    if(w/2>a)for(const s of [-1,1]){
      const [l,r]=s<0?[-w/2,-a]:[a,w/2];
      f.quad(m,[q(y0,l),q(y0,r),q(y1,r),q(y1,l)]);
      const e=u+s*a;f.quad(m,s<0?[[e,sill,d],[e,sill,d-thick],[e,spring,d-thick],[e,spring,d]]:[[e,sill,d-thick],[e,sill,d],[e,spring,d],[e,spring,d-thick]]);
    }
    if(sill>y0)f.quad(m,[q(y0,-a),q(y0,a),q(sill,a),q(sill,-a)]);
    // An ellipse is close to the three-centred curve of the shop arches and exact for the round ones.
    const P=(t,k)=>[u-(a+k)*Math.cos(t),spring+(rise+k)*Math.sin(t)];
    for(let i=0;i<n;i++){
      const t=Math.PI*i/n,o=Math.PI*(i+1)/n,[x0,h0]=P(t,0),[x1,h1]=P(o,0),[a0,b0]=P(t,ring),[a1,b1]=P(o,ring);
      f.quad(m,[[x0,h0,d],[x1,h1,d],[x1,y1,d],[x0,y1,d]]);
      f.quad(m,[[x0,h0,d-thick],[x1,h1,d-thick],[x1,h1,d],[x0,h0,d]]);
      if(ring){
        f.quad(trim,[[x0,h0,d+.05],[x1,h1,d+.05],[a1,b1,d+.05],[a0,b0,d+.05]]);
        kit.mould?.(f,trim,P,t,o,ring,d);
      }
    }
    if(key){const h=ring+.16;f.box(trim,u,spring+rise+h/2-.04,d+.06,key,h,.18);if(!map)f.box(trim,u,spring+rise+h-.02,d+.08,key+.1,.08,.22);}
    if(impost)for(const s of [-1,1]){const g=Math.min(.3,w/2-a);if(g>.02){f.box(trim,u+s*(a+g/2-.03),spring-.05,d-thick/2+.05,g+.06,.1,thick+.1);if(!map)f.box(trim,u+s*(a+g/2-.02),spring-.14,d-thick/2+.03,g+.02,.07,thick+.05);}}
  }

  // ---------- Painted textures ----------
  function tex(w,h,paint,repeat=true){
    const c=document.createElement("canvas");c.width=w;c.height=h;paint(c.getContext("2d"),w,h);
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=map?2:8;
    if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping;return t;
  }
  const mat=(color,roughness=.85,o={})=>new T.MeshStandardMaterial({color,roughness,...o});
  // Flat ironwork is cut out of one pane: bars of a few centimetres cost thousands of triangles and shimmer from afar.
  function iron(color,wide,high,paint){
    const t=tex(map?64:Math.round(256*Math.max(1,wide)),map?64:256,(g,w,h)=>{g.scale(w/wide,h/high);g.translate(0,high);g.scale(1,-1);g.strokeStyle=g.fillStyle=color;paint(g);});
    t.repeat.set(1/wide,1/high);
    return mat("#ffffff",.6,{map:t,alphaTest:map?.16:.3,side:T.DoubleSide});
  }
  const line=(g,w,...q)=>{g.lineWidth=w;g.beginPath();q.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();};
  const ringAt=(g,w,x,y,r,s=r)=>{g.lineWidth=w;g.beginPath();g.ellipse(x,y,r,s,0,0,tau);g.stroke();};
  const m={
    white:mat("#f3f1ec"),band:mat("#f3f1ec"),trim:mat("#f8f6f2",.8),shade:mat("#d9d5cc"),
    granite:mat("#a59d93",.8),stone:mat("#bfb2aa"),ashlar:mat("#b8aa9c"),blocks:mat("#ccb6a4"),curve:mat("#bfb2aa",.85),curveTrim:mat("#c2b5a8",.85),stoneTrim:mat("#c2b5a8",.8),
    pink:mat("#7d675d",.32),steps:mat("#9a867e"),gold:mat("#b08d5c"),pave:mat("#c9bfb4",.85),deckPave:mat("#8f8378",.85),
    brick:mat("#8f6d5c"),brickIn:mat("#533328",.92),tile:mat("#a9705c",.85),flatRoof:mat("#b3977e",.95),
    wood:mat("#5f3c2b",.6),woodEdge:mat("#4b3022",.65),dark:mat("#2b2725",.5),void:mat("#4a4038",.95),ceiling:mat("#4d4138",.9,{emissive:"#4d4138",emissiveIntensity:.3}),
    green:mat("#25443a",.5,{metalness:.3}),black:mat("#1d1e1f",.45,{metalness:.3}),steel:mat("#8d8472",.45,{metalness:.15}),silver:mat("#cfcfcb",.42,{metalness:.1}),timeBall:mat("#b9b2a6",.5),dim:mat("#2a2d2e",.2,{metalness:.1}),
    glass:mat("#9fb9b4",.15,{transparent:true,opacity:map?.6:.34,depthWrite:false,side:T.DoubleSide,metalness:.2}),
    pane:mat("#302b27",.3,{metalness:.2}),
    opal:mat("#f7f3e8",.35,{emissive:"#fff3d6",emissiveIntensity:.35}),
    lawn:mat("#6f8a45",.95),soil:mat("#4d4238",.95),kerb:mat("#8e8a84"),walk:mat("#8c7768"),
    water:mat("#15332c",.1),foam:mat("#f6fafa",.6,{transparent:true,opacity:.72,depthWrite:false,side:T.DoubleSide}),
    frost:mat("#aab5b5",.4),leafCore:mat("#33421f",.98),golden:mat("#a1988a",.9),wet:mat("#7d766b",.5),coffer:mat("#b9ac9e",.9,{emissive:"#b9ac9e",emissiveIntensity:.16}),soffit2:mat("#c5b9ab",.9,{emissive:"#c5b9ab",emissiveIntensity:.2}),soffit:mat("#cfc3b6",.9,{emissive:"#cfc3b6",emissiveIntensity:.24}),linkGlass:mat("#93a59b",.12,{transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide,metalness:.2}),rail:mat("#625a4c",.55,{metalness:.1}),tread:mat("#77786f",.8),fore:mat("#8d8174",.8),sign:mat("#c9bda9",.6),bronze:mat("#7d6446",.45,{metalness:.3}),awning:mat("#6c1f2c",.85),tileWhite:mat("#8f6558",.88),tilePale:mat("#8f6356",.88),
    frostGlass:mat("#93aaa3",.3,{side:T.DoubleSide}),pave1:mat("#8d8078",.85),pave2:mat("#94877c",.85),
    pot:mat("#1b1b1c",.35,{metalness:.15}),leaf:mat("#7d9a3c",.95),
  };
  // Cast-iron panels: the dark green rail of the terraces (07.jpg, 77.jpg), the white rails of the two galleries
  // (65.jpg, 07.jpg) and the pierced panels under the pavilion windows (62.jpg).
  m.railGreen=iron("#25443a",.36,.95,g=>{
    line(g,.035,[0,.06],[.36,.06]);line(g,.03,[0,.2],[.36,.2]);line(g,.03,[0,.78],[.36,.78]);line(g,.05,[0,.92],[.36,.92]);
    for(const x of [.09,.27]){line(g,.026,[x,.06],[x,.92]);ringAt(g,.02,x,.5,.055,.2);}
    ringAt(g,.018,.18,.86,.05);ringAt(g,.018,.18,.13,.04);ringAt(g,.018,0,.86,.05);ringAt(g,.018,.36,.86,.05);
  });
  m.railWhite=iron("#efede8",.44,.92,g=>{
    line(g,.04,[0,.05],[.44,.05]);line(g,.05,[0,.89],[.44,.89]);
    for(const x of [.05,.16,.28,.39])line(g,.03,[x,.05],[x,.89]);
    g.fillRect(.17,.46,.1,.05);g.fillRect(.2,.36,.04,.26);line(g,.03,[.05,.7],[.39,.7]);ringAt(g,.02,.22,.78,.045);
  });
  m.railMotif=iron("#efede8",3.4,.92,g=>{
    line(g,.04,[0,.06],[3.4,.06]);line(g,.05,[0,.89],[3.4,.89]);
    for(let x=.06;x<3.4;x+=.112)if(Math.abs(x-1.7)>.32)line(g,.024,[x,.06],[x,.89]);
    g.strokeRect(1.36,.1,.68,.75);ringAt(g,.04,1.7,.47,.25);line(g,.035,[1.7,.1],[1.7,.85]);line(g,.035,[1.36,.47],[2.04,.47]);ringAt(g,.028,1.7,.47,.12);
  });
  m.pierced=iron("#f3f1ec",.34,.42,g=>{
    g.lineWidth=.07;g.strokeRect(0,0,.34,.42);line(g,.035,[0,0],[.34,.42]);line(g,.035,[.34,0],[0,.42]);ringAt(g,.04,.17,.21,.09);
  });
  m.bars=iron("#e8e6e1",.24,.95,g=>{line(g,.05,[0,.08],[.24,.08]);line(g,.06,[0,.92],[.24,.92]);line(g,.026,[.06,.08],[.06,.92]);line(g,.026,[.18,.08],[.18,.92]);});
  // Glass shopfronts in dark frames: the golden hoardings of 2023 and 2024 were gone in December 2026 (29.jpg).
  m.warm=mat("#8a6a42",.4,{emissive:"#c98b45",emissiveIntensity:.3});
  m.verge=mat("#57585a",.95,{transparent:true,depthWrite:false,side:T.DoubleSide,alphaMap:tex(4,64,(g,w,h)=>{const s=g.createLinearGradient(0,h,0,0);s.addColorStop(0,"#fff");s.addColorStop(.55,"#f4f4f4");s.addColorStop(1,"#000");g.fillStyle=s;g.fillRect(0,0,w,h);},false)});
  m.shopfront=mat("#4b453d",.25,{metalness:.1});

  // ---------- Pieces used all over the compound ----------
  // Stone balustrade with panelled pedestals; `posts` are the metres along the line where pedestals stand.
  function balustrade(p,a,b,y,{h=1.05,m0=m.stoneTrim,step=map?.9:.31}={}){
    const f=between(p,a,b),n=Math.max(1,Math.round(f.w/step));
    f.box(m0,0,y+.09,0,f.w,.18,.3);f.box(m0,0,y+h-.07,0,f.w,.14,.32);
    for(let i=0;i<n;i++)inst(p,baluster,m0,f.at((i+.5)/n*f.w-f.w/2,y+.18,0),v(map?.13:.085,h-.32,map?.13:.085));
  }
  function pedestal(p,m0,x,y,z,a=0,h=1.2,w=.62){
    box(p,m0,x,y+h/2,z,w,h,w,a);box(p,m0,x,y+.09,z,w+.12,.18,w+.12,a);box(p,m0,x,y+h-.02,z,w+.16,.12,w+.16,a);
    if(!map){const f=frame(p,x,z,a);for(const s of [-1,1])f.box(m.dark,0,y+h*.55,s*(w/2+.002),.2,.2,.01);}
  }
  function pane(p,m0,a,b,y,h,d=0){const f=between(p,a,b),w=f.w/2;f.quad(m0,[[-w,y,d],[w,y,d],[w,y+h,d],[-w,y+h,d]],[[0,0],[f.w,0],[f.w,h],[0,h]]);return f;}
  function ironRail(p,a,b,y,m0=m.railGreen,h=.95){
    const f=pane(p,m0,a,b,y,h);
    f.box(m0===m.railGreen?m.green:m.trim,0,y+h,0,f.w,.05,.08);return f;
  }
  function glassRail(p,line,y,h=1.05){
    for(let i=1;i<line.length;i++){
      const f=pane(p,m.glass,line[i-1],line[i],y+.06,h-.1);f.box(m.steel,0,y+h,0,f.w,.045,.045);
      if(!map)f.box(m.steel,-f.w/2,y+h/2,0,.04,h,.04);
    }
  }
  // Escalators: a sloping truss, a dark belt of steps and glass balustrades.
  function escalator(p,[x0,y0,z0],[x1,y1,z1]){
    const l=Math.hypot(x1-x0,z1-z0),f=frame(p,x0,z0,Math.atan2(x1-x0,z1-z0)),a=[f.at(0,y0,0),f.at(0,y1,l)];
    beam(p,m.silver,a[0].clone().add(v(0,-.3,0)),a[1].clone().add(v(0,-.3,0)),1.5,.5);
    beam(p,m.black,a[0].clone().add(v(0,.02,0)),a[1].clone().add(v(0,.02,0)),.98,.12);
    for(const s of [-1,1]){
      const q=[f.at(s*.6,y0+.05,-.6),f.at(s*.6,y1+.05,l+.5),f.at(s*.6,y1+.95,l+.5),f.at(s*.6,y0+.95,-.6)];face(p,m.glass,q);
      beam(p,m.black,q[3],q[2],.07,.09);beam(p,m.silver,q[0],q[1],.3,.16);
    }
    kit.belt?.(p,f,y0,y1,l);
  }
  // Lamp standard with a green lantern (07.jpg).
  function lampPost(p,x,y,z,h=3.6){
    k0(p,x,y,z);cyl(p,m.green,x,y+.9+h/2,z,.055,h);
    cyl(p,m.green,x,y+1.2,z,.1,.6);cyl(p,m.green,x,y+h+.92,z,.2,.05);cyl(p,m.opal,x,y+h+1.14,z,.14,.36);cyl(p,m.green,x,y+h+1.38,z,.2,.08);if(!map)sphere(p,m.green,x,y+h+1.5,z,.06);
    if(!connected){const l=new T.PointLight("#ffd39a",16,11,2);l.position.set(x,y+h+1.1,z+.3);lights.add(l);}
  }
  const k0=(p,x,y,z)=>pedestal(p,m.stoneTrim,x,y,z,0,.9,.66);
  function letters(p,text,w,h,at,color,turn=0,font="Georgia, serif"){
    const t=tex(1024,Math.round(1024*h/w),(g,W,H)=>{g.fillStyle=color;g.textAlign="center";g.textBaseline="middle";g.font=`400 ${H*.92}px ${font}`;g.letterSpacing=H*.07+"px";g.fillText(text,W/2,H*.54,W*.97);},false);
    const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
    o.position.copy(at);o.rotation.y=turn;p.add(o);
  }
  const kit={T,map,hk,connected,group,streets,fittings,lights,v,L,position,lerp,tau,m,mat,tex,random,root,
    inst,box,cyl,sphere,beam,face,frame,between,flat,wall,solid,offset,sweep,turned,rect,arc,circle,archBay,outward,
    balustrade,pedestal,pane,ironRail,glassRail,escalator,lampPost,letters,boxGeo,drum,globe,cone,baluster};
  kit.grove=window.HK_PROPS.grove({group:compound||named("heritage_1881_planting"),seed:"heritage-1881"},map?"map":undefined);
  // Hedges in the photographs lean to olive (24.jpg, 28.jpg).
  for(const q of ["shrubs","cover"]){const grow=kit.grove[q];kit.grove[q]=(p,o)=>grow(p,{tint:[1.12,.92,.78],...o});}
  if(!map)window.heritagePaints(kit);
  window.heritageHeadquarters(kit);
  window.heritageTerraces(kit);
  window.heritageSouth(kit);
  if(!map)window.heritageClose(kit);
  kit.grove.plant("heritage_1881");

  for(const {p,m:material,at,uv,n} of faces.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(at,3));g.setAttribute("normal",new T.Float32BufferAttribute(n,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    const o=new T.Mesh(g,material);o.castShadow=!map&&!material.transparent;o.receiveShadow=!map&&material!==m.tileWhite;p.add(o);
  }
  for(const {p,geo,m:material,data} of sets.values()){
    const o=new T.InstancedMesh(geo,material,data.length);data.forEach((a,i)=>o.setMatrixAt(i,a));
    o.instanceMatrix.needsUpdate=true;o.computeBoundingBox();o.castShadow=!map&&!material.transparent;o.receiveShadow=!map&&material!==m.rollWhite;p.add(o);
  }
  if(map)hk.glass("heritage",m.pane,.09,26,1.32);hk.glass("shops",m.glass,.3,19,1.1);
  kit.age?.();

  root.userData.detailViews={
    overview:{target:[-1,9,22],theta:.575,phi:1.08,span:112,frameWidth:152,mobile:{target:[-1,8,20],phi:.94,span:152}},
    piazza:{target:[0,8.4,25],theta:.03,phi:1.6,distance:62,fieldOfView:56,mobile:{target:[.9,9,28],distance:62,fieldOfView:63}},
    chart:{target:[9,.09,53.6],theta:.6,phi:.62,distance:21,fieldOfView:47},
    shops:{target:[13,2.8,39],theta:.62,phi:1.6,distance:14,fieldOfView:55},
    cascade:{target:[0,8.6,18],theta:.02,phi:1.42,distance:24,fieldOfView:55},
    banyan:{target:[-10.4,5.6,53.9],theta:.75,phi:1.5,distance:27,fieldOfView:50},
    headquarters:{target:[0,17.6,8],theta:-.23,phi:1.56,distance:43,fieldOfView:50,mobile:{target:[0,17,8],theta:-.3,distance:46,fieldOfView:64}},
    colonnade:{target:[3,13.9,7.4],theta:-1.2,phi:1.56,distance:16,fieldOfView:55},
    court:{target:[-1,14.6,-26],theta:.2,phi:1.2,distance:17,fieldOfView:61},
    terraces:{target:[4,7,30],theta:.6,phi:1.2,distance:46,fieldOfView:52,mobile:{theta:.57,phi:1.12,distance:52,fieldOfView:61}},
    tower:{target:[-27.4,15,74.3],theta:2.75,phi:1.53,distance:17,fieldOfView:48},
    fire:{target:[26,4.2,66],theta:-.95,phi:1.28,distance:36,fieldOfView:48,mobile:{distance:42,fieldOfView:57}},
    stable:{target:[-33,14.3,-36],theta:.25,phi:1.5,distance:15,fieldOfView:58},
    roof:{target:[-4,4,20.9],theta:.006,phi:.039,span:148,frameWidth:134,mobile:{theta:.004,span:153,frameWidth:97}},
    night:{target:[0,8,28],theta:.2,phi:1.54,distance:60.5,fieldOfView:58,mobile:{distance:64,fieldOfView:62}}
  };
  hk.finish();
  root.userData.setPreviewView=key=>{
    const dark=lights.visible=key==="night";
    hk.strength.value=dark?.14:1;
    m.opal.emissiveIntensity=dark?2.6:.35;for(const q of m.warms??[m.warm])q.emissiveIntensity=dark?1.1:.3;
    m.pane.emissive.setHex(dark&&!kit.rooms?0x99542a:0);if(kit.rooms)kit.rooms.night.value=dark?1:0;m.white.emissive.setHex(dark?0x3a2512:0);
  };
  root.userData.setPreviewView("overview");
  root.userData.heritageAudit={levels:L,position};
  return root;
};
