// 香港演藝學院 · Hong Kong Academy for Performing Arts, 1 Gloucester Road.
//
// Metres. +X runs along Gloucester Road (bearing 91.8°), +Z to that road, −Z to the harbour, y = 0 is the street (4.0 mPD).
// Every wall is square to the axes or at 45° to them: the whole plan is laid on a grid of right-angled triangles.
// Outlines, heights and windows: official 3D model, read wall by wall (studio/landmarks/hkapa.md). Colours and what each
// opening is: photographs of 2015 to 2023.
//
// hkapa.js (materials, walls with openings, views), blocks.js (the lists: outlines, heights, openings), wing.js (the
// three-cornered teaching wing with its frame, and the atrium), garden.js (drum, terrace, great stairs).
window.HKAPA=window.HKAPA||{};
window.buildHkapa=detail=>{
  const P=window.makeLandmarkParts("hkapa",detail),{T,hk,root,far,mat}=P,S=window.HKAPA;
  const group=name=>{const g=new T.Group();g.name="hkapa_"+name;root.add(g);return g;};
  const G={theatre:group("theatre"),wing:group("wing"),annex:group("annex"),atrium:group("atrium"),garden:group("garden")};
  const m={
    concrete:mat("#b5aea2",.93,0),      // board-marked concrete of 1985, in the sun #cdc4b5 (2015-12), overcast #cecabf (2019-03)
    annex:mat("#b6b4ad",.9,0),          // painted render of the annex, paler and greyer (2022-11)
    white:mat("#d3d4d4",.6,.05),        // steel frame on the roof (2022-12: #d0d1d4)
    glass:mat("#1b2026",.2,.12),        // nearly black from outside (2015-12: #0e1115)
    pane:mat("#2c333b",.2,.12),         // windows of the annex (2021-04: #303134)
    atrium:mat("#26364a",.16,.15),      // dark blue glass over the atrium
    curtain:mat("#4f6f68",.2,.1),       // green-tinted glass of the amphitheatre (official model)
    frame:mat("#8b918f",.5,.3),
    louvre:mat("#57564f",.7,.1),black:mat("#22252a",.5,.2),dark:mat("#1d1d1c",.95,0),grid:mat("#aaa79f",.85,0),
    space:mat("#4f7288",.5,.2),slats:mat("#5d3a33",.7,.05),band:mat("#d2d0c8",.6,.05),
    sheet:mat("#b6ab97",.7,.1),strip:mat("#cbbfa8",.7,.1),pale:mat("#aeb8b8",.9,0),dull:mat("#6d675d",.95,0),grey:mat("#8f8d86",.9,0),
    plant:mat("#a3a29b",.8,.1),pave:mat("#77746e",.95,0),step:mat("#a8a294",.9,0),lattice:mat("#c9bfae",.5,.15),soil:mat("#55603f",1,0),poster:mat("#4a5b6b",.8,0)
  };
  hk.glass("hkapa_glass",m.glass,.35,30,4.8);hk.glass("hkapa_curtain",m.curtain,.35,18,1.45);hk.glass("hkapa_pane",m.pane,.4,45,1.1);hk.glass("hkapa_atrium",m.atrium,.35,20,1.5);

  // Plain triangles are gathered by group and material: one mesh each.
  const bags=new Map(),put=(g,k,...p)=>{let by=bags.get(g);if(!by)bags.set(g,by=new Map());let a=by.get(k);if(!a)by.set(k,a=[]);for(const q of p)a.push(...q);};
  const K={...P,S,G,m,far,put};
  const quad=K.quad=(g,k,a,b,c,d)=>put(g,k,a,b,c,a,c,d);          // a b c d against the clock, seen from outside
  const hyp=Math.hypot;
  // A level or sloping sheet over an outline; `y` a height or a function of x and z.
  const turnOut=poly=>{let s=0;poly.forEach(([x,z],i)=>{const[u,w]=poly[(i+1)%poly.length];s+=x*w-z*u;});return s<0?poly:[...poly].reverse();};
  K.sheet=(g,k,poly,y,down=false,holes=[])=>{
    const Y=typeof y==="function"?y:()=>y,V=q=>new T.Vector2(q[0],q[1]),all=[...poly,...holes.flat()];
    for(const t of T.ShapeUtils.triangulateShape(poly.map(V),holes.map(h=>h.map(V)))){const q=t.map(i=>[all[i][0],Y(...all[i]),all[i][1]]),u=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);put(g,k,...(u<0!==down?q:[q[0],q[2],q[1]]));}
  };
  // The outline drawn in by d (or out, if d < 0).
  const inset=K.inset=(poly,d)=>{const p=turnOut(poly),n=p.length;return p.map((b,i)=>{const a=p[(i+n-1)%n],c=p[(i+1)%n],e=(p,q)=>{const l=hyp(q[0]-p[0],q[1]-p[1]);return[(q[0]-p[0])/l,(q[1]-p[1])/l];},[ax,az]=e(a,b),[cx,cz]=e(b,c),k=1+ax*cx+az*cz;
    return[b[0]+d*(az+cz)/k,b[1]-d*(ax+cx)/k];});};

  // Openings are listed by wall line, seen from outside: [x and z of the left end, of the right end, [[from, to, sill, head, kind], …]].
  // A wall takes those that lie on its own line, wherever it starts.
  const lines=S.openings.map(([ax,az,bx,bz,list])=>{const l=hyp(bx-ax,bz-az);return{ax,az,r:[(bx-ax)/l,(bz-az)/l],list};});
  const depth={g:.2,l:.14,d:.5,t:.55,s:.55,o:.9,b:.1,n:.25};
  const openingsOn=(a,b,y0,y1)=>{const L=hyp(b[0]-a[0],b[1]-a[1]),r=[(b[0]-a[0])/L,(b[1]-a[1])/L],out=[];
    for(const w of lines){if(w.r[0]*r[0]+w.r[1]*r[1]<.999)continue;const dx=w.ax-a[0],dz=w.az-a[1];if(Math.abs(dx*r[1]-dz*r[0])>.3)continue;const s=dx*r[0]+dz*r[1];
      for(const[u0,u1,v0,v1,kind="g",lean]of w.list)if(s+u0>-.05&&s+u1<L+.05&&v1>y0&&v0<y1&&v0>=y0-.06&&v1<=y1+.06)out.push([Math.max(0,s+u0),Math.min(L,s+u1),Math.max(y0,v0),Math.min(y1,v1),kind,lean]);}
    return out;};
  const wall=K.wall=(g,k,a,b,y0,y1,own)=>{
    const L=hyp(b[0]-a[0],b[1]-a[1]);if(L<.02||y1-y0<.02)return;
    const r=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-r[1],r[0]],at=(u,y,d=0)=>[a[0]+r[0]*u-n[0]*d,y,a[1]+r[1]*u-n[1]*d],cuts=own??openingsOn(a,b,y0,y1);
    const us=[...new Set([0,L,...cuts.flatMap(c=>[c[0],c[1]])])].sort((p,q)=>p-q);
    for(let i=1;i<us.length;i++){const[u0,u1]=[us[i-1],us[i]];if(u1-u0<.005)continue;let y=y0;
      for(const c of cuts.filter(c=>c[0]<u1-.002&&c[1]>u0+.002).sort((p,q)=>p[2]-q[2])){if(c[2]-y>.005)quad(g,k,at(u0,y),at(u1,y),at(u1,c[2]),at(u0,c[2]));y=Math.max(y,c[3]);}
      if(y1-y>.005)quad(g,k,at(u0,y),at(u1,y),at(u1,y1),at(u0,y1));}
    for(const[u0,u1,v0,v1,kind,lean]of cuts){
      const d=depth[kind]??.2,back=kind==="g"?m.pane:kind==="t"?m.glass:kind==="l"||kind==="s"?m.louvre:kind==="n"?m.grey:m.dark;
      quad(g,back,at(u0,v0,d),at(u1,v0,d),at(u1,v1,d),at(u0,v1,d));
      quad(g,k,at(u0,v0),at(u0,v0,d),at(u0,v1,d),at(u0,v1));quad(g,k,at(u1,v0,d),at(u1,v0),at(u1,v1),at(u1,v1,d));
      quad(g,k,at(u0,v0),at(u1,v0),at(u1,v0,d),at(u0,v0,d));quad(g,k,at(u0,v1,d),at(u1,v1,d),at(u1,v1),at(u0,v1));
      if(lean){                                                     // a concrete strut from corner to corner: "/" or "\"
        const w=u1-u0,h=v1-v0,dx=.85,dy=dx*h/w,f=lean==="/"?u=>u0+u:u=>u1-u,q=[[0,0],[dx,0],[w,h-dy],[w,h],[w-dx,h],[0,dy]].map(([u,v])=>[f(u),v0+v]),p=lean==="/"?q:q.reverse();
        for(let i=1;i<5;i++)put(g,k,at(...p[0]),at(...p[i]),at(...p[i+1]));
        p.forEach((s,i)=>{const e=p[(i+1)%6];if(hyp(e[0]-s[0],e[1]-s[1])>dx+.05)quad(g,k,at(...s),at(s[0],s[1],d),at(e[0],e[1],d),at(...e));});
      }
      if(!far&&kind==="g"){                                         // black frames: a mullion every 1.1 m, a transom in the tall ones
        const c=Math.max(1,Math.round((u1-u0)/1.1)),bar=(p,q,s,t)=>quad(g,m.black,at(p,s,d-.05),at(q,s,d-.05),at(q,t,d-.05),at(p,t,d-.05));
        for(let i=0;i<=c;i++){const u=u0+(u1-u0)*i/c;bar(Math.max(u0,u-.04),Math.min(u1,u+.04),v0,v1);}
        bar(u0,u1,v0,v0+.07);bar(u0,u1,v1-.07,v1);if(v1-v0>2.2)bar(u0,u1,v0+.8,v0+.87);
      }
    }
  };
  // A block: walls with their openings, and a roof `deck` behind a parapet of `rim` metres. `skip` names walls left open.
  K.block=(g,k,poly,y0,y1,{deck=y1-.4,roof=m.pale,rim=.25,skip=[],under}={})=>{
    const p=turnOut(poly),q=inset(p,rim);
    p.forEach((a,i)=>{const b=p[(i+1)%p.length];if(!skip.some(s=>hyp(s[0]-(a[0]+b[0])/2,s[1]-(a[1]+b[1])/2)<.6))wall(g,k,a,b,y0,y1);
      if(y1-deck>.05){const[c,d]=[q[i],q[(i+1)%p.length]];quad(g,k,[a[0],y1,a[1]],[b[0],y1,b[1]],[d[0],y1,d[1]],[c[0],y1,c[1]]);quad(g,k,[d[0],deck,d[1]],[c[0],deck,c[1]],[c[0],y1,c[1]],[d[0],y1,d[1]]);}});
    if(roof)K.sheet(g,roof,y1-deck>.05?q:p,deck);if(under)K.sheet(g,under,p,y0,true);
  };
  // A bar between two points, `w` across and `h` high, always upright.
  K.bar=(g,k,a,b,w,h)=>{const dx=b[0]-a[0],dz=b[2]-a[2],l=hyp(dx,dz);if(l<.01)return K.beam(g,k,a,b,w,w);const s=[-dz/l*w/2,dx/l*w/2],c=(p,i,j)=>[p[0]+s[0]*i,p[1]+j*h/2,p[2]+s[1]*i];
    quad(g,k,c(a,1,-1),c(b,1,-1),c(b,1,1),c(a,1,1));quad(g,k,c(b,-1,-1),c(a,-1,-1),c(a,-1,1),c(b,-1,1));quad(g,k,c(a,1,1),c(b,1,1),c(b,-1,1),c(a,-1,1));quad(g,k,c(a,-1,-1),c(b,-1,-1),c(b,1,-1),c(a,1,-1));
    quad(g,k,c(a,-1,-1),c(a,1,-1),c(a,1,1),c(a,-1,1));quad(g,k,c(b,1,-1),c(b,-1,-1),c(b,-1,1),c(b,1,1));};

  S.blocks(K);S.wing(K);S.garden(K);
  for(const[g,by]of bags)for(const[k,p]of by){const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.computeVertexNormals();const o=new T.Mesh(q,k);o.castShadow=o.receiveShadow=true;g.add(o);}
  return P.done(S.views);
};
