// The Landmark before the current retail refit. +X faces Pedder Street.
// Dimensions in the shared podium frame. See studio/landmarks/landmark.md.
window.buildLandmark=detail=>{
  const kit=window.makeLandmarkParts("landmark",detail);
  const {T,hk,far,box,tube,beam,face,slab,edge,ring,mat,metal,glass,gallery,body,roof,ground,base,done}=kit;
  const stone=mat(0xd8cfbb),sand=mat(0xb4a792),ivory=mat(0xe9e2ce),brown=metal(0x756454),brass=metal(0xb2986c);
  const trim=metal(0x808b91),steel=metal(0x9babae),slate=mat(0x373838),paving=mat(0xb3a792),pearl=mat(0xe3daca);
  const cool=glass("office",0x28363b,.26,160,2.8),blue=glass("york",0x445869,.49,96,1.45),shop=glass("arcade",0x46352c,.14,17,2.6);
  const sky=glass("sky",0x88a6ac,.42,27,3.1),mirrors=glass("bridge",0x515e64,.47,13,1.6);
  const light=mat(0xf9e4b5,.51,.04,{emissive:0xe9b977,emissiveIntensity:.42});
  hk.masonry(stone,1.32,.88);hk.masonry(paving,1.51,.84);hk.masonry(pearl,2.1,1.1);
  const outline=[[-3.2,-72.1],[-3.2,-25.4],[-44.7,-25.4],[-44.7,25.1],[-43,38.6],[-43,72.6],[-13.4,72.6],[-13.4,36.4],[48.6,36.4],[48.5,-72.1]];
  const gloucester=[[6.1,-57],[45.9,-56.5],[45.4,-17.2],[5.3,-17.9]];
  const edinburgh=[[.9,26.1],[-39.1,25.5],[-38.5,-14.7],[1.5,-14]];
  const york=[[-43,36.4],[-13.4,36.4],[-13.4,72.6],[-43,72.6]];
  slab(ground,paving,outline.map(([x,z])=>[x*1.064,z*1.044]),-.24,.36);
  // Podium shell leaves a real opening through the roof above the court.
  slab(base,pearl,outline,.13,.16);
  for(const [x,z,w,d] of [[-19.6,5.5,42,43],[22,-43,39,49],[-28,54,27,32]])box(base,slate,x,10,z,w,19.6,d);
  for(const [x,z,w,d] of [[22.65,-43.05,51.7,58.1],[-20,5.5,44,61.8],[25.3,31.2,46.6,10.4],[45.25,6,6.5,40],[-28.2,54.5,29.6,36.2]])
    box(roof,sand,x,19.5,z,w,.95,d);
  const vitrine=glass("window",0x96806a,.22,5.7,2.39);
  if(!far)Object.assign(vitrine,{transparent:true,opacity:.33,depthWrite:false});
  const diffuser=metal(0xc6c5b6,.16),silver=metal(0xb5b5ae,.18);
  const rnd=hk.rng(5771);
  ring(outline,({w,panel:p,pt,r},side)=>{
    const n=Math.ceil(w/3.6),dx=w/n;
    p(base,shop,0,9.98,-.07,w,19.5,.21);
    p(base,slate,0,.48,.06,w,.56,.3);
    for(let i=0;i<n;i++){
      const x=(i+.5)*dx-w/2;
      p(base,i%3===0?stone:brass,x-dx/2,9.48,.12,i%3===0?.53:.105,18.92,.47);
      p(base,steel,x,5.4,.076,.067,10.11,.17);
      if(!far){
        const f=i%3===1;
        p(base,f?brown:sand,x,2.81,.065,dx-.28,4.76,.13);
        p(base,shop,x,2.83,.164,dx-.51,4.36,.094);
        p(base,light,x,4.81,.386,dx-.66,.06,.25);
        if(f){
          p(base,brass,x,2.77,.249,.056,4.29,.1);
          for(const a of [-1,1])p(base,brass,x+a*.15,1.56,.32,.044,1.15,.089);
        }else{
          p(base,pearl,x,1.02,.396,dx-.6,.67,.58);
          p(base,brown,x,2.96,.267,dx-.84,3.07,.09);
          for(const a of [-1,1]){
            p(base,brass,x+a*(dx/2-.29),2.83,.46,.068,4.36,.67);
            p(base,ivory,x+a*.59,1.52,.434,.62,.38,.29);
          }
          p(base,vitrine,x,2.86,.775,dx-.52,4.43,.048);
        }
      }
    }
    for(const h of [5.58,10.94,15.35,19.65])p(base,stone,0,h,.18,w+.19,.59,.78);
    p(base,mirrors,0,15.41,.07,w,7.74,.31);
    for(let i=0;i<=n;i++)p(base,steel,i*dx-w/2,15.52,.27,.083,7.81,.16);
    p(roof,stone,0,20.07,.04,w,.69,.42);
    if(side!==8&&side!==9)return;
    const span=side===8?36:25.2,start=side===8?w/2-span:-w/2;
    // Layered metal screen wrapping the north-east shop corner.
    p(base,slate,start+span/2,8.92,.48,span,8.27,.61);
    const m=far?12:Math.round(span/.49);
    for(let i=0;i<m;i++){
      const x=start+span*(i+.5)/m;
      for(let j=0;j<(far?1:9);j++){
        const h=8.2/(far?1:9);
        p(base,[silver,trim,diffuser,silver,diffuser,diffuser][Math.floor(rnd()*6)],x,4.85+(j+.5)*h,.83,span/m-.018,h-.018,.09);
      }
    }
    if(!far){
      for(let k=0;k<m*3;k++)p(base,silver,start+span*(k+.5)/(m*3),8.92,.892,.024,8.18,.045);
      p(base,light,start+span/2,4.68,2.19,span,.058,.12);
      p(base,trim,start+span/2,13.09,.66,span,.12,1.06);
    }
    p(base,steel,start+span/2,4.77,1.4,span,.19,2.78);
    if(!far)hk.lettering(base,"LOUIS VUITTON",14.6,1.55,...pt(start+span*.5,9.2,.94),r,"#211f1b");
  });
  box(base,silver,48.87,8.95,-72.44,.96,8.23,.98);
  box(base,steel,49.52,4.77,-73.1,3.24,.19,3.24);
  const door=edge([48.57,1.9],[48.57,-14.1]);
  door.panel(base,slate,0,5.26,.47,16,10.3,.68);
  for(let j=-2;j<=2;j++){
    const x=j*2.79;
    door.panel(base,mirrors,x,4.8,.94,2.69,8.9,.23);
    for(const s of [-1,1])door.panel(base,brass,x+s*.15,1.71,1.14,.058,1.33,.1);
  }
  door.panel(base,brass,0,5.06,1.8,16,.21,3.58);
  if(!far)hk.lettering(base,"L A N D M A R K",12,1.28,...door.pt(0,7.37,1.22),door.r,"#ffeabe");

  function offices(poly,count,hotel){
    const dy=136/count;
    slab(body,cool,poly,19.8,137);
    ring(poly,({panel:p,w})=>{
      const n=14,dx=w/n;
      for(let i=0;i<=n;i++){
        const x=i*dx-w/2;
        p(body,stone,x,88,.31,i===0||i===n?1.14:.466,136.4,.84);
        if(!far)p(body,sand,x+.216,88,.28,.091,136.1,.95);
      }
      for(let j=0;j<count;j++){
        const y=20+dy*j;
        p(body,stone,0,y,.29,w+.56,.78,.88);
        if(!far){
          p(body,sand,0,y+.43,.28,w,.107,.96);
          for(let k=0;k<n;k++){
            const x=(k+.5)*dx-w/2;
            p(body,brown,x,y+dy*.52,.118,.067,dy-.6,.21);
            if(rnd()<.39)p(body,slate,x,y+dy*.77,.059,dx-.5,.49,.091);
            if(hotel&&j<10)p(body,brass,x,y+1.13,.255,dx-.48,.091,.13);
          }
        }
      }
      p(roof,ivory,0,156.46,.17,w+.97,.93,1.11);
      p(roof,slate,0,157.46,.15,w,1.11,.42);
      for(let j=0;j<n*2;j++)p(roof,stone,(j/n/2-.5)*w,157.5,.34,.12,1.25,.34);
      p(roof,stone,0,158.49,.12,w+.76,1,1.1);
    });
    slab(roof,sand,poly,156.7,.47);
  }
  offices(gloucester,40,false);offices(edinburgh,39,true);
  // Recessed transfer floor over York House's retail base.
  slab(body,blue,york,19.9,10.36);
  slab(body,slate,[[-39,40],[-17,40],[-17,69],[-39,69]],30,5);
  slab(body,blue,york,34.4,57.6);
  ring(york,({panel:p,w})=>{
    for(let j=0;j<6;j++)p(body,steel,w*(j/5-.5)*.87,32.13,-1.57,.61,5.25,.83);
    for(let j=0;j<=14;j++){
      p(body,steel,0,34.51+j*4,.12,w+.14,.23,.27);
      p(body,slate,0,35+j*4,.055,w,.71,.14);
    }
    const n=Math.ceil(w/1.48);
    for(let j=0;j<=n;j++)p(body,steel,(j/n-.5)*w,63,.12,.116,57.85,.36);
    p(roof,steel,0,91.56,.12,w+.38,.84,.4);
    for(const h of [22,26,30])p(base,brass,0,h,.13,w+.1,.29,.34);
    if(!far)for(let j=0;j<n;j++)p(base,brass,(j/n-.5)*w,24.62,.16,.11,10.42,.19);
  });
  // Two enclosed links to Alexandra House. The district supplies the far abutments.
  for(const [a,b] of [[[48.5,-24.1],[73.4,-24.8]],[[48.6,35.1],[72.3,35.5]]])
    gallery(ground,a,b,9.95,4.46,stone,steel,mirrors);
  if(far||hk.atlas)window.buildPedderFrontages(kit,true);
  const inside=detail!=="map"&&detail!=="mapExterior"&&detail!=="district";
  const skylight=inside?mat(0xb7d9e6,.34,.09,{transparent:true,opacity:.55,depthWrite:false,side:T.DoubleSide}):sky;
  const lid=(i,j)=>[2+5*i,20.22+(4-Math.abs(i-4))*.71,-14+5*j];
  for(let j=0;j<=8;j++)for(let i=0;i<=8;i++){
    if(i<8)beam(roof,ivory,lid(i,j),lid(i+1,j),.26,.34);
    if(j<8)beam(roof,ivory,lid(i,j),lid(i,j+1),.19);
    if(i<8&&j<8){
      face(roof,skylight,lid(i,j),lid(i+1,j),lid(i+1,j+1),lid(i,j+1));
      beam(roof,ivory,lid(i,j),lid(i+1,j+1),.114);
      if(!far){
        beam(roof,ivory,[2+i*5,18.86,-14+5*j],[7+i*5,18.86,-14+5*j],.17);
        beam(roof,ivory,[2+i*5,18.86,-14+5*j],lid(i+1,j),.112);
        beam(roof,ivory,[2+i*5,18.86,-14+5*j],lid(i,j),.12);
      }
    }
  }
  if(inside){
    const interior=mat(0x644839,.37,.19),tile=mat(0xd9cbb7),pool=mat(0x223737,.25,.16),jet=mat(0xcbe7df);
    hk.masonry(tile,.88,.88);
    box(base,tile,22,.31,6,40,.14,40);
    ring([[2,-14],[2,26],[42,26],[42,-14]],({panel:p,w})=>{
      p(base,interior,0,10,0,w,20,.11);
      for(let j=0;j<4;j++){
        const y=.47+j*4.57;
        p(base,pearl,0,y,-1.4,w,.37,3.3);
        p(base,light,0,y-.23,-2.89,w,.088,.23);
        for(let k=-5;k<=5;k++){
          const x=k*3.54;
          p(base,brass,x,y+2.31,-.23,.27,4.59,.59);
          p(base,sand,x+1.7,y+2.31,-.19,2.99,3.63,.13);
          p(base,interior,x+1.7,y+1.91,-.33,2.62,2.88,.15);
          for(const a of [-1,1]){
            p(base,brass,x+1.7+a*.79,y+1.9,-.435,.055,2.8,.072);
            for(const h of [.87,1.69,2.43])p(base,light,x+1.7+a*1.05,y+h,-.47,.43,.045,.16);
          }
          p(base,light,x+1.7,y+3.42,-.41,2.63,.092,.12);
          if(j)p(base,brass,x,y+.67,-3,.068,1.13,.09);
        }
        if(j){
          p(base,brass,0,y+1.19,-3,w,.079,.1);
          p(base,steel,0,y+.45,-3,w,.074,.068);
        }
      }
    });
    for(const [r,y,h,m] of [[5.5,.57,.39,slate],[5.26,.78,.08,pool],[2.32,.92,.28,brown],[2.21,1.06,.1,pool],[1.3,1.17,.24,brass]])tube(base,m,22,y,6,r,h,r,96);
    for(let i=0;i<32;i++){
      const a=Math.PI*i/16;
      tube(base,jet,22+3.59*Math.sin(a),1.035,6+3.59*Math.cos(a),.057,.49,.023,8);
    }
    for(const s of [-1,1]){
      for(let j=0;j<32;j++)box(base,brown,22+j*.29-5,.54+j*.143,6+s*10,.33,.21,2.8);
      for(const t of [-1,1]){
        beam(base,brass,[17,1.54,6+s*10+t*1.39],[26.28,6.13,6+s*10+t*1.39],.13);
        beam(base,sand,[17,.51,6+s*10+t*1.49],[26.28,5.1,6+s*10+t*1.49],.28);
      }
      for(let i=0;i<22;i++){
        const x=26.41+i*.59;
        for(const a of [-1,1])box(base,brass,x,5.71,6+s*10+a*1.51,.048,1.1,.04);
      }
      for(const a of [-1,1])box(base,brass,32.74,6.21,6+s*10+a*1.51,13.17,.08,.075);
      box(base,pearl,30.6,5.04,6+s*10,8.7,.32,3.3);
      box(base,pearl,36.8,5.04,6+s*10,5.12,.32,3.3);
    }
  }
  return done({
    orbit:{target:[0,71,0],theta:1.11,phi:1.19,span:224,frameWidth:235},
    corner:{target:[43,9,-65],theta:2.43,phi:1.68,distance:33,fieldOfView:49,mobile:{distance:39,fieldOfView:65}},
    bridges:{target:[50,11,2],theta:1.06,phi:1.19,span:66,frameWidth:112},
    atrium:{target:[22,6,6],theta:.43,phi:1.27,distance:17,fieldOfView:74},
    skylight:{target:[22,17,6],theta:-.5,phi:2.23,distance:17,fieldOfView:78},
    stone:{target:[44,63,-52],theta:2.02,phi:1.99,distance:19,fieldOfView:47},
    york:{target:[-25,42,52],theta:.55,phi:1.69,distance:85,fieldOfView:68},
    top:{target:[0,60,0],theta:-.32,phi:.32,span:240,frameWidth:238}
  });
};
