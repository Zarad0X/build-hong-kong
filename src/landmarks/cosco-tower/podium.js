// The granite bases of both blocks. Heights and openings come from rectified photographs of 2020 and 2022
// (north and east fronts) and 2026 (low block); the Queen's Road front from the 2024 survey of the street area.
window.buildCoscoPodium=(K,M,A)=>{
  const {far,front,flatTop,prism,block,bar,emit,rect,many,lathe}=K,{granite,base,soffit,band,slot,bronze,backing,glassDark,shop,curtain,deck,ribbed,cream,blue,strip,fin,wall}=M;
  const rev=far?soffit:granite,jamb=far?soffit:M.jamb; // jambs and soffits are of the wall's own stone
  const FLOOR=1.0,CEIL=4.9,C1=12.6,C2=19.0,LEDGE=24.8;

  // ---- parts that repeat
  // Water marks hang from something: a cornice, a sill or a lamp. Each ends above the arch below it.
  const rain=K.hk.rng(1824),streak=K.streak=(F,w,u,y,wide,long,d=0)=>{if(far)return;const i=Math.floor(rain()*4)/4,a=u-wide/2,b=u+wide/2;
    emit(w,M.streak,[F.p(a,y-long,d+.05),F.p(b,y-long,d+.05),F.p(b,y,d+.05),F.p(a,y,d+.05)],[[i,0],[i+.25,0],[i+.25,1],[i,1]]);};
  const bays=new Map(),open_=(F,w,m,a,b,y0,y1,h,deep,inner,d=0)=>{if(!bays.has(F))bays.set(F,[]);bays.get(F).push({a,b,h,d});F.arched(w,m,a,b,y0,y1,h,deep,inner,d);
    if(h.sill>y0+1.5)for(const u of [h.a+.15,h.b-.2])streak(F,w,u,h.sill-.02,.3+.2*rain(),.5+.8*rain(),d);};
  const wet=(F,w,a,b,y)=>{if(far)return;for(let u=a+.4+.5*rain();u<b-.4;u+=.35+1.7*rain()*rain()+.5*rain()){const g=(bays.get(F)||[]).find(q=>u>=q.a&&u<=q.b),d=g?g.d:0,wide=.35+.8*rain();if(d>.2)continue;let long=1.3+4.2*rain()*rain()+rain();
      if(g&&u>g.h.a-.35&&u<g.h.b+.35){const o=F.arc(g.h).filter(p=>Math.abs(p[0]-u)<.9);long=Math.min(long,y-.1-Math.max(g.h.spring,...o.map(p=>p[1])));}if(long>.25)streak(F,w,u,y,wide,long,d);}};
  const cornice=(F,w,a,b,top)=>{wet(F,w,a,b,top-.9);F.box(w,granite,a,b,top-.62,top-.02,0,.16,"lr");F.roll(w,granite,a-.18,b+.18,top,.17,.12);F.roll(w,granite,a-.1,b+.1,top-.78,.13,.06);};
  // One bronze grille: frame, middle post, rungs, and stars in squares at the given heights.
  function grille(F,w,a,b,y0,y1,d,stars=[],rung=.42){
    const t=.13,B=(u0,u1,v0,v1,k=.1)=>F.box(w,bronze,u0,u1,v0,v1,d,d+k,far?"tulr":"");
    B(a,a+t,y0,y1);B(b-t,b,y0,y1);B(a,b,y0,y0+t);B(a,b,y1-t,y1);
    if(far&&!stars.length){F.quad(w,M.rungs,a,b,y0,y1,d+.03);return;}
    const S=b-a,zones=[];let v=y0;for(const s of stars){if(s>v)zones.push([v,s]);v=s+S;
      B(a,b,s-.05,s+.05);B(a,b,s+S-.05,s+S+.05);const m=(a+b)/2,q=s+S/2;
      for(const [i,j] of [[1,1],[1,-1]])F.rod(w,bronze,[m-i*S/2,q-j*S/2],[m+i*S/2,q+j*S/2],.06,d,d+.08);
      F.poly(w,bronze,[[m-.13,q-.13],[m+.13,q-.13],[m+.13,q+.13],[m-.13,q+.13]],d+.2);if(!far)F.box(w,bronze,m-.13,m+.13,q-.13,q+.13,d,d+.2,"f");}
    if(v<y1)zones.push([v,y1]);
    for(const [p,q] of zones){const m=(a+b)/2;if(q-p<.5)continue;if(far){F.quad(w,M.rungs,a,b,p,q,d+.03);continue;}
      const e=S>1.05?S*(S>1.8?.27:.2):0;if(e)for(const v of [m-e,m+e])B(v-.05,v+.05,p,q,.15);else B(m-.045,m+.045,p,q,.13);
      for(let y=p+rung;y<q-.1;y+=rung)F.box(w,bronze,e?m-e:a+t,e?m+e:b-t,y-.03,y+.03,d,d+.06,"lr");}
  }
  // Arch filled with a pair of tall grilles, over a transom and a sheet of dark green glass that ends above the heads.
  function tall(F,w,h,d,low){
    const m=(h.a+h.b)/2,W=Math.min((h.b-h.a)/2-.14,2.6),top=h.spring-.05;
    F.lunette(w,backing,h,7.2,d-.12);
    for(const g of [-1,1])grille(F,w,g<0?m-W:m+.1,g<0?m-.1:m+W,8.0,top,d,[],.36);
    for(const e of [-.07,.07])F.box(w,bronze,m+e-.03,m+e+.03,7.3,h.apex-.2,d,d+.13,far?"tulr":"tu");
    F.box(w,bronze,h.a,h.b,6.95,7.25,d-.25,d+.28,"lr");
    if(low!==null)F.quad(w,glassDark,h.a,h.b,low,6.95,d-.05);
  }
  // Corner arch: a square on its point with a star, between double bars, over an open door.
  function diamond(F,w,h,d,sill){
    const m=(h.a+h.b)/2,r=Math.min(1.35,(h.b-h.a)*.36),y=Math.min(h.apex-.55-r,(sill+h.apex)/2+.35),W=(h.b-h.a)/2;
    F.lunette(w,glassDark,h,sill-.05,d-.1);
    const c=[[m,y-r],[m+r,y],[m,y+r],[m-r,y]],R=(p,q,t=.11)=>F.rod(w,bronze,p,q,t,d,d+.14);
    c.forEach((p,i)=>R(p,c[(i+1)%4],.15));const k=r*.5,s=[[m-k,y-k],[m+k,y-k],[m+k,y+k],[m-k,y+k]];if(!far)for(const q of s)R([m,y],q,.08);
    F.box(w,bronze,m-.14,m+.14,y-.14,y+.14,d,d+.2,far?"tulr":"");
    for(const e of [-.12,.12]){R([m+e,sill],[m+e,y-r],.06);R([m+e,y+r],[m+e,h.apex-.05],.06);
      if(W>2)for(const g of [-1,1]){R([m+g*W*.66+e,sill],[m+g*W*.66+e,y],.06);}}
    if(W>2)for(const g of [-1,1])for(const e of [0,.2])R(g<0?[h.a,y+e]:[m+r,y+e],g<0?[m-r,y+e]:[h.b,y+e],.06);
    F.box(w,bronze,h.a,h.b,sill-.3,sill,d-.2,d+.3,"lr");for(const v of [.22,.4])F.box(w,bronze,h.a,h.b,sill+v,sill+v+.05,d,d+.08,"lrtu");
  }
  // Wedge stones of an arch: a ring of plain granite over the courses of the wall, its rays running from the curve
  // to one folded outline, which itself ends on a course.
  const keys=(F,w,h,d=0)=>{
    if(far)return;const m=(h.a+h.b)/2,W=(h.b-h.a)/2,s=h.apex-h.spring,R=(W*W+s*s)/2/s,cy=h.apex-R,most=Math.asin(W/R),next=y=>{const k=Math.floor(y/1.51)*1.51;return [k+.93,k+1.51,k+2.44].find(v=>v>=y-.02);};
    // Shallow arches are cut to the courses: the rays end on one level bed joint above and on upright joints at the sides. Round ones keep an even ring.
    const flat_=most<1.25,top=next(h.apex+.32),side=W+.42,ray=[-1,-.72,-.42,-.14,.14,.42,.72,1].map(t=>{const a=most*t,sn=Math.sin(a),cs=Math.cos(a),P=[m+R*sn,cy+R*cs];
      if(!flat_)return {a,P,Q:[m+(R+.62)*sn,cy+(R+.62)*cs]};const up=(top-cy)/cs,out=side/Math.max(1e-3,Math.abs(sn)),k=Math.min(up,out);return {a,P,Q:[m+k*sn,cy+k*cs],out:out<up};});
    const edge=(A,B)=>flat_&&!!A.out!==!!B.out?[A.Q,[m+Math.sign(A.a+B.a)*side,top],B.Q]:[A.Q,B.Q];
    for(let i=0;i<ray.length-1;i++){const A=ray[i],B=ray[i+1],e=edge(A,B),n=4,arc=k=>{const a=A.a+(B.a-A.a)*k/n;return [m+R*Math.sin(a),cy+R*Math.cos(a)];},far_=k=>{const x=k/n*(e.length-1),j=Math.min(e.length-2,Math.floor(x)),f=x-j;return [e[j][0]+(e[j+1][0]-e[j][0])*f,e[j][1]+(e[j+1][1]-e[j][1])*f];};
      for(let k=0;k<n;k++)F.poly(w,M.wedge,[arc(k),arc(k+1),far_(k+1),far_(k)],d+.035);
      for(let j=0;j<e.length-1;j++)F.rod(w,M.joint,e[j],e[j+1],.03,d+.01,d+.04);}
    for(const r of ray)F.rod(w,M.joint,r.P,r.Q,.03,d+.01,d+.04);
  };
  // One painted interior per bay: strip i of n of the material's picture.
  const room=(F,w,m,a,b,y0,y1,d,i=0,n=1)=>{if(far)return F.quad(w,m,a,b,y0,y1,d);
    for(let j=0;j<4;j++){const u=a+(b-a)*j/4,v=a+(b-a)*(j+1)/4,s=(i+j/4)/n,t=(i+(j+1)/4)/n;emit(w,m,[F.p(u,y0,d),F.p(v,y0,d),F.p(v,y1,d),F.p(u,y1,d)],[[s,0],[t,0],[t,1],[s,1]]);}};
  // Dark foot of the piers, with the half-round moulding of the wall's own stone on top of it.
  const plinth=(F,w,a,b,d0,d1)=>{F.box(w,base,a,b,0,1.3,d0,d1,"");if(!far&&b-a>.3)F.roll(w,granite,a-(a<0?.1:.05),b+(b>F.L?.1:.05),1.62,.17,d1-.08);};
  // Bands of polished grey stone with black louvres between them.
  const slots=[14.05,16.95,19.85,22.75];
  function striped(F,w,a,b,y0,y1,d=0){F.quad(w,band,a,b,y0,y1,d);for(const s of slots)if(s-.6>=y0&&s<=y1)F.box(w,slot,a,b,s-.64,s,d-.02,d+.03,"lr");}
  const ledge=(F,w,a,b,y=LEDGE)=>{F.box(w,granite,a,b,y-.5,y,-.3,.28,"");F.box(w,slot,a,b,y-.62,y-.5,-.1,.2,"lr");};

  // ---- high block: east front, from the Queen's Road corner (u = 0) to Wing Lok Street; z = 20 - u
  const E=front([[-8.4,20],[-8.4,-25.47]]),W0="podium",REV=.9;
  {
    const ne={a:39.55,b:42.85,sill:0,spring:9.3,apex:10.45},se={a:16.5,b:19.6,sill:0,spring:9.3,apex:10.45},big=[23.8,29.45,35.15].map(c=>({a:c-1.52,b:c+1.52,sill:0,spring:16.3,apex:17.15}));
    open_(E,W0,granite,39.46,E.L,0,C1,{...ne,a:39.75},REV,jamb);diamond(E,W0,{...ne,a:39.75},-.35,5.2);keys(E,W0,ne);
    open_(E,W0,granite,11.1,19.7,0,C1,se,REV,jamb);diamond(E,W0,se,-.35,5.2);keys(E,W0,se);
    [[19.7,26.6],[26.6,32.3],[32.3,39.46]].forEach(([a,b],i)=>{open_(E,W0,granite,a,b,0,C2,big[i],REV,jamb,.18);keys(E,W0,big[i],.18);tall(E,W0,big[i],-.35,3.4);});
    E.box(W0,granite,19.7,19.72,0,C2,0,.18,"ftur");E.box(W0,granite,39.44,39.46,0,C2,0,.18,"ftul");
    for(const [a,b,t] of [[11.1,19.7,C1],[39.46,E.L+.1,C1],[19.7,39.46,C2]])cornice(E,W0,a,b,t);
    striped(E,W0,11.1,19.7,C1,LEDGE);striped(E,W0,39.46,E.L,C1,LEDGE);striped(E,W0,19.7,39.46,C2,LEDGE);ledge(E,W0,11.1,E.L+.28);
    // plinth, broken at the openings
    let v=11.1;for(const h of [se,...big,{...ne,a:39.75}]){plinth(E,W0,v,h.a+.03,0,.3);v=h.b-.03;}plinth(E,W0,v,E.L+.3,0,.3);
    // above the ledge: five pairs of grilles between granite piers, glazed corners
    E.quad(W0,backing,13.4,41.6,LEDGE,42.3,.07);
    for(const c of [18.6,24.2,29.6,35.2,41.15].map(v=>v))for(const g of [-1,1])grille(E,W0,c+(g<0?-1.22:.08),c+(g<0?-.08:1.22),26.3,41.6,.2,[26.3,33.6]);
    for(const [a,b] of [[16.0,17.1],[20.1,22.7],[25.7,28.1],[31.1,33.7],[36.7,39.6]]){E.box(W0,granite,a,b,LEDGE,42.3,0,.34,"");const m=(a+b)/2;E.box(W0,band,m-.32,m+.32,26.2,42.3,.34,.37,"");E.box(W0,granite,m-.55,m+.55,LEDGE,25.9,.34,.7,"");}
    E.box(W0,granite,16,42.6,41.7,42.6,.0,.5,"");
  }
  // ---- north front along Wing Lok Street, u from the east corner
  const nPath=[],nn=far?12:24;for(let i=0;i<=nn;i++){const x=-8.4-50.36*i/nn;nPath.push([x,A.arcN(x)]);}
  const N=front(nPath,{round:true}),NL=N.L,mid=NL/2;
  {
    const hole={a:1.6,b:8.35,sill:0,spring:9.5,apex:10.55},west={a:NL-6.9,b:NL-1.6,sill:0,spring:9.5,apex:10.55},tallN=[[10.95,16.6],[18.5,24.2],[NL-24.2,NL-18.5],[NL-16.6,NL-10.95]].map(([a,b])=>({a,b,sill:0,spring:16.1,apex:17.2}));
    open_(N,W0,granite,0,8.65,0,C1,hole,REV,jamb);diamond(N,W0,hole,-.35,5.0);keys(N,W0,hole);
    open_(N,W0,granite,NL-8.65,NL,0,C1,west,REV,jamb);diamond(N,W0,west,-.35,5.0);keys(N,W0,west);
    const edges=[8.65,17.55,mid,NL-17.55,NL-8.65];tallN.forEach((h,i)=>{open_(N,W0,granite,edges[i],edges[i+1],0,C2,h,1.7,jamb,.3);keys(N,W0,h,.3);tall(N,W0,h,-1.1,CEIL-.1);if(!far)for(const v of [5.5,6.2])N.box(W0,bronze,h.a,h.b,v,v+.07,-1.15,-1.05,"lr");});
    N.box(W0,granite,8.65,8.67,0,C2,0,.3,"ftur");N.box(W0,granite,NL-8.67,NL-8.65,0,C2,0,.3,"ftul");
    cornice(N,W0,-.1,8.65,C1);cornice(N,W0,NL-8.65,NL,C1);cornice(N,W0,8.65,NL-8.65,C2);
    striped(N,W0,0,8.65,C1,LEDGE);striped(N,W0,NL-8.65,NL,C1,LEDGE);striped(N,W0,8.65,NL-8.65,C2,LEDGE);ledge(N,W0,-.28,NL+.28);
    let v=-.3;for(const h of [hole,...tallN,west]){if(h===west){plinth(N,W0,v,NL-8.6,0,.55);v=NL-8.6;}plinth(N,W0,v,h.a+.03,0,h===hole||h===west?.3:.55);v=h.b-.03;}plinth(N,W0,v,NL+.3,0,.3);
    // the dark foot and its roll turn the corner into every opening
    if(!far)for(const h of [hole,...tallN,west]){const o=h===hole||h===west,d1=o?.3:.55,d0=o?-REV:-1.4;for(const [u,s] of [[h.a,1],[h.b,-1]]){N.box(W0,base,s>0?u:u-.06,s>0?u+.06:u,0,1.46,d0,d1,"tu");
      for(let j=0;j<6;j++){const t=k=>[u+s*.17*Math.sin(k*Math.PI/6),1.45+.17*Math.cos(k*Math.PI/6)],p=t(j),r=t(j+1),e=[[...p,d0],[...r,d0],[...r,d1-.02],[...p,d1-.02]];N.poly(W0,granite,s<0?e:e.reverse());}}}
    // stone canopy over the pavement with its flag poles
    N.box(W0,granite,10.4,NL-9.2,6.15,6.55,.2,2.5,"");N.box(W0,soffit,10.6,NL-9.4,6.09,6.15,.2,2.4,"t");
    // the big arched window and the stone box in front of it
    const arch={a:11.5,b:NL-11.5,sill:LEDGE,spring:LEDGE+.05,apex:29.1},T1=30.7;
    open_(N,W0,M.slab,9.8,NL-9.8,LEDGE,T1,arch,.5,M.slab,.05);N.lunette(W0,glassDark,arch,LEDGE,-.4);N.box(W0,granite,9.6,NL-9.6,T1-.35,T1,-.4,.45,"");N.box(W0,fin,9.6,NL-9.6,32.45,32.65,-.1,.35,"");
    N.box(W0,M.slab,mid-.8,mid+.8,28.6,31.4,0,1.2,"");
    // two boxes of dark stone, each with two columns of two lattice windows
    const Y0=20.75,Y1=28.3,OUT=1.9;for(const e of [-1,1]){const c=mid+e*4.0;N.box(W0,M.slab,c-2.95,c+2.95,Y0,Y1,0,OUT,"");N.box(W0,M.slab,c-3.05,c+3.05,Y1-.3,Y1,0,OUT+.12,"");}
    for(const v of [21.7,25.0])for(let i=0;i<4;i++){const c=mid+(i<2?-4.0:4.0)+(i%2?1.4:-1.4),s=.98;N.quad(W0,backing,c-s,c+s,v,v+2.2,OUT+.07);
      for(const r of far?[s]:[s,s*.62]){const o=(x0,x1,y0,y1)=>N.box(W0,bronze,c+x0,c+x1,v+1.1+y0,v+1.1+y1,OUT+.07,OUT+.19,"");o(-r,-r+.12,-r*1.1,r*1.1);o(r-.12,r,-r*1.1,r*1.1);o(-r,r,-r*1.1,-r*1.1+.12);o(-r,r,r*1.1-.12,r*1.1);}
      N.box(W0,bronze,c-.16,c+.16,v+.94,v+1.26,OUT+.07,OUT+.3,"");}
    // corners above the ledge: three tall grilles in the banded glass
    for(const o of [0,NL-9.2]){for(let i=0;i<3;i++)grille(N,W0,o+1.4+i*2.15,o+3.2+i*2.15,26.7,41.4,.22,[26.7,34.2]);
      N.quad(W0,backing,o+1.2,o+7.7,26.4,41.6,.12);for(let y=26.1;y<42;y+=1.7){N.box(W0,strip,o+(o?.2:-.05),o+1.1,y,y+.55,0,.12,"");N.box(W0,strip,o+7.9,o+9.1,y,y+.55,0,.12,"");}}
  }
  // glass behind the piers where the tower comes down to the ledge
  E.quad(W0,curtain,13.4,E.L,LEDGE,43.2,-.05);N.quad(W0,curtain,0,NL,LEDGE,43.2,-.06);

  // ---- the ground floor behind both arcades: a covered walk, with the lobby glass on its inner side
  const inE=-13.6,inN=-21.2;
  {
    const f="podium",IN=front([[-19.6,inN],[-58.5,inN]]),IE=front([[inE,8.6],[inE,-15.2]]);
    flatTop(f,M.floor,[[-9.3,8.6],...[-9.3,-13,-17,-21,-25,-29.3,-33.6,-38,-42,-46,-50,-54,-58.5].map(x=>[x,A.arcN(x)+.9]),[-58.5,inN],[-19.6,inN],[inE,-15.2],[inE,8.6]],FLOOR);
    flatTop(f,M.ceiling,[[-8.9,8.8],[-8.9,-24.6],[-20,-25.4],[-33.6,-25.9],[-47,-25.4],[-58.3,-24.6],[-58.3,inN],[-19.6,inN],[inE,-15.2],[inE,8.8]],CEIL,true);
    front([[-58.42,inN+.1],[-58.42,-25.3]]).quad(f,granite,0,4.2,0,CEIL);IE.quad(f,granite,0,9.5,FLOOR,CEIL);IN.quad(f,granite,24,IN.L,FLOOR,CEIL);
    if(far){IN.quad(f,shop,0,24,FLOOR,CEIL);IE.quad(f,shop,9.5,IE.L,FLOOR,CEIL);front([[inE,-15.2],[-19.6,inN]]).quad(f,shop,0,8.49,FLOOR,CEIL);}
    block(f,granite,inE,-9.3,0,CEIL,8.6,9.4);
    // five steps down to the street and to the square
    const n=6;for(const [F,a,b,from] of [[N,1.7,8.3,.35],[N,10.95,16.6,.75],[N,18.5,24.2,.75],[N,NL-24.2,NL-18.5,.75],[N,NL-16.6,NL-10.95,.75],[N,NL-6.8,NL-1.7,.35]]){const d=-.9+from-.35;F.quad(f,M.floor,a-.08,b+.08,FLOOR-.18,FLOOR,d);if(from>.4)F.box(f,M.floor,a,b,0,FLOOR,-.95,d,"lruf");for(let i=1;i<n;i++)F.box(f,base,a-.08,b+.08,0,FLOOR-i*FLOOR/n,-1.2,-.9+.3*i+from-.35,"lru");}
    for(const [a,b] of [[39.8,42.8],[33.7,36.6],[28,30.9],[22.3,25.3],[16.6,19.5]]){E.quad(f,M.floor,a-.08,b+.08,FLOOR-.18,FLOOR,-.9);for(let i=1;i<4;i++)E.box(f,base,a-.08,b+.08,0,FLOOR-i*.165,-1.2,-.9+.3*i,"lru");}
  }

  // ---- Queen's Road front, from the west end round to the south-east corner
  const q=[[-67.65,17.2],[-59.2,19.2],[-49.7,21.6],[-44.1,23],[-40.55,24],[-37,24.6],[-34.35,24.7],[-29.6,24.6],[-26,24.1],[-20,23],[-17.13,22.13],[-10.85,20.43],[-8.4,20.0]],S=front(q,{round:true}),w="queens";
  const kerb=x=>2.3+2*Math.max(0,Math.min(1,(x+66)/40)),uB=S.x(-28.6),uC=S.x(-17.13);
  {
    // Read off the photograph of 26 September 2024: a striped end without windows, four bays of grilles between granite piers and a
    // second striped piece; under them all a storey of glass between a moulding and a ledge that stands out in one curve; under that five arches.
    const uW=S.x(-58.2),bay=(uB-uW)/4,BOT=13.1,HEAD=16.2,HI=17.3,LOW=12.3,OUT=1.25,hall=far?shop:M.hall;
    S.quad(w,base,0,S.L,0,2.3,.05);
    // x of the middle, half width, top and sill of the arched window, head of the opening under it (0: a wall with a door or a small window)
    const A5=[[-51.3,1.6,11.9,7.9,0],[-44.6,1.8,11.7,7.7,0],[-37.5,2.3,11.4,9.3,8.3],[-30.6,2.6,11.2,9.1,8.0],[-23.4,2.7,10.9,8.9,7.9]].map(([x,hw,apex,sill,top])=>({x,c:S.x(x),hw,apex,sill,top}));
    const cut=[A5[0].c-3.3,...A5.slice(1).map((v,k)=>(v.c+A5[k].c)/2),uC];S.quad(w,granite,0,cut[0],0,LOW+.1);
    if(!far){S.quad(w,backing,3.6,4.6,5.6,6.7,.05);S.quad(w,backing,cut[0]-2.4,cut[0]-1.6,5.2,6.6,.05);}
    A5.forEach(({x,c,hw,apex,sill,top},i)=>{const a=cut[i],b=cut[i+1],p=c-hw,q=c+hw,y1=top||sill-.45,g=Math.min(kerb(x),4.15)+.03,h={a:p,b:q,sill,spring:top?apex-1.45:apex-hw,apex};
      open_(S,w,granite,a,b,y1,LOW+.1,h,.55,rev);S.lunette(w,glassDark,h,sill,-.5);keys(S,w,h);S.box(w,granite,p-.18,q+.18,sill-.22,sill,-.1,.13,"");
      // the opening in the wall below, with its sides and head
      const deep=top?.55:.38;S.quad(w,granite,a,p,0,y1);S.quad(w,granite,q,b,0,y1);S.box(w,rev,p-.02,p,0,y1,-deep,0,"ftul");S.box(w,rev,q,q+.02,0,y1,-deep,0,"ftur");S.box(w,rev,p,q,y1,y1+.02,-deep,0,"ftlr");
      if(!top){S.quad(w,granite,p,q,0,y1,-deep);if(i){S.quad(w,M.dark,c-.85,c+.85,g,g+2.35,-deep+.05);S.box(w,bronze,c-.95,c+.95,g+2.35,g+2.47,-deep,-deep+.08,"");}else{S.quad(w,glassDark,c-.8,c+.8,g+1.7,g+2.5,-deep+.05);S.box(w,bronze,c-.88,c+.88,g+1.6,g+1.7,-deep,-deep+.08,"");}return;}
      if(far){S.quad(w,shop,p,q,0,y1,-deep);return;}
      // a shop one can look into: 3.6 m deep, lit from its ceiling, behind frameless glass with a framed door
      const D=-3.6;S.box(w,hall,p,p+.01,g,y1,D,-deep,"ftul");S.box(w,hall,q-.01,q,g,y1,D,-deep,"ftur");S.box(w,hall,p,q,y1,y1+.02,D,-deep,"ftlr");S.box(w,M.floor,p,q,g-.6,g,D,-.02,"ulr");room(S,w,M.store,p,q,g,y1,D+.02,i,6);
      S.box(w,M.frieze,p+.7,q-1.6,g,g+.95,-2.5,-1.9,"u");for(let u=p+.8;u<q-.4;u+=1.1)for(const d of [-1.3,-2.6])S.box(w,M.lamp,u-.11,u+.11,y1-.04,y1,d-.11,d+.11,"t");S.box(w,M.lamp,p+.3,q-.3,y1-1.35,y1-1.28,D+.03,D+.1,"");
      S.quad(w,M.pure,p,q,g,y1,-.42);for(const u of [p+.03,p+(q-p)*.36,q-.03])S.box(w,bronze,u-.03,u+.03,g,y1,-.46,-.38,"tu");S.box(w,bronze,p,q,y1-.1,y1,-.47,-.37,"lr");
      for(const u of [c+.2,c+1.7])S.box(w,bronze,u-.07,u+.07,g,g+2.75,-.5,-.34,"u");S.box(w,bronze,c+.13,c+1.77,g+2.62,g+2.75,-.5,-.34,"");
    });
    // the ledge, the storey of glass with its blinds, the printed panel in the middle of it, the moulding above
    S.box(w,granite,0,uC,LOW,12.72,-.05,OUT-.28,"");S.box(w,granite,0,uC,12.72,BOT,-.05,OUT,"");S.roll(w,granite,0,uC,12.74,.1,OUT-.3);
    const pa=S.x(-38.7),pb=S.x(-26.4);for(const [p,q] of [[0,pa],[pb,uC]]){S.quad(w,M.ribbon,p,q,BOT,HEAD);
      const n=Math.max(1,Math.round((q-p)/1.5));for(let i=0;i<=n;i++){const u=p+(q-p)*i/n;S.box(w,bronze,u-.035,u+.035,BOT,HEAD,0,.09,"tu");if(!far&&i<n&&(i*7+3)%5<3){const v=p+(q-p)*(i+1)/n;S.quad(w,M.blind,u+.06,v-.08-.35*((i*3)%4===1),BOT+.12+.5*((i*5)%3===1),HEAD-.1,.035);}}
      S.box(w,bronze,p,q,14.02,14.1,0,.07,"lr");S.box(w,bronze,p,q,HEAD-.08,HEAD,0,.09,"lr");}
    {const n=far?4:12;for(let i=0;i<n;i++){const u=pa+(pb-pa)*i/n,v=pa+(pb-pa)*(i+1)/n;emit(w,M.carving,[S.p(u,BOT,.03),S.p(v,BOT,.03),S.p(v,HEAD,.03),S.p(u,HEAD,.03)],[[i/n,0],[(i+1)/n,0],[(i+1)/n,1],[i/n,1]]);}for(const u of [pa,pb])S.box(w,M.frieze,u-.07,u+.07,BOT,HEAD,0,.12,"tu");}
    S.box(w,granite,0,uC,HEAD,16.72,-.1,.24,"");S.box(w,granite,0,uC,16.72,HI,-.1,.46,"");S.roll(w,granite,0,uC,16.74,.1,.22);
    // above: bare stone with three black louvres at either end, and the bays with two pairs of grilles each
    const louvres=[19.35,21.75,24.1];for(const [p,q,top] of [[0,uW,LEDGE],[uB,uC,LEDGE+.8]]){S.quad(w,band,p,q,HI,top);for(const v of louvres)S.box(w,slot,p,q,v-.72,v,-.02,.03,"lr");}
    S.quad(w,backing,uW,uB,HI,LEDGE,0);
    for(let i=0;i<4;i++){const c=uW+(i+.5)*bay;for(const e of [-1,1]){const p=c+e*1.78;for(const f of [-1,1])grille(S,w,p+(f<0?-1.42:.07),p+(f<0?-.07:1.42),17.55,23.9,.16,far?[]:[17.55],.36);}S.box(w,granite,c-.14,c+.14,HI,24.3,0,.2,"");}
    for(let i=0;i<=4;i++){const u=uW+i*bay;S.box(w,granite,u-.3,u+.3,HI,24.3,0,.42,"");}
    S.box(w,fin,-.2,uB,LEDGE-.35,LEDGE+.05,-.2,1.0,"");
    // striped piece, then the tower at the corner
    S.box(w,granite,uB,uC,LEDGE+.4,LEDGE+.8,-.3,.2,"lr");
    const TOPS=30.4,m=(uC+S.L)/2,hC={a:m-2.1,b:m+2.1,sill:4.2,spring:9.3,apex:10.5},d=.5;
    open_(S,w,granite,uC,S.L,0,C1,hC,.8,rev,d);S.lunette(w,glassDark,hC,4.2,-.3);keys(S,w,hC,d);
    S.quad(w,granite,uC,S.L,C1,TOPS,d);S.box(w,granite,uC,uC+.02,0,TOPS,-1.5,d,"fur");S.box(w,granite,S.L-.02,S.L,0,TOPS,-.06,d,"ful"); // the front stands half a metre before the side wall: its end closes the corner
    cornice(S,w,uC,S.L,C1);S.roll(w,granite,uC-.2,S.L+.2,TOPS+.1,.2,d);
    S.quad(w,backing,m-2.2,m+2.2,16.9,27.6,d+.03);for(const [a,b] of [[-2,-.95],[-.75,-.4],[.4,.75],[.95,2]])grille(S,w,m+a,m+b,17.1,27.4,d+.08,b-a>1?[17.1]:[],.4);
    open_(E,w,granite,0,11.1,0,C1,{a:3.0,b:7.2,sill:2.1,spring:8.8,apex:10.0},.9,rev);E.lunette(w,glassDark,{a:3.0,b:7.2,sill:2.1,spring:8.8,apex:10.0},6.4,-.5);E.box(w,bronze,3,7.2,6.1,6.4,-.7,-.3,"lr");E.box(w,granite,3,7.2,0,2.1,-2.6,-.9,"lru");E.box(w,soffit,3,7.2,6.05,6.1,-2.6,-.7,"lr");E.quad(w,backing,3,7.2,2.1,6.1,-2.6);E.box(w,granite,2.98,3,2.1,6.1,-2.6,-.9,"ftul");E.box(w,granite,7.2,7.22,2.1,6.1,-2.6,-.9,"ftur");
    E.quad(w,granite,0,11.1,C1,TOPS);cornice(E,w,-.4,11.1,C1);E.roll(w,granite,-.4,11.1,TOPS+.1,.2,0);E.quad(w,backing,3.2,7.0,16.9,27.6,.03);for(const [a,b] of [[3.4,4.9],[5.3,6.8]])grille(E,w,a,b,17.1,27.4,.08,[17.1],.4);
    // west end and the side towards the neighbours: plain banded stone, no photograph
    const Wst=front([[-58.76,-25.47],[-58.6,2.23],[-66.24,3.27],[-65.65,5.8],[-66.2,8.85],[-66.9,13.1],[-67.65,17.2]]);
    Wst.quad(w,granite,0,Wst.L,0,C1);Wst.quad(w,band,0,Wst.L,C1,LEDGE);for(const s of slots)Wst.box(w,slot,0,Wst.L,s-.64,s,-.02,.03,"lr");Wst.box(w,granite,0,Wst.L,LEDGE-.4,LEDGE,-.3,.25,"lr");
  }
  // roofs of the base: the ribbed slope behind Queen's Road, the parking deck, the drum on the corner tower
  {
    const inner=u=>S.p(u,30.4,-7.5),cut=S.cuts(0,uB);
    for(let i=0;i<cut.length-1;i++){const [a,b]=[cut[i],cut[i+1]];emit("deck",ribbed,[S.p(a,LEDGE,.6),S.p(b,LEDGE,.6),inner(b),inner(a)],[[a,0],[b,0],[b,9],[a,9]]);}
    if(!far)for(let u=.5;u<uB;u+=1.25)bar("deck",strip,S.p(u,LEDGE+.08,.6),S.p(u,30.48,-7.5),.14,.18);
    const line=[];for(const u of [...S.cuts(0,uB-.01),uB+.01,...S.cuts(uB+.02,uC).slice(1)])line.push(S.p(u,0,u<uB?-7.5:-.2));
    {const a=S.p(uB,LEDGE,.6),b=S.p(uB,LEDGE,-7.5),c=S.p(uB,30.4,-7.5);emit("deck",granite,[a,b,c],[[0,0],[8,0],[8,6]]);S.quad("deck",granite,uB,uC,LEDGE+.3,30.4,-.35);const e=S.p(0,LEDGE,.6),f=S.p(0,LEDGE,-7.5),g=S.p(0,30.4,-7.5);emit("deck",granite,[f,e,g],[[0,0],[8,0],[0,6]]);}
    front([[line[0][0],line[0][2]],[-58.7,3]].reverse()).quad("deck",granite,0,Math.hypot(line[0][0]+58.7,line[0][2]-3),LEDGE,30.4);
    flatTop("deck",deck,[[-58.7,3],...[line[0]].map(p=>[p[0],p[2]]),...line.slice(1).map(p=>[p[0],p[2]]),[-16.9,21.6],[-10.8,19.9],[-8.6,19.6],[-8.6,6.8],[-20,7.9],[-33.6,8.4],[-47,7.9],[-58.6,6.6]],30.4);
    flatTop("deck",deck,[[-58.7,2.3],[-66.1,3.4],[-65.6,5.8],[-66.8,13],[-67.5,17],[-60,18],[-58.7,6]],LEDGE-.06);
    const drum=lathe([[4.5,0],[4.5,.5],[4.3,.5],[4.3,2.2],[4.5,2.2],[4.5,2.6],[4.3,2.6],[4.3,4.3],[4.7,4.3],[4.7,4.7],[.1,5.4]],28),DX=-13.8,DZ=14.6;
    K.set("deck",drum,M.tan,DX,30.4,DZ);const g=lathe([[4.36,.5],[4.36,2.2]],28),h=lathe([[4.36,2.6],[4.36,4.3]],28);K.set("deck",g,M.pane,DX,30.4,DZ);K.set("deck",h,M.pane,DX,30.4,DZ);
    if(!far){const r=[];for(let i=0;i<18;i++){const a=i/18*Math.PI*2;r.push([DX+4.4*Math.cos(a),30.4+2.4,DZ+4.4*Math.sin(a),-a]);}many("deck",new K.T.BoxGeometry(.14,4,.1),bronze,r);
      const cars=[];for(let i=0;i<9;i++)cars.push([-52+i*3.1+(i>4?3:0),30.4,12.8+((i*7)%3)*.2,Math.PI/2]);const g=new K.T.BoxGeometry(4.3,.75,1.75);g.translate(0,.72,0);const t=new K.T.BoxGeometry(2.2,.5,1.5);t.translate(-.1,1.32,0);many("deck",g,M.car,cars);many("deck",t,M.pane,cars);}
  }

  // ---- low block: clock tower and the wing towards the square; u = z + 31.9
  const L0="lowbase",LW=front([[21.65,-31.9],[21.65,-4.0]]),LN=front([[30.0,-31.9],[21.65,-31.9]]),LE=front([[30,-22.5],[30,-31.9]]),LS=front([[21.65,-22.5],[30,-22.5]]),MID=17.0;
  for(const [F,a,b,L] of [[LW,1.8,7.1,9.4],[LN,1.45,6.75,8.35]]){
    const h={a,b,sill:0,spring:9.4,apex:10.6},m=(a+b)/2;
    open_(F,L0,granite,0,L,0,C1,h,1.1,rev);diamond(F,L0,h,-.35,5.1);keys(F,L0,h);
    F.quad(L0,granite,0,L,C1,28.4);F.quad(L0,backing,m-2.1,m+2.1,13.3,23.5,.03);for(const e of [[-1.85,-.15],[.15,1.85]])grille(F,L0,m+e[0],m+e[1],13.9,23.1,.12,[13.9],.4);
    plinth(F,L0,-.3,a,0,.3);plinth(F,L0,b,L+(L>9?0:.3),0,.3);
    cornice(F,L0,L>9?-.1:0,L+(L>9?0:.1),C1);F.roll(L0,granite,-.1,L+.1,LEDGE,.2,.05);
  }
  LE.quad(L0,granite,0,9.4,0,28.4);front([[30,-31.9],[30,-22.5]]).quad(L0,granite,0,9.4,0,5,.1);front([[30,-22.6],[26.6,-22.6]]).quad(L0,granite,0,3.4,0,5);LS.quad(L0,granite,0,8.35,LEDGE-.5,28.4);LS.quad(L0,granite,0,.9,0,LEDGE-.5);
  {
    const cx=25.82,cz=-27.2,F4=[LW,LN,LE,LS],mids=[4.45,4.1,4.7,4.17];
    prism(L0,granite,rect(21.45,30.2,-32.1,-22.3),28.4,28.85);
    F4.forEach((F,i)=>{const m=mids[i];F.box(L0,granite,m-2.2,m+2.2,LEDGE,30.1,0,.35,"");F.box(L0,granite,m-2.45,m+2.45,30.0,30.2,0,.6,"");F.box(L0,M.slate,m-2.4,m+2.4,30.2,30.7,0,.5,"");
      F.box(L0,M.joint,m-1.45,m-1.4,25.5,29.7,.35,.36,"");F.box(L0,M.joint,m+1.4,m+1.45,25.5,29.7,.35,.36,"");
      for(const g of [-1,1])F.box(L0,M.slate,m+g*1.85-.27,m+g*1.85+.27,25.3,29.8,.35,.40,"");{const c=new K.T.CylinderGeometry(1.08,1.08,.22,far?16:36).rotateX(Math.PI/2),p=F.p(m,27.65,.42);const t=[-Math.PI/2,Math.PI,Math.PI/2,0][i];K.set(L0,c,M.rim,...p,{turn:t});const f=new K.T.Mesh(new K.T.CircleGeometry(.97,far?16:36),M.dial),o=F.p(m,27.65,.54);f.position.set(o[0],K.level(...o),o[2]);f.rotation.y=t;K.group(L0).add(f);}});
    prism(L0,M.slate,rect(cx-3.4,cx+3.4,cz-3.4,cz+3.4),28.85,30.45);prism(L0,granite,rect(cx-3.55,cx+3.55,cz-3.55,cz+3.55),30.45,30.7);
    // stone belfry: four posts, four gables, a hipped cap, a balustrade and the bell
    const r=2.05,t=1.05;for(const x of [-1,1])for(const z of [-1,1])block(L0,granite,cx+x*r-t/2,cx+x*r+t/2,30.7,34.3,cz+z*r-t/2,cz+z*r+t/2,"u");
    for(const [F,m] of [[front([[cx-r-.28,cz-r-.28],[cx-r-.28,cz+r+.28]])],[front([[cx+r+.28,cz-r-.28],[cx-r-.28,cz-r-.28]])],[front([[cx+r+.28,cz+r+.28],[cx+r+.28,cz-r-.28]])],[front([[cx-r-.28,cz+r+.28],[cx+r+.28,cz+r+.28]])]].map(v=>[v[0],0])){
      const L=F.L,c=L/2,o=[[0,34.0],[c,36.3],[L,34.0]],i=[[1.0,33.5],[c,34.95],[L-1.0,33.5]];
      if(F.line.every(p=>p[0]>cx)||F.line.every(p=>p[1]>cz)){const e=[[.6,30.8],[L-.6,30.8],[L-.6,33.6],[c,35.1],[.6,33.6]];F.poly(L0,M.dark,e,-.3);F.poly(L0,M.dark,[...e].reverse(),-.34);} // dark behind the bell, as the photographs from the north and west show
      F.poly(L0,granite,[o[0],i[0],i[1],o[1]]);F.poly(L0,granite,[o[1],i[1],i[2],o[2]]);F.poly(L0,granite,[[0,33.4],[1.0,33.4],i[0],o[0]]);F.poly(L0,granite,[[L-1.0,33.4],[L,33.4],o[2],i[2]]);
      F.poly(L0,soffit,[[1.0,33.5,-.5],[c,34.95,-.5],[c,34.95,0],[1.0,33.5,0]]);F.poly(L0,soffit,[[c,34.95,-.5],[L-1.0,33.5,-.5],[L-1.0,33.5,0],[c,34.95,0]]);
      F.box(L0,cream,.5,L-.5,31.55,31.75,-.45,-.15,"lr");for(let u=.8;u<L-.6;u+=far?.9:.42)F.box(L0,cream,u,u+.13,30.8,31.55,-.37,-.24,"tu");
      for(const s of [0,1]){const p=F.p(s?L+.12:-.12,34.0,.12),e=F.p(c,36.42,.12),z=[cx,36.42,cz],q=s?[p,z,e]:[p,e,z];emit(L0,granite,q,[[0,0],[1,1],[1,0]]);emit(L0,M.dark,[...q].reverse().map(([x,y,z])=>[x,y-.06,z]),[[0,0],[1,1],[1,0]]);}
    }
    flatTop(L0,M.dark,rect(cx-r,cx+r,cz-r,cz+r),30.8);K.set(L0,lathe([[.8,0],[.7,.12],[.55,.5],[.46,.9],[.26,1.12],[.09,1.16],[.09,1.12],[.01,1.12]],18),M.bell,cx,32.75,cz);block(L0,bronze,cx-r-.2,cx+r+.2,35.5,35.72,cz-.07,cz+.07);block(L0,bronze,cx-.05,cx+.05,33.85,35.5,cz-.05,cz+.05);
  }
  {
    const holes=[[9.55,12.65],[15.9,19.0],[22.1,25.2]].map(([a,b])=>({a,b,sill:0,spring:16.2,apex:17.1})),e=[9.4,14.3,20.55,27.9];
    holes.forEach((h,i)=>{open_(LW,L0,granite,e[i],e[i+1],0,C2,h,1.0,rev,-.15);keys(LW,L0,h,-.15);tall(LW,L0,h,-.7,null);
      LW.quad(L0,far?glassDark:M.dim,h.a,h.b,FLOOR,6.95,-.75);for(const v of [2.6,3.7])LW.box(L0,bronze,h.a,h.b,v,v+.22,-.8,-.55,"lr");});
    front([[30,-22.5],[30,-4.1]]).quad(L0,granite,0,18.4,0,11);front([[30,-4.15],[22,-4.15]]).quad(L0,granite,0,8,0,11);front([[29.9,-4.1],[35,-4.1]]).quad(L0,granite,0,5.1,0,11);flatTop(L0,M.floor,rect(22.6,30,-22.6,-4.1),FLOOR);flatTop(L0,M.ceiling,rect(22.6,30,-22.6,-4.1),11,true);
    {const hall=far?backing:M.hall;LW.quad(L0,hall,9.5,27.8,FLOOR,11,-8.25);flatTop(L0,far?hall:M.ceil2,rect(22.7,30,-30.9,-22.6),5.0,true);
      // the lobby under the clock: warm stone on every wall, spots in a dark ceiling (20)
      if(!far){for(const q of [[[29.86,-31.2],[29.86,-22.68]],[[29.86,-22.68],[26.6,-22.68]],[[29.9,-4.25],[22.3,-4.25]]]){const V=front(q);V.quad(L0,hall,0,V.L,FLOOR,q[0][1]>-5?11:5);}
        for(const [x,z] of [[24.2,-29.4],[25.0,-29.4],[27.6,-28.6],[28.4,-28.6],[24.2,-25.6],[25.0,-25.6],[27.6,-24.6],[28.4,-24.6]])block(L0,M.spot,x-.09,x+.09,4.95,4.99,z-.09,z+.09);for(const z of [-20,-16,-12,-8])for(const x of [24,28])block(L0,M.spot,x-.12,x+.12,10.93,10.98,z-.12,z+.12);}}LS.quad(L0,backing,.9,8.35,5,11.2,-.02); // the last closes the view over the tower's low ceiling
    let v=9.4;for(const h of holes){plinth(LW,L0,v,h.a,-.15,.15);v=h.b;}plinth(LW,L0,v,28.1,-.15,.15);for(const h of holes)LW.box(L0,base,h.a,h.b,0,FLOOR,-.9,-.2,"lru");
    cornice(LW,L0,9.4,28,C2);LW.quad(L0,band,9.4,27.9,C2,LEDGE,-.15);for(const s of [21.0,23.6])LW.box(L0,slot,9.4,27.9,s-.75,s,-.17,-.12,"lr");ledge(LW,L0,9.4,28.1);
    const R=front([[21.8,-4],[30.2,-4]]);R.quad(L0,granite,0,8.4,0,C2);R.quad(L0,band,0,8.4,C2,LEDGE);ledge(R,L0,0,8.4);cornice(R,L0,0,8.4,C2);
    {const V=front([[30.1,-4.02],[34.3,-4.5]]);V.quad(L0,granite,0,V.L,10.9,C2);V.quad(L0,band,0,V.L,C2,LEDGE);} // on to the glass of the crescent
    flatTop(L0,deck,[[21.8,-22.5],[30,-22.5],[41.8,-12.9],[39.1,-10.2],[34.3,-4.5],[31.2,-4],[21.8,-4]],LEDGE-.3);
    // blue glass bay over the car park entrance
    // Outline of the building record. East of the party wall [44.2,-36.5]..[39.3,-16.7] stand Wing On Cheong Building and its neighbour.
    const W=[[55.8,-7.3],[54.16,-8.05],[57.1,-16.6],[49.1,-18.3],[44.8,-15.3],[39.3,-16.7],[40.0,-19.3],[41.2,-24.2],[44.2,-36.5]];
    const X=front(W),B=front([[44.2,-36.5],[43.7,-36.45],[40.2,-36.0],[36.6,-35.4],[32.5,-33.5],[29.7,-31.74]],{round:true}),u0=.5,u1=B.L-.3,g=B.at[3]+.2,TB=18.4;
    X.quad(L0,granite,0,X.L,0,TB);{const Z=front([...W].reverse());Z.quad(L0,granite,0,Z.L,14,TB,.04);} // and its back over the lower roof
    {const Z=front([[41.8,-12.83],[44.76,-15.29],[49.24,-18.26]]);Z.quad(L0,granite,0,Z.L,TB-.3,LEDGE,.05);} // back of the crescent above the same roof: no photograph, plain stone
    X.box(L0,granite,0,X.L,TB,TB+.4,-.3,0,"r");B.quad(L0,granite,0,u0,0,TB);
    front([[30,-22.5],[41.8,-12.9]].reverse()).quad(L0,granite,0,15.21,TB-.3,LEDGE);
    flatTop(L0,deck,[[30,-31.8],[36.6,-35.3],[44.1,-36.4],[41.1,-24.2],[39.9,-19.3],[39.2,-16.7],[44.8,-15.25],[41.8,-12.9],[30,-22.5]],TB-.3);flatTop(L0,deck,[[55.7,-7.4],[54,-8],[57,-16.6],[49.1,-18.2],[44.9,-15.2],[46,-10]],TB-.3);
    B.quad(L0,granite,u0,g,0,5.4);B.box(L0,granite,g,B.L,4.6,5.4,-.8,0,"lr");// way into the car park: dark, 20 m deep, with lamps in the ceiling, a height bar and two doors at the end
    {const G=front([[40.4,-35.9],[40.9,-28],[39.6,-19.3],[38.8,-16.7],[38.8,-12.5],[30.12,-12.5],[30.12,-31.8]]);G.quad(L0,M.garage,0,G.L,0,4.78);const e=G.at[4];if(!far){for(const u of [2.6,4.4]){G.quad(L0,backing,e+u-.62,e+u+.62,0,2.3,.02);G.box(L0,band,e+u-.55,e+u+.55,.05,2.2,.02,.07,"");}
      for(const z of [-32,-28,-24,-20,-16])for(const x of [32.6,36.4])block(L0,M.lamp,x-.14,x+.14,4.73,4.77,z-.14,z+.14);block(L0,slot,30.6,38.6,3.35,3.6,-27.1,-27);for(const x of [32,37.4])block(L0,slot,x-.03,x+.03,3.6,4.78,-27.08,-27.02);}}
    flatTop(L0,M.garage,[[30,-32.2],[32.5,-33.7],[36.6,-35.6],[40.4,-36.2],[40.9,-28],[39.6,-19.3],[38.8,-16.7],[38.8,-12.5],[30.1,-12.5]],.05);flatTop(L0,M.garage,[[30.1,-31.9],[40.4,-35.8],[40.9,-28],[39.6,-19.3],[38.8,-16.7],[38.8,-12.5],[30.1,-12.5]],4.78,true);B.box(L0,granite,g-.02,g,0,4.6,-3,0,"ftul");
    B.box(L0,granite,u0,u1,5.3,5.75,0,.3,"");B.roll(L0,granite,u0,u1,5.9,.14,.2);B.quad(L0,blue,u0,B.L,5.75,15.2,.1);for(let v=7;v<15.2;v+=1.2)B.box(L0,fin,u0,u1-.2,v-.06,v+.06,.1,.18,"lr");
    B.quad(L0,granite,u0,B.L,15.2,TB,0);B.roll(L0,granite,u0,u1,15.6,.2,.1);B.roll(L0,granite,0,u1,TB+.05,.16,0);
  }
  // front of the low block under the pergola and beside the terrace, following the crescent
  {
    const C=A.C,z=v=>C.z(v),a=z(-4),b=z(17.5),c=z(29.5),d=C.L,F="lowbase";
    const bays=(p,q,y0,y1,d,o)=>{const n=far?1:Math.max(1,Math.round((q-p)/6.2));for(let i=0;i<n;i++)room(C,F,M.dine,p+(q-p)*i/n,p+(q-p)*(i+1)/n,y0,y1,d,(i+o)%4,4);if(!far)for(let u=p+1.03;u<q-.3;u+=1.55)C.box(F,strip,u-.03,u+.03,y0,y1,d,d+.09,"tu");};bays(a,b,.35,5.4,-3.2,0);bays(a,b,6.6,11.4,-3.1,2);C.box(F,granite,a,c,5.4,6.6,-3.4,.2,"");C.box(F,bronze,a,c,6.45,6.6,.2,.26,"lr");
    bays(b,c,1.9,5.4,-3.2,1);C.box(F,M.pink,b-.6,c,1.6,1.9,-3.3,.1,"ulr");bays(b,c,6.6,11.4,-3.1,3);C.box(F,granite,a,c,11.4,12.7,-3.3,.5,"");
    for(let u=a+.8;u<c;u+=6.2)C.box(F,granite,u-.45,u+.45,0,11.4,-1.3,.2,"tu");
    for(const [p,q] of [[a,z(9.9)],[z(12.1),c]]){C.box(F,M.rail2,p,q,7.55,7.62,.05,.12,"");C.quad(F,M.sheet,p,q,6.6,7.55,.08);}
    // solid stone end towards Queen's Road, two arches
    const h1={a:c+2.3,b:c+7.2,sill:5.0,spring:9.7,apex:11.1},h2={a:c+11.8,b:c+16.9,sill:4.0,spring:9.7,apex:11.1},m=(h1.b+h2.a)/2,T=14.2;
    open_(C,F,granite,c,m,0,T,h1,.9,rev,.6);open_(C,F,granite,m,d,0,T,h2,.9,rev,.6);C.lunette(F,glassDark,h1,7.4,.1);diamond(C,F,h2,.25,6.9);keys(C,F,h1,.6);keys(C,F,h2,.6);
    C.box(F,granite,c-.02,c,0,T,-3.4,.6,"ftur");C.box(F,bronze,h1.a,h1.b,7.2,7.4,-.3,.1,"lr");C.quad(F,shop,h1.a,h1.b,5,7.4,-.2);C.quad(F,shop,h2.a,h2.b,4.0,7,-.3);
    cornice(C,F,c,d,T);{const p=C.p(d,0,.6),q=[25.1,0,50.75],e=[[p[0],0,p[2]],[q[0],0,q[2]],[q[0],T,q[2]],[p[0],T,p[2]]];emit(F,granite,e,e.map(([,y,z])=>[z,y]));} // this wall is thicker than the one round the corner: a stone between the two
    const D=front([[25.1,50.75],[34.6,54.9],[55.8,-7.3]]),e=D.at[1];D.quad(F,granite,0,e,0,T);D.quad(F,band,0,e-1.06,T,24.9,-.7);cornice(D,F,0,e,T);D.quad(F,granite,e,D.L,0,T);D.quad(F,band,e+.79,D.L,T,24.9,-1);{const r=D.p(D.L,0,-1),V=front([[r[0],r[2]],[49.24,-18.26]]);V.quad(F,granite,0,V.L,18.1,24.9);} // the side under the tower towards the neighbours: no photograph, plain stone
    for(const s of [17,19.85,22.75])D.box(F,slot,e,D.L,s-.64,s,-1.02,-.94,"lr");
    D.quad(F,backing,2.2,6.6,8.0,12.4,.05);for(const v of [2.2,6.5])D.box(F,bronze,v,v+.1,7.6,12.8,0,.14,"");for(const v of [7.9,12.4])D.box(F,bronze,2.0,6.8,v,v+.12,0,.14,"");
    if(!far)for(let i=0;i<8;i++)D.box(F,cream,2.4+(i%2)*2.15,4.4+(i%2)*2.15,8.15+Math.floor(i/2)*1.06,9.1+Math.floor(i/2)*1.06,.05,.09,"");
    flatTop(F,deck,[[34.6,54.8],[25.2,50.7],...A.crescent.slice(0,-1).reverse().map(p=>p),[55.7,-7.3]].reverse(),T-.1);
    // pergola: glazed bars over the way into the mall
    const P=[[21.6,-4.2],[21.9,17.6]],y=13.2;block(F,M.tan,21.3,22.0,y-.5,y+.3,-4.2,17.6);
    for(const p of [1.5,9.8,17.2])block(F,granite,21.15,22.15,0,y-.5,p-.5,p+.5,"tu");
    for(let v=-4;v<=17.5;v+=far?2.15:.43){const u=C.p(z(Math.max(-3.9,v)),y,.2);bar(F,strip,[21.7,y+.15,v],[u[0],y+.55,v+(far?0:.12)],far?.12:.07,.3);}
    const top=[];for(let v=-3.9;v<=17.4;v+=2.13)top.push(C.p(z(v),y+.8,.2));for(let i=0;i<top.length-1;i++){const p=top[i],q=top[i+1];emit(F,M.sheet,[[21.6,y+.4,p[2]],[21.6,y+.4,q[2]],q,p]);}
  }
  return {E,N,S,LW,LN,inE,inN,FLOOR,CEIL,NL,kerb};
};
