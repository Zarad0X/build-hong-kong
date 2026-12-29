// Rosewood Hong Kong · what only the close models carry: the hotel's court, its doors, the shop under it, the living walls,
// the street corner with the plaque, the roof gardens and the lamps at the feet of the ribs.
// Photographs: court, drive and lanterns 18-09-2022; shop 01-10-2022 and 24-09-2023; east garden 04-03-2023; plaque 05-03-2025.
window.RosewoodClose=k=>{
  const {T,hk,clad,M,std,face,block,wall,flat,rect,root,groups,rooms,RIBS,EDGE,rise,PORCH,TOP,Y}=k,{tower,podium,court}=groups,P=window.HK_PROPS;
  const rnd=hk.rng(20190317),group=name=>{const g=new T.Group();g.name="rosewood_"+name;root.add(g);return g;};
  const door=group("doors"),shopG=group("shop"),plants=group("plants"),corner=group("corner"),lights=group("lights"),street=P.street({hk,detail:"close"});
  const BULBS=[],v=(x,y,z)=>new T.Vector3(x,y,z);
  const add=(o,g,name)=>{o.name=name;o.castShadow=o.receiveShadow=true;g.add(o);return o;};
  Object.assign(M,{
    fans:street.setts("rosewood_fans",0x4a4a4b,[.13,.11],{jitter:.3,vary:.42,gap:.014}),
    kerb:street.granite(),bronzeDark:clad.metal(std("#4a3a2a",.45,.4),{sky:"#8d7657",town:"#33271c",matte:.45,vary:.06,panel:[3,3],joint:0}),
    soffit:clad.metal(std("#4b4a49",.5,.3),{sky:"#77746f",town:"#343332",matte:.4,vary:.08,panel:[1.5,3],joint:10,line:"#1b1b1c"}),
    brass:std("#a98a52",.34,.75),bulb:std("#ffe2ad",.5,0,{emissive:"#ffb24d",emissiveIntensity:.9}),lampGlass:std("#c9d2d0",.12,.1,{transparent:true,opacity:.22,depthWrite:false,side:T.DoubleSide}),
    lobby:std("#1c1712",.12,.1),shopGlass:std("#2a2016",.12,.1),dining:std("#2a2016",.12,.1),fascia:std("#17191c",.6,.1),turf:std("#5f7f34",1),soil:std("#3a3027",1),lawnEdge:std("#1d1e20",.35,.1),
    rail:std("#b9c6c6",.1,.1,{transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide}),plaque:std("#cdbb9b",.6),iron:std("#1f2123",.5,.4),pot:std("#17181a",.3,.1)
  });
  rooms(M.lobby,"hall",{lit:1,lamp:"#ffd49a",wall:"#6d5236",floor:"#4b3a2a",cell:[3.4,4.6],mirror:.22});
  rooms(M.shopGlass,"shop",{lit:1,mirror:.16,cell:[4.2,3]});rooms(M.dining,"hotel",{lit:1,mirror:.2,cell:[4.2,2.6],hang:[.55,.3,0,0],lamp:"#ffcf90"});

  // ---- one bed of leaves for all living walls
  const G=P.grove({group:plants,seed:"rosewood"}),GREENS=[[.62,.78,.42],[.8,.92,.48],[.95,.98,.5],[.5,.66,.38],[.9,.78,.52],[.7,.62,.45]];
  const leaf=(at,n,s)=>{const p=at,patch=Math.sin(p[0]*.9+p[1]*1.7)+Math.sin(p[2]*1.1-p[1]*.8),c=GREENS[Math.min(5,Math.max(0,Math.floor((patch+2)/4*5+rnd()*1.6-.3)))],l=.75+rnd()*.45;G.clip(v(...p),v(...n).normalize(),s,c.map(x=>x*l),rnd);};
  const leaves=(w,a,b,y0,y1,d,per=7,size=.55)=>{const n=Math.round((b-a)*(y1-y0)*per);for(let i=0;i<n;i++){const y=y0+rnd()*(y1-y0),o=rnd()*rnd()*.28;leaf(w.at(a+rnd()*(b-a),y,d+o),[w.n[0],.25,w.n[1]],size*(.75+rnd()*.5));}};

  // ---- the court: fans of small black setts, a pale granite kerb, planted parapet
  const at=(p,q,t)=>p.map((c,i)=>c+(q[i]-c)*t);
  // strips 0.3 m wide let the rows bend; the rows of a fan are 2.4 m across and rise 0.62 m
  const fan=x=>{const t=((x/2.4)%1+1)%1*2-1;return .62*Math.sqrt(Math.max(0,1-t*t*.86));};
  function setts(g,m,pts){
    let x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0]));const n=Math.ceil((x1-x0)/.3);x1=x0+n*.3;
    const cut=(poly,x,keep)=>{const o=[];poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length],a=(p[0]-x)*keep>=0,b=(q[0]-x)*keep>=0;if(a)o.push(p);if(a!==b)o.push(at(p,q,(x-p[0])/(q[0]-p[0])));});return o;};
    for(const t of T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(p[0],-p[2])),[])){const tri=t.map(i=>pts[i]);
      for(let i=0;i<n;i++){const a=x0+i*.3,b=a+.3;let s=cut(tri,a,1);if(s.length>2)s=cut(s,b,-1);if(s.length<3)continue;
        let A=0;s.forEach((p,j)=>{const q=s[(j+1)%s.length];A+=p[0]*q[2]-q[0]*p[2];});if(A>0)s.reverse();face(g,m,s,s.map(p=>[p[0],p[2]+fan(p[0]===b?b-1e-4:p[0])]));}}
  }
  const ys=[...rise,Y,Y,8.6,8.3,6.2,6.2];
  setts(court,M.fans,[...EDGE,[-16.4,28.7],[18.7,28.7],[18.7,21.9],[25.2,21.9],[25.2,5],[37.1,5]].map((p,i)=>[p[0],ys[i]+.03,p[1]]));
  // parapet: cream wall towards the court, coping, ivy hanging over it on both sides
  EDGE.slice(1).forEach((q,i)=>{const p=EDGE[i],h=(rise[i]+rise[i+1])/2,o=wall(q,p),w=wall(p,q);
    w.pane(court,M.cream,0,w.L,h-.6,h+1.1,.62);w.bar(court,M.cream,0,w.L,h+1.1,h+1.18,.3,.68);w.bar(court,M.kerb,0,w.L,h-.2,h+.14,.62,.95);
    o.lid(court,M.soil,0,o.L,h+1.06,-.36,.05);leaves(o,.4,o.L-.4,h-1.75,h+1.3,.05,8,.6);leaves(w,.5,w.L-.5,h+.75,h+1.3,.66,5,.36);
    if(i>0)lantern(court,...o.at(0,0,.1).filter((_,j)=>j!==1),h+1.5,1);});
  // glass lantern on splayed bronze feet, eight warm globes in it
  function lantern(g,x,z,y,s,hang=false){
    const L=1.05*s,b=.56*s,t=.36*s,yb=hang?y-L:y+.38*s,yt=yb+L,q=(r,h)=>[0,1,2,3].map(i=>[x+(i%3?r:-r),h,z+(i<2?r:-r)]),lo=q(b,yb),hi=q(t,yt);
    for(let i=0;i<4;i++){const j=(i+1)%4;face(g,M.lampGlass,[lo[i],lo[j],hi[j],hi[i]]);rod(g,M.brass,lo[i],hi[i],.022*s);rod(g,M.brass,lo[i],lo[j],.026*s);rod(g,M.brass,hi[i],hi[j],.026*s);if(!hang)rod(g,M.brass,[x,y,z],lo[i],.03*s);}
    face(g,M.brass,[lo[0],lo[1],lo[2],lo[3]]);rod(g,M.brass,[x,hang?yt:yb,z],[x,hang?y+.5:yt,z],.02*s);
    for(let i=0;i<(hang?3:6);i++){const a=i*2.4,r=.2*s;BULBS.push([x+Math.cos(a)*r,yb+(.25+.55*(i%2))*L,z+Math.sin(a)*r,.09*s]);}
  }
  function rod(g,m,a,b,r){const A=v(...a),B=v(...b),d=B.clone().sub(A).normalize(),u=Math.abs(d.y)<.9?v(0,1,0):v(1,0,0),s=u.clone().cross(d).normalize().multiplyScalar(r),t=d.clone().cross(s),c=[s,t,s.clone().negate(),t.clone().negate()];
    for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4];face(g,m,[[A.x+p.x,A.y+p.y,A.z+p.z],[A.x+q.x,A.y+q.y,A.z+q.z],[B.x+q.x,B.y+q.y,B.z+q.z],[B.x+p.x,B.y+p.y,B.z+p.z]]);}}

  // the lawn in the middle with its bronze: two sharp sails of folded sheet on a low black plinth
  {const cx=.5,cz=51,ring=(r,s)=>Array.from({length:32},(_,i)=>{const a=-i/32*Math.PI*2;return [cx+Math.cos(a)*r,cz+Math.sin(a)*r*s];}),o=ring(5,.72),i=ring(4.7,.70);
    flat(court,M.lawnEdge,o,Y+.3);flat(court,M.turf,i,Y+.34);o.forEach((p,j)=>{const q=o[(j+1)%32],w=wall(q,p);w.pane(court,M.lawnEdge,0,w.L,Y,Y+.3);const u=wall(p,q);u.pane(court,M.lawnEdge,0,u.L,Y,Y+.3);});
    block(court,M.lawnEdge,cx-1.9,cx+1.9,Y+.34,Y+.8,cz-.9,cz+.9,"u");
    const y=Y+.8,fold=(a)=>{for(const t of [a,[...a].reverse()])face(court,M.brass,t.map(([x,h,z])=>[cx+x,y+h,cz+z]));};
    fold([[-1.7,0,.2],[-.15,0,-.35],[-.3,1.9,-.3],[-.95,3.05,0]]);fold([[-1.7,0,.2],[-.95,3.05,0],[-1.75,1.5,.25]]);fold([[-.15,0,-.35],[.25,0,.45],[.05,2.0,.35],[-.3,1.9,-.3]]);
    fold([[.25,0,.45],[1.75,0,-.2],[1.35,2.35,-.1],[.45,1.35,.35]]);fold([[1.75,0,-.2],[1.95,1.05,-.3],[1.35,2.35,-.1]]);}

  // ---- under the porch: metal soffit with drum lamps, glass wall with clipped plants before it
  flat(court,M.soffit,PORCH,14.66,false);
  const drums=[];for(let x=-13.5;x<12;x+=3)for(let z=31.4;z<39.5;z+=2.7)drums.push([x+((Math.round(z)%2)?.9:0),14.66,z]);
  for(let z=43;z<59;z+=3.2)drums.push([-14.2,13.02,z]);
  // hotel entrance on the west side: stone piers, a thin dark canopy, a deep black recess with lit doors
  const X=-15.75;
  {const w=wall([X,30.9],[X,58.5].map(c=>c));const f=wall([X,60],[X,30.9]);
    for(const z of [31.6,37.3,43,48.7,54.4,59.4])block(door,M.stone,X-.1,X+1.7,Y,14.6,z-.8,z+.8,"tu");
    f.pane(door,M.stone,0,f.L,13.3,16.4,.02);f.bar(door,M.canopy,.2,f.L-.2,13.02,13.4,1.7,4.6);f.lid(door,M.soffit,.2,f.L-.2,13.0,0,4.6,false);f.bar(door,M.rail,.2,f.L-.2,13.4,13.44,4.55,4.9);
    for(const [z,kind] of [[34.45,"wall"],[40.15,"doors"],[45.85,"doors"],[51.55,"wall"],[56.9,"glass"]]){const a=60-z-2.05,b=60-z+2.05;
      f.pane(door,M.bronzeDark,a,b,12.2,13.3,.1);
      if(kind==="wall"){f.pane(door,M.stone,a,b,Y,12.2,.1);continue;}
      f.pane(door,M.lobby,a+.12,b-.12,Y,12.1,.12);
      for(const t of [a,a+.68,(a+b)/2,b-.68,b-.0])f.bar(door,M.bronzeDark,t-.06,t+.06,Y,12.2,.1,.3,true,false);f.bar(door,M.bronzeDark,a,b,11.4,11.5,.1,.26);f.bar(door,M.bronzeDark,a,b,Y,Y+.16,.1,.28);
      if(kind==="doors")for(const s of [-1,1])f.bar(door,M.brass,(a+b)/2+s*.17-.025,(a+b)/2+s*.17+.025,Y+.7,Y+2.3,.34,.4);}
    for(const z of [37.3,43,48.7])lantern(door,X+3.3,z+2.85,12.5,.8,true);}
  {const w=wall([-14.6,28.8],[13.2,28.8]);w.pane(door,M.lobby,0,w.L,Y,13.6,.05);w.pane(door,M.bronzeDark,0,w.L,13.6,14.7,.05);for(let t=0;t<=w.L;t+=1.85)w.bar(door,M.bronzeDark,t-.05,t+.05,Y,13.6,.05,.25,true,false);w.bar(door,M.bronzeDark,0,w.L,11.9,12.0,.05,.2);
    w.bar(door,M.kerb,0,w.L,Y,Y+.18,.05,2.1);}
  // round clipped shrubs in black pots along both sides
  const ball=(x,y,z,r,g=podium)=>{for(let i=0;i<Math.round(230*r*r*4);i++){const a=rnd()*6.283,c=rnd()*1.75-.75,s=Math.sqrt(Math.max(0,1-c*c)),n=[Math.cos(a)*s,c,Math.sin(a)*s];const l=.6+.4*Math.max(0,c+.4)*rnd()+.2;G.clip(v(x+n[0]*r,y+n[1]*r,z+n[2]*r),v(...n),.3,[.62*l,.8*l,.42*l],rnd);}
    const o=new T.Mesh(new T.IcosahedronGeometry(r*.93,1),M.hedge);o.position.set(x,y,z);add(o,plants,"ball");};
  const pot=(x,z,y=Y)=>{block(plants,M.pot,x-.3,x+.3,y,y+.6,z-.3,z+.3,"u");ball(x,y+.98,z,.46);};
  for(const z of [32.9,36,41.4,44.6,47.1,50.2,53])pot(X+2.4,z);for(let x=-11.8;x<13;x+=5.5)pot(x,30.1);
  // hedge at the far end of the front, against the museum
  {const w=wall([X+.6,70],[X+.6,60.4]);block(plants,M.hedge,X-.1,X+.5,Y,Y+1.5,60.4,70,"u");leaves(w,0,w.L,Y,Y+1.55,-.08,14,.32);}

  // ---- the shop under the curve: two storeys between dark split-faced stone, black band with the name
  EDGE.slice(1).forEach((q,i)=>{if(i<6)return;const w=wall(q,EDGE[i]),h=(rise[i]+rise[i+1])/2,D=-1.7,e=h-3.5,a=1.1,b=w.L-1.1;
    w.pane(shopG,M.shopGlass,a,b,.35,2.5,D);w.bar(shopG,M.kerb,a,b,0,.35,D,D+.12);w.bar(shopG,M.fascia,a,b,2.5,3.35,D-.1,D+.25);w.pane(shopG,M.dining,a,b,3.35,e,D);
    for(let n=Math.round((b-a)/1.7),j=0;j<=n;j++){const t=a+(b-a)*j/n;w.bar(shopG,M.iron,t-.035,t+.035,.35,2.5,D,D+.12,true,false);w.bar(shopG,M.iron,t-.035,t+.035,3.35,e,D,D+.12,true,false);}
    sign(shopG,w,"FORTNUM & MASON",(a+b)/2,2.93,Math.min(b-a-.5,5.4),D+.27,.3);
    for(let t=a+1;t<b;t+=2.4){const p=w.at(t,e-.06,-.7);drums.push([p[0],p[1],p[2]]);}
    w.bar(shopG,M.cream,a,b,0,.5,.7,1.15);leavesBox(w,a,b,.5,1.05,.72,1.13);});
  function leavesBox(w,a,b,y0,y1,d0,d1){w.bar(plants,M.hedge,a,b,y0-.1,y1-.06,d0+.05,d1-.05);leaves(w,a,b,y0,y1,d1-.12,16,.28);for(let i=0;i<(b-a)*9;i++)leaf(w.at(a+rnd()*(b-a),y1-.02,d0+rnd()*(d1-d0)),[0,1,0],.28);}
  // solid illuminated letters: a lit face before three dark ones
  function sign(g,w,text,x,y,width,d,size){
    const key="rosewood-"+text;sign.maps??={};const map=sign.maps[key]??=(()=>{const c=document.createElement("canvas");c.width=1024;c.height=96;const x=c.getContext("2d");x.font='bold 84px "Bodoni 72","Times New Roman",serif';x.textAlign="center";x.textBaseline="middle";x.fillStyle="#fff";x.fillText(text,512,50,1010);const t=new T.CanvasTexture(c);t.anisotropy=8;return t;})();
    sign.face??=new T.MeshStandardMaterial({color:"#fffdf4",emissive:"#f6f4dc",emissiveIntensity:.55,alphaTest:.5,alphaMap:map,transparent:false,roughness:.5});sign.edge??=new T.MeshStandardMaterial({color:"#8f8d82",alphaTest:.5,alphaMap:map,roughness:.6});sign.all??=[];
    const h=width*96/1024;for(let i=0;i<4;i++)w.pane(g,i<3?sign.edge:sign.face,x-width/2,x+width/2,y-h/2,y+h/2,d+i*.025,[[0,0],[1,0],[1,1],[0,1]]);}
  // the large name over the green wall
  {const w=wall(EDGE[8],EDGE[7]);sign(shopG,w,"FORTNUM & MASON",w.L/2,Y-.55,9.2,.62,1);}

  // ---- east garden: living-wall columns eleven metres high before the openings, planters behind, flag poles
  for(const z of [7.3,1.6,-4,-9.6,-15.2,-20.6,-26.7,-32.4,-37.8]){const x=38.2,top=10.6+rnd()*1.2,n=12;
    for(let i=0;i<n;i++){const a=i/n*6.283,b=(i+1)/n*6.283,f=t=>[x+Math.cos(-t)*.72,z+Math.sin(-t)*.98];const w=wall(f(a),f(b));w.pane(plants,M.hedge,0,w.L,.4,top);leaves(w,0,w.L,.5,top+.25,0,8,.55);}
    for(let i=0;i<22;i++){const a=rnd()*6.283,r=Math.sqrt(rnd());leaf([x+Math.cos(a)*r*.7,top+.05,z+Math.sin(a)*r*.95],[0,1,0],.5);}}
  block(podium,M.cream,36.9,39.6,0,.55,-40,9.8,"u");for(let i=0;i<9;i++)G.shrubs([[39.1,.55,9-i*5.6],[39.1,.55,9-i*5.6-4.6]],{height:.7+rnd()*.4,kind:["light","green","striped"][i%3],seed:i});
  for(const z of [4.5,-1.2,-6.8]){const x=40.6;rod(podium,M.fin,[x,0,z],[x,9.5,z],.05);}
  // glass balustrades on the ledges of the stone frames
  const rail=(p,q,y)=>{const w=wall(p,q);w.pane(podium,M.rail,0,w.L,y,y+1.05,-.12);w.bar(podium,M.fin,0,w.L,y+1.03,y+1.07,-.15,-.09);};
  rail([37.1,10.3],[37.1,-13.3],15.95);rail([33.9,10.2],[37.1,10.2],15.95);rail([35.65,-.6],[35.65,-18.8],26.65);rail([34.15,5.3],[34.15,-24.2],31.65);

  // ---- Salisbury Road corner: the wall with the plaque, a glass canopy on ties, amber lamps, clipped ball in a planter
  {const A=[-27.9,-19.9],B=[-26.6,-6],w=wall(A,B),x=2.6;w.pane(corner,M.plaque,x-.95,x+.95,1.35,2.35,.03);w.bar(corner,M.bronzeDark,x-.97,x+.97,2.33,2.4,0,.12);
    words(corner,w,x,1.85,1.7,.045);
    const C=[-34,-26.9],Z=[-15.4,-7.2],y=4.6;block(corner,M.canopy,C[0]+.1,C[1],y-.02,y+.06,Z[0]+.1,Z[1]-.1,"");
    for(const [p,q] of [[[C[0],Z[0]],[C[0],Z[1]]],[[C[0],Z[1]],[C[1],Z[1]]],[[C[1],Z[0]],[C[0],Z[0]]]]){const e=wall(p,q);const o=e.n[0]*(C[0]+C[1]-2*p[0])+e.n[1]*(Z[0]+Z[1]-2*p[1])>0?wall(q,p):e;o.bar(corner,M.fin,0,o.L,y-.14,y+.16,-.1,.03);
      for(let t=.3;t<o.L;t+=.45){const c=o.at(t,y+.01,.04),r=.1;face(corner,M.iron,[[-r,0],[0,-r],[r,0],[0,r]].map(([a,b])=>[c[0]+o.u[0]*a,c[1]+b,c[2]+o.u[1]*a]));}}
    for(const z of [-13.4,-9.2])rod(corner,M.fin,[-32.4,y+.1,z],[-27.2,7.7,z],.03);
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){const cx=-33+i*1.55,cz=-14.4+j*2.05;drums.push([cx,y-.02,cz,.16]);}
    block(corner,M.pot,-29.4,-28,0,.75,-9.6,-8.2,"u");ball(-28.7,1.35,-8.9,.72);}
  function words(g,w,x,y,width,d){const c=document.createElement("canvas");c.width=768;c.height=384;const q=c.getContext("2d");q.fillStyle="#3a3027";q.textAlign="center";q.font='46px "Songti TC","Noto Serif TC",serif';q.fillText("香港瑰麗酒店",384,96);q.font='92px "Optima","Georgia",serif';q.letterSpacing="10px";q.fillText("ROSEWOOD",384,220,720);q.font='42px "Optima","Georgia",serif';q.fillText("HONG KONG",384,316);
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;const m=new T.MeshStandardMaterial({map,transparent:true,depthWrite:false,roughness:.6});w.pane(g,m,x-width/2,x+width/2,y-width/4,y+width/4,d,[[0,0],[1,0],[1,1],[0,1]]);}

  // drum lamps and globes, one mesh each
  {const g=new T.CylinderGeometry(.11,.11,.24,10),m=new T.InstancedMesh(g,M.iron,drums.length),b=new T.InstancedMesh(new T.CylinderGeometry(.095,.095,.05,10),M.bulb,drums.length),o=new T.Object3D();
    drums.forEach(([x,y,z],i)=>{o.position.set(x,y-.12,z);o.updateMatrix();m.setMatrixAt(i,o.matrix);o.position.y=y-.25;o.updateMatrix();b.setMatrixAt(i,o.matrix);});add(m,lights,"drums");add(b,lights,"drum_light");b.castShadow=false;
    const s=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),M.bulb,BULBS.length);BULBS.forEach(([x,y,z,r],i)=>{o.position.set(x,y,z);o.scale.setScalar(r);o.updateMatrix();s.setMatrixAt(i,o.matrix);});s.castShadow=false;add(s,lights,"globes").castShadow=false;}

  // ---- gardens on the steps, and the arm of the cleaning cradle over the north side
  for(const [x0,x1,y,z0,z1,h] of [[23.4,24.9,TOP.E,5.8,21.6,1.6],[-12,17.8,TOP.N,-31.2,-30.2,1],[-16.5,12.5,TOP.LOW,30.6,31.6,1.1],[-21.5,-11,TOP.MW,12,15.5,1.8],[-11,17.8,TOP.CORE,20.2,22,1.4],[27,33,31.2,-22,-8,1.6],[20,28,31.2,-39.5,-33,1.7],[4,17,31.2,-37,-32.5,1.6]]){const long=x1-x0>z1-z0,n=Math.max(1,Math.round((long?z1-z0:x1-x0)/1.6)),base=y<40?y+1.3:y+.6;
    for(let j=0;j<n;j++){const c=(j+.5)/n;const l=long?[[x0+.3,base,z0+(z1-z0)*c],[x1-.3,base,z0+(z1-z0)*c]]:[[x0+(x1-x0)*c,base,z0+.3],[x0+(x1-x0)*c,base,z1-.3]];G.shrubs(l,{height:h*(.7+rnd()*.5),width:1.3,kind:["green","light","dark"][(j+Math.round(y))%3],seed:Math.round(y)+j});}}
  for(const [x,z,h] of [[25,-36.5,3.6],[22,-35,3],[30,-12,3.4],[31,-18,2.8],[9,-35,3.2]])G.tree(x,32.4,z,h,{kind:"camphor",spread:h*.8,seed:x});
  {const y=278.6,z=-24.5;block(tower,M.fin,0,3,262,264.5,z-1.5,z+1.5,"u");rod(tower,M.fin,[1.5,264.5,z],[1.5,y+1,z],.45);rod(tower,M.fin,[6.6,y,z-5],[-2,y+5,z-5],.28);rod(tower,M.fin,[1.5,y+1,z],[1.5,y+3,z-5],.3);}

  G.plant("rosewood");

  // ---- night: pink-white light climbing the ribs from the foot of every tier
  {const p=[],c=[],put=(w,x,y,h,s)=>{const L=[[-.29,y],[.29,y],[.2,y+h*.35],[-.2,y+h*.35],[.05,y+h],[-.05,y+h]],B=[1,1,.42,.42,0,0],T3=[0,1,2,0,2,3,3,2,4,3,4,5];for(const i of T3){p.push(...w.at(x+L[i][0],L[i][1],.6));c.push(1*B[i]*s,.8*B[i]*s,.66*B[i]*s);}};
    for(const {w,x,y0,y1} of RIBS){for(const y of [y0,107.8,175.4,236].filter((y,i)=>i?y>y0+20&&y<y1-10:y1-y0>12))put(w,x,y+.4,13,1);}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("color",new T.Float32BufferAttribute(c,3));g.computeVertexNormals();
    const o=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false}));o.name="rib_lamps";o.visible=false;lights.add(o);root.userData.nightOnly=[o];}
  k.GLOW?.push([M.bulb,.9,3],[sign.face,.55,1.6]);

  root.userData.afterFinish=()=>{rooms.finish(root);
    const aged=P.weather({hk});aged(M.stone,"stone",{runs:.18,foot:.2,broad:.05,patch:0,salt:0});aged(M.cream,"stone",{runs:.3,foot:.25,broad:.07,patch:0,salt:0});aged(M.deck,"concrete",{runs:0,broad:.14,patch:.1,foot:0});aged.finish(root);};
};
