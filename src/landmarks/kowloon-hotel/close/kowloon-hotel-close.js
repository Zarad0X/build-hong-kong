// The Kowloon Hotel, near: cross bars of the folded glass, forecourt and lobby on Middle Road, the way into the arcade on
// Nathan Road, the clothes shop, the shop fronts on Hankow Road, solid letters, stains.
// Autumn and winter 2022 (photographs 01, 02, 06, 07, 08, 16 of the note). Goods and pictures are our own. Where the lobby's
// walls stand and how the shops go on behind their fronts is an estimate.
window.KowloonHotelClose=k=>{
  const {T,hk,clad,M,std,face,block,wall,flat,rod,rooms,facets,poster,groups,fonts,W,K}=k,{tower,podium,shops,court,ground}=groups,{TOP,Y0,ROW,SILL,SPAN,LAST,CY,GZ,CZ,CR,CX,EAVE,CEIL}=K,{EW,EN,WW,WS}=W;
  const r=hk.rng(20221217),floor=(g,m,x0,x1,z0,z1,y,k=3)=>face(g,m,[[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]],[[x0/k,-z1/k],[x1/k,-z1/k],[x1/k,-z0/k],[x0/k,-z0/k]]),pick=a=>a[Math.floor(r()*a.length)],lit=(c,i,e=c,rough=.7)=>std(c,rough,0,{emissive:e,emissiveIntensity:i}),pic=(w,h,paint,i=.35,more={})=>{const map=hk.canvas(w,h,paint);return std("#fff",.6,0,{map,emissive:"#fff",emissiveMap:map,emissiveIntensity:i,...more});};
  const see=std("#2c3a3c",.05,.1,{transparent:true,opacity:.16,depthWrite:false}),steel=std("#b9bcbc",.28,.7),lampM=new T.MeshBasicMaterial({color:"#fff1d6"}),gold=new T.MeshBasicMaterial({color:"#ffcf85"}),
    // cream marble in long slabs with fine streaks along them (13.jpg, 15.jpg); black marble with white veins (13.jpg)
    marble=pic(1024,1024,(c,w,h)=>{for(let j=0;j<5;j++)for(let i=-1;i<3;i++){const x=(i+(j%2)*.5)*w/2,y=j*h/5,v=r()*12;c.fillStyle=`rgb(${200+v},${180+v},${150+v})`;c.fillRect(x,y,w/2,h/5);c.save();c.beginPath();c.rect(x,y,w/2,h/5);c.clip();for(let k=0;k<34;k++){c.strokeStyle=r()>.4?"rgba(150,122,92,.20)":"rgba(240,228,206,.35)";c.lineWidth=.6+r()*4;const q=y+r()*h/5;c.beginPath();c.moveTo(x,q);c.bezierCurveTo(x+w/6,q+(r()-.5)*16,x+w/3,q+(r()-.5)*16,x+w/2,q+(r()-.5)*20);c.stroke();}c.restore();c.fillStyle="#8d7b62";c.fillRect(x,y,w/2,1.5);c.fillRect(x,y,1.5,h/5);}},.16,{roughness:.22}),
    nero=pic(1024,512,(c,w,h)=>{c.fillStyle="#161616";c.fillRect(0,0,w,h);for(let k=0;k<70;k++){let x=r()*w,y=r()*h,a=.5+r()*.6;c.strokeStyle=`rgba(235,235,230,${.12+r()*.6})`;c.lineWidth=.5+r()*r()*5;c.beginPath();c.moveTo(x,y);for(let q=0;q<9;q++){x+=Math.cos(a)*(16+r()*34);y+=Math.sin(a)*(8+r()*26);a+=(r()-.5)*1.5;c.lineTo(x,y);}c.stroke();}},.10,{roughness:.16}),
    ceil=lit("#cfc7b8",.22,"#ffe9c8"),warm=lit("#b99b74",.30,"#e0a865"),cream=lit("#bfae88",.24,"#e6c88e"),chain=pic(1024,512,(c,w,h)=>{c.fillStyle="#2c241d";c.fillRect(0,0,w,h);for(let x=0;x<w;x+=3+r()*3){const v=60+r()*85;c.fillStyle=`rgba(${v*1.12},${v*.95},${v*.76},.85)`;c.fillRect(x,0,1.2+r()*1.4,h);}for(let i=0;i<14;i++){const x=r()*w,g=c.createLinearGradient(x,0,x+70,0);g.addColorStop(0,"#0000");g.addColorStop(.5,i%2?"#0a080766":"#d9b98033");g.addColorStop(1,"#0000");c.fillStyle=g;c.fillRect(x,0,70,h);}const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#ffd69a66");g.addColorStop(.35,"#0000");c.fillStyle=g;c.fillRect(0,0,w,h);},.34,{roughness:.5,metalness:.2}),
    blackStone=clad.tile(std("#1b1a1a",.12,.05),{color:"#1b1a1a",second:"#2c2a29",share:.3,grout:"#0c0c0c",size:[1200,900],joint:3,bond:0,vary:.2,gloss:.35}),carpet=std("#2c2624",.98),soffitDark=std("#23262b",.35,.2),leather=std("#2b2320",.55),wood=std("#7b5a3c",.6),green=std("#3e6b2c",1),leafy=std("#34502a",1),greyPot=std("#7c7b79",.7),mat=std("#463b36",.98),shutterM=clad.metal(std("#a9aba9",.5,.4),{sky:"#c4c7c6",town:"#838684",ribs:{pitch:90,width:62,depth:26,run:"across",behind:.45},matte:.6,vary:.05}),
    darkMirror=clad.metal(std("#33302c",.12,.8),{sky:"#4e483f",town:"#241f1a",finish:"polished",matte:.1,vary:.05,across:12,roofs:8}),hoard=std("#d9d5cd",.8),dusk=std("#4a4037",.85,0,{emissive:"#5a4632",emissiveIntensity:.25}),mull=std("#1d1f20",.45,.4),bronze=std("#6b5138",.35,.6);
  Object.assign(M,{nero,dusk,soffitDark,see,steel,marble,ceil,warm,cream,chain,blackStone,carpet,leather,wood,green,leafy,greyPot,mat,shutterM,darkMirror,hoard,mull,bronze});

  // ---- cross bars of the folded glass: they stand out a little and show as teeth along the edge (03.jpg)
  for(const w of facets){
    const lo=w.y0+.1,ys=[];for(let i=0;i<16;i++){const y=SILL-ROW*i;ys.push(y,y-SPAN);}ys.push(LAST,55.3);
    for(const y of ys)if(y>lo)w.bar(tower,M.line,-.03,w.L+.03,y-.035,y+.035,0,.075,false);
  }

  // Letters with a body: thin slices of the same word one behind the other, bright face, dark sides.
  function letters(g,w,text,t0,t1,y0,y1,d,ink,font,weight,{side="#2a2520",glow=0,deep=.06,slices=6,extra}={}){
    const H=256,WD=Math.round(H*(t1-t0)/(y1-y0)),draw=col=>hk.canvas(WD,H,(c)=>{c.font=`${weight} 200px ${font}`;c.textBaseline="alphabetic";const m=c.measureText(text),u=m.actualBoundingBoxAscent,v=m.actualBoundingBoxDescent,l=m.actualBoundingBoxLeft,W0=l+m.actualBoundingBoxRight;c.setTransform((WD-8)/W0,0,0,(H-8)/(u+v),4,4);c.fillStyle=col;c.fillText(text,l,u);extra?.(c);});
    const face_=draw(ink),mk=(map,more)=>std("#fff",.4,.1,{map,alphaTest:.5,...more}),front=mk(face_,glow?{emissive:"#fff",emissiveMap:face_,emissiveIntensity:glow}:{}),body=mk(draw(side),{}),geo=new T.PlaneGeometry(t1-t0,y1-y0);
    for(let i=0;i<slices;i++){const m=new T.Mesh(geo,i===slices-1?front:body);m.position.set(...w.at((t0+t1)/2,(y0+y1)/2,d+deep*i/(slices-1)));m.rotation.y=w.turn;m.castShadow=i===slices-1;m.name="kowloon-hotel_letters";g.add(m);}
  }
  const plate=(g,w,t0,t1,y0,y1,d,m)=>w.pane(g,m,t0,t1,y0,y1,d,(t,y)=>[(t-t0)/(t1-t0),(y-y0)/(y1-y0)]);

  // ---- ★ ceiling of prism lamps: strips of glass pyramids on the diagonal, dark mirror between them (06.jpg, 07.jpg)
  const LX0=-28,LX1=26,LZ=-6.2;
  flat(court,darkMirror,[[-35.5,EAVE],[36.6,EAVE],[36.6,GZ],[LX1,GZ],[LX1,LZ],[LX0,LZ],[LX0,GZ],[-35.5,GZ]],CY+.02,false);
  {const s=.30,pyr=new T.ConeGeometry(s*.70,.17,4,1,true);pyr.rotateX(Math.PI);const spots=[],lamps=[],q=Math.SQRT1_2,PITCH=2.7;
    for(let b=-40;b<40;b++)for(let n=0;n<8;n++)for(let a=-130;a<130;a++){const B=b*PITCH+.15+n*s,A=a*s,x=(A+B)*q,z=(B-A)*q;if(x<-35.2||x>36.3||z>EAVE-.2||z<LZ+.2||(z<GZ&&(x<LX0+.2||x>LX1-.2)))continue;if(CX.some(c=>Math.hypot(x-c,z-CZ)<CR+.1))continue;
      const l=.5+.5*Math.cos((a+n*3)*Math.PI/7);spots.push([x,z,l]);if(n===4&&(a+b*4)%7===0)lamps.push([x,z]);}
    // what one sees in cast glass over a lamp: bent bands, dark in the corners, white where the lamp stands behind
    const cast=hk.canvas(512,256,(c,w,h)=>{c.fillStyle="#6d6048";c.fillRect(0,0,w,h);for(let i=0;i<4;i++){const x=i*w/4;for(let j=0;j<26;j++){const y=r()*h,l=r();c.strokeStyle=l>.8?"#fffaf0":l>.55?"#d9c9a6":l>.3?"#8f7f62":"#241e16";c.globalAlpha=.35+.5*r();c.lineWidth=2+r()*11;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+w/8,y+(r()-.5)*70,x+w/4,y+(r()-.5)*30);c.stroke();}c.globalAlpha=1;const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#0000");g.addColorStop(.8,"#0000");g.addColorStop(1,"#120e08");c.fillStyle=g;c.fillRect(x,0,w/4,h);c.fillStyle="#1d1810";c.fillRect(x,0,3,h);}});
    const glassy=new T.MeshBasicMaterial({map:cast}),im=new T.InstancedMesh(pyr,glassy,spots.length),o=new T.Object3D(),c=new T.Color();
    spots.forEach(([x,z,l],i)=>{o.position.set(x,CY-.07,z);o.rotation.set(0,0,0);o.updateMatrix();im.setMatrixAt(i,o.matrix);const v=.30+1.05*l*l*l+.30*r();im.setColorAt(i,c.setRGB(v,v*(.84+.05*r()),v*(.62+.12*r())));});im.name="kowloon-hotel_prisms";court.add(im);
    const lm=new T.InstancedMesh(new T.CylinderGeometry(.17,.17,.02,10),lampM,lamps.length);lamps.forEach(([x,z],i)=>{o.position.set(x,CY-.155,z);o.updateMatrix();lm.setMatrixAt(i,o.matrix);});lm.name="kowloon-hotel_lamps";court.add(lm);}
  // rings at the foot and head of the columns
  for(const x of CX){const g=new T.CylinderGeometry(CR+.05,CR+.09,.22,36),m=new T.Mesh(g,marble);m.position.set(x,.13,CZ);m.name="kowloon-hotel_foot";m.receiveShadow=true;court.add(m);const h=new T.Mesh(new T.CylinderGeometry(CR+.03,CR+.03,.10,36,1,true),mull);h.position.set(x,CY-.06,CZ);h.name="kowloon-hotel_head";court.add(h);}
  // glass wall of the lobby: tall sheets edge to edge, two pairs of sliding doors with dark mats
  const G=wall([-35.5,GZ],[36.6,GZ]),doors=[[33.2,36.4],[47.2,50.4]];
  G.pane(court,see,7.5,G.L-10.6,.06,CY);G.pane(court,blackStone,0,7.5,0,CY);G.pane(court,blackStone,G.L-10.6,G.L,0,CY);
  for(let t=7.5;t<=G.L-10.5;t+=1.5)G.bar(court,steel,t-.005,t+.005,.05,CY,0,.012,true,false);G.bar(court,steel,7.5,G.L-10.6,.02,.12,-.03,.04,false);G.bar(court,mull,7.5,G.L-10.6,CY-.12,CY,-.03,.04,false);
  for(const [a,b] of doors){G.bar(court,mull,a-.02,b+.02,2.5,2.57,-.03,.04);for(const t of [a,(a+b)/2,b])G.bar(court,steel,t-.012,t+.012,.05,2.5,-.012,.02,true,false);for(const t of [(a+b)/2-.18,(a+b)/2+.18])rod(court,steel,G.at(t,.85,.12),G.at(t,1.55,.12),.014,.014,8);
    const p=[G.at(a,.06,.05),G.at(b,.06,.05),G.at(b,.06,1.9),G.at(a,.06,1.9)];face(court,mat,p.reverse());face(court,mat,[G.at(a,.06,-.1),G.at(a,.06,-1.7),G.at(b,.06,-1.7),G.at(b,.06,-.1)].reverse());}
  // the lobby
  floor(court,marble,LX0,LX1,LZ,GZ,.055);marble.map.wrapT=T.RepeatWrapping;marble.color.setRGB(.80,.63,.56);marble.emissive.setRGB(.80,.62,.55);
  {const B=wall([LX1,LZ],[LX0,LZ]).L,back=wall([LX0,LZ],[LX1,LZ]),west=wall([LX0,GZ],[LX0,LZ]),east=wall([LX1,LZ],[LX1,GZ]);
    // seen from inside, so the back wall faces +Z
    const cu=(t,y)=>[t/3.2,y/CY],NICHE=[24.5,42];back.pane(court,chain,0,NICHE[0],0,CY,0,cu);back.pane(court,chain,NICHE[1],B,0,CY,0,cu);
    for(const [w,L] of [[west,west.L],[east,east.L]]){const v=w;v.pane(court,chain,0,L,0,CY,0,cu);}
    // behind the desk: a dark recess with sheets of painted glass, washes of orange and yellow on pale grey. It hangs there in 2018
    // (13.jpg) and through the doors in December 2022 (06.jpg); the painting is our own, only its colours are theirs.
    const wash=pic(2048,420,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);[["#c9cbbd",0],["#d5cfb8",.2],["#d9c79a",.45],["#c7c2ab",.7],["#cfae84",1]].forEach(([q,a])=>g.addColorStop(a,q));c.fillStyle=g;c.fillRect(0,0,w,h);c.filter="blur(5px)";
        for(let i=0;i<120;i++){const x=w*(.12+.86*r()),y=h*r()*r(),a=30+r()*190,b=12+r()*90;c.globalAlpha=.10+r()*.34;c.fillStyle=["#e07a35","#e8a23c","#ecc443","#c9502e","#f0d98a","#b9bdb2"][Math.floor(r()*6)];c.fillRect(x,y,a,b);}c.filter="blur(1.2px)";c.globalAlpha=.9;
        for(const [x,y,a,b,q] of [[.09,.32,.045,.2,"#20201f"],[.135,.52,.04,.2,"#23211f"],[.135,.32,.04,.2,"#e6e2d3"],[.09,.52,.045,.2,"#d8d4c4"],[.085,.06,.14,.2,"#d8683d"],[.62,.40,.05,.24,"#e2b23b"]]){c.fillStyle=q;c.fillRect(w*x,h*y,w*a,h*b);}c.filter="none";c.globalAlpha=1;
        for(let i=0;i<900;i++){c.fillStyle=r()>.5?"#ffffff10":"#0000000d";c.fillRect(r()*w,r()*h,2+r()*40,1+r()*3);}for(let i=1;i<7;i++){c.fillStyle="#1b1b1a";c.fillRect(w*i/7-3,0,6,h);}
        for(let i=0;i<14;i++){const x=w*(i+.5)/14,q=c.createRadialGradient(x,0,4,x,30,130);q.addColorStop(0,"#fff6dcaa");q.addColorStop(1,"#fff6dc00");c.fillStyle=q;c.fillRect(x-140,0,280,220);}},.26),
      inner=std("#1b1a19",.6,0,{emissive:"#3a3026",emissiveIntensity:.25}),[n0,n1]=NICHE,shade=lit("#b4561b",.45,"#ff7a24");Object.assign(M,{wash,inner,shade});
    back.pane(court,inner,n0,n1,0,CY,.02);plate(court,back,n0+.6,n1-.6,1.15,3.05,.12,wash);back.bar(court,inner,n0,n1,3.25,CY,0,2.4,true);for(let t=n0+.8;t<n1;t+=1.35)rod(court,lampM,back.at(t,3.24,1.5),back.at(t,3.22,1.5),.07,.07,12);
    for(const t of [n0,n1])back.bar(court,inner,t-.15,t+.15,0,CY,0,2.4,true,false);
    // desk of black marble with white veins, a strip of light at its foot, orange lamps on top
    for(const [a,b] of [[-2.6,3.4],[4.6,11]]){const w=wall([a,-3.65],[b,-3.65]);w.pane(court,nero,0,w.L,.2,1.08,0,(t,y)=>[t/3,y/1.5]);w.pane(court,gold,0,w.L,.08,.2,-.03);block(court,nero,a,b,.05,1.08,-4.3,-3.655,"uf");block(court,inner,a-.05,b+.05,1.08,1.12,-4.35,-3.6);
      for(const x of [a+.9,b-.9]){rod(court,steel,[x,1.12,-3.95],[x,1.34,-3.95],.02,.02,8);rod(court,shade,[x,1.32,-3.95],[x,1.62,-3.95],.13,.12,14);}for(let x=a+1.9;x<b-1.2;x+=1.5){block(court,inner,x-.2,x+.2,1.2,1.45,-4.22,-4.2);block(court,cream,x+.35,x+.55,1.12,1.3,-3.9,-3.88);}}
    // posts with a rope before the desk
    {const X=[-1.6,.2,2,5.4,7.2,9];X.forEach((x,i)=>{rod(court,steel,[x,.06,-2.3],[x,1,-2.3],.028,.028,10);rod(court,steel,[x,.06,-2.3],[x,.085,-2.3],.17,.17,18);if(i%3<2){const q=X[i+1];let p=[x,.92,-2.3];for(let k=1;k<=6;k++){const u=k/6,n=[x+(q-x)*u,.92-.9*u*(1-u),-2.3];rod(court,inner,p,n,.016,.016,5);p=n;}}});}
    // a panelled block with a wreath of light above, the long row of round lamps along the chain curtain (07.jpg)
    block(court,warm,14.2,16.2,.05,CY-.25,-5.4,-5,"u");for(const y of [1.35,2.65])block(court,bronze,14.19,16.21,y,y+.012,-5.41,-4.99);for(let x=17;x<25.6;x+=.42){const d=new T.Vector3(x,CY-.2,LZ+.55);rod(court,lampM,[d.x,d.y,d.z],[d.x,d.y-.02,d.z],.13,.13,10);}block(court,bronze,16.8,25.8,CY-.2,CY-.05,LZ+.3,LZ+.8);
    // seats and low tables to the west, pots with shrubs
    for(let i=0;i<5;i++){const x=-25+i*3.6,z=-2.6-(i%2)*1.2;for(const [dx,dz,ry] of [[-.9,0,0],[.9,0,1]]){const a=x+dx-.42,b=x+dx+.42;block(court,leather,a,b,.12,.45,z-.42,z+.42);block(court,leather,ry?b-.16:a,ry?b:a+.16,.45,.95,z-.42,z+.42);for(const e of [-.42,.28])block(court,leather,a,b,.45,.66,z+e,z+e+.14);}
      rod(court,mull,[x,.06,z],[x,.52,z],.05,.05,8);const t=new T.Mesh(new T.CylinderGeometry(.42,.42,.04,24),marble);t.position.set(x,.54,z);t.name="kowloon-hotel_table";t.castShadow=true;court.add(t);}
    const shrub=(x,z,h=1.05)=>{const s=.28;for(const [y0,y1,a,b] of [[.05,h,s*.72,s]])face(court,greyPot,[[x-a,y0,z+a],[x+a,y0,z+a],[x+b,y1,z+b],[x-b,y1,z+b]]),face(court,greyPot,[[x+a,y0,z-a],[x-a,y0,z-a],[x-b,y1,z-b],[x+b,y1,z-b]]),face(court,greyPot,[[x+a,y0,z+a],[x+a,y0,z-a],[x+b,y1,z-b],[x+b,y1,z+b]]),face(court,greyPot,[[x-a,y0,z-a],[x-a,y0,z+a],[x-b,y1,z+b],[x-b,y1,z-b]]);
      for(let i=0;i<150;i++){const t=r()*6.3,f=Math.acos(1-2*r()),R=.5*(.65+.4*r()),p=[x+R*Math.sin(f)*Math.cos(t),h+.42+R*.95*Math.cos(f),z+R*Math.sin(f)*Math.sin(t)],e=.1+r()*.08,u=r()*6.3;face(court,i%3?leafy:green,[[p[0]-e*Math.cos(u),p[1],p[2]-e*Math.sin(u)],[p[0]+e*Math.cos(u),p[1]+.03,p[2]+e*Math.sin(u)],[p[0]+e*.3,p[1]+e*1.3,p[2]+e*.3]]);}};
    for(const x of [-3.4,2,10.6,16.1])shrub(x,GZ+.62);shrub(12.6,-4.6);shrub(-13,1.1);}
  leafy.side=green.side=T.DoubleSide;
  // bollards with a red cap along the forecourt (06.jpg), downlights under the stone skirt, planter leaves
  {const yel=std("#d9c62a",.6),red=std("#b3202a",.5);M.yellow=yel;M.red=red;for(const x of [-26,-17.4,-8.8,-.2,8.4,17,25.6]){for(let i=0;i<5;i++)rod(court,i%2?yel:mull,[x,.04+i*.16,7.9],[x,.2+i*.16,7.9],.09,.09,12);rod(court,red,[x,.84,7.9],[x,.98,7.9],.10,.06,12);}
    for(let x=-34;x<36;x+=2.883){const z=5.6,y=K.DROP(z)-.01;rod(court,lampM,[x,y,z],[x,y-.02,z],.07,.07,8);}
    for(let i=0;i<420;i++){const x=-33.7+r()*4.2,z=6.8+r()*.95,y=1.45+r()*.45,e=.1+r()*.1,u=r()*6.3;face(court,i%4?M.leaf:green,[[x-e*Math.cos(u),y,z-e*Math.sin(u)],[x+e*Math.cos(u),y+.05,z+e*Math.sin(u)],[x+e*.4,y+e*1.6,z]]);}M.leaf.side=T.DoubleSide;}

  // ---- a wall with holes [a,b,y0,y1]
  const front=(g,w,m,L0,L1,Y0_,Y1,holes,d=0)=>{const xs=[...new Set([L0,L1,...holes.flatMap(h=>[h[0],h[1]])])].sort((a,b)=>a-b);
    for(let i=0;i<xs.length-1;i++){const [a,b]=[xs[i],xs[i+1]],cut=holes.filter(h=>h[0]<=a+1e-6&&h[1]>=b-1e-6).sort((p,q)=>p[2]-q[2]);let y=Y0_;for(const h of cut){if(h[2]>y)w.pane(g,m,a,b,y,h[2],d);y=Math.max(y,h[3]);}if(y<Y1)w.pane(g,m,a,b,y,Y1,d);}};

  // ---- ★ Nathan Road: the way into the arcade (08.jpg, 26 October 2022). t runs north from z = 9.
  const A0=4.5,A1=11.1,AH=3.18,AX=27.5,z_=t=>9-t;
  front(shops,EW,blackStone,0,EW.L,0,CEIL,[[A0,A1,0,AH],[1,3.9,.05,3]]);
  EW.pane(shops,shutterM,1,3.9,.05,3,-.12);for(const t of [1,3.9])EW.bar(shops,steel,t-.04,t+.04,0,3.04,-.14,.03);EW.bar(shops,steel,1,3.9,2.98,3.04,-.14,.03);EW.bar(shops,mull,1,3.9,0,.06,-.14,.02);EW.bar(shops,steel,A0-.09,A0,0,AH,-.2,.08);EW.bar(shops,steel,A1,A1+.09,0,AH,-.2,.08);
  wall([36.6,GZ],[36.6,9]).pane(shops,blackStone,0,7.1,0,CEIL);{const s=wall([36.6,9],[39.6,9]);s.pane(shops,blackStone,0,3,0,CEIL);s.pane(shops,shutterM,.3,2.7,.05,3,.04);}
  {const zs=z_(A0),zn=z_(A1),south_=wall([39.6,zs],[AX,zs]),north_=wall([AX,zn],[39.6,zn]),end=wall([AX,zs],[AX,zn]);
    floor(shops,marble,AX,41.9,zn,zs,.05);flat(shops,mat,[[40,zs+.3],[41.8,zs+.3],[41.8,zn-.3],[40,zn-.3]],.10);
    south_.pane(shops,cream,0,south_.L,0,8.2);end.pane(shops,warm,0,end.L,0,8.2);north_.pane(shops,cream,0,north_.L,0,8.2);
    // low ceiling over the entrance with a stepped tray, open above the flights going up
    flat(shops,ceil,[[35.4,zs],[39.6,zs],[39.6,zn],[35.4,zn]],AH,false);flat(shops,ceil,[[AX,zs],[35.4,zs],[35.4,1.1],[AX,1.1]],AH,false);wall([35.4,1.1],[35.4,zn]).pane(shops,cream,0,1.1-zn,AH,8.2);wall([AX,1.1],[35.4,1.1]).pane(shops,cream,0,35.4-AX,AH,8.2);flat(shops,ceil,[[AX,1.1],[35.4,1.1],[35.4,zn],[AX,zn]],8.2,false);
    for(const [x,z] of [[38.6,3.4],[38.6,.8],[38.6,-1.2],[36.4,2.6],[36.4,0]])rod(shops,lampM,[x,AH-.01,z],[x,AH-.03,z],.09,.09,12);
    // dark end wall of the landing going down, with an original picture for the restaurant below
    {const w=wall([31.2,zs-.05],[31.2,1.02]);w.pane(shops,dusk,0,w.L,.05,AH);flat(shops,dusk,[[31.2,1.02],[37.9,1.02],[37.9,zs-.35],[31.2,zs-.35]],.09);}
    // green patches on the pale wall beside the flights, and the screen
    const tuft=pic(256,256,(c,w,h)=>{c.fillStyle="#2f5a24";c.fillRect(0,0,w,h);for(let i=0;i<1500;i++){c.strokeStyle=`hsl(${92+r()*26},${45+r()*20}%,${18+r()*30}%)`;c.lineWidth=2;const x=r()*w,y=r()*h;c.beginPath();c.moveTo(x,y);c.lineTo(x+(r()-.5)*14,y-4-r()*12);c.stroke();}},.18);M.tuft=tuft;
    for(const [a,b,y0,y1] of [[2.2,3.3,2.6,3.4],[3.7,4.5,3.3,4.7],[4.9,5.7,2.3,3.7],[6.2,7.2,3.2,4.5],[7.6,8.3,2.2,3.2]]){north_.bar(shops,tuft,a,b,y0,y1,0,.09);}
    const screen=pic(640,360,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#3aa3d8");g.addColorStop(1,"#bfe4f2");c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle="#ffffffb0";c.beginPath();c.ellipse(w*.62,h*.4,150,96,-.3,0,7);c.fill();c.fillStyle="#1d5d86";for(let i=0;i<3;i++)for(let j=0;j<2;j++){c.beginPath();c.ellipse(w*.72+i*44,h*.24+j*70,17,24,0,0,7);c.fill();}c.fillStyle="#143d58";c.font=`700 54px ${fonts.latin}`;c.fillText("KPM",36,86);c.fillStyle="#fff";c.fillRect(0,h*.72,w,h*.28);c.fillStyle="#2a6f97";c.fillRect(36,h*.78,300,20);c.fillStyle="#e8862e";c.fillRect(36,h*.88,220,20);},.75);M.tv=screen;
    north_.bar(shops,mull,9.3,11.7,1.15,2.65,0,.1);plate(shops,north_,9.38,11.62,1.22,2.58,.13,screen);
    // escalators: two down on the left, two up on the right
    const steps={hk,step:.8,flights:2,gap:.02,balustrade:"glass"},plan=window.HK_PROPS.escalator.plan({rise:4.4,step:.8,flights:2,gap:.02});
    const up=window.HK_PROPS.escalator({...steps,rise:4.4,directions:["up","up"],light:"skirt"});up.position.set(37.6,.06,-.45);up.rotation.y=Math.PI;up.name="kowloon-hotel_up";shops.add(up);
    const down=window.HK_PROPS.escalator({...steps,rise:4.4,directions:["down","down"]});down.position.set(38.2-(plan.length??9.6),-4.34,2.9);down.name="kowloon-hotel_down";shops.add(down);
    // nothing may stand below the pavement: the lower ends are closed at street level
    for(const e of [up,down]){e.updateMatrixWorld(true);const v=new T.Vector3();e.traverse(q=>{if(!q.isMesh||q.isInstancedMesh)return;const g=q.geometry=q.geometry.clone(),a=g.attributes.position,back=new T.Matrix4().copy(q.matrixWorld).invert();for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(q.matrixWorld);if(v.y<.02){v.y=.02;v.applyMatrix4(back);a.setXYZ(i,v.x,v.y,v.z);}}});}
    // blue and white sheets on the outer balustrades of the flights going up; plates without words at their feet
    const sheet=pic(1024,128,(c,w,h)=>{c.fillStyle="#cfe6ee";c.fillRect(0,0,w,h);c.font=`700 60px ${fonts.latin}`;for(let i=0;i<4;i++){c.fillStyle="#2b6d92";c.fillText("KPM",40+i*256,84);c.fillStyle="#3f93bd";c.beginPath();c.arc(224+i*256,64,38,0,7);c.fill();}},.5);M.sheet=sheet;
    {const X=t=>37.6-t,n=14,l0=.9,l1=(plan.length??9)-1.2,half=(plan.width??2.9)/2;for(const [z,out] of [[-.45+half+.015,1],[-.45+.02,1],[-.45-.02,-1],[-.45-half-.015,-1]])for(let i=0;i<n;i++){const a=l0+(l1-l0)*i/n,b=l0+(l1-l0)*(i+1)/n,A=.06+plan.y(a),B=.06+plan.y(b),q=[[X(b),B+.16,z],[X(a),A+.16,z],[X(a),A+.82,z],[X(b),B+.82,z]],u=[[1-(i+1)/n,0],[1-i/n,0],[1-i/n,1],[1-(i+1)/n,1]];face(shops,sheet,out>0?q:[q[1],q[0],q[3],q[2]],out>0?u:[u[0],u[1],u[2],u[3]]);}}
    for(const z of [1.35,-.45,-2]){rod(shops,steel,[38.7,.06,z],[38.7,1.15,z],.025,.025,8);rod(shops,steel,[38.7,.06,z],[38.7,.09,z],.17,.17,16);block(shops,hoard,38.72,38.74,1.05,1.32,z-.2,z+.2);}
  }
  // the pale beam with the arcade's name, lit from behind; gold cove above it
  EW.bar(shops,M.white,A0-.35,A1+.5,AH,AH+.56,-.1,.35);
  {const d=.36,o={glow:.12,side:"#e8eef4"},y=AH+.17;letters(shops,EW,"THE KOWLOON HOTEL",A0+.05,A0+2.62,y,y+.21,d,"#25262b",fonts.latin,600,{...o,deep:.05});letters(shops,EW,"購物商場",A0+3.12,A0+4.05,y,y+.20,d,"#25262b",fonts.hei,600,o);
    letters(shops,EW,"KPM",A0+4.42,A0+4.83,y,y+.21,d,"#c58a3c",fonts.latin,800,{side:"#7a5526"});letters(shops,EW,"九龍半島醫學中心",A0+5.22,A0+6.5,y+.01,y+.18,d,"#7a5236",fonts.hei,600,{side:"#3b271a"});
    const disc=new T.Mesh(new T.CylinderGeometry(.15,.15,.05,28),std("#a02b33",.5));disc.rotation.set(0,0,Math.PI/2);disc.position.set(...EW.at(A0+2.86,y+.10,d+.02));disc.name="kowloon-hotel_disc";shops.add(disc);}
  for(const [x0,x1,z0,z1] of [[40.0,40.06,-5.4,8.6],[41.5,41.56,-5.4,8.6]])block(shops,gold,x0,x1,CEIL-.08,CEIL-.06,z0,z1);for(let z=8;z>-5.5;z-=1.7)rod(shops,lampM,[40.8,CEIL-.05,z],[40.8,CEIL-.08,z],.08,.08,12);
  flat(shops,M.grey,[[39.6,-5.8],[41.85,-5.8],[41.85,9.05],[39.6,9.05]],CEIL-.03,false);flat(shops,soffitDark,[[40.06,-5.4],[41.5,-5.4],[41.5,8.6],[40.06,8.6]],CEIL-.055,false);
  // the bay north of the arcade: pale brick-pattern pier and a window
  {const w=EW,a=A1+.3,b=EW.L;w.pane(shops,M.white,a,b,.05,3,.05);for(let y=.2;y<3;y+=.19)w.pane(shops,mull,a,b,y,y+.012,.08);let i=0;for(let y=.2;y<2.9;y+=.19,i++)for(let t=a+(i%2?.3:.05);t<b-.05;t+=.5)w.pane(shops,mull,t,t+.012,y,y+.19,.08);}

  // ---- the clothes shop ST (16.jpg, 1 February 2023): glass to the ground, tubes of light, rails, four lit cases beside the door
  {const L=EN.L,H=3.17,D=4.6,X0=41.1-D,at=(t,y,d)=>EN.at(t,y,d),shopWarm=lit("#cfa870",.62,"#f0b765"),shopFloor=lit("#8e7250",.26,"#c98f4a",.35);Object.assign(M,{shopWarm,shopFloor});
    const zN=-17.7;wall([X0,-5.9],[X0,zN]).pane(shops,shopWarm,0,-zN-5.9,0,H);wall([41.1,-5.9],[X0,-5.9]).pane(shops,shopWarm,0,D,0,H);wall([X0,zN],[41.1,zN]).pane(shops,shopWarm,0,D,0,H);flat(shops,shopFloor,[[X0,-5.9],[41.1,-5.9],[41.1,zN],[X0,zN]],.06);flat(shops,ceil,[[X0,-5.9],[41.1,-5.9],[41.1,zN],[X0,zN]],H,false);
    const glassy=[[.35,4.1],[7.2,9.2],[9.35,11.7]],door=[4.25,5.55];
    for(const [a,b] of glassy){EN.pane(shops,see,a,b,.22,H);EN.bar(shops,mull,a,b,.05,.22,-.05,.05,false);for(const t of [a,b])EN.bar(shops,mull,t-.05,t+.05,0,H,-.06,.05,true,false);}
    EN.bar(shops,mull,door[0]-.06,door[0]+.02,0,H,-.06,.05);EN.bar(shops,mull,door[1]-.02,door[1]+.06,0,H,-.06,.05);
    for(const t of [door[0]+.12,door[1]-.12]){const p=at(t,0,-.35);block(shops,M.white,p[0]-.25,p[0]+.25,.06,1.6,p[2]-.03,p[2]+.03);}
    for(const [a,b] of [[0,.36],[5.5,5.66],[7.1,7.22],[9.18,9.37],[11.68,L]])EN.bar(shops,mull,a,b,0,H,-.08,.04);
    // the wall of lit cases, a coat or a dress in each
    EN.pane(shops,shopWarm,5.62,7.15,0,H,0);
    [[5.72,.45],[6.44,.45],[5.72,1.75],[6.44,1.75]].forEach(([t,y],i)=>{const m=pic(256,460,(c,w,h)=>{const g=c.createRadialGradient(w/2,h*.4,20,w/2,h*.5,h*.6);g.addColorStop(0,"#fff0c4");g.addColorStop(1,"#d9a552");c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle=["#26272d","#efe7d6","#5b6a4a","#b59a78"][i];c.beginPath();c.moveTo(w*.38,h*.2);c.lineTo(w*.62,h*.2);c.lineTo(w*.8,h*.36);c.lineTo(w*.74,h*.62);c.lineTo(w*.66,h*.48);c.lineTo(w*(i%2?.78:.66),h*.86);c.lineTo(w*(i%2?.22:.34),h*.86);c.lineTo(w*.34,h*.48);c.lineTo(w*.26,h*.62);c.lineTo(w*.2,h*.36);c.fill();c.strokeStyle="#0003";c.lineWidth=3;for(let j=0;j<5;j++){c.beginPath();c.moveTo(w*(.42+j*.04),h*.4);c.lineTo(w*(.36+j*.07),h*.84);c.stroke();}},.6);M["case"+i]=m;EN.bar(shops,M.white,t-.05,t+.66,y-.05,y+1.17,0,.07);plate(shops,EN,t,t+.61,y,y+1.12,.10,m);});
    // rails with clothes, each on its own hanger
    const cloth=["#2f3036","#7a2f3a","#c9bfa8","#4d5a48","#d9d4c6","#8a6a4a","#3b4a66","#a89a8a"].map((c,i)=>{const m=std(c,.95);m.side=T.DoubleSide;M["cloth"+i]=m;return m;});
    for(const [t0,t1,d] of [[.6,3.9,-2.1],[.8,3.6,-4.1],[6,9,-3.9],[7.4,11.4,-2.3],[9.4,11.4,-4.0]]){rod(shops,mull,at(t0,1.72,d),at(t1,1.72,d),.02,.02,8);for(const t of [t0,t1])rod(shops,mull,at(t,.06,d),at(t,1.72,d),.02,.02,8);
      for(let t=t0+.1;t<t1-.05;t+=.075+r()*.05){const m=pick(cloth),h=.62+r()*.45,w=.2+r()*.05,j=(r()-.5)*.03;face(shops,m,[at(t+j,1.66-h,d-w*.9),at(t,1.66-h,d+w*.9),at(t,1.52,d+w),at(t,1.67,d+.03),at(t,1.67,d-.03),at(t,1.52,d-w)]);}}
    // tubes of light standing and leaning in the windows
    for(const [t,l] of [[.9,0],[1.7,.18],[2.6,-.12],[3.6,.08],[7.6,.1],[8.6,-.1],[10,.15],[11.2,0]]){rod(shops,gold,at(t,.25,-.9),at(t+l,2.95,-1.1),.04,.04,8);}for(const [t,y] of [[1.1,1.9],[2.3,1.3],[8,1.6],[9.8,2.1]])rod(shops,gold,at(t,y,-.95),at(t+1.1,y+.05,-.95),.04,.04,8);
    // figures in the windows
    const skin=std("#d8cfc2",.5),lathe=(pts,m,x,y,z)=>{const q=new T.Mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),18),m);q.position.set(x,y,z);q.name="kowloon-hotel_figure";q.castShadow=true;shops.add(q);};
    [[1.3,0],[3.1,1],[7.9,3],[9.9,6],[11.1,4]].forEach(([t,c])=>{const [x,,z]=at(t,0,-1.35);lathe([[.17,0],[.2,.25],[.15,.62],[.19,.85],[.17,1.02],[.05,1.08]],cloth[c],x,.62,z);lathe([[.045,0],[.05,.08],[.095,.17],[.10,.27],[.06,.36],[0,.38]],skin,x,1.68,z);for(const e of [-.08,.08])rod(shops,skin,[x,.08,z+e],[x,.66,z+e],.045,.07,8);rod(shops,mull,[x,.06,z],[x,.08,z],.22,.22,18);});
    for(let t=.6;t<L-.4;t+=1.2)for(const d of [-1.4,-3.2])rod(shops,lampM,at(t,H-.01,d),at(t,H-.03,d),.07,.07,10);
    // counter at the back
    {const p=at(5.3,0,-3.9);block(shops,cream,p[0]-.35,p[0]+.35,.06,1.02,p[2]-1.2,p[2]+1.2,"u");}
    // name on the black band: S and t of light, one stroke running through both
    letters(shops,EN,"St",5.65,6.35,3.38,4.06,.86,"#fff0cd",fonts.latin,300,{glow:1,side:"#8d6a32",deep:.05});}

  // ---- Hankow Road (01.jpg, 17 December 2022). t runs south from z = -9.5.
  {const z=t=>-9.5+t,holes=[[1,3.1,0,3.1],[6.9,8.9,0,3.3],[10.7,13.7,0,3.45]];
    front(shops,WW,blackStone,0,WW.L,0,CEIL,holes);
    for(const [a,b,,h] of holes.slice(0,2)){WW.pane(shops,shutterM,a,b,.05,h-.32,-.12);WW.bar(shops,shutterM,a,b,h-.32,h,-.25,.02);for(const t of [a,b])WW.bar(shops,steel,t-.04,t+.04,0,h,-.12,.04);}
    // mouth of the arcade: dark, a lit ceiling, glass doors standing open, steps' landing behind
    {const [a,b]=holes[2],D=4.2,q=(m,...p)=>face(shops,m,p.map(e=>WW.at(...e)));floor(shops,marble,-41.4,-41.3+D,z(a),z(b),.05);q(ceil,[a,3.2,-D],[b,3.2,-D],[b,3.2,0],[a,3.2,0]);q(dusk,[a,0,0],[a,0,-D],[a,3.45,-D],[a,3.45,0]);q(dusk,[b,0,-D],[b,0,0],[b,3.45,0],[b,3.45,-D]);WW.pane(shops,mull,a,b,0,3.45,-D);
      WW.bar(shops,mull,a,b,3.2,3.45,-.1,.03);for(const t of [a+.06,b-.06])WW.bar(shops,steel,t-.05,t+.05,0,3.3,-.1,.05);for(const d of [-1,-2.4,-3.6])for(const t of [a+.8,b-.8])rod(shops,lampM,WW.at(t,3.19,d),WW.at(t,3.17,d),.08,.08,12);
      for(const t of [a+.9,b-.9])rod(shops,steel,WW.at(t,.95,-1.6),WW.at(t,.35,-3.9),.03,.03,8);poster(shops,WW,"tea",a+.5,a+1.5,.9,2.4,-D+.05);poster(shops,WW,"elegance",a+1.8,a+2.6,.9,2.1,-D+.05);}
    // the sign over it: a plain escalator pictogram; no operator's mark
    const sign=pic(1024,400,(c,w,h)=>{c.fillStyle="#f1f0ec";c.fillRect(0,0,w,h);c.fillStyle="#7a3038";c.textAlign="center";c.font=`600 34px ${fonts.latin}`;c.fillText("THE KOWLOON HOTEL",w/2,54);c.font=`500 44px ${fonts.latin}`;c.fillText("SHOPPING ARCADE",w/2,100);c.fillStyle="#1d1d1f";c.font=`600 36px ${fonts.hei}`;c.fillText("九龍酒店購物商場",w/2,146);
      c.strokeStyle="#1d1d1f";c.lineWidth=15;c.lineCap="round";c.beginPath();c.moveTo(190,190);c.lineTo(232,190);c.lineTo(318,276);c.lineTo(362,276);c.stroke();c.beginPath();c.arc(262,178,13,0,7);c.fill();c.lineWidth=11;c.beginPath();c.moveTo(372,196);c.lineTo(372,248);c.moveTo(352,230);c.lineTo(372,252);c.lineTo(392,230);c.stroke();c.font=`600 40px ${fonts.latin}`;c.fillText("Shop B1-B3",280,352);c.font=`600 42px ${fonts.hei}`;c.fillText("MTR 通道",744,250);c.font=`600 40px ${fonts.latin}`;c.fillText("B2",744,352);},.45);M.sign=sign;
    WW.bar(shops,M.white,10.8,13.7,3.62,4.82,0,.16);plate(shops,WW,10.84,13.66,3.66,4.78,.19,sign);
    // pale boards in front of an empty shop, seams and a soft red pattern; the drawing round the corner is our own
    const flowers=pic(512,768,(c,w,h)=>{c.fillStyle="#ece8df";c.fillRect(0,0,w,h);for(let i=0;i<46;i++){const x=r()*w,y=h*(.2+.8*r()),s=14+r()*38;c.strokeStyle=c.fillStyle=pick(["#b5343c","#d98a86","#7c8a62","#3a3a3a","#c9a08a"]);c.lineWidth=2.4;c.globalAlpha=.75;for(let p=0;p<6;p++){c.beginPath();c.ellipse(x+Math.cos(p*1.05)*s*.5,y+Math.sin(p*1.05)*s*.5,s*.46,s*.24,p*1.05,0,7);i%3?c.stroke():c.fill();}c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+20,y+60,x-10+r()*30,y+120);c.stroke();}c.globalAlpha=1;},.12);
    const board=pic(512,512,(c,w,h)=>{c.fillStyle="#dcd9d1";c.fillRect(0,0,w,h);c.fillStyle="#c9c5bb";c.fillRect(w*.5,0,2,h);c.fillStyle="#c98d8a";c.font=`600 26px ${fonts.latin}`;c.textAlign="center";c.fillText("THE KOWLOON HOTEL",w*.5,120);c.font=`400 34px ${fonts.latin}`;c.fillText("SHOPPING ARCADE",w*.5,162);c.strokeStyle="#d9b4b0";c.lineWidth=3;for(let i=0;i<9;i++){c.beginPath();c.arc(w*(.1+i*.1),h*.86+((i%2)*18),22+i*2,Math.PI,0);c.stroke();}},.12);Object.assign(M,{flowers,board});
    WW.bar(shops,hoard,13.9,16.5,.05,3.5,0,.07);plate(shops,WW,13.92,16.48,.07,3.48,.10,board);
    WW.pane(shops,mull,16.7,18.1,.05,3.4,.03);WW.bar(shops,steel,17.38,17.42,.05,3.4,.03,.05);
    WS.pane(shops,blackStone,0,WS.L,0,CEIL);WS.bar(shops,hoard,1.2,4.7,.05,3.55,0,.07);plate(shops,WS,1.22,4.68,.07,3.53,.10,flowers);
    wall([-35.5,8.7],[-35.5,GZ]).pane(shops,blackStone,0,6.8,0,CEIL);for(let t=1;t<18;t+=2.4)rod(shops,lampM,[-41.6,CEIL-.01,z(t)],[-41.6,CEIL-.03,z(t)],.07,.07,10);}

  // ---- roof: seams of the deck, a trunk of pipes, posts under the cradle's rails
  for(let x=-38;x<40;x+=4.8)block(groups.roof,M.cope,x-.02,x+.02,TOP-.55,TOP-.535,-6,6);for(let x=-38;x<39;x+=2.883){for(const z of [5.8,-5.35]){if(z<0&&((x>10.4&&x<23.8)||(x<-22.4&&x>-30.4)))continue;rod(groups.roof,M.cope,[x,TOP-.55,z],[x,TOP+.14,z],.045);}}
  for(const [z,y] of [[-1.6,.15],[-1.3,.15],[4.4,.2]])rod(groups.roof,M.white,[-20,TOP-.5+y,z],[30,TOP-.5+y,z],.06,.06,6);
  for(let i=0;i<5;i++)block(groups.roof,M.grille??M.cope,30+i*.62,30.45+i*.62,TOP-.1,TOP+.55,-3.28,-3.24);
};
// Stains as on 01.jpg to 03.jpg: thin upright runs on the stone ends, darker at the foot; glass has its own in the mirror shader.
window.KowloonHotelAge=(root,hk,M)=>{
  const aged=window.HK_PROPS.weather({hk}),soft={patch:0,grain:.05,foot:0};
  aged(M.stone,"stone",{...soft,runs:.32,broad:.12});aged(M.core,"stone",{...soft,runs:.38,broad:.14});aged(M.skirt,"stone",{...soft,runs:.12,broad:.08});aged(M.base,"stone",{runs:.4,foot:.3,broad:.12});
  for(const m of [M.frame,M.grey,M.screen,M.white,M.cope])if(!m.map)aged(m,"paint",{broad:0,patch:0,grain:0,foot:0,runs:.22,top:.3});
  for(const m of [M.blackStone])aged(m,"shade");
  aged(M.deck,"tile",{top:.55});aged(M.roofing,"tile",{top:.5});aged(M.paving,"shade");
  aged.finish(root);
};
