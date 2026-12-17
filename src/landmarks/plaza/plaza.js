// Central Plaza. Three identical truncated sides turn through 120 degrees.
// Dimensions, observed features and assumptions in studio/landmarks/plaza.md.
window.buildPlaza=detail=>{
  const {T,hk,far,pi,mat,metal,glass,box,tube,beam,face,slab,ring,edge,walk,tree,body,base,roof,ground,done}=window.makeLandmarkParts("plaza",detail);
  const electrum=glass("gold",0xc79753,.14,309,1.5),sky=glass("silver",0x5686a0,.52,309,1.5);
  const strip=glass("inlay",0x344864,.32,309,1.5),silver=metal(0xd9e5e9),bronze=metal(0xa17e49);
  const stone=mat(0x625851),sill=metal(0x959fa5),shadow=mat(0x243746),soffit=mat(0xc2b19d);
  const lobby=glass("foyer",0x42677a,.3,28,2.3),clear=mat(0x86bac5,.16,.15,{transparent:true,opacity:.33,depthWrite:false});
  hk.masonry(stone,1.56,.71);
  const cx=-1.05,cz=7.33;
  const turn=(u,z,i)=>{
    const a=i*2*pi/3;
    return [cx+Math.cos(a)*u-Math.sin(a)*z,cz+Math.sin(a)*u+Math.cos(a)*z];
  };
  const sides=[0,1,2],point=(x,y,z,i)=>{const [u,t]=turn(x,z,i);return [u,y,t]};
  const section=(w,r)=>sides.flatMap(i=>[turn( w,r,i),turn(-w,r,i)]);
  const belt=section(24.13,19.31);
  const led=mat(0xe7c389,.42,.2,{emissive:0x99622b,emissiveIntensity:.5});
  // Narrow strips sit inside the main gold field. Above the sky lobby
  // the five central fins terminate at successively higher floors.
  const start=30.5,stop=277.7,step=(stop-start)/65;
  for(const i of sides){
    const {panel:p}=edge(turn(-24.13,19.31,i),turn(24.13,19.31,i));
    p(body,sky,0,154.1,-.15,48.26,247.2,.27);
    for(let j=0;j<65;j++){
      const y=start+(j+.5)*step;
      const plant=[21,22,42,43,64].includes(j);
      const span=j>=62?13.4:j>=60?22.35:29.65;
      p(body,plant?sill:silver,0,y-step/2+.7,.04,48.3,plant?2.8:1.32,.16);
      p(body,plant?bronze:electrum,0,y,.19,span,step-.054,.13);
      if(!far)p(body,bronze,0,y+step*.5,.3,span,.069,.11);
      for(let k=-2;k<=2;k++){
        const active=j<21?k===0:j<42?Math.abs(k)<2:Math.abs(k)<=2;
        if(active&&!plant&&j>2&&j<60-Math.abs(k)*2)
          p(body,strip,k*4.46,y,.31,1.49,step-.04,.1);
      }
      if(plant&&!far)for(let k=0;k<6;k++)p(body,shadow,0,y-1.16+k*.45,.39,span,.11,.075);
    }
    if(!far)for(let j=-16;j<=16;j++){
      const u=j*1.49;
      p(body,Math.abs(j)<=10?bronze:silver,u,154.1,.42,.069,247.2,.105);
      if(Math.abs(j)<10)p(body,bronze,u+.745,154.1,.376,.025,247.2,.04);
    }
    for(const side of [-1,1]){
      p(body,silver,side*24,155,.05,.34,250,.33);
      p(body,strip,side*24.08,154,-2.5,.22,247,4.95);
      p(body,silver,side*24.32,154,-4.84,.45,247,.34);
    }
    const corner=edge(turn(3.42,-32.98,i),turn(-3.42,-32.98,i));
    corner.panel(body,strip,0,154,-.24,7,247.7,.45);
    if(!far)for(let k=-2;k<=2;k++)corner.panel(body,sill,k*1.34,154,0,.12,247.5,.21);
    for(let j=0;j<65;j++)corner.panel(body,sill,0,start+j*step+.78,.03,6.95,1.45,.13);
    // Polished granite colonnade with a setback two-storey glass wall.
    p(base,lobby,0,12,-2.4,49,24,.21);
    for(let j=-2;j<=2;j++){
      const u=9.65*j;
      p(base,stone,u,11.5,-.75,2.05,23,2.23);
      p(base,stone,u,1.5,-.65,2.38,3,2.6);
      if(!far)for(let k=-2;k<=2;k++)p(base,bronze,u+k*1.8,11.6,-2.24,.11,23,.19);
    }
    for(const y of [5.68,11.46,17.22,22.6])p(base,sill,0,y,-2.19,48,.24,.24);
    p(base,stone,0,26.67,-.33,48.6,7.74,1.62);
    for(const y of [22.88,23.7,26.4,29.4,30.5])p(base,sill,0,y,.56,48.6,.19,.22);
    const a=point(-24.13,0,19.31,i),b=point(24.13,0,19.31,(i+2)%3);
    const end=edge([b[0],b[2]],[a[0],a[2]]);
    end.panel(base,sky,0,15.25,-.52,end.w,30.5,.85);
    for(const dx of [-.45,.45])end.panel(base,stone,dx*end.w,14.8,.17,1.5,29.6,1.32);
    for(const h of [5.7,11.5,17.2,22.9,29.5])end.panel(base,silver,0,h,.02,end.w,.55,.3);
  }
  // Convex cap and tripod, with short setbacks under the raking glass.
  slab(roof,shadow,belt,277.52,.3);
  for(let k=0;k<6;k++){
    const poly=section(21.7-k*.86,17.15-k*.57);
    ring(poly,({panel,w})=>{
      panel(roof,k%2?sky:strip,0,279.5+k*3.25,0,w,3.3,.22);
      panel(roof,silver,0,281+k*3.25,.1,w,.58,.46);
      if(!far)for(let x=-w/2;x<w/2;x+=1.45)panel(roof,sill,x,279.5+k*3.25,.18,.09,3.1,.11);
    });
    slab(roof,sill,poly,281+k*3.25,.15);
  }
  const apex=[cx,309,cz],legs=sides.map(i=>point(0,290,-28.2,i));
  for(const i of sides){
    const a=legs[i],b=legs[(i+1)%3],foot=point(0,275,-29,i);
    beam(roof,bronze,foot,a,1.65);beam(roof,bronze,a,apex,1.47);
    face(roof,sky,a,b,apex);
    face(roof,strip,a,b,point(0,278,-28.2,(i+1)%3),point(0,278,-28.2,i));
    for(let k=0;k<=6;k++){
      const t=k/6,u=a.map((v,j)=>v+(b[j]-v)*t);
      beam(roof,silver,u,apex,.24);
      if(k<4)beam(roof,silver,[a[0],289-3*k,a[2]],[b[0],289-3*k,b[2]],.7);
    }
  }
  tube(roof,shadow,cx,315.5,cz,2.45,14,2.15);
  for(let i=0;i<4;i++){
    tube(roof,led,cx,310.7+i*3.23,cz,2.55,1.82);
    tube(roof,silver,cx,311.78+i*3.23,cz,2.61,.26);
  }
  for(const i of sides)beam(roof,bronze,point(0,307,-3.06,i),point(0,323,-2.59,i),.59);
  tube(roof,silver,cx,345.5,cz,.84,57,.23);
  for(let j=0;j<8;j++)tube(roof,sill,cx,324+j*5.9,cz,.94-j*.077,.33);
  // Attached podium and the curved entrance under a glazed bridge.
  const podium=[[-42,-57],[18,-57],[4,-31],[-12,-27],[-33,11],[-42,11]];
  slab(base,stone,podium,.06,.37);slab(base,sill,podium,29.54,.91);
  ring(podium,({w,panel})=>{
    panel(base,lobby,0,15,-.23,w,29,.32);
    const n=Math.ceil(w/2.55);
    for(let k=0;k<n;k++)panel(base,silver,w*(k/n-.5),15,0,.16,29,.21);
    for(let k=1;k<=8;k++)panel(base,sill,0,k*3.68,0,w,.115,.17);
  });
  const portal=edge([4,-31],[18,-57]);
  const p=portal.panel;
  p(base,shadow,0,7.1,.15,14.4,14,.45);
  for(let i=-1;i<=1;i++){
    p(base,led,4*i,2.45,.41,3.9,4.53,.18);
    p(base,clear,4*i,2.46,.63,3.9,4.72,.14);
    for(const s of [-1,1])p(base,bronze,4*i+s*1.86,2.4,.84,.15,4.7,.16);
  }
  for(let i=-8;i<8;i++){
    const arc=t=>portal.pt(6.5*Math.sin(t*pi/22),0,.6+4*Math.cos(t*pi/22));
    const a=arc(i),b=arc(i+1),{w,panel}=edge([a[0],a[2]],[b[0],b[2]]);
    panel(base,clear,0,9.1,0,w,8.9,.08);panel(base,bronze,w/2,9.1,0,.1,8.9,.1);
    for(const h of [4.7,8.85,13.5])panel(base,bronze,0,h,.04,w+.04,.17,.13);
  }
  for(const sign of [-1,1])p(base,stone,sign*7.15,7.6,.85,1.95,15,2.46);
  p(base,stone,0,14.7,1.8,16.6,1.82,4.3);
  p(base,silver,0,15.76,1.8,17,.32,4.8);
  slab(ground,soffit,[[-43,-58],[22,-58],[60,-30],[61,-18],[33,31],[-31,32],[-44,14]],-.16,.22);
  walk(ground,[[24.77,18.87],[51.6,33.15],[76,46.64]],6,5,stone,sill,silver);
  walk(ground,[[-43.8,29.44],[-26.86,18.87]],6,5,stone,sill,silver);
  // East fountain and red bedding. Dimensions outside the mapped basin are estimates.
  const water=mat(0x97c8d2,.22,.14),foam=mat(0xdaf6f9,.37,.03),red=mat(0xc1272e),green=mat(0x415725);
  const x=49.7,z=-24.55;
  tube(ground,stone,x,.45,z,6.27,.82,6.27,56);
  tube(ground,water,x,.88,z,5.74,.1,5.74,52);
  for(let i=0;i<4;i++){
    tube(ground,foam,x,1.2+i*.6,z,4.24-i, .62,3.58-i,44);
    tube(ground,silver,x,1.55+i*.6,z,3.64-i,.1,3.64-i,44);
  }
  const rnd=hk.rng(1992);
  for(let i=0;i<62;i++){
    const a=i*pi*2/62,dx=Math.cos(a),dz=Math.sin(a);
    box(ground,green,x+dx*6.8,.43,z+dz*6.8,.94,.66,1.36,-a);
    if(!far)for(let j=0;j<11;j++)tube(ground,red,x+dx*6.8+rnd()-.5,.8+rnd()*.18,z+dz*6.8+rnd()-.5,.097,.16,.15,6);
  }
  hk.masonry(soffit,1.3,.85,1);
  for(const [tx,tz] of [[39,-42],[30,-46],[23,-49],[54,-12],[48,-6]]){
    tube(ground,stone,tx,.47,tz,1.76,.88,1.76);
    tree(ground,tx,.93,tz,7+rnd()*2);
  }
  for(const [px,pz] of [[39,26],[64,40],[-38,26]]){
    tube(ground,stone,px,2.78,pz,.61,5.56,.68);
    box(ground,stone,px,5.28,pz,1,.65,4.82,-.48);
  }
  if(!far){
    for(let j=0;j<68;j++){
      const a=j*pi/34;
      for(let k=0;k<4;k++){
        const pos=t=>[x+Math.cos(a)*(1+t),3.48-.15*t*t,z+Math.sin(a)*(1+t)];
        beam(ground,j%3?water:foam,pos(k),pos(k+1),.087);
      }
    }
    for(let j=-7;j<=7;j++){
      p(base,bronze,j*.83,2.38,.87,.057,4.56,.095);
      p(base,strip,j*.83,1.09,.85,.72,2,.11);
    }
    for(let j=-3;j<=3;j++)p(base,bronze,j*1.63,2.15,1,.067,1.3,.065);
    for(const side of [-1,1])p(base,led,side*6.92,3.2,2.16,.36,1.66,.26);
  }
  return done({
    orbit:{target:[-1,179,7],theta:-2.17,phi:1.29,span:416,frameWidth:175},
    east:{target:[0,123,0],theta:2.1,phi:1.74,distance:218,fieldOfView:72},
    crown:{target:[-1,299,7],theta:-2.25,phi:1.28,span:82,frameWidth:96},
    bands:{target:[-1,316,7],theta:2.32,phi:1.45,distance:29,fieldOfView:39,mobile:{distance:32}},
    glass:{target:[16,160,-3],theta:2.26,phi:1.98,distance:39,fieldOfView:61},
    entrance:{target:[10,7,-42],theta:1,phi:1.71,distance:24,fieldOfView:51,mobile:{distance:39}},
    garden:{target:[43,5,-21],theta:2.17,phi:1.6,distance:27,fieldOfView:56,mobile:{distance:36}},
    bridge:{target:[30,9,20],theta:1.57,phi:1.25,distance:65,fieldOfView:45,mobile:{distance:87}},
    plan:{target:[0,155,0],theta:.1,phi:.085,span:142,frameWidth:144}
  });
};
