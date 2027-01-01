// Behind the glass: foyers, galleries, columns, escalators and lamps, and the steel that holds the panes. Close only.
// Spacing of bars (1.875 m), floors (7.5 m) and columns: photographs of 2020 to 2026, inside and out.
((window.HKCEC_WING=window.HKCEC_WING||{}).close=window.HKCEC_WING.close||{}).halls=K=>{
  const{T,hk,mat,m,body,box,beam,tube,wall,flat,strip,walk,out,under,plan:p,lights}=K,rev=a=>[...a].reverse(),rng=hk.rng(1997);
  const glow=(color,day,night)=>{const k=mat(color,.6,0,{emissive:color,emissiveIntensity:day});lights.push([k,day,night]);return k;};
  const lit=(color,day,night,warm="#c98f4a")=>{const k=mat(color,.85,0,{emissive:warm,emissiveIntensity:day});lights.push([k,day,night]);return k;};
  const lamp=glow("#ffe2b0",1.6,5),cove=glow("#ffd699",1.3,5),lantern=glow("#f4f6f2",.45,1.6);
  const warm=lit("#a8977c",.16,1),cream=lit("#c9c2b2",.20,1),pale=lit("#d9d4c8",.22,1),dusk=lit("#22282b",.02,1.5),timber=lit("#7a5638",.10,1);
  const rail=mat("#bccfd1",.45,.2),rod=mat("#93a4a8",.4,.3),collar=mat("#8d9a9e",.55,.1),glassRail=m.clear,concrete=mat("#a09f99",.75,.02);
  // Columns of the hall, seen through the pane: close to its own colour, so the cross bars lead.
  const shaft=mat("#9dbcc0",.6,.03,{emissive:"#5d7c80",emissiveIntensity:.3}),girth=mat("#7d999e",.6,.05);
  // Pale lattice ceilings; polished brown marble with light strips (photographs of September 2025).
  const ceiling=K.clad.tile(lit("#b9b5a9",.16,.9),{color:"#b9b5a9",grout:"#6f6c63",size:[600,600],joint:70,vary:.03,uv:true});
  const marble=K.clad.tile(mat("#664636",.22,.05,{emissive:"#3a2416",emissiveIntensity:.25}),{color:"#664636",grout:"#4a3328",size:[1200,600],joint:4,vary:.16,gloss:.5,uv:true}),strip2=mat("#c3b6a2",.25,.03);

  // ---- curtain wall: strong rails across, thin rods behind. What the panes mirror is one picture over the whole front.
  const curtain=(pts,y0,lid,{fine=1.55,truss=1,step=1.875})=>{
    for(let y=y0;y<66;y+=step)strip(rail,pts,y,.13,-.06,.16,{lid,step:1.2});
    for(let y=y0,n=0;y<66;y+=step,n++){const o=walk(pts,fine,-.12),i=walk(pts,fine,-truss,fine/2);
      for(let k=1;k<i.length;k++){const[a,b]=[i[k-1],i[k]];if(lid(b[0],b[1])<y+.3||lid(a[0],a[1])<y+.3)continue;if(n%2===0){beam(body,rod,[a[0],y,a[1]],[b[0],y,b[1]],.05);const q=o[k];if(q){beam(body,rod,[a[0],y,a[1]],[q[0],y,q[1]],.03);beam(body,rod,[q[0],y,q[1]],[b[0],y,b[1]],.03);}}}}
    for(const q of walk(pts,fine*2,-.1)){const h=lid(q[0],q[1])-.1;if(h>y0+1)beam(body,rod,[q[0],y0-1.2,q[1]],[q[0],h,q[1]],.025);}};
  const cloud=(c,w,h,n,a,y0=0)=>{for(let i=0;i<n;i++){const x=rng()*w,y=y0+rng()*(h-y0),r=h*(.10+rng()*.22),g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(232,241,242,${a})`);g.addColorStop(1,"rgba(232,241,242,0)");c.fillStyle=g;c.fillRect(0,0,w,h);}};
  const column=(x,z,r,y0,y1,rings=1.875)=>{tube(body,shaft,x,(y0+y1)/2,z,r,y1-y0);for(let y=y0+rings;y<y1-.3;y+=rings)tube(body,collar,x,y,z,r+.045,.09);};
  const spots=(poly,y,step,size=.26)=>{const xs=poly.map(q=>q[0]),zs=poly.map(q=>q[1]);for(let x=Math.min(...xs)+step/2;x<Math.max(...xs);x+=step)for(let z=Math.min(...zs)+step/2;z<Math.max(...zs);z+=step)if(K.inside(poly,x,z))box(body,lamp,x,y,z,size,.05,size);};
  // A storey's back wall: one pale surface with a light trough under the ceiling and a dark skirting.
  const storey=(pts,y0,y1,k)=>{wall(k,pts,y0,y1);strip(cove,pts,y1-.75,.18,.02,.24);strip(collar,pts,y0,.22,-.08,.09);};

  // ---- the hall under the arch: two foyers, then one tall room up to the roof.
  const{bow,inner,inset}=p,core=[[-42,96.6],...p.core.slice(1,-1),[44.8,90]],foyer=[...inset,...rev(core)];
  curtain(bow,13.08,under.bow,{});
  // January 2023: bright cloud stands in the lower panes, the dark underside of the arch in the upper ones.
  K.screen(bow,11.4,62,under.bow,1024,1024,(c,w,h,L)=>{const Y=y=>h-(y-11.4)/50.6*h,edge=x=>x<-14?30+(x+32)*.8:x<1?24:x<8?56-(x-1)*1.5:45.5-(x-8)*.95;c.clearRect(0,0,w,h);
    let g=c.createLinearGradient(0,h,0,0);g.addColorStop(0,"rgba(158,194,199,.46)");g.addColorStop(.45,"rgba(112,156,166,.30)");g.addColorStop(1,"rgba(44,78,88,.30)");c.fillStyle=g;c.fillRect(0,0,w,h);
    c.save();c.beginPath();const n=Math.round(L/1.55),P=walk(bow,L/n-1e-4);c.moveTo(0,0);for(let i=0;i<n;i++){const y=Y(13.08+Math.round((edge((P[i]??P.at(-1))[0])-13.08)/1.875)*1.875);c.lineTo(i/n*w,y);c.lineTo((i+1)/n*w,y);}c.lineTo(w,0);c.closePath();c.clip();g=c.createLinearGradient(0,h*.7,0,0);g.addColorStop(0,"rgba(20,44,52,.30)");g.addColorStop(1,"rgba(9,25,32,.50)");c.fillStyle=g;c.fillRect(0,0,w,h);c.restore();
    cloud(c,w,h,16,.16,h*.45);},{off:-.05});
  storey(core,11.3,18.1,warm);storey(core,18.6,25.6,cream);flat(marble,foyer,11.32);flat(marble,foyer,26.12);flat(marble,foyer,18.62);
  for(const y of[18.1,25.6]){flat(ceiling,foyer,y,{down:true});spots(foyer,y-.05,4.2,.2);strip(pale,inset,y-.1,.62,-.12,.02);}
  // Long pale curtains hang behind the two lowest rows of glass.
  {const pleats=K.hk.canvas(256,8,c=>{for(let x=0;x<256;x+=8){const v=Math.round(150+Math.sin(x*.19)*10+(x/8%2?16:-16));c.fillStyle=`rgb(${v-6},${v+6},${v+4})`;c.fillRect(x,0,8,8);}}),k=new T.MeshStandardMaterial({map:pleats,roughness:.95,side:T.DoubleSide,emissive:"#8a7a55",emissiveIntensity:0});lights.push([k,0,.8]);pleats.wrapS=pleats.wrapT=T.RepeatWrapping;pleats.repeat.set(1/5,1);
    const hang=out(bow,-.9),q=walk(hang,1);for(const[y0,y1]of[[11.35,15.95],[18.65,23.5]])for(let i=1;i<q.length;i++){if(Math.sin(i*.55+y0)+.35*Math.sin(i*1.7)<-.25)continue;wall(k,[q[i-1],q[i]].map(a=>[a[0],a[1]]),y0,y1);}}
  // The tall room behind: a plain wall, lighter at the foot; after dark its floors show as darker lines.
  wall(lit("#2c3d43",.02,1.7,"#dcae58"),core,26.1,inner);for(const y of[33.3,40.8,48.3])strip(lit("#5d6f72",.03,.5),core,y,.7,.02,.3,{lid:inner,step:3});strip(cove,core,26.9,.2,.02,.3);
  // Columns in pairs, set back from the glass: a thick one and a thin one, plates between them.
  for(const[x,z,r]of p.posts){const l=Math.hypot(x+6,z-88),ux=(-6-x)/l,uz=(88-z)/l,X=x+ux*.9,Z=z+uz*.9,h=under.bow(X,Z);tube(body,shaft,X,(h+10)/2,Z,r,h-10);for(let y=13.08;y<h-.3;y+=3.75)tube(body,girth,X,y,Z,r+.03,.08);
    const dx=ux*3.2,dz=uz*3.2,t=under.bow(x+dx,z+dz);tube(body,shaft,x+dx,(10+t)/2,z+dz,.42,t-10);for(let y=14.9;y<Math.min(h,t)-1;y+=3.75)beam(body,girth,[X,y,Z],[x+dx,y,z+dz],.26);}
  // The middle bay has seven fine uprights, and tall cloth panels some metres behind it.
  const mid=[[-11.9,123.3],[-7.1,123.7],[-1.9,123.95]];for(const q of walk(mid,1.43,-.16)){const h=under.bow(q[0],q[1]);box(body,rod,q[0],(27+h)/2,q[1],.05,h-27,.2);}
  ["#6a7274","#62696b","#6f7677","#666d6e"].forEach((c,i)=>{const x=-12+i*3,z=116.5;box(body,lit(c,.02,.9,"#d2a350"),x,(27+52)/2,z,2.9,25,.08);});
  for(let i=0;i<6;i++)beam(body,rod,[-12.4,34+i*3.6,118.5],[-1.2,29+i*3.1,119.5],.03);
  // Drum lanterns on posts along the edge of the upper foyer.
  for(const q of walk(inset,4.1,-.7,2)){tube(body,rail,q[0],26.95,q[1],.045,1.7);tube(body,lantern,q[0],28.1,q[1],.24,.55);tube(body,rail,q[0],28.42,q[1],.29,.06);}
  strip(rail,inset,27.15,.06,-.1,-.04);wall(glassRail,out(inset,-.07),26.15,27.1);strip(rail,inset,19.65,.06,-.1,-.04);wall(glassRail,out(inset,-.07),18.65,19.6);
  // Escalators between the foyers, side by side, on both sides of the middle.
  const moving=(x,y,z,rise,turn)=>{const e=window.HK_PROPS.escalator({hk,rise,flights:2,gap:.3,directions:["up","down"],balustrade:"glass",light:"skirt"});e.position.set(x,y,z);e.rotation.y=turn;body.add(e);};
  moving(-19,11.32,109,7.28,0);moving(13,18.62,106,7.48,Math.PI);
  for(const[y,z]of[[11.32,104],[18.62,103.5],[26.12,104]])for(const x of[-22,-8,6,18]){box(body,timber,x,y+.55,z,3.2,1.1,.8);box(body,lamp,x,y+1.14,z,3.1,.05,.7);}

  // ---- blue glass: floors, columns and a dark hall wall some metres behind the panes.
  const wing=(pts,y0,lid,{floors,d=4.5,step=5.2,r=.42,back=m.inside,hall=dusk})=>{const b=out(pts,-d);wall(hall,b,y0,lid);
    for(const y of floors){const f=[...out(pts,-.35),...rev(b)];if(Math.min(...pts.map(q=>lid(q[0],q[1])))>y+.5||floors.indexOf(y)<2){flat(m.floor,f,y);flat(ceiling,f,y-.5,{down:true});strip(cream,pts,y-.5,.43,-.4,-.3,{lid,step:2});strip(cove,b,y-.9,.14,.02,.2,{lid,step:2});}}
    for(const q of walk(pts,step,-1.3,step*.35)){const h=lid(q[0],q[1]);if(h>y0+2){tube(body,m.glowcol,q[0],(y0+h)/2,q[1],r,h-y0);}}};
  const{blueE,blueW}=p,tier=[18.6,26.1,33.6,41.1],lidE=under.east,lidW=under.west;
  m.glowcol=lit("#4fa9cf",.22,.8,"#3f9dc4");
  wing(blueE,10.4,lidE,{floors:tier});wing(blueW.slice(0,5),10.4,lidW,{floors:tier});wing(blueW.slice(4),10.4,()=>33.4,{floors:tier.slice(0,2),d:3});wing([[-72.2,74.2],[-54.8,84.8]],10.4,()=>33,{floors:tier.slice(0,2),d:4});
  const upper=[[45.6,91.1],[51.5,76.8],[56.1,61.5],[61.7,36.2],[70.5,22],[76.6,10.1]];
  {const b=out(upper,-7);wall(dusk,b,33.8,lidW);flat(m.floor,[...out(upper,-.3),...rev(b)],33.9);for(const[x,z]of[[49,78.4],[53,65.6],[57.1,48.9],[62.6,32.2],[65.8,26.8],[73.2,13.6]]){const h=lidW(x,z);tube(body,m.glowcol,x,(33.8+h)/2,z,.6,h-33.8);}
    for(let y=35.3;y<50;y+=1.72)strip(m.fin3??=mat("#4b6573",.4,.2),upper,y,.05,-.02,.12,{lid:lidW,step:2});}
  // Under the west wing the upper panes are nearly black, with bright blue uprights (December 2026).
  K.veil(upper,lidW,9);K.veil(blueW.slice(0,5),lidW,7);K.veil(blueE,lidE,7);K.veil(p.lobby,lidW,8);K.veil([[20.6,105.8],[32,102.4]],under.bow,26);K.veil([[-41.5,98.4],[-32.2,103]],under.bow,26);
  {const blue=lit("#2f86ab",.16,.7,"#3f9dc4");for(const q of walk(upper,7.2,-.25,2.4)){const h=lidW(q[0],q[1]);if(h>36)box(body,blue,q[0],(33.9+h)/2,q[1],.8,h-34.2,.1,Math.atan2(q[2],q[3]));}}
  // The bay below the louvres: tall panes with two rails, columns behind, a lit back wall.
  {const q=[[69.4,53.4],[70.6,54],[74,40.5],[77.1,25.5],[79.4,10.6],[80.1,4.4]].slice(1);for(const a of walk(q,2.8,.05))box(body,m.fin2??=mat("#56707c",.4,.3),a[0],14.1,a[1],.07,6.4,.16,Math.atan2(a[2],a[3]));for(const y of[12.9,15])strip(rail,q,y,.07,-.03,.12);wall(dusk,out(q,-3),10.9,17.3);flat(ceiling,[...out(q,-.1),...rev(out(q,-3))],17.25,{down:true});flat(m.floor,[...out(q,-.1),...rev(out(q,-3))],10.95);for(const a of walk(q,5.6,-1.2,2))tube(body,m.glowcol,a[0],14,a[1],.3,6.4);for(const a of walk(q,2.8,-1.6,1.4))box(body,lamp,a[0],17.2,a[1],.3,.05,.3);}
  // Uprights and ledges of the banded glass.
  for(const[pts,lid,foot]of[[blueE,lidE,10.4],[blueW.slice(0,5),lidW,10.4],[[[-72.2,74.2],[-54.8,84.8]],()=>33.8,10.4],[blueW.slice(4),()=>33.4,10.4]]){
    for(let y=10.3+1.3;y<50;y+=1.875)strip(m.paleEdge??=mat("#6f9fae",.4,.08),pts,y,.575,-.02,.1,{lid,step:1.5});
    for(const q of walk(pts,1.5,.03)){const h=lid(q[0],q[1]);if(h>foot+1)box(body,m.fin??=mat("#2f6b85",.4,.2),q[0],(foot+h)/2,q[1],.045,h-foot,.07,Math.atan2(-q[3],q[2]));}
}
  // A few panes of the striped glass stand lighter or darker, in long level runs.
  for(const[pts,lid]of[[blueE,lidE],[blueW.slice(0,5),lidW]])K.screen(pts,11.6,45,lid,512,512,(c,w,h)=>{c.clearRect(0,0,w,h);for(let i=0;i<34;i++){const y=Math.floor(rng()*18)*h/18,x=rng()*w;c.fillStyle=rng()<.5?"rgba(128,184,204,.16)":"rgba(6,34,54,.30)";c.fillRect(x,y,w*(.08+rng()*.3),h/18*.68);}cloud(c,w,h,5,.12);},{off:.06});

  // ---- the corner lobby: galleries with pale parapets, light under each, lifts of stairs, a tall lamp of glass scales.
  const{lobby,wallIn,ledge,behind}=p;
  curtain(lobby,7.455,lidW,{fine:2.1,truss:1.1});
  K.screen(lobby,7.5,44,lidW,512,512,(c,w,h)=>{c.clearRect(0,0,w,h);const g=c.createLinearGradient(0,h,0,0);g.addColorStop(0,"rgba(176,198,206,.20)");g.addColorStop(1,"rgba(120,150,162,.16)");c.fillStyle=g;c.fillRect(0,0,w,h);cloud(c,w,h,14,.13);},{off:-.05,step:2.1});
  // October 2020: floor above floor, each a long pale edge with a trough of light; pale walls far behind.
  const G=[8.2,11.9,18.9,26.4,33.9],tops=[11.2,17.9,25.4,32.9],deep=[...ledge,...rev(behind)];
  wall(timber,wallIn,.12,7.2);strip(cove,wallIn,6.5,.18,.02,.24);flat(marble,[...lobby,...rev(wallIn).slice(0,-1)],.14);
  for(const q of walk(lobby,3.6,-.3,1)){const a=[q[0],q[1]],b=[q[0]-q[2]*13,q[1]-q[3]*13];if(b[0]>68.5&&a[1]<3)beam(body,strip2,[a[0],.13,a[1]],[b[0],.13,b[1]],.06);}for(const d of[3.5,7.5])strip(strip2,out(lobby,-d),.1,.06,0,.34);
  G.forEach((y,i)=>{wall(cream,wallIn,y,i<4?tops[i]:lidW);strip(pale,ledge,y-1,1.45,-.3,.06);strip(cove,ledge,y-1.14,.13,-.5,-.05);strip(collar,ledge,y-1.02,.05,-.02,.1);flat(marble,deep,y+.02);flat(ceiling,deep,y-.95,{down:true});
    wall(glassRail,out(ledge,-.1),y+.46,y+1.1);strip(rail,ledge,y+1.1,.07,-.14,-.06);spots(deep,y-1,3.4,.16);if(i<4)strip(cove,wallIn,tops[i]-.7,.2,.05,.3);});
  // Columns in pairs of warm grey, tied by plates.
  for(const[x,z]of[[84.3,-16.8],[81.8,-34.8],[76,-54.5]]){const h=lidW(x,z),X=x-2.5,Z=z-.25,t=lidW(X,Z);tube(body,concrete,x,h/2,z,.62,h);tube(body,concrete,X,t/2,Z,.62,t);for(let y=4.2;y<h-1;y+=1.875)box(body,concrete,(x+X)/2,y,(z+Z)/2,1.5,.55,.4,.1);}
  // By the doors: a desk, two stands and a belt on posts.
  {const white=mat("#e4e6e4",.45,.03),belt=mat("#a8242c",.7,0),post=mat("#b9bdbe",.3,.6);for(const[x,z]of[[79.6,-25],[78.8,-29.2]])box(body,white,x,1.25,z,.95,2.3,.55,.1);box(body,white,77.4,.65,-27,1,1.05,3.2,.1);box(body,strip2,77.4,1.2,-27,1.2,.06,3.4,.1);
    let a;for(const[x,z]of[[76.5,-34],[76.2,-36],[75.9,-38],[75.5,-40],[73.5,-40.3],[71.5,-40.6]]){tube(body,post,x,.62,z,.032,.98);tube(body,post,x,.17,z,.17,.04);if(a)box(body,belt,(x+a[0])/2,1.02,(z+a[1])/2,Math.hypot(x-a[0],z-a[1]),.06,.02,Math.atan2(-(z-a[1]),x-a[0]));a=[x,z];}}
  {const k=mat("#a9c9c4",.35,.1,{emissive:"#f0c27a",emissiveIntensity:.18});lights.push([k,.18,1.5]);const g=new T.CylinderGeometry(1.25,1.25,24,14,26,true),q=g.toNonIndexed();const v=q.getAttribute("position");for(let i=0;i<v.count;i++){const s=Math.sin(Math.atan2(v.getZ(i),v.getX(i))*7+v.getY(i)*3.4)*.05;v.setX(i,v.getX(i)*(1+s));v.setZ(i,v.getZ(i)*(1+s));}q.computeVertexNormals();const o=new T.Mesh(q,k);o.position.set(80.6,20,-3.4);body.add(o);for(const y of[8,32])tube(body,collar,80.6,y,-3.4,1.4,.12);}
  moving(78.6,.14,-46,8.06,-Math.PI/2);
  // White lattice girders under the roof.
  {const q=walk(lobby,3.1,-3.6),y=(a,d)=>lidW(a[0],a[1])-d;for(let i=1;i<q.length;i++){const[a,b]=[q[i-1],q[i]];beam(body,m.steel,[a[0],y(a,.7),a[1]],[b[0],y(b,.7),b[1]],.2);beam(body,m.steel,[a[0],y(a,2.6),a[1]],[b[0],y(b,2.6),b[1]],.2);beam(body,m.steel,i%2?[a[0],y(a,.7),a[1]]:[a[0],y(a,2.6),a[1]],i%2?[b[0],y(b,2.6),b[1]]:[b[0],y(b,.7),b[1]],.13);}
    for(const a of walk(lobby,3.1,-.2))beam(body,m.steel,[a[0],y(a,.9),a[1]],[a[0]-a[2]*3.4,y(a,2.6),a[1]-a[3]*3.4],.12);}

  // ---- the louvred box: dark halls behind its glass.
  {const b=out(p.west,-5);wall(dusk,b,11.3,33.6);for(const y of[11.35,18.9,26.4]){flat(m.floor,[...out(p.west,-.5),...rev(b)],y);strip(cream,p.west,y-.5,.43,-.62,-.5);}for(const y of[18.4,25.9,33.3]){flat(ceiling,[...out(p.west,-.5),...rev(b)],y,{down:true});strip(cove,b,y-.5,.14,.02,.2);}
    for(const q of walk(p.west,6,-1.6,2.5))tube(body,m.glowcol,q[0],22.4,q[1],.5,22);}

  for(const[k,o]of[[m.blue,.36],[m.west,.34],[m.green,.3]]){const day=k.opacity;K.nights.push(n=>{k.opacity=n?o:day;});}
  // ---- after dark: the undersides of the arch and of the wings, lit from the glass outwards.
  {const D=K.W.shells,ring=f=>[...f.outer.map(q=>[q[1],q[2]]),...rev(f.inner.map(q=>[q[1],q[2]]))];
    K.glow(bow,[...D.bow.rim,[33.7,86.7],[-42.3,80]],under.bow,(x,z)=>{const l=Math.hypot(x+6,z-88);return[(x+6)/l,(z-88)/l];});
    K.glow([...blueW.slice(0,5),...upper.slice(1)],ring(D.west),under.west);K.glow(p.lobby.slice(1,4),ring(D.west),under.west);K.glow(blueE,ring(D.east),under.east);K.glow(p.upE,ring(D.east),under.east);}
};
