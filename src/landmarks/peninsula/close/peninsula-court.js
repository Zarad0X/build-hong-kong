// The Peninsula near by: the ground floor on four sides, the verandah, the porch and the lobby behind it, the forecourt, and the furniture of the roofs.
// Names stand only where a dated photograph shows them: 2022-12 to 2025-09, listed in studio/landmarks/peninsula.md. Other fascias stay blank.
window.PeninsulaCourt=k=>{
  const {T,hk,M,std,pic,rooms,face,both,block,flat,wall,lunette,strip,along,arc,bulge,groups,W,ARCH,DOOR,R,SPRING,SILL,MID,X0,X1,S,N,IE,C,VX,VZ,VS,F,EDGE,letters,
    inst,merge,box,cyl,lathe,column,keystone,flute,louvre,blind,jambs,glaze,casing,balustrade,round,fan,glow}=k,PI=Math.PI;
  const {hotel,tower,roof,court,shops,ground}=groups,GF=1.05,TF="#d9b36a",FUT='Futura,"Century Gothic",Jost,Arial,sans-serif',SER='"Times New Roman",Georgia,serif';
  const warm=(c,e=.4,rough=.7,more={})=>{const m=std(c,rough,0,{emissive:new T.Color(c),emissiveIntensity:e,...more});glow.push([m,e,e*1.5]);return m;};
  const shopGlass=std("#2a2623",.12,.1);rooms(shopGlass,"shop",{lit:1,mirror:.16});
  const hallGlass=std("#2c2620",.12,.1);rooms(hallGlass,"hall",{lit:1,mirror:.12,wall:"#b9a98c",floor:"#8f8571",lamp:"#ffe0a8"});
  const cafe=std("#262422",.12,.1);rooms(cafe,"hotel",{lit:.6,hang:[.3,.05,0,0],cloth:["#a79f90","#9a917f","#aca596","#8f8776"],glass:"#1d1b19",mirror:.12,cell:[2.1,3.3]});
  const clear=std("#1c2224",.06,.1,{transparent:true,opacity:.26,depthWrite:false}),lamp=warm("#ffe2ac",1.1),opal=warm("#fff3d8",.9),skyPane=warm("#8b9da6",.35),gold=std("#c79a4e",.35,.6),marble=std("#b9b1a3",.55),metal=std("#4d545a",.5,.2),lip=std("#646b70",.45,.2),white=std("#e6e3da",.7);
  const board=(paint,w=256,h=192)=>pic(w,h,paint,{roughness:.6});
  // original stand-ins for pictures in the shop windows, which change every season
  const view=board((c,w,h)=>{c.fillStyle="#aeb9bd";c.fillRect(0,0,w,h);c.fillStyle="#e9e7e1";c.fillRect(w*.08,h*.1,w*.84,h*.72);const g=c.createLinearGradient(0,h*.13,0,h*.78);g.addColorStop(0,"#c9c9c5");g.addColorStop(1,"#6c6b68");c.fillStyle=g;c.fillRect(w*.11,h*.14,w*.78,h*.64);for(let i=0;i<4;i++){const x=w*(.2+i*.2);c.fillStyle="#efeee9";c.fillRect(x-w*.055,h*.36,w*.11,h*.42);c.beginPath();c.arc(x,h*.36,w*.055,0,7);c.fill();c.fillStyle="#54534f";c.fillRect(x-w*.1,h*.16,w*.022,h*.62);}c.fillStyle="#7f7d78";c.fillRect(w*.11,h*.64,w*.78,h*.14);c.fillStyle="#393836";for(let i=0;i<9;i++)c.fillRect(w*(.14+i*.083),h*(.6+(i%2)*.03),w*.045,h*.12);});
  const roller=(()=>{const m=board((c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#d99b46");g.addColorStop(.12,"#cdb89a");g.addColorStop(1,"#a9a196");c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<60;i++){c.fillStyle=i%2?"rgba(60,50,40,.05)":"rgba(255,250,240,.07)";c.fillRect(0,(i*53)%h,w,2);}c.fillStyle="#6f675e";c.fillRect(w*.33,0,2,h);c.fillRect(w*.66,0,2,h);});m.emissive=new T.Color("#8a6d45");m.emissiveIntensity=.25;glow.push([m,.25,.7]);return m;})();
  const mesh=board((c,w,h)=>{c.fillStyle="#2b2220";c.fillRect(0,0,w,h);c.strokeStyle="#4a3b34";for(let i=-h;i<w;i+=8){c.beginPath();c.moveTo(i,0);c.lineTo(i+h,h);c.moveTo(i+h,0);c.lineTo(i,h);c.stroke();}},128,128);

  // ---- a round-headed bay of the ground floor. `what`: glass behind the arch, or "poster", "roller", "mesh"
  const SHOP={poster:view,roller,mesh};
  const bay=(w,c,{what="shop",fascia="#1b1918",sill=SILL,ring=true}={})=>{
    const t=w.of(c),o={a:t-R,b:t+R,y0:sill,y1:SPRING+R,arch:true},d=.42;jambs(w,hotel,M.trim,o,d);
    const dark=what==="mesh"?mesh:M.dim;w.pane(hotel,dark,o.a,o.b,5.3,SPRING,-d);lunette(w,hotel,dark,t,SPRING,R,-d);w.pane(hotel,dark,o.a,o.b,5.2,5.4,-d);
    w.pane(hotel,SHOP[what]??shopGlass,o.a+.1,o.b-.1,sill+.08,4.72,-d,SHOP[what]?[[0,0],[1,0],[1,1],[0,1]]:undefined);for(const [p,q] of [[o.a,o.a+.1],[o.b-.1,o.b]])w.bar(hotel,M.black,p,q,sill,4.72,-d-.1,-d+.08,"tu");w.bar(hotel,M.black,o.a,o.b,sill,sill+.08,-d-.1,-d+.08,"eu");
    for(const x of [-.5,.5])w.bar(hotel,M.black,t+x-.03,t+x+.03,5.35,SPRING+R*.86,-d,-d+.05,"tu");
    const f=std(fascia,.5,.1);w.bar(hotel,fascia==="#1b1918"?M.black:(bay[fascia]??=f),t-R-.12,t+R+.12,4.66,5.42,-d,.26);
    if(ring)fan(w,t,SPRING,R+.02,R+.85,.09,15);inst(hotel,keystone,M.trim,w.at(t,7.05,.08),w.turn,[.92,1,1]);
    if(sill>1){w.bar(hotel,M.trim,t-R-.1,t+R+.1,sill-.16,sill,0,.24);w.bar(hotel,M.trim,t-1.35,t+1.35,.62,sill-.5,0,.1);w.pane(hotel,flute,t-1.2,t+1.2,sill-.5,sill-.22,.15,[[0,0],[7,0],[7,1],[0,1]]);w.bar(hotel,M.trim,t-1.3,t+1.3,sill-.54,sill-.2,0,.12);}
    return {t,o};
  };
  const base=(w,a,b,gaps)=>{let t=a;for(const [p,q] of [...gaps.sort((i,j)=>i[0]-j[0]),[b,b]]){if(p>t){w.bar(hotel,M.trim,t,p,0,.52,0,.16,"u");w.bar(hotel,M.trim,t,p,.52,.6,0,.1,"u");}t=Math.max(t,q);}};
  // a door under an arch with a dark metal canopy on two legs; the floor inside is GF above the street
  const doorway=(w,c,{out=4.1,half=3.05,text=true,legs=true,steps=5}={})=>{
    const t=w.of(c),o={a:t-R,b:t+R,y0:.02,y1:SPRING+R,arch:true},d=1.5;jambs(w,hotel,M.trim,o,.5);lunette(w,hotel,M.dim,t,SPRING,R,-.45);w.pane(hotel,M.dim,o.a,o.b,4.6,SPRING,-.45);
    for(const [p,q,m] of [[o.a,o.a,1],[o.b,o.b,-1]])face(hotel,M.dark,m>0?[w.at(p,0,-.5),w.at(p,0,-3),w.at(p,4.6,-3),w.at(p,4.6,-.5)]:[w.at(p,0,-3),w.at(p,0,-.5),w.at(p,4.6,-.5),w.at(p,4.6,-3)]);
    w.pane(hotel,louvre,o.a,o.b,3.95,4.62,-.35,[[0,0],[1,0],[1,1],[0,1]]);w.pane(hotel,hallGlass,o.a,o.b,.1,3.95,-3);
    for(let i=0;i<steps;i++)w.bar(hotel,marble,o.a,o.b,i*GF/steps,(i+1)*GF/steps,-3,-.5-i*.3,"eu");
    for(const x of [-1.44,-.55,.55,1.44])w.bar(hotel,M.bronze,t+x-.04,t+x+.04,.1,3.95,-2.4,-2.3,"tu");for(const y of [GF+.05,3.1])w.bar(hotel,M.bronze,o.a,o.b,y,y+.08,-2.4,-2.3,"e");w.pane(hotel,clear,o.a,o.b,GF,3.95,-2.35);
    for(const s of [-1,1])w.bar(hotel,gold,t+s*.42-.02,t+s*.42+.02,1.6,2.9,-2.3,-2.22,"");
    if(out){w.bar(hotel,metal,t-half,t+half,4.62,5.36,0,out);w.bar(hotel,lip,t-half-.06,t+half+.06,5.36,5.5,0,out+.06);w.bar(hotel,lip,t-half-.03,t+half+.03,4.6,4.7,0,out+.03);for(let i=0;i<half*2/.12;i++)w.bar(hotel,M.black,t-half+.05+i*.12,t-half+.1+i*.12,5.37,5.47,out+.06,out+.075,"etu");
      if(legs)for(const s of [-1,1]){w.bar(hotel,metal,t+s*2.3-.3,t+s*2.3+.3,0,4.62,out*.52,out*.56,"tu");w.bar(hotel,metal,t+s*2.55-.05,t+s*2.55+.05,0,4.62,out*.52,out*.86,"tu");}
      for(const x of [-1.8,0,1.8])inst(hotel,box,lamp,w.at(t+x,4.61,out*.5),w.turn,[.14,.03,.14]);
      if(text)["THE PENINSULA","ARCADE"].forEach((s,i)=>letters({text:s,font:SER,weight:400,at:w.at(t,5.12-.27*i,out+.01),turn:w.turn,height:.19,width:i?.95:1.75,depth:.03,off:.015,colour:TF}));}
    inst(hotel,keystone,M.trim,w.at(t,7.05,.08),w.turn,[.92,1,1]);fan(w,t,SPRING,R+.02,R+.85,.09,15);return [o.a,o.b];
  };
  const name=(w,c,text,look,out=.27,y=5.04)=>letters({text,at:w.at(w.of(c),y,out),turn:w.turn,...look});

  // ---- four sides
  const LV="#241a18";
  const side=(n,make)=>{const w=W[n],o=(ARCH[n]??[]).map(c=>({a:w.of(c)-R,b:w.of(c)+R,y0:SILL,y1:SPRING+R,arch:true})),d=(DOOR[n]??[]).map(c=>({a:w.of(c)-R,b:w.of(c)+R,y0:.02,y1:SPRING+R,arch:true}));make(w,[...o,...d]);return w;};
  side("pavE",(w,h)=>{const t=w.of(27.2);w.holed(hotel,M.low,0,w.L,0,8.55,h);bay(w,27.2,{what:"poster",fascia:"#4a2a1d"});bay(w,38.2,{what:"mesh",fascia:LV});doorway(w,32.8);base(w,0,w.L,[[w.of(31.3),w.of(34.3)]]);
    name(w,38.2,"LOUIS VUITTON",{font:FUT,weight:500,height:.25,width:2.45,depth:.03,off:.02,colour:"#d9cfc0"});});
  side("pavW",(w,h)=>{w.holed(hotel,M.low,0,w.L,0,8.55,h);bay(w,-38);bay(w,-27);doorway(w,-32.6);base(w,0,w.L,[[w.of(-34.1),w.of(-31.1)]]);});
  // the flat-fronted middle of the two long sides: fluted pilasters, small windows above, glass below
  const middle=(w,a,b,posts,door,out)=>{
    const D=.25,H=7.15;w.pane(hotel,M.trim,a,b,0,1,-D);w.pane(hotel,M.trim,a,b,3.95,5.6,-D);w.bar(hotel,M.trim,a,b,H,7.5,-D,.3,"e");
    const P=[a,...posts,b];for(let i=0;i<P.length;i++){const t=Math.min(b-.34,Math.max(a+.34,P[i]));w.bar(hotel,M.trim,t-.34,t+.34,.6,H-.4,-D,.16,"tuf");w.pane(hotel,flute,t-.34,t+.34,.6,H-.4,.16,[[0,0],[1,0],[1,1],[0,1]]);w.bar(hotel,M.trim,t-.4,t+.4,0,.6,-D,.22,"u");w.bar(hotel,M.trim,t-.42,t+.42,H-.4,H-.1,-D,.25);}
    for(let i=0;i<P.length-1;i++){const p=P[i]+(i?.34:.68),q=P[i+1]-(i<P.length-2?.34:.68),o={a:p,b:q,y0:5.6,y1:H};glaze(w,hotel,{...o},{d:D+.12,f:.07,v:q-p>2?[.33,.67]:[.5],h:[.55]});
      if(door.includes(i)){w.pane(hotel,hallGlass,p,q,.05,3.95,-D-1.4);for(const [x,s] of [[p,1],[q,-1]])face(hotel,M.dark,s>0?[w.at(x,0,-D),w.at(x,0,-D-1.4),w.at(x,3.95,-D-1.4),w.at(x,3.95,-D)]:[w.at(x,0,-D-1.4),w.at(x,0,-D),w.at(x,3.95,-D),w.at(x,3.95,-D-1.4)]);w.bar(hotel,marble,p,q,0,.18,-D-1.4,-D+.05,"eu");for(const x of [p+.05,(p+q)/2,q-.05])w.bar(hotel,M.bronze,x-.04,x+.04,.18,3.95,-D-1.2,-D-1.1,"tu");}
      else{const o={a:p,b:q,y0:.75,y1:3.95};glaze(w,hotel,o,{d:D+.1,glass:shopGlass,frame:M.black,f:.08,v:q-p>2.4?[.5]:[]});w.bar(hotel,M.black,p-.05,q+.05,4.1,4.95,-D,.1);}}
    if(door.length){const p=P[door[0]]-.1,q=P[door[door.length-1]+1]+.1;w.bar(hotel,metal,p,q,4.35,5.35,-D,out);w.bar(hotel,lip,p-.05,q+.05,5.35,5.55,-D,out+.05);for(let x=p+.8;x<q;x+=1.6)inst(hotel,box,lamp,w.at(x,4.34,out*.5),w.turn,[.14,.03,.14]);}
  };
  side("east",(w,h)=>{const a=w.of(6.6),b=w.of(-13.6);w.holed(hotel,M.low,0,w.L,0,8.55,[...h,{a,b,y0:0,y1:7.5}]);jambs(w,hotel,M.trim,{a,b,y0:0,y1:7.5},.25);middle(w,a,b,[3.1,6.2,9.3,12.8,16.4].map(t=>a+t),[0,1,2],1.9);for(const c of ARCH.east)bay(w,c,c>14?{what:"mesh",fascia:LV}:c<-20?{what:"roller"}:{});base(w,0,a,[]);base(w,b,w.L,[]);});
  side("west",(w,h)=>{const a=w.of(-6),b=w.of(7.5);w.holed(hotel,M.low,0,w.L,0,8.55,[...h,{a,b,y0:0,y1:7.5}]);jambs(w,hotel,M.trim,{a,b,y0:0,y1:7.5},.25);middle(w,a,b,[3.2,6.75,10.3].map(t=>a+t),[1],1.5);for(const c of ARCH.west)bay(w,c);base(w,0,a,[]);base(w,b,w.L,[]);});

  // ---- Middle Road: shops at both ends, louvred openings, two ramps, the way in to the office tower
  {const w=W.backLow,t=c=>w.of(c),hole=(p,q,y0,y1,more={})=>({a:t(p),b:t(q),y0,y1,...more}),G=[["n",23.5,21.1],["l",20.15,18.75],["l",17.6,16.1],["l",15.3,13.7],["r",13,9.7],["r",-11.2,-14.6],["l",-15.6,-17.2],["l",-18.7,-20.2]].map(([kind,p,q])=>hole(p,q,kind==="l"?.75:.05,kind==="r"?4.2:4.55,{kind}));
    const L=[18.7,13.5,8,-9.5,-14.6,-19.6].map(c=>({a:t(c)-1.35,b:t(c)+1.35,y0:9.7,y1:12.95})),mid=hole(4,-6.3,9.55,13.1),A=[...ARCH.northE,...ARCH.northW].map(c=>({a:t(c)-R,b:t(c)+R,y0:SILL,y1:SPRING+R,arch:true})),Dn=[...DOOR.northE,...DOOR.northW].map(c=>({a:t(c)-R,b:t(c)+R,y0:.02,y1:SPRING+R,arch:true})),lob=hole(5.3,-5.5,.05,8.5);
    w.holed(hotel,M.low,0,w.L,0,8.55,[...G,...A,...Dn,lob]);w.holed(hotel,M.wall,t(23.75),t(-23.78),8.55,14.2,[...L,mid]);
    for(const o of G){const d=o.kind==="r"?6:.4;jambs(w,hotel,o.kind==="r"?M.dark:M.trim,o,d);w.pane(hotel,o.kind==="l"?shopGlass:M.black,o.a,o.b,o.y0,o.kind==="l"?2.6:o.y1,-d);if(o.kind!=="r"){w.pane(hotel,louvre,o.a,o.b,o.kind==="n"?3:2.6,o.y1,-.16,[[0,0],[1,0],[1,1.6],[0,1.6]]);w.bar(hotel,M.trim,o.a-.1,o.b+.1,2.52,2.64,-.4,.08);}else{w.bar(hotel,M.black,o.a,o.b,3.7,4.2,-.6,-.5,"e");inst(hotel,box,opal,w.at((o.a+o.b)/2,4.1,-2.5),w.turn,[1.2,.05,.12]);}}
    for(const o of L){casing(w,hotel,o.a,o.b,o.y0,o.y1,1);jambs(w,hotel,M.trim,o,.4);w.pane(hotel,M.black,o.a,o.b,o.y0,o.y1,-.4);for(let i=0;i<13;i++){const y=o.y0+.12+i*.245;face(hotel,M.trim,[w.at(o.a+.08,y,-.12),w.at(o.b-.08,y,-.12),w.at(o.b-.08,y+.13,-.3),w.at(o.a+.08,y+.13,-.3)]);w.bar(hotel,M.trim,o.a+.08,o.b-.08,y-.03,y,-.16,-.11,"e");}for(const p of [0,.5,1])w.bar(hotel,M.trim,o.a+(o.b-o.a-.09)*p,o.a+(o.b-o.a-.09)*p+.09,o.y0,o.y1,-.35,-.08,"tu");}
    glaze(w,hotel,mid,{d:.5,f:.09,v:[.18,.42,.58,.82]});for(const p of [.02,.16,.44,.56,.84,.98])inst(hotel,column,M.trim,w.at(mid.a+(mid.b-mid.a)*p,9.55,-.12),w.turn,[1.1,3.55,1]);for(const [p,q] of [[.04,.14],[.46,.54],[.86,.96]])w.pane(hotel,louvre,mid.a+(mid.b-mid.a)*p,mid.a+(mid.b-mid.a)*q,9.6,13.05,-.3,[[0,0],[1,0],[1,3],[0,3]]);
    w.bar(hotel,M.key,t(23.75),t(-23.78),13.4,13.95,0,.06,"etu");w.bar(hotel,M.trim,t(23.75),t(-23.78),13.95,14.25,0,.42);
    {const p=t(23.75),q=t(-23.78),n=15,s=(q-p)/n;for(let i=0;i<n;i++)balustrade(w,hotel,p+i*s+.3,p+(i+1)*s-.3,14.25,1.05,.12,.26);for(let i=0;i<=n;i++)w.bar(hotel,M.trim,Math.max(p,p+i*s-.32),Math.min(q,p+i*s+.32),14.25,15.36,-.08,.3,"u");}
    flat(hotel,M.slate,[[23.75,N],[-23.78,N],[-23.78,-30.86],[23.75,-30.86]],14.22);
    for(const [c,o] of [[38.1,{what:"roller"}],[26.9,{what:"roller"}],[-27,{what:"poster"}],[-38.2,{}]])bay(w,c,o);const CH={font:FUT,weight:700,height:.3,width:1.85,depth:.07,off:.03,colour:"#b3a58c"};name(w,38.1,"CHANEL",CH);name(w,26.9,"CHANEL",CH);name(w,-27,"VERTU",{font:FUT,weight:500,height:.22,width:1.35,depth:.03,off:.01,colour:"#e8e6df"});
    doorway(w,32.5,{out:1.6,half:2.6});doorway(w,-33.1,{out:1.6,half:2.4,text:false});base(w,0,w.L,[...G.filter(o=>o.kind!=="l"),...Dn].map(o=>[o.a,o.b]).concat([[t(9.7),t(-10.1)]]));
    // the gate of the office tower: two piers with a slot, a flat arch of louvres, a dentilled stone shelf, a dark canopy
    const f=.93;for(const [p,q] of [[9.2,5.3],[-5.5,-9.6]]){const a=t(p),b=t(q),m=(a+b)/2;for(const [i,j] of [[a,m-.32],[m+.32,b]])w.bar(hotel,M.low,i,j,0,8.95,0,f,"tu");w.bar(hotel,M.low,m-.32,m+.32,0,1.3,0,f,"eu");w.bar(hotel,M.low,m-.32,m+.32,7.9,8.95,0,f,"et");w.pane(hotel,M.dark,m-.32,m+.32,1.3,7.9,.35);w.bar(hotel,M.trim,a-.06,b+.06,0,.55,0,f+.12,"u");}
    w.bar(hotel,M.trim,t(9.35),t(-9.75),8.95,9.35,0,f+.12);w.bar(hotel,M.trim,t(9.6),t(-10),9.35,9.62,0,f+.55);w.bar(hotel,M.trim,t(9.7),t(-10.1),9.62,9.95,0,f+.75);for(let i=0;i<22;i++){const x=t(9.2)+i*(t(-9.6)-t(9.2))/21;w.bar(hotel,M.trim,x-.12,x+.12,9.12,9.34,f+.1,f+.42,"t");}
    const m=t(-.1),r=5.4,rise=2.2,Y=x=>5.6+rise*Math.sqrt(Math.max(0,1-(x/r)**2)),K=20;for(let i=0;i<K;i++){const a=-r+2*r*i/K,b=-r+2*r*(i+1)/K;face(hotel,M.trim,[w.at(m+a,Y(a),f-.05),w.at(m+b,Y(b),f-.05),w.at(m+b,8.95,f-.05),w.at(m+a,8.95,f-.05)]);face(hotel,M.trim,[w.at(m+a,Y(a),.2),w.at(m+b,Y(b),.2),w.at(m+b,Y(b),f+.03),w.at(m+a,Y(a),f+.03)]);face(hotel,M.trim,[w.at(m+a,Y(a),f+.03),w.at(m+b,Y(b),f+.03),w.at(m+b,Y(b)+.28,f+.03),w.at(m+a,Y(a)+.28,f+.03)]);face(hotel,louvre,[w.at(m+a,5,.4),w.at(m+b,5,.4),w.at(m+b,Y(b),.4),w.at(m+a,Y(a),.4)],[[0,0],[1,0],[1,(Y(b)-5)/.9],[0,(Y(a)-5)/.9]]);}
    w.bar(hotel,metal,m-5.9,m+5.9,4.3,4.95,.2,3.1);w.bar(hotel,lip,m-5.95,m+5.95,4.95,5.05,.2,3.15);for(const x of [-2.6,2.6])for(const y of [0])face(hotel,M.steel,[w.at(m+x-.03,5,2.6),w.at(m+x+.03,5,2.6),w.at(m+x+.03,6.6,.45),w.at(m+x-.03,6.6,.45)]);
    letters({text:"THE PENINSULA OFFICE TOWER",font:SER,weight:400,at:w.at(m,4.62,3.12),turn:w.turn,height:.3,width:5.6,depth:.04,off:.02,colour:"#d8d2c4"});
    const e={a:lob.a,b:lob.b,y0:.05,y1:4.3};jambs(w,hotel,M.trim,lob,.9);w.pane(hotel,hallGlass,lob.a,lob.b,.05,4.3,-.9);w.pane(hotel,M.trim,lob.a,lob.b,4.3,8.5,-.6);for(let i=1;i<8;i++){const x=lob.a+(lob.b-lob.a)*i/8;w.bar(hotel,M.bronze,x-.04,x+.04,.05,4.3,-.9,-.8,"tu");}w.bar(hotel,M.bronze,lob.a,lob.b,2.7,2.8,-.9,-.8,"e");
  }

  // ---- the verandah: ground floor, first floor and its balconies, drawn once and mirrored
  const lantern=merge([[(()=>{const g=new T.CylinderGeometry(.24,.15,.72,4,1);g.rotateY(PI/4);return g;})()],[box,0,.42,0,.4,.1,.4],[box,0,-.4,0,.2,.08,.2],[box,0,0,-.2,.12,.5,.16]]),paneLamp=(()=>{const g=new T.CylinderGeometry(.235,.15,.56,4,1,true);g.rotateY(PI/4);return g;})();
  const lanterns=(w,t)=>{inst(court,lantern,M.black,w.at(t,4.75,.32),w.turn);inst(court,paneLamp,lamp,w.at(t,4.76,.32),w.turn,[1.03,1,1.03]);};
  const sill=(w,g,a,b)=>{w.bar(g,M.trim,a,b,8.55,9.72,-.1,.3,"u");w.bar(g,M.trim,a+.25,b-.25,8.8,9.45,.3,.34);w.bar(g,M.trim,a-.02,b+.02,9.72,9.86,-.1,.4);};
  const upstairs=(w,posts,parapets)=>{w.pane(court,cafe,0,w.L,8.56,12.05,-.12);for(const t of posts)w.bar(court,M.trim,t-.13,t+.13,8.55,12.05,-.14,.1,"tu");w.bar(court,M.trim,0,w.L,11.92,12.08,-.12,.12,"e");for(let i=0;i<posts.length-1;i++){const a=posts[i]+.13,b=posts[i+1]-.13;w.pane(court,blind,a,b,11.25,11.95,-.05,[[0,0],[Math.round((b-a)/.52)||1,0],[Math.round((b-a)/.52)||1,1],[0,1]]);w.bar(court,M.bronze,a,b,9.86,9.92,-.12,-.05,"e");}for(const [a,b] of parapets)sill(w,court,a,b);};
  both(MID,s=>{
    const w=wall([MID,VZ],[VX,VZ]),v=wall([VX,VZ],[VX,VS]),e=wall([VX,VS],[IE,VS]),T0=c=>c-MID;
    const door={a:T0(1.55),b:T0(4.55),y0:GF,y1:5.18},A=[9.28,15.15].map(c=>({a:T0(c)-1.42,b:T0(c)+1.42,y0:GF,y1:6.45,arch:true}));
    w.holed(court,M.low,0,w.L,0,8.55,[door,...A]);jambs(w,court,M.trim,door,.5);for(const o of A){jambs(w,court,M.trim,o,.45);w.pane(court,clear,o.a,o.b,o.y0,o.y1-1.42,-.4);lunette(w,court,clear,(o.a+o.b)/2,o.y1-1.42,1.42,-.4);w.bar(court,M.bronze,o.a,o.b,o.y1-1.5,o.y1-1.4,-.42,-.34,"e");w.bar(court,M.bronze,o.a,o.b,o.y0,o.y0+.5,-.42,-.32,"eu");for(const [p,q] of [[o.a,o.a+.09],[o.b-.09,o.b]])w.bar(court,M.bronze,p,q,o.y0,o.y1-1.42,-.42,-.32,"tu");fan(w,(o.a+o.b)/2,o.y1-1.42,1.44,2.1,.08,15,court);}
    for(const x of [door.a+.05,door.a+.75,door.b-.75,door.b-.05])w.bar(court,M.bronze,x-.045,x+.045,GF,door.y1,-.5,-.38,"tu");w.bar(court,M.bronze,door.a,door.b,3.75,3.87,-.5,-.38,"e");w.pane(court,clear,door.a,door.a+.75,GF,door.y1,-.45);w.pane(court,clear,door.b-.75,door.b,GF,door.y1,-.45);w.pane(court,clear,door.a+.75,door.b-.75,3.87,door.y1,-.45);for(const x of [door.a+.85,door.b-.85])w.bar(court,gold,x-.02,x+.02,GF+.6,GF+1.9,-.42,-.36,"");
    base(w,T0(5),w.L,A.map(o=>[o.a,o.b]));lanterns(w,T0(12.2));
    const H=[16,22.4,28.85].map(c=>({c,a:v.of(c)-1.42,b:v.of(c)+1.42,y0:2.1,y1:6.6,arch:true}));v.holed(court,M.low,0,v.L,0,8.55,H);
    for(const o of H){const t=(o.a+o.b)/2;jambs(v,court,M.trim,o,.4);v.pane(court,shopGlass,o.a,o.b,2.1,5.18,-.4);lunette(v,court,M.black,t,5.18,1.42,-.4);for(const [p,q] of [[o.a,o.a+.1],[o.b-.1,o.b]])v.bar(court,M.black,p,q,2.1,5.2,-.4,-.3,"tu");v.bar(court,M.trim,o.a-.12,o.b+.12,1.94,2.1,0,.18);fan(v,t,5.18,1.44,2.05,.08,15,court);
      // the hood: a quarter of a ball on a hoop, its seams running from end to end, and a straight edge below
      const r=1.72,K=8,J=14,P=(i,j)=>{const a=PI*j/J,q=PI/2*i/K;return v.at(t-r*Math.cos(a),4.66+(1.98)*Math.sin(a)*Math.sin(q),.04+1.62*Math.sin(a)*Math.cos(q));};for(let i=0;i<K;i++)for(let j=0;j<J;j++)face(court,i%2?M.teal:M.teal2,[P(i,j),P(i,j+1),P(i+1,j+1),P(i+1,j)]);
      const E=Array.from({length:J+1},(_,j)=>P(0,j));strip(court,M.teal,E.map(p=>[p[0],4.2,p[2]]),E);strip(court,white,E.map(p=>[p[0],4.25,p[2]]).map((p,j)=>{const a=PI*j/J,n=v.n;return [p[0]+n[0]*.012,p[1],p[2]+n[1]*.012];}),E.map(p=>[p[0]+v.n[0]*.012,4.28,p[2]+v.n[1]*.012]));}
    for(const c of [19.8,26,31.6])lanterns(v,v.of(c));base(v,0,v.L,[]);
    const eh={a:e.of(21.3)-1.4,b:e.of(21.3)+1.4,y0:SILL,y1:6.45,arch:true};e.holed(court,M.low,0,e.L,0,8.55,[eh]);jambs(e,court,M.trim,eh,.4);e.pane(court,s>0?view:shopGlass,eh.a+.1,eh.b-.1,2.15,4.7,-.38,s>0?[[0,0],[1,0],[1,1],[0,1]]:undefined);lunette(e,court,M.dim,eh.a+1.4,5.05,1.4,-.38);e.pane(court,M.dim,eh.a,eh.b,4.7,5.05,-.38);for(const [p,q] of [[eh.a,eh.a+.12],[eh.b-.12,eh.b]])e.bar(court,M.black,p,q,SILL,4.75,-.45,-.3,"tu");e.bar(court,M.black,eh.a,eh.b,SILL,SILL+.08,-.45,-.3,"e");e.bar(court,s>0?M.brown:M.black,eh.a-.08,eh.b+.08,4.66,5.35,-.38,.24);fan(e,eh.a+1.4,5.05,1.42,2,.08,15,court);base(e,0,e.L,[]);const step=wall([IE,VS],[IE,S]);step.pane(court,M.low,0,step.L,0,8.55);step.pane(court,M.wall,0,step.L,8.55,14.85);face(hotel,M.dark,[[VX,.03,VS-.1],[X1-.2,.03,VS-.1],[X1-.2,.03,-30.5],[VX,.03,-30.5]]);
    // first floor
    upstairs(w,[0,2.05,4.5,6.65,9.1,10.55,13.5,w.L-.1].map(x=>x),[[4.5,6.5],[9.1,10.6]]);sill(w,court,6.5,9.1);upstairs(v,[.1,2.2,4.3,6.4,8.6,10.9,13.1,15.3,17.4,v.L-.13],[[4.3,6.4],[8.6,10.9],[13.1,15.3],[17.3,v.L]]);sill(v,court,6.4,8.6);sill(v,court,10.9,13.1);sill(v,court,15.3,17.4);upstairs(e,[.13,2.6,e.L-.4],[[0,1.2],[2.6,e.L]]);sill(e,court,1.2,2.6);
    // the floor edge swells out under the balconies, in the middle and in the corners
    const K=[[MID,14.62],[2.2,14.5],[3.6,14.1],[4.5,13.75],[13.6,13.75],...arc(VX+.1,VZ-.1,4,PI*.955,PI*.545,8),[VX-.5,17.6],[VX-.5,VS+.5],[IE,VS+.5]],kk=along(K).map(q=>q/.92),up=(P,y)=>P.map(p=>[p[0],y,p[1]]),off=q=>{const o=K.map(p=>[p[0],p[1]]);return o.map((p,i)=>i<5?[p[0],p[1]-q]:i>=K.length-2&&i===K.length-1?[p[0],p[1]-q]:i===K.length-2?[p[0]+q,p[1]-q]:i<14?[p[0]+q*.7,p[1]-q*.7]:[p[0]+q,p[1]]);};
    strip(court,M.key,up(K,7.98),up(K,8.44),kk);strip(court,M.trim,up(K,8.44),up(K,8.56));flat(court,M.trim,[...K,[IE,VZ],[MID,VZ]],8.56);const I1=off(.22),I2=off(.45);strip(court,M.trim,up(I1,7.86),up(K,7.98));strip(court,M.trim,up(I1,7.6),up(I1,7.86));strip(court,M.trim,up(I2,7.4),up(I1,7.6));
    round(court,K.slice(0,4).concat([[4.5,13.78]]).map(([x,z])=>[x,z-.2]),8.56,1.2,s>0);round(court,K.slice(5,14).map(([x,z])=>[x+.13,z-.13]),8.56,1.2,s>0);
    // white frame of the awning
    for(const x of [5.05,7.4,11.1,13.3])face(court,M.trim,[[x-.03,12.1,VZ],[x+.03,12.1,VZ],[x+.03,12.85,14.1],[x-.03,12.85,14.1]]);
  });
  {const v=wall([2*MID-VX,VS],[2*MID-VX,VZ]),at=(z,y,s,h,w)=>letters({text:s,font:SER,weight:600,at:v.at(v.of(z),y,1.675),turn:v.turn,height:h,width:w,depth:.012,off:.004,colour:"#e6ebe4"});at(28.85,4.43,"STEFANO RICCI",.13,1.15);at(22.4,4.43,"STEFANO RICCI",.13,1.15);at(16,4.47,"JACOB&CO",.13,.82);at(16,4.33,"GENEVE",.06,.36);}
  // carved door gods between the two doors, in gilt wood on glass
  {const w=wall([-.62,VZ+.02],[.82,VZ+.02]),g=pic(256,700,(c,w,h)=>{c.fillStyle="#c8c4b4";c.fillRect(0,0,w,h);const q=hk.rng(77);for(const s of [0,1])for(let i=0;i<190;i++){const y=h*(.06+.9*q()),r=w*(.03+.05*q()),x=w*(s?.52+.42*q():.06+.42*q());c.strokeStyle=i%4?"#7a4a22":"#c08a3c";c.lineWidth=2.5+4*q();c.beginPath();c.arc(x,y,r,q()*6,q()*6+3.6);c.stroke();}
      for(const s of [.28,.72]){c.fillStyle="#3a2413";c.beginPath();c.arc(w*s,h*.17,w*.075,0,7);c.fill();c.fillStyle=s<.5?"#e9e2d2":"#c98a55";c.beginPath();c.arc(w*s,h*.155,w*.05,0,7);c.fill();c.fillStyle="#5d3819";c.fillRect(w*s-3,h*.03,6,h*.8);c.beginPath();c.arc(w*s,h*.05,w*.05,0,7);c.fill();}},{roughness:.5});
    w.pane(court,g,.1,1.34,1.15,4.95,.02,[[0,0],[1,0],[1,1],[0,1]]);for(const [a,b,y0,y1] of [[0,.1,1.05,5.05],[1.34,1.44,1.05,5.05],[0,1.44,1.05,1.15],[0,1.44,4.95,5.05]])w.bar(court,M.bronze,a,b,y0,y1,0,.07);
    for(const s of [-1,1])for(const y of [2.35,2.85])inst(court,box,gold,[MID+s*5.2,y,VZ+.05],0,[.42,.36,.05]);}

  // ---- the porch: four roof lights, downlights, three posts at each corner; two marble lions under it
  {const x0=-7.55,x1=7.35,z1=20.5,y=5.28;const w=wall([x0,z1],[x1,z1]);for(const v of [w,wall([x1,z1],[x1,VZ]),wall([x0,VZ],[x0,z1])]){v.bar(court,lip,-.05,v.L+.05,6.12,6.3,0,.08);v.bar(court,lip,0,v.L,5.24,5.34,0,.05);for(let i=0;i<v.L/.13;i++)v.bar(court,M.black,i*.13+.02,i*.13+.075,6.14,6.27,.08,.1,"etu");}
    block(court,metal,x0+.1,x1-.1,6.2,6.24,VZ,z1-.1);for(const sx of [-1,1])for(const z of [15,17.7]){block(court,skyPane,-.1+sx*3.3-1.7,-.1+sx*3.3+1.7,y-.03,y-.005,z-.85,z+.85);for(const [a,b,c,d] of [[-1.8,1.8,-.95,-.85],[-1.8,1.8,.85,.95],[-1.8,-1.7,-.85,.85],[1.7,1.8,-.85,.85]])block(court,lip,-.1+sx*3.3+a,-.1+sx*3.3+b,y-.07,y,z+c,z+d);}
    for(const x of [-6.6,-4,-1.4,1.2,3.8,6.4])for(const z of [13.8,16.35,19.6])inst(court,box,lamp,[x,y-.015,z],0,[.16,.03,.16]);
    const post=cyl(.17,.17,14);for(const s of [-1,1])for(const [a,b] of [[0,0],[.44,0],[.22,-.42]])inst(court,post,metal,[-.1+s*(6.5+a),(GF-.1+y)/2,14.75+b],0,[1,y-GF+.1,1]);
    const lion=window.makeHotelLion?.(T);if(lion)for(const s of [-1,1]){const x=-.1+s*6.25,z=16.1;for(const [h0,h1,q] of [[.95,1.2,1.34],[1.2,1.75,1.16],[1.75,1.88,1.26]])block(court,marble,x-q*.5,x+q*.5,h0,h1,z-q*.62,z+q*.62);inst(court,lion,marble,[x,1.88,z],-PI/2+s*.05,1.02);}
    hk.contact?.(court,-.1,GF+.02,17,14.5,7,.5);}

  // ---- the lobby: gilt coffers, white columns, palms, tables. Walk in through either door.
  {const g=court,F0=GF,H=7.35,x0=-16.9,x1=17.1,z0=-3.4,z1=12.75,cream=warm("#cbb894",.16),gilt=warm("#a87a34",.3,.45),brown=warm("#4a2f19",.15),capm=warm("#61421f",.2),wood=std("#4a2f1d",.5),cloth=warm("#a28d6e",.12),linen=warm("#d6ccb9",.14),pink=warm("#d98a93",.2);
    const stoneFloor=pic(512,512,(c,w,h)=>{c.fillStyle="#b39f7e";c.fillRect(0,0,w,h);const q=hk.rng(5);for(let i=0;i<4;i++)for(let j=0;j<4;j++){c.fillStyle=`rgba(${q()>.5?"255,248,230":"140,110,70"},${.05+.09*q()})`;c.fillRect(i*w/4,j*h/4,w/4,h/4);}c.strokeStyle="#8a7450";c.lineWidth=2;for(let i=0;i<=4;i++){c.beginPath();c.moveTo(i*w/4,0);c.lineTo(i*w/4,h);c.moveTo(0,i*h/4);c.lineTo(w,i*h/4);c.stroke();}},{roughness:.22});stoneFloor.emissive=new T.Color("#8a7450");stoneFloor.emissiveIntensity=.12;glow.push([stoneFloor,.12,.35]);
    face(g,stoneFloor,[[x0,F0,z1+.04],[x1,F0,z1+.04],[x1,F0,z0],[x0,F0,z0]],[[0,0],[9,0],[9,5],[0,5]]);
    const pilas=pic(128,256,(c,w,h)=>{c.fillStyle="#d2c09c";c.fillRect(0,0,w,h);c.fillStyle="#a98f5e";c.fillRect(0,h*.2,w,h*.02);c.fillRect(0,h*.02,w,h*.03);c.strokeStyle="#9f8758";c.lineWidth=2;c.strokeRect(w*.14,h*.27,w*.72,h*.6);});pilas.emissive=new T.Color("#b09a6c");pilas.emissiveIntensity=.2;glow.push([pilas,.2,.55]);
    for(const [p,q] of [[[x0,z0],[x1,z0]],[[x1,z0],[x1,z1]],[[x0,z1],[x0,z0]]]){const w=wall(p,q);w.pane(g,pilas,0,w.L,F0,H,0,[[0,0],[w.L/3,0],[w.L/3,1],[0,1]]);}
    {const w=wall([x1,z1-.01],[x0,z1-.01]),o=[];for(const s of [-1,1]){for(const [c,h,y,arch] of [[3.05-MID,1.5,5.18,false],[9.28-MID,1.42,6.45,true],[15.15-MID,1.42,6.45,true]]){const t=w.of(MID+s*c);o.push({a:t-h,b:t+h,y0:F0,y1:y,arch});if(arch)fan(w,t,y-h,h+.02,h+.3,.05,19,g);}}w.holed(g,cream,0,w.L,F0,H,o);}
    // carved beams both ways, panels of gold between
    const lace=pic(128,64,(c,w,h)=>{c.fillStyle="#b98a3e";c.fillRect(0,0,w,h);c.strokeStyle="#5b3a1a";c.lineWidth=5;for(let i=0;i<4;i++){c.beginPath();c.arc(w*(i+.5)/4,h*(i%2?.36:.64),w*.1,0,7);c.stroke();}c.fillStyle="#6b4520";c.fillRect(0,0,w,h*.12);c.fillRect(0,h*.88,w,h*.12);});lace.emissive=new T.Color("#7a5522");lace.emissiveIntensity=.5;glow.push([lace,.5,.8]);
    face(g,gilt,[[x0,H,z0],[x1,H,z0],[x1,H,z1],[x0,H,z1]]);
    const beam=(X0,X1,Z0,Z1,y)=>{for(const p of [[[X0,Z1],[X1,Z1]],[[X1,Z1],[X1,Z0]],[[X1,Z0],[X0,Z0]],[[X0,Z0],[X0,Z1]]]){const w=wall(...p);w.pane(g,lace,0,w.L,y,H,0,[[0,0],[w.L/1.2,0],[w.L/1.2,1],[0,1]]);}face(g,cream,[[X0,y,Z0],[X1,y,Z0],[X1,y,Z1],[X0,y,Z1]]);};
    const CX=[-13.4,-8,-2.6,2.8,8.2,13.6],CZ=[7.6,1.6];for(const z of [...CZ,-3.1])beam(x0,x1,z-.32,z+.32,H-.85);for(const x of CX)for(const [a,b] of [[z0+.6,1.28],[1.92,7.28],[7.92,z1]])beam(x-.28,x+.28,a,b,H-.75);for(let i=0;i<13;i++){const x=x0+1.35+i*2.7;for(const [a,b] of [[1.92,7.28],[7.92,z1]])if(!CX.some(c=>Math.abs(c-x)<.5))beam(x-.13,x+.13,a,b,H-.3);}
    const cap=merge([[box,0,.07,0,1.05,.14,1.05],[box,0,.92,0,1.2,.14,1.2],[cyl(.7,.48,8,false),0,.5,0,1,.7,1],...[0,1,2,3].flatMap(i=>[[new T.SphereGeometry(.17,6,5),.5*Math.cos(i*PI/2+PI/4),.72,.5*Math.sin(i*PI/2+PI/4)],[new T.SphereGeometry(.15,6,5),.52*Math.cos(i*PI/2),.4,.52*Math.sin(i*PI/2),1,1.5,1]])]);
    for(const x of CX)for(const z of CZ){block(g,cream,x-.42,x+.42,F0+.55,H-1.7,z-.42,z+.42,"tu");block(g,cream,x-.55,x+.55,F0,F0+.55,z-.55,z+.55,"u");for(const [a,b,c,d] of [[-.3,-.1,.46,.46],[.1,.3,.46,.46]]){face(g,pilas,[[x+a,F0+.7,z+c],[x+b,F0+.7,z+c],[x+b,H-1.8,z+d],[x+a,H-1.8,z+d]]);}inst(g,cap,capm,[x,H-1.72,z]);}
    // chandeliers of ten globes
    const ring=new T.TorusGeometry(.55,.035,5,18);ring.rotateX(PI/2);const globe=new T.SphereGeometry(.11,8,6),rod=cyl(.02,.02,5),stem=lathe([[.02,0],[.13,.1],[.05,.25],[.15,.42],[.04,.6],[.03,.9]],8);
    for(const x of [-10.7,-5.3,.1,5.5,10.9])for(const z of [10.2,4.6]){const y=4.7;inst(g,ring,brown,[x,y,z]);inst(g,stem,brown,[x,y-.25,z]);inst(g,rod,brown,[x,(y+H)/2+.3,z],0,[1,H-y-.6,1]);for(let i=0;i<8;i++){const a=i*PI/4;inst(g,globe,opal,[x+.62*Math.cos(a),y+.16,z+.62*Math.sin(a)]);if(i<4)inst(g,box,brown,[x,y,z],a,[1.1,.03,.03]);}}
    // tables laid for tea on the two sides, the way through left open
    const leg=cyl(.04,.04,6),chair=merge([[box,0,.42,0,.58,.12,.56],[box,0,.78,-.25,.56,.66,.09],[box,-.28,.6,.02,.07,.07,.5],[box,.28,.6,.02,.07,.07,.5]]),feet=merge([-1,1].flatMap(a=>[-1,1].map(b=>[box,a*.24,.19,b*.23,.05,.38,.05])));
    for(const [x,z] of [[-14.6,10.6],[-11.2,10.4],[-7.2,10.7],[-14.8,5],[-10.8,4.4],[-6,4.6],[7.4,10.7],[11.3,10.4],[14.8,10.6],[6.4,4.6],[11,4.4],[15,5]]){block(g,linen,x-.5,x+.5,F0+.68,F0+.76,z-.5,z+.5);inst(g,leg,wood,[x,F0+.34,z],0,[1.4,.68,1.4]);inst(g,box,wood,[x,F0+.04,z],.5,[.5,.05,.5]);for(let i=0;i<4;i++){const a=i*PI/2+.18,p=[x+.95*Math.sin(a),F0,z+.95*Math.cos(a)];inst(g,chair,cloth,p,a+PI);inst(g,feet,wood,p,a+PI);}for(const [a,b,q] of [[-.2,.15,.11],[.22,-.12,.09]])inst(g,globe,white,[x+a,F0+.78,z+b],0,[q/.11,.35,q/.11]);}
    // carpeted stairs at the back, a round table with flowers in the middle
    for(let i=0;i<9;i++)block(g,i%2?capm:brown,-2.4,2.6,F0,F0+.17*(i+1),z0,z0+.3*(9-i),"u");for(const s of [-2.55,2.75])block(g,gilt,s-.05,s+.05,F0+1,F0+1.08+1.2,z0,z0+.1);
    inst(g,cyl(.7,.7,20,false),linen,[MID,F0+.78,6],0,[1,.05,1]);inst(g,cyl(.2,.32,12),wood,[MID,F0+.38,6],0,[1,.76,1]);const vase=lathe([[.12,0],[.2,.25],[.1,.55],[.16,.7]],10);inst(g,vase,white,[MID,F0+.8,6]);for(let i=0;i<26;i++){const a=i*2.4,r=.36*Math.sqrt(i/26);inst(g,globe,i%3?linen:pink,[MID+r*Math.cos(a),F0+1.78+.22*(1-i/26),6+r*Math.sin(a)],0,.9);}
  }

  // ---- the forecourt. Water jets and small trees come from shared parts.
  {const lift=z=>z<20.5?GF-.06:z<33.4?GF-.06-(z-20.5)/12.9*.62:Math.max(.03,.37-(z-33.4)*.075);
    const Z=[VZ-.05,20.5,33.4,37.9];for(let i=0;i<3;i++)face(ground,M.pave,[[i<2?-VX:-24.5,lift(Z[i+1]),Z[i+1]],[i<2?VX+.15:24.7,lift(Z[i+1]),Z[i+1]],[i<2?VX+.15:24.7,lift(Z[i]),Z[i]],[i<2?-VX:-24.5,lift(Z[i]),Z[i]]]);
    // the landing under the porch in pale granite
    block(ground,marble,-5.1,5,GF-.1,GF,VZ,18.9,"u");
    // basin: a wide rim of black polished stone, foam and jets
    const jet=std("#eef4f5",.6,0,{transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false}),water=std("#5f7a80",.08,.2),black=std("#15171a",.12,.3),X=6.4,Z0=24.9,Z1=29.5;
    for(const [a,b,c,d] of [[-X,X,Z1-.75,Z1],[-X,X,Z0,Z0+.75],[-X,-X+.75,Z0+.75,Z1-.75],[X-.75,X,Z0+.75,Z1-.75]]){block(ground,black,MID+a,MID+b,1.02,1.16,c,d);block(ground,black,MID+a+.25*(a===-X?1:0),MID+b-.25*(b===X?1:0),.3,1.02,c+(c===Z0?.25:0),d-(d===Z1?.25:0),"tu");}
    flat(ground,water,[[MID-X+.7,Z0+.7],[MID+X-.7,Z0+.7],[MID+X-.7,Z1-.7],[MID-X+.7,Z1-.7]],1.1);
    const q=hk.rng(41),q0=q,drop=new T.IcosahedronGeometry(.09,0),plume=lathe([[.5,0],[.44,.2],[.38,.45],[.3,.7],[.16,.9],[.02,1]],10);jet.map=hk.canvas(64,128,(c,w,h)=>{c.clearRect(0,0,w,h);for(let i=0;i<420;i++){const y=q()*h;c.fillStyle=`rgba(255,255,255,${.12+.5*q()})`;c.fillRect(q()*w,y,1+q()*2,3+q()*11);}});jet.map.wrapS=T.RepeatWrapping;jet.opacity=.95;
    for(let i=0;i<9;i++){const a=i*.7,s=i?.3+.35*q():.62;inst(ground,plume,jet,[MID+.3+(i?.55:0)*Math.cos(a),1.1,27.2+(i?.5:0)*Math.sin(a)],a,[s,i?1.6+1.2*q():3.3,s]);}
    for(let i=0;i<330;i++){const a=q()*7,h=q(),r=.95*Math.sqrt(q())*(1.25-h);inst(ground,drop,jet,[MID+.3+r*Math.cos(a),1.15+h*3.3,27.2+r*Math.sin(a)],a,[.18+.3*q(),.3+.6*q(),.18+.3*q()]);}for(let i=0;i<70;i++){const a=q()*7,r=1+q()*1.2;inst(ground,drop,jet,[MID+.3+r*Math.cos(a)*1.6,1.12,27.2+r*Math.sin(a)*.8],a,[2.2,.18,1.6]);}
    // planters along both wings and before the arches of the front, white urns with clipped balls
    const green=window.HK_PROPS.grove({group:ground,seed:"peninsula"}),pots=window.HK_PROPS.garden({group:ground,seed:"peninsula"}),urn=lathe([[.12,0],[.2,.05],[.1,.16],[.2,.32],[.34,.62],[.38,.72],[.3,.7]],12);
    const sph=new T.SphereGeometry(1,10,8);
    const clipped=(x0,x1,z0,z1,y0,y1,pale=.95,n=62)=>{block(ground,M.hedge,x0+.04,x1-.04,y0,y1-.04,z0+.04,z1-.04,"u");const put=(area,at,v)=>{for(let i=0;i<area*n;i++)pots.clip(at(q0(),q0()),v,.27,pale*(.8+.35*q0()),q0,.9);},V=(...a)=>new T.Vector3(...a),h=y1-y0;
      put((x1-x0)*(z1-z0),(a,b)=>V(x0+a*(x1-x0),y1,z0+b*(z1-z0)),V(0,1,0));for(const [z,s] of [[z1,1],[z0,-1]])put((x1-x0)*h,(a,b)=>V(x0+a*(x1-x0),y0+b*h,z),V(0,0,s));for(const [x,s] of [[x1,1],[x0,-1]])put((z1-z0)*h,(a,b)=>V(x,y0+b*h,z0+a*(z1-z0)),V(s,0,0));};
    for(const s of [-1,1]){const xw=s>0?VX:2*MID-VX,a=Math.min(xw-s*.02,xw-s*1.5),b=Math.max(xw-s*.02,xw-s*1.5);const end=s>0?23.6:31.6;block(ground,white,a,b,.3,1.45,17.6,end,"u");block(ground,M.trim,a-.05,b+.05,1.45,1.55,17.55,end+.05);for(const [p,r] of s>0?[[18.2,20.9]]:[[18.2,20.9],[23.9,27.3]])clipped(xw-.5-s*.75,xw+.5-s*.75,p,r,1.52,2.0,.75);for(const z of s>0?[19.8]:[19.8,26]){inst(ground,urn,white,[xw-s*.75,1.55,z]);for(let i=0;i<150;i++){const h=1-2*(i+.5)/150,a=i*2.399,q=Math.sqrt(1-h*h),n=[q*Math.cos(a),h,q*Math.sin(a)];pots.clip(new T.Vector3(xw-s*.75+n[0]*.42,2.55+n[1]*.42,z+n[2]*.42),new T.Vector3(...n),.16,.95,q0,.4);}inst(ground,sph,M.hedge,[xw-s*.75,2.55,z],0,.38);}
      for(const [p,r] of [[MID+s*7.9,MID+s*13.4]]){block(ground,white,Math.min(p,r),Math.max(p,r),.95,1.6,VZ+.15,VZ+1.25,"u");clipped(Math.min(p,r)+.1,Math.max(p,r)-.1,VZ+.25,VZ+1.15,1.58,2.0,.75);}
      inst(ground,urn,white,[MID+s*12.2,1.6,VZ+1],0,1.1);
      // hedges in three steps on Salisbury Road, a pair of date palms at the arcade door
      const D=s>0?32.8:-32.6;for(const [p,r] of s>0?[[25.3,29.4],[36.2,40.9]]:[[-41,-36],[-29.2,-25.2]]){for(let i=0;i<3;i++){block(ground,white,p-.2,r+.2,0,.35+.32*(2-i),33.2+i*1.05,34.25+i*1.05,"u");clipped(p-.1,r+.1,33.3+i*1.05,34.2+i*1.05,.33+.32*(2-i),.95+.32*(2-i),1.05-.1*(i%2));}}
      for(const e of [-1,1])green.palm(D+e*2.95,.3,36.9,2.5,{kind:"date",reach:1.3,lean:.12,seed:e+3*s+5});}
    block(ground,white,-7.2,6.6,.35,.75,31.1,32.2,"u");clipped(-7,6.4,31.2,32.1,.74,1.65,1);
    // lobby palms in brown jars
    const jar=lathe([[.2,0],[.34,.1],[.42,.4],[.36,.62],[.4,.7],[.3,.68]],12),clay=std("#6b3a22",.35);for(const [x,z,r] of [[-3.9,8.9,1],[4.1,8.9,2],[-9.4,8.9,3],[9.6,8.9,4],[-3.9,2.9,5],[4.1,2.9,6]]){inst(court,jar,clay,[x,GF,z]);green.palm(x,GF+.6,z,2.1,{kind:"fan",reach:.95,seed:r});}
    green.plant("peninsula_green");pots.plant("peninsula_clip");
    // the hotel's green cars wait beside the porch
    const parts=window.kowloonParts?.(null,"peninsula");if(parts){const glaz=std("#171c1e",.1,.2);parts.m.glass=glaz;const paint=parts.material("#12382c",.22,{metalness:.35});parts.hk.satin?.(paint,.3);parts.car(-10.6,20.9,.12,paint,GF-.12);parts.car(9.4,22.6,PI+.16,paint,.92);parts.finish();const o=parts.root;o.traverse(q=>{q.castShadow=q.receiveShadow=true;});ground.add(o);}
  }

  // ---- the roofs: deck, parasols, stairs, hedges, dishes and plant
  {const shade=(n,r)=>{const p=[];for(let i=0;i<n;i++){const a=(i+.5)*2*PI/n,b=(i+1.5)*2*PI/n,A=[r*Math.cos(a),0,r*Math.sin(a)],B=[r*Math.cos(b),0,r*Math.sin(b)];p.push(...[0,.62,0],...B,...A,...A,...B,...[B[0],-.22,B[2]],...A,...[B[0],-.22,B[2]],...[A[0],-.22,A[2]]);}const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.computeVertexNormals();return g;};
    const cover=std("#1f5a45",.85,0,{side:T.DoubleSide}),oct=shade(8,1.55),sq=shade(4,2.05),pole=cyl(.035,.035,6),rattan=std("#8a7355",.9),cushion=std("#d9d4c6",.9),Y=37.87;
    const seat=merge([[box,0,.38,0,.62,.14,.62],[box,0,.68,-.28,.62,.5,.1],[box,-.3,.55,0,.08,.22,.6],[box,.3,.55,0,.08,.22,.6],[box,0,.17,0,.5,.3,.5]]);
    const set=(x,z,geo)=>{inst(roof,geo,cover,[x,Y+2.55,z],0);inst(roof,pole,M.steel,[x,Y+1.3,z],0,[1,2.6,1]);inst(roof,cyl(.5,.5,14,false),rattan,[x,Y+.7,z],0,[1,.05,1]);for(let i=0;i<4;i++){const a=i*PI/2+.3;inst(roof,seat,rattan,[x+1.05*Math.sin(a),Y,z+1.05*Math.cos(a)],a+PI);inst(roof,box,cushion,[x+1.05*Math.sin(a),Y+.48,z+1.05*Math.cos(a)],a,[.5,.07,.5]);}};
    for(const [x,z] of [[-9.2,-2.8],[-5.3,-2.8],[-9.2,.1]])set(x,z,oct);for(const [x,z] of [[6.8,-2.6],[.7,2.2],[7.9,2.2]])set(x,z,sq);for(const x of [-6.2,-4.4,-2.6]){block(roof,rattan,x-.35,x+.35,Y+.2,Y+.34,1.8,3.6);block(roof,cushion,x-.32,x+.32,Y+.34,Y+.42,1.85,3.55);}
    const green=window.HK_PROPS.grove({group:roof,seed:"terrace"});for(const [a,b] of [[[-12.8,5.7],[12.8,5.7]],[[-13.5,-4],[-13.5,4.5]]]){const x0=Math.min(a[0],b[0])-.4,x1=Math.max(a[0],b[0])+.4,z0=Math.min(a[1],b[1])-.4,z1=Math.max(a[1],b[1])+.4;block(roof,M.slate,x0,x1,37.8,38.3,z0,z1,"u");green.shrubs([[a[0],38.25,a[1]],[b[0],38.25,b[1]]],{height:.75,width:.8,kind:"dark",seed:31});}green.shrubs([[-15,38,-6],[-15,38,3]],{height:.8,width:.9,kind:"green",seed:33});green.plant("peninsula_terrace");
    // glass balustrade and the two flights up to the conservatory
    for(const s of [-1,1]){for(let i=0;i<11;i++){const t=i/11,x=s*(4+5*t),z=-4.6-1.6*Math.sin(t*PI*.5);block(roof,M.trim,Math.min(x,x+s*.55),Math.max(x,x+s*.55),37.8,37.95+t*2.4,z-1.1,z+.3,"u");}}
    for(const s of [-1,1])for(let i=0;i<8;i++)block(roof,M.steel,s*(6.5+i*1.25)-.04,s*(6.5+i*1.25)+.04,39.9,44.5,-10.12,-9.98,"tu");
    const P=arc(0,-24.2,18.16,PI*.6095,PI*.3905,12);for(const y of [40,41.2,42.4,43.6,44.55])for(let i=0;i<P.length-1;i++){const w=wall(P[i],P[i+1]);w.bar(roof,M.steel,0,w.L,y,y+.07,0,.06,"e");if(y===40)w.bar(roof,M.steel,0,.06,39.8,44.6,0,.08,"tu");}
    for(let i=0;i<9;i++)block(roof,M.dark2,-7.8+i*1.75,-6.5+i*1.75,45.35,45.4,-9.9,-4.4,"u");
    // slats of the sloping screens at the harbour end, and plant on both wings
    both(MID,()=>{for(let i=0;i<38;i++){const x=26.75+i*.32;face(roof,M.dark,[[x,40.16,28.02],[x+.06,40.16,28.02],[x+.06,42.51,20.22],[x,42.51,20.22]]);}for(let i=0;i<18;i++)block(roof,M.plant,24.7+i*.0,24.72,39.3+.0,39.31,-30+i,-29.9+i);for(const [z,h] of [[-28,1.2],[-10,1.5],[4,1.1],[12,1.3]])block(roof,M.steel,31.5,35.5,41.75,41.75+h,z-1.3,z+1.3,"u");for(let i=0;i<14;i++)block(roof,M.black,25.52,25.58,39.4,40.2,-29+i*3.4,-27+i*3.4);});
    const dish=lathe([[0,0],[.5,.06],[1,.24],[1.35,.46],[1.6,.72]],18);for(const [x,z,r] of [[-33.4,-15.5,1],[-31.8,-20,.75],[33.5,-15.4,1],[33.4,-19.2,1.05],[33.6,-23.2,.85]]){inst(roof,dish,M.dish,[x,43,z],.3,[r,r,r]);inst(roof,pole,M.steel,[x,42.4,z],0,[3,1.3,3]);inst(roof,pole,M.steel,[x,43+r,z],0,[1,1.4*r,1]);}
    for(let i=0;i<24;i++)block(roof,M.white,-15.7+ -8.2*(i/24),-15.7-8.2*((i+.35)/24),39.2,40.9,C-.05,C+.04,"tu");both(MID,()=>{for(let i=0;i<7;i++)block(roof,M.trim,15.75,IE,39.2+i*.24,39.32+i*.24,C-.12,C+.03);});
    // crown: a rail along the balcony, the ribs of the vault over each hall
    const v=wall([-4.6,-9.45],[4.6,-9.45]);for(const y of [101.05,101.4,101.7])v.bar(tower,M.steel,0,v.L,y-.02,y+.02,0,.04,"e");for(let i=0;i<=9;i++)v.bar(tower,M.steel,i*v.L/9-.02,i*v.L/9+.02,100.7,101.7,0,.04,"tu");
  }
};
