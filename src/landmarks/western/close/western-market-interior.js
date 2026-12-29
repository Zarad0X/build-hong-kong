// Cloth floor and Grand Stage fittings from archived market and venue photographs.
// On the close map (atlas) only what shows from the street or through the skylight is built:
// the ground floor, the escalators behind the entrance, the floor slabs and the roof trusses.
window.buildWesternMarketInterior=({
  T,atlas,interior,lighting,group,front,m,floor,random,mat,tile,v,box,cyl,sphere,beam,frame,face,polygon,
  label,point,line,instance,cylinder,tau,panel,wallRun,aperture
})=>{
  const ground=group("western_ground_stalls",interior),cloth=group("western_cloth_floor",interior);
  const hall=group("western_grand_stage",interior),gallery=group("western_hall_galleries",interior);
  const stairs=group("western_tower_stairs",interior),trusses=group("western_roof_trusses",interior);
  const {street,cloth:C,hall:H,gallery:G,ridge:R}=floor;
  const wainscot=mat("#987859",.72,{map:m.wood.map});
  const polished=mat("#75594a",.42,{map:m.wood.map,bumpMap:m.wood.map,bumpScale:.017});
  const lacquer=mat("#4b332a",.52,{map:m.wood.map});
  const runner=mat("#7b2d2e",.96);
  const columnProfile=[.06,.14,.24,.26,.31];
  const rnd=random(722791);

  function deck(p,surface,y,x,z,w,d,th=.24){
    box(p,m.wood,x,y-.05-th*.5,z,w,th,d);
    polygon(p,surface,[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]],y+.004);
  }
  function castColumn(p,x,z,bottom,top,r=.15){
    cyl(p,m.iron,x,(top+bottom)/2,z,r,(top-bottom));
    for(const [i,a] of columnProfile.entries()){
      const aR=r*(1.64-i*.13);
      cyl(p,m.iron,x,bottom+a,z,aR,.075);
      cyl(p,m.iron,x,top-a,z,aR,.074);
    }
    box(p,m.iron,x,bottom+.06,z,r*3.3,.11,r*3.3);
    box(p,m.iron,x,top-.06,z,r*3.25,.12,r*3.25);
  }
  function handrail(p,x,z,X,Z,y,ornate=false){
    const len=Math.hypot(X-x,Z-z),n=Math.ceil(len/.20);
    const pAt=(t,h)=>v(x+(X-x)*t,y+h,z+(Z-z)*t);
    for(let i=0;i<=n;i++){
      const t=i/n;
      beam(p,m.iron,pAt(t,.05),pAt(t,1.045),i%5===0?.035:.021);
      if(ornate&&i%3===1){
        const center=t+.08/len;
        for(let k=0;k<8;k++){
          const a=tau*k/8,b=tau*(k+1)/8;
          beam(p,m.iron,pAt(center+Math.sin(a)*.078/len,.71+Math.cos(a)*.102),
            pAt(center+Math.sin(b)*.078/len,.71+Math.cos(b)*.102),.017);
        }
      }
    }
    for(const [material,h,w] of [[m.iron,.120,.064],[m.iron,.535,.037],[lacquer,1.052,.085]])beam(p,material,pAt(0,h),pAt(1,h),w);
  }

  // The atrium, after photographs of 2010, 2012, 2019, 2020 and 2024: two storeys between the column rows,
  // iron railings round the cloth floor, a pale ceiling with lit troughs, red awnings over the shops.
  // Its length, the bow of the south balcony and the escalators' place are scaled by eye.
  const lofts=group("western_ceilings",interior),lobbies=group("western_lobbies",interior),moving=group("western_escalators",interior);
  const AX=5.3,AZ=10.6,END=14.9,columnRows=[-13.2,-7.9,-2.65,2.65,7.9,13.2];
  const paintwork=mat("#cdb890",.86,{emissive:"#5a4a30",emissiveIntensity:.2}),soffit=mat("#cbb88f",.9,{emissive:"#a8926a",emissiveIntensity:.36}),trough=mat("#fff4dc",.6,{emissive:"#ffd796",emissiveIntensity:.66});
  const marble=mat("#ffffff",.32,{map:tile(256,256,(g,w,h)=>{
    const r=random(41);g.fillStyle="#bfa985";g.fillRect(0,0,w,h);
    for(let i=0;i<900;i++){g.fillStyle=i%2?"#ffffff14":"#a08a5c14";g.fillRect(r()*w,r()*h,3+r()*20,1+r()*3);}
    g.fillStyle="#c0b08f";g.fillRect(0,0,w,2);g.fillRect(0,0,2,h);
    g.fillStyle="#5b4a3d";for(const [x,y] of [[0,0],[w,0],[0,h],[w,h]]){g.beginPath();g.moveTo(x-15,y);g.lineTo(x,y-15);g.lineTo(x+15,y);g.lineTo(x,y+15);g.fill();}
  })});
  const inlay=mat("#6b5140",.5),timber=mat("#5a4034",.6,{map:m.wood.map}),handwood=mat("#9a6335",.45),redCloth=mat("#5b1a22",.95),awning=mat("#a92c30",.86);
  const blueTile=mat("#22388a",.35),wash=mat("#d9bda4",.9),gilt=mat("#e0b765",.4,{metalness:.3,emissive:"#c98a35",emissiveIntensity:.5});
  const facing=(p,M,points,u=1,k=1)=>face(p,M,points.map(q=>v(...q)),points.map(([x,y,z])=>[(x+z)*u,y*k]));
  const flatSheet=(p,M,x,X,z,Z,y,down=false,unit=.61)=>{const q=[[x,z],[x,Z],[X,Z],[X,z]];if(down)q.reverse();face(p,M,q.map(([a,b])=>v(a,y,b)),q.map(([a,b])=>[a*unit,b*unit]));};
  // One metre of cast-iron railing: uprights under a row of rings.
  const ironwork=mat("#ffffff",.6,{alphaTest:.45,side:T.DoubleSide,map:tile(256,256,(g,w,h)=>{
    g.clearRect(0,0,w,h);g.fillStyle="#262423";g.strokeStyle="#262423";g.lineWidth=8;
    g.fillRect(0,0,w,9);g.fillRect(0,50,w,8);g.fillRect(0,h-26,w,10);
    for(let i=0;i<8;i++){g.fillRect(i*32+12,54,8,h-54);g.beginPath();g.arc(i*32+16,29,12,0,tau);g.stroke();}
  })});
  function railing(points,y,part=cloth){
    let run=0;
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[X,Z]=points[i],len=Math.hypot(X-x,Z-z);
      face(part,ironwork,[v(x,y+.03,z),v(X,y+.03,Z),v(X,y+1.0,Z),v(x,y+1.0,z)],[[run,0],[run+len,0],[run+len,1],[run,1]]);run+=len;
      beam(part,handwood,v(x,y+1.06,z),v(X,y+1.06,Z),.10,.12);beam(part,handwood,v(x,y+.97,z),v(X,y+.97,Z),.05,.06);
    }
  }
  function paleColumn(p,x,z,bottom,top,r){
    cyl(p,paintwork,x,(top+bottom)/2,z,r,top-bottom);cyl(p,m.iron,x,bottom+.14,z,r*1.35,.28);
    for(const [i,k] of [1.15,1.35,1.75].entries())cyl(p,m.iron,x,top-.42+i*.16,z,r*k,.16);box(p,m.iron,x,top-.03,z,r*3.9,.09,r*3.9);
  }
  function slab(p,x,X,z,Z,y,surface){
    box(p,paintwork,(x+X)/2,y-.16,(z+Z)/2,X-x,.30,Z-z);flatSheet(p,surface,x,X,z,Z,y+.004,false,.83);if(p===cloth)flatSheet(p,soffit,x,X,z,Z,y-.315,true);
  }
  slab(ground,-11.2,11.2,-END,END,street,marble);
  for(const e of [-1,1]){
    slab(ground,-3.6,3.6,e>0?END:-22.15,e>0?22.15:-END,street,marble);
    for(const s of [-1,1]){const x=[s*3.66,s*11.4].sort((a,b)=>a-b);slab(ground,x[0],x[1],e>0?END:-23.6,e>0?23.6:-END,street,marble);}
  }
  for(const s of [-1,1])box(ground,inlay,s*4.35,street+.006,0,.34,.008,28.6);for(const e of [-1,1])box(ground,inlay,0,street+.007,e*11.6,9,.008,.34);
  // The cloth floor runs round the opening; its south balcony bows out into it.
  const bow=Array.from({length:13},(_,i)=>[-4.1+i*8.2/12,AZ-1.7*Math.sin(Math.PI*i/12)]);
  for(const s of [-1,1]){const x=[s*AX,s*11.2].sort((a,b)=>a-b);slab(cloth,x[0],x[1],-END,END,C,marble);}
  slab(cloth,-AX,AX,-END,-AZ,C,marble);slab(cloth,-AX,AX,AZ,END,C,marble);
  polygon(cloth,marble,[...bow,[4.1,AZ],[-4.1,AZ]],C+.004);
  for(let i=1;i<bow.length;i++){const [x,z]=bow[i-1],[X,Z]=bow[i];face(cloth,paintwork,[v(X,C-.62,Z),v(x,C-.62,z),v(x,C,z),v(X,C,Z)]);face(cloth,inlay,[v(X,C-.5,Z-.012),v(x,C-.5,z-.012),v(x,C-.32,z-.012),v(X,C-.32,Z-.012)]);
    face(cloth,soffit,[v(x,C-.62,z),v(X,C-.62,Z),v(X,C-.62,AZ),v(x,C-.62,AZ)]);}
  for(const s of [-1,1]){box(cloth,paintwork,s*(AX+.04),C-.38,0,.12,.72,2*AZ);box(cloth,inlay,s*(AX-.026),C-.42,0,.02,.18,2*AZ);
    railing([[s*AX,-AZ],[s*AX,AZ],[s*4.1,AZ]],C);railing([[s*AX,-AZ],[s*1.72,-AZ]],C);
    for(const e of [-1,1]){box(cloth,paintwork,s*4.7,C-.38,e*(AZ+.04),1.3,.72,.12);}
    railing([[s*3.2,s<0?-END+.12:END-.12],[0,s<0?-END+.12:END-.12],[-s*3.2,s<0?-END+.12:END-.12]],C);}
  box(cloth,paintwork,0,C-.38,-AZ-.04,8.4,.72,.12);box(cloth,inlay,0,C-.42,-AZ+.026,10.4,.18,.02);railing(bow,C);
  for(const s of [-1,1])for(const z of columnRows){paleColumn(ground,s*5.62,z,street,C-.3,.15);paleColumn(cloth,s*5.62,z,C,H-.6,.13);}
  // Ceilings: beams along the hall with a lit trough between each pair, and the dark red cloth over the middle.
  flatSheet(lofts,trough,-11.2,11.2,-END,END,H-.36,true);
  for(let i=-7;i<=7;i++)box(lofts,paintwork,i*1.5,H-.50,0,.56,.30,2*END);
  for(const z of columnRows)box(lofts,paintwork,0,H-.55,z,22.4,.32,.36);
  if(!atlas)for(let i=-7;i<=7;i++)for(let k=0;k<8;k++)box(lofts,trough,i*1.5,H-.655,-13+k*3.71,.1,.012,.1);
  box(lofts,redCloth,0,H-.72,-5.1,5.2,.05,8.6);
  for(const s of [-1,1]){box(lofts,timber,s*2.7,H-.74,-5.1,.34,.24,9.2);box(lofts,timber,0,H-.74,-5.1+s*4.4,5.7,.24,.34);}
  // The two entrance halls: brown brick over a washed dado with a blue tile line, a wide arch to the market.
  for(const e of [-1,1]){
    const f=frame(lobbies,0,e*END,e<0?0:Math.PI),arch=aperture(0,street,3.45,3.15,6.5),stair=[-7.7,7.7].map(x=>aperture(x,street,2.25,.35,1.9)),up=[-7.7,7.7].map(x=>aperture(x,C,C+2.1,.3,1.9));
    const [left,right]=stair,upper=arch;
    wallRun(f,-11.2,-3.3,street,C-.32,[left],{depth:.42,skin:m.innerBrick});wallRun(f,3.3,11.2,street,C-.32,[right],{depth:.42,skin:m.innerBrick});
    wallRun(f,-11.2,-3.3,C,H-.4,[up[0]],{depth:.42,skin:m.innerBrick});wallRun(f,3.3,11.2,C,H-.4,[up[1]],{depth:.42,skin:m.innerBrick});
    wallRun(f,-3.3,3.3,street,H-.4,[upper],{depth:.42,skin:m.innerBrick});
    for(const s of [-1,1]){const w=frame(lobbies,s*3.52,e*18.64,-s*Math.PI/2);
      front(w,m.innerBrick,[[-3.73,1.62,0],[3.73,1.62,0],[3.73,H-.4,0],[-3.73,H-.4,0]]);front(w,wash,[[-3.73,street,.03],[3.73,street,.03],[3.73,1.62,.03],[-3.73,1.62,.03]]);w.box(blueTile,0,1.62,.03,7.46,.12,.05);}
    const b=frame(lobbies,0,e*22.02,e<0?0:Math.PI);front(b,m.innerBrick,[[-3.5,5.0,0],[3.5,5.0,0],[3.5,H-.4,0],[-3.5,H-.4,0]]);
    for(const s of [-1,1])for(const [M,lo,hi,D] of [[wash,street,1.62,.03],[m.innerBrick,1.62,5.0,0]]){const x=[s*3.02,s*3.56].sort((p,q)=>p-q);front(b,M,[[x[0],lo,D],[x[1],lo,D],[x[1],hi,D],[x[0],hi,D]]);}
    if(!atlas)for(let i=0;i<5;i++)for(const s of [-1,1])b.box(m.shadow,s*(1.1+i*.5),6.95,.01,.26,.26,.03);
    const z=[e*END,e*22.1].sort((a,c)=>a-c);flatSheet(lobbies,paintwork,-3.6,3.6,z[0],z[1],H-.4,true);
    // The hexagon of spotlights and the gilt globe before the middle pier.
    for(let i=0;i<6;i++){const p=k=>v(1.6*Math.cos(tau*k/6),6.9,e*18.6+1.6*Math.sin(tau*k/6));beam(lobbies,m.iron,p(i),p(i+1),.09,.09);beam(lobbies,m.iron,p(i),v(0,6.9,e*18.6),.05,.05);if(!atlas)sphere(lobbies,trough,p(i).x,6.82,p(i).z,.07);}
    beam(lobbies,m.iron,v(0,6.9,e*18.6),v(0,H-.4,e*18.6),.05,.05);
    lamp(lobbies,0,3.72,e*20.9,.44);
  }
  function lamp(p,x,y,z,r){
    const g=lamp.net??=mat("#ffffff",.35,{metalness:.2,alphaTest:.4,side:T.DoubleSide,emissive:"#d79a45",emissiveIntensity:.4,map:tile(256,256,(c,w,h)=>{
      c.clearRect(0,0,w,h);for(let i=0;i<8;i++)for(let j=0;j<8;j++){const X=(i+(j%2)*.5)*32,Y=j*32+16;c.strokeStyle="#e5bd6a";c.lineWidth=7;for(const q of [X,X+w]){c.beginPath();c.arc(q,Y,14,0,tau);c.stroke();}c.fillStyle="#fff0c4";c.beginPath();c.arc(X,Y,4,0,tau);c.fill();}
    })});
    const net=new T.Mesh(new T.SphereGeometry(r,32,20),g);net.geometry.attributes.uv.array.forEach((q,i,a)=>{a[i]=q*(i%2?2:4);});net.position.set(x,y,z);p.add(net);
    sphere(p,m.glow,x,y,z,r*.42);beam(p,gilt,v(x,y+r,z),v(x,H-.4,z),.025,.025);
  }
  // Escalators: up from the ground floor to the north landing, and from there over the same opening to the Grand Stage.
  function escalator(x,z,Z,y,Y){
    const N=22,black=m.iron,dir=Math.sign(Z-z);
    line(frame(moving,x,0),paintwork,[0,y-.40,z+dir*.5],[0,Y-.40,Z-dir*.1],1.42,.42);
    for(let i=0;i<N;i++){const t=(i+.5)/N;box(moving,m.steel,x,y+(Y-y)*(i+1)/N-.10,z+(Z-z)*t,.98,.2,Math.abs(Z-z)/N+.02);if(!atlas)box(moving,m.zinc,x,y+(Y-y)*(i+1)/N+.004,z+(Z-z)*(i+.08)/N,.96,.012,.03);}
    for(const s of [-1,1]){const X=x+s*.58,k=(Y-y)/(Z-z),at=(q,h)=>[X,y+Math.max(0,Math.min(Y-y,(q-z)*k))+h,q],A=z-dir*.9,under=Y>=H,B=under?z+(Y-y-1.05)/k:Z+dir*.9;  // the hall floor has no opening, so its balustrade stops below it

      for(const [q,w] of (under?[[A,z],[z,B]]:[[A,z],[z,Z],[Z,B]])){facing(moving,black,[at(q,-.1),at(w,-.1),at(w,.22),at(q,.22)]);facing(moving,black,[at(w,-.1),at(q,-.1),at(q,.22),at(w,.22)]);
        facing(moving,m.clear,[at(q,.22),at(w,.22),at(w,.9),at(q,.9)]);beam(moving,black,v(...at(q,.93)),v(...at(w,.93)),.09,.10);}
      for(const q of under?[A]:[A,B])box(moving,black,X,at(q,0)[1]+.45,q,.09,.98,.1);
      line(frame(moving,X+s*.13,0),paintwork,[0,y-.12,z+dir*.4],under?[0,at(B,0)[1]-.12,B]:[0,Y-.12,Z],.06,.62);}
  }
  escalator(.82,-3.5,-10.4,street,C);escalator(-.82,-11.5,-4.4,C,H);
  // The hanging board at the escalators; only the building's name is shown.
  const board=frame(moving,-.82,-4.9);board.box(timber,0,5.05,.62,1.5,2.35,.14);board.box(m.signRed,0,5.05,.70,1.26,2.1,.03);label(board,0,5.6,.72,1.0,.36,"西港城",{color:"#f0dfc0",font:"600 74px serif"});
  for(const s of [-1,1])beam(moving,m.iron,v(-.82+s*.6,6.2,-4.28),v(-.82+s*.6,H-.6,-4.28),.02,.02);
  for(const z of [-7,7])point(lighting,0,5.9,z,74,12,"#ffd6a0");for(const z of [-18.6,18.6])point(lighting,0,5.6,z,22,9,"#ffd9a4");
  for(const s of [-1,1])for(const z of [-6.5,6.5])point(lighting,s*6.6,C+2.5,z,17,5.2,"#ffd6a0");

  if(!atlas)for(const sign of [-1,1]){
    const f=frame(stairs,sign*7.67,19.32);
    for(const [start,finish,direction] of [[street,C,1],[C,H,-1]]){
      const mid=(start+finish)/2,run=3.04,w=1.76,n=12;
      for(const [j,lo,hi,z0,lengthSign] of [[0,start,mid,2.36,-1],[1,mid,finish,-.68,1]]){
        const center=(j===0?-.98:.98)*direction;
        for(let k=0;k<n;k++){
          const z=z0+lengthSign*(k+.42)*run/n,y=lo+(hi-lo)*(k+1)/n;
          f.box(m.grey,center,y-.090,z,w,.183,run/n+.051);
          f.box(m.granite,center,y-.005,z,w+.028,.031,run/n+.041);
          f.box(m.buff,center,y+.011,z-lengthSign*.102,w+.068,.019,.041);
          for(let j=0;j<3;j++){
            f.box(m.steel,center,y+.011,z-lengthSign*(.068-.020*j),w-.094,.013,.008);
          }
          for(const t of [-1,1]){
            f.box(m.iron,center+t*w*.489,y+.461,z,.024,.923,.024);
            f.box(m.iron,center+t*w*.489,y+.452,z+lengthSign*.100,.022,.905,.021);
            if(k%3===0)f.box(lacquer,center+t*w*.489,y+.461,z,.066,.924,.066);
          }
        }
        for(const t of [-1,1]){
          line(f,lacquer,[center+t*w*.49,lo+.93,z0],[center+t*w*.49,hi+.93,z0+lengthSign*run],.081,.069);
          line(f,m.grey,[center+t*w*.41,lo-.11,z0],[center+t*w*.41,hi-.11,z0+lengthSign*run],.116,.198);
        }
      }
      f.box(m.wood,0,mid-.08,-1.15,3.78,.173,1.52);
      f.box(m.granite,0,mid+.017,-1.15,3.77,.048,1.49);
    }
    f.box(wainscot,sign*1.96,2.42,.44,.15,4.83,5.30);
    f.box(m.cream,sign*1.97,5.77,.44,.13,1.92,5.30);
    f.box(m.cream,0,3.47,-2.13,3.93,6.8,.17);
    f.box(m.cream,-sign*1.98,4.29,-1.99,.081,7.25,.19);
    const mount=f.at(-sign*1.46,4.12,-.79);sphere(stairs,m.glow,mount.x,mount.y,mount.z,.11,.15);
    point(lighting,mount.x,mount.y,mount.z,sign<0?18:14,4.2);
    const lower=f.at(0,2.49,.08);
    point(lighting,lower.x,lower.y,lower.z,9,4.0,"#ffd9ae");
  }

  const weaves=atlas?[]:["#a63c2e","#d6c49c","#2f4a52","#e6dcc6","#5d7a3c","#6b3a58","#c98a2e","#2a2d33","#8fa0a4","#a56a4c","#d99f96","#39507c"].map(c=>mat(c,.95));
  const whiteCloth=mat("#d9d1ba",.91),burgundy=mat("#7a2230",.91),deepRed=mat("#7d1f2a",.9);
  // Bolts of cloth standing side by side; the uneven tops are cut out.
  const bolts=[1,2].map(seed=>mat("#ffffff",.92,{alphaTest:.5,side:T.DoubleSide,map:tile(512,256,(g,w,h)=>{
    const r=random(300+seed),colors=["#b5412f","#d9c9a4","#2f4a52","#e8dfca","#5d7a3c","#6b3a58","#c98a2e","#22262c","#8fa0a4","#a56a4c","#e0a9a0","#39507c","#7a1f2a"];
    g.clearRect(0,0,w,h);
    for(let x=0;x<w;){
      const b=14+r()*16,top=6+r()*(r()<.2?70:34),c=colors[Math.floor(r()*colors.length)];
      g.fillStyle=c;g.fillRect(x,top,b-1,h-top);const shine=g.createLinearGradient(x,0,x+b,0);shine.addColorStop(0,"#00000066");shine.addColorStop(.4,"#ffffff2a");shine.addColorStop(1,"#00000080");g.fillStyle=shine;g.fillRect(x,top,b,h-top);
      g.fillStyle="#d8c7a0";g.fillRect(x+2,top,b-5,4);
      if(r()<.35)for(let y=top+10;y<h;y+=9+r()*6){g.fillStyle="#ffffff3d";g.fillRect(x+2+r()*5,y,b*.45,3);}
      x+=b;
    }
  })}));
  // What stands in the ground-floor shop windows: tins and boxes, model cars in clear cases, dark shelves with a few lit things.
  const goods=[0,1,2].map(kind=>{const map=tile(512,256,(g,w,h)=>{
    const r=random(70+kind),warm=["#c0392b","#d8a13a","#3f6f4e","#e8e0cc","#3d5d86","#8c4a33"];
    g.fillStyle=["#e9dcc0","#cfd8da","#3a2f2a"][kind];g.fillRect(0,0,w,h);
    const rows=[4,6,3][kind];
    for(let j=0;j<rows;j++){
      const y=(j+1)*h/rows;
      for(let x=4;x<w-20;){const b=[14,34,40][kind]*(.7+r()*.7),t=(h/rows)*(kind===1?.42:.35+r()*.4);
        if(kind<2||r()<.6){g.fillStyle=kind===2&&r()<.5?"#d9b878":warm[Math.floor(r()*warm.length)];g.fillRect(x,y-6-t,b,t);g.fillStyle="#ffffff40";g.fillRect(x+2,y-4-t,b*.6,3);}
        x+=b+3+r()*8;}
      g.fillStyle=kind===2?"#6b4c36":"#7b6550";g.fillRect(0,y-6,w,6);
    }
  });return mat("#ffffff",.7,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:[.28,.32,.16][kind]});});
  const side=(s,x)=>frame(ground,s*x,0,-s*Math.PI/2),upstairs=(s,x)=>frame(cloth,s*x,0,-s*Math.PI/2);
  for(const s of [-1,1]){
    const f=side(s,6.25),span=5.3;
    for(let i=0;i<5;i++){
      const u=(i-2)*span*.996,l=u-span/2+.3,r=u+span/2-.3,kind=(i*2+(s>0?1:0))%3,D=-.95;
      f.box(timber,l-.3,1.95,.02,.56,3.6,.3);
      f.box(timber,u,3.28,0,span,.9,.22);f.box(timber,u,.42,-.02,r-l,.46,.16);
      front(f,goods[kind],[[l,.62,D],[r,.62,D],[r,2.86,D],[l,2.86,D]],false,[.38,.44]);front(f,timber,[[l,.62,0],[l,.62,D],[l,2.86,D],[l,2.86,0]]);front(f,timber,[[r,.62,D],[r,.62,0],[r,2.86,0],[r,2.86,D]]);
      front(f,trough,[[l,2.86,D],[r,2.86,D],[r,2.86,0],[l,2.86,0]]);f.box(paintwork,u,.60,D/2,r-l,.05,-D);
      const door=i%2?l+1.05:r-1.05;for(const x of [l+.03,door-.5,door+.5,r-.03,(l+r)/2])f.box(timber,x,1.75,.02,.07,2.25,.09);
      if(!atlas)panel(f,m.clear,l,r,.62,2.86,.02);
      // The red awnings hang from the edge of the cloth floor; one bay a side has none.
      if(i!==(s>0?3:1)){
        const X=u-span/2+.12,Y=u+span/2-.12,k=.92,low=1.82;
        front(f,awning,[[X,2.86,low],[Y,2.86,low],[Y,3.44,k],[X,3.44,k]]);front(f,awning,[[X,3.44,k],[Y,3.44,k],[Y,2.86,low],[X,2.86,low]],false);
        for(const [q,t] of [[X,1],[Y,0]]){const e=[[q,2.62,low],[q,2.86,low],[q,3.44,k],[q,2.62,k]];front(f,awning,t?e:e.toReversed());}
        f.box(awning,u,2.74,low,Y-X,.25,.03);label(f,u,2.74,low+.02,1.5,.17,"WESTERN MARKET",{color:"#e9cfae",font:"600 40px Georgia, serif"});
      }
    }
    f.box(timber,2.5*span,1.95,.02,.56,3.6,.3);
    // Cloth stalls: a brown frieze with pale boards. Three names can be read in the photograph of 2020-11; the rest stay blank.
    const g=upstairs(s,7.85),names=s>0?["","祐昌疋頭公司","YAU CHEONG PIECE GOODS","",""]:["","","","",""];
    for(let i=0;i<5;i++){
      const u=(i-2)*span*.996,l=u-span/2+.16,r=u+span/2-.16;
      g.box(timber,l-.16,C+1.5,0,.3,3.0,.26);g.box(wainscot,u,C+2.72,0,span,.92,.2);g.box(timber,u,C+3.2,.05,span,.10,.32);g.box(timber,u,C+2.27,.05,span,.07,.28);
      g.box(paintwork,u,C+2.74,.12,3.5,.46,.05);if(names[i])label(g,u,C+2.74,.15,3.1,.34,names[i],{color:"#4a3527",font:"600 "+(names[i].length>12?28:44)+"px Georgia, serif"});
      front(g,bolts[i%2],[[l,C+.02,-1.5],[r,C+.02,-1.5],[r,C+2.25,-1.5],[l,C+2.25,-1.5]],false,[.42,1/2.3]);front(g,paintwork,[[l,C+.02,-1.56],[r,C+.02,-1.56],[r,C+2.6,-1.56],[l,C+2.6,-1.56]]);
      g.box(trough,u,C+2.2,-.5,r-l,.05,.14);
      g.box(timber,u,C+.36,.32,r-l-.9,.7,.6);
      front(g,bolts[(i+1)%2],[[l+.45,C+.1,.64],[r-.45,C+.1,.64],[r-.45,C+1.5,.64],[l+.45,C+1.5,.64]],false,[.42,1/1.42]);
      if(!atlas)for(let k=0;k<15;k++){const x=l+.6+k*(r-l-1.2)/14,o=g.at(x,0,.3+rnd()*.2),h=.85+rnd()*.35;cyl(cloth,weaves[Math.floor(rnd()*weaves.length)],o.x,C+.7+h/2,o.z,.075+rnd()*.03,h);}
      // Bolts stand against the railing too.
      if((i+(s>0?1:0))%3!==2){const e=frame(cloth,s*5.98,0,-s*Math.PI/2);e.box(timber,u,C+.2,0,span-1.6,.36,.42);for(const d of [.2,-.2])front(e,bolts[i%2],[[u-1.85,C+.3,d],[u+1.85,C+.3,d],[u+1.85,C+1.5,d],[u-1.85,C+1.5,d]],false,[.45,1/1.2]);}
    }
  }

  deck(hall,polished,H,0,-2.65,22.4,38.43);
  deck(hall,polished,H,0,22.48,21.83,1.81);
  for(const s of [-1,1])deck(hall,polished,H,s*10.52,19.04,1.88,5.01);
  deck(hall,polished,H,0,17.99,11.46,3.72);
  // Hall and gallery fittings: behind brick walls and opaque panes, so the viewer only.
  if(!atlas){
  handrail(hall,-5.74,19.76,5.74,19.76,H,true);
  for(let i=0;i<=125;i++){
    const x=(i-62.5)*.180,y=H+.009;
    box(hall,m.wood,x,y,-2.64,.012,.010,38.42);
    const dark=matVariation(i,m.wood,polished);
    if(i%3!==0)box(hall,dark,x-.059,y+.001,(i%9-4)*3.85,.046,.009,1.92+(i%6)*1.3);
  }
  function matVariation(i,dark,light){return i%4===0?light:dark;}
  for(const s of [-1,1]){
    deck(gallery,polished,G,s*9.08,0,4.70,43.74,.33);
    handrail(gallery,s*6.73,-21.85,s*6.73,21.85,G,true);
    box(gallery,wainscot,s*6.67,G-.19,0,.13,.33,43.80);
    box(gallery,m.brass,s*6.60,G-.314,0,.035,.065,43.78);
    for(let i=0;i<18;i++){
      const z=-21.10+i*2.48;castColumn(hall,s*7.74,z,H+.04,G-.28,.117);
      box(gallery,m.red,s*10.71,G+.45,z,1.83,.59,1.92);
      box(gallery,m.wood,s*11.06,G+1.10,z,.90,.91,1.92);
    }
  }
  deck(gallery,polished,G,0,20.77,13.5,2.16,.33);
  handrail(gallery,-6.73,19.72,6.73,19.72,G,true);

  const stage=frame(hall,0,-13.58,0);
  stage.box(lacquer,0,H+.335,-.55,12.1,.68,6.16);
  stage.box(runner,0,H+.691,-.54,11.89,.043,5.99);
  stage.box(runner,0,H+.017,7.26,2.17,.022,7.7);
  for(let i=0;i<4;i++)stage.box(i===0?lacquer:runner,0,H+.104+i*.15,3.67-i*.259,4.06,.208+i*.275,.32);
  const backdrop=frame(hall,0,-14.32);
  const velvet=mat("#783b38",.88,{map:m.wood.map});
  for(const s of [-1,1]){
    backdrop.box(wainscot,s*6.93,H+2.59,0,3.19,5.12,.43);
    for(let i=0;i<18;i++)backdrop.box(velvet,s*(5.51+i*.169),H+2.53,.23+.058*Math.cos(i*.78),.150,4.99,.095);
    backdrop.box(m.brass,s*6.96,H+5.21,.19,3.23,.09,.14);
  }
  // The lit frame: a round arch between two square shoulders, bulbs along its face (photograph of 2023-04).
  const rim=[[-5.5,H+.7],[-5.5,H+3.35],[-3.15,H+3.35],...Array.from({length:17},(_,i)=>[-3.0*Math.cos(Math.PI*i/16),H+3.35+2.55*Math.sin(Math.PI*i/16)]),[3.15,H+3.35],[5.5,H+3.35],[5.5,H+.7]];
  let carry=0;
  for(let i=1;i<rim.length;i++){
    const [x,y]=rim[i-1],[X,Y]=rim[i],len=Math.hypot(X-x,Y-y);line(backdrop,m.canvas,[x,y,.12],[X,Y,.12],.36,.34);
    for(;carry<len;carry+=.27){const k=carry/len,p=backdrop.at(x+(X-x)*k,y+(Y-y)*k,.32);sphere(hall,m.glow,p.x,p.y,p.z,.055);}
    carry-=len;
  }
  for(const s of [-1,1])backdrop.box(m.canvas,s*4.35,H+2.0,.10,2.1,2.6,.2);
  const tinted=["#39424f","#4a4560","#555d6b","#3d3548","#5b5470","#444c58","#383f49"].map(c=>mat(c,.4,{emissive:c,emissiveIntensity:.25}));
  for(const end of [-1,1]){
    const f=frame(hall,0,end*15.22,end<0?0:Math.PI);
    for(let i=-1;i<=1;i++){
      const x=i*2.04,bot=H+.64,rise=i===0?4.60:3.79;
      f.box(m.buff,x,bot-.062,.046,1.78,.14,.27);
      for(let t=0;t<8;t++){
        const a=t*Math.PI/8,b=(t+1)*Math.PI/8;
        line(f,m.buff,[x+.83*Math.cos(a),bot+rise-.73+.72*Math.sin(a),.080],
          [x+.83*Math.cos(b),bot+rise-.73+.72*Math.sin(b),.080],.151,.153);
      }
      for(let j=0;j<9;j++)for(let k=0;k<5;k++){
        const xk=(k-2)*.304,Y=bot+.19+j*.39;
        if(Y>bot+rise-.13-Math.abs(xk)*.64)continue;
        f.box(tinted[(j+k*3+i+10)%tinted.length],x+xk,Y,.051,.281,.364,.039);
      }
      for(const s of [-1,1])f.box(m.buff,x+s*.835,bot+(rise-.77)*.5,.077,.144,rise-.77,.166);
    }
  }

  function chairPanel(w,h,d,rounded){
    const a=w/2,b=h/2,r=rounded;
    const edge=new T.Shape();
    edge.moveTo(-a,-b);edge.lineTo(a,-b);edge.lineTo(a,b-r);
    edge.quadraticCurveTo(a,b,a-r,b);edge.lineTo(-a+r,b);
    edge.quadraticCurveTo(-a,b,-a,b-r);edge.closePath();
    const mesh=new T.ExtrudeGeometry(edge,{depth:d,bevelEnabled:true,bevelSegments:2,steps:1,curveSegments:5,bevelSize:.015,bevelThickness:.014});
    mesh.translate(0,0,-d/2);
    return mesh;
  }
  const chairBack=chairPanel(.407,.619,.077,.13),chairSeat=chairPanel(.409,.117,.409,.036);
  const skirtMat=mat("#c4b9a7",.92,{map:m.wood.map,bumpMap:m.wood.map,bumpScale:.007});
  function table(x,z,index){
    const y=H+.841;
    cyl(hall,m.wood,x,y-.22,z,.74,.44);
    
    const main=index%3===0?deepRed:whiteCloth;cyl(hall,main,x,y,z,.95,.103);
    for(let i=0;i<32;i++){
      const a=i*tau/32,b=(i+1)*tau/32,r=.930+.027*Math.sin(i*1.83),q=.930+.027*Math.sin((i+1)*1.83);
      face(hall,main,[v(x+r*Math.cos(a),y-.40,z+r*Math.sin(a)),v(x+.948*Math.cos(a),y,z+.948*Math.sin(a)),
        v(x+.948*Math.cos(b),y,z+.948*Math.sin(b)),v(x+q*Math.cos(b),y-.40,z+q*Math.sin(b))]);
    }
    cyl(hall,m.brass,x,y+.122,z,.105,.15);
    for(let a=0;a<6;a++){
      const angle=tau*(a/6+.028),sin=Math.sin(angle),cos=Math.cos(angle);
      const f=frame(hall,x+sin*1.29,z+cos*1.29,angle);
      instance(hall,chairSeat,burgundy,f.at(0,H+.41,0),v(1,1,1),angle);
      instance(hall,chairBack,burgundy,f.at(0,H+.715,.185),v(1,1,1),angle);
      f.box(whiteCloth,0,H+.207,.018,.360,.288,.342);
      for(let k=-3;k<=3;k++){
        f.box(k%2===0?skirtMat:whiteCloth,k*.049,H+.204,.193,.039,.279,.027);
      }
      cyl(hall,m.cream,x+sin*.698,y+.075,z+cos*.698,.13,.026);
      const glassX=x+sin*.53+cos*.13,glassZ=z+cos*.53-sin*.13;
      cyl(hall,m.brass,glassX,y+.143,glassZ,.022,.14);
      sphere(hall,m.clear,glassX,y+.211,glassZ,.051,.062);
    }
  }
  for(const s of [-1,1])for(let i=0;i<6;i++)for(let j=0;j<2;j++){
    if(i===5&&j===1)continue;
    table(s*(3.74+j*3.29),-9.74+i*4.19+(j%2)*.94,i+j);
  }
  }

  const girder=mat("#80837f",.6,{metalness:.2});
  const tRoof=x=>R-Math.abs(x)*(R-floor.eave)/11.43;
  for(const z of [-13.85,-9.23,-4.62,0,4.62,9.23,13.85]){
    for(const s of [-1,1]){
      const positions=[.0,2.02,4.09,6.36,8.87,11.05].map(x=>x*s);
      for(let i=1;i<positions.length;i++){
        const x=positions[i-1],X=positions[i];
        const y=13.07+2.88*Math.sin((1-Math.abs(x)/11.05)*Math.PI*.50);
        const Y=13.07+2.88*Math.sin((1-Math.abs(X)/11.05)*Math.PI*.50);
        beam(trusses,girder,v(x,tRoof(x)-.19,z),v(X,tRoof(X)-.19,z),.142,.157);
        beam(trusses,girder,v(x,y,z),v(X,Y,z),.103,.115);
        beam(trusses,girder,v(X,Y,z),v(x,tRoof(x)-.19,z),.060,.076);
        if(i<positions.length-1)beam(trusses,girder,v(X,Y,z),v(X,tRoof(X)-.19,z),.060,.061);
        box(trusses,m.zinc,x,y,z+.065,.175,.12,.041);
      }
    }
    beam(trusses,girder,v(-10.97,13.01,z),v(10.97,13.01,z),.042,.048,cylinder);
  }
  for(let i=-24;i<=24;i++){
    const x=i*.448;
    if(Math.abs(x)>2.11)beam(trusses,m.oak,v(x,tRoof(x)-.244,-15.57),v(x,tRoof(x)-.244,15.57),.077,.058);
  }

  if(!atlas)for(const [index,z] of [-10.5,0,10.5].entries()){
    const y=15.55,scale=index===1?1.2:.88;
    beam(trusses,m.brass,v(0,y,z),v(0,17.76,z),.034,.034,cylinder);
    for(let level=0;level<4;level++){
      const cy=y-level*.331*scale,a=(.37+level*.205)*scale;
      for(let i=0;i<16;i++){
        const angle=i*tau/16,theta=(i+1)*tau/16;
        const x=a*Math.cos(angle),Z=z+a*Math.sin(angle);
        beam(trusses,m.brass,v(x,cy,Z),v(a*Math.cos(theta),cy,z+a*Math.sin(theta)),.025,.025,cylinder);
        beam(trusses,m.brass,v(0,cy+.35*scale,z),v(x,cy,Z),.012,.014,cylinder);
        if(i%2===0)sphere(trusses,m.glow,x,cy+.142,Z,.038,.080);
        const crystals=i%2===0?4:3;
        for(let k=0;k<crystals;k++)sphere(trusses,k%2===0?m.glow:m.clear,x,cy-.085-k*.082,Z,.030,.051);
      }
    }
    point(lighting,0,14.25,z,62,17.0,"#ffdcb4");
  }
  point(lighting,0,H+4.3,-12.50,60,16.3,"#ffdcaa");
  if(!atlas)for(const s of [-1,1])for(const z of [-15.6,-7.7,0,7.7,15.5]){
    sphere(gallery,m.glow,s*8.66,G-.56,z,.103,.084);
    point(lighting,s*8.66,G-.70,z,13,3.4);
  }
};
