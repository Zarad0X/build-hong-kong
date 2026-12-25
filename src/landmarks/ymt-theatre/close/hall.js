// Yau Ma Tei Theatre, long sides, roof and back: smooth pilasters with properly-positioned gooseneck wall lamps,
// deep recessed side doors without extra hoods (01.jpg), detailed Cantonese opera posters, ridge ventilators,
// projecting SW annex with HVAC ducts, narrower translucent south glass gable with visible interior steel trusses,
// sill-mounted floodlights on continuous brackets (zero floating rods!), near-square south louver & recessed SW door.
window.ymtHall=L=>{
  const {kit,m,D,B,P,operaPoster}=L,{T,pi,emit,tube,beam,face,body,base,roof}=kit,{C,XW,XE,ZF,ZB,ZS,PIL,ry,gable:G,IN}=D,{tW,tE,tS,uW,uE,uS}=D.frames;
  const lamp=window.ymtSconceLamp(T),vent=window.ymtRidgeVent(T);
  // Gooseneck wall sconce lamps mounted cleanly on every smooth projecting pilaster face at poster-top height (y = 3.92 m per 01.jpg & 33.jpg).
  for(const z of PIL){
    if(z<17){
      emit(body,m.grey,lamp,XW+.01,3.92,z,1,1,1,pi/2);tube(body,m.bulb,XW+.60,3.735,z,.075,.03,.05,12);
      emit(body,m.grey,lamp,XE-.01,3.92,z,1,1,1,-pi/2);tube(body,m.bulb,XE-.60,3.735,z,.075,.03,.05,12);
    }
    // Crisp smooth pilaster capital necking block right below entablature & subtle base cap so every pilaster reads unmistakably in 01.jpg!
    P(tW,body,m.trim,uW(z)-.47,uW(z)+.47,5.28,5.40,-IN,.045);
    P(tW,body,m.trim,uW(z)-.46,uW(z)+.46,.60,.68,-IN,.035);
    P(tE,body,m.trim,uE(z)-.47,uE(z)+.47,5.28,5.40,-IN,.045);
    P(tE,body,m.trim,uE(z)-.46,uE(z)+.46,.60,.68,-IN,.035);
  }
  for(const z of D.VENTS){emit(roof,m.black,vent,C,ry(C)+.02,z,.96,.96,.96,0);}
  // Doors (01.jpg): authentic ~0.92 m deep recessed square doorway alcoves (0.58 m behind bay wall) — NO extra classical hoods!
  for(const[e,u,list]of[[tW,uW,D.doorsW],[tE,uE,D.doorsE]])for(const[z,w,y0,y1,kind]of list){
    const c=u(z);if(kind==="link")continue;
    const t=-.92,n=kind==="exit"?1:2;
    // Recessed concrete alcove floor threshold + deep shadowed ceiling soffit + crisp door perimeter frame inside the alcove (01.jpg).
    P(e,base,m.stepStone,c-w/2,c+w/2,0,.04,t,-IN+.02);
    P(e,base,m.dark,c-w/2,c+w/2,y1-.03,y1,t,-IN-.02);
    for(const s of[-1,1])P(e,base,m.plinth,c+s*(w/2-.015)-.015,c+s*(w/2-.015)+.015,.04,.60,t,-IN);
    P(e,base,m.black,c-w/2,c+w/2,y1-.06,y1,t,t+.03);
    for(const s of[-1,1])P(e,base,m.black,c+s*(w/2-.025)-.025,c+s*(w/2-.025)+.025,y0,y1,t,t+.03);
    if(n===2)P(e,base,m.black,c-.008,c+.008,y0,y1,t,t+.010);
    for(const s of n===2?[-1,1]:[0]){const x=c+s*w/4,h=w/n/2-.10;
      for(const[a,b]of kind==="load"?[[.16,1.7],[1.85,3.45]]:[[.14,1.05],[1.2,2.38]]){P(e,base,m.trim,x-h,x+h,a,a+.025,t,t+.012);P(e,base,m.trim,x-h,x+h,b-.025,b,t,t+.012);for(const q of[-1,1])P(e,base,m.trim,x+q*h-.012,x+q*h+.012,a,b,t,t+.012);}
      P(e,base,m.steel,x-(s||1)*(h-.05)-.02,x-(s||1)*(h-.05)+.02,.98,1.22,t,t+.05);}
    for(const y of[.3,y1/2,y1-.3])for(const s of[-1,1])P(e,base,m.steel,c+s*(w/2-.03)-.02,c+s*(w/2-.03)+.02,y-.07,y+.07,t,t+.02);
  }
  // Three large high-detail Cantonese opera graphic posters on Reclamation Street (01.jpg & April 2023 photo).
  operaPoster(tW,uW(10.25),2.72,2.85,2.95,"recNorth",-IN+.06);
  operaPoster(tW,uW(-2.62),2.72,2.85,2.95,"recMid",-IN+.06);
  operaPoster(tW,uW(-15.4),2.72,2.60,2.95,"recSouth",-IN+.06);
  // Louvre strip under the eaves & small wall boxes.
  for(const e of[tW,tE])for(let i=0;i<48;i++){const a=e===tW?uW(ZF)+.7:uE(ZB)+.7,x=a+i*.705;P(e,body,m.dark,x,x+.50,6.65,6.76,-.13,-.112);}
  for(const[z,y]of[[13.3,3.35],[-6.85,3.35],[-14.7,.95]])P(tW,body,m.black,uW(z)-.12,uW(z)+.12,y-.1,y+.1,-IN,-IN+.03);

  // Back wall (06.jpg, 08.jpg): near-square recessed south louver with central vertical mullion, deeply recessed SW steel door,
  // floodlights cleanly mounted on south glass gable bottom sill with continuous L-brackets (zero floating diagonal bars!).
  const g=[uS(29.15),uS(27.50)],gMid=(g[0]+g[1])/2;
  P(tS,base,m.dark,g[0],g[1],.74,2.34,-.34,-.26);
  for(let i=0;i<18;i++)P(tS,base,m.black,g[0],g[1],.78+i*.084,.815+i*.084,-.22,-.08);
  // Prominent central vertical mullion & perimeter frame splitting the near-square louver into two halves (06.jpg).
  P(tS,base,m.black,gMid-.035,gMid+.035,.74,2.34,-.24,-.03);
  for(const ux of[g[0],g[1]])P(tS,base,m.black,ux-.03,ux+.03,.74,2.34,-.24,-.03);
  for(const uy of[.74,2.34])P(tS,base,m.black,g[0]-.03,g[1]+.03,uy-.03,uy+.03,-.24,-.03);
  // Small east back wall vent.
  const x=uS(13.6);P(tS,base,m.dark,x-.2,x+.2,2.95,3.35,0,.012);for(let i=0;i<6;i++)P(tS,base,m.greyDoor,x-.2,x+.2,2.97+i*.064,3.0+i*.064,0,.04);
  // Deeply recessed SW corner metal door inside pierced west return wall (06.jpg).
  B(base,m.greyDoor,XW-.34,XW-.28,.02,2.16,-21.02,-20.05);
  B(base,m.steel,XW-.29,XW-.25,.02,2.18,-21.02,-20.97);B(base,m.steel,XW-.29,XW-.25,.02,2.18,-20.10,-20.05);B(base,m.steel,XW-.29,XW-.25,2.13,2.18,-21.02,-20.05);
  B(base,m.dark,XW-.28,XW-.272,1.24,1.64,-20.64,-20.44);B(base,m.steel,XW-.28,XW-.22,1.0,1.2,-20.86,-20.83);
  // Two black floodlights mounted directly on the bottom sill of the south glass gable with continuous curved metal brackets (08.jpg, 06.jpg).
  for(const q of[2.55,-2.55]){
    const px=C+q;
    // Continuous wall/sill base plate + curved horizontal & upward bracket arm joining cleanly to lamp housing (zero disconnected bars!).
    B(body,m.black,px-.07,px+.07,5.32,5.48,G.GZ-.12,G.GZ+.02);
    beam(body,m.black,[px,5.40,G.GZ-.05],[px,5.38,ZS-.32],.036);
    beam(body,m.black,[px,5.38,ZS-.32],[px,5.60,ZS-.38],.036);
    B(body,m.black,px-.16,px+.16,5.52,5.84,ZS-.48,ZS-.32);
    B(body,m.led,px-.13,px+.13,5.56,5.80,ZS-.32,ZS-.312);
  }
  // SW corner rooftop silver galvanized HVAC ductwork, plant enclosure & rooftop guardrails (06.jpg!).
  B(roof,m.trim,C+5.5,C+8.9,5.06,6.18,-20.05,-18.0);
  B(roof,m.steel,C+5.2,C+8.4,6.22,7.15,-19.8,-18.25); // prominent silver galvanized rooftop HVAC duct trunk
  B(roof,m.steel,C+6.2,C+7.2,7.15,7.85,-19.1,-18.25); // vertical duct riser into hall gable
  for(const z of[-19.95,-19.1,-18.2])beam(roof,m.steel,[XW+.08,6.26,z],[XW+.08,7.18,z],.03);
  beam(roof,m.steel,[XW+.08,7.18,-19.95],[XW+.08,7.18,-18.15],.03);
  beam(roof,m.steel,[XW+.08,6.74,-19.95],[XW+.08,6.74,-18.15],.025);
  B(roof,m.greyDoor,C-7.6,C-5.6,5.06,6.35,-20.4,-18.6);

  // Translucent south triangular glass gable + sloped roof deck over gable bay + visible interior steel roof trusses behind the glass (06.jpg!).
  B(roof,m.southGlass,C-G.GW,C+G.GW,G.GY,G.GE,G.GZ-.01,G.GZ+.01);
  face(roof,m.southGlass,[C-G.GW,G.GE,G.GZ],[C+G.GW,G.GE,G.GZ],[C,G.GP,G.GZ]);
  // Sloped grey metal roof sheets capping the south glass gable prism back to main gable ZB so interior trusses stay cleanly inside!
  for(const s of[-1,1]){
    const q=[[C,G.GP+.04,G.GZ-.04],[C,G.GP+.04,ZB],[C+s*(G.GW+.06),G.GE+.02,ZB],[C+s*(G.GW+.06),G.GE+.02,G.GZ-.04]];
    face(roof,m.grey,...(s>0?[q[3],q[2],q[1],q[0]]:q));
  }
  const top=u=>G.GE+(G.GP-G.GE)*(1-Math.abs(u)/G.GW);
  for(let i=1;i<6;i++){const u=-G.GW+2*G.GW*i/6;B(roof,m.grey,C+u-.035,C+u+.035,G.GY,top(u),G.GZ-.06,G.GZ+.05);}
  for(const y of[5.36,6.38,7.40,8.45,9.65,10.90]){const w=y<G.GE?G.GW:G.GW*(G.GP-y)/(G.GP-G.GE);B(roof,m.grey,C-w,C+w,y-.035,y+.035,G.GZ-.06,G.GZ+.05);}
  // Visible interior structural steel roof trusses tucked cleanly inside the glazed gable prism (3 bays).
  for(const z of[G.GZ+.45,-20.1,-19.0]){
    beam(roof,m.black,[C-G.GW+.08,G.GE-.08,z],[C+G.GW-.08,G.GE-.08,z],.085,.09);
    beam(roof,m.black,[C,G.GE-.08,z],[C,G.GP-.16,z],.085,.09);
    for(const s of[-1,1]){
      beam(roof,m.black,[C,G.GP-.14,z],[C+s*(G.GW-.08),G.GE-.08,z],.09,.10);
      const qx=C+s*(G.GW-.08)*.50,qy=(G.GE-.08+G.GP-.14)*.50;
      beam(roof,m.black,[qx,G.GE-.08,z],[qx,qy,z],.065,.07);
      beam(roof,m.black,[C,G.GE-.08,z],[qx,qy,z],.055,.065);
      beam(roof,m.black,[qx,G.GE-.08,z],[C+s*(G.GW-.08)*.25,G.GE-.08+(G.GP-G.GE-.06)*.75,z],.055,.065);
      beam(roof,m.black,[C+s*(G.GW-.08)*.50,G.GY,z],[C+s*(G.GW-.08)*.50,G.GE-.08,z],.075,.085);
    }
  }
  for(const s of[-1,1])for(const frac of[.33,.66])beam(roof,m.black,[C+s*(G.GW-.08)*frac,G.GP-.16-(G.GP-G.GE-.06)*frac,G.GZ+.15],[C+s*(G.GW-.08)*frac,G.GP-.16-(G.GP-G.GE-.06)*frac,ZB],.065,.075);
  B(roof,m.steel,C-3.4,C+3.4,5.06,7.1,-20.2,-18.5);tube(roof,m.steel,C-1.3,7.8,-19.3,.38,1.5,.38,18);tube(roof,m.steel,C+1.7,7.7,-19.3,.38,1.3,.38,18);
  // White guard hoop at the ridge end.
  const q=(a,b)=>beam(roof,m.white,a,b,.035);for(const dx of[-.35,.35]){q([C+dx,D.RIDGE-.8,ZB+.2],[C+dx,D.RIDGE+.7,ZB+.2]);q([C+dx,D.RIDGE+.7,ZB+.2],[C+dx,D.RIDGE+.7,ZB+1.1]);q([C+dx,D.RIDGE+.7,ZB+1.1],[C+dx,D.RIDGE-.9,ZB+1.1]);}for(const y of[D.RIDGE,D.RIDGE+.7])q([C-.35,y,ZB+.2],[C+.35,y,ZB+.2]);
  return{};
};
