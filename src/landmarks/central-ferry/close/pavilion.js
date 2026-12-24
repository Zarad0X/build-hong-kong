// Clock pavilion and wings close to: panelled fronts, dentils, the glazing of the big arches, four dials that
// keep Hong Kong time, the hall with the ringed floor and the galleries. Photographs of 2008, 2014 and 2026.
window.centralFerryPavilion=k=>{
  const{T,S,Y,F,m,v,PI,TAU,put,span,box,post,beam,face,mould,rail,rod,cube,hall:p,hk,mat}=k,tz=S.tower;
  // ---- Fronts: cream stiles and rails stand proud of white panels.
  const strip=(dir,z,x0,x1,y0,y1,d=.055,mm=m.cream)=>span(p,mm,x0,x1,Y(y0),Y(y1),z,z+dir*d);
  for(const[z,dir]of[[-59.1,-1],[-36.9,1]]){
    for(const s of[-1,1]){
      for(const[a,b]of[[12.05,12.5],[10.5,11],[8.5,9],[7,7.5]])strip(dir,z,s*a,s*b,7.76,13.25);
      for(const[a,b]of[[7.76,8.15],[10.95,11.42],[13,13.25]]){strip(dir,z,s*11,s*13.5,a,b);strip(dir,z,s*6.1,s*8.5,a,b);}
      strip(dir,z,s*9,s*10.5,11.62,12.32);strip(dir,z,s*9,s*10.5,13,13.25);strip(dir,z,s*9.66,s*9.84,12.3,13.05);strip(dir,z,s*9,s*9.1,12.3,13);strip(dir,z,s*10.4,s*10.5,12.3,13);strip(dir,z,s*9,s*10.5,7.76,8.18);
      // Window: small panes, a white frame and an eyebrow moulding that rises in the middle.
      const x=s*9.75,zf=z+dir*.05;
      for(const u of[-.74,-.37,0,.37,.74])span(p,m.frame,x+u-.025,x+u+.025,Y(8.2),Y(11.26+.26*(1-(u/.74)**2)),zf,zf+dir*.045);
      for(let y=8.2;y<11.4;y+=.43)span(p,m.frame,x-.74,x+.74,Y(y)-.02,Y(y)+.02,zf,zf+dir*.05);
      for(const g of[-1,1])strip(dir,z,x+g*.75,x+g*.84,8.1,11.3,.1);
      const brow=u=>12.03+.27*Math.max(0,Math.cos(Math.min(1,Math.abs(u)/.95)*PI/2))**1.3,n=16;
      for(let i=0;i<n;i++){const a=-1.25+2.5*i/n,b=-1.25+2.5*(i+1)/n;beam(p,m.sage,v(x+a,Y(brow(a)),z+dir*.10),v(x+b,Y(brow(b)),z+dir*.10),.11,.16);}
    }
    // Arch: a fine dark grid, and a row of top-hung panes at the foot, some of them open.
    const zg=(z-dir*1.5)-dir*.36,cy=Y(7.87),R=4.68;
    for(let x=-3.9;x<4;x+=.78){const h=Math.sqrt(R*R-x*x);span(p,m.frame,x-.025,x+.025,cy,cy+h,zg-.03,zg+.03);}
    for(let y=.75;y<4.6;y+=.75){const w=Math.sqrt(R*R-y*y);span(p,m.frame,-w,w,cy+y-.025,cy+y+.025,zg-.03,zg+.03);}
    for(let i=0;i<5;i++){const x=-1.72+i*.86,o=[0,.30,.34,.26,.05][i];face(p,m.glassWarm,[v(x-.38,cy+.74,zg+dir*.07),v(x+.38,cy+.74,zg+dir*.07),v(x+.38,cy+.10,zg+dir*(.07+o)),v(x-.38,cy+.10,zg+dir*(.07+o))],v(0,.3,dir));}
    // Floodlights lean out from both cornices.
    for(const[list,y,zz]of[[[-12.6,-10.6,-8.2,8.2,10.6,12.6],13.98,z],[[-3.6,0,3.6],16.12,z-dir*1.4]])for(const x of list){
      const a=v(x,Y(y)+.05,zz-dir*.1),b=v(x,Y(y)+.18,zz+dir*1.0);beam(p,m.greySteel,a,b,.035,.035,rod);
      put(p,cube,m.white,x,Y(y)+.20,zz+dir*1.12,.44,.16,.34,new T.Quaternion().setFromAxisAngle(v(1,0,0),dir*.45));
    }
  }
  // What shows through the arches by day: a dark room, ceiling beams, hanging lamps. After dark the room is lit.
  {
    const paint=on=>hk.canvas(512,512,(c,w)=>{c.fillStyle=on?"#b9c2a0":"#1a2421";c.fillRect(0,0,w,w);const g=c.createLinearGradient(0,0,0,256);g.addColorStop(0,on?"#6c7760":"#111816");g.addColorStop(.6,on?"#d9ddb9":"#2b3732");g.addColorStop(1,on?"#8b9276":"#18211e");c.fillStyle=g;c.fillRect(0,0,w,256);
      c.fillStyle=on?"#8d947b":"#3a4741";for(let i=0;i<9;i++){c.beginPath();const x=256+(i-4)*66,q=256+(i-4)*24;c.moveTo(x-9,0);c.lineTo(x+9,0);c.lineTo(q+4,120);c.lineTo(q-4,120);c.fill();}c.fillRect(0,118,w,5);
      c.fillStyle=on?"#fffbe0":"#b9b48e";for(const[x,y,a]of[[120,96,8],[196,108,6],[256,92,9],[322,108,6],[398,96,8],[230,140,4],[284,140,4]]){c.beginPath();c.arc(x,y,a,0,7);c.fill();}
      c.fillStyle=on?"#5f6852":"#0f1513";for(const[x,a,b]of[[70,30,70],[150,12,48],[205,46,40],[300,14,52],[352,60,34],[440,18,60]])c.fillRect(x,256-b,a,b);});
    m.glassArch.map=paint(false);m.glassArch.emissive=new T.Color("#fff");m.glassArch.emissiveMap=paint(true);m.glassArch.emissiveIntensity=0;k.lit.push([m.glassArch,.75],[m.glassWin,.55]);
  }
  // Flanks: one broad white field in a cream border.
  for(const s of[-1,1]){
    const x=s*14.25,q=(z0,z1,y0,y1,mm=m.cream,d=.05)=>span(p,mm,x,x+s*d,Y(y0),Y(y1),z0,z1);
    q(-58.4,-37.6,12.75,13.25);q(-58.4,-37.6,7.76,8.1);for(const z of[-58.05,-37.95])q(z-.35,z+.35,8,13);
    for(const z of[-58.72,-37.28])q(z-.38,z+.38,7.7,13.25,m.sage,.08);
  }
  // Dentils under every cornice.
  const teeth=(path,y,out,step=.42)=>{for(let i=0;i<path.length;i++){const a=path[i],b=path[(i+1)%path.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.floor(l/step),ux=(b[0]-a[0])/l,uz=(b[1]-a[1])/l;
    for(let j=0;j<=n;j++){const t=(j+.5)/(n+1)*l;box(p,m.sage,a[0]+ux*t+uz*out,Y(y),a[1]+uz*t-ux*out,Math.abs(ux)*.15+Math.abs(uz)*.3,.17,Math.abs(uz)*.15+Math.abs(ux)*.3);}}};
  for(const s of[-1,1]){const a=s>0?5.4:-14.25;teeth([[a,-59.1],[a+8.85,-59.1],[a+8.85,-36.9],[a,-36.9]],13.5,.40);}
  teeth([[-5.75,-57.6],[5.75,-57.6],[5.75,-38.4],[-5.75,-38.4]],15.7,.40);

  // ---- Tower: louvres are in the shared model; here the dials, the bead drops and the top.
  const top=window.makeCentralFerryClockCupola(T),paint=new T.MeshStandardMaterial({color:"#d9d1bc",roughness:.86,side:T.DoubleSide});
  mat.shade(paint,"cupola",`
    float r=length(hkPos.xz-vec2(0.,${tz.toFixed(2)})),y=hkPos.y-${Y(22.3).toFixed(2)};
    vec3 green=vec3(.362,.434,.266)/vec3(.694,.638,.503);
    // The frieze is wall, white like the chamber under it; brackets, corners and eaves are green.
    vec2 fd=abs(hkPos.xz-vec2(0.,${tz.toFixed(2)}));float wall=step(y,.93)*step(max(fd.x,fd.y),2.05)*step(min(fd.x,fd.y),1.63);
    float trim=(y<1.665||r>2.62?1.:0.)*(1.-wall);outgoingLight*=mix(vec3(1.),vec3(.93,.92,.88)/vec3(.85,.82,.74),wall);outgoingLight*=mix(vec3(1.),green,trim);
    // The dome is pale and streaked; the little windows are dark inside.
    float a=hsValue(vec2(atan(hkPos.x,hkPos.z+${(-tz).toFixed(2)})*7.,y*.7)),b=hsValue(q*vec2(4.,3.));
    outgoingLight*=.90+.12*b;outgoingLight*=mix(vec3(1.),vec3(.76,.75,.68),smoothstep(.55,.85,a)*.8);
    vec2 d=vec2(abs(hkPos.x),abs(hkPos.z+${(-tz).toFixed(2)}));float along=(d.x+d.y)*.7071,across=abs(d.x-d.y)*.7071;
    if(along>1.79&&along<1.86&&across<.33&&y>1.74&&y<2.42)outgoingLight*=.16;
    if(y>4.05)outgoingLight=vec3(.32,.33,.32)*lum0;`);
  const cap=new T.Mesh(top,paint);cap.position.set(0,Y(22.3),tz);p.add(cap);
  // Dial of the photographs: white glass, a thin ring, radial bars, doubled at the quarters.
  const face0=hk.canvas(512,512,(c,w)=>{
    c.translate(w/2,w/2);c.fillStyle="#f7f5ec";c.beginPath();c.arc(0,0,w/2,0,TAU);c.fill();
    c.strokeStyle=c.fillStyle="#16181a";c.lineWidth=11;c.beginPath();c.arc(0,0,244,0,TAU);c.stroke();c.lineWidth=4;c.beginPath();c.arc(0,0,146,0,TAU);c.stroke();
    for(let i=0;i<12;i++){c.save();c.rotate(i*PI/6);for(const x of i%3?[0]:[-11,11])c.fillRect(x-6.5,-240,13,92);c.restore();}
    for(let i=0;i<60;i++){c.save();c.rotate(i*PI/30);c.fillRect(-1.6,-240,3.2,14);c.restore();}
  });
  m.dial.map=face0;const bead=new T.SphereGeometry(1,8,4),hands=[],disc=new T.CircleGeometry(1,48),ink=new T.MeshStandardMaterial({color:"#141618",roughness:.6});
  const lathe=new T.LatheGeometry([[.95,.0],[.95,.08],[.95,.08],[1.02,.12],[1.02,.12],[1.14,.12],[1.14,.12],[1.16,.17],[1.16,.17],[1.32,.17],[1.32,.17],[1.35,.23],[1.35,.23],[1.54,.21],[1.54,.21],[1.60,.13],[1.60,.13],[1.60,0]].reverse().map(([r,z])=>new T.Vector2(r,z)),56).rotateX(PI/2).toNonIndexed();lathe.computeVertexNormals();
  for(let i=0;i<4;i++){
    const a=i*PI/2,g=new T.Group();g.position.set(Math.sin(a)*2.0,Y(20.85),tz+Math.cos(a)*2.0);g.rotation.y=a;p.add(g);
    const add=(geo,mm,x,y,z,s=1)=>{const o=new T.Mesh(geo,mm);o.position.set(x,y,z);o.scale.setScalar(s);g.add(o);return o;};
    add(lathe,m.sage,0,0,0);add(disc,m.dial,0,0,.05,.965);
    // Keystone over the dial, cut like a wedge.
    const at=(x,y,z)=>v(x,y,z).applyAxisAngle(v(0,1,0),a).add(g.position);
    k.solid(p,m.sage,[at(-.22,1.30,0),at(.22,1.30,0),at(.36,2.12,0),at(-.36,2.12,0)],[at(-.22,1.30,.40),at(.22,1.30,.40),at(.36,2.12,.46),at(-.36,2.12,.46)]);
    const pair=[[.52,.062,.075,"h"],[.80,.045,.095,"m"]].map(([l,w,z,id])=>{const o=new T.Mesh(new T.PlaneGeometry(w,l+.16).translate(0,l/2-.08,0),ink);o.position.z=z;g.add(o);return[id,o];});
    add(new T.CircleGeometry(.05,14),ink,0,0,.10);hands.push(Object.fromEntries(pair));
    // Bead drops down the chamfered corner.
    const c=a+PI/4,x=Math.sin(c)*2.53,z=tz+Math.cos(c)*2.53;
    box(p,m.sage,x,Y(22.28),z,.62,.12,.16,c);for(let j=0;j<6;j++)put(p,bead,m.white,x*1.012,Y(21.72)-j*.27,tz+(z-tz)*1.012,.12,.145,.09,c);
  }
  const zone=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Hong_Kong",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"});
  let shown=-1;
  function tick(){
    const now=Math.floor(Date.now()/5000);if(now===shown)return;shown=now;
    const[h,mi,s]=zone.format(new Date()).split(":").map(Number),q=mi+s/60;
    for(const o of hands){o.h.rotation.z=-(h%12+q/60)*PI/6;o.m.rotation.z=-q*PI/30;}
  }
  tick();

  // ---- Under the pavilion: a pale ceiling between beams, a plain kiosk
  for(const x of[-13.55,-6.05,6.05,13.55])span(p,m.white,x-.35,x+.35,Y(5.35),Y(5.78),-58.6,-37.4);
  for(const z of[-52.4,-43.6])span(p,m.white,-14,14,Y(5.35),Y(5.78),z-.35,z+.35);
  for(const x of[-9.8,0,9.8])for(const z of[-55.4,-48,-40.6]){put(p,rod,m.greySteel,x,Y(5.66),z,.2,.22,.2);put(p,new T.CylinderGeometry(1,1,1,16),m.lamp,x,Y(5.56),z,.17,.05,.17);}
  span(p,m.white,-2.1,1.3,F,F+2.5,-46.6,-43.9);span(p,m.sage,-2.25,1.45,F+2.45,F+2.62,-46.75,-43.75);
  for(const z of[-46.63,-43.87])span(p,m.glassWarm,-1.7,.9,F+1,F+2.1,z-.02,z+.02);
  // Ribs under the glass canopy and its lamps.
  for(const x of[-14.6,-11.4,-8.2,-3.4,0,3.4,8.2,11.4,14.6])put(p,cube,m.greySteel,x,Y(6.72),-61.5+(Math.abs(x)<5?.7:0),.5,.18,.3,new T.Quaternion().setFromAxisAngle(v(1,0,0),.5));

  // ---- Wings
  // Shop fronts painted as one looks into them: green frames, a lit ceiling, shelves in perspective, plain posters.
  const front=n=>{
    const paint=on=>hk.canvas(1024,440,(c,w,h)=>{
      const r=hk.rng(40+n),wall=["#5d5140","#4a5552","#6a5a44","#3f4a4e","#5b4a40"][n],goods=[["#c9973f","#a8452f","#d8c79a"],["#7d8f97","#c7c2b0","#50636b"],["#b5562c","#d8a24a","#6f8a4a"],["#8a9aa0","#cfcabb","#3f5a66"],["#a33f35","#d9b06a","#6a7f5a"]][n];
      c.fillStyle=wall;c.fillRect(0,0,w,h);
      // Room: ceiling with tubes, back wall, floor.
      c.fillStyle=on?"#efe6cc":"#8b8678";c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.lineTo(w*.78,110);c.lineTo(w*.22,110);c.fill();
      c.fillStyle="#fff8e2";for(let i=0;i<4;i++){c.save();c.translate(w*(.2+.2*i),30+20*(i%2));c.fillRect(-52,-4,104,8);c.restore();}
      c.fillStyle="#74695a";c.beginPath();c.moveTo(0,h);c.lineTo(w,h);c.lineTo(w*.78,300);c.lineTo(w*.22,300);c.fill();
      c.fillStyle="#4e463a";c.fillRect(w*.22,110,w*.56,190);
      for(let y=0;y<4;y++){c.fillStyle="#2c2721";c.fillRect(w*.22,150+y*45,w*.56,4);for(let x=w*.225;x<w*.77;x+=11+r()*8){const q=14+r()*22;c.fillStyle=goods[Math.floor(r()*3)];c.fillRect(x,150+y*45-q,9,q);}}
      for(const s of[0,1])for(let y=0;y<3;y++)for(let i=0;i<8;i++){const t=i/8,x=s?w-t*w*.2:t*w*.2,q=(1-t*.45);c.fillStyle=goods[Math.floor(r()*3)];c.fillRect(x+(s?-22:4),110+y*85*q+t*40,18*q,(30+r()*34)*q);}
      // Counter and stock.
      c.fillStyle="#8a6d4c";c.fillRect(w*.56,280,w*.25,90);c.fillStyle="#2a2521";c.fillRect(w*.56,274,w*.25,8);for(let i=0;i<4;i++){c.fillStyle=["#b08b5b","#a47d4c"][i%2];c.fillRect(60+i*38,h-70-(i%2)*46,46,62);}
      c.fillStyle="rgba(18,26,24,"+(on?0:.56)+")";c.fillRect(0,0,w,h);
      // Posters on the glass, no words; a curtain of clear strips in the doorway.
      for(let i=0;i<4;i++){const x=[34,170,690,860][i],b=90+r()*60;if((i+n)%4===3)continue;c.fillStyle=["#dcd8c8","#c9d8cf","#e2c9a0","#cdd6dd"][Math.floor(r()*4)];c.fillRect(x,150+40*r(),104,b+60);c.fillStyle=goods[Math.floor(r()*3)];c.fillRect(x+10,165+44*r(),84,b*.55);}
      c.fillStyle="rgba(210,222,218,.16)";for(let x=430;x<580;x+=18)c.fillRect(x,64,13,h-70);
      // Frames: transom, door, mullions.
      c.fillStyle="#21423c";c.fillRect(0,0,w,16);c.fillRect(0,h-30,w,30);c.fillRect(0,58,w,12);for(const x of[0,204,414,586,794,w-18])c.fillRect(x,0,18,h);c.fillStyle="#335a52";for(const x of[3,207,417,589,797])c.fillRect(x,0,4,h);c.fillStyle="#c9cbc6";c.fillRect(566,190,6,90);
    });
    const q=new T.MeshStandardMaterial({map:paint(false),roughness:.25,emissive:"#fff",emissiveMap:paint(true),emissiveIntensity:.10});k.lit.push([q,.85,.10]);return q;
  },shops=[0,1,2,3,4].map(front);
  for(const s of[-1,1]){
    const U=x=>s*x,z0=-56.7,z1=-39.3,fy=Y(7);
    const well=S.well,plate=(mm,a,b,y0,y1,c,d)=>{
      if(s>0){span(p,mm,U(a),U(b),y0,y1,c,d);return;}
      span(p,mm,U(a),U(well.x0),y0,y1,c,d);span(p,mm,U(well.x1),U(b),y0,y1,c,d);span(p,mm,U(well.x0),U(well.x1),y0,y1,c,well.z0);span(p,mm,U(well.x0),U(well.x1),y0,y1,well.z1,d);
    };
    plate(m.tile,14.3,62.9,fy-.02,fy+.014,z0+.15,z1-.15);span(p,m.white,U(14.3),U(17.86),Y(9.48),Y(9.56),z0+.3,z1-.3);plate(m.white,14.3,62.9,Y(6.15)-.02,Y(6.15)+.02,z0+.2,z1-.2);
    // Beams below the upper floor.
    for(let x=18;x<63;x+=3.2)if(s>0||x<well.x0||x>well.x1)span(p,m.white,U(x-.16),U(x+.16),Y(5.8),Y(6.2),z0+.1,z1-.1);
    // Galleries: sloping white slats overhead, hanging bell lamps, black cast seats, dark shop frames.
    for(const[ze,g]of[[z0,1],[z1,-1]]){
      face(p,m.slat,[v(U(18.1),Y(9.42),ze+g*.35),v(U(37),Y(9.42),ze+g*.35),v(U(37),Y(9.86),ze+g*3.8),v(U(18.1),Y(9.86),ze+g*3.8)],v(0,-1,0));
      for(let x=18.6;x<38;x+=2.15)beam(p,m.capital,v(U(x),Y(9.36),ze+g*.35),v(U(x-1.1),Y(9.80),ze+g*3.8),.16,.11);
      beam(p,m.white,v(U(18.1),Y(9.3),ze+g*.62),v(U(37),Y(9.3),ze+g*.62),.06,.06,rod);
      // Pierced beams with a star at either end run from column to column.
      {const at=[];for(let i=0;i<=7;i++){if(g<0&&i===5)continue;at.push(g<0&&(i===4||i===6)?S.px+(i-5)*5.8:19+6.129*i);}
        for(let i=0;i+1<at.length;i++){const a=at[i]+.42,b=at[i+1]-.42;put(p,k.panel,k.fascia,U((a+b)/2),Y(9.68),ze-g*.05,b-a,.46,1,0);span(p,m.frame,U(a),U(b),Y(9.90),Y(9.95),ze-g*.05-.13,ze-g*.05+.13);}}
      for(let x=19.8;x<37;x+=3.1){post(p,m.frame,U(x),ze+g*2.1,Y(9.2),Y(9.7),.012,rod);put(p,new T.CylinderGeometry(.45,1,1,12),m.frame,U(x),Y(9.1),ze+g*2.1,.17,.2,.17);put(p,new T.SphereGeometry(1,10,6),m.lamp,U(x),Y(8.99),ze+g*2.1,.1,.09,.1);}
      for(let x=21.4;x<36;x+=5.8)seat(U(x),fy,ze+g*.62,g>0?0:PI);
      // Three shops between posts clad in timber laths, each front painted with what stands behind its glass.
      [[18.62,24.05],[25.15,30.05],[31.15,36.48]].forEach(([a,b],i)=>{const o=new T.Mesh(k.panel,shops[(i+(g>0?1:0)+(s>0?0:2))%shops.length]);o.scale.set(b-a,2.28,1);o.position.set(U((a+b)/2),Y(8.15),ze+g*3.70);if(g>0)o.rotation.y=PI;p.add(o);});
      for(const y of[7.05,9.3])span(p,m.frame,U(18.6),U(36.5),Y(y)-.06,Y(y)+.06,ze+g*3.72,ze+g*3.8);
    }
    for(const x of[18.55,36.55])span(p,m.white,U(x-.12),U(x+.12),fy,Y(9.9),-53,-43);
    span(p,m.frame,U(18.36),U(18.44),fy,Y(9.3),-52.2,-43.8);
    for(let z=-51.9;z<-44.2;z+=1.56)span(p,k.m.inner,U(18.30),U(18.38),fy+.12,Y(9.15),z,z+1.4);
    for(const x of[24.6,30.6]){span(p,m.timber,U(x-.55),U(x+.55),fy,Y(9.4),-53.02,-42.98);for(let i=0;i<7;i++)for(const z of[-53.05,-42.95])span(p,m.timber,U(x-.53+i*.16),U(x-.43+i*.16),fy,Y(9.4),z-.03,z+.03);}
    // Open hall at the head of the bridge: beams that fan out towards the street, bell lamps on rods.
    const cx=S.px,fan=(i,t)=>cx+i*(1.7+1.0*t);
    for(let i=-4;i<=4;i++){const a=v(U(fan(i,0)),Y(9.72),-40.2),b=v(U(fan(i,1)),Y(9.72),-55.8);beam(p,m.white,a,b,.34,.36);beam(p,m.sage,a.clone().add(v(0,-.19,0)),b.clone().add(v(0,-.19,0)),.24,.03);
      if(i%2)for(const t of[.09,.91]){put(p,new T.CylinderGeometry(1,1,1,12),k.tube,U(fan(i,t)),Y(9.44),-40.2-15.6*t,.12,.06,.12);put(p,new T.CylinderGeometry(1,1,1,12),m.greySteel,U(fan(i,t)),Y(9.51),-40.2-15.6*t,.15,.10,.15);}
      for(const e of[-.8,.8])beam(p,m.white,v(U(fan(i+e*.5,.05)),Y(9.82),-41),v(U(fan(i+e*.5,.95)),Y(9.82),-55),.03,.03,rod);}
    for(const x of[-5.4,5.4])for(const z of[-45,-51]){post(p,m.frame,U(cx+x*.5),z,Y(9.2),Y(9.9),.012,rod);put(p,new T.CylinderGeometry(.45,1,1,12),m.frame,U(cx+x*.5),Y(9.12),z,.13,.16,.13);put(p,new T.SphereGeometry(1,10,6),k.tube,U(cx+x*.5),Y(9.03),z,.075,.07,.075);}
    for(const x of s>0?[38.5,59.6]:[38.5])for(const z of[-53,-43])k.column(p,U(x),z,fy,Y(9.9),{r:.34,foot:0,ring:Y(9.3)});
  }
  // Ground floor of the wings: stepped stone feet to the columns, framed blank boards and steel doors on the white block.
  for(const s of[-1,1]){
    for(let i=0;i<=7;i++)for(const z of[-56.75,-39.25]){if(z>-48&&i===5)continue;const x=s*(z>-48&&(i===4||i===6)?S.px+(i-5)*5.8:19+6.129*i);post(p,m.stone,x,z,F,F+.24,.66);post(p,m.stone,x,z,F+.24,F+.42,.53);}
    for(const[z,g]of[[-51.2,-1],[-45,1]]){
      for(const[a,b]of[[21.5,25.4],[25.7,28.2]]){span(p,m.greySteel,s*a,s*b,F+.32,F+3.0,z,z+g*.05);span(p,m.slab,s*(a+.09),s*(b-.09),F+.41,F+2.91,z,z+g*.065);}
      for(const x of[29.3,30.45]){span(p,m.steel,s*(x-.54),s*(x+.54),F+.03,F+2.3,z,z+g*.05);for(const u of[-.22,.22])for(const y of[1.5,1.75,2])span(p,m.greySteel,s*(x+u-.15),s*(x+u+.15),F+y,F+y+.07,z,z+g*.065);}
      span(p,m.stone,s*21,s*31.5,F,F+.16,z,z+g*.03);
    }
    for(const x of[21,31.5])span(p,m.greySteel,s*x,s*(x+(x<25?-.05:.05)),F+.32,F+3,-50.4,-45.8);
    for(let x=20;x<62;x+=6.13)for(const z of[-54.2,-41.8])if(s>0||x<50)box(p,k.tube,s*x,Y(6.02),z,1.25,.06,.14);
  }
  // The escalator to the museum and its blue side panel.
  {
    const w=S.well,a=v(-61.9,F,0),b=v(-w.x0-.2,Y(7),0),blue=new T.MeshStandardMaterial({color:"#1f3f6d",roughness:.45}),pane=new T.MeshStandardMaterial({color:"#a9c4bf",roughness:.1,transparent:true,opacity:.25,depthWrite:false,side:T.DoubleSide}),mid=(w.z0+w.z1)/2;
    mat.shade(blue,"museumblue","outgoingLight*=.9+.16*hsValue(q*1.7);");
    const at=(t,y,z)=>v(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t+y,z);
    for(const[z0,z1]of[[mid-1.45,mid-.2],[mid+.2,mid+1.45]]){
      k.solid(p,m.greySteel,[at(0,-.05,z0),at(1,-.05,z0),at(1,-.75,z0),at(.1,-.45,z0)],[at(0,-.05,z1),at(1,-.05,z1),at(1,-.75,z1),at(.1,-.45,z1)]);
      for(let i=0;i<26;i++){const q=at((i+.5)/26,.02,(z0+z1)/2);box(p,m.iron,q.x,q.y,q.z,.30,.16,z1-z0-.22);}
      for(const z of[z0,z1]){face(p,pane,[at(0,0,z),at(1,0,z),at(1,.92,z),at(0,.92,z)]);beam(p,m.iron,at(-.03,.95,z),at(1.03,.95,z),.08,.09);}
    }
    k.solid(p,blue,[at(.02,.42,mid-1.52),at(1,.42,mid-1.52),at(1,-.95,mid-1.52),at(.16,-.70,mid-1.52)],[at(.02,.42,mid-1.47),at(1,.42,mid-1.47),at(1,-.95,mid-1.47),at(.16,-.70,mid-1.47)]);
    k.escalator={at,z:mid-1.535,roll:Math.atan2(b.y-a.y,b.x-a.x)};
    for(const z of[w.z0,w.z1])rail(p,v(-w.x0,Y(7),z),v(-w.x1,Y(7),z));rail(p,v(-w.x1,Y(7),w.z0),v(-w.x1,Y(7),w.z1));
  }
  function seat(x,y,z,yaw){
    const c=Math.cos(yaw),q=(dx,h,dz,w,t,d)=>box(p,m.iron,x+dx,y+h,z+c*dz,w,t,d);
    for(const d of[-.15,0,.15])q(0,.44,d,1.25,.03,.11);for(const h of[.62,.76,.88])q(0,h,-.24,1.25,.05,.03);
    for(const u of[-.58,.58]){q(u,.22,.17,.05,.44,.05);q(u,.45,-.22,.05,.9,.05);q(u,.66,.0,.05,.04,.44);}
  }
  // Ringed mosaic floor in the hall of the west wing (2014): pale stone, ochre rings and spokes, two long hands.
  const floor=new T.MeshStandardMaterial({color:"#c2cbbd",roughness:.5});
  mat.shade(floor,"rings",`
    vec2 p=hkPos.xz-vec2(${S.px.toFixed(2)},-48.3);float r=length(p),a=atan(p.y,p.x),fl=max(length(fwidth(p))*.7,1e-4);
    #define RING(R,W) (1.-smoothstep(W*.5,W*.5+fl,abs(r-R)))
    float o=max(max(RING(.75,.10),RING(2.5,.15)),max(RING(3.5,.07),RING(3.95,.17)));
    float sp=abs(fract(a/.5236+.5)-.5)*.5236*r;o=max(o,(1.-smoothstep(.035,.035+fl,sp))*step(.8,r)*step(r,3.9)*step(2.5,r));
    float q4=abs(fract(a/1.5708+.5)-.5)*1.5708*r;o=max(o,(1.-smoothstep(.04,.04+fl,q4))*step(.8,r)*step(r,3.95));
    // Diamonds on the axes.
    float dm=q4+abs(r-3.0)*.42;o=max(o,1.-smoothstep(.17,.17+fl,dm));
    // Clock hands inside the middle ring.
    vec2 h1=normalize(vec2(.94,.34)),h2=normalize(vec2(-.97,.22));
    float l1=dot(p,h1),l2=dot(p,h2);float k1=abs(p.x*h1.y-p.y*h1.x)-.15*(1.-l1/2.25),k2=abs(p.x*h2.y-p.y*h2.x)-.17*(1.-l2/1.75);
    o=max(o,(1.-smoothstep(0.,fl,k1))*step(0.,l1)*step(l1,2.25));o=max(o,(1.-smoothstep(0.,fl,k2))*step(0.,l2)*step(l2,1.75));
    vec2 s=p-vec2(5.1,2.9);float r2=length(s);o=max(o,max(1.-smoothstep(.05,.05+fl,abs(r2-1.55)),1.-smoothstep(.03,.03+fl,abs(r2-.5))));
    // Small stones: pale green and white set in arcs.
    vec2 cell=r<4.05?vec2(a*max(floor(r/.045),1.)*1.1,r/.045):p/.045;float h=hsHash(floor(cell)),gone=smoothstep(.02,.07,fl);
    // The pale green field ends in steps against white tiles.
    vec2 sq=p/.45;bool white=length((floor(sq)+.5)*.45)>5.6&&length(p-vec2(5.1,2.9))>1.95;
    vec3 stone=mix(vec3(.76,.90,.84),vec3(1.06,1.07,1.02),mix(h,.5,gone));stone*=.95+.1*hsValue(p*1.1);
    if(white){vec2 e=(.5-abs(fract(p/.15)-.5))*.15;stone=vec3(1.10,1.05,1.0)*(1.-.35*(1.-smoothstep(.004,.004+fl,min(e.x,e.y)))*min(1.,.008/fl+.1));o=0.;}
    outgoingLight*=mix(stone,vec3(1.06,.74,.42)*(.9+.2*mix(h,.5,gone)),o);
    // Polished: each spot lamp under the beams draws a long streak on the stone, broken by the joints.
    vec3 rr=reflect(hsRay(),n);float shine=0.;
    for(int i=0;i<4;i++){float ii=float(i)*2.-3.;vec3 l=vec3(${S.px.toFixed(2)}+ii*1.79,11.55,-41.6)-hkPos;vec3 ld=normalize(l);vec2 e=vec2(dot(ld.xz-rr.xz,normalize(vec2(-rr.z,rr.x)+1e-4)),ld.y-rr.y);shine+=exp(-e.x*e.x*900.-e.y*e.y*26.)*(.55+.45*hsHash(floor(cell)));}
    shineOut=shine;`,{decl:"float shineOut=0.;",end:k.mat.END+"outgoingLight+=vec3(1.,.86,.62)*shineOut*.22;"});
  const mosaic=new T.Mesh(new T.PlaneGeometry(20,14.6).rotateX(-PI/2),floor);mosaic.position.set(S.px,Y(7)+.022,-48.2);p.add(mosaic);
  return{tick};
};
