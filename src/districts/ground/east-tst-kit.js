// 尖沙咀東部各檔共用的畫法：由街區樓的資料取牆面、四邊封口的板、沿牆的截面、凸框格柵、斜面和圓盤。座標用這一區的米（x 向東，z 向南，y 是街面以上）。
// 尺寸、數目和顏色由各檔傳入，出處寫在那裏。路面標線、燈、牌、欄杆借 wan-chai-kit.js。
window.HK_EAST_KIT=kit=>{
  const T=window.THREE,{front,street,rand}=kit,K=window.HK_WC_KIT(kit,"east-tst"),ID="east-tst",far=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]),mix=(a,b,t)=>a+(b-a)*t,mid=(p,q,t)=>[mix(p[0],q[0],t),mix(p[1],q[1],t)];
  const at=(p,q)=>front(p[0],-p[1],q[0],-q[1]),solid=(F,q,w0,w1,o)=>window.HK_EAST_SOLID(street,F,q,w0,w1,o);
  const area2=r=>r.reduce((s,p,i)=>{const q=r[(i+1)%r.length];return s+p[0]*q[1]-q[0]*p[1];},0);
  // The outline of one part of an ordinary building (its number on the map, the height its part begins at), counter-clockwise from above as walls are read from outside.
  const ring=(key,foot,top)=>{const b=window.HK_BLOCK_DATA[ID].find(r=>r[0]===key&&Math.abs(r[1]-foot)<.3&&(top===undefined||Math.abs(r[2]-top)<.3));if(!b)throw new Error(`${ID}: no part of ${key} from ${foot} m`);const l=b[8][0],r=[];for(let i=0;i<l.length;i+=2)r.push([l[i]/10,l[i+1]/10]);if(area2(r)>0)r.reverse();r.top=b[2];r.floors=b[3];return r;};
  const walls=(r,least=3)=>r.map((p,i)=>[p,r[(i+1)%r.length]]).filter(([p,q])=>far(p,q)>=least).map(([p,q])=>{const F=at(p,q);F.a=p;F.b=q;F.top=r.top;F.floors=r.floors;F.out=[-(q[1]-p[1])/F.L,(q[0]-p[0])/F.L];return F;});
  // The longest wall of a part that looks the way `to` points.
  const face=(key,foot,to,least=3)=>{const n=Math.hypot(...to),r=ring(key,foot),F=walls(r,least).filter(F=>(F.out[0]*to[0]+F.out[1]*to[1])/n>.75).sort((a,b)=>b.L-a.L)[0];if(!F)throw new Error(`${ID}: ${key} has no wall towards ${to}`);return F;};
  // Corners [u, v, w] of a wall as one plane, seen from the side `n` (in the wall's own directions) points to.
  const put=(F,p,o,n=[0,0,1])=>street.tilt(p.map(([u,v,w])=>{const [x,y,z]=F.P(u,v,w);return [x,-z,y];}),o,F.N(...n));
  // A side drawn as [[out, up], …], drawn along the wall from u0 to u1, closed at both ends.
  const along=(F,u0,u1,side,o)=>{const m=[0,1].map(k=>side.reduce((s,p)=>s+p[k],0)/side.length);
    side.forEach((a,i)=>{const b=side[(i+1)%side.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.01)return;let n=[(b[1]-a[1])/l,(a[0]-b[0])/l];if(n[0]*((a[0]+b[0])/2-m[0])+n[1]*((a[1]+b[1])/2-m[1])<0)n=n.map(v=>-v);put(F,[[u0,a[1],a[0]],[u1,a[1],a[0]],[u1,b[1],b[0]],[u0,b[1],b[0]]],o,[0,n[1],n[0]]);});
    for(const [u,s] of [[u0,-1],[u1,1]])for(const t of T.ShapeUtils.triangulateShape(side.map(p=>new T.Vector2(...p)),[]))put(F,t.map(i=>[u,side[i][1],side[i][0]]),o,[s,0,0]);};
  // Frames that stand out from a wall: uprights and bars. cols: places of the uprights; rows: heights of the bars.
  const grille=(F,{cols=[],rows=[],v0,v1,u0=0,u1=F.L,wide=.35,high=.5,deep=.4,bar=deep,colour,kind="stone",dirt=.35})=>{const o={colour,kind,dirt};for(const u of cols)F.box(u-wide/2,u+wide/2,v0,v1,0,deep,{...o,skip:"b"});for(const v of rows)F.box(u0,u1,v-high/2,v+high/2,0,bar,{...o,skip:""});};
  const level=(r,y,o={},up=1)=>{for(const f of T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(...p)),[]))street.tilt(f.map(k=>[r[k][0],-r[k][1],y]),o,[0,up,0]);};
  const round=([x,z],r,n=24,a0=0,a1=Math.PI*2)=>Array.from({length:n+(a1-a0<6.28?1:0)},(_,i)=>{const a=a0+(a1-a0)*i/n;return [x+r*Math.cos(a),z+r*Math.sin(a)];});
  // A wall or kerb along points, `w` thick to the left and right of them, from y0 to y1.
  const kerb=(pts,w,y0,y1,o,shut=false)=>{const n=pts.length;for(let i=0;i<(shut?n:n-1);i++){const p=pts[i],q=pts[(i+1)%n],L=far(p,q);if(L<.02)continue;const F=at(p,q),e=Math.min(.5*w,.3*L);F.box(-e,L+e,y0,y1,-w/2,w/2,{kind:"stone",dirt:.5,...o,skip:y0<.05?"u":""});}};
  const drum=([x,z],r,y0,y1,o={})=>{const F=at([x-.5,z],[x+.5,z]);F.pipe([[.5,y0,0],[.5,y1,0]],r,{kind:"stone",sides:Math.max(8,Math.round(r*18)),cap:true,...o});};
  return {...K,T,K,edge:K.kerb,each:K.along,at,solid,mix,mid,far,ring,walls,face,put,along,grille,level,round,kerb,drum,area2,rand,front,street,pipe:kit.pipe};
};
// A bar with a four-cornered side [[along, up], …] seen square on, closed all round.
window.HK_EAST_SOLID=(street,F,q,w0,w1,o)=>{
  const put=(p,n)=>street.tilt(p.map(([u,v,w])=>{const [x,y,z]=F.P(u,v,w);return [x,-z,Math.max(0,y)];}),o,n);
  put(q.map(p=>[...p,w1]),F.N(0,0,1));put(q.map(p=>[...p,w0]),F.N(0,0,-1));
  const mid=[0,1].map(k=>q.reduce((s,p)=>s+p[k],0)/q.length);
  q.forEach((a,i)=>{const b=q[(i+1)%q.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.01)return;let n=[(b[1]-a[1])/l,(a[0]-b[0])/l];if(n[0]*((a[0]+b[0])/2-mid[0])+n[1]*((a[1]+b[1])/2-mid[1])<0)n=n.map(v=>-v);put([[...a,w0],[...b,w0],[...b,w1],[...a,w1]],F.N(...n,0));});
};
