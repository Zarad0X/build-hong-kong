// 香港四季酒店 · 四季匯, the two curved towers at the west end of the IFC site, Central.
//
// Metres; +X runs towards City Hall, +Z away from the harbour, the origin is the middle of the
// podium on the street. Plans and heights (hotel 165 m and 45 storeys, residences 205 m and 55,
// their glass top 214 m) are OpenStreetMap ways 148554935, 148554936, 1323984380 and 1097239635.
// The bay, the round mullions and the sill panels are read off close photographs of 15 April 2008.
window.buildFourSeasons=detail=>{
  const P=window.makeLandmarkParts("four-seasons",detail),{T,hk,root,far,pi,mat,box,tube,face,slab,edge}=P;
  const group=name=>{const g=new T.Group();g.name="four-seasons_"+name;root.add(g);return g;};
  const hotel=group("hotel"),place=group("residences"),podium=group("podium"),signs=group("signs"),deck=group("terrace"),ground=group("ground");
  const pane=(low,high,share,vary)=>{const k=mat("#5d7d8d",.2,.15,{side:T.DoubleSide});hk.sky(k,{low,high,share,vary,pitch:1.3,floor:3.3});return k;};
  const m={window:pane("#2c4756","#93b2c2",.86,.22),panel:pane("#7d9ca5","#b9d0d6",.7,.05),sill:pane("#8aa3a8","#bfd0d2",.6,.04),night:pane("#1b2326","#59676b",.62,.18),
    pale:pane("#7ea596","#bcd8cc",.6,.08),bar:mat("#c9cdcc",.4,.4),white:mat("#e2e5e7",.42,.2),louvre:mat("#74685f",.7,.15),dark:mat("#2b2f31",.7,.15),slot:mat("#39424a",.35,.2),
    tar:mat("#9d9b94",.95,0),granite:mat("#878887",.9,0),grass:mat("#6b8748",1,0),paving:mat("#a3a39e",.9,0)};
  m.panelRow=mat("#d9dcde",.46,.18);m.brown=mat("#332c29",.55,.2);m.green=mat("#a3b5ad",.3,.12);m.rail=mat("#a8c4c0",.12,.1,{transparent:true,opacity:.42,side:T.DoubleSide});m.inside=mat("#3a3532",.3,.1);
  if(!far){
    // Panels as in the photographs of 2010 and 2015: tall sheets of aluminium in courses of a storey,
    // dull, each a shade apart, with dirt washed down from the copings.
    hk.masonry(m.white,1.55,3.3,2);hk.masonry(m.panelRow,1.5,1.1,2);hk.satin(m.bar,.25);hk.masonry(m.paving,.9,.45,2);hk.masonry(m.granite,1.2,.6,2);hk.masonry(m.tar,1.2,1.2,2);
    const aged=window.HK_PROPS.weather({hk,seed:"four-seasons"}),rooms=window.HK_PROPS.rooms({hk,seed:"four-seasons"}),finish=hk.finish;
    aged(m.white,"paint",{runs:.24,broad:.035,patch:0,foot:.25,top:.25,stain:[.62,.61,.58]});aged(m.panelRow,"paint",{runs:.34,broad:.04,patch:0,foot:.3,top:.3,stain:[.58,.57,.53]});
    aged(m.tar,"concrete",{broad:.07,top:.16});aged(m.granite,"stone",{broad:.055,top:.12});aged(m.paving,"stone",{broad:.05,top:.1});
    rooms(m.inside,"hall",{lit:.3,cell:[4.2,6],fill:.8,power:.34,mirror:.34});
    hk.finish=()=>{rooms.finish(root);aged.finish(root);finish();};
  }

  // A smooth line through mapped points, by distance: the mapped arcs are chords of about 5 m.
  function smooth(points){
    if(points.length<3){const [a,b]=points,l=Math.hypot(b[0]-a[0],b[1]-a[1]);return {length:l,at:u=>[a[0]+(b[0]-a[0])*u/l,a[1]+(b[1]-a[1])*u/l]};}
    const curve=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)),false,"centripetal"),length=curve.getLength();
    return {length,at:u=>{const p=curve.getPointAt(Math.min(1,Math.max(0,u/length)));return [p.x,p.z];}};
  }
  // One bay of the photographs: a wide window, a narrow one, two blind panels, a narrow window.
  const BAY=[["window",2.2],["window",1.2],["panel",.95],["panel",.95],["window",1.2]],BAYW=6.5,F=3.3;
  // Curtain wall along a run of mapped corners, which go round with the building on the right.
  function curtain(g,points,y0,y1,{crown=0,bands=[],head=0}={}){
    const line=smooth([...points].reverse()),n=Math.max(1,Math.round(line.length/BAYW)),k=line.length/(n*BAYW),stops=[[0,null]];
    for(let b=0;b<n;b++){let u=b*BAYW*k;for(const [kind,w] of BAY){u+=w*k;stops.push([u,kind]);}}
    const frame=u=>{const a=line.at(Math.max(0,u-.3)),b=line.at(Math.min(line.length,u+.3)),l=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l;return {p:line.at(u),n:[-dz,dx],r:Math.atan2(-dz,dx)};};
    const F0=stops.map(([u])=>frame(u)),off=(f,t,y)=>[f.p[0]+f.n[0]*t,y,f.p[1]+f.n[1]*t];
    const quad=(mt,a,b,lo,hi,t)=>face(g,mt,off(a,t,lo),off(b,t,lo),off(b,t,hi),off(a,t,hi));
    for(let i=1;i<stops.length;i++)quad(m[stops[i][1]],F0[i-1],F0[i],y0,y1,0);
    // Rails and sill panels follow the curve in chords of half a bay.
    const step=far?5:1,chords=[];for(let i=0;i<stops.length-1;i+=step)chords.push([F0[i],F0[Math.min(i+step,stops.length-1)]]);
    const rail=(y,h,d)=>{for(const [a,b] of far?chords:pairs){const x=(a.p[0]+b.p[0])/2+a.n[0]*d/2,z=(a.p[1]+b.p[1])/2+a.n[1]*d/2,l=Math.hypot(b.p[0]-a.p[0],b.p[1]-a.p[1]);box(g,m.bar,x,y,z,l,h,d,Math.atan2(a.p[1]-b.p[1],b.p[0]-a.p[0]));}};
    const pairs=[];for(let i=0;i<stops.length-1;){const j=i%5===0?i+2:i+3;pairs.push([F0[i],F0[j]]);i=j;}
    // Panels in front of the glass follow it stop by stop: a longer chord would cut back into a curved wall.
    const fine=far?chords:F0.slice(1).map((f,i)=>[F0[i],f]);
    const hidden=y=>bands.some(([a,b])=>y>a-.2&&y<b+.2),top=y1-crown;
    for(let y=y0;y<top-.5;y+=F){
      if(!hidden(y+.6)){for(const [a,b] of fine)quad(m.sill,a,b,y+.05,Math.min(y+1.25,y1),.1);rail(y+1.27,.09,.13);}
      rail(y,.16,.2);
    }
    for(const [a,b] of bands){for(const [p,q] of fine)quad(m.louvre,p,q,a,b,.15);rail(a,.18,.24);rail((a+b)/2,.1,.18);rail(b,.18,.24);}
    // The crown is plain glass behind every second mullion.
    if(crown){for(const [p,q] of fine){quad(m.sill,p,q,top,y1,.1);quad(m.louvre,p,q,top,top+1.6,.16);}rail(top,.2,.25);rail(y1-1.6,.1,.15);}
    rail(y1,.24,.3);
    F0.forEach((f,i)=>{if(far&&i%5&&i%5!==2)return;const tall=crown&&i%5!==1&&i%5!==4||!crown?y1+.5:top,low=y0-4.6,q=off(f,.2,(low+tall)/2);box(g,m.bar,...q,.17,tall-low,.3,f.r);});
    if(head)for(const f of [F0[0],F0.at(-1)])box(g,m.white,...off(f,.1,(y0+y1+head)/2),.5,y1+head-y0,.6,f.r);
  }
  // Blank walls of white aluminium. `slot` cuts one column of tall windows into it.
  function blank(g,points,y0,y1,slot){
    for(let i=1;i<points.length;i++){const E=edge(points[i],points[i-1]),sign=1;
      E.panel(g,m.white,0,(y0+y1)/2,-.15*sign,E.w+.2,y1-y0,.5);}
    if(slot){const [i,u]=slot,E=edge(points[i],points[i-1]);for(let y=y0+4;y<y1-8;y+=F*2){E.panel(g,m.slot,u,y+2.4,.14,1.1,4.7,.1);if(!far)for(const s of [-.58,.58])E.panel(g,m.bar,u+s,y+2.4,.2,.08,4.8,.2);}}
  }
  const H=[[-24,-40.1],[-18.9,-23.7],[-23,-22.4],[-21.2,-16.6],[-31.6,-13.1],[-42.1,-10.2],[-52.7,-7.8],[-53.1,-8.7],[-61,-7.8],[-61.1,-8.9],[-65.2,-9],[-69.2,-9.4],[-73.3,-10.1],[-75.4,-15.8],[-70.7,-19.7],[-71.3,-22],[-66.4,-24.5],[-61.5,-27.7],[-55.8,-30.8],[-48,-33.8],[-40.1,-36.3],[-32.1,-38.5]];
  const R=[[20.5,11.8],[20.9,7.2],[20.9,2.5],[20.2,-2.2],[18.9,-6.6],[17.1,-10.9],[14.8,-15],[13,-13.7],[6.4,-8.8],[4.2,-12.1],[1.5,-15],[-1.4,-17.6],[-4.7,-19.6],[-8.4,-21.3],[-12.2,-22.3],[-16,-22.8],[-15.1,-31],[-16.2,-31.1],[-15.1,-40.6],[-11,-40.2],[-6.8,-39.3],[-2.8,-38.2],[1.1,-36.7],[4.9,-34.8],[8.4,-32.6],[11.7,-30.1],[13.3,-32],[9.2,-35.1],[14.3,-41.3],[18.4,-38.5],[22.3,-35.1],[25.8,-31.5],[29,-27.4],[29.9,-28],[32.9,-23.1],[35.5,-18],[33.3,-17],[35.4,-11.9],[36.8,-6.6],[37.8,-1.2],[38.2,4.3],[37.8,9.7],[32.1,9.6],[31.9,12.1]];
  const cut=(ring,a,b)=>{const out=[];for(let i=a;;i=(i+1)%ring.length){out.push(ring[i]);if(i===b)break;}return out;};
  const LOW=30,TOP=165,HIGH=205;

  // ---- Hotel ----
  slab(hotel,m.tar,H,TOP-3,.3);
  curtain(hotel,cut(H,15,0),LOW+3.4,TOP,{crown:6.5});curtain(hotel,cut(H,3,6),LOW+3.4,TOP,{crown:4});
  blank(hotel,cut(H,6,15),LOW,TOP+.6,[5,0]);blank(hotel,cut(H,0,3),LOW,TOP+.6);
  // ---- Residences ----
  const mid=[[130.5,135.4],[LOW+7,LOW+9.4]];
  slab(place,m.tar,R,HIGH-3,.3);
  for(const [a,b] of [[18,25],[28,32],[33,35],[36,41]])curtain(place,cut(R,a,b),LOW+3.4,HIGH,{crown:5,bands:mid});
  for(const [a,b] of [[0,6],[8,15]])curtain(place,cut(R,a,b),LOW+3.4,HIGH,{crown:5,bands:mid});
  for(const [a,b] of [[6,8],[15,18],[25,28],[32,33],[35,36],[41,0]])blank(place,cut(R,a,b),LOW,HIGH+.6,a===41?[1,0]:0);
  // The deep slot between the two harbour curves, dark, with white beams across it every fourth storey.
  {const A=R[24],C=R[27],E=edge(C,A);for(let y=LOW+9;y<HIGH-4;y+=13.2){E.panel(place,m.white,0,y,-.5,E.w+.6,1.5,.9);}
    for(const [i,j] of [[25,26],[26,27]]){const D=edge(R[j],R[i]);D.panel(place,m.slot,0,(LOW+HIGH)/2+3,.2,D.w-.1,HIGH-LOW-8,.1);if(!far)for(let y=LOW+8;y<HIGH-3;y+=F)D.panel(place,m.bar,0,y,.3,D.w,.5,.12);}}
  // The glass top, set over the inner half of the plan.
  {const G=[[13,-13.7],[14.8,-15],[21.6,-20],[13.3,-32],[11.7,-30.1],[8.4,-32.6],[3.5,-24.2],[-.8,-26.9],[-5.5,-29],[-10.5,-30.5],[-15.1,-31],[-16,-22.8],[-12.2,-22.3],[-8.4,-21.3],[-4.7,-19.6],[-1.4,-17.6],[1.5,-15],[4.2,-12.1],[6.4,-8.8]];slab(place,m.white,G,213.2,.8);G.forEach((a,i)=>{const b=G[(i+1)%G.length],E=edge(b,a);if(E.w<.4)return;E.panel(place,m.sill,0,209.5,0,E.w,7.6,.2);const n=Math.max(1,Math.round(E.w/2.2));for(let k=0;k<=n;k+=far?2:1)E.panel(place,m.bar,(k/n-.5)*E.w,209.2,.15,.14,9,.26);});}

  // Dark recessed band where both towers meet the podium.
  for(const ring of [H,R])slab(podium,m.dark,ring.map(([x,z])=>[x,z]),LOW-2,5.3);

  // ---- Podium: the mapped leaf-shaped base ----
  const B=[[77.2,7.7],[66.3,15.9],[48.3,27.7],[32.4,37.6],[27.2,40.9],[16.7,46.1],[4.5,49.1],[-7,50.5],[-28.1,47.8],[-41.7,41],[-55.1,29.2],[-62.7,20.4],[-72.8,1.8],[-77.5,-12.2],[-75.5,-23.1],[-67.6,-28.3],[-58.3,-33.9],[-40.6,-42.1],[-9.2,-50.5],[27.1,-48.6],[32.1,-48.4],[39.6,-48],[46.2,7.6]];
  const TOPB=27;
  slab(podium,m.granite,B,TOPB-.4,.4);
  // Along the harbour, from the west tip to the mall: a curved white wall, eight bays of windows, the
  // tall glazed hall, a broad pier, more bays (photographs of 2008, 2010 and 2016).
  const quay=smooth(B.slice(12,22)),uOf=x=>{let a=26,b=quay.length;for(let i=0;i<24;i++){const c=(a+b)/2;if(quay.at(c)[0]<x)a=c;else b=c;}return a;};
  // West to east with the harbour on the left, so an edge is taken backwards to face it.
  const chord=(u0,u1)=>edge(quay.at(u1),quay.at(u0));
  const w0=uOf(-62),h0=uOf(-29.5),h1=uOf(-9),b1=uOf(-4.5),end=quay.length-.2;
  const strip=(mt,u0,u1,y0,y1,t,n=Math.max(1,Math.ceil((u1-u0)/(far?6:2.2))))=>{for(let i=0;i<n;i++){const E=chord(u0+(u1-u0)*i/n,u0+(u1-u0)*(i+1)/n);face(podium,mt,E.pt(-E.w/2,y0,t),E.pt(E.w/2,y0,t),E.pt(E.w/2,y1,t),E.pt(-E.w/2,y1,t));}};
  // Coping, glass balustrade and the long white band over everything.
  for(const [y0,y1,t] of [[24,TOPB,.55]])strip(m.panelRow,0,end,y0,y1,t);
  {const n=far?16:44;for(let i=0;i<n;i++){const E=chord(end*i/n,end*(i+1)/n);E.panel(podium,m.white,0,TOPB+.1,.3,E.w+.08,.22,.9);if(!far){E.panel(podium,m.rail,0,TOPB+.75,.4,E.w,1.05,.03);E.panel(podium,m.bar,0,TOPB+1.3,.4,E.w+.04,.06,.08);}E.panel(podium,m.white,0,23.95,.32,E.w+.08,.16,.5);}}
  // The curved wall with round ribs from the ground up to the dark storey.
  strip(m.panelRow,0,w0,0,24,.5);
  for(let u=.5,i=0;u<w0;i++){const E=chord(u-.2,u+.2),q=E.pt(0,14.6,.62);tube(podium,m.bar,...q,.1,29.2,.1,far?5:10);u+=[1.15,1.15,2.1,.9,1.9][i%5];}
  function bay(u0,u1){
    const E=chord(u0,u1),w=E.w,g=podium,l=-w/2+.55,rr=w/2-.75,c=(l+rr)/2,open=rr-l;
    E.panel(g,m.white,-w/2+.2,12,.18,.72,24,1);E.panel(g,m.brown,w/2-.45,12,-.12,.66,24,.4);
    for(let f=0;f<4;f++){const y=f*6;
      E.panel(g,m.green,c,y+1.2,-.12,open,2.3,.16);E.panel(g,m.brown,c,y+2.8,-.18,open,.9,.16);
      face(g,m.inside,E.pt(l,y+3.25,-.2),E.pt(rr,y+3.25,-.2),E.pt(rr,y+6,-.2),E.pt(l,y+6,-.2));
      if(!far)for(const h of [.05,2.32,3.25])E.panel(g,m.bar,c,y+h,-.02,open,.08,.14);
    }
    for(let k=0;k<=4;k+=far?2:1)if(far)E.panel(g,m.bar,l+open*k/4,12,.02,.1,24,.2);else tube(g,m.bar,...E.pt(l+open*k/4,12,.06),.07,24,.07,8);
  }
  for(let i=0;i<8;i++)bay(w0+(h0-w0)*i/8,w0+(h0-w0)*(i+1)/8);
  // The hall: one sheet of glass in squares, full height, set back behind the band.
  strip(m.inside,h0,h1,0,24,-.7);
  for(let i=0,n=far?5:10;i<=n;i++){const u=h0+(h1-h0)*i/n,E=chord(u-.2,u+.2);E.panel(podium,m.bar,0,12,-.45,.16,24,.4);}
  for(let y=2;y<24;y+=far?4.4:2.2)strip(m.bar,h0,h1,y-.06,y+.06,-.3);
  for(const [a,b] of [[h0-.2,h0+1],[h1-.4,b1]]){const E=chord(a,b);E.panel(podium,m.white,0,12,.35,E.w,24,1.5);}
  {const n=Math.round((end-b1)/4.2);for(let i=0;i<n;i++)bay(b1+(end-b1)*i/n,b1+(end-b1)*(i+1)/n);}
  // City side (photograph of 2015): white panels over two bands of green glass, a louvred opening, a
  // white wall down to the street at both ends.
  for(let i=1;i<=12;i++){const E=edge(B[i],B[i-1]),glazed=i>3&&i<11;
    E.panel(podium,m.panelRow,0,glazed?20.55:13.45,0,E.w+.12,glazed?12.7:26.9,.6);E.panel(podium,m.white,0,TOPB+.1,.1,E.w+.1,.22,.9);
    if(!far){E.panel(podium,m.rail,0,TOPB+.75,.1,E.w,1.05,.03);E.panel(podium,m.bar,0,TOPB+1.3,.1,E.w,.06,.08);}
    if(!glazed)continue;
    E.panel(podium,m.panelRow,0,1.4,0,E.w+.1,2.8,.6);
    for(const [y,h] of [[2.8,4.6],[8,6.2]]){face(podium,m.pale,E.pt(-E.w/2,y,.05),E.pt(E.w/2,y,.05),E.pt(E.w/2,y+h,.05),E.pt(-E.w/2,y+h,.05));E.panel(podium,m.white,0,y+h+.25,.15,E.w+.1,.5,.7);
      const n=Math.max(2,Math.round(E.w/(far?4.4:1.1)));for(let k=0;k<=n;k++)E.panel(podium,m.bar,(k/n-.5)*E.w,y+h/2,.14,.06,h,.16);}
    if(i===8)E.panel(podium,m.louvre,0,18.6,.32,9,3.6,.1);
  }
  {const E=edge(B[22],B[21]);E.panel(podium,m.panelRow,0,13.4,-.2,E.w,26.8,.5);const F2=edge(B[0],B[22]);F2.panel(podium,m.panelRow,0,13.4,-.2,F2.w,26.8,.5);}

  // The hotel's name, high on the harbour face at the end nearest the residences, and by the city door.
  const plate=(w,h,color,back,letters)=>{const t=hk.canvas(2048,Math.round(2048*h/w),(c,W,Hh)=>{if(back){c.fillStyle=back;c.fillRect(0,0,W,Hh);}c.fillStyle=color;c.textAlign="center";c.textBaseline="middle";c.font=`bold ${Math.round(Hh*letters)}px 'Times New Roman',Georgia,serif`;c.fillText("FOUR SEASONS HOTEL",W/2,Hh*.55,W*.94);});t.wrapS=T.ClampToEdgeWrapping;
    return new T.MeshStandardMaterial({map:t,transparent:!back,roughness:.6,side:T.DoubleSide,alphaTest:back?0:.05});};
  {const line=smooth(cut(H,15,0).reverse()),n=far?4:14,u0=.4,u1=24.5,pos=[],uv=[],idx=[];
    for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n,a=line.at(u-.2),b=line.at(u+.2),l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l,p=line.at(u);
      for(const y of [160.6,165.4]){pos.push(p[0]+nx*.75,y,p[1]+nz*.75);uv.push(i/n,y>163?1:0);}if(i){const q=i*2;idx.push(q-2,q,q+1,q-2,q+1,q-1);}}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
    signs.add(new T.Mesh(g,plate(24,4.8,"#1d2126","#eceeee",.6)));}
  {const E=edge(B[8],B[7]),s=new T.Mesh(new T.PlaneGeometry(7.2,1.1),plate(7.2,1.1,"#23272d",0,.66));s.position.set(...E.pt(5,23.6,.42));s.rotation.y=E.r;signs.add(s);}

  // Planting on the podium roof and at its foot, as in the 2010, 2016 and 2017 photographs.
  const G=window.HK_PROPS.grove({group:deck,seed:"four-seasons"},detail);
  for(const [x,z] of [[44,-20],[46,-8],[27,20],[8,8],[-6,2],[-22,2],[-38,4],[-52,0]])G.tree(x,27,z,4.6,{kind:"camphor",seed:x*2+z});
  G.plant("four-seasons_terrace");
  slab(ground,m.paving,B.map(([x,z])=>[x*1.05,z*1.07-.4]),-.1,.14);
  root.userData.lodPath=[[-55,-24],[-20,-26],[10,-24],[30,-5]];
  return P.done({orbit:{target:[-10,98,-10],theta:-2.5,phi:1.43,distance:440,fieldOfView:36},
    harbour:{target:[-45,95,-28],theta:-2.75,phi:1.72,distance:150,fieldOfView:66},
    city:{target:[-20,95,-10],theta:-.35,phi:1.74,distance:170,fieldOfView:62},
    podium:{target:[-44,15,-38],theta:-2.95,phi:1.52,distance:62,fieldOfView:44},
    name:{target:[-32,156,-40],theta:-2.85,phi:1.62,distance:58,fieldOfView:40},
    skin:{target:[-45,140,-32],theta:-2.9,phi:1.6,distance:38,fieldOfView:44}});
};
