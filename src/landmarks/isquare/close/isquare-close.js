// iSQUARE, near: spider clamps, lamps in the corner box, shop fronts and rooms, the entrance hall with its escalators, stone
// fins, planting and stains. Lettering is what dated photographs show (May 2021, July 2022, April and December 2024);
// posters and tenant boxes change, so they are our own drawings without words.
window.IsquareClose=k=>{
  const {T,hk,K,M,root,std,face,block,beam,wall,over,clad,mall,inside,garden,tower,roof,street:g,ground,S,E,N,W,IN,s2,e2,sx,ez,wz,OA,OB,EN,ES,EG,ET,rooms,GAP,poster,fit,han,gill,mark,clearText,hei,arial,STEP,BOX,fw,bw,TR,PX,PZ,RAIL,FLOORS}=k,{X,Z}=K;
  const lit=(color,glow=.4,rough=.75,more={})=>std(color,rough,0,{emissive:color,emissiveIntensity:glow,...more});
  const glow=color=>new T.MeshBasicMaterial({color});
  const mirrorOf={sky:"#a9b4b5",up:"#8b999c",town:"#55594f",mirror:.18,joint:0,tilt:.12,bow:.12,across:26,roofs:80,uv:true};
  const shop=(look,pane=[2.4,3.4])=>{const m=std("#20282a",.1,.1);rooms(m,"shop",{depth:5,mirror:.03,...look});return clad.glass(m,{...mirrorOf,pane});};
  const white=shop({cell:[9.2,4.6],lit:1,shelves:0,fill:.6,wall:[1.15,1.14,1.08],floor:[.8,.79,.75],lamp:[1.4,1.38,1.3]});
  // Dark glass for the shops nobody has photographed: it mirrors a dull street, no single house, and shows nothing.
  const dim=clad.glass(std("#23292a",.08,.1),{...mirrorOf,sky:"#616b6c",up:"#525c5e",town:"#4d534e",roofs:0,tilt:.3,bow:.5,mirror:.42,pane:[2.3,4]});
  const see=clad.glass(std("#c6d6d0",.06,.1,{transparent:true,opacity:.10,depthWrite:false}),{sky:"#b7c4c4",up:"#93a2a4",town:"#5b615b",mirror:.10,pane:[1.6,3],joint:0,tilt:.1,bow:.1,across:26,roofs:44,uv:true}),
    rim=std("#cfe0da",.05,.1,{transparent:true,opacity:.30,depthWrite:false,side:T.DoubleSide}),
    chrome=clad.metal(std("#b9bcbb",.3,.6),{sky:"#dfe2e2",town:"#808482",finish:"brushed",panel:[4,4],matte:.2,vary:.02,across:20,roofs:20,uv:true}),
    brown=clad.metal(std("#4c3d33",.4,.45),{sky:"#8d7a69",town:"#3b2f27",finish:"brushed",panel:[4,4],matte:.35,vary:.04,across:26,roofs:40,uv:true}),
    fin=clad.metal(std("#8d8a85",.6,.1),{sky:"#a9a6a1",town:"#716e6a",panel:[4,1.9],joint:7,line:"#4d4b48",matte:.6,vary:.05,across:26,roofs:40,uv:true}),
    sand=clad.tile(lit("#91867a",.12,.55),{color:"#91867a",grout:"#655d53",size:[1200,900],joint:5,bond:0,vary:.05,gloss:.12,uv:true}),
    grey=clad.tile(std("#8f9494",.6),{color:"#8f9494",grout:"#666b6b",size:[2300,1700],joint:6,bond:0,vary:.03,gloss:.08,uv:true}),
    tile=clad.tile(lit("#7a7063",.06,.4),{color:"#7a7063",grout:"#565046",size:[900,900],joint:4,vary:.05,gloss:.06,uv:true}),
    rough=over(clad.tile(lit("#97836a",.10,.95),{color:"#97836a",grout:"#6b5b49",size:[1500,2600],joint:5,bond:0,vary:.06,gloss:.01,uv:true}),"grain",`float px=max(fwidth(vUv.x),fwidth(vUv.y));float g=(cHash(floor(vUv*150.))*.5+cWave(vUv*60.)*.5-.5)*(1.-smoothstep(.004,.03,px))+(cWave(vUv*17.)-.5)*.4*(1.-smoothstep(.03,.15,px));outgoingLight*=1.+.62*g;`),
    bulb=glow("#ffe6bd"),cool=glow("#f4f6f2"),ceil=lit("#a58c6c",.22),white2=lit("#e9e7e2",.35),pit=std("#1a1a1b",.9);
  const spot=(o,m,x,y,z,r)=>face(o,m,[[x-r,y,z-r],[x+r,y,z-r],[x+r,y,z+r],[x-r,y,z+r]]);

  // ---- spider clamps: two short arms with four caps, at every corner of the clear panes. One set of parts, many places.
  {const pts=[],clamp=(cap,front)=>{const P=[],I=[];let at=0;const add=(q,x,y,z,a=0)=>{const c=q.clone();if(a)c.rotateZ(a);c.translate(x,y,z);const p=c.attributes.position,i=c.index;for(let j=0;j<p.count;j++)P.push(p.getX(j),p.getY(j),p.getZ(j));for(let j=0;j<i.count;j++)I.push(i.getX(j)+at);at+=p.count;};
      const bar=new T.BoxGeometry(.38,.03,.03);for(const a of [.52,-.52])add(bar,0,0,-.05,a);if(front)add(new T.BoxGeometry(.05,.05,.16),0,0,-.12);for(const [x,y] of [[.17,.10],[-.17,.10],[.17,-.10],[-.17,-.10]])add(cap,x,y,.02);
      const g_=new T.BufferGeometry();g_.setAttribute("position",new T.Float32BufferAttribute(P,3));g_.setIndex(I);g_.computeVertexNormals();return g_;},
      near=clamp(new T.SphereGeometry(.046,6,4),true),plain=clamp(new T.CircleGeometry(.055,5),false);
    const grid=(w,a,b,y0,y1,wide,from,size=.85,d=0)=>{for(let y=y1-1.6;y>y0+.3;y-=1.6)for(let n=Math.ceil((a-from+.2)/wide),t=from+n*wide;t<b-.2;t+=wide)pts.push([w.at(t,y,d),w.turn,size,size]);};
    grid(S,0,sx(X),49.4,K.skin,1.27,0,.62);grid(E,0,EG,49.4,K.skin,1.63,0,.62);grid(E,EG,ET,26.2,K.midSkin,1.63,EG,.62);grid(S,sx(9),sx(X),12,26.2,1.257,sx(X)-1.257*9);grid(E,0,ES,12,26.2,1.63,0);
    grid(IN,0,IN.L,5.6,K.lintel,IN.L/8,0);grid(W,wz(GAP[1]),W.L,49.4,K.skin,1.69,wz(GAP[1]),.62);
    for(let i=1;i<8;i++)for(const y of [3.97,5.38])pts.push([IN.at(i*IN.L/8,y,.22),IN.turn,.85,.85]);
    // the steel rods that carry the panes, one behind each upright joint
    for(let i=1;i<8;i++)IN.bar(mall,chrome,i*IN.L/8-.014,i*IN.L/8+.014,3.9,K.lintel,-.2,-.17,false,false);for(let t=sx(X)-1.257;t>sx(9)+.3;t-=1.257)S.bar(mall,chrome,t-.012,t+.012,12.1,26.1,-.2,-.17,false,false);for(let t=1.63;t<ES-.3;t+=1.63)E.bar(mall,chrome,t-.012,t+.012,12.1,26.1,-.2,-.17,false,false);
    for(const [high,mat] of [[false,lit("#a9b0b1",.16,.28,{metalness:.5})],[true,lit("#98a09d",.30,.6)]]){const some=pts.filter(p=>(p[2]<.8)===high),mesh=new T.InstancedMesh(high?plain:near,mat,some.length),q=new T.Object3D();some.forEach(([p,a,sx_,sy_],i)=>{q.position.set(...p);q.rotation.y=a;q.scale.set(sx_,sy_,1);q.updateMatrix();mesh.setMatrixAt(i,q.matrix);});mesh.name="isquare_spiders_"+(high?"high":"low");mesh.computeBoundingSphere();mall.add(mesh);}}

  // ---- the corner box: track lamps along its beams, light on the red wall (December 2024)
  for(const y of [16.2,20.95])for(let i=0;i<14;i++){const x=X-1.5,z=Z-3-i*1.95;beam(inside,M.black,[x,y,z],[x-.25,y-.22,z],.12);face(inside,bulb,[[x-.32,y-.33,z-.09],[x-.32,y-.33,z+.09],[x-.18,y-.33,z+.09],[x-.18,y-.33,z-.09]].reverse());}
  for(const y of [16.2,20.95])for(let i=0;i<6;i++){const x=10.2+i*1.7,z=Z-1.6;beam(inside,M.black,[x,y,z],[x,y-.22,z-.25],.12);spot(inside,bulb,x,y-.34,z-.3,.08);}
  for(const [w,t] of [[wall([9.4,42.2],[15.3,42.2]),5.9],[wall([15.3,42.2],[15.3,20.5]),21.6]]){w.bar(inside,M.slab,0,t,17.4,18.3,.02,.35);for(let i=.8;i<t;i+=1.7)w.pane(inside,bulb,i,i+.5,17.32,17.4,.36);}

  // ---- the hall behind the Peking Road entrance (May 2021, April 2024)
  const [x0,x1]=K.open,HB=20;
  face(g,tile,[[x0,.05,Z-1.4],[x1,.05,Z-1.4],[x1,.05,HB],[x0,.05,HB]],[[x0,-Z],[x1,-Z],[x1,-HB],[x0,-HB]]);
  // the dark mat with the mall's name woven in
  {const pic=hk.canvas(2048,512,(c,w,h)=>{c.fillStyle="#55524f";c.fillRect(0,0,w,h);c.fillStyle="#47444200";for(let y=0;y<h;y+=6){c.fillStyle="#484542";c.fillRect(0,y,w,2.4);}c.globalAlpha=.9;for(const [x,y] of [[60,150],[540,350],[1020,150],[1500,350]])fit(c,"iSQUARE",x,x+400,y,92,"#1b1a1a",arial,400);c.globalAlpha=1;c.strokeStyle="#33312f";c.lineWidth=5;for(const x of [512,1024,1536])c.strokeRect(x,0,0,h);}),
      m=std("#fff",.95,0,{map:pic});face(ground,m,[[x0,.06,Z+.9],[x1,.06,Z+.9],[x1,.06,Z-3.6],[x0,.06,Z-3.6]],[[0,0],[1,0],[1,1],[0,1]]);}
  // west side: grey stone with a lit letter sign, then the shop's glass; the ceiling of the shop behind runs through
  const L=wall([x0,Z],[x0,HB]);
  L.pane(g,grey,0,4.4,0,5.55,.02);L.pane(g,see,4.4,L.L-3,.25,4.6,.0);L.bar(g,chrome,4.4,L.L-3,4.6,5.5,0,.10);for(let t=4.4;t<L.L-3;t+=2.4)L.bar(g,white2,t,t+.12,.05,4.6,0,.07);L.bar(g,chrome,4.4,L.L-3,.05,.25,0,.08);L.pane(g,sand,L.L-3,L.L,0,5.1,.02);
  const F=(w,t,y,s)=>{w.bar(g,M.black,t-s*.42,t+s*.42,y-s*.55,y+s*.55,0,.14);poster(g,w,t-s*.37,t+s*.37,y-s*.5,y+s*.5,.19,256,346,(c,W_,H_)=>{c.fillStyle="#eef4fb";c.fillRect(0,0,W_,H_);c.fillStyle="#b3202c";c.beginPath();c.roundRect(52,60,156,62,30);c.fill();c.fillStyle="#14203c";c.beginPath();c.moveTo(52,140);c.lineTo(178,140);c.arc(178,168,28,-Math.PI/2,Math.PI/2);c.lineTo(112,196);c.lineTo(112,262);c.arc(82,262,30,0,Math.PI);c.fill();},{emissive:"#ffffff",emissiveIntensity:.55});};
  F(L,2.5,2.55,1.0);
  // M&S at the back: the name stood there in August 2020 and April 2024
  const B=wall([x0,HB+.1],[x1,HB+.1]);B.pane(g,white,0,9.2,.1,3.1);B.bar(g,sand,0,B.L,3.1,5.1,-.1,.12);B.pane(g,sand,9.2,B.L,0,3.1);poster(g,B,.6,5.4,3.55,4.15,.16,1024,128,(c,w,h)=>fit(c,"MARKS & SPENCER",8,w-8,h*.52,104,"#fdf6e8",'Georgia,"Times New Roman",serif',500),{...clearText,emissive:"#ffffff",emissiveIntensity:.7});
  for(let i=0;i<4;i++)B.bar(g,chrome,i*2.3,i*2.3+.1,.05,3.1,0,.06);
  // escalators: one by the shop, a pair beside the pillar, all to the lobby floor
  const lift=(o,x,y,z)=>{const e=window.HK_PROPS.escalator({hk,rise:11.65,angle:30,...o});e.position.set(x,y,z);e.rotation.y=Math.PI/2;inside.add(e);
    // nothing hangs under the hall floor: from a low eye the pit would show below the edge of the pavement
    e.traverse(q=>{const p=q.isMesh&&!q.isInstancedMesh&&q.geometry.attributes.position;if(p)for(let i=0;i<p.count;i++)if(p.getY(i)<-.03)p.setY(i,-.03);});return e;};
  lift({flights:1,directions:["up"],light:"skirt",skirt:"#5a5856",panel:"#3a3938"},-2.75,.05,41.3);lift({flights:2,gap:.25,directions:["up","down"],light:"skirt",skirt:"#5a5856",panel:"#3a3938"},1.55,.05,40.9);
  // beside the red wall: the pair up to the next lobby, with steps, yellow edges and glass sides (2010-03); its slope is on the photograph of July 2022
  lift({rise:9.36,flights:2,gap:.25,directions:["up","down"],light:"skirt",skirt:"#8a8c8b",panel:"#3a3938"},17.15,12.15,43.55);
  // the dark ceiling over it: short warm tubes in a row, a lamp at each end
  for(let z=41;z>21;z-=2.5){block(inside,M.black,15.6,18.7,25.9,26.08,z-.10,z+.10);block(inside,bulb,16.1,18.2,25.86,25.9,z-.05,z+.05);for(const x of [15.75,18.55])spot(inside,bulb,x,25.88,z,.05);}for(const x of [10.6,13.2])for(let z=43;z>41.9;z-=2.5)block(inside,bulb,x-.6,x+.6,25.9,25.95,z-.05,z+.05);
  for(const [x,z] of [[-3.75,42.4],[-1.7,42.4],[-.45,42],[3.45,42]]){block(g,white2,x-.16,x+.16,.05,1.45,z-.08,z+.08,"u");block(g,M.sign,x-.17,x+.17,1.45,1.62,z-.09,z+.09,"u");}
  // pillar, directory stand, the stone wall with lit boxes over the escalators going down
  block(g,rough,3.75,5.3,0,11.3,39.2,40.7,"tu");block(g,M.black,3.45,4.75,.05,3.5,40.72,41.05,"u");for(const x of [3.6,4.35])block(g,M.black,x,x+.2,3.5,3.75,40.75,41,"u");
  {const w=wall([3.45,41.05],[4.75,41.05]);poster(g,w,.1,1.2,1.35,3.3,.06,384,656,(c,W_,H_)=>{const r=hk.rng(7),q=c.createLinearGradient(0,0,W_,H_);q.addColorStop(0,"#eee7da");q.addColorStop(1,"#c9d9d6");c.fillStyle=q;c.fillRect(0,0,W_,H_);for(let i=0;i<7;i++){c.globalAlpha=.7;c.fillStyle=["#c9574a","#dca24c","#5f8f86","#33545f","#e9d3a8"][i%5];c.beginPath();c.ellipse(W_*r(),H_*(.2+.7*r()),60+90*r(),40+70*r(),r()*3,0,7);c.fill();}c.globalAlpha=1;c.fillStyle="#1c1d1f";c.fillRect(0,H_*.32,W_,6);c.fillRect(0,H_*.66,W_,6);},{emissive:"#ffffff",emissiveIntensity:.5});}
  const D=wall([5.3,38.6],[x1,38.6]);D.pane(g,sand,0,D.L,1.35,11.3);D.pane(g,pit,0,D.L,0,1.35,-.4);
  // Light boxes for the tenants: two rows under the ceiling, a louvre, four rows more (2021-05). The advertisements are ours and wordless.
  {const X0=1.0,U=.60,V=.60,col=["#f1ede3","#e9e2d3","#f4f2ec","#dfe5e4","#f3e6d2","#ece9e6","#d9d3c8","#2c2b2c","#a93b33","#d98a45"],ink=["#8a5a3c","#53666b","#a8463d","#3c3a3b","#b98b4d","#6d7f5e","#7b5562"];
    const paint=(rows,seed)=>(c,w,h)=>{const r=hk.rng(seed);c.fillStyle="#232324";c.fillRect(0,0,w,h);const u=w/4,v=h/rows;for(let j=0;j<rows;j++)for(let i=0;i<4;i++){const x=i*u+5,y=j*v+5,W_=u-10,H_=v-10,p=Math.floor(r()*10),bg=col[p],fg=p>6?"#f3ece0":ink[Math.floor(r()*7)],k=(i+j*3+seed)%5;const q=c.createLinearGradient(x,y,x,y+H_);q.addColorStop(0,bg);q.addColorStop(1,p>6?bg:"#d6cfc2");c.fillStyle=q;c.fillRect(x,y,W_,H_);c.save();c.beginPath();c.rect(x,y,W_,H_);c.clip();c.fillStyle=c.strokeStyle=fg;c.lineWidth=3;
        if(k===0){c.beginPath();c.ellipse(x+W_*.5,y+H_*.68,W_*.34,H_*.13,0,0,7);c.fill();c.fillStyle="#c98d52";c.beginPath();c.ellipse(x+W_*.5,y+H_*.58,W_*.24,H_*.13,0,0,7);c.fill();}else if(k===1){c.fillRect(x+W_*.22,y+H_*.40,W_*.56,H_*.07);c.fillRect(x+W_*.32,y+H_*.54,W_*.36,H_*.04);}else if(k===2){c.beginPath();c.arc(x+W_*.5,y+H_*.40,H_*.16,.5,6.6);c.stroke();c.fillRect(x+W_*.28,y+H_*.70,W_*.44,H_*.05);}else if(k===3){for(let n=0;n<3;n++){c.globalAlpha=.8;c.fillRect(x+W_*(.18+.24*n),y+H_*(.34+.08*r()),W_*.15,H_*.46);}c.globalAlpha=1;}else{c.beginPath();c.moveTo(x,y+H_);c.quadraticCurveTo(x+W_*.4,y+H_*.35,x+W_,y+H_*.55);c.lineTo(x+W_,y+H_);c.fill();c.fillRect(x+W_*.12,y+H_*.16,W_*.4,H_*.05);}c.restore();}};
    D.bar(g,M.dark,X0,X0+4*U,3.95,4.22,0,.05);for(const [y0,y1,n,s] of [[1.5,3.9,4,11],[4.27,5.47,2,23]]){D.bar(g,M.black,X0-.03,X0+4*U+.03,y0-.03,y1+.03,0,.08);poster(g,D,X0,X0+4*U,y0,y1,.11,512,128*n,paint(n,s),{emissive:"#ffffff",emissiveIntensity:.62});}}
  // the opening to the basement: a dark well with glass round it and an orange-lit panel; the escalators below ground are left out
  face(g,pit,[[5.6,.07,41.6],[8.7,.07,41.6],[8.7,.07,38.7],[5.6,.07,38.7]]);for(const x of [5.55,7.15,8.75]){const w=wall([x,42.3],[x,38.7]);w.pane(g,rim,0,w.L,.1,1.0);beam(g,M.black,[x,1.02,42.1],[x,1.02,38.7],.08);{const o=new T.Mesh(new T.TorusGeometry(.40,.04,6,12,Math.PI),M.black);o.position.set(x,.62,42.1);o.rotation.set(0,-Math.PI/2,-Math.PI/2,"YXZ");g.add(o);}beam(g,M.black,[x,.22,42.1],[x,.22,41.4],.08);block(g,chrome,x-.06,x+.06,.06,.14,38.7,42.3,"u");}
  D.pane(g,lit("#8d5a3d",.35),.35,3.4,.25,1.1,-.35);
  // right-hand wall, ceiling edge, rows of ceiling lamps
  const RW=wall([x1,HB],[x1,Z-1.4]);RW.pane(g,sand,0,RW.L,0,5.5,.02);RW.bar(g,chrome,RW.L-1.6,RW.L-.02,0,3.5,0,.12);
  for(let z=22;z<28;z+=1.5)for(let x=-3.4;x<9;x+=1.7)spot(inside,bulb,x,5.08,z,.09);for(const y of [11.28,16.08,20.78,K.lintel-.02])for(let x=-3.2;x<9;x+=1.75)for(let z=14;z<(y>24?43:y>20?34:y>12?31:17);z+=2.2)spot(inside,bulb,x,y-.01,z,.11);
  // glass edges of the floors above
  for(const [y,z] of [[5.5,28],[11.7,17.2],[16.5,31],[21.2,34]])wall([x0,z],[x1,z]).pane(inside,rim,0,13.3,y,y+1.02);for(const [y,z] of [[5.5,28],[11.7,17.2],[16.5,31],[21.2,34]])wall([x0,z],[x1,z]).bar(inside,white2,0,13.3,y-.42,y+.04,-.05,.05,false);
  // the sill over the entrance: louvred grille and lamps underneath
  IN.pane(g,M.dark,.2,IN.L-.2,3.52,3.6,.31);for(let i=1;i<9;i+=2)face(g,cool,[[x0+i*1.45,3.49,Z-2.4],[x0+i*1.45+.4,3.49,Z-2.4],[x0+i*1.45+.4,3.49,Z-2.05],[x0+i*1.45,3.49,Z-2.05]]);

  // ---- Peking Road west of the entrance: white shop, grey stone portal with the letter sign, a second shop to Lock Road
  const pt=sx(-9.2),pe=sx(-5.8);
  S.pane(g,see,pe,OA-.12,.2,4.55,-.05);wall([K.open[0],Z],[K.open[0],Z-.4]).pane(g,chrome,0,.4,0,5.5,.03);S.bar(g,chrome,pe,OA,0,.2,-.2,.04);S.bar(g,white2,pe,OA,4.55,5.5,-.2,-.02);S.bar(g,white2,sx(-13.3),pt,4.55,5.5,-.2,-.02);S.bar(g,chrome,OA-.12,OA,0,5.55,-.2,.05);
  S.bar(g,grey,pt,pt+.75,0,5.5,-1.2,.14);S.bar(g,grey,pe-.55,pe,0,5.5,-1.2,.14);S.bar(g,grey,pt+.75,pe-.55,2.95,5.5,-1.2,.14);F(S,(pt+pe)/2+.1,4.25,1.75);
  S.pane(g,see,sx(-13.3),pt,.2,4.55,-.05);for(const t of [sx(-13.3),sx(-11.25)])S.bar(g,chrome,t,t+.12,0,5.55,-.2,.05);S.bar(g,chrome,sx(-13.3),pt,0,.2,-.2,.04);
  S.pane(g,dim,.9,sx(-13.4),.25,4,-.05);S.bar(g,M.white,0,sx(-13.4),4,5.55,-.2,.08);S.bar(g,M.white,0,.9,0,4,-.2,.08);for(const t of [2.9,5])S.bar(g,chrome,t,t+.09,.2,4,-.1,.04);S.bar(g,M.stone,.9,sx(-13.4),0,.25,-.2,.06);

  // ---- rooms behind the shop glass. Goods are pictures of our own on real shelves and rails.
  const hall=(x0_,x1_,z0_,z1_,h,back,side,floorM,ceilM,lampM,open="")=>{
    wall([x0_,z0_],[x1_,z0_]).pane(g,back,0,x1_-x0_,.05,h);if(!open.includes("w"))wall([x0_,z1_],[x0_,z0_]).pane(g,side,0,z1_-z0_,.05,h);if(!open.includes("e"))wall([x1_,z0_],[x1_,z1_]).pane(g,side,0,z1_-z0_,.05,h);
    face(g,floorM,[[x0_,.06,z1_],[x1_,.06,z1_],[x1_,.06,z0_],[x0_,.06,z0_]],[[x0_,-z1_],[x1_,-z1_],[x1_,-z0_],[x0_,-z0_]]);face(g,ceilM,[[x0_,h,z0_],[x1_,h,z0_],[x1_,h,z1_],[x0_,h,z1_]]);
    for(let x=x0_+.7;x<x1_-.3;x+=1.5)for(let z=z0_+.8;z<z1_-.3;z+=1.6)spot(g,lampM,x,h-.01,z,.10);};
  const self={emissive:"#ffffff",emissiveIntensity:.55},shade=(c,x,y,w,h,a,b)=>{const q=c.createLinearGradient(x,y,x,y+h);q.addColorStop(0,a);q.addColorStop(1,b);c.fillStyle=q;c.fillRect(x,y,w,h);};
  // shoes in pairs on lit shelves
  const shoes=(seed,rows=6)=>(c,w,h)=>{const r=hk.rng(seed),v=h/rows;for(let j=0;j<rows;j++){shade(c,0,j*v,w,v,"#fbeccb","#cfb48a");c.fillStyle="#6d5538";c.fillRect(0,(j+1)*v-v*.09,w,v*.09);c.fillStyle="rgba(60,40,20,.35)";c.fillRect(0,(j+1)*v-v*.14,w,v*.05);
    const L=v*.60;for(let x=L*.2;x<w-L;x+=L*1.22){const col=["#f4f2ee","#22252b","#b23a35","#e3ded2","#34486a","#8f8b84","#f0eeea","#4a4038"][Math.floor(r()*8)];for(const d of [L*.13,0]){const X_=x+d,Y_=(j+1)*v-v*.09-(d?v*.03:0);c.fillStyle=col;c.beginPath();c.moveTo(X_,Y_-L*.10);c.lineTo(X_+L*.02,Y_-L*.46);c.quadraticCurveTo(X_+L*.17,Y_-L*.40,X_+L*.33,Y_-L*.48);c.quadraticCurveTo(X_+L*.55,Y_-L*.24,X_+L*.82,Y_-L*.20);c.quadraticCurveTo(X_+L,Y_-L*.16,X_+L,Y_-L*.08);c.closePath();c.fill();c.fillStyle=col==="#f4f2ee"?"#c9c5bd":"#f3f1ec";c.fillRect(X_,Y_-L*.10,L,L*.10);c.strokeStyle="rgba(120,110,100,.6)";c.lineWidth=1.5;c.beginPath();for(let n=0;n<3;n++){c.moveTo(X_+L*(.36+n*.08),Y_-L*(.42-n*.06));c.lineTo(X_+L*(.44+n*.08),Y_-L*(.30-n*.03));}c.stroke();}}}};
  // clothes on a rail under a shelf of folded ones
  const clothes=seed=>(c,w,h)=>{const r=hk.rng(seed),tone=()=>["#26292e","#f0eee9","#a83a36","#39506b","#c9c2b4","#5d6a55","#8c8f94","#d9b9a5"][Math.floor(r()*8)];shade(c,0,0,w,h,"#fff6e6","#dccbb0");for(let x=w*.03;x<w*.95;x+=w*.09){const n=3+Math.floor(r()*3),k=tone();for(let i=0;i<n;i++){c.fillStyle=k;c.fillRect(x,h*.20-i*h*.028,w*.075,h*.024);c.fillStyle="rgba(255,255,255,.25)";c.fillRect(x,h*.20-i*h*.028,w*.075,2);}}c.fillStyle="#8b7355";c.fillRect(0,h*.224,w,h*.014);c.fillStyle="#55524e";c.fillRect(0,h*.33,w,h*.010);
    for(let x=w*.02;x<w*.95;x+=w*(.030+.012*r())){const k=tone(),b=h*(.66+.16*r()),d=w*.046;c.fillStyle=k;c.beginPath();c.moveTo(x+d*.35,h*.35);c.lineTo(x+d*.65,h*.35);c.lineTo(x+d,h*.40);c.lineTo(x+d*1.04,b);c.lineTo(x-d*.04,b);c.lineTo(x,h*.40);c.fill();c.fillStyle="rgba(0,0,0,.22)";c.fillRect(x+d*.78,h*.41,d*.2,b-h*.41);}c.fillStyle="rgba(90,65,40,.35)";c.fillRect(0,h*.95,w,h*.05);};
  const cream=lit("#f0e6d4",.42);
  hall(-13.2,-4.36,22.8,Z-.15,4.55,cream,cream,tile,cream,bulb,"e");wall([-9.25,41],[-9.25,Z-.2]).pane(g,cream,0,Z-41.2,.05,4.55);wall([-9.3,Z-.2],[-9.3,41]).pane(g,cream,0,Z-41.2,.05,4.55);wall([-5.75,41],[-5.75,Z-.2]).pane(g,cream,0,Z-41.2,.05,4.55);
  const stock=(w,a,b,y0,y1,paint,d=.3)=>{poster(g,w,a,b,y0,y1,d,1024,Math.round(1024*(y1-y0)/(b-a)),paint,self);for(const t of [a,b])w.bar(g,cream,t-.03,t+.03,y0-.1,y1+.05,0,d+.10);w.bar(g,cream,a,b,y1,y1+.05,0,d+.10);w.bar(g,brown,a,b,y0-.1,y0,0,d+.08);};
  {const back=wall([-13.2,41.6],[-9.32,41.6]);stock(back,.1,3.7,.45,3.3,clothes(3));const b2=wall([-9.2,38.4],[-5.8,38.4]);stock(b2,.1,3.3,.35,2.9,shoes(8,5));const b3=wall([-5.7,41.9],[-4.4,41.9]);stock(b3,.05,1.2,.4,3.2,clothes(19));
    // beside the escalator: the shoe wall the visitor passes (2024-04)
    stock(wall([-13.2,Z-.3],[-13.2,41.7]),.1,3,.45,3.3,shoes(31));const e=wall([-5.35,40.4],[-5.35,23.4]);for(let i=0;i<6;i++)stock(e,.1+i*2.8,2.7+i*2.8,.35,2.95,(i%3===2?clothes:shoes)(20+i,5));e.pane(g,cream,0,e.L,.05,4.5,-.05);}
  // ---- the corner shop: dark red-brown piers, one large window to a bay with a transom, each window dressed its own way. Bays measured
  // on the photograph of July 2022: on Nathan Road piers at z 45.6, 42, 39 and a grey stone pillar at 35.2; names in lit gold.
  const night_=lit("#1d1b1a",.05),oak=lit("#7b5533",.30),gilt=lit("#d9a862",.75),plinth=lit("#efe6d6",.55),felt=lit("#3b4038",.22),walnut=lit("#3d2a20",.16);
  hall(9.1,X+.2,38.5,Z+.2,4.4,oak,walnut,tile,ceil,bulb,"e");hall(16.6,X+.2,23.2,38.5,4.4,oak,walnut,tile,ceil,bulb,"e");
  const jewels=(seed,rows,bg)=>(c,w,h)=>{const r=hk.rng(seed),v=h/rows,n=Math.max(2,Math.round(w/v/1.25)),u=w/n;c.fillStyle=bg;c.fillRect(0,0,w,h);for(let j=0;j<rows;j++)for(let i=0;i<n;i++){const x=i*u+u*.08,y=j*v+v*.10,W_=u*.84,H_=v*.78,q=c.createRadialGradient(x+W_/2,y,2,x+W_/2,y+H_*.5,W_*.8);q.addColorStop(0,"#fff3d2");q.addColorStop(1,"#b98d50");c.fillStyle=q;c.fillRect(x,y,W_,H_);
    c.fillStyle="#f7f1e6";const cx=x+W_/2,b=y+H_;if(r()<.55){c.beginPath();c.moveTo(cx-W_*.20,b);c.quadraticCurveTo(cx-W_*.20,b-H_*.42,cx-W_*.06,b-H_*.52);c.lineTo(cx-W_*.06,b-H_*.72);c.lineTo(cx+W_*.06,b-H_*.72);c.lineTo(cx+W_*.06,b-H_*.52);c.quadraticCurveTo(cx+W_*.20,b-H_*.42,cx+W_*.20,b);c.fill();c.strokeStyle="#c08a2c";c.lineWidth=Math.max(2,W_*.02);c.beginPath();c.arc(cx,b-H_*.50,W_*.10,.2,2.94);c.stroke();}else for(const d of [-.26,0,.26]){c.fillRect(cx+d*W_-W_*.08,b-H_*.20,W_*.16,H_*.20);c.fillStyle="#c08a2c";c.fillRect(cx+d*W_-W_*.03,b-H_*.27,W_*.06,H_*.07);c.fillStyle="#f7f1e6";}
    c.fillStyle="rgba(50,30,15,.4)";c.fillRect(x,b,W_,v*.04);}};
  // What stands in a window from a to b: "cases" lit niches with a pale banner over them, "counter" a long glass counter and lamps,
  // "watch" slim lit stands before a dark curtain, "stone" one plinth before green felt.
  const dress=(w,a,b,kind,seed)=>{const L=b-a,m=(a+b)/2;
    if(kind==="cases"){w.bar(g,walnut,a,b,.45,3.2,-1.9,-1.45);poster(g,w,a+.15,b-.15,1.0,2.35,-1.42,768,Math.round(768*1.35/(L-.3)),jewels(seed,2,"#4a3020"),self);w.bar(g,oak,a,b,.45,.92,-1.45,-.75);w.bar(g,plinth,a+.1,b-.1,.92,.95,-1.42,-.78);for(let i=0;i<3;i++){const t=a+L*(.2+.3*i);w.bar(g,plinth,t-.10,t+.10,.95,1.12+.10*(i%2),-1.15,-.95);w.bar(g,gilt,t-.03,t+.03,1.12+.10*(i%2),1.2+.10*(i%2),-1.08,-1.02);}
      poster(g,w,m-L*.3,m+L*.3,2.42,3.95,-1.2,256,256,(c,W_,H_)=>{shade(c,0,0,W_,H_,"#e7c48e","#c3914f");c.fillStyle="rgba(255,245,220,.35)";c.fillRect(W_*.1,0,W_*.12,H_);c.fillRect(W_*.62,0,W_*.08,H_);},self);}
    else if(kind==="counter"){w.bar(g,walnut,a,b,.45,.85,-1.5,-.7);poster(g,w,a+.1,b-.1,.85,1.28,-.69,768,Math.round(768*.43/(L-.2)),jewels(seed,1,"#5a3c26"),self);w.bar(g,rim,a+.05,b-.05,.85,1.3,-1.5,-.72);w.bar(g,gilt,a,b,1.3,1.33,-1.5,-.68);w.bar(g,walnut,a,b,0,4.4,-3.4,-3.26);poster(g,w,a+.05,b-.05,1.7,3.3,-3.2,768,Math.round(768*1.6/(L-.1)),jewels(seed+1,3,"#6b4a2e"),self);for(let i=0;i<3;i++){const t=a+L*(.22+.28*i);beam(g,M.black,w.at(t,4.35,-1.1),w.at(t,2.75,-1.1),.02);w.bar(g,gilt,t-.10,t+.10,2.6,2.78,-1.2,-1.0);}}
    else if(kind==="watch"){w.bar(g,night_,a,b,.4,4.3,-1.7,-1.5);for(let t=a+.12;t<b-.1;t+=.24)w.bar(g,walnut,t-.03,t+.03,1.0,4.2,-1.5,-1.44);w.bar(g,walnut,a,b,.4,.75,-1.5,-.5);const n=Math.max(2,Math.round(L/.62));for(let i=0;i<n;i++){const t=a+L*(i+.5)/n,y=1.2+.28*((i+seed)%3);w.bar(g,plinth,t-.09,t+.09,.75,y,-1.1,-.9);w.bar(g,M.black,t-.035,t+.035,y,y+.20,-1.03,-.98);w.bar(g,gilt,t-.05,t+.05,y+.06,y+.15,-.99,-.96);spot(g,bulb,...[w.at(t,4.28,-.9)].flat(),.07);}}
    else{w.bar(g,felt,a,b,.4,4.3,-1.5,-1.3);w.bar(g,walnut,a,b,.4,.7,-1.3,-.4);w.bar(g,plinth,m-.32,m+.32,.7,1.25,-1.05,-.55);w.bar(g,plinth,m-.75,m-.5,.7,1.0,-.95,-.7);w.bar(g,plinth,m+.52,m+.78,.7,1.45,-1.0,-.75);w.bar(g,gilt,m-.08,m+.08,1.25,1.5,-.85,-.75);for(const d of [-.6,0,.6])spot(g,bulb,...w.at(m+d,4.28,-.8),.07);
      poster(g,w,m-.55,m+.55,1.9,3.15,-1.24,256,290,(c,W_,H_)=>{const q=c.createRadialGradient(W_/2,H_/2,5,W_/2,H_/2,W_*.7);q.addColorStop(0,"#fff6dc");q.addColorStop(.25,"#c9c39a");q.addColorStop(1,"#454b3f");c.fillStyle=q;c.fillRect(0,0,W_,H_);c.strokeStyle="#fffdf2";c.lineWidth=2;for(let i=0;i<8;i++){const a_=i*.785;c.beginPath();c.moveTo(W_/2,H_/2);c.lineTo(W_/2+W_*.3*Math.cos(a_),H_/2+W_*.3*Math.sin(a_));c.stroke();}},self);}};
  const gold=(w,a,b,text,serif)=>poster(g,w,a,b,3.2,3.54,.05,768,Math.round(768*.34/(b-a)),(c,W_,H_)=>fit(c,text,8,W_-8,H_*.54,H_*.98,"#ffd98a",serif?'Georgia,"Times New Roman",serif':arial,700),{...clearText,emissive:"#ffd98a",emissiveIntensity:1.1});
  // piers: [from,to] along the wall; windows lie between them
  const bays=(w,L_,piers,kinds)=>{w.bar(g,brown,0,L_,4.3,4.5,-.5,-.02);w.bar(g,brown,0,L_,0,.40,-.5,-.02);
    for(const [a,b,m] of piers){w.bar(g,m||brown,a,b,0,4.5,-.6,m?.10:.03);}
    piers.slice(1).forEach(([b],i)=>{const a=piers[i][1],k=kinds[i];if(!k)return;w.pane(g,see,a,b,.4,4.3,-.22);w.bar(g,brown,a,b,3.14,3.22,-.30,-.14);for(const t of [a,b-.04])w.bar(g,brown,t,t+.04,.4,4.3,-.30,-.14);dress(w,a+.05,Math.min(b-.05,w===s2?s2.L-1.65:1e3),k,i*7+3);});};
  bays(e2,PZ-23,[[0,.5],[3.3,3.72],[6.35,6.77],[10.13,10.25],[10.25,10.75,fin],[10.75,10.87],[14.3,14.7],[18.1,18.5],[22.3,PZ-23]],["stone","cases","counter",0,0,"counter","cases","watch"]);
  bays(s2,s2.L,[[0,.17],[2.85,3.2],[6.05,6.3],[8.05,8.2],[9.3,9.55],[11.6,s2.L]],[0,"cases","watch",0,"watch"]);
  // the door between the two watch windows: a panel of bronze scales (2024-12)
  {const w=s2;w.pane(g,brown,8.2,9.3,0,4.3,-.35);poster(g,w,8.3,9.2,.1,3.1,-.32,256,853,(c,W_,H_)=>{shade(c,0,0,W_,H_,"#b98a55","#6d4526");const r=hk.rng(9);for(let j=0;j<60;j++)for(let i=0;i<10;i++){c.fillStyle=["rgba(255,215,150,.35)","rgba(60,30,12,.35)","rgba(150,95,50,.5)"][Math.floor(r()*3)];c.beginPath();c.arc((i+.5*(j%2))*28,j*15,13,0,Math.PI);c.fill();}},{emissive:"#ffffff",emissiveIntensity:.35});w.bar(g,gilt,9.08,9.12,.9,1.9,-.3,-.24);}
  gold(e2,.74,3.1,"HEARTS ON FIRE");gold(s2,9.68,11.5,"FRANCK MULLER",true);gold(s2,6.32,7.98,"FRANCK MULLER",true);
  poster(g,e2,8.1,9.3,2.15,2.85,-.2,320,187,(c,W_,H_)=>{fit(c,"周大福",30,W_-30,H_*.36,84,"#fffdf6",hei,700);fit(c,"CHOW TAI FOOK",40,W_-40,H_*.80,30,"#fffdf6",arial,600);},{...clearText,emissive:"#ffffff",emissiveIntensity:.9});
  // the leftmost bay carries a changing violet picture under an arched name
  s2.pane(g,brown,.17,2.85,.35,4.45,-.12);poster(g,s2,.35,2.65,.5,3.3,-.08,384,468,(c,w,h)=>{const q=c.createLinearGradient(0,0,w,h);q.addColorStop(0,"#5b2f8a");q.addColorStop(1,"#a77bd0");c.fillStyle=q;c.fillRect(0,0,w,h);const r=hk.rng(5);for(let i=0;i<9;i++){c.globalAlpha=.35;c.fillStyle=i%2?"#e6cdf4":"#3c1c66";c.beginPath();c.ellipse(w*r(),h*r(),40+90*r(),20+60*r(),r()*3,0,7);c.fill();}c.globalAlpha=1;},{emissive:"#ffffff",emissiveIntensity:.45});
  poster(g,s2,.3,2.7,3.42,4.4,-.08,768,314,(c,w,h)=>{c.fillStyle="#f2e9d6";c.textAlign="center";c.textBaseline="middle";c.font='600 64px Georgia,"Times New Roman",serif';const t=[..."FRANCK MULLER"],W_=t.map(ch=>c.measureText(ch).width),all=W_.reduce((a,b)=>a+b),R=900,k=660/all/R;let at=-all/2;t.forEach((ch,i)=>{const a=(at+W_[i]/2)*k;at+=W_[i];c.save();c.translate(w/2+R*Math.sin(a),h*.26+R*(1-Math.cos(a)));c.rotate(a);c.fillText(ch,0,0);c.restore();});c.font='600 46px Georgia,serif';c.fillText("GENEVE",w/2,h*.74);},clearText);
  // the red fascia's name: twice on Nathan Road, once on Peking Road
  const chow=(w,a,b)=>{poster(g,w,a,a+(b-a)*.44,4.72,5.52,.06,512,192,(c,W_,H_)=>fit(c,"周大福",8,W_-8,H_*.53,168,"#fffaf2",hei,800),{...clearText,emissive:"#ffffff",emissiveIntensity:.9});poster(g,w,a+(b-a)*.50,b,4.95,5.28,.06,512,80,(c,W_,H_)=>fit(c,"CHOW TAI FOOK",6,W_-6,H_*.55,58,"#fffaf2",arial,600),{...clearText,emissive:"#ffffff",emissiveIntensity:.9});};
  chow(s2,13.33-8.9,17.8-8.9);chow(e2,PZ-42.7,PZ-38);chow(e2,PZ-34.4,PZ-29.8);e2.bar(g,fin,10.25,10.75,4.4,5.78,0,.09);
  // The long window above it: a row of different shops, each a room of its own from post to post. Posts and rooms measured on the
  // photograph of July 2022; what it does not show has a plain wall and ceiling lamps.
  const paint_=(c,g_=.2)=>lit(c,g_,.8),RM={dark:paint_("#2c2927",.10),umber:paint_("#4a3a30",.16),taupe:paint_("#756b60",.24),grey:paint_("#7d807d",.20),cream:paint_("#cbbfa8",.34),sage:paint_("#8c9484",.24),coal:paint_("#3b3d3e",.14),deck:paint_("#57504a",.14)};
  // a,b: along the wall. deep: metres. lamps: "spots", "strip" (one line along the back), "bars" (short tubes) or "drops" (pendants)
  const room=(w,a,b,y0,y1,d0,{wall:wm,ceil:cm=RM.coal,deep=2.8,lamps="spots",step=1.2,rail,shelf})=>{const d=d0-deep,L_=b-a;
    w.pane(g,wm,a,b,y0,y1,d);w.bar(g,wm,a+.01,a+.07,y0,y1,d,d0-.06);w.bar(g,wm,b-.07,b-.01,y0,y1,d,d0-.06);w.bar(g,cm,a,b,y1-.06,y1,d,d0-.06);w.bar(g,RM.deck,a,b,y0,y0+.06,d,d0-.06);
    if(lamps==="strip")w.bar(g,bulb,a+.3,b-.3,y1-.34,y1-.28,d+.02,d+.10);else for(let t=a+step*.6;t<b-.3;t+=step){if(lamps==="spots")for(const e of [.8,1.9])w.bar(g,bulb,t-.05,t+.05,y1-.075,y1-.06,d0-e-.05,d0-e+.05);else if(lamps==="bars")w.bar(g,cool,t-.45,t+.45,y1-.09,y1-.06,d0-1.5,d0-1.42);else{w.bar(g,M.black,t-.01,t+.01,y1-.62,y1-.06,d0-1.2,d0-1.18);w.bar(g,bulb,t-.10,t+.10,y1-.74,y1-.62,d0-1.29,d0-1.09);}}
    // a hanging rail with dark coats, or a plain counter: shapes only
    if(rail){w.bar(g,chrome,a+.4,b-.4,y0+1.55,y0+1.58,d+.5,d+.53);const q=hk.rng(Math.round(a*7));for(let t=a+.5;t<b-.5;t+=.13+.2*q())w.bar(g,[RM.coal,RM.grey,RM.umber,RM.dark][Math.floor(q()*4)],t-.03,t+.03,y0+.62+.2*q(),y0+1.53,d+.28,d+.75);}
    if(shelf)w.bar(g,shelf,a+.4,b-.4,y0+.06,y0+.95,d+.5,d+1.0);};
  const post_=paint_("#6d6f6c",.08),row=(w,a,b,y0,y1,d0,posts,rooms_)=>{w.pane(g,see,a,b,y0,y1,d0);for(const t of posts)w.bar(g,post_,t-.09,t+.09,y0,y1,d0-.10,d0+.10);for(const [p,q,o] of rooms_)room(w,p,q,y0,y1,d0,o);};
  // a hanging picture case, half dark and half pale, as in five windows running
  const hung=(t0,t1,seed)=>poster(g,e2,t0+.18,t1-.18,7.86,8.74,-.52,320,140,(c,W_,H_)=>{const q=hk.rng(seed);shade(c,0,0,W_,H_,"#eef0dc","#d9dcba");shade(c,0,0,W_*(.42+.2*q()),H_,["#3a2f26","#4b1f1c","#33382c","#7a5a2c"][seed%4],"#1d1916");c.strokeStyle="#c79a45";c.lineWidth=4;c.beginPath();c.arc(W_*.78,H_*.42,H_*.22,.3,2.8);c.stroke();c.fillStyle="#d9c7a0";if(seed%3===0){c.beginPath();c.moveTo(W_*.08,H_*.95);c.quadraticCurveTo(W_*.18,H_*.25,W_*.36,H_*.7);c.lineTo(W_*.34,H_*.95);c.fill();}else if(seed%3===1){c.fillRect(W_*.10,H_*.30,W_*.22,H_*.10);c.fillRect(W_*.10,H_*.52,W_*.16,H_*.06);}else for(const x of [.10,.20,.30])c.fillRect(W_*x,H_*(.25+x),W_*.045,H_*.55);},{emissive:"#ffffff",emissiveIntensity:.6});
  row(s2,0,s2.L,7.28,9.6,-.33,[.09,1.2,3.2,5.2,7.6,10.4],[[.1,5.2,{wall:RM.umber,lamps:"spots"}],[5.2,s2.L-.1,{wall:RM.dark,lamps:"drops",step:1.7,deep:2.2,shelf:RM.umber}]]);
  row(e2,0,PZ+8,7.28,9.6,-.33,[.12,3.24,5.59,8,10.5,13.1,15.6,17.7,20,22.3,24.6,27.1,29.4,30.8,32.2,36,37.6,40.4,43.2,46.3,49.4,PZ+7.9],
    [[2.6,5.59,{wall:RM.dark,step:.9}],[13.1,17.7,{wall:RM.dark,lamps:"drops",step:1.5}],[17.7,29.4,{wall:RM.umber,ceil:RM.taupe,lamps:"spots",step:1.15,shelf:RM.dark}],[36,37.6,{wall:RM.umber,deep:.5}],[37.6,46.3,{wall:RM.grey,lamps:"bars",step:1.9,rail:1}],[46.3,PZ+7.9,{wall:RM.taupe,ceil:RM.cream,lamps:"strip"}]]);
  e2.pane(g,RM.grey,32.29,35.91,7.3,9.58,-.40);                      // a shut window, grey boards
  for(const [a,b] of [[29.49,30.71],[30.89,32.11]])poster(g,e2,a,b,7.34,9.5,-.42,128,226,(c,W_,H_)=>{shade(c,0,0,W_,H_,"#e6ecab","#c9d488");c.fillStyle="rgba(90,100,60,.45)";for(const y of [.36,.66])c.fillRect(W_*.12,H_*y,W_*.76,2);},{emissive:"#ffffff",emissiveIntensity:.65});
  e2.pane(g,RM.cream,37.75,39.1,7.3,9.4,-.55);e2.pane(g,RM.cream,45.0,46.1,7.3,9.4,-.55);
  [[17.7,20],[20,22.3],[22.3,24.6],[24.6,27.1],[27.1,29.4]].forEach(([a,b],i)=>hung(a,b,i+3));
  // further north, seen by nobody but for one lit yellow panel at z -24: four plain rooms
  row(E,ez(-8.05),E.L,7.1,9.75,-.12,[ez(-8.15),ez(-11.2),ez(-14.3),ez(-17.4),ez(-20.5),ez(-23.6),ez(-26.7),ez(-29.8),ez(-32.9),ez(-36),ez(-39.1),ez(-42.2),E.L-.1],
    [[ez(-8.15),ez(-17.4),{wall:RM.coal,lamps:"drops",step:2.1}],[ez(-17.4),ez(-23.6),{wall:RM.sage,lamps:"spots",step:1.6}],[ez(-23.6),ez(-32.9),{wall:RM.cream,ceil:RM.taupe,lamps:"strip",shelf:RM.umber}],[ez(-32.9),E.L-.1,{wall:RM.grey,lamps:"bars",step:2.4}]]);
  E.bar(g,pit,ez(-8),E.L,9.76,9.94,-3.2,-.03);E.pane(g,pit,ez(-8),E.L,9.6,12.1,-.35);   // nothing shows between ceiling and louvres
  E.pane(g,lit("#d9b13c",.55),ez(-23.72),ez(-25.2),7.2,9.6,-.4);
  const tag=(w,t,y=8.3,k=1)=>poster(g,w,t,t+k,y,y+.86*k,-.46,160,138,(c,W_,H_)=>{c.fillStyle="#b01c2c";c.fillRect(0,0,W_,H_);c.strokeStyle="#d9a45c";c.lineWidth=4;c.strokeRect(5,5,W_-10,H_-10);fit(c,"周大福",18,W_-18,H_*.42,46,"#ffe6ae",hei,700);fit(c,"CHOW TAI FOOK",24,W_-24,H_*.78,16,"#ffe6ae",arial,600);},{emissive:"#ffffff",emissiveIntensity:.75});
  const show=(w,a,b,kind,seed)=>{const n=Math.max(1,Math.round((b-a)/2.4));poster(g,w,a,b,7.36,9.42,-.45,320*n,Math.round(320*n*2.06/(b-a)),(c,W_,H_)=>{const r=hk.rng(seed);
    if(kind==="pale"){shade(c,0,0,W_,H_,"#dcefe9","#c5ddd9");for(let k=0;k<9*n;k++){const R=H_*(.10+.12*r()),x=(k+.5)*W_/(9*n),col=["#5aa6c9","#efc04d","#d9695f","#7c8590","#f0a9b8","#e8d9b8","#4b4a50"][k%7];c.fillStyle=col;c.beginPath();c.arc(x,H_-R*.8,R,0,7);c.fill();c.fillStyle="rgba(255,255,255,.35)";c.beginPath();c.arc(x-R*.3,H_-R*1.1,R*.35,0,7);c.fill();}c.fillStyle="#e6b23c";c.fillRect(W_*.38,H_*.18,W_*.24,H_*.10);c.fillStyle="#c9535a";c.fillRect(W_*.42,H_*.32,W_*.16,H_*.07);}
    else if(kind==="gold"){shade(c,0,0,W_,H_,"#2c2723","#120f0e");c.fillStyle="#e0ac4a";c.beginPath();c.moveTo(W_*.15,H_*.62);c.quadraticCurveTo(W_*.3,H_*.2,W_*.42,H_*.5);c.quadraticCurveTo(W_*.5,H_*.75,W_*.15,H_*.62);c.fill();c.fillRect(W_*.55,H_*.36,W_*.32,H_*.06);c.fillRect(W_*.55,H_*.50,W_*.24,H_*.05);}
    else if(kind==="banner"){for(let k=0;k<2*n;k++){const x=k*W_/(2*n),u=W_/(2*n);shade(c,x,0,u,H_,k%3?"#4b1218":"#241416",k%3?"#2a0a0e":"#120a0b");c.strokeStyle="#d9b064";c.lineWidth=5;c.beginPath();c.arc(x+u/2,H_*.52,u*.22,-.9,4.0);c.stroke();c.fillStyle="#f1d590";c.beginPath();c.arc(x+u/2,H_*.74,u*.07,0,7);c.fill();c.fillRect(x+u*.3,H_*.14,u*.4,H_*.03);}}
    else{shade(c,0,0,W_,H_,"#eef3d0","#cfdf9a");for(let k=0;k<4*n;k++){const x=(k+.5)*W_/(4*n);c.fillStyle=["#8fae4a","#f6f7ea","#d6b35a"][k%3];c.fillRect(x-W_*.03/n,H_*(.32+.2*r()),W_*.06/n,H_*.5);}c.fillStyle="#6f8c38";c.fillRect(0,H_*.9,W_,H_*.1);}},{emissive:"#ffffff",emissiveIntensity:.62});};
  // Nathan Road: a dark window with a small red panel, a gold and black picture, a pale mural over three panes, a large red panel
  tag(e2,1.1,7.95);show(e2,3.35,5.48,"gold",5);show(e2,5.7,13.0,"pale",21);tag(e2,13.6,7.5,2);
  tag(s2,1.6,7.6);tag(s2,10.9);show(s2,5.4,7.5,"gold",13);show(s2,7.75,9.2,"banner",8);

  // ---- Nathan Road north of the shop: stone fins with black louvres, doors, windows
  const fins=[22.2,20.3,18.4,16.5,14.6,12.7,11.3];
  E.pane(g,M.dark,ez(23),ez(11.3),0,5.75,-.15);for(const z of fins)block(g,fin,X-.3,X+.55,0,5.75,z-.2,z+.2,"tu");
  
  // the doors at z 0.4 and their canopy
  E.bar(g,chrome,ez(5.2),ez(-4.4),3.05,3.4,-.3,.9);E.pane(g,dim,ez(5.2),ez(-4.4),3.4,5.75,-.1);E.pane(g,see,ez(5.2),ez(-4.4),.05,3.05,-.12);face(g,M.soffit,[[X-7,3.06,5.2],[X+.9,3.06,5.2],[X+.9,3.06,-4.4],[X-7,3.06,-4.4]].map((q,i,a)=>a[[0,3,2,1][i]]));
  for(let i=0;i<=6;i++)E.bar(g,chrome,ez(5.2)+i*1.6-.04,ez(5.2)+i*1.6+.04,.05,3.05,-.16,-.06);for(let i=0;i<3;i++)for(const s of [-.14,.14])beam(g,chrome,[X-.02,.85,3.6-i*3.2+s],[X-.02,1.75,3.6-i*3.2+s],.035);
  {face(g,tile,[[X-7,.09,5.2],[X+.05,.09,5.2],[X+.05,.09,-4.4],[X-7,.09,-4.4]],[[0,0],[7,0],[7,9.6],[0,9.6]]);const w=wall([X-7,5.2],[X-7,-4.4]);w.pane(g,sand,0,w.L,.05,3.05);for(const t of [2.2,5.4]){w.bar(g,chrome,t,t+1.9,.05,2.5,0,.06);w.bar(g,chrome,t+.93,t+.97,.05,2.5,0,.09);w.bar(g,M.black,t+.5,t+1.4,2.62,2.8,0,.05);}wall([X,5.2],[X-7,5.2]).pane(g,sand,0,7,0,3.05,.02);wall([X-7,-4.4],[X,-4.4]).pane(g,sand,0,7,0,3.05,.02);for(let i=0;i<5;i++)for(let j=0;j<3;j++)spot(g,bulb,X-6+i*1.4,3.03,-3+j*3.4,.08);}
  E.pane(g,sand,ez(11.2),ez(5.2),0,5.75,-.05);E.bar(g,sand,ez(5.4),ez(5.14),0,5.75,-.3,.03);
  const cut=[-4.4,-11.8,-19.2,-26.6,-34,-41.6];
  for(let i=0;i<5;i++){const a=ez(cut[i]),b=ez(cut[i+1]);E.bar(g,fin,a,a+.45,0,5.8,-.3,.18);E.pane(g,dim,a+.45,b,.3,4.3,-.1);E.bar(g,M.grey,a+.45,b,4.3,5.8,-.3,.06);E.bar(g,M.stone,a+.45,b,0,.3,-.3,.04);for(let t=a+2.7;t<b-.4;t+=2.3)E.bar(g,chrome,t,t+.08,.3,4.3,-.12,-.02);}
  E.bar(g,fin,EN-.45,EN,0,5.8,-.3,.18);E.pane(g,M.stone,EN,E.L,0,5.8);E.bar(g,M.dark,EN+.6,EN+2.7,.05,2.9,0,.05);
  // lamps under the dark band
  for(let z=21;z>-7;z-=2.4)spot(g,bulb,X+.2,5.74,z,.07);for(let z=43;z>24;z-=1.5)spot(g,bulb,X+.4,4.49,z,.06);for(let x=10;x<20;x+=1.5)spot(g,bulb,x,4.49,Z+.35,.06);

  // ---- Lock Road (no photograph of the wall itself: position of the doors from the map, the rest is a guess and says nothing)
  W.pane(g,M.stone,0,wz(-26.2),0,7);W.pane(g,M.stone,wz(-19.2),wz(.2),0,7);W.pane(g,M.stone,wz(3),wz(30.06),0,7);W.pane(g,M.stone,wz(-26.2),wz(-19.2),4.5,7);W.pane(g,M.stone,wz(.2),wz(3),3,7);
  {const a=wz(-26.2),b=wz(-19.2),w=wall([-X+6,-26.2],[-X+6,-19.2]);w.pane(g,pit,0,7,0,4.5);for(const [p,q] of [[[-X,-26.2],[-X+6,-26.2]],[[-X+6,-19.2],[-X,-19.2]]])wall(p,q).pane(g,M.soffit,0,6,0,4.5);face(g,M.soffit,[[-X,4.5,-26.2],[-X+6,4.5,-26.2],[-X+6,4.5,-19.2],[-X,4.5,-19.2]]);face(g,M.stone,[[-X,.09,-19.2],[-X+6,.09,-19.2],[-X+6,.09,-26.2],[-X,.09,-26.2]]);
    W.bar(g,M.sign,a,b,4.2,4.5,-.1,.06);W.bar(g,chrome,a-.12,a+.03,0,4.5,-.2,.06);W.bar(g,chrome,b-.03,b+.12,0,4.5,-.2,.06);for(const z of [-24.5,-21])spot(g,cool,-X+2.5,4.48,z,.3);}
  W.pane(g,dim,wz(.2),wz(3),0,3,-.15);for(const t of [wz(.2),wz(3)])W.bar(g,chrome,t-.05,t+.05,0,3,-.3,.03);W.bar(g,chrome,wz(1.55),wz(1.65),0,3,-.15,-.05);W.bar(g,chrome,wz(0),wz(3.2),3,3.25,-.1,.9);
  for(const [a,b,y0,y1] of [[-43,-39,.5,3.3],[-37,-29,3.6,6.4],[-15,-9,.4,3.4],[-7,-3,3.6,6.4],[6,12,3.6,6.4],[15,19,.05,3.2],[22,28,3.6,6.4]])W.bar(g,M.louvre,wz(a),wz(b),y0,y1,0,.06);
  W.pane(g,dim,wz(29.9),W.L-.9,.25,4,-.05);W.bar(g,M.white,wz(30),W.L+.05,4,5.55,-.2,.08);W.bar(g,M.white,W.L-.9,W.L+.05,0,4,-.2,.08);W.bar(g,M.ink,wz(30),W.L+.05,5.55,7.1,-.5,.12);for(let t=wz(32.6);t<W.L-1;t+=2.4)W.bar(g,chrome,t,t+.09,.2,4,-.1,.04);W.bar(g,M.stone,wz(30),W.L-.9,0,.25,-.2,.06);
  for(const z of [-28,-16.5,4.2,13.4]){beam(g,M.plant,[-X-.09,.2,z],[-X-.09,7,z],.13);}for(let z=-40;z<30;z+=8)block(g,M.black,-X-.35,-X,3.45,3.6,z-.12,z+.12);

  // ---- terraces: ivy in the troughs, glass rails, a door to each level, small lamps (December 2009)
  {const green=window.HK_PROPS.grove({group:garden,seed:"isquare"});
    for(let i=0;i<6;i++){const [x,y]=STEP[i],r=hk.rng(i+40);
      // one level has a clipped square hedge; elsewhere the ivy grows in lengths of its own, with the white trough bare between them (2009-12)
      if(i===1){green.shrubs([[x+.42,y+.45,GAP[0]+.8],[x+.42,y+.45,GAP[1]-.8]],{height:1.05,width:.95,kind:"dark",seed:i+3});}
      else for(let z=GAP[0]+.8+r()*1.5;z<GAP[1]-2.5;){const e=Math.min(GAP[1]-.8,z+3+r()*6);green.shrubs([[x+.42,y+.42,z],[x+.42,y+.42,e]],{height:.30+.34*r(),width:.65+.4*r(),kind:"dark",seed:i*9+Math.round(z+30)});z=e+.5+r()*2.2;}
      const w=wall([x+1.05,GAP[0]+.2],[x+1.05,GAP[1]-.2]);w.pane(garden,rim,0,w.L,y,y+1.15);for(let t=0;t<w.L;t+=1.9)w.bar(garden,chrome,t,t+.03,y,y+.35,-.02,.02);w.bar(garden,chrome,0,w.L,y,y+.12,-.03,.03,false);}
    green.plant("isquare_ivy");
    // mullions of the milky walls that face Lock Road
    for(let i=1;i<6;i++){const w=wall([STEP[i][0],GAP[0]],[STEP[i][0],GAP[1]]);for(let t=1.2;t<w.L;t+=1.2)w.bar(garden,chrome,t-.03,t+.03,STEP[i-1][1],STEP[i][1]-.75,0,.10,true,false);}}

  // ---- tower: rails and warm lamps on the open terraces between the violet boxes
  const lamp=(y,n)=>{for(let i=0;i<n;i++)for(const z of [K.box-1,K.box-3.2])face(tower,bulb,[[K.boxW+1+i*2.3,y,z],[K.boxW+1.3+i*2.3,y,z],[K.boxW+1.3+i*2.3,y,z+.3],[K.boxW+1+i*2.3,y,z+.3]]);};
  for(const [y0,y1] of BOX){if(y0>80)lamp(y0-.02,8);for(const w of [fw,bw]){w.pane(tower,rim,0,w.L,y1,y1+1.15,-.1);w.bar(tower,chrome,0,w.L,y1+1.13,y1+1.19,-.13,-.07);}wall([X-.1,K.box],[X-.1,GAP[0]]).pane(tower,rim,0,4.8,y1,y1+1.15);}

  // The single viewer has no street of its own: the pavement runs on a few metres and fades. On the map the district draws it.
  if(k.studio){const r=window.HK_PROPS.roadside({hk,group:ground,seed:"isquare"}),o=[[-X-1.4,Z+4.2],[X+2.6,Z+4.2],[X+2.6,-Z],[-X-1.4,-Z]];
    r.fade(o,{surface:"bricks",width:1.2,out:6,y:.02,closed:true,side:-1});r.finish("isquare_fade");}

  root.userData.afterFinish=()=>{
    rooms.finish(root);const aged=window.HK_PROPS.weather({hk});
    aged(M.deck,"concrete",{runs:0,broad:.14,patch:.1,foot:0});aged(M.under,"concrete",{runs:0,broad:.25,patch:.12,foot:0});aged(M.brown,"concrete",{runs:0,broad:.3,patch:.12,foot:0});aged(M.lag,"concrete",{runs:.5,broad:.18,patch:.05});aged(M.plant,"paint",{runs:.35,broad:.08});
    aged(M.panel,"paint",{runs:.30,broad:.05});aged(M.blank,"paint",{runs:.35,broad:.07});aged(M.white,"paint",{runs:.22,foot:0,broad:.04});aged(M.grey,"paint",{runs:.35,broad:.06});aged(M.stone,"stone",{runs:.45,foot:.5,broad:.08,patch:.02});aged(M.frame,"paint",{runs:.2,broad:.1});aged(M.tin,"paint",{runs:.2,broad:.05,foot:0});
    aged(fin,"stone",{runs:.25,foot:.35,broad:.05,patch:0,salt:0});aged(grey,"stone",{runs:.12,foot:.25,broad:.04,patch:0,salt:0});aged(M.pave,"stone",{runs:0,broad:.12,patch:.03,foot:0,salt:0});
    aged.finish(root);
  };
};
