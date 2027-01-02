// 海底隧道九龍入口：下沉引道、側牆、入口橫樑和後面的混凝土樑架；紅磡繞道和梳士巴利道橋頭的實心引道牆。
// 引道、樑架的平面位置讀自 2025-02-17 衛星圖；橫樑的樣子、英文刻字和中間隔牆按 2026-05-05 的照片（studio/districts/east-tst.md）。
// 推斷：引道最深 6.3 米（隧道口在地圖第一段隧道的起點，淨高 5.1 米加頂板）、坡度、樑架由入口向南降低的弧線。
(window.HK_STREET_SUNK??={})["east-tst"]=[{wall:2,lanes:3,deep:52,rows:[[50,-304,84.5,-306,0],[54,-288,84.5,-290,.7],[57.5,-275,85,-277,1.3],[59.5,-262,86,-263.5,2],[63,-240,89,-242,3.3],[66.5,-215,92.4,-217,4.8],[69,-195,95,-197,5.7],[71.5,-175,97.5,-177,6.3]]}];
(window.HK_EAST_SIDES??={}).tunnel={make({front,street}){
  const SUNK=window.HK_STREET_SUNK["east-tst"][0].rows,at=(p,q)=>front(p[0],-p[1],q[0],-q[1]),mix=(a,b,t)=>a+(b-a)*t,far=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
  // The ramp's two walls at any z, so that the frames end on them.
  const row=z=>{const i=Math.max(1,SUNK.findIndex(r=>r[1]>=z)),[a,b]=[SUNK[i-1],SUNK[i]],t=(z-a[1])/(b[1]-a[1]);return [0,1,2,3,4].map(k=>mix(a[k],b[k],t));};
  const CONCRETE={colour:"b3a999",kind:"stone",dirt:.55},OLD={colour:"9c9488",kind:"stone",dirt:.9};
  // The beam over the mouth: 1.7 m high, its foot 5.6 m over the road, on a pier at either end and one in the middle.
  const g=row(-262),G=at([g[0]-1.6,g[1]],[g[2]+1.6,g[3]]),L=G.L,y=-g[4];
  G.box(0,L,y+5.6,y+7.3,-.9,.9,{...CONCRETE,skip:""});for(const u of [0,L-1.9])G.box(u,u+1.9,0,y+7.3,-1.4,.7,{...CONCRETE,skip:"u"});G.box(L/2-.45,L/2+.45,0,y+5.6,-.7,.7,{...CONCRETE,skip:"u"});
  {const B=at([g[2]+1.6,g[3]],[g[0]-1.6,g[1]]);B.sign(L*.5-6.6,L*.5+6.6,y+5.9,y+7,{w:.9,deep:.02,ground:"b3a999",px:60,lines:[["CROSS-HARBOUR TUNNEL",.5,.54,.72,"#4a463f",{serif:true,weight:600}]]});}
  // Open frames behind it: cross beams on both walls and one long beam down the middle, falling in a curve from the portal to the level of the street.
  const top=z=>{const t=Math.min(1,(z+262)/26);return .9+(y+6.4-.9)*(1-t)**2;},Z=Array.from({length:16},(_,i)=>-256.5+i*5.35);
  for(const z of Z){const r=row(z),F=at([r[0]-.4,r[1]],[r[2]+.4,r[3]]),h=top(z);F.box(0,F.L,h-.9,h,-.3,.3,{...CONCRETE,skip:""});}
  for(const t of [0,.5,1])for(let i=-1;i<Z.length-1;i++){const z0=i<0?-262:Z[i],z1=Z[i+1],a=row(z0),b=row(z1),p=[mix(a[0],a[2],t),mix(a[1],a[3],t)],q=[mix(b[0],b[2],t),mix(b[1],b[3],t)],F=at(p,q),h0=top(z0),h1=top(z1);
    window.HK_EAST_SOLID(street,F,[[0,t===.5?h0-.9:0],[F.L,t===.5?h1-.9:0],[F.L,h1],[0,h0]],-.35,.35,CONCRETE);}
  // A wall about the whole cut, and the sloping concrete banks with panels on top before the mouth.
  for(const [k,n] of [[0,-1],[2,1]])for(let i=1;i<4;i++){const a=SUNK[i-1],b=SUNK[i],F=at([a[k]+n*.25,a[k+1]],[b[k]+n*.25,b[k+1]]);F.box(0,F.L,0,1,-.22,.22,{...OLD,skip:"u"});}
  // Every deck of this area begins as a solid bank between walls: the same levels as the deck itself (surface.js), down to the street.
  const D=window.HK_GROUND_DATA?.["east-tst"];if(!D)return;
  const key=p=>p.join(),roads=D.roads.map(r=>({half:r[1]/20,layer:r[4],pts:r[5].reduce((o,v,i,l)=>i%2?[...o,[l[i-1]/10,v/10]]:o,[])})),low=new Set(roads.filter(r=>!r.layer).flatMap(r=>r.pts.map(key))),most=new Map(),next=new Map(),high=new Map();
  const cap=(p,l)=>{let s=0,w=0;for(const [x,z,h,k] of D.levels){const d=far(p,[x/10,z/10]);if(k!==l||d>160)continue;const v=1/(d+4)**2;s+=h/10*v;w+=v;}return w?s/w:6;};
  for(const r of roads)if(r.layer)r.pts.forEach((p,i)=>{const k=key(p);if(!next.has(k))next.set(k,[]);most.set(k,Math.min(most.get(k)??Infinity,cap(p,r.layer)));if(i){const q=r.pts[i-1],d=far(p,q);next.get(k).push([key(q),d]);next.get(key(q)).push([k,d]);}});
  const queue=[...next.keys()].filter(k=>low.has(k));for(const k of queue)high.set(k,0);
  while(queue.length){queue.sort((a,b)=>high.get(a)-high.get(b));const k=queue.shift();for(const [n,d] of next.get(k)){const h=Math.min(most.get(n),high.get(k)+d/14);if(h<(high.get(n)??Infinity)){high.set(n,h);if(h<most.get(n))queue.push(n);}}}
  const rise=p=>high.get(key(p))??most.get(key(p)),BANK=3.9;
  for(const r of roads)if(r.layer)r.pts.slice(1).forEach((q,i)=>{const p=r.pts[i],h0=rise(p),h1=rise(q),l=far(p,q);if(Math.min(h0,h1)>BANK||l<.3)return;
    let t0=0,t1=1;if(h0>BANK)t0=(h0-BANK)/(h0-h1);if(h1>BANK)t1=(BANK-h0)/(h1-h0);const n=[-(q[1]-p[1])/l,(q[0]-p[0])/l],P=(t,k)=>[mix(p[0],q[0],t)+n[0]*k,mix(p[1],q[1],t)+n[1]*k],w=r.half+.26;
    for(const k of [-w,w]){const a=P(t0,k),b=P(t1,k),F=k<0?at(b,a):at(a,b),[u,v]=k<0?[t1,t0]:[t0,t1],y0=Math.max(0,mix(h0,h1,u)),y1=Math.max(0,mix(h0,h1,v));F.slab([[0,0],[F.L,0],[F.L,y1],[0,y0]],-.15,0,{colour:"a9a294",kind:"stone",dirt:.8});}
    if(t1<1||t0>0){const t=t1<1?t1:t0,F=at(P(t,-w),P(t,w));F.box(0,F.L,0,BANK-.5,-.3,.3,{colour:"a9a294",kind:"stone",dirt:.8,skip:"tu"});}});
  // Where the slip road leaves Cheong Wan Road north of Concordia Plaza the two lie side by side, one higher than the other: a bed of concrete and a wall close the wedge between them (2025-02-17).
  {const A=[[-145,0,-440.3],[-140.3,0,-437.9],[-135.6,.4,-435.4],[-130.8,.8,-432.9],[-126,1.2,-430.3],[-121.3,1.5,-427.8],[-116.2,1.9,-425.6],[-111.2,2.3,-423.3],[-106.1,2.7,-421.1],[-101.3,3.1,-419.5],[-96.5,3.4,-417.8],[-91.8,3.8,-416.1]],B=[[-153.4,.8,-432.6],[-148.2,1.2,-430.8],[-143.1,1.6,-429],[-137.9,2,-427.2],[-132.8,2.3,-425.3],[-127.6,2.7,-423.5],[-122.3,3.1,-421.4],[-116.9,3.6,-419.3],[-111.6,4,-417.2],[-106.8,4.3,-415.6],[-102,4.7,-414],[-97.2,5,-412.4]],
      side=(l,k)=>l.map((p,i)=>{const a=l[Math.max(0,i-1)],b=l[Math.min(l.length-1,i+1)],d=Math.hypot(b[0]-a[0],b[2]-a[2]);return [p[0]-(b[2]-a[2])/d*k,p[1],p[2]+(b[0]-a[0])/d*k];}),a=side(A,1.7),b=side(B,-3.92);
    for(let i=1;i<Math.min(a.length,b.length);i++){const q=[a[i-1],a[i],b[i],b[i-1]];street.tilt(q.map(([x,,z],k)=>[x,-z,Math.max(.01,(k===0||k===3?a[i-1]:a[i])[1]-.12)]),{colour:"a19b8c",kind:"stone",dirt:.8},[0,1,0]);
      street.tilt([[b[i-1][0],-b[i-1][2],0],[b[i][0],-b[i][2],0],[b[i][0],-b[i][2],b[i][1]],[b[i-1][0],-b[i-1][2],b[i-1][1]]],{colour:"a9a294",kind:"stone",dirt:.8},[.37,0,-.93]);}}
}};
