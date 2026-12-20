// Wheelock House: the office box occupies the Des Voeux Road end.
window.buildWheelock=detail=>{
  const k=window.queensRoadParts("wheelock",detail,1983);
  const {T,hk,far,mat,metal,glass,box,slab,ring,rect,base,roof,body,ground,done,wall,crown,rise,metro,
    limestone,steel,iron,coal,aluminium,warm,shop,sides,letters,arcade,parapet,equipment,camera}=k;
  const blade=far?null:window.WheelockBlade(T);
  const nickel=metal(0xbab9ae),carbon=metal(0x302e2e),black=mat(0x1d1f23),taupe=mat(0xa89e8e);
  const panes=[0x21282d,0x333436,0x272d2c].map((c,i)=>glass("smoke"+i,c,.182,96,1.47));
  hk.masonry(taupe,1.21,.65,1);hk.masonry(black,.948,.517,1);
  const outline=rect(50.04,28.91),edges=[];
  slab(ground,k.paving,rect(54.23,33.64,-.71,.552),-.194,.313);
  slab(base,black,outline,8.733,4.478);
  box(base,coal,0,4.47,-4.931,46.1,8.634,16.217);
  const u=-6.364;
  ring(outline,(e,i)=>{
    edges.push(e);
    const {panel:p,w}=e,l=w/2;
    if(!i){
      arcade(e,-l,-20.51,5.767,black,3.767,1);
      metro(e,-17.941,5.081,"D1");
      arcade(e,-15.39,u-6.427,5.767,black,3.84,2);
      arcade(e,u+6.427,l,5.767,black,3.994,1);
    }else if(i===1){
      arcade(e,-l,5.782,5.767,black,3.763,1);
      metro(e,8.994,6.42,"C");
      arcade(e,12.213,l,5.767,black);
    }else if(i===3){
      metro(e,-11.51,5.854,"D2");
      arcade(e,-8.553,l,5.767,black,3.734,1);
    }else arcade(e,-l,l,5.767,black,3.513,2);
    for(const [a,b] of i===0?[[-l,u-6.301],[u+6.301,l]]:[[-l,l]]){
      const mid=(a+b)/2,len=b-a;
      p(base,black,mid,7.383,-.112,len,3.466,.391);
      p(base,panes[1],mid,7.861,.118,len,1.799,.142);
      p(base,iron,mid,5.833,.334,len,.218,1.173);
      for(let j=0;j<len/2.3;j++)p(base,nickel,a+j*2.3,7.839,.231,.076,1.818,.14);
    }
    for(const y of [9.13,12.898])p(base,carbon,0,y,.101,w+.19,.176,.362);
    if(!far)for(let j=0;j<=w/1.64;j++)p(base,iron,j*1.64-l,11.027,.091,.036,3.372,.148);
  });
  const [street,tram,,lane]=edges,p=street.panel;
  rise(street,u,9.314,4.267,7.531,2,steel);
  for(const s of sides){
    p(base,taupe,u+s*5.62,4.578,-.437,1.834,9.088,1.883);
    p(base,steel,u+s*4.748,2.591,.387,.121,4.974,.323);
    p(base,black,u+s*4.998,1.183,.559,.321,2.13,.124);
  }
  p(base,taupe,u,7.141,-.321,11.72,3.873,1.761);
  p(base,steel,u,5.193,.477,11.439,.135,.484);
  p(base,carbon,u,6.614,.577,10.718,.035,.065);
  letters(street,"會 德 豐 大 廈",u,7.769,.615,5.97,.982,"#f7eee0");
  letters(street,"WHEELOCK HOUSE",u,6.966,.612,7.59,.792,"#f7eee0");
  for(let i=0;i<8;i++){
    const d=-.237-i*1.011,h=5.138+i*.438;
    p(base,iron,u,h,d,9.42,.161,1.034);
    if(!far)for(let j=-2;j<=2;j++)p(base,warm,u+j*1.725,h-.094,d,.133,.051,.133);
  }
  const accent=mat(0xc4382b);
  for(const [e,x,w] of [[tram,-6.976,14.836],[street,17.34,15.339]]){
    e.panel(base,coal,x,5.174,.341,w,1.073,.479);
    letters(e,"citibank",x,5.21,.626,5.218,1.328,"#f3f3f0");
    if(!far)for(let j=0;j<15;j++){
      const a=j*Math.PI/14;
      e.panel(base,accent,x-.743+.774*Math.cos(a),5.511+.227*Math.sin(a),.673,.173,.056,.044);
    }
  }
  letters(street,"交通銀行   BANK OF COMMUNICATIONS",5.873,5.163,.272,10.592,.572);
  const tower=rect(37.807,27.413,5.871,-.017),h=13.244,dy=3.688,n=22,top=h+dy*n;
  slab(body,panes[0],tower,h-.119,dy*n+.108);
  ring(tower,(e,i)=>{
    wall(e,h,dy,n,i%2?19:26,panes,nickel,blade,.207);
    for(const t of sides)e.panel(body,aluminium,t*(e.w/2-.154),h+dy*n/2,.179,.399,dy*n,.402);
  });
  const cap=rect(30.044,21.08,5.871,-.017);
  slab(roof,k.concrete,tower,top-.093,.184);
  parapet(tower,top+.092,nickel,.654);
  crown(cap,top,6.352,taupe,.691);
  equipment(4.661,4.18,top,19.732,6.893,4.052,3);
  equipment(6.228,-4.134,top,22.399,6.4,3.731,3);
  equipment(-18.35,1,13.232,7.041,11.216,1.211,2);
  hk.contact(ground,0,.131,0,66,46,.673);
  return done({
    orbit:{target:[3.78,47.56,0],theta:.677,phi:1.258,span:125,frameWidth:114},
    detail:camera(street,8.612,54,-.75,13,.794,1.814,46),
    entrance:camera(street,u,4.57,0,13,.289,1.734,54),
    street:camera(tram,-10.333,5.128,.184,19,-.694,1.706,53),
    roof:{target:[5,93,0],theta:-.606,phi:.561,span:48,frameWidth:75},
    reverse:camera(lane,-7.723,3.77,.15,12,.382,1.741,53)
  });
};
