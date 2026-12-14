// 2024 measured footprint and pre-renovation URA/AMO photography.
// Local +Z is the main entrance. Local +X is the David Street tram side.
// detail: "map" is the light, distant model. "mapExterior" replaces it when the map comes
// close: the viewer's exterior, street level and the rooms seen through glass, without the
// upper-floor fittings, night lighting and studio-only roads. Anything else is the viewer.
window.buildWesternMarket=(detail="studio")=>{
  const T=window.THREE,map=detail==="map",atlas=detail==="mapExterior",root=new T.Group();
  // The map casts no shadows and carries no lamps of its own.
  const hk=window.makeHKFinishes(root,detail),unlit=map||atlas;
  const group=(name,parent=root)=>{const o=new T.Group();o.name=name;parent.add(o);return o;};
  const exterior=group("western_masonry"),roof=group("western_roof"),base=group("western_local_ground");
  const streets=group("western_street_context"),interior=group("western_interior"),lighting=group("western_lighting");
  const towers=group("western_corner_towers",exterior),south=group("western_main_elevation",exterior);
  const north=group("western_rear_elevation",exterior),sides=group("western_side_arcades",exterior);
  const bounds={side:13.15,body:11.76,end:24.30,wing:14.95};
  const floor={street:.18,cloth:4.16,hall:8.26,gallery:11.42,eave:12.93,ridge:18.33};
  const v=(x,y,z)=>new T.Vector3(x,y,z),up=v(0,1,0),tau=2*Math.PI;
  const cube=new T.BoxGeometry(1,1,1),cylinder=new T.CylinderGeometry(1,1,1,map?10:24);
  const globe=new T.SphereGeometry(1,map?9:16,map?6:12),q=new T.Object3D();
  const instances=new Map(),surfaces=new Map(),signs=new Map();
  const seg=map?10:24;
  function random(seed){
    return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  }
  function tile(w,h,draw){
    const c=document.createElement("canvas");c.width=w;c.height=h;
    draw(c.getContext("2d"),w,h);
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=map?2:8;return t;
  }
  const mat=(color,roughness=.8,options={})=>new T.MeshStandardMaterial({color,roughness,...options});
  function brickMap(bump){
    return tile(512,320,(g,w,h)=>{
      const r=random(4421),rows=10,cols=4,dw=w/cols,dh=h/rows;
      const colors=["#663b39","#744342","#754744","#7a4642","#694043","#7e4844","#683e3d","#744746"];
      g.fillStyle=bump?"#3c3c3c":"#817168";g.fillRect(0,0,w,h);
      for(let row=0;row<rows;row++)for(let column=-1;column<cols;column++){
        const stretcher=(row%4!==3);
        const x=(column+(row%2)*.5)*dw,y=row*dh;
        g.fillStyle=bump?"#b8b8b8":colors[Math.floor(r()*colors.length)];
        if(bump)r();
        g.fillRect(x+2,y+2,dw-4,dh-4);
        if(!stretcher){
          g.fillStyle=bump?"#454545":"#7b6960";g.fillRect(x+dw/2-1,y+2,2,dh-4);
        }
        g.fillStyle=bump?"#d6d6d6":"#b684742c";g.fillRect(x+3,y+2,dw-6,2);
        g.fillStyle=bump?"#7f7f7f":"#381d185d";g.fillRect(x+4,y+dh-4,dw-8,1.8);
      }
      for(let i=0;i<9000;i++){
        g.fillStyle=i%2?"#e7d9c222":"#37252427";g.fillRect(r()*w,r()*h,.5+r()*2,r()*1.8+.3);
      }
    });
  }
  function grain(base,colors,seed,stretch=1){
    return tile(256,256,(g,w,h)=>{
      const r=random(seed);g.fillStyle=base;g.fillRect(0,0,w,h);
      for(let i=0;i<9000;i++){
        const x=r()*w,y=r()*h,d=.3+r()**2*2.6;g.fillStyle=colors[i%colors.length];g.fillRect(x,y,d*stretch,d);
      }
    });
  }
  const brick=brickMap(false),brickBump=brickMap(true);
  const rank=(map,bumpMap=map,bumpScale=.035)=>({map,bumpMap,bumpScale});
  const granite=grain("#beb5a9",["#433f3875","#8b817a83","#e6dcd499","#74736f6c"],117);
  const cream=grain("#dfd0b8",["#78634a53","#a5957b63","#f0e5cf9b","#b9b09c6c"],881);
  const wood=tile(512,512,(g,w,h)=>{
    const r=random(232),planks=["#967459","#856149","#8e6b51","#967052","#9b7758","#87684e"];
    for(let row=0;row<12;row++){
      const y=row*h/12,step=h/12;
      g.fillStyle=planks[Math.floor(r()*planks.length)];g.fillRect(0,y,w,step);
      for(let j=0;j<400;j++){
        g.fillStyle=j%2?"#503a2f36":"#d8ab7a29";g.fillRect(r()*w,y+r()*step,9+r()*94,.43+r()*.5);
      }
      g.fillStyle="#48342785";g.fillRect(0,y,w,.85);
      g.fillStyle="#d1a4814a";g.fillRect(0,y+1,w,.60);
      const join=r()*w;
      g.fillStyle="#4e382a85";g.fillRect(join,y,1.1,step);
      if(row%3===0){
        g.strokeStyle="#62453255";
        for(let j=0;j<3;j++){g.beginPath();g.ellipse(join*.78,y+step/2,9+j*6,1.1+j*1.5,0,0,tau);g.stroke();}
      }
    }
  });
  const road=grain("#73746e",["#48484065","#20232724","#aaa99b54","#59544968"],432);
  const tiles=tile(384,384,(g,w,h)=>{
    const r=random(1989);g.fillStyle="#454440";g.fillRect(0,0,w,h);
    for(let row=0;row<12;row++)for(let c=-1;c<8;c++){
      const x=(c+(row%2)*.05)*48,y=row*32;
      const tone=45+Math.floor(r()*21);
      const a=g.createLinearGradient(x,y,x+48,y);
      a.addColorStop(0,`rgb(${tone*.68},${tone*.69},${tone*.67})`);
      a.addColorStop(.19,`rgb(${tone+13},${tone+13},${tone+9})`);
      a.addColorStop(.39,`rgb(${tone+10},${tone+10},${tone+7})`);
      a.addColorStop(.74,`rgb(${tone*.89},${tone*.88},${tone*.86})`);
      a.addColorStop(1,`rgb(${tone*.75},${tone*.76},${tone*.74})`);
      g.fillStyle=a;g.fillRect(x,y+1,48,30);g.fillStyle="#a5a19238";g.fillRect(x,y+2,43,1);
    }
    for(let i=0;i<5600;i++){
      g.fillStyle=i%2?"#b6afa244":"#2428205e";g.fillRect(r()*w,r()*h,.5+r()*2,1+r()*2.1);
    }
  });
  const m={
    brick:mat("#fff2ed",.93,rank(brick,brickBump,.046)), innerBrick:mat("#dec6b6",.95,rank(brick,brickBump,.037)),
    mortar:mat("#725954"), granite:mat("#e3dfd5",.9,rank(granite)), joint:mat("#79746b",.95),
    cream:mat("#f1e5cf",.85,rank(cream,cream,.018)), buff:mat("#d6cab5",.89,rank(cream,cream,.02)),
    terra:mat("#f1dfd0",.94,rank(brick,brickBump,.025)), frame:mat("#654143",.64),
    shadow:mat("#292322",.94), oak:mat("#b38258",.63,rank(wood,wood,.019)), wood:mat("#72534b",.59,rank(wood,wood,.019)),
    red:mat("#b34936",.72,{bumpMap:wood,bumpScale:.011}),
    slate:mat("#f4f2ee",.96,rank(tiles,tiles,.067)), ridge:mat("#52524c",.92,rank(road,road,.022)),
    grey:mat("#8a8a80",.84,rank(granite)), steel:mat("#474849",.55,{metalness:.33}),
    iron:mat("#292c29",.63,{metalness:.34}), zinc:mat("#9b9d96",.61,{metalness:.22}), brass:mat("#c29b57",.4,{metalness:.52}),
    glass:mat("#55707c",.25,{metalness:.37}),
    skylight:mat("#718996",.32,{metalness:.24,transparent:!map,opacity:.72,depthWrite:map,side:T.DoubleSide}),
    clear:mat("#7e9ba4",.23,{metalness:.10,transparent:!map,opacity:.29,depthWrite:map,side:T.DoubleSide}),
    glow:mat("#fff0c3",.38,{emissive:"#ffba64",emissiveIntensity:1.10}),
    fabric:mat("#d7c8aa",.94), asphalt:mat("#b3b0a5",.98,rank(road,road,.019)),
    sidewalk:mat("#d7d0c2",.94,rank(granite)), paint:mat("#d2a64e",.91), green:mat("#386044",.66)
  };
  const stoneTint=["#ede0c9","#d9c9ad","#e3d0b6","#e6d7c0","#cebea4"].map(c=>mat(c,.88,rank(cream)));
  m.panes=["#49545b","#59666a","#6d7980","#39474d","#738286","#4e5f65"].map(c=>mat(c,.36,{metalness:.24}));
  // Glazing carries the same names in all three details, so the map can borrow the
  // reflective version at middle distance. The brick, tile and stone keep their own textures.
  m.panes.forEach((pane,i)=>hk.glass(`western_windows_${i}`,pane,.16,floor.ridge,1.1));
  hk.glass("western_entrance_glazing",m.glass,.18,floor.ridge,1.1);
  hk.glass("western_skylight",m.skylight,.22,floor.ridge,2.13);
  hk.satin(m.zinc,.2);hk.satin(m.steel,.2);hk.satin(m.brass,.3);
  function instance(p,g,material,point,scale,rotate=0){
    const key=`${p.id}:${g.id}:${material.id}`;
    if(!instances.has(key))instances.set(key,{p,g,material,items:[]});
    q.position.copy(point);q.scale.copy(scale);
    if(typeof rotate==="number")q.rotation.set(0,rotate,0);else q.quaternion.copy(rotate);
    q.updateMatrix();instances.get(key).items.push(q.matrix.clone());
  }
  function box(p,m,x,y,z,w,h,d,rot=0){
    if(Math.min(w,h,d)>.001)instance(p,cube,m,v(x,y,z),v(w,h,d),rot);
  }
  function cyl(p,m,x,y,z,r,h){instance(p,cylinder,m,v(x,y,z),v(r,h,r));}
  function sphere(p,m,x,y,z,r,h=r){instance(p,globe,m,v(x,y,z),v(r,h,r));}
  function beam(p,m,a,b,w,d=w,g=cube){
    const delta=b.clone().sub(a),length=delta.length();
    if(length>.002)instance(p,g,m,a.clone().lerp(b,.5),v(w,length,d),new T.Quaternion().setFromUnitVectors(up,delta.divideScalar(length)));
  }
  function face(p,m,points,uvs=null){
    const key=`${p.id}:${m.id}`;
    if(!surfaces.has(key))surfaces.set(key,{p,m,xyz:[],uv:[]});
    const b=surfaces.get(key);
    for(const i of points.length===3?[0,1,2]:[0,1,2,0,2,3]){
      const p=points[i];b.xyz.push(p.x,p.y,p.z);b.uv.push(...(uvs?.[i]??[p.x*.53+p.z*.12,p.z*.32+p.y*.60]));
    }
  }
  function frame(p,x,z,a=0){
    const c=Math.cos(a),s=Math.sin(a),at=(u,y,d)=>v(x+c*u+s*d,y,z-s*u+c*d);
    return {p,a,at,box:(m,u,y,d,w,h,t)=>{const o=at(u,y,d);box(p,m,o.x,y,o.z,w,h,t,a);}};
  }
  function front(f,material,points,reverse=false,unit=null){
    const [su,sv]=unit??(material===m.brick||material===m.innerBrick?[1/1.12,1/.81]:[.73,.76]);
    const world=points.map(a=>f.at(...a)),uv=points.map(([u,y,d])=>[u*su,(y+d*.19)*sv]);
    face(f.p,material,reverse?world.toReversed():world,reverse?uv.toReversed():uv);
  }
  function panel(f,material,left,right,bottom,top,d,reverse=false){
    if(right-left<=.001||top-bottom<=.001)return;
    front(f,material,[[left,bottom,d],[right,bottom,d],[right,top,d],[left,top,d]],reverse);
  }
  function polygon(p,m,outline,y){
    const points=outline.map(([x,z])=>new T.Vector2(x,-z));
    for(const t of T.ShapeUtils.triangulateShape(points,[])){
      const a=t.map(i=>v(outline[i][0],y,outline[i][1]));
      if(a[1].clone().sub(a[0]).cross(a[2].clone().sub(a[0])).y<0)a.reverse();
      face(p,m,a,a.map(k=>[k.x*.61,k.z*.61]));
    }
  }
  function line(f,material,a,b,w,d=w,g=cube){beam(f.p,material,f.at(...a),f.at(...b),w,d,g);}
  function point(p,x,y,z,power,distance,color="#ffca8a"){
    if(unlit)return;
    const l=new T.PointLight(color,power,distance,2);l.position.set(x,y,z);p.add(l);
  }
  function label(f,u,y,d,w,h,words,{color="#eee1c9",bg=null,font="600 57px sans-serif"}={}){
    if(map)return;
    const key=JSON.stringify([words,color,bg,font,w,h]);
    if(!signs.has(key))signs.set(key,tile(512,Math.max(80,Math.ceil(512*h/w)),(g,W,H)=>{
      if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H);}
      g.textAlign="center";g.textBaseline="middle";g.fillStyle=color;g.font=font;
      g.fillText(words,W/2,H*.54,W*.95);
    }));
    const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:signs.get(key),transparent:!bg,depthWrite:!!bg,polygonOffset:true,polygonOffsetFactor:-1}));
    o.position.copy(f.at(u,y,d));o.rotation.y=f.a;f.p.add(o);
  }
  function curve(a,i,n=seg){
    const t=Math.PI*i/n;
    return [a.u-a.w*.5*Math.cos(t),a.spring+a.r*Math.sin(t)];
  }
  function wallRun(f,left,right,low,high,openings=[]){
    const depth=.55;
    [-depth,0].forEach((d,index)=>{
      const inside=index===0,material=inside?m.innerBrick:m.brick;
      let edge=left;
      for(const a of openings){
        const half=a.w*.5;
        panel(f,material,edge,a.u-half,low,high,d,inside);
        panel(f,material,a.u-half,a.u+half,low,a.y,d,inside);
        for(let i=0;i<seg;i++){
          const [x,y]=curve(a,i),[X,Y]=curve(a,i+1);
          front(f,material,[[x,y,d],[X,Y,d],[X,high,d],[x,high,d]],inside);
        }
        edge=a.u+half;
      }
      panel(f,material,edge,right,low,high,d,inside);
    });
    for(const a of openings){
      const rim=a.kind==="main"?m.granite:a.kind==="store"?m.terra:m.brick;
      for(let i=0;i<seg;i++){
        const [x,y]=curve(a,i),[X,Y]=curve(a,i+1);
        front(f,rim,[[X,Y,0],[X,Y,-depth],[x,y,-depth],[x,y,0]]);
      }
      const x=a.u-a.w/2,X=a.u+a.w/2;
      front(f,rim,[[x,a.y,0],[x,a.y,-depth],[x,a.spring,-depth],[x,a.spring,0]]);
      front(f,rim,[[X,a.y,-depth],[X,a.y,0],[X,a.spring,0],[X,a.spring,-depth]]);
    }
  }
  function trim(f,a,thickness,{d=.023,lift=.12,joints=13,keystone=false,palette=stoneTint,squareTop=0,straight=0}={}){
    for(let i=0;i<joints;i++){
      const cuts=map?2:4;
      const ra=(i+(map?0:.036))/joints,rb=(i+1-(map?0:.036))/joints;
      const wedge=palette[i%palette.length];
      for(let j=0;j<cuts;j++){
        const p=[ra+(rb-ra)*j/cuts,ra+(rb-ra)*(j+1)/cuts];
        const inner=p.map(t=>curve(a,t,1));
        const outer=p.map(t=>{
          const c=-Math.cos(t*Math.PI),s=Math.sin(t*Math.PI);
          if(squareTop){
            const limit=Math.min((a.w/2+thickness)/Math.max(.001,Math.abs(c)),(squareTop-a.spring)/Math.max(.001,s));
            return [a.u+c*limit,a.spring+s*limit];
          }
          return [a.u+(a.w/2+thickness)*c,a.spring+(a.r+thickness*.77)*s];
        });
        const [[x,y],[X,Y]]=inner,[[bx,by],[BX,BY]]=outer;
        front(f,wedge,[[x,y,d],[X,Y,d],[BX,BY,d],[bx,by,d]]);
        front(f,wedge,[[bx,by,d],[BX,BY,d],[BX,BY,d-lift],[bx,by,d-lift]]);
        front(f,i%3===0?m.buff:wedge,[[X,Y,d],[x,y,d],[x,y,d-lift],[X,Y,d-lift]]);
      }
    }
    if(keystone)f.box(m.cream,a.u,a.spring+a.r+thickness*.72,d+.07,thickness*1.37,thickness*1.34,.19);
    if(straight>0)for(const s of [-1,1]){
      const h=a.spring-a.y,n=Math.ceil(h/straight);
      for(let i=0;i<n;i++){
        const width=thickness;
        f.box(palette[i%palette.length],a.u+s*(a.w/2+width*.5),a.y+(i+.5)*h/n,d-lift*.39,width,h/n-.022,lift);
      }
    }
  }
  function fillArch(f,a,bottom,d,material){
    panel(f,material,a.u-a.w/2,a.u+a.w/2,bottom,a.spring,d);
    for(let i=0;i<seg;i++){
      const [x,y]=curve(a,i),[X,Y]=curve(a,i+1);
      front(f,material,[[a.u,a.spring,d],[X,Y,d],[x,y,d]]);
    }
  }
  function windowFrame(f,a,{d=-.39,glass=m.panes,finish=m.frame,bars=4,shade=false,louver=false,fan=false}={}){
    const p=.056,wide=a.kind==="gallery"?.092:.065,mid=a.y+(a.spring-a.y)*.57;
    const height=a.spring-a.y,step=a.w/bars;
    for(let i=0;i<bars;i++){
      const x=a.u+(i+.5-bars/2)*step;
      panel(f,shade?m.shadow:glass[(i+Math.floor(Math.abs(a.u)))%glass.length],x-step/2,x+step/2,a.y,a.spring,d);
      if(!map&&!shade)f.box(m.panes[(i+2)%glass.length],x,mid-.19,d-.001,step*.98,.33,.008);
    }
    for(let i=0;i<seg;i++){
      const [x,y]=curve(a,i),[X,Y]=curve(a,i+1);
      front(f,shade?m.shadow:glass[1%glass.length],[[a.u,a.spring,d],[X,Y,d],[x,y,d]]);
      line(f,finish,[x,y,d+.026],[X,Y,d+.026],wide,wide);
    }
    for(let i=0;i<=bars;i++){
      const x=a.u-a.w/2+i*step;
      const y=fan?a.spring:a.spring+Math.sqrt(Math.max(0,1-((x-a.u)/(a.w*.5))**2))*a.r;
      f.box(finish,x,(a.y+y)/2,d+.025,i===0||i===bars?wide:p,y-a.y,.069);
    }
    for(const y of [a.y,mid,a.spring])f.box(finish,a.u,y,d+.035,a.w+.037,wide,.09);
    if(!map){
      if(!fan&&!louver){
        f.box(finish,a.u,a.y+height*.26,d+.035,a.w,.037,.048);
        const r=a.r*.43,row=a.spring+r,extent=Math.sqrt(1-(r/a.r)**2)*a.w;
        if(a.r>.36)f.box(finish,a.u,row,d+.034,extent,.036,.052);
      }
      if(fan)for(let i=1;i<5;i++){
        const [x,y]=curve(a,i,5);
        line(f,finish,[a.u,a.spring,d+.041],[x,y,d+.041],.038,.052);
      }
      if(louver){
        for(let y=a.y+.10;y<a.spring-.06;y+=.105)f.box(m.steel,a.u,y,d+.039,a.w-.096,.028,.075);
      }
    }
  }
  const aperture=(u,y,spring,r,w,kind)=>({u,y,spring,r,w,kind});
  const main=frame(south,0,bounds.end),back=frame(north,0,-bounds.end,Math.PI);
  const storeNames=["西港城","HANDMADE DESSERT","上環西港城","WESTERN MARKET","布藝・手作"];
  const counts={towerWindows:0,streetBays:0,towerParapets:0,roofBands:0};
  function plinth(f,left,right,openings=[]){
    const top=1.65;
    panel(f,m.joint,left,right,0,top,.060);
    for(let row=0;row<4;row++){
      const h=top/4,y=(row+.5)*h;
      for(let start=left-(row%2)*.60;start<right;start+=1.22){
        const a=Math.max(left,start+.018),b=Math.min(right,start+1.201);
        if(openings.some(o=>y>=o.y-.02&&a<o.u+o.w/2&&b>o.u-o.w/2))continue;
        f.box(m.granite,(a+b)/2,y,.049,b-a,h-.021,.091);
      }
    }
  }
  function cornice(f,left,right,y,d=.09,dentil=false){
    for(const [rise,height,projection,material] of [[-.14,.12,.14,m.buff],[-.027,.084,.22,m.cream],[.045,.053,.32,m.cream],[.125,.095,.39,m.cream],[.185,.043,.24,m.buff]]){
      f.box(material,(left+right)/2,y+rise,d,right-left,height,projection);
    }
    if(dentil&&!map)for(let x=left+.18;x<right-.07;x+=.27)f.box(m.buff,x,y-.205,d+.070,.097,.089,.124);
  }
  function piping(f,u,bottom,top,d=.15){
    line(f,m.iron,[u,bottom,d],[u,top,d],.052,.052,cylinder);
    if(map)return;
    for(let y=bottom+.36;y<top;y+=1.92){
      line(f,m.steel,[u,y,d],[u,y+.043,d],.067,.067,cylinder);
      f.box(m.iron,u,y,d*.46,.071,.057,d);
    }
  }
  function sill(f,a,large=false){
    f.box(m.cream,a.u,a.y-.056,.090,a.w+(large?.34:.18),large?.137:.099,large?.32:.20);
    if(!map)f.box(m.buff,a.u,a.y-.127,.058,a.w+.127,.037,.15);
  }
  function towerSet(f,u,frontFace){
    const bottom=[{y:1.67,spring:2.67,r:.60,w:2.30},{y:5.43,spring:6.64,r:1.05,w:2.30},{y:9.29,spring:10.54,r:1.03,w:2.30}];
    const rooms=frontFace?bottom.flatMap(a=>[-1.86,1.86].map(s=>({u:u+s,...a}))):
      [aperture(u-1.63,1.66,2.49,.64,1.48),aperture(u+1.47,1.66,2.49,.64,1.48)];
    let low=0;
    const left=u-4.76,right=u+4.76;
    for(const high of [4.91,8.84,12.59]){
      wallRun(f,left,right,low,high,rooms.filter(a=>a.y>=low&&a.spring+a.r<high));
      low=high;
    }
    plinth(f,left,right);
    for(const a of rooms){
      const isLow=a.y<2;
      trim(f,a,isLow?.34:.176,{joints:isLow?11:13,keystone:!isLow,palette:isLow?[m.buff,m.terra,m.cream,m.terra]:[m.terra,m.terra,m.terra,m.buff]});
      if(!isLow){
        f.box(m.cream,a.u,a.spring+a.r+.78,.054,a.w+.34,.094,.166);
        f.box(m.cream,a.u,a.spring+a.r+.41,.12,.28,.69,.25);
      }
      windowFrame(f,a,{bars:4,fan:false,finish:a.y>4?m.zinc:m.frame});
      sill(f,a);
      if(isLow)counts.towerWindows++;
    }
    cornice(f,left-.16,right+.16,12.62,.12,true);
    const topWindows=frontFace?[-2.70,-.90,.90,2.70].map(k=>aperture(u+k,13.34,14.70,.61,1.27)):[];
    wallRun(f,left,right,12.69,15.79,topWindows);
    for(const a of topWindows){
      trim(f,a,.139,{joints:10,palette:[m.terra,m.terra,m.buff,m.terra]});
      windowFrame(f,a,{bars:2,louver:true,finish:m.zinc,shade:true});
      sill(f,a);f.box(m.cream,a.u,15.44,.11,.27,.58,.28);
      counts.towerWindows++;
    }
    cornice(f,left+.45,right-.45,15.76,.15,frontFace);
    for(const s of [-1,1]){
      const x=u+s*4.44;
      f.box(m.terra,x,14.97,.17,.89,4.47,.61);
      for(let k=0;k<8;k++)f.box(m.cream,x,12.99+k*.54,.192,.908,.158,.67);
      f.box(m.buff,x,17.24,.176,1.00,.24,.70);f.box(m.cream,x,17.41,.188,1.18,.12,.85);
    }
    const crest=[[-4.12,16.92],[-3.91,16.76],[-3.72,16.29],[-3.40,16.18],[-3.03,16.31],[-2.81,16.75],
      [-2.46,16.80],[-2.45,17.02],[-1.82,17.24],[-1.10,17.41],[0,17.50],[1.10,17.41],[1.82,17.24],
      [2.45,17.02],[2.46,16.80],[2.81,16.75],[3.03,16.31],[3.40,16.18],[3.72,16.29],[3.91,16.76],[4.12,16.92]];
    for(let i=1;i<crest.length;i++){
      const [x,y]=crest[i-1],[a,b]=crest[i],leftX=u+x,rightX=u+a;
      if(rightX-leftX<.004)continue;
      front(f,m.brick,[[leftX,15.69,.020],[rightX,15.69,.020],[rightX,b,.020],[leftX,y,.020]]);
      front(f,m.brick,[[leftX,15.69,-.41],[rightX,15.69,-.41],[rightX,b,-.41],[leftX,y,-.41]],true);
      for(const shift of [0,-.118])line(f,shift===0?m.cream:m.buff,[leftX,y+shift,-.13],[rightX,b+shift,-.13],shift===0?.115:.068,.525);
    }
    counts.towerParapets++;
    if(frontFace)piping(f,u-.02,1.61,12.46,.11);
  }
  const u=(bounds.side+3.62)/2;
  for(const f of [main,back])for(const s of [-1,1])towerSet(f,s*u,true);
  for(const x of [-1,1])for(const z of [-1,1]){
    const f=frame(towers,x*bounds.side,z*(bounds.end+bounds.wing)*.5,x*Math.PI/2);
    towerSet(f,0,false);
    const inner=frame(towers,x*3.63,z*(bounds.end+bounds.wing)*.5,-x*Math.PI/2);
    towerSet(inner,0,false);
    const cap=frame(towers,x*u,z*bounds.wing,z<0?0:Math.PI);
    const returnSide=-x*z;
    const n0=Math.min(returnSide*3.38,returnSide*4.76),n1=Math.max(returnSide*3.38,returnSide*4.76);
    wallRun(cap,n0,n1,0,12.65);
    plinth(cap,n0,n1);
    cornice(cap,-4.72,4.72,12.62,.12,true);
    const two=[aperture(-1.64,13.31,14.26,.55,1.16),aperture(1.64,13.31,14.26,.55,1.16)];
    wallRun(cap,-4.67,4.67,12.66,16.30,two);
    for(const a of two){windowFrame(cap,a,{bars:2,louver:true,finish:m.zinc});sill(cap,a);}
    for(let k=0;k<11;k++)f.box(m.granite,z===x?4.63:-4.63,2.15+k*.77,.10,.31,.095,.13);
  }

  const mainArch=aperture(0,.20,2.62,2.63,6.65,"main");
  const gallery=[-2.21,0,2.21].map(k=>aperture(k,8.20,10.45,.93,1.75,"gallery"));
  // Both ends of the building carry the same centrepiece: the three-ring granite arch, the
  // lettered frieze and the columned gallery. Photographs of the Connaught Road West side
  // (2017, 2019, 2021) show it there as on Des Voeux Road Central.
  const entryGlass=[m.glass,m.panes[3]];
  for(const [f,part] of [[main,south],[back,north]]){
    wallRun(f,-3.66,3.66,0,7.96,[mainArch]);
    wallRun(f,-3.66,3.66,7.96,12.66,gallery);
    for(let i=0;i<3;i++){
      const off=i*.208;
      trim(f,{...mainArch,w:mainArch.w+off*2,r:mainArch.r+off*.77},.215,{d:.32-i*.080,lift:.31,joints:27,straight:.40});
    }
    if(!map)for(let ring=0;ring<3;ring++){
      const off=ring*.208;
      const a={...mainArch,w:mainArch.w+off*2,r:mainArch.r+off*.77};
      for(let i=0;i<48;i++){
        const [x,y]=curve(a,i,48),[X,Y]=curve(a,i+1,48);
        line(f,m.buff,[x,y,.313-ring*.08],[X,Y,.313-ring*.08],.057,.065,cylinder);
      }
    }
    f.box(m.granite,0,6.90,.118,7.29,.28,.40);
    f.box(m.buff,0,7.33,.112,7.22,.65,.19);
    cornice(f,-3.66,3.66,7.75,.10,true);
    label(f,0,7.34,.223,6.48,.62,"WESTERN MARKET",{color:"#282a27",font:"500 44px Georgia, serif"});
    for(const a of gallery){trim(f,a,.21,{d:.12,keystone:true});windowFrame(f,a,{bars:3,fan:true,d:-.49});}
    for(const x of [-3.24,-1.105,1.105,3.24]){
      const shaft=f.at(x,9.71,.17);cyl(part,m.cream,shaft.x,9.71,shaft.z,.157,3.80);
      for(const [y,w,h] of [[7.89,.50,.225],[8.04,.393,.112],[11.61,.39,.20],[11.74,.51,.12]]){
        f.box(m.buff,x,y,.164,w,h,w*.86);
      }
    }
    cornice(f,-3.72,3.72,11.83,.14,true);
    cornice(f,-3.72,3.72,12.49,.142);
    for(const s of [-1,0,1])f.box(m.cream,s*2.42,12.59,.16,.365,.15,.35);
    const entryF=frame(part,0,(f===main?1:-1)*(bounds.end-1.90),f.a);
    for(const s of [-1,1]){
      const a=aperture(s*1.52,2.63,3.77,1.19,2.96);
      windowFrame(entryF,a,{d:0,glass:entryGlass,bars:5,finish:m.frame});
      entryF.box(m.frame,s*2.67,2.47,.013,.49,2.53,.17);
    }
    entryF.box(m.terra,0,2.43,.013,5.98,.28,.17);
    for(const x of [-2.84,-1.46,0,1.46,2.84])entryF.box(m.wood,x,1.36,-.03,.134,2.29,.23);
    for(const x of [-2.37,2.37]){
      entryF.box(m.clear,x,1.33,-.03,.82,2.06,.031);
      entryF.box(m.frame,x,.56,.02,.85,.41,.08);
    }
    if(f===main)label(entryF,0,2.44,.102,3.34,.23,"上環西港城",{color:"#ddb882",font:"600 34px sans-serif"});
    for(let i=0;i<3;i++)f.box(m.granite,0,.06+i*.056,.43-i*.32,6.94,.10,.83);
  }

  for(const s of [-1,1]){
    const f=frame(sides,s*bounds.body,0,s*Math.PI/2),half=bounds.wing,n=5,bay=half*2/n;
    const openings=[],uppers=[];
    for(let i=0;i<n;i++){
      const x=-half+(i+.5)*bay;
      openings.push(aperture(x,s===1?.20:1.63,3.86,1.86,3.42,"store"));
      uppers.push(aperture(x,7.47,9.68,.95,3.36));
    }
    wallRun(f,-half,half,0,6.96,openings);
    wallRun(f,-half,half,6.96,12.78,uppers);
    for(const [i,a] of openings.entries()){
      trim(f,a,bay*.50-a.w*.5-.021,{joints:14,palette:[m.terra,m.buff],d:.034,lift:.26,squareTop:6.67,straight:.59});
      const y=(s===1?2.64:2.93);
      fillArch(f,a,y,-.33,m.red);
      if(!map){
        for(const t of [-1,1])for(let z=y+.09;z<4.66;z+=.085){
          const extent=a.w/2*Math.sqrt(Math.max(0,1-((Math.max(z,a.spring)-a.spring)/a.r)**2));
          if(extent>.99)f.box(m.wood,a.u+t*(extent+.99)/2,z,-.294,extent-.99,.024,.057);
        }
      }
      label(f,a.u,3.80,-.308,1.51,.22,"WESTERN MARKET",{font:"600 35px Georgia, serif"});
      f.box(m.shadow,a.u,y-.085,-.244,3.36,.390,.29);
      label(f,a.u,y-.074,-.094,2.80,.31,storeNames[i],{font:"600 32px sans-serif"});
      if(s===1){
        for(const t of [-1,1]){
          f.box(m.clear,a.u+t*.801,1.35,-.404,.86,2.20,.021);
          f.box(m.wood,a.u+t*1.24,1.35,-.313,.09,2.21,.13);
          f.box(m.wood,a.u+t*.37,1.35,-.313,.09,2.21,.13);
          f.box(m.wood,a.u+t*.81,.37,-.306,.84,.23,.12);
        }
      }else{
        for(let k=-2;k<=2;k++){
          f.box(m.panes[(i+3)%m.panes.length],a.u+k*.61,2.18,-.37,.55,1.17,.045);
          f.box(m.frame,a.u+k*.61+.29,2.18,-.33,.06,1.19,.081);
        }
        f.box(m.granite,a.u,1.53,.054,3.60,.17,.19);
      }
      counts.streetBays++;
    }
    for(const a of uppers){
      trim(f,a,.33,{d:.15,joints:13,keystone:true});windowFrame(f,a,{bars:3,glass:[m.panes[1],m.panes[3]],louver:true});sill(f,a,true);
    }
    for(let i=0;i<=n;i++){
      const x=-half+i*bay;
      f.box(m.terra,x,9.14,.027,.48,4.22,.24);f.box(m.cream,x,7.12,.087,.55,.10,.30);
      f.box(m.terra,x,12.92,.038,.75,.59,.31);piping(f,x-.22,.23,12.52,.15);
    }
    cornice(f,-half,half,6.73,.08,true);cornice(f,-half,half,12.58,.11,true);
    if(s===-1)plinth(f,-half,half);
  }

  const roofX=11.43,ridgeHalf=2.13,roofEnds=[-15.56,15.56],slope=(floor.ridge-floor.eave)/roofX;
  const atRoof=(x,z,rise=0)=>v(x,floor.ridge-Math.abs(x)*slope+rise,z);
  const eaveY=floor.ridge-roofX*slope;
  for(const s of [-1,1]){
    const strip=[ridgeHalf,3.28,4.62,6.21,8.18,10.0,roofX];
    for(let i=1;i<strip.length;i++){
      const left=s*strip[i-1],right=s*strip[i];
      const ps=[atRoof(left,roofEnds[0]),atRoof(left,roofEnds[1]),atRoof(right,roofEnds[1]),atRoof(right,roofEnds[0])];
      if(s<0)ps.reverse();
      face(roof,m.slate,ps,ps.map(p=>[p.z/2.0,Math.abs(p.x)/2.48]));
      const inner=ps.map(p=>p.clone().add(v(0,-.16,0))).reverse();
      face(roof,m.oak,inner,inner.map(p=>[p.z/2.4,p.x*.42]));
      counts.roofBands++;
    }
    const h=map?0:1;
    for(let j=0;j<=124;j+=map?3:1){
      const z=roofEnds[0]+j*.251;
      beam(roof,m.ridge,atRoof(s*ridgeHalf,z,.018),atRoof(s*roofX,z,.018),.044+h*.016,.045+h*.006,cylinder);
    }
    for(const z of roofEnds){
      beam(roof,m.ridge,atRoof(0,z,.024),atRoof(s*roofX,z,.024),.16,.167,cylinder);
      beam(roof,m.cream,atRoof(0,z+Math.sign(z)*.04,-.087),atRoof(s*roofX,z+Math.sign(z)*.04,-.087),.127,.189);
    }
    beam(roof,m.zinc,v(s*roofX,eaveY-.12,roofEnds[0]-.15),v(s*roofX,eaveY-.12,roofEnds[1]+.15),.13,.17,cylinder);
    for(const x of [0,s*.71,s*1.42,s*ridgeHalf]){
      beam(roof,m.zinc,atRoof(x,roofEnds[0],.062),atRoof(x,roofEnds[1],.062),.049,.081);
    }
    for(let i=0;i<38;i++){
      const z=roofEnds[0]+i*(roofEnds[1]-roofEnds[0])/38,Z=z+(roofEnds[1]-roofEnds[0])/38-.023;
      const a=[atRoof(0,z,.040),atRoof(0,Z,.040),atRoof(s*ridgeHalf,Z,.04),atRoof(s*ridgeHalf,z,.04)];
      face(roof,m.skylight,s>0?a:a.toReversed(),[[0,0],[0,1],[1,1],[1,0]]);
      beam(roof,m.zinc,atRoof(0,z,.078),atRoof(s*ridgeHalf,z,.078),.041,.074);
    }
  }
  const roofEquipment={
    "-1,-1":{x:-.85,z:-.66,w:2.14,d:1.58,units:2,duct:1},
    "1,-1":{x:.62,z:.88,w:3.12,d:1.91,units:3,duct:-1},
    "-1,1":{x:1.21,z:-1.35,w:3.97,d:1.77,units:4,duct:1},
    "1,1":{x:-.82,z:-.63,w:4.08,d:1.66,units:3,duct:-1}
  };
  for(const s of [-1,1]){
    const f=frame(roof,0,s*15.55,s===1?0:Math.PI);
    const a=aperture(0,13.07,15.47,.63,1.07);
    const b=[-1.24,0,1.24].map((x,i)=>i===1?a:aperture(x,13.07,14.53,.38,1.11));
    wallRun(f,-3.29,3.29,12.69,16.35,b);
    front(f,m.brick,[[-roofX,12.73,-.08],[-3.26,12.73,-.08],[-3.26,16.64,-.08]]);
    front(f,m.brick,[[3.26,12.73,-.08],[roofX,12.73,-.08],[3.26,16.64,-.08]]);
    front(f,m.brick,[[-3.28,16.34,-.07],[3.28,16.34,-.07],[0,18.29,-.07]]);
    front(f,m.innerBrick,[[-roofX,12.73,-.20],[roofX,12.73,-.20],[0,18.21,-.20]],true);
    for(const w of b){
      trim(f,w,.17,{keystone:w===a});windowFrame(f,w,{bars:3,finish:m.zinc});sill(f,w);
    }
    cornice(f,-2.03,2.03,13.04,.08);
    for(const x of [-1,1]){
      const pos=x*u,z=s*(bounds.wing+bounds.end)/2;
      box(roof,m.grey,pos,15.29,z,8.82,.26,8.53);
      for(let k=-4;k<=4;k++){
        box(roof,m.joint,pos+k*.947,15.424,z,.026,.023,8.38);
        box(roof,m.joint,pos,15.424,z+k*.914,8.42,.023,.028);
      }
      const eq=roofEquipment[`${x},${s}`],ux=pos+eq.x,uz=z+eq.z;
      box(roof,m.grey,ux,15.776,uz,eq.w,.64,eq.d);
      box(roof,m.zinc,ux,16.122,uz,eq.w+.10,.085,eq.d+.10);
      const step=eq.w/eq.units;
      for(let j=0;j<eq.units;j++){
        const X=ux+(j+.5-eq.units/2)*step;
        cyl(roof,m.steel,X,16.174,uz,step*.31,.074);
        cyl(roof,m.ridge,X,16.224,uz,step*.264,.037);
        if(!map)for(let k=0;k<7;k++){
          box(roof,m.zinc,X,16.249,uz+(k-3)*step*.064,step*.40,.012,.014);
        }
        for(let k=0;k<8;k++){
          box(roof,m.steel,X+(k-3.5)*step*.103,15.79,uz+s*(eq.d/2+.015),.028,.418,.04);
        }
      }
      const endX=ux+eq.duct*(eq.w/2-.24),endZ=uz-s*(eq.d/2+.69);
      box(roof,m.zinc,endX,15.85,endZ,.69,.40,1.36);
      box(roof,m.ridge,endX,15.56,endZ-s*.47,.77,.30,.62);
      if(!map){
        const local=frame(roof,pos,z);
        for(const t of [-1,1]){
          line(local,m.steel,[t*3.97,15.69,-3.71],[t*3.97,15.69,3.71],.031,.031,cylinder);
          line(local,m.steel,[t*3.97,15.69,-3.71],[t*3.97,15.44,-3.33],.031,.031,cylinder);
        }
      }
    }
    const deck=frame(roof,0,s*19.98,s===1?0:Math.PI);
    deck.box(m.grey,0,12.64,0,6.90,.32,8.08);
    deck.box(m.grey,-.42,13.39,-.83,3.72,1.31,3.27);
    deck.box(m.zinc,-.42,14.07,-.83,4.01,.105,3.51);
    for(const x of [-2.55,2.43]){deck.box(m.zinc,x,13.13,1.33,.81,.92,.79);deck.box(m.steel,x,13.61,1.33,.92,.065,.89);}
  }

  const kit={T,hk,map,atlas,root,base,streets,interior,lighting,group,m,floor,bounds,random,mat,tile,v,box,cyl,sphere,beam,frame,face,front,panel,
    polygon,label,point,line,instance,cylinder,globe,tau};
  if(!map){
    window.buildWesternMarketInterior(kit);
    window.buildWesternMarketStreets(kit);
  }else{
    box(base,m.sidewalk,0,-.05,0,28.72,.15,50.85);
  }
  window.buildWesternMarketVent(kit);
  for(const {p,g,material,items} of instances.values()){
    const batch=new T.InstancedMesh(g,material,items.length);
    items.forEach((a,i)=>batch.setMatrixAt(i,a));
    batch.castShadow=!unlit&&!material.transparent;
    batch.receiveShadow=!unlit;
    p.add(batch);
  }
  for(const {p,m,xyz,uv} of surfaces.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const batch=new T.Mesh(g,m);batch.castShadow=!unlit&&!m.transparent;batch.receiveShadow=!unlit;p.add(batch);
  }

  const day=[.75,.83,.72],indoor=[.47,.35,.35];
  root.userData.westernSpec={bounds,floor,counts};
  root.userData.detailViews={
    front:{target:[0,7.78,0.85],theta:.56,phi:1.26,span:44,frameWidth:66,lightScale:day,
      mobile:{target:[.2,7.8,2.4],theta:.53,phi:1.19,span:38,frameWidth:56}},
    // The ventilation shaft stands in front of the Des Voeux Road arch, so the arch is shown
    // from Connaught Road West, where the same centrepiece is unobstructed.
    entrance:{target:[0,5.91,-24.44],theta:Math.PI+.08,phi:1.72,distance:16.3,fieldOfView:49,lightScale:day,
      mobile:{target:[0,5.20,-24.22],distance:18.1,fieldOfView:56}},
    tram:{target:[5.5,7.20,.5],theta:1.23,phi:1.24,span:35,frameWidth:66,lightScale:day,
      mobile:{theta:1.07,phi:1.17,span:30,frameWidth:51}},
    arcade:{target:[11.79,5.3,2.90],theta:1.30,phi:1.83,distance:13.2,fieldOfView:52,lightScale:day,
      mobile:{theta:1.36,phi:1.81,distance:16.6,fieldOfView:57}},
    stairs:{target:[-7.22,2.08,19.36],theta:-.69,phi:.82,distance:3.55,fieldOfView:72,lightScale:indoor,exposure:1.46},
    cloth:{target:[-5.0,5.50,-3.9],theta:.04,phi:1.55,distance:13.4,fieldOfView:64,lightScale:indoor,exposure:1.30,
      mobile:{target:[-5.0,5.50,-4.3],fieldOfView:71}},
    hall:{target:[0,11.65,-9.72],theta:.01,phi:1.62,distance:23.82,fieldOfView:55,lightScale:indoor,exposure:1.31},
    trusses:{target:[.1,15.25,-6.6],theta:-.10,phi:1.77,distance:18.9,fieldOfView:59,lightScale:indoor,exposure:1.25},
    roof:{target:[0,10.2,-.45],theta:.46,phi:.51,span:63,frameWidth:65,lightScale:day,
      mobile:{theta:.25,phi:.47,span:61,frameWidth:45}},
    cutaway:{target:[.3,13.6,.45],theta:1.14,phi:1.14,span:45,frameWidth:67,lightScale:[.95,.74,.69],
      mobile:{theta:1.00,phi:1.12,span:57,frameWidth:52}},
    night:{target:[-.1,7.2,5.8],theta:.48,phi:1.28,span:37,frameWidth:60,lightScale:[.19,.11,.27],exposure:1.19,
      mobile:{span:32,frameWidth:43,theta:.53}}
  };
  const parts=Object.fromEntries(interior.children.map(p=>[p.name,p]));
  const streetLights=lighting.getObjectByName("western_street_lamps");
  root.userData.setPreviewView=id=>{
    const cut=id==="cutaway";
    roof.visible=!cut;
    exterior.visible=!cut;
    lighting.visible=!map&&!cut;
    if(streetLights)streetLights.visible=id==="night";
    for(const name of ["cloth_floor","grand_stage","hall_galleries","roof_trusses"]){
      const p=parts[`western_${name}`];
      if(p)p.position.y=cut?(name==="cloth_floor"?5.4:10.8):0;
    }
    if(parts.western_tower_stairs)parts.western_tower_stairs.visible=!cut;
  };
  return root;
};
