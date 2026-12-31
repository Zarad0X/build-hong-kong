// Nathan Road from Middle Road to Cameron Road: what stands in the street, from the measurements in
// studio/districts/tst.views.json and the photographs listed in studio/districts/tst.md.
// s runs north from (13, 200), d is positive on the west (odd) side. The buildings are in tst-west, tst-east and tst-north.
(window.HK_STREET_FRONTS??={}).tst={origin:[13,200],along:[-.0678,-.9977],trade:"beauty",early:true,
cuts:Object.values(window.HK_TST_SIDES).flatMap(side=>side.cuts),
// The shrubs of the four planters, one beside another, some with bronze leaves (2022-07, 2022-12, 2023-02): [x, y, z, width, height, bronze].
shrubs:Object.values(window.HK_TST_SIDES).flatMap(side=>side.shrubs??[]).concat([97.3,98.5,99.7,100.8].map((s,i)=>[13+s*-.0678-11.6*.9977,.55,200+s*-.9977+11.6*.0678,1.5,.85+.15*(i%2),0]),[[41,98,0,.6,.56,.95],[139,179,0,.5,.56,1.05],[181,214,-.3,.45,.56,1.2],[216,280,0,.5,.7,1.1],[317,402,-.05,.6,.7,1.15]].flatMap(([a,b,mid,half,y,every])=>{
  const out=[];for(let s=a,i=0;s<b;i++){const r=k=>{const v=Math.sin(s*12.9898+k*78.233)*43758.5453;return v-Math.floor(v);},d=mid+(r(1)-.5)*half;
    out.push([13+s*-.0678+d*-.9977,y,200+s*-.9977+d*.0678,.8+.55*r(2),.55+.6*r(3),r(4)<.17?1:0]);s+=every*(.55+.9*r(5));}
  return out;})),
make(kit){
  const {front,street,odd,even,letter,rand,pipe}=kit,PI=Math.PI,LATIN={latin:true};
  const pick=a=>a[Math.floor(rand()*a.length)],kerb=(side,s)=>side==="odd"?odd(s):even(s);
  // A frame `wide` metres across whose w looks along `turn`: 0 north, PI south, PI/2 west, -PI/2 east.
  const facing=(s,d,turn,wide=1)=>{const c=Math.cos(turn),n=Math.sin(turn);return front(s+n*wide/2,d-c*wide/2,s-n*wide/2,d+c*wide/2);};
  const range=(a,b,step,f)=>{for(let s=a;s<b-.01;s+=step)f(s,Math.min(b,s+step));};
  for(const side of Object.values(window.HK_TST_SIDES))side.make(kit);

  // ==== Paint on the road (2022-12, 2023-02, 2026-01). ====
  const WHITE="d6d4cc",YELLOW="d8991d",AMBER="cf9a26";
  // The whole junction with Peking Road is one crossing: seven stripes along the street on the west, six on the east, and in the
  // mouth of Peking Road five that lie along that road; one yellow line follows the corner (2023-02, from the top of a bus).
  for(let i=0;i<7;i++){range(110,133,7.7,(a,b)=>{street.line(a,.95+i*1.03,b,.95+i*1.03,YELLOW,.45);if(i<6)street.line(a,-2.1-i*1.03,b,-2.1-i*1.03,YELLOW,.45);});if(i<5)range(10.6+Math.abs(i-2)*.5,18.6,4,(a,b)=>street.line(118.3+i*1.03,a,118.3+i*1.03,b,YELLOW,.45));
    for(const side of [1,-1])street.line(286,side*(1.05+i*1.0),295,side*(1.05+i*1.0),YELLOW,.45);}
  for(let d=9.2;d<19;d+=1.05)street.line(304.2,d,312.8,d,YELLOW,.45);
  [[111.2,6.9],[112.5,7.1],[114.3,7.9],[115.5,9.2],[116.6,11.1],[117.3,13.4]].forEach((q,i,all)=>{if(i)street.line(...all[i-1],...q,AMBER,.11);});
  for(const [s,a,b] of [[108.6,.6,7.3],[283.4,.9,7.0],[137,-7.5,-1.1],[296.6,-7.6,-.8],[314.6,-7.9,-.9]])street.line(s,a,s,b,WHITE,.2);
  { // The box with Humphreys Avenue and Haiphong Road.
    const [a,b,y0,y1]=[301,311,-7.5,7],w=b-a,h=y1-y0;for(const q of [[a,y0,b,y0],[b,y0,b,y1],[b,y1,a,y1],[a,y1,a,y0]])street.line(...q,AMBER,.2);
    for(const dir of [1,-1])for(let k=-h+2;k<w;k+=2.6){const s0=Math.max(0,k),s1=Math.min(w,k+h);if(s1-s0<.6)continue;const f=s=>dir>0?y0+(s-k):y1-(s-k);street.line(a+s0,f(s0),a+s1,f(s1),AMBER,.13);}
  }
  const runs=[[-20,111],[136,284],[314,404]];
  for(const [a,b] of runs){
    // Lanes: long marks before a crossing, short ones elsewhere; the edge of the bus bays in short dashes.
    range(a+2,b-1,6,s=>{for(const [d,near] of [[4.2,b-s<34],[-4.4,s-a<34]])street.line(s,d,Math.min(b-1,s+(near?4:2)),d,WHITE,.11);});
    range(a,b,8,(p,q)=>{for(const [k,twice] of [[odd,0],[even,1]])for(const x of twice?[.32,.56]:[.35]){const sign=k===odd?-1:1;street.line(p,k(p)+sign*x,q,k(q)+sign*x,AMBER,.1);}});
  }
  for(const [a,b,d] of [[-18,84,7.35],[207,281,7.3],[324,402,7.3],[35,71,-7]])range(a,b,2.2,s=>street.line(s,d,s+1.1,d,WHITE,.14));
  // The island in the drive before the Cultural Centre has a yellow broken edge; an arrow points west (2021-07-22).
  { // Long narrow bricks inside a pale kerb, broken yellow on the kerb itself.
    const isle=[[-109.08,-41.7],[-110.05,-48.65],[-110.92,-54.81],[-111.53,-60.08],[-112.31,-63.83],[-112.4,-64.36],[-112.59,-64.7],[-112.86,-64.91],[-113.18,-64.94],[-113.46,-64.8],[-113.67,-64.5],[-113.76,-64.19],[-113.73,-63.64],[-113.33,-59.95],[-112.67,-54.69],[-111.9,-48.53],[-110.97,-41.57]],edge=(q,w)=>q.map(([s,d],i)=>{const [a,b]=[q[(i+q.length-1)%q.length],q[(i+1)%q.length]],n=[-(b[1]-a[1]),b[0]-a[0]],l=Math.hypot(...n)||1;return [s+n[0]/l*w,d+n[1]/l*w];});
    const c=isle.reduce(([a,b],[s,d])=>[a+s/isle.length,b+d/isle.length],[0,0]),inward=Math.hypot(edge(isle,.3)[2][0]-c[0],edge(isle,.3)[2][1]-c[1])<Math.hypot(isle[2][0]-c[0],isle[2][1]-c[1])?1:-1,inner=edge(isle,.3*inward);
    isle.forEach((p,i)=>{const j=(i+1)%isle.length,q=isle[j],F=inward>0?front(...q,...p):front(...p,...q);F.plane(0,F.L,0,.13,0,{colour:"a9a498",kind:"stone",dirt:.6});street.area([p,q,inner[j],inner[i]],"aaa599",{kind:"stone",y:.13,dirt:.5});
      const n=Math.max(1,Math.round(F.L/.55)),f=t=>p.map((v,k)=>v+(q[k]-v)*t+(inner[i][k]-v)*.3),g=t=>p.map((v,k)=>v+(q[k]-v)*t+(inner[i][k]-v)*.7);for(let k=0;k<n;k++)street.area([f(k/n),f((k+.6)/n),g((k+.6)/n),g(k/n)],YELLOW,{kind:"mark",y:.136});});
    for(let i=0;i<4;i++)street.area([inner[i],inner[i+1],inner[inner.length-2-i],inner[inner.length-1-i]],pick(["8d877d","928c81"]),{kind:"tile",y:.13,dirt:.5});
    street.area(inner.slice(4,-4),"8d877d",{kind:"tile",y:.13,dirt:.5});
  }
  street.line(-108.26,-59.1,-108.16,-56.2,WHITE,.16);
  const words=(s,d,turn,list,w=2.4,l=2.3)=>list.forEach((t,i)=>street.mark(s+(turn?-1:1)*i*(l+.6),d,turn,w,l,(c,pw,ph)=>{c.save();c.scale(1,ph/pw/(t.length>3?.42:.5));letter(c,pw,pw*(t.length>3?.42:.5),[t,.5,.5,.92,"#d9d7cf",{latin:/[A-Z]/.test(t),weight:700}]);c.restore();}));
  for(const [s,d,turn] of [[70,9.4,PI],[30,9.4,PI],[232,9.2,PI],[252,9.2,PI],[272,9.0,PI],[348,9.3,PI],[370,9.3,PI],[390,9.2,PI],[48,-8.4,0]])words(s,d,turn,["BUS","STOP"]);
  for(const s of [356,382])words(s,5.7,PI,["巴士站","專用"],2.6,3);words(337.2,8.3,PI,["巴士站"],3,2.8);
  const arrow=(s,d,turn,left)=>street.mark(s,d,turn,1.5,4.6,(c,w,h)=>{c.fillStyle=c.strokeStyle="#d9d7cf";c.fillRect(w*.42,h*.3,w*.16,h*.68);c.beginPath();c.moveTo(w*.5,0);c.lineTo(w*.78,h*.32);c.lineTo(w*.22,h*.32);c.fill();if(left){c.lineWidth=w*.15;c.beginPath();c.moveTo(w*.5,h*.72);c.lineTo(w*.22,h*.56);c.stroke();c.beginPath();c.moveTo(0,h*.5);c.lineTo(w*.34,h*.42);c.lineTo(w*.26,h*.66);c.fill();}});
  for(const s of [92,70])arrow(s,5.7,PI,true),arrow(s,2.6,PI,false);for(const s of [262,240])arrow(s,5.6,PI,true),arrow(s,2.6,PI,false);
  for(const s of [156,178,334])arrow(s,-2.7,0,false),arrow(s,-6,0,false);
  for(const [s,d] of [[61,3.4],[87.5,5.1],[119,-3.2],[131,2.2],[163,-5.2],[209,3.1],[247,5.4],[290.5,-2.4],[343,2.6]])street.cover(s,d,.75,.6);

  // ==== Between the carriageways. ====
  // A planter: its two long sides, earth, bushes and leaves. `dark` is the low black wall of the south, otherwise pale precast
  // blocks two metres long with leaning faces (2022-07, 2026-01).
  function planter(s0,s1,w,e,{dark=false,top=dark?.72:.86,flowers=false}={}){
    const C=front(s1,0,s0,0),D=front(s0,0,s1,0),L=C.L;   // C looks west, D east
    for(const [F,face,mirror] of [[C,w,1],[D,-e,0]]){
      if(dark){F.box(0,L,0,top,face-.14,face,{colour:"3a3d3e",kind:"stone",dirt:.7});for(let u=6;u<L;u+=6)F.plane(u-.012,u+.012,.02,top,face+.004,{colour:"0f1010",small:true});}
      else for(let u=0;u<L-.4;u+=2){const b=Math.min(L,u+2)-.025;F.slope(u,b,.10,face,top-.12,face-.13,{colour:pick(["a5a39b","9d9b93","aeaca3"]),kind:"stone",dirt:.65});F.box(u,b,top-.12,top,face-.3,face-.10,{colour:"b0aea5",kind:"stone",dirt:.5});F.box(u,b,0,.10,face-.2,face+.02,{colour:"8b8981",kind:"stone",dirt:1});}
    }
    for(const F of [facing(s0,(w+e)/2,PI,w-e),facing(s1,(w+e)/2,0,w-e)])F.box(0,F.L,0,top,-.16,0,{colour:dark?"3a3d3e":"a29f97",kind:"stone",dirt:.7});
    C.box(.1,L-.1,.4,top-.14,e+.1,w-.1,{colour:"4a3c2e",kind:"plaster",skip:"bflru",dirt:.8});
    // Earth with tufts of grass, the shrubs come with the trees (`shrubs` below).
    const m=(w+e)/2,deep=w-e;C.leaves(.2,L-.2,top-.16,m,{high:.16,wide:deep*.8,n:Math.round(L*9),size:1,tones:["4a5a33","5b6b3c","3b4a2b","6b6a45"]});
    if(flowers)C.leaves(.2,L-.2,top+.1,m,{high:.35,wide:(w-e)*.75,n:Math.round(L*1.2),size:.75,tones:["b3202a","c93a3e","a3222e"]});
  }
  planter(40,99,1,-1,{dark:true});{const F=front(40,1,38,0),G=front(38,0,40,-1);for(const f of [F,G])f.box(0,f.L,0,.72,-.12,0,{colour:"3a3d3e",kind:"stone",dirt:.7});}
  planter(138,180,.9,-.9,{dark:true});planter(180,215,.5,-1.1,{dark:true});planter(215,281,.9,-.9);planter(316,403,1,-1.1,{flowers:true});
  // Galvanised rails with dark green posts where the planter stops short of the crossing, and the fence south of Middle Road.
  const rail=(points,{post="2c4238",tube="a9adab",h=1.05}={})=>{
    for(let i=0;i+1<points.length;i++){const [a,b]=[points[i],points[i+1]],F=front(...a,...b),n=Math.max(2,Math.round(F.L/.14));for(const v of [h,.12])F.pipe([[0,v,0],[F.L,v,0]],.022,{colour:tube,kind:"metal"});for(let k=1;k<n;k++)F.pipe([[F.L*k/n,.12,0],[F.L*k/n,h,0]],.008,{colour:tube,sides:3,kind:"metal"});}
    for(const p of points){const F=facing(...p,0);F.pipe([[.5,0,0],[.5,h+.12,0]],.05,{colour:post,sides:10,cap:true});}};
  const line=(a,b,d,n=Math.max(1,Math.round(Math.abs(b-a)/2)))=>Array.from({length:n+1},(_,i)=>{const s=a+(b-a)*i/n;return [s,typeof d==="function"?d(s):d];});
  rail(line(99.3,108.6,.7));rail(line(99.3,108.6,-.7));rail(line(281.4,284.6,0));rail(line(-20,13,0));rail(line(312.9,315.6,0));
  // Twin lamps, white and tapering, 12 m, an arm over either carriageway. Those at 93, 147, 291, 325.5 and 351 are placed from
  // where they stand in eight photographs; the others keep the spacing where no photograph shows the middle of the road empty.
  for(const s of [-5,42.5,93,147,191,325.5,351,394,291]){const F=facing(s,0,0),white={colour:"d8dbd8",sides:10,kind:"paint",dirt:.25};
    F.pipe([[.5,0,0],[.5,1.3,0]],.14,white);F.pipe([[.5,1.3,0],[.5,11.9,0]],[.11,.055],white);for(const k of [1,-1]){F.pipe([[.5,11.6,0],[.5+k*1.0,12.05,0],[.5+k*2.0,12.2,0]],.035,white);F.box(k>0?2.4:-2.05,k>0?3.05:-1.4,12.14,12.26,-.13,.13,{colour:"c3c7c4",kind:"metal",skip:"",small:true});}}
  // Before Carnarvon Road an older one in dark green with two glass globes under curled arms (2017-06; the same kind stood by
  // Humphreys Avenue in 2021-12).
  {const F=facing(260.4,0,0),g={colour:"2c3f3a",kind:"paint",sides:10,dirt:.2};F.pipe([[.5,0,0],[.5,1.5,0]],.12,g);F.pipe([[.5,1.5,0],[.5,11.6,0]],[.085,.05],g);F.pipe([[.5,11.6,0],[.5,12,0]],[.05,.015],g);
    for(const k of [1,-1]){F.pipe([[.5,11.1,0],[.5+k*.45,11.75,0],[.5+k*.85,11.9,0],[.5+k*1.12,11.75,0],[.5+k*1.15,11.55,0]],.028,g);F.pipe([[.5+k*1.15,11.6,0],[.5+k*1.15,11.42,0],[.5+k*1.15,11.3,0]],[.10,.26],g);F.pipe([[.5+k*1.15,11.3,0],[.5+k*1.15,11.05,0]],[.26,.24],{colour:"d9d8cb",kind:"lamp",sides:12});F.pipe([[.5+k*1.15,11.05,0],[.5+k*1.15,10.88,0]],[.24,.09],{colour:"cfcec0",kind:"lamp",sides:12,cap:true});}}
  // Signals (2022-07 to 2026-01): on both kerbs and in the middle, one head for drivers and one across the street for people.
  const signal=(s,d,turn,men)=>{const side=d>2?"odd":d<-2?"even":null;if(side)street.post(side,s,Math.abs(d-kerb(side,s)),3.7,"6a7072");else{const F=facing(s,d,0);F.pipe([[.5,0,0],[.5,3.7,0]],.05,{colour:"6a7072",sides:8,cap:true});}
    if(turn!==null)street.signal(s,d,turn,{lit:"green"});for(const t of men)street.signal(s,d,t,{v:2.3,man:true,lit:"red"});const F=facing(s,d,men[0]??0);F.box(.42,.58,.95,1.25,.05,.17,{colour:"d8a51c",kind:"paint",skip:"",small:true});};
  signal(113.4,8.7,PI,[-PI/2]);signal(109.7,-1.3,PI,[PI/2]);signal(115.6,-.4,PI,[PI/2]);facing(119.4,-.3,0).pipe([[.5,0,0],[.5,1,0]],.065,{colour:"1d302b",sides:10,cap:true});signal(111,-8.3,null,[PI/2]);signal(136.4,8.2,null,[-PI/2]);signal(136.4,0,0,[-PI/2]);signal(136.4,-8.6,0,[PI/2]);
  signal(284.4,7.9,PI,[-PI/2]);signal(284.9,0,PI,[PI/2]);signal(297.2,-8.6,0,[PI/2]);signal(297,0,0,[-PI/2]);signal(313.6,0,0,[]);signal(314.4,-8.7,0,[]);

  // ==== The kerbs. ====
  const GREEN="1d302b",posts=(side,a,b,step)=>range(a,b,step,s=>street.bollard(side,s,.35,1.0,GREEN));
  posts("odd",72,84,1.9);posts("odd",100,111,1.9);posts("even",139,168,2.4);posts("even",256,268,2.4);
  rail(line(86.5,99.5,s=>odd(s)+.35));rail(line(374.5,388,s=>even(s)-.35));
  { // Park side: green-black posts two metres apart with a knob, thin rails between, and in the middle of every panel a square
    // held by four short bars (2026-01).
    const p=line(315.5,332.4,s=>odd(s)+.35,9),o={colour:"4a4440",kind:"metal",small:true,dirt:.5,skip:""},g={colour:"1a2624",sides:10};
    for(const q of p){const F=facing(...q,0);F.pipe([[.5,0,0],[.5,1.16,0]],.055,g);F.pipe([[.5,1.16,0],[.5,1.19,0]],.035,g);F.pipe([[.5,1.19,0],[.5,1.26,0]],.058,{...g,cap:true});}
    for(let i=0;i+1<p.length;i++){const F=front(...p[i],...p[i+1]),L=F.L,m=L/2,bar=(a,b,c,e)=>F.box(a,b,c,e,-.013,.013,o);
      for(const v of [.12,.9,1.05])bar(.07,L-.07,v,v+.026);for(const k of [-1,1]){const u=m+k*(m-.1);bar(u-.012,u+.012,.05,1.07);const q=m+k*m*.48;bar(q-.012,q+.012,.12,.92);const e=m+k*.15;bar(e-.012,e+.012,.4,.72);bar(Math.min(e,q),Math.max(e,q),.55,.574);for(const x of [m+k*m*.24,m+k*m*.72])bar(x-.012,x+.012,.92,1.05);for(const v of [.32,.7])bar(Math.min(u,q),Math.max(u,q),v,v+.024);}
      for(const v of [.4,.7])bar(m-.15,m+.15,v,v+.024);bar(m-.012,m+.012,.12,.4);bar(m-.012,m+.012,.72,.92);}
    // The pole at the end of it, on a green foot like a bell, with two yellow boards of small print that cannot be read.
    const F=facing(333,odd(333)+.45,PI/2),c={colour:"2f4a45",sides:14,kind:"stone"};F.pipe([[.5,0,0],[.5,.3,0],[.5,.46,0],[.5,.52,0]],[.27,.10],c);F.pipe([[.5,.5,0],[.5,2.3,0]],.035,{colour:"22302e",sides:8});
    for(const [a,b] of [[.95,1.5],[1.62,2.12]]){F.box(.42,.58,a,b,-.05,.05,{colour:"d6cf2a",kind:"paint",small:true,skip:"",dirt:.4});for(const k of [.46,.52])F.plane(k-.012,k+.012,a+.05,b-.05,.054,{colour:"3a3c2a",small:true});}
  }
  street.name("odd",104.5,.9,PI/2,["Nathan Road","彌敦道","35-23","63-35"]);street.name("odd",316,.9,PI/2,["Nathan Road","彌敦道","213-101","101-35"]);
  street.name("even",376,.9,-PI/2,["Nathan Road","彌敦道","74-80","82-96"]);
  const nameAt=(s,d,turn,words)=>{const side=d>0?"odd":"even";street.name(side,s,Math.abs(d-kerb(side,s)),turn,words);};
  nameAt(373.9,-17.5,PI,["Cameron Road","金馬倫道","","3-5"]);nameAt(256.6,-17,PI,["Carnarvon Road","加拿分道","12-2",""]);nameAt(300.6,-14.6,0,["Humphreys Avenue","堪富利士道","12-2A",""]);nameAt(314.4,14,PI,["Haiphong Road","海防道","",""]);
  // Finger posts: a black pole, a red disc, plates of plum, magenta and dark blue; only what can be read is written.
  const finger=(side,s,tones)=>{street.post(side,s,1.1,3.5,"1c1e20");const d=kerb(side,s)+(side==="odd"?1:-1)*1.1,F=facing(s,d,PI);F.pipe([[.5,3.55,-.02],[.5,3.55,.03]],.17,{colour:"a32035",sides:16,cap:true});tones.forEach((c,i)=>{const k=i%2?-1:1,G=facing(s,d,i%3?PI:PI/2);G.box(k>0?.54:-.42,k>0?1.42:.46,2.95-i*.26,3.17-i*.26,-.02,.02,{colour:c,kind:"paint",skip:"",small:true});});};
  finger("even",299.6,["8d2440","8d2440","7c2039","8d2440"]);finger("even",372.6,["9a2350","23345f","9a2350"]);finger("odd",112.6,["9a2350","23345f","9a2350"]);
  const hydrant=(side,s)=>{const F=facing(s,kerb(side,s)+(side==="odd"?.9:-.9),0),o={colour:"a01f1c",sides:12,kind:"paint",dirt:.35};F.pipe([[.5,0,0],[.5,.09,0]],.17,o);F.pipe([[.5,.09,0],[.5,.62,0]],.105,o);F.pipe([[.5,.6,0],[.5,.72,0],[.5,.8,0]],[.15,.09],{...o,cap:true});F.pipe([[.26,.5,0],[.74,.5,0]],.06,{...o,cap:true});F.pipe([[.5,.38,0],[.5,.38,.22]],.075,{...o,cap:true});};
  hydrant("even",374);hydrant("odd",327);
  street.bin("even",299,1.9,-PI/2);
  {const F=facing(102.6,odd(102.6)+1,PI/2);F.box(.1,.9,.02,1.25,-.21,.21,{colour:"8b908d",kind:"metal",skip:"",dirt:.6});}   // the control box of the signals
  { // The pillar box of Nathan Road, no. 28: green drum with a purple band.
    const F=facing(278.2,odd(278.2)+1.0,PI/2),o={sides:18,kind:"paint",dirt:.25};F.pipe([[.5,0,0],[.5,.14,0]],.25,{...o,colour:"3a2c56"});F.pipe([[.5,.14,0],[.5,1.35,0]],.225,{...o,colour:"1f6b46"});F.pipe([[.5,1.35,0],[.5,1.42,0],[.5,1.5,0]],[.26,.2],{...o,colour:"1f6b46",cap:true});F.box(.34,.66,1.12,1.17,.18,.235,{colour:"0d0f0e",small:true});}

  // ==== Bus stops. Red discs and yellow plates on their poles, a box for the timetable at waist height; the operators'
  // emblems are not drawn, numbers and names only as read (2023-02, 2023-03). ====
  const board=(s,d,k,v,w,h,draw)=>{for(const t of [0,PI]){const F=facing(s,d,t);F.sign(.5-w/2,.5+w/2,v,v+h,{w:.045,deep:.012,ground:null,draw,px:150});}};
  const paper=(c,w,h,back,ink,n)=>{c.fillStyle=back;c.fillRect(0,0,w,h);c.fillStyle=ink;for(let i=0;i<n;i++)c.fillRect(w*.1,h*(.12+.8*i/n),w*(.45+.35*((i*37)%10)/10),h*.35/n);};
  function stop(side,s,type,text){
    street.post(side,s,.75,3.0,"9da2a0");const d=kerb(side,s)+(side==="odd"?.75:-.75),F=facing(s,d,PI);
    if(type==="red"){
      F.pipe([[.5,2.65,-.03],[.5,2.65,.03]],.34,{colour:"b5202a",sides:26,cap:true,kind:"paint"});F.pipe([[.5,2.65,.03],[.5,2.65,-.03]],.34,{colour:"b5202a",sides:26,cap:true,kind:"paint"});
      board(s,d,0,2.33,.64,.64,(c,w,h)=>{c.fillStyle="#f1efe9";c.fillRect(w*.13,h*.26,w*.74,h*.40);if(text?.routes)text.routes.forEach((r,i)=>letter(c,w,h,[r,.23+.18*(i%4),.33+.105*Math.floor(i/4),.085,"#1b1b1b",{latin:true,weight:600}]));else for(let i=0;i<8;i++){c.fillStyle="#3a3836";c.fillRect(w*(.18+.18*(i%4)),h*(.33+.16*Math.floor(i/4)),w*.12,h*.07);}if(text?.name){letter(c,w,h,[text.name,.5,.76,.10,"#f4efe6",{weight:700}]);letter(c,w,h,[text.english,.5,.86,.05,"#f4efe6",LATIN]);}});
      F.box(.28,.72,.75,1.55,-.12,.12,{colour:"b3222b",kind:"paint",skip:"",small:true});for(const t of [0,PI]){const G=facing(s,d,t);G.papers([[.32,.68,.82,1.48,"e9e7df",9]],.128);}
      if(text?.platform)board(s,d,0,1.68,.62,.56,(c,w,h)=>{c.fillStyle="#1c1c22";c.fillRect(0,0,w,h);c.fillStyle="#a31f2d";c.fillRect(0,h*.36,w,h*.2);letter(c,w,h,["尖沙咀轉車站",.42,.14,.17,"#fff",{weight:600}]);letter(c,w,h,["Tsim Sha Tsui BBI",.36,.28,.09,"#fff",LATIN]);letter(c,w,h,["月台",.2,.46,.13,"#fff",{weight:600}]);letter(c,w,h,["Platform",.7,.46,.1,"#fff",LATIN]);letter(c,w,h,[text.platform,.6,.77,.34,"#fff",{latin:true,weight:700}]);});
    }else{
      board(s,d,0,2.1,.5,.95,(c,w,h)=>{c.fillStyle="#e8b71b";c.fillRect(0,0,w,h);if(text?.name){letter(c,w,h,[text.name,.5,.10,.075,"#23324f",{weight:700}]);letter(c,w,h,[text.english,.5,.17,.045,"#23324f",LATIN]);}c.fillStyle="#1e4fa0";for(let i=0;i<3;i++){c.fillRect(w*.05,h*(.26+.23*i),w*.4,h*.13);if(text?.routes)letter(c,w,h,[text.routes[i],.25,.325+.23*i,.10,"#fff",{latin:true,weight:700}]);else{c.fillStyle="#f1efe9";c.fillRect(w*.14,h*(.30+.23*i),w*.2,h*.05);c.fillStyle="#1e4fa0";}c.fillRect(w*.52,h*(.29+.23*i),w*.4,h*.025);c.fillRect(w*.52,h*(.34+.23*i),w*.3,h*.02);}});
      F.box(.24,.76,.8,1.75,-.12,.12,{colour:"e0a817",kind:"paint",skip:"",small:true});for(const t of [0,PI]){const G=facing(s,d,t);G.papers([[.29,.71,.88,1.66,"f0eee6",10]],.128);}
    }
  }
  stop("odd",47.2,"red",{name:"尖沙咀中間道",english:"MIDDLE ROAD TSIM SHA TSUI",routes:["1","1A","2","3X","6","7","9","203C","208","260X","268B","269B"],platform:"N3"});
  stop("odd",64.1,"yellow",{name:"九龍酒店",english:"Kowloon Hotel  Nathan Road",routes:["50","N21","N21A"]});
  for(const [s,t] of [[12.1,"red"],[14.3,"yellow"],[244,"red"],[247,"red"],[250,"yellow"],[268,"red"],[356,"yellow"],[373,"red"],[379,"yellow"],[389,"red"]])stop("odd",s,t);
  for(const [s,t] of [[32.8,"red"],[37.3,"yellow"],[46.9,"red"],[400,"red"]])stop("even",s,t);
  { // The pole with the bus-to-bus notice by the park (2026-01): yellow disc on a cone of concrete.
    const F=facing(330.2,odd(330.2)+1.0,-PI/2);F.pipe([[.5,0,0],[.5,.35,0],[.5,.5,0]],[.24,.07],{colour:"8b9093",sides:14,kind:"stone"});F.pipe([[.5,.4,0],[.5,2.5,0]],.03,{colour:"9da2a0"});for(const k of [.03,-.03])F.pipe([[.5,2.35,-k],[.5,2.35,k]],.24,{colour:"e3a912",sides:22,cap:true});
    for(const t of [PI/2,-PI/2]){const G=facing(330.2,odd(330.2)+1.0,t);G.sign(.27,.73,2.12,2.58,{w:.035,deep:.01,ground:null,px:170,draw:(c,w,h)=>{letter(c,w,h,["清真寺",.5,.36,.19,"#a3341c",{weight:700}]);letter(c,w,h,["九巴優惠站",.5,.56,.16,"#a3341c",{weight:700}]);c.fillStyle="#a3341c";c.fillRect(w*.36,h*.74,w*.36,h*.05);c.beginPath();c.moveTo(w*.24,h*.765);c.lineTo(w*.4,h*.68);c.lineTo(w*.4,h*.85);c.fill();}});}}
  // Shelters by the mosque: green posts and beams, a low curved green roof, panels with changing pictures at the back.
  const shelter=(s0,s1,k=.7)=>{const F=front(s1,odd((s0+s1)/2)+k,s0,odd((s0+s1)/2)+k).L&&front(s0,odd((s0+s1)/2)+k+1.35,s1,odd((s0+s1)/2)+k+1.35),L=F.L,o={colour:"275c49",kind:"paint",dirt:.35,skip:""},n=Math.round(L/3.4);
    for(let i=0;i<=n;i++){const u=.1+(L-.2)*i/n;F.box(u-.05,u+.05,0,2.55,-.05,.05,o);F.box(u-.04,u+.04,2.42,2.54,-.35,1.3,o);}
    F.box(0,L,2.5,2.6,-.06,.06,o);const arc=[[-.5,2.5],[-.15,2.68],[.45,2.76],[1.05,2.68],[1.42,2.5]];for(let i=0;i<4;i++){const [w0,v0]=arc[i],[w1,v1]=arc[i+1];F.slope(0,L,v0,w0,v1,w1,{colour:"2f7058",kind:"metal",dirt:.5});F.box(0,L,Math.min(v0,v1)-.05,Math.min(v0,v1)-.04,w0,w1,{colour:"c9cdc6",skip:"tbflr",dirt:.4});}
    F.box(0,L,2.42,2.52,1.38,1.44,o);
    for(let i=0;i<n;i++){const a=.35+(L-.2)*i/n,b=a+2.6;F.box(a,b,.35,2.2,-.12,.06,{colour:"3b403d",kind:"metal",skip:"",small:true});F.sign(a+.08,b-.08,.45,2.1,{w:.06,deep:.01,ground:"dfe3e1",glow:.18,px:34,draw:(c,w,h)=>{const [p,q]=pick([["#c8352b","#f2d8b0"],["#1f5f8f","#dcebf0"],["#2f7a56","#f1ecd0"],["#e2a11d","#4a2c18"]]);c.fillStyle=q;c.fillRect(0,0,w,h);c.fillStyle=p;c.beginPath();c.arc(w*(.3+.4*rand()),h*.6,h*.34,0,7);c.fill();c.fillRect(w*.08,h*.1,w*.5,h*.09);c.fillRect(w*.08,h*.24,w*.34,h*.05);}});}
    F.box(.4,L-.4,.42,.48,.22,.5,{colour:"8f9491",kind:"metal",skip:"",small:true});};
  for(const [s,e] of [[338.4,356],[357,369],[379,388.5],[390,402]])shelter(s,e);   // from above, 2024; the third leaves the mosque's gate clear

  // ==== The station. ====
  // The operator's mark is not drawn.
  const label=(F,u0,u1,v0,v1,w,exit,{ground="17202b"}={})=>F.sign(u0,u1,v0,v1,{w,deep:.06,ground,glow:.35,px:110,draw:(c,pw,ph)=>{const r=exit?1-ph/pw:1;letter(c,pw,ph,["尖沙咀站",r*.5,.34,.42,"#fff",{weight:600}]);letter(c,pw,ph,["Tsim Sha Tsui Station",r*.5,.74,Math.min(.24,r*pw/ph*.075),"#fff",LATIN]);if(exit){c.fillStyle="#2f5f78";c.fillRect(pw-ph*.88,ph*.14,ph*.72,ph*.72);letter(c,pw,ph,[exit,1-.52*ph/pw,.5,.5,"#fff",{latin:true,weight:700}]);}}});
  // The way down behind a mouth: steps up from the pavement with yellow edges, a landing, then a flight that goes down between
  // lit walls under a sloping ceiling. The ground is flat, so the flight falls only from the landing to the pavement's level and
  // grows dark; from the street the landing's edge hides that. `roof` ends the ceiling early (exit E is open to the sky).
  const mouth=(F,u0,u1,top,deep,{wall="c39a52",steps=4,roof=0,lip=0,rails=u1-u0>3.2?1:0}={})=>{
    const o={kind:"room",dirt:.2},H=.15*steps,a=-.35-(steps-1)*.32,b=a-1.25,n=Math.max(4,Math.round((deep+b)/.3)),run=(deep+b)/n,y=i=>H-(H-.03)*i/n,sum=w=>1-.72*Math.max(0,(b-w)/(deep+b)),ceiling=w=>roof?top:w>b?top:top-(top-.95)*(b-w)/(deep+b);
    for(let i=0;i<steps;i++){const w=-.35-i*.32;F.box(u0,u1,.15*i,.15*(i+1),i===steps-1?b:w-.32,w,{colour:"8d8a82",kind:"stone",skip:"blru",dirt:.6});F.box(u0+.05,u1-.05,.15*(i+1),.15*(i+1)+.006,w-.05,w+.004,{colour:"c99a2e",kind:"paint",skip:"blru",small:true});}
    for(let i=0;i<n;i++){const w=b-i*run;F.box(u0,u1,0,y(i+1),w-run,w,{...o,colour:"7d7a72",light:.85*sum(w),skip:"bflru"});F.box(u0,u1,y(i+1),y(i+1)+.004,w-.06,w-.005,{...o,colour:"3c3a36",light:.8*sum(w),skip:"bflru",small:true});}
    for(let i=0,m=5;i<m;i++){const w=-deep*i/m,v=-deep*(i+1)/m,h=roof&&w<=-roof+.01?2.15:top;for(const [x,z] of [[u0-.02,u0],[u1,u1+.02]])F.box(x,z,0,h,v,w,{...o,colour:wall,light:.95*sum(w),skip:x<u0?"fbtul":"fbtur"});}
    F.box(u0,u1,0,roof?2.1:.95,-deep-.05,-deep,{...o,colour:"3b3934",light:.35,skip:"blrtu"});
    F.box(u0,u1,top,top+.02,roof?-roof:b,-lip,{...o,colour:"d9d6cb",light:.85,skip:"tbflr"});
    if(!roof){F.slope(u0,u1,.95,-deep,top,b,{...o,colour:"8b8880",light:.6});for(const k of [.12,.45]){const w=b-(deep+b)*k,v=ceiling(w)-.05;F.box(u0+.35,u1-.35,v-.05,v,w-.07,w+.07,{kind:"lamp",colour:"fff4dc",skip:"",small:true});}}
    F.box((u0+u1)/2-.5,(u0+u1)/2+.5,top-.05,top-.01,-.95,-.83,{kind:"lamp",colour:"fff4dc",skip:"",small:true});
    for(const u of [u0+.1,u1-.1,...rails?[(u0+u1)/2]:[]])for(const h of [.95,.6])F.pipe([[u,h,-.2],[u,h+H,a],[u,h+H,b],[u,h+.03,-deep+.3]],.022,{colour:"c3c6c4",kind:"metal",sides:5});};
  { // Exit E: a bronze hood with a stepped cornice on two ribbed posts, and a grey stone parapet behind (2022-07, 2023-02).
    const F=facing(86.6,11.6,PI,3.2),L=F.L,B={colour:"7d6c58",kind:"metal",dirt:.45,skip:""},deep=2.9;
    mouth(F,.35,L-.35,2.55,13.2,{wall:"a3978a",steps:4,roof:deep});
    for(const u of [.02,L-.34]){F.box(u,u+.32,0,2.75,-.32,0,{colour:"4f4336",kind:"metal",skip:""});for(let v=.2;v<2.6;v+=.085)F.box(u-.01,u+.33,v,v+.04,-.33,.015,{colour:"563c31",kind:"metal",small:true,skip:"b"});}
    F.box(0,L,2.55,2.78,-deep,.02,B);[[.30,2.78,2.94,"5f564a"],[.46,2.94,3.20,"7a6f60"],[.36,3.20,3.34,"877b6a"],[.12,3.34,3.52,"8f8473"]].forEach(([k,a,b,c])=>F.box(-k,L+k,a,b,-deep-.1,k+.05,{...B,colour:c}));label(F,.55,L-.42,2.56,2.92,.02,"E");
    for(const u of [0,L-.12])F.box(u,u+.12,0,2.55,-deep,-.32,{colour:"6d6257",kind:"metal",skip:""});
    // The parapet comes down in three steps to a planter with a hedge; pale slabs stand on the high part (2022-07).
    const G=front(89.4,10,101.4,10),stone={colour:"837d75",kind:"stone",dirt:.75,skip:""},step=[[0,5.2,2.55],[5.2,7.1,2.1],[7.1,12,1.05]];
    for(const [a,b,h] of step){G.box(a,b,0,h-.1,-.24,0,stone);G.box(a,b,h-.1,h,-.27,.03,{...stone,colour:"928b82"});}
    for(const [a,b,c,d] of [[1.0,1.75,.55,2.0],[3.0,3.6,.55,2.0],[3.6,4.5,.55,.98],[3.6,4.5,1.6,2.0]])G.box(a,b,c,d,0,.035,{colour:"b3aea4",kind:"stone",dirt:.4});
    G.foot(.8);{const B=front(101.4,13.2,89.4,13.2);for(const [a,b,h] of step)B.box(12-b,12-a,0,h,-.24,0,stone);B.foot(.8);}
    const H=facing(101.4,11.6,0,3.2);H.box(0,H.L,0,1.05,-.25,0,stone);
  }
  // The other mouths are one design (2020-06, 2022-07, 2022-08, 2022-10): a shed of brushed steel whose roof turns up into a lip
  // over the pavement, two round posts with red rings, sides of pale panels over steel with a yellow band. `s`, `d` is the middle
  // of the mouth, `turn` the way it looks, `W` its width, `deep` the length behind it.
  function shed(s,d,turn,W,deep,name,{slant=false}={}){
    const F=facing(s,d,turn,W),c=Math.cos(turn),n=Math.sin(turn),at=(u,w)=>[s+c*w-n*(u-W/2),d+n*w+c*(u-W/2)],steel={colour:"c3c6c7",kind:"metal",dirt:.18},out=.16,top=3.36;
    mouth(F,.36,W-.36,2.45,Math.min(deep-.2,9.5),{lip:.43});
    // The roof: flat to the mouth, then a curved underside up to the lip.
    const under=[[-deep-.1,2.72],[.5,2.72],[.95,2.79],[1.32,2.94],[1.6,3.12],[1.76,3.33]];
    F.box(-out,W+out,2.72,2.73,-deep-.1,.5,{...steel,colour:"a9acac",skip:"tbflr"});for(let i=1;i+1<under.length;i++){const [w0,v0]=under[i],[w1,v1]=under[i+1];F.slope(-out,W+out,v0,w0,v1,w1,steel);}
    F.box(-out,W+out,top-.01,top,-deep-.1,1.77,{...steel,skip:"bflru"});F.box(-out,W+out,2.72,top,-deep-.12,-deep-.1,{...steel,skip:"ftulr"});
    for(const side of [1,0]){const G=side?front(...at(W+out,1.8),...at(W+out,-deep-.1)):front(...at(-out,-deep-.1),...at(-out,1.8)),l=G.L,x=w=>side?1.8-w:l-1.8+w;
      for(let i=0;i+1<under.length;i++){const [w0,v0]=under[i],[w1,v1]=under[i+1],q=side?[[x(w1),v1],[x(w0),v0],[x(w0),top],[x(w1),top]]:[[x(w0),v0],[x(w1),v1],[x(w1),top],[x(w0),top]];G.slab(q,-.02,0,{...steel,colour:"b4b8b9"});}
      for(let w=-deep+1.4;w<.4;w+=1.5)G.plane(x(w)-.008,x(w)+.008,2.72,top,.006,{colour:"6d7072",small:true});G.plane(Math.min(x(.5),x(-deep)),Math.max(x(.5),x(-deep)),2.98,2.995,.006,{colour:"85898a",small:true});}
    for(const u of [W*.27,W*.73])F.pipe([[u,2.75,.7],[u,2.715,.7]],.13,{colour:"fff2d6",kind:"lamp",sides:12,cap:true});
    // The sides, from the post at the mouth to the back.
    for(const side of [1,0]){const G=side?front(...at(W,0),...at(W,-deep)):front(...at(0,-deep),...at(0,0)),l=G.L,x=w=>side?-w:l+w,box=(w0,w1,v0,v1,o)=>G.box(Math.min(x(w0),x(w1)),Math.max(x(w0),x(w1)),v0,v1,-.12,o.w??0,{skip:"b",...o});
      box(0,-1.7,.12,2.72,steel);box(-1.7,-deep,.12,.98,{colour:"6d7071",kind:"metal",dirt:.4});box(-1.7,-deep+1.3,.98,2.72,{colour:"cfd3d3",kind:"panel",dirt:.25});box(-deep+1.3,-deep,.98,2.72,{colour:"8a8e8f",kind:"grille",uv:null});box(0,-deep,0,.12,{colour:"3a3c3d",kind:"stone",w:.02});
      if(slant){const m=side?-1.7:-1.7,y0=x(m),y1=x(m-3.4),lo=[[y0,.98],[y0+(y1-y0)*.42,.98],[y1,2.7],[y0+(y1-y0)*.58,2.7]],q=side?lo:[lo[1],lo[0],lo[3],lo[2]];G.slab(q,0,.008,{colour:"d9ae35",kind:"paint",dirt:.2});}
      else{box(-1.7,-deep+1.3,.98,1.42,{colour:"d6a62a",kind:"paint",dirt:.2,w:.006});box(-1.7,-deep+1.3,1.42,1.62,{colour:"a3a7a8",kind:"paint",dirt:.2,w:.006});}
      for(let w=-.42;w>-1.7;w-=.42)G.plane(x(w)-.006,x(w)+.006,.12,2.72,.005,{colour:"8b8f90",small:true});for(let w=-1.7;w>-deep;w-=1.8)G.plane(x(w)-.01,x(w)+.01,.12,2.72,.012,{colour:"5d6163",small:true});G.foot(.6);}
    const R=facing(s-c*deep,d-n*deep,turn+PI,W);R.box(0,W,0,2.72,-.1,0,{...steel,colour:"9a9d9e",skip:"b"});
    // Posts, the board, a hanging box over the lip's edge (its mark is left out), tactile studs.
    for(const u of [.17,W-.17]){F.pipe([[u,0,-.12],[u,2.72,-.12]],.17,{...steel,sides:14});for(let v=.95;v<2.35;v+=.085)F.pipe([[u,v,-.12],[u,v+.035,-.12]],.176,{colour:"b07f82",kind:"paint",sides:14});}
    F.box(.34,W-.34,2.2,2.72,-.36,-.3,{colour:"232a33",kind:"metal",skip:"b"});label(F,.42,W-.42,2.24,2.68,-.29,name);F.box(.3,W-.3,2.12,2.2,-.42,-.25,{colour:"c9c7bd",kind:"panel",skip:"b"});
    F.box(W-.2,W-.12,2.2,2.72,.95,1.45,{...steel,skip:""});
    F.box(.45,W-.45,.02,.032,.25,.85,{colour:"c9a02c",kind:"paint",skip:"blru",dirt:.6});
  }
  shed(162.6,10,PI,2.9,11,"C1",{slant:true});shed(203.5,9.5,0,2.4,12.1,"C2",{slant:true});
  shed(248.25,-18.4,PI/2,2.7,14,"");shed(308.2,-17.7,PI/2,3.6,16.7,"");shed(371.15,-20,PI/2,2.5,12,"B1");shed(371.15,-39.3,PI/2,2.5,10.2,"");
  { // Exit A1 (2022-12, 2026-05): a two-storey glass box; steps and three handrails under a dark band, a leaning glass canopy on
    // five steel brackets, a glass storey of seven panes, sides clad in metal with an upright slit.
    const F=facing(326.5,18.7,-PI/2,10.5),L=F.L,D=10,M={colour:"8c9091",kind:"metal",dirt:.3,skip:""};
    F.box(0,.9,0,4.4,-.6,0,{colour:"b8b5aa",kind:"stone",skip:"b"});F.box(L-.9,L,0,4.4,-.6,0,{colour:"b8b5aa",kind:"stone",skip:"b"});
    for(let i=0;i<6;i++){const w=-.2-i*.32;F.box(.9,L-.9,.15*i,.15*(i+1),i===5?-D+.1:w-.32,w,{colour:i===5?"a5a39c":"8f8d86",kind:"stone",skip:"blru",dirt:.6});}
    // The hall (2026-05): posters on the left and at the back, a lift in a grey stone corner on the right, the way down between.
    const room={kind:"room",dirt:.1,skip:"b"};F.box(.9,L*.62,.9,4.4,-6,-5.9,{...room,colour:"8fb7a8",light:.9});F.sign(L*.3,L*.6,1.1,4.1,{w:-5.88,deep:.02,ground:"7fae9f",glow:.5,px:24,draw:(c,w,h)=>{c.fillStyle="#d9e6c8";c.beginPath();c.arc(w*.35,h*.4,h*.26,0,7);c.fill();c.fillStyle="#3f7f8c";c.fillRect(w*.55,0,w*.45,h);c.fillStyle="#f2efe2";c.fillRect(w*.6,h*.55,w*.34,h*.12);}});
    F.box(L*.62,L-.9,.9,4.4,-4.4,-4.3,{...room,colour:"a3a5a2",light:.8});F.box(L*.68,L*.78,.9,3.1,-4.32,-4.26,{...room,colour:"5d6a70",light:.8});F.box(L*.67,L*.79,3.2,3.7,-4.3,-4.24,{kind:"lamp",colour:"3f6f8f",skip:"b"});F.box(L*.81,L*.87,.9,3.0,-4.32,-4.2,{...room,colour:"a3333a",light:.9});
    F.box(.88,.9,.9,4.4,-6,-.6,{...room,colour:"6fae8a",light:.8,skip:"fbtul"});F.box(L-.9,L-.88,.9,4.4,-4.4,-.6,{...room,colour:"3f8fa0",light:.8,skip:"fbtur"});F.box(1.2,L*.28,.905,.93,-5.6,-3.2,{...room,colour:"2e2d2a",light:.4,skip:"bflru"});
    F.box(.9,L-.9,4.38,4.4,-6,-.5,{...room,colour:"d6d6cf",light:.9,skip:"tbflr"});for(const u of [2.6,5.2,7.8])for(const w of [-1.6,-3.4])F.box(u-.5,u+.5,4.34,4.37,w-.06,w+.06,{kind:"lamp",colour:"fff4dc",skip:"",small:true});
    for(const u of [1.05,L*.36,L*.64,L-1.05])for(const h of [.95,.6])F.pipe([[u,h,-.05],[u,h+.9,-1.95],[u,h+.9,-3]],.024,{colour:"c3c6c4",kind:"metal",sides:5});
    F.box(.9,L-.9,3.5,4.4,-.5,.05,{colour:"232527",kind:"metal",skip:"b"});label(F,L*.18,L*.72,3.58,4.3,.06,"A1");F.box(-.1,L+.1,4.4,4.75,-.6,.12,{colour:"a4a8a9",kind:"metal",skip:"b"});
    // The canopy: seven tapering steel arms that rise outwards, striped glass on them, wider than the house.
    const lean=w=>4.72+w*.30;for(let i=0;i<7;i++){const u=.1+(L-.2)*i/6;F.pipe([[u,lean(0)-.1,.05],[u,lean(3)-.02,3]],[.11,.045],{colour:"8d9091",kind:"metal",sides:6});F.pipe([[u,lean(2.5),2.5],[u,lean(2.5)+.2,2.5]],.03,{colour:"8d9091",kind:"metal",sides:5});}
    F.slope(-.95,L+.95,lean(.1)+.16,.1,lean(3.1)+.16,3.1,{kind:"glass",colour:"a9c7b2",dirt:-2});for(let w=.3;w<3.1;w+=.2)F.slope(-.95,L+.95,lean(w)+.17,w,lean(w+.09)+.17,w+.09,{colour:"dfe8df",kind:"paint",dirt:.1,small:true});F.box(-.95,L+.95,lean(3.1)+.12,lean(3.1)+.18,3.08,3.12,{colour:"9da2a3",kind:"metal",skip:"",small:true});
    // The storey above is all glass: one sees the louvred roof, and through the back the trees of the park.
    const panes=(G,l,n=7)=>{G.plane(0,l,4.75,10.2,-.06,{kind:"glass",colour:"7fae98",dirt:-2});for(let i=0;i<=n;i++)G.box(l*i/n-.025,l*i/n+.025,4.75,10.2,-.3,.02,{colour:i%n?"3f5f58":"9ba2a1",kind:"metal",skip:"b"});};
    panes(F,L);F.box(0,L,4.6,4.75,-D,-.1,{colour:"77746c",kind:"stone",skip:"bflr"});
    F.box(-.05,L+.05,10.2,10.4,-.25,.06,{colour:"aab0b0",kind:"metal",skip:""});F.box(-.05,L+.05,10.2,10.4,-D-.05,-D+.2,{colour:"aab0b0",kind:"metal",skip:""});for(const u of [-.05,L-.2])F.box(u,u+.25,10.2,10.4,-D,0,{colour:"aab0b0",kind:"metal",skip:""});
    for(let w=-.5;w>-D+.2;w-=.42)F.box(.2,L-.2,10.24,10.27,w-.13,w+.13,{colour:"dfe3e0",kind:"paint",skip:""});for(let u=1.3;u<L;u+=1.32)F.box(u-.05,u+.05,9.95,10.2,-D+.2,-.2,{colour:"8f9695",kind:"metal",skip:""});
    for(const u of [2.6,5.2,7.8])for(const w of [-2.5,-5.5])F.pipe([[u,9.95,w],[u,9.88,w]],.09,{kind:"lamp",colour:"fff4dc",sides:8,cap:true});
    for(const [s,n] of [[331.75,1],[321.25,0]]){const G=n?front(s,18.7+D,s,18.7).L&&front(s,18.7,s,18.7+D):front(s,18.7+D,s,18.7),l=G.L,u=n?l*.62:l*.38;G.box(0,l,0,4.75,-.15,0,M);panes(G,l,5);G.box(u-.5,u+.5,.3,4.5,0,.01,{colour:"33403f",kind:"glass",dirt:.8,skip:"b"});for(let v=1.2;v<4.7;v+=1.2)G.plane(0,l,v-.01,v+.01,.004,{colour:"5e6263",small:true});G.foot(.9);}
    const B=facing(326.5,18.7+D,PI/2,L);B.box(0,L,0,4.75,-.15,0,{...M,skip:"b"});panes(B,L);
  }
}};
