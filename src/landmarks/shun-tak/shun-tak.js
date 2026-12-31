// 信德中心 · 港澳碼頭 · Shun Tak Centre and the Hong Kong–Macau Ferry Terminal
//
// Metres. +X runs along the shore (bearing 105°), +Z to Connaught Road, y = 0 is the street (about 3.9 mPD).
// Plans and roof heights: Lands Department building record. Levels between: read off photographs of 2011, 2013,
// 2024 and 2025 whose cameras were solved from recorded corners (about .5 m on the towers, 1 m on the piers).
// The harbour lies 3 m under the street in the viewer. The map draws its sea level with the street, so there
// the outer pier, whose deck is lower than the street, is raised by `lift` to stand clear of the water.
//
// Shared by all models: shun-tak.js (frame, materials, towers), podium.js, piers.js. Only close to: close/.
(window.SHUN_TAK=window.SHUN_TAK||{}).size={
  sea:-3,deck:17.4,bay:12.6,
  // centre, half length and half depth, columns along the long and the short side (from one end), panes, long side along z?
  towers:[
    {name:"west",x:-79.15,z:19.1,half:[25.1,19.4],turn:false,top:146.9},
    {name:"east",x:82.5,z:12.85,half:[25.75,19.5],turn:true,top:147.3}
  ],
  long:[.6,13,21.2,29.4,37.6,49.8],short:[.6,13.2,25.8,38.4],panes:[30,23],
  // Glass rows, window first and last: lower part, upper part.
  glass:[[38.35,87.55,29],[93.35,139.2,27]]
};
window.buildShunTak=detail=>{
  const P=window.makeLandmarkParts("shun-tak",detail),{T,hk,root,far,pi,mat,box,beam,tube,body}=P,S=window.SHUN_TAK,D=S.size;
  const viewer=detail===undefined,group=name=>{const g=new T.Group();g.name="shun-tak_"+name;root.add(g);return g;};
  const ground=P.ground,sea=group("sea"),green=group("green");
  const clad=window.HK_PROPS.cladding({hk,across:60,roofs:60,seed:"shun-tak"}),two={side:T.DoubleSide};
  const metal=(sky,town,o={},r=.55)=>clad.metal(mat(sky,r,.05,two),{sky,town,...o});
  const pane=(sky,town,o={},rough=.2)=>{const k=mat(town,rough,.1,two);k.userData.pane={sky,town,...o};if(far)clad.glass(k,k.userData.pane);return k;};
  // Curtain wall: the harbour side mirrors open sky and water, the other sides the town. Colours: 2025-03 and 2013-04.
  const curtain=(sky,town,up,roofs)=>pane(sky,town,{up,pane:[1.68,1.69],joint:150,line:"#cdd3d4",tilt:.4,bow:.8,uv:true,across:90,roofs,mirror:far?.92:.7});
  const m={
    window:{sea:curtain("#6d7f9d","#38434f","#47607f",0),town:curtain("#6d7f9d","#363f4b","#47607f",85)},
    spandrel:{sea:curtain("#667895","#343f4b","#425a78",0),town:curtain("#667895","#323b47","#425a78",85)},
    // Single panes that differ: darker behind their blinds, or paler, as in the photographs of 2025-03 and 02.
    odd:[curtain("#5b6b85","#303a47","#3d526d",60),curtain("#7e8da3","#47535f","#5a6f8b",60)],eye:pane("#d3dbe0","#8e9aa1",{up:"#9fb2c0",pane:[1.2,1.2],mirror:.95,roofs:30}),
    red:metal("#d95765","#b94754",{panel:[2.07,1.55],joint:26,line:"#7a2230",matte:.75,vary:.13,tilt:.5}),
    edge:mat("#c63f4e",.6,.05),
    louvre:metal("#5c625c","#3b403b",{ribs:{pitch:180,width:70,depth:90,run:"across",behind:.12},matte:.7}),
    core:mat("#55585a",.95,0),floor:mat("#7a7c7a",.9,0),dark:mat("#24282a",1,0),open:mat("#46535f",.6,.05),shade:mat("#383c3d",.95,0),
    rail:mat("#b9b3a4",.7,.05),gridLine:mat("#c5c6bd",.55,.2),doorWest:mat("#a59f8d",.6,.05),steel:mat("#a6a8a6",.6,.12),linePaint:mat("#a5833f",.95,0),white:mat("#cfcfca",.72,.02),board:mat("#f1ebdd",.72,.02),roof:mat("#a8a79f",.92,0),grid:mat("#d5d6d1",.6,.2),
    // Podium
    panel:metal("#e9ebec","#cfd1d2",{panel:[1.4,4.2],at:[0,8.7],joint:42,line:"#34383a",matte:.14,vary:.2,tilt:1.1,bow:1.8}),panelSea:metal("#b9b8b7","#837f7d",{panel:[1.4,4.2],at:[0,8.7],joint:40,line:"#34383a",matte:.26,vary:.2,tilt:1,bow:1.8},.5),
    band:metal("#eeece8","#cbc9c4",{panel:[1.36,1.5],at:[0,16.2],joint:22,line:"#56554f",matte:.6,vary:.09,tilt:.5}),
    stone:clad.tile(mat("#a3a3a1",.8,0,two),{color:"#a3a3a1",grout:"#55585a",size:[1680,860],at:[.2,16.2],joint:12,vary:.05,gloss:.12,patches:.03,patch:"#b0afab"}),
    brickWhite:clad.tile(mat("#cfcec6",.6,0,two),{color:"#cfcec6",grout:"#8f8d86",size:[295,95],joint:10,vary:.05,bond:.5}),
    ribbed:metal("#a5a8a7","#7a7d7c",{ribs:{pitch:200,width:120,depth:40},matte:.8}),ribWest:metal("#c6c9c8","#a9acab",{ribs:{pitch:200,width:120,depth:30,behind:.5},matte:.9}),
    concrete:mat("#aca99e",.92,0),concreteDark:mat("#9d9b92",.95,0),paving:mat("#a89f90",.95,0),deckTile:mat("#a8987f",.95,0),deckLine:mat("#a59377",.95,0),road:mat("#5b5a57",.97,0,{envMapIntensity:.45}),brickPave:mat("#96796c",.95,0),
    glassDark:pane("#5d676b","#25292b",{up:"#465055",pane:[2.1,2.3],joint:40,line:"#5d6263",mirror:far?.8:.45,roofs:0}),glassGreen:pane("#8aa5a4","#3c524f",{pane:[1.9,4],joint:40,line:"#8c9796",mirror:far?.8:.4,roofs:0}),
    column:mat("#d3d1c8",.75,.02),lamp:mat("#fff7e6",.5,0,{emissive:"#ffe9bd",emissiveIntensity:1.1}),hall:mat("#cfcabd",.72,.02,{emissive:"#a08a62",emissiveIntensity:.3}),ceiling:mat("#8f877b",.85,0,{emissive:"#70604a",emissiveIntensity:.4,envMapIntensity:.35}),shop:mat("#c9b48c",.7,0,{emissive:"#b98c50",emissiveIntensity:.5}),
    court:mat("#5f8f6f",.95,0),courtPale:mat("#9cc3a4",.95,0),pool:mat("#4fb2cf",.25,.05),shed:mat("#c3c2bc",.6,.05,two),
    // Footbridge
    vermilion:mat("#b5634d",.8,0),handrail:mat("#c2a475",.6,.1),canopy:mat("#d2ccbc",.7,.02,two),rib:mat("#b3aa97",.7,.02),railing:mat("#2f3a55",.6,.3),
    // Piers
    brick:clad.tile(mat("#c08a6e",.85,0,two),{color:"#c08a6e",grout:"#a3715a",size:[235,75],joint:10,vary:.18,gloss:.03,bond:.5}),
    pierWhite:mat("#b4b4ae",.8,.02),pierGrey:mat("#9c9c98",.82,.03),
    sheet:metal("#d3d6d8","#a6aaad",{panel:[1,7.4],joint:34,line:"#565b5e",matte:.55,vary:.1,tilt:.5}),
    gold:mat("#b08d3e",.5,.3),frameWhite:mat("#b4b6b1",.6,.15),porthole:mat("#3f4a4d",.2,.2),portRim:mat("#a7afa6",.6,.1),brickDark:mat("#6d4a3d",.88,0),unit:mat("#aeb0a8",.75,.05),unitGreen:mat("#48775a",.75,.05),rust:mat("#8a4a34",.85,.05),rustRun:mat("#4f2f20",.95,0),gangRoof:mat("#8b8371",.45,.05,{...two,transparent:true,opacity:.66}),bay:pane("#5b656c","#171b1e",{up:"#2e363c",pane:[1.2,4.8],joint:16,line:"#0f1214",mirror:far?.8:.5,roofs:20}),liftGlass:pane("#6d8fb4","#2f5a86",{up:"#4b75a3",pane:[1.45,2.2],joint:40,line:"#1f3550",mirror:far?.8:.6,roofs:0}),frame:mat("#7d7871",.6,.15),rim:mat("#c9cbcc",.6,.1),blue:mat("#476f94",.6,.1),fenderBlue:mat("#7ba3b8",.75,.02),yellow:mat("#d6a02c",.6,.08),
    coping:mat("#584a3c",.95,0),wet:mat("#453d35",.95,0),fender:mat("#23211f",.95,0),timber:mat("#2b2723",.95,0),deck:mat("#5f574c",.95,0),pile:mat("#5a5148",.95,0),
    black:metal("#383d41","#15181a",{panel:[2,1.6],joint:18,line:"#14181a",matte:.6}),
    fascia:metal("#a9aeb2","#7d8387",{panel:[1.45,3],joint:18,line:"#5d6366",matte:.7,vary:.04}),
    fin:mat("#b8b5aa",.8,.02,two),lime:mat("#6c8a50",.75,.02,two),leaf:mat("#628654",.75,.02,two),mint:mat("#4f8060",.7,.03),brown:mat("#8b7764",.7,.05),
    grille:pane("#6f787a","#31393b",{up:"#525d60",pane:[1.86,1.75],joint:190,line:"#b9b7aa",tilt:.4,uv:true,roofs:0,mirror:far?.85:.35}),
    padGreen:mat("#4f6f5a",.95,0),padEdge:mat("#e4e6e0",.85,0),truss:mat("#6f7674",.55,.3),mesh:mat("#808a86",.6,.2,{...two,transparent:true,opacity:.55}),
    flag:mat("#c8322f",.8,0,two),orange:mat("#d39436",.75,.02),dish:mat("#e2e3e0",.6,.05),roadIn:mat("#6d665c",.97,0,{envMapIntensity:.15}),redIn:mat("#8a2b26",.6,0,{envMapIntensity:.2}),water:mat("#3a504b",.35,.1)
  };
  const street=far?null:window.HK_PROPS.roadside({hk,group:ground,seed:"shun-tak"});
  if(street){m.road=S.tarmac(hk,1);m.roadIn=S.tarmac(hk,1.15,true);m.roadIn.envMapIntensity=.2;S.redLit(hk,m.redIn);m.brickPave=street.bricks({mix:[[.175,.112,.094,.42],[.148,.134,.112,.36],[.108,.086,.076,.22]],size:[.21,.105],joint:{color:[.045,.044,.038],width:.011}});m.water=S.harbour(hk);}
  if(!far)m.bridgeGlass=pane("#525d64","#1c2124",{pane:[2.1,5.3],joint:35,line:"#4c5255",roofs:0,mirror:.35},.12);if(!far)Object.assign(m.bridgeGlass,{transparent:true,opacity:.8});
  const K={...P,detail,street,signs:[],S,D,m,ground,sea,green,viewer,two,clad,pane};

  // Boxes from their limits; a limit pair may come in either order.
  const B=K.B=(k,x0,x1,y0,y1,z0,z1,g=body)=>box(g,k,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0));
  K.post=(k,x,y0,y1,z,r,top=r,n,g=body)=>tube(g,k,x,(y0+y1)/2,z,r,y1-y0,top,n);
  K.bar=(k,a,b,w,d=w,g=body)=>beam(g,k,a,b,w,d);
  // Free shapes, gathered into one mesh a material. uv in metres.
  const bags=new Map();
  const bag=(k,g=body)=>{if(!bags.has(g))bags.set(g,new Map());const by=bags.get(g);if(!by.has(k))by.set(k,{p:[],u:[]});return by.get(k);};
  K.quad=(k,a,b,c,d,uv=[[0,0],[1,0],[1,1],[0,1]],g)=>{const o=bag(k,g);for(const i of[0,1,2,0,2,3]){o.p.push(...[a,b,c,d][i]);o.u.push(...uv[i]);}};
  K.tri=(k,a,b,c,g)=>{const o=bag(k,g);o.p.push(...a,...b,...c);o.u.push(0,0,1,0,1,1);};
  K.geo=(k,geometry,matrix,g)=>{
    const o=bag(k,g),q=geometry.index?geometry.toNonIndexed():geometry.clone();if(matrix)q.applyMatrix4(matrix);
    for(const v of q.attributes.position.array)o.p.push(v);const u=q.attributes.uv?.array;for(let i=0;i<q.attributes.position.count;i++)o.u.push(u?u[2*i]:0,u?u[2*i+1]:0);
  };
  // An upright prism; top may be a number or a function of x and z. `open` leaves the caps out.
  K.prism=(k,poly,y0,y1,{open=false,cap=k,g}={})=>{
    const area=poly.reduce((s,[x,z],i)=>{const[u,t]=poly[(i+1)%poly.length];return s+x*t-z*u;},0),q=area<0?poly:[...poly].reverse(),top=typeof y1==="number"?()=>y1:y1;let run=0;
    q.forEach(([x,z],i)=>{const[u,t]=q[(i+1)%q.length],w=Math.hypot(u-x,t-z);K.quad(k,[x,y0,z],[u,y0,t],[u,top(u,t),t],[x,top(x,z),z],[[run,0],[run+w,0],[run+w,top(u,t)-y0],[run,top(x,z)-y0]],g);run+=w;});
    if(open)return;
    const flat=q.map(([x,z])=>new T.Vector2(x,-z));
    for(const[a,b,c]of T.ShapeUtils.triangulateShape(flat,[])){const v=(i,y)=>[q[i][0],y??top(...q[i]),q[i][1]];K.tri(cap,v(a),v(b),v(c),g);K.tri(k,v(c,y0),v(b,y0),v(a,y0),g);}
  };
  // A wall with round holes. The wall runs from (x,z) in direction turn (0: +x, seen from +z) and is `w` long.
  K.holed=(k,{x,z,turn=0,w,y0,y1},holes,depth=.45,g)=>{
    const s=new T.Shape([[0,y0],[w,y0],[w,y1],[0,y1]].map(p=>new T.Vector2(...p)));
    for(const[a,b,r]of holes){const c=new T.Path();c.absarc(a,b,r,0,2*pi,true);s.holes.push(c);}
    const M=new T.Matrix4().makeRotationY(turn).setPosition(x,0,z);K.geo(k,new T.ShapeGeometry(s,far?18:36),M,g);
    for(const[a,b,r]of holes){const c=new T.CylinderGeometry(r,r,depth,far?18:36,1,true);c.rotateX(pi/2);c.translate(a,b,-depth/2);K.geo(k,c,M,g);}
    return M;
  };
  const face=K.face3=(poly,k,g)=>K.quad(k,...poly,undefined,g);
  // Writing. Text only where a dated photograph shows it.
  K.sign=(w,h,[x,y,z],turn,paint,{lit=false,g=body,px=60}={})=>{
    const t=hk.canvas(Math.min(2048,Math.round(w*px)),Math.min(512,Math.round(h*px)),paint);
    const k=lit?new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}):new T.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.7});
    const o=new T.Mesh(new T.PlaneGeometry(w,h),k);o.position.set(x,y,z);o.rotation.y=turn;g.add(o);K.signs.push(k);return o;
  };

  // ======== The two towers ========
  const rnd=hk.rng(200);
  for(const t of D.towers){
    const[L,W]=t.half,at=(u,w)=>t.turn?[t.x-w,t.z+u]:[t.x+u,t.z+w];
    const Bt=(k,u0,u1,y0,y1,w0,w1)=>{const a=at(u0,w0),b=at(u1,w1);B(k,a[0],b[0],y0,y1,a[1],b[1]);};
    // The four sides: s runs from one end, d is how far out from the recorded outline.
    const scaled=(list,full,to)=>list.map(v=>v*to/full);
    const sides=[1,-1].flatMap(e=>[
      {len:2*L,cols:scaled(D.long,50.4,2*L),panes:D.panes[0],p:(s,d)=>at(s-L,e*(W+d)),n:at(0,e).map((v,i)=>v-[t.x,t.z][i])},
      {len:2*W,cols:scaled(D.short,39,2*W),panes:D.panes[1],p:(s,d)=>at(e*(L+d),s-W),n:at(e,0).map((v,i)=>v-[t.x,t.z][i])}
    ]);
    const top=t.top-146.9;
    for(const f of sides){
      const F=(k,s0,s1,y0,y1,d0,d1)=>{const a=f.p(s0,d0),b=f.p(s1,d1);B(k,a[0],b[0],y0,y1,a[1],b[1]);};
      const Q=(k,s0,s1,y0,y1,d,uv)=>{const a=f.p(s0,d),b=f.p(s1,d);K.quad(k,[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],uv);};
      const strip=(s0,y0,s1,y1,w,d)=>{const a=f.p(s0,d),b=f.p(s1,d);beam(body,m.red,[a[0],y0,a[1]],[b[0],y1,b[1]],w,.8);};
      const c=f.cols,bays=c.length-1,front=f.n[1]<-.5?"sea":"town";
      // Glass, in rows of windows and spandrels; a thin red strip closes each corner.
      const g0=.34,g1=f.len-.34,pw=(g1-g0)/f.panes;
      for(const[y0,y1,rows]of D.glass){
        const h=(y1-y0)/rows;
        for(let i=0;i<rows;i++){
          const own=m[i%2?"spandrel":"window"][front],kind=Array.from({length:f.panes},()=>{const v=rnd();return v<.07?m.odd[0]:v<.13?m.odd[1]:own;});
          for(let a=0,b;a<f.panes;a=b){for(b=a+1;b<f.panes&&kind[b]===kind[a];)b++;Q(kind[a],g0+a*pw,g0+b*pw,y0+i*h,y0+(i+1)*h,-.55,[[a*1.68,i*1.69],[b*1.68,i*1.69],[b*1.68,(i+1)*1.69],[a*1.68,(i+1)*1.69]]);}
        }
        // A few windows stand open.
        for(let i=0;i<rows;i+=2)for(let j=0;j<f.panes;j++)if(rnd()<(y0>90?.004:.002)){const s=g0+j*pw;F(m.open,s+.12,s+pw-.12,y0+i*h+.12,y0+(i+1)*h-.12,-.6,-.47);}
      }
      // The pale metal grid: it carries from afar, where the joints of the glass average out.
      for(const[y0,y1,rows]of D.glass){const w=far?.2:.13;for(let j=0;j<=f.panes;j++)Q(m.gridLine,g0+j*pw-w/2,g0+j*pw+w/2,y0,y1,far?-.4:-.34);for(let i=0;i<=rows;i++){const y=y0+(y1-y0)*i/rows,v=(far?.17:.1)/2;Q(m.gridLine,g0,g1,y-v,y+v,far?-.405:-.345);}}
      for(const s of[0,f.len-.3])for(const[y0,y1]of D.glass)F(m.edge,s,s+.3,y0,y1,-.6,-.12);
      // A band of the frame: beams, then openings with louvres, open floors or a brace in the end bays.
      const beamAt=(y0,y1,out=0)=>F(m.red,.02,f.len-.02,y0,y1,-1,out-.06),bayAt=i=>[c[i]+.62,c[i+1]-.62];
      const louvres=(y0,y1,all)=>{for(let i=0;i<bays;i++)if(all||i&&i<bays-1){const[a,b]=bayAt(i);F(m.louvre,a,b,y0,y1,-.95,-.55);}};
      const braces=(y0,y1)=>{for(const e of[0,1]){const[a,b]=bayAt(e?bays-1:0);strip(e?b-.1:a+.1,y1-.35,e?a+.3:b-.3,y0+.35,.85,-.5);}};
      const rails=(y0,all=true)=>{for(let i=0;i<bays;i++)if(all||!i||i===bays-1){const[a,b]=bayAt(i);F(m.rail,a,b,y0+.1,y0+.95,-1,-.8);}};
      const cols=(y0,y1,out=0)=>{for(const s of c)F(m.red,s-.6,s+.6,y0,y1,-1.15,out);};
      cols(D.deck,38.35);beamAt(37.15,38.35,.2);braces(33.85,37.15);louvres(33.85,37.15);rails(33.85,false);beamAt(32.35,33.85);louvres(29.15,32.35,true);
      beamAt(27.55,29.15);rails(25.45);beamAt(23.85,25.45);rails(22.15);beamAt(20.45,22.15);
      cols(87.55,93.35);beamAt(87.55,89.2,.2);braces(89.2,92.5);louvres(89.2,92.5);beamAt(92.5,93.35,.1);
      cols(139.2,146.9+top);beamAt(139.2,141.1,.25);beamAt(141.45,141.8,-.1);braces(141.8,145);louvres(141.8,145);beamAt(145,146.9+top,.12);
      // Behind the deck-level openings: glazing between white wall.
      for(let i=0;i<bays;i++){const[a,b]=bayAt(i),q=(a+b)/2;F(m.white,a-1,q-2.2,D.deck,20.6,-3.4,-3.1);F(m.white,q+2.2,b+1,D.deck,20.6,-3.4,-3.1);F(m.glassDark,q-2.3,q+2.3,D.deck,20.6,-3.4,-3.25);}
    }
    // Inside the open bands: slabs and a dark core, so one looks into depth and not through the tower.
    const slab=(y0,y1,i,k=m.floor)=>Bt(k,-L+i,L-i,y0,y1,-W+i,W-i);
    for(const y of[20.5,23.9,27.6,32.4,37.2,87.6,92.6,139.3])slab(y,y+.4,1);
    for(const[y0,y1]of[[D.deck,38],[87.6,93],[139.3,144.6]])slab(y0,y1,5.5,m.core);
    slab(144.3,144.6,1,m.dark);
    // Roof: a grid of steel round an eight-sided well, dark hatches across its corners, plant and tanks in the middle.
    const y=146.35+top,a=5,cut=7.5,oct=[[-L+a+cut,-W+a],[L-a-cut,-W+a],[L-a,-W+a+cut],[L-a,W-a-cut],[L-a-cut,W-a],[-L+a+cut,W-a],[-L+a,W-a-cut],[-L+a,-W+a+cut]],o=1;
    const outer=[[-L+o,-W+o],[L-o,-W+o],[L-o,W-o],[-L+o,W-o]],xz=l=>l.map(([u,w])=>at(u,w));
    {const s=new T.Shape(xz(outer).map(([x,z])=>new T.Vector2(x,-z))),h=new T.Path(xz(oct).map(([x,z])=>new T.Vector2(x,-z)));s.holes.push(h);const q=new T.ShapeGeometry(s);q.rotateX(-pi/2);q.translate(0,y,0);K.geo(m.grid,q);}
    for(let i=0;i<8;i++){const p=at(...oct[i]),q=at(...oct[(i+1)%8]);K.quad(m.concrete,[p[0],y-1.2,p[1]],[q[0],y-1.2,q[1]],[q[0],y,q[1]],[p[0],y,p[1]]);}
    K.prism(top?m.court:m.roof,xz(oct),y-1.55,y-1.2);for(const s of[-1,1]){Bt(m.grid,-1.3,1.3,y-1.2,y-.9,s*7.5,s*(W-a-.2));}
    for(const[e,f]of[[-1,-1],[1,-1],[1,1],[-1,1]])for(let i=1;i<6;i++){const q=i*1.15,p0=at(e*(L-a-cut+q),f*(W-a-.2)),p1=at(e*(L-a-.2),f*(W-a-cut+q));beam(body,m.shade,[p0[0],y+.1,p0[1]],[p1[0],y+.1,p1[1]],.5,.16);}
    // Bars of the grid.
    for(let i=0;i<=(far?16:34);i++)for(const e of[-1,1]){const u=-L+o+(2*L-2*o)*i/(far?16:34);Bt(m.steel,u-.07,u+.07,y+.08,y+.26,e*(W-o),e*(W-a+.2));}
    for(let i=0;i<=(far?12:26);i++)for(const e of[-1,1]){const w=-W+o+(2*W-2*o)*i/(far?12:26);Bt(m.steel,e*(L-o),e*(L-a+.2),y+.08,y+.26,w-.07,w+.07);}
    Bt(m.concrete,-13.3,13.3,y-1.3,149.4+top,-7.6,7.4);Bt(m.white,-9,3.5,149.4+top,151.2+top,-5,5);Bt(m.shade,-12,-10,y-1.2,149.2+top,-7.75,-7.55);Bt(m.white,5,10,149.4+top,150.4+top,-3.5,4);
    // The east tower carries a round emblem of its tenant: only the ring and its frame, the device left out.
    if(top){for(const r of[3.4,2.9]){const q=new T.TorusGeometry(r,.13,6,far?20:40);q.translate(t.x,153.4,t.z-17.6);K.geo(m.gold,q);}for(const u of[-2.6,-.9,.9,2.6]){const p=[t.x+u,147.3,t.z-17.6];K.bar(m.steel,p,[p[0],153.4+Math.sqrt(8.4-u*u),p[2]],.12);K.bar(m.steel,[p[0],147.3,p[2]+2.2],[p[0],153,p[2]],.1);}
      // Lattice behind it, open steel (March 2025).
      const Z=t.z-15.6,A=[t.x-4.2,147.3],b=[t.x+4.2,147.3],hi=157.2;for(const x of[A[0],t.x-1.4,t.x+1.4,b[0]]){K.bar(m.steel,[x,147.3,Z],[x,hi,Z],.12);K.bar(m.steel,[x,hi,Z],[x,152,t.z-17.4],.08);}for(const y of[149.6,152.2,154.8,hi])K.bar(m.steel,[A[0],y,Z],[b[0],y,Z],.09);if(!far)for(let j=0;j<12;j++){const a=j*pi/6;K.bar(m.gold,[t.x+2.9*Math.cos(a),153.4+2.9*Math.sin(a),t.z-17.6],[t.x+3.4*Math.cos(a),153.4+3.4*Math.sin(a),t.z-17.6],.1);}}
    for(const[u,w,h]of[[7,-2,7],[-11,4,5.5]]){const p=at(u,w);K.post(m.steel,p[0],149.4+top,149.4+top+h,p[1],.09,.05,6);}
  }
  const sign2=e=>K.sign(8.6,6.4,[D.towers[0].x+e*13.47,154.2,16.6],e*pi/2,(c,W,H)=>{c.fillStyle="#f6f1ea";c.textAlign="center";c.textBaseline="middle";c.font=`600 ${H*.62}px "Songti TC","Noto Serif TC",serif`;c.fillText("信德",W/2,H*.52,W*.94);},{px:40});
  // The red sign on the west tower, still there in March 2025: Latin letters to the harbour, two characters east and west.
  const w=D.towers[0];B(m.edge,w.x-13.4,w.x+13.4,150.3,158.2,11.6,12.3);for(const e of[-1,1]){B(m.edge,w.x+e*13.4,w.x+e*12.7,150.3,158.2,12.3,21.6);sign2(e);}for(let i=0;i<7;i++){const x=w.x-12.6+4.2*i;K.bar(m.steel,[x,149.4,15.5],[x,157.4,12.7],.16);}
  K.sign(26,7.1,[w.x,154.25,11.52],pi,(c,W,H)=>{c.fillStyle="#f6f1ea";c.textAlign="center";c.textBaseline="middle";c.font=`bold ${H*.86}px "Times New Roman",Georgia,serif`;c.fillText("SHUN TAK",W/2,H*.54,W*.95);},{px:34});

  S.podium(K);S.piers(K);
  Object.assign(K,{bags});if(!far)S.close?.(K);
  for(const[g,by]of bags)for(const[k,{p,u}]of by){const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.setAttribute("uv",new T.Float32BufferAttribute(u,2));q.computeVertexNormals();g.add(new T.Mesh(q,k));}
  if(!far)S.finish?.(K);
  sea.visible=viewer;root.userData.lodPath=[[-80,20],[0,0],[82,12],[90,-95],[0,-95],[-90,-95],[-90,-190],[0,-190],[90,-190]];
  const from=([x,y,z],[a,b,c],fieldOfView)=>{const d=[x-a,y-b,z-c],distance=Math.hypot(...d);return{target:[a,b,c],theta:Math.atan2(d[0],d[2]),phi:Math.acos(d[1]/distance),distance,fieldOfView};};
  return P.done({
    orbit:from([330,190,-430],[0,38,-60],36),
    towers:from([-190,20,118],[-78,72,10],52),
    west:from([-172,4,14],[-114,11,12],58),
    entrance:from([48,2.2,66],[52,5.5,34],58),
    terminal:from([136,9.8,-20],[30,17,-96],50),
    heliport:from([140,62,-150],[34,28,-93],40),
    outer:from([120,9,-262],[40,13,-186],52),
    berths:from([-128,12,-140],[10,5,-120],48),
    roof:from([-20,215,-70],[-79,146,19],40),
    night:{...from([-121.6,1.9,9.6],[-92,4.2,2.5],64),exposure:1,lightScale:[.34,.28,.24]}
  });
};
