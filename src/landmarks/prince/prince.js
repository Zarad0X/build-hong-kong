// Prince's Building. The outer window banks stop below the two end towers.
// Datums from OSM parts 1323550621–25. Local +X faces Statue Square.
window.buildPrince=detail=>{
  const k=window.makeCentralParts("prince",detail,1965);
  const {T,hk,far,mat,glass,metal,emit,box,slab,ring,edge,rect,base,roof,body,ground,done,
    chalk,limestone,granite,steel,brass,iron,coal,aluminium,warm,shop,rng,sides,
    court,entry,arcade,letters,landing,parapet,equipment,camera}=k;
  const reveal=far?null:window.PrinceReveal(T);
  const pearl=mat(0xe5dbca),bone=mat(0xf0ede1),umber=metal(0x906345);
  const glazing=[0x2c3233,0x394346,0x444a49,0x525252].map((c,i)=>glass("bay"+i,c,.157,84,2.41));
  hk.masonry(pearl,1.44,.81,1);
  const plot=rect(54.32,70.68),sidesOf=[];
  court(plot,15.63,limestone,2.19,2.79);
  slab(base,limestone,plot,5.01,10.52);
  ring(plot,(e,i)=>{
    sidesOf.push(e);
    const {panel:p,w}=e,l=w/2;
    const u=[.91,3.36,4.35,3.49][i];
    arcade(e,-l,u-4.51,5.06,coal,4.58,1);
    arcade(e,u+4.51,l,5.06,coal,4.58,1);
    entry(e,u,9.02,5.07,"PRINCE’S BUILDING",granite);
    for(const y of [5.18,9.93,14.67])p(base,aluminium,0,y,.16,w+.17,.14,.38);
    p(base,iron,0,5,.302,w+.31,.17,1.02);
    if(i===2)landing(e,9.72,8.23,5.81,2.71);
    if(i===3)landing(e,6.18,9.95);
    if(i===0){
      letters(e,"PRINCE’S",18.82,13.763,.247,7.4,1.61,"#463d35","Georgia");
      letters(e,"BUILDING",18.82,12.632,.247,7.7,1.55,"#463d35","Georgia");
      letters(e,"太 子 大 廈",18.82,11.366,.247,5.77,1.38,"#463d35");
    }
    if(i===1||i===2){
      // Dark return and backlit stone panels frame the glazed corner.
      const a=i===1?l-9:-l+9;
      p(base,bone,a,10.37,.24,17.98,10.168,.422);
      p(base,coal,a+(i===1?7.65:-7.65),10.39,.47,2.754,10.336,.249);
      if(i===1)letters(e,"CHANEL",a,10.41,.624,7.4,1.043,"#29252a");
      if(!far)for(let j=-6;j<=6;j++)p(base,steel,a+j*1.121,10.39,.46,.026,10.104,.047);
    }
    if(!far)for(let j=0;j<Math.floor(w/3.4);j++){
      const a=-l+j*3.4+1.59;
      p(base,steel,a,15.623,.239,.08,.67,.533);
      p(base,iron,a,15.907,.452,.416,.144,.279);
    }
  });
  const east=sidesOf[1],south=sidesOf[0];
  // The bronze screen is in front of three glazed levels, open at pavement level.
  for(const [e,x,w] of [[east,-19.1,30.98],[south,20.45,13.1]]){
    const p=e.panel;
    p(base,shop,x,10.233,.299,w,10.208,.45);
    for(let j=0;j<=3;j++){
      const y=5.164+j*3.431;
      p(base,umber,x,y,.563,w+.18,.288,.928);
      p(base,warm,x,y-.142,.892,w-.095,.043,.178);
    }
    const n=Math.round(w/(far?1.34:.43));
    for(let j=0;j<=n;j++){
      const u=x+w*(j/n-.5);
      p(base,umber,u,10.311,.863,.102,10.288,.551);
      if(!far)p(base,brass,u,10.31,1.148,.039,10.21,.049);
    }
  }
  letters(east,"HERMÈS",-9.03,14.47,1.244,6.31,1.02,"#fff4df","Georgia");
  const wall=rect(37.78,61.81,0,-.21);
  slab(body,glazing[0],wall,15.57,56.46);
  const pitch=2.696;
  function grid(e,count,rows){
    const {panel:p,w}=e,dx=w/count;
    for(let j=0;j<rows;j++){
      const b=15.63+j*pitch;
      if(far){p(body,pearl,0,b+.381,.272,w,.85,.61);continue;}
      for(let i=0;i<count;i++){
        const u=dx*(i+.5-count/2),v=b+1.427;
        emit(body,pearl,reveal,...e.pt(u,b,.018),dx/2.4,pitch/2.72,1,e.r);
        p(body,glazing[Math.floor(rng()*4)],u,v,.061,dx*.794,1.96,.103);
        p(body,iron,u,b+1.209,.156,dx*.72,.058,.087);
        p(body,steel,u,b+.638,.19,dx*.725,.048,.119);
        if(rng()<.42){
          const drop=.16+rng()*.55;
          p(body,concreteBlind,u,b+2.237-drop*.5,.14,dx*.664,drop,.036);
        }
      }
    }
    if(far)for(let j=0;j<=count;j++)p(body,pearl,w*(j/count-.5),15.63+rows*pitch/2,.237,.506,rows*pitch,.676);
  }
  const concreteBlind=mat(0x807968);
  ring(wall,(e,i)=>{
    const n=i%2?25:16;
    grid(e,n,21);
    for(const s of sides){
      const width=i%2?4.52:2.73;
      e.panel(body,chalk,s*(e.w-width)/2,43.94,.498,width,56.65,.365);
      e.panel(body,bone,s*(e.w-.172)/2,44,.404,.484,56.76,.741);
    }
    e.panel(roof,bone,0,72.229,.161,e.w+.497,.41,.677);
  });
  for(const s of sides){
    const x=s*21.392;
    box(body,coal,s*20.05,39.86,0,2.676,48.46,48.29);
    const e=edge([x,24.144*s],[x,-24.144*s]);
    grid(e,19,18);
    for(const t of sides){
      box(body,pearl,s*20.428,39.89,t*24.19,2.87,48.55,.313);
      box(body,bone,s*21.84,39.89,t*24.18,.355,48.55,.57);
    }
    e.panel(body,pearl,0,64.179,.014,48.78,.64,1.26);
  }
  slab(roof,limestone,wall,72,.287);
  box(roof,chalk,0,73.56,-.22,34.83,2.86,58.84);
  const crown=rect(24.73,48.86,0,-.25);
  slab(roof,iron,crown,74.96,7.66);
  ring(crown,({panel:p,w})=>{
    const n=Math.round(w/2.441);
    for(let j=0;j<n;j++){
      const x=(j+.5-n/2)*w/n;
      p(roof,bone,x,79.407,.281,w/n*.641,8.817,.637);
      if(!far)for(const s of sides)p(roof,aluminium,x+s*w/n*.293,79.4,.62,.055,8.661,.132);
    }
    if(!far)for(let j=0;j<17;j++)p(roof,steel,0,75.33+j*.41,.11,w,.073,.114);
  });
  parapet(wall,72.19,chalk,.629);parapet(crown,82.61,steel,.57);
  equipment(0,-8,82.65,12,8,.67,3);
  equipment(0,6,82.65,11,9,.55,2);
  hk.contact(ground,0,.129,0,78,102,.61);
  return done({
    orbit:{target:[0,38,0],theta:1.038,phi:1.218,span:104,frameWidth:122},
    detail:camera(edge([21.4,24],[21.4,-24]),11,49,.3,15,.56,1.69),
    entrance:camera(east,3.36,3.92,.3,12,.33,1.675),
    street:camera(east,-18.6,7.81,.3,19,-.36,1.78),
    roof:{target:[0,75,0],theta:1.17,phi:.921,span:43,frameWidth:85},
    reverse:camera(sidesOf[2],9.72,7.98,.7,24,.554,1.634)
  });
};
