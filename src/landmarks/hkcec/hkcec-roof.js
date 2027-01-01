// The roof: an arch to the harbour, two main fields, two side wings below them. Top and underside are 1 m apart; the
// colour fields are cut into the surface, so the borders stay sharp at any distance.
(window.HKCEC_WING=window.HKCEC_WING||{}).roof=K=>{
  const{W,m,far,shell:g}=K,D=W.shells,thick=1,{line}=K;
  const spline=(v,t,n,get)=>{const u=Math.min(1,Math.max(0,t))*(n-3),k=Math.min(Math.floor(u),n-4),f=u-k;return get(k)*(1-f)**3/6+get(k+1)*(3*f**3-6*f*f+4)/6+get(k+2)*(-3*f**3+3*f*f+3*f+1)/6+get(k+3)*f**3/6;};
  const{across,along,slope}=D.bow;
  const bow=(x,z)=>spline(0,(x-slope*z+46)/90,across.length,i=>across[i])+spline(0,(z+16)/162,along.length,i=>along[i]);
  const field=q=>{const nt=q.y.length/q.ns;return(s,t)=>{
    const u=Math.min(1,Math.max(0,s))*(q.bulge.length-1),i=Math.min(Math.floor(u),q.bulge.length-2),b=(q.bulge[i]+(q.bulge[i+1]-q.bulge[i])*(u-i))*Math.max(0,1-t/.25)**2;
    const x=line(q.inner,t,0,1)*(1-s)+line(q.outer,t,0,1)*s,z=line(q.inner,t,0,2)*(1-s)+line(q.outer,t,0,2)*s+b;
    return[x,spline(0,t,nt,r=>spline(0,s,q.ns,c=>q.y[r*q.ns+c])),z];};};
  const fields={};for(const k of["mainEast","mainWest","east","west"])fields[k]=field(D[k]);
  // Height of a field above a point of the plan.
  const seeds={};for(const k in fields){seeds[k]=[];for(let i=0;i<=12;i++)for(let j=0;j<=40;j++)seeds[k].push([i/12,j/40,...fields[k](i/12,j/40)]);}
  const height=(k,x,z)=>{
    let best,d=1e9;for(const q of seeds[k]){const e=(q[2]-x)**2+(q[4]-z)**2;if(e<d){d=e;best=q;}}
    let[s,t]=best;const f=fields[k],c=v=>Math.min(1,Math.max(0,v));
    for(let i=0;i<8;i++){const p=f(s,t),e=.004,a=f(c(s+e),t),b=f(s,c(t+e)),da=c(s+e)-s||1e-9,db=c(t+e)-t||1e-9,a0=da>1e-6?a:f(s-e,t),b0=db>1e-6?b:f(s,t-e),sa=da>1e-6?da:-e,sb=db>1e-6?db:-e;
      const xs=(a0[0]-p[0])/sa,zs=(a0[2]-p[2])/sa,xt=(b0[0]-p[0])/sb,zt=(b0[2]-p[2])/sb,det=xs*zt-zs*xt;if(Math.abs(det)<1e-6)break;
      const dx=x-p[0],dz=z-p[2];s=c(s+(dx*zt-dz*xt)/det);t=c(t+(xs*dz-zs*dx)/det);}
    return f(s,t)[1];};
  K.top={bow,...Object.fromEntries(Object.keys(fields).map(k=>[k,(x,z)=>height(k,x,z)]))};
  K.under=Object.fromEntries(Object.entries(K.top).map(([k,f])=>[k,(x,z)=>f(x,z)-thick+.04]));

  // rows of [x,y,z,nx,ny,nz]; `cols` gives the material between neighbours, null leaves it open.
  const low=(p,h=thick)=>[p[0],p[1]-h,p[2]],LIP=.55;
  const sheet=(rows,cols,turn,deep=()=>thick)=>{
    for(let j=1;j<rows.length;j++)for(let i=1;i<rows[j].length;i++){
      let k=cols[i-1];if(k===null)continue;const[a,b,c,d]=[rows[j-1][i-1],rows[j-1][i],rows[j][i],rows[j][i-1]];
      const top=k,n=q=>q.slice(3,6),neg=q=>q.slice(3,6).map(v=>-v),uv=q=>q.length>6?[q[6],q[7]]:[q[0],q[2]];
      if(turn)K.quad(top,a,b,c,d,[a,b,c,d].map(uv),g,[a,b,c,d].map(n));else K.quad(top,a,d,c,b,[a,d,c,b].map(uv),g,[a,d,c,b].map(n));
      const[e,f,h,q]=[a,b,c,d].map((p,o)=>low(p,deep(o===0||o===3?i-1:i)));
      if(turn)K.quad(m.soffit,e,q,h,f,[a,d,c,b].map(uv),g,[a,d,c,b].map(neg));else K.quad(m.soffit,e,f,h,q,[a,b,c,d].map(uv),g,[a,b,c,d].map(neg));
    }};
  // The rounded edge: a light upper lip and a dark lower half, set back a little.
  const edge=(pts,turn,h=thick)=>{const lip=h*.62;
    // Close by it is a true half-round, in lengths of sheet.
    if(!far){const P=[[0,0],[.16,.02],[.27,.13],[.3,.3],[.24,.48],[.1,.62]].map(([a,b])=>[a*h*1.25,b*h]),q=turn?[...pts].reverse():pts,o=K.out(q.map(p=>[p[0],p[2]]),1).map((p,i)=>[p[0]-q[i][0],p[1]-q[i][2]]).map(v=>{const l=Math.hypot(...v)||1;return[v[0]/l,v[1]/l];});let u=0;
      for(let i=1;i<q.length;i++){const l=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1],q[i][2]-q[i-1][2]);if(l<.01)continue;
        for(let j=1;j<P.length;j++){const at=(n,[a,b])=>[q[n][0]+o[n][0]*a,q[n][1]-b,q[n][2]+o[n][1]*a],N=(n,[a,b])=>{const c=a/h/.38,d=(.3-b/h)/.3,l=Math.hypot(c,d)||1;return[o[n][0]*c/l,d/l,o[n][1]*c/l];};
          K.quad(m.rim,at(i-1,P[j]),at(i,P[j]),at(i,P[j-1]),at(i-1,P[j-1]),[[u,j*.2],[u+l,j*.2],[u+l,j*.2-.2],[u,j*.2-.2]],g,[N(i-1,P[j]),N(i,P[j]),N(i,P[j-1]),N(i-1,P[j-1])]);}
        const d=(n,y)=>[q[n][0],q[n][1]-y,q[n][2]];K.quad(m.soffit,d(i-1,h),d(i,h),d(i,lip),d(i-1,lip),undefined,g);u+=l;}
      return;}for(let i=1;i<pts.length;i++){const[a,b]=turn?[pts[i],pts[i-1]]:[pts[i-1],pts[i]],d=(p,y)=>[p[0],p[1]-y,p[2]];K.quad(m.rim,d(a,lip),d(b,lip),b,a,undefined,g);K.quad(m.soffit,d(a,h),d(b,h),d(b,lip),d(a,lip),undefined,g);}};
  const normal=(f,s,t)=>{const e=.004,c=v=>Math.min(1,Math.max(0,v)),a=f(c(s-e),t),b=f(c(s+e),t),p=f(s,c(t-e)),q=f(s,c(t+e)),u=[0,1,2].map(i=>b[i]-a[i]),v=[0,1,2].map(i=>q[i]-p[i]);
    let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)*(n[1]<0?-1:1)||1;return n.map(w=>w/l);};

  // ---- the arch. Rows cross it at z = d + slope·c, so they stand square to its axis.
  const B=D.bow,rim=B.rim,tip=rim.reduce((a,b)=>b[1]>a[1]?b:a)[1],half=rim.findIndex(p=>p[1]===tip),rimE=rim.slice(0,half+1),rimW=rim.slice(half).reverse();
  const limit=(side,z)=>side<0?(z<104.3?line(B.left,z):line([B.left.at(-1),...rimE.slice(1)],z)):(z<108.3?line(B.right,z):line([B.right.at(-1),...rimW.slice(1)],z));
  const cream={"-1":[[-3.2,-14.3],[-39.4,66.8],[-38,78.8],[-34,92],[-28,102.8],[-20,112],[-15.4,113.8]],"1":[[3.2,-14.3],[33.8,61.4],[32,74.8],[28,88],[20.7,100],[12,110.8],[5.3,114.8]]};
  const curl={"-1":[[-9,104],[-10.7,106.8],[-12,111.5],[-15.4,113.8]],"1":[[-.5,106],[-1,109.5],[1.3,113.5],[5.3,114.8]]};
  const holes=side=>{const o=[];for(const s of D.slots[side<0?"east":"west"]){o.push([s[0][1]+.01*side,s[0][0]-.01,1],...s.map(p=>[p[1],p[0],0]),[s.at(-1)[1],s.at(-1)[0]+.01,1]);}return o;};
  const slotA={},slotB={};for(const side of[-1,1]){const S=D.slots[side<0?"east":"west"];
    // Between two openings both lines run together, so nothing is left out there.
    slotA[side]=[];slotB[side]=[];for(const s of S){const mid=p=>(p[1]+p[2])/2,a=s[0],b=s.at(-1);for(const[L,i]of[[slotA[side],1],[slotB[side],2]])L.push([mid(a),a[0]-.02],...s.map(p=>[p[i],p[0]]),[mid(b),b[0]+.02]);}}
  const ridge=[-4.3,5.6],stepZ=far?3:1.5,zs=new Set([-14.3,tip-.02]);
  for(let z=-12;z<100;z+=stepZ)zs.add(z);for(let z=100;z<tip-.4;z+=far?2:.5)zs.add(z);
  for(const S of Object.values(D.slots))for(const s of S){for(const p of s)zs.add(p[0]);zs.add(s[0][0]-.02);zs.add(s.at(-1)[0]+.02);}
  const seams=[[18.6,19.3],[45.6,46.3],[72.6,73.3],[95.4,96.1]];for(const s of seams)s.forEach(z=>zs.add(z));
  const rowsZ=[...zs].sort((a,b)=>a-b).filter((z,i,a)=>!i||z-a[i-1]>.015);
  const np=(x,z)=>{const e=.2,a=(bow(x+e,z)-bow(x-e,z))/(2*e),b=(bow(x,z+e)-bow(x,z-e))/(2*e),l=Math.hypot(a,1,b);return[x,bow(x,z),z,-a/l,1/l,-b/l];};
  const n1=far?2:4,n2=far?5:10,rows=rowsZ.map(z=>{
    const L=limit(-1,z),R=limit(1,z),c=v=>Math.min(R,Math.max(L,v)),rl=c(ridge[0]+slope*z),rr=c(ridge[1]+slope*z);
    const part=side=>{const E=side<0?L:R,mid=side<0?rl:rr,in_=(v,a,b)=>side<0?Math.min(b,Math.max(a,v)):Math.max(b,Math.min(a,v));
      const A=in_(z<slotA[side][0][1]?E-side*2.6:line(slotA[side],z),E,mid),Bq=in_(z<slotB[side][0][1]?E-side*2.6:line(slotB[side],z),A,mid);
      const last=cream[side].at(-1)[1],o=in_(z>last?curl[side].at(-1)[0]:line(cream[side],z),E,mid),i=z<curl[side][0][1]?mid:in_(z>last?curl[side].at(-1)[0]:line(curl[side],z),o,mid);
      const inner=z<100?in_(o,E,mid):in_(o,Bq,mid),low=z<100;
      // edge, slot outer, slot inner, cream outer, cream inner, ridge
      const q=low?[E,E+(inner-E)*.34,E+(inner-E)*.67,inner,i,mid]:[E,A,Bq,inner,in_(i,inner,mid),mid],v=[];
      const add=(a,b,n)=>{for(let k=0;k<n;k++)v.push(a+(b-a)*k/n);};add(q[0],q[1],n1);add(q[1],q[2],1);add(q[2],q[3],n1);add(q[3],q[4],n2);add(q[4],q[5],1);v.push(q[5]);return v;};
    const e=part(-1),w=part(1).reverse(),mids=[];for(let k=1;k<(far?2:4);k++)mids.push(rl+(rr-rl)*k/(far?2:4));
    const xs=[...e,...mids,...w];return Object.assign(xs.map(x=>np(x,z)),{z});});
  const half1=[...Array(n1).fill(m.grey),"slot",...Array(n1).fill(m.grey),...Array(n2).fill(m.cream),m.grey],cols=[...half1,...Array(far?2:4).fill(m.grey),...[...half1].reverse()];
  const open=j=>{const z=(rows[j-1].z+rows[j].z)/2;return side=>D.slots[side<0?"east":"west"].some(s=>z>s[0][0]&&z<s.at(-1)[0]);};
  for(let j=1;j<rows.length;j++){const o=open(j),z=(rows[j-1].z+rows[j].z)/2,dark=seams.some(s=>z>s[0]&&z<s[1]);
    sheet([rows[j-1],rows[j]],cols.map((k,i)=>k==="slot"?(o(i<cols.length/2?-1:1)?null:m.grey):dark&&k===m.cream?m.seam:k),false,rows[j].z>103?i=>Math.min(i,cols.length-i)<=n1+1?LIP:thick:undefined);}
  // The sides of the openings.
  for(const side of[-1,1])for(const s of D.slots[side<0?"east":"west"]){const ring=[...s.map(p=>[p[1],p[0]]),...[...s].reverse().map(p=>[p[2],p[0]])];
    ring.forEach((a,i)=>{const b=ring[(i+1)%ring.length],p=[a[0],bow(...a),a[1]],q=[b[0],bow(...b),b[1]];if(side<0)K.quad(m.soffit,low(p,1.25),low(q,1.25),q,p,undefined,g);else K.quad(m.soffit,low(q,1.25),low(p,1.25),p,q,undefined,g);});}
  // Four slanting struts divide each long opening in five.
  for(const[side,key]of[[-1,"east"],[1,"west"]])for(const z of D.braces[key]){const s=D.slots[key][0],o=v=>line(s,v,0,1),n=v=>line(s,v,0,2),P=(x,v,y)=>[x,bow(x,v)-y,v],q=[[o(z+.1),z+.1],[o(z+.95),z+.95],[n(z-.25),z-.25],[n(z-1.1),z-1.1]];
    const[a,b,c,d]=q.map(v=>P(v[0],v[1],.14)),[e,f,h,i]=q.map(v=>P(v[0],v[1],1.2)),F=(...v)=>{if(side<0)v.reverse();K.quad(m.brace,...v,undefined,g);};F(a,d,c,b);F(e,f,h,i);F(e,a,b,f);F(i,h,c,d);}
  edge(rows.filter(r=>r.z>104).map(r=>r[0]),false,LIP);edge(rows.filter(r=>r.z>108).map(r=>r.at(-1)),true,LIP);
  {const r=rows.at(-1);edge(r,false);}

  // ---- the four fields. `marks`: lines in the plan [x,z] between the colour fields, from the inner side outwards.
  const plan=(name,side,marks,cols,counts,nt)=>{
    const f=fields[name],rowsT=[],dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),wide=dist(f(0,.5),f(1,.5));let long=0;for(let i=0;i<20;i++)long+=dist(f(.5,i/20),f(.5,i/20+.05));
    for(let j=0;j<=nt;j++){const t=j/nt,ss=[0];
      for(const[C,off=0]of marks){let a=0,b=1;const over=s=>{const p=f(s,t);return side*(p[0]-line(C,p[2]))-(typeof off==="function"?off(t):off)>0;};
        if(over(0))b=0;else if(!over(1))b=1;else for(let i=0;i<16;i++){const q=(a+b)/2;if(over(q))b=q;else a=q;}ss.push(Math.max(ss.at(-1),b));}
      ss.push(1);const v=[];for(let i=1;i<ss.length;i++)for(let k=0;k<counts[i-1];k++)v.push(ss[i-1]+(ss[i]-ss[i-1])*k/counts[i-1]);v.push(1);
      rowsT.push(v.map(s=>[...f(s,t),...normal(f,s,t),s*wide,t*long]));}
    sheet(rowsT,cols.flatMap((k,i)=>Array(counts[i]).fill(k)),side<0);
    edge(rowsT.map(r=>r.at(-1)),side>0);edge(rowsT[0],side>0);edge(rowsT.at(-1),side<0);return rowsT;};
  const nm=far?34:72,cm=far?[1,4,1,2]:[1,10,1,3];
  plan("mainEast",-1,[[[[1.7,-100],[.4,-15],[60,-14]]],[[[-40.7,-94],[-45.8,-77.4],[-49.1,-54.7],[-50,-36],[-50,-12],[-48.7,8],[-46,28],[-42.7,42.7],[-40,57.4]]],[[[-40.7,-94],[-45.8,-77.4],[-49.1,-54.7],[-50,-36],[-50,-12],[-48.7,8],[-46,28],[-42.7,42.7],[-40,57.4]],3.4]],[m.grey,m.cream,m.gutter,m.grey],cm,nm);
  plan("mainWest",1,[[[[11.7,-100],[3.2,-15],[-60,-14]]],[[[52.3,-90.8],[55.1,-74.8],[56.3,-54.7],[56,-36],[54.7,-13.4],[50.7,5.3],[45.4,28],[38,47.4],[35.5,58]]],[[[52.3,-90.8],[55.1,-74.8],[56.3,-54.7],[56,-36],[54.7,-13.4],[50.7,5.3],[45.4,28],[38,47.4],[35.5,58]],3.4]],[m.grey,m.cream,m.gutter,m.grey],cm,nm);
  const E=[[-35,-112],[-82.8,-53.4],[-82.5,-33],[-80.8,-12],[-78,9.3],[-72,37.4],[-64,61.4],[-52,85.4],[-45.4,88.5]],V=[[50,-108],[90.4,-44],[89,-32],[86.8,-17.4],[82.8,1.3],[76.1,22.7],[66.8,45.4],[54.7,68],[44.7,88.8],[35.6,93]],cs=far?[5,1,2]:[10,1,3],gut=t=>4-3*t;
  plan("east",-1,[[E],[E,gut]],[m.cream,m.gutter,m.grey],cs,nm);
  plan("west",1,[[V],[V,gut]],[m.cream,m.gutter,m.grey],cs,nm);

  // ---- skylights: a raised glazed strip lying on the roof.
  const strip=(f,a,b,w)=>{const d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d),n=far?4:10,q=[-d[1]/l*w/2,d[0]/l*w/2],P=(t,s,y)=>{const x=a[0]+d[0]*t+q[0]*s,z=a[1]+d[1]*t+q[1]*s;return[x,f(x,z)+y,z];};
    for(let i=0;i<n;i++){const s=i/n,e=(i+1)/n,A=P(s,-1,.3),B=P(e,-1,.3),C=P(e,1,.3),H=P(s,1,.3),uv=[[0,s*l],[0,e*l],[w,e*l],[w,s*l]];
      K.quad(m.skylight,H,C,B,A,[uv[3],uv[2],uv[1],uv[0]],g);
      for(const s1 of[-1,1]){const p=P(s,s1*1.08,.34),r=P(e,s1*1.08,.34),p0=P(s,s1*1.08,-.05),r0=P(e,s1*1.08,-.05);if(s1<0)K.quad(m.skyframe,r0,p0,p,r,undefined,g);else K.quad(m.skyframe,p0,r0,r,p,undefined,g);const pi=P(s,s1*.96,.34),ri=P(e,s1*.96,.34);if(s1<0)K.quad(m.skyframe,p,pi,ri,r,undefined,g);else K.quad(m.skyframe,p,r,ri,pi,undefined,g);}}
    for(const[t,s]of[[0,1],[1,-1]]){const A=P(t,-s,-.05),B=P(t,s,-.05),C=P(t,s,.34),H=P(t,-s,.34);K.quad(m.skyframe,B,A,H,C,undefined,g);}};
  for(const[a,b]of[[[-41,-77],[-32.4,-66.3]],[[-43.8,-64],[-34.6,-53]],[[-45.8,-50.7],[-36.6,-39.4]],[[-47,-36],[-38,-25]],[[-47.4,-23.6],[-38.7,-12.3]],[[-46.7,-11],[-38.7,-.3]]])strip(K.top.mainEast,a,b,2);
  for(const[a,b]of[[[41.5,-61],[51.1,-71]],[[42.3,-48],[52.5,-58]],[[42.7,-34],[52.9,-44.6]],[[42.2,-19.8],[52.3,-30.3]],[[41.7,-7.6],[50.9,-17.4]],[[40.2,5],[48.7,-4.7]]])strip(K.top.mainWest,a,b,2);
  for(const[a,b]of[[21.8,29.6],[49,56.7],[75.8,83.8],[96.8,102.8],[104.8,110.5],[111.7,117.2]])for(const c of[-.15,1.65])strip(bow,[c+slope*a,a],[c+slope*b,b],1.35);

  // ---- the dark strip between the layers: glass from the side wing up to the main roof, light lines in it.
  const clere={east:[[-8.9,-91.5],[-35.8,-87.4],[-39.6,-83.6],[-44.3,-82.2],[-49.7,-71.4],[-56.1,-55.1],[-59.2,-43.3],[-58.4,-32.3],[-56.5,-18],[-56.5,-5.3],[-56,3.4],[-52.3,24.3],[-49,35.1],[-45.4,44.8],[-41.5,56],[-39.8,62.5]],west:[[21.5,-94.4],[33.4,-90.8],[47.5,-82.7],[50.8,-78.6],[55.2,-74.7],[59.2,-63.4],[64.2,-43.9],[65.2,-37.3],[64.3,-27.5],[59.6,-12],[58.2,1.8],[55.4,14.2],[53,22.6],[50.2,30.6],[45.6,41.2],[40.2,54.8],[34.5,63.5]]};
  // The eaves of the main roof slope back from the rim to the head of that glass.
  const even=(C,n)=>{const q=K.along(C,99),L=q.at(-1)[2];return Array.from({length:n+1},(_,i)=>{const u=L*i/n,x=line(q,u,2,0),z=line(q,u,2,1);return[x,z,u];});};
  for(const[s,name,side]of[["east","mainEast",-1],["west","mainWest",1]]){const n=far?16:44,f=fields[name],a=even(clere[s],n),b=Array.from({length:n+1},(_,i)=>f(1,i/n)),drop=z=>line([[-95,4.6],[-50,3.6],[-10,2.6],[30,1.5],[60,.5]],z,0,1);
    const P=i=>[a[i][0],K.under[name](a[i][0],a[i][1])-drop(a[i][1]),a[i][1]],Q=i=>[b[i][0],b[i][1]-.9,b[i][2]];for(let i=1;i<=n;i++){const v=[P(i-1),P(i),Q(i),Q(i-1)],w=Math.hypot(...v[0].map((t,j)=>t-v[3][j])),uv=[[0,a[i-1][2]],[0,a[i][2]],[w,a[i][2]],[w,a[i-1][2]]];if(side>0)K.quad(m.eave,v[3],v[2],v[1],v[0],[uv[3],uv[2],uv[1],uv[0]],g);else K.quad(m.eave,v[0],v[1],v[2],v[3],uv,g);}}
  for(const s of["east","west"]){const pts=s==="east"?clere.east:[...clere.west].reverse(),main=K.under[s==="east"?"mainEast":"mainWest"],foot=(x,z)=>K.top[s](x,z)-.05;
    K.wall(m.night,pts,foot,main,{g});
    for(const f of[.2,.4,.6,.8]){const q=K.out(pts,.12),y=(x,z)=>{const a=foot(x,z),b=main(x,z);return a+(b-a)*f;};K.wall(m.pale,q,(x,z)=>y(x,z)-.1,(x,z)=>y(x,z)+.1,{g});}}
};
