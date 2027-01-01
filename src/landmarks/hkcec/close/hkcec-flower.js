// 永遠盛開的紫荊花 close by: the gilding, five turns of one petal (hkcec-petal.js) and what holds them (hkcec-bowl.js), on polished red
// granite; then the posts round it and the two flags.
((window.HKCEC_WING=window.HKCEC_WING||{}).close=window.HKCEC_WING.close||{}).flower=K=>{
  const{T,m,mat,square:g,box,beam,tube,pi}=K,X=-91.3,Z=90.5,turn=.14;
  // The gilding mirrors what stands round it: a painted round view from the sculpture (pale sky, the grey hall to the south and west,
  // trees and harbour to the north, warm paving), soft as beaten leaf is. It is looked up by the true reflected direction, so the
  // streaks run over the petals as one walks round. Where gold faces gold, inside the cup and behind the lips, the parts carry a
  // deeper, redder tint of their own. The squares are the leaves of gold.
  const view=K.hk.canvas(1024,512,c=>{const G=L=>{const q=c.createLinearGradient(0,0,0,512);L.forEach(([u,v])=>q.addColorStop(u,v));return q;},R=K.hk.rng(41);
    c.fillStyle=G([[0,"#f4f2ea"],[.26,"#e6e4db"],[.4,"#c6c6c1"],[.49,"#979690"],[.55,"#6c655a"],[.66,"#665a4b"],[.82,"#6e604e"],[1,"#4c382c"]]);c.fillRect(0,0,1024,512);
    c.filter="blur(22px)";const put=(x,w,y0,y1,k)=>{c.fillStyle=k;for(const d of[-1024,0,1024])c.fillRect(x+d-w/2,y0,w,y1-y0);};
    // u 0.5 looks along +x (west), 0.75 along +z (the harbour), 0.25 along -z (the town).
    put(470,300,90,262,"#83868a");put(470,250,140,170,"#b9bab6");put(560,50,60,250,"#3f464a");put(300,46,130,262,"#4c5156");put(215,70,166,262,"#5d6368");put(120,40,150,262,"#484e54");put(20,90,195,270,"#3c4038");
    for(let i=0;i<9;i++)put(620+R()*400,16+R()*26,190+R()*30,268,["#343a2c","#494c42","#5b6164"][i%3]);
    c.filter="blur(16px)";for(let i=0;i<17;i++)put(R()*1024,18+R()*34,R()*60,250,R()<.55?"rgba(255,255,248,.5)":"rgba(52,48,38,.3)");
    for(let i=0;i<15;i++)put(R()*1024,18+R()*34,268+R()*40,450,R()<.5?"rgba(34,24,16,.36)":"rgba(206,180,140,.36)");c.filter="none";});
  view.mapping=T.EquirectangularReflectionMapping;
  const leafs=K.hk.canvas(256,256,c=>{const r=K.hk.rng(7);c.fillStyle="#fff";c.fillRect(0,0,256,256);for(let y=0;y<8;y++)for(let x=0;x<8;x++){const v=r();c.fillStyle=v<.5?`rgba(120,84,30,${.02+v*.16})`:`rgba(255,250,225,${v*.2})`;c.fillRect(x*32+r()*3-1,y*32+r()*3-1,32,32);}c.strokeStyle="rgba(96,62,18,.16)";for(let i=0;i<26;i++){const x=(r()*8|0)*32+r()*2,y=(r()*8|0)*32,w=32;c.beginPath();r()<.5?(c.moveTo(x,y),c.lineTo(x+w,y)):(c.moveTo(x,y),c.lineTo(x,y+w));c.stroke();}});leafs.wrapS=leafs.wrapT=T.RepeatWrapping;
  const gilt="#f4d793",gold=new T.MeshBasicMaterial({color:gilt,envMap:view,map:leafs,vertexColors:true,side:T.DoubleSide}),knob=new T.MeshBasicMaterial({color:gilt,envMap:view});
  K.nights.push(n=>{for(const k of[gold,knob])k.color.set(gilt).lerp(new T.Color("#8f7142"),n);});
  {const part=({pos,col,uv,ix})=>{const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(pos,3));q.setAttribute("color",new T.Float32BufferAttribute(col,3));q.setAttribute("uv",new T.Float32BufferAttribute(uv,2));q.setIndex(ix);q.computeVertexNormals();return q;},set=(q,a)=>{const o=new T.Mesh(q,gold);o.position.set(X,0,Z);o.rotation.y=a;o.castShadow=true;g.add(o);};
    const{petal,bowl}=window.HKCEC_WING.close,one=part(petal());for(let k=0;k<5;k++)set(one,.31+k*pi*.4);set(part(bowl()),.31);}

  // ---- the granite: bevelled edges on every step, a collar below the bronze, joints of the facing, a worn foot.
  // All of it is the same dark red stone with black specks: joints and a polished collar, no paler edges.
  {const specks=K.hk.canvas(256,256,c=>{c.fillStyle="#fff";c.fillRect(0,0,256,256);const r=K.hk.rng(97);for(let i=0;i<5200;i++){const v=r(),z=.6+r()*1.7;c.fillStyle=v<.42?"rgba(38,24,24,.55)":v<.8?"rgba(190,150,140,.5)":"rgba(255,235,228,.75)";c.fillRect(r()*256,r()*256,z,z);}});specks.wrapS=specks.wrapT=T.RepeatWrapping;specks.repeat.set(1.6,1.6);m.red.map=specks;m.red.needsUpdate=true;}
  {const o=new T.CylinderGeometry(.9,.9,1.7,56,1),q=o.getAttribute("uv");for(let i=0;i<q.count;i++)q.setXY(i,q.getX(i)*5.65,q.getY(i)*1.7);const c=new T.Mesh(o,m.red);c.position.set(X,2.2,Z);c.castShadow=c.receiveShadow=true;g.add(c);
    const l=new T.Mesh(new T.CylinderGeometry(.86,.92,.06,56,1),m.red);l.position.set(X,3.06,Z);g.add(l);const joint=mat("#38201c",.7,.02);for(let i=0;i<4;i++)box(g,joint,X+Math.sin(turn+.4+i*pi/2)*.9,2.2,Z+Math.cos(turn+.4+i*pi/2)*.9,.008,1.68,.008,turn+.4+i*pi/2);}
  const at=(x,z)=>{const c=Math.cos(turn),s=Math.sin(turn);return[X+x*c+z*s,Z-x*s+z*c];};
  // Stainless posts round the base with a slack rope between them.
  const steel=mat("#b8bcbd",.3,.6),rope=mat("#9ba1a3",.4,.5),S=3.86,pts=[];for(let i=0;i<4;i++)for(const u of[-S,-S/3,S/3]){const q=[[u,S],[S,-u],[-u,-S],[-S,u]][i];pts.push(at(...q));}
  pts.forEach(([x,z],i)=>{tube(g,steel,x,.5,z,.062,1);for(let i=0;i<10;i++)box(g,m.cap??=mat("#6d7273",.4,.5),x+Math.sin(i*pi/5)*.063,.48,z+Math.cos(i*pi/5)*.063,.008,.9,.008,i*pi/5);tube(g,m.cap,x,1.01,z,.064,.03);tube(g,steel,x,.91,z,.078,.03);
    const[a,c]=pts[(i+1)%pts.length];let p=[x,.92,z];for(let j=1;j<=8;j++){const f=j/8,q=[x+(a-x)*f,.92-.28*4*f*(1-f),z+(c-z)*f];beam(g,rope,p,q,.03);p=q;}});
  // The dais of the two poles: three steps with nosings, collars, ropes and gilt balls.
  for(let i=0;i<3;i++)tube(g,mat("#b9b8b2",.7,.02),-92,.13+i*.34,106,4.23-i*.45,.035);
  // The two flags, drawn as the law lays them out: five stars, and five white petals each with a red star and line.
  const star=(c,x,y,r,a)=>{c.beginPath();for(let i=0;i<10;i++){const q=a+i*pi/5,w=i%2?r*.382:r;c.lineTo(x+Math.sin(q)*w,y-Math.cos(q)*w);}c.fill();};
  const cloth=draw=>new T.MeshStandardMaterial({map:K.hk.canvas(480,320,c=>{c.fillStyle="#c81a22";c.fillRect(0,0,480,320);draw(c);}),roughness:.85,side:T.DoubleSide});
  const nation=cloth(c=>{c.fillStyle="#f6d21c";star(c,80,80,48,0);for(const[x,y]of[[160,32],[192,64],[192,112],[160,144]])star(c,x,y,16,Math.atan2(80-x,y-80));});
  const city=cloth(c=>{c.translate(240,160);for(let i=0;i<5;i++){c.save();c.rotate(i*2*pi/5+.1);c.fillStyle="#fff";c.beginPath();c.moveTo(0,-4);c.bezierCurveTo(-46,-30,-44,-92,6,-98);c.bezierCurveTo(-4,-84,40,-82,34,-50);c.bezierCurveTo(30,-26,12,-16,0,-4);c.fill();c.fillStyle="#c81a22";star(c,-4,-58,7,0);c.strokeStyle="#c81a22";c.lineWidth=2.4;c.beginPath();c.moveTo(0,-8);c.quadraticCurveTo(-14,-30,-5,-50);c.stroke();c.restore();}});
  for(const[dx,dz,h,k]of[[-1,1.2,14,nation],[1,-1.2,11.5,city]]){const W=h>13?2.6:2.1,H=W*2/3,y=.3+h,n=18,p=[],uv=[],ix=[];for(let j=0;j<=6;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/6;p.push(-92+dx+u*W*.9,y-v*H-u*u*.35,106+dz+Math.sin(u*6.5+v)*.15*u+u*W*.3);uv.push(u,1-v);}for(let j=0;j<6;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+n+1,a+n+2,a,a+n+2,a+1);}
    const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.setAttribute("uv",new T.Float32BufferAttribute(uv,2));q.setIndex(ix);q.computeVertexNormals();const o=new T.Mesh(q,k);o.castShadow=true;g.add(o);}
  for(const[dx,dz,h]of[[-1,1.2,14],[1,-1.2,11.5]]){const b=new T.Mesh(new T.SphereGeometry(.13,14,10),knob);b.position.set(-92+dx,.66+h,106+dz);g.add(b);tube(g,steel,-92+dx,1,106+dz,.17,.1);tube(g,steel,-91.8+dx,h/2+.5,106+dz,.012,h-.6);box(g,steel,-91.84+dx,1.5,106+dz,.06,.22,.06);}
};
