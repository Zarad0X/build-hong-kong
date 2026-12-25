// Yau Ma Tei Theatre, long sides, roof and back: hoods, doors, wall lamps, frames, ridge ventilators, the
// glazed frame at the back with its floodlights, ducts, grille and steel door.
window.ymtHall=L=>{
  const {kit,m,D,B,P,poster,posters}=L,{T,pi,emit,tube,beam,body,base,roof}=kit,{C,XW,XE,ZF,ZB,ZS,PIL,ry,gable:G}=D,{tW,tE,tS,uW,uE,uS}=D.frames;
  const lamp=window.ymtSconceLamp(T),IN=.25;
  for(const z of PIL){
    if(z<17){emit(body,m.grey,lamp,XW+.01,4.42,z,1,1,1,pi/2);tube(body,m.bulb,XW+.60,4.235,z,.075,.03,.05,12);}
    if(z<17){emit(body,m.grey,lamp,XE-.01,4.42,z,1,1,1,-pi/2);tube(body,m.bulb,XE-.60,4.235,z,.075,.03,.05,12);}
  }
  // Ridge ventilators (19 April 2023, 1 September 2026): a short drum on a flashing, a pointed cap that sits right on it.
  const cone=new T.ConeGeometry(1,1,28,1),skirt=new T.CylinderGeometry(.62,1,1,24,1,true),old=kit.mat(0x2f3031,.85,.05);
  L.shade(old,"vent",L.HOLD+`outgoingLight*=.8+.4*hsValue(vec2(q.x*7.,q.y*3.));outgoingLight=mix(outgoingLight,vec3(.42,.40,.37)*lum0,.30*smoothstep(.70,.95,hsValue(vec2(P.x*9.+P.z*7.,P.y*3.))));`);
  for(const z of D.VENTS){const y=ry(C);emit(roof,old,skirt,C,y+.12,z,.62,.30,.62,0);tube(roof,old,C,y+.48,z,.385,.50,.385,24);emit(roof,old,cone,C,y+.90,z,.66,.38,.66,0);tube(roof,old,C,y+.705,z,.66,.025,.66,28);for(const h of[.40,.56])tube(roof,old,C,y+h,z,.40,.03,.40,24);}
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
  // Three large frames on Reclamation Street, their grounds after the photographs of 2023 and 2024.
  poster(tW,uW(10.25),2.72,2.85,2.95,posters.plum,-IN+.06);poster(tW,uW(-2.62),2.72,2.85,2.95,posters.green,-IN+.06);poster(tW,uW(-15.4),2.72,2.6,2.95,posters.yellow,-IN+.06);
  // Louvre strip under the eaves, gutter pipes, cable tray.
  for(const e of[tW,tE])for(let i=0;i<48;i++){const a=e===tW?uW(ZF)+.7:uE(ZB)+.7,x=a+i*.705;P(e,body,m.dark,x,x+.50,6.60,6.70,-.13,-.112);}
  for(const z of[14.9,1.7])for(const[x,s]of[[XW,1],[XE,-1]]){tube(body,m.trim,x-s*.17,3.0,z+.55,.045,5.0,.045,10);}
  for(const[z,y]of[[13.3,3.35],[-6.85,3.35],[-14.7,.95]])P(tW,body,m.black,uW(z)-.12,uW(z)+.12,y-.1,y+.1,-IN,-IN+.03);

  // Back wall: louvred grille, vent, steel door, two floodlights on brackets, ducts on the roof.
  const g=[uS(29.6),uS(26.25)];
  P(tS,base,m.dark,g[0],g[1],.78,2.38,-.30,-.24);
  for(let i=0;i<20;i++)P(tS,base,m.black,g[0],g[1],.80+i*.079,.835+i*.079,-.20,-.06);
  for(let i=0;i<=4;i++){const x=g[0]+(g[1]-g[0])*i/4;P(tS,base,m.black,x-.025,x+.025,.78,2.38,-.22,-.02);}
  const x=uS(13.6);P(tS,base,m.dark,x-.2,x+.2,2.95,3.35,0,.012);for(let i=0;i<6;i++)P(tS,base,m.greyDoor,x-.2,x+.2,2.97+i*.064,3.0+i*.064,0,.04);
  B(base,m.greyDoor,XW-.02,XW+.03,.03,2.10,-21.0,-20.05);B(base,m.steel,XW+.03,XW+.05,.03,2.14,-21.05,-21.0);B(base,m.steel,XW+.03,XW+.05,.03,2.14,-20.05,-20.0);B(base,m.steel,XW+.03,XW+.05,2.10,2.15,-21.05,-20.0);
  B(base,m.dark,XW+.03,XW+.034,1.25,1.65,-20.62,-20.42);B(base,m.steel,XW+.03,XW+.08,1.0,1.2,-20.86,-20.83);
  for(const q of[3.6,-5.0]){const px=C+q;const z=G.GZ,tip=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),.42),cube=new T.BoxGeometry();
    beam(body,m.black,[px,G.GY-.02,z+.02],[px,G.GY+.02,z-.34],.04);for(const s of[-1,1])beam(body,m.black,[px+s*.19,G.GY+.02,z-.34],[px+s*.19,G.GY+.26,z-.38],.03);beam(body,m.black,[px-.19,G.GY+.02,z-.34],[px+.19,G.GY+.02,z-.34],.03);
    emit(body,m.black,cube,px,G.GY+.27,z-.40,.36,.40,.15,tip);emit(body,m.led,cube,px,G.GY+.27+.032,z-.40+.072,.30,.33,.012,tip);
    const w=new T.CatmullRomCurve3([[px+.05,G.GY+.18,z-.32],[px+.16,G.GY-.10,z-.20],[px+.02,G.GY-.46,z-.02],[px-.34,G.GY-.40,ZS-.10],[px-.46,G.GY-.52,ZS-.02]].map(v=>new T.Vector3(...v)));
    const o=new T.Mesh(new T.TubeGeometry(w,24,.012,6),m.black);body.add(o);}
  // The white duct that lies over the wall between the corner block and the shoulder: a long flat box in two lengths,
  // its end bent down towards the street, a black cable looped over it, a rail behind (19 April 2023).
  const duct=kit.mat(0xb9bdbc,.55,.15);L.shade(duct,"duct",L.HOLD+`outgoingLight*=.84+.22*hsValue(q*vec2(1.1,3.))-.16*smoothstep(.55,.85,hsValue(vec2(q.x*5.,q.y*.9)+3.));`);
  B(roof,duct,C+5.95,C+7.55,5.68,6.62,-20.75,-19.70);B(roof,duct,C+7.55,C+8.45,5.68,6.34,-20.70,-19.75);B(roof,duct,C+8.45,C+8.85,5.50,6.10,-20.70,-19.75);
  B(roof,m.greyDoor,C+7.52,C+7.58,5.66,6.65,-20.78,-19.68);B(roof,m.greyDoor,C+5.90,C+7.60,6.62,6.66,-20.80,-19.66);for(const x of[6.45,7.0,8.0])B(roof,m.greyDoor,C+x-.014,C+x+.014,5.68,x<7.5?6.62:6.345,-20.758,-19.69);for(const x of[6.1,7.3,8.4])B(roof,m.dark,C+x-.05,C+x+.05,5.52,5.69,-20.6,-19.8);
  {const w=new T.CatmullRomCurve3([[8.95,5.56],[8.88,6.16],[8.5,6.40],[7.9,6.40],[7.62,6.70],[6.6,6.70],[6.0,6.74]].map(([x,y])=>new T.Vector3(C+x,y,-20.80)));roof.add(new T.Mesh(new T.TubeGeometry(w,30,.018,6),m.black));}
  for(const y of[7.55,7.95])beam(roof,m.steel,[C+5.9,y,-18.3],[C+8.9,y-.0,-18.3],.035);for(const x of[5.95,7.4,8.85])beam(roof,m.steel,[C+x,5.06,-18.3],[C+x,7.95,-18.3],.035);
  B(roof,m.greyDoor,C-7.6,C-6.2,5.06,6.3,-20.4,-18.6);
  // Glazing bars of the back frame, and the ducts that show as shadows behind it.
  const top=u=>G.GE+(G.GP-G.GE)*(1-Math.abs(u)/G.GW);
  for(let i=1;i<6;i++){const u=-G.GW+2*G.GW*i/6;B(roof,m.glaze,C+u-.035,C+u+.035,G.GY,top(u),G.GZ-.07,G.GZ+.05);}
  for(const y of[5.0,6.25,7.5,8.75,10.0]){const w=y<=G.GE?G.GW:G.GW*(G.GP-y)/(G.GP-G.GE);B(roof,m.glaze,C-w,C+w,y-.035,y+.035,G.GZ-.07,G.GZ+.05);}
  for(const s of[-1,1])for(const y of[6.25,7.5])B(roof,m.glaze,C+s*G.GW-.05,C+s*G.GW+.05,y-.035,y+.035,G.GZ,ZS+.30);
  B(roof,m.steel,C-3.8,C+3.8,5.06,7.2,-20.4,-18.6);
  // White guard hoop at the ridge end.
  const q=(a,b)=>beam(roof,m.white,a,b,.035);for(const dx of[-.35,.35]){q([C+dx,11.2,ZB+.2],[C+dx,12.7,ZB+.2]);q([C+dx,12.7,ZB+.2],[C+dx,12.7,ZB+1.1]);q([C+dx,12.7,ZB+1.1],[C+dx,11.1,ZB+1.1]);}for(const y of[12.0,12.7])q([C-.35,y,ZB+.2],[C+.35,y,ZB+.2]);
  return{};
};
