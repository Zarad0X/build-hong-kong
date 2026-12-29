// Sheraton Hong Kong, near: the lifts, lamps and signs, the shops one by one, the sunken corner at Middle Road, the hotel's steps
// and doors, a lobby behind them, the pool terrace and the roof garden. Same frame as sheraton.js (x east, z south).
window.SheratonClose=k=>{
  const {T,hk,root,std,face,block,slabTop,rod,line,plan,range,M,clad,lived,over,metal,view,P,HS,Y0,HEAD,NM,WM,SM,NX,NE,SX,NZ,R,WALL,HOLES,FINS,pierX,OX,OZ,tower,podium,corner,hotel,shops,roof,garden,ground,poster,clear,lit,text,solid,raised,sans,hei,serif,canopy,green,gx,gz,rooms,blueSigns}=k;
  const warm=(c,i=.3,r=.75)=>std(c,r,0,{emissive:c,emissiveIntensity:i}),under=(g,m,x0,x1,z0,z1,y)=>face(g,m,[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],[[x0,z0],[x1,z0],[x1,z1],[x0,z1]]);
  const C={bulb:warm("#ffd592",1.1),cool:warm("#eef3f5",.9),orange:warm("#7a756c",0),mapLight:warm("#e9e3bd",.35),
    see:clad.glass(std("#8a9a93",.05,.1,{transparent:true,opacity:.16,depthWrite:false}),{...view,sky:"#a9b5b2",town:"#4d5854",mirror:.20,pane:[2,3.1],joint:0}),
    rim:clad.glass(std("#9fb5ad",.06,.1,{transparent:true,opacity:.26,side:T.DoubleSide,depthWrite:false}),{...view,mirror:.16,pane:[1.5,1.1],joint:10,line:"#7f9189"}),
    green:clad.glass(std("#7f9a90",.08,.1,{transparent:true,opacity:.5,side:T.DoubleSide,depthWrite:false}),{...view,mirror:.22,pane:[1.05,3.4],joint:0}),
    chrome:metal("#c4c5c0"),brass:std("#a98544",.4,.55),iron:std("#1a1a1b",.45,.4),
    granite:clad.tile(std("#aaa49b",.7),{color:"#aaa49b",second:"#938d85",share:.3,grout:"#55524e",size:[900,600],joint:4,bond:0,vary:.06,gloss:.10,uv:true}),
    step:clad.tile(std("#b8b4ac",.8),{color:"#b8b4ac",grout:"#6b6863",size:[1200,300],joint:5,bond:0,vary:.05,gloss:.06,uv:true}),
    bandGrey:clad.metal(std("#a09c94",.45,.3),{sky:"#bab7ae",town:"#7d7972",panel:[1.9,.45],joint:8,line:"#45423c",matte:.45,vary:.04,roofs:44,uv:true}),
    beam:clad.metal(std("#c4bdb0",.35,.3),{sky:"#dcd6c9",town:"#a19a8d",panel:[2.4,5],joint:8,line:"#5b574f",finish:"brushed",matte:.35,vary:.03,roofs:44,uv:true})
  };
  // What a room is made of. Lit from inside, so every surface carries some light of its own.
  const glowing=(c,i,e="#ffcf8a")=>std(c,.75,0,{emissive:e,emissiveIntensity:i});
  const Q={cream:glowing("#dfcda6",.42),oak:warm("#b98d55",.5),dark:warm("#2c2621",.2),coal:warm("#141414",.08),grey:warm("#7d776c",.35),white:glowing("#ece5d2",.45,"#ffe0b0"),taupe:warm("#8f7b62",.4),floor:warm("#b09a78",.38),teal:warm("#79b7ba",.40),wood:warm("#6b472c",.22),red:warm("#a8202c",.25),slate:warm("#3d4749",.18)};
  const INK="#f4f1ea";
  // Adverts change: these are pictures of our own in the colours and kinds the photographs of 2023-01 show (people, a watch, swatches), no two alike.
  const wash=(c,W,H,a,b,x=.3,y=.25,glow_="rgba(255,255,255,.35)")=>{let g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);g=c.createRadialGradient(W*x,H*y,0,W*x,H*y,Math.max(W,H)*.6);g.addColorStop(0,glow_);g.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(0,0,W,H);};
  const greek=(c,x,y,w,h,rows,color,seed=1)=>{const r=hk.rng(seed);c.fillStyle=color;for(let i=0;i<rows;i++){const t=h/rows;let u=0;const e=w*(i===rows-1?.6:.85+.15*r());while(u<e){const a=t*(.3+1.1*r());c.fillRect(x+u,y+i*t,Math.min(a,e-u),t*.52);u+=a+t*.22;}}};
  // A person eight heads tall, lit from the left; cut off by the frame it is a portrait.
  const person=(c,x,y,h,{skin=["#e0b394","#8a5a42"],hair="#1b1411",dress=["#c9323a","#6d1119"],legs=skin,bag,flip=1,long=5.4,short=false}={})=>{const u=h/8,X=a=>x+flip*a*u,Y=a=>y+a*u,g=([a,b],w=1)=>{const l=c.createLinearGradient(X(-w),0,X(w),0);l.addColorStop(0,a);l.addColorStop(1,b);return l;},shape=(m,p)=>{c.fillStyle=m;c.beginPath();c.moveTo(X(p[0][0]),Y(p[0][1]));for(let i=1;i<p.length;i+=2)c.quadraticCurveTo(X(p[i][0]),Y(p[i][1]),X(p[i+1][0]),Y(p[i+1][1]));c.fill();},limb=(m,w,p)=>{c.strokeStyle=m;c.lineWidth=u*w;c.lineCap=c.lineJoin="round";c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(X(a),Y(b)):c.moveTo(X(a),Y(b)));c.stroke();};
    if(short)shape(hair,[[-.36,.5],[-.4,-.04],[0,-.08],[.42,-.04],[.36,.5],[0,.7],[-.36,.5]]);else shape(hair,[[-.42,.5],[-.45,-.05],[0,-.06],[.5,-.05],[.46,.7],[.55,1.3],[.3,1.55],[-.1,1.4],[-.36,1.5],[-.55,1.1],[-.42,.5]]);
    limb(g(legs),.34,[[-.25,long-.3],[-.3,6.3],[-.42,7.6]]);limb(g(legs),.34,[[.22,long-.3],[.42,6.3],[.32,7.6]]);limb(g(skin),.24,[[-.7,1.75],[-1.0,2.7],[-.45,3.35]]);
    shape(g(skin),[[-.16,.8],[-.15,1.2],[-.6,1.5],[0,1.8],[.6,1.5],[.15,1.2],[.16,.8],[0,.9],[-.16,.8]]);
    shape(g(dress),[[-.62,1.5],[-.85,1.55],[-.82,1.9],[-.45,2.4],[-.46,2.9],[-.75,3.6],[-.66,4.3],[-.7,long-.4],[-.62,long],[0,long+.15],[.66,long],[.72,long-.6],[.68,4.2],[.76,3.5],[.46,2.9],[.46,2.4],[.82,1.9],[.85,1.55],[.62,1.5],[.3,1.95],[0,1.95],[-.3,1.95],[-.62,1.5]]);
    limb(g(skin),.24,[[.7,1.75],[.95,2.7],[.2,3.1]]);shape(g(skin,.35),[[-.29,.45],[-.3,.08],[0,.08],[.3,.08],[.29,.45],[.27,.85],[0,1.02],[-.27,.85],[-.29,.45]]);shape(hair,[[-.33,.55],[-.4,.02],[.02,.02],[.42,.04],[.35,.6],[.3,.3],[.05,.2],[-.24,.24],[-.33,.55]]);
    c.fillStyle="rgba(40,18,14,.75)";for(const a of [-.12,.12])c.fillRect(X(a)-u*.055,Y(.52),u*.11,u*.035);c.fillStyle="rgba(150,40,40,.8)";c.fillRect(X(0)-u*.07,Y(.80),u*.14,u*.045);
    if(bag){c.fillStyle=bag;c.beginPath();c.moveTo(X(-.15),Y(3.2));c.lineTo(X(.65),Y(3.2));c.lineTo(X(.75),Y(3.95));c.lineTo(X(-.25),Y(3.95));c.fill();c.strokeStyle=bag;c.lineWidth=u*.06;c.beginPath();c.arc(X(.25),Y(3.2),u*.28,Math.PI,0);c.stroke();}};
  const cloth=(a,b,seed)=>(c,W,H)=>{wash(c,W,H,a,b);const r=hk.rng(seed);for(let i=0;i<14;i++){const x=W*(i/13+.05*r()),w=W*(.04+.06*r()),g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.4,"rgba(255,255,255,.35)");g.addColorStop(.6,"rgba(70,40,40,.22)");g.addColorStop(1,"rgba(70,40,40,0)");c.fillStyle=g;c.beginPath();c.moveTo(x,0);c.quadraticCurveTo(x+W*.06,H*.5,x-W*.03,H);c.lineTo(x+w-W*.03,H);c.quadraticCurveTo(x+w+W*.06,H*.5,x+w,0);c.fill();}},
    couple=(c,W,H)=>{c.fillStyle="#dcd6cd";c.fillRect(0,0,W,H);c.fillStyle="#2a2522";for(let i=0;i<5;i++)c.fillRect(0,H*(.12+i*.2),W*.4,H*.09);person(c,W*.35,H*.06,H*2.1,{short:true,dress:["#40332e","#17110f"]});person(c,W*.72,H*.02,H*2.2,{dress:["#e9e2d8","#8d8378"],hair:"#3a241a",flip:-1});},
    card=(c,W,H)=>{wash(c,W,H,"#1b1820","#0b0a0e",.5,.3,"rgba(120,110,150,.25)");c.strokeStyle=INK;c.lineWidth=W*.012;c.beginPath();c.arc(W/2,H*.26,W*.07,.6,5.7);c.stroke();greek(c,W*.2,H*.44,W*.6,H*.13,1,INK,4);greek(c,W*.32,H*.66,W*.36,H*.12,2,"#a9a3b4",5);},
    watch=(c,W,H)=>{wash(c,W,H,"#8157b5","#24123f",.5,.45,"rgba(255,190,240,.7)");for(const [r,k_,w] of [[.36,"#e6b765",.05],[.30,"#fff3d8",.03],[.24,"#b98a3c",.015]]){c.strokeStyle=k_;c.lineWidth=H*w;c.beginPath();c.ellipse(W/2,H/2,H*r*.62,H*r,.25,0,7);c.stroke();}c.fillStyle="#f8f2e6";c.beginPath();c.ellipse(W/2,H/2,H*.13,H*.21,.25,0,7);c.fill();c.strokeStyle="#33241a";c.lineWidth=H*.012;c.beginPath();c.moveTo(W*.5,H*.36);c.lineTo(W*.5,H*.5);c.lineTo(W*.62,H*.55);c.stroke();},
    team=(c,W,H)=>{wash(c,W,H,"#f6f8f9","#c5d4e2",.7,.2);c.strokeStyle="#24407c";c.lineWidth=H*.05;c.beginPath();c.arc(W*.09,H*.4,H*.2,0,7);c.stroke();person(c,W*.27,H*.03,H*2.0,{short:true,hair:"#1a1614",dress:["#22356b","#0f1838"]});person(c,W*.41,H*.10,H*1.9,{dress:["#6d7f93","#2d3947"],hair:"#4a3020",flip:-1});greek(c,W*.55,H*.18,W*.40,H*.60,2,"#2b69b3",8);},
    swatch=(c,W,H)=>{wash(c,W,H,"#fbf8f3","#e2dbd0",.2,.2);["#b3303a","#3b3f8f","#7a3a78","#c98a3a","#2f6b5c"].forEach((k_,i)=>{const x=W*(.10+i*.105),g=c.createLinearGradient(x,0,x+W*.08,0);g.addColorStop(0,k_);g.addColorStop(1,"#1d1a1d");c.fillStyle=g;c.fillRect(x,H*.2,W*.075,H*.26);});greek(c,W*.1,H*.6,W*.5,H*.2,2,"#7f7a74",11);person(c,W*.82,H*.08,H*2.2,{dress:["#d8c3ab","#8d6f55"],hair:"#5b3823"});},
    warmth=(c,W,H)=>{wash(c,W,H,"#8a5b3c","#2c1811",.75,.3,"rgba(255,196,130,.55)");person(c,W*.3,H*.05,H*2.6,{dress:["#d9b48c","#6b4226"],hair:"#24140d"});greek(c,W*.58,H*.3,W*.34,H*.12,1,"#f0dcc0",14);greek(c,W*.58,H*.55,W*.28,H*.14,2,"#c9a582",15);},
    leafy=(c,W,H)=>{wash(c,W,H,"#e3ebdc","#9db7a2",.25,.3,"rgba(255,255,230,.7)");const r=hk.rng(17);for(let i=0;i<26;i++){c.save();c.translate(W*(.02+.45*r()),H*(.2+.9*r()));c.rotate(-1.9+1.5*r());const g=c.createLinearGradient(0,0,H*.5,0);g.addColorStop(0,"#24513a");g.addColorStop(1,"#86b26c");c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(H*.2,-H*.11,H*.46,0);c.quadraticCurveTo(H*.2,H*.11,0,0);c.fill();c.restore();}const g=c.createLinearGradient(W*.52,0,W*.66,0);g.addColorStop(0,"#3d6d55");g.addColorStop(.3,"#eef6ea");g.addColorStop(1,"#2b4c3b");c.fillStyle=g;c.fillRect(W*.52,H*.32,W*.13,H*.7);c.fillStyle="#d8c48a";c.fillRect(W*.55,H*.16,W*.07,H*.16);greek(c,W*.72,H*.35,W*.22,H*.3,3,"#3f5a4b",18);},
    coast=(c,W,H)=>{wash(c,W,H,"#f3d9a6","#8fa9b6",.3,.35,"rgba(255,240,190,.9)");for(const [y_,k_,a] of [[.52,"#8d9aa3",.07],[.62,"#5f7480",.09],[.76,"#3c515c",.06]]){c.fillStyle=k_;c.beginPath();c.moveTo(0,H);for(let i=0;i<=24;i++)c.lineTo(W*i/24,H*(y_+a*Math.sin(i*.9+y_*20)-a*.6*Math.cos(i*.37)));c.lineTo(W,H);c.fill();}person(c,W*.24,H*.12,H*1.35,{short:true,dress:["#e0a92f","#8a5a12"],hair:"#2a1a12",legs:["#38424a","#161b1f"]});},
    mono=(flip,x)=>(c,W,H)=>{wash(c,W,H,"#8e9a92","#1f2826",x,.3,"rgba(225,235,225,.45)");person(c,W*x,H*.04,H*2.9,{short:true,skin:["#c9c4b8","#4d4a45"],hair:"#101212",dress:["#2a2d2e","#08090a"],flip});person(c,W*(x+.42*flip),H*.22,H*2.5,{skin:["#a8a49a","#3d3b38"],hair:"#17191a",dress:["#4c5250","#141616"],flip:-flip});c.fillStyle="#0c0f10";c.fillRect(W*(flip>0?.86:.0),0,W*.14,H);greek(c,W*(flip>0?.885:.025),H*.2,W*.09,H*.2,2,"#cfd3cc",21);};

  const texture=(size,W,H,paint)=>{const t=hk.canvas(W,H,paint);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/size[0],1/size[1]);t.anisotropy=8;return t;};

  // A potted fan palm: pleated round leaves on thin arching stalks.
  const leaf=std("#7d9a3a",.7,0,{side:T.DoubleSide,emissive:"#5d7a22",emissiveIntensity:.18}),stalk=std("#6f8038",.8);
  const fanPalm=(x,y,z,high,size,n,seed)=>{const q=hk.rng(seed*13+5);for(let i=0;i<n;i++){const t=i*2.4+q()*.6,up=.60+.75*((i*5)%n)/n,l=high*(.55+.35*q()),dir=[Math.cos(t)*Math.cos(up),Math.sin(up),Math.sin(t)*Math.cos(up)],hub=[x+dir[0]*l,y+dir[1]*l,z+dir[2]*l],s=size*(.8+.4*q());line(garden,stalk,[[x,y-.3,z],[x+dir[0]*l*.5,y+dir[1]*l*.62,z+dir[2]*l*.5],hub],.012,4);
      const o=[dir[0],dir[1]-.55,dir[2]],m=Math.hypot(...o),a=o.map(v=>v/m),b=[-Math.sin(t),0,Math.cos(t)],c=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],N=22,p=(j,r,h)=>{const w=(j/N-.5)*4.6;return hub.map((v,d)=>v+(a[d]*Math.cos(w)+b[d]*Math.sin(w))*r*s-(c[d]*h+(d===1?.22*r*r*s:0)));};
      for(let j=0;j<N;j++){const h=.03*s,tip=p(j+.5,1,h*.2+.05);face(garden,leaf,[hub,p(j,.62,0),p(j+.5,.62,h)]);face(garden,leaf,[hub,p(j+.5,.62,h),p(j+1,.62,0)]);face(garden,leaf,[p(j,.62,0),tip,p(j+.5,.62,h)]);face(garden,leaf,[p(j+.5,.62,h),tip,p(j+1,.62,0)]);}}};

  // ---- small parts drawn many times
  const parts=boxes=>{const p=[],n=[];for(const [x0,x1,y0,y1,z0,z1] of boxes){const v=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];
    for(const [a,b,c,d,N] of [[4,5,6,7,[0,0,1]],[1,0,3,2,[0,0,-1]],[0,4,7,3,[-1,0,0]],[5,1,2,6,[1,0,0]],[7,6,2,3,[0,1,0]],[0,1,5,4,[0,-1,0]]])for(const i of [a,b,c,a,c,d]){p.push(...v[i]);n.push(...N);}}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("normal",new T.Float32BufferAttribute(n,3));g.setAttribute("uv",new T.Float32BufferAttribute(new Array(p.length/3*2).fill(0),2));return g;};
  const inst=(g,name,geometry,material,list)=>{if(!list.length)return;const m=new T.InstancedMesh(geometry,material,list.length),o=new T.Object3D();m.name="sheraton_"+name;list.forEach(([x,y,z,turn=0,sx=1,sy=sx,sz=sx],i)=>{o.position.set(x-OX,y,z-OZ);o.rotation.set(0,turn,0);o.scale.set(sx,sy,sz);o.updateMatrix();m.setMatrixAt(i,o.matrix);});m.castShadow=m.receiveShadow=true;g.add(m);};
  const BAGS=[[],[],[],[],[]],DOLLS=[[],[],[]],LAMPS=[],WALLS=[],FLOODS=[];
  const bagM=[warm("#8f2430",.2),warm("#2b2523",.12),warm("#b98a55",.2),warm("#d9d0bf",.25),warm("#39546b",.2)],dollM=[warm("#22201f",.1),warm("#cfc6b4",.25),warm("#7c8d8c",.2)];

  // ==== the west end: lifts, their gear, the empty poster frame ====
  {
    const W=plan(tower,2.7,NZ,2.7,70.9);
    for(const [a,b] of [[3.3,5.15],[6.45,8.3]]){for(const u of [a+.12,a+.42,b-.2])W.box(M.rail,u-.045,u+.045,15.6,53.6,-.75,-.55);
      for(let y=16.6;y<53;y+=1.37){W.box(M.bronze,a+.06,a+.50,y,y+.07,-.62,-.5,"btu");W.box(M.rail,a,b,y+.6,y+.66,-.75,-.70,"blr");}}
    const lathe=(m,u,w,rings,n=20)=>{const o=W.at(u,0,w),g=new T.LatheGeometry(rings.map(([y,r])=>new T.Vector2(r,y)),n),x=new T.Mesh(g,m);x.position.set(o[0]-OX,0,o[2]-OZ);x.castShadow=x.receiveShadow=true;tower.add(x);};
    // the glass car high on the north shaft (its place in the photographs of 2023-01-11), the other one down behind the podium
    lathe(M.bronze,4.3,.35,[[44.5,.02],[44.6,.10],[44.75,.38],[45.05,.62],[45.5,.80],[46,.88],[46.6,.90],[46.62,.86]]);lathe(M.car,4.3,.35,[[46.6,.85],[49.4,.85]]);lathe(M.bronze,4.3,.35,[[49.4,.90],[50.1,.86],[50.5,.68],[50.7,.40],[50.75,.02]]);
    for(const y of [47.1,47.6,49.35])lathe(M.bronze,4.3,.35,[[y,.86],[y,.90],[y+.07,.90],[y+.07,.86]]);for(let i=0;i<10;i++){const t=i*Math.PI/5+.2;W.rod(M.bronze,[[4.3+.88*Math.sin(t),46.6,.35+.88*Math.cos(t)],[4.3+.88*Math.sin(t),49.4,.35+.88*Math.cos(t)]],.028,5);}
    W.box(C.bulb,3.8,4.8,49.2,49.28,-.1,.6);for(const u of [4.15,4.45])W.rod(M.rail,[[u,50.7,.1],[u,54,-.1]],.02);
    W.box(M.dim,6.7,8.05,46.2,48,-.72,-.42);for(const u of [7.1,7.6])W.rod(M.rail,[[u,48,-.5],[u,54,-.5]],.02);
    for(const [a,b,w] of [[2.55,8.55,1.0],[2.9,8.2,1.42]])W.flat(M.bronze,a,b,53.95-w*.01,w>1.2?1:-.78,w);
    for(const u of [.3,.42])W.box(M.shade,u-.02,u+.02,20.2,HEAD,0,.012,"btu");
    const rd=M.steel,bar=(a,b,c,d)=>W.box(rd,a,b,c,d,.12,.2,"");
    for(const u of [10.2,14.5])bar(u-.035,u+.035,20.7,52.4);for(const y of [52.3,44.1,35.8,27.5,20.8])for(const e of [0,.24])bar(10.2,14.5,y+e-.03,y+e+.03);for(const y of [52.3,44.1,35.8,27.5,20.8])for(let u=10.7;u<14.4;u+=.62)bar(u,u+.03,y,y+.24);
    for(let y=22.1;y<52;y+=1.37)for(const [u,d] of [[10.2,1],[14.5,-1]]){W.box(rd,Math.min(u,u+d*.55),Math.max(u,u+d*.55),y,y+.05,-.05,.02,"b");W.rod(rd,[[u,y+.02,.16],[u+d*.5,y-.18,-.38]],.02);}
    for(const u of [11.1,12.2,13.3]){W.box(M.black,u-.17,u+.17,21.3,21.6,.5,.75,"");W.rod(rd,[[u,21,.15],[u,21.3,.6]],.02);W.box(M.black,u-.14,u+.14,53.3,53.55,.6,.85,"");W.rod(rd,[[u,52.5,.15],[u,53.3,.7]],.02);}
    // the steakhouse's boards at the corner
    const board=(F,a,b,c,d,w)=>poster(F,a,b,c,d,w,512,196,(x,W_,H_)=>{x.fillStyle="#141414";x.fillRect(0,0,W_,H_);text(x,"MORTON'S",W_/2,H_*.34,H_*.44,"#efece2",{font:serif,weight:700,wide:W_*.8});text(x,"OF CHICAGO",W_/2,H_*.66,H_*.15,"#efece2");text(x,"THE STEAKHOUSE",W_/2,H_*.85,H_*.15,"#efece2");},lit(.25));
    board(plan(podium,2.95,NZ,2.95,70.9),14.6,16.7,17.75,18.55,.03);board(plan(podium,2.7,70.65,98.5,70.65),.5,2.6,17.75,18.55,.03);board(plan(podium,4.1,69.4,98.5,69.4),82.4,86.4,16.7,18.2,.82);
  }

  // ==== the podium's small things ====
  {
    const {w,s,n,e}=WALL;
    // little lamps hung in the joints of the stone, in two rows
    const row=(F,piers,u0,u1)=>{for(let i=-2;i<60;i++){const u=F.zero+i*P/2;if(u<u0+.3||u>u1-.3||piers.some(p=>Math.abs(p-u)<1.2))continue;for(const y of [15.02,12.05]){const p=F.at(u,y-.18,.08);LAMPS.push([p[0],p[1],p[2],F.turn]);}}};
    row(w,[...FINS.w,WM+.4,SM-.7],WM+.6,SM);row(s,[pierX(1),...FINS.s],7.6,s.L);row(n,[20.6,28.2,35.7,47,NM+.6].map(NX),0,NX(NM));row(e,[4.6,15.9],0,e.L);
    const wl=(F,u)=>{const p=F.at(u,3.15,.13);WALLS.push([p[0],p[1],p[2],F.turn]);};
    for(const u of [11,17.85,28.5,36.2,43.7,51.2,62.9])wl(w,u);for(const u of [7.4,14.7,22.4,30,37.5,48.8,56.4,64,71.5,79.1,86.6,94])wl(s,u);for(const x of [13.2,20.6,28.2,35.7,46.4])wl(n,NX(x));
    const flood=(F,u0,u1)=>{for(let u=u0+1.9;u<u1-1;u+=3.77){const p=F.at(u,5.5,1.3);FLOODS.push([p[0],p[1],p[2],F.turn]);}};flood(w,11.3,36.6);flood(w,43.4,w.L);flood(s,0,86.3);flood(n,NX(50),NX(13.3));
    // a thin rail along the edge of the terrace
    for(const [F,a,b] of [[w,.2,w.L-.3],[s,0,3.5]]){for(const y of [16.75,16.4])F.rod(M.dim,[[a,y,-.35],[b,y,-.35]],.022);for(let u=a;u<b;u+=1.88)F.rod(M.dim,[[u,16,-.35],[u,16.75,-.35]],.02);}
    // orange lamps inside the fins, lit after dark
    for(const [F,list] of [[w,FINS.w],[s,FINS.s],[n,[20.6,28.2,35.7,47].map(NX)],[e,[4.6,15.9]]])for(const u of list){F.box(C.orange,u-.34,u+.34,13.2,13.9,0,.06);for(const t of [-.355,.355])F.box(C.orange,u+t-.012,u+t+.012,12.2,15.4,.03,.27,"b");}

    // first-floor windows: a louvre on top, lit panels or louvres below
    const upper=(F,u0,u1,list)=>{const d=-.28;F.plane(M.louvre,u0,u1,7.95,8.5,d);F.box(M.lip,u0-.12,u1+.12,8.5,8.75,0,.1);F.box(M.lip,u0,u1,7.86,7.96,d,d+.12);let u=u0;
      for(const [q,paint,kind] of list){const v=u+(u1-u0)*q;if(!paint)F.plane(M.louvre,u,v,5.4,7.86,d);else if(typeof paint==="string"){F.plane(M.pale,u,v,5.4,7.86,d);if(paint!=="pale")F.plane(warm(paint,.15),u+.06,v-.06,5.45,7.84,d+.05);else F.plane(M.pale,u+.06,v-.06,5.45,7.84,d+.05);}else poster(F,u+.06,v-.06,5.45,7.84,d+.06,512,Math.round(512*2.39/(v-u-.12)),paint,kind??lit(.16));if(v<u1-.01)F.box(M.lip,v-.06,v+.06,5.4,7.86,d,d+.14);u=v;}};
    const INK="#f4f1ea",sogo=(c,W,H)=>{c.fillStyle="#1c3a94";c.fillRect(0,0,W,H);text(c,"SOGO",W*.65,H*.42,H*.44,INK,{font:serif,weight:700,wide:W*.50});text(c,"HONG KONG",W*.65,H*.74,H*.13,INK,{wide:W*.40});c.strokeStyle=INK;c.lineWidth=H*.05;c.beginPath();c.arc(W*.21,H*.5,Math.min(H*.25,W*.13),0,7);c.stroke();},
      shapes=(bg,list)=>(c,W,H)=>{const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,bg[0]);g.addColorStop(1,bg[1]??bg[0]);c.fillStyle=g;c.fillRect(0,0,W,H);for(const [x,y,a,b,t,round] of list){c.fillStyle=t;c.beginPath();if(round)c.ellipse(W*(x+a/2),H*(y+b/2),W*a/2,H*b/2,0,0,7);else c.rect(W*x,H*y,W*a,H*b);c.fill();}};
    upper(w,18.6,27.7,[[1,"pale"]]);upper(w,29.35,35.5,[[1,"pale"]]);upper(w,44.4,50.5,[[.64,sogo],[.36,null]]);upper(w,51.95,62.3,[[.42,null],[.58,"pale"]]);
    upper(s,15.55,21.65,[[.22,null],[.78,sogo]]);upper(s,23.1,29.4,[[.30,couple],[.36,card],[.34,watch]]);
    upper(s,30.7,36.7,[[.26,cloth("#efd9d2","#cdb0ab",3)],[.48,null],[.26,cloth("#e6cfc9","#d3b9b2",9)]]);upper(s,38.3,47.9,[[1,team]]);upper(s,49.7,55.6,[[1,swatch]]);
    upper(s,57.3,63.2,[[.22,null],[.56,cloth("#ecd0ca","#b58f8c",6)],[.22,null]]);upper(s,64.8,70.7,[[1,warmth]]);upper(s,72.4,78.3,[[1,leafy]]);upper(s,79.9,85.8,[[1,sogo]]);upper(s,87.5,93.4,[[.55,mono(1,.36)],[.45,"pale"]]);
    upper(n,NX(27.2),NX(21.6),[[1,coast]]);upper(n,NX(34.8),NX(29.1),[[1,"pale"]]);upper(n,NX(45.9),NX(36.8),[[.14,null],[.86,cloth("#4a5450","#232a28",12)]]);

    // the closing-down sale: three red boards and a banner on the pier
    const sale=(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#d8432c");g.addColorStop(.35,"#cf2a3c");g.addColorStop(1,"#a5163f");c.fillStyle=g;c.fillRect(0,0,W,H);const q=hk.rng(3);c.fillStyle="rgba(255,235,190,.75)";for(let i=0;i<60;i++)c.fillRect(q()*W,q()*q()*H*.6,3,3);
      text(c,"SOGO TST",W/2,H*.30,H*.062,"#fff",{weight:500});for(const [d,k_] of [[W*.012,"rgba(80,0,20,.5)"],[0,"#fff"]]){text(c,"CLOSING",W/2+d,H*.43+d,H*.155,k_,{weight:800,wide:W*.8});text(c,"SUPER SALE",W/2+d,H*.58+d,H*.12,k_,{weight:800,wide:W*.76});}c.fillStyle="#efb321";c.fillRect(W*.24,H*.675,W*.52,H*.062);text(c,"EVERYTHING MUST GO!",W/2,H*.708,H*.04,"#5b1a14",{weight:800,wide:W*.48});};
    const board=(F,u0,u1,v0,v1,paint,d=0,W=512)=>{F.box(M.lip,u0-.14,u1+.14,v0-.14,v1+.14,d,d+.10);poster(F,u0,u1,v0,v1,d+.15,W,Math.round(W*(v1-v0)/(u1-u0)),paint,lit(.18));};
    board(w,11.35,17.05,5.75,11.05,sale);board(n,NX(19.5),NX(13.95),5.75,11.05,sale);
    // a red cosmetics picture of our own, in the colours of the photograph
    const glow=(c,W,H)=>{const g=c.createRadialGradient(W*.4,H*.5,0,W*.4,H*.5,H*.62);g.addColorStop(0,"#ff8fb0");g.addColorStop(.4,"#c8204e");g.addColorStop(1,"#5a1016");c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle="rgba(255,190,210,.7)";c.lineWidth=W*.012;for(let i=0;i<3;i++){c.beginPath();c.moveTo(W*.4,H*(.48+.07*i));c.bezierCurveTo(W*.65,H*(.3+.12*i),W*.75,H*(.75-.1*i),W*1.05,H*(.45+.1*i));c.stroke();}
      for(const [x,y,z] of [[.24,.32,.62],[.42,.22,.72]]){const q=c.createLinearGradient(W*x,0,W*(x+.13),0);q.addColorStop(0,"#5e0a1e");q.addColorStop(.35,"#ff9db4");q.addColorStop(.6,"#8f1030");q.addColorStop(1,"#4a0716");c.fillStyle=q;c.beginPath();c.moveTo(W*x,H*(y+.1));c.quadraticCurveTo(W*(x+.065),H*(y-.05),W*(x+.13),H*(y+.1));c.lineTo(W*(x+.12),H*(y+z*.8));c.lineTo(W*(x+.01),H*(y+z*.8));c.fill();}};
    board(s,8.05,13.85,5.75,11.1,glow);

    // ---- the shops. Each has a room of its own behind clear glass; what stands in them is a guess after the photographs' colours.
    const shop=(F,u0,u1,{name,frame=C.iron,fascia=M.fascia,panes=3,deep=3.2,wall=Q.cream,back=wall,floor=Q.floor,ceil=Q.white,sill=1.05,head=4.15,lamps="spots",fit}={})=>{
      F.g=shops;F.box(fascia,u0,u1,head,4.85,-.3,-.12);F.box(frame,u0,u1,sill,sill+.09,-.36,-.16);F.box(frame,u0,u1,head-.08,head,-.36,-.2);for(let i=0;i<=panes;i++){const u=u0+(u1-u0)*i/panes;F.box(frame,Math.max(u0,u-.045),Math.min(u1,u+.045),sill,head,-.36,-.2);}
      F.plane(C.see,u0,u1,sill+.09,head-.08,-.28);F.g=podium;F.flat(M.foot,u0,u1,sill+.035,.03,-.36);F.plane(M.foot,u0,u1,sill-.02,sill+.035,.03);F.g=shops;
      const a=u0+.05,b=u1-.05,d=-.34-deep;F.plane(back,a,b,.6,head,d);F.side(wall,[a,-.34],[a,d],.6,head);F.side(wall,[b,d],[b,-.34],.6,head);F.flat(floor,a,b,.75,-.34,d);F.flat(ceil,a,b,head-.02,d,-.34);
      if(name)poster(F,(u0+u1)/2-1.35,(u0+u1)/2+1.35,4.26,4.74,-.10,512,91,(c,W,H)=>text(c,name,W/2,H*.54,H*.62,"#efeade",{weight:500,wide:Math.min(W*.95,H*.62*name.length*.78)}),{...clear,...lit(.6)});
      if(lamps==="spots")for(let u=a+.5;u<b;u+=1.05)for(const w of [-.9,-2.1]){F.flat(C.bulb,u-.05,u+.05,head-.035,w-.05,w+.05);}else if(lamps==="strip")for(const w of [-1,-2.4])F.flat(C.cool,a+.2,b-.2,head-.04,w-.05,w+.05);else for(let u=a+.7;u<b;u+=1.3){F.rod(C.iron,[[u,head,-1.3],[u,head-.7,-1.3]],.01);F.box(C.bulb,u-.12,u+.12,head-.95,head-.7,-1.42,-1.18,"");}
      fit?.(a,b,d);F.g=podium;};
    const q=hk.rng(77),bag=(F,u,v,w_,s=1,c=Math.floor(q()*5))=>{const p=F.at(u,v,w_);BAGS[c].push([p[0],p[1],p[2],F.turn+(q()-.5)*.5,s*(.85+.35*q()),s*(.85+.3*q()),s]);},doll=(F,u,v,w_,c=Math.floor(q()*3))=>{const p=F.at(u,v,w_);DOLLS[c].push([p[0],p[1],p[2],F.turn+(q()-.5)*.9,1]);};
    const shelves=(F,a,b,w_,rows,m,{step=.62,edge=C.chrome,back,color}={})=>{if(back)F.plane(back,a,b,rows[0]-.1,rows.at(-1)+.75,w_-.20);for(const y of rows){F.box(m,a,b,y-.035,y,w_-.2,w_+.18);F.box(C.bulb,a+.05,b-.05,y-.05,y-.037,w_-.18,w_-.14,"tb");for(let u=a+.35;u<b-.2;u+=step*(.85+.3*q()))bag(F,u,y,w_,1,color?.[Math.floor(q()*color.length)]);}for(const u of [a,b])F.box(edge,u-.015,u+.015,rows[0]-.4,rows.at(-1)+.7,w_-.19,w_+.18,"");};
    const rail=(F,a,b,w_,tones,y=2.62)=>{F.rod(C.chrome,[[a,.75,w_],[a,y,w_],[b,y,w_],[b,.75,w_]],.016,6);for(let u=a+.12;u<b-.1;u+=.11+.05*q()){const l=.75+.45*q(),m=tones[Math.floor(q()*tones.length)];F.slope(m,u,u+.05,y-l,w_+.24,y-.10,w_+.13);F.box(m,u,u+.05,y-l,y-.10,w_-.2,w_+.13,"t");}},
      stacks=(F,a,b,y,w_,tones)=>{for(let u=a;u<b-.3;u+=.44){const n=2+Math.floor(q()*4);for(let i=0;i<n;i++)F.box(tones[Math.floor(q()*tones.length)],u+.02*q(),u+.34,y+i*.055,y+.048+i*.055,w_-.16,w_+.14);}},
      shoes=(F,a,b,y,w_,tones)=>{for(let u=a+.15;u<b-.15;u+=.42)for(const e of [0,.12]){const m=tones[Math.floor(u*7)%tones.length];F.box(m,u+e,u+e+.085,y,y+.045,w_-.12,w_+.15);F.slope(m,u+e,u+e+.085,y+.045,w_+.14,y+.15,w_-.02);F.box(m,u+e,u+e+.085,y+.045,y+.15,w_-.12,w_-.02);}},
      jars=(F,a,b,y,w_,tones)=>{for(let u=a+.1;u<b;u+=.19+.1*q()){const h=.10+.22*q(),r=.035+.03*q();F.rod(tones[Math.floor(q()*tones.length)],[[u,y,w_],[u,y+h,w_]],r,10);F.rod(C.brass,[[u,y+h,w_],[u,y+h+.05,w_]],r*.55,8);}};
    // Nathan Road
    shop(w,18.6,27.7,{name:"LONGCHAMP",panes:4,wall:Q.cream,back:Q.oak,fit:(a,b)=>{shelves(w,a+.3,a+3.6,-.95,[1.45,2.15,2.85],Q.oak,{back:Q.cream});shelves(w,a+5.2,b-.3,-1.3,[1.5,2.3,3.1],Q.oak,{back:Q.oak,color:[1,2,3]});w.box(Q.white,a+3.9,a+4.9,.75,1.55,-1.7,-.9,"");bag(w,a+4.4,1.55,-1.3,1.3,0);doll(w,a+4.9,.75,-2.4);}});
    shop(w,29.35,35.5,{name:"COACH",panes:3,wall:Q.wood,back:Q.dark,floor:Q.wood,ceil:Q.dark,lamps:"drops",fit:(a,b)=>{shelves(w,a+.3,b-.3,-1.6,[1.35,2.05,2.75,3.4],Q.wood,{step:.5,back:Q.cream});w.box(Q.oak,a+1,b-1.6,.75,1.5,-1.15,-.6,"");for(let u=a+1.3;u<b-1.8;u+=.8)bag(w,u,1.5,-.9,1.1);doll(w,b-.8,.75,-.95,0);}});
    // Salisbury Road, from the corner eastwards
    shop(s,15.55,21.65,{panes:3,wall:Q.taupe,back:Q.wood,lamps:"drops",floor:Q.wood,fit:(a,b)=>{for(let u=a+.6;u<b;u+=1.5){s.box(Q.wood,u,u+.8,1.5,1.55,-1.5,-.8,"");s.box(C.iron,u+.36,u+.44,.75,1.5,-1.2,-1.1,"");}s.box(Q.cream,a+.4,b-.4,2.2,3.5,-3.5,-3.44);for(let i=0;i<9;i++)s.box([Q.red,Q.teal,Q.oak][i%3],a+.7+i*.55,a+.95+i*.55,2.35,2.75+.25*(i%3),-3.42,-3.3);}});
    shop(s,23.1,29.4,{panes:3,wall:Q.coal,back:Q.dark,ceil:Q.coal,floor:Q.dark,fit:(a,b)=>{for(let i=0;i<4;i++)doll(s,a+.8+i*1.5,.75,-1-.4*(i%2),i%2);s.box(C.iron,a+.4,b-.4,2.6,2.63,-2.7,-2.67,"");for(let u=a+.5;u<b-.5;u+=.17)s.box([Q.grey,Q.coal,Q.white,Q.slate][Math.floor(q()*4)],u,u+.05,1.45+.25*q(),2.58,-2.95,-2.45,"tb");}});
    poster(s,24.2,28.3,1.75,3.45,-.22,512,212,(c,W,H)=>text(c,"agnès b.",W/2,H*.5,H*.56,"#f2efe8",{font:'"Snell Roundhand","Segoe Script","Brush Script MT",cursive',weight:400,wide:W*.9}),{...clear,...lit(.5)});
    shop(s,30.7,36.7,{panes:3,wall:Q.dark,back:Q.taupe,lamps:"drops",fit:(a,b)=>{for(let i=0;i<3;i++){const u=a+1+i*1.9;s.box(Q.wood,u-.5,u+.5,1.42,1.48,-1.7,-.7,"");s.box(C.iron,u-.04,u+.04,.75,1.42,-1.24,-1.16,"");s.box(Q.white,u-.16,u+.16,1.48,1.51,-1.35,-1.05,"");}}});
    poster(s,31.0,32.6,1.5,3.7,-.23,256,352,shapes(["#30241d","#16100d"],[[.18,.42,.64,.34,"#e9e2d2",1],[.3,.48,.4,.2,"#b5472c",1],[.2,.12,.6,.05,"#e6dcc6"],[.3,.2,.4,.03,"#e6dcc6"]]),lit(.2));
    shop(s,57.3,63.2,{fascia:M.band,frame:C.chrome,panes:3,wall:Q.teal,back:Q.teal,floor:Q.white,lamps:"strip",fit:(a,b)=>{poster(s,a+.5,a+3.1,.95,3.9,-1.5,400,454,(c,W,H)=>{wash(c,W,H,"#1f8fc0","#0a2f5c",.4,.3,"rgba(180,240,255,.6)");person(c,W*.5,H*.08,H*1.9,{dress:["#e8f1f4","#7da0b4"],hair:"#6b4a30",flip:-1});},lit(.35));for(let i=0;i<3;i++){const u=a+3.7+i*.75;s.box(Q.white,u-.28,u+.28,.75,1.35+.25*i,-1.3,-.8,"");jars(s,u-.24,u+.24,1.35+.25*i,-1.05,[Q.white,Q.teal,Q.slate]);}}});
    shop(s,64.8,70.7,{fascia:M.band,panes:3,wall:Q.cream,back:Q.oak,fit:(a,b)=>{rail(s,a+.4,a+2.6,-2.5,[Q.oak,Q.white,Q.taupe,Q.red]);s.box(Q.wood,a+3,b-.5,.75,1.45,-2.4,-1.5,"");stacks(s,a+3.1,b-.5,1.45,-1.95,[Q.cream,Q.taupe,Q.slate,Q.red,Q.white]);doll(s,a+1.2,.75,-1,1);doll(s,a+2.0,.75,-1.3,2);doll(s,b-1.1,.75,-.95,0);}});
    shop(s,72.4,78.3,{fascia:M.band,frame:C.chrome,panes:3,wall:Q.white,back:Q.cream,floor:Q.grey,lamps:"strip",fit:(a,b)=>{for(const y of [1.35,1.85,2.35,2.85]){s.box(Q.white,a+.3,b-.3,y-.03,y,-2.2,-1.85);jars(s,a+.4,b-.4,y,-2.02,[Q.teal,Q.white,Q.slate,Q.oak]);}s.box(Q.white,a+1.4,b-1.4,.75,1.5,-1.3,-.75,"");jars(s,a+1.6,b-1.6,1.5,-1.02,[Q.red,Q.white,Q.teal]);}});
    shop(s,79.9,85.8,{fascia:M.band,panes:3,wall:Q.wood,back:Q.taupe,floor:Q.wood,ceil:Q.dark,lamps:"drops",fit:(a,b)=>{for(const y of [2.0,2.5,3.0]){s.box(Q.wood,a+.5,b-.5,y-.04,y,-3.3,-3.0);jars(s,a+.6,b-.6,y,-3.15,[Q.teal,Q.dark,Q.oak,Q.red]);}s.box(Q.dark,a+.5,b-.5,.75,1.75,-2.7,-2.2);for(let u=a+.9;u<b-.6;u+=.95){s.rod(C.iron,[[u,.75,-1.8],[u,1.42,-1.8]],.03,6);s.rod(Q.red,[[u,1.42,-1.8],[u,1.48,-1.8]],.17,12);}}});
    shop(s,87.5,93.4,{fascia:M.band,panes:3,wall:Q.taupe,back:Q.cream,fit:(a,b)=>{for(const [y,w_] of [[1.15,-1.0],[1.6,-1.5],[2.05,-2.0],[2.5,-2.5]]){s.box(Q.wood,a+.3,b-.3,y-.05,y,w_-.22,w_+.22);shoes(s,a+.4,b-.4,y,w_,[Q.coal,Q.red,Q.oak,Q.white,Q.wood]);}}});
    // Middle Road
    shop(n,NX(19.8),NX(13.9),{name:"MICHAEL KORS",panes:3,wall:Q.white,back:Q.cream,fit:(a,b)=>{for(let i=0;i<3;i++)shelves(n,a+.25+i*1.9,a+1.95+i*1.9,-.95,[1.5,2.2,2.9],Q.white,{step:.42,edge:C.brass});}});
    shop(n,NX(27.2),NX(21.6),{panes:3,wall:Q.dark,back:Q.wood,lamps:"drops",fit:(a,b)=>{for(const y of [1.4,2.1,2.8]){n.box(Q.wood,a+.4,b-.4,y-.04,y,-2.45,-2.05);stacks(n,a+.5,b-.5,y,-2.25,[Q.cream,Q.slate,Q.red,Q.teal,Q.white]);}n.box(Q.oak,a+1.2,b-1.2,.75,1.5,-1.5,-.9,"");shoes(n,a+1.3,b-1.3,1.5,-1.2,[Q.coal,Q.oak,Q.white]);}});
    shop(n,NX(34.8),NX(29.1),{panes:3,wall:Q.grey,back:Q.taupe,ceil:Q.dark,fit:(a,b)=>{rail(n,a+2.2,b-.4,-2.2,[Q.slate,Q.grey,Q.white,Q.coal]);doll(n,a+.9,.75,-1.1);doll(n,a+1.8,.75,-1.5);doll(n,b-1.2,.75,-1.0,2);}});

    // stone set back under the canopy, with framed pictures
    const niche=(F,u0,u1,list=[])=>{F.box(M.band,u0,u1,4.2,4.85,-.35,-.05);F.plane(M.foot,u0,u1,.02,4.25,-.35);for(const [a,b,paint] of list){F.box(M.lip,a-.25,b+.25,1.2,4.2,-.35,-.27);poster(F,a,b,1.55,3.65,-.21,256,Math.round(256*2.1/(b-a)),paint,lit(.18));}};
    const dish=(bg,fg,k_)=>shapes(bg,[...range(k_,i=>[.10+.62*(((i*37)%11)/11),.5+.32*(((i*53)%7)/7),.26,.10,fg,1]),[.12,.10,.62,.035,"#e8d8bd"],[.12,.18,.5,.035,"#e8d8bd"],[.12,.26,.36,.03,"#e8d8bd"]]);
    niche(w,11.3,17,[[13.3,15.3,sale]]);niche(w,44.4,50.5,[[46.4,48.3,dish(["#2a1712","#120a08"],"#a5441f",7)]]);niche(w,51.95,62.3,[[53.8,55.7,dish(["#17161a","#2b2830"],"#c8b9a0",5)],[58.4,60.3,dish(["#3a120f","#1a0806"],"#b8552a",6)]]);
    niche(s,38.3,47.9);niche(s,49.7,55.6);niche(n,NX(45.9),NX(36.8));
    s.box(M.black,39.6,41.9,2.5,3.3,-.35,-.1);s.box(M.pale,44.3,47.2,.6,3.9,-.35,-.28);s.box(M.grey,43.2,44.1,.02,2.4,-.35,-.29);s.box(M.grey,51.6,53.4,.02,2.6,-.35,-.29);s.box(M.dim,52.48,52.52,.05,2.55,-.29,-.28);
    // hotel name over the way in: dark letters and the rope ring; the S inside is the operator's sign and is left out
    raised(w,38.1,41.9,10.05,11.05,512,135,(c,W,H,k_)=>{text(c,"SHERATON",W/2,H*.36,H*.72,k_,{weight:600,wide:W*.98});text(c,"Hong Kong Hotel & Towers",W/2,H*.86,H*.22,k_,{weight:600});},["#8a847a","#37322c"],.04);
    raised(w,39.4,40.6,11.15,12.35,256,256,(c,W,H,k_)=>{c.translate(W/2,H/2);c.strokeStyle=k_;c.lineWidth=W*.05;c.beginPath();c.arc(0,0,W*.26,0,7);c.stroke();c.lineWidth=W*.07;for(let i=0;i<22;i++){c.rotate(Math.PI/11);c.beginPath();c.moveTo(-W*.03,-W*.33);c.lineTo(W*.03,-W*.47);c.stroke();}},["#8a847a","#37322c"],.04);

    // ---- the corner at Salisbury Road, under the mesh: a glass lift to the subway, a stone box, a street map, and the stairs down
    const g=podium;plan(g,.31,SM+.45,3.4,SM+.45).plane(M.foot,0,3.09,.02,5.4);plan(g,3.4,SM+.45,3.4,70.6).plane(M.foot,0,6.7,.02,5.4);
    const B=plan(g,3.4,69.7,7,69.7);B.plane(M.foot,0,3.6,.02,5.4,-1);poster(B,1.3,3.2,1.2,3,-.94,512,485,(c,W,H)=>{c.fillStyle="#ddd8b8";c.fillRect(0,0,W,H);const r=hk.rng(8);c.fillStyle="#c9d7c0";c.fillRect(0,H*.75,W,H*.25);c.fillStyle="#efe9d2";for(let i=0;i<60;i++)c.fillRect(r()*W,r()*H*.75,20+40*r(),12+26*r());c.strokeStyle="#c98f86";c.lineWidth=7;for(let i=1;i<6;i++){c.beginPath();c.moveTo(0,H*i/6);c.lineTo(W,H*(i/6+.05));c.moveTo(W*i/6,0);c.lineTo(W*(i/6-.03),H*.78);c.stroke();}},lit(.2));
    for(const [x0,z0,x1,z1] of [[1,67.2,1,70.2],[1,70.2,4.2,70.2],[3.4,67.2,1,67.2]]){const H=plan(g,x0,z0,x1,z1);H.plane(C.green,0,H.L,1.15,4.6);H.box(M.foot,0,H.L,.02,1.15,-.1,.05);for(let i=0;i<=3;i++)H.box(C.chrome,H.L*i/3-.04,H.L*i/3+.04,1.15,4.6,-.03,.05,"");if(z0===70.2){H.box(M.foot,1.3,3.2,1.15,3.3,0,.2);H.box(M.black,1.45,2.2,1.5,2.95,.2,.23);for(let i=0;i<9;i++)H.box(M.pale,1.55,1.75+.25*((i*7)%3)/2,1.62+i*.14,1.66+i*.14,.23,.235,"btu");H.box(M.steel,2.45,2.95,.1,2.5,.2,.22);}}
    {const o=new T.Mesh(new T.CylinderGeometry(.62,.62,2.3,24,1,true),C.green);o.position.set(2.1-OX,2.4,68.6-OZ);g.add(o);block(g,C.chrome,1.5,2.7,1.2,1.3,68,69.2);block(g,C.chrome,1.5,2.7,3.55,3.8,68,69.2,"");}
    // stairs to the subway: twelve steps that sink into the dark (2023-01-11 shows people going down)
    const u0=7.95,u1=13.9,St=s;St.box(M.band,7.9,13.95,3.95,4.75,-.3,-.05);St.side(M.foot,[u0,-.3],[u0,-5],-2,4.5);St.side(M.foot,[u1,-5],[u1,-.3],-2,4.5);St.plane(M.foot,u0,u1,.6,4.5,-4.9);St.plane(M.black,u0,u1,-2.2,.6,-4.9);St.flat(M.shade,u0,u1,4.45,-5,-.3);
    for(let i=0;i<12;i++){St.flat(C.step,u0,u1,.02-.16*i,-.35-.3*i,-.65-.3*i);}for(const u of [u0+.4,(u0+u1)/2,u1-.4]){St.rod(C.chrome,[[u,1.0,-.35],[u,-.95,-4.0]],.03,8);for(let i=0;i<5;i++)St.rod(C.chrome,[[u,1-.49*i,-.35-.9*i],[u,-.05-.49*i,-.35-.9*i]],.02,6);}
    for(let u=u0+1;u<u1;u+=1.4)St.flat(C.cool,u,u+.7,4.43,-2.1,-1.9);
  }

  // ==== the way into the hotel (2022-10-19): eleven steps of black stone, scrolled rails, four steel doors, a chequered wall ====
  const LX=5.0,FLOOR=1.78;                                       // the plane of the doors and the floor behind them
  const steel=std("#55575a",.28,.4,{emissive:"#4a4b4c",emissiveIntensity:.2});   // the polished rails and grilles of 2022-10-19
  {
    const g=hotel,F=WALL.w;F.g=g;const a=36.95,b=43,mid=(a+b)/2,n=11,rise=FLOOR/n;
    const slate=clad.tile(std("#565c60",.35,0,{emissive:"#565c60",emissiveIntensity:.35}),{color:"#565c60",grout:"#17181a",size:[620,600],joint:4,bond:0,vary:.10,gloss:.25,uv:true}),dark=std("#1f2022",.3,.1,{emissive:"#1f2022",emissiveIntensity:.3}),
      check=std("#fff",.3,.05,{map:texture([.24,.16],64,32,(c,W,H)=>{c.fillStyle="#74797b";c.fillRect(0,0,W,H);c.fillStyle="#565b5f";c.fillRect(0,H*.12,W/2,H*.88);c.fillStyle="#a3a7a8";c.fillRect(0,0,W,H*.10);}),emissive:"#ffffff",emissiveIntensity:.5}),tread=clad.tile(std("#6a6f71",.3,0,{emissive:"#8f9698",emissiveIntensity:.5}),{color:"#6a6f71",grout:"#232526",size:[900,300],joint:3,bond:0,vary:.05,gloss:.3,uv:true});
    for(let i=0;i<n;i++){const d=-.12-.3*i,y=.02+rise*i;F.plane(check,a,b,y,y+rise,d,[[a,0],[b,0],[b,.16],[a,.16]]);F.flat(tread,a,b,y+rise,d,i===n-1?-LX:d-.3);}
    check.emissiveMap=check.map;
    // side walls in upright stripes of grey and black stone, leaning in a little; black ceiling with small lamps
    for(const [s,u] of [[1,a],[-1,b]]){const at=(w,m,w2)=>F.side(m,...(s>0?[[u+.02,w],[u+.02,w2]]:[[u-.02,w2],[u-.02,w]]),0,7.95);for(let i=0;i<5;i++){const w=-.3-i*.94;at(w,slate,w-.56);at(w-.56,dark,w-.94);}}
    F.flat(dark,a,b,7.92,-LX,-.3);for(const w of [-1.2,-2.6])for(const u of [a+1,mid,b-1])F.flat(C.bulb,u-.08,u+.08,7.905,w-.08,w+.08);
    // relief of tilted square blocks, black and bronze, twelve by seven, under a curtain of beads and a row of warm lamps
    const bronze=[std("#60462a",.5,.3,{emissive:"#9a6c3c",emissiveIntensity:.42}),std("#80613a",.45,.3,{emissive:"#c98c4a",emissiveIntensity:.60}),std("#2b2726",.45,.2,{emissive:"#5a524d",emissiveIntensity:.34}),std("#47413d",.5,.2,{emissive:"#857a70",emissiveIntensity:.44})],q=hk.rng(5),H=plan(g,LX,a,LX,b),L=H.L,cw=L/12,ch=.385;
    for(let j=0;j<7;j++)for(let i=0;i<12;i++){const u=i*cw,v=4.93+j*ch,m=(i+j)%2||q()>.42+.09*j?bronze[q()<.55?2:3]:bronze[q()<.5?0:1],k0=.04+.12*q(),k1=.04+.12*q();H.slope(m,u,u+cw,v,k0,v+ch,k1);face(g,bronze[2],[H.at(u+cw,v,k0),H.at(u+cw,v,0),H.at(u+cw,v+ch,0),H.at(u+cw,v+ch,k1)]);H.flat(bronze[2],u,u+cw,v+ch,k1,0);H.flat(bronze[2],u,u+cw,v,0,k0);}
    H.plane(dark,0,L,4.75,7.95,-.02);const beads=[];for(let u=.05;u<L;u+=.055){const len=.5+1.1*q()*(Math.abs(u-L/2)/L+.35);beads.push(H.at(u,7.62-len/2,.24+.05*q()).concat(0,1,len,1));}inst(g,"beads",parts([[-.006,.006,-.5,.5,-.006,.006]]),bronze[0],beads);
    H.box(bronze[2],0,L,7.62,7.78,0,.30);const amber=warm("#ffb343",1.2);for(let u=.15;u<L;u+=.23)H.box(amber,u-.05,u+.05,7.64,7.75,.30,.36);H.box(bronze[2],.9,L-.9,4.78,4.96,0,.3);
    {const o=H.at(L/2,6.45,.22),ringM=std("#d8ccb0",.4,.2,{emissive:"#cbbf9f",emissiveIntensity:.35}),disc=new T.Mesh(new T.CylinderGeometry(.56,.56,.08,40),std("#101010",.35,.2));disc.rotation.z=Math.PI/2;disc.position.set(o[0]-OX,o[1],o[2]-OZ);g.add(disc);
      const ropes=range(28,i=>i*Math.PI/14),G=parts([[-.04,.04,-.036,.036,-.115,.115]]),m=new T.InstancedMesh(G,ringM,28),d=new T.Object3D();ropes.forEach((t,i)=>{d.position.set(o[0]-OX-.05,o[1]+.64*Math.sin(t),o[2]-OZ+.64*Math.cos(t));d.rotation.set(-t+.55,0,0);d.updateMatrix();m.setMatrixAt(i,d.matrix);});m.name="sheraton_ring";g.add(m);}
    // four doors of polished steel: three rows of panes, the lowest with a rounded top corner, and tall pulls
    const D=plan(g,LX-.12,mid-1.8,LX-.12,mid+1.8),st=std("#d8d5ca",.25,.35,{emissive:"#d8d2c2",emissiveIntensity:.6}),dw=3.6/4,y0=FLOOR,y1=FLOOR+2.85;
    for(const [x0,x1] of [[a,mid-1.8],[mid+1.8,b]]){const S=plan(g,LX-.05,x0,LX-.05,x1);S.plane(dark,0,S.L,y0,4.95);S.box(st,S.L*.22,S.L*.78,y0+.2,y0+2.2,0,.03);S.box(Q.grey,S.L*.29,S.L*.71,y0+.3,y0+2.1,.03,.065);}
    D.box(check,-.30,0,y0,y1+.24,0,.10);D.box(check,3.6,3.9,y0,y1+.24,0,.10);D.box(check,0,3.6,y1,y1+.24,0,.10);
    for(let i=0;i<4;i++){const u=i*dw+.02,v=u+dw-.04,B=(p,q_,r,s,w=.07)=>D.box(st,p,q_,r,s,-.02,w,"");B(u,u+.09,y0,y1);B(v-.09,v,y0,y1);B(u,v,y0,y0+.24);B(u,v,y1-.10,y1);B(u,v,y0+.78,y0+.86);B(u,v,y0+1.32,y0+1.40);B(u,v,y0+2.28,y0+2.36);
      D.plane(C.see,u+.09,v-.09,y0+.24,y1-.1,.02);const right=i%2===0,e=right?v-.09:u+.09,o=right?-1:1,r=.42;for(let j=0;j<6;j++){const t=j/6*Math.PI/2,t2=(j+1)/6*Math.PI/2,p=t_=>[e+o*r*(1-Math.sin(t_)),y0+1.40-r*0+r*(1-Math.cos(t_))];const [u2,v2]=p(t),[u3,v3]=p(t2);const Z=[[e,y0+1.40],[u2,v2],[u3,v3]].map(([x,y])=>D.at(x,y,.05));face(g,st,right?Z:Z.reverse());}
      D.rod(st,[[right?v-.16:u+.16,y0+.9,.13],[right?v-.16:u+.16,y0+2.2,.13]],.02,8);}
    // two wrought rails: a brass bar, an iron one, bent bars between, and a scroll at the foot
    for(const s of [-1,1]){const u=mid+s*.80,lo=[.02+2*rise,-.65],hi=[FLOOR+.10,-3.25],at=(t,h,o=0)=>F.at(u+o,lo[0]+(hi[0]-lo[0])*t+h,lo[1]+(hi[1]-lo[1])*t);
      for(const [h,o,r,m] of [[.98,.08,.032,C.brass],[.98,-.08,.036,steel],[.80,0,.022,steel],[.16,0,.022,steel]])rod(g,m,at(0,h,o),at(1,h,o),r,8);
      for(let i=0;i<=15;i++){const t=i/15;rod(g,steel,at(t,i%5?.16:-.12),at(t,.98),i%5?.011:.02,5);if(i<15){const e=1/30;line(g,steel,[at(t,.16),at(t+e*.6,.42),at(t+e*1.4,.56),at(t+e*2,.80)],.009,4);rod(g,steel,at(t+e,.82),at(t+e,.97),.008,4);}}
      const scroll=[];for(let i=0;i<=26;i++){const t=i/26*Math.PI*3.4,r=.34*(1-i/32);scroll.push(F.at(u,lo[0]+.98-.36+r*Math.cos(t),lo[1]+.12+r*Math.sin(t)));}line(g,steel,scroll,.024,6);for(const o of [-.08,.08])line(g,steel,[at(0,.98,o),F.at(u+o,lo[0]+.96,lo[1]+.16),F.at(u+o,lo[0]+.88,lo[1]+.28),F.at(u+o,lo[0]+.78,lo[1]+.24)],.05,8);
      line(g,steel,[at(1,.98),F.at(u,FLOOR+1.08,-3.45),F.at(u,FLOOR+.96,-3.55)],.035,8);}
    // latticed planters with fan palms at both sides of the doors, stepped blocks before them
    for(const [u,v] of [[a+.05,a+1.25],[b-1.25,b-.05]]){const w0=-4.6,w1=-3.45,y=FLOOR;for(const [p,q_] of [[[u,w1],[v,w1]],[[v,w1],[v,w0]],[[u,w0],[u,w1]]]){const A=F.at(p[0],0,p[1]),B=F.at(q_[0],0,q_[1]),S=plan(g,A[0],A[2],B[0],B[2]);S.plane(dark,.06,S.L-.06,y,y+1.0,-.10);for(let i=0;i<=6;i++)S.box(steel,S.L*i/6-.02,S.L*i/6+.02,y,y+1.3,-.02,.02,"b");for(let i=0;i<=6;i++)S.box(steel,0,S.L,y+.05+i*.20,y+.08+i*.20,-.02,.02,"b");}
      const p=F.at((u+v)/2,0,-4.0);fanPalm(p[0],FLOOR+1.45,p[2],1.35,.60,10,Math.round(u));}
    for(const [i,j,h] of [[0,0,.55],[0,1,.85],[1,1,1.1],[0,2,1.25],[1,2,1.5],[1,0,.75]])F.box(tread,b-.42*(i+1),b-.42*i,.02,.02+rise+h,-1.0-.42*j,-.58-.42*j,"b");
    // steel plate and leopard lamps on the pier to the right
    F.g=podium;const pl=F.at(43.72,1.5,.03);poster(F,43.35,44.15,1.35,1.95,.05,256,192,(c,W,H)=>{const l=c.createLinearGradient(0,0,W,H);l.addColorStop(0,"#d2cfca");l.addColorStop(.5,"#b9b4ae");l.addColorStop(1,"#cfcac3");c.fillStyle=l;c.fillRect(0,0,W,H);c.strokeStyle="#5a564f";c.lineWidth=3;c.beginPath();c.arc(W/2,H*.27,H*.12,0,7);c.stroke();text(c,"SHERATON",W/2,H*.60,H*.15,"#5a564f",{weight:500,wide:W*.82});text(c,"Hong Kong Hotel & Towers",W/2,H*.79,H*.075,"#5a564f",{weight:500});});
    const cat=std("#fff",.4,0,{map:hk.canvas(128,128,(c,W,H)=>{c.fillStyle="#6d541c";c.fillRect(0,0,W,H);const r=hk.rng(4);c.strokeStyle="#241a08";c.lineWidth=6;for(let i=0;i<46;i++){c.beginPath();c.arc(r()*W,r()*H,5+7*r(),r()*6,r()*6+3.6);c.stroke();}}),emissive:"#4e3a12",emissiveIntensity:.15});
    cat.map.wrapS=cat.map.wrapT=T.RepeatWrapping;cat.map.repeat.set(4,4);for(let i=0;i<4;i++){F.box(cat,43.42,44.08,2.25+i*.42,2.50+i*.42,0,.20);F.box(C.chrome,43.38,44.12,2.50+i*.42,2.67+i*.42,0,.23);F.box(C.chrome,43.73,43.77,2.25+i*.42,2.5+i*.42,.2,.215,"b");}
  }

  // ==== the lobby behind the doors (photographs of 2012 and 2019; where it lies in the plan is a guess) ====
  {
    const g=hotel,x0=LX+.05,x1=22.5,z0=33.6,z1=46.4,y=FLOOR,top=8.7,cream=warm("#d9c7a2",.34),black=warm("#1c1614",.10,.35),wall=clad.tile(warm("#bf9d68",.36),{color:"#bf9d68",grout:"#7a5f3a",size:[1200,1040],joint:6,bond:0,vary:.07,gloss:.06,uv:true}),beamM=warm("#5e4c37",.3),
      marble=std("#fff",.18,.02,{map:texture([2.4,2.4],256,256,(c,W,H)=>{c.fillStyle="#d6c39b";c.fillRect(0,0,W,H);const r=hk.rng(9);c.fillStyle="#8f6a45";for(const [x,y_] of [[0,0],[.5,.5]]){c.beginPath();c.moveTo(W*(x+.25),H*y_);c.lineTo(W*(x+.5),H*(y_+.25));c.lineTo(W*(x+.25),H*(y_+.5));c.lineTo(W*x,H*(y_+.25));c.fill();}c.globalAlpha=.12;c.strokeStyle="#6b4a2c";for(let i=0;i<40;i++){c.beginPath();const a=r()*W,b=r()*H;c.moveTo(a,b);c.bezierCurveTo(a+30*r(),b+20,a-20,b+40*r(),a+40*r(),b+60);c.stroke();}}),emissive:"#d9c7a2",emissiveIntensity:.22});
    marble.emissiveMap=marble.map;
    slabTop(g,marble,x0,x1,z0,z1,y+.005);block(g,black,x0,x1,y+.005,y+.02,z0,z0+.5);block(g,black,x0,x1,y+.005,y+.02,z1-.5,z1);
    under(g,Q.taupe,x0,x1,z0,z1,top);for(let x=x0+1.1;x<x1;x+=1.9)block(g,beamM,x-.11,x+.11,top-.22,top-.01,z0,z1,"");for(let z=z0+1;z<z1;z+=1.9)block(g,beamM,x0,x1,top-.20,top-.01,z-.11,z+.11,"");
    for(let x=x0+2.05;x<x1-1;x+=1.9)for(let z=z0+1.95;z<z1;z+=1.9)face(g,C.bulb,[[x-.09,top-.03,z-.09],[x+.09,top-.03,z-.09],[x+.09,top-.03,z+.09],[x-.09,top-.03,z+.09]]);
    const E=plan(g,x1,z0,x1,z1),S=plan(g,x0,z0,x1,z0),N=plan(g,x1,z1,x0,z1);
    for(const w of [S,N,E]){w.plane(wall,0,w.L,y,top);w.box(black,0,w.L,y,y+.18,0,.04);w.box(cream,0,w.L,top-.55,top-.22,0,.22);w.box(cream,0,w.L,top-.75,top-.55,0,.10);}
    // folded cream piers, the pattern of the whole lobby
    const fold=(x,z)=>{for(let i=0;i<20;i++){const r=i%2?.34:.52,s=i%2?.52:.34,a=y+i*.345,b=Math.min(top,a+.345),p=(R_,h)=>[[x-R_,h,z+R_],[x+R_,h,z+R_],[x+R_,h,z-R_],[x-R_,h,z-R_]],A=p(r,a),B=p(s,b);for(let j=0;j<4;j++)face(g,cream,[A[j],A[(j+1)%4],B[(j+1)%4],B[j]]);if(b>=top)break;}};
    for(const [x,z] of [[8,34.6],[8,45.4],[13.2,45.4],[18.4,45.4]])fold(x,z);
    // lit pictures and a lattice wall
    for(let i=0;i<4;i++){N.box(black,3+i*2.6,3.9+i*2.6,y+1.1,y+2.7,0,.05);N.box(C.mapLight,3.1+i*2.6,3.8+i*2.6,y+1.2,y+2.6,.05,.06,"b");}for(let i=0;i<9;i++)for(let j=0;j<7;j++)S.box((i+j)%2?Q.taupe:cream,.8+i*.36,1.16+i*.36,y+.3+j*.42,y+.72+j*.42,0,(i+j)%2?.05:.18);
    // the black staircase, twenty-two steps sweeping up to the left between iron rails, wider at the foot
    const cx=12.4,cz=31.5,n=22,rs=.17,RI=6.2,ang=i=>i/n*.80,rad=(i,s)=>8.6+.9*Math.max(0,1-i/6)**2,at=(i,s,h=0)=>[cx+rad(i,s)*Math.sin(ang(i)),y+h,cz+rad(i,s)*Math.cos(ang(i))],inner=(i,h)=>{const r=RI-.9*Math.max(0,1-i/6)**2;return [cx+r*Math.sin(ang(i)),y+h,cz+r*Math.cos(ang(i))];};
    const stepM=warm("#7a5630",.4),riser=warm("#4a3626",.35);
    for(let i=0;i<n;i++){const h=(i+1)*rs;for(let j=0;j<4;j++){const mix=(p,q)=>f=>p.map((v,m)=>v+(q[m]-v)*f),a=mix(inner(i,h),at(i,1,h)),b=mix(inner(i+1,h),at(i+1,1,h));face(g,stepM,[a(j/4),a((j+1)/4),b((j+1)/4),b(j/4)]);const lo=mix(inner(i,h-rs),at(i,1,h-rs));face(g,(j+i)%2?black:riser,[lo(j/4),lo((j+1)/4),a((j+1)/4),a(j/4)]);}
      for(const [p,f] of [[at,1],[inner,-1]]){const lowr=Math.max(0,h-.75),A=f>0?at(i,1,Math.max(0,lowr-rs)):inner(i,Math.max(0,lowr-rs)),B=f>0?at(i+1,1,lowr):inner(i+1,lowr),q=[A,B,[B[0],y+h+.12,B[2]],[A[0],y+h-rs+.12,A[2]]];face(g,black,f>0?q:q.reverse());}{const l=Math.max(0,h-.75),k0=Math.max(0,l-rs);if(l>0)face(g,cream,[at(i,1,k0),inner(i,k0),inner(i+1,l),at(i+1,1,l)].reverse());}}
    for(const f of [i=>at(i,1,0),i=>inner(i,0)]){const p=(i,h)=>{const q=f(i);return [q[0],y+i*rs+h,q[2]];},r=range(n+1,i=>i);line(g,C.iron,r.map(i=>p(i,1.02)),.034,7);line(g,C.iron,r.map(i=>p(i,.86)),.016,5);line(g,C.iron,r.map(i=>p(i,.22)),.016,5);for(let i=0;i<n;i++){rod(g,C.iron,p(i,.12),p(i,1.02),.014,4);rod(g,C.iron,p(i,.22),p(i+1,.86),.010,4);rod(g,C.iron,p(i+1,.22),p(i,.86),.010,4);}
      const c=f(0),s=[];for(let i=0;i<=22;i++){const t=i/22*Math.PI*3.3,r_=.32*(1-i/28);s.push([c[0]-.18-r_*Math.sin(t),y+.70+r_*Math.cos(t),c[2]]);}line(g,C.iron,s,.022,6);}
    // the gallery it leads to, and the cream spiral that climbs on from there
    const gy=y+n*rs;block(g,cream,19,x1,gy-.75,gy,z0,z1,"");block(g,cream,x0+3,19,gy-.75,gy,z0,34.6,"");{const a=inner(n,n*rs),b=at(n,1,n*rs),p=[a,b,[19,gy,b[2]],[19,gy,34.6],[a[0],gy,34.6]];face(g,cream,p);face(g,cream,p.map(q=>[q[0],gy-.75,q[2]]).reverse());}
    const rail=(...p)=>{line(g,C.iron,p.map(([x,z])=>[x,gy+1,z]),.03,6);line(g,C.iron,p.map(([x,z])=>[x,gy+.1,z]),.018,5);p.slice(1).forEach((q,i)=>{const o=p[i],l=Math.hypot(q[0]-o[0],q[1]-o[1]),m=Math.round(l/.24);for(let j=0;j<=m;j++){const x=o[0]+(q[0]-o[0])*j/m,z=o[1]+(q[1]-o[1])*j/m;rod(g,C.iron,[x,gy+.1,z],[x,gy+1,z],.010,4);}for(const h of [.35,.6,.82])rod(g,C.iron,[o[0],gy+h,o[1]],[q[0],gy+h,q[1]],.008,4);});};
    rail([19,38.2],[19,z1-.1]);rail([x0+3,34.6],[16.6,34.6]);
    {const c=[15.6,41.4],N_=36,at2=(t,r,h)=>[c[0]+r*Math.sin(t),h,c[1]+r*Math.cos(t)];for(let i=0;i<N_;i++){const t0=-2.4+i*.125,t1=t0+.125,h0=gy-.35+i*.085,h1=h0+.085,A=at2(t0,3.7,h0),B=at2(t1,3.7,h1),a=at2(t0,2.2,h0),b=at2(t1,2.2,h1),up=(p,h)=>[p[0],p[1]+h,p[2]];if(h1>top-.9)break;face(g,cream,[A,B,up(B,.75),up(A,.75)]);face(g,cream,[b,a,up(a,.75),up(b,.75)]);face(g,cream,[a,b,B,A]);face(g,Q.taupe,[up(A,.75),up(B,.75),up(b,.75),up(a,.75)]);rod(g,C.iron,up(A,1.6),up(B,1.6),.03,6);for(const e of [0,.5])rod(g,C.iron,[A[0]+(B[0]-A[0])*e,A[1]+.75+.085*e,A[2]+(B[2]-A[2])*e],[A[0]+(B[0]-A[0])*e,A[1]+1.6+.085*e,A[2]+(B[2]-A[2])*e],.011,4);}
      // glass column of rings in the eye of the spiral
      const rings=[];for(let i=0;i<8;i++)rings.push([4.2+i*.5,.02],[4.2+i*.5,.42],[4.45+i*.5,.50],[4.6+i*.5,.30]);const o=new T.Mesh(new T.LatheGeometry(rings.map(([h,r])=>new T.Vector2(r,h)),20),warm("#cfe0ea",.65,.2));o.position.set(c[0]-OX,0,c[1]-OZ);g.add(o);}
    // seats, a pink grand piano's place is left empty; palms
    for(const [x,z] of [[10.2,44.2],[12.2,44.2]]){block(g,Q.slate,x-.75,x+.75,y,y+.42,z-.4,z+.4,"");block(g,Q.slate,x-.75,x+.75,y+.42,y+.85,z+.22,z+.42,"");for(const s of [-1,1])block(g,Q.slate,x+s*.75-.1,x+s*.75+.1,y,y+.62,z-.4,z+.42,"");}
    block(g,black,11.0,11.4,y,y+.45,43.9,44.3,"");for(const [x,z] of [[7.0,34.8],[7.0,45.2]])fanPalm(x,y+.4,z,1.5,.6,9,Math.round(z));for(const [x,z] of [[7,34.8],[7,45.2]])block(g,Q.wood,x-.25,x+.25,y,y+.45,z-.25,z+.25);
  }

  // ==== the open corner at Middle Road: three storeys cut away, and stairs down to the basement hall ====
  {
    const g=corner,thin=std("#b9c4be",.06,.1,{transparent:true,opacity:.07,depthWrite:false}),GF=1.2,LG=-2.3,B0=3.75,B1=4.65,UP=7;
    const lace=std("#fff",.8,0,{map:texture([.8,.8],256,256,(c,W,H)=>{c.fillStyle="#d6cfc1";c.fillRect(0,0,W,H);c.strokeStyle="#5d564b";c.lineWidth=8;for(const [x,y] of [[0,0],[1,0],[0,1],[1,1],[.5,.5]])for(let i=0;i<6;i++){const t=i*Math.PI/3;c.beginPath();c.ellipse(W*x+W*.15*Math.cos(t),H*y+H*.15*Math.sin(t),W*.10,H*.05,t,0,7);c.stroke();}c.fillStyle="#4a453d";for(const [x,y] of [[.5,0],[0,.5],[1,.5],[.5,1]]){c.beginPath();c.arc(W*x,H*y,W*.05,0,7);c.fill();}}),emissive:"#8a7c62",emissiveIntensity:.10});
    under(g,lace,.02,NM,.02,WM,11.18);
    const N1=plan(g,NM,.16,0,0),W1=plan(g,0,0,0,WM);for(const [F,a,b] of [[N1,0,N1.L+.2],[W1,-.2,W1.L]]){F.box(C.bandGrey,a,b,11.62,11.96,-.3,.2);F.box(M.coping,a,b,11.18,11.62,-.3,.08);}
    const spots=(list,y,r=.10)=>{for(const [x,z] of list)under(g,C.bulb,x-r,x+r,z-r,z+r,y);};
    spots(range(6,i=>[1.2+i*1.9,.8]),11.165);spots(range(4,i=>[.8,2.6+i*1.9]),11.165);for(const x of [4,7,10])under(g,M.louvre,x,x+1.7,3.1,3.9,11.17);
    // the café floor: glass round a cut corner, its edge in three steps
    const gl=[[12.4,1.9],[5,1.9],[3.2,2.7],[3.2,WM]],rim=[[12.4,.75],[3.3,.75],[2.5,1.35],[2.5,WM]],cafe=over(lived(std("#121615",.1,.1),"hall",{cell:[4.2,3.2],lit:0,fill:.12,depth:5,wall:[.12,.10,.08],floor:[.07,.055,.045]},{...view,sky:"#343b3a",up:"#2b3130",town:"#1d2221",mirror:.06,pane:[1.9,3.2],joint:0}),"cafe",`outgoingLight+=vec3(.80,.46,.13)*(.25+.75*smoothstep(.1,.9,fract(vUv.y/3.2)))*(.7+.5*cHash(floor(vec2(vUv.x/1.9,3.))))*max(0.,1.-cDay);`);
    for(let i=0;i<3;i++){const F=plan(g,...gl[i],...gl[i+1]);F.plane(cafe,0,F.L,8,11.18);const n=Math.max(1,Math.round(F.L/2));for(let k_=0;k_<=n;k_++)F.box(M.dim,F.L*k_/n-.03,F.L*k_/n+.03,8,11.18,-.03,.05,"tu");F.box(M.dim,0,F.L,9.05,9.1,0,.05);
      const E=plan(g,...rim[i],...rim[i+1]);E.box(M.coping,-.05,E.L+.05,7.55,8.0,-1.2,.10);E.box(C.bandGrey,0,E.L,7.0,7.55,-1.2,0);E.box(M.dim,0,E.L,7.76,7.79,.10,.11);}
    block(g,M.deck,2.4,12.4,7.99,8,.75,WM,"");under(g,lace,2.5,12.4,.76,WM,6.99);spots([4,6,8,10,12].flatMap(x=>[2.4,4.6].map(z=>[x-.2,z])),6.975);
    // the square column, clad in three lengths of stone
    const col=clad.tile(std("#a89f91",.8),{color:"#a89f91",grout:"#4d473f",size:[1650,2333],joint:22,bond:0,vary:.05,gloss:.04,uv:true}),pts=[[5.3,1.7],[3.65,1.7],[3.65,3.35],[5.3,3.35]];
    pts.forEach((p,i)=>{const F=plan(g,...p,...pts[(i+1)%4]);F.plane(col,0,F.L,0,7);});spots([[4.1,1.45],[4.9,1.45]],6.97,.12);
    // floors: pavement level round the column, the gallery, the hall below
    const PX0=5.75,PX1=10.55,PZ0=.95,BZ=5.15,GZ=6.6;                 // the pit and the beam at its far side, the glass of the ground floor
    block(g,C.granite,0,NM,-.08,.02,0,PZ0,"tu");block(g,C.granite,0,PX0-.31,-.08,.02,PZ0,3.4,"tu");
    // the ground slab behind the shops, left open over the hall and the subway stairs
    for(const [x0,x1,z0,z1] of [[12.5,52,.9,51.9],[.4,12.5,19,63],[14.2,98.2,51.9,70.5],[.4,7.8,63,70.5],[7.8,14.2,51.9,65.4]])slabTop(podium,M.deck,x0,x1,z0,z1,-.03);
    slabTop(g,C.granite,0,NM,0,PZ0,.02);slabTop(g,C.granite,0,PX0,PZ0,3.4,.02);slabTop(g,C.granite,PX1,NM,PZ0,GZ,.02);
    // steps up from Nathan Road to the gallery, and the escalator from there to the first floor
    for(let i=0;i<8;i++){const y=.02+.1475*i,z=3.4+.3*i,F=plan(g,PX0-.3,z,1.15,z);F.plane(C.step,0,F.L,y,y+.1475);slabTop(g,C.step,1.15,PX0-.3,z,z+.3,y+.1475);}slabTop(g,C.granite,0,PX0,5.8,GZ,GF);slabTop(g,C.granite,0,4.6,GZ,WM+3.8,GF);block(g,C.granite,0,1.15,-.08,GF,3.4,WM,"");
    for(const x of [1.5,3.4,5.2]){line(g,C.chrome,[[x,.95,3.2],[x,GF+.95,5.75],[x,GF+.95,6]],.025,8);for(const [z,y] of [[3.3,.02],[4.5,.6],[5.8,GF]])rod(g,C.chrome,[x,y,z],[x,y+.95,z],.02,6);}
    {const e=window.HK_PROPS.escalator({hk,rise:B1-GF,angle:30,light:"skirt",skirt:"#8c8f90",panel:"#9fb0aa"});e.position.set(2.45-OX,GF+.005,6.7-OZ);e.rotation.y=-Math.PI/2;corner.add(e);}
    const well=warm("#4d4a44",.16);plan(g,1.15,WM+3.8,1.15,WM).plane(well,0,3.8,GF,UP);plan(g,4.3,WM,4.3,WM+3.8).plane(well,0,3.8,GF,UP);plan(g,4.3,WM+3.8,1.15,WM+3.8).plane(Q.cream,0,3.15,B1,UP);plan(g,4.3,WM+3.8,1.15,WM+3.8).plane(well,0,3.15,GF,B1);under(g,Q.white,1.15,4.3,WM,WM+3.8,UP);
    {const F=plan(g,4.3,WM,1.15,WM);F.plane(M.dark,0,F.L,8,11.18);F.box(C.bandGrey,0,F.L,6.55,8,-.2,.05);raised(F,.7,2.4,6.72,7.3,256,88,(c,W,H,k_)=>text(c,"SOGO",W/2,H*.54,H*.95,k_,{font:serif,weight:700,wide:W*.96}),["#0c2f8a","#7fb4ff"],.08).forEach(m=>{m.material.emissive.set("#5e9bff");m.material.emissiveMap=m.material.map;m.material.emissiveIntensity=.8;});}
    // the pit: fifteen granite steps down between granite walls
    const n=15,rs=(.02-LG)/n,go=(BZ-PZ0-.25)/(n-1);
    for(let i=0;i<n;i++){const y=.02-rs*(i+1),z=PZ0+go*i;const F=plan(g,PX0,z,PX1,z);slabTop(g,C.step,PX0,PX1,z,z+go,y);const S=plan(g,PX0,z,PX1,z);S.plane(C.step,0,S.L,y,y+rs);block(g,M.dim,PX0,PX1,y+.003,y+.006,z+.03,z+.10,"ubwe");}
    const side=(x,s,z0,z1,y0,y1,m)=>{const F=s>0?plan(g,x,z1,x,z0):plan(g,x,z0,x,z1);F.plane(m,0,z1-z0,y0,y1);};
    side(PX0,1,PZ0,BZ,LG,GF,C.granite);
    side(PX1,-1,PZ0,BZ,LG,.02,C.granite);block(g,C.granite,PX0-.3,PX0,0,GF,PZ0+.9,5.8,"u");
    // two glass rails on brass posts, on granite blocks
    for(const [x,e] of [[7.1,.35],[9.2,-.35]]){block(g,C.granite,x-.28,x+.28,.02,.30,PZ0-.45,PZ0+.35);const A=[x,.3,PZ0+.1],Z=[x+e,LG+.2,BZ-1.0];for(const p of [A,[(A[0]+Z[0])/2,(A[1]+Z[1])/2,(A[2]+Z[2])/2],Z])rod(g,C.brass,p,[p[0],p[1]+1.05,p[2]],.03,6);face(g,C.rim,[A,Z,[Z[0],Z[1]+.95,Z[2]],[A[0],A[1]+.95,A[2]]]);rod(g,C.chrome,[A[0],A[1]+1.05,A[2]],[Z[0],Z[1]+1.05,Z[2]],.025,8);}
    face(g,C.rim,[[7.45,LG+.2,BZ-1],[8.85,LG+.2,BZ-1],[8.85,LG+1.15,BZ-1],[7.45,LG+1.15,BZ-1]]);for(const x of [PX0+.09,PX1-.09])line(g,C.chrome,[[x,.95,PZ0],[x,LG+1.0,BZ-.4]],.025,8);
    // the round-nosed beam with its blue letters, and the gallery's rail on top
    const nose=range(9,i=>{const t=-Math.PI/2+i*Math.PI/8;return [.46+.46*Math.sin(t),.30*Math.cos(t)];});for(let i=0;i<8;i++){const [y0,d0]=nose[i],[y1,d1]=nose[i+1];face(g,C.beam,[[PX1,y0,BZ-d0],[PX0,y0,BZ-d0],[PX0,y1,BZ-d1],[PX1,y1,BZ-d1]],[[0,i*.18],[PX1-PX0,i*.18],[PX1-PX0,(i+1)*.18],[0,(i+1)*.18]]);}
    plan(g,PX1,BZ,PX0,BZ).box(C.bandGrey,0,PX1-PX0,.92,GF,-.4,.12);under(g,Q.white,PX0-1,PX1+.5,BZ,18.5,.0);
    {const F=plan(g,PX1,BZ-.32,PX0,BZ-.32),l=F.L;for(const [w_,c_,i_] of [[.02,"#18a4ff",1],[.10,"#c4f0ff",1.1]]){const m=poster(F,l/2-1.05,l/2+1.05,.12,.82,w_,512,171,(c,W,H)=>{if(w_<.05){c.shadowColor=c_;c.shadowBlur=W*.03;c.lineJoin="round";c.strokeStyle=c_;c.save();c.font=`700 ${H*.92}px ${serif}`;c.textAlign="center";c.textBaseline="middle";c.translate(W/2,H*.54);c.scale(W*.90/c.measureText("SOGO").width,1);c.lineWidth=H*.12;c.strokeText("SOGO",0,0);c.restore();}else text(c,"SOGO",W/2,H*.54,H*.92,c_,{font:serif,weight:700,wide:W*.90});},clear);m.material.emissive.set(c_);m.material.emissiveMap=m.material.map;m.material.emissiveIntensity=i_;}
      solid(F,l/2-1.05,l/2+1.05,.12,.82,.04,.07,512,171,(c,W,H)=>text(c,"SOGO",W/2,H*.54,H*.92,"#fff",{font:serif,weight:700,wide:W*.90}),"#dff6ff","#1c78b4",{emissive:"#b8ecff",emissiveIntensity:.9});
      const R_=plan(g,PX1,BZ+.02,PX0,BZ+.02);R_.plane(C.rim,0,R_.L,GF,GF+1);R_.rod(C.chrome,[[0,GF+1.03,0],[R_.L,GF+1.03,0]],.026,8);}
    // the hall below: cream floor with a black and cream chequered carpet of marble, red mats, glass doors at the end
    const hall=warm("#cdb995",.30),dia=std("#fff",.25,0,{map:texture([.6,.6],128,128,(c,W,H)=>{c.fillStyle="#e6d9b8";c.fillRect(0,0,W,H);c.fillStyle="#1d1a17";c.save();c.translate(W/2,H/2);c.rotate(Math.PI/4);c.fillRect(-W*.62,-H*.09,W*1.24,H*.18);c.rotate(Math.PI/2);c.fillRect(-W*.62,-H*.09,W*1.24,H*.18);c.restore();}),emissive:"#e6d9b8",emissiveIntensity:.18});dia.emissiveMap=dia.map;
    slabTop(g,hall,PX0-1,PX1+.5,BZ-.3,18.5,LG-.03);slabTop(g,Q.dark,6.2,10.2,6.2,9.6,LG+.012);slabTop(g,dia,6.45,9.95,6.45,9.35,LG+.022);for(const [x,z] of [[7.1,5.75],[9.2,5.75],[8.2,10.3],[8.2,12]])slabTop(g,Q.red,x-.9,x+.9,z-.35,z+.35,LG+.03);
    plan(g,PX0-1,18.5,PX0-1,BZ).plane(hall,0,18.5-BZ,LG-.04,0);plan(g,PX1+.5,BZ,PX1+.5,18.5).plane(Q.cream,0,18.5-BZ,LG-.04,0);{const F=plan(g,PX1+.5,16,PX0-1,16);F.plane(Q.white,0,F.L,LG,0,-2.5);F.plane(C.see,0,F.L,LG,-.1);for(let i=0;i<=6;i++)F.box(C.chrome,F.L*i/6-.04,F.L*i/6+.04,LG,-.05,-.04,.04,"");F.box(C.chrome,0,F.L,-.14,0,-.05,.05,"");for(let i=0;i<4;i++){const u=.35+i*1.55;F.box(Q.oak,u,u+1.05,LG,LG+.75,-2.0,-1.3);for(let j=0;j<4;j++)F.box([Q.red,Q.teal,Q.dark,Q.cream][(i+j)%4],u+.08+j*.25,u+.24+j*.25,LG+.75,LG+.98,-1.85,-1.5);for(const y of [1.25,1.7])F.box(Q.oak,u,u+1.05,LG+y,LG+y+.03,-2.49,-2.2);}}
    for(const [x,z] of [[PX0-1,BZ],[PX1,BZ]])block(g,C.granite,x,x+(x<PX0?1:.5),LG,0,z-.02,z+.02);for(let z=6;z<16;z+=1.6)for(const x of [6.4,8.2,10])under(g,C.bulb,x-.09,x+.09,z-.09,z+.09,-.02);
    // ground floor: clear glass, a bright shop behind; first floor over a moulded grey band
    const g1=plan(g,PX1,GZ,4.6,GZ),g2=plan(g,4.6,GZ,4.6,WM);
    slabTop(g,Q.floor,PX0,PX1,BZ,GZ,GF);under(g,lace,.5,NM,BZ-.4,GZ+.1,B0-.01);
    for(const F of [g1,g2]){F.plane(thin,0,F.L,GF,B0);const m=Math.round(F.L/1.5);for(let i=0;i<=m;i++)F.box(M.dim,F.L*i/m-.02,F.L*i/m+.02,GF,B0,-.03,.03,"");}
    slabTop(g,Q.floor,4.6,NM,GZ,12,GF+.01);plan(g,NM,12,4.6,12).plane(Q.cream,0,NM-4.6,GF,B0);under(g,Q.white,4.6,NM,GZ,12,B0-.02);plan(g,PX1+1,GZ,PX1+1,12).plane(Q.cream,0,12-GZ,GF,B0);
    {const F=plan(g,NM-1,11.6,5,11.6);const y=[GF+.5,GF+1.1,GF+1.7],q=hk.rng(31);for(const v of y){F.box(Q.oak,0,F.L,v-.03,v,-.2,.15);for(let u=.4;u<F.L;u+=.6)BAGS[Math.floor(q()*5)].push([...F.at(u,v,0),F.turn,1]);}for(const [x,z] of [[6.4,8.4],[8.8,9.2]]){block(g,Q.white,x-.6,x+.6,GF,GF+.9,z-.35,z+.35);for(const e of [-.3,.2])BAGS[Math.floor(q()*5)].push([x+e,GF+.9,z,.4,1.2]);}DOLLS[0].push([5.5,GF,7.3,2.6,1]);DOLLS[1].push([9.9,GF,7.4,3.4,1]);for(let x=5.4;x<12;x+=1.2)for(const z of [7.4,9.2,11])under(g,C.bulb,x-.07,x+.07,z-.07,z+.07,B0-.035);}
    // Longchamp's lit picture at the end of that glass: a figure in red before pale rocks, drawn for this model
    {const F=plan(g,6.35,GZ-.32,4.75,GZ-.32);F.box(M.black,0,F.L,GF,B0-.1,-.25,0,"");poster(F,.1,F.L-.1,GF+.15,B0-.55,.03,256,350,(c,W,H)=>{wash(c,W,H,"#2368b4","#9cc4df",.7,.2);const r=hk.rng(41);for(const [x,y_,a_,b_] of [[.12,.92,.4,.24],[.86,.95,.42,.36],[.5,1.02,.6,.16]]){const g=c.createLinearGradient(0,H*(y_-b_),W*.3,H);g.addColorStop(0,"#efe3cb");g.addColorStop(1,"#857560");c.fillStyle=g;c.beginPath();c.moveTo(W*(x-a_),H);for(let i=0;i<=9;i++)c.lineTo(W*(x-a_+2*a_*i/9),H*(y_-b_*Math.sin(Math.PI*i/9)*(.75+.35*r())));c.lineTo(W*(x+a_),H);c.fill();}person(c,W*.5,H*.07,H*.84,{dress:["#d9382e","#7d1414"],bag:"#e8dcc2"});},lit(.55));
      poster(F,.1,F.L-.1,B0-.48,B0-.18,.03,256,53,(c,W,H)=>{c.fillStyle="#111";c.fillRect(0,0,W,H);text(c,"LONGCHAMP",W/2,H*.55,H*.6,"#fff",{weight:600,wide:W*.8});},lit(.6));}
    // A shallow show window: thin glass, a lit back .95 m behind it, and shelves of bags where there are any.
    const q=hk.rng(53),win=(F,a,b,y0,y1,back,rows=0)=>{const d=-.95;F.plane(thin,a,b,y0,y1);F.plane(back,a,b,y0,y1,d);F.side(back,[a,0],[a,d],y0,y1);F.side(back,[b,d],[b,0],y0,y1);F.flat(back,a,b,y0+.01,0,d);F.flat(Q.white,a,b,y1-.01,d,0);for(let u=a+.4;u<b;u+=.9)F.flat(C.bulb,u-.05,u+.05,y1-.03,-.35,-.25);
      for(let i=0;i<rows;i++){const y=y0+.45+i*.68;F.box(Q.white,a+.05,b-.05,y-.03,y,d,d+.38);for(let u=a+.35;u<b-.2;u+=.5+.25*q())BAGS[Math.floor(q()*5)].push([...F.at(u,y,d+.2),F.turn,1]);}};
    const u1_=plan(g,NM,GZ-.9,4.1,GZ-.9),u2_=plan(g,4.1,GZ-.9,4.1,WM);
    for(const F of [u1_,u2_]){F.box(C.bandGrey,-.02,F.L+.02,B0,B1,-1.2,.30);F.box(M.coping,-.02,F.L+.02,B1-.10,B1,.30,.38);F.box(M.dim,0,F.L,B0+.42,B0+.46,.30,.31);win(F,.02,F.L-.02,B1,UP,Q.slate);const m=Math.round(F.L/1.45);for(let i=0;i<=m;i++)F.box(M.dim,F.L*i/m-.03,F.L*i/m+.03,B1,UP,-.02,.06,"b");}
    // pictures behind the first-floor glass: light and dark only
    poster(u1_,2.4,5.2,B1+.1,UP-.1,.04,512,412,mono(1,.38),lit(.20));poster(u2_,.2,3.9,B1+.1,UP-.1,.04,512,310,mono(-1,.62),lit(.20));
    // Michael Kors on the east side: a tall picture, then two storeys of lit window
    {const F=plan(g,NM-.05,1.9,PX1,GZ-.7),L=F.L;F.plane(C.granite,0,L,-0,GF-.1,0);F.box(M.black,0,1.95,GF-.1,UP,-.3,.05);poster(F,.12,1.82,GF,6.2,.08,340,1000,(c,W,H)=>{c.fillStyle="#121214";c.fillRect(0,0,W,H);wash(c,W,H,"#3b3f42","#0b0b0d",.7,.15,"rgba(210,215,215,.45)");person(c,W*.52,H*.09,H*.62,{dress:["#cf2f2b","#6b0f12"],bag:"#b3201f",skin:["#dcae90","#7d4c37"]});
        const l=c.createLinearGradient(0,H*.68,0,H);l.addColorStop(0,"#5f7f96");l.addColorStop(1,"#22303a");c.fillStyle=l;c.fillRect(0,H*.68,W,H*.32);c.fillStyle="#d9dee0";c.beginPath();c.moveTo(W*.05,H*.92);c.lineTo(W*.7,H*.78);c.lineTo(W*.98,H*.8);c.lineTo(W*.8,H*.98);c.fill();},lit(.18));
      const mk=(c,W,H)=>text(c,"MICHAEL KORS",W/2,H*.54,H*.7,"#f4f0e6",{weight:600,wide:W*.92});poster(F,.15,1.8,6.35,6.7,.08,384,81,mk,{...clear,...lit(.8)});
      win(F,1.95,L,GF+.05,B0,Q.cream,3);win(F,1.95,L,B1,UP,Q.cream,2);{const g0=F.g;for(let i=0;i<2;i++)F.box(Q.white,2.2+i*.85,2.85+i*.85,B1,B1+.75+.2*i,-.8,-.35);F.g=g0;}F.box(C.bandGrey,1.95,L,B0,B1,-.4,.18);F.box(M.black,1.95,L,GF-.1,GF+.05,-.1,.06);for(const u of [1.95,3.2,L-.05])for(const [y0,y1] of [[GF,B0],[B1,UP]])F.box(C.brass,u-.02,u+.02,y0,y1,-.02,.05,"b");poster(F,2.05,3.7,B0+.3,B0+.62,.21,384,55,mk,{...clear,...lit(.8)});}
    {const e=plan(g,NM,.15,NM,1.95);e.plane(M.stone,0,e.L,0,11.2);}
    // the pier to Nathan Road with its long banner and yellow light box
    {const V=plan(g,1.15,WM,0,WM);V.plane(M.stone,0,1.15,0,11.2);poster(V,.06,1.09,3.7,11.05,.05,150,1070,(c,W,H)=>{const l=c.createLinearGradient(0,0,0,H);l.addColorStop(0,"#b01f33");l.addColorStop(1,"#c2203f");c.fillStyle=l;c.fillRect(0,0,W,H);text(c,"SOGO",W/2,H*.035,W*.24,"#fff");text(c,"TST",W/2,H*.062,W*.24,"#fff");c.translate(W/2,H*.54);c.rotate(Math.PI/2);text(c,"CLOSING SUPER SALE",0,0,W*.62,"#fff",{weight:800,wide:H*.84});},lit(.15));
      V.box(M.lip,.12,1.03,1.55,3.45,0,.22);poster(V,.18,.97,1.62,3.38,.26,160,356,(c,W,H)=>{c.fillStyle="#efc02a";c.fillRect(0,0,W,H);text(c,"EVERYTHING",W/2,H*.3,W*.17,"#8a2a18",{weight:800,wide:W*.86});text(c,"MUST",W/2,H*.47,W*.32,"#8a2a18",{weight:800});text(c,"GO!",W/2,H*.64,W*.32,"#8a2a18",{weight:800});},lit(.35));}
  }

  // ==== the roofs ====
  {
    const Q0=R.pool,tile=std("#fff",.25,.02,{map:texture([.5,.5],128,128,(c,W,H)=>{const r=hk.rng(2);c.fillStyle="#dfe9ee";c.fillRect(0,0,W,H);for(let i=0;i<5;i++)for(let j=0;j<5;j++){c.fillStyle=["#1f5fae","#2a74c4","#174c93","#3a86d2"][Math.floor(r()*4)];c.fillRect(i*W/5+1.5,j*H/5+1.5,W/5-3,H/5-3);}})}),slate=clad.tile(std("#6f6a63",.9),{color:"#6f6a63",second:"#8a857c",share:.4,grout:"#3a3733",size:[420,90],joint:8,bond:.5,vary:.22,gloss:.02,uv:true}),wood=std("#7a5a3c",.85),straw=std("#b89a62",.95),blue=metal("#4a6f9a"),rattan=std("#3b332d",.9),cushion=std("#e4e0d5",.9);
    // ripples: bright crossing lines on the water
    M.water.map=M.deep.map=texture([2.6,2.6],256,256,(c,W,H)=>{c.fillStyle="#d8d8d8";c.fillRect(0,0,W,H);const r=hk.rng(6);for(let i=0;i<70;i++){const x=r()*W,y=r()*H,a=14+26*r();c.strokeStyle=r()<.6?"rgba(255,255,255,.75)":"rgba(120,150,170,.55)";c.lineWidth=1.5+3*r();for(const [p,q] of [[0,0],[W,0],[-W,0],[0,H],[0,-H]]){c.beginPath();c.moveTo(x+p-a,y+q);c.quadraticCurveTo(x+p,y+q-6-9*r(),x+p+a,y+q+4);c.stroke();}}});
    // blue mosaic edge, stacked slate wall with bamboo behind it on three sides (2013)
    const pool=[[8.6,13.0],[11,14.6],[14.2,13.7],[20.5,13.7],[23.2,14.6],[25.6,12.6],[25.6,5.6],[8.6,5.6]];pool.forEach((p,i)=>{const q=pool[(i+1)%pool.length],F=plan(roof,...q,...p);F.plane(tile,0,F.L,Q0-.14,Q0+.035,.03);F.flat(tile,0,F.L,Q0+.035,.0,-.28);});
    for(const [a,b,c,d] of [[3.3,4.3,3.1,18.9],[4.3,30.6,3.1,3.8],[30,30.7,3.8,18.9]])block(roof,slate,a,b,R.n,Q0+.75,c,d);
    for(const [p,q] of [[[3.8,4],[3.8,18.6]],[[4.6,3.45],[30.3,3.45]],[[30.35,4.4],[30.35,18.6]]])green.shrubs([[gx(p[0]),Q0+.7,gz(p[1])],[gx(q[0]),Q0+.7,gz(q[1])]],{height:2.5,width:.9,kind:"light",tint:[1.0,.95,.55],seed:Math.round(p[0]+q[1])});
    for(const z of [6.6,12]){for(const e of [0,.55])line(roof,C.chrome,[[25.0,Q0-.5,z+e],[25.3,Q0+.55,z+e],[25.7,Q0+.80,z+e],[26.1,Q0+.45,z+e],[26.15,Q0,z+e]],.028,7);}
    // four thatched shades south of the pool, loungers under and beside them
    const hats=[];for(const [x,z] of [[9.5,17.2],[14.2,17.5],[19,17.3],[24,17.2]]){rod(roof,wood,[x,R.n,z],[x,R.n+2.6,z],.05,7);hats.push([x,R.n+2.1,z]);}inst(roof,"thatch",new T.ConeGeometry(1.45,.85,18,1,false).translate(0,.42,0),straw,hats);
    const chair=parts([[-.32,.32,.28,.34,-.95,.45],[-.32,.32,.34,.70,.45,.52],[-.30,-.25,0,.28,-.9,-.85],[.25,.30,0,.28,-.9,-.85],[-.30,-.25,0,.28,.35,.40],[.25,.30,0,.28,.35,.40]]),pad=parts([[-.29,.29,.34,.40,-.92,.44]]),seats=[];
    for(const z of [6.4,7.6,8.8,10,11.2,12.4])seats.push([7.4,Q0,z,-Math.PI/2],[27.0,Q0,z,Math.PI/2]);for(const x of [8.6,10.4,13.3,15.1,18.1,19.9,23.1,24.9])seats.push([x,R.n+.02,17.2,Math.PI]);
    for(let i=0;i<7;i++)seats.push([19.6+i*1.15,R.s,24.2,0],[19.6+i*1.15,R.s,29.2,0]);inst(roof,"loungers",chair,rattan,seats);inst(roof,"cushions",pad,cushion,seats);
    // white oval canopy and blue posts by the pool bar
    {const o=new T.Mesh(new T.SphereGeometry(1,24,8,0,Math.PI*2,0,Math.PI/2),M.coat);o.scale.set(2.6,.7,1.7);o.position.set(27.6-OX,R.n+2.6,16.6-OZ);o.castShadow=true;roof.add(o);for(const [x,z] of [[25.9,15.8],[29.3,15.8],[25.9,17.4],[29.3,17.4]])rod(roof,blue,[x,R.n,z],[x,R.n+2.8,z],.06,8);block(roof,wood,26.2,29,R.n,R.n+1.05,16.9,17.4);}
    for(const x of [6.9,27.8]){rod(roof,blue,[x,Q0,4.4],[x,Q0+2.6,4.4],.07,8);block(roof,blue,x-1.2,x+1.2,Q0+2.6,Q0+2.75,4.2,4.6,"");}
    // steps up to the pool edge, rail round it on the south
    for(let i=0;i<5;i++)block(roof,M.pave,15.5,18.5,R.n,Q0-.2*i-.2,15.4+.3*i,15.7+.3*i,"ub");
    // the garden on the spine: lawn, hedges, planks, a pale pergola on the west
    slabTop(roof,M.lawn,28.6,32.3,20.5,32.6,R.s+.05);slabTop(roof,wood,18.6,28.4,22,31.2,R.s+.06);green.cover([[gx(28.7),gz(20.6)],[gx(32.2),gz(20.6)],[gx(32.2),gz(32.5)],[gx(28.7),gz(32.5)]],{y:R.s+.07,height:.25,density:.35,seed:9});
    green.shrubs([[gx(18.2),R.s,gz(20.6)],[gx(18.2),R.s,gz(32)]],{height:1.1,width:.7,kind:"dark",seed:10});green.shrubs([[gx(18.6),R.s,gz(32.3)],[gx(32),R.s,gz(32.3)]],{height:1.2,width:.8,kind:"green",seed:11});for(const [x,z] of [[30.6,22.5],[30.8,29]])green.palm(gx(x),R.s,gz(z),3.4,{kind:"fan",reach:1.4,seed:Math.round(z)});
    for(let z=21;z<33;z+=1.5)block(roof,M.white,14.4,18,R.s+2.35,R.s+2.5,z-.05,z+.05,"");
    // plant: louvred units with fans on top, ducts, pipes and dishes. The kinds are a guess, the places are from the satellite pictures.
    const fan=[],box=(x0,x1,h,z0,z1,y=R.s)=>{for(const [a,b,c,d] of [[x0,z1,x1,z1],[x1,z1,x1,z0],[x1,z0,x0,z0],[x0,z0,x0,z1]]){const F=plan(roof,a,b,c,d);F.box(M.louvre,.15,F.L-.15,y+.25,y+h-.3,0,.03,"btulr");}const nx=Math.max(1,Math.round((x1-x0)/1.5));for(let i=0;i<nx;i++)fan.push([x0+(x1-x0)*(i+.5)/nx,y+h+.08,(z0+z1)/2]);};
    for(let i=0;i<11;i++)box(19+i*6.9,22.6+i*6.9,1.5+.5*(i%2),55,57.4);box(42.6,47,1.7,5,9,R.n);box(42.8,45,1.5,12,17,R.n);box(28,31.5,2.4,44,51);box(36.8,41,3.1,4.8,14,R.n);inst(roof,"fans",new T.CylinderGeometry(.55,.6,.16,16),M.dim,fan);
    block(roof,M.steel,17,94,R.s+.35,R.s+.95,58.6,59.4,"");for(let x=18;x<94;x+=3)block(roof,M.dim,x,x+.1,R.s,R.s+.4,58.7,59.3);for(const [z,y] of [[60.2,.3],[60.5,.3],[60.8,.42]])rod(roof,M.steel,[10,R.s+y,z],[95,R.s+y,z],.07,7);
    for(const [x,z] of [[16.5,48],[16.5,52],[30,40]]){rod(roof,M.steel,[x,R.s,z],[x,R.s+1.2,z],.06,7);const o=new T.Mesh(new T.SphereGeometry(1.5,20,6,0,Math.PI*2,0,.62),std("#d9d9d4",.6,.1,{side:T.DoubleSide}));o.position.set(x-OX,R.s+2.6,z-OZ-.6);o.rotation.x=2.2;o.castShadow=true;roof.add(o);}
    {const F=[[21.2,40.6,25.2,40.6],[25.2,40.6,25.2,36.6],[25.2,36.6,21.2,36.6],[21.2,36.6,21.2,40.6]];for(const q of F)plan(roof,...q).box(M.louvre,.2,3.8,R.s+.3,R.s+1.3,0,.03,"b");}
    const H=plan(roof,7.5,68,95,68);for(let i=0;i<16;i++){const u=2.7+i*5.5;H.rod(M.steel,[[u,69.75,0],[u,69.9,.8]],.03);H.box(M.steel,u-.2,u+.2,69.8,69.95,.7,.9,"");}
    // the inner court between the wings and the neighbour: ducts at the foot of the walls, a planted strip (2016, 2022)
    block(roof,M.steel,SX+.5,SX+1.3,15.9,16.7,21,52,"");block(roof,M.steel,SX+1.3,51.5,15.9,16.6,20.2,20.9,"");for(const z of [24,31,38,45]){block(roof,M.plant,SX+2,SX+4.2,15.55,17.3,z,z+2.2);}block(roof,M.concrete,44,51.6,15.55,16.1,24,46);green.shrubs([[gx(45),16.1,gz(25)],[gx(45),16.1,gz(45)]],{height:1.3,width:1.4,kind:"green",seed:21});green.shrubs([[gx(49),16.1,gz(25)],[gx(49),16.1,gz(45)]],{height:1.0,width:1.6,kind:"dark",seed:22});for(const z of [29,40])green.tree(gx(47.2),16.1,gz(z),5,{kind:"camphor",spread:4.4,seed:z});
    // the terrace over Nathan Road: planks, a hedge at the corner
    slabTop(podium,M.pave,3.5,13.7,20.2,53,15.58);
  }

  // ---- all the small parts at once
  inst(podium,"lamps",parts([[-.09,.09,-.18,.18,-.08,.08]]),metal("#8c857a"),LAMPS);inst(podium,"walllamps",parts([[-.16,.16,-.25,.25,-.13,.12],[-.10,.10,.20,.26,-.10,.08]]),M.dim,WALLS);inst(podium,"floods",parts([[-.4,.4,-.13,.13,-.17,.17],[-.03,.03,-.3,-.1,-.03,.03]]),C.chrome,FLOODS);
  const handbag=parts([[-.17,.17,0,.22,-.06,.06],[-.10,-.085,.22,.36,-.01,.01],[.085,.10,.22,.36,-.01,.01],[-.10,.10,.35,.365,-.01,.01],[-.03,.03,.14,.17,.06,.068]]);BAGS.forEach((l,i)=>inst(shops,"bags"+i,handbag,bagM[i],l));
  const doll=new T.LatheGeometry([[.16,0],[.16,.02],[.03,.03],[.04,.55],[.19,.62],[.17,.95],[.13,1.12],[.20,1.38],[.17,1.48],[.05,1.52],[.045,1.58],[.09,1.64],[.10,1.74],[.06,1.83],[0,1.85]].map(([r,y])=>new T.Vector2(r,y)),12);doll.scale(1,1,.72);DOLLS.forEach((l,i)=>inst(shops,"dolls"+i,doll,dollM[i],l));
  green.plant("sheraton_planting");

  // The single viewer has no street of its own: a strip of pavement that fades. On the map the district draws it.
  if(k.studio){const r=window.HK_PROPS.roadside({hk,group:ground,seed:"sheraton"}),o=[[0,0],[5.75,0],[10.55,0],[52.2,.75],[52.2,51.9],[98.5,51.9],[98.5,70.9],[0,70.9]].map(([x,z])=>[gx(x),gz(z)]);r.fade(o,{surface:"bricks",width:6,out:4,y:0,closed:true,side:-1});r.finish("sheraton_fade");}

  root.userData.afterFinish=()=>{
    rooms.finish(root);const aged=window.HK_PROPS.weather({hk});
    aged(M.white,"paint",{runs:.14,foot:0,broad:.04});aged(M.crown,"paint",{runs:.30,foot:0,broad:.05});for(const t of M.tone)aged(t,"paint",{runs:.05,foot:0,broad:.05});
    aged(M.stone,"stone",{runs:.55,foot:.3,broad:.13,patch:.07});aged(M.foot,"stone",{runs:.12,foot:.4,broad:.07,patch:.02});aged(M.coping,"stone",{runs:.4,foot:0,broad:.08});aged(M.concrete,"concrete",{runs:.6,broad:.16});aged(M.party,"paint",{runs:.4,broad:.06,foot:0});aged(M.fin,"paint",{runs:.2,foot:0});
    aged(M.deck,"concrete",{runs:0,broad:.16,patch:.1,foot:0});aged(M.coat,"concrete",{runs:0,broad:.18,patch:.08,foot:0});aged(M.grey,"concrete",{runs:0,broad:.15,patch:.1,foot:0});aged(M.pave,"stone",{runs:0,broad:.10,foot:0});aged(M.plant,"paint",{runs:.3,broad:.08,foot:0});aged(M.brown,"paint",{runs:.2,foot:0});aged(C.granite,"stone",{runs:0,foot:.2,broad:.05});aged(C.step,"stone",{runs:0,foot:0,broad:.08});
    aged.finish(root);
  };
  // Night, as at 18:20 on 2023-01-11: orange fins, gold mesh, blue letters, two rooms in three lit.
  const GLOW=[[C.orange,"#ff8a2a",1.5],[M.finside,"#ff8426",1.1],[M.shop,"#ffd9a0",.8],[M.pale,"#ffffff",1.5],[M.blue,"#2c55d8",1.4],[M.hoard,"#ffffff",1.5],[C.beam,"#4a5fae",.22],...Object.values(Q).map(m=>[m,m.color.getStyle(),1.25]),...blueSigns.map(s=>[s.material,"#1a66dc",.95])].map(([m,c,i])=>[m,new T.Color(c),i,m.emissive.clone(),m.emissiveIntensity]);
  root.userData.setPreviewView=v=>{const dark=v==="night";hk.strength.value=dark?.12:1;rooms.night.value=dark?1:0;for(const [m,c,i,c0,i0] of GLOW){m.emissive.copy(dark?c:c0);m.emissiveIntensity=dark?i:i0;}};
};
