// Raised footways between the landmarks: one opaque mesh and one of glass for a whole area.
//
// What every bridge shares is at the top: a line cut into stations, sections swept along it, ribs, posts,
// steps. What only one bridge has is in KINDS, one entry for each design, written from dated photographs of
// that bridge (docs/walkways.md). A new bridge gets its own entry; it borrows parts, not another's look.
// The data (<id>-walkways.js, made by tools/walkways.mjs) gives lines, levels and columns in metres.
window.buildWalkways=function(id,{box,fade=70}={}){
  const T=window.THREE,D=window.HK_WALKWAYS[id],root=new T.Group();
  const PAINT=0,FLOOR=1,BARS=2,LEAF=3,METAL=4,GLASS=5,LAMP=6;
  const sheet=()=>({pos:[],col:[],way:[],index:[],round:[]}),solid=sheet(),glass=sheet();
  const tone=new Map(),rgb=c=>{if(!tone.has(c))tone.set(c,new T.Color(c).toArray());return tone.get(c);};
  // way: metres along, metres across or up, kind, and a number the kind reads (pattern, size of a pane; for
  // concrete 1 faces the sky and 2 is the underside of something).
  function quad(s,kind,colour,pts,uv,mark=0){
    const first=s.pos.length/3,c=rgb(colour);
    pts.forEach((p,i)=>{s.pos.push(...p);s.col.push(...c);s.way.push(uv?uv[i][0]:p[0]+p[2],uv?uv[i][1]:p[1],kind,mark);});
    s.index.push(first,first+1,first+2,first,first+2,first+3);
  }

  // ---- Shared: stations along a line, with the direction across it at each. ----
  function stations(line,step=2.5){
    const out=[];let s=0;
    line.forEach((p,i)=>{if(!i){out.push({x:p[0],y:p[1],z:p[2],s:0});return;}const q=line[i-1],d=Math.hypot(p[0]-q[0],p[2]-q[2]),n=Math.max(1,Math.ceil(d/step));for(let k=1;k<=n;k++){const t=k/n;out.push({x:q[0]+(p[0]-q[0])*t,y:q[1]+(p[1]-q[1])*t,z:q[2]+(p[2]-q[2])*t,s:s+d*t});}s+=d;});
    out.forEach((o,i)=>{const a=out[Math.max(0,i-1)],b=out[Math.min(out.length-1,i+1)],one=(p,q)=>{const x=q.x-p.x,z=q.z-p.z,l=Math.hypot(x,z)||1;return [x/l,z/l];},u=i?one(a,o):one(o,b),v=i<out.length-1?one(o,b):u;
      let x=u[0]+v[0],z=u[1]+v[1];const l=Math.hypot(x,z)||1;x/=l;z/=l;const bend=Math.max(.6,x*u[0]+z*u[1]);o.tx=x;o.tz=z;o.nx=-z/bend;o.nz=x/bend;});
    return out;
  }
  const at=(o,u,v)=>[o.x+o.nx*u,o.y+v,o.z+o.nz*u];
  function between(st,s){let i=1;while(i<st.length-1&&st[i].s<s)i++;const a=st[i-1],b=st[i],t=Math.max(0,Math.min(1,(s-a.s)/(b.s-a.s||1))),o={s};for(const k of ["x","y","z"])o[k]=a[k]+(b[k]-a[k])*t;const l=Math.hypot(b.x-a.x,b.z-a.z)||1;o.tx=(b.x-a.x)/l;o.tz=(b.z-a.z)/l;o.nx=-o.tz;o.nz=o.tx;return o;}
  // A closed section [[across, up], ...], clockwise seen along the line, drawn along it and closed at both ends.
  function sweep(st,kind,colour,section,{s=solid,mark=0,open=false,ends=true,belly}={}){
    let run=0;const n=section.length,turn=Math.sign(section.reduce((a,p,i)=>{const q=section[(i+1)%n];return a+p[0]*q[1]-q[0]*p[1];},0))||1,given=mark;
    for(let j=0;j<(open?n-1:n);j++){
      const p=section[j],q=section[(j+1)%n],l=Math.hypot(q[0]-p[0],q[1]-p[1]),flat=kind===FLOOR,up=-turn*(q[0]-p[0])/(l||1),mark=(kind===PAINT||kind===METAL)&&!open?(up>.7?1:up<-.7?2:0):given;
      for(let i=1;i<st.length;i++){const a=st[i-1],b=st[i];quad(s,kind,mark===2&&belly||colour,[at(a,...p),at(b,...p),at(b,...q),at(a,...q)],[[a.s,flat?p[0]:run],[b.s,flat?p[0]:run],[b.s,flat?q[0]:run+l],[a.s,flat?q[0]:run+l]],mark);}
      run+=l;
    }
    if(!open&&ends)for(const o of [st[0],st.at(-1)]){const ring=section.map(p=>new T.Vector2(...p));for(const [a,b,c] of T.ShapeUtils.triangulateShape(ring,[]))quad(s,kind,colour,[a,b,c,c].map(k=>at(o,...section[k])));}
  }
  const rect=(u0,u1,v0,v1)=>[[u0,v0],[u0,v1],[u1,v1],[u1,v0]];
  // A bar from one point to another with a rectangular section: `w` along the bridge, `d` upwards, or two depths.
  function rib(o,p,q,w,d0,d1=d0,colour,kind=PAINT){
    const P=(a,k,v)=>{const r=at(o,a[0],a[1]+v);r[0]+=o.tx*k*w/2;r[2]+=o.tz*k*w/2;return r;};
    for(const k of [-1,1])quad(solid,kind,colour,[P(p,k,0),P(q,k,0),P(q,k,-d1),P(p,k,-d0)]);
    quad(solid,kind,colour,[P(p,-1,0),P(p,1,0),P(q,1,0),P(q,-1,0)]);quad(solid,kind,colour,[P(p,-1,-d0),P(p,1,-d0),P(q,1,-d1),P(q,-1,-d1)],null,2);
  }
  function post(o,u,v0,v1,r,colour,{n=6,kind=METAL,top=r,lean=0}={}){
    const c=at(o,u,0),d=[o.nx*lean,o.nz*lean];
    for(let i=0;i<n;i++){const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n,P=(t,v,w,k)=>[c[0]+Math.cos(t)*w+d[0]*k,o.y+v,c[2]+Math.sin(t)*w+d[1]*k];
      const first=solid.pos.length/3;quad(solid,kind,colour,[P(a,v0,r,0),P(b,v0,r,0),P(b,v1,top,1),P(a,v1,top,1)]);if(n>6)[a,b,b,a].forEach((t,k)=>solid.round.push([first+k,Math.cos(t),0,Math.sin(t)]));}
    if(top>.03){const P=(t)=>[c[0]+Math.cos(t)*top+d[0],o.y+v1,c[2]+Math.sin(t)*top+d[1]];for(let i=1;i<n-1;i+=2)quad(solid,kind,colour,[P(0),P(i*2*Math.PI/n),P((i+1)*2*Math.PI/n),P(Math.min(n,i+2)*2*Math.PI/n)]);}
  }
  const along=(st,step,from=step/2)=>{const out=[],a=st[0].s,run=st.at(-1).s-a;if(run<from*2)return [between(st,a+run/2)];const n=Math.max(1,Math.round((run-from*2)/step));for(let i=0;i<=n;i++)out.push(between(st,a+from+(run-from*2)*i/n));return out;};
  const pipe=(st,u,v,w,colour)=>sweep(st,METAL,colour,rect(u-w/2,u+w/2,v-w/2,v+w/2));
  // Openings in a railing where another way joins: metres along, and side.
  const runs=(st,gaps,side)=>{const end=st.at(-1).s;let list=[[0,end]];for(const [a,b,k] of gaps??[])if(k===side)list=list.flatMap(([p,q])=>b<=p||a>=q?[[p,q]]:[[p,a],[b,q]]).filter(([p,q])=>q-p>.4);
    return list.map(([p,q])=>[between(st,p),...st.filter(o=>o.s>p+.05&&o.s<q-.05),between(st,q)]);};
  // The raised edge of a deck, open where the railing is.
  const curbs=(st,gaps,u0,u1,v,colour,kind=PAINT)=>{for(const k of [-1,1])for(const run of runs(st,gaps,k))sweep(run,kind,colour,rect(...(k<0?[-u1,-u0]:[u0,u1]),-.03,v));};
  // Sprays of leaves set at random over a low mound along the line; the shader cuts six leaves out of each.
  // `plant` is two greens and how far they hang.
  let seed=7;const random=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
  function shrub(st,u,v,w,h,{a="#8a9a3e",b="#3f5a2a",hang=0,dense=36,size=.46}={}){
    const s0=st[0].s,s1=st.at(-1).s,n=Math.round((s1-s0)*dense);
    sweep(st,LEAF,b,[[u-w*.55,v-.02],[u-w*.25,v+h*.25],[u+w*.25,v+h*.25],[u+w*.55,v-.02]],{open:true});
    for(let i=0;i<n;i++){
      const o=between(st,s0+(s1-s0)*random()),t=random()*Math.PI,swell=.75+.35*Math.sin(o.s*1.7)+.2*Math.sin(o.s*4.1),out=Math.cos(t)*w*(1+.25*random()),up=Math.sin(t)*h*swell-(Math.abs(Math.cos(t))>.75?hang*random():0),c=at(o,u+out,v+up+.03);
      const q=random()*6.28,tilt=(random()-.3)*1.3,l=size*(.7+.7*random()),x=[Math.cos(q)*l,Math.sin(tilt)*l,Math.sin(q)*l],y=[-Math.sin(q)*l*.36,(random()-.5)*.5*l,Math.cos(q)*l*.36];
      quad(solid,LEAF,random()<.55?a:b,[[-1,-1],[1,-1],[1,1],[-1,1]].map(([m,k])=>c.map((e,d)=>e+x[d]*m*.5+y[d]*k)),[[0,0],[3,0],[3,2],[0,2]],1+Math.floor(random()*50));
    }
  }
  // A clipped ball of a shrub.
  function ball(o,u,v,r,a,b){
    const c=at(o,u,v+r*.9);for(let i=0;i<150;i++){const q=random()*6.283,y=random()*2-1,w=Math.sqrt(1-y*y),n=[Math.cos(q)*w,y,Math.sin(q)*w],e=[-Math.sin(q),0,Math.cos(q)],f=[n[1]*e[2],n[2]*e[0]-n[0]*e[2],-n[1]*e[0]],l=r*.42,d=r*(.86+.16*random());
      quad(solid,LEAF,random()<.5?a:b,[[-1,-1],[1,-1],[1,1],[-1,1]].map(([m,k])=>c.map((g,j)=>g+n[j]*d+e[j]*m*l+f[j]*k*l*.7)),[[0,0],[3,0],[3,2],[0,2]],1+Math.floor(random()*50));}
  }
  // Glass doors with a small canopy, where a bridge enters a building; `end` is 0 or 1.
  function door(st,end,w,back=0){
    const L=st.at(-1).s,o=between(st,end?L-back:back),k=end?-1:1,q={...o,x:o.x+o.tx*k*.16,z:o.z+o.tz*k*.16},P=(u,v)=>at(q,u,v);
    quad(solid,METAL,"#28333a",[P(-w,0),P(w,0),P(w,2.6),P(-w,2.6)]);
    for(let i=0;i<=4;i++)post(q,-w+i*w/2,0,2.6,.045,"#9a9d9c",{n:4});rib(q,[-w-.2,2.75],[w+.2,2.75],.5,.16,.16,"#9a9d9c",METAL);
  }
  // Small lamps set into a soffit, `u` across and `v` up.
  function lamps(st,step,us,v,long=1.1,wide=.16){for(const o of along(st,step))for(const u of us)quad(solid,LAMP,"#fff1d2",[[-long/2,-wide/2],[long/2,-wide/2],[long/2,wide/2],[-long/2,wide/2]].map(([d,e])=>{const p=at(o,u+e,v);p[0]+=o.tx*d;p[2]+=o.tz*d;return p;}));}
  function bench(st,u,v,w,h,colour,plant){ // a trough of plants
    sweep(st,PAINT,colour,rect(u-w/2,u+w/2,v,v+h));
    shrub(st,u,v+h,w*.75,.3,plant);
  }

  // ---- Railings ----
  // Bronze bars between posts with a ball on top, on the Connaught Road walkway.
  function bars(st,u,colour="#5d5248"){
    sweep(st,BARS,colour,[[u,.12],[u,1.02]],{open:true});pipe(st,u,1.08,.07,colour);pipe(st,u,.12,.05,colour);
    for(const o of along(st,2,.06)){post(o,u,0,1.2,.05,colour,{n:4});post(o,u,1.2,1.27,.03,colour,{n:4,top:.065});post(o,u,1.27,1.34,.065,colour,{n:4,top:.02});}
  }
  // Glass held by raked blades outside, a steel rail on top.
  function blades(st,u,{glassColour="#b9cfc9",metal="#a9adab",step=1.5,lean=.18}={}){
    const k=Math.sign(u);sweep(st,GLASS,glassColour,[[u,.1],[u+k*lean*.7,1.02]],{s:glass,open:true,mark:step});pipe(st,u+k*lean*.75,1.1,.07,metal);
    for(const o of along(st,step,.05))post(o,u,-.3,1.08,.05,metal,{n:4,lean:k*lean});
  }

  // A light bridge under a low vault of ribbed sheets, one post each side at every rib; colours are the bridge's own.
  function vault(b,st,{post:steel,bars:bar,rail,roof,belly="#e6e3d8",deck,pots}){
    const h=b.half,H=2.75,rise=.62,e=h+.35,N=8,arc=k=>{const a=-1+2*k/N;return [a*e,H+rise*(1-a*a)];},up=[],down=[];for(let k=0;k<=N;k++){const [u,v]=arc(k);up.push([u,v+.05]);down.unshift([u,v]);}
    sweep(st,FLOOR,"#8a8986",[[-h,0],[h,0]],{open:true,mark:0});sweep(st,PAINT,deck,[[-h-.12,-.02],[h+.12,-.02],[h+.12,-.32],[h*.55,-.75],[-h*.55,-.75],[-h-.12,-.32]]);curbs(st,b.gaps,h-.02,h+.12,.14,deck);
    sweep(st,PAINT,roof,[...up,...down],{belly});for(const k of [-1,1])pipe(st,k*(h+.02),H+.06,.13,steel);pipe(st,0,H+rise-.1,.08,"#77736b");
    for(const o of along(st,2.6,.5)){for(let k=1;k<=N;k++){const p=arc(k-1),q=arc(k);rib(o,p,q,.07,.07,.07,"#cfcabd");}for(const k of [-1,1])if(!(b.gaps??[]).some(([p,q,side])=>side===k&&o.s>p-.6&&o.s<q+.6))post(o,k*(h+.02),0,H+.04,.06,steel,{n:6});}
    lamps(st,5.2,[.22],H+rise-.16,1.2,.09);
    for(const [s,u] of b.columns){const o=between(st,s);post(o,u,-o.y,-.7,.42,"#b3b0a7",{n:16,kind:PAINT});}
    for(const k of [-1,1])for(const run of runs(st,b.gaps,k)){sweep(run,BARS,bar,[[k*(h-.08),.14],[k*(h-.08),1.02]],{open:true});sweep(run,METAL,rail,rect(k*(h-.08)-.07,k*(h-.08)+.07,1.02,1.12));pipe(run,k*(h-.08),.16,.05,bar);
      // Troughs close against the bars, with something growing in only some of them.
      if(pots){sweep(run,PAINT,"#8f8b80",rect(...(k<0?[-h+.12,-h+.4]:[h-.4,h-.12]),.05,.36));for(const o of along(run,4.6,1.7)){const p=between(st,Math.max(run[0].s,o.s-.5)),q=between(st,Math.min(run.at(-1).s,o.s+.5));shrub([p,o,q],k*(h-.26),.36,.16,.2,{a:"#69764a",b:"#46543a",size:.26,dense:22});}}}
  }

  // A bridge of the plain sort that the 1980s and later built in Wan Chai North: floor slab, flat roof or none, posts along both edges.
  // Each design below says its own colours, railing, posts, body and piers.
  function level(b,st,{deck,under=deck,deep=.7,body="slab",floor="#8a8986",tiles=0,roof,post:pole,side,pier}){
    const h=b.half,H=roof?.high??2.9,roofed=roof&&b.roof!==false,first=solid.pos.length;
    sweep(st,FLOOR,floor,[[-h,0],[h,0]],{open:true,mark:tiles});
    sweep(st,PAINT,deck,body==="hex"?[[-h-.18,-.02],[h+.18,-.02],[h+.18,-.35],[h*.5,-deep],[-h*.5,-deep],[-h-.18,-.35]]:body==="box"?[[-h-.18,-.02],[h+.18,-.02],[h+.18,-.38],[h*.62,-.46],[h*.5,-deep],[-h*.5,-deep],[-h*.62,-.46],[-h-.18,-.38]]:[[-h-.18,-.02],[h+.18,-.02],[h+.18,-deep],[-h-.18,-deep]],{belly:under});
    curbs(st,b.gaps,h-.04,h+.18,.12,deck);
    if(roofed){const e=h+(roof.out??.35),t=roof.thick??.25,lip=roof.lip??0;
      sweep(st,PAINT,roof.colour,lip?[[-e,H+t],[-e+.12,H+t],[-e+.12,H+t-lip],[e-.12,H+t-lip],[e-.12,H+t],[e,H+t],[e,H],[-e,H]]:roof.round?[[-e,H+t*.5],[-e+.25,H+t],[e-.25,H+t],[e,H+t*.5],[e-.18,H],[-e+.18,H]]:roof.pitch?[[-e,H+.08],[0,H+roof.pitch],[e,H+.08],[e,H],[0,H+roof.pitch-.1],[-e,H]]:rect(-e,e,H,H+t),{belly:roof.under??roof.colour});if(roof.top)sweep(st,PAINT,roof.top,[[-e+.12,H+t+.012],[e-.12,H+t+.012]],{open:true,mark:1});
      if(roof.slats)for(const o of along(st,roof.slats))rib(o,[-h,H-.02],[h,H-.02],.09,.16,.16,roof.slat??"#6d7274",METAL);
      lamps(st,5,[0],H-.03,1.2,.12);}
    if(pole&&roofed)for(const k of [-1,1]){sweep(st,METAL,pole.colour,rect(k*(h+.05)-.07,k*(h+.05)+.07,H-.18,H));for(const o of along(st,pole.every,.3))if(!(b.gaps??[]).some(([p,q,w])=>w===k&&o.s>p-.4&&o.s<q+.4))post(o,k*(h+.05),0,H-.1,pole.r??.08,pole.colour,{n:pole.n??4});}
    // A frame of slanting members along both sides, over the whole height under the roof or only below the deck.
    if(pole?.brace)for(const k of [-1,1]){const list=along(st,pole.brace,.3);list.slice(1).forEach((o,i)=>{const a=list[i],m=between(st,(a.s+o.s)/2);for(const [p,q] of [[a,m],[m,o]]){const up=p===a,A=at(p,k*(h+.06),up?0:H-.15),B=at(q,k*(h+.06),up?H-.15:0),c=pole.braceColour??pole.colour;for(const [dx,dy] of [[.06,0],[0,.06]])quad(solid,METAL,c,[[A[0]-p.tx*dx,A[1]-dy,A[2]-p.tz*dx],[A[0]+p.tx*dx,A[1]+dy,A[2]+p.tz*dx],[B[0]+p.tx*dx,B[1]+dy,B[2]+p.tz*dx],[B[0]-p.tx*dx,B[1]-dy,B[2]-p.tz*dx]]);}});}
    for(const k of [-1,1])for(const run of runs(st,b.gaps,k)){const u=k*(h+.02);
      if(side.wall)sweep(run,PAINT,side.wall,rect(u-.07,u+.07,-.02,side.high??1.1));
      if(side.glass){sweep(run,GLASS,side.glass,[[u,side.wall?side.high??1.1:.1],[u,side.to??1.08]],{s:glass,open:true,mark:1.5});if(side.stiles)for(const o of along(run,side.stiles,.08))post(o,u,-.1,(side.to??1.08)+.02,.045,side.stile??"#8d9192",{n:4});}
      if(side.bars)sweep(run,BARS,side.bars,[[u,side.wall?side.high??1.1:.1],[u,1.04]],{open:true});
      if(side.hand){const w=side.broad??.06;sweep(run,METAL,side.hand,rect(u-w,u+w,1.06,1.16));}
      if(side.net&&roofed)sweep(run,BARS,side.net,[[u,1.14],[u,H-.1]],{open:true,mark:side.mesh??.12});
      // Troughs of plants hung outside the railing, their white faces flush with the edge of the deck.
      if(side.trough){const c=k*(h+.3);sweep(run,PAINT,side.trough,rect(c-.24,c+.24,-.34,.34));shrub(run,c,.33,.26,.34,side.plant);}
    }
    for(const [s,u] of b.columns){const o=between(st,s),r=pier.r??.5;post(o,u,-o.y,-deep,r,pier.colour,{n:pier.n??18,kind:PAINT});if(pier.cap)post(o,u,-deep-.7,-deep+.02,r,pier.colour,{n:pier.n??18,kind:PAINT,top:r*1.5});if(pier.band)post(o,u,-o.y+.1,-o.y+1.3,r+.02,pier.band,{n:18,kind:PAINT});}
    for(let i=first+1;i<solid.pos.length;i+=3)solid.pos[i]=Math.max(0,solid.pos[i]);   // the foot of a ramp ends on the street
  }

  // ---- One entry for each bridge design ----
  const KINDS={
    // Connaught Road Central: a concrete roof carried by a pair of beams over the middle, ribs reaching out to a thin
    // white edge, the same ribs under the deck, granite squares in three greys, bronze bars and planted troughs.
    connaught(b,st){
      const h=b.half,H=3.55,deck="#a9a59b",roof=b.roof??"#a3a394",under="#a19c92";
      sweep(st,FLOOR,"#5b5a5a",[[-h,0],[h,0]],{open:true,mark:1});
      sweep(st,PAINT,deck,[[-h-.25,-.02],[h+.25,-.02],[h+.25,-.42],[1.5,-.55],[1.35,-1.15],[-1.35,-1.15],[-1.5,-.55],[-h-.25,-.42]]);curbs(st,b.gaps,h+.1,h+.25,.12,deck);
      sweep(st,PAINT,roof,[[-h-.45,H+.42],[-h-.3,H+.42],[-h-.3,H+.2],[0,H+.3],[h+.3,H+.2],[h+.3,H+.42],[h+.45,H+.42],[h+.45,H+.02],[1.3,H-.02],[-1.3,H-.02],[-h-.45,H+.02]],{belly:"#a3a094"});
      for(const k of [-1,1]){sweep(st,METAL,"#8f8b84",[[k*1.25,H],[k*1.05,H-.62],[k*.35,H-.62],[k*.2,H]]);for(const o of along(st,1.5)){rib(o,[k*1.2,H],[k*(h+.35),H+.04],.14,.55,.1,under);rib(o,[k*1.45,-.5],[k*(h+.15),-.4],.18,.55,.1,deck);}}
      lamps(st,4.5,[-.7,.7],H-.632);
      for(const [s,u] of b.columns){const o=between(st,s);post(o,u,-o.y,-1.1,.62,"#a7a49c",{n:18,kind:PAINT});post(o,u,0,H-.55,.34,"#c9c7bf",{n:18,kind:PAINT});}
      for(const k of [-1,1])for(const run of runs(st,b.gaps,k)){bars(run,k*(h-.1));if(b.plants)for(const o of along(run,b.plants,1.6)){const p=between(st,Math.max(0,o.s-.8)),q=between(st,Math.min(st.at(-1).s,o.s+.8));bench([p,o,q],k*(h+.17),.42,.36,.36,"#a09a8e",{a:"#7f9440",hang:.55});}}
    },
    // The waterfront behind the Rumsey Street car park: a smooth pale shell of a roof with a flat metal tray of lamps along
    // the middle, plain round columns that run straight up into it, an oval hollow in the shell at each; troughs of
    // yellow-green leaves hung outside the bars.
    waterfront(b,st){
      const h=b.half,H=3.5,e=h+.55,under=[[0,-.02],[e*.36,.03],[e*.72,.18],[e,.4]],soffit=u=>{u=Math.abs(u);const i=Math.max(1,under.findIndex(p=>p[0]>=u)),[p,q]=[under[i-1],under[i]];return H+p[1]+(q[1]-p[1])*(u-p[0])/(q[0]-p[0]);};
      sweep(st,FLOOR,"#5b5a5a",[[-h,0],[h,0]],{open:true,mark:1});
      sweep(st,PAINT,"#b3aea4",[[-h-.2,-.02],[h+.2,-.02],[h+.2,-.4],[1.6,-1.05],[-1.6,-1.05],[-h-.2,-.4]]);curbs(st,b.gaps,h+.06,h+.2,.12,"#b3aea4");
      sweep(st,PAINT,"#e2ded3",[[-e,H+.62],[0,H+.74],[e,H+.62],...under.slice(1).reverse().map(([u,v])=>[u,H+v]),[0,H-.02],...under.slice(1).map(([u,v])=>[-u,H+v])]);
      sweep(st,METAL,"#b4b5b1",rect(-.52,.52,H-.11,H+.02));lamps(st,3,[0],H-.118,1.3,.2);
      for(const [s,u] of b.columns){const o=between(st,s);post(o,u,-o.y,-1,.6,"#b3aea4",{n:18,kind:PAINT});post(o,u,0,H,.42,"#d6d3ca",{n:18,kind:PAINT});
        for(const k of [-1,1])for(const [grow,drop,colour] of [[1,.012,"#76736b"],[.9,.022,"#c6c2b6"]])for(let i=0;i<16;i++){const P=(t,f)=>{const w=k*(1.42+Math.sin(t)*.72*f*grow),p=at(o,w,soffit(w)-drop),d=Math.cos(t)*1.35*f*grow;return [p[0]+o.tx*d,p[1],p[2]+o.tz*d];},a=i*Math.PI/8,c=(i+1)*Math.PI/8;quad(solid,PAINT,colour,[P(a,.02),P(a,1),P(c,1),P(c,.02)],null,2);}}
      for(const k of [-1,1])for(const run of runs(st,b.gaps,k)){bars(run,k*(h-.1));for(const o of along(run,b.plants??4.2,2.2)){const p=between(st,Math.max(0,o.s-1.4)),q=between(st,Math.min(st.at(-1).s,o.s+1.4));bench([p,o,q],k*(h+.17),.4,.4,.4,"#6b6055",{a:"#a9a63c",b:"#6d8234",size:.46});}}
    },
    // Exchange Square to World-Wide House: one sheet of green glass tilted over the whole width, dark ribs across it on a
    // line of posts, clear railings on raked blades, a smooth white belly on pairs of round columns.
    "world-wide"(b,st){
      const h=b.half,dark="#33393a",v=u=>3.35+.17*u;
      sweep(st,FLOOR,"#8a8986",[[-h,0],[h,0]],{open:true,mark:0});
      sweep(st,PAINT,"#c9c8c2",[[-h-.3,-.02],[h+.3,-.02],[h+.3,-.45],[h*.55,-1.2],[-h*.55,-1.2],[-h-.3,-.45]]);curbs(st,b.gaps,h+.1,h+.3,.16,"#c9c8c2");
      const u0=-h-.9,u1=h+.9;sweep(st,GLASS,"#7fb7a4",[[u0,v(u0)+.06],[u1,v(u1)+.06]],{s:glass,open:true,mark:1.3});
      for(const o of along(st,1.3,.2))rib(o,[u0+.1,v(u0)],[u1-.1,v(u1)],.09,.2,.2,dark,METAL);
      for(const u of [-h*.32,h*.5])pipe(st,u,v(u)-.34,.24,dark);
      for(const o of along(st,7.8,2))for(const u of [-h*.32,h*.5])post(o,u,0,v(u)-.3,.1,dark,{n:8});
      for(const [s] of b.columns){const o=between(st,s);for(const u of [-1.05,1.05])post(o,u,-o.y,-1.1,.62,"#bdbcb6",{n:18,kind:PAINT});}
      for(const k of [-1,1])for(const run of runs(st,b.gaps,k))blades(run,k*(h+.12));
    },
    // ifc to the piers: grey steel posts down the middle, a box beam on them, and two wings of glass rising to the
    // edges; pale granite in narrow strips, clear railings, planted beds outside them.
    "ifc-pier"(b,st){
      const h=b.half,steel="#9ea19f",H=3.3,rise=.62;
      sweep(st,FLOOR,"#98968f",[[-h,0],[h,0]],{open:true,mark:2});for(const k of [-1,1])sweep(st,METAL,"#4a4b4a",[[k*(h-.5),.012],[k*(h-.14),.012]],{open:true});
      sweep(st,PAINT,"#c4c2ba",[[-h-1,-.02],[h+1,-.02],[h+1,-.5],[2,-1.15],[-2,-1.15],[-h-1,-.5]]);curbs(st,b.gaps,h+.9,h+1,.5,"#c4c2ba");
      const roofed=b.roofTrim?[...st.filter(o=>o.s<st.at(-1).s-b.roofTrim-.2),between(st,st.at(-1).s-b.roofTrim)]:st;sweep(roofed,METAL,steel,rect(-.26,.26,H-.42,H));for(const k of [-1,1]){sweep(roofed,GLASS,"#a9cbbf",[[k*.3,H+.12],[k*(h+.25),H+.12+rise]],{s:glass,open:true,mark:2.2});for(const o of along(roofed,2.2,.3)){rib(o,[k*.24,H+.02],[k*(h+.05),H+rise],.14,.34,.12,steel,METAL);}for(const run of runs(st,b.gaps,k))shrub(run,k*(h+.5),.35,.42,.5,{a:"#5c7a34",b:"#38522a",dense:24,size:.5});}
      for(const o of along(roofed,8.8,2.5))post(o,0,0,H-.4,.17,steel,{n:12});
      for(const [s] of b.columns){const o=between(st,s);post(o,0,-o.y,-1.1,.7,"#b4b2ab",{n:18,kind:PAINT});}
      for(const k of [-1,1])for(const run of runs(st,b.gaps,k))blades(run,k*h,{lean:.02,step:1.9,glassColour:"#a8b7a4",metal:"#8d908e"});
    },
    // Chater House to the General Post Office, along Connaught Place: a closed deck of folded metal panels with solid sides
    // and broad raking posts, a run of screens over the openings, one long line of light, light at the foot of the
    // walls, and a floor of black studded rubber.
    chater(b,st){
      const h=b.half,H=2.75,skin="#cfccc3",warm="#a88b6b",end=st.at(-1).s,to=s=>between(st,Math.max(0,Math.min(end,s)));
      sweep(st,FLOOR,"#303032",[[-h,0],[h,0]],{open:true,mark:3});
      sweep(st,PAINT,skin,[[-h-.3,-.02],[h+.3,-.02],[h+.3,-.75],[h-.4,-1.1],[-h+.4,-1.1],[-h-.3,-.75]]);
      sweep(st,PAINT,skin,[[-h-.45,H+.95],[-h-.3,H+.95],[-h-.3,H+.62],[h+.3,H+.62],[h+.3,H+.95],[h+.45,H+.95],[h+.35,H-.04],[h*.62,H+.04],[h*.3,H+.5],[-h*.3,H+.5],[-h*.62,H+.04],[-h-.35,H-.04]]);
      sweep(st,LAMP,"#fff1d2",[[h*.12,H+.49],[h*.12+.16,H+.49]],{open:true});lamps(st,4,[-h*.16],H+.49,.24,.24);
      for(const o of along(st,3.9,1.9))for(const [p,q] of [[[-h*.62,H+.036],[-h*.3,H+.496]],[[-h*.3,H+.496],[h*.3,H+.496]],[[h*.3,H+.496],[h*.62,H+.036]]])rib(o,p,q,.03,.012,.012,"#6f6d68");
      for(const k of [-1,1])for(const run of runs(st,b.gaps,k)){sweep(run,PAINT,skin,[[k*(h+.32),-.1],[k*(h+.38),1.05],[k*(h+.05),1.05],[k*(h+.05),0]]);sweep(run,PAINT,warm,[[k*(h+.03),.16],[k*(h+.03),.98]],{open:true});sweep(run,LAMP,"#ffd9a0",[[k*(h+.02),.03],[k*(h+.02),.1]],{open:true});pipe(run,k*(h+.2),1.16,.06,"#8a7a62");
        const from=run[0].s,till=run.at(-1).s;sweep(run,METAL,"#3a3d40",[[k*(h+.3),2.08],[k*(h-.06),2.0],[k*(h-.2),H+.02],[k*(h+.3),H]]);
        for(const o of along(run,2.6,1.5)){const p=to(Math.max(from,o.s-1.2)),q=to(Math.min(till,o.s+1.2));quad(solid,LAMP,"#66788a",[at(p,k*(h-.09),2.08),at(q,k*(h-.09),2.08),at(q,k*(h-.2),2.62),at(p,k*(h-.2),2.62)],null,1);}
        for(const o of along(run,5.2,1.2)){const w=.55;for(const e of [-1,1]){const p=to(o.s+e*w),q=to(o.s+e*w*1.7);quad(solid,PAINT,skin,[at(p,k*(h+.36),1.05),at(p,k*(h-.1),1.05),at(q,k*(h-.24),H),at(q,k*(h+.36),H)]);}
          for(const [u,v] of [[h+.36,h+.36],[h-.1,h-.24]]){const s=[[-w,1.05,u],[w,1.05,u],[w*1.7,H,v],[-w*1.7,H,v]].map(([d,y,x])=>at(to(o.s+d),k*x,y));quad(solid,PAINT,skin,s);}}}
      for(const [s] of b.columns){const o=between(st,s);for(const u of [-h*.55,h*.55])post(o,u,-o.y,-1.05,.5,"#bcb9b0",{n:18,kind:PAINT});}
    },
    // The General Post Office to ifc mall: two rows of white columns, a ceiling of grey panels curving up to a strip of
    // glass along the middle, timber lattice outside the columns, clear railings and clipped shrubs.
    "mall-link"(b,st){
      const h=b.half,H=3.35,panel="#8f9291",wood="#6e4d38",c=h*.58;
      sweep(st,FLOOR,"#85837e",[[-h,0],[h,0]],{open:true,mark:0});
      sweep(st,PAINT,"#c9c7c0",[[-h-.75,-.02],[h+.75,-.02],[h+.75,-.8],[-h-.75,-.8]]);curbs(st,b.gaps,h+.65,h+.75,.42,"#c9c7c0");
      sweep(st,GLASS,"#b9dcd6",[[-.62,H+.66],[.62,H+.66]],{s:glass,open:true,mark:1.1});for(const o of along(st,1.1,.1))rib(o,[-.62,H+.63],[.62,H+.63],.06,.1,.1,"#d9dad7",METAL);
      for(const k of [-1,1]){
        const low=[[.6,.56],[1.1,.27],[1.7,.12],[c+.25,.1]];sweep(st,METAL,panel,[...low.map(([u,v])=>[k*u,H+v]),[k*(c+.25),H+.24],[k*1.1,H+.44],[k*.6,H+.7]]);
        for(const o of along(st,1.2,.6))for(let i=1;i<low.length;i++)rib(o,[k*low[i-1][0],H+low[i-1][1]-.004],[k*low[i][0],H+low[i][1]-.004],.035,.012,.012,"#4a4d4d",METAL);
        for(const o of along(st,4.8,1.3))post(o,k*c,0,H+.12,.17,"#e4e3de",{n:14,kind:PAINT});
        const u0=c+.3,u1=h+.75;for(let u=u0;u<=u1+.01;u+=(u1-u0)/5)sweep(st,PAINT,wood,rect(k*u-.03,k*u+.03,H+.2,H+.36));for(const o of along(st,.42,.1))rib(o,[k*u0,H+.35],[k*u1,H+.35],.06,.15,.15,wood);
        pipe(st,k*(u1+.05),H+.16,.09,"#a4a7a6");
        for(const run of runs(st,b.gaps,k)){blades(run,k*(h-.02),{lean:.01,step:1.9,metal:"#b0b3b2"});shrub(run,k*(h+.36),.3,.3,.55,{a:"#49682f",b:"#2f4a26",dense:44});}
      }
      for(const [s] of b.columns){const o=between(st,s);for(const u of [-h*.55,h*.55])post(o,u,-o.y,-.75,.45,"#bcb9b0",{n:18,kind:PAINT});}
    },
    // One ifc to the Four Seasons: a broad deck under two roofs side by side with open sky between them, each on two rows
    // of round posts, grey bellies with curved ribs and a tube along both edges; metal panels along the deck, clear
    // railings, strap leaves and clipped purple balls outside them.
    "four-seasons"(b,st){
      const h=b.half,H=3.1,grey="#b9bcba",c=h-2.7,w=2.35;
      sweep(st,FLOOR,"#7d7c78",[[-h,0],[h,0]],{open:true,mark:0});
      sweep(st,METAL,"#b3b1ab",[[-h-1,-.02],[h+1,-.02],[h+1,-.75],[h*.8,-1.15],[-h*.8,-1.15],[-h-1,-.75]]);curbs(st,b.gaps,h+.9,h+1,.3,"#b3b1ab",METAL);
      for(const o of along(st,3,1.5))for(const k of [-1,1])rib(o,[k*(h+.98),.3],[k*(h+1.012),.3],.03,1.04,1.04,"#66655f",METAL);
      for(const k of [-1,1]){
        const x=k*c;sweep(st,METAL,grey,[[x-w,H+.3],[x,H+.46],[x+w,H+.3],[x+w,H+.2],[x+w*.5,H+.05],[x,H],[x-w*.5,H+.05],[x-w,H+.2]]);
        for(const e of [-1,1]){sweep(st,METAL,"#a9adac",Array.from({length:8},(_,i)=>[x+e*(w+.06)+Math.cos(i*Math.PI/4)*.1,H+.24-Math.sin(i*Math.PI/4)*.1]));for(const o of along(st,4.6,1.4))post(o,x+e*1.35,0,H+.08,.15,"#aeb5b8",{n:12});
          for(const o of along(st,2.3,.4)){rib(o,[x,H],[x+e*w*.5,H+.05],.09,.1,.1,"#5d6160",METAL);rib(o,[x+e*w*.5,H+.05],[x+e*w,H+.2],.09,.1,.06,"#5d6160",METAL);}}
        for(const run of runs(st,b.gaps,k))blades(run,k*(h-.05),{lean:.01,step:2.2,metal:"#a6a8a6"});
        shrub(st,k*(h+.45),.2,.36,.26,{a:"#9aa556",b:"#5f7638",size:.5});for(const o of along(st,3.4,1.8))ball(o,k*(h+.45),.25,.5,"#6b3f52","#40242f");
      }
      for(const [s] of b.columns){const o=between(st,s);for(const u of [-h*.55,h*.55])post(o,u,-o.y,-1.1,.6,"#aaa79e",{n:18,kind:PAINT});}
    },
    // Pacific Place to Rodney Street, over Queensway: two white wings rise to the edges from a strip of skylights with
    // broad beams across it; white posts and long diagonals stand along both sides; grey slabs, clear railings, plants.
    "rodney-truss"(b,st){
      const h=b.half,H=3.5,white="#c9cecd",top=u=>H+.95*(Math.abs(u)-.9)/(h-.6);
      sweep(st,FLOOR,"#7f807d",[[-h,0],[h,0]],{open:true,mark:1});
      sweep(st,METAL,"#b4bab9",[[-h-.35,.1],[-h-.2,.1],[-h-.2,-.02],[h+.2,-.02],[h+.2,.1],[h+.35,.1],[h+.35,-.75],[-h-.35,-.75]]);sweep(st,METAL,"#6d6f6d",[[h+.3,-.74],[h*.5,-1.55],[-h*.5,-1.55],[-h-.3,-.74]],{open:true});
      sweep(st,GLASS,"#cfe0de",[[-.95,H+.5],[.95,H+.5]],{s:glass,open:true,mark:2.4});for(const o of along(st,2.4,.4))rib(o,[-.95,H+.5],[.95,H+.5],.42,.5,.5,white,METAL);
      for(const k of [-1,1]){sweep(st,METAL,white,[[k*.9,H],[k*(h+.55),top(h+.55)],[k*(h+.55),top(h+.55)+.16],[k*.95,H+.62]],{belly:"#8b908f"});
        const bays=along(st,6.4,.6);bays.forEach((o,i)=>{post(o,k*(h+.12),-.3,top(h),.17,white,{n:10});const q=bays[i+1];if(!q)return;const a=at(o,k*(h+.12),i%2?0:top(h)-.1),c=at(q,k*(h+.12),i%2?top(h)-.1:0),w=.13;for(const [x,z] of [[o.nx*w,o.nz*w],[-o.nx*w,-o.nz*w]])quad(solid,METAL,white,[[a[0]+x,a[1]-w,a[2]+z],[c[0]+x,c[1]-w,c[2]+z],[c[0]+x,c[1]+w,c[2]+z],[a[0]+x,a[1]+w,a[2]+z]]);for(const v of [-w,w])quad(solid,METAL,white,[[a[0]+o.nx*w,a[1]+v,a[2]+o.nz*w],[c[0]+o.nx*w,c[1]+v,c[2]+o.nz*w],[c[0]-o.nx*w,c[1]+v,c[2]-o.nz*w],[a[0]-o.nx*w,a[1]+v,a[2]-o.nz*w]]);});
        for(const run of runs(st,b.gaps,k)){blades(run,k*(h-.25),{lean:0,step:2.1,glassColour:"#a9cdc4"});for(const o of along(run,7.5,3))bench([between(st,Math.max(0,o.s-1.1)),o,between(st,Math.min(st.at(-1).s,o.s+1.1))],k*(h-.62),0,.4,.38,"#c4c4bf",{a:"#5f8038",b:"#2f4a26"});}}
      // No column stands in the road: a broad pier of dark concrete, wider at its head, carries the far end (b.pier, metres before it).
      for(const back of b.pier??[]){const e=st.at(-1).s-back,o=between(st,e),c="#6b665f",half=[[.55,1.3],[.62,1.5],[.95,1.9]],ys=[-o.y,-3.4,-1.5];for(let i=0;i<2;i++){const ring=(j)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,d])=>{const p=at(o,a*h*half[j][0],ys[j]);return [p[0]+o.tx*d*half[j][1],p[1],p[2]+o.tz*d*half[j][1]];}),A=ring(i),B=ring(i+1);for(let k=0;k<4;k++)quad(solid,PAINT,c,[A[k],A[(k+1)%4],B[(k+1)%4],B[k]]);}}
    },
    // Rodney Street to Tamar: a slim covered deck; over Harcourt Road (b.arch, metres along) two flat steel arches rise beside
    // it, tied by crossing rods below the deck, and the roof there is open between its beams.
    "harcourt-arch"(b,st){
      const h=b.half,H=2.9,pale="#cfd0cb",[p,q]=b.arch,end=st.at(-1).s,part=(a,c)=>[between(st,a),...st.filter(o=>o.s>a+.05&&o.s<c-.05),between(st,c)];
      sweep(st,FLOOR,"#8f8d87",[[-h,0],[h,0]],{open:true,mark:0});sweep(st,METAL,"#b7b9b5",[[-h-.25,.08],[h+.25,.08],[h+.25,-.75],[-h-.25,-.75]].map(([u,v])=>[u,v>0?-.02:v]));
      for(const run of [part(0,p),part(q,end)])sweep(run,METAL,pale,rect(-h-.5,h+.5,H,H+.22));const mid=part(p,q);
      for(const k of [-1,1]){sweep(mid,METAL,pale,rect(k*(h+.1)-.16,k*(h+.1)+.16,H,H+.26));for(const o of along(st,4,.6))post(o,k*(h-.02),0,H,.09,pale,{n:8});for(const run of runs(st,b.gaps,k))blades(run,k*(h-.1),{lean:0,step:2,glassColour:"#a9c4bd"});}
      for(const o of along(mid,3,.5))rib(o,[-h-.1,H+.24],[h+.1,H+.24],.2,.22,.22,pale,METAL);
      const rise=s=>{const t=(s-p)/(q-p)*2-1;return -.9+5.3*(1-t*t);},n=28;
      for(const k of [-1,1])for(let i=0;i<n;i++){const a=p+(q-p)*i/n,c=p+(q-p)*(i+1)/n,A=between(st,a),C=between(st,c),u=k*(h+.75);for(const w of [-.3,.3])quad(solid,METAL,pale,[at(A,u+w,rise(a)-.4),at(C,u+w,rise(c)-.4),at(C,u+w,rise(c)+.4),at(A,u+w,rise(a)+.4)]);for(const v of [-.4,.4])quad(solid,METAL,pale,[at(A,u-.3,rise(a)+v),at(C,u-.3,rise(c)+v),at(C,u+.3,rise(c)+v),at(A,u+.3,rise(a)+v)]);}
      for(const [s,u] of b.columns)post(between(st,s),u,-between(st,s).y,-.75,.5,"#b5b3ab",{n:18,kind:PAINT});
    },
    // Admiralty Centre to the Government Headquarters: a deep plain concrete girder under a thin greenish grey roof on steel posts.
    "admiralty-gov"(b,st){
      const h=b.half,H=2.9,steel="#59605f";
      sweep(st,FLOOR,"#8b8983",[[-h,0],[h,0]],{open:true,mark:0});sweep(st,PAINT,"#a9aba8",[[-h-.2,-.02],[h+.2,-.02],[h+.2,-1.35],[-h-.2,-1.35]]);curbs(st,b.gaps,h+.05,h+.2,.2,"#a9aba8");
      sweep(st,PAINT,"#6f7a74",rect(-h-.5,h+.5,H+.06,H+.26),{belly:"#8d928c"});for(const o of along(st,6,.5))rib(o,[-h-.4,H+.05],[h+.4,H+.05],.16,.24,.24,steel,METAL);
      for(const k of [-1,1]){pipe(st,k*(h+.4),H+.14,.2,steel);for(const o of along(st,6,.5))post(o,k*(h-.05),0,H+.05,.1,steel,{n:8});for(const run of runs(st,b.gaps,k))blades(run,k*(h-.12),{lean:0,step:2,glassColour:"#a5beb6",metal:"#7f8583"});}
      for(const [s,u] of b.columns)post(between(st,s),u,-between(st,s).y,-1.35,.7,"#aaa8a1",{n:18,kind:PAINT});
    },
    // United Centre to Pacific Place, over Queensway: a closed box of glass on a dark slab.
    "queensway-glass"(b,st){
      const h=b.half,H=3,dark="#4b4d4c";
      sweep(st,FLOOR,"#85837e",[[-h,0],[h,0]],{open:true,mark:0});sweep(st,PAINT,"#6f6d68",[[-h-.3,-.02],[h+.3,-.02],[h+.3,-.8],[-h-.3,-.8]]);sweep(st,METAL,"#8d908e",rect(-h-.25,h+.25,H,H+.3));
      for(const k of [-1,1])for(const run of runs(st,b.gaps,k)){sweep(run,GLASS,"#a3b8b6",[[k*h,.02],[k*h,H]],{s:glass,open:true,mark:1.4});pipe(run,k*h,1.05,.06,dark);for(const o of along(run,2.8,.1))post(o,k*h,0,H,.06,dark,{n:4});}
      for(const [s,u] of b.columns)post(between(st,s),u,-between(st,s).y,-.8,.55,"#77756f",{n:18,kind:PAINT});
    },
    // Murray Road to Edinburgh Place: solid sides of pale panels with a steel rail inside, broad piers between long
    // openings, a dark metal ceiling, a floor of large slabs in three greys.
    murray(b,st){
      const h=b.half,H=2.7,skin="#cfcec8";
      sweep(st,FLOOR,"#4c4c4b",[[-h,0],[h,0]],{open:true,mark:1});sweep(st,PAINT,skin,[[-h-.3,-.02],[h+.3,-.02],[h+.3,-.9],[-h-.3,-.9]]);sweep(st,PAINT,skin,rect(-h-.35,h+.35,H+.02,H+.95));sweep(st,METAL,"#55585b",[[-h,H],[h,H]],{open:true});lamps(st,5,[0],H-.012,2,.14);
      for(const k of [-1,1])for(const run of runs(st,b.gaps,k)){sweep(run,PAINT,skin,rect(k*(h+.18)-.14,k*(h+.18)+.14,-.1,1.12));pipe(run,k*(h-.06),.92,.06,"#a5a7a6");for(const o of along(run,7,1))for(const w of [-.45,.45]){const e=between(st,Math.max(0,Math.min(st.at(-1).s,o.s+w)));post(e,k*(h+.18),1.1,H+.05,.2,skin,{n:4,kind:PAINT});}}
      for(const [s,u] of b.columns)post(between(st,s),u,-between(st,s).y,-.9,.55,"#b5b3ab",{n:18,kind:PAINT});
    },
    // Lambeth Walk over Cotton Tree Drive: a white roof with a broad rounded edge on square white posts, a deep pale deck,
    // grey upright bars.
    "cotton-tree"(b,st){
      const h=b.half,H=2.9,white="#dfddd4";
      sweep(st,FLOOR,"#85837e",[[-h,0],[h,0]],{open:true,mark:0});sweep(st,PAINT,"#c6c4bc",[[-h-.3,-.02],[h+.3,-.02],[h+.3,-.55],[h-.5,-1.15],[-h+.5,-1.15],[-h-.3,-.55]]);curbs(st,b.gaps,h+.05,h+.3,.18,"#c6c4bc");
      sweep(st,PAINT,white,[[-h-1,H+.2],[-h-.8,H+.55],[-h-.2,H+.8],[h+.2,H+.8],[h+.8,H+.55],[h+1,H+.2],[h+.6,H],[-h-.6,H]],{belly:"#c9c8c1"});
      for(const k of [-1,1]){for(const o of along(st,6,1))post(o,k*(h-.1),0,H+.02,.2,white,{n:4,kind:PAINT});for(const run of runs(st,b.gaps,k))bars(run,k*(h-.1),"#8f918f");}
      for(const [s,u] of b.columns)post(between(st,s),u,-between(st,s).y,-1.1,.55,"#b5b3ab",{n:18,kind:PAINT});
    },
    // Tung Hing Lane, over Connaught Road West: a shallow vault of ribbed white sheets on blue posts, a round purlin and
    // short tubes of light under the crown, pale green bars under a broad green rail, troughs along the floor.
    "tung-hing"(b,st){vault(b,st,{post:"#6f9fb8",bars:"#a9c9bf",rail:"#2f7a66",roof:"#8a8272",deck:"#c9c5bb",pots:true});},
    // Morrison Street, over Connaught Road Central: the same vault, red posts, navy bars and a buff rail.
    morrison(b,st){vault(b,st,{post:"#b5382f",bars:"#2f3a55",rail:"#c2a475",roof:"#cfc8b6",belly:"#ebe5d4",deck:"#bdb9b0"});},
    // ---- Wan Chai North, between Fenwick Pier Street and Stewart Road. ----
    // Gloucester Road at Fenwick Street (2021-07, 2022-12): flat concrete roof with a pinkish edge on green steel posts, pale bars, a broad red-brown handrail.
    "fenwick-street"(b,st){level(b,st,{deck:"#b98f86",under:"#92897c",roof:{colour:"#a09b9c",under:"#92897c",thick:.3},post:{colour:"#2f6b52",every:4,r:.1},side:{bars:"#bdbdb1",hand:"#7a2f3c",broad:.1},pier:{colour:"#a39d92",r:.48,cap:true}});},
    // Revenue Tower (2021-07, 2022-06): open to the sky, greenish grey bars with a red handrail, a smooth body that swells towards the middle.
    revenue(b,st){level(b,st,{deck:"#7d8a80",body:"box",deep:1.05,side:{bars:"#b3bbb8",hand:"#9c2636"},pier:{colour:"#a8a79f",r:.55,cap:true}});},
    // O'Brien Road (2020-09, 2021-04, 2022-06, 2023-03; its width from the satellite picture of 2022-05): 8.2 m between the railings, a thin flat cream roof
    // grown green on top, cream ceiling with single tubes and a red sprinkler pipe, white troughs of plants along both edges, granite floor, one row of round columns.
    obrien(b,st){level(b,st,{deck:"#dad7cc",under:"#b9b5aa",floor:"#8f8e8a",deep:.62,roof:{colour:"#dedbd0",under:"#cfccc2",top:"#a9b08c",thick:.24,out:.62,high:3.5},post:{colour:"#5d6365",every:7.2,r:.07},side:{bars:"#7f8587",hand:"#8d9395",broad:.04,trough:"#dedbd0",plant:{a:"#7d8f3c",b:"#3c5528",dense:20}},pier:{colour:"#c9c6bb",r:.62}});
      for(const u of [-.9,1.1])pipe(st,u,3.38,.07,"#a5332c");},
    // Fleming Road at Gloucester Road (2024-04): cream roof, green uprights, a thin handrail of pale timber, a net of dark cable with clips from there to the roof.
    fleming(b,st){level(b,st,{deck:"#aab1b0",floor:"#8f8d86",roof:{colour:"#b9b5a6",under:"#9a968a",thick:.26},post:{colour:"#5f8f7b",every:3.2,r:.06},side:{bars:"#6fa287",hand:"#c8a877",broad:.03,net:"#45433f",mesh:.15},pier:{colour:"#b3ae9f",r:.5}});},
    // Across Harbour Road and Fleming Road to the Convention Plaza (2022-10, 2022-11): a thick white roof on blue square posts, a white wall for a parapet.
    "harbour-white"(b,st){level(b,st,{deck:"#d2d1cb",under:"#bab8b0",deep:.9,roof:{colour:"#d2d1cb",under:"#c3c1b9",thick:.5,out:.5},post:{colour:"#2f5f94",every:3,r:.11},side:{wall:"#d2d1cb",high:1.1},pier:{colour:"#c9c7bf",r:.55}});},
    // Stewart Road (2021-08, 2022-01): all green, a low pitched roof of steel sheet, round posts of pale orange, cream piers with a red band.
    stewart(b,st){level(b,st,{deck:"#cfc7b4",under:"#b8b09e",roof:{colour:"#588373",under:"#a9b5a8",pitch:.45,out:.4},post:{colour:"#c99a86",every:4,r:.11,n:8},side:{bars:"#6f9a84",hand:"#c9a23a"},pier:{colour:"#d6ccb8",r:.5,band:"#a8483c"}});},
    // West of Great Eagle Centre and over to China Resources (2022-10, 2025-11): a flat grey metal roof with rounded edges, glass, dark posts far apart.
    "eagle-west"(b,st){level(b,st,{deck:"#9a9da0",under:"#85888a",deep:.9,roof:{colour:"#8a9095",under:"#d9d2c2",thick:.4,round:true,out:.5},post:{colour:"#3a3d41",every:6,r:.11},side:{glass:"#7f9a90",hand:"#a9adab",stiles:2},pier:{colour:"#a9a8a2",r:.55}});},
    // From Harbour Centre eastwards and along the bus terminus (2022-10): a dark roof, glass.
    // Harbour Road between Harbour Centre and Causeway Centre (2022-05, 2023-07): concrete above and below, a low wall with a dark round rail over it.
    "harbour-grey"(b,st){level(b,st,{deck:"#c9c7c0",under:"#9b9993",deep:.95,roof:{colour:"#c9c7c0",under:"#8f8d88",thick:.42,out:.35},post:{colour:"#a9a7a0",every:6,r:.14},side:{wall:"#bdb9b0",high:.72,hand:"#3a3531",broad:.04},pier:{colour:"#b3b0a7",r:.55}});},
    "eagle-east"(b,st){level(b,st,{deck:"#8a8885",under:"#6f6d6a",deep:.9,roof:{colour:"#2b2c2f",under:"#4a4a4a",thick:.34,out:.45},post:{colour:"#34363a",every:5,r:.1},side:{glass:"#7f9a90",hand:"#a9adab",stiles:2},pier:{colour:"#9b9992",r:.55}});},
    // Over Convention Avenue to the ferries (2022-11): a grey roof with slats under it, one row of leaning steel members along each side.
    terminus(b,st){level(b,st,{deck:"#8a9095",under:"#7d8184",deep:.8,roof:{colour:"#8a9095",under:"#a3a7a8",high:3.2,thick:.35,out:.5,slats:1.2},post:{colour:"#7d8184",every:8,r:.09,brace:4},side:{bars:"#9aa0a2",hand:"#b9bdbd"},pier:{colour:"#a7a9a7",r:.6}});},
    // Fenwick Pier Street to the Arts Centre (2022-11, 2023): open, a concrete body with slanted flanks, a wall with a strip of glass over it.
    "fenwick-pier"(b,st){level(b,st,{deck:"#b5b1a6",under:"#9f9b90",body:"hex",deep:1.15,side:{wall:"#b5b1a6",high:.62,glass:"#a9bdb5",to:1.06,hand:"#8f8d86",stiles:1.6},pier:{colour:"#aaa69b",r:.6,cap:true}});},
    // Shui On Centre (2024-09): dark blue steel and glass.
    "shui-on"(b,st){level(b,st,{deck:"#1e2c37",under:"#2b3942",deep:.55,side:{glass:"#93aeb0",hand:"#1e2c37",stiles:1.5,stile:"#1e2c37"},pier:{colour:"#1e2c37",r:.2,n:4}});},
    // The terrace along Causeway Centre (2022-05): paved in bands, a screen of glass between grey uprights taller than a man.
    causeway(b,st){level(b,st,{deck:"#c9c4b8",under:"#a8a398",tiles:1,deep:.9,side:{wall:"#b9b4a8",high:.35,glass:"#9fbcae",to:1.75,stiles:1.5,stile:"#8d9496"},pier:{colour:"#8a5f4e",r:.55,n:4}});},
    // Over Harbour Road at Tonnochy Road (2022-05): a deep flat roof, dark below and edged in turquoise, on dark beams that pairs of slanting
    // struts carry from a solid parapet of beige grey.
    tonnochy(b,st){const h=b.half,dark="#1d2030";level(b,st,{deck:"#a39c95",under:"#86807a",floor:"#8f8a82",deep:.6,roof:{colour:"#2f8a88",under:dark,thick:.56,high:2.7,out:.34},side:{wall:"#a8a19a",high:.95},pier:{colour:"#a39c95",r:.5,n:4}});
      for(const k of [-1,1]){const u=k*(h+.1);sweep(st,PAINT,dark,rect(u-.13,u+.13,2.08,2.72));sweep(st,PAINT,"#3b3735",rect(u-.1,u+.1,.95,1.15));
        for(const o of along(st,7.2,2.4))for(const d of [-1.25,1.25]){const q=between(st,o.s+d),A=at(o,u,1.13),B=at(q,u,2.1);for(const [x,y] of [[.1,0],[0,.1]])quad(solid,METAL,"#5d5650",[[A[0]-o.tx*x,A[1]-y,A[2]-o.tz*x],[A[0]+o.tx*x,A[1]+y,A[2]+o.tz*x],[B[0]+o.tx*x,B[1]+y,B[2]+o.tz*x],[B[0]-o.tx*x,B[1]-y,B[2]-o.tz*x]]);}}},
    // ---- Tsim Sha Tsui East. ----
    // Mody Road: members of thick grey steel slant both ways from the edge of the roof to the deck, clear panes of glass in a triangle round every foot, dark brown bars between them;
    // the ceiling is of grey panels at the sides and of white glass in the middle, under beams folded like a low gable (2023-03-04).
    mody(b,st){const h=b.half,H=2.95,GREY="#858c8b",EDGE="#a6aaa6",c=h*.46,bay=6.4,open=(s,k,m=.5)=>(b.gaps??[]).some(([p,q,w])=>w===k&&s>p-m&&s<q+m);
      level(b,st,{deck:"#bdbcb4",under:"#989389",floor:"#756d63",deep:.75,side:{},pier:{colour:"#d3c6b2",r:.55}});
      for(const k of [-1,1]){sweep(st,METAL,EDGE,[[k*(h+.42),H],[k*(h+.42),H+.34],[k*c,H+.52],[k*(c-.02),H+.1]],{belly:"#b2b6b3"});sweep(st,METAL,GREY,rect(k*c-.13,k*c+.13,H-.02,H+.34));
        sweep(st,PAINT,"#dfe3df",[[k*c,H+.52],[0,H+.74]],{open:true,mark:1});sweep(st,LAMP,"#f1f4ef",k<0?[[0,H+.7],[k*c,H+.48]]:[[k*c,H+.48],[0,H+.7]],{open:true});for(const o of along(st,3.2,1.6))post(o,k*(h+c)/2,H+.03,H+.07,.15,"#5f6463",{n:12});}
      sweep(st,METAL,GREY,rect(-.08,.08,H+.46,H+.7));for(const o of along(st,bay,.4))for(const k of [-1,1])rib(o,[k*c,H+.34],[0,H+.58],.34,.3,.3,GREY,METAL);
      for(const k of [-1,1]){const feet=along(st,bay,1.9).filter(o=>!open(o.s,k));
        for(const o of feet)for(const e of [-1,1]){const s=o.s+e*1.75;if(s<0||s>st.at(-1).s||open(s,k))continue;const q=between(st,s),u=k*(h+.06),A=at(o,u,-.05),B=at(q,u,H+.05),n=.13,w=.15;
          const R=(p,o,d,f)=>[p[0]+o.nx*d+o.tx*f,p[1],p[2]+o.nz*d+o.tz*f];for(const d of [-n,n])quad(solid,METAL,GREY,[R(A,o,d,-w),R(A,o,d,w),R(B,q,d,w),R(B,q,d,-w)]);for(const f of [-w,w])quad(solid,METAL,GREY,[R(A,o,-n,f),R(A,o,n,f),R(B,q,n,f),R(B,q,-n,f)]);}
        for(const run of runs(st,b.gaps,k)){const u=k*(h-.12),from=run[0].s,till=run.at(-1).s,P=(s,v)=>at(between(st,s),u,v),mine=feet.filter(o=>o.s>from+.9&&o.s<till-.9);let s=from;
          const bars=(p,q,a=0,z=0)=>{if(q-p<.1)return;quad(solid,BARS,"#463a33",[P(p,.1),P(q,.1),P(q+z,1.04),P(p-a,1.04)],[[p,.1],[q,.1],[q+z,1.04],[p-a,1.04]]);};
          for(const o of mine){bars(s+(s>from?.12:0),o.s-.12,s>from?-.66:0,-.66);quad(glass,GLASS,"#a9c6bd",[P(o.s-.1,.1),P(o.s+.1,.1),P(o.s+.74,1.04),P(o.s-.74,1.04)],[[0,0],[.2,0],[.84,1],[-.64,1]],1);
            for(const e of [-1,1]){const A=P(o.s+e*.1,.1),B=P(o.s+e*.76,1.04),x=o.tx*.035,z=o.tz*.035;quad(solid,METAL,"#564a41",[[A[0]-x,A[1],A[2]-z],[A[0]+x,A[1],A[2]+z],[B[0]+x,B[1],B[2]+z],[B[0]-x,B[1],B[2]-z]]);}s=o.s;}
          bars(s+(s>from?.12:0),till,s>from?-.66:0,0);sweep(run,METAL,"#5d5047",rect(u-.05,u+.05,1.02,1.1));pipe(run,u-k*.06,1.17,.045,"#b4b8b6");sweep(run,METAL,"#564a41",rect(u-.04,u+.04,.05,.13));}}
    },
    // The Royal Garden over Mody Road and to Houston Centre (2020-04, 2023-03-04): a closed passage of glass in gilt-brown frames between two beams faced in beige stone.
    "royal-garden"(b,st){const h=b.half,stone="#b0a48f";sweep(st,FLOOR,"#8f8878",[[-h,0],[h,0]],{open:true,mark:1});sweep(st,PAINT,stone,rect(-h-.25,h+.25,-1.05,-.02),{belly:"#8f8574"});sweep(st,PAINT,stone,rect(-h-.25,h+.25,2.5,3.4),{belly:"#c9c0ad"});lamps(st,3,[0],2.49,.5,.5);
      for(const k of [-1,1]){const u=k*(h+.12);sweep(st,PAINT,stone,rect(u-.13,u+.13,-.05,.28));sweep(st,GLASS,"#c3c9c0",[[u,.28],[u,2.5]],{s:glass,open:true,mark:2});for(const o of along(st,2,.2))post(o,u,.25,2.52,.11,"#a98848",{n:4});for(const v of [.95,2.44])pipe(st,u,v,.07,"#a98848");}},
    // Mody Lane, Tsim Sha Tsui Centre to Empire Centre (2023-03-04): glass in dark frames under a dark roof, a flat gilt arch on each side from end to end.
    "mody-arch"(b,st){const h=b.half,L=st.at(-1).s,a0=st[0].s;sweep(st,FLOOR,"#6f6a60",[[-h,0],[h,0]],{open:true,mark:1});sweep(st,PAINT,"#b59e6e",[[-h-.5,-.15],[-h-.3,.12],[h+.3,.12],[h+.5,-.15],[h+.3,-.9],[-h-.3,-.9]].map(([u,v])=>[u,v>0?-.02:v]),{belly:"#7d7258"});sweep(st,PAINT,"#4a4a48",rect(-h-.3,h+.3,2.7,3.05),{belly:"#8b8474"});lamps(st,3.5,[0],2.69,.6,.3);
      for(const k of [-1,1]){const u=k*(h+.1),c=k*(h+.42);sweep(st,GLASS,"#6f7f86",[[u,.05],[u,2.7]],{s:glass,open:true,mark:1.5});for(const o of along(st,1.5,.1))post(o,u,0,2.72,.05,"#2e302f",{n:4});
        const N=22,Y=t=>-.5+5.9*4*t*(1-t);for(let i=0;i<N;i++){const p=between(st,a0+(st.at(-1).s-a0)*i/N),q=between(st,a0+(st.at(-1).s-a0)*(i+1)/N),y=Y(i/N),z=Y((i+1)/N);for(const w of [-.16,.16])quad(solid,METAL,"#d0b67c",[at(p,c+w,y-.28),at(q,c+w,z-.28),at(q,c+w,z+.28),at(p,c+w,y+.28)]);for(const d of [.28,-.28])quad(solid,METAL,"#c2a86f",[at(p,c-.16,y+d),at(q,c-.16,z+d),at(q,c+.16,z+d),at(p,c+.16,y+d)],null,d>0?1:2);}
        for(const o of along(st,(L-a0)/7,1.5)){const t=(o.s-a0)/(L-a0),y=Y(t);if(y>3.3)post(o,c,3,y-.2,.05,"#b9a271",{n:4});}}},
    // Science Museum Path (2026-10-28, 2026-05-05): sky-blue posts and edge, blue bars between two mustard rails, a thin pale roof with brown boards and lamps under it.
    science(b,st){level(b,st,{deck:"#bccdd0",under:"#aab4b3",floor:"#9a9b97",tiles:1,deep:.95,body:"hex",roof:{colour:"#c9d8d8",under:"#8a7546",thick:.26,high:2.9,out:.5,top:"#a9b5b3"},post:{colour:"#74b9d6",every:3,r:.11},side:{bars:"#79b4cc",hand:"#d7b04a",broad:.08},pier:{colour:"#d5d7d3",r:.55,band:"#9cc3cf",cap:true}});
      for(const k of [-1,1]){sweep(st,METAL,"#74b9d6",rect(k*(b.half+.36)-.05,k*(b.half+.36)+.05,-.3,.16));for(const run of runs(st,b.gaps,k))pipe(run,k*(b.half+.02),.2,.1,"#d7b04a");}},
    // Chatham Road South before the Museum of History (2022-05, 2026-07): blue-green steel, a thin flat roof, troughs of plants along the railing.
    chatham(b,st){level(b,st,{deck:"#8cc9c1",under:"#b9c6c5",floor:"#4f4b4f",deep:.8,roof:{colour:"#6fb5ad",under:"#b79a93",thick:.2,high:2.9,out:.42},post:{colour:"#74b3b3",every:4,r:.11},side:{bars:"#b9d6cb",hand:"#a5b9ae"},pier:{colour:"#c5d3d5",r:.5,cap:true}});
      // Dark red troughs hung on the inner side of the railing between the posts (2026-10-28).
      for(const k of [-1,1])for(const run of runs(st,b.gaps,k))for(const o of along(run,4,2)){const p=between(st,Math.max(run[0].s,o.s-.7)),q=between(st,Math.min(run.at(-1).s,o.s+.7)),u=k*(b.half-.2);sweep([p,q],PAINT,"#5b2c2a",rect(u-.15,u+.15,.72,1.06));shrub([p,o,q],u,1.06,.24,.34,{a:"#5f7c42",b:"#36522c",size:.34,dense:22});}},
    // Its round ramp (2026-10-28, from the bridge): the same bars, a thin blue-green roof. The number of turns and the slope, 1 in 12, are inferred from its length.
    "chatham-ramp"(b,st){level(b,st,{deck:"#b9cfca",under:"#aebcb9",floor:"#6b6a69",deep:.5,roof:{colour:"#6fb5ad",under:"#b9c6c5",thick:.1,high:2.45,out:.2},post:{colour:"#74b3b3",every:5,r:.07},side:{bars:"#b9d6cb",hand:"#a5b9ae"},pier:{colour:"#c5d3d5",r:.3}});},
    // Mody Road to the sea at New World Millennium: no roof, a railing of thin pale blue-green bars (2020-03-09, taken from it). Body and piers inferred.
    "sea-link"(b,st){level(b,st,{deck:"#b9b6ab",under:"#a29e93",floor:"#93918a",tiles:1,deep:.9,side:{bars:"#b3cbc4",hand:"#c9d6d1"},pier:{colour:"#b3b0a7",r:.5,cap:true}});},
    // Links of the podium by the sea and of the one round the Coliseum: low beige walls under a white rail (2024-08, 2026-07-01).
    podium(b,st){level(b,st,{deck:"#c3beb2",under:"#a8a397",floor:"#a19e96",tiles:1,deep:.9,side:{wall:"#cfcbc2",high:.98,hand:"#e6e6e2"},pier:{colour:"#b9bab4",r:.5}});},
    // A plain covered link, where no photograph shows what it looks like: slab, flat roof, bars. Inferred.
    plain(b,st){
      const h=b.half,H=3.1,grey="#b3b0a7";
      sweep(st,FLOOR,"#8a8986",[[-h,0],[h,0]],{open:true,mark:0});sweep(st,PAINT,grey,[[-h-.2,.1],[h+.2,.1],[h+.2,-.8],[-h-.2,-.8]].map(([u,v])=>[u,v>0?-.02:v]));
      if(b.roof!==false){sweep(st,PAINT,"#a5a298",rect(-h-.35,h+.35,H,H+.28));for(const k of [-1,1])for(const o of along(st,5,.8))post(o,k*(h-.12),0,H,.1,"#8d8f8d",{n:8});}
      for(const [s] of b.columns){const o=between(st,s);post(o,0,-o.y,-.8,.5,grey,{n:18,kind:PAINT});}
      for(const k of [-1,1])for(const run of runs(st,b.gaps,k))bars(run,k*(h-.08),"#6d6a65");
    },
  };

  // ---- Stairs: steps from a bridge, or from a landing beside it, down to the street. ----
  // `style` is what one stair has of its own; where no photograph shows it, "plain" (a sloping slab) or "open".
  const STAIRS={
    plain:{wall:.16,rail:"#5d5248",roof:{colour:"#c4c1b7",thick:.22}},
    open:{wall:.16,rail:"#5d5248"},
    // Wan Chai North: every stair wears the roof, posts and rail of the bridge it belongs to (2021-07 to 2024-04).
    "fenwick-street":{wall:.16,post:"#2f6b52",rail:"#bdbdb1",hand:"#7a2f3c",roof:{colour:"#a09b9c",thick:.26}},
    fleming:{wall:.16,post:"#6fa287",rail:"#6fa287",hand:"#c8a877",roof:{colour:"#b9b5a6",thick:.24}},
    stewart:{wall:.16,post:"#c99a86",rail:"#6f9a84",hand:"#c9a23a",roof:{colour:"#588373",thick:.14}},
    obrien:{wall:.16,post:"#5d6365",rail:"#7f8587",hand:"#8d9395",roof:{colour:"#dedbd0",thick:.2}},
    terminus:{wall:.16,post:"#7d8184",rail:"#9aa0a2",hand:"#b9bdbd",roof:{colour:"#8a9095",thick:.3}},
    causeway:{wall:.5,rail:"#8d9496"},
    revenue:{wall:.16,rail:"#b3bbb8",hand:"#9c2636"},   // no roof in the pictures of 2022-05-04 (above) and 2022-12-13
    // Tung Hing Lane: the bridge's own bars and rail, its roof carried on down as a pale sheet. Morrison Street (2022-11): in flights.
    "tung-hing":{wall:.14,post:"#6f9fb8",rail:"#a9c9bf",hand:"#2f7a66",roof:{colour:"#a29b8b",thick:.1}},
    // Admiralty Centre to the Government Headquarters: the bridge's thin greenish grey roof carried on down.
    "admiralty-gov":{wall:.3,post:"#59605f",rail:"#7f8583",roof:{colour:"#6f7a74",thick:.2}},
    morrison:{flights:3,post:"#b5382f",rail:"#2f3a55",hand:"#c2a475",side:"#c98f84",step:"#5b5955",roof:"#cfc8b6",belly:"#ebe5d4"},
    broad:{wall:0,bare:true},
    // Tsim Sha Tsui East: white steel with panes of pale green glass (2023-03-04); sky blue with dark bars (2026-08); blue-green (2026-07); pale bars, no roof.
    mody:{flights:3,post:"#b9bdba",rail:"#8f9a95",glass:"#9cc2b4",hand:"#a9adab",side:"#c4c3bb",step:"#8a8780",roof:"#c9ccc7",belly:"#d9dbd6",up:.12},
    science:{wall:.3,post:"#74b9d6",rail:"#4b3b32",hand:"#d7b04a",roof:{colour:"#c9d8d8",thick:.16}},
    chatham:{wall:.16,post:"#7cc0b8",rail:"#7cc0b8",hand:"#a5d0ca",roof:{colour:"#6fb5ad",thick:.14}},
    "sea-link":{wall:.16,rail:"#b3cbc4",hand:"#c9d6d1"},
    // Harbour Building: a white plate folded over the head of the stair, thin bars under a purple handrail.
    harbour:{wall:.16,rail:"#c9c8c4",hand:"#7b5a94",roof:{colour:"#e4e2da",thick:.3,flat:1.4,lip:.35}},
    // World-Wide House: solid walls faced in pale tiles, green glass overhead on dark steel.
    "world-wide":{wall:.98,tiles:true,cap:"#8a8d8c",roof:{glass:true}},
    // The General Post Office: a deep white fold of concrete over the stair and the escalator, solid parapets in steps.
    post:{wall:.95,stepped:true,cap:"#c9c7bf",roof:{colour:"#dedcd4",thick:.55,flat:2.2,lip:.5}},
  };
  // Stairs in flights with landings between, under a vault (with a small `up` a nearly flat roof) that goes down with them: dark terrazzo with black nosings,
  // yellow warning strips at every landing, painted sides, bars, a broad hand rail and a steel one inside it.
  function flights({top,foot,half,back:gap=.4},own){
    const first=solid.pos.length;
    const L=Math.hypot(foot[0]-top[0],foot[2]-top[2]),fall=top[1]-foot[1],n=Math.max(2,Math.round(fall/.165)),m=own.flights,tx=(foot[0]-top[0])/L,tz=(foot[2]-top[2])/L,tread=Math.min(.31,(L-(m-1)*1.2)/n),rest=(L-n*tread)/(m-1),rise=fall/n;
    const P=(s,y,u)=>[top[0]+tx*s-tz*u,y,top[2]+tz*s+tx*u],line=[[-gap,top[1]],[0,top[1]]];let s=0,y=top[1],done=0;
    const flat=(a,b,y,c,u=half)=>quad(solid,PAINT,c,[P(a,y,-u),P(b,y,-u),P(b,y,u),P(a,y,u)],null,1);
    for(let f=0;f<m;f++){
      const count=Math.round(n*(f+1)/m)-done;done+=count;
      for(let i=0;i<count;i++){quad(solid,PAINT,"#5d5c60",[P(s,y,-half),P(s,y-rise,-half),P(s,y-rise,half),P(s,y,half)]);flat(s-.06,s,y+.004,"#26262a");y-=rise;if(i<count-1){flat(s,s+tread,y,own.step);s+=tread;}}
      line.push([s,y]);if(f<m-1){const e=s+tread+rest;flat(s,e,y,own.step);for(const a of [s+.22,e-.72])flat(a,a+.42,y+.005,"#a8823a",half-.08);s=e;line.push([s,y]);}
    }
    const st=stations(line.map(([a,b])=>[top[0]+tx*a,b,top[2]+tz*a]),1.25),H=2.6,up=own.up??.5,e=half+.38,N=6,arc=k=>{const a=-1+2*k/N;return [a*e,H+up*(1-a*a)];},over=[],under=[];
    for(let k=0;k<=N;k++){const [u,v]=arc(k);over.push([u,v+.05]);under.unshift([u,v]);}
    sweep(st,PAINT,"#a9a69c",[[-half-.14,-.2],[half+.14,-.2],[half+.14,-.42],[-half-.14,-.42]]);
    for(const k of [-1,1]){const side=(a,b,c,d,kind,tone)=>sweep(st,kind,tone,rect(...(k<0?[-b,-a]:[a,b]),c,d));side(half,half+.14,-.42,.16,PAINT,own.side);own.glass?sweep(st,GLASS,own.glass,[[k*(half+.07),.16],[k*(half+.07),1.02]],{s:glass,open:true,mark:1.2}):sweep(st,BARS,own.rail,[[k*(half+.07),.16],[k*(half+.07),1.02]],{open:true});side(half-.03,half+.17,1.02,1.1,PAINT,own.hand);side(half-.12,half-.07,.86,.91,METAL,"#b9bcbc");}
    sweep(st,PAINT,own.roof,[...over,...under],{belly:own.belly});
    for(const o of along(st,1.3,.3))for(let k=1;k<=N;k++)rib(o,arc(k-1),arc(k),.08,.09,.09,"#d6cfbd");
    // One post on each side at every break and midway along a flight, up to a beam under the edge of the vault.
    for(const k of [-1,1])sweep(st,PAINT,own.roof,rect(k*(half+.07)-.05,k*(half+.07)+.05,H+.06,H+.19));
    for(const [a] of line.slice(1)){const o=between(st,Math.max(.1,Math.min(st.at(-1).s-.1,a+gap)));for(const k of [-1,1])post(o,k*(half+.07),-.4,H+.1,.075,own.post,{n:4});}
    for(const o of along(st,2.4,.8))if(line.every(([a])=>Math.abs(o.s-a-gap)>.8))for(const k of [-1,1])post(o,k*(half+.07),0,H+.1,.075,own.post,{n:4});
    // One long line of narrow dark trays hangs below the crown, a tube in every second one.
    if(!own.glass)for(const [i,o] of along(st,1.35,.7).entries()){const run=[between(st,Math.max(0,o.s-.6)),between(st,Math.min(st.at(-1).s,o.s+.6))],y=H+up-.3;sweep(run,METAL,"#3b3733",rect(-.12,.12,y,y+.05));if(i%2===0)quad(solid,LAMP,"#f3e3bd",[[0,-.035],[1,-.035],[1,.035],[0,.035]].map(([e,u])=>at(run[e],u,y-.006)));}
    for(const [a,b] of line.slice(2,-1))if(b>1.6)for(const k of [-1,1])post(between(st,a+gap+.1),k*(half-.25),-b+foot[1],-.4,.16,"#b3b0a7",{n:10,kind:PAINT});
    for(let i=first+1;i<solid.pos.length;i+=3)solid.pos[i]=Math.max(foot[1],solid.pos[i]);   // the last flight ends on the street, not in it
  }
  function stair({top,foot,half,style,moving,cover,back:gap=.4}){
    if(STAIRS[style].flights)return flights({top,foot,half,back:gap},STAIRS[style]);
    const own=STAIRS[style],L=Math.hypot(foot[0]-top[0],foot[2]-top[2]),fall=top[1]-foot[1],n=Math.max(2,Math.round(fall/.165)),tx=(foot[0]-top[0])/L,tz=(foot[2]-top[2])/L,o={x:top[0],y:top[1],z:top[2],tx,tz,nx:-tz,nz:tx,s:0},P=(s,y,u)=>[o.x+tx*s+o.nx*u,y,o.z+tz*s+o.nz*u],Y=s=>top[1]-fall*Math.max(0,Math.min(1,s/L)),c=moving?"#6f7170":"#a5a29a",pale=own.tiles?"#c6c8c4":style==="post"?"#d6d4cc":"#b8b4aa",mark=own.tiles?3:0;
    for(let i=0;i<n;i++){const s0=L*i/n,s1=L*(i+1)/n,y0=top[1]-fall*i/n,y1=top[1]-fall*(i+1)/n;quad(solid,PAINT,c,[P(s0,y1,-half),P(s1,y1,-half),P(s1,y1,half),P(s0,y1,half)]);quad(solid,PAINT,"#8d8a83",[P(s0,y0,-half),P(s0,y1,-half),P(s0,y1,half),P(s0,y0,half)]);
      if(own.bare)quad(solid,PAINT,"#c9a93e",[P(s0-.07,y0+.006,-half),P(s0,y0+.006,-half),P(s0,y0+.006,half),P(s0-.07,y0+.006,half)]);}
    const low=s=>Math.max(foot[1]-(own.bare?.8:0),Y(s)-.6);
    for(const k of [-1,1]){
      const u=k*(half+.1),rise=moving?.95:own.wall;if(own.bare)continue;
      const N=own.stepped&&!moving?Math.max(3,Math.round(L/1.7)):1;
      for(let i=0;i<N;i++){const s0=L*i/N,s1=L*(i+1)/N,y0=N>1?Y(s0)+rise:Y(s0)+rise,y1=N>1?y0:Y(s1)+rise;
        for(const w of [-.09,.09])quad(solid,PAINT,pale,[P(s0,y0,u+w),P(s1,y1,u+w),P(s1,low(s1),u+w),P(s0,low(s0),u+w)],[[s0,y0],[s1,y1],[s1,low(s1)],[s0,low(s0)]],mark);
        quad(solid,moving?METAL:PAINT,moving?"#1d1e1f":own.cap??pale,[P(s0,y0,u-.09),P(s0,y0,u+.09),P(s1,y1,u+.09),P(s1,y1,u-.09)]);
        quad(solid,PAINT,pale,[P(s1,y1,u-.09),P(s1,y1,u+.09),P(s1,Math.max(foot[1],Y(s1)-.05),u+.09),P(s1,Math.max(foot[1],Y(s1)-.05),u-.09)]);}
      if(own.rail&&!moving){const g=own.hand??own.rail;quad(solid,BARS,own.rail,[P(0,top[1]+.16,u),P(L,foot[1]+.16,u),P(L,foot[1]+1,u),P(0,top[1]+1,u)],[[0,.16],[L,.16],[L,1],[0,1]]);for(const d of [-.04,.04])quad(solid,METAL,g,[P(0,top[1]+1.08,u+d),P(L,foot[1]+1.08,u+d),P(L,foot[1]+1,u+d),P(0,top[1]+1,u+d)]);quad(solid,METAL,g,[P(0,top[1]+1.08,u-.04),P(0,top[1]+1.08,u+.04),P(L,foot[1]+1.08,u+.04),P(L,foot[1]+1.08,u-.04)]);}
    }
    quad(solid,PAINT,"#a09d94",[P(0,low(0),-half),P(L,low(L),-half),P(L,low(L),half),P(0,low(0),half)],null,2);
    if(own.bare)for(const k of [-1,1]){const u=k*(half+.14),edge=[[-.5,top[1]],[0,top[1]],[L,foot[1]],[L+.2,foot[1]]];for(let i=1;i<edge.length;i++){const [a,b]=[edge[i-1],edge[i]];for(const w of [-.12,.12])quad(solid,PAINT,"#aeb0ad",[P(a[0],a[1]+1.05,u+w),P(b[0],b[1]+1.05,u+w),P(b[0],b[1]-.8,u+w),P(a[0],a[1]-.8,u+w)]);quad(solid,PAINT,"#aeb0ad",[P(a[0],a[1]+1.05,u-.12),P(b[0],b[1]+1.05,u-.12),P(b[0],b[1]+1.05,u+.12),P(a[0],a[1]+1.05,u+.12)]);
      for(const [y,w] of [[.92,.05],[.86,.05]])quad(solid,METAL,"#8d908f",[P(a[0],a[1]+y,u-k*.16),P(b[0],b[1]+y,u-k*.16),P(b[0],b[1]+y,u-k*(.16+w)),P(a[0],a[1]+y,u-k*(.16+w))]);}
      for(const e of [-.5,L+.2]){const y=e<0?top[1]:foot[1];quad(solid,PAINT,"#aeb0ad",[P(e,y+1.05,u-.12),P(e,y+1.05,u+.12),P(e,y-.8,u+.12),P(e,y-.8,u-.12)]);}}
    const roof=own.roof;if(!roof)return;
    const [u0,u1]=cover??[-half-.5,half+.5],v=2.75,flat=roof.flat??0,line=[[-gap-.1,top[1]+v],[flat,top[1]+v],[L+.3,foot[1]+v+(flat?.25:0)]].filter((p,i,all)=>!i||p[0]-all[i-1][0]>.05);
    if(roof.glass){for(let i=1;i<line.length;i++){const [a,b]=[line[i-1],line[i]];quad(glass,GLASS,"#8fbcae",[P(a[0],a[1],u0),P(b[0],b[1],u0),P(b[0],b[1],u1),P(a[0],a[1],u1)],[[a[0],0],[b[0],0],[b[0],u1-u0],[a[0],u1-u0]],1.3);}
      for(let s=.3;s<L;s+=1.3){const q={...o,x:o.x+tx*s,z:o.z+tz*s,y:Y(s)};rib({...q,y:q.y+v-.02},[u0,0],[u1,0],.08,.2,.2,"#33393a",METAL);}
      for(const k of [-1,1])for(const u of [k*(half+.1)]){for(const f of [.04,.5,.96])post({...o,x:o.x+tx*L*f,z:o.z+tz*L*f,y:Y(L*f)},u,.9,v-.15,.08,"#33393a",{n:8});}
    }else{const T0=roof.thick,lip=roof.lip??0;for(let i=1;i<line.length;i++){const [a,b]=[line[i-1],line[i]],R=(d,u)=>[P(a[0],a[1]+d,u),P(b[0],b[1]+d,u)];
        const face=(d0,w0,d1,w1,m)=>{const [p,q]=R(d0,w0),[r1,t]=R(d1,w1);quad(solid,PAINT,roof.colour,[p,q,t,r1],null,m);};face(T0,u0,T0,u1,1);face(0,u0,0,u1,2);for(const u of [u0,u1])face(-lip*.4,u,T0+lip*.6,u,0);}
      for(const [s,y] of [line[0],line.at(-1)])quad(solid,PAINT,roof.colour,[P(s,y,u0),P(s,y,u1),P(s,y+T0,u1),P(s,y+T0,u0)]);
      for(const f of style==="post"?[.5,.97]:[.03,.5,.97])for(const u of [u0+.38,u1-.38]){const s=L*f,y=Y(s),hi=s<flat?top[1]+v:line.at(-2)[1]+(line.at(-1)[1]-line.at(-2)[1])*(s-line.at(-2)[0])/(line.at(-1)[0]-line.at(-2)[0]);post({...o,x:o.x+tx*s,z:o.z+tz*s,y},u,cover?-y+foot[1]:0,hi-y,cover?.16:.08,cover?"#d6d4cc":own.post??"#a9aaa6",{n:cover?12:6,kind:cover?PAINT:METAL});}}
  }
  // The floor between a bridge and the heads of its stairs, with a railing along what is left open.
  // One set out by hand where two bridges meet at a corner has a roof of its own, on posts from the street.
  function landing({y,ring,rails,style,roof,posts}){
    const pale=style==="world-wide"?"#c6c8c4":style==="post"?"#d6d4cc":"#b8b4aa",own=STAIRS[style],pts=ring.map(p=>new T.Vector2(...p));
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(pts,[]))for(const [v,kind,colour,m] of [[-.016,FLOOR,"#8a8986",0],[-.6,PAINT,pale,2]]){const q=[a,b,c,c].map(k=>[ring[k][0],y+v,ring[k][1]]);quad(solid,kind,colour,q,q.map(e=>[e[0],e[2]]),m);}
    ring.forEach((p,i)=>{const q=ring[(i+1)%ring.length];quad(solid,PAINT,pale,[[p[0],y-.016,p[1]],[q[0],y-.016,q[1]],[q[0],y-.6,q[1]],[p[0],y-.6,p[1]]]);});
    for(const [x0,z0,x1,z1] of rails){const st=stations([[x0,y,z0],[x1,y,z1]]);if(own.tiles||own.stepped){sweep(st,PAINT,pale,rect(-.09,.09,-.02,.98));sweep(st,PAINT,own.cap,rect(-.11,.11,.98,1.03));}else bars(st,0,own.rail);if(own.hand)sweep(st,METAL,own.hand,rect(-.03,.03,1.06,1.16));}
    for(const [x,z,r=.06] of posts??[])post({x,y:0,z,tx:1,tz:0,nx:0,nz:1,s:0},0,r>.15?0:y,r>.15||!roof?y-.6:y+roof.at,r,r>.15?"#b3ae9f":own.post??"#a9aaa6",{n:r>.15?18:4,kind:r>.15?PAINT:METAL});
    if(roof){const {at:v,thick:t=.26,colour,under}=roof;for(const [a,b,c] of T.ShapeUtils.triangulateShape(pts,[]))for(const [d,tone,m] of [[v+t,colour,1],[v,under??colour,2]]){const q=[a,b,c,c].map(k=>[ring[k][0],y+d,ring[k][1]]);quad(solid,PAINT,tone,q,q.map(e=>[e[0],e[2]]),m);}
      ring.forEach((p,i)=>{const q=ring[(i+1)%ring.length];quad(solid,PAINT,colour,[[p[0],y+v,p[1]],[q[0],y+v,q[1]],[q[0],y+v+t,q[1]],[p[0],y+v+t,p[1]]]);});}
  }
  // A railing across a bridge that ends in the open.
  function across([kind,y,x0,z0,x1,z1]){const st=stations([[x0,y,z0],[x1,y,z1]]);if(["world-wide","ifc-pier","mall-link","four-seasons"].includes(kind))blades(st,0,{lean:0});else if(kind==="chater")sweep(st,PAINT,"#cfccc3",rect(-.12,.12,-.02,1.05));else bars(st,0,kind==="plain"?"#6d6a65":undefined);}
  // A lift: white frame, green glass front, and a roofed landing on thin posts from the bridge (2022 photographs at the
  // Rumsey Street stair; the one at Exchange Square is known only as a small white tower beside the walkway, 2025).
  // `frame`, `glass` and `strips` (two louvred strips up every side) for one that a photograph shows in other colours.
  function lift({at:[x,y,z],from,frame="#d9d8d2",glass="#5f8a7c",strips}){
    const turn=Math.atan2(z-from[1],x-from[0]);
    const o={x,y:0,z,tx:Math.cos(turn),tz:Math.sin(turn),nx:-Math.sin(turn),nz:Math.cos(turn),s:0},box3=(kind,c,u0,u1,v0,v1,w0,w1)=>{const P=(u,v,w)=>[x+o.nx*u+o.tx*w,v,z+o.nz*u+o.tz*w];for(const w of [w0,w1])quad(solid,kind,c,[P(u0,v0,w),P(u1,v0,w),P(u1,v1,w),P(u0,v1,w)]);for(const u of [u0,u1])quad(solid,kind,c,[P(u,v0,w0),P(u,v0,w1),P(u,v1,w1),P(u,v1,w0)]);quad(solid,kind,c,[P(u0,v1,w0),P(u1,v1,w0),P(u1,v1,w1),P(u0,v1,w1)]);};
    const top=y+4.1;box3(METAL,glass,-1.05,1.05,0,top-.3,-1.05,1.05);box3(PAINT,"#d9d8d2",-1.3,1.3,top-.3,top,-1.3,1.3);
    for(const u of [-1.12,1.12])for(const w of [-1.12,1.12])box3(PAINT,frame,u-.14,u+.14,0,top-.3,w-.14,w+.14);box3(PAINT,frame,-1.12,1.12,y-.35,y+.05,-1.12,1.12);if(strips){for(const u of [-.45,.45])for(let v=.15;v<top-.4;v+=.16){box3(PAINT,strips,u-.1,u+.1,v,v+.09,-1.16,1.16);box3(PAINT,strips,-1.16,1.16,v,v+.09,u-.1,u+.1);}for(let v=1.6;v<top-.6;v+=1.6)box3(PAINT,frame,-1.1,1.1,v,v+.14,-1.1,1.1);}
    for(const v of [0,y+.02])box3(METAL,"#a9acab",-.6,.6,v,v+2.15,-1.13,1.13);
    const d=Math.hypot(x-from[0],z-from[1])-1.26;if(d<.3)return;const st=stations([[from[0],y,from[1]],[x-o.tx*1.26,y,z-o.tz*1.26]]);
    sweep(st,FLOOR,"#8a8986",[[-1.2,0],[1.2,0]],{open:true,mark:0});sweep(st,PAINT,"#d9d8d2",rect(-1.4,1.4,-.4,-.005));sweep(st,PAINT,"#d9d8d2",rect(-1.7,1.7,2.95,3.12));for(const k of [-1,1]){bars(st,k*1.25,"#8d8f8d");for(const s of [.25,.92])post(between(st,d*s),k*1.35,0,2.95,.06,"#b9bbb8",{n:8});}
  }

  const traces=[];
  for(const b of D.bridges){const st=stations(b.line);KINDS[b.kind](b,st);for(const d of b.doors??[])door(st,...d);traces.push({name:b.name,kind:b.kind,half:b.half,trace:st.map(o=>[o.x,o.y,o.z]),columns:b.columns.map(([s,u])=>{const o=between(st,s),p=at(o,u,0);return [p[0],p[2]];})});}
  D.stairs.forEach(stair);D.landings.forEach(landing);D.rails.forEach(across);D.lifts.forEach(lift);

  // ---- Material: weathered concrete, granite, bars drawn as a pattern, leaves; all in metres. ----
  const uniforms={hkBox:{value:new T.Vector4(...box)},hkFade:{value:fade},hkIn:{value:1}};
  function material(clear){
    const m=new T.MeshStandardMaterial({color:"#ffffff",vertexColors:true,roughness:clear?.12:.85,metalness:0,side:T.DoubleSide,transparent:clear,depthWrite:!clear,opacity:1,
      ...(clear?{}:{alphaToCoverage:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.ZeroFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor})});
    m.customProgramCacheKey=()=>"hk-walkway-"+clear;
    m.onBeforeCompile=s=>{
      Object.assign(s.uniforms,uniforms);
      s.vertexShader="attribute vec4 way;varying vec4 vWay;varying vec3 vAt;\n"+s.vertexShader.replace("#include <project_vertex>","vWay=way;vAt=position;\n#include <project_vertex>");
      s.fragmentShader=`varying vec4 vWay;varying vec3 vAt;uniform vec4 hkBox;uniform float hkFade,hkIn;
        float h1(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
        float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
        float n3(vec2 p){return .5*n1(p)+.3*n1(p*2.7+9.)+.2*n1(p*6.1+31.);}
        float hkFar(){vec2 d=min(vAt.xz-hkBox.xy,hkBox.zw-vAt.xz);float a=smoothstep(0.,hkFade,min(d.x,d.y))*hkIn;return a<=0.?0.:a>=1.?1.:clamp(a+(fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453)-.5)*.24,0.,1.);}
        float joint(vec2 p,vec2 q,float w){vec2 f=abs(fract(p/q)-.5)*q,a=fwidth(p),d=q*.5-f;return max((1.-smoothstep(w,w+a.x,d.x))*smoothstep(.6,.1,a.x/q.x),(1.-smoothstep(w,w+a.y,d.y))*smoothstep(.6,.1,a.y/q.y));}
        vec4 walkway(vec3 c,out float rough){
          vec2 p=vWay.xy;float k=vWay.z,mark=vWay.w,px=max(fwidth(vAt.x)+fwidth(vAt.z),fwidth(vAt.y)),near=smoothstep(.14,.01,px),cover=1.;rough=.85;
          float broad=n3(vAt.xz*.21+vAt.y),fine=mix(.5,h1(floor((vAt.xz+vAt.yy)*70.)),near);
          if(k<.5){ // concrete: rain runs down upright faces, growth settles on what faces the sky
            vec2 q=vec2(vAt.x+vAt.z,vAt.y);float run=n1(vec2(q.x*2.3,q.y*.18))*n1(vec2(q.x*7.1,q.y*.4+4.)),up=step(.5,mark)*step(mark,1.5),below=step(1.5,mark)*step(mark,2.5);
            c*=.86+.26*broad;c*=1.-.42*run*(1.-up)*(1.-below);if(mark>2.5)c*=1.-.3*joint(p,vec2(.2),.004);c=mix(c,c*vec3(.70,.78,.60),up*smoothstep(.42,.72,n3(vAt.xz*.55+7.))*.6);c*=.96+.08*fine;c=mix(c,c*vec3(1.75,1.62,1.45),below);}
          else if(k<1.5){rough=.62;
            if(mark>2.5){rough=.42;vec2 f=fract(p/.09)-.5;float w=fwidth(p.x)/.09;c*=1.+mix(.55*(1.-smoothstep(.2,.32,length(f)))-.12,0.,smoothstep(.2,.6,w));c*=1.-.3*joint(p,vec2(1.),.004);}
            else if(mark>1.5){c*=1.-.45*joint(p,vec2(.2,1.2),.006);c*=.9+.2*mix(.5,h1(floor(p/vec2(.2,1.2))),near);}
            else if(mark>.5){vec2 q=vec2(p.x+p.y,p.x-p.y)*.7071,cell=floor(q/.9);float t=h1(cell);c=mix(c*mix(.62,1.18,step(.36,t)*.6+step(.7,t)*.4),c*.93,smoothstep(.05,.5,px));c*=1.-.4*joint(q,vec2(.9),.006);}
            else c*=1.-.3*joint(p,vec2(.6),.005);
            c*=.86+.28*broad;}
          else if(k<2.5&&mark>.01){ // a net of thin cable: rhombs a little wider than high, almost straight between small square clips (2024-04); the mark is the width of one
            vec2 q=vec2(p.x,p.y*1.35)/mark,g=vec2(q.x+q.y,q.x-q.y);g+=.018*sin(6.2832*g.yx);vec2 e=max(fwidth(g),vec2(.0001)),d=.5-abs(fract(g)-.5),l=1.-smoothstep(vec2(.007),vec2(.007)+e,d);vec2 b=vec2(d.x+d.y,abs(d.x-d.y))*.7071;float n=1.-smoothstep(.034,.034+e.x,max(b.x,b.y));
            cover=mix(max(max(l.x,l.y),n),.13,smoothstep(.12,.45,max(e.x,e.y)));rough=.6;}
          else if(k<2.5){ // bars every 13 cm; from far off, as much cover as they give
            float w=max(fwidth(p.x),.0001),d=abs(fract(p.x/.13)-.5)*.13,line=1.-smoothstep(.016-w*.5,.016+w*.5,d);cover=mix(line,.3,smoothstep(.04,.1,w));rough=.5;}
          else if(k<3.5){c*=.65+.7*n3(vAt.xz*2.3+vAt.y*2.);rough=.6;
            if(mark>.5){vec2 i=floor(p),f=fract(p)-.5;float t=(h1(i+mark)-.5)*2.4,co=cos(t),si=sin(t);f=vec2(co*f.x-si*f.y,si*f.x+co*f.y);float d=abs(f.x)*1.0+f.y*f.y*3.2*(1.+f.x),w=max(fwidth(d),.001);
              cover=mix(1.-smoothstep(.40-w,.40,d),.62,smoothstep(.25,.7,w));c*=.8+.45*h1(i+mark*1.7);c*=1.-.25*(1.-smoothstep(.0,.05,abs(f.y)))*near;}}
          else if(k<4.5){rough=.42;c*=.92+.14*broad;c*=mix(vec3(1.),vec3(1.9,1.8,1.66),step(1.5,mark));}
          else if(k>5.5){rough=1.;}
          else{ // glass: seams, dust along them
            float w=max(fwidth(p.x),.0001),seam=(1.-smoothstep(.02,.02+w,abs(fract(p.x/mark+.5)-.5)*mark))*smoothstep(.5,.1,w/mark);
            rough=.1;cover=mix(.4+.18*n3(vAt.xz*.8),.75,seam);c*=1.-.35*seam;}
          return vec4(c,cover);
        }
        `+s.fragmentShader
        .replace("#include <color_fragment>",`float hkRough;vec4 hkWay=walkway(vColor,hkRough);diffuseColor.rgb=hkWay.rgb;diffuseColor.a=hkWay.a*hkFar();if(diffuseColor.a<.02)discard;`)
        .replace("#include <roughnessmap_fragment>","float roughnessFactor=hkRough;")
        .replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\nif(vWay.z>5.5)totalEmissiveRadiance=mix(vec3(1.,.90,.72)*1.1,vColor*.8,vWay.w);");
    };
    return m;
  }
  for(const [s,clear] of [[solid,false],[glass,true]]){
    if(!s.index.length)continue;
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(s.pos,3));g.setAttribute("color",new T.Float32BufferAttribute(s.col,3));g.setAttribute("way",new T.Float32BufferAttribute(s.way,4));g.setIndex(s.index);g.computeVertexNormals();for(const [i,...n] of s.round)g.attributes.normal.setXYZ(i,...n);
    for(const k in s)s[k].length=0;   // copied into the mesh; the materials would keep these alive
    const o=new T.Mesh(g,material(clear));o.name=clear?"walkway-glass":"walkways";o.castShadow=o.receiveShadow=!clear;if(clear)o.renderOrder=3;root.add(o);
  }
  root.userData.show=t=>{uniforms.hkIn.value=t;root.visible=t>0;};
  root.userData.bridges=traces;
  return root;
};
