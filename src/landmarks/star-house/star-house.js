// Star House · 3 Salisbury Road, Tsim Sha Tsui
//
// Metres; y = 0 is the pavement (3.9 m above datum). +Z looks at the Star Ferry, +X is Canton Road, -X Ocean Terminal.
// Outline and tops of tower and podium: building record 196283. Bays, storeys, recesses, podium levels and signs were
// measured on photographs of 2020 (the west end 2013 and 2017) whose cameras were solved: studio/landmarks/star-house.md.
window.buildStarHouse=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="star-house_"+name;root.add(g);return g;};
  const tower=group("tower"),podium=group("podium"),roof=group("roof"),signs=group("signs"),shops=group("shops");
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});

  // ---- one mesh per material: polygons are gathered here and built at the end
  const sheets=new Map();
  function face(parent,material,points,uv){
    const key=parent.name+material.uuid;
    if(!sheets.has(key))sheets.set(key,{parent,material,p:[],uv:[]});
    const s=sheets.get(key),[a,b]=points,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){const q=points[n];s.p.push(...q);s.uv.push(...(uv?uv[n]:[((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]]));}
  }
  function block(parent,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,...q)=>skip.includes(k)||face(parent,m,q);
    f("f",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("b",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }
  // A wall from p to q, left to right as seen from outside: at(t,y,d) is t metres from the left, d metres out.
  function wall(p,q){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[-u[1],u[0]];
    const at=(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d];
    return {L,u,n,at,turn:Math.atan2(n[0],n[1]),
      pane(g,m,a,b,y0,y1,d=0,uv){face(g,m,[at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d)],uv&&[uv(a,y0),uv(b,y0),uv(b,y1),uv(a,y1)]);},
      // the side of something at t, from d0 out to d1; s is 1 when it is seen from the right
      side(g,m,t,y0,y1,d0,d1,s){const q=[at(t,y0,d1),at(t,y0,d0),at(t,y1,d0),at(t,y1,d1)];face(g,m,s>0?q:q.reverse());},
      // a level strip between d0 and d1; up: seen from above
      level(g,m,a,b,y,d0,d1,up=true){const q=[at(a,y,d1),at(b,y,d1),at(b,y,d0),at(a,y,d0)];face(g,m,up?q:q.reverse());},
      bar(g,m,a,b,y0,y1,d0,d1,ends=true,lids=true){
        this.pane(g,m,a,b,y0,y1,d1);
        if(ends){this.side(g,m,a,y0,y1,d0,d1,-1);this.side(g,m,b,y0,y1,d0,d1,1);}
        if(lids){this.level(g,m,a,b,y1,d0,d1);this.level(g,m,a,b,y0,d0,d1,false);}
      },
      // the wall itself with holes in it. holes: [a,b,y0,y1,glass]; the glass stands `deep` behind the wall
      punch(g,m,a,b,y0,y1,holes,deep=.15,d=0){
        const ys=[...new Set([y0,y1,...holes.flatMap(h=>[h[2],h[3]])])].filter(y=>y>=y0&&y<=y1).sort((p,q)=>p-q);
        for(let i=0;i<ys.length-1;i++){
          const lo=ys[i],hi=ys[i+1];let t=a;
          for(const h of holes.filter(h=>h[2]<=lo&&h[3]>=hi).sort((p,q)=>p[0]-q[0])){if(h[0]>t)this.pane(g,m,t,h[0],lo,hi,d);t=h[1];}
          if(t<b)this.pane(g,m,t,b,lo,hi,d);
        }
        for(const [p,q,lo,hi,glass] of holes){
          if(glass)this.pane(g,glass,p,q,lo,hi,d-deep);
          this.side(g,m,p,lo,hi,d-deep,d,1);this.side(g,m,q,lo,hi,d-deep,d,-1);this.level(g,m,p,q,lo,d-deep,d);this.level(g,m,p,q,hi,d-deep,d,false);
        }
      }};
  }
  // A flat polygon of [x,z] corners, whichever way round they are given.
  const flat=(g,m,pts,y,up=true)=>{for(const t of T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(p[0],-p[1])),[])){const q=t.map(i=>[pts[i][0],y,pts[i][1]]),v=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);face(g,m,(v<0)===up?q:q.reverse());}};
  function rod(g,m,a,b,r0,r1=r0,n=4){
    const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).normalize(),y=new T.Vector3().crossVectors(d,x).normalize();
    const c=(P,r)=>Array.from({length:n},(_,i)=>{const e=(i+.5)/n*Math.PI*2;return P.clone().addScaledVector(x,r*Math.cos(e)).addScaledVector(y,r*Math.sin(e)).toArray();}),p=c(A,r0),q=c(B,r1);
    for(let i=0;i<n;i++){const j=(i+1)%n;face(g,m,[p[i],p[j],q[j],q[i]]);}
  }

  // ---- materials: colours read on photographs of 2020-10-28 and 2020-03-02 (both overcast)
  const clad=window.HK_PROPS.cladding({hk,across:120,roofs:14,seed:"star-house"});
  const rooms=far?null:window.HK_PROPS.rooms({hk,seed:"star-house"});
  const office=(m,cell,more={})=>{rooms?.(m,"office",{cell,lit:.2,hang:[0,.12,.34,.12],slats:.45,mirror:.03,join:.02,...more});return m;};
  const win=(color,sky,town,cell,more={},look={})=>clad.glass(office(std(color,.15,.1),cell,more),{sky,up:sky,town,mirror:far?.4:.28,pane:[1.09,1.1],at:[0,0],joint:0,line:"#4a4846",tilt:.35,bow:.12,...look});
  // fluorescent tubes seen from below through the upper half of a window, three ways (2020-03, 2020-12)
  const tubes=hk.canvas(384,96,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle="#fff6df";c.lineCap="round";for(const [x0,y0,x1,y1,b] of [[12,20,66,40,9],[40,10,104,34,9],[14,58,60,74,8],[150,14,206,30,10],[178,44,236,62,9],[272,16,300,52,9],[300,10,334,50,9],[334,8,370,46,9],[288,66,318,84,8]]){c.lineWidth=b;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();}});
  // rain has drawn fine grey lines down the face of the canopies, none as long as the next (2020-03, 2020-10)
  const rain=hk.canvas(1024,128,(c,w,h)=>{c.fillStyle="#f3efec";c.fillRect(0,0,w,h);const r=hk.rng(31);for(let i=0;i<1500;i++){const x=r()*w,l=h*(.18+.9*r()*r()+(r()<.18?.5:0)),b=.8+r()*r()*3.2,a=(.08+r()*.24)*(b>2.4?.6:1),g=c.createLinearGradient(0,0,0,l);g.addColorStop(0,`rgba(58,50,47,${a})`);g.addColorStop(.7,`rgba(64,56,52,${a*.7})`);g.addColorStop(1,"rgba(64,56,52,0)");c.fillStyle=g;c.fillRect(x,0,b,l);}
    const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"rgba(70,62,58,.42)");g.addColorStop(.1,"rgba(70,62,58,.08)");g.addColorStop(.88,"rgba(70,62,58,0)");g.addColorStop(1,"rgba(60,52,48,.3)");c.fillStyle=g;c.fillRect(0,0,w,h);});rain.wrapS=T.RepeatWrapping;
  // old ochre paint on the piers over the canopy: ragged, flaking, gone towards both ends (2020-03, 2020-10); v runs from y 8 to y 11
  const patched=(seed,k)=>{const t=hk.canvas(256,512,(c,w,h)=>{const r=hk.rng(seed*7);c.fillStyle="#fff";c.fillRect(0,0,w,h);
    for(let i=0;i<260;i++){const y=h*(.12+.76*r()),m=Math.sin(3.1416*y/h)**.8,x=r()*w,R=14+r()*46,g=c.createRadialGradient(x,y,R*.2,x,y,R);g.addColorStop(0,`rgba(226,204,150,${.17*k*m})`);g.addColorStop(.7,`rgba(222,198,146,${.12*k*m})`);g.addColorStop(1,"rgba(222,198,146,0)");c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R);}
    for(let i=0;i<70;i++){const x=r()*w,y=h*(.1+.8*r());c.fillStyle=["#fffaf4b0","#b99f7e50","#8d786450"][i%3];c.beginPath();c.ellipse(x,y,1+r()*8,2+r()*12,r()*3,0,7);c.fill();}
    for(let i=0;i<40;i++){c.fillStyle=`rgba(110,92,74,${.05+r()*.1})`;c.fillRect(r()*w,0,1+r()*2,h*(.3+r()*.7));}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/1.5,1/3);t.offset.y=-8/3;return t;};
  const M={
    wall:std("#d5bfb1",.93),pale:std("#e5cfc1",.93),peach:std("#d8bfb0",.93),groove:std("#c6a993",.95),under:std("#dcc5b4",.95),slot:std("#3f352f",.95),blank:std("#d5c3b6",.93),
    canopy:std("#c9b2a8",.9,0,{map:rain}),soffit:std("#cfcbc2",.85),deck:std("#8d8a83",.95),deckS:std("#6f756f",.95),line:std("#a08f7e",.95),
    // office windows: each pane one of four
    w0:win("#14181a","#33393b","#191d1e",[1.32,1.2],{glass:[.26,.28,.3]}),w1:win("#262c2e","#4b5152","#2a2e2e",[1.32,1.2],{hang:[0,.35,.3,.3],glass:[.42,.44,.45]}),w2:win("#84867f","#989b95","#6c6e67",[1.32,1.2],{hang:[0,.1,.2,.7],lit:.05,glass:[.74,.76,.78]}),w3:win("#262c2d","#485053","#2b3032",[1.32,1.2],{lit:.75,glass:[.56,.58,.58]}),
    // podium: dark sheets on 3/F and 4/F, clearer glass on 5/F and 2/F
    p5:win("#333c40","#5a6466","#333a3b",[4.6,2.6],{lit:.35,glass:[.5,.53,.53]},{pane:[1.25,30]}),p4:win("#0f1115","#17191e","#0f1114",[4.6,3],{lit:.12,hang:[0,.1,.2,.1],glass:[.22,.23,.25]},{pane:[4.6,30],mirror:.22}),p2:win("#2c322f","#525c5a","#2e3431",[4.6,3],{lit:.4,hang:[0,.35,.12,.05],glass:[.6,.62,.6]},{pane:[1.9,30]}),
    head:std("#1b1a19",.9),tube:std("#fff",.6,0,{map:tubes,alphaTest:.4,emissive:"#ffffff",emissiveMap:tubes,emissiveIntensity:1.7,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),ochre:std("#e5cfc1",.93,0,{map:patched(5,1)}),ochre2:std("#e5cfc1",.93,0,{map:patched(8,.6)}),
    frame:std("#3d3c3b",.6,.2),light:std("#b9b6ad",.6,.1),ac:std("#cfcdc4",.7),pipe:std("#d8d4ca",.7),black:std("#1c1b1c",.35,.1),steel:std("#b4b5b2",.4,.25),lattice:std("#c9ccca",.55,.3),dark:std("#33322f",.8,.1),grey:std("#8b8c89",.8),
    logoBlue:std("#1f5fb0",.5),logoGrey:std("#8d8f8f",.4,.4),bronze:std("#6d655c",.55,.3)
  };
  Object.assign(M.line,{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});             // a joint drawn on the wall
  const rng=hk.rng(1967);

  // ---- levels. Row 1 is the top storey of windows; the opening is 1.8 m high, the parapet under it bows out
  const POD=19.3,TOP=56.9,A=55.67,P=2.827,OH=1.8,LIP=.28,BOW=.18,BACK=-.72,E1=.22,row=r=>A-P*(r-1);
  const BAYS=[];{let x=0;for(let i=1;i<=17;i++){const w=i===6||i===12?5.66:4.289;BAYS.push([x,x+w,i===6||i===12?4:3]);x+=w+([5,6,11,12].includes(i)?.64:.318);}}
  const X0=-42.64,ZS=19.8,bayX=i=>[X0+BAYS[i-1][0],X0+BAYS[i-1][1]];
  const lamps={},acs=[];                                                        // filled here, drawn by the near model with fans and pipes
  // One front of bays. framed: how many rows have side fins; rows below stand flush behind the podium's parapet.
  function grid(w,bays,{framed=13,rows=13,yb,share=.95,plain=false}={}){
    const g=tower,edge=(a,b,e)=>{const s=(b-a)*.3;return [[a,e],[a+s,e+BOW],[b-s,e+BOW],[b,e]];};
    const bow=(a,b,y0,y1,e,cap=BACK,low=BACK)=>{                       // the bowed panel, its ledge and its underside
      const q=edge(a,b,e);
      for(let i=0;i<3;i++)face(g,M.wall,[w.at(q[i][0],y0,q[i][1]),w.at(q[i+1][0],y0,q[i+1][1]),w.at(q[i+1][0],y1,q[i+1][1]),w.at(q[i][0],y1,q[i][1])]);
      const poly=(y,d,up,m)=>{const p=[...q.map(([t,k])=>w.at(t,y,k)),w.at(b,y,d),w.at(a,y,d)];face(g,m,up?p:p.reverse());};
      poly(y1,cap,true,M.wall);
      if(far)poly(y0,low,false,M.under);
      else{poly(y0,e-.02,false,M.wall);w.pane(g,M.slot,b,a,y0,y0+.13,e-.02);w.level(g,M.under,a,b,y0+.13,low,e-.16,false);w.level(g,M.slot,a,b,y0+.13,e-.16,e-.02,false);
        for(const k of [.1,.37,.63,.9]){const t=a+(b-a)*k;w.bar(g,M.wall,t-.06,t+.06,y0+.03,y0+.13,e-.24,e-.02,true,true);}}
    };
    const yL=row(2)-OH,yU=row(2),yF=yb??row(framed)-P;
    bays.forEach(([a,b,n],i)=>{
      const p=a+LIP,q=b-LIP,ga=i?(a-bays[i-1][1])/2:0,gb=i<bays.length-1?(bays[i+1][0]-b)/2:0;
      for(const [y0,y1,e] of [[yF,yL,0],[yU,TOP,E1]]){
        w.pane(g,M.pale,a,p,y0,y1,e);w.pane(g,M.pale,q,b,y0,y1,e);
        w.side(g,M.wall,p,y0,y1,BACK,e,1);w.side(g,M.wall,q,y0,y1,BACK,e,-1);w.side(g,M.groove,a,y0,y1,-.5,e,-1);w.side(g,M.groove,b,y0,y1,-.5,e,1);
        w.level(g,M.pale,a,p,y1,BACK,e);w.level(g,M.pale,q,b,y1,BACK,e);w.level(g,M.under,a,p,y0,BACK,e,false);w.level(g,M.under,q,b,y0,BACK,e,false);
      }
      if(gb){w.pane(g,M.groove,b,b+2*gb,yF-.02,TOP-.25,-.5);w.pane(g,M.groove,b+2*gb,b,TOP-1.25,TOP-.25,-.52);}
      // row 2 has no fins: the wall runs on between the bays
      w.pane(g,M.pale,a-ga,p,yL,yU,-.44);w.pane(g,M.pale,q,b+gb,yL,yU,-.44);w.side(g,M.pale,p,yL,yU,BACK,-.44,1);w.side(g,M.pale,q,yL,yU,BACK,-.44,-1);
      bow(p,q,A,TOP,E1,E1-.16,E1-.5);w.pane(g,M.wall,b,a,A,TOP,E1-.16);
      for(let r=1;r<=rows;r++){
        const Y=row(r),e=r===1?E1:0,flush=r>framed,lo=Y-OH,sill=lo+.7;
        const step=(q-p+.23)/n;
        for(let k=0;k<n;k++){
          const t=p+step*k,u=rng(),m=u<.42?M.w0:u<.64?M.w1:u<.82?M.w2:M.w3;
          w.pane(g,m,t,t+step-.23,sill,Y+.05,BACK-.06);
          if(w===south||w===west||w===east){const lamp=lamps[i*17+r*5+(w===south?0:900)+(u<.06||u>.94?1:0)]??=rng();if(lamp<.24&&m!==M.w2){const v=Math.floor(u*31)%3,x0=t+.05,x1=t+step-.28;w.pane(g,M.tube,x0,x1,Y-.62,Y-.17,BACK-.045,(p,q)=>[(v+(p-x0)/(x1-x0))/3,(q-Y+.62)/.45]);}
            w.pane(g,M.head,t,t+step-.23,Y-.15,Y+.04,BACK-.03);}
          if(k<n-1)w.bar(g,M.pale,t+step-.23,t+step,sill,Y+.05,BACK-.06,BACK+.03,!far,false);
          if(!far){const f=u*7%1<.6?M.frame:M.light,x1=t+step-.23,z=BACK-.045;
            w.pane(g,f,t,x1,sill,sill+.05,z);w.pane(g,f,t,x1,Y-.05,Y+.01,z);w.pane(g,f,t,t+.045,sill,Y,z);w.pane(g,f,x1-.045,x1,sill,Y,z);
            if(u*13%1<.7){const c=t+(x1-t)*(u*29%1<.7?.5:.32);w.pane(g,f,c-.025,c+.025,sill,Y,z+.005);}}
        }
        if(!far)w.pane(g,M.under,p,q,Y+.04,Y+.21,BACK-.03);                      // the lintel, up into the soffit
        w.pane(g,M.pale,p,q,lo,sill,BACK+.03);w.level(g,M.pale,p,q,sill,BACK-.06,BACK+.03);
        if(!flush){if(r===framed&&yb!==undefined)bow(p,q,yF,lo,0);else bow(p,q,Y-P,lo,e);}
        else{w.bar(g,M.wall,a-ga,b+gb,lo-1.03,lo,BACK,-.35,false,true);for(const t of [b])if(gb)w.pane(g,M.groove,t,t+2*gb,lo-1.02,lo-.01,-.32);
          w.pane(g,M.pale,a-ga,p,lo,Y+.02,-.44);w.pane(g,M.pale,q,b+gb,lo,Y+.02,-.44);w.side(g,M.pale,p,lo,Y,BACK,-.44,1);w.side(g,M.pale,q,lo,Y,BACK,-.44,-1);}
        // split air conditioners stand on the ledge behind the bowed panel, one to three in a bay
        if(!plain&&rng()<share){
          const c=2+Math.floor(rng()*2.7)+(n>3?1:0);let t=p+.08+rng()*.22;
          for(let k=0;k<c;k++){const W=rng()<.2?.95:.68+rng()*.16,H=rng()<.03?1.15:W>.9?.68:.5+rng()*.1;if(t+W>q-.1)break;acs.push({w,t,W,H,y:lo,d:e-.02-rng()*.12,tone:rng()});t+=W+(rng()<.16?.5:.06+rng()*.12);}
        }
      }
    });
  }
  const south=wall([X0,ZS],[39.39,ZS]),west=wall([-43.475,-22.5],[-43.475,4.83]),east=wall([43.4,4.75],[43.4,-20.3]);
  const run=(L,n,w,g,s=0)=>Array.from({length:n},(_,i)=>[s+i*(w+g),s+i*(w+g)+w,3]);
  grid(south,BAYS,{yb:18.87});
  grid(west,run(0,6,4.24,.36),{framed:11});
  grid(east,run(0,5,4.65,.36),{framed:12,share:.93});
  // the light wells: the orthophoto shows the same ledges on the walls that face west; the rest is inferred
  const wells=[wall([-11.6,-20.5],[-11.6,3.7]),wall([19.05,-20.5],[19.05,3.7]),wall([-18.1,3.7],[-18.1,-20.5]),wall([12.45,3.7],[12.45,-20.5])];
  for(const w of wells){grid(w,run(0,5,4.4,.45,.3),{share:.4,plain:far});for(const [a,b] of [[-.05,.32],[24.08,w.L+.05]])w.pane(tower,M.wall,a,b,POD,56.5,-.02);}

  // ---- the plain ends: smooth plaster with a joint at every storey, a pair of windows to each
  const EW=wall([-45.65,5.1],[-45.65,18.12]),EE=wall([43.05,18.1],[43.05,4.75]),SW=wall([-45.65,18.12],[X0,18.12]),SE=wall([39.39,18.12],[43.05,18.12]);
  const pairs=(ts,top)=>Array.from({length:8},(_,i)=>ts.map(t=>[t,t+1.85,top-2.871*i-1.25,top-2.871*i,i%3?M.w1:M.w0])).flat();
  const wp=pairs([6.8,9.05],33.4),ep=pairs([2.05,4.4],33.6);
  EW.punch(tower,M.blank,0,EW.L,7.3,56.5,[...wp,[6.8,10.7,8.25,10.28,M.p2]]);
  EE.punch(tower,M.blank,0,EE.L,7.3,56.5,[...ep,[2.3,6.5,8.1,10.1,M.p2]]);
  for(const w of [SW,SE])w.pane(tower,M.blank,0,w.L,7.4,56.5);
  for(const w of [EW,EE,SW,SE])for(let y=9.9;y<56;y+=2.86)w.pane(tower,M.line,0,w.L,y,y+.035,.004);
  for(const [w,ps] of [[EW,wp],[EE,ep]])for(const [a,b,lo,hi] of ps){if(far)break;w.bar(tower,M.pale,a-.08,b+.08,lo-.08,lo,0,.07);w.pane(tower,M.frame,(a+b)/2-.03,(a+b)/2+.03,lo,hi,-.14);}
  // end piers of the south grid, and the returns behind them
  block(tower,M.pale,39.39,39.95,POD,56.7,18.1,19.5);block(tower,M.pale,-43.15,X0,POD,56.7,18.1,19.5);
  wall([39.95,19.35],[39.95,18.1]).pane(podium,M.pale,0,1.25,7.4,POD);wall([-43.15,18.1],[-43.15,19.35]).pane(podium,M.pale,0,1.25,7.4,POD);
  // the north return of the west end, with a small window to every storey (2013, 2017)
  const NR=wall([-42.7,5.1],[-45.65,5.1]);
  NR.punch(tower,M.wall,0,NR.L,8,56.5,Array.from({length:16},(_,i)=>[1.35,2.2,51.95-2.85*i,53.35-2.85*i,M.w0]),.12);
  if(!far)for(let i=0;i<16;i++){NR.bar(tower,M.pale,1.2,2.35,51.83-2.85*i,51.95-2.85*i,0,.09);NR.bar(tower,M.pale,1.2,2.35,53.35-2.85*i,53.45-2.85*i,0,.06);}
  wall([43,4.7],[43.45,4.7]).pane(tower,M.blank,0,.45,0,56.5);
  for(const [a,b] of [[-43.15,X0],[39.39,39.95]])wall([a,19.35],[b,19.35]).pane(podium,M.pale,0,b-a,7.3,POD+.2);
  
  block(tower,M.wall,42.6,43.42,20.8,56.5,-21.2,-20.2);block(tower,M.wall,-43.6,-42.7,19.3,56.5,-23,-22.4);
  // north faces: the one photographed (2013, the west wing) is plain plaster; the others are taken to be alike, unverified
  const N=[[37.4,-22.9,19.05],[43.4,-21.2,37.4],[6.72,-22.9,-11.6],[12.55,-21.5,6.72],[-23.96,-22.95,-43.5],[-18.1,-21.5,-23.96]];
  for(const [x0,z,x1] of N){const w=wall([x0,z],[x1,z]);w.pane(tower,M.wall,0,w.L,POD,56.5);}
  for(const [x,z0,z1] of [[37.4,-21.2,-22.9],[6.72,-21.5,-22.9],[-23.96,-21.5,-22.95]]){const w=wall([x,z0],[x,z1]);w.pane(tower,M.wall,0,w.L,POD,56.5);}
  for(const [x0,x1] of [[-18.1,-11.6],[12.45,19.05]]){const w=wall([x1,3.7],[x0,3.7]);w.punch(tower,M.wall,0,w.L,POD,56.5,far?[]:Array.from({length:13},(_,i)=>[2.2,4.4,row(i+1)-1.3,row(i+1)-.1,i%2?M.w1:M.w0]),.12);}
  for(const [x,z0,z1,s] of [[-11.6,-22.9,-20.5,-1],[19.05,-22.9,-20.5,-1],[-18.1,-21.5,-20.5,1],[12.45,-21.5,-20.5,1]]){const w=s<0?wall([x,z0],[x,z1]):wall([x,z1],[x,z0]);w.pane(tower,M.wall,0,w.L,POD,56.5);}
  // air conditioners: a case with a dark round grille; the near model adds feet and pipes
  const fan=std("#fff",.7,0,{map:hk.canvas(384,96,(c,w,h)=>{c.fillStyle="#cfcdc4";c.fillRect(0,0,w,h);const disc=(x,y,q)=>{c.fillStyle="#2f302f";c.beginPath();c.arc(x,y,q,0,7);c.fill();c.strokeStyle="#77766f";c.lineWidth=1.3;for(let r=5;r<q;r+=5){c.beginPath();c.arc(x,y,r,0,7);c.stroke();}c.fillStyle="#d8d6cd";c.beginPath();c.arc(x,y,5,0,7);c.fill();};
      disc(50,48,41);c.fillStyle="#8d8c86";for(let i=0;i<9;i++)c.fillRect(100,14+i*8,22,2);
      c.fillStyle="#34332f";c.fillRect(136,10,112,78);c.strokeStyle="#6b6a64";c.lineWidth=1.5;for(let y=14;y<88;y+=6){c.beginPath();c.moveTo(136,y);c.lineTo(248,y);c.stroke();}
      disc(320,25,22);disc(320,71,22);})});M.fan=fan;
  for(const {w,t,W,H,y,d,tone} of acs){const D0=d-.3,v=H>1?2:tone<.45?0:1;
    w.pane(tower,fan,t,t+W,y+.06,y+.06+H,d,(p,q)=>[(v+.004+.992*(p-t)/W)/3,(q-y-.06)/H]);w.side(tower,M.ac,t,y+.06,y+.06+H,D0,d,-1);w.side(tower,M.ac,t+W,y+.06,y+.06+H,D0,d,1);w.level(tower,M.ac,t,t+W,y+.06+H,D0,d);}

  // ---- roofs
  flat(roof,M.deckS,[[-45.65,3.7],[43.05,3.7],[43.05,18.12],[39.4,18.12],[39.4,19.7],[-42.64,19.7],[-42.64,18.12],[-45.65,18.12]],55.9);
  for(const p of [[[-43.4,-22.95],[-23.96,-22.95],[-23.96,-21.5],[-18.1,-21.5],[-18.1,3.7],[-43.4,3.7]],[[-11.6,-22.9],[6.72,-22.9],[6.72,-21.5],[12.45,-21.5],[12.45,3.7],[-11.6,3.7]],[[19.05,-22.9],[37.4,-22.9],[37.4,-21.2],[43.3,-21.2],[43.3,3.7],[19.05,3.7]]])flat(roof,M.deck,p,55.7);
  for(const [a,b] of [[43.3,19.05],[12.45,-11.6],[-18.1,-43.4]])wall([a,3.7],[b,3.7]).pane(roof,M.deckS,0,a-b,55.6,55.9);      // the south deck stands .2 m above the wings
  // inner faces and tops of the plain parapets
  const inner=(p,q)=>{const w=wall(q,p);w.pane(roof,M.wall,0,w.L,55.6,56.5,-.18);w.level(roof,M.pale,0,w.L,56.5,-.2,.02);};
  inner([-45.65,5.1],[-45.65,18.12]);inner([43.05,18.1],[43.05,4.75]);inner([-45.65,18.12],[X0,18.12]);inner([39.39,18.12],[43.05,18.12]);for(const [x0,z,x1] of N)inner([x0,z],[x1,z]);
  // plant, as the government orthophoto shows it: cooling towers north-west, machines north-east, boxes on the south strip
  const drum=(x,z,r,h,y=55.7)=>{const n=far?10:20;rod(roof,M.lattice,[x,y,z],[x,y+h,z],r,r*.92,n);const c=Array.from({length:n},(_,i)=>[x+r*.9*Math.cos(i/n*6.283),z+r*.9*Math.sin(i/n*6.283)]);flat(roof,M.dark,c,y+h-.08);};
  for(const [x,z,r] of [[-39.4,-17.4,1.6],[-34.8,-17.3,1.7],[-36.4,-12.6,1.8],[-39.7,-10,1.3],[-37,-20.5,1.1],[-23.7,-14.2,1.5],[-22.2,-10.4,1.6]])drum(x,z,r,2.3);
  for(const b of [[-32.2,-27.5,2.6,-22,-8.5],[-1,3.2,2.4,-14,-7],[6.2,12,2.9,-20.8,-9.2],[21.8,24.2,1.9,-18,-14],[25,27.4,1.9,-18,-14],[20.6,27,1.5,-13,-9.6],[29.6,34,2.8,-22.5,-8.5],[38.4,42,2.6,-16.5,-12.8],[3,6.8,1.3,9.6,12.6],[29,32.8,1.3,9.6,12.6],[32,39.6,2.2,-3.4,2.6]])block(roof,b[2]>2.3?M.wall:M.grey,b[0],b[1],55.7,55.7+b[2],b[3],b[4],"u");

  // ---- the long screen on the roof and the white lattice at its ends
  const SCR=[-36,33,57.5,66.8,16.9];
  block(roof,M.grey,SCR[0],SCR[1],SCR[2],SCR[3],SCR[4]-.8,SCR[4],"f");
  const picture=(w,h,paint)=>hk.canvas(w,h,paint),poster=(g,w,a,b,y0,y1,d,map,glow,name)=>{const m=new T.Mesh(new T.PlaneGeometry(b-a,y1-y0),std("#fff",.6,0,{map,...(glow?{emissive:"#ffffff",emissiveMap:map,emissiveIntensity:glow}:{})}));m.position.set(...w.at((a+b)/2,(y0+y1)/2,d+.025));m.rotation.y=w.turn;m.name="star-house_"+name;m.receiveShadow=true;g.add(m);return m;};
  // adverts change: ours are our own pictures and carry no words
  // The screen of October 2020: pale blue, a row of very large navy and red shapes. Ours keeps the colours and the beat with plain figures: no characters, no name, no emblem.
  const beat=picture(2048,276,(c,w,h)=>{let g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,"#6f98ea");g.addColorStop(1,"#86aaf0");c.fillStyle=g;c.fillRect(0,0,w,h);
    const navy="#1b2c60",red="#cf1a2d",S=h*.7,y=h*.15,at=(x,color,draw)=>{c.save();c.translate(x*w,y);c.scale(S,S);c.strokeStyle=c.fillStyle=color;c.lineWidth=.15;draw();c.restore();},path=(...p)=>{c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.stroke();},ring=(a,b,q,u=0,v=7)=>{c.beginPath();c.arc(a,b,q,u,v);c.stroke();};
    at(.07,navy,()=>{for(let i=0;i<4;i++)path([i*.3,1],[i*.3+.36,0]);});
    at(.21,navy,()=>{ring(.5,.5,.42);c.beginPath();c.arc(.5,.5,.16,0,7);c.fill();});
    at(.35,red,()=>{for(let i=0;i<3;i++)path([0,.32+i*.32],[.5,.02+i*.32],[1,.32+i*.32]);});
    at(.49,red,()=>{for(let i=0;i<3;i++)ring(0,1,.32+i*.31,-Math.PI/2,0);});
    at(.63,navy,()=>{path([0,.9],[.33,.9],[.33,.6],[.66,.6],[.66,.3],[1,.3],[1,0]);});
    at(.78,red,()=>{c.beginPath();c.moveTo(0,.45);c.bezierCurveTo(.4,-.1,.8,.9,1.5,.3);c.stroke();c.strokeStyle=navy;c.beginPath();c.moveTo(0,.8);c.bezierCurveTo(.4,.25,.8,1.25,1.5,.65);c.stroke();});});
  const scr=wall([SCR[0],SCR[4]],[SCR[1],SCR[4]]);poster(roof,scr,0,scr.L,SCR[2],SCR[3],.02,beat,.22,"screen");
  const lat=(x0,x1)=>{const n=4,k=far?3:6,y0=57,y1=66.4,z=SCR[4]-.25,r=.055;
    for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;rod(roof,M.lattice,[x,y0,z],[x,y1,z],r,r,k);if(!far)rod(roof,M.lattice,[x,y0,z-.55],[x,y1,z-.55],r,r,k);}
    for(let i=0;i<=7;i++){const y=y0+(y1-y0)*i/7;rod(roof,M.lattice,[x0,y,z],[x1,y,z],r*.8,r*.8,k);if(!far){rod(roof,M.lattice,[x0,y,z-.55],[x1,y,z-.55],r*.8,r*.8,k);for(let j=0;j<=n;j++){const x=x0+(x1-x0)*j/n;rod(roof,M.lattice,[x,y,z],[x,y,z-.55],.03,.03,4);}}}
    for(let i=0;i<n;i++)if(!far)rod(roof,M.lattice,[x0+(x1-x0)*i/n,y0,z],[x0+(x1-x0)*(i+1)/n,y1,z],.035,.035,4);};
  lat(-43,-36);lat(33,40.3);
  for(let i=0;i<=15;i++){const x=-42.8+i*83/15;rod(roof,M.lattice,[x,66,SCR[4]-.9],[x,56,9.4],.09,.09,far?3:6);rod(roof,M.lattice,[x,61.4,SCR[4]-.9],[x,56,9.4],.06,.06,far?3:6);rod(roof,M.lattice,[x,61.4,SCR[4]-.9],[x,61,12.9],.05,.05,far?3:6);}
  for(const y of [57.35,62,66.85])block(roof,M.lattice,SCR[0],SCR[1],y-.06,y+.06,SCR[4]-1.3,SCR[4]-.8);

  // ---- the two great posters on the plain ends: frame, dark gantry with floodlights below, lamps on arms above
  const abstract=(cols,k)=>(c,w,h)=>{let g=c.createLinearGradient(0,0,w*.4,h);cols[0].forEach((v,i,a)=>g.addColorStop(i/(a.length-1),v));c.fillStyle=g;c.fillRect(0,0,w,h);const R=hk.rng(k*97+5);
    for(let i=0;i<16;i++){const x=R()*w,y=h*(.15+R()*.8),r=w*(.08+R()*.3);g=c.createRadialGradient(x-r*.3,y-r*.3,r*.05,x,y,r);const v=cols[1][i%cols[1].length];g.addColorStop(0,v+"ee");g.addColorStop(.85,v+"99");g.addColorStop(1,v+"00");c.fillStyle=g;c.beginPath();if(k%2)c.arc(x,y,r,0,7);else c.ellipse(x,y,r*1.5,r*.35,R()*3,0,7);c.fill();}
    c.strokeStyle="#ffffff66";c.lineWidth=w*.006;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-9,h*(.2+i*.13));c.bezierCurveTo(w*.3,h*(.1+i*.16),w*.6,h*(.34+i*.1),w+9,h*(.16+i*.15));c.stroke();}};
  const art=[abstract([["#f3f0e6","#cfe3dc","#5f9f7c"],["#8fc6a5","#f2d38a","#ffffff"]],1),abstract([["#7f3f58","#b56a72","#eacdb8"],["#e7a58c","#5b2f4a","#f3d8b0"]],2),abstract([["#1e4f86","#3d8bbd","#bfe0ea"],["#ffffff","#2a6aa8","#f1c25c"]],3),abstract([["#d9b7d2","#c39ac8","#8f86c6"],["#ffffff","#f2a7b5","#7f78bd"]],4)];
  const board=(w,a,b,k)=>{const y0=36.6,y1=56.9,d=.85;w.bar(signs,M.grey,a,b,y0,y1,.05,d-.02);poster(signs,w,a,b,y0,y1,d,picture(512,Math.round(512*(y1-y0)/(b-a)),art[k]),0,"poster");
    const n=far?3:5;for(let i=0;i<n;i++){const t=a+.9+(b-a-1.8)*i/(n-1);rod(signs,M.dark,w.at(t,57,.5),w.at(t,58.3,2.1),.035,.035,far?3:6);w.bar(signs,M.dark,t-.2,t+.2,58.15,58.42,2,2.4);}
    for(const dd of [.15,.8,1.5])rod(signs,M.dark,w.at(a,36.2,dd),w.at(b,36.2,dd),.05,.05,far?3:6);if(!far)for(let i=1;i<9;i++)rod(signs,M.dark,w.at(a,36.18,.15+i*.15),w.at(b,36.18,.15+i*.15),.012,.012,3);
    for(let i=0;i<=(far?3:12);i++){const t=a+(b-a)*i/(far?3:12);rod(signs,M.dark,w.at(t,36.15,1.5),w.at(t,35.3,0),.03,.03,far?3:5);}
    for(let i=0;i<n+1;i++){const t=a+.6+(b-a-1.2)*i/n;w.bar(signs,M.dark,t-.22,t+.22,36.35,36.6,1.4,1.75);}};
  board(EW,.15,11.4,0);board(EE,.7,13.5,1);
  // the upright pictures on the two corner strips
  const strip=(w,a,b,k)=>{w.bar(signs,M.grey,a,b,8.7,19.8,.05,.3);poster(signs,w,a+.05,b-.05,8.75,19.75,.31,picture(256,900,art[k]),0,"strip");};
  strip(SW,.25,2.85,2);strip(SE,.7,3.5,3);

  // ---- the name on both ends: raised star, three blue waves, letters (2009, 2013, 2017)
  const hei='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',song='"Songti TC","Noto Serif TC","PMingLiU",serif',serif='"Baskerville","Libre Baskerville","Times New Roman",serif',sans='"Helvetica Neue",Arial,sans-serif';
  // letters with a body: thin slices of the same word one behind the other
  function letters(g,w,text,t0,t1,y0,y1,d,ink,font,weight,{side="#3a3632",glow=0,deep=.09,slices=far?1:5,plain=false,round=0}={}){
    const H=plain?160:200,WD=Math.min(2048,Math.round(H*(t1-t0)/(y1-y0))),draw=col=>hk.canvas(WD,H,c=>{c.font=`${weight} 200px ${font}`;c.textBaseline="alphabetic";const m=c.measureText(text),e=round/2,u=m.actualBoundingBoxAscent+e,v=m.actualBoundingBoxDescent+e,l=m.actualBoundingBoxLeft+e,W0=l+m.actualBoundingBoxRight+e;c.fillStyle=col;c.setTransform((WD-8)/W0,0,0,(H-8)/(u+v),4,4);if(round){c.strokeStyle=col;c.lineWidth=round;c.lineJoin=c.lineCap="round";c.strokeText(text,l,u);}c.fillText(text,l,u);});
    const map=draw(ink),mk=(map,more)=>std("#fff",.5,.1,{map,alphaTest:.45,...more}),front=mk(map,glow?{emissive:"#fff",emissiveMap:map,emissiveIntensity:glow}:{}),geo=new T.PlaneGeometry(t1-t0,y1-y0),n=plain?1:slices,body=n>1?mk(draw(side),{}):null;
    for(let i=0;i<n;i++){const m=new T.Mesh(geo,i===n-1?front:body);m.position.set(...w.at((t0+t1)/2,(y0+y1)/2,n>1?d+deep*i/(n-1):d+deep));m.rotation.y=w.turn;m.castShadow=i===n-1&&!plain;m.name="star-house_letters";m.userData.sign=true;g.add(m);}
  }
  const name=(w,t,star)=>{                                             // t: middle of the lettering
    const s=(x,y,d)=>w.at(t+x,y,d),flip=star;
    const cx=flip*.75,cy=17.9,R=1.55,pts=Array.from({length:10},(_,i)=>{const a=Math.PI/2+i*Math.PI/5+.02,r=i%2?R*.4:R;return [cx+r*Math.cos(a)*.95,cy+r*Math.sin(a)];});
    for(let i=0;i<10;i++){const a=pts[i],b=pts[(i+1)%10];face(signs,M.logoGrey,[s(cx,cy,.42),s(a[0],a[1],.16),s(b[0],b[1],.16)]);face(signs,M.logoGrey,[s(a[0],a[1],0),s(b[0],b[1],0),s(b[0],b[1],.16),s(a[0],a[1],.16)]);}
    for(let j=0;j<3;j++){const n=far?4:9,x0=-2,x1=-.05+j*.03,f=k=>{const x=x0+(x1-x0)*k/n;return [x,18.62-j*.86-.2*Math.sin((k/n)*Math.PI*1.75+.35)-.18*k/n+.1];};
      for(let k=0;k<n;k++){const [a,ya]=f(k),[b,yb]=f(k+1),h=.23;face(signs,M.logoBlue,[s(a,ya-h,.14),s(b,yb-h,.14),s(b,yb+h,.14),s(a,ya+h,.14)]);face(signs,M.logoBlue,[s(b,ya+h,0),s(a,ya+h,0),s(a,ya+h,.14),s(b,yb+h,.14)].reverse());face(signs,M.logoBlue,[s(a,ya-h,0),s(b,yb-h,0),s(b,yb-h,.14),s(a,ya-h,.14)]);}}
    const o={side:"#4d4741"};[..."星光行"].forEach((c,i)=>letters(signs,w,c,t-1.95+i*1.5,t-.95+i*1.5,14.6,15.5,0,"#565049",song,700,o));
    letters(signs,w,"STAR",t-1.2,t+1.05,13.25,14.1,0,"#565049",serif,600,o);letters(signs,w,"HOUSE",t-1.55,t+1.5,11.85,12.65,0,"#565049",serif,600,o);
  };
  name(EW,3.55,1);name(EE,9.4,1);

  // ---- podium: piers, tinted bands, four storeys of windows over the canopy
  const PS=wall([X0,19.35],[39.39,19.35]),PW=wall([-45.6,-22.95],[-45.6,5.1]),PE=wall([43.44,4.75],[43.44,-21.2]);
  const LV=[[8.5,10.7,"p2"],[11.75,13.7,"p4"],[14.77,16.68,"p4"],[17.75,18.95,"p5"]];
  const front=(w,spans,y1,levels,{proud=.09,top=y1,paintOf}={})=>{
    w.punch(podium,M.peach,0,w.L,8,y1,spans.flatMap(([a,b],i)=>levels(i).map(([lo,hi,m,from=0])=>[a+from,b,lo,hi,M[m]])),.2);
    const cut=[0,...spans.flat(),w.L];for(let i=0;i<cut.length;i+=2)if(cut[i+1]-cut[i]>.08){const e=paintOf?.(i/2)??M.pale;if(e===M.pale)w.bar(podium,M.pale,cut[i],cut[i+1],8,top,0,proud,true,false);else{w.bar(podium,e,cut[i],cut[i+1],8,11,0,proud,true,false);w.bar(podium,M.pale,cut[i],cut[i+1],11,top,0,proud,true,false);}}
    if(!far)for(const [i,[a0,b]] of spans.entries())for(const [lo,hi,m,from=0] of levels(i)){const a=a0+from;                                   // window frames: posts, a rail, louvres at the head
      const n=m==="p2"?2:m==="p4"?1:4;w.pane(podium,M.frame,a,b,lo,lo+.07,-.17);w.pane(podium,M.frame,a,b,hi-.07,hi,-.17);for(let k=0;k<=n;k++){const t=a+(b-a)*k/n;w.pane(podium,M.frame,Math.max(a,t-.04),Math.min(b,t+.04),lo,hi,-.165);}
      if(m!=="p2")w.pane(podium,M.frame,a,b,hi-.42,hi-.37,-.165);}
  };
  front(PS,BAYS.map(([a,b])=>[a+.3,b-.3]),POD,i=>i>1&&i<6?[LV[0],LV[1],[14.77,16.68,"p5"],LV[3]]:LV,{top:18.87,paintOf:i=>[M.ochre2,M.ochre,M.ochre,M.pale,M.ochre2,M.pale,M.ochre2,M.pale,M.pale,M.ochre2,M.pale,M.ochre2,M.ochre,M.pale,M.ochre,M.ochre2,M.ochre,M.ochre2][i]});
  front(PW,[[.45,4.55],[5.1,9.1],[9.7,13.55],[14.2,18.05],[18.75,22.65],[23.25,25.65]],POD,()=>[[8.3,10.62,"p2"],[11.7,13.5,"p4"],[14.72,16.4,"p5"],[17.4,19.2,"p5"]]);
  front(PE,[[.45,4.4],[5.05,9.2],[10.05,14],[14.75,18.75],[19.65,23.75]],POD,i=>[[[9.95,10.85,"p4",2.65],[8.35,10.85,"p2"],[8.35,10.85,"p2"],[9.8,10.85,"p4"],[9.8,10.85,"p4"]][i],[11.7,13.75,"p2"],[14.7,16.6,"p4"],[17.5,19.2,"p5"]]);
  // parapets of the podium: the pale band over 5/F on the two sides
  for(const [w,h] of [[PW,20.6],[PE,20.8]]){w.bar(podium,M.pale,0,w.L,19.45,h,-.2,.12);w.level(podium,M.deck,0,w.L,POD+.02,-3,-.2);}
  wall([43.44,-21.2],[37.4,-21.2]).pane(podium,M.wall,0,6.04,0,POD);wall([37.4,-22.95],[-45.6,-22.95]).pane(podium,M.wall,0,83,0,POD);wall([37.4,-21.2],[37.4,-22.95]).pane(podium,M.wall,0,1.75,0,POD);
  flat(podium,M.deck,[[-24,-22.95],[-11.6,-22.95],[-11.6,3.7],[-18.1,3.7],[-18.1,-21.4],[-24,-21.4]],POD);flat(podium,M.deck,[[6.7,-22.95],[19.05,-22.95],[19.05,3.7],[12.45,3.7],[12.45,-21.4],[6.7,-21.4]],POD);
  // canopies: a deep beige fascia, white underside with square lamps
  const CAN=[[-45.65,18],[-41,21.2],[37.4,21.2],[42.4,18.1]],canopy=(pts,y0,y1,back)=>{for(let i=0;i<pts.length-1;i++){const w=wall(pts[i],pts[i+1]);w.pane(podium,M.canopy,0,w.L,y0,y1,0,(t,y)=>[t/8.5+i*.37,(y-y0)/(y1-y0)]);w.level(podium,M.deck,0,w.L,y1,-.25,0);w.pane(podium,M.deck,w.L,0,y1-.2,y1,-.25);}flat(podium,M.soffit,[...pts,...back],y0,false);flat(podium,M.deck,[...pts,...back],y1-.2);};
  canopy(CAN,7.35,8.35,[[42.4,17.9],[-45.65,17.9]]);canopy([[43.05,6.3],[44.65,6.1],[44.65,-20.6],[43.3,-20.8]],6.7,7.75,[]);canopy([[-45.6,-23.1],[-47,-23],[-47,4.6],[-45.6,4.8]],7.25,8,[]);wall([-45.6,4.4],[-45.6,5.2]).pane(podium,M.pale,0,.8,7,8.2);

  // ---- street level. The map gets flat fronts in the right colours; the near model builds them out
  const G={S:PS,E:wall([43.05,18.1],[43.05,-21.2]),W:wall([-45.6,-22.95],[-45.6,18.12]),SE:wall([39.39,18.4],[43.05,18.4]),SW:wall([-45.65,18.12],[X0,18.12])};
  const paint={mc:std("#3d2f28",.7),wat:std("#1b9e9d",.5),man:std("#c4552a",.5),cosme:std("#2f8478",.6),lit:std("#f3ead6",.6,0,{emissive:"#ffe9c4",emissiveIntensity:.35}),stone:std("#a3a49f",.7),hoard:std("#b4aba0",.7),shut:std("#8f8f8c",.6,.3),red:std("#b2262b",.6),blue:std("#1c72bd",.5),white:std("#efede6",.6,0,{emissive:"#fff",emissiveIntensity:.25})};
  // The levels above were read with the pavement 0.45 m too low: people and steps in the street photographs put it right.
  // Everything over 4.5 m comes down by that much, the shop storey in proportion, the steps stay.
  const settle=y=>y<=.7?y:y>=4.5?y-.45:.7+(y-.7)*3.35/3.8;
  const xs=x=>x-X0,kit={settle,T,hk,clad,M,std,face,block,wall,flat,rod,rooms,letters,poster,picture,art,abstract,root,far,xs,bayX,BAYS,X0,G,paint,acs,groups:{tower,podium,roof,signs,shops},fonts:{hei,song,serif,sans},rng,row,POD,LV,EW,EE,SW,SE,PS,PW,PE,south,west,east,CAN};
  if(far){
    const s=PS,p=(m,a,b,y0,y1,d=0)=>s.pane(shops,m,xs(a),xs(b),y0,y1,d);
    p(M.black,X0,39.39,0,7.4);p(paint.mc,X0,-38.2,.4,7.2,.03);p(paint.lit,-41.6,-39,.7,3,.05);p(paint.wat,-37.9,-29.6,3.9,5,.05);p(paint.lit,-37.4,-29.9,.7,3.6,.04);p(paint.white,-37.4,-34.2,5.3,7,.04);
    p(paint.man,-29.1,-19.7,4.05,5,.05);p(paint.lit,-28.8,-20.4,.5,3.7,.04);p(paint.cosme,-33.6,-19.8,5.15,7.25,.04);p(paint.lit,-18.8,-14.1,.7,4.2,.03);p(M.dark,-19,-13.9,4.8,5.6,.1);
    p(paint.white,-13,-4.9,3.6,4.5,.4);p(paint.shut,-12.8,-4.4,4.6,7.2,.02);p(paint.white,-3.6,.4,3.6,4.4,.06);p(paint.lit,.9,5,.4,3.4,.04);p(paint.red,5.5,9.7,.2,3.6,.05);p(paint.blue,5.5,9.7,3.7,4.6,.3);
    p(paint.shut,16.9,20.9,.6,3.6,.04);for(const i of [9,10,11,13,14,15]){const [a,b]=bayX(i);p(M.p4,a+.4,b-.4,4.9,7,.03);}p(paint.hoard,21.1,30.3,0,4.85,.6);
    p(paint.stone,30.4,39.39,0,7.4,.05);p(M.p4,31.2,34,5,6.9,.08);p(M.p4,34.9,38,5,6.9,.08);p(paint.lit,31,38.2,.4,3.2,.08);
    G.SE.pane(shops,paint.stone,0,G.SE.L,0,7.4);G.SW.pane(shops,paint.mc,0,G.SW.L,0,7.4,.02);
    const e=G.E;e.pane(shops,paint.stone,0,12.4,0,8,.02);e.pane(shops,M.p4,2.5,7,5,7,.05);e.pane(shops,M.black,12.4,23.3,0,6.8,.36);e.pane(shops,M.bronze,23.3,32,0,6.8,.4);e.pane(shops,paint.lit,24,31.4,.2,3,.42);e.pane(shops,paint.blue,33.5,38.8,0,4.8,.42);e.pane(shops,paint.stone,32,39.3,0,6.8,.38);
    G.W.pane(shops,M.dark,0,28,0,8);G.W.pane(shops,paint.mc,28,G.W.L,0,8,.02);
  }else if(window.StarHouseClose)window.StarHouseClose(kit);

  root.traverse(o=>{if(o.isMesh){const h=(o.geometry.parameters?.height??0)/2,a=settle(o.position.y-h),b=settle(o.position.y+h);o.position.y=(a+b)/2;if(h)o.scale.y=(b-a)/2/h;}});
  // ---- build the gathered polygons
  for(const {parent,material,p,uv} of sheets.values()){
    for(let i=1;i<p.length;i+=3)p[i]=settle(p[i]);
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=m.receiveShadow=true;m.name=parent.name+"_"+(Object.keys(M).find(k=>M[k]===material)??"part");parent.add(m);
  }
  root.userData.detailViews={
    south:{target:[-1.5,33,19],theta:.06,phi:1.53,distance:125,fieldOfView:42},
    corner:{target:[30,26,12],theta:.85,phi:1.76,distance:62,fieldOfView:62},
    west:{target:[-45,30,2],theta:-1.95,phi:1.62,distance:78,fieldOfView:55},
    grid:{target:[-16,40,19.8],theta:.35,phi:1.62,distance:24,fieldOfView:45},
    entrance:{target:[-16.4,3.4,17],theta:.05,phi:1.62,distance:13,fieldOfView:62},
    plaza:{target:[-8.6,2.9,18.6],theta:-.32,phi:1.62,distance:13,fieldOfView:62},
    shops:{target:[-32,4.2,19.4],theta:-.55,phi:1.6,distance:22,fieldOfView:62},
    canton:{target:[43,4.5,-4],theta:1.25,phi:1.6,distance:26,fieldOfView:68},
    roof:{target:[0,56,0],theta:-.5,phi:.85,distance:130,fieldOfView:45}
  };
  rooms?.finish(root);hk.finish();
  if(!far&&window.StarHouseAge)window.StarHouseAge(kit);
  return root;
};
