// China Building at the chamfered corner of Queen's Road Central.
// Long elevation has horizontal bands. The narrow end has a vertical grille.
window.buildChinaBuilding=detail=>{
  const k=window.queensRoadParts("chinabuilding",detail,1977);
  const {T,hk,far,glass,mat,metal,slab,box,beam,ring,rect,body,base,ground,roof,
    iron,steel,coal,shadow,brass,shop,warm,aluminium,granite,concrete,limestone,
    letters,arcade,rise,wall,crown,equipment,parapet,camera,done}=k;
  const casing=far?null:window.ChinaCasing(T);
  const gold=metal(0xae9463),green=metal(0x395249),charcoal=metal(0x27262b);
  const onyx=mat(0x222127),stone=mat(0xc5bbb0),screen=mat(0x435770);
  hk.masonry(onyx,.76,.631,1);hk.masonry(stone,1.609,.618,1);
  const panes=[0x2e474a,0x455859,0x47585c].map((c,i)=>glass("jade"+i,c,.259,88,1.49));
  const plot=[[-9.9,24.183],[12.393,24.183],[12.393,-24.21],[-12.367,-24.21],[-12.367,21.716]];
  const edges=[];
  slab(ground,k.paving,[[-10.87,27.064],[12.547,27.064],[12.547,-26.062],[-15.098,-26.062],[-15.098,22.754]],-.198,.327);
  slab(base,onyx,plot,6.099,6.821);
  box(base,coal,2.412,3.05,-4.743,19.09,6.104,36.514);
  ring(plot,(e,i)=>{
    edges.push(e);
    const {panel:p,w}=e,l=w/2;
    if(i===0){
      arcade(e,-l,2.731,6.116,onyx,3.491,1);
      arcade(e,9.846,l,6.116,onyx,2.63,2);
      rise(e,6.268,6.291,4.091,7.36,2,iron);
      for(const s of [-1,1])p(base,gold,6.268+s*3.473,3.392,.056,.483,6.781,.751);
      p(base,iron,6.268,5.829,.519,7.258,.704,1.673);
      letters(e,"華人行   CHINA BUILDING",6.268,5.832,1.386,5.664,.576);
      for(let i=0;i<5;i++){
        p(base,coal,6.268,6.011+i*.426,-1.347*i,6.64,.162,1.401);
        if(!far)for(let j=-2;j<=2;j++)p(base,warm,6.268+j*1.191,5.919+i*.426,-1.347*i,.097,.053,.097);
      }
    }else if(i===3){
      arcade(e,-l,-5.681,6.119,onyx,4.429,1);
      arcade(e,1.459,l,6.119,onyx,4.116,1);
    }else if(i===1)p(base,onyx,0,3.128,-.285,w,6.181,.523);
    else arcade(e,-l,l,6.121,onyx,3.898,2);
    p(base,onyx,0,6.142,.556,w+.095,.349,1.638);
    for(const y of [6.353,12.788])p(base,steel,0,y,.237,w+.141,.104,.693);
    if(i===0||i===3||i===4){
      p(base,iron,0,9.578,.195,w,5.992,.371);
      p(base,screen,0,9.576,.405,w-.327,5.627,.079);
      if(!far){
        // Abstract changing display. No third-party artwork.
        const n=Math.floor(w/.183);
        for(let j=0;j<n;j++){
          const x=w*((j+.5)/n-.5),h=1.771+Math.sin(x*.743)+Math.cos(x*2.437)*.483;
          p(base,j%4===1?gold:green,x,6.86+h/2,.463,w/n-.018,h,.07);
        }
        for(let j=0;j<21;j++)p(base,coal,0,7.026+.245*j,.508,w-.216,.009,.021);
      }
    }
  });
  const [pedder,,,road]=edges;
  // Queen's Road shopping arcade, visible through the black stone portal.
  const p=road.panel,u=-2.11;
  p(base,onyx,u,5.484,.383,7.546,1.406,.952);
  letters(road,"華 人 行",u,5.748,.914,3.592,.675,"#f5e6d4");
  letters(road,"CHINA BUILDING",u,5.199,.915,4.421,.462,"#dfdbce");
  p(base,limestone,u,.171,-3.956,7.014,.121,8.37);
  p(base,onyx,u,4.765,-3.986,7.143,.239,8.298);
  for(const s of [-1,1]){
    p(base,onyx,u+s*3.351,2.436,-3.269,.54,4.956,7.496);
    p(base,shop,u+s*3.038,2.187,-3.89,.118,3.658,7.747);
    p(base,brass,u+s*2.983,3.939,-3.882,.083,.099,7.764);
    for(let i=0;i<8;i++){
      p(base,steel,u+s*2.978,2.283,-i*.923,.078,3.873,.041);
      p(base,warm,u+s*1.551,4.616,-i*.923,.149,.072,.139);
      p(base,steel,u+s*2.639,.255,-i*.923,.042,.038,.933);
    }
  }
  for(const [x,label,color] of [[6.295,"TUDOR",onyx],[12.316,"ROLEX",green],[18.95,"周 大 福",granite]]){
    p(base,color,x,5.406,.307,6.026,1.107,.673);
    letters(road,label,x,5.388,.699,4.26,.765,"#f1dda6","Georgia");
  }
  const plate=rect(24.181,47.988),b=12.996,dy=3.351,top=b+21*dy;
  slab(body,panes[0],plate,b-.101,21*dy+.123);
  ring(plate,(e,i)=>{
    wall(e,b,dy,21,i%2?27:13,panes,aluminium,i===0||i===2?casing:null,i%2?.472:.164);
    const q=e.panel;
    if(i%2)for(let j=0;j<21;j++){
      const y=b+j*dy;
      q(body,iron,0,y+.413,.101,e.w,.172,.196);
      q(body,steel,0,y+.069,.112,e.w,.089,.237);
    }
    for(const s of [-1,1]){
      q(body,aluminium,s*(e.w-.289)*.5,b+10.5*dy,.186,.571,21*dy,.423);
      q(body,gold,s*(e.w-.31)*.5,b+10.5*dy,.401,.121,21*dy,.047);
    }
  });
  slab(roof,concrete,plate,top,.129);
  parapet(plate,top,aluminium,.88);
  crown(rect(18.072,36.31,.067,-.814),top,4.39,steel,.683);
  equipment(1.72,11.013,top+.051,9.791,7.1,3.001,2);
  equipment(.976,-5.281,top+.051,11.021,15.03,3.012,3);
  hk.contact(ground,0,.143,0,37,62,.637);
  return done({
    orbit:{target:[0,42,0],theta:-.817,phi:1.245,span:113,frameWidth:112},
    detail:camera(pedder,6.691,52.612,0,12.322,.696,1.84,47),
    entrance:camera(road,u,3.257,.237,10.3,-.241,1.731,49),
    street:camera(pedder,6.172,4.424,.291,11.188,.297,1.779,52),
    roof:{target:[0,81,0],theta:.967,phi:.503,span:46,frameWidth:69},
    reverse:camera(road,11.043,17.178,.526,27.665,.731,1.927,61)
  });
};
