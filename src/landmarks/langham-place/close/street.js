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

  // ---- Railings, signals, lighting columns, hydrants, covers and bins are the shared roadside things.
  const R=window.HK_PROPS.roadside({hk,group:ground,seed:"langham-place"});
  for(const [x0,z0,x1,z1] of [[-.75,-34,-.75,-8],[-.75,14,-.75,42],[-.75,52,-.75,80],[16.4,-12,16.4,42],[-47.3,48,-47.3,82],[-42,88.4,-8,88.4],[18.0,-92,18.0,-58]]) R.rail([[x0,z0],[x1,z1]]);

  // ---- Signals, plates and posts.
  R.signal(-46.9,-7.2,PI);R.signal(-47.0,83.0,PI*.75);R.signal(16.3,-92.6,PI);R.signal(-.9,-88.0,0);R.signal(-.9,86.6,.2);
  const plate=(x,z,ry,yy,wide,high,paint,W,H)=>{text(ground,wide,high,x+.05*Math.sin(ry),yy,z+.05*Math.cos(ry),ry,paint,W,H);const b=new T.Mesh(new T.PlaneGeometry(wide,high),post);b.position.set(x+.044*Math.sin(ry),yy,z+.044*Math.cos(ry));b.rotation.y=ry+PI;ground.add(b);};
  const stop=(x,z,ry)=>{tube(ground,post,x,1.35,z,.03,2.7,.03,10);plate(x,z,ry,2.28,.46,.94,(c,W,H)=>{c.fillStyle="#d9d7cf";c.fillRect(0,0,W,H);c.fillStyle="#d8a11d";c.fillRect(0,0,W,H*.42);
    c.beginPath();c.arc(W/2,H*.21,W*.34,0,7);c.fillStyle="#c5242b";c.fill();c.beginPath();c.arc(W/2,H*.21,W*.25,0,7);c.fillStyle="#1f4f9c";c.fill();
    c.strokeStyle="#c5242b";c.lineWidth=W*.08;c.beginPath();c.moveTo(W*.32,H*.115);c.lineTo(W*.68,H*.305);c.moveTo(W*.68,H*.115);c.lineTo(W*.32,H*.305);c.stroke();
    c.fillStyle="#17191b";c.textAlign="center";c.textBaseline="middle";c.font=`700 ${W*.15}px sans-serif`;c.font=`700 ${W*.12}px sans-serif`;c.fillText("am 上午",W*.32,H*.49);c.fillText("midnight",W*.34,H*.66,W*.56);c.fillText("午夜",W*.32,H*.73);c.fillText("to 至",W*.5,H*.575);c.font=`700 ${W*.2}px sans-serif`;c.fillText("7",W*.8,H*.49);c.fillText("12",W*.8,H*.695);c.fillRect(0,H*.785,W,4);c.font=`600 ${W*.1}px sans-serif`;c.fillText("Except goods vehicles",W/2,H*.85,W*.9);},256,523);};
  stop(-47.2,-3.4,PI);stop(-.95,12.6,0);stop(16.25,20,PI);
  {const x=16.35,z=-47.4;tube(ground,post,x,1.45,z,.035,2.9,.035,10);
    const d=new T.Mesh(new T.CircleGeometry(.36,32),new T.MeshStandardMaterial({roughness:.5,map:hk.canvas(256,256,(c,W)=>{c.fillStyle="#c2222a";c.fillRect(0,0,W,W);c.fillStyle="#efeee9";c.fillRect(W*.1,W*.42,W*.8,W*.16);})}));
    d.position.set(x,2.5,z-.05);d.rotation.y=PI;ground.add(d);const b=new T.Mesh(new T.CircleGeometry(.36,32),post);b.position.set(x,2.5,z-.03);ground.add(b);}
  // Lighting columns, a short arm over the road; the lane at x 7.8 stays clear.
  for(const [x,z,s] of [[-1.05,-24,1],[-1.05,20,1],[-1.05,62,1],[16.7,-68,-1],[-47.4,14,-1],[-47.4,-44,-1]]) R.lamp(x,z,s*PI/2);

  // ---- Hydrants: two red, the yellow one on Portland Street (2021-09-02).
  R.hydrant(16.6,-14.6);R.hydrant(-.95,46.5);R.hydrant(-47.0,44.5,{color:"yellow"});

  // ---- Covers, gully grates and tactile plates, laid flush.
  for(const [x,z,q] of [[3.6,-20,.75],[10.8,-55,.75],[5.4,36,.75],[11.6,60,.75],[-3.2,-12,.62],[-4.1,29,.62],[17.2,-51,.62],[17.1,8,.62],[-45.6,20,.62],[-44.8,-30,.62],[-39,85.2,.62],[-22,87,.62]]) R.cover(x,z,{size:q});
  for(const z of [-80,-52,-26,4,33,58,82]){R.grate(.18,z,{turn:PI/2});R.grate(15.45,z+6,{turn:PI/2});}
  for(const z of [-60,-30,0,30,60]) R.grate(-48.35,z,{turn:PI/2});
  for(const x of [-.75,16.25]) R.tactile(x,-90.4,{count:8,turn:PI/2});
  R.tactile(-45.25,86.85,{count:10,turn:PI/4});

  // ---- The small lit red station box hanging under the arcade (2025-11-07, ref 49), without the operator's mark.
  {const m=new T.MeshStandardMaterial({color:0x8f1712,emissive:0xd3231a,emissiveIntensity:.8,roughness:.4});
    box(base,m,-7.6,5.25,34.6,.9,.62,.2);beam(base,dark,[-7.6,5.5,34.6],[-7.6,6.5,34.6],.05,.05);
  }

  // ---- Bins, and planter boxes of rose granite before the tower on Shanghai Street.
  for(const [x,z,o] of [[-1.6,24],[-46.4,40],[17.3,-9],[-1.7,-49,1],[-1.7,-61,1]]) R.bin(x,z,x>-20&&x<8?-PI/2:PI/2,o?{color:0xc4622a}:{});
  for(const z of [56.8,59.6,62.4,-40,-46,-52,-58,-64,-70]) {box(ground,S.cordisSplitStone,-1.9,.36,z,1.1,.72,1.5);box(ground,S.shrubBaseMat,-1.9,.70,z,.9,.06,1.3);}
  R.finish("langham_street");
};
