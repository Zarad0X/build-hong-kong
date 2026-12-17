// P&T, 2A Des Voeux Road. North front +Z. Sources and residuals in studio/landmarks/oldbank.md.
window.buildOldBank=detail=>{
  const {hk,far,box,tube,oval,beam,edge,ring,slab,mat,metal,glass,body,roof,ground,base,done}=window.makeLandmarkParts("oldbank",detail);
  const granite=mat(0xd8cfc0),shadow=mat(0x998c7c),carve=mat(0xe6dece),tile=mat(0xb5a799);
  const frame=metal(0x453b35),maroon=mat(0x79443b),lip=metal(0x93564a),iron=metal(0x272327);
  const glassA=glass("steel",0x3a4850,.32,72,2.4),glassB=glass("hall",0x342e29,.13,9,2.3);
  hk.masonry(granite,1.18,.54,1);hk.masonry(shadow,1.11,.5);hk.masonry(tile,.61,.41);
  const plinth=[[-20.2,3.9],[-16.8,12.5],[-13.9,16.4],[-11.6,17.8],[8.3,17.8],[11.4,16.3],[15.1,12.6],[14.7,-18.9],[14.6,-28.9],[7.7,-27.1],[-1.6,-22.6],[-11.7,-17.9],[-16.7,-14.1],[-17.9,-12.1],[-20.3,-6.8]];
  const cross=[[-9.6,-11],[-9.5,-15],[9.7,-15],[9.7,-11],[14,-11],[14,10.4],[9.7,10.4],[9.7,14.9],[-9.6,14.9],[-9.6,10.4],[-14.1,10.4],[-14.1,-11]];
  const centre=[[-9.6,14.9],[9.7,14.9],[9.7,-15],[-9.6,-15]];
  function rim(poly,h,depth){
    ring(poly,({panel:p,w})=>p(roof,granite,0,h,0,w+.16,depth,.37));
  }
  slab(ground,tile,plinth.map(([x,z])=>[x*1.12,z*1.13]),-.28,.34);
  slab(base,granite,plinth,.06,23.54);
  slab(roof,shadow,plinth,23.6,.15);rim(plinth,23.91,.59);
  slab(body,granite,cross,23.65,35.4);
  slab(body,granite,cross.map(([x,z])=>[x*.95,z*.985]),59,2.2);
  slab(body,granite,centre,58.9,9.92);
  rim(cross,59,.3);rim(centre,68.97,.44);
  box(roof,shadow,0,69.49,0,14,1.2,22);
  box(roof,granite,0,70.31,0,10.4,1.38,16);
  for(const s of [-1,1])box(roof,carve,0,69.63,s*11,14.3,.18,.24);

  function lights(e,g,x,y,w,h,off=.06){
    const p=e.panel;
    p(g,glassA,x,y,off,w,h,.14);
    if(far)return;
    for(const a of [-.49,0,.49])p(g,frame,x+a*w,y,off+.085,.052,h,.08);
    for(const a of [-.49,.19,.48])p(g,frame,x,y+h*a,off+.09,w,.06,.073);
    p(g,shadow,x,y-h*.5,off+.1,w+.19,.108,.34);
  }
  function fluting(e,x,y,w,h){
    e.panel(body,maroon,x,y,.08,w,h,.14);
    if(!far)for(let k=-3;k<=3;k++)e.panel(body,lip,x+k*w/8,y,.17,.038,h-.18,.062);
  }
  function tracery(e,x,y,w,h){
    const {panel:p,pt}=e;
    p(base,frame,x,y,.05,w,h,.12);
    if(far)return;
    const n=Math.round(h/.42);
    for(let j=0;j<n;j++)for(let k=0;k<4;k++){
      const at=(a,b)=>pt(x+w*((k+a)/4-.5),y+h*((j+b)/n-.5),.18);
      beam(base,carve,at(0,0),at(1,1),.074);beam(base,carve,at(0,1),at(1,0),.074);
    }
  }
  ring(plinth,(e,i)=>{
    const {w,panel:p}=e;
    if(i!==3){
      const bays=Math.max(1,Math.floor(w/3.12));
      for(let k=0;k<bays;k++){
        const u=w*((k+.5)/bays-.5),b=Math.min(1.72,w/bays*.49);
        if(i===6&&Math.abs(u)<2)p(base,iron,u,2.6,.09,3.5,5.15,.2);
        else lights(e,base,u,3.54,b,3.95);
        for(let j=0;j<4;j++){
          lights(e,base,u,8.58+j*3.68,b,2.34);
          if(j<3)fluting(e,u,10.42+j*3.68,b,1.32);
        }
        p(base,granite,u+w/bays*.5,14.2,.14,.44,15.97,.39);
      }
    }
    p(base,carve,0,22.36,.09,w,.17,.36);
    if(i!==3)p(base,shadow,0,.39,.02,w,.72,.32);
  });
  // Five connected central bays, two narrower outer stacks. At the club
  // levels the red panels stop, giving way to a projecting stone loggia.
  function front(e,first,last){
    const {panel:p,pt}=e;
    for(let j=first;j<=last;j++){
      const y=10.67+3.74*j;
      for(let i=-2;i<=2;i++){
        lights(e,body,i*2.39,y,1.59,2.28);
        if(j<11)fluting(e,i*2.39,y+1.87,1.59,1.43);
      }
      if(first)for(const s of [-1,1])lights(e,body,s*7.92,y,1.02,1.87);
    }
    const a=first?23.64:9.11,b=53.99;
    for(let j=-2.5;j<=2.5;j++){
      const u=j*2.39;
      p(body,granite,u,(a+b)/2,.12,.75,b-a,.52);
      p(body,carve,u,a,.31,.83,.32,.69);
      if(!far)for(const s of [-1,1])p(body,shadow,u+s*.32,(a+b)/2,.39,.03,b-a,.03);
    }
    if(last<11)return;
    for(let i=-2;i<=2;i++){
      lights(e,roof,i*2.39,55.53,1.48,2.16);
      lights(e,roof,i*2.39,59.29,1.6,2.78);
      lights(e,roof,i*2.39,63.32,.99,1.68);
    }
    for(let j=-2.5;j<=2.5;j++){
      const x=j*2.39;
      p(roof,carve,x,59.39,.45,.57,3.8,1.04);
      p(roof,granite,x,57.18,.48,.45,1.37,.91);
      for(let k=0;k<3;k++)p(roof,carve,x,61+k*.18,.47,.71+.18*k,.18,1.12+k*.14);
    }
    for(const h of [56.5,61.63,62.03,67.87])p(roof,carve,0,h,.18,13.62,.16,.45);
    for(const s of [-1,1])tracery(e,7.95*s,55,1.17,1.92);
    for(let j=-4;j<=4;j++){
      const x=j*1.36;
      for(const s of [-1,1])beam(roof,shadow,pt(x-.49,66.25,.15),pt(x,66.25+s*.48,.15),.12);
      for(const s of [-1,1])beam(roof,shadow,pt(x+.49,66.25,.15),pt(x,66.25+s*.48,.15),.12);
    }
  }
  const north=edge([-10,17.8],[10,17.8]);front(north,0,3);
  for(const s of [-1,1]){
    for(let j=0;j<=3;j++){
      lights(north,base,s*7.92,10.67+3.74*j,1.27,2.28,.146);
      if(j<3)fluting(north,s*7.92,12.54+3.74*j,1.29,1.43);
    }
  }
  // Low relief chevrons below the setbacks, and carved flagpole brackets.
  if(!far)for(const [cx,cy,count] of [[0,22.88,19],[-8.2,7.95,3],[8.2,7.95,3]]){
    for(let i=0;i<count;i++){
      const x=cx+i-(count-1)*.5;
      for(const sign of [-1,1]){
        beam(base,carve,[x-.48,cy,18.04],[x,cy+sign*.267,18.04],.091);
        beam(base,carve,[x+.48,cy,18.04],[x,cy+sign*.267,18.04],.091);
      }
      box(base,shadow,x,cy,18,.113,.113,.086);
    }
  }
  ring(cross,(e,i)=>{
    if(i===1||i===7){front(e,4,11);return}
    for(let k=0,n=Math.round(e.w/3.16);k<n;k++){
      const x=e.w*((k+.5)/n-.5);
      for(let j=4;j<=12;j++)lights(e,body,x,10.67+j*3.74,Math.min(1.71,e.w/n*.47),1.93);
      if(n>2)e.panel(body,granite,x+e.w/n*.5,40.6,.06,.37,34,.34);
    }
  });
  for(const s of [-1,1]){
    const e=edge([9.7*s,14.9*s],[9.7*s,-15*s]);
    for(let j=-4;j<=4;j++)for(let h=0;h<2;h++)lights(e,roof,j*2.82,62.4+3.61*h,1.4,1.97);
  }
  // Bronze grilles, transom, two open-looking inset door leaves and jambs.
  for(let i=0;i<4;i++)box(base,granite,0,.1+i*.166,19.18-i*.35,8.7,.2,.8);
  box(base,iron,0,3.83,17.93,7.93,6.58,.32);
  for(let i=-1;i<=1;i++){
    box(base,i===0?iron:glassB,i*2.54,2.22,18.114,2.26,3.09,.1);
    for(const s of [-1,1])box(base,frame,i*2.54+s*1.21,3.83,18.18,.14,6.46,.24);
    if(!far){
      for(let k=-4;k<=4;k++){
        const x=i*2.54+k*.24;
        box(base,frame,x,5.43,18.18,.043,2.92,.09);
        for(const y of [4.51,5.75,6.62])for(const s of [-1,1])
          beam(base,frame,[x,y-.16,18.24],[x+s*.12,y,18.24],.035);
      }
      for(let j=0;j<8;j++)box(base,frame,i*2.54,4.08+j*.37,18.19,2.27,.034,.06);
      for(const s of [-1,1])box(base,lip,i*2.54+s*.12,1.95,18.25,.037,.8,.06);
    }
  }
  if(!far){
    hk.lettering(base,"中國銀行（香港） |  私 人 銀 行",7.9,.7,.32,8.49,17.91,0,"#23201f");
    hk.lettering(base,"BANK OF CHINA (HONG KONG)    |    PRIVATE BANKING",7.6,.32,.34,8,17.91,0,"#282324");
    const seal=mat(0x951f2b);
    for(let i=0;i<32;i++){
      const at=k=>[-3.98+.42*Math.cos(k*Math.PI/16),8.31+.42*Math.sin(k*Math.PI/16),17.96];
      beam(base,seal,at(i),at(i+1),.087);
    }
    for(const s of [-1,1]){
      box(base,seal,-3.98+s*.17,8.31,17.96,.065,.35,.065);
      box(base,seal,-3.98,8.31+s*.17,17.96,.4,.068,.068);
      box(base,seal,-3.98,8.31+s*.29,17.96,.075,.26,.074);
    }
  }
  function lion(x,z,angle){
    const c=Math.cos(angle),s=Math.sin(angle);
    const at=(u,y,t)=>[x+c*u+s*t,y,z-s*u+c*t];
    const stone=(m,u,y,t,a,b,d)=>oval(base,m,...at(u,y,t),a,b,d,angle);
    for(const [y,w,h] of [[.23,1.63,.46],[.86,1.39,.89],[1.35,1.52,.15]])box(base,granite,x,y,z,w,h,w,angle);
    stone(granite,0,2,-.16,.54,.68,.63);
    stone(granite,0,2.65,.17,.55,.54,.55);
    stone(carve,0,2.55,.66,.37,.18,.25);
    stone(frame,0,2.397,.68,.31,.077,.21);
    stone(granite,0,2.329,.69,.315,.071,.2);
    stone(shadow,0,2.7,.79,.182,.082,.093);
    if(!far)for(let j=-3;j<=3;j++){
      stone(carve,.071*j,2.45,.88-.004*j*j,.032,.041,.032);
      stone(granite,.072*j,2.074,.397-.009*j*j,.059,.19,.06);
      stone(carve,.12*j,3.107-.012*j*j,.24,.106,.102,.116);
    }
    for(const k of [-1,1]){
      tube(base,granite,...at(.31*k,1.91,.36),.148,.91,.2,12);
      stone(carve,k*.3,1.53,.47,.21,.135,.26);
      if(far)continue;
      stone(frame,.22*k,2.77,.644,.053,.052,.056);
      stone(carve,.23*k,2.87,.602,.192,.08,.086);
      stone(granite,.42*k,3.02,0,.164,.17,.145);
      for(let j=0;j<4;j++)for(let t=0;t<3;t++)stone(granite,k*(.46+.032*t),2.23+j*.22,-.3+t*.24,.132,.155,.14);
      for(let j=-1;j<=1;j++)stone(carve,k*.31+j*.106,1.51,.68,.059,.09,.08);
    }
  }
  for(const s of [-1,1]){
    tracery(north,s*8.12,4.65,1.36,6.4);
    lion(s*5.21,18.77,0);
    beam(base,frame,[s*8.2,8.7,18],[s*9.3,14.1,22.88],.094);
    box(base,carve,s*8.1,8.26,18,2.64,.28,.65);
  }
  // Bank Street side entrance, node 8219639000.
  const side=edge([14.84,12.6],[14.84,-18.9]);
  side.panel(base,iron,-1.07,2.65,.28,5.34,5.29,.44);
  side.panel(base,shadow,-1.07,5.46,1.13,6.8,.34,2.5);
  for(const x of [-2.32,.18]){
    side.panel(base,glassB,x,2.27,.57,2.22,4.24,.12);
    side.panel(base,lip,x,1.53,.66,.044,.91,.11);
  }
  return done({
    orbit:{target:[0,32,0],theta:.43,phi:1.35,span:83,frameWidth:66},
    portal:{target:[0,6,17.9],theta:-.12,phi:1.64,distance:14,fieldOfView:53,mobile:{theta:.02,distance:18.7,fieldOfView:71}},
    lion:{target:[5.76,1.93,18.54],theta:-.83,phi:1.43,distance:5.6,fieldOfView:43},
    bay:{target:[1,35,15],theta:.87,phi:1.81,distance:11,fieldOfView:51},
    attic:{target:[0,61,14],theta:-.54,phi:1.4,distance:16,fieldOfView:56},
    bankst:{target:[5,18,7],theta:1.32,phi:1.82,distance:44,fieldOfView:69},
    rear:{target:[0,31,0],theta:3.62,phi:1.39,span:85,frameWidth:72},
    plan:{target:[0,32,-3],theta:0,phi:.19,span:81,frameWidth:64}
  });
};
