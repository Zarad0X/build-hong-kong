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
  // Every shop has a room of its own. Only the restaurant is plain to see in the photographs (March 2026); what the
  // others hold is not legible there, so they are quiet, unlettered interiors.
  const front=n=>{
    const paint=on=>hk.canvas(1024,440,(c,w,h)=>{
      const r=hk.rng(40+n),B=(q,x,y,a,b)=>{c.fillStyle=q;c.fillRect(x,y,a,b);},O=(q,x,y,a,b=a)=>{c.fillStyle=q;c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill();},P=(q,...z)=>{c.fillStyle=q;c.beginPath();z.forEach(([x,y],i)=>c[i?"lineTo":"moveTo"](x,y));c.fill();};
      // ceiling, side walls, back wall, floor
      const room=(ceil,side,back,floor,x0=190,x1=834,y0=112,y1=306)=>{B(side,0,0,w,h);P(ceil,[0,0],[w,0],[x1,y0],[x0,y0]);P(floor,[0,h],[w,h],[x1,y1],[x0,y1]);B(back,x0,y0,x1-x0,y1-y0);};
      const glow=(x,y,a,q)=>{const g=c.createRadialGradient(x,y,0,x,y,a);g.addColorStop(0,q);g.addColorStop(1,"rgba(255,190,110,0)");c.fillStyle=g;c.fillRect(x-a,y-a,2*a,2*a);};
      let dim=.5;
      if(n===0){
        // Restaurant: dark timber, pendant lamps over tables laid for guests, a bar at the back.
        room("#1c1714","#33251c","#46301f","#3a2c22");dim=.12;
        B("#5a3b24",190,232,644,74);B("#22170f",190,226,644,8);for(let i=0;i<19;i++){const x=212+i*33;B(["#7a5a2c","#3f5a3c","#8c6a3a"][i%3],x,186,7,30);B("#9a7a48",x+2,176,3,10);}B("#2a1c13",190,216,644,5);
        for(const[x,y,z]of[[118,352,1.5],[318,330,1.05],[500,356,1.4],[688,330,1.05],[900,352,1.5]]){
          for(const s of[-1,1]){B("#1d1410",x+s*62*z-11*z,y-52*z,22*z,56*z);B("#7a2a22",x+s*62*z-14*z,y-6*z,28*z,9*z);}
          B("#8a5c34",x-46*z,y-8*z,92*z,8*z);B("#1d1410",x-3*z,y,6*z,52*z);O("#efe9da",x-20*z,y-10*z,11*z,3*z);O("#efe9da",x+20*z,y-10*z,11*z,3*z);B("#d8b45a",x-2*z,y-20*z,4*z,11*z);
        }
        for(const[x,y]of[[120,96],[318,88],[500,100],[688,88],[900,96]]){B("#0c0a08",x-1,0,2,y);P("#b8842e",[x-7,y],[x+7,y],[x+21,y+20],[x-21,y+20]);O("#fff0c4",x,y+21,16,5);glow(x,y+24,on?125:78,on?"rgba(255,196,110,.62)":"rgba(255,186,100,.40)");}
      }else if(n===1){
        // White room with framed pictures under small spots, one low bench.
        room("#d8d6cf","#c4c2ba","#dedcd3","#8b8478");dim=.34;
        for(const[x,y,a,b,q]of[[236,150,92,104,"#6f8791"],[356,140,120,84,"#b08e62"],[506,152,76,100,"#4b5a54"],[610,138,150,92,"#93a08e"],[782,156,34,80,"#8a5b48"],[62,120,74,150,"#7a7f8c"],[892,120,74,150,"#a58f6c"]]){B("#2c2a27",x-5,y-5,a+10,b+10);B("#efede6",x,y,a,b);const g=c.createLinearGradient(x,y,x+a,y+b);g.addColorStop(0,q);g.addColorStop(1,"#d9d2c2");c.fillStyle=g;c.fillRect(x+a*.14,y+b*.14,a*.72,b*.72);}
        for(let i=0;i<8;i++){const x=110+i*115;B("#6d6c68",x-4,40+(i%2)*26,8,12);glow(x,84+(i%2)*26,42,"rgba(255,246,220,.5)");}
        P("#6b5a45",[400,344],[660,344],[680,366],[380,366]);B("#4c4032",396,366,10,34);B("#4c4032",654,366,10,34);
      }else if(n===2){
        // Low timber counters with jars and baskets, plants hanging above.
        room("#c9bfa8","#8f7a58","#b59d74","#7b6a50");dim=.40;
        for(const[x,y,a]of[[205,262,280],[545,262,275]]){B("#8d6a40",x,y,a,48);B("#6a4d2d",x,y-5,a,6);for(let i=0;i<9;i++){const u=x+16+i*30;i%3===2?(B("#a67c48",u-13,y-18,26,14),O("#7f9a4e",u,y-20,12,6)):(O("#e8e2d0",u,y-14,9,11),B("#7d5c38",u-7,y-28,14,5));}}
        for(const[x,y,z]of[[130,340,1],[900,340,1]]){B("#8d6a40",x-86,y,172,66);for(let i=0;i<4;i++){const u=x-62+i*41;B("#b58b54",u-17,y-16,34,18);O(["#c98f3a","#7c9850","#b5533a","#d9c27a"][i],u,y-17,15,9);}}
        for(let i=0;i<9;i++){const x=90+i*106,y=66+(i%3)*16;B("#4a3c2a",x-1,0,2,y);for(let j=0;j<16;j++)O(j%2?"#55763c":"#6f8f4c",x+(r()-.5)*44,y+r()*34,7,4);}
      }else if(n===3){
        // Sandwich bar: long glass counter, white tiles, blank lit panels above.
        room("#cfd3cf","#b9beb9","#dfe2dc","#77776f");dim=.36;
        c.fillStyle="#b7bcb6";for(let y=118;y<300;y+=13)c.fillRect(190,y,644,1.5);for(let x=190;x<834;x+=26)c.fillRect(x,112,1.5,190);
        for(let i=0;i<4;i++){B("#2f3a36",236+i*142,126,128,50);B("#f4edcf",241+i*142,131,118,40);for(let j=0;j<3;j++)O(["#c98f3a","#9a4a2e","#7c9850"][(i+j)%3],264+i*142+j*34,151,13,7);}
        B("#e9ebe6",150,300,560,92);B("#4f7f56",150,336,560,16);P("rgba(190,214,210,.75)",[150,300],[170,250],[690,250],[710,300]);for(let i=0;i<12;i++)B(["#7c9850","#b5402e","#e0c25a","#d8d2c0"][i%4],180+i*43,280,34,14);
        for(const x of[800,880,960]){O("#4b5a54",x,342,24,7);B("#6d7470",x-3,346,6,60);}
      }else if(n===4){
        // Clothes on two rails, a mirror and a round stand.
        room("#9d978c","#6f6a62","#8e8778","#5b5248");dim=.36;
        for(const[x,y,a,z]of[[70,176,300,1.35],[640,176,320,1.35],[380,160,250,.9]]){B("#c5c4be",x,y,a,4);for(let u=x+8;u<x+a-20;u+=19*z+r()*7){const q=["#3f5266","#8b5b4a","#b9b2a0","#5e6b54","#a0843f","#2f3236","#c9c4ba"][Math.floor(r()*7)],l=(84+r()*34)*z;P(q,[u,y+6],[u+15*z,y+6],[u+19*z,y+18],[u+17*z,y+l],[u-2*z,y+l],[u-4*z,y+18]);}}
        B("#4c4032",474,250,76,150);B("#aab5b4",481,257,62,136);
      }else{
        // Shut for the day: a slatted roller door, half in shade.
        B("#7d827e",0,0,w,h);for(let y=0;y<h;y+=13){B("#949a95",0,y,w,7);B("#5c615e",0,y+10,w,3);}dim=.22;
      }
      if(n<5)c.fillStyle="rgba(16,22,21,"+(on?dim*.15:dim)+")",c.fillRect(0,0,w,h);
      // Glass: posters without words (dishes on the restaurant's), clear strips in one doorway.
      if(n===0)for(const[x,y]of[[30,196],[884,190],[806,206]]){B("#8d2b22",x,y,104,150);for(let i=0;i<4;i++){const u=x+28+(i%2)*48,z=y+34+(i>>1)*54;O("#f3ead6",u,z,20,18);O(["#b5672c","#7f9a4e","#c23f2a","#d9a441"][i],u,z,13,11);}B("#f0d79a",x+12,y+126,80,8);}
      else if(n<5)for(const[x,a,b,q]of[[34,84,118,"#d9d6ca"],[846,96,130,["","#c9d2cd","#dcc59a","#c6d6c4","#d3cfc6"][n]]].slice(n%2)){B(q,x,186,a,b);B("rgba(70,78,74,.5)",x+10,198,a-20,b*.55);}
      if(n===3){c.fillStyle="rgba(214,226,222,.2)";for(let x=430;x<580;x+=18)c.fillRect(x,64,13,h-70);}
      B("#21423c",0,0,w,16);B("#21423c",0,h-30,w,30);B("#21423c",0,58,w,12);for(const x of n===5?[0,w-18]:[0,204,414,586,794,w-18])B("#21423c",x,0,18,h);for(const x of n===5?[3]:[3,207,417,589,797])B("#335a52",x,0,4,h);if(n<5)B("#c9cbc6",566,190,6,90);
    });
    const q=new T.MeshStandardMaterial({map:paint(false),roughness:.25,emissive:"#fff",emissiveMap:paint(true),emissiveIntensity:n?.10:.16});k.lit.push([q,n===5?.05:.85,n?.10:.16]);return q;
  },shops=[0,1,2,3,4,5].map(front),order={"1,-1":[0,1,2],"1,1":[3,4,5],"-1,-1":[4,2,1],"-1,1":[5,1,3]};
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
      [[18.62,24.05],[25.15,30.05],[31.15,36.48]].forEach(([a,b],i)=>{const o=new T.Mesh(k.panel,shops[order[s+","+g][i]]);o.scale.set(b-a,2.28,1);o.position.set(U((a+b)/2),Y(8.15),ze+g*3.70);if(g>0)o.rotation.y=PI;p.add(o);});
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
  // A menu on an easel and a few cartons at the restaurant's door (March 2026).
  {
    const fy=Y(7),z=-42.35;for(const e of[-.24,.24]){beam(p,m.timber,v(22.9+e,fy,z+.24),v(22.9+e*.7,fy+1.35,z),.035,.03);}beam(p,m.timber,v(22.9,fy,z-.25),v(22.9,fy+1.2,z),.03,.03);box(p,m.charcoal,22.9,fy+.92,z+.05,.56,.74,.03);box(p,m.slab,22.9,fy+.92,z+.07,.46,.62,.02);
    for(const[x,y,w]of[[19.1,.19,.52],[19.15,.55,.46],[19.75,.17,.44]])box(p,m.timber,x,fy+y,z-.05,w,.34,.38);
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
