// Rosewood Hong Kong · what only the close models carry: the hotel's court, its doors, the shop under it, the living walls,
// the street corner with the plaque, the roof gardens and the lamps at the feet of the ribs.
// Photographs: court, drive and lanterns 18-09-2022; shop 01-10-2022 and 24-09-2023; east garden 04-03-2023; plaque 05-03-2025.
window.RosewoodClose=k=>{
  const {T,hk,clad,M,std,face,block,wall,flat,rect,root,groups,rooms,RIBS,EDGE,rise,PORCH,TOP,Y}=k,{tower,podium,court}=groups,P=window.HK_PROPS;
  const rnd=hk.rng(20190317),group=name=>{const g=new T.Group();g.name="rosewood_"+name;root.add(g);return g;};
  const door=group("doors"),shopG=group("shop"),plants=group("plants"),corner=group("corner"),lights=group("lights"),street=P.street({hk,detail:"close"});
  const BULBS=[],v=(x,y,z)=>new T.Vector3(x,y,z);
  const add=(o,g,name)=>{o.name=name;o.castShadow=o.receiveShadow=true;g.add(o);return o;};
  const picture=(size,draw,colour=true)=>{const t=hk.canvas(size,size,draw);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(colour)t.colorSpace=T.SRGBColorSpace;return t;};
  // The court's setts: two fans, each 2.4 m wide, 42 rows deep. Rough near-black stones, narrow dusty joints; one half of
  // every fan takes the light a little more than the other, so the fans still show where the single stones do not.
  function fans(){const S=1024,H=42,N=18,r=hk.rng(1977),stones=[];
    for(let f=0;f<2;f++)for(let j=0;j<H;j++){let a=0;while(a<1){const b=a+(1/N)*(.72+r()*.56),e=b>.96?1:b;stones.push([f,j,a,e,r(),r(),r()]);a=e;}}
    const rise=t=>.62/4.8*Math.sqrt(Math.max(0,1-(t*2-1)**2*.86));
    const lay=(c,paint)=>{for(const s of stones){const [f,j,a,b]=s,p=(t,v)=>[(f+t)*S/2,((j+v)/H-rise(t))*S],g=.045,m=(a+b)/2,k=(b-a)*.07+.002;
        for(const d of [-S,0,S]){const q=[p(a+k,g),p(m,g*.6),p(b-k,g),p(b-k,1-g),p(m,1-g*.6),p(a+k,1-g)];if(q.every(([,y])=>y+d<-4||y+d>S+4))continue;c.beginPath();q.forEach(([x,y],i)=>i?c.lineTo(x,y+d):c.moveTo(x,y+d));c.closePath();paint(c,s,q,d);}}};
    const map=picture(S,(c,w,h)=>{c.fillStyle="#4c4944";c.fillRect(0,0,w,h);lay(c,(c,[f,j,a,b,u,v])=>{const side=(a+b)/2<.5?1.08:.93,l=(46+u*26)*side*(j%6===0?.8:1);c.fillStyle=`rgb(${l*1.02|0},${l|0},${l*(.95+v*.06)|0})`;c.fill();});
      for(let i=0;i<60000;i++){const l=r()<.5?0:150;c.fillStyle=`rgba(${l},${l},${l},${.05+r()*.12})`;c.fillRect(r()*w,r()*h,1+r()*2,1+r()*2);}});
    const bump=picture(S,(c,w,h)=>{c.fillStyle="#000";c.fillRect(0,0,w,h);lay(c,(c,[,,,,u,v,z])=>{const l=130+u*80|0;c.fillStyle=`rgb(${l},${l},${l})`;c.fill();});
      for(let i=0;i<50000;i++){const l=r()<.5?0:255;c.fillStyle=`rgba(${l},${l},${l},${.08+r()*.2})`;const k=1+r()*4;c.fillRect(r()*w,r()*h,k,k);}},false);
    return new T.MeshStandardMaterial({map,bumpMap:bump,bumpScale:5,roughness:.6,metalness:.05});}
  // Dense small leaves, painted; the clips stand before them.
  function leafy(color){leafy.map??=picture(512,(c,w,h)=>{const r=hk.rng(404);c.fillStyle="#1d2412";c.fillRect(0,0,w,h);for(let i=0;i<5200;i++){const x=r()*w,y=r()*h,s=5+r()*9,a=r()*6.283,l=.45+i/5200*.75,k=r(),g=k<.55?[104,124,52]:k<.8?[142,140,62]:k<.92?[132,92,58]:[84,104,48];c.fillStyle=`rgb(${g.map(v=>v*l*(.85+r()*.3)|0)})`;
        for(const dx of [-w,0,w])for(const dy of [-h,0,h]){if(x+dx<-20||x+dx>w+20||y+dy<-20||y+dy>h+20)continue;c.beginPath();c.ellipse(x+dx,y+dy,s,s*.45,a,0,6.3);c.fill();}}});
    const m=new T.MeshStandardMaterial({color,map:leafy.map.clone(),roughness:1});m.map.repeat.set(.55,.55);m.map.needsUpdate=true;return m;}
  const slab=color=>clad.tile(std(color,.85),{color,grout:color,size:[2600,1700],joint:0,bond:.37,vary:.03,gloss:.02});
  M.hedge=leafy("#e8f0c8");
  Object.assign(M,{
    fans:fans(),
    core:leafy("#b9a86a"),kerb:street.granite(),bronzeDark:clad.metal(std("#4a3a2a",.45,.4),{sky:"#8d7657",town:"#33271c",matte:.45,vary:.06,panel:[3,3],joint:0}),
    soffit:clad.metal(std("#626366",.32,.4),{sky:"#a3a6a9",town:"#4b4c4f",matte:.22,vary:.07,panel:[1.5,3],joint:12,line:"#131314"}),
    brass:std("#a07c42",.38,.4),chrome:std("#c4c6c8",.2,.6),amber:std("#b8742c",.45,.1,{emissive:"#ff9a34",emissiveIntensity:.75}),glow:std("#ffe9c8",.5,0,{emissive:"#ffc98c",emissiveIntensity:1.1}),charcoal:std("#7b7b7c",.85),wallDark:std("#44413d",.8,0,{transparent:true}),porch:clad.tile(std("#877b6c",.85,0,{transparent:true}),{color:"#877b6c",grout:"#5b544a",size:[1500,900],joint:10,bond:.5,vary:.05,gloss:.03,relief:.4}),bulb:std("#ffe2ad",.5,0,{emissive:"#ffb24d",emissiveIntensity:.9}),lampGlass:std("#c9d2d0",.12,.1,{transparent:true,opacity:.22,depthWrite:false,side:T.DoubleSide}),
    lobby:std("#15110d",.12,.1),shopGlass:std("#2a2016",.12,.1),dining:std("#2a2016",.12,.1),fascia:std("#17191c",.6,.1),turf:std("#3c5226",1),plinth:std("#38393a",.4,.1),soil:std("#3a3027",1),lawnEdge:std("#1d1e20",.35,.1),
    rail:std("#b9c6c6",.1,.1,{transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide}),joint:std("#6e675d",.9),slabA:slab("#cfc7bc"),slabB:slab("#c8c0b4"),apron:street.paving(0x8f8b84,[.6,.3],0),frame:std("#6f695e",.4,.35),iron:std("#1f2123",.5,.4),lace:lace(),pot:std("#17181a",.3,.1)
  });
  rooms(M.lobby,"hall",{lit:1,lamp:[1,.78,.5],wall:[.24,.21,.18],floor:[.2,.18,.16],power:.18,cell:[3.4,4.6],mirror:.03,city:true});
  rooms(M.shopGlass,"shop",{lit:1,power:.3,lamp:[1,.86,.64],wall:[.62,.55,.44],mirror:.03,city:true,cell:[4.2,3]});rooms(M.dining,"hotel",{lit:1,mirror:.03,city:true,cell:[4.2,2.6],hang:[.35,.1,0,0],power:.2,wall:[.45,.38,.3],lamp:[1,.81,.56]});

  // ---- one bed of leaves for all living walls
  const G=P.grove({group:plants,seed:"rosewood"}),GREENS=[[.75,.9,.5],[1,1.08,.55],[1.25,1.2,.6],[.62,.8,.46],[1.15,.95,.62],[.95,.8,.55],[1.5,1.35,.6],[1.35,.78,.6]];
  const leaf=(at,n,s,tone)=>{const p=at,patch=Math.sin(p[0]*.42+p[1]*1.1+1)+Math.sin(p[2]*.37-p[1]*.8),c=tone?tone[Math.min(tone.length-1,Math.max(0,Math.floor((patch+2)/4*tone.length+(rnd()-.5)*1.7)))]:GREENS[Math.min(7,Math.max(0,Math.floor((patch+2)/4*7.4+rnd()*1.6-.5)))],l=.75+rnd()*.45;G.clip(v(...p),v(...n).normalize(),s,c.map(x=>x*l),rnd);};
  const LIME=[[1.7,1.45,.6],[2.1,1.6,.6],[1.35,1.2,.55],[.9,.95,.5]],OLIVE=[[1.2,1,.6],[1.6,1.15,.7],[.85,.85,.5],[1.35,1.2,.6]],RUST=[[2.6,1,.75],[2,.85,.7],[1.7,1.15,.6],[1.1,.8,.5]],BROWN=[[2,1.05,.9],[1.5,.85,.75],[2.3,1.25,.9]],COLUMN=[[.95,.95,.5],[1.7,1.3,.6],[.8,.85,.45],[2,1.5,.6],[1.6,1,.7]];
  const leaves=(w,a,b,y0,y1,d,per=21,size=.42,tone)=>{const n=Math.round((b-a)*(y1-y0)*per);for(let i=0;i<n;i++){const y=y0+rnd()*(y1-y0),o=rnd()*rnd()*.28;leaf(w.at(a+rnd()*(b-a),y,d+o),[w.n[0],.25,w.n[1]],size*(.75+rnd()*.5),typeof tone==="function"?tone(y):tone);}};

  // ---- the court: fans of small black setts, a pale granite kerb, planted parapet
  const at=(p,q,t)=>p.map((c,i)=>c+(q[i]-c)*t);
  const setts=(g,m,pts)=>{for(const t of T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(p[0],-p[2])),[])){const q=t.map(i=>pts[i]);if((q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0])>0)q.reverse();face(g,m,q,q.map(p=>[p[0]/4.8,-p[2]/4.8]));}};
  const ys=[...rise,Y,Y,8.6,8.3,6.2,6.2];
  setts(court,M.fans,[...EDGE,[-16.4,28.7],[18.7,28.7],[18.7,21.9],[25.2,21.9],[25.2,5],[37.1,5]].map((p,i)=>[p[0],ys[i]+.03,p[1]]));
  // parapet: cream wall towards the court, coping, ivy hanging over it on both sides
  EDGE.slice(1).forEach((q,i)=>{const p=EDGE[i],h=(rise[i]+rise[i+1])/2,o=wall(q,p),w=wall(p,q);
    w.pane(court,M.cream,0,w.L,h-.6,h+1.1,.62);w.bar(court,M.cream,0,w.L,h+1.1,h+1.18,.3,.68);w.bar(court,M.kerb,0,w.L,h-.2,h+.14,.62,.95);
    o.lid(court,M.soil,0,o.L,h+1.06,-.36,.05);{const tone=[OLIVE,OLIVE,LIME,LIME,[...RUST,...LIME],RUST][i]??[...RUST,...OLIVE];o.pane(plants,i<4?M.hedge:M.core,0,o.L,h-1.8,h+1.08,.1);const none=0,e=i<6?.4:0;leaves(o,e,o.L-e,h-1.6,h+1.3,.05,34,.32,tone);for(let t=e;t<o.L-e;t+=.5+rnd()*.6)leaves(o,t,Math.min(o.L-e,t+.7),h-1.95-rnd()*rnd()*.9,h-1.4,.1,30,.26,tone);}for(let t=.6,n;t<w.L-.8;t+=n+.25){n=.6+rnd()*1.7;const e=Math.min(t+n,w.L-.7),low=.25+rnd()*.5;leaves(w,t,e,h+1.18-low,h+1.32,.66,34,.24);}w.bar(plants,M.core,.6,w.L-.7,h+1.0,h+1.28,-.1,.42);leaves(w,.6,w.L-.7,h+1.1,h+1.42,.36,26,.26);w.bar(court,M.cream,-.55,.55,h-.4,h+1.5,.2,.95);
    if(i>0)lantern(court,...o.at(0,0,.1).filter((_,j)=>j!==1),h+1.5,1);});
  // glass lantern on splayed bronze feet, eight warm globes in it
  function lantern(g,x,z,y,s,hang=false){
    const L=1.15*s,b=.6*s,t=.43*s,yb=hang?y-L:y+.36*s,yt=yb+L,q=(r,h)=>[0,1,2,3].map(i=>[x+(i%3?r:-r),h,z+(i<2?r:-r)]),lo=q(b,yb),hi=q(t,yt),foot=q(.13*s,y),knee=q(.2*s,yb-.12*s),out=q(.4*s,yb-.02*s);
    for(let i=0;i<4;i++){const j=(i+1)%4;face(g,M.lampGlass,[lo[i],lo[j],hi[j],hi[i]]);rod(g,M.frame,lo[i],hi[i],.024*s);rod(g,M.frame,lo[i],lo[j],.03*s);rod(g,M.frame,hi[i],hi[j],.03*s);if(!hang){rod(g,M.frame,foot[i],knee[i],.035*s);rod(g,M.frame,knee[i],out[i],.03*s);}}
    for(const n of [lo,[...lo].reverse()])face(g,M.frame,n);rod(g,M.frame,[x,yb,z],[x,hang?y+.5:yt,z],.018*s);
    for(let i=0;i<8;i++){const a=i*2.4+.4,r=.17*s;BULBS.push([x+Math.cos(a)*r,yb+(.22+.075*i)*L,z+Math.sin(a)*r,.075*s]);}
  }
  function rod(g,m,a,b,r){const A=v(...a),B=v(...b),d=B.clone().sub(A).normalize(),u=Math.abs(d.y)<.9?v(0,1,0):v(1,0,0),s=u.clone().cross(d).normalize().multiplyScalar(r),t=d.clone().cross(s),c=[s,t,s.clone().negate(),t.clone().negate()];
    for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4];face(g,m,[[A.x+p.x,A.y+p.y,A.z+p.z],[A.x+q.x,A.y+q.y,A.z+q.z],[B.x+q.x,B.y+q.y,B.z+q.z],[B.x+p.x,B.y+p.y,B.z+p.z]]);}}

  // the lawn in the middle with its bronze: two sharp sails of folded sheet on a low black plinth
  {const cx=-6,cz=50.2,ring=(r,s)=>Array.from({length:32},(_,i)=>{const a=-i/32*Math.PI*2;return [cx+Math.cos(a)*r,cz+Math.sin(a)*r*s];}),o=ring(4.4,.8),i=ring(4.1,.79);
    flat(court,M.lawnEdge,o,Y+.3);flat(court,M.turf,i,Y+.34);o.forEach((p,j)=>{const q=o[(j+1)%32],w=wall(q,p);w.pane(court,M.lawnEdge,0,w.L,Y,Y+.3);const u=wall(p,q);u.pane(court,M.lawnEdge,0,u.L,Y,Y+.3);});
    for(let j=0;j<4200;j++){const a=rnd()*6.283,r=4.05*Math.sqrt(rnd()),l=.75+rnd()*.5;G.clip(v(cx+Math.cos(a)*r,Y+.37,cz+Math.sin(a)*r*.78),v(rnd()-.5,.7,rnd()-.5).normalize(),.085,[1.2*l,1.35*l,.6*l],rnd);}
    // turned so that its broad side faces the porch, as on the photograph; "along" u, out d
    const y=Y+1,at=(u,h,d)=>[cx-u*.5+d*.866,y+h,cz-u*.866-d*.5],quad=(m,...q)=>face(court,m,q);
    {const c=[[-2.7,1.25],[2.7,1.25],[2.7,-1.25],[-2.7,-1.25]];c.forEach((p,j)=>{const q=c[(j+1)%4];quad(M.plinth,at(p[0],-.66,p[1]),at(q[0],-.66,q[1]),at(q[0],0,q[1]),at(p[0],0,p[1]));});quad(M.kerb,...c.map(p=>at(p[0],0,p[1])));}
    // one bronze sheet between an upper and a lower edge, both given from left to right, bent by bow(u)
    const line=(pts,u)=>{let i=0;while(i<pts.length-2&&u>pts[i+1][0])i++;const [a,b]=[pts[i],pts[i+1]],t=Math.min(1,Math.max(0,(u-a[0])/(b[0]-a[0]))),g=j=>{const p=pts[Math.max(0,j-1)],q=pts[Math.min(pts.length-1,j+1)];return (q[1]-p[1])/(q[0]-p[0]);},w=b[0]-a[0];
      return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*w*g(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*w*g(i+1);};
    const sheet=(top,low,bow,th=.05,m=M.brass)=>{const a=Math.max(top[0][0],low[0][0]),b=Math.min(top.at(-1)[0],low.at(-1)[0]),n=Math.max(1,Math.ceil((b-a)/.12));
      for(let i=0;i<n;i++){const u=a+(b-a)*i/n,v=a+(b-a)*(i+1)/n,p=[u,Math.max(0,line(low,u))],q=[v,Math.max(0,line(low,v))],r=[v,line(top,v)],s=[u,line(top,u)],F=(e,o)=>at(e[0],e[1],bow(e[0])+o);
        quad(m,F(p,th),F(q,th),F(r,th),F(s,th));quad(m,F(q,0),F(p,0),F(s,0),F(r,0));quad(m,F(s,th),F(r,th),F(r,0),F(s,0));quad(m,F(p,0),F(q,0),F(q,th),F(p,th));
        if(!i)quad(m,F(p,0),F(p,th),F(s,th),F(s,0));if(i===n-1)quad(m,F(q,th),F(q,0),F(r,0),F(r,th));}};
    sheet([[-.95,1.6],[-.45,2],[.05,2.6],[.45,3.2],[.75,3.42],[1,3.35],[1.3,3],[1.75,2.2],[2.12,1.45],[2.45,1.55]],[[-.95,1.5],[-.35,1.35],[.1,1.2],[.4,.72],[.8,.45],[1.3,.32],[1.7,.1],[2.05,0],[2.45,0]],u=>.32*Math.sin(u*.9)-.2);
    sheet([[-2.45,1.5],[-1.9,2.35],[-1.35,2.75],[-.9,2.65],[-.45,2.1],[-.05,1.45]],[[-2.45,0],[-1.4,0],[-1.05,.6],[-.7,.72],[-.3,.95],[-.05,1.35]],u=>.5-.35*Math.sin(u*1.1));
    sheet([[-1.1,.62],[-.25,.85],[.3,1.15],[.72,1.8]],[[-1.1,0],[.72,0]],u=>.62+.12*u);
    sheet([[.66,2.62],[.78,2.66]],[[.66,0],[.78,0]],()=>.86,.3);
    for(let j=0;j<7;j++){const u=-.02+j*.1;sheet([[u,1.25+j*.1],[u+.09,1.34+j*.1]],[[u,.8+j*.05],[u+.09,.8+j*.05]],v=>.3+(v-u)*(j%2?1.6:-1.6)+(j%2?0:.14),.025);}
    for(let j=0;j<6;j++){const f=t=>{const a=2.6-t*.42;return at(1.22+Math.cos(a)*.42,0,.5+Math.sin(a)*.34);},p=f(j),q=f(j+1),h=2.05+.04*j;for(const [a,b] of [[p,q],[q,p]])quad(M.brass,a,b,[b[0],b[1]+h,b[2]],[a[0],a[1]+h,a[2]]);}}

  // ---- under the porch: metal soffit with drum lamps, glass wall with clipped plants before it
  flat(court,M.soffit,PORCH,14.66,false);
  const drums=[],ambers=[];for(let x=-14.2,i=0;x<11.6;x+=2.9,i++)for(let z=30.7+(i%2)*1.2;z<42;z+=2.4)drums.push([x,14.66,z],[x+.42,14.66,z+.38]);
  for(let z=44.5;z<59;z+=3.2)drums.push([-14.2,13.02,z]);
  for(let x=-14.6;x<14;x+=5.5)block(door,M.porch,x-.8,x+.8,Y,14.66,29.3,30.9,"tu");
  // hotel entrance on the west side: stone piers, a thin dark canopy, a deep black recess with lit doors
  const X=-15.75;
  {const w=wall([X,30.9],[X,58.5].map(c=>c));const f=wall([X,60],[X,30.9]);
    for(const z of [31.6,37.3,43,48.7,54.4,59.4])block(door,M.porch,X-.1,X+1.7,Y,13.3,z-.8,z+.8,"tu");
    // the wing over the canopy is the museum's: here only its foot goes on, louvres and dark windows between the same piers,
    // closed level by one band of stone in the plane of the piers
    {let l=0;for(const z of [59.4,54.4,48.7,43,37.3,31.6]){const a=60-z-.8,b=60-z+.8;if(a>l){f.pane(door,M.slot,l,a,13.4,14.9,-.05);f.pane(door,M.strip,l,a,14.9,15.96,-.05);for(let y=13.55;y<14.85;y+=.2)f.bar(door,M.thin,l,a,y-.03,y+.03,-.05,.06,false);for(let t=l;t<=a+.01;t+=(a-l)/4)f.bar(door,M.post,t-.05,t+.05,14.9,15.96,-.05,.1,true,false);}f.pane(door,M.stone,Math.max(0,a),b,13.3,15.96,.45);f.side(door,M.stone,Math.max(0,a),13.3,15.96,-.05,.45);f.side(door,M.stone,b,13.3,15.96,-.05,.45,true);l=b;}f.bar(door,M.stone,0,f.L,15.96,16.52,-.05,.45);}
    f.pane(door,M.wallDark,0,f.L,Y,13.4,.02);f.bar(door,M.canopy,.2,f.L-.2,13.02,13.4,1.7,4.6);f.lid(door,M.soffit,.2,f.L-.2,13.0,0,4.6,false);f.bar(door,M.rail,.2,f.L-.2,13.4,13.44,4.55,4.9);
    for(const [z,kind] of [[34.45,"wall"],[40.15,"doors"],[45.85,"doors"],[51.55,"wall"],[56.9,"glass"]]){const a=60-z-2.05,b=60-z+2.05;
      f.pane(door,M.wallDark,a-.2,b+.2,12.2,13.4,.1);
      if(kind==="wall"){f.pane(door,M.wallDark,a-.2,b+.2,Y,12.2,.1);for(const h of [Y+.8,Y+1.6,Y+2.4])f.pane(door,M.post,a,b,h-.012,h+.012,.11);continue;}
      for(const [m,n] of [[a-.2,a+.12],[b-.12,b+.2]])f.pane(door,M.wallDark,m,n,Y,12.2,.1);
      f.pane(door,M.lobby,a+.12,b-.12,Y,12.1,.12);
      for(const t of [a,a+.68,(a+b)/2,b-.68,b-.0])f.bar(door,M.iron,t-.06,t+.06,Y,12.2,.1,.3,true,false);f.bar(door,M.iron,a,b,11.4,11.5,.1,.26);f.bar(door,M.iron,a,b,12.05,12.25,.1,.3);f.bar(door,M.iron,a,b,Y,Y+.16,.1,.28);
      if(kind==="doors")for(const s of [-1,1])f.bar(door,M.brass,(a+b)/2+s*.17-.025,(a+b)/2+s*.17+.025,Y+.7,Y+2.3,.34,.4);}
    for(const z of [37.3,43,48.7])lantern(door,X+3.3,z+2.85,12.5,.8,true);}
  {const w=wall([-14.6,28.8],[13.2,28.8]);w.pane(door,M.lobby,0,w.L,Y,13.6,.05);w.pane(door,M.charcoal,0,w.L,13.6,14.72,.05);for(let t=0;t<=w.L;t+=1.85)w.bar(door,M.iron,t-.05,t+.05,Y,13.6,.05,.25,true,false);w.bar(door,M.iron,0,w.L,11.9,12.0,.05,.2);
    w.bar(door,M.kerb,0,w.L,Y,Y+.18,.05,2);}
  // round clipped shrubs in black pots along both sides
  const ball=(x,y,z,r,g=podium)=>{for(let i=0;i<Math.round(230*r*r*4);i++){const a=rnd()*6.283,c=rnd()*1.75-.75,s=Math.sqrt(Math.max(0,1-c*c)),n=[Math.cos(a)*s,c,Math.sin(a)*s];const l=.6+.4*Math.max(0,c+.4)*rnd()+.2;G.clip(v(x+n[0]*r,y+n[1]*r,z+n[2]*r),v(...n),.3,[.62*l,.8*l,.42*l],rnd);}
    const o=new T.Mesh(new T.IcosahedronGeometry(r*.93,1),M.hedge);o.position.set(x,y,z);add(o,plants,"ball");};
  const pot=(x,z,y=Y)=>{block(plants,M.pot,x-.3,x+.3,y,y+.6,z-.3,z+.3,"u");ball(x,y+.98,z,.46);};
  for(const z of [32.9,36,41.4,44.6,47.1,50.2,53])pot(X+2.4,z);for(let x=-11.8;x<13;x+=5.5)pot(x,30.1);
  // hedge at the far end of the front, against the museum
  {const w=wall([X+.6,70],[X+.6,60.4]);block(plants,M.hedge,X-.1,X+.5,Y,Y+1.5,60.4,70,"u");leaves(w,0,w.L,Y,Y+1.55,-.08,14,.32);}

  const GOODS=["#7fb3a6","#d9cfae","#b08a3e","#8c3f35","#c9c4ba","#4f6f73"].map((c,i)=>(M["goods"+i]=std(c,.6)));M.curtain=std("#8e8779",.95,0,{side:T.DoubleSide});
  // ---- the shop under the curve: two storeys between dark split-faced stone, black band with the name
  EDGE.slice(1).forEach((q,i)=>{if(i<6)return;const w=wall(q,EDGE[i]),h=(rise[i]+rise[i+1])/2,D=-1.7,e=h-3.5,a=1.1,b=w.L-1.1;
    const I=D-1.7;w.pane(shopG,M.shopGlass,a,b,.35,2.55,I);w.lid(shopG,M.kerb,a,b,.35,I,D);w.lid(shopG,M.charcoal,a,b,2.5,I,D,false);w.pane(shopG,M.rail,a,b,.35,2.5,D);w.bar(shopG,M.kerb,a,b,0,.35,D,D+.12);w.bar(shopG,M.fascia,a,b,2.5,3.35,D-.1,D+.25);
    w.pane(shopG,M.dining,a,b,3.35,e,I);w.lid(shopG,M.charcoal,a,b,3.35,I,D);w.lid(shopG,M.charcoal,a,b,e,I,D,false);w.pane(shopG,M.rail,a,b,3.35,e,D);
    for(const [y0,y1] of [[.35,2.5],[3.35,e]]){w.side(shopG,M.slate,a,y0,y1,I,D,true);w.side(shopG,M.slate,b,y0,y1,I,D);}
    // goods on tiers behind the glass; upstairs small lamps and curtains to half height
    for(let t=a+.35;t<b-.4;t+=1.5+rnd()*.5){const n=3+Math.floor(rnd()*2),q=Math.min(b-.2,t+1.2);for(let j=0;j<n;j++){const h=.35+j*.38;w.bar(shopG,M.cream,t,q,h+.02,h+.07,D-1.1+j*.16,D-.45-j*.05);
        for(let u=t+.05;u<q-.12;){const m=.14+rnd()*.22,k=.18+rnd()*.28;w.bar(shopG,GOODS[Math.floor(rnd()*GOODS.length)],u,Math.min(q,u+m),h+.07,h+.07+k,D-.95+j*.16,D-.6-j*.05);u+=m+.03+rnd()*.08;}}}
    for(let t=a+.7;t<b-.3;t+=1.3){const p=w.at(t,e-.62-rnd()*.25,D-.8);BULBS.push([...p,.1]);rod(shopG,M.iron,[p[0],p[1],p[2]],[p[0],e,p[2]],.012);}
    for(let t=a+.05;t<b-.1;t+=.16)w.pane(shopG,M.curtain,t,t+.17,3.42,3.35+(e-3.35)*.45,D-.12-.05*(Math.round(t/.16)%2));
    for(let n=Math.round((b-a)/1.7),j=0;j<=n;j++){const t=a+(b-a)*j/n;w.bar(shopG,M.iron,t-.035,t+.035,.35,2.5,D,D+.12,true,false);w.bar(shopG,M.iron,t-.035,t+.035,3.35,e,D,D+.12,true,false);}
    if(i<9)sign(shopG,w,"FORTNUM & MASON",(a+b)/2,2.93,Math.min(b-a-.5,5.4),D+.27,.3);
    for(let t=a+1;t<b;t+=2.4){const p=w.at(t,e-.06,-.7);drums.push([p[0],p[1],p[2]]);}
    w.bar(shopG,M.cream,a,b,0,.5,.7,1.15);leavesBox(w,a,b,.5,1.05,.72,1.13);});
  function leavesBox(w,a,b,y0,y1,d0,d1){w.bar(plants,M.hedge,a,b,y0-.1,y1-.06,d0+.05,d1-.05);leaves(w,a,b,y0,y1,d1-.1,60,.28);for(let i=0;i<(b-a)*26;i++)leaf(w.at(a+rnd()*(b-a),y1-.02,d0+rnd()*(d1-d0)),[0,1,0],.28);}
  // solid illuminated letters: a lit face before three dark ones
  function sign(g,w,text,x,y,width,d,size){
    const key="rosewood-"+text;sign.maps??={};const map=sign.maps[key]??=(()=>{const c=document.createElement("canvas");c.width=1024;c.height=96;const x=c.getContext("2d");x.font='bold 84px "Bodoni 72","Times New Roman",serif';x.textAlign="center";x.textBaseline="middle";x.fillStyle="#fff";x.fillText(text,512,50,1010);const t=new T.CanvasTexture(c);t.anisotropy=8;return t;})();
    sign.face??=new T.MeshStandardMaterial({color:"#fffaf0",emissive:"#fff0d2",emissiveIntensity:.55,alphaTest:.5,alphaMap:map,transparent:false,roughness:.5});sign.edge??=new T.MeshStandardMaterial({color:"#8f8d82",alphaTest:.5,alphaMap:map,roughness:.6});sign.all??=[];
    const h=width*96/1024;for(let i=0;i<4;i++)w.pane(g,i<3?sign.edge:sign.face,x-width/2,x+width/2,y-h/2,y+h/2,d+i*.025,[[0,0],[1,0],[1,1],[0,1]]);}
  // the large name over the green wall
  {const w=wall(EDGE[8],EDGE[7]);sign(shopG,w,"FORTNUM & MASON",w.L/2,Y-.5,17.2,.95,1);}

  // ---- east garden: living-wall columns eleven metres high before the openings, planters behind, flag poles
  for(const z of [7.3,1.6,-4,-9.6,-15.2,-20.6,-26.7,-32.4,-37.8]){const x=38.2,top=10.6+rnd()*1.2,n=12,wob=t=>1+.1*Math.sin(t*3+z)+.07*Math.sin(t*5-z),tone=y=>y>top-1.6-rnd()*1.2?BROWN:COLUMN;
    for(let i=0;i<n;i++){const f=t=>{const a=t%n/n*6.283;return [x+Math.cos(-a)*.7*wob(a),z+Math.sin(-a)*.95*wob(a)];};const w=wall(f(i),f(i+1));w.pane(plants,M.core,0,w.L,0,top);leaves(w,0,w.L,.35,top+.25,-.02,54,.28,tone);}
    for(let i=0;i<60;i++){const a=rnd()*6.283,r=Math.sqrt(rnd());leaf([x+Math.cos(a)*r*.72,top+.05,z+Math.sin(a)*r*.98],[0,1,0],.32,BROWN);}
    for(let i=0;i<70;i++){const a=rnd()*6.283;leaf([x+Math.cos(a)*(.75+rnd()*.25),.6+rnd()*.35,z+Math.sin(a)*(1+rnd()*.25)],[Math.cos(a),.6,Math.sin(a)],.4,LIME);}}
  block(podium,M.cream,36.9,39.6,0,.55,-40,9.8,"u");for(let i=0;i<9;i++)G.shrubs([[39.1,.55,9-i*5.6],[39.1,.55,9-i*5.6-4.6]],{height:.7+rnd()*.4,kind:["light","green","striped"][i%3],seed:i});
  for(const z of [4.5,-1.2,-6.8]){const x=40.6;rod(podium,M.fin,[x,0,z],[x,9.5,z],.05);}
  for(const [i,z] of [7.3,1.6,-4,-9.6].entries()){const y=2+(z+22)/32.3*4.4;block(podium,M.cream,35.3,36.1,y-1.1,y+1.05,z-1.85,z+1.85,"u");G.shrubs([[35.7,y+1,z-1.5],[35.7,y+1,z+1.5]],{height:.7,width:.7,kind:i%2?"dark":"green",seed:40+i});if(i!==0)G.tree(35.5,y+1,z+.5,4.2,{kind:"camphor",spread:1.9,thin:.35,tint:[.85,.8,.7],seed:60+i});}
  block(podium,M.slate,36.9,37.24,0,7.4,10.22,10.75);
  setts(podium,M.fans,[[26.2,6.43,10.3],[37.1,6.43,10.3],[37.1,3.22,-13.3],[35.6,3.22,-13.3],[26.2,2.03,-22]]);
  // the drive's ceiling: pale panels, and along the columns a dark beam that folds in at every pier and out at every opening
  {const c=[[26.25,10.2],[36,10.2],[36,-13.25],[35.5,-13.25],[26.25,-21.8]];flat(podium,M.soffit,c,14.8,false);const Z=[10.2],PX=[33.6];
    for(const m of [7.3,1.6,-4,-9.6]){Z.push(m+2.3,m+1.5,m-1.5,m-2.3);PX.push(33.6,34.7,34.7,33.6);}Z.push(-13.25);PX.push(33.6);
    for(let i=1;i<Z.length;i++){const p=[PX[i-1],Z[i-1]],q=[PX[i],Z[i]];flat(podium,M.canopy,[p,q,[36.05,q[1]],[36.05,p[1]]],13.75,false);const w=wall(p,q);w.pane(podium,M.post,0,w.L,13.75,14.82);}
    for(const z of [7.3,1.6,-4,-9.6])drums.push([31.5,14.8,z],[31.9,14.8,z+.35]);
    flat(podium,M.canopy,rect(36.05,36.8,-13.2,10.2),13.75,false);
    // dark strips fixed to the sides and the inner face of the piers
    for(const m of [7.3,1.6,-4,-9.6])for(const s of [-1,1]){const z=m+s*1.9,p=[36.95,z],q=[36.3,z],u=s<0?wall(q,p):wall(p,q);u.pane(podium,M.iron,0,u.L,2.6,13.75,.03);}
    for(const z of [4.75,-.9,-6.5,-12.2]){const u=wall([36.05,z-.07],[36.05,z+.07]);u.bar(podium,M.iron,0,.14,3,13.75,0,.05,true,false);}}
  // glass balustrades on the ledges of the stone frames
  const rail=(p,q,y)=>{const w=wall(p,q);w.pane(podium,M.rail,0,w.L,y,y+1.05,-.12);w.bar(podium,M.fin,0,w.L,y+1.03,y+1.07,-.15,-.09);};
  rail([37.1,10.3],[37.1,-13.3],15.95);rail([33.9,10.2],[37.1,10.2],15.95);rail([35.65,-.6],[35.65,-18.8],26.65);rail([34.15,5.3],[34.15,-24.2],31.65);

  // ---- Salisbury Road corner: the wall with the plaque, a glass canopy on ties, amber lamps, clipped ball in a planter
  {const A=[-27.9,-19.9],B=[-27.4,-14.8],w=wall(A,B),x=3.1;
    // courses of thick and thin slabs with open joints; the plaque is one of the slabs
    const courses=(w,a,b,y0,y1)=>{w.pane(corner,M.joint,a,b,y0,y1,-.02);let y=y0,n=0;while(y<y1-.05){for(const [hh,len] of [[.86,1.75],[.21,1.95]]){const e=Math.min(y1,y+hh);let t=a-((n*.62)%len);n++;while(t<b){const l=Math.max(a,t),q=Math.min(b,t+len);if(q-l>.05&&e>y)w.pane(corner,n%2&&rnd()<.4?M.slabB:M.slabA,l+.006,q-.006,y+.006,e-.006,.015);t+=len;}y=e;}}};
    courses(w,0,w.L,0,7.8);const e=wall(B,[-23,-14.8]);courses(e,1.25,e.L,0,7.8);
    for(const [p,q] of [[[-27.55,-15.5],[-27.55,-14.3]],[[-27.55,-14.3],[-26.3,-14.3]],[[-26.3,-14.3],[-26.3,-15.5]]]){const u=wall(p,q);courses(u,0,u.L,0,7.8);}
    w.bar(corner,M.iron,2.27,4,1.915,1.95,0,.09);w.bar(corner,M.glow,2.3,3.97,1.9,1.915,.02,.08);
    words(corner,w,x+.035,1.5,1.72,.022);
    const C=[-34,-26.9],Z=[-15.4,-7.2],y=4.6;block(corner,M.canopy,C[0]+.1,C[1],y-.02,y+.06,Z[0]+.1,Z[1]-.1,"");
    for(const [p,q] of [[[C[0],Z[0]],[C[0],Z[1]]],[[C[0],Z[1]],[C[1],Z[1]]],[[C[1],Z[0]],[C[0],Z[0]]]]){const e=wall(p,q);const o=e.n[0]*(C[0]+C[1]-2*p[0])+e.n[1]*(Z[0]+Z[1]-2*p[1])>0?wall(q,p):e;o.bar(corner,M.fin,0,o.L,y-.14,y+.16,-.1,.02);o.pane(corner,M.lace,0,o.L,y-.14,y+.16,.07,[[0,0],[Math.round(o.L/.22),0],[Math.round(o.L/.22),1],[0,1]]);}
    for(const z of [-13.4,-9.2])rod(corner,M.fin,[-32.4,y+.1,z],[-27.2,7.7,z],.03);
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){const cx=-33+i*1.55,cz=-14.4+j*2.05;for(const [a,b] of [[0,0],[.34,.4]])ambers.push([cx+a,y-.02,cz+b]);}
    block(corner,M.pot,-29.4,-28,0,.75,-9.6,-8.2,"u");ball(-28.7,1.35,-8.9,.72);}
  // small brackets of metal, each square a frame with a diamond in it
  function lace(){const c=document.createElement("canvas");c.width=c.height=64;const q=c.getContext("2d");q.fillStyle="#b7b4ae";q.fillRect(0,0,64,64);q.strokeStyle="#5a5c5f";q.lineWidth=2;q.strokeRect(2,2,60,60);q.strokeStyle="#77797c";q.strokeRect(7,7,50,50);q.lineWidth=4;q.strokeStyle="#46484b";q.beginPath();q.moveTo(32,16);q.lineTo(48,32);q.lineTo(32,48);q.lineTo(16,32);q.closePath();q.stroke();q.fillStyle="#3b3d40";for(const [x,y] of [[12,12],[52,12],[12,52],[52,52]])q.fillRect(x-2,y-2,4,4);
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,color:"#f3ece2",roughness:.6});}
  function words(g,w,x,y,width,d){const c=document.createElement("canvas");c.width=1024;c.height=512;const q=c.getContext("2d"),g0=q.createLinearGradient(0,0,0,96);g0.addColorStop(0,"rgba(255,186,120,.95)");g0.addColorStop(.35,"rgba(255,196,140,.45)");g0.addColorStop(1,"rgba(255,205,160,0)");q.fillStyle=g0;q.fillRect(0,0,1024,96);q.fillStyle=q.strokeStyle="#332e29";q.lineWidth=2.4;q.textAlign="center";q.font='bold 58px "Songti TC","Noto Serif TC",serif';q.letterSpacing="10px";q.fillText("香港瑰麗酒店",517,196);q.strokeText("香港瑰麗酒店",517,196);q.font='84px "Optima","Georgia",serif';q.letterSpacing="16px";q.fillText("ROSEWOOD",512,298,740);q.font='42px "Optima","Georgia",serif';q.letterSpacing="10px";q.fillText("HONG KONG",512,386);
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;const m=new T.MeshStandardMaterial({map,transparent:true,depthWrite:false,roughness:.6});w.pane(g,m,x-width/2,x+width/2,y-width/4,y+width/4,d,[[0,0],[1,0],[1,1],[0,1]]);}

  // drum lamps and globes, one mesh each
  {const g=new T.CylinderGeometry(.1,.1,.24,12),m=new T.InstancedMesh(g,M.chrome,drums.length),b=new T.InstancedMesh(new T.CylinderGeometry(.08,.08,.03,10),M.bulb,drums.length),o=new T.Object3D();
    drums.forEach(([x,y,z],i)=>{o.position.set(x,y-.12,z);o.updateMatrix();m.setMatrixAt(i,o.matrix);o.position.y=y-.25;o.updateMatrix();b.setMatrixAt(i,o.matrix);});add(m,lights,"drums");add(b,lights,"drum_light");b.castShadow=false;
    const k1=new T.InstancedMesh(new T.CylinderGeometry(.105,.105,.13,10),M.amber,ambers.length),k2=new T.InstancedMesh(new T.CylinderGeometry(.06,.115,.09,10),M.iron,ambers.length),k3=new T.InstancedMesh(new T.CylinderGeometry(.115,.115,.018,10),M.iron,ambers.length*2);
    ambers.forEach(([x,y,z],i)=>{const at=(m,j,h)=>{o.position.set(x,y-h,z);o.updateMatrix();m.setMatrixAt(j,o.matrix);};at(k2,i,.05);at(k1,i,.16);at(k3,i*2,.14);at(k3,i*2+1,.225);});add(k1,lights,"amber").castShadow=false;add(k2,lights,"amber_cap");add(k3,lights,"amber_ring");
    const s=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),M.bulb,BULBS.length);BULBS.forEach(([x,y,z,r],i)=>{o.position.set(x,y,z);o.scale.setScalar(r);o.updateMatrix();s.setMatrixAt(i,o.matrix);});s.castShadow=false;add(s,lights,"globes").castShadow=false;}

  // ---- gardens on the steps, and the arm of the cleaning cradle over the north side
  for(const [x0,x1,y,z0,z1,h] of [[23.3,24.5,TOP.E,5.8,21.6,1],[-12,17.8,TOP.N,-30.9,-30.1,.8],[-16.5,12.5,TOP.LOW,30.5,31.3,.9],[-21.5,-11,TOP.MW,12,15,1.4],[-11,17.8,TOP.CORE,20.2,21.5,1.1],[27,32,31.2,-22,-8,1.4],[20,27,31.2,-39,-33.5,1.4],[4,17,31.2,-37,-32.5,1.6]]){const long=x1-x0>z1-z0,n=Math.max(1,Math.round((long?z1-z0:x1-x0)/1.6)),base=y<40?y+1.3:y+.6;
    for(let j=0;j<n;j++){const c=(j+.5)/n;const l=long?[[x0+.3,base,z0+(z1-z0)*c],[x1-.3,base,z0+(z1-z0)*c]]:[[x0+(x1-x0)*c,base,z0+.3],[x0+(x1-x0)*c,base,z1-.3]];G.shrubs(l,{height:h*(.7+rnd()*.5),width:.8,kind:["dark","green","dark"][(j+Math.round(y))%3],seed:Math.round(y)+j});}}
  for(const [x,z,h] of [[24,-35.5,3],[21.5,-34.5,2.6],[28.6,-12,2.8],[29,-18,2.5],[9,-34.6,2.6]])G.tree(x,32.2,z,h,{kind:"camphor",spread:h*.55,tint:[.7,.75,.6],seed:x});
  {const y=278.6,z=-24.5;block(tower,M.fin,0,3,262,264.5,z-1.5,z+1.5,"u");rod(tower,M.fin,[1.5,264.5,z],[1.5,y+1,z],.45);rod(tower,M.fin,[6.6,y,z-5],[-2,y+5,z-5],.28);rod(tower,M.fin,[1.5,y+1,z],[1.5,y+3,z-5],.3);}

  for(let x=-14.5;x<11;x+=1.9)G.shrubs([[x,16.45,38.6+rnd()*.5],[Math.min(11,x+1.8),16.45,38.7+rnd()*.5]],{height:.7+rnd()*1,width:1.3,kind:["green","light","dark"][Math.floor(rnd()*3)],seed:Math.round(x*7)+90});
  for(const [x,z] of [[-9.3,66.5],[-6.4,63.6],[-3.2,60.4]])G.tree(x,Y,z,3.6,{kind:"camphor",spread:2.6,tint:[1.1,1,.75],seed:x});
  // three white round parasols on the south terrace, seen from the air
  for(const x of [-7.5,5.2,13.2]){const y=TOP.S-.35,z=24.9,c=[x,y+2.9,z];rod(tower,M.fin,[x,y,z],c,.05);for(let i=0;i<12;i++){const p=j=>{const a=-j/12*6.2832;return [x+Math.cos(a)*1.4,y+2.4,z+Math.sin(a)*1.4];};face(tower,M.cream,[p(i),p(i+1),c]);face(tower,M.cream,[p(i+1),p(i),c]);}}
  G.plant("rosewood");

  // ---- night: warm light climbing the ribs from the foot of every tier
  {const p=[],c=[],ramp=(w,x,y,h,half,s,d)=>{const lv=[[0,1],[.1,1],[.35,.62],[.65,.24],[1,0]];for(let i=1;i<lv.length;i++){const [a,A]=lv[i-1],[b,B]=lv[i],q=[[-half,a,A],[half,a,A],[half,b,B],[-half,b,B]];for(const n of [0,1,2,0,2,3]){const [t,e,l]=q[n];p.push(...w.at(x+t,y+e*h,d));c.push(1*l*s,.66*l*s,.3*l*s);}}},
      put=(w,x,y,h,s)=>{ramp(w,x,y,h,.31,1.05*s,.58);ramp(w,x,y,h*.7,2.4,.22*s,.6);},glow=(w,x,y,h)=>{ramp(w,x+2.75,y,h,2.4,.32,.24);};
    for(const {w,x,y0,y1} of RIBS){for(const y of [y0,107.8,175.4,236].filter((y,i)=>i?y>y0+20&&y<y1-10:y1-y0>12))put(w,x,y+.4,y>230?30:15,y>230?1.35:1);if(y1>270&&x+3<w.L)glow(w,x,236,44);}
    // and the stone piers of the podium
    const L1=wall([37.15,10.3],[37.15,-13.35]),SF=wall([-16.4,32.6],[13.5,32.6]),MF=wall([34.2,5.3],[34.2,-24.25]);
    for(const x of [.6,5.85,11.5,17.1,22.7])ramp(L1,x,.6,12,.5,.5,.03);for(let x=.8;x<30;x+=5.5)ramp(SF,x,17,13,.8,.55,.03);for(const x of [1.2,7,12.4,17.8,23.1,28.4])ramp(MF,x,16.1,12,.7,.5,.03);
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("color",new T.Float32BufferAttribute(c,3));g.computeVertexNormals();
    const o=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false}));o.name="rib_lamps";o.visible=false;lights.add(o);root.userData.nightOnly=[o];}
  // The single viewer has no street of its own: the pavement runs on a few metres and fades.
  if(k.studio){const r=P.roadside({hk,group:corner,seed:"rosewood"}),o=[[39.8,10.3],[37.4,20],[27,38],[9.8,58],[-12,80.5],[-17,80.5],[-17,-5],[-34.5,-5],[-34.5,-30],[14.5,-45],[24.2,-48.5],[39.8,-41]];
    flat(corner,M.apron,o,.005);r.fade(o,{surface:"bricks",width:1.2,out:7,y:.01,closed:true,side:1});r.finish("rosewood_fade");}
  k.GLOW?.push([M.bulb,.9,3],[M.amber,.75,2],[M.glow,1.1,2.2],[sign.face,.55,1.6]);

  root.userData.afterFinish=()=>{rooms.finish(root);
    const aged=P.weather({hk});aged(M.stone,"stone",{runs:.18,foot:.2,broad:.05,patch:0,salt:0});aged(M.cream,"stone",{runs:.3,foot:.25,broad:.07,patch:0,salt:0});for(const m of [M.slabA,M.slabB])aged(m,"stone",{runs:.08,foot:.1,broad:.07,patch:0,salt:0});aged(M.deck,"concrete",{runs:0,broad:.14,patch:.1,foot:0});aged.finish(root);};
};
