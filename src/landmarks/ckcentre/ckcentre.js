// Queen's Road Central. West-facing entrance and garden on the raised terrace.
window.buildCKCentre=detail=>{
  const {hk,far,box,tube,beam,oval,slab,ring,mat,metal,glass,tree,body,roof,ground,base,done}=window.makeLandmarkParts("ckcentre",detail);
  const steel=metal(0xb0bbc0,.59),trim=metal(0x7a868b),dark=mat(0x222b30),grille=metal(0x515b5f);
  const panes=[0x5b7989,0x526d80,0x49697a].map((v,i)=>glass("unit"+i,v,.57,283,1.52));
  const lobby=glass("lobby",0x365968,.27,16,1.5),floor=mat(0x97918b),stone=mat(0xccc5b9),pale=mat(0xe3dfd3);
  const lawn=mat(0x627941),leaves=mat(0x446139),hedge=mat(0x6d8339),bed=mat(0x73454b);
  hk.masonry(stone,1.32,.8,1);hk.masonry(floor,1.54,.78);hk.masonry(pale,1,1.7);
  const poly=[[-23.76,23.71],[23.76,23.71],[23.76,-23.71],[-23.76,-23.71]];
  const deck=[[-80,-17.4],[-76.8,25.7],[27.2,25.6],[34.4,24.3],[38.6,16.8],[40.7,8.3],[39.5,-2.5],[32.4,-15.6],[22.6,-26.9],[-5.5,-46.6],[-25.1,-57.1],[-40,-65],[-46.9,-31.3]];
  slab(ground,floor,deck,-.4,.49);
  const clear=glass("entry",0x73909c,.34,13,1.46);
  if(!far)Object.assign(clear,{transparent:true,opacity:.43,depthWrite:false});
  const gold=mat(0xf5e4b6,.5,.05,{emissive:0xfce4b0,emissiveIntensity:.63});
  const rand=hk.rng(2012);
  // Four stainless curtain grids, paired mechanical belts and recessed head.
  const y0=13.2,dy=4.13,n=63,top=y0+n*dy;
  box(body,dark,0,(top+y0)/2,0,47.37,top-y0,47.28);
  ring(poly,({panel:p,w,pt},side)=>{
    const pitch=w/32;
    for(let k=0;k<n;k++){
      const y=y0+k*dy,vent=k===20||k===21||k===42||k===43;
      if(vent){
        p(body,dark,0,y+dy/2,.029,w,dy,.19);
        for(let j=0;j<(far?4:19);j++)p(body,grille,0,y+(j+.5)*dy/(far?4:19),.122,w,.089,.23);
        for(let j=1;j<16;j++)p(body,trim,(j-8)*pitch*2,y+dy/2,.18,.15,dy,.28);
      }else{
        p(body,panes[side%2],0,y+dy/2,0,w,dy,.12);
        if(!far)for(let j=0;j<32;j++){
          const x=(j-15.5)*pitch;
          if(rand()<.34)p(body,panes[1+Math.floor(rand()*2)],x,y+2.3,.068,pitch-.05,3.43,.028);
          if(rand()<.16){
            const drop=.26+rand()*1.12;
            p(body,panes[2],x,y+dy-.23-drop*.5,.098,pitch-.1,drop,.026);
          }
          if(j%2===0)p(body,trim,x-pitch/2,y+2,.108,.062,dy,.14);
        }
        p(body,panes[2],0,y+.41,.11,w,.7,.047);
      }
      p(body,steel,0,y,.19,w+.39,.23,.38);
      if(!far){
        p(body,trim,0,y+.78,.159,w,.075,.146);
        p(body,steel,0,y-.24,.151,w,.05,.17);
        for(let j=-7;j<=7;j++)p(body,steel,j*2*pitch,y,.37,.161,.17,.12);
      }
    }
    for(let j=-16;j<=16;j++){
      const x=pitch*j,main=j%2===0;
      if(!far||main)for(const [a,b] of [[0,20],[22,42],[44,63]]){
        p(body,main?steel:trim,x,y0+(a+b)*dy/2,main?.217:.113,main?.115:.057,(b-a)*dy,main?.234:.13);
      }
      if(j<16){
        const [u,,v]=pt(x,0,.165);
        if(!far&&j===-16)tube(body,steel,u,(top+y0)/2,v,.22,top-y0);
      }
    }
    p(roof,steel,0,top,.12,w+.43,.4,.44);
    p(roof,grille,0,277.93,0,w,8.97,.26);
    for(let j=0;j<=(far?16:96);j++)p(roof,trim,w*(j/(far?16:96)-.5),278,.21,.14,8.86,.23);
    for(const y of [274.2,278.24,282.75])p(roof,steel,0,y,.13,w+.51,.44,.48);
    // Polished entrance columns and a second interior layer visible through the foyer.
    p(base,side===3?clear:lobby,0,6.47,-1.93,w-3.1,12.93,.18);
    p(base,steel,0,12.83,-.72,w,.63,2.9);
    for(let j=-15;j<=15;j++){
      const x=pitch*j;
      p(base,steel,x,6.5,-1.78,.093,12.89,.19);
      if(j%5===0){
        const [a,,b]=pt(x,0,-.57);
        tube(base,steel,a,6.5,b,.559,12.94);
        tube(base,trim,a,.52,b,.621,.9);
        if(!far)for(const h of [1.3,5,8.7,12.35])tube(base,trim,a,h,b,.566,.062);
      }
    }
    for(let j=1;j<5;j++)p(base,trim,0,2.61*j,-1.81,w-3.42,.109,.22);
    if(side===3){
      if(!far){
        p(base,stone,0,6.38,-6.53,w-6,12.6,.26);
        for(let i=-6;i<=6;i++){
          const x=i*2.94;
          p(base,lobby,x,3.14,-6.32,2.71,5.77,.17);
          p(base,steel,x,6.24,-6.12,.18,12.02,.52);
          p(base,gold,x,5.83,-5.93,2.46,.082,.089);
          p(base,gold,x,5.89,-3.91,.108,.084,3.91);
          p(base,trim,x,6.05,1.13,.05,.073,7.29);
        }
        for(let j=-10;j<=8;j++)p(base,gold,j*1.42,5.838,3.31,.113,.084,.113);
      }
      p(base,steel,-2.65,6.03,1.51,33.3,.32,6.97);
      for(let j=-11;j<=11;j++){
        const x=j*1.44-2.65;
        p(base,trim,x,6.28,1.46,.125,.36,7.04);
        beam(base,steel,pt(x,6.35,4.92),pt(x,8.7,-1.48),.045);
      }
      for(let j=-2;j<=2;j++){
        const x=j*3.11-2.65;
        for(const s of [-1,1])p(base,trim,x+s*1.476,2.26,-1.24,.154,4.45,.86);
        p(base,steel,x,4.46,-1.24,3.06,.34,.86);
        p(base,clear,x,2.13,-.76,2.84,4.07,.14);
        for(const s of [-1,1])p(base,steel,x+s*.134,1.37,-.57,.048,1.08,.111);
        p(base,steel,x,2.13,-.68,.059,4.14,.07);
      }
    }
  });
  // Standing seams behind the perimeter screen. Plant layout is unverified.
  for(let i=-15;i<=15;i++)box(roof,grille,i*1.48,282.57,0,.044,.04,47);
  box(roof,trim,0,282.46,0,47.5,.21,47.4);
  ring(poly,({panel:p,w})=>p(roof,steel,0,282.88,0,w,.24,.48));
  box(base,floor,0,.11,0,47.4,.16,47.4);
  box(base,dark,0,6,0,34,12,34);
  // Linear sign wall facing the lay-by. Narrow metal trims return at the gates.
  box(base,pale,-44.7,3.89,1,1.92,7.81,47);
  box(base,stone,-44.7,7.92,1,2.11,.33,47.3);
  for(const y of [.43,1.87,3.9,7.42])box(base,trim,-43.64,y,1,.21,.135,47);
  if(!far)hk.lettering(base,"C H E U N G    K O N G    C E N T E R",23.8,1.53,-43.49,2.98,4,Math.PI/2,"#494946","Arial");
  box(base,dark,-43.55,2.27,-15.2,.33,4.47,5.65);
  box(base,steel,-43.27,4.69,-15.2,.72,.29,6.01);
  for(const [x,y,z,l] of [[-42.5,.37,4.96,31],[-44.6,8.2,1,46]]){
    box(base,stone,x,y,z,2.37,.56,l);
    for(let j=0;j<l;j++){
      const a=z+j-l/2+.5;
      oval(base,j%3?leaves:hedge,x,y+.61,a,1.12,.65,.89);
      if(!far)oval(base,j%4?hedge:bed,x+.73,y+.51,a,.56,.37,.63);
    }
  }
  // Transition to the garden at the south-west corner of the plot.
  slab(ground,lawn,[[-79.9,-17.32],[-76.73,25.61],[-45.59,24.54],[-46.72,-23.83]],.08,7.96);
  box(ground,stone,-60.1,8.1,1,4.47,.17,40,-.03);
  for(let i=0;i<28;i++){
    const x=(i%2?-76:-56)+rand()*7,z=-15+rand()*37;
    tree(ground,x,8.05,z,4.5+rand()*6);
  }
  for(let j=0;j<8;j++)box(ground,stone,-34.55,.125,-20+j*5,17,.083,.105);
  return done({
    orbit:{target:[-13,131,0],theta:2.42,phi:1.29,span:337,frameWidth:191},
    grid:{target:[20,169,-23],theta:2.54,phi:1.91,distance:27,fieldOfView:50},
    vent:{target:[-21,101,-23],theta:-2.33,phi:1.71,distance:31,fieldOfView:48},
    entry:{target:[-22,5,-3],theta:-1.16,phi:1.67,distance:18,fieldOfView:45},
    drive:{target:[-33,4,1],theta:3.04,phi:1.54,distance:35,fieldOfView:46},
    wall:{target:[-43.6,3.12,4],theta:1.38,phi:1.56,distance:17.5,fieldOfView:51,mobile:{theta:1.57,distance:19,fieldOfView:85}},
    park:{target:[-53,8,1],theta:-.67,phi:.87,span:78,frameWidth:96},
    crown:{target:[0,277,0],theta:2.27,phi:1.29,span:42,frameWidth:78}
  });
};
