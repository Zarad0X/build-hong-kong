// The Kowloon Park side of Haiphong Road: the old stone retaining wall with its coping and lattice, the bank behind it and the old
// camphor trees that reach over the pavement. 2020 年至 2024 年的面貌。
// Line of the wall, the gateway and the trees (Government's register of old trees, YTM/1 to YTM/11, with their heights) from
// OpenStreetMap © contributors, ODbL. Heights and colours of the stone, the terrace, the hut and the gateway read off photographs of
// 2024-04-13 (two, cameras set by their own positions), 2020-02-25, 2020-03-28 and 2020-12-29; crowns from aerial pictures.
// 推斷：石塊的砌法、每枝樹椏的走勢，和海防道 28 至 105 米一段的牆高（照片只見到西面一段）。
(window.HK_TST_SIDES??={}).park=(()=>{
const {rnd,pick,grow,draw,rubble}=window.HK_STREET_OLD(77),mix=(a,b,k)=>a+(b-a)*k;
// Along the street s runs north and d west; the park lies to the north of the wall.
const spot=(s,d)=>[+(13-.0678*s-.9977*d).toFixed(2),+(200-.9977*s+.0678*d).toFixed(2)];
const EDGE=[[28.5,315.4],[85.5,316.4],[156.4,317.6],[167.5,317.2],[235.9,318]],edge=d=>{let i=0;while(i<EDGE.length-2&&d>EDGE[i+1][0])i++;const [a,b]=EDGE[i],[c,e]=EDGE[i+1];return mix(b,e,(d-a)/(c-a));};
// [d, s, height, crown radius, girth of the trunk (radius), lean towards the road]
const OLD=[[53,325.2,18,8.5,.5,1.2],[66,325.5,18,8.5,.55,1],[88.4,326.3,18,8.5,.55,1.4],[96.8,326.6,18,8.5,.5,1.6],[133.6,324.6,14,9,.55,1.8],[153.2,324.1,15,9,.5,1.8],
  [168.4,327.8,16,9,.55,1.2],[198.9,327.3,18,10,.6,2],[211.2,327.7,18,9.5,.55,2],[222.9,326.8,17,8.5,.45,1.8],[232.3,326.2,18,8.5,.5,1.8]];
// Height of the bank `back` metres behind the wall.
const bank=(d,back)=>d<130?2.05+Math.min(.5,Math.max(0,back)*.15):1.85+Math.min(1.7,Math.max(0,back)*.2);
const {limbs,shrubs}=grow(OLD,{place:(d,s)=>spot(s,d),foot:(d,s)=>bank(d,s-edge(d))-.25});
// Undergrowth on the bank and the ferns along the coping.
const near=(d,a,b)=>d>a&&d<b;
for(let d=31;d<234;d+=1.7+1.6*rnd()){if(near(d,127,143)||near(d,155,176))continue;const back=.9+rnd()*(d<130?1.6:6),w=.8+.9*rnd();shrubs.push([...(([x,z])=>[x,+(bank(d,back)-.12).toFixed(2),z])(spot(edge(d)+back,d)),+w.toFixed(2),+(w*(.55+.4*rnd())).toFixed(2),0]);}

return {cuts:[],shrubs,make({front,street}){
  // Every stretch is seen from the road: its left end is the western one. `at` turns the street's own metres into the frame's.
  const run=(d0,d1)=>{const F=front(edge(d1),d1,edge(d0),d0,{dirt:.7});F.at=([d,y,s])=>[d1-d,y,edge(d1)+(edge(d0)-edge(d1))*(d1-d)/(d1-d0)-s];return F;};
  const flat=(F,u0,u1,v,w0,w1,o)=>F.slope(u0,u1,v,w0,v,w1,o);
  // Weathered patches on a coping: pale where it has flaked, black where water runs over.
  const worn=(F,u0,u1,v0,v1,w,list,n)=>{for(let i=0;i<n;i++){const u=u0+rnd()*(u1-u0-1),l=.25+1.1*rnd(),a=v0+rnd()*(v1-v0)*.5;F.plane(u,Math.min(u1,u+l),a,mix(a,v1,.5+.5*rnd()),w+.006+i%3*.003,{colour:pick(list),kind:"patch",dirt:.6});}};
  const post=(F,u,v,h,w,c,r=.03)=>F.box(u-r,u+r,v,v+h,w-r,w+r,{colour:c,kind:"metal",skip:"u",small:true});
  // Diagonal lattice on posts, the strips crossing.
  const lattice=(F,u0,u1,v,h,w,c,step=.17)=>{
    for(let u=u0;u<u1;u+=step)for(const k of [1,-1]){const a=k>0?u:u+h,b=k>0?u+h:u;if(Math.max(a,b)>u1)continue;const t=.02;F.slab([[a-t,v],[a+t,v],[b+t,v+h],[b-t,v+h]],w,w,{colour:c,kind:"paint",dirt:.4});}
    for(const y of [v,v+h])F.plane(u0,u1,y-.025,y+.025,w+.004,{colour:c,kind:"paint",small:true});for(let u=u0;u<=u1;u+=2.2)post(F,u,v-.25,h+.35,w-.04,"4a4038");};

  // East of the hut (2024-04-13, 2020-03-28): grey-brown granite 1.47 m, a coping, a set-back ledge to 2.05 m, a planted
  // strip and a second, plastered wall that carries wire netting.
  const GREY=[["867761","746d5e","7d705c","6d6355","8a7b64"],["5e574d","53534e","6a6156","4f4840","6f6556"]];
  for(const [d0,d1] of [[28.5,57],[57,85.5],[85.5,107],[107,128.3]]){
    const F=run(d0,d1),L=F.L;rubble(F,0,L,1.47,GREY,"857c6b");
    F.box(0,L,1.47,1.67,-.4,.09,{colour:"8a8375",kind:"stone",dirt:.9,skip:"b"});worn(F,0,L,1.48,1.66,.09,["b9b4a8","aca596","4d4a42","5b564b","6f695c"],Math.round(L*.9));
    F.box(0,L,1.67,2.05,-.6,-.28,{colour:"645846",kind:"stone",dirt:1,skip:"bu"});worn(F,0,L,1.7,2.04,-.28,["4a4336","7a705c","39342c","6f6552"],Math.round(L*.7));
    F.slope(0,L,2.02,-.6,2.5,-3.6,{colour:"5a4b3a",kind:"plaster",dirt:.9});
    F.plane(0,L,2.4,3.5,-3.6,{colour:"77716a",kind:"plaster",dirt:1});F.box(0,L,3.5,3.6,-3.85,-3.55,{colour:"8a857b",kind:"stone",dirt:.9,skip:"bu"});
    for(let u=.4;u<L;u+=2.4)post(F,u,3.6,1.5,-3.7,"3c4038");for(const y of [3.7,4.35,5.05])F.plane(0,L,y-.015,y+.015,-3.69,{colour:"4b4f48",kind:"metal",small:true});
    for(let u=0;u<L;u+=.3)for(const k of [1,-1]){const a=k>0?u:u+1.35,b=k>0?u+1.35:u;if(Math.max(a,b)<L)F.slab([[a-.006,3.7],[a+.006,3.7],[b+.006,5.05],[b-.006,5.05]],-3.7,-3.7,{colour:"565a54",kind:"metal",dirt:.2});}
    flat(F,0,L,3.55,-3.6,-14,{colour:"5a5a45",kind:"plaster",dirt:.9});
  }
  // The end of the wall turns in beside the hut.
  front(edge(128.3),128.3,edge(128.3)+4,128.35).box(0,4,0,2.05,-.02,.02,{colour:"77706a",kind:"stone",dirt:1,skip:""});

  // The tiled hut (2024-04-13): dark brown tiles, a deep band of paler ones round the top, a lattice window, a blue door.
  {
    const a=132.5,b=141.5,s0=317.4,s1=322.6,tile="4a3a33",band="a08a7e",F=front(s0,b,s0,a,{dirt:.35}),E=front(s0,a,s1,a,{dirt:.35}),W=front(s1,b,s0,b,{dirt:.5});
    for(const G of [F,E,W]){const L=G.L;G.plane(0,L,0,4.2,0,{colour:tile,kind:"tile"});G.box(-.35,L+.35,4.2,5.7,-.3,.35,{colour:band,kind:"tile",dirt:.35,skip:"b"});
      for(let v=4.35;v<5.7;v+=.15)G.plane(-.35,L+.35,v-.006,v+.006,.356,{colour:"7d695f",small:true});for(let u=0;u<L;u+=.3)G.plane(u-.005,u+.005,4.2,5.7,.354,{colour:"7d695f",small:true});}
    street.area([[s0,a],[s1,a],[s1,b],[s0,b]],"7f7a70",{kind:"plaster",y:5.55,dirt:.9});
    E.plane(.7,4.6,2.75,3.45,.02,{colour:"2b2624"});lattice(E,.7,4.6,2.78,.62,.05,"d9d6cc",.16);
    F.plane(F.L-1.5,F.L-.3,.05,3.9,.03,{colour:"3f8fc0",kind:"paint",dirt:.4});F.plane(F.L-4.6,F.L-1.8,.4,3.4,.03,{colour:"7fa8b8",kind:"paint",dirt:.5});F.plane(F.L-4.3,F.L-2.1,2,3.1,.036,{colour:"e4e6e0",kind:"paint",dirt:.3});
  }
  // The wall between the hut and the gateway, a plain rendered piece with a green gate (2020-12-29).
  const OCHRE=[["a4947a","ac9c80","9c8e74","b6a588","a29985"],["a8977a","928264","9f8e70","b3a282","968a70"]];
  const bankside=(d0,d1,green=true)=>{
    const F=run(d0,d1),L=F.L;rubble(F,0,L,1.62,OCHRE,"b4aa96");
    F.box(0,L,1.62,1.82,-.42,.1,{colour:"baa27a",kind:"stone",dirt:.75,skip:"b"});worn(F,0,L,1.63,1.81,.1,["d2b68d","c1a880","a48d66","8a7656","d8c49c"],Math.round(L*1.1));
    if(green)lattice(F,.1,L-.1,1.95,.62,-.55,"5f7468");
    F.slope(0,L,1.8,-.42,3.55,-9,{colour:"54463a",kind:"plaster",dirt:.95});flat(F,0,L,3.5,-9,-14,{colour:"54503c",kind:"plaster",dirt:.95});
  };
  bankside(142.2,156.4);
  {
    const F=run(156.4,167.5),L=F.L,u=d=>167.5-d;                                  // d 161 to 164.5 rendered, gate from 157.4 to 160.6
    F.box(u(164.5),u(161),0,2.1,-.3,0,{colour:"8d8a82",kind:"plaster",dirt:.95});F.box(0,u(164.5),0,1.82,-.4,.02,{colour:"a08c68",kind:"stone",dirt:.8});
    rubble(F,0,u(164.5),1.62,OCHRE,"b4aa96");F.box(u(157.4),L,0,1.9,-.4,.02,{colour:"8d8a82",kind:"plaster",dirt:.9});gate(F,u(160.8),u(157.4));
    F.slope(0,u(161),1.8,-.4,3.5,-9,{colour:"54463a",kind:"plaster",dirt:.95});
  }
  bankside(167.5,170.6);
  // The gateway of the path into the park, green posts and bars (2020-02-25).
  function gate(F,u0,u1){for(const u of [u0,u1]){F.box(u-.24,u+.24,0,2.45,-.42,.06,{colour:"3c5745",kind:"paint",dirt:.7,skip:""});F.box(u-.32,u+.32,2.45,2.6,-.5,.14,{colour:"47634f",kind:"paint",dirt:.6,skip:""});}
    for(let u=u0+.36;u<u1-.28;u+=.14)F.box(u-.012,u+.012,.12,2.05,-.2,-.176,{colour:"2c3f33",kind:"metal",skip:"",small:true});for(const v of [.16,1.1,2.02])F.box(u0+.24,u1-.24,v-.025,v+.025,-.21,-.166,{colour:"2c3f33",kind:"metal",skip:"",small:true});}
  gate(run(170.6,174.4),.25,3.55);
  bankside(174.4,204);bankside(204,235.9);

  const BARK=["5a4c40","53473c","62544a","4e4239"];
  // Each tree is drawn in the frame of its own stretch, joint by joint.
  OLD.forEach(([d],tree)=>{const F=run(d-10,d+10);draw(F,F.at,tree,pick(BARK));});
}};})();
