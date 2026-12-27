// Ocean Terminal close to: the long fronts of 1966 and the entrance from the square.
// Counts and positions follow photographs of 2008, 2017, 2020, 2021 and 2024 (studio/landmarks/ocean-terminal.md).
window.oceanTerminalOld=K=>{
  const {T,hk,S,m,X,B,L,Z,box,beam,tube,face,body,base,roof,flags,mat,pi}=K;
  const [,f1,f2,f3,f4]=S.floors,x0=X(S.from),x1=X(S.to+1);
  const pipe=mat("#d9d8d2",.6,.1),door=mat("#8f938f",.7,.1),grille=mat("#77796f",.8,.1),shop=mat("#2f4144",.25,.15);
  K.shop=shop;
  const rail=(s,a,b,y,h,d,gap=.3)=>{
    L(body,m.steel,s,a,b,y+h-.07,y+h,d-.05,d+.05);L(body,m.steel,s,a,b,y+.06,y+.12,d-.03,d+.03);
    const n=Math.round((b-a)/gap);for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;L(body,m.steel,s,x-.025,x+.025,y+.1,y+h-.06,d-.02,d+.02);}
  };
  for(const s of[1,-1]){
    const last=S.to-(s>0?1:0);
    for(let i=S.from;i<=last;i++){
      const a=X(i)+.72,b=X(i+1)-.78,full=S.full.includes(i),solid=s>0&&i>27,w=b-a;
      const d=full?.34:-.06,ys=full?[6.25,7.5,9,10.2,10.9,13.35]:[10.25,10.92,13.35];
      for(let j=0;j<=4;j++){const x=a+w*j/4;L(body,m.mullion,s,x-.045,x+.045,ys[0],13.35,d-.08,d+.06);}
      for(const y of ys)L(body,m.mullion,s,a,b,y-.04,y+.04,d-.08,d+.06);
      if(S.louvred.includes(i))for(let j=0;j<7;j++)L(body,m.wall,s,a,b,12.1+j*.18,12.16+j*.18,-.1,.03);
      if(solid&&!full){
        L(body,m.white,s,a,b,9.3,9.5,-.3,.1);
        for(const u of i%2?[.22,.8]:[.3,.72])L(body,m.mullion,s,a+w*u-.52,a+w*u+.52,6.95,8.75,-.13,-.1),L(body,m.teal,s,a+w*u-.45,a+w*u+.45,7.02,8.68,-.11,-.08);
      }else if(!full){
        rail(s,a,b,6.4,1.4,-.3);
        // Service doors and a duct on the back wall of the gallery.
        if(i%3===0)L(body,door,s,a+w*.6,a+w*.6+1.1,5.5,7.7,-3.42,-3.32);
        if(i%4===1)L(body,pipe,s,a+.4,b-.3,8.6,8.85,-3.2,-2.8);
        L(body,m.soffit,s,a+w*.2,a+w*.8,8.82,8.88,-2.2,-2);
      }
      // Hooks and clamps at the foot of each column.
      L(body,grille,s,a-.95,a-.35,5.7,5.86,.7,1.35);L(body,pipe,s,a-1.36,a-1.24,5.7,13.3,.3,.42);
    }
    // Car park behind the fins: two levels of railings, and lamps on brackets every other bay.
    for(const y of[f3,f4]){
      // The north side opens where the ramp comes on to the roof.
      for(const[a,b]of s>0?[[x0,x1]]:y===f4?[[x0,154],[162.4,178]]:[[x0,178]]){L(body,m.steel,s,a,b,y+1.02,y+1.1,.74,.84);L(body,m.steel,s,a,b,y+.12,y+.18,.76,.82);}
      const n=Math.floor((x1-x0)/.31);for(let j=0;j<n;j++){const x=x0+j*.31;L(body,m.steel,s,x-.022,x+.022,y+.14,y+1.04,.77,.81);}
    }
    for(let i=S.from;i<=last;i+=2){const x=X(i)+4;beam(body,m.steel,[x,14.7,Z(s,1.8)],[x,15.7,Z(s,2.35)],.08);box(body,m.steel,x,15.72,Z(s,2.6),.28,.14,.62);}
    // Pipes along the ledge, and the brackets of the gangway beam.
    for(const[y,d,r]of[[5.05,1.2,.13],[5.35,1.25,.09],[4.85,1.75,.1]]){const q=K.pipeX??=new T.CylinderGeometry(1,1,1,10).rotateZ(pi/2);K.emit(body,pipe,q,(x0+x1-14)/2,y,Z(s,d),x1-x0-14,r,r);}
    for(let i=S.from;i<(s>0?27:29);i++){const x=X(i)+.2;L(base,m.shade,s,x-.12,x+.12,4.05,4.75,2.4,4.52);}
    const e=s>0?104:125.8;L(base,m.shade,s,-141.2,e,4.7,4.78,2.75,2.85);L(base,m.shade,s,-141.2,e,4.7,4.78,4.15,4.25);
  }
  // Ground floor of the south quay. West of the shops: doors and store rooms as photographed in 2017 and
  // 2021. From x = -45 eastwards the dark shop fronts of 2024, one unit to a bay.
  const G=[["bay",-137,-128],["door",-124,-122.8],["bay",-119,-111],["door",-108,-106.5],["door",-101,-99.6],["vent",-97,-94],["door",-87,-85.6],["store",-79,-68],["vent",-64,-60.5],["door",-57,-55.6],["door",-52,-49.6]];
  const brick=mat("#7a4236",.9,0),plain=mat("#8a8b88",.9,0),panel=mat("#d6d5cf",.7,.05);
  for(let i=8;i<27;i++){
    const a=X(i)+.4,k=i%5;
    if(i===19){G.push(["panel",a,a+6.8]);continue;}
    if(k===1)G.push(["door",a+.4,a+1.6],["vent",a+2.6,a+6.2]);else if(k===3)G.push(["shop",a,a+3.4],["door",a+4.2,a+5.7]);else G.push(["shop",a,a+6.9]);
  }
  const kinds={bay:[0,3.7,m.dim],panel:[.3,3.5,panel],shop:[.3,3.1,shop],store:[0,3.5,m.void],door:[0,2.4,door],vent:[2.5,3.6,grille]};
  for(const[kind,a,b]of G){
    const[y0,y1,k]=kinds[kind],dark=a>-45,line=dark?m.charcoal:m.mullion;
    L(base,line,1,a-.09,b+.09,y0,y1+.09,2.4,2.47);L(base,dark&&kind==="door"?m.charcoal:k,1,a,b,y0,y1,2.4,2.5);
    if(kind==="shop"){const n=Math.max(2,Math.round((b-a)/1.7));for(let i=1;i<n;i++)L(base,line,1,a+(b-a)*i/n-.03,a+(b-a)*i/n+.03,y0,y1,2.47,2.54);L(base,line,1,a,b,2.45,2.52,2.47,2.54);}
    if(kind==="door")L(base,m.black,1,b-.24,b-.16,1,1.2,2.5,2.57);
  }
  // Restaurants near the shore: dark fascias, folding windows, parasols. Tenants change, so no names.
  L(base,m.black,1,104.6,127.6,3,4.7,2.4,3);L(base,m.charcoal,1,127.6,150,3,5.05,2.4,3.1);
  for(let y=3.15;y<4.65;y+=.19)L(base,m.charcoal,1,104.6,127.6,y,y+.08,3,3.05);
  L(base,plain,1,121,127.6,0,3,2.4,2.56);L(base,door,1,122,123.1,0,2.4,2.5,2.6);L(base,brick,1,133.6,137.4,0,3,2.4,2.62);L(base,brick,1,146.6,150,0,3,2.4,2.62);
  // White pipes in a bundle over the restaurants, with bends down to the kitchens (2017 and 2024).
  K.pipeX??=new T.CylinderGeometry(1,1,1,10).rotateZ(pi/2);
  [[5.1,1.35,.2],[5.75,1.4,.3],[5.2,1.95,.26],[5.85,2.1,.2],[5.4,2.6,.28],[5.95,2.75,.14],[5.3,3.1,.16]].forEach(([y,d,r],i)=>{
    const a=88+i*2.3,b=149-i*1.1;K.emit(base,pipe,K.pipeX,(a+b)/2,y,Z(1,d),b-a,r,r);
    for(let x=a+2;x<b;x+=5.2)L(base,m.shade,1,x-.06,x+.06,4.6,y,d-r,d+r);
    tube(base,pipe,a,y-.25,Z(1,d),r,.5+r,r,10);
  });
  for(let i=0;i<5;i++)B(base,m.wall,84+i*1.5,85.2+i*1.5,4.75,5.9,Z(1,1.2),Z(1,2.1)),B(base,m.louvre,84.15+i*1.5,85.05+i*1.5,4.95,5.75,Z(1,2.1),Z(1,2.13));
  for(let x=105;x<147;x+=4.6){if(x>118&&x<127.6||x>132&&x<137)continue;L(base,shop,1,x,x+3.6,.5,2.95,2.4,2.5);L(base,m.shade,1,x+3.6,x+4.6,0,3.05,2.4,2.58);for(let j=1;j<4;j++)L(base,m.black,1,x+j*.9-.03,x+j*.9+.03,.5,2.95,2.48,2.56);}
  const cloth=mat("#e9e5da",.9,0,{side:T.DoubleSide}),cone=new T.ConeGeometry(1,1,8,1,true);
  K.parasol=(g,x,y,z,r=1.55,k=cloth)=>{tube(g,m.steel,x,y+1.35,z,.035,2.7,.035,6);K.emit(g,k,cone,x,y+2.5,z,r,.55,r,pi/8);tube(g,m.black,x,y+.05,z,.3,.1,.3,10);};
  const leaves=window.HK_PROPS.grove({group:base,seed:"ocean-terminal-quay"},undefined);
  const table=mat("#4a3d33",.8,0);
  K.table=(g,x,y,z)=>{box(g,table,x,y+.73,z,.8,.05,.8);box(g,m.black,x,y+.36,z,.07,.72,.07);for(const s of[-1,1]){box(g,m.black,x+s*.75,y+.44,z,.42,.05,.42);box(g,m.black,x+s*.95,y+.66,z,.04,.44,.42);for(const q of[-.17,.17])box(g,m.black,x+s*.75,y+.22,z+q,.36,.44,.03);}};
  for(let i=0;i<8;i++){const x=106+i*5.6;K.parasol(base,x,0,34.6);K.table(base,x-1,0,34.4);K.table(base,x+1.4,0,35);box(base,m.shade,x+2.4,.3,36.4,2.2,.6,.45);leaves.shrubs([[x+1.5,.6,36.4],[x+3.3,.6,36.4]],{height:.5,width:.5,kind:i%3?"green":"light",seed:i+3});}

  // ---- Three gangways on the south side, where they stood in November 2017. They roll along the beam.
  const digits=(txt)=>{const c=document.createElement("canvas");c.width=c.height=64;const g=c.getContext("2d");g.fillStyle="#dedcd4";g.fillRect(0,0,64,64);g.fillStyle="#1f2224";g.font="bold 56px Helvetica,Arial";g.textAlign="center";g.textBaseline="middle";g.fillText(txt,32,35);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,roughness:.8});};
  for(const[a,b,no,turn]of[[-68.7,-53.8,"6",1],[-48,-34.3,"2",1],[-32.9,-19.5,"4",-1]]){
    const g=body,z0=32.6,z1=35.4,L0=turn>0?a:b,D=turn*(b-a),x=u=>L0+D*u;
    const P=(u,y,z)=>[x(u),y,z],side=[[.13,7.35],[.13,8.1],[.045,8.2],[.1,9.85],[.8,9.85],[.95,8.35],[.95,7.9],[.8,7.35]];
    for(const z of[z0,z1]){face(g,m.white,P(.13,7.35,z),P(.8,7.35,z),P(.86,8.5,z),P(.07,8.5,z));const w=z+(z>34?-.1:.1);face(g,m.white,P(.07,8.5,z),P(.27,8.5,z),P(.27,9.85,z),P(.1,9.85,z));face(g,m.white,P(.27,8.5,z),P(.86,8.5,z),P(.88,8.88,z),P(.27,8.88,z));face(g,m.white,P(.27,9.22,z),P(.9,9.22,z),P(.8,9.85,z),P(.27,9.85,z));face(g,m.void,P(.27,8.85,w),P(.88,8.85,w),P(.9,9.25,w),P(.27,9.25,w));beam(g,m.shade,P(.13,8.44,z),P(.88,8.44,z),.05);beam(g,m.white,P(.12,7.4,z),P(.82,7.4,z),.12);beam(g,m.white,P(.09,9.86,z),P(.82,9.86,z),.1);}
    K.emit(g,m.shade,K.pipeZ??=new T.CylinderGeometry(1,1,1,16).rotateX(pi/2),x(.5),7.95,z1+.02,.2,.2,.05);beam(g,m.black,P(.115,7.2,z1+.05),P(.115,9.6,z1+.05),.06);B(g,m.shade,x(.01),x(.06),6.5,7.7,34.9,34.94);
    side.forEach(([u,y],i)=>{const[p,q]=side[(i+1)%side.length];face(g,m.white,P(u,y,z0),P(p,q,z0),P(p,q,z1),P(u,y,z1));});
    for(const u of[.33,.8])box(g,m.white,x(u),9.05,z1,.1,.4,.06);
    B(g,m.white,x(0),x(.07),6.1,8.1,33.1,34.9);B(g,m.white,x(.2),x(.34),5.5,7.3,33,35);B(g,m.shade,x(.02),x(.4),5,5.5,32.4,35.6);
    for(const z of[33,35]){beam(g,m.white,P(.66,7.4,z),P(.62,5,z),.22);beam(g,m.white,P(.7,7.4,z),P(.74,5,z),.22);}
    for(const u of[.06,.36])for(const z of[32.8,35.2])tube(g,m.black,x(u),4.98,z,.24,.2,.24,10);
    beam(g,m.white,P(.95,8.3,z0),P(1.04,7.3,z0),.12);beam(g,m.white,P(.95,8.3,z1),P(1.04,7.3,z1),.12);B(g,m.white,x(.93),x(1.05),7.2,7.35,z0,z1);
    const plate=new T.Mesh(K.quad??=new T.PlaneGeometry(1.15,1.15),digits(no));plate.position.set(x(.175),9.15,z1+.03);g.add(plate);
  }

  // ---- Flags of Harbour City: black saltire on red.
  const c=document.createElement("canvas");c.width=96;c.height=64;const q=c.getContext("2d");q.fillStyle="#8c2a2c";q.fillRect(0,0,96,64);
  q.fillStyle="#22283f";q.beginPath();q.moveTo(0,0);q.lineTo(48,32);q.lineTo(0,64);q.closePath();q.fill();q.beginPath();q.moveTo(96,0);q.lineTo(48,32);q.lineTo(96,64);q.closePath();q.fill();
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;const cloth2=new T.MeshStandardMaterial({map:tex,roughness:.85,side:T.DoubleSide});
  const rnd=hk.rng("ocean-terminal-flags");
  for(let v=0;v<7;v++){
    const geo=new T.PlaneGeometry(1.65,1.05,10,5),p=geo.attributes.position;
    for(let i=0;i<p.count;i++){const u=p.getX(i)+.825;const h=p.getY(i),lift=[.15,.5,1.05,.3,.75,1.5,.4][v];p.setXYZ(i,u*Math.max(.3,1-.45*lift)-.08*h*u,h-u*lift+.06*Math.sin(u*5+v),Math.sin(u*(3+.5*v)+v*1.7+h*1.3)*(.1+.05*(v%3))*u);}
    geo.computeVertexNormals();
    for(let i=0;i<38;i++){if((i*5+(i>>2))%7!==v)continue;K.emit(flags,cloth2,geo,46.7+i*3.1+.04,24.35,Z(1,.55),1,1,1,-.4+.8*rnd());}
  }

  // ---- Entrance from the square.
  const tread=mat("#77736c",.85,0),treads=26,dy=f1/treads,dz=17.6/treads;
  for(let i=0;i<treads;i++)B(base,tread,168.5,175.1,0,(i+1)*dy,48.6-(i+1)*dz,48.6-i*dz+.02);
  B(base,m.stone,164.9,178.4,f1-.3,f1,28,31.1);
  for(const x of[168.5,171.8,175.1])beam(base,m.steel,[x,1,48.6],[x,f1+1,31],.06);
  for(const x of[176.5,177.9]){for(const e of[-.62,.62]){face(base,m.clear,[x+e,.2,48.4],[x+e,1.2,48.4],[x+e,f1+1.1,31.6],[x+e,f1+.1,31.6]);beam(base,m.black,[x+e,1.15,48.6],[x+e,f1+1.1,31.4],.1);}
    face(base,m.shade,[x-.55,.08,48.6],[x+.55,.08,48.6],[x+.55,f1,31],[x-.55,f1,31]);for(let i=0;i<30;i++)B(base,m.black,x-.5,x+.5,.1+i*.18,.14+i*.18,48.2-i*.58,48.26-i*.58);}
  const bulb=mat("#fff1cf",.4,0,{emissive:"#ffe6b0",emissiveIntensity:.9});
  for(let i=0;i<5;i++)for(let j=0;j<8;j++)B(base,bulb,167+i*2.6,167.9+i*2.6,9.14,9.18,31+j*2.8,31.3+j*2.8);
  B(base,m.dim,165,178.4,9.15,9.2,28.2,52.8);B(base,m.dim,164.85,178.4,f1,9.2,27.6,28.4);B(base,m.dim,164.8,164.95,0,9.2,28.2,43);
  K.words=(g,txt,h,x,y,z,color,font="italic 700",glow=.1)=>{
    const c=document.createElement("canvas"),q=c.getContext("2d"),f=`${font} 96px "Helvetica Neue",Arial,"PingFang HK","Noto Sans CJK TC",sans-serif`;
    q.font=f;const w=q.measureText(txt).width+30;c.width=w;c.height=130;q.font=f;q.textBaseline="middle";q.fillStyle="#fff";q.fillText(txt,15,68);
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
    const mesh=new T.Mesh(new T.PlaneGeometry(h*w/96,h*130/96),new T.MeshStandardMaterial({color,alphaMap:t,transparent:true,roughness:.6,emissive:color,emissiveIntensity:glow,depthWrite:false}));
    mesh.position.set(x,y,z);g.add(mesh);return mesh;
  };
  K.words(base,"HARBOUR CITY 海港城",.66,171.8,9.75,53.1,"#f3f3ee","italic 900",.35).scale.x=.7;
  // Screens show advertisements that change; these are plain drawings of the harbour.
  const art=(w,h,seed)=>{
    const c=document.createElement("canvas");c.width=512;c.height=Math.round(512*h/w);const g=c.getContext("2d"),H=c.height,r=hk.rng("ot-screen"+seed);
    const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,"#27576d");sky.addColorStop(.6,"#7fb0b5");sky.addColorStop(1,"#d9c9a3");g.fillStyle=sky;g.fillRect(0,0,512,H);
    g.fillStyle="#2f5b56";g.beginPath();g.moveTo(0,H*.62);for(let x=0;x<=512;x+=32)g.lineTo(x,H*(.5-.16*Math.sin(x/90+seed)-.05*r()));g.lineTo(512,H*.75);g.lineTo(0,H*.75);g.fill();
    g.fillStyle="#1f4653";g.fillRect(0,H*.72,512,H);g.strokeStyle="#b7d0cc";g.lineWidth=2;for(let i=0;i<26;i++){const y=H*(.75+.24*r()),x=r()*480;g.globalAlpha=.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+20+r()*50,y);g.stroke();}g.globalAlpha=1;
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,emissive:"#fff",emissiveMap:t,emissiveIntensity:.35,roughness:.5});
  };
  const show=(w,h,x,y,z,seed)=>{const p=new T.Mesh(new T.PlaneGeometry(w,h),art(w,h,seed));p.position.set(x,y,z);base.add(p);};
  show(13.2,4.1,171.85,12.45,53.1,1);show(12.6,9.4,158.08,13.35,Z(1,2.33),2);
  for(let j=1;j<6;j++)L(body,m.mullion,1,151.75+12.65*j/6-.04,151.75+12.65*j/6+.04,6.1,8.25,2.24,2.34);
  for(let j=0;j<=5;j++){const x=X(32)+.72+(151.4-X(32)-.72)*j/5;L(body,m.mullion,1,x-.05,x+.05,5.95,13.9,.72,.84);}
  leaves.plant("ocean_terminal_quay");
};
