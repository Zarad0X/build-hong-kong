// The former Marine Police Headquarters (1884): verandah front, cross-shaped end pavilions, rear court and stable.
// Bay widths and storey heights are scaled from 07.jpg, the pavilion plan from the landscape plan and 73.jpg.
window.heritageHeadquarters=k=>{
  const {T,map,group,lights,v,L,m,box,cyl,sphere,beam,face,frame,between,flat,wall,solid,sweep,rect,archBay,pane,connected,inst,drum}=k;
  const Y=L.hotel,F=[Y+.12,Y+4.25,Y+8.25,Y+12.15];
  const hq=group("heritage_1881_headquarters"),roof=group("heritage_1881_roofs"),court=group("heritage_1881_court"),stable=group("heritage_1881_stable");
  // Cornices: the storey bands and the heavier one under the eaves.
  const BAND=[[0,-.5],[.06,-.44],[.06,-.3],[.12,-.24],[.2,-.12],[.32,-.06],[.34,.04],[0,.09]];
  const EAVE=[[0,-.7],[.08,-.62],[.08,-.4],[.22,-.26],[.42,-.12],[.46,.06],[.4,.12],[0,.14]];
  const course=(line,y,p=BAND,o)=>sweep(hq,m.trim,line,(map?p.filter((_,i)=>i!==1&&i!==3):p).map(([d,h])=>[d,y+h]),o);

  function lamp(p,q,r=.12){
    if(map)return;
    cyl(p,m.black,q.x,q.y+.42,q.z,.012,.75);cyl(p,m.black,q.x,q.y+.17,q.z,r*.75,.05);cyl(p,m.black,q.x,q.y-.2,q.z,r*.6,.03);
    cyl(p,m.opal,q.x,q.y-.02,q.z,r*.55,.3);
    for(let i=0;i<4;i++){const a=i*Math.PI/2+.4;cyl(p,m.black,q.x+r*Math.cos(a),q.y-.02,q.z+r*Math.sin(a),.009,.38);}
    if(!connected){const l=new T.PointLight("#ffd39a",10,7,2);l.position.set(q.x,q.y-.3,q.z);lights.add(l);}
  }
  // Timber French doors with louvred shutters folded back against the wall (62.jpg, 64.jpg).
  function doors(f,u,y,d,w,h,{open=true,fan=false}={}){
    f.box(m.void,u,y+h/2,d+.02,w,h,.02);
    f.box(m.wood,u,y+h+.06,d+.07,w+.3,.12,.12);for(const s of [-1,1])f.box(m.wood,u+s*(w/2+.07),y+h/2,d+.07,.14,h,.12);
    f.box(m.pane,u,y+h*.45,d+.04,w-.1,h*.9,.02);
    if(map)return;
    f.box(m.wood,u,y+h*.74,d+.07,w,.09,.07);f.box(m.wood,u,y+h*.37,d+.07,.1,h*.74,.07);
    for(const s of [-1,1]){
      f.box(m.wood,u+s*w*.25,y+.3,d+.06,w*.48,.6,.05);f.box(m.wood,u+s*w*.25,y+h*.56,d+.06,w*.48,.05,.05);
      f.box(m.wood,u+s*w*.47,y+h*.37,d+.06,.07,h*.74,.05);
      if(open){const s0=u+s*(w/2+.17+w*.23);f.box(m.louvre,s0,y+h/2,d+.1,w*.46,h-.1,.05);}
    }
    for(const x of [-.25,0,.25])f.box(m.wood,u+x*w,y+h*.87,d+.06,.04,h*.24,.05);
  }

  // ---------- Verandah front: 8 bays, the end ones narrower ----------
  const main=frame(hq,0,9),back=frame(hq,0,5.8),X=14.5,W=3.983,E=2.55;
  const bays=Array.from({length:8},(_,i)=>i===0?[-X+E/2,E]:i===7?[X-E/2,E]:[-X+E+(i-.5)*W,W]);
  for(const y of F.slice(0,3)){solid(hq,m.deckPave,m.shade,rect(-X,5.7,X,8.98),y-.3,y,{under:false});if(!map)flat(hq,m.ceiling,rect(-X,5.8,X,8.6),y-.31,{down:true});}
  back.box(m.white,0,(F[0]+F[2])/2,-.15,2*X,F[2]-F[0],.3);
  back.box(m.brickIn,0,(F[2]+F[3])/2,-.15,2*X,F[3]-F[2],.3);
  for(const [i,[u,w]] of bays.entries()){
    const end=i===0||i===7,open=end?1.62:2.86;
    archBay(main,m.white,m.trim,u,w,F[0]-.12,F[1]-.42,{open,spring:F[0]+(end?2.72:2.2),rise:open/2,thick:.62,ring:.24,key:.28});
    if(!end){k.balustrade(hq,[u-open/2,8.72],[u+open/2,8.72],F[0]);}
    if(!map&&!end){
      // Quatrefoil roundels between the arches (65.jpg).
      const q=main.at(u+w/2,F[0]+3.28,.02),t=new T.Quaternion().setFromEuler(new T.Euler(Math.PI/2,0,0));
      if(i<7){inst(hq,drum,m.trim,q,v(.3,.07,.3),t);inst(hq,drum,m.shade,q.clone().add(v(0,0,.012)),v(.23,.07,.23),t);
        for(const [x,y] of [[.1,0],[-.1,0],[0,.1],[0,-.1]])inst(hq,drum,m.trim,q.clone().add(v(x,y,.03)),v(.085,.06,.085),t);}
    }
    k.console?.(main,u,F[0]+(end?2.72:2.2)+open/2+.2,.06);
    doors(back,u,F[0],0,end?1.2:1.7,2.75,{fan:true});
    doors(back,u,F[1],0,end?1.2:1.55,2.7);
    if(end)doors(back,u,F[2],0,1.1,2.6);else{doors(back,u-.7,F[2],0,1.35,2.6,{open:false});
      const x=u+1.05;back.box(m.wood,x,F[2]+1.75,.04,.86,1.5,.08);back.box(m.pane,x,F[2]+1.75,.06,.7,1.34,.06);if(!map)for(const y of [1.45,2.02])back.box(m.wood,x,F[2]+y,.1,.7,.05,.02);}
    lamp(hq,main.at(u,F[1]-1.25,-1.5));lamp(hq,main.at(u,F[2]-1.15,-1.5));lamp(hq,main.at(u,F[3]-1.35,-1.5));
    // First gallery: white cast iron between grey granite columns. Second gallery: a ring and cross in each bay.
    const a=u-w/2+.34,b=u+w/2-.34;
    pane(hq,m.railWhite,[a,8.8],[b,8.8],F[1]+.06,.92);main.box(m.trim,u,F[1]+1,-.2,b-a,.05,.09);
    const g=frame(hq,u,8.8),half=(b-a)/2;g.quad(m.railMotif,[[-half,F[2]+.06,0],[half,F[2]+.06,0],[half,F[2]+.98,0],[-half,F[2]+.98,0]],[[1.7-half,0],[1.7+half,0],[1.7+half,.92],[1.7-half,.92]]);
    main.box(m.trim,u,F[2]+1,-.2,b-a,.05,.09);
  }
  const pairs=Array.from({length:7},(_,i)=>-X+E+i*W);
  for(const u of pairs){const y=F[0]+2.2;main.box(m.band,u,(F[0]-.12+y)/2,.02,1.0,y-F[0]+.12,.14);main.box(m.trim,u,y+.02,.04,1.16,.12,.26);main.box(m.trim,u,y-.09,.03,1.08,.1,.2);main.box(m.trim,u,F[0]+.12,.04,1.1,.34,.2);}
  for(const u of [-X+.02,...pairs,X-.02]){
    const edge=Math.abs(u)>X-.1,at=edge?[u-Math.sign(u)*.2]:[u-.31,u+.31];
    for(const x of at){
      const c=main.at(x,0,-.22);
      cyl(hq,m.granite,c.x,(F[1]+F[2]-.62)/2+.05,c.z,.17,F[2]-F[1]-1.05);
      main.box(m.granite,x,F[1]+.12,-.22,.46,.24,.46);main.box(m.trim,x,F[2]-.8,-.22,.42,.2,.42);
      if(!map){cyl(hq,m.granite,c.x,F[1]+.29,c.z,.21,.1);cyl(hq,m.trim,c.x,F[2]-.95,c.z,.2,.08);main.box(m.trim,x,F[2]-.56,-.12,.24,.3,.36);}
      cyl(hq,m.trim,c.x,(F[2]+F[3]-.5)/2,c.z,.115,F[3]-F[2]-.5);
      if(!map){main.box(m.trim,x,F[2]+.08,-.22,.3,.16,.3);main.box(m.trim,x,F[3]-.52,-.22,.3,.12,.3);cyl(hq,m.trim,c.x,F[2]+1.05,c.z,.14,.06);}
    }
    if(!edge)main.box(m.trim,u,F[2]-.68,-.22,1.1,.12,.44);
  }
  for(const u of [pairs[1],pairs[5]])cyl(hq,m.trim,u,(F[1]+F[3])/2,9.06,.07,F[3]-F[1]);
  main.box(m.white,0,F[2]-.42,-.24,2*X,.42,.4);main.box(m.trim,0,F[3]-.3,-.24,2*X,.44,.36);
  course([[-X,9],[X,9]],F[1]);course([[-X,9],[X,9]],F[2]);course([[-X,9],[X,9]],F[3]+.12,EAVE);
  if(!map)for(let x=-X+.2;x<X;x+=.42)main.box(m.trim,x,F[2]-.29,.09,.16,.14,.12);
  // The front slope is tiled, the rest of the roof is flat (aerial).
  face(roof,m.tile,[v(-X,F[3]+.24,9.3),v(X,F[3]+.24,9.3),v(X,F[3]+.95,6.2),v(-X,F[3]+.95,6.2)]);
  solid(hq,m.flatRoof,m.white,rect(-X,-6.4,X,5.6),Y,F[3]+.5);
  flat(roof,m.flatRoof,rect(-X,5.6,X,6.21),F[3]+.95);wall(roof,m.white,[[X,5.6],[-X,5.6]],F[3]+.4,F[3]+.95);

  // ---------- End pavilions ----------
  function pavilion(s){
    const side=q=>s>0?q:q.toReversed(),at=(x,z)=>[s*x,z],seg=(a,b)=>side([at(...a),at(...b)]);
    const plan=k.outward([at(15.35,11.8),at(22.55,11.8),at(22.55,9.5),at(23.45,9.5),at(23.45,9),at(25.6,9),at(25.6,1.9),at(23.45,1.9),at(23.45,-1.5),at(14.5,-1.5),at(14.5,9.5),at(15.35,9.5)]);
    const inner=k.outward([at(15.9,-1.5),at(22.9,-1.5),at(22.9,9.3),at(15.9,9.3)]);
    wall(hq,m.white,inner,Y,F[3],true);
    for(const y of F.slice(0,3))flat(hq,m.deckPave,plan,y);
    if(!map)for(const y of F.slice(1))flat(hq,m.ceiling,plan,y-.32,{down:true});
    solid(roof,m.flatRoof,m.white,k.offset(plan,-.25,true),F[3]+.1,F[3]+.72);
    // [from, to, number of openings, opening width]
    const walls=[
      [[15.35,11.8],[22.55,11.8],3,1.36],[[22.55,11.8],[22.55,9.5],1,1.1],[[22.55,9.5],[23.45,9.5],0],[[23.45,9.5],[23.45,9],0],
      [[23.45,9],[25.6,9],1,1.1],[[25.6,9],[25.6,1.9],3,1.36],[[25.6,1.9],[23.45,1.9],1,1.1],[[23.45,1.9],[23.45,-1.5],0],
      [[15.35,9.5],[15.35,11.8],1,1.1],[[14.5,9.5],[15.35,9.5],0],[[14.5,5.8],[14.5,9.5],0]];
    for(const [a,b,n,open] of walls){
      const f=between(hq,...seg(a,b)),w=f.w;
      for(let l=0;l<3;l++){
        const y=l?F[l]:Y,top=F[l+1];
        if(!n){f.quad(m.band,[[-w/2,y,0],[w/2,y,0],[w/2,top,0],[-w/2,top,0]]);continue;}
        const pitch=n===3?1.78:open+.5,span=pitch*n,rest=(w-span)/2;
        // Banded piers stand at the corners, a little in front of the arcade between them.
        for(const l0 of [-w/2,w/2-rest])f.quad(m.band,[[l0,y,0],[l0+rest,y,0],[l0+rest,top,0],[l0,top,0]]);
        for(let i=0;i<n;i++){
          const u=(i-(n-1)/2)*pitch;
          if(l<2){
            archBay(f,m.white,m.trim,u,pitch,y,top,{open,spring:F[l]+2.62-open*.1,rise:open/2,d:-.08,thick:.34,ring:.14,key:.2,sill:F[l]+.78});
            k.console?.(f,u,F[l]+2.62+open*.4+.14,-.02);
            f.box(m.trim,u,F[l]+.8,-.12,pitch,.12,.44);
            if(!map)f.box(m.void,u,F[l]+.45,-.09,.84,.42,.02);
            pane(hq,m.pierced,...[[-.42],[.42]].map(([q])=>{const c=f.at(u+q,0,-.06);return [c.x,c.z];}),F[l]+.24,.42);
            if(!map)for(const q of [1.0,1.14])f.box(m.trim,u,F[l]+q,-.14,open,.035,.035);
          }else{
            f.box(m.trim,u,F[2]+.08,-.2,pitch,.18,.36);
            const c=(pitch-.3)/2;pane(hq,m.railWhite,...[-c,c].map(q=>{const e=f.at(u+q,0,-.2);return [e.x,e.z];}),F[2]+.17,.92);
            for(const e of i===n-1?[-1,1]:[-1]){const c=f.at(u+e*pitch/2,0,-.2);cyl(hq,m.trim,c.x,(F[2]+F[3]-.55)/2,c.z,.14,F[3]-F[2]-.55);
              f.box(m.trim,u+e*pitch/2,F[3]-.6,-.2,.36,.16,.36);if(!map)f.box(m.trim,u+e*pitch/2,F[2]+.62,-.2,.36,.95,.34);}
          }
        }
        if(l===2){f.box(m.white,0,F[3]-.32,-.17,w-2*rest+.02,.46,.34);}
        // Doors on the inner wall behind the loggia.
        if(n===3){const g=between(hq,...(b[0]===a[0]?seg([22.9,9],[22.9,1.9]):seg([15.9,9.3],[22.5,9.3])));for(let i=-1;i<=1;i++)doors(g,i*1.78,F[l],0,1.05,2.6);lamp(hq,f.at(0,F[l+1]-1.2,-1.1));}
      }
    }
    // A plain wall with a window at each floor joins the pavilion to the rear wing.
    const g=between(hq,...seg([23.45,1.9],[23.45,-1.5]));for(let l=0;l<3;l++)doors(g,0,F[l]+.6,.01,1.05,2,{open:false});
    for(const l of [1,2])course(plan,F[l],BAND,{closed:true});
    course(plan,F[3]+.12,EAVE,{closed:true});
    sweep(hq,m.trim,plan,[[0,Y-.02],[.14,Y],[.14,Y+.3],[.06,Y+.38],[0,Y+.4]],{closed:true});
    k.crest?.(roof,s*14.9,F[3]+.6,9.5);
    for(const [x,z] of [[22.4,11.6],[18.95,11.6],[25.4,8.8],[25.4,2.1],[25.4,5.4]]){
      box(roof,m.trim,s*x,F[3]+.95,z,.42,.46,.42);sphere(roof,m.trim,s*x,F[3]+1.32,z,.17,.22);}
  }
  pavilion(-1);pavilion(1);
  for(const [x,z] of [[-21.3,1.7],[-15.2,1.7],[-4.4,1.7],[4.1,1.7],[18.9,1.9],[-18.8,-.2],[12,-3.4]]){box(roof,m.white,x,F[3]+1.05,z,.85,1.2,.75);box(roof,m.trim,x,F[3]+1.68,z,1.05,.14,.95);}

  // ---------- Rear court: three two-storey wings under one hipped roof ----------
  const e0=Y+6.9,r0=e0+2.55,o={x0:-25,x1:22.9,z0:-40.4,ix0:-11.8,ix1:10.4,iz:-31.6,s:-1.5},rx0=-18.4,rx1=16.65,rz=-36;
  const P=(x,y,z)=>v(x,y,z),slope=q=>face(roof,m.tile,q);
  slope([P(o.x0,e0,o.z0),P(o.x0,e0,o.s),P(rx0,r0,o.s),P(rx0,r0,rz)]);slope([P(o.ix0,e0,o.s),P(o.ix0,e0,o.iz),P(rx0,r0,rz),P(rx0,r0,o.s)]);
  slope([P(o.x1,e0,o.s),P(o.x1,e0,o.z0),P(rx1,r0,rz),P(rx1,r0,o.s)]);slope([P(o.ix1,e0,o.iz),P(o.ix1,e0,o.s),P(rx1,r0,o.s),P(rx1,r0,rz)]);
  slope([P(o.x1,e0,o.z0),P(o.x0,e0,o.z0),P(rx0,r0,rz),P(rx1,r0,rz)]);slope([P(o.ix0,e0,o.iz),P(o.ix1,e0,o.iz),P(rx1,r0,rz),P(rx0,r0,rz)]);
  for(const [a,b] of [[P(rx0,r0,rz),P(rx1,r0,rz)],[P(rx0,r0,rz),P(rx0,r0,o.s)],[P(rx1,r0,rz),P(rx1,r0,o.s)],[P(o.x0,e0,o.z0),P(rx0,r0,rz)],[P(o.x1,e0,o.z0),P(rx1,r0,rz)]])beam(roof,m.shade,a,b,.24,.24);
  // Parapet walls cross the wings where the main block's own back buildings begin (landscape plan, z -17).
  for(const [x0,x1] of [[-22.2,-11.9],[10.5,22.9]])box(roof,m.white,(x0+x1)/2,Y+4.6,-17,x1-x0,10.2,.35);
  const eave=outline=>{sweep(roof,m.trim,outline,[[0,e0-.24],[.02,e0-.22],[.02,e0+.02],[-.5,e0+.05]]);if(!map)flat(roof,m.ceiling,outline.length>2?rect(o.x0,o.z0,o.x1,o.s):outline,e0-.23,{down:true,holes:[rect(o.ix0,o.iz,o.ix1,o.s)]});};
  eave([[o.x0,o.s],[o.x0,o.z0],[o.x1,o.z0],[o.x1,o.s]].toReversed());
  for(const [x0,z0,x1,z1] of [[-24.2,-39.7,-13.9,-1.5],[12.5,-39.7,22.2,-1.5],[-24.2,-39.7,22.2,-33.7]])wall(court,m.white,k.outward(rect(x0,z0,x1,z1)),Y,e0,true);
  // Walks around the court: square white piers below, a railed gallery above (03.jpg).
  const G=Y+3.55;
  for(const [a,b,n] of [[[-12.2,-32],[-12.2,-2],8],[[10.8,-2],[10.8,-32],8],[[10.8,-32],[-12.2,-32],6]].map(([a,b,n])=>[b,a,n])){
    const f=between(court,a,b);
    f.box(m.trim,0,G-.14,-.75,f.w,.34,1.75);
    for(let i=0;i<=n;i++){const u=(i/n-.5)*f.w;f.box(m.white,u,(Y+G)/2,0,.42,G-Y,.42);if(!map){f.box(m.trim,u,Y+.25,0,.52,.5,.52);f.cyl(m.trim,u,(G+e0)/2,0,.045,e0-G);}}
    const c=[-f.w/2,f.w/2].map(u=>{const q=f.at(u,0,0);return [q.x,q.z];});pane(court,m.bars,...c,G+.05,.95);
    for(let i=0;i<n;i++){const u=((i+.5)/n-.5)*f.w,d=-1.72;for(const y of [Y+.05,G+.05])if(i%2)doors(f,u,y,d,1,2.3,{open:false});else{f.box(m.wood,u,y+1.7,d+.05,.95,1.35,.08);f.box(m.pane,u,y+1.7,d+.08,.78,1.2,.05);}}
  }
  // The west side faces the lawn with an arcade and a gallery under the eaves (28.jpg); the others have plain windows.
  const west=between(court,[-24.6,-17],[-24.6,-1.6]),n0=7,pw=west.w/n0;
  for(let i=0;i<n0;i++){
    const u=(i+.5)*pw-west.w/2;
    archBay(west,m.white,m.trim,u,pw,Y,G-.2,{open:1.5,spring:Y+2.2,rise:.75,thick:.4,ring:.12,key:0});
    west.box(m.trim,u-pw/2,(G+e0)/2,-.1,.16,e0-G,.16);
  }
  west.box(m.trim,0,G-.1,-.1,west.w,.24,.5);pane(court,m.bars,[-24.62,-17],[-24.62,-1.6],G+.05,.95);
  for(const [a,b,n] of [[[-24.2,-39],[-24.2,-18],7],[[22.2,-2],[22.2,-39],11],[[22,-39.7],[-24,-39.7],13]].map(q=>q)){
    const f=between(court,a,b);for(let i=0;i<n;i++)for(const y of [Y+1,G+1]){const u=((i+.5)/n-.5)*f.w;f.box(m.trim,u,y-.06,.06,1.25,.12,.2);f.box(m.wood,u,y+.85,.02,1,1.6,.08);f.box(m.pane,u,y+.85,.05,.82,1.44,.06);if(!map)f.box(m.wood,u,y+.85,.09,.06,1.44,.02);}
  }
  for(const [x,z] of [[-10.5,-37.3],[-6.2,-37.3],[4.2,-37.3],[7.4,-37.3],[10.6,-37.3],[-18,-30.6],[-18,-26.1],[-18,-8],[18.1,-26],[20.8,-23.2]]){box(roof,m.white,x,r0-.1,z,.6,1.9,.6);box(roof,m.trim,x,r0+.9,z,.78,.12,.78);}
  solid(court,m.deckPave,m.stone,rect(-11.8,-31.6,10.4,-6.4),Y-.2,Y+.02);
  for(const [x0,x1] of [[-11.8,-6.4],[7,14.4]])solid(court,m.flatRoof,m.white,rect(x0,-17,x1,-6.4),Y,Y+4.1);

  // ---------- Stable: a tiled two-storey block, folding cross-braced doors below, white gallery above (78.jpg) ----------
  {
    const [x0,z0,x1,z1]=[-39.7,-42.3,-25.6,-36.6],zf=-35.3,w=x1-x0,f=frame(stable,(x0+x1)/2,zf),h=Y+3.05,e=Y+5.75,r=e+1.9;
    solid(stable,m.white,m.white,k.outward(rect(x0,z0,x1,z1)),Y,e);
    f.box(m.trim,0,h-.12,-.62,w,.3,1.45);
    for(let i=0;i<5;i++){
      const u=((i+.5)/5-.5)*w;
      f.box(m.pane,u,Y+1.3,-1.27,1.9,2.6,.06);f.box(m.dark,u,Y+2.62,-1.24,2,.08,.1);
      if(!map)for(const s of [-1,1]){
        const c=u+s*1.32;f.box(m.wood,c,Y+1.3,-1.18,.68,2.5,.07);f.box(m.pane,c,Y+2.05,-1.13,.5,.66,.02);for(const g of [-.12,0,.12])f.box(m.woodEdge,c+g,Y+2.05,-1.11,.025,.66,.03);
        for(const [a,b] of [[-.3,.3],[.3,-.3]])beam(stable,m.woodEdge,f.at(c+a,Y+.15,-1.12),f.at(c+b,Y+1.55,-1.12),.13,.05);
        for(const y of [.1,1.6,2.48])f.box(m.woodEdge,c,Y+y,-1.12,.68,.1,.04);
      }
      if(i%2)doors(f,u,h+.02,-1.28,.9,2.1,{open:false});else for(const s of [-1,1])doors(f,u+s*.62,h+.02,-1.28,.85,2.1,{open:false});
    }
    for(let i=0;i<=5;i++){const u=(i/5-.5)*(w-.2);f.cyl(m.trim,u,(h+e)/2,0,.055,e-h);f.box(m.trim,u,h-.36,-.2,.14,.3,.8);f.box(m.white,u,Y+(h-Y)/2,-1.25,.4,h-Y,.14);}
    pane(stable,m.bars,[x0,zf],[x1,zf],h+.05,.95);
    const a=x0-.5,b=x1+.5,c=z0-.4,d=zf+.55,mid=(c+d)/2,q=2.6,S=(...g)=>face(roof,m.tile,g);
    S(v(a,e,d),v(b,e,d),v(b-q,r,mid),v(a+q,r,mid));S(v(b,e,c),v(a,e,c),v(a+q,r,mid),v(b-q,r,mid));S(v(a,e,c),v(a,e,d),v(a+q,r,mid));S(v(b,e,d),v(b,e,c),v(b-q,r,mid));
    beam(roof,m.shade,v(a+q,r,mid),v(b-q,r,mid),.24,.24);flat(roof,m.ceiling,rect(a,c,b,d),e-.02,{down:true});sweep(roof,m.trim,[[a,d],[b,d]],[[0,e-.15],[.02,e-.14],[.02,e+.02]]);
    box(roof,m.white,-34.3,r+.1,mid,.6,1.4,.6);
  }
};
