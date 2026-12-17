window.addHopewellPodium=(k,podium,context,planting,lights)=>{
  const {T,hk,far,atlas,map:staticMap,spec:s,m,v,pi,tau,rand,lerp,clamp,group,mesh,box,pipe,sphere,spray,beam,panel,
    quad,ground,outline,mass,local,label}=k;
  const street=group("hopewell_queens_road_entrance",podium),garage=group("hopewell_car_park_block",podium),
    kennedy=group("hopewell_kennedy_road_entry",podium),bridge=group("hopewell_spring_garden_bridge",podium);
  const low=[[-22.75,-22.63],[-17.88,-23.02],[17.09,-23.02],[17.09,-36.43],[27.36,-36.42],
    [27.36,-23.02],[52.20,-22.93],[52.68,7.25],[30.10,7.70],[30.56,25.67],
    [5.32,26.04],[-10.05,42.8],[-35.52,42.31],[-33.36,15.47],[-23.55,16.96],[-21.58,11.1],[-22.78,2.62]];
  const covered=[[-22.67,-20.95],[52.05,-20.95],[52.79,7.42],[29.96,7.43],[30.44,25.55],
    [5.27,25.89],[-10.23,54.09],[-14.21,50.31],[-20.59,45.48],[-31.88,43.11],
    [-37.66,42.31],[-33.34,15.49],[-22.7,17.21]];
  const carpark=[[-21.98,-20.73],[49.78,-20.78],[50.47,4.72],[28.11,5.24],[28.73,23.31],
    [5.14,24.11],[-11.93,43.31],[-29.71,41.02],[-26.7,20.69],[-20.47,15.83]];
  const slabShade=m.reveal;

  function frame(p,x,y,z,w,h,angle=0,glass=m.glass){
    box(p,m.dark,x,y,z,w+.082,h+.089,.079,angle);
    panel(p,glass,x+Math.sin(angle)*.050,y,z+Math.cos(angle)*.050,w,h,angle);
    if(!far)for(const a of [-.5,0,.5]){
      const at=w*a;
      box(p,m.silver,x+Math.cos(angle)*at+Math.sin(angle)*.061,y,z-Math.sin(angle)*at+Math.cos(angle)*.061,
        .027,h,.037,angle);
    }
  }
  function boxesOnSegment(p,a,b,lowY,highY,columns,material=m.glass){
    const cols=far?Math.max(2,Math.round(columns*.5)):columns;
    const theta=Math.atan2(a[1]-b[1],b[0]-a[0]);
    const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
    for(let i=0;i<cols;i++){
      const t=(i+.5)/cols,x=lerp(a[0],b[0],t)+Math.sin(theta)*.027,z=lerp(a[1],b[1],t)+Math.cos(theta)*.027;
      frame(p,x,(lowY+highY)/2,z,len/cols-.08,highY-lowY,theta,material);
    }
  }

  // Lower mall podium, stepped setbacks, and louvred car-park block
  mass(street,m.stone,low,-1.1,.16,m.plaza);
  outline(podium,m.stone,covered,s.level3-.43,s.level3+.10);
  const openingX=s.queensDoor[0];
  const atriumOpening=[[openingX-.28,-22.2],[openingX+5.13,-22.2],[openingX+5.13,-6.07],[openingX-.28,-6.07]];
  ground(podium,m.plaza,covered,s.level3+.10,[atriumOpening]);
  mass(podium,m.precast,covered,15.89,16.65,m.sidewalk);
  mass(podium,m.stone,carpark,s.level7-.55,s.level7+.22,m.plaza);
  mass(garage,m.precast,carpark,21.87,42.24,m.darkTile);
  mass(garage,m.stone,covered,42.15,43.82,m.sidewalk);

  const mallOuter=[[27.52,-22.89],[52.17,-22.91],[52.79,7.36],[30.10,7.7],[30.56,25.6],
    [5.34,25.91],[-10.2,43.31],[-34.9,42.25],[-33.3,18.34],[-22.8,18.36],[-22.72,-22.67],[17,-22.89]];
  function storeWindow(z,x1,x2,y1,y2,n){
    boxesOnSegment(podium,[x2,z-.015],[x1,z-.015],y1,y2,n,m.glass);
  }
  for(const [z,a,b] of [[-22.92,-22.58,16.57],[-22.92,28.26,51.83]]){
    for(const [y,ht] of [[.27,3.55],[5.74,3.15],[11.48,3.29],[17.02,3.98]]){
      storeWindow(z,a,b,y,y+ht,Math.round((b-a)/1.9));
      if(!staticMap&&y<12){
        // Warm Wan Chai evening retail window glow along Queen's Road East
        box(lights,m.amberGlow,(a+b)/2,y+ht*.52,z-.10,(b-a)-1.1,ht*.72,.04);
      }
    }
    for(let x=a+.30;x<b;x+=4.34){
      box(podium,m.stone,x,2.51,z,.45,4.64,.50);
      box(podium,m.stone,x,8.27,z,.51,4.21,.56);
      box(podium,m.stone,x,13.82,z,.52,4.22,.52);
      box(podium,m.stone,x,18.92,z,.48,4.67,.54);
    }
    for(const yy of [4.05,5.43,9.60,10.80,15.42,20.86]){
      box(podium,m.stone,(a+b)/2,yy,z,(b-a)+.11,.69,.58);
      box(podium,slabShade,(a+b)/2,yy+.07,z-.314,(b-a)+.09,.045,.042);
    }
  }
  for(const [A,B,n] of [[mallOuter[1],mallOuter[2],13],[mallOuter[2],mallOuter[3],10],
    [mallOuter[3],mallOuter[4],8],[mallOuter[4],mallOuter[5],12],
    [mallOuter[5],mallOuter[6],10],[mallOuter[6],mallOuter[7],12]]){
    for(const [y0,y1] of [[.25,3.8],[5.73,9.34],[11.54,15.55],[16.95,21.07]]) boxesOnSegment(podium,B,A,y0,y1,n);
    for(const [base,top] of [[3.83,5.51],[9.36,11.38],[15.52,16.88],[21.06,21.92]]){
      quad(podium,m.stone,v(B[0],base,B[1]),v(A[0],base,A[1]),v(A[0],top,A[1]),v(B[0],top,B[1]));
    }
  }
  // Exposed car-park louvre bands visible in BOTH atlas map close-up & single viewer!
  if(!far){
    const louvreLines=atlas?5:10;
    for(const [a,b,rows] of [[carpark[0],carpark[1],6],[carpark[1],carpark[2],6],[carpark[2],carpark[3],5],
      [carpark[3],carpark[4],5],[carpark[4],carpark[5],4]]){
      const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz),turn=Math.atan2(-dz,dx);
      const nx=dz/length,nz=-dx/length;
      for(let j=0;j<rows;j++){
        const y=23.12+j*3.26;
        const x=(a[0]+b[0])/2+nx*.036,z=(a[1]+b[1])/2+nz*.036;
        box(garage,m.dark,x,y+.25,z,length-.44,1.36,.07,turn);
        for(let line=0;line<louvreLines;line++){
          const dy=-.321+line*(1.14/(louvreLines-1));
          box(garage,line%2===0?m.lightMetal:m.reveal,x+nx*.061,y+dy,z+nz*.061,length-.43,.05,.084,turn);
        }
        const cols=Math.floor(length/(atlas?5.4:3.21));
        for(let i=0;i<cols;i++){
          const f=(i+.47)/cols;
          box(garage,m.stone,lerp(a[0],b[0],f)+nx*.120,y+.33,lerp(a[1],b[1],f)+nz*.120,.21,1.7,.19,turn);
        }
      }
    }
    for(const [x,y,z] of [[36.7,38.4,-10.0],[41.0,39.08,-10.0],[45.2,39.14,-10.0]]){
      box(garage,m.darkTile,x,y,z,3.10,.34,5.49);
      for(let i=0;i<(atlas?6:11);i++){
        box(garage,m.silver,x,y+.058,z-2.25+i*(4.58/(atlas?5:10)),2.61,.071,.146);
      }
    }
  }
  const parapet=[[24.23,-21.12],[50.02,-21.12],[51.22,5.74],[30.13,6.55],[29.05,16.2],[21.88,15.8]];
  for(let i=1;i<parapet.length;i++){
    const [x,z]=parapet[i-1],[xx,zz]=parapet[i],a=v(x,44.06,z),b=v(xx,44.06,zz);
    beam(garage,m.precast,a,b,.53,.84);
    beam(garage,m.edge,a.clone().add(v(0,.46,0)),b.clone().add(v(0,.46,0)),.14,.94);
  }

  // Queen's Road East Entrance Portal (183 Queen's Road East, entrance1.jpg & entrance2.jpg!)
  const x=s.queensDoor[0];
  const entrance=local("hopewell_lower_entrance_portal",street,x,0,0,0);
  const portalWidth=10.33,depthStart=-36.44;
  box(entrance,m.plaza,0,.04,-28.95,portalWidth,.08,15.10);
  box(entrance,m.stone,0,4.51,-30.80,portalWidth,1.17,11.10);
  box(entrance,m.podiumCoping,0,4.54,depthStart-.04,portalWidth+.34,1.28,.40);
  box(entrance,m.gold,0,5.24,depthStart-.06,portalWidth+.40,.12,.46);
  box(entrance,m.podiumCoping,0,5.26,-30.88,portalWidth+.38,.42,11.63);
  box(entrance,m.stone,0,3.93,-31.0,portalWidth-.46,.22,11.3);
  box(entrance,m.stone,0,.046,-36.55,portalWidth,.155,.28);
  for(const side of [-1,1]){
    box(entrance,m.stone,side*4.98,1.97,-30.9,.48,3.86,11.15);
    box(entrance,m.darkTile,side*4.98,.28,-30.82,.53,.54,11.09);
    box(entrance,m.edge,side*4.91,2.15,depthStart+.22,.65,4.32,.58);
    // Satin cylindrical stainless entrance columns flanking QRE portal (entrance2.jpg)
    if(!far)pipe(entrance,m.silver,side*4.94,2.12,depthStart-.08,.24,4.24);
  }
  // Crisp luminous white 合和中心 HOPEWELL CENTRE & 183 cleanly clear of dark bronze fascia
  label(entrance,["合 和 中 心","HOPEWELL CENTRE"],0,4.56,depthStart-.27,5.80,1.06,pi,{text:"#fff7e8"});
  label(entrance,["183"],4.12,4.42,depthStart-.27,1.42,.64,pi,{text:"#f0d9ae"});
  // Iconic backlit HH 合和 HOPEWELL Queen's Road East 183 architectural plaque (entrance1.jpg!)
  if(!far){
    const plaqueTex=k.texture(512,(c,n)=>{
      c.fillStyle="#ded8cc";c.fillRect(0,0,n,n);
      c.fillStyle="#c07c72";
      const hh=(ox)=>{c.fillRect(ox,96,42,208);c.fillRect(ox+68,96,42,208);c.fillRect(ox,178,110,42);};
      hh(28);hh(152);
      c.fillStyle="#222424";c.textBaseline="middle";
      c.font="700 66px serif";c.fillText("合   和",286,154,200);
      c.font="700 44px sans-serif";c.fillText("HOPEWELL",282,238,214);
      c.font="600 32px serif";c.fillText("皇后大道東 183 號",28,364,456);
      c.font="600 24px sans-serif";c.fillText("183 QUEEN'S ROAD EAST",28,414,456);
    });
    const plaqueMat=new T.MeshStandardMaterial({map:plaqueTex,roughness:.42,metalness:.14});
    for(const side of [-1,1]){
      box(entrance,m.darkTile,side*5.26,1.62,-33.4,.10,1.64,2.42);
      panel(entrance,plaqueMat,side*5.34,1.62,-33.4,2.28,1.42,side>0?pi/2:-pi/2);
    }
    // Warm coffered entrance ceiling panels visible in atlas & single
    for(const zz of [-35.8,-34.2,-32.6,-31.0,-29.4,-27.8,-26.2]){
      for(const a of [-3.38,0,3.38]){
        box(entrance,m.smokedWood,a,3.796,zz,2.68,.061,1.32);
        box(entrance,m.warm,a,3.761,zz,2.43,.035,1.06);
        box(entrance,m.bronze,a,3.728,zz,.035,.038,1.08);
      }
    }
  }
  if(!staticMap){
    for(let i=0;i<20;i++)box(entrance,m.yellow,-2.53+i*.263,.113,-35.48,.14,.025,.39);
    for(let zz=-34.77;zz<-23.40;zz+=.58)
      box(entrance,m.bronze,.99,.093,zz,.45,.026,.17);
    box(entrance,m.darkTile,0,.116,-25.46,6.58,.035,2.57);
    const hallOutline=[[-6.29,-25],[6.55,-25],[6.55,-3.8],[-6.29,-3.8]];
    k.ground(entrance,m.lobbyTile,hallOutline,0);
    const escalatorOpening=[[4.89,-23.2],[-.17,-23.2],[-.17,-6.15],[4.89,-6.15]];
    const stairOpening=[[-2.72,-23.0],[-5.87,-23.0],[-5.87,-11.22],[-2.72,-11.22]];
    ground(entrance,m.lobbyTile,hallOutline,s.level2,[escalatorOpening,stairOpening]);
    ground(entrance,m.lobbyTile,hallOutline,s.level3,[escalatorOpening]);
    for(const a of [-6.29,6.55]){
      box(entrance,m.stone,a,5.97,-14.42,.25,11.94,21);
      for(let zz=-24;zz<-4.4;zz+=1.61)box(entrance,m.reveal,a+Math.sign(a)*-.138,5.94,zz,.009,11.92,.018);
    }
    for(const xx of [3.76,1.22]){
      const z0=-22.78,z1=-5.85,h=s.level3;
      for(let i=0;i<67;i++){
        const u=(i+.5)/67,yy=h*u;
        box(entrance,m.rubber,xx,yy-.12,lerp(z0,z1,u),1.81,.24,.267);
        box(entrance,m.silver,xx,yy+.004,lerp(z0,z1,u)-.128,1.81,.028,.029);
        for(const xx2 of [xx-.82,xx+.82])box(entrance,m.yellow,xx2,yy+.025,lerp(z0,z1,u)+.091,.047,.013,.091);
      }
      for(const side of [-1,1]){
        const X=xx+.993*side;
        beam(entrance,m.silver,v(X,.19,z0-.42),v(X,h+.19,z1+.39),.10,.51);
        beam(entrance,m.rubber,v(X,.92,z0-.59),v(X,h+.92,z1+.49),.113,.104);
        quad(entrance,m.curtain,v(X,.35,z0),v(X,.91,z0),v(X,h+.91,z1),v(X,h+.35,z1));
        for(let z=z0+.42;z<z1;z+=1.36){
          const y=h*(z-z0)/(z1-z0);
          box(entrance,m.silver,X,y+.58,z,.048,.67,.057);
        }
      }
    }
    for(let i=0;i<33;i++){
      const rise=(i+1)*s.level2/33,z=-22.1+i*.294;
      box(entrance,m.plaza,-4.21,rise*.5,z,2.52,rise,.300);
      box(entrance,m.darkTile,-4.21,rise+.014,z-.139,2.50,.024,.065);
    }
    for(const xx of [-2.96,-5.47]){
      beam(entrance,m.silver,v(xx,.95,-22.17),v(xx,6.58,-12.67),.044,.044,k.tube);
    }
    box(entrance,m.stone,-1.70,5.71,-13.72,5.58,3.81,.64);
    label(entrance,["合 和 中 心","HOPEWELL CENTRE"],-1.7,6.77,-14.050,5.26,1.10,pi,{text:"#665e50"});
    label(entrance,["↖ 合和酒店及商場","HOPEWELL HOTEL & MALL"],-1.65,3.88,-14.092,5.05,.74,pi,
      {text:"#fff0d5",color:"#573f33"});
    box(entrance,m.warm,-1.65,3.49,-14.095,5.0,.035,.039);
    box(entrance,m.warm,-1.65,4.279,-14.095,5.0,.038,.041);
    for(let j=0;j<4;j++){
      const color=["#94664e","#bca786","#4f675f","#8b6661"][j];
      const column=-3.68+j*1.31;
      box(entrance,m.bronze,column,5.33,-14.062,1.291,.664,.055);
      box(entrance,m.bronze,column,4.62,-14.062,1.291,.650,.055);
      label(entrance,[["飲茶","McCafé","國穗軒","DINE & DISCOVER"][j]],column,5.33,-14.10,1.23,.62,pi,{color});
      label(entrance,[["北京樓","花店  17/F","TASTE  B/F","XPENG"][j]],column,4.62,-14.10,1.23,.61,pi,
        {color:["#9f4b40","#b5a979","#43635a","#454b48"][j]});
    }
    const insetChandelier=local("hopewell_entrance_chandelier",entrance,-1.07,0,-24.73,0);
    box(insetChandelier,m.smokedWood,0,4.10,0,2.26,.22,2.28);
    box(insetChandelier,m.bronze,0,4.009,0,1.95,.163,2.02);
    pipe(insetChandelier,m.gold,0,3.94,0,.878,.15);
    for(const [radius,height,length,count] of [[.779,3.816,.34,34],[.591,3.665,.36,26],
      [.417,3.584,.328,18],[.239,3.48,.235,12]]){
      for(let i=0;i<count;i++){
        const a=i*tau/count,px=Math.sin(a)*radius,pz=Math.cos(a)*radius;
        pipe(insetChandelier,m.gold,px,height+.055,pz,.031,length+.037);
        pipe(insetChandelier,m.warm,px,height,pz,.025,length);
        sphere(insetChandelier,m.warm,px,height-length*.51,pz,.028,.029,.027,a);
      }
    }
    box(entrance,m.lobbyTile,0,12.31,-14.60,12.60,.46,20.85);
    box(entrance,m.smokedWood,0,11.93,-13.55,12.54,.19,.25);
    box(entrance,m.stone,0,9.95,-4.06,12.53,4.1,.32);
    for(const X of [-3.6,1.76])box(entrance,m.darkTile,X,11.77,-4.21,3.5,.41,.07);
    for(let z=-24.46;z<-5.68;z+=2.27)for(const X of [-3.79,.18,4.33]){
      box(entrance,m.bronze,X,12.055,z,3.65,.17,1.94);
      box(entrance,m.warm,X,11.961,z,3.38,.049,1.70);
      box(entrance,m.smokedWood,X,11.923,z,.054,.038,1.69);
    }
    for(const [X,zz] of [[-1.93,-20.36],[-2.85,-20.51]]){
      box(entrance,m.dark,X,.88,zz,.75,1.75,.26);
      label(entrance,["合和商場","商場資訊","DIRECTORY"],X,1.13,zz-.139,.64,1.01,pi,{color:"#39545c"});
      box(entrance,m.dark,X,.085,zz,.86,.15,.44);
    }
    const light=new T.PointLight("#ffd3a2",24,15,1.70);
    light.position.set(x,5.97,-20.0);street.add(light);
  }

  // Kennedy Road 17/F hillside arrival & covered drop-off
  const arrival=[
    [-36.99,40.79],[-33.79,19.60],[-29.83,17.84],[-24.45,20.36],[-12.88,18.83],[-9.87,20.5],
    [3.11,24.48],[-10.21,53.95],[-14.72,49.34],[-20.75,45.58],[-28.88,43.10]
  ];
  const approach=[[-33.90,40.0],[-25.80,42.68],[-18.12,45.0],[-12.48,49.76],[-10.46,54.06],
    [-15.07,55.58],[-20.89,50.82],[-28.29,48.61],[-44.20,46.69],[-43.72,43.60]];
  k.mass(kennedy,m.precast,arrival,38.24,s.level17,m.darkTile);
  k.mass(kennedy,m.stone,approach,44.32,s.level17-.016,m.asphalt);
  const canopy=[[-34.62,28.26],[-26.37,17.41],[-14.42,18.72],[-5.73,25.06],[-11.14,41.95],
    [-22.95,42.97],[-34.46,37.74]];
  mass(kennedy,m.stone,canopy,s.level17+4.31,s.level17+5.22,m.precast);
  outline(kennedy,m.bronze,canopy,s.level17+4.29,s.level17+4.40);
  const entry=local("hopewell_kennedy_glass_doors",kennedy,-13.6,s.level17,24.91,-.52);
  for(const xx of [-6.03,-2.17,2.16,6.07]){
    box(entry,m.bronze,xx,1.77,-.154,.128,3.54,.107);
  }
  for(const [xx,width] of [[-4.10,3.57],[4.07,3.61]]){
    box(entry,m.curtain,xx,1.79,0,width,3.54,.035);
    box(entry,m.bronze,xx,1.11,.072,width,.072,.14);
    box(entry,m.stone,xx,.20,-.021,width,.39,.16);
  }
  box(entry,m.stone,0,3.94,-.12,12.36,.81,.41);
  label(entry,["合 和 中 心","HOPEWELL CENTRE  ·  17/F"],0,3.92,.101,8.08,.72,0,{text:"#564f43"});
  for(const [xx,zz] of [[-32.6,33.66],[-24.65,39.78],[-15.27,39.41],[-27.5,21.82]]){
    box(kennedy,m.stone,xx,s.level17+2.18,zz,.83,4.35,.78,-.39);
    box(kennedy,m.reveal,xx,s.level17+.194,zz,.909,.387,.873,-.39);
  }
  if(!far){
    for(const [xx,zz] of [[-28.3,31],[-24.017,27.6],[-19.6,30.4],[-17.06,35.3],[-31.2,35.4],[-24.7,35.9]]){
      box(kennedy,m.warm,xx,s.level17+4.277,zz,2.97,.066,.26,-.4);
    }
    for(const [xx,zz,width,len] of [[-25.4,40.16,5.7,1.75],[-8.13,35.59,4.2,1.22],[-30.2,20.3,3.0,1.48]]){
      box(kennedy,m.precast,xx,s.level17+.283,zz,width,.566,len,.38);
      box(kennedy,m.soil,xx,s.level17+.58,zz,width-.26,.079,len-.20,.38);
    }
    for(let i=0;i<10;i++)box(kennedy,m.yellow,-24.3+i*.47,s.level17+.017,44.1-i*.27,.18,.027,.44,-.38);
    const sign=local("hopewell_kennedy_road_address",kennedy,-27.34,s.level17+1.32,41.98,-.4);
    box(sign,m.stone,0,0,0,1.37,1.11,.28);
    label(sign,["堅尼地道 17 號","17 KENNEDY ROAD"],0,.04,.16,1.24,.72,0,{text:"#644c3b"});
  }

  // Spring Garden Lane footbridge landing
  const connector=local("hopewell_spring_garden_landing",bridge,51.9,s.level3-.31,-19.48,pi/2-.065);
  const span=staticMap?6.76:14.77;
  box(connector,m.precast,0,0,span*.39,3.80,.59,span);
  box(connector,m.stone,0,2.75,span*.39,4.01,.37,span);
  for(const x2 of [-1.90,1.90]){
    box(connector,m.curtain,x2,1.39,span*.39,.042,2.32,span-.32);
    box(connector,m.silver,x2,.43,span*.39,.09,.82,span);
    for(let i=0;i<Math.ceil(span/(far?2.4:1.28));i++){
      const z=-span*.09+i*(far?2.38:1.27);
      box(connector,m.silver,x2,1.48,z,.11,2.62,.105);
      if(!far)beam(connector,m.bronze,v(x2,.40,z),v(x2,2.68,z+1.19),.044,.065);
    }
  }

  // Airy hk.spray() subtropical trees (used in Kennedy planters on atlas+single and full hillside on single!)
  function tree(p,tx,ty,tz,h,seed){
    const rng=rand(seed),c=v(tx,ty+h*.56,tz);
    beam(p,m.bark,v(tx,ty,tz),c,h*.042,h*.042,k.tube);
    const tint=seed%3;
    const branches=atlas?5:7;
    for(let i=0;i<branches;i++){
      const a=i*2.399+seed*.91,r=h*(.14+rng()*.20),b=v(tx+Math.cos(a)*r,ty+h*(.54+rng()*.26),tz+Math.sin(a)*r);
      beam(p,m.bark,c.clone().lerp(v(tx,ty,tz),.32),b,h*.016,h*.016,k.tube);
      for(let j=0;j<2;j++){
        const size=h*(.18+rng()*.09);
        spray(p,m.leaf[(i+j+tint)%m.leaf.length],b.x+(rng()-.5)*size*.8,b.y+(rng()-.2)*size*.5,
          b.z+(rng()-.5)*size*.8,size*1.32,size*.92,size*1.24,rng()*tau,(i+j)%2===1);
      }
    }
  }
  if(!far){
    for(const [xx,zz,h] of [[-27.72,39.97,3.5],[-23.74,42.81,3.6],[-30.93,21.15,3.8],[-8.69,36.23,3.3]]){
      tree(kennedy,xx,s.level17+.535,zz,h,Math.round(793+7*xx+17*zz));
    }
  }

  if(staticMap)return;
  const publicSteps=group("hopewell_public_footpaths",context);
  const around=group("hopewell_side_terraces",context);
  const {bounds:terrainBounds,rows}=window.hopewellTerrain;
  const [left,top,right,bottom,step]=terrainBounds;
  function elevation(ex,ez){
    const u=clamp((ex-left)/step,0,rows[0].length-1.001),w=clamp((ez-top)/step,0,rows.length-1.001);
    const ix=Math.floor(u),iz=Math.floor(w);
    return lerp(lerp(rows[iz][ix],rows[iz][ix+1],u-ix),lerp(rows[iz+1][ix],rows[iz+1][ix+1],u-ix),w-iz)-s.datum;
  }
  function contains(cx,cz,polygon){
    let yes=false;
    for(let i=0;i<polygon.length;i++){
      const [ax,az]=polygon[i],[bx,bz]=polygon.at(i-1);
      if((az>cz)!==(bz>cz)&&cx<(bx-ax)*(cz-az)/(bz-az)+ax)yes=!yes;
    }
    return yes;
  }
  const road=[[-72,46.22,47.06],[-65,46.25,47.50],[-48,46.30,48.45],[-37,46.18,49.19],[-29,46.22,51.20],
    [-22,46.48,54.75],[-16,46.43,59.5],[-7,46.2,67.57],[6,45.87,79.89],[14,45.55,85.48]];
  function roadDistance(rx,rz){
    let distance=Infinity,height=s.level17;
    for(let i=1;i<road.length;i++){
      const [a,h,b]=road[i-1],[c,j,d]=road[i],dx=c-a,dz=d-b;
      const t=clamp(((rx-a)*dx+(rz-b)*dz)/(dx*dx+dz*dz),0,1);
      const range=Math.hypot(rx-a-t*dx,rz-b-t*dz);
      if(range<distance){distance=range;height=lerp(h,j,t);}
    }
    return [distance,height];
  }

  const siteEdges=[[-64,-53],[60,-53],[71,-37],[73,-6],[71,25],[69,51],[61,68],
    [41,84],[14,90],[-15,86],[-41,75],[-67,63],[-75,44],[-78,18],[-74,-21]];
  const building=[
    [-39.25,43.0],[-34.75,14.91],[-24.45,-24.02],[16.28,-24.40],[15.83,-37.18],
    [28.34,-37.02],[28.54,-24.1],[53.0,-24.03],[53.78,8.34],[31.76,8.4],
    [31.87,27.4],[6.41,27.2],[-10.46,55.68],[-17.03,51.98],[-23.52,47.13]
  ];
  const plazaLevel=px=>clamp((px-19)*.008,.025,.51);
  function terrainY(tx,tz){
    if(tz<-22.5)return plazaLevel(tx)-.117;
    const [distance,streetY]=roadDistance(tx,tz);
    const rise=T.MathUtils.smoothstep(tz,-14,36);
    const shoulder=lerp(plazaLevel(tx),46.42,rise);
    const survey=clamp(elevation(tx,tz),shoulder-4.0,shoulder+10.0);
    const h=lerp(shoulder,survey,T.MathUtils.smoothstep(tz,2,52));
    if(tz>30&&distance<15)
      return lerp(streetY-.18,h,T.MathUtils.smoothstep(distance,5.25,14.9));
    return h-.13;
  }
  const tm=group("hopewell_slope",context);
  const grid=2.50;
  for(let gx=-82.5;gx<75;gx+=grid)for(let gz=-55;gz<91;gz+=grid){
    const a=gx+grid/2,b=gz+grid/2;
    if(contains(a,b,building))continue;
    let coords=[[gx,gz],[gx,gz+grid],[gx+grid,gz+grid],[gx+grid,gz]];
    for(let i=0;i<siteEdges.length&&coords.length;i++){
      const [px,pz]=siteEdges[i],[qx,qz]=siteEdges[(i+1)%siteEdges.length];
      const input=coords;coords=[];
      const side=([vx,vz])=>(qx-px)*(vz-pz)-(qz-pz)*(vx-px);
      for(let j=0;j<input.length;j++){
        const A=input.at(j-1),B=input[j],u=side(A),w=side(B);
        if((u<0)!==(w<0))coords.push([lerp(A[0],B[0],u/(u-w)),lerp(A[1],B[1],u/(u-w))]);
        if(w>=0)coords.push(B);
      }
    }
    if(coords.length<3)continue;
    const points=coords.map(([px,pz])=>v(px,terrainY(px,pz),pz));
    const material=b<3?m.sidewalk:a>55&&b<48?m.precast:m.hill;
    if(points.length===4)quad(tm,material,...points,coords.map(([px,pz])=>[px/8,pz/8]));
    else for(let i=2;i<points.length;i++){
      const tri=[points[0],points[i-1],points[i],points[i]];
      quad(tm,material,...tri,tri.map(({x:px,z:pz})=>[px/8,pz/8]));
    }
  }
  for(let i=0;i<siteEdges.length;i++){
    const [ax,az]=siteEdges[i],[bx,bz]=siteEdges[(i+1)%siteEdges.length];
    const pieces=Math.ceil(Math.hypot(bx-ax,bz-az)/grid);
    for(let j=0;j<pieces;j++){
      const f=j/pieces,g=(j+1)/pieces,px=lerp(ax,bx,f),pz=lerp(az,bz,f),X=lerp(ax,bx,g),Z=lerp(az,bz,g);
      const y=terrainY(px,pz),Y=terrainY(X,Z),lower=Math.max(-1.3,y-4.4),next=Math.max(-1.3,Y-4.4);
      quad(tm,pz<3?m.reveal:m.hill,v(X,next,Z),v(px,lower,pz),v(px,y,pz),v(X,Y,Z),
        [[X/7,next/7],[px/7,lower/7],[px/7,y/7],[X/7,Y/7]]);
    }
  }
  function roadStrip(p,path,width,material){
    const samples=path.map(([rx,ry,rz],i)=>{
      const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];
      const len=Math.hypot(b[0]-a[0],b[2]-a[2]);const nx=(b[2]-a[2])/len,nz=(a[0]-b[0])/len;
      return [v(rx+nx*width/2,ry,rz+nz*width/2),v(rx-nx*width/2,ry,rz-nz*width/2)];
    });
    for(let i=1;i<samples.length;i++){
      const [a,b]=samples[i-1],[c,d]=samples[i];
      const pts=[a,b,d,c];quad(p,material,...pts,pts.map(({x:rx,z:rz})=>[rx/9,rz/9]));
    }
  }
  const queens=[[-72,-.01,-47.83],[-49,.021,-47],[-30,.03,-46.50],[-4,.04,-46.0],
    [22,.12,-45.59],[41,.28,-45.18],[57,.52,-44.88],[68,.75,-45.29]];
  roadStrip(publicSteps,queens,14.80,m.asphalt);
  roadStrip(publicSteps,road,8.78,m.asphalt);
  for(let i=0;i<36;i++){
    const sx=-69+i*3.76,sz=-47.56+(sx+69)*.019;
    box(publicSteps,m.stripes,sx,.081+Math.max(0,sx-19)*.011,sz,2.11,.021,.104,.011);
  }
  for(let i=0;i<5;i++){
    box(publicSteps,m.stripes,52.55+i*.84,.584,-40.23,.42,.024,4.16,.009);
  }
  const curb=[[-66,-39.42],[-24.05,-39.28],[.77,-38.84],[10.30,-37.35],[52.49,-37.15]];
  for(let i=1;i<curb.length;i++){
    const [cx,cz]=curb[i-1],[xx,zz]=curb[i];
    beam(publicSteps,m.stone,v(cx,.19,cz),v(xx,.38,zz),.26,.24);
  }
  for(const lx of [-62,-35,10,48,64]){
    const lz=-39.65+(lx+65)*.017;
    pipe(publicSteps,m.silver,lx,2.95,lz,.063,5.62);
    beam(publicSteps,m.silver,v(lx,5.65,lz),v(lx+.14,5.83,lz-1.3),.10,.10,k.tube);
    box(publicSteps,m.lightMetal,lx+.14,5.82,lz-1.39,.31,.14,.58,.13);
    box(lights,m.warm,lx+.14,5.73,lz-1.39,.24,.04,.46,.13);
  }
  for(let rx=-65;rx<54;rx+=2.14){
    const rz=-39.55+(rx+65)*.016;
    if(rx>13.8&&rx<31.52)continue;
    pipe(publicSteps,m.silver,rx,.665,rz,.033,1.08);
    beam(publicSteps,m.silver,v(rx,.98,rz),v(rx+2.14,.98,rz+.034),.032,.038,k.tube);
    beam(publicSteps,m.reveal,v(rx,.39,rz),v(rx+2.14,.39,rz+.034),.028,.029,k.tube);
  }
  for(const [px,pz,w] of [[-45.74,-24.92,6.8],[-38.6,-28.3,6.07],[35.75,-27.23,6.44],[43.7,-31.03,4.12]]){
    const y=.045;
    box(around,m.sidewalk,px,y,pz,w,.16,2.49);
    box(around,m.precast,px,y+.287,pz,w-.16,.46,2.28);
    box(around,m.soil,px,y+.532,pz,w-.52,.063,1.92);
    hk.contact(around,px,y+.02,pz,w+1.2,3.4,.28);
    for(const dx of [-w*.289,w*.28]) tree(planting,px+dx,y+.563,pz,3.9+(px>0?.65:.15),Math.round(431+px*3+dx*10));
  }
  // Open Spring Garden Lane hillside staircase
  for(let i=0;i<89;i++){
    const rise=.184*(i+1),sz=9.1+i*.421,sy=16.4+rise;
    box(around,m.sidewalk,61.92+i*.055,sy-.45,sz,3.38,.90,.435);
    box(around,m.darkTile,61.92+i*.055,sy+.015,sz-.185,3.38,.027,.058);
    if(i%6===0)for(const a of [-1,1])pipe(around,m.silver,61.92+i*.055+a*1.57,sy+.49,sz,.028,.98);
  }
  for(const q of [-1.57,1.57])
    beam(around,m.silver,v(61.92+q,17.49,9.1),v(66.82+q,33.79,46.11),.034,.034,k.tube);
  const green=[
    [-52,39,7.1],[-57,32,7.5],[-61,42,6.22],[-67,42,6.9],[-64,29,6.5],[-66,22,6.12],
    [-49,23,5.9],[-44,27,4.8],[-37,15,4.47],[-33,16,5.12],[-55,13,5.79],
    [-69,58,7.79],[-60,63,6.94],[-56,69,5.58],[-53,56,7.72],[-47,57,6.31],[-44,61,6.97],
    [-37,60,7.22],[-36,66,6.71],[-26,72,5.3],[-26,65,6.98],[-18,74,6.93],[-8,79,6.53],
    [10,70,5.79],[13,62,5.70],[19,65,5.39],[24,72,6.2],[26,65,6.3],
    [35,49,5.1],[41,52,5.50],[46,57,6.31],[54,48,6.63],[51,39,4.94],[57,41,5.54],
    [37,22,3.64],[42,22,4.01],[47,18,3.77],[54,26,5.4],[53,34,4.37]
  ];
  for(const [xx,zz,h] of green){
    const y=terrainY(xx,zz);
    if(y<1)continue;
    tree(planting,xx,y-.025,zz,h,Math.round(489+7*xx+17*zz));
  }
};
