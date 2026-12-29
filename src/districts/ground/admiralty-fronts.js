// What a photograph shows of Admiralty that the words of blocks.js cannot say: the ways in at the ends of the
// footbridges, the slabs and the vault of the Hong Kong Club, the sloping foot of the barracks tower, the gates of the
// fire station, and what stands along Queensway and Harcourt Road. Photographs and doubts: studio/districts/admiralty.md.
// Buildings are given by their corners in the area's own metres, at([x, z], [x, z]), left end first as seen from outside.
(window.HK_STREET_FRONTS??={}).admiralty=(()=>{
const origin=[0,0],along=[1,0],flat=([x,z])=>[x,-z];
// Doors: the piece of wall that is opened, left and right end and the height up to which it is drawn again here.
const doors={"太古廣場":[[142.1,316.3],[130.1,315.2],11],
  "太古廣場西":[[15.5,303.8],[7.5,303.0],11],
  "政府總部":[[86.4,73.8],[94.0,78.6],11],
  "立法會":[[191.1,-8.9],[192.6,-15.7],11],
  "中信":[[230.8,10.0],[229.2,17.8],12],
  "長江二":[[-230.0,-55.7],[-231.9,-48.9],12],
  "金鐘廊東":[[41.5,195.0],[42.4,188.0],12.1],
  "金鐘廊南":[[12.7,246.7],[26.5,248.6],12.1],
  "金鐘廊西":[[-114.1,78.0],[-119.8,84.9],12.1]};
const station=[[-338.6,278],[-321.5,297.4]];
// Along the tram reserve, from OpenStreetMap: railing and poles on its north side, platforms; the pavement before Pacific
// Place [x, wall, kerb]; the concrete barriers of Harcourt Road.
const railing=[[[-398.9,74.0],[-392.0,77.4],[-384.6,79.8],[-376.9,81.4],[-367.0,82.9]],[[-357.1,84.4],[-337.3,87.6],[-327.4,89.6],[-315.7,93.0],[-308.1,95.7],[-306.3,96.5]],[[-283.9,105.3],[-243.0,121.6],[-219.1,132.0],[-208.3,137.6],[-197.9,143.6],[-196.4,144.9],[-194.7,146.0]],[[-187.5,149.8],[-186.0,151.1],[-179.3,155.7],[-155.4,173.8],[-122.4,199.8],[-106.4,211.7],[-93.1,220.4],[-77.7,229.7],[-63.8,237.3],[-53.1,242.7]],[[-12.6,259.3],[4.4,264.6],[23.6,269.8],[39.2,273.2],[56.9,276.3],[60.8,277.1],[68.7,278.6],[104.2,284.3],[108.2,284.5],[173.3,294.9],[175.3,295.4],[207.1,298.3],[211.1,298.9],[250.9,302.5]]];
const poles=[[-392.0,77.4,0.897,0.442],[-349.2,85.6,0.987,0.16],[-319.7,91.8,0.96,0.279],[-276.5,108.2,0.929,0.37],[-248.6,119.3,0.929,0.37],[-220.9,131.1,0.917,0.399],[-180.9,154.5,0.824,0.566],[-156.9,172.6,0.797,0.604],[-133.4,191.2,0.785,0.619],[-109.6,209.3,0.802,0.597],[-84.6,225.6,0.856,0.517],[-58.5,240.0,0.893,0.451],[-5.1,261.7,0.955,0.298],[23.6,269.8,0.965,0.261],[53.0,275.6,0.985,0.173],[82.5,280.8,0.987,0.159],[112.2,285.1,0.987,0.158],[141.8,289.9,0.987,0.158],[171.4,294.6,0.987,0.158],[201.1,297.8,0.996,0.091],[231.0,300.7,0.996,0.09]];
const platforms=[[[384.3,324.1],[412.5,326.6]],[[350.6,313.8],[377.3,316.2]],[[-179.2,164.6],[-166.4,173.8],[-154.7,182.6]],[[-304.2,95.8],[-295.9,99.1],[-285.5,103.5]],[[-51.4,242.5],[-26.6,253.0],[-14.3,257.3]],[[-20.4,263.5],[-16.9,264.7],[-10.6,266.7],[10.9,273.3],[22.4,276.3]]];
const pave=[[20,304.2,290.1],[25,304.6,290.6],[30,305.1,291.1],[35,305.6,292.1],[40,306.1,293.0],[45,306.6,293.7],[50,307.1,294.4],[55,307.6,295.2],[60,308.1,295.9],[65,308.6,296.6],[70,309.1,297.4],[75,309.6,298.1],[80,310.1,298.8],[85,310.6,299.6],[90,311.1,300.6],[95,311.6,301.7],[100,312.1,302.6],[105,312.6,303.6],[110,313.1,304.6],[115,313.6,305.6],[120,314.1,306.8],[125,314.6,307.8],[130,315.1,308.7],[135,315.6,309.6],[140,316.1,310.3],[145,316.6,311.0],[150,317.1,311.7],[155,317.6,312.2],[160,318.1,312.8],[165,318.6,313.3],[170,319.1,313.9],[175,319.6,314.4],[180,320.1,314.9],[185,320.6,315.0],[190,321.1,315.4],[195,321.6,315.8],[200,322.1,316.3],[205,322.6,317.1]];
const barriers=[[[36.6,79.4],[39.3,82.5],[72.9,104.3],[78.4,110.3],[100,118.9],[120.5,126.3],[137,128.6],[161.0,131.2],[165.3,132.4],[185.6,131.4],[261.2,122.6],[288.7,118.1],[292.7,117.0],[312.6,115.1]],[[27.3,92.7],[37.3,99.4],[40.2,102.2],[70.0,122.5],[85.4,130.3],[97.2,135.2],[108.6,139.1],[112.2,140.8],[129.3,144.9],[153.3,148.0],[160.0,148.6],[168.0,148.4],[176.4,149.6],[179.7,145.2],[195.4,145.7],[254.8,139.1]]];
return {origin,along,cuts:[...Object.values(doors).map(([a,b,top])=>[...flat(a),...flat(b),top]),[...flat(station[0]),...flat(station[1]),10.6]],make({front,street,pipe}){
  const at=(a,b,o)=>front(...flat(a),...flat(b),o),steel="59605f";

  // ==== Ways in. `deck` is the floor of the bridge, `high` the height of the opening, `deep` how far the doors stand back. ====
  function entrance(name,{wall,kind="panel",from,wide,deck,high,deep=1.4,frame="2b2d2e",warm="c79a63",low,low2,leaves=4}){
    const [a,b,top]=doors[name],F=at(a,b),u0=from??Math.max(.4,(F.L-wide)/2),u1=u0+wide,v0=deck,v1=deck+high,holes=[{u0,u1,v0,v1,deep}];
    if(low)holes.push({u0:.4,u1:F.L-.4,v0:.3,v1:low,deep:.5});F.wall(0,F.L,0,top,holes,{colour:wall,kind,dirt:.35});
    if(low){F.plane(.4,F.L-.4,.3,low,-.48,{kind:"glass",colour:low2??"46545a",dirt:0});for(let u=2.6;u<F.L-.6;u+=2.2)F.box(u-.04,u+.04,.3,low,-.48,-.38,{colour:frame,kind:"metal",skip:"btu"});}
    // The hall behind the doors, lit; clear glass, a dark frame round each pair of leaves, bars to push.
    const back=-deep-3.2;F.plane(u0,u1,v0,v1,back,{kind:"room",colour:warm,light:1.15});F.box(u0,u1,v0-.02,v0,back,0,{kind:"stone",colour:"8d857a",skip:"blru",light:1.1});F.box(u0,u1,v1,v1+.05,back,-deep,{kind:"paint",colour:"d8cbb4",skip:"blrt",light:1.3});
    for(const [u,e] of [[u0,"l"],[u1,"r"]])F.box(u-.02,u+.02,v0,v1,back,-deep,{kind:"room",colour:warm,skip:"bftu"});
    for(let u=u0+1;u<u1-.4;u+=1.8)F.plane(u-.12,u+.12,v1-.12,v1-.04,back+.02,{kind:"lamp",colour:"fff0cf",small:true});
    F.plane(u0,u1,v0,v1,-deep,{kind:"glass",colour:"2b3438",dirt:-1});const n=leaves,m=(u1-u0)/n,head=v0+Math.min(2.5,high-.3);
    F.box(u0,u1,head,head+.12,-deep-.06,-deep+.08,{colour:frame,kind:"metal",skip:"b"});F.box(u0,u1,v1-.1,v1,-deep-.06,-deep+.08,{colour:frame,kind:"metal",skip:"b"});
    for(let i=0;i<=n;i++){const u=Math.min(u1-.05,Math.max(u0+.05,u0+m*i));F.box(u-.05,u+.05,v0,v1,-deep-.06,-deep+.08,{colour:frame,kind:"metal",skip:"btu"});if(i%2===1)for(const k of [-.16,.16])F.box(u+k-.02,u+k+.02,v0+.75,v0+1.75,-deep+.08,-deep+.14,{colour:"1a1b1c",kind:"metal",skip:"b",small:true});}
    return {F,u0,u1,v0,v1};
  }
  {// Pacific Place at the Rodney Street bridge (2025-05-05): courses of grey stone, thin metal letters over wide lit doors.
    const {F}=entrance("太古廣場",{wall:"8b8d8d",kind:"stone",wide:7.6,deck:7,high:2.9,deep:1.6,frame:"262728",warm:"d2a066",low:4.4,low2:"4d565a"});
    for(const [v,c] of [[4.6,"77797a"],[5.5,"929494"],[6.2,"7d7f80"],[10.05,"74777a"]])F.box(0,F.L,v,v+.42,0,.02,{colour:c,kind:"stone",skip:"blrtu"});
    F.sign(3,F.L-3,9.92,10.4,{ground:null,w:.03,deep:0,lines:[["PACIFIC PLACE",.5,.53,1.1,"#c4ab8a",{latin:true,weight:600,fit:1}]]});
  }
  entrance("太古廣場西",{wall:"8f918f",wide:4.6,deck:7,high:2.8,deep:1,low:4.4,low2:"4d565a"});
  entrance("政府總部",{wall:"b9b8b2",wide:5.6,deck:7,high:2.9,deep:1,frame:"8b8f90",warm:"b7b3a8",low:3.8,low2:"46555a"});
  entrance("立法會",{wall:"5a7672",kind:"paint",wide:4,deck:7,high:2.8,deep:.6,frame:"8fa5a0",warm:"a9a596",low:4.2,low2:"3f5a56",leaves:2});
  entrance("中信",{wall:"c3bdb3",kind:"stone",wide:3.4,deck:7,high:2.8,deep:.8,low:4.2,low2:"3f4d57",leaves:2});
  entrance("長江二",{wall:"c4c1ba",wide:4,deck:6.6,high:2.8,deep:.8,frame:"8d8a80",low:4.6,low2:"5d6a6c",leaves:2});
  for(const [name,deck,wide] of [["金鐘廊東",7,4.2],["金鐘廊南",7,6],["金鐘廊西",6.4,5]]){const {F}=entrance(name,{wall:"c3beb4",wide,deck,high:2.7,deep:.8,frame:"3a3a39",low:3.6,low2:"59636a"});F.box(0,F.L,10,10.6,0,.03,{colour:"3a3a39",kind:"panel",skip:"blrtu"});}

  // ==== The Hong Kong Club from Chater Road (2025-12-10): two blank side walls, between them sixteen slabs that bow outwards
  // and end in points on the walls, an open garden floor in shadow, a curved blank wall with a wavy top and the glass vault. ====
  {const L=[-374.6,-115.9],R=[-387,-72.2],F=at(L,R),A=8.6,B=37.6,pale="bdb7ae",slab="d3ccc0",o={colour:pale,kind:"plaster",dirt:.12};
    for(const [a,b] of [[0,A],[B,F.L]])F.box(a,b,0,86,-2.9,-2.05,{...o,skip:"b"});F.box(0,.7,0,87,-2.05,-.1,{...o,skip:"b"});F.box(.7,2.4,0,87,-2.05,-.9,{...o,skip:"b"});F.box(F.L-2.4,F.L-.7,0,89,-2.05,-.9,{...o,skip:"b"});F.box(F.L-.7,F.L,0,90.5,-2.05,-.1,{...o,skip:"b"});
    F.box(A,B,14.5,87,-2.8,-2.5,{colour:"24221f",kind:"paint",skip:"b",dirt:.2});
    const bow=(u,most)=>-2.5+most*Math.sin(Math.PI*Math.max(0,Math.min(1,(u-A)/(B-A))))**(most>3?.15:.8),ring=(v0,v1,most,n,own)=>{for(let i=0;i<n;i++){const u0=A+(B-A)*i/n,u1=A+(B-A)*(i+1)/n,p=F.P(u0,0,bow(u0,most)),q=F.P(u1,0,bow(u1,most)),G=at([p[0],p[2]],[q[0],q[2]]);typeof v1==="function"?G.slab([[0,v0],[G.L,v0],[G.L,v1((i+1)/n)],[0,v1(i/n)]],-1.6,0,own):G.box(-.02,G.L+.02,v0,v1,-1.6,0,{...own,skip:"blr"});}};
    for(let k=0;k<16;k++){const v=21.6+k*4.1;ring(v,v+2.45,2.3,8,{colour:slab,kind:"paint",dirt:.35});
      F.plane(A,B,v+2.6,v+4,-2.45,{kind:"glass",colour:"2a2b2b",dirt:0});for(const [e,d] of [[A,-1],[B,1]])for(const w of [-1.75])F.slab(d<0?[[e-2.6,v+1.5],[e,v+.35],[e,v+1.7],[e-2.6,v+1.62]]:[[e,v+.35],[e+2.6,v+1.5],[e+2.6,v+1.62],[e,v+1.7]],-2.05,w,{colour:slab,kind:"paint",light:.95});}
    ring(14.5,21.5,3.3,8,{colour:"24221f",kind:"paint",dirt:.2});ring(0,t=>15.3+2.1*Math.min(1,t*1.7)+.35*Math.sin(t*9),3.7,16,o);
    // The top runs in one wave from the north wall down and up to a peak over the south wall.
    const crest=u=>88-1.6*Math.sin(Math.min(1,u/16)*Math.PI)+5.2*Math.max(0,(u-14)/(F.L-14))**1.7,n=18,H=at(R,L);
    for(let i=0;i<n;i++){const u0=F.L*i/n,u1=F.L*(i+1)/n;F.slab([[u0,85.6],[u1,85.6],[u1,crest(u1)],[u0,crest(u0)]],-3,-2,o);H.slab([[H.L-u1,85.6],[H.L-u0,85.6],[H.L-u0,crest(u0)],[H.L-u1,crest(u1)]],1,3,o);}
    // The vault: a bell of dark glass in a grid, a thin canopy along its foot, the lit way in below, a small box window above.
    const c=21.6,W=9.8,bell=u=>4+7.2*(.5+.5*Math.cos(Math.PI*Math.max(-1,Math.min(1,(u-c)/W)))),fwd=u=>1.1+1.5*Math.cos(Math.PI/2*Math.max(-1,Math.min(1,(u-c)/W))),m=16;let rib=null;
    for(let i=0;i<m;i++){const u0=c-W+2*W*i/m,u1=u0+2*W/m,u=(u0+u1)/2,w=fwd(u);F.slab([[u0,4],[u1,4],[u1,bell(u1)],[u0,bell(u0)]],-1.2,w,{kind:"glass",colour:"46525a",dirt:0});
      if(i)F.pipe([[u0,4,fwd(u0)+.06],[u0,bell(u0),fwd(u0)+.06]],.05,{colour:"23272a",sides:4});for(let v=5.4;v<bell(Math.abs(u0-c)>Math.abs(u1-c)?u0:u1);v+=1.45)F.box(u0,u1,v-.04,v+.04,w,w+.05,{colour:"23272a",kind:"metal",skip:"blr"});}
    F.pipe(Array.from({length:m+1},(_,i)=>{const u=c-W+2*W*i/m;return [u,bell(u)+.05,fwd(u)];}),.14,{colour:"2c2f31",sides:5});
    F.box(c-W-1.2,c+W+1.2,3.55,3.9,-1,3.4,{colour:"8f8a83",kind:"metal"});F.box(c-5.5,c+5.5,0,3.55,.2,1.3,{colour:"1d1c1b",kind:"paint",skip:"b"});F.plane(c-5,c+5,.05,3.3,1.31,{kind:"room",colour:"7a6448",light:1.1});for(let u=c-5;u<=c+5.01;u+=2)F.box(u-.06,u+.06,0,3.4,1.31,1.45,{colour:"3a332b",kind:"metal",skip:"b"});
    F.box(c-1.5,c+1.5,11.5,12.9,-.5,2.4,{...o,skip:"b"});F.box(c-1.1,c+1.1,13,14.2,-.5,1.35,{colour:"1c1c1c",kind:"paint"});
  }

  // ==== The Legislative Council (aerial photograph of 2017, harbour of 2023, four satellite pictures): over the drum a wide pale
  // dish, higher at the back, sinks towards a round skylight; a wall rises round its back; long pale steps before the entrance. ====
  {const cx=171.8,cz=-93.8,n=64,pale="d9dcda",R=22.6,rim=t=>31.7+1.3*Math.sin(t+.45),d=Math.PI/n,part=(r,i,draw)=>{const p=t=>[cx+r*Math.cos(t),cz+r*Math.sin(t)],t=d*(2*i+1);draw(at(p(t+d),p(t-d)),t);},disc=(r,y,o)=>{const q=i=>flat([cx+r*Math.cos(i*Math.PI/16),cz-r*Math.sin(i*Math.PI/16)]);for(let i=0;i<32;i+=2)street.area([flat([cx,cz]),q(i),q(i+1),q(i+2)],o.colour,{...o,y});};
    disc(22.2,26.45,{colour:"3b4244",kind:"stone",dirt:.3});disc(9.4,29.5,{colour:"4d6f74",kind:"tile",dirt:.05});
    for(let i=0;i<n;i++){
      for(const [r0,r1,a,b,c] of [[R,18,1,.66,pale],[18,12.6,.66,.3,null],[12.6,8.4,.3,.08,pale]])part(r0,i,(F,t)=>{const y=k=>29.6+(rim(t)-29.6)*k,dark=t>3.6&&t<6||t>1.2&&t<2.2;F.slope(-.02,F.L+.02,y(a),0,y(b),r1-r0,{colour:c??(dark?"a3adae":pale),kind:"paint",dirt:.12});});
      part(8.6,i,F=>F.plane(0,F.L,29.4,30.1,-.05,{colour:"c9cdcb",kind:"paint"}));
      part(R,i,(F,t)=>{const a=rim(t+d),b=rim(t-d);F.slab([[0,a-1.1],[F.L,b-1.1],[F.L,b+.04],[0,a+.04]],-.5,0,{colour:"e2e4e2",kind:"paint",dirt:.1});});
      for(const [r0,r1,a,b] of [[R,19.6,-1.1,.5],[19.6,16.6,.5,1]])part(r0,i,(F,t)=>{const y=k=>k<0?rim(t)+k:(rim(t)-1.1)+(28.2-rim(t)+1.1)*k;F.slope(-.02,F.L+.02,y(b),r1-r0,y(a),0,{colour:"62696c",kind:"paint",dirt:.1});});
      part(16.7,i,F=>F.plane(0,F.L,26.4,28.4,0,{colour:"22292c",kind:"glass",dirt:0}));
      // The wall round the back: from the west over the south, highest in the middle.
      part(25.6,i,(F,t)=>{const h=q=>26.4+7.6*Math.sin(Math.PI*Math.max(0,Math.min(1,(q-.55)/2.75)))**.6;if(t<.55||t>3.3)return;F.slab([[0,26.3],[F.L,26.3],[F.L,h(t-d)],[0,h(t+d)]],-.35,0,{colour:"e2e4e2",kind:"paint",dirt:.1});const g=k=>[cx+25.2*Math.cos(t+k),cz+25.2*Math.sin(t+k)],G=at(g(-d),g(d));G.slab([[0,26.3],[G.L,26.3],[G.L,h(t+d)],[0,h(t-d)]],-.05,0,{colour:"cbbfae",kind:"paint",dirt:.1});});
    }
    const a=[180,-151],b=[215.5,-131],c=[202,-107],e=[166,-127],mix=(p,q,k)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k],m=8;street.area([a,b,c,e].map(flat),"c9c3b6",{kind:"stone",y:.045,dirt:.35});
    for(let k=0;k<m;k++){const p=mix(a,e,(k+.5)/m),q=mix(b,c,(k+.5)/m),F=at(p,q);for(const [u,v,w] of [[0,.46,0],[.46,.8,.55],[.8,1,-.4]])F.box(F.L*u,F.L*v,0,.3,w-.45,w,{colour:"8f8b82",kind:"stone",skip:"b",dirt:.3});}
  }

  // ==== The barracks tower (2017-05-28 and others): its foot widens from a narrow neck to the ribs, square holes near the top,
  // the star on the north side. ====
  {const ne=[-20.3,-124.4],se=[-29.6,-90],sw=[-67.4,-100.3],nw=[-58.1,-134.6],stone="c6bbae";
    for(const [a,b] of [[ne,nw],[nw,sw],[sw,se],[se,ne]]){const F=at(a,b),n=7,lo=23,hi=33,inset=5.4;
      for(let k=0;k<n;k++){const v0=lo+(hi-lo)*k/n,v1=lo+(hi-lo)*(k+1)/n,w0=-inset*(1-k/n),w1=-inset*(1-(k+1)/n);F.slope(-w1,F.L+w1,v0,w0,v1,w1,{colour:stone,kind:"stone",light:.8+.03*k,dirt:.3});}
      F.box(inset,F.L-inset,17,lo,-inset-.6,-inset,{colour:stone,kind:"stone",skip:"bt"});
      for(const u of [0,F.L-1.7])F.box(u,u+1.7,33,101.4,0,.34,{colour:stone,kind:"stone",skip:"b"});
      for(let u=3.4;u<F.L-3;u+=2.35)F.plane(u,u+1.05,98.6,99.65,.03,{colour:"2a2724",kind:"paint",dirt:.2});}
    const F=at(ne,nw),u=F.L*.56;F.box(u-2.7,u+2.7,96.2,101.6,0,.3,{colour:"d6cdbf",kind:"stone",skip:"b"});F.sign(u-2.4,u+2.4,96.5,101.3,{ground:null,w:.31,deep:0,draw(c,w,h){c.fillStyle="#b3271f";c.beginPath();for(let i=0;i<10;i++){const r=(i%2?.19:.5)*Math.min(w,h),t=-Math.PI/2+i*Math.PI/5;c[i?"lineTo":"moveTo"](w/2+r*Math.cos(t),h*.53+r*Math.sin(t));}c.closePath();c.fill();}});
  }

  // ==== The fire station on Cotton Tree Drive (2021-10-11, 2026-05-10): cream walls, four red folding gates between piers, two
  // floors of windows set back under a hood with orange posts, three round holes one above the other on both sides of the corner. ====
  {const cream="dcd3b6",F=at(...station),M=4.9,B=5.02,holes=[];
    for(let i=0;i<4;i++){const u=M+B*i;holes.push({u0:u+.4,u1:u+B-.3,v0:0,v1:4.1,deep:.45});for(const v of [5.35,7.95])holes.push({u0:u+.35,u1:u+B-.45,v0:v,v1:v+1.4,deep:.4});}
    F.wall(0,F.L,0,10.6,holes,{colour:cream,kind:"plaster",dirt:.3});
    holes.forEach((h,i)=>{if(i%3===0){const n=8,s=(h.u1-h.u0)/n;for(let k=0;k<n;k++)F.box(h.u0+s*k,h.u0+s*(k+1)-.02,0,4.1,-.44,-.36+.06*(k%2),{colour:k%2?"a3222c":"931d27",kind:"paint",skip:"btu",dirt:.25});for(let k=1;k<n;k+=2)F.plane(h.u0+s*k+.1,h.u0+s*k+.36,.95,1.2,-.29,{colour:"d8cfc6",kind:"paint",small:true});return;}
      F.window(h.u0,h.u1,h.v0,h.v1,{deep:.38,panes:3,top:.36,frame:"b47d58",glass:"343c3e",curtain:"b3b2aa",bar:.13});F.box(h.u0,h.u1,h.v0+.84,h.v0+1.0,-.34,-.1,{colour:cream,kind:"plaster",skip:"blr"});});
    for(let i=1;i<=4;i++){const u=M+B*i;F.box(u-.28,u+.2,0,10.45,0,.22,{colour:cream,kind:"plaster",dirt:.35,skip:"b"});}
    F.box(0,F.L,10.6,10.75,-.4,.12,{colour:"cfc7ad",kind:"plaster",skip:"b"});for(const [u,v] of [[14.6,9.0],[17.5,9.05],[18.9,9.05]])F.ac(u,v,{type:"window",w:-.1,bracket:false,drip:false});
    const G=at([-307.3,250.4],station[0]);for(const [f,u] of [[F,1.55],[G,G.L-1.6]])for(const v of [3.0,5.7,8.3]){const r=.42,k=12,e=Array.from({length:k+1},(_,i)=>[u+r*Math.cos(i*2*Math.PI/k),v+r*Math.sin(i*2*Math.PI/k),.02]);f.pipe(e,.06,{colour:"c9c0a4",sides:4});for(const y of [-.3,-.1,.1,.3]){const x=Math.sqrt(r*r-y*y);f.plane(u-x,u+x,v+y-.1,v+y+.1,.02,{colour:"191a1a",kind:"paint",dirt:0});}}
    for(const [u,w] of [[1.6,5.2],[2.9,5.2]])F.pipe([[u,10.6,-w],[u,17.5,-w]],.06,{colour:"b9b9b4",sides:6});
  }

  // ==== Queensway (2025-05-05, 2026-01-19): the tram's reserve with a brown railing along its north side, pale poles that reach
  // over both tracks, red paving and a brown railing before Pacific Place. ====
  const brown="5b4c43",run=(line,draw)=>{for(let i=1;i<line.length;i++){const a=line[i-1],b=line[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l>.3)draw(at(a,b),l,i);}};
  function rails(line,arched){run(line,(F,l)=>{const n=Math.max(1,Math.round(l/1.9)),s=l/n,o={colour:brown,kind:"metal",dirt:.35,skip:"lr",small:true};
    F.box(0,l,1.02,1.1,-.035,.035,{...o,small:false});F.box(0,l,arched?.86:.6,arched?.9:.64,-.02,.02,o);F.box(0,l,.2,.24,-.02,.02,o);
    for(let k=0;k<=n;k++)F.box(s*k-.035,s*k+.035,0,1.1,-.035,.035,{...o,skip:"tu",small:false});
    if(arched)for(let k=0;k<n;k++)F.pipe([[s*k+.12,.22,0],[s*k+.42,.72,0],[s*(k+.5),.86,0],[s*(k+1)-.42,.72,0],[s*(k+1)-.12,.22,0]],.022,{colour:brown,sides:3});});}
  for(const line of railing)rails(line,true);
  const wires=window.HK_GROUND_DATA?.admiralty.rails??[],inside=(x,z)=>x>-470&&x<500&&z>0&&z<350;
  for(const f of wires)for(let i=0;i+3<f.length;i+=2){const p=[f[i]/10,f[i+1]/10],q=[f[i+2]/10,f[i+3]/10];if(inside(...p)&&inside(...q))pipe([[p[0],5.75,p[1]],[q[0],5.75,q[1]]],.016,{colour:"1d1e1f",sides:3,dirt:0});}
  for(const [px,pz,tx,tz] of poles){const [x,z]=street.mast([px,pz],[tx,tz],8.4),G=at([x-tx*.5,z-tz*.5],[x+tx*.5,z+tz*.5]);
    pipe([[x,0,z],[x,8.4,z]],[.13,.09],{colour:"a9aeb0",sides:8,cap:true});G.pipe([[.5,6.5,0],[.5,6.5,6.2]],.045,{colour:"a9aeb0",sides:5});G.pipe([[.5,7.7,0],[.5,6.55,5]],.02,{colour:"55595a",sides:3});for(const w of [1.8,4.3])G.pipe([[.5,6.45,w],[.5,5.76,w]],.02,{colour:"55595a",sides:3});}
  // Platforms: the map has them with a shelter, no photograph shows one close by; a raised strip, a plain flat roof, a blank board.
  for(const line of platforms)run(line,(F,l)=>{F.box(0,l,0,.2,-.65,.65,{colour:"8f8d86",kind:"stone",skip:"",dirt:.7});F.box(.4,l-.4,2.7,2.82,-.75,.75,{colour:"6d7673",kind:"metal",skip:""});for(let u=1;u<l-.4;u+=3.6)F.pipe([[u,.2,0],[u,2.72,0]],.05,{colour:"4d5a55",sides:6});F.box(l/2-.9,l/2+.9,2.1,2.6,-.04,.04,{colour:"5f6664",kind:"paint",skip:"",dirt:.3});});
  for(let i=1;i<pave.length;i++){const [x0,w0,k0]=pave[i-1],[x1,w1,k1]=pave[i];street.area([[x0,-w0],[x1,-w1],[x1,-k1],[x0,-k0]],"97584c",{kind:"tile",y:.045,dirt:.5});if(i%2){const g=(t,s)=>{const x=x0+(x1-x0)*s;return [x,-(w0+(w1-w0)*s+(k0-w0+(k1-w1-k0+w0)*s)*t)];};street.area([g(.42,.2),g(.42,.55),g(.6,.55),g(.6,.2)],"75423a",{kind:"tile",y:.05,dirt:.5});}}
  rails(pave.filter(([x])=>x>=60).map(([x,,k])=>[x,Math.round((k+.35)*100)/100]),false);

  // Harcourt Garden: the paths of the map from the foot of the steps of the sloping walk.
  for(const line of [[[228.6,201.3],[231.6,201.8],[255.8,200.9],[290.8,200.5]],[[230.6,200.8],[218,221.5],[201.7,245.1]]])for(let i=1;i<line.length;i++){const [a,b]=[line[i-1],line[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*1.3,(b[0]-a[0])/l*1.3];street.area([[a[0]+n[0],-a[1]-n[1]],[b[0]+n[0],-b[1]-n[1]],[b[0]-n[0],-b[1]+n[1]],[a[0]-n[0],-a[1]+n[1]]],"a8a59c",{kind:"stone",y:.05});}

  // ==== Harcourt Road (2018-05-05, 2022-12-19): concrete barriers between the carriageways, lamp posts on the middle one. ====
  for(const line of barriers)run(line,(F,l)=>{F.box(0,l,0,.32,-.32,.32,{colour:"a9a69c",kind:"plaster",dirt:.8,skip:"lru"});F.box(0,l,.32,.92,-.14,.14,{colour:"b2afa5",kind:"plaster",dirt:.6,skip:"lru"});});
  // Paint in the photograph: a solid line beside each barrier, a double line down the middle of the eastbound carriageway, arrows.
  for(const line of barriers)run(line,(F,l)=>{for(const w of [-.75,.75]){const p=F.P(-.05,0,w),q=F.P(l+.05,0,w);street.line(p[0],-p[2],q[0],-q[2],"d9d7cf",.13);}});
  run([[75,116],[96,126],[118,134],[137,137],[158,140]],(F,l,i)=>{for(const w of [-.17,.17]){const p=F.P(-.05,0,w),q=F.P(l+.05,0,w);street.line(p[0],-p[2],q[0],-q[2],"d9d7cf",.13);}
    if(i%2)for(const w of [-1.8,-5]){const g=(u,k)=>{const p=F.P(l*.55+u,0,w+k);return [p[0],-p[2]];};street.area([g(-1.6,-.09),g(.6,-.09),g(.6,.09),g(-1.6,.09)],"d9d7cf",{y:.034});street.area([g(.6,-.4),g(2,0),g(.6,.4)],"d9d7cf",{y:.034,uv:undefined});}});
  {let left=14;run(barriers[0],(F,l)=>{while(left<l){const p=F.P(left,0,0),q=F.P(left+1,0,0),free=street.mast([p[0],p[2]],[q[0]-p[0],q[2]-p[2]],10.6),u=left+(free[0]-p[0])*(q[0]-p[0])+(free[1]-p[2])*(q[2]-p[2]);F.pipe([[u,.9,0],[u,10,0]],[.11,.07],{colour:"8d918f",sides:8});for(const k of [-1,1]){F.pipe([[u,9.9,0],[u,10.5,1.9*k]],.045,{colour:"8d918f",sides:5});F.box(u-.16,u+.16,10.44,10.58,k>0?1.7:-2.5,k>0?2.5:-1.7,{colour:"5c605f",kind:"metal",skip:""});}left+=34;}left-=l;});}
}};
})();
