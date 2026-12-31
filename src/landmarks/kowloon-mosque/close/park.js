// Kowloon Mosque, close range: ground at the two sides and the back. North: retaining wall, painted park steps with
// clipped hedges, white gate frame. West: park level behind a granite wall. South: brick beds, turquoise steps, stairs.
window.kowloonMosquePark=L=>{
  const {kit,m,pi,quad,shade,std}=L,{T,hk,emit,box,tube,beam,ground}=kit,PARK=7.2;
  // ---- Front lawns behind the fence, falling a little to the street.
  for(const[a,b]of[[-19.6,-8.75],[8.55,18.95]])quad(ground,m.cover,[a,.62,L.FENCE],[b,.62,L.FENCE],[b,1.25,18.14],[a,1.25,18.14]);
  // Beside the curved walls of the steps.
  for(const s of[-1,1]){const n=8,f=z=>{const t=Math.min(1,Math.max(0,(z-18.32)/4.4)),e=t*t*(3-2*t);return s<0?-8.78+3.3*e:8.58-2.9*e;};for(let i=0;i<n;i++){const z0=18.14+i*.6325,z1=z0+.6325,y0=1.25-.63*i/n,y1=1.25-.63*(i+1)/n,x=s<0?-8.76:8.56;quad(ground,m.cover,...(s<0?[[x,y1,z1],[f(z1),y1,z1],[f(z0),y0,z0],[x,y0,z0]]:[[f(z1),y1,z1],[x,y1,z1],[x,y0,z0],[f(z0),y0,z0]]));}}

  // Paving between the foot of the steps and the gate, with the lawns held back beside it.
  const court=std(0x8b8a86,.95);shade(court,"court",L.HOLD+`vec2 q=hkPos.xz,s=vec2(1.55,1.9),g=q/s,r=min(fract(g),1.-fract(g))*s;float fw=kmFine(q);outgoingLight*=(.46+.10*hsHash(floor(g)))*(.86+.28*hsValue(q*.7))*(1.-.10*step(.5,fract(q.y*34.))*(1.-smoothstep(.003,.014,fw)));outgoingLight*=1.-.45*(1.-smoothstep(.004,.010+fw,min(r.x,r.y)))*min(1.,.014/fw);if(kmNight>.5)outgoingLight+=diffuseColor.rgb*kmLamps(hkPos,vec3(0.,1.,0.))*.4;`);
  quad(ground,court,[-5.6,.02,L.FENCE+.3],[6.4,.02,L.FENCE+.3],[6.4,.02,18.3],[-5.6,.02,18.3]);
  for(const[x0,x1]of[[-8.76,-5.5],[5.7,8.56]]){quad(ground,m.cover,[x0,.62,L.FENCE],[x1,.62,L.FENCE],[x1,.62,22.6],[x0,.62,22.6]);box(ground,m.white,x0<0?x1:x0,.30,(22.8+L.FENCE)/2,.16,.70,L.FENCE-22.8);}

  // ---- North: white retaining wall. From the street it climbs in one slope until it hides the whole entrance, then runs level.
  const wall=(pts,x0,x1,mt=m.render)=>{for(let i=1;i<pts.length;i++){const[z0,h0]=pts[i-1],[z1,h1]=pts[i];
    quad(ground,mt,[x1,-.05,z1],[x1,-.05,z0],[x1,h0,z0],[x1,h1,z1]);quad(ground,mt,[x0,-.05,z0],[x0,-.05,z1],[x0,h1,z1],[x0,h0,z0]);quad(ground,mt,[x0,h1,z1],[x1,h1,z1],[x1,h0,z0],[x0,h0,z0]);}
    const[z,h]=pts[pts.length-1];quad(ground,mt,[x0,-.05,z],[x1,-.05,z],[x1,h,z],[x0,h,z]);};
  wall(L.WALL,19.0,19.4);
  // Service way between the wall and the building, and the thin railing on top of the wall.
  quad(ground,m.step,[17.3,L.Y.floor,17.2],[19.0,L.Y.floor,17.2],[19.0,L.Y.floor,-17.9],[17.3,L.Y.floor,-17.9]);quad(ground,m.wall,[17.3,-.05,17.25],[19.0,-.05,17.25],[19.0,L.Y.floor,17.25],[17.3,L.Y.floor,17.25]);
  const top=z=>{const w=L.WALL;for(let i=1;i<w.length;i++)if(z<=w[i][0]){const[a,b]=w[i-1],[c,d]=w[i];return b+(d-b)*Math.max(0,z-a)/(c-a);}return w.at(-1)[1];},END=13.4;
  for(let z=-17.4;z<END;z+=2.2){const a=z,b=Math.min(END,z+2.2);for(const h of[.08,1.05])beam(ground,m.tubeWhite,[19.2,top(a)+h,a],[19.2,top(b)+h,b],.04);beam(ground,m.tubeWhite,[19.2,top(a),a],[19.2,top(a)+1.08,a],.05);for(let i=1;i<14;i++){const q=a+(b-a)*i/14;beam(ground,m.tubeWhite,[19.2,top(q)+.08,q],[19.2,top(q)+1.05,q],.016);if(i%2)emit(ground,m.tubeWhite,L.link??=new T.TorusGeometry(1,.10,5,14).rotateY(pi/2),19.2,top(q)+.62,q,.07,.17,.075);}}
  beam(ground,m.tubeWhite,[19.2,top(END),END],[19.2,top(END)+1.08,END],.05);

  // ---- Park steps: three flights, stone treads with yellow edges near the bottom; a lotus pond is painted on the risers.
  const X0=21.25,X1=30.2,FL=[[19.0,0,17,.30],[12.9,2.6,15,.30],[7.2,4.96,14,.33]],MURAL=(()=>{
    // Drawn anew after the photograph of November 2015, set out with those of 2022 and 2026: trees and grass above, a stone bridge of
    // three arches, green water with lily pads, paler and bluer towards the front, a pair of swans on the third step, a pale path at the left.
    return hk.canvas(1024,1024,(c,W,Q)=>{const r=hk.rng(2015),blob=(x,y,a,b,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill();};
      c.fillStyle="#3d6132";c.fillRect(0,0,W,Q);for(let i=0;i<520;i++){const y=r()*560;blob(r()*W,y,16+r()*40,10+r()*24,y<330?["#6d9238","#86a744","#4c7a34","#5b8638","#3c6b32"][i%5]:["#33592a","#4c7a34","#27491f","#3c6b32","#5b8638"][i%5]);}
      const g=c.createLinearGradient(0,540,0,985);g.addColorStop(0,"#3f7d70");g.addColorStop(.22,"#5f9a90");g.addColorStop(.42,"#a9b9b4");g.addColorStop(.66,"#b4bfca");g.addColorStop(.82,"#7f98bd");g.addColorStop(1,"#566f9c");c.fillStyle=g;c.beginPath();c.moveTo(400,535);c.bezierCurveTo(330,590,240,640,215,760);c.bezierCurveTo(200,880,235,960,290,985);c.lineTo(800,985);c.bezierCurveTo(930,900,985,760,930,640);c.bezierCurveTo(890,570,800,545,710,535);c.fill();
      // Reflections of the trees, dark and broken; light streaks nearer the front.
      for(let i=0;i<46;i++)blob(260+r()*600,560+Math.pow(r(),1.6)*170,30+r()*60,4+r()*9,["rgba(39,73,48,.55)","rgba(28,52,44,.45)","rgba(120,170,160,.4)"][i%3]);
      for(let i=0;i<110;i++){c.fillStyle=`rgba(232,238,240,${.08+r()*.18})`;c.fillRect(240+r()*620,680+r()*290,20+r()*110,3+r()*5);}
      // Bridge: humped, wide joints of pale stone, posts along the parapet, three arches with the water dark in them.
      const X=t=>392+t*328,top=t=>505-Math.sin(pi*t)*150;c.fillStyle="#8f918d";c.beginPath();c.moveTo(X(-.05),548);for(let i=0;i<=24;i++)c.lineTo(X(i/24),top(i/24)+14);c.lineTo(X(1.05),548);c.fill();
      for(let i=0;i<150;i++){const t=r(),y=top(t)+20+r()*(520-top(t));c.fillStyle=["#a6a8a3","#7c7f7b","#989a95","#6c6f6c"][i%4];c.globalAlpha=.75;c.fillRect(X(t),y,16+r()*14,8);}c.globalAlpha=1;
      for(const[w,f,o]of[[10,"#5d605e",14],[7,"#b7b9b3",6]]){c.strokeStyle=f;c.lineWidth=w;c.beginPath();for(let i=0;i<=24;i++)c[i?"lineTo":"moveTo"](X(i/24),top(i/24)+o);c.stroke();}
      for(let i=0;i<=12;i++){const t=i/12;c.fillStyle=i%2?"#a9aba5":"#c2c3bd";c.fillRect(X(t)-7,top(t)-24,14,34);c.fillStyle="#4f5250";c.fillRect(X(t)+7,top(t)-10,3,18);}
      for(const[x,w,h]of[[456,42,78],[560,48,92],[656,36,72]]){c.fillStyle="#b3b5af";c.beginPath();c.ellipse(x,546,w+9,h+10,0,pi,0);c.fill();c.fillStyle="#18211f";c.beginPath();c.ellipse(x,548,w,h,0,pi,0);c.fill();}
      blob(556,556,185,12,"rgba(24,40,36,.75)");
      for(const[x,y,a]of[[396,640,36],[330,672,50],[506,692,52],[572,748,64],[640,824,78],[500,888,96],[757,874,104]]){blob(x,y+a*.10,a,a*.42,"#1e3a19");blob(x,y,a,a*.40,"#447a2d");blob(x-a*.06,y-a*.03,a*.84,a*.30,"#5d9638");c.strokeStyle="rgba(30,60,25,.5)";c.lineWidth=2;for(let i=0;i<7;i++){c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(i*.9)*a*.8,y+Math.sin(i*.9)*a*.3);c.stroke();}}
      const swan=(x,y,k,d)=>{c.fillStyle="#dfe2e0";c.beginPath();c.ellipse(x,y,44*k,17*k,0,0,7);c.fill();c.beginPath();c.moveTo(x-d*20*k,y-8*k);c.lineTo(x-d*62*k,y-20*k);c.lineTo(x-d*40*k,y+8*k);c.fill();c.strokeStyle="#dfe2e0";c.lineWidth=8*k;c.lineCap="round";c.beginPath();c.moveTo(x+d*34*k,y-6*k);c.bezierCurveTo(x+d*66*k,y-26*k,x+d*26*k,y-44*k,x+d*46*k,y-60*k);c.stroke();c.fillStyle="#b0562a";c.beginPath();c.moveTo(x+d*50*k,y-63*k);c.lineTo(x+d*66*k,y-56*k);c.lineTo(x+d*50*k,y-54*k);c.fill();c.strokeStyle="rgba(110,125,140,.6)";c.lineWidth=2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(x-d*(6+i*10)*k,y-10*k);c.lineTo(x-d*(18+i*10)*k,y+9*k);c.stroke();}};
      swan(608,962,.92,1);swan(702,962,.92,-1);swan(601,652,.50,-1);swan(524,598,.32,1);swan(330,820,.55,1);swan(300,872,.5,1);
      for(let i=0;i<1000;i++){const x=r()*W,side=x<250||x>880,y=side?600+r()*420:985+r()*39;c.strokeStyle=["#3f6b2c","#567f34","#2f5526"][i%3];c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x+(r()-.5)*14,y-18-r()*20);c.stroke();if(i%11===0)blob(x,y-14,4,4,"#cfae3c");}
      // The pale path that climbs at the left.
      c.strokeStyle="#9a9a92";c.lineCap="butt";for(const[w,x0,y0,x1,y1]of[[92,112,1030,150,900],[74,150,905,176,800],[56,176,805,215,715],[38,215,720,262,655],[22,262,660,318,610]]){c.lineWidth=w;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();}});})();
  const paintM=std(0xffffff,.9);paintM.map=MURAL;MURAL.anisotropy=8;
  // Faded by 2026: thin paint, stone and moss coming through, footmarks on the edges.
  shade(paintM,"mural",`vec3 n=kmN;vec2 q=vec2(hkPos.x,hkPos.y*3.+hkPos.z);float a=hsValue(q*vec2(1.7,2.1)),b=hsValue(q*vec2(9.,6.)),w=smoothstep(.40,.78,a*.55+b*.5);
    float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);float low=1.-smoothstep(1.2,2.8,hkPos.y),bare=low*smoothstep(27.2,28.6,hkPos.x+.8*a);
    vec3 p0=diffuseColor.rgb,g0=vec3(dot(p0,vec3(.3,.55,.15)));p0=mix(g0,p0,.62)*mix(.66,.60,low);
    vec3 c=mix(p0,vec3(.125,.120,.108)*(.7+.5*b),clamp(.05+.36*w+.60*bare,0.,.92));c=mix(c,c*vec3(.60,.72,.45),.5*smoothstep(.45,.75,hsValue(q*vec2(.7,1.1)+11.))*(1.-low*.6));
    c*=1.-.45*smoothstep(.55,.85,hsValue(vec2(hkPos.x*3.1,hkPos.y*4.))*.7+b*.3);c*=1.-.30*smoothstep(.55,.75,hsValue(vec2(hkPos.x*9.,hkPos.y*4.+3.)))*a;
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
  lid(pave,19.4,31.45,-14.5,2.0,PARK);lid(m.soil,19.4,31.45,-24.6,-14.5,PARK+.02);lid(m.soil,-16,19.4,-24.6,-18.6,PARK+.02);lid(pave,-16,19.4,-18.6,-17.9,PARK);
  // South-west of the building the ground lies five metres lower (Lands Department spot heights 10.0 and 9.8 mPD): a way
  // leads from the white gate past the service blocks.
  const LOW=L.LOW;quad(ground,m.soil,[-23.5,LOW,-17.9],[-16,PARK+.02,-17.9],[-16,PARK+.02,-24.6],[-23.5,LOW,-24.6]);lid(pave,-32.3,-23.4,-24.6,-17.9,LOW);lid(pave,-32.3,-22.9,-17.9,10.0,LOW);lid(pave,-41,-32.3,-1.6,10.0,LOW);
  const gw=(a,b,y1=PARK+.35)=>{const w=Math.hypot(b[0]-a[0],b[1]-a[1]),r=Math.atan2(a[1]-b[1],b[0]-a[0]);box(ground,granite,(a[0]+b[0])/2,y1/2,(a[1]+b[1])/2,w,y1,.42,r);box(ground,m.planter,(a[0]+b[0])/2,y1+.05,(a[1]+b[1])/2,w+.06,.10,.52,r);};
  // ---- The raised ground ends in a planted bank that runs out on the map: no wall, no drop. The real park goes on here.
  {const B=L.BANK,WD=i=>B[i][3]??6.5,n2=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return[-(q[1]-p[1])/l,(q[0]-p[0])/l];},nor=i=>{const u=i?n2(B[i-1],B[i]):n2(B[0],B[1]),v=i<B.length-1?n2(B[i],B[i+1]):u,k=1/Math.max(.5,1+u[0]*v[0]+u[1]*v[1]);return[(u[0]+v[0])*k,(u[1]+v[1])*k];};
    const at2=L.bankAt=(i,t,o)=>{const a=B[i],b=B[i+1],na=nor(i),nb=nor(i+1),w=(WD(i)+(WD(i+1)-WD(i))*t)*o,h=a[2]+(b[2]-a[2])*t,x=a[0]+(b[0]-a[0])*t+(na[0]+(nb[0]-na[0])*t)*w,z=a[1]+(b[1]-a[1])*t+(na[1]+(nb[1]-na[1])*t)*w,f=1-o;
      return[x,Math.max(-.02,h*(f*f*(3-2*f))+.16*Math.sin(x*1.3+z*.9)*Math.sin(z*1.1)*o*f*4),z];};
    const bank=L.bankMat=std(0x4a3d2e,.98,0,{transparent:true,depthWrite:true});
    shade(bank,"bank",`vec2 q=hkPos.xz;float g=hsValue(q*1.7)*.6+hsValue(q*6.)*.4;outgoingLight*=.55+.5*g;outgoingLight=mix(outgoingLight,outgoingLight*vec3(.62,1.05,.42),smoothstep(.34,.56,g)*.95);outgoingLight*=.85+.3*hsHash(floor(q*45.));diffuseColor.a=smoothstep(.02,.9,hkPos.y);`);
    L.bankLength=B.slice(1).map((b,i)=>Math.hypot(b[0]-B[i][0],b[1]-B[i][1]));
    for(let i=0;i<B.length-1;i++){const n=Math.max(1,Math.ceil(L.bankLength[i]/1.6)),m1=7;for(let j=0;j<n;j++)for(let k=0;k<m1;k++)quad(ground,bank,at2(i,j/n,k/m1),at2(i,j/n,(k+1)/m1),at2(i,(j+1)/n,(k+1)/m1),at2(i,(j+1)/n,k/m1));}}
  // Inner wall of the light well behind the building.
  gw([-16,-17.9],[19.2,-17.9],PARK+.12);gw([-19.6,-17.9],[-16,-17.9],5.4);gw([-23.1,-17.9],[-19.6,-17.9],3.2);gw([-22.9,-17.9],[-22.9,-3.0],3.2);
  // Railing on that wall.
  for(let x=-15.8;x<18.8;x+=2.2){for(const h of[.2,1.1])box(ground,m.iron,x+1.1,PARK+h+.1,-17.9,2.2,.04,.04);box(ground,m.iron,x,PARK+.6,-17.9,.05,1.1,.05);for(let i=1;i<11;i++)box(ground,m.iron,x+i*.2,PARK+.7,-17.9,.016,.95,.016);}

  // ---- South: yard between the building and the service blocks. What lies before it is in forecourt.js.
  lid(m.step,-22.9,-17.3,-17.9,17.6,L.Y.floor);
  Object.assign(L,{parkPave:pave});
};
