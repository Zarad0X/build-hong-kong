// K11 MUSEA, 18 Salisbury Road, with the two K11 ARTUS slabs on its roof. Metres; y = 0 is the harbour promenade, +Z the harbour,
// -Z Salisbury Road, +X the Rosewood. Sources and measurements: studio/landmarks/k11.md. Walls are paths [x,z], left to right as seen
// from outside. What only a close look needs is in close/k11-near.js.
window.buildK11=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail),rnd=hk.rng(16077666);
  const group=name=>{const g=new T.Group();g.name="k11_"+name;root.add(g);return g;};
  const mall=group("mall"),roof=group("roof"),artus=group("artus"),plants=group("plants");
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});

  // ---- one mesh per material: polygons are gathered here and built at the end
  const sheets=new Map();
  function face(g,m,pts,uv,nor){
    const key=g.name+m.uuid;if(!sheets.has(key))sheets.set(key,{g,m,p:[],uv:[],n:[]});
    const s=sheets.get(key),[a,b,c]=pts,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],f=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],k=Math.hypot(...f)||1;
    for(let i=1;i<pts.length-1;i++)for(const n of [0,i,i+1]){const q=pts[n];s.p.push(...q);s.uv.push(...(uv?uv[n]:[((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]]));s.n.push(...(nor?nor[n]:f.map(t=>t/k)));}
  }
  function block(g,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,...q)=>skip.includes(k)||face(g,m,q);
    f("f",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("b",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }
  // A flat polygon of [x,z] corners, whichever way round they are given; holes are cut out of it.
  const flat=(g,m,pts,y,up=true,holes=[])=>{const all=[pts,...holes].flat();for(const t of T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(p[0],-p[1])),holes.map(h=>h.map(p=>new T.Vector2(p[0],-p[1]))))){
    const q=t.map(i=>[all[i][0],y,all[i][1]]),v=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]),o=(v<0)===up;face(g,m,o?q:q.reverse(),(o?t:[...t].reverse()).map(i=>all[i]));}};
  const rect=(x0,x1,z0,z1)=>[[x0,z1],[x1,z1],[x1,z0],[x0,z0]];

  // ---- a lane: a path with rounded corners, its normals and its length
  function lane(pts,r=2.4,closed=false,seg=far?3:7){
    const out=[],n=pts.length;
    pts.forEach((p,i)=>{const a=pts[(i+n-1)%n],b=pts[(i+1)%n],R=p[2]??r;if(!closed&&(i===0||i===n-1)||R<=0){out.push([p[0],p[1]]);return;}
      const la=Math.hypot(a[0]-p[0],a[1]-p[1]),lb=Math.hypot(b[0]-p[0],b[1]-p[1]),k=Math.min(R,la*.48,lb*.48),A=[p[0]+(a[0]-p[0])/la*k,p[1]+(a[1]-p[1])/la*k],B=[p[0]+(b[0]-p[0])/lb*k,p[1]+(b[1]-p[1])/lb*k];
      const bend=Math.acos(Math.max(-1,Math.min(1,-((a[0]-p[0])*(b[0]-p[0])+(a[1]-p[1])*(b[1]-p[1]))/la/lb))),m=Math.max(1,Math.round(seg*Math.min(1,bend/1.4)));
      for(let j=0;j<=m;j++){const t=j/m;out.push([A[0]*(1-t)**2+2*p[0]*t*(1-t)+B[0]*t*t,A[1]*(1-t)**2+2*p[1]*t*(1-t)+B[1]*t*t]);}});
    if(closed)out.push([...out[0]]);
    return dress(out,closed);
  }
  function dress(p,closed=false){
    const s=[0],e=[];for(let i=1;i<p.length;i++){const d=[p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]],l=Math.hypot(...d)||1e-6;s.push(s[i-1]+l);e.push([-d[1]/l,d[0]/l]);}
    const sharp=(a,b)=>a[0]*b[0]+a[1]*b[1]<.72,L=[],R=[],M=[];
    for(let i=0;i<p.length;i++){const a=e[i-1]??(closed?e.at(-1):e[0]),b=e[i]??(closed?e[0]:e.at(-1)),h=[a[0]+b[0],a[1]+b[1]],l=Math.hypot(...h)||1,m=[h[0]/l,h[1]/l],c=Math.max(.5,m[0]*a[0]+m[1]*a[1]);M.push([m[0]/c,m[1]/c]);const k=sharp(a,b);L.push(k?a:m);R.push(k?b:m);}
    return {p,s,L,R,M,len:s.at(-1),at(i,d=0){return [p[i][0]+M[i][0]*d,p[i][1]+M[i][1]*d];}};
  }
  // point t metres along a lane: [x,z,nx,nz]
  const along=(l,t)=>{let i=1;while(i<l.p.length-1&&l.s[i]<t)i++;const k=(t-l.s[i-1])/(l.s[i]-l.s[i-1]||1),a=l.p[i-1],b=l.p[i],n=l.M[i-1].map((v,j)=>v+(l.M[i][j]-v)*k),q=Math.hypot(...n);return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,n[0]/q,n[1]/q];};
  const skin=(g,m,l,y0,y1,d=0,e=d)=>{for(let i=1;i<l.p.length;i++){const a=l.at(i-1,d),b=l.at(i,d),c=l.at(i,e),f=l.at(i-1,e),A=l.R[i-1],B=l.L[i],n=[[A[0],0,A[1]],[B[0],0,B[1]]];
    face(g,m,[[a[0],y0,a[1]],[b[0],y0,b[1]],[c[0],y1,c[1]],[f[0],y1,f[1]]],[[l.s[i-1],y0],[l.s[i],y0],[l.s[i],y1],[l.s[i-1],y1]],[n[0],n[1],n[1],n[0]]);}};
  const ledge=(g,m,l,y,d0,d1,up=true)=>{for(let i=1;i<l.p.length;i++){const q=[l.at(i-1,d1),l.at(i,d1),l.at(i,d0),l.at(i-1,d0)].map(p=>[p[0],y,p[1]]);if(!up)q.reverse();face(g,m,q,q.map(p=>[p[0],p[2]]));}};
  const bar=(g,m,l,y0,y1,d0,d1,under=true)=>{skin(g,m,l,y0,y1,d1);ledge(g,m,l,y1,d0,d1);if(under)ledge(g,m,l,y0,d0,d1,false);};
  const inset=(pts,d)=>{const l=dress(pts);return pts.map((p,i)=>[p[0]-l.M[i][0]*d,p[1]-l.M[i][1]*d,...(p[2]!==undefined?[p[2]]:[])]);};
  // a plain straight wall, left to right as seen from outside
  function wall(p,q){const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[-u[1],u[0]],at=(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d];
    return {L,u,n,at,turn:Math.atan2(n[0],n[1]),
      pane(g,m,a,b,y0,y1,d=0,uv){if(b>a&&y1>y0)face(g,m,[at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d)],uv);},
      side(g,m,t,y0,y1,d0,d1,right){const q=[at(t,y0,d0),at(t,y0,d1),at(t,y1,d1),at(t,y1,d0)];face(g,m,right?q.reverse():q);},
      lid(g,m,a,b,y,d0,d1,up=true){const q=[at(a,y,d1),at(b,y,d1),at(b,y,d0),at(a,y,d0)];face(g,m,up?q:q.reverse());},
      bar(g,m,a,b,y0,y1,d0,d1,ends=true,lids=true){this.pane(g,m,a,b,y0,y1,d1);if(ends){this.side(g,m,a,y0,y1,d0,d1);this.side(g,m,b,y0,y1,d0,d1,true);}if(lids){this.lid(g,m,a,b,y1,d0,d1);this.lid(g,m,a,b,y0,d0,d1,false);}}};}

  // ---- materials: colours read off the photographs named in the note
  const clad=window.HK_PROPS.cladding({hk,across:90,roofs:30,seed:"k11"}),HARBOUR={across:900,roofs:12},STREET={across:75,roofs:26};
  const rooms=far?null:window.HK_PROPS.rooms({hk,seed:"k11"});
  const pane=(color,sky,up,town,mirror,o={},kind,how={})=>clad.glass(kind&&rooms?(m=>(near.behind(rooms,m,kind,how),m))(std(color,.1,.1)):std(color,.1,.1),{sky,up,town,mirror,pane:[1.5,3.2],at:[0,0],joint:55,line:"#1a1c1e",tilt:.35,bow:.25,uv:true,...o});
  const metal=(color,sky,town,more={})=>clad.metal(std(color,.5,.25),{sky,town,matte:.6,vary:.05,panel:[1.8,4],joint:8,line:"#17181a",uv:true,...more});
  const stone=(color,more={})=>clad.tile(std(color,.82),{color,grout:"#9a9085",size:[1650,800],joint:far?0:9,bond:0,vary:.045,gloss:.04,relief:far?0:.4,uv:true,...more});
  // leaves in grey: what grows where comes from the walls themselves
  const leafy=hk.canvas(far?256:512,far?256:512,(c,w)=>{const r=hk.rng(63);c.fillStyle="#3c3c36";c.fillRect(0,0,w,w);for(let i=0;i<1500;i++){const x=r()*w,y=r()*w,l=84+i/1500*160*(.6+r()*.5),s=w*(.009+r()*.016),a=r()*6.3;c.fillStyle=`rgb(${l|0},${l*1.02|0},${l*.9|0})`;for(const p of [0,x<w*.03?w:-w])for(const q of [0,y<w*.03?w:-w]){c.beginPath();c.ellipse(x+p,y+q,s,s*.5,a,0,6.3);c.fill();}}});
  leafy.colorSpace=T.SRGBColorSpace;leafy.wrapS=leafy.wrapT=T.RepeatWrapping;leafy.anisotropy=8;leafy.repeat.set(1/2.6,1/2.6);
  const lawn=hk.canvas(256,256,(c,w)=>{const r=hk.rng(8);c.fillStyle="#4d6d29";c.fillRect(0,0,w,w);for(let i=0;i<9000;i++){c.fillStyle=["#42601f","#5c7e30","#53752b","#6b8038"][i&3];c.globalAlpha=.5;c.fillRect(r()*w,r()*w,1.4,2.6);}});lawn.colorSpace=T.SRGBColorSpace;lawn.wrapS=lawn.wrapT=T.RepeatWrapping;lawn.repeat.set(.2,.2);
  const M={},near=far?null:window.K11Near({T,hk,rnd,clad,std,M,mall,face,wall,lane,along,dress,skin,ledge,bar,pane});
  // on the map: the screen of a gate, a row of glass tubes with pale pleats behind them and a dark foot
  const picture=(w,h,f)=>{const t=hk.canvas(w,h,f);t.colorSpace=T.SRGBColorSpace;return t;};
  const weave=near?.weave??picture(64,256,(c,w,h)=>{c.fillStyle="#3b3632";c.fillRect(0,0,w,h);c.fillStyle="#191615";for(let y=0;y<h;y+=8)for(let x=(y&8)/2;x<w;x+=8)c.fillRect(x+1,y+1,3+y/64,3+y/64);c.fillStyle="#57504a";for(let i=1;i<6;i++)c.fillRect(0,i*h/6,w,3);});
  const tube=near?.tube??picture(64,256,(c,w,h)=>{const l=c.createLinearGradient(0,0,0,h);for(const [t,q] of [[0,"#6f8080"],[.3,"#b9cacb"],[.71,"#c6d3d2"],[.73,"#22282b"],[1,"#5c534b"]])l.addColorStop(t,q);c.fillStyle=l;c.fillRect(0,0,w,h);c.fillStyle="rgba(44,58,58,.62)";for(const x of [0,20,40,60])c.fillRect(x,0,4,h*.72);c.fillStyle="#b7b6b1";c.fillRect(0,0,w,5);c.fillRect(0,0,3,h);});
  // four pictures of our own for the places where advertisements change
  const art=hk.canvas(512,512,(c,w)=>{const r=hk.rng(5),S=256,Q=[["#cfd8cf","#3f6f63","#8fb3a4"],["#e6e0d2","#b0503a","#d9a441"],["#43407c","#8d8bd0","#e2b84f"],["#2b2f36","#5d7f8c","#c9b48c"]];Q.forEach((q,i)=>{const X=i%2*S,Y=(i>>1)*S;c.save();c.beginPath();c.rect(X,Y,S,S);c.clip();c.fillStyle=q[0];c.fillRect(X,Y,S,S);for(let n=0;n<26;n++){c.fillStyle=q[1+(n&1)];c.globalAlpha=.35+r()*.5;c.beginPath();const x=X+r()*S,y=Y+r()*S,k=12+r()*46;if(i%2)c.arc(x,y,k*.6,0,6.3);else c.ellipse(x,y,k,k*.35,r()*3,0,6.3);c.fill();}c.restore();});});art.colorSpace=T.SRGBColorSpace;
  Object.assign(M,{
    stone:stone("#cfc3b3",{size:[1650,533],vary:.075}),pier:stone("#c9bdad",{size:[2000,620],vary:.07}),dim:stone("#8f857a",{size:[2000,620]}),
    fins:clad.metal(std("#75675a",.55,.3),{sky:"#a48f7a",town:"#75665a",matte:.6,vary:.05,panel:[1.65,9],joint:0,line:"#17181a",uv:true,ribs:{pitch:120,width:62,depth:50,run:"across",behind:.42}}),
    bronze:metal("#a2968a","#b7a998","#83766a"),dark:metal("#2b2a2b","#46474a","#1c1c1e"),soffit:metal("#7d756c","#a59c90","#6a625a",{panel:[1.5,3]}),
    glass:pane("#1c2125","#8799a8","#566878","#2d3236",.42,STREET,"glass"),
    dusk:pane("#1a1e21","#687a84","#465760","#23272a",.36,{},"dusk"),
    show:far?std("#a79d8d",.6,0,{emissive:"#ffdcae",emissiveIntensity:.12}):clad.glass(std("#c2cccc",.1,.1,{transparent:true,opacity:.16,depthWrite:false}),{sky:"#c9d6da",up:"#7d8d92",town:"#5d686b",mirror:.3,pane:[2.4,4.6],at:[0,0],joint:12,line:"#2c2d2e",tilt:.15,bow:.05,uv:true}),
    suite:pane("#171b1f","#5e6d7c","#3a4550","#20262b",.16,{pane:[1.2,3.1],joint:80,line:"#2b2d2f"},"suite"),north:pane("#1f2730","#8fa3b5","#4a5967","#12161a",.24,{pane:[1.2,3.5],joint:170,line:"#14171a"},"suite"),
    sign:pane("#20302e","#6c8680","#48605b","#1f2b29",.34,{pane:[1.45,4.4],joint:30,line:"#101b19"}),signPale:pane("#7f9594","#c3d0cf","#94a9aa","#66797a",.36,{pane:[1.7,4.2],joint:30}),
    rail:clad.glass(std("#a9bcbd",.1,.1,{transparent:true,opacity:.34,depthWrite:false}),{sky:"#dbe5e6",up:"#aebfc3",town:"#8e9c9d",mirror:.4,pane:[1.6,2],at:[0,0],joint:12,line:"#5b6668",tilt:.2,bow:.05,uv:true}),
    slab:metal("#6f675f","#857c73","#524c46",{panel:[3.3,2]}),under:std("#968a7e",.85,0,{emissive:"#968a7e",emissiveIntensity:.18}),white:std("#ddd5c7",.85),
    green:std("#93a45c",1,0,{map:leafy}),leaf:std("#ffffff",1,0,{map:leafy,vertexColors:true}),deck:clad.tile(std("#9b9184",.95),{color:"#9b9184",grout:"#716a61",size:[1200,600],joint:far?0:8,bond:.5,vary:.05,gloss:.02,uv:true}),wood:std("#6f5a48",.9),turf:std("#ffffff",1,0,{map:lawn}),sedum:std("#b9c178",1,0,{map:leafy}),mech:std("#3d3f41",.9),pool:std("#2fb2b8",.25),
    foldLit:std("#d2c8ba",.45,.25,{emissive:"#d9cdb9",emissiveIntensity:far?.12:.24}),foldDim:std("#77716a",.4,.4,{emissive:"#8d867c",emissiveIntensity:.2}),fold:clad.metal(std("#8b8680",.3,.5,{emissive:"#b1aaa0",emissiveIntensity:.27}),{sky:"#dedcd7",town:"#7b756d",matte:.3,vary:.1,panel:[3,3],joint:0,line:"#17181a"}),timber:clad.metal(std("#8c7a69",.6,.15,{emissive:"#8c7a69",emissiveIntensity:.12}),{sky:"#ab9a84",town:"#77685a",matte:.7,vary:.2,panel:[.17,2.3],joint:7,line:"#2a221c",uv:true}),slot:metal("#1a1b1d","#2f3134","#111214"),deep:pane("#15191d","#56626e","#3a4550","#1d2125",.32,{pane:[1.1,4]},"deep"),
    goldGlass:pane("#a59b86","#d6d0c2","#b1a897","#83796a",.22,{pane:[1.95,2.2],joint:60,line:"#6b5d45"}),
    black:clad.metal(std("#1f1f21",.3,.3),{sky:"#4b4f54",town:"#19191b",matte:.35,vary:.03,panel:[1.6,3.4],joint:8,line:"#0b0b0c",uv:true}),gold:metal("#9a8a6c","#bfae8f","#6f6047",{panel:[2.2,4.6],joint:30,line:"#4b3f2c"}),gucci:pane("#4a7a69","#9dbdb0","#6a9484","#3c5f52",.32,{pane:[2.05,2.75],joint:0,tilt:.3,bow:.1}),
    marble:std(far?"#e4e2dd":"#ffffff",.35,0,{map:near?.marble??null,emissive:"#ffffff",emissiveMap:near?.marble??null,emissiveIntensity:.14}),jade:std("#3d5a4d",.45,.3),
    lattice:std("#ffffff",.6,.3,{map:weave,emissive:"#ffd9a8",emissiveMap:weave,emissiveIntensity:.05}),redwood:std("#4c2d23",.5,.1),lit:std("#efe9dc",.6,0,{emissive:"#fff0d8",emissiveIntensity:.18}),stud:std("#8a6f50",.45,.45,{emissive:"#fff1d6",emissiveIntensity:.03}),ads:std("#ffffff",.5,0,{map:art,emissive:"#ffffff",emissiveMap:art,emissiveIntensity:.12}),
    pave:clad.tile(std("#93806e",.95),{color:"#93806e",grout:"#5e5246",size:[1200,220],joint:far?0:7,bond:.5,vary:.12,gloss:.03,uv:true}),lawnEdge:std("#d3cbbf",.85),
    tube:std("#ffffff",.16,.12,{map:tube,transparent:!far,emissive:"#fff3dc",emissiveMap:tube,emissiveIntensity:.05}),steel:std("#c3c7c3",.42,.18)
  });
  near?.late();
  M.drive=stone("#d3c8b6",{size:[2000,620]});M.drive.emissive.set("#cfc2ae");M.drive.emissiveIntensity=.12;
  const HEDGES=[],BUNCH=[];  // hanging planters; single bushes
  const hedge=(l,y,d=-.35,drop=.95,a=.4,b=l.len-.4)=>{HEDGES.push({l,y,d,drop,a,b});if(b-a>l.len*.8){ledge(mall,M.green,l,y+.12,d-.9,d+.2);}};

  // ---- walls of stone bands with a strip of bronze fins between every two
  // top down: `n` stones of height st, fins of height bz, starting from y0; first: begin with fins
  function bands(pts,y0,n,{st=1.6,bz=.6,first=false,r=2.4,cap=true,back=1.2,foot=true}={}){
    const l=Array.isArray(pts)?lane(pts,r):pts;let y=y0;
    const fin=()=>{skin(mall,M.fins,l,y,y+bz,-.14);ledge(mall,M.stone,l,y,-.14,0);ledge(mall,M.stone,l,y+bz,-.14,0,false);y+=bz;};
    if(foot&&!first)ledge(mall,M.soffit,l,y,-back-1.6,0,false);
    for(let i=0;i<n;i++){if(i||first)fin();skin(mall,M.stone,l,y,y+st);y+=st;}
    if(cap){ledge(mall,M.stone,l,y,-back,0);skin(mall,M.stone,dress([...l.p].reverse()),y-1,y,back);}
    l.top=y;return l;
  }
  // a wall of upright half-round glass tubes, 0.95 m each (20 of them over 19 m, 09-2022)
  const FLUTES=[],flute=(pts,y0,y1,{r=4}={})=>{if(near){FLUTES.push(near.flute(pts,y0,y1,{r}));return;}const l=lane(pts,r,false,8),n=Math.round(l.len/.95),u=l.len/n;
    for(let i=0;i<n;i++){const P=[0,1,2,3].map(j=>{const [x,z,a,b]=along(l,Math.min(l.len,(i+[.04,.3,.7,.96][j])*u)),o=j%3?.36:0;return [x+a*o,z+b*o];});for(let j=0;j<3;j++){const [e,f]=[P[j],P[j+1]];face(mall,M.tube,[[e[0],y0,e[1]],[f[0],y0,f[1]],[f[0],y1-.3,f[1]],[e[0],y1-.3,e[1]]],[[j/3,0],[(j+1)/3,0],[(j+1)/3,1],[j/3,1]]);}}
    bar(mall,M.bronze,l,y0-.1,y0+.1,-1,.55);bar(mall,M.bronze,l,y1-.32,y1+.2,-1.2,.62);skin(mall,M.dark,l,y0,y1,-.02);};
  // a shop window; close by there is a room behind it (close/k11-boutique.js)
  const SHOPS=[],shop=(w,a,b,y0,y1,d,kind,o={})=>{w.pane(mall,M.show,a,b,y0,y1,d);SHOPS.push({front:[a,b].map(t=>[w.at(t,0,d-.02)[0],w.at(t,0,d-.02)[2]]),y:[y0,y1],kind,...o});};
  // a wall with one opening from the ground up
  const cut=(w,m,H,d,a,b,y)=>{w.pane(mall,m,0,a,0,H,d);w.pane(mall,m,b,w.L,0,H,d);w.pane(mall,m,a,b,y,H,d);w.pane(mall,m,a,b,0,.2,d);};
  const ad=(w,i,a,b,y0,y1,d)=>{const x=i%2/2,y=i>1?0:.5;w.pane(mall,M.ads,a,b,y0,y1,d,[[x,y],[x+.5,y],[x+.5,y+.5],[x,y+.5]]);};
  const window_=(pts,y0,y1,m=M.glass,r=2.4,d=0)=>{const l=Array.isArray(pts)?lane(pts,r):pts;skin(mall,m,l,y0,y1,d);return l;};
  const LIVING=[],living=(pts,y0,y1,r=3,o={})=>{const l=pts.p?pts:lane(pts,r);LIVING.push({l,y0,y1,...o});return l;};

  // ================= the main block: Salisbury Road, west lane, harbour
  // Salisbury Road: four stepped tiers of stone, planters on every step
  const N=[[9.2,-24],[9.2,-29.4],[-3.8,-30],[-6.1,-31.1],[-20.9,-29.2],[-30,-27.9],[-33.6,-28.8],[-55.1,-22.4],[-59.3,-20.7]];
  hedge(bands(N,14.2,3),20.2);
  hedge(bands([[7.6,-24],[7.6,-28.1],...inset(N,1.3).slice(2)],20.2,2,{first:true}),24.6);
  bands([[-4.2,-23],[-4.2,-28.3],...inset(N,2.5).slice(3,7),[-46.5,-22.5],[-47.5,-17]],24.6,3,{first:true});
  const T4=inset(N,3.6);
  {const p=[[-4.6,-22],[-4.6,-27],T4[3],T4[4],T4[5],T4[6],[-45,-21.7,3],[-45.5,-15]],l=bands(p,31.2,3,{first:true});hedge(l,37.8,-.4,.9);
    const w=lane([[-13.6,-26.6],[-20.6,-25.7],[-29.7,-24.4],[-33.4,-25.2],[-37.6,-23.9]],1);skin(mall,M.glass,w,31.5,34.3,.12);bar(mall,M.bronze,w,34.3,34.45,0,.3);hedge(l,31.25,-.1,1,9,34);}
  // over the first tiers: dark glass, then the tall glass tubes of the terrace house, round into the corridor
  const F3=[[8.4,1.5],[13.4,-8.5],[14.8,-20,6],[9.5,-26.2,6],[-4.4,-26.2]];
  window_(inset(F3,.3),24.6,32,M.glass,6);flute(F3,32.2,38.6);
  // K11 in round studs, MUSEA in small ones under it: letters on a path, t0 metres from its left end
  const DOTS=[...[0,1,2,3,4,5,6,7].map(y=>[0,y]),[1.05,3.9],[1.75,4.85],[2.4,5.8],[3,6.7],[1.1,2.95],[1.75,2.1],[2.35,1.25],[2.95,.35]];for(const x of [4.6,8.1]){for(let y=0;y<8;y++)DOTS.push([x+1.2,y]);DOTS.push([x+.6,6.2],[x,5.4],[x+.35,0],[x+2.05,0]);}
  const STUDS=[];
  function k11(l,t0,y,H,d=.12,small=true,m=M.stud){const u=H/7,put=(t,h,r)=>{const [x,z,a,b]=along(l,t);STUDS.push({x:x+a*d,y:h,z:z+b*d,a:Math.atan2(a,b),r,m});};
    for(const [x,h] of DOTS)put(t0+x*u,y+h*u,u*.42);
    if(small)near?.small(put,t0,y,u);}
  // a sign box: a bronze sill and head, dark green glass between them
  function signBox(pts,y0,y1,m,{sill=1.2,head=1,rail=true,low}={}){const l=lane(pts,1.5),h=low?y0+sill+(y1-head-y0-sill)*.36:y0+sill;skin(mall,m,l,h,y1-head);if(low)skin(mall,low,l,y0+sill,h);bar(mall,M.bronze,l,y0,y0+sill,-2,.15,false);bar(mall,M.bronze,l,y1-head,y1,-2,.15);
    if(rail)skin(mall,M.rail,l,y1,y1+1.1,-.1);flat(mall,M.soffit,l.p,y0,false);flat(mall,M.deck,l.p,y1-.05);return l;}
  const S1=signBox([[24.9,-21],[24.6,-23.8],[23.4,-25.2],[9.6,-29.9],[8.4,-24]],14.2,26.4,M.sign,{head:1.4});k11(S1,S1.len-20.2,18.2,5.2);
  const S2=signBox([[-60,-15],[-61.1,-19.7],[-75.6,-10.4],[-73.6,-6.5]],13.8,22.8,M.sign,{head:.6,rail:false});k11(S2,9.4,17.2,4.4);

  // walls behind the corners, so that no daylight shows through the building
  for(const [p,q] of [[[38.6,-37],[37.2,-31.6]],[[37.8,-26.2],[24,-22]]]){const w=wall(p,q),v=wall(q,p);w.pane(mall,M.dim,0,w.L,0,14.3);v.pane(mall,M.dim,0,v.L,0,14.3);}
  // north-west corner (aerial photograph, 03-2023, 09-2024): a box over the corner, two swelling bands, five more set back on them
  hedge(bands([[-75,-6],[-75.6,-10.5,.6],[-83.4,-5.2],[-84.9,-3.4],[-84.9,1.2],[-82.4,1.6]],14,3,{st:1.7}),20.3);
  bands([[-61.4,-13],[-62,-16.8],[-82.4,-4.2],[-84.2,-2],[-84.4,1.4]],19.5,1,{cap:false,foot:false});
  hedge(bands([[-61.4,-13],[-62,-16.6],[-82.6,-4.4],[-84.6,-1.6],[-85.2,3.6],[-86.6,8],[-89.2,13.2,3],[-89,19,3],[-86.4,22.8,2],[-85.75,23.8],[-85.7,35.3]],21.7,2,{back:2}),25.5,-.4,.8,4,46);
  bands([[-84,22.6],[-86,23.9,1],[-85.75,27],[-85.7,35.4,.4],[-82,35.6]],12.9,6,{cap:false});
  {const l=bands([[-61.9,-12.4],[-62.4,-15.9],[-81.6,-3.9],[-83.5,-1.8],[-84.2,3.6],[-85.4,7.6],[-88.4,12.4,3],[-87.8,16.5,3],[-86,20.6,2],[-85.65,24],[-85.65,35.3,.4],[-81,35.6]],25.5,5,{first:true});hedge(l,36.5,-.5,1.1,3,53);hedge(l,29.9,.1,.7,3,24);
    // the dark corner window under the parapet, the ribbon in the swelling, the glass box above the sign
    const b=window_([[-66.8,-11],[-67.4,-13.2,.8],[-81.6,-4.2],[-83.6,-1.9],[-83.8,-.6]],30,35.4,M.glass);bar(mall,M.bronze,b,35.4,36.5,-1,.35);const w=lane([[-88.1,14.2],[-87.8,16.5,3],[-86,20.6,2],[-85.65,24],[-85.65,31]],2);skin(mall,M.glass,w,30,33.2,.14);bar(mall,M.stone,w,33.2,33.9,0,.5);
    const g=window_([[-57,-14],[-58.2,-17.9],[-68.4,-11.6],[-68,-8]],22.8,28.6,M.glass);bar(mall,M.bronze,g,28.6,29.6,-3,.3);}
  // two living walls: round the swelling, its foot on a thin canopy, and round the south-west corner
  {const l=living([[-83.4,.9],[-84.7,2.2],[-85.4,4.4],[-86.7,8.6],[-89,13.6,3],[-88.7,19,3],[-86.5,22.4,2],[-84,23]],8.1,21.9,3,{mix:[.48,.26,.03,.18,.05],lean:.8,thin:1.8});bar(mall,M.white,l,7.75,8,-6,.3);ledge(mall,M.soffit,l,7.75,-6,.3,false);
    living([[-85.2,35.5],[-85.9,36.4,.8],[-86,47,1],[-84.6,49.8,2],[-78.5,49.6]],18.8,35.6,2,{mix:[.42,.26,.02,.22,.08],round:1.6,lean:.6,thin:1.6});}
  // stone goes on under it and steps up round the south corner
  const SW=[[-64,49.9],[-62.2,48.4],[-52.8,57.2]];bands([[-85.7,34],[-85.6,50.6,1.2],...SW],12.9,3);hedge(bands([[-83.6,48],[-83.6,50.4,1],...SW],18.9,3,{first:true}),25.5,-.4,.8,4,22);
  hedge(bands([[-79.4,46],[-79.4,49.2,1],...inset(SW,.9)],25.5,2,{first:true}),29.9,-.4,.8,4,20);bands([[-78.4,45],[-78.4,48.4,1],...inset(SW,1.8)],29.9,3,{first:true});
  {const l=lane([[-85.4,23.6],[-85.3,50.3,1.2],[-79,50.2,.05],[-79,48.8]]);skin(mall,M.dusk,l,8.4,12.9,-.6);skin(mall,M.pier,l,0,8.4,-.3);bar(mall,M.white,l,8.2,8.5,-1,.1);}
  for(const [p,q] of [[[-79.5,-6],[-79.5,49]],[[-79.5,49],[-63,48.5]],[[-63,48.5],[-53,55.6]],[[-53,55.6],[-26,55.6]]]){const w=wall(p,q);w.pane(mall,p[1]<0?M.dim:M.pier,0,w.L,0,13.7);}
  {const w=wall([-26,55.6],[-16,55.6]);w.pane(mall,M.slot,0,w.L,0,13.7);for(let t=.1;t<w.L;t+=far?.6:.3)w.bar(mall,M.bronze,t,t+.1,0,13.7,0,.22,!far,false);}

  // harbour side, west stack: nine bands, then a second stack set back, dark loggias in it
  hedge(bands([[-52.8,57.2],[-52.4,57.5],[-1.6,56.7,1],[-1.6,52]],13.7,5,{st:1.5,bz:.55}),23.4,-.35,.7,41,50);
  hedge(bands([[-52.8,57.2],[-52.4,57.4],[-12.4,56.8],[-12.2,51]],23.4,4,{st:1.5,bz:.55,first:true}),31.6,-.35,.7,5,37);
  {const l=bands([[-51,40],[-51,55.3],[-19.5,54.9],[-19.3,46]],31.6,6,{st:1.45,bz:.58,first:true,foot:false}),w=lane([[-47,55.25],[-31.5,55.05]]);for(const [a,b] of [[33,35.2],[37.2,39.7]]){skin(mall,M.dusk,w,a,b,.12);bar(mall,M.bronze,w,b,b+.12,0,.4);hedge(w,a+.1,.25,.3,0,w.len);}}
  const F2=[[-19,54.7],[-1.2,54.9,3.6],[-.4,44],[-.8,31]];flute(F2,32.2,41.9);window_([[-12.2,55],[-.6,55.4,3],[-.6,47]],23.4,31.6,M.glass);bar(mall,M.bronze,lane([[-12.2,55],[-.6,55.4,3],[-.6,47]],3),31.6,32.2,-4,.4);
  const S3=signBox([[-3.3,52],[-3.6,56.4,.8],[7,57.6,1.6],[8.6,54]],14,24.4,M.signPale,{low:M.sign});k11(S3,6.1,18,4.6);
  bands([[-1.6,53],[24,53.4]],24.4,4,{first:true});skin(mall,M.rail,lane([[-1.6,53],[24,53.4]]),33.2,34.3,-.2);

  // harbour side, east of the corridor: one deep band with a planter, a ribbon of shadow, five bands, the glass tubes
  const SE=[[7.9,57.7],[10.1,58.9],[23.3,58.5],[25.8,57.1],[43.2,52],[45.2,50.3],[53.8,46.8]];
  hedge(bands([[7.8,52],...SE,[56.3,46.6,.5],[56.3,42]],13.7,3,{st:1.3,bz:.5,back:3}),18.6);
  window_([[9.6,50],...inset(SE,2.6),[56.4,43]],18.6,23.8,M.dusk);
  hedge(bands([[9.2,51],[9.4,56.4],[23.6,56.4,1]],22.2,2,{first:true,st:1.3,bz:.5}),25.8);window_([[9.6,51],[9.8,55],[23,55]],25.8,28.4,M.dusk);bands([[9.4,51],[9.6,55.4],[23,55.4]],28.3,2,{first:true,st:1.3,bz:.5});
  bands([[21.6,50],[22.2,56],[25.4,55.4],[42.8,50.4],[44.9,48.7],[53.4,45.2],[74.2,36],[76.2,34],[83.6,31,5],[84.3,24]],23.8,5,{st:1.32,bz:.5,back:2});
  {const w=lane([[54.5,44.8],[74,36.1]]);skin(mall,M.dusk,w,24.6,27.9,.12);bar(mall,M.bronze,w,27.9,28.05,0,.35);}
  const F1=[[19.9,25],[19.6,46],[21.4,56.2,8],[25.6,54.4],[42.4,49.6],[53,44.4],[73.6,35],[83.6,30.2,7],[83.8,17.6]];
  flute([[38,-21.5],[36.4,-23.2,2],[28.2,-25,6],[26.8,-14],[19.9,25]],32.4,43.7);flute(F1,32.4,42.1,{r:5});{const l=lane([[42.4,49.6],[52,44.9]]);skin(mall,M.dusk,l,33,36.8,.62);bar(mall,M.bronze,l,36.8,37.1,0,.8);bar(mall,M.bronze,l,32.7,33,0,.8);skin(mall,M.rail,l,33,34.1,.78);}
  const S4=signBox([[55.6,42],[56.2,46.8,.8],[74.3,37.2,.8],[74,33]],14.4,24.4,M.signPale,{rail:false,head:.6});k11(S4,9.6,18.6,4.4);
  {// under it a terrace with a window, hung with green on three sides; below that the way through the building
    const l=lane([[57,44.6],[73.6,35.8]]);skin(mall,M.deep,l,10.4,14.4,-1.8);const g=lane([[53.4,42],[54.6,47.5,1.8],[74.6,37.4,1.8],[74.6,34]]);living(g,7.4,10.4,3,{mix:[.16,.2,.22,.1,.16,.1,.06]});bar(mall,M.white,g,7,7.4,-2,.5);bar(mall,M.white,g,6.75,6.9,-2,.35);{const s=lane([along(g,4.6),along(g,g.len-4)].map(p=>[p[0],p[1]]));bar(mall,M.white,s,10.3,10.55,-1,.75);skin(mall,M.signPale,s,10.55,11.7,.6);}ledge(mall,M.deck,g,10.4,-3,.1);ledge(mall,M.soffit,g,7.4,-2,.1,false);
    for(const [a,b] of [[0,9],[g.len-6.6,g.len]]){const q=lane([along(g,a+.1),along(g,b-.1)].map(p=>[p[0],p[1]]));living(q,10.3,14.3,3,{mix:[.2,.2,.26,.14,.06,.12,.02]});}}
  hedge(bands([[74.8,32],[75.2,35.2,1],[77.7,35.4],[84.6,32.4,3],[85.1,27],[84.8,24]],13.7,3,{st:1.3,bz:.5,back:3}),18.6);window_([[75.4,31],[75.8,34],[82.6,31,3],[83.3,24]],18.6,23.8,M.dusk);

  // ================= the east wing over the drive
  const E=[[77.2,-27],[76.7,-53.4,1.5],[74.3,-54.5],[59.3,-57],[55.1,-57.4],[38.9,-52.8,3.4],[36.8,-50.6,3.4],[37.4,-34.5]];
  bands([...E,[37.7,-27]],28.5,4,{st:1.72,bz:.62,back:.5});                
  hedge(bands([...E,[33.4,-30.4],[24.9,-23.6]],22.8,2,{st:1.12,bz:.46,back:3.6}),25.5,-.5,1.5,42,64);
  for(const p of [[[77.2,-27],[76.7,-53.4,1.5],[74.3,-54.5],[66.4,-55.8],[63,-53,2]],[[43,-49.8],[41,-53.4,2],[38.9,-52.8,3.4],[36.8,-50.6,3.4],[37.4,-34.5],[33.6,-30.2]]])bands(p,25.5,2,{first:true,st:.92,bz:.58,cap:false});
  window_([[66,-52.5],[59,-53.4],[54.8,-53.6],[41.5,-49.4]],25.4,28.5,M.slot);
  {const l=lane([[66,-55.6],[59.3,-56.8],[55.1,-57.2],[43,-53.7]]);skin(mall,M.rail,l,25.5,26.6,-.3);}
  // the living wall, cut open on Salisbury Road by a glazed terrace, coming down lower at both ends
  const G1=living([[77,-44],[76.6,-53.3,1.4],[74.2,-54.4],[59.3,-56.9],[55.1,-57.3],[39,-52.7,3.4],[36.9,-50.6,3.4],[37.3,-36.6,4],[30.9,-29.2]],13.5,22.8);
  living([[77,-44],[76.6,-53.3,1.4],[72,-55,1],[71.4,-51.5]],7.9,13.5,1);living([[43.6,-50.4],[43.4,-54,1],[39,-52.7,3.4],[36.9,-50.6,3.4],[37.3,-36.6,4],[30.9,-29.2]],7.9,13.5,1);
  const strip=[[72,-55],[59.3,-57],[55.1,-57.4],[43.4,-54]];living(strip,7.9,9.2);{const l=lane(strip);skin(mall,M.rail,l,9.2,10.3,-.15);ledge(mall,M.deck,l,9.2,-6,.1);ledge(mall,M.soffit,l,13.5,-6,.1,false);window_(inset(strip,4.8),9.2,13.5,M.dusk);
    for(const y of [7.62,13.38]){const r=y>9?l:lane([[76.8,-44],[76.6,-53.3,1.4],[72,-55],...strip.slice(1,3),[39,-52.7,3.4],[36.9,-50.6,3.4],[37.3,-36.6,4],[30.9,-29.2]]);bar(mall,M.bronze,r,y,y+.3,-.8,.32);}}
  k11(G1,G1.len-39.4,16.4,4.4,.45,true);
  // the big screen on its west face (pictures of our own)
  for(const [p,q] of [[[38.4,-47],[38.4,-36]],[[38.4,-36],[31,-27.4]]]){const w=wall(p,q);w.pane(mall,M.dim,0,w.L,8.2,23.5);}
  G1.gap=[G1.len-23.4,G1.len-4.4,15.1,22.1];{const l=lane([[36.9,-49],[37.3,-36.6,5],[33.2,-31.9]],3,false,9),d=.75;bar(mall,M.dark,l,14.9,22.3,.3,d-.1);l.p.slice(1).forEach((_,i)=>{const a=l.at(i,d),b=l.at(i+1,d),u=l.s[i]/l.len/2,v=l.s[i+1]/l.len/2;face(mall,M.ads,[[a[0],15,a[1]],[b[0],15,b[1]],[b[0],22.2,b[1]],[a[0],22.2,a[1]]],[[u,.0],[v,.0],[v,.5],[u,.5]]);});}
  // south of it the stone comes down to the portal, two planted steps on top
  bands([[32.2,-27.8],[30.9,-29],[24.9,-23.6],[24,-18]],14.2,4,{cap:false,r:.8});
  hedge(bands([[37.6,-31],[33,-28.4],[27,-23.8]],25.4,2,{first:true}),29.8,-.5,.6);hedge(bands([[37.6,-29.4],[33.6,-26.8],[28.6,-24.2]],29.8,1,{first:true}),32,-.4,.4);
  {const w=wall([77.3,-26.4],[76.8,-52]);w.pane(mall,M.stone,0,w.L,8,28.5);}

  // ---- the drive: folded metal ceiling, stone piers at the street, timber-clad piers hung with plants inside
  const DRIVE=[[38,-50],[42.5,-53.4],[55.1,-56.9],[59.3,-56.5],[74,-53.9],[76.4,-52],[77.4,-26],[83,-17],[84.6,28],[76.4,34],[57.4,44.2],[52.5,30],[42,2],[37.6,-27]];
  {const inside=(x,z)=>{let k=false;DRIVE.forEach((a,i)=>{const b=DRIVE.at(i-1);if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])k=!k;});return k;},s=far?2.6:1.3,h=s*.866,n=2.6/s,down=(m,t)=>face(mall,m,(t[1][0]-t[0][0])*(t[2][2]-t[0][2])-(t[1][2]-t[0][2])*(t[2][0]-t[0][0])>0?t:[t[1],t[0],t[2]]);
    // regular triangles, every third drawn down to a point
    flat(mall,M.soffit,DRIVE,8.12,false);
    for(let j=-33*n;j<27*n;j++)for(let i=-2*n;i<22*n;i++)for(const up of [0,1]){const x=36+i*s+(j&1)*s/2,z=j*h+8,o=up?[[x,z],[x+s,z],[x+s/2,z+h]]:[[x,z],[x+s/2,z+h],[x-s/2,z+h]];if(!o.every(p=>inside(...p)))continue;
      const c=[0,1].map(e=>(o[0][e]+o[1][e]+o[2][e])/3),q=o.map(p=>[c[0]+(p[0]-c[0])*.97,8.05,c[1]+(p[1]-c[1])*.97]),deep=up&&(((i-(j>>1)+j*2)%3)+3)%3===0;
      if(!deep){if(!far)down(M.fold,q);continue;}const turn=rnd()<.45?0:rnd()<.5?1:3;for(let e=0;e<3;e++)down([M.foldLit,M.fold,M.foldDim][turn>2?(e?2:1):(e+turn)%3],[q[e],q[(e+1)%3],[c[0],8.05-s*.4,c[1]]]);}}
  flat(mall,M.pave,DRIVE,.06);flat(mall,M.pave,[[37.6,-34],[30,-37],[20.6,-34],[12,-31.5],[6,-29.4],[-6,-28],[-33.5,-26],[-56,-20.5],[-60.5,-25],[-71,-25],[-81,-8],[-85,10],[-85,25],[-82,49],[-63,48],[-52,56.6],[-13,56.4],[-2.8,56],[-1.2,51.8],[7,51.8],[9,55.6],[31,53],[52,45],[57.4,44.2],[52.5,30],[42,2],[37.8,-26]],.03);
  for(const [p,q] of [[[57.4,44.2],[52.5,30]],[[52.5,30],[42,2]],[[42,2],[37.8,-26]],[[37.8,-26],[37.8,-33]]]){const w=wall(p,q);if(!near||p[1]!==30)w.pane(mall,M.drive,0,w.L,0,8.3);}
  {const w=wall([83,-17],[84.5,28]);w.pane(mall,M.pier,0,w.L,0,8.3);const v=wall([42,2],[37.8,-26]),g=wall([52.5,30],[42,2]);near?.quay(g,living,k11,SHOPS,BUNCH);v.bar(mall,M.dark,1.5,12.1,1.4,8,0,.12);k11(lane([v.at(0,0).filter((_,i)=>i!==1),v.at(v.L,0).filter((_,i)=>i!==1)]),4.6,4.3,2.4,.8,true,M.lit);living([v.at(1.6,0),v.at(12,0)].map(p=>[p[0],p[2]]),1.5,7.9,1,{d:.05,mix:[.1,.2,.3,.24,0,.16,0],lean:.7,round:.2});
    v.pane(mall,M.dusk,13.2,24,0,5.6,.06);v.bar(mall,M.bronze,12.7,24.3,5.6,6,0,.5);{for(let t=13;t<25;t+=11/6)v.bar(mall,M.bronze,t-.06,t+.06,0,5.6,0,.2,!far,false);}}
  const post=(x,z,a,b,m,y1=8,turn=0,round=.7)=>{const l=lane([[-a,b],[a,b],[a,-b],[-a,-b]].map(([u,v])=>[x+u*Math.cos(turn)+v*Math.sin(turn),z-u*Math.sin(turn)+v*Math.cos(turn)]),round,true,far?2:5);skin(mall,m,l,0,y1);return l;};
  const PIERS=[[38.9,-50.3],[39.2,-41.8],[39.6,-33.4]],WOOD=[[57.5,-33],[60,-19],[62.6,-5],[65.4,9],[68.4,23]];
  for(const [x,z] of PIERS)post(x,z,1.55,1.75,M.pier);for(const [x,z] of WOOD){const l=post(x,z,1.5,1.1,M.timber,8,.2,0);const at=(u,v)=>[x+u*Math.cos(.2)+v*Math.sin(.2),z-u*Math.sin(.2)+v*Math.cos(.2)];bar(mall,M.lit,lane([[-1.62,1.22],[1.62,1.22],[1.62,-1.22],[-1.62,-1.22]].map(p=>at(...p)),0,true),7.86,8,-.3,0);BUNCH.push(lane([at(1.5,.2),at(1.5,-1.1),at(.2,-1.1)],.2,false,3));if(near)k11(lane([at(1.2,-1.1),at(-1.2,-1.1)]),.78,4,.72,.05,true,near.pearl);}
  {const w=wall([40.4,-52.08],[37.4,-52.08]);k11(lane([[40.2,-52.1],[37.6,-52.1]]),.55,2.2,1.05,.05,false,M.dark);}

  // ================= the street and harbour fronts under the bands
  // Salisbury Road: pairs of stone piers, between them living walls over dark shop windows
  {const l=lane(inset(N,.7).slice(1)),g=lane(inset(N,2.1).slice(1)),X=[5.2,18.6,32.2,45.6];
    living(g,3.9,12.9,3,{mix:[.7,.26,.02,0,.02],d:0,round:.2});{const [x,z]=along(g,.3),w=wall([9.4,-25.5],[x,z]);w.pane(mall,M.dim,0,w.L,0,14.2);living([[9.4,-25.6],[x,z-.05]],3.9,12.9,1,{mix:[.7,.26,.02,0,.02],d:0,round:.2});}skin(mall,M.fins,g,12.7,13.7,.1);bar(mall,M.bronze,g,3.6,4.1,-.2,.4);skin(mall,M.fins,l,13.2,14.2,-.3);ledge(mall,M.soffit,l,13.2,-1.6,-.3,false);
    const tile=(a,b,y0,y1,m,d=0)=>{const [x,z]=along(l,a),[u,v]=along(l,b),w=wall([x,z],[u,v]);w.bar(mall,m,0,w.L,y0,y1,-1.6,d);return w;};
    for(const t of X){tile(t-2.1,t-.15,0,14.2,M.pier);tile(t+.15,t+2.1,0,14.2,M.pier);}
    // shops: one shows its clothes (05-2022), voile in the others
    for(const [a,b,kind,tone] of [[.4,3.1,"veil","#e9e2d6"],[7.3,16.5,"veil","#efe9de"],[20.7,30.1,"veil","#e2ddd6"],[34.3,43.5,"clothes","#efece6"],[47.7,61.9,"veil","#ece4d4"]]){const [x,z]=along(g,Math.max(.1,a-2)),[u,v]=along(g,b+1.2),w=wall([x,z],[u,v]);shop(w,0,w.L,.1,3.8,.05,kind,{tone});for(let t=0;t<=w.L;t+=w.L/Math.max(1,Math.round(w.L/3)))w.bar(mall,M.bronze,t-.04,t+.04,.1,3.6,0,.12,!far,false);}
    const bd=tile(48.6,60.6,.6,12.4,M.white,.1);ad(bd,1,.4,bd.L-.4,1.2,12,.14);
    const lo=tile(62,68.4,0,13.4,M.white,-.2);for(let t=.3;t<lo.L;t+=.42)lo.bar(mall,M.bronze,t,t+.12,5.2,13,-.2,.02,false,false);lo.pane(mall,M.dusk,.3,lo.L-.3,.2,3.6,.02);lo.bar(mall,M.white,-.1,lo.L+.1,3.7,5.1,0,.3);}
  // the portals: arched stone heads over a dark metal lattice and tall doors. p,q its ends; n arches
  const PORTALS=[];
  const portal=(p,q,n,top)=>{if(near)return near.portal(p,q,n,top,PORTALS,SHOPS);const w=wall(p,q),s=w.L/n,h=top-1.7;for(const [a,b,y,Y] of [[-1.7,0,0,top+.5],[w.L,w.L+4.6,0,top+.5],[-1.7,w.L+4.6,top,top+3]])w.pane(mall,M.pier,a,b,y,Y,-.72);w.pane(mall,M.show,0,w.L,.1,3.4,-.7);
    for(let i=0;i<n;i++){const a=i*s,r=s/2;w.pane(mall,M.lattice,a,a+s,3.4,top-.7,-.7,[[0,0],[1,0],[1,1],[0,1]]);w.bar(mall,M.dark,a-.1,a+.1,0,h,-.7,-.42,true,false);for(let j=0;j<4;j++){const P=[j,j+1].map(k=>Math.PI*(1-k/4)),f=(t,e)=>w.at(a+r+Math.cos(t)*r,h+e*1.4+Math.sin(t)*r*(e?.7:.95),e?.9:-.68);const [u,v]=P.map(t=>f(t,1));face(mall,M.pier,[f(P[0],0),f(P[1],0),v,u]);face(mall,M.pier,[u,v,[v[0],top+1.4,v[2]],[u[0],top+1.4,u[2]]]);}}
    return w;};
  {const w=wall([36.9,-34.2],[24.7,-23.2]),e=w.L;cut(w,M.pier,14.3,-.5,10.3,e-1.7,3);for(const [a,b] of [[8,10.2],[e-1.6,e]])w.bar(mall,M.pier,a,b,0,14.3,-.5,.15);living([w.at(10.3,0,-.45),w.at(e-1.7,0,-.45)].map(p=>[p[0],p[2]]),3.4,13.1,1,{mix:[.7,.26,.02,0,.02],d:-.05,round:.2});w.pane(mall,M.fins,10.2,e-1.6,13.1,14.2,-.38);shop(w,10.3,e-1.7,.1,3,-.42,"veil",{depth:3});w.bar(mall,M.bronze,10.2,e-1.6,3,3.5,-.5,-.2,false);}
  portal([22.6,-21],[11,-25],5,13.8);for(const [a,b] of [[[24.6,-22.2],[22.6,-21]],[[11,-25],[9.05,-27.95]]]){const w=wall(a,b);w.pane(mall,M.pier,0,w.L,0,14.2);}
  portal([-63.2,-16.8],[-70.7,-11.9],3,13.6);{const w=wall([-71.2,-11.7],[-84,-3.7]),v=wall([-84,-3.7],[-83.9,1.2]);cut(w,M.pier,14.2,0,.7,w.L-1.9,2.6);v.pane(mall,M.pier,0,v.L,0,14.2);w.bar(mall,M.white,.5,w.L-1.7,2.8,12.6,0,.2);ad(w,0,.8,w.L-2,3.1,12.3,.24);shop(w,.7,w.L-1.9,.2,2.6,.02,"veil",{depth:3});}
  // harbour: the watch shop in gold, the portal, a black box with tall white windows, a green glass front under a white fascia
  {const F=(p,q)=>wall(p,q),pier=(x0,x1,z,D=2)=>{const w=F([x0,z],[x1,z]);w.bar(mall,M.pier,0,w.L,0,13.7,-D,0);};
    pier(-16.4,-13.7,56.6);
    portal([-2.6,51.6],[4.4,51.6],3,13.6);{const w=F([51.4,45.6],[54.6,44.3]);w.pane(mall,M.pier,0,w.L,0,13.7);}
    if(near)near.fronts({shop,cut,SHOPS});else{for(const [p,q,n] of [[[-13.7,56.2],[-4,56],5],[[-4,56],[-2.8,51.8],2]]){const w=F(p,q);w.pane(mall,M.gold,0,w.L,0,13.7);w.pane(mall,M.goldGlass,.15,w.L-.15,4.5,12.9,.04);for(let i=0;i<=n;i++){const t=.1+(w.L-.2)*i/n;w.pane(mall,M.gold,t-.07,t+.07,4.5,12.9,.2);}for(const y of [7.3,10.1])w.pane(mall,M.gold,0,w.L,y,y+.14,.18);if(n>2){w.pane(mall,M.slot,.4,5.3,2.1,3.8,.03);w.pane(mall,M.show,5.7,9.4,.2,3.9,.05);}}
      for(const [p,q,n,s,g] of [[[5.6,51.6],[7.4,55.8],2,1.3,.95],[[7.4,55.8],[27.2,53.6],8,2.2,1.5]]){const w=F(p,q);w.pane(mall,M.black,0,w.L,0,13.7);w.pane(mall,M.show,n>2?0:.7,n>2?7.4:w.L,.2,3.7,.03);for(let i=0;i<n;i++)for(const [y,Y] of [[4.4,6.8],[6.95,9.25],[9.4,11.8]])w.pane(mall,M.marble,.7+i*s,.7+i*s+g,y,Y,.04);}
      F([27.4,54.6],[31.2,53.4]).bar(mall,M.pier,0,4,0,13.7,-2,0);const w=F([31.6,52.6],[51.4,45.6]);w.pane(mall,M.gucci,0,w.L,3.2,11.4);w.pane(mall,M.show,0,w.L,0,3.2);w.bar(mall,M.white,0,w.L,11.4,13.6,-.6,.35);for(let i=0;i<=10;i++)w.pane(mall,M.jade,(w.L-.1)*i/10,(w.L-.1)*i/10+.1,0,11.4,.15);}
    {const w=F([76.6,34.2],[82.4,32]);w.pane(mall,M.dark,0,w.L,0,13.7);ad(w,3,.5,w.L-.5,3.6,13,.08);w.pane(mall,M.dusk,.5,w.L-.5,.2,2.6,.08);const q=F([82.4,32.3],[85.2,31.2]);q.bar(mall,M.pier,0,q.L,0,13.7,-2.4,.1);const r=F([85.2,31],[85.25,24]);r.pane(mall,M.pier,0,r.L,8.8,13.7);}}

  // ================= the harbour wing beside the hotel's court: two blocks of stone piers, tall dark windows, black louvres
  function frame(p,q,y0,y1,first,n,pitch,b,h0,h1,floors){
    const w=wall(p,q),D=.55;let x=0;for(let i=0;i<n;i++){const a=first-b/2+i*pitch,e=a+b;w.pane(mall,M.stone,x,a,y0,y1);w.pane(mall,M.stone,a,e,h1,y1);if(h0>y0)w.pane(mall,M.stone,a,e,y0,h0);x=e;
        w.side(mall,M.stone,a,h0,h1,-D,0,true);w.side(mall,M.stone,e,h0,h1,-D,0);w.lid(mall,M.stone,a,e,h1,-D,0,false);w.lid(mall,M.stone,a,e,h0,-D,0);
        let t=h1;for(const [f,l] of floors){w.pane(mall,M.slot,a,e,l,t,-D);w.pane(mall,M.deep,a+.28,e-.28,f,l,-D);for(const [u,v] of [[a,a+.28],[e-.28,e]])w.pane(mall,M.dark,u,v,f,l,-D);for(let j=1;j<4;j++){const s=a+.28+(b-.56)*j/4;w.bar(mall,M.dark,s-.06,s+.06,f,l,-D,-D+.13,!far,false);}
          if(!far)for(let y=l+.12;y<t-.05;y+=.24)w.bar(mall,M.dark,a,e,y-.035,y+.035,-D,-D+.1,false);t=f;}
        if(t>h0)w.pane(mall,M.slot,a,e,h0,t,-D);}
    w.pane(mall,M.stone,x,w.L,y0,y1);w.bar(mall,M.stone,0,w.L,y1-.02,y1+.02,-1,.02,false);return w;}
  frame([85.45,24],[84.8,-17],8.9,26.9,4.4,7,5.5,4.15,9,25.8,[[21.2,25.4],[14.6,20],[9.2,13.4]]);
  frame([82,17.6],[81.4,-16.8],26.9,40.9,3.5,6,5.5,4.15,27,39.1,[[32.6,38.4],[27.2,31.2]]);
  for(const [p,q,a,b] of [[[80.5,24],[85.45,24],13.7,26.9],[[84.8,-17],[82.6,-17],8.9,26.9],[[81.4,-16.8],[77.4,-26],26.9,40.9],[[77.4,-26],[62,-26],33.3,43.6],[[82.6,-17],[82.4,-26.4],8,26.9],[[82.4,-26.4],[77.3,-26.4],8,33.4]]){const w=wall(p,q);w.pane(mall,M.stone,0,w.L,a,b);}
  flat(mall,M.deck,[[82,24],[85.4,24],[84.8,-17],[82.4,-26.4],[77.4,-26.4],[81.4,-16.8]],26.88);
  {const l=lane([[82.4,17.8],[81.8,-17]]);bar(mall,M.dark,l,40.9,42.6,-3,.7);hedge(lane([[84.3,22],[83.8,-15]]),26.9,.4,.1);}

  if(!window.K11Roof)throw new Error("k11-roof.js is missing");
  const k={T,far,studio:!detail,hk,rnd,clad,M,std,root,mall,roof,artus,plants,face,block,flat,rect,lane,dress,along,picture,skin,ledge,bar,inset,wall,window_,flute,bands,hedge,living,pane,metal,rooms,HEDGES,STUDS,PORTALS,WOOD,PIERS,near,FLUTES,SHOPS,GLOW:[[M.marble,.14,1.5],[M.tube,.05,.34],[M.lit,.18,1.7],[M.stud,.03,2.6],[M.lattice,.05,.55],[M.ads,.12,.8],[M.goldGlass,0,.75],[M.signPale,0,.12]],DRIVE,N,group};
  window.K11Roof(k);if(!far&&window.K11Close)window.K11Close(k);
  const P=window.HK_PROPS;

  // ---- on Salisbury Road: pale flowering trees and Norfolk pines before the wall, the ringed well, the mosaic circle; on the
  // harbour side the kiosk (OMA, 2019; 09-2024)
  {const g=k.group("forecourt"),l=lane(inset(N,-6.6).slice(1)),ring=(x,z,r,n=far?18:40)=>{const o=Array.from({length:n},(_,i)=>{const a=-i/n*6.2832;return [x+r*Math.cos(a),z+r*Math.sin(a)];});return dress([...o,o[0]],true);};
    for(let t=5;t<l.len-3;t+=6.2){const [x,z]=along(l,t);if([4,6].includes(Math.round((t-5)/6.2)))continue;k.grove.tree(x,0,z,7.8+rnd()*1.8,{kind:"acacia",spread:6.6,tint:[2.1,1.65,.65],seed:t});}
    const pines=[23,32,41.5].map(t=>along(l,t));if(near)near.pines(g,pines);else for(const [x,z] of pines)k.grove.tree(x,0,z,14,{kind:"slender",spread:4.6,tint:[.7,.72,.72],seed:x});
    const w=ring(21,-39.5,9);bar(g,M.white,w,0,1.05,-.45,0,false);skin(g,M.white,dress([...w.p].reverse(),true),.05,1.05,.45);flat(g,M.pier,w.p.slice(1).map((_,i)=>w.at(i,-.45)),.16);flat(g,M.green,w.p.slice(1).map((_,i)=>w.at(i,-3)).filter((p,i)=>p[1]<-40.6),.24);block(g,M.pier,22.4,22.6,.05,1.5,-48.2,-34);k.grove.shrubs([[34.6,.5,-43],[35.6,.5,-42.4]],{height:1.9,width:2.4,kind:"green",seed:41});
    wall([-12.6,-36],[-38.5,-33.4]).bar(g,M.white,0,26,0,1.05,-.3,0);
    M.kube=clad.metal(std("#95895f",.5,.3),{sky:"#c3bc9c",town:"#6a6246",matte:.7,vary:.03,panel:[1.65,9],joint:9,line:"#5b543c"});near?k.kiosk(g):block(mall,M.gold,41.5,46.4,0,5.1,62.4,67.3);}
  // ---- foliage seen from afar and near: one small tuft of leaves, thousands of times
  {const p=[],c=[],r=hk.rng(9);for(let i=0;i<(far?7:6);i++){const a=i*2.4,e=.2+r()*.8,s=.34+r()*.2,x=Math.cos(a)*.36,z=Math.sin(a)*.36,y=(r()-.35)*.5,l=.6+r()*.7,q=[[x,y,z],[x+Math.cos(a+1.5)*s,y+e*.4,z+Math.sin(a+1.5)*s],[x+Math.cos(a)*s*.9,y+(r()-.3)*s*1.6,z+Math.sin(a)*s*.9]];for(const v of q){p.push(...v);c.push(l,l,l);}}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("color",new T.Float32BufferAttribute(c,3));g.computeVertexNormals();
    const items=[],put=(x,y,z,s,h,t,c)=>items.push([x,y,z,s,h,t,c]),TONES=[0x5f7d36,0x7d6a42,0x526d32,0x87914a,0x74713e,0x5c7839,0xd8cc3c];
    for(const {l,y,d,drop,a,b} of HEDGES)for(let t=a;t<b;t+=far?.8:.22){const [x,z,u,v]=along(l,t),hang=rnd()<.4,o=hang?.42:(rnd()-.6)*.5;put(x+u*(d+o),y+(hang?-drop*rnd():.12+rnd()*.35),z+v*(d+o),(far?1.05:.6)*(.7+rnd()*.6),hang?1.5:.95,rnd());}
    // Living walls: plants stand in slanting drifts, each kind with its own thickness, their edges broken by leaves (05-2022,
    // 03-2023, 09-2024). kinds: dark fern, green, fresh, yellow, brown, lime, rust; mix: the share of each on this wall
    {const KIND=[[0x525c3c,.02],[0x68764a,.16],[0x8aa04e,.28],[0xdcc872,.46],[0x6e5c46,0],[0xb4c066,.4],[0xb07f4a,.12]],V=[],U=[],C=[],I=[],h=(i,j,s)=>{const v=Math.sin(i*127.1+j*311.7+s*74.7)*43758.5453;return v-Math.floor(v);},
      soft=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,u=a*a*(3-2*a),v=b*b*(3-2*b);return (h(i,j,s)*(1-u)+h(i+1,j,s)*u)*(1-v)+(h(i,j+1,s)*(1-u)+h(i+1,j+1,s)*u)*v;};
      LIVING.forEach(({l,y0,y1,gap=l.gap,mix=[.26,.2,.2,.14,.06,.12,.02],round=.8,d=.1,lean=.3,thin=1},S)=>{const ca=Math.cos(lean),sa=Math.sin(lean),g=far?1.5:.7,nu=Math.ceil(l.len/g),nv=Math.ceil((y1-y0)/g),base=V.length/3;
        const kind=(t,y)=>{const p=t*ca+y*sa,q=y*ca-t*sa,w=soft(p/6,q/5,S)*4+soft(p/1.7,q/1.7,S+31)*1.1;let n=1/(1+Math.exp((.5-soft(p/9+S*3.7,(q*thin+w)/2.3,S+11)*.76-soft(p/4,(q*thin+w)/1.4,S+5)*.24)*11)),i=0;for(const m of [4,0,1,2,5,3,6]){n-=mix[m]??0;i=m;if(n<0)break;}return i;};
        const deep=(t,y)=>{if(gap&&t>gap[0]&&t<gap[1]&&y>gap[2]&&y<gap[3])return 0;const e=Math.min(t,l.len-t,y-y0,y1-y),k=Math.max(0,1-e/round);return d+.12+KIND[kind(t,y)][1]+(soft(t/1.4,y/1.4,S+3)-.3)*.4-k*k*(round*.55);};
        for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const t=l.len*i/nu,y=y0+(y1-y0)*j/nv,[x,z,a,b]=along(l,t),o=deep(t,y),c=new T.Color(KIND[kind(t+(h(i,j,1)-.5)*1.3,y+(h(i,j,2)-.5)*1.3)][0]).multiplyScalar(1.15+soft(t/2.2,y/2.2,S+9)*.7+h(i,j,3)*.7);
          V.push(x+a*o,y+(j===0?-1:j===nv?1:0)*(soft(t/.9,S,4)-.35)*round*.6,z+b*o);U.push(t+S*1.3,y+S*.7);C.push(c.r,c.g,c.b);if(i&&j){const q=base+j*(nu+1)+i;I.push(q-nu-2,q-nu-1,q,q-nu-2,q,q-1);}}
        for(let i=0,n=(l.len*(y1-y0)+(l.len+y1-y0)*3)*(far?.4:.79);i<n;i++){const rim=rnd()<.22,t=rim&&rnd()<.4?(rnd()<.5?.05:l.len-.05):rnd()*l.len,y=rim&&t>.1&&t<l.len-.1?(rnd()<.5?y0-rnd()*.25:y1+rnd()*.2):y0+rnd()*(y1-y0),[x,z,a,b]=along(l,t),o=deep(t,y)-.05,c=kind(t+(rnd()-.5)*.8,y+(rnd()-.5)*.8);if(o<0||c<2&&!rim&&rnd()<.6)continue;put(x+a*o,y,z+b*o,(far?.85:.5)*(.6+rnd()*.7),1,0,KIND[c][0]);}});
      const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(V,3));q.setAttribute("uv",new T.Float32BufferAttribute(U,2));q.setAttribute("color",new T.Float32BufferAttribute(C,3));q.setIndex(I);q.computeVertexNormals();const o=new T.Mesh(q,M.leaf);o.castShadow=o.receiveShadow=true;o.name="k11_living";mall.add(o);}
    // the bunches on the piers of the drive: yellow in the light at the top, long and dark towards the end
    for(const l of BUNCH)for(let i=0,n=far?34:l.n??240;i<n;i++){const e=rnd(),[x,z,u,v]=along(l,l.len*(.5+(e-.5)*.96)),L=(l.n?1.3:3.6)*(.45+.55*Math.sin(e*3.1416))*(.75+.25*Math.sin(e*23)),f=rnd()**.8,d=.08+.3*(1-f)*rnd();put(x+u*d,(l.y??8)-L*f,z+v*d,(far?.85:.29)*(.8+rnd()*.5),1.6,f<.3?(rnd()<.65?1.05:.55):f<.42?.55:.1+rnd()*.4*(1.2-f));}
    const m=new T.InstancedMesh(g,std("#ffffff",1,0,{vertexColors:true,side:T.DoubleSide}),items.length),o=new T.Object3D(),q=new T.Color();items.forEach(([x,y,z,s,h,t,k],i)=>{o.position.set(x,y,z);o.rotation.set(0,rnd()*6.3,0);o.scale.set(s,s*h,s);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,q.setHex(k??TONES[Math.max(0,Math.min(6,Math.floor(t*6)))]).multiplyScalar(.75+rnd()*.5));});m.name="k11_leaves";m.castShadow=!far;m.receiveShadow=true;plants.add(m);}
  k.grove.plant("plants");
  // ---- the studs of the letters
  for(const m of new Set(STUDS.map(s=>s.m))){for(const big of far?[1]:[1,0]){const L=STUDS.filter(s=>s.m===m&&(far||s.r>.15===!!big));if(!L.length)continue;const g=new T.CylinderGeometry(1,1,.22,big?far?6:8:5);g.setIndex([...g.index.array].slice(0,g.groups[2].start));g.clearGroups();const i=new T.InstancedMesh(g,m,L.length),o=new T.Object3D();g.rotateX(Math.PI/2);L.forEach((s,n)=>{o.position.set(s.x,s.y,s.z);o.rotation.set(0,s.a,0);o.scale.set(s.r,s.r,Math.max(.5,s.r*2));o.updateMatrix();i.setMatrixAt(n,o.matrix);});i.name="k11_letters";mall.add(i);}}
  // ---- build the gathered polygons
  for(const {g,m,p,uv,n} of sheets.values()){const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.setAttribute("uv",new T.Float32BufferAttribute(uv,2));q.setAttribute("normal",new T.Float32BufferAttribute(n,3));
    const o=new T.Mesh(q,m);o.castShadow=o.receiveShadow=true;o.name=g.name+"_"+(Object.keys(M).find(k=>M[k]===m)??"part");g.add(o);}

  // Night: warm studs, lit shops and lattice, the stone in darkness (07-2021, 11-2022)
  root.userData.setPreviewView=view=>{const dark=view==="night",inside=["marquee","arthouse","tickets"].includes(view);hk.strength.value=dark?.12:1;if(rooms)rooms.night.value=dark?1:0;for(const [m,a,b] of k.GLOW)m.emissiveIntensity=dark?b:a;for(const o of k.nightOnly??[])o.visible=dark;
    if(k.cinema){k.cinema.visible=inside;for(const g of [mall,roof,artus,plants,...(k.outside??[])])g.visible=!inside;}};
  root.userData.afterFinish?.();delete root.userData.afterFinish;
  root.userData.setPreviewView("");hk.finish();
  // the low sun would reach the wall of the drive in streaks through gaps that are closed in reality
  mall.traverse(o=>{if(o.material===M.drive)o.receiveShadow=false;});
  return root;
};
