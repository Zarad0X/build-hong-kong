// 上環市政大廈 · Sheung Wan Municipal Services Building, 345 Queen's Road Central
//
// Metres; +Z faces Queen's Road Central, +X Morrison Street, -Z Bonham Strand, -X the Nan Dao building.
// All heights below are the real ones, 0 being the pavement of Bonham Strand. They and the plan come from
// ten dated photographs solved together as cameras on the OpenStreetMap outline (see the working note).
//
// The three streets stand at different heights (0, about 1.0 and about 2.7) but the map is flat. lift()
// keeps everything from the fourth ledge (15.85) upwards in one piece and stretches what is below it so that
// each front starts on its own pavement.
window.buildSheungWanComplex=detail=>{
  const T=window.THREE,map=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const id="sheung-wan-complex";
  const SPRING=15.85,lift=g=>y=>y>=SPRING?y-1:(y-g)*(SPRING-1)/(SPRING-g);
  const NE=lift(0),SE=lift(1),SW=lift(2.7),up=y=>y-1;

  // ---- Surfaces -------------------------------------------------------------------------------
  const std=(color,roughness=.8,metalness=0,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});
  // Eight panels of 1.14 m by four courses. Joints are dark; every panel has its own faint tone.
  const panels=hk.canvas(1024,512,(c,W,H)=>{
    const r=hk.rng(345),w=W/8,h=H/4;
    for(let j=0;j<4;j++)for(let i=0;i<8;i++){
      const k=236+Math.floor(r()*19);c.fillStyle=`rgb(${k},${k-1},${k-3})`;c.fillRect(i*w,j*h,w,h);
      const g=c.createLinearGradient(0,j*h,0,j*h+h);g.addColorStop(0,"rgba(86,74,56,.17)");g.addColorStop(.3,"rgba(86,74,56,.03)");g.addColorStop(1,"rgba(86,74,56,.07)");
      c.fillStyle=g;c.fillRect(i*w,j*h,w,h);
    }
    c.fillStyle="#756e63";for(let i=0;i<=8;i++)c.fillRect(i*w-1.6,0,3.2,H);for(let j=0;j<=4;j++)c.fillRect(0,j*h-1.8,W,3.6);
  });panels.wrapT=T.RepeatWrapping;
  // One pour of render from joint to joint: trowel marks and the thin dark joint at its foot.
  const render=hk.canvas(512,512,(c,W,H)=>{
    const r=hk.rng(1989);c.fillStyle="#f3f1ec";c.fillRect(0,0,W,H);
    for(let i=0;i<700;i++){const k=r();c.fillStyle=k<.5?"rgba(120,108,88,.018)":"rgba(255,255,255,.03)";c.beginPath();c.ellipse(r()*W,r()*H,8+r()*26,5+r()*16,r()*3,0,7);c.fill();}
    c.fillStyle="rgba(92,84,72,.75)";c.fillRect(0,H-3,W,3);
  });render.wrapT=T.RepeatWrapping;
  // Comb tiles 60 by 235 mm, set upright in stacked courses with a pale joint under every course.
  const ribs=hk.canvas(1024,1024,(c,W,H)=>{
    const r=hk.rng(63),n=32,m=8,w=W/n,h=H/m;
    for(let j=0;j<m;j++){const row=(r()-.5)*8;for(let i=0;i<n;i++){const k=214+row+(r()-.5)*17;c.fillStyle=`rgb(${k+3|0},${k-1|0},${k-5|0})`;c.fillRect(i*w,j*h,w,h);
      for(let q=1;q<4;q++){c.fillStyle="rgba(50,34,25,.13)";c.fillRect(i*w+q*w/4,j*h,1.6,h);}c.fillStyle="rgba(44,30,22,.42)";c.fillRect(i*w-1,j*h,2.6,h);}}
    for(let j=0;j<m;j++){c.fillStyle="rgba(222,248,255,.85)";c.fillRect(0,j*h,W,4);c.fillStyle="rgba(44,30,22,.3)";c.fillRect(0,j*h+4,W,2.4);}
  });ribs.wrapT=T.RepeatWrapping;ribs.repeat.set(1,1/1.88);
  const scale=(m,u,v)=>{m.userData.uv=[u,v];return m;};
  // Matt cladding of the escalators: brushed along, scuffed, a dark joint at each sheet.
  const brushed=hk.canvas(512,256,(c,W,H)=>{
    const r=hk.rng(88);c.fillStyle="#dcdcda";c.fillRect(0,0,W,H);
    for(let i=0;i<900;i++){const k=r();c.fillStyle=k<.5?"rgba(30,30,32,.05)":"rgba(255,255,255,.07)";c.fillRect(r()*W,r()*H,40+r()*190,1);}
    for(let i=0;i<46;i++){c.strokeStyle=r()<.4?"rgba(35,34,32,.18)":"rgba(255,255,255,.22)";c.lineWidth=.6+r();c.beginPath();const x=r()*W,y=r()*H;c.moveTo(x,y);c.lineTo(x+20+r()*70,y+(r()-.5)*26);c.stroke();}
    const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"rgba(255,255,255,.12)");g.addColorStop(1,"rgba(20,18,15,.2)");c.fillStyle=g;c.fillRect(0,0,W,H);
  });brushed.wrapT=T.RepeatWrapping;
  const M={
    plaster:scale(std("#f7eee0",.9,0,{map:render}),9,0),
    white:scale(std("#f9f5ec",.5,0,{map:panels}),9.12,4),
    beige:scale(std("#f6e7cb",.52,0,{map:panels}),9.12,4),
    trim:std("#d3cfc5",.62),
    lattice:std("#efece3",.86),
    reveal:std("#bab6ad",.86),
    panel:std("#aeacac",.8),
    inner:std("#857a69",.94),
    room:std("#8d816e",.92,0,{emissive:"#40362a",emissiveIntensity:.25}),
    soffit:std("#5b5347",.94,0,{emissive:"#5a4c3a",emissiveIntensity:.45}),
    dark:std("#36322c",.95),
    brown:scale(std("#b59c8c",.72,0,{map:ribs}),1.92,1),
    coping:std("#6e5c51",.75),
    glass:std("#1b2633",.22,.12),
    frame:std("#3d444c",.55,.3),
    louvre:std("#3f4448",.75),
    grille:std("#3a3f43",.6,.1),
    clad:std("#a3a2a0",.55,.15,{map:brushed}),
    signbox:std("#a5a5a3",.5,.2),
    steel:std("#b8b4ad",.36,.35),
    brass:std("#b08a4c",.34,.5),
    shelf:std("#6e5140",.85),umbrella:std("#8fb395",.8,0,{side:T.DoubleSide}),
    copper:std("#6d4f40",.55,.2),
    polish:std("#9da3a6",.16,.3),polishDark:std("#3b4043",.14,.35),
    grey:std("#8c959f",.9),
    greyDark:std("#5d605f",.92),
    doorSteel:std("#7d776f",.7,.15),
    lit:std("#d8c59c",.85,0,{emissive:"#a87a36",emissiveIntensity:.42}),
    kerb:std("#97928a",.92),
    pane:std("#1d2523",.08,.1,{transparent:true,opacity:.42,depthWrite:false}),
    rail:std("#d3d2ca",.6,.1),
    slab:std("#c9c7bf",.93),
    deck:std("#87857d",.96),
    plant:std("#bcbfbb",.7,.15),
    step:std("#8f8c85",.92),
    lamp:std("#fff3d8",.5,0,{emissive:"#ffe6b8",emissiveIntensity:.9}),
    leaf:std("#4c6b3c",.9),
    gate:std("#3f6b52",.6,.2),
    shutter:std("#a3a39c",.6,.2),
    awning:std("#2f6d53",.8),
    greenCloth:std("#617f72",.9,0,{side:T.DoubleSide}),redCloth:std("#a9574c",.9,0,{side:T.DoubleSide}),
    salmon:std("#c59c85",.85),
    red:std("#b5432e",.6),
    yellow:std("#d8b32c",.6),
    canopyGlass:std("#a9b5b4",.2,.1,{transparent:true,opacity:.55,depthWrite:false,side:T.DoubleSide}),
  };
  // The walls under the terraces: same tile, left out of the weathering, which would draw the shade of
  // the terrace over the lettering in wedges.
  for(const [k,m] of [["porch",M.beige],["porchWhite",M.white]])M[k]=scale(m.clone(),...m.userData.uv);
  for(const k of ["signbox","steel","clad","brass"])hk.satin(M[k],k==="clad"?.18:.3);hk.satin(M.polish,.7);hk.satin(M.polishDark,.45);
  hk.glass(id+"_glass",M.glass,.24,76,1.05);

  // ---- Geometry kit: everything is baked into one mesh per group and material -----------------
  const bags=new Map(),groups={};
  const group=n=>groups[n]??=(g=>{g.name=id+"_"+n;root.add(g);return g;})(new T.Group());
  const bag=(g,m)=>{const key=group(g);if(!bags.has(key))bags.set(key,new Map());const b=bags.get(key);if(!b.has(m))b.set(m,{p:[],n:[],t:[]});return b.get(m);};
  const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  // Four corners in order round the edge; `n` is one normal, or two for the a-d and b-c sides of a curve.
  function quad(g,m,a,b,c,d,n,uv=[[0,0],[1,0],[1,1],[0,1]]){
    const B=bag(g,m),two=Array.isArray(n[0]),na=two?n[0]:n,nb=two?n[1]:n;
    const P=[a,b,c,d],N=[na,nb,nb,na],face=cross(sub(b,a),sub(c,a)),order=dot(face,na)+dot(face,nb)>=0?[0,1,2,0,2,3]:[0,2,1,0,3,2];
    for(const i of d?order:order.slice(0,3)){B.p.push(...P[i]);B.n.push(...N[i]);B.t.push(...uv[i]);}
  }
  const metric=(m,u,v)=>{const s=m.userData.uv;return s?[u/s[0],v/(s[1]===4?6.4:s[1]||9)]:[u/4,v/4];};
  function box(g,m,x0,x1,y0,y1,z0,z1,skip=""){
    if(x0>x1)[x0,x1]=[x1,x0];if(z0>z1)[z0,z1]=[z1,z0];if(y1<=y0)return;
    const t=(a,b)=>metric(m,a,b);
    if(!skip.includes("e"))quad(g,m,[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0],[1,0,0],[t(z0,y0),t(z1,y0),t(z1,y1),t(z0,y1)]);
    if(!skip.includes("w"))quad(g,m,[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],[t(z0,y0),t(z1,y0),t(z1,y1),t(z0,y1)]);
    if(!skip.includes("s"))quad(g,m,[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],[t(x0,y0),t(x1,y0),t(x1,y1),t(x0,y1)]);
    if(!skip.includes("n"))quad(g,m,[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[0,0,-1],[t(x0,y0),t(x1,y0),t(x1,y1),t(x0,y1)]);
    if(!skip.includes("u"))quad(g,m,[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],[0,1,0],[t(x0,z0),t(x1,z0),t(x1,z1),t(x0,z1)]);
    if(!skip.includes("d"))quad(g,m,[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0],[t(x0,z0),t(x1,z0),t(x1,z1),t(x0,z1)]);
  }
  // Each side of the building in its own coordinates: u to the right as one stands before it, d outwards.
  const face={
    ne:{at:(u,y,d)=>[-u,y,-d],n:[0,0,-1],r:[-1,0,0]},se:{at:(u,y,d)=>[d,y,-u],n:[1,0,0],r:[0,0,-1]},
    sw:{at:(u,y,d)=>[u,y,d],n:[0,0,1],r:[1,0,0]},nw:{at:(u,y,d)=>[-d,y,u],n:[-1,0,0],r:[0,0,1]}};
  const neg=v=>v.map(x=>-x);
  function fbox(f,g,m,u0,u1,y0,y1,d0,d1){const a=face[f].at(u0,y0,d0),b=face[f].at(u1,y1,d1);box(g,m,a[0],b[0],y0,y1,a[2],b[2]);}
  function plate(f,g,m,u0,u1,y0,y1,d,uv){const F=face[f];if(u1>u0&&y1>y0)quad(g,m,F.at(u0,y0,d),F.at(u1,y0,d),F.at(u1,y1,d),F.at(u0,y1,d),F.n,uv??[metric(m,u0,y0),metric(m,u1,y0),metric(m,u1,y1),metric(m,u0,y1)]);}
  // A straight bar of any direction; w is its breadth, h its depth (upwards when it lies).
  function beam(g,m,a,b,w,h=w){
    const l=sub(b,a),len=Math.hypot(...l),dir=l.map(x=>x/len);
    let s=cross(dir,Math.abs(dir[1])>.95?[0,0,1]:[0,1,0]);const k=Math.hypot(...s);s=s.map(x=>x/k);const t=cross(s,dir);
    const P=(q,i,j)=>q.map((x,n)=>x+s[n]*i*w/2+t[n]*j*h/2);
    for(const [i,j,n] of [[1,0,s],[-1,0,neg(s)],[0,1,t],[0,-1,neg(t)]]){
      const e=i?[[i,-1],[i,1]]:[[-1,j],[1,j]];quad(g,m,P(a,...e[0]),P(b,...e[0]),P(b,...e[1]),P(a,...e[1]),n,[[0,0],[len/4,0],[len/4,w/4],[0,w/4]]);}
    for(const [q,n] of [[a,neg(dir)],[b,dir]])quad(g,m,P(q,-1,-1),P(q,1,-1),P(q,1,1),P(q,-1,1),n);
  }
  function tube(g,m,a,b,r,n=8){
    const l=sub(b,a),len=Math.hypot(...l),dir=l.map(x=>x/len);let s=cross(dir,Math.abs(dir[1])>.95?[0,0,1]:[0,1,0]);const k=Math.hypot(...s);s=s.map(x=>x/k);const t=cross(s,dir);
    const N=i=>{const q=i/n*Math.PI*2;return s.map((x,j)=>x*Math.cos(q)+t[j]*Math.sin(q));},P=(q,v)=>q.map((x,j)=>x+v[j]*r);
    for(let i=0;i<n;i++){const p=N(i),q=N(i+1);quad(g,m,P(a,p),P(a,q),P(b,q),P(b,p),[p,q],[[i/n*r*6/1.92,0],[(i+1)/n*r*6/1.92,0],[(i+1)/n*r*6/1.92,len],[i/n*r*6/1.92,len]]);}
    if(r>.2)for(let i=0;i<n;i++){const p=N(i),q=N(i+1);quad(g,m,b,P(b,p),P(b,q),null,dir);}
  }

  // A plan rectangle with rounded corners. `omit` drops sides; a corner is round where both its sides exist.
  const R=(x0,x1,z0,z1,r,omit="")=>({x0,x1,z0,z1,r,omit:omit.split(" ")});
  const SEG=map?5:9;
  function outline(p,out=0){
    const x0=p.x0-out,x1=p.x1+out,z0=p.z0-out,z1=p.z1+out,r=p.r+out,has=f=>!p.omit.includes(f),c=(a,b)=>has(a)&&has(b)?r:0,list=[];
    if(has("ne"))list.push({f:"ne",u0:-x1+c("ne","se"),u1:-x0-c("nw","ne"),d:-z0});
    if(has("se"))list.push({f:"se",u0:-z1+c("se","sw"),u1:-z0-c("ne","se"),d:x1});
    if(has("sw"))list.push({f:"sw",u0:x0+c("sw","nw"),u1:x1-c("se","sw"),d:z1});
    if(has("nw"))list.push({f:"nw",u0:z0+c("nw","ne"),u1:z1-c("sw","nw"),d:-x0});
    for(const [a,b,cx,cz,t] of [["ne","se",x1-r,z0+r,-90],["se","sw",x1-r,z1-r,0],["sw","nw",x0+r,z1-r,90],["nw","ne",x0+r,z0+r,180]])
      if(has(a)&&has(b))list.push({arc:a+b,cx,cz,r,t:t*Math.PI/180});
    return p.edit?p.edit(list):list;
  }
  const arc=(p,i)=>{const a=p.t+i/SEG*Math.PI/2,n=[Math.cos(a),0,Math.sin(a)];return {n,at:y=>[p.cx+p.r*n[0],y,p.cz+p.r*n[2]]};};
  // Walls round a plan. `ys` are the joints, `look(course,isArc)` the material of a course, holes are cut into
  // the flat sides: {f,u0,u1,y0,y1,depth,side,back}. `only(piece,course)` leaves pieces out, `clip` keeps
  // what lies between two heights.
  function skin(g,p,ys,look,holes=[],only,clip=[-1e3,1e3]){
    for(const w of outline(p))for(let c=0;c<ys.length-1;c++){
      const lo=Math.max(ys[c],clip[0]),hi=Math.min(ys[c+1],clip[1]);if(hi<=lo||only&&!only(w,c))continue;
      const m=look(c,!!w.arc),s=m.userData.uv??[4,4],V=s[1]===1?y=>y:y=>(c+(y-ys[c])/(ys[c+1]-ys[c]))/(s[1]||1);
      if(w.arc){
        for(let i=0;i<SEG;i++){const a=arc(w,i),b=arc(w,i+1),ua=(i-SEG/2)/SEG*w.r*1.571/s[0],ub=(i+1-SEG/2)/SEG*w.r*1.571/s[0];
          quad(g,m,a.at(lo),b.at(lo),b.at(hi),a.at(hi),[a.n,b.n],[[ua,V(lo)],[ub,V(lo)],[ub,V(hi)],[ua,V(hi)]]);}
        continue;
      }
      const cut=holes.filter(h=>h.f===w.f&&h.y1>lo&&h.y0<hi),mid=(w.u0+w.u1)/2;
      const sorted=(a,p,q)=>[...new Set([p,q,...a.filter(x=>x>p&&x<q)])].sort((x,y)=>x-y);
      const us=sorted(cut.flatMap(h=>[h.u0,h.u1]),w.u0,w.u1),vs=sorted(cut.flatMap(h=>[h.y0,h.y1]),lo,hi);
      for(let i=0;i<us.length-1;i++)for(let j=0;j<vs.length-1;j++){
        const u=(us[i]+us[i+1])/2,y=(vs[j]+vs[j+1])/2;if(cut.some(h=>u>h.u0&&u<h.u1&&y>h.y0&&y<h.y1))continue;
        const q=(a,b)=>[(a-mid)/s[0],V(b)];plate(w.f,g,m,us[i],us[i+1],vs[j],vs[j+1],w.d,[q(us[i],vs[j]),q(us[i+1],vs[j]),q(us[i+1],vs[j+1]),q(us[i],vs[j+1])]);
      }
    }
    for(const h of holes){
      const w=outline(p).find(x=>x.f===h.f),F=face[h.f],d=w.d,e=d-(h.depth??.3),side=h.side??M.inner,uv=(a,b)=>[metric(side,0,a),metric(side,d-e,a),metric(side,d-e,b),metric(side,0,b)];
      quad(g,side,F.at(h.u0,h.y0,d),F.at(h.u0,h.y0,e),F.at(h.u0,h.y1,e),F.at(h.u0,h.y1,d),F.r,uv(h.y0,h.y1));
      quad(g,side,F.at(h.u1,h.y0,d),F.at(h.u1,h.y0,e),F.at(h.u1,h.y1,e),F.at(h.u1,h.y1,d),neg(F.r),uv(h.y0,h.y1));
      quad(g,h.sill??side,F.at(h.u0,h.y0,d),F.at(h.u1,h.y0,d),F.at(h.u1,h.y0,e),F.at(h.u0,h.y0,e),[0,1,0]);
      quad(g,side,F.at(h.u0,h.y1,d),F.at(h.u1,h.y1,d),F.at(h.u1,h.y1,e),F.at(h.u0,h.y1,e),[0,-1,0]);
      if(h.back)plate(h.f,g,h.back,h.u0,h.u1,h.y0,h.y1,e);
    }
  }
  // A projecting course: outer face, top and underside.
  function ledge(g,m,p,y0,y1,out,inset=0){
    const a=outline(p,-inset),b=outline(p,out);
    a.forEach((w,k)=>{const o=b[k];
      const strip=(i0,i1,o0,o1,n)=>{quad(g,m,o0(y0),o1(y0),o1(y1),o0(y1),n);quad(g,m,i0(y1),i1(y1),o1(y1),o0(y1),[0,1,0]);quad(g,m,i0(y0),i1(y0),o1(y0),o0(y0),[0,-1,0]);
        if(inset)quad(g,m,i0(y0),i1(y0),i1(y1),i0(y1),Array.isArray(n[0])?n.map(neg):neg(n));};
      if(w.arc)for(let i=0;i<SEG;i++){const p0=arc(w,i),p1=arc(w,i+1),q0=arc(o,i),q1=arc(o,i+1);strip(p0.at,p1.at,q0.at,q1.at,[q0.n,q1.n]);}
      else {const F=face[w.f],P=(u,d)=>y=>F.at(u,y,d);strip(P(w.u0,w.d),P(w.u1,w.d),P(o.u0,o.d),P(o.u1,o.d),F.n);}
    });
  }
  function cap(g,m,p,y,out=0,down=false){
    const c=[(p.x0+p.x1)/2,y,(p.z0+p.z1)/2],n=[0,down?-1:1,0],uv=q=>[q[0]/4,q[2]/4];
    const tri=(a,b)=>quad(g,m,c,a,b,null,n,[uv(c),uv(a),uv(b)]);
    const w=outline(p,out),x0=p.x0-out,x1=p.x1+out,z0=p.z0-out,z1=p.z1+out;
    for(const s of w)if(s.arc)for(let i=0;i<SEG;i++)tri(arc(s,i).at(y),arc(s,i+1).at(y));else tri(face[s.f].at(s.u0,y,s.d),face[s.f].at(s.u1,y,s.d));
    // Sides that were left out still close the floor.
    const r=k=>w.some(s=>s.arc===k),R0=p.r+out;
    if(p.omit.includes("ne"))tri([x0,y,z0],[x1,y,z0]);if(p.omit.includes("sw"))tri([x0,y,z1],[x1,y,z1]);
    if(p.omit.includes("se"))tri([x1,y,z0],[x1,y,z1]);if(p.omit.includes("nw"))tri([x0,y,z0],[x0,y,z1]);
  }

  // ---- The four corner towers -----------------------------------------------------------------
  const pairs=[[72,70.1,68.2,66.55],[63.2,61.4,58,56.1],[52.7,50.8,46.5,44.7],[40.4,38.45,35.05,33.3],[29.45,27.65,24.75,23.1]];
  const towers=[
    {n:"east",p:R(11.8,25.5,-29.4,-15,2),f:"ne",u:[-21.35,-15.65],side:"se",v:[24.8,27.7],Y:NE,open:["sw","swnw","nw",-99,-25]},
    {n:"north",p:R(-25.3,-11.3,-29.4,-14.5,2),f:"ne",u:[14.25,19.9],side:"nw",v:[-27.7,-24.8],Y:NE,open:["sw","sesw","se",25,99]},
    {n:"south",p:R(11.6,25.5,15,29.4,2),f:"sw",u:[15.6,21.3],side:"se",v:[-27.7,-24.8],Y:SW,open:["ne","nwne","nw",25,99]},
    {n:"west",p:R(-25.5,-11.5,16.7,29.6,2),f:"sw",u:[-21.35,-15.6],side:"nw",v:[24.8,27.7],Y:SW,open:["ne","nese","se",-99,-25]}];
  const only=(m1,m2)=>(c,round)=>round?m1:m2;
  for(const t of towers){
    const holes=[],deep=1.6,[a,b]=t.u,[c,d]=t.v,D=outline(t.p).find(w=>w.f===t.f).d,E=outline(t.p).find(w=>w.f===t.side).d;
    for(const [y3,y2,y1,y0] of pairs){
      for(const [lo,hi] of [[y2,y3],[y0,y1]]){
        holes.push({f:t.f,u0:a,u1:b,y0:up(lo),y1:up(hi),depth:deep,side:M.inner,back:M.inner});
        fbox(t.f,"towers",M.inner,(a+b)/2-.12,(a+b)/2+.12,up(lo),up(hi),D-.5,D-.26);
        fbox(t.f,"towers",M.rail,a,b,up(lo)+.62,up(lo)+.68,D-.18,D-.12);
        if(!map)for(let u=a+.09;u<b;u+=.155)fbox(t.f,"railings",M.rail,u-.018,u+.018,up(lo),up(lo)+.62,D-.165,D-.135);
        if(!map)for(const u of [a+1.3,b-1.3])box("railings",M.lamp,...(q=>[q[0]-.11,q[0]+.11,up(hi)-.05,up(hi)-.012,q[2]-.11,q[2]+.11])(face[t.f].at(u,0,D-.9)),"u");
      }
      holes.push({f:t.f,u0:a,u1:b,y0:up(y1),y1:up(y2),depth:.14,side:M.reveal,back:M.panel});
      // The narrow panels round the corner, a slit above and below each.
      holes.push({f:t.side,u0:c,u1:d,y0:up(y3)-.6,y1:up(y3),depth:.9,side:M.inner,back:M.dark},{f:t.side,u0:c,u1:d,y0:up(y0),y1:up(y0)+.6,depth:.9,side:M.inner,back:M.dark},
        {f:t.side,u0:c,u1:d,y0:up(y0)+.6,y1:up(y3)-.6,depth:.12,side:M.reveal,back:M.panel});
    }
    skin("towers",t.p,[22.85,31.7,42.65,54.9,64.7,75.7].map(up),()=>M.plaster,holes,null,[0,up(73.4)]);
    // Eaves: a white rounded course, the parapet behind it and the sunken roof inside. Towards the middle of
    // the roof they stop after turning the corner, as the satellite pictures show.
    const [inner,corner,flank,from,to]=t.open,edit=list=>list.filter(w=>w.f!==inner&&w.arc!==corner).map(w=>w.f===flank?{...w,u0:Math.max(w.u0,from),u1:Math.min(w.u1,to)}:w),rim={...t.p,edit};
    skin("towers",rim,[64.7,75.7].map(up),()=>M.plaster,[],null,[up(73.4),999]);
    ledge("roof",M.lattice,rim,up(75.65),up(76.3),.16,.55);
    const inside={...rim,x0:t.p.x0+.55,x1:t.p.x1-.55,z0:t.p.z0+.55,z1:t.p.z1-.55,r:1.45};
    for(const w of outline(inside)){
      if(w.arc)for(let i=0;i<SEG;i++){const p0=arc(w,i),p1=arc(w,i+1);quad("roof",M.lattice,p0.at(up(73.4)),p1.at(up(73.4)),p1.at(up(75.65)),p0.at(up(75.65)),[neg(p0.n),neg(p1.n)]);}
      else {const F=face[w.f];quad("roof",M.lattice,F.at(w.u0,up(73.4),w.d),F.at(w.u1,up(73.4),w.d),F.at(w.u1,up(75.65),w.d),F.at(w.u0,up(75.65),w.d),neg(F.n));}
    }
    cap("roof",M.deck,{...inside,edit:null},up(73.4));
    // Tiled base. Courses that carry an opening are beige between the white corners.
    const Y=t.Y,low=t.f==="ne"?3.4:t.n==="west"?6.6:5.9,ys=[low,...(t.f==="ne"?[6.7,8.75]:[8.1,10.1]),11.9,13.6,SPRING,18.45,20.5,22.85].map(Y);
    const base=[],mixed=[1,1,1,1,1,0,1,0],slot=(f,u0,u1,y0,y1,depth,back,side)=>base.push({f,u0,u1,y0:Y(y0),y1:Y(y1),depth,back,side:side??M.inner});
    const s0=t.n==="north"?14.3:t.f==="ne"?-21.25:a+.05,s1=t.n==="north"?19.85:t.f==="ne"?-15.75:b;
    slot(t.f,s0,s1,18.8,20.05,2.2,M.dark);
    for(const [y0,y1] of [[19.1,19.5],[14.35,14.7],[9.45,9.8],...(t.f==="ne"?[[4.6,4.95]]:[])])if(t.side==="se")slot("se",c-.1,d+.1,y0,y1,.8,M.dark);
    t.base=base;t.ys=ys;t.mixed=mixed;t.low=low;t.slot=slot;t.D=D;t.E=E;
  }
  const [east,north,south,west]=towers;
  east.slot("ne",-21.2,-18.4,13.63,15.26,1.8,M.inner);
  north.slot("ne",16.8,19.65,13.5,15.07,1.8,M.inner);north.slot("ne",14.35,19.55,8.75,10.4,.35,M.glass,M.reveal);north.slot("ne",14.2,19.3,3.85,5.36,1.2,M.dark);
  south.slot("sw",15.8,21.6,13.3,15.05,3,M.inner,M.room);south.slot("sw",14.1,23.1,8.1,10.1,4,M.dark,M.room);
  west.slot("sw",-21.5,-15.6,13.6,15.4,3,M.inner,M.room);west.slot("sw",-23.2,-14.2,8.7,10.9,4,M.dark,M.room);
  for(const t of towers){
    skin("base",t.p,t.ys,(c,round)=>round||!t.mixed[c]?M.white:M.beige,t.base);
    for(const y of [SPRING,18.45,20.5,22.85])ledge("base",M.trim,t.p,t.Y(y)-.24,t.Y(y)+.24,.17);
    ledge("base",M.trim,t.p,t.Y(t.low)-.18,t.Y(t.low)+.34,.2);
  }
  // What stands in the long openings of the tenth band is not air-conditioning but aerials: tall pale panels
  // leaning out, a bundle of black cable under each, and floodlights on arms (2022-08, 2023-10 at full size).
  for(const t of towers){
    const [a,b]=t.f==="ne"&&t.n==="north"?[14.3,19.85]:[t.u[0],t.u[1]];
    const F=face[t.f],w=b-a,at=t.n==="south"?[.07,.13,.3,.37,.62,.68,.74,.93]:t.n==="west"?[.12,.3,.55,.72]:t.n==="east"?[.38,.63,.93]:[.3,.66];
    at.forEach((k,i)=>{const u=a+w*k,lean=.1+.05*(i%3),out=t.D+(t.n==="south"?.12:-.35);beam("base",M.white,F.at(u,up(19.02),out-lean),F.at(u+.02*(i%2),up(20.02),out+lean),.27,.13);
      fbox(t.f,"base",M.grille,u-.09,u+.09,up(18.82),up(19.02),out-lean-.06,out-lean+.05);if(!map)tube("base",M.grille,F.at(u,up(18.95),out-lean),F.at(u+.1,up(18.83),t.D-.7),.03,5);});
    if(t.n==="south")for(const k of [.02,.22,.42,.66,.86]){const u=a+w*k;beam("base",M.grille,F.at(u,up(19.1),t.D-.4),F.at(u,up(19.35),t.D+.75),.04);fbox(t.f,"base",M.trim,u-.17,u+.17,up(19.27),up(19.4),t.D+.68,t.D+.95);}
    fbox(t.f,"base",M.trim,(a+b)/2-.05,(a+b)/2+.05,up(18.8),up(20.05),t.D-.3,t.D-.2);
  }

  // ---- The four middle pieces: white lattice before dark glass --------------------------------
  const nodes=[60.4,55.2,49.3,42.8,37.3,32.2,27.07];
  function middle(f,p,{half,centre=0,periods,foot,fins}){
    const w=outline(p).find(x=>x.f===f),d=w.d,F=face[f],deep=.66,k=half*2/periods,g="lattice",top=64.5;
    const holes=[{f,u0:centre-half,u1:centre+half,y0:up(foot),y1:up(top),depth:deep,side:M.reveal}];
    if(fins)for(const [y0,y1] of [[71.3,71.75],[69.1,69.55],[66.9,67.35]])holes.push({f,u0:centre-half,u1:centre+half,y0:up(y0),y1:up(y1),depth:.5,side:M.inner,back:M.dark});
    skin(g,p,[foot-.4,31.7,42.65,54.9,64.7,74].map(up),()=>M.plaster,holes);
    ledge("roof",M.lattice,p,up(74),up(74.6),.14,.5);
    const edges=[top,...nodes,foot];
    for(let r=0;r<8;r++){
      const hi=up(edges[r])-(r?.52:0),lo=up(edges[r+1])+(r<7?.53:0),H=hi-lo,odd=(7-r)%2===1,hw=.32*Math.hypot(H,k/2)/H;
      if(r<7){plate(f,g,M.lattice,centre-half,centre+half,lo-1.05,lo,d);
        for(const [y,n] of [[lo,1],[lo-1.05,-1]])quad(g,M.reveal,F.at(centre-half,y,d),F.at(centre+half,y,d),F.at(centre+half,y,d-deep),F.at(centre-half,y,d-deep),[0,n,0]);}
      plate(f,"glass",M.glass,centre-half,centre+half,lo,hi,d-deep);
      // Braces: from each foot up to both sides.
      for(let i=0;i<2*periods;i++){
        const u0=centre-half+i*k/2,u1=u0+k/2,rise=(i%2===0)!==odd,ub=rise?u0:u1,ut=rise?u1:u0,lim=v=>Math.max(centre-half,Math.min(centre+half,v));
        const at=(u,y)=>u+(ut-ub)*(y-lo)/H;
        // Clip to the ends of the row.
        const side=s=>{const b=ub+s*hw,t=ut+s*hw;return {b:lim(b),t:lim(t),yb:b===lim(b)?lo:lo+H*Math.abs(b-lim(b))/(k/2),yt:t===lim(t)?hi:hi-H*Math.abs(t-lim(t))/(k/2)};};
        const L=side(-1),Q=side(1),poly=[[L.b,L.yb],[Q.b,Q.yb],[Q.t,Q.yt],[L.t,L.yt]];
        // Corners cut off by the end of the row.
        if(L.yb>lo)poly.splice(1,0,[L.b,lo]);if(Q.yb>lo)poly.splice(1,0,[Q.b,lo]);if(Q.yt<hi)poly.splice(poly.length-1,0,[Q.t,hi]);if(L.yt<hi)poly.splice(poly.length-1,0,[L.t,hi]);
        for(let j=1;j<poly.length-1;j++)quad(g,M.lattice,F.at(...poly[0],d),F.at(...poly[j],d),F.at(...poly[j+1],d),null,F.n);
        const m=[k/2,H].map(x=>x/Math.hypot(H,k/2)),out=rise?1:-1;
        for(const [e,s] of [[L,-1],[Q,1]]){const n=F.r.map(x=>x*s*m[1]);n[1]=-s*out*m[0];quad(g,M.reveal,F.at(e.b,e.yb,d),F.at(e.t,e.yt,d),F.at(e.t,e.yt,d-deep),F.at(e.b,e.yb,d-deep),n);}
      }
      // Window frames: a louvred strip on top, then transoms; an upright about every metre.
      fbox(f,"glass",M.louvre,centre-half,centre+half,hi-H*.2,hi,d-deep,d-deep+.05);if(!map)for(let y=hi-H*.2+.05;y<hi;y+=.11)fbox(f,"glass",M.grille,centre-half,centre+half,y,y+.03,d-deep+.05,d-deep+.11);
      for(const y of [hi-H*.2,hi-H*.4,hi-H*.6,hi-H*.8])fbox(f,"glass",M.frame,centre-half,centre+half,y-.02,y+.02,d-deep,d-deep+.05);
      const n=Math.round(half*2/1.02);for(let i=0;i<=n;i++){const u=centre-half+i*2*half/n;fbox(f,"glass",M.frame,u-(i%3?.009:.034),u+(i%3?.009:.034),lo,hi,d-deep,d-deep+(i%3?.045:.08));}
    }
    if(fins){const n=22;for(let i=0;i<n;i++){const u=centre-half+.4+i*(2*half-.8)/(n-1);fbox(f,g,M.lattice,u-.12,u+.12,up(64.5),up(73.2),d-.05,d+.42);}}
  }
  const midNE=R(-10.6,10.7,-28.7,-24,1.6,"sw"),midSW=R(-10.4,10.4,24,29.4,1.4,"ne"),midSE=R(20,25.1,-14.3,13.4,1.5,"nw"),midNW=R(-24.9,-20,-12.5,14,1.5,"se");
  middle("ne",midNE,{half:9,periods:3,foot:23.1});
  middle("sw",midSW,{half:9,periods:3,foot:22.5});
  middle("se",midSE,{half:12.1,centre:.45,periods:4,foot:22.7,fins:true});
  middle("nw",midNW,{half:11.6,centre:.75,periods:4,foot:22.7,fins:true});

  // Below the lattice of the north-west side, down behind the low wing next door: plain bands, not photographed.
  skin("base",{...midNW,x0:-24.95},[0,5.9,11.9,13.6,SPRING,18.45,20.5,22.35].map(NE),(c,round)=>M.white);

  // ---- Core behind the joints, and the roof -----------------------------------------------------
  // The core shows at the back of the deep joints between the pieces.
  box("core",M.plaster,-23.2,23.2,up(20.6),up(73.4),-26.6,26.6,"u");
  box("core",M.inner,-23.2,20,0,up(20.6),-21.5,20.5,"u");
  for(const [x,z] of [[11.2,-26.72],[-10.95,-26.72],[11,26.72],[-10.95,26.72]])for(const y of [70,64,58.5,52.5,46,40,34.5,29.5])box("core",M.glass,x-.3,x+.3,up(y)-.55,up(y)+.55,z,z<0?z+.1:z-.1);
  const r="roof",flat=up(73.4);
  box(r,M.deck,-24.4,24.4,flat-.3,flat,-28.2,28.8,"d");
  box(r,M.slab,-21.7,21.7,flat,up(74.35),-15.2,15.9,"d");
  if(!map)for(let x=-18.6;x<21;x+=6.2)box(r,M.plant,x-.04,x+.04,up(74.35),up(74.38),-15.1,15.8,"d");
  // Cooling units in staggered rows, two fans across.
  const units=(x0,x1,z,w,n)=>{const h=2;box(r,M.plant,x0,x1,flat+.35,flat+h,z-w/2,z+w/2);
    for(let i=0;i<n;i++)for(const s of [-1,1]){const x=x0+(i+.5)*(x1-x0)/n;for(let q=0;q<8;q++){const a=q/4*Math.PI,b=(q+1)/4*Math.PI,k=.36,o=[x,flat+h+.06,z+s*w/4];quad(r,M.grille,o,[o[0]+k*Math.cos(a),o[1],o[2]+k*Math.sin(a)],[o[0]+k*Math.cos(b),o[1],o[2]+k*Math.sin(b)],null,[0,1,0]);}}};
  units(-13.3,-3.8,22,2,9);units(-3.3,6.8,18.9,2,9);units(4.1,14.1,21.9,2,9);units(-20.3,-14.9,-23.3,2,4);units(5,8.6,-24.4,2,3);units(9.2,13.4,-21.6,2,4);
  box(r,M.plant,-8.8,-.4,flat,flat+2.1,25.4,27.2,"d");box(r,M.plant,.2,8.9,flat,flat+2.1,25.4,27.2,"d");
  for(const [x0,x1,z0,z1,y] of [[-21,-13.8,17.9,25,77],[16.4,22.4,18.7,25,77],[16,23,-26.4,-19.3,77.6],[-14.2,-10.2,-25.8,-21.8,76.8],[-9.2,-3,-26.2,-19.6,76.4],[-2.6,2.6,-25,-20,75.6]]){
    box(r,M.plaster,x0,x1,flat,up(y),z0,z1,"du");box(r,M.slab,x0-.12,x1+.12,up(y),up(y)+.18,z0-.12,z1+.12);}
  // Tank room with the steel cage that shows over the north-east parapet.
  box(r,M.panel,6,9.6,flat,up(77.2),-27.4,-25.8,"d");
  for(const x of [6.1,7.8,9.5])for(const z of [-27.3,-25.9])beam(r,M.steel,[x,up(77.2),z],[x,up(79.4),z],.09);
  for(const y of [78.3,79.4]){for(const z of [-27.3,-25.9])beam(r,M.steel,[6.1,up(y),z],[9.5,up(y),z],.07);for(const x of [6.1,9.5])beam(r,M.steel,[x,up(y),-27.3],[x,up(y),-25.9],.07);}
  // Aerials along the eaves of the east tower and the north one.
  for(const [x,z,h] of [[14.2,-29.2,1.7],[15.6,-29.3,1.3],[17.8,-29.3,1.9],[20.5,-29.3,1.5],[22.6,-29.3,1.6],[25.3,-26.4,1.6],[25.3,-23,1.4],[25.3,-19.4,1.6],[-22.6,-29.3,1.6],[-24.8,-27.6,1.3]]){tube(r,M.plant,[x,up(76.2),z],[x,up(76.3)+h,z],.05,5);box(r,M.plant,x-.13,x+.13,up(76.3)+h-1,up(76.3)+h,z-.09,z+.09);}

  // Ground under the building, and in the single-model viewer the brick pavement it stands on. On the map
  // the streets around it belong to the district.
  box("floor",M.step,-25.3,25,-.02,.012,-29.2,29.2,"nsewd");box("floor",M.step,-10.3,11.6,-.02,.012,-33.6,-29.2,"nsewd");box("floor",M.step,11.6,25.15,-.02,.012,-37.2,-29.2,"nsewd");
  if(!detail){const g=group("studio_only_road_extension"),road=window.HK_PROPS.roadside({hk,group:g,seed:id});
    road.fade([[-25.2,-29.2],[-10.4,-29.2],[-10.4,-32.6],[11.5,-32.6],[11.5,-37.2],[25.2,-37.2],[25.2,29.3],[-25.2,29.3]],{surface:"bricks",from:[.1,.043,.034],to:[.2,.09,.07],size:[.2,.1],width:6,out:3.6,closed:true,side:-1,y:.0});road.finish("pavement");}
  const ctx={T,hk,map,root,id,M,NE,SE,SW,up,R,face,towers,std,group,quad,box,fbox,plate,beam,tube,outline,arc,skin,ledge,cap,midNE,midSW,midSE,SPRING,scale,metric};
  window.SHEUNG_WAN_COMPLEX.signs(ctx);
  window.SHEUNG_WAN_COMPLEX.fronts(ctx);
  window.SHEUNG_WAN_COMPLEX.annex(ctx);
  if(!map)window.SHEUNG_WAN_COMPLEX.close(ctx);

  for(const [g,mats] of bags)for(const [m,b] of mats){
    const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(b.p,3));geo.setAttribute("normal",new T.Float32BufferAttribute(b.n,3));geo.setAttribute("uv",new T.Float32BufferAttribute(b.t,2));
    const mesh=new T.Mesh(geo,m);mesh.name=g.name+"_"+(Object.keys(M).find(k=>M[k]===m)??m.name??"part");mesh.castShadow=mesh.receiveShadow=!m.transparent;g.add(mesh);
  }
  root.userData.detailViews={
    street:{target:[0,13,26],theta:-.42,phi:1.5,distance:46,fieldOfView:62},
    market:{target:[0,9,-30],theta:3.05,phi:1.52,distance:34,fieldOfView:58},
    lattice:{target:[25,40,0],theta:1.35,phi:1.48,distance:62,fieldOfView:56},
    morrison:{target:[25,8,0],theta:1.5,phi:1.52,distance:33,fieldOfView:62},
    civic:{target:[-18,6.5,29],theta:-.2,phi:1.5,distance:19,fieldOfView:62},
    roof:{target:[0,74,0],theta:.62,phi:.72,span:76,frameWidth:86}
  };
  if(!map){
    const rooms=window.HK_PROPS.rooms({hk,seed:id});
    rooms(M.glass,"office",{lit:.05,cell:[1.02,6],hang:[0,.04,.07,0],slats:.3,depth:6,wall:[.024,.028,.032],floor:[.018,.018,.018],cloth:[[.5,.52,.54],[.32,.35,.38],[.62,.62,.58],[.24,.27,.3]],glass:[.5,.58,.64],mirror:.09,city:true});
    rooms.finish(root);
  }
  hk.finish();
  // The blue of the sky lamp turns cream greenish in the shade. The weathering corrects that for its own materials;
  // the walls under the terraces and the lettering, which it leaves alone, get the same correction here.
  if(!map)for(const m of [M.porch,M.porchWhite,ctx.letter])hk.shader(m,"swc-hold",`{float lit=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lit,.8);}`);
  if(!map){
    const aged=window.HK_PROPS.weather({hk});
    aged(M.plaster,"plaster",{runs:.34,foot:0,broad:.045,patch:.02,top:.4});
    for(const [k,runs] of [["white",.36],["beige",.5]])aged(M[k],"plaster",{runs,foot:.1,broad:.05,patch:0,grain:.2});
    aged(M.lattice,"plaster",{runs:.3,foot:0,broad:.04,patch:0});
    aged(M.trim,"concrete",{runs:.35,foot:0,broad:.3});
    aged(M.brown,"plaster",{runs:.3,foot:.6,broad:.2,patch:.03});aged(M.grey,"concrete",{runs:.55,foot:.35,broad:.16,patch:.04});aged(M.kerb,"concrete",{runs:.3,foot:.3,broad:.2});
    aged(M.slab,"concrete",{runs:0,foot:0,broad:.1,patch:.05,top:.15});aged(M.deck,"concrete",{runs:0,foot:0,broad:.25,patch:.1,top:.35});
    for(const k of ["inner","dark","room","salmon","step","greyDark"])aged(M[k],"shade",{hold:.8});
    // Steel keeps its own grey in the shade instead of turning blue.
    for(const m of [M.steel,M.doorSteel,M.clad])aged(m,"shade",{hold:.8});
    aged.finish(root);
  }
  return root;
};
