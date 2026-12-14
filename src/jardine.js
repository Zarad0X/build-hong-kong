// 怡和大廈 · Jardine House (1973), 1 Connaught Place, Central.
//
// What each number rests on is listed in studio/landmarks/jardine.md. In short:
// - 1,748 round windows, of which 1,710 are glazed (owner's and tourism-board figures).
//   1,748 = 38 x 46 and 1,710 = 38 x 45: 38 windows a floor on 46 floors, one floor louvred.
// - 12 columns on the long sides and 7 on the short sides, counted in photographs.
// - 46 rows counted in a photograph of the south face; the louvred row is the 31st from the top.
// - 178.54 m and 52 storeys (Wikidata, Hongkong Land): 3.43 m a storey.
// - Windows about 2 m across with a 1.8 m inner frame; each sits in a square aluminium panel.
// - The base is a thick white wall cut by portals that widen towards the ground, with the
//   glazed lobby set back inside them (photographs of the east and north sides).
// Bay width, the roof, the height of the base and the number of portals on the long sides are
// scaled from photographs and are estimates.
//
// Local +Z is the north face on Connaught Place, where the main entrance is. +X runs along the
// long side. Units are metres; the origin is on the ground at the centre of the tower.
// detail: "map" is the distant model; "mapExterior" replaces it when the map comes close and,
// like the viewer, carries every part and the surface finishes.
window.buildJardine=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group();
  const hk=window.makeHKFinishes(root,detail),random=hk.rng(19730421);
  const group=name=>{const part=new T.Group();part.name=name;root.add(part);return part;};
  const tower=group("jardine_tower"),base=group("jardine_base"),crown=group("jardine_crown");
  const lobby=group("jardine_lobby"),doors=group("jardine_entrance");
  const plaza=group("jardine_plaza"),art=group("jardine_double_oval");

  const bay=3.8,storey=178.54/52,columns={long:12,short:7},corner=2.0;
  const width=columns.long*bay+2*corner,depth=columns.short*bay+2*corner;
  const rows=46,louvred=rows-31,plainRows=1;
  const parapet=2.0,roofRise=3.0,crownHeight=parapet+roofRise,baseHeight=178.54-crownHeight-(rows+plainRows)*storey;
  const firstRow=baseHeight+plainRows*storey,eave=firstRow+rows*storey;
  const joint=.045,recess=.38,outer=1.0,frame=.95,inner=.9;
  const round=far?14:32;

  // ---- Materials. The finishes only take effect close up; from afar the flat colours stand in.
  const standard=(color,roughness,metalness=0,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});
  const backing=standard("#2b3033",.9);
  const stone=standard("#e3e4df",.62,0,{side:T.DoubleSide});
  const granite=standard("#9b9e9d",.82);
  const darkGranite=standard("#2a2d2f",.42,0,{side:T.DoubleSide});
  const steel=standard("#c3c8ca",.26,.85);
  const water=standard("#1e4558",.1,.25);
  const bronze=standard("#6f4a28",.5,.6);
  const polished=standard("#c39050",.34,.8);
  hk.satin(steel,.5);hk.satin(polished,.34);
  hk.masonry(stone,1.9,1.23,2);
  hk.masonry(granite,1.2,.6,1);

  // Aluminium panels: a brushed sheet, a folded edge all round, and the faint streaks that
  // rain leaves under each window.
  const sheet=holed=>hk.canvas(256,256,(pen,w,h)=>{
    const noise=hk.rng(holed?811:433);
    pen.fillStyle="#cfd3d3";pen.fillRect(0,0,w,h);
    for(let x=0;x<w;x++){
      pen.fillStyle=`rgba(${noise()<.5?255:60},${noise()<.5?255:70},${noise()<.5?255:75},${.02+noise()*.035})`;
      pen.fillRect(x,0,1,h);
    }
    if(holed){
      const streak=pen.createLinearGradient(0,h*.72,0,h);
      streak.addColorStop(0,"rgba(70,78,82,.16)");streak.addColorStop(1,"rgba(70,78,82,0)");
      pen.fillStyle=streak;
      for(const x of [.34,.42,.5,.57,.65]) pen.fillRect(w*x-2,h*.72,3+noise()*3,h*(.12+noise()*.14));
    }
    pen.strokeStyle="rgba(255,255,255,.55)";pen.lineWidth=3;pen.strokeRect(4.5,4.5,w-9,h-9);
    pen.strokeStyle="rgba(60,66,70,.5)";pen.lineWidth=2;pen.strokeRect(1,1,w-2,h-2);
  });
  const aluminium=standard("#d3d6d6",.5,.12,far?{}:{map:sheet(true)});
  const plain=standard("#d3d6d6",.5,.12,far?{side:T.DoubleSide}:{map:sheet(false),side:T.DoubleSide});
  const reveal=standard("#c2c6c7",.42,.18,{side:T.DoubleSide});
  hk.satin(aluminium,.2);hk.satin(plain,.2);hk.satin(reveal,.3);

  // Glass: reflective blue, with what shows through it in daylight. Four variants are mixed.
  const pane=(seed,blind,lights)=>hk.canvas(128,128,(pen,w,h)=>{
    const tone=pen.createLinearGradient(0,0,0,h);
    tone.addColorStop(0,"#5f93b3");tone.addColorStop(.55,"#3f7193");tone.addColorStop(1,"#2c556f");
    pen.fillStyle=tone;pen.fillRect(0,0,w,h);
    if(lights){
      pen.fillStyle="rgba(255,244,214,.5)";
      for(const x of [.26,.62]) pen.fillRect(w*x,h*.27,w*.14,h*.035);
    }
    if(blind){
      pen.fillStyle="rgba(214,222,224,.5)";pen.fillRect(0,0,w,h*blind);
      pen.fillStyle="rgba(40,60,74,.35)";
      for(let y=4;y<h*blind;y+=7) pen.fillRect(0,y,w,1.5);
    }
    pen.fillStyle="rgba(18,34,46,.38)";pen.fillRect(0,h*.82,w,h*.18);
  });
  const glasses=(far?[null]:[[1,0,false],[2,.34,false],[3,0,true],[4,.56,true]]).map((variant,index)=>{
    const glass=standard(variant?"#ffffff":"#3d6f8c",.14,.35,variant?{map:pane(...variant)}:{});
    hk.glass(index?`jardine_windows_${index}`:"jardine_windows",glass,.5,eave,bay);
    return glass;
  });
  const slats=hk.canvas(64,64,(pen,w,h)=>{
    pen.fillStyle="#191c1e";pen.fillRect(0,0,w,h);
    pen.fillStyle="#4b5154";
    for(let y=3;y<h;y+=8) pen.fillRect(0,y,w,3);
  });
  const louvre=standard("#ffffff",.8,.3,{map:slats});

  // ---- Shared geometry
  const halfW=(bay-joint)/2,halfH=(storey-joint)/2;
  const panelShape=new T.Shape();
  panelShape.moveTo(-halfW,-halfH);panelShape.lineTo(halfW,-halfH);panelShape.lineTo(halfW,halfH);panelShape.lineTo(-halfW,halfH);panelShape.closePath();
  panelShape.holes.push(new T.Path().absarc(0,0,outer,0,Math.PI*2,true));
  const panelGeometry=new T.ShapeGeometry(panelShape,round);
  // Shape geometry carries metres as its UVs; the sheet texture wants one tile a panel.
  const uv=panelGeometry.attributes.uv;
  for(let i=0;i<uv.count;i++) uv.setXY(i,(uv.getX(i)+halfW)/(2*halfW),(uv.getY(i)+halfH)/(2*halfH));
  const revealGeometry=new T.CylinderGeometry(outer,frame,recess,round,1,true).rotateX(Math.PI/2).translate(0,0,-recess/2);
  const frameGeometry=new T.RingGeometry(inner,frame,round).translate(0,0,-recess+.01);
  const paneGeometry=new T.CircleGeometry(inner,round).translate(0,0,-recess);
  const plate=new T.PlaneGeometry(1,1);
  const box=new T.BoxGeometry(1,1,1);
  const rod=new T.CylinderGeometry(1,1,1,far?8:18);
  const disc=new T.CircleGeometry(1,far?8:20);

  // The four faces: which way each looks, where its middle is, how many columns it has.
  const faces=[
    {turn:0,x:0,z:depth/2,count:columns.long,across:width},
    {turn:Math.PI,x:0,z:-depth/2,count:columns.long,across:width},
    {turn:Math.PI/2,x:width/2,z:0,count:columns.short,across:depth},
    {turn:-Math.PI/2,x:-width/2,z:0,count:columns.short,across:depth}];
  const east=faces[3];
  // A point on a face: `along` metres from its middle, `out` metres proud of it (negative is inside).
  const at=(face,along,y,out=0)=>new T.Vector3(face.x+Math.cos(face.turn)*along+Math.sin(face.turn)*out,y,face.z-Math.sin(face.turn)*along+Math.cos(face.turn)*out);
  const spot=new T.Object3D();
  function put(mesh,index,face,along,y,scaleX=1,scaleY=1,out=0){
    spot.position.copy(at(face,along,y,out));
    spot.rotation.set(0,face.turn,0);
    spot.scale.set(scaleX,scaleY,1);
    spot.updateMatrix();
    mesh.setMatrixAt(index,spot.matrix);
  }
  const instanced=(parent,name,geometry,material,count)=>{
    const mesh=new T.InstancedMesh(geometry,material,count);
    mesh.name=name;parent.add(mesh);return mesh;
  };
  function block(parent,material,w,h,d,x,y,z,turn=0){
    const mesh=new T.Mesh(box,material);
    mesh.scale.set(w,h,d);mesh.position.set(x,y+h/2,z);mesh.rotation.y=turn;
    parent.add(mesh);return mesh;
  }
  function post(parent,material,x,y,z,radius,height){
    const mesh=new T.Mesh(rod,material);
    mesh.scale.set(radius,height,radius);mesh.position.set(x,y+height/2,z);
    parent.add(mesh);return mesh;
  }
  // Flat sheets through any points, gathered by material and parent into one mesh each.
  const sheets=new Map();
  function fold(parent,material,...points){
    const key=parent.name+"/"+material.id;
    if(!sheets.has(key)) sheets.set(key,{parent,material,list:[]});
    const {list}=sheets.get(key);
    for(let i=1;i<points.length-1;i++) for(const point of [points[0],points[i],points[i+1]]) list.push(point.x,point.y,point.z);
  }

  // ---- Tower: a dark core behind a skin of separate panels, so the joints are real gaps.
  block(tower,backing,width-2*recess-.1,eave-baseHeight,depth-2*recess-.1,0,baseHeight,0);
  const perFloor=2*(columns.long+columns.short),total=perFloor*rows;
  const panels=instanced(tower,"jardine_window_panels",panelGeometry,aluminium,total);
  const reveals=instanced(tower,"jardine_window_reveals",revealGeometry,reveal,total);
  const frames=far?null:instanced(tower,"jardine_window_frames",frameGeometry,backing,total);
  const tally=glasses.map(()=>0),choice=[];
  for(let index=0;index<total-perFloor;index++){
    const pick=Math.floor(random()*glasses.length);
    choice.push(pick);tally[pick]++;
  }
  const panes=glasses.map((glass,index)=>instanced(tower,`jardine_window_glass_${index}`,paneGeometry,glass,tally[index]));
  const vents=instanced(tower,"jardine_plant_louvres",paneGeometry,louvre,perFloor);
  const filled=glasses.map(()=>0),tint=new T.Color();
  let cursor=0,glazed=0,vent=0;
  for(let row=0;row<rows;row++){
    const y=firstRow+(row+.5)*storey;
    for(const face of faces) for(let column=0;column<face.count;column++){
      const along=(column-(face.count-1)/2)*bay;
      put(panels,cursor,face,along,y);
      // No two sheets weather quite alike.
      if(!far) panels.setColorAt(cursor,tint.setScalar(.95+random()*.07));
      put(reveals,cursor,face,along,y);
      if(frames) put(frames,cursor,face,along,y);
      cursor++;
      if(row===louvred) put(vents,vent++,face,along,y);
      else{const pick=choice[glazed++];put(panes[pick],filled[pick]++,face,along,y);}
    }
  }
  // Plain panels: the strip at each corner for the full height, and the row under the windows.
  const strips=instanced(tower,"jardine_corner_panels",plate,plain,8*(rows+plainRows));
  const bands=instanced(tower,"jardine_plain_panels",plate,plain,perFloor*plainRows);
  let strip=0,band=0;
  for(let row=-plainRows;row<rows;row++){
    const y=firstRow+(row+.5)*storey;
    for(const face of faces){
      for(const side of [-1,1]) put(strips,strip++,face,side*(face.count*bay+corner)/2,y,corner-joint,storey-joint);
      if(row<0) for(let column=0;column<face.count;column++) put(bands,band++,face,(column-(face.count-1)/2)*bay,y,bay-joint,storey-joint);
    }
  }

  // ---- Crown: a plain band, then a shallow hipped roof set in from the edge with a flat top.
  block(crown,backing,width-2*recess-.1,parapet,depth-2*recess-.1,0,eave,0);
  const rimPanels=instanced(crown,"jardine_parapet_panels",plate,plain,perFloor+8);
  let rimIndex=0;
  for(const face of faces){
    for(const side of [-1,1]) put(rimPanels,rimIndex++,face,side*(face.count*bay+corner)/2,eave+parapet/2,corner-joint,parapet-joint);
    for(let column=0;column<face.count;column++) put(rimPanels,rimIndex++,face,(column-(face.count-1)/2)*bay,eave+parapet/2,bay-joint,parapet-joint);
  }
  block(crown,plain,width,.18,depth,0,eave+parapet,0);
  const edge=1.1,flat=8.5,roofBase=eave+parapet+.18,roofTop=roofBase+roofRise-.18;
  const ring=(x,z,y)=>[new T.Vector3(-x,y,z),new T.Vector3(x,y,z),new T.Vector3(x,y,-z),new T.Vector3(-x,y,-z)];
  const eaves=ring(width/2-edge,depth/2-edge,roofBase),ridge=ring(width/2-edge-flat,depth/2-edge-flat,roofTop);
  for(let side=0;side<4;side++) fold(crown,plain,eaves[side],eaves[(side+1)%4],ridge[(side+1)%4],ridge[side]);
  fold(crown,plain,...ridge);

  // ---- Base: a thick white wall, cut by portals that widen towards the ground and funnel
  // back to the glass of the lobby.
  const thick=3.0,lobbyFloor=1.2,head=baseHeight-3.4,splay=.8,pinch=.55,drop=.7;
  const lobbyGlass=standard("#3f6472",.08,.3,far?{side:T.DoubleSide}:{transparent:true,opacity:.34,depthWrite:false,side:T.DoubleSide});
  hk.glass("jardine_lobby",lobbyGlass,.3,baseHeight,2.4);
  const portals=[];
  for(const face of faces){
    const count=face.count===columns.long?3:2;
    // Piers and portals share the wall equally, with a narrower pier at each corner.
    const opening=(face.across-8.8)/(2*count-1);
    const centres=[];
    for(let index=0;index<count;index++) centres.push(-face.across/2+4.4+opening*(2*index+.5));
    const outline=new T.Shape();
    outline.moveTo(-face.across/2,0);
    for(const centre of centres){
      outline.lineTo(centre-opening/2-splay,0);outline.lineTo(centre-opening/2,head);
      outline.lineTo(centre+opening/2,head);outline.lineTo(centre+opening/2+splay,0);
    }
    outline.lineTo(face.across/2,0);outline.lineTo(face.across/2,baseHeight);outline.lineTo(-face.across/2,baseHeight);
    const wall=new T.Mesh(new T.ShapeGeometry(outline),stone);
    wall.name="jardine_base_wall";
    wall.position.set(face.x,0,face.z);wall.rotation.y=face.turn;
    base.add(wall);
    for(const centre of centres){
      for(const side of [-1,1]){
        const outerFoot=centre+side*(opening/2+splay),outerHead=centre+side*opening/2;
        fold(base,stone,at(face,outerFoot,0),at(face,outerHead,head),at(face,outerHead-side*pinch,head-drop,-thick),at(face,outerFoot-side*pinch,0,-thick));
      }
      fold(base,stone,at(face,centre-opening/2,head),at(face,centre+opening/2,head),at(face,centre+opening/2-pinch,head-drop,-thick),at(face,centre-opening/2+pinch,head-drop,-thick));
      // How wide the glass is at a given height.
      const reach=y=>opening/2-pinch+splay*(1-y/(head-drop));
      fold(base,darkGranite,at(face,centre-reach(0),0,-thick),at(face,centre+reach(0),0,-thick),at(face,centre+reach(lobbyFloor),lobbyFloor,-thick),at(face,centre-reach(lobbyFloor),lobbyFloor,-thick));
      portals.push({face,centre,opening,reach});
    }
  }
  block(base,stone,width-.2,.4,depth-.2,0,baseHeight-.4,0);
  // The tower's skin stops a hand's breadth above the base, leaving a line of shadow.
  block(base,backing,width-.5,.14,depth-.5,0,baseHeight-.02,0);
  const glaze=({face,centre,reach})=>fold(lobby,lobbyGlass,at(face,centre-reach(lobbyFloor),lobbyFloor,-thick),at(face,centre+reach(lobbyFloor),lobbyFloor,-thick),at(face,centre+reach(head-drop),head-drop,-thick),at(face,centre-reach(head-drop),head-drop,-thick));
  if(far) portals.forEach(glaze);
  else{
    // The lobby: polished floor, a green marble core with the lift halls, a mezzanine, lights.
    const marble=hk.canvas(256,256,(pen,w,h)=>{
      const vein=hk.rng(77);
      pen.fillStyle="#23463c";pen.fillRect(0,0,w,h);
      for(let i=0;i<70;i++){
        pen.strokeStyle=`rgba(${150+vein()*90},${190+vein()*60},${170+vein()*60},${.07+vein()*.16})`;
        pen.lineWidth=.6+vein()*1.6;
        pen.beginPath();
        let x=vein()*w,y=vein()*h;pen.moveTo(x,y);
        for(let k=0;k<5;k++){x+=(vein()-.4)*70;y+=(vein()-.5)*46;pen.lineTo(x,y);}
        pen.stroke();
      }
    });
    marble.wrapT=T.RepeatWrapping;marble.repeat.set(6,2);
    const green=standard("#ffffff",.22,.05,{map:marble});
    const floor=standard("#4a4d4c",.16,.1);
    const ceiling=standard("#eceae2",.8);
    const glow=standard("#fff1cf",.4,0,{emissive:"#ffd9a0",emissiveIntensity:.9});
    const inside=width-2*thick,deep=depth-2*thick;
    block(lobby,floor,inside,.12,deep,0,lobbyFloor-.12,0);
    block(lobby,ceiling,inside,.1,deep,0,baseHeight-.52,0);
    block(lobby,green,inside-17,baseHeight-lobbyFloor-.6,deep-9.5,0,lobbyFloor,0).name="jardine_marble_core";
    // Lift halls open through the long sides of the core.
    for(const side of [-1,1]) for(const x of [-7.5,0,7.5])
      block(lobby,backing,4.2,3.1,.3,x,lobbyFloor,side*(deep-9.5)/2);
    // A mezzanine gallery runs round the core behind a glass balustrade.
    const gallery=lobbyFloor+4.1;
    block(lobby,ceiling,inside-11,.35,deep-4,0,gallery-.35,0);
    const balustrade=standard("#9fc3cc",.1,.2,{transparent:true,opacity:.3,depthWrite:false});
    for(const side of [-1,1]){
      block(lobby,balustrade,inside-11,1.1,.04,0,gallery,side*(deep-4)/2);
      block(lobby,balustrade,.04,1.1,deep-4,side*(inside-11)/2,gallery,0);
    }
    block(lobby,standard("#d8d2c4",.5),5.2,1.05,1.1,0,lobbyFloor,deep/2-5.2).name="jardine_reception";
    const lights=[];
    for(let x=-inside/2+2;x<=inside/2-2;x+=2.6) for(let z=-deep/2+2;z<=deep/2-2;z+=2.6) lights.push([x,baseHeight-.53,z]);
    for(const {face,centre,opening} of portals) for(const along of [-opening/4,opening/4]){
      const point=at(face,centre+along,head-drop*.5-.04,-thick*.5);
      lights.push([point.x,point.y,point.z]);
    }
    const lamps=instanced(lobby,"jardine_downlights",disc.clone().rotateX(Math.PI/2),glow,lights.length);
    lights.forEach(([x,y,z],index)=>{
      spot.position.set(x,y,z);spot.rotation.set(0,0,0);spot.scale.setScalar(.13);spot.updateMatrix();
      lamps.setMatrixAt(index,spot.matrix);
    });
    // Glass and its steel frame at the back of each portal.
    for(const portal of portals){
      const {face,centre,reach}=portal,top=head-drop,sill=lobbyFloor;
      glaze(portal);
      const transom=lobbyFloor+3.4;
      block(lobby,steel,2*reach(transom),.1,.14,0,0,0,face.turn).position.copy(at(face,centre,transom+.05,-thick+.02));
      for(let along=-Math.floor(reach(top)/1.9)*1.9;along<=reach(top)-.2;along+=1.9)
        block(lobby,steel,.07,top-sill,.14,0,0,0,face.turn).position.copy(at(face,centre+along,(top+sill)/2,-thick+.02));
    }
  }

  // ---- Main entrance, in the middle portal of the north face: two revolving doors under a
  // steel canopy carrying the building's name, reached by eight granite risers.
  const doorway=depth/2-thick;
  if(!far){
    for(const x of [-2.25,2.25]){
      post(doors,lobbyGlass,x,lobbyFloor,doorway+.35,1.3,2.45);
      post(doors,steel,x,lobbyFloor+2.45,doorway+.35,1.42,.4);
      for(let turn=0;turn<4;turn++){
        const angle=turn*Math.PI/2+.5;
        post(doors,steel,x+Math.cos(angle)*1.3,lobbyFloor,doorway+.35+Math.sin(angle)*1.3,.045,2.45);
      }
      // A planter bowl stands at each end of the steps.
      const bowl=new T.Mesh(new T.CylinderGeometry(.95,.45,.5,20),darkGranite);
      bowl.position.set(Math.sign(x)*6.1,lobbyFloor+.25,doorway+2.1);
      const bloom=new T.Mesh(new T.SphereGeometry(.82,14,8,0,Math.PI*2,0,Math.PI/2),standard("#c8423a",.8));
      bloom.position.set(Math.sign(x)*6.1,lobbyFloor+.45,doorway+2.1);bloom.scale.y=.45;
      doors.add(bowl,bloom);
    }
    // A pair of glazed doors in steel frames flanks the revolving doors.
    for(const x of [-4.55,0,4.55]){
      for(const edge of [-.62,.62]) block(doors,steel,.06,2.3,.08,x+edge,lobbyFloor,doorway+.05);
      block(doors,steel,1.3,.07,.08,x,lobbyFloor+2.3,doorway+.05);
      block(doors,steel,.05,.9,.05,x-.2,lobbyFloor+.75,doorway+.12);
    }
    hk.lettering(doors,"Jardine House",1.9,.24,-2.25,lobbyFloor+2.65,doorway+1.78,0,"#eef1f1","Helvetica, Arial");
    hk.lettering(doors,"1 CONNAUGHT PLACE",1.5,.13,5.1,lobbyFloor+1.75,doorway+.06,0,"#e8ecec","Helvetica, Arial");
    // A steel handrail follows the steps at each end.
    const up=new T.Vector3(0,1,0);
    for(const side of [-1,1]){
      const high=new T.Vector3(side*5.0,lobbyFloor+.92,doorway+1.9),low=new T.Vector3(side*5.0,.92,doorway+1.9+2.72);
      const rail=new T.Mesh(rod,steel),run=low.clone().sub(high);
      rail.scale.set(.028,run.length(),.028);
      rail.position.copy(high).add(low).multiplyScalar(.5);
      rail.quaternion.setFromUnitVectors(up,run.clone().normalize());
      doors.add(rail);
      post(doors,steel,high.x,lobbyFloor,high.z,.025,.92);
      post(doors,steel,low.x,0,low.z,.025,.92);
    }
  }
  block(doors,granite,10.4,lobbyFloor,1.9,0,0,doorway+.95);
  const risers=8,tread=.34;
  for(let step=0;step<risers;step++)
    block(doors,granite,10.4,lobbyFloor/risers,tread*(risers-step),0,step*lobbyFloor/risers,doorway+1.9+tread*(risers-step)/2);

  // ---- Plaza. Positions are from OpenStreetMap, turned into this model's frame.
  block(plaza,granite,width+7,.16,depth+7,0,-.16,0);
  block(plaza,granite,46,.16,26,-9,-.16,depth/2+14.5);

  // Henry Moore, Double Oval (1966), bronze, about 5.5 m long: two thick rings with oval
  // openings, one behind the other, on a stepped plinth in a shallow pool north-east of the
  // entrance. Shaped from two photographs of its south side; the far side is not verified.
  function ringForm(across,tall,girth,swell,lean,deep,segments=far?28:60,sides=far?12:28){
    const points=[],indices=[];
    for(let i=0;i<=segments;i++){
      const turn=i/segments*Math.PI*2;
      const radius=girth*(1+swell*Math.sin(turn-lean));
      const cx=Math.cos(turn)*across,cy=Math.sin(turn)*tall;
      const nx=Math.cos(turn)*tall,ny=Math.sin(turn)*across,length=Math.hypot(nx,ny);
      for(let j=0;j<=sides;j++){
        const around=j/sides*Math.PI*2;
        const out=Math.cos(around)*radius,side=Math.sin(around)*radius*deep;
        points.push(cx+nx/length*out,cy+ny/length*out,side);
      }
    }
    for(let i=0;i<segments;i++) for(let j=0;j<sides;j++){
      const a=i*(sides+1)+j,b=a+sides+1;
      indices.push(a,b,a+1,b,b+1,a+1);
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.Float32BufferAttribute(points,3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
  }
  art.position.set(-16.5,0,30.4);
  block(art,darkGranite,14.6,.45,9.2,0,0,0);
  block(art,water,13.8,.06,8.4,0,.43,0);
  block(art,bronze,8.2,.28,4.4,0,.46,0);
  block(art,bronze,6.6,.34,3.3,0,.74,0);
  const front=new T.Mesh(ringForm(2.05,1.3,.43,.34,.55,2.0),polished);
  front.name="jardine_double_oval_front";
  front.position.set(-.7,2.5,.85);front.rotation.set(-.2,.12,-.2);
  const rear=new T.Mesh(ringForm(1.8,1.55,.5,.3,.25,1.9),polished);
  rear.name="jardine_double_oval_rear";
  rear.position.set(1.0,2.8,-.75);rear.rotation.set(.1,-.14,.12);
  art.add(front,rear);
  block(art,polished,3.3,.8,1.55,-.9,1.03,.85);
  block(art,polished,3.0,.8,1.55,1.05,1.03,-.75);

  // East of the tower: three flagpoles on granite blocks in a row beside the face, and a
  // raised planter of dark granite with clipped trees and a hedge. Read off a photograph of
  // the east side; distances are estimates.
  const cloth=["#c8322c","#c8322c","#6b5a78"].map(color=>standard(color,.85,0,{side:T.DoubleSide}));
  const flagGeometry=new T.PlaneGeometry(2.6,1.7,10,1);
  const wave=flagGeometry.attributes.position;
  for(let i=0;i<wave.count;i++) wave.setZ(i,Math.sin(wave.getX(i)*2.4)*.12);
  flagGeometry.computeVertexNormals();
  [-6.5,0,6.5].forEach((along,index)=>{
    const foot=at(east,along,0,7.2);
    block(plaza,granite,.9,.5,.9,foot.x,0,foot.z);
    post(plaza,steel,foot.x,.5,foot.z,.085,15).name="jardine_flagpole";
    if(far) return;
    const flag=new T.Mesh(flagGeometry,cloth[index]);
    flag.position.set(foot.x,14.3,foot.z+1.35);flag.rotation.y=-Math.PI/2;
    plaza.add(flag);
  });
  const leaf=standard("#3f6a34",.9),bark=standard("#5a4632",.9),hedge=standard("#35592c",.92);
  const crownGeometry=new T.IcosahedronGeometry(1,far?1:2);
  function clippedTree(x,z,size){
    post(plaza,bark,x,.7,z,.16,size*.9);
    const top=new T.Mesh(crownGeometry,leaf);
    top.scale.set(size,size*.95,size);top.position.set(x,.7+size*1.55,z);
    plaza.add(top);
  }
  const bed=at(east,5.5,0,15);
  block(plaza,darkGranite,5.2,.7,13.5,bed.x,0,bed.z);
  block(plaza,hedge,4.4,.45,12.6,bed.x,.7,bed.z);
  clippedTree(bed.x,bed.z-3.6,2.1);clippedTree(bed.x,bed.z+3.4,1.8);

  // Tall trees shade the north side of the pool, and a row of dark bowls with clipped
  // shrubs stands along its west edge. Seen in photographs of the sculpture; placed by eye.
  const canopy=standard("#355c2e",.92);
  function shadeTree(x,z,height,spread){
    post(plaza,bark,x,0,z,.28,height*.5);
    const grow=hk.rng(Math.round(x*31+z*17));
    for(let i=0;i<(far?3:7);i++){
      const blob=new T.Mesh(crownGeometry,i%2?leaf:canopy);
      const angle=i*2.4,reach=spread*(.15+grow()*.5);
      blob.scale.set(spread*(.5+grow()*.25),spread*(.38+grow()*.18),spread*(.5+grow()*.25));
      blob.position.set(x+Math.cos(angle)*reach,height*(.62+grow()*.3),z+Math.sin(angle)*reach);
      plaza.add(blob);
    }
  }
  shadeTree(-22.5,37.2,11,5.2);shadeTree(-14.8,37.8,12.5,5.8);shadeTree(-8.2,36.9,10.5,4.8);
  for(const z of [27.2,29.3,31.4,33.5]){
    const bowl=new T.Mesh(new T.CylinderGeometry(.62,.34,.42,far?10:18),darkGranite);
    bowl.position.set(-8.4,.21,z);
    const shrub=new T.Mesh(crownGeometry,hedge);
    shrub.scale.set(.6,.42,.6);shrub.position.set(-8.4,.62,z);
    plaza.add(bowl,shrub);
  }
  if(!far){
    const bin=at(east,-1.3,0,12.2);
    post(plaza,steel,bin.x,0,bin.z,.24,.85).name="jardine_litter_bin";
  }

  // Bus stops on Connaught Road Central, south of the tower, where the map records them.
  // The stop is a tall pole with a flag sign and a route panel, as in a street photograph.
  const stopFlag=standard("#6c4a93",.6),routes=standard("#e8c53a",.6);
  for(const x of [-37.9,-26,-11.8,-.1,6.2]){
    post(plaza,darkGranite,x,0,-23.6,.05,3.1);
    block(plaza,stopFlag,.62,.42,.05,x+.36,2.64,-23.6);
    block(plaza,routes,.5,.9,.05,x+.3,1.45,-23.6);
  }

  for(const {parent,material,list} of sheets.values()){
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.Float32BufferAttribute(list,3));
    geometry.computeVertexNormals();
    const mesh=new T.Mesh(geometry,material);
    mesh.name=parent.name+"_sheets";
    parent.add(mesh);
  }

  // ---- Cameras for the viewer.
  root.userData.detailViews={
    entrance:{target:[0,4.6,depth/2-1],theta:.24,phi:1.5,distance:30,fieldOfView:58},
    lobby:{target:[0,3.4,depth/2-thick],theta:-.32,phi:1.52,distance:15,fieldOfView:60},
    windows:{target:[width/2-6,firstRow+storey*4,depth/2],theta:.55,phi:1.36,distance:24,fieldOfView:44},
    plant:{target:[0,firstRow+storey*(louvred+.5),depth/2],theta:.3,phi:1.5,distance:60,fieldOfView:40},
    crown:{target:[0,eave-4,0],theta:.62,phi:1.12,span:44,frameWidth:78},
    portals:{target:[-width/2,baseHeight*.45,2],theta:-1.25,phi:1.5,distance:38,fieldOfView:56},
    sculpture:{target:[-16.5,2.4,30.4],theta:3.5,phi:1.42,distance:15,fieldOfView:48},
    south:{target:[0,90,0],theta:Math.PI,phi:1.5,span:196,frameWidth:70}
  };
  hk.finish();
  return root;
};
