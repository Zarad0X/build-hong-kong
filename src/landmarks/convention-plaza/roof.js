// The podium roof, 51 to 52 m up, as the official orthophoto model shows it: the hotels' lagoon, the children's pool, the
// apartments' blue pool, two tennis courts, a pavilion with slatted roofs, and trees everywhere else.
window.CONVENTION_PLAZA=window.CONVENTION_PLAZA||{};
window.CONVENTION_PLAZA.roof=K=>{
  const{m,garden:g,flat,prism,B,post,quad,wall,T,hk}=K,F=(k,pts,y)=>flat(k,pts,y,{g});
  // Points read on the picture of the roof (11.65 points a metre).
  const px=(...v)=>{const r=[];for(let i=0;i<v.length;i+=2)r.push([(v[i]-830)/11.65,(v[i+1]-590)/11.6]);return r;};
  const disc=(x,z,r,n=14)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i/n*2*Math.PI),z+r*Math.sin(i/n*2*Math.PI)]);
  const smooth=p=>{for(let k=0;k<2;k++)p=p.flatMap((a,i)=>{const b=p[(i+1)%p.length];return[[a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]];});return p;};
  // Roof edge behind the walls, then the garden floors.
  F(m.concrete,[[-102.7,23.5],[-80,46.4],[-28.2,46.5],[34,46.7],[90.7,46.8],[107.7,29.9],[107.7,-30.2],[89.5,-48.1],[-84,-48.4],[-102.6,-30.5]],51.3);
  F(m.terrace,[[-60,-40],[72,-40],[72,23],[-76,23],[-76,-2]],51.6);F(m.soil,[[-76,-26],[-42,-26],[-42,-2],[-76,-2]],51.68);F(m.soil,[[44,-26],[66,-28],[88,-12],[88,2],[66,22],[44,22]],51.68);F(m.soil,[[6,-6],[44,-6],[44,1],[6,1]],51.68);
  F(m.terrace,[[-54,0],[-13.6,0],[-13.6,19.5],[-54,19.5]],52.1);
  const lagoon=smooth(px(640,155,700,165,800,185,900,195,980,195,1020,165,1090,140,1130,160,1175,195,1180,240,1130,265,1170,290,1120,298,1080,275,980,280,920,265,840,265,750,278,720,260,700,230,660,215,640,190));F(m.lagoon,K.far?lagoon:K.inset(lagoon,1.1),51.72);
  const wading=smooth(px(680,575,900,577,1000,585,1060,620,1230,620,1290,650,1300,700,1260,735,1250,770,1130,750,1080,775,990,790,980,815,690,815));F(m.play,wading,52.16);
  const kidney=smooth(px(228,640,250,612,290,620,330,600,365,620,385,655,430,680,447,715,430,757,390,776,350,762,330,730,325,690,290,680,250,682));F(m.blue,kidney,52.17);K.pools={lagoon,wading,kidney};F(m.blue,disc(-47.6,12.3,1.65),52.17);
  // Tennis courts with their lines, fences and lamps.
  F(m.tennisOut,[[-9.5,23.6],[65.5,23.6],[65.5,43.6],[-9.5,43.6]],52.3);
  for(const x of[-3,34.7]){const a=27,b=38,e=x+23.8;F(m.tennis,[[x,a],[e,a],[e,b],[x,b]],52.34);const l=(x0,x1,z0,z1)=>B(m.line,x0,x1,52.34,52.37,z0,z1,g);
    for(const z of[a,a+1.37,b-1.37,b])l(x,e,z-.05,z+.05);for(const u of[x,x+5.5,e-5.5,e])l(u-.05,u+.05,a,b);l(x+5.5,e-5.5,32.45,32.55);if(K.far)B(m.black,x+11.86,x+11.94,52.34,53.3,a-.9,b+.9,g);}
  for(let x=-9.5;x<=65.6;x+=7.5)for(const z of[23.6,43.6])post(m.concrete,x,52.3,56.2,z,.07,g);
  for(const z of[23.6,43.6])for(const y of[53.3,56.2])B(m.concrete,-9.5,65.5,y-.04,y+.04,z-.04,z+.04,g);
  for(const x of[-9.5,28,65.5])for(const y of[53.3,56.2])B(m.concrete,x-.04,x+.04,y-.04,y+.04,23.6,43.6,g);
  // Pavilion: two slatted roofs across a flat one, a lower slatted wing, a dark opening.
  const slats=(x0,x1,z0,z1,y)=>{for(let z=z0;z<z1;z+=.62)B(m.slat,x0,x1,y-.16,y,z,z+.26,g);for(const x of[x0+.3,x1-.3]){B(m.slat,x-.12,x+.12,y-.5,y-.16,z0,z1,g);for(const z of[z0+1,(z0+z1)/2,z1-1])post(m.concrete,x,51.6,y-.5,z,.16,g);}};
  slats(-14.4,-8.6,-23.4,-4,58.5);slats(3.8,9.5,-23.4,-4,58.5);B(m.plant,-8.6,3.8,56.9,57.4,-18.2,-8.6,g);B(m.dark,-8,3.2,51.6,56.9,-17.6,-9.2,g);slats(9.6,19,-16.4,-7.6,56.2);B(m.concrete,19,27.4,51.6,55.8,-16.3,-7.7,g);B(m.groove,19.3,27.1,55.8,56,-16,-8,g);B(m.dark,20,26.4,51.6,54.4,-7.7,-7.62,g);B(m.plant,-31,-14.4,55,55.4,-13.3,-6.5,g);B(m.concrete,-30,-15,51.6,55,-12.5,-7.5,g);
  // Skylight over the porch hall, glass lean-to north of the apartments, lift houses, low roofs.
  prism(m.concrete,[[-24.4,23.4],[-10.3,23.4],[-10.3,38.6],[-24.4,38.6]],51.3,57.9,{g,cap:m.dark});for(let i=0;i<=5;i++){const x=-21.5+2.2*i;B(m.concrete,x-.1,x+.1,57.9,58.15,23.6,38.4,g);}for(let z=24;z<39;z+=2.4)B(m.concrete,-21.5,-10.5,57.9,58.15,z-.1,z+.1,g);
  quad(m.dark,[-71.6,57,26.6],[-24.6,57,26.6],[-24.6,55.6,22.8],[-71.6,55.6,22.8],[[0,0],[47,0],[47,4],[0,4]],g);B(m.concrete,-29,67.3,51.4,52.3,43.6,46.6,g);wall([-24.6,22.8],[-71.6,22.8],[[51.3,55.6,m.dark]],{g,flush:true});
  prism(m.concrete,[[-41,-33.6],[-36,-37],[-36,-46],[-24.5,-46],[-24.5,-33],[-28.5,-33]],51.3,55.6,{g,cap:m.plant});prism(m.terrace,[[-41.5,-29.5],[-37,-33.5],[-28.6,-33.5],[-28.6,-27],[-38,-27]],56.7,57.2,{g,under:true});
  prism(m.plant,[[40,-29],[48,-29],[48,-13],[40,-13]],55.2,55.6,{g,under:true});for(const[x,z]of[[40.5,-28.5],[47.5,-28.5],[40.5,-13.5],[47.5,-13.5]])post(m.concrete,x,51.6,55.2,z,.2,g);prism(m.plant,[[39,-46],[45,-46],[45,-36],[39,-36]],51.3,52.7,{g});
  prism(m.concrete,[[-62.5,2],[-56,2],[-56,13.5],[-62.5,13.5]],52.1,56,{g,cap:m.slat});
  // The long covered walk between the children's pool and the courts (55.8 m in the official model).
  B(m.plant,-50,66,55.5,55.8,20.6,23.2,g);for(let x=-49;x<66;x+=5.7)for(const z of[20.9,22.9])post(m.concrete,x,51.4,55.5,z,.13,g);
  // Trees: thick ones to the east and west, single ones round the pools.
  const rnd=hk.rng(1101),kinds=["camphor","flame","acacia","slender","terminalia","veteran","paperbark"];let planted=0;const tree=(x,z,h)=>{planted++;if(planted%6===0)K.plants.palm(x,51.6,z,h*.8,{kind:planted%12?"fan":"royal",seed:planted});else K.plants.tree(x,51.6,z,h,{kind:kinds[planted%kinds.length],seed:planted});};
  for(const[x0,x1,z0,z1,n]of[[-74,-44,-24,-3,22],[46,84,-22,16,34],[10,40,-5,-1,7],[-24,2,-3.5,-1,6],[31,44,6,20,8],[-10,0,-46,-38,5],[16,31,-46,-40,5]])for(let i=0;i<n;i++){const x=x0+rnd()*(x1-x0),z=z0+rnd()*(z1-z0);if(x>60&&x-60>24-Math.abs(z+2)*.9)continue;tree(x,z,5+rnd()*3.5);}
  for(const[x,y,h]of[[870,110,8],[690,130,7],[1150,150,7],[540,365,9],[690,260,6],[430,455,7],[470,130,6],[380,330,6],[1030,300,4]]){const[[a,b]]=px(x,y);tree(a,b,h);}
  // The row of tilted dark panels on stands along the edge below the Grand Hyatt's north-west corner (photographs of 2014, 2015, 2019).
  for(let i=0;i<8;i++){const t=(i+.5)/8,x=-100.8+16.8*t+1,z=-31.8-16.4*t+1,a=-Math.PI*.75,o=new T.Object3D();o.rotation.set(0,a,0);const q=o.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-.45)),at=(u,y,v,w,h,d,r)=>K.box(g,m.black,x+u*Math.cos(a)+v*Math.sin(a),y,z-u*Math.sin(a)+v*Math.cos(a),w,h,d,r);
    at(0,56.5,0,2.5,.16,2.3,q);for(const u of[-.75,.75]){at(u,54,.1,.2,4.9,.26,a);at(u,55.7,-.35,.14,.14,1.2,a);}at(0,54.9,.1,1.5,.5,.2,a);at(0,52.4,.1,1.5,.16,.16,a);}
};
