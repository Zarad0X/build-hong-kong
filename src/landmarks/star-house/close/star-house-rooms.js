// Star House, near model only: what stands inside the shops and the ways in, and the painted surfaces that need a drawing.
//
//   things   rooms with their own floor, walls, shelves and goods, light painted on so that they look the same in sun and shade
//   metal    brushed sheets with the streaks of light the lamps draw on them (2020-01-15, 2021-04-28)
//   mark     the plaza's star, one line that crosses itself, traced from the right-hand wall on 2020-01-15
// Positions are given on a wall of the kit: t along it, y up, d out of it (negative: inside).
window.StarHouseRooms=({T,hk,group,settle,std})=>{
  const P=[],C=[],BOX=[],col=new T.Color();
  const quad=(pts,color,tones)=>{col.set(color);for(const i of [0,1,2,0,2,3]){P.push(pts[i][0],settle(pts[i][1]),pts[i][2]);const t=Array.isArray(tones)?tones[i]:tones;C.push(col.r*t,col.g*t,col.b*t);}};
  const box=(w,t0,t1,y0,y1,d0,d1,color)=>{const p=w.at((t0+t1)/2,0,(d0+d1)/2),a=settle(y0),b=settle(y1);BOX.push([p[0],(a+b)/2,p[2],t1-t0,b-a,d1-d0,w.turn,color]);};
  // the shell of a room behind the wall w, from a to b, its floor beginning `from` metres in, behind the steps: darker in the corners and towards the floor
  const shell=(w,a,b,y0,y1,depth,{wall="#ddd3c3",floor="#d2c6b2",ceiling="#e6ddcd",back=wall,skip="",dim=1,from=0}={})=>{
    const n=6,f=(i,m=n)=>.6+.4*Math.sin(3.1416*(.14+.72*i/m)),at=(t,y,d)=>w.at(t,y,d);
    if(!skip.includes("b"))for(let i=0;i<n;i++){const s=a+(b-a)*i/n,e=a+(b-a)*(i+1)/n;quad([at(s,y0,-depth),at(e,y0,-depth),at(e,y1,-depth),at(s,y1,-depth)],back,[f(i)*.8*dim,f(i+1)*.8*dim,f(i+1)*dim,f(i)*dim]);}
    if(!skip.includes("l"))quad([at(a,y0,0),at(a,y0,-depth),at(a,y1,-depth),at(a,y1,0)],wall,[.7*dim,.55*dim,.72*dim,.9*dim]);
    if(!skip.includes("r"))quad([at(b,y0,-depth),at(b,y0,0),at(b,y1,0),at(b,y1,-depth)],wall,[.55*dim,.7*dim,.9*dim,.72*dim]);
    if(!skip.includes("f"))quad([at(a,y0+.03,-from),at(b,y0+.03,-from),at(b,y0+.03,-depth),at(a,y0+.03,-depth)],floor,[1*dim,1*dim,.72*dim,.72*dim]);
    if(!skip.includes("c"))quad([at(a,y1,-depth),at(b,y1,-depth),at(b,y1,0),at(a,y1,0)],ceiling,[.72*dim,.72*dim,.98*dim,.98*dim]);
  };
  const PAL={
    drug:["#e8f1f3","#d95c57","#4d8fc4","#f0c75e","#7fb58a","#f6b7a8","#8a78b8","#ffffff","#f4f1ea","#cfe0e6","#c8323a","#2f6f8f"],
    make:["#f4d9d3","#c7888d","#e9e6df","#a7c9c5","#d8b46a","#3d3b40","#1f1f24","#b98f6a","#ffffff"],
    med:["#58c1c6","#f1a5b4","#7aa6d8","#e9eef0","#f3d06a","#ffffff","#93c9a2","#d7e6ea"],
    blue:["#2f3a5c","#27304a","#3f4d74","#e5e7ea","#1f2536"],
    cases:["#8a99ad","#c0c4c8","#5b6d86","#d9dce0","#3c4a63"],
    wear:["#31353f","#47586f","#e4582e","#d8dd44","#6d4c86","#c9cbca","#23262b","#cf3f4a","#7c9aa8","#f0f0ec"],
    dark:["#23262b","#31353f","#1b1c20","#5a4a3f","#40454f"]};
  // shelves against the wall w: a back, uprights, boards with a lit edge, goods in runs of one kind
  const shelves=(w,a,b,y0,y1,{rows=6,deep=.34,d=0,pal="drug",size=.1,full=.94,back="#b5aa99",board="#ded6c8",seed=1,edge=true,tall=.72}={})=>{
    const r=hk.rng(seed*131+7),H=(y1-y0)/rows,L=PAL[pal],D=d+deep;box(w,a,b,y0,y1,d-.03,d,back);
    for(let k=0,n=Math.max(1,Math.round((b-a)/1.1));k<=n;k++){const t=a+(b-a)*k/n;box(w,Math.max(a,t-.015),Math.min(b,t+.015),y0,y1,d,D,"#cfcbc2");}
    for(let j=0;j<rows;j++){const y=y0+H*j;box(w,a,b,y,y+.03,d,D,board);if(edge)box(w,a,b,y-.005,y+.035,D,D+.012,"#f1e9da");
      let t=a+.04;while(t<b-size*.8){const c=L[Math.floor(r()*L.length)],n=1+Math.floor(r()*5),W=size*(.6+r()*.75),h=H*tall*(.7+r()*.42),z=D-.02-r()*.05,back2=d+.05;
        for(let i=0;i<n&&t+W<b-.03;i++){if(r()<full){box(w,t,t+W*.9,y+.03,y+.03+h,Math.max(back2,z-.16),z,c);if(H>.2&&r()<.55)box(w,t+W*.16,t+W*.74,y+.03+h*.3,y+.03+h*.66,z,z+.004,r()<.45?"#efe9dc":L[Math.floor(r()*L.length)]);}t+=W;}
        t+=r()*size*.4;}}
  };
  // clothes on a rail, seen from the side of the shoulders
  const clothes=(w,a,b,top,d,{pal="wear",long=.75,seed=1,depth=.5}={})=>{const r=hk.rng(seed*77+3),L=PAL[pal];box(w,a,b,top+.05,top+.075,d-.012,d+.012,"#c9ccca");
    let t=a+.05,c=L[0];while(t<b-.06){if(r()<.34)c=L[Math.floor(r()*L.length)];const l=long*(.82+r()*.3),k=.035+r()*.03;box(w,t,t+k,top-l,top,d-depth/2,d+depth/2,c);box(w,t+.004,t+k-.004,top-l*.42,top+.012,d+depth/2,d+depth/2+.06,c);t+=k+.012+r()*.02;}};
  // leaves of a potted plant: small lozenges, dark inside, lighter where the light falls
  const leaves=(w,t,d,y0,y1,rad,n,seed=1)=>{const r=hk.rng(seed*19+5),N=(a,k)=>a.map((v,i)=>v+k[i]);for(let i=0;i<n;i++){const u=r()*6.283,f=r(),q=rad*Math.sqrt(r())*(1-.55*Math.abs(f-.45)),y=y0+f*(y1-y0),c=w.at(t+q*Math.cos(u),y,d+q*Math.sin(u)),e=r()*6.283,l=.05+r()*.05,k=l*.42,A=[Math.cos(e)*l,-l*(.2+r()*.7),Math.sin(e)*l],B=[-Math.sin(e)*k,k*(r()-.3),Math.cos(e)*k],m=v=>v.map(x=>-x),o=.35+.65*q/rad*(.6+.4*f);
    const P4=[N(c,A),N(c,B),N(c,m(A)),N(c,m(B))],tone=[o*.8,o,o*1.1,o*.9],C0=["#3a6b2a","#4f8434","#2a4d20","#6c9c42"][Math.floor(r()*4)];quad(P4,C0,tone);quad([P4[3],P4[2],P4[1],P4[0]],C0,[tone[3],tone[2],tone[1],tone[0]]);}};
  // round things: baskets, pots, drums
  const tub=(w,t,d,y0,y1,r0,r1,color,top)=>{const n=12,p=(i,r,y)=>w.at(t+r*Math.cos(i/n*6.2832),y,d+r*Math.sin(i/n*6.2832));
    for(let i=0;i<n;i++){const s=.68+.32*Math.max(0,Math.sin((i+.5)/n*6.2832));quad([p(i+1,r0,y0),p(i,r0,y0),p(i,r1,y1),p(i+1,r1,y1)],color,[s*.75,s*.75,s,s]);if(top){const c=w.at(t,y1,d);quad([p(i+1,r1,y1),p(i,r1,y1),c,c],top,.9);}}};
  const finish=()=>{
    const skin=new T.MeshBasicMaterial({vertexColors:true,color:new T.Color(.62,.585,.53)}),g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(P,3));g.setAttribute("color",new T.Float32BufferAttribute(C,3));g.computeVertexNormals();
    const m=new T.Mesh(g,skin);m.name="star-house_rooms";group.add(m);
    const q=new T.BoxGeometry(1,1,1),n=q.attributes.normal;q.setIndex([...q.index.array].filter((_,i)=>i<30));q.clearGroups();const c=[];for(let i=0;i<n.count;i++){const t=n.getY(i)>.5?1.1:n.getY(i)<-.5?.45:n.getZ(i)>.5?1:n.getZ(i)<-.5?.6:.72;c.push(t,t,t);}q.setAttribute("color",new T.Float32BufferAttribute(c,3));
    const M=new T.InstancedMesh(q,skin,BOX.length),o=new T.Object3D();BOX.forEach(([x,y,z,w,h,d,a,k],i)=>{o.position.set(x,y,z);o.rotation.set(0,a,0);o.scale.set(w,h,d);o.updateMatrix();M.setMatrixAt(i,o.matrix);M.setColorAt(i,col.set(k));});M.name="star-house_goods";group.add(M);
    return {boxes:BOX.length};
  };

  // ---- brushed metal: soft upright bands, a fine upright grain, joints, and the light of the lamps above
  // beams: [x, y, width, length, lean, colour, strength], fractions of the sheet; joints: x or {y}
  const metal=(seed,W,H,base,{light="#ffffff",dark="#000000",bands=16,joints=[],beams=[],strength=1,shade=.35,grain=1}={})=>hk.canvas(W,H,(c,w,h)=>{
    const r=hk.rng(seed*53+1);c.fillStyle=base;c.fillRect(0,0,w,h);
    const hex=(v,a)=>v+Math.round(Math.max(0,Math.min(1,a))*255).toString(16).padStart(2,"0");
    for(let i=0;i<bands;i++){const x=r()*w,b=w*(.05+r()*.13),g=c.createLinearGradient(x-b,0,x+b,0),v=r()<.5?light:dark,a=(.04+r()*.13)*strength;g.addColorStop(0,hex(v,0));g.addColorStop(.5,hex(v,a));g.addColorStop(1,hex(v,0));c.fillStyle=g;c.fillRect(x-b,0,2*b,h);}
    let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,hex(dark,shade));g.addColorStop(.45,hex(dark,0));g.addColorStop(1,hex(light,.08));c.fillStyle=g;c.fillRect(0,0,w,h);
    for(const [x,y,bw,bl,lean,color,a] of beams){c.save();c.translate(x*w,y*h);c.rotate(lean);c.scale(bw*h,bl*h);g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,hex(color,a));g.addColorStop(.35,hex(color,a*.62));g.addColorStop(1,hex(color,0));c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();}
    for(let i=0;i<w*1.6;i++){c.fillStyle=r()<.5?hex("#ffffff",.035*grain):hex("#000000",.04*grain);const y=r()*h*.6;c.fillRect(r()*w,y,1,h*(.2+r()*.8));}
    for(const j of joints){c.fillStyle="#1a1512b0";if(typeof j==="number"){c.fillRect(j*w-1,0,2,h);c.fillStyle="#ffffff30";c.fillRect(j*w+1,0,1,h);}else{c.fillRect(0,j.y*h-1,w,2);c.fillStyle="#ffffff30";c.fillRect(0,j.y*h+1,w,1);}}
  });
  const painted=(map,glow=.4,rough=.35,metalness=.1)=>std("#ffffff",rough,metalness,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:glow});

  // ---- the star: [x, y, width of the line] on the tracing, 0–1 across and down
  const LINE=[[.228,.885,11],[.205,.82,16],[.25,.735,19],[.18,.76,10],[.125,.88,9],[.165,.985,21],[.31,.89,15],[.4,.7,10],[.455,.49,9],[.47,.28,9],[.46,.1,11],[.4,.03,19],[.335,.09,17],[.38,.19,10],[.485,.29,9],[.68,.51,9],[.85,.645,12],[.94,.665,20],[.93,.6,15],[.75,.525,10],[.52,.49,9],[.29,.49,9],[.1,.52,7],[.03,.565,15],[.04,.6,19],[.14,.565,14],[.31,.47,10],[.5,.35,9],[.69,.235,9],[.86,.11,11],[.925,.025,13],[.87,.03,12],[.77,.14,11],[.69,.245,10],[.59,.4,10],[.5,.57,10],[.43,.77,5]];
  const mark=(c,x,y,w,h,color,fat=1)=>{c.strokeStyle=color;c.lineCap="round";const n=LINE.length,at=i=>LINE[Math.max(0,Math.min(n-1,i))];
    for(let i=0;i<n-1;i++){let last=null;for(let k=0;k<=9;k++){const u=k/9,q=[0,1,2].map(m=>{const [a,b,e,f]=[at(i-1)[m],at(i)[m],at(i+1)[m],at(i+2)[m]];return .5*(2*b+(e-a)*u+(2*a-5*b+4*e-f)*u*u+(3*b-a-3*e+f)*u*u*u);});
      if(last){c.lineWidth=Math.max(1,(q[2]+last[2])/2*h/900*fat);c.beginPath();c.moveTo(x+last[0]*w,y+last[1]*h);c.lineTo(x+q[0]*w,y+q[1]*h);c.stroke();}last=q;}}};
  return {box,quad,shell,shelves,clothes,tub,leaves,finish,metal,painted,mark};
};
