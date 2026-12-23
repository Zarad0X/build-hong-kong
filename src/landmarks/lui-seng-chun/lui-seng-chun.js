// 雷生春 · Lui Seng Chun, 119 Lai Chi Kok Road, Mong Kok (1931; HKBU clinic since 2012; declared monument 2022).
// Local metres. The plan is written in street axes: u runs along Lai Chi Kok Road from the south-east party wall
// (u = 0) towards the junction, v points across the road (v = 0 on the centre line of that row of granite piers).
// The corner bay stands square to Lai Chi Kok Road and Tong Mi Road falls away at 39 degrees, so the front is not
// symmetrical. Plan: AMO boundary plan KM10792, checked with four photographs whose cameras were solved together.
window.buildLuiSengChun=detail=>{
  const kit=window.makeLandmarkParts("lui-seng-chun",detail);
  const {T,far,hk,pi,mat,metal,emit,box,tube,slab,edge,body,base,roof,ground,done}=kit;

  // ---- 1. Plan --------------------------------------------------------------------------------------------
  const C=Math.cos(pi/9),S=Math.sin(pi/9),O=[-8.35,-4.64];
  const xz=(u,v)=>[O[0]+S*u-C*v,O[1]+C*u+S*v];
  const turn=(nu,nv)=>Math.atan2(S*nu-C*nv,C*nu+S*nv);       // rotation.y that points +Z along (nu,nv)
  const TM=[-.777,-.6295],TN=[.6295,-.777];                    // along Tong Mi Road, and out of its front
  const DEPTH=2.95;                                            // arcade: pier line to shopfront
  // Heights measured with the solved cameras.
  const Y={pave:.12,cap:4.42,ceil:4.60,f1:5.11,b2:8.30,f2:8.93,b3:12.03,f3:13.15,b4:15.72,r:16.78,para:17.50};
  const T0=[15.72,-8.2],T2=[11.25,-11.82],IN=[[0,-DEPTH],[13.85,-DEPTH],[13.85,-5.95],[T2[0]-TN[0]*DEPTH,T2[1]-TN[1]*DEPTH]];

  // Outline along the pier centres: Lai Chi Kok Road, quarter ellipse, corner bay, quarter turn, Tong Mi Road, return.
  const line=[[0,0]],N=far?4:14;
  for(let i=0;i<=N;i++){const a=i/N*pi/2;line.push([13.85+3.2*Math.sin(a),-2.72+2.72*Math.cos(a)]);}
  for(let i=0;i<=N;i++){const t=i/N,k=1-t;line.push([k*k*17.05+2*k*t*17.05+t*t*T0[0],k*k*-5.97+2*k*t*-7.15+t*t*T0[1]]);}
  line.push(T2,IN[3]);
  // Every vertex keeps the normals of both neighbours (equal on curves, apart at corners) and a mitred offset.
  function outline(points){
    const seg=points.slice(1).map((b,i)=>{const a=points[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return{l,n:[-(b[1]-a[1])/l,(b[0]-a[0])/l]};});
    let s=0;
    return points.map((p,i)=>{
      const a=(seg[i-1]??seg[i]).n,b=(seg[i]??seg[i-1]).n,dot=a[0]*b[0]+a[1]*b[1];
      if(i)s+=seg[i-1].l;
      const m=[(a[0]+b[0])/(1+dot),(a[1]+b[1])/(1+dot)],k=Math.hypot(...m),soft=dot>.8,e=[m[0]/k,m[1]/k];
      return{p,s,m,a:soft?e:a,b:soft?e:b};
    });
  }
  const path=outline(line),TOTAL=path.at(-1).s;
  function at(s,o=0){
    let i=1;while(i<path.length-1&&path[i].s<s)i++;
    const A=path[i-1],B=path[i],t=(s-A.s)/(B.s-A.s),f=k=>A.p[k]+A.m[k]*o+(B.p[k]+B.m[k]*o-A.p[k]-A.m[k]*o)*t;
    const n=[A.b[0]+(B.a[0]-A.b[0])*t,A.b[1]+(B.a[1]-A.b[1])*t],l=Math.hypot(...n);
    return{u:f(0),v:f(1),n:[n[0]/l,n[1]/l]};
  }
  function cut(s0,s1){
    const end=s=>{const q=at(s);return{p:[q.u,q.v],s,m:q.n,a:q.n,b:q.n};};
    return[end(s0),...path.filter(q=>q.s>s0+.01&&q.s<s1-.01),end(s1)];
  }
  const near=(p,after=0)=>{let best=[1e9,0];for(let s=after;s<=TOTAL;s+=.005){const q=at(s),d=Math.hypot(q.u-p[0],q.v-p[1]);if(d<best[0])best=[d,s];}return best[1];};
  const st={L3:.32,L2:4.75,L1:9.3,L0:13.85};
  Object.assign(st,{PL:near([17.05,-2.72]),PR:near([17.05,-5.97]),T0:near(T0,18),T2:near(T2,22)});st.T1=st.T0+2.95;
  const piers=[["L3",0,1],["L2",0,1],["L1",0,1],["L0",0,1],["PL",1,0],["PR",1,0],["T0",...TN],["T1",...TN],["T2",...TN]]
    .map(([id,...n])=>{const q=at(st[id]);const p=id==="T2"?T2:[q.u,q.v];return{id,n,r:turn(...n),xz:xz(...p),s:st[id]};});
  // Bays between piers, by distance along the outline.
  const bays=[["L3","L2"],["L2","L1"],["L1","L0"],["L0","PL"],["PL","PR"],["PR","T0"],["T0","T1"],["T1","T2"]].map(([a,b])=>({id:a+b,s0:st[a],s1:st[b]}));
  bays.push({id:"return",s0:st.T2,s1:TOTAL-.02});

  // ---- 2. Geometry collected per group and material --------------------------------------------------------
  const store=new Map();
  function sink(g,m){
    if(!store.has(g))store.set(g,new Map());const by=store.get(g);
    if(!by.has(m))by.set(m,{p:[],n:[],t:[]});return by.get(m);
  }
  function tri(g,m,pts,normals,uvs){const k=sink(g,m);for(let i=0;i<3;i++){k.p.push(...pts[i]);k.n.push(...normals[i]);k.t.push(...uvs[i]);}}
  const zero=[[0,0],[1,0],[1,1],[0,1]];
  function quad(g,m,a,b,c,d,uv=zero,n){
    if(!n){const e=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],f=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],q=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]],l=Math.hypot(...q)||1;const w=q.map(k=>k/l);n=[w,w,w,w];}
    tri(g,m,[a,b,c],[n[0],n[1],n[2]],[uv[0],uv[1],uv[2]]);tri(g,m,[a,c,d],[n[0],n[2],n[3]],[uv[0],uv[2],uv[3]]);
  }
  // Carries a section [[out,y],...] along part of the outline. The outer face is drawn upwards. uv in metres.
  function sweep(g,m,profile,pts=path,ends=true){
    const w=(q,o,y)=>{const[x,z]=xz(q.p[0]+q.m[0]*o,q.p[1]+q.m[1]*o);return[x,y,z];};
    const wn=(n,no,ny)=>[(S*n[0]-C*n[1])*no,ny,(C*n[0]+S*n[1])*no];
    let run=0;
    for(let j=1;j<profile.length;j++){
      const[a,b]=[profile[j-1],profile[j]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1e-5)continue;
      const no=(b[1]-a[1])/l,ny=-(b[0]-a[0])/l;
      for(let i=1;i<pts.length;i++){
        const p=pts[i-1],q=pts[i],n0=wn(p.b,no,ny),n1=wn(q.a,no,ny);
        quad(g,m,w(p,...a),w(q,...a),w(q,...b),w(p,...b),[[p.s,run],[q.s,run],[q.s,run+l],[p.s,run+l]],[n0,n1,n1,n0]);
      }
      run+=l;
    }
    if(!ends)return;
    const shape=profile.map(([o,y])=>new T.Vector2(o,y)),faces=T.ShapeUtils.triangulateShape(shape,[]);
    for(const[q,k]of[[pts[0],-1],[pts.at(-1),1]]){
      const n=k<0?q.b:q.a,d=[n[1]*k,-n[0]*k],w3=[S*d[0]-C*d[1],0,C*d[0]+S*d[1]];
      for(const f of faces){
        const order=k<0?[f[2],f[1],f[0]]:f,pts3=order.map(i=>w(q,...profile[i])),uv=order.map(i=>profile[i]);
        const e=pts3[1].map((v,i)=>v-pts3[0][i]),h=pts3[2].map((v,i)=>v-pts3[0][i]);
        const out=(e[1]*h[2]-e[2]*h[1])*w3[0]+(e[0]*h[1]-e[1]*h[0])*w3[2]>0;
        tri(g,m,out?pts3:[pts3[0],pts3[2],pts3[1]],[w3,w3,w3],out?uv:[uv[0],uv[2],uv[1]]);
      }
    }
  }
  // A level surface over a plan polygon; uv = plan coordinates.
  function flat(g,m,poly,y,up=true){
    const pts=poly.map(p=>new T.Vector2(...p));
    for(const f of T.ShapeUtils.triangulateShape(pts,[])){
      const area=(poly[f[1]][0]-poly[f[0]][0])*(poly[f[2]][1]-poly[f[0]][1])-(poly[f[1]][1]-poly[f[0]][1])*(poly[f[2]][0]-poly[f[0]][0]);
      const o=(area>0)===up?[f[0],f[2],f[1]]:f,n=[0,up?1:-1,0];
      // (u,v) is mirrored against (x,z), hence the swap above.
      tri(g,m,(o.map(i=>{const[x,z]=xz(...poly[i]);return[x,y,z];})),[n,n,n],o.map(i=>poly[i]));
    }
  }
  // An upright plane from a to b (plan points): s along it, t outwards.
  function wall(a,b){
    const e=edge(xz(...a),xz(...b)),w=e.w;
    return{w,r:e.r,a,b,pt:(s,y,t=0)=>e.pt(s-w/2,y,t),
      box:(g,m,s0,s1,y0,y1,t0,t1)=>e.panel(g,m,(s0+s1)/2-w/2,(y0+y1)/2,(t0+t1)/2,s1-s0,y1-y0,t1-t0),
      quad:(g,m,s0,s1,y0,y1,t=0,uv)=>quad(g,m,e.pt(s0-w/2,y0,t),e.pt(s1-w/2,y0,t),e.pt(s1-w/2,y1,t),e.pt(s0-w/2,y1,t),uv==="m"?[[s0,y0],[s1,y0],[s1,y1],[s0,y1]]:uv)};
  }
  const rim=(o,s0=0,s1=TOTAL)=>cut(s0,s1).map(q=>[q.p[0]+q.m[0]*o,q.p[1]+q.m[1]*o]);
  const walls={lck:wall(IN[0],IN[1]),prow:wall(IN[1],IN[2]),tm:wall(IN[2],IN[3])};

  // ---- 3. Colours ------------------------------------------------------------------------------------------
  const m={
    cream:mat(0xd2c9b2,.86,0),trim:mat(0xdbd3bf,.84,0),rail:mat(0x7d6f5e,.92,0),
    granite:mat(0xb3ada3,.88,0),plinth:mat(0x9b948a,.92,0),
    green:mat(0x5d7466,.5,0),rose:mat(0x95736c,.5,0),timber:mat(0x57443e,.55,0),
    iron:mat(0x26282a,.6,.2),bronze:mat(0x3b312b,.45,.3),steel:mat(0x585757,.55,.3),grey:mat(0x9d9fa1,.6,.2),
    fin:mat(0xa3a1a2,.82,0),blue:mat(0x2f58a0,.55,.05),white:mat(0xdedcd3,.8,0),
    room:mat(0xcfc6b2,.9,0),dark:mat(0x17181a,.95,0),
    tile:mat(0x98685a,.88,0),deck:mat(0x6e4439,.8,0),
    brick:mat(0x7c5b50,.93,0),kerb:mat(0xa09c94,.9,0),road:mat(0x56575a,.95,0),court:mat(0x86847f,.92,0),
    glass:far?mat(0x54453c,.6,0):new T.MeshStandardMaterial({color:0x20282c,roughness:.08,metalness:0,transparent:true,depthWrite:false,side:T.DoubleSide}),
    pane:far?null:new T.MeshStandardMaterial({color:0x20282c,roughness:.08,metalness:0,transparent:true,depthWrite:false,side:T.DoubleSide}),
  };
  // The far tier has no surface shaders, so the blue sky light would cool it; these tones match the close model
  // on the map. Its windows are a plain material on purpose: a kit.glass finish here must also exist in the close
  // model, because the map lends it to the far mesh at middle distance.
  if(far)for(const[name,hex]of Object.entries({cream:0xd3c4a0,trim:0xdccfae,granite:0xb3a58d,tile:0x8f5b4c,brick:0x574742,road:0x5f5b55}))m[name].color.setHex(hex);
  const L={kit,C,S,O,xz,turn,TM,TN,DEPTH,Y,IN,T0,T2,path,TOTAL,at,cut,rim,st,piers,bays,walls,wall,sink,tri,quad,sweep,flat,m,atlas:detail==="mapExterior"};
  // Finishes first: every material must carry its shader before anything is merged.
  const close=far?null:window.luiSengChunMaterials(L);

  // ---- 4. Ledges, beams and parapet --------------------------------------------------------------------------
  const RUN=.6,straight=[[0,st.L0+RUN],[st.PL-RUN,st.PR+RUN],[st.T0-RUN,TOTAL]];
  // The straight lengths of each ledge run on past the curve and stand a little proud of it.
  function ledge(beam,lip,o0,o1,breaks){
    const spans=breaks??[[0,TOTAL]];
    for(const[a,b]of spans)sweep(body,m.trim,[...beam,...lip,[-.30,lip.at(-1)[1]],[-.30,beam[0][1]]],cut(a,b));
    if(far)return;
    for(let[a,b]of straight){
      if(breaks&&a>st.L0&&b<st.T0)continue;
      const q=[];
      if(a>0&&b<TOTAL||a===0)q.push(...tangent(a,b));else q.push(...tangent(a,st.T2),...path.filter(k=>k.s>=st.T2-.01).slice(0));
      const out=lip.map(([o,y],i)=>[o+(i?.05:.0),y+(i===lip.length-1?.012:0)]);
      sweep(body,m.trim,[...out,[o0,out.at(-1)[1]],[o0,lip[0][1]]],q);
    }
  }
  // A straight run whose ends are carried on along the tangent.
  function tangent(a,b){
    const i=a===0?0:a<st.PR&&a>st.L0?1:2,[p,q,n]=[[[0,0],[st.L0+RUN,0],[0,1]],[[17.05,-2.72+RUN],[17.05,-5.97-RUN],[1,0]],[[T0[0]-TM[0]*RUN,T0[1]-TM[1]*RUN],T2,TN]][i];
    return[{p,s:a,m:n,a:n,b:n},{p:q,s:b,m:n,a:n,b:n}].slice(0,i===2?1:2);
  }
  const y=Y;
  ledge([[-.30,y.cap],[.29,y.cap],[.29,y.cap+.16],[.31,y.cap+.17],[.31,y.cap+.34]],[[.36,4.80],[.42,4.88],[.60,4.93],[.62,4.95],[.62,5.07],[.59,y.f1]],.2,.62,[[0,st.PL+.12],[st.PR-.12,TOTAL]]);
  sweep(body,m.cream,[[-.30,y.b2],[.10,y.b2],[.10,y.b2+.12],[.13,y.b2+.13],[.13,y.b2+.46],[.17,y.b2+.48],[.17,y.f2],[-.30,y.f2],[-.30,y.b2]]);
  ledge([[-.30,y.b3],[.29,y.b3],[.29,y.b3+.20],[.31,y.b3+.21],[.31,y.b3+.52],[.35,y.b3+.54],[.35,y.b3+.62]],[[.40,12.72],[.50,12.84],[.64,12.93],[.68,12.96],[.68,13.10],[.64,y.f3]],.25,.68);
  ledge([[-.30,y.b4],[.29,y.b4],[.29,y.b4+.11],[.31,y.b4+.12],[.31,y.b4+.44],[.35,y.b4+.46],[.35,y.b4+.50]],[[.38,16.25],[.42,16.40],[.50,16.53],[.57,16.58],[.60,16.60],[.60,16.73],[.56,y.r]],.25,.60);
  // Low kerb under the third-floor glass; roof parapet with its coping.
  sweep(body,m.cream,[[.02,y.f3],[.02,y.f3+.17],[-.36,y.f3+.17],[-.36,y.f3]]);
  sweep(roof,m.cream,[[.03,y.r],[.03,y.para-.16],[.07,y.para-.15],[.07,y.para-.02],[.05,y.para],[-.32,y.para+.02],[-.32,y.para-.08],[-.26,y.para-.09],[-.26,y.r-.25]]);

  // ---- 5. Piers ------------------------------------------------------------------------------------------------
  const post=(g,mt,p,y0,y1,w,d=w,o=0)=>box(g,mt,p.xz[0]+Math.sin(p.r)*o,(y0+y1)/2,p.xz[1]+Math.cos(p.r)*o,w,y1-y0,d,p.r);
  for(const p of piers){
    if(p.id!=="T1"){
      post(base,m.plinth,p,0,.86,.735);post(base,m.granite,p,.84,far?4.0:y.cap-.58,.68);
      if(far){post(base,m.granite,p,4.0,4.22,.72);post(base,m.granite,p,4.22,y.cap,.82);}
      post(body,m.trim,p,y.cap,4.92,.64);
    }
    post(body,m.cream,p,5.08,6.02,.68);post(body,m.cream,p,6.0,11.62,.60);
    post(body,m.trim,p,far?11.78:12.02,y.b3+.03,.76);
    post(body,m.cream,p,y.f3-.02,15.42,.56);post(body,m.trim,p,15.56,y.b4+.02,.70);post(body,m.trim,p,15.40,15.58,.62);
  }

  // ---- 6. Balustrades and glazing ---------------------------------------------------------------------------
  // Balusters stand at an even pitch between solid end blocks; the curved Lai Chi Kok bay has one more block.
  const balusters=[];
  for(const b of bays)for(const[floor,y0]of[[1,y.f1],[2,y.f2]]){
    if(floor===1&&b.id==="PLPR")continue;
    const a=b.s0+.34,z=b.s1-(b.id==="return"?.02:.34),block=b.id.startsWith("L")?.34:.18,blocks=[[a,a+block],[z-block,z]];
    if(b.id==="L0PL")blocks.push([a+(z-a)*.42,a+(z-a)*.42+.38]);
    sweep(body,m.trim,[[.13,y0-.02],[.13,y0+.12],[-.13,y0+.12],[-.13,y0-.02]],cut(a-.06,z+.06),false);
    sweep(body,m.rail,[[-.15,y0+.70],[.15,y0+.70],[.18,y0+.73],[.18,y0+.80],[.13,y0+.84],[-.13,y0+.84],[-.17,y0+.80],[-.15,y0+.70]],cut(a-.06,z+.06),false);
    if(far){sweep(body,m.cream,[[.05,y0+.1],[.05,y0+.72]],cut(a-.06,z+.06),false);continue;}
    for(const[p,q]of blocks)sweep(body,m.cream,[[.12,y0+.10],[.12,y0+.71],[-.12,y0+.71],[-.12,y0+.10]],cut(p,q));
    const stops=blocks.sort((p,q)=>p[0]-q[0]);
    for(let i=1;i<stops.length;i++){
      const p=stops[i-1][1],q=stops[i][0],n=Math.max(1,Math.round((q-p)/.212));
      for(let k=0;k<n;k++){const e=at(p+(k+.5)*(q-p)/n);balusters.push({xz:xz(e.u,e.v),r:turn(...e.n),y:y0+.12});}
    }
  }
  const floors=[[y.f1-.02,y.b2],[y.f2-.02,y.b3],[y.f3+.16,y.b4]];
  for(const[y0,y1]of floors)sweep(body,m.glass,[[-.33,y0],[-.33,y1+.02]],path,false);
  L.balusters=balusters;L.floors=floors;

  // ---- 7. Body behind the verandahs, rear wing, roof deck ----------------------------------------------------
  // Rear: a gallery hollowed between the Tong Mi return and the kitchen wing, then the yard.
  const REAR={wing:[1.95,-10.1],gallery:[],inner:[[8.35,-5.75],[1.95,-5.75]]};
  for(let i=0;i<=(far?3:10);i++){const t=i/(far?3:10),k=1-t;REAR.gallery.push([k*k*9.1+2*k*t*8.0+t*t*6.2,k*k*-9.3+2*k*t*-7.35+t*t*-7.35]);}
  REAR.gallery.push([1.95,-7.35]);L.REAR=REAR;L.outline=outline;
  // Roof structures: [u from, to, v from, to].
  const ROOF=L.ROOF={stair:[8.5,11.3,-4.95,-7.35],louvre:[7.4,12.4,-1.0,-3.3],plant:[1.9,6.1,-4.6,-8.9]};
  const core=[IN[0],IN[1],IN[2],IN[3],...REAR.inner,REAR.wing,[0,REAR.wing[1]]];
  const upper=[...rim(-.30),...REAR.gallery,REAR.wing,[0,REAR.wing[1]]];L.core=core;L.upper=upper;
  const P=poly=>poly.map(p=>xz(...p));
  for(const top of[y.f1,y.f2,y.f3-.2])slab(body,m.white,P(upper),top-.24,.20);
  slab(body,m.white,P(upper),y.b4+.62,.24);
  flat(roof,m.tile,upper,y.r-.16);
  for(const y0 of[y.f1-.03,y.f2-.03,y.f3-.18])flat(body,m.deck,[...rim(-.34),IN[2],IN[1],IN[0]],y0);
  for(const w of[walls.lck,walls.prow,walls.tm])w.quad(body,m.room,0,w.w,y.f1-.1,y.b4+.1,0,"m");
  const party=wall([0,REAR.wing[1]],[0,0]);            // blind wall against 115-117A
  slab(body,m.cream,P([[-.02,.02],[.24,.02],[.24,REAR.wing[1]],[-.02,REAR.wing[1]]]),y.ceil,y.r-y.ceil+.85);
  if(far){
    // Ground floor and rear in plain colour; close scripts draw them properly.
    slab(base,m.dark,P(core),y.pave,4.5);
    for(const w of[walls.lck,walls.prow,walls.tm]){w.quad(base,m.green,0,w.w,.1,2.95,.05);w.quad(base,m.cream,0,w.w,2.95,4.62,.05);}
    walls.lck.quad(base,m.white,1.0,3.9,.4,2.85,.08);walls.lck.quad(base,m.glass,4.8,8.56,.2,2.9,.08);walls.lck.quad(base,m.timber,9.45,13.3,.6,2.9,.08);
    walls.prow.quad(base,m.timber,.85,2.3,.12,2.85,.08);walls.tm.quad(base,m.timber,.25,3.7,1,2.8,.08);walls.tm.quad(base,m.timber,4.5,5.4,.12,2.8,.08);
    walls.lck.quad(base,m.dark,.1,3.9,3.5,4.35,.08);walls.lck.quad(base,m.dark,4.8,8.6,3.5,4.35,.08);walls.lck.quad(base,m.dark,9.5,13.2,3.5,4.35,.08);
    walls.prow.quad(base,m.dark,.53,2.4,3.5,4.35,.08);walls.tm.quad(base,m.dark,.2,5.4,3.45,4.2,.08);
    flat(base,m.room,[...rim(-.29),IN[2],IN[1],IN[0]],y.ceil,false);
    const rw=wall(...REAR.inner),mid=[[y.pave,y.f1],[y.f1,y.f2],[y.f2,y.f3-.2],[y.f3-.2,y.b4+.7]];
    slab(body,m.cream,P([...REAR.inner,REAR.wing,[0,REAR.wing[1]],[0,-3.1],[8.35,-3.1]]),y.pave,y.b4);
    for(const[y0,y1]of mid)for(const s of[1.2,4.2])rw.quad(body,m.timber,s,s+1.1,y0,y0+Math.min(2.9,y1-y0-.4),.04);
    const g=wall([6.2,-7.3],[1.95,-7.3]);
    for(const y0 of[y.f1,y.f2,y.f3-.2])g.quad(body,m.iron,0,g.w,y0+.05,y0+.95,0);
    // Name panels.
    for(const[p,r]of[[xz(17.08,-4.345),turn(1,0)],[xz(7.02,.03),turn(0,1)]]){
      const wide=p[0]<-3;box(roof,m.trim,p[0],y.r+.55,p[1],wide?6.6:4.28,1.1,.28,r);box(roof,m.trim,p[0],y.r+1.36,p[1],wide?4.7:3.56,.56,.28,r);box(roof,m.trim,p[0],y.r+1.78,p[1],wide?2.3:1.7,.28,.28,r);
      for(const o of[-.95,0,.95])box(roof,m.iron,p[0]+Math.cos(r)*o+Math.sin(r)*.16,y.r+1.02,p[1]-Math.sin(r)*o+Math.cos(r)*.16,.5,.8,.02,r);
    }
    const a=xz(17.05,-4.345),r=turn(1,0);
    box(body,m.trim,a[0],5.28,a[1],3.9,1.1,.62,r);
    // Stair landings, yard wall, plant enclosure, stairhouse, flagpole.
    const stair=[[4.2,-8.1],[4.35,-11.6],[2.4,-11.1],[1.9,-13.9],[.28,-14.6],[.25,-10.1],[1.95,-10.1]];
    for(const y0 of[3.55,7.45,11.35,15.35]){slab(body,m.steel,P(stair),y0-.35,.3);slab(body,m.grey,P(stair.slice(0,5).concat([[.3,-14.5],[1.8,-13.7],[2.3,-10.95],[4.25,-11.45],[4.1,-8.2]])),y0,1.05);}
    slab(body,m.fin,P([[0,-12.9],[.3,-12.9],[.3,-16.1],[0,-16.1]]),0,17.7);
    const yard=wall(IN[3],[0,-17.1]);yard.box(base,m.steel,.05,6.5,.12,2.5,-.03,.03);yard.box(base,m.fin,6.5,yard.w,.1,3.2,-.14,.14);
    kit.tree(ground,...(([x,z])=>[x,.1,z])(xz(7.0,-10.0)),7.6);kit.tree(ground,...(([x,z])=>[x,.1,z])(xz(3.7,-12.7)),8.6);
    const R4=([a,b,c,d])=>P([[a,c],[b,c],[b,d],[a,d]]);
    slab(roof,m.steel,R4(ROOF.plant),18.2,1.7);slab(roof,m.cream,R4(ROOF.stair),y.r-.2,2.5);slab(roof,m.steel,R4(ROOF.louvre),y.r-.2,1.72);
    // Street: the brick island and a strip of road round it.
    flat(ground,m.road,[[-2,3.4],[24.4,3.4],[28.4,.6],[28.6,-3.2],[25,-6.4],[2.0,-24.4],[-2,-24.4],[-2,-19]],.02);
  }
  // Lai Po Building behind: its real outline is hidden on the map because it touches this lot, so it is drawn here in
  // every tier, in a group of its own that is neither clickable nor counted as part of the landmark.
  const neighbour=L.neighbour=new T.Group();neighbour.name="lui-seng-chun_neighbour";kit.root.add(neighbour);
  L.LAI=[[-6.1,-7.6],[-1.85,-7.6],[-1.85,-11.3],[-.32,-11.3],[-.32,-15.1],[-1.85,-15.1],[-1.85,-18.8],[-6.1,-18.8],[-6.1,-15.1],[-8.0,-15.1],[-8.0,-11.3],[-6.1,-11.3]];
  if(far){const wallGrey=mat(0x87806f,.95,0);slab(neighbour,wallGrey,P(L.LAI),.02,43);slab(ground,wallGrey,P([[-9.2,-3.95],[-.32,-3.95],[-.32,-16.6],[-5.6,-20.7],[-9.2,-20.7]]),.02,4.03);}
  const NOSE=[];
  for(let i=0;i<=(far?4:12);i++){const a=pi/2-i/(far?4:12)*pi*.72;NOSE.push([23.55+1.55*Math.cos(a),-1.25+1.55*Math.sin(a)]);}
  const island=[[0,.30],...NOSE,[11.25,-12.98],[0,-22.1],[-2,-23.7],[-2,.30]];L.island=island;L.NOSE=NOSE;
  slab(ground,m.kerb,P(island),-.08,.18);
  if(far)flat(ground,m.brick,island,.115);

  const parts=far?[]:[window.luiSengChunFacade(L),window.luiSengChunArcade(L),window.luiSengChunRear(L),window.luiSengChunRoof(L),window.luiSengChunStreet(L)];
  // Flagpole: tapered white steel with a ball, on the axis of the corner bay.
  {const[x,z]=xz(15.3,-4.35);tube(roof,m.white,x,y.r+2.75,z,.075,5.5,.04,far?8:20);kit.oval(roof,m.white,x,y.r+5.56,z,.085,.085,.085);}

  for(const[g,by]of store)for(const[material,k]of by){
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(k.p,3));geo.setAttribute("normal",new T.Float32BufferAttribute(k.n,3));geo.setAttribute("uv",new T.Float32BufferAttribute(k.t,2));
    g.add(new T.Mesh(geo,material));
  }
  const V=(u,v,h)=>{const[x,z]=xz(u,v);return[+x.toFixed(2),h,+z.toFixed(2)];};
  const root=done({
    orbit:{target:V(9.5,-6,8.8),theta:.02,phi:1.2,span:27,frameWidth:34,mobile:{span:34,frameWidth:34}},
    prow:{target:V(16,-4.6,9.6),theta:.34,phi:1.545,distance:28,fieldOfView:46,mobile:{distance:31,fieldOfView:52}},
    laichikok:{target:V(8.6,-1,9.5),theta:-.86,phi:1.545,distance:26,fieldOfView:52,mobile:{distance:28,fieldOfView:56}},
    tongmi:{target:V(7.6,-10.5,9.2),theta:1.72,phi:1.545,distance:24,fieldOfView:56,mobile:{distance:26,fieldOfView:60}},
    shopfront:{target:V(7.0,-3,1.9),theta:-1.05,phi:1.565,distance:5.6,fieldOfView:58,mobile:{distance:8,fieldOfView:62}},
    balcony:{target:V(15.6,-3.6,9.2),theta:-.18,phi:1.6,distance:13,fieldOfView:44,mobile:{distance:16,fieldOfView:52}},
    rooftop:{target:V(8.5,-5,17.6),theta:.2,phi:.72,span:19,frameWidth:24,mobile:{span:25,frameWidth:26}},
    night:{target:V(13.5,-4.6,9.6),theta:-.12,phi:1.545,distance:30,fieldOfView:46,exposure:1.3,lightScale:[.14,.13,.22],mobile:{distance:33,fieldOfView:52}},
  });
  for(const part of[close,...parts])part?.after?.(root);
  // The studio opens on the house alone; the street-level views bring the tower back.
  neighbour.visible=detail==="map"||detail==="mapExterior";
  root.userData.setPreviewView=view=>{
    const night=view==="night";
    hk.strength.value=night?.12:1;
    neighbour.visible=view!=="orbit"&&view!=="rooftop";
    for(const part of[close,...parts])part?.setNight?.(night);
  };
  return root;
};
