// Close range only: surfaces, weathering, falling and rising water of 1881 Heritage. Photographs by their number in shots/heritage/refs.
// Drawings and parts the distant model does without; called before anything is built.
window.heritagePaints=k=>{
  const {m,mat,tex,box,beam,v,lerp,random}=k,map=false;
  m.louvre=mat("#ffffff",.65,{map:tex(64,256,(g,w,h)=>{g.fillStyle="#7a4530";g.fillRect(0,0,w,h);for(let y=0;y<h;y+=8){g.fillStyle="#4d2a1c";g.fillRect(6,y,w-12,3);g.fillStyle="#8d5640";g.fillRect(6,y+3,w-12,2);}
    g.fillStyle="#6a3a27";for(const y of [0,120,244])g.fillRect(0,y,w,12);},false)});
  // What shows through the tall glass on Canton Road: a dim shop with lamps, cabinets and a lit back wall.
  m.shops=[0,1,2].map(n=>{const map=tex(384,512,(g,w,h)=>{
    const rng=random(60+n);g.scale(w,h);g.fillStyle=["#2c2621","#23262a","#33291f"][n];g.fillRect(0,0,1,1);
    const b=g.createLinearGradient(0,.3,0,1);b.addColorStop(0,"rgba(190,150,100,.12)");b.addColorStop(1,"rgba(214,176,122,.5)");g.fillStyle=b;g.fillRect(.18,.42,.64,.5);
    for(let i=0;i<5;i++){g.fillStyle="rgba(20,14,10,.55)";g.fillRect(.18+i*.16,.42,.012,.5);g.fillStyle="rgba(240,215,170,.35)";g.fillRect(.21+i*.16,.6,.1,.008);g.fillRect(.21+i*.16,.7,.1,.008);}
    for(let i=0;i<9;i++){const x=.1+.8*rng(),y=.2+.22*rng(),s=g.createRadialGradient(x,y,.002,x,y,.05);s.addColorStop(0,"rgba(255,236,200,.95)");s.addColorStop(1,"rgba(255,220,160,0)");g.fillStyle=s;g.fillRect(x-.05,y-.05,.1,.1);}
    g.fillStyle="#17120e";g.fillRect(0,.92,1,.08);
    // Sky and the block across the road in the upper glass, a little different in every arch.
    const r=g.createLinearGradient(0,0,.5+.2*n,.5);r.addColorStop(0,`rgba(170,190,205,${.4-.1*n})`);r.addColorStop(.5,`rgba(150,165,175,${.08+.08*n})`);r.addColorStop(1,"rgba(150,165,175,0)");g.fillStyle=r;g.fillRect(0,0,1,.6);
  },false);map.wrapS=map.wrapT=k.T.RepeatWrapping;map.repeat.set(1/5.4,1/6.9);return mat("#ffffff",.22,{map,metalness:.1,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.18});});
  // Shopfronts of the arcades: thin black frames, a plain fascia where the shop has its name, and a pair of doors.
  k.shopfront=(f,h,d,doors)=>{
    const w=f.w-1.1,bar=(u,y,a,b,c=.07)=>f.box(m.black,u,y,d+.05,a,b,c);
    bar(0,.06,w,.12);bar(0,2.16,w,.07);for(const u of [-w/2,-.92,.92,w/2])bar(u,h/2,.06,h);
    // Lit windows on both sides of bronze double doors, in turn with bays of plain glass (24.jpg, 28.jpg).
    const side=w/2-1.06,n=Math.abs(Math.round(f.at(0,0,0).x*3))%4;
    for(const s of [-1,1])f.box(m.warms[(n+(s>0?1:0))%4],s*(w/2+.92)/2,1.14,d+.03,side,1.86,.03);
    if(doors)for(const s of [-1,1]){const b=(x,y,q,r)=>f.box(m.doorBronze,s*x,y,d+.08,q,r,.08);b(.05,1.1,.09,2.1);b(.87,1.1,.1,2.1);b(.46,2.05,.86,.12);b(.46,.16,.86,.3);b(.46,1.1,.76,.05);b(.33,1.1,.03,1.9);b(.6,1.1,.03,1.9);f.box(m.gold,s*.14,1.1,d+.15,.025,.7,.03);}
  };
  m.doorBronze=mat("#5a4427",.45,{metalness:.3});
  k.mullions=(f,y,h)=>{const n=Math.max(2,Math.round(f.w/1.9));for(let i=0;i<=n;i++)f.box(m.black,(i/n-.5)*(f.w-.1),y+h/2,.03,.05,h,.06);};
  // Lit shop windows in four arrangements: panelled back wall, lamps, shelves, plinths, a curtain. No goods or names are copied.
  m.warms=[0,1,2,3].map(n=>{
    const rng=random(80+n),shown=tex(384,512,(g,w,h)=>{
      g.scale(w,h);const back=["#6e5236","#4c4038","#7b6a58","#3d352f"][n];g.fillStyle=back;g.fillRect(0,0,1,1);
      for(let i=0;i<6;i++){g.fillStyle=`rgba(${rng()<.5?"255,235,200":"20,12,6"},${.05+.08*rng()})`;g.fillRect(i/6,0,1/6,.84);g.fillStyle="rgba(20,12,6,.4)";g.fillRect(i/6,0,.006,.84);}
      for(let i=0;i<4;i++){const x=.14+i*.24,s=g.createRadialGradient(x,.06,.01,x,.2,.34);s.addColorStop(0,"rgba(255,222,165,.85)");s.addColorStop(1,"rgba(255,222,165,0)");g.fillStyle=s;g.fillRect(0,0,1,.84);g.fillStyle="#fff3d8";g.fillRect(x-.018,.03,.036,.012);}
      if(n%2)for(let i=0;i<9;i++){g.fillStyle=i%2?"#cfc3b2":"#b9ab98";g.fillRect((n===1?0:.74)+i*.029,.05,.03,.8);}
      // A framed portrait, a pendant lamp, one shelf, and busts and rings on pale stands before them.
      const px=[.2,.64,.36,.5][n];g.fillStyle="#1d1713";g.fillRect(px-.13,.2,.26,.36);g.fillStyle="#a99a86";g.fillRect(px-.115,.213,.23,.334);
      g.fillStyle="#5b473a";g.beginPath();g.ellipse(px,.33,.045,.055,0,0,7);g.fill();g.beginPath();g.ellipse(px,.53,.1,.13,0,Math.PI,0);g.fill();
      const lx=px>.45?.2:.8;g.fillStyle="#2a211a";g.fillRect(lx-.003,0,.006,.16);const glow=g.createRadialGradient(lx,.2,.01,lx,.2,.2);glow.addColorStop(0,"rgba(255,232,190,.95)");glow.addColorStop(.25,"rgba(255,214,150,.45)");glow.addColorStop(1,"rgba(255,214,150,0)");g.fillStyle=glow;g.fillRect(lx-.2,0,.4,.4);g.fillStyle="#f6e6c4";g.beginPath();g.ellipse(lx,.19,.06,.03,0,0,7);g.fill();
      g.fillStyle="#2b2019";g.fillRect(lx-.15,.46,.3,.012);for(let i=0;i<4;i++){g.fillStyle=["#c9b48c","#3b4247","#d9cdb8","#7b5a3c"][(i+n)%4];g.beginPath();g.ellipse(lx-.11+i*.07,.44,.02,.022,0,0,7);g.fill();}
      for(let i=0;i<3;i++){
        const x=.2+.3*i+.05*(rng()-.5),H=.09+.1*rng(),s=g.createLinearGradient(x-.08,0,x+.08,0);s.addColorStop(0,"#efe7da");s.addColorStop(.7,"#cfc3b1");s.addColorStop(1,"#8f8271");
        g.fillStyle="rgba(15,10,6,.35)";g.beginPath();g.ellipse(x+.02,.85,.11,.02,0,0,7);g.fill();g.fillStyle=s;g.fillRect(x-.08,.85-H,.16,H);g.fillStyle="#f7f1e6";g.beginPath();g.ellipse(x,.85-H,.08,.014,0,0,7);g.fill();
        g.fillStyle="#2a2320";g.beginPath();g.moveTo(x-.045,.85-H);g.quadraticCurveTo(x-.05,.79-H,x-.015,.775-H);g.lineTo(x-.012,.745-H);g.lineTo(x+.012,.745-H);g.lineTo(x+.015,.775-H);g.quadraticCurveTo(x+.05,.79-H,x+.045,.85-H);g.fill();g.strokeStyle="#e9d39a";g.lineWidth=.005;g.beginPath();g.arc(x,.775-H,.024,.2,2.94);g.stroke();
      }
      g.fillStyle="#241c16";g.fillRect(0,.84,1,.16);g.fillStyle="rgba(255,225,180,.25)";g.fillRect(0,.84,1,.012);
    },false);
    return mat("#777777",.4,{map:shown,emissive:"#ffffff",emissiveMap:shown,emissiveIntensity:.3});
  });
  m.belt=mat("#a3a7a8",.5,{metalness:.2});
  k.belt=(p,f,y0,y1,l)=>{
    const n=Math.round((y1-y0)/.2);
    for(let i=0;i<n;i++){const t=(i+.5)/n,q=f.at(0,lerp(y0,y1,t)+.06,l*t);box(p,m.belt,q.x,q.y,q.z,.96,.2,l/n,f.a);box(p,m.black,q.x,q.y+.101,q.z,.94,.004,.025,f.a);}
    // Handrails turn over in a half circle at both landings.
    for(const s of [-1,1])for(const [y,d,e] of [[y0,-.6,-1],[y1,l+.5,1]])for(let i=0;i<7;i++){const at=i=>{const a=Math.PI*i/7;return f.at(s*.6,y+.54+.4*Math.cos(a),d+e*.4*Math.sin(a));};beam(p,m.black,at(i),at(i+1),.07,.09);}
  };
  // Chinese roofs: half-round rolls 0.31 m apart, bedded in pale mortar, from ridge to eaves (57.jpg, 82.jpg).
  m.roll=mat("#ab877f",.9);m.rollWhite=mat("#b08c83",.9);
  k.rolls=(p,[a,b,c,d],h,r,mid,hip,turn)=>{
    const P=(x,y,z)=>turn?v(z,y,x):v(x,y,z),one=(s,t)=>{if(s.distanceTo(t)>.3)k.beam(p,turn?m.rollWhite:m.roll,s,t,.14,.1);};
    const n=Math.round((b-a)/.31),depth=mid-c;
    for(let i=0;i<=n;i++){const x=lerp(a+.08,b-.08,i/n),t=hip?Math.min(1,(x-a)/hip,(b-x)/hip):1;for(const e of [c,d])one(P(x,h+.04,e),P(x,lerp(h,r,t)+.04,lerp(e,mid,t)));}
    if(hip){const u=Math.round((d-c)/.31);for(let i=1;i<u;i++){const z=lerp(c,d,i/u),t=1-Math.abs(z-mid)/depth;for(const [e,s] of [[a,1],[b,-1]])one(P(e,h+.04,z),P(e+s*hip*t,lerp(h,r,t)+.04,z));}}
  };
  // Inside the glass entrance: a stone floor, a stair along the brick wall and a gallery (51.jpg, 82.jpg).
  k.hall=(p,Q)=>{
    const [[x,z],[X,Z0]]=Q([[19,66.6],[23.9,61]]);
    k.flat(p,m.pave2,Q([[15.5,66.9],[15.5,63],[18.7,60.1],[24.2,60.1],[24.2,66.9]]),.03);
    for(let i=0;i<18;i++)box(p,m.steps,X-.75,.09+i*.175,lerp(z-.6,Z0+1.2,(i+.5)/18),1.4,.1,.36);
    for(const s of [-1.45,-.05]){beam(p,m.steel,v(X+s,0,z-.6),v(X+s,3.15,Z0+1.2),.05,.26);beam(p,m.steel,v(X+s,1,z-.6),v(X+s,4.15,Z0+1.2),.05,.05);}
    // Golden fretwork panels stand behind the glass above the doors; a grid ceiling and low showcases (24.jpg, 28.jpg).
    m.fret=k.mat("#ffffff",.5,{map:tex(512,512,(g,w,h)=>{g.fillStyle="#241c15";g.fillRect(0,0,w,h);g.strokeStyle="#6b5534";for(const [o,l] of [[0,4],[8,2]]){g.lineWidth=l;g.beginPath();for(let i=-16;i<32;i++){g.moveTo(i*32+o,0);g.lineTo(i*32+o+h,h);g.moveTo(i*32+o,h);g.lineTo(i*32+o+h,0);}g.stroke();}g.fillStyle="#8b6f42";g.fillRect(0,0,26,h);g.fillRect(w-26,0,26,h);})});
    {const f=k.between(p,...Q([[18.4,60.5],[15.7,62.95]]));f.box(m.fret,.3,4.65,-.1,2.3,2.7,.08);for(const u of [-1.55,1.75])f.box(m.gold,u,3,-.1,.3,6,.1);}
    {const f=k.between(p,...Q([[15.75,63.2],[15.75,66.8]]));f.box(m.fret,0,4.5,-.1,2.2,2.9,.08);for(const u of [-1.5,1.5])f.box(m.gold,u,3,-.1,.26,6,.1);}
    for(let i=0;i<24;i++)box(p,m.wood,lerp(16.4,24,i/23),5.85,lerp(Z0,z,.5)+(i<12?.6:1),.05,.16,z-Z0-(i<12?1.6:2));
    for(const [u,q] of [[17.2,1.5],[19.4,1.5],[18.3,3]]){box(p,m.woodEdge,u,.45,z-q,1.2,.9,.6);box(p,m.glass,u,1.08,z-q,1.16,.34,.56);}
    for(let i=0;i<6;i++)k.sphere(p,m.opal,17+i*1.2,4.9-.35*(i%2),z-2,.13);
    // The second shop door in the west pane, white panels beside it (56.jpg).
    const w=k.between(p,...Q([[15.4,62.9],[15.4,67]]));box(p,m.dark,...Object.values(w.at(0,2.62,.08)),1.9,.1,.1,w.a);
    for(const s of [-1,1]){w.box(m.dark,s*.92,1.3,.08,.08,2.6,.1);w.box(m.glass,s*.45,1.3,.06,.84,2.5,.03);w.box(m.steel,s*.1,1.3,.13,.04,1,.05);w.box(m.white,s*1.45,1.3,.07,.7,2.4,.05);}
  };
  k.corbel=(f,rim)=>{
    for(const s of [-1,1]){const q=[[s*.17,rim-2.15,-.38],[s*.17,rim-1.95,-.1],[s*.17,rim-1.08,.52],[s*.17,rim-1.08,-.2]];f.quad(m.curveTrim,s>0?q:q.toReversed());}
    f.quad(m.curveTrim,[[-.17,rim-1.95,-.1],[.17,rim-1.95,-.1],[.17,rim-1.08,.52],[-.17,rim-1.08,.52]]);f.quad(m.curveTrim,[[-.17,rim-2.15,-.38],[.17,rim-2.15,-.38],[.17,rim-1.95,-.1],[-.17,rim-1.95,-.1]]);
  };
  // Long brackets carry the cornice of the tower, and two scrolls the hood of its door (15.jpg).
  k.dentils=(tower,tx,tz,r,y)=>{for(let i=0;i<40;i++){const t=(i+.5)*k.tau/40,f=k.frame(tower,tx+r*Math.sin(t),tz+r*Math.cos(t),t);f.box(m.trim,0,y+.12,.16,.17,.26,.36);f.box(m.trim,0,y-.12,.08,.15,.26,.22);f.box(m.trim,0,y-.32,.03,.13,.16,.14);}};
  k.brackets=(f,y)=>{for(const s of [-1,1])k.scroll(f,m.trim,s*1.08,y+3.84,.3,.3,.85,.46);};
  k.rose=(g,poly,INK)=>{const tau=k.tau;
      g.translate(-2.4,1.9);for(let i=0;i<8;i++){const a=i*tau/8,r=i%2?.62:1.05;poly([[0,0],[r*.3*Math.cos(a+.35),r*.3*Math.sin(a+.35)],[r*Math.cos(a),r*Math.sin(a)]],INK);}g.strokeStyle=INK;g.lineWidth=.06;for(const r of [.72,.8]){g.beginPath();g.arc(0,0,r,0,tau);g.stroke();}
  };
  k.hearts=(g,zc,GREY)=>{
    for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){g.save();g.translate(a*1.75,zc+b*1.75);g.rotate(Math.atan2(b,a));for(const r of [1,.6]){g.strokeStyle=GREY;g.lineWidth=.11;g.beginPath();g.moveTo(-.85*r,0);g.bezierCurveTo(-.2*r,-1.2*r,1.1*r,-.9*r,.6*r,0);g.bezierCurveTo(1.1*r,.9*r,-.2*r,1.2*r,-.85*r,0);g.stroke();}g.restore();}
  };
  // Mouldings of the two basins (25.jpg).
  k.basin=[[[.3,0],[.3,.16],[.24,.2],[.2,.27],[.08,.33],[.04,.36],[0,.44],[0,.66],[.05,.7],[.13,.76],[.17,.84],[.17,.93],[.12,.98],[-.6,1],[-.62,.98],[-.62,.7]],
    [[.1,.7],[.1,.86],[.04,.92],[0,1],[0,1.24],[.05,1.29],[.14,1.36],[.18,1.44],[.18,1.53],[.13,1.58],[-.43,1.6],[-.45,1.58],[-.45,1.4]]];
  k.gablets=(fire,[a,b,c,d],h,r,mid,q)=>{
    // Small white gables just under the ends of the ridge (43.jpg, 14.jpg).
    for(const s of [-1,1]){
      const e=s<0?a+q:b-q,x=e+s*1.15,t=1-1.15/q,y0=lerp(h,r,t),half=(d-c)/2*(1-t),top=v(x,r+.02,mid),n0=v(x,y0+.06,mid-half),s0=v(x,y0+.06,mid+half),tri=[n0,s0,top];
      k.face(fire,m.trim,s<0?tri:tri.toReversed());for(const [g,z0] of [[n0,-1],[s0,1]]){const w=[v(e,r+.02,mid),top,g];k.face(fire,m.tilePale,(z0<0)===(s<0)?w.toReversed():w);beam(fire,m.shade,top,g,.2,.2);}
      beam(fire,m.shade,v(e,r,mid),top,.24,.22);
    }
  };
  k.wing=(links,o1,h1,Q,sash)=>{
    const {sweep,between}=k;
      sweep(links,m.trim,o1,[[0,h1-.12],[.42,h1-.08],[.46,h1+.12],[0,h1+.16]],{closed:true});sweep(links,m.trim,o1,[[0,2.42],[.06,2.44],[.06,2.66],[0,2.68]],{closed:true});
      const n=between(links,...Q([[24.4,59.9],[20.2,59.9]])),e=between(links,...Q([[20.2,59.9],[20.2,62.2]]));
      sash(n,-.9,3.35,.85,1.5);sash(e,0,3.35,.95,1.5);n.box(m.trim,.35,2.86,.03,.2,.46,.08);
      sash(n,-.75,.35,.95,1.95,{door:true,plain:true});sash(n,1.05,1.0,.7,1.25,{plain:true});for(const q of [-1,1])n.box(m.wood,-.75+q*.24,1.32,.05,.44,1.9,.08);
  };
  // Threads of water fall at both ends of the canopy (01.jpg).
  m.velvet=mat("#2a1914",.95);m.display=mat("#e6dfd2",.6);m.salon=m.shopfront.clone();m.bronze=mat("#a98d63",.42,{metalness:.2});m.post=mat("#6f6a5e",.45,{metalness:.2});
  m.sheet=mat("#e8f0f0",.35,{transparent:true,opacity:.5,depthWrite:false});
  k.falls=(p,B,s,G)=>{for(let j=0;j<26;j++){const a=B(s*lerp(.42,.9,j/25));beam(p,m.sheet,v(a[0],G-1,a[1]+.2),v(a[0],.02,a[1]+.24),.009);}};
  // Two raised mouldings run round every arch, the outer one higher (44.jpg, 47.jpg).
  k.mould=(f,mm,P,t,o,ring,d)=>{
    const edge=(r,a,b)=>{const [x0,h0]=P(t,r),[x1,h1]=P(o,r);f.quad(mm,[[x0,h0,b],[x1,h1,b],[x1,h1,a],[x0,h0,a]]);};
    edge(0,d+.05,d);edge(ring,d,d+.1);edge(ring*.62,d+.1,d+.05);
    const [x0,h0]=P(t,ring*.62),[x1,h1]=P(o,ring*.62),[a0,b0]=P(t,ring),[a1,b1]=P(o,ring);f.quad(mm,[[x0,h0,d+.1],[x1,h1,d+.1],[a1,b1,d+.1],[a0,b0,d+.1]]);
  };
  // A bracket cut as a scroll, wide at the top, with flutes down its face (44.jpg, 15.jpg). y is its top, h its height.
  k.scroll=(f,mm,u,y,d,w,h,out)=>{
    const side=[[0,.86],[.1,.92],[.2,.8],[.34,.52],[.52,.36],[.7,.38],[.82,.55],[.93,.5],[1,.28]],W=e=>w/2*(1-.3*e),n=5;
    f.box(mm,u,y+h*.05,d+out*.5,w*1.3,h*.12,out*1.15);
    for(let i=1;i<side.length;i++){
      const [a,p]=side[i-1],[b,q]=side[i];
      for(let j=0;j<n;j++){const cut=j%2?-.06*w:0,x=e=>lerp(-1,1,(j+e)/n),z=(e,c)=>d+out*c+cut;
        f.quad(mm,[[u+x(0)*W(b),y-h*b,z(0,q)],[u+x(1)*W(b),y-h*b,z(1,q)],[u+x(1)*W(a),y-h*a,z(1,p)],[u+x(0)*W(a),y-h*a,z(0,p)]]);}
      f.quad(mm,[[u+W(b),y-h*b,d+out*q],[u+W(b),y-h*b,d-.05],[u+W(a),y-h*a,d-.05],[u+W(a),y-h*a,d+out*p]]);
      f.quad(mm,[[u-W(b),y-h*b,d-.05],[u-W(b),y-h*b,d+out*q],[u-W(a),y-h*a,d+out*p],[u-W(a),y-h*a,d-.05]]);
    }
  };
  k.console=(f,u,y,d)=>k.scroll(f,m.trim,u,y+.2,d+.04,.3,.52,.2);
  // Round windows of the time ball tower: four square stones on the frame, a cross of timber behind (15.jpg).
  k.eye=(f,y)=>{for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])f.box(m.trim,a*.56,y+b*.56,.06,a?.24:.26,a?.26:.24,.2);
    for(let i=0;i<22;i++){const t=i*k.tau/22,o=(i+1)*k.tau/22,q=(e,z)=>[.36*Math.cos(e),y+.36*Math.sin(e),z];f.quad(m.trim,[q(o,-.12),q(t,-.12),q(t,.12),q(o,.12)]);}
    f.box(m.wood,0,y,.05,.05,.72,.03);f.box(m.wood,0,y,.05,.72,.05,.03);};
  // Shell between two volutes, over the pier where each end pavilion meets the verandahs (03.jpg).
  k.crest=(p,x,y,z)=>{const flat=new k.T.Quaternion().setFromEuler(new k.T.Euler(Math.PI/2,0,0)),put=(dx,dy,r,t,o=0)=>k.inst(p,k.drum,m.trim,v(x+dx,y+dy,z+o),v(r,t,r),flat);
    box(p,m.trim,x,y+.18,z,2.3,.36,.6);put(0,.92,.62,.3);put(0,.92,.46,.4);for(let i=0;i<11;i++){const a=Math.PI*(i-.5)/10;beam(p,m.trim,v(x+.12*Math.cos(a),y+.92+.12*Math.sin(a),z+.21),v(x+.58*Math.cos(a),y+.92+.58*Math.sin(a),z+.19),.08,.07);}
    for(const q of [-1,1]){put(q*.86,.56,.3,.34);put(q*.86,.56,.16,.42);put(q*.86,.56,.07,.48);}k.sphere(p,m.trim,x,y+1.6,z,.13);};
  // Windows by the fountain: a dark room, curtains, a hanging lamp and a small white case, each arranged differently (23.jpg).
  k.showcase=(f,u,i)=>{const lift=[0,.12,-.08,.2,.05][i%5],y=1.28+lift;f.box(m.velvet,u,1.7,-.2,1.42,2.6,.04);for(const s of [-1,1])f.box(m.wood,u+s*.58,1.9,-.17,.26,2.2,.05);
    f.box(m.display,u,y,-.1,1.04,.78,.12);f.box(m.warms?.[i%4]??m.warm,u,y-.05,-.03,.86,.5,.02);
    if(i%3!==1){for(const [r,h] of [[.2,2.62],[.16,2.46],[.1,2.32]])k.cyl(f.p,m.opal,f.at(u,0,-.1).x,h,f.at(u,0,-.1).z,r*.7,.09);f.box(m.gold,u,2.8,-.1,.02,.3,.02);}
    else f.box(m.opal,u,2.72,-.12,1.1,.05,.06);};
  k.lattice=(p,f,e)=>{for(const y of [2.2,3.8,5.4])for(let u=-e;u<e-.5;u+=1.6){const a=Math.min(1.6,e-u);beam(p,m.silver,f.at(u,y,.03),f.at(u+a,y+1.5,.03),.035);beam(p,m.silver,f.at(u+a,y,.03),f.at(u,y+1.5,.03),.035);}};
  m.joint=mat("#85796d",.95);
  // Taller corner piers with a ball close the row (67.jpg).
  k.piers=(p,line,yb,top)=>{for(const [x,z] of [line[0],line.at(-1)]){box(p,m.stoneTrim,x,(yb+top+1.7)/2,z,1.5,top+1.7-yb,1.7);box(p,m.stoneTrim,x,top+1.8,z,1.8,.24,2);k.sphere(p,m.stoneTrim,x,top+2.5,z,.56);}};
  // The lowest steps bow out towards the piazza (07.jpg).
  k.bow=(p,z1,G,rise)=>{for(let j=0;j<3;j++){const d=.95-.32*j,q=Array.from({length:15},(_,i)=>{const t=i/7-1;return [.2+t*1.62,z1+d*(1-t*t)];});k.solid(p,m.steps,m.steps,[...q,[1.82,z1-.1],[-1.42,z1-.1]],G+rise*j,G+rise*(j+1)+.004);}};
  // Canton Road: voussoirs radiate from each arch, a console and a black lantern on every pier (33.jpg, 67.jpg).
  k.archRing=(f,yb)=>{
    k.scroll(f,m.stoneTrim,0,yb+8,.16,.72,1.35,.42);
    k.archBay(f,m.stoneTrim,m.stoneTrim,0,6.2,yb+3.9,yb+7.2,{open:5.75,spring:yb+4.1,rise:2.87,d:.12,thick:.12,ring:.12,key:0,impost:false});
    for(let i=0;i<=16;i++){const t=Math.PI*i/16,q=r=>f.at(r*Math.cos(t),yb+4.1+r*Math.sin(t),.1);beam(f.p||k.group("heritage_1881_canton_road"),m.joint,q(2.9),q(3.42),.016,.115);}
    for(const s of [-1,1]){
      const u=s*(f.w/2-.72);k.scroll(f,m.stoneTrim,u,yb+7.5,.42,.56,2.1,.5);for(const [h,w,d] of [[7.62,1.02,.62],[8.3,1.12,.5],[8.95,1.06,.56],[9.7,1.3,1]])f.box(m.stoneTrim,u,yb+h,.2,w,h>9?.3:.2,d+.3);
      f.box(m.black,u,yb+3.15,.52,.05,.05,.4);f.box(m.black,u,yb+2.86,.72,.2,.06,.2);f.box(m.opal,u,yb+2.64,.72,.1,.36,.1);for(const a of [-.08,.08])for(const e of [-.08,.08])f.box(m.black,u+a,yb+2.64,.72+e,.03,.4,.03);
      f.box(m.black,u,yb+2.42,.72,.2,.06,.2);
    }
    for(const u of [-3,-1,1,3])f.cyl(m.steel,u,yb+.5,3.1,.05,1);
    k.pot(k.group("heritage_1881_canton_road"),f.at(f.w/2,0,1.5).x,yb,f.at(f.w/2,0,1.5).z,.5);
  };
  // Broken lane line on the strip of carriageway (67.jpg).
  m.mark=mat("#d9d9d4",.8);
  k.road=(line,h)=>{
    const p=k.streets;for(let i=1;i<line.length;i++){
      const [a,b]=[line[i-1],line[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/5)),y=t=>lerp(h[i-1],h[i],t)*.57+.012;
      for(let j=0;j<n;j++){const t=(j+.3)/n,o=(j+.75)/n;beam(p,m.mark,v(lerp(a[0],b[0],t),y(t),lerp(a[1],b[1],t)),v(lerp(a[0],b[0],o),y(o),lerp(a[1],b[1],o)),.1,.012);}
    }
  };
  k.slabs=(g,X0,X1,Z0,Z1)=>{const rng=random(25);
      // Slabs of 0.9 by 0.6 m, each a tone apart, with fine open joints and old water marks.
      let r=0;for(let z=Z0;z<Z1;z+=.6,r++)for(let x=X0-(r%2)*.45;x<X1;x+=.9){const t=rng();g.fillStyle=t<.5?`rgba(60,48,40,${t*.27})`:`rgba(255,248,238,${(t-.5)*.3})`;g.fillRect(x,z,.9,.6);g.fillStyle="rgba(70,62,56,.34)";g.fillRect(x,z,.9,.012);g.fillRect(x,z,.012,.6);}
      for(let i=0;i<460;i++){const x=lerp(X0,X1,rng()),z=lerp(Z0,Z1,rng()),r=.3+rng()*1.7,s=g.createRadialGradient(x,z,0,x,z,r);s.addColorStop(0,`rgba(62,56,52,${.07+.17*rng()})`);s.addColorStop(1,"rgba(62,56,52,0)");g.fillStyle=s;g.fillRect(x-r,z-r,2*r,2*r);}
  };
};
window.heritageClose=k=>{
  const {T,hk,m,mat,v,root,lerp,tau,random,beam,sphere,group,fittings,streets,L,Z}=k;
  // Ashlar in running bond: a dark sunk joint, a lit lower edge, each block its own tone. Works on curved walls,
  // where the course is measured along the wall by its own uv.
  const noise=`uniform mat4 hkLocal;float hkNoise(vec2 p);
    float cell(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),f.x),mix(hkNoise(i+vec2(0,1)),hkNoise(i+vec2(1,1)),f.x),f.y);}
    vec2 onWall(vec3 p,vec3 q){vec3 n=floor(normalize((hkLocal*vec4((vec4(q,0.)*viewMatrix).xyz,0.)).xyz)*400.+.5)/400.;float l=length(n.xz);return l<.5?p.xz:vec2(dot(p.xz,vec2(n.z,-n.x)/l),p.y);}`;
  const ashlar=(mat,w,h,{joint=.012,tone=.1,rock=0,axis="",speck=0,stain=0}={})=>hk.shader(mat,"h1881-ashlar-"+[w,h,joint,tone,rock,speck,stain,axis.length],`{
      vec2 p=${axis||"onWall(hkPos,vNormal)"},s=vec2(${w.toFixed(3)},${h.toFixed(3)}),q=p/s;q.x+=mod(floor(q.y),2.)*.5;vec2 c=floor(q),f=fract(q);
      float px=max(length(fwidth(p)),1e-4),near=1.-smoothstep(.004,.03,px);vec2 e=min(f,1.-f)*s;float d=min(e.x,e.y);
      float j=1.-smoothstep(${joint.toFixed(3)},${joint.toFixed(3)}+px,d);j*=min(1.,${(joint*2.4).toFixed(3)}/px+.12);
      outgoingLight*=(1.-${(tone/2).toFixed(3)}+${tone.toFixed(3)}*hkNoise(c+7.))*(1.-.42*j)*(1.+.10*(1.-smoothstep(0.,.05+px,(1.-f.y)*s.y-${joint.toFixed(3)}))*near);
      outgoingLight*=1.+near*((cell(p*160.)-.5)*.16+(cell(p*48.)-.5)*.08);
      ${stain?`float b=cell(p*.55)*.6+cell(p*1.7+9.)*.4,k=cell(vec2(p.x*2.6,p.y*.22));outgoingLight*=mix(vec3(1.),vec3(.8,.785,.755),${stain.toFixed(2)}*clamp(smoothstep(.35,.8,b)+.8*smoothstep(.55,.9,k),0.,1.));`:""}
      ${speck?`float g=hkNoise(floor(p*330.));outgoingLight*=mix(vec3(1.),g>.74?vec3(1.2,1.17,1.15):g<.2?vec3(.74,.71,.71):vec3(.99),near);`:""}
      ${rock?`float r=cell(p*3.1+c*5.)*.6+cell(p*8.3+c*3.)*.4;outgoingLight*=.74+.5*r-.22*smoothstep(.55,1.,1.-f.y);`:""}}`,{},noise);
  const drumAxis=`vec2(atan(hkPos.z-(${k.position.drum[1].toFixed(2)}),hkPos.x-(${k.position.drum[0].toFixed(2)}))*6.15,hkPos.y)`;
  ashlar(m.blocks,1.38,.56,{joint:.008,axis:drumAxis,tone:.13,stain:1.5});ashlar(m.ashlar,1.1,.5);ashlar(m.stone,1.15,.62,{joint:.006,tone:.07});ashlar(m.stoneTrim,1.3,3,{joint:.004,tone:.05});ashlar(m.curve,1.15,.62,{joint:.006,tone:.09,stain:.5});ashlar(m.curveTrim,1.3,3,{joint:.004,tone:.05});
  ashlar(m.golden,.92,.36,{joint:.014,tone:.3,rock:1});ashlar(m.pink,.95,4,{joint:.006,tone:.08,speck:1,stain:.7});ashlar(m.steps,1.2,1.2,{joint:.005,tone:.12});
  for(const [q,w,h] of [[m.pave1,.6,.6],[m.pave2,.6,.6],[m.deckPave,.5,.5],[m.walk,.3,.15]])ashlar(q,w,h,{joint:.005,tone:.13,axis:"hkPos.xz"});
  // Grey bands crossing between pale squares (25.jpg, landscape plan).
  hk.shader(m.fore,"h1881-forecourt",`{vec2 p=hkPos.xz+vec2(.0,hkPos.x*.06),q=fract(p/2.45);vec2 e=min(q,1.-q)*2.45;float d=min(e.x,e.y),w=fwidth(d);
      float a=1.-smoothstep(.16,.16+w,d),b=smoothstep(.42,.42+w,d)*(1.-smoothstep(.52,.52+w,d));outgoingLight*=mix(vec3(1.),vec3(.56,.60,.61),max(a,b));
      outgoingLight*=.95+.1*cell(p*2.)+.1*(hkNoise(floor(p/vec2(.6,.4)))-.5);}`,{},noise);
  // White render: rusticated in courses of 0.36 m on the corner piers (62.jpg), smooth elsewhere.
  hk.shader(m.band,"h1881-rustic",`{vec2 p=onWall(hkPos,vNormal);float y=fract((hkPos.y-11.65)/.36)*.36,px=max(fwidth(hkPos.y),1e-4);
      float g=(1.-smoothstep(.022,.022+px,abs(y-.18)))*min(1.,.06/px+.1);outgoingLight*=(1.-mix(.3,.62,smoothstep(.16,.2,y))*g)*(1.+.1*(1.-smoothstep(.0,.02+px,abs(y-.145)))*min(1.,.03/px));
      outgoingLight*=1.+(cell(p*70.)-.5)*.05;}`,{},noise);
  for(const q of [m.white,m.trim])hk.shader(q,"h1881-render",`{vec2 p=onWall(hkPos,vNormal);float n=1.-smoothstep(.004,.03,length(fwidth(p)));outgoingLight*=1.+(cell(p*2.6)-.5)*.03+n*(cell(p*80.)-.5)*.07;}`,{},noise);
  hk.masonry(m.brick,.235,.078,1);hk.masonry(m.brickIn,.235,.078,1);
  // Chinese roofs: rolls set in pale mortar between darker pans (57.jpg, 82.jpg).
  for(const [q,k0] of [[m.tile,.35],[m.tilePale,.6],[m.tileWhite,.3]])hk.shader(q,"h1881-roof-"+k0,`{vec3 n=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);vec2 dn=normalize(n.xz+1e-4);
      float u=dot(hkPos.xz,vec2(dn.y,-dn.x))/.4,s=dot(hkPos.xz,dn)/.26,f=fract(u),w=fwidth(u);float roll=smoothstep(.26,.26+w+.05,abs(f-.5));
      float fade=1.-smoothstep(.35,1.1,w);vec3 pan=vec3(.66,.57,.53),mortar=vec3(${(1.05+k0*.12).toFixed(2)},${(1.05+k0*.16).toFixed(2)},${(1.05+k0*.18).toFixed(2)});
      vec3 c=mix(pan,mix(vec3(1.04),mortar,smoothstep(.55,.8,abs(fract(s)-.5)*2.)),roll);outgoingLight*=mix(mix(pan,mortar,.45),c,fade)*(.9+.2*hkNoise(vec2(floor(u),floor(s))));}`,{},noise);
  // Rippled water: greener and darker where one looks straight down.
  hk.shader(m.water,"h1881-water",`{vec2 p=hkPos.xz*2.2;vec2 g=vec2(cell(p+.3)-cell(p-.3),cell(p.yx+4.3)-cell(p.yx+3.7))+.5*vec2(cell(p*3.+1.3)-cell(p*3.+.7),cell(p.yx*3.+2.3)-cell(p.yx*3.+1.7));
      vec3 e=isOrthographic?vec3(0.,1.,0.):normalize(cameraPosition-hkWorld),r=reflect(-e,normalize(vec3(g.x*.22,1.,g.y*.22)));
      float fr=.08+.55*pow(1.-max(e.y,0.),3.);vec3 sky=mix(vec3(.09,.13,.115),vec3(.36,.45,.5),smoothstep(0.,.8,r.y));outgoingLight=mix(vec3(.018,.055,.042)*(.9+.25*cell(p*.6)),sky,clamp(fr+g.x*.10,0.,.9));}`,{},noise);
  for(const q of [m.wood,m.woodEdge])hk.shader(q,"h1881-wood",`{vec2 p=vec2(hkPos.x+hkPos.z,hkPos.y);float px=length(fwidth(p));outgoingLight*=.8+.4*cell(vec2(p.x*46.,p.y*2.2))*(1.-smoothstep(.006,.03,px))+.2*cell(p*vec2(2.,1.1))*smoothstep(.0,.03,px);}`,{},noise);
  hk.satin(m.silver,.2);hk.satin(m.steel,.2);hk.satin(m.rail,.12);hk.satin(m.timeBall,.15);

  // ---------- Fountain: nine tall jets and a ring of low bells (54.jpg, 76.jpg) ----------
  {
    const [x,y,z]=k.jets,rng=random(54),p=group("heritage_1881_water"),drop=new T.IcosahedronGeometry(1,0);m.jet=k.mat('#f4f8f8',.5,{emissive:'#9fb0b4',emissiveIntensity:.25,transparent:true,opacity:.5,depthWrite:false});
    for(let i=0;i<7;i++){
      const a=i*tau/6,r=i===6?0:.95,h=(i===6?1.45:1.1)+.3*rng(),cx=x+r*Math.cos(a),cz=z+r*1.15*Math.sin(a);
      k.cyl(p,m.bronze,cx,y+.03,cz,.07,.16);
      // One ragged column of white water: wide and broken at the top, tight at the nozzle.
      const q=[];for(let j=0;j<=14;j++){const t=j/14;q.push([Math.max(.012,(.022+.05*Math.pow(t,.6)*(t>.9?(1-t)*10:1))*(.75+.5*rng())),y+.08+h*t]);}k.turned(p,m.jet,cx,cz,q,{n:9});
      for(let j=0;j<60;j++){const t=Math.pow(rng(),.7),b=rng()*tau,q=.03+.17*t*rng();k.inst(p,drop,m.jet,v(cx+q*Math.cos(b),y+.1+h*t,cz+q*Math.sin(b)),v(.01+.018*rng(),.02+.04*rng(),.01+.018*rng()),b);}
    }
  }

  // ---------- Rigging of the mast, seams of the time ball, ladder on its tower (14.jpg, 59.jpg) ----------
  {
    const p=group("heritage_1881_rigging"),{turned,frame}=k,[mx,base,mz]=k.mast,[tx,tz]=k.position.tower,y=L.hotel,h=7.1,r=3.2;
    const w=.022;for(let i=0;i<8;i++){const a=i*tau/8+.3,q=v(mx+3.1*Math.cos(a),base,mz+3.1*Math.sin(a));beam(p,m.black,q,v(mx,base+10.6,mz),w);}
    for(const s of [-1,1]){beam(p,m.black,v(mx+s*3.4,base+10.1+s*.15,mz+s*.8),v(mx+.25,base+15.6,mz),w);beam(p,m.black,v(mx+s*1.9,base,mz+s*2.2),v(mx+.25,base+15.8,mz),w);}turned(p,m.stone,mx,mz,[[1.3,base],[1.3,base+.3],[1.05,base+.32],[1.05,base+.1]],{n:24});
    for(let j=1;j<6;j++){const a=j*Math.PI/6;turned(p,m.steel,tx,tz,[[.957*Math.sin(a),y+h+2.45+.957*Math.cos(a)+.008],[.957*Math.sin(a)+.004,y+h+2.45+.957*Math.cos(a)-.008]].toReversed(),{n:32});}
    {const t=Math.PI+.36,g=frame(p,tx+Math.sin(t)*(r+.12),tz+Math.cos(t)*(r+.12),t);for(const s of [-1,1])g.box(m.trim,s*.2,y+3.6,0,.045,5.4,.05);for(let q=1;q<6.2;q+=.3)g.box(m.trim,0,y+q,0,.4,.03,.03);}
  }

  // ---------- Naval gun of the police garden, plaque on the fountain (66.jpg, 54.jpg) ----------
  {
    const {cyl,box}=k,H=L.hotel,steps=group("heritage_1881_gun"),[x,y,z]=k.jets;
  {const g=[1.9,H,12.2];cyl(steps,m.black,g[0],g[1]+.18,g[2],.75,.36);cyl(steps,m.black,g[0],g[1]+.75,g[2],.36,.9);box(steps,m.black,g[0],g[1]+1.35,g[2],.6,.5,.9);
    beam(steps,m.black,v(g[0],g[1]+1.42,g[2]-.7),v(g[0]+.25,g[1]+1.62,g[2]+2.5),.2,.2,k.drum);beam(steps,m.black,v(g[0],g[1]+1.42,g[2]-.8),v(g[0]+.06,g[1]+1.48,g[2]+.5),.3,.3,k.drum);}
    box(steps,m.plaque=mat("#4a4038",.5,{metalness:.3}),x,1.0,z+3.2,1.3,.03,.42);
    // Raised letters over lines of small print too fine to read in the photographs.
    {const map=k.tex(512,176,(g,w,h)=>{g.fillStyle="#4a4038";g.fillRect(0,0,w,h);g.fillStyle="#171310";g.textAlign="center";g.font="400 40px Georgia, serif";g.fillText("1881 HERITAGE",w/2,54);g.fillStyle="rgba(150,140,126,.45)";for(const x of [44,268])for(let i=0;i<7;i++)g.fillRect(x,80+i*12,200-(i===6?80:0),3);},false),o=new T.Mesh(new T.PlaneGeometry(1.24,.4).rotateX(-Math.PI/2),mat("#ffffff",.5,{map,metalness:.2}));o.position.set(x,1.02,z+3.2);steps.add(o);}
  }

  // ---------- Pavement furniture ----------
  const r=window.HK_PROPS.roadside({hk,group:fittings,seed:"heritage-1881"}),y=L.street;
  // Behind the block the ground runs on into the map.
  r.fade([[34.4,-46],[-56.6,-46]],{surface:"bricks",y:.03,width:7,out:5,ends:5});r.finish("street");

  // ---------- Weathering ----------
  k.age=()=>{
    k.rooms=window.HK_PROPS.rooms({hk,seed:18});k.rooms(m.shopfront,"shop",{lit:.8,cell:[4.6,3],shelves:0,fill:1,power:.38,mirror:.2,wall:[.17,.115,.075],floor:[.16,.12,.09],lamp:[1,.88,.68]});k.rooms(m.salon,"shop",{lit:.9,cell:[3.05,3],shelves:0,fill:1,power:.38,mirror:.14,wall:[.2,.085,.05],floor:[.2,.09,.05],lamp:[1,.84,.6]});k.rooms(m.pane,"hotel",{lit:.25});k.rooms.finish(k.root);
    const aged=window.HK_PROPS.weather({hk});
    // Repainted white in good order: only faint runs under the cornices (07.jpg, 54.jpg).
    for(const q of [m.white,m.band,m.trim])aged(q,"plaster",{runs:.62,foot:.3,broad:.05,patch:.02});
    for(const q of [m.stone,m.stoneTrim,m.ashlar])aged(q,"stone",{runs:.26,foot:.3});
    // m.curve, m.curveTrim and m.blocks stay out: the kit charts shelter by the way a wall faces, which breaks into spikes on a curve.
    
    aged(m.sign,"paint");aged(m.golden,"stone",{runs:.2,broad:.2});aged(m.granite,"stone",{runs:.2});aged(m.pink,"stone",{runs:.95,foot:.6,broad:.2});
    aged(m.brick,"brick",{salt:.18,runs:.4});aged(m.brickIn,"brick",{runs:0,salt:0});
    aged(m.tile,"tile",{patch:.03,broad:.08});aged(m.roll,"tile",{patch:0,broad:.05,top:0,hold:0});aged(m.tilePale,"tile",{patch:.03,broad:.08,top:.4});aged(m.flatRoof,"tile");aged(m.tileWhite,"tile",{patch:0,broad:.05,top:0,hold:0});aged(m.wood,"timber",{bleach:.1});
    for(const q of [m.deckPave,m.ceiling,m.void,m.fore])aged(q,"shade");
    aged.finish(root);
  };
};
