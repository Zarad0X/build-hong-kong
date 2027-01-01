// The open canopies close by: slats, ribs, edge tubes, rods and the plates they end in; the gutters, the line for ropes
// along the ridge and the frames of the openings in the arch.
((window.HKCEC_WING=window.HKCEC_WING||{}).close=window.HKCEC_WING.close||{}).lattice=K=>{
  const{m,mat,body,shell,box,beam,tube,line,walk,top,canopy:C}=K,white=m.steel,blade=mat("#a3aaac",.5,.2),node=mat("#c3c8c9",.45,.3),dark=mat("#3b4043",.7,.1);
  const mix=(a,b,f)=>a.map((v,i)=>v+(b[i]-v)*f),down=(p,h)=>[p[0],p[1]-h,p[2]];
  // Slats run lengthways over ribs; `curl` bends the outer edge up.
  const open=(rows,{pitch=.34,rib=1,h=.34,rim=.15,slat=.07})=>{
    rows.forEach((r,i)=>{if(i%rib===0||i===rows.length-1){beam(body,white,down(r[0],h),down(r[1],h*.4),.11);beam(body,white,down(r[0],.06),down(r[1],.02),.08);for(let f=.1;f<.95;f+=.2)beam(body,white,down(mix(r[0],r[1],f),.05),down(mix(r[0],r[1],f+.1),h*.9-f*h*.5),.05);}
      if(!i)return;const q=rows[i-1];beam(body,white,q[1],r[1],rim);beam(body,white,q[0],r[0],rim*.9);beam(body,white,down(q[1],h*.5),down(r[1],h*.5),rim*.7);
      const w=Math.hypot(...r[1].map((v,j)=>v-r[0][j])),n=Math.round(w/pitch);for(let j=1;j<n;j++)beam(body,blade,mix(q[0],q[1],j/n),mix(r[0],r[1],j/n),slat);});};
  const plate=(x,y,z)=>{box(body,node,x,y,z,.28,.75,.55);};

  // West: a lattice over the whole length of the louvred box, V rods above and below at five places.
  open(C.west,{pitch:.36,rib:1,h:.5});
  const wallX=[[3.9,79.4],[10.1,76.6],[25.7,74.4],[47.6,69.7],[80,59.3]];
  for(const z of[64,51,37,24,10]){const w=line(wallX,z,0,1);plate(w+.1,31.2,z);plate(w+.1,21,z);for(const s of[-3.4,3.4]){beam(body,white,[w+.2,31.1,z],[w+1,26.3,z+s*.5],.1);beam(body,white,[w+.2,21.1,z],[w+1,25.6,z+s*.5],.1);}}
  // The south end closes with a grid of blades that curls up.
  {const[a,b]=C.west[0];for(let i=0;i<9;i++)for(const d of[0,.45])beam(body,blade,[a[0]+.2+i*.42,a[1]-2.6+i*.28,a[2]-.3-d],[b[0]-2.8+i*.42,b[1]+.5,b[2]-.9-d],.07);for(let j=0;j<7;j++)beam(body,blade,[a[0]+.1,a[1]-2.4+j*.45,a[2]-.5],[b[0]+.3,a[1]-.6+j*.3,b[2]-1],.06);}

  // The corner: a white box edge, ribs, slats and brackets with rods over the roof of slats.
  for(const A of C.corner){const rows=[];for(let i=1;i<A.length;i++){const n=Math.max(2,Math.round(Math.hypot(A[i][1][0]-A[i-1][1][0],A[i][1][2]-A[i-1][1][2])/2.4));for(let j=i>1?1:0;j<=n;j++)rows.push([mix(A[i-1][0],A[i][0],j/n),mix(A[i-1][1],A[i][1],j/n)]);}
    open(rows,{pitch:.55,rib:1,h:.8,rim:.3,slat:.1});
    for(let i=1;i<rows.length;i++){const[a,b]=[rows[i-1],rows[i]];for(const h of[.25,.5,.75])beam(body,white,down(a[1],h),down(b[1],h),.27);
      if(i%4===2){const p=mix(b[0],b[1],.08),q=mix(b[0],b[1],.62),t=[p[0],p[1]+2.1,p[2]];beam(body,white,p,t,.2);beam(body,white,t,q,.12);beam(body,white,t,mix(a[0],a[1],.4),.07);beam(body,white,mix(p,t,.5),mix(p,q,.5),.09);}}}
  for(const[x,z,y]of[[94.6,-29,27.9],[89.6,-43,28.6],[84.3,-57,29.6]]){tube(body,node,x,.25,z,.42,.5);tube(body,node,x,y-.3,z,.36,.3);for(const[a,b]of[[1.3,.6],[-1.3,-.6],[.6,-1.3],[-.6,1.3]])beam(body,white,[x,y-1.3,z],[x+a,y+.1,z+b],.1);}

  // East: closed on top, ribs and lamps below, a round edge.
  C.east.forEach((r,i)=>{beam(body,blade,down(r[0],.62),down(r[1],.6),.16);if(!i)return;const q=C.east[i-1];beam(body,m.rimTube??=mat("#c9cbca",.45,.15),down(q[1],.22),down(r[1],.22),.44);for(let f=.15;f<.95;f+=.16)beam(body,blade,down(mix(q[0],q[1],f),.53),down(mix(r[0],r[1],f),.53),.05);});
  for(const z of[-53,-40,-27,-13]){const w=line([[-77.7,-85.1],[-50.4,-90.4],[-17.3,-94],[.7,-94.8]],z,0,1);plate(w-.1,19.5,z);plate(w-.1,8.6,z);}

  // ---- roof edges: the gutters between the layers with a cross rib every four metres, and the line along the ridge.
  const g=shell,steel=mat("#9fa3a5",.5,.3),metal=mat("#7f8286",.55,.15);
  const gutter=(pts,f,side,w0=3.4)=>{const q=walk(pts,4);for(let i=0;i<q.length;i++){const[x,z]=q[i],k=[x+side*w0,z],y=f(x,z),y1=f(k[0],k[1]);beam(g,metal,[x,y+.06,z],[k[0],y1+.06,k[1]],.34);if(!i)continue;const[a,c]=q[i-1];beam(g,metal,[a,f(a,c)+.12,c],[x,y+.12,z],.26);beam(g,metal,[a+side*w0,f(a+side*w0,c)+.1,c],[k[0],y1+.1,k[1]],.2);}};
  gutter([[-40.7,-94],[-45.8,-77.4],[-49.1,-54.7],[-50,-36],[-50,-12],[-48.7,8],[-46,28],[-42.7,42.7],[-40,57.4]],top.mainEast,-1);
  gutter([[52.3,-90.8],[55.1,-74.8],[56.3,-54.7],[56,-36],[54.7,-13.4],[50.7,5.3],[45.4,28],[38,47.4],[35.5,58]],top.mainWest,1);
  {const P=z=>{const x=.75-.06*z;return[x,top.bow(x,z),z];};let a=P(-10);for(let z=-7;z<=141;z+=3){const b=P(z);beam(g,steel,[a[0],a[1]+1,a[2]],[b[0],b[1]+1,b[2]],.05);beam(g,steel,[a[0],a[1]+.55,a[2]],[b[0],b[1]+.55,b[2]],.035);beam(g,steel,b,[b[0],b[1]+1,b[2]],.06);a=b;}}
  // Pale frames round the openings of the arch.
  for(const side of["east","west"])for(const s of K.W.shells.slots[side])for(const e of[1,2])for(let i=1;i<s.length;i++){const a=s[i-1],b=s[i],p=[a[e],top.bow(a[e],a[0])+.03,a[0]],q=[b[e],top.bow(b[e],b[0])+.03,b[0]];beam(g,m.rimTube,p,q,.16);beam(g,dark,down(p,.5),down(q,.5),.1);}
};
