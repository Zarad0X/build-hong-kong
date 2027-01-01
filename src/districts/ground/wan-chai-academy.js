// 香港演藝學院（地標 hkapa）四周的地面：落車道旁的行人路和泊位、大樓梯腳、花園下層、告士打道入口前。樓、梯級和花園平台由地標做。
// 依據：行人路的灰褐磚、黃色路緣和白色泊位線照 2019-03-03 的照片；大樓梯前的深灰褐磚地照 2022-11-15 的照片；花園下層的三角平台、淺色 L 形地面和入口前的粉色地面由
// 2022-05-04、2025-04-15 的衛星圖讀出；梯腳 1.7 米和 0.45 米取自地標（官方三維模型）。照片頁見 studio/districts/wan-chai.md。
// 推斷：行人路闊 3 米、泊位的長闊、三角平台牆身的材料、梯腳前斜面的長度。
(window.HK_WC_SIDES??={}).academy={cuts:[],shrubs:[],make(kit){
  const K=window.HK_WC_KIT(kit),{street}=kit,{far,wall,area,line}=K;
  // ---- The covered drive: the wall of the teaching block runs from A to B, the walk lies along it. ----
  const A=[-377.8,36.7],B=[-306.1,112.5],L=far(A,B),t=[(B[0]-A[0])/L,(B[1]-A[1])/L],n=[t[1],-t[0]],at=(s,d)=>[A[0]+t[0]*s+n[0]*d,A[1]+t[1]*s+n[1]*d];
  const WALK=3,from=1.5,to=L-1.5,ring=[at(from,.02),at(to,.02),at(to,WALK),at(from,WALK)];
  area(ring,"80776d",{kind:"tile",y:.13,dirt:.6});
  for(const [p,q] of [[ring[2],ring[3]],[ring[1],ring[2]],[ring[3],ring[0]]]){const F=wall(p,q);F.box(0,far(p,q),0,.145,-.24,0,{colour:"a39468",kind:"stone",dirt:.7});}
  // Parallel bays along the walk, and a hatched strip by the doors of the theatre that is kept clear.
  for(let s=52;s<92;s+=5.6){const [a,b,c,d]=[at(s,WALK+.15),at(s,WALK+2.45),at(s+5.6,WALK+2.45),at(s+5.6,WALK+.15)];line(a,b);line(b,c);if(s+11.2>92)line(c,d);}
  for(const d of [9.2,11.9])line(at(60,d),at(88,d));for(let s=61;s<87;s+=2.2)line(at(s,9.2),at(s+1.4,11.9));
  // ---- Foot of the great stairs: dark paviours that rise to the first step. ----
  const slab=(q,ys,c,o={})=>{street.tilt(q.map((p,i)=>[p[0],-p[1],ys[i]]),{colour:c,kind:"tile",dirt:.8,...o},[0,1,0]);};
  {const a=[-458.15,37.05],b=[-451.9,30.75],u=[-.727,-.687],out=(p,d)=>[p[0]+u[0]*d,p[1]+u[1]*d],e=.45;
    slab([a,b,out(b,1),out(a,1)],[e,e,e,e],"6e655d");slab([out(a,1),out(b,1),out(b,7),out(a,7)],[e,e,.04,.04],"6e655d");
    const F=wall(out(a,.34),out(b,.34));F.box(0,far(a,b),e-.1,e+.012,-.3,0,{colour:"b6b2a8",kind:"stone",dirt:.6});
    for(const p of [a,b])street.tilt([p,out(p,1),out(p,7),out(p,7)].map((q,i)=>[q[0],-q[1],[e,e,.03,.03][i]]).slice(0,2).concat([[out(p,7)[0],-out(p,7)[1],.03],[p[0],-p[1],0]]),{colour:"8c857b",kind:"stone",dirt:.8},p===a?[-.69,0,.73]:[.69,0,-.73]);}
  // ---- Lower garden: a raised triangle of pale paviours before the two short flights, inside an L of light paving. ----
  {const c=[-447.6,54.5],d=[-447.6,79.2],e=[-423.6,79.2],top=1.7;
    area([[-455.3,44.5],[-454.3,46],[-447.6,54],d,e,[-420.5,80.6],[-421,85.4],[-455.6,85.4]],"c1beb4",{kind:"stone",y:.036,dirt:.35});
    area([c,d,e,[-428.6,74.2],[-432,70.4],[-437.5,64],[-441.9,59.6]],"a89c8e",{kind:"tile",y:top,dirt:.5});
    for(const [p,q] of [[c,d],[d,e]]){const F=wall(p,q);F.box(0,far(p,q),0,top-.05,-.12,.12,{colour:"a9a297",kind:"stone",dirt:.9});F.box(0,far(p,q),top-.1,top+.3,-.17,.17,{colour:"b4ada2",kind:"stone",dirt:.5});}}
  // ---- Before the main door on Gloucester Road. ----
  area([[-393.5,121.6],[-392.3,115],[-388.5,108],[-380.3,110.8],[-367.5,111.3],[-372,115],[-382.5,118],[-383,121.9]],"a3918a",{kind:"tile",y:.036,dirt:.5});
}};
