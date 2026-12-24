// Shanghai Street, Portland Street and the Argyle Street corner at pavement level: floodlights on their
// brackets, the pale LP emblem on the Shanghai Street wall, tubular railings, signals, plates, covers,
// hydrants, planters and worn paint. Placed after the photographs of 2022, 2025-10-11 and 2025-11-07.
window.langhamPlaceStreet=(kit,S)=>{
  const {T,hk,body,base,ground,mat,box,tube,beam}=kit,{MALL,LP,eyes}=S,PI=Math.PI,V=(...a)=>new T.Vector3(...a);
  const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  const galv=mat(0x8f9698,.5,.35),dark=mat(0x24272a,.5,.25),post=mat(0x6f7678,.5,.4);
  const DUST=LP;
  const worn=(m,key,keep)=>{hk.shader(m,"lp-paint-"+key,`
    vec2 w=hkPos.xz;float fw=max(length(fwidth(w)),1e-4),near=1.-smoothstep(.01,.06,fw);
    float a=lpV(w*7.)*.5+lpV(w*31.)*.32+lpV(w*2.1)*.35,gone=smoothstep(${keep.toFixed(2)},${(keep+.16).toFixed(2)},a);
    outgoingLight*=.86+.16*lpV(w*3.)+near*.08*(lpH(floor(w*150.))-.5);
    outgoingLight=mix(outgoingLight,vec3(.13,.128,.122)*dot(outgoingLight,vec3(.5)),gone*.85);`,eyes,DUST);m.polygonOffset=true;m.polygonOffsetFactor=-2;m.polygonOffsetUnits=-2;return m;};
  const white=worn(mat(0xb9b8b1,.9),"white",.68),yellow=worn(mat(0xb98a2a,.9),"yellow",.72);
  // Flat painted strips, 4 mm over the road, in one mesh per colour.
  const strips=m=>{const p=[],ix=[];return {
    bar(x0,z0,x1,z1,w,y=.022){const dx=x1-x0,dz=z1-z0,l=Math.hypot(dx,dz),nx=-dz/l*w/2,nz=dx/l*w/2,i=p.length/3;
      p.push(x0+nx,y,z0+nz,x1+nx,y,z1+nz,x1-nx,y,z1-nz,x0-nx,y,z0-nz);ix.push(i,i+1,i+2,i,i+2,i+3);},
    done(){const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("normal",new T.Float32BufferAttribute(p.map((v,i)=>i%3===1?1:0),3));g.setIndex(ix);m.side=T.DoubleSide;const o=new T.Mesh(g,m);o.receiveShadow=true;ground.add(o);}};};
  const w=strips(white),y=strips(yellow);
  // Shanghai Street: double yellow lines, lane line, the hatched strip before the hotel, give-way marks.
  for(const x of [.38,.62,15.0,15.24]) y.bar(x,-93,x,88,.1);
  for(let z=-90;z<86;z+=6) if(Math.abs(z+40)>5) w.bar(8.0,z,8.0,z+2,.1);
  w.bar(12.5,-13,12.5,16,.12);for(let z=-12;z<15;z+=2.5) w.bar(12.6,z,14.85,z+1.9,.14);
  // The signal crossing is at Shantung Street, two broken lines (2025-10-11, ref 20); none before the hotel lobby.
  for(const z of [-92.2,-88.6]) for(let x=1.0;x<14.8;x+=.75) w.bar(x,z,x+.38,z,.1);
  for(let x=1.2;x<15;x+=.9) w.bar(x,87.6,x+.5,87.6,.2);
  // Portland Street and Argyle Street kerb lanes.
  for(const x of [-48.55,-48.8]) y.bar(x,-75,x,86,.1);
  for(const z of [89.75,90.0]) y.bar(-46,z,0,z,.1);
  for(let x=-44;x<-6;x+=5) w.bar(x,92.4,x+2,92.4,.1);
  w.done();y.done();

  // ---- Floodlights: a flat bracket plate, a yoke and a hooded lamp, all in one mesh, set out in rows.
  const parts=[];const add=(g,x,y0,z,rx=0)=>{g.rotateX(rx);g.translate(x,y0,z);parts.push(g.toNonIndexed());};
  {const s=new T.Shape([[0,0],[.10,-.16],[2.06,-.03],[2.06,.03],[0,.03]].map(p=>new T.Vector2(...p)));
    const g=new T.ExtrudeGeometry(s,{depth:.16,bevelEnabled:false});g.translate(0,0,-.08);g.rotateY(-PI/2);parts.push(g);}
  add(new T.BoxGeometry(.03,.22,.03),-.17,.13,1.92);add(new T.BoxGeometry(.03,.22,.03),.17,.13,1.92);
  add(new T.CylinderGeometry(.15,.19,.30,12),0,.30,1.90,-.95);add(new T.CylinderGeometry(.12,.15,.12,12),0,.18,2.06,-.95);
  add(new T.BoxGeometry(.40,.03,.34),0,.46,1.80,-.35);
  const merge=list=>{const p=[],n=[];for(const g of list){const q=g.index?g.toNonIndexed():g;p.push(...q.attributes.position.array);n.push(...q.attributes.normal.array);}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("normal",new T.Float32BufferAttribute(n,3));return g;};
  const lamps=[],o=new T.Object3D();
  const lamp=(p,out)=>{o.position.set(...p);o.rotation.set(0,Math.atan2(out[0],out[2]),0);o.scale.setScalar(.72);o.updateMatrix();o.scale.setScalar(1);lamps.push(o.matrix.clone());};
  {const {A,NB,P,NT,west,east}=MALL,n=28;
    for(let i=0;i<n;i++){const t=.03+i*.94/(n-1),p=lerp(lerp(A,NB,t),lerp(P,NT,t),.075);lamp(p,[-1,0,.08]);}
    const row=(rows,z0,z1,step,k,v,out)=>{for(let z=z0;z<=z1;z+=step){const i=rows.findIndex((r,j)=>j+1<rows.length&&z>=r[0][2]&&z<=rows[j+1][0][2]);if(i<0)continue;const u=(z-rows[i][0][2])/(rows[i+1][0][2]-rows[i][0][2]);lamp(lerp(lerp(rows[i][k],rows[i+1][k],u),lerp(rows[i][k+1],rows[i+1][k+1],u),v),[out,0,0]);}};
    row(west,-33,18.4,1.7,1,.10,1);row(west,25.6,42.6,1.3,1,.10,1);
    row(west,-62,-58,1.2,1,.42,1);row(west,-46,-42,1.2,1,.55,1);row(east,-70,-10,2.2,1,.06,-1);}
  {const m=new T.InstancedMesh(merge(parts),dark,lamps.length);lamps.forEach((q,i)=>m.setMatrixAt(i,q));m.computeBoundingBox();m.computeBoundingSphere();m.castShadow=true;body.add(m);}

  const text=(parent,wide,high,x,y0,z,ry,paint,W=1024,H=256,glow=0)=>{const map=hk.canvas(W,H,paint);
    const m=new T.MeshStandardMaterial({map,transparent:true,roughness:.6,alphaTest:.02});if(glow){m.emissive.set(0xffffff);m.emissiveMap=map;m.emissiveIntensity=glow;}
    const s=new T.Mesh(new T.PlaneGeometry(wide,high),m);s.position.set(x,y0,z);s.rotation.y=ry;parent.add(s);return s;};

  // ---- Tubular railings: panels 2 m long with rounded top corners.
  const pipe=(pts,r=.024,n=20)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts,false,"catmullrom",.05),n,r,6,false);
  const panel=merge([pipe([V(-.93,0,0),V(-.93,.5,0),V(-.93,.94,0),V(-.90,1.03,0),V(-.81,1.06,0),V(0,1.06,0),V(.81,1.06,0),V(.90,1.03,0),V(.93,.94,0),V(.93,.5,0),V(.93,0,0)],.026,34),
    pipe([V(-.93,.56,0),V(.93,.56,0)],.018,1),pipe([V(-.93,.16,0),V(.93,.16,0)],.018,1)]);
  const runs=[];
  const rail=(x0,z0,x1,z1)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.round(l/2),ry=Math.atan2(-(z1-z0),x1-x0);for(let i=0;i<n;i++){const t=(i+.5)/n;o.position.set(x0+(x1-x0)*t,0,z0+(z1-z0)*t);o.rotation.set(0,ry,0);o.updateMatrix();runs.push(o.matrix.clone());}};
  rail(-.75,-34,-.75,-8);rail(-.75,14,-.75,42);rail(-.75,52,-.75,80);rail(16.4,-12,16.4,42);rail(-47.3,48,-47.3,82);rail(-42,88.4,-8,88.4);
  rail(18.0,-92,18.0,-58);
  {const m=new T.InstancedMesh(panel,galv,runs.length);runs.forEach((q,i)=>m.setMatrixAt(i,q));m.computeBoundingBox();m.computeBoundingSphere();m.castShadow=true;ground.add(m);}

  // ---- Signals, plates and posts.
  const lens=(c,e)=>mat(c,.35,.05,{emissive:c,emissiveIntensity:e}),red=lens(0xd8261c,.9),amber=lens(0x5a3c0e,0),green=lens(0x0f3a26,0),man=lens(0xc8261c,.7);
  const signal=(x,z,ry,poles=1)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;ground.add(g);
    tube(g,post,0,1.75,0,.057,3.5,.057,12);tube(g,post,0,.06,0,.11,.12,.09,12);
    const head=(px,py,pz,l,small)=>{const s=small?.62:1;box(g,dark,px,py,pz,.34*s,(l.length*.31+.06)*s,.2*s);
      l.forEach((m,i)=>{const yy=py+((l.length-1)/2-i)*.31*s;const c=new T.Mesh(new T.CircleGeometry(.105*s,16),m);c.position.set(px,yy,pz+.101*s);g.add(c);
        const v=new T.Mesh(new T.CylinderGeometry(.125*s,.125*s,.2*s,14,1,true,-PI*.62,PI*1.24),dark);v.rotation.x=PI/2;v.rotation.y=0;v.position.set(px,yy,pz+.19*s);g.add(v);});};
    head(0,3.05,.16,[red,amber,green]);head(.24,2.45,-.02,[man,green],true);
    box(g,mat(0xe3b221,.5,.1),0,1.12,.08,.11,.17,.08);};
  signal(-46.9,-7.2,PI);signal(-47.0,83.0,PI*.75);signal(16.3,-92.6,PI);signal(-.9,-88.0,0);signal(-.9,86.6,.2);
  const plate=(x,z,ry,yy,wide,high,paint,W,H)=>{text(ground,wide,high,x+.05*Math.sin(ry),yy,z+.05*Math.cos(ry),ry,paint,W,H);const b=new T.Mesh(new T.PlaneGeometry(wide,high),post);b.position.set(x+.044*Math.sin(ry),yy,z+.044*Math.cos(ry));b.rotation.y=ry+PI;ground.add(b);};
  const stop=(x,z,ry)=>{tube(ground,post,x,1.35,z,.03,2.7,.03,10);plate(x,z,ry,2.28,.46,.94,(c,W,H)=>{c.fillStyle="#d9d7cf";c.fillRect(0,0,W,H);c.fillStyle="#d8a11d";c.fillRect(0,0,W,H*.42);
    c.beginPath();c.arc(W/2,H*.21,W*.34,0,7);c.fillStyle="#c5242b";c.fill();c.beginPath();c.arc(W/2,H*.21,W*.25,0,7);c.fillStyle="#1f4f9c";c.fill();
    c.strokeStyle="#c5242b";c.lineWidth=W*.08;c.beginPath();c.moveTo(W*.32,H*.115);c.lineTo(W*.68,H*.305);c.moveTo(W*.68,H*.115);c.lineTo(W*.32,H*.305);c.stroke();
    c.fillStyle="#17191b";c.textAlign="center";c.textBaseline="middle";c.font=`700 ${W*.15}px sans-serif`;c.font=`700 ${W*.12}px sans-serif`;c.fillText("am 上午",W*.32,H*.49);c.fillText("midnight",W*.34,H*.66,W*.56);c.fillText("午夜",W*.32,H*.73);c.fillText("to 至",W*.5,H*.575);c.font=`700 ${W*.2}px sans-serif`;c.fillText("7",W*.8,H*.49);c.fillText("12",W*.8,H*.695);c.fillRect(0,H*.785,W,4);c.font=`600 ${W*.1}px sans-serif`;c.fillText("貨車除外",W/2,H*.84);c.fillText("Except goods vehicles",W/2,H*.93,W*.9);},256,523);};
  stop(-47.2,-3.4,PI);stop(-.95,12.6,0);stop(16.25,20,PI);
  {const x=16.35,z=-47.4;tube(ground,post,x,1.45,z,.035,2.9,.035,10);
    const d=new T.Mesh(new T.CircleGeometry(.36,32),new T.MeshStandardMaterial({roughness:.5,map:hk.canvas(256,256,(c,W)=>{c.fillStyle="#c2222a";c.fillRect(0,0,W,W);c.fillStyle="#efeee9";c.fillRect(W*.1,W*.42,W*.8,W*.16);})}));
    d.position.set(x,2.5,z-.05);d.rotation.y=PI;ground.add(d);const b=new T.Mesh(new T.CircleGeometry(.36,32),post);b.position.set(x,2.5,z-.03);ground.add(b);}
  // Lighting columns, a short arm over the road; the lane at x 7.8 stays clear.
  for(const [x,z,s] of [[-1.05,-24,1],[-1.05,20,1],[-1.05,62,1],[16.7,-68,-1],[-47.4,14,-1],[-47.4,-44,-1]]){
    tube(ground,post,x,4.6,z,.085,9.2,.05,12);tube(ground,post,x,.5,z,.12,1,.12,12);beam(ground,post,[x,9.1,z],[x+s*1.7,9.5,z],.06,.06);box(ground,galv,x+s*2.0,9.5,z,.75,.12,.26);}

  // ---- Hydrants: barrel, bonnet, two capped outlets.
  const hyd=(x,z,color)=>{const m=mat(color,.42,.15),pr=[[0,0],[.17,0],[.17,.05],[.12,.07],[.115,.52],[.15,.54],[.15,.6],[.125,.62],[.11,.72],[.06,.78],[.045,.86],[0,.86]].map(p=>new T.Vector2(...p));
    const g=new T.Mesh(new T.LatheGeometry(pr,16),m);g.position.set(x,0,z);g.castShadow=true;ground.add(g);
    for(const s of [-1,1]){const c=new T.Mesh(new T.CylinderGeometry(.062,.062,.13,12),m);c.rotation.x=PI/2;c.position.set(x,.44,z+s*.16);ground.add(c);const k=new T.Mesh(new T.CylinderGeometry(.03,.03,.05,6),m);k.rotation.x=PI/2;k.position.set(x,.44,z+s*.25);ground.add(k);}
    hk.contact(ground,x,.03,z,.8,.8,.5);};
  hyd(16.6,-14.6,0xa81f1c);hyd(-.95,46.5,0xa81f1c);hyd(-47.0,44.5,0xd0a21c);

  // ---- Covers, gully grates and tactile plates, laid flush.
  const flat=(tex,list)=>{const p=[],uv=[],ix=[];for(const [x,z,a,b,r=0] of list){const i=p.length/3,c=Math.cos(r),s=Math.sin(r);for(const [u,v] of [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){p.push(x+u*a*c+v*b*s,.012,z-u*a*s+v*b*c);uv.push(u+.5,v+.5);}ix.push(i,i+2,i+1,i,i+3,i+2);}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
    const m=new T.MeshStandardMaterial({map:tex,roughness:.75,metalness:.2,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});const q=new T.Mesh(g,m);q.receiveShadow=true;ground.add(q);};
  const iron=(c,W,H,grid)=>{const r=hk.rng(77);c.fillStyle="#3b3936";c.fillRect(0,0,W,H);c.strokeStyle="#1c1b1a";c.lineWidth=7;c.strokeRect(8,8,W-16,H-16);grid();for(let i=0;i<900;i++){c.fillStyle=`rgba(${r()<.5?"120,100,80":"20,20,20"},.18)`;c.fillRect(r()*W,r()*H,3,3);}};
  flat(hk.canvas(256,256,(c,W,H)=>iron(c,W,H,()=>{c.fillStyle="#56524c";for(let j=0;j<9;j++)for(let i=0;i<9;i++)c.fillRect(24+i*24+(j%2)*6,24+j*24,11,11);c.fillStyle="#1a1918";c.fillRect(W*.2,H*.47,20,9);c.fillRect(W*.74,H*.47,20,9);})),
    [[3.6,-20,.75,.75],[10.8,-55,.75,.75],[5.4,36,.75,.75],[11.6,60,.75,.75],[-3.2,-12,.62,.62],[-4.1,29,.62,.62],[17.2,-51,.62,.62],[17.1,8,.62,.62],[-45.6,20,.62,.62],[-44.8,-30,.62,.62],[-39,85.2,.62,.62],[-22,87,.62,.62]]);
  flat(hk.canvas(256,128,(c,W,H)=>iron(c,W,H,()=>{c.fillStyle="#0c0c0c";for(let i=0;i<9;i++)c.fillRect(26+i*23,18,11,H-36);})),
    [-80,-52,-26,4,33,58,82].flatMap(z=>[[.18,z,.3,.55],[15.45,z+6,.3,.55]]).concat([-60,-30,0,30,60].map(z=>[-48.35,z,.3,.55])));
  flat(hk.canvas(256,256,(c,W,H)=>{const r=hk.rng(5);c.fillStyle="#b69a58";c.fillRect(0,0,W,H);for(let j=0;j<6;j++)for(let i=0;i<6;i++){const x=21+i*42.6,yy=21+j*42.6;c.fillStyle="#8d7440";c.beginPath();c.arc(x+2,yy+3,11,0,7);c.fill();c.fillStyle="#c9ae6c";c.beginPath();c.arc(x,yy,10,0,7);c.fill();}for(let i=0;i<500;i++){c.fillStyle=`rgba(60,50,35,${r()*.25})`;c.fillRect(r()*W,r()*H,4,3);}c.strokeStyle="#6f5e38";c.lineWidth=4;c.strokeRect(0,0,W,H);}),
    [[-.75,1],[16.25,1]].flatMap(([x])=>[0,1,2,3,4,5,6,7].map(i=>[x,-91.8+i*.4,.4,.4])).concat([0,1,2,3,4,5,6,7,8,9].map(i=>[-46.6+i*.3,87.0-i*.3+1.2,.4,.4,PI/4])));

  // ---- The small lit red station box hanging under the arcade (2025-11-07, ref 49), without the operator's mark.
  {const m=new T.MeshStandardMaterial({color:0x8f1712,emissive:0xd3231a,emissiveIntensity:.8,roughness:.4});
    box(base,m,-7.6,5.25,34.6,.9,.62,.2);beam(base,dark,[-7.6,5.5,34.6],[-7.6,6.5,34.6],.05,.05);
  }

  // ---- Bins, and planter boxes of rose granite before the tower on Shanghai Street.
  for(const [x,z,o] of [[-1.6,24],[-46.4,40],[17.3,-9],[-1.7,-49,1],[-1.7,-61,1]]){box(ground,mat(o?0xc4622a:0x4a3b63,.6,.1),x,.5,z,.5,.95,.42);box(ground,dark,x,1.0,z,.54,.07,.46);box(ground,dark,x-.255*Math.sign(x+20),.78,z,.02,.16,.3);hk.contact(ground,x,.03,z,1.0,.9,.5);}
  for(const z of [56.8,59.6,62.4,-40,-46,-52,-58,-64,-70]) {box(ground,S.cordisSplitStone,-1.9,.36,z,1.1,.72,1.5);box(ground,S.shrubBaseMat,-1.9,.70,z,.9,.06,1.3);}
};
