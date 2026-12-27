// 99 Bonham seen near by: the ribs, louvres and lettering of the street front, the lobby behind the glass, rooms
// behind the curtain wall, roof plant and, in the single view only, the pavement the building stands on.
window.Bonham99Close=({T,hk,K,M,root,podium,tower,roof,ground,box,sheet,std,surfaces,door,units,deck,studio})=>{
  const P=K.podium,[ol,or]=P.open,F=P.front,add=(g,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o;};
  const glow=new T.MeshBasicMaterial({color:"#fff0d6"}),glass=std("#0c1719",.06,.1,{transparent:true,opacity:.24,depthWrite:false});
  // The grating over the service door and the three slits beside it.
  box(podium,M.gap,door[0]+.01,door[1],2.8,2.95,F-.08,F-.05);
  for(let i=0;i<6;i++)box(podium,M.reveal,door[0]+.025+i*.025,door[0]+.033+i*.025,2.8,2.95,F-.05,F-.04);
  for(let i=0;i<3;i++)box(podium,M.gap,-5.69+i*.057,-5.67+i*.057,2.79,2.91,F-.01,F+.001);
  // A few small lights show through the open part of the screen.
  const dot=new T.CircleGeometry(.03,10);
  for(const [x,y] of [[-2.75,6.9],[-1.9,7.3],[-.35,7.35],[-.7,6.1],[.5,6.75]])add(podium,dot,glow,x,y,P.screen+.004).scale.setScalar(.45);

  // ---- Lettering: traced from the hotel's photograph of its sign; brushed metal standing off black glass.
  const sx=.000826,sy=.00093,cx=658,base=1198,X=x=>(x-cx)*sx,Y=y=>(base-y)*sy;
  const nine=[[322,552],[290,580],[290,600],[315,625],[360,640],[410,640],[470,620],[540,570],[600,500],[640,410],[668,310],[675,240],[668,190],[640,150],[595,124],[550,119],[500,130],[450,160],[400,215],[370,270],[360,330],[370,380],[395,420],[430,437],[480,440],[555,420],[530,480],[515,545],[490,580],[455,610],[400,626],[365,622],[352,600],[355,575],[345,557]];
  const eye=[[545,135],[585,140],[615,165],[625,200],[615,260],[590,350],[572,385],[540,415],[490,428],[445,415],[425,380],[415,330],[425,270],[450,200],[490,155]];
  const ring=(x,y,r)=>Array.from({length:40},(_,i)=>[x+r*Math.cos(i*Math.PI/20),y+r*Math.sin(i*Math.PI/20)]);
  const smooth=p=>new T.CatmullRomCurve3(p.map(([x,y])=>new T.Vector3(x,y,0)),true,"centripetal").getPoints(p.length*3).slice(0,-1).map(v=>[v.x,v.y]);
  const move=(p,x,y)=>p.map(q=>[q[0]+x,q[1]+y]),N9=smooth(nine),E9=smooth(eye);
  const letters=[
    [N9,E9],[move(N9,293,241),move(E9,293,241)],
    [[[-93,1198],[-93,1030],[-45,1030],[-16,1040],[0,1068],[-10,1094],[-22,1105],[2,1120],[12,1150],[2,1180],[-22,1196],[-45,1198]],
      [[-73,1048],[-45,1048],[-26,1057],[-20,1072],[-27,1091],[-45,1098],[-73,1098]],[[-73,1116],[-42,1116],[-17,1127],[-8,1148],[-18,1172],[-42,1180],[-73,1180]]],
    [ring(227,1114,97),ring(227,1114,76)],
    [[[445,1198],[445,1025],[568,1164],[568,1030],[588,1030],[588,1204],[465,1066],[465,1198]]],
    [[[722,1198],[722,1030],[742,1030],[742,1100],[833,1100],[833,1030],[853,1030],[853,1198],[833,1198],[833,1118],[742,1118],[742,1198]]],
    [[[962,1198],[1038,1022],[1118,1198],[1096,1198],[1079,1158],[1000,1158],[984,1198]],[[1007,1140],[1071,1140],[1038,1064]]],
    [[[1212,1198],[1240,1022],[1311,1162],[1382,1022],[1409,1198],[1388,1198],[1372,1078],[1311,1204],[1250,1078],[1233,1198]]]
  ];
  const path=(p,C)=>{const s=new C();p.forEach(([x,y],i)=>i?s.lineTo(X(x),Y(y)):s.moveTo(X(x),Y(y)));s.closePath();return s;};
  const mid=(ol+or)/2,letterY=3.36,front=P.doors+.06;
  const brushed=std("#a9a29a",.36,.3,{emissive:"#2b2723"});hk.satin(brushed,.45);
  const shapes=letters.map(([o,...h])=>{const s=path(o,T.Shape);s.holes=h.map(q=>path(q,T.Path));return s;});
  add(podium,new T.ExtrudeGeometry(shapes,{depth:.022,bevelEnabled:false,curveSegments:1}),brushed,mid,letterY,front+.028);
  // The white light behind the letters, painted once and shown after dark.
  const cv=document.createElement("canvas");cv.width=1024;cv.height=768;
  const pen=cv.getContext("2d"),W=1.5,H=W*.75,px=1024/W;
  pen.shadowColor="#fff";pen.fillStyle="#fff";
  for(const blur of [10,26])for(const [o] of letters){pen.shadowBlur=blur;pen.beginPath();o.forEach(([x,y],i)=>pen[i?"lineTo":"moveTo"]((X(x)+W/2)*px,768-(Y(y)+.05)*px));pen.closePath();pen.fill();}
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
  const halo=new T.MeshBasicMaterial({map,transparent:true,opacity:0,depthWrite:false});
  add(podium,new T.PlaneGeometry(W,H),halo,mid,letterY-.05+H/2,front+.006).castShadow=false;
  box(podium,M.black,ol,or,3.15,4.55,P.doors-.02,front);box(podium,M.steel,ol,or,3.125,3.15,P.doors-.02,front+.008);

  // ---- Doors: two leaves between mirror posts, a fixed light on either side.
  for(const [a,b] of [[ol,-2.25],[-2.13,-1.25],[-1.235,-.36],[-.24,or]])sheet(podium,glass,[a,.17,P.doors],[b-a,0,0],[0,2.955,0]);
  for(const [a,b] of [[-2.13,-1.25],[-1.235,-.36]]){box(podium,M.steel,a,b,.18,.28,P.doors-.02,P.doors+.02);box(podium,M.steel,a,b,3.0,3.1,P.doors-.02,P.doors+.02);}
  box(podium,M.gap,-1.25,-1.235,.28,3,P.doors-.004,P.doors);
  const grip=new T.CylinderGeometry(.013,.013,.98,10);
  for(const x of [-1.355,-1.13]){add(podium,grip,M.steel,x,1.42,P.doors+.06);for(const y of [1.02,1.82])box(podium,M.steel,x-.009,x+.009,y,y+.018,P.doors,P.doors+.06);}
  // Lobby. Dark walls, a pale ceiling with groups of four downlights, a warm floor, a low sofa; from the hotel's
  // photographs. How deep it really is, is not known.
  const wood=std("#8c5c33",.32),ceiling=std("#dcdad4",.9,0,{emissive:"#8d8a82"}),grey=std("#595450",.5,.1,{emissive:"#141210"}),lit=new T.MeshBasicMaterial({color:"#ffffff",toneMapped:false}),seat=std("#b0632f",.8),plinth=std("#6d4526",.6),brass=std("#b99b62",.25,.7),red=std("#8e1f1f",.7);
  hk.shader(wood,"bonham-99-floor",`
    vec2 g=vec2(hkPos.x/.14,hkPos.z/1.6);float row=floor(g.x),w=max(fwidth(g.x),.001),plank=floor(g.y+hkNoise(vec2(row,3.)));
    outgoingLight*=(.78+.44*hkNoise(vec2(row,plank)))*(1.-.4*(1.-smoothstep(.02,.03+w,abs(fract(g.x)-.5)*-1.+.5))*min(1.,.05/w));
    outgoingLight+=vec3(.10,.09,.075)*smoothstep(2.6,-1.5,hkPos.z);`);
  const deep=-2.9;
  box(podium,wood,ol,or,.1,.17,deep,P.doors-.05);box(podium,ceiling,ol,or,3.13,3.2,deep,P.doors-.03);
  // Grey wall panels with open joints, and a slot of light along each side of the ceiling.
  box(podium,M.gap,ol,or,.17,3.13,deep-.08,deep-.05);
  for(let i=0;i<3;i++)box(podium,grey,ol+i*1.493+.01,ol+(i+1)*1.493-.01,.17,3.13,deep-.05,deep);
  for(const x of [ol,or-.03])for(let z=deep;z<3.5;z+=1.31)for(const [a,b] of [[.18,1.62],[1.64,3.12]])box(podium,grey,x,x+.03,a,b,z+.01,Math.min(z+1.3,P.doors-.05));
  for(const x of [ol+.42,or-.5]){box(podium,M.gap,x,x+.08,3.122,3.13,deep+.3,P.doors-.2);box(podium,glow,x+(x<0&&x<-2?-.05:.1),x+(x<-2?-.02:.13),3.12,3.13,deep+.3,P.doors-.2);}
  // Downlights in fours, three to a row (photograph of 2018).
  const lamps=[];for(let z=3.1;z>deep+.4;z-=1.15)for(const x of [-2.45,-1.32,-.2])for(const [u,v] of [[0,0],[.16,0],[0,.13],[.16,.13]])lamps.push([x+u,z+v]);
  const spots=new T.InstancedMesh(new T.CircleGeometry(.03,8).rotateX(Math.PI/2),lit,lamps.length);
  lamps.forEach(([x,z],i)=>spots.setMatrixAt(i,new T.Matrix4().makeTranslation(x,3.126,z)));podium.add(spots);
  // Low benches: a pad on a timber base.
  for(const [a,b,c,d] of [[-3.2,-1.7,.3,1.05],[-.9,.7,-1.2,-.5]]){box(podium,plinth,a+.06,b-.06,.17,.36,c+.06,d-.06);box(podium,seat,a,b,.36,.54,c,d);}
  // The luggage trolley that stands behind the right-hand pane in the photographs of 2020 and 2025.
  const tx=.35,tz=2.95;
  box(podium,brass,tx-.5,tx+.5,.36,.41,tz-.28,tz+.28);box(podium,red,tx-.46,tx+.46,.41,.43,tz-.25,tz+.25);
  for(const u of [-1,1]){
    const arch=new T.TubeGeometry(new T.CatmullRomCurve3([[-.46,.41],[-.46,1.3],[-.3,1.72],[0,1.86],[.3,1.72],[.46,1.3],[.46,.41]].map(([x,y])=>new T.Vector3(x,y,0))),24,.014,6);
    add(podium,arch,brass,tx,0,tz+u*.24);
    for(const v of [-1,1])add(podium,new T.SphereGeometry(.08,10,8),M.gap,tx+v*.42,.25,tz+u*.22);
  }
  box(podium,brass,tx-.015,tx+.015,1.84,1.87,tz-.25,tz+.25);
  // ---- Rooms, three to a floor, behind the curtain wall. Side curtains and a few lamps, as at dusk in 2012.
  const rooms=window.HK_PROPS.rooms({hk,seed:"bonham-99"});
  rooms(M.pane,"hotel",{cell:[3.64,2.4],depth:4.2,hang:[.4,.05,0,.03],lit:.3,mirror:0,wall:[.42,.41,.38],lamp:[1,.86,.62],glass:[.72,.82,.80]});
  surfaces.overRooms(M.pane);surfaces.clear(glass);

  // ---- Roof: fans on the condensers, stands under them.
  const fan=new T.CylinderGeometry(.33,.33,.03,20);
  for(const [x,z] of units){add(roof,fan,M.gap,x,deck+1.21,z);for(const s of [-.5,.44])box(roof,M.concrete,x+s,x+s+.06,deck,deck+.16,z-.45,z+.45);}

  // ---- Single view only: the brick pavement in front, plain ground where the neighbours stand.
  if(studio){
    const r=window.HK_PROPS.roadside({hk,group:ground,seed:"bonham-99"}),plain=()=>std("#8d8b86",.95),e=9.2,kerb=11.6,back=-11.5;
    const flat=(m,x0,x1,z0,z1,y)=>{const o=add(ground,new T.PlaneGeometry(x1-x0,z1-z0),m,(x0+x1)/2,y,(z0+z1)/2);o.rotation.x=-Math.PI/2;o.castShadow=false;o.name="studio_only_road_extension";};
    flat(r.bricks({from:[.19,.115,.095],to:[.14,.09,.078]}),-e,e,F-.05,kerb,0);
    const edge=add(ground,new T.BoxGeometry(2*e,.2,.15),std("#9a958c",.9),0,-.1,kerb+.075);edge.name="studio_only_road_extension";
    flat(plain(),-e,e,back,F-.05,-.01);
    r.fade([[-e,kerb+.15],[e,kerb+.15]],{side:1,width:8,out:5,ends:4,y:-.12});
    r.fade([[-e,kerb],[-e,back],[e,back],[e,kerb]],{surface:plain(),side:1,width:5,out:5,ends:0,y:-.01});
    // Yellow line, tactile paving and a cover, where the photograph of February 2025 has them.
    flat(std("#b8933a",.9),-e+1,e-1,kerb+.4,kerb+.5,-.09);for(const z of [10.3,10.7])r.tactile(.87,z,{count:7});r.cover(-1.1,8.3,{size:.6});
    for(const o of r.finish("studio_only_road_extension"))o.name="studio_only_road_extension";
  }

  root.userData.setPreviewView=view=>{
    const dark=view==="night";rooms.night.value=dark?1:0;hk.strength.value=dark?.12:1;halo.opacity=dark?1:.14;
    surfaces.day.value.setRGB(...(dark?[.09,.14,.26]:[1,1,1]));ceiling.emissiveIntensity=dark?1.7:1;
  };
  root.userData.setPreviewView();
  // Once every pane stands in the model.
  return()=>rooms.finish(root);
};
