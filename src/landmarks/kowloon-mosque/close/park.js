// Kowloon Mosque, close range: ground at the two sides and the back. North: retaining wall, painted park steps with
// clipped hedges, white gate frame. West: park level behind a granite wall. South: brick beds, turquoise steps, stairs.
window.kowloonMosquePark=L=>{
  const {kit,m,pi,quad,shade,std}=L,{T,hk,emit,box,tube,beam,ground}=kit,PARK=7.2;
  // ---- Front lawns behind the fence, falling a little to the street.
  for(const[a,b]of[[-19.6,-8.75],[8.55,18.95]])quad(ground,m.soil,[a,.62,23.2],[b,.62,23.2],[b,1.25,18.14],[a,1.25,18.14]);
  // Beside the curved walls of the steps.
  for(const s of[-1,1]){const n=8,f=z=>{const t=Math.min(1,Math.max(0,(z-18.32)/4.4)),e=t*t*(3-2*t);return s<0?-8.78+3.3*e:8.58-2.9*e;};for(let i=0;i<n;i++){const z0=18.14+i*.6325,z1=z0+.6325,y0=1.25-.63*i/n,y1=1.25-.63*(i+1)/n,x=s<0?-8.76:8.56;quad(ground,m.soil,...(s<0?[[x,y1,z1],[f(z1),y1,z1],[f(z0),y0,z0],[x,y0,z0]]:[[f(z1),y1,z1],[x,y1,z1],[x,y0,z0],[f(z0),y0,z0]]));}}

  // ---- North: white retaining wall. High beside the building, falling to the street in one slope.
  const wall=(pts,x0,x1)=>{for(let i=1;i<pts.length;i++){const[z0,h0]=pts[i-1],[z1,h1]=pts[i];
    quad(ground,m.wall,[x1,-.05,z1],[x1,-.05,z0],[x1,h0,z0],[x1,h1,z1]);quad(ground,m.wall,[x0,-.05,z0],[x0,-.05,z1],[x0,h1,z1],[x0,h0,z0]);quad(ground,m.wall,[x0,h1,z1],[x1,h1,z1],[x1,h0,z0],[x0,h0,z0]);}
    const[z,h]=pts[pts.length-1];quad(ground,m.wall,[x0,-.05,z],[x1,-.05,z],[x1,h,z],[x0,h,z]);};
  wall([[-17.9,PARK],[1.0,PARK],[9.0,6.1],[15.2,5.7],[21.6,2.3],[23.45,2.1]],19.0,19.4);
  // Service way between the wall and the building, and the thin railing on top of the wall.
  quad(ground,m.step,[17.3,L.Y.floor,17.2],[19.0,L.Y.floor,17.2],[19.0,L.Y.floor,-17.9],[17.3,L.Y.floor,-17.9]);quad(ground,m.wall,[17.3,-.05,17.25],[19.0,-.05,17.25],[19.0,L.Y.floor,17.25],[17.3,L.Y.floor,17.25]);
  const top=z=>z<1?PARK:PARK-(z-1)*.1375;
  for(let z=-17.4;z<9;z+=2.2){const a=z,b=Math.min(9,z+2.2);for(const h of[.08,1.05])beam(ground,m.tubeWhite,[19.2,top(a)+h,a],[19.2,top(b)+h,b],.04);beam(ground,m.tubeWhite,[19.2,top(a),a],[19.2,top(a)+1.08,a],.05);for(let i=1;i<14;i++){const q=a+(b-a)*i/14;beam(ground,m.tubeWhite,[19.2,top(q)+.08,q],[19.2,top(q)+1.05,q],.016);if(i%2)emit(ground,m.tubeWhite,L.link??=new T.TorusGeometry(1,.10,5,14).rotateY(pi/2),19.2,top(q)+.62,q,.07,.17,.075);}}
  beam(ground,m.tubeWhite,[19.2,top(9),9],[19.2,top(9)+1.08,9],.05);

  // ---- Park steps: three flights, stone treads with yellow edges near the bottom; a lotus pond is painted on the risers.
  const X0=21.25,X1=30.2,FL=[[19.0,0,17,.30],[12.9,2.6,15,.30],[7.2,4.96,14,.33]],MURAL=(()=>{
    // Drawn anew after the photograph of November 2015: grass, water with lily pads and swans, a bridge of three arches, trees.
    return hk.canvas(1024,1024,(c,W,Q)=>{const r=hk.rng(2015),blob=(x,y,a,b,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill();};
      c.fillStyle="#49713a";c.fillRect(0,0,W,Q);for(let i=0;i<420;i++)blob(r()*W,r()*430,20+r()*46,14+r()*30,["#4c7a34","#6f9a3a","#2f5a2b","#8aac45","#3c6b32"][i%5]);
      // Water, light in the middle, blue in front.
      const g=c.createLinearGradient(0,420,0,930);g.addColorStop(0,"#4e8f86");g.addColorStop(.3,"#9fb4b4");g.addColorStop(.55,"#b9c3cc");g.addColorStop(1,"#4a6fa6");c.fillStyle=g;c.beginPath();c.moveTo(330,430);c.bezierCurveTo(120,560,170,820,300,935);c.lineTo(830,935);c.bezierCurveTo(960,800,900,560,700,430);c.fill();
      for(let i=0;i<90;i++){c.fillStyle=`rgba(235,240,245,${.10+r()*.2})`;c.fillRect(250+r()*560,520+r()*400,30+r()*120,3+r()*5);}
      // Bridge, wide across the middle of the steps.
      c.save();c.translate(518,476);c.scale(1.62,1.35);c.translate(-518,-470);
      c.fillStyle="#8d9296";c.beginPath();c.moveTo(360,470);c.quadraticCurveTo(515,290,680,470);c.fill();c.strokeStyle="#6a6f73";c.lineWidth=9;c.beginPath();c.moveTo(352,452);c.quadraticCurveTo(515,268,690,452);c.stroke();for(let i=0;i<13;i++){const t=i/12;c.fillStyle="#a9adb0";c.fillRect(356+t*322,440-150*t*(1-t)*4*.62-16,12,24);}
      for(const[x,w,h]of[[430,34,44],[518,46,70],[606,34,44]]){c.fillStyle="#22302f";c.beginPath();c.ellipse(x,472,w,h,0,pi,0);c.fill();}c.restore();
      for(const[x,y,a]of[[560,590,70],[430,560,44],[640,690,92],[400,650,64],[690,770,110],[420,780,96],[560,640,60]]){blob(x,y+7,a,a*.34,"#27481f");blob(x,y,a,a*.33,"#4f8a34");blob(x-a*.1,y-3,a*.8,a*.24,"#6aa53f");}
      const swan=(x,y,k,d)=>{c.fillStyle="#edf0f0";c.beginPath();c.ellipse(x,y,46*k,20*k,0,0,7);c.fill();c.strokeStyle="#edf0f0";c.lineWidth=11*k;c.lineCap="round";c.beginPath();c.moveTo(x+d*34*k,y-6*k);c.bezierCurveTo(x+d*70*k,y-30*k,x+d*28*k,y-52*k,x+d*50*k,y-72*k);c.stroke();c.fillStyle="#c1602c";c.beginPath();c.moveTo(x+d*54*k,y-74*k);c.lineTo(x+d*76*k,y-68*k);c.lineTo(x+d*54*k,y-64*k);c.fill();};
      swan(505,850,1.15,1);swan(640,850,1.15,-1);swan(610,540,.55,1);swan(330,720,.7,1);
      for(let i=0;i<900;i++){const x=r()*W,side=x<250||x>850,y=side?430+r()*590:925+r()*99;c.strokeStyle=["#3f6b2c","#567f34","#2f5526"][i%3];c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x+(r()-.5)*14,y-18-r()*20);c.stroke();if(i%11===0)blob(x,y-14,4,4,"#d9b640");}
      // The wide pale path up the left edge.
      c.strokeStyle="#a5a49b";c.lineWidth=58;c.beginPath();c.moveTo(150,1024);c.bezierCurveTo(110,820,250,640,300,470);c.stroke();});})();
  const paintM=std(0xffffff,.9);paintM.map=MURAL;MURAL.anisotropy=8;
  // Faded by 2026: thin paint, stone and moss coming through, footmarks on the edges.
  shade(paintM,"mural",`vec3 n=kmN;vec2 q=vec2(hkPos.x,hkPos.y*3.+hkPos.z);float a=hsValue(q*vec2(1.7,2.1)),b=hsValue(q*vec2(9.,6.)),w=smoothstep(.40,.78,a*.55+b*.5);
    float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);vec3 c=mix(diffuseColor.rgb*.50,vec3(.110,.106,.094)*(.7+.5*b),.30+.48*w);c=mix(c,c*vec3(.55,.70,.42),.6*smoothstep(.45,.75,hsValue(q*vec2(.7,1.1)+11.)));c*=1.-.45*smoothstep(.55,.85,hsValue(vec2(hkPos.x*3.1,hkPos.y*1.3))*.7+b*.3);
    c*=mix(.62,1.,fract((hkPos.y-(hkPos.y<2.61?0.:hkPos.y<4.97?2.6:4.96))/.1575+.02));outgoingLight=c*light*.88;if(kmNight>.5)outgoingLight+=c*vec3(.55,.50,.36)*(.4+.6*smoothstep(26.,21.,hkPos.x));`);
  const tread=std(0x79746b,.9);shade(tread,"tread",L.HOLD+`vec2 q=hkPos.xz;float fw=kmFine(q),b=hsValue(q*4.);outgoingLight*=.66+.35*hsValue(q*vec2(.9,2.))+.20*(b-.5)+.14*(hsHash(floor(q*150.))-.5)*(1.-smoothstep(.003,.014,fw));
    float moss=smoothstep(.5,.8,hsValue(q*1.3+4.))*smoothstep(2.,6.5,hkPos.y);outgoingLight=mix(outgoingLight,outgoingLight*vec3(.62,.80,.42),moss*.7);if(kmNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.55,.50,.36)*.35*(.3+.7*smoothstep(26.,21.,hkPos.x));`);
  const edge=std(0xb0a98f,.8);shade(edge,"nosing",`outgoingLight*=.7+.4*hsValue(vec2(hkPos.x*6.,hkPos.z*3.));outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.05,.85,.38),step(hkPos.y,2.7)*.8);if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.12;`);
  const uv=(x,y)=>[(x-X0)/(X1-X0),y/PARK],rise=(z,y0,y1)=>quad(ground,paintM,[X0,y0,z],[X1,y0,z],[X1,y1,z],[X0,y1,z],[uv(X0,y0),uv(X1,y0),uv(X1,y1),uv(X0,y1)]),flat=(mt,y,z0,z1,a=X0,b=X1)=>quad(ground,mt,[a,y,z1],[b,y,z1],[b,y,z0],[a,y,z0]);
  const H=[2.6,2.36,2.24];
  FL.forEach(([z,y,n,d],f)=>{const h=H[f]/n;for(let i=0;i<n;i++){const zz=z-i*d,last=i===n-1,back=last?(f<2?FL[f+1][0]:2.0):zz-d;rise(zz,y+i*h,y+(i+1)*h);flat(tread,y+(i+1)*h,back,zz+.02);flat(edge,y+(i+1)*h+.003,zz-.035,zz+.022);}});
  const stepAt=z=>{for(const[i,[z0,y,n,d]]of FL.entries()){if(z>z0)return y;const e=z0-(n-1)*d;if(z>=e)return y+(z0-z)/d*(H[i]/n)+H[i]/n*.5;}return PARK;};
  L.stepAt=stepAt;
  // Side walls down to the ground, planters stepped up against the mosque's wall and along the far side.
  const boxes=L.hedges=[];
  for(const[x0,x1,n]of[[19.4,21.15,8],[30.3,31.4,7]]){const L0=19.6,L1=1.6,w=(L0-L1)/n;for(let i=0;i<n;i++){const z=L0-w*(i+.5),y=stepAt(z)+(x0<20?.95:.55);box(ground,m.planter,(x0+x1)/2,y/2,z,x1-x0,y,w-.02);boxes.push([(x0+x1)/2,y,z,x1-x0-.12,w-.16,i,x0<20]);
      if(x0<20){const e=x1+.012;box(ground,m.steel,e,y-.34,z+.3,.05,.17,.34);box(ground,m.stepLamp,e+.012,y-.34,z+.3,.05,.12,.28);}}}
  // Stainless handrails: at both sides and two double ones in the middle, a piece for every flight.
  const rod=new T.CylinderGeometry(1,1,1,10),up=new T.Vector3(0,1,0),pipe=L.pipe=(g,mt,a,b,r)=>{const p=new T.Vector3(...a),q=new T.Vector3(...b),d=q.clone().sub(p),l=d.length();emit(g,mt,rod,(p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2,r,l,r,new T.Quaternion().setFromUnitVectors(up,d.normalize()));};
  const rail=(x,twin)=>{for(const[z,y,n,d]of FL){const i=FL.findIndex(q=>q[0]===z),h=H[i],z1=z-(n-1)*d,a=[x,y+1.0,z+.25],b=[x,y+h+.95,z1-.1];for(const o of twin?[-.075,.075]:[0])pipe(ground,m.steel,[x+o,a[1],a[2]],[x+o,b[1],b[2]],.027);if(!twin)pipe(ground,m.steel,[x,a[1]-.42,a[2]],[x,b[1]-.42,b[2]],.019);
      for(const t of[0.02,.5,.98]){const zz=a[2]+(b[2]-a[2])*t,yy=a[1]+(b[1]-a[1])*t;for(const o of twin?[-.075,.075]:[0])pipe(ground,m.steel,[x+o,yy-1.04,zz],[x+o,yy,zz],.022);}}};
  rail(21.35,false);rail(23.6,true);rail(26.9,true);rail(30.1,false);
  // Gate frame at the top: white posts of double bars, lattice panels at both ends.
  const Zg=1.3;box(ground,m.white,26.2,PARK+2.95,Zg,8.9,.16,.16);
  for(const x of[21.9,23.9,26.2,28.4,30.4])for(const o of[-.13,.13]){box(ground,m.white,x+o,PARK+1.45,Zg,.08,2.95,.10);if(o>0)for(const y of[.4,1.0,1.6,2.2])box(ground,m.white,x,PARK+y,Zg,.2,.06,.08);}
  for(const[a,b]of[[22.05,23.75],[28.55,30.25]]){for(let i=0;i<=8;i++)box(ground,m.white,a+(b-a)*i/8,PARK+1.45,Zg,.035,2.7,.04);for(let i=0;i<=12;i++)box(ground,m.white,(a+b)/2,PARK+.1+i*.225,Zg,b-a,.035,.04);}
  // Twin lamp by the gate.
  tube(ground,m.iron,20.4,PARK+1.8,-1.4,.06,3.6,.045,12);beam(ground,m.iron,[19.95,PARK+3.5,-1.4],[20.85,PARK+3.5,-1.4],.05);for(const s of[-1,1])L.globe(ground,20.4+s*.42,PARK+3.5,-1.4,.19,.06);

  // ---- Park level: paving beside the building, soil under the trees, granite wall all round.
  const pave=std(0x87837b,.95);shade(pave,"parkpave",`vec2 q=hkPos.xz,g=q/vec2(.45),r=min(fract(g),1.-fract(g))*.45;float fw=kmFine(q);vec3 c=mix(vec3(.17,.16,.145),vec3(.235,.21,.18),hsHash(floor(g)))*(.8+.35*hsValue(q*.6));c*=1.-.4*(1.-smoothstep(.003,.008+fw,min(r.x,r.y)))*min(1.,.012/fw);c=mix(c,c*vec3(.75,.85,.6),smoothstep(.55,.8,hsValue(q*1.1)));float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);outgoingLight=c*light*.85;if(kmNight>.5)outgoingLight+=c*.25;`);
  const granite=std(0x7b7a74,.95);shade(granite,"ashlar",L.HOLD+`vec3 n=kmN;vec2 q=kmFace(hkPos,n),u=q*vec2(2.1,2.9),id=vec2(0.),r=vec2(9.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 k=floor(u)+vec2(float(x),float(y)),j=vec2(hsHash(k),hsHash(k+7.));float d=length(u-k-.15-.7*j);if(d<r.x){r=vec2(d,r.x);id=k;}else r.y=min(r.y,d);}r=vec2((r.y-r.x)*.22);float fw=kmFine(q);outgoingLight*=(.58+.55*hsHash(id+3.))*(.85+.3*hsValue(q*.7));outgoingLight*=1.-.5*(1.-smoothstep(.008,.02+fw,min(r.x,r.y)))*min(1.,.025/fw);outgoingLight=mix(outgoingLight,outgoingLight*vec3(.62,.75,.45),smoothstep(.45,.8,hsValue(vec2(q.x*1.4,q.y*.3)))*.6);if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.06;`);
  const lid=(mt,x0,x1,z0,z1,y)=>quad(ground,mt,[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]);
  lid(pave,19.4,31.45,-14.5,2.0,PARK);lid(m.soil,19.4,31.45,-24.6,-14.5,PARK+.02);lid(m.soil,-34,19.4,-24.6,-18.6,PARK+.02);lid(pave,-34,19.4,-18.6,-17.9,PARK);lid(m.soil,-34,-22.9,-17.9,.4,PARK+.02);
  const gw=(a,b,y1=PARK+.35)=>{const w=Math.hypot(b[0]-a[0],b[1]-a[1]),r=Math.atan2(a[1]-b[1],b[0]-a[0]);box(ground,granite,(a[0]+b[0])/2,y1/2,(a[1]+b[1])/2,w,y1,.42,r);box(ground,m.planter,(a[0]+b[0])/2,y1+.05,(a[1]+b[1])/2,w+.06,.10,.52,r);};
  // ---- The raised ground ends in a planted bank that runs out on the map: no wall, no drop. The real park goes on here.
  {const B=L.BANK,WD=6.5,n2=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return[-(q[1]-p[1])/l,(q[0]-p[0])/l];},nor=i=>{const u=i?n2(B[i-1],B[i]):n2(B[0],B[1]),v=i<B.length-1?n2(B[i],B[i+1]):u,k=1/Math.max(.5,1+u[0]*v[0]+u[1]*v[1]);return[(u[0]+v[0])*k,(u[1]+v[1])*k];};
    const at2=L.bankAt=(i,t,o)=>{const a=B[i],b=B[i+1],na=nor(i),nb=nor(i+1),w=WD*o,h=a[2]+(b[2]-a[2])*t,x=a[0]+(b[0]-a[0])*t+(na[0]+(nb[0]-na[0])*t)*w,z=a[1]+(b[1]-a[1])*t+(na[1]+(nb[1]-na[1])*t)*w,f=1-o;
      return[x,Math.max(-.02,h*(f*f*(3-2*f))+.16*Math.sin(x*1.3+z*.9)*Math.sin(z*1.1)*o*f*4),z];};
    const bank=L.bankMat=std(0x4a3d2e,.98,0,{transparent:true,depthWrite:true});
    shade(bank,"bank",`vec2 q=hkPos.xz;float g=hsValue(q*1.7)*.6+hsValue(q*6.)*.4;outgoingLight*=.55+.5*g;outgoingLight=mix(outgoingLight,outgoingLight*vec3(.62,1.05,.42),smoothstep(.34,.56,g)*.95);outgoingLight*=.85+.3*hsHash(floor(q*45.));diffuseColor.a=smoothstep(.02,.9,hkPos.y);`);
    L.bankLength=B.slice(1).map((b,i)=>Math.hypot(b[0]-B[i][0],b[1]-B[i][1]));
    for(let i=0;i<B.length-1;i++){const n=Math.max(1,Math.ceil(L.bankLength[i]/1.6)),m1=7;for(let j=0;j<n;j++)for(let k=0;k<m1;k++)quad(ground,bank,at2(i,j/n,k/m1),at2(i,j/n,(k+1)/m1),at2(i,(j+1)/n,(k+1)/m1),at2(i,(j+1)/n,k/m1));}}
  // Inner wall of the light well behind the building.
  gw([-22.9,-17.9],[19.2,-17.9],PARK+.12);gw([-22.9,-17.9],[-22.9,-1.2],PARK+.12);gw([-34,-1.2],[-29.2,-1.2],PARK+.12);
  // Railing on that wall.
  for(let x=-22.8;x<18.8;x+=2.2){for(const h of[.2,1.1])box(ground,m.iron,x+1.1,PARK+h+.1,-17.9,2.2,.04,.04);box(ground,m.iron,x,PARK+.6,-17.9,.05,1.1,.05);for(let i=1;i<11;i++)box(ground,m.iron,x+i*.2,PARK+.7,-17.9,.016,.95,.016);}

  // ---- South: yard between the building and the service blocks, planted slope, stairs, brick bed, turquoise steps.
  lid(m.step,-22.9,-17.3,-17.9,9.6,L.Y.floor);lid(m.soil,-22.75,-19.65,9.6,17.6,L.Y.floor);
  box(ground,m.wall,-21.2,1.1,17.6,3.2,2.2,.2);
  // Earth in front of the blocks: two levels held by brick.
  const brick=(x0,x1,z0,z1,h)=>{box(ground,m.brick,(x0+x1)/2,h/2,(z0+z1)/2,x1-x0,h,z1-z0);box(ground,m.soil,(x0+x1)/2,h+.01,(z0+z1)/2,x1-x0-.5,.05,z1-z0-.5);box(ground,m.brick,(x0+x1)/2,h+.03,z1-.13,x1-x0,.08,.27);box(ground,m.brick,x0+.13,h+.03,(z0+z1)/2,.27,.08,z1-z0);};
  brick(-29.0,-26.2,12.5,19.3,2.2);brick(-26.2,-22.75,12.5,16.4,3.0);brick(-24.0,-19.9,19.6,22.6,1.15);
  // Narrow service stairs rising to the side door, with dark railings.
  {const n=14,a=[-25.6,19.8],b=[-21.2,16.3],r=Math.atan2(a[1]-b[1],b[0]-a[0]),w=1.5,nx=Math.sin(r),nz=Math.cos(r);for(let i=0;i<n;i++){const t=(i+.5)/n,h=(i+1)*2.2/n;box(ground,m.step,a[0]+(b[0]-a[0])*t,h/2,a[1]+(b[1]-a[1])*t,Math.hypot(b[0]-a[0],b[1]-a[1])/n+.01,h,w,r);}
    for(const s of[-1,1]){const p=(t,h)=>[a[0]+(b[0]-a[0])*t+nx*s*w/2,h+2.2*t,a[1]+(b[1]-a[1])*t+nz*s*w/2];beam(ground,m.iron,p(0,1.05),p(1,1.05),.05);beam(ground,m.iron,p(0,.18),p(1,.18),.04);for(let i=0;i<=22;i++)beam(ground,m.iron,p(i/22,.1),p(i/22,1.05),i%11?.018:.05);}}
  const teal=std(0x4d8583,.8);shade(teal,"teal",L.HOLD+`vec3 n=kmN;vec2 q=kmFace(hkPos,n);float fw=kmFine(q);if(abs(n.y)<.5){vec2 g=q/vec2(.10,.10),r=min(fract(g),1.-fract(g));outgoingLight*=(.72+.45*hsHash(floor(g)))*(1.-.35*(1.-smoothstep(.05,.10+fw*10.,min(r.x,r.y))));outgoingLight=mix(outgoingLight,vec3(.32,.27,.20)*lum0,.75*smoothstep(.48,.72,hsValue(q*vec2(1.1,3.))));}else outgoingLight=vec3(.30,.27,.22)*lum0*(.8+.3*hsValue(q*3.));if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.10;`);
  for(let i=0;i<13;i++){const h=(i+1)*2.4/13;box(ground,teal,-34.35,h/2,22.4-i*.33,10.7,h,.34);}
  box(ground,m.step,-31.5,1.2,15.3,5.0,2.4,5.8);for(let i=0;i<30;i++)box(ground,m.step,-31.6,1.2+i*.08,12.4-i*.42,4.6,2.4+i*.16,.43);
  box(ground,m.brick,-39.85,1.55,14.9,.34,3.1,7.0);box(ground,m.brick,-39.85,3.13,14.9,.42,.08,7.1);for(let i=0;i<4;i++)box(ground,m.brick,-39.85,(2.9-i*.62)/2,18.95+i*1.1,.34,2.9-i*.62,1.1);
  // Side wall of the upper flight.
  for(const x of[-34.05,-29.15])for(let i=0;i<30;i+=5){const h=2.4+(i+5)*.16+.10;if(x<-30||i<12)box(ground,m.wall,x,h/2,12.4-(i+2)*.42,.26,h,2.12);}
  for(const x of[-39.4,-36.6,-33.9,-31.4,-29.2]){beam(ground,m.steel,[x,1.05,22.7],[x,3.4,18.3],.05);beam(ground,m.steel,[x,.62,22.7],[x,2.97,18.3],.035);for(const t of[0,.5,1])box(ground,m.steel,x,.5+2.35*t,22.7-4.4*t,.05,1.1,.05);}
  // Terrace at the head of the steps, at the height of the gate (May 2026). Beyond it the ground falls away.
  quad(ground,pave,[-39.9,2.4,18.2],[-34,2.4,18.2],[-34,2.4,6.6],[-39.9,2.4,6.6]);quad(ground,L.bankMat,[-39.9,2.4,6.6],[-34,2.4,6.6],[-34,7.2,.4],[-34.02,7.2,.4]);
  // Glass balustrade of the forecourt next door: panes on a plinth of black granite, a short run without plinth towards the steps.
  {const dark=std(0x23272a,.25,.1);shade(dark,"plinth",`vec3 n=kmN,ray=hsRay();vec2 q=kmFace(hkPos,n);float j=abs(fract(q.x/1.5)-.5)*1.5;outgoingLight*=.7+.35*hsHash(floor(q*90.));outgoingLight+=hsStreet(hkPos,reflect(ray,n))*(.05+.45*pow(1.-abs(dot(n,ray)),4.))*(1.-.8*kmNight);outgoingLight*=1.-.6*smoothstep(.742,.746,j);`);
    const Z=25.0,x0=-43.6,x1=-36.8;box(ground,dark,(x0+x1)/2,.36,Z,x1-x0,.72,.34);
    for(let x=x0;x<x1-.1;x+=1.7){box(ground,L.pane,x+.85,1.24,Z,1.64,.98,.02);}for(let x=x0;x<=x1+.01;x+=1.7)box(ground,m.steel,x,1.24,Z+.03,.045,1.06,.05);box(ground,m.steel,(x0+x1)/2,1.77,Z,x1-x0+.05,.045,.06);
    for(const x of[-36.7,-35.1])box(ground,m.steel,x,.58,Z-.9,.05,1.16,.05);box(ground,L.pane,-35.9,.62,Z-.9,1.5,.94,.02);box(ground,m.steel,-35.9,1.16,Z-.9,1.65,.045,.06);}
  // White gate to the park at the head of the steps.
  for(const x of[-39.5,-37.6,-35.7,-33.8,-31.6,-29.4])box(ground,m.white,x,3.5,13.6,.14,2.2,.14);for(const[a,b]of[[-39.4,-37.7],[-37.5,-35.8],[-35.6,-33.9],[-33.7,-31.7],[-31.5,-29.5]]){for(let i=0;i<=10;i++)box(ground,m.white,a+(b-a)*i/10,3.45,13.6,.03,1.9,.03);for(const y of[2.55,3.4,4.35])box(ground,m.white,(a+b)/2,y,13.6,b-a,.05,.05);}
};
