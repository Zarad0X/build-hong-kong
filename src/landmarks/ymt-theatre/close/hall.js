// Yau Ma Tei Theatre, long sides, roof and back: hoods, doors, wall lamps, frames, ridge ventilators, the
// glazed frame at the back with its floodlights, ducts, grille and steel door.
window.ymtHall=L=>{
  const {kit,m,D,B,P,plain}=L,{T,pi,emit,tube,beam,body,base,roof}=kit,{C,XW,XE,ZF,ZB,ZS,PIL,ry,gable:G}=D,{tW,tE,tS,uW,uE,uS}=D.frames;
  const lamp=window.ymtSconceLamp(T),vent=window.ymtRidgeVent(T),IN=.25;
  for(const z of PIL){
    if(z<17){emit(body,m.grey,lamp,XW+.01,4.42,z,1,1,1,pi/2);tube(body,m.bulb,XW+.60,4.235,z,.075,.03,.05,12);}
    if(z<17){emit(body,m.grey,lamp,XE-.01,4.42,z,1,1,1,-pi/2);tube(body,m.bulb,XE-.60,4.235,z,.075,.03,.05,12);}
  }
  for(const z of D.VENTS){emit(roof,m.black,vent,C,ry(C)+.02,z,.92,.92,.92,0);}
  // Doors: hoods, frames, seams, handles.
  for(const[e,u,list]of[[tW,uW,D.doorsW],[tE,uE,D.doorsE]])for(const[z,w,y0,y1,kind]of list){
    const c=u(z);if(kind==="link")continue;
    if(kind!=="load"){P(e,body,m.trim,c-w/2-.22,c+w/2+.22,y1+.07,y1+.22,-IN,.02);P(e,body,m.trim,c-w/2-.12,c+w/2+.12,y1,y1+.07,-IN,-.08);}
    else{P(e,body,m.trim,c-w/2-.10,c+w/2+.10,y1,y1+.14,-IN,-.12);}
    const t=-IN-.33,n=kind==="exit"?1:2;
    if(n===2)P(e,base,m.black,c-.007,c+.007,y0,y1,t,t+.006);
    for(const s of n===2?[-1,1]:[0]){const x=c+s*w/4,h=w/n/2-.10;
      for(const[a,b]of kind==="load"?[[.16,1.7],[1.85,3.45]]:[[.14,1.05],[1.2,2.38]]){P(e,base,m.trim,x-h,x+h,a,a+.025,t,t+.012);P(e,base,m.trim,x-h,x+h,b-.025,b,t,t+.012);for(const q of[-1,1])P(e,base,m.trim,x+q*h-.012,x+q*h+.012,a,b,t,t+.012);}
      P(e,base,m.steel,x-(s||1)*(h-.05)-.02,x-(s||1)*(h-.05)+.02,.98,1.22,t,t+.05);}
    for(const y of[.3,y1/2,y1-.3])for(const s of[-1,1])P(e,base,m.steel,c+s*(w/2-.03)-.02,c+s*(w/2-.03)+.02,y-.07,y+.07,t,t+.02);
  }
  // Three large frames on Reclamation Street (photographs of 2023 and 2024); the posters change and are left plain.
  plain(tW,uW(10.25),2.72,2.85,2.95,"#d9d0ba","#b8ab8c",-IN+.06);plain(tW,uW(-2.62),2.72,2.85,2.95,"#d5cbb4","#a99c7f",-IN+.06);plain(tW,uW(-15.4),2.72,2.6,2.95,"#dccfae","#b99a5c",-IN+.06);
  // Louvre strip under the eaves, gutter pipes, cable tray.
  for(const e of[tW,tE])for(let i=0;i<48;i++){const a=e===tW?uW(ZF)+.7:uE(ZB)+.7,x=a+i*.705;P(e,body,m.dark,x,x+.50,6.60,6.70,-.13,-.112);}
  for(const z of[14.9,1.7,-11.0])for(const[x,s]of[[XW,1],[XE,-1]]){tube(body,m.trim,x-s*.17,3.0,z+.55,.045,5.0,.045,10);}
  for(const[z,y]of[[13.3,3.35],[-6.85,3.35],[-14.7,.95]])P(tW,body,m.black,uW(z)-.12,uW(z)+.12,y-.1,y+.1,-IN,-IN+.03);

  // Back wall: louvred grille, vent, steel door, two floodlights on brackets, ducts on the roof.
  const g=[uS(29.6),uS(26.25)];
  P(tS,base,m.dark,g[0],g[1],.78,2.38,-.30,-.24);
  for(let i=0;i<20;i++)P(tS,base,m.black,g[0],g[1],.80+i*.079,.835+i*.079,-.20,-.06);
  for(let i=0;i<=4;i++){const x=g[0]+(g[1]-g[0])*i/4;P(tS,base,m.black,x-.025,x+.025,.78,2.38,-.22,-.02);}
  const x=uS(13.6);P(tS,base,m.dark,x-.2,x+.2,2.95,3.35,0,.012);for(let i=0;i<6;i++)P(tS,base,m.greyDoor,x-.2,x+.2,2.97+i*.064,3.0+i*.064,0,.04);
  B(base,m.greyDoor,XW-.02,XW+.03,.03,2.10,-21.0,-20.05);B(base,m.steel,XW+.03,XW+.05,.03,2.14,-21.05,-21.0);B(base,m.steel,XW+.03,XW+.05,.03,2.14,-20.05,-20.0);B(base,m.steel,XW+.03,XW+.05,2.10,2.15,-21.05,-20.0);
  B(base,m.dark,XW+.03,XW+.034,1.25,1.65,-20.62,-20.42);B(base,m.steel,XW+.03,XW+.08,1.0,1.2,-20.86,-20.83);
  for(const q of[3.6,-5.0]){const px=C+q;beam(body,m.black,[px,5.0,ZS],[px,5.0,ZS-.42],.045);B(body,m.black,px-.17,px+.17,5.04,5.42,ZS-.56,ZS-.40);B(body,m.led,px-.14,px+.14,5.08,5.38,ZS-.40,ZS-.392);beam(body,m.black,[px-.1,5.0,ZS-.03],[px-.45,4.55,ZS-.03],.02);}
  B(roof,m.trim,C+6.1,C+7.75,5.06,6.0,-20.3,-18.5);B(roof,m.trim,C+5.9,C+8.1,6.0,6.35,-20.5,-18.3);beam(roof,m.steel,[C+7.4,5.4,-19.6],[C+7.4,6.9,-17.97],.10);
  B(roof,m.greyDoor,C-7.6,C-6.2,5.06,6.3,-20.4,-18.6);
  // Glazing bars of the back frame, and the ducts that show as shadows behind it.
  const top=u=>G.GE+(G.GP-G.GE)*(1-Math.abs(u)/G.GW);
  for(let i=1;i<8;i++){const u=-G.GW+2*G.GW*i/8;B(roof,m.grey,C+u-.035,C+u+.035,G.GY,top(u),G.GZ-.07,G.GZ+.05);}
  for(const y of[5.34,6.55,7.75,8.95,10.1]){const w=y<G.GE?G.GW:G.GW*(G.GP-y)/(G.GP-G.GE);B(roof,m.grey,C-w,C+w,y-.035,y+.035,G.GZ-.07,G.GZ+.05);}
  for(const z of[-20.2,-19.1])for(const s of[-1,1])beam(roof,m.grey,[C,G.GP-.02,z],[C+s*G.GW,G.GE,z],.08,.10);
  B(roof,m.steel,C-3.8,C+3.8,5.06,7.2,-20.4,-18.6);tube(roof,m.steel,C-1.5,8.0,-19.4,.42,1.6,.42,18);tube(roof,m.steel,C+2.0,7.9,-19.4,.42,1.4,.42,18);
  // White guard hoop at the ridge end.
  const q=(a,b)=>beam(roof,m.white,a,b,.035);for(const dx of[-.35,.35]){q([C+dx,11.2,ZB+.2],[C+dx,12.7,ZB+.2]);q([C+dx,12.7,ZB+.2],[C+dx,12.7,ZB+1.1]);q([C+dx,12.7,ZB+1.1],[C+dx,11.1,ZB+1.1]);}for(const y of[12.0,12.7])q([C-.35,y,ZB+.2],[C+.35,y,ZB+.2]);
  return{};
};
