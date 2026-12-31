// Kowloon Mosque, close range: what lies between station exit A1 and the mosque, in metres. s runs north along Nathan Road, d west
// from it, as in studio/districts/tst.views.json. Read off two photographs of 5 May 2026 with solved cameras; the way the steps
// stand askew also agrees with OpenStreetMap: a deck half a metre above the pavement behind black granite and glass, grey steps
// at its north end, a ramp, twelve turquoise risers up to the white gate, brick beds, the service stairs.
window.kowloonMosqueForecourt=L=>{
  const {kit,m,pi,quad,shade,std,plaza,yard,SD}=L,{T,hk,box,beam,tube,emit}=kit,D=.5,N=12,RISE=.143,GO=.32,W=9.6,TOP=D+N*RISE;
  L.frame=L.FRAMES.metres;
  const at=(s,d,y)=>{const[x,z]=SD(s,d);return[x,y,z];},grey=std(0x6f7673,.9);
  shade(grey,"deck",L.HOLD+`vec3 n=kmN;vec2 q=kmFace(hkPos,n),s=vec2(.60,.30),g=q/s;float fw=kmFine(q);g.x+=mod(floor(g.y),2.)*.5;vec2 r=min(fract(g),1.-fract(g))*s;outgoingLight*=(.74+.22*hsHash(floor(g)))*(.84+.30*hsValue(q*.8));outgoingLight*=1.-.45*(1.-smoothstep(.003,.007+fw,min(r.x,r.y)))*min(1.,.012/fw);if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.12;`);
  const tactile=std(0xb39a5c,.9);shade(tactile,"tactile",L.HOLD+`vec2 q=hkPos.xz,g=fract(q/.05)-.5;float near=1.-smoothstep(.004,.016,kmFine(q));outgoingLight*=.80+.25*hsValue(q*3.)+.22*near*(1.-smoothstep(.22,.34,length(g)));if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.1;`);
  const riser=std(0x6b6c69,.9);shade(riser,"greyriser",L.HOLD+`vec2 q=vec2(hkPos.x,hkPos.y);float j=abs(fract(q.x/.15)-.5)*.15,fw=kmFine(q);outgoingLight*=(.8+.35*hsHash(floor(q/vec2(.15,.4))))*(1.-.5*(1.-smoothstep(.003,.007+fw,.075-j))*min(1.,.01/fw));`);
  const pale=std(0xb8ad8c,.8),lip=std(0x93938c,.85);shade(lip,"lip",`outgoingLight*=.74+.30*hsValue(vec2(hkPos.x*6.,hkPos.z*3.));if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.12;`);shade(pale,"yardnosing",`outgoingLight*=.72+.34*hsValue(vec2(hkPos.x*6.,hkPos.z*3.));if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.12;`);
  const tile=std(0x7d8a89,.75);shade(tile,"greytile",L.HOLD+`vec2 q=kmFace(hkPos,kmN),s=vec2(.10,.10),g=q/s,r=min(fract(g),1.-fract(g))*.10;float fw=kmFine(q);outgoingLight*=(.62+.3*hsHash(floor(g)))*(.8+.35*hsValue(q*1.7));outgoingLight*=1.-.35*(1.-smoothstep(.002,.006+fw,min(r.x,r.y)))*min(1.,.01/fw);`);
  // ---- Deck: a flat sheet with its edges; the grey steps and the ramp are let into it.
  const sheet=(mt,y,...p)=>{for(let i=1;i<p.length-1;i++)quad(plaza,mt,at(...p[0],y),at(...p[i],y),at(...p[i+1],y));};
  // On the map exit A1 stands south of s 331.95; seen alone the deck runs on to the edge of the model.
  const S0=L.atlas?331.95:329.7,C=[334.05,18.35],R=[334.25,20.75];
  sheet(grey,D,[S0,18.3],[C[0],18.3],R,[335.1,24.9],[334.2,24.9],[S0,24.9]);sheet(grey,D,[S0,24.9],[334.2,24.9],[334.3,29.1],[S0,29.1]);sheet(grey,D,R,[343.74,19.37],[344.6,23.6],[335.1,24.9]);sheet(grey,D,[343.7,21.4],[345.9,21.4],[345.9,23.2],[344.5,23.6]);
  // Pavement up to the tiled wall and the fence; a hair higher than the street's own, which ends a little short of them.
  sheet(grey,.012,[343.6,13.9],[355.2,13.9],[355.2,16.1],[343.6,16.1]);
  // In `yard`: x along the foot of the turquoise steps, z down towards the street.
  const flat=(mt,u0,u1,v0,v1,y)=>quad(yard,mt,[u0,y,-v0],[u1,y,-v0],[u1,y,-v1],[u0,y,-v1]),face=(mt,u0,u1,v,y0,y1,uv)=>quad(yard,mt,[u0,y0,-v],[u1,y0,-v],[u1,y1,-v],[u0,y1,-v],uv);
  for(let i=0;i<3;i++){const v=-4.4+i*GO,y=(i+1)*D/3;face(riser,-.45,9.5,v,y-D/3,y-.03);face(lip,-.45,9.5,v,y-.03,y);flat(i<2?grey:tactile,i<2?-.45:.35,9.5,v,v+(i<2?GO:.40),y+(i<2?0:.02));}
  flat(tactile,.35,9.5,-4.82,-4.42,.006);flat(tactile,.1,W,-.44,-.02,D+.02);

  // ---- Black granite with glass and a flat steel rail: along the street from the corner of exit A1, then back beside the steps.
  const dark=std(0x23272a,.25,.1);shade(dark,"plinth",`vec3 n=kmN,ray=hsRay();vec2 q=kmFace(hkPos,n);float j=abs(fract(q.x/1.8)-.5)*1.8;outgoingLight*=.7+.35*hsHash(floor(q*90.));outgoingLight+=hsStreet(hkPos,reflect(ray,n))*(.05+.45*pow(1.-abs(dot(n,ray)),4.))*(1.-.8*kmNight);outgoingLight*=1.-.6*smoothstep(.892,.896,j);`);
  const bar=(g,mt,a,b,y,h,w)=>{const r=Math.atan2(a[1]-b[1],b[0]-a[0]);box(g,mt,(a[0]+b[0])/2,y,(a[1]+b[1])/2,Math.hypot(b[0]-a[0],b[1]-a[1]),h,w,r);};
  // Clear glass with a green cast: what is behind it stays visible.
  const sea=std(0x86a79b,.2,0,{transparent:true,depthWrite:false});shade(sea,"seaglass",`vec3 n=kmN,ray=hsRay();float f=.04+.6*pow(1.-abs(dot(n,ray)),4.);outgoingLight=vec3(.20,.31,.27)*.24*(1.-.75*kmNight)+hsStreet(hkPos,reflect(ray,n))*f*(1.-.8*kmNight);diffuseColor.a=clamp(.24+f,0.,.9);outgoingLight/=diffuseColor.a;`);
  const glass=(a,b,foot,n)=>{bar(plaza,dark,a,b,foot/2,foot,.28);bar(plaza,m.steel,a,b,foot+.02,.04,.10);bar(plaza,sea,a,b,(foot+1.84)/2,1.80-foot,.02);bar(plaza,m.steel,a,b,1.88,.075,.095);
    for(let i=0;i<=n;i++){const t=(i+.04*(i?-1:1))/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,r=Math.atan2(a[1]-b[1],b[0]-a[0]);for(const o of[-.03,.03])box(plaza,m.steel,x+Math.sin(r)*o,(foot+1.85)/2,z+Math.cos(r)*o,.05,1.85-foot,.016,r);}};
  glass(SD(S0,18.35),SD(...C),.75,L.atlas?1:2);glass(SD(...C),SD(...R),.62,1);
  if(!L.atlas)bar(plaza,dark,SD(S0+.05,18.4),SD(S0+.05,29.1),D/2-.01,D,.1);

  // ---- Ramp to the pavement between two low tiled walls with four steel rails.
  quad(plaza,grey,at(343.8,16,.01),at(345.9,16,.01),at(345.9,21.4,D),at(343.8,21.4,D));
  for(const s of[343.75,345.92]){const h=d=>.37+(d-16)*.055,p=(d,y)=>at(s,d,h(d)+y),n=6;
    const [x]=SD(s,0),z=d=>39.8-d;for(const k of[-1,1]){const f=[[x+k*.08,0,z(15.95)],[x+k*.08,0,z(22)],[x+k*.08,h(22),z(22)],[x+k*.08,h(15.95),z(15.95)]];quad(plaza,tile,...(k>0?f:f.reverse()));}
    quad(plaza,tile,[x-.08,0,z(15.95)],[x+.08,0,z(15.95)],[x+.08,h(15.95),z(15.95)],[x-.08,h(15.95),z(15.95)]);quad(plaza,m.planter,[x-.08,h(15.95),z(15.95)],[x+.08,h(15.95),z(15.95)],[x+.08,h(22),z(22)],[x-.08,h(22),z(22)]);
    for(const[y,r]of[[.75,.024],[.61,.016],[.30,.016],[.11,.016]])L.pipe(plaza,m.steel,p(16.1,y),p(21.9,y),r);for(let i=0;i<=n;i++){const d=16.1+5.8*i/n;L.pipe(plaza,m.steel,p(d,0),p(d,.75),.02);}}

  // ---- Turquoise steps. Every other riser carries painted hills and the words of the park, much worn.
  const paint=(words,seed)=>L.sheet(2048,40,(c,w,h)=>{const q=hk.rng(seed);for(let i=0;i<w/24;i++)for(let j=0;j<2;j++){const l=words?[74,130,128]:[118,140,126],k=.72+.42*q();c.fillStyle=`rgb(${l.map(t=>t*k|0)})`;c.fillRect(i*24+(j?1:0),j*20,23,19);}
    if(words){for(let i=0;i<26;i++){c.fillStyle=i%2?"#2d6f86aa":"#39744caa";c.beginPath();c.ellipse(90+q()*330,h*(.55+.4*q()),20+q()*40,5+q()*9,0,0,7);c.fill();}
      for(let i=0;i<4;i++){c.fillStyle="#6d6048aa";c.fillRect(700+q()*1200,0,40+q()*90,h);}
      c.fillStyle="#3a3126";c.font='800 34px "Helvetica Neue",Arial,sans-serif';c.textBaseline="middle";for(const x of[620,1130,1640])c.fillText("KOWLOON PARK",x+(seed%3)*70-60,h/2+1,250);}
    for(let i=0;i<60;i++){c.fillStyle=`rgba(70,58,40,${.08+.22*q()})`;c.fillRect(q()*w,0,4+q()*30,h);}},{rough:.8});
  const risers=[paint(true,3),paint(false,4),paint(true,7),paint(false,8)],unit=[[0,0],[1,0],[1,1],[0,1]];
  for(let i=0;i<N;i++){const v=i*GO,y=D+(i+1)*RISE;face(risers[i%4],0,W,v,y-RISE,y-.026,unit);face(pale,0,W,v-.012,y-.028,y);flat(pale,0,W,v-.012,v+.035,y+.002);flat(m.step,0,W,v+.035,v+GO,y);}
  flat(L.parkPave,-.35,9.4,(N-1)*GO+.3,7.2,TOP+.004);

  // ---- Brick on both sides: a narrow pier and a flower bed on the left, on the right a wall that cuts across the upper steps.
  const brick=(g,a,b,y0,y1,w=.23)=>{bar(g,m.brick,a,b,(y0+y1)/2,y1-y0,w);bar(g,m.brick,a,b,y1+.03,.07,w+.05);};
  brick(plaza,SD(334.28,24.62),SD(334.80,24.62),0,2.55);brick(yard,[-.14,-.12],[-.14,-4.7],0,2.58);brick(plaza,SD(334.28,24.62),SD(334.40,29.1),0,2.55,.2);sheet(m.soil,2.42,[334.3,24.62],[334.85,24.62],[335.5,29.1],[334.4,29.1]);quad(plaza,m.wall,at(S0,29.1,0),at(335.5,29.1,0),at(335.5,29.1,2.45),at(S0,29.1,2.45));
  // The notice on the pier: a white sheet in a blue frame, its words too small to read.
  {const x=.5*(334.28+334.80),[a,b]=SD(x,24.46);box(plaza,m.white,a,1.92,b,.34,.50,.012);box(plaza,L.blueplate??=(()=>{const q=std(0x2a4a86,.6);shade(q,"noticeblue",`outgoingLight*=.9;`);return q;})(),a,1.72,b+.008,.34,.10,.012);for(let i=0;i<5;i++)box(plaza,m.galv,a,2.10-i*.06,b+.008,.27,.022,.006);}
  brick(yard,[4.7,-4.82],[W+.1,-2.3],0,3.15);sheet(m.soil,2.98,[340.2,28.55],[344.75,25.4],[345.5,25.6],[345.5,30.7],[342.9,29.9]);brick(plaza,SD(343.0,29.9),SD(345.4,30.7),0,3.02);
  // Concrete side of the lower steps with a fence of dark bars.
  const slope=v=>D+.22+Math.max(0,v)*RISE/GO,fence=(g,a,b,n,h=1)=>{const p=(t,y)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t+y,a[2]+(b[2]-a[2])*t];for(const y of[.10,h])beam(g,m.iron,p(0,y),p(1,y),.04);for(let i=0;i<=n;i++)beam(g,m.iron,p(i/n,0),p(i/n,h),i%10&&i<n?.016:.045);};
  {const x=W+.1,q=[[-.35,slope(0)],[0,slope(0)],[2.3,slope(2.3)]];for(let i=1;i<3;i++){const[a,h0]=q[i-1],[b,h1]=q[i];for(const k of[-1,1]){const f=[[x+k*.11,0,-a],[x+k*.11,0,-b],[x+k*.11,h1,-b],[x+k*.11,h0,-a]];quad(yard,m.wall,...(k>0?f:f.reverse()));}quad(yard,m.wall,[x-.11,h0,-a],[x+.11,h0,-a],[x+.11,h1,-b],[x-.11,h1,-b]);}
    quad(yard,m.wall,[x-.11,0,.35],[x+.11,0,.35],[x+.11,slope(0),.35],[x-.11,slope(0),.35]);fence(yard,[x+.02,slope(0),0],[x+.02,slope(2.3),-2.3],22);}
  // Steel handrails in pairs with closed ends.
  const rail=(pts,posts)=>{for(const h of[.92,.52])for(let i=1;i<pts.length;i++)L.pipe(yard,m.steel,[pts[i-1][0],pts[i-1][1]+h,-pts[i-1][2]],[pts[i][0],pts[i][1]+h,-pts[i][2]],.021);for(const p of[pts[0],pts[pts.length-1]])L.pipe(yard,m.steel,[p[0],p[1]+.52,-p[2]],[p[0],p[1]+.92,-p[2]],.021);for(const[u,y,v]of posts)L.pipe(yard,m.steel,[u,y,-v],[u,y+.92,-v],.021);};
  const go=v=>D+Math.min(N,Math.max(0,v/GO+1))*RISE,line=(u,v0,v1)=>rail([[u,go(-.4),v0-.35],[u,go(v0),v0],[u,go(v1),v1],[u,TOP,v1+.4]],[v0-.05,(v0+v1)/2,v1].map(v=>[u,go(v)-(v<0?RISE:.05),v]));
  line(.16,-.05,3.5);line(4.7,-.05,3.5);rail([[W-.18,go(-.4),-.4],[W-.18,go(-.05),-.05],[W-.18,go(1.9),1.9],[7.4,TOP,3.05]],[[W-.18,D,-.1],[W-.18,go(1)-.05,1],[W-.18,go(1.9)-.05,1.9],[7.4,go(3.05)-.05,3.05]]);

  // ---- White gate at the head: leaves stand open (May 2026); the fence runs on behind the brick.
  const leaf=(a,b,y0,y1)=>{const n=Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.13));for(let i=0;i<=n;i++)box(yard,m.white,a[0]+(b[0]-a[0])*i/n,(y0+y1)/2,-(a[1]+(b[1]-a[1])*i/n),.03,y1-y0,.03);for(const y of[y0+.04,y0+.55,y1-.35,y1-.03])bar(yard,m.white,[a[0],-a[1]],[b[0],-b[1]],y,.055,.045);};
  const V=4.9,GT=TOP+1.75;for(const u of[-.05,2.35,4.7])box(yard,m.white,u,TOP+.93,-V,.13,1.86,.13);
  leaf([0,V],[.55,V+1.0],TOP+.06,GT);leaf([2.3,V],[1.65,V+1.0],TOP+.06,GT);leaf([2.42,V],[2.95,V+1.0],TOP+.06,GT);leaf([4.64,V],[4.1,V+1.0],TOP+.06,GT);leaf([4.76,V],[7.6,V+.35],TOP+.72,GT+.05);box(yard,m.white,7.6,TOP+.93,-V-.35,.1,1.86,.1);
  // Lantern on a tall post behind it.
  {const[x,,z]=at(342.6,30.3,0);tube(plaza,m.iron,x,4.9,z,.06,5.4,.04,12);box(plaza,m.iron,x,7.85,z,.34,.10,.34);box(plaza,m.lantern,x,7.62,z,.22,.36,.22);tube(plaza,m.iron,x,8.0,z,.13,.22,.04,12);}

  // ---- Beds: behind the brick up to the higher service block, and from the ramp to the fence of the mosque.
  const st=s=>20.3+(s-346.3)*.80,up=d=>D+.1+Math.max(0,d-22.9)*.42,strips=(s0,s1,f0,f1,h,n=9)=>{for(let i=0;i<n;i++)for(let j=0;j<4;j++){const p=(a,b)=>{const s=s0+(s1-s0)*a/n,d=f0(s)+(f1(s)-f0(s))*b/4;return at(s,d,h(d));};quad(plaza,m.cover,p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1));}};
  strips(344.8,352.6,s=>Math.max(22.9,st(s)+.8),()=>28.6,up);strips(345.95,354.6,()=>16.2,s=>Math.min(24,Math.max(20,st(s)-.7)),d=>.36+(d-16.2)*.26);
  L.bedSouth=up;L.bedNorth=d=>.36+(d-16.2)*.26;
  bar(plaza,tile,SD(345.9,16.1),SD(354.6,16.1),.20,.40,.2);bar(plaza,m.planter,SD(345.9,16.1),SD(354.6,16.1),.42,.05,.26);
  fence(plaza,at(345.0,23.5,D),at(346.2,21.9,D),18,.95);
  // Service stairs from the ramp to the side door; red-brown strings, dark bars.
  {const a=[346.3,20.3,.40],b=[350.9,24,L.Y.floor*L.K],n=11,[ax,az]=SD(a[0],a[1]),[bx,bz]=SD(b[0],b[1]),r=Math.atan2(az-bz,bx-ax),w=1.3,nx=Math.sin(r),nz=Math.cos(r),len=Math.hypot(bx-ax,bz-az),rust=std(0x74402c,.8);shade(rust,"rust",`outgoingLight*=.75+.4*hsValue(vec2(hkPos.x*7.,hkPos.y*5.));`);
    for(let i=0;i<n;i++){const t=(i+.5)/n,h=a[2]+(b[2]-a[2])*(i+1)/n;box(plaza,m.step,ax+(bx-ax)*t,h/2,az+(bz-az)*t,len/n+.01,h,w,r);}
    for(const s of[-1,1]){const p=(t,y)=>[ax+(bx-ax)*t+nx*s*w/2,a[2]+(b[2]-a[2])*t+y,az+(bz-az)*t+nz*s*w/2];beam(plaza,rust,p(0,.12),p(1,.12),.06,.26);fence(plaza,p(0,.2),p(1,.2),34,.95);}
    // The way from the last step to the building.
    const[cx]=SD(357.2,0);box(plaza,m.step,(bx+cx)/2,b[2]/2,bz-.1,cx-bx,b[2],1.5);}
  sheet(grey,.38,[345.9,18.9],[346.7,19.1],[346.7,21.4],[345.9,21.6]);

  // ---- Two square boxes of white pierced sheet, a slim tree in each (planting.js).
  const holes=std(0xb9b7b1,.6);shade(holes,"holes",L.HOLD+`vec3 n=kmN;if(abs(n.y)<.5){vec2 q=vec2(abs(n.x)>abs(n.z)?hkPos.z/max(abs(n.x),.3):hkPos.x/max(abs(n.z),.3),hkPos.y);float fw=kmFine(q);vec2 g=vec2(q.x+q.y,q.x-q.y)/.092,r=abs(fract(g)-.5)*.092;float o=max(r.x,r.y),in1=(1.-smoothstep(.017-fw*.4,.017+fw*.4,o))*(1.-smoothstep(.02,.08,fw))+.14*smoothstep(.02,.08,fw);outgoingLight*=1.-.86*in1*step(.045,q.y)*step(q.y,.455);}outgoingLight*=.9+.12*hsValue(hkPos.xz*3.+hkPos.y*5.);if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.14;`);
  L.treeBoxes=[[337.5,17.1,.06],[340.7,17.6,.42]];
  for(const[s,d,r]of L.treeBoxes){const[x,z]=SD(s,d),q=.575;for(let k=0;k<4;k++){const a=r+k*pi/2;box(plaza,holes,x+Math.sin(a)*q,.25,z+Math.cos(a)*q,2*q+.02,.49,.02,a);}box(plaza,m.soil,x,.36,z,2*q-.03,.02,2*q-.03,r);}
  L.frame=L.FRAMES.drawn;
};
