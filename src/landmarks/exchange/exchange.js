// Exchange Square. Local metres from OpenStreetMap contributors (ODbL).
// P&T gives 52/52/32 levels. Vertical datums are explained in the project note.
window.buildExchange=detail=>{
  const {hk,far,pi,mat,metal,glass,box,tube,beam,face,slab,ring,edge,walk,tree,body,base,roof,ground,done}=window.makeLandmarkParts("exchange",detail);
  // way 26434739
  const platform=[[-16.09,-54.37],[-18.02,-51.26],[-40.54,-65.4],[-44.24,-67.73],[-70.39,-84.15],[-77.15,-88.39],[-94.32,-61.01],[-83.39,-46.53],[-38.02,13.63],[-2.82,50.9],[10.06,61.1],[49.06,85.18],[54.28,88.39],[93.59,25.36],[94.2,23.3],[94.32,21.55],[93.9,20.05],[93.21,18.91],[92.44,18.0],[91.38,17.19],[51.64,-7.71],[53.39,-10.59]];
  // way 32530560
  const one=[[58.15,70.15],[60.24,69.66],[64.79,62.28],[67.9,57.24],[55.44,49.58],[51.37,50.62],[50.75,48.7],[49.82,46.9],[48.37,44.96],[46.03,42.67],[43.03,40.99],[39.83,40.13],[36.78,40.02],[34.07,40.48],[33.4,37.99],[29.15,35.59],[15.52,39.36],[13.13,43.51],[13.44,44.65],[11.94,46.57],[10.83,48.72],[10.14,51.06],[9.89,53.48],[10.09,55.89],[10.74,58.24],[11.82,60.41],[13.27,62.36],[15.07,64.0],[17.13,65.28],[19.4,66.15],[19.4,66.56],[35.01,76.04],[36.56,75.66],[38.21,77.8],[40.31,79.49],[42.74,80.66],[45.38,81.23],[48.07,81.19],[50.69,80.52],[53.08,79.27],[55.12,77.5],[56.7,75.31],[57.72,72.81]];
  // way 148554953
  const two=[[16.57,-8.06],[14.45,-7.48],[4.09,10.26],[4.29,11.0],[2.99,12.58],[1.97,14.35],[1.23,16.26],[0.8,18.27],[0.7,20.3],[0.92,22.34],[1.45,24.31],[2.3,26.18],[3.42,27.89],[4.8,29.4],[6.41,30.67],[8.19,31.67],[10.11,32.38],[10.49,33.81],[14.81,36.18],[28.28,32.49],[30.77,28.3],[30.09,25.8],[32.36,24.94],[34.45,23.69],[36.32,22.11],[37.88,20.23],[39.11,18.12],[39.96,15.84],[40.42,13.44],[40.46,11.0],[40.09,8.58],[45.12,7.12],[53.53,-6.4],[40.19,-14.5],[38.86,-14.15],[37.61,-15.73],[36.1,-17.08],[34.39,-18.17],[32.53,-18.96],[30.55,-19.43],[28.53,-19.56],[26.52,-19.36],[24.56,-18.82],[22.73,-17.97],[21.05,-16.83],[19.59,-15.43],[18.38,-13.8],[17.46,-12.0],[16.86,-10.06]];
  // way 148554950
  const three=[[-70.39,-84.15],[-44.24,-67.73],[-61.85,-40.13],[-72.56,-42.12],[-72.87,-42.79],[-74.87,-42.52],[-76.71,-42.61],[-78.48,-43.05],[-80.04,-43.76],[-81.24,-44.59],[-82.21,-45.42],[-83.39,-46.53],[-94.32,-61.01],[-77.15,-88.39]];
  // way 32530568
  const forum=[[-23.97,-4.2],[-4.28,-32.74],[-5.97,-40.83],[-35.03,-59.36],[-55.07,-31.14],[-53.53,-22.92]];
  const pink=mat(0xae8f7c),cornice=mat(0xd0b6a1),slabEdge=mat(0x79645b),black=mat(0x233339);
  const bronze=metal(0x7a6650),metalEdge=metal(0xb1b7b4),lights=mat(0xfce8bd,.58,.12,{emissive:0xbe925d,emissiveIntensity:.55});
  const stone=mat(0xbeb4a2),rail=metal(0x708182),tile=mat(0x9f948a);
  const blue=glass("vision",0x417687,.56,188,1.52),tint=glass("corners",0x60848e,.47,188,1.45);
  const dark=glass("foyer",0x243e46,.29,20,2.13),diamond=glass("forum",0x254a75,.32,38,2.73);
  hk.masonry(pink,1.48,.71);hk.masonry(stone,.91,.61,1);hk.masonry(tile,1.39,.86);
  const z0=8.2;
  // A single deck with deep, open street-level bays underneath.
  slab(base,slabEdge,platform,z0-1.33,1.16);
  slab(base,stone,platform,z0-.17,.17);
  slab(base,black,platform,-.12,.16);
  ring(platform,({w,panel:p},i)=>{
    const n=Math.ceil(w/8);
    for(let j=0;j<n;j++){
      const u=w*((j+.5)/n-.5);
      p(base,pink,u,3.48,-1.77,1.02,6.94,1.38);
      if(!far)p(base,lights,u,6.83,-3,2.4,.11,.24);
    }
    if(i!==12&&i!==17){
      p(base,rail,0,z0+1,0,w,.096,.12);
      if(!far){
        p(base,rail,0,z0+.3,0,w,.065,.097);
        for(let j=0;j<4*n;j++)p(base,rail,w*(j/(4*n)-.5),z0+.51,0,.063,1.02,.062);
      }
    }
  });
  // Keep the facade curves continuous through every course, including the
  // straight, recessed strips alongside the service cores.
  function tower(plan,cx,cz,top,levels){
    const setback=k=>plan.map(([x,z])=>[cx+(x-cx)*k,cz+(z-cz)*k]);
    const low=z0+7.75,step=(top-low-3.28)/(levels-4);
    const inward=setback(.91);
    slab(body,black,inward,.09,low-.1);
    ring(inward,({panel:p,w})=>{
      p(base,dark,0,11.98,.21,w,7.71,.36);
      for(const y of [8.49,12,15.7])p(base,bronze,0,y,.49,w+.02,.18,.27);
      const n=Math.ceil(w/2.15);
      for(let k=0;k<n;k++){
        p(base,bronze,w*(k/n-.5),11.98,.47,.125,7.65,.14);
        if(!far)p(base,lights,w*((k+.5)/n-.5),15.51,.56,w/n*.77,.055,.084);
      }
    });
    slab(base,pink,plan,low-.41,.45);
    ring(plan,({panel:p,w},i)=>{
      const curved=w<3.6;
      const seam=w<1.08;
      const vision=curved?tint:blue;
      p(body,seam?black:vision,0,(low+top)*.5,-.12,w+.016,top-low,.24);
      if(seam)return;
      for(let j=0;j<levels-4;j++){
        const y=low+j*step;
        const plant=j===Math.round(levels*.57)||j===levels-6;
        const h=plant?step*.88:step*(curved?.33:.43);
        p(body,plant?slabEdge:pink,0,y+h*.5,.066,w+.046,h,.145);
        if(!far){
          p(body,cornice,0,y+h+.02,.149,w+.048,.073,.136);
          p(body,black,0,y-.016,.048,w+.026,.074,.096);
          if(plant)for(let l=0;l<7;l++)p(body,bronze,0,y+.28+l*.37,.17,w+.05,.078,.11);
        }
      }
      const n=Math.ceil(w/1.68);
      if(!far)for(let k=0;k<n;k++)p(body,bronze,w*(k/n-.5),(low+top)/2,.04,.051,top-low,.09);
      if(w>5){
        for(const side of [-1,1])p(body,slabEdge,side*w*.485,(low+top)/2,.21,.42,top-low,.61);
      }
      p(roof,pink,0,top-1.62,.16,w+.11,3.14,.47);
      p(roof,cornice,0,top-.13,.12,w+.14,.24,.59);
    });
    slab(roof,slabEdge,plan,top-.93,.45);
    slab(roof,tile,setback(.86),top-.51,.086);
    slab(roof,pink,setback(.47),top-.42,.41);
    ring(setback(.75),({panel,w})=>panel(roof,metalEdge,0,top-.28,0,w,.17,.18));
  }
  tower(one,35,58,188,52);
  tower(two,24,10,188,52);
  tower(three,-72,-63,144,32);

  // Entrance to One at the bridge landing. The east edge runs from
  // (67.90,57.24) towards (55.44,49.58) along the curtain.
  const sign=(x,z,yaw,w)=>{
    const p=(u,y,v,ww,h,dd,m)=>box(base,m,x+u*Math.cos(yaw)+v*Math.sin(yaw),y,z-u*Math.sin(yaw)+v*Math.cos(yaw),ww,h,dd,yaw);
    p(0,11.69,0,w,7,.52,dark);
    p(0,13.3,.38,w+.9,1.53,.48,slabEdge);
    p(0,12.51,1.31,w+.9,.16,3.1,metalEdge);
    for(let i=-2;i<=2;i++){
      p(i*2.08,10.29,.34,1.99,4.11,.2,tint);
      p(i*2.08-1,10.3,.49,.12,4.14,.13,bronze);
      if(!far)for(const s of [-1,1]){
        p(i*2.08+s*.17,9.37,.66,.049,.76,.048,metalEdge);
        p(i*2.08+s*.17,9.71,.56,.057,.048,.21,metalEdge);
      }
    }
    if(!far)hk.lettering(base,"ONE EXCHANGE SQUARE",w*.9,.87,x+.65*Math.sin(yaw),13.37,z+.65*Math.cos(yaw),yaw,"#f6e6c5");
  };
  sign(61.65,53.2,2.59,11.72);
  // The Forum. Plane of each elevation bends up from the opening corner.
  const edgeBlue=metal(0xabc2c8),pool=mat(0x48808a,.21,.19),fall=mat(0xb9d1d0,.39,.1);
  const fc=[-30,-31],lift=[10.3,1.7,1.3,3.5,1.8,2.4];
  const upper=forum.map(([x,z])=>[fc[0]+(x-fc[0])*.84,fc[1]+(z-fc[1])*.84]);
  const inset=forum.map(([x,z])=>[fc[0]+(x-fc[0])*.61,fc[1]+(z-fc[1])*.61]);
  slab(base,dark,inset,z0,19);
  ring(inset,({panel,w})=>{
    for(let k=0;k<w;k+=1.65)panel(base,metalEdge,k-w/2,13,0,.08,9.5,.11);
  });
  const topY=36.5;
  function panelPoint(i,u,v){
    const j=(i+1)%forum.length;
    const lerp=(a,b,t)=>a+(b-a)*t;
    const side=k=>lerp(lerp(forum[i][k],forum[j][k],u),lerp(upper[i][k],upper[j][k],u),v);
    return [side(0),lerp(z0+lerp(lift[i],lift[j],u),topY,v),side(1)];
  }
  for(let i=0;i<forum.length;i++){
    const j=(i+1)%forum.length,a=forum[i],b=forum[j];
    const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2.4);
    const point=(x,y)=>panelPoint(i,x/n,y/5);
    for(let x=0;x<n;x++)for(let y=0;y<5;y++){
      const a=point(x,y),b=point(x+1,y),c=point(x+1,y+1),d=point(x,y+1);
      face(body,diamond,a,b,c,d);
      beam(body,edgeBlue,a,d,.082);beam(body,edgeBlue,a,b,y===0?.24:.07);
      beam(body,edgeBlue,(x+y)%2?a:b,(x+y)%2?c:d,.113);
      if(!far)beam(body,bronze,point(x+.5,y),point(x+.5,y+1),.038);
    }
    const below=k=>[inset[k][0],z0+lift[k],inset[k][1]];
    face(base,slabEdge,point(0,0),point(n,0),below(j),below(i));
  }
  slab(roof,rail,upper,topY,.38);slab(roof,tile,inset,topY+.37,.29);
  // Terraced water, hedge beds and the ramp run beside the raised corner.
  const hedge=mat(0x456537),violet=mat(0x72578b);
  for(let j=0;j<4;j++){
    const x=-20+j*1.34,z=8.6-j*2.13,y=z0+.36+j*.51;
    box(base,slabEdge,x,(y+z0)/2,z,12.6,y-z0,2.56,-.56);
    box(base,pool,x,y+.012,z,12.3,.056,2.46,-.56);
    box(base,fall,x-.669,y-.19,z+1.077,12.3,.45,.087,-.56);
    if(!far)for(let k=-53;k<=53;k++)box(base,pool,x-.693+k*.098,y-.25,z+1.091+k*.061,.027,.42,.024,-.56);
  }
  const random=hk.rng(1985);
  for(const [x,z,w] of [[-35,-2,7],[-11,17,8],[-3,28,6],[74,28,9],[59,11,7],[-47,-12,8],[-56,-23,8]]){
    box(ground,pink,x,z0+.39,z,w,.78,3.8,-.56);
    box(ground,hedge,x,z0+.86,z,w-.22,.26,3.52,-.56);
    tree(ground,x,z0+.97,z,5.3+random()*1.85);
    if(!far)for(let j=0;j<55;j++){
      const dx=(random()-.5)*(w-.61),dz=(random()-.5)*3;
      tube(ground,j%3?hedge:violet,x+.848*dx-.53*dz,z0+1.14+random()*.15,z+.53*dx+.848*dz,.12,.32,.21,6);
    }
  }
  // Projecting lobby soffit and the landing under the folded glass corner.
  const ledge=mat(0x50483f);
  const axis=-.561,entry=edge([-35,-17],[-17,-5]);
  entry.panel(base,ledge,0,12.13,0,19,1.64,4.4);
  entry.panel(base,lights,0,11.34,1.41,17.7,.085,.44);
  for(let j=-4;j<=4;j++){
    entry.panel(base,dark,j*1.88,9.75,1.62,1.82,3.12,.21);
    entry.panel(base,bronze,j*1.88+.9,9.75,1.8,.068,3.1,.17);
    if(!far)entry.panel(base,lights,j*1.88,10.84,1.79,1.69,.048,.05);
  }
  for(let j=0;j<11;j++){
    const y=z0+j*.146;
    box(base,tile,-25+j*.3,y+.08,-1-j*.45,8.4,.17,.59,axis);
    box(base,cornice,-25.15+j*.3,y+.15,-.78-j*.45,8.4,.037,.063,axis);
  }
  // Podium screens above the bus concourse. Avoid full-height solid walls.
  ring(platform,({panel,w})=>{
    if(w<9)return;
    panel(base,pink,0,z0-.57,.12,w,.79,.36);
    panel(base,slabEdge,0,z0-1.32,.15,w,.55,.19);
    if(!far)for(let j=0;j<5;j++)panel(base,metalEdge,0,z0-1.11-j*.133,.3,w,.046,.093);
  });
  // Only the mapped viaduct section around Connaught Place is shown. On the map the district draws the whole
  // walkway (src/districts/ground/walkways.js).
  if(!detail?.startsWith?.("map")){
  walk(ground,[[64.79,62.28],[88.31,77.17]],z0,5.4,pink,rail,metalEdge);
  walk(ground,[[79.52,91.45],[88.31,77.17],[94.23,67.63],[114.82,32.98],[133.67,1.53]],z0,5,pink,rail,metalEdge);
  for(const [x,z] of [[88.31,77.17],[114.82,32.98],[133.67,1.53]]){
    tube(ground,pink,x,3.91,z,.74,7.8,.85);
    box(ground,cornice,x,7.1,z,4.9,.87,.87,-.54);
  }
  // Steps from the deck down to the Jardine House side of the footway.
  for(let k=0;k<44;k++){
    const t=k/44;
    box(ground,stone,94.23+t*12.48,z0-.188*k-.09,67.63+t*7.98,.36,.186,2.96,-.569);
  }
  for(const side of [-1,1]){
    const a=[94.23-.71*side,9.21,67.63+1.12*side],b=[106.71-.71*side,1.05,75.61+1.12*side];
    beam(ground,rail,a,b,.071);
    for(let j=0;j<8;j++){
      const t=j/7;box(ground,rail,a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])-.53,a[2]+t*(b[2]-a[2]),.062,1.04,.062);
    }
  }
  }
  return done({
    orbit:{target:[0,74,4],theta:-1.24,phi:1.05,span:274,frameWidth:333},
    twin:{target:[36,96,32],theta:1.26,phi:1.31,span:222,frameWidth:162},
    curve:{target:[51,64,69],theta:.73,phi:1.81,distance:47,fieldOfView:51,mobile:{distance:58}},
    forum:{target:[-29,21,-26],theta:-.13,phi:1.52,distance:67,fieldOfView:58,mobile:{distance:98}},
    cascade:{target:[-21,11,4],theta:-.36,phi:1.48,distance:22,fieldOfView:53,mobile:{distance:31}},
    lobby:{target:[61,11,53],theta:2.59,phi:1.67,distance:26,fieldOfView:43,mobile:{distance:42}},
    link:{target:[88,9,62],theta:1.3,phi:1.05,distance:88,fieldOfView:50,mobile:{distance:102}},
    three:{target:[-71,73,-64],theta:-.64,phi:1.24,span:176,frameWidth:107},
    top:{target:[0,36,2],theta:0,phi:.17,span:275,frameWidth:294}
  });
};
