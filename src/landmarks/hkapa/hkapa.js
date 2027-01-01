// 香港演藝學院 · Hong Kong Academy for Performing Arts, 1 Gloucester Road.
//
// Metres. +X runs along Gloucester Road (bearing 91.8°), +Z to that road, −Z to the harbour, y = 0 is the street (4.0 mPD).
// Every wall is square to the axes or at 45° to them: the whole plan is laid on a grid of right-angled triangles.
// Outlines, heights and windows: official 3D model, read wall by wall (studio/landmarks/hkapa.md). Colours and what each
// opening is: photographs of 2015 to 2023.
//
// hkapa.js (materials, walls with openings, views), skin.js (tile, render, sheet, paving), blocks.js (the lists: outlines,
// heights, openings), wing.js (the three-cornered teaching wing with its frame, and the atrium), garden.js (drum, terrace,
// great stairs). close/: what one sees from the pavement and indoors.
window.HKAPA=window.HKAPA||{};
window.buildHkapa=detail=>{
  const P=window.makeLandmarkParts("hkapa",detail),{T,hk,root,far,mat}=P,S=window.HKAPA;
  const group=name=>{const g=new T.Group();g.name="hkapa_"+name;root.add(g);return g;};
  const G={theatre:group("theatre"),wing:group("wing"),annex:group("annex"),atrium:group("atrium"),garden:group("garden")};
  const m={
    concrete:mat("#b1aca2",.93,0),      // narrow upright tiles of 1985, in the sun #cdc4b5 (2015-12), overcast #cecabf (2019-03)
    plain:mat("#b1aca2",.93,0),         // the same tiles on low walls and indoors, without the joints at each floor (2022-11)
    under:mat("#918d85",.93,0),         // walls of the drive, in shade but lit by its lamps (2019-03: #7a7a70 to #8d8c84)
    fresh:mat("#c2bcb1",.93,0),         // strips below the copings, newly coated: 5 to 12 % paler (2022-12, 2019-03)
    coat:mat("#d0cdc5",.9,0),           // white-painted top floor behind the frame (2022-12)
    annex:mat("#b5b3ad",.9,0),          // painted render of the annex, paler and greyer (2022-11)
    white:mat("#d3d4d4",.6,.05),        // steel frame on the roof (2022-12: #d0d1d4)
    glass:mat("#1b2026",.2,.12),        // nearly black from outside (2015-12: #0e1115)
    pane:mat("#2c333b",.2,.12),         // windows of the annex (2021-04: #303134)
    bay:mat("#2a323c",.18,.12),         // folded glass corner of the annex (2022-11: #424e5c east, #85868c north)
    atrium:mat("#26364a",.16,.15),      // dark blue glass over the atrium
    curtain:mat("#86a79c",.2,.1),       // green-tinted glass of the amphitheatre (official model)
    frame:mat("#8f8f8a",.6,.05),
    louvre:mat("#57564f",.7,.1),black:mat("#2b2b2c",.6,0),mull:mat("#3b424d",.55,0),bars:mat("#22252b",.6,0),tan:mat("#a1957c",.95,0),terrace:mat("#63605c",.95,0),panel:mat("#b8ae9f",.8,0),seam:mat("#8d8274",.8,0),dark:mat("#2c2b29",.95,0),grid:mat("#aaa79f",.85,0),
    sky:mat("#26364a",.16,.15),         // the glazed part of the amphitheatre roof
    space:mat("#3d5365",.6,.1),slats:mat("#6b4840",.8,0,{emissive:"#5d3f36",emissiveIntensity:.32}),band:mat("#d2d0c8",.6,.05),
    sheet:mat("#b6ab97",.7,.1),strip:mat("#cbbfa8",.7,.1),pale:mat("#aeb8b8",.9,0),dull:mat("#625d52",.95,0),grey:mat("#8f8d86",.9,0),
    plant:mat("#a3a29b",.8,.1),pave:mat("#77746e",.95,0),step:mat("#cbc4b2",.9,0),slate:mat("#5a5855",.9,0),lattice:mat("#d5c4ae",.6,0),soil:mat("#48463a",1,0),posters:["#7d2b3e","#8a5232","#1d205c"].map(c=>mat(c,.8,0)),stripe:mat("#7f7b72",.9,0)
  };
  const L=S.levels,U=S.uprights,skin=S.skin;
  skin(hk,m.concrete,"tile",{levels:L.old,at:U.old});skin(hk,m.plain,"tile",{run:[1,1]});skin(hk,m.under,"tile");skin(hk,m.fresh,"tile",{levels:[],at:U.old});skin(hk,m.annex,"render",{levels:L.annex,at:U.annex,joint:.018,gap:"#67675f"});
  skin(hk,m.step,"riser",{pitch:.3,joint:.006,gap:"#57534a",run:[2,.25]});skin(hk,m.coat,"render",{});skin(hk,m.slats,"slats",{gap:"#0b0908"});skin(hk,m.pave,"pave",{joint:.008,pitch:.3});skin(hk,m.terrace,"slab",{joint:.012,pitch:1.25});skin(hk,m.pale,"stain",{run:[1,1]});skin(hk,m.dull,"stain",{run:[0,1]});skin(hk,m.tan,"pave",{joint:.01,pitch:.5});skin(hk,m.sheet,"seam",{pitch:.42,joint:.03,run:[0,1]});skin(hk,m.strip,"seam",{pitch:.42,joint:.03,run:[.7071,.7071]});
  skin(hk,m.band,"seam",{pitch:.3,joint:.03,run:[.7071,.7071],gap:"#b4b4ae"});skin(hk,m.white,"seam",{pitch:1.5,joint:.012,run:[1,0],gap:"#6d7072"});
  // Dark glass: what the panes give back was read on the photographs named in the note.
  const near=far?null:S.near?.(P,m),clad=window.HK_PROPS.cladding({hk,across:60,roofs:80,seed:"hkapa"});
  clad.glass(m.glass,{sky:"#25282a",town:"#0f1011",mirror:.3,pane:[4.8,2.95]});clad.glass(m.pane,{sky:"#434e5b",town:"#26282c",mirror:.45,pane:[1.1,2.4]});
  clad.glass(m.bay,{sky:"#767880",town:"#2f3842",mirror:.5,pane:[1.35,1.4],tilt:.35});clad.glass(m.atrium,{sky:"#43545f",town:"#1f2629",mirror:.4,pane:[2.2,2.2]});clad.glass(m.sky,{sky:"#4a555c",town:"#222a30",mirror:.5,pane:[1.5,1.5]});clad.glass(m.curtain,{sky:"#bcd3ca",town:"#86a79c",mirror:.25,pane:[1.45,2.8]});
  clad.metal(m.louvre,{sky:"#4f4d47",town:"#2c2b28",ribs:{pitch:95,width:50,depth:60,run:"across",behind:.15}});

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
  const depth={e:0,g:.2,l:.14,d:.5,t:.55,s:.55,o:.9,b:.1,n:.25};
  const openingsOn=(a,b,y0,y1)=>{const L=hyp(b[0]-a[0],b[1]-a[1]),r=[(b[0]-a[0])/L,(b[1]-a[1])/L],out=[];
    for(const w of lines){if(w.r[0]*r[0]+w.r[1]*r[1]<.999)continue;const dx=w.ax-a[0],dz=w.az-a[1];if(Math.abs(dx*r[1]-dz*r[0])>.3)continue;const s=dx*r[0]+dz*r[1];
      for(const[u0,u1,v0,v1,kind="g",lean]of w.list)if(s+u0>-.05&&s+u1<L+.05&&v1>y0&&v0<y1&&v0>=y0-.06&&v1<=y1+.06)out.push([Math.max(0,s+u0),Math.min(L,s+u1),Math.max(y0,v0),Math.min(y1,v1),kind,lean]);}
    return out;};
  const top=S.fresh.map(([ax,az,bx,bz,y])=>{const l=hyp(bx-ax,bz-az);return{ax,az,l,r:[(bx-ax)/l,(bz-az)/l],y};});
  const wall=K.wall=(g,k,a,b,y0,y1,own)=>{
    const L=hyp(b[0]-a[0],b[1]-a[1]);if(L<.02||y1-y0<.02)return;
    if(k===m.concrete)for(const w of top){const c=[(a[0]+b[0])/2-w.ax,(a[1]+b[1])/2-w.az],s=c[0]*w.r[0]+c[1]*w.r[1];
      if(w.y>y0+.05&&w.y<y1-.05&&s>0&&s<w.l&&Math.abs(c[0]*w.r[1]-c[1]*w.r[0])<.3&&Math.abs((b[0]-a[0])*w.r[1]-(b[1]-a[1])*w.r[0])<.3){wall(g,k,a,b,y0,w.y,own);wall(g,m.fresh,a,b,w.y,y1,own);return;}}
    const r=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-r[1],r[0]],at=(u,y,d=0)=>[a[0]+r[0]*u-n[0]*d,y,a[1]+r[1]*u-n[1]*d],cuts=own??openingsOn(a,b,y0,y1);
    const us=[...new Set([0,L,...cuts.flatMap(c=>[c[0],c[1]])])].sort((p,q)=>p-q);
    for(let i=1;i<us.length;i++){const[u0,u1]=[us[i-1],us[i]];if(u1-u0<.005)continue;let y=y0;
      for(const c of cuts.filter(c=>c[0]<u1-.002&&c[1]>u0+.002).sort((p,q)=>p[2]-q[2])){if(c[2]-y>.005)quad(g,k,at(u0,y),at(u1,y),at(u1,c[2]),at(u0,c[2]));y=Math.max(y,c[3]);}
      if(y1-y>.005)quad(g,k,at(u0,y),at(u1,y),at(u1,y1),at(u0,y1));}
    for(const[u0,u1,v0,v1,kind,lean]of cuts){
      const d=depth[kind]??.2,back=kind==="g"?m.pane:kind==="t"?m.glass:kind==="c"?m.bay:kind==="l"||kind==="s"?m.louvre:kind==="n"?m.grey:m.dark;
      if(kind==="e"){if(far)quad(g,m.dark,at(u0,v0,.3),at(u1,v0,.3),at(u1,v1,.3),at(u0,v1,.3));continue;}      // a way in: open close by
      quad(g,back,at(u0,v0,d),at(u1,v0,d),at(u1,v1,d),at(u0,v1,d));
      quad(g,k,at(u0,v0),at(u0,v0,d),at(u0,v1,d),at(u0,v1));quad(g,k,at(u1,v0,d),at(u1,v0),at(u1,v1),at(u1,v1,d));
      quad(g,k,at(u0,v0),at(u1,v0),at(u1,v0,d),at(u0,v0,d));quad(g,k,at(u0,v1,d),at(u1,v1,d),at(u1,v1),at(u0,v1));
      if(lean){                                                     // a concrete strut from corner to corner: "/" or "\"
        const w=u1-u0,h=v1-v0,dx=.85,dy=dx*h/w,f=lean==="/"?u=>u0+u:u=>u1-u,q=[[0,0],[dx,0],[w,h-dy],[w,h],[w-dx,h],[0,dy]].map(([u,v])=>[f(u),v0+v]),p=lean==="/"?q:q.reverse();
        for(let i=1;i<5;i++)put(g,k,at(...p[0]),at(...p[i]),at(...p[i+1]));
        p.forEach((s,i)=>{const e=p[(i+1)%6];if(hyp(e[0]-s[0],e[1]-s[1])>dx+.05)quad(g,k,at(...s),at(s[0],s[1],d),at(e[0],e[1],d),at(...e));});
      }
      if(!far&&(kind==="g"||kind==="t")){                           // frames: uprights every 1.1 m, a transom a metre up in the tall ones
        const c=Math.max(1,Math.round((u1-u0)/(kind==="t"?2.3:1.1))),q=d-.035,bar=(p,s,e,t)=>K.bar(g,m.black,at(p,s,q),at(e,t,q),.045,.07),up=u=>{const e=.025;K.beam(g,m.black,at(u,v0,q),at(u,v1,q),.05,.07);};
        for(let i=0;i<=c;i++)up(Math.min(u1-.025,Math.max(u0+.025,u0+(u1-u0)*i/c)));
        bar(u0,v0+.035,u1,v0+.035);bar(u0,v1-.035,u1,v1-.035);if(kind==="g"&&v1-v0>2.2)bar(u0,v0+1,u1,v0+1);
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

  S.blocks(K);S.wing(K);S.garden(K);near?.build(K);
  for(const[g,by]of bags)for(const[k,p]of by){const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.computeVertexNormals();const o=new T.Mesh(q,k);o.castShadow=o.receiveShadow=true;g.add(o);}
  near?.finish(K);
  return P.done(S.views);
};
