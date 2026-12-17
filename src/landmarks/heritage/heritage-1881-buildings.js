window.buildHeritage1881Buildings=({
  T,map,group,buildings,fittings,lights,v,levels,position,lerp,tau,m,random,frame,box,cyl,sphere,beam,face,
  wall,solid,rect,ellipse,trace,panel,rail,point,inst,columnGeo,mat
})=>{
  const HQ=group("heritage_1881_headquarters",buildings);
  const rear=group("heritage_1881_central_court",HQ),front=group("heritage_1881_south_verandah",HQ);
  const roof=group("heritage_1881_roofs",HQ);
  const stables=group("heritage_1881_stable",buildings);
  const roundHouse=group("heritage_1881_time_ball_tower",buildings);
  const fire=group("heritage_1881_fire_station",buildings);
  const barracks=group("heritage_1881_fire_barracks",buildings);
  const Y=levels.hotel;
  const counts={mainLowerArches:0,sideArcades:0,courtRooms:0,oculi:0};
  const detailSegments=map?9:22;
  const varnishedWall=mat("#aa806c",.89,{map:m.plaster.map});

  function localFace(f,material,a,b,c,d){
    const points=(d?[a,b,c,d]:[a,b,c]).map(([u,y,z])=>f.at(u,y,z));
    const uvs=(d?[a,b,c,d]:[a,b,c]).map(([u,y,z])=>[u*.79,(y-z)*.91]);
    face(f.parent,material,points,uvs);
    if(!material.transparent)face(f.parent,material,points.toReversed(),uvs.toReversed());
  }
  function arch(f,u,spring,d,w,r,lift,thick,masonry,edge){
    const a=w/2;
    for(let i=0;i<detailSegments;i++){
      const t=Math.PI*i/detailSegments,n=Math.PI*(i+1)/detailSegments;
      const x0=u+a*Math.cos(t),x1=u+a*Math.cos(n),y0=spring+r*Math.sin(t),y1=spring+r*Math.sin(n);
      const a0=u+(a+thick)*Math.cos(t),a1=u+(a+thick)*Math.cos(n);
      const b0=spring+(r+thick)*Math.sin(t),b1=spring+(r+thick)*Math.sin(n);
      localFace(f,masonry,[x0,y0,d],[x1,y1,d],[x1,y1,d-lift],[x0,y0,d-lift]);
      localFace(f,masonry,[x0,y0,d-lift],[x1,y1,d-lift],[x1,spring+r+thick,d-lift],[x0,spring+r+thick,d-lift]);
      localFace(f,edge,[x0,y0,d+.029],[x1,y1,d+.029],[a1,b1,d+.029],[a0,b0,d+.029]);
    }
    f.box(edge,u,spring+r+thick*.70,d+.078,thick*1.10,thick*.91,.101);
  }
  function column(f,u,bottom,top,d,r,square=false){
    const q=f.at(u,(bottom+top)/2,d);
    if(square)f.box(m.plaster,u,q.y,d,r*1.55,top-bottom,r*1.53);
    else cyl(f.parent,m.white,q.x,q.y,q.z,r*.72,top-bottom);
    for(const [y,w,h] of [[bottom+.058,r*2.50,.116],[bottom+.17,r*2.04,.109],
      [top-.175,r*1.73,.14],[top-.08,r*2.28,.12],[top-.025,r*2.53,.05]]){
      f.box(m.bright,u,y,d,w,h,w*.99);
    }
  }
  function joinery(f,u,y,d,w,h,door=false,arched=false,finish=m.wood){
    const a=w/2;
    const base=door?0:.22;
    f.box(m.darkGlass,u,y+(h-base)/2,d,w,h-base,.031);
    if(arched){
      for(let j=0;j<detailSegments;j++){
        const t=Math.PI*j/detailSegments,q=Math.PI*(j+1)/detailSegments;
        localFace(f,m.darkGlass,[u,y+h-base,d+.009],[u+a*Math.cos(t),y+h-base+a*.65*Math.sin(t),d+.009],
          [u+a*Math.cos(q),y+h-base+a*.65*Math.sin(q),d+.009]);
      }
      arch(f,u,y+h-base,d+.022,w,a*.65,.088,.089,finish,finish);
    }else f.box(finish,u,y+h-base+.024,d+.026,w+.113,.068,.066);
    for(const q of [-1,1])f.box(finish,u+q*(a-.015),y+(h-base)/2,d+.042,.065,h-base,.083);
    f.box(finish,u,y+.03,d+.019,w+.105,.083,.116);
    f.box(finish,u,y+(h-base)*.65,d+.039,w,.063,.041);
    f.box(finish,u,y+(h-base)/2,d+.042,.045,h-base,.050);
    if(!map){
      for(const q of [-1,1])f.box(finish,u+q*w*.246,y+(h-base)*.49,d+.043,.029,(h-base)*.93,.050);
      for(const a of [.34,.52,.81])f.box(finish,u,y+(h-base)*a,d+.044,w,.035,.040);
      if(door){
        f.box(m.woodDark,u,y+.41,d+.028,w-.12,.726,.067);
        for(const sign of [-1,1])f.box(m.brass,u+sign*.074,y+1.05,d+.104,.028,.15,.032);
      }
    }
  }
  function bandedPier(f,u,bottom,top,d,w,depth,ornate=false){
    f.box(m.plaster,u,(top+bottom)/2,d,w,top-bottom,depth);
    f.box(m.bright,u,bottom+.10,d,w+.168,.19,depth+.133);
    const gap=.28;
    for(let y=bottom+.39;y<top-.15;y+=gap){
      f.box(m.white,u,y,d,w+.014,.022,depth+.051);
    }
    if(ornate){
      for(const [q,b,th] of [[.04,.20,.10],[.17,.17,.15],[.32,.102,.11]]){
        f.box(m.bright,u,top-q,d,w+b,th,depth+b);
      }
    }
  }
  function wallOpening(f,u,y,d,w,h,{material=m.plaster,panelWidth=w+1.1,height=3.4,round=false}={}){
    const side=(panelWidth-w)/2;
    const bottom=y+.43;
    for(const q of [-1,1])f.box(material,u+q*(w+side)/2,y+height/2,d,side,height,.29);
    f.box(material,u,bottom-.23,d,w,.46,.29);
    const top=y+.43+h+(round?w*.325:.035);
    f.box(material,u,(y+height+top)/2,d,w,y+height-top,.29);
    joinery(f,u,bottom,d-.14,w,h,false,round);
    f.box(m.bright,u,bottom-.058,d+.12,w+.16,.095,.205);
  }
  function baluster(f,x1,x2,y,d,ornate=false){
    if(x2<=x1)return;
    const a=f.at(x1,y,d),b=f.at(x2,y,d);
    rail(f.parent,[[a.x,a.z],[b.x,b.z]],y,ornate?"iron":"stone");
    if(ornate&&!map){
      for(let x=x1+.18;x<x2-.11;x+=.43){
        f.box(m.white,x,y+.68,d+.031,.118,.27,.026);
        f.box(m.white,x,y+.31,d+.027,.101,.18,.025);
      }
    }
  }
  function fascia(f,min,max,y,d,depth,decorated=false){
    const center=(min+max)/2,w=max-min;
    for(const [a,b,c] of [[-.111,.20,0],[.081,.18,.070],[.202,.08,.094],[.247,.045,.052]]){
      f.box(a<0?m.plaster:m.white,center,y+a,d,w,b,depth+c);
    }
    if(decorated&&!map)for(let x=min+.12;x<max-.05;x+=.269){
      f.box(m.bright,x,y-.252,d+depth*.488,.115,.115,.109);
    }
  }
  function grille(f,u,bottom,d,w,h){
    f.box(m.shadow,u,bottom+h/2,d,w,h,.107);
    for(let x=u-w/2+.09;x<u+w/2-.02;x+=.144){
      f.box(m.white,x,bottom+h/2,d+.061,.033,h,.036);
    }
    for(const t of [.19,.50,.82])f.box(m.white,u,bottom+t*h,d+.065,w,.034,.034);
  }
  const main=frame(front,-.32,0),centerLength=29.6,edges=[-14.8,14.8];
  // The centre is an eight-bay ground arcade. The two verandah floors stand
  // in front of their own timber doors, leaving the gallery void open to view.
  const storeys=[Y+.09,Y+4.26,Y+8.19,Y+12.16];
  const arcadeZ=7.20;
  for(const [i,y] of storeys.entries()){
    main.box(i===3?m.tar:m.stone,0,y-.105,.45,centerLength,.231,14.73);
    fascia(main,...edges,y,7.26,.43,true);
  }
  main.box(m.plaster,0,Y+5.94,-8.8,centerLength,11.72,3.3);
  for(let i=0;i<8;i++){
    const w=centerLength/8,u=edges[0]+(i+.5)*w;
    for(let lv=0;lv<3;lv++){
      const y=storeys[lv],top=storeys[lv+1],back=4.07;
      const opening=lv===0?1.83:1.70;
      const side=(w-opening)/2;
      for(const q of [-1,1])main.box(lv===2?varnishedWall:m.plaster,u+q*(opening+side)/2,(y+top)/2,back,side,top-y,.41);
      main.box(lv===2?varnishedWall:m.plaster,u,top-.46,back,opening,.92,.41);
      joinery(main,u,y+.045,back+.234,opening,top-y-1.02,true,lv===0&&i%3===1);
      if(lv===0){
        const spring=y+2.31,r=1.18,a=w-1.03;
        arch(main,u,spring,arcadeZ,a,r,.46,.165,m.plaster,m.white);
        main.box(m.plaster,u,(spring+r+.167+top)/2,arcadeZ-.18,a,top-spring-r-.167,.40);
        if(i===0)bandedPier(main,edges[0]+.25,y,top-.10,arcadeZ-.175,.51,.58,true);
        bandedPier(main,edges[0]+(i+1)*w-.039,y,top-.10,arcadeZ-.175,.61,.60,true);
        if(i!==0&&i!==4&&i!==7)baluster(main,u-a/2+.13,u+a/2-.13,y+.034,arcadeZ-.11);
        if(!map){
          const p=main.at(u+w/2-.27,top-.70,arcadeZ+.061);
          const q=new T.Quaternion().setFromEuler(new T.Euler(Math.PI/2,0,0));
          inst(front,columnGeo,m.white,p,v(.242,.046,.242),q);
          inst(front,columnGeo,m.shadow,p.clone().add(v(0,0,.023)),v(.157,.022,.157),q);
        }
        counts.mainLowerArches++;
      }else{
        if(i===0)column(main,edges[0]+.172,y+.23,top-.25,arcadeZ-.17,.172);
        const divider=edges[0]+(i+1)*w;
        column(main,divider-.055,y+.22,top-.25,arcadeZ-.19,.206);
        if(i<7)column(main,divider+.239,y+.22,top-.25,arcadeZ-.19,.138);
        baluster(main,u-w/2+.26,u+w/2-.27,y+.155,arcadeZ-.164,true);
        if(!map&&lv===1)main.box(m.bright,u,y+.661,arcadeZ-.07,.183,.32,.10);
      }
      if(!map){
        const lamp=main.at(u,top-.93,back+.82);
        cyl(front,m.iron,lamp.x,lamp.y+.28,lamp.z,.034,.56);
        sphere(front,m.opal,lamp.x,lamp.y-.042,lamp.z,.113,.17);
        point(lights,lamp.x,y+2.75,lamp.z,14.0,6.2);
      }
    }
  }
  // Projecting terminal pavilions have three slender openings per façade.
  function pavilion(sign){
    const x=-.32+sign*19.22,f=frame(front,x,0),w=8.15,z=9.10;
    for(const y of storeys){
      f.box(m.stone,0,y-.108,1.40,w+.08,.23,15.54);
      fascia(f,-w/2-.10,w/2+.10,y,z,.41,true);
    }
    f.box(m.plaster,0,Y+6.04,-5.92,w,12.10,.72);
    for(let l=0;l<3;l++){
      const y=storeys[l],top=storeys[l+1],bw=1.44,jump=1.65;
      bandedPier(f,-3.41,y,top-.038,z-.29,1.26,1.08,true);
      bandedPier(f,3.41,y,top-.038,z-.29,1.26,1.08,true);
      for(const a of [-1,0,1]){
        const u=a*jump;
        if(l<2){
          const spring=y+2.31,r=.81;
          arcTop(f,u,y,top,z,bw,spring,r);
          grille(f,u,y+.44,z-.07,bw-.055,.31);
        }else{
          f.box(m.plaster,u,top-.379,z-.134,bw,.42,.305);
          baluster(f,u-bw/2,u+bw/2,y+.56,z-.173,true);
        }
        if(a<1)column(f,u+jump*.52,y+.15,top-.29,z-.092,.126,l===2);
        joinery(f,u,y+.55,5.76,bw*.84,2.63,true);
      }
      for(const s of [-1,1]){
        const a=s*Math.PI/2;
        const side=frame(front,x+s*4.06,1.10,a);
        const span=14.95;
        fascia(side,-span/2,span/2,y,0,.32,l!==0);
        for(const u of [-5.41,-1.76,2.09,5.54]){
          const b=y+.52;
          if(l<2){
            bandedPier(side,u-1.35,y,top-.066,-.027,.39,.36);
            arcTop(side,u,y,top,0,1.66,b+1.58,.87);
            joinery(side,u,b,-1.31,1.42,2.53,true);
            counts.sideArcades++;
          }else{
            column(side,u-1.1,y+.19,top-.32,-.02,.175,true);
            side.box(m.plaster,u,top-.273,-.03,2.02,.588,.240);
            baluster(side,u-1.08,u+1.08,y+.46,-.047,true);
            joinery(side,u,b,-1.35,1.45,2.72,true);
          }
        }
      }
    }
    const trim=rect(x-w/2-.03,-6.18,x+w/2+.03,9.80);
    solid(roof,m.tar,m.white,trim,Y+12.12,Y+12.42);
    for(const [z0,z1] of [[-6.28,9.85]]){
      trace(roof,m.white,[[x-w/2,z0],[x+w/2,z0],[x+w/2,z1],[x-w/2,z1],[x-w/2,z0]],Y+12.55,.156,.27);
    }
    for(const z0 of [-6.05,9.65])for(const u of [-3.87,-2.17,0,2.17,3.87]){
      f.box(m.bright,u,Y+12.68,z0,.205,.28,.204);
      sphere(roof,m.white,x+u,Y+12.88,z0,.106,.14);
    }
  }
  function arcTop(f,u,y,top,d,w,spring,r){
    arch(f,u,spring,d,w,r,.28,.099,m.plaster,m.white);
    const head=spring+r+.098;
    f.box(m.plaster,u,(head+top)/2,d-.12,w,top-head,.282);
    f.box(m.plaster,u,y+.30,d-.12,w,.55,.30);
  }
  pavilion(-1);pavilion(1);
  solid(roof,m.tar,m.white,rect(-15.12,-11.8,14.49,7.46),Y+12.02,Y+12.24);
  trace(roof,m.white,[[-15.12,-11.8],[14.49,-11.8],[14.49,7.46],[-15.12,7.46],[-15.12,-11.8]],Y+12.27,.19,.20);
  for(const [x,z,w,d] of [[-11.97,4.5,.82,.74],[-3.1,-.9,.91,.87],[7.6,-3.15,.92,.82],[14.1,-3.02,1.14,1.04],
    [-18.95,-3.83,1.27,.97],[18.75,3.97,1.13,.93],[-8.6,-7.81,.96,.86]]){
    box(roof,m.plaster,x,Y+12.63,z,w,.92,d);
    box(roof,m.white,x,Y+13.093,z,w+.23,.15,d+.23);
    for(const sign of [-1,1])box(roof,m.charcoalTile,x+sign*w*.25,Y+13.207,z,w*.21,.092,d*.51);
  }

  function hipped(p,x,z,w,d,eave,rise,material=m.tile,angle=0,hip=true){
    const f=frame(p,x,z,angle),a=w*.5,b=d*.5,over=.28;
    const ends=hip?Math.max(0,w/2-d*.32):a+over;
    const sec=m.ridge;
    const W=a+over,D=b+over,Y=eave+rise;
    const p0=f.at(-W,eave,-D),p1=f.at(W,eave,-D),p2=f.at(W,eave,D),p3=f.at(-W,eave,D);
    const q=f.at(-ends,Y,0),r=f.at(ends,Y,0);
    for(const [polygon,uv] of [
      [[p0,q,r,p1],[[0,0],[(W-ends)*1.19,1.15],[ (W+ends)*1.19,1.15],[w*1.19,0]]],
      [[p3,p2,r,q],[[0,0],[w*1.19,0],[(W+ends)*1.19,1.15],[(W-ends)*1.19,1.15]]],
      [[p0,p3,q],[[0,0],[d*1.19,0],[d*.595,1.15]]],
      [[p1,r,p2],[[0,0],[d*.595,1.15],[d*1.19,0]]]
    ]){
      const cross=polygon[1].clone().sub(polygon[0]).cross(polygon[2].clone().sub(polygon[0])).y;
      const isGable=!hip&&polygon.length===3;
      face(p,isGable?m.brick:material,cross<0?polygon.toReversed():polygon,cross<0?uv.toReversed():uv);
      if(isGable)face(p,m.brick,polygon.toReversed(),uv.toReversed());
    }
    beam(p,sec,q,r,.101,.093,columnGeo);
    for(const [u,b] of [[p0,q],[p3,q],[p1,r],[p2,r]])beam(p,sec,u,b,.070,.076,columnGeo);
    for(const [u,b] of [[p0,p1],[p1,p2],[p2,p3],[p3,p0]])beam(p,m.woodDark,u,b,.132,.147);
    if(!map){
      for(const s of [-1,1]){
        for(let u=-a+.13;u<=a-.04;u+=.41){
          f.box(m.woodDark,u,eave-.103,s*D,.081,.176,.14);
        }
      }
    }
    return f;
  }
  function wing(x,z,w,d,angle,count){
    const f=frame(rear,x,z,angle);
    f.box(m.stone,0,Y+.06,0,w,.22,d);
    f.box(m.plaster,0,Y+3.5,0,w,7.03,d-.86);
    for(const s of [-1,1]){
      const facade=frame(rear,x+s*Math.sin(angle)*d*.5,z+s*Math.cos(angle)*d*.5,angle+(s<0?Math.PI:0));
      for(const l of [0,1]){
        const y=Y+.18+l*3.45,part=w/count;
        for(let i=0;i<count;i++){
          const u=(i+.5)*part-w/2;
          wallOpening(facade,u,y,0,1.22,2.01,{panelWidth:part,height:3.41,round:l===0});
          if(l===0)counts.courtRooms++;
        }
        fascia(facade,-w*.5,w*.5,y,0,.13);
      }
    }
    const roofFrame=hipped(roof,x,z,w,d,Y+7.02,1.92,m.tile,angle);
    for(const u of [-.38*w,-.13*w,.19*w,.39*w]){
      roofFrame.box(m.plaster,u,Y+8.09,.49,.48,1.29,.43);
      roofFrame.box(m.white,u,Y+8.79,.49,.59,.16,.56);
    }
  }
  wing(-.58,-36.67,41.98,7.28,0,11);
  wing(-19.94,-17.51,31.22,7.19,Math.PI/2,9);
  wing(17.34,-18.32,30.34,7.31,-Math.PI/2,9);
  const eastBalcony=frame(rear,13.64,-16.44,-Math.PI/2);
  eastBalcony.box(m.woodDark,3.21,Y+3.78,.66,6.9,.31,1.86);
  eastBalcony.box(m.woodDark,3.21,Y+6.57,.52,7.12,.185,1.72);
  baluster(eastBalcony,-.21,6.64,Y+3.87,1.59,true);
  for(const x of [.02,2.10,4.17,6.43]){
    eastBalcony.box(m.iron,x,Y+5.16,1.47,.069,2.66,.061);
    beam(rear,m.iron,eastBalcony.at(x,Y+3.13,0),eastBalcony.at(x,Y+3.78,1.38),.063,.073);
  }
  for(const [x,z,w,d] of [[-9.98,-7.08,5.08,5.42],[9.65,-7.53,5.23,6.73]]){
    box(rear,m.plaster,x,Y+2.50,z,w,4.99,d);
    box(rear,m.tar,x,Y+5.01,z+.26,w+.11,.13,d+.21);
  }
  solid(rear,m.pavers,m.stone,[[-16.77,-33.12],[13.57,-33.12],[13.57,-12.88],[9.89,-12.88],[9.89,-7.84],
    [-9.70,-7.84],[-9.70,-12.88],[-16.77,-12.88]],Y-.11,Y+.07);
  if(!map){
    const innerFront=frame(rear,-.30,-10.50,Math.PI);
    for(let level=0;level<2;level++){
      const y=Y+.2+level*3.63;
      for(const u of [-10.26,-6.25,-2.06,2.09,6.23,10.35]){
        joinery(innerFront,u,y,.062,1.58,2.57,true);
        innerFront.box(m.plaster,u,y+2.72,.057,1.92,.131,.154);
      }
      fascia(innerFront,-14.6,14.6,y,0,.977);
    }
    const pavilionCanopy=frame(rear,10.64,-10.07,-.015);
    pavilionCanopy.box(m.steel,0,Y+4.13,0,7.37,.15,4.25);
    pavilionCanopy.box(m.glass,0,Y+4.29,0,7.27,.13,4.17);
    for(let i=0;i<=8;i++)pavilionCanopy.box(m.steel,-3.63+i*.907,Y+4.337,0,.043,.053,4.24);
    for(const x of [-3.51,3.51])pavilionCanopy.box(m.steel,x,Y+2.15,2.02,.082,4.22,.082);
  }
  if(!map){
    for(const z of [-31.8,-28.5,-25.2,-21.9,-18.6]){
      for(const x of [-14.85,12.30])box(rear,m.earth,x,Y+.20,z,1.27,.29,1.48);
    }
    for(const x of [-8.9,-4.65,1.2,6.7]){
      box(rear,m.stone,x,Y+.41,-30.91,1.88,.62,.49);
      box(rear,m.woodDark,x,Y+.746,-30.9,1.94,.081,.52);
    }
  }

  {
    const [x,z]=position.stable,W=13.5,D=5.62,F=frame(stables,x,z),y=Y+.07;
    F.box(m.plaster,0,y+2.63,-1.08,W,5.25,3.66);
    for(const s of [-1,1]){
      F.box(m.white,s*(W*.5-.35),y+2.65,.65,.7,5.3,4.01);
    }
    for(let i=0;i<5;i++){
      const u=(i-2)*2.54;
      joinery(F,u,y+.04,1.04,1.93,2.28,true,false,m.woodDark);
      joinery(F,u,y+2.82,.76,1.37,2.13,true);
      if(i<4)column(F,u+1.27,y+2.69,y+5.23,2.49,.083,true);
      F.box(m.wood,u,y+.90,1.116,1.80,1.61,.071);
      if(!map)for(const s of [-1,1])beam(stables,m.woodDark,F.at(u-.86,y+.10+(s+1)*.78,1.18),
        F.at(u+.86,y+.10+(1-s)*.78,1.18),.088,.041);
    }
    F.box(m.white,0,y+2.61,1.65,W,.227,2.28);
    baluster(F,-6.14,6.14,y+2.70,2.51,true);
    hipped(stables,x,z,W+.12,D+.2,y+5.36,1.47,m.charcoalTile);
    if(!map)panel(F,0,y+2.49,1.21,3.12,.33,["馬廄   STABLE BLOCK"],{ink:"#e4d9bd",background:"#3d3024"});
  }

  {
    const [x,z]=position.tower,y=levels.tower,R=3.13,height=5.24;
    const frontZ=z-R+.10,f=frame(roundHouse,x,frontZ,Math.PI);
    const aperture=.291;
    const outer=ellipse(x,z,R,R,-Math.PI/2+aperture,Math.PI*1.5-aperture,map?24:80);
    const inner=ellipse(x,z,R-.316,R-.316,-Math.PI/2+aperture,Math.PI*1.5-aperture,map?24:80);
    wall(roundHouse,m.plaster,outer,y+.30,y+height);
    wall(roundHouse,m.plaster,inner,y+.30,y+height);
    wall(roundHouse,m.plaster,[inner[0],outer[0]],y+.30,y+height);
    wall(roundHouse,m.plaster,[inner.at(-1),outer.at(-1)],y+.30,y+height);
    const fullWall=ellipse(x,z,R,R,-Math.PI/2-aperture,-Math.PI/2+aperture,8);
    wall(roundHouse,m.plaster,fullWall,y+2.87,y+height);
    const base=y+.48;
    arch(f,0,base+1.76,.015,1.68,.68,.22,.111,m.plaster,m.white);
    arch(f,0,base+1.76,.025,1.51,.592,.065,.067,m.woodDark,m.wood);
    for(const s of [-1,1]){
      f.box(m.plaster,s*1.036,base+1.27,.078,.45,2.54,.327);
      f.box(m.white,s*1.038,base+.15,.112,.58,.26,.365);
      f.box(m.white,s*1.038,base+2.63,.169,.5,.22,.383);
      f.box(m.woodDark,s*.80,base+.897,.07,.088,1.82,.094);
    }
    fascia(f,-1.44,1.44,base+2.70,.087,.39);
    f.box(m.granite,0,y+.216,-.88,1.865,.432,2.59);
    for(let i=0;i<4;i++){
      const high=y+.102+i*.105,z=1.15-i*.253;
      f.box(m.granite,0,(y+high)/2,z,1.87,high-y,.271);
      f.box(m.stone,0,high+.005,z+.115,1.89,.018,.036);
    }
    for(const side of [-1,1]){
      beam(roundHouse,m.granite,f.at(side*1.04,y+.074,1.30),f.at(side*1.04,y+.497,.223),.19,.205);
    }
    const cornice=[
      [0,y+height-.55],[R,y+height-.55],[R+.017,y+height-.46],[R+.130,y+height-.40],
      [R+.175,y+height-.25],[R+.304,y+height-.14],[R+.355,y+height-.005],[R+.358,y+height+.062],[0,y+height+.062]
    ];
    for(let i=1;i<cornice.length;i++){
      const [r0,h0]=cornice[i-1],[r1,h1]=cornice[i];
      const n=map?24:80;
      for(let j=0;j<n;j++){
        const a=tau*j/n,b=tau*(j+1)/n;
        face(roundHouse,i<4?m.plaster:m.white,[v(x+r0*Math.cos(a),h0,z+r0*Math.sin(a)),v(x+r1*Math.cos(a),h1,z+r1*Math.sin(a)),
          v(x+r1*Math.cos(b),h1,z+r1*Math.sin(b)),v(x+r0*Math.cos(b),h0,z+r0*Math.sin(b))]);
      }
    }
    for(let j=0;j<(map?16:40);j++){
      const a=tau*j/(map?16:40);
      box(roundHouse,m.bright,x+(R+.065)*Math.cos(a),y+height-.407,z+(R+.065)*Math.sin(a),.142,.35,.101,Math.PI/2-a);
    }
    cyl(roundHouse,m.silver,x,y+height+1.31,z,.041,2.60);
    const ball=y+height+.57,rad=.519;
    sphere(roundHouse,m.silver,x,ball,z,rad);
    if(!map){
      for(let i=1;i<6;i++){
        const a=i*Math.PI/6;
        trace(roundHouse,m.steel,ellipse(x,z,rad*Math.sin(a),rad*Math.sin(a),0,tau,40),ball+rad*Math.cos(a),.008,.006);
      }
      const a=Math.PI*1.192;
      const ladder=frame(roundHouse,x+Math.sin(a)*R,z+Math.cos(a)*R,a);
      for(const s of [-1,1]){
        ladder.box(m.white,s*.149,y+2.88,.102,.032,4.34,.038);
        const bends=[[y+5.03,.107],[y+5.24,.28],[y+5.48,.387],[y+5.61,.298],[y+5.60,.073]];
        for(let j=1;j<bends.length;j++){
          const [h0,p0]=bends[j-1],[h1,p1]=bends[j];
          beam(roundHouse,m.white,ladder.at(s*.149,h0,p0),ladder.at(s*.149,h1,p1),.039,.036,columnGeo);
        }
      }
      for(let i=0;i<19;i++)ladder.box(m.white,0,y+.74+i*.239,i<18?.103:.255,.297,.028,.037);
    }
    for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
      const o=frame(roundHouse,x+Math.sin(a)*(R-.028),z+Math.cos(a)*(R-.028),a);
      const h=y+3.65;
      for(let i=0;i<detailSegments*2;i++){
        const t=tau*i/(2*detailSegments),b=tau*(i+1)/(2*detailSegments),ra=.275,rb=.384;
        localFace(o,m.white,[ra*Math.cos(t),h+ra*Math.sin(t),.072],[rb*Math.cos(t),h+rb*Math.sin(t),.078],
          [rb*Math.cos(b),h+rb*Math.sin(b),.078],[ra*Math.cos(b),h+ra*Math.sin(b),.072]);
        localFace(o,m.darkGlass,[0,h,.038],[ra*Math.cos(t),h+ra*Math.sin(t),.038],[ra*Math.cos(b),h+ra*Math.sin(b),.038]);
      }
      o.box(m.woodDark,0,h,.074,.54,.036,.044);
      o.box(m.woodDark,0,h,.074,.035,.53,.043);
      for(const k of [-1,1]){
        o.box(m.bright,0,h+k*.397,.091,.129,.093,.092);
        o.box(m.bright,k*.397,h,.084,.093,.127,.091);
      }
      if(a!==Math.PI){
        joinery(o,0,y+1.28,.055,.73,1.17,false,true);
        arch(o,0,y+2.233,.085,.804,.296,.046,.104,m.white,m.white);
        o.box(m.white,0,y+1.241,.07,.94,.112,.152);
      }
      counts.oculi++;
    }
    if(!map){
      const display=frame(roundHouse,x,z+.88,Math.PI);
      display.box(m.shadow,0,y+1.96,-.46,1.37,2.49,.103);
      display.box(m.woodDark,0,y+.78,0,1.06,.37,.76);
      for(const s of [-1,1])display.box(m.iron,s*.29,y+1.79,0,.072,1.94,.072);
      for(const t of [1.24,1.86,2.65])display.box(m.iron,0,y+t,0,.65,.069,.277);
      for(let i=0;i<12;i++){
        const a=i*tau/12,b=(i+1)*tau/12,r=.396;
        const p=display.at(r*Math.cos(a),y+1.56+r*Math.sin(a),.178);
        beam(roundHouse,m.iron,p,display.at(r*Math.cos(b),y+1.56+r*Math.sin(b),.178),.025,.031);
        beam(roundHouse,m.iron,p,display.at(0,y+1.56,.178),.021,.022);
      }
      point(lights,x,y+2.10,z-.71,22,6.3);
    }
  }

  function fireBuilding(p,x,z,w,d,y,barrack){
    const f=frame(p,x,z),y0=y+.07,y1=y+3.22,y2=y+6.23;
    const pier=barrack?m.stone:m.brick;
    f.box(m.granite,0,y+.139,0,w+.55,.29,d+.42);
    f.box(m.brick,0,(y0+y2)/2,-.15,w-.016,y2-y0,d-.58);
    const front=d/2,back=-d/2;
    for(const sign of [-1,1]){
      const z0=sign>0?front:back;
      const facade=frame(p,x,z+z0,sign>0?0:Math.PI);
      for(const [N,base,top] of [[4,y0,y1],[barrack?5:4,y1,y2]]){
        const n=N,unit=w/n,sill=base+(base===y1?.66:.03);
        for(let i=0;i<n;i++){
          const u=(i+.5)*unit-w/2;
          const clear=unit*(base===y1?.58:.72);
          const h=top-sill-(base===y1?.55:.54);
          wallOpening(facade,u,base-.40,0,clear,h+(sill-base),{material:m.brick,panelWidth:unit,height:top-base+.36,round:false});
          if(base===y0){
            facade.box(m.darkGlass,u,base+1.31,.174,clear,2.48,.039);
            facade.box(m.woodDark,u,base+2.56,.195,clear+.165,.144,.097);
            for(const off of [-1,0,1])facade.box(m.wood,u+off*(clear-.034)/2,base+1.31,.204,.076,2.52,.073);
            if(!map){
              for(let j=-3;j<=3;j++)facade.box(m.wood,u+j*clear*.123,base+1.35,.237,.034,2.32,.063);
              for(let h of [.24,.77,2.05,2.45])facade.box(m.woodDark,u,base+h,.248,clear,.069,.079);
              for(let x of [-.13,.13])facade.box(m.brass,u+x,base+1.24,.314,.039,.447,.077);
              facade.box(m.opal,u,base+2.71,.279,.39,.113,.185);
              for(let t of [-1,1])facade.box(m.bright,u+t*(clear/2+.061),base+2.55,.23,.216,.24,.18);
            }
          }else{
            joinery(facade,u,sill,.182,clear,h,false);
            facade.box(m.white,u,sill-.045,.172,clear+.205,.13,.24);
            facade.box(m.white,u,top-.44,.165,clear+.157,.086,.18);
          }
        }
      }
      for(const y0 of [y1-.02,y2-.05])fascia(facade,-w*.52,w*.52,y0,.050,.42);
      bandedPier(facade,-w/2+.18,y0,y2,0,.34,.38);
      bandedPier(facade,w/2-.18,y0,y2,0,.34,.38);
      if(!map&&sign>0){
        panel(facade,0,y1-.08,.308,Math.min(5.6,w*.59),.36,[barrack?"舊九龍消防局宿舍":"舊九龍消防局  OLD KOWLOON FIRE STATION"],{ink:"#423326",background:"#cbb69c"});
      }
    }
    for(const s of [-1,1]){
      const facade=frame(p,x+s*w/2,z,s*Math.PI/2);
      for(let i=0;i<3;i++)for(const h of [y0+.62,y1+.65]){
        const u=(i-1)*(d/3);
        joinery(facade,u,h,.098,1.07,h<y1?1.66:1.61);
        facade.box(m.white,u,h-.06,.13,1.24,.147,.235);
        facade.box(m.white,u,h+1.68,.13,1.24,.095,.232);
      }
      for(const h of [y1-.02,y2-.05])fascia(facade,-d/2,d/2,h,.0,.34);
    }
    hipped(p,x,z,w,d,y2,2.29,m.tile,0,true);
    if(!barrack){
      const pediment=frame(p,x,z+d*.317,Math.PI/2);
      hipped(p,x,z+d*.25,d*.87,w*.65,y2-.007,2.12,m.tile,Math.PI/2,false);
      pediment.box(pier,d*.446,y2+.24,0,.22,.36,6.42);
      if(!map){
        f.box(m.woodDark,0,y2+.81,d*.711,.44,.59,.11);
        for(const off of [-.125,0,.125])f.box(m.wood,off,y2+.81,d*.77,.032,.54,.031);
      }
    }
    for(const s of [-1,1]){
      f.box(m.brick,s*w*.30,y2+1.08,-d*.15,.54,1.11,.61);
      f.box(m.white,s*w*.30,y2+1.67,-d*.15,.72,.12,.76);
    }
  }
  fireBuilding(fire,...position.fire,17.25,11.87,.06,false);
  fireBuilding(barracks,...position.barracks,17.91,9.24,.16,true);
  const corridor=group("heritage_1881_fire_station_link",buildings);
  const connector=frame(corridor,30.20,66.61);
  connector.box(m.steel,0,.23,0,17.42,.32,3.59);
  connector.box(m.glass,0,3.81,0,17.18,.112,3.42);
  for(let i=0;i<11;i++){
    const x=(i-5)*1.55;
    connector.box(m.steel,x,3.86,0,.063,.09,3.56);
    for(const a of [-1,1])connector.box(m.steel,x,1.95,a*1.69,.069,3.61,.038);
  }
  return counts;
};
