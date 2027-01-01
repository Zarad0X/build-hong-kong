// One petal of 永遠盛開的紫荊花. The five are the same casting turned by 72 degrees: with one petal repeated, the tips seen in
// photographs of 2013, 2014, 2021 and 2026 agree to 2 cm. Two curves and a midline were solved from those four photographs
// together (out from the axis, sideways, up; metres, the granite drum being 1.8 m wide): the crisp rim of the outer face, and the
// inner edge of the thick lip behind it, both from the tip down one side to the foot.
((window.HKCEC_WING=window.HKCEC_WING||{}).close=window.HKCEC_WING.close||{}).petal=()=>{
  const RIM=[[1.585,0,6.82],[1.5,.17,6.765],[1.4,.285,6.66],[1.35,.345,6.5],[1.335,.325,6.4],[1.27,.4,6.445],[1.18,.53,6.435],[1.125,.61,6.33],[1.145,.61,6.18],[1.23,.525,6.03],[1.275,.49,5.92],[1.23,.55,5.8],[1.12,.64,5.66],[1.07,.65,5.48],[1.12,.59,5.28],[1.18,.51,5.1],[1.2,.42,4.95],[1.16,.35,4.8],[1,.275,4.64],[.77,.225,4.51],[.57,.215,4.41],[.42,.2,4.33]];
  const BACK=[[1.562,0,6.828],[1.4,.07,6.868],[1.2,.15,6.8],[1.1,.24,6.67],[1.12,.31,6.61],[1.06,.4,6.575],[.98,.52,6.51],[.915,.575,6.38],[.92,.53,6.23],[.965,.455,6.09],[.99,.45,5.95],[.95,.56,5.82],[.89,.635,5.65],[.91,.63,5.45],[.97,.575,5.27],[1.035,.5,5.11],[1.065,.41,4.98],[1.04,.32,4.89],[.92,.245,4.8],[.76,.25,4.718],[.6,.28,4.66],[.42,.303,4.618]];
  const MID=[[1.585,6.82],[1.49,6.69],[1.43,6.5],[1.43,6.3],[1.468,6.09],[1.506,5.89],[1.534,5.69],[1.526,5.5],[1.499,5.27],[1.436,5.085],[1.333,4.873],[1.182,4.668],[.981,4.501],[.739,4.355],[.503,4.3],[.371,4.282]];
  // By rim station (the numbers of RIM): where a line across the petal passes the middle, as a share of the midline; how high the
  // lip stands over the face beside it; how far the thickness swells out; how thick the middle is.
  const ACROSS=[0,.05,.1,.15,.2,.235,.265,.295,.33,.365,.4,.435,.475,.52,.57,.62,.67,.725,.79,.865,.94,1],
    LIP=[.1,.1,.095,.07,.02,.075,.12,.12,.08,.035,.015,.05,.07,.055,.03,.015,.005,0,0,0,0,0],
    SWELL=[.02,.05,.06,.05,.03,.05,.065,.07,.06,.05,.045,.055,.06,.055,.045,.035,.02,.01,0,0,0,0];
  const cubic=(p0,p1,p2,p3,f)=>p1+.5*f*(p2-p0+f*(2*p0-5*p1+4*p2-p3+f*(3*(p1-p2)+p3-p0)));
  // A curve through the given points; `sharp` is a corner that the curve does not round off.
  const through=(P,t,sharp=-1)=>{const n=P.length-1,i=Math.min(n-1,Math.max(0,Math.floor(t))),f=t-i,lo=i>=sharp&&sharp>=0?sharp:0,hi=i<sharp?sharp:n,q=k=>P[Math.min(hi,Math.max(lo,k))];return typeof P[0]==="number"?cubic(q(i-1),q(i),q(i+1),q(i+2),f):P[0].map((_,k)=>cubic(q(i-1)[k],q(i)[k],q(i+1)[k],q(i+2)[k],f));};
  const sm=(a,b,v)=>{const u=Math.min(1,Math.max(0,(v-a)/(b-a)));return u*u*(3-2*u);};
  // The midline as a ruler: length along it from the tip, and distance outwards from it.
  const line=[],N=240;for(let i=0;i<=N;i++)line.push(through(MID,i/N*(MID.length-1)));const len=[0];for(let i=1;i<=N;i++)len.push(len[i-1]+Math.hypot(line[i][0]-line[i-1][0],line[i][1]-line[i-1][1]));const L=len[N];
  const dir=i=>{const a=line[Math.max(0,i-3)],b=line[Math.min(N,i+3)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l];};
  const solid=(s,v,n)=>{let i=0;const w=Math.min(L,Math.max(0,v));while(i<N-1&&len[i+1]<w)i++;const f=(w-len[i])/(len[i+1]-len[i]),p=line[i],q=line[i+1],[ax,ay]=dir(i),[bx,by]=dir(i+1),tx=ax+(bx-ax)*f,ty=ay+(by-ay)*f,e=v-w;return[s,p[1]+(q[1]-p[1])*f+ty*e+tx*n,p[0]+(q[0]-p[0])*f+tx*e-ty*n];};
  const flat=([r,s,y])=>{let k=0,b=9;for(let i=0;i<=N;i++){const d=Math.hypot(line[i][0]-r,line[i][1]-y);if(d<b){b=d;k=i;}}const[tx,ty]=dir(k),q=[0,0];let v=len[k],n=0;for(let t=0;t<8;t++){[q[0],q[1]]=solid(s,v,n).slice(1);const z=y-q[0],x=r-q[1];v+=x*tx+z*ty;n+=-x*ty+z*tx;}return[s,v,n];};
  // Stations down the rim: closer where it turns.
  const T=[];for(let k=0;k<RIM.length-1;k++){const n=k<8?6:k<15?5:3;for(let j=0;j<n;j++)T.push(k+j/n);}T.push(RIM.length-1);
  const rim=T.map(t=>flat(through(RIM,t,4))),back=T.map(t=>flat(through(BACK,t,4))),lip=T.map(t=>through(LIP,t)),mid=T.map(t=>through(ACROSS,t)*L);
  const edge=T.map((t,i)=>({s:rim[i][0],v:rim[i][1],h:lip[i]}));
  // Distance to the rim and the height of the lip there, for a point of the face.
  const toRim=(s,v)=>{let w=0,h=0,d=9,o=9;const a=Math.abs(s);for(const e of edge){const q=Math.hypot(e.s-a,e.v-v),g=1/(q*q+1e-5)**2.5;w+=g;h+=g*e.h;if(q<d)d=q;const p=Math.hypot(e.s+a,e.v-v);if(p<o)o=p;}
    // Both sides count where they are near each other, under the tip: the fold there is rounded, as it is in the bronze.
    return[Math.max(0,d-.07*Math.log(1+Math.exp((d-o)/.07))),h/w];};
  const nu=48,pos=[],col=[],uv=[],ix=[],put=(p,c)=>{pos.push(...p);col.push(...c);uv.push(p[0]*1.2+.5,(p[1]-p[2]*.5)*1.2);return pos.length/3-1;};
  const grid=(rows,cols,at)=>{const g=[];for(let j=0;j<rows;j++){const r=[];for(let i=0;i<cols;i++)r.push(put(...at(i,j)));g.push(r);}for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){const a=g[j][i],b=g[j][i+1],c=g[j+1][i],d=g[j+1][i+1];ix.push(a,c,b,b,c,d);}};
  const pale=[1,1,1],deep=[.79,.5,.19],mix=(u)=>pale.map((v,i)=>v+(deep[i]-v)*u);
  // Two long grooves each side, by rim station: where they run across the half width, and how deep. One starts at the corner beside
  // the tip, one at the waist. The lines of the mesh follow them, so they stay clean.
  const AT1=[.5,.52,.58,.7,.86,.8,.62,.54,.55,.62,.65,.57,.47,.41,.37,.34,.32,.3,.3,.3,.3,.3],AT2=[.78,.79,.82,.88,.94,.91,.82,.79,.81,.86,.89,.84,.74,.66,.61,.57,.55,.55,.55,.55,.55,.55],
    DEEP1=[0,0,0,.01,.05,.05,.05,.05,.05,.05,.05,.05,.05,.046,.038,.026,.013,.004,0,0,0,0],DEEP2=[0,0,0,0,0,0,0,0,0,.012,.034,.044,.044,.04,.032,.02,.009,.002,0,0,0,0],U1=.36,U2=.66;
  const half=(u,a,b)=>{const P=[[-U1,-a],[0,0],[U1,a],[U2,b],[1,1],[1.34,1+(1-b)*.9]];let i=1;while(i<3&&u>P[i+1][0])i++;const f=(u-P[i][0])/(P[i+1][0]-P[i][0]),h=P[i+1][0]-P[i][0],m=k=>(P[k+1][1]-P[k-1][1])/(P[k+1][0]-P[k-1][0])*h,f2=f*f,f3=f2*f;return i===4?1:(2*f3-3*f2+1)*P[i][1]+(f3-2*f2+f)*m(i)+(3*f2-2*f3)*P[i+1][1]+(f3-f2)*m(i+1);};
  const groove=(u,t)=>-through(DEEP1,t)*Math.exp(-(((u-U1)/.1)**2))-through(DEEP2,t)*Math.exp(-(((u-U2)/.085)**2))-.3*through(DEEP1,t)*Math.exp(-((u/.07)**2));
  grid(T.length,nu+1,(i,j)=>{const w=i/nu*2-1,u=Math.abs(w),t=T[j],a=u===1?1:half(u,through(AT1,t),through(AT2,t)),x=a*Math.sign(w),[s0,v0,n0]=rim[j],h=lip[j],c=-.1*(1-sm(.0,.5,mid[j])),s=s0*x,v=v0+(mid[j]-v0)*(1-a*a),b=c+(n0-h-c)*a*a*(.72+.28*a*a),[d,hh]=a===1?[0,h]:toRim(s,v),f=Math.max(0,1-d/.15);
    return[solid(s,v,b+hh*f**2.3+groove(u,t)*(1-f*f)),mix(.5*sm(1.6,2.5,v)+.3*f*hh/.12+.14*Math.exp(-(((u-U1)/.07)**2))*through(DEEP1,t)/.05)];});
  // The lip: from the rim round to the inner edge, on both sides, near the foot reaching over to the next petal; then the inside.
  const nw=8,R=T.map(t=>{const[r,s,y]=through(RIM,t,4);return[s,y,r];}),B=T.map(t=>{const[r,s,y]=through(BACK,t,4);return[s,y,r];}),sub=(a,b)=>a.map((v,i)=>v-b[i]),unit=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l);},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const out=T.map((t,j)=>{const k=Math.max(1,Math.min(T.length-2,j)),e=unit(cross(sub(B[j],R[j]),sub(R[k+1],R[k-1])));return j===0?unit([0,e[1],e[2]]):e;});for(let r=0;r<4;r++)out.splice(0,out.length,...out.map((e,j)=>j&&j<out.length-1?unit(e.map((v,i)=>v*2+out[j-1][i]+out[j+1][i])):e));
  for(const side of[-1,1])grid(T.length,nw+1,(i,j)=>{const u=i/nw,w=through(SWELL,T[j])*Math.sin(Math.PI*u)**.8,p=R[j].map((v,k)=>v+(B[j][k]-v)*u+out[j][k]*w);p[0]+=(Math.max(p[0],p[2]*.7265)-p[0])*sm(19.5,21,T[j])*Math.sin(Math.PI*Math.min(.5,u*1.1))**.7;return[[p[0]*side,p[1],p[2]],mix(Math.min(1,.06+.5*u+.3*sm(5.5,4.9,p[1])))];});
  grid(T.length,nu/2+1,(i,j)=>{const x=i/(nu/2)*2-1,a=Math.abs(x),[s0,v0,n0]=back[j],n1=back[0][2],c=n1+(-.27-n1)*sm(0,.16,mid[j])+.06*sm(.5,1,mid[j]),m=back[0][1]+(mid[j]-back[0][1])*(1-.06*j/T.length);return[solid(s0*x,v0+(m-v0)*(1-a*a),c+(n0-c)*(1-(1-a*a)**1.5)),mix(1)];});
  return{pos,col,uv,ix};
};
