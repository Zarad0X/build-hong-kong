// Chater House. Upper glass box, northern riser and separate podium.
window.buildChater=detail=>{
  const k=window.makeCentralParts("chater",detail,2002);
  const {T,hk,far,mat,glass,metal,box,slab,ring,edge,rect,base,roof,body,ground,done,
    chalk,limestone,granite,steel,iron,coal,aluminium,warm,shop,sides,curtain,
    court,entry,arcade,letters,landing,parapet,equipment,camera}=k;
  const returnCap=far?null:window.ChaterReturn(T);
  const chrome=metal(0x99a8af),frit=metal(0x687984);
  const clear=[0x425c6c,0x567381,0x415766].map((c,i)=>glass("silver"+i,c,.428,137,1.49));
  const buff=mat(0xd3be9e);
  hk.masonry(buff,1.731,.774,1);
  const plot=[[-36.7,24.58],[35.49,24.58],[35.49,-23.79],[-25.51,-23.79],[-39.7,20.91]];
  const walls=[];
  court(plot,14.68,buff,2.1,2.331);
  slab(base,clear[1],plot,5.63,8.93);
  ring(plot,(e,i)=>{
    const {panel:p,w}=e,a=w/2;
    walls.push(e);
    if(i===2||i===0){
      const x=i===2?9.12:6.67;
      arcade(e,-a,x-5.2,5.78,iron,3.54,2);
      entry(e,x,10.4,5.78,"CHATER HOUSE",chrome);
      arcade(e,x+5.2,a,5.78,iron,3.54,2);
    }else arcade(e,-a,a,5.78,iron,3.62,2);
    for(let j=0;j<=Math.floor(w/1.524);j++)p(base,chrome,j*1.524-a,10.02,.117,.071,8.51,.292);
    for(const h of [5.74,9.77,13.95,14.63])p(base,steel,0,h,.124,w+.117,.071,.331);
    if(i===2){
      for(let j=0;j<9;j++){
        const x=4.09+j*1.225;
        p(base,steel,x,9.123,.576,.118,7.19,1.22);
        if(!far)p(base,warm,x,9.11,1.199,.062,6.74,.067);
      }
      p(base,chrome,9.01,5.891,1.413,13.426,.316,3.081);
      p(base,iron,9.01,5.654,1.419,13.209,.163,2.948);
      for(let j=-4;j<=4;j++)p(base,warm,9+j*1.45,5.548,1.996,.881,.061,.151);
      landing(e,22.68,8.2,6.33,1.19);
    }
  });
  const [south,east,north,west,corner]=walls;
  // Stone end wall addressing the bend towards Worldwide, and ribbon of showcases.
  for(const [e,x,w] of [[south,-22.129,27.911],[west,13.92,18.99]]){
    e.panel(base,buff,x,10.49,.536,w,11.66,.94);
    const n=Math.round(w/4);
    for(let i=0;i<n;i++){
      const u=x+w*((i+.5)/n-.5);
      e.panel(base,iron,u,2.331,.28,w/n-.053,4.484,1.39);
      e.panel(base,shop,u,2.3,.981,w/n-.42,2.554,.082);
      e.panel(base,limestone,u,.552,.784,w/n-.04,.832,.635);
      if(far)continue;
      e.panel(base,warm,u,3.521,1.069,w/n-.548,.088,.116);
      e.panel(base,buff,u,1.229,1.055,w/n-.644,.249,.15);
      e.panel(base,granite,u,1.663,1.123,1.04,.575,.117);
      for(const t of sides)e.panel(base,steel,u+t*(w/n-.413)/2,2.37,1.037,.048,2.716,.105);
    }
    for(const y of [4.679,16.37])e.panel(base,iron,x,y,.554,w+.17,.163,1.114);
    if(!far)for(let j=-4;j<=4;j++)e.panel(base,limestone,x,10.49+1.264*j,1.022,w,.041,.074);
  }
  letters(south,"GIORGIO ARMANI",-22.513,13.387,1.114,17.93,2.214,"#322b25","Georgia");
  landing(south,1.61,6.79,5.52,1.412);
  landing(corner,0,6.78,4.633,1.326);
  const e=east;
  e.panel(base,chalk,0,10.122,.418,45.91,8.55,.783);
  for(let i=-20;i<=20;i++)e.panel(base,aluminium,i*1.096,10.11,.891,.12,8.478,.207);
  letters(e,"BVLGARI",4.6,9.873,1.04,12.52,1.82,"#343333","Georgia");
  // Vertical sky-lit seam divides the commercial podium from the glazing above.
  for(const t of sides)for(let i=0;i<4;i++){
    const x=-7+t*(3.83+i*.385);
    k.beam(base,iron,e.pt(x,5.8,1.083),e.pt(x+t*2.32,14.32,1.083),.149,.179);
  }
  curtain(1.32,1.84,57.67,27.38,14.71,4.236,27,1.61,clear,chrome,returnCap,.184,1.549);
  // The offset northern volume projects towards Connaught Road.
  curtain(5.62,-14.844,48.999,17.82,14.71,4.236,27,1.321,clear,chrome,returnCap,.184,1.559);
  box(body,clear[2],-21.45,71.89,-14.923,9.421,114.36,11.732);
  for(let i=0;i<27;i++)box(body,chrome,-21.45,14.82+i*4.236,-15,9.527,.154,11.81);
  // Louvered plant enclosure behind a projecting glass screen and cap.
  const top=129.082;
  equipment(3,.41,top,39,19,3.19,7);
  for(const s of sides){
    box(roof,frit,2,130.38,s*12.913,51.13,3.934,1.02);
    for(let i=0;i<11;i++)box(roof,steel,2,128.664+i*.36,s*13.483,51.11,.068,.29);
    box(roof,iron,2,132.379,s*12.398,52.87,.33,4.344);
  }
  const screen=rect(14.63,14.714,-11.412,-15.664);
  slab(roof,clear[1],screen,128.985,7.807);
  ring(screen,({w,panel:p})=>{
    for(let i=0;i<=10;i++)p(roof,chrome,w*(i/10-.5),132.66,.121,.093,8.44,.247);
    for(let i=0;i<=6;i++)p(roof,chrome,0,129.177+i*1.254,.153,w+.13,.077,.312);
  });
  const northCap=edge([28.7,-23.84],[-4.02,-23.84]);
  northCap.panel(roof,frit,0,130.05,0,32.72,4.79,.38);
  for(let i=0;i<16;i++)northCap.panel(roof,iron,0,127.881+i*.297,.19,32.65,.165,.28);
  northCap.panel(roof,steel,0,132.491,-.67,32.846,.207,2.13);
  letters(northCap,"J.P. Morgan",-6.46,130.11,.375,13.924,2.163,"#fbfaf4","Georgia");
  for(let i=0;i<6;i++)box(body,chrome,-25.39+1.411*i,71.86,-20.894,.112,114.36,.291);
  parapet(rect(54.44,25.02,1.32,1.84),top,chrome,.64);
  hk.contact(ground,1,.133,0,101,69,.71);
  return done({
    orbit:{target:[0,63,0],theta:2.424,phi:1.26,span:152,frameWidth:139},
    detail:camera(edge([-28,15.53],[30,15.53]),26.78,97,.16,29,1.041,1.814),
    entrance:camera(north,9.12,6.86,1,19,-.294,1.726),
    street:camera(south,-21.28,7.74,1.1,26,-.58,1.713,56),
    roof:{target:[0,127,-5],theta:-2.38,phi:.877,span:49,frameWidth:93},
    reverse:camera(east,2,7.55,.477,24,.49,1.73)
  });
};
