// What one meets on foot: the forecourt on Harbour Road with its planters, pool and sculpture, letters, the doors of the
// two hotels, of the office tower and of the footbridge from Fleming Road, lamps under the decks. Letters: photographs of
// July 2020 to July 2021. Heights and depths inside the doors are estimates.
Object.assign((window.CONVENTION_PLAZA=window.CONVENTION_PLAZA||{}).close=window.CONVENTION_PLAZA.close||{},{
street(K){
  const{T,hk,m,wall,flat,quad,B,post,box,tube,beam,body,mat,clad,plants:P}=K,pi=Math.PI;
  const slope=z=>1.6*Math.min(1,Math.max(0,(48.9-z)/16.9));
  const hei='"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif',hum='"Gill Sans","Gill Sans MT",Optima,Candara,sans-serif',roman='Georgia,"Times New Roman",serif',ming='"Noto Serif TC","Songti TC",PMingLiU,serif';
  const say=(text,font,weight,at,turn,height,width,colour="#3b3a3a",o={})=>K.letters({text,font,weight,at,turn,height,width,depth:.05,off:.04,colour,side:"#2b2a2a",...o});
  // ---- Harbour Road entrance: the name on the east wall, on the bowed beam, and on the low wall by the pavement ----
  const E=-pi/2;say("港灣道入口",hei,700,[26.7,14.3,43.6],E,.95,4.1);say("Harbour",hum,600,[26.7,12.95,43.6],E,1,3.35);say("Road",hum,600,[26.7,11.45,43.6],E,1,2);say("Entrance",hum,600,[26.7,10,43.6],E,1,3.6);
  say("香港會議展覽中心",hei,500,[2.5,9.25,35.6],0,.5,4.5,"#e6e6e2",{spacing:.25,off:.14,side:"#8f8f8c"});say("Hong Kong Convention and Exhibition Centre",hum,500,[2.5,8.45,35.6],0,.5,6.9,"#e6e6e2",{off:.2,side:"#8f8f8c"});
  // Low wall with the hedge on it, east of the porch.
  B(m.band,34.2,45.5,0,2.55,46.7,48.9);P.shrubs([[34.6,2.5,47.9],[45.2,2.5,47.9]],{height:1.15,width:1.6,kind:"dark",seed:5});P.shrubs([[70.8,2.25,47.75],[77,2.25,47.75]],{height:.9,width:1.1,kind:"green",seed:6});say("Hong Kong Convention and Exhibition Centre",hum,500,[39.9,1.72,48.9],0,.5,7.6,"#3b3a3a",{depth:.02});
  // Planters step up along the east wall, others stand inside the west wall.
  for(let i=0;i<5;i++){const z1=48.2-2.55*i,z0=z1-2.5,y=slope(z0)+.75+.28*i,x0=24.1-Math.max(0,38.3-z0)*.83*.6;if(z0<35)break;B(m.band,x0,26.69,-.1,y,z0,z1);P.shrubs([[x0+1.1,y-.05,z0+.3],[x0+1.1,y-.05,z1-.3]],{height:.55,width:1.5,kind:"green",seed:20+i});}
  B(m.band,-20.69,-18.9,-.1,1.5,39,47.6);P.shrubs([[-19.8,1.45,39.5],[-19.8,1.45,47.2]],{height:.7,width:1.2,kind:"green",seed:30});
  // The island between the two drives: pool with the black arched sculpture in front, hedges in granite boxes behind it.
  const ring=(x,z,a,b,n=28)=>Array.from({length:n},(_,i)=>[x+a*Math.cos(i/n*2*pi),z+b*Math.sin(i/n*2*pi)]),pool=ring(4.6,44.2,6.1,3.5),water=mat("#59645f",.12,.1),bronze=mat("#55595b",.7,.1),plinth=mat("#1c1c1d",.25,.2);
  K.prism(m.band,pool,-.1,slope(44)+.3,{cap:m.band});flat(water,ring(4.6,44.2,5.6,3.05),slope(44)+.33);
  const y0=slope(44)+.33;B(plinth,2,8.2,y0,y0+.22,43.2,45.6);
  // The sculpture: one thick band that rises, arches over and folds back on a flared foot (July 2021).
  const path=[[-2.3,0],[-2.45,.8],[-2.35,1.55],[-1.95,2.2],[-1.25,2.68],[-.4,2.9],[.5,2.88],[1.35,2.62],[2.05,2.15],[2.5,1.55],[2.2,1.12],[1.55,1.1],[1.05,.95],[.85,.5],[.95,0]],half=[.62,.6,.6,.62,.64,.64,.64,.66,.7,.68,.58,.5,.45,.5,.7],deep=[.8,.72,.7,.72,.78,.84,.9,.92,.9,.8,.7,.62,.58,.66,.85];
  {const pos=[],idx=[],R=10,n=path.length;path.forEach(([x,y],i)=>{const a=path[Math.max(0,i-1)],b=path[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);for(let j=0;j<R;j++){const t=j/R*2*pi,c=Math.cos(t),s=Math.sin(t),p=v=>Math.sign(v)*Math.abs(v)**.36;pos.push(5.1+.8*(x-dy/l*p(c)*half[i]*.78),y0+.22+.8*Math.max(0,y+dx/l*p(c)*half[i]*.78),44.4+.8*p(s)*deep[i]);}});
    for(let i=0;i<n-1;i++)for(let j=0;j<R;j++){const a=i*R+j,b=i*R+(j+1)%R;idx.push(a,b,a+R,b,b+R,a+R);}const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();bronze.side=T.DoubleSide;body.add(new T.Mesh(g,bronze));}
  for(const[x0,x1,z0,z1,h]of[[-1.5,10.7,38.4,40.3,1],[-.4,9.6,36.4,38.2,1.35]]){const y=slope(z1)+h;B(m.band,x0,x1,-.1,y,z0,z1);P.shrubs([[x0+.5,y-.05,(z0+z1)/2],[x1-.5,y-.05,(z0+z1)/2]],{height:.75,width:1.35,kind:h>1.2?"dark":"green",seed:40+z0});}
  P.shrubs([[.2,slope(47.9),48],[9,slope(47.9),48]],{height:.5,width:.6,kind:"purple",tint:[1.15,2.2,1.1],seed:44});P.shrubs([[.2,slope(48.6),48.55],[9,slope(48.6),48.55]],{height:.35,width:.5,kind:"light",tint:[1.1,1.15,.8],seed:45});B(m.band,-.2,9.4,-.1,slope(47.8)+.12,47.6,48.85);
  // Five flagpoles by the pavement (2005): bare, no dated picture shows what hangs there now.
  for(let i=0;i<5;i++){tube(body,m.white,12.2+1.9*i,5.6,49.2,.085,11.2,.05,10);hk.contact?.(body,12.2+1.9*i,.08,49.2,.8,.8,.4);}
  // Square grille in the middle of the porch ceiling.
  for(let i=0;i<5;i++)for(let j=0;j<5;j++)B(m.inlay,3.2+i*.55,3.5+i*.55,22.8,22.86,38.4+j*.55,38.7+j*.55);
  // Court: glass doors to the hall at the far end, kerbs of the two drives, columns' bases.
  for(let x=-22;x<27;x+=3.05){B(m.chrome,x-.04,x+.04,1.6,4.6,-30.9,-30.8);B(m.chrome,x+1.35,x+1.39,2.3,3.5,-30.8,-30.72);}
  for(const[x0,x1]of[[-7.2,-7],[12.8,13],[-16.2,-16],[21,21.2]])B(m.concrete,x0,x1,1.6,1.74,-20,33);

  // ---- Doors: glass leaves with long steel handles ----
  const leaf=K.leaf=mat("#a8b5b0",.06,.1,{transparent:true,opacity:.24,depthWrite:false});
  const doors=(x,y,z,turn,width,height,n,pull=m.chrome)=>{const c=Math.cos(turn),s=Math.sin(turn),at=(u,v)=>[x+u*c+v*s,z-u*s+v*c];
    for(let i=0;i<n;i++){const u=(i+.5)*width/n-width/2,[a,b]=at(u,0);box(body,leaf,a,y+height/2,b,width/n-.03,height,.03,turn);const h=u+(i%2?-1:1)*(width/n/2-.14);for(const v of[.07,-.07]){const[p,q]=at(h,v);tube(body,pull,p,y+1.15,q,.024,1.25,.024,8);}}
    for(const e of[0,1]){const[a,b]=at(0,0);box(body,m.chrome,a,y+(e?height+.03:.03),b,width,.07,.09,turn);}};
  // Grand Hyatt: cream stone surround with a flat arch in the glass wall of the drive (2007; the arch is still seen from inside in May 2024).
  const cream=clad.tile(mat("#cfc4ae",.6,0,{emissive:"#b9a888",emissiveIntensity:.3}),{color:"#cfc4ae",grout:"#a89e8b",size:[900,700],joint:8,vary:.05,gloss:.12,uv:true});
  {const s=new T.Shape(),w=3.55,i=2.75,h=3.1,top=x=>h+.95-(x/w)**2*.95,low=x=>h-.15-(x/i)**2*.75+.35;s.moveTo(-w,0);s.lineTo(-w,top(w));for(let k=-10;k<=10;k++)s.lineTo(w*k/10,top(w*k/10));s.lineTo(w,0);s.lineTo(i,0);for(let k=10;k>=-10;k--)s.lineTo(i*k/10,low(i*k/10));s.lineTo(-i,0);s.closePath();
    const g=new T.ExtrudeGeometry(s,{depth:.75,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:2});const o=new T.Mesh(g,cream);o.position.set(-88.2,3.5,-16);o.rotation.y=-pi/2;body.add(o);
    wall([-88.45,-19.55],[-88.45,-12.45],[[6.9,7.25,m.pale]],{flush:true});doors(-88.4,3.54,-16,-pi/2,5.4,2.6,4,m.brass);box(body,leaf,-88.4,6.5,-16,5.4,.75,.03,-pi/2);}
  // Its lobby: black marble, black columns, round carpet, a ring of light, the double stair (April and May 2024).
  const black=m.marble,carpet=mat("#a98f63",.95,0),blue=mat("#4e6470",.95,0),pink=mat("#c6a48c",.95,0),ivory=mat("#d8ccb5",.75,0,{emissive:"#a8906a",emissiveIntensity:.3}),disc=(k,r,y)=>{const o=new T.Mesh(new T.CircleGeometry(r,40),k);o.rotation.x=-pi/2;o.position.set(-82.6,y,-16);body.add(o);};K.lights.push([ivory,.3,.7]);K.lights.push([cream,.3,.45]);K.shaded.push(black,carpet,blue,pink,plinth,bronze);
  disc(carpet,3,3.62);disc(blue,2.5,3.625);disc(carpet,2.2,3.63);disc(pink,1.6,3.635);
  tube(body,black,-82.6,3.95,-16,.12,.7,.35,12);tube(body,black,-82.6,4.33,-16,.75,.06,.75,24);P.cover([[-83.1,-16.5],[-82.1,-16.5],[-82.1,-15.5],[-83.1,-15.5]],{y:4.4,height:.9,kind:"striped",tint:[1.9,1,1.5],seed:7});
  {const o=new T.Mesh(new T.TorusGeometry(2.5,.13,8,40),m.gold);o.rotation.x=pi/2;o.position.set(-82.6,9.95,-16);body.add(o);}
  for(const[x,z]of[[-86.2,-22],[-79.4,-22],[-86.2,-10],[-79.4,-10]])tube(body,black,x,7.07,z,.45,7,.45,20);
  wall([-77.7,-6],[-77.7,-40.2],[[3.6,10.5,ivory]],{flush:true});for(let i=0;i<9;i++)B(black,-77.8-.34*(9-i),-77.75,3.6+.17*i,3.6+.17*(i+1),-27.5-.12*(9-i),-23.5+.12*(9-i));B(m.brass,-80.2,-79.5,3.6,4.7,-12.6,-8.6);B(black,-80.3,-79.4,4.7,4.76,-12.7,-8.5);B(m.gold,-77.85,-77.72,5,8.2,-12.8,-8.4);
  // Renaissance: a portal of silver ribs in the lobby glass, the name on the stone beam over it, three flagpoles (July 2021).
  {const x=105.2,z=-21.6;for(let i=0;i<23;i++){const y=.1+.17*i;if(y>3)B(m.chrome,x-.1,x+.42,y,y+.1,z-3.1,z+3.1);else for(const e of[-1,1])B(m.chrome,x-.1,x+.42,y,y+.1,z+e*2.65-.45,z+e*2.65+.45);}B(m.shade,x-.04,x+.3,.1,4,z-3.05,z-2.25);B(m.shade,x-.04,x+.3,.1,4,z+2.25,z+3.05);B(m.shade,x-.04,x+.3,3.05,4,z-3.05,z+3.05);doors(x-.05,.1,z,pi/2,4.4,2.9,4);
    B(m.brass,94,94.6,.1,1.25,-24,-19);B(m.gold,90.15,90.3,1.2,3.4,-24,-19);}
  say("RENAISSANCE",roman,500,[107.9,5.35,-22.4],pi/2,.36,3.5,"#33322f");say("HARBOUR VIEW HOTEL HONG KONG",roman,500,[107.9,4.82,-22.4],pi/2,.2,4.3,"#33322f");
  for(let z=-8;z>-46;z-=1.9)for(let x=91;x<107.5;x+=1.9)if((x>105.5||z<-26.6)&&x<107+Math.min(0,z+29.2)*.971)K.spot(x,4.18,z,.08);
  for(let z=28;z>-5;z-=2.4)for(const x of[103,105])K.spot(x,4.18,z,.08);
  for(const[x,z]of[[105.5,-38],[103.5,-42],[101,-45.5],[105.8,-42.5]])K.spot(x,15.68,z,.12);
  const flag=hk.canvas(192,128,(c,w,h)=>{c.fillStyle="#c8202b";c.fillRect(0,0,w,h);c.translate(w/2,h/2);c.fillStyle="#f4f0ea";for(let i=0;i<5;i++){c.save();c.rotate(i*2*Math.PI/5+.2);c.beginPath();c.ellipse(5,-22,9,19,.35,0,7);c.fill();c.restore();}}),red=mat("#ffffff",.85,0,{map:flag,side:T.DoubleSide});
  [-36,-37.3,-38.6].forEach((z,i)=>{tube(body,m.white,108.1,5.6,z,.085,11.2,.05,10);if(i>1)return;const g=new T.PlaneGeometry(2.4,1.6,10,2),p=g.attributes.position;for(let j=0;j<p.count;j++){const u=p.getX(j)+1.2;p.setXYZ(j,u,p.getY(j)-u*.16,Math.sin(u*2.6+i)*.16*Math.min(1,u));}g.computeVertexNormals();const o=new T.Mesh(g,red);o.position.set(108.1,10.2,z);o.rotation.y=.5;body.add(o);});
  say("Private Road",hei,600,[107.27,2.62,-34.2],pi/2,.1,.72,"#f2f4f6",{depth:0,off:0,board:{width:.9,height:.5,depth:.03,colour:"#1f5fae",lit:false,both:false}});
  // Office tower: the address on a round granite column beside the dark glass doors (July 2020).
  {const a=pi*.25,r=1.02,cx=92.14,cz=43.57,at=y=>[cx+r*Math.sin(a),y,cz+r*Math.cos(a)];
    say("OFFICE TOWER",roman,700,at(2.5),a,.15,1.25,"#26282c",{off:.02});say("CONVENTION PLAZA",roman,700,at(2.27),a,.1,1.1,"#26282c",{off:.02});say("1 HARBOUR ROAD",roman,700,at(2.07),a,.1,1.02,"#26282c",{off:.02});say("會展廣場辦公大樓",ming,700,at(1.82),a,.16,1.25,"#26282c",{off:.02});say("港灣道1號",ming,700,at(1.56),a,.12,.6,"#26282c",{off:.02});}
  // ---- Where the footbridges arrive: glass doors under a brown sign (Fleming Road, July 2020 to September 2026), marble hall ----
  const hallway=(x0,x1,z0,z1,y,h)=>{flat(m.floor,[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],y+.03);flat(m.ceiling,[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],y+h-.05,{down:true});};
  hallway(103.6,107.3,18.8,24.5,7.5,2.9);doors(107.35,7.52,21.65,pi/2,5.3,2.5,6);for(const z of[19.5,21.6,23.7])for(const x of[104.6,106.2])K.spot(x,10.33,z,.1);B(m.cool,103.55,103.62,8.3,9.7,20.2,21);B(m.gold,103.55,103.62,8.3,9.7,22.2,23);
  const brown=mat("#5b463b",.5,0,{emissive:"#4a3a31",emissiveIntensity:.35});B(brown,107.72,107.95,10.02,11.12,18.7,24.6);
  {const X=107.95,L=(text,font,y,z,h,w,weight=500)=>say(text,font,weight,[X,y,z],pi/2,h,w,"#f4efe6",{depth:.012,off:.004,light:"face"});
    L("Convention Plaza",hum,10.72,21.65,.17,1.3);L("會展廣場",hei,10.45,21.65,.19,1.02,700);B(m.pale,X,X+.01,10.92,10.935,20.9,22.4);B(m.pale,X,X+.01,10.2,10.215,20.9,22.4);for(const z of[20.55,22.75])B(m.pale,X,X+.01,10.1,11.04,z-.007,z+.007);
    [["HKCEC","香港會議展覽中心",.42,1],["Convention Plaza Apartments","會景閣",1.2,.45],["Grand Hyatt Hong Kong","香港君悅酒店",.98,.72]].forEach(([a,b,w,v],i)=>{const y=10.97-.33*i;L(a,hum,y,24.05-w/2,.075,w);L(b,hei,y-.13,24.05-v/2,.1,v);});
    [["Office Tower","辦公大樓",.55,.48],["ARTONE","",.38,0],["Renaissance Harbour View Hotel Hong Kong","萬麗海景酒店",1.55,.72]].forEach(([a,b,w,v],i)=>{const y=10.97-.33*i;L(a,hum,y,20.45-w/2,.075,w);if(b)L(b,hei,y-.13,20.45-v/2,.1,v);});}
  hallway(78.4,86.1,42.3,46.6,6.1,3.2);doors(82.25,6.13,46.5,0,7.3,2.55,6);for(let x=79.5;x<86;x+=2.1)K.spot(x,9.24,44.6,.1);
  // ---- Car park door on Harbour Road, lorry bays, lamps under the link and the western overhang ----
  for(const x of[64,66,68])K.spot(x,3.98,44,.14,m.cool);box(body,m.gold,65.85,3.6,46.4,6.4,.18,.1);B(m.concrete,65.7,66,0,.16,41.2,46.8);
  for(let z=-54;z>-150;z-=7.5)for(let x=-34;x<78;x+=9.3)if(z>-112||x<60)K.spot(x,8.55,z,.2,m.gold);
  for(let z=-40;z<22;z+=4.4)for(const x of[-97.5,-100.3])K.spot(x,19.08,z,.16);for(let z=-36;z<22;z+=3.4)K.spot(-90.6,10.56,z,.12);
  for(let x=-22+1.2;x<26;x+=5.1)for(const z of[46.6,41.2])K.spot(x+.5,22.84,z,.13);
}});
