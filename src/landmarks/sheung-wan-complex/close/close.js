// Only for the two close models: what one sees within the open bays and beside the doors.
(window.SHEUNG_WAN_COMPLEX??={}).close=ctx=>{
  const {T,hk,M,NE,SE,SW,group,quad,fbox,tube,face,towers}=ctx,g="details",[east,north,south,west]=towers;
  // Downlights in the ceilings of the open bays over the two Queen's Road entrances.
  for(const [t,a,b,y] of [[west,-23,-14.4,10.9],[west,-21.2,-15.9,15.4],[south,14.4,22.8,10.1],[south,16,21.4,15.05]])
    for(let u=a+.6;u<b;u+=1.3)for(const e of [.9,1.9,2.8])fbox("sw",g,M.lamp,u-.07,u+.07,SW(y)-.03,SW(y)-.012,t.D-e-.07,t.D-e+.07);
  // Pots on the sills, no two alike: small blue ones and trailing plants at the Sports Centre, leafy shrubs that
  // hang over the edge at the Civic Centre (2022-08, 2021-09, 2022-04); a few along the low wall by the gate (2024-01).
  const sprays=[1,2,3,4,5].map(n=>hk.spray(n,34+n*7)),leaf=["#5d7a45","#46693a","#7c8f52","#6f5a44"].map(c=>new T.MeshStandardMaterial({color:c,roughness:.85,vertexColors:true,side:T.DoubleSide})),glaze=new T.MeshStandardMaterial({color:"#3f5f86",roughness:.4}),clay=new T.MeshStandardMaterial({color:"#95583f",roughness:.85});glaze.name="pot_blue";clay.name="pot_clay";leaf.forEach((m,i)=>m.name="leaf_"+i);
  // w, h: half width and height of the plant; drop: how far it hangs before the wall.
  const pot=(f,u,y,d,w,h,n,drop=0)=>{const F=face[f],q=.09+.05*(n%3),m=n%3?clay:glaze;fbox(f,g,m,u-q,u+q,y,y+q*1.7,d-q,d+q);fbox(f,g,m,u-q-.015,u+q+.015,y+q*1.5,y+q*1.75,d-q-.015,d+q+.015);
    const add=(dy,dd,sx,sy,sz,k)=>{const o=new T.Mesh(sprays[(n+k)%5],leaf[(n*3+k)%7===6?3:(n+k)%3]);o.position.set(...F.at(u,y+dy,d+dd));o.scale.set(sx,sy,sz);o.rotation.y=n*1.9+k;o.name="plant";group(g).add(o);};
    add(q*1.7+h*.7,0,w,h,w*.9,0);if(drop)add(.05-drop*.35,.3,w*.8,drop*.75,.2,1);};
  for(const [u,w,h,n,drop] of [[14.5,.22,.2,3,0],[15.1,.3,.34,1,.45],[15.7,.16,.42,2,0],[16.5,.34,.26,6,.6],[17.3,.2,.2,4,0],[17.8,.26,.46,5,0],[19.4,.3,.24,7,.4],[20.1,.18,.32,9,0],[20.6,.32,.4,8,.5],[21.7,.2,.18,12,0]])pot("sw",u,SW(8.1),south.D-.3,w,h,n,drop);
  for(const [u,w,h,n,drop] of [[-21,.5,.62,1,.35],[-20.3,.42,.44,4,0],[-19.8,.34,.7,2,0],[-19.1,.38,.3,5,.4],[-17.6,.46,.4,8,.3],[-16.9,.3,.34,10,0]])pot("sw",u,SW(13.6),west.D-.45,w,h,n,drop);
  for(const [u,w,h,n] of [[-6.8,.24,.34,1],[-6.3,.3,.26,5],[-5.6,.2,.42,2],[-4.7,.28,.3,7],[-3.4,.22,.24,4]])pot("ne",u,1.02,33.62,w,h,n);
  // Fans of the air-conditioners in the open bays.
  const fan=(f,u,y,d,r)=>{const F=face[f],n=16;for(let i=0;i<n;i++){const p=q=>F.at(u+r*Math.cos(q/n*6.2832),y+r*Math.sin(q/n*6.2832),d);quad(g,M.grille,F.at(u,y,d),p(i),p(i+1),null,F.n);}
    for(let k=1;k<4;k++)fbox(f,g,M.plant,u-r,u+r,y-r+k*r/2-.012,y-r+k*r/2+.012,d,d+.02);};
  for(const [u,h] of [[-17.8,[1.66]],[-16.7,[.38,1.08]],[-14.95,[.42,1.2]]])for(const y of h)fan("sw",u,SW(8.75)+y,west.D-1.18,.3);
  for(const u of [-9.9,-4.85,5,10])fan("se",u,SE(10.6)+.39,25.52,.29);fan("sw",16.05,SW(8.9)+.35,south.D-2.78,.27);
  // Inside the market: drum fans under the ceiling, foam boxes and crates with greens, on both sides of the stair.
  const drum=(u,y,d,r)=>{const F=face.sw;tube(g,M.grille,F.at(u,y,d-.16),F.at(u,y,d+.16),r,16);tube(g,M.steel,F.at(u,y,d+.16),F.at(u,y,d+.18),r*.94,16);for(let k=0;k<4;k++){const a=k*.785;for(const s of [1])quad(g,M.grille,F.at(u-Math.cos(a)*r*.9,y-Math.sin(a)*r*.9-.02,d+.185),F.at(u+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9-.02,d+.185),F.at(u+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9+.02,d+.185),F.at(u-Math.cos(a)*r*.9,y-Math.sin(a)*r*.9+.02,d+.185),F.n);}
    tube(g,M.steel,F.at(u,y+r,d),F.at(u,SW(5.7),d),.02,5);};
  drum(6.5,2.55,25.3,.3);drum(9.1,2.5,24.6,.34);drum(-7.2,2.7,24.8,.3);
  const greens=["#6c8650","#b98a50","#a2584a","#e8e2cc","#8a9f68"].map((c,i)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.9});m.name="produce_"+i;return m;}),rnd=hk.rng(77);
  for(const [u,z,w,h] of [[6.3,24.6,1.5,.8],[8.3,24.9,1.6,.72],[10.4,24.3,1.6,.85],[-6.6,23.6,1.5,.8],[-8.5,24.1,1.3,.8]])for(let i=0;i<3;i++){const x=u-w/2+w*(i+.5)/3,e=w/6-.03;fbox("sw",g,i%2?M.white:M.panel,x-e,x+e,h,h+.16,z-.3,z+.34);
    for(let k=0;k<9;k++){const a=x-e+.05+rnd()*(e*2-.1),d=z-.2+rnd()*.45,s=.05+rnd()*.04;fbox("sw",g,greens[(i+u*3|0)%5<0?0:(i+(u*3|0)+30)%5],a-s,a+s,h+.12,h+.2+rnd()*.08,d-s,d+s);}}
  for(const [u,z,w] of [[5.8,26,.5],[7.4,25.8,.6],[8.9,25.95,.55],[-6.1,25.6,.55],[-8.9,25.5,.6]])for(let k=0;k<2+(u*10&1);k++)fbox("sw",g,k?M.white:M.plant,u-w/2+k*.03,u+w/2+k*.03,k*.3,k*.3+.28,z-.2,z+.2);
  // The green umbrella at the right-hand opening (2021-11).
  {const F=face.sw,P=(i,r,y)=>F.at(6+r*Math.cos(i*.7854),y,27.9+r*Math.sin(i*.7854));tube(g,M.steel,F.at(6,.04,27.9),F.at(6,2.62,27.9),.022,6);fbox("sw",g,M.plant,5.8,6.2,.02,.14,27.7,28.1);
    for(let i=0;i<8;i++){const n=[Math.cos((i+.5)*.7854)*.45,.9,Math.sin((i+.5)*.7854)*.45];quad(g,M.umbrella,P(i,.55,2.44),P(i+1,.55,2.44),P(i+1,1.05,2.12),P(i,1.05,2.12),n);quad(g,M.umbrella,F.at(6,2.6,27.9),P(i,.55,2.44),P(i+1,.55,2.44),null,n);quad(g,M.umbrella,P(i,1.05,2.12),P(i+1,1.05,2.12),P(i+1,1.05,1.98),P(i,1.05,1.98),n);}}
  // Pipes across the yellow-lit wall on the left.
  for(const y of [2.75,2.95,3.1])tube(g,M.trim,face.sw.at(-9.3,y,22.2),face.sw.at(-5.4,y,22.2),.035,6);
  // Rain-water pipes in the joints, seen beside every tower.
  for(const [x,z] of [[11.3,27.1],[-11.1,27.1],[11.25,-27.2],[-10.95,-27.2]])tube(g,M.trim,[x,NE(14),z],[x,72,z],.09,8);
};
