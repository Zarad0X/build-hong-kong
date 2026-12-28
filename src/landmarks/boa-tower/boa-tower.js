// Bank of America Tower · 12 Harcourt Road, Admiralty
//
// Metres. Centre of the tower is the origin, y = 0 the pavement (5.2 m above datum). +Z is Lambeth Walk,
// -Z Harcourt Road and the harbour, +X Cotton Tree Drive, -X the garden of Cheung Kong Center II.
// Plan and heights: building records 278348 (tower) and 278349 (podium). Storeys, windows, rails and the levels of
// the podium were measured on photographs whose cameras were solved: studio/landmarks/boa-tower.md.
window.buildBoaTower=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="boa-tower_"+name;root.add(g);return g;};
  const tower=group("tower"),podium=group("podium"),shops=group("shops"),bridge=group("bridge"),roof=group("roof");
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});

  const K={HX:20.46,HZ:15.88,deck:15.5,crest:16.65,base:25.3,out:.4,sill:25.8,storey:3.24,rows:33,win:[2.3,1.48],soffit:132.3,sign:[132.8,137],roof:131.3,
    W:-28.55,E:24.47,S:23.25,N:-43.18,NX:11.28,NZ:-31.1,canopy:[4.7,5.45]};
  const refuge=[12,22],louvre=32,red=[3,6,9,12,13,16,19,22,23,26,29,32],sill=k=>K.sill+K.storey*k;
  const line=k=>k===0?K.base:k===K.rows?K.soffit:sill(k)-([12,22,32].includes(k)?.45:.75);

  // ---- one mesh per material: polygons are gathered here and built at the end
  const sheets=new Map();let uvOf=null; // uvOf: a wall's own metres for its joints, instead of the polygon's
  function face(parent,material,points){
    const key=parent.name+material.uuid;
    if(!sheets.has(key))sheets.set(key,{parent,material,p:[],uv:[]});
    const s=sheets.get(key),[a,b]=points,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){const q=points[n];s.p.push(...q);if(uvOf)s.uv.push(...uvOf(q));else s.uv.push(((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]);}
  }
  function block(parent,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,...q)=>skip.includes(k)||face(parent,m,q);
    f("f",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("b",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }
  // A wall from p to q seen from outside: `at(s,y,d)` is s metres along it, d metres out of its line;
  // `on(a,b)` turns two x (or z) of the plan into the pair of s, smaller first.
  function wall(p,q){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[u[1],-u[0]],i=Math.abs(u[0])>.7?0:1;
    const at=(s,y,d=0)=>[p[0]+u[0]*s+n[0]*d,y,p[1]+u[1]*s+n[1]*d];
    return {p,L,u,n,at,side:Math.abs(n[1])>.7?(n[1]>0?"S":"N"):(n[0]>0?"E":"W"),
      on:(a,b)=>[(a-p[i])/u[i],(b-p[i])/u[i]].sort((x,y)=>x-y),
      pane:(g,m,s0,s1,y0,y1,d=0)=>face(g,m,[at(s1,y0,d),at(s0,y0,d),at(s0,y1,d),at(s1,y1,d)]),
      bar(g,m,s0,s1,y0,y1,d0,d1,ends=true,lids=true){
        this.pane(g,m,s0,s1,y0,y1,d1);
        if(ends){face(g,m,[at(s0,y0,d1),at(s0,y0,d0),at(s0,y1,d0),at(s0,y1,d1)]);face(g,m,[at(s1,y0,d0),at(s1,y0,d1),at(s1,y1,d1),at(s1,y1,d0)]);}
        if(lids){face(g,m,[at(s1,y1,d1),at(s0,y1,d1),at(s0,y1,d0),at(s1,y1,d0)]);face(g,m,[at(s0,y0,d1),at(s1,y0,d1),at(s1,y0,d0),at(s0,y0,d0)]);}
      },
      // the four sides of an opening, from depth d0 (outside) in to d1
      reveal(g,m,s0,s1,y0,y1,d0,d1,floor=true){
        face(g,m,[at(s0,y0,d0),at(s0,y1,d0),at(s0,y1,d1),at(s0,y0,d1)]);face(g,m,[at(s1,y1,d0),at(s1,y0,d0),at(s1,y0,d1),at(s1,y1,d1)]);
        face(g,m,[at(s0,y1,d0),at(s1,y1,d0),at(s1,y1,d1),at(s0,y1,d1)]);if(floor)face(g,m,[at(s1,y0,d0),at(s0,y0,d0),at(s0,y0,d1),at(s1,y0,d1)]);
      },
      // a stretch of wall with a row of openings [s0,s1]
      holed(g,m,s0,s1,y0,y1,lo,hi,holes,d=0){
        const cut=(a,b,c,e)=>this.pane(g,m,a,b,c,e,d);
        if(lo>y0)cut(s0,s1,y0,lo);if(y1>hi)cut(s0,s1,hi,y1);
        let x=s0;for(const [a,b] of holes){if(a>x+1e-4)cut(x,a,lo,hi);x=b;}if(s1>x+1e-4)cut(x,s1,lo,hi);
      }};
  }
  // A square bar from a to b.
  function beam(g,m,a,b,w){
    const A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).setLength(w/2),y=new T.Vector3().crossVectors(d,x).setLength(w/2);
    const c=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>A.clone().addScaledVector(x,i).addScaledVector(y,j));
    for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4];face(g,m,[p,q,q.clone().add(d),p.clone().add(d)].map(v=>v.toArray()));}
  }

  // ---- materials; colours read off the photographs of 28 March 2025 and 10 July 2010
  const show=hk.canvas(far?256:1536,far?48:288,(c,W,H)=>{ // our own picture: flat shapes, no words
    c.fillStyle="#2c2440";c.fillRect(0,0,W,H);
    const disc=(x,y,q,f)=>{c.fillStyle=f;c.beginPath();c.arc(x*W,y*H,q*H,0,7);c.fill();},slant=(x,w,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(x*W,H);c.lineTo((x+w)*W,H);c.lineTo((x+w)*W+H*.6,0);c.lineTo(x*W+H*.6,0);c.fill();};
    slant(.02,.10,"#c8443f");slant(.145,.03,"#e7a03a");disc(.36,.5,.62,"#c8443f");disc(.36,.5,.40,"#2c2440");disc(.36,.5,.22,"#efe6d2");slant(.47,.05,"#2f7f86");slant(.54,.015,"#efe6d2");
    disc(.70,.95,.70,"#e7a03a");disc(.70,.95,.46,"#c8443f");disc(.83,.28,.17,"#efe6d2");slant(.88,.03,"#2f7f86");slant(.93,.12,"#5b4a86");});
  const clad=window.HK_PROPS.cladding({hk,across:45,roofs:70,seed:"boa-tower"}),rooms=far?null:window.HK_PROPS.rooms({hk,seed:"boa-tower"});
  // Polished granite: even slabs a few per cent apart. Only the two long sides seen from the streets mirror the houses opposite.
  const stone=(color="#545250",{size=[1000,1150],at=[.2,12.05],gloss=.08,rough=.32,vary=.05}={})=>clad.tile(std(color,rough),{color,grout:"#2a2928",size,at,bond:0,joint:far?20:7,vary,gloss,...(!far&&{relief:2})});
  // painted wall: one crisp joint at every floor and after every second window; it thins to an even tone far away
  const painted=(color,rough)=>clad.tile(std(color,rough),{color,grout:"#55565a",size:[9860,3240],joint:far?70:55,bond:0,vary:0,gloss:0,uv:true});
  const M={
    wall:painted("#d9d8d7",.82),wallW:painted("#d6d4d2",.84),base:painted("#d8d7d6",.82),groove:std("#3c3d3f",.9),red:std("#8b5150",.75,.02),lattice:std("#9f3d3f",.6,.05),
    dark:std("#17181a",.9),window:std("#1f1e1f",.5,.05),frame:std("#17191b",.5,.3),strip:std("#2a2623",.12,.1),bronze:std("#3a332d",.45,.4),
    granite:stone(),mirrored:stone("#4e4c4a",{gloss:.6}),plinthN:stone("#4e4c49",{at:[.2,0],gloss:0}),plinth:Object.assign(stone("#74716d",{at:[.2,0],gloss:0}),{emissive:new T.Color("#5c5854"),emissiveIntensity:.42}),ledge:std("#8f8b84",.7),stone_:stone("#625f5b",{size:[1200,900],at:[0,4.5],gloss:0,rough:.42}),black:stone("#211f1e",{at:[0,0],gloss:.1,rough:.18}),carpark:std("#5a5752",.9),canopy:stone("#575450",{size:[1200,750],at:[0,4.7]}),soffit:std("#8d8a84",.9),
    sign:clad.metal(std("#56606a",.5,.2),{sky:"#6d7984",town:"#3a424a",across:80,roofs:60,matte:.6,panel:[1.24,4.2],at:[0,132.8],joint:far?0:8,line:"#30373d",vary:.04}),letters:std("#dfe1e2",.6),
    louvre:clad.metal(std("#5c5a56",.6,.2),{sky:"#77746e",town:"#3f3d3a",matte:.6,ribs:{pitch:150,width:80,depth:70,run:"across",behind:.15},vary:.04}),
    brown:clad.metal(std("#a07c68",.55,.2),{sky:"#b08d79",town:"#85675a",across:22,roofs:30,matte:.6,ribs:{pitch:200,width:120,depth:30,behind:.55},vary:.05}),
    slate:clad.metal(std("#605e66",.6,.1),{sky:"#6a6871",town:"#45434a",across:22,roofs:30,matte:.55,panel:[1.2,2.4],at:[-4.9,12],joint:far?0:9,line:"#26252a",vary:.1}),
    slateLow:clad.metal(std("#45444b",.6,.1),{sky:"#4c4b52",town:"#302f34",across:22,roofs:30,matte:.55,panel:[1.2,2.4],at:[-4.9,12],joint:far?0:9,line:"#1b1a1e",vary:.12}),
    ribbon:clad.glass(std("#2b3037",.12,.1),{sky:"#87919b",up:"#5f6973",town:"#30363e",mirror:.8,pane:[1.6,2.4],at:[-1,12],joint:far?90:0,line:"#1d1e22",tilt:1.2,bow:.8,across:22,roofs:14}),ribbonDark:clad.glass(std("#1e2329",.12,.1),{sky:"#4a525b",up:"#3a424b",town:"#20252b",mirror:.8,pane:[1.6,2.4],at:[-1,12],joint:0,tilt:1.2,bow:.8,across:22,roofs:14}),fin:std("#8f9299",.35,.45),
    deck:std("#8f8f8a",.95),pale:std("#b9b5aa",.92),lid:std("#86837c",.92),plant:std("#e4e4e0",.8),green:std("#7f918b",.9),grey:std("#9b9d9c",.85),
    led:std("#e6dcbd",.5),paint:std("#c9ccce",.55,.05),under:std("#b4b9c1",.7),lining:std("#d3d5d4",.7,0,{emissive:"#c8cbcc",emissiveIntensity:.2}),
    mosaic:far?std("#95938b",.8):clad.tile(std("#94928a",.7),{color:"#94928a",grout:"#aba89f",size:[75,75],joint:6,bond:0,vary:.03,gloss:.08,uv:true}),
    paving:std("#8d827b",.95),floor:std("#62686e",.9),white:std("#e8e6e0",.7),steel:std("#b9b9b6",.35,.5),screen:std("#fff",.4,0,{map:show,emissive:"#ffffff",emissiveMap:show,emissiveIntensity:.35})
  };
  if(rooms){
    rooms(M.window,"office",{cell:[2.3,1.48],join:0,lit:.05,glass:[.86,.84,.84],lamp:[1,.93,.82],depth:4.5,slats:.4,hang:[.42,.12,.26,.20],cloth:[[.17,.155,.145],[.13,.12,.115],[.20,.18,.17],[.10,.105,.12]],wall:[.13,.12,.11],floor:[.07,.065,.06],mirror:.05});
    rooms(M.strip,"office",{cell:[4,1.6],lit:.16,depth:5,slats:.7,hang:[.45,.08,.27,.20],cloth:[[.13,.12,.10],[.09,.085,.08],[.18,.165,.14],[.07,.07,.07]],wall:[.10,.09,.075],floor:[.05,.045,.04],mirror:.05});
  }
  clad.glass(M.window,{sky:"#7a7371",up:"#454853",town:"#3a373c",mirror:far?.64:.6,pane:[1.23,3.24],at:[1.23,25.3],joint:0,tilt:.6,bow:.7,across:60,roofs:90});
  clad.glass(M.strip,{sky:"#4b4640",up:"#3a3631",town:"#24211e",mirror:far?.6:.36,pane:[1.02,1.6],at:[0,5.45],joint:far?50:0,line:"#1d1a18",tilt:.2,bow:.2,across:26,roofs:26});

  // ---- the red lattice: square frame, upright cross and diagonals, dark opening behind
  function lattice(g,w,s0,s1,y0,y1,d,t){
    const cx=(s0+s1)/2,cy=(y0+y1)/2;
    if(far){
      w.pane(g,M.dark,s0,s1,y0,y1,d);if(t<.1)return void w.pane(g,M.lattice,s0+.12,s1-.12,y0+.42,y1-.42,d+.08);
      for(const [a,b,c,e] of [[s0,s1,y0,y0+t],[s0,s1,y1-t,y1],[s0,s0+t,y0,y1],[s1-t,s1,y0,y1],[cx-t/2,cx+t/2,y0,y1],[s0,s1,cy-t/2,cy+t/2]])w.pane(g,M.lattice,a,b,c,e,d+.08);
    }else{
      for(const [a,b,c,e] of [[s0,s1,y0,y0+t],[s0,s1,y1-t,y1]])w.bar(g,M.lattice,a,b,c,e,d,d+t,false);
      for(const [a,b] of [[s0,s0+t],[s1-t,s1],[cx-t/2,cx+t/2]])w.bar(g,M.lattice,a,b,y0+t,y1-t,d,d+t,true,false);
      w.bar(g,M.lattice,s0+t,s1-t,cy-t/2,cy+t/2,d,d+t*.96,false);
    }
    if(!far||t>.1){
      const q=(a,b,c,e)=>{const l=Math.hypot(b-a,e-c),x=(e-c)/l*t*.42,y=(b-a)/l*t*.42,z=d+(far?.1:t*.9);
        face(g,M.lattice,[w.at(b+x,e-y,z),w.at(a+x,c-y,z),w.at(a-x,c+y,z),w.at(b-x,e+y,z)]);
        if(!far)for(const f of [1,-1]){const p=[w.at(a+f*x,c-f*y,z),w.at(b+f*x,e-f*y,z),w.at(b+f*x,e-f*y,d),w.at(a+f*x,c-f*y,d)];face(g,M.lattice,f>0?p:p.reverse());}};
      q(s0+t*.6,s1-t*.6,y0+t*.6,y1-t*.6);q(s0+t*.6,s1-t*.6,y1-t*.6,y0+t*.6);
      w.bar(g,M.lattice,cx-t,cx+t,cy-t,cy+t,d,d+t*1.15+(far?.1:0),!far,!far);
    }
  }

  // ---- tower: white walls, one small window at a time
  const corners=[[-K.HX,-K.HZ],[K.HX,-K.HZ],[K.HX,K.HZ],[-K.HX,K.HZ]],sides=corners.map((c,i)=>wall(c,corners[(i+1)%4])),PITCH=4.93,IN=-.2;
  for(const w of sides){
    const long=w.side==="N"||w.side==="S",n=long?8:6,mid=w.L/2,cs=Array.from({length:n},(_,i)=>mid+(i-(n-1)/2)*PITCH);
    w.cols=cs;w.joints=cs.slice(1).map((c,i)=>c-PITCH/2).filter((_,i)=>i%2===1);
    const wm=w.side==="W"&&!far?M.wallW:M.wall,holes=cs.map(c=>[c-K.win[0]/2,c+K.win[0]/2]),wide=Array.from({length:long?4:3},(_,i)=>mid+(i-((long?4:3)-1)/2)*9.86).map(c=>[c-3.68,c+3.68]);
    for(let k=0;k<K.rows;k++){
      const y0=line(k),y1=line(k+1),L=k===louvre,lo=L?130.2:sill(k),hi=L?131.65:sill(k)+K.win[1],set=L?wide:holes;
      uvOf=q=>[(q[0]-w.p[0])*w.u[0]+(q[2]-w.p[1])*w.u[1]-w.joints[0],(k+(q[1]-y0)/(y1-y0))*3.24];
      w.holed(tower,wm,0,w.L,y0,y1,lo,hi,set);
      if(!far)for(const [a,b] of set)w.reveal(tower,wm,a,b,lo,hi,0,refuge.includes(k)?-.45:IN);
      uvOf=null;
      for(const [a,b] of set){
        const d=far?0:refuge.includes(k)?-.45:IN;
        if(refuge.includes(k))lattice(tower,w,a,b,lo,hi,far?0:-.2,far?.09:.085);
        else w.pane(tower,L?M.louvre:M.window,a,b,lo,hi,d);
        if(!far&&refuge.includes(k))w.pane(tower,M.dark,a,b,lo,hi,d);
      }
      if(red.includes(k))w.bar(tower,M.red,long?-.14:0,w.L+(long?.14:0),line(k)-.1,line(k)+.1,0,.14,long);
    }
    w.bar(tower,M.red,long?-.14:0,w.L+(long?.14:0),131.98,132.16,0,.14,long);
    // the plain foot, thicker than the wall above, with a sloping top and long dark openings at the car deck
    const o=K.out,open=(long?[-15.5,-5.2,5.2,15.5].map(c=>[c-3.8,c+3.8]):[[-14.96,-5.84],[-4.2,4.26],[5.76,14.96]]).map(([a,b])=>[mid+a,mid+b]);
    uvOf=q=>[(q[0]-w.p[0])*w.u[0]+(q[2]-w.p[1])*w.u[1]-w.joints[0],1.6];                                  // upright joints only
    w.holed(tower,M.base,-o,w.L+o,K.deck,24.95,K.deck,18.9,open,o);
    face(tower,M.base,[w.at(w.L+o,24.95,o),w.at(-o,24.95,o),w.at(0,K.base,0),w.at(w.L,K.base,0)]);uvOf=null;
    for(const [a,b] of open){w.pane(tower,M.dark,a,b,K.deck,18.9,far?o:-1.4);if(!far){w.reveal(tower,M.dark,a,b,K.deck,18.9,o-.12,-1.4,false);w.reveal(tower,M.base,a,b,K.deck,18.9,o,o-.12,false);for(let y=K.deck+.35;y<18.8;y+=.3)w.bar(tower,M.frame,a,b,y,y+.07,-.5,-.38,false);}}
    if(w.side==="E"){                                                      // the screen of 2025 across the whole foot; its picture is our own
      w.bar(tower,M.frame,-.15,w.L+.05,18.9,25.1,o,.72);const q=new T.Mesh(new T.PlaneGeometry(w.L-.2,5.9),M.screen);q.position.set(...w.at(w.L/2-.05,22,.79));q.rotation.y=Math.PI/2;tower.add(q);
    }
    // the light strips of the harbour side: three storeys each, in alternate gaps between windows
    if(w.side==="N")for(const [k,odd] of [[6,0],[9,1],[13,0],[16,1],[19,0],[23,1],[26,0]])for(let i=odd?1:2;i<8;i+=2){
      const c=cs[i-1]+PITCH/2+.16;w.bar(tower,M.led,c-.09,c+.09,line(k)+.2,line(k+3)-.2,0,.1);}
  }

  // ---- the sign box round the head, and the roof behind it
  {
    const o=.5,[a,b]=K.sign,X=K.HX+o,Z=K.HZ+o;
    const ring=[[-X,-Z],[X,-Z],[X,Z],[-X,Z]].map((c,i,l)=>wall(c,l[(i+1)%4]));K.ring=ring;
    for(const w of ring){
      w.pane(roof,M.sign,0,w.L,a,b);w.bar(roof,M.grey,0,w.L,b,b+.12,-.3,.06,false);
      face(roof,M.frame,[w.at(w.L,a-.5,-o),w.at(0,a-.5,-o),w.at(0,a,0),w.at(w.L,a,0)]);          // dark underside
      w.pane(roof,M.grey,w.L,0,K.roof,b,-.3);
      // the bank's name as on 28 March 2025: pale raised letters. Its flag mark is left out; the place beside the A stays empty.
      const long=w.side==="N"||w.side==="S",s0=w.L*.045,s1=s0+(long?29:24.6),y0=a+(long?1.05:1.2),y1=y0+(long?1.75:1.5);
      const words=(color,op=1)=>{const map=hk.canvas(far?512:2048,far?32:128,(c,W,H)=>{c.font=`700 ${Math.round(H*1.32)}px Arial,Helvetica,sans-serif`;c.fillStyle=color;c.textBaseline="alphabetic";const t="BANK OF AMERICA",m=c.measureText(t);c.scale(W/m.width,1);c.fillText(t,0,H*.975);});
        return std("#fff",.6,0,{map,transparent:true,alphaTest:.3,opacity:op});};
      const put=(m,d,dx)=>{const q=new T.Mesh(new T.PlaneGeometry(s1-s0,y1-y0),m);q.position.set(...w.at((w.L-s0)-(s1-s0)/2+dx,(y0+y1)/2-dx,d));q.rotation.y=Math.atan2(w.n[0],w.n[1]);roof.add(q);};
      K.words??=words("#e4e6e7");K.shade??=far?null:words("#2b3238");
      put(K.words,.16,0);if(!far){put(K.shade,.06,.05);put(K.shade,.11,.02);}
    }
    const y=K.roof,q=(x0,x1,z0,z1,h,m,g=roof)=>face(g,m,[[x0,h,z1],[x1,h,z1],[x1,h,z0],[x0,h,z0]]);
    q(-K.HX,K.HX,-K.HZ,K.HZ,y,M.deck);
    const P=[-13.1,13.8,-8.1,6.9],top=136.3;
    block(roof,M.plant,P[0],P[1],y,top,P[2],P[3],"tu");for(const w of [[P[0],P[3]],[P[1],P[3]],[P[1],P[2]],[P[0],P[2]]].map((c,i,l)=>wall([c[0],c[1]],l[(i+1)%4])))0;
    q(P[0],P[1],P[2],P[3],top-.5,M.green);
    for(const [a0,a1,c0,c1] of [[P[0]-.1,P[1]+.1,P[2]-.1,P[2]+.8],[P[0]-.1,P[1]+.1,P[3]-.8,P[3]+.1],[P[0]-.1,P[0]+.8,P[2]+.8,P[3]-.8],[P[1]-.8,P[1]+.1,P[2]+.8,P[3]-.8]])block(roof,M.plant,a0,a1,top-.5,top+.25,c0,c1);
    // paired white beams from the plant house out to the box
    const by=135.3,bh=.5;
    for(const x of [-9.6,.2,10.8])for(const e of [-.75,.45]){block(roof,M.plant,x+e,x+e+.5,by,by+bh,-K.HZ-.1,P[2]);block(roof,M.plant,x+e,x+e+.5,by,by+bh,P[3],K.HZ+.1);}
    for(const z of [-3.8,5.6])for(const e of [-.75,.45]){block(roof,M.plant,-K.HX-.1,P[0],by,by+bh,z+e,z+e+.5);block(roof,M.plant,P[1],K.HX+.1,by,by+bh,z+e,z+e+.5);}
    for(const x of [-4.9,4.9,15.6])block(roof,M.grey,x-3,x+3,y,134.2,7.9,14.2,"u");                  // cooling towers
    block(roof,M.white,-3.2,1.6,y,134.4,-12.6,-8.6,"u");block(roof,M.pale,-19.6,-13.6,y,133,8.4,14.4,"u");
  }

  // ---- podium
  const ring=[[K.W,K.N],[K.NX,K.N],[K.NX,K.NZ],[K.E,K.NZ],[K.E,K.S],[K.W,K.S]],pods=ring.map((p,i)=>wall(p,ring[(i+1)%ring.length]));
  const [N1,NE,N2,E,S,W]=pods,SPLIT=-4.9,HALF=1.325;
  // centres of the lattices along x or z; of the north only the two at its west end are in a photograph, the others are inferred
  const cells=new Map([[S,[20.2,14.45,8.8,-13.8,-19.05,-24.2]],[E,[19.4,13.6,7.8,-16.8,-21.9,-27]],[W,[18.45,12.8,7.3,2.05]],[N1,[-25,-19.7,2.6,7.8]],[N2,[14.6,20.6]],[NE,[]]]);
  const B={g0:K.canopy[1],a:[5.45,7.15],mid:[7.15,9.05],b:[9.05,10.5],lat:[12.15,14.35],shelf:15.75},deep=far?0:-.35;
  for(const w of pods){
    const west=w===W,granite=west||w===E?M.mirrored:M.granite,[s0,s1]=west?w.on(K.S,SPLIT):[0,w.L],holes=cells.get(w).map(c=>w.on(c-HALF,c+HALF)).sort((a,b)=>a[0]-b[0]);
    w.holes=holes;w.range=[s0,s1];
    w.holed(podium,granite,s0,s1,B.b[1],B.shelf,...B.lat,holes);
    for(const [a,b] of holes){lattice(podium,w,a,b,...B.lat,far?0:-.12,.16);if(!far){w.reveal(podium,M.dark,a,b,...B.lat,0,-1.6);w.pane(podium,M.carpark,a,b,...B.lat,-1.6);}}
    // steps of the cornice, then the coping
    const steps=far?[[B.shelf,K.crest,.16]]:[[B.shelf,16.02,.07],[16.02,16.3,.15],[16.3,K.crest,.24]];
    for(const [y0,y1,d] of steps)w.bar(podium,granite,s0-(west?0:d),s1+(w===S?0:d),y0,y1,0,d);
    w.bar(podium,M.ledge,s0,s1,K.crest,K.crest+.04,-.35,.2,false);w.pane(podium,M.pale,w.L,0,K.deck,K.crest,-.35);
    // two bands of windows, stone between
    const g=west?w.on(K.S,2.9):[s0,s1],end=.5;
    w.pane(podium,M.strip,g[0]+end,g[1]-(west?0:end),...B.b,deep);
    if(west)w.pane(podium,M.louvre,g[1],s1,...B.b,far?0:-.1);
    for(const [a,b] of west?[[g[0],g[0]+end]]:[[s0,s0+end],[s1-end,s1]])w.pane(podium,granite,a,b,...B.b);
    if(!far)w.reveal(podium,M.bronze,g[0]+end,g[1]-(west?0:end),...B.b,0,deep);
    w.pane(podium,west?M.granite:granite,s0,s1,...B.mid);w.bar(podium,M.ledge,s0,s1,B.mid[1]-.1,B.mid[1],0,.12,false);w.bar(podium,M.ledge,s0,s1,B.mid[0],B.mid[0]+.1,0,.12,false);
    if(!west){
      w.pane(podium,M.strip,s0+end,s1-end,...B.a,deep);for(const [a,b] of [[s0,s0+end],[s1-end,s1]])w.pane(podium,granite,a,b,...B.a);
      if(!far)w.reveal(podium,M.bronze,s0+end,s1-end,...B.a,0,deep);
    }
  }
  {// West wall, north part, as on 28 March 2025. The pale and dark bands of the old building that stood bare in 2020 and 2021
    // are gone: brown ribbed sheet with a band of upright fins where the open car deck was, near-black panels beyond and below.
    const s=(a,b)=>W.on(a,b),D=-22,Q=-14.8,[y0,y1]=[12.0,14.4],p=(m,a,b,c,e,d=0)=>W.pane(podium,m,...s(a,b),c,e,d);K.fins=[-1,D,y0,y1];
    p(M.brown,SPLIT,D,y1,K.crest);p(M.brown,SPLIT,Q,B.b[1],y0);p(M.brown,Q,D,11.5,y0);
    p(M.slateLow,SPLIT,Q,0,B.b[1]);p(M.slateLow,Q,D,0,11.5);p(M.slateLow,D,K.N,0,y1);p(M.slate,D,K.N,y1,K.crest); // the dark part is lighter above the band of fins
    p(M.ribbon,SPLIT,D,y0,y1,far?0:-.12);p(M.ribbon,-1,SPLIT,y0,y1,far?.08:.04);if(!far){W.reveal(podium,M.slate,...s(SPLIT,D),y0,y1,0,-.12);W.reveal(podium,M.slate,...s(2.9,SPLIT),...B.b,0,-.1);} // the louvre is closed at both ends
    W.bar(podium,M.frame,...s(SPLIT,K.N),K.crest,K.crest+.05,-.36,.05);
  }
  {// car deck; the pale platform at the south-west corner
    const flat=T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,-z)),[]);
    for(const t of flat)face(podium,M.deck,t.map(i=>[ring[i][0],K.deck,ring[i][1]]));
    block(podium,M.pale,K.W+.35,-20.9,K.deck,K.deck+.35,14.2,K.S-.35,"u");
  }
  // canopy along Lambeth Walk and Cotton Tree Drive, its corner cut
  const CX=27.9,CZ=27.1;
  {
    const edge=[[K.W,CZ],[CX-1.6,CZ],[CX,CZ-1.6],[CX,K.NZ]],inner=[[K.W,K.S],[K.E,K.S],[K.E,K.S],[K.E,K.NZ]],[y0,y1]=K.canopy;
    for(let i=0;i<3;i++){
      const a=edge[i],b=edge[i+1],c=inner[i],d=inner[i+1],w=wall(b,a);
      w.pane(podium,M.canopy,0,w.L,y0,y1);w.bar(podium,M.ledge,0,w.L,y1,y1+.05,-.25,.04,false);
      const p=[[...a],[...b],[...d],[...c]];
      face(podium,M.lid,p.map(([x,z])=>[x,y1,z]));face(podium,M.soffit,[...p].reverse().map(([x,z])=>[x,y0,z]));
    }
    face(podium,M.canopy,[[K.W,y0,K.S],[K.W,y0,CZ],[K.W,y1,CZ],[K.W,y1,K.S]]);face(podium,M.canopy,[[CX,y0,K.NZ],[K.E,y0,K.NZ],[K.E,y1,K.NZ],[CX,y1,K.NZ]]);
  }

  // ---- street level: runs of [from, to, sill, head, kind] in x or z; the rest is polished granite.
  // Rightmost first on the plan: Lambeth Walk as on 18 June 2007 and 10 July 2010, Cotton Tree Drive 2010, the rest inferred.
  const fronts=new Map([
    [S,[[20.35,24.1,.2,2.5,"shop"],[11.4,15,0,3.4,"hall"],[2.3,10.2,0,3.6,"ramp"],[-1.35,.75,.55,2.45,"poster"],[-3.95,-1.75,.55,2.45,"poster"],[-6.55,-4.35,.55,2.45,"poster"],[-9,-6.95,.55,2.45,"poster"],[-14.1,-9.4,0,4.6,"entrance"],[-19.6,-18.2,0,2.4,"door"],[-25.3,-20.3,.3,2.9,"shop"]]],
    [E,[[14.2,22.9,.2,2.5,"shop"],[-1.2,12.7,.26,2.5,"shop"],[-9,-2.65,.3,2.6,"shop"],[-14.6,-11.4,0,2.6,"vent"],[-29.6,-20.2,.7,3.6,"shop"]]],
    [N2,[[13.2,19.4,.4,3.2,"vent"]]],[NE,[[-41,-39.4,0,2.4,"door"]]],[N1,[[-25,-18.5,.5,3.2,"vent"],[-15,-8.6,.5,3.2,"vent"],[-4,-2.4,0,2.4,"door"],[1,8,.5,3.2,"vent"]]]
  ]);
  M.shop=std("#20262a",.1,.1);M.poster=std("#c9c6be",.5);M.door=std("#5d5a56",.45,.4);M.inside=std("#e9e4d6",.8,0,{emissive:"#fff1d6",emissiveIntensity:far?.35:.25});
  if(rooms)rooms(M.shop,"shop",{cell:[3.4,2.4],lit:.45,shelves:.3,depth:5,fill:.7,mirror:.06,wall:[.36,.33,.28],floor:[.2,.18,.15]});
  clad.glass(M.shop,{sky:"#5c6162",up:"#474d4f",town:"#2c2b28",mirror:far?.55:.32,pane:[1.75,2.4],at:[0,0],joint:far?40:0,line:"#191a1a",tilt:.12,bow:.12,across:24,roofs:16});
  M.shopDark=clad.glass(std("#131415",.08,.1),{sky:"#565c60",up:"#43494d",town:"#1f2021",mirror:far?.5:.4,pane:[1.75,2.4],at:[0,0],joint:far?40:0,line:"#0c0c0d",tilt:.12,bow:.12,across:24,roofs:16}); // black reflecting glass and black facing at the corner (28 March 2025)
  const CUT=[[K.W,20.9],[-25.96,K.S]]; // the corner under the bridge is cut at street level
  for(const [w,list] of fronts){
    const foot=w===S||w===E?M.plinth:M.plinthN; // the north side stands in the open, the others under roofs
    const cap=w===S||w===E?K.canopy[0]:B.g0,runs=list.map(([a,b,...r])=>[...w.on(a,b),...r]).sort((a,b)=>a[0]-b[0]);w.runs=runs;
    let s=0;const end=w===S?w.on(CUT[1][0],0)[1]:w.L,last=w===S?Math.max(...w.on(CUT[1][0],CUT[1][0])):w.L;
    for(const [a,b,y0,y1,kind] of [...runs,[last,last]]){
      if(a>s)w.pane(shops,foot,s,a,0,cap);
      if(b>a){
        w.pane(shops,foot,a,b,y1,cap);if(y0)w.pane(shops,foot,a,b,0,y0);
        const m={shop:M.shop,poster:M.poster,door:M.door,vent:M.louvre,hall:M.inside,ramp:M.inside,entrance:M.strip}[kind],d=far?0:{shop:-.22,poster:-.1,door:-.2,vent:-.15}[kind];
        if(far||d){w.pane(shops,m,a,b,y0,y1,d);if(!far)w.reveal(shops,foot,a,b,y0,y1,0,d,y0>0);}
      }
      s=b;
    }
  }
  {
    const c=wall(CUT[1],CUT[0]),w=wall(CUT[0],[K.W,SPLIT]);K.cut=c;K.low=w;
    c.pane(shops,M.plinth,0,c.L,0,K.canopy[0]);face(shops,M.soffit,[[K.W,K.canopy[0],20.9],[-25.96,K.canopy[0],K.S],[K.W,K.canopy[0],K.S]]);
    // West side at the street, 4 September 2010: a shop front between z 20.9 and 16.4, then a deep dark recess under the
    // walk. Its depth, its columns and the fronts at its back are inferred.
    const z=v=>20.9-v,R0=16.4,R1=3.8,D=-25.2,H=4.4,shop=[z(20.4),z(16.9)],back=wall([D,R0],[D,R1]);K.back=back;K.arcade=[R0,R1,D,H];
    w.holed(shops,M.black,0,z(R0),0,3.6,.3,2.9,[shop]);w.pane(shops,M.plinth,0,z(R0),3.6,5.1);w.pane(shops,M.shopDark,...shop,.3,2.9,far?0:-.22);if(!far)w.reveal(shops,M.black,...shop,.3,2.9,0,-.22);
    w.pane(shops,M.plinth,z(R1),w.L,0,5.1);w.pane(shops,M.plinth,z(R0),z(R1),H,5.1);
    const fronts=[[.8,5.6],[6.5,11.7]];back.holed(shops,M.plinth,0,back.L,0,H,.25,2.9,fronts);
    for(const [a,b] of fronts){back.pane(shops,M.shop,a,b,.25,2.9,far?0:-.15);if(!far)back.reveal(shops,M.plinth,a,b,.25,2.9,0,-.15);}
    wall([K.W,R0],[D,R0]).pane(shops,M.plinth,0,D-K.W,0,H);wall([D,R1],[K.W,R1]).pane(shops,M.plinth,0,D-K.W,0,H);
    face(shops,M.soffit,[[K.W,H,R1],[D,H,R1],[D,H,R0],[K.W,H,R0]]);face(shops,M.paving,[[K.W+.32,.02,R0],[D,.02,R0],[D,.02,R1],[K.W+.32,.02,R1]]);
    for(const c of [12.6,8.1])block(shops,M.black,K.W+.02,K.W+.82,.02,H,c-.4,c+.4,"tu");
    face(podium,M.granite,[[K.W,4.7,20.9],[K.W,4.7,K.S],[K.W,5.45,K.S],[K.W,5.45,20.9]]);
  }

  // ---- covered walk along the west wall, one floor up, and the bridge that climbs from it to the south.
  // Both solved from the photographs of 4 September 2010 and 28 March 2025, whose cameras agree within .5 m.
  const walk={x0:-31.4,z0:-12.45,z1:23.9,deck:z=>4.95+(23.9-z)*.018};
  {
    const {x0,z0,z1,deck}=walk,x1=K.W,q=(g,m,xa,xb,ya,yb,za,zb,skip="")=>{ // a block whose top and foot rise gently to the north like the walk
      const d=z=>deck(z)-4.95,p=(x,y,z)=>[x,y+d(z),z],f=(k,...l)=>skip.includes(k)||face(g,m,l);
      f("f",p(xa,ya,zb),p(xb,ya,zb),p(xb,yb,zb),p(xa,yb,zb));f("b",p(xb,ya,za),p(xa,ya,za),p(xa,yb,za),p(xb,yb,za));
      f("w",p(xa,ya,za),p(xa,ya,zb),p(xa,yb,zb),p(xa,yb,za));f("e",p(xb,ya,zb),p(xb,ya,za),p(xb,yb,za),p(xb,yb,zb));
      f("t",p(xa,yb,zb),p(xb,yb,zb),p(xb,yb,za),p(xa,yb,za));f("u",p(xa,ya,za),p(xb,ya,za),p(xb,ya,zb),p(xa,ya,zb));};walk.q=q;
    const shop=W.on(22.4,SPLIT+.4);
    W.pane(shops,M.shop,...shop,5.45,B.mid[0]-.1,far?0:-.06);if(!far)W.reveal(shops,M.frame,...shop,5.45,B.mid[0]-.1,0,-.06); // sill, sides and head: the glass stands back
    W.pane(shops,M.granite,...W.on(20.9,SPLIT+.4),5.1,5.45);W.pane(shops,M.granite,...W.on(SPLIT+.4,SPLIT),5.1,B.mid[0]);W.pane(shops,M.granite,...W.on(K.S,22.4),5.45,B.mid[0]);W.pane(shops,M.granite,...shop,B.mid[0]-.1,B.mid[0]);
    q(bridge,M.stone_,x0,x0+.28,4.5,6.13,17.3,z1);q(bridge,M.stone_,x0,x0+.28,4.5,6.13,z0,14.5);q(bridge,M.stone_,x0+.28,x1,4.5,6.13,z0,z0+.28,"w");
    q(bridge,M.paving,x0+.28,x1,4.62,4.95,z0+.28,z1);q(bridge,M.paving,x0+.06,x0+.28,4.62,4.95,15.8,17.3,"e");q(bridge,M.stone_,x0-.12,x1,7.22,8.35,z0-.1,23.5,"t");q(bridge,M.pale,x0-.12,x1,8.3,8.35,z0-.1,23.5,"uwfbe");
    for(const [a,b] of [[14.5,15.8],[5.1,6.1],[-4.6,-3.6],[z0,z0+1]])q(bridge,M.stone_,x0-.02,x0+.42,6.13,7.22,a,b,"tu");
    q(bridge,M.stone_,x0-.02,x0+.42,4.5,6.13,14.5,15.8,"tu");
    // landing outside the gap in the parapet, from which steps go down to the street
    const L0=x0-1.5;block(bridge,M.stone_,L0,L0+.2,3.66,5.58,14.8,19.4);block(bridge,M.stone_,L0+.2,x0,3.66,5.58,19.2,19.4,"we");block(bridge,M.paving,L0+.2,x0,4.3,4.5,14.8,19.2,"we");walk.L0=L0;
    const n=24,rise=4.5/n,run=.3;for(let i=0;i<n;i++){const y=4.5-rise*(i+1),zb=14.8-run*i;block(bridge,M.paving,L0+.2,x0-.02,Math.max(0,y-.25),y,zb-run,zb,"we");}
    for(const x of [L0,x0-.2]){const a=14.8,b=14.8-n*run,m=M.stone_,p=(y,z,e)=>[x+e,y,z],w=.18;
      face(bridge,m,[p(3.66,a,0),p(5.58,a,0),p(1.05,b,0),p(0,b,0),p(0,b+1.6,0)].reverse());face(bridge,m,[p(3.66,a,w),p(5.58,a,w),p(1.05,b,w),p(0,b,w),p(0,b+1.6,w)]);
      face(bridge,m,[p(5.58,a,0),p(5.58,a,w),p(1.05,b,w),p(1.05,b,0)]);face(bridge,m,[p(1.05,b,0),p(1.05,b,w),p(0,b,w),p(0,b,0)]);}
    for(const z of [12.6,5.6,-4.1])block(bridge,M.black,x0+.1,x0+.9,0,4.55,z-.4,z+.4,"tu");
    block(bridge,M.black,-32.15,-31.45,0,4.35,17.2,18.1,"tu"); // under the landing; its foot is on both photographs
  }
  // centre line of the bridge: x, deck height, z
  const path=[[-29.85,4.95,23.9],[-29.68,5.7,30.5],[-29.95,6.3,35.8],[-30.55,7.2,43.9],[-30.75,7.55,47.2],[-30.75,7.7,51.3]],HW=1.5;
  const side=i=>{const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[2]-a[2]);return [(b[2]-a[2])/l,-(b[0]-a[0])/l];}; // to the east
  const off=(i,d,h)=>{const n=side(i),p=path[i];return [p[0]+n[0]*d,p[1]+h,p[2]+n[1]*d];};
  for(let i=0;i<path.length-1;i++){
    const strip=(m,d0,h0,d1,h1)=>face(bridge,m,[off(i,d0,h0),off(i+1,d0,h0),off(i+1,d1,h1),off(i,d1,h1)]); // seen from its left side, going from d0 to d1
    strip(M.floor,-HW,0,HW,0);strip(M.under,-HW-.12,-.36,-HW-.12,.06);strip(M.under,-.7,-.75,-HW-.12,-.36);strip(M.under,.7,-.75,-.7,-.75);strip(M.under,HW+.12,-.36,.7,-.75);strip(M.under,HW+.12,.06,HW+.12,-.36);
    strip(M.under,-HW-.12,.06,-HW,0);strip(M.under,HW,0,HW+.12,.06);
    // folded roof: pale edge, shallow ridge, pale lining below
    const R=HW+.35;strip(M.paint,-R,2.72,-R,3.06);strip(M.paint,-R,3.06,0,3.3);strip(M.paint,0,3.3,R,3.06);strip(M.paint,R,3.06,R,2.72);strip(M.lining,R,2.72,0,2.86);strip(M.lining,0,2.86,-R,2.72);
    if(far)for(const e of [-HW,HW])for(const f of [0,1]){const p=[off(i,e,.1),off(i+1,e,.1),off(i+1,e,1.08),off(i,e,1.08)];face(bridge,M.paint,f?p.reverse():p);}
  }
  const cap=(i,f)=>{const p=[off(i,-HW-.12,.06),off(i,-HW-.12,-.36),off(i,-.7,-.75),off(i,.7,-.75),off(i,HW+.12,-.36),off(i,HW+.12,.06)],R=HW+.35,q=[off(i,-R,2.72),off(i,0,2.86),off(i,R,2.72),off(i,R,3.06),off(i,0,3.3),off(i,-R,3.06)];
    for(const l of [p,q])face(bridge,M.under,f?l:l.reverse());};cap(0,false);cap(path.length-1,true);
  for(const [x,z,r,h] of [[-29.9,26.4,.6,4.3],[-30.55,44.2,.62,6.52]]){const m=new T.Mesh(new T.CylinderGeometry(r,r,h,far?10:28,1,true),M.mosaic),uv=m.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*2*Math.PI*r,uv.getY(i)*h);m.position.set(x,h/2,z);m.castShadow=m.receiveShadow=true;bridge.add(m);}

  const extra=[],kit={extra,T,hk,K,M,clad,rooms,std,face,block,wall,beam,sides,pods,S,E,N1,N2,NE,W,B,fronts,walk,path,off,side,HW,CX,CZ,line,sill,refuge,louvre,IN,SPLIT,tower,podium,shops,bridge,roof,group,studio:!detail};
  if(!far)window.BoaTowerClose(kit);
  else{ // from afar the names on the podium are pale bars of lettering
    for(const [w,a,b] of [[S,-10.1,4.3],[E,2.3,-12.3]]){const [s0,s1]=w.on(a,b);w.pane(podium,M.ledge,s0,s1,13.75,14.4,.08);w.pane(podium,M.ledge,s0+.8,s1-.8,12.15,13.05,.08);}
  }

  for(const {parent,material,p,uv} of sheets.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=!material.transparent;m.receiveShadow=true;parent.add(m);
  }
  root.userData.detailViews={
    street:{target:[-1,8.5,21],theta:.55,phi:1.57,distance:23,fieldOfView:74},
    entrance:{target:[-11.75,2.5,22.5],theta:.06,phi:1.52,distance:9.5,fieldOfView:58},
    carpark:{target:[5,2.6,22],theta:.12,phi:1.5,distance:18,fieldOfView:56},
    bridge:{target:[-30,6,24],theta:-.95,phi:1.42,distance:32,fieldOfView:58},
    harbour:{target:[0,72,-10],theta:3.5,phi:1.48,span:165,frameWidth:80},
    windows:{target:[18,66,12],theta:.75,phi:1.5,distance:24,fieldOfView:52},
    podium:{target:[14,10,14],theta:.8,phi:1.2,span:42,frameWidth:66},
    roof:{target:[0,134,0],theta:.6,phi:.9,span:46,frameWidth:56}
  };
  if(!far)rooms.finish(root);
  hk.finish();
  if(!far){
    const aged=window.HK_PROPS.weather({hk});
    aged(M.wall,"plaster",{runs:.7,foot:0,broad:.03,patch:0});aged(M.wallW,"plaster",{runs:1,foot:.2,broad:.04,patch:0});aged(M.base,"plaster",{runs:1,foot:.3,broad:.03,patch:0});
    aged(M.red,"paint",{runs:.7,broad:.35,patch:.2});for(const m of [M.granite,M.mirrored,M.stone_,M.canopy])aged(m,"stone",{runs:.12,foot:0,broad:.02,patch:0,grain:.2});for(const m of [M.plinth,M.plinthN,M.black])aged(m,"stone",{runs:.04,foot:.12,broad:.02,patch:0,grain:.2});aged(M.lining,"paint",{runs:0,broad:.05});
    aged(M.deck,"concrete",{runs:0,broad:.14,patch:.12,foot:0});aged(M.pale,"concrete",{runs:.2,broad:.1,patch:.06,foot:0});aged(M.lid,"concrete",{runs:0,broad:.15,patch:.08,foot:0});aged(M.plant,"plaster",{runs:.35,broad:.05,patch:.02,foot:.2});
    aged(M.under,"paint",{runs:.5,broad:.08});aged(M.paint,"paint",{runs:.35,broad:.05});aged(M.ledge,"stone",{runs:.3,foot:0});aged(M.carpark,"shade");aged(M.green,"tile");aged(M.grey,"paint",{runs:.15});
    aged(M.floor,"concrete",{runs:0,broad:.12,patch:.08,foot:0});for(const m of [M.dark,M.soffit,M.paving,M.white,...extra])aged(m,"shade");
    aged.finish(root);
  }
  return root;
};
