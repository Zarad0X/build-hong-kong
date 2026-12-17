// Court paint and roof approaches registered to the satellite orthoimage.
window.buildChoiHungCourts=({
  T,map,deck,planting,lamps,plan,stats,group,m,mat,v,box,cyl,ball,beam,frame,line,face,shape,slab,rect,
  label,point,fence,instance,leaf,cylinder,random,tau
})=>{
  const garage=group("choi_hung_garage_structure",deck),court=group("choi_hung_rooftop_courts",deck);
  const basketball=group("choi_hung_basketball",court),badminton=group("choi_hung_badminton",court);
  const roofGarden=group("choi_hung_roof_garden",court),stairs=group("choi_hung_car_park_stairs",deck);
  const bridges=group("choi_hung_roof_links",deck),fittings=group("choi_hung_court_fittings",court);
  const floor=plan.find(o=>o.kind==="parking"),Y=floor.roof,x0=9.99,x1=57.59,z0=40.18,z1=125.89;
  const curvePoints=map?24:76;
  const scuffed=mat("#b6b2a6",.89,{map:m.grey.map,bumpMap:m.grey.bumpMap,bumpScale:.017});
  const hoopPaint=mat("#367185",.76,{metalness:.21});
  const rim=mat("#913f31",.69,{metalness:.19});
  const net=mat("#ded8c4",.89);
  const board=mat("#dedccf",.85,{map:m.white.map});

  function flat(p,m,x,z,X,Z,y){
    shape(p,m,rect(x,X,z,Z),y,{repeat:1.12});
  }
  function stroke(p,m,points,y,w=.051){
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[X,Z]=points[i],l=Math.hypot(X-x,Z-z)||1;
      const dx=(Z-z)*w*.5/l,dz=-(X-x)*w*.5/l;
      face(p,m,[v(x-dx,y,z-dz),v(x+dx,y,z+dz),v(X+dx,y,Z+dz),v(X-dx,y,Z-dz)],null,true);
    }
  }
  function loop(p,m,poly,y,w){
    stroke(p,m,[...poly,poly[0]],y,w);
  }
  function ring(x,z,r,segments=curvePoints){
    return Array.from({length:segments},(_,j)=>[x+r*Math.cos(tau*j/segments),z+r*Math.sin(tau*j/segments)]);
  }
  const bounds=[
    {x:20.03,X:44.72,z:77.44,Z:91.88,edge:75.37,end:93.52},
    {x:20.17,X:44.82,z:93.59,Z:108.08,edge:92.11,end:110.29}
  ];
  slab(garage,m.paleBlue,scuffed,floor.outline,Y-.29,Y);
  if(!map){
    const lowerPlan=rect(x0+.32,x1-.25,z0+.22,z1-.25);
    slab(garage,m.grey,m.tarmac,lowerPlan,-.29,.087,[rect(x1-9.3,x1-.25,z0+.22,z0+13.7)]);
    slab(garage,m.paleBlue,m.tarmac,lowerPlan,2.64,2.89,[rect(x1-10.7,x1-.25,z0+.22,z0+14.1)]);
    slab(garage,m.grey,m.tarmac,lowerPlan,-2.51,-2.33);
    const grid=[40.55,49.36,58.91,68.21,77.73,87.11,96.45,105.91,115.44,125.34];
    for(const [j,z] of grid.entries()){
      for(const x of [10.13,20.52,33.87,44.06,57.46]){
        const y=x>50&&j<2?2.92:1.65;
        box(garage,m.paleBlue,x,y,z,.72,x>50&&j<2?5.58:8.10,.752);
        if(x>50&&j>1)box(garage,m.white,x,.29,z,.729,.64,.78);
      }
      for(const y of [2.51,5.34])box(garage,m.warmed,(x0+x1)*.5,y,z,x1-x0-.91,.308,.36);
    }
    for(const y of [.19,2.92]){
      for(const x of [x0+.33,x1-.27]){
        const f=frame(garage,x,0,x>x0+10?Math.PI/2:-Math.PI/2);
        const s=x>x0+10?-1:1;
        for(let j=2;j<grid.length;j++){
          const a=grid[j-1],b=grid[j];
          const [u,U]=s<0?[-b,-a]:[a,b];
          fence(f,u+.45,U-.45,y+.026,.012,{height:.96,step:.156,paint:m.railing});
        }
        f.box(m.paleBlue,(z0+z1)*s/2,y-.065,0,z1-z0,.19,.233);
      }
      const north=frame(garage,0,z0+.091,Math.PI);
      fence(north,-x1+.49,-x0-.41,y,.035,{height:.86,step:.18,paint:m.railing});
    }
    // The east driveway continues into the first parking level instead of hitting a façade.
    const swing=[
      v(x1+4.45,.046,45.98),v(x1-.11,-.067,44.75),v(x1-7.72,-.56,44.88),v(x1-12.27,-2.325,48.21)
    ];
    const path=new T.CatmullRomCurve3(swing),w=4.55;
    for(let k=0;k<30;k++){
      const a=path.getPoint(k/30),b=path.getPoint((k+1)/30),d=path.getTangent(k/30),e=path.getTangent((k+1)/30);
      const A=a.clone().add(v(-w*.5*d.z,0,w*.5*d.x)),B=a.clone().add(v(w*.5*d.z,0,-w*.5*d.x));
      const C=b.clone().add(v(w*.5*e.z,0,-w*.5*e.x)),D=b.clone().add(v(-w*.5*e.z,0,w*.5*e.x));
      face(garage,m.tarmac,[A,B,C,D]);
      for(const [a,b] of [[A,D],[B,C]])beam(garage,m.safety,a.clone().add(v(0,.031,0)),b.clone().add(v(0,.031,0)),.031,.122);
    }
    const entry=frame(garage,x1+.117,50.1,Math.PI/2);
    entry.box(m.paleBlue,0,2.62,0,8.31,.40,.34);
    label(entry,0,2.61,.189,4.75,.36,["彩虹邨停車場  CHOI HUNG ESTATE CAR PARK"],{color:"#42392a",bg:"#e3ce93",factor:.63});
    label(entry,1.72,1.83,.208,1.27,.35,"入口 ENTRY",{bg:"#f0d487",color:"#45422d",factor:.59});
    for(const x of [14.17,23.91,37.0,51.4])for(const y of [.123,2.92])for(let i=0;i<15;i++){
      const z=49.28+i*4.65;
      box(garage,m.whiteLine,x,y+.020,z,4.11,.017,.051);
      if((i+Math.round(x))%3===0)car(x,y,z+1.93,(i+Math.round(x))%m.cars.length,x>30?-1:1);
    }
    function car(x,y,z,i,s){
      const f=frame(garage,x,z,s*Math.PI*.5);
      f.box(m.cars[i],0,y+.44,0,1.74,.519,4.17);
      f.box(m.cars[i],0,y+.77,.055,1.55,.214,2.64);
      f.box(m.panes[6],0,y+.925,.073,1.38,.358,2.12);
      f.box(m.cars[i],0,y+1.10,.073,1.40,.119,1.98);
      for(const a of [-1,1])for(const b of [-1,1]){
        line(f,m.black,[a*.78,y+.244,b*1.27],[a*.89,y+.244,b*1.27],.249,.249,cylinder);
        f.box(b===1?m.white:m.red,a*.603,y+.51,b*2.097,.31,.108,.045);
      }
    }
  }

  // The roof has a low parapet and open views. Railings sit at the landings and the garden edges.
  const gates=[[61.56,66.47],[115.21,120.68]];
  function parapet(f,u,U,d){
    f.box(m.paleBlue,(u+U)*.5,Y+.514,d,U-u,1.031,.264);
    f.box(m.white,(u+U)*.5,Y+1.06,d,U-u,.17,.411);
    f.box(m.white,(u+U)*.5,Y+.061,d,U-u,.130,.322);
  }
  const east=frame(fittings,x1,0,Math.PI/2),west=frame(fittings,x0,0,-Math.PI/2);
  const near=frame(fittings,0,z1),far=frame(fittings,0,z0,Math.PI);
  const eastOpenings=[[z0,z0],[42.25,45.46],gates[0],[111.88,115.02],[z1,z1]];
  for(let i=1;i<eastOpenings.length;i++)parapet(east,-eastOpenings[i][0],-eastOpenings[i-1][1],0);
  parapet(west,z0,gates[1][0],0);parapet(west,gates[1][1],z1,0);
  parapet(near,x0,39.7,0);parapet(near,44.1,x1,0);parapet(far,-x1,-x0,0);

  for(const [i,b] of bounds.entries()){
    const {x,X,z,Z}=b,midZ=(z+Z)*.5,center=(x+X)*.5;
    flat(basketball,m.terra,x-1.74,b.edge,X+1.59,b.end,Y+.009+i*.001);
    flat(basketball,m.green,x,z,X,Z,Y+.018);
    for(const side of [-1,1]){
      const baseX=side<0?x:X;
      const pivot=baseX-side*1.16,R=6.41,l=z+.862,u=Z-.862;
      const theta=Math.asin((u-midZ)/R);
      const segment=Array.from({length:curvePoints+1},(_,k)=>{
        const a=-theta+2*theta*k/curvePoints;
        return [pivot-side*Math.cos(a)*R,midZ+Math.sin(a)*R];
      });
      const edgeX=segment[0][0];
      const bluePatch=[[baseX,l],...segment,[baseX,u]];
      shape(basketball,m.blue,bluePatch,Y+.025,{repeat:1.1});
      const foul=baseX-side*5.38,t0=midZ-2.13,t1=midZ+2.13;
      const key=[[baseX,t0],[foul,t0],[foul,t1],[baseX,t1]];
      shape(basketball,m.green,key,Y+.034,{repeat:1.08});
      const cap=Array.from({length:curvePoints/2+1},(_,k)=>{
        const a=(-.50+k/(curvePoints/2))*Math.PI;
        return [foul-side*1.70*Math.cos(a),midZ+1.70*Math.sin(a)];
      });
      shape(basketball,m.golden,cap,Y+.038,{repeat:1.23});
      stroke(basketball,m.whiteLine,[[baseX,l],[edgeX,l],...segment.slice(1),[baseX,u]],Y+.046,.060);
      loop(basketball,m.whiteLine,key,Y+.050,.052);
      stroke(basketball,m.whiteLine,cap,Y+.052,.051);
      const postAt=frame(basketball,baseX,midZ,side<0?Math.PI/2:-Math.PI/2);
      hoop(postAt);
    }
    const disk=ring(center,midZ,1.70);
    shape(basketball,m.golden,disk,Y+.035,{repeat:.85});
    loop(basketball,m.whiteLine,disk,Y+.046,.059);
    loop(basketball,m.whiteLine,rect(x,X,z,Z),Y+.047,.061);
    stroke(basketball,m.whiteLine,[[center,z],[center,Z]],Y+.051,.063);
  }

  function hoop(f){
    const base=Y+.035;
    f.box(hoopPaint,0,base+.073,-1.607,1.64,.136,2.79);
    const high=3.98;
    for(const s of [-1,1]){
      const edge=(t,y,shift=0)=>[s*(.69-.19*t),base+y,-2.86+3.18*t+shift];
      function p(t){return edge(t,high*Math.sin(t*Math.PI/2));}
      const ns=map?6:16;
      for(let i=0;i<ns;i++)line(f,hoopPaint,p(i/ns),p((i+1)/ns),.074,.074,cylinder);
      line(f,hoopPaint,edge(0,.076),edge(.85,2.87),.063,.063,cylinder);
      for(const t of [.27,.48,.67,.86]){
        line(f,hoopPaint,edge(t,0),p(t),.043,.048,cylinder);
        line(f,hoopPaint,edge(t-.10,0),p(t),.037,.039,cylinder);
      }
      if(!map){
        f.box(m.black,s*.67,base+.055,-2.61,.245,.106,.281);
        f.box(m.black,s*.67,base+.055,-.31,.245,.106,.281);
      }
    }
    for(const t of [.27,.52,.77,.97])line(f,hoopPaint,[-.67,base+high*Math.sin(t*Math.PI*.50)*.73,-2.86+3.18*t],[.67,base+high*Math.sin(t*Math.PI*.50)*.73,-2.86+3.18*t],.042);
    f.box(m.black,0,base+3.56,.369,1.821,1.139,.064);
    f.box(board,0,base+3.56,.407,1.744,1.057,.029);
    for(const s of [-1,1])f.box(rim,s*.29,base+3.41,.427,.033,.438,.023);
    for(const y of [3.203,3.62])f.box(rim,0,base+y,.429,.587,.032,.020);
    f.box(hoopPaint,0,base+3.06,.454,.186,.096,.181);
    const n=map?12:24,r=.226;
    for(let k=0;k<n;k++){
      const a=k*tau/n,b=(k+1)*tau/n;
      line(f,rim,[r*Math.cos(a),base+3.055,.724+r*Math.sin(a)],[r*Math.cos(b),base+3.055,.724+r*Math.sin(b)],.019,.019,cylinder);
      if(!map){
        const d=r*.62;
        for(const s of [-1,1]){
          const angle=a+s*tau/n;
          line(f,net,[r*Math.cos(a),base+3.043,.724+r*Math.sin(a)],
            [d*Math.cos(angle),base+2.70,.724+d*Math.sin(angle)],.007,.007,cylinder);
        }
      }
    }
  }

  flat(badminton,m.golden,15.73,64.50,50.14,75.41,Y+.013);
  for(const x of [24.48,41.22]){
    const z=69.91,L=13.24,w=6.08;
    const span=rect(x-L/2,x+L/2,z-w/2,z+w/2);
    shape(badminton,m.green,span,Y+.021,{repeat:1.09});
    flat(badminton,m.blue,x-2.16,z-w/2,x+2.16,z+w/2,Y+.025);
    loop(badminton,m.whiteLine,span,Y+.038,.049);
    loop(badminton,m.whiteLine,rect(x-L/2+.75,x+L/2-.75,z-w/2+.41,z+w/2-.41),Y+.041,.042);
    for(const s of [-1,1]){
      stroke(badminton,m.whiteLine,[[x+s*2.16,z-w/2],[x+s*2.16,z+w/2]],Y+.043,.046);
      stroke(badminton,m.whiteLine,[[x+s*2.16,z],[x+s*L/2,z]],Y+.043,.043);
      cyl(badminton,m.railing,x,Y+.786,z+s*(w*.5+.072),.040,1.566);
      cyl(badminton,m.metal,x,Y+.107,z+s*(w*.5+.072),.090,.211);
    }
  }

  function bench(p,x,z,a,y,count=3){
    const f=frame(p,x,z,a);
    f.box(m.railing,0,y+.294,0,count*.56+.07,.084,.183);
    for(const s of [-1,1])f.box(m.teal,s*(count*.27-.21),y+.165,.08,.096,.30,.253);
    for(let i=0;i<count;i++){
      const u=(i-(count-1)/2)*.55;
      f.box(m.teal,u,y+.423,.070,.502,.078,.400);
      f.box(m.teal,u,y+.68,-.143,.459,.365,.071);
      if(!map){
        f.box(m.paleBlue,u,y+.83,-.117,.422,.047,.044);
        for(const s of [-1,1])f.box(m.railing,u+s*.22,y+.527,.082,.035,.065,.299);
      }
    }
  }
  function garden(x,z,flip){
    const f=frame(roofGarden,x,z,flip?Math.PI:0);
    const bed=rect(x-6.22,x+6.22,z-6.27,z+6.27);
    if(!map)shape(roofGarden,m.walk,bed,Y+.031,{repeat:.97});
    for(const [u,d,w,l] of [[-5.11,-3.46,1.89,5.12],[4.97,3.51,2.18,4.97],[3.77,-4.91,4.58,2.4],[-4.02,5.04,4.76,2.29]]){
      f.box(m.grey,u,Y+.189,d,w,.362,l);
      f.box(m.earth,u,Y+.341,d,w-.163,.081,l-.134);
      f.box(m.grass,u,Y+.375,d,w-.21,.027,l-.20);
      const rng=random(Math.floor((x+u)*976.1));
      for(let j=0;j<(map?10:31);j++){
        const p=f.at(u+(rng()-.5)*(w-.32),Y+.45+rng()*.17,d+(rng()-.5)*(l-.31));
        const r=.17+rng()*.28;
        instance(planting,leaf,m.leaf[Math.floor(rng()*m.leaf.length)],p,v(r,.13+r*.52,r),rng()*tau);
      }
    }
    for(const d of [-6.12,6.12]){
      const fq=frame(roofGarden,x,z+d);
      fence(fq,-6.31,-1.60,Y+.23,0,{height:.89,step:.156,paint:m.teal});
      fence(fq,1.6,6.31,Y+.23,0,{height:.89,step:.156,paint:m.teal});
    }
    for(const u of [-6.23,6.23]){
      const g=frame(roofGarden,x+u,z,Math.PI/2);
      fence(g,-6.21,6.21,Y+.22,0,{height:.92,step:.147,paint:m.teal});
    }
    for(const u of [-3.71,3.71])for(const d of [-3.12,3.12])f.box(m.teal,u,Y+1.72,d,.148,3.38,.180);
    for(const z of [-3.15,3.15])f.box(m.white,0,Y+3.27,z,7.66,.22,.264);
    for(let i=-8;i<=8;i++)f.box(m.grey,i*.458,Y+3.48,0,.196,.23,6.65);
    bench(roofGarden,x,z-2.81,0,Y+.042);bench(roofGarden,x,z+2.84,Math.PI,Y+.041);
    const b=frame(roofGarden,x,z-6.29,Math.PI);
    label(b,0,Y+1.05,.075,1.03,.38,["休憩花園","REST GARDEN"],{color:"#315f63",bg:"#d8e6cc"});
  }
  flat(roofGarden,m.walk,17.65,48.54,49.59,60.73,Y+.025);
  garden(24.14,54.43,false);garden(42.98,54.41,true);
  for(const [x,z,a] of [[13.8,71.8,Math.PI/2],[13.8,87.5,Math.PI/2],[13.8,102.1,Math.PI/2],[54.62,71.9,-Math.PI/2],
    [54.62,87.7,-Math.PI/2],[54.65,103.4,-Math.PI/2],[21,122.79,Math.PI],[34,122.79,Math.PI]]){
    bench(fittings,x,z,a,Y+.017);
  }
  const canopy=frame(fittings,31.73,119.13);
  for(const x of [-7.36,-2.45,2.45,7.36])for(const z of [-1.57,1.57])canopy.box(m.white,x,Y+1.37,z,.154,2.73,.148);
  canopy.box(m.white,0,Y+2.745,0,15.19,.172,3.49);
  for(const x of [-5.55,-.09,5.52])bench(fittings,31.73+x,119.8,0,Y+.011);

  function lamp(x,z,angle=0){
    const f=frame(fittings,x,z,angle);
    cyl(fittings,m.grey,x,Y+.083,z,.207,.154);
    cyl(fittings,m.metal,x,Y+2.01,z,.046,3.90);
    line(f,m.metal,[-.45,Y+3.82,0],[.45,Y+3.82,0],.062,.062,cylinder);
    for(const s of [-1,1]){
      const p=f.at(s*.41,Y+4.06,0);
      ball(fittings,m.opal,p.x,p.y,p.z,.143,.16);
      if(!map){ball(fittings,m.clear,p.x,p.y+.02,p.z,.188,.196);}
    }
    if(x>47||z<62)point(lamps,x,Y+3.91,z,42,17.3);
  }
  if(!map){
    for(const z of [60.83,75.49,92.75,110.89,122.67]){
      lamp(15.80,z);lamp(49.45,z,Math.PI*.10);
    }
    for(const [x,z] of [[12.18,49],[54.66,44.56],[54.47,66.06],[54.45,116.2],[11.46,118.7]]){
      const f=frame(fittings,x,z);
      cyl(fittings,m.teal,x,Y+.43,z,.225,.827);
      cyl(fittings,m.grey,x,Y+.84,z,.221,.104);
      f.box(m.black,0,Y+.724,.216,.253,.125,.029);
    }
    const mural=frame(fittings,x1-.147,84.7,-Math.PI/2);
    const y=Y+.16;
    mural.box(m.paleBlue,0,y+.38,0,6.1,.78,.080);
    for(const [i,col] of [m.red,m.golden,m.green,m.blue].entries()){
      const R=2.16-i*.165;
      for(let j=0;j<38;j++){
        const a=Math.PI*j/38,b=Math.PI*(j+1)/38;
        const yy=(r,t)=>y+.079+.57*r*Math.sin(t);
        const pts=[[R*Math.cos(a),yy(R,a),.047],[R*Math.cos(b),yy(R,b),.047],[(R-.152)*Math.cos(b),yy(R-.152,b),.047],[(R-.152)*Math.cos(a),yy(R-.152,a),.047]];
        face(fittings,col,pts.map(p=>mural.at(...p)));
      }
    }
    label(mural,1.82,y+.28,.056,1.41,.32,"彩虹邨",{color:"#557064"});
  }

  function stairsAlong(f,u,d,start,end,run,width,count,sign=1,trimWalls=true){
    const dz=run/count,dy=(end-start)/count;
    for(let i=0;i<count;i++){
      const z=d+sign*dz*(i+.5),y=start+dy*(i+1);
      f.box(m.grey,u,y-.151,z,width,.303,dz+.029);
      f.box(m.safety,u,y+.009,z-sign*dz*.41,width-.063,.020,.036);
    }
    for(const s of [-1,1]){
      const x=u+s*(width*.5-.026),material=trimWalls?m.white:m.railing;
      line(f,material,[x,start+(trimWalls?.35:.87),d],[x,end+(trimWalls?.35:.87),d+sign*run],trimWalls?.31:.060,trimWalls?.62:.062);
      if(!trimWalls)for(let i=0;i<=count;i+=2)f.box(m.railing,x,start+dy*i+.41,d+sign*dz*i,.036,.815,.033);
    }
  }
  function bridge(x,X,z0,z1,height){
    const f=frame(bridges,0,(z0+z1)/2,Math.PI*.5);
    const width=z1-z0,span=X-x;
    box(bridges,m.grey,(x+X)/2,height-.147,(z0+z1)/2,span,.289,width);
    for(const z of [z0,z1]){
      box(bridges,m.white,(x+X)/2,height+.369,z,span,.77,.247);
      box(bridges,m.paleBlue,(x+X)/2,height+.787,z,span,.139,.335);
    }
  }
  bridge(57.48,75.42,62.02,66.30,Y+.862);
  bridge(-2.63,10.31,115.21,120.64,Y+.670);
  const eastGate=frame(stairs,x1-.51,64.16,Math.PI/2);
  stairsAlong(eastGate,0,-1.32,Y,Y+.863,1.98,3.78,6);
  const westGate=frame(stairs,x0+.52,117.86,-Math.PI/2);
  stairsAlong(westGate,0,-1.22,Y,Y+.668,1.43,3.88,5);
  if(!map){
    // Two external returns at Tse Wai Avenue, with open grilles and landings visible from the street.
    const side=frame(stairs,x1+.185,43.8,Math.PI/2);
    const left=frame(stairs,x1+.37,113.42,Math.PI/2);
    for(const [f,sgn] of [[side,1],[left,-1]]){
      f.box(m.white,0,Y-.025,1.7,3.08,.264,3.21);
      f.box(m.grey,0,2.89,1.62,3.07,.249,3.11);
      const a=frame(stairs,f.at(0,0,2.84).x,f.at(0,0,2.84).z,sgn>0?0:Math.PI);
      stairsAlong(a,-.88,-2.16,.10,1.49,2.56,1.49,8,1,false);
      stairsAlong(a,.83,.50,1.49,2.90,2.57,1.48,8,-1,false);
      stairsAlong(a,-.88,-2.02,2.90,4.30,2.60,1.48,8,1,false);
      stairsAlong(a,.83,.67,4.30,Y,2.61,1.48,8,-1,false);
      for(const d of [-.41,.73,3.24]){
        f.box(m.paleBlue,-1.56,Y*.50,d,.176,Y,.194);
        f.box(m.paleBlue,1.56,Y*.50,d,.176,Y,.194);
      }
      const end=frame(stairs,f.at(0,0,3.37).x,f.at(0,0,3.37).z,f.a);
      for(let i=0;i<2;i++)fence(end,-1.35,1.35,i*2.75+.12,0,{height:2.44,step:.119,rail:.044,paint:m.railing});
      label(end,0,1.23,.061,2.08,.41,["往天台球場  ↑","ROOFTOP COURTS"],{bg:"#f1e8c9",color:"#40525c",factor:.74});
      f.box(m.paleBlue,0,Y+.32,1.92,3.29,.64,.281);
    }
  }
  stats.parking={base:floor.base,roof:Y,levels:[-2.33,.087,2.89,Y],basketball:bounds.length,badminton:2,pocketGardens:2};
};
