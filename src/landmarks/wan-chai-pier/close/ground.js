// The ground floor one can walk through: lobby, gate, passage with its stalls, turnstiles and the waiting hall over the water.
// Plan from OpenStreetMap's mapped paths and the photographs of 6 July 2020, 13 October 2022 and 2 January 2023.
// Words are those the photographs show; the ferry company's marks and the shops' own pictures are left out.
window.WAN_CHAI_PIER_GROUND=(K,detail)=>{
  const {T,hk,S,m,X,both,B,band,line,beam,box,tube,face,slab,emit,base,lamps,glow,rod,rods,I}=K;
  const E=I.east,W=I.west,L=I.line,Q=I.shops;
  // Lit all day by lamps of a warm white: every surface in here gives back a little of it.
  const warm=new T.Color(1,.84,.6),mat=(c,r=.8,me=0,o={})=>K.mat(c,r,Math.min(me,.08),{emissive:"#"+new T.Color(c).multiply(warm).getHexString(),emissiveIntensity:.3,...o});
  const over1={polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4},floor=mat("#665c51",.95,0,over1),brass=mat("#c9a766",.5,.4),stud=mat("#d4d2cb",.45,.4),silver=mat("#8b8f91",.35,.75),alu=mat("#dcdedd",.45,.4),grey=mat("#5f676c",.45,.25),slatL=mat("#a5a7a6",.55,.3),slatD=mat("#34383b",.6,.3),over=mat("#a59e90",.95,0),tray=mat("#9a9c9a",.5,.3),glowPanel=mat("#d9c08a",.8,0),perf=mat("#cdd0d0",.6,.1),
    cream=mat("#b9b09a",.85,0),wood=mat("#b98a58",.65,0),counter=mat("#a06f45",.7,0),blackM=mat("#1b1c1f",.5,.2),red=mat("#b31f24",.45,.05),white=mat("#e8e7e2",.55,0),lit=mat("#f2f6fa",.5,0,{emissive:"#dce8f2",emissiveIntensity:.7}),pane=K.clear("#9fb4b4",.22),yellow=mat("#d8b02a",.7,0,over1),bin=mat("#3a3f42",.8,0),paper=mat("#eceae2",.9,0),notice=mat("#e3c92e",.8,0),orange=mat("#c86a2c",.7,0),token=mat("#1f5f45",.7,0),octo=mat("#2374ae",.6,0),bottle=mat("#6b7f5a",.4,0);
  glow.push(lit);

  // Floor of exposed aggregate with wide joints, from the kerb of the shore to the harbour.
  hk.shader(floor,"wan-chai-floor",`vec2 fp=hkPos.xz;float ft=1.-smoothstep(.01,.03,max(fwidth(fp.x),fwidth(fp.y)));outgoingLight*=.9+.14*wpNoise(fp*.5)+.10*(wpNoise(fp*4.)-.5)+.34*ft*(wpHash(floor(fp*85.))-.5);
    vec2 fc=vec2((fp.x+.25)/3.55,(fp.y+3.2)/3.05),fw=fwidth(fc),fe=min(fract(fc),1.-fract(fc));float fj=max(1.-smoothstep(.003,.003+fw.x,fe.x),1.-smoothstep(.003,.003+fw.y,fe.y));outgoingLight*=1.-.5*fj*(1.-smoothstep(.04,.14,max(fw.x,fw.y)));`,{},K.noise);
  // Brushed stainless steel of shutters and frames; glossy grey sheets round the columns with joints at 0.75, 1.5 and 2.25 m; dark panels.
  K.sheen(silver,"steel",{amount:.74,low:"vec3(.07,.07,.068)",high:"vec3(.27,.275,.275)"});const sheets="float cj=hkPos.y/.75,cjw=fwidth(cj);outgoingLight*=1.-.5*(1.-smoothstep(.01,.01+cjw,min(fract(cj),1.-fract(cj))));";K.sheen(m.clad,"columns",{amount:.5,line:sheets,high:"vec3(.19,.215,.235)"});K.sheen(grey,"panels",{amount:.36,high:"vec3(.15,.165,.18)"});
  slab(base,floor,[[W,-37.4],[E,-37.4],[E,37.6],[8.2,38.2],[8.2,43.15],[-8.5,43.15],[-8.5,38.2],[W,37.6]],0,.015);
  // Guiding strips: four brass bars side by side, studs where they turn.
  const way=[[-1.8,43],[-1.8,33],[1.2,24],[1.5,-3.9],[-2.2,-10.9],[-3.2,-34.2]];
  way.slice(1).forEach((b,i)=>{const a=way[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=Math.floor((l-.8)/.34);for(let k=0;k<n;k++)for(const e of [-.1,-.033,.033,.1]){const t=.5+k*.34;beam(base,brass,[a[0]+u[0]*t-u[1]*e,.02,a[1]+u[1]*t+u[0]*e],[a[0]+u[0]*(t+.28)-u[1]*e,.02,a[1]+u[1]*(t+.28)+u[0]*e],.022,.008);}
    for(let k=0;k<5;k++)for(let j=0;j<5;j++)B(base,stud,b[0]-.24+k*.12-.017,b[0]-.24+k*.12+.017,.015,.022,b[1]-.24+j*.12-.017,b[1]-.24+j*.12+.017);});

  // Lobby ceiling of punched sheet on a pale frame.
  hk.shader(perf,"wan-chai-punched",`vec2 hc=hkPos.xz/.055;float hw=max(fwidth(hc.x),fwidth(hc.y));float ho=1.-smoothstep(.26,.26+hw,length(fract(hc)-.5));outgoingLight*=1.-mix(.19,.72*ho,1.-smoothstep(.25,.6,hw));`);
  slab(base,perf,[[-6.8,35.7],[6.5,35.7],[6.5,42.9],[-6.8,42.9]],2.98,.03);for(const x of [-6.8,-3.5,-.25,3.1,6.5])B(base,alu,x-.05,x+.05,2.9,2.98,35.7,42.9);for(const z of [35.7,37.9,40.4,42.9])B(base,alu,-6.8,6.5,2.9,2.98,z-.05,z+.05);
  const strip=(x,z,y,along)=>{const a=along?.1:.72,b=along?.72:.1;B(base,alu,x-a,x+a,y,y+.07,z-b,z+b);B(base,lamps,x-a*.85,x+a*.85,y-.03,y,z-b*.94,z+b*.94);};
  for(const x of [-2.5,2.9])for(const z of [36.6,39.1,41.6])strip(x,z,2.83);
  // From the gate to the harbour: rafts of slats, three metres square, turned this way and that, pale and dark, hung on rods under a pale slab with its
  // beams, pipes and cable trays.
  B(base,over,W,E,3.16,3.2,-36,35.7);
  {const r=hk.rng(311),xs=[-5.2,-2.1,1.3,4.7];for(let j=0,z=31.4;z>-34;z-=3.12,j++)xs.forEach((x,i)=>{if(Math.abs(z-I.turn)<.9)return;const k=(i+j)%2,dark=(i*2+j*3)%5<2,y=2.8+((i+j)%3)*.06,mtl=dark?slatD:slatL,a=1.42;
      for(let q=-1.35;q<1.4;q+=.19)k?B(base,mtl,x+q-.035,x+q+.035,y,y+.09,z-a,z+a):B(base,mtl,x-a,x+a,y,y+.09,z+q-.035,z+q+.035);
      for(const e of [-1,1]){k?B(base,tray,x-a,x+a,y+.09,y+.13,z+e-.02,z+e+.02):B(base,tray,x+e-.02,x+e+.02,y+.09,y+.13,z-a,z+a);for(const f of [-1,1])B(base,blackM,x+e-.008,x+e+.008,y+.13,3.16,z+f-.008,z+f+.008);}
      if((i+j)%2===0)strip(x,z+1.56,2.74);});
    for(const x of [-3.7,2.9])rods(base,m.grey,[[x,3.02,33],[x,3.02,-34]],.06);B(base,tray,-.9,-.5,3,3.08,-34,33);B(base,tray,2,2.25,3.02,3.1,-34,33);rods(base,m.grey,[[-5.9,3.08,33],[-5.9,3.08,-34]],.035);for(const z of S.columns)if(z<35&&z>-35)B(base,over,W,E,2.99,3.17,z-.2,z+.2);for(let z=29.9,j=0;z>-33;z-=6.24,j++)B(base,glowPanel,j%2?-2.9:.5,j%2?-1.3:2.1,3.1,3.15,z-.8,z+.8);}
  // Caged fans on brackets, high on the columns of the passage.
  const ring=new T.TorusGeometry(1,.035,4,12),hub=new T.CylinderGeometry(1,1,1,8);
  S.columns.forEach((z,i)=>{if(z<I.turn-1&&z>-33)return;for(const s of [-1,1]){if((i+(s>0))%2)continue;const x=L+s*.7,c=[x,2.4,z];rod(base,blackM,[L+s*.33,2.55,z],[x,2.45,z],.02);for(const o of [-.07,0,.07])emit(base,blackM,ring,x,2.4,z+.12+o,.3-Math.abs(o)*.8,.3-Math.abs(o)*.8,.3);for(let a=0;a<6;a++){const t=a*Math.PI/6;beam(base,blackM,[x-Math.cos(t)*.28,2.4-Math.sin(t)*.28,z+.2],[x+Math.cos(t)*.28,2.4+Math.sin(t)*.28,z+.2],.008);}emit(base,blackM,hub,x,2.4,z+.1,.07,.16,.07,new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2));}});

  // ---- Lobby: ticket office on the left, gate across the passage, mesh gates either side.
  B(base,grey,-6.8,Q,0,2.42,33.5,37.4);B(base,alu,-6.55,-4.95,.98,1.02,37.4,37.5);for(const x of [-6.1,-5.35]){B(base,alu,x-.36,x+.36,1.02,1.86,37.4,37.45);B(base,lit,x-.31,x+.31,1.07,1.81,37.45,37.46);B(base,alu,x-.02,x+.02,1.07,1.81,37.455,37.475);}
  B(base,white,-4.38,-4.34,0,2.1,35.2,36.1);B(base,m.grey,-4.34,-4.32,1.2,1.9,35.5,35.8);for(let k=0;k<6;k++)B(base,m.grey,-4.34,-4.325,.3+k*.06,.33+k*.06,35.4,35.9);
  // Gate: a steel frame with a folding shutter pushed to the left; the head carries the sailing clock and the blue sign.
  const gz=I.gate;for(const x of [Q,-.62])B(base,silver,x-.05,x+.05,0,2.5,gz-.08,gz+.08);B(base,silver,Q,-.55,2.42,2.54,gz-.09,gz+.09);for(let k=0;k<13;k++)B(base,silver,Q+.07+k*.075,Q+.142+k*.075,.03,2.4,gz-.09+(k%2)*.07,gz-.02+(k%2)*.07);
  B(base,grey,.1,1,0,2.62,gz-.06,gz+.06);B(base,grey,4.5,E,0,2.62,gz-.06,gz+.06);B(base,silver,1,4.5,2.42,2.54,gz-.06,gz+.06);for(let k=0;k<12;k++)B(base,silver,4.408-k*.075,4.48-k*.075,.03,2.4,gz-.09+(k%2)*.07,gz-.02+(k%2)*.07);
  B(base,paper,L-.17,L+.17,1.5,2.05,40.125,40.135);B(base,notice,L-.16,L+.16,.98,1.44,40.125,40.135);B(base,paper,L-.17,L+.17,1.45,1.95,gz+.79,gz+.8);B(base,notice,L-.14,L+.14,.95,1.38,gz+.79,gz+.8);
  // Mesh gates between the stairs and the outer columns.
  const fence=(a,b,h)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(l/.15),q=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];for(let k=0;k<=n;k++){const [x,z]=q(k/n);beam(base,m.steel,[x,.06,z],[x,h,z],k%8?.014:.05);}for(let y=.1;y<=h;y+=.3)beam(base,m.steel,[a[0],y,a[1]],[b[0],y,b[1]],.014);beam(base,m.steel,[a[0],h,a[1]],[b[0],h,b[1]],.05);};
  fence([-7.75,45],[-7.33,40.1],2.4);fence([-7.4,39.2],[W,37.6],2.6);fence([6.95,39.2],[E,37.6],2.6);fence([10.7,38.3],[13.9,36.9],2.3);fence([-11,38.3],[-14.2,36.9],2.3);

  // ---- Passage. West: closed shop fronts, then the café; east: souvenir stall, then plain panelled wall with switch boxes.
  const blocks=[[33.3,21.8],[21.8,12.3],[12.3,-2.6]];
  for(const [a,b] of blocks){B(base,grey,W+.2,Q-.06,0,3.1,b,a);B(base,cream,Q-.06,Q,2.55,3.1,b,a);const n=Math.round((a-b)/3);for(let k=0;k<n;k++){const z=a-(a-b)*(k+.5)/n,h=(a-b)/n/2-.16;if(k%3===1){B(base,white,Q-.02,Q+.02,0,2.15,z-.5,z+.5);B(base,m.grey,Q+.02,Q+.05,1,1.06,z+.34,z+.44);}else for(let y=.05;y<2.5;y+=.11)B(base,silver,Q-.05,Q+.015+(Math.round(y/.11)%2)*.01,y,y+.1,z-h,z+h);B(base,alu,Q-.04,Q+.04,0,2.55,z-h-.14,z-h-.06);}}
  const east=(z0,z1)=>{B(base,cream,5.1,5.2,0,3.1,z0,z1);for(let z=z0+1.5;z<z1;z+=1.5)B(base,m.grey,5.09,5.1,0,2.7,z-.008,z+.008);B(base,grey,5.06,5.1,0,.16,z0,z1);};
  east(-14.8,21.6);east(28.3,33.2);for(const z of [17.5,8.6,-1]){B(base,white,5.05,5.1,0,2.1,z-.5,z+.5);}for(const z of [13.2,4.1,-7.2]){B(base,white,5,5.1,1.3,1.9,z-.25,z+.25);rod(base,m.grey,[5.05,1.9,z],[5.05,3.05,z],.02);}
  for(const z of [-11.8,-9.7]){B(base,bin,4.5,4.95,0,.95,z-.25,z+.25);}
  // Souvenir stall: open front, red cooler with a lit door, shelves of bottles, goods only as plain shapes.
  B(base,cream,E-.15,E-.1,0,3.1,21.6,28.3);B(base,grey,2.1,E-.1,0,3.1,21.6,21.75);B(base,counter,2.25,2.85,0,.98,22.4,25.3);B(base,white,2.2,2.9,.98,1.02,22.35,25.35);B(base,red,2.2,E-.2,2.45,2.78,28.02,28.1);B(base,red,2.05,2.13,2.45,2.78,21.7,28.1);
  B(base,red,2.3,3.15,.05,2.05,27.3,28);B(base,lit,2.38,3.07,.3,1.75,28,28.02);for(let y=.35;y<1.7;y+=.28){B(base,alu,2.38,3.07,y-.02,y,28.02,28.03);for(let x=2.44;x<3.05;x+=.085)B(base,Math.round(x*100)%3?bottle:orange,x-.028,x+.028,y,y+.19,28.02,28.045);}
  for(let y=.4;y<1.6;y+=.36){B(base,white,3.3,4.2,y-.02,y,27.5,28);for(let x=3.36;x<4.2;x+=.1)B(base,(Math.round(x*50)%4)?orange:octo,x-.035,x+.035,y,y+.22,27.7,27.95);}
  {const r=hk.rng(53),cloth=["#22252c","#d8d4c8","#8d2a33","#3a5873","#c8a23a"].map(c=>mat(c,.95,0));for(let z=22.3;z<27;z+=.22)B(base,cloth[Math.floor(r()*5)],E-.55,E-.15,1.35,2.15,z,z+.05);for(let k=0;k<26;k++){const z=22.5+r()*2.6,x=2.3+r()*.45;B(base,cloth[Math.floor(r()*5)],x-.06,x+.06,1.02,1.08+r()*.12,z-.08,z+.08);}rod(base,silver,[E-.35,2.2,22.2],[E-.35,2.2,27.2],.02);}
  for(const z of [23,25,27])strip(4.2,z,2.7);

  // Café: timber front with a counter faced in scales, tiled back wall, a room with tables beside it.
  {
    const scales=mat("#b07d4c",.7,0),tile=mat("#dedcd4",.35,0);hk.shader(scales,"wan-chai-scales",`vec2 sc=vec2(hkPos.z/.26,hkPos.y/.13);float row=floor(sc.y),best=9.,tone=0.;for(int i=1;i>-2;i--){float rr=row+float(i);vec2 q=vec2(sc.x+.5*mod(rr,2.),sc.y-rr);float cx=fract(q.x)-.5,d=length(vec2(cx,(q.y)*.5));if(q.y>=-.0&&d<.5&&best>8.){best=.5-d;tone=wpHash(vec2(floor(q.x),rr));}}outgoingLight*=.82+.4*tone;outgoingLight*=1.-.45*(1.-smoothstep(.02,.02+fwidth(sc.x),best))*(1.-smoothstep(.2,.6,fwidth(sc.x)));`,{},K.noise);
    hk.shader(tile,"wan-chai-cafe-tile",`vec2 tc=vec2(hkPos.z/.15,hkPos.y/.05);tc.x+=.5*mod(floor(tc.y),2.);vec2 tw=fwidth(tc),te=min(fract(tc),1.-fract(tc));outgoingLight*=1.-.25*max(1.-smoothstep(.03,.03+tw.x,te.x),1.-smoothstep(.07,.07+tw.y,te.y))*(1.-smoothstep(.3,.8,tw.y));`);
    B(base,tile,W+.1,W+.16,0,3.1,-14.6,-2.6);B(base,wood,W+.1,Q,2.42,3.1,-14.6,-2.6);B(base,wood,Q-.25,Q,0,2.42,-3.9,-2.6);B(base,blackM,Q-.3,Q+.02,0,2.42,-9.5,-8.5);B(base,wood,Q-.25,Q,0,2.42,-14.6,-14.3);B(base,wood,W+.1,Q,0,2.42,-9.05,-8.95);
    B(base,scales,Q-.5,Q-.1,.12,.98,-8.45,-3.95);B(base,white,Q-.56,Q-.04,.98,1.03,-8.45,-3.95);B(base,lamps,Q-.12,Q-.09,.9,.94,-8.4,-4);
    for(const z of [-7.7,-6.2,-4.7])B(base,lit,W+.16,W+.2,1.6,2.2,z-.62,z+.62);B(base,silver,W+.3,W+.8,1.03,1.45,-8.1,-7.1);B(base,wood,W+.16,W+.75,0,1.03,-8.45,-3.95);for(const z of [-5.5,-4.6])B(base,white,W+.3,W+.55,1.03,1.32,z-.15,z+.15);
    for(let z=-14.1;z<-9.7;z+=.75)B(base,paper,Q-.1,Q-.08,1.98,2.4,z,z+.7);for(let y=.4;y<2;y+=.4){B(base,wood,W+.16,W+.45,y,y+.03,-14.2,-9.7);for(let z=-14;z<-9.8;z+=.33)B(base,z%1>-.5?orange:paper,W+.2,W+.4,y+.03,y+.26,z,z+.2);}
    for(const z of [-13,-11]){B(base,wood,-5.75,-5.05,.72,.76,z-.6,z+.6);for(const e of [-.5,.5])B(base,blackM,-5.7,-5.1,0,.72,z+e-.03,z+e+.03);B(base,wood,-4.95,-4.65,.42,.46,z-.6,z+.6);for(const e of [-.5,.5])B(base,blackM,-4.92,-4.68,0,.42,z+e-.03,z+e+.03);}
    for(const z of [-13.6,-11.6,-7.6,-5.6]){B(base,blackM,Q+.06,Q+.1,2.62,2.66,z-.4,z+.4);B(base,lamps,Q+.05,Q+.11,2.56,2.62,z-.05,z+.05);}
    B(base,m.grey,Q+.05,Q+.3,.015,.03,-14.6,-2.6);for(let z=-14.5;z<-2.7;z+=.12)B(base,blackM,Q+.07,Q+.28,.03,.034,z,z+.05);
  }

  // Token machine against a column, with its board of payment means.
  {const z=-9.56+.33;B(base,white,L-.48,L+.34,0,1.88,z,z+.46);B(base,orange,L-.4,L-.02,1.1,1.72,z+.46,z+.47);B(base,octo,L+.02,L+.26,1.1,1.72,z+.46,z+.47);B(base,notice,L-.4,L+.26,.92,1.06,z+.46,z+.47);B(base,blackM,L+.06,L+.22,1.5,1.66,z+.47,z+.48);B(base,silver,L-.4,L+.26,.42,.52,z+.4,z+.56);
    B(base,octo,L-1.14,L-.84,1.38,1.86,z+.5,z+.53);B(base,notice,L-1.14,L-.84,.98,1.38,z+.5,z+.53);B(base,token,L-.84,L-.54,.98,1.86,z+.5,z+.53);B(base,silver,L-.87,L-.81,0,.98,z+.48,z+.52);}

  // Turnstiles: six steel cabinets with red flaps, a control desk at the right, glass above bars on both flanks.
  {const steel=mat("#8f8b83",.4,.08),sign=mat("#0e1712",.5,0),green=mat("#4fe08a",.5,0,{emissive:"#3ddc7c",emissiveIntensity:.9});K.sheen(steel,"turnstile",{amount:.62});const z=I.turn;for(let k=0;k<6;k++){const x=-5.7+k*.98;B(base,steel,x-.13,x+.13,0,1,z-.7,z+.7);B(base,blackM,x-.1,x+.1,1,1.03,z-.5,z+.5);B(base,steel,x-.15,x+.15,.955,1,z-.72,z+.72);B(base,sign,x-.075,x+.075,.68,.83,z+.7,z+.708);beam(base,green,[x+.035,.795,z+.712],[x-.03,.725,z+.712],.014,.006);B(base,green,x-.04,x+.012,.712,.724,z+.709,z+.715);B(base,green,x-.04,x-.028,.712,.768,z+.709,z+.715);B(base,notice,x-.08,x+.08,.88,.93,z+.7,z+.706);B(base,sign,x-.045,x+.045,.47,.57,z+.7,z+.706);if(k<5)for(const e of [0,1]){const i=x+.14+e*.7,d=e?-1:1,q=[[i,.34,z],[i+d*.07,.36,z],[i+d*.3,.86,z],[i,.95,z]];face(base,red,...(e?q.reverse():q));}}
    B(base,grey,-.02,2.6,0,1.1,z-.5,z+.5);B(base,white,-.06,2.64,1.1,1.14,z-.55,z+.55);B(base,pane,0,2.6,1.14,2.2,z+.46,z+.48);B(base,steel,3.2,3.45,0,1,z-.7,z+.7);B(base,steel,4.35,4.6,0,1,z-.7,z+.7);
    for(const [a,b] of [[W,-5.9],[4.65,E]]){B(base,pane,a,b,1,2.4,z-.02,z+.02);for(let x=a;x<b;x+=.12)B(base,silver,x-.01,x+.01,0,1,z-.01,z+.01);}}

  // Waiting hall: open on three sides over a glass screen on steel posts; benches, lit drinks machines, tall bar fence by the gangways.
  {const z0=-16.2,z1=-33.3,screen=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(l/1.7),ax=Math.abs(b[0]-a[0])>.1;band(base,pane,[a,b],.12,1.75);for(let k=0;k<=n;k++){const x=a[0]+(b[0]-a[0])*k/n,z=a[1]+(b[1]-a[1])*k/n,i=ax?0:(x<0?.09:-.09),j=ax?.09:0;rod(base,silver,[x+i,0,z+j],[x+i,1.8,z+j],.028);for(const y of [.45,1.5])for(const [u,v] of [[1,1],[-1,-1],[1,-1],[-1,1]])rod(base,silver,[x+i*.6,y,z+j*.6],[x+(ax?u*.13:0),y+v*.13,z+(ax?0:u*.13)],.011);}
      rod(base,silver,[a[0]+(ax?0:a[0]<0?.14:-.14),1,a[1]+(ax?.14:0)],[b[0]+(ax?0:a[0]<0?.14:-.14),1,b[1]+(ax?.14:0)],.022);};
    screen([-12,-34.3],[11.7,-34.3]);for(const s of [-1,1])screen([X(s,6.9),z0],[X(s,6.9),-19.5]),screen([X(s,6.9),-22.4],[X(s,6.9),z1]);
    for(const x of [-7.35,6.85])for(const z of [-28.15,-22.06])B(base,cream,x-.35,x+.35,0,3.2,z-.35,z+.35);for(const z of [-28.15,-22.06])B(base,cream,L-.35,L+.35,0,3.2,z-.35,z+.35);
    for(const x of [-5.2,-2,2.2,5])for(const z of [-32.6])B(base,silver,x-.9,x+.9,.42,.46,z-.2,z+.2),B(base,silver,x-.8,x-.72,0,.42,z-.18,z+.18),B(base,silver,x+.72,x+.8,0,.42,z-.18,z+.18);
    for(const z of [-26,-29.5])for(const s of [-1,1])B(base,silver,X(s,6)-.2,X(s,6)+.2,.42,.46,z-.9,z+.9),B(base,silver,X(s,6)-.18,X(s,6)+.18,0,.42,z-.8,z-.72),B(base,silver,X(s,6)-.18,X(s,6)+.18,0,.42,z+.72,z+.8);
    for(const z of [-17.2,-18.2]){B(base,blackM,W+.1,W+.85,0,1.9,z-.45,z+.45);B(base,lit,W+.85,W+.86,.75,1.75,z-.38,z+.38);for(let y=.8;y<1.7;y+=.3)for(let q=-.32;q<.35;q+=.1)B(base,(Math.round(q*10)+Math.round(y*10))%3?octo:orange,W+.86,W+.88,y,y+.2,z+q-.03,z+q+.03);}}

  // Deck edge: yellow line, short dark bollards by the columns, a white life-ring on the western railing.
  const ringY=new T.TorusGeometry(1,.17,6,14),buoy=mat("#e6e5df",.7,0);
  both(s=>{for(const [a,b] of [[-35.4,-2.9],[2.9,36.6]])B(base,yellow,X(s,14.2),X(s,14.35),0,.008,a,b);
    for(const z of [-31.1,-25,-12.8,12.4,18.6,24.8,30.8]){tube(base,blackM,X(s,13.9),.22,z,.13,.44,.11,10);tube(base,blackM,X(s,13.9),.47,z,.19,.09,.16,10);}
    if(s<0)emit(base,buoy,ringY,X(s,12.5),.78,13.9,.3,.3,.3,Math.PI/2);});

  // Iron at the shore corners (13 October 2022): a gate of bars with a fan of spikes in the last bay of the ground floor, the same fan over
  // the end of the gallery, and a fence with spikes between the white base and the railing of the shore.
  const iron=mat("#6d655e",.75,.2),rust=mat("#8a6a52",.85,.05),spokes=(x,y,z,R,n,ax,a0=0,a1=Math.PI*2)=>{for(let k=0;k<n;k++){const t=a0+(a1-a0)*k/n,q=r=>ax?[x+Math.cos(t)*r,y+Math.sin(t)*r,z]:[x,y+Math.sin(t)*r,z+Math.cos(t)*r];rod(base,iron,q(.1),q(R*(k%2?1:.93)),.011);}for(const r of [.1,R*.5])for(let k=0;k<n;k++){const t=a0+(a1-a0)*k/n,u=a0+(a1-a0)*(k+1)/n,q=v=>ax?[x+Math.cos(v)*r,y+Math.sin(v)*r,z]:[x,y+Math.sin(v)*r,z+Math.cos(v)*r];rod(base,iron,q(t),q(u),.012);}};
  both(s=>{const x=X(s,12.75);for(let z=35.55;z<36.75;z+=.12)rod(base,iron,[x,.03,z],[x,1.35,z],.012);for(const y of [.1,1.35])B(base,iron,x-.02,x+.02,y-.02,y+.02,35.5,36.75);B(base,iron,x-.03,x+.03,0,2.9,35.47,35.53);spokes(x-s*.03,1.5,36.25,1.12,30,false);
    spokes(X(s,13.1),5.4,36.3,1.2,30,false);for(const y of [5.45,5.95])rod(base,rust,[X(s,13.05),y,34.1],[X(s,13.05),y,36.6],.03);for(let z=34.2;z<36.4;z+=.16)rod(base,iron,[X(s,13.05),5.95,z],[X(s,13.05),6.2,z],.01);
    const a=[17.75,42.72],b=[19.05,43.1],n=14,q=t=>[X(s,a[0]+(b[0]-a[0])*t),a[1]+(b[1]-a[1])*t];for(let k=0;k<=n;k++){const [u,v]=q(k/n);rod(base,iron,[u,.02,v],[u,1.3+(k%2)*.06,v],k%7?.012:.025);}for(const y of [.15,1.1]){const [c,d]=q(0),[e,f]=q(1);rod(base,iron,[c,y,d],[e,y,f],.018);}
    const [e,f]=q(1);spokes(e,.35,f,.95,13,true,s<0?Math.PI*.5:-Math.PI*.5,s<0?Math.PI*1.5:Math.PI*.5);});

  // Gangways (29 August 2014): a decking of boards, yellow on the side of the building and red on the other, with battens across;
  // tube rails that slope down at the ends, posts, diagonals and wire mesh; wheels of the hoist on a beam over the stage.
  {
    const o={emissive:"#1c1a14",emissiveIntensity:.25},gold=K.mat("#94701a",.75,.02,o),crimson=K.mat("#7c1a26",.7,.02,o),metal=K.mat("#a5a49c",.5,.4),lip=K.mat("#5c1320",.7,.05),net=new T.MeshStandardMaterial({color:"#1d5636",roughness:.7,transparent:true,side:T.DoubleSide,depthWrite:false});
    const boards=`vec2 gp=vec2(hkPos.x/.24,hkPos.z/.45),gw=fwidth(gp),ge=min(fract(gp),1.-fract(gp));outgoingLight*=(.84+.3*wpNoise(hkPos.xz*2.1))*(1.-.45*max(1.-smoothstep(.02,.02+gw.x,ge.x),1.-smoothstep(.01,.01+gw.y,ge.y))*(1.-smoothstep(.2,.6,max(gw.x,gw.y))));`;
    hk.shader(gold,"wan-chai-gang-yellow",boards,{},K.noise);hk.shader(crimson,"wan-chai-gang-red",boards,{},K.noise);
    hk.shader(net,"wan-chai-gang-mesh",`vec2 nq=vec2(hkPos.z,hkPos.y)/.045,nw=fwidth(nq),ne=min(fract(nq),1.-fract(nq));float nl=max(1.-smoothstep(.07,.07+nw.x,ne.x),1.-smoothstep(.07,.07+nw.y,ne.y));diffuseColor.a*=mix(nl,.28,smoothstep(.25,.7,max(nw.x,nw.y)));`);
    both(s=>{
      for(const [z0,y0,z1,y1] of S.gangs()){
        const l=Math.hypot(z1-z0,y1-y0),q=(d,t,h)=>[X(s,d),y0+(y1-y0)*t+h,z0+(z1-z0)*t],n=Math.round(l/1.25),e=.75/l,i=7.95,m0=8.78,u=9.85;
        const deck=(k,a,b)=>{const p=[q(a,0,0),q(b,0,0),q(b,1,0),q(a,1,0)];face(base,k,...((s*(z1-z0)>0)?[p[0],p[3],p[2],p[1]]:p));};
        deck(gold,i,m0);deck(crimson,m0,u);
        for(let k=1;k<l/.45;k++){const t=k*.45/l;beam(base,metal,q(i+.06,t,.012),q(m0-.02,t,.012),.03,.02);beam(base,lip,q(m0+.02,t,.015),q(u-.06,t,.015),.045,.03);}
        for(const d of [i,u]){beam(base,m.lift,q(d,0,-.12),q(d,1,-.12),.14,.26);rods(base,m.lift,[q(d,.005,.02),q(d,e,1.12),q(d,1-e,1.12),q(d,.995,.02)],.065);
          for(let k=0;k<=n;k++){const t=e+(1-2*e)*k/n;rod(base,m.lift,q(d,t,0),q(d,t,1.1),.028);if(k<n)rod(base,m.lift,q(d,t,1.08),q(d,e+(1-2*e)*(k+1)/n,.03),.028);}
          face(base,net,q(d,e,.02),q(d,1-e,.02),q(d,1-e,1.08),q(d,e,1.08));}
      }
      // Beam, two sheaves and falls over the sea end of the stage.
      B(base,m.lift,X(s,7.7),X(s,11.3),2.72,3.0,-2.62,-2.38);
      for(const [d,f] of [[8.75,8.2],[9.85,10.4]]){rod(base,m.lift,[X(s,f),2.95,-2.5],[X(s,d),3.0+.14,-2.5],.045);emit(base,m.lift,ring,X(s,d),3.06,-2.5,.15,.15,1);emit(base,m.lift,hub,X(s,d),3.06,-2.5,.05,.12,.05,new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2));for(const v of [-.04,.04])rod(base,metal,[X(s,d)+v,S.stage,-2.5],[X(s,d)+v,3.15,-2.5],.01);}
    });
  }

  // ---- Words. Blue boards and the red-figured clock, read from the 2020 and 2022 photographs.
  const letters=K.letters,zh="'PingFang HK','Noto Sans TC',sans-serif",en="Helvetica,Arial,sans-serif",blue="#1668a8",ink="#f4f6f5";
  const board=(x,y,z,w,h,rows,colour=blue,turn=0)=>{const ux=Math.cos(turn),uz=-Math.sin(turn),nx=Math.sin(turn),nz=Math.cos(turn);B(base,alu,x-Math.abs(ux)*(w/2+.03)-Math.abs(nx)*.04,x+Math.abs(ux)*(w/2+.03)+Math.abs(nx)*.04,y-h/2-.03,y+h/2+.03,z-Math.abs(uz)*(w/2+.03)-Math.abs(nz)*.04,z+Math.abs(uz)*(w/2+.03)+Math.abs(nz)*.04);
    const k=board[colour]??=mat(colour,.5,0,{...over1,emissive:colour,emissiveIntensity:.18});box(base,k,x+nx*.045,y,z+nz*.045,w,h,.012,turn);
    for(const [text,dx,dy,height,col=ink,font=en,width] of rows)letters({text,font,weight:font===zh?600:500,at:[x+ux*dx+nx*.07,y+dy,z+uz*dx+nz*.07],turn,height,...(width?{width}:{}),depth:0,colour:col,light:"face",lightColour:col});};
  const arrow=(x,y,z,h)=>{const k=arrow.k??=mat(ink,.5,0);B(base,k,x-h*.1,x+h*.1,y-h*.5,y+h*.1,z,z+.006);face(base,k,[x-h*.36,y,z+.004],[x+h*.36,y,z+.004],[x,y+h*.5,z+.004],[x,y+h*.5,z+.004]);};
  const clock=(x,y,z,w=1.05,h=.38)=>{board(x,y,z,w,h,[["本班船",w*.24,.07,.1,"#4b5054",zh],["This Sailing",w*.24,-.09,.065,"#4b5054"]],"#dcdedd");B(base,blackM,x-w*.44,x-.02,y-.12,y+.12,z+.05,z+.06);letters({text:"18:32",font:"Arial,Helvetica,sans-serif",weight:700,at:[x-w*.22-.01,y,z+.061],height:w*.105,depth:0,colour:"#ff3b2a",light:"face"});};
  // Over the entrance from the shore (13 October 2022); the star on either side is the company's mark and is left out.
  board(3.9,2.76,43.5,3.8,.37,[["天星小輪往尖沙咀",0,.08,.13,ink,zh],['"Star" Ferry To Tsim Sha Tsui',0,-.1,.09]]);clock(1.45,2.76,43.5,.85);
  // At the gate (6 July 2020).
  clock(-4.13,2.71,35.3,1.08,.42);board(-3,2.71,35.3,1.08,.42,[["上層已滿請往下層",0,.11,.075,"#a8242c",zh],["UPPER DECK IS FULL",0,-.02,.05,"#a8242c"],["PLEASE USE LOWER DECK",0,-.13,.05,"#a8242c"]],"#26282c");
  const tst=(x,y,z)=>{board(x,y,z,2.2,.36,[["往 尖沙咀",0,.07,.13,ink,zh],["To  Tsim Sha Tsui",0,-.1,.085]]);for(const d of [-.76,.74])arrow(x+d,y,z+.056,.24);};tst(-1.29,2.62,35.3);
  // The same board again in the passage.
  tst(-2.6,2.5,-1.2);
  // Over the turnstiles.
  const tz=I.turn+.2,down=(x,y,h,k)=>{B(base,k,x-h*.1,x+h*.1,y-h*.1,y+h*.5,tz+.052,tz+.058);face(base,k,[x+h*.36,y,tz+.056],[x-h*.36,y,tz+.056],[x,y-h*.5,tz+.056],[x,y-h*.5,tz+.056]);};
  board(-5.72,2.42,tz,.96,.4,[["旅遊票或月票",0,.08,.1,"#23262a",zh],["Tourist Ticket or Monthly Ticket",0,-.1,.05,"#23262a"]],"#e3b92e");
  board(-3.98,2.42,tz,2.36,.4,[["八達通",-.25,.08,.12,ink,zh],["Octopus",-.25,-.1,.08]]);board(-1.5,2.42,tz,2.42,.4,[["八達通",-.68,.08,.105,"#23262a",zh],["Octopus",-.68,-.1,.075,"#23262a"],["或",.02,.08,.12,"#23262a",zh],["or",.02,-.1,.08,"#23262a"],["代幣",.36,.08,.105,"#23262a",zh],["Token",.36,-.1,.075,"#23262a"]],"#e3b92e");
  {const pale=mat(ink,.5,0);down(-4.85,2.42,.26,pale);down(-3.1,2.42,.26,pale);down(-2.57,2.42,.28,blackM);down(-.41,2.42,.28,blackM);
    // Cards and tokens as plain coloured shapes of our own.
    for(const [x,w] of [[-3.72,.28],[-1.79,.24]]){B(base,octo,x-w/2,x+w/2,2.33,2.51,tz+.052,tz+.056);B(base,orange,x-w/2,x-w*.1,2.33,2.42,tz+.056,tz+.058);B(base,token,x-w*.1,x+w/2,2.44,2.51,tz+.056,tz+.058);}
    const coin=new T.CylinderGeometry(1,1,1,16),flat=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2);emit(base,red,coin,-.86,2.45,tz+.055,.085,.006,.085,flat);emit(base,brass,coin,-.74,2.4,tz+.059,.085,.006,.085,flat);}
  // Token board beside the machine.
  {const z=-9.23+.535;for(const [t,x,y,h,f] of [["八達通",L-.99,1.72,.06,zh],["Octopus",L-.99,1.6,.04,en],["Card",L-.99,1.54,.035,en],["購買代幣",L-.69,1.7,.055,zh],["Purchase",L-.69,1.35,.045,en],["Token",L-.69,1.28,.045,en]])letters({text:t,font:f,weight:600,at:[x,y,z],height:h,depth:0,colour:ink});}
  // On the long west side, between the columns of the upper floor (13 October 2022).
  // The cloth has faded. Words and drawing are painted into one sheet, so that they still show from the promenade 40 m away. The drawing at
  // its right end, a boat before a clock tower, is our own and plainer than the printed one.
  board(X(-1,12.62),4.75,18.64,5.4,.82,[],"#5f87b0",-Math.PI/2);
  {const sheet=hk.canvas(1620,246,(c,w,h)=>{c.fillStyle="#5f87b0";c.fillRect(0,0,w,h);c.fillStyle="#f6f8f7";c.textAlign="center";c.textBaseline="middle";c.font=`600 104px ${zh}`;c.fillText("天星小輪往尖沙咀",w*.45,h*.33);c.font=`600 66px ${en}`;c.fillText('"Star" Ferry To Tsim Sha Tsui',w*.45,h*.76);
      c.fillStyle="#e6edf0";const d=(x0,x1,y0,y1)=>c.fillRect(x0,y0,x1-x0,y1-y0);d(1215,1530,180,207);d(1250,1500,144,174);d(1280,1470,114,138);for(let x=1305;x<1450;x+=36)d(x,x+20,90,108);d(1365,1388,60,90);d(1515,1557,48,168);d(1506,1566,36,48);d(1524,1548,18,36);});
    emit(base,mat("#ffffff",.75,0,{map:sheet,emissive:"#ffffff",emissiveMap:sheet,emissiveIntensity:.12,...over1}),new T.PlaneGeometry(1,1),X(-1,12.62)-.08,4.75,18.64,5.4,.82,1,-Math.PI/2);}
};
