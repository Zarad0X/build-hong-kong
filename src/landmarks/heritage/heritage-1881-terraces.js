// The two curved shop terraces, the steps and water wall between them, the lawns and the Canton Road front.
// Lines are read off the landscape plan at about 0.2 m; `Z` stretches its scale to the orthophoto.
window.heritageTerraces=k=>{
  const {T,map,group,v,L,lerp,tau,m,box,cyl,sphere,beam,face,frame,between,flat,wall,solid,offset,sweep,turned,rect,arc,archBay,pane,random,inst,cone,globe,grove}=k;
  const Z=z=>z>12?12+(z-12)*1.02:z,Q=q=>q.map(([x,z])=>[x,Z(z)]);
  const site=group("heritage_1881_levels"),shops=group("heritage_1881_terraces"),steps=group("heritage_1881_steps"),garden=group("heritage_1881_landscape");
  const G=L.first,S=L.second,H=L.hotel,rng=random(1881);

  // ---------- Pots of clipped fig on the pedestals ----------
  // `loose`: the thin grey-green shrubs on the ground (25.jpg, 01.jpg); otherwise the clipped balls of the terraces.
  function ball(p,x,y,z,r=.46,loose=false){
    if(map){inst(p,globe,m.leaf,v(x,y,z),v(r,r,r));return;}
    inst(p,globe,m.leafCore,v(x,y,z),loose?v(r*.6,r*.5,r*.6):v(r*.86,r*.86,r*.86));
    const n=54,a0=rng()*tau;
    for(let i=0;i<n;i++){
      const h=1-2*(i+.5)/n,a=a0+i*2.39996,q=Math.sqrt(1-h*h),out=v(q*Math.cos(a),h,q*Math.sin(a)),light=.7+.35*(h+1)/2+.2*rng();if(loose&&(h<-.55||rng()<.45))continue;
      grove.clip(v(x,y,z).addScaledVector(out,r*(loose?.62+.6*rng():.9+.05*rng())),out,Math.min(.4,r*.8),loose?[.74*light,.72*light,.6*light]:[.98*light,.84*light,.5*light],rng);
    }
  }
  function pot(p,x,y,z,r=.46){inst(p,cone,m.pot,v(x,y+.27,z),v(.27,.54,.27));cyl(p,m.pot,x,y+.54,z,.31,.08);cyl(p,m.pot,x,y+.03,z,.24,.06);ball(p,x,y+.62+r*.8,z,r);}
  function tub(x,z){inst(shops,cone,m.pot,v(x,.5,z),v(.24,1,.24));ball(shops,x,1.3,z,.42,true);}
  k.pot=pot;k.Z=Z;
  // A pedestal with its pot, as they stand along every parapet.
  function post(x,y,z,a,{h=1.15,potted=true}={}){k.pedestal(shops,m.stoneTrim,x,y,z,a,h);if(potted)pot(shops,x,y+h+.05,z);}

  // ---------- Plan lines, west to east ----------
  const low={west:Q([[-26.3,45.1],[-22.6,42.3],[-18.9,40.3],[-15,38.5],[-11,37.1],[-5.5,35.9]]),east:Q([[5.6,35.9],[11.3,37.1],[15.3,38.5],[19.2,40.2],[22.8,42.3],[26.5,44.8]])};
  const mid={west:Q([[-26.3,37.8],[-21.4,35.3],[-17,33.6],[-12.3,32.1],[-7.5,31.1]]),east:Q([[8,31.1],[12.6,32.1],[17.1,33.5],[21.4,35.4],[25.4,37.8],[29.2,40.6],[33.9,42.9],[36.9,45.9]])};
  const midIn={west:Q([[-7.5,31.1],[-5.3,26],[-5.2,22.8]]),east:Q([[5.4,22.8],[5.4,26],[8,31.1]])};
  const DR=[31,Z(28.7),8.7];
  const top={west:Q([[-25.6,33.2],[-23.2,29.6],[-19.7,27.6],[-14,26],[-10.2,20.3]]),east:Q([[9.8,20.3],[14.1,26],[19.7,27.7],[23,29.1]])};
  const drumArc=arc(DR[0],DR[1],DR[2],Math.PI*.985,Math.PI*.32,map?8:20);
  const W0=-7.4,W1=7.4,bow=Z(16.9),waterLine=Array.from({length:map?7:17},(_,i)=>{const t=lerp(-1,1,i/(map?6:16));return [t*W1,bow-1.35*(1-t*t)];});

  // ---------- Ground: the terraces as solid steps of land ----------
  const back=(line,z)=>[...line,[line.at(-1)[0],z],[line[0][0],z]];
  const lowLine=[...low.west,...low.east],midLine=[...mid.west,...midIn.west.slice(1)],midEast=[...midIn.east.slice(0,-1),...mid.east];
  flat(site,m.pave1,[...lowLine,[38.2,46.4],[38.2,Z(38)],[26,Z(20)],[-26.3,Z(20)]],G);
  flat(site,m.pave1,[...midLine,[-5.2,Z(17)],[-26.3,Z(17)]],S);flat(site,m.pave1,[...midEast,[37,Z(36)],[24,Z(20)],[5.4,Z(17)]],S);
  flat(site,m.pave1,[[-5.2,Z(23.2)],[5.4,Z(23.2)],[5.4,Z(16.9)],[7.4,Z(16.9)],...waterLine.slice(1,-1).toReversed(),[-7.4,Z(16.9)],[-5.2,Z(16.9)]],S+.005);
  // Everything at hotel level: main block garden, the raised walk to the signal tower and the west lawn.
  const hotel=[[-53.6,-46],[29.6,-46],[29.6,Z(20.2)],...arc(DR[0],DR[1],DR[2],-Math.PI*.55,Math.PI*.32,map?8:20).slice(1),...drumArc.toReversed().slice(1),
    ...top.east.toReversed(),[9.8,Z(16.9)],...waterLine.toReversed(),[-10.2,Z(16.9)],...top.west.toReversed(),[-25.6,Z(63)],[-36,Z(61)],[-37,Z(52)],[-36.4,Z(43.4)],[-46.6,Z(42)]];
  flat(site,m.lawn,hotel,H);
  const walks=[rect(-24.5,9,24.5,Z(16.6)),rect(-29.2,Z(9),-26.1,Z(63.6)),rect(-32.4,-31.5,-29.4,14),rect(-29.4,-35,-25.2,-31.5),rect(23.8,-40,28.6,18),rect(-25,-46,22,-40.2),rect(-41.5,-36.6,-25,-31.4),
    [[-25,Z(16.6)],[-19,Z(16.6)],[-19,Z(20.5)],[-21,Z(21.6)],[-24,Z(21.3)],[-25,Z(20)]],[[19.4,Z(16.6)],[25,Z(16.6)],[25,Z(20.3)],[21,Z(22)],[19.4,Z(20)]]];
  for(const w of walks)flat(site,m.pave2,w,H+.03);

  // ---------- Entablatures ----------
  const pick=q=>map?q.filter((_,i)=>i%2===0||i===q.length-1):q;
  const edge=(line,y,o)=>sweep(shops,m.curveTrim,line,pick([[0,-.55],[.07,-.5],[.07,-.36],[.16,-.3],[.16,-.2],[.34,-.1],[.36,.04],[.3,.08],[-.3,.08]]).map(([d,h])=>[d,y+h]),o);
  const frieze=(line,y,h)=>sweep(shops,m.curve,line,[[-.5,y],[0,y],[0,y+h]]);

  // ---------- Ground floor: segmental arches of pinkish granite, globe lamps on the piers (21.jpg, 56.jpg) ----------
  let lampAt=[];
  function arcade(line){
    for(let i=1;i<line.length;i++){
      const f=between(shops,line[i-1],line[i]);
      archBay(f,m.stone,m.stoneTrim,0,f.w,0,G-.5,{open:f.w-1.15,spring:1.95,rise:.78,thick:.55,ring:.2,key:.34});
      const front=pane(shops,m.shopfront,line[i-1],line[i],0,2.85,-.55);k.shopfront?.(front,2.85,-.55,i%3!==1);
      if(!map)flat(shops,m.ceiling,offset([line[i-1],line[i]],-.02).concat(offset([line[i-1],line[i]],-.56).toReversed()),2.86,{down:true});
      const w=Math.max(1.4,f.w-2.2);
      k.balustrade(shops,...[-1,1].map(s=>{const q=f.at(s*(f.w/2-.32),0,-.02);return [q.x,q.z];}),G+.08);
      // Plain panel in the middle of each length of balustrade.
      f.box(m.stoneTrim,0,G+.56,-.02,w*.42,.7,.24);
    }
    for(const [i,[x,z]] of line.entries()){
      const n=offset(line,1)[i],a=Math.atan2(n[0]-x,n[1]-z),f=frame(shops,x,z,a);
      f.box(m.stoneTrim,0,(G-.5)/2,.02,.62,G-.5,.3);f.box(m.stoneTrim,0,.2,.06,.76,.4,.36);if(!map)f.box(m.stoneTrim,0,1.96,.07,.74,.12,.34);
      post(x,G+.05,z,a);
      const q=f.at(0,2.35,.56);lampAt.push(q);sphere(shops,m.opal,q.x,q.y,q.z,.19);
      if(!map){beam(shops,m.black,f.at(0,2.7,.16),f.at(0,2.7,.56),.035);beam(shops,m.black,f.at(0,2.25,.16),f.at(0,2.68,.5),.025);cyl(shops,m.black,q.x,q.y+.23,q.z,.07,.12);
        // Slender grey tubs with a bush beside each pier (54.jpg).
        const t=f.at(0,0,.85);tub(t.x,t.z);}
    }
  }
  arcade(low.west);arcade(low.east);edge(low.west,G);edge(low.east,G);

  // ---------- First terrace: clustered columns before shop windows, a planted edge and iron rail above ----------
  function terrace(line,y0,y1,{columns=true,rail=true}={}){
    const inner=offset(line,-.85),hang=offset(line,.1);
    for(let i=1;i<line.length;i++){
      const w=Math.hypot(inner[i][0]-inner[i-1][0],inner[i][1]-inner[i-1][1]);if(w<.3)continue;
      const f=pane(shops,w>3?m.shopfront:m.pane,inner[i-1],inner[i],y0,y1-y0-.86);if(w>3)k.mullions?.(f,y0,y1-y0-1.1);f.box(m.dark,0,y0+.06,.03,w,.12,.08);f.box(m.stone,0,y1-.98,-.02,w,.3,.1);
      if(rail){const r=offset([line[i-1],line[i]],-.5);k.ironRail(shops,...r,y1+.05);}
    }
    if(!map)flat(shops,m.ceiling,[...line,...inner.toReversed()],y1-.87,{down:true});
    frieze(line,y1-.86,.4);edge(line,y1);
    // The trough and the green hanging over the cornice.
    sweep(shops,m.stoneTrim,offset(line,.06),[[.18,y1+.04],[.2,y1+.34],[.06,y1+.34],[.04,y1+.1]]);
    grove.shrubs(hang.map(([x,z])=>[x,y1+.12,z]),{height:.42,width:.55,kind:"light",seed:Math.round(line[0][0]*9)});
    if(columns)for(let i=0;i<line.length;i++){
      const [x,z]=offset(line,-.3)[i],n=offset(line,1)[i],a=Math.atan2(n[0]-line[i][0],n[1]-line[i][1]),f=frame(shops,x,z,a),h=y1-y0-.86;
      f.box(m.stoneTrim,0,y0+.14,0,1.02,.28,.56);f.box(m.stoneTrim,0,y0+h-.08,0,1.02,.16,.56);
      for(const s of [-1,1]){f.cyl(m.stoneTrim,s*.27,y0+h/2,0,.155,h);if(!map){f.cyl(m.stoneTrim,s*.27,y0+.34,0,.2,.12);f.cyl(m.stoneTrim,s*.27,y0+h-.24,0,.2,.14);}}
      f.box(m.stone,0,y1-.5,.1,.95,.66,.5);
      if(rail)post(x,y1,z,a,{h:1.05});
    }
  }
  terrace(mid.west,G,S);terrace(mid.east,G,S);
  for(const q of [midIn.west,midIn.east]){terrace(q,G,S,{columns:false});}
  for(const [x,z] of [midIn.west[1],midIn.west[2],midIn.east[0],midIn.east[1]])post(x,S,z,0,{h:1.05});
  terrace(top.west,S,H);terrace(top.east,S,H);
  // The round terrace of the preserved tree: a plain curved wall with coupled columns (56.jpg, 70.jpg).
  wall(shops,m.curve,arc(DR[0],DR[1],DR[2]-.25,Math.PI*.985,Math.PI*.32,map?8:20),S,H);edge(drumArc,H);frieze(drumArc,H-.9,.4);
  sweep(shops,m.curveTrim,drumArc,[[0,S],[.12,S],[.12,S+.35],[0,S+.42]]);
  grove.shrubs(drumArc.filter((_,i)=>i%2===0).map(([x,z])=>[x,H+.1,z]),{height:.5,width:.6,kind:"light",seed:71});
  for(let i=0;i<5;i++){
    const t=lerp(Math.PI*.9,Math.PI*.36,i/4),x=DR[0]+Math.cos(t)*DR[2],z=DR[1]+Math.sin(t)*DR[2],f=frame(shops,x,z,Math.PI/2-t),h=H-S-.86;
    for(const s of [-1,1])f.cyl(m.stoneTrim,s*.3,S+h/2,-.05,.16,h);f.box(m.stoneTrim,0,S+.16,-.05,1.1,.32,.5);f.box(m.stoneTrim,0,S+h-.08,-.05,1.1,.16,.5);post(x,H,z,Math.PI/2-t,{h:.7});
  }
  if(!map)for(let i=1;i<drumArc.length;i+=2){const a=drumArc[i-1],b=drumArc[Math.min(i+1,drumArc.length-1)];k.ironRail(shops,...offset([a,b],-.6),H+.02);}
  // Café block beyond it: glass front under a planted roof (70.jpg).
  {
    const q=Q([[33.6,37],[37.6,35],[42.6,43.4],[39.3,45.4]]),o=k.outward(q);
    solid(shops,m.soil,m.stone,q,S+2.9,S+3.9,{under:true});wall(shops,m.pane,offset(o,-.3,true),S,S+2.9,true);sweep(shops,m.stoneTrim,o,[[0,S+3.8],[.12,S+3.86],[.12,S+4.05],[0,S+4.05]],{closed:true});
    grove.cover(q,{y:S+3.95,height:.6,kind:"green",seed:9});flat(site,m.pave1,Q([[29,40.6],[33.6,36.6],[39.3,45.4],[37.2,46.2]]),S+.01);
    wall(shops,m.stone,Q([[36.9,45.9],[42.8,44.2],[42.6,30],[39.5,27]]),0,S);
    // The landing behind the last arch closes against the hill (56.jpg).
    wall(shops,m.stone,Q([[25.6,43.4],[38.2,43.4]]),0,G);wall(shops,m.stone,Q([[25.6,40],[38.2,46.3]]),G,S);flat(shops,m.soffit,[...mid.east.slice(3),...Q([[38,40],[29,36]])],S-.86,{down:true});
  }

  // ---------- Centre: granite steps between sloping parapets, an escalator on each side (07.jpg, 69.jpg) ----------
  const z0=Z(23.6),z1=Z(31),n=20,rise=(S-G)/n;
  for(let i=0;i<n;i++){const z=lerp(z1,z0,(i+.5)/n);box(steps,m.steps,.2,G+rise*(i+.5)-.6,z,3.7,rise+1.2,(z1-z0)/n+.01);if(!map)box(steps,m.stoneTrim,.2,G+rise*(i+1)-.012,z+(z1-z0)/n/2-.03,3.7,.026,.05);}
  k.bow?.(steps,z1,G,rise);
  for(const [x,s] of [[-1.85,-1],[2.25,1]]){
    face(steps,m.stoneTrim,[v(x-.2,G+.95,z1),v(x+.2,G+.95,z1),v(x+.2,S+.95,z0),v(x-.2,S+.95,z0)]);
    for(const q of [-.2,.2]){const a=[v(x+q,G,z1),v(x+q,G,z0),v(x+q,S+.95,z0),v(x+q,G+.95,z1)];face(steps,m.stoneTrim,q>0?a:a.toReversed());}
    for(const [y,z] of [[G,z1+.15],[S,z0-.15]])k.pedestal(steps,m.stoneTrim,x,y,z,0,1.45,.78);
    if(s<0)grove.shrubs([[x+s*.55,G+.3,z1-.4],[x+s*.55,S+.1,z0]],{height:.6,width:.5,kind:"green",seed:x*9});
    k.escalator(steps,[x+s*1.75,G,Z(31)],[x+s*1.75,S,Z(22.2)]);
  }
  // Water runs down a curved wall of rough golden stone between battered white cheeks (07.jpg).
  wall(steps,m.golden,waterLine,S+1.05,H-.35);wall(steps,m.wet,waterLine,H-.35,H+.02);
  wall(steps,m.stoneTrim,offset(waterLine,.35),S,S+1.05);flat(steps,m.water,[...offset(waterLine,.32),...waterLine.toReversed()],S+.92);
  for(const s of [-1,1]){
    const a=s*W1,b=s*9.8,z=Z(16.95),q=[v(a-s*.05,S,z+.5),v(b,S,z+.5),v(b,H+.05,z),v(a+s*.75,H+.05,z)];face(steps,m.ashlar,s>0?q:q.toReversed());
    face(steps,m.ashlar,s>0?[v(a-s*.05,S,z+.5),v(a+s*.75,H+.05,z),v(a+s*.75,H+.05,z-1.6),v(a-s*.05,S,z-1.6)]:[v(a-s*.05,S,z-1.6),v(a+s*.75,H+.05,z-1.6),v(a+s*.75,H+.05,z),v(a-s*.05,S,z+.5)]);
    k.lampPost(steps,s*8.3,S,Z(18.1));
    // Side stairs climb behind the upper shops to the hotel garden.
    const x0=s*9.9,x1=s*18.2,zc=Z(18.5);
    for(let i=0;i<(map?14:28);i++){const N=map?14:28,x=lerp(x0,x1,(i+.5)/N),h=lerp(S,H,(i+1)/N);box(steps,m.steps,x,(S+h)/2-.3,zc,Math.abs(x1-x0)/N+.01,h-S+.6,2.5);}
    for(const e of [-1.4,1.4]){beam(steps,m.stoneTrim,v(x0,S+.75,zc+e),v(x1,H+.75,zc+e),.28,.24);const f=[v(x0,S,zc+e),v(x1,S,zc+e),v(x1,H+.75,zc+e),v(x0,S+.75,zc+e)];face(steps,m.stoneTrim,(e>0)===(s>0)?f:f.toReversed());}
    for(const z of [Z(16.4),Z(20.3)])post(s*18.4,H,z,0);
  }
  // Walls behind the escalators and the side stairs.
  wall(steps,m.stone,[[-9,Z(22.1)],[9.2,Z(22.1)]],G,S);for(const x of [-1,1])wall(steps,m.ashlar,x<0?[[-18.4,Z(20.3)],[-18.4,Z(17.1)],[-7.4,Z(17.1)]]:[[7.4,Z(17.1)],[18.4,Z(17.1)],[18.4,Z(20.3)]],S,H);
  k.ironRail(steps,[-9.6,Z(15.2)],[9.6,Z(15.2)],H+.05);
  flat(steps,m.water,[...Array.from({length:9},(_,i)=>{const t=-1+i/4;return [t*9.4,11.9+1.6*t*t];}),[7.4,Z(16)],...waterLine.slice(1,-1).toReversed().map(([x,z])=>[x,z-.1]),[-7.4,Z(16)]],H+.07);
  // ---------- Entrance under the steps: a bowed basin that spills in front of the hall (01.jpg, 69.jpg) ----------
  {
    const zf=Z(35.9),B=t=>[t*5.1,zf+.2+2.55*(1-t*t)],N=map?8:22,line=Array.from({length:N+1},(_,i)=>B(-1+2*i/N));
    sweep(steps,m.stoneTrim,line,[[-1.1,G-1.3],[-.1,G-1.3],[.02,G-1.2],[.02,G-1.04],[.16,G-.98],[.16,G-.86],[-.5,G-.86]]);
    flat(steps,m.stoneTrim,[...offset(line,.1),[4.9,zf-.9],[-4.9,zf-.9]],G-.87);
    flat(steps,m.shade,[...offset(line,-1.1),[4.6,zf-3],[-4.6,zf-3]],G-1.3,{down:true});
    // Bowed parapet above, with the names cut into it.
    const par=[[-5.5,zf],[-4.2,zf-.1],[-3.2,zf-.75],[-1.6,zf-.5],[0,zf-.4],[1.6,zf-.5],[3.2,zf-.75],[4.2,zf-.1],[5.6,zf]];
    wall(steps,m.stone,par,G-1.3,G+.08);edge(par,G);
    for(let i=1;i<par.length;i++)if(i!==4&&i!==5)k.balustrade(steps,par[i-1],par[i],G+.08);
    box(steps,m.stoneTrim,0,G+.62,zf-.42,2.5,1.08,.34);
    k.letters(steps,"1881",1.5,.36,v(0,G+.64,zf-.23),"#6b6259");k.letters(steps,"HERITAGE",2.1,.23,v(0,G-.71,zf-.385),"#5d554d");
    for(const x of [-4.2,4.2])k.pedestal(steps,m.stoneTrim,x,G+.05,zf-.1,0,1.15);
    // A dark doorway in a plain stone wall behind a half-round step; no pools since 2021 (01.jpg, 25.jpg, 28.jpg).
    box(steps,m.void,.05,1.15,zf-1.9,9.6,2.3,.1);for(const s of [-1,1])box(steps,m.stone,.05+s*2.95,1.15,zf-1.8,3.7,2.3,.12);box(steps,m.dark,.05,2.2,zf-1.76,2.2,.1,.1);
    for(const x of [-4.95,5.05])box(steps,m.stone,x,1.15,zf-.9,.75,2.3,1.9);
    solid(steps,m.pave1,m.stoneTrim,[...arc(0,zf+.2,2.75,Math.PI,0,map?8:20),[2.75,zf-1.7],[-2.75,zf-1.7]],0,.15);
    for(const s of [-1,1]){
      k.falls?.(steps,B,s,G);
      // Upright boards and tall tubs on both sides of the way in.
      box(steps,m.black,s*2.35,1.02,zf+2.5,.86,2.04,.3);box(steps,m.warm,s*2.35,1.2,zf+2.66,.6,1.2,.02);
      tub(s*3.35,zf+2.7);tub(s*4.1,zf+2.3);tub(s*5.3,zf+1.6);
    }
  }

  // ---------- West: the raised walk crosses the way in from Canton Road (25.jpg, 68.jpg) ----------
  {
    const walk=Q([[-25.6,33.2],[-25.6,63]]),far=Q([[-37,52],[-36.2,43.6]]),south=Q([[-36,61],[-37,52]]);
    const deckOutline=Q([[-25.6,33.2],[-25.6,63],[-36,61],[-37,52],[-36.3,43.6],[-31.7,43.6],[-31.7,33.2]]),y=L.deck-3;
    flat(shops,m.soffit,deckOutline,y,{down:true});
    if(!map){const inside=(x,z)=>x>-35.6&&x<-26.4&&z>Z(45.6)&&z<Z(60.4);for(let x=-34.9;x<-26;x+=1.7)for(let z=Z(46.6);z<Z(60);z+=1.7)if(inside(x,z))for(const [i,q] of [.62,.44].entries()){
      const c=rect(x-q,z-q,x+q,z+q),h=y-.004-i*.004;flat(shops,i?m.coffer:m.soffit2,c,h,{down:true});}}
    // The bridge face: plain fascia, deep mouldings, planting and rail.
    const profile=[[-.9,y],[-.75,y+.3],[-.75,y+.34],[-.5,y+.6],[-.5,y+.64],[-.25,y+.9],[-.25,y+.94],[0,y+1.2],[0,y+2.1],[.08,y+2.2],[.08,y+2.4],[.28,y+2.6],[.3,H-.1],[0,H]];
    for(const q of [walk.toReversed(),south.concat(far.slice(1))])sweep(shops,m.stone,q,map?profile.filter((_,i)=>i%2===0||i===13):profile);
    const E=Q([[-25.6,63],[-25.6,33.2]]);
    k.ironRail(shops,Q([[-26,63]])[0],Q([[-26,46]])[0],H+.02);k.ironRail(shops,Q([[-26,46]])[0],Q([[-26,29]])[0],H+.02);
    grove.shrubs(E.map(([x,z])=>[x+.05,H+.05,z]),{height:.5,width:.7,kind:"light",seed:33});
    wall(shops,m.stone,Q([[-31.7,33.15],[-25.7,33.15]]),G,y+.4);
    // Hedges on both sides of the lawn beside the walk (13.jpg).
    grove.shrubs(Q([[-30,24],[-30,62]]).map(([x,z])=>[x,H,z]),{height:.75,width:1,kind:"green",seed:34});
    grove.shrubs(Q([[-35.5,45],[-35.9,52],[-35,60]]).map(([x,z])=>[x,H,z]),{height:.75,width:1,kind:"green",seed:35});
    // Steps and an escalator from the forecourt up to the first terrace (23.jpg, 25.jpg).
    // On plan they run down to the south-west, the escalators on the side of the road.
    const A=[-29.2,Z(43.2)],B=[-36.4,Z(49.6)],f=between(shops,B,A),N=map?10:21,at=(u,d)=>{const q=f.at(u,0,d);return [q.x,q.z];},e=f.w/2;
    for(let i=0;i<N;i++)f.box(m.steps,((i+.5)/N-.5)*f.w,G*(i+1)/N/2,1.9,f.w/N+.01,G*(i+1)/N,2.5);
    for(const d of [.5,3.3]){const q=[[-e,0,d],[e,0,d],[e,G+.85,d],[-e,.85,d]];f.quad(m.stone,q);f.quad(m.stone,[[e,0,d-.3],[-e,0,d-.3],[-e,.85,d-.3],[e,G+.85,d-.3]]);
      beam(shops,m.stoneTrim,f.at(-e,.9,d-.15),f.at(e,G+.9,d-.15),.14,.44);for(const [u,y] of [[-e-.2,0],[e+.2,G]]){const q=f.at(u,0,d-.15);k.pedestal(shops,m.stoneTrim,q.x,y,q.z,f.a,1.35,.7);}}
    for(const d of [-.7,-2.3]){const [x0,z0]=at(-e,d),[x1,z1]=at(e,d);k.escalator(shops,[x0,0,z0],[x1,G,z1]);}
    solid(shops,m.pave1,m.stone,[[-31.8,Z(33)],[-25.6,Z(33)],[-25.6,Z(45)],at(e,3.4),at(e,-3.4)],0,G);
    solid(shops,m.stone,m.stone,[[-37.2,Z(33)],[-31.7,Z(33)],at(e,-3.3),at(-e+2.4,-3.3),[-37.2,Z(43.6)]],0,H-.05);
  }

  // ---------- Canton Road front: seven round arches under a balustrade (33.jpg, 67.jpg) ----------
  const canton=group("heritage_1881_canton_road");
  {
    const line=z=>[lerp(-53.4,-46.9,(z+46)/(Z(42)+46)),z],yb=L.canton,top=H-.35,zs=[-44.5,-31.2,-22.4,-13.5,-4.5,4.3,13.2,22.1,31,Z(41.5)];
    for(let i=1;i<zs.length;i++){
      const a=line(zs[i-1]),b=line(zs[i]),f=between(canton,a,b);
      if(i>1&&i<9){
        archBay(f,m.ashlar,m.stoneTrim,0,f.w,yb,yb+8.1,{open:5.2,spring:yb+4.1,rise:2.6,thick:.9,ring:.55,key:.6});
        k.archRing?.(f,yb);
        const q=[-2.7,2.7].map(u=>{const c=f.at(u,0,-.9);return [c.x,c.z];});pane(canton,m.shops?.[i%3]??m.pane,...q,yb,6.9);
        // Lit windows on both sides of the doors, bronze frames up into the arch.
        for(const s of [-1,1]){f.box(m.warm,s*1.75,yb+1.75,-.86,1.35,2.1,.05);f.box(m.dark,s*1.75,yb+.35,-.8,1.6,.7,.16);f.box(m.dark,s*.95,yb+2.6,-.8,.12,5.2,.14);if(!map)f.box(m.dark,s*2.52,yb+2,-.8,.1,4,.12);}
        f.box(m.dark,0,yb+(i%3?3.5:4.2),-.8,5.2,i%3?.5:.2,.14);if(!map&&i%3){f.box(m.dark,0,yb+1.6,-.8,.08,3.2,.1);const n=12;for(let j=0;j<n;j++){const t=Math.PI*j/n,o=Math.PI*(j+1)/n;beam(canton,m.dark,f.at(.95*Math.cos(t),yb+5.1+.95*Math.sin(t),-.8),f.at(.95*Math.cos(o),yb+5.1+.95*Math.sin(o),-.8),.1,.12);}}
      }else f.quad(m.ashlar,[[-f.w/2,-.3,0],[f.w/2,-.3,0],[f.w/2,yb+8.1,0],[-f.w/2,yb+8.1,0]]);
      // Doubled pilasters with bases and capitals between the arches.
      if(i<9)for(const s of [-1,1]){const g=frame(canton,b[0],b[1],f.a);g.box(m.stoneTrim,s*.72,yb+4.05,.16,.9,8.1,.6);if(!map)for(let j=0;j<4;j++)g.box(m.stoneTrim,s*.72,yb+1.55+j*.72,.24,1,.44,.62);g.box(m.stoneTrim,s*.72,yb+.55,.2,1.06,1.1,.66);g.box(m.stoneTrim,s*.72,yb+4.1,.18,1.02,.3,.62);g.box(m.stoneTrim,s*.72,yb+7.7,.2,1.06,.36,.68);}
      k.balustrade(canton,...[a,b],top,{h:1.1,step:map?1.2:.36});
    }
    const all=zs.map(line);
    sweep(canton,m.stoneTrim,all,pick([[0,yb+8.05],[.12,yb+8.15],[.12,yb+8.5],[.2,yb+8.6],[.2,yb+9.2],[.4,yb+9.45],[.62,yb+9.6],[.62,yb+9.85],[.1,yb+10],[0,top]]));
    for(const z of zs){const [x,q]=line(z);k.pedestal(canton,m.stoneTrim,x+.05,top,q,0,1.4,.9);sphere(canton,m.stoneTrim,x+.05,top+1.65,q,.36,.3);}
    k.piers?.(canton,all,yb,top);
    // Returns of the block at both ends, and the glass-roofed shops behind (landscape plan).
    wall(canton,m.ashlar,[line(Z(41.5)),[-36.4,Z(43.4)]],0,H);wall(canton,m.ashlar,[[29.6,-46],line(-44.5)],-1.2,H);
    flat(canton,m.pave2,[...all,...offset(all,-1.2).toReversed()],yb+.01);
    solid(canton,m.frost,m.stone,[[-48.4,-18],[-43,-18],[-43,13.6],[-46.2,13.6]],H,H+.9);
  }
  // A lattice-glass pavilion stands on the forecourt (09.jpg).
  {
    const q=Q([[-45,47.6],[-43.8,43.6],[-38.9,45.2],[-40.4,49.3]]),o=k.outward(q),h=6.9;
    wall(canton,m.glass,o,L.canton,h,true);flat(canton,m.glass,q,h-.1);wall(canton,m.warm,offset(o,-1.1,true),L.canton,3.7,true);
    for(let i=0;i<4;i++){
      const f=between(canton,o[i],o[(i+1)%4]),e=f.w/2;
      for(const y of [L.canton+.1,2.2,3.8,5.4,h])f.box(m.silver,0,y,.02,f.w,.09,.09);for(const s of [-1,1])f.box(m.silver,s*e,(h+L.canton)/2,0,.09,h-L.canton,.09);
      k.lattice?.(canton,f,e);
    }
  }
  // East wall of the garden above the service drive, and the podium behind.
  wall(site,m.ashlar,[[42.6,Z(29)],[29.6,Z(20.2)],[29.6,-46]],-.3,H);sweep(site,m.stoneTrim,[[29.6,Z(20.2)],[29.6,-46]],[[0,H-.3],[.15,H-.25],[.15,H+.5],[-.2,H+.5],[-.2,H]]);

  // ---------- Planting ----------
  const Y=H+.02,g=grove;
  for(const [i,[x,z,h,w]] of [[-4.4,.4,12.6,13],[4.6,1.4,11.8,13],[.6,-4,14.6,13.5],[-.6,4.2,12.4,13],[.3,0,16.4,12.5]].entries())g.tree(DR[0]+x,Y-3.4,DR[1]+z,h,{kind:"camphor",spread:w,seed:10+i});               // T10 on the plan; 56.jpg
  g.tree(-41,Y-3,Z(26.6),17.5,{kind:"camphor",spread:19,seed:96});g.tree(-29.5,Y,Z(26.4),14.5,{kind:"camphor",spread:14,seed:97}); // T96; 28.jpg
  g.tree(-47.5,Y,-37.5,12.5,{kind:"camphor",spread:14,seed:130});               // T130
  for(const [i,x] of [-10.5,-4.9,3.6,9.6].entries())for(const [h,reach,q] of map?[[0,2.2,0]]:[[-.1,2.6,0],[.1,2.2,9],[.3,1.7,17]])g.palm(x,Y,10.8,5.3+(i%2)*.4+h,{kind:"fan",reach,lean:0,tint:[1.22,.98,1.05],seed:i+1+q});
  for(const [i,x] of [-4.6,0,4.7].entries())g.palm(x,Y,-5.2,4.4,{kind:"date",reach:2.4,seed:20+i});
  // Two files of slender trees on the west lawn (28.jpg; places from the landscape plan) and a third by the shops' roof.
  for(let i=0;i<6;i++){const z=5.4-i*5.1;g.tree(-35.4,Y,z,9+rng()*1.6,{kind:"slender",spread:5.6,seed:60+i});g.tree(-41.6,Y,z+.8,8.4+rng(),{kind:"acacia",thin:.35,spread:5.4,seed:70+i});}
  g.tree(-35.5,Y,14,8,{kind:"acacia",spread:7,seed:81});
  for(const [i,[x,z]] of [[-8.5,-28.6],[-2.6,-29],[3.2,-29],[7.6,-28.6],[-8.6,-22.4],[7.9,-22.4]].entries())g.tree(x,Y,z,4.7,{kind:"acacia",thin:.82,spread:2.4,seed:40+i});
  for(let i=0;i<12;i++){const z=-42+i*5.2;g.tree(lerp(30.6,41,(z+46)/62)+.4,L.street,z,6.6,{kind:"terminalia",spread:4.6,seed:100+i});}
  g.shrubs([[-33,Y,6],[-33,Y,-28]],{height:.75,width:.9,kind:"green",seed:28});g.shrubs([[25.4,Y,-4],[25.4,Y,-39]],{height:1.6,width:1.3,kind:"green",seed:29});
  g.cover(rect(-31,-4,-25.9,8.4).map(([x,z])=>[x*.97+-.6,z]),{y:Y,height:.5,kind:"dark",seed:30});
  g.cover([...top.west.slice(1,4),[-19.4,Z(21)],[-24,Z(22)]].map(([x,z])=>[x,z-.8]),{y:Y,height:.45,kind:"green",seed:31});
  g.cover([[10.6,Z(20.8)],[17,Z(20.8)],[16.4,Z(25)],[14.4,Z(24.6)]],{y:Y,height:.45,kind:"green",seed:32});
  g.cover(arc(DR[0],DR[1],7.6,0,tau,16).slice(0,-1),{y:Y,height:.4,kind:"dark",seed:36});
};
