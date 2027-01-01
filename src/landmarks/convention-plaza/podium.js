// The podium: seven storeys of halls (52 m), the porch on Harbour Road, the great north window, the undercut west side
// with the drive to the Grand Hyatt, the undercut north-east corner with the entrance of the Renaissance.
window.CONVENTION_PLAZA=window.CONVENTION_PLAZA||{};
window.CONVENTION_PLAZA.podium=K=>{
  const{m,wall,flat,prism,quad,edges,B,post,far}=K,G=m.podium,S=m.stone,L=m.louvre,X=m.across,Y=m.acrossDark;
  // Feet and tops of the stone bands, and what fills the rows between them.
  const fill=(bands,between,y0,y1)=>{const r=[];let y=y0;for(const[p,q]of bands){if(q<=y0||p>=y1)continue;if(p>y){const k=between(y,p);r.push(...(Array.isArray(k[0])?k:[[y,p,k]]));}r.push([Math.max(p,y0),Math.min(q,y1),S]);y=Math.min(q,y1);}if(y<y1)r.push([y,y1,G]);return r.filter(([p,q])=>q>p).map(([p,q,k])=>[Math.max(p,y0),Math.min(q,y1),k]);};
  const E=[[4.2,6.1],[8.1,10.3],[11.8,13.9],[15.6,17.7],[20,22.2],[24,26],[29.7,31.8],[36,38.2],[42.1,44.1],[46.4,48.5],[49.9,52]],W=[[4.2,6.1],[8.1,9.8],[12,14.1],[15.3,17.4],[19.1,20.9],[25.1,27.1],[29.8,32],[35.8,37.6],[40.6,42.6],[46.6,48.2],[51.3,52]];
  const within=(y,...rows)=>rows.some(([p,q])=>y>p&&y<q),split=(p,q,at,low,high)=>[[p,at,low],[at,q,high]];
  const east=(y0=0,y1=52)=>fill(E,(p,q)=>p>44?Y:within(p,[38,39])?split(p,q,40.7,G,Y):within(p,[25.5,26.5])?split(p,q,28.5,G,Y):p<1?S:G,y0,y1);
  const corner=(y0=0,y1=52)=>fill(E,(p,q)=>p>44?Y:within(p,[38,39])?split(p,q,40.9,G,Y):within(p,[31,32])?split(p,q,33.5,G,Y):within(p,[25.5,26.5])?split(p,q,27.3,G,Y):p<1?m.dark:G,y0,y1);
  // se21 (June 2021): fine level blades; the top row runs along the whole wall, in one bay every row is blades, and right
  // of it the three rows under the top have them in their upper part only.
  const south=(y0=0,y1=52)=>fill(E,p=>p>48?X:p<1?S:G,y0,y1);
  const lined=(y0=0,y1=52)=>fill(E,p=>p<1?S:X,y0,y1);
  const upper=(y0=0,y1=52)=>fill(E,(p,q)=>p>48?X:p<1?S:within(p,[38,38.3])?split(p,q,40.6,G,X):within(p,[31.7,31.9])?split(p,q,33.7,G,X):within(p,[25.9,26.1])?split(p,q,27.7,G,X):G,y0,y1);
  const west=(y0=0,y1=52)=>fill(W,p=>p>48?L:G,y0,y1),southWest=(y0=0,y1=52)=>fill(W,(p,q)=>p>48||within(p,[37.5,37.7])?m.night:within(p,[42.5,42.7])?split(p,q,45.1,G,m.night):p<1?S:G,y0,y1);
  const door=(y0,y1,a,b,c,d)=>{/* the back wall of the hall behind an opening; close by street.js furnishes it */if(far)B(m.warm,a,b,y0,y1,c,d);};

  // ---- South wall, from the west corner to the east corner ----
  wall([-102.8,23.5],[-80,46.5],southWest(12));
  wall([-80,46.5],[-27.7,46.6],southWest());
  wall([33.5,46.8],[57.8,46.8],south());wall([57.8,46.8],[67,46.85],lined(),{cuts:[[4.6,9.2,0,4]]});
  wall([67,46.85],[86.6,46.89],upper(),{cuts:[[0,2.3,0,4],[11.3,19.2,6.1,9.4]]});wall([86.6,46.89],[90.7,46.9],[[7.6,8.1,S],...upper(8.1)]);door(6.1,9.4,78.3,86.2,42,42.3);B(m.concrete,78,86.5,5.85,6.1,42,46.84);B(S,77.9,86.6,9.38,9.8,42,46.84);B(S,77.9,78.3,5.85,9.8,42,46.86);B(S,86.2,86.6,5.85,9.8,42,46.88);
  // South-east corner: the stone stops at 7.6 m over round columns; behind them a glazed strip, a stone band and dark doors (July 2021).
  wall([90.7,46.9],[107.8,29.9],[[7.6,8.1,S],...corner(8.1)]);wall([86.6,43.6],[89.4,43.6],[[0,4.2,m.dark],[4.2,5.9,S],[5.9,7.6,G]]);wall([89.4,43.6],[101.5,31.5],[[0,4.2,m.dark],[4.2,5.9,S],[5.9,7.6,G]]);wall([101.5,31.5],[101.5,29.9],[[0,7.6,S]]);wall([86.6,46.9],[86.6,43.6],[[0,7.6,S]]);flat(m.soffit,[[86.6,46.9],[90.7,46.9],[107.8,29.9],[101.5,29.9],[101.5,31.5],[89.4,43.6],[86.6,43.6]],7.6,{down:true});wall([101.5,29.9],[107.8,29.9],[[4.2,7.6,S]]);
  for(const t of[.14,.5,.86])post(m.column,90.7+17.1*t-.95,0,7.6,46.9-17*t-.95,1);post(m.column,88.2,0,7.6,45.5,1);
  wall([107.8,29.9],[107.8,.1],east(4.2),{cuts:[[5.3,11.2,7.5,10.4]]});door(7.5,10.4,103.2,103.5,18.7,24.6);B(m.concrete,103.4,107.74,7.3,7.5,18.6,24.7);B(S,103.4,107.78,7.5,10.4,18.58,18.7);B(S,103.4,107.78,7.5,10.4,24.6,24.72);
  // The joint under the slot between the two east towers. North of it the lobby bar of the Renaissance has one tall glass
  // storey, and the stone beam under it runs on round the corner (July 2021).
  const tall=[[4.2,6.3,S],[6.3,12,m.bar],[12,13.9,S],[13.9,15.6,m.strip]],turn=[107.9,-29.2],far_=[89.5,-48.15];
  // The joint is a shallow recess: every band runs through it, only the pane that looks south is dark (se26, September 2026).
  const shade=rows=>rows.map(([p,q,k,v])=>[p,q,k===G||k===Y?m.slot:k,v]);
  wall([107.8,.1],[106.7,-.7],east(4.2));wall([106.7,-.7],[106.7,-4.8],[...tall,...east(15.6)]);wall([106.7,-4.8],[107.8,-5.6],shade([...tall,...east(15.6)]));B(S,106.75,107.78,46.42,51.98,-4.8,-.7);
  wall([107.8,-5.6],turn,[...tall,...east(15.6)]);wall(turn,[107.9,-30],east(15.7));
  // Street level: columns, doors and walls set back.
  flat(m.dusk,[[101.5,29.9],[107.8,29.9],[107.8,-5.6],turn,far_,[90,-48.1],[90,-26],[101.5,-10]],4.2,{down:true});
  for(const z of[25.7,18.3,11,3.7,-3.6,-11,-26])post(m.column,106.7,0,4.2,z,.92);for(const[x,z]of[[102.6,-32.4],[97.4,-37.7],[92.4,-42.8]])post(m.column,x,0,4.2,z,.85);
  wall([101.5,29.9],[101.5,-10],[[0,4.2,S]],{cuts:[[9,16,0,3],[26,31,0,3]]});wall([101.4,21.6],[101.4,13.2],[[0,3.5,m.dark]],{flush:true});wall([101.4,4.6],[101.4,-1.8],[[0,3.5,m.dark]],{flush:true});wall([101.5,-10],[105.2,-10],[[0,4.2,S]]);
  wall([105.2,-10],[105.2,-25.9],[[0,4.2,m.lounge]],{cuts:[[9.4,13.8,0,3]]});wall([105.2,-25.9],[103.2,-25.9],[[0,4.2,m.lounge]]);wall([103.2,-25.9],[90,-25.9],[[0,4.2,m.dusk]]);wall([90,-25.9],[90,-48.1],[[0,4.2,m.dusk]],{cuts:[[8,18,0,3.9]]});wall([89.9,-33.3],[89.9,-44.5],[[0,4.2,m.gap]],{flush:true});
  // White strip over the planters, both sides of the porch.
  B(m.white,34,79,4.55,4.8,46.7,47.7);B(m.white,-76,-29,4.55,4.8,46.5,47.5);B(S,34,61,0,3.1,46.8,48.8);B(S,70.2,77.6,0,2.3,46.8,48.6);B(m.gap,62.4,69.3,0,4,41,41.3);B(m.concrete,62.1,62.4,0,4,41,46.8);B(m.concrete,69.3,69.6,0,4,41,46.8);flat(m.soffit,[[62.4,41],[69.3,41],[69.3,46.9],[62.4,46.9]],4,{down:true});B(S,-76,-31,0,1.5,46.6,48.4);if(far){B(m.soil,34.3,60.7,3.1,3.8,47,48.6);B(m.soil,-75.7,-31.3,1.5,2.2,46.8,48.2);}

  // ---- North-east corner: overhangs the drive from 15.7 m, roof of sloping glass at 44 to 47 m ----
  const ne=[[107.9,-30],[107.9,-43.7],[103.5,-48.2],[89.5,-48.2]],rise=(x,z,[a,b],[c,d])=>{const n=[b-d,c-a],l=Math.hypot(...n);return Math.abs((x-a)*n[0]+(z-b)*n[1])/l;};
  const capped=(p,y0,lead=[],tail=[])=>{const inner=K.inset(p,1.1),a=p[0],b=p[p.length-1];for(let i=0;i<3;i++){const s=p[i],t=p[i+1],u=inner[i],v=inner[i+1];quad(S,[s[0],44.3,s[1]],[t[0],44.3,t[1]],[v[0],44.3,v[1]],[u[0],44.3,u[1]]);}
    const h=(x,z)=>47.1-.095*rise(x,z,a,b);flat(m.sky,inner,h);for(let i=0;i<3;i++){const s=inner[i],t=inner[i+1];quad(S,[s[0],44.3,s[1]],[t[0],44.3,t[1]],[t[0],h(...t),t[1]],[s[0],h(...s),s[1]]);}flat(m.soffit,[...lead,...p,...tail],y0,{down:true});};
  const neRows=fill([[15.7,16.6],[17.6,19.3],[23.3,25.4],[30,31.6],[36,37.7],[42.1,44.3]],p=>within(p,[25,26])?split(25.4,30,28.6,G,L):G,15.7,44.3);
  for(let i=0;i<3;i++)wall(ne[i],ne[i+1],neRows);capped(ne,15.7,[turn],[far_]);
  wall([107.9,-30],[89.5,-48.2],[[44.3,48.5,L],[48.5,52,S]]);
  // Under it the lobby bar runs diagonally; two tall columns carry the corner.
  wall(turn,far_,[...tall.map(r=>r[2]===S&&!far?[r[0],r[1],m.stoneIn]:r),[15.6,15.75,S]],{g:K.porch??undefined});for(const[x,z]of[[106.3,-34.2],[97.6,-43.2]])post(m.column,x,0,15.7,z,.95);

  // ---- North wall ----
  wall([90.02,-48.1],[89.48,-48.2],[[0,4.2,S]]);wall([89.5,-48.2],[71.4,-48.3],[[0,4.2,S],...tall,...east(15.6)]);
  const nw=[[-84,-48.5],[-98.2,-48.5],[-102.7,-44.1],[-102.7,-30.4]];
  for(let i=0;i<3;i++)wall(nw[i],nw[i+1],fill([[19.1,20.7],[25,26.6],[29.9,31.4],[35.9,37.4],[42.7,44.3]],()=>G,19.1,44.3));capped(nw,19.1);
  wall([-84,-48.5],[-102.7,-30.4],[[44.3,46.6,G],[46.6,48.2,S],[48.2,51.3,L],[51.3,52,S]]);
  wall([-66.1,-48.4],[-84,-48.5],west(19.1));
  // The great window: a stone frame stepping inwards three times, glass from 12.7 to 38 m with four pale transoms.
  const step=[[-66.1,-62.6,49.4,46.4,-51.2],[-62.6,-60,46.4,43.2,-50.4],[-60,-57.5,43.2,38,-49.4]],stop=-24;
  step.forEach(([x0,x1,y1,y0,z],i)=>{B(m.frame,x0,x1,8,y1,z,-46.9);B(i===1?X:m.frame,x1,stop,y0,y1,z,-46.9);});
  B(m.frame,stop,71.4,46.4,49.4,-51.15,-48.4);wall([71.4,-48.3],[-66.1,-48.4],west(49.3));B(m.frame,-66.1,-65.3,8,49.4,-47,-43.5);wall([-66.05,-48.4],[-66.05,-43],[[0,8,S]]);B(m.louvre,-62.8,-62.4,10.5,46.6,-51,-50);
  for(let i=0;i<4;i++)B(m.frame,-66.1+i*.9,-57.5,8-.85*i-.85,8-.85*i,-51.2+.55*i,-46.9);
  wall([stop-.03,-47.4],[-57.47,-47.4],[[12.7,38,m.hall,13.3]]);for(const y of[19,24,30,35])B(m.white,-57.5,stop,y-.14,y+.14,-47.7,-47.4);
  B(S,-58,-26,11.2,12.7,-50.6,-46.9);B(S,-58,-26,4.6,5.8,-50.6,-46.9);wall([-26,-50.3],[-58,-50.3],[[5.8,11.2,m.hall]]);wall([-58,-50.3],[-58,-46.9],[[5.8,11.2,m.hall]]);
  // Below the link: a stone wall with the lorry bays.
  wall([71.4,-48.3],[21.8,-48.3],[[0,5,S],[5,8.7,m.dark]]);wall([21.8,-48.3],[1.7,-48.3],[[5.4,8.7,S]]);wall([1.7,-48.3],[-66.1,-48.4],[[0,4.6,S],[4.6,8.7,m.dark]]);wall([-66.1,-48.4],[-88.5,-48.4],[[0,3.6,S]]);
  wall([21.8,-37],[1.7,-37],[[0,5.4,m.gap]]);wall([21.8,-48.3],[21.8,-37],[[0,5.4,m.concrete]]);wall([1.7,-37],[1.7,-48.3],[[0,5.4,m.concrete]]);flat(m.gap,[[1.7,-48.3],[21.8,-48.3],[21.8,-37],[1.7,-37]],5.4,{down:true});for(const x of[6.7,11.7,16.7])B(m.concrete,x-.3,x+.3,0,5.4,-48.2,-47.4);

  // ---- West wall: overhangs the drive ----
  // Under the west slot the podium steps back 1.1 m over three panes; glass and stone run through (gh14, gh15, sw23). A stone
  // box fills the recess in front of the top row.
  const plain=west(19.1).map(([p,q,k])=>[p,q,k===L?S:k]);
  wall([-102.7,-30.4],[-102.8,-5.9],west(19.1));wall([-102.8,-5.9],[-101.7,-5.3],plain);wall([-101.7,-5.3],[-101.7,-1.2],plain);wall([-101.7,-1.2],[-102.8,-.6],plain);wall([-102.8,-.6],[-102.8,23.5],west(19.1));B(S,-102.78,-101.75,46.62,51.98,-5.3,-1.2);
  flat(m.soffit,[[-102.8,23.5],[-102.8,-44],[-98.2,-48.5],[-66,-48.5],[-66,-44],[-88,-44],[-88,23.5]],19.12,{down:true});
  wall([-93.5,-41],[-93.5,23.5],[[12.4,19.1,m.lounge]]);wall([-66.16,-46.2],[-88.5,-46.2],[[12.4,19.1,m.lounge]]);wall([-88.5,-46.2],[-93.5,-41],[[12.4,19.1,m.lounge]]);
  const ledge=[[-66.1,-47.4],[-89,-47.4],[-94.7,-41.6],[-94.7,23.5],[-86,23.5],[-86,-43],[-66.1,-43]];prism(S,ledge,10.6,12.4,{under:true});
  const back=[[-66.16,-45.6],[-84,-45.6],[-88.5,-40.5]];wall(back[0],back[1],[[3.6,10.6,m.lounge]]);wall(back[1],back[2],[[3.6,10.6,m.lounge]]);wall(back[2],[-88.5,-6],[[2,10.6,m.lounge]],{cuts:[[20.9,28.1,2,7.2]]});wall([-88.5,-6],[-88.5,41],[[0,4,S],[4,10.6,m.dark]]);wall([-102.8,23.5],[-102.8,23.5001],[]);
  flat(m.soffit,[[-102.8,23.5],[-80,46.5],[-80,23.5]],12,{down:true});wall([-94.7,23.5],[-102.8,23.5],[[12,19.1,S]]);
  wall([-88.5,38],[-80,46.5],[[0,3.4,S],[3.4,12,m.dark]]);
  for(const z of[-43,-32,-22,-11,0,10,20,30.5])post(m.column,z<-40?-100.2:-101.6,0,z>23.5?12:19.1,z,.8);for(const z of[-35,-22,-8,6,20])post(m.column,-92.3,0,10.6,z,.55);post(m.column,-82,0,10.6,-46.6,.6);post(m.column,-92,0,19.1,-46.9,.8);

  // ---- The porch on Harbour Road ----
  const[a,b]=[-20.7,26.7],hi=22.9;
  // Two piers, stepping towards the glass, with an upright louvre between; they end in stepped corbels above the street.
  for(const[e,x]of[[-1,a],[1,b]]){
    const P=(k,u0,u1,y0,y1,z)=>B(k,x+e*u0,x+e*u1,y0,y1,z,46.4);
    P(m.frame,3.8,7.4,9.5,51.9,49.5);P(m.gap,3.1,3.8,9.5,48.6,49);P(m.frame,1.5,3.1,9.5,46.4,49.3);P(m.frame,.07,1.5,9.5,44.6,48.8);
    for(let i=0;i<4;i++)P(m.frame,.6*i+.07,7.4-.9*i,8.6-.9*i,9.5-.9*i,49.3-.6*i);
    wall(e<0?[x-7.4,46.8]:[x,46.8],e<0?[x,46.8]:[x+7.4,46.8],[[0,9.55,S]]);
  }
  B(m.frame,a-3.8,b+3.8,48.6,51.9,46.4,49.5);B(X,a-1.5,b+1.5,45.2,48.6,46.4,49.1);B(m.frame,a,b,43,45.2,46.4,48.8);flat(m.frame,[[-28.1,46],[34.1,46],[34.1,49.5],[-28.1,49.5]],51.95);
  wall([a,48],[b,48],[[25,43,m.high,26.8]]);for(const[y0,y1,z]of[[24.55,25.2,49.4],[23.95,24.55,49.2],[23.4,23.95,49],[hi,23.4,48.8]])B(m.frame,a,b,y0,y1,46.4,z);
  // Side walls splay inwards; the back wall has a bowed window behind a stone balcony.
  // Photographs of 2005 and July 2021: the glass bows out across half the porch, the stone beam under it bows with it, and
  // beside it stands glass on a higher sill. Heights from the photograph with the eye over the street (3.7 mPD).
  const FR=far?m.frame:m.frameIn,BD=far?m.band:m.bandIn,g0={g:K.porch??undefined};const coursed=(y0,y1)=>{const o=[];for(let y=y0;y<y1;){const on=((y+1.05)%3.45+3.45)%3.45<2.35-.001,e=Math.min(y1,y+(on?2.35-((y+1.05)%3.45):3.45-((y+1.05)%3.45)));if(e-y<.01){y+=.01;continue;}o.push([y,e,on?FR:BD]);y=e;}return o;};
  const zb=33,sl=[-16.3,zb],sr=[22.3,zb],sill=15.5,low=10.1,lip=7.5;
  wall([a,48.9],[a,38.1],coursed(0,hi),g0);wall([a,38.1],sl,[...coursed(0,sill),[sill,hi,m.porch]],g0);wall([b,38.3],[b,48.9],coursed(0,hi),g0);wall(sr,[b,38.3],[...coursed(0,sill),[sill,hi,m.porch]],g0);
  const bow=[...Array(13)].map((_,i)=>{const r=25,t=(i/6-1)*Math.asin(11.1/r);return[2.5+r*Math.sin(t),zb-r+2.6+r*Math.cos(t)];});
  K.bow=bow;const side=[...coursed(lip,sill),[sill,hi,m.porch]];wall(sl,bow[0],side,g0);wall(bow[12],sr,side,g0);
  for(let i=0;i<12;i++)wall(bow[i],bow[i+1],[[lip,low,FR],[low,hi,m.porch,low+2]],g0);
  flat(m.soffit,[[a,48.9],[a,38.1],sl,sr,[b,38.3],[b,48.9]],hi,{down:true});flat(m.soffit,[...bow],lip,{down:true});
  for(const[d,w]of[[0,.55],[1.6,.3]]){const x0=-15+d,x1=20.5-d,z1=43-d;B(m.inlay,x0,x1,hi-.06,hi-.02,z1-w,z1);B(m.inlay,x0,x0+w,hi-.06,hi-.02,36,z1-w);B(m.inlay,x1-w,x1,hi-.06,hi-.02,36,z1-w);}
  // The covered court behind it.
  wall([-25,zb],[-25,-31],[[0,lip,m.frame]]);wall([29,-31],[29,zb],[[0,lip,m.frame]]);wall([-25,-31],[29,-31],[[0,1.6,m.frame],[1.6,5,far?m.dark:m.clear],[5,lip,m.frame]]);flat(m.soffit,[[-25,-31],[29,-31],[29,zb],[-25,zb]],lip,{down:true});
  wall([-25,zb-.01],[sl[0],zb-.01],[[0,lip,m.frame]]);wall([sr[0],zb-.01],[29,zb-.01],[[0,lip,m.frame]]);
  for(const[x,z]of[[-10.2,32],[14.7,32],[-10.2,25],[14.7,25],[14.7,16],[-4.4,11.3],[-4.2,-.6],[-4,-17.7]]){post(m.drum,x,0,z>20?lip-.06:lip,z,1.1);if(z>20)post(m.gap,x,lip-.06,lip,z,1.02);}
  if(far)for(let x=-20;x<29;x+=6)for(let z=-26;z<32;z+=6.5)B(m.lamp,x-.4,x+.4,lip-.1,lip-.02,z-.4,z+.4);

  // ---- Ground of its own: porch, court and drives ----
  const g=K.ground,F=(k,pts,y)=>flat(k,pts,y,{g});
  F(m.court,[[-88.4,40],[-80,46.3],[90.8,47.4],[108.1,30.2],[108.1,-30.4],[89.6,-30.4],[89.6,-48],[21.9,-48.1],[21.9,-36.9],[1.6,-36.9],[1.6,-48.1],[-66,-48],[-88.4,-46]],.01);const slope=d=>(x,z)=>d+1.6*Math.min(1,Math.max(0,(48.9-z)/16.9));F(m.court,[[-25,-31],[29,-31],[29,32],[-25,32]],1.6);F(m.paving,[[-25,32],[29,32],[29,zb],[b,38.3],[b,48.9],[a,48.9],[a,38.1],[-25,zb]],slope(.05));F(m.paving,[[-28.5,48.9],[33.5,48.9],[33.5,49.5],[-28.5,49.5]],.05);F(m.road,[[-16,33],[-7,33],[-3.1,48.9],[-19.9,48.9]],slope(.12));F(m.road,[[13,33],[21,33],[25.8,48.9],[12,48.9]],slope(.12));
  F(m.paving,[[-80,46.4],[-28.5,46.4],[-28.5,49.5],[-80,49.5]],.05);F(m.paving,[[33.5,46.7],[90.7,46.7],[93,49.5],[33.5,49.5]],.05);F(m.paving,[[90.7,46.9],[107.8,29.9],[108.5,30.2],[108.5,36],[95,49.5],[92,49.5]],.05);
  F(m.paving,[[107.3,30],[107.3,-30],[108.5,-30],[108.5,30.2]],.05);F(m.court,[[1.7,-52],[21.8,-52],[21.8,-37],[1.7,-37]],.04);F(m.paving,[[21.8,-52],[86,-52],[86,-48.3],[21.8,-48.3]],.05);F(m.paving,[[-66,-52],[1.7,-52],[1.7,-48.3],[-66,-48.3]],.05);
  F(m.paving,[[86,-52],[108.5,-52],[108.5,-30],[90,-30],[86,-48.2]],.05);
  const ramp=(x,z)=>z>18?3.4*Math.max(0,(46.5-z)/28.5):z>-34?3.5:3.5-Math.max(0,(-34-z)/18)*2.4;
  for(let i=0;i<14;i++){const z0=46.5-7*i,z1=Math.max(-52,z0-7),x1=-88.5,w=-103.2,R=(x,z)=>[x,ramp(x,z),z];if(z0<=-52)break;const x0=z=>z>38?-88.5+(z-38):-88.5;
    /* close by, street.js lays the setts before the hotel door */if(far||i<5||i>10)quad(m.court,R(w,z0),R(x0(z0),z0),R(x0(z1),z1),R(w,z1),[[0,0],[14,0],[14,7],[0,7]],g);quad(S,[w,-.1,z1],[w,-.1,z0],R(w,z0),R(w,z1),undefined,g);}
};
