// The Salisbury – YMCA of Hong Kong · 41 Salisbury Road, Tsim Sha Tsui
//
// Metres; y = 0 is the pavement (4.0 m above datum, level to 0.3 m on all sides). +Z is Salisbury Road, +X Hankow Road (The
// Peninsula stands there), -Z Middle Road, -X Kowloon Park Drive. Outline: building records 3566317354 and 3567617354. Everything
// in Q was read off walls rectified from photographs whose cameras were solved together: studio/landmarks/ymca-salisbury.md.
// Autumn and winter 2022, after the building was clad in grey brick tiles.
window.buildYmcaSalisbury=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="ymca-salisbury_"+name;root.add(g);return g;};
  const tower=group("tower"),podium=group("podium"),street=group("street"),signs=group("signs"),deck=group("deck"),roof=group("roof"),ground=group("ground");

  // ---- the numbers: change a proportion here and nowhere else
  const Q={
    W:19.81,L:34.525,                       // half the width (Salisbury Road) and half the depth of the plan
    WING:18.55,SPINE:4.65,R:3.5,            // wings end at z = ±WING, the spine's west wall at x = SPINE, radius of the round corners
    HEAD:23.47,H:3.23,TALL:1.95,            // head of the lowest row of hotel windows (6/F), storey height, height of a window
    TOP:58,ROOF:56.9,EDGE:21.15,NE:24.35,   // parapet, roof, where dark brick meets light, top of the sharp north-east corner
    DECK:15.7,LOW:48.2,STEP:51.9,STAIR:60.3,HALL:59.8, // podium garden, spine roof, step at its south end, stair head, hall beside it
    N15:-15.3,S20:20.6,S24:24.5,S29:29.3,X14:14,       // where those roofs change
    IN:.25,                                 // how deep a window lies in the wall (estimate from shadows)
    // windows from edge to edge along each wall
    south:[[-15.15,-12.28],[-11.35,-8.5],[-7.85,-5],[-4,-1.7],[-1,1.33],[2,4.3],[5.3,8.05],[8.8,11.6],[12.55,15.35]],
    north:[[15.37,12.4],[11.42,8.55],[7.93,5.1],[4.21,1.85],[1.02,-1.3],[-2.06,-4.35],[-5.38,-8.2],[-8.79,-11.65],[-12.5,-15.42]],
    courtS:[[4.2,2.03],[1.25,-.97],[-1.75,-4.06],[-5.1,-7.85],[-12.3,-15.2]],courtN:[[-15.9,-13.1],[-8.8,-6],[-4.9,-2.5],[-1.9,.4],[1.2,3.5]],
    ends:[[23,24.5,2],[25.05,28.1,3],[28.6,30,2]],
    spineE:[[19.15,17.05],[14.4,12.3],[11.7,9.6],[7,5],[4.4,2.25],[-1,-3.1],[-3.65,-5.75],[-9,-11],[-11.6,-13.7]],
    spineW:[[-14.4,-12.4],[-10.5,-8.5],[-6.5,-4.5],[-2.35,-.3],[1.6,3.7],[5.5,7.5],[9.5,11.6],[13,15]],
    turretS:[-10.3,1.45],turretN:[-11.25,1.35],        // round stair turrets towards the court: centre, radius
    // podium, south: five bays; three heights of glass; slits above
    bays:[[-19,-12.3,3],[-11.4,-4.95,4],[-4,4.4,5],[5.3,11.6,4],[12.6,19,3]],band4:[15.5,18.5],band3:[11.4,13.75],band1:[4.35,9.6],
    slits:[[-11.3,-5.3],[-3.6,4],[5.75,11.55]],slitY:[19.55,20.2],
    // ★ pictures of open boxes: outer frame [left,right,bottom,top], inner frame, whether the outer line is drawn
    boxS:[[[-12.5,-4.6,43.05,53.5],[-12,-8.8,43.9,49.6],1],[[1.5,16.1,36.6,47.05],[8.4,15.6,40.65,46.3],1],[[-16.2,-1.5,27,34.1],[-12,-8.7,27.8,33.4],1],[[-19.5,5.3,13.9,19.35],[-11.5,4.8,15.1,18.75],1]],
    boxN:[[[-1.3,-16.1,43.2,50.5],[-8.5,-11.9,44.2,49.65],0],[[16.1,1.1,26.9,37.6],[11.8,8.4,31,36.7],0]],
    boxE:[[[1.1,-11.4,21.2,31.35],[-.55,-5.85,24.85,30],0],[[-17.6,-26.9,39.6,47.4],[-20.1,-22.45,41,46],0],[[20.6,14.3,33.3,44.6],[19.3,16.8,34.5,40],0]],
    boxK:[[[5.6,15.65,30.4,37.4],[7.2,14.65,33.15,36.4],0]],     // the left end of this one is hidden in every photograph
    LINE:.2,
    // ★ screen round the north-east corner: ends on Middle Road and Hankow Road, height, how far it stands out, the picture inside
    screen:{x:5.2,z:-27.8,y0:8.95,y1:15.3,out:.8,px:12.05,pz:-30.65,py0:9.6,py1:14.5},
    canopy:{x:[-19.5,-1.5],z:[-18,-1.8],tip:21.7,peak:25},
    brown:{n:11.37,nTop:2.72,e:-15.9,eTop:2.9,s:[-12,5],sY:[2.75,4.3],w:[-3,11.7],wY:[2.27,3.85],wOut:.6},
  };
  const {W,L,R,EDGE,DECK,TOP}=Q,head=k=>Q.HEAD+k*Q.H;

  // ---- materials. Colours: medians on 13.jpg and 31.jpg (dull light); inner boxes and brown panels on 13.jpg and 14.jpg
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const clad=window.HK_PROPS.cladding({hk,across:24,roofs:45,seed:"ymca-salisbury"}),rooms=far?null:window.HK_PROPS.rooms({hk,seed:"ymca-salisbury"});
  // Tiles of 150 by 52 mm with pale joints, stacked without bond (Hankow Road, August 2023). Every tile has its own grey, painted
  // once, 64 across by 128 up, on the grid that the joints of `tile` follow. As a picture it still shows its grain from across the
  // road, as in the photographs, where a computed pattern would have melted into one tone.
  const SIZE=[.15,.052],GRAIN={},grain=(name,tones,pale)=>GRAIN[name]=hk.canvas(far?1024:2048,far?512:1024,(c,w,h)=>{const r=hk.rng(name.length*31+7),a=w/64,b=h/128,spots=new Set();
    // the palest tiles are spread evenly and never touch: five in every eight by eight
    if(pale)for(let n=0;n<128*5;n++)for(let q=0;q<20;q++){const x=n%8*8+Math.floor(r()*8),y=(Math.floor(n/8)%16)*8+Math.floor(r()*8);let near=false;for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)near||=spots.has(((x+u+64)%64)+","+((y+v+128)%128));if(!near){spots.add(x+","+y);break;}}
    for(let j=0;j<128;j++)for(let i=0;i<64;i++){let k=r(),n=0;while(n<tones.length-1&&k>tones[n][0])k-=tones[n++][0];const v=spots.has(i+","+j)?pale+(r()-.5)*12:tones[n][1]+(r()-.5)*tones[n][2];c.fillStyle=`rgb(${v},${v},${v+tones[n][3]})`;c.fillRect(i*a,j*b,a+.5,b+.5);}});
  // From across the road the tiles melt into one tone (11.jpg, 14.jpg): every smaller copy of the picture is drawn towards its mean.
  const melt=(t,mean)=>{const c0=t.image,list=[c0];let w=c0.width,h=c0.height,last=c0;for(let k=1;w>1||h>1;k++){w=Math.max(1,w>>1);h=Math.max(1,h>>1);const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.drawImage(last,0,0,w,h);x.globalAlpha=k<6?.07:.4;x.fillStyle=mean;x.fillRect(0,0,w,h);x.globalAlpha=1;list.push(c);last=c;}t.mipmaps=list;t.generateMipmaps=false;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true;};
  const brick=(map,color,grout,more={})=>{const m=std("#ffffff",.78,0,{map:map.clone()});m.map.wrapS=m.map.wrapT=T.RepeatWrapping;m.map.repeat.set(1/(64*SIZE[0]),1/(128*SIZE[1]));m.map.needsUpdate=true;return clad.tile(m,{color,grout,size:[150,52],joint:4,vary:.05,gloss:.05,uv:true,...more});};
  // shares of tiles by tone: [share, grey, spread, blue]
  grain("pale",[[.10,144,14,0],[.22,170,10,-1],[.68,189,10,-2]]);grain("patch",[[.36,92,12,0],[.44,107,12,0],[.20,124,14,-1]]);grain("grey",[[.40,86,12,0],[.38,101,12,0],[.22,117,12,0]],174);
  melt(GRAIN.pale,"rgb(180,180,178)");melt(GRAIN.patch,"rgb(105,105,105)");melt(GRAIN.grey,"rgb(103,103,102)");
  const M={
    light:brick(GRAIN.pale,"#eeeae5","#a5a29c"),dark:brick(GRAIN.grey,"#fbf9f5","#96979a"),
    mid:brick(GRAIN.patch,"#fffcfb","#7f7e7e"),side:brick(GRAIN.patch,"#e2dedf","#6f6d6e"),inner:brick(GRAIN.patch,"#aaa6a8","#514f51"),
    brown:std("#654b39",.5,.05),band:std("#74574e",.5,.05),lining:std("#d3d4d1",.5,.05),white:std("#dcdedd",.45,.05),frame:std("#c6c9c8",.42,.3),thin:std("#4b4e4f",.45,.3),steel:std("#b4b6b5",.38,.5),
    black:std("#2c2d2e",.7),slat:std("#747677",.6,.1),deep:std("#0d0e10",.95),letter:std("#c9c7c0",.5,.1),red:std("#c5262c",.5),bar:std("#1d1c1e",.6),
    roof:std("#8f8e88",.92),pale:std("#bdb9ad",.88),deck:std("#7f7c75",.95),plant:std("#a3a7a5",.6,.1),grey:std("#56595e",.5,.3),shell:std("#85888b",.5,.1),hood:std("#8d9092",.36,.25),lip:std("#b0b3b4",.36,.2),
    membrane:std("#d3cdbf",.75,0,{side:T.DoubleSide}),green:std("#46603a",.95),beam:std("#6f665c",.85),
    line:std("#e4e5e3",.45,0,{emissive:"#c4e6ff",emissiveIntensity:0}),lineGrey:std("#a3a6a7",.45,.2,{emissive:"#c4e6ff",emissiveIntensity:0}),
    room:std("#7d8a88",.12,.1),north:std("#3d4749",.1,.1),ribbon:std("#8d9290",.12,.1),dim:std("#4d5b60",.1,.1),shop:std("#4a4d4c",.12,.1),
  };
  const sky="#8f9c9f",town="#43494a";
  if(rooms){
    rooms(M.room,"hotel",{hang:[.12,.7,.06,.12],cloth:[[.62,.66,.62],[.55,.60,.56],[.68,.70,.66],[.58,.62,.57]],lit:.10,mirror:.03});
    // on Middle Road and Hankow Road the glass is dark and white curtains hang at the sides or half across (06.jpg, 14.jpg)
    rooms(M.north,"hotel",{hang:[.44,.09,.08,.04],cloth:[[.86,.87,.85],[.80,.82,.81],[.90,.90,.87],[.83,.84,.80]],lit:.06,mirror:.10,wall:[.30,.29,.27]});
    rooms(M.dim,"hall",{lit:.45,mirror:.03,depth:7,wall:[.40,.39,.37],lamp:[1,.86,.66]});rooms(M.shop,"shop",{lit:.5,power:.3,mirror:.03,wall:[.45,.42,.38]});
  }
  clad.glass(M.room,{sky,town,pane:[1,2],mirror:far?.5:.3});clad.glass(M.north,{sky:"#323d47",town:"#23282b",pane:[1,2],mirror:far?.45:.5});clad.glass(M.dim,{sky:"#46525b",town:"#2b3033",pane:[1.6,1],mirror:far?.5:.42});clad.glass(M.shop,{sky,town,pane:[1.6,2.4],mirror:far?.5:.25});
  // the round corners: net curtains right behind the glass, in every photograph
  M.ribbon.map=hk.canvas(256,64,(c,w,h)=>{const r=hk.rng(41);c.fillStyle="#d9dad6";c.fillRect(0,0,w,h);for(let x=0;x<w;x+=2+r()*5){const v=138+r()*112;c.fillStyle=`rgba(${v},${v+1},${v-2},.6)`;c.fillRect(x,0,1+r()*3,h);}});
  clad.glass(M.ribbon,{sky:"#7d8586",town,pane:[1.83,.55],mirror:.4,uv:true});

  // ---- one mesh per material: polygons are gathered here and built at the end
  const sheets=new Map();
  function face(parent,material,points,uv){
    const key=parent.name+material.uuid;
    if(!sheets.has(key))sheets.set(key,{parent,material,p:[],uv:[]});
    const s=sheets.get(key),[a,b]=points,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){const q=points[n];s.p.push(...q);s.uv.push(...(uv?uv[n]:[((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]]));}
  }
  function block(parent,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,...q)=>skip.includes(k)||face(parent,m,q,k==="t"||k==="u"?q.map(p=>[p[0],p[2]]):undefined);
    f("f",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("b",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }
  function rod(g,m,a,b,r0,r1=r0,n=4){
    const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).normalize(),y=new T.Vector3().crossVectors(d,x).normalize();
    const c=(P,r)=>Array.from({length:n},(_,i)=>{const e=(i+.5)/n*Math.PI*2;return P.clone().addScaledVector(x,r*Math.cos(e)).addScaledVector(y,r*Math.sin(e)).toArray();}),p=c(A,r0),q=c(B,r1);
    for(let i=0;i<n;i++){const j=(i+1)%n;face(g,m,[p[i],p[j],q[j],q[i]]);}
  }
  const flat=(g,m,pts,y,up=true)=>{for(const t of T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(p[0],-p[1])),[])){const q=t.map(i=>[pts[i][0],y,pts[i][1]]),v=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);const o=(v<0)===up?q:q.reverse();face(g,m,o,o.map(p=>[p[0],p[2]]));}};

  // ---- walls. at(t,y,d): t metres from the left as seen from outside, d metres out of the wall
  let shift=0;
  function finishWall(w){
    w.s=shift;shift+=w.L+3;w.holes=[];w.coats=[];
    w.put=(g,m,a,b,y0,y1,d=0)=>{for(const [p,q] of w.split(a,b))face(g,m,[w.at(p,y0,d),w.at(q,y0,d),w.at(q,y1,d),w.at(p,y1,d)],[[w.s+p,y0],[w.s+q,y0],[w.s+q,y1],[w.s+p,y1]]);};
    w.split=(a,b)=>{const c=[a,...w.cuts.filter(t=>t>a+1e-4&&t<b-1e-4),b];return c.slice(1).map((t,i)=>[c[i],t]);};
    // a strip standing out from d0 to d1; lids: with its edges
    w.strip=(g,m,a,b,y0,y1,d0,d1,lids=!far)=>{for(const [p,q] of w.split(a,b)){
      face(g,m,[w.at(p,y0,d1),w.at(q,y0,d1),w.at(q,y1,d1),w.at(p,y1,d1)]);
      if(lids){face(g,m,[w.at(p,y1,d1),w.at(q,y1,d1),w.at(q,y1,d0),w.at(p,y1,d0)]);face(g,m,[w.at(p,y0,d0),w.at(q,y0,d0),w.at(q,y0,d1),w.at(p,y0,d1)]);}}
      if(lids){face(g,m,[w.at(a,y0,d0),w.at(a,y0,d1),w.at(a,y1,d1),w.at(a,y1,d0)]);face(g,m,[w.at(b,y0,d1),w.at(b,y0,d0),w.at(b,y1,d0),w.at(b,y1,d1)]);}};
    return w;
  }
  function wall(p,q,T0){
    const l=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/l,(q[1]-p[1])/l],n=[-u[1],u[0]];
    return finishWall({L:l,cuts:[],T:T0,angle:Math.atan2(n[0],n[1]),at:(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d]});
  }
  // an arc; a = 0 looks south, a = 90° east
  function arc(cx,cz,r,a0,a1,n){
    const l=r*(a1-a0);return finishWall({L:l,cuts:Array.from({length:n-1},(_,i)=>l*(i+1)/n),at:(t,y,d=0)=>{const a=a0+t/r;return [cx+(r+d)*Math.sin(a),y,cz+(r+d)*Math.cos(a)];}});
  }
  // The wall itself between a..b and y0..y1, with its openings left out and its coats of other brick laid on.
  // A coat is {a,b,y0,y1,m} or, for a box picture, {…, inner:[a,b,y0,y1]}: four slanting sides and a floor.
  function lay(g,w,a,b,y0,y1){
    const near=[...w.holes,...w.coats].filter(h=>h.b>a&&h.a<b),ys=[...new Set([y0,y1,...near.flatMap(h=>[h.y0,h.y1])])].filter(y=>y>=y0&&y<=y1).sort((p,q)=>p-q);
    for(let i=1;i<ys.length;i++){
      const lo=ys[i-1],hi=ys[i],on=h=>h.y0<=lo+1e-6&&h.y1>=hi-1e-6,holes=w.holes.filter(on),coats=w.coats.filter(on);if(hi-lo<1e-5)continue;
      const ts=[...new Set([a,b,...[...holes,...coats].flatMap(h=>[h.a,h.b])])].filter(t=>t>=a&&t<=b).sort((p,q)=>p-q);
      for(let j=1;j<ts.length;j++){
        const l=ts[j-1],r=ts[j],m=(l+r)/2;if(r-l<1e-5||holes.some(h=>h.a<m&&h.b>m))continue;
        const c=coats.filter(h=>h.a<m&&h.b>m).at(-1);
        if(!c?.inner){w.put(g,c?.m??M.light,l,r,lo,hi);continue;}
        const [p,q,s,t]=c.inner,A=[c.a,c.y0],B=[c.b,c.y0],C=[c.b,c.y1],D=[c.a,c.y1],P=[p,s],S=[q,s],U=[q,t],V=[p,t];
        for(const [poly,mat] of [[[A,B,S,P],M.mid],[[B,C,U,S],M.side],[[C,D,V,U],M.mid],[[D,A,P,V],M.side],[[P,S,U,V],M.inner]]){
          let k=[[l,lo],[r,lo],[r,hi],[l,hi]];
          for(let e=0;e<4&&k.length>2;e++){const [x0,z0]=poly[e],[x1,z1]=poly[(e+1)%4],f=n=>(x1-x0)*(n[1]-z0)-(z1-z0)*(n[0]-x0),o=[];
            for(let n=0;n<k.length;n++){const u=k[n],v=k[(n+1)%k.length],fu=f(u),fv=f(v);if(fu>=-1e-7)o.push(u);if(fu*fv<0&&Math.abs(fu)>1e-7&&Math.abs(fv)>1e-7){const e2=fu/(fu-fv);o.push([u[0]+(v[0]-u[0])*e2,u[1]+(v[1]-u[1])*e2]);}}k=o;}
          if(k.length>2)face(g,mat,k.map(n=>w.at(n[0],n[1])),k.map(n=>[w.s+n[0],n[1]]));
        }
      }
    }
  }
  // What stands in an opening: reveal, glass or louvres, frame. c: panes across, r: rails as shares of the height.
  function fill(g,w,h){
    const d=h.d??Q.IN,rim=h.rim??(h.y1<=EDGE?M.dark:M.light),f=h.f??M.frame,{a,b,y0,y1}=h,bar=(p,q,lo,hi)=>w.strip(g,f,p,q,lo,hi,-d,-d+.07);
    for(const [p,q] of w.split(a,b)){
      face(g,rim,[w.at(p,y0,0),w.at(q,y0,0),w.at(q,y0,-d),w.at(p,y0,-d)],[[w.s+p,0],[w.s+q,0],[w.s+q,d],[w.s+p,d]]);
      face(g,rim,[w.at(p,y1,-d),w.at(q,y1,-d),w.at(q,y1,0),w.at(p,y1,0)],[[w.s+p,0],[w.s+q,0],[w.s+q,d],[w.s+p,d]]);
    }
    face(g,rim,[w.at(a,y0,0),w.at(a,y0,-d),w.at(a,y1,-d),w.at(a,y1,0)],[[0,y0],[d,y0],[d,y1],[0,y1]]);face(g,rim,[w.at(b,y0,-d),w.at(b,y0,0),w.at(b,y1,0),w.at(b,y1,-d)],[[0,y0],[d,y0],[d,y1],[0,y1]]);
    if(h.open)return;
    const n=h.c??3,at=i=>a+(b-a)*(Array.isArray(n)?n[i]:(i+1)/n),count=Array.isArray(n)?n.length:n-1,z=h.w??.065;
    w.put(g,h.m??M.room,a,b,y0,y1,-d);
    if(h.m===M.vent||h.m===M.black||h.m===M.slat||h.m===M.grille){
      if(!far)for(let y=y0+.05;y<y1-.03;y+=.11)for(const [p,q] of w.split(a,b))face(g,h.blade??M.slat,[w.at(p,y,-d+.02),w.at(q,y,-d+.02),w.at(q,y+.075,-d+.10),w.at(p,y+.075,-d+.10)].reverse().map((v,i,l)=>l[(5-i)%4]));
      for(let i=0;i<count;i++)bar(at(i)-.03,at(i)+.03,y0,y1);return;
    }
    if(h.m===M.deep||h.blind)return;
    bar(a,b,y0,y0+z);bar(a,b,y1-z,y1);bar(a,a+z,y0+z,y1-z);bar(b-z,b,y0+z,y1-z);
    for(let i=0;i<count;i++)bar(at(i)-z/2,at(i)+z/2,y0+z,y1-z);
    for(const v of h.r??[.17])bar(a+z,b-z,y0+(y1-y0)*v-z/2,y0+(y1-y0)*v+z/2);
  }
  const hole=(w,p,q,y0,y1,more={})=>{const s=w.T?[w.T(p),w.T(q)].sort((x,y)=>x-y):[p,q];const h={a:s[0],b:s[1],y0,y1,...more};w.holes.push(h);return h;};
  const coat=(w,p,q,y0,y1,m)=>{const s=[w.T(p),w.T(q)].sort((x,y)=>x-y);w.coats.push({a:s[0],b:s[1],y0,y1,m});};
  M.vent=std("#ffffff",.6,.1,{map:hk.canvas(64,64,(c,w,h)=>{c.fillStyle="#3b3e40";c.fillRect(0,0,w,h);for(const y of [6,38]){c.fillStyle="#6d7173";c.fillRect(0,y,w,13);c.fillStyle="#4d5153";c.fillRect(0,y+13,w,6);}})});M.vent.map.wrapT=T.RepeatWrapping;M.vent.map.repeat.set(4.5,4.5);
  // the plant floors at the top: grey louvres about as light as the windows below them (14.jpg)
  M.grille=std("#ffffff",.6,.1,{map:hk.canvas(64,64,(c,w,h)=>{c.fillStyle="#5f6365";c.fillRect(0,0,w,h);for(const y of [6,38]){c.fillStyle="#a2a6a7";c.fillRect(0,y,w,15);}}),emissive:"#8b9092",emissiveIntensity:.16});M.grille.map.wrapT=T.RepeatWrapping;M.grille.map.repeat.set(4.5,4.5);
  M.blade=std("#a7abac",.55,.1,{emissive:"#8b9092",emissiveIntensity:.14});
  const louvre={m:M.vent,c:1,d:.18,f:M.slat},plantRow={m:M.grille,c:1,d:.14,f:M.blade,blade:M.blade},thin={f:M.thin};
  const storeys=(w,list,from,to,more={},drop=0,tall=Q.TALL)=>{for(const [a,b,c] of list)for(let k=from;k<=to;k++)hole(w,a,b,head(k)-drop-tall,head(k)-drop,{rim:M.lining,...more,...(c?{c}:{})});};

  const N=wall([W,-L],[-W,-L],x=>W-x),S=wall([-W,L],[W,L],x=>x+W),E=wall([W,L],[W,-L],z=>L-z),V=wall([-W,-L],[-W,L],z=>z+L);
  const C=wall([Q.X14,Q.WING],[-W,Q.WING],x=>Q.X14-x),D=wall([-W,-Q.WING],[Q.SPINE,-Q.WING],x=>x+W),K=wall([Q.SPINE,-Q.WING],[Q.SPINE,Q.WING],z=>z+Q.WING);

  // ---- dark brick below, box pictures above it
  for(const w of [N,S,E,V])w.coats.push({a:0,b:w.L,y0:0,y1:EDGE,m:M.dark});
  coat(C,Q.turretS[0]-Q.turretS[1],-W,DECK,EDGE,M.dark);coat(D,-W,Q.turretN[0]-Q.turretN[1],DECK,EDGE,M.dark);
  const boxes=[];
  const picture=(w,list)=>{for(const [o,i,line] of list){const s=v=>[w.T(v[0]),w.T(v[1])].sort((p,q)=>p-q),[a,b]=s(o),inner=[...s(i),i[2],i[3]];
    if(o[2]>20)w.coats.push({a,b,y0:o[2],y1:o[3],inner});boxes.push([w,[a,b,o[2],o[3]],inner,line]);}};
  picture(S,Q.boxS);picture(N,Q.boxN);picture(E,Q.boxE);picture(K,Q.boxK);

  // ---- openings, wall by wall
  storeys(S,Q.south,0,10);
  const cool={m:M.north};storeys(N,Q.north,1,8,cool);
  Q.north.forEach(([a,b],i)=>{const c=i>2&&i<6?2:3;hole(N,a,b,head(9)-1.95,head(9),i<3?cool:{...plantRow,c});hole(N,a,b,56.38-2.5,56.38,{...plantRow,c});});     // top rows: louvres; three windows at the east end (06.jpg)
  hole(N,15.28,12.33,22.98,23.4,{...louvre,c:3});for(const [a,b,c] of [[11.41,5,6],[4.07,-4.35,8],[-5.22,-11.63,6]])hole(N,a,b,22.6,23.4,{...louvre,c});
  const grid=(c,r)=>({m:M.dim,c,r:Array.from({length:r-1},(_,i)=>(i+1)/r),d:.35});
  for(const [a,b,c] of [[11.4,5,4],[4.07,-4.35,5],[-5.22,-11.6,4]])hole(N,a,b,15.63,18.6,grid(c,4));
  hole(N,4.07,-4.35,12.2,14.54,grid(5,3));hole(N,4.07,-4.35,8.67,10.2,grid(5,2));hole(N,4.07,-4.35,6.43,7.2,{...louvre,c:8});hole(N,-12.6,-18.9,6.43,7.2,{...louvre,c:6});
  hole(N,19,18,5.48,6.92,{...louvre,c:1});hole(N,18,12.35,5.48,6.92,grid(3,2));
  // west: the ends of the wings, then the podium
  const flip=([a,b,c])=>[-b,-a,c];storeys(V,Q.ends,0,10);storeys(V,Q.ends.map(flip),0,9);
  hole(V,-25.9,-19.5,15.75,18.75,grid(4,4));hole(V,-24.4,-23.1,11.5,13.75,{m:M.dim,c:1,r:[.33,.67]});hole(V,-22.7,-19.4,11.5,13.75,{...louvre,c:2});hole(V,-24.4,-23.2,8.2,10.4,{m:M.dim,c:1,r:[.33,.67]});
  for(let i=0;i<6;i++)hole(V,-12.65+i*5.2,-11.75+i*5.2,12.85,13.75,{...louvre,d:.12});
  hole(V,19.8,26.2,...Q.band4,{m:M.dim,c:4,r:[],d:.35});hole(V,19.7,26.2,11.6,13.9,{...louvre,c:4});hole(V,19.7,26.1,8.35,9.95,{...louvre,c:4});
  for(const z of [-14,-9,-3.75,1.5,6.7,11.85])hole(V,z,z+2.6,4.65,6.75,{m:M.dim,c:2,r:[.33,.67]});hole(V,16.2,18.55,4.5,6.75,{...louvre,c:2});
  // east, from Salisbury Road northwards
  storeys(E,[[29.9,27,3]],0,6,cool);for(let k=7;k<=10;k++)hole(E,28.5,27.6,head(k)-.8,head(k)-.05,{c:1,r:[],d:.18});
  for(let k=0;k<14;k++){const y=47.8-k*3.235;if(y>5)hole(E,23.7,21.3,y-.9,y,{c:3,r:[],d:.18});}
  for(const [a,b] of [[15.6,18.6],[11.6,13.9],[8.3,9.8],[4.6,6.8]])hole(E,29.9,27,a,b,{...louvre,c:1});
  storeys(E,Q.spineE,1,7,{c:4,r:[.72],...cool,...thin},.33,1.5);
  // the lower storeys of the spine: a dark slot over two small panes
  for(const [a,b] of Q.spineE)for(let k=0;k<4;k++){const y=head(0)-k*3.23,s=(b-a);hole(E,a,b,y-.45,y,{...louvre,c:1,d:.3});
    for(const [u,v] of [[.02,.42],[.58,.98]])hole(E,a+s*u,a+s*v,y-1.65,y-.62,{m:M.dim,c:1,r:[],...thin,d:.2});}
  const slots=[20.55,19.25,17.9,16.3,15,13.75,12.5,11.25,9.9,8.4,7.1,5.9,4.6,3.3,2.05,.6,-.7,-2,-3.3,-4.55,-5.85,-8.66,-10.07,-12.64],vents=[3,4,5,7,10,19];
  slots.forEach((z,i)=>{hole(E,z,z-.85,9.85,10.35,{m:M.room,c:1,r:[],...thin});hole(E,z,z-.85,8.4,9.7,{m:M.room,c:1,r:[],...thin});hole(E,z,z-.85,7.7,8.15,{m:M.deep,rim:M.dark});
    // below them the old windows are bricked up, a hand's breadth in; a few keep a louvre
    hole(E,z,z-.85,6.3,6.75,vents.includes(i)?{...louvre,c:1}:{m:M.dark,blind:true,d:.17,rim:M.inner});hole(E,z,z-.85,4.7,6.12,i>20?{m:M.dim,c:1,r:[],...thin}:{m:M.dark,blind:true,d:.17,rim:M.inner});});
  // the lip under both rows of blind windows (43.jpg)
  if(!far)for(const z of slots)for(const y of [6.3,4.7])E.strip(podium,M.side,E.T(z)-.04,E.T(z)+.89,y-.07,y,0,.05,true);
  // north end of the east side
  storeys(E,[[-15.8,-17.6,2]],0,9,cool);hole(E,-16,-17.7,18.4,20.2,{c:2});
  for(const [a,b] of [[15.55,17.1],[13.3,13.95],[9.8,10.4],[5.3,6.8]])hole(E,-16,-17.7,a,b,{...louvre,c:2});
  for(let k=1;k<=9;k++)hole(E,-20.65,-22.3,head(k)-1.45,head(k)-.3,{c:2,r:[]});
  for(const y of [22.98,19.9,17.2,14.36,11.55,7.86,4.2])hole(E,-20.75,-22.45,y-1.15,y,{c:2,r:[]});
  storeys(E,[[-23.1,-25.95],[-27,-29.9]],1,9,cool);for(const [a,b] of [[-23,-25.9],[-27,-29.9]])hole(E,a,b,54,56.45,{...plantRow,c:3});
  hole(E,-23.2,-24.35,11.6,13.85,{m:M.dim,c:1,r:[.3,.65]});hole(E,-23.2,-24.35,8.2,10.4,{m:M.dim,c:1,r:[.3,.65]});hole(E,-25.2,-26.1,22.6,23.4,{...louvre,c:1});hole(E,-25.1,-25.5,3.6,4.05,{...louvre,c:1});
  hole(E,-27.1,-33.7,5.8,7.2,grid(4,2));
  // the court
  storeys(C,Q.courtS,0,10);storeys(C,Q.courtS.slice(0,4),-1,-1);storeys(D,Q.courtN,0,8);storeys(D,Q.courtN,9,9,louvre);
  storeys(K,Q.spineW,0,7,{c:4,r:[.72],...thin},.33,1.5);storeys(K,[[-17.7,-16.8],[17.1,18]],0,7,{c:2,r:[.5]});
  hole(C,-16.4,-18.6,16.2,18.5,{m:M.dim,c:2,r:[]});
  // south podium: slits; the glass of the bays follows below
  Q.slits.forEach(([a,b],i)=>hole(S,a,b,...Q.slitY,{...louvre,c:[4,5,4][i]}));

  // ★ glass that turns the corner behind a sharp brick pier. hx, hz: where the opening ends on each street
  const corners=[];
  const turn=(sx,sz,y0,y1,hx,hz,cols,rails)=>{
    const s=sz>0?S:N,v=sx<0?V:E,px=sx*(W-.75),pz=sz*(L-.75),more=sx>0&&sz>0?{rim:M.inner}:{};
    hole(s,hx,px,y0,y1,{open:true,d:.5,...more});hole(v,hz,pz,y0,y1,{open:true,d:.5,...more});corners.push([sx,sz,y0,y1,hx,hz,cols,rails]);
  };
  for(const [y,r] of [[Q.band4,1],[Q.band3,3],[Q.band1,7]]){turn(-1,1,...y,-12.3,27.2,3,r);turn(1,1,...y,12.6,31,3,r);}
  turn(-1,-1,15.68,18.65,-12.5,-27.1,3,4);
  for(const [a,b,c] of Q.bays.slice(1,4)){hole(S,a,b,...Q.band4,{m:M.dim,c,r:[],d:.35});hole(S,a,b,...Q.band3,grid(c,3));hole(S,a,b,...Q.band1,grid(c,7));}

  // ---- street level: openings. What stands in and behind them comes with the close model (close/)
  const B=Q.brown,doors=[];
  coat(N,W,B.n,0,B.nTop,M.brown);coat(E,B.e,-L,0,B.eTop,M.brown);
  const door=(w,a,b,y0,y1,more={})=>doors.push([w,hole(w,a,b,y0,y1,{open:!far,m:M.deep,d:.45,...more})]);
  door(N,11.37,5,0,3.82,{rim:M.brown});door(N,17.9,17,0,1.95,{rim:M.brown});door(N,4.07,1.09,0,3.87,{m:M.slat,f:M.slat,open:false,d:.2});door(N,.87,-2.13,.3,2.5);door(N,-2.3,-4.35,0,3.85,{m:M.slat,f:M.slat,open:false,d:.2});
  door(N,-5.4,-6.5,.1,2.75,{m:M.grey,open:false,d:.12,c:1,r:[]});hole(N,-7.2,-8.26,3.1,4.15,{...louvre,c:1});door(N,-12.96,-18.9,0,4.1);hole(N,15.5,13.9,.15,.7,{...louvre,c:2,rim:M.brown});hole(N,18.65,18.15,3.3,3.7,{...louvre,c:1});
  door(E,21,16.8,0,3.25,{rim:M.steel});door(E,24.2,22,0,2.9,{m:M.black,f:M.slat,open:false,d:.3});door(E,-19,-22.9,0,2.3,{rim:M.brown});door(E,-24.9,-26,0,2.15,{rim:M.brown});door(E,-27.2,-32.9,0,2.72,{rim:M.brown});
  for(const [a,b,c] of [[-17.9,-12.2,4],[-11.4,-4.9,4],[-3.9,4.2,5],[5.2,11.6,4],[12.6,18.8,4]])hole(S,a,b,.12,2.6,{m:M.shop,c,r:[.82],d:.3,f:M.white});
  // street level south of the drive, as far as 08.jpg (July 2021) shows it: glass between brick piers under the brown fascia, a metal
  // front, a narrow door, a louvre, glass at the south end. North of z = 2.6 no photograph since the re-cladding shows the wall.
  for(const [a,b] of [[2.6,5],[6.2,8],[8.35,10.2]])hole(V,a,b,.35,2.27,{m:M.shop,c:1,r:[],d:.15,f:M.slat});
  hole(V,12,18.4,0,2.35,{m:M.steel,blind:true,d:.13});hole(V,23.1,24,0,2.4,{m:M.slat,blind:true,d:.15});hole(V,20,21.9,2.05,2.45,{...louvre,c:1,d:.1});hole(V,24.9,26,1.6,2.4,{...louvre,c:1,d:.1});
  hole(V,27.2,33.1,0,2.43,{m:M.shop,c:4,r:[],d:.27,f:M.white});
  hole(V,-33.7,-27.5,.2,2.25,{m:M.shop,c:4,r:[],d:.3});hole(V,-26,-24.3,0,2.25,{m:M.slat,f:M.slat,c:2,d:.2});
  // the rest of Kowloon Park Drive at pavement level is hidden in every photograph since the new brick: left as plain wall

  // ---- lay the walls
  const X0=W-R,Z0=L-R,Zc=Q.WING+R;
  lay(podium,S,0,R,0,EDGE);lay(tower,S,R,S.L-R,0,TOP);lay(podium,S,S.L-R,S.L,0,EDGE);
  lay(podium,N,0,R,0,Q.NE);lay(tower,N,R,N.L-R,0,TOP);lay(podium,N,N.L-R,N.L,0,EDGE);
  for(const [a,b,top,g] of [[L,Z0,EDGE,podium],[Z0,Q.S29,TOP,tower],[Q.S29,Q.S24,Q.STAIR,tower],[Q.S24,Q.S20,Q.STEP,tower],[Q.S20,Q.N15,Q.LOW,tower],[Q.N15,-Z0,TOP,tower],[-Z0,-L,Q.NE,podium]])lay(g,E,E.T(a),E.T(b),0,top);
  for(const [a,b,top,g] of [[-L,-Z0,EDGE,podium],[-Z0,-Zc,TOP,tower],[-Zc,-Q.WING,EDGE,podium],[-Q.WING,Q.WING,DECK+.2,podium],[Q.WING,Zc,EDGE,podium],[Zc,Z0,TOP,tower],[Z0,L,EDGE,podium]])lay(g,V,V.T(a),V.T(b),0,top);
  {const [x,r]=Q.turretS;lay(tower,C,0,C.T(Q.SPINE),Q.LOW,TOP);lay(tower,C,C.T(Q.SPINE),C.T(x+r),DECK,TOP);lay(tower,C,C.T(x-r),C.T(-X0),DECK,TOP);lay(podium,C,C.T(-X0),C.L,DECK,EDGE);}
  {const [x,r]=Q.turretN;lay(podium,D,0,D.T(-X0),DECK,EDGE);lay(tower,D,D.T(-X0),D.T(x-r),DECK,TOP);lay(tower,D,D.T(x+r),D.L,DECK,TOP);}
  lay(tower,K,0,K.T(Q.N15),DECK,TOP);lay(tower,K,K.T(Q.N15),K.L,DECK,Q.LOW);
  for(const w of [N,S,E,V,C,D,K])for(const h of w.holes)fill(h.y1<=EDGE?(h.y1<4.3?street:podium):tower,w,h.blind?{...h,c:1}:h);

  // ---- ★ round corners: one ribbon of glass a storey
  const n=far?5:10,ribbon=(w,k,blank)=>hole(w,.1,w.L-.1,head(k)-2.1,head(k)+.03,blank?{m:M.light,d:.12,blind:true}:{m:M.ribbon,c:3,r:[.25,.5,.75],d:.12});
  for(const [x,z,a,from,to,blank,foot] of [[-X0,Z0,-90,0,10,0,EDGE],[X0,Z0,0,0,10,0,EDGE],[X0,-Z0,90,1,8,1,Q.NE],[-X0,-Z0,180,0,8,1,EDGE],[-X0,-Zc,270,0,8,1,EDGE],[-X0,Zc,180,0,10,0,EDGE]]){
    const w=arc(x,z,R,a*Math.PI/180,(a+90)*Math.PI/180,n);for(let k=from;k<=to;k++)ribbon(w,k);if(blank)ribbon(w,to+1,true);
    lay(tower,w,0,w.L,foot,TOP);for(const h of w.holes)fill(tower,w,h);
    // the ledge of the sharp corner under it
    const sx=Math.sign(x+Math.sin((a+45)*Math.PI/180)*9-x),sz=Math.sign(Math.cos((a+45)*Math.PI/180)),pts=[[x+sx*R,z+sz*R],[x+sx*R,z],...Array.from({length:7},(_,i)=>{const b=(sx>0?90:-90)+(sz>0?-1:1)*sx*i*15;const q=b*Math.PI/180;return [x+R*Math.sin(q),z+R*Math.cos(q)];}).slice(1,-1),[x,z+sz*R]];
    flat(podium,M.pale,pts,foot);
  }
  // round stair turrets in the court: windows between floors on the south wing; on the north wing tall louvred lights
  {const [x,r]=Q.turretS,w=arc(x,Q.WING,r,Math.PI/2,Math.PI*1.5,far?6:12);for(let j=0;j<12;j++)hole(w,w.L*.14,w.L*.86,57.5-j*3.23-1.35,57.5-j*3.23,{m:M.dim,c:2,r:[],f:M.thin,d:.12});hole(w,w.L*.12,w.L*.88,58.25,58.75,{...louvre,c:1,d:.12});
    lay(tower,w,0,w.L,DECK,Q.HALL);for(const h of w.holes)fill(tower,w,h);flat(tower,M.pale,[[x-r,Q.WING],...Array.from({length:9},(_,i)=>{const a=Math.PI*(1.5-i/8);return [x+r*Math.sin(a),Q.WING+r*Math.cos(a)];}).slice(1,-1),[x+r,Q.WING]],Q.HALL-.02);
    block(roof,M.light,x-r-1.5,x+r,Q.ROOF,Q.HALL,Q.WING+.01,Q.WING+3.2,"u");}
  {const [x,r]=Q.turretN,w=arc(x,-Q.WING,r,-Math.PI/2,Math.PI/2,far?6:12);for(let k=0;k<=9;k++)hole(w,w.L*.12,w.L*.88,head(k)-2.35,head(k)+.03,{m:M.slat,c:2,r:[],d:.1});
    lay(tower,w,0,w.L,DECK,56);for(const h of w.holes)fill(tower,w,h);flat(tower,M.pale,[[x-r,-Q.WING],...Array.from({length:9},(_,i)=>{const a=Math.PI*(-.5+i/8);return [x+r*Math.sin(a),-Q.WING+r*Math.cos(a)];}).slice(1,-1),[x+r,-Q.WING]],55.98);}

  // ---- ★ glass behind the corner piers of the podium
  for(const [sx,sz,y0,y1,hx,hz,cols,rails] of corners){
    const g=.42,r=2.6,px=sx*(W-g),pz=sz*(L-g),cx=px-sx*r,cz=pz-sz*r,f=M.frame,m=M.dim;
    const run=sz>0?(sx<0?[wall([px,hz],[px,cz]),arc(cx,cz,r,-Math.PI/2,0,far?4:8),wall([cx,pz],[hx,pz])]:[wall([hx,pz],[cx,pz]),arc(cx,cz,r,0,Math.PI/2,far?4:8),wall([px,cz],[px,hz])]):[wall([hx,pz],[cx,pz]),arc(cx,cz,r,Math.PI,Math.PI*1.5,far?4:8),wall([px,cz],[px,hz])];
    for(const w of run){if(w.L<.05)continue;w.put(podium,m,0,w.L,y0,y1);const c=Math.max(1,Math.round(w.L/1.75));for(let i=0;i<=c;i++){const t=Math.min(w.L-.035,Math.max(.035,w.L*i/c));w.strip(podium,f,t-.035,t+.035,y0,y1,0,.06);}
      for(let i=0;i<=rails;i++){const y=y0+(y1-y0)*i/rails;w.strip(podium,f,0,w.L,Math.max(y0,y-.03),Math.min(y1,y+.03),0,.05);}}
    // Between pier and glass there is a true gap of half a metre. At the south-east corner one looks through it to the pale wall of The
    // Peninsula (31.jpg): it stays open, with dark reveals. At the others it is dark in every photograph (06.jpg, 09.jpg): a return closes it.
    if(!(sx>0&&sz>0)){const A=[sx*(W-.74),sz*(L-.74)],B=[cx+sx*(r-.02)*Math.SQRT1_2,cz+sz*(r-.02)*Math.SQRT1_2];for(const [u,v] of [[A,B],[B,A]])face(podium,M.inner,[[u[0],y0,u[1]],[v[0],y0,v[1]],[v[0],y1,v[1]],[u[0],y1,u[1]]]);}
    // sill and soffit of the corner, and the far sides of the pier
    const a=[sx*W,sz*L],b=[hx,pz-sz*.1],q=[[a[0],a[1]],[hx,a[1]],[hx,pz-sz*.05],[cx,pz-sz*.05],[px-sx*.05,cz],[px-sx*.05,hz],[a[0],hz]];
    flat(podium,M.dark,q,y0-.005);flat(podium,M.dark,q,y1+.005,false);
    const e=.75;block(podium,sx>0&&sz>0?M.inner:M.dark,Math.min(a[0]-sx*e,a[0]-sx*.01),Math.max(a[0]-sx*e,a[0]-sx*.01),y0,y1,Math.min(a[1]-sz*e,a[1]-sz*.01),Math.max(a[1]-sz*e,a[1]-sz*.01),sx>0&&sz>0?"tufe":"tu");
  }

  // ---- ★ white lines of the box pictures; they glow blue-white after dark (Christmas Eve 2022). A line stops where a window interrupts it.
  // White and 0.2 m wide towards the harbour (13.jpg); on the other two streets a thin grey metal line (14.jpg).
  function line(w,p,q){
    const quiet=w===N||w===E,glow=quiet?M.lineGrey:M.line,LINE=quiet?.11:Q.LINE,dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),nx=-dy/l*LINE/2,ny=dx/l*LINE/2;let cut=[[0,1]];
    for(const h of w.holes){let a=0,b=1;for(const [s,d,lo,hi] of [[p[0],dx,h.a-.02,h.b+.02],[p[1],dy,h.y0-.02,h.y1+.02]]){if(Math.abs(d)<1e-6){if(s<=lo||s>=hi)b=-1;continue;}const u=(lo-s)/d,v=(hi-s)/d;a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v));}
      if(b>a)cut=cut.flatMap(([u,v])=>b<=u||a>=v?[[u,v]]:[[u,a],[b,v]].filter(([x,y])=>y-x>.004));}
    for(const [u,v] of cut){const c=[[u,-1],[v,-1],[v,1],[u,1]].map(([t,s])=>[p[0]+dx*t+nx*s,p[1]+dy*t+ny*s]),cc=(c[1][0]-c[0][0])*(c[2][1]-c[0][1])-(c[1][1]-c[0][1])*(c[2][0]-c[0][0])<0?c.reverse():c,o=.07;
      face(signs,glow,cc.map(e=>w.at(e[0],e[1],o)));if(!far)for(let i=0;i<4;i++){const e=cc[i],f=cc[(i+1)%4];face(signs,glow,[w.at(e[0],e[1],0),w.at(f[0],f[1],0),w.at(f[0],f[1],o),w.at(e[0],e[1],o)]);}}
  }
  for(const [w,[a,b,y0,y1],[p,q,s,t],outer] of boxes){
    const ring=(a,b,y0,y1)=>{const e=Q.LINE/2;line(w,[a-e,y0],[b+e,y0]);line(w,[a-e,y1],[b+e,y1]);line(w,[a,y0+e],[a,y1-e]);line(w,[b,y0+e],[b,y1-e]);};
    ring(p,q,s,t);if(outer)ring(a,b,y0,y1);for(const [u,v] of [[[p,s],[a,y0]],[[q,s],[b,y0]],[[q,t],[b,y1]],[[p,t],[a,y1]]])line(w,u,v);
  }
  // joints in the brick, one a storey along the spine (14.jpg)
  M.seam=std("#4b4e4f",.6,0,{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  for(let y=46.1;y>10;y-=3.235)E.put(tower,M.seam,E.T(Q.S20),E.T(Q.N15),y,y+.045,.006);
  for(const [w,x,a,b] of [[E,Q.N15,0,Q.LOW],[E,Q.S24,EDGE,Q.STEP],[E,Q.S20,EDGE,Q.LOW],[N,-1.35,EDGE,TOP],[N,1.05,EDGE,TOP],[N,-16.3,0,EDGE],[N,4.35,0,EDGE],[N,-4.5,0,EDGE],[N,-11.75,0,EDGE],[V,-22.4,EDGE,TOP],[V,22.4,EDGE,TOP]])w.put(tower,M.seam,w.T(x)-.02,w.T(x)+.02,a,b,.006);

  // ---- ★ the screen in its tapering grey frame. The picture is our own: pressed flowers and dye.
  {const s=Q.screen,o=s.out,i=.3,P=(t,y)=>({n:d=>[t,y,-L-d],e:d=>[W+d,y,t]}),x1=W+o,z1=-L-o;
    const art=hk.canvas(1024,512,(c,w,h)=>{const r=hk.rng(77),g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#e9c6d6");g.addColorStop(.5,"#7b2f57");g.addColorStop(1,"#1f1d3a");c.fillStyle=g;c.fillRect(0,0,w,h);
      for(let k=0;k<46;k++){const x=r()*w,y=r()*h,q=30+r()*95,hue=[330,285,38,170,205][Math.floor(r()*5)];for(let p=0;p<7;p++){c.save();c.translate(x,y);c.rotate(p*.9+r()*.2);c.fillStyle=`hsla(${hue+r()*22},${60+r()*30}%,${45+r()*35}%,.42)`;c.beginPath();c.ellipse(q*.52,0,q*.5,q*.2,0,0,7);c.fill();c.strokeStyle="rgba(255,255,255,.35)";c.beginPath();c.moveTo(0,0);c.lineTo(q*.9,0);c.stroke();c.restore();}}
      for(let k=0;k<200;k++){c.fillStyle=`rgba(255,255,255,${r()*.6})`;c.beginPath();c.arc(r()*w,r()*h,r()*3,0,7);c.fill();}});
    M.art=new T.MeshBasicMaterial({map:art,color:"#d8d8d8"});
    // picture: across Middle Road, round the bend, down Hankow Road
    const f=.98,long=(W+i-f-s.px)+(L+i-f+s.pz),bend=f*Math.PI/2,all=long+bend;let u=0;const seg=[];
    seg.push([[s.px,-L-i],[W+i-f,-L-i]]);for(let k=0;k<5;k++){const a=k/5*Math.PI/2,b=(k+1)/5*Math.PI/2,q=t=>[W+i-f+f*Math.sin(t),-L-i+f-f*Math.cos(t)];seg.push([q(a),q(b)]);}seg.push([[W+i,-L-i+f],[W+i,s.pz]]);
    for(const [a,b] of seg){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),v=u+l;face(signs,M.art,[[b[0],s.py0,b[1]],[a[0],s.py0,a[1]],[a[0],s.py1,a[1]],[b[0],s.py1,b[1]]],[[1-v/all,0],[1-u/all,0],[1-u/all,1],[1-v/all,1]]);u=v;}
    // the four slopes from the rim to the picture, the ends, underside and top
    const word=hk.canvas(1024,512,(c,w,h)=>{const r=hk.rng(9);c.fillStyle="#a3a6a7";c.fillRect(0,0,w,h);c.fillStyle="rgba(40,43,48,.75)";for(let y=1;y<5;y++)c.fillRect(0,h*y/5,w,3);c.fillRect(w*.42,0,3,h);
      c.fillStyle="rgba(178,184,188,.42)";c.textAlign="center";for(const [x,y,q] of [[.3,.12,34],[.68,.18,44],[.2,.34,40],[.62,.44,62],[.34,.62,92],[.8,.66,38],[.24,.84,42],[.66,.88,52]]){c.font=`700 ${q}px Arial,sans-serif`;c.fillText("Y M C A",w*x,h*y+q*.35);}});
    M.word=std("#ffffff",.34,.35,{map:word});const uv=[[0,0],[1,0],[1,1],[0,1]];
    face(signs,M.word,[[s.px,s.py0,-L-i],[s.x,s.y0,z1],[s.x,s.y1,z1],[s.px,s.py1,-L-i]],uv);face(signs,M.word,[[x1,s.y0,s.z],[W+i,s.py0,s.pz],[W+i,s.py1,s.pz],[x1,s.y1,s.z]],uv);
    for(const [y,p,m] of [[s.y1,s.py1,M.shell],[s.y0,s.py0,M.lip]]){const top=y===s.y1,q=[[[x1,y,z1],[s.x,y,z1],[s.px,p,-L-i],[W+i,p,-L-i]],[[x1,y,s.z],[x1,y,z1],[W+i,p,-L-i],[W+i,p,s.pz]]];for(const e of q)face(signs,m,top?e.reverse():e);}
    const t=.16;for(const [y0,y1] of [[s.y0-t,s.y0],[s.y1,s.y1+t]]){block(signs,M.hood,s.x-t,x1,y0,y1,z1,-L+.02);block(signs,M.hood,W-.02,x1,y0,y1,-L,s.z+t);}
    // joints in the underside and the rim, one every 1.8 m
    if(!far){for(let x=s.x+1.8;x<x1-.3;x+=1.8)face(signs,M.bar,[[x,s.y0-t-.004,z1],[x+.02,s.y0-t-.004,z1],[x+.02,s.y0-t-.004,-L],[x,s.y0-t-.004,-L]]);for(let z=z1+1.8;z<s.z;z+=1.8)face(signs,M.bar,[[W,s.y0-t-.004,z],[x1,s.y0-t-.004,z],[x1,s.y0-t-.004,z+.02],[W,s.y0-t-.004,z+.02]]);}
    block(signs,M.hood,s.x-t,s.x,s.y0,s.y1,z1,-L+.02,"tu");block(signs,M.hood,W-.02,x1,s.y0,s.y1,s.z,s.z+t,"tu");
  }

  // ---- ★ letters and red triangles, solid. A letter fills a box one high.
  const poly=(...p)=>{const s=new T.Shape();p.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s;};
  const LETTER={Y:poly([.34,0],[.56,0],[.56,.42],[.9,1],[.66,1],[.45,.62],[.24,1],[0,1],[.34,.42]),M:poly([0,0],[.2,0],[.2,.68],[.42,0],[.58,0],[.8,.68],[.8,0],[1,0],[1,1],[.72,1],[.5,.32],[.28,1],[0,1]),
    A:(()=>{const s=poly([0,0],[.22,0],[.29,.2],[.65,.2],[.72,0],[.94,0],[.59,1],[.35,1]);s.holes.push(poly([.35,.37],[.47,.74],[.59,.37]));return s;})(),
    C:(()=>{const s=new T.Shape(),o=[],i=[];for(let k=0;k<=12;k++){const a=(42+k*23)*Math.PI/180;o.push([.46+.46*Math.cos(a),.5+.5*Math.sin(a)]);i.push([.46+.25*Math.cos(a),.5+.29*Math.sin(a)]);}[...o,...i.reverse()].forEach(([x,y],k)=>k?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s;})()};
  function solid(w,m,shape,t,y,size,depth,d=.12,sx=1){
    const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:4}),p=g.attributes.position,q=v=>w.at(t+p.getX(v)*size*sx,y+p.getY(v)*size,d+p.getZ(v));for(let i=0;i<p.count;i+=3)face(signs,m,[q(i),q(i+1),q(i+2)]);g.dispose();
  }
  const word=(w,t,y,size,step,m=M.letter,depth=.16,d=.12)=>[..."YMCA"].forEach((c,i)=>solid(w,m,LETTER[c],t+i*step,y,size,depth,d));
  // 港青 in brush strokes: a cut-out plate standing in front of the wall
  M.brush=std("#1e1d1f",.6,0,{map:hk.canvas(256,512,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";c.font='700 232px "Kaiti TC","STKaiti","Noto Serif TC",serif';c.fillText("港",w/2,h*.26);c.fillText("青",w/2,h*.75);}),transparent:true,alphaTest:.4,side:T.DoubleSide});
  M.brushPale=std("#d4d2cb",.6,0,{map:M.brush.map,transparent:true,alphaTest:.4,side:T.DoubleSide});
  const brush=(w,m,a,b,y0,y1,d=.3)=>face(signs,m,[w.at(a,y0,d),w.at(b,y0,d),w.at(b,y1,d),w.at(a,y1,d)],[[0,0],[1,0],[1,1],[0,1]]);
  function badge(w,t,y0,size,cal,m){              // size: height of the triangle; t: its left corner
    const k=size*1.12;solid(w,M.red,poly([0,1],[.5,0],[1,1]),t,y0,k,.14,.14,1);
    w.strip(signs,M.bar,t-.1*size,t+k+.1*size,y0+k*.52,y0+k*.77,.14,.36,true);word(w,t+k*.10,y0+k*.565,k*.17,k*.225,M.white,.03,.36);
    if(cal)brush(w,m,...cal);
  }
  word(N,N.T(-12.1),11.5,1.25,2);word(S,S.T(-3.9),10,1.15,1.95);word(E,E.T(-26.9),17.3,1.25,2.05);word(V,V.T(22.2),19.55,1.15,1.6);
  badge(N,N.T(19),16.3,2.45,[N.T(16.7),N.T(15.2),16.4,20.4],M.brush);badge(E,E.T(28.6),55.95,2.3,[E.T(26.4),E.T(25.1),56,60],M.brush);badge(V,V.T(-31.9),10.5,2.3,[V.T(-29.4),V.T(-28),10.6,14],M.brush);
  badge(S,S.T(3.5),10,.7,[S.T(4.45),S.T(5),10,11.1],M.brushPale);badge(V,V.T(28.4),19.65,.65);

  // ---- roofs. Set out on satellite pictures; heights of the plant are estimates
  const ringOf=(pts,d)=>pts.map((p,i)=>{const a=pts[(i+pts.length-1)%pts.length],b=pts[(i+1)%pts.length],u=[p[0]-a[0],p[1]-a[1]],v=[b[0]-p[0],b[1]-p[1]],lu=Math.hypot(...u),lv=Math.hypot(...v),n1=[-u[1]/lu,u[0]/lu],n2=[-v[1]/lv,v[0]/lv],k=1+n1[0]*n2[0]+n1[1]*n2[1];return [p[0]-(n1[0]+n2[0])/k*d,p[1]-(n1[1]+n2[1])/k*d];});
  const bend=(x,z,a)=>Array.from({length:n+1},(_,i)=>{const q=(a+90*i/n)*Math.PI/180;return [x+R*Math.sin(q),z+R*Math.cos(q)];});
  function lid(pts,top,floor,m=M.roof){
    const q=ringOf(pts,.3);flat(roof,m,q,floor);
    pts.forEach((p,i)=>{const j=(i+1)%pts.length;face(roof,M.pale,[[p[0],top,p[1]],[pts[j][0],top,pts[j][1]],[q[j][0],top,q[j][1]],[q[i][0],top,q[i][1]]]);face(roof,M.pale,[[q[j][0],floor,q[j][1]],[q[i][0],floor,q[i][1]],[q[i][0],top,q[i][1]],[q[j][0],top,q[j][1]]]);});
    return q;
  }
  const railing=(pts,y,closed)=>{const l=closed?[...pts,pts[0]]:pts;for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],s=Math.hypot(b[0]-a[0],b[1]-a[1]);for(const h of far?[1]:[.5,1])rod(roof,M.steel,[a[0],y+h,a[1]],[b[0],y+h,b[1]],.03,.03,3);const c=Math.max(1,Math.round(s/1.8));for(let k=0;k<c;k++){const e=k/c,x=a[0]+(b[0]-a[0])*e,z=a[1]+(b[1]-a[1])*e;rod(roof,M.steel,[x,y,z],[x,y+1.05,z],.03,.03,3);}}};
  const north=[[-W,-Zc],...bend(-X0,-Zc,270).slice(1),[Q.SPINE,-Q.WING],[Q.SPINE,Q.N15],[W,Q.N15],[W,-Z0],...bend(X0,-Z0,90).slice(1),[-X0,-L],...bend(-X0,-Z0,180).slice(1,-1),[-W,-Z0]].filter((p,i,a)=>{const q=a[(i+a.length-1)%a.length];return Math.hypot(p[0]-q[0],p[1]-q[1])>.01;});
  const south=[[-W,Z0],...bend(-X0,Z0,-90).slice(1),[X0,L],...bend(X0,Z0,0).slice(1),[W,Q.S24],[Q.X14,Q.S24],[Q.X14,Q.WING],[-X0,Q.WING],...bend(-X0,Zc,180).slice(1,-1),[-W,Zc]].filter((p,i,a)=>{const q=a[(i+a.length-1)%a.length];return Math.hypot(p[0]-q[0],p[1]-q[1])>.01;});
  railing(lid(north,TOP,Q.ROOF,M.pale),TOP-.35,true);railing(lid(south,TOP,Q.ROOF),TOP-.35,true);
  lid([[Q.SPINE,Q.WING],[Q.X14,Q.WING],[Q.X14,Q.S20],[W,Q.S20],[W,Q.N15],[Q.SPINE,Q.N15]],Q.LOW,Q.LOW-1.1);
  lid([[Q.X14,Q.S24],[W,Q.S24],[W,Q.S20],[Q.X14,Q.S20]],Q.STEP,Q.STEP-.4);face(tower,M.light,[[W,Q.LOW-1.1,Q.S20],[Q.X14,Q.LOW-1.1,Q.S20],[Q.X14,Q.STEP,Q.S20],[W,Q.STEP,Q.S20]]);
  const plain=(p,q,y0,y1)=>{const w=wall(p,q);w.put(tower,M.light,0,w.L,y0,y1);};
  plain([Q.SPINE,Q.N15],[W,Q.N15],Q.LOW-1.1,TOP);plain([Q.X14,Q.S24],[Q.X14,Q.WING],Q.LOW-1.1,TOP);plain([W,Q.S24],[Q.X14,Q.S24],Q.STEP-.4,TOP);
  // stair head at the south-east corner (its east wall is part of the street front) and the hall beside it
  block(roof,M.light,8,W,Q.ROOF,Q.STAIR,Q.S24,Q.S29,"ue");block(roof,M.light,1.5,Q.X14,Q.ROOF,Q.HALL,Q.WING+.01,Q.S24,"u");block(roof,M.plant,2.9,5,57.7,59.4,Q.WING-.3,Q.WING+.02);
  railing([[8.2,Q.S29-.2],[W-.2,Q.S29-.2],[W-.2,Q.S24+.2],[8.2,Q.S24+.2]],Q.STAIR,true);railing([[1.7,18.8],[13.8,18.8],[13.8,24.3],[1.7,24.3]],Q.HALL,true);
  // four tent-shaped skylights over the south wing, pale towards the harbour; a slab along them and a hedge along the edge
  for(const [x0,x1,z1,z0,x,z,h] of [[-14,-3,31.6,22.6,-6.2,25.2,3.6],[-1.9,1.2,31.7,28.6,-1,30,1.6],[4.4,11.6,31.8,28.4,8,30,2.6],[12.1,15,31.8,28.8,14,30.4,3.2]]){const y=Q.ROOF,t=[x,y+h,z],q=[[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]];q.forEach((p,i)=>face(roof,i?M.plant:M.pale,[p,q[(i+1)%4],t]));}
  block(roof,M.roof,1.6,19.2,Q.ROOF,Q.ROOF+.35,29.4,31.4,"u");
  if(far){block(roof,M.green,-X0,X0,Q.ROOF,Q.ROOF+.9,L-1.6,L-.6,"u");block(roof,M.green,-W+.6,-W+1.6,Q.ROOF,Q.ROOF+.9,Zc,Z0,"u");}
  // north wing: four fans in a frame, four louvred boxes behind them, a sunk row of plant, one more unit to the south
  const fan=(x,z,y,r)=>{const k=far?8:18,p=i=>[x+r*Math.cos(i/k*Math.PI*2),z+r*Math.sin(i/k*Math.PI*2)];for(let i=0;i<k;i++){const a=p(i),b=p(i+1);face(roof,M.plant,[[b[0],y,b[1]],[a[0],y,a[1]],[a[0],y+.7,a[1]],[b[0],y+.7,b[1]]]);face(roof,M.black,[[x,y+.55,z],[b[0],y+.55,b[1]],[a[0],y+.55,a[1]]]);}};
  block(roof,M.plant,1.2,18,Q.ROOF,Q.ROOF+1.6,-28,-23.2,"u");for(const x of [3.4,7.3,11.3,15.4]){fan(x,-25.6,Q.ROOF+1.6,1.55);block(roof,M.plant,x-1.7,x+1.7,Q.ROOF,Q.ROOF+2.1,-32,-29.6,"u");block(roof,M.slat,x-1.72,x+1.72,Q.ROOF+.4,Q.ROOF+1.7,-31.6,-30,"tu");}
  block(roof,M.slat,-15,.2,Q.ROOF,Q.ROOF+.8,-32,-26.4,"u");for(let x=-14.4;x<0;x+=1.6)block(roof,M.plant,x,x+1.1,Q.ROOF+.8,Q.ROOF+1.1,-31.6,-30,"u");
  block(roof,M.plant,9.8,16.2,Q.ROOF,Q.ROOF+1.3,-21.8,-17.4,"u");for(const x of [11.4,14.6])fan(x,-19.6,Q.ROOF+1.3,1.2);
  // spine: plant room, ducts
  const Y=Q.LOW-1.1;block(roof,M.plant,6.4,12.6,Y,50.7,8,17.5,"u");block(roof,M.plant,7,17,Y,Y+1.7,-13.6,-7.5,"u");for(const [x,z] of [[9,-12],[9,-9],[14.8,-12],[14.8,-9]])fan(x,z,Y+1.7,1);
  for(const x of [6,6.7,7.4])rod(roof,M.shell,[x,Y+1,-7],[x,Y+1,8],.22,.22,far?4:8);block(roof,M.pale,9,17.6,Y,Y+.5,-5.5,6.5,"u");

  // ---- the podium garden with its big canopy
  const A={x0:-.8,x1:Q.SPINE-.05,z0:-16.5,z1:14.4};
  // near, the deck is open under the glass roof: the long hall lies below it (close/)
  for(const [x0,x1,z0,z1] of far?[[-W+.25,Q.SPINE,-Q.WING,Q.WING]]:[[-W+.25,A.x0,-Q.WING,Q.WING],[A.x0,Q.SPINE,-Q.WING,A.z0],[A.x0,Q.SPINE,A.z1,Q.WING]])flat(deck,M.deck,[[x0,z0],[x0,z1],[x1,z1],[x1,z0]],DECK);
  block(podium,M.dark,-W,-W+.25,DECK,DECK+.2,-Q.WING,Q.WING,"uw");
  // glass roof of the atrium, a low ridge (its place from satellite pictures, its shape from below: d2210)
  {const m=(A.x0+A.x1)/2,y=DECK+.25,h=.9;M.lantern=std("#8fa3a6",.1,.1);clad.glass(M.lantern,{sky,town,pane:[2.6,2.4],mirror:.6});
    for(const [a,b,c,d] of [[A.x0,y,m,y+h],[m,y+h,A.x1,y]])face(deck,M.lantern,[[a,b,A.z1],[c,d,A.z1],[c,d,A.z0],[a,b,A.z0]]);
    for(const z of [A.z0,A.z1])face(deck,M.lantern,z>0?[[A.x0,y,z],[A.x1,y,z],[m,y+h,z]]:[[A.x1,y,z],[A.x0,y,z],[m,y+h,z]]);block(deck,M.grey,A.x0-.1,A.x1,DECK,y,A.z0-.1,A.z1+.1,"tu");
    for(let z=A.z0;z<=A.z1;z+=far?4.4:2.2){rod(deck,M.beam,[A.x0,y,z],[m,y+h,z],.09);rod(deck,M.beam,[m,y+h,z],[A.x1,y,z],.09);}}
  {const c=Q.canopy,cx=(c.x[0]+c.x[1])/2,cz=(c.z[0]+c.z[1])/2,hx=(c.x[1]-c.x[0])/2,hz=(c.z[1]-c.z[0])/2,U=far?16:40,K2=far?4:9;
    const edge=u=>{const s=u*4,i=Math.floor(s)%4,f=s-Math.floor(s),k=[[-1,-1],[1,-1],[1,1],[-1,1]],a=k[i],b=k[(i+1)%4],sag=1-.18*4*f*(1-f),x=a[0]+(b[0]-a[0])*f,z=a[1]+(b[1]-a[1])*f;return [cx+hx*x*(i%2?sag:1),c.tip-1.15*4*f*(1-f),cz+hz*z*(i%2?1:sag)];};
    const at=(u,v)=>{const e=edge(u),r=.6/Math.hypot(e[0]-cx,e[2]-cz),k=r+(1-r)*v;return [cx+(e[0]-cx)*k,e[1]+(c.peak-e[1])*(1-v)**2.6,cz+(e[2]-cz)*k];};
    for(let i=0;i<U;i++)for(let j=0;j<K2;j++){const q=[at(i/U,j/K2),at((i+1)/U,j/K2),at((i+1)/U,(j+1)/K2),at(i/U,(j+1)/K2)];face(deck,M.membrane,q.reverse());}
    const top=Array.from({length:12},(_,i)=>[cx+.62*Math.cos(i/12*6.2832),cz+.62*Math.sin(i/12*6.2832)]);flat(deck,M.white,top,c.peak);if(!far){rod(deck,M.white,[cx,c.peak-1.1,cz],[cx,c.peak,cz],.5,.6,12);
      // ribs under the cloth from the crown to the edge, and the bowed lower chord with its struts (2016, 2021)
      for(let i=0;i<16;i++)for(let j=0;j<4;j++)rod(deck,M.white,at(i/16,j/4).map((q,n)=>n===1?q-.05:q),at(i/16,(j+1)/4).map((q,n)=>n===1?q-.05:q),.03,.03,4);}
    // four white posts, struts to the tips, a ring of beams
    const post=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[cx+a*5.6,cz+b*4.3,a,b]);post.forEach(([x,z,a,b],i)=>{const q=post[(i+1)%4];rod(deck,M.white,[x,DECK,z],[x,20.6,z],.17,.17,far?5:10);rod(deck,M.white,[x,18.3,z],[cx+a*hx,c.tip-.05,cz+b*hz],.11,.09,far?4:8);rod(deck,M.white,[x,20.4,z],[cx+a*hx,c.tip-.05,cz+b*hz],.08,.08,far?4:6);
      for(const y of [18.3,20.2])rod(deck,M.white,[x,y,z],[q[0],y,q[1]],.09,.09,far?4:6);rod(deck,M.white,[x,18.3,z],[(x+q[0])/2,20.2,(z+q[1])/2],.06);rod(deck,M.white,[q[0],18.3,q[1]],[(x+q[0])/2,20.2,(z+q[1])/2],.06);rod(deck,M.white,[x,20.2,z],[cx,c.peak-.4,cz],.07);});}
  if(far){block(deck,M.green,-W+.5,-W+1.3,DECK,DECK+1,-Q.WING,Q.WING,"u");block(deck,M.green,-12,-5,DECK,DECK+.8,1.5,12,"u");}

  // ---- brown metal on Salisbury Road; the white canopy of the hotel door on Hankow Road
  S.strip(street,M.band,S.T(B.s[0]),S.T(B.s[1]),...B.sY,0,.22,true);
  V.strip(street,M.band,V.T(B.w[0]),V.T(B.w[1]),...B.wY,0,B.wOut,true);V.strip(street,M.black,V.T(12),V.T(12.7),0,2.35,-.13,-.095);V.strip(street,M.slat,V.T(14.7),V.T(14.74),0,2.35,-.13,-.095);
  E.strip(street,M.white,E.T(22.5),E.T(16),3.25,4.45,0,1.2,true);

  // Pavements and the edge of the roads, for the single view only: on the map the street area draws them. Reddish blocks with a yellow
  // kerb on Hankow Road (2023) and Middle Road (06.jpg); on the other two sides plain slabs; widths are estimates.
  if(!detail){
    const X=[-W-14,W+13],Z=[-L-12,L+17],w0=1600,h0=Math.round(w0*(Z[1]-Z[0])/(X[1]-X[0])),k=w0/(X[1]-X[0]),r=hk.rng(1992),map=hk.canvas(w0,h0,c=>{
      const box=(col,x0,x1,z0,z1)=>{c.fillStyle=col;c.fillRect((x0-X[0])*k,(z0-Z[0])*k,(x1-x0)*k,(z1-z0)*k);},paves=(x0,x1,z0,z1,a,b,tones)=>{for(let z=z0,j=0;z<z1;z+=b,j++)for(let x=x0-(j%2)*a/2;x<x1;x+=a){const p=Math.max(x,x0),q=Math.min(x+a,x1);if(q>p)box(tones[Math.floor(r()*tones.length)],p,q-.025,z,Math.min(z+b,z1)-.025);}};
      box("#56585a",X[0],X[1],Z[0],Z[1]);for(let i=0;i<4000;i++){c.fillStyle=r()>.5?"#ffffff08":"#00000012";c.fillRect(r()*w0,r()*h0,2+r()*24,1+r()*4);}
      const e=W+3.2,n=-L-3,s=L+6,w=-W-4.2;box("#6c625c",w,e,n,s);
      paves(W,e-.2,n,s,.3,.15,["#8d8078","#7f746d","#958a82","#86776e"]);paves(w,W,n+.2,-L,.3,.15,["#9a7265","#8f695d","#a47c6d","#94705f"]);paves(w,W,L,s-.2,.6,.3,["#8d8c88","#83827e","#97958f"]);paves(w+.2,-W,-L,L,.6,.3,["#8d8c88","#83827e","#97958f"]);
      box("#c9a637",e-.2,e,n,s);box("#b5b3ac",w,e,n,n+.2);box("#b5b3ac",w,e,s-.2,s);box("#b5b3ac",w,w+.2,n,s);
      c.globalCompositeOperation="destination-in";c.filter="blur(40px)";c.fillStyle="#000";c.fillRect(76,76,w0-152,h0-152);c.filter="none";c.globalCompositeOperation="source-over";});
    map.wrapS=T.ClampToEdgeWrapping;map.anisotropy=8;M.yard=std("#ffffff",.93,0,{map,transparent:true});
    face(ground,M.yard,[[X[0],0,Z[1]],[X[1],0,Z[1]],[X[1],0,Z[0]],[X[0],0,Z[0]]],[[0,0],[1,0],[1,1],[0,1]]);
  }

  if(!far&&window.YmcaSalisburyClose)window.YmcaSalisburyClose({T,hk,clad,rooms,M,Q,std,face,block,rod,flat,wall,solid,LETTER,poly,word,badge,doors,walls:{N,S,E,V,C,D,K},groups:{tower,podium,street,signs,deck,roof,ground},root,railing});

  // ---- build the gathered polygons
  for(const {parent,material,p,uv} of sheets.values()){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=m.receiveShadow=true;m.name=parent.name+"_"+(Object.keys(M).find(k=>M[k]===material)??"part");parent.add(m);
  }
  root.userData.detailViews={
    south:{target:[0,27,L],theta:-.35,phi:1.6,distance:62,fieldOfView:56},
    corner:{target:[13,24,-26],theta:2.42,phi:1.66,distance:46,fieldOfView:66},
    screen:{target:[18,12.2,-33],theta:2.36,phi:1.72,distance:19,fieldOfView:50},
    boxes:{target:[-6,38,L],theta:-.25,phi:1.66,distance:30,fieldOfView:52},
    court:{target:[-4,27,0],theta:-1.57,phi:1.2,distance:58,fieldOfView:54},
    garden:{target:[-9,18.2,-3],theta:-.5,phi:1.32,distance:20,fieldOfView:60},
    west:{target:[-W,3.4,14],theta:-1.9,phi:1.58,distance:20,fieldOfView:64},
    drive:{target:[7.6,2.2,-32],theta:2.95,phi:1.56,distance:10,fieldOfView:58},
    hankow:{target:[W-1,2.2,-29.6],theta:1.35,phi:1.56,distance:10,fieldOfView:58},
    hall:{target:[1.7,5.2,-12],theta:0,phi:1.70,distance:26,fieldOfView:66},
    hotel:{target:[W-1,2.7,18.8],theta:1.25,phi:1.55,distance:9.5,fieldOfView:58},
    roof:{target:[0,55,0],theta:-.6,phi:.8,distance:78,fieldOfView:48},
    night:{target:[-1,27,L-6],theta:-.6,phi:1.62,distance:62,fieldOfView:56,exposure:1.15,lightScale:[.26,.20,.24]},
  };
  if(!detail)root.userData.setPreviewView=id=>{const on=id==="night";hk.strength.value=on?.16:1;if(rooms)rooms.night.value=on?.35:0;M.line.emissiveIntensity=M.lineGrey.emissiveIntensity=on?1.6:0;for(const [m,c] of [[M.letter,"#fff3df"],[M.red,"#ff2a2a"]]){m.emissive.set(c);m.emissiveIntensity=on?(m===M.red?.9:1.1):0;}};
  rooms?.finish(root);hk.finish();
  if(!far&&window.YmcaSalisburyAge)window.YmcaSalisburyAge(root,hk,M);
  return root;
};
