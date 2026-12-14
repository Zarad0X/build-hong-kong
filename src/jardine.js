// 怡和大廈 · Jardine House (1973), 1 Connaught Place, Central.
//
// What each number rests on is listed in studio/landmarks/jardine.md. In short:
// - 1,748 round windows, of which 1,710 are glazed (owner's and tourism-board figures).
//   1,748 = 38 x 46 and 1,710 = 38 x 45: 38 windows a floor on 46 floors, one floor louvred.
// - 12 columns on the long sides, counted in photographs; 7 on the short sides follows from 38.
// - 46 rows counted in a photograph of the whole south face; the louvred row is the 31st from the top.
// - 178.54 m and 52 storeys (Wikidata, Hongkong Land): 3.43 m a storey.
// - Windows about 2 m across with a 1.8 m inner frame (press reports); each sits in a square panel.
// Module width, corner strips, the split of the lowest 17 m, and the number and exact shape of
// the base piers are scaled from photographs and are estimates.
//
// Local +Z is the north face on Connaught Place, where the main entrance is. +X runs along the
// long side. Units are metres; the origin is on the ground at the centre of the tower.
window.buildJardine=detail=>{
  const T=window.THREE,map=detail==="map",root=new T.Group();
  const hk=window.makeHKFinishes(root,detail);
  const group=name=>{const part=new T.Group();part.name=name;root.add(part);return part;};
  const tower=group("jardine_tower"),base=group("jardine_base"),crown=group("jardine_crown");
  const plaza=group("jardine_plaza"),art=group("jardine_double_oval"),walkway=group("jardine_walkway");

  const bay=3.8,storey=178.54/52,columns={long:12,short:7},corner=2.0;
  const width=columns.long*bay+2*corner,depth=columns.short*bay+2*corner;
  const rows=46,louvred=rows-31,plainRows=2;
  // Above the top windows: a band of plain panels, then a low roof that slopes in from every side.
  const parapet=2.0,roofRise=3.0,crownHeight=parapet+roofRise,baseHeight=178.54-crownHeight-(rows+plainRows)*storey;
  const firstRow=baseHeight+plainRows*storey,eave=firstRow+rows*storey;
  const joint=.045,recess=.38,outer=1.0,frame=.95,inner=.9;
  const round=map?14:44;

  // ---- Materials
  const aluminium=new T.MeshStandardMaterial({color:"#c6cacb",roughness:.48,metalness:.55});
  const reveal=new T.MeshStandardMaterial({color:"#aeb3b5",roughness:.42,metalness:.6,side:T.DoubleSide});
  const backing=new T.MeshStandardMaterial({color:"#2b3033",roughness:.9});
  const glass=new T.MeshStandardMaterial({color:"#3d6f8c",roughness:.14,metalness:.35});
  const lobbyGlass=new T.MeshStandardMaterial({color:"#35525c",roughness:.1,metalness:.3});
  const stone=new T.MeshStandardMaterial({color:"#d9dbd8",roughness:.7});
  const granite=new T.MeshStandardMaterial({color:"#8b8f90",roughness:.85});
  const steel=new T.MeshStandardMaterial({color:"#b9bec1",roughness:.28,metalness:.85});
  const water=new T.MeshStandardMaterial({color:"#1d3f52",roughness:.12,metalness:.2});
  const bronze=new T.MeshStandardMaterial({color:"#8a5a2e",roughness:.45,metalness:.7});
  hk.satin(aluminium,.2);
  hk.glass("jardine_windows",glass,.62,eave,bay);
  hk.glass("jardine_lobby",lobbyGlass,.4,baseHeight,2.4);
  // Louvres fill the round openings of the plant floor.
  const slats=hk.canvas(64,64,(pen,w,h)=>{
    pen.fillStyle="#191c1e";pen.fillRect(0,0,w,h);
    pen.fillStyle="#4b5154";
    for(let y=3;y<h;y+=8) pen.fillRect(0,y,w,3);
  });
  const louvre=new T.MeshStandardMaterial({map:slats,roughness:.8,metalness:.3});

  // ---- Shared geometry
  const panelShape=new T.Shape();
  const halfW=(bay-joint)/2,halfH=(storey-joint)/2;
  panelShape.moveTo(-halfW,-halfH);panelShape.lineTo(halfW,-halfH);panelShape.lineTo(halfW,halfH);panelShape.lineTo(-halfW,halfH);panelShape.closePath();
  panelShape.holes.push(new T.Path().absarc(0,0,outer,0,Math.PI*2,true));
  const panelGeometry=new T.ShapeGeometry(panelShape,round/4);
  const revealGeometry=new T.CylinderGeometry(outer,frame,recess,round,1,true).rotateX(Math.PI/2).translate(0,0,-recess/2);
  // The dark gasket and inner frame between the dished aluminium and the glass.
  const frameGeometry=new T.RingGeometry(inner,frame,round).translate(0,0,-recess+.01);
  const paneGeometry=new T.CircleGeometry(inner,round).translate(0,0,-recess);
  const plate=new T.PlaneGeometry(1,1);
  const box=new T.BoxGeometry(1,1,1);

  // The four faces: which way each looks, where its middle is, how many columns it has.
  const faces=[
    {turn:0,x:0,z:depth/2,count:columns.long},
    {turn:Math.PI,x:0,z:-depth/2,count:columns.long},
    {turn:Math.PI/2,x:width/2,z:0,count:columns.short},
    {turn:-Math.PI/2,x:-width/2,z:0,count:columns.short}];
  const spot=new T.Object3D();
  // Places instance `index` on a face, `along` metres from its middle and `out` metres proud of it.
  function put(mesh,index,face,along,y,scaleX=1,scaleY=1,out=0){
    spot.position.set(face.x+Math.cos(face.turn)*along+Math.sin(face.turn)*out,y,face.z-Math.sin(face.turn)*along+Math.cos(face.turn)*out);
    spot.rotation.set(0,face.turn,0);
    spot.scale.set(scaleX,scaleY,1);
    spot.updateMatrix();
    mesh.setMatrixAt(index,spot.matrix);
  }
  const instanced=(parent,name,geometry,material,count)=>{
    const mesh=new T.InstancedMesh(geometry,material,count);
    mesh.name=name;parent.add(mesh);return mesh;
  };

  // ---- Tower: a dark core behind a skin of separate panels, so the joints are real gaps.
  const core=new T.Mesh(box,backing);
  core.scale.set(width-2*recess-.1,eave-baseHeight,depth-2*recess-.1);
  core.position.y=(eave+baseHeight)/2;
  tower.add(core);

  const perFloor=2*(columns.long+columns.short),total=perFloor*rows;
  const panels=instanced(tower,"jardine_window_panels",panelGeometry,aluminium,total);
  const reveals=instanced(tower,"jardine_window_reveals",revealGeometry,reveal,total);
  const frames=map?null:instanced(tower,"jardine_window_frames",frameGeometry,backing,total);
  const panes=instanced(tower,"jardine_window_glass",paneGeometry,glass,total-perFloor);
  const vents=instanced(tower,"jardine_plant_louvres",paneGeometry,louvre,perFloor);
  let cursor=0,pane=0,vent=0;
  for(let row=0;row<rows;row++){
    const y=firstRow+(row+.5)*storey;
    for(const face of faces) for(let column=0;column<face.count;column++){
      const along=(column-(face.count-1)/2)*bay;
      put(panels,cursor,face,along,y);
      put(reveals,cursor,face,along,y);
      if(frames) put(frames,cursor,face,along,y);
      cursor++;
      if(row===louvred) put(vents,vent++,face,along,y);
      else put(panes,pane++,face,along,y);
    }
  }
  // Plain panels: the strip at each corner for the full height, and the two rows under the windows.
  const strips=instanced(tower,"jardine_corner_panels",plate,aluminium,8*(rows+plainRows));
  const bands=instanced(tower,"jardine_plain_panels",plate,aluminium,perFloor*plainRows);
  let strip=0,band=0;
  for(let row=-plainRows;row<rows;row++){
    const y=firstRow+(row+.5)*storey;
    for(const face of faces){
      for(const side of [-1,1]) put(strips,strip++,face,side*(face.count*bay+corner)/2,y,corner-joint,storey-joint);
      if(row<0) for(let column=0;column<face.count;column++) put(bands,band++,face,(column-(face.count-1)/2)*bay,y,bay-joint,storey-joint);
    }
  }

  // ---- Crown: a plain band, then a shallow hipped roof set in from the edge with a flat top.
  const rim=new T.Mesh(box,backing);
  rim.scale.set(width-2*recess-.1,parapet,depth-2*recess-.1);rim.position.y=eave+parapet/2;
  crown.add(rim);
  const rimPanels=instanced(crown,"jardine_parapet_panels",plate,aluminium,perFloor+8);
  let rimIndex=0;
  for(const face of faces){
    for(const side of [-1,1]) put(rimPanels,rimIndex++,face,side*(face.count*bay+corner)/2,eave+parapet/2,corner-joint,parapet-joint);
    for(let column=0;column<face.count;column++) put(rimPanels,rimIndex++,face,(column-(face.count-1)/2)*bay,eave+parapet/2,bay-joint,parapet-joint);
  }
  const ledge=new T.Mesh(box,aluminium);
  ledge.scale.set(width,.18,depth);ledge.position.y=eave+parapet+.09;
  crown.add(ledge);
  const edge=1.1,flat=8.5,roofBase=eave+parapet+.18;
  const a=[width/2-edge,depth/2-edge],b=[width/2-edge-flat,depth/2-edge-flat];
  const ring=([x,z],y)=>[[-x,y,z],[x,y,z],[x,y,-z],[-x,y,-z]];
  const low=ring(a,roofBase),high=ring(b,roofBase+roofRise-.18);
  const vertices=[],push=(...points)=>{for(const point of points) vertices.push(...point);};
  for(let side=0;side<4;side++){
    const next=(side+1)%4;
    push(low[side],low[next],high[next],low[side],high[next],high[side]);
  }
  push(high[0],high[1],high[2],high[0],high[2],high[3]);
  const cap=new T.BufferGeometry();
  cap.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
  cap.computeVertexNormals();
  const capMesh=new T.Mesh(cap,aluminium);
  capMesh.name="jardine_hipped_roof";
  crown.add(capMesh);

  // ---- Base: the tower stands on white piers that narrow towards the ground, with the
  // glazed lobby set back behind them.
  const setback=3.4,lobbyFloor=1.2;
  const underside=new T.Mesh(box,stone);
  underside.scale.set(width,.5,depth);underside.position.y=baseHeight-.25;
  base.add(underside);
  const lobby=new T.Mesh(box,lobbyGlass);
  lobby.name="jardine_lobby_glazing";
  lobby.scale.set(width-2*setback,baseHeight-lobbyFloor-.5,depth-2*setback);
  lobby.position.y=lobbyFloor+(baseHeight-lobbyFloor-.5)/2;
  base.add(lobby);
  const podium=new T.Mesh(box,granite);
  podium.name="jardine_lobby_floor";
  podium.scale.set(width-2*setback+1.2,lobbyFloor,depth-2*setback+1.2);podium.position.y=lobbyFloor/2;
  base.add(podium);
  const pierShape=new T.Shape();
  const top=2.9,foot=.55;
  pierShape.moveTo(-foot,0);pierShape.lineTo(foot,0);pierShape.lineTo(top,baseHeight-.5);pierShape.lineTo(-top,baseHeight-.5);pierShape.closePath();
  const pierGeometry=new T.ExtrudeGeometry(pierShape,{depth:1.3,bevelEnabled:false}).translate(0,0,-1.3);
  const pierSpots=[];
  for(const face of faces){
    const span=face.count*bay,bays=face.count===columns.long?3:2;
    for(let index=0;index<=bays;index++) pierSpots.push([face,-span/2+index*span/bays]);
  }
  const piers=instanced(base,"jardine_piers",pierGeometry,stone,pierSpots.length);
  pierSpots.forEach(([face,along],index)=>put(piers,index,face,along,0));

  // The main entrance is in the middle of the north face: two doors, reached by eight granite risers.
  if(!map){
    const doors=group("jardine_entrance");
    const doorway=depth/2-setback;
    for(const x of [-4.1,4.1]){
      const drum=new T.Mesh(new T.CylinderGeometry(1.35,1.35,2.5,28),lobbyGlass);
      drum.position.set(x,lobbyFloor+1.25,doorway);
      const canopy=new T.Mesh(new T.CylinderGeometry(1.5,1.5,.42,28),steel);
      canopy.position.set(x,lobbyFloor+2.71,doorway);
      doors.add(drum,canopy);
    }
    hk.lettering(doors,"Jardine House",2.2,.3,-4.1,lobbyFloor+2.71,doorway+1.52,0,"#e9ecec","Helvetica, Arial");
    const risers=8,tread=.34;
    for(let step=0;step<risers;step++){
      const tier=new T.Mesh(box,granite);
      tier.scale.set(14.6,lobbyFloor/risers,tread*(risers-step));
      tier.position.set(0,(step+.5)*lobbyFloor/risers,doorway+2.2+tread*(risers-step)/2);
      doors.add(tier);
    }
  }

  // ---- Plaza. Positions are from OpenStreetMap, turned into this model's frame.
  const paving=new T.Mesh(box,granite);
  paving.scale.set(54.5,.16,35.2);paving.position.y=-.08;
  plaza.add(paving);
  const forecourt=new T.Mesh(box,granite);
  forecourt.scale.set(44,.16,24);forecourt.position.set(-9,-.08,depth/2+14);
  plaza.add(forecourt);

  // Henry Moore, Double Oval (1966), bronze, about 5.5 m long: two thick rings with oval
  // openings, one behind the other, on a stepped plinth in a shallow pool north-east of the
  // entrance. Shaped from two photographs of its south side; the far side is not verified.
  function ringForm(across,tall,girth,swell,lean,deep,segments=map?20:56,sides=map?10:26){
    const points=[],indices=[];
    for(let i=0;i<=segments;i++){
      const turn=i/segments*Math.PI*2;
      // Thickest over the crown of the ring, slimmer where it meets the ground.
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
  const polished=new T.MeshStandardMaterial({color:"#c39050",roughness:.34,metalness:.8});
  const kerb=new T.MeshStandardMaterial({color:"#232628",roughness:.5});
  hk.satin(polished,.34);
  art.position.set(-16.5,0,30.4);
  const rimStone=new T.Mesh(box,kerb);
  rimStone.scale.set(14.6,.45,9.2);rimStone.position.y=.225;
  const pool=new T.Mesh(box,water);
  pool.scale.set(13.8,.06,8.4);pool.position.y=.46;
  const lower=new T.Mesh(box,bronze);
  lower.scale.set(8.2,.28,4.4);lower.position.y=.6;
  const upper=new T.Mesh(box,bronze);
  upper.scale.set(6.6,.34,3.3);upper.position.y=.91;
  art.add(rimStone,pool,lower,upper);
  const front=new T.Mesh(ringForm(2.05,1.3,.43,.34,.55,2.0),polished);
  front.name="jardine_double_oval_front";
  front.position.set(-.7,1.08+1.42,.85);front.rotation.set(-.2,.12,-.2);
  const rear=new T.Mesh(ringForm(1.8,1.55,.5,.3,.25,1.9),polished);
  rear.name="jardine_double_oval_rear";
  rear.position.set(1.0,1.08+1.72,-.75);rear.rotation.set(.1,-.14,.12);
  // Each ring is cut flat where it stands: a block foot carries it into the plinth.
  for(const [ring,x,z,w] of [[front,-.9,.85,3.3],[rear,1.05,-.75,3.0]]){
    const foot=new T.Mesh(box,polished);
    foot.scale.set(w,.8,1.55);foot.position.set(x,1.08+.35,z);
    art.add(ring,foot);
  }

  // Three flagpoles stand in a row beside the east face. Their place is read off photographs.
  for(const z of [-5.2,0,5.2]){
    const pole=new T.Mesh(new T.CylinderGeometry(.09,.13,13.5,10),steel);
    pole.name="jardine_flagpole";
    pole.position.set(-(width/2+8.5),6.75,z);
    plaza.add(pole);
  }
  // Bus stops along Connaught Road Central on the south side.
  for(const x of [-37.9,-26,-11.8,-.1,6.2]){
    const post=new T.Mesh(new T.CylinderGeometry(.05,.05,2.7,8),steel);
    post.position.set(x,1.35,-23.6);
    const sign=new T.Mesh(box,new T.MeshStandardMaterial({color:"#c7352e",roughness:.6}));
    sign.scale.set(.5,.62,.05);sign.position.set(x,2.45,-23.6);
    plaza.add(post,sign);
  }

  // The Central Elevated Walkway passes west of the tower and bridges to its west entrance,
  // with stairs down to the plaza and to Connaught Road. Routes are from OpenStreetMap;
  // the deck level, width and roof are estimates from photographs.
  const deck=5.6,span=4.6;
  const roofing=new T.MeshStandardMaterial({color:"#d5d8d6",roughness:.6});
  const railGlass=new T.MeshStandardMaterial({color:"#7fa3ad",roughness:.2,metalness:.2,transparent:true,opacity:.42});
  function bridge(x0,z0,x1,z1){
    const length=Math.hypot(x1-x0,z1-z0),turn=Math.atan2(x1-x0,z1-z0);
    const run=new T.Group();
    run.position.set((x0+x1)/2,0,(z0+z1)/2);run.rotation.y=turn;
    const floor=new T.Mesh(box,stone);floor.scale.set(span,.5,length);floor.position.y=deck-.25;
    const roof=new T.Mesh(box,roofing);roof.scale.set(span+.5,.22,length);roof.position.y=deck+3.05;
    run.add(floor,roof);
    for(const side of [-1,1]){
      const rail=new T.Mesh(box,railGlass);rail.scale.set(.05,1.15,length);rail.position.set(side*span/2,deck+.58,0);
      run.add(rail);
    }
    for(let along=-length/2+2;along<=length/2-1.5;along+=9){
      const column=new T.Mesh(box,stone);column.scale.set(.7,deck-.5,.7);column.position.set(0,(deck-.5)/2,along);
      run.add(column);
      if(map) continue;
      for(const side of [-1,1]){
        const post=new T.Mesh(box,steel);post.scale.set(.12,3,.12);post.position.set(side*span/2,deck+1.5,along);
        run.add(post);
      }
    }
    walkway.add(run);
  }
  function stair(x0,z0,x1,z1){
    const steps=map?8:22,length=Math.hypot(x1-x0,z1-z0),turn=Math.atan2(x1-x0,z1-z0);
    for(let step=0;step<steps;step++){
      const tread=new T.Mesh(box,stone),t=(step+.5)/steps;
      tread.scale.set(2.6,deck*(1-t),length/steps+.02);
      tread.position.set(x0+(x1-x0)*t,deck*(1-t)/2,z0+(z1-z0)*t);
      tread.rotation.y=turn;
      walkway.add(tread);
    }
  }
  bridge(42,-34,42,46);
  bridge(width/2-setback+2.2,-7.4,39.7,-7.4);
  bridge(44.3,9.3,60,9.3);
  stair(41.8,20.5,32,20.9);
  stair(39.6,-22,22.4,-23.1);

  // ---- Cameras for the viewer.
  root.userData.detailViews={
    entrance:{target:[0,5.5,depth/2-1],theta:.22,phi:1.5,distance:34,fieldOfView:58},
    windows:{target:[width/2-6,firstRow+storey*4,depth/2],theta:.55,phi:1.36,distance:26,fieldOfView:44},
    plant:{target:[0,firstRow+storey*(louvred+.5),depth/2],theta:.3,phi:1.5,distance:60,fieldOfView:40},
    crown:{target:[0,eave-4,0],theta:.62,phi:1.12,span:44,frameWidth:78},
    piers:{target:[width/2,baseHeight*.55,depth/2],theta:.85,phi:1.52,distance:40,fieldOfView:55},
    sculpture:{target:[-16.5,2.4,30.4],theta:3.5,phi:1.42,distance:15,fieldOfView:48},
    walkway:{target:[40,deck,-4],theta:1.25,phi:1.2,distance:62,fieldOfView:50},
    south:{target:[0,90,0],theta:Math.PI,phi:1.5,span:196,frameWidth:70}
  };
  hk.finish();
  return root;
};
