// What stands in the concourse, and what one sees only from near: near models only.
// Places marked P were read off three photographs of the hall whose cameras were solved on the ribs and columns
// (2022-05-20 from the north landing, 2023-11-11 from door C1, 2026-03 from the south landing), to about 0.3 m.
// The rest follows the station plan of 2026-02 and single photographs; studio/landmarks/hung-hom-station.md says which is which.
window.buildHungHomHall=K=>{
  const {T,hk,clad,root,detail,hall,roof,walls,fronts,mat,box,mesh,ruled,steps,troughs,L,S,N,WALL,BACK,DECK,BOX,OVAL,INNER,RIBS,skyTop,soffit,rim,M}=K;
  const P=window.HK_PROPS,rnd=hk.rng(2214),dummy=new T.Object3D();
  const many=(geometry,material,list,parent=hall)=>{const o=new T.InstancedMesh(geometry,material,list.length);list.forEach(([x,y,z,ry=0,sx=1,sy=1,sz=1],i)=>{dummy.position.set(x,y,z);dummy.rotation.set(0,ry,0);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix);});parent.add(o);return o;};
  const tube=(r,h,seg=20,open=true)=>new T.CylinderGeometry(r,r,h,seg,1,open);
  const SKYLIGHT={value:1};
  const glow=(color,i)=>mat(color,.5,0,{emissive:color,emissiveIntensity:i});

  // ---- Surfaces ------------------------------------------------------------------------------------------------
  const steel=mat("#b9b8b3",.35,.3),navy=mat("#1d2430",.5),black=mat("#151617",.6),studs=mat("#3a3733",.75),seat=mat("#232427",.5),clad_=mat("#e4e3de",.4,.02),red=mat("#8e1f2b",.5),purple=mat("#6a3a8c",.5),
    mosaic=mat("#8d4a4c",.5),veil=mat("#3f9379",.15,0,{transparent:true,opacity:.4,side:T.DoubleSide,depthWrite:false}),menu=mat("#ffffff",.5),frost=mat("#8dbba9",.3,0,{transparent:true,opacity:.62,side:T.DoubleSide,depthWrite:false}),liftGlass=mat("#1f4a40",.15,0,{transparent:true,opacity:.72,side:T.DoubleSide}),
    white=glow("#fff8ea",.9),warm=glow("#ffd9a0",.8),strip=glow("#f4f1ff",.9),screen=glow("#3f6f9a",.5),exitGreen=glow("#1f9a55",.5),table=mat("#d8d2c6",.5),wood=mat("#6b4f38",.6),unit=mat("#c7ccc8",.5,.05);
  // Menu boards: dark, with pale lines of no particular text.
  {const t=hk.canvas(512,128,(c,w,h)=>{c.fillStyle="#1d2226";c.fillRect(0,0,w,h);const q=hk.rng(9);for(let i=0;i<4;i++){const x=12+i*126;c.fillStyle=["#b78a52","#8d9a86","#a3593f","#c9b68a"][i];c.fillRect(x,16,38,38);c.fillStyle="#cfcabb";for(let k=0;k<7;k++)c.fillRect(x+(k<3?46:0),18+k*14,(k<3?30:60)+q()*30,4);}});menu.map=menu.emissiveMap=t;menu.emissive.set("#ffffff");}
  const street=P.street({hk,detail});
  street.steel(steel,{tint:[.72,.72,.7],blur:.12,key:"hhs-a"});street.steel(M.steelDoor,{tint:[.8,.79,.77],blur:.05,key:"hhs-b"});street.steel(M.band,{tint:[.66,.64,.6],blur:.14,key:"hhs-c"});
  clad.tile(M.floor,{color:"#8f8d87",second:"#8a8882",share:.25,grout:"#55534f",size:[900,900],joint:4,tilt:.16,sky:"#c9c7bf",town:"#5d5c57",gloss:.4});
  clad.tile(clad_,{color:"#e3e2dd",grout:"#6e6e6b",size:[1060,605],joint:9});
  clad.tile(mosaic,{color:"#8a3f43",second:"#a8686a",share:.3,grout:"#5b3335",size:[40,40],joint:4});
  clad.tile(M.maroon,{color:"#6d1b25",grout:"#3f1016",size:[1600,1180],joint:10,gloss:.25});
  // Light that the hall keeps to itself: paint shared with the outside brightens only within the glass; what stands only
  // inside glows a little in its own colour. By day the photographs show the hall nearly as bright as the street.
  const indoor={value:.45},within=[["rib",M.rib,"vec3(.38,.395,.4)"],["post",M.post,"vec3(.38,.395,.4)"],["bar",M.bar,"vec3(.07,.075,.075)"],["dark",M.dark,"vec3(.02)"],["slab",M.slab,"vec3(.2,.2,.19)"],["edge",M.edge,"vec3(.5,.48,.44)"]];
  for(const [name,m,tone] of within)hk.shader(m,"hung-hom-in-"+name,`if(hkPos.z<24.&&hkPos.x>${S.toFixed(1)}&&hkPos.x<${N.toFixed(1)}&&hkPos.y<14.)${/rib|post/.test(name)?`{vec3 n=inverseTransformDirection(normal,viewMatrix);outgoingLight=mix(outgoingLight,${tone}*hhIndoor*(.84-.16*n.y+.12*n.z),.72);}`:`outgoingLight+=${tone}*hhIndoor;`}`,{hhIndoor:indoor},"uniform float hhIndoor;");
  // White ceiling boards 0.55 m wide, their joints open and dark.
  hk.shader(M.ceiling,"hung-hom-boards",`float q=hkPos.x/.55,w=fwidth(q);float d=abs(fract(q)-.5);outgoingLight*=1.-.34*(1.-smoothstep(.012,.02+w,d))*min(1.,.05/(w+.02))-.05*(hkNoise(vec2(floor(q+.5),floor(hkPos.z/3.06)))-.5);`);

  // Sky behind the glass strips, with the pale bars between the panes.
  hk.shader(M.daylight,"hung-hom-daylight",`float q=hkPos.z/1.03,w=fwidth(q)+.01,b=1.-smoothstep(.03,.03+w,abs(fract(q)-.5));outgoingLight=mix(mix(vec3(.16,.46,.74),vec3(.42,.68,.84),hkNoise(vec2(floor(q+.5),floor(hkPos.x/8.)))*.5+.2),vec3(.62,.58,.44),b)*hhSky;`,{hhSky:SKYLIGHT},"uniform float hhSky;");

  // ---- Ceiling lights: two square lamps to a bay under every glass strip, one warm downlight in every second bay -----
  {const lamps=[],down=[],holes=[],eye=s=>s-.0;
    for(const t of troughs.slice(1))for(const z of RIBS){if(z>WALL||z-3.06<BACK)continue;for(const d of [.95,2.1])if(z-d<22)lamps.push([t+PANE(1)+.12,skyTop(PANE(1))-.12,z-d]);
      const k=Math.round((28.65-z)/3.06),x=t+15.75;if(k%2)down.push([x,soffit(x)-.03,z-1.5]);else holes.push([x,soffit(x)-.03,z-1.5]);holes.push([x-.1,soffit(x-.1)-.02,z-.6]);}
    function PANE(i){return K.PANE[i];}
    many(new T.BoxGeometry(.14,.1,.26),white,lamps);const disc=new T.CircleGeometry(.15,14).rotateX(Math.PI/2);many(disc,warm,down);many(disc,black,holes);}

  // ---- Columns ------------------------------------------------------------------------------------------------
  {const low=[],high=[],base=[],lampPole=[],lampBody=[],lampLight=[],ring=[];
    for(const t of troughs)for(const z of INNER){low.push([t+.03,1.5,z]);base.push([t+.03,.1,z]);if(z<0&&t<63)high.push([t+.03,DECK+1.12,z]);}
    many(tube(.34,3),clad_,low.filter(p=>p[2]>0));many(tube(.34,2.95),clad_,low.filter(p=>p[2]<0));many(tube(.34,2.25),clad_,high);
    const small=[];for(const t of troughs)for(const x of [t,t+L/2])if(x<62&&x>-74)small.push([x,1.47,.3]);                     // P: under the edge of the upper floor, 8.2 m apart
    many(tube(.34,2.95),clad_,small);for(const p of small)base.push([p[0],.1,p[2]]);
    many(tube(.35,.14),black,base.map(([x,,z])=>[x,.12,z]));
    // Light standards: steel, with two lit strips in a dark head. One over every second of those columns, more on the floor.
    const stand=(x,y,z,h)=>{lampPole.push([x,y+h/2,z,0,1,h,1]);ring.push([x,y+h,z]);lampBody.push([x,y+h+.85,z]);for(const a of [0,1.05,2.09,3.14,4.19,5.24])lampLight.push([x+Math.sin(a)*.2,y+h+.85,z+Math.cos(a)*.2,a]);};
    for(const t of troughs)if(t<50&&t>-73)stand(t,DECK,.75,3.2);                                                              // P
    many(tube(.2,1),steel,lampPole);many(tube(.19,1.7,14),black,lampBody);many(new T.BoxGeometry(.13,1.5,.03),strip,lampLight);many(tube(.25,.12,20,false),steel,ring);}

  // ---- Upper floor: edge, glass, opening, tables, counters ------------------------------------------------------------
  const railing=P.railing({hk,seed:"hung-hom-station"},detail),xs=steps(-74.3,63.3,1.6);
  {const rail=(path,o={})=>railing({path,height:1.12,infill:"glass",posts:0,fixings:"channel",panel:"#4f9a80",colour:"#a9aaa6",top:.055,topFinish:"steel",pane:1.6,...o});
    rail(xs.map(x=>[x,DECK,rim(x)-.06]));
    ruled(hall,veil,xs.map(x=>[x,DECK+.06,rim(x)-.06]),xs.map(x=>[x,DECK+1.07,rim(x)-.06]));
    const ring=Array.from({length:44},(_,i)=>{const a=i/44*Math.PI*2;return [OVAL.x+Math.cos(a)*(OVAL.a+.06),DECK,OVAL.z+Math.sin(a)*(OVAL.b+.06)];});rail(ring,{closed:true});
    const oval=(y,d)=>Array.from({length:61},(_,i)=>{const a=i/60*Math.PI*2;return [OVAL.x+Math.cos(a)*(OVAL.a+d),y,OVAL.z+Math.sin(a)*(OVAL.b+d)];});ruled(hall,M.fascia,oval(DECK,0),oval(3.5,0));ruled(hall,M.fascia,oval(3.5,0),oval(2.9,1.1));
    // Grey channel along the edge and a row of ringed lamps in the white slope below it.
    ruled(hall,steel,xs.map(x=>[x,DECK-.02,rim(x)+.03]),xs.map(x=>[x,DECK-.3,rim(x)+.03]));
    const rings=[],hearts=[];for(let x=-73;x<63;x+=1.3){rings.push([x,3.06,rim(x)-.13]);hearts.push([x,3.055,rim(x)-.115]);}
    const tilt=r=>new T.CylinderGeometry(r,r,.05,18).rotateX(Math.PI/2+.42);many(tilt(.13),steel,rings);many(tilt(.085),black,hearts);
    // Ceiling under it: metal strips with dark joints and long lamps.
    const slots=[],tubes=[];for(let z=-22;z<-.5;z+=2.1){slots.push([-5.5,2.91,z,0,136,.02,.1]);}for(let x=-72;x<62;x+=4.1)for(const z of [-2.2,-6.4,-10.6,-14.8])if(((x-OVAL.x)/(OVAL.a+2.2))**2+((z-OVAL.z)/(OVAL.b+1.6))**2>1)tubes.push([x,2.9,z,0,1.5,.05,.16]);
    const cube=new T.BoxGeometry(1,1,1);many(cube,black,slots.flatMap(([x,y,z])=>z<-3.5&&z>-15.6?[[-41,y,z,0,64,.02,.1],[36,y,z,0,54,.02,.1]]:[[x,y,z,0,136,.02,.1]]));many(cube,white,tubes);
    // Food counters along the west: a white front, a dark band above, warm lamps between.
    for(const [a,b] of [[-70,-11],[11,61]]){box(hall,M.inside??clad_,a,b,DECK,7.3,BACK+.2,-20.6);box(hall,black,a,b,6.35,7.4,-20.6,-19.6);box(hall,warm,a+.3,b-.3,6.24,6.34,-20.4,-19.8);box(hall,clad_,a,b,DECK,DECK+1.05,-19.9,-19.3);box(hall,wood,a,b,DECK+1.05,DECK+1.1,-20,-19.2);
      for(let x=a+.4,i=0;x<b-2.5;x+=3.1,i++){box(hall,menu,x,x+2.3,5.5,6.2,-20.58,-20.52);box(hall,black,x+2.6,x+2.75,DECK+1.1,6.3,-20.5,-20.3);}}
    // P: the coffee bar at the north end: a dark hood over a long counter, lit boards and shelves behind it.
    {const [a,b,c,d]=[38,57.2,-12.2,-5.6];box(hall,black,a,b,6.25,7.15,c,d);box(hall,warm,a+.3,b-.3,6.2,6.26,d-.35,d-.15);box(hall,wood,a,b,DECK,6.25,c,c+.25);box(hall,wood,a,a+.2,DECK,6.25,c,d-2);
      box(hall,wood,a+1.5,b-1.2,DECK,DECK+1,d-.75,d);box(hall,black,a+1.5,b-1.2,DECK+1,DECK+1.06,d-.8,d+.05);for(let i=0;i<5;i++)box(hall,menu,a+2.4+i*3.1,a+4.9+i*3.1,5.3,6.1,d-2.05,d-2);box(hall,black,a+1.5,b-1.2,5.22,6.2,d-2.15,d-2.06);
      for(let i=0;i<5;i++){const x=a+2.2+i*3.2;box(hall,frost,x,x+1.9,DECK+1.06,DECK+1.5,d-.6,d-.1);box(hall,steel,x+2.1,x+2.9,DECK+1.06,DECK+1.55,d-.65,d-.2);}for(const x of [a+.1,b-.1])box(hall,black,x-.1,x+.1,DECK,6.25,d-.3,d-.1);}
    // White lining over the counters and on the inner face of the two end fields.
    box(hall,clad_,S+.5,N-.5,7.3,9.1,BACK+.12,BACK+.24);for(const [e,b] of [[S+.28,13.3],[N-.36,10.5]])box(hall,clad_,e,e+.08,.05,8.9,-1.6,b);
    const tops=[],legs=[],stools=[],tints=[mat("#3d8a4a",.5),mat("#3a3c3e",.5)],chairs=[[],[]];
    for(let x=-68;x<61;x+=3.05)for(const z of [-5.9,-8.7,-13.6,-16.4]){if(((x-OVAL.x)/(OVAL.a+1.7))**2+((z-OVAL.z)/(OVAL.b+1.5))**2<1||Math.abs(x)<9&&z>-15||x>36&&x<59&&z>-13||rnd()<.12)continue;
      tops.push([x,DECK+.74,z,0,1.25,.04,.72]);legs.push([x,DECK+.37,z]);const c=chairs[rnd()<.35?0:1];for(const [dx,dz] of [[-.33,.58],[.33,.58],[-.33,-.58],[.33,-.58]])c.push([x+dx,DECK,z+dz,dz>0?0:Math.PI]);}
    for(let x=-66;x<60;x+=1.05)if(Math.abs(x)>12&&rnd()<.55)stools.push([x,DECK+.72,rim(x)-1]);
    many(cube,table,tops);many(tube(.04,.74,8),black,legs);many(tube(.15,.05,12,false),tints[1],stools);many(tube(.025,.7,6),steel,stools.map(([x,,z])=>[x,DECK+.35,z]));many(tube(.17,.02,12,false),steel,stools.map(([x,,z])=>[x,DECK+.02,z]));
    box(hall,table,-66,-12,DECK+1,DECK+1.05,.35,.72);box(hall,table,12,57,DECK+1,DECK+1.05,.3,.62);
    const chair=()=>{const p=[];const add=(x0,x1,y0,y1,z0,z1)=>{const g=new T.BoxGeometry(x1-x0,y1-y0,z1-z0).toNonIndexed();g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);p.push(...g.attributes.position.array);};
      add(-.2,.2,.43,.47,-.2,.2);add(-.2,.2,.66,.84,.17,.2);for(const [x,z,h] of [[-.18,-.18,.43],[.18,-.18,.43],[-.18,.18,.8],[.18,.18,.8]])add(x-.015,x+.015,0,h,z-.015,z+.015);
      const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.computeVertexNormals();return g;};
    const one=chair();chairs.forEach((list,i)=>{if(list.length)many(one,tints[i],list);});
  }

  // ---- Under it: a row of shops 4.7 m behind the edge columns (P), passages to the older station between them ------------
  {const shop=P.shopfront({hk,seed:"hung-hom-station"},detail),Z=-4.5,rows=[[13,60],[-60,-13]],sells=["food","clothes","food","drinks","clothes","food"],tone=["#d9b98a","#c98d5a","#a9c3c9","#e1d6c2"];let n=0;
    for(const [a,b] of rows){const count=Math.round((b-a)/7.8),w=(b-a)/count;
      for(let i=0;i<count;i++,n++){const x=a+w*(i+.5),open=n%4!==3;
        shop({at:[x,.05,Z],turn:0,width:w-.9,head:2.3,bays:open?["glass",["open",2.2],"glass"]:["shutter"],sells:open?sells[n%6]:"nothing",tones:tone,depth:3.6,frame:"#c9c8c3",lit:false,fascia:{height:.55,out:.08,colour:"#b4b9b9",under:"none"}});}
      for(let i=0;i<=count;i++)box(hall,clad_,a+w*i-.45,a+w*i+.45,0,2.91,Z-.25,Z+.02);
      box(hall,clad_,a,b,2.84,2.91,Z-.2,Z);box(hall,clad_,a,b,0,2.91,Z-4.2,Z-4);}
    shop.finish(hall);
    // End of the passages: white panels, a green planted field beside the way through (2022-11).
    box(hall,clad_,-74,-59.4,0,2.91,-8.72,-8.52);box(hall,clad_,59.4,S*-1-1,0,2.91,-8.72,-8.52);box(hall,clad_,-13,13,0,2.91,-17.3,-17.1);box(hall,M.board,-12,-8.5,.3,2.5,-17.1,-17.05);box(hall,M.board,8.5,12,.3,2.5,-17.1,-17.05);}

  // ---- Floor: bands of dark studded tiles (P), the wells of stairs and escalators (P, depth not verified) ----------------
  const band=(x0,x1,z0,z1)=>box(hall,studs,x0,x1,.05,.056,z0,z1);
  band(-72,71,2.15,2.6);band(-72,-57.8,13,13.45);band(34.5,71,13.75,14.2);band(-72,71,-2.45,-2);band(51.4,51.85,-2,22);band(-56.2,-55.8,-3,2.2);band(-13.2,-12.75,-2,22);band(6.8,7.25,-2,22);band(-71.9,-71.4,-3,22);
  for(const [x,z] of [[51.6,13.97],[51.6,2.37],[-13,2.37],[7,2.37],[-71.6,13.2],[-71.6,2.37]])band(x-.6,x+.6,z-.6,z+.6);
  // [from x, to x, z from, z to, kind, which way the stairs go down]
  const WELLS=[[-49.4,-25,4.1,8.6,"escalators",-1],[8,32.1,4.1,8.6,"escalators",1],[-48.3,-30,14.6,17.3,"stairs",-1],[15,33.3,14.6,17.3,"stairs",1]],sunk=!detail,DEEP=3.4;
  if(sunk){const o=new T.Shape([[S,-WALL],[N,-WALL],[N,-BACK],[S,-BACK]].map(p=>new T.Vector2(...p)));for(const [a,b,c,d] of WELLS){const h=new T.Path([[a+.1,-c-.1],[a+.1,-d+.1],[b-.1,-d+.1],[b-.1,-c-.1]].map(p=>new T.Vector2(...p)));o.holes.push(h);}
    const f=new T.Mesh(new T.ShapeGeometry(o).rotateX(-Math.PI/2),M.floor);f.position.y=.05;hall.add(f);}
  for(const [a,b,c,d,kind,way] of WELLS){const open=way<0?b:a,shut=way<0?a:b;                                   // one walks in at the open end, towards the middle of the hall
    railing({path:[[open,.05,c],[shut,.05,c],[shut,.05,d],...(kind==="stairs"?[]:[[open,.05,d]])],height:1.1,infill:"glass",posts:1.55,fixings:"none",gap:.06,panel:"#4fa88e",colour:"#b9b8b3",finish:"steel",topFinish:"steel"});
    for(const [x0,z0,x1,z1] of [[open,c,shut,c],[shut,c,shut,d],...(kind==="stairs"?[]:[[open,d,shut,d]])])ruled(hall,veil,[[x0,.12,z0],[x1,.12,z1]],[[x0,1.08,z0],[x1,1.08,z1]]);
    if(kind==="escalators"){box(hall,mosaic,a,b,0,1.05,d-.45,d-.1);box(hall,M.slab,a,b,1.05,1.1,d-.5,d-.05);}
    if(!sunk){box(hall,black,a+.1,b-.1,.05,.06,c+.1,d-(kind==="stairs"?.05:.5));continue;}
    for(const [x0,x1,z0,z1] of [[a,b,c,c+.1],[a,b,d-.1,d],[a,a+.1,c,d],[b-.1,b,c,d]])box(hall,mosaic,x0,x1,-DEEP,.04,z0,z1);box(hall,black,a,b,-DEEP-.1,-DEEP,c,d);
    if(kind==="stairs"){const n=20,t=.29;for(let i=0;i<n;i++){const x=open+way*(.1+t*i);box(hall,M.slab,Math.min(x,x+way*t),Math.max(x,x+way*t),-DEEP,-.165*(i+1)+.05,c+.1,d-.1);}}
    else{const plan=P.escalator.plan({rise:DEEP,flights:2,gap:.15}),e=P.escalator({hk,rise:DEEP,flights:2,gap:.15,directions:["up","down"],balustrade:"glass",border:false});
      e.position.set(open+way*(plan.end+.1),-DEEP+.05,(c+d)/2-.1);if(way>0)e.rotation.y=Math.PI;hall.add(e);}}

  // ---- Gates, glass screens, seats ------------------------------------------------------------------------------------
  {const shell=()=>{const o=new T.Shape([[-.85,0],[.85,0],[.85,.72],[.55,1.02],[-.55,1.02],[-.85,.72]].map(p=>new T.Vector2(...p))),g=new T.ExtrudeGeometry(o,{depth:.24,bevelEnabled:false});g.translate(0,0,-.12);return g;};
    const g=shell(),list=[],tops=[],wings=[],ends=[],arrows=[];
    const row=(along,fixed,from,to,n)=>{for(let i=0;i<n;i++){const v=from+(to-from)*i/(n-1),x=along==="z"?fixed:v,z=along==="z"?v:fixed,ry=along==="z"?0:Math.PI/2;list.push([x,.05,z,ry]);tops.push([x,1.075,z,ry]);
        for(const s of [-1,1]){const px=along==="z"?x+s*.865:x,pz=along==="z"?z:z+s*.865;(i%2?ends:arrows).push([px,.55,pz,ry]);}
        if(i<n-1){const m=(to-from)/(n-1);for(const s of [.22,.78])wings.push(along==="z"?[x,.72,z+m*s,0]:[x+m*s,.72,z,Math.PI/2]);}}};
    row("z",33,11.6,14.1,4);row("z",-58.3,12.5,17,6);row("x",1.6,-8.5,8.5,13);row("x",19.6,-10.4,-6.4,4);                       // P: the first two
    many(g,steel,list);many(new T.BoxGeometry(1.1,.03,.25),black,tops);many(new T.BoxGeometry(.03,.62,.2),purple,ends);many(new T.BoxGeometry(.03,.62,.2),black,arrows);many(new T.BoxGeometry(.04,.55,.28),red,wings);
    // Steel portals with black signs over them.
    for(const [x,z0,z1] of [[33.9,10.9,14.8],[-57.5,11.8,17.4]]){for(const z of [z0,z1])box(hall,steel,x-.09,x+.09,0,3.3,z-.09,z+.09);box(hall,steel,x-.09,x+.09,3.15,3.35,z0,z1);for(const z of [z0+.9,z1-.9]){box(hall,black,x-.08,x+.08,2.65,3.12,z-.65,z+.65);for(const s of [-.082,.082])box(hall,strip,x+s-.002,x+s+.002,2.8,2.98,z-.1,z+.1);}}
    const fence=path=>{ruled(hall,veil,path.map(([x,,z])=>[x,.18,z]),path.map(([x,,z])=>[x,1.06,z]));railing({path,height:1.1,infill:"glass",posts:1.6,fixings:"plates",gap:.1,panel:"#86b8a5",colour:"#b9b8b3",finish:"steel",topFinish:"steel"});};
    fence([[33.2,.05,11.2],[33.2,.05,8.8]]);fence([[-58.3,.05,12],[-58.3,.05,8.4],[-50,.05,8.4]]);fence([[-50,.05,3.9],[-12.5,.05,3.9],[-9.2,.05,1.6]]);fence([[9.2,.05,1.6],[12,.05,3.9],[33,.05,3.9]]);fence([[-10.9,.05,19.6],[-10.9,.05,17.2]]);fence([[-6,.05,19.6],[-6,.05,15],[11,.05,15]]);
    const bench=[],legs=[];for(const [x0,n] of [[-58.4,4],[38.2,2]])for(let r=0;r<n;r++)for(let i=0;i<5;i++)bench.push([x0+r*1.25,.05,3.7+i*.66+(x0>0?1:0)]);
    const sg=(()=>{const p=[],add=(x0,x1,y0,y1,z0,z1)=>{const b=new T.BoxGeometry(x1-x0,y1-y0,z1-z0).toNonIndexed();b.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);p.push(...b.attributes.position.array);};add(-.25,.25,.4,.45,-.28,.28);add(.22,.28,.47,.92,-.28,.28);add(-.2,.2,.03,.4,-.03,.03);add(-.22,.24,.56,.6,.28,.32);const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.computeVertexNormals();return q;})();
    many(sg,seat,bench);}

  // ---- The dark red boxes: round air outlets, ticket machines, maps, painted wedges, plant on the roof --------------------
  const face=17.6;
  const poly=(material,pts,z)=>{const g=new T.ShapeGeometry(new T.Shape(pts.map(p=>new T.Vector2(...p)))).rotateY(Math.PI);g.translate(0,0,0);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,-p.getX(i));g.computeVertexNormals();g.index&&g.setIndex([...g.index.array].reverse());g.computeVertexNormals();const o=new T.Mesh(g,material);o.position.z=z;hall.add(o);};
  const sheetWhite=mat("#d8d3cb",.5,0,{side:T.DoubleSide}),pink=mat("#b9596c",.5,0,{side:T.DoubleSide});
  {const rings=[],hearts=[];for(const [a,b] of BOX)for(let x=a+.7;x<b-.3;x+=1.15){rings.push([x,3.47,face-.03]);hearts.push([x,3.47,face-.05]);}
    many(new T.TorusGeometry(.15,.035,8,20),steel,rings);many(new T.CircleGeometry(.14,16).rotateY(Math.PI),black,hearts.map(([x,y,z])=>[x,y,z+.03]));
    for(const [a,b] of BOX){box(hall,steel,a,b,3.9,4.1,face-.1,face);box(hall,black,a,b,0,.12,face-.02,face);}
    for(const [d,x] of [[-1,31],[1,-46]]){const X=v=>x+d*v;poly(sheetWhite,[[X(0),2.9],[X(14),2.9],[X(14),1.1],[X(3),2.2]],face-.012);poly(pink,[[X(0),1.95],[X(14),.65],[X(14),.2],[X(0),1.3]],face-.016);}
    // Seven machines stand in a white recess near door C1 (2022-05, 2026-07).
    box(hall,clad_,44.6,53.2,.1,2.75,face-.05,face-.01);for(let i=0;i<7;i++){const x=45.5+i*1.16;box(hall,black,x-.36,x+.36,.1,1.95,face-.42,face-.04);box(hall,screen,x-.24,x+.2,1.1,1.5,face-.435,face-.42);box(hall,unit,x-.3,x+.3,1.62,1.85,face-.435,face-.42);}
    const plate=(x0,x1,y0,y1,paint)=>{const t=hk.canvas(512,Math.round(512*(y1-y0)/(x1-x0)),paint),o=new T.Mesh(new T.PlaneGeometry(x1-x0,y1-y0).rotateY(Math.PI),mat("#ffffff",.5,0,{map:t,emissive:"#ffffff",emissiveMap:t,emissiveIntensity:.35}));o.position.set((x0+x1)/2,(y0+y1)/2,face-.07);hall.add(o);box(hall,black,x0-.06,x1+.06,y0-.06,y1+.06,face-.06,face);};
    // Neutral drawings of our own in place of maps and posters.
    const map=(c,w,h)=>{c.fillStyle="#dfe3dc";c.fillRect(0,0,w,h);const r=hk.rng(5);c.strokeStyle="#9fb3bd";for(let i=0;i<26;i++){c.lineWidth=1+r()*5;c.beginPath();c.moveTo(r()*w,r()*h);c.lineTo(r()*w,r()*h);c.stroke();}c.fillStyle="#25324a";c.fillRect(0,0,w,h*.1);};
    const calm=(p,q)=>(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,p);g.addColorStop(1,q);c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle="#ffffff55";for(let i=0;i<5;i++){c.beginPath();c.arc(w*(.15+.18*i),h*(.5+.16*Math.sin(i*2)),h*.16,0,7);c.fill();}};
    plate(40.2,42,1,2.5,map);plate(37.2,39.6,1,2.6,calm("#58a7b6","#d9efe9"));plate(-57,-54.4,.9,2.5,map);plate(-20.6,-18,.9,2.5,map);plate(-52,-49,1,2.6,calm("#d9a24a","#f6e6b8"));
    for(const [a,b] of BOX){const m=(a+b)/2;for(const x of [m-9,m+8]){box(hall,unit,x-1.1,x+1.1,4.1,6,19.6,21.3);box(hall,M.bar,x-.9,x+.9,4.5,5.7,19.57,19.6);}box(hall,steel,a+3,b-3,4.1,4.5,21.6,22.3);for(let x=a+4;x<b-3;x+=6.5)box(hall,steel,x,x+1.2,4.1,4.45,18.6,19.4);}}

  // ---- Glass lift beside door C2, and the stairs to the upper floor -----------------------------------------------------
  {const [a,b,c,d]=[-14.5,-11.6,11.7,14.6];for(const [x0,z0,x1,z1] of [[a,c,b,c],[b,c,b,d],[b,d,a,d],[a,d,a,c]])mesh(hall,liftGlass,[x0,.05,z0, x1,.05,z1, x1,5.3,z1, x0,.05,z0, x1,5.3,z1, x0,5.3,z0]);
    for(const x of [a,b])for(const z of [c,d])box(hall,M.bar,x-.06,x+.06,0,5.35,z-.06,z+.06);for(const y of [2.6,5.3]){box(hall,M.bar,a,b,y-.05,y+.05,c-.03,c+.03);box(hall,M.bar,a,b,y-.05,y+.05,d-.03,d+.03);box(hall,M.bar,a-.03,a+.03,y-.05,y+.05,c,d);box(hall,M.bar,b-.03,b+.03,y-.05,y+.05,c,d);}
    box(hall,steel,a+.25,a+1.45,.05,2.25,c-.05,c-.01);box(hall,black,a+.84,a+.86,.05,2.2,c-.055,c-.05);box(hall,red,b-1.2,b-.1,.05,2.5,c-.06,c-.02);box(hall,unit,b-1.05,b-.3,1.2,2,c-.07,c-.06);}
  // North flight up to the landing from which the 2022-05 photograph was taken; the south one turns along the end wall.
  {const n=24,r=(DECK-.05)/n,t=.285,step=(x0,x1,y,z0,z1)=>box(hall,M.slab,x0,x1,y-.16,y,z0,z1);
    for(let i=0;i<n;i++)step(70.4-t*(i+1),70.4-t*i+.03,.05+r*(i+1),2.2,5);box(hall,M.slab,59.8,70.4-t*n,DECK-.3,DECK,rim(61)-.1,5);
    for(const z of [2.2,5])railing({path:[[70.4+t,.05,z],[70.4-t*(n-1),DECK,z],[59.8,DECK,z]].slice(0,z<3?2:3),risers:z<3?[n]:[n,0],height:1.05,infill:"glass",posts:1.5,fixings:"none",gap:.08,panel:"#86b8a5",colour:"#b9b8b3",finish:"steel",topFinish:"steel"});
    for(let i=0;i<n;i++)box(hall,M.slab,-75.1,-73.35,.05+r*(i+1)-.16,.05+r*(i+1),12.6-t*(i+1),12.6-t*i+.03);box(hall,M.slab,-75.1,-73.35,DECK-.3,DECK,rim(-74)-.1,12.6-t*n);
    railing({path:[[-73.35,.05,12.6+t],[-73.35,DECK,12.6-t*(n-1)],[-73.35,DECK,rim(-72)+.1]],risers:[n,0],height:1.05,infill:"glass",posts:1.5,fixings:"none",gap:.08,panel:"#86b8a5",colour:"#b9b8b3",finish:"steel",topFinish:"steel"});}
  railing.finish(hall);

  // ---- Signs: wording as photographed (2022-11, 2023-11, 2025-07), without the railway's own mark ------------------------
  {const sign=(x,y,z,ry,w,h,lines)=>{const paint=(c,W,H)=>{c.fillStyle="#1b2130";c.fillRect(0,0,W,H);c.textBaseline="middle";const rowH=H/lines.length;lines.forEach((parts,i)=>{let X=W*.04;const Y=rowH*(i+.5);for(const q of parts){if(typeof q==="string"){c.fillStyle="#f3f3ee";c.font=`600 ${rowH*.62}px 'Noto Sans TC',sans-serif`;c.fillText(q,X,Y);X+=c.measureText(q).width+rowH*.22;continue;}
          const [zh,en,tint]=q;c.font=`700 ${rowH*.42}px 'Noto Serif TC','Songti TC',serif`;const a=c.measureText(zh).width;c.font=`500 ${rowH*.2}px 'Noto Sans TC',sans-serif`;const b=c.measureText(en).width,wide=Math.max(a,b);if(tint){c.fillStyle=tint;c.fillRect(X-rowH*.08,Y-rowH*.4,wide+rowH*.16,rowH*.8);}
          c.fillStyle="#f6f6f2";c.font=`700 ${rowH*.42}px 'Noto Serif TC','Songti TC',serif`;c.fillText(zh,X,Y-rowH*.12);c.font=`500 ${rowH*.2}px 'Noto Sans TC',sans-serif`;c.fillText(en,X,Y+rowH*.25);X+=wide+rowH*.35;}
        if(i){c.fillStyle="#5b6272";c.fillRect(0,rowH*i-1,W,2);}});};
      const t=hk.canvas(768,Math.round(768*h/w),paint),m=mat("#ffffff",.5,0,{map:t,emissive:"#ffffff",emissiveMap:t,emissiveIntensity:.45}),g=new T.Group();
      for(const s of [0,Math.PI]){const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(Math.sin(s)*.09,0,Math.cos(s)*.09);o.rotation.y=s;g.add(o);}
      const body=new T.Mesh(new T.BoxGeometry(w+.04,h+.04,.12),navy);g.add(body);g.position.set(x,y,z);g.rotation.y=ry;hall.add(g);};
    const tml=["屯馬綫","Tuen Ma Line","#9c3a2e"],erl=["東鐵綫","East Rail Line","#4c9fcf"],toilets=["洗手間","Toilets"],csc=["客務中心","Customer Service Centre"];
    const pole=(x,z)=>box(hall,steel,x-.1,x+.1,0,3.4,z-.1,z+.1),Q=Math.PI/2;
    pole(-16.5,9.2);pole(-16.5,8.2);sign(-16.5,3,10.4,Q,2.1,.9,[["↑",tml],["←","C2",["置富都會","Fortune Metropolis"]]]);sign(-16.5,3,7,Q,2.1,.9,[[toilets,"→"],["A","D","→"]]);
    pole(58.5,13.2);sign(58.5,2.8,14.5,Q,2.3,.95,[["←",tml,["屯門/烏溪沙","Tuen Mun / Wu Kai Sha"]],["←",erl]]);
    sign(43.9,2.75,16.6,Q,1.9,.5,[[["車票","Tickets"]]]);box(hall,steel,43.8,44,0,3.05,15.5,15.65);
    for(const x of [24,-36])sign(x,2.62,-1.2,0,1.7,.42,[["←",csc]]);for(const x of [27,-33])sign(x,2.62,-1.2,0,1.5,.42,[["←",toilets]]);for(const x of [24,-36,27,-33])box(hall,M.bar,x-.03,x+.03,2.8,2.96,-1.23,-1.17);
    // Large cream letters over the edge of the upper floor (2026-07).
    const letters=P.lettering({hk,seed:"hung-hom-station"},detail),z=rim(46)+.05;
    letters({text:"遇見小麵",font:"'Noto Sans TC','PingFang TC',sans-serif",weight:900,at:[46,DECK+1.75,z],height:.86,depth:.09,off:.04,colour:"#f3e3d2",side:"#9c2b2b",light:"face"});
    letters({text:"XIAO NOODLES",font:"'Noto Sans TC',Arial,sans-serif",weight:800,at:[46,DECK+1,z],height:.32,depth:.06,off:.04,colour:"#f3e3d2",side:"#9c2b2b",light:"face"});letters.finish(hall);}

  // ---- Outside, close by ------------------------------------------------------------------------------------------------
  {// White flowering stem on the green film, drawn anew in the manner of the one photographed in 2022-11.
    const t=hk.canvas(1024,256,(c,w,h)=>{c.clearRect(0,0,w,h);const r=hk.rng(77);c.strokeStyle=c.fillStyle="#eef2dc";c.lineWidth=3;c.beginPath();c.moveTo(30,h*.62);for(let i=1;i<=40;i++)c.lineTo(30+i*22,h*(.6+.12*Math.sin(i*.55)));c.stroke();
      for(let i=0;i<34;i++){const x=40+i*25,y=h*(.6+.12*Math.sin((x-30)/22*.55)),s=i%2?-1:1,R=14+r()*16;c.lineWidth=2.5;c.beginPath();c.arc(x,y+s*R,R,s>0?-1.57:1.57,s>0?2.6:-2.6+6.28,false);c.stroke();c.beginPath();c.arc(x+R*.8,y+s*R*1.5,3+r()*4,0,7);c.fill();}
      c.beginPath();c.arc(w-70,h*.5,46,0,7);c.stroke();for(let i=0;i<12;i++){c.beginPath();c.arc(w-70+30*Math.cos(i*.52),h*.5+30*Math.sin(i*.52),7,0,7);c.fill();}});
    const m=mat("#ffffff",.6,0,{map:t,transparent:true,depthWrite:false});for(const [a,b] of BOX){const n=Math.round((b-a)/5.3),w=(b-a)/n;for(let i=1;i<n;i+=2){const o=new T.Mesh(new T.PlaneGeometry(3.6,.9),m);o.position.set(a+w*(i+.5),1.95,WALL+.425);fronts.add(o);}}
    // Round sign lamps on the band, one at each pier (2016-04, 2022-11); their faces stay blank.
    const discs=[];for(const [a,b] of BOX){const n=Math.round((b-a)/5.3);for(let i=0;i<=n;i++)discs.push([Math.min(b-.3,Math.max(a+.3,a+(b-a)/n*i)),3.62,WALL+.72]);}
    many(new T.CylinderGeometry(.24,.24,.12,20).rotateZ(Math.PI/2),M.whiteBand,discs,fronts);box(fronts,M.bar,0,0,0,0,0,0);
    for(const x of K.DOOR){const z=WALL-.35;const o=new T.Mesh(new T.CircleGeometry(1.43,32).rotateX(-Math.PI/2),mat("#6e7071",.7,.1));o.position.set(x,.062,z);fronts.add(o);
      for(const s of [-.55,.55]){const l=new T.Mesh(new T.CircleGeometry(.09,14).rotateX(Math.PI/2),white);l.position.set(x+s,3.05,z+.5);fronts.add(l);}
      box(fronts,black,x-.75,x+.75,2.35,2.72,z-.05,z+.05);box(fronts,unit,x-.45,x+.45,2.42,2.65,z+.05,z+.055);for(const s of [-.7,.7])box(fronts,steel,x+s-.03,x+s+.03,2.3,3.05,z-.04,z+.04);
      for(const y of [1.2,1.28,1.36])for(const [p,q] of [[1,1.5],[1.65,2.15]])for(const s of [1,-1]){const o=new T.Mesh(new T.CylinderGeometry(1.445,1.445,.03,8,1,true,s>0?p:-q,q-p),red);o.position.set(x,y,z);fronts.add(o);}}
    // Posts with the exit number, a list of shops beside door C1 (2026-07, 2026-10; drawn without any names) and the
    // direction board between the post and the door (2023-11, 2026-07).
    const face_=(x0,x1,y0,y1,z,paint,light=.12)=>{const t=hk.canvas(512,Math.round(512*(y1-y0)/(x1-x0)),paint),o=new T.Mesh(new T.PlaneGeometry(x1-x0,y1-y0),mat("#ffffff",.5,0,{map:t,emissive:"#ffffff",emissiveMap:t,emissiveIntensity:light}));o.position.set((x0+x1)/2,(y0+y1)/2,z);fronts.add(o);};
    const serif="'Noto Serif TC','Songti TC',serif",sans="'Noto Sans TC',sans-serif";
    for(const [x,no] of [[56.5,"C1"],[K.DOOR[1]+3.1,"C2"]]){box(fronts,steel,x-.3,x+.3,.05,2.25,WALL+.5,WALL+.66);
      face_(x-.25,x+.25,1.3,2.2,WALL+.69,(c,w,h)=>{c.fillStyle="#edeeec";c.fillRect(0,0,w,h);c.fillStyle="#26303c";c.fillRect(0,0,w,h*.24);c.fillStyle="#f4f4f0";c.textAlign="center";c.font=`700 ${h*.11}px ${serif}`;c.fillText("紅磡站",w/2,h*.13);c.font=`500 ${h*.055}px ${sans}`;c.fillText("Hung Hom Station",w/2,h*.2);c.fillStyle="#7fa6c9";c.fillRect(w*.18,h*.34,w*.64,h*.44);c.fillStyle="#ffffff";c.font=`600 ${h*.3}px ${sans}`;c.fillText(no,w/2,h*.67);});
      face_(x-.25,x+.25,.35,1.25,WALL+.69,(c,w,h)=>{c.fillStyle="#26303c";c.fillRect(0,0,w,h);c.fillStyle="#f4f4f0";c.textAlign="center";c.font=`700 ${h*.09}px ${serif}`;c.fillText("服務時間",w/2,h*.12);c.font=`500 ${h*.045}px ${sans}`;c.fillText("Service hours",w/2,h*.18);c.fillRect(w*.08,h*.24,w*.84,h*.66);c.fillStyle="#9aa3ad";for(let k=0;k<11;k++)c.fillRect(w*.14,h*(.3+k*.053),w*(k%4?.72:.4),h*.018);});}
    const bx=K.DOOR[0];face_(bx+1.78,bx+3.2,1.4,2.45,WALL+.1,(c,w,h)=>{c.fillStyle="#f4f3ee";c.fillRect(0,0,w,h);const q=hk.rng(31);for(let row=0;row<4;row++)for(let k=0;k<7;k++){c.fillStyle=["#b9c0c4","#c7a99a","#a8b9a4","#d0c49a"][Math.floor(q()*4)];c.fillRect(w*(.2+k*.105),h*(.22+row*.15),w*.075,h*.055);}
      c.strokeStyle="#b5272d";c.lineWidth=w*.014;for(const [x,y,up] of [[.11,.27,1],[.11,.55,0]]){c.beginPath();if(up){c.moveTo(w*x,h*(y+.06));c.lineTo(w*x,h*(y-.05));c.moveTo(w*(x-.03),h*(y-.01));c.lineTo(w*x,h*(y-.05));c.lineTo(w*(x+.03),h*(y-.01));}else{c.moveTo(w*(x+.04),h*y);c.lineTo(w*(x-.04),h*y);c.moveTo(w*(x-.01),h*(y-.05));c.lineTo(w*(x-.04),h*y);c.lineTo(w*(x-.01),h*(y+.05));}c.stroke();}
      c.strokeStyle="#9dbd3a";for(const [x,rr] of [[.2,.16],[.93,.13]]){c.beginPath();c.arc(w*x,h*1.02,w*rr,Math.PI,0);c.stroke();}c.strokeStyle="#c33a4a";c.beginPath();c.arc(w*.04,h*1.02,w*.14,Math.PI*1.1,0);c.stroke();});
    const lines=arrow=>(c,w,h)=>{c.fillStyle="#1e2536";c.fillRect(0,0,w,h);c.textBaseline="middle";c.textAlign="center";c.fillStyle="#f4f4f0";c.font=`600 ${h*.7}px ${sans}`;c.fillText(arrow,w*.09,h*.5);for(const [x,zh,en,tint] of [[.5,"屯馬綫","Tuen Ma Line","#9c3a2e"],[.8,"東鐵綫","East Rail Line","#6ba9d4"]]){c.fillStyle=tint;c.fillRect(w*(x-.13),h*.12,w*.26,h*.76);c.fillStyle="#ffffff";c.font=`700 ${h*.36}px ${serif}`;c.fillText(zh,w*x,h*.38);c.font=`500 ${h*.17}px ${sans}`;c.fillText(en,w*x,h*.72);}};
    face_(57.85,59.85,2.42,2.82,WALL+.1,lines("←"));
    // The same board on the north face, in the first bay from the corner (2026-10).
    face_(0,2,2.42,2.82,0,lines("↑"));{const o=fronts.children.at(-1);o.rotation.y=Math.PI/2;o.position.x=N+.11;o.position.z=WALL-1.35;}}

  // ---- Age: water marks under the white edge, black spots under the sheet of the overhang, dust on paint ------------------
  const aged=P.weather({hk});
  aged(M.edge,"paint",{runs:.55,foot:0,broad:.08,top:.35});aged(M.lining,"paint",{runs:.05,foot:0,broad:.14,mould:.38});                       // not the steel: the shared part darkens everything under cover, and the hall is lit
  aged(M.board,"paint",{runs:.12,foot:.2});
  // The west wall is known from the official model only: plain render above the older station, with our own faint joints and rain marks.
  hk.masonry(M.inside,3.29,2.7);aged(M.inside,"plaster",{runs:.45,foot:.1,broad:.16});
  aged.finish(root);

  // ---- Night: the hall is the lamp ------------------------------------------------------------------------------------
  // [material, its light, by day, by night]
  const lit=[[M.ceiling,"#eadcc4",.3,.85],[M.floor,"#cfcac0",.03,.36],[M.fascia,"#d9d6ce",.25,.62],[clad_,"#dedad0",.22,.6],[M.maroon,"#6d1b25",.25,.9],[mosaic,"#8a3f43",.15,.6],[sheetWhite,"#d8d3cb",.25,.7],[pink,"#b9596c",.2,.6],[steel,"#8f8d88",.06,.25],[table,"#d8d2c6",.2,.5],[wood,"#6b4f38",.1,.6],[menu,"#ffffff",.5,1.1],[veil,"#3f9379",.05,.25],[M.louvre,"#8f8982",0,.10],[M.panel,"#b8aaa0",0,.10],[M.rib,"#6f6b67",.02,.11],[M.post,"#8f8f8d",.02,.16],[M.edge,"#dcdedb",0,.10],[unit,"#c7ccc8",.15,.4],[frost,"#8dbba9",.1,.3],
    [M.board,"#7c9c22",0,.16],[M.band,"#8c8880",0,.14],[M.lining,"#8f8a80",.04,.2],[M.whiteBand,"#efe8da",0,.4],[white,"#fff8ea",.9,2.2],[warm,"#ffd9a0",.8,2],[strip,"#f4f1ff",.9,2.2],[screen,"#3f6f9a",.5,1],[M.green,"#a9dccb",0,.34],[M.clear,"#fff0d6",0,.5]].map(([m,c,d,n])=>{m.emissive.set(c);m.emissiveIntensity=d;return [m,d,n];});
  const panes=[M.green,M.clear].map(m=>[m,m.opacity]);
  root.userData.setPreviewView=view=>{const dark=view==="night";hk.strength.value=dark?.1:1;indoor.value=dark?.62:.45;SKYLIGHT.value=dark?.06:1;for(const [m,d,n] of lit)m.emissiveIntensity=dark?n:d;panes.forEach(([m,o],i)=>{m.opacity=dark?[.3,.42][i]:o;});};
  // In the viewer the red brick in front of the hall runs out softly instead of ending at a cut edge.
  const apron=root.getObjectByName("studio_only_road_extension");
  if(apron){const road=P.roadside({hk,group:apron,seed:"hung-hom-station"}),brick={patch:0,from:[.115,.074,.064],to:[.185,.122,.106],size:[.2,.1]};apron.children[0].material=road.bricks(brick);
    road.fade([[-82.9,-26.9],[88.9,-26.9],[88.9,34.9],[-82.9,34.9]],{surface:"bricks",...brick,width:9,out:7,closed:true,side:-1,y:-.02});road.finish("street");}
};
