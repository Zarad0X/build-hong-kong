// The parts of The Peninsula that only the near models have: mouldings, brackets, columns, balustrades, the verandah and the tower's windows.
// Shop fronts, lobby, court and roof furniture are in peninsula-court.js. Sizes are read off the photographs in studio/landmarks/peninsula.md.
window.PeninsulaClose=k=>{
  const {T,hk,M,std,pic,rooms,face,both,block,flat,wall,lunette,strip,arc,bulge,groups,root,W,LIST,TOPS,ROW,DD,FIRST,ARCH,DOOR,R,SPRING,SILL,openings,MID,X0,X1,S,N,IE,IW,C,VX,VZ,VS}=k,PI=Math.PI;
  const {hotel,tower,court}=groups,glow=[[M.cove,.16,1]],wash=[];
  // ---- repeated pieces
  const sets=new Map(),dummy=new T.Object3D();
  const inst=(g,geo,m,p,ry=0,s=1)=>{const key=g.name+geo.uuid+m.uuid;if(!sets.has(key))sets.set(key,{g,geo,m,poses:[]});dummy.position.set(...p);dummy.rotation.set(0,ry,0);Array.isArray(s)?dummy.scale.set(...s):dummy.scale.setScalar(s);dummy.updateMatrix();sets.get(key).poses.push(dummy.matrix.clone());};
  // several shapes in one geometry: [geometry, x, y, z, sx, sy, sz, rx, rz]
  const merge=list=>{const p=[],n=[],u=[];for(const [g0,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,rz=0] of list){const g=(g0.index?g0.toNonIndexed():g0.clone()),o=new T.Object3D();o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(rx,0,rz);o.updateMatrix();g.applyMatrix4(o.matrix);p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);const q=g.attributes.uv?.array;for(let i=0;i<g.attributes.position.count*2;i++)u.push(q?q[i]:0);}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("normal",new T.Float32BufferAttribute(n,3));g.setAttribute("uv",new T.Float32BufferAttribute(u,2));return g;};
  const box=new T.BoxGeometry(1,1,1),cyl=(a,b,n,open=true)=>new T.CylinderGeometry(a,b,1,n,1,open),lathe=(pts,n)=>new T.LatheGeometry(pts.map(q=>new T.Vector2(...q)),n);
  const baluster=lathe([[.07,0],[.05,.18],[.092,.42],[.042,.78],[.07,1]],6),stub=lathe([[.07,0],[.085,.4],[.045,1]],5);   // one metre high, scaled
  const column=merge([[cyl(.155,.175,12),0,.5,0,1,.82,1],[cyl(.24,.24,10),0,.06,0,1,.05,1],[box,0,.025,0,.5,.05,.5],[cyl(.25,.165,10),0,.93,0,1,.06,1],[box,0,.98,0,.52,.04,.52]]);
  const scroll=(()=>{const q=[[0,0],[1.36,0],[1.44,-.1],[1.4,-.3],[1.2,-.42],[.9,-.5],[.66,-.68],[.56,-.95],[.56,-1.2],[.4,-1.42],[.16,-1.48],[0,-1.36]],s=new T.Shape(q.map(a=>new T.Vector2(...a))),g=new T.ExtrudeGeometry(s,{depth:.24,bevelEnabled:false});g.rotateY(-PI/2);return merge([[g,.42],[g,-.18],[box,0,-.045,.72,1.02,.09,1.5]]);})();
  const shell=merge([[(()=>{const s=new T.Shape();s.moveTo(-.3,0);for(let i=0;i<=8;i++){const a=PI*(1-i/8);s.lineTo(.3*Math.cos(a),.1+.36*Math.sin(a));}s.lineTo(.3,0);const g=new T.ExtrudeGeometry(s,{depth:.1,bevelEnabled:false});g.translate(0,0,-.05);return g;})()],[cyl(.07,.07,6,false),0,.17,.04,1,.14,1,PI/2]]);
  const keystone=merge([[(()=>{const s=new T.Shape();[[-.24,-.95],[.24,-.95],[.42,.5],[-.42,.5]].forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));const g=new T.ExtrudeGeometry(s,{depth:.36,bevelEnabled:false});return g;})()],
    [cyl(.23,.23,10,false),0,.3,.4,1,.74,1,0,PI/2],[cyl(.17,.17,10,false),0,-.55,.34,1,.5,1,0,PI/2],[new T.TorusGeometry(.36,.115,5,12,PI*1.25),0,-.14,.42,1,1.15,1,.12,PI*.875],...[-1,0,1].map(i=>[box,i*.2,.06,.52,.13,.34,.18]),[box,0,.56,.24,.98,.13,.56]]);
  // ---- textures of carved bands
  const fret=pic(64,128,(c,w,h)=>{c.fillStyle="#d8d6ce";c.fillRect(0,0,w,h);c.fillStyle="#a19e94";for(let i=0;i<4;i++)c.fillRect(w*.3,h*(i/4+.05),w*.4,h*.085),c.fillRect(w*.3,h*(i/4+.17),w*.4,h*.02);c.fillStyle="#efede6";c.fillRect(0,0,w*.12,h);c.fillStyle="#a09e96";c.fillRect(w*.88,0,w*.12,h);});
  const rosette=pic(256,256,(c,w,h)=>{c.fillStyle="#cfccc2";c.fillRect(0,0,w,h);const L=(x,y,a,b,s)=>{c.fillStyle=s;c.fillRect(x*w,y*h,a*w,b*h);};L(0,0,1,.06,"#dedcd4");L(0,.94,1,.06,"#dedcd4");L(.24,.12,.52,.76,"#a7a499");L(.28,.16,.44,.68,"#cbc8be");L(0,.0,.2,1,"#bdbab0");L(.8,.0,.2,1,"#bdbab0");
    c.save();c.translate(w/2,h/2);for(let i=0;i<8;i++){c.rotate(PI/4);c.fillStyle="#f0eee6";c.beginPath();c.ellipse(0,-h*.15,w*.05,h*.1,0,0,7);c.fill();c.strokeStyle="#7c7a71";c.lineWidth=3;c.stroke();}c.fillStyle="#8a877d";c.beginPath();c.arc(0,0,w*.045,0,7);c.fill();c.restore();});
  const flute=pic(64,16,(c,w,h)=>{c.fillStyle="#dcdad2";c.fillRect(0,0,w,h);for(let i=0;i<5;i++){const x=w*(.1+i*.165);c.fillStyle="#97958c";c.fillRect(x,0,w*.05,h);c.fillStyle="#bcb9b0";c.fillRect(x+w*.05,0,w*.05,h);}});
  const louvre=pic(16,128,(c,w,h)=>{for(let i=0;i<8;i++){const y=i*h/8,g=c.createLinearGradient(0,y,0,y+h/8);g.addColorStop(0,"#e3e1d9");g.addColorStop(.5,"#b8b5ac");g.addColorStop(.52,"#2d2c2a");g.addColorStop(1,"#3a3936");c.fillStyle=g;c.fillRect(0,y,w,h/8);}});
  const blind=pic(128,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle="#3f463f";c.fillRect(0,0,w,h*.62);for(let i=0;i<4;i++){c.beginPath();c.arc(w*(i+.5)/4,h*.62,w/8,0,PI);c.fill();}c.fillStyle="#59615a";c.fillRect(0,0,w,h*.06);},{alphaTest:.5,side:T.DoubleSide});
  rosette.emissive=new T.Color("#ffbe72");rosette.emissiveMap=rosette.map;rosette.emissiveIntensity=0;glow.push([rosette,0,.75]);
  const EXTRA={fret,rosette,flute,louvre,blind};
  // ---- openings
  const jambs=(w,g,m,o,d)=>{const {a,b,y0,y1,arch}=o,r=(b-a)/2,s=arch?y1-r:y1,q=(...p)=>face(g,m,p);q(w.at(a,y0,0),w.at(a,y0,-d),w.at(a,s,-d),w.at(a,s,0));q(w.at(b,y0,-d),w.at(b,y0,0),w.at(b,s,0),w.at(b,s,-d));q(w.at(a,y0,0),w.at(b,y0,0),w.at(b,y0,-d),w.at(a,y0,-d));
    if(arch){const c=(a+b)/2;for(let i=0;i<12;i++){const e=PI*(1-i/12),f=PI*(1-(i+1)/12),A=[c+r*Math.cos(e),s+r*Math.sin(e)],B=[c+r*Math.cos(f),s+r*Math.sin(f)];q(w.at(...A,-d),w.at(...B,-d),w.at(...B,0),w.at(...A,0));}}else q(w.at(a,y1,-d),w.at(b,y1,-d),w.at(b,y1,0),w.at(a,y1,0));};
  // glass d behind the wall, a frame of width f round it, upright bars at the shares v and level ones at h
  const glaze=(w,g,o,{d=.26,glass=M.glass,frame=M.bronze,f=.06,v=[],h=[],reveal=M.trim}={})=>{const {a,b,y0,y1}=o;jambs(w,g,reveal,o,d);w.pane(g,glass,a,b,y0,y1,-d);const e=-d+.05;
    w.pane(g,frame,a,a+f,y0,y1,e);w.pane(g,frame,b-f,b,y0,y1,e);w.pane(g,frame,a+f,b-f,y0,y0+f,e);w.pane(g,frame,a+f,b-f,y1-f,y1,e);
    for(const t of v){const x=a+(b-a)*t;w.bar(g,frame,x-f/2,x+f/2,y0+f,y1-f,-d,e+.02,"tu");}for(const t of h){const y=y0+(y1-y0)*t;w.bar(g,frame,a+f,b-f,y-f/2,y+f/2,-d,e+.02,"e");}};
  // the moulded stone surround of the windows of 1928: fretted strips, a small cornice, a sill on two feet
  const casing=(w,g,a,b,y0,y1,big=0)=>{const m=M.trim,e=.36+big*.14,i=.14;for(const [p,q] of [[a-i,a],[b,b+i]])w.bar(g,m,p,q,y0,y1,0,.05,"tu");
    for(const [p,q] of [[a-e,a-i],[b+i,b+e]]){w.bar(g,m,p,q,y0,y1,0,.09,"tuf");w.pane(g,fret,p,q,y0,y1,.09,[[0,0],[1,0],[1,(y1-y0)/.62],[0,(y1-y0)/.62]]);}
    w.bar(g,m,a-e,b+e,y1,y1+.3,0,.07,"tu");w.bar(g,m,a-e-.07,b+e+.07,y1+.24+big*.1,y1+.34+big*.1,0,.17,"");w.bar(g,m,a-e-.16,b+e+.16,y1+.34+big*.1,y1+.46+big*.1,0,.27);
    w.bar(g,m,a-e-.14,b+e+.14,y0-.17,y0,0,.22);for(const [p,q] of [[a-e,a-e+.24],[b+e-.24,b+e]])w.bar(g,m,p,q,y0-.4,y0-.17,0,.13,"t");};
  // balusters from a to b on a wall (or along points), with rail and base
  const balustrade=(w,g,a,b,y0,h,d,step=.225)=>{w.bar(g,M.trim,a,b,y0,y0+h*.12,d-.12,d+.12);w.bar(g,M.trim,a,b,y0+h*.86,y0+h,d-.14,d+.14);const n=Math.max(1,Math.round((b-a)/step));for(let i=0;i<n;i++)inst(g,h<.6?stub:baluster,M.trim,w.at(a+(b-a)*(i+.5)/n,y0+h*.12,d),w.turn,[1,h*.74,1]);};
  const round=(g,P,y0,h,posts)=>{for(let i=0;i<P.length-1;i++){const [a,b]=[P[i],P[i+1]],w=wall(a,b);w.bar(g,M.trim,0,w.L,y0,y0+h*.12,-.12,.12,"e");w.bar(g,M.trim,0,w.L,y0+h*.86,y0+h,-.14,.14,"e");}
    if(!posts)return;let L=0;const s=[0];for(let i=1;i<P.length;i++)s.push(L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const n=Math.round(L/.23);for(let i=0;i<n;i++){const t=(i+.5)*L/n;let j=0;while(s[j+1]<t)j++;const f=(t-s[j])/(s[j+1]-s[j]),x=P[j][0]+(P[j+1][0]-P[j][0])*f,z=P[j][1]+(P[j+1][1]-P[j][1])*f;for(const X of [x,2*MID-x])inst(g,baluster,M.trim,[X,y0+h*.12,z],0,[1,h*.74,1]);}};

  // ---- the walls of 1928
  const firstHoles=n=>(FIRST[n]??[]).map(c=>({c,a:W[n].of(c)-1.25,b:W[n].of(c)+1.25,y0:9.7,y1:12.75}));
  const LOUVRED={west:[-29.1,-21.75,-2.9],northE:[27],northW:[-27.05]};
  const bigWindow=(n,o,frame=M.bronze)=>{const w=W[n];casing(w,hotel,o.a,o.b,o.y0,o.y1,1);const slat=(LOUVRED[n]??[]).includes(o.c);glaze(w,hotel,o,{d:.3,glass:slat?louvre:M.glass,frame,f:.08,v:slat?[]:[.25,.5,.75],h:slat?[]:[.74]});if(slat)w.pane(hotel,louvre,o.a+.05,o.b-.05,o.y0,o.y1,-.24,[[0,0],[1,0],[1,3.4],[0,3.4]]);};
  const brackets=(w,ts)=>{const p=ts.map((t,i)=>[t,ts[i+1]]);for(const [t,u] of p){inst(hotel,scroll,M.trim,w.at(t,37.75,0),w.turn);inst(hotel,shell,M.cap,w.at(t,38.42,1.74),w.turn);w.bar(hotel,M.trim,t-.46,t+.46,36,36.28,.1,.2,"");if(u)face(hotel,rosette,[w.at(t+.44,37.74,.12),w.at(u-.44,37.74,.12),w.at(u-.44,37.74,1.56),w.at(t+.44,37.74,1.56)],[[0,0],[1,0],[1,1],[0,1]]);}};
  for(const n of ["south","courtE","courtW","east","west"]){
    const w=W[n],inCourt=n==="south"||n[0]==="c",base=inCourt?14.85:8.55,H=openings(n),big=inCourt?[]:firstHoles(n);
    w.holed(hotel,M.wall,0,w.L,base,37.7,[...H,...big]);for(const o of H)glaze(w,hotel,o,{f:.055});for(const o of big)bigWindow(n,o);
    for(const y of ROW){for(const c of LIST[n].d){const t=w.of(c);casing(w,hotel,t+DD[0],t+DD[3],y,y+2.03);w.bar(hotel,M.trim,t+DD[1],t+DD[2],y,y+2.03,0,.05,"tu");}for(const c of LIST[n].s){const t=w.of(c);casing(w,hotel,t-.4,t+.4,y+.47,y+2.03);}}
    // the top storey: columns between the windows, small balustrades under them
    const q=TOPS[n],cs=(q.list??Array.from({length:q.n},(_,i)=>q.a+i*q.p)).map(c=>w.of(c)).filter(t=>t>.6&&t<w.L-.5).sort((a,b)=>a-b),mids=[cs[0]-1.035,...cs.slice(1).map((t,i)=>(t+cs[i])/2),cs[cs.length-1]+1.035].map(t=>Math.min(w.L-.3,Math.max(.3,t)));
    for(const t of mids){w.bar(hotel,M.trim,t-.27,t+.27,32.5,33,0,.42,"u");inst(hotel,column,M.trim,w.at(t,33,.2),w.turn,[1,2.6,1]);}
    for(const t of cs)balustrade(w,hotel,t-.76,t+.76,32.5,.58,.24,.25);w.bar(hotel,M.trim,0,w.L,35.6,35.92,0,.44,"e");brackets(w,mids);
    if(!inCourt)for(const c of n==="east"?[26,12.5,-13,-25.7]:[-25.3,-12.6,13.1,26.1]){const t=w.of(c);w.bar(hotel,M.trim,t-.06,t+.06,8.6,35.9,.05,.17,"tu");}
  }
  for(const c of [-3.5,-9.9]){const w=W.east,t=w.of(c);casing(w,hotel,t-1.25,t+1.25,9.7,12.75,1);w.bar(hotel,M.trim,t-1.05,t+1.05,9.95,12.5,0,.05,"");}
  for(const c of [-9.87,10.45]){const w=W.south,t=w.of(c);w.bar(hotel,M.trim,t-1.98,t+1.98,27.5,27.72,0,1.38);balustrade(w,hotel,t-1.95,t+1.95,27.72,.95,1.22);for(const s of [-1,1]){w.bar(hotel,M.trim,t+s*1.83-.12,t+s*1.83+.12,27.72,28.67,1.1,1.36);w.bar(hotel,M.trim,t+s*1.35-.14,t+s*1.35+.14,26.95,27.5,0,.95,"t");w.bar(hotel,M.trim,t+s*1.9-.05,t+s*1.9+.05,27.72,28.65,0,1.2,"t");}}

  // ---- the two ends facing the harbour: five open loggias one above another, single windows on both sides
  for(const n of ["pavE","pavW"]){
    const w=W[n],m=w.of(n==="pavE"?32.8:-32.6),H=[],big=firstHoles(n),ends=[-6.55,-4.35,4.35,6.55];
    for(const y of ROW)for(const e of ends)H.push({a:m+e-.57,b:m+e+.57,y0:y,y1:y+2});const top=ends.map(e=>({a:m+e-.54,b:m+e+.54,y0:32.75,y1:34.55}));
    const bay={a:m-2.05,b:m+2.05,y0:8.95,y1:31.4},ar={a:m-1.4,b:m+1.4,y0:32.75,y1:34.4,arch:true};ar.y1=32.95+1.4;
    w.holed(hotel,M.wall,0,w.L,8.55,37.7,[...H,...big,...top,bay,ar]);for(const o of H){glaze(w,hotel,o,{f:.055});casing(w,hotel,o.a,o.b,o.y0,o.y1);}for(const o of big)bigWindow(n,o);for(const o of top)glaze(w,hotel,o,{f:.055});
    // loggias
    const D=.95;jambs(w,hotel,M.trim,bay,D);const LV=[13.85,18.3,22.65,27];
    for(const y of LV){w.bar(hotel,M.trim,m-2.05,m+2.05,y,y+.55,-D,.03,"e");w.bar(hotel,M.trim,m-2.15,m+2.15,y+.55,y+.72,-D,.16);w.pane(hotel,M.key,m-2,m+2,y+.16,y+.46,.055,[[0,0],[4.5,0],[4.5,1],[0,1]]);
      balustrade(w,hotel,m-1.42,m+1.42,y+.72,.72,-.16);}
    const back={a:m-1.45,b:m+1.45},fl=[8.95,...LV.map(y=>y+.72)],ce=[...LV,31.4];
    for(let i=0;i<5;i++){const o={...back,y0:i?fl[i]+.08:fl[i]+.1,y1:i?ce[i]-.25:12.6},v=wall(w.at(0,0,-D).filter((_,j)=>j!==1),w.at(w.L,0,-D).filter((_,j)=>j!==1));v.holed(hotel,M.trim,m-2.05,m+2.05,fl[i]-.02,ce[i],[o]);glaze(v,hotel,o,{d:.12,f:.07,v:i?[.33,.67]:[.27,.5,.73],h:i?[]:[.3,.75]});
      for(const s of [-1,1]){inst(hotel,column,M.trim,w.at(m+s*1.74,fl[i],-.2),w.turn,[1.05,ce[i]-fl[i],1.05]);w.bar(hotel,M.trim,m+s*1.74-.3,m+s*1.74+.3,fl[i],fl[i]+.8,-.45,.08,"u");}}
    balustrade(w,hotel,m-1.42,m+1.42,8.6,.95,.12);w.bar(hotel,M.trim,m-2.2,m+2.2,8.52,8.62,0,.5);
    // the arched window at the top, with its fan of stones
    jambs(w,hotel,M.trim,ar,.3);w.pane(hotel,M.glass,ar.a,ar.b,ar.y0,32.95,-.3);lunette(w,hotel,M.glass,m,32.95,1.4,-.3);w.bar(hotel,M.bronze,m-1.4,m+1.4,33.55,33.63,-.3,-.24,"e");fan(w,m,32.95,1.42,2.05,.13,17);balustrade(w,hotel,m-1.4,m+1.4,32.5,.45,.2);
    for(const s of [-1,1])for(const e of [3.25,5.45,7.65]){w.bar(hotel,M.trim,m+s*e-.27,m+s*e+.27,32.5,33,0,.42,"u");inst(hotel,column,M.trim,w.at(m+s*e,33,.2),w.turn,[1,2.6,1]);}
    for(const s of [-1,1])for(const e of [4.35,6.55])balustrade(w,hotel,m+s*e-.82,m+s*e+.82,32.5,.5,.24,.25);
    w.bar(hotel,M.trim,0,w.L,35.6,35.92,0,.44,"e");for(const s of [-1,1])w.bar(hotel,M.trim,m+s*2.5-.32,m+s*2.5+.32,32.7,35.3,0,.12,"");
    brackets(w,Array.from({length:9},(_,i)=>.35+i*(w.L-.7)/8));
  }
  // ---- the wings on Middle Road
  for(const n of ["northE","northW"]){
    const w=W[n],m=w.of(n==="northE"?32.5:-33.1),H=openings(n),mid=ROW.map(y=>({a:m-1.15,b:m+1.15,y0:y-.1,y1:y+2.85})),top=[-5.5,0,5.5].flatMap(e=>[-1,1].map(s=>({a:m+e+s*.95-.54,b:m+e+s*.95+.54,y0:33.1,y1:35.2}))),big=firstHoles(n);
    w.holed(hotel,M.wall,0,w.L,8.55,37.7,[...H,...mid,...top,...big]);for(const o of [...H,...top])glaze(w,hotel,o,{f:.055});for(const o of mid){glaze(w,hotel,o,{f:.08,v:[.3,.7],h:[.36]});w.bar(hotel,M.trim,o.a-.2,o.b+.2,o.y0-.16,o.y0,0,.2);for(const [p,q] of [[o.a-.2,o.a],[o.b,o.b+.2]])w.bar(hotel,M.trim,p,q,o.y0,o.y1,0,.08,"tu");w.bar(hotel,M.trim,o.a-.3,o.b+.3,o.y1,o.y1+.24,0,.16);}
    for(const o of big)bigWindow(n,o);for(const y of ROW)for(const c of LIST[n].d){const t=w.of(c);casing(w,hotel,t+DD[0],t+DD[3],y,y+2.03);w.bar(hotel,M.trim,t+DD[1],t+DD[2],y,y+2.03,0,.05,"tu");}
    for(const e of [-5.5,0,5.5]){for(const j of [-1.9,0,1.9]){w.bar(hotel,M.trim,m+e+j-.27,m+e+j+.27,32.5,33,0,.42,"u");inst(hotel,column,M.trim,w.at(m+e+j,33,.2),w.turn,[1,2.6,1]);}for(const s of [-1,1])balustrade(w,hotel,m+e+s*.95-.66,m+e+s*.95+.66,32.5,.5,.24,.25);}
    w.bar(hotel,M.trim,0,w.L,35.6,35.92,0,.44,"e");brackets(w,Array.from({length:9},(_,i)=>.35+i*(w.L-.7)/8));
  }
  // wedge stones round an arch
  function fan(w,c,s,r0,r1,d,n,g=hotel,from=0,to=PI){for(let i=0;i<n;i++){const e=to-(to-from)*(i+.04)/n,f=to-(to-from)*(i+.96)/n,p=(r,a,q)=>w.at(c+r*Math.cos(a),s+r*Math.sin(a),q);const long=r1+(i%2?0:.14);
    face(g,M.trim,[p(r0,e,d),p(r0,f,d),p(long,f,d),p(long,e,d)]);face(g,M.trim,[p(r0,e,0),p(r0,e,d),p(long,e,d),p(long,e,0)]);face(g,M.trim,[p(r0,f,d),p(r0,f,0),p(long,f,0),p(long,f,d)]);face(g,M.trim,[p(long,e,d),p(long,f,d),p(long,f,0),p(long,e,0)]);face(g,M.trim,[p(r0,f,0),p(r0,f,d),p(r0,e,d),p(r0,e,0)].reverse());}}

  // ---- the scalloped edge of the awning: only the light stripes hang down
  function valance(E,q,YF,YB){
    const at=u=>{let i=0;while(i<q.length-2&&q[i+1]<u)i++;const f=(u-q[i])/(q[i+1]-q[i]);return [E[i][0]+(E[i+1][0]-E[i][0])*f,E[i][1]+(E[i+1][1]-E[i][1])*f];};
    const end=q[q.length-1],y=YB+.17,quad=(u0,u1,a0,a1)=>{const A=at(u0),B=at(u1);face(court,M.awning,[[A[0],a0,A[1]],[B[0],a1,B[1]],[B[0],YF,B[1]],[A[0],YF,A[1]]],[[u0,.02],[u1,.02],[u1,1],[u0,1]]);const o=.014;face(court,M.navy,[[A[0],a0-.028,A[1]+o],[B[0],a1-.028,B[1]+o],[B[0],a1,B[1]+o],[A[0],a0,A[1]+o]]);};
    for(let n=0;n<end;n++){quad(n,Math.min(end,n+.28),y+.06,y+.06);for(let i=0;i<6;i++){const u=n+.28+.12*i,v=u+.12;if(v>end)break;const Y=u=>y-.17*Math.sqrt(Math.max(0,1-((u-n-.64)/.36)**2));quad(u,v,Y(u),Y(v));}}
  }

  // ---- the tower of 1994
  const normal=(w,g,o)=>{glaze(w,g,o,o.small?{d:.25,f:.05}:{d:.3,f:.05,v:[.25,.75],h:o.tall?[.4,.65]:[]});if(o.small)return;w.bar(g,M.trim,o.a-.22,o.b+.22,o.y0-.3,o.y0,0,.16);w.bar(g,M.trim,o.a-.22,o.b+.22,o.y1,o.y1+.28,0,.16);for(const [p,q] of [[o.a-.14,o.a],[o.b,o.b+.14]])w.bar(g,M.trim,p,q,o.y0,o.y1,0,.06,"tu");};
  const stoneWall=(w,g,y0,y1,h)=>{w.holed(g,M.white,0,w.L,y0,y1,h);for(const o of h)normal(w,g,o);w.bar(g,M.trim,0,w.L,106.2,106.45,0,.2,"e");};
  function northWall(w,h){
    const spine=h.find(o=>o.spine);w.holed(tower,M.white,0,w.L,14.2,107.1,h);
    for(const o of h){
      if(o.spine){jambs(w,tower,M.trim,o,.35);w.pane(tower,M.tglass,o.a,o.b,o.y0,o.y1,-.35);grid(w,tower,o.a,o.b,o.y0,o.y1,-.35);}
      else if(o.big)glaze(w,tower,o,{d:.4,f:.09,v:[.2,.44,.56,.8],h:[]});
      else if(o.low){glaze(w,tower,o,{d:.35,f:.07,v:[.25,.75]});w.bar(tower,M.trim,o.a-.15,o.b+.15,o.y0-.22,o.y0,0,.16);}
      else if(o.door)glaze(w,tower,o,{d:.6,f:.09,v:[.5],h:[.7]});
      else if(o.loggia){jambs(w,tower,M.trim,o,1.5);w.pane(tower,M.glass,o.a,o.b,o.y0,o.y1,-1.5);for(const t of [.2,.5,.8])w.bar(tower,M.bronze,o.a+(o.b-o.a)*t-.05,o.a+(o.b-o.a)*t+.05,o.y0,o.y1,-1.5,-1.42,"tu");balustrade(w,tower,o.a,o.b,o.y0,.95,-.2);for(const t of [.33,.67])inst(tower,column,M.trim,w.at(o.a+(o.b-o.a)*t,o.y0,-.22),w.turn,[1.3,o.y1-o.y0,1.3]);w.bar(tower,M.trim,o.a-.2,o.b+.2,o.y1,o.y1+.4,0,.22);}
      else normal(w,tower,o);
    }
    for(const s of [1,-1])for(const x of [5,-5.35])if(s>0)for(let i=0;i<6;i++)w.pane(tower,M.dark,w.of(x)-.18,w.of(x)+.18,15.6+4.18*i,17.9+4.18*i,.05);
    w.bar(tower,M.trim,0,w.L,38.1,38.6,0,.35,"e");w.bar(tower,M.trim,0,w.L,45.1,45.5,0,.3,"e");
  }
  // two level lines on every floor, uprights in pairs
  function grid(w,g,a,b,y0,y1,d,ups){const m=M.steel,c=(a+b)/2;for(const x of ups??[-4.7,-3.5,-1.1,-.35,.35,1.1,3.5,4.7].map(q=>c+q))w.bar(g,m,x-.035,x+.035,y0,y1,d,d+.09,"tu");for(let y=97.02;y>y0;y-=3.3){if(y<y1)w.bar(g,m,a,b,y-.035,y+.035,d,d+.07,"e");if(y-.72>y0)w.bar(g,m,a,b,y-.755,y-.685,d,d+.07,"e");}for(let y=100.32;y<y1;y+=3.3){w.bar(g,m,a,b,y-.035,y+.035,d,d+.07,"e");w.bar(g,m,a,b,y-.755,y-.685,d,d+.07,"e");}}
  const spine=w=>{grid(w,tower,0,w.L,47.95,99.35,0);w.bar(tower,M.steel,w.L/2-.2,w.L/2+.2,47.95,99.35,-.02,.14,"tu");for(let y=48.4;y<99;y+=.55)w.bar(tower,M.dark,w.L/2-.15,w.L/2+.15,y,y+.05,.14,.17,"e");};
  const cornerBox=(f,e,s)=>{const u=s>0?[.55,1.3,2.1,4.3]:[.08,2.28,3.08,3.83];grid(f,tower,0,f.L,45.15,109.7,0,u);grid(e,tower,0,e.L,45.15,109.7,0,[.06,e.L/2,e.L-.06]);};

  const api={inst,merge,box,cyl,lathe,column,baluster,keystone,flute,louvre,fret,blind,jambs,glaze,casing,balustrade,round,fan,sets,glow,EXTRA};
  return {glow,wash,valance,stoneWall,northWall,spine,cornerBox,
    finish(more){
      window.PeninsulaCourt({...k,...more,...api});
      // after dark: lamps under the cornice, on the roof of the awning, in the loggias and round the porch, as pools of warm light on the stone
      {const fade=up=>hk.canvas(4,128,(c,w,h)=>{const g=c.createLinearGradient(0,up?h:0,0,up?0:h);g.addColorStop(0,"#ffc67c");g.addColorStop(.35,"#a87a42");g.addColorStop(1,"#000000");c.fillStyle=g;c.fillRect(0,0,w,h);}),add=(name,map,power,quads)=>{const p=[],u=[];for(const [w,a,b,y0,y1,d] of quads){const q=[w.at(a,y0,d),w.at(b,y0,d),w.at(b,y1,d),w.at(a,y1,d)],v=[[0,0],[1,0],[1,1],[0,1]];for(const i of [0,1,2,0,2,3]){p.push(...q[i]);u.push(...v[i]);}}
          const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(u,2));const o=new T.Mesh(g,new T.MeshBasicMaterial({map,color:new T.Color(power,power,power),blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false}));o.name="peninsula_"+name;o.visible=false;o.renderOrder=4;hotel.add(o);wash.push(o);};
        const long=["south","courtE","courtW","east","west","pavE","pavW","northE","northW"].map(n=>W[n]);add("eaves",fade(false),.62,long.map(w=>[w,0,w.L,32.4,37.7,.46]));
        add("awningroof",fade(true),.5,["south","courtE","courtW"].map(n=>[W[n],0,W[n].L,14.95,29,.3]));const lod=[];for(const n of ["pavE","pavW"]){const w=W[n],m=w.of(n==="pavE"?32.8:-32.6);for(const y of [9,14.6,19.05,23.4,27.75])lod.push([w,m-2,m+2,y,y+3.8,.02]);for(const c of FIRST[n])lod.push([w,w.of(c)-1.9,w.of(c)-1.3,9.4,14,.14],[w,w.of(c)+1.3,w.of(c)+1.9,9.4,14,.14]);}add("loggias",fade(true),.6,lod);
        const dots=[];for(const w of [more.tw.s1,more.tw.s2])for(const y of more.TROW)for(const c of more.COL)for(const s of [-1,1]){const x=w.of(s*(c+1.72));if(x>0&&x<w.L)dots.push([w,x-.13,x+.13,y-.3,y+.05,.1]);}add("lamps",fade(true),1,dots);const B=k.verandahWalls;add("cafe",fade(false),.5,B.map(w=>[w,.1,w.L-.1,9.9,12,-.1]));add("porch",fade(false),.55,B.map(w=>[w,0,w.L,1.1,7.3,.12]));}
      for(const {g,geo,m,poses} of sets.values()){const o=new T.InstancedMesh(geo,m,poses.length);poses.forEach((p,i)=>o.setMatrixAt(i,p));o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();o.castShadow=o.receiveShadow=true;o.name=g.name+"_set";g.add(o);}
    },
    // every other material still darkens under porches and eaves, so that shade has one colour on all of them
    age(){const aged=window.HK_PROPS.weather({hk}),done=new Set(),say=(ms,kind,o)=>{for(const m of ms)if(m&&!done.has(m)){done.add(m);aged(m,kind,o);}};
      say([M.wall,M.trim],"stone",{runs:.16,foot:.06,broad:.07,grain:.2});say([M.low],"stone",{runs:.2,foot:.2,broad:.08,grain:.2});say([M.white],"stone",{runs:.1,broad:.05,grain:.25});say([M.lion,M.mane,M.plinth],"stone",{runs:0,broad:.08,grain:.3,top:.08});say([M.cap],"stone",{runs:.25,top:.35,broad:.1});
      root.traverse(o=>{if(o.isMesh)for(const m of [].concat(o.material))if(m.isMeshStandardMaterial&&!m.transparent&&m.emissiveIntensity*(m.emissive.r+m.emissive.g)<.02&&!/grove|garden/.test(o.name)&&!done.has(m)){say([m],m.metalness>.05||/dark|black|bronze/.test(o.name)?"paint":"stone",{runs:0,foot:0,broad:0,patch:0,grain:0,top:0});}});
      aged.finish(root);}
  };
};
