// The square between the two blocks: three levels from Wing Lok Street up to Queen's Road Central.
// Outlines of pools and steps: OpenStreetMap; shapes and colours: photographs of 28 August 2026.
window.buildCoscoPlaza=(K,M,detail)=>{
  const {hk,far,front,flatTop,prism,block,emit,rect,many,lathe,set}=K,{cream,soffit,paving,pink,copper,marble,water,granite,base,fin}=M,T=K.T;
  const LOW=.35,MID=1.95,HALF=2.4,TOP=4.0,DISC=4.45,FX=7.4,FZ=32.8,w="square";
  const circle=(x,z,r,a0=0,a1=Math.PI*2,n=far?16:36,rz=r)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return [x+r*Math.cos(a),z+rz*Math.sin(a)];});
  // Flight of steps climbing to +z; `bow` curves every step out towards the foot.
  function flight(x0,x1,z0,z1,y0,y1,n,bow){
    const k=far?3:8,m=far?Math.ceil(n/2):n;
    for(let i=0;i<m;i++){const za=z0+(z1-z0)*i/m,zb=z0+(z1-z0)*(i+1)/m,ya=y0+(y1-y0)*i/m,yb=y0+(y1-y0)*(i+1)/m;
      for(let j=0;j<k;j++){const X=t=>x0+(x1-x0)*t,Z=(z,t)=>z-(z>z1-.001?0:bow)*(1-(2*t-1)**2),a=j/k,b=(j+1)/k;
        emit(w,M.riser,[[X(b),ya,Z(za,b)],[X(a),ya,Z(za,a)],[X(a),yb,Z(za,a)],[X(b),yb,Z(za,b)]].reverse().reverse());
        emit(w,pink,[[X(a),yb,Z(za,a)],[X(b),yb,Z(za,b)],[X(b),yb,Z(zb,b)],[X(a),yb,Z(zb,a)]].reverse(),[[X(a),za],[X(b),za],[X(b),zb],[X(a),zb]].reverse());}}
  }
  // sides of a flight, so that nothing shows under the treads
  const cheeks=(x0,x1,z0,z1,y0,y1,n)=>{for(const q of [[[x0,z0],[x0,z1]],[[x1,z1],[x1,z0]]]){const F=front(q),L=z1-z0,up=q[0][1]===z0,e=[[up?L:0,y0]],o=[];for(let i=0;i<n;i++){const a=L*i/n,b=L*(i+1)/n,y=y0+(y1-y0)*(i+1)/n;o.push([a,y],[b,y]);}
    if(up)e.push(...o.reverse(),[0,y0]);else e.push([L,y0],...o.map(([u,y])=>[L-u,y]));F.poly(w,pink,e);}};
  // Stone balustrade along a line on the plan at height y: coping, turned balusters, foot, and piers.
  const balusters=[],pots=[],big=[];
  function balustrade(line,y,{piers=[0,1],urns=[],wall=0,both=true}={}){
    const F=front(line,{round:line.length>3}),G=front([...line].reverse(),{round:line.length>3}),L=F.L;
    for(const Q of [F,G]){Q.quad(w,cream,0,L,y-wall,y+.18,.14);Q.quad(w,cream,0,L,y+.78,y+.98,.17);}
    F.box(w,cream,0,L,y+.98,y+1.0,-.17,.17,"lru");
    if(far)for(const Q of [F,G])Q.quad(w,M.pales,0,L,y+.18,y+.78,0);else for(let u=.2;u<L-.1;u+=.2)balusters.push(F.p(u,y+.18,0));
    for(const t of piers){const p=F.p(t*L,y,0);block(w,cream,p[0]-.38,p[0]+.38,y-wall,y+1.12,p[2]-.38,p[2]+.38,"u");if(urns.includes(t))pots.push([p[0],y+1.12,p[2]]);}
    return F;
  }

  // ---- the lower square with its sun, and the ground round the buildings
  // The north edge follows the lay-by in front of the square (OpenStreetMap way 1215805491; photographs of November 2022).
  const edge=new T.CatmullRomCurve3([[21.6,-31.6],[16,-34],[12.4,-30],[7,-27.6],[1,-27],[-3.6,-27.9],[-6.2,-28.6],[-8.5,-25.6]].map(([x,z])=>new T.Vector3(x,0,z)),false,"centripetal").getSpacedPoints(far?9:26).map(v=>[v.x,v.z]);
  flatTop(w,paving,[[-8.5,-25.6],[-8.5,9.1],[2.4,9.1],[2.4,13.2],[3.4,13.2],[3.4,11.2],[4.9,11.8],[6.3,11.95],[8.0,11.7],[9.2,11.15],[10.1,13],[10.7,13],[10.7,8.6],[29.8,8.6],[33,2.3],[37.4,-4.2],[21.7,-4.2],[21.6,-31.6],...edge.slice(1,-1)],LOW);
  const kerbs=front(edge,{round:true});kerbs.box(w,base,0,kerbs.L,-.2,.17,-.1,.36,""); // one step up from Wing Lok Street
  front(edge).quad(w,base,0,front(edge).L,-.2,LOW);
  // half-round steps at the foot of the clock tower
  for(let i=-2;i<5;i++){const r=6.4-i*.36,y=[.12,.24,.48,.61,.74,.87,1.0][i+2],y0=y-.13,q=[...circle(24.4,-29.6,r,Math.PI*.62,Math.PI*1.7,far?10:24),[29.6-i*.1,-31.7]];
    for(let j=0;j<q.length-1;j++){const a=q[j],b=q[j+1];emit(w,base,[[b[0],y0,b[1]],[a[0],y0,a[1]],[a[0],y,a[1]],[b[0],y,b[1]]]);}
    flatTop(w,base,[...q,[24.4,-29.6]],y);}
  flatTop(w,M.floor,rect(22.8,30,-31,-22.6),1.03);

  // ---- up to the middle terrace: two curved flights, the dolphin pool between them
  flight(-5.4,2.6,9.0,13.2,LOW,MID,11,1.1);flight(10.5,17.6,8.4,12.6,LOW,MID,11,1.1);if(!far){cheeks(-5.4,2.6,9.0,13.2,LOW,MID,11);cheeks(10.5,17.6,8.4,12.6,LOW,MID,11);}
  for(const q of [[[10.55,12.3],[9.95,12.55]],[[2.7,13.0],[2.3,13.0]]]){const F=front(q);F.quad(w,cream,0,F.L,LOW-.05,MID);} // between the flights and the wall of the pool
  // one smooth curve through the corners of the map outline; the seat closes it towards the square
  const round=(q,k)=>{const c=new T.CatmullRomCurve3(q.map(([x,z])=>new T.Vector3(x,0,z)),false,"centripetal");return c.getSpacedPoints(k).map(v=>[v.x,v.z]);};
  const horse=round([[9.3,11.0],[10.0,12.6],[9.75,14.8],[8.0,16.5],[5.9,16.85],[4.2,16.3],[2.9,14.9],[2.5,13.2],[3.3,11.2]],far?12:30),seat=[[3.3,11.2],[4.9,11.6],[6.3,11.75],[8.0,11.5],[9.3,11.0]],pool=[...horse,...seat.slice(1,-1)];
  flatTop(w,M.poolFloor,pool,LOW+.12);if(!far)flatTop(w,M.pool,pool,LOW+.4);
  const rim=far?seat:round(seat,14);
  for(const q of [rim,[...rim].reverse()]){const F=front(q,{round:true});F.quad(w,cream,0,F.L,LOW-.1,LOW+.55,.2);if(q===rim){F.box(w,cream,0,F.L,LOW+.46,LOW+.58,-.34,.3,"");if(!far)F.roll(w,cream,0,F.L,LOW+.58,.06,.28);}}
  if(!far)for(const q of [horse,[...horse].reverse(),rim,[...rim].reverse()]){const F=front(q,{round:true});F.quad(w,M.ochre,0,F.L,LOW+.1,LOW+(q.length>20?.78:.5),q.length>20?.19:.25);} // the stone is stained ochre where the water stands
  balustrade(horse,MID,{piers:[0,.33,.66,1],urns:[0,.33,.66,1],wall:MID-LOW+.1});
  flatTop(w,pink,[[-8.3,8.9],[-5.4,8.9],[-5.4,13.0],[2.45,13.0],...[...horse].reverse().filter(([,z])=>z>13.05),[10.05,12.5],[10.5,12.3],[17.6,12.3],[17.6,8.4],[29.2,8.4],[27.6,12.5],[26.6,16.1],[25.5,20.7],[24.9,25.6],[24.6,30.3],[24.7,33.5],[19.6,33.3],[19.6,30.8],[12.6,30.8],[12.6,32],[2.2,32],[2.2,31.6],[-5,31.6],[-8.3,31.6]],MID);
  for(const [q,o] of [[[[-5.4,9.0],[-5.4,13.2]],1],[[[17.6,8.4],[17.6,12.6]],0]]){const F=balustrade(q,MID,{piers:[0,1],urns:[1],wall:MID-LOW+.1});}
  front([[-8.3,8.9],[-5.4,8.9]]).quad(w,cream,0,2.9,LOW,MID);front([[17.6,8.4],[29.2,8.4]]).quad(w,cream,0,11.6,LOW,MID,0);front([[-5.4,8.9],[-8.3,8.9]]).quad(w,cream,0,2.9,LOW,MID);front([[29.2,8.4],[17.6,8.4]]).quad(w,cream,0,11.6,LOW,MID);

  // ---- shell basin at the head of the lower pool; the small pool on the middle terrace; the pool under the drum
  // Half a dish against a wall: n petals lie over its rim, raised in the middle and turned down at the tip, with a notch between two (30, 60).
  const scallop=(w,x,y,z,r,n,depth,turn=0)=>{const g=new T.BufferGeometry(),p=[],ix=[],m=far?n*2:n*12,rows=far?[0,.72,1.12]:[0,.45,.75,.92,1.0,1.08,1.14,1.16];
    for(let i=0;i<=m;i++){const a=Math.PI*i/m,t=a/Math.PI*n%1,f=Math.pow(Math.abs(Math.sin(Math.PI*t)),.55);for(const k of rows){const over=Math.max(0,k-.92)/.24,R=r*(k<=.92?.22+.78*k/.92:1+(.03+.15*f)*over),h=k<=.92?-depth*(1-Math.pow(k/.92,2.2)):depth*(.10*f*Math.sin(Math.min(1,over*1.15)*Math.PI)-.16*f*over*over-.03*over);p.push(R*Math.cos(a),h,-R*Math.sin(a)*.72);}}
    const c=rows.length;for(let i=0;i<m;i++)for(let j=0;j<c-1;j++){const a=i*c+j;ix.push(a,a+c,a+1,a+1,a+c,a+c+1);}
    g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return set(w,g,M.shell,x,y,z,{turn});};
  const SX=7.0,SZ=16.35,SN=9;scallop(w,SX,LOW+1.15,SZ,1.75,SN,.6);set(w,lathe([[.75,0],[.62,.12],[.36,.4],[.5,.62],[.62,.7]],18),M.shell,SX,LOW+.1,SZ-.3);
  if(!far){ // the water leaves through the notches between the petals, in separate bunches of threads (30)
    const g=new T.BufferGeometry(),p=[],t=[],ix=[],fall=.74,K0=7;
    for(let b=1;b<SN;b++){const a0=Math.PI*b/SN;for(const [o,r1,wide] of [[-.05,2.12,.13],[.045,2.24,.15],[0,2.0,.09]]){const s=p.length/3;for(let j=0;j<=K0;j++){const f=j/K0,R=1.76+(r1-1.76)*Math.sqrt(f);for(const e of [-1,1]){const a=a0+o+e*wide/2/R*(1-.25*f);p.push(R*Math.cos(a),-fall*f*f,-R*Math.sin(a)*.72);t.push((b*.37+o*3+(e+1)*.045)%1,1-f);}}
      for(let j=0;j<K0;j++){const a=s+j*2;ix.push(a,a+1,a+2,a+1,a+3,a+2);}}}
    g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(t,2));g.setIndex(ix);g.computeVertexNormals();const o=set(w,g,M.falls,SX,LOW+1.16,SZ);o.castShadow=false;
    const ring=new T.CircleGeometry(.3,18).rotateX(-Math.PI/2);for(let b=1;b<SN;b++){const a=Math.PI*b/SN,f=set(w,ring,M.foam,SX+2.14*Math.cos(a),LOW+.425,SZ-2.14*Math.sin(a)*.72,{scale:.8+.3*((b*5)%3)/2,turn:b});f.castShadow=false;}}
  {const X=6.9,Z=24.6,e=circle(X,Z,5.2,0,Math.PI*2,far?16:32,3.3);for(let i=0;i<3;i++){const s=1+(2-i)*.07,q=e.map(([x,z])=>[X+(x-X)*s,Z+(z-Z)*s]);prism(w,pink,q.slice(0,-1),MID+i*.15,MID+(i+1)*.15);}
    const wall=(line,y,h)=>{for(const q of [line,[...line].reverse()]){const F=front(q,{round:line.length>5});F.quad(w,cream,0,F.L,y,y+h-.08,.13);if(q===line)F.box(w,cream,0,F.L,y+h-.1,y+h,-.2,.2,"");}};
    const mid=[[3.7,22.0],[10.1,22.0],[9.0,24.2],[4.8,24.2]];flatTop(w,M.poolFloor,mid,HALF+.08);wall([...mid,mid[0]],HALF,.52);
    for(const x of [4.3,9.5]){set(w,lathe([[.62,0],[.62,.1],[.5,.16],[.5,.34],[.58,.42],[.01,.42]],18),cream,x,HALF,24.7);big.push([x,HALF+.42,24.7]);}
    const g=circle(FX-.2,27.9,3.6,Math.PI,Math.PI*2,far?8:18,2.3);flatTop(w,M.poolFloor,g,HALF+.1);if(!far)flatTop(w,M.pool,g,HALF+.4);wall(g,HALF,.62);
    for(const x of [FX-3.9,FX+3.5]){block(w,cream,x-.45,x+.45,HALF,HALF+.95,26.9,27.8,"u");big.push([x,HALF+.95,27.35]);}
    [[1.0,.62,.95],[.8,.95,1.0],[.6,1.28,1.05]].forEach(([r,h])=>scallop(w,FX-.1,HALF+h,27.55,r,9,.16));block(w,cream,FX-.7,FX+.5,HALF,HALF+1.45,27.45,27.7,"u");
    if(!far){set(w,new T.SphereGeometry(.17,12,10),copper,FX-.1,HALF+1.78,27.42);set(w,new T.TorusGeometry(.17,.06,6,12),copper,FX-.1,HALF+1.78,27.4);}}

  // ---- the upper fountain on its drum, reached by a flight on either side
  const R=5.4,drum=circle(FX,FZ,R,Math.PI*1.02,Math.PI*1.98,far?14:30);
  {const F=front([...drum].reverse(),{round:true});F.quad(w,cream,0,F.L,MID,DISC,.0);balustrade([...drum],DISC,{piers:[0,.33,.67,1],urns:[.33,.67],wall:.3});}
  flight(-4.9,2.1,31.4,35.4,MID,TOP,13,.9);flight(12.7,19.6,30.6,34.6,MID,TOP,13,.9);
  balustrade([[-4.9,31.4],[-4.9,35.4]],TOP,{piers:[0,1],urns:[0],wall:2.1});balustrade([[19.6,30.6],[19.6,34.6]],TOP,{piers:[0,1],urns:[0],wall:2.1});
  {const o=set(w,new T.CircleGeometry(R,far?20:56).rotateX(-Math.PI/2),M.disc,FX,DISC-.02,FZ);o.castShadow=false;} // grey-green stone with rose rays (58, 59)
  for(let i=1;i<3;i++)prism(w,pink,circle(FX,FZ,R+i*.42,-.05,Math.PI+.05,far?10:20).concat([]),TOP-.2,DISC-i*.15);
  for(const x of [2.2,12.6])front(x<5?[[x,31.4],[x,35.4]]:[[x,34.6],[x,30.6]]).quad(w,cream,0,4,MID,TOP+.02);
  flatTop(w,pink,[[-8.3,37.6],[-8.3,20.2],[-10.9,20.6],[-17.2,22.3],[-20,23.2],[-20,26.4],[-15.5,31]],TOP);
  front([[-20,26.4],[-15.5,31],[-8.3,37.6]]).quad(w,pink,0,16.1,TOP-.5,TOP);
  flatTop(w,pink,[[-8.3,31.4],[-4.9,31.4],[-4.9,35.1],[2.1,35.1],[2.1,32.8],[12.7,32.8],[12.7,34.3],[19.6,34.3],[19.6,33.2],[22.2,33.6],[22.9,40.2],[24.0,45.2],[25.5,50.1],[22,51],[12,45.5],[3,41],[-5,38.4],[-8.3,37.6]],TOP);
  front([[-8.3,37.6],[-5,38.4],[3,41],[12,45.5],[22,51],[25.5,50.4]]).quad(w,pink,0,36.6,TOP-.5,TOP);
  front([[-4.9,31.4],[-8.3,31.4]]).quad(w,cream,0,3.4,MID,TOP);front([[-8.3,31.5],[-8.3,20.4]]).quad(w,cream,0,11.1,MID,TOP); // retaining wall between the two terraces
front([[22.2,33.4],[19.6,33.2]]).quad(w,cream,0,2.6,MID,TOP);
  {const s=far?14:48,bowl=(r,y,h,d)=>lathe([[.32,y-h],[.5,y-h*.55],[r*.62,y-h*.28],[r*.93,y-.12],[r,y],[r*.965,y+.04],[r*.9,y-.1],[.3,y-d]],s),flute=(g,y)=>{if(far)return g;const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z),v=y-p.getY(i);if(r<.6||v<.13)continue;const k=1-.055*(1-Math.abs(Math.sin(Math.atan2(z,x)*8)));p.setX(i,x*k);p.setZ(i,z*k);}g.computeVertexNormals();return g;};
    set(w,lathe([[2.3,0],[2.34,.08],[2.27,.34],[2.34,.4],[2.34,.5],[1.98,.5],[1.98,.1],[.1,.1]],s),marble,FX,DISC,FZ);
    set(w,new T.CircleGeometry(1.99,s).rotateX(-Math.PI/2),water,FX,DISC+.27,FZ);
    {const q=[];for(let i=0;i<4;i++){const r=1.62-i*.15,y=.12+i*.2;q.push([r,y],[r+.05,y+.1],[r,y+.21],[r-.08,y+.24]);}q.push([1.08,1.0],[1.02,.9],[.5,.9]);set(w,lathe(q,s),M.rust,FX,DISC,FZ);}
    set(w,lathe([[.72,.88],[.78,1.2],[.63,1.32],[.58,2.2],[.68,2.3],[.52,2.45],[.58,3.0],[.4,3.3]],s),M.fount,FX,DISC,FZ);
    set(w,flute(bowl(1.95,3.75,.6,.22),3.75),M.fount,FX,DISC,FZ);set(w,new T.CircleGeometry(1.79,s).rotateX(-Math.PI/2),water,FX,DISC+3.68,FZ);
    set(w,lathe([[.5,3.4],[.38,3.7],[.5,4.0],[.3,4.2],[.44,4.7],[.3,5.0]],s),M.fount,FX,DISC,FZ);set(w,flute(bowl(.9,5.35,.42,.15),5.35),M.fount,FX,DISC,FZ);set(w,new T.CircleGeometry(.82,s).rotateX(-Math.PI/2),water,FX,DISC+5.3,FZ);
    if(!far){ // cast ornament: leaves round the shaft and under the bowls, beads on the rims
      const leaf=window.makeCoscoPetal(T).rotateY(-Math.PI/2),ring=(r,y,n,sx,sy,tip=0)=>{const m=new T.InstancedMesh(leaf,M.fount,n),o=new T.Object3D();for(let i=0;i<n;i++){const a=i/n*Math.PI*2;o.position.set(FX+r*Math.sin(a),K.level(FX,DISC+y,FZ),FZ+r*Math.cos(a));o.rotation.set(tip,a,0,"YXZ");o.scale.set(sx,sy,.3);o.updateMatrix();m.setMatrixAt(i,o.matrix);}m.castShadow=true;K.group(w).add(m);};
      ring(.57,1.34,10,.36,.8);ring(.49,2.42,12,.26,.55,-.05);ring(.34,3.95,8,.26,.6,.25);ring(.32,4.6,8,.24,.35,.5);ring(.2,5.72,8,.15,.45);
      const bead=new T.SphereGeometry(.035,7,5);for(const [r,y,n] of [[1.94,3.72,60],[.89,5.33,30]])many(w,bead,M.fount,Array.from({length:n},(_,i)=>[FX+r*Math.sin(i/n*Math.PI*2),DISC+y,FZ+r*Math.cos(i/n*Math.PI*2)]));}
    set(w,lathe([[.34,5.2],[.24,5.4],[.36,5.7],[.2,5.9],[.26,6.2],[.12,6.35],[.17,6.5],[.02,7.0]],s),M.fount,FX,DISC,FZ);}

  // ---- sign wall in front of the wing, planters along both fronts
  const beds=[];
  for(const [x0,x1,z0,z1,h] of [[19.2,20.9,-19.0,-12.2,1.2],[19.2,20.9,-12.2,-5.2,1.6],[19.2,20.9,-5.2,4.4,2.2]]){block(w,cream,x0,x1,LOW-.1,LOW+h,z0,z1,"ut");block(w,cream,x0-.08,x1+.08,LOW+h-.02,LOW+h+.12,z0-.05,z1+.05,"");pots.push([(x0+x1)/2,LOW+h+.12,(z0+z1)/2]);}
  for(const [x0,x1,z0,z1,y,h] of [[-8.0,-6.0,10.0,30.6,MID,.55],[19.4,21.0,17.5,27,MID,.5],[-7.9,-5.6,32.2,37.0,TOP,.5]]){prism(w,cream,rect(x0,x1,z0,z1),y-.05,y+h,null);flatTop(w,M.soil,rect(x0+.15,x1-.15,z0+.15,z1-.15),y+h-.08);flatTop(w,cream,rect(x0,x0+.15,z0,z1),y+h);flatTop(w,cream,rect(x1-.15,x1,z0,z1),y+h);flatTop(w,cream,rect(x0,x1,z0,z0+.15),y+h);flatTop(w,cream,rect(x0,x1,z1-.15,z1),y+h);beds.push([rect(x0+.25,x1-.25,z0+.25,z1-.25),y+h-.08]);}

  // ---- palms, trees, shrubs
  const G=window.HK_PROPS.grove({group:K.group("green"),seed:"cosco-tower"},far?"map":detail),Y=K.level;
  [[17.4,-20.5,11.0],[17.6,-14.8,10.4],[17.5,-9.0,10.0],[17.6,-3.0,10.7],[-4.6,-15.5,10.8],[-4.8,-7.8,9.9],[-4.6,.2,11.2],[13.4,3.4,9.8]].forEach(([x,z,h],i)=>G.palm(x,Y(x,LOW,z),z,h,{kind:"fan",reach:2.5,seed:i+1,tint:[.82,.80,.92]}));
  [[-6.9,11.6,10.6],[18.7,10.4,11.0],[-2.6,25.6,10.4],[13.7,27.4,10.0]].forEach(([x,z,h],i)=>G.palm(x,Y(x,MID,z),z,h,{kind:"royal",reach:3.7,seed:i+21,tint:[.62,.72,.74]}));
  [[-7,16.4,6.6,"veteran",6.8],[-7,26.6,8.2,"acacia",7.6],[20.2,20.4,8.6,"veteran",8.0],[-6.8,34.6,6.4,"acacia",6.2]].forEach(([x,z,h,kind,spread],i)=>G.tree(x,Y(x,z>31?TOP+.4:MID+.4,z),z,h,{kind,spread,thin:.35,seed:i+41,tint:[.92,1.0,.9]}));
  beds.forEach(([q,y],i)=>{const c=[(q[0][0]+q[1][0])/2,(q[0][1]+q[2][1])/2];G.shrubs([[c[0],Y(c[0],y,q[0][1]),q[0][1]],[c[0],Y(c[0],y,c[1]),c[1]],[c[0],Y(c[0],y,q[2][1]),q[2][1]]],{height:[.55,.95,.7][i%3],width:(q[1][0]-q[0][0])*1.15,kind:i%2?"light":"green",seed:i+61});});

  // ---- potted shrubs round the sun, urns, bins, lamps
  const sun=[6.4,-8.0],tubs=[];for(let i=0;i<11;i++){const a=.35+i/11*Math.PI*2;tubs.push([sun[0]+9.6*Math.cos(a),LOW,sun[1]+9.6*Math.sin(a)*1.12]);}
  const core=far?1:.66,bush=new T.IcosahedronGeometry(1,far?0:2);{const p=bush.attributes.position;for(let i=0;i<p.count;i++){const v=new T.Vector3().fromBufferAttribute(p,i),k=.88+.2*Math.sin(v.x*9+v.y*7)*Math.sin(v.z*8+v.y*5);p.setXYZ(i,v.x*k,v.y*k*.86,v.z*k);}const n=bush.attributes.normal;for(let i=0;i<n.count;i++){const v=new T.Vector3().fromBufferAttribute(p,i).normalize();n.setXYZ(i,v.x,v.y,v.z);}}
  many(w,lathe([[.28,0],[.34,.05],[.42,.42],[.5,.46],[.5,.56],[.4,.56]],14),M.clay,tubs);many(w,bush,M.leaf,tubs.map(([x,y,z],i)=>[x,y+(far?.92:.72),z,i,core*.62,core*(far?.62:.4)]));
  many(w,lathe([[.3,0],[.3,.06],[.14,.14],[.14,.26],[.42,.4],[.62,.62],[.66,.66],[.58,.66]],16),cream,pots);many(w,bush,M.leaf,pots.map(([x,y,z],i)=>[x,y+.8,z,i,core*.5,core*.42]));
  many(w,lathe([[.3,0],[.34,.06],[.17,.16],[.17,.26],[.5,.42],[.72,.68],[.78,.72],[.7,.72]],18),cream,big);many(w,bush,M.leaf,big.map(([x,y,z],i)=>[x,y+.84,z,i,core*.6,core*.36]));
  if(!far){
    const rand=hk.rng(77),reds=[];
    for(const [list,dy,r,ry] of [[tubs,1.0,.62,.56],[pots,.86,.5,.38],[big,.9,.6,.36]])list.forEach(([x,y,z],j)=>{const size=.84+.32*rand(),lean=6.28*rand();const trail=j%2===0,lush=trail?130:190;for(let i=0;i<lush;i++){const v=1-1.5*(i+.5)/lush,a=i*2.4,q=Math.sqrt(1-v*v),n=new T.Vector3(q*Math.cos(a),v,q*Math.sin(a)), // loose shoots: some stand out, some lie deep
      k=size*(.62+.26*Math.sin(3*a+lean)*q+.24*Math.sin(5*v+2*a+j)+.46*rand()*rand());G.clip(new T.Vector3(x+n.x*r*k,Y(x,y,z)+dy+n.y*ry*k*(n.y>.3?1.25+.5*rand():1.1),z+n.z*r*k),n.clone().add(new T.Vector3(0,.5,0)).normalize(),.28+.16*rand(),trail?[.62,.78,.6]:j%3?[1,1.08,.72]:[1.2,1.36,.62],rand);}
      if(trail){for(let i=0;i<110;i++){const a=i*2.4,h=(i%6)/5,o=r*(.72+.42*Math.sqrt(h))+.08*rand()+.1*Math.sin(3*a+j);G.clip(new T.Vector3(x+o*Math.cos(a),Y(x,y,z)+dy-ry*.2-h*(.34+.2*Math.sin(2*a+j)),z+o*Math.sin(a)),new T.Vector3(Math.cos(a),.5-.7*h,Math.sin(a)),.27+.1*rand(),[1.7,1.85,.5],rand);}
        for(let i=0;i<26;i++){const v=.95-.9*i/26,a=i*2.4+j,q=Math.sqrt(1-v*v);reds.push([x+q*Math.cos(a)*r*size*1.04,y+dy+v*ry*size*1.1,z+q*Math.sin(a)*r*size*1.04]);}}});
    { // ixora: a head of eleven small flowers with four petals each
      const P=[],Q=[],g=new T.BufferGeometry(),Z=new T.Vector3(0,0,1);for(let i=0;i<11;i++){const v=1-.95*i/11,a=i*2.4,q=Math.sqrt(1-v*v),n=new T.Vector3(q*Math.cos(a),v,q*Math.sin(a)),t=new T.Quaternion().setFromUnitVectors(Z,n),c=n.clone().multiplyScalar(.055);
        for(let k=0;k<4;k++){const b=k*Math.PI/2+i,e=[[0,0],[.024*Math.cos(b-.5),.024*Math.sin(b-.5)],[.024*Math.cos(b+.5),.024*Math.sin(b+.5)]];for(const [x,y] of e){const p=new T.Vector3(x,y,0).applyQuaternion(t).add(c);P.push(p.x,p.y,p.z);Q.push(n.x,n.y,n.z);}}}
      g.setAttribute("position",new T.Float32BufferAttribute(P,3));g.setAttribute("normal",new T.Float32BufferAttribute(Q,3));M.flower.side=T.DoubleSide;many(w,g,M.flower,reds);}
    const b=lathe([[.065,0],[.065,.05],[.035,.08],[.07,.2],[.058,.32],[.032,.48],[.058,.54],[.06,.6]],6);many(w,b,cream,balusters);
    many(w,lathe([[.26,0],[.28,.05],[.28,.85],[.31,.9],[.27,1.0],[.02,1.12]],16),M.green,[[-7.2,LOW,-6],[-7.3,LOW,3],[1.6,LOW,9],[1.2,LOW,11.6],[12.6,MID,14.4],[11.6,MID,29.6],[-3,MID,30.2],[17.6,LOW,6.4]]);
    const lamps=[[-5.9,MID,13.9],[11.4,MID,13.2],[17.9,MID,13.4],[.6,MID,24.6],[13.4,MID,24.2],[2.0,TOP,36.6],[13.4,TOP,36.4]],post=lathe([[.17,0],[.19,.12],[.1,.3],[.055,.6],[.045,2.9],[.07,2.95],[.04,3.1]],10);many(w,post,fin,lamps);
    const arm=new T.TorusGeometry(.26,.022,6,12,Math.PI);many(w,arm,fin,lamps.flatMap(([x,y,z])=>[[x-.26,y+2.95,z],[x+.26,y+2.95,z]]));
    const h=lathe([[.05,0],[.13,.08],[.17,.34],[.05,.42]],6),c=lathe([[.19,.34],[.06,.46],[.03,.58]],6),q=lamps.flatMap(([x,y,z])=>[[x-.52,y+2.95,z],[x+.52,y+2.95,z]]);many(w,h,M.lamp,q);many(w,c,fin,q);
  }
  G.plant("cosco");
  // bronze dolphins, head down, tail in the air: one on the small pool, three on either side of the pool under the drum
  const fishes=[[6.9,HALF+.62,24.0,Math.PI,1]];for(const s of [-1,1])for(let i=0;i<3;i++)fishes.push([FX-.2-s*(3.0-.5*i),HALF+.62,27.2-.78*i,s*(1.45+.22*i),.52]);
  const cast=far?null:[window.makeCoscoDolphin(T),window.makeCoscoScales(T)];
  const slim=far&&(()=>{ // from afar: the same bent body in a few rings, and a fan
    const row=[[.33,.08,.15,.06],[.12,.165,.17,.14],[-.05,.29,.13,.12],[-.085,.46,.1,.1],[-.03,.68,.06,.06],[-.01,.8,.035,.03]],p=[],at=([z,y,a,b],i)=>{const t=i*Math.PI/3;return [a*Math.cos(t),y+b*Math.sin(t)*(z>0?1:.4),z+b*Math.sin(t)*(z>0?.2:-1)];};
    for(let j=0;j<5;j++)for(let i=0;i<6;i++){const a=at(row[j],i),b=at(row[j],i+1),c=at(row[j+1],i+1),d=at(row[j+1],i);p.push(...a,...c,...b,...a,...d,...c);}
    for(const s of [1,-1])p.push(0,.78,0,s*.21,.95,.05,-s*.21,.95,.05);const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.computeVertexNormals();return g;})();
  const jet=far?null:new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(0,.1,.36),new T.Vector3(0,.12,.6),new T.Vector3(0,-.25,.68)),10,.011,6),splash=far?null:new T.CircleGeometry(.16,20).rotateX(-Math.PI/2);
  fishes.forEach(([x,y,z,turn,k],n)=>{const D=new T.Group();D.name="cosco-tower_dolphin";D.position.set(x,Y(x,y,z),z);D.rotation.y=turn;D.scale.setScalar(k*2.55);K.group(w).add(D);
    set(w,lathe([[.5,-.55],[.5,-.2],[.62,-.12],[.62,-.03],[.5,.0],[.01,.0]].map(([r,h])=>[r*(n?.72:1),h]),far?8:20),M.rust,x+.28*k*Math.sin(turn),y,z+.28*k*Math.cos(turn));
    const add=(g,m,ry=0)=>{const o=new T.Mesh(g,m);o.rotation.y=ry;o.castShadow=true;D.add(o);return o;};
    if(far){add(slim,M.scales);return;}
    add(cast[0],M.fish,-Math.PI/2);add(cast[1],M.scales,-Math.PI/2);
    if(n){add(jet,M.jet).castShadow=false;const o=add(splash,M.foam);o.position.set(0,-.165,.66);o.castShadow=false;}});
  return {sun,edge};
};
