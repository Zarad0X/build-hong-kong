// North is local −Z. Keep the low block, connecting galleries, forecourt
// and garden on one datum. The shrine stands on its own raised terrace.
window.buildCityHall=detail=>{
  const {far,pi,hk,mat,glass,metal,box,tube,beam,face,slab,edge,ring,tree,ground,roof,base,body,done}=window.makeLandmarkParts("cityhall",detail);
  const white=mat(0xe9e7de),stone=mat(0xcabcaa),tile=mat(0xaba697),dark=mat(0x374247),grey=mat(0x7e8280),cream=mat(0xd9d1bd);
  const steel=metal(0x889397),bronze=metal(0x584939),green=mat(0x374f32),lawn=mat(0x789849),pool=mat(0x294344,.19,.2),ochre=mat(0xb38352);
  const pane=glass("grid",0x3d5462,.33,58,4.2),teal=glass("foyer",0x0f5969,.29,21,5.5),shade=glass("shade",0x22323d,.27,18,4);
  hk.masonry(stone,.83,.44,1);hk.masonry(tile,.53,.53,1);hk.masonry(cream,1.8,.9);hk.masonry(white,2.36,1.22);
  const rand=hk.rng(576);
  box(ground,tile,3,-.08,-6.75,178,.3,114.5);
  for(let x=-81;x<=39;x+=6)box(ground,cream,x,.09,-49,.48,.05,29.2);
  for(let z=-62;z<-36;z+=6)box(ground,cream,-21,.096,z,126,.048,.48);
  function grid(g,e,y,h,n,rows,m,frame,depth){
    const {panel:p,w}=e,a=w/n,b=h/rows;
    p(g,m,0,y+h/2,0,w,h,.21);
    for(let i=0;i<=n;i++)p(g,frame,a*i-w/2,y+h/2,depth*.38,depth*.58,h,depth);
    for(let k=0;k<=rows;k++){
      const v=y+k*b;
      p(g,frame,0,v,depth*.31,w+.21,depth*.69,depth*.93);
      if(k===rows||far)continue;
      p(g,dark,0,v+.59,.11,w,.81,.065);
      for(const t of [.24,.52,.79])p(g,steel,0,v+b*t,.174,w,.061,.126);
      for(let i=0;i<n;i++){
        const x=(i+.5)*a-w/2;
        p(g,steel,x,v+b*.5,.158,.066,b,.13);
        if(rand()<.19)p(g,grey,x,v+b*.87,.14,a-.29,b*.17,.045);
      }
    }
  }
  // High Block: switch the opaque service strip at the west end when
  // walking from the north facade around to Connaught Road.
  box(body,white,-61,28.08,40,33.78,56.16,21.1);
  for(const s of [-1,1]){
    const z=40+s*10.62,x=-57.43;
    grid(body,edge([x-s*13.19,z],[x+s*13.19,z]),4.6,47.3,10,11,pane,white,.48);
    grid(body,edge([-74.05-s*3.31,z],[-74.05+s*3.31,z]),4.6,47.3,1,11,shade,white,.34);
    grid(base,edge([-61-s*16.56,z],[-61+s*16.56,z]),.21,4.35,11,1,shade,steel,.23);
    box(body,grey,-61,53.82,z,33.12,3.6,.15);
    for(let k=0;k<(far?4:21);k++)box(body,steel,-61,52.12+k*(far?.87:.164),z+s*.145,33,.062,.14);
    for(const a of [-1,1])box(body,white,-61+a*16.82,28,z,.52,56,.89);
    box(roof,white,-61,56.51,z,33.94,2.38,.49);
    box(roof,white,-61+s*16.65,56.51,40,.49,2.38,21);
    box(roof,grey,-61+s*16.9,28.13,40,.09,.17,21);
    if(!far)for(let z0=31;z0<50;z0+=2.77)box(body,stone,-61+s*16.905,27.9,z0,.048,55.4,.038);
  }
  box(roof,grey,-61,56.15,40,32.2,.18,20.57);
  // Stair to the registry and its inset double doors.
  box(base,white,-55.9,2.47,24.55,6.25,4.94,9.74);
  for(let i=0;i<27;i++)box(base,stone,-55.9,.09*(i+1),11.7+i*.306,5.9,.18*(i+1),.317);
  for(const s of [-1,1]){
    const x=-55.9+s*3;
    for(let i=0;i<27;i++)box(base,white,x,.09*(i+1)+.33,11.7+i*.306,.36,.18*(i+1)+.66,.34);
    box(base,white,x,5.2,24.62,.4,.68,9.74);
    beam(base,bronze,[x,1.1,11.4],[x,5.95,19.91],.087);
    box(base,bronze,x,5.95,24.62,.092,.09,9.52);
    for(let k=0;k<=10;k++)box(base,steel,x,.93+Math.min(k,5)*.97,11.47+1.69*k,.057,.46,.057);
    box(base,white,-55.9+s*1.65,6.92,28.58,.39,4.21,1.66);
    box(base,steel,-55.9+s*.16,6.04,28.83,.058,.69,.1);
  }
  box(base,shade,-55.9,6.71,28.98,3.25,3.65,.16);
  box(base,white,-55.9,8.81,28.59,3.74,.55,1.85);
  box(base,steel,-55.9,6.69,28.83,.061,3.57,.12);
  if(!far)hk.lettering(base,"婚 姻 登 記 處",2.57,.3,-55.9,8.8,27.64,pi,"#373d42");
  // Low block with full height north glazing over the recessed foyer.
  const low=[[-10.9,-34.4],[42.1,-34.4],[42.1,-28.9],[85.6,-28.9],[85.6,-1.35],[35.7,-1.35],[35.7,4.7],[30.7,4.7],[30.7,25],[24.4,25],[24.4,36.8],[-6.2,36.8],[-6.2,0],[-10.9,0]];
  slab(body,cream,low,4.38,16.84);slab(roof,grey,low,21.22,.11);
  ring(low,({panel:p,w})=>{
    p(roof,white,0,21.55,0,w+.12,.7,.27);
    p(body,stone,0,4.63,.1,w,.42,.29);
    if(w<6)return;
    const n=Math.round(w/4.34);
    for(let i=0;i<n;i++){
      const x=w*((i+.5)/n-.5);
      if(!far)for(const h of [8,13,18])p(body,grey,x,h,.034,.107,.94,.095);
      p(base,white,x,2.3,-1.21,.43,4.6,.49);
    }
    p(base,shade,0,2.23,-1.67,w+.22,4.35,.29);
    for(let i=1;i<2*n;i++)p(base,steel,w*(i/(2*n)-.5),2.22,-1.49,.093,4.35,.12);
  });
  grid(body,edge([34,-34.63],[-9.23,-34.63]),5.32,12.68,11,2,teal,steel,.22);
  grid(body,edge([-5.87,36.9],[23.53,36.9]),6.3,11.24,8,2,pane,white,.35);
  for(const x of [-9.47,34.22])box(body,white,x,11.51,-34.73,.42,13.01,.66);
  box(base,white,12.45,4.65,-35.91,49.2,1,6.95);
  for(let i=0;i<6;i++){
    const x=8.3+i*3;
    grid(base,edge([x+1.45,-33.35],[x-1.45,-33.35]),.19,3.93,2,1,pane,steel,.14);
    if(!far)for(const s of [-1,1])box(base,bronze,x+.18*s,1.32,-33.59,.044,1,.09);
  }
  if(!far){
    hk.lettering(base,"香 港 大 會 堂",6.65,.63,19.88,4.67,-39.42,pi,"#40494b");
    hk.lettering(base,"HONG KONG CITY HALL",9.82,.53,10.88,4.66,-39.42,pi,"#40494b");
  }
  // Roof plant enclosed by parapets and parallel louvres over the auditorium.
  for(const [x,z,w,d,h] of [[61,-15,36,23,.32],[14,-14,19,12,1.16],[9,8,26,7,2.18],[15,25,8,12,.54],[32,-9,8,13,.48]]){
    box(roof,white,x,21.33+h/2,z,w,h,d);
    box(roof,dark,x,21.35+h,z,w-.88,.065,d-.91);
    for(let i=1;i<w/3;i++)box(roof,steel,x-w/2+i*3,21.44+h,z,.15,.16,d-.66);
    if(!far)for(let i=1;i<d-.68;i+=.42)box(roof,grey,x,21.416+h,z+i-d/2,w-1,.06,.106);
  }
  for(let i=0;i<5;i++){
    const x=-1+i*4.6;
    tube(roof,steel,x,22.06,-25,1.78,1.52,1.54);tube(roof,dark,x,22.87,-25,1.39,.12);
    if(!far)for(let j=0;j<7;j++)box(roof,grey,x,22.97,-25,.22,.07,2.42,j*pi/7);
  }
  // The long level gallery meets the stair landing at the high block.
  function canopy(x,z,w,d,n,y){
    box(base,white,x,y,z,w,.76,d);
    box(base,grey,x,y+.39,z,w-.4,.065,d-.4);
    for(let i=0;i<=n;i++){
      const u=x+(w-1)*(i/n-.5);
      for(const s of [-1,1])box(base,white,u,y/2,z+s*(d/2-.46),.32,y,.34);
      if(!far)box(base,cream,u,y-.39,z,.18,.15,d);
    }
  }
  canopy(-10.35,41.77,67.3,10,12,4.57);
  canopy(-36.28,-36.63,49.82,5.61,9,4.65);
  for(let i=0;i<11;i++)box(base,white,-11.16+i*4.73,2.18,-38.64,.28,4.31,.28);
  for(const [x,z,w,d] of [[-60.45,-5.4,.34,62.8],[-38.62,-32.6,43.7,.42],[-16.9,-28,.32,9.12],[-16.9,-9.32,.32,25.37]]){
    box(base,stone,x,1.1,z,w,2.06,d);box(base,white,x,2.18,z,w+.12,.16,d+.12);
  }
  const C=-38.56;
  box(base,stone,C,.72,-13.65,30.38,1.29,28.34);
  for(const s of [-1,1]){
    box(base,lawn,C+9*s,1.39,-13.65,7.02,.12,24.2);
    for(const z of [-4.6,-22.15])box(base,lawn,C+3.14*s,1.39,z,4.86,.12,6.36);

  }
  for(let i=0;i<7;i++)box(base,stone,C,.09*(7-i)+.08,.64+i*.34,4.83,.18*(7-i),.36);
  box(base,pool,C,1.41,-13,10.98,.12,10.84);
  for(const s of [-1,1]){
    box(base,grey,C+5.5*s,1.49,-13,.12,.18,11);
    box(base,grey,C,1.49,-13+s*5.42,11,.18,.12);
    box(base,stone,C,1.51,-13+s*4.45,1.41,.25,2.62);
  }
  const perimeter=(r)=>Array.from({length:12},(_,i)=>[C+r*Math.sin((i+.5)*pi/6),-13+r*Math.cos((i+.5)*pi/6)]);
  slab(body,grey,perimeter(3.95),1.46,.41);
  slab(body,stone,perimeter(3.82),1.87,3.93);
  ring(perimeter(3.82),({panel:p,w,r,pt},i)=>{
    const open=i===11||i===5;
    if(open){
      p(body,dark,0,3.4,.032,w-.46,3.09,.097);
      for(const s of [-1,1])p(body,bronze,.76*s,3.4,.11,.087,3.2,.14);
    }else if(!far){
      for(let k=0;k<7;k++)p(body,grey,0,2.16+k*.51,.015,w,.016,.017);
      if(i===2||i===8)hk.lettering(body,"1941   –   1945",1.41,.24,...pt(0,3.9,.035),r,"#564438");
    }
  });
  slab(roof,cream,perimeter(4.14),5.77,.22);
  ring(perimeter(4.14),({pt,w})=>{
    face(roof,ochre,pt(-w/2,6),pt(w/2,6),[C,6.75,-13]);
    beam(roof,bronze,pt(w/2,6),[C,6.75,-13],.046);
  });
  tube(roof,bronze,C,6.96,-13,.085,.49);
  function planter(x,z,r){
    box(ground,stone,x,.43,z,r*2,.75,r*2);
    box(ground,green,x,.98,z,r*2+.08,.64,r*2+.08);
    if(!far)for(let i=0;i<12;i++)tube(ground,i%3?green:lawn,x+(rand()-.5)*1.68*r,1.31,z+(rand()-.5)*1.68*r,r*.23,.22,r*.17,7);
  }
  function lamp(x,z,h){
    tube(ground,dark,x,h/2,z,.062,h);tube(ground,dark,x,.4,z,.18,.73,.1);
    tube(ground,white,x,h+.15,z,.13,.47,.235,6);tube(ground,dark,x,h+.48,z,.27,.19,.064,6);
    if(!far)for(const s of [-1,1])beam(ground,dark,[x+s*.12,h-.1,z],[x+s*.224,h+.38,z],.044);
  }
  // Finely clipped hedge, border and inset paving around the pool.
  for(const s of [-1,1]){
    box(base,cream,C+5.78*s,1.49,-13,.36,.12,11.84);
    box(base,cream,C,1.49,-13+s*5.77,11.83,.12,.36);
    for(let i=0;i<3;i++)box(base,grey,C,1.645,-13+s*(4+i*.48),1.39,.014,.026);
    box(base,green,C+12.59*s,1.68,-13.6,.53,.48,24.4);
    box(base,green,C+6.63*s,1.68,-25.79,12.45,.48,.54);
    if(!far)for(let j=0;j<62;j++){
      tube(base,j%4?green:lawn,C+12.57*s+rand()*.17,1.97,-25.56+j*.39,.26,.15,.19,7);

    }
    for(let i=0;i<5;i++)lamp(C+s*15.92,1.2-i*6.15,2.58);
    for(let i=0;i<7;i++)planter(C+s*18.06,-27+i*4.31,1.09);
    planter(-55.9+s*3.21,10.34,.61);
  }
  for(let i=0;i<6;i++){
    const x=-13.6-i*7.63;
    planter(x,27.4,1.83);tree(ground,x,1.1,27.4,6.8+rand()*2);
    if(!far)for(let j=0;j<3;j++)box(ground,bronze,x,.59,25.29+j*.16,3.54,.09,.14);
  }
  for(let i=0;i<4;i++){
    tree(ground,-11.88,.12,2+i*6.1,7.36);
    tree(ground,-80.42,.1,-26+i*13,10.31);
  }
  for(let i=0;i<9;i++)lamp(-73+i*13.26,-45.5,4.97);
  // Static folded cloth. Small emblems use the same surface as the folds.
  const red=mat(0xc51f2b),yellow=mat(0xffdf54);
  for(let i=0;i<2;i++){
    const x=19+i*4.55;
    tube(ground,steel,x,6.1,-43.6,.084,12.2,.055);
    box(ground,stone,x,.32,-43.6,1.14,.58,1.14);
    const flag=(u,v,t=0)=>[x-u,12.06-v-.11*u,-43.6+.135*Math.sin(3.7*u)+t];
    for(let k=0;k<24;k++){
      const a=k/10,b=a+.101;
      face(ground,red,flag(a,0),flag(b,0),flag(b,1.6),flag(a,1.6));
    }
    for(const t of [-.023,.023])for(let k=0;k<5;k++){
      const a=2*pi*k/5;
      if(i){
        const pt=(r,b)=>flag(1.2+r*Math.sin(a+b),.8-r*Math.cos(a+b),t);
        face(ground,white,pt(.03,0),pt(.26,-.48),pt(.44,.28),pt(.22,.42));
      }else{
        const [u,v]=[[.39,.39],[.78,.14],[.94,.32],[.93,.54],[.77,.7]][k];
        const star=j=>flag(u+(k?.078:.223)*Math.sin(2*pi*j/5),v-(k?.078:.223)*Math.cos(2*pi*j/5),t);
        for(let j=0;j<5;j++)face(ground,yellow,flag(u,v,t),star(j),star(j+2));
      }
    }
  }
  for(const x of [-65,-48,-31,-14,3,34]){
    planter(x,-42.55,1.22);
    tree(ground,x,1.13,-42.53,5.92+rand()*1.62);
    for(let k=0;k<4;k++)box(ground,bronze,x,.56,-44.12-k*.12,4.64,.094,.096);
    for(const s of [-1,1])box(ground,grey,x+s*1.83,.33,-44.3,.23,.56,.58);
  }
  for(let i=0;i<10;i++){
    const x=-62+i*10;
    box(ground,grey,x,.178,-61.6,1.05,.17,.42);
    if(!far)for(let j=0;j<10;j++)box(ground,dark,x-.45+.1*j,.27,-61.6,.045,.044,.37);
  }
  for(const x of [-72,-30,10,29])for(let j=0;j<3;j++){
    const z=-54+j*1.2;
    tube(ground,steel,x,.55,z,.091,.94);tube(ground,white,x,.87,z,.097,.076);
  }
  // Neighbouring City Gallery and multi-storey car park define the east lane.
  box(ground,grey,63.36,9.81,-41.76,45.78,19.5,15.42);
  grid(ground,edge([85.9,-49.56],[40.64,-49.56]),.64,17.73,14,5,shade,steel,.24);
  grid(ground,edge([86.34,-34.23],[86.34,-49.6]),.52,16.87,5,5,pane,steel,.22);
  box(ground,white,63.3,4.48,-50.7,45.9,.36,2.66);
  for(let k=0;k<=6;k++)box(ground,steel,40.98+7.42*k,2.33,-51.57,.23,4.58,.23);
  if(!far)hk.lettering(ground,"展 城 館   CITY GALLERY",12.33,.79,62.3,5.55,-50,pi,"#fcfcfa");
  box(ground,dark,69.7,5.11,24.1,36.37,10.2,45.91);
  for(let i=1;i<=3;i++)box(ground,white,69.7,i*3.52-.18,24.1,38.67,1.14,47.52);
  for(const s of [-1,1]){
    for(let i=0;i<10;i++)box(ground,white,69.7+s*18.91,5.5,1.02+i*5.12,.35,10.92,.53);
    for(let i=0;i<9;i++)box(ground,white,51.11+i*4.65,5.5,24.1+s*23.46,.51,10.92,.41);
  }
  for(let j=0;j<16;j++){
    const x=52.23+j*2.22;
    for(const z of [4.76,15.8,26.97,38.47])box(ground,grey,x,10.929,z,.081,.029,4.62);
  }
  for(const [x,z,w,d] of [[-61,40,46,32],[15,0,63,96],[59,-16,59,42]])hk.contact(ground,x,.133,z,w,d,.49);
  return done({
    orbit:{target:[0,18,-5],theta:-2.82,phi:1.09,span:134,frameWidth:227,mobile:{theta:-2.35,phi:.81,span:197,frameWidth:193}},
    foyer:{target:[13.3,8,-35],theta:-2.94,phi:1.76,distance:32,fieldOfView:56},
    registry:{target:[-55.9,5.13,23.1],theta:3.11,phi:1.75,distance:18.54,fieldOfView:54},
    memorial:{target:[-38.6,3.05,-13],theta:.42,phi:1.34,distance:16,fieldOfView:53},
    garden:{target:[-38.5,1,-10],theta:-.32,phi:.58,distance:48,fieldOfView:56},
    high:{target:[-59,26,29],theta:2.48,phi:1.72,distance:47,fieldOfView:53},
    colonnade:{target:[-7.7,2.29,-36.17],theta:-1.59,phi:1.57,distance:27,fieldOfView:50},
    south:{target:[-4,11,27],theta:.41,phi:1.25,span:96,frameWidth:198},
    plan:{target:[2,7,-7],theta:pi,phi:.054,span:146,frameWidth:209}
  });
};
