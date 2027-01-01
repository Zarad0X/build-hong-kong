// 香港會議展覽中心新翼 · the harbour wing of the Hong Kong Convention and Exhibition Centre, 1997.
//
// Metres. +Z to the harbour (bearing 352°), +X to the west, −X to the east and Golden Bauhinia Square, y = 0 is the
// street (3.9 mPD). Plans and heights: official 3D model. Colours, glass, bands: photographs of 2016 to 2026.
//
// hkcec.js (frame, materials, views), hkcec-shells.js (the roof in numbers), hkcec-roof.js, hkcec-walls.js,
// hkcec-canopies.js, hkcec-square.js (the sculpture and the flagpoles). The link to the old wing is `convention-plaza`.
window.HKCEC_WING=window.HKCEC_WING||{};
window.buildHKCECWaterfrontWing=detail=>{
  const P=window.makeLandmarkParts("hkcec",detail),{T,hk,root,far,mat,box,beam,tube,body}=P,W=window.HKCEC_WING;
  const group=name=>{const g=new T.Group();g.name="hkcec_"+name;root.add(g);return g;};
  const shell=group("shell"),square=group("square");
  const clad=window.HK_PROPS.cladding({hk,across:400,roofs:0,seed:"hkcec"});
  const pane=(color,sky,town,o={},extra={})=>clad.glass(mat(color,.2,.1,extra),{sky,town,uv:true,pane:[1.5,1.875],joint:45,line:"#8fa3a8",mirror:.5,tilt:.3,bow:.4,...o});
  const stone=(color,size=[1800,1170])=>clad.tile(mat(color,.85,0),{color,grout:"#77746d",size,joint:16,vary:.05,gloss:.05,uv:true,...(far?{}:{relief:9})});
  const see=opacity=>far?{}:{transparent:true,opacity,side:T.DoubleSide,depthWrite:false};
  const m={
    cream:clad.tile(mat("#b7b0a1",.55,.05),{color:"#b7b0a1",grout:"#8b867b",size:[5600,500],joint:55,vary:.055,gloss:.08,bond:.37,uv:true,...(far?{}:{relief:30})}),grey:clad.tile(mat("#84838a",.5,.1),{color:"#84838a",grout:"#605f64",size:[1250,2400],joint:38,vary:.05,gloss:.1,uv:true}),gutter:mat("#686b6f",.6,.1),seam:mat("#8d8b87",.7,.05),rim:clad.tile(mat("#aeb1b2",.45,.15),{color:"#aeb1b2",grout:"#6a6d6f",size:[2500,4000],joint:22,at:[0,2],vary:.04,gloss:.12,uv:true}),soffit:clad.tile(mat("#4d565c",.6,.1,{emissive:"#2c353b",emissiveIntensity:.5}),{color:"#4d565c",grout:"#384046",size:[1250,6000],joint:40,vary:.06,gloss:.14,uv:true}),
    eave:clad.tile(mat("#8b877e",.65,.05,{emissive:"#4f4c46",emissiveIntensity:.3}),{color:"#8b877e",grout:"#5c5952",size:[1400,2400],joint:35,vary:.05,gloss:.08,uv:true}),hoodUnder:mat("#b3aea2",.7,.05,{emissive:"#6a675f",emissiveIntensity:.4}),hood:mat("#aaa69c",.5,.1,{emissive:"#55534d",emissiveIntensity:.3}),brace:mat("#77797b",.6,.1),shade:mat("#414443",.9,0,{emissive:"#2c2f2f",emissiveIntensity:.5}),
    skylight:pane("#3f5766","#8fa4b2","#33444f",{pane:[1.2,1.6],line:"#b9bcbb",joint:90,mirror:.6}),skyframe:mat("#c9c9c6",.6,.1),
    hall:pane(far?"#6f8a94":"#31505c",far?"#8fa9b4":"#7fa3b2","#243b45",{pane:[1.55,1.875],line:"#a9bcc0",joint:far?40:22,mirror:far?.34:.15},{transparent:true,opacity:far?.44:.2,side:T.DoubleSide,depthWrite:false}),
    lobby:pane(far?"#5a7480":"#2c434d","#7e97a4","#2c3d46",{pane:[2.1,1.875],line:"#a3b3b7",joint:far?40:22,mirror:far?.36:.17},{transparent:true,opacity:far?.46:.14,side:T.DoubleSide,depthWrite:false}),
    blue:pane(far?"#1a5f80":"#155a78","#3a7f9f","#0e3d55",{line:"#22607a",mirror:.42},see(.66)),shop:pane("#26788e","#4a9fb2","#15505f",{pane:[1.5,2.9],line:"#9fb9bd",mirror:.4},see(.72)),pale:mat("#7fb0bf",.35,.05),teal:pane("#7fb9bf","#9bd0d4","#4f9098",{pane:[1.5,3],line:"#a9cdd0"}),
    night:pane("#25323f","#42566a","#1a242f",{pane:[1.8,1.875],line:"#7f8c95"}),dark:pane("#2c3a42","#5d717c","#1d272d",{pane:[1.5,3],line:"#56626a"}),
    west:pane(far?"#1b3f58":"#1a4a68",far?"#44708a":"#4480a2","#112f42",{pane:[2.8,1.875],line:"#a9bcc2",joint:far?70:25,mirror:far?.5:.34},see(.62)),green:pane("#27444c","#4f7078","#182e36",{pane:[1.5,1.25],line:"#435c62"},see(.6)),
    band:clad.tile(mat("#d2d2cc",.6,.02),{color:"#d2d2cc",grout:"#8f908c",size:[1500,1450],joint:16,vary:.035,gloss:.07,uv:true}),front:pane(far?"#2c3a42":"#2b3f48","#5d717c","#1d272d",{pane:[1.5,2.7],line:"#8d9a9e",joint:30,mirror:far?.5:.3},see(.5)),stone:stone("#aaa59d"),course:stone("#8b877f",[1800,1200]),paleStone:stone("#cac8c1",[1800,1000]),darkStone:mat("#5c5b57",.8,.02),louvre:mat("#cfd2d1",.55,.05),gap:mat("#4a4a46",.9,0),
    under:clad.tile(mat("#8f8e89",.9,0,{emissive:"#4c4b48",emissiveIntensity:.4}),{color:"#8f8e89",grout:"#5d5c58",size:[1800,1800],joint:22,vary:.06,gloss:.02,uv:true}),clip:mat("#b9c8cb",.5,.15),deck:mat("#9b978e",.95,0),roof:mat("#8d8c86",.95,0),plant:clad.tile(mat("#a2a29d",.7,.05),{color:"#a2a29d",grout:"#77776f",size:[1200,2600],joint:20,vary:.06,gloss:.05,uv:true}),
    inside:mat("#454a4c",.9,0,{emissive:"#3d382d",emissiveIntensity:.25}),floor:mat("#7b776e",.9,0,{emissive:"#5b5242",emissiveIntensity:.2}),post:mat("#8b908f",.7,.05),column:mat("#c9ced0",.6,.03),clear:pane("#b9cdd0","#c5d6db","#7f9598",{line:"#c5cfcf",mirror:.35},{transparent:true,opacity:.3,side:T.DoubleSide,depthWrite:false}),
    steel:mat("#d4d8d9",.45,.2),slat:mat("#9aa2a5",.5,.2,{emissive:"#555b5d",emissiveIntensity:.35}),
    red:clad.tile(mat("#5d342b",.4,.02),{color:"#5d342b",grout:"#3c201a",size:[1400,1720],joint:5,vary:.06,gloss:.3,uv:true}),gold:mat("#efae3e",.3,.45,{emissive:"#7a4a08",emissiveIntensity:.35}),white:mat("#e4e4e0",.6,.02),flag:mat("#c8202c",.8,0,{side:T.DoubleSide})
  };
  const bags=new Map(),bag=(k,g)=>{if(!bags.has(g))bags.set(g,new Map());const by=bags.get(g);if(!by.has(k))by.set(k,{p:[],u:[],n:[]});return by.get(k);};
  const K={...P,W,m,shell,square,far,detail};
  // A quad with its corners anticlockwise; `n` gives each corner its own normal for curved faces.
  K.quad=(k,a,b,c,d,uv=[[0,0],[1,0],[1,1],[0,1]],g=body,n)=>{const o=bag(k,g),q=[a,b,c,d];
    for(const t of[[0,1,2],[0,2,3]]){
      const[x,y,z]=t.map(i=>q[i]),e=[y[0]-x[0],y[1]-x[1],y[2]-x[2]],f=[z[0]-x[0],z[1]-x[1],z[2]-x[2]],v=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]],l=Math.hypot(...v);
      if(l<1e-4)continue;
      for(const i of t){o.p.push(q[i][0],q[i][1],q[i][2]);o.u.push(...uv[i]);o.n.push(...(n?n[i]:v.map(w=>w/l)));}
    }};
  K.line=(C,v,key=1,val=0)=>{const up=C.at(-1)[key]>C[0][key];let i=1;while(i<C.length-1&&(up?C[i][key]<v:C[i][key]>v))i++;const[a,b]=[C[i-1],C[i]],f=Math.min(1,Math.max(0,(v-a[key])/(b[key]-a[key]||1)));return a[val]+(b[val]-a[val])*f;};
  // A wall along points, seen from outside when they run east side front-wards, along the harbour westwards, west side
  // back again. Heights are numbers or functions of (x, z); `step` splits long runs so that a curved top is followed.
  K.along=(pts,step=4)=>{let u=0;const o=[[...pts[0],0]];for(let i=1;i<pts.length;i++){const[a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(l/step-.01));for(let j=1;j<=n;j++)o.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n,u+l*j/n]);u+=l;}return o;};
  const at=(f,x,z)=>typeof f==="function"?f(x,z):f;
  K.wall=(k,pts,y0,y1,{step,g,v0=0}={})=>{const q=K.along(pts,step??(typeof y0==="function"||typeof y1==="function"?(far?5:3):99));
    for(let i=1;i<q.length;i++){const[a,b]=[q[i-1],q[i]],l0=at(y0,a[0],a[1]),l1=at(y0,b[0],b[1]),h0=Math.max(l0,at(y1,a[0],a[1])),h1=Math.max(l1,at(y1,b[0],b[1]));
      if(h0-l0+h1-l1>.02)K.quad(k,[a[0],l0,a[1]],[b[0],l1,b[1]],[b[0],h1,b[1]],[a[0],h0,a[1]],[[a[2],l0-v0],[b[2],l1-v0],[b[2],h1-v0],[a[2],h0-v0]],g);}};
  // Horizontal bands one above the other: [material, height], repeated from y0 to the top.
  K.bands=(pts,y0,y1,rows,o={})=>{const top=typeof y1==="function"?Math.max(...K.along(pts,3).map(p=>y1(p[0],p[1]))):y1,foot=typeof y0==="function"?Math.min(...K.along(pts,3).map(p=>y0(p[0],p[1]))):y0;
    let y=foot;for(let i=0;y<top-.02;i++){const[k,h]=rows[i%rows.length],a=y,b=Math.min(top,y+h),lo=typeof y0==="function"?(x,z)=>Math.min(Math.max(a,y0(x,z)),Math.max(b,0)):a,hi=typeof y1==="function"?(x,z)=>Math.max(at(lo,x,z),Math.min(b,y1(x,z))):b;K.wall(k,pts,lo,hi,{...o,v0:foot});y=b;}};
  K.flat=(k,pts,y,{g=body,down=false}={})=>{for(const t of T.ShapeUtils.triangulateShape(pts.map(([x,z])=>new T.Vector2(x,-z)),[])){
    let q=t.map(i=>pts[i]);const turn=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])<0;if(turn===down)q.reverse();
    const c=q.map(p=>[p[0],at(y,p[0],p[1]),p[1]]);K.quad(k,c[0],c[1],c[2],c[2],[...q,q[2]].map(p=>[p[0],-p[1]]),g);}};
  K.out=(pts,d)=>pts.map((b,i)=>{const a=pts[Math.max(0,i-1)],c=pts[Math.min(pts.length-1,i+1)],x=c[0]-a[0],z=c[1]-a[1],l=Math.hypot(x,z);return[b[0]-z/l*d,b[1]+x/l*d];});

  // A bar with a square section that follows a path: `a` and `b` are its inner and outer distance from it, `lid` cuts it.
  K.strip=(k,pts,y,h,a,b,{lid,foot,step=99,g}={})=>{const i=K.along(K.out(pts,a),step),o=K.along(K.out(pts,b),step);
    if(i.length!==o.length)return pts.slice(1).forEach((p,n)=>K.strip(k,[pts[n],p],y,h,a,b,{lid,foot,g,step}));
    for(let n=1;n<i.length;n++){const[p,q,r,s]=[i[n-1],i[n],o[n],o[n-1]];if(lid&&(lid(p[0],p[1])<y+h||lid(q[0],q[1])<y+h)||foot&&(foot(p[0],p[1])>y||foot(q[0],q[1])>y))continue;
      const P=(v,w)=>[v[0],w,v[1]],f=[[p[2],0],[q[2],0],[q[2],h],[p[2],h]];
      K.quad(k,P(s,y),P(r,y),P(r,y+h),P(s,y+h),f,g);K.quad(k,P(q,y),P(p,y),P(p,y+h),P(q,y+h),f,g);K.quad(k,P(s,y+h),P(r,y+h),P(q,y+h),P(p,y+h),f,g);K.quad(k,P(p,y),P(q,y),P(r,y),P(s,y),f,g);}};
  // Points along a path at a fixed distance: [x, z, outward x, outward z, distance].
  K.walk=(pts,step,d=0,start=0)=>{const o=[];let u=0,next=start;for(let i=1;i<pts.length;i++){const[a,b]=[pts[i-1],pts[i]],x=b[0]-a[0],z=b[1]-a[1],l=Math.hypot(x,z),nx=-z/l,nz=x/l;for(;next<=u+l+1e-6;next+=step){const f=(next-u)/l;o.push([a[0]+x*f+nx*d,a[1]+z*f+nz*d,nx,nz,next]);}u+=l;}return o;};
  K.inside=(poly,x,z)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const[a,b]=poly[i],[p,q]=poly[j];if(b>z!==q>z&&x<(p-a)*(z-b)/(q-b)+a)c=!c;}return c;};
  K.lights=[];
  W.roof(K);W.walls(K);W.canopies(K);W.square(K);
  // Close by: what stands behind the glass, the open canopies, doors, signs, gutters and the sculpture itself.
  if(!far)for(const f of Object.values(W.close))f(K);
  for(const[g,by]of bags)for(const[k,{p,u,n}]of by){const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.setAttribute("uv",new T.Float32BufferAttribute(u,2));q.setAttribute("normal",new T.Float32BufferAttribute(n,3));g.add(new T.Mesh(q,k));}
  const from=([x,y,z],[a,b,c],fieldOfView,more)=>{const d=[x-a,y-b,z-c],distance=Math.hypot(...d);return{target:[a,b,c],theta:Math.atan2(d[0],d[2]),phi:Math.acos(d[1]/distance),distance,fieldOfView,...more};};
  // Old rain on the stone, the parapets and the roof: runs only below real edges.
  if(!far){const aged=window.HK_PROPS.weather({hk});aged(m.stone,"stone",{runs:.3,foot:.3,broad:.08});aged(m.course,"stone",{runs:.3,foot:.2,broad:.08});aged(m.band,"paint",{runs:.75,broad:.08,top:.3});aged(m.louvre,"paint",{runs:.12});aged(m.grey,"tile",{broad:.06,top:.12});aged(m.cream,"tile",{broad:.07,top:.14});aged(m.roof,"tile",{broad:.2,top:.5});aged.finish(root);
    // After dark the halls and the underside of the arch are lit in gold.
    K.lights.push([m.soffit,.5,.5],[m.eave,.3,.5]);const own=new Map([m.soffit,m.eave].map(k=>[k,k.emissive.clone()]));
    root.userData.setPreviewView=view=>{const night=view==="night";for(const[k,a,b]of K.lights)k.emissiveIntensity=night?b:a;for(const[k,c]of own)night?k.emissive.set(k===m.soffit?"#7d6c3c":"#57482a"):k.emissive.copy(c);hk.strength.value=night?.16:1;};}
  return P.done({
    harbour:from([-30,6,330],[2,30,60],44),
    roof:from([120,230,260],[0,45,10],40),
    eaves:from([-64,2.5,138],[-14,44,118],62),
    promenade:from([-112,2,122],[-62,18,84],58),
    flower:from([-98,1.7,101],[-91.3,3.6,90.5],52),
    east:from([-215,28,60],[-70,28,-6],46),
    west:from([250,22,120],[50,28,10],42),
    entrance:from([118,1.8,-62],[84,20,-18],66),
    night:from([-30,8,300],[-2,32,70],46,{lightScale:[.16,.16,.24],exposure:1.1})
  });
};
