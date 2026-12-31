// K11 MUSEA close by: names over the shops, the fittings of the sign boxes, the mirror tiles of the Visual Corridor, the garden
// arcade and the greenhouse, light fittings, weathering. The map does not load this file. Sources: studio/landmarks/k11.md.
window.K11Close=k=>{
  const {T,hk,rnd,root,mall,roof,artus,M,std,face,block,flat,rect,lane,dress,along,skin,ledge,bar,wall,PORTALS,WOOD,GLOW}=k,P=window.HK_PROPS;
  const many=(g,geo,m,L,name)=>{const i=new T.InstancedMesh(geo,m,L.length),o=new T.Object3D(),c=new T.Color();L.forEach(([x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0,col],n)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz,"YXZ");o.scale.set(sx,sy,sz);o.updateMatrix();i.setMatrixAt(n,o.matrix);if(col!==undefined)i.setColorAt(n,c.set(col));});i.name=name;i.castShadow=i.receiveShadow=true;g.add(i);return i;};
  // a tuft of seven blades for whatever grows in rows
  const tuft=new T.BufferGeometry();{const p=[];for(let i=0;i<7;i++){const a=i*2.4,c=Math.cos(a),s=Math.sin(a),r=.5+(i%3)*.3;p.push(-s*.28,-.8,c*.28,s*.28,-.8,-c*.28,c*r,.5+(i%2)*.5,s*r);}tuft.setAttribute("position",new T.Float32BufferAttribute(p,3));tuft.computeVertexNormals();M.tuft=std("#ffffff",1,0,{side:T.DoubleSide});}
  const unit=new T.BoxGeometry(1,1,1),drum=new T.CylinderGeometry(1,1,1,12);

  // ---- names, only those a dated photograph shows (09-2022, 05-2022, 09-2024, 03-2025), in plain letters
  const NAMES=[["Cartier","italic 500 92px 'Snell Roundhand','Apple Chancery',cursive","#fbf6ea"],["SAINT LAURENT","700 74px 'Helvetica Neue',Arial,sans-serif","#dcb05c"],["GUCCI","500 92px 'Times New Roman',serif","#3f3c37"],["LOEWE","500 84px 'Times New Roman',serif","#2d2b29"],["GIORGI","500 74px 'Times New Roman',serif","#2d2b29"],["KUBE","500 84px 'Helvetica Neue',Arial,sans-serif","#2a271f"],["VICTORIA DOCK","700 88px 'Helvetica Neue',Arial,sans-serif","#f7f5f0"]];
  const page=hk.canvas(1024,896,(c,w)=>{c.clearRect(0,0,w,896);c.textAlign="center";c.textBaseline="middle";NAMES.forEach(([t,f,q],i)=>{c.font=f;if(i===6){c.fillStyle="#7d776e";for(let j=1;j<7;j++)c.fillText(t,w/2+j*.8,i*128+66+j*.5,w-20);}c.fillStyle=q;c.fillText(t,w/2,i*128+66,w-20);});});page.colorSpace=T.SRGBColorSpace;page.anisotropy=8;
  M.names=std("#ffffff",.5,.1,{map:page,transparent:true,alphaTest:.35,emissive:"#ffffff",emissiveMap:page,emissiveIntensity:.12});GLOW.push([M.names,.12,1.6]);
  const name=(i,w,t,y,h,d)=>{const s=h*8,v1=1-i/7,v0=1-(i+1)/7;w.pane(mall,M.names,t-s/2,t+s/2,y,y+h,d,[[0,v0],[1,v0],[1,v1],[0,v1]]);};
  name(0,wall([-13.7,56.2],[-4,56]),4.4,10.7,2,.28);name(1,wall([9.6,55.9],[27.2,53.6]),13.6,11.95,1.35,.12);name(2,wall([31.6,52.6],[51.4,45.6]),10.3,11.6,1.5,.4);
  {const l=lane(k.inset(k.N,.7).slice(1)),[x,z]=along(l,.15),[u,v]=along(l,3),b=wall([x,z],[u,v]);b.bar(mall,M.white,0,b.L,7.2,8.5,-.9,-.5);name(4,b,b.L/2,7.4,.85*b.L/4.3+.1,-.47);}
  {const l=lane(k.inset(k.N,.7).slice(1)),[x,z]=along(l,62),[u,v]=along(l,68.4);name(3,wall([x,z],[u,v]),3.2,3.95,.95,.34);}
  // raised letters on the low white wall; what follows DOCK stands behind a tree in the photograph and is left out
  k.lowName=name;k.sign=(g,i,q)=>k.face(g,M.names,q,[[.27,1-(i+1)/7],[.73,1-(i+1)/7],[.73,1-i/7],[.27,1-i/7]]);
  // a cluster of coloured glass rods hangs at that door
  {const L=[];for(let i=0;i<60;i++){const a=i*2.4,r=.1+.75*Math.sqrt(i/60);L.push([40.9+Math.cos(a)*r,6.02-r*.9+rnd()*.35+.25,-20+Math.sin(a)*r,.05,.55,.05]);}M.rod=std("#c98a9c",.25,.1,{emissive:"#ff9fbb",emissiveIntensity:.25});many(mall,unit,M.rod,L,"k11_chandelier");block(mall,M.dark,40.6,41.2,6.45,6.55,-20.3,-19.7);block(mall,M.dark,40.88,40.92,6.5,8.1,-20.02,-19.98);}

  // ---- the sign boxes: glass on rods with small steel studs, one storey line behind
  {const L=[],R=[];for(const [pts,y0,y1] of [[[[24.9,-21],[24.6,-23.8],[23.4,-25.2],[9.6,-29.9],[8.4,-24]],15.4,25],[[[-60,-15],[-61.1,-19.7],[-75.6,-10.4],[-73.6,-6.5]],15,22.2],[[[-3.3,52],[-3.6,56.4],[7,57.6],[8.6,54]],15.2,23.4],[[[55.6,42],[56.2,46.8],[74.3,37.2],[74,33]],15.6,23.8]]){const l=lane(pts,1.5);
      for(let t=.6;t<l.len;t+=1.45){const [x,z,a,b]=along(l,t);for(let y=y0+.5;y<y1;y+=.95)L.push([x+a*.05,y,z+b*.05,.045,.045,.045]);R.push([x+a*.03,(y0+y1)/2,z+b*.03,.014,y1-y0,.014]);}}
    many(mall,new T.TetrahedronGeometry(1.3),M.steel,L,"k11_glass_studs");many(mall,unit,M.steel,R,"k11_glass_rods");}
  // ---- gates: door leaves with open hexagons and long wooden pulls, a lamp of pierced metal on either side (07-2021)
  const comb=hk.canvas(128,384,(q,w,h)=>{q.clearRect(0,0,w,h);q.strokeStyle="#b3a898";q.lineWidth=5;const s=w/3.46;for(let b=-1;b<9;b++)for(let a=-1;a<3;a++){const x=(a+(b&1)*.5)*s*1.732,y=b*s*1.5;q.beginPath();for(let i=0;i<=3;i++)q.lineTo(x+s*Math.sin(i*1.0472),y+s*Math.cos(i*1.0472));q.stroke();}q.lineWidth=9;q.strokeRect(0,0,w,h);});comb.colorSpace=T.SRGBColorSpace;M.comb=std("#ffffff",.5,.3,{map:comb,alphaTest:.4,transparent:false});
  for(const {w,s,n} of PORTALS){for(let i=0;i<n;i++){const a=i*s+.12,b=(i+1)*s-.12,e=(a+b)/2;for(const [p,q] of [[a,e-.04],[e+.04,b]]){w.pane(mall,M.comb,p+.06,q-.06,.16,2.92,-.6,[[0,0],[1,0],[1,1],[0,1]]);for(const t of [p,q-.06])w.bar(mall,M.dark,t,t+.06,.05,3,-.66,-.56,true,false);w.bar(mall,M.dark,p,q,.04,.18,-.66,-.56,false);}for(const t of [e-.13,e+.07])w.bar(mall,M.redwood,t,t+.06,.2,2.9,-.56,-.46);}
    for(const t of [-.75,w.L+.75]){w.bar(mall,M.lit,t-.13,t+.13,3.7,6.2,-.66,-.36);for(let y=3.7;y<6.3;y+=.28)w.bar(mall,M.bronze,t-.15,t+.15,y,y+.05,-.68,-.34);for(const u of [-.15,-.02,.11])w.bar(mall,M.bronze,t+u,t+u+.04,3.6,6.3,-.4,-.33);}}
  // at the gate from the drive: tubes of pierced brass on two brackets, a ball of ferns under each (03-2023)
  for(const [w,t] of k.near.tubes){const [x,,z]=w.at(t,0,.42),L=[];for(let i=0;i<8;i++)L.push([x+.13*Math.cos(i*.785),5.7,z+.13*Math.sin(i*.785),.03,1.9,.03]);for(const y of [4.75,4.95,6.45,6.65])L.push([x,y,z,.34,.07,.34]);many(mall,unit,M.gold,L,"k11_brass_tubes");w.bar(mall,M.lit,t-.09,t+.09,4.8,6.6,.33,.51);w.bar(mall,M.gold,t-.05,t+.05,4.8,4.88,.1,.4);w.bar(mall,M.gold,t-.05,t+.05,6.5,6.58,.1,.4);}
  // the floors before the harbour gate and the gate from the drive: rings of triangles, pale and grey, round one centre
  {const t=hk.canvas(512,512,(q,w)=>{const o=w/2;q.fillStyle="#b4a995";q.fillRect(0,0,w,w);for(let k=9;k>0;k--){const a=o*k/9,b=o*(k-1)/9,n=k>5?36:18;q.fillStyle=k&1?"#c9bfad":"#a59a87";q.beginPath();q.arc(o,o,a,0,6.3);q.fill();q.fillStyle=k&1?"#6f685e":"#7f776b";for(let i=0;i<n;i++){const u=i/n*6.2832+(k&1)*3.1416/n,v=3.1416/n;q.beginPath();q.moveTo(o+a*Math.cos(u-v),o+a*Math.sin(u-v));q.lineTo(o+a*Math.cos(u+v),o+a*Math.sin(u+v));q.lineTo(o+b*Math.cos(u),o+b*Math.sin(u));q.fill();}}});t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;M.mosaic=std("#ffffff",.6,0,{map:t});const n=48;for(let i=0;i<n;i++){const p=[i,i+1].map(j=>[Math.cos(j/n*6.2832),Math.sin(j/n*6.2832)]),R=4.6;for(const [x,y,z] of [[.9,.05,57.4],[53.9,.09,23.8]])face(mall,M.mosaic,[[x,y,z],[x+p[1][0]*R,y,z+p[1][1]*R],[x+p[0][0]*R,y,z+p[0][1]*R]],[[.5,.5],...[1,0].map(j=>[.5+p[j][0]/2,.5+p[j][1]/2])]);}}

  // ---- what stands behind the shop windows
  {const s=window.K11Boutique({T,group:mall,random:hk.rng(41)});for(const o of k.SHOPS)s.room(o);s.finish("k11_shops");GLOW.push([{set emissiveIntensity(v){s.light(v);}},0,1]);}
  // water marks on the stone under the planters (09-2024)
  {const t=hk.canvas(1024,128,(q,w,h)=>{const r=hk.rng(77);q.clearRect(0,0,w,h);for(let i=0;i<190;i++){const x=r()*w,d=h*(.25+r()*r()*.75),l=q.createLinearGradient(0,0,0,d);l.addColorStop(0,`rgba(58,50,42,${.16+r()*.3})`);l.addColorStop(1,"rgba(58,50,42,0)");q.fillStyle=l;q.fillRect(x,0,1.5+r()*r()*22,d);}});t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.anisotropy=8;M.streak=std("#ffffff",.9,0,{map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
    for(const {l,y} of k.HEDGES)if(y<38)for(let i=1;i<l.p.length;i++){const a=l.at(i-1,.02),b=l.at(i,.02),A=l.R[i-1],B=l.L[i],n=[[A[0],0,A[1]],[B[0],0,B[1]]],u=l.s[i-1]/9,v=l.s[i]/9;face(mall,M.streak,[[a[0],y-1.55,a[1]],[b[0],y-1.55,b[1]],[b[0],y-.02,b[1]],[a[0],y-.02,a[1]]],[[u,0],[v,0],[v,1],[u,1]],[n[0],n[1],n[1],n[0]]);}}
  // ---- light: spots under the first tier and the folded ceiling, a line of white at the foot of the glass tubes
  {const L=[],spot=(x,y,z)=>L.push([x,y,z,.16,.03,.16]);const l=lane(k.inset(k.N,1.3).slice(1));for(let t=2;t<l.len;t+=2.2){const [x,z]=along(l,t);spot(x,13.18,z);}for(let i=0;i<46;i++){const z=-49+i*1.9,x=57+(z+49)*.13+(i%3-1)*5.4;spot(x,7.9,z);}
    M.spot=std("#efe6d4",.5,0,{emissive:"#ffe2b4",emissiveIntensity:.5});GLOW.push([M.spot,.5,3]);many(mall,unit,M.spot,L,"k11_spots");}
  M.wash=std("#a2968a",.5,.2,{emissive:"#f2f6ff",emissiveIntensity:0});GLOW.push([M.wash,0,1.3]);
  for(const {l,y0} of k.FLUTES)skin(mall,M.wash,l,y0+.12,y0+.2,.56);
  // behind the glass tubes: rows of round lamps over the tables (09-2022); two boxes of bronze that are doors (12-2020)
  {const L=[];for(const {l,hem} of k.FLUTES)for(let t=2;t<l.len-1;t+=1.27){if(Math.floor(t/9)%3===2)continue;const [x,z,a,b]=along(l,t);L.push([x-a*.24,hem-.75-(Math.floor(t/3)%2)*.3,z-b*.24,.1,.1,.1]);}M.globe=std("#f1ede4",.4,0,{emissive:"#ffe9c4",emissiveIntensity:.35});GLOW.push([M.globe,.35,2.2]);many(mall,new T.IcosahedronGeometry(1,0),M.globe,L,"k11_globes");}
  for(const [w,m] of [[wall([-.62,38.6],[-.75,34.8]),M.foyer],[wall([19.86,28.4],[19.78,32.8]),M.foyer]]){w.bar(mall,M.bronze,-.12,w.L+.12,36.05,36.4,-.2,.95);for(const t of [-.12,w.L])w.bar(mall,M.bronze,t,t+.12,33.1,36.05,-.2,.95);w.pane(mall,m,0,w.L,33.1,36.05,.5);w.bar(mall,M.dark,w.L/2-.03,w.L/2+.03,33.1,36.05,.5,.56);for(const s of [-.12,.09])w.bar(mall,M.steel,w.L/2+s,w.L/2+s+.03,34,35.2,.52,.6);}

  // ---- Visual Corridor: mirror tiles hung at every angle in a frame of bronze (Leigh & Orange with K11; 09-2022)
  {const {x0,x1,z0,z1,y}=k.VOID,L=[],C=["#5b6d66","#87958e","#b3b1a4","#b99c5c","#dcd6c2","#2f3a37","#717c80","#cdb478"],n=17,m=18;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const x=x0+.9+(x1-x0-1.8)*i/(n-1),z=z0+1.2+(z1-z0-2.4)*j/(m-1)-(x-x0)*.12;if(rnd()<.06)continue;L.push([x,y-.55-rnd()*.5,z,.84,.03,.84,(rnd()-.5)*.55,(rnd()-.5)*.2,(rnd()-.5)*.55,C[Math.floor(rnd()*8)]]);}
    M.edge=std("#8b8177",.6,.2,{emissive:"#ffc873",emissiveIntensity:0});k.GLOW.push([M.edge,0,1.5]);M.mirror=std("#ffffff",.18,.25,{emissive:"#d8d3b4",emissiveIntensity:.26});many(artus,unit,M.mirror,L,"k11_mirror_tiles");const l=lane([[x0-.4,z1-.2],[x1+.6,z1-2.4],[x1-.4,z0-3.4],[x0-.4,z0+.2]],2.4,true);bar(artus,M.slab,l,y-1.2,y,-.1,.55);skin(artus,M.edge,l,y-1.2,y-1.1,.59);skin(artus,M.dark,dress([...l.p].reverse(),true),y-1.2,y,.1);}

  // ---- the garden arcade: nine ribs, glass between and over them (aerial photograph: 15.6 by 2.9 m)
  {const Y=38.06,cx=-12.1,cz=-9.6,W=15.6,A=.03,co=Math.cos(A),si=Math.sin(A),at=(a,b)=>[cx+a*co+b*si,cz-a*si+b*co],B=1.335,rib=window.makeGardenRib(T);M.rib=std("#86533b",.43,.31);
    many(roof,rib,M.rib,Array.from({length:9},(_,j)=>{const [x,z]=at((j/8-.5)*W,0);return [x,Y,z,1,1,1,0,A,0];}),"k11_garden_ribs").geometry.name="makeGardenRib";
    const arc=[[-B,.05],[-B,2.36],[-1.289,2.59],[-1.159,2.784],[-.965,2.914],[-.735,2.96],[.735,2.96],[.965,2.914],[1.159,2.784],[1.289,2.59],[B,2.36],[B,.05]],pt=(a,[b,y])=>{const [x,z]=at(a,b);return [x,Y+y,z];};
    for(let i=1;i<arc.length;i++){const q=[pt(-W/2,arc[i-1]),pt(W/2,arc[i-1]),pt(W/2,arc[i]),pt(-W/2,arc[i])];face(roof,M.rail,q);face(roof,M.rail,[...q].reverse());}
    flat(roof,M.bark,[at(-W/2,B),at(W/2,B),at(W/2,-B),at(-W/2,-B)],Y+.02);const L=[];for(let j=0;j<48;j++)for(const s of [-1,1]){const [x,z]=at(-W/2+W*(j+.5)/48,s*(B+.02));L.push([x,Y+1.2,z,.03,2.3,.05,0,A,0]);}for(const s of [-1,1]){const [x,z]=at(0,s*(B+.02));L.push([x,Y+2.36,z,W,.08,.08,0,A,0]);}for(let j=0;j<8;j++){const [x,z]=at((j/8-.4375)*W,0);L.push([x,Y+.45,z-.9,1.3,.07,.42,0,A,0],[x-.5,Y+.22,z-.9,.06,.42,.36,0,A,0],[x+.5,Y+.22,z-.9,.06,.42,.36,0,A,0]);}many(roof,unit,M.bronze,L,"k11_arcade_frame");}

  // ---- the greenhouse of the eighth floor: 12.8 by 8.6 m, thin steel, a low pitched roof, growing benches (LAAB)
  {const Y=43.72,cx=61.36,cz=-3.72,A=-Math.PI/2+.018,W=12.77,D=8.62,co=Math.cos(A),si=Math.sin(A),at=(a,y,b)=>[cx+a*co+b*si,y,cz-a*si+b*co],pitch=b=>Y+2.85-b*.115,L=[],put=(a,y,b,w,h,d)=>L.push([...at(a,y,b),w,h,d,0,A,0]);
    for(const s of [-1,1]){for(let j=-10;j<=10;j++)put(j*.61,(pitch(s*D/2)+Y)/2,s*D/2,.035,pitch(s*D/2)-Y,.12);put(0,pitch(s*D/2)-.1,s*D/2,W,.08,.13);put(0,Y+1.05,s*D/2,W,.05,.08);for(let j=-6;j<=6;j++){const b=j*D/12;put(s*W/2,(pitch(b)+Y)/2,b,.12,pitch(b)-Y,.035);}}
    for(let i=-6;i<=6;i++)put(0,pitch(i*D/12)+.03,i*D/12,W,.05,.05);for(let i=-3;i<=3;i++)L.push([...at(i*2.05,pitch(0)-.1,0),.07,.12,D,Math.atan(.115),A,0]);many(roof,unit,M.bronze,L,"k11_greenhouse_frame");
    const c=[[-W/2,D/2],[W/2,D/2],[W/2,-D/2],[-W/2,-D/2]];c.forEach(([a,b],i)=>{const [u,v]=c[(i+1)%4],q=[at(a,Y,b),at(u,Y,v),at(u,pitch(v),v),at(a,pitch(b),b)];face(roof,M.rail,q);face(roof,M.rail,[...q].reverse());});face(roof,M.rail,c.map(([a,b])=>at(a,pitch(b)+.05,b)));flat(roof,M.bark,c.map(([a,b])=>{const q=at(a,0,b);return [q[0],q[2]];}),Y+.02);
    const S=[],V=[];for(const b of [-2.6,0,2.6]){S.push([...at(0,Y+.72,b),W-2.4,.1,1.1,0,A,0]);for(const a of [-4.6,0,4.6])S.push([...at(a,Y+.34,b),.08,.68,.9,0,A,0]);for(let i=0;i<34;i++)V.push([...at(-4.9+i*.3,Y+.95+rnd()*.1,b+(rnd()-.5)*.6),.2,.2+rnd()*.16,.2,0,rnd()*3,0,["#6f8f3f","#8fa653","#55753a","#a9a14e"][i%4]]);}many(roof,unit,M.white,S,"k11_benches");many(roof,tuft,M.tuft,V,"k11_seedlings");
    // rows of raised crop beds beside it
    const R=[],G=[];for(let i=0;i<5;i++)for(let j=0;j<3;j++){const x=68.6+i*1.95,z=-7.2+j*2.7;R.push([x,43.92,z,1,.62,2.2]);for(let n=0;n<9;n++)G.push([x+(rnd()-.5)*.7,44.2+rnd()*.1,z-1+n*.25,.19,.22+rnd()*.15,.19,0,rnd()*3,0,["#6f8f3f","#93a94f","#4f6e35"][(i+j+n)%3]]);}many(roof,unit,M.white,R,"k11_crop_boxes");many(roof,tuft,M.tuft,G,"k11_crops");}

  // ---- terraces of the flats and the sky deck: low chairs and tables
  {const L=[];for(const {l,y} of k.SHEETS)for(let t=3;t<l.len;t+=5.4){if(rnd()<.55)continue;const [x,z,a,b]=along(l,t),q=Math.atan2(a,b);L.push([x-a*.95,y+.34,z-b*.95,.62,.4,.6,0,q,0]);}for(const z of [12.8,15.9,18.9,22,25.2])for(const [u,v] of [[-.9,0],[.9,0],[0,.9]])L.push([-82.6+u,35.92,z+v,.55,.6,.55]);many(artus,unit,std("#9f968a",.9),L,"k11_seats");}

  // The single viewer has no street of its own: the pavement runs on a few metres and fades.
  if(k.studio){const g=k.group("forecourt"),r=P.roadside({hk,group:g,seed:"k11"}),o=[[77,-57],[77.4,-26],[86,-17],[86,31],[75,36],[53,46],[27,55],[-14,58],[-52,58],[-82,50],[-86,25],[-85,10],[-81,-8],[-71,-26],[-60,-27],[-40,-36.5],[-6,-38],[10,-50],[32,-50],[38,-53],[55,-58]];
    flat(g,M.pave,o,-.04);r.fade(o,{surface:"bricks",width:4,out:9,y:-.03,closed:true,side:1});r.finish("k11_fade");}
  window.K11Garden(k,many);
  // where the buttons of the viewer stand
  root.userData.detailViews={
    salisbury:{target:[0,49,-6],theta:-2.7,phi:1.32,span:146,frameWidth:215},harbour:{target:[2,47,30],theta:.3,phi:1.42,span:124,frameWidth:215},
    entrance:{target:[17,9,-25],theta:-2.75,phi:1.7,distance:34,fieldOfView:58},portal:{target:[62,5,26],theta:.42,phi:1.62,distance:32,fieldOfView:58,exposure:1.2},
    pierwing:{target:[84,22,4],theta:1.05,phi:1.5,distance:58,fieldOfView:48},drive:{target:[57,6,-44],theta:-2.95,phi:1.62,distance:27,fieldOfView:62},
    roofplan:{target:[-1,40,0],theta:0,phi:.12,span:122,frameWidth:190},roof:{target:[-18,39,-2],theta:-2.75,phi:.8,span:52,frameWidth:74},nature:{target:[60,44,-3],theta:2.5,phi:.78,span:44,frameWidth:62},
    threshold:{target:[17,2.4,-24],theta:-2.8,phi:1.58,distance:11,fieldOfView:52},folds:{target:[60,7.4,-10],theta:-.2,phi:1.86,distance:14,fieldOfView:64},night:{target:[4,47,40],theta:.35,phi:1.5,distance:158,fieldOfView:50,lightScale:[.24,.18,.29],exposure:1.25},
    living:{target:[-82,24,18],theta:-1.75,phi:1.42,distance:78,fieldOfView:46},arches:{target:[-11.4,39.5,-9.6],theta:.95,phi:1.36,distance:14,fieldOfView:45},greenhouse:{target:[62,44.8,-3.7],theta:1.42,phi:1.14,distance:19,fieldOfView:45},
    marquee:{target:[0,2.53,5.5],theta:.14,phi:1.68,distance:7.46,fieldOfView:53,exposure:.92},arthouse:{target:[.23,1.95,-2.41],theta:-.035,phi:1.571,distance:10.25,fieldOfView:72,exposure:.77},tickets:{target:[1.26,1.82,-3.83],theta:-.44,phi:1.53,distance:6.65,fieldOfView:57,exposure:.83}
  };
  if(k.studio){k.cinema=window.K11Cinema(k);k.cinema.visible=false;}
  // rain leaves faint runs under the bands and on the walls that face the lane (09-2024)
  root.userData.afterFinish=()=>{k.rooms.finish(root);const aged=P.weather({hk});aged(M.stone,"stone",{runs:.3,foot:.14,broad:.1,patch:0,salt:0});aged(M.pier,"stone",{runs:.12,foot:.2,broad:.06,patch:0,salt:0});aged(M.dim,"stone",{runs:.12,foot:.2,broad:.08,patch:0,salt:0});aged(M.deck,"concrete",{runs:0,broad:.14,patch:.08,foot:0});aged.finish(root);};
};
