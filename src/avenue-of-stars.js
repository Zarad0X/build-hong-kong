// Centreline in the cultural-centre survey frame, simplified from OSM 667356811.
// Mitering the deck at the bends keeps the sea gap open in front of the Regent.
window.buildAvenueOfStars=function(detail){
  const {T,root,pi,body,frame,base:b,far,studio,hk,m,v,rand,put,line,quad,slab,tree,shrub,sweep,ellipse,material,finish}=kowloonParts(detail,"avenue");
  const stone=material("#ded2c0"),slate=material("#776e65"),silver=material("#adb0ac",.49),patina=material("#786253",.54),
    teak=material("#8c4626"),teak2=material("#b67548"),gold=material("#d3a15b",.39,{metalness:.44}),
    ink=material("#49382a"),canvas=material("#eee6d6"),light=material("#efd8ae",.32,{emissive:0xffcf77,emissiveIntensity:.32});
  hk.masonry(stone,.45,.23,1);hk.masonry(slate,.242,.165,1);hk.satin(patina,.54);hk.satin(gold,.42);
  const axis=[[261,47],[278.5,59.3],[279.3,63.5],[309,89],[315.3,91],[462,79.84],[470.5,77.43],[550,-16.9],[596,-71.4],[604.6,-84.3],[613.8,-103.4],[629,-145],[643,-184],[651,-206]];
  if(far)root.userData.lodPath=axis.map(([x,z])=>[x-466,z-78]);
  const dirs=axis.slice(1).map(([x,z],i)=>Math.atan2(axis[i][1]-z,x-axis[i][0]));
  const width=[7.3,7.4,7.5,8.8,8.8,8.2,8.2,7.8,7.9,7,7.4,7.8,7.8,7.2];
  function edge(i,u){
    const a=dirs[i-1]??dirs[0],c=dirs[i]??a,t=(a+c)/2,r=u/Math.cos((c-a)/2);
    return [axis[i][0]-466+Math.sin(t)*r,axis[i][1]-78+Math.cos(t)*r];
  }
  const half=axis.map((_,i)=>edge(i,width[i])),inner=axis.map((_,i)=>edge(i,-width[i]));
  slab(stone,[...half,...inner.slice().reverse()],-.84,.04,m.granite);
  const gap=([x,z],[u,q])=>Math.hypot(x-u,z-q);
  const centre=axis.map((_,i)=>edge(i,0));
  const span=(a,c)=>frame(a[0],a[1],Math.atan2(a[1]-c[1],c[0]-a[0]));
  const spans=centre.slice(1).map((q,i)=>span(centre[i],q));
  // Paired inclined stanchions with a continuous timber cap and a warm line below.
  const markers=[];
  for(let i=0;i<dirs.length;i++){
    const f=spans[i],L=gap(centre[i],centre[i+1]);
    const steps=Math.ceil(L/8.35);
    for(let j=0;j<steps;j++){
      const x=L*(j+.5)/steps;
      f.box(m.granite,x,-1.993,0,.88,2.44,11.38);
      for(const s of [-1,1])f.cyl(m.iron,x,-2.13,s*5.42,.54,2.74);
    }
    for(let s of [1,-1]){
      const path=s>0?half:inner,a=path[i],c=path[i+1],F=span(a,c),len=gap(a,c);
      F.box(slate,len/2,.052,-s*.51,len,.038,1.04);
      F.box(patina,len/2,.073,-s*1.08,len,.021,.057);
      F.box(m.pale,len/2,-.289,0,len+.1,.56,.28);
      F.box(light,len/2,-.49,s*.156,len,.077,.052);
      if(s<0&&(i<2||i>4))continue;
      const count=Math.ceil(len/1.45);
      const offset=u=>s*(.135*Math.cos(u*.39)-.233);
      const pt=(u,y)=>F.at(u,y,offset(u)+s*.16*y);
      for(let j=0;j<count;j++){
        const u=j*len/count,w=(j+1)*len/count;
        if(s<0&&((i===4&&u>len-7.62)||(i===6&&u>len-16)||i>6))continue;
        const h=1.165+.062*Math.sin(.367*u),end=1.165+.062*Math.sin(.367*w);
        line(patina,pt(u,h),pt(w,end),.146,.32);
        line(silver,pt(u,.1),pt(u,h),.071,.073);
        if(!far){
          line(silver,pt(u,.11),F.at(u,.066,offset(u)-s*.17),.05,.077);
          for(let k=1;k<=7;k++)line(k===7?light:silver,pt(u,.13+h*k*.109),pt(w,.13+end*k*.109),k===7?.024:.012);
        }
        if(s>0&&i>=2&&j%3===1)markers.push([F,(u+w)/2,(h+end)/2,offset((u+w)/2)+.19]);
      }
      for(let j=6;j<len-2;j+=15.5){
        if(i===4&&j>=34&&j<54)continue;
        const t=-s*1.04;
        F.cyl(m.iron,j,2.4,t,.069,4.81);F.cyl(m.iron,j,.49,t,.159,.96);
        F.ball(light,j,4.91,t,.195,.256,.195);
        F.cyl(m.silver,j,4.69,t,.149,.082);
        if(!far)for(let k=0;k<6;k++)F.cyl(m.iron,j+.189*Math.cos(k*pi/3),4.92,t+.189*Math.sin(k*pi/3),.012,.315);
      }
    }
    if(!far)for(let j=1;j<L;j+=2.42){
      f.box(m.granite,j,.048,0,.037,.023,11.73);
      for(let k=0;k<6;k++)f.cyl(k%2?m.granite:slate,j+rand()*1.98,.057,(rand()-.5)*10.45,.09+rand()*.19,.019);
    }
  }
  // Skewed plates with procedural paired palms. These are illustrative casts.
  function cast(F,u,y,d,index){
    const f=F.sub(u,d,pi,y+.099);
    const points=[[-.29,-.188],[.552,-.188],[.289,.188],[-.552,.188]];
    const rect=h=>points.map(([a,c])=>f.at(a,h,c));
    const top=rect(.023),bottom=rect(-.014);
    quad(index%7!==2?gold:m.silver,...top);
    top.forEach((a,i)=>quad(patina,a,top[(i+1)%4],bottom[(i+1)%4],bottom[i]));
    if(far)return;
    put(print,printInk,f.at(0,.027,0),v(.73,1,.364),f.t);
  }
  const print=new T.PlaneGeometry(1,1).rotateX(-pi/2);
  const printInk=far?null:new T.MeshStandardMaterial({side:T.DoubleSide,alphaTest:.35,roughness:.61,map:hk.canvas(1024,512,c=>{
    for(const s of [-1,1]){
      c.save();c.translate(516+s*170,224);c.scale(s*.8,.8);c.rotate(-.1);
      const fill=c.createRadialGradient(0,12,20,0,12,191);
      fill.addColorStop(0,"#392b22");fill.addColorStop(.68,"#584133");fill.addColorStop(1,"#2e241f");
      c.fillStyle=fill;c.lineJoin="round";c.lineWidth=5;c.strokeStyle="#ecce8c";
      const hand=new Path2D("M -33 143 C -71 121 -79 75 -101 49 L -147 -10 Q -148 -34 -123 -21 L -76 20 Q -56 32 -64 -16 L -85 -156 Q -84 -185 -61 -169 L -28 -47 Q -23 -38 -22 -52 L -24 -202 Q -10 -232 4 -204 L 18 -52 Q 24 -35 27 -55 L 44 -192 Q 57 -211 71 -188 L 68 -37 Q 72 -20 79 -36 L 112 -132 Q 133 -146 137 -121 L 101 3 C 93 66 97 115 52 141 Q 5 163 -33 143 Z");
      c.stroke(hand);c.fill(hand);c.clip(hand);
      c.lineWidth=2;c.strokeStyle="#c49761";
      for(const path of ["M-51 13 Q-4 29 -1 113","M-53 23 Q-2 7 80 35","M-24 7 Q62 0 101 -25","M-18 144 Q28 112 70 137","M-98 -85 L-56 -91 M-19 -121 L11 -126 M32 -108 L85 -105 M90 -61 L140 -48"])c.stroke(new Path2D(path));
      c.restore();
    }
    c.fillStyle="#44362c";c.font="21px Georgia";c.fillText("香 港    星 光 大 道",48,428);
    c.font="17px Georgia";c.fillText("AVENUE OF STARS   ·   HONG KONG",48,459);
    for(let i=0;i<15;i++)for(let j=0;j<15;j++)if((i*j+i+j*3)%7<3)c.fillRect(819+i*5,42+j*5,5,5);
  })});
  markers.forEach((p,i)=>cast(...p,i));
  const choice=markers.find(([f,u])=>f.at(u,0,0).x>-102),[mp,mu,my,md]=choice;
  const plaque=mp.at(mu,my+.112,md);
  if(!far){
    const texture=hk.canvas(1024,124,c=>{
      c.fillStyle="#f1ce97";c.textAlign="center";c.font="52px Georgia";c.fillText("星 光 大 道    AVENUE OF STARS",512,80);
    });
    const name=new T.Mesh(new T.PlaneGeometry(.59,.081).rotateX(-pi/2),new T.MeshBasicMaterial({map:texture,transparent:true}));
    name.position.copy(mp.at(mu-.817,my+.118,md));name.rotation.y=mp.t+pi;body.add(name);
  }
  const bridge=frame(-4,1.84,.078);
  bridge.box(stone,0,-.37,-14.84,7.45,.81,29.68);
  for(const s of [-1,1]){
    bridge.box(patina,s*3.56,1.14,-17.9,.144,.156,20.8);
    for(let i=0;i<15;i++)bridge.cyl(m.iron,s*3.56,.596,-8.1-i*1.43,.045,1.13);
    for(let i=0;i<6;i++)bridge.box(silver,s*3.56,.23+i*.142,-17.9,.036,.024,20.8);
  }
  // Twisting steel trellises. The ribs flare towards the water and roll over
  // one another. Each transverse blade follows that same warped surface.
  const bulb=new T.SphereGeometry(.055,6,4),ribs=material("#c8bda6",.47,{metalness:.21});
  function shade(f,scale){
    const spot=(u,t)=>{
      const a=t*1.81;
      const x=u*(2.74+4.82*t*t),z=-4.7+10.55*t*t-1.69*t-2.7*u*u*t*t;
      return f.at(x*scale,.21+scale*(6.33*Math.sin(a)-.97*u*u*t+.31*u*t),z*scale);
    };
    const shape=(u,t,along)=>{
      const du=spot(u+.001,t).sub(spot(u-.001,t)).normalize(),dt=spot(u,t+.001).sub(spot(u,t-.001)).normalize();
      const n=du.clone().cross(dt).normalize();
      return [(along?du:dt).multiplyScalar(along?.078:.056),n.multiplyScalar(along?.173:.119)];
    };
    for(let i=-5;i<=5;i++)sweep(i%2?canvas:ribs,t=>spot(i/5,t),t=>shape(i/5,t,true),far?9:26);
    for(let i=1;i<=14;i++){
      const t=Math.sqrt(i/14);
      sweep(ribs,r=>spot(2*r-1,t),r=>shape(2*r-1,t,false),far?6:18);
    }
    slab(m.pale,ellipse(f,0,-4.73*scale,5.31,1.57),.065,.49);
    slab(stone,ellipse(f,0,-4.73*scale,4.52,1.24),.47,.96);
    slab(m.green,ellipse(f,0,-4.73*scale,4.34,1.09),.95,1);
    for(let i=0;i<36;i++)shrub(f,(rand()-.5)*7.81,1.19,-4.73*scale+(rand()-.5)*1.27,.48,.29,.38);
    for(let i=-3;i<=3;i++)put(bulb,light,spot(i/5,.64).add(v(0,-.17,0)),v(1,1,1));
  }
  const stations=[[4,44],[4,122],[6,44],[7,37]];
  for(const [i,x] of stations)shade(spans[i].sub(x,0),i===7?.94:1);
  function bench(f){
    // Low curved benches with an open timber seat.
    for(const side of [-1,1])f.box(stone,side*1.47,.29,0,.35,.53,.73);
    for(let k=0;k<7;k++)sweep(teak2,t=>f.at(3.46*(t-.5),.54+.19*Math.pow(Math.abs(2*t-1),4),.106*(k-3)),()=>[v(0,.035,0),f.at(0,0,.047).sub(f.at(0,0,0))],12);
  }
  for(const [i,x] of [[4,9],[4,29],[4,56],[4,77],[4,98],[4,115],[4,132],[6,14],[6,67],[6,95],[7,21],[7,53],[9,10],[10,13],[11,32]]){
    const f=spans[i].sub(x,i===4?5.6:4.87);
    bench(f);
    for(const s of [-1,1]){
      f.cyl(m.silver,2.34*s,.52,0,.183,.91);f.cyl(m.iron,2.34*s,.97,0,.189,.103);
    }
  }
  // Ventilated wooden enclosure with a folded opening towards the promenade.
  function kiosk(f){
    f.box(m.iron,0,1.89,0,8.38,3.57,3.92);
    for(let s of [-1,1]){
      const side=f.sub(0,s*2,s===1?0:pi);
      for(let i=0;i<=60;i++){
        const x=(i-30)*.139,wave=.36*Math.sin(x*1.43);
        const lo=.84+.17*Math.cos(x*.84),h=2.99+wave*.4;
        const mat=i%4?teak:teak2;
        side.box(mat,x,lo/2,.097,.105,lo-.092,.19);
        if(s===1&&Math.abs(x)<2.4){
          side.box(m.glass,x,1.73,.079,.16,1.61,.14);
          side.beam(mat,[x,2.54,.17],[x,2.91,1.39+.27*wave],.107,.132);
        }else side.beam(mat,[x,lo+.043,.14],[x,h,.45+wave],.096,.141);
        side.beam(mat,[x,s===1&&Math.abs(x)<2.4?2.91:h,s===1&&Math.abs(x)<2.4?1.39+.27*wave:.45+wave],[x,4.03+wave,.17],.091,.155);
      }
      for(let i=-13;i<=13;i++)f.box(teak2,4.23*s,1.97,i*.151,.196,3.79,.104);
    }
    f.box(m.pale,0,1.05,2.29,5,.118,.79);
    f.box(m.seal,0,2.24,2.21,4.61,.45,.14);
    f.label("星 光 大 道    AVENUE OF STARS",0,2.25,2.29,4.31,.361);
    for(let i=-5;i<=5;i++){
      f.cyl(i%3?gold:teak,i*.38,1.27,2.19,.082,.31);
      f.cyl(m.pale,i*.38,1.44,2.19,.085,.048);
    }
  }
  kiosk(spans[4].sub(17,-4.42));kiosk(spans[6].sub(84,-4.48));
  for(const [i,u] of [[6,27],[6,109],[7,5],[7,62],[10,28],[11,17]]){
    const f=spans[i].sub(u,-4.97);
    slab(stone,ellipse(f,0,0,4.31,1.71),.067,.51);
    slab(m.green,ellipse(f,0,0,3.91,1.33),.505,.55);
    tree(f,0,.55,0,4.66);
    for(let n=0;n<15;n++)shrub(f,(rand()-.5)*6.78,.73,(rand()-.5)*1.76,.51,.28,.46);
  }
  // Abstract commemorative bronzes, using original silhouettes.
  for(const [i,u] of [[4,4.3],[8,7.41],[11,14.5]]){
    const f=spans[i].sub(u,-2.94);
    f.cyl(m.granite,0,.38,0,1.02,.64);f.cyl(gold,0,.72,0,.95,.072);
    for(let j=0;j<11;j++){
      const a=j*2*pi/11;
      sweep(j%2?gold:patina,t=>{
        const r=.55-.46*Math.sin(pi*.86*t),q=a+2.05*t;
        return f.at(Math.cos(q)*r,.73+2.05*t,Math.sin(q)*r);
      },()=>[v(.061,0,0),v(0,0,.061)],12);
    }
    f.ball(gold,0,3.04,0,.42,.42,.42);
    f.beam(gold,[-.21,2.62,0],[-.42,3.62,0],.061);
    f.beam(gold,[.21,2.62,0],[.42,3.62,0],.061);
    f.cyl(gold,0,3.7,0,.552,.128);
  }
  const water=studio?window.taiOReflectiveWater(T,root,-2.48,670,559,{center:[0,-106],resolution:[768,512],bodyTint:"#80bbcc",reflectionStrength:1.31}):null;
  const look=(i,x,y,z,a,phi,distance,fieldOfView)=>({target:spans[i].at(x,y,z).toArray(),theta:dirs[i]+a,phi,distance,fieldOfView});
  if(water)water.surface.renderOrder=99;
  root.userData.detailViews={
    walk:look(4,45,3.51,-.21,-1.41,1.648,22,52),
    bay:{target:[-8,1,-103],theta:.65,phi:.66,span:326,frameWidth:538,mobile:{theta:-.82,span:559,frameWidth:369}},
    trellis:look(4,44,3.43,-.42,.77,1.677,13.32,49),
    prints:{target:plaque.toArray(),theta:mp.t+pi+.13,phi:.74,distance:1.11,fieldOfView:45,mobile:{distance:1.55}},
    kiosk:look(4,17,2,-4.42,.52,1.578,10.44,43),
    steps:look(4,77,.85,5.6,2.25,1.396,5.87,41),
    jetty:look(4,126,1,.1,.73,1.105,43,47),
    night:{...look(4,89,2.84,.03,-1.18,1.51,53,41),lightScale:[.27,.22,.28]}
  };
  const result=finish(),set=root.userData.setPreviewView;
  result.userData.setPreviewView=key=>{
    set(key);water?.setLevel(-2.48,key==="night");
    light.emissiveIntensity=key==="night"?2.61:.32;
    ribs.emissive.setHex(key==="night"?0x663917:0);
  };
  return result;
};
