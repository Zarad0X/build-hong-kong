// 會展廣場 · Convention Plaza: the old wing of the Convention and Exhibition Centre with the Grand Hyatt,
// the Renaissance Harbour View, the office tower and the apartments on one podium.
//
// Metres. +X runs along Harbour Road (bearing 85.4°), +Z to Harbour Road, −Z to the harbour, y = 0 is the street
// (3.9 mPD). Outlines, roof heights and the feet of the stone bands: official 3D model and the Lands Department
// building record. Colours, panes, what is glass and what is louvre: photographs of 2014 to 2026.
//
// convention-plaza.js (frame, materials, views), towers.js, podium.js, roof.js (the garden), link.js (the whole atrium
// link up to the wall of the new wing).
window.CONVENTION_PLAZA=window.CONVENTION_PLAZA||{};
window.buildConventionPlaza=detail=>{
  const P=window.makeLandmarkParts("convention-plaza",detail),{T,hk,root,far,pi,mat,box,beam,tube,body}=P,S=window.CONVENTION_PLAZA;
  const group=name=>{const g=new T.Group();g.name="convention-plaza_"+name;root.add(g);return g;};
  const garden=group("garden"),link=group("link"),porch=far?null:group("porch"),ground=P.ground;
  // Close by, what stands above the podium has a group of its own: the rain marks of close/kit.js are drawn for the rest only.
  const high=far?null:group("high"),where=(g,y)=>high&&g===body&&y>52.05?high:g;
  const clad=window.HK_PROPS.cladding({hk,across:60,roofs:60,seed:"convention-plaza"});
  // Close by there are rooms behind the glass: `room` is [kind, options] of HK_PROPS.rooms.
  const rooms=far?null:window.HK_PROPS.rooms({hk,seed:"convention-plaza"}),wide=new Map(),deep=new Map();
  const pane=(sky,town,{room,sunk=.14,see,...o}={})=>{const k=mat(town,.2,.1,see&&!far?{transparent:true,opacity:see,depthWrite:false}:{});if(room&&rooms)rooms(k,...room);clad.glass(k,{sky,town,uv:true,mirror:far?.92:.8,...o});wide.set(k,o.pane[0]);deep.set(k,sunk);return k;};
  // Mirror glass: what it gives back differs with the side it faces. South and east, clear sky (se26): #536782 to
  // #58759c, low down the dark towers across the road; west in the afternoon (sw23): #8d9daf to #a6bfd5; north, open
  // harbour sky (gh15, nw19a): #bcc3c6, hardly blue. Central Plaza (374 m) stands across Harbour Road.
  const mirrors=({tone=c=>c,...o})=>{const side=(sky,town,up,more)=>pane(tone(sky),tone(town),{up:tone(up),...more,...o});return{
    n:side("#b4bfc8","#56626d","#98a5af",{roofs:0}),s:side("#9fb8d3","#2c3b4b","#57759b",{roofs:95,across:70}),
    e:side("#86a3c6","#22364a","#325681",{roofs:50,across:60}),w:side("#bccddd","#374a5c","#7c9bbd",{roofs:38,across:80})};};
  const shade=(f,warm=0)=>c=>"#"+[1,3,5].map((i,j)=>Math.max(0,Math.min(255,Math.round(parseInt(c.slice(i,i+2),16)*f+warm*(1-j)))).toString(16).padStart(2,"0")).join("");
  // Crystals of the granite (on20, hr21e): black, grey, white and a little pink, uneven grains of 2 to 12 mm, painted once
  // on a tile of 1.1 m. Filtered like any picture, so they melt into the plain tone of the stone a few metres away.
  const grain=far?null:hk.canvas(1024,1024,(c,w,h)=>{const r=hk.rng(4711);c.fillStyle="#828180";c.fillRect(0,0,w,h);
    const chip=(R,fill)=>{const x=r()*w,y=r()*h,n=5+Math.floor(r()*4),a=r()*6.3,s=.55+r()*.9;c.fillStyle=fill;for(const[u,v]of x<14||y<14?[[0,0],[w,0],[0,h],[w,h]]:[[0,0]]){c.beginPath();for(let i=0;i<n;i++){const t=a+i/n*6.283,q=R*(.5+((i*7+n)%5)/6);c.lineTo(x+u+Math.cos(t)*q*s,y+v+Math.sin(t)*q/s);}c.closePath();c.fill();}};
    for(let i=0;i<9000;i++)chip(3+r()*6,["#9a9895","#93908c","#a19c95","#8f8783"][i%4]);for(let i=0;i<8200;i++)chip(1.6+r()*r()*7,["#57575a","#66656a","#4c4c50","#737176"][i%4]);for(let i=0;i<5200;i++)chip(1.4+r()*3.4,["#acaaa6","#b2afa9","#a89f98"][i%3]);});
  if(grain)grain.wrapT=T.RepeatWrapping;
  const crystals=`vec3 gn=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);
    vec2 gp=abs(gn.y)>.7?hkPos.xz:vec2(abs(gn.x)>abs(gn.z)?hkPos.z:hkPos.x,hkPos.y);
    outgoingLight*=mix(vec3(1.),texture2D(cpGrain,gp/1.1).rgb*texture2D(cpGrain,gp.yx/1.73+.37).rgb*12.8,.4);`;
  const stone=(color,size,{plain=false,...o}={})=>{const base=mat(color,.82,0);if(!far&&!plain)hk.shader(base,"convention-plaza-granite",crystals,{cpGrain:{value:grain}},"uniform sampler2D cpGrain;");const k=clad.tile(base,{color,grout:"#8b867f",size,joint:8,vary:.045,gloss:.08,uv:true,...(far?{}:{relief:3}),...o});metric.add(k);return k;},metric=new Set();
  const m={
    hotel:mirrors({tone:shade(1.03),pane:[1.14,3.029],joint:40,line:"#63696b",tilt:.4,bow:.7,sunk:.12,mirror:far?.92:.82,room:["hotel",{cell:[3.42,3.029],lit:.1,hang:[.5,.3,.02,.1],cloth:["#a8a292","#9a9382","#b0aa9c","#8f887a"],glass:"#7f908d"}]}),
    office:mirrors({tone:shade(.95),pane:[1.34,3.221],joint:40,line:"#63696b",tilt:.4,bow:.7,sunk:.12,mirror:far?.92:.82,room:["office",{cell:[4.02,3.221],lit:.16,glass:"#7c8c8c"}]}),
    podium:mirrors({tone:shade(.84),pane:[1.5,2.15],joint:45,line:"#4f5658",tilt:.55,bow:1,mirror:far?.9:.8,room:["hall",{cell:[9,4.3],depth:9,lit:.3,glass:"#7d8b89"}]}),
    stone:stone("#a8a29c",[1500,700],{bond:0}),frame:stone("#a59f99",[1500,1000]),column:stone("#d3d0cb",[1250,1500],{grout:"#8f8b86"}),band:stone("#9d9791",[1500,1000]),...far?{}:{frameIn:stone("#a59f99",[1500,1000]),bandIn:stone("#a09a94",[1500,1000]),stoneIn:stone("#a8a29c",[1500,700],{bond:0})},belt:stone("#9c9690",[1500,700],{bond:0}),steel:mat("#5d605f",.6,0),soffit:clad.tile(mat("#8f8a84",.9,0,{emissive:"#5d5750",emissiveIntensity:.25}),{color:"#8f8a84",grout:"#6f6a65",size:[1500,1500],joint:12,bond:0,vary:.05,gloss:.05,uv:true}),inlay:mat("#2a2a2c",.8,0),
    louvre:clad.metal(mat("#85827f",.6,.1),{sky:"#a5a29f",town:"#7b7876",ribs:{pitch:280,width:110,depth:130,behind:.3},matte:.8}),
    across:clad.metal(mat("#c3c2c2",.6,.1),{sky:"#a5a4a4",town:"#858485",ribs:{pitch:300,width:150,depth:200,run:"across",behind:.02},matte:.8}),
    // The same blades in the shade, south-east corner and east wall: far darker than the stone (hr21a, se26).
    acrossDark:clad.metal(mat("#7b7b7c",.6,.1),{sky:"#6a6a6b",town:"#4d4d4f",ribs:{pitch:300,width:150,depth:200,run:"across",behind:.02},matte:.85}),
    // Rows at the foot of the south-west corner: nearly black behind the blades (ap14, sw23).
    night:clad.metal(mat("#3f4143",.6,.1),{sky:"#54575a",town:"#323436",ribs:{pitch:220,width:80,depth:150,run:"across",behind:.03},matte:.85}),
    slot:pane("#3f4b57","#171c21",{up:"#2c353e",pane:[1.1,3.03],joint:60,line:"#14181b",roofs:60,mirror:far?.7:.6}),
    gap:mat("#23262a",.95,0),groove:mat("#565a5e",.9,0),dark:pane("#6a7372","#262b2b",{room:["hall",{cell:[8,4],depth:8,lit:.35}],pane:[1.5,3],joint:50,line:"#4b5354",roofs:60,mirror:.55}),
    lounge:pane("#8a9a98","#1e2827",{see:.58,pane:[1.5,6.5],joint:45,line:"#3b4443",roofs:30,across:30,mirror:far?.6:.46}),hall:pane("#8fa09c","#2e3b3a",{see:.2,pane:[2.4,5.6],joint:50,line:"#5f6c6a",roofs:0,mirror:far?.5:.26}),bar:pane("#77889a","#1b2530",{see:.56,pane:[1.45,5.7],joint:45,line:"#565b5b",roofs:40,mirror:far?.6:.52}),porch:pane("#a3bcc0","#35484d",{see:.28,pane:[1.5,7.4],joint:30,line:"#26302e",roofs:70,across:52,tilt:.5,bow:.9,mirror:far?.6:.4}),
    // The great window over the porch: blue-green and mirroring, only the floors show faintly (se26).
    high:pane("#9fbdc0","#3f595f",{up:"#6d9095",see:.6,pane:[1.5,6],joint:50,line:"#2f3d3d",roofs:80,across:60,mirror:far?.8:.74}),
    // The low strip over the lobby bar: dark green glass, pale curtains behind (rf21: #545b5a).
    strip:pane("#84958d","#46534f",{up:"#5f6e68",pane:[1.45,1.7],joint:45,line:"#3a4341",roofs:40,mirror:far?.8:.6,room:["hotel",{cell:[2.9,1.7],lit:.05,hang:[.9,.05,.02,.02],cloth:["#7d8f84","#869789","#788a7f","#8b9b8e"],glass:"#6c7b74"}]}),
    clear:pane("#8a9896","#232a29",{see:.16,pane:[2.4,3.4],joint:45,line:"#3c4241",roofs:0,mirror:far?.5:.2}),dusk:mat("#40372f",.95,0),slim:mat("#242b2a",.5,.2),blade:mat("#8f8e8e",.7,.1),
    green:pane("#a3b8af","#50665e",{see:.3,sunk:.1,pane:[3,3.32],joint:50,line:"#7c8883",roofs:0,mirror:far?.6:.24}),
    // Low window strip at the foot of the link: dark blue-green, a bar every 3 m (January 2019, October 2020).
    strip:pane("#7d9096","#1f2a2f",{see:.72,pane:[3,2.1],joint:60,line:"#7f8584",roofs:0,mirror:far?.6:.42}),
    // East side of the link (m21, e16): fine-ribbed grey-green panels, green glass, the dark behind the rods.
    ribbed:clad.metal(mat("#a0a9a5",.6,.1),{sky:"#a6afab",town:"#848d89",ribs:{pitch:130,width:60,depth:40,run:"across",behind:.62},matte:.85}),jade:pane("#7c9f8f","#4b6e5f",{sunk:.08,pane:[2.2,.9],joint:40,line:"#3c5148",roofs:0,mirror:far?.3:.24}),well:mat("#3b3e44",.95,0),
    greenDeep:pane("#7f9198","#2c3639",{see:.22,sunk:.3,pane:[3,3.32],joint:50,line:"#596466",roofs:0,mirror:far?.6:.34}),dim:mat("#4a4a48",.95,0),linkRoof:stone("#aaa79f",[1200,1200],{bond:0,vary:.1,joint:22,grout:"#7d7a73",plain:true}),
    white:mat("#dcdcd6",.6,.1),render:stone("#bdbab4",[1500,600],{grout:"#96938d",vary:.05,plain:true}),post:mat("#bfbeb8",.8,0),drum:mat("#d3d2cf",.55,0,{emissive:"#b4b4b2",emissiveIntensity:1,
      // Daylight from the road falls on the front of the porch columns and dies away round them.
      emissiveMap:hk.canvas(128,4,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);for(const[t,v]of[[0,232],[.12,255],[.3,150],[.5,96],[.72,120],[.9,200],[1,232]])g.addColorStop(t,`rgb(${v},${v},${v})`);c.fillStyle=g;c.fillRect(0,0,w,h);})}),grey:mat("#8c8c8a",.85,0),warm:mat("#e9c990",.7,0,{emissive:"#c8954a",emissiveIntensity:.55}),under:clad.tile(mat("#85837e",.9,0,{emissive:"#4b4a46",emissiveIntensity:.3}),{color:"#85837e",grout:"#63625e",size:[3000,1200],joint:20,bond:0,vary:.05,gloss:.05,uv:true}),lamp:mat("#fff4dc",.5,0,{emissive:"#ffe9bd",emissiveIntensity:1}),
    concrete:mat("#9b968d",.92,0),paving:stone("#a39b92",[900,450],{bond:.5,vary:.12}),road:mat("#5d5b58",.97,0),court:stone("#7a7168",[300,150],{bond:.5,vary:.12,joint:8,grout:"#655e57"}),seam:mat("#33373a",.95,0),
    rim:mat("#96866a",.9,0),roof:stone("#a39a80",[900,900],{bond:0,vary:.1}),roofGreen:mat("#8b9474",.95,0),plant:mat("#a8a79f",.8,.05),
    terrace:stone("#b0a394",[600,600],{bond:0,vary:.1}),deck:mat("#8f7a5e",.9,0),slat:mat("#9a8158",.8,0),soil:mat(far?"#51603c":"#4a4636",1,0),lawn:mat("#4c6626",1,0),tennis:mat("#5f7d5a",.95,0),tennisOut:mat("#7f9a6c",.95,0),line:mat("#dfe5dc",.9,0),
    lagoon:stone("#4b9fa8",[600,600],{grout:"#78bcc2",joint:22,bond:0,gloss:.4,vary:.08,relief:0,plain:true}),play:stone("#58a8a4",[400,400],{grout:"#86c2bd",joint:18,bond:0,gloss:.35,relief:0,plain:true}),blue:stone("#3a72b4",[400,400],{grout:"#6c9bcd",joint:18,bond:0,gloss:.4,relief:0,plain:true}),sky:pane("#8b9aa6","#39424a",{pane:[2,2],joint:90,line:"#8a8f90",roofs:0,mirror:.7}),black:mat("#1b1c1e",.7,.1)
  };
  deep.set(m.louvre,.22);deep.set(m.across,.16);deep.set(m.acrossDark,.16);deep.set(m.night,.3);deep.set(m.slot,.12);deep.set(m.ribbed,.1);deep.set(m.well,.3);for(const k of[m.louvre,m.night])wide.set(k,1.5);wide.set(m.across,1.15);wide.set(m.acrossDark,1.3);
  const plants=window.HK_PROPS.grove({group:garden,seed:"convention-plaza"},detail);
  const K={...P,plants,S,m,rooms,clad,deep,metric,ground,garden,link,porch,high,far};
  const bags=new Map(),bag=(k,g=body)=>{if(!bags.has(g))bags.set(g,new Map());const by=bags.get(g);if(!by.has(k))by.set(k,{p:[],u:[],n:[]});return by.get(k);};
  const push=(o,p,uv,n)=>{const[a,b,c]=p;let q=n;if(!q){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],w=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...w)||1;q=p.map(()=>w.map(e=>e/l));}
    p.forEach((e,i)=>{o.p.push(...e);o.u.push(...uv[i]);o.n.push(...q[i]);});};
  K.quad=(k,a,b,c,d,uv=[[0,0],[1,0],[1,1],[0,1]],g,n)=>{const o=bag(k,where(g??body,Math.min(a[1],b[1],c[1],d[1]))),p=[a,b,c,d];for(const t of[[0,1,2],[0,2,3]])push(o,t.map(i=>p[i]),t.map(i=>uv[i]),n&&t.map(i=>n[i]));};
  // Boxes from their limits; stone keeps its slabs in metres.
  K.B=(k,x0,x1,y0,y1,z0,z1,g=body)=>{g=where(g,Math.min(y0,y1));
    if(!metric.has(k)&&!wide.has(k))return box(g,k,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0));
    if(x0>x1)[x0,x1]=[x1,x0];if(z0>z1)[z0,z1]=[z1,z0];const U=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];
    K.quad(k,[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],U(x0,x1,y0,y1),g);K.quad(k,[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],U(-x1,-x0,y0,y1),g);
    K.quad(k,[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],U(-z1,-z0,y0,y1),g);K.quad(k,[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],U(z0,z1,y0,y1),g);
    K.quad(k,[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],U(x0,x1,-z1,-z0),g);K.quad(k,[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],U(x0,x1,z0,z1),g);};
  K.post=(k,x,y0,y1,z,r,g=body)=>{if(!metric.has(k))return tube(g,k,x,(y0+y1)/2,z,r,y1-y0);
    const n=far?10:28,s=Math.max(1,Math.round(2*pi*r/1.25))*1.25;for(let i=0;i<n;i++){const[a,b]=[i/n,(i+1)/n],P=(t,y)=>[x+r*Math.sin(2*pi*t),y,z+r*Math.cos(2*pi*t)],N=t=>[Math.sin(2*pi*t),0,Math.cos(2*pi*t)];K.quad(k,P(a,y0),P(b,y0),P(b,y1),P(a,y1),[[a*s,0],[b*s,0],[b*s,y1-y0],[a*s,y1-y0]],g,[N(a),N(b),N(b),N(a)]);}};
  // A wall from a to b, seen from its right-hand side when walking backwards: west to east faces +z. Rows [foot, top,
  // material, where the panes start]. The rows lie side by side, nothing is laid over anything. `cuts`: openings [u0,u1,y0,y1].
  const facing=(a,b)=>{const x=b[1]-a[1],z=b[0]-a[0],l=Math.hypot(x,z);return z/l>.8?"s":z/l<-.35?"n":x<0?"e":"w";};
  K.wall=(a,b,rows,{cuts=[],g,flush=false}={})=>{
    const w=Math.hypot(b[0]-a[0],b[1]-a[1]),at=(u,y)=>[a[0]+(b[0]-a[0])*u/w,y,a[1]+(b[1]-a[1])*u/w],side=facing(a,b);
    // Close by the glass and the louvres stand back from the stone, with ledge, head and jambs, and upright bars between the panes.
    const back=far||flush?()=>0:k=>deep.get(k?.n??k)??0,inn=[(b[1]-a[1])/w,-(b[0]-a[0])/w],At=(u,y,d)=>{const p=at(u,y);return[p[0]+inn[0]*d,y,p[2]+inn[1]*d];};
    const us=[...new Set([0,w,...cuts.flatMap(c=>[c[0],c[1]])])].filter(u=>u>=0&&u<=w).sort((p,q)=>p-q);
    for(let i=1;i<us.length;i++){
      const[u0,u1]=[us[i-1],us[i]],cut=cuts.find(c=>c[0]<=u0+.001&&c[1]>=u1-.001);
      for(const[y0,y1,k,v0=y0]of rows){
        if(y1-y0<.01)continue;
        const d=back(k);for(const[p,q]of cut?[[y0,Math.min(y1,cut[2])],[Math.max(y0,cut[3]),y1]]:[[y0,y1]])if(q-p>.01)
          K.quad(k.n?k[side]:k,At(u0,p,d),At(u1,p,d),At(u1,q,d),At(u0,q,d),[[u0,p-v0],[u1,p-v0],[u1,q-v0],[u0,q-v0]],g);
      }
    }
    if(far||flush)return;
    const R=rows.filter(([p,q])=>q-p>.01),L=m.stone;let bars;
    R.forEach(([y0,y1,k],i)=>{const d=back(k),below=i&&Math.abs(R[i-1][1]-y0)<.01?back(R[i-1][2]):0;
      if(d>below&&!(i===0&&y0<.1))K.quad(L,At(0,y0,below),At(w,y0,below),At(w,y0,d),At(0,y0,d),[[0,0],[w,0],[w,d],[0,d]],g);if(d<below)K.quad(L,At(0,y0,below),At(w,y0,below),At(w,y0,d),At(0,y0,d),[[0,0],[w,0],[w,d],[0,d]],g);
      if(d&&(i===R.length-1||R[i+1][0]-y1>.01))K.quad(L,At(0,y1,d),At(w,y1,d),At(w,y1,0),At(0,y1,0),[[0,0],[w,0],[w,d],[0,d]],g);
      if(!d)return;const J=k===m.porch||k===m.high?m.slim:L;K.quad(J,At(0,y0,0),At(0,y0,d),At(0,y1,d),At(0,y1,0),[[0,0],[d,0],[d,y1-y0],[0,y1-y0]],g);K.quad(J,At(w,y0,d),At(w,y0,0),At(w,y1,0),At(w,y1,d),[[0,0],[d,0],[d,y1-y0],[0,y1-y0]],g);
      const s=wide.get(k.n??k);if(k===m.across||k===m.acrossDark){for(let u=s;u<w-.2;u+=s)box(g??body,m.blade,...At(u,(y0+y1)/2,d-.03),.06,y1-y0,.06,Math.atan2(a[1]-b[1],b[0]-a[0]));return;}
      if(s&&w>1)bars=bars?[bars[0],y1,bars[2],Math.min(d,bars[3])]:[y0,y1,s,d];});
    if(bars){const[p,q,s,d]=bars,r=Math.atan2(a[1]-b[1],b[0]-a[0]);for(let u=s;u<w-.2;u+=s){const open=cuts.filter(c=>u>c[0]&&u<c[1]);if(open.length)continue;const c=At(u,(p+q)/2,d-.02),thin=R.some(e=>e[2]===m.porch||e[2]===m.high);box(g??body,thin?m.slim:m.steel,...c,thin?.025:.04,q-p,.04,r);}}
  };
  // A flat polygon; seen from above, or from below.
  K.flat=(k,pts,y,{g,down=false}={})=>{
    const f=typeof y==="function"?y:()=>y,o=bag(k,where(g??body,typeof y==="function"?0:y));
    for(const t of T.ShapeUtils.triangulateShape(pts.map(([x,z])=>new T.Vector2(x,-z)),[])){
      const[a,b,c]=t.map(i=>pts[i]),turn=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<0;
      const q=turn!==down?[a,b,c]:[a,c,b];push(o,q.map(e=>[e[0],f(...e),e[1]]),q.map(e=>[e[0],-e[1]]));
    }
  };
  // Walls go round so that they face outwards.
  const area=p=>p.reduce((s,[x,z],i)=>{const[u,t]=p[(i+1)%p.length];return s+x*t-z*u;},0);
  K.round=p=>area(p)<0?p:[...p].reverse();
  K.edges=(p,f)=>{const q=K.round(p);q.forEach((a,i)=>f(a,q[(i+1)%q.length]));};
  K.prism=(k,pts,y0,y1,{g,cap=k,under=false}={})=>{K.edges(pts,(a,b)=>K.wall(a,b,[[y0,y1,k]],{g}));K.flat(cap,pts,y1,{g});if(under)K.flat(k,pts,y0,{g,down:true});};
  K.inset=(pts,d)=>{const p=K.round(pts),n=p.length;return p.map((b,i)=>{
    const a=p[(i+n-1)%n],c=p[(i+1)%n],u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]],lu=Math.hypot(...u),lv=Math.hypot(...v);
    const nu=[u[1]/lu,-u[0]/lu],nv=[v[1]/lv,-v[0]/lv],k=d/Math.max(.35,1+nu[0]*nv[0]+nu[1]*nv[1]);return[b[0]+(nu[0]+nv[0])*k,b[1]+(nu[1]+nv[1])*k];});};

  S.towers(K);S.podium(K);S.roof(K);S.link(K);
  if(!far){const{kit,finish,...parts}=S.close;K.detail=detail;kit(K);for(const f of Object.values(parts))f(K);K.gather();K.finish=finish;}
  for(const[g,by]of bags)for(const[k,{p,u,n}]of by){const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.setAttribute("uv",new T.Float32BufferAttribute(u,2));q.setAttribute("normal",new T.Float32BufferAttribute(n,3));g.add(new T.Mesh(q,k));}
  const from=([x,y,z],[a,b,c],fieldOfView,more)=>{const d=[x-a,y-b,z-c],distance=Math.hypot(...d);return{target:[a,b,c],theta:Math.atan2(d[0],d[2]),phi:Math.acos(d[1]/distance),distance,fieldOfView,...more};};
  plants.plant("garden");rooms?.finish(root);
  const model=P.done({
    orbit:from([250,190,330],[0,62,-5],38),
    harbour:from([-190,40,-250],[-20,62,-20],46),
    entrance:from([24,1.8,92],[2,17,36],62),
    porch:from([-116,3.6,-58],[-88,15,-22],60),
    hyatt:from([-99.5,5.2,-20],[-84,6,-15.5],70),
    renaissance:from([125,1.7,-54],[99,5.5,-35],52),
    link:from([-84,1.8,-134],[-40,20,-84],66),
    garden:from([-12,128,78],[2,50,-8],50),
    roof:from([-20,330,60],[2,90,-2],40),
    night:from([-150,3,-190],[-30,52,-30],58,{lightScale:[.2,.2,.3],exposure:1.5})
  });
  K.finish?.(K);return model;
};
