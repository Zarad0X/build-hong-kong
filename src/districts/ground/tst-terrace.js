// 梳士巴利道北面：尖東站上蓋的中間道兒童遊樂場平台、通往市政局百週年紀念花園的行人天橋，和花園平台朝馬路的邊。
// 平台、天橋和花園的輪廓與高度取自地政總署的建築物記錄和高程點（平台面 14.7、天橋面 14.9、馬路 4.7 米，主水平基準上）；牆身在 tst-blocks.js。
// 牆的分層、樹和花按 2021-07-22、2022-05-04、2022-12-24、2023-03-06 的照片，樹冠位置按 2022-06 的衛星圖。
// 推斷：每棵樹的確實位置、天橋橋身的厚度、花園平台的牆色。
(()=>{
const rnd=(i,k)=>{const v=Math.sin(i*12.9898+k*78.233)*43758.5453;return v-Math.floor(v);},far=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
const within=(ring,x,z)=>{let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [a,b]=ring[i],[p,q]=ring[j];if((b>z)!==(q>z)&&x<(p-a)*(z-b)/(q-b)+a)c=!c;}return c;};
// Edge of the terrace towards Salisbury Road, west to east; the floor lies at 8.4 m in the west and 10.1 m east of the step.
const EDGE=[[178.7,215.9],[183,220.6],[188.9,224.1],[194.9,226.3],[201.5,227.1],[208,226.8],[214,225.4],[254.4,215.2],[266.7,211.6],[270.4,207.1],[275.2,205],[278.9,202.7],[283.2,199],[286.7,194.3]],STEP=214,FLOOR=x=>x<STEP?8.4:10.1;
// Where trees stand on it (OpenStreetMap, checked against the pictures from above).
const WOODS=[[[232.2,176.6],[229.5,177],[232.6,183.8],[231.8,186.8],[240.3,186.5],[238.4,182.5]],[[246.2,173.5],[227.1,173.5],[208.6,173.5],[216.4,175.5],[230.5,174.6],[237.1,178],[246.6,178.6],[253.8,175.7]],[[264.2,173.5],[271.7,179],[280.9,177.2],[277,174]],
  [[237.1,201.2],[232.6,202.9],[240.2,208.6],[254.8,209.5],[272.9,201.5],[280.8,190.3],[277.4,186.1],[266,196.1],[260.7,200.2],[251.5,202.8]],[[201.3,173.6],[199.3,174.8],[200.3,182.8],[197.3,189.7],[202.6,198.1],[212.2,200.8],[215.1,196.3],[218.9,198],[223.8,205.9],[229.2,194.6],[224.7,188.4],[214.3,184.3]],
  [[219,208.9],[209.5,211],[204.7,217.3],[208.7,222.6],[231.1,214.8],[235.4,211.5],[228,206.4],[224.4,209.3]]];
const trees=WOODS.flatMap((ring,k)=>{const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1]),out=[];for(let x=Math.min(...xs)+1;x<Math.max(...xs);x+=4.3)for(let z=Math.min(...zs)+1;z<Math.max(...zs);z+=4.1){const n=x*1.7+z*3.1+k,a=x+(rnd(n,1)-.5)*2.2,b=z+(rnd(n,2)-.5)*2.2;if(within(ring,a,b))out.push([+a.toFixed(1),FLOOR(a)-.1,+b.toFixed(1),+(1.9+1.1*rnd(n,3)).toFixed(1),0,3]);}return out;}).concat([[362,30],[371,28.5],[366,66],[372,73],[378,87],[372,93],[391,52],[398,68],[409,82],[356,110],[352,128]].map(([x,z])=>[x,10,z,2.4,0,3]));
// Bushes along the edge, many of them in pink flower in March 2023; the hedge at the foot of the wall by the corner.
const row=(pts,step,f)=>pts.slice(1).flatMap((q,i)=>{const p=pts[i],n=Math.max(1,Math.round(far(p,q)/step));return Array.from({length:n},(_,k)=>f(p[0]+(q[0]-p[0])*(k+.5)/n,p[1]+(q[1]-p[1])*(k+.5)/n,i*40+k));});
(window.HK_TST_SIDES??={}).terrace={cuts:[],
shrubs:[...trees,...row(EDGE,1.7,(x,z,n)=>[+(x+(rnd(n,4)-.5)*.6).toFixed(2),FLOOR(x)+.45,+(z-.5+(rnd(n,5)-.5)*.6).toFixed(2),1.7+.9*rnd(n,6),.9+.8*rnd(n,7),rnd(n,8)<.55?1:0]),
  ...row([[290.9,184.5],[289.5,190],[287.4,194.6],[283.8,199.4]],.75,(x,z,n)=>[x,.05,z,1.1,.8+.2*rnd(n,9),0])],
make(kit){
  const {street,rand}=kit,{sd,wall,along,split,flat,skirt,facing}=window.HK_TST_PLAN(kit),pick=a=>a[Math.floor(rand()*a.length)];
  // Dark upright joints every fifteen metres, the coping and the small lamps in the pale course (2021-07-22, 2022-12-24, 2023-03-06).
  let run=0;along(EDGE,(p,q)=>{const F=wall(p,q),h=FLOOR((p[0]+q[0])/2);F.box(-.05,F.L+.05,h+.84,h+1,-.3,.1,{colour:"3d3935",kind:"stone",dirt:.5,skip:"b"});
    for(let u=2;u<F.L;u+=4.4)F.box(u-.13,u+.13,h-1.7,h-1.42,0,.22,{colour:"dedcd4",kind:"paint",skip:"b",small:true});
    for(let u=15-run;u<F.L;u+=15)F.plane(u-.09,u+.09,0,h+.9,.012,{colour:"2f2c29"});run=(run+F.L)%15;});
  // The corner by Chatham Road South: brown rough stone in upright ribs over dark brown panels (2022-05-04).
  along([[278.9,202.7],[283.2,199],[286.7,194.3],[288.7,190],[290.1,186.5],[290.4,181],[289.6,174]],(p,q)=>{const F=wall(p,q),n=Math.max(1,Math.round(F.L/.5)),w=F.L/n;F.plane(0,F.L,0,3.3,.05,{colour:"55443a",kind:"metal",dirt:.3});F.box(0,F.L,3.2,3.4,0,.2,{colour:"3f342d",kind:"metal",skip:"b"});F.plane(0,F.L,3.4,10.2,.04,{colour:"4d443c",kind:"pebble"});
    for(let k=0;k<n;k++){const d=.16+.12*rnd(k,p[0]);F.box(k*w+.03,(k+1)*w-.03,3.4,10.2,.03,d,{colour:pick(["9c8b7a","8d7d6d","a5947f","857565"]),kind:"bark",skip:"b",dirt:.2});if(k%3===0)F.box(k*w-.02,k*w+.02,0,3.2,.05,.09,{colour:"3f342d",kind:"metal",skip:"b",small:true});}});
  // Earth under the trees, and the dark safety surface of the playground (from above, 2022-06).
  for(const ring of WOODS)flat(ring,FLOOR(ring[0][0])+.04,{colour:"5d6844",kind:"pebble",dirt:0});flat([[246.6,178.6],[245.3,187.9],[240.4,193.1],[236.3,198.2],[243,201.2],[247.8,199.8],[273.1,188.7],[275.2,185.8],[270.6,180],[257,179.4]],10.16,{colour:"5f4540",kind:"pebble",dirt:0});
  // The deck: it reaches over the pavement at the corner and crosses the mouth of Chatham Road South (seen from below on 2022-05-04, from above on 2025-03-05).
  const DECK=[[290.1,186.5],[290.4,181],[289.6,174],[294,173.4],[297.5,170],[310,155.2],[331.8,144.6],[337.4,160.7],[296.3,180.4],[293.9,187.3]],top=10.1,low=6.4;
  flat(DECK,top,{colour:"8d9290",kind:"tile",dirt:.5});flat(DECK,low,{colour:"57534e",kind:"pebble",dirt:.1},-1);
  const sides=[[DECK[9],DECK[8]],[DECK[8],DECK[7]],[DECK[6],DECK[5]],[DECK[5],DECK[4]],[DECK[4],DECK[3]]];
  for(const [p,q] of sides){const F=wall(p,q);F.box(0,F.L,low-.12,top+.12,-.25,.02,{colour:"c4c2bc",kind:"panel",dirt:.45,skip:"b"});
    // Leaning glass panes between posts that taper upwards.
    const n=Math.round(F.L/2);for(let k=0;k<n;k++){const u=F.L*k/n,v=F.L*(k+1)/n;for(const s of [1,-1])street.tilt([[u+.1,0],[v-.1,0],[v-.1,1],[u+.1,1]].map(([a,b])=>{const [x,,z]=F.P(a,0,-.1-.18*b);return [...sd([x,z]),top+.15+b*.95];}),{colour:"8fa8a2",kind:"glass",dirt:.6,small:true},s>0?F.N(0,.2,1):F.N(0,-.2,-1));
      F.box(u-.05,u+.05,top,top+1.15,-.3,-.05,{colour:"a5a69f",kind:"metal",skip:"b",small:true});}
    F.pipe([[0,top+1.14,-.28],[F.L,top+1.14,-.28]],.035,{colour:"b9bbb6",kind:"metal",sides:6});}
  // Two round piers where the deck meets the garden. 推斷.
  for(const [x,z] of [[334,158],[330,148]])facing([x,z],[0,1]).pipe([[.5,0,0],[.5,low,0]],.6,{colour:"8f8c85",kind:"stone",sides:16});
  // The garden's terrace stands on a plain wall behind the trees of the pavement.
  const GARDEN=[[410.6,109.4],[381.9,130.3],[353.1,152],[341.9,158.5],[333.4,162.6],[331.4,156.6],[333.2,143],[336,134.8],[340.6,131.1],[347.6,116.4],[348.7,88.8],[351.4,57.6],[357.4,48.8],[357.1,23.4],[392.2,28.4],[393.9,45.1],[396.2,58.7],[404.9,68.5],[418.6,83.9],[418.6,89.8],[404.1,100.3]];
  void split;void pick;skirt(GARDEN,0,11,{colour:"a7a197",kind:"stone",dirt:.7});flat(GARDEN,top-.04,{colour:"cfc9bd",kind:"stone",dirt:.4});
}};
})();
