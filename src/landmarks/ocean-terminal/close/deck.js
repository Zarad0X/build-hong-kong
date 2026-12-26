// Ocean Terminal close to: the terraces of the 2017 extension and the public deck on the roof.
window.oceanTerminalDeck=K=>{
  const {T,hk,S,m,B,box,beam,tube,deck,inset,skin,plate,mat,rounded,pi}=K,v=(...p)=>new T.Vector3(...p);
  const bar=(a,b,w,d=w)=>beam(deck,m.sheet,a,b,w,d);
  // Railing along an outline: a white rail on square posts, clear glass between them. Along the seaward
  // edge the posts lean inwards, as in the section. `keep` picks the pieces that have a railing.
  function guard(poly,y,{h=1.15,step=1.55,back=.42,keep=()=>true,lean=()=>0,closed=true}={}){
    const line=inset(poly,back),n=line.length,count=closed?n:n-1;let left=0;
    for(let i=0;i<count;i++){
      const a=line[i],b=line[(i+1)%n];if(!keep(a,b))continue;
      const l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.02)continue;
      const nx=(b[1]-a[1])/l,nz=-(b[0]-a[0])/l,t=lean(a,b),up=(p,k)=>[p[0]+t*k,y+h*k,p[1]];
      bar(up(a,1),up(b,1),.07,.09);
      K.face(deck,m.clear,up(a,.1),up(b,.1),up(b,.93),up(a,.93));
      for(let s=left;s<l;s+=step){const p=[a[0]+(b[0]-a[0])*s/l,a[1]+(b[1]-a[1])*s/l];bar(up(p,0),up(p,1),.05,.07);left=s+step-l;}
      if(left<0)left=0;
    }
  }
  const west=tip=>(a,b)=>Math.min(a[0],b[0])<tip+1.2?.3:0;
  K.terraces.forEach(({y,poly,tip},i)=>{
    guard(poly,y+.06,{keep:(a,b)=>Math.max(a[0],b[0])<-152.5,lean:west(tip)});
    // Three hanging blades shade the glass below, on the seaward side only.
    for(let k=0;k<3;k++){const x=tip-.12-k*.26,yy=y-.55-k*.3;B(deck,m.sheet,x-.16,x+.02,yy-.025,yy+.025,-23.4,29.5);}
    for(let z=-22.5;z<29.6;z+=2.6)bar([tip+.3,y-.45,z],[tip-.8,y-1.25,z],.04,.05);
  });
  const top=S.levels[3][0]+.06,[south,north]=K.tops;
  // Each roof is reached by eight steps beside its rounded corner (photographs 2018-07 and 2024-04).
  const stair=(a,b)=>[a,b].every(p=>p[0]>-168.6&&p[0]<-163&&(p[1]>10&&p[1]<11||p[1]<-7&&p[1]>-8));
  guard(south,top,{lean:west(-187.3),keep:(a,b)=>!stair(a,b)});
  for(const line of[[[-172.3,8.1],[-168.5,8.1,1.5],[-168.5,10.3]],[[-172.3,-5.1],[-168.5,-5.1,1.5],[-168.5,-7.3]],[[-163.2,10.3],[-163.2,20],[-141,20]],[[-163.2,-7.3],[-163.2,-13.4],[-141,-13.4]]])skin(deck,m.black,rounded(line),[[0,19.62],[0,S.deck]],{open:true});guard(north,top,{lean:west(-187.3),keep:(a,b)=>Math.max(a[0],b[0])<-141.2&&!stair(a,b)});
  for(const[z0,z1]of[[-23.2,-6.8],[9.8,29.2]]){for(let k=0;k<3;k++){const x=-187.42-k*.26,yy=20-k*.3;B(deck,m.sheet,x-.16,x+.02,yy-.025,yy+.025,z0,z1);}for(let z=z0+.6;z<z1;z+=2.6)bar([-187,20.05,z],[-188.1,19.25,z],.04,.05);}
  // Mullions on the glass, every 1.9 m, with a rail at the head.
  const frames=(poly,y0,y1,keep=()=>true)=>{
    let left=0;const n=poly.length;
    for(let i=0;i<n;i++){
      const a=poly[i],b=poly[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!keep(a,b)||l<.02)continue;
      const r=Math.atan2(a[1]-b[1],b[0]-a[0]),mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
      box(deck,m.black,mid[0],y0+.05,mid[1],l,.1,.12,r);box(deck,m.black,mid[0],y1-.05,mid[1],l,.1,.12,r);
      for(let s=left;s<l;s+=1.9){box(deck,m.black,a[0]+(b[0]-a[0])*s/l,(y0+y1)/2,a[1]+(b[1]-a[1])*s/l,.08,y1-y0,.16,r);left=s+1.9-l;}
      if(left<0)left=0;
    }
  };
  const seaward=(a,b)=>!(a[0]>S.join-.1&&b[0]>S.join-.1);
  for(const {y,top:t,poly} of K.glazing)frames(poly,y,t+.4,seaward);
  for(const poly of K.rooms)frames(poly,14.96,19.3,(a,b)=>(a[1]>9.6&&b[1]>9.6&&Math.max(a[1],b[1])>14.1)||(a[1]<-6.5&&b[1]<-6.5&&Math.min(a[1],b[1])<-11.1)||Math.max(a[0],b[0])<-181);
  frames(K.tip,0,4);
  const seat=mat("#c9bca3",.8,0);
  // Dark louvres over the last bays before the old building, and dark cladding beside the steps.
  for(const y of[7.6,12.1,16.8])for(const[z,s]of[[24.62,1],[-18.62,-1]])for(let j=0;j<8;j++)B(deck,m.louvre,-147.2,-141.2,y+j*.17,y+.1+j*.17,z+s*.05,z+s*.2);
  B(deck,m.louvre,-181.2,-172.2,14.96,19.3,8.62,9.1);B(deck,m.louvre,-181.2,-172.2,14.96,19.3,-6.15,-5.65);
  for(let i=0;i<20;i++){const y=14.96+(i+1)*.2095,x=-181.3+i*.45;for(const[a,b]of[[6.9,8.6],[-5.6,-3.9]])B(deck,m.seat,x,-172.2,y-.2095,y,a,b),B(deck,seat,x-.09,x+.36,y-.035,y+.015,a,b);}
  bar([-181.6,16,8.45],[-172.4,20.2,8.45],.06);bar([-181.6,16,-5.5],[-172.4,20.2,-5.5],.06);
  // Timber-coloured nosings on the seats.
  for(let i=0;i<10;i++){const y=14.96+(i+1)*.419;B(deck,seat,-181.46+i*.9,-180.42+i*.9,y-.05,y+.03,-3.9,6.9);}
  hk.shader(m.seat,"ocean-terminal-seat",`float s=abs(fract((hkPos.z+hkPos.x*.35)/2.4)-.5);outgoingLight*=1.-.45*smoothstep(.492,.498,s);outgoingLight*=.94+.1*hkNoise(floor(vec2((hkPos.z+hkPos.x*.35)/2.4+.5,hkPos.y/.42)));`);
  hk.shader(m.louvre,"ocean-terminal-panels",`vec2 c=vec2((hkPos.x+hkPos.z)/1.5,(hkPos.y-14.9)/2.1),f=abs(fract(c)-.5);if(hkPos.x<-172.&&hkPos.y<19.5)outgoingLight*=1.+.9*max(smoothstep(.488,.497,f.x),smoothstep(.49,.498,f.y));`);
  const grey=mat("#5b5d5e",.9,0);
  hk.shader(grey,"ocean-terminal-granite",`float g=hkNoise(floor(hkPos.xz*70.)+floor(hkPos.y*70.));float j=abs(fract((hkPos.x+168.)/1.1)-.5);outgoingLight*=(.86+.28*g)*(1.-.4*smoothstep(.488,.496,j));`);
  for(let i=0;i<8;i++){const y=S.deck+(i+1)*.176;B(deck,grey,-168,-163.6,S.deck,y,7.8+i*.3,10.3);B(deck,grey,-168,-163.6,S.deck,y,-7.3,-4.8-i*.3);}
  for(const x of[-167.9,-165.8,-163.7]){bar([x,S.deck+1,7.7],[x,top+1,10.3],.06);bar([x,S.deck+1,-4.7],[x,top+1,-7.3],.06);for(const[y,z]of[[S.deck,7.7],[top,10.3],[S.deck,-4.7],[top,-7.3]])bar([x,y,z],[x,y+1,z],.06);}
  // Paved edge along the lawn (2024).
  plate(deck,m.paver,[[-167.6,-7.4],[-141.6,-14.2],[-141.6,-12.9],[-163.4,-12.9],[-163.4,-7.4]],top+.03);
  // Railing at the edge of the deck above the seats, planters and tables on the terraces.
  guard([[-172.2,-4.4],[-172.2,7.4]],S.deck,{back:0,closed:false});
  const green=window.HK_PROPS.grove({group:deck,seed:"ocean-terminal"},undefined);
  const rnd=hk.rng("ocean-terminal-terrace");
  K.terraces.forEach(({y,tip},i)=>{
    const x=tip+2.1;
    for(let z=-19;z<28;z+=9.4){box(deck,m.sheet,x+.2,y+.36,z,.7,.6,3);green.shrubs([[x+.2,y+.6,z-1.3],[x+.2,y+.6,z+1.3]],{height:.55,width:.7,kind:"green",seed:Math.round(z+60+i*7)});}
    for(let z=-22;z<29;z+=2.9)if(Math.abs((z+19)%9.4-0)>1.8)K.table(deck,x+1.6,y+.06,z);
    const tan=K.tan??=mat("#d9c39c",.9,0,{side:T.DoubleSide});
    if(i<2)for(let j=0;j<4;j++)K.parasol(deck,x+1.6,y+.06,-20+j*4.3,1.8,i?tan:undefined);
    for(let xx=tip+9;xx<-157;xx+=3.4)K.table(deck,xx,y+.06,30.2);
  });
  // The deck: long benches and light masts seen in 2017 and 2024.
  for(const[x,z]of[[-143,-11.5],[-145,17],[-176,27]]){tube(deck,m.steel,x,S.deck+2.6,z,.07,5.2,.05,8);box(deck,m.black,x,S.deck+5.1,z,.9,.18,.3);}
  // Escalator well under the winged roof, with a glass balustrade.
  const well=[[-147,-1.2],[-147,7.2],[-134,7.2],[-134,-1.2]];
  K.plate(deck,m.void,well,S.deck+.03);guard(well.slice(0,3).concat([[-134,-1.2]]),S.deck,{back:0});
  // Seams on the underside of the winged roof.
  for(let x=-158;x<-131;x+=3.6)B(deck,m.shade,x-.02,x+.02,22.83,22.86,-1.6,8.6);
  for(let z=0;z<9;z+=2.4)B(deck,m.shade,-159.5,-131.4,22.83,22.86,z-.02,z+.02);
  // Behind the glass: the lift core, lit ceilings and tables along the windows. The rooms are let to
  // restaurants that change, so nothing more particular is shown.
  const core=mat("#6d655b",.9,0),lamp=mat("#fff0d2",.5,0,{emissive:"#ffdfae",emissiveIntensity:.9});
  for(const {y,top:t,tip} of S.levels.slice(0,2).map(([y,,glass],i)=>({y,tip:glass,top:[8.8,13.4][i]}))){
    B(deck,core,-174,S.join,y,t,-9,14);
    for(let x=tip+3;x<-140;x+=5.7)for(const z of[-19.6,-13.5,18.6,25])B(deck,lamp,x-.6,x+.6,t-.06,t-.01,z-.1,z+.1);
    for(let z=-19;z<27;z+=5.2){B(deck,lamp,tip+3,tip+3.2,t-.06,t-.01,z-.7,z+.7);B(deck,lamp,tip+9,tip+9.2,t-.06,t-.01,z-.7,z+.7);K.table(deck,tip+2.6,y+.06,z);}
    for(let x=tip+7;x<-157;x+=4.4){K.table(deck,x,y+.06,26.6);K.table(deck,x,y+.06,-20.6);}
  }
  for(const[z0,z1]of[[14.2,29],[-23,-11.2]])for(let x=-179;x<-140;x+=5.7)B(deck,lamp,x-.6,x+.6,19.08,19.13,(z0+z1)/2-.1,(z0+z1)/2+.1);
  B(deck,core,-187.8,-187.6,0,4,-19.4,23.4);for(let z=-17;z<23;z+=5)B(deck,lamp,-194.2,-194,3.84,3.89,z-.8,z+.8);
  for(const[x,y,z,h]of[[-181,10.36,20,1.3],[-180,10.36,-14,1.1],[-186,5.86,17,1.2],[-186,5.86,-3,1],[-177,14.96,16,1.2]]){tube(deck,m.charcoal,x,y+.25,z,.28,.5,.22,12);green.shrubs([[x-.15,y+.45,z],[x+.15,y+.45,z]],{height:h-.4,width:.7,kind:"light",seed:Math.round(z+40)});}
  green.plant("ocean_terminal_terraces");
};
