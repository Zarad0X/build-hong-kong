// Alexandra House. The tower is aligned to the west edge of the plot.
// Short ends have two strips of glazing, the long faces have three.
window.buildAlexandra=detail=>{
  const k=window.makeCentralParts("alexandra",detail,1976);
  const {T,hk,far,mat,glass,metal,emit,box,slab,ring,edge,rect,base,roof,body,ground,done,
    chalk,limestone,granite,steel,brass,iron,coal,aluminium,warm,shop,rng,sides,shadow,
    court,entry,arcade,letters,landing,parapet,equipment,camera}=k;
  const fin=far?null:window.AlexandraFin(T);
  const panel=mat(0xb4a697),enamel=mat(0xf2eee3),bronze=metal(0x906844);
  const windows=[0x29282a,0x343337,0x474443,0x524e49].map((c,i)=>glass("smoke"+i,c,.179,124,1.54));
  hk.masonry(panel,1.561,.73,1);hk.masonry(enamel,1.37,1.68,1);
  const plot=[[-16.57,-41.23],[-16.48,41.9],[-6.2,42.4],[38,9.3],[-3.2,-44.2],[-7.5,-41.7]];
  const sidesOf=[];
  court(plot,14.09,panel,2.11,1.94);
  slab(base,limestone,plot,5.39,8.46);
  ring(plot,(e,i)=>{
    const {panel:p,w}=e,a=w/2;
    sidesOf.push(e);
    const u=i===1?0:i===3?11.1:null;
    if(u!==null){
      if(i===3){
        arcade(e,-a,-22.49,5.49,coal);
        entry(e,-20.08,4.82,4.383,"H    中環  CENTRAL",iron);
        p(base,granite,-20.08,4.883,-.07,4.82,1.013,.44);
        arcade(e,-17.67,u-5.13,5.49,coal);
      }else arcade(e,-a,u-5.13,5.49,coal);
      entry(e,u,10.26,5.49,"ALEXANDRA HOUSE",granite,0,"#ffedc1");
      arcade(e,u+5.13,a,5.49,coal);
    }else arcade(e,-a,a,5.49,coal);
    for(const y of [5.46,9.79,13.87]){
      p(base,iron,0,y,.206,w+.241,.214,.46);
      p(base,steel,0,y+.133,.185,w+.187,.085,.427);
    }
    p(base,coal,0,4.92,.344,w+.23,.251,1.16);
    p(base,shop,0,7.627,.063,w,3.854,.166);
    for(let j=0;j<=w/1.55;j++)p(base,bronze,j*1.55-a,7.61,.198,.088,3.98,.159);
    p(base,iron,0,10.742,.13,w,.86,.176);
    if(i===0){
      // Positions of both bridges from LANDMARK Atrium in this local frame.
      for(const x of [-36.82,23.44])landing(e,x,9.95,5.636,.91);
      for(const x of [-16.46,-5.48,5.48,16.46]){
        p(base,enamel,x,6.92,.273,1.018,13.86,.73);
        p(base,granite,x,.592,.324,1.126,1.14,.78);
      }
    }
    if(i===2)landing(e,-a+12.3,9.95,5.23,.983);
    if(i===3)landing(e,a-4.08,6.79,5.14,1.18);
  });
  const east=sidesOf[1],north=sidesOf[3],west=sidesOf[0];
  // Folded gold mesh across the illuminated shopfront.
  const xShop=-11.27;
  west.panel(base,bronze,xShop,7.032,.484,9.432,12.866,.22);
  west.panel(base,shop,xShop,3.021,.645,8.988,5.417,.189);
  for(const y of [.57,5.71,9.97,13.29])west.panel(base,warm,xShop,y,.857,9.32,.072,.126);
  for(const s of sides)west.panel(base,iron,xShop+s*4.652,7.04,.789,.221,13.77,.539);
  if(!far){
    const dx=.438,dv=.583;
    for(let j=0;j<21;j++)for(let l=0;l<13;l++){
      const u=xShop+(j-10)*dx,y=6.036+l*dv;
      const [x,v,z]=west.pt(u,y,.809);
      box(base,j%3===1?steel:bronze,x,v,z,.086,.557,.257,(j%2?.58:-.58));
      if((j+l)%3===0)west.panel(base,warm,u,y,.935,.088,.073,.043);
    }
  }
  letters(west,"BVLGARI",xShop,10.22,1.036,7.16,1.319,"#fff4cc","Georgia");
  // Double-height frame lit down its two jambs at the apex of the podium.
  const u=0;
  // South corner facing the tram bend. Glazed display split by mirrored
  // piers, ceiling strips and the stepped parapet above the doors.
  for(const s of sides){
    east.panel(base,panel,s*4.994,8.011,.531,.774,16.091,2.214);
    east.panel(base,iron,s*4.479,9.781,.931,.167,8.279,.389);
    east.panel(base,steel,s*3.761,10.891,.944,.058,6.13,.137);
  }
  if(!far)for(let i=-2;i<=2;i++){
    const a=east.pt(i*1.53-.963,11.739,1.067),b=east.pt(i*1.53+.951,13.291,1.067);
    k.beam(base,warm,a,b,.102);
    east.panel(base,brass,1.53*i,7.943,.979,1.278,.97,.21);
  }
  east.panel(base,coal,0,6.382,1.032,9.06,1.664,.363);
  letters(east,"ALEXANDRA HOUSE",0,6.389,1.247,6.778,.816);
  east.panel(base,panel,0,15.782,.437,11.27,.849,2.342);
  east.panel(base,shop,u,9.43,.5,10.41,7.78,.284);
  for(const s of sides){
    east.panel(base,limestone,u+s*5.222,7.752,.785,.694,15.36,1.66);
    east.panel(base,warm,u+s*4.83,7.877,1.323,.075,14.84,.15);
  }
  east.panel(base,panel,u,15.047,.633,11.104,.798,2.11);
  east.panel(base,warm,u,14.565,.992,9.89,.095,.217);
  for(let i=-3;i<=3;i++)east.panel(base,bronze,u+i*1.47,10.133,.721,.083,8.588,.182);
  east.panel(base,brass,u,13.953,.88,9.113,.125,.824);
  const plan=[[10.3,15.9],[10.3,21.67],[-10.3,21.67],[-10.3,15.9],[-16.1,15.9],[-16.1,-15.9],
    [-10.3,-15.9],[-10.3,-21.67],[10.3,-21.67],[10.3,-15.9],[16.1,-15.9],[16.1,15.9]];
  const bottom=14.05,dy=3.39,rows=32,top=bottom+dy*rows;
  slab(body,windows[0],plan,bottom,dy*rows);
  const walls=[];
  ring(plan,(e,i)=>{
    const {panel:p,w}=e;
    if(w<7){
      if(far)p(body,enamel,0,(top+bottom)/2,.147,w+.48,top-bottom,.493);
      return;
    }
    walls.push(e);
    const n=w>25?3:2;
    for(let j=0;j<rows;j++){
      const y=bottom+dy*j;
      p(body,panel,0,y+.746,.105,w,1.489,.327);
      p(body,coal,0,y+1.519,.216,w,.093,.105);
      if(far)continue;
      p(body,aluminium,0,y+.082,.28,w,.072,.122);
      p(body,iron,0,y+3.259,.051,w,.172,.133);
      for(let t=0;t<n*6;t++){
        const dx=w/(n*6),u=dx*(t+.5)-w/2;
        p(body,windows[Math.floor(rng()*4)],u,y+2.361,.037,dx-.057,1.604,.053);
        if(rng()<.193)p(body,steel,u,y+2.944,.084,dx-.199,.317,.057);
      }
    }
    if(!far)for(let t=1;t<n*6;t++)p(body,iron,w*(t/(n*6)-.5),(top+bottom)/2,.113,.076,top-bottom,.095);
    for(let j=0;j<=n;j++){
      const u=w*(j/n-.5);
      p(body,enamel,u,(top+bottom)/2+.506,.288,.957,top-bottom+1.012,.751);
      if(!far)for(const s of sides)p(body,aluminium,u+s*.453,(top+bottom)/2,.68,.048,top-bottom,.073);
    }
    p(roof,panel,0,top+.428,.144,w,.855,.413);
  });
  for(let i=0;i<4&&!far;i++){
    const a=i*Math.PI/2,x=i===0||i===1?10.3:-10.3,z=i===0||i===3?15.9:-15.9;
    for(let j=0;j<rows;j++)emit(body,enamel,fin,x,bottom+dy*j,z,1,dy/3.396,1,a);
  }
  slab(roof,k.concrete,plan,top,.14);
  parapet(plan,top+.11,chalk,1.09);
  equipment(-2,3,top+.19,12,8,.695,3);
  equipment(4,-6,top+.19,6,5,.72,2);
  for(const s of sides)for(let j=0;j<3;j++)box(roof,steel,s*7.09,top+.39,j*1.23+7,5.76,.384,.414);
  hk.contact(ground,2,.14,0,68,104,.58);
  return done({
    orbit:{target:[2,56,0],theta:-.676,phi:1.24,span:144,frameWidth:131},
    detail:{target:[10,86,16],theta:.824,phi:1.811,distance:29,fieldOfView:48},
    entrance:camera(east,u,7,.54,17,.368,1.751),
    street:camera(west,-6.34,7.26,.39,28,.637,1.713,59),
    roof:{target:[0,120,0],theta:-.925,phi:.696,span:38,frameWidth:66},
    reverse:camera(north,11.1,5.133,.122,18,.547,1.711)
  });
};
