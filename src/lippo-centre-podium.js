window.buildLippoPodium=({
  T,hk,far,atlas,map,group,podium,ground,street,fittings,skywalk,lamps,warm,levels,pos,v,lerp,tau,random,texture,m,mat,
  box,circle,sphere,beam,frame,face,wall,ring,rect,polygon,solid,trace,sign,point,inst,columnGeo,cube,sprayA,sprayB
})=>{
  const entry=group("lippo_queensway_perron",podium),lobby=group("lippo_entrance_lobby",podium);
  const pool=group("lippo_reflecting_pools",podium),drake=group("lippo_drake_street_entry",podium);
  const terraces=group("lippo_terrace_and_columns",podium),retail=group("lippo_shops_and_core",podium);
  const roof=group("lippo_podium_roof",podium),landscape=group("lippo_landscape",fittings);
  const assetRng=random(8759);
  const poolEdge=mat("#c4b19c",.68,{map:m.granite.map,bumpMap:m.granite.bumpMap,bumpScale:.020});
  const streetRail=mat("#ae9971",.54,{metalness:.43});
  const gold=mat("#cfa468",.38,{metalness:.48});
  const facadeGray=mat("#bac2be",.48,{metalness:.28});
  const escalatorMetal=mat("#546063",.58,{metalness:.32});
  const lobbyY=levels.lobby,links=[],stairs=[],basins=[];
  const lot=[[-52.8,-18.9],[-51.7,-22.2],[-29.7,-24.7],[43.55,-25.73],[47.88,-24.37],[48.87,-20.88],
    [48.39,18.81],[46.81,21.01],[39.10,22.31],[-38.17,23.04],[-43.26,21.22],[-46.81,17.50],[-49.28,11.91],[-51.81,4.12]];
  const pave=texture(far?128:256,far?128:256,(g,w,h)=>{
    const rnd=random(29),sc=w/256;
    g.fillStyle="#a68d76";g.fillRect(0,0,w,h);
    for(let i=-1;i<10;i++)for(let j=0;j<7;j++){
      const x=(29*i+(j%2)*14.5)*sc,y=37*j*sc,c=158+Math.round(rnd()*15);
      g.fillStyle=`rgb(${c+22},${c+4},${c-12})`;g.fillRect(x+.4,y+.5,28.1*sc,36.0*sc);
      g.fillStyle="#f4e2cc58";g.fillRect(x+.8,y+.8,27*sc,.7*sc);
    }
  });
  const pavers=mat("#dfc4aa",.82,{map:pave,bumpMap:pave,bumpScale:.018});
  solid(ground,pavers,m.brownStone,lot,-.56,.032);

  function glassWall(parent,path,bottom,top,glass=m.opaqueGlass,{spacing=1.48,rows=2}={}){
    if(top<=bottom)return;
    for(let i=1;i<path.length;i++){
      const [a,b]=path[i-1],[x,z]=path[i],len=Math.hypot(x-a,z-b);
      const g=frame(parent,a,b,Math.atan2(b-z,x-a)),n=Math.max(1,Math.round(len/(far?spacing*2.2:spacing)));
      wall(parent,glass,[[a,b],[x,z]],bottom,top);
      const border=far?.052:.068;
      for(let j=0;j<=n;j++){
        const u=j*len/n;
        g.box(m.frame,u,(bottom+top)/2,.029,border,top-bottom,.082);
      }
      for(let j=0;j<=rows;j++)g.box(m.frame,len/2,lerp(bottom,top,j/rows),.029,len,.066,.064);
    }
  }
  function handrail(parent,points,y,{glas=false,posts=1.36,height=1.032}={}){
    for(let i=1;i<points.length;i++){
      const [a,b]=points[i-1],[x,z]=points[i],n=Math.max(1,Math.ceil(Math.hypot(x-a,z-b)/(far?posts*2.5:posts)));
      beam(parent,m.satin,v(a,y+height,b),v(x,y+height,z),.068,.075,columnGeo);
      if(glas)face(parent,m.clear,[v(a,y+.079,b),v(a,y+height-.076,b),v(x,y+height-.076,z),v(x,y+.079,z)]);
      for(let j=0;j<=n;j++){
        const t=j/n,u=lerp(a,x,t),d=lerp(b,z,t);
        circle(parent,m.rail,u,y+height*.469,d,.042,height*.94);
      }
    }
  }
  function flight(name,parent,a,b,width,n,{escalator=false,sides=true}={}){
    const stair=group("lippo_"+name,parent),run=Math.hypot(b[0]-a[0],b[2]-a[2]);
    const f=frame(stair,(a[0]+b[0])/2,(a[2]+b[2])/2,Math.atan2(a[2]-b[2],b[0]-a[0]));
    const dy=b[1]-a[1],bottom=a[1],top=b[1],steps=far?Math.max(4,Math.round(n/3)):n,step=dy/steps;
    for(let i=0;i<steps;i++){
      const u=(i+.5)*run/steps-run/2,h=bottom+(i+1)*step;
      f.box(escalator?escalatorMetal:m.granite,u,h-step*.5,0,run/steps+.020,step+.002,width);
      if(!far) f.box(escalator?m.frame:m.soffit,u-run/(2*steps)+.023,h+.009,0,.034,.020,width+.014);
    }
    for(const s of [-1,1]){
      const z=s*(width*.5+.055);
      const edge0=f.at(-run/2,bottom-.16,z),edge1=f.at(run/2,top-.16,z);
      const s0=f.at(-run/2,bottom,z),s1=f.at(run/2,top,z);
      face(stair,escalator?m.satin:m.brownStone,[edge0,edge1,s1,s0]);
      face(stair,escalator?m.satin:m.brownStone,[s0,s1,edge1,edge0]);
      if(sides){
        beam(stair,m.rail,s0.clone().add(v(0,1.01,0)),s1.clone().add(v(0,1.01,0)),.065,.068,columnGeo);
        for(let j=0;j<=6;j++){
          const p=s0.clone().lerp(s1,j/6);
          beam(stair,m.silver,p,p.clone().add(v(0,.983,0)),.042,.044,columnGeo);
        }
        if(escalator)face(stair,m.clear,[s0.clone().add(v(0,.12,0)),s1.clone().add(v(0,.12,0)),
          s1.clone().add(v(0,.96,0)),s0.clone().add(v(0,.96,0))]);
      }
    }
    stairs.push({name,a,b,width,n:steps});
  }

  // ── 1. THREE-TIERED CASCADING QUEENSWAY GRANITE WATERFALL FOUNTAIN (ref7 & ref5!) ──
  const planPool=[
    [[-14.93,12.97],[13.29,12.97],[16.49,15.70],[16.49,16.10],[-17.91,16.1],[-17.91,15.75]],
    [[-17.98,16.29],[16.64,16.29],[20.01,19.24],[19.96,19.46],[-21.62,19.46],[-21.62,19.26]],
    [[-21.57,19.70],[20.59,19.70],[24.02,22.48],[-24.79,22.48]]
  ];
  for(const [i,poly] of planPool.entries()){
    const y=1.34-i*.34;
    const inner=poly.map(([x,z])=>[x*.988,lerp((poly[0][1]+poly[2][1])/2,z,.84)]);
    solid(pool,poolEdge,m.granite,poly,-.01,y+.04,[inner.toReversed()]);
    polygon(pool,m.pool,inner,y-.08,{scale:.27});
    basins.push({poly,water:y-.08});
    const front=poly.slice(-2); // [rightFront, leftFront]
    const xL=Math.min(front[0][0],front[1][0])+.35,xR=Math.max(front[0][0],front[1][0])-.35,zF=front[0][1]+.06;
    // Shimmering white-foam cascading water curtain spilling down each granite terrace ledge (ref7!)
    wall(pool,m.cascade,[[xL,zF],[xR,zF]],Math.max(.02,y-.36),y+.02);
    // Warm golden underwater LED cascade strip illuminating the water curtain at night (ref5!)
    if(!far){
      beam(lamps,m.warmStrip,v(xL,y-.04,zF+.04),v(xR,y-.04,zF+.04),.055,.04);
      beam(pool,m.channel,v(xL,y-.01,zF+.02),v(xR,y-.01,zF+.02),.045,.045);
    }
  }
  for(const [x,z,w] of [[-38.1,18.02,7.19],[31.08,19.03,7.72],[-26.28,18.22,6.39],[24.7,20.31,4.68]]){
    const f=frame(entry,x,z);
    for(let i=0;i<5;i++){
      const d=i*.395;
      f.box(m.granite,0,.083+i*.161,.90-d,w-i*.30,.162+i*.198,.426);
      f.box(poolEdge,0,.166+i*.168,1.07-d,w-i*.30,.022,.049);
    }
  }

  // ── 2. STEPPED SILVER-ALUMINIUM PODIUM BALCONIES & MIRROR-GLASS PODIUM LEVELS (ref3 & ref7!) ──
  const terraceOutline=[
    [-51.23,-17.75],[-46.74,-20.48],[-31.02,-20.48],[-21.14,-13.37],[-13.03,-18.57],[11.46,-18.57],[20.68,-13.20],
    [32.23,-20.67],[47.04,-20.67],[48.1,-15.79],[47.23,18.73],[44.75,20.96],[37.90,21.01],[30.27,17.25],
    [16.55,17.25],[12.57,11.88],[-13.52,11.88],[-17.45,17.25],[-31.55,17.25],[-38.34,21.22],[-42.92,20.11],
    [-48.14,15.72],[-49.51,9.09]
  ];
  const centralHall=rect(-15.36,-18.53,15.38,11.51);
  const well=[[-4.36,-18.45],[-.88,-16.75],[-5.79,-7.73],[-9.31,-9.53]];
  solid(terraces,m.paving,m.silver,terraceOutline,lobbyY-.45,lobbyY,[well.toReversed()]);
  handrail(terraces,[well[0],well[1],well[2]],lobbyY+.024,{glas:true,posts:1.10});
  trace(terraces,m.silver,[...terraceOutline,terraceOutline[0]],lobbyY-.22,.26,.38);
  for(const path of [
    [[-49.02,14.82],[-43.25,19.52],[-38.69,20.06],[-31.55,16.77],[-17.65,16.77],[-13.95,11.36]],
    [[13.11,11.43],[16.79,16.69],[30.25,16.69],[38.03,20.63],[44.52,20.63],[47.09,18.48]],
    [[-50.01,-17.85],[-32.0,-20.16],[-21.39,-13.18]],[[20.81,-13.29],[32.38,-20.28],[46.95,-20.29]]]){
    handrail(terraces,path,lobbyY+.053,{glas:true});
  }
  const centralBlock=[[-16,-16.91],[15.98,-16.91],[16.98,-9.31],[16.97,9.72],[11.88,13.40],[-12.44,13.40],[-17.02,9.72],[-17.02,-9.31]];
  const midBlock=[[-36.72,-14.52],[-25.03,-18.20],[-17.09,-12.30],[17.55,-12.30],[25.83,-17.37],[38.74,-12.47],[37.80,12.99],
    [31.19,15.02],[-30.74,15.02],[-37.48,12.31]];
  for(const [i,[z0,z1]] of [[13,17],[17,23],[23,29]].entries()){
    const p=i===0?centralBlock:midBlock;
    solid(roof,m.soffit,m.silver,p,z1-.24,z1+.05);
    const edge=[...p,p[0]];
    glassWall(roof,edge,z0+.06,z1-.25,i>0?m.podiumGlass:m.darkGlass,{spacing:i>0?1.35:1.45,rows:i===2?3:2});
    // Crisp bright stepped silver-white aluminium horizontal balcony ribbons (ref7!)
    trace(roof,m.silver,edge,z0,.36,.42);
    wall(roof,m.silver,edge,z1-.44,z1+.02,false,.67);
    if(i<2)trace(roof,m.satin,edge,z1-.02,.32,.24);
  }
  // Additional stepped horizontal silver-white mezzanine ribbons across central Queensway facade (ref3 & ref7!)
  for(const [ry,rz,rw] of [[8.1,11.9,26.8],[11.0,12.2,27.2]]){
    box(entry,m.silver,0,ry,rz,rw,.52,.42);
    if(!far) box(lamps,m.warmStrip,0,ry-.28,rz-.12,rw-1.2,.04,.04);
  }

  // Diagonal granite lift cores & ground-floor shops
  for(const s of [-1,1]){
    const X=s<0?pos.west:pos.east;
    const f=frame(retail,X,-.08,s*Math.PI/4);
    f.box(m.brownStone,0,14.35,0,12.77,28.7,14.03);
    for(const side of [-1,1]){
      const wallZ=side*7.026;
      for(let k=0;k<9;k++){
        const u=(k-4)*1.41;
        f.box(m.granite,u,14.50,wallZ,1.398,28.90,.099);
        if(!far&&!atlas)for(let j=1;j<18;j++)f.box(m.darkStone,u,j*1.62,wallZ+side*.055,1.40,.017,.028);
      }
      f.box(m.satin,0,lobbyY+.091,wallZ+.145,12.91,.225,.227);
    }
    if(!far){
      const sideLobby=frame(lobby,X,-.08,s*Math.PI/4);
      for(const wallSide of [-1,1]){
        const A=sideLobby.at(wallSide*6.913,lobbyY,0);
        const fl=frame(lobby,A.x,A.z,s*Math.PI/4+wallSide*Math.PI/2);
        for(let j=0;j<4;j++){
          const u=-4.92+j*3.20;
          fl.box(m.brass,u,lobbyY+1.47,.085,1.83,2.86,.143);
          fl.box(m.silver,u,lobbyY+1.469,.160,1.54,2.64,.070);
          fl.box(m.rail,u,lobbyY+1.469,.203,.019,2.63,.039);
          if(!atlas)sign(fl,u,lobbyY+3.15,.159,1.43,.173,[j<2?"辦公室電梯":"OFFICE LIFTS"],{ink:"#ddc4a2"});
        }
      }
    }
    for(const [x,z,w,l] of [[X-s*12.61,7.52,8.20,11.49],[X+s*11.87,9.31,9.91,8.60],[X+s*10.09,-12.09,9.90,6.42]]){
      const p=rect(x-w/2,z-l/2,x+w/2,z+l/2);
      solid(retail,m.concrete,facadeGray,p,-.07,.23);
      solid(retail,m.paving,facadeGray,p,4.15,4.47);
      glassWall(retail,[...p,p[0]],.23,4.19,m.darkGlass,{spacing:1.62,rows:2});
    }
  }
  for(const [x,z,w,s] of [[-37.23,11.46,7.73,1],[38.62,12.69,7.59,-1],[-35.99,-11.37,7.20,1],[34.17,-10.77,7.61,-1]]){
    const path=[[x-w/2,z-.16],[x+w/2,z+.16]];
    glassWall(retail,path,.23,3.89,m.opaqueGlass,{spacing:1.51,rows:2});
    const f=frame(retail,x,z);
    f.box(m.silver,0,4.09,.20,w+.36,.45,.88);
    if(!far)sign(f,0,3.448,.092,w*.66,.275,[s>0?"力寶中心  LIPPO CENTRE":"金鐘道  QUEENSWAY"],{ink:"#e3d6ad"});
  }

  // ── 3. ICONIC QUEENSWAY ENTRANCE: 3-RING RED LIPPO LOGO + ILLUMINATED LIPPO CENTRE + 力寶軒 (ref7 & ref5!) ──
  const mainFace=frame(entry,0,12.95);
  mainFace.box(m.silver,0,4.38,-.18,27.0,1.12,1.38);
  // True 3 interlocking red oval rings Lippo logo (ref7 & ref5!)
  const logoRingGeo=new T.TorusGeometry(.36,.085,far?6:12,far?14:24);
  for(const [dx,ang] of [[-5.18,-.22],[-4.70,-.22],[-4.22,-.22]]){
    const p=mainFace.at(dx,4.38,.54);
    inst(entry,logoRingGeo,m.red,p,v(.78,1.08,.55),new T.Quaternion().setFromEuler(new T.Euler(0,0,ang)));
  }
  const daySign=sign(mainFace,1.05,4.38,.56,9.8,.84,["LIPPO CENTRE"],{ink:"#1a2224",weight:800,always:true});
  const nightSign=sign(mainFace,1.05,4.38,.57,9.8,.84,["LIPPO CENTRE"],{ink:"#f6fbff",weight:800,always:true});
  if(nightSign) nightSign.visible=false;
  // Warm backlit 力寶軒 LIPPO CHIUCHOW restaurant fascia beneath entrance beam (ref7 & ref5!)
  if(!far){
    sign(mainFace,-2.6,3.42,-1.6,4.2,.38,["力 寶 軒"],{ink:"#f0cf90",weight:700});
    box(lamps,m.warmStrip,0,3.78,.15,24.5,.06,.08);
  }
  const lowerDoors=frame(retail,0,10.27);
  glassWall(retail,[[-13.26,10.27],[-3.64,10.27]],.08,3.93,m.clear,{spacing:1.32,rows:2});
  glassWall(retail,[[3.64,10.27],[13.26,10.27]],.08,3.93,m.clear,{spacing:1.32,rows:2});
  for(const i of [-2,-1,0,1,2]){
    lowerDoors.box(m.clear,i*1.23,1.56,0,1.147,3.08,.04);
    lowerDoors.box(m.satin,i*1.23-.57,1.56,.032,.071,3.08,.060);
    lowerDoors.box(m.satin,i*1.23+.32,1.16,.088,.040,.232,.044);
  }
  for(const [cx,cz,turn] of [[-36.52,21.48,-.037],[37.45,21.49,.036]]){
    const can=frame(entry,cx,cz,turn);
    can.box(m.silver,0,7.80,0,7.24,.494,3.35);
    can.box(m.soffit,0,7.501,0,7.02,.134,3.22);
    can.box(m.silver,0,7.887,1.65,7.27,.18,.071);
    for(const x of [-2.41,0,2.42])can.box(m.opal,x,7.391,0,.243,.068,.135);
    const p=can.at(0,6.35,1.62);point(lamps,p.x,p.y,p.z,95,14);
  }

  // Drake Street entry & public escalators
  solid(drake,pavers,m.granite,[[-43.7,-24.57],[33.20,-26.32],[38.87,-22.51],[29.79,-18.82],
    [-34.48,-18.53],[-44.73,-21.15]],-.02,.64);
  for(const [x,z,r] of [[-30.75,-23.74,1.39],[4.26,-21.01,1.65],[20.37,-22.74,1.12]]){
    solid(drake,m.earth,m.granite,ring(x,z,r,8),.63,.95);
  }
  const entryCanopy=frame(drake,-8.12,-19.55,Math.PI);
  const path=[];
  const n=far?6:18;
  for(let i=0;i<=n;i++){
    const t=lerp(-1,1,i/n);
    path.push([t*9.14,2.55*Math.cos(t*Math.PI/2)]);
  }
  for(let i=1;i<path.length;i++){
    const [x,d]=path[i-1],[xx,zz]=path[i],A=entryCanopy.at(x,6.04,d),B=entryCanopy.at(xx,6.04,zz),
      C=entryCanopy.at(xx*.82,6.52,-.65),D=entryCanopy.at(x*.82,6.52,-.65);
    face(drake,m.canopy,[A,B,C,D]);beam(drake,m.satin,A,B,.072,.106);beam(drake,m.silver,A,D,.066,.087);
  }
  for(const u of [-6.27,6.05]){
    const a=entryCanopy.at(u,.60,2.007),b=entryCanopy.at(u,6.04,2.007);
    beam(drake,m.silver,a,b,.132,.141,columnGeo);
  }
  sign(entryCanopy,0,4.59,.71,5.03,.431,["力寶中心  LIPPO CENTRE"],{ink:"#dcd4b6",bg:"#3e4f4f"});
  flight("public_escalator_up",lobby,[-3.65,.65,-18.41],[-8.56,lobbyY-.01,-9.51],1.21,30,{escalator:true});
  flight("public_escalator_down",lobby,[-1.66,.65,-17.22],[-6.58,lobbyY-.01,-8.29],1.21,30,{escalator:true});
  flight("drake_entry_steps",drake,[9.07,.65,-22.33],[9.06,1.36,-20.19],5.99,5,{sides:false});
  flight("queensway_west_stairs",terraces,[-43.34,.64,16.67],[-38.89,lobbyY,10.30],3.94,20);
  flight("queensway_east_stairs",terraces,[42.73,.49,18.80],[37.10,lobbyY,12.43],3.64,20);
  flight("north_exit_stairs",drake,[-27.56,.67,-24.92],[-27.56,1.43,-22.17],7.17,5,{sides:false});

  // ── 4. GRAND LOBBY INTERIOR: UNDER-LIT OCTAGONAL BENCHES, BURGUNDY URNS & SCULPTURAL RELIEF (ref4!) ──
  polygon(lobby,m.polished,centralHall,lobbyY+.022,{holes:[well.toReversed()],scale:.51});
  const hallEdge=[[-15.90,-11.54],[-11.3,-15.85],[11.91,-15.85],[16.02,-11.78],[16.02,9.54],
    [11.56,13.08],[-11.57,13.08],[-15.9,9.49]];
  for(const s of [-1,1]){
    glassWall(lobby,[[s*15.91,-10.6],[s*15.91,-4.34]],lobbyY,levels.mezzanine-.24,m.clear,{spacing:1.32,rows:3});
    glassWall(lobby,[[s*15.91,2.11],[s*15.91,9.90]],lobbyY,levels.mezzanine-.24,m.clear,{spacing:1.32,rows:3});
  }
  glassWall(lobby,[[-14.2,10.08],[14.25,10.08]],lobbyY,13.02,m.clear,{spacing:1.25,rows:3});
  const lobbyCeilingMat=mat("#e2e3dd",.72,{emissive:"#d8d4c4",emissiveIntensity:.16});
  solid(lobby,m.concrete,lobbyCeilingMat,hallEdge,15.38,15.61);
  const hallRoof=hallEdge.map(([x,z])=>[x*.89,z*.87]);
  polygon(lobby,lobbyCeilingMat,hallRoof,15.324,{bottom:true});
  trace(lobby,gold,[...hallRoof,hallRoof[0]],15.30,.30,.05);
  if(!far&&!atlas) trace(lobby,m.warmStrip,[...hallRoof,hallRoof[0]],15.27,.07,.05);
  trace(lobby,m.satin,[...hallEdge,hallEdge[0]],levels.mezzanine,.238,.319);
  for(const [x,z,y] of [[-12.47,-11.1,0],[12.55,-11.07,0],[-12.52,9.26,lobbyY],[12.61,9.26,lobbyY]]){
    circle(lobby,m.silver,x,(y+15.28)/2,z,1.03,15.28-y);
    circle(lobby,m.satin,x,15.19,z,1.32,.18);
    if(!far&&!atlas){
      for(let i=0;i<5;i++)circle(lobby,m.cap,x,lerp(y+.51,15.04,i/5),z,1.035,.018);
      // Warm column collar halo downlights (ref4!)
      for(let k=0;k<8;k++){
        const a=k*tau/8;
        circle(lobby,m.opal,x+Math.cos(a)*1.20,15.08,z+Math.sin(a)*1.20,.08,.03);
      }
    }
  }
  if(!far&&!atlas){
    for(let j=0;j<18;j++){
      const z=-15.28+j*1.45;
      for(const a of [-1,1]){
        const x=a*14.12;
        beam(lobby,m.darkPolished,v(0,lobbyY+.034,z-1.64),v(x,lobbyY+.034,z+.85),.013,.061);
      }
    }
    for(const z of [-10.5,-5.2,.2,5.6,10.5]){
      for(const s of [-1,1]){
        const x=s*12.45;
        circle(lobby,m.satin,x,15.29,z,.14,.08);
        circle(lobby,m.opal,x,15.22,z,.10,.04);
      }
    }
    // Warm lobby interior point lights (balanced so ceiling & granite floor glow warmly like ref4!)
    for(const [x,y,z,pow] of [[0,13.8,-2.0,165],[-8.5,13.8,3.5,115],[8.5,13.8,3.5,115],[3.5,12.2,5.5,145]]){
      point(warm,x,y,z,pow,18,"#ffebd0");
    }
    // Two iconic under-lit octagonal polished granite seating planters (ref4 left & right!)
    for(const [bx,bz] of [[-9.6,-5.8],[8.8,-5.2]]){
      const octOuter=ring(bx,bz,2.1,8),octInner=ring(bx,bz,1.15,8);
      solid(lobby,m.polished,m.darkPolished,octOuter,lobbyY+.38,lobbyY+.50);
      solid(lobby,m.darkPolished,m.darkStone,ring(bx,bz,1.65,8),lobbyY+.02,lobbyY+.38);
      trace(lobby,m.warmStrip,[...ring(bx,bz,1.72,8),ring(bx,bz,1.72,8)[0]],lobbyY+.35,.06,.04);
      solid(lobby,m.earth,m.polished,octInner,lobbyY+.50,lobbyY+.92);
      for(let k=0;k<7;k++){
        const a=k*2.39996;
        inst(lobby,sprayA,m.leaves[k%4],v(bx+Math.cos(a)*.55,lobbyY+1.15,bz+Math.sin(a)*.55),v(.48,.38,.48),a);
      }
    }
    // Glossy deep burgundy ceramic urn planters with sculpted topiary spheres (ref4 center-left!)
    for(const [ux,uz,uh,ur] of [[1.4,1.2,1.12,.52],[2.65,1.5,.88,.44],[3.6,1.1,.52,.62]]){
      circle(lobby,m.burgundyUrn,ux,lobbyY+uh*.48,uz,ur*.86,uh);
      sphere(lobby,m.burgundyUrn,ux,lobbyY+uh*.55,uz,ur,uh*.48);
      inst(lobby,sprayB,m.leaves[0],v(ux,lobbyY+uh+ur*.45,uz),v(ur*.95,ur*.95,ur*.95),ux);
    }
    // Sculptural bronze-gold relief mural on central lobby wall (ref4 left!)
    const art=frame(lobby,3.53,8.390,Math.PI);
    const reliefMap=texture(384,384,(g,w,h)=>{
      const rr=random(16299);
      const grad=g.createLinearGradient(0,0,w,h);
      grad.addColorStop(0,"#594635");grad.addColorStop(.45,"#b59062");grad.addColorStop(1,"#dfc293");
      g.fillStyle=grad;g.fillRect(0,0,w,h);
      for(let i=0;i<1600;i++){
        const x=rr()*w,y=rr()*h,d=rr()*14+1;
        g.strokeStyle=["#4c38288a","#f0d3a27a","#9e74488b","#d4b48688"][i%4];
        g.lineWidth=.6+rr()*1.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+d,y+d*.4);g.stroke();
      }
    });
    const relief=mat("#d9bd8c",.52,{metalness:.36,map:reliefMap,bumpMap:reliefMap,bumpScale:.12});
    box(lobby,relief,3.53,lobbyY+3.7,8.50,7.9,7.13,.22);
    // Bold angular bronze relief ribbons echoing the real Lippo lobby sculpture (ref4!)
    for(let i=0;i<18;i++){
      const u=-2.8+i*.32,y=lobbyY+1.4+(i%5)*1.15,ang=-.65+((i*37)%13)*.12;
      const p=art.at(u,y,.18);
      inst(lobby,cube,i%2?gold:m.brass,p,v(1.6+assetRng()*1.2,.24+assetRng()*.28,.22),new T.Quaternion().setFromEuler(new T.Euler(0,0,ang)));
    }
    const name=frame(lobby,1.4,7.67,Math.PI);
    sign(name,-8.34,lobbyY+3.79,1.156,6.46,.577,["力寶中心   LIPPO CENTRE"],{ink:"#ffdda2",bg:"#625243"});
    const desk=frame(lobby,-9.83,5.51,-.22);
    desk.box(m.darkPolished,0,lobbyY+.526,0,4.34,1.052,1.02);
    desk.box(m.polished,0,lobbyY+1.079,0,4.48,.116,1.16);
    sign(desk,0,lobbyY+.72,.53,2.41,.19,["接待處  RECEPTION"],{ink:"#e7d4b3"});
  }

  // ── 5. COVERED PEDESTRIAN SKYWALKS CROSSING QUEENSWAY & COTTON TREE DRIVE ──
  function bridge(name,points,width,y,cover=true){
    const p=group("lippo_"+name,skywalk);
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[a,b]=points[i];
      const len=Math.hypot(a-x,b-z),f=frame(p,(x+a)/2,(z+b)/2,Math.atan2(z-b,a-x));
      f.box(m.paving,0,y-.13,0,len+.022,.278,width);
      f.box(m.soffit,0,y-.451,0,len+.052,.491,width+.14);
      for(const edge of [-1,1]){
        const d=edge*width*.5;
        f.box(m.satin,0,y-.205,d,len,.422,.148);
        f.box(m.granite,0,y+.399,d,len,.798,.204);
        f.box(m.satin,0,y+.81,d,len,.109,.220);
        if(cover)f.box(m.silver,0,y+2.75,d,len,.276,.224);
      }
      const n=Math.ceil(len/(far?6.4:3.40));
      for(let j=0;j<n;j++){
        const l=(j/n-.5)*len,r=((j+1)/n-.5)*len;
        for(const s of [-1,1]){
          const d=s*(width*.5-.057);
          if(cover){
            beam(p,m.silver,f.at(l,y+.72,d),f.at(r,y+2.69,d),.135,.154);
            if(!far)beam(p,m.paleMetal,f.at(l,y+2.69,d),f.at(l,y+.73,d),.060,.048);
          }else f.box(m.rail,l,y+1.04,d,.032,.45,.038);
        }
        if(cover){
          const t=far?3:6;
          for(let k=0;k<t;k++){
            const d=lerp(-width*.53,width*.53,k/t),dd=lerp(-width*.53,width*.53,(k+1)/t);
            const high=q=>y+2.80+Math.sin(Math.PI*(q/width+.53)/1.06)*.49;
            face(p,m.canopy,[f.at(l,high(d),d),f.at(l,high(dd),dd),f.at(r,high(dd),dd),f.at(r,high(d),d)]);
            beam(p,m.satin,f.at(l,high(d)+.018,d),f.at(l,high(dd)+.018,dd),.054,.086);
          }
          if(!far)f.box(m.opal,(l+r)/2,y+2.99,0,1.03,.037,.115);
        }
      }
    }
    links.push({name,points,width,y});
  }
  bridge("high_court_link",[[39.45,17.44],[39.53,30.10],[40.56,62.74]],5.38,levels.bridge);
  bridge("cotton_tree_link",[[-45.92,17.52],[-55.51,17.38],[-73.40,17.94]],5.87,levels.bridge);
  bridge("admiralty_link",[[32.32,-16.61],[32.12,-25.74],[34.47,-39.52]],4.58,levels.bridge,false);
  bridge("drake_level_link",[[-43.05,-19.19],[-48.12,-29.64],[-49.02,-43.18]],4.16,levels.bridge,false);
  flight("high_court_landing",skywalk,[39.45,lobbyY,14.83],[39.45,levels.bridge,17.44],4.88,4);
  flight("cotton_tree_landing",skywalk,[-43.20,lobbyY,17.52],[-45.92,levels.bridge,17.52],5.23,4);
  flight("admiralty_landing",skywalk,[32.32,lobbyY,-14.13],[32.32,levels.bridge,-16.61],3.94,4);
  flight("drake_landing",skywalk,[-43.05,lobbyY,-16.71],[-43.05,levels.bridge,-19.19],3.90,4);
  if(!far&&!atlas){
    const courtWalk=[[35.86,60.9],[45.02,60.9],[47.18,65.98],[34.08,67.80],[32.94,64.65]];
    solid(skywalk,m.paving,m.soffit,courtWalk,levels.bridge-.46,levels.bridge+.012);
    handrail(skywalk,courtWalk.slice(1),levels.bridge,{glas:true});
    const courtDoor=frame(skywalk,39.60,66.28,Math.PI);
    courtDoor.box(m.paleMetal,0,levels.bridge+2.912,0,8.63,.259,2.61);
    courtDoor.box(m.darkStone,0,levels.bridge+1.19,-.84,7.02,2.34,.23);
    for(const x of [-2.73,-.92,.90,2.74])courtDoor.box(m.opaqueGlass,x,levels.bridge+1.12,-.70,1.77,2.23,.101);
    const westLanding=[[-78.66,13.99],[-71.76,13.99],[-70.66,22.24],[-79.38,22.24]];
    solid(skywalk,pavers,m.soffit,westLanding,levels.bridge-.44,levels.bridge+.021);
    handrail(skywalk,[westLanding[1],westLanding[0],westLanding[3],westLanding[2]],levels.bridge,{glas:true});
    const northDeck=rect(29.49,-44.08,39.12,-39.69);
    solid(skywalk,m.paving,m.soffit,northDeck,levels.bridge-.42,levels.bridge+.02);
    handrail(skywalk,[northDeck[0],northDeck[1],northDeck[2]],levels.bridge);
  }
  for(const [x,z] of [[39.72,47.62],[-59.16,17.56],[33.81,-33.23],[-48.68,-34.15]]){
    circle(skywalk,m.soffit,x,2.43,z,.539,4.93);
    circle(skywalk,m.silver,x,4.86,z,.711,.330);
  }

  // ── 6. AIRY HK.SPRAY() LANDSCAPING & PINK BOUGAINVILLEA PLANTERS (ref7!) ──
  function shrub(p,x,y,z,w,h,seed,bloom=false){
    const r=random(seed),cnt=far?3:9;
    for(let i=0;i<cnt;i++){
      const a=i*2.39996,rr=w*.72*Math.sqrt(r()),s=w*(.34+r()*.26);
      const useBloom=bloom&&!far&&i%4===0;
      inst(p,i%2?sprayA:sprayB,useBloom?m.flower:m.leaves[i%m.leaves.length],
        v(x+rr*Math.cos(a),y+.08+h*(.35+r()*.58),z+rr*Math.sin(a)*.78),v(s*1.1,s*.75,s),a);
    }
  }
  for(const [i,[x,y,z,w,d]] of [
    [-18.5,1.31,13.21,3.42,2.65],[17.94,1.32,13.30,3.60,2.67],[-21.04,.97,16.80,3.42,2.64],
    [20.93,.97,16.46,3.57,2.74],[-24.46,.67,20.22,3.70,2.86],[24.68,.67,20.52,3.43,2.61],
    [-31.94,5.04,14.76,7.20,2.40],[30.79,5.04,14.94,8.85,2.50],[-42.81,5.02,16.65,3.42,2.21],
    [40.99,5.03,15.83,3.69,2.37],[-31.00,.67,-23.62,3.45,2.53],[20.26,.65,-22.86,3.28,2.62],
    [-42.21,5.10,-18.60,6.92,1.82],[30.56,5.08,-18.74,7.64,2.39]
  ].entries()){
    const h=y>=4.9?.59:.42,r=Math.min(w,d)*.26;
    const f=frame(landscape,x,z);
    const outline=[[-w/2+r,-d/2],[w/2-r,-d/2],[w/2,-d/2+r],[w/2,d/2-r],[w/2-r,d/2],[-w/2+r,d/2],[-w/2,d/2-r],[-w/2,-d/2+r]]
      .map(([xx,zz])=>{const q=f.at(xx,y,zz);return [q.x,q.z];});
    solid(landscape,m.earth,y<2?m.granite:m.silver,outline,y,y+h);
    trace(landscape,m.soffit,[...outline,outline[0]],y+h+.012,.093,.069);
    const N=Math.ceil(w/(1.45+d*.14));
    for(let k=0;k<N;k++)shrub(landscape,x+w*((k+.5)/N-.5),y+h,z,Math.min(w/N,d)*.58,.68+assetRng()*.28,917+i*66+k*133,i<6);
  }
  // Lush low hedge lining the back of the top cascading waterfall basin (ref7!)
  if(!far){
    for(let x=-13.2;x<=12.2;x+=1.8) shrub(landscape,x,1.38,12.75,.82,.56,4211+Math.round(x*13),false);
  }

  // ── 7. QUEENSWAY STREETSCAPE, HONG KONG TRAM & NIGHT ILLUMINATION (SINGLE-MODEL ONLY!) ──
  if(!far&&!atlas){
    function pavingRoad(points,width,y){
      for(let i=1;i<points.length;i++){
        const [a,b]=points[i-1],[x,z]=points[i],len=Math.hypot(x-a,z-b),
          f=frame(street,(a+x)/2,(b+z)/2,Math.atan2(b-z,x-a));
        f.box(m.asphalt,0,y-.041,0,len+.014,.09,width);
        for(const side of [-1,1]){
          f.box(pavers,0,y+.021,side*(width/2+2.92),len,.188,5.85);
          f.box(m.soffit,0,y+.085,side*(width/2+.075),len,.214,.155);
        }
        for(let u=-len/2+2.66;u<len/2-1.8;u+=5.42)for(const side of [-1,1]){
          f.box(m.soffit,u,y+.018,side*3.24,2.06,.019,.107);
        }
      }
    }
    pavingRoad([[-92.37,42.08],[-41.56,40.76],[19.74,39.04],[66.35,36.14]],24.60,-.116);
    pavingRoad([[-68.01,-54.2],[-63.97,-14.51],[-61.44,11.46],[-60.95,32.89]],17.37,-.08);
    pavingRoad([[54.3,-37.40],[53.25,-5.14],[53.05,18.39],[50.01,28.66]],8.18,-.036);
    pavingRoad([[-60.28,-33.18],[-26.06,-32.81],[15.30,-34.21],[43.31,-34.17]],8.82,.378);
    solid(street,pavers,m.granite,[[-60.37,21.13],[-42.82,21.32],[-37.9,24.0],[47.75,23.12],[54.5,22.76],[53,30.54],[-61.66,27.75]],-.32,.082);
    const railWest=[[-90,41.42],[-58.54,41.01],[-20.04,39.83],[23.24,38.68],[66.22,36.40]];
    for(const side of [-1,1.5])for(const offset of [-.54,.54]){
      const line=railWest.map(([x,z])=>[x,z+side*.72+offset]);
      trace(street,m.satin,line,-.059,.069,.018);
    }
    handrail(street,[[-43.94,42.72],[-27.2,42.54],[-8.22,41.8],[6.9,41.35],[30.77,40.77]],-.102,{height:.83,posts:2.64});
    for(const x of [-50.9,-23.76,13.69,32.81,49.06]){
      const z=35.72-(x+32)*.025;
      circle(street,streetRail,x,2.89,z,.047,5.84);
      beam(street,m.paleMetal,v(x,5.74,z),v(x+.18,6.02,z+1.04),.049,.051,columnGeo);
      box(street,m.graphite,x+.19,6.02,z+1.06,.238,.079,.297);
      box(lamps,m.warmStrip,x+.19,5.96,z+1.06,.22,.03,.24);
    }
    const tram=group("lippo_queensway_tram",street);
    const f=frame(tram,-21.04,40.61,.027),w=8.28,d=2.29;
    const tramBody=mat("#a39d81",.60),tramGreen=mat("#2f5a46",.54),tramWindows=mat("#41636a",.24,{metalness:.20});
    const shell=[[-w/2+.47,-d/2],[w/2-.47,-d/2],[w/2,-d/2+.39],[w/2,d/2-.39],[w/2-.47,d/2],
      [-w/2+.47,d/2],[-w/2,d/2-.39],[-w/2,-d/2+.39]].map(([x,z])=>{const p=f.at(x,0,z);return [p.x,p.z];});
    solid(tram,tramBody,m.graphite,shell,.35,.81);
    solid(tram,tramBody,tramGreen,shell,2.33,3.21);
    solid(tram,m.paleMetal,tramBody,shell,4.43,4.70);
    glassWall(tram,[...shell,shell[0]],3.21,4.43,tramWindows,{spacing:.89,rows:1});
    glassWall(tram,[...shell,shell[0]],.81,2.33,tramWindows,{spacing:1.03,rows:1});
    for(const side of [-1,1]){
      f.box(tramGreen,0,2.391,side*(d*.5+.025),w-.73,.151,.054);
      f.box(tramBody,0,1.149,side*(d*.5+.013),w-.81,.58,.038);
      for(const a of [-2.74,2.74]){
        const p=f.at(a,.382,side*.82);
        inst(tram,columnGeo,m.graphite,p,v(.265,.155,.265),new T.Quaternion().setFromEuler(new T.Euler(Math.PI/2,0,0)));
        f.box(tramBody,a,.78,side*.94,1.28,.28,.171);
      }
    }
    for(const side of [-1,1]){
      const x=f.at(side*w*.5,0,0),g=frame(tram,x.x,x.z,f.a+side*Math.PI/2);
      g.box(tramGreen,0,2.82,.035,1.53,.34,.10);
      sign(g,0,2.833,.089,1.48,.239,[side<0?"堅尼地城":"跑馬地"],{ink:"#f5d690",bg:"#394a41"});
      for(const a of [-.66,.66])g.box(m.opal,a,1.24,.053,.106,.120,.075);
    }
    beam(tram,m.graphite,f.at(.71,4.73,0),f.at(-1.81,5.55,0),.041,.039,columnGeo);
    beam(street,m.rail,v(-88.42,5.55,40.14),v(62.41,5.54,38.23),.010,.010,columnGeo);
    for(const [x,z,angle,name] of [[-32.96,27.25,.02,"金鐘道 QUEENSWAY"],[-47.49,-8.65,Math.PI*.5,"紅棉路 COTTON TREE DRIVE"],
      [47.24,13.92,Math.PI,"添馬街 TAMAR STREET"],[7.96,-27.31,Math.PI,"德立街 DRAKE STREET"]]){
      circle(street,m.rail,x,1.29,z,.036,2.56);
      const fs=frame(street,x,z,angle);
      fs.box(m.paleMetal,0,2.43,0,2.72,.238,.052);
      sign(fs,0,2.424,.031,2.69,.219,[name],{bg:"#d4c8ad",ink:"#3d453a"});
    }
    function sidewalkTree(x,z,height,seed){
      const t=assetRng()*tau;
      solid(street,m.earth,m.brownStone,ring(x,z,1.12,8),.064,.244);
      const topT=v(x+.24*Math.cos(t),height*.58,z+.20*Math.sin(t));
      beam(fittings,m.bark,v(x,.19,z),topT,height*.034,height*.030,columnGeo);
      for(let i=0;i<9;i++){
        const a=i*2.39996+t,rad=.55+1.1*assetRng(),p=v(x+Math.cos(a)*rad,height*(.62+assetRng()*.34),z+Math.sin(a)*rad);
        beam(fittings,m.bark,topT,p,.048,.042,columnGeo);
        shrub(fittings,p.x,p.y,p.z,height*(.18+assetRng()*.09),height*.14,seed+i*961);
      }
      hk.contact(street,x,.04,z,height*.72,height*.72,.28);
    }
    for(const [i,[x,z,h]] of [[-47.82,25.38,5.8],[-39.33,25.49,4.5],[44.69,25.09,5.6],[-41.68,-25.62,5.5],
      [-24.93,-28.03,5.1],[-10.15,-29.05,4.8],[21.48,-29.59,4.8],[42.97,-27.0,6.1]].entries())sidewalkTree(x,z,h,5913+i*421);

    // Rich warm golden Queensway podium, fountain & mega-column night illumination (ref5!)
    for(const [x,y,z,w,dist,col] of [
      [-12,3.4,19.5,240,22,"#ffcf88"],[0,4.2,17.5,320,26,"#ffd694"],[12,3.4,19.5,240,22,"#ffcf88"],
      [-26,18.0,19.5,420,34,"#ffd89c"],[26,18.0,19.5,420,34,"#ffd89c"],
      [0,10.5,14.5,380,28,"#ffe0a8"],[39.5,9.0,32.0,260,26,"#ffd490"],[-55.0,9.0,17.5,240,26,"#ffd490"]
    ]){
      point(lamps,x,y,z,w,dist,col);
    }
  }
  return {links,stairs,basins,lobbyY,daySign,nightSign};
};
