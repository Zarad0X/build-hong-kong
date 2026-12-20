// Central Building. The corner of Queen's Road and Pedder is local -X,-Z.
window.buildCentralBuilding=detail=>{
  const k=window.queensRoadParts("centralbuilding",detail,1960);
  const {T,hk,far,metal,mat,glass,box,tube,face,emit,beam,ring,slab,rect,base,body,ground,roof,done,
    iron,steel,coal,concrete,shop,warm,limestone,letters,entry,arcade,landing,camera,wall,parapet,equipment,sides}=k;
  const cap=far?null:window.CentralBow(T);
  const bronze=metal(0x705338),jet=metal(0x181e23),oxide=metal(0x487464),shade=mat(0x573c28);
  const sea=glass("hood",0x477773,.285,6,1.38);
  const panes=[0x253741,0x2d434e,0x253f52].map((c,i)=>glass("cobalt"+i,c,.442,74,1.774));
  const outline=[[-21.739,20.74],[21.443,20.74],[21.443,-20.73],[-20.116,-20.73],[-21.739,-19.165]];
  const edges=[];
  slab(ground,k.paving,[[-24.11,22.287],[21.733,22.287],[21.733,-23.861],[-22.232,-23.861],[-24.11,-21.297]],-.173,.297);
  slab(base,coal,rect(36.8,36.88),.102,10.108);
  slab(base,shop,outline,5.899,4.648);
  ring(outline,(e,i)=>{
    edges.push(e);
    const {w,panel:p}=e,l=w/2;
    if(i===4){
      const u=1.491;
      arcade(e,-l,u-3.781,5.963,jet,4.352,2);
      entry(e,u,7.562,5.996,"CENTRAL BUILDING",bronze);
      arcade(e,u+3.781,l,5.963,jet,3.804,2);
      p(base,bronze,u,5.994,1.018,8.013,.267,2.513);
      letters(e,"中 建 大 廈",u,6.664,.233,4.43,.766);
      landing(e,12.634,6.05,5.664,1.401);
    }else if(i===2){
      const u=-7.323;
      arcade(e,-l,u-4.386,5.962,jet,3.018,1);
      entry(e,u,8.772,5.964,"CENTRAL BUILDING",jet);
      arcade(e,u+4.386,l,5.962,jet,4.033,1);
    }else if(i===0){
      arcade(e,-l,l,5.952,jet,4.11,2);
      landing(e,16.31,6.05,5.651,.733);
    }else p(base,jet,0,3.094,-.246,w,6.046,.519);
    p(base,jet,0,5.967,.08,w+.104,.246,.43);
    p(base,jet,0,10.418,.153,w+.214,.326,.412);
    for(let j=0;j<Math.round(w/1.473);j++)p(base,jet,-l+j*1.473,8.125,.077,.067,4.421,.136);
  });
  const [,,street,corner,queens]=edges;
  // Folded metal storefront around the corner. Bronze veins span two facets.
  for(const [e,u,w] of [[corner,0,corner.w],[street,street.w/2-5.032,10.064],[queens,-queens.w/2+5.113,10.226]]){
    const {panel:p,pt}=e;
    p(base,shade,u,3.785,.335,w,3.957,.494);
    p(base,shop,u,1.957,.169,w,3.542,.374);
    p(base,bronze,u,3.473,.387,w,.259,.557);
    if(w>5)letters(e,"AUDEMARS PIGUET",u,4.41,.692,7.217,.884,"#ffe3ac","Georgia");
    for(let j=0;j<w/.926;j++){
      const x=u-w/2+j*.926;
      p(base,bronze,x,1.94,.514,.137,3.634,.311);
      p(base,warm,x+.12,3.288,.542,.027,.344,.032);
    }
    if(!far)for(let j=0;j<w/.169;j++)p(base,bronze,u-w/2+j*.169,4.576,.593,.037,2.168,.057);
  }
  // Light-green segmental canopies, with a rolled end profile and actual
  // underside. Keep the abutment at the skybridge free.
  function canopy(e,u,n,step){
    const {panel:p,pt}=e;
    for(let j=0;j<n;j++){
      const x=u+j*step,y=5.91,scale=step/3.601;
      const pos=(a,d)=>pt(x+3.31*scale*Math.cos(a),y-2.91+3.47*Math.sin(a),d);
      const m=far?8:32;
      for(let l=0;l<m;l++){
        const a=Math.PI/2+(l/m-.5)*1.15,b=a+1.15/m;
        face(base,sea,pos(a,-.049),pos(b,-.049),pos(b,2.238),pos(a,2.238));
        if(!far&&l%8===0)beam(base,oxide,pos(a,0),pos(a,2.251),.055);
      }
      if(!far){
        emit(base,oxide,cap,...pt(x,y,2.238),scale,1,1,e.r);
        emit(base,oxide,cap,...pt(x,y,.619),scale,1,.49,e.r);
        beam(base,steel,pt(x,y+.522,2.112),pt(x,y+2.511,.072),.048);
        p(base,warm,x,y+.448,1.051,1.199,.063,.146);
      }
      p(base,oxide,x-step*.499,y-.061,1.18,.115,.176,2.38);
    }
  }
  canopy(street,street.w/2-38.1,11,3.606);
  canopy(queens,-queens.w/2+1.761,8,3.579);
  canopy(corner,0,1,corner.w);
  // Deep floor band above the podium, then a fine mirror grid with a
  // narrow black corner post. Use the same panel rhythm at the returns.
  const b=10.587,n=17,pitch=3.589,top=b+n*pitch;
  slab(body,panes[0],outline,b-.077,n*pitch+.076);
  ring(outline,(e,i)=>{
    wall(e,b,pitch,n,i===3?1:Math.round(e.w/1.817),panes,jet,null,.089,true);
    if(i===3)e.panel(body,jet,0,b+pitch*n/2,.074,.543,pitch*n,.218);
    for(const s of sides)e.panel(body,jet,s*(e.w-.135)/2,b+pitch*n/2,.125,.213,pitch*n,.214);
  });
  slab(roof,concrete,outline,top,.16);
  parapet(outline,top+.079,jet,1.574);
  const court=rect(13.34,13.6,-2.735,-1.045);
  slab(roof,coal,court,top+.163,.15);
  parapet(court,top+.175,concrete,.727);
  for(const s of sides){
    equipment(s*11.92,1.977,top+.18,4.711,20.487,2.392,1);
    for(let i=0;i<3;i++)box(roof,steel,s*(15.06+.47*i),top+.489,.131,.328,.416,24.093);
  }
  equipment(-.321,-14.449,top+.177,23.241,5.49,3.372,3);
  equipment(-.942,15.579,top+.177,20.802,6.517,2.423,3);
  hk.contact(ground,0,.132,0,61,61,.678);
  return done({
    orbit:{target:[0,34,0],theta:-2.341,phi:1.277,span:101,frameWidth:105},
    detail:camera(street,13.13,5.8,1.751,8.46,-.598,1.822,48),
    entrance:camera(queens,1.49,4.067,0,13.632,.451,1.721,53),
    street:camera(corner,0,4.636,.73,18.23,.188,1.694,54),
    roof:{target:[0,68,0],theta:-1.142,phi:.512,span:56,frameWidth:77},
    reverse:camera(queens,12.217,7.115,.853,17.12,-.469,1.734,51)
  });
};
