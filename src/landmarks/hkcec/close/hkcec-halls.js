// Behind the glass: foyers, galleries, columns, escalators and lamps, and the steel that holds the panes. Close only.
// Spacing of bars (1.875 m), floors (7.5 m) and columns: photographs of 2020 to 2026, inside and out.
((window.HKCEC_WING=window.HKCEC_WING||{}).close=window.HKCEC_WING.close||{}).halls=K=>{
  const{T,hk,mat,m,body,box,beam,tube,wall,flat,strip,walk,out,under,plan:p,lights}=K,rev=a=>[...a].reverse(),rng=hk.rng(1997);
  const glow=(color,day,night)=>{const k=mat(color,.6,0,{emissive:color,emissiveIntensity:day});lights.push([k,day,night]);return k;};
  const lit=(color,day,night,warm="#c98f4a")=>{const k=mat(color,.85,0,{emissive:warm,emissiveIntensity:day});lights.push([k,day,night]);return k;};
  const lamp=glow("#ffe2b0",1.6,2.8),cove=glow("#ffd699",1.3,2.4),lantern=glow("#f4f6f2",.45,1.6);
  const warm=lit("#8a7150",.12,1),cream=lit("#b5aa95",.14,1),ceiling=lit("#9c9078",.10,.9),dusk=lit("#22282b",.02,.42),door=lit("#4a3d30",.05,.35),opening=lit("#15181a",.0,.25);
  const rail=mat("#a3b3b8",.45,.25),rod=mat("#8b989d",.4,.35),shaft=mat("#8faab2",.6,.05),collar=mat("#8d9a9e",.55,.1),glassRail=m.clear;
  const tints=[["#a9c6d6",.42],["#5f93b4",.34],["#2b2620",.44],["#cfd8da",.38],["#16222b",.42]].map(([c,opacity])=>mat(c,.35,.05,{transparent:true,opacity,depthWrite:false,side:T.DoubleSide}));

  const sheen=[["#86b1c1",.27],["#79a7b8",.24],["#9dbec8",.31],["#0d1e27",.30],["#123046",.34]].map(([c,opacity])=>mat(c,.35,.05,{transparent:true,opacity,depthWrite:false,side:T.DoubleSide}));
  // After dark the light of the halls hangs in the glass itself.
  for(const k of[...sheen,...tints]){k.emissive.set("#d79a45");lights.push([k,0,.62]);}
  const deepBlue=[["#0d3a58",.5],["#6fb0c9",.24],["#154f72",.42],["#0b2c44",.55]].map(([c,opacity])=>mat(c,.35,.05,{transparent:true,opacity,depthWrite:false,side:T.DoubleSide}));

  // ---- curtain wall: rails outside, a flat truss at each of them behind, rods from floor to roof, panes of many tones.
  const curtain=(pts,y0,lid,{fine=1.55,truss=1,tint,step=1.875})=>{
    for(let y=y0;y<66;y+=step)strip(rail,pts,y,.09,-.06,.13,{lid,step:1.2});
    for(let y=y0,n=0;y<66;y+=step,n++){const o=walk(pts,fine,-.12),i=walk(pts,fine,-truss,fine/2);
      for(let k=1;k<i.length;k++){const[a,b]=[i[k-1],i[k]];if(lid(b[0],b[1])<y+.3||lid(a[0],a[1])<y+.3)continue;if(n%2===0){beam(body,rod,[a[0],y,a[1]],[b[0],y,b[1]],.055);const q=o[k];if(q){beam(body,rod,[a[0],y,a[1]],[q[0],y,q[1]],.035);beam(body,rod,[q[0],y,q[1]],[b[0],y,b[1]],.035);}}}}
    for(const q of walk(pts,fine,-.1)){const h=lid(q[0],q[1])-.1;if(h>y0+1)beam(body,rod,[q[0],y0-1.2,q[1]],[q[0],h,q[1]],.03);}
    // Clouds and houses in the panes: blocks a few panes wide, each pane set at its own slight angle.
    const L=walk(pts,fine),cells=Math.floor((62-y0)/step),map=new Map();
    for(let n=0;n<tint;n++){const k=Math.floor(rng()*tints.length),w=1+Math.floor(rng()*5),h=1+Math.floor(rng()*6),u=Math.floor(rng()*L.length),v=Math.floor(Math.pow(rng(),1.4)*cells);for(let a=u;a<u+w;a++)for(let b=v;b<v+h;b++)if(rng()<.86)map.set(a+","+b,k);}
    for(const[key,k]of map){const[a,b]=key.split(",").map(Number),q=L[a],r=L[a+1];if(!q||!r)continue;const y=y0+b*step+.09,t=y+step-.09;if(Math.min(lid(q[0],q[1]),lid(r[0],r[1]))<t)continue;wall(tints[k],[[q[0]-q[2]*.05,q[1]-q[3]*.05],[r[0]-r[2]*.05,r[1]-r[3]*.05]],y,t);}};
  const column=(x,z,r,y0,y1,rings=1.875)=>{tube(body,shaft,x,(y0+y1)/2,z,r,y1-y0);for(let y=y0+rings;y<y1-.3;y+=rings)tube(body,collar,x,y,z,r+.045,.09);};
  const spots=(poly,y,step,size=.26)=>{const xs=poly.map(q=>q[0]),zs=poly.map(q=>q[1]);for(let x=Math.min(...xs)+step/2;x<Math.max(...xs);x+=step)for(let z=Math.min(...zs)+step/2;z<Math.max(...zs);z+=step)if(K.inside(poly,x,z))box(body,lamp,x,y,z,size,.05,size);};
  // A storey's back wall: panels, dark doorways with a frame, a strip of light under the ceiling.
  const storey=(pts,y0,y1,k,{bay=7,w=3,h=2.9}={})=>{wall(k,pts,y0,y1);strip(cove,pts,y1-.75,.16,.02,.22);strip(collar,pts,y0,.22,-.08,.09);
    for(const q of walk(pts,bay,.17,bay/2)){const t=[-q[3],q[2]].map(v=>-v),a=[q[0]+t[0]*w/2,q[1]+t[1]*w/2],b=[q[0]-t[0]*w/2,q[1]-t[1]*w/2];const s=(b[0]-a[0])*q[3]-(b[1]-a[1])*q[2];const[c,d]=s<0?[b,a]:[a,b];
      wall(opening,[c,d],y0+.01,y0+h);strip(collar,[c,d],y0+h,.18,-.02,.12);box(body,lamp,q[0]+q[2]*.35,y0+h+.55,q[1]+q[3]*.35,.5,.07,.14,Math.atan2(t[1],-t[0]));}
    for(const q of walk(pts,bay,.06,0))box(body,collar,q[0],(y0+y1)/2,q[1],.16,y1-y0,.16);};

  // ---- the hall under the arch: two foyers, then one tall room up to the roof.
  const{bow,inner,inset}=p,core=[[-42,96.6],...p.core.slice(1,-1),[44.8,90]],foyer=[...inset,...rev(core)];
  curtain(bow,13.08,under.bow,{tint:9});
  // The sky stands in the lower panes, and the dark underside of the arch in the upper ones; the border runs in steps.
  {const q=walk(bow,1.55),edge=x=>x<-14?27+(x+32)*.75:x<1.5?0:x<8?57-(x-1)*1.7:45-(x-8)*.95;
    for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],top=edge(a[0]),s=Math.round((top-13.125)/3.75)*3.75+13.125;
      for(let y=13.125;y<60;y+=1.875){if(Math.min(under.bow(a[0],a[1]),under.bow(b[0],b[1]))<y+1.9||Math.abs(y-25)<2.4||Math.abs(y-17.5)<1.6)continue;const bright=y<s,r=.5+.5*Math.sin(Math.floor(i/3)*2.3+Math.floor(y/5.6)*1.7)*.9+(rng()-.5)*.1;if(!top||rng()<.04)continue;
        wall(sheen[bright?(r<.35?1:r<.85?0:2):(r<.75?3:4)],[[a[0]-a[2]*.09,a[1]-a[3]*.09],[b[0]-b[2]*.09,b[1]-b[3]*.09]],y+.05,y+1.84);}}}
  storey(core,11.3,18.1,warm,{w:3.6});storey(core,18.6,25.6,cream,{w:4.2,h:3.4});flat(m.floor,foyer,11.32);
  for(const y of[18.1,25.6]){flat(ceiling,foyer,y,{down:true});spots(foyer,y-.05,3.4);strip(cream,inset,y,.42,-.12,.02);}
  wall(lit("#20282c",.02,1.9,"#d2a350"),core,26.1,inner);
  // Columns in pairs: a thick one at the glass, a thin one behind, plates between them.
  for(const[x,z,r]of[[-12.9,122,.95],[-1,122.7,.95],[4.4,119.8,.7],[11.4,114,.7],[16,109.2,.7],[20.3,104.6,.7],[-17.4,118.6,.7],[-22.9,112.6,.7],[-27.3,107.3,.7],[-31.6,102,.7]]){const h=under.bow(x,z);
    for(let y=11.2;y<h-.3;y+=1.875)tube(body,collar,x,y,z,r+.05,.1);
    const l=Math.hypot(x+6,z-88),dx=(-6-x)/l*3,dz=(88-z)/l*3,t=under.bow(x+dx,z+dz);tube(body,shaft,x+dx,(10+t)/2,z+dz,.42,t-10);for(let y=13;y<Math.min(h,t)-1;y+=3.75)beam(body,collar,[x+dx*.2,y,z+dz*.2],[x+dx,y,z+dz],.28);}
  // The middle bay has seven fine uprights, and tall cloth panels some metres behind it.
  const mid=[[-11.9,123.3],[-7.1,123.7],[-1.9,123.95]];for(const q of walk(mid,1.43,-.16)){const h=under.bow(q[0],q[1]);box(body,rail,q[0],(27+h)/2,q[1],.07,h-27,.26);}
  ["#5f5b52","#3b3a38","#6d6f6e","#4d4a44","#747a7c","#2d2e2f","#625f57","#3a3a39"].forEach((c,i)=>{const x=-12.6+i*1.5,z=116.5;box(body,lit(c,0,.75,"#d2a350"),x,(27+52)/2,z,1.35,25,.08);});
  for(let i=0;i<6;i++)beam(body,rod,[-12.4,34+i*3.6,118.5],[-1.2,29+i*3.1,119.5],.035);
  // Drum lanterns on posts along the edge of the upper foyer.
  for(const q of walk(inset,4.1,-.7,2)){tube(body,rail,q[0],26.95,q[1],.045,1.7);tube(body,lantern,q[0],28.1,q[1],.24,.55);tube(body,rail,q[0],28.42,q[1],.29,.06);}
  strip(rail,inset,27.15,.06,-.1,-.04);wall(glassRail,out(inset,-.07),26.15,27.1);strip(rail,inset,19.65,.06,-.1,-.04);wall(glassRail,out(inset,-.07),18.65,19.6);
  // Escalators between the foyers, side by side, on both sides of the middle.
  const moving=(x,y,z,rise,turn)=>{const e=window.HK_PROPS.escalator({hk,rise,flights:2,gap:.3,directions:["up","down"],balustrade:"glass",light:"skirt"});e.position.set(x,y,z);e.rotation.y=turn;body.add(e);};
  moving(-19,11.32,109,7.28,0);moving(13,18.62,106,7.48,Math.PI);
  for(const[y,z]of[[11.32,104],[18.62,103.5],[26.12,104]])for(const x of[-22,-8,6,18]){box(body,cream,x,y+.55,z,3.2,1.1,.8);box(body,lamp,x,y+1.14,z,3.1,.05,.7);}

  // ---- blue glass: floors, columns and a dark hall wall some metres behind the panes.
  const wing=(pts,y0,lid,{floors,d=4.5,step=5.2,r=.42,back=m.inside,hall=dusk})=>{const b=out(pts,-d);wall(hall,b,y0,lid);
    for(const y of floors){const f=[...out(pts,-.35),...rev(b)];if(Math.min(...pts.map(q=>lid(q[0],q[1])))>y+.5||floors.indexOf(y)<2){flat(m.floor,f,y);flat(ceiling,f,y-.5,{down:true});strip(cream,pts,y-.5,.43,-.4,-.3,{lid,step:2});strip(cove,b,y-.9,.14,.02,.2,{lid,step:2});}}
    for(const q of walk(pts,step,-1.3,step*.35)){const h=lid(q[0],q[1]);if(h>y0+2){tube(body,m.glowcol,q[0],(y0+h)/2,q[1],r,h-y0);}}};
  const{blueE,blueW}=p,tier=[18.6,26.1,33.6,41.1],lidE=under.east,lidW=under.west;
  m.glowcol=lit("#6ea6bf",.10,.3,"#3f8fb4");
  wing(blueE,10.4,lidE,{floors:tier});wing(blueW.slice(0,5),10.4,lidW,{floors:tier});wing(blueW.slice(4),10.4,()=>33.4,{floors:tier.slice(0,2),d:3});wing([[-72.2,74.2],[-54.8,84.8]],10.4,()=>33,{floors:tier.slice(0,2),d:4});
  const upper=[[45.6,91.1],[51.5,76.8],[56.1,61.5],[61.7,36.2],[70.5,22],[76.6,10.1]];
  {const b=out(upper,-7);wall(dusk,b,33.8,lidW);flat(m.floor,[...out(upper,-.3),...rev(b)],33.9);for(const[x,z]of[[49,78.4],[53,65.6],[57.1,48.9],[62.6,32.2],[65.8,26.8],[73.2,13.6]]){const h=lidW(x,z);tube(body,m.glowcol,x,(33.8+h)/2,z,.6,h-33.8);}
    for(let y=35.3;y<50;y+=1.72)strip(m.fin3??=mat("#7d9dae",.4,.2),upper,y,.07,-.02,.12,{lid:lidW,step:2});}
  // The bay below the louvres: tall panes with two rails, columns behind, a lit back wall.
  {const q=[[69.4,53.4],[70.6,54],[74,40.5],[77.1,25.5],[79.4,10.6],[80.1,4.4]].slice(1);for(const a of walk(q,2.8,.05))box(body,m.fin2??=mat("#56707c",.4,.3),a[0],14.1,a[1],.07,6.4,.16,Math.atan2(a[2],a[3]));for(const y of[12.9,15])strip(rail,q,y,.07,-.03,.12);wall(dusk,out(q,-3),10.9,17.3);flat(ceiling,[...out(q,-.1),...rev(out(q,-3))],17.25,{down:true});flat(m.floor,[...out(q,-.1),...rev(out(q,-3))],10.95);for(const a of walk(q,5.6,-1.2,2))tube(body,m.glowcol,a[0],14,a[1],.3,6.4);for(const a of walk(q,2.8,-1.6,1.4))box(body,lamp,a[0],17.2,a[1],.3,.05,.3);}
  // Uprights and ledges of the banded glass.
  for(const[pts,lid,foot]of[[blueE,lidE,10.4],[blueW.slice(0,5),lidW,10.4],[[[-72.2,74.2],[-54.8,84.8]],()=>33.8,10.4],[blueW.slice(4),()=>33.4,10.4]]){
    for(let y=10.3+1.3;y<50;y+=1.875)strip(m.paleEdge??=mat("#8fb8c4",.4,.08),pts,y,.575,-.02,.1,{lid,step:1.5});
    for(const q of walk(pts,1.5,.03)){const h=lid(q[0],q[1]);if(h>foot+1)box(body,m.fin??=mat("#3c7f9b",.4,.2),q[0],(foot+h)/2,q[1],.045,h-foot,.07,Math.atan2(-q[3],q[2]));}
    const Q=walk(pts,1.5);for(let n=0;n<26;n++){const k=Math.floor(rng()*4),u=Math.floor(rng()*Q.length),v=Math.floor(rng()*16),w=2+Math.floor(rng()*6),h=1+Math.floor(rng()*4);
      for(let a=u;a<u+w;a++)for(let b=v;b<v+h;b++){const q=Q[a],r=Q[a+1],y=10.3+b*1.875;if(!q||!r||Math.min(lid(q[0],q[1]),lid(r[0],r[1]))<y+1.3)continue;wall(deepBlue[k],[[q[0]-q[2]*.05,q[1]-q[3]*.05],[r[0]-r[2]*.05,r[1]-r[3]*.05]],y,y+1.3);}}}

  // ---- the corner lobby: galleries with pale parapets, light under each, lifts of stairs, a tall lamp of glass scales.
  const{lobby,wallIn,ledge,behind}=p;
  curtain(lobby,7.455,lidW,{fine:2.1,truss:1.1,tint:70});
  const G=[8.2,11.9,18.9,26.4,33.9],tops=[11.4,18.2,25.7,33.2,40];
  storey(rev(rev(wallIn)),.12,7.2,warm,{bay:6});
  G.forEach((y,i)=>{const b=wallIn;wall(i%2?warm:cream,b,y,i<4?tops[i]:lidW);strip(cream,ledge,y-.7,1.05,-.12,0);strip(cove,ledge,y-.86,.14,-.16,-.04);flat(m.floor,[...ledge,...rev(behind)],y);flat(ceiling,[...ledge,...rev(behind)],y-.7,{down:true});
    wall(glassRail,out(ledge,-.06),y+.36,y+1.05);strip(rail,ledge,y+1.05,.07,-.1,-.03);spots([...ledge,...rev(behind)],y-.76,2.6,.2);
    strip(cove,b,(tops[i]??40)-.5,.16,.05,.25);for(const q of walk(b,5.5,.08,2.5)){const w=2.4,a=Math.atan2(-q[2],q[3]);box(body,i%2?door:opening,q[0],y+1.35,q[1],w,2.7,.1,Math.atan2(-q[3],-q[2])+Math.PI/2);}});
  for(const[x,z]of[[84.3,-16.8],[81.8,-34.8],[76,-54.5]]){const h=lidW(x,z);for(let y=2;y<h-.5;y+=1.875)tube(body,collar,x,y,z,.75,.09);for(const[a,b]of[[-2.1,.6],[-2.1,-1]]){tube(body,shaft,x+a,h/2,z+b,.36,h);}for(let y=3;y<h-1;y+=3.75)box(body,collar,x-1.2,y,z-.2,1.9,.34,.3);}
  {const k=mat("#a9c9c4",.35,.1,{emissive:"#f0c27a",emissiveIntensity:.18});lights.push([k,.18,1.5]);const g=new T.CylinderGeometry(1.25,1.25,24,14,26,true),q=g.toNonIndexed();const v=q.getAttribute("position");for(let i=0;i<v.count;i++){const s=Math.sin(Math.atan2(v.getZ(i),v.getX(i))*7+v.getY(i)*3.4)*.05;v.setX(i,v.getX(i)*(1+s));v.setZ(i,v.getZ(i)*(1+s));}q.computeVertexNormals();const o=new T.Mesh(q,k);o.position.set(80.6,20,-3.4);body.add(o);for(const y of[8,32])tube(body,collar,80.6,y,-3.4,1.4,.12);}
  moving(78.6,.14,-46,8.06,-Math.PI/2);
  // White lattice girders under the roof.
  {const q=walk(lobby,3.1,-3.6),y=(a,d)=>lidW(a[0],a[1])-d;for(let i=1;i<q.length;i++){const[a,b]=[q[i-1],q[i]];beam(body,m.steel,[a[0],y(a,.7),a[1]],[b[0],y(b,.7),b[1]],.2);beam(body,m.steel,[a[0],y(a,2.6),a[1]],[b[0],y(b,2.6),b[1]],.2);beam(body,m.steel,i%2?[a[0],y(a,.7),a[1]]:[a[0],y(a,2.6),a[1]],i%2?[b[0],y(b,2.6),b[1]]:[b[0],y(b,.7),b[1]],.13);}
    for(const a of walk(lobby,3.1,-.2))beam(body,m.steel,[a[0],y(a,.9),a[1]],[a[0]-a[2]*3.4,y(a,2.6),a[1]-a[3]*3.4],.12);}

  // ---- the louvred box: dark halls behind its glass.
  {const b=out(p.west,-5);wall(dusk,b,11.3,33.6);for(const y of[11.35,18.9,26.4]){flat(m.floor,[...out(p.west,-.5),...rev(b)],y);strip(cream,p.west,y-.5,.43,-.62,-.5);}for(const y of[18.4,25.9,33.3]){flat(ceiling,[...out(p.west,-.5),...rev(b)],y,{down:true});strip(cove,b,y-.5,.14,.02,.2);}
    for(const q of walk(p.west,6,-1.6,2.5))tube(body,m.glowcol,q[0],22.4,q[1],.5,22);}
};
