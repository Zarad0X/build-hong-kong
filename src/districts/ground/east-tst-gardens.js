// 市政局百週年紀念花園和麼地道花園：噴水池、長池、半圓柱廊、圓花槽、長椅、鋪地弧線、燈、雕塑。
// 位置：噴水池、長池的輪廓和長椅取自 OpenStreetMap（© OpenStreetMap contributors，ODbL），圓花槽和鋪地弧線讀自 2025-02-17 衛星圖，麼地道花園的燈、桶、弧線和雕塑由 2026-08-26 照片的鏡頭反算。
// 外形、數目、顏色：2022-05-04、2026-08-26、2026-10-28 的照片（studio/districts/east-tst.md）。推斷：矮牆的高度、柱廊的直徑、百週年花園燈柱的位置、樹旁小花槽的大小。
(()=>{
const TAU=Math.PI*2,ring=([x,z],r,n=24,k=1)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i*TAU/n),z+r*k*Math.sin(i*TAU/n)]);
// Round planters of Centenary Garden: middle, radius; then the small ones at the foot of single trees.
const ROUND=[[-183.8,-155.5,4.6],[-200.5,-112,4],[-168.3,-134.6,3.4],[-153,-119,0],[-154.5,-58,4.8],[-201.8,-161.2,1.7],[-233.8,-103.8,1.5],[-227.2,-121.8,1.5],[-166.2,-116.8,1.5],[-193.8,-108.2,1.2],[-310.8,-55.8,1.6],[-302.2,-66.2,1.6],[-301.8,-54.8,2.6],[-292.8,-60.2,1.6]].filter(p=>p[2]);
// Large beds with a low wall round them, as they lie on the ground plan.
const BEDS=[[[-190,-99],[-179,-100],[-163.5,-91],[-164.6,-78],[-174.6,-71.5],[-188,-86.7]],[[-158,-124.5],[-148,-125.5],[-134.7,-109],[-134.7,-102],[-147,-99],[-157,-113]],[[-135.8,-89],[-121.3,-95.5],[-101.3,-66.7],[-113.5,-51],[-125.8,-31],[-134.7,-31],[-143.5,-64.5]]];
// Mody Road Garden: [x, z, radius, squeeze].
const MODY=[[-107,-11.5,5.5,1],[-87.5,6.5,8,.8],[-64,-9,7,.8],[-79,-29,5,.8],[-63,7,5.5,1]];
const shrubs=[],put=(x,z,y,w,h,k)=>shrubs.push([Math.round(x*10)/10,y,Math.round(z*10)/10,w,h,k]);
const filled=([x,z],r,k,y,h,kind)=>{const big=r>4,step=big?1.5:.95;for(let q=r-(big?.7:.45);q>.3;q-=step){const n=Math.max(4,Math.round(TAU*q/(big?1.6:1.05)));for(let i=0;i<n;i++){const a=(i+.37*q)*TAU/n;put(x+q*Math.cos(a),z+q*k*Math.sin(a),y,big?1.9:1.15,h,kind);}}};
for(const [x,z,r] of ROUND)filled([x,z],r,1,.3,.55,0);
for(const [x,z,r,k] of MODY)filled([x,z],r-.3,k,.35,.95,0);
const edge=(r,inset,step,f)=>{const c=r.reduce((a,p)=>[a[0]+p[0]/r.length,a[1]+p[1]/r.length],[0,0]);r.forEach((p,i)=>{const q=r[(i+1)%r.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.round(l/step);for(let k=0;k<n;k++){const x=p[0]+(q[0]-p[0])*k/n,z=p[1]+(q[1]-p[1])*k/n,d=Math.hypot(c[0]-x,c[1]-z);f(x+(c[0]-x)*inset/d,z+(c[1]-z)*inset/d);}});};
for(const r of BEDS)for(const [i,h,k] of [[.8,.65,0],[1.9,.8,0],[3.2,.7,0]])edge(r,i,1.1,(x,z)=>put(x,z,.35,1.2,h,k));
// The five beds at the ends of the fountain's granite troughs; their clipped hedges are built below.
const F0=[-195.4,-134.2],SPOKES=[-96,-23,47,121,194].map(a=>a*Math.PI/180);
// Planting above the terrace walls on both sides of the long pool.
for(let x=-366;x<=-337;x+=1.15)for(const z of [-58.6,-59.7,-42.4,-41.3])put(x,z,1,1.2,.7,0);
// Trimmed hedge before the podium of Regal Kowloon (2026-10-28): one block 1.9 m high.
for(let i=0;i<9;i++)for(const d of [0,.9])put(-176.5+i*.72+d*.7,-71.4+i*.72-d*.7,0,1.25,1.9,0);

(window.HK_EAST_SIDES??={}).gardens={shrubs,make(kit){
  const E=window.HK_EAST_KIT(kit),{level,kerb,drum,street,round,at,far,mid}=E,GRANITE={colour:"a9a69c",kind:"stone",dirt:.5},DARK={colour:"59554f",kind:"stone",dirt:.45};
  const disc=(c,r,y,o,n=32,k=1)=>{const p=ring(c,r,n,k);for(let i=1;i<n-1;i++)street.tilt([p[0],p[i+1],p[i]].map(([x,z])=>[x,-z,y]),o,[0,1,0]);};
  const annulus=(c,r0,r1,y,o,n=40,k=1,y0=y)=>{for(let i=0;i<n;i++){const P=(r,j,h)=>[c[0]+r*Math.cos(j*TAU/n),-(c[1]+r*k*Math.sin(j*TAU/n)),h];street.tilt([P(r0,i,y0),P(r0,i+1,y0),P(r1,i+1,y),P(r1,i,y)],o,[0,1,0]);}};
  // A line in the paving: an arc of two thin dark strips with a pale one between them.
  const arc=(c,r,a0,a1,{w=.34,pale="c3bfb4",dark="6d6b66"}={})=>{const n=Math.max(12,Math.round(r*Math.abs(a1-a0)/.6));for(const [o,t,col] of [[-w/2-.05,.1,dark],[0,w,pale],[w/2+.05,.1,dark]])for(let i=0;i<n;i++){const P=(q,j)=>{const a=a0+(a1-a0)*j/n;return [c[0]+q*Math.cos(a),-(c[1]+q*Math.sin(a)),.032];};street.tilt([P(r+o-t/2,i),P(r+o-t/2,i+1),P(r+o+t/2,i+1),P(r+o+t/2,i)],{colour:col,kind:"stone",dirt:.3},[0,1,0]);}};
  const wall=(c,r,w,h,o,k=1,n=Math.max(10,Math.round(r*4)))=>kerb(ring(c,r,n,k),w,0,h,o,true);
  // A bench of dark slats on two stone feet, with arm rests: along the direction a.
  const bench=([x,z],a,l=1.9)=>{const c=Math.cos(a)*l/2,s=Math.sin(a)*l/2,F=at([x-c,z-s],[x+c,z+s]);for(const w of [-.18,0,.18])F.box(0,l,.4,.45,w-.075,w+.075,{colour:"4b2f26",kind:"bark",small:true,skip:""});for(const u of [.3,l-.3]){F.box(u-.05,u+.05,0,.4,-.22,.22,{colour:"2b2b2b",kind:"metal",small:true});F.pipe([[u,.45,-.2],[u,.66,-.1],[u,.66,.1],[u,.45,.2]],.02,{colour:"2b2b2b",kind:"metal",sides:5});}};
  // Grey post with two glass bowls under a flat lid (2026-10-28).
  const bowl=([x,z],a=0)=>{const F=at([x-Math.cos(a)/2,z-Math.sin(a)/2],[x+Math.cos(a)/2,z+Math.sin(a)/2]),o={colour:"a9adae",kind:"metal"};F.pipe([[.5,0,0],[.5,4.5,0]],.075,{...o,sides:8});F.pipe([[.5,0,0],[.5,.5,0]],.11,{...o,sides:8,cap:true});for(const k of [-1,1]){const u=.5+k*.48;F.pipe([[.5,4.2,0],[u,4.25,0]],.03,o);F.pipe([[u,4.2,0],[u,4.55,0]],[.07,.3],{colour:"dfe3e0",kind:"lamp",sides:12});F.pipe([[u,4.55,0],[u,4.6,0]],.36,{...o,sides:12,cap:true});}};
  const planter=([x,z,r,k=1],h,o=GRANITE)=>{disc([x,z],r,h-.08,{colour:"4a3d2c",kind:"pebble",dirt:.6},20,k);wall([x,z],r+.12,.24,h,o,k);};

  // ---- The fountain: a wall of granite, a brown tiled ring that slopes to the pool, jets from the edge, the tall one in the middle (2022-05-04, 2026-08-26, 2026-10-28).
  {const c=F0,TILE={colour:"8a5038",kind:"tile",dirt:.45};
    // The round wall is one face of rough grey-brown granite without joints: the grain runs on from panel to panel.
    for(let i=0;i<48;i++){const P=(r,j,y)=>[c[0]+r*Math.cos(j*TAU/48),-(c[1]+r*Math.sin(j*TAU/48)),y],m=(i+.5)*TAU/48,N=[Math.cos(m),0,Math.sin(m)],l=13.2*TAU/48,o={colour:"96897f",kind:"pebble",dirt:.35,mark:.5};
      for(const [r,y,s] of [[13.21,0,1],[12.79,.3,-1]])street.tilt([P(r,i,y),P(r,i+1,y),P(r,i+1,.8),P(r,i,.8)],{...o,uv:[[i*l,y],[i*l+l,y],[i*l+l,.8],[i*l,.8]]},N.map(v=>v*s));
      street.tilt([P(12.79,i,.8),P(12.79,i+1,.8),P(13.21,i+1,.8),P(13.21,i,.8)],{...o,uv:[[i*l,.4],[i*l+l,.4],[i*l+l,.82],[i*l,.82]]},[0,1,0]);}
    // Large grey slabs up to the wall (the square's own ground); in them a ring of irregular pale stones, and an arm of it that leaves beside the south-eastern bed (2026-08-26). Its length beyond the picture is not known.
    {const n=230,w=.8,S=(k,i)=>Math.abs(Math.sin(k*12.9898+i*78.233)*43758.5453)%1,C=["cfc6b8","c3b8a8","d8d1c6","bfb3a5"],stone=(p,i)=>street.tilt(p.map(([x,z])=>[x,-z,.03]),{colour:C[i%4],kind:"stone",dirt:.25},[0,1,0]),
        run=(at,n,shut)=>{const J=(i,j)=>{const k=shut?i%n:i;return at(k+(j?.9:.5)*(S(k,j)-.5)*(j===1?1:.5),j/2*w+(j===1?.28*(S(k,9)-.5):0));};for(let i=0;i<n;i++)for(const j of [0,1]){const q=[J(i,j),J(i+1,j),J(i+1,j+1),J(i,j+1)],m=[0,1].map(a=>q.reduce((s,p)=>s+p[a],0)/4),g=q.map(p=>p.map((v,a)=>m[a]+(v-m[a])*.91));if((i+j)%3)stone(g,i*3+j*7);else{const t=g.map(p=>p.map((v,a)=>v));for(const e of [[0,1,2],[0,2,3]]){const o=[0,1].map(a=>e.reduce((s,k)=>s+t[k][a],0)/3);stone(e.map(k=>t[k].map((v,a)=>o[a]+(v-o[a])*.93)),i+e[1]*5+j);}}}};
      run((k,o)=>{const a=k*TAU/n,r=17.35+o;return [c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)];},n,true);
      const a=43*Math.PI/180,p0=[c[0]+18.2*Math.cos(a),c[1]+18.2*Math.sin(a)],d=[-.19,.98];run((k,o)=>[p0[0]+d[0]*k*.48+d[1]*(o-.4),p0[1]+d[1]*k*.48-d[0]*(o-.4)],12,false);}
annulus(c,8.6,12.8,.66,TILE,48,1,.34);
    wall(c,8.5,.3,.42,{colour:"6b4536",kind:"tile",dirt:.5},1,36);disc(c,8.4,.3,{colour:"4b4a40",kind:"glass"},36);for(const [r,h] of [[5,.36],[2.4,.44]])annulus(c,r-.5,r+.5,h,{colour:"75513f",kind:"tile",dirt:.5},28);
    const WET={colour:"e9f0f2",kind:"glass"};
    for(let i=0;i<30;i++){const a=i*TAU/30,p=t=>{const r=12.3-6.6*t;return [c[0]+r*Math.cos(a),.72+4.8*t*(1-t)-.35*t,c[1]+r*Math.sin(a)];};E.pipe(Array.from({length:7},(_,k)=>{const [x,y,z]=p(k/6);return [x,y,z];}),.012,{...WET,sides:4});}
    for(let i=0;i<13;i++){const a=i*2.4,r=i?.28+.05*i:0,h=i?3.9-.17*i:4.3;const x=c[0]+r*Math.cos(a),z=c[1]+r*Math.sin(a);E.pipe([[x,.35,z],[x,h*.6,z],[x,h,z]],[.14,.11,.03],{colour:"f2f6f7",kind:"plaster",sides:6});}
    // Five granite troughs run out from the wall into beds with a clipped edge; benches stand between them on the south-west side.
    for(const a of SPOKES){const u=[Math.cos(a),Math.sin(a)],p=d=>[c[0]+d*u[0],c[1]+d*u[1]],F=at(p(11.6),p(16.6));F.box(0,5,.3,1.12,-.6,.6,{...DARK,skip:"u"});F.box(3.9,5,0,.3,-.55,.55,{...DARK,skip:""});F.box(.3,4.7,1.12,1.14,-.34,.34,{colour:"2e2c29",kind:"glass",skip:"u"});
      // A clipped hedge, square as a box, on a low granite kerb round the end of the trough; lower plants within (2026-08-26).
      const G=at(p(14.2),p(17.6)),B=1.3,LEAF={colour:"52603c",kind:"pebble",dirt:.6};G.box(0,3.4,0,.14,-B,B,{colour:"96897f",kind:"pebble",dirt:.35,skip:"u"});G.box(2.75,3.27,.14,.66,-B+.13,B-.13,{...LEAF,skip:"u"});for(const k of [-1,1])G.box(.13,2.75,.14,.66,k<0?-B+.13:B-.65,k<0?-B+.65:B-.13,{...LEAF,skip:"ur"});G.box(.13,2.75,.14,.52,-B+.65,B-.65,{...LEAF,colour:"6a6c42",skip:"ulrfb"});}
    for(let i=0;i<15;i++){const a=(60+i*13.5)*Math.PI/180;if(SPOKES.some(s=>Math.abs(Math.cos(a-s))>.975&&Math.cos(a-s)>0))continue;bench([c[0]+15.7*Math.cos(a),c[1]+15.7*Math.sin(a)],a+Math.PI/2);}
    arc(c,29.4,1.9,4.1);arc(c,24,-.9,.9);}
  // Arcs in the paving round the middle of the eastern end; the long straight line across.
  for(const r of [4,8,12])arc([-151,-91],r,2.2,5.2,{w:.2});
  for(const p of ROUND)planter(p,.34,{colour:"c9c6bc",kind:"tile",dirt:.35});
  for(const r of BEDS)kerb(r,.3,0,.45,GRANITE,true);
  for(const p of [[-210,-122],[-204.3,-116.5],[-176,-118],[-167.5,-98],[-162.5,-132],[-183,-103.5],[-155,-95],[-148,-78],[-146,-62],[-214,-128],[-206,-151],[-191,-158],[-174,-150]])bowl(p,.8);
  // Benches the map has beside the podium, and the small shelter with a bent roof over one of them (2026-10-28).
  for(const p of [[-156.5,-91],[-163,-99],[-170,-107]])bench(p,-2.3,2.2);
  {const F=at([-158.8,-86.5],[-156.2,-83.7]),o={colour:"b3b7b8",kind:"metal"};for(const u of [.3,F.L-.3])F.pipe([[u,0,-.7],[u,2.2,-.7],[u,2.65,0],[u,2.5,.9]],.05,o);F.slab([[0,2.5],[F.L,2.5],[F.L,2.56],[0,2.56]],-.8,1,o);F.box(-.1,F.L+.1,2.56,2.62,-.9,1.1,{...o,skip:""});F.box(.2,F.L-.2,.42,.48,-.5,0,{colour:"4b2f26",kind:"bark",skip:""});}

  // ---- The long pool: pale blue tiles, a granite edge .5 m high, seven jets in a line; square end turned forty-five degrees (2026-10-28).
  {const P=[[-336.2,-47.5],[-367.4,-48.9],[-370.9,-45.8],[-376.4,-51.9],[-370.1,-57.6],[-367.2,-54.5],[-336,-53.1],[-334.6,-52.7],[-333.6,-51.6],[-333.3,-50.2],[-333.7,-48.8],[-334.8,-47.8]];
    level([[-379,-62],[-316,-57.3],[-316,-43.8],[-379,-40]],.03,{colour:"b7b4ab",kind:"pavers",dirt:.35});level(P,.38,{colour:"4c9fc2",kind:"tile",dirt:.1});kerb(P,.5,0,.5,GRANITE,true);
    for(const x of [-336,-342,-347,-353,-359,-365,-371])for(const [h,r] of [[1.5,.05],[1,.09]])E.pipe([[x,.38,-50.9],[x,h,-50.9]],[r,.02],{colour:"f2f6f7",kind:"plaster",sides:5});
    for(const s of [-1,1]){const z=s<0?-57.6:-43.6,F=at([-366.5,z],[-336.5,z]);F.box(0,30,0,1.05,-.2,.2,{...GRANITE,skip:"u"});F.box(-.1,30.1,1.05,1.15,-.3,.3,{colour:"c1beb4",kind:"stone",skip:""});F.box(0,30,0,1,s<0?-3.4:.2,s<0?-.2:3.4,{colour:"4a3d2c",kind:"pebble",dirt:.7,skip:"u"});
      // Square granite blocks end the walls beside the columns.
      const B=at([-334.4,z+(s<0?2.4:-2.4)],[-332.6,z+(s<0?2.4:-2.4)]);B.box(0,1.8,0,1,-.9,.9,{...GRANITE,skip:"u"});B.box(-.06,1.86,1,1.1,-.96,.96,{colour:"c1beb4",kind:"stone",skip:""});}
  }
  // ---- Half a ring of six round columns of rough granite, a beam over them, open to the pool (2026-10-28).
  {const c=[-331.2,-50.5],R=6,CREAM={colour:"d2b6a6",kind:"stone",dirt:.4},a0=-1.62,a1=1.62,n=18,P=(r,i,y)=>{const a=a0+(a1-a0)*i/n;return [c[0]+r*Math.cos(a),-(c[1]+r*Math.sin(a)),y];};
    // The shafts are rough, warm grey-beige granite in eight drums with open joints; the grain is laid on in metres, so that it does not run sideways round the column.
    const shaft=(x,z)=>{drum([x,z],.485,.2,5,{colour:"94867a",kind:"stone",sides:16,cap:false});for(let k=0;k<8;k++)for(let i=0;i<16;i++){const A=i*TAU/16,B=A+TAU/16,y0=.2+k*.6,y1=y0+(k<7?.585:.6),q=(t,y)=>[x+.52*Math.cos(t),-(z+.52*Math.sin(t)),y],g=.52*TAU/16*1.7;
      street.tilt([q(A,y0),q(B,y0),q(B,y1),q(A,y1)],{colour:"dcc0b2",kind:"pebble",dirt:.3,mark:.5,uv:[[i*g,y0*1.7],[i*g+g,y0*1.7],[i*g+g,y1*1.7],[i*g,y1*1.7]]},[Math.cos(A+TAU/32),0,Math.sin(A+TAU/32)]);}};
    for(let k=0;k<6;k++){const a=a0+.1+(a1-a0-.2)*k/5,x=c[0]+R*Math.cos(a),z=c[1]+R*Math.sin(a);drum([x,z],.62,0,.22,CREAM);shaft(x,z);drum([x,z],.66,4.9,5.2,CREAM);}
    for(const [r0,r1,y0,y1] of [[R-.6,R+.6,5.2,6],[R-.78,R+.78,6,6.35]])for(let i=0;i<n;i++){const m=a0+(a1-a0)*(i+.5)/n,N=[Math.cos(m),0,-Math.sin(m)];street.tilt([P(r1,i,y0),P(r1,i+1,y0),P(r1,i+1,y1),P(r1,i,y1)],CREAM,N);street.tilt([P(r0,i,y0),P(r0,i+1,y0),P(r0,i+1,y1),P(r0,i,y1)],CREAM,N.map(v=>-v));street.tilt([P(r0,i,y1),P(r1,i,y1),P(r1,i+1,y1),P(r0,i+1,y1)],CREAM,[0,1,0]);street.tilt([P(r0,i,y0),P(r1,i,y0),P(r1,i+1,y0),P(r0,i+1,y0)],CREAM,[0,-1,0]);}
    for(const i of [0,n])for(const [r0,r1,y0,y1] of [[R-.6,R+.6,5.2,6],[R-.78,R+.78,6,6.35]]){const a=i?a1:a0,s=i?1:-1;street.tilt([P(r0,i,y0),P(r1,i,y0),P(r1,i,y1),P(r0,i,y1)],CREAM,[-Math.sin(a)*s,0,-Math.cos(a)*s]);}}
  // Box of red granite with palms before Auto Plaza (2026-10-28).
  {const F=at([-322,-31],[-315.5,-37.5]);F.box(0,F.L,0,.75,-3,0,{colour:"7c4230",kind:"stone",dirt:.4,skip:"u"});F.box(.2,F.L-.2,.75,.8,-2.8,-.2,{colour:"4a3d2c",kind:"pebble",skip:"u"});bench([-312,-34],-.8);}

  // ---- Mody Road Garden (2026-08-26): round beds behind a pale wall with a ring of dark slats to sit on, two arcs in the paving, black posts with a square white lamp, green bins, the bronze hat.
  for(const [x,z,r,k] of MODY){planter([x,z,r-.35,k],.62,{colour:"bdb9ae",kind:"stone",dirt:.35});annulus([x,z],r-.1,r+.5,.45,{colour:"463a35",kind:"bark",dirt:.3},40,k);const o=ring([x,z],r+.5,40,k);o.forEach((p,i)=>{if(i%2)return;const q=o[(i+1)%40];E.at(p,q).box(0,far(p,q),.3,.45,-.06,0,{colour:"3a302c",kind:"bark",skip:"b"});});}
  arc([-70.6,-10.1],12,2.6,5.183);arc([-81,.8],4.6,0,TAU-.01);
  for(const [x,z] of [[-72.7,-11.3],[-77.2,-18.8],[-82.4,-5.7],[-90.3,-14.2],[-92.9,-2.9],[-83.5,10.6]]){const F=at([x-.5,z],[x+.5,z]);F.pipe([[.5,0,0],[.5,3.5,0]],.055,{colour:"1c1d1f",kind:"metal",sides:6});F.pipe([[.5,3.5,0],[.5,3.62,0]],[.05,.2],{colour:"1c1d1f",kind:"metal",sides:4});F.box(.28,.72,3.62,3.78,-.22,.22,{colour:"fff4d8",kind:"lamp",skip:"u"});F.box(.26,.74,3.78,3.81,-.24,.24,{colour:"1c1d1f",kind:"metal",skip:"u"});}
  for(const p of [[-71.7,-11],[-162,-131.6],[-197,-96]])drum(p,.27,.05,.95,{colour:"1f6b3f",kind:"paint",sides:12});
  // The hats: one about 2.9 m across, its brim in waves on the paving, and two smaller ones on a foot beyond it (2026-08-26). Nothing we could reach names the artist, so the page does not.
  {const hat=(c,k,lift,n)=>{const H=[[.02,.98],[.3,.99],[.5,.93],[.62,.74],[.7,.46],[.78,.28],[1,.2],[1.22,.17],[1.42,.19]],P=(q,i)=>{const a=i*TAU/n,[r,y]=H[q],w=Math.max(0,(q-4)/4);return [c[0]+k*r*(1.02+.07*w*Math.sin(3*a+1))*Math.cos(a),-(c[1]+k*r*.88*Math.sin(a)),lift+k*(y+w*(.13*Math.sin(3*a+.6)+.06*Math.sin(5*a)))];};
      for(let q=1;q<H.length;q++)for(let i=0;i<n;i++){const f=[P(q-1,i),P(q-1,i+1),P(q,i+1),P(q,i)];street.tilt(f,{colour:(q+i)%2?"525a50":"4b5349",kind:"plaster",dirt:.35},[0,1,0]);if(q>4)street.tilt(f,{colour:"3d443b",kind:"plaster",dirt:.35},[0,-1,0]);}};
    hat([-70,-17.3],1,.02,28);for(const p of [[-92.1,-12.9],[-97.1,-4.1]]){drum(p,.16,0,.5,{colour:"4b5349",kind:"metal"});hat(p,.62,.34,18);}}
  // The paving of the garden is laid in courses of .6 m (surface.js); one slab in four is of another tone (2026-08-26): each fills its own place between the joints, none lies under an arc or a bed.
  {let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,TONES=["8f9192","9a9c9c","83868a","7c7f83","8a8c8e","a1a3a3"],near=(x,z)=>Math.abs(Math.hypot(x+70.6,z+10.1)-12)<.62&&!(x>-70.6&&z>-10.1)||Math.abs(Math.hypot(x+81,z-.8)-4.6)<.62;
    for(let j=Math.floor(-32/.6);j<14/.6;j++)for(let i=Math.floor(-116/.6);i<-62/.6;i++){const r=rnd(),t=rnd(),x=(i+.5)*.6-.3*(((j%2)+2)%2),z=(j+.5)*.6;if(r>.25||near(x,z)||MODY.some(([p,q,e,k])=>Math.hypot(x-p,(z-q)/k)<e+1))continue;const h=.292;street.area([[x-h,-z-h],[x+h,-z-h],[x+h,-z+h],[x-h,-z+h]],TONES[Math.floor(t*TONES.length)],{kind:"paint",dirt:.2,y:.016});}}
  for(let i=0;i<=17;i++)drum(mid([-121,-9],[-94,-32],i/17),.07,0,.85,{colour:"8f8b80",kind:"metal",sides:8});
}};
})();
