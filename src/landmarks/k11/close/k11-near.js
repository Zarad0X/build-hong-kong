// K11 MUSEA close by: the same walls as on the map, drawn in full: the glass tubes, the arched gates, the three shop fronts on the
// harbour, the fittings of the balconies, and their pictures. k11-musea.js calls it for the two close models; the map has plain ones.
window.K11Near=k=>{
  const {T,hk,rnd,clad,std,M,mall,face,wall,lane,along,dress,skin,ledge,bar,pane}=k,N={};
  // the screen of a gate, one bay: six rows, small stars above, opening into hexagons below, upright bars at the foot (07-2021)
  N.glow=[];N.weave=hk.canvas(384,1536,(c,w,h)=>{c.fillStyle="#46403b";c.fillRect(0,0,w,h);c.strokeStyle="#c0b5a4";const R=h/6,line=(x,y,X,Y)=>{c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();};
    for(let j=0;j<6;j++){const n=[7,6.5,5.5,5,4,3][j],s=w/n/1.732,y0=j*R;c.save();c.beginPath();c.rect(0,y0,w,R);c.clip();if(j===5){c.fillStyle="#4d4641";c.fillRect(0,y0,w,R*.93);}c.lineWidth=w*.0135;
      for(let b=-1;b<R/s/1.5+2;b++)for(let a=-1;a<n+1;a++){const x=(a+(b&1)*.5)*s*1.732,y=y0+b*s*1.5,q=[0,1,2,3,4,5].map(i=>[x+s*Math.sin(i*1.0472),y+s*Math.cos(i*1.0472)]);for(let i=0;i<3;i++)line(...q[i],...q[i+1]);if(j<4)for(let i=0;i<6;i++)if((a*7+b*13+i)%5||j<2)line(x,y,(q[i][0]+q[(i+1)%6][0])/2,(q[i][1]+q[(i+1)%6][1])/2);if(j<3)for(let i=0;i<6;i++)line((q[i][0]+x)/2,(q[i][1]+y)/2,(q[(i+1)%6][0]+x)/2,(q[(i+1)%6][1]+y)/2);}
      if(j===5)for(let i=1;i<7;i++)line(w*i/7,y0,w*i/7,y0+R);c.restore();c.fillStyle="#57504a";c.fillRect(0,y0+R-h*.006,w,h*.012);}c.fillRect(0,0,w*.02,h);c.fillRect(w*.98,0,w*.02,h);});N.weave.colorSpace=T.SRGBColorSpace;N.weave.anisotropy=8;
  // white marble with thin grey veins, lit from behind
  N.marble=hk.canvas(256,256,(c,w)=>{const r=hk.rng(21);c.fillStyle="#eceae5";c.fillRect(0,0,w,w);for(let i=0;i<26;i++){let x=r()*w,y=r()*w;c.strokeStyle=`rgba(120,120,122,${.08+r()*.3})`;c.lineWidth=.6+r()*1.8;c.beginPath();c.moveTo(x,y);for(let j=0;j<7;j++)c.lineTo(x+=(r()-.35)*34,y+=(r()-.4)*46);c.stroke();}});N.marble.colorSpace=T.SRGBColorSpace;N.marble.wrapS=N.marble.wrapT=T.RepeatWrapping;N.marble.repeat.set(.37,.31);
  N.late=()=>{M.show=clad.glass(std("#c2cccc",.1,.1,{transparent:true,opacity:.16,depthWrite:false}),{sky:"#c9d6da",up:"#7d8d92",town:"#5d686b",mirror:.17,pane:[2.4,4.6],at:[0,0],joint:12,line:"#2c2d2e",tilt:.15,bow:.05,uv:true});
    // the letters on the slanted black face (09-2022, 03-2023: gold by day, white at night) and a face of our own where the shop hangs a portrait
    const ys=hk.canvas(256,512,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";for(const [t,x,y,s,a] of [["Y",122,140,255,.04],["S",122,258,310,0],["L",152,372,285,-.04]]){c.save();c.translate(x,y);c.rotate(a);c.scale(.78,1);c.font=`italic 400 ${s}px 'Didot','Bodoni 72','Times New Roman',serif`;c.fillText(t,0,0);c.lineWidth=2;c.strokeStyle="#fff";c.strokeText(t,0,0);c.restore();}});
    M.ysl=std("#d9a94e",.35,.5,{alphaMap:null,map:ys,alphaTest:.4,emissive:"#ffffff",emissiveIntensity:0});N.glow.push([M.ysl,0,1.8]);
    const face_=hk.canvas(128,192,(c,w,h)=>{const l=c.createLinearGradient(0,0,w,h);l.addColorStop(0,"#c9c9c6");l.addColorStop(1,"#8f9092");c.fillStyle=l;c.fillRect(0,0,w,h);const e=(f,x,y,a,b,t=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,t,0,6.3);c.fill();};e("#2a2a2c",66,62,34,42);e("#77767a",66,196,58,62);e("#a9a6a3",66,128,13,34);e("#c4c0bc",68,72,24,33,.08);e("#e0ddd8",60,70,13,27,.08);e("#2a2a2c",64,38,30,17,-.2);c.fillStyle="#4a484a";c.fillRect(53,66,10,2.5);c.fillRect(74,67,10,2.5);c.fillRect(63,90,11,3);});
    face_.colorSpace=ys.colorSpace=T.SRGBColorSpace;M.portrait=std("#ffffff",.5,0,{map:face_,emissive:"#ffffff",emissiveMap:face_,emissiveIntensity:.25});N.glow.push([M.portrait,.25,1.1]);
    M.finsDark=clad.metal(std("#2c2826",.5,.3),{sky:"#6a625a",town:"#2a2624",matte:.5,vary:.05,panel:[.16,3],joint:50,line:"#0c0b0b",uv:true});
    // the ceiling of the drive: every facet its own metal, silver to bronze (09-2022)
    N.folds=[["#b9b8b5","#eceae5","#8a8782"],["#a09c96","#d5d1ca","#6f6b66"],["#8d8274","#c9b9a2","#5f564b"],["#a18a6b","#dcc39c","#6c5a42"],["#c9c4bb","#f3eee4","#98928a"],["#75706b","#aaa49c","#4c4844"]].map(([q,s,t])=>clad.metal(std(q,.28,.55,{emissive:q,emissiveIntensity:.2}),{sky:s,town:t,matte:.25,vary:.06,panel:[3,3],joint:0,line:"#17181a"}));
    N.warm=std("#e8c188",.6,0,{emissive:"#ffb65a",emissiveIntensity:.95});N.glow.push([N.warm,.95,2.4]);N.pale=std("#e2cda9",.45,.2,{emissive:"#fff1d6",emissiveIntensity:.16});N.glow.push([N.pale,.16,2.6]);
    N.gateDark=std("#a08a72",.6,.3,{map:M.lattice.map,emissive:"#ffd9a8",emissiveMap:M.lattice.map,emissiveIntensity:.02});N.glow.push([N.gateDark,.02,.5]);
M.party=std("#857d74",.85);M.infill=pane("#6e6b72","#c9c4c8","#a5a0a6","#716c72",.4,{pane:[1.1,3],joint:70,line:"#d8d2cc"});M.foyer=pane("#5a5650","#8a8f90","#5e6264","#37342f",.1,{pane:[2.4,3.4]},"hall",{cell:[2.4,3],depth:9,lit:1,power:.5,wall:[.78,.68,.52],floor:[.62,.56,.46],lamp:[1,.84,.6]});
    M.diner=pane("#26282a","#65747b","#46545a","#23272a",.12,{pane:[2.85,4],joint:0},"shop",{cell:[5.7,3.2],depth:7,lit:1,power:.36,shelves:0,fill:1,wall:[.2,.18,.165],floor:[.2,.18,.16],lamp:[1,.84,.62]});};
  // a wall of upright half-round glass tubes, 0.95 m each (20 of them over 19 m, 09-2022): a steel cap, clear glass, behind it three
  // pale pleats a tube that end in a wavy hem over a clear zone; two thin steel posts between every two tubes
  const TUBE=.27;N.tube=hk.canvas(512,1024,(c,w,h)=>{const q=w/4;for(let i=0;i<4;i++){const X=i*q,hem=h*(1-TUBE),g=(x,p)=>{const l=c.createLinearGradient(X+x*q,0,X+p*q,0);return l;};
    c.fillStyle="#5f6f70";c.fillRect(X,0,q,h*.1);
    for(let p=0;p<3;p++){const a=.05+p*.3,l=g(a,a+.3);[[0,"#33403f"],[.07,"#6d7f80"],[.2,"#a3b5b6"],[.45,"#d3dddb"],[.68,"#b7c7c8"],[.92,"#7c9092"],[1,"#33403f"]].forEach(([t,k])=>l.addColorStop(t,k));c.fillStyle=l;c.beginPath();c.rect(X+a*q,h*.035,q*.3,hem-h*.035);c.ellipse(X+(a+.15)*q,hem,q*.15,h*.007,0,0,6.3);c.fill();}
    const v=c.createLinearGradient(0,0,0,hem);v.addColorStop(0,"rgba(42,54,52,.8)");v.addColorStop(.09,"rgba(52,66,66,.62)");v.addColorStop(.34,"rgba(120,140,144,.1)");v.addColorStop(1,"rgba(215,228,228,.16)");c.fillStyle=v;c.fillRect(X,0,q,hem);
    if(i===1||i===3){c.fillStyle="#d4dcda";c.beginPath();c.rect(X+.06*q,h*(i===1?.82:.9),q*.88,h);c.ellipse(X+q/2,h*(i===1?.82:.9),q*.44,h*.006,0,0,6.3);c.fill();}
    c.fillStyle="rgba(96,112,114,.2)";c.fillRect(X,hem,q,h);
    const e=g(0,1);[[0,"rgba(40,54,54,.75)"],[.07,"rgba(120,140,140,.3)"],[.17,"rgba(255,255,255,0)"],[.22,"rgba(255,255,255,.34)"],[.27,"rgba(255,255,255,0)"],[.86,"rgba(255,255,255,0)"],[.95,"rgba(80,98,98,.4)"],[1,"rgba(40,54,54,.75)"]].forEach(([t,k])=>e.addColorStop(t,k));c.fillStyle=e;c.fillRect(X,0,q,h);
    c.fillStyle="#b7b6b1";c.fillRect(X,0,q,h*.017);c.fillStyle="#7d7c78";c.fillRect(X,h*.017,q,h*.003);}});
  N.tube.colorSpace=T.SRGBColorSpace;N.tube.anisotropy=8;
  N.flute=(pts,y0,y1,{r=4,pitch=.95,sill=.12}={})=>{
    const l=lane(pts,r,false,8),n=Math.round(l.len/pitch),k=6,u=l.len/n;
    for(let i=0;i<n;i++){const [x,z,a,b]=along(l,(i+.5)*u),h=u*.465,p=[],N=[],c=[0,0,2,0,1,0,2,2,0,3,2,0][(i*5+(i>>2))%12];
      for(let j=0;j<=k;j++){const t=-1.45+2.9*j/k,s=Math.sin(t)*h/Math.sin(1.45),o=(Math.cos(t)-Math.cos(1.45))*h*.9;p.push([x+b*s+a*o,z-a*s+b*o]);N.push([a*Math.cos(t)+b*Math.sin(t),0,b*Math.cos(t)-a*Math.sin(t)]);}
      for(let j=0;j<k;j++){const e=p[j],f=p[j+1],U=(c+j/k)/4,V=(c+(j+1)/k)/4;face(mall,M.tube,[[e[0],y0+sill,e[1]],[f[0],y0+sill,f[1]],[f[0],y1-.3,f[1]],[e[0],y1-.3,e[1]]],[[U,0],[V,0],[V,1],[U,1]],[N[j],N[j+1],N[j+1],N[j]]);}
      {const [X,Z,A,B]=along(l,i*u);for(const s of [-.035,.035]){const q=[X+B*s,Z-A*s],w=wall([q[0]-B*.018,q[1]+A*.018],[q[0]+B*.018,q[1]-A*.018]);w.pane(mall,M.steel,0,.036,y0,y1-.3,.13);w.side(mall,M.steel,0,y0,y1-.3,0,.13);w.side(mall,M.steel,.036,y0,y1-.3,0,.13,true);}}}
    const hem=y0+(y1-y0)*(TUBE+.03);bar(mall,M.bronze,l,y0-.1,y0+sill,-1,.55);bar(mall,M.bronze,l,y1-.32,y1+.2,-1.2,.62);{skin(mall,M.diner,l,y0,hem,-.45);skin(mall,M.dim,l,hem,y1,-.3);ledge(mall,M.dim,l,hem,-.45,-.3,false);for(let t=2.4;t<l.len-1.4;t+=5.7)for(const [a,b,p,q] of [[t,t+.07,0,2.3],[t+1.1,t+1.17,0,2.3],[t,t+1.17,2.3,2.38]]){const [x,z]=along(l,a),[u,v]=along(l,b);wall([x,z],[u,v]).pane(mall,M.steel,0,b-a,y0+p,y0+q,-.42);}}
    return {l,y0,y1,hem};
  };
  // a gate: over each bay the stone flares forward like a shell; between two bays it hangs down in a point
  N.portal=(p,q,n,top,PORTALS,SHOPS,spring=top-1.7)=>{const w=wall(p,q),s=w.L/n;PORTALS.push({w,s,n,top,spring});w.bar(mall,M.pier,-1.7,0,0,top+.5,-2.4,-.72,true,false);w.bar(mall,M.pier,w.L,w.L+4.6,0,top+.5,-2.4,-.72,true,false);w.pane(mall,M.pier,-1.7,w.L+4.6,top,top+3,-.72);
    for(let i=0;i<n;i++){const a=i*s+.1,b=(i+1)*s-.1,r=(b-a)/2,k=9,m=4;w.pane(mall,top>13.7?N.gateDark:M.lattice,a,b,3.4,spring+r*.95,-.7,[[0,0],[1,0],[1,1],[0,1]]);
      const at=(j,e)=>{const t=Math.PI*(1-j/k),R=r+.1*Math.min(1,e*3);return w.at(a+r+Math.cos(t)*R,spring+1.45*e**2.1+Math.sin(t)*(r*.95-e*.32),-.7+1.6*e**.8);};
      for(let j=1;j<=k;j++){for(let e=0;e<m;e++)face(mall,M.pier,[at(j-1,e/m),at(j,e/m),at(j,(e+1)/m),at(j-1,(e+1)/m)],[[j-1,e],[j,e],[j,e+1],[j-1,e+1]].map(([p,q])=>[p*.35+i*3,14.2+q*.5]));const u=at(j-1,1),v=at(j,1);face(mall,M.pier,[u,v,[v[0],top+1.4,v[2]],[u[0],top+1.4,u[2]]]);}
      for(const t of i?[i*s]:[0,w.L])w.bar(mall,M.redwood,t-.1,t+.1,0,spring+.1,-.7,-.42,true,false);w.pane(mall,M.show,a,b,.1,3,-.62);w.bar(mall,M.dark,a,b,3,3.42,-.7,-.42,false);}
    SHOPS.push({front:[0,w.L].map(t=>[w.at(t,0,-.66)[0],w.at(t,0,-.66)[2]]),y:[.06,10],kind:"atrium",depth:11});return w;};
  const SMALL={M:"10001 11011 11011 10101 10101 10001 10001",U:"10001 10001 10001 10001 10001 10001 01110",S:"01111 10000 10000 01110 00001 00001 11110",E:"11111 10000 10000 11110 10000 10000 11111",A:"00100 00100 01010 01010 11111 10001 10001"};
  N.small=(put,t0,y,u)=>{[..."MUSEA"].forEach((c,i)=>SMALL[c].split(" ").forEach((row,j)=>[...row].forEach((q,k)=>+q&&put(t0+(i*2.3+k*.25)*u,y-(1.35+j*.27)*u,u*.1))));};
  // what is seen through the glass of the plain windows
  const BEHIND={glass:["hall",{cell:[6,4.6],depth:9,lit:.3,power:.22,wall:[.4,.38,.36],floor:[.3,.28,.26],lamp:[1,.86,.66]}],dusk:["hall",{cell:[5,4.4],depth:8,lit:.45,power:.24,wall:[.42,.37,.31],floor:[.3,.26,.22],lamp:[1,.84,.6]}],suite:["hotel",{cell:[5.6,3.5],lit:.08,lamp:[1,.76,.46],hang:[.4,.3,.05,.15]}],deep:["hotel",{cell:[3.7,4.4],lit:.1,hang:[.3,.3,0,.3]}]};
  N.behind=(rooms,m,kind,how)=>{const [q,o]=BEHIND[kind]??[kind,how];rooms(m,q,{mirror:.02,city:true,...o});};
  // Norfolk pines on Salisbury Road
  // young trees with several stems and thin crowns, planted together with the pines
  const AIRY=[];N.tree=(...a)=>AIRY.push(a);
  N.pines=(g,L)=>{const p=window.HK_PROPS.garden({group:g,seed:"k11"});L.forEach(([x,z],i)=>p.norfolk(x,0,z,[17,14.5,15.5][i],{age:.85,spread:[3.5,2.9,3.1][i],bare:.08,seed:i+3}));AIRY.forEach(([x,y,z,h,o],i)=>p.broadleaf(x,y,z,h,{kind:y?"airy":"slim",spread:o.spread,stems:3,base:.3,seed:i*7+1}));p.plant("pines");
    // the street trees are yellow-green (05-2022); the shared tree has no tint
    const street=AIRY.filter(a=>!a[1]);g.traverse(o=>{const c=o.geometry?.attributes.color,q=o.geometry?.attributes.position;if(!c||!/leaves/.test(o.name))return;for(let i=0;i<c.count;i++)if(street.some(a=>Math.hypot(q.getX(i)-a[0],q.getZ(i)-a[2])<a[4].spread*.62))c.setXYZ(i,c.getX(i)*1.95,c.getY(i)*1.92,c.getZ(i)*1.15);c.needsUpdate=true;});
    const seen=new Map();g.traverse(o=>{for(const m of o.isMesh?[o.material].flat():[])for(const s of ["map","alphaMap","normalMap"]){const t=m[s],i=t?.image;if(!i||i.width<1500)continue;if(!seen.has(t)){const c=t.clone();c.image=hk.canvas(i.width/2,i.height/2,(q,w,h)=>q.drawImage(i,0,0,w,h)).image;c.needsUpdate=true;seen.set(t,c);}m[s]=seen.get(t);}});};
  // the shop fronts on the harbour
  N.fronts=({shop,cut,SHOPS,portal})=>{const F=wall;
    // gold: fifteen panes in three rows, louvres and blank panels under them, one window with a voile (07-2021, 09-2022)
    for(const [w,n,a,b] of [[F([-13.7,56.2],[-4,56]),5,5.7,9.4],[F([-4,56],[-2.8,51.8]),2,.5,3.9]]){cut(w,M.gold,13.7,0,a,b,3.9);w.bar(mall,M.gold,0,w.L,3.95,4.5,0,.3);w.bar(mall,M.fins,0,w.L,12.95,13.7,0,.24);w.pane(mall,M.goldGlass,.15,w.L-.15,4.5,12.9,.04);
      for(let i=0;i<=n;i++){const t=.15+(w.L-.3)*i/n;w.bar(mall,M.gold,t-.06,t+.06,4.5,12.9,0,.22,true,false);}for(const y of [7.3,10.1])w.bar(mall,M.gold,0,w.L,y,y+.14,0,.18,false);shop(w,a,b,.2,3.9,.05,"veil",{tone:"#e6d3ac",depth:2.6});
      if(n>2){w.pane(mall,M.slot,.4,5.3,2.1,3.8,.03);for(let t=.45;t<5.3;t+=.16)w.bar(mall,M.gold,t,t+.06,2.1,3.8,.03,.14,true,false);for(let t=.4;t<5.3;t+=.98)w.bar(mall,M.gold,t,t+.94,.2,2,0,.05,true,false);}}
    // black: eight tall windows of white marble in three rows, two on the slant; a corner shop with clothes and shoes (07-2021); the monogram is on the slant
    const b=[[5.6,51.6],[6.9,54.6],[9.6,55.9],[27.2,53.6]],B=[F(b[0],b[1]),F(b[2],b[3]),F(b[1],b[2])];cut(B[0],M.black,13.7,0,.5,B[0].L,3.7);cut(B[1],M.black,13.7,0,0,6.4,3.7);cut(B[2],M.black,13.7,0,0,B[2].L,3.7);for(const w of B)w.bar(mall,M.finsDark,0,w.L,12.95,13.7,0,.16,false);
    for(const [w,X,W] of [[B[1],[0,1,2,3,4,5,6,7].map(i=>.4+i*2.1),1.5],[B[0],[.4,1.7],.95]])for(const t of X){w.pane(mall,M.marble,t,t+W,4.4,11.9,.03);for(const y of [4.32,6.85,9.3,11.86])w.bar(mall,M.black,t,t+W,y,y+.12,.03,.14,false,false);for(const e of [t-.05,t+W])w.bar(mall,M.black,e,e+.05,4.32,11.98,0,.16,true,false);}
    B[0].pane(mall,M.show,.5,B[0].L,.2,3.7,.02);B[1].pane(mall,M.show,0,6.4,.2,3.7,.02);B[2].pane(mall,M.show,0,B[2].L,.2,3.7,.02);B[1].pane(mall,M.portrait,.25,2.5,.3,3.6,-.12,[[0,0],[1,0],[1,1],[0,1]]);B[2].pane(mall,M.ysl,.55,2.45,5.9,9.7,.06,[[0,0],[1,0],[1,1],[0,1]]);{const p=w=>t=>[w.at(t,0)[0],w.at(t,0)[2]];SHOPS.push({front:[p(B[0])(.5),b[1],b[2],p(B[1])(6.4)],y:[.2,3.7],kind:"clothes",depth:4.2,tone:"#f4f3f0",density:1});}
    {const w=B[1];w.bar(mall,M.black,7.6,9.9,.2,3.2,0,.07);for(const t of [11.4,13.6,15.8])w.pane(mall,M.slot,t,t+.03,.2,3.7,.01);}
    {const w=F([27.4,54.6],[31.2,53.4]);w.bar(mall,M.pier,0,w.L+.5,0,13.7,-2,0);}
    {const w=F([31.6,52.6],[51.4,45.6]);w.pane(mall,M.gucci,0,w.L,3.3,11.4);w.bar(mall,M.white,0,w.L,11.4,13.4,-.6,.35);w.bar(mall,M.fins,0,w.L,13.4,14,-.3,.3);for(let i=0;i<=10;i++){const t=(w.L-.1)*i/10;w.bar(mall,M.jade,t,t+.1,0,11.4,0,.2,true,false);}for(const y of [3.2,7.2])w.bar(mall,M.jade,0,w.L,y,y+.1,0,.18,false);shop(w,.1,w.L-.1,.05,3.2,.03,"bags",{tone:"#dfe6df",depth:4.5});const v=F([51.4,45.6],[54.6,44.3]);v.pane(mall,M.pier,0,v.L,0,13.7);}
  };
  // the gate from the drive, near its harbour end (03-2023): set back between bronze walls, stone piers with a tube of pierced brass
  // and a basket of ferns, the K11 board over louvres and doors, then a wall of plants on a bronze foot. The photograph shows the
  // order and the sizes; how far along the wall it begins is judged from it
  N.quay=(w,living,k11,SHOPS,BUNCH)=>{const D=-2.6,at=(t,d=0)=>{const p=w.at(t,0,d);return [p[0],p[2]];};
    w.pane(mall,M.drive,0,1.2,0,8.3);w.pane(mall,M.drive,28.6,w.L,0,8.3);
    for(const [a,b] of [[1.2,2.9],[8.7,10.5],[15.5,17.1]]){w.bar(mall,M.drive,a,b,0,8.3,D,.12);const t=(a+b)/2;N.tubes.push([w,t]);BUNCH.push(Object.assign(lane([at(t-.5,.2),at(t-.2,.72),at(t+.2,.72),at(t+.5,.2)],.2,false,3),{y:4.5,n:90}));}
    w.side(mall,M.bronze,2.92,0,8.3,D,.1,true);w.side(mall,M.bronze,8.68,0,8.3,D,.1);w.lid(mall,M.bronze,2.9,8.7,8.2,D,.1,false);w.pane(mall,M.show,2.9,8.7,.1,3.5,D+.05);w.bar(mall,M.dark,2.9,8.7,3.5,3.85,D,D+.3,false);
    for(const a of [2.95,5.85]){w.pane(mall,M.lattice,a,a+2.8,3.85,8.2,D+.05,[[0,.33],[1,.33],[1,1],[0,1]]);w.bar(mall,M.redwood,a+2.76,a+2.86,0,8.2,D,D+.24,true,false);}
    SHOPS.push({front:[at(2.9,D),at(8.7,D)],y:[.06,3.5],kind:"clothes",depth:5,tone:"#e9dcc6",density:.8});
    w.pane(mall,M.bronze,10.5,15.5,0,8.3,-.1);w.bar(mall,M.black,10.9,15.1,4.5,7.75,-.1,.02);for(const [a,b,y,Y] of [[10.7,10.9,4.3,7.95],[15.1,15.3,4.3,7.95],[10.7,15.3,4.3,4.5],[10.7,15.3,7.75,7.95],[10.6,15.4,2.62,2.74]])w.bar(mall,M.bronze,a,b,y,Y,-.1,.12);
    for(let t=10.8;t<15.2;t+=.17)w.bar(mall,M.bronze,t,t+.08,2.74,4.3,-.1,.04,true,false);for(const t of [11.9,13,14.1])w.pane(mall,M.dark,t,t+.015,0,2.6,-.085);
    M.copper=std("#c4703e",.45,.2,{emissive:"#ff9a5c",emissiveIntensity:.25});k11(lane([at(10.9),at(15.1)]),1.15,5.55,1.75,.08,true,M.copper);
    w.bar(mall,M.bronze,17.1,28.6,0,2.35,-.2,.3);for(let t=18.2;t<28.4;t+=1.15)w.pane(mall,M.dark,t,t+.015,0,2.3,.31);w.pane(mall,M.dim,17.1,28.6,2.35,8.3,-.1);living([at(17.2),at(28.5)],2.4,7.85,1,{d:.05,mix:[.3,.3,.12,.18,0,.1,0],lean:.9,round:.1});w.bar(mall,M.lit,17.2,28.5,7.92,8,0,.2,false);
  };N.tubes=[];
  // walls between two flats; here and there the room comes forward to the rail where the edge drops back
  N.party=(artus,b,y,next,o,P,swing)=>{let was=0;for(let t=.3;t<b.len;t+=.3){const [x,z,u,v]=along(b,t),[w,s]=swing(x,z,u,v,o,P);if(w||s){for(const e of P<9?[.4]:[.08,.55])if(was<e&&s>=e){const a=[x-u*2,z-v*2],c=[x+u*(w-.75),z+v*(w-.75)],e=[v*.08,-u*.08],F=(p,q,i)=>wall([p[0]+e[0]*i,p[1]+e[1]*i],[q[0]+e[0]*i,q[1]+e[1]*i]);const m=F(a,c,-1),n=F(c,a,1);m.pane(artus,M.party,0,m.L,y+.14,next-.5);n.pane(artus,M.party,0,n.L,y+.14,next-.5);wall([c[0]-e[0],c[1]-e[1]],[c[0]+e[0],c[1]+e[1]]).pane(artus,M.lawnEdge,0,.16,y+.14,next-.5);}
      if(was<.84&&s>=.84&&rnd()<(P<9?0:.14)){const f=[];for(let d=-.4;d<3;d+=.55){const [X,Z,U,V]=along(b,Math.min(b.len-.1,t+d)),g=swing(X,Z,U,V,o,P)[0]-.3;f.push([X+U*g,Z+V*g]);}const g=dress(f);skin(artus,M.infill,g,y+.14,next-.5);for(const [p,q] of [[f.at(-1),along(b,Math.min(b.len-.1,t+3)).slice(0,2)],[along(b,t-.4).slice(0,2),f[0]]]){const h=wall(p,q);h.pane(artus,M.infill,0,h.L,y+.14,next-.5);}}}was=s;}
  };
  N.pearl=std("#cdbbb0",.5,.1);
  return N;
};
