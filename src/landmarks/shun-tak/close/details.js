// What shows only close to: mullions, rooms behind the glass, the stained surfaces, fittings of the piers and the
// street level, planting.
window.SHUN_TAK=window.SHUN_TAK||{};
// Old asphalt, November 2026: dark, stones that show near by, faint wheel tracks, cracks and squares made good.
// lit: under the ceiling of the passage, warm and brighter below its tubes.
window.SHUN_TAK.tarmac=(hk,tone,lit=false)=>{
  const k=new window.THREE.MeshStandardMaterial({color:"#ffffff",roughness:.95,metalness:0});
  hk.shader(k,"shun-tak-tarmac-"+tone+lit,`
    float l0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);vec2 w=hkPos.xz+37.;float fw=length(fwidth(w)),near=1.-smoothstep(.006,.05,fw),mid=1.-smoothstep(.03,.22,fw);
    vec3 c=vec3(.080,.079,.076)*${tone.toFixed(3)}*(.88+.16*stV(w*.33)+.12*stV(w*1.7));
    c*=1.+near*(.55*(stH(floor(w*95.))-.5)+.34*(stV(w*46.)-.5));
    float t=abs(fract(w.y/1.72)-.5);c*=1.-.13*exp(-t*t*34.)*(.6+.4*stV(w*.4));
    vec2 g=w/vec2(7.3,5.1),q=floor(g),f=fract(g),h=vec2(.10+.12*stH(q+2.),.10+.14*stH(q+3.)),e=abs(f-.5)-h;float has=step(.72,stH(q+4.)),d=max(e.x*7.3,e.y*5.1)+.03*(stV(w*6.)-.5);
    c*=mix(1.,mix(.76,1.16,stH(q+6.)),has*(1.-smoothstep(-fw,fw,d)));c*=1.-.45*has*(1.-smoothstep(.012,.03+fw,abs(d)))*(.4+.6*stV(w*2.));
    float crack=abs(stV(w*vec2(.55,.42)+.45*stV(w*2.1)+.12*stV(w*9.))-.5),web=abs(stV(w*1.3+.5*stV(w*3.7)+5.)-.5);
    c*=1.+mid*(.14*(stV(w*7.)-.5)+.16*(stV(w*17.)-.5));c*=1.-${lit?"0.":".5"}*mid*(1.-smoothstep(.0015,.004+fw*.4,crack));c*=1.-${lit?"0.":".35"}*mid*(1.-smoothstep(.0015,.005+fw*.7,web))*smoothstep(.52,.64,stV(w*.23+40.));
    outgoingLight=c*l0;${lit?"{float x=(fract((hkPos.x+110.9)/4.5+.5)-.5)*4.5,z=min(min(abs(hkPos.z+7.6),abs(hkPos.z+3.4)),min(abs(hkPos.z-2.2),abs(hkPos.z-6.2)));outgoingLight*=vec3(1.30,1.04,.66)*(.62+.85*exp(-(x*x+z*z)*.42));}":""}`,{},`float stH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float stV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(stH(i),stH(i+vec2(1.,0.)),f.x),mix(stH(i+vec2(0.,1.)),stH(i+vec2(1.,1.)),f.x),f.y);}`);
  return k;
};
// The harbour: grey-green water under an overcast sky, ripples in four sizes that fade out as they get finer than a
// pixel, sky on it at a flat angle, dark under both piers. Colours: 2024-06, 2025-03, 2017-11.
window.SHUN_TAK.harbour=hk=>{
  const k=new window.THREE.MeshStandardMaterial({color:"#ffffff",roughness:1,metalness:0});
  hk.shader(k,"shun-tak-harbour",`
    float l0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);vec2 w=hkPos.xz+400.;float fw=length(fwidth(w));vec3 V=normalize(cameraPosition-hkPos);
    vec2 s=vec2(0.);for(int i=0;i<5;i++){float f=i==0?.19:i==1?.55:i==2?1.5:i==3?4.1:9.3,a=i==0?.10:i==1?.18:i==2?.26:i==3?.32:.30;vec2 p=mat2(.8,-.6,.6,.8)*w*f*vec2(1.,1.7)+float(i)*7.3;s+=a*(vec2(haV(p),haV(p+31.7))-.5)*(1.-smoothstep(.25,.8,fw*f));}
    s*=.42+.4*haV(w*.021);vec3 n=normalize(vec3(-s.x,1.,-s.y));float c=clamp(dot(V,n),0.,1.),fres=.02+.98*pow(1.-c,5.);vec3 r=reflect(-V,n);
    vec2 a1=abs(hkPos.xz-vec2(5.,-93.))-vec2(113.,19.),a2=abs(hkPos.xz-vec2(4.,-186.))-vec2(113.,15.5);float under=1.-smoothstep(-1.5,2.5,min(max(a1.x,a1.y),max(a2.x,a2.y)));
    vec3 sky=mix(vec3(.150,.188,.176),vec3(.115,.145,.145),smoothstep(.0,.7,r.y))*(1.-.82*under),deep=vec3(.017,.030,.0225)*(.8+.4*haV(w*.05))*(1.-.6*under);
    outgoingLight=mix(deep,sky,min(fres,.55))*l0;`,{},`float haH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float haV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(haH(i),haH(i+vec2(1.,0.)),f.x),mix(haH(i+vec2(0.,1.)),haH(i+vec2(1.,1.)),f.x),f.y);}`);
  return k;
};
// Ground west of the block, in the viewer only. Roads and shore follow the map record (ways 288482446, 158147225,
// 1117392693); kerbs, the pale apron, rails and pots are read off the photographs of 2020-03 and 2026-11.
window.SHUN_TAK.plaza=K=>{
  const {T,m,B,bar,post,prism,ground,street}=K,x0=-114.9,shore=[[-115.5,-13.7],[-119,-11],[-123,-11],[-160,-38.6]];
  prism(m.road,[[-115.3,-13.6],...shore.slice(1),[-176,-38.6],[-176,44.3],[-115.3,44.3]],-.34,0,{g:ground});
  const island=[[-115.5,13.1],[-119.6,13.1],[-119.5,9.4],[-120.2,6.9],[-120.9,6.1],[-123.5,5.7],[-127,4.6],[-130.5,2.7],[-133.5,1.9],[-140,.9],[-146.5,-2.2],[-151.8,-7],[-152.7,-6.4],[-147.6,1.5],[-143.7,8.2],[-139.6,17.5],[-136.4,24.2],[-130.4,32],[-123.8,39.2],[-118.4,44.2],[-115.5,44.2]],
    apron=[[-115.5,13.1],[-119.6,13.1],[-119.5,9.4],[-120.2,6.9],[-120.7,6.1],[-119.6,5.7],[-118.4,6.2],[-117.4,7.7],[-116.6,10],[-116.2,12.2],[-115.5,12.4]],
    west=[[-176,24.5],[-149,24.5],[-144.6,25.6],[-141,28.4],[-132.4,38],[-126.4,44.2],[-176,44.2]],
    walk=[[-115.5,-9.3],[-128,-8.7],[-140,-9.4],[-146.5,-10.9],[-155,-17],[-172,-31],[-176,-34.4],[-176,-38.5],[-160,-38.5],[-123,-11.1],[-119,-11.1],[-115.5,-13.6]];
  m.apron=street.concrete({from:[.40,.39,.36],to:[.47,.455,.42],slab:[5,6],patch:0,brush:.5});
  prism(m.brickPave,island,-.3,.055,{g:ground});prism(m.apron,apron,-.3,.065,{g:ground});prism(m.brickPave,west,-.3,.055,{g:ground});prism(m.brickPave,walk,-.3,.055,{g:ground});
  // A strip w wide that follows a line, upright, its corners mitred.
  const strip=(p,k,w,y0,y1)=>{const n=i=>{const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[-(b[1]-a[1])/l,(b[0]-a[0])/l];},off=p.map((_,i)=>{const a=n(Math.max(1,i)),b=n(Math.min(p.length-1,i+1)),q=1+a[0]*b[0]+a[1]*b[1];return[(a[0]+b[0])/q*w/2,(a[1]+b[1])/q*w/2];});
    for(let i=1;i<p.length;i++){const c=(j,s)=>[p[j][0]+off[j][0]*s,p[j][1]+off[j][1]*s];prism(k,[c(i-1,1),c(i,1),c(i,-1),c(i-1,-1)],y0,y1,{g:ground});}};
  const kerb=(p,k=m.concrete)=>strip(p,k,.26,-.12,.08);
  kerb(island.slice(4,20));kerb(west.slice(0,6));kerb(walk.slice(0,7));kerb(apron.slice(4,10));
  // Shore: a wall down to the water, a parapet of pink tile with a steel rail on it (2020-03, 2026-11).
  m.pinkTile=K.clad.tile(K.mat("#a9867b",.7,0,K.two),{color:"#a9867b",grout:"#8b7068",size:[195,95],joint:8,vary:.12,gloss:.08,bond:0});
  const line=[[-115.5,-17.3],...shore];strip(line,m.wet,.7,-6.2,-.2);strip(line,m.pinkTile,.28,-.25,.8);strip(line,m.concreteDark,.36,.8,.88);for(let i=1;i<line.length;i++){const a=line[i-1],b=line[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);bar(m.steel,[a[0],1.2,a[1]],[b[0],1.2,b[1]],.055,.055,ground);
    for(let j=0,n=Math.max(1,Math.round(l/1.9));j<=n;j++){const t=j/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;B(m.steel,x-.025,x+.025,.85,1.2,z-.025,z+.025,ground);}}
  {const y=K.D.sea,W=K.waterEdge=m.water.clone();W.onBeforeCompile=m.water.onBeforeCompile;W.customProgramCacheKey=m.water.customProgramCacheKey;const q=[[-115.4,-17.2],[-131.4,-17.2],[-123,-10.9],[-119,-10.9],[-115.4,-13.4]];for(let i=2;i<q.length;i++)K.tri(W,[q[0][0],y,q[0][1]],[q[i-1][0],y,q[i-1][1]],[q[i][0],y,q[i][1]],K.sea);W.side=T.DoubleSide;}
  // Bronze barred rail between the road and the promenade; two glazed pots with spiky plants on the island's tip.
  street.rail([[-141,-9.1],[-128,-8.35],[-117.4,-8.95]],{y:.055,bars:true,color:"#5d5347"});
  m.pot=K.mat("#4a2f1e",.35,.05);m.potGold=K.mat("#a8803c",.5,.05);K.pots=[[-131.9,3.1],[-131,3.35]];
  for(const[x,z]of K.pots){post(m.pot,x,.12,.62,z,.2,.31,18);post(m.pot,x,.62,.7,z,.34,.34,18);post(m.potGold,x,.36,.44,z,.262,.278,18);}
};
// The red columns of the passage take the warm light of the globes that hang on them, and less of it above and below.
window.SHUN_TAK.redLit=(hk,k)=>hk.shader(k,"shun-tak-red-lit",`float g=(hkPos.y-3.35)/1.25;outgoingLight+=vec3(.052,.0055,.004)*(.1+1.5*exp(-1.5*g*g));`);
window.SHUN_TAK.close=K=>{
  const {T,hk,pi,m,B,post,bar,D,S,body,ground,green,emit,viewer}=K,rnd=hk.rng(77);
  // ---- Towers: the metal grid stands proud of the glass, uprights deeper than the rails.
  const mullion=K.mat("#b4babb",.45,.35),railM=K.mat("#8f989c",.5,.3);
  for(const t of D.towers){
    const[L,W]=t.half,at=(u,w)=>t.turn?[t.x-w,t.z+u]:[t.x+u,t.z+w];
    for(const e of[1,-1])for(const long of[1,0]){
      const len=long?2*L:2*W,p=(s,d)=>long?at(s-L,e*(W+d)):at(e*(L+d),s-W),n=D.panes[long?0:1],a=.34,b=len-.34,box=(k,s0,s1,y0,y1,d0,d1)=>{const q=p(s0,d0),r=p(s1,d1);B(k,q[0],r[0],y0,y1,q[1],r[1]);};
      for(const[y0,y1,rows]of D.glass){for(let i=0;i<=n;i++){const s=a+(b-a)*i/n;box(mullion,s-.045,s+.045,y0,y1,-.8,-.4);}for(let i=1;i<rows;i++){const y=y0+(y1-y0)*i/rows;box(railM,a,b,y-.03,y+.03,-.86,-.47);}}
      // Tubes under the ceilings of the open floors.
      for(const y of[37,27.4,23.7])for(let s=4;s<len-3;s+=6.2)box(m.lamp,s-.7,s+.7,y-.08,y,-3.4,-3.3);
      // Posts of the deck rails in the open bays.
      const cols=(long?D.long:D.short).map(v=>v*len/(long?50.4:39));for(const y of[25.5,22.2])for(let i=0;i<cols.length-1;i++)for(let s=cols[i]+.9;s<cols[i+1]-.6;s+=1.25)box(m.steel,s-.03,s+.03,y,y+1.05,-.82,-.76);
    }
  }
  // ---- Round windows of the podium: blinds half down
  for(const[x,z]of[[95.4,39.62],[94.5,-14.12],[69.4,-14.12],[-60.6,-14.12],[-98.3,-14.12]])for(let i=0;i<8;i++){if(i===3||i===4&&x<0)continue;const u=-2.1+i*.6,h=Math.sqrt(2.9*2.9-u*u);B(m.white,x+u-.24,x+u+.24,12.6-h+.05,12.6-.6-(i%3)*.35,z-.02,z+.02);}
  // ---- Road passage: kerbs, barrier, taxi rank
  B(m.concrete,-112,24,.03,.2,12.2,12.5,ground);B(m.concrete,40,122,.03,.2,12.2,12.5,ground);
  for(let x=-111;x<26;x+=2.6){B(m.steel,x-.04,x+.04,.05,1,-1.24,-1.16);}B(m.steel,-111,26,.92,1,-1.24,-1.16);B(m.steel,-111,26,.5,.56,-1.23,-1.17);
  for(let x=-100;x<120;x+=7)B(m.white,x,x+3,.035,.045,4.1,4.24,ground);for(let x=-58;x<-30;x+=1)B(m.linePaint,x,x+.5,.035,.045,6,10,ground);
  for(let x=-110;x<120;x+=.45)if(Math.abs(x-32)>7)B(m.pierWhite,x,x+.16,5.36,5.5,13,14.8);
  for(const[x,s]of[[-48,1],[-41.5,2],[-35,3],[-28,4],[60,5]]){const cab=window.HK_PROPS.taxi({livery:"red",seed:s,dirt:.2},K.detail);cab.position.set(x,.05,10.9);cab.rotation.y=0;body.add(cab);}
  // The passage ceiling is of narrow slats laid across the road.
  for(let x=-112;x<122;x+=.5)B(m.ceiling,x,x+.3,5.42,5.56,-11,10.9);
  // Round downlights over the taxi rank and its queue (January 2020).
  {const q=new T.CylinderGeometry(.13,.13,.05,18);for(let x=-58;x<24;x+=4.2)for(const z of[4.2,8,11.6])emit(body,m.lamp,q,x,5.37,z,1,1,1,0);}
  // Over the shops a band of white uprights before a dark void, and doors in the glass below it (January 2020).
  for(const[a,b]of[[-96,-70],[-52,-18],[-4,26],[52,78],[98,122]]){B(m.dark,a,b,4.5,5.38,14.5,14.7);for(let x=a+.06;x<b;x+=.24)B(m.white,x,x+.1,4.5,5.38,14.36,14.52);B(m.white,a,b,4.4,4.5,14.34,14.7);const n=Math.round((b-a)/4.2),w=(b-a)/n;for(let i=0;i<n;i++){const q=a+(i+.5)*w;for(const x of[q-.95,q,q+.95])B(m.frame,x-.035,x+.035,.05,2.35,14.72,14.8);B(m.frame,q-.95,q+.95,2.3,2.38,14.72,14.8);B(m.steel,q-.12,q-.08,.9,1.4,14.68,14.72);B(m.steel,q+.08,q+.12,.9,1.4,14.68,14.72);}}
  // Globe lamps on the red columns, and the white side of the hall.
  {const q=new T.SphereGeometry(.2,16,12);for(const x of[-103.7,-91.3,-83.1,-74.8,-66.6,-54.5,63.6,76.2,88.8,101.4])for(const z of[-.65,.95])emit(body,m.lamp,q,x-.35,3.35,z,1,1,1,0);}B(m.white,62.75,62.85,.05,4.4,24.2,37.2);
  // Floodlights on the ledge under the lettering, and small ones hung over the road boards.
  m.lampOff=K.mat("#23272a",.25,.2,K.two);for(let z=14.6;z<21.8;z+=1.36)K.street.floodlight(-115.5,7.3,z,-pi/2);for(let z=-12.6;z<12;z+=3.1){B(m.fender,-114.5,-114.16,5.62,5.86,z-.2,z+.2);K.quad(m.lampOff,[-114.51,5.6,z-.18],[-114.51,5.6,z+.18],[-114.51,5.84,z+.18],[-114.51,5.84,z-.18]);B(m.steel,-114.36,-114.3,5.84,6.05,z-.03,z+.03);}
  // Hall inside the main entrance.
  B(m.brickPave,38.6,62.8,.05,.08,24,38.4,ground);for(let x=40;x<62;x+=2.4)for(const z of[27,31,35])B(m.lamp,x-.09,x+.09,4.36,4.42,z-.09,z+.09);
  // The two escalators: steps with a yellow edge, combs, glass balustrades with the handrail on top.
  const clear=K.mat("#a9bcbb",.12,.05,{transparent:true,opacity:.3,side:T.DoubleSide,depthWrite:false}),tread=K.mat("#6c7072",.5,.35),black=m.fender;
  for(const x of[42.1,45.4]){const a=[35.9,.29],b=[23.6,7.14],n=36,run=(a[0]-b[0])/n,rise=(b[1]-a[1])/n;
    for(let i=0;i<n;i++){const z=a[0]-i*run,y=a[1]+(i+1)*rise;B(tread,x-.5,x+.5,y-.24,y,z-run,z);B(m.yellow,x-.5,x+.5,y,y+.006,z-.03,z);}
    B(m.steel,x-.75,x+.75,.06,.12,a[0]-.1,a[0]+1.5);B(m.steel,x-.75,x+.75,7.12,7.215,22.6,b[0]+.05);for(const z of[a[0]+.05,b[0]-.1])for(let u=-.46;u<.48;u+=.08)B(m.yellow,x+u-.02,x+u+.02,z>30?.12:7.215,z>30?.135:7.23,z-.12,z+.02);
    for(const e of[-.62,.62]){const u=x+e,P=[[a[0]+1.1,.12],[a[0]+.2,.2],[b[0]+.2,7.05],[b[0]-.9,7.2]];for(let i=1;i<4;i++){const[p,q]=P[i-1],[v,w]=P[i];K.quad(clear,[u,q,p],[u,w,v],[u,w+.98,v],[u,q+.98,p]);bar(black,[u,q+1,p],[u,w+1,v],.09,.07);bar(m.steel,[u,q+.12,p],[u,w+.12,v],.16,.2);}
      for(const[z,y,s]of[[a[0]+1.1,.12,1],[b[0]-.9,7.2,-1]]){bar(black,[u,y+1,z],[u,y+.82,z+s*.22],.09);bar(black,[u,y+.82,z+s*.22],[u,y+.35,z+s*.2],.09);}}
  }
  {const[a,b,,,c]=K.voids.hall;for(let x=a+.2;x<b;x+=1.4){if([42.1,45.4].some(v=>Math.abs(x-v)<.9))continue;B(m.steel,x-.03,x+.03,7.2,8.25,22.72,22.78);}for(const[u,v]of[[a,41.3],[42.9,44.6],[46.2,b]]){B(m.steel,u,v,8.22,8.29,22.71,22.79);K.quad(clear,[u,7.3,22.75],[v,7.3,22.75],[v,8.2,22.75],[u,8.2,22.75]);}}
  K.hutGreens=[];m.hut=K.mat("#e2e2dd",.85,0);m.hutTop=K.mat("#cbcac2",.85,0);S.west(K);S.yards(K);
  // Ventilation doors and louvres along the south front.
  for(const x of[78,80.4,84.2,86.4])B(m.frame,x,x+1.7,.1,2.5,35.38,35.46);for(let x=91;x<100;x+=2.3)B(m.frame,x-.05,x+.05,.05,3.2,35.4,35.5);for(let x=103;x<121;x+=2.2)B(m.frame,x-.05,x+.05,.05,3.3,35.4,35.5);
  // ---- Deck: benches of concrete round the beds, blinds of planting
  const grow=window.HK_PROPS.grove({group:green,seed:"shun-tak"},K.detail);
  for(const[a,b,c,d,y]of K.beds||[]){const w=b-a>d-c;grow.shrubs(w?[[a+.7,y,(c+d)/2],[b-.7,y,(c+d)/2]]:[[(a+b)/2,y,c+.7],[(a+b)/2,y,d-.7]],{height:.95,width:Math.min(b-a,d-c)-.5,kind:"green",seed:a|0});}
  // Planters on the pavement of the south front, June 2020; the palm by the stair.
  for(const[a,b]of[[57,70],[73,87],[90,103],[106,118]]){B(m.concrete,a,b,.05,.45,41.7,43.7);grow.shrubs([[a+.6,.45,42.7],[b-.6,.45,42.7]],{height:.75,width:1.5,kind:a%2?"light":"striped",seed:a});}
  grow.palm(-120.4,.1,26,8.6,{kind:"date",reach:3.1,seed:4});grow.shrubs([[-118.6,.3,24.4],[-118.6,.3,27.6]],{height:.8,width:1.4,seed:8});B(m.concrete,-120.8,-117.6,.02,.3,23.2,28.8);
  // A small tuft of hanging blades to each window of the hut.
  m.blade=[K.mat("#66803c",.8,0,K.two),K.mat("#4c6a30",.8,0,K.two)];
  for(const[z]of K.hutGreens)for(let i=0;i<64;i++){const a=(rnd()-.5)*Math.PI*1.3+Math.PI,l=.10+.13*rnd(),x=-131.2+rnd()*.08,q=z+(rnd()-.5)*.46,c=Math.cos(a)*l,s=Math.sin(a)*l,h=.03+.06*rnd(),d=.08+.2*rnd(),e=.011,P=(t,y,w)=>[[x+c*t-s/l*w,y,q+s*t+c/l*w],[x+c*t+s/l*w,y,q+s*t-c/l*w]],[A,b]=P(0,.87,e),[C,D2]=P(.6,.87+h,e),[E,F]=P(1.2,.87-d,.001);K.quad(m.blade[i%2],A,b,D2,C);K.quad(m.blade[i%2],C,D2,F,E);}
  if(viewer){for(const[a,b]of[[-174,-162.4],[-158,-150]]){B(m.concrete,a,b,.05,.55,25.2,25.4);B(m.concrete,a,b,.05,.55,27.6,27.8);for(const x of[a,b])B(m.concrete,x-.1,x+.1,.05,.55,25.2,27.8);B(m.fender,a,b,.05,.42,25.4,27.6);grow.shrubs([[a+.8,.42,26.5],[b-.8,.42,26.5]],{height:.75,width:2,kind:"light",seed:a|0});}
    for(const[x,z]of K.pots)grow.shrubs([[x-.05,.68,z],[x+.05,.68,z]],{height:.42,width:.5,kind:"striped",seed:7});}
  grow.plant("shun-tak");
  // ---- Inner pier: people's side of the berths
  const y0=.35;
  for(let x=-64;x<76;x+=4.2)for(const z of[-73.75,-112.1]){B(m.wet,x-.18,x+.18,y0,y0+.55,z-.18,z+.18);}
  // Tyres and ladders along the edges, ropes left out.
  const tyre=new T.TorusGeometry(.42,.15,8,18);for(let x=-90;x<100;x+=6.3){emit(body,m.fender,tyre,x,-.75,-73.05,1,1,1,0);emit(body,m.fender,tyre,x+3,-.75,-112.85,1,1,1,0);}
  for(let x=-88;x<100;x+=22)for(const z of[-73.2,-112.7])for(const e of[-.25,.25]){B(m.steel,x+e-.03,x+e+.03,-3.4,1.3,z-.03,z+.03);}
  // Yard rails, pipes and drums on both ends.
  for(const e of[1,-1]){const X=v=>e>0?84+v:-74-v;for(let j=0;j<7;j++){const z=-107+j*5;bar(m.steel,[X(4),y0+1.6,z],[X(30),y0+1.6,z],.06);bar(m.steel,[X(4),y0+2.4,z],[X(30),y0+2.4,z],.06);for(let v=4;v<=30;v+=3.2)B(m.steel,X(v)-.04,X(v)+.04,y0,y0+2.5,z-.04,z+.04);}bar(m.edge,[X(6),y0+.6,-78],[X(30),y0+.6,-84],.16);bar(m.edge,[X(30),y0+.6,-84],[X(30),y0+.6,-103],.16);
    for(let j=0;j<9;j++){const x=X(6+rnd()*22),z=-107+rnd()*30;if(e<0&&x<-79&&x>-94)continue;post(j%3?m.blue:m.orange,x,y0,y0+.9,z,.3);B(m.white,x+1,x+1.8,y0,y0+1.2,z+.5,z+1.1);}
  }
  // Wall lights on the terrace, warm even by day in 2024.
  for(let z=-108;z<-77;z+=4.4){B(m.lamp,79.24,79.42,19.9,20.15,z-.12,z+.12);B(m.lamp,-69.2,-69.02,19.9,20.15,z-.12,z+.12);}
  for(let j=0;j<12;j++){B(m.shade,60+j*1.5,60.9+j*1.5,17.45,18.5,-114,-113.4);}
  // Louvres and pipes on the plant boxes.
  for(const[x,z]of[[64,-96.9],[72.3,-80.44],[-4.5,-89.9],[23,-85.9]])B(m.louvre,x-1.8,x+1.8,24.3,26.4,z,z+.12);
  // The metal grid of the harbour tower stands proud of its glass.
  {const X=44.4,lift=viewer?0:1.35,g0=8+lift,g1=25+lift,P=[[-11.6,-184.8],[-13,-186.2],[0,-199.2],[13,-186.2],[11.6,-184.8]];for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i],l=Math.hypot(c-a,d-b),q=Math.max(1,Math.round(l/1.84)),n=[(d-b)/l,-(c-a)/l],s=(n[1]*((b+d)/2+188)>0?1:-1)*.06;for(let j=0;j<=q;j++){const x=X+a+(c-a)*j/q+n[0]*s,z=b+(d-b)*j/q+n[1]*s;B(m.frameWhite,x-.09,x+.09,g0,g1,z-.09,z+.09);}for(let r=0;r<=10;r++){const y=g0+(g1-g0)*r/10;bar(m.frameWhite,[X+a+n[0]*s,y,b+n[1]*s],[X+c+n[0]*s,y,d+n[1]*s],.13);}}}
  // ---- Outer pier: seats, rails and strip windows behind the gallery
  const Y=v=>v+(viewer?0:1.35),yd=Y(-.9);
  for(let x=-84;x<82;x+=3.4)if(Math.abs(x-44)>11)B(m.shade,x,x+2.2,Y(2.85),Y(3.3),-193.4,-192.8);
  for(let x=-100;x<110;x+=2){if(Math.abs(x-44)<6)continue;B(m.steel,x-.03,x+.03,yd,yd+1.05,-200.9,-200.84);}B(m.steel,-100,38,yd+1,yd+1.06,-200.9,-200.84);B(m.steel,50,110,yd+1,yd+1.06,-200.9,-200.84);
  for(let x=-96;x<108;x+=9.1){B(m.pierGrey,x-.35,x+.35,yd,yd+.5,-201.4,-200.9);}
  for(let x=-90;x<108;x+=3.1)B(m.wet,x-.05,x+.05,yd-2.2,yd-.9,-201.95,-201.9);
};
window.SHUN_TAK.finish=K=>{
  const {hk,root,m,clad}=K;if(K.far)return;
  const rooms=window.HK_PROPS.rooms({hk,seed:"shun-tak"}),aged=window.HK_PROPS.weather({hk,seed:"shun-tak"});
  // Offices: mostly blinds, few lamps by day; a mirror in front of them.
  const office={cell:[3.36,1.69],depth:4.5,hang:[.04,.06,.5,.12],slats:.6,cloth:[[.40,.44,.47],[.33,.38,.42],[.45,.47,.47],[.27,.32,.36]],lit:.03,mirror:0};
  for(const s of["sea","town"])rooms(m.window[s],"office",office);
  rooms(m.glassDark,"hall",{cell:[4.2,4.4],depth:7,lit:.3,mirror:0});rooms(m.bay,"hall",{cell:[2.4,4.7],depth:7,lit:.3,mirror:0});rooms(m.glassGreen,"hall",{cell:[4,4],depth:6,lit:.25,mirror:0});rooms(m.grille,"office",{cell:[3.72,3.5],depth:5,hang:[.04,.04,.05,.02],cloth:[[.4,.4,.38],[.34,.35,.34],[.44,.43,.4],[.3,.31,.32]],lit:.12,mirror:0});rooms(m.shop,"shop",{cell:[4.2,3],lit:.8,mirror:.05});
  for(const k of[m.window.sea,m.window.town,m.spandrel.sea,m.spandrel.town,m.glassDark,m.glassGreen,m.grille,m.bridgeGlass,m.bay,...m.odd,m.eye])clad.glass(k,k.userData.pane);
  aged(m.stone,"stone",{runs:.9,broad:.1,foot:.3,top:.35});aged(m.concrete,"concrete",{runs:.8,broad:.08,foot:.2,top:.3});aged(m.band,"concrete",{runs:.45,broad:.05,foot:.1,top:.2});aged(m.panel,"paint",{runs:.65,broad:.05,foot:.15,top:.25});aged(m.panelSea,"paint",{runs:.8,broad:.13,foot:.3,top:.45,stain:[.3,.27,.23]});aged(m.vermilion,"paint",{runs:.5,broad:.1,foot:.2,top:.3,stain:[.45,.3,.22]});aged(m.canopy,"paint",{runs:.4,broad:.07,top:.2});for(const k of[m.unit,m.unitGreen,m.brickDark])aged(k,"paint",{runs:.9,broad:.09,foot:.5,top:.3,stain:[.34,.2,.12]});
  aged(m.hut,"paint",{runs:.8,broad:.06,foot:.7,top:.5,stain:[.3,.32,.18],peel:0});aged(m.hutTop,"paint",{runs:.6,broad:.12,top:.4});aged(m.brick,"brick",{runs:.7,broad:.2,foot:.2,top:.3});aged(m.pierWhite,"paint",{runs:.9,broad:.07,foot:.2,top:.3,stain:[.32,.27,.21]});aged(m.pierGrey,"paint",{runs:.6,broad:.06,foot:.2,top:.2});aged(m.sheet,"paint",{runs:.5,broad:.04,foot:.1,top:.2});aged(m.fascia,"paint",{runs:.5,broad:.04,top:.2});
  for(const k of[m.lime,m.leaf,m.fin])aged(k,"paint",{runs:.9,broad:.13,foot:.3,top:.35,salt:.12});aged(m.white,"paint",{runs:.6,broad:.05,foot:.25,top:.2});aged(m.red,"paint",{runs:.4,broad:.08,foot:.1,top:.2,salt:.1,stain:[.42,.28,.27]});if(m.pinkTile)aged(m.pinkTile,"brick",{runs:.7,broad:.12,foot:.4});
  aged(m.coping,"concrete",{runs:1,broad:.24,patch:.2,foot:.8,top:.3,stain:[.22,.15,.09]});aged(m.wet,"concrete",{runs:.6,broad:.2,foot:.8,stain:[.16,.14,.1]});aged(m.pile,"concrete",{runs:.7,broad:.15,foot:.9,stain:[.17,.15,.11]});
  for(const k of[m.deck,m.deckTile,m.paving,m.roof,m.concreteDark,m.court])aged(k,"concrete",{runs:0,broad:.09,patch:.05,top:.2});for(const k of[m.core,m.floor])aged(k,"shade");
  // After dark the lamps carry the passage, the halls and the shops.
  const lit=(k,c,day=0)=>{k.emissive.set(c);k.emissiveIntensity=day;return k;};
  for(const k of K.signs)if(k.emissive){k.emissiveMap=k.map;lit(k,"#ffffff");}
  const glow=[[m.lamp,1.6],[m.ceiling,2.3],[m.shop,1.1],[m.hall,.9],[lit(m.roadIn,"#6e5530",.5),.8],[lit(m.redIn,"#7a261a",.3),.6],[lit(m.board,"#9c917a",.3),.8],...K.signs.filter(k=>k.emissive).map(k=>[k,.8])].map(([k,n])=>[k,k.emissiveIntensity,n]);
  root.userData.setPreviewView=view=>{const dark=view==="night";rooms.night.value=dark?1:0;hk.strength.value=dark?.13:1;for(const[k,day,after]of glow)k.emissiveIntensity=dark?after:day;};
  K.street.finish("shun-tak_street");
  const finish=hk.finish;hk.finish=()=>{rooms.finish(root);aged.finish(root);finish();};
};
// The west road entrance and the plaza in front of it, from photographs of 2026-11-05 (12, 13, 15, 18).
window.SHUN_TAK.west=K=>{
  const {T,hk,pi,m,B,post,bar,sign,emit,viewer,ground,street,body}=K,W=-pi/2,sans='"PingFang TC","Noto Sans TC",Arial,sans-serif',x0=-114.9;
  const text=(c,s,x,y,px,k,wide,weight=600,font=sans)=>{c.fillStyle=k;c.textAlign="center";c.textBaseline="middle";c.font=`${weight} ${px}px ${font}`;c.fillText(s,x,y,wide);};
  const disc=(c,x,y,q,rim,fill)=>{c.fillStyle=rim;c.beginPath();c.arc(x,y,q,0,2*pi);c.fill();c.fillStyle=fill;c.beginPath();c.arc(x,y,q*.8,0,2*pi);c.fill();},noStop=(c,x,y,q)=>{disc(c,x,y,q,"#c8443f","#3f66b4");c.strokeStyle="#c8443f";c.lineWidth=q*.2;c.beginPath();c.moveTo(x-q*.6,y-q*.6);c.lineTo(x+q*.6,y+q*.6);c.stroke();};
  const permit=(c,w,y,h)=>{c.fillStyle="#e8e8e2";c.strokeStyle="#4a4f52";c.lineWidth=h*.02;c.beginPath();c.roundRect(w*.08,y,w*.84,h,h*.06);c.fill();c.stroke();["Except","with permit","有許可証者","不在此限"].forEach((t,i)=>text(c,t,w/2,y+h*(.15+.235*i),h*.19,"#34383a",w*.76));},priv=(c,w,y,h)=>{c.fillStyle="#2f62c4";c.beginPath();c.roundRect(w*.05,y,w*.9,h,h*.08);c.fill();text(c,"Private Road",w/2,y+h*.3,h*.32,"#fff",w*.8);text(c,"私家路",w/2,y+h*.7,h*.36,"#fff",w*.7);};
  const z0c=-13;m.plate=K.mat("#3a7cc0",.6,0);
  // Stainless pylon between the round column and the ribbed wall, under the beam.
  B(m.steel,x0-.05,x0+.28,.05,4.38,-1.75,-.75);
  // By the ribbed room: small blue plates too small to read, and the same no-stopping post as at the island (11).
  B(m.plate,x0+2.38,x0+2.44,1.2,1.7,-9.95,-9.62);B(m.plate,x0+.55,x0+.6,1.45,1.75,z0c-.2,z0c+.2);
  sign(.96,2,[x0-.07,3.05,-1.25],W,(c,w,h)=>{disc(c,w/2,h*.17,w*.36,"#d8453f","#d8453f");text(c,"FULL",w/2,h*.1,h*.07,"#fff",w*.5);text(c,"滿",w/2,h*.2,h*.12,"#fff",w*.5);disc(c,w/2,h*.5,w*.36,"#3aa0dc","#3aa0dc");text(c,"P",w/2,h*.505,h*.2,"#fff",w,700);noStop(c,w/2,h*.83,w*.35);},{px:230});
  sign(.96,1.15,[x0-.07,1.42,-1.25],W,(c,w,h)=>{permit(c,w,h*.03,h*.55);priv(c,w,h*.64,h*.32);},{px:230});
  // Steel guard rails along the island, a red hydrant at their end, yellow and black humps across the road.
  const guard=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.max(1,Math.round(l/2));for(const y of[.52,.72])bar(m.rib2,[p[0],y,p[1]],[q[0],y,q[1]],.07,.13);bar(m.rib2,[p[0],.62,p[1]],[q[0],.62,q[1]],.03,.26);for(let i=0;i<=n;i++){const x=p[0]+(q[0]-p[0])*i/n,z=p[1]+(q[1]-p[1])*i/n;B(m.rib2,x-.06,x+.06,.05,.8,z+.05,z+.17);}};
  m.rib2=K.mat("#7e878b",.5,.35);guard([-118.6,-2.2],[-112.4,-2]);guard([-110.6,-1.9],[-104.6,-1.9]);guard([-109,11.6],[-104.6,11.6]);street.hydrant(-119.4,-2.3,{y:.05,color:"red"});
  for(const x of[-108.6,-97.2])for(let i=0,z=-8.6;z<11.6;z+=.6,i++)B(i%2?m.fender:m.yellow,x-.2,x+.2,.03,.09,z,z+.58,ground);
  B(m.dark,-115.8,-115.5,.03,.04,-9.2,12,ground);
  // On the map only: a pale kerb that curves off to the brick footway.
  if(!viewer){const c=[];for(let i=0;i<=10;i++){const a=pi/2+i/10*pi/2;c.push([-116.2+3.6*Math.cos(a),8.8+4.6*Math.sin(a)-1]);}K.prism(m.concrete,[...c,[-119.8,13.2],[-116.2,13.2]],-.02,.14);}
  const pole=(x,z,h)=>post(m.rib2,x,0,h,z,.045);
  // Posts: the no-stopping disc with its plates, the headroom disc and the street name.
  for(const[x,z]of[[-118.2,5.2],[-116.1,-9.25]]){pole(x,z,3.5);sign(.62,.62,[x-.07,3.3,z],W,(c,w,h)=>noStop(c,w/2,h/2,w*.49),{px:200});sign(.62,.55,[x-.07,2.68,z],W,(c,w,h)=>permit(c,w*1,h*.02,h*.96),{px:240});sign(.86,.44,[x-.07,2.16,z],W,(c,w,h)=>priv(c,w,h*.02,h*.96),{px:220});}
  const [hx,hz]=viewer?[-124.2,6.15]:[-124.4,1.6];pole(hx,hz,viewer?4.1:3.3);if(viewer)sign(.75,.75,[hx-.07,3.7,hz],W,(c,w,h)=>{disc(c,w/2,h/2,w*.49,"#d06a6e","#dcdcd6");c.fillStyle="#7f97b4";c.fillRect(w*.26,h*.4,w*.32,h*.2);c.fillRect(w*.6,h*.46,w*.13,h*.14);for(const x of[.34,.5,.66]){c.beginPath();c.arc(w*x,h*.62,w*.045,0,2*pi);c.fill();}c.strokeStyle="#d06a6e";c.lineWidth=w*.09;c.beginPath();c.moveTo(w*.2,h*.2);c.lineTo(w*.8,h*.8);c.stroke();},{px:200});sign(.75,.75,[hx-.07,2.9,hz],W,(c,w,h)=>{disc(c,w/2,h/2,w*.49,"#d58688","#dfe0da");text(c,"3.5m",w/2,h/2,h*.27,"#b9bdba",w*.6,700);c.fillStyle="#b3b8b4";for(const s of[-1,1]){c.beginPath();c.moveTo(w*.4,h*(.5+s*.32));c.lineTo(w*.6,h*(.5+s*.32));c.lineTo(w*.5,h*(.5+s*.2));c.fill();}},{px:200});
  const sx=viewer?-122.6:-125.6,sz=viewer?6.55:4.65;for(const z of[sz-.35,sz+.35])pole(sx,z,2.85);B(m.rib2,sx-.08,sx-.04,2.35,2.85,sz-.65,sz+.65);sign(1.3,.5,[sx-.1,2.6,sz],W,(c,w,h)=>{c.fillStyle="#d9d9d4";c.fillRect(0,0,w,h);c.fillStyle="#54585a";c.beginPath();c.moveTo(w*.02,h/2);c.lineTo(w*.14,h*.05);c.lineTo(w*.98,h*.05);c.lineTo(w*.98,h*.95);c.lineTo(w*.14,h*.95);c.fill();text(c,"Chung Kong Road",w*.56,h*.3,h*.27,"#fff",w*.78);text(c,"中港道",w*.56,h*.7,h*.36,"#fff",w*.6);},{px:220});
  if(!viewer)return;
  // The rest stands on ground that belongs to the district on the map.
  const line=(p,o={})=>street.line(p,{y:.03,width:.12,...o});line([[-134,1.4],[-130,2.2],[-126,4.2],[-117,4.6]]);line([[-134,1.1],[-130,1.9],[-126,3.9],[-117,4.3]]);line([[-133,-8.2],[-133,1]]);line([[-122.4,-8.2],[-122.4,3.6]]);
  for(const s of[.45,.75])line([[-153,-15],[-146.3,-10.3+s],[-140,-8.9+s],[-128,-8.2+s],[-117,-8.8+s]],{color:"yellow"});line([[-144.3,7.2],[-140.2,17],[-137,24.4],[-131,32.2]],{color:"yellow"});
  {const t=sign(5.4,2.4,[-126.2,.035,.3],W,(c,w,h)=>text(c,"COACHES",w/2,h/2,h*.95,"rgba(224,223,216,.86)",w*.98,700),{g:ground,px:60});t.rotation.set(-pi/2,0,-pi/2);}
  // Yellow and black bollards along the coach bay.
  for(let i=0;i<6;i++){const x=-144.6+i*1.35,z=9.6+i*2.9;post(m.yellow,x,0,.75,z,.2,.09,8);for(const y of[.18,.48])post(m.fender,x,y,y+.12,z,.195-y*.14,.18-y*.14,8);post(m.fender,x,-.01,.05,z,.27);}
  // Sea side: low brick parapet, rail, lamps.
  for(const[x,z]of[[-149,-15.6],[-129.5,-10.2]])street.lamp(x,z,0,{y:.055,height:7.4,reach:1.2});
  // Finger post with a red plate and the step-free sign on the brick footway (2026-11-05).
  post(m.fender,-128.7,.1,2.6,8.8,.045);B(m.edge,-128.73,-128.67,1.95,2.12,8.2,9.3);B(m.edge,-128.73,-128.67,2.35,2.6,8.66,8.94);pole(-128.2,9.7,1.9);
  sign(.72,.24,[-128.27,1.75,9.85],W,(c,w,h)=>{c.fillStyle="#2f6db4";c.fillRect(0,0,w,h);c.strokeStyle="#fff";c.lineWidth=h*.1;c.beginPath();c.arc(w*.28,h*.6,h*.24,-.6,3.9);c.moveTo(w*.28,h*.18);c.lineTo(w*.28,h*.55);c.lineTo(w*.38,h*.55);c.moveTo(w*.55,h*.5);c.lineTo(w*.88,h*.5);c.moveTo(w*.76,h*.25);c.lineTo(w*.88,h*.5);c.lineTo(w*.76,h*.75);c.stroke();},{px:220});
  // Small kiosk with a yellow stripe; the operator's sign is left off.
  {const a=-140.6,b=-137.6,c=9.4,d=11.4;B(m.white,a,b,.1,2.5,c,d);B(m.white,a-.25,b+.25,2.5,2.85,c-.25,d+.25);B(m.yellow,a-.27,b+.27,2.55,2.66,c-.27,d+.27);B(m.dark,a-.02,a,1.05,2.2,c+.2,d-.2);B(m.dark,a+.5,b-.5,1.05,2.2,c-.02,c);B(m.steel,a+.4,b-.4,.98,1.04,c-.25,c);}
  // White hut with four yellow boards to the bus stops, copied from the photograph; mould, planters, water bottles.
  const X=-131,Z=19.4,L=5.3,H=2.5,yellow="#f2dc22",blue="#2d62b8",red="#d23b34";
  B(m.hut,X,X+2.5,.1,H,Z,Z+L);B(m.hutTop,X-.3,X+2.8,H,H+.16,Z-.3,Z+L+.3);B(m.white,X-.32,X+2.82,H+.12,H+.22,Z-.32,Z+L+.32);B(m.steel,X+2.5,X+2.56,.1,2.2,Z+2,Z+2.95);B(m.dark,X+2.5,X+2.56,1.2,1.9,Z+3.6,Z+4.6);
  const rows=[
    c=>{const{t}=c;t("機場",.5,.2,.075);t("Airport",.5,.27,.035);t("港珠澳大橋",.5,.38,.075);t("香港口岸",.5,.47,.075);t("HZMB HK Port",.5,.54,.035);t("乘坐",.27,.68,.065);c.tag("A11",.64,.68,.4,.12,red);},
    c=>{const{t}=c;t("山頂",.5,.19,.085);t("The Peak",.5,.27,.045);t("乘坐",.2,.38,.055);c.tag("1",.45,.39,.2,.1,blue);c.tag("720",.74,.39,.3,.1,blue);c.pill("於金鐘下車",.55);t("轉乘",.2,.72,.055);c.tag("15",.47,.72,.22,.1,blue);c.tag("X15",.76,.72,.28,.1,blue);},
    c=>{const{t}=c;t("淺水灣、赤柱",.5,.17,.08);t("Repulse Bay, Stanley",.5,.25,.04);t("乘坐",.2,.36,.055);c.tag("1",.45,.37,.2,.1,blue);c.tag("720",.74,.37,.3,.1,blue);c.pill("於金鐘下車",.53);c.tag("6",.2,.7,.22,.1,blue);c.tag("6X",.48,.7,.24,.1,blue);c.tag("260",.79,.7,.28,.1,blue);},
    c=>{const{t}=c;for(const[i,a,b]of[[0,"荃灣",["930","930X"]],[1,"深井、黃金海岸",["952"]],[2,"天水圍",["967","969"]],[3,"屯門",["962X"]]]){const y=.2+i*.17;t(a,.29,y,.06,.5);b.forEach((n,j)=>c.tag(n,(b.length>1?.64:.76)+j*.23,y,.21,.085,"#2f8468"));}}];
  // Mould that runs down from the planters and the roof, and the yellow coat showing where the white has peeled.
  sign(L-.04,H-.1,[X-.012,1.32,Z+L/2],W,(c,w,h)=>{const r=hk.rng(412);
    for(const[n,a,b]of[[26,0,.08],[45,.4,.62],[520,.715,.76]])for(let i=0;i<n;i++){const x=a>.7?w*((.88+1.18*(i%4))/L+(r()-.5)*(r()<.7?.17:.26)):w*r(),y=h*(a+(b-a)*r()),l=h*(.07+.22*r()*r()),q=w*(.0006+.0026*r()*r()),g=c.createLinearGradient(0,y,0,y+l),k=r()<.8?"92,108,26":"70,72,52";g.addColorStop(0,`rgba(${k},${.5+.45*r()})`);g.addColorStop(1,`rgba(${k},0)`);c.fillStyle=g;c.beginPath();c.moveTo(x-q,y);c.lineTo(x+q,y);const o=q*3*(r()-.5);c.lineTo(x+q*1.5+o,y+l*.45);c.lineTo(x+q*.6+o,y+l);c.lineTo(x-q*.7+o,y+l);c.lineTo(x-q*.6+o*.5,y+l*.5);c.fill();}
    for(let i=0;i<46;i++){const x=w*(r()<.12?r()*.05:r()),y=h*(.72+.28*Math.sqrt(r())),q=h*(.002+.007*r()*r());c.fillStyle=r()<.8?"rgba(206,154,44,.9)":"rgba(150,140,120,.8)";c.beginPath();for(let j=0;j<7;j++){const t=j/7*2*pi,d=q*(.5+r());c.lineTo(x+Math.cos(t)*d,y+Math.sin(t)*d*1.3);}c.fill();}
  },{px:200});
  rows.forEach((paint,i)=>{const z=Z+.88+i*1.18,feet=i%3===0;
    // A panel recessed in a frame of plaster, as on the hut.
    for(const[u,v,p,q]of[[-.53,-.44,.5,2.3],[.44,.53,.5,2.3],[-.53,.53,2.22,2.32],[-.53,.53,.42,.52]])B(m.hut,X-.09,X,p,q,z+u,z+v);B(m.steel,X-.05,X-.01,1.17,2.12,z-.39,z+.39);
    sign(.74,.92,[X-.07,1.65,z],W,(c,w,h)=>{c.fillStyle=yellow;c.fillRect(0,0,w,h);const t=(s,x,y,q,wide=.9)=>text(c,s,w*x,h*y,h*q,"#22262a",w*wide,700),box=(k,x,y,a,b)=>{c.fillStyle=k;c.fillRect(w*(x-a/2),h*(y-b/2),w*a,h*b);};
      box(blue,.5,.055,1,.11);text(c,"我想去  I want to go to...",w*.5,h*.055,h*.055,"#fff",w*.92);paint({t,tag:(s,x,y,a,b,k)=>{box(k,x,y,a,b);text(c,s,w*x,h*y,h*b*.8,"#fff",w*a*.9,700);},pill:(s,y)=>{c.fillStyle=red;c.beginPath();c.roundRect(w*.08,h*(y-.055),w*.84,h*.11,h*.05);c.fill();text(c,s,w*.5,h*y,h*.07,"#fff",w*.7,700);}});
      box(blue,.5,.915,1,.17);text(c,feet?"步行5分鐘到皇后街":"右方巴士站",w*(feet?.5:.38),h*.9,h*.07,"#fff",w*(feet?.92:.6),700);if(!feet){c.strokeStyle="#fff";c.lineWidth=h*.022;c.beginPath();c.moveTo(w*.72,h*.915);c.lineTo(w*.92,h*.915);c.moveTo(w*.84,h*.87);c.lineTo(w*.92,h*.915);c.lineTo(w*.84,h*.96);c.stroke();}},{px:540});
    K.hutGreens.push([z]);B(m.concreteDark,X-.3,X-.05,.76,.88,z-.4,z+.4);});
  {m.cap=K.mat("#2b2460",.5,0);const w=K.mat("#23588f",.08,.05,{transparent:true,opacity:.44,side:T.DoubleSide,depthWrite:true});// One outline turned: foot, three grooves, round shoulder, short neck.
    const shape=new T.LatheGeometry([[.10,0],[.132,.012],[.138,.04],[.138,.09],[.121,.105],[.138,.12],[.138,.18],[.121,.195],[.138,.21],[.138,.27],[.123,.285],[.137,.30],[.130,.335],[.108,.37],[.072,.395],[.036,.41],[.030,.425],[.030,.455]].map(p=>new T.Vector2(...p)),16);
    for(let i=0;i<18;i++){const z=Z+.2+i*.28,x=X-.24-.02*(i*7%3);emit(body,w,shape,x,.055,z,1,1,1,i*1.7);post(m.cap,x,.5,.545,z,.036,.036,10);}}
};
// The working ends of both piers, from photographs of 2025-03 and 2024-06: pipe rails and frames, boxes with doors,
// orange hydrant pipe, ropes, tyres.
window.SHUN_TAK.yards=K=>{
  const {T,hk,m,B,post,bar,viewer,emit,body}=K,rnd=hk.rng(51),orange=K.mat("#b5502e",.7,.05),pipe=K.mat("#a89f8f",.85,0),rope=K.mat("#a89c84",.95,0),up=viewer?-.9:.45;
  for(const[a,b,y,t,c,d]of K.units||[]){for(let x=a+.1;x<b-.5;x+=.95){for(const z of[c-.03,d+.03]){B(m.shade,x-.012,x+.012,y+.08,t-.08,z-.012,z+.012);B(m.rust,x+.7,x+.76,y+(t-y)*.5,y+(t-y)*.6,z-.02,z+.02);}}B(m.rust,a-.02,b+.02,y+.06,y+.15,c-.02,d+.02);B(m.unit,a-.06,b+.06,t,t+.05,c-.06,d+.06);}
  const frame=(xa,xb,za,zb,y,h,step)=>{for(let z=za;z<=zb+.01;z+=step){for(const v of[.55,1.1,h])bar(pipe,[xa,y+v,z],[xb,y+v,z],.05);B(pipe,xb-.03,xb+.03,y,y+h,z-.03,z+.03);for(let x=xa;x<=xb+.01;x+=.9+rnd()*.7)B(rnd()<.2?m.rust:pipe,x-.03,x+.03,y,y+h+(rnd()<.4?rnd()*1.1:0),z-.03,z+.03);}for(const x of[xa,xb])for(const v of[.55,1.1,h])bar(pipe,[x,y+v,za],[x,y+v,zb],.05);};
  frame(94,110,-107,-82,.35,2.2,2.5);frame(-108,-97,-108,-80,.35,2.2,2.8);frame(100,113,-198,-184,up,2.1,2);frame(-107,-98,-198,-176,up,2.1,5.5);
  for(const[p,q,z,y]of[[92,112,-103.2,.35],[-108,-96,-82.6,.35],[99,113.6,-199.4,up],[-106,-97,-179,up]]){bar(orange,[p,y+.45,z],[q,y+.45,z],.2);const n=Math.ceil((q-p)/3.1);for(let i=0;i<=n;i++){const x=p+(q-p)*i/n;bar(orange,[x,y,z],[x,y+.45,z],.14);post(orange,x,y+.45,y+.95,z,.13);}bar(orange,[q,y+.45,z],[q,y+.45,z+5],.16);bar(orange,[q,y,z+5],[q,y+.52,z+5],.16);}
  const ring=new T.TorusGeometry(.36,.09,8,18),tyre=new T.TorusGeometry(.42,.15,8,18),coil=new T.TorusGeometry(.4,.05,6,18);
  for(const[x,z,y]of[[97,-82.2,.35],[111,-93,.35],[-106,-84,.35],[-98.6,-104,.35],[114,-187,up],[101,-198.6,up],[-105,-182,up]])emit(body,orange,ring,x,y+1.05,z,1,1,1,.3);
  for(let j=0;j<16;j++){const e=j%4,x=e<1?93+rnd()*17:e<2?-108+rnd()*10:e<3?100+rnd()*12:-106+rnd()*8,z=e<2?-106+rnd()*24:-198+rnd()*16,y=e<2?.35:up;const g=new T.TorusGeometry(.38,.07,6,16);g.rotateX(Math.PI/2);for(const v of[.06,.17])emit(body,j%5?rope:m.blue,g,x,y+v,z,1,1,1,0);}
  // Ropes hang over the edge between the bollards.
  for(const[xa,xb,z,y]of[[92,112,-79.2,.2],[-108,-96,-79.2,.2],[98,112,-201.3,up-.1]])for(let x=xa;x<xb-3;x+=4.6){let p;for(let i=0;i<=8;i++){const t=i/8,q=[x+3.6*t,y-1.3*4*t*(1-t),z];if(p)bar(rope,p,q,.05);p=q;}}
};
