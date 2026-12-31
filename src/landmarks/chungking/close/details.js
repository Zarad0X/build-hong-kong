// Chungking Mansions, near: the six pieces cut in Blender (porch, escalators, sign lattice, awnings, cooler
// rack), what the arcade and the shops hold, window grilles, coolers, pipes, the back lane, the roofs' odds and ends,
// and what stands on the pavement. Photographs: April to October 2024 for the street, 2013 for roofs and lane.
window.chungkingDetails=K=>{
  const {over,kit,T,hk,root,onMap,M,std,clad,rooms,wall,L,TOP,WALL,POD,ZF,ZS,Z17,X,F,pb,px,racks,walls,grilles,fans,rand}=K,{box,beam,tube,face,body,base,roof,ground,metal}=kit,pi=Math.PI,rnd=hk.rng(1961);
  const o=new T.Object3D();
  const place=(g,geometry,material,spots,name)=>{const mesh=new T.InstancedMesh(geometry,material,spots.length);spots.forEach(([x,y,z,ry=0,sx=1,sy=sx,sz=sx],i)=>{o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.set(sx,sy,sz);o.updateMatrix();mesh.setMatrixAt(i,o.matrix);});mesh.computeBoundingBox();mesh.computeBoundingSphere();mesh.name="chungking_"+name;g.add(mesh);return mesh;};

  // small round things, many of a kind: 48 triangles each, one draw for each colour
  const beads=new Map(),bead=new T.SphereGeometry(1,8,4),oval=(g,m,x,y,z,a,b,c)=>{const k=g.name+m.uuid;if(!beads.has(k))beads.set(k,[g,m,[]]);beads.get(k)[2].push([x,y,z,0,a,b,c]);};

  // ---- the porch and its letters (May 2021 close to, September and October 2024 from across the road): plain satin fronts,
  // sides at right angles in dark bronze; thin polished brass round the stone, and studs where the slabs meet
  const gilt=clad.metal(std("#eeddb0",.3,.25),{sky:"#fbf0d2",up:"#e6d09c",town:"#cdb078",finish:"brushed",matte:.4,vary:.02});gilt.emissive=new T.Color("#a58d5c");gilt.emissiveIntensity=.42;
  const bronze=std("#3a2718",.42,.45),brass=over(clad.metal(std("#d3bf88",.2,.3,{emissive:"#c8ab66",emissiveIntensity:.2}),{sky:"#fbf6d8",up:"#eee5b9",town:"#b8a06a",finish:"polished",panel:[2.3,9],joint:2,line:"#4a3516",matte:.04,vary:0}),"mirror",K.ALONG+"bool up_=hkPos.y<3.98||(hkPos.y>4.09&&hkPos.y<5.69);vec2 q_=up_?vec2(hkPos.y,hkPos.x+hkPos.z):vec2(u_.x,hkPos.y+hkPos.z);float a_=cWave(q_*vec2(.9,11.)),b_=cWave(vec2(q_.x*2.1+a_*2.,q_.y*30.+a_*2.)),c_=smoothstep(.36,.60,b_*.55+a_*.45);outgoingLight=mix(outgoingLight*1.05,mix(up_?vec3(.17,.10,.028):vec3(.36,.25,.075),up_?vec3(.62,.46,.18):vec3(.98,.88,.55),c_),.72*(1.-smoothstep(.03,.12,p_)));");
  place(base,window.ckPortalCanopy(T),M.granite,[[-4.96,4,ZS+.45,0,.89]],"porch");
  const PX=u=>-4.96+.89*u,PY=v=>4+.89*v,PZ=d=>ZS+.45+.89*d,trim=(u0,u1,v0,v1,d0,d1)=>box(base,brass,PX((u0+u1)/2),PY((v0+v1)/2),PZ((d0+d1)/2),(u1-u0)*.89,(v1-v0)*.89,(d1-d0)*.89);
  {const {face:front,side}=window.chungkingLetters(T,.1),at=[[PX(0),PY(0),PZ(1.597),0,.89]];place(base,front,gilt,at,"letters");place(base,side,bronze,at,"letter_sides");}
  trim(-3.47,3.47,.0,.095,1.60,1.645);trim(-3.47,3.47,-.012,.0,1.632,1.645);trim(-3.47,3.47,1.915,1.95,1.60,1.635);
  for(const k of [-1,1]){trim(k*3.45-.02,k*3.45+.02,.095,1.915,1.60,1.635);trim(k*3.44-.012,k*3.44+.012,-.012,.05,0,1.4);trim(k*3.44-.012,k*3.44+.012,1.9,1.95,0,1.4);trim(k*3.445-.025,k*3.445+.025,-3.7,-.012,.80,.87);trim(k*2.9-.03,k*2.9+.03,-3.7,-.2,.70,.88);}
  trim(-2.92,2.92,-.05,-.012,.5,.58);
  for(let k=-2;k<3;k++)box(base,M.granite,PX(k*1.1353),PY(.99),PZ(1.578),.046,1.80*.89,.03); // the joints of the slabs, closed to a hairline
  for(const u of [-2.66,-1.58,-.04,1.1,2.56])for(const a of [-.075,.075])for(const b of [-.07,.07]){const k=new T.CylinderGeometry(.02,.02,.012,10);k.rotateX(pi/2);const m=new T.Mesh(k,M.chrome);m.position.set(PX(u+a),PY(.985+b),PZ(1.603));base.add(m);}
  for(const d of [.48,1.08])for(let j=0;j<7;j++)tube(base,bronze,PX((j-3)*.9),4.076,PZ(d),.075,.018,.075,14);
  for(const d of [.48,1.08])for(let j=0;j<7;j++)tube(base,M.lamp,-4.96+(j-3)*.9*.89,4.062,ZS+.45+d*.89,.046,.02,.046,12);
  // stone over the inner jambs: the brass shows only as an edge (May 2021)
  for(const s of [-1,1])box(base,M.granite,-4.96+s*2.54,2.32,ZS+.80,.06,3.28,.62);
  const counter=std("#7f7a70",.4,.05,{emissive:"#8f8674",emissiveIntensity:.12});
  // the round-headed band of colours over the arcade's screen (May 2021)
  for(const [r,c] of [[1.15,"#b98d5c"],[.95,"#8f5c6d"],[.72,"#c98f74"],[.48,"#a33d3a"]]){const g=new T.CircleGeometry(r,28,0,pi),m=new T.Mesh(g,std(c,.8,0,{emissive:c,emissiveIntensity:.18}));m.position.set(-4.8,3.1,46.4-r*.02);base.add(m);}

  // ---- the pair of escalators (Blender), posters on the well's walls, the landing's lamps
  const steelish=metal(0xa9aaa9,.38);steelish.vertexColors=true;
  // The mesh is one piece; its treads and risers are painted black by where they lie: between the balustrades.
  const lift=window.ckCkeEscalator(T);{const p=lift.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const x=Math.abs(p.getX(i)),y=p.getY(i),z=p.getZ(i);c.fill(x>.22&&x<1.2&&y<(-z-.2)*.667+.35?.2:1,i*3,i*3+3);}lift.setAttribute("color",new T.BufferAttribute(c,3));}
  place(base,lift,steelish,[[-9.95,.1,ZS-.4,0,1.02,1,1]],"escalators");
  for(const x of [-1.45,0,1.45])beam(base,M.black,[-9.95+x,1.07,ZS-.7],[-9.95+x,4.67,ZS-6.1],.11,.06);
  for(let i=0;i<4;i++)box(base,M.lamp,-11+i*.7,6.94,42.6,.35,.05,.35);
  box(base,M.lamp,-9.95,2.965,ZS+.12,2.7,.03,.16);

  // ---- awnings, the lattice of the sign frames at both corners
  K.awnings.forEach(([x,w,y0,y1,d,m],i)=>place(base,window.ckShopAwning(T),m,[[x,y0+.16*(y1-y0)/1.05,ZS+.1,0,w/4.62,(y1-y0)/1.05,d/1.66]],"awning"+i));
  place(base,window.ckSignTruss(T),M.alu,[[-26.85,5.5,46.9,-pi/2,1,1,.72],[7.25,5.5,46.9,pi/2,1,1,.72],[-26.85,5.5,44.2,-pi/2,1,1,.72],[7.25,5.5,44.2,pi/2,1,1,.72]],"lattice");

  // ---- the shops: counters with boxes in heaps, a fruit and flower stall outside the southern chemist (2024-09, 2024-10)
  // (September 2024) glass counters crowded with boxes, packets hung over them, white baskets in front; the flowers stand in the boxes of the street railing
  const G=K.goods,few=["cream","drug","drug"];
  for(const [x0,x1,h,gap] of [[-16.6,-12.85,2.9,1.2],[-1.5,2.26,2.9,1],[2.76,5.68,2.66,.9]]){const c1=x1-gap,z=46.75;
    box(base,counter,(x0+c1)/2,.42,z,c1-x0,.64,.6);for(let x=x0+.1;x<c1-.05;x+=.135)for(let j=0;j<4;j++)if(rnd()<.92)G.pack(few[Math.floor(rnd()*3)],x,.12+.155*j,z+.27,.12,.145,.08);
    G.heap(few,x0+.1,c1-.1,.74,z-.22,z+.2,80,3.4);
    for(let x=x0+.12;x<x1-.1;x+=.12)if(rnd()<.8)G.pack(few[Math.floor(rnd()*3)],x,h-.42-.2*rnd(),47.12+.1*rnd(),.1,.19,.03,(rnd()-.5)*.3);
    for(let x=x0+.1;x<x1;x+=.62+.3*rnd())G.pack("price",x,h-.24,47.24,.16,.12,.01);
    for(const y of [.1,.42,.74,1.06,1.38,1.7,2.02])G.shelf(["gift","cream","drug"],x1-gap+.12,x1-.08,y,.26,(k,x,yy,w,t)=>G.pack(k,x,yy,46.62,w,t,.12));box(base,M.dark,x1-gap/2+.02,1.2,46.5,gap-.16,2.2,.06);}
  for(const [x,y] of [[-1.05,0],[-.45,0],[.15,0],[.75,0],[-.75,.35],[.45,.35],[-16.2,0],[-15.6,0],[-15,0]])G.basket(few,x,ZS+.42+.06*rnd(),y);
  for(const [x,y] of [[2.02,0],[2.02,.36],[5.4,0],[-13.1,0],[-13.1,.36]])G.pack("carton",x,y,ZS+.4,.44,.36,.4,.1*(rnd()-.5));
  for(const [x,y,s] of [[3.05,0,"carton"],[3.62,0,"carton"],[4.2,0,"basket"],[4.78,0,"carton"],[3.34,.3,"carton"]])G.basket(["cream","cream","phone"],x,ZS+.42+.06*rnd(),y,.5,.29,.38,s);
  const bloom=["#d8544f","#f0b63e","#e98a9d","#f2f0e8","#8a4f9e","#3f5a2c"].map(c=>std(c,.85));

  // ---- watches in the shop at the north corner
  for(let i=0;i<7;i++){box(base,M.cream,-25.9+i*.32,.55,47-.3*(i%2),.24,.36,.24);oval(base,i%2?gilt:M.chrome,-25.9+i*.32,.8,47-.3*(i%2),.055,.07,.03);}

  // ---- window grilles: an outer frame, an hourglass of bars and a small square at its waist; discs of the extract fans
  const wire=std("#ced1d3",.5,.2);
  for(const [g,w,a,b,y0,y1,d] of grilles){const i=.035,t=.016,x0=a+i,x1=b-i,z0=y0+i+.02,z1=y1-i-.02,c=(x0+x1)/2,m=(z0+z1)/2,s=Math.min(.07,(x1-x0)*.18),bar=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=-(q[1]-p[1])/l*t/2,ny=(q[0]-p[0])/l*t/2;face(g,wire,w.at(p[0]-nx,p[1]-ny,d),w.at(q[0]-nx,q[1]-ny,d),w.at(q[0]+nx,q[1]+ny,d),w.at(p[0]+nx,p[1]+ny,d));};
    const box4=(u0,u1,v0,v1)=>{bar([u0,v0],[u1,v0]);bar([u0,v1],[u1,v1]);bar([u0,v0],[u0,v1]);bar([u1,v0],[u1,v1]);};
    box4(x0,x1,z0,z1);box4(c-s,c+s,m-s*1.7,m+s*1.7);for(const [u,v] of [[x0,1],[x1,1],[x0,-1],[x1,-1]])bar([u,v>0?z1:z0],[c+(u<c?-s:s),m+v*s*1.7]);}
  for(const [g,w,t,y,d] of fans){const p=w.at(t,y,d+.03);oval(g,M.pale,...p,.13,.13,.02);oval(g,M.dark,...w.at(t,y,d+.05),.09,.09,.012);oval(g,M.pale,...w.at(t,y,d+.065),.035,.035,.02);}

  // ---- things on the front: three coolers, lamps and cameras over the windows, a red cloth, a red word behind the glass
  for(const [n,x] of [[13,-5.9],[13,.2],[8,-7]]){box(body,M.ac,x,L[n]+.62,ZF+.18,.62,.42,.8);box(body,M.black,x,L[n]+.62,ZF+.585,.5,.3,.01);beam(body,M.dark,[x-.2,L[n]+.4,ZF+.5],[x-.2,L[n]+.1,ZF+.1],.03);beam(body,M.dark,[x+.2,L[n]+.4,ZF+.5],[x+.2,L[n]+.1,ZF+.1],.03);}
  for(const [n,x,over] of [[16,-22,0],[15,-21.75,0],[14,-6.55,0],[14,-2.25,0],[14,-2.03,0],[14,2.25,0],[15,-6.75,0],[15,-6.5,0],[15,-.12,0],[15,.12,0],[13,-12.45,0],[12,-6.4,0],[12,2.15,0],[12,4.3,0],[7,-6.5,0],[7,-3.95,0],[7,-2.3,0],[5,-1.95,1],[5,-1.45,1],[3,-21.65,0],[3,-21.4,0]]){
    const y=n===3?14.2:L[n]+(over?1.78:1.38),z=ZF+.16;beam(body,M.dark,[x,y,ZF-.02],[x,y,z],.03);oval(body,M.pipe,x,y-.02,z+.03,.07,.07,.1);oval(body,M.black,x,y-.045,z+.11,.05,.05,.03);}
  face(body,std("#7d2630",.9),[-19.68,L[12]+.12,ZF+.2],[-19.38,L[12]-.02,ZF+.2],[-19.36,L[12]+1.1,ZF+.12],[-19.66,L[12]+1.1,ZF+.12]);
  // the running red word in the window of 6/F: the frame of April 2024 shows "…ALAL ME…"
  {const map=hk.canvas(256,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle="#ff4436";c.font='700 46px "PingFang HK",sans-serif';c.textAlign="center";c.textBaseline="middle";c.fillText("HALAL",w/2,h/2);}),m=new T.Mesh(new T.PlaneGeometry(1.05,.26),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));m.position.set(-10.95,L[6]+1.18,ZF-.2);body.add(m);}
  // aerials where the front meets the lanes, 3/F to 4/F (October 2024): a pole held off the wall, a tall pale panel, a square
  // radio box under it, and one neat bundle of grey cable that hangs in a loop and goes back to the wall
  const cable=std("#232427",.85),shell=std("#dfe1de",.55,.05),lead_=std("#8b8f91",.6,.1);
  for(const s of [-1,1]){const x=s<0?-27.36:7.76,z=ZF-.34,up=s<0?1:0,w=s<0?-26.8:7.2;
    tube(body,M.pipe,x,13.5+up*.3,z,.045,3.6+up*.6,.045,10);for(const y of [12.3,13.5,14.7+up*.6]){beam(body,M.pipe,[w,y,z],[x,y,z],.07);box(body,M.pipe,w+s*.03,y,z,.05,.26,.2);}
    if(s<0){box(body,shell,x-.05,15.5,z+.22,.34,1.75,.16,-.35);for(const y of [14.9,16.1])beam(body,M.pipe,[x,y>15.6?15.5:y,z],[x-.03,y,z+.16],.06);}else box(body,shell,x+.05,14.9,z+.2,.26,.95,.14,.35);
    box(body,shell,x+s*.02,13.75,z+.26,.44,.66,.24);box(body,M.pipe,x,13.36,z+.26,.36,.1,.2);box(body,shell,x+.02,12.55,z+.2,.26,.34,.2);
    for(let k=0;k<3;k++){const c=[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>{const t=i/12;return [x+s*(.05+.05*k)+(w-x)*Math.max(0,t-.55)*2.1,13.3-1.15*Math.sin(Math.PI*Math.min(1,t*1.15))*(1-.12*k)-.25*t,z+.3-.28*t];});for(let i=1;i<c.length;i++)beam(body,lead_,c[i-1],c[i],.036);}}

  // ---- coolers on the sills of the sides, soil and rain pipes down the piers between the windows
  for(const [w,t,y] of racks){w.pane(body,M.black,t-.24,t+.24,y-.14,y+.14,.505);w.bar(body,M.dark,t-.3,t+.3,y-.27,y-.23,.0,.46);}
  walls.forEach(([w,a,b],i)=>{if(b-a<3.4)return;const n=b-a>8?3:1+i%2;for(let k=0;k<n;k++){const t=a+(b-a)*(k+.5+.5*(rand()-.5))/n,x=w.at(t,0,.13),two=w.at(t+.2,0,.11);
    tube(body,M.pipe,x[0],(POD+TOP)/2+1,x[2],.065,TOP-POD+1,.065,8);if(k%2===0)tube(body,M.dark,two[0],(POD+TOP)/2,two[2],.045,TOP-POD,.045,6);
    for(let y=POD+2.4;y<TOP;y+=2.92){const p=w.at(t,y,.1),q=w.at(t+(k%2?-.9:.9),y+.18,.1);beam(body,M.pipe,p,q,.055);box(body,M.pipe,x[0],y+.05,x[2],.17,.1,.17);}}});

  // ---- the lanes: racks of coolers (Blender), conduits, a gangway of mesh, bins, stains on the wall (August 2013)
  const soot=over(clad.tile(std("#5b5650",.95),{color:"#5b5650",grout:"#4f4a45",size:[2600,2900],joint:4,bond:0,vary:.04,gloss:0}),"soot","vec2 q_=vec2(hkPos.z,hkPos.y);float n_=cWave(q_*vec2(.7,.5))*.6+cWave(q_*vec2(3.1,1.1))*.4;outgoingLight*=mix(.42,1.25,smoothstep(.9,2.9,q_.y*.8+n_*1.7))*(.8+.4*cWave(q_*vec2(6.,.7)));"),
    worn=std("#a39e94",.75,.1),duct=std("#8f908d",.7,.15);
  const spots=[];for(const [z,y] of [[44.6,5],[42.6,3.7],[41.8,6.3],[39.6,4.5],[36.9,3.6],[36.4,5.7],[33.6,4.4],[30.8,3.8],[30.2,6],[27.4,4.7],[24.6,3.7],[23.8,6.6],[20.8,4.5],[17.4,3.8],[14.2,5],[-1.5,4.4],[-12,4.8],[-21,4.2]])spots.push([-26.9,y,z,-pi/2,.92+.1*rnd()]);
  // the black steel the coolers stand on, tied together along the lane, and the soot below it
  for(const [y,d,e] of [[2.95,1.05,13.4],[3.05,.55,13.4],[4.1,1.05,13.4],[5.45,1.05,24]]){beam(base,M.dark,[-26.8-d,y,46],[-26.8-d,y,e],.055);for(const z of [46,e])beam(base,M.dark,[-26.8,y,z],[-26.8-d,y,z],.055);}
  for(let z=46;z>13;z-=2.2){beam(base,M.dark,[-26.82,2.95,z],[-27.9,2.95,z],.05);beam(base,M.dark,[-27.85,2.95,z],[-27.85,z>24?5.45:4.1,z],.05);beam(base,M.dark,[-26.82,z>24?5.45:4.1,z],[-27.85,z>24?5.45:4.1,z],.045);beam(base,M.dark,[-26.76,2.1,z],[-27.85,2.95,z],.045);box(base,M.dark,-26.86,2.14,z,.03,.24,.14);if(z>24.5)beam(base,M.dark,[-26.85,4.5,z-.3],[-27.85,5.45,z-.3],.045);}
  face(base,soot,[-26.86,.02,11],[-26.86,.02,47],[-26.86,2.85,47],[-26.86,2.85,11]);
  const tarp=std("#2a55b8",.6,0,{side:T.DoubleSide});for(let k=0;k<5;k++)face(base,tarp,[-26.9,3.22-.05*(k%2),43.9-k*.42],[-27.95,2.86-.12*(k%2),44-k*.42],[-27.95,2.86-.12*((k+1)%2),43.58-k*.42],[-26.9,3.22-.05*((k+1)%2),43.48-k*.42]);
  for(let i=0;i<14;i++){const y=2.45+rnd()*.5,x=-26.95-rnd()*.5;let z=46.5;beam(base,cable,[-26.8,y+.1,46.7],[x,y,z],.028);while(z>14){const q=z-2-rnd()*2;beam(base,cable,[x,y,z],[x-.04,y-.12-.1*rnd(),(z+q)/2],.028);beam(base,cable,[x-.04,y-.16,(z+q)/2],[x,y,q],.028);z=q;}beam(base,cable,[x,y,z],[-26.8,y+.1,z-.2],.028);}
  box(base,M.ac,-27.4,7.7,33,.95,.7,1.5);for(const z of [28.6,40.3])beam(base,M.pipe,[-26.98,2.9,z],[-26.98,12.6,z],.11);
  for(const [z,y] of [[42,5],[38.6,7.8],[34,4.6],[29.4,7.4]])spots.push([7.3,y,z,pi/2]);for(const [z,y] of [[18,5],[7,7.6],[-3,4.8],[-22,7.2]])spots.push([32.8,y,z,pi/2]);
  // the coolers are of three ages and sizes; over each fan a guard of rings and wires with the dark blades behind it (2013)
  {const rack=window.ckAcRack(T),disc=new T.CircleGeometry(.236,24),ages=[std("#c9c8c1",.6,.1),worn,std("#7f7a6e",.85,.1)],fanFace=n=>hk.canvas(256,256,(c,w)=>{const r=hk.rng(90+n),m=w/2;c.fillStyle=["#2c3033","#262422","#211c18"][n];c.fillRect(0,0,w,w);c.save();c.translate(m,m);c.rotate(n);for(let k=0;k<3;k++){c.rotate(2.094);c.fillStyle=["#6c7175","#57544e","#463d33"][n];c.beginPath();c.moveTo(14,-6);c.bezierCurveTo(50,-70,100,-60,104,-14);c.bezierCurveTo(90,14,50,14,14,10);c.fill();}c.fillStyle="#3b3d3e";c.beginPath();c.arc(0,0,24,0,7);c.fill();c.restore();
      c.strokeStyle=["#d9d9d3","#a8a397","#857a68"][n];c.lineWidth=2.2;for(let q=18;q<m;q+=9.5){c.beginPath();c.arc(m,m,q,0,7);c.stroke();}c.lineWidth=3;for(let k=0;k<12;k++){c.beginPath();c.moveTo(m+18*Math.cos(k*.5236),m+18*Math.sin(k*.5236));c.lineTo(m+m*Math.cos(k*.5236),m+m*Math.sin(k*.5236));c.stroke();}c.lineWidth=11;c.beginPath();c.arc(m,m,m-6,0,7);c.stroke();c.fillStyle=ages[n].color.getStyle();c.beginPath();c.arc(m,m,16,0,7);c.fill();
      for(let k=0;k<26;k++){c.fillStyle=`rgba(${n?"96,62,34":"60,58,54"},${.10+.16*r()})`;c.fillRect(w*r(),w*r()*.8,2+5*r(),30+70*r());}});
    const by=[[],[],[]];spots.forEach(([x,y,z,ry],i)=>{const n=(i*7+(i>>1))%3,u=[1.02,.9,1.1][n]*(.96+.08*rnd());by[n].push([x,y,z,ry,u,u*[1,.94,1.04][n],1]);});
    by.forEach((list,n)=>{place(base,rack,ages[n],list,"racks"+n);const at=[];for(const [x,y,z,ry,u,v] of list)for(const c of [-.72,.44]){const a=c*u,d=.69;at.push([x+a*Math.cos(ry)+d*Math.sin(ry),y+.36*v,z-a*Math.sin(ry)+d*Math.cos(ry),ry,u,v,1]);}place(base,disc,std("#ffffff",.6,.05,{map:fanFace(n)}),at,"guards"+n);});}
  for(const [y,r] of [[3.1,.05],[3.35,.03],[6.35,.05],[8.6,.06],[8.75,.03]]){beam(base,duct,[-26.95,y,ZS-.4],[-26.95,y,11],r*2);beam(base,y<4?cable:duct,[7.35,y,ZS-.4],[7.35,y,25.4],r*2);beam(base,duct,[32.85,y,24.6],[32.85,y,-33],r*2);}
  for(let i=0;i<9;i++){const z=45.6-i*3.7,y=3.3+2.6*rnd(),h=1.2+1.6*rnd();beam(base,cable,[-26.88,y,z],[-26.88,y+h,z+.08],.03);const q=z-1.4-1.6*rnd();beam(base,cable,[-26.88,y+h,z+.08],[-26.88,y+h-.1,q],.03);for(const [v,t] of [[y,z],[y+h-.1,q]])box(base,M.ac,-26.86,v,t,.1,.2,.15);}
  const net=std("#4a4c4e",.8,.2,{transparent:true,opacity:.62,side:T.DoubleSide});face(base,net,[-26.9,10.6,46.5],[-28.1,10.6,46.5],[-28.1,10.6,12],[-26.9,10.6,12]);for(let z=45.5;z>12;z-=2.8)beam(base,M.dark,[-26.76,9.7,z],[-28.1,10.6,z],.05);for(const x of [-26.9,-28.1])beam(base,M.dark,[x,10.6,46.5],[x,10.6,12],.045);
  // two green rubbish carts and a smaller one, as in 2013: tapering tubs with a rolled rim, ribs, forks, castors, bags on top
  {const skin=(front)=>hk.canvas(256,256,(c,w,h)=>{const r=hk.rng(front?31:32);c.fillStyle="#6f8274";c.fillRect(0,0,w,h);for(let k=0;k<5;k++){const x=w*(.1+.2*k);c.fillStyle="rgba(20,34,26,.35)";c.fillRect(x-3,h*.12,3,h*.8);c.fillStyle="rgba(190,214,196,.25)";c.fillRect(x+4,h*.12,2,h*.8);}
      const g=c.createLinearGradient(0,h*.35,0,h);g.addColorStop(0,"rgba(38,28,18,0)");g.addColorStop(1,"rgba(38,28,18,.72)");c.fillStyle=g;c.fillRect(0,0,w,h);for(let k=0;k<46;k++){c.fillStyle=`rgba(${r()<.5?"32,26,20":"168,162,140"},${.10+.22*r()})`;c.fillRect(w*r(),h*(.05+.4*r()),1+4*r(),20+90*r());}for(let k=0;k<30;k++){c.fillStyle=`rgba(150,152,136,${.2*r()})`;c.beginPath();c.ellipse(w*r(),h*r(),4+18*r(),2+8*r(),r()*3,0,7);c.fill();}
      if(front){c.strokeStyle="rgba(150,44,38,.55)";c.lineWidth=4;for(let k=0;k<7;k++){c.beginPath();c.moveTo(w*(.2+.09*k),h*(.5+.05*r()));c.lineTo(w*(.22+.09*k),h*(.62+.05*r()));c.stroke();}}});
    const tubM=[true,false].map(f=>std("#ffffff",.72,0,{map:skin(f)})),rim=std("#5b6f61",.65),bag=std("#17181a",.28,.05),pale=std("#77797a",.55),q=(m,p)=>{const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute([0,1,2,0,2,3].flatMap(k=>p[k]),3));g.setAttribute("uv",new T.Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2));g.computeVertexNormals();ground.add(new T.Mesh(g,m));};
    const sack=(m,x,y,z,a,b,c,seed)=>{const g=new T.SphereGeometry(1,12,8),p=g.attributes.position,r=hk.rng(seed),w=[0,1,2].map(()=>r()*6);for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),k=1+.16*Math.sin(5*X+w[0])*Math.cos(4*Z+w[1])+.09*Math.sin(9*Y+7*X+w[2]);p.setXYZ(i,X*k*a,Math.max(-.35,Y)*k*b*(1+.12*Math.exp(-9*(X*X+Z*Z))*(Y>0)),Z*k*c);}g.computeVertexNormals();const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=seed;ground.add(o);};
    for(const [x,z,s] of [[-27.6,30.35,1],[-27.6,28.85,1],[-27.5,16.5,.86]]){const W=.44*s,D=.62*s,h=1.2*s,b=.86,lo=.22,P=(a,c,y,k)=>[x+a*W*k,y,z+c*D*k];
      for(const [a0,c0,a1,c1,f] of [[-1,-1,-1,1,1],[1,1,1,-1,1],[-1,1,1,1,0],[1,-1,-1,-1,0]])q(tubM[f?0:1],[P(a0,c0,lo,b),P(a1,c1,lo,b),P(a1,c1,h,1),P(a0,c0,h,1)]);
      for(const a of [-1,1]){box(ground,rim,x+a*W,h,z,.07,.07,D*2+.07);box(ground,rim,x,h,z+a*D,W*2+.07,.07,.07);tube(ground,rim,x+a*W*.98,h-.16,z,.03,.05,.03,8);for(let k=-2;k<3;k++)box(ground,rim,x+a*W*.985,h-.1,z+k*D*.4,.05,.15,.035);}
      box(ground,M.dark,x,lo-.02,z,W*1.7,.05,D*1.7);
      for(const a of [-.62,.62])for(const c of [-.7,.7]){box(ground,M.pipe,x+a*W,lo-.07,z+c*D,.06,.07,.09);const w=new T.CylinderGeometry(.075,.075,.045,14);w.rotateZ(pi/2);const o=new T.Mesh(w,M.black);o.position.set(x+a*W,.09,z+c*D);ground.add(o);}
      sack(bag,x-.05,h+.02,z-D*.4,W*.8,.3*s,D*.5,1+z);sack(bag,x+.06,h,z+D*.42,W*.8,.26*s,D*.48,2+z);if(s===1)sack(pale,x+.05,h+.12,z+D*.05,W*.55,.26,D*.4,3+z);}
    K.goods.pack("carton",-27.5,0,27.7,.5,.4,.5,.3);K.goods.pack("carton",-27.45,.4,27.72,.42,.34,.4,-.2);
    tube(ground,std("#c98a92",.5),-27.35,.2,31.7,.13,.36,.13,24);tube(ground,M.pipe,-27.35,.42,31.7,.05,.1,.05,10);}
  px(M.black,-26.8,-26.7,0,.1);

  // ---- roofs: pipes along the plan of 2013, a shrub, a few poles and wires
  const lead=(m,r,...p)=>{for(let i=1;i<p.length;i++)beam(roof,m,[p[i-1][0],TOP+.24,p[i-1][1]],[p[i][0],TOP+.24,p[i][1]],r);};
  const blue=std("#7ba3bd",.6),rusty=std("#96683f",.8);
  lead(M.pipe,.09,[-23.8,13.6],[-14.8,13.6],[-14.8,19.4]);lead(M.pipe,.08,[-24,16.8],[-3,16.8]);lead(rusty,.1,[-19.2,12],[-12,12],[-12,14.6],[-3.4,14.6]);lead(blue,.09,[-14,27],[-10.4,27],[-10.4,35.6],[-6,35.6]);lead(blue,.07,[-11.6,33.8],[-11.6,37.4]);
  lead(rusty,.12,[-16,38.4],[-1.4,38.4],[-1.4,41]);lead(M.pipe,.09,[-24.6,44],[-22.6,40.6],[-16.4,40.6]);lead(rusty,.1,[13.8,-12],[13.8,12.6],[21,12.6]);lead(rusty,.09,[8,14.6],[25,14.6]);lead(M.pipe,.08,[13.5,-28],[13.5,-14]);lead(M.pipe,.07,[-10.2,-14],[-10.2,3]);
  for(const [x,z,h] of [[-9.4,27.4,3],[-2.6,36,3.4],[-17.6,3,3],[-6,11,2.6],[14.4,9,3],[22.4,9,2.6],[24,-27,3],[-16.4,-22,2.8],[-5.6,43.6,2.6],[-20.6,44,3]]){tube(roof,M.pipe,x,TOP+h/2,z,.03,h,.02,6);beam(roof,M.pipe,[x-.5,TOP+h*.92,z],[x+.5,TOP+h*.92,z],.025);beam(roof,M.pipe,[x-.35,TOP+h*.8,z],[x+.35,TOP+h*.8,z],.025);}
  for(let i=0;i<22;i++)oval(roof,bloom[5],-12.4+2.2*rnd(),TOP+1.1+.7*rnd(),27.2+1.5*rnd(),.32+.25*rnd(),.28+.2*rnd(),.32+.2*rnd());
  for(const [x,z] of [[17.6,-9],[17.6,-5],[22.6,-9.6],[23.6,-5.4],[11,-10.6]])box(roof,M.dim,x,TOP+.8,z,.5,.16,.5);
  for(const [x0,x1,z,h] of [[-9.4,-2.4,-10,1.7],[-7.4,-3.9,-5.2,1.5]])for(let i=1;i<6;i++)box(roof,M.dark,x0+(x1-x0)*i/6,TOP+h/2,z+.03,.04,h-.3,.04);

  // ---- the pavement: dark green bollards at the crossing, the railing with flower boxes south of it (2024-09, 2023-02)
  const iron=std("#1f3a30",.55,.3),tub=std("#6a2d34",.7);
  for(const x of [-20.2,-17.4,-14.8,-12.2]){tube(ground,iron,x,.52,56.7,.085,1.04,.07,12);tube(ground,iron,x,.1,56.7,.11,.2,.1,12);tube(ground,iron,x,1.05,56.7,.082,.05,.05,12);}
  const beds=[];for(let i=0;i<=4;i++){const x=.4+i*2.05;box(ground,iron,x,.56,56.75,.1,1.12,.1);if(i<4){for(const y of [.18,1.02])box(ground,iron,x+1.02,y,56.75,1.95,.05,.05);for(let k=1;k<9;k++)box(ground,iron,x+k*.228,.6,56.75,.018,.8,.018);
    box(ground,tub,x+1.02,.92,56.55,1.8,.24,.28);beds.push(x+1.02);}}
  // the flowers: sprays cut out of one picture, three leaves of it crossing over each box; pink, peach and white, close together (2024-09)
  {const map=hk.canvas(1024,160,(c,w,h)=>{const r=hk.rng(612);c.clearRect(0,0,w,h);const leaf=()=>{const x=r()*w,y=h*(.42+.55*r());c.save();c.translate(x,y);c.rotate(-1.6+(r()-.5)*2.4);c.fillStyle=["#3d5a2e","#55743a","#2c4425","#6f8a4b"][Math.floor(r()*4)];c.beginPath();c.ellipse(13,0,17,6,0,0,7);c.fill();c.restore();};for(let i=0;i<420;i++)leaf();
      for(let i=0;i<330;i++){const x=r()*w,y=h*(.16+.7*r())+10*Math.sin(x*.021),s=6+6*r(),t=[["#e58aa0","#b8536e"],["#f0a98c","#c9694a"],["#f4e6e2","#d3b4ac"],["#e9768a","#a93f58"],["#f1b45e","#c27a2a"]][Math.floor(r()*r()*5)];for(let k=0;k<6;k++){c.fillStyle=k%2?t[0]:t[1];c.beginPath();c.ellipse(x+s*.5*Math.cos(k*1.05),y+s*.42*Math.sin(k*1.05),s*.62,s*.46,k,0,7);c.fill();}c.fillStyle=t[0];c.beginPath();c.arc(x,y-1,s*.45,0,7);c.fill();c.fillStyle=t[1];c.beginPath();c.arc(x,y,s*.16,0,7);c.fill();if(r()<.4)leaf();}}),pos=[],uv=[];
    beds.forEach((x,i)=>{const a=x-.94,b=x+.94,o=.13*i;for(const [z0,z1,y0,y1] of [[56.42,56.60,1.0,1.25],[56.68,56.50,1.0,1.24],[56.72,56.40,1.08,1.14]]){const p=[[a,y0,z0],[b,y0,z0],[b,y1,z1],[a,y1,z1]],t=[[o,0],[o+.6,0],[o+.6,1],[o,1]];for(const k of [0,1,2,0,2,3]){pos.push(...p[k]);uv.push(...t[k]);}}});
    map.wrapS=T.RepeatWrapping;const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();const m=new T.Mesh(g,std("#ffffff",.9,0,{map,alphaTest:.5,side:T.DoubleSide}));m.name="chungking_flowers";ground.add(m);}

  // ---- the viewer has no street of its own: pavement, kerb, the wide yellow crossing. On the map the district draws them.
  if(!onMap){const r=window.HK_PROPS.roadside({hk,group:ground,seed:"chungking"}),x0=-29.7,x1=10.5,flat=(m,a,b,c,d,y)=>face(ground,m,[a,y,d],[b,y,d],[b,y,c],[a,y,c]);
    const setts=r.bricks({mix:[[.10,.102,.108,.34],[.155,.158,.165,.36],[.22,.223,.228,.30]],size:[.3,.15],joint:{color:[.12,.12,.12],width:.006},patch:0});
    flat(setts,x0,x1,ZS-1.2,57.2,.03);box(ground,M.stone,(x0+x1)/2,-.06,57.36,x1-x0,.17,.3);
    const road=r.concrete({slab:[5.2,3.6],patch:.12,along:"x"});flat(road,x0,x1,57.5,65.2,-.12);
    for(let i=0;i<6;i++)r.line([[-27.2,58.3+i*1.18],[1.6,58.3+i*1.18]],{color:"yellow",width:.56,wear:.8,y:-.115});
    r.cover(-16.5,62.3,{size:.8,y:-.11});r.fade([[x1,65.2],[x0,65.2]],{surface:road,width:1,out:5,y:-.12,side:-1});r.fade([[x1,57.3],[x1,26.5],[36,26.5],[36,-37],[x0,-37],[x0,57.3]],{surface:"concrete",width:.3,out:5,y:.01,side:1});r.finish("chungking_road");}
  K.goods.done(base);
  let n=0;for(const [g,m,spots] of beads.values())place(g,bead,m,spots,"beads"+n++);
  hk.contact(ground,-9.8,.045,ZS+.5,34,2,.4);

  // ---- age: water marks under every sill of the old walls, soot at the foot of the lanes; the front was painted in 2011
  const dress=()=>{
    rooms.finish(root,{join:.1});const aged=window.HK_PROPS.weather({hk});
    aged(M.brick,"paint",{runs:.30,broad:.10,patch:.03,foot:0,top:.2});aged(M.course,"paint",{runs:.34,broad:.10,foot:0});aged(M.plain,"paint",{runs:.40,broad:.10,foot:0});
    aged(M.side,"plaster",{runs:.5,broad:.10,patch:.08,foot:.2});aged(M.cope,"paint",{runs:.45,broad:.08,foot:0});aged(M.podium,"concrete",{runs:.75,broad:.2,patch:.14,foot:.9});
    aged(M.clay,"tile",{top:.6,broad:.2});aged(M.screed,"tile",{top:.5,broad:.25,patch:.2});aged(M.deck,"concrete",{runs:.2,broad:.2,foot:0});aged(M.stone,"stone",{runs:.3,foot:.3});
    for(const m of [M.tan,M.yellow])aged(m,"paint",{runs:.1,broad:.14,foot:0});for(const m of [M.floor,M.ceil,M.wallIn,M.step])aged(m,"shade");
    aged.finish(root);
  };
  return {dress,setNight(night){gilt.emissiveIntensity=night?.5:.42;}};
};
