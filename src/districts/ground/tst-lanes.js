// The three streets that leave Nathan Road to the east: Carnarvon Road, Humphreys Avenue and Cameron Road, their first 60 to
// 100 metres. What stands where is in the table of each street; the photographs are on Wikimedia Commons ("HK TST … Humphreys
// Avenue" and so on) and named here by date. The walls next to Nathan Road are in tst-east.js and tst-north.js.
// Humphreys Avenue, metres east of the kerb of Nathan Road (d = -8), foot to top, width or reach:
//   south  12-46  rail with a square in every panel, name plate, no-stopping plate           2022-07, 2021-08
//          45     corner of 宏貿發展大廈: Pizza Hut board 5.6-8.6, 4.2 m; bamboo and canvas over a closed shop  2022-07
//          59     Six 15-18.5, Sam Mok 10.7-14.1, Pizza Hut 6.8-10.1, one over the other, 5 m out                2022-07
//          58-67  譚仔, three name boards, the lobby of 宏貿發展大廈                            2022-09
//          69-79  江浙滬 on three maroon storeys with lanterns, 好好點心 below                  2022-09
//          79-91  two pink houses, 中華菜館 and Golden 金麗 below                               2020-03, 2020-06
//          91-102 錦記, 中聯大押, 大班, Zuitable, their signs over the road                      2020-03 to 2020-09
//   north  30-38  plates, chain posts, telephone box                                           2020-03, 2020-06, 2022-07
//          66-77  中國建設銀行 under black glass; 77-88 中國銀行 in brown stone (堪富利廣場)      2020-09
//          88-99  white flats with 5號廚房, a Korean restaurant, Artland, JE                    2020-06, 2020-09
// The kerbs were read off the photograph of 2022-07-06 with a camera fitted on eight corners, to about .5 m. Not seen, and so
// inferred: the goods in the shops, small sheets on the walls, and the windows above the second floor.
// Seen but not placed until the feature sheet has a row for them: cones, cartons, menu boards.
(window.HK_TST_SIDES??={}).lanes={
cuts:[[307.3,-75.3,301.8,-53.9],[301.8,-53.9,300.5,-53.4],[300.5,-53.4,300.5,-53],[311.2,-91.6,310.2,-87.2],[313,-98.5,311.9,-94],[320,-73.9,322.6,-84.9],[322.6,-84.9,325.2,-96.2],[325.2,-96.2,327.8,-107.3],
  [258.6,-53,258.6,-67],[258.5,-67.2,258.6,-80.6],[375.2,-68.1,378.5,-87.1],[370.3,-120.9,367.8,-109.1]],
make({front,street,even,letter,rand,pipe}){
  const PI=Math.PI,LATIN={latin:true},pick=a=>a[Math.floor(rand()*a.length)],range=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const facing=(s,d,turn,wide=1)=>{const c=Math.cos(turn),n=Math.sin(turn);return front(s+n*wide/2,d-c*wide/2,s-n*wide/2,d+c*wide/2);};
  // The shared street furniture is placed from the kerbs of Nathan Road; here by street metres.
  const put=(kind,s,d,...o)=>street[kind]("even",s,even(s)-d,...o);
  const metal=(c,o={})=>({colour:c,kind:"metal",dirt:.35,...o}),paint=(c,o={})=>({colour:c,kind:"paint",dirt:.3,...o});
  const flat=(F,u0,u1,v,w0,w1,o)=>F.slope(u0,u1,v,w0,v,w1,o);   // level: looks down if w1 is further out, up if further in
  // s along a line of [d, s] corners.
  const along=list=>d=>{const i=Math.min(list.length-1,Math.max(1,list.findIndex(p=>p[0]<=d)<0?list.length-1:list.findIndex(p=>p[0]<=d))),[a,s]=list[i-1],[b,t]=list[i];return s+(t-s)*(d-a)/(b-a);};
  // A line of paint k metres out from a kerb, corner by corner.
  const edge=(list,k,c="c79a2b",wide=.1)=>{const p=list.map(([d,s],i)=>{const [a,b]=[list[Math.max(0,i-1)],list[Math.min(list.length-1,i+1)]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [s+k*(b[0]-a[0])/l,d-k*(b[1]-a[1])/l];});for(let i=0;i+1<p.length;i++)street.line(...p[i],...p[i+1],c,wide);};
  // Two sheets of lettering back to back on a post.
  const both=(s,d,turn,v,w,h,draw,back="c9ccca",px=170)=>{for(const t of [turn,turn+PI]){const F=facing(s,d,t);F.sign(.5-w/2,.5+w/2,v,v+h,{w:.045,deep:.012,ground:back,side:back,draw,px});}};
  const box=(c,w,h,ink="#1d1f22")=>{c.strokeStyle=ink;c.lineWidth=Math.max(2,w*.03);c.strokeRect(w*.03,h*.03,w*.94,h*.94);};
  const disc=(c,x,y,r)=>{c.fillStyle="#1f4f9c";c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle="#c5282c";c.lineWidth=r*.24;c.stroke();for(const k of [1,-1]){c.beginPath();c.moveTo(x-r*.68,y-k*r*.68);c.lineTo(x+r*.68,y+k*r*.68);c.stroke();}};
  const noStop=(s,d,turn)=>{put("post",s,d,3.0,"d59a1c");
    both(s,d,turn,2.05,.62,.95,(c,w,h)=>{c.fillStyle="#eceae4";c.fillRect(0,0,w,h);c.strokeStyle="#1d1f22";c.lineWidth=3;c.strokeRect(2,2,w-4,h-4);c.fillStyle="#1d1f22";c.fillRect(0,h*.33,w,3);c.fillRect(0,h*.77,w,3);disc(c,w/2,h*.165,w*.2);
      for(const [t,y] of [["am",.39],["上午",.48],["pm",.6],["下午",.69]])letter(c,w,h,[t,.3,y,.085,"#1d1f22",{weight:600}]);for(const y of [.44,.65])letter(c,w,h,["7",.72,y,.18,"#1d1f22",{latin:true,weight:700}]);
      for(const [t,y] of [["Except taxi",.82],["pick up/drop off",.88],["的士上落客除外",.945]])letter(c,w,h,[t,.5,y,.062,"#1d1f22",{weight:600}]);});};
  const noStopEnd=(s,d,turn)=>{put("post",s,d,3.0,"d59a1c");both(s,d,turn,2.3,.42,.62,(c,w,h)=>{c.fillStyle="#e3a81d";c.fillRect(0,0,w,h*.5);c.fillStyle="#eceae4";c.fillRect(0,h*.5,w,h*.5);disc(c,w/2,h*.25,w*.24);letter(c,w,h,["End",.5,.62,.17,"#1d1f22",{latin:true}]);letter(c,w,h,["終止",.5,.83,.2,"#1d1f22"]);box(c,w,h);});};
  const parking=(s,d,turn)=>{put("post",s,d,2.9);both(s,d,turn,2.35,.45,.5,(c,w,h)=>{c.fillStyle="#1d5fae";c.fillRect(0,0,w,h);letter(c,w,h,["P",.5,.53,.8,"#f2f2ee",LATIN]);},"1d5fae",90);};
  // Rails of pale tube with green posts, a square in the middle of every panel (2021-08).
  const rail=(p,{post="38463f",tube="a7a59d",h=1.05}={})=>{for(let i=0;i+1<p.length;i++){const F=front(...p[i],...p[i+1]),L=F.L,m=L/2,b=(a,c,e,f)=>F.box(a,c,e,f,-.012,.012,metal(tube,{small:true,skip:c-a>f-e?"blr":"btu"}));
      for(const v of [.12,.36,.84,h])b(0,L,v,v+.03);for(const u of [.3,m-.32,m-.02,m+.3,L-.3])b(u,u+.025,.12,h);for(const v of [.48,.7])b(m-.32,m+.32,v,v+.025);}
    for(const [s,d] of p)facing(s,d,0,.1).box(0,.1,0,h+.12,-.05,.05,paint(post,{skip:"u"}));};
  // Posts with a yellow chain between them.
  const chain=p=>{p.forEach(([s,d],i)=>{put("post",s,d,1.0,"5d6062");if(i){const [a,b]=p[i-1],F=front(a,b,s,d);F.pipe([[0,.92,0],[F.L*.3,.72,0],[F.L*.7,.72,0],[F.L,.92,0]],.022,{colour:"d6a51f",sides:4});}});};
  // A sign over the road: painted on both sides, on a frame of steel tied back to the wall above it.
  const hang=(F,u,v0,v1,reach,{from=.3,ground="e9e6de",edge="4a4a48",tie=1.4,...o}={})=>{F.blade(u,v0,v1,{from,reach,ground,edge,deep:.22,...o});const t={colour:"5a5853",sides:4};
    for(const x of [-.35,.35])F.pipe([[u+x,v1+tie,0],[u,v1,from+reach*.62]],.022,t);F.pipe([[u,v0-.08,0],[u,v0-.08,from+reach]],.035,t);};
  // A wall of glass: nu panes across and nv up.
  const curtain=(F,u0,u1,v0,v1,nu,nv,{glass="26302f",bar="1c1e20",w=0,skip}={})=>{F.plane(u0,u1,v0,v1,w,{kind:"glass",colour:glass,uv:[[0,0],[u1-u0,0],[u1-u0,v1-v0],[0,v1-v0]],dirt:.3});for(let i=0;i<=nu;i++){const x=u0+(u1-u0)*i/nu;F.box(x-.035,x+.035,v0,v1,w,w+.07,metal(bar,{skip:"btu"}));}for(let i=0;i<=nv;i++){const y=v0+(v1-v0)*i/nv;if(!skip?.(i))F.box(u0,u1,y-.04,y+.04,w,w+.05,metal(bar,{skip:"blr"}));}};
  // A red lantern with its gold ends.
  const lantern=(F,u,v,w,r=.36)=>{F.pipe([[u,v-r*.85,w],[u,v-r*.45,w],[u,v,w],[u,v+r*.45,w],[u,v+r*.85,w]].slice(0,2),[r*.55,r*.92],{colour:"c02a1e",sides:7,kind:"cloth"});F.pipe([[u,v-r*.45,w],[u,v+r*.45,w]],r,{colour:"cc3122",sides:7,kind:"cloth"});F.pipe([[u,v+r*.45,w],[u,v+r*.85,w]],[r*.92,r*.5],{colour:"c02a1e",sides:7,kind:"cloth"});F.pipe([[u,v+r*.85,w],[u,v+r*1.05,w]],r*.4,{colour:"c79b3a",sides:5,cap:true});F.pipe([[u,v-r*1.5,w],[u,v-r*.85,w]],[.02,.07],{colour:"c79b3a",sides:4});};
  // Spot lamps on arms over a sign.
  const spots=(F,u0,u1,v,n,reach=.8)=>{for(let i=0;i<n;i++){const u=u0+(u1-u0)*(i+.5)/n;F.pipe([[u,v,0],[u,v+.12,reach]],.018,{colour:"4a4a48",sides:4});F.box(u-.13,u+.13,v+.02,v+.16,reach-.1,reach+.12,metal("55565a",{small:true,skip:""}));}};
  // Windows of flats: rows from v0, each `h` high, openings [left, right] in the wall.
  const flats=(F,u0,u1,v0,rows,h,holes,{colour,kind="plaster",frame="d4d5d0",glass="39444a",sill=1.0,high=1.35,panes=2,ac=.5,dirt=.7}={})=>{const all=[];for(let k=0;k<rows;k++)for(const [a,b] of holes){const v=v0+k*h+sill;all.push(F.window(a,b,v,v+high,{panes,frame:pick([frame,frame,"8d8f8c"]),glass,deep:.12}));if(rand()<ac)F.ac((a+b)/2+(rand()-.5)*.5,v-(rand()<.6?.72:-.1),{type:rand()<.6?"window":"split",wide:.75,bracket:false,drip:false});}F.wall(u0,u1,v0,v0+rows*h,all,{colour,kind,dirt});};

  // Rear walls, seen from a street away: windows as a frame with its panes on the wall, outdoor units without brackets, drain pipes.
  const eye=(F,u0,u1,v0,v1,{frame="2c2f31",glass="3a464a",n=2,w=.02,cloth=.4}={})=>{F.plane(u0,u1,v0,v1,w,{colour:frame,kind:"paint"});const b=.07,l=(u1-u0-b)/n;for(let i=0;i<n;i++){const a=u0+b+i*l,o={colour:glass,kind:"glass",uv:[[0,0],[l,0],[l,1.4],[0,1.4]]};F.plane(a,a+l-b,v0+b,v1-b,w+.015,rand()<cloth?{colour:pick(["8e9594","a59f90","6f7a7c"]),kind:"curtain"}:o);}};
  const unit=(F,u,v,{type="split",wide=.8,w=.02,colour=pick(["d9d8d0","cfcdc2","b9b8b0"])}={})=>{const h=wide*(type==="split"?.7:.62),r=h*.44,z=w+(type==="split"?.4:.34),o={colour,kind:"metal",small:true,dirt:.75};F.box(u-wide/2,u+wide/2,v,v+h,w,z,{...o,skip:"bt"});F.plane(...(type==="split"?[u-r-.06,u+r-.06,v+h/2-r,v+h/2+r]:[u-wide*.42,u+wide*.42,v+h*.12,v+h*.88]),z+.006,type==="split"?{...o,kind:"fan",uv:[[-1,-1],[1,-1],[1,1],[-1,1]]}:{...o,colour:"8d8b83",kind:"grille",uv:[[0,0],[wide,0],[wide,h],[0,h]]});},drain=(F,list,colour,r=.055)=>{for(const [u,a,b] of list)F.pipe([[u,a,.09],[u,b,.09]],r,{colour,sides:3});};

  // ==================== 堪富利士道 Humphreys Avenue ====================
  {
    // Kerbs, [d, s]. East of the station shed the road opens to 7.4 m, with parking along the north.
    const S=[[-14,301.5],[-30,301.6],[-43.6,301.5],[-46.2,302.0],[-48.2,302.9],[-52,303.45],[-112,318.9]],N=[[-14,305.7],[-36.5,305.8],[-38.6,306.4],[-39.8,307.6],[-41,308.2],[-112,326.4]],kS=along(S),kN=along(N),wall=d=>301.8-(d+53.9)*.257;
    // Slabs of pale concrete, worn unevenly, with their joints and a long crack (2022-07).
    const cuts=[-14,-19,-24,-29.5,-35,-38.6,-41,-46.2,-48.2,-53,-58,-63,-68,-73,-78,-83,-88,-93,-98,-103,-108,-112];
    for(let i=0;i+1<cuts.length;i++){const [a,b]=[cuts[i],cuts[i+1]],m=d=>(kS(d)*.55+kN(d)*.45);for(const [p,q] of [[kS,m],[m,kN]])street.area([[p(a),a],[q(a),a],[q(b),b],[p(b),b]],pick(["8f8b82","95918a","88857d","9a958b"]),{kind:"plaster",y:.016,dirt:.75});
      street.line(kS(a),a,kN(a),a,"45433e",.03);street.line(m(a),a,m(b),b,"45433e",.03);}
    // The pavement in front of the shops: small red-brown bricks from the corner of 宏貿發展大廈 on, pale kerbstones.
    for(let d=-49;d>-111;d-=6){const e=Math.max(-112,d-6);street.area([[wall(d)-.03,d],[kS(d),d],[kS(e),e],[wall(e)-.03,e]],"80564b",{kind:"tile",y:.016,dirt:.7});}
    for(const [k,side] of [[S,-1],[N,1]])for(let i=0;i+1<k.length;i++){const [a,b]=[k[i],k[i+1]];street.area([[a[1],a[0]],[a[1]+side*.17,a[0]],[b[1]+side*.17,b[0]],[b[1],b[0]]],"a39f96",{kind:"stone",y:.018,dirt:.5});}
    // One yellow line on either side, white bays on the north, irons and grids.
    edge(S.filter(p=>p[0]>-53),-.28);edge(N.filter(p=>p[0]>-41.5),.28);
    for(const [a,b,n] of [[-56,-73,3],[-75,-85,9],[-90,-107,3]]){const w=n>4?2:2.1;street.line(kN(a)-w,a,kN(b)-w,b,"d2d0c8",.09);for(let i=0;i<=n;i++){const d=a+(b-a)*i/n;street.line(kN(d)-.1,d,kN(d)-w,d,"d2d0c8",.09);}}
    for(const [s,d,w,l] of [[304.2,-51,.9,.45],[304.9,-53.2,.9,.45],[305.6,-55.4,.9,.45],[305.2,-46.4,.7,.7],[308.6,-57.5,.7,.7],[313,-78,.6,.6],[303.4,-27,.6,.6]])street.cover(s,d,w,l);

    // Along the kerbs.
    rail([-21.5,-23.7,-25.9,-28.1,-30.3,-32.5,-34.7,-36.9,-39.1,-41.3,-43.4].map(d=>[kS(d)-.35,d]));rail([-35.4,-37.4].map(d=>[kN(d)+.35,d]));
    noStop(301.0,-31.5,PI/2);noStop(307.8,-38.6,PI/2);noStopEnd(303.4,-54,PI/2);
    parking(kN(-76)+.4,-76,PI/2);parking(kN(-88)+.4,-88,PI/2);
    chain([[309.5,-42.6],[309.65,-44.4],[310.1,-46.2],[310.55,-48]]);
    { // The telephone box by Manson House: steel and glass under a blue lid (2020-03, 2020-06); no company name.
      const F=facing(310.9,-45.2,PI,.95),o=metal("9aa0a1",{skip:""});F.box(0,.95,0,.12,-.95,0,o);for(const u of [0,.89])for(const w of [-.95,-.06])F.box(u,u+.06,.1,2.15,w,w+.06,o);for(const w of [-.92,-.03])F.plane(.06,.89,.5,2.1,w,{kind:"glass",colour:"6f8184",dirt:-1});F.box(.04,.91,.1,.5,-.93,-.9,o);F.box(-.04,.99,2.15,2.42,-.99,.04,paint("1d4fa0",{skip:""}));F.box(-.02,.97,2.07,2.15,-.97,.02,paint("d9dbd8",{skip:""}));F.box(.25,.7,.95,1.75,-.9,-.68,metal("4d5559",{skip:""}));}
    { // Lamp standards lean over the north kerb (2020-09, 2020-06).
      for(const d of [-66,-97]){const s=kN(d)+.5,F=facing(s,d,PI),o={colour:"9a9e9e",sides:8};put("post",s,d,1.2,"8d9192");F.pipe([[.5,0,0],[.5,8.2,0]],[.09,.055],o);F.pipe([[.5,8.2,0],[.5,8.6,.7],[.5,8.7,1.6]],.035,o);F.box(.38,.62,8.6,8.72,1.5,2.15,metal("b9bcba",{small:true,skip:""}));}}

    // ==== 宏貿發展大廈 Mass Resources Development Building, 12: a dark stone band, mirror glass above (2022-07, 2022-09). ====
    {
      const F=front(307.3,-75.3,301.8,-53.9),L=F.L,stone={colour:"555c58",kind:"stone",dirt:.35};
      const tam=F.shop(.6,4.6,{top:2.7,type:"shutter",colour:"8d8f8c"}),way=F.shop(5.6,7.6,{top:2.6,type:"open",goods:0,inside:1.4,room:"8f8b80",floor:"2f4a3f"}),lobby=F.shop(8.6,12.2,{top:3,type:"glass",panes:3,goods:0,inside:2,frame:"3a4a45",room:"9aa39c"});
      F.wall(0,13,0,3.9,[tam,way,lobby],{colour:"4c5551",kind:"stone",dirt:.3});F.box(.1,4.9,2.7,3.75,0,.07,{colour:"a9835a",kind:"slats"});F.box(.1,.55,.05,2.7,0,.05,{colour:"a9835a",kind:"slats"});
      F.sign(.3,4.7,2.95,3.6,{ground:null,w:.08,deep:.05,lines:[["譚仔雲南米線",.5,.5,.86,"#1f7a4a"]]});F.sign(4.62,5.1,1.2,2.2,{deep:.05,ground:"b3252a",lines:[["譚仔",.5,.3,.38,"#efc34a",{up:true}]]});
      for(const [a,b] of [[5.12,5.55],[7.65,8.2]])for(let v=.05;v<2.6;v+=.42)F.plane(a,b,v,v+.21,.05,{colour:"e2e0d6",kind:"stone"}),F.plane(a,b,v+.21,v+.42,.05,{colour:"39594b",kind:"stone"});
      F.sign(5.15,8.15,3.18,3.62,{ground:"e9e9e6",w:.05,deep:.12,glow:.25,lines:[["Art For Hair",.6,.5,.5,"#2a2a2a",LATIN],["6",.14,.5,.9,"#2a2a2a",LATIN],["3/F",.92,.5,.34,"#555",LATIN]]});
      F.sign(5.15,8.15,2.92,3.17,{ground:"e9e9e6",w:.05,deep:.12,glow:.25,lines:[["三木韓國料理",.45,.5,.8,"#b3252a"],["2/F",.92,.5,.5,"#555",LATIN]]});F.sign(5.15,8.15,2.62,2.91,{ground:"241c1c",w:.05,deep:.12,glow:.25,lines:[["Pizza Hut",.58,.5,.85,"#f3f0ea",{serif:true,italic:true}],["1F",.92,.5,.6,"#f3f0ea",LATIN]]});
      F.sign(8.7,12.3,3.1,3.85,{ground:null,w:.02,deep:.05,lines:[["宏貿發展大廈",.5,.24,.36,"#c9ccc6",{weight:600,gap:.13}],["MASS RESOURCES DEVELOPMENT",.5,.58,.18,"#c9ccc6",{serif:true}],["BUILDING",.5,.76,.18,"#c9ccc6",{serif:true}],["12 HUMPHREYS AVENUE",.5,.94,.13,"#c9ccc6",{serif:true}]]});
      // A closed shop towards the corner: grey boards with sheets stuck on them, a canvas band and bamboo in front (2022-07).
      F.plane(13,L,0,3.9,0,{colour:"5f6361",kind:"panel",dirt:.6});for(let u=14;u<L;u+=1.55)F.box(u-.03,u+.03,0,3.4,0,.05,metal("3d4040",{skip:"b"}));F.notices(16.4,21.6,1,2.4,11,.02);F.plane(20.2,L,0,2.9,.03,{colour:"dcdad3",kind:"paint",dirt:.4});
      const W=front(301.8,-53.9,300.5,-53.4);W.plane(0,W.L,0,3.9,.02,{colour:"dcdad3",kind:"paint",dirt:.4});
      for(const [a,b,c] of [[15.6,L-3.6,"5d7f9c"]]){F.slope(a,b,3.5,1.15,4.15,.95,{colour:c,kind:"cloth",dirt:.6});F.slope(a,b,4.15,.95,4.7,1.1,{colour:"9aa7ac",kind:"cloth",dirt:.6});F.slope(a,b,4.7,1.1,5.5,.9,{colour:"4a5056",kind:"cloth",dirt:.6});}
      const cane={colour:"b39a63",sides:4};for(const u of [17.6,19.3,21,L+.3])for(const w of [.25,1.2])F.pipe([[u,0,w],[u+.08,6.6+rand()*1.6,w]],.035,cane);for(const v of [2.1,3.4,5.6])F.pipe([[17.2,v,1.24],[L+.8,v+.06,1.24]],.03,cane);F.pipe([[17.6,.1,1.28],[20.9,5.6,1.28]],.03,cane);F.pipe([[L,.1,1.28],[19,5.4,1.28]],.03,cane);
      // The band and the glass; red words of the restaurants along the first and second floors.
      const E=L-3.75;F.box(0,E,3.9,5.3,-.1,.28,{...stone,skip:"b"});for(let u=1.3;u<E;u+=1.3)F.plane(u-.01,u+.01,3.9,5.3,.286,{colour:"2f3432",small:true});
      curtain(F,0,E,5.3,15,12,6,{glass:"3a4a4c",bar:"23282a",w:.12});F.plane(E,E+.35,3.9,15,.02,{colour:"191c1d",kind:"metal"});
      for(const [v,h,c,k] of [[5.55,2.9,"b08a55","room"],[8.5,.4,"3a1418","paint"],[10.65,.5,"a8302b","paint"],[11.2,1.75,"7d6240","room"],[13,.45,"a8302b","paint"]])for(let i=0;i<12;i++)if(k==="paint"||rand()<.6)F.plane(i*E/12+.06,(i+1)*E/12-.06,v,v+h,.165,{colour:c,kind:k,dirt:.2,small:true});
      flat(F,0,L,15,.3,-6,{colour:"77756f"});
      { // The corner (2022-07, 2018-07): a round bay of nine panes. Heights read off the photograph of 2022-07-06 to about .5 m: sills at
        // 5.4, 9, 10.6, 13.5, 15, 18 and 20.7; Pizza Hut, 三木 with lit windows, SIX, and dark glass between the storeys.
        const A=[302.9,-57.5],Z=[303.4,-51.8],B=[297.6,-52.8],n=9,at=k=>[0,1].map(i=>A[i]*(1-k)**2+Z[i]*2*k*(1-k)+B[i]*k*k),p=range(n+1,i=>at(i/n)),pale={colour:"c3c9c8",kind:"metal",dirt:.35},night={colour:"2c3c40",kind:"glass"};
        for(let i=0;i<n;i++){const G=front(...p[i],...p[i+1]),l=G.L,pn=(v0,v1,o)=>G.plane(0,l,v0,v1,0,{uv:[[0,0],[l,0],[l,v1-v0],[0,v1-v0]],dirt:.25,...o}),say=(v0,v1,ground,text,k,ink="#f2ece4",o={})=>G.sign(.05,l-.03,v0,v1,{w:.005,deep:.01,ground:null,px:70,glow:.35,draw:(c,w,h)=>{if(ground){c.fillStyle="#"+ground;c.fillRect(0,0,w,h);}letter(c,w,h,[text,.5,.52,k,ink,o]);}});
          G.plane(-.04,l+.04,3.9,5.35,.1,stone);flat(G,0,l,3.9,-2.2,.1,{colour:"56544f"});if(i>1)G.slope(0,l,3.3,.5,4.3,.25,{colour:"5d7f9c",kind:"cloth",dirt:.6});
          pn(5.35,8.3,{colour:i%3?"b98a4e":"8a6a42",kind:"room",light:.95});pn(8.3,9,{colour:"3a1418",kind:"paint"});if(i>6||i===1)say(8.35,8.95,"5c161c","Pizza Hut",.34,"#f3efe8",{serif:true,italic:true});
          pn(9,10.6,night);pn(10.6,11.75,{colour:"6d3a36",kind:"paint"});if(i&&i<8)say(10.65,11.7,i%4===1?"d08a45":"8a4a44",["","三","木","韓","國","料","理","◆"][i],.6,"#d9b8b0");pn(11.75,13,{colour:i%4===1?"d19a52":"4a3826",kind:"room",light:i%4===1?1.1:.7});say(13,13.5,"8f2f2b",i%2?"Sam":"Mok",.7,"#f6efe6",LATIN);
          pn(13.5,15,night);pn(15,18,{colour:i%4===2?"6c7d7a":"49605c",kind:"glass"});if(i>1)say(15.08,15.5,null,"SIX",.72,"#e8ecea",LATIN);pn(18,20.7,night);
          for(const v of [5.35,9,10.6,13.5,15,18,20.7])G.box(-.03,l+.03,v-.07,v+.07,-.02,.14,{...pale,skip:v>20?"blr":"blrt"});G.box(-.035,.035,5.4,20.7,0,.07,metal("15191b",{skip:"btu"}));}
        // Closed at the back over the podium roof; the straight dark stone beyond it, white boards below.
        const g={colour:"2a3335",kind:"glass"};front(300.6,-57.5,...A).plane(0,2.3,15,20.75,0,g);front(...B,297.6,-57.4).plane(0,4.6,15,20.75,0,g);street.area([...p,[297.6,-57.4],[300.6,-57.4]],"6f726f",{kind:"plaster",y:20.76});
        const X=front(...B,292.6,-52.75);X.plane(0,X.L,3.9,15.8,0,{colour:"3a3f3d",kind:"stone",dirt:.3});X.plane(1.2,3.6,6,8.6,.02,{colour:"232626",kind:"slats"});front(300.5,-53,297.6,-52.85).plane(0,2.9,0,3.9,0,{colour:"dcdad3",kind:"paint",dirt:.4});
        const M=front(...p[3],...p[6]);M.sign(.3,M.L-.2,7.45,8.2,{ground:null,w:.3,deep:.02,glow:.7,lines:[["Pizza Hut",.5,.5,.85,"#f6f2ea",{serif:true,italic:true}]]});
      }
      // Six, Sam Mok and Pizza Hut hang one over the other at the same mast.
      const u=8.55;F.box(u-.11,u+.11,5.3,19.2,.12,.34,metal("2c2d2f",{skip:"b"}));
      hang(F,u,15,18.5,5,{ground:"c9cfd1",edge:"6d7376",draw:(c,w,h)=>{c.strokeStyle="#26282b";c.lineWidth=w*.045;c.lineCap="butt";c.beginPath();c.arc(w*.52,h*.62,w*.17,2.6,8.9);c.stroke();c.beginPath();c.moveTo(w*.36,h*.56);c.quadraticCurveTo(w*.42,h*.2,w*.62,h*.05);c.stroke();letter(c,w,h,["SIX",.52,.58,.15,"#26282b",{latin:true,weight:500}]);letter(c,w,h,["Art For Hair",.52,.71,.055,"#26282b",LATIN]);letter(c,w,h,["3/F",.07,.08,.09,"#26282b",LATIN]);}});
      hang(F,u,10.7,14.1,5,{ground:"121316",edge:"8a3a68",glow:.4,draw:(c,w,h)=>{c.lineWidth=h*.05;for(const [k,t] of [["#e24a2f",0],["#3a78c9",1],["#e8b52f",2]]){c.strokeStyle=k;c.beginPath();c.ellipse(w*.25,h*(.25+t*.05),w*(.08-.015*t),h*.07,-.3,.2,4.4);c.stroke();}c.fillStyle="#e8b52f";c.beginPath();c.moveTo(w*.09,h*.33);c.quadraticCurveTo(w*.25,h*.55,w*.42,h*.33);c.quadraticCurveTo(w*.25,h*.44,w*.09,h*.33);c.fill();
        letter(c,w,h,["삼목",.67,.33,.32,"#35c98e"]);letter(c,w,h,["三木",.22,.66,.22,"#e23a2f"]);letter(c,w,h,["韓國料理",.65,.66,.18,"#e23a2f"]);letter(c,w,h,["Sam Mok Korean Restaurant 2/F",.5,.84,.095,"#58d3a0",LATIN]);}});
      const hut=(c,w,h,floor)=>{c.fillStyle="#241d1f";c.fillRect(0,h*.62,w,h*.38);c.fillStyle="#c5281f";c.beginPath();c.moveTo(w*.2,h*.5);c.quadraticCurveTo(w*.38,h*.44,w*.47,h*.17);c.lineTo(w*.6,h*.14);c.quadraticCurveTo(w*.62,h*.36,w*.82,h*.42);c.quadraticCurveTo(w*.5,h*.36,w*.2,h*.5);c.fill();letter(c,w,h,["Pizza Hut",.52,.8,.24,"#efece6",{serif:true,italic:true,weight:700}]);if(floor)letter(c,w,h,["1/F",.1,.13,.1,"#efece6",LATIN]);};
      hang(F,u,6.8,10.1,4.6,{ground:"651a20",edge:"33161a",glow:.2,draw:(c,w,h)=>hut(c,w,h,true)});
      const C=front(303.1,-55.7,299.3,-52.6);C.sign(.1,C.L-.1,4.5,7.4,{w:1.0,deep:.25,ground:"651a20",glow:.2,draw:(c,w,h)=>hut(c,w,h)});for(const x of [.6,C.L-.6])C.box(x-.05,x+.05,4.6,7.3,-.3,1.01,metal("33302e",{skip:"b"}));
    }

    // ==== 11: the houses step back on the map; the restaurants stand forward to the street line (2020-03, 2020-06, 2022-09). ====
    {
      const F=front(310.2,-87.1,307.6,-76.7),L=F.L,red={colour:"7b2b2e",kind:"slats",dirt:.4},wood={colour:"5b3a22",kind:"slats",dirt:.4};
      const eat=F.shop(1.7,7.5,{top:3.0,type:"glass",panes:5,goods:0,frame:"4c301d",room:"c69a5c",sill:.7}),way=F.gate(8.4,10.0,{top:2.9,colour:"8a5a34",bars:0,behind:"4a2f22"});
      F.wall(0,L,0,3.1,[eat,way],{colour:"8d6f4a",kind:"slats",dirt:.4});F.box(.1,1.4,.05,4.6,0,.08,{colour:"d8cdb8",kind:"paint"});F.plane(.45,1.05,.1,2.3,.09,{colour:"2b221d",kind:"room"});
      F.plane(0,L,3.1,7.1,0,{colour:"2f2420",kind:"slats"});for(let i=0;i<6;i++){const a=.5+i*1.75;F.window(a,a+1.35,5.2,6.35,{w:.03,deep:.02,panes:3,rows:3,frame:"8a4f27",glass:"241d1a",curtain:null});}F.box(0,L,6.45,6.95,0,.14,{colour:"a98235",kind:"grille"});
      // The gold frame of the dim sum shop, lamps under it (2022-09).
      F.box(1.2,7.9,3.05,5.0,.02,.34,{colour:"b98c34",kind:"grille",skip:"b"});F.sign(1.55,7.55,3.35,4.7,{w:.34,deep:.03,ground:"1d211f",draw:(c,w,h)=>{for(const [x,k,t] of [[.08,"#e2542c","好"],[.17,"#79b63a","好"]]){c.fillStyle=k;c.beginPath();c.arc(w*x,h*(k==="#e2542c"?.42:.6),h*.21,0,7);c.fill();letter(c,w,h,[t,x,k==="#e2542c"?.42:.6,.26,"#f6f2e6"]);}letter(c,w,h,["點心飲茶專門店",.62,.32,.34,"#ece6d2",{gap:.092,kai:true}]);letter(c,w,h,["椰子雞煲專賣店",.62,.72,.3,"#6cc24a",{gap:.092,kai:true}]);}});
      for(let i=0;i<13;i++)F.pipe([[1.5+i*.5,2.98,.4],[1.5+i*.5,3.05,.4]],.055,{colour:"ffe6b0",kind:"lamp",sides:4,cap:true});F.notices(5,7.4,.9,2.5,8,.05);
      F.sign(7.95,L,3.1,4.3,{w:.05,deep:.25,ground:"7d1f26",glow:.25,lines:[["江浙滬",.55,.34,.4,"#f3eee4",{kai:true}],["JIANGSU & ZHEJIANG",.55,.64,.13,"#f3eee4",LATIN],["江南美食",.6,.85,.18,"#e3c04a",{kai:true}]]});F.sign(10.1,L-.05,.3,2.9,{deep:.05,ground:"5a3a26",lines:[["江浙滬江南美食",.5,.1,.105,"#ead9a0",{up:true,kai:true}]]});
      // Three storeys in dark red: an eave with the name, a gallery, a second name, a gallery.
      F.box(-.1,L+.1,7.1,8.7,0,.85,{...red,skip:"b"});F.sign(0,L,7.2,8.6,{w:.86,deep:.03,ground:"74262b",glow:.2,draw:(c,w,h)=>{c.fillStyle="#f1ede4";c.beginPath();c.moveTo(w*.06,h*.55);c.quadraticCurveTo(w*.1,h*.95,w*.155,h*.5);c.lineTo(w*.15,h*.12);c.lineTo(w*.135,h*.5);c.fill();letter(c,w,h,["江浙滬",.31,.4,.5,"#f1ede4",{kai:true}]);letter(c,w,h,["JIANGSU & ZHEJIANG",.31,.8,.17,"#f1ede4",LATIN]);letter(c,w,h,["江南美食",.6,.42,.36,"#e3c04a",{kai:true}]);letter(c,w,h,["JIANGNAN CUISINE FOODS",.6,.8,.14,"#e3c04a",LATIN]);}});
      for(const [v,name] of [[8.7,1],[11.2,0]]){F.plane(0,L,v,v+2.5,-1.3,{colour:"3a211c",kind:"room"});flat(F,0,L,v,.55,-1.3,{colour:"5a2a26"});F.box(0,L,v+.15,v+.95,.45,.52,{colour:"5c2023",kind:"grille",skip:"u"});F.box(-.05,L+.05,v+1.9,v+2.5,-.2,.6,{...red,skip:"b"});F.sign(2.2,8.6,v+1.95,v+2.45,{w:.61,deep:.02,ground:null,glow:.3,lines:[["江浙滬",.32,.5,.95,"#f1ede4",{kai:true}],["江南美食",.72,.5,.75,"#e3c04a",{kai:true}]]});for(const u of [.2,3.7,7.2,L-.3])F.box(u,u+.14,v,v+1.9,.35,.5,{...red,skip:""});for(const u of [2.1,5.4,8.8])lantern(F,u,v+1.5,.2,.2);}
      flat(F,0,L,13.7,.6,-4.6,{colour:"6d6a64"});for(const [u,k] of [[.1,0],[L-.1,1]])for(let i=0;i<4;i++)lantern(F,u,9.0+i*1.15,1.0+.1*(i%2));
      // The board with dishes over the road, and the narrow uprights of the shop.
      hang(F,3.4,9.7,11.2,2.6,{ground:"dfe6d6",edge:"3f6a52",tie:1.8,draw:(c,w,h)=>{letter(c,w,h,["江浙滬",.5,.16,.2,"#2b3a2e",{kai:true}]);for(let i=0;i<3;i++){c.fillStyle="#f6f4ee";c.beginPath();c.ellipse(w*(.2+.3*i),h*.58,w*.13,h*.24,0,0,7);c.fill();c.fillStyle=["#9a3b22","#c98a3a","#7a4a2a"][i];c.beginPath();c.ellipse(w*(.2+.3*i),h*.57,w*.09,h*.15,0,0,7);c.fill();}}});
      hang(F,9.95,3.4,5.3,.6,{from:.35,ground:"23331f",edge:"8fae3a",tie:.4,lines:[["好好點心飲茶",.5,.1,.135,"#d8d04a",{up:true}]]});
    }

    // ==== 10 and 10A: pink houses with bays (2020-03, 2020-06). ====
    {
      const pink={colour:"b88188",dirt:.6},pale={colour:"cdb9b2",dirt:.7};
      const bay=(F,u0,u1,v,h)=>{F.box(u0,u1,v,v+h,0,.95,{...pink,skip:"b"});F.box(u0+.1,u1-.1,v+1.05,v+h-.35,.4,.97,{colour:"39424a",kind:"glass",skip:"b"});for(let i=0;i<=5;i++){const x=u0+.1+(u1-u0-.2)*i/5;F.box(x-.03,x+.03,v+1.05,v+h-.35,.95,1.0,metal("c6c8c4",{small:true,skip:"btu"}));}F.box(u0-.05,u1+.05,v+h-.1,v+h,0,1.1,{colour:"8a6a6a",kind:"metal",skip:"b"});};
      { // Golden 金麗 Cosmetic, the western house.
        const F=front(311.2,-91.6,310.2,-87.2),L=F.L,shop=F.shop(.35,L-.35,{top:2.75,type:"glass",panes:3,sells:"beauty",frame:"c989a5",lit:1});F.wall(0,L,0,13.3,[shop],pink);
        F.sign(.05,L-.05,2.85,3.65,{deep:.3,ground:"b5648d",glow:.35,lines:[["Golden",.2,.52,.42,"#f6eef2",LATIN],["金麗",.5,.5,.6,"#f6eef2"],["Cosmetic",.8,.52,.42,"#f6eef2",LATIN]]});for(const u of [.5,1.7,2.8,3.9])F.ac(u,4.1+.5*(u%1),{type:u<2?"split":"window",wide:.85});bay(F,.3,L-.3,5.6,3.0);bay(F,.3,L-.3,9.2,3.2);
      }
      { // 中華菜館, the eastern house: carved brown board, menus on the glass, red verses at the sides; a purple board above it.
        const F=front(313,-98.5,311.9,-94),L=F.L,shop=F.shop(.4,L-.4,{top:2.6,type:"glass",panes:4,goods:0,frame:"6d3517",room:"b0703a"});F.wall(0,L,0,13.3,[shop],pink);
        F.sign(0,L,2.65,3.65,{deep:.22,ground:"7a3a1c",edge:"c79a3e",glow:.2,lines:[["中華菜館",.52,.5,.68,"#e8b83c",{kai:true,gap:.17}]]});for(const [a,b,n] of [[.5,1.7,1],[2.9,4.1,1]])F.sign(a,b,.95,2.4,{w:-.17,deep:.03,ground:"efe5d4",draw:(c,w,h)=>{for(let i=0;i<15;i++){c.fillStyle=["#a3431f","#6e8f2e","#d2a13a","#8a3a2a"][(i*7)%4];c.beginPath();c.ellipse(w*(.18+.32*(i%3)),h*(.1+.2*Math.floor(i/3)),w*.12,h*.07,0,0,7);c.fill();}}});
        for(const u of [.02,L-.33])F.sign(u,u+.3,.2,2.6,{deep:.05,ground:"8d2a22",draw:(c,w,h)=>{c.fillStyle="#e0b04a";for(let i=0;i<9;i++)c.fillRect(w*.28,h*(.05+.105*i),w*.44,h*.07);}});
        F.sign(.05,L-.05,3.85,6.1,{deep:.2,ground:"8a2a58",draw:(c,w,h)=>{c.fillStyle="#d9cdd6";c.fillRect(w*.18,h*.22,w*.5,h*.4);c.fillStyle="#a84a78";c.fillRect(0,h*.68,w,h*.3);}});bay(F,.3,L-.3,6.4,2.9);bay(F,.3,L-.3,9.9,3.0);
        hang(F,.1,2.4,3.3,.8,{from:.25,ground:"d8b02c",edge:"a03a22",tie:.3,lines:[["菜館",.5,.28,.4,"#a3241c",{up:true}]]});
      }
      { // The entrance in the gap between them.
        const F=front(311.75,-94,311.05,-91.6),L=F.L,g=F.gate(.5,1.7,{top:2.5,colour:"6a6660"});F.wall(0,L,0,3.7,[g],pale);F.box(0,L,3.6,3.72,-.2,.5,{colour:"8f8a80"});F.ac(1.2,2.8,{wide:.8});}
    }

    // ==== 9 and 9A: 錦記 in brown, then the pawnshop, the cake shop and Zuitable in white (2020-03, 2020-06). ====
    {
      const F=front(316.1,-109.4,313.3,-98.6),L=F.L,white={colour:"b9b6ad",dirt:.8},brown={colour:"8d6e60",dirt:.65};
      const cake=F.shop(.25,3.8,{top:2.7,type:"glass",panes:2,sells:"goods",frame:"9b9d9c",room:"d9b884"}),pawn=F.shop(4.0,5.3,{top:2.7,type:"open",goods:0,inside:1.4,room:"b8a48c",floor:"8f8578"}),up=F.gate(5.7,6.9,{top:2.5,bars:0,behind:"26282a"}),gold=F.shop(7.35,L-.35,{top:2.5,type:"glass",panes:3,sells:"jewels",frame:"2a1d16",room:"b98b52"});
      const show=F.window(1.0,4.5,4.4,6.5,{panes:1,frame:"2a2c2f",glass:"232c36",curtain:null}),w1=F.window(7.9,10.2,4.7,6.3,{panes:3,frame:"d6d7d3",curtain:null}),upper=[[1.2,2.4],[3.6,4.8]].flatMap(([a,b])=>[7.9,11].map(v=>F.window(a,b,v,v+1.4,{frame:"8d8f8c"}))),w2=[7.6,10.6].map(v=>F.window(7.9,10.2,v,v+1.5,{panes:3,frame:"d6d7d3"}));
      F.wall(0,5.55,0,13.4,[cake,pawn,show,...upper],white);F.wall(5.55,L,0,13.4,[up,gold,w1,...w2],brown);flat(F,0,L,13.4,0,-3,{colour:"85827b"});F.box(0,.03,0,13.4,-2.4,0,white);F.plane(.25,.9,4.2,6.7,.03,{colour:"8f8d86",kind:"slats"});F.plane(4.6,5.4,4.2,6.7,.03,{colour:"8f8d86",kind:"slats"});
      F.sign(1.6,3.9,4.75,5.35,{ground:null,w:-.1,deep:.04,glow:.8,lines:[["ZUITABLE",.5,.5,.85,"#4b7df0",{serif:true,weight:400}]]});
      F.sign(0,3.85,2.8,3.85,{deep:.28,ground:"dfe3e2",glow:.3,draw:(c,w,h)=>{c.strokeStyle="#24594a";c.lineWidth=h*.07;c.beginPath();c.arc(w*.25,h*.38,h*.17,0,7);c.arc(w*.31,h*.6,h*.2,0,7);c.stroke();letter(c,w,h,["TAIPAN",.62,.42,.4,"#24594a",LATIN]);letter(c,w,h,["大班麵包西餅",.62,.76,.2,"#24594a"]);}});
      F.sign(3.95,5.45,2.8,3.85,{deep:.24,ground:"b3222a",glow:.3,lines:[["中聯大押",.5,.38,.4,"#f4eee6",{kai:true}],["CHUNG LUEN PAWN SHOP",.5,.78,.16,"#f4eee6",LATIN]]});F.sign(5.36,5.62,.5,2.6,{deep:.1,ground:"b3222a",glow:.2,lines:[["中聯大押",.5,.16,.2,"#f4eee6",{up:true,kai:true}]]});
      F.sign(5.7,6.25,2.55,3.1,{deep:.12,ground:"e8d9a0",glow:.3,lines:[["蓮花足浴",.5,.7,.3,"#7a2a6a"]]});F.sign(6.3,7.25,2.6,3.0,{deep:.12,ground:"4aa83c",glow:.3,lines:[["卡卡Mart",.58,.5,.55,"#f4f6ee"]]});
      F.sign(7.2,L-.1,2.6,3.9,{deep:.12,ground:"1b1413",glow:.2,lines:[["錦記",.5,.5,.56,"#f1ece2",{kai:true}]]});for(let i=0;i<9;i++)F.pipe([[7.5+i*.42,2.48,.2],[7.5+i*.42,2.56,.2]],.055,{colour:"ffe6b0",kind:"lamp",sides:4,cap:true});for(const u of [7.18,L-.2])F.box(u,u+.16,.05,3.9,0,.16,{colour:"b59a4a",kind:"stone",skip:"b"});F.awning(7.1,L,4.35,{reach:1.3,drop:.35,edge:.18,colour:"5a5450",scallop:false});
      // Over the road: the pawnshop's bat and coin and its red board, the cake shop's box (2020-03, 2020-09).
      const t={colour:"6f6c66",sides:4};
      hang(F,5.5,8.3,9.5,3.6,{ground:"b3222a",edge:"8a8780",tie:1.6,lines:[["中聯大押",.62,.4,.42,"#f4eee6",{kai:true}],["CHUNG LUEN PAWN SHOP",.62,.8,.15,"#f4eee6",LATIN]],draw:(c,w,h)=>{c.strokeStyle="#ecd9c6";c.lineWidth=h*.035;c.beginPath();c.arc(w*.14,h*.32,h*.2,0,7);c.arc(w*.14,h*.66,h*.22,0,7);c.stroke();letter(c,w,h,["押",.14,.67,.28,"#f4eee6",{kai:true}]);}});
      { // red shield and disc with bulbs round the edge
        const w=4.9;for(const k of [-.09,.09]){F.pipe([[6.6-k,7.6,w],[6.6+k,7.6,w]],.62,{colour:"b3221f",sides:18,cap:true,kind:"paint"});F.pipe([[6.6-k,8.5,w],[6.6+k,8.5,w]],.5,{colour:"b3221f",sides:14,cap:true,kind:"paint"});}
        for(const [v,h,x] of [[8.15,.7,"中聯"],[7.2,.8,"押"]])F.blade(6.6,v,v+h,{from:w-.45,reach:.9,deep:.2,ground:"b3221f",edge:"d9b04a",glow:.3,lines:[[x,.5,.52,.7,"#efc653",{kai:true}]]});for(const v of [7.4,8.6])F.pipe([[6.6,v+1.4,0],[6.6,v,w-.5]],.025,t);}
      hang(F,7.0,5.9,7.0,2.6,{ground:"d5d9d7",edge:"7e8280",tie:1.2,lines:[["TAIPAN",.62,.4,.36,"#24594a",LATIN],["大班麵包西餅",.62,.74,.2,"#24594a"]],draw:(c,w,h)=>{c.strokeStyle="#24594a";c.lineWidth=h*.06;c.beginPath();c.arc(w*.2,h*.4,h*.15,0,7);c.arc(w*.24,h*.62,h*.18,0,7);c.stroke();}});
      hang(F,6.95,4.0,4.8,1.0,{from:.25,ground:"6a4a33",edge:"8a6a4a",tie:.4,lines:[["ZUITABLE",.5,.6,.34,"#e8dcc4",{serif:true}]]});
      F.foot();
      {const h=facing(316.45,-108.6,0),o=paint("8f211d",{sides:10});h.pipe([[.5,0,0],[.5,.09,0]],.17,o);h.pipe([[.5,.09,0],[.5,.62,0]],.105,o);h.pipe([[.5,.6,0],[.5,.76,0]],[.15,.07],{...o,cap:true});h.pipe([[.26,.5,0],[.74,.5,0]],.06,{...o,cap:true});}
    }

    // ==== North, 3: 中國建設銀行 under black glass (2020-09); 4: 堪富利廣場 in brown stone, 中國銀行 below. ====
    {
      const F=front(320,-73.9,322.6,-84.9),L=F.L,cream={colour:"cbbfae",kind:"paint",dirt:.4};
      const a=F.shop(3.6,4.8,{top:2.5,type:"glass",panes:2,goods:0,inside:1,room:"d8c79a"}),b=F.shop(5.3,8.2,{top:2.5,type:"glass",panes:3,goods:0,inside:1.6,room:"d8c79a"}),door=F.gate(9.75,10.9,{top:2.7,bars:0,colour:"5a3a24",behind:"4a2e1c"});
      F.wall(0,L,0,3.0,[a,b,door],cream);F.box(9.4,L,0,3.9,0,.08,{colour:"7d5a44",kind:"stone",skip:"b"});F.gate(9.75,10.9,{top:2.7,bars:0,colour:"5a3a24",behind:"4a2e1c",deep:-.1});F.plane(0,L,3,4.6,0,{colour:"6f5d50",kind:"stone"});
      F.box(0,9.3,3.0,3.95,0,.3,paint("2446a8",{skip:"b"}));F.sign(1.4,9.2,3.12,3.95,{w:.3,deep:.12,ground:"e8eaea",glow:.35,draw:(c,w,h)=>{c.strokeStyle="#1f4fb0";c.lineWidth=h*.14;c.beginPath();c.arc(w*.09,h*.5,h*.24,.5,5.4);c.stroke();letter(c,w,h,["中国建设银行(亚洲)",.56,.4,.46,"#17181a"]);letter(c,w,h,["China Construction Bank (Asia)",.56,.77,.22,"#17181a",LATIN]);}});
      hang(F,.4,3.1,3.8,.9,{from:.25,ground:"2446a8",edge:"cfd4da",tie:.3,draw:(c,w,h)=>{c.strokeStyle="#eef0f2";c.lineWidth=h*.12;c.beginPath();c.arc(w*.5,h*.5,h*.26,.5,5.4);c.stroke();}});
      F.box(0,L,4.6,5.0,0,.35,{colour:"4a4744",kind:"metal",skip:"b"});curtain(F,0,L,5,15.4,8,7,{glass:"1d2226",bar:"111315",w:.06});flat(F,0,L,15.4,.1,-4,{colour:"6d6a64"});
      const G=front(322.6,-84.9,325.2,-96.2),M=G.L,stone={colour:"77615a",kind:"stone",dirt:.35},eyes=[];
      const bank=G.shop(.5,8.4,{top:2.7,type:"glass",panes:5,goods:0,inside:2,frame:"7d7f7e",room:"c6b8a0"}),hall=G.gate(9.4,10.8,{top:2.7,bars:0,colour:"9b9d9c",behind:"3a302c"});
      for(const u of [.55,9.75])for(const v of [5.5,8.3,11.1,13.9]){const high=v>13?.9:1.25;eyes.push(G.window(u,u+1.25,v,v+high,{panes:1,frame:"d5d2cb",glass:"2c3338",curtain:null,deep:.16,bar:.1}));}
      G.wall(0,M,0,15.4,[bank,hall,...eyes,{u0:2.6,u1:9.0,v0:5.2,v1:14.4,deep:.1}],stone);curtain(G,2.6,9.0,5.2,14.4,4,8,{glass:"39464d",bar:"2a2c2e",w:-.1});flat(G,0,M,15.4,0,-4,{colour:"6d6a64"});G.box(0,M,3.95,4.75,0,.3,{colour:"8f8c86",kind:"metal",skip:"b"});
      G.sign(.3,8.7,2.8,3.6,{deep:.2,ground:"9ea1a2",glow:.2,draw:(c,w,h)=>{c.strokeStyle="#a3222c";c.lineWidth=h*.09;c.beginPath();c.arc(w*.07,h*.5,h*.3,0,7);c.stroke();c.strokeRect(w*.07-h*.1,h*.4,h*.2,h*.2);letter(c,w,h,["中國銀行(香港)",.32,.5,.5,"#2a2224"]);letter(c,w,h,["BANK OF CHINA",.74,.5,.38,"#2a2224",{serif:true}]);}});
      G.sign(8.9,M-.1,2.95,3.75,{deep:.1,ground:"d9d6cf",lines:[["堪富利廣場",.5,.34,.36,"#4a3a36",{kai:true}],["Humphrey Plaza",.5,.74,.3,"#4a3a36",{serif:true}]]});F.foot();G.foot();
    }

    { // ==== 3, above and behind: a blank stained side towards Nathan Road, dark glass to the avenue (2020-09-16);
      // the rear to Cameron Road (2022-12-17, 2022-06-30): stained grey, small windows, a strip hung with machines. ====
      const W=front(337.3,-69.8,325.7,-72.6,{out:.12}),S=front(325.7,-72.6,328.3,-83.5,{out:.12}),R=front(339.9,-80.8,337.3,-69.8,{out:.12}),grey={colour:"b5b2aa",kind:"plaster",dirt:.95};
      W.plane(0,W.L+.12,15.4,51.7,0,{...grey,colour:"c3c2bc"});W.patch(1,8,30,49,"aaa9a4");
      curtain(S,0,S.L,15.4,51.7,7,11,{glass:"232b30",bar:"14181a"});
      R.plane(-.05,R.L+.05,0,51.7,0,grey);for(const [a,b,c,d,k] of [[4.8,8.2,6,22,"9f9c95"],[6.6,10.4,24,40,"c2bfb7"],[5,9.6,38,50,"a29f98"]])R.patch(a,b,c,d,k);
      // The strip: 1.8 to 4.9 m from its east end, two windows and up to four units a storey on iron racks. Storeys are 3.05 m.
      R.plane(1.8,4.85,12.3,51.7,.01,{colour:"8f8b84",kind:"plaster",dirt:1});for(let k=0;k<13;k++){const v=12.7+k*3.05;for(const a of [2.3,3.55]){eye(R,a,a+.85,v+1.35,v+2.5,{frame:"c4c5bf",glass:"4b5552",n:2});if(k!==4)unit(R,a+.42,v+.62,{type:"split",w:.12,colour:"d3d1c6"});if(k%3!==1)unit(R,a+.42,v-.02,{type:rand()<.6?"split":"window",w:.12,colour:"c4c1b5"});}
        R.box(2,4.6,v-.08,v-.03,.02,.72,metal("4d453d",{skip:"blr"}));R.pipe([[2,v+.95,.7],[4.6,v+.95,.7]],.022,{colour:"4d453d",sides:3});}
      for(const [u,r,c] of [[1.9,.07,"6b5a49"],[4.7,.08,"75604c"],[4.95,.06,"b9b6ad"],[7.9,.035,"6d6a64"],[9.55,.1,"d8d6cf"],[9.8,.05,"9b7c80"],[11.0,.07,"a8a49b"]])R.pipe([[u,3,.12],[u,51.4,.12]],r,{colour:c,sides:3});
      for(let k=0;k<16;k++){const v=4.6+k*3.03;eye(R,6.0,6.42,v,v+.95,{frame:"d5d4cc",glass:"6b716a",n:1,cloth:.7});if(k!==4)eye(R,10.35,10.77,v+.2,v+1.15,{frame:"d5d4cc",glass:"6b716a",n:1,cloth:.7});}
      for(const [u,v] of [[5.4,14.2],[5.15,13],[6.1,12.9]])unit(R,u,v,{wide:.95,type:"split"});
    }

    { // ==== 格蘭中心 Grand Centre behind the white flats: its tiled side, blank, a dark edge, plant and a mast (2022-07-06, 2020-09-16).
      // The recorded roof, 38.9 m, cannot be this tower: two cameras put its top at 72 to 77 m; 74 is used, to about 4 m. ====
      const F=front(346,-114.8,330.2,-119.1,{out:.15}),L=F.L;F.plane(0,L+.1,15.3,75.2,0,{colour:"d3d1c8",kind:"tile",dirt:.3});for(let v=18.4;v<75;v+=3.1)F.plane(0,L,v,v+.05,.01,{colour:"a3a29b",small:true});for(let u=1.4;u<L-1;u+=1.4)F.plane(u,u+.03,15.3,75.2,.01,{colour:"b1b0a8",small:true});
      F.box(L-.9,L+.15,15.3,75.6,0,.06,metal("4a4f50",{skip:"b"}));const o={colour:"6f7477",sides:4};F.pipe([[L-.5,75.2,-1],[L-.5,84,-1],[L-.5,92,-1]],[.13,.05],o);for(const [a,b] of [[75.2,78.5],[78.5,75.2]])F.pipe([[L-3,a,-1],[L-.5,b,-1]],.06,o);F.pipe([[L-3,75.2,-1],[L-3,78.5,-1],[L-.5,78.5,-1]],.06,o);F.slab([[L-9,75.2],[L-5.5,75.2],[L-8.6,82],[L-9,82]],-2,-1.8,{colour:"9a9d9c",kind:"slats"});
    }

    // ==== North, 5 and 5A: white flats with long balconies; signs of the shops stand in a row over the pavement (2020-06, 2020-09). ====
    {
      const F=front(325.2,-96.2,327.8,-107.3),L=F.L,white={colour:"c3c4bf",dirt:.75};
      const a=F.gate(.3,1.3,{top:2.6,colour:"8f9294"}),b=F.shop(1.6,4.6,{top:2.7,type:"glass",panes:3,goods:0,frame:"8f9294",room:"c3ae86"}),c=F.shop(5.2,6.4,{top:2.5,type:"open",inside:1,sells:"goods"}),e=F.shop(6.9,L-.3,{top:2.6,type:"glass",panes:4,goods:0,frame:"6b2a22",room:"c8955a"});
      F.wall(0,L,0,3.6,[a,b,c,e],white);F.sign(1.4,4.8,2.85,3.55,{deep:.2,ground:"b9b9b2",lines:[["5號廚房",.5,.5,.68,"#8a6d3a",{kai:true}]]});F.sign(6.7,L-.1,2.75,3.5,{deep:.3,ground:"a3202a",glow:.3,lines:[["釜山亞之媽韓國餐廳",.55,.36,.42,"#f4eee6"],["KOREAN RESTAURANT",.55,.78,.22,"#f4eee6",LATIN]],draw:(x,w,h)=>{x.fillStyle="#f0e6da";x.beginPath();x.arc(w*.07,h*.5,h*.34,0,7);x.fill();}});F.sign(5.0,6.6,2.6,3.5,{deep:.1,ground:"d9d8d2",draw:(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=["#c23a2a","#e0b53a","#2f5f9a","#e8e4da"][i%4];x.fillRect(w*(.04+.24*(i%4)),h*(.08+.46*Math.floor(i/4)),w*.21,h*.38);}}});
      F.plane(0,L,3.6,7,0,white);F.window(1.2,4.8,4.4,5.9,{w:.05,deep:.03,panes:5,frame:"b9bbb8"});F.box(5.4,L,4.0,6.6,0,.5,{colour:"1d1c1d",kind:"paint",skip:"b"});F.window(6,L-.6,4.4,6.1,{w:.53,deep:.02,panes:4,frame:"3a3a3a",glass:"2c2422",curtain:null});F.sign(5.6,L-.2,6.05,6.55,{ground:null,w:.52,deep:.03,lines:[["ARTLAND HAIR & BEAUTY",.5,.5,.72,"#d9d6cc",{latin:true,italic:true}]]});
      // Four storeys of balconies closed in with windows, machines hung outside.
      for(let k=0;k<5;k++){const v=7+k*3.35;F.box(0,L,v,v+1.25,0,.95,{...white,skip:"b"});F.box(.1,L-.1,v+1.25,v+2.7,.5,.9,{colour:"3b464b",kind:"glass",skip:"bt"});for(let i=0;i<=12;i++){const x=.1+(L-.2)*i/12;F.box(x-.03,x+.03,v+1.25,v+2.7,.88,.95,metal("c9cbc7",{small:true,skip:"btu"}));}F.box(0,L,v+2.7,v+3.35,0,.95,{...white,skip:"b"});if(k%2)F.slope(-.1,L+.1,v+2.75,1.75,v+3.05,.9,{colour:"5f6163",kind:"slats",dirt:.8});for(const u of [1.5+k*.7,5.2,8.2+k*.4])if(rand()<.75)F.ac(u,v+.3,{w:.92,type:rand()<.5?"split":"window",wide:.8});}
      flat(F,0,L,23.75,.95,-1,{colour:"85837d"});F.plane(0,L,23.7,24.4,0,white);
      // Artland's iron flourish and oval, the Korean board, JE Salon.
      const iron={colour:"2f3032",sides:4};for(const v of [8.2,9.1])F.pipe([[7.6,v+.8,.9],[7.6,v,5.4]],.025,iron);
      F.pipe([[7.51,8.35,4.2],[7.69,8.35,4.2]],.95,{colour:"2b2c2e",sides:22,cap:true,kind:"paint"});F.pipe([[7.69,8.35,4.2],[7.51,8.35,4.2]],.95,{colour:"2b2c2e",sides:22,cap:true,kind:"paint"});F.blade(7.6,7.8,8.9,{from:3.55,reach:1.3,deep:.2,ground:"2b2c2e",lines:[["ARTLAND",.5,.2,.2,"#dcd9cf",{italic:true,serif:true}],["HAIR &",.5,.47,.2,"#dcd9cf",{italic:true,serif:true}],["BEAUTY",.5,.73,.2,"#dcd9cf",{italic:true,serif:true}],["2/F",.5,.93,.13,"#dcd9cf",LATIN]]});
      for(const [v,w0,w1,t] of [[10.2,2.0,4.4,"ARTLAND"],[9.65,1.2,2.9,"HAIR"],[9.65,3.4,5.4,"BEAUTY"]]){F.blade(8.2,v,v+.36,{from:w0,reach:w1-w0,deep:.08,ground:"242527",lines:[[t,.5,.54,.7,"#d8d5ca",{italic:true,serif:true}]]});}F.pipe([[8.2,9.6,.9],[8.2,9.6,5.6]],.03,iron);F.pipe([[8.2,10.2,.9],[8.2,10.2,4.6]],.03,iron);for(let i=0;i<4;i++)F.pipe([[8.2,10.56,1.3+i],[8.2,11.0,1.6+i],[8.2,10.9,2.1+i],[8.2,10.56,2.2+i]],.018,iron);
      hang(F,9.2,4.6,6.0,2.4,{from:1.0,ground:"a3202a",edge:"d8d2c8",tie:.8,lines:[["釜山亞之媽韓國餐廳",.5,.6,.17,"#f4eee6"],["KOREAN RESTAURANT",.5,.85,.11,"#f4eee6",LATIN]],draw:(x,w,h)=>{x.fillStyle="#f0e6da";x.beginPath();x.arc(w*.5,h*.27,h*.18,0,7);x.fill();}});
      hang(F,L-.1,6.4,7.5,2.0,{from:1.2,ground:"1b1c1e",edge:"c9c6bd",tie:.9,lines:[["JE",.5,.4,.62,"#e9e7e0",LATIN],["SALON",.5,.82,.2,"#e9e7e0",LATIN]]});hang(F,4.9,3.7,4.5,1.6,{from:.3,ground:"e4e2da",edge:"8f8f8a",tie:.4});hang(F,2.9,2.95,3.5,1.6,{from:.35,ground:"20242a",edge:"3a3a38",tie:.3,lines:[["5號廚房",.5,.36,.5,"#d98b2b",{weight:700}],["小學名菜",.5,.8,.24,"#2f8a4a"]]});F.foot();
    }
    { // ==== 昌明眼鏡 at the corner of Carnarvon Mansion: three rows of white boards on the wall as generated (2020-06). ====
      const F=front(320,-122.9,317.6,-113,{out:.1}),L=F.L,row=(v0,v1,ground,deep,...lines)=>F.sign(.2,L,v0,v1,{deep,ground,glow:.35,lines});F.plane(0,L,.05,2.85,.02,{kind:"goods",colour:"dfe3dc",uv:[[0,0],[L,0],[L,2.8],[0,2.8]]});for(let i=0;i<=6;i++)F.box(.1+i*(L-.2)/6-.03,.1+i*(L-.2)/6+.03,0,2.85,.02,.1,metal("b9bcba",{skip:"b",small:true}));
      row(2.9,3.6,"ecebe6",.45,["COLORS IN OPTICS",.5,.5,.66,"#b3262c",LATIN]);row(3.7,4.2,"8d8f90",.2,["COLORS IN OPTICS CO",.45,.5,.6,"#d9dad8",LATIN]);row(4.4,6.2,"ecebe6",.5,["昌明眼鏡",.25,.5,.46,"#b3262c"],["COLORS IN OPTICS",.72,.5,.26,"#8a4a44",LATIN]);}
    // Cables that cross from house to house (2020-03, 2020-06).
    for(const [d,v] of [[-79,9.2],[-90,11.5],[-101,10.4]]){const a=wall(d),b=320-(d+73.9)*.232,G=front(a,d,b,d-1.5);G.pipe([[0,v,0],[G.L/2,v-.5,0],[G.L,v+.3,0]],.012,{colour:"2b2b2b",sides:3});}
  }
  // A crowd barrier: grey pipe with close uprights, along [s, d] corners.
  const barrier=p=>{for(let i=0;i+1<p.length;i++){const F=front(...p[i],...p[i+1]),n=Math.max(1,Math.round(F.L/2)),o={colour:"a9adac",sides:4};for(let k=0;k<n;k++){const a=F.L*k/n+.05,b=F.L*(k+1)/n-.05;F.pipe([[a,0,0],[a,1.02,0],[a+.08,1.1,0],[b-.08,1.1,0],[b,1.02,0],[b,0,0]],.024,o);F.pipe([[a,.18,0],[b,.18,0]],.016,o);for(let u=a+.16;u<b-.08;u+=.16)F.plane(u-.009,u+.009,.18,1.09,0,{colour:"a9adac",kind:"metal",small:true}),F.plane(u-.009,u+.009,.18,1.09,.004,{colour:"a9adac",kind:"metal",small:true});}}};
  // Paving with raised dots at a crossing.
  const dots=(s0,d0,s1,d1,c)=>street.area([[s0,d0],[s1,d0],[s1,d1],[s0,d1]],c,{kind:"tile",y:.019,dirt:.4});
  // A flat show window on a wall that stays: goods behind glass.
  const pane=(F,u0,u1,v0,v1,kind,colour,n=3)=>{F.plane(u0,u1,v0,v1,.03,{kind,colour,uv:[[0,0],[u1-u0,0],[u1-u0,v1-v0],[0,v1-v0]]});for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n;F.box(u-.03,u+.03,v0,v1,.03,.12,metal("8d8f8e",{small:true,skip:"b"}));}F.box(u0,u1,v1-.05,v1+.05,.03,.14,metal("8d8f8e",{small:true,skip:"b"}));};

  // ==================== 加拿分道 Carnarvon Road ====================
  // north  15-24  chain posts, barrier round the corner                                       2020-06, 2021-07, 2022-06
  //        29-33  Shop Easy; 33-40 L&K; 40-41 the stairs of 金冠大廈; 41-48 大新銀行            2022-06, 2022-11
  //        53-63  翠華餐廳 under a tiled canopy, glass above; 63-67 door of no. 2                2022-12
  //        67-71  利嘉大廈; 71-81 招商永隆銀行 in brown brick                                     2022-12
  //        83-116 樂友大廈: 銀龍茶餐廳, simple, Bang Bang, 肥仔記, Cony, 匯民醫療                2022-12
  // The camera of 2022-06-01 was fitted on five corners (1 per cent of the picture). The shops of the south side were
  // photographed too (2022-11), but not where they stand, so they are left out.
  {
    const S=[[-14,250.3],[-78,250.3]],N=[[-14,254.45],[-24,254.45],[-27,255.0],[-31,255.9],[-78,255.9],[-83,256.3]],kN=along(N),grey="4b4c4e";
    // The parking bay lies outside the lane on record: its asphalt, then kerbstones.
    for(const [a,b] of [[-24,-27],[-27,-31],[-31,-54],[-54,-78],[-78,-83]])street.area([[253.6,a],[kN(a),a],[kN(b),b],[253.6,b]],grey,{kind:"asphalt",y:.014,dirt:.5});
    for(let i=0;i+1<N.length;i++){const [a,b]=[N[i],N[i+1]];street.area([[a[1],a[0]],[a[1]+.18,a[0]],[b[1]+.18,b[0]],[b[1],b[0]]],"a39f96",{kind:"stone",y:.018,dirt:.5});}
    // The south kerb is one straight line past the station shed and the plant house: pale stone, a strip of red brick behind it, and
    // the edge of the asphalt made good to it (2022-06-01).
    for(let d=-13;d>-49;d-=5.4){const e=Math.max(-49,d-5.4);street.area([[250.29,d],[251.2,d],[251.2,e],[250.29,e]],grey,{kind:"asphalt",y:.0145,dirt:.5});street.area([[250.06,d],[250.31,d],[250.31,e],[250.06,e]],"aaa59b",{kind:"stone",y:.021,dirt:.45});if(d<-18)street.area([[249.55,d],[250.06,d],[250.06,e],[249.55,e]],"84503f",{kind:"tile",y:.019,dirt:.7});}
    { // The shed's street side is of polished steel, bright and dark bands under a rolled edge, over small steel tiles; the panel is white
      // over grey over yellow (2020-06-17, 2022-06-01). A skin .03 m before the shed of tst-fronts.js, and on the plant house beyond it.
      const shine=(c,w,h,list,seams)=>{const g=c.createLinearGradient(0,0,0,h);for(const [k,v] of list)g.addColorStop(k,v);c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<w;i+=2){c.fillStyle=`rgba(${i*37%5>2?"255,255,255":"20,24,28"},${(.02+.05*(i*13%7)/7).toFixed(3)})`;c.fillRect(i,0,1+i%3,h);}c.fillStyle="#4c5052";for(let i=1;i<seams;i++)c.fillRect(w*i/seams-1,0,2,h);};
      const rolled=[[0,"#fbfaf7"],[.3,"#f1efea"],[.38,"#8f8b86"],[.55,"#a29c94"],[.72,"#776f68"],[.84,"#b59f80"],[1,"#5f5a56"]],band=[[0,"#c9c5be"],[.35,"#8f8a84"],[.6,"#b3a898"],[1,"#7d7771"]],post=[["#8a8178",0],["#a39a90",.3],["#cfc9c1",.42],["#8d8379",.55],["#756b62",.8],["#b9b2a9",.93],["#8d857c",1]];
      const tiles=(F,a,b)=>{F.plane(a,b,.12,.74,.02,{colour:"8b8986",kind:"tile",uv:[[0,0],[(b-a)*3,0],[(b-a)*3,1.9],[0,1.9]],dirt:.35});F.plane(a,b,0,.12,.02,{colour:"2f3132",kind:"stone"});F.sign(a,b,.74,1,{ground:null,w:.02,deep:.012,px:46,draw:(c,w,h)=>shine(c,w,h,band,Math.round((b-a)/1.9))});};
      const panel=(F,a,b)=>{for(const [v0,v1,c] of [[1,1.62,"d8ae1f"],[1.62,1.86,"8f9294"],[1.86,2.72,"d2d4d2"]])for(let i=0,n=Math.max(1,Math.round((b-a)/1.83)),l=(b-a)/n;i<n;i++)F.plane(a+i*l+.008,a+(i+1)*l-.008,v0,v1,.022,{colour:c,kind:"metal",dirt:.2});F.plane(a,b,1,2.72,.02,{colour:"55595b",kind:"metal"});},eaves=(F,a,b,w)=>F.sign(a,b,2.72,3.37,{ground:null,w,deep:.012,px:46,draw:(c,W,h)=>shine(c,W,h,rolled,Math.round((b-a)/1.55))}),louvre=(F,a,b,v0=1,v1=2.72)=>{F.plane(a,b,v0,v1,.022,{colour:"3f4141",kind:"paint"});for(let v=v0+.03;v<v1-.04;v+=.132)F.plane(a,b,v,v+.07,.03,{colour:"a9adae",kind:"metal",small:true});};
      const F=front(249.6,-32.4,249.6,-18.4,{out:.01});tiles(F,0,12.3);panel(F,1.35,12.3);louvre(F,0,1.3);eaves(F,-.1,14.5,.165);
      F.sign(12.3,13.98,.12,2.72,{ground:null,w:.02,deep:.012,px:60,draw:(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);for(const [v,k] of post)g.addColorStop(k,v);c.fillStyle=g;c.fillRect(0,0,w,h);const s=c.createLinearGradient(0,0,0,h);s.addColorStop(0,"rgba(255,255,255,.18)");s.addColorStop(.7,"rgba(20,16,14,.1)");s.addColorStop(1,"rgba(20,16,14,.45)");c.fillStyle=s;c.fillRect(0,0,w,h);c.fillStyle="#3c3937";c.fillRect(w*.33,0,2,h);c.fillRect(w*.7,0,2,h);}});
      // The plant house, 8 m further: louvres all over its west end, a panel and louvres to the street. Its south and east sides are inferred.
      const A=front(249.6,-47.6,249.6,-40.7),B=front(249.6,-40.7,247,-40.7),C=front(247,-40.7,247,-47.6),D=front(247,-47.6,249.6,-47.6);for(const G of [A,B,C,D]){tiles(G,0,G.L);G.box(-.16,G.L+.16,2.72,3.37,0,.16,{colour:"a4aaac",kind:"metal",skip:"b"});eaves(G,-.16,G.L+.16,.165);if(G!==A)louvre(G,0,G.L);}
      panel(A,1.6,4.7);louvre(A,0,1.6);louvre(A,4.7,A.L,1,1.95);A.plane(4.7,A.L,1.95,2.72,.022,{colour:"8f9291",kind:"grille"});street.area([[246.85,-40.55],[249.75,-40.55],[249.75,-47.75],[246.85,-47.75]],"8c8f8f",{kind:"metal",y:3.38});A.foot(.5);
    }
    barrier([[249.7,-33],[249.85,-39.6]]);
    // Double yellow lines on both sides; the bays keep one line outside a white one.
    for(const k of [-.25,-.45])edge(S,k);for(const k of [.25,.45])edge(N.slice(0,4).concat([[-28.4,255.3]]).sort((a,b)=>b[0]-a[0]).filter(p=>p[0]>=-28.4),k);
    street.line(255.2,-28.4,253.1,-28.4,"c79a2b",.1);street.line(253.1,-28.4,253.1,-36.9,"c79a2b",.1);street.line(255.6,-28.65,253.35,-28.65,"d2d0c8",.09);street.line(253.35,-28.65,253.35,-49.5,"d2d0c8",.09);for(const d of [-34,-39.2,-44.4,-49.5])street.line(255.8,d,253.35,d,"d2d0c8",.09);
    for(const k of [.25,.45])edge([[-51,255.9],[-78,255.9]],k);
    // At the mouth no zebra: a band of pale concrete with worn words, dotted paving on both sides, an arrow (2020-06).
    street.area([[250.3,-8.6],[254.5,-8.6],[254.5,-13.4],[250.3,-13.4]],"98958d",{kind:"plaster",y:.017,dirt:.6});
    for(const [a,b] of [[254.65,255.5],[249.3,250.15]])dots(a,-9.4,b,-12.6,"b98f45");
    street.mark(253.4,-11,0,2.3,.95,(c,w,h)=>letter(c,w,h,["LOOK",.5,.52,.86,"#d8d6cf",LATIN]));
    street.mark(252.3,-18.2,-PI/2,.9,4.2,(c,w,h)=>{c.fillStyle="#d6d4cc";c.fillRect(w*.42,h*.3,w*.16,h*.68);c.beginPath();c.moveTo(w*.5,h*.02);c.lineTo(w*.9,h*.32);c.lineTo(w*.1,h*.32);c.fill();});
    for(const [s,d,w,l] of [[254.05,-25.6,.42,.7],[254.15,-26.4,.42,.7],[254.3,-27.2,.42,.7],[251.5,-22.5,.75,.75],[252.2,-39,.5,.7],[252.4,-43,.5,.7],[251.6,-41,.5,.7]])street.cover(s,d,w,l);
    chain([-15.2,-17.4,-19.6,-21.8].map(d=>[254.9,d]));barrier([[254.95,-22.4],[255.05,-24.6],[255.6,-26.8],[256.4,-28.7]]);parking(256.7,-29.9,PI/2);
    parking(256.5,-45.5,PI/2);

    { // ==== 金冠大廈, its side: grey metal panels, a band of louvres, two rows of square windows (2022-06, 2022-11). ====
      // This skin stands before the wall drawn in tst-east.js, which has none of this.
      const F=front(258.7,-27.6,258.4,-48.2,{out:.5}),L=F.L,u=d=>-27.6-d,panel={colour:"74777b",kind:"metal",dirt:.45},dark={colour:"2d2b2a",kind:"paint",dirt:.6};
      F.plane(0,L,4.9,6.65,.0,dark);F.plane(0,L,6.65,7.95,.04,{colour:"4e4a47",kind:"slats"});for(let x=0;x<L+.1;x+=2.06)F.box(x-.05,x+.05,6.65,7.95,.04,.12,metal("5d5b59",{small:true,skip:"b"}));
      const eyes=[];for(let i=0;i<9;i++){const a=.45+i*2.24;for(const [v,h] of [[8.3,1.2],[10.85,1.25]])eyes.push(F.window(a,a+1.4,v,v+h,{panes:1,frame:"5b5e60",glass:v<9?"5d7f7c":"20262a",curtain:v<9?undefined:null,deep:.25}));}
      F.wall(0,L,7.95,15.5,eyes,panel);for(let x=0;x<L;x+=2.24)F.plane(x-.012,x+.012,7.95,15.5,.006,{colour:"3f4143",small:true});for(const v of [10.2,12.8])F.plane(0,L,v-.012,v+.012,.006,{colour:"3f4143",small:true});F.plane(0,L,12.9,15.5,.01,{colour:"403f3f",kind:"slats",dirt:.8});
      F.box(0,.03,0,15.5,-.5,0,{...panel,skip:"b"});F.box(L-.03,L,0,15.5,-.5,0,{...panel,skip:"b"});flat(F,0,L,15.5,0,-.5,{colour:"55585a"});
      // Ground floor, west to east.
      F.plane(0,L,0,4.9,0,{colour:"4a4644",kind:"paint",dirt:.6});
      F.plane(1,2.6,.05,2.9,.03,{colour:"1f7a3c",kind:"paint"});F.papers([[1.25,2.3,1.2,2.6,"e3cf3a",8]],.05);pane(F,2.7,5.4,.1,2.85,"goods","d9c8a0",2);F.sign(.9,5.5,2.97,4.0,{deep:.25,ground:"e6cf2e",glow:.3,draw:(c,w,h)=>{[..."SHOPEASY"].forEach((t,i)=>letter(c,w,h,[t,.1+.105*i+(i>3?.03:0),.4,.6,i<4?"#c9302a":"#2459a8",LATIN]));letter(c,w,h,["SUPERSTORE",.5,.84,.2,"#2a2a2a",LATIN]);}});spots(F,1,5.4,4.1,4,.7);
      const a=u(-33.3),b=u(-39.7),tailor=(c,w,h)=>{c.fillStyle="#efe8e4";c.beginPath();c.moveTo(w*.05,h*.15);c.lineTo(w*.28,h*.15);c.lineTo(w*.25,h*.5);c.lineTo(w*.165,h*.62);c.lineTo(w*.08,h*.5);c.fill();letter(c,w,h,["L&K",.52,.32,.44,"#f4eeea",{serif:true,latin:true}]);letter(c,w,h,["BESPOKE TAILOR",.52,.7,.16,"#f4eeea",LATIN]);letter(c,w,h,["洋服定制",.91,.17,.18,"#f4eeea",{up:true}]);};
      pane(F,a+.05,b-.05,.1,2.75,"wear","d9c39a",4);F.sign(a,b,2.83,4.85,{deep:.35,ground:"8f1820",glow:.35,draw:(c,w,h)=>{c.fillStyle="#d9d9dc";c.beginPath();c.moveTo(w*.08,h*.2);c.lineTo(w*.26,h*.2);c.lineTo(w*.24,h*.6);c.lineTo(w*.17,h*.72);c.lineTo(w*.1,h*.6);c.fill();letter(c,w,h,["L&K",.62,.36,.52,"#eadfd8",{serif:true,latin:true}]);letter(c,w,h,["BESPOKE TAILOR",.62,.76,.17,"#eadfd8",LATIN]);}});
      F.awning(a,b,6.3,{reach:1.6,drop:.7,edge:.32,colour:"8f1a20",scallop:false});for(let i=0;i<7;i++)F.pipe([[a+.5+i*.9,2.76,.25],[a+.5+i*.9,2.82,.25]],.07,{colour:"fff2d8",kind:"lamp",sides:6,cap:true});
      for(const x of [a+.2,b-.1])hang(F,x,4.75,5.65,1.7,{from:.45,ground:"c52a86",edge:"77706c",tie:.5,glow:.5,draw:tailor});
      const g=u(-41.1);F.plane(b+.1,g,.05,3.0,.02,{colour:"8f938f",kind:"room"});for(let i=0;i<5;i++)F.box(b+.25,g-.15,.05+i*.17,.22+i*.17,.02,.4-i*.07,{colour:"8d8a84",kind:"stone",skip:"b"});F.sign(b+.05,g+.1,3.1,4.0,{deep:.2,ground:"3b2338",lines:[["金冠大廈",.5,.34,.36,"#d9d2d6"],["GOLDEN CROWN COURT",.5,.76,.16,"#d9d2d6",LATIN]]});
      const e=u(-47.8);F.sign(g+.1,e,2.85,4.3,{deep:.25,ground:"6d1a33",draw:(c,w,h)=>{const x0=w*.07,x1=w*.9,r=h*.38,y=h*.5;c.fillStyle="#eceae6";c.beginPath();c.arc(x0+r,y,r,Math.PI/2,Math.PI*1.5);c.arc(x1-r,y,r,-Math.PI/2,Math.PI/2);c.fill();letter(c,w,h,["大新銀行",.56,.38,.32,"#4a1a28",{kai:true,gap:.09}]);letter(c,w,h,["DAH SING BANK",.56,.7,.2,"#4a1a28",{serif:true}]);}});
      pane(F,g+1.2,e-2.0,.1,2.75,"room","d6a95e",3);F.box(g+.1,g+1.2,.0,2.85,0,.12,{colour:"b9b3a9",kind:"stone",skip:"b"});F.box(e-2,e,.0,2.85,0,.1,{colour:"b9b3a9",kind:"stone",skip:"b"});F.papers([[e-1.7,e-.3,.95,2.3,"8a8480",4]],.12);
      hang(F,e+.1,2.45,3.6,1.55,{from:.3,ground:"8a1d42",edge:"5d1530",tie:.5,glow:.2,lines:[["大新銀行",.5,.74,.24,"#f0e9ea"]]});F.foot();
    }
    { // ==== 2: 翠華餐廳 below a canopy of small white tiles, a wall of old glass above (2022-06, 2022-12). ====
      const F=front(258.6,-53,258.6,-67),L=F.L,tile={colour:"b7b0a4",kind:"tile",dirt:.7},pale={colour:"d8d2c4",kind:"stone",dirt:.35};
      const eat=F.shop(1.2,9.6,{top:2.35,type:"glass",panes:6,goods:0,frame:"6f7371",room:"8f8f7f",sill:.75}),door=F.shop(11.9,13.2,{top:2.5,type:"open",goods:0,inside:1.4,room:"d6d2c0"});
      F.wall(0,10.6,0,4.3,[eat],{colour:"8b8e8c",kind:"metal",dirt:.4});F.wall(10.6,L,0,4.3,[door],pale);F.plane(1.2,9.6,.05,.75,.02,{colour:"9aa39a",kind:"tile"});for(let i=0;i<14;i++)F.plane(1.25+i*.6,1.55+i*.6,.05,.75,.03,{colour:pick(["d9d6cb","3f5a4c","8a9a90","c98f86"]),small:true});F.plane(1.1,9.7,3.3,3.9,.02,{colour:"2b3230",kind:"glass"});
      F.sign(1.3,9.5,2.4,3.35,{deep:.15,ground:"9a9d9a",draw:(c,w,h)=>{c.fillStyle="#d3d4cf";c.beginPath();c.ellipse(w*.46,h*.5,w*.45,h*.46,0,0,7);c.fill();c.fillStyle="#c79a2e";for(let i=0;i<7;i++){c.beginPath();c.ellipse(w*(.17+.012*(i%2?1:-1)),h*(.22+.075*i),w*.014,h*.05,i%2?.6:-.6,0,7);c.fill();}letter(c,w,h,["翠華餐廳",.45,.46,.56,"#2f7a4a",{kai:true,gap:.09}]);letter(c,w,h,["Tsui Wah Restaurant",.7,.86,.2,"#e9e8e2",{serif:true}]);}});
      F.box(11.2,13.3,2.55,4.1,0,.1,{colour:"1d1f22",kind:"paint",skip:"b"});F.sign(11.3,13.2,2.65,4.05,{w:.1,deep:.02,ground:"1d1f22",lines:[["2",.5,.32,.4,"#e6e3da",{serif:true}],["CARNARVON",.5,.63,.13,"#e6e3da",{serif:true}],["加拿芬",.5,.8,.12,"#e6e3da"]]});for(const x of [10.6,13.4])F.box(x,x+.55,.05,.75,0,.04,{colour:"1b1c1e",kind:"stone",skip:"b"});
      F.box(-.2,L,4.3,5.35,0,1.25,{...tile,skip:"b"});F.pipe([[L,4.3,.6],[L,5.35,.6]],.65,{...tile,sides:14});for(let i=0;i<8;i++)F.pipe([[1+i*1.75,4.12,.9],[1+i*1.75,4.32,.9]],[.2,.12],{colour:"c9cac6",sides:8,cap:true,kind:"metal"});spots(F,.8,13.6,5.6,8,1.9);
      F.box(0,1.3,5.35,14.4,-.1,.25,{...tile,skip:"b"});F.plane(1.3,L,5.35,14.4,0,{colour:"6d6f6a",dirt:.6});curtain(F,1.35,L-.15,5.6,13.6,10,6,{glass:"5a6c66",bar:"b6bab4",w:.04});F.box(0,L,13.7,14.4,0,.3,{...tile,skip:"b"});flat(F,0,L,14.4,0,-4,{colour:"6d6a64"});F.ac(.5,6.4,{wide:.9});F.foot();
    }
    { // ==== 利嘉大廈 Lee Kar Building: brown brick ribs and hooded windows, 招商永隆銀行 below (2022-12). ====
      const F=front(258.5,-67.2,258.6,-80.6),L=F.L,brick={colour:"6f6562",kind:"tile",dirt:.45},pale={colour:"d8d2c4",kind:"stone",dirt:.35};
      const way=F.shop(1.0,3.0,{top:2.9,type:"open",goods:0,inside:2.2,room:"c08a4a",floor:"8a6a4a"}),s1=F.shop(4.0,8.6,{top:2.6,type:"shutter",colour:"8d8f8c"}),s2=F.shop(8.9,L-.3,{top:2.6,type:"glass",panes:3,goods:0,frame:"2a2a2c",room:"cfc9bb"});
      F.wall(0,3.7,0,5.2,[way],pale);F.wall(3.7,L,0,5.2,[s1,s2],{colour:"3a3838",kind:"paint",dirt:.4});F.sign(1.55,2.3,3.3,5.0,{deep:.05,ground:"4c4a48",lines:[["利嘉大廈",.5,.17,.2,"#cfcac0",{up:true,kai:true}]]});F.sign(.7,3.2,2.95,3.25,{deep:.03,ground:"bdb6a6",lines:[["Lee Kar Building",.5,.5,.6,"#3a3836",{serif:true}]]});
      F.sign(3.75,L-.05,2.9,4.75,{deep:.28,ground:"c8193c",glow:.35,lines:[["24",.07,.42,.24,"#f5eef0",LATIN],["小時自助銀行服務",.17,.44,.09,"#f5eef0"],["招商永隆銀行",.56,.4,.3,"#f5eef0",{gap:.055}],["CMB WING LUNG BANK",.56,.72,.13,"#f5eef0",{serif:true}]]});
      const eyes=[],bay=(L-.3)/6;for(let k=0;k<8;k++)for(let i=0;i<6;i++){const a=.3+i*bay;eyes.push(F.window(a,a+bay-.35,5.75+k*3,7.15+k*3,{panes:3,frame:"8a6f60",glass:"2f2b2b",deep:.35}));}F.wall(0,L,5.2,29.6,eyes,brick);
      for(let i=0;i<=6;i++)F.box(.3+i*bay-.3,.3+i*bay-.05,5.2,29.6,0,.55,{...brick,skip:"b"});for(let k=0;k<8;k++)F.slope(0,L,7.25+k*3,.5,7.75+k*3,.05,{colour:"45444a",kind:"slats",dirt:.5});flat(F,0,L,29.6,.5,-4,{colour:"6d6a64"});F.foot();
    }
    { // ==== 樂友大廈 Friends' House: the signs only; its walls stay as they are generated (2022-12). ====
      const F=front(260.4,-83.2,274.1,-98.9),L=F.L,G=front(274.1,-98.9,289.2,-116.2),o={w:.2,deep:.18};
      F.sign(.2,3.6,2.9,3.8,{...o,ground:"e0dcd8"});F.sign(3.8,8.2,2.9,3.8,{...o,ground:"1b1c1e",lines:[["銀龍茶餐廳",.5,.5,.62,"#d9d6cc",{kai:true}]]});F.sign(8.4,12.8,2.9,3.85,{...o,ground:"c9971f",glow:.3});F.sign(14.9,L-.1,2.7,3.75,{...o,ground:"b9793f",kind:"slats",glow:.2,lines:[["simple",.42,.5,.62,"#2a201a",LATIN]]});
      F.sign(12.9,L-.1,3.95,5.3,{w:.24,deep:.2,ground:"8f3a30",lines:[["BANG BANG",.48,.5,.42,"#1f1a18",{serif:true,weight:700}]]});F.sign(.2,7.6,6.4,7.6,{...o,ground:"cfe3d8",lines:[["Queenie Henna",.55,.5,.42,"#2f6a55",{serif:true,italic:true}]]});F.sign(7.8,12.6,6.4,7.7,{...o,ground:"2d3034",lines:[["古巴理髮廳",.55,.42,.36,"#d6d4cc"],["Cuban Barber",.55,.78,.2,"#d6d4cc",{italic:true}]]});
      G.sign(.3,7.4,2.75,3.8,{...o,ground:"d06a1c",glow:.35,lines:[["肥仔記麵家",.5,.5,.66,"#f2c63a",{kai:true}]]});G.sign(.3,9.2,4.0,5.2,{...o,ground:"dfe0c6",draw:(c,w,h)=>{c.strokeStyle="#2a3a34";c.lineWidth=h*.07;for(const x of [.12,.25]){c.beginPath();c.ellipse(w*x,h*.5,w*.055,h*.26,0,0,7);c.stroke();}letter(c,w,h,["光",.12,.5,.32,"#b8606a"]);letter(c,w,h,["藝",.25,.5,.32,"#b8606a"]);letter(c,w,h,["CONY",.49,.38,.42,"#b8606a",{serif:true}]);letter(c,w,h,["OPTICAL",.49,.78,.2,"#b8606a",{serif:true}]);letter(c,w,h,["光藝眼鏡",.81,.5,.4,"#b8606a"]);}});
      G.sign(7.6,9.4,2.95,3.7,{...o,ground:"6a4a2c",lines:[["樂友大廈",.5,.36,.36,"#d9c08a"],["Friends' House",.5,.76,.22,"#d9c08a",{serif:true}]]});G.sign(9.6,12.6,2.8,3.8,{...o,ground:"1a1b1d"});G.sign(12.8,17.6,2.8,3.8,{...o,ground:"a9aaa6",lines:[["匯民醫療中心",.6,.36,.36,"#6a4a2a"],["Asia Priority Medical",.6,.74,.24,"#6a4a2a",{italic:true}]]});
      for(const [H,l] of [[F,[[1.2,8.6,0],[5,8.6,1],[9.4,8.4,0],[14,5.8,1],[18,9.4,0]]],[G,[[2.2,8.2,0],[5.6,8.2,1],[11,4.6,0],[16.4,4.6,0],[14,8.0,1]]]])for(const [x,v,t] of l)H.ac(x,v,{type:t?"window":"split"});
    }
  }

  // ==================== 金馬倫道 Cameron Road ====================
  // north  15-20  barrier, plate; worn words on concrete, one yellow line, no zebra             2022-08
  //        59-68  Believe under maroon tiles; 68 the tall sign of 太興廣場 Tern Plaza             2022-08
  //        69-87  OxyAir, me, Mood, 爭鮮, a red corner shop; 譚仔三哥 on the first floor          2022-08
  // south  46-84  maroon gantry and iron hoarding; over them the rears of 文遜大廈 and 金鑾大廈      2022-06, 2022-12
  //        84-96  The Otto Hotel, 味軒燒鵝餐廳                                                  2022-12
  //        96-109 宏威中心 and 富邦銀行; 109-121 合成大藥房                                       2022-08, 2022-12
  // The camera of 2022-12-17 was fitted on five corners (.7 per cent). The rears were matched to
  // the photograph of 2022-06-30, whose camera has four corners only: their columns of windows are about 2 m sure.
  {
    const mid=[[-7,366],[-56,366],[-67.1,367.3],[-79.7,369.3],[-95.2,371.5],[-121,376.5]],S=mid.map(([d,s])=>[d,s-3.2]),N=mid.map(([d,s])=>[d,s+3.2]),kS=along(S),kN=along(N);
    const cuts=[-12.5,-17,-22,-27,-32,-37,-42,-47,-52,-57,-62,-67.1,-73,-79.7,-84.5,-89,-95.2,-101,-107,-113,-118];
    for(let i=0;i+1<cuts.length;i++){const [a,b]=[cuts[i],cuts[i+1]],m=d=>kS(d)*.5+kN(d)*.5;for(const [p,q] of [[kS,m],[m,kN]])street.area([[p(a),a],[q(a),a],[q(b),b],[p(b),b]],pick(["908b82","96918a","89857e"]),{kind:"plaster",y:.016,dirt:.75});street.line(kS(a),a,kN(a),a,"45433e",.03);street.line(m(a),a,m(b),b,"45433e",.03);}
    const part=(l,a,b)=>[[a,along(l)(a)],...l.filter(p=>p[0]<a&&p[0]>b),[b,along(l)(b)]];edge(part(S,-13,-118),-.28);edge(part(N,-13,-57),.28);edge(part(N,-88,-90),.28);
    street.line(kN(-59)-2.1,-59,kN(-67)-2.1,-67,"d2d0c8",.09);street.line(kN(-67)-2.1,-67,kN(-79.7)-2.1,-79.7,"d2d0c8",.09);street.line(kN(-79.7)-2.1,-79.7,kN(-86)-2.1,-86,"d2d0c8",.09);
    street.mark(367.9,-14.6,0,3.6,1.0,(c,w,h)=>{c.globalAlpha=.7;c.fillStyle="#d8d6cf";c.beginPath();c.moveTo(w*.99,h*.5);c.lineTo(w*.86,h*.2);c.lineTo(w*.86,h*.4);c.lineTo(w*.74,h*.4);c.lineTo(w*.74,h*.6);c.lineTo(w*.86,h*.6);c.lineTo(w*.86,h*.8);c.fill();letter(c,w,h,["望右",.55,.5,.7,"#d8d6cf"]);letter(c,w,h,["LOOK",.2,.5,.55,"#d8d6cf",LATIN]);c.globalAlpha=1;});   // worn: the arrow is plain, the words inferred from it
    dots(369.4,-12.8,370.3,-16,"6f706e");for(const [s,d,w,l] of [[374.0,-91,.9,.45],[369.4,-73,.8,.5],[371.8,-76,.8,.5],[366,-50,.7,.7],[368.9,-86,.6,.6]])street.cover(s,d,w,l);
    barrier([[369.65,-15.2],[369.65,-19.4]]);

    // Lamp with a purple foot, plates, a yellow pole.
    const lamp=(s,d,turn)=>{put("post",s,d,2.4,"6d5a96");const F=facing(s,d,turn),o={colour:"8f999d",sides:8};F.pipe([[.5,0,0],[.5,2.4,0]],.105,{colour:"6d5a96",sides:8,kind:"paint"});F.pipe([[.5,2.4,0],[.5,9,0]],[.085,.06],o);F.pipe([[.5,9,0],[.5,9.5,1.9]],.035,o);F.box(.38,.62,9.42,9.56,1.7,2.4,metal("b5b8b9",{small:true,skip:""}));};
    lamp(367.0,-90.5,0);street.name("even",367.6,even(367.6)+95.7,0,["Cameron Road","金馬倫道","14C-10","10-2"]);noStop(kN(-57.6)+.5,-57.6,PI/2);

    { // ==== 太興廣場 Tern Plaza: maroon tiles and green glass, a white and a brown shop below (2022-08). ====
      const mar={colour:"6b444e",kind:"tile",dirt:.3},A=front(375.3,-59.1,375.2,-68.1,{out:.15}),l=A.L,F=front(375.2,-68.1,378.5,-87.1),L=F.L,GL="33504a";
      // The narrow part west of the sign; the tower behind it stays as generated.
      A.plane(0,l,3.7,15.4,0,mar);for(const [v,h] of [[4.6,1.9],[7.3,2.0],[10.4,1.7],[13,1.3]]){curtain(A,.9,l-1.2,v,v+h,5,1,{glass:v<8?"57513f":GL,bar:"7a6a6c",w:.03});}A.papers([[1.1,2.3,4.8,6.3,"2c2620",3],[2.6,3.9,4.8,6.3,"8f6a3a",3],[4.2,5.4,4.8,6.3,"8f6a3a",3],[1.1,2.3,7.5,9.1,"c99a4a",3],[2.7,3.9,7.5,9.1,"8fb09a",3],[4.3,5.5,7.5,9.1,"8fb09a",3]],.1);
      A.plane(0,l,0,3.7,0,{colour:"cfccc4",kind:"paint"});pane(A,.4,6.6,.1,2.75,"wear","e0cfae",3);A.sign(.3,6.7,2.85,3.65,{deep:.15,ground:"d9d8d2",lines:[["BELIEVE",.35,.5,.5,"#5a5650",LATIN]]});A.plane(7,8.7,.05,2.7,.03,{colour:"7a5238",kind:"room"});A.sign(6.9,8.8,2.8,3.5,{deep:.1,ground:"4a3a30"});A.foot();
      const oxy=F.shop(.7,5.2,{top:2.7,type:"glass",panes:3,sells:"beauty",frame:"d8d8d2"}),me=F.shop(5.6,9.8,{top:2.6,type:"open",sells:"goods",room:"b98a55"}),mood=F.shop(10.1,13.5,{top:2.7,type:"open",sells:"wear",room:"d9d2c4",inside:3}),sushi=F.shop(13.8,15.8,{top:2.5,type:"glass",panes:2,goods:0,frame:"a8812f",room:"c4662f"}),red=F.shop(16.2,L-.2,{top:2.8,type:"glass",panes:2,goods:.3,frame:"c1121c",room:"e6e2de"}),eyes=[oxy,me,mood,sushi,red];
      F.wall(0,L,0,3.9,eyes,{colour:"cfcbc3",kind:"paint",dirt:.3});F.plane(0,L,3.9,14.4,0,mar);F.box(0,L,3.75,4.05,0,.7,{colour:"8c8984",kind:"metal",skip:"b"});for(const [v,h,c] of [[4.4,2.1,"26231f"],[6.55,.7,"3b3a38"],[8.1,1.9,GL],[10.05,.5,"54706a"],[11.5,1.7,GL],[13.25,.5,"54706a"]])curtain(F,.9,L-.5,v,v+h,9,1,{glass:c,bar:"7a6a6c",w:.03});
      F.sign(4.4,14.2,4.55,6.35,{ground:null,w:.1,deep:.05,glow:.9,lines:[["譚仔三哥",.42,.5,.72,"#f3efda",{gap:.17}]]});F.sign(.6,5.3,2.8,3.65,{deep:.25,ground:"e6e8e2",glow:.4,lines:[["OxyAIR",.45,.5,.66,"#4aa9b8",LATIN]]});F.sign(5.5,9.9,2.75,3.65,{deep:.22,ground:"7a4a2c",kind:"slats",lines:[["me",.9,.6,.45,"#efe9dc",LATIN]]});F.sign(10.0,13.6,2.8,3.65,{deep:.3,ground:"efefec",glow:.4,lines:[["Mood",.5,.5,.5,"#fdfdfb",{serif:true,italic:true,shade:"#8a8a86"}]]});
      F.sign(13.7,15.9,3.15,4.5,{deep:.35,ground:"1a1a1a",lines:[["爭鮮",.5,.5,.55,"#f0eee6"]]});F.sign(13.7,15.9,2.55,3.12,{deep:.2,ground:"a8812f",lines:[["SUSHI",.5,.3,.36,"#e6d9a8",LATIN],["EXPRESS",.5,.72,.36,"#e6d9a8",LATIN]]});F.sign(16.0,L,2.85,3.75,{deep:.4,ground:"c8141f",glow:.35});
      spots(F,.8,15.6,3.9,7,.9);flat(F,0,L,14.4,0,-5,{colour:"6d6a64"});F.foot();
      const names=[["太興廣場",4.0,4.7,"5d2432"],["",4.8,6.7,"2b2b2e"],["",6.9,8.8,"5a3340"],["",9.0,10.9,"3b4a63"],["",11.1,12.9,"a3527a"]];for(const [t,a,b,c] of names)F.blade(.05,a,b,{from:.25,reach:1.55,deep:.35,ground:c,edge:"a9a4a2",glow:.2,lines:t?[["太興廣場",.5,.34,.42,"#efe6e2"],["Tern Plaza",.5,.78,.3,"#efe6e2",LATIN]]:a<5?[["爭鮮",.5,.35,.34,"#d9d6cc"],["SUSHI EXPRESS",.5,.8,.12,"#d9d6cc",LATIN]]:[]});for(const w of [.2,1.85])F.pipe([[.05,3.9,w],[.05,13.2,w]],.04,{colour:"8d8986",sides:4});
    }
    { // ==== The building site: iron hoarding, a maroon gantry over the pavement (2022-06, 2022-12). ====
      const F=front(361.1,-84.3,359.8,-46.4),L=F.L,mar=paint("74231f"),post=(u,w,v)=>F.box(u-.12,u+.12,0,v,w-.12,w+.12,mar);
      F.plane(0,L,0,2.6,0,{colour:"9a9b98",kind:"slats",dirt:.7});F.plane(0,L,2.6,2.75,.01,paint("5a1d1a"));
      F.box(-.6,3.4,3.55,4.7,.1,2.4,mar);for(const u of [3.2,8.4,14,20,26,32,L-.5])for(const w of [.35,2.3])post(u,w,u<9?7.2:3.7);
      F.box(3.2,8.8,5.7,7.3,2.2,2.32,mar);F.box(3.2,8.8,5.6,5.75,0,2.3,{...mar,colour:"4a1a18"});F.box(3.2,3.32,5.7,7.3,0,2.3,mar);F.box(3.4,L,3.5,3.7,0,2.4,{...mar,colour:"4a1a18"});F.box(3.4,L,3.7,4.6,2.3,2.4,mar);
      for(const [a,b] of [[3.2,8.4],[14,20],[26,32]])for(const [v0,v1] of [[2.7,3.6]])F.pipe([[a,v0,2.3],[(a+b)/2,v1,2.3],[b,v0,2.3]],.05,{colour:"74231f",sides:4});for(let u=5;u<L;u+=6)F.box(u,u+1.2,3.42,3.5,1.1,1.25,{colour:"eef0ea",kind:"lamp",small:true,skip:""});
      // The net tower behind the site is 堪富利士道 1-2A, drawn in tst-north.js. A grey sheet above the gantry (2022-12-17).
      facing(359.5,-81.1,0,3.1).sign(0,3.1,4.75,7.3,{w:0,deep:.02,ground:"a3a5a5",draw:(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h*.3);for(let i=0;i<9;i++)g.addColorStop(i/8,i%2?"#8f9293":"#b4b6b6");c.fillStyle=g;c.fillRect(0,0,w,h);letter(c,w,h,["隔音屏障",.55,.42,.3,"#26282a",{kai:true,gap:.24}]);}});for(const u of [0,3.1])facing(359.5,-81.1,0,3.1).pipe([[u,3.6,-.03],[u,7.6,-.03]],.04,{colour:"74231f",sides:4});
    }
    { // ==== The rear of 文遜大廈 Manson House: white, dark windows in five columns, white pipes (2022-06-30). ====
      const F=front(317,-41.7,340.4,-41.9,{out:.15}),N=front(340.4,-41.9,340.4,-39,{out:.12}),V=front(344.1,-39,344.1,-35,{out:.12}),white={colour:"dfe2de",dirt:.35},pipe={colour:"eef0ec",sides:3};
      F.plane(-.1,F.L+.12,8.7,51.4,0,white);N.plane(0,N.L,8.7,51.4,0,{...white,colour:"d3d6d2"});V.plane(0,V.L,8.7,51.4,0,{colour:"e3e1da",dirt:.35});for(const v of [48.9,45.8,20.6])F.plane(0,F.L,v,v+.05,.01,{colour:"b9bdba",small:true});
      for(let k=0;k<9;k++){const v=46.55-k*3.081;for(const a of [1.2,5.4,9.6,13.5,18.3])eye(F,a,a+(a>18?1.85:2.2),v,v+1.5,{glass:"344044",cloth:.55});for(const a of [3.9,8.2,12.1,16.95])eye(F,a,a+.8,v+.1,v+1.4,{glass:"31403f",n:1,cloth:.3});
        for(const a of [.3,1.75])eye(N,a,a+.85,v,v+1.5,{glass:"414b4b"});unit(N,1.0,v-.65,{type:"window",wide:.7});for(const a of [.4,1.6,2.8])eye(V,a,a+.85,v+.2,v+1.2,{frame:"6b5a44",glass:"b8924c",n:1,cloth:0});}
      for(const [u,a,b] of [[18.6,17.9,1],[19.9,18.2,1],[13.8,15.6,1],[18.9,13.4,1],[20.2,13.6,1]])eye(F,u,u+.75,a,a+b,{n:1});
      for(const u of [3.4,8.0,12.95,16.4,20.7,21.7,22.7])F.pipe([[u,11+(u%3),.1],[u,50.2,.1]],.06,pipe);for(const u of [1.25,1.45])N.pipe([[u,9,.12],[u,49,.12]],.055,pipe);for(const [a,b,v] of [[16.4,21.7,15.2],[17.2,22.7,14.4],[18.4,20.7,16.9],[15.2,22.7,12.2]])F.pipe([[a,v-1.2,.12],[a,v,.12],[b,v+.1,.12]],.055,pipe);for(let k=0;k<8;k++)F.pipe([[20.7,44.6-k*3.081,.1],[22.7,45.3-k*3.081,.1]],.035,pipe);
      F.box(6,12,51.3,54.6,-6,-1.5,{...white,skip:"u"});
    }
    { // ==== The rear of 金鑾大廈 Majestic House: dark grey, hung with machines and drains (2022-06-30); the northern half inferred. ====
      const F=front(344.2,-45.9,360.2,-46,{out:.15}),L=F.L,wall={colour:"6f747c",dirt:.5},ledge={colour:"5d626a",dirt:.6,skip:"blr"};F.plane(-.1,L,3.5,50.8,0,wall);
      for(let k=0;k<13;k++){const v=9.95+k*2.95,w={frame:"d9dad6",glass:"3d484b"};if(k<13&&v<48){const teal=k===3||k===9;eye(F,1.0,2.5,v+.95,v+2.25,{...w,n:3,glass:teal?"3d8a7a":w.glass,cloth:teal?0:.4});F.box(.85,2.65,v+.8,v+.9,0,.14,ledge);
          for(const a of [3.15,4.85,6.4])eye(F,a,a+.55,v+1,v+2.2,{...w,n:1});eye(F,8.6,10.1,v+.95,v+2.25,{...w,n:3});for(const a of [11.2,13.1])eye(F,a,a+.6,v+1,v+2.2,{...w,n:1});
          for(const [a,p] of [[1.25,.6],[2.2,.75],[3.4,.35],[5.1,.75],[6.7,.8],[8.9,.6],[9.8,.6],[11.6,.5],[13.5,.5]])if(rand()<p)unit(F,a,v+(rand()<.75?.12:.85)+rand()*.15,{type:rand()<.7?"split":"window",wide:.78,colour:pick(["d9d8d0","cfcdc2","b9b8b0"])});
          F.box(0,4.2,v-.1,v,0,.07,ledge);}}
      drain(F,[[2.95,5,49.5],[3.9,5,49.5],[4.1,5,46],[4.35,5,49.5],[4.6,9,49.5],[5.75,5,49.5],[6.0,5,44],[7.5,5,49.5],[7.8,5,49.5],[8.1,8,49.5],[10.6,5,49.5],[12.4,5,49.5],[12.7,5,47]],"888d95");for(let k=0;k<11;k++)F.pipe([[2.95+(k%3)*.9,13+k*3.05,.14],[5.75+(k%2)*1.9,13.5+k*3.05,.14]],.04,{colour:"70757e",sides:3});
    }
    { // ==== 8: The Otto Hotel, a skin of grey ribs with a sail of white and green glass; 味軒燒鵝餐廳 below (2022-12). ====
      const F=front(363.8,-96.3,361.2,-84.5,{out:.2}),L=F.L,rib={colour:"8b8c8e",kind:"shutter",dirt:.3},left=[[4.95,1.41],[7.5,1.65],[8.8,1.85],[9.6,2.1],[10.3,2.46],[10.8,3.0],[11.2,3.86],[11.6,7],[11.8,11.6]],at=v=>{for(let i=1;i<left.length;i++)if(v<=left[i][0]){const [a,b]=[left[i-1],left[i]];return a[1]+(b[1]-a[1])*(v-a[0])/(b[0]-a[0]);}return 11.6;};
      F.plane(0,L,0,12.2,0,rib);F.box(0,L,12.1,12.25,-.2,.05,metal("8d8e90"));
      { // Above, 3 m further back: the white strips stand 1.2 m apart in the two photographs, which only that distance explains. Dark
        // glass in panes of .94 m, storeys of 3.1 m cut at 0, 1.4, 1.95 and 2.5; strips in pairs, thin and broad, out of step; a white
        // curve that sweeps up at the right. Read up to 30 m, inferred above.
        const K=front(360.87,-96.96,358.27,-85.16,{out:.12}),M=K.L,T=77.1,G1=M-.25,line=metal("171c1f",{small:true}),low=[[1.1,12.2,16.8],[4.9,12.2,16.8],[7.8,12.2,16.8],[2.05,16.8,22.2],[3.9,16.8,22.2],[9.7,16.8,22.2],[3.2,22.2,25],[6.8,22.2,25],[8.6,22.2,25],[5.15,25,27.9],[7.9,25,30.5],[9.7,25,30.5]],bars=[...low];
        for(let k=1;k<4;k++)for(const [u,a,b] of low){const c=18.3*k,v=Math.max(a+c,30.5);if(Math.min(T,b+c)-v>1)bars.push([(u+3.3*k-.9)%9+.9,v,Math.min(T,b+c)]);}
        for(let v=11.7;v<T;v+=3.1)for(let i=0;i<4;i++)K.plane(G1*i/4,G1*(i+1)/4,Math.max(12.2,v),Math.min(T,v+3.1),.01,{colour:pick(["1c2f34","233a3f","19282f","294145","1f2c36"]),kind:"glass",dirt:.2,uv:[[0,0],[2.6,0],[2.6,3],[0,3]]});
        for(let i=0;i<=13;i++){const u=G1*i/13;K.plane(u-.02,u+.02,12.2,T,.025,line);}for(let v=14.8;v<T;v+=3.1)for(const h of [0,1.4,1.95,2.5])if(v+h<T)K.plane(0,G1,v+h-.02,v+h+.02,.024,line);
        K.plane(G1,M,12.2,T,.05,metal("74777a"));K.box(-.12,0,12.2,T,-.12,.05,metal("74777a",{skip:"b"}));K.box(M,M+.12,12.2,T,-.12,.05,metal("74777a",{skip:"b"}));
        for(const [u,a,b] of bars){K.box(u-.24,u-.18,a,b,.02,.09,paint("c4c6c2",{skip:"b"}));K.box(u+.04,u+.18,a,b,.02,.13,paint("d6d6d0",{skip:"b"}));}
        const c=[[4.95,13.8],[6.4,14],[8.05,14.3],[9.1,14.8],[9.9,15.5],[10.4,16.4],[11,17.9],[11.5,20.1]];K.pipe(c.map(([u,v])=>[u,v,.12]),.08,{colour:"dddeda",sides:6});for(let i=0;i+1<c.length;i++){const [[a,b],[d,e]]=[c[i],c[i+1]];K.slab([[a,12.2],[d,12.2],[d,e],[a,b]],.02,.03,{colour:"12171c",kind:"glass"});}
        flat(F,0,L,12.2,.05,-3.2,{colour:"6d6a64"});for(const [u,to] of [[5.75,-.35],[8.65,1.05]]){F.pipe([[u,12.2,-.2],[u,13.75,-.2],[u+to,13.5,.8]],.07,{colour:"e3e4e0",sides:6});F.pipe([[u,13.2,-.2],[u+to*.6,13.55,.4]],.03,{colour:"e3e4e0",sides:4});}
      }
      for(const u of [0,L-.02])F.box(u,u+.02,0,12.2,-.2,0,rib);
      for(const [v0,v1,c,k] of [[4.95,5.68,"c9cdbb","tile"],[5.68,6.27,"5f8f86","glass"],[6.27,7.5,"6f9d93","glass"],[7.5,8.79,"c9cdbb","tile"],[8.79,9.4,"23262a","glass"],[9.4,10.56,"2a2d31","glass"],[10.56,11.55,"c9cdbb","tile"]]){const a=Math.max(at(v0),at((v0+v1)/2));F.plane(a,L-.2,v0,v1,.05,{colour:c,kind:k==="tile"?"paint":k,dirt:.2,uv:[[0,0],[L-a,0],[L-a,v1-v0],[0,v1-v0]]});F.box(a,L-.2,v1-.04,v1+.04,.05,.12,metal("1f2123",{skip:"b"}));for(let i=0;i<7;i++){const u=3.9+i*1.3;if(u>a&&u<L-.3)F.box(u-.035,u+.035,v0,v1,.05,.12,metal("1f2123",{skip:"b"}));}}
      F.pipe(left.map(([v,u])=>[u-.05,v,.12]).concat([[L-.15,11.85,.12]]),.07,{colour:"d9dad6",sides:6});F.pipe([[.85,0,.12],[1.36,4.95,.12]],.07,{colour:"d9dad6",sides:6});F.papers([[2.6,3.75,9.45,10.5,"5fae2e",0]],.11);F.sign(2.65,3.7,9.5,10.4,{ground:"5fae2e",w:.12,deep:.02,lines:[["Beefar's",.5,.5,.4,"#1c2416",LATIN]]});
      F.box(1.3,L,4.2,4.93,0,.12,metal("6e7073",{skip:"b"}));F.plane(1.0,2.6,.05,3.1,.03,{colour:"2b2624",kind:"room"});for(const u of [1.05,1.8,2.55])F.box(u-.03,u+.03,.05,2.4,.03,.1,metal("1c1c1d",{skip:"b"}));F.sign(1.35,2.65,3.25,4.15,{deep:.12,ground:"4b4c4f",lines:[["THE",.5,.18,.14,"#e4e2dc",LATIN],["OTTO",.5,.5,.36,"#e4e2dc",{latin:true,weight:300}],["HOTEL",.5,.84,.14,"#e4e2dc",LATIN]]});F.box(2.62,3.2,0,4.18,0,.2,{colour:"b9b5ac",kind:"stone",skip:"b"});
      pane(F,3.3,11.5,.9,2.6,"room","c99a62",5);F.plane(3.3,11.5,.05,.9,.04,{colour:"c9c6bf",kind:"stone"});F.plane(7.7,8.9,.05,2.55,.06,{colour:"6a4a30",kind:"room"});F.papers([[4.9,6.3,1.1,2.4,"c9b27a",0],[9.4,11.2,.2,1.5,"8a4a24",3]],.13);F.plane(3.3,11.6,3.48,4.18,.06,{colour:"6d6f70",kind:"slats"});F.sign(3.25,11.65,2.66,3.46,{deep:.2,ground:"7d1420",glow:.4,lines:[["味軒燒鵝餐廳",.36,.5,.66,"#f3eee6",{kai:true}],["馳名古井燒鵝",.72,.36,.42,"#efc93a"],["古法炮製 傳統傳承",.72,.78,.22,"#efc93a"]]});
      F.foot();
    }
    { // ==== 10: 宏威中心 Grand Right Centre: brown stone, a tall window, 富邦銀行 and the hall below (2022-06, 2022-12). ====
      const F=front(367.8,-109.1,364.8,-96.2,{out:.2}),L=F.L,stone={colour:"75635c",kind:"stone",dirt:.35},black={colour:"1f2022",kind:"stone"};
      F.plane(0,L,4.4,15.4,0,stone);curtain(F,1.2,L-1.55,5.4,10.9,8,3,{glass:"7fa39c",bar:"3a3a3a",w:.04});curtain(F,1.2,L-1.55,11.85,13.7,8,1,{glass:"b9ab7c",bar:"8d8f8c",w:.04});F.sign(.9,L-1.35,10.98,11.8,{deep:.3,ground:"4a3f63",lines:[["蒙妮坦學院",.5,.5,.6,"#e6e2ea",{gap:.05}],["1966年創校",.82,.55,.42,"#e6e2ea",{italic:true}]]});
      F.box(0,L-.6,14.1,14.5,0,.6,{...stone,skip:"b"});F.box(0,L,15.2,15.5,-.2,.15,{...stone,skip:"b"});for(const u of [0,L-.02])F.box(u,u+.02,0,15.4,-.2,0,stone);for(let i=0;i<5;i++){F.pipe([[1.5+i*2.4,14.5,.2],[1.5+i*2.4,15.6,.9],[1.5+i*2.4,15.5,1.7]],.035,{colour:"b3b6b5",sides:5});F.box(1.3+i*2.4,1.7+i*2.4,15.38,15.5,1.5,2,metal("a9acab",{small:true,skip:""}));}
      F.plane(0,L,0,4.4,0,black);F.pipe([[0,4.0,.45],[L-1.2,4.0,.45]],.2,{colour:"8f9291",sides:10,cap:true});const e=L-4.67;pane(F,1.4,e-1.9,.1,2.4,"room","d6b06a",3);F.plane(.1,e,.05,.4,.02,paint("1c5fa8"));F.box(e-1.85,e,0,2.4,0,.15,paint("1b3f86",{skip:"b"}));F.box(e-1.55,e-.35,.75,2.1,.15,.32,paint("3f9ab8",{skip:"b"}));F.plane(e-1.3,e-.6,1.25,1.75,.33,{colour:"20262c",kind:"glass"});
      F.sign(1.2,e,2.5,3.45,{deep:.2,ground:"1f86c9",glow:.3,lines:[["富邦銀行",.46,.5,.6,"#f3f6f8"],["Fubon Bank",.82,.62,.3,"#f3f6f8",LATIN]]});F.box(e+.1,e+1.75,.05,2.65,0,.1,{colour:"c9c8c3",kind:"paint",skip:"b"});F.plane(e+1.95,L-.95,.05,2.7,.03,{colour:"8a8578",kind:"room"});F.sign(e+1.9,L-.8,2.8,3.4,{deep:.05,ground:"1f2022",lines:[["宏威中心",.5,.24,.3,"#c98a6a",{gap:.12}],["GRAND RIGHT CENTRE",.5,.6,.17,"#c98a6a",{serif:true}],["10 CAMERON ROAD",.5,.84,.13,"#c98a6a",{serif:true}]]});F.foot();
    }
    { // ==== 合成大藥房 Goodyear Pharmacy: green glass in maroon stone, two rows of signs (2020-07, 2022-06, 2022-08). ====
      const F=front(370.3,-120.9,367.8,-109.1),L=F.L,shop=F.shop(.3,8.4,{top:2.8,type:"open",sells:"beauty",inside:3}),door=F.shop(9.3,10.8,{top:2.8,type:"open",goods:0,inside:2,room:"8a7f74"});F.wall(0,L,0,15.4,[shop,door,{u0:1.2,u1:9.6,v0:6,v1:14.9,deep:.1}],{colour:"6a2e30",kind:"stone",dirt:.3});curtain(F,1.2,9.6,6,14.9,7,6,{glass:"2f6a60",bar:"22403b",w:-.1});flat(F,0,L,15.4,0,-4,{colour:"6d6a64"});
      F.sign(-.05,L-1.2,4.45,5.55,{deep:.5,ground:"8a3a94",glow:.25,lines:[["合成大藥房",.27,.36,.46,"#f3eef4"],["GOODYEAR PHARMACY",.27,.8,.22,"#f3eef4",{serif:true}],["合成香水中心",.75,.36,.46,"#f3eef4"],["GOODYEAR PERFUME",.75,.8,.22,"#f3eef4",{serif:true}]]});F.sign(.1,8.5,3.0,4.1,{deep:.35,ground:"e9dfe6",glow:.3,lines:[["合成大藥房",.25,.36,.46,"#8a3a94"],["GOODYEAR",.25,.8,.24,"#8a3a94",{serif:true}],["合成香水中心",.76,.36,.42,"#8a3a94"]]});F.foot();
    }
  }
  // Cones along the north kerb of Humphreys Avenue (2022-07-06), crates on Humphreys Avenue (2020-06) and Cameron Road (2022-12-17).
  for(const [s,d] of [[309.7,-43.3],[310.3,-45.2],[310.5,-46.0],[310.7,-47.2],[311.0,-48.6]])street.cone("even",s,even(s)-d);
  const crate=(s,d,...o)=>street.crate("even",s,even(s)-d,...o);crate(310.1,-44.5,1.57,.6,.5,.45,"8a7a5c");for(let i=0;i<3;i++)crate(366.9+i*.02,-91.8,1.4,.55,.32*(i+1),.4,"c9a227");crate(361.4,-84.8,1.4,.6,1.7,.5,"2f5f9a");
}};
