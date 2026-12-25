// South of the terraces: the paved charts, the cylindrical planter with its two winding stairs, the time ball tower
// on its round of shops, the fountain, the shop pavilion with the mast, and the old Kowloon fire station.
window.heritageSouth=k=>{
  const {T,map,group,streets,fittings,v,L,position,lerp,tau,m,mat,tex,box,cyl,sphere,beam,face,frame,between,flat,wall,solid,offset,sweep,turned,rect,arc,circle,archBay,pane,random,inst,grove,Z,pot}=k;
  const Q=q=>q.map(([x,z])=>[x,Z(z)]),H=L.hotel;
  const square=group("heritage_1881_piazza"),planter=group("heritage_1881_planter"),platform=group("heritage_1881_tower_platform"),tower=group("heritage_1881_time_ball_tower");
  const south=group("heritage_1881_shop_pavilion"),fire=group("heritage_1881_fire_station"),links=group("heritage_1881_fire_station_link");

  // ---------- Paving: one drawing of the whole square in metres (24.jpg, 56.jpg, landscape plan) ----------
  const X0=-26.4,X1=40,Z0=33,Z1=Z(80.4),paving=tex(map?512:3072,map?384:2368,(g,w,h)=>{
    const rng=random(24);g.scale(w/(X1-X0),h/(Z1-Z0));g.translate(-X0,-Z0);
    const LIGHT="#95897e",GREY="#626d6b",PINK="#7d5a52",INK="#23292d";
    g.fillStyle=LIGHT;g.fillRect(X0,Z0,X1-X0,Z1-Z0);
    const poly=(q,c)=>{g.fillStyle=c;g.beginPath();q.forEach(([x,z],i)=>i?g.lineTo(x,z):g.moveTo(x,z));g.closePath();g.fill();};
    const band=(q,c,wide,close)=>{g.strokeStyle=c;g.lineWidth=wide;g.beginPath();q.forEach(([x,z],i)=>i?g.lineTo(x,z):g.moveTo(x,z));if(close)g.closePath();g.stroke();};
    // Pink frames with grey borders in the four corners between the charts.
    for(const [x,z,s,t] of [[-12.6,40.6,1,1],[12.8,40.6,-1,1],[12.8,65.4,-1,-1],[-12.6,65.4,1,-1]]){
      const zz=Z(z),q=[[x,Z(47)],[x,zz],[x+s*7,zz]];
      if(t>0||x>0){const r=t>0?q:[[x,Z(59)],[x,zz],[x+s*7,zz]];band(r.map(([a,b])=>[a+s*.75,b+t*.75]),PINK,1.5);band(r,GREY,.16);band(r.map(([a,b])=>[a+s*1.7,b+t*1.7]),GREY,.45);}
    }
    for(const s of [-1,1]){const x=s*20.6,q=[[s*12,Z(47.6)],[x,Z(47.6)],[x,Z(58.2)],[s*12,Z(58.2)]];if(s>0||1){band(q,PINK,1.5);band(q.map(([a,b],i)=>[a+(i===1||i===2?s*.8:0),b+(i<2?-.8:.8)]),GREY,.16);band(q.map(([a,b],i)=>[a-(i===1||i===2?s*1.1:0),b+(i<2?1.1:-1.1)]),GREY,.45);}}
    for(const q of [[[21,47],[25,43.6]],[[-21,47],[-25,44]],[[21,59],[17,62.4],[15,64.6]],[[2.9,69],[2.9,79.2],[18.4,79.2]],[[2.9,68.9],[15.4,68.9]]])band(Q(q),GREY,.5);
    // The charts: sea in grey-green, land in pale granite. Coasts traced from the plan.
    const chart=(cx,cz,paint)=>{
      const z=Z(cz);for(const [r,c] of [[7.55,GREY],[7.2,PINK],[6.55,GREY],[6.3,INK],[5.85,LIGHT]]){g.fillStyle=c;g.beginPath();g.arc(cx,z,r,0,tau);g.fill();}
      g.save();g.beginPath();g.arc(cx,z,5.8,0,tau);g.clip();g.translate(cx,z);paint();g.restore();
      if(!map)for(let i=0;i<72;i++){const a=i*tau/72;band([[cx+5.87*Math.cos(a),z+5.87*Math.sin(a)],[cx+6.28*Math.cos(a),z+6.28*Math.sin(a)]],"#5b656b",.025);}
    };
    const land=q=>poly(q.map(([x,z])=>[(x-100)*.06,(z-100)*.06]),LIGHT),sea=()=>{g.fillStyle="#66746f";g.fillRect(-6,-6,12,12);};
    chart(.05,43,()=>{const run=q=>band(q.map(([x,z])=>[(x-100)*.06,(z-100)*.06]),"#66746f",.2);
      run([[50,50],[62,78],[88,92],[100,118]]);run([[38,96],[62,104],[84,122]]);run([[62,78],[96,108],[136,98]]);run([[136,98],[138,82],[158,78],[176,96],[186,128]]);run([[136,98],[132,132],[150,154],[144,186]]);run([[170,96],[172,150],[186,160]]);});
    chart(-10.2,53,()=>{sea();land([[0,0],[130,0],[136,40],[152,62],[128,84],[150,100],[118,118],[140,140],[110,170],[0,200]]);});
    chart(10.2,53,()=>{sea();land([[24,40],[60,0],[200,0],[200,84],[176,96],[172,112],[200,130],[176,150],[160,162],[140,152],[122,158],[104,150],[96,156],[72,150],[62,124],[74,112],[66,98],[74,84],[58,84],[44,66]]);
      land([[74,180],[96,166],[100,188],[84,196]]);land([[128,172],[150,168],[148,186],[132,188]]);});
    chart(.2,63,()=>{sea();for(const q of [[[42,34],[56,28],[54,44],[42,52]],[[92,40],[104,34],[114,44],[96,50]],[[58,64],[70,66],[68,78],[56,74]],[[136,20],[156,16],[152,30],[140,30]],[[20,94],[40,92],[38,102],[22,102]]])land(q);
      // Compass rose by the shop pavilion.
      g.translate(-2.4,1.9);for(let i=0;i<8;i++){const a=i*tau/8,r=i%2?.62:1.05;poly([[0,0],[r*.3*Math.cos(a+.35),r*.3*Math.sin(a+.35)],[r*Math.cos(a),r*Math.sin(a)]],INK);}g.strokeStyle=INK;g.lineWidth=.06;for(const r of [.72,.8]){g.beginPath();g.arc(0,0,r,0,tau);g.stroke();}});
    // Four hearts around the centre of the square.
    for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){g.save();g.translate(a*1.75,Z(53)+b*1.75);g.rotate(Math.atan2(b,a));for(const r of [1,.6]){g.strokeStyle=GREY;g.lineWidth=.11;g.beginPath();g.moveTo(-.85*r,0);g.bezierCurveTo(-.2*r,-1.2*r,1.1*r,-.9*r,.6*r,0);g.bezierCurveTo(1.1*r,.9*r,-.2*r,1.2*r,-.85*r,0);g.stroke();}g.restore();}
    k.slabs?.(g,X0,X1,Z0,Z1);
  },false);
  m.square=mat("#ffffff",.72,{map:paving});
  const uv=q=>[(q.x-X0)/(X1-X0),1-(q.z-Z0)/(Z1-Z0)];
  const corners=[v(X0,0,Z1),v(X1,0,Z1),v(X1,0,Z0),v(X0,0,Z0)];face(square,m.square,corners,corners.map(uv));
  // Under the raised walk the floor is laid in bands (25.jpg) and rises to the pavement of Canton Road.
  const ramp=[[-26.4,.012],[-29,.012],[-44.8,L.canton-.02]];
  for(let i=1;i<3;i++){const [a,p]=ramp[i-1],[b,q]=ramp[i];face(square,m.fore,[v(b,q,Z(67.6)),v(a,p,Z(67.6)),v(a,p,Z(43.6)),v(b,q,Z(43.6))]);}
  flat(square,m.fore,[[-44.8,Z(43)],[-44.8,Z(67.6)],[-46.6,Z(67)],[-49,Z(43)]],L.canton-.02);
  for(let i=0;i<4;i++)box(square,m.steps,18.4-7.9,L.street*(i+.5)/4-.1,Z(80.3)+i*.36,16,L.street/4+.2,.38);

  // ---------- Cylindrical planter ----------
  const [px,pz]=position.drum,rim=H;
  turned(planter,m.blocks,px,pz,[[6.35,0],[5.95,rim-2.3]]);
  turned(planter,m.curve,px,pz,[[5.95,rim-2.3],[6.1,rim-2.3],[6.1,rim-2.12],[5.96,rim-2.05],[6.7,rim-1.08],[6.95,rim-1.08],[6.95,rim-.35],[7.1,rim-.3],[7.1,rim-.05],[6.9,rim],[6.2,rim],[6.2,rim-.25]]);
  for(let i=0;i<18;i++){const a=(i+.5)*tau/18,f=frame(planter,px+Math.sin(a)*6.35,pz+Math.cos(a)*6.35,a);if(map){f.box(m.stoneTrim,0,rim-1.65,0,.32,1.2,.5);continue;}
    for(const s of [-1,1]){const q=[[s*.17,rim-2.15,-.38],[s*.17,rim-1.95,-.1],[s*.17,rim-1.08,.52],[s*.17,rim-1.08,-.2]];f.quad(m.stoneTrim,s>0?q:q.toReversed());}
    f.quad(m.stoneTrim,[[-.17,rim-1.95,-.1],[.17,rim-1.95,-.1],[.17,rim-1.08,.52],[-.17,rim-1.08,.52]]);f.quad(m.stoneTrim,[[-.17,rim-2.15,-.38],[.17,rim-2.15,-.38],[.17,rim-1.95,-.1],[-.17,rim-1.95,-.1]]);}
  // The preserved tree fell in Typhoon Mangkhut in September 2018 (85.jpg); photographs since show grass and a low hedge.
  flat(planter,m.lawn,circle(px,pz,6.2),rim-.22);
  grove.shrubs(arc(px,pz,5.7,0,tau,16).map(([x,z])=>[x,rim-.2,z]),{height:.55,width:.7,kind:"green",seed:54});
  grove.cover(arc(px,pz,4.6,0,tau,12).slice(0,-1),{y:rim-.2,height:.3,kind:"green",seed:55});
  k.glassRail(planter,arc(px,pz,6.95,-Math.PI*.9,Math.PI*.0,map?8:18),rim);k.glassRail(planter,arc(px,pz,6.95,Math.PI*.14,Math.PI*.6,map?5:9),rim);
  grove.shrubs(arc(px,pz,7.1,Math.PI*.3,Math.PI*1.8,14).map(([x,z])=>[x,.05,z]),{height:.45,width:.8,kind:"dark",seed:56});
  // Two stairs, half a turn apart, hang from the drum on steel brackets: one climbs from the south-east around the
  // north side to the west, the other from the north-west around the south side to the east (85.jpg, 14.jpg, 30.jpg).
  const ri=7.05,ro=8.3,climb=t=>t<.07?t/.07*1:t<.13?1:t<.56?lerp(1,6.9,(t-.13)/.43):t<.63?6.9:t<.95?lerp(6.9,rim,(t-.63)/.32):rim;
  for(const start of [.32,-.68]){
    const N=map?26:72,at=(t,r,y)=>{const a=(start-1.2*t)*Math.PI;return v(px+r*Math.cos(a),y,pz+r*Math.sin(a));};
    for(let i=0;i<N;i++){
      const a=i/N,b=(i+1)/N,y0=climb(a),y1=climb(b),mid=(a+b)/2,level=Math.abs(y1-y0)<.005;
      // Stringers, treads and the glass between them.
      for(const [r,s] of [[ri,-1],[ro,1]]){
        const q=[at(a,r,y0-.34),at(b,r,y1-.34),at(b,r,y1+.06),at(a,r,y0+.06)];face(planter,m.rail,s>0?q.toReversed():q);if(!map)face(planter,m.rail,s>0?q:q.toReversed());
        const g=[at(a,r,y0+.12),at(b,r,y1+.12),at(b,r,y1+1.02),at(a,r,y0+1.02)];face(planter,m.glass,g);
        if(!map||i%2===0){beam(planter,m.steel,at(a,r,y0+1.08),at(map?Math.min(1,a+2/N):b,r,climb(map?Math.min(1,a+2/N):b)+1.08),.055,.055,k.drum);}
        if(i%(map?6:3)===0)beam(planter,m.steel,at(a,r+s*.04,y0-.2),at(a,r+s*.04,y0+1.08),.05,.09);
      }
      if(level||map){const q=[at(a,ri,y0),at(a,ro,y0),at(b,ro,y1),at(b,ri,y1)];face(planter,m.tread,q);face(planter,m.rail,q.toReversed().map(p=>p.clone().add(v(0,-.12,0))));}
      else{const n=Math.max(1,Math.round((y1-y0)/.155));for(let j=0;j<n;j++){const c=lerp(a,b,(j+.5)/n),p=at(c,(ri+ro)/2,lerp(y0,y1,(j+1)/n)),an=(start-1.2*c)*Math.PI;box(planter,m.tread,p.x,p.y,p.z,ro-ri-.04,.05,.34,-an);}}
      if(i%(map?13:6)===3){const w=at(mid,5.9,0),o=at(mid,ro-.15,0),y=climb(mid);beam(planter,m.rail,v(w.x,y-.55,w.z),v(o.x,y-.3,o.z),.12,.2);}
    }
  }
  // Glass lift tower in a steel lattice, and the walk from the planter to the tower garden (p13 of the plans, 85.jpg).
  {
    const x=-9.7,z=Z(63.6),w=2.7,h=H+.6;
    for(let i=0;i<4;i++){
      const f=frame(planter,x+Math.sin(i*Math.PI/2)*w/2,z+Math.cos(i*Math.PI/2)*w/2,i*Math.PI/2);f.quad(m.glass,[[-w/2,0,0],[w/2,0,0],[w/2,h,0],[-w/2,h,0]]);
      f.box(m.silver,w/2,h/2,0,.14,h,.14);const n=map?4:8;for(let j=0;j<=n;j++)f.box(m.silver,0,j*h/n,.03,w,.09,.07);
      if(!map)for(let j=0;j<n;j++)for(const s of [-1,1])beam(planter,m.silver,f.at(-s*w/2,j*h/n,.05),f.at(s*w/2,(j+1)*h/n,.05),.05);
    }
    box(planter,m.steel,x,h+.05,z,w+.3,.14,w+.3);box(planter,m.dark,x,1.15,z-w/2-.03,1.3,2.3,.05);
    const a=[-14.6,Z(58.2)],b=[-22.5,Z(65.4)],f=between(planter,a,b),c=q=>q.map(([u,d])=>{const p=f.at(u,0,d);return [p.x,p.z];});
    solid(planter,m.pave2,m.stone,c([[-f.w/2,-1.1],[f.w/2,-1.1],[f.w/2,1.1],[-f.w/2,1.1]]),H-1,H+.03,{under:true});
    for(const d of [-1.05,1.05])k.glassRail(planter,c([[-f.w/2,d],[f.w/2,d]]),H);
    solid(planter,m.pave2,m.stone,[[x-w/2,z-.8],[x-w/2,z+.8],[-17.6,Z(62.6)],[-16.6,Z(61)]],H-.7,H+.02,{under:true});
  }

  // ---------- Round of shops under the tower garden ----------
  const [tx,tz]=position.tower,R=11.5;
  {
    const span=[-.55*Math.PI,1.2*Math.PI],ringPts=(r,n)=>arc(tx,tz,r,span[1],span[0],n),n=map?14:28;
    const low=ringPts(R,n),up=ringPts(R-1.35,n),y1=5.2;
    wall(platform,m.curve,low,y1-1,y1);sweep(platform,m.curveTrim,low,[[0,y1-.2],[.3,y1],[.34,y1+.2],[-.2,y1+.24]]);
    wall(platform,m.pane,offset(low,-.45),0,y1-1);wall(platform,m.curve,offset(low,-.3),0,.55);
    flat(platform,m.pave2,[...low,...up.toReversed()],y1+.2);
    wall(platform,m.pane,offset(up,-.4),y1+.2,H-1.4);wall(platform,m.curve,up,H-1.4,H-.2);
    sweep(platform,m.curveTrim,up,[[0,H-.7],[.12,H-.55],[.36,H-.3],[.4,H-.05],[-.3,H]]);
    solid(platform,m.lawn,m.stone,[...up,...arc(tx,tz,R-1.35,span[0],span[1]-tau,8).slice(1,-1)],H-1.4,H,{under:true});
    for(let i=0;i<=n;i+=map?2:4)for(const [r,a,b] of [[R,0,y1-.2],[R-1.35,y1+.2,H-.6]]){
      const t=lerp(span[1],span[0],i/n),f=frame(platform,tx+r*Math.cos(t),tz+r*Math.sin(t),Math.PI/2-t);f.box(m.stoneTrim,0,(a+b)/2,-.05,.8,b-a,.55);f.box(m.stoneTrim,0,b-.35,0,.95,.25,.62);f.box(m.stoneTrim,0,a+.3,0,.95,.6,.62);
    }
    k.glassRail(platform,offset(low,-.15).filter((_,i)=>map?i%2===0:1),y1+.2,.95);
    // Garden parapet: turned balusters between pedestals with stone balls (59.jpg, 61.jpg).
    const g=12,ped=Array.from({length:g+1},(_,i)=>{const t=lerp(span[1],span[0],i/g);return [tx+9.75*Math.cos(t),tz+9.75*Math.sin(t)];});
    for(let i=0;i<=g;i++){const [x,z]=ped[i],a=Math.atan2(x-tx,z-tz);k.pedestal(platform,m.stoneTrim,x,H,z,a,1.05,.6);sphere(platform,m.stoneTrim,x,H+1.36,z,.27);if(i)k.balustrade(platform,ped[i-1],ped[i],H,{h:.92,step:map?1:.34});}
    grove.shrubs(arc(tx,tz,8.9,span[1],span[0],14).map(([x,z])=>[x,H,z]),{height:.55,width:.8,kind:"green",seed:57});
    flat(platform,m.pave2,rect(tx-2.2,Z(64),tx+2.2,Z(68.2)),H+.04);flat(platform,m.pave2,rect(tx-1.2,Z(68),tx+1.2,Z(70.4)),H+.045);
    // Escalator and steps from Salisbury Road up to the first ring (52.jpg).
    k.escalator(platform,[-8.8,L.street,Z(85.4)],[-15.8,y1+.2,Z(79)]);
    grove.tree(-44.5,L.street,Z(80),14,{kind:"camphor",spread:20,seed:66});
  }

  // ---------- Time ball tower (59.jpg, 61.jpg) ----------
  {
    const y=H,r=3.2,h=7.1;
    turned(tower,m.white,tx,tz,[[r+.35,y],[r+.35,y+.3],[r+.16,y+.42],[r+.1,y+.75],[r,y+.8],[r-.06,y+h-1.25]]);
    turned(tower,m.trim,tx,tz,[[r-.06,y+h-1.25],[r+.06,y+h-1.2],[r+.06,y+h-1.05],[r+.02,y+h-1],[r+.1,y+h-.75],[r+.42,y+h-.35],[r+.48,y+h-.32],[r+.48,y+h-.08],[r+.4,y+h],[r+.1,y+h],[r+.1,y+h-.2]]);
    flat(tower,m.flatRoof,circle(tx,tz,r+.1),y+h-.2);
    cyl(tower,m.trim,tx,y+h+.1,tz,.5,.5);cyl(tower,m.silver,tx,y+h+3,tz,.06,5.6);sphere(tower,m.silver,tx,y+h+2.45,tz,.95);
    const face0=(t,out=0)=>frame(tower,tx+Math.sin(t)*(r-.02+out),tz+Math.cos(t)*(r-.02+out),t);
    // Round windows above, narrow arched ones below; the door faces the walk from the headquarters.
    const hoop=(f,u,y,a,b,mm,d=.06)=>{const n=map?10:22;for(let i=0;i<n;i++){const t=i*tau/n,o=(i+1)*tau/n,q=(t,r,z)=>[u+r*Math.cos(t),y+r*Math.sin(t),z];f.quad(mm,[q(t,a,d),q(t,b,d),q(o,b,d),q(o,a,d)]);if(!map)f.quad(mm,[q(t,b,d),q(t,b,-.1),q(o,b,-.1),q(o,b,d)]);}};
    for(const t of [Math.PI-.78,Math.PI+.78,.6,-.6]){const f=face0(t);hoop(f,0,y+5.05,.36,.62,m.trim,.16);hoop(f,0,y+5.05,0,.4,m.pane,.05);if(!map){f.box(m.wood,0,y+5.05,.08,.05,.76,.03);f.box(m.wood,0,y+5.05,.08,.76,.05,.03);for(const q of [0,1,2,3])f.box(m.trim,Math.cos(q*Math.PI/2)*.52,y+5.05+Math.sin(q*Math.PI/2)*.52,.2,.18,.18,.08);}}
    for(const t of [Math.PI-1.25,Math.PI+1.25,0]){const f=face0(t);f.box(m.pane,0,y+2.1,.02,.6,1.5,.05);f.box(m.trim,0,y+1.28,.1,.95,.14,.26);archBay(f,m.trim,m.trim,0,.86,y+1.35,y+3.35,{open:.6,spring:y+2.75,rise:.3,d:.1,thick:.12,ring:.1,key:.12,impost:false});}
    const f=frame(tower,tx,tz-r-.05,Math.PI);
    f.box(m.trim,0,y+1.95,-.15,2.5,3.9,.5);f.box(m.wood,0,y+1.75,.12,1.24,3,.06);archBay(f,m.trim,m.trim,0,1.9,y+.3,y+3.7,{open:1.24,spring:y+2.6,rise:.62,d:.26,thick:.2,ring:.13,key:.2});
    for(const s of [-1,1]){f.box(m.trim,s*1.05,y+1.95,.26,.3,3.4,.2);f.box(m.trim,s*1.05,y+3.6,.32,.42,.24,.34);f.box(m.trim,s*1.1,y+.25,.9,.24,.5,1.4);if(!map)for(const h of [.55,1.35,2.2])f.box(m.woodEdge,s*.3,y+.3+h,.17,.42,.62,.04);}
    f.box(m.trim,0,y+3.92,.3,2.75,.2,.5);f.box(m.trim,0,y+4.08,.36,3,.12,.62);for(let i=0;i<3;i++)f.box(m.steps,0,y+.05+i*.1,1.1-i*.3,2,.1+i*.2,.95-i*.1);
  }

  // ---------- Fountain: two cross-shaped basins of polished pink granite (14.jpg, 54.jpg) ----------
  {
    const [x,z]=position.fountain,lobes=(a,b,r,s)=>{const q=[];for(const [i,j] of [[1,1],[-1,1],[-1,-1],[1,-1]]){const p=[[a,s],[a-r*.55,s],[a-r*.55,b-r*.4],[s*1.5,b-r*.4]].map(([u,w])=>[x+i*u,z+j*w]);q.push(...(i*j>0?p:p.toReversed()));}return q;};
    // Bowed ends north and south, squared shoulders east and west.
    const shape=(k0)=>{const q=[],n=map?3:8,side=(s)=>{for(let i=0;i<=n;i++){const t=lerp(-1,1,i/n);q.push([x+s*t*1.75*k0,z+s*(3.15*k0-.75*k0*t*t+.35)]);}q.push([x+s*1.75*k0,z+s*2.0*k0],[x+s*2.75*k0,z+s*2.0*k0],[x+s*2.75*k0,z-s*2.0*k0],[x+s*1.75*k0,z-s*2.0*k0]);};side(1);side(-1);return k.outward(q);};
    const out=shape(1),inn=shape(.66);
    sweep(square,m.pink,out,[[.12,0],[.12,.12],[0,.2],[0,.72],[.1,.78],[.16,.88],[.1,.98],[-.62,1],[-.62,.7]],{closed:true});
    flat(square,m.water,offset(out,-.6,true),.82);
    sweep(square,m.pink,inn,[[0,.7],[0,1.3],[.1,1.36],[.18,1.48],[.1,1.58],[-.45,1.6],[-.45,1.4]],{closed:true});flat(square,m.water,offset(inn,-.43,true),1.5);
    k.jets=[x,1.5,z];
    if(map)for(const [a,b] of [[-.7,-.8],[.7,-.8],[-.7,.8],[.7,.8],[0,0]])cyl(square,m.foam,x+a,2.2,z+b,.13,1.4);
  }

  // ---------- Shop pavilion with a planted roof and the mast of the old signal station (14.jpg, 52.jpg) ----------
  {
    const q=[[2,Z(68.6)],[2,Z(84.2)],[-7,Z(84.2)],[-13.4,Z(78.6)],[-13,Z(70.4)],[-14.4,Z(66.6)],[-6.6,Z(68.6)]],o=k.outward(q),y=4.55;
    wall(south,m.pane,offset(o,-.25,true),0,3.3,true);wall(south,m.sign,offset(o,.12,true),3.2,y-.15,true);wall(south,m.dark,offset(o,.2,true),y-.15,y+.1,true);flat(south,m.pave2,offset(o,.2,true),y+.1);flat(south,m.dark,offset(o,.12,true),3.2,{down:true});
    grove.cover(Q([[-5.6,69.8],[-5.6,81],[-10,81],[-12.6,77.6],[-12.2,71.4]]),{y:y+.1,height:.5,kind:"green",seed:58});flat(south,m.lawn,Q([[-5.6,69.4],[-5.6,82],[-10,82],[-13,78],[-12.6,70.8]]),y+.13);
    k.glassRail(south,[[2,Z(84.2)],[2,Z(68.6)],[-6.4,Z(68.7)]],y+.1);
    // Fronts towards the fountain and Salisbury Road: framed windows and doors in turn (14.jpg).
    for(const [e0,e1,n] of [[[2,84.2],[2,68.6],5],[[-7,84.2],[2,84.2],3]]){
      const f=between(south,...Q([e0,e1]));f.box(m.stone,0,.12,0,f.w,.24,.4);
      for(let i=0;i<n;i++){
        const u=(i-(n-1)/2)*3.05;for(const s of [-1,1])f.box(m.bronze,u+s*.78,1.65,-.08,.14,3.1,.2);f.box(m.bronze,u,3.05,-.08,1.7,.22,.2);
        if(i%2){f.box(m.warm,u,1.4,-.16,1.4,2.7,.06);for(const s of [-1,1])f.box(m.bronze,u+s*.07,1.35,-.1,.03,1,.05);}
        else{f.box(m.warm,u,1.7,-.14,1.42,1.9,.05);f.box(m.dark,u,.4,-.1,1.42,.75,.12);f.box(m.stoneTrim,u,1.15,-.08,1.1,.5,.06);}
        if(i)f.box(m.sign,u-1.52,1.65,-.12,.7,3.1,.1);
      }
    }
    const mx=-10.8,mz=Z(76.5),base=y+.1;
    beam(south,m.woodEdge,v(mx,base,mz),v(mx,base+11,mz),.2,.2,k.drum);beam(south,m.dark,v(mx+.25,base+9.6,mz),v(mx+.25,base+16.6,mz),.11,.11,k.drum);
    beam(south,m.dark,v(mx-3.4,base+10.1,mz-.8),v(mx+3.4,base+10.4,mz+.8),.1,.1,k.drum);beam(south,m.dark,v(mx,base+10.5,mz),v(mx-1.6,base+13.6,mz-1.9),.08,.08,k.drum);
    k.mast=[mx,base,mz];
  }

  // ---------- Old Kowloon Fire Station (1920) and its barracks, in red brick (51.jpg, 57.jpg, 82.jpg) ----------
  function sash(f,u,y,w,h,{door=false,plain=false}={}){
    f.box(m.trim,u,y-.07,.05,w+.3,.14,.18);if(!plain)f.box(m.trim,u,y+h+.08,.02,w+.3,.18,.08);
    f.box(m.pane,u,y+h/2,.0,w,h,.05);for(const s of [-1,1])f.box(m.wood,u+s*(w/2-.05),y+h/2,.04,.1,h,.08);for(const t of [.05,h-.05])f.box(m.wood,u,y+t,.04,w,.1,.08);f.box(m.wood,u,y+h/2,.04,.1,h,.08);
    if(door)f.box(m.wood,u,y+.45,.04,w,.9,.06);if(!map)for(const t of [.34,.67])f.box(m.wood,u,y+h*t,.05,w,.05,.04);
  }
  {
    const zz=Z,[x0,x1,z0,z1]=[18.4,37.3,zz(67.6),zz(81.2)],o=[[x0,z0],[x0,z1],[x1,z1],[x1,z0]],y=4.35;
    solid(fire,m.flatRoof,m.brick,o,0,y);sweep(fire,m.trim,o,[[0,y-.35],[.12,y-.28],[.12,y-.1],[.26,y],[.26,y+.12],[.06,y+.2],[.06,y+.85],[.14,y+.88],[.14,y+1.02],[-.22,y+1.02],[-.22,y]],{closed:true});
    sweep(fire,m.stone,o,[[.06,0],[.06,1.05],[0,1.1]],{closed:true});
    const w=between(fire,[x0,z0],[x0,z1]),s=between(fire,[x0,z1],[x1,z1]),e=between(fire,[x1,z1],[x1,z0]);
    for(const u of [-4.6,-1.6,1.8,4.8])sash(w,u,1.55,1.15,1.75);for(const u of [-4.5,0,4.5])sash(e,u,1.55,1.15,1.75);
    // Engine bays towards Salisbury Road, with awnings (52.jpg).
    for(let i=0;i<4;i++){const u=(i-1.5)*4.3;s.box(m.pane,u,2.05,.01,3,2.7,.06);s.box(m.trim,u,3.5,.05,3.4,.22,.14);for(const q of [-1,1])s.box(m.trim,u+q*1.62,2.1,.05,.24,2.6,.12);
      const a=[s.at(u-1.7,3.3,.1),s.at(u-1.7,2.75,1.35),s.at(u+1.7,2.75,1.35),s.at(u+1.7,3.3,.1)];face(fire,m.awning,a);if(!map)face(fire,m.awning,a.toReversed());}
    // Two-storey gabled house in the middle, its ridge running north to south, with corner blocks at the back.
    const [a,b,c,d]=[23,33,zz(67.6),zz(77.6)],h=7.5,ri0=h+2.5,mid=(a+b)/2;
    wall(fire,m.brick,[[a,c],[a,d],[b,d],[b,c]],y,h,true);
    for(const [z,s0] of [[d,1],[c,-1]]){const q=[v(a,h,z),v(b,h,z),v(mid,ri0,z)];face(fire,m.brick,s0>0?q:q.toReversed(),undefined);
      const f=frame(fire,mid,z,s0>0?0:Math.PI);for(const [s1,q0,q1] of [[-1,f.at(-5.25,h-.1,.08),f.at(0,ri0+.12,.08)],[1,f.at(5.25,h-.1,.08),f.at(0,ri0+.12,.08)]])beam(fire,m.trim,q0,q1,.3,.42);
      f.box(m.trim,0,h-.05,.03,10,.16,.1);const n=18;for(let i=0;i<n;i++){const t=i*tau/n,o1=(i+1)*tau/n;f.quad(m.trim,[[.35*Math.cos(t),h+1.1+.35*Math.sin(t),.05],[.5*Math.cos(t),h+1.1+.5*Math.sin(t),.05],[.5*Math.cos(o1),h+1.1+.5*Math.sin(o1),.05],[.35*Math.cos(o1),h+1.1+.35*Math.sin(o1),.05]]);}
      for(const u of [-3,0,3])sash(f,u,y+1,1.1,1.6);}
    face(fire,m.tileWhite,[v(a-.15,h-.1,d),v(mid,ri0,d),v(mid,ri0,c),v(a-.15,h-.1,c)]);face(fire,m.tileWhite,[v(b+.15,h-.1,c),v(mid,ri0,c),v(mid,ri0,d),v(b+.15,h-.1,d)]);
    k.rolls?.(fire,[c,d,a-.15,b+.15],h-.1,ri0,mid,0,true);
    for(const [p0,p1] of [[x0,a],[b,x1]]){solid(fire,m.flatRoof,m.brick,rect(p0,c,p1,zz(71.6)),y,h-.5);sweep(fire,m.trim,k.outward(rect(p0,c,p1,zz(71.6))),[[0,h-.8],[.18,h-.6],[.18,h-.35],[-.15,h-.35],[-.15,h-.5]],{closed:true});
      const f=frame(fire,(p0+p1)/2,zz(71.6));sash(f,0,y+1,1.05,1.6);}
    sash(between(fire,[x0,c],[x0,zz(71.6)]),0,y+1,1.05,1.6);for(const s0 of [-1,1])for(const z of [74,76])sash(s0<0?between(fire,[a,zz(z-1)],[a,zz(z+.6)]):between(fire,[b,zz(z+.6)],[b,zz(z-1)]),0,y+1,1.05,1.6);
    for(const [x,z] of [[a+.2,zz(71.6)],[b-.2,zz(71.6)],[mid,zz(74)]]){box(fire,m.brick,x,h+1.3,z,.75,2.9,.75);box(fire,m.trim,x,h+2.7,z,.95,.18,.95);box(fire,m.trim,x,h+3,z,.5,.4,.5);}
    // Raised bed along the west wall (82.jpg).
    const bed=rect(16.5,zz(69.2),x0,zz(79.6));solid(fire,m.soil,m.stoneTrim,bed,0,.62);grove.shrubs([[17.4,.6,zz(69.6)],[17.4,.6,zz(79.2)]],{height:.8,width:1.3,kind:"dark",seed:59});
    for(const [i,z] of [70.6,73.8,77].entries())grove.tree(17.5,.6,zz(z),5.6+i*.3,{kind:"acacia",thin:.35,spread:4,seed:120+i});
  }
  {
    // Barracks: two storeys under a hipped tile roof, steps up to its doors.
    const [x0,x1,z0,z1]=[24.4,41.4,Z(54.7),Z(64.2)],o=[[x0,z0],[x0,z1],[x1,z1],[x1,z0]],h=6.95;
    wall(fire,m.brick,o,0,h,true);sweep(fire,m.stone,o,[[.07,0],[.07,.95],[0,1]],{closed:true});sweep(fire,m.trim,o,[[0,3.85],[.08,3.9],[.08,4.12],[0,4.17]],{closed:true});
    const E=.75,a=x0-E,b=x1+E,c=z0-E,d=z1+E,mid=(c+d)/2,q=4.7,r=h+2.6,S=(...g)=>face(fire,m.tilePale,g);
    S(v(a,h,d),v(b,h,d),v(b-q,r,mid),v(a+q,r,mid));S(v(b,h,c),v(a,h,c),v(a+q,r,mid),v(b-q,r,mid));S(v(a,h,c),v(a,h,d),v(a+q,r,mid));S(v(b,h,d),v(b,h,c),v(b-q,r,mid));
    for(const [s,t] of [[v(a+q,r,mid),v(b-q,r,mid)],[v(a,h,c),v(a+q,r,mid)],[v(a,h,d),v(a+q,r,mid)],[v(b,h,c),v(b-q,r,mid)],[v(b,h,d),v(b-q,r,mid)]])beam(fire,m.shade,s,t,.22,.2);
    k.rolls?.(fire,[a,b,c,d],h,r,mid,q);
    flat(fire,m.woodEdge,rect(a,c,b,d),h-.06,{down:true});sweep(fire,m.woodEdge,k.outward(rect(a,c,b,d)),[[0,h-.08],[.02,h-.06],[.02,h+.06]],{closed:true});
    const n=between(fire,[x1,z0],[x0,z0]),w=between(fire,[x0,z0],[x0,z1]),s=between(fire,[x0,z1],[x1,z1]);
    for(let i=0;i<5;i++){const u=(i-2)*3.2;for(const y of [1.7,4.75])sash(n,u,y,1.2,1.5,{plain:true});if(i>1)sash(s,u,4.75,1.2,1.5,{plain:true});}
    for(const u of [-3,.1])sash(w,u,4.75,1.2,1.5,{plain:true});for(const u of [-3,-.6])sash(w,u,.95,1.25,2.45,{door:true,plain:true});
    for(let i=0;i<6;i++)w.box(m.steps,-1.8,.08+i*.155-.4,2.2-i*.32,4.6,.96,.34);w.box(m.steps,-1.8,.45,.25,4.6,.95,.6);
    for(const u of [-4.3,.7]){const f=[w.at(u,.1,2.5),w.at(u,1.05,.1),w.at(u,1.75,.1),w.at(u,.7,2.5)];beam(fire,m.stoneTrim,w.at(u,.45,2.5),w.at(u,1.4,.1),.3,.7);}
    if(!map)for(const u of [-4.55,3.9]){w.cyl(m.dark,u,h/2,.08,.06,h);}
    grove.tree(22.6,.1,Z(56.6),5.8,{kind:"acacia",thin:.6,spread:3.6,seed:131});
  }
  {
    // Glass entrance between the two, with a barrel-vaulted passage behind (82.jpg, 56.jpg).
    const q=Q([[15.4,67],[15.4,62.9],[18.6,60],[24.3,60],[24.3,67],[18.4,67]]),o=k.outward(q),y=6.1;
    wall(links,m.linkGlass,o,0,y,true);wall(links,m.frostGlass,offset(o,.06,true),y,y+.95,true);flat(links,m.frostGlass,offset(o,.06,true),y+.9);
    for(let i=0;i<o.length;i++){const f=between(links,o[i],o[(i+1)%o.length]);if(f.w<1.2)continue;const n=Math.max(1,Math.round(f.w/1.35));for(let j=0;j<n;j++)f.box(m.steel,(j/n-.5)*f.w,(y+.95)/2,.03,.06,y+.95,.1);f.box(m.steel,0,y,.05,f.w,.08,.1);}
    const f=between(links,...Q([[15.4,62.9],[18.6,60]]).toReversed()),w=between(links,...Q([[15.4,62.9],[15.4,67]]));
    for(const g of [f]){g.box(m.stoneTrim,-.3,1.6,.1,2.6,3.2,.5);g.box(m.dark,-.3,1.35,.34,1.7,2.7,.06);if(!map)for(const s of [-1,1]){g.box(m.steel,-.3+s*.1,1.3,.42,.04,.9,.05);g.box(m.pane,-.3+s*.43,1.4,.38,.74,2.4,.03);}}
    k.hall?.(links,Q);
    for(const u of [-1.9,1.4]){const p=w.at(u,0,.9);pot(links,p.x,0,p.z,.42);}
    solid(links,m.pave2,m.steps,Q([[24.4,65.2],[36,65.2],[36,67.6],[24.4,67.6]]),0,.9);
    const n=map?6:12;for(let i=0;i<n;i++){const t=Math.PI*i/n,o1=Math.PI*(i+1)/n,p=(t,x)=>v(x,5+1.1*Math.sin(t),Z(66.4)+1.35*Math.cos(t));face(links,m.frostGlass,[p(t,20),p(t,36.2),p(o1,36.2),p(o1,20)]);}
    for(let x=20;x<=36.3;x+=1.8)for(const s of [-1,1])box(links,m.steel,x,2.5,Z(66.4)+s*1.35,.08,5,.08);
  }

  // ---------- Way up to Kowloon Park Drive between the terraces and the barracks (56.jpg, 70.jpg) ----------
  {
    const x0=26.4,x1=37;k.escalator(square,[x0+1,0,Z(46.2)],[x1,G0(),Z(46.2)]);k.escalator(square,[x0+1,0,Z(47.8)],[x1,G0(),Z(47.8)]);
    function G0(){return L.first;}
    const f=[v(x0-.2,0,Z(49.1)),v(x1,0,Z(49.1)),v(x1,G0()+.9,Z(49.1)),v(x0-.2,.9,Z(49.1))];face(square,m.stoneTrim,f);face(square,m.stoneTrim,f.map(q=>q.clone().add(v(0,0,-.35))).toReversed());beam(square,m.stoneTrim,v(x0-.2,.92,Z(49.1)-.17),v(x1,G0()+.92,Z(49.1)-.17),.45,.12);
    solid(square,m.soil,m.stoneTrim,Q([[34.6,49.6],[37.1,49.6],[37.1,53.8],[34.6,53.8]]),2.9,3.9,{under:true});wall(square,m.void,Q([[36.8,53.9],[36.8,49.4]]),0,2.9);
    grove.shrubs(Q([[35.4,50],[35.4,53.4]]).map(([x,z])=>[x,3.85,z]),{height:1.1,width:1.4,kind:"green",seed:63});grove.shrubs(Q([[27.6,50.2],[27.6,53.4]]).map(([x,z])=>[x,.05,z]),{height:.8,width:1,kind:"striped",seed:64});
    solid(square,m.pave1,m.stone,Q([[36.9,44.6],[43.2,44.6],[42.8,54],[36.9,54]]),0,G0());
  }

  // ---------- Pavements and kerbs: they end where the photographs stop proving anything ----------
  {
    const y=L.street,kerb=[[43.4,20],[45.6,46],[46.6,64],[45,76],[41,83.4],[34,87.6],[20,89.6],[0,90.8],[-24,92.2],[-39,94]].map(([x,z])=>[x,Z(z)]);
    const inner=[[42.8,Z(44)],[42.8,Z(54)],[42.4,Z(66)],[38,Z(81.6)],[18.4,Z(81.7)],[2,Z(85)],[-9,Z(86)],[-24,Z(87.4)],[-38,Z(88)]];
    solid(streets,m.walk,m.kerb,[...kerb,...inner.toReversed(),[34,20]].slice(0,-1),y-.35,y);
    flat(streets,m.walk,[[18.4,Z(81.2)],[38,Z(81.2)],[40,Z(84)],[2,Z(86)],[2,Z(81.6)]],y+.002);
    // Ground behind and between the buildings.
    for(const q of [[[-41,72],[-13.6,79],[-7,84],[2,84],[2,87],[-9,87.4],[-24,88],[-41,89]],[[37.2,54],[44,54],[44,80],[37.2,81.4]],[[38.6,23],[43.6,23],[43.6,45],[36.8,45]]])flat(streets,m.walk,Q(q),y+.004);
    flat(streets,m.walk,Q([[-49,40],[-36.6,40],[-36.6,44.4],[-49,44.4]]),L.canton-.03);
    const cr=[[-56.6,-46],[-50.4,Z(44)],[-46.8,Z(72)],[-44,Z(88)],[-39,Z(94)]];
    // A strip of carriageway falls to the level of the map and fades out there.
    const edge=[[34.4,-46],...kerb,...cr.toReversed().slice(1)],h=edge.map((_,i)=>(i>kerb.length?L.canton:y)-.14),mid=offset(edge,-3),out=offset(edge,-9);k.road?.(offset(edge,-3.4),h);
    for(let i=1;i<edge.length;i++)for(const [a,b,p,q,s,t] of [[edge,mid,h,h.map(e=>e*.6),0,.33],[mid,out,h.map(e=>e*.6),h.map(()=>.05),.33,1]])
      face(streets,m.verge,[v(a[i-1][0],p[i-1],a[i-1][1]),v(b[i-1][0],q[i-1],b[i-1][1]),v(b[i][0],q[i],b[i][1]),v(a[i][0],p[i],a[i][1])],[[0,s],[0,t],[1,t],[1,s]]);
    solid(streets,m.walk,m.kerb,[...cr,[-24,Z(88)],[-41,Z(66)],[-46.2,Z(43)],[-53.2,-46]],L.canton-.35,L.canton-.02);
    solid(streets,m.walk,m.kerb,[[29.6,-46],[34.4,-46],[43.4,Z(20)],[43.4,Z(44)],[42.6,Z(29)],[29.6,Z(20)]],y-.35,y);
    solid(streets,m.lawn,m.stone,[[-41,Z(67)],[-24,Z(87)],[-37,Z(90)],[-43,Z(88)],[-45,Z(72)]],y,y+.5);
  }
};
