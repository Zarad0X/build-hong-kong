// 港青酒店 · The Salisbury – YMCA of Hong Kong
//
// A starter, not a model: a plain block with windows, a parapet and a patch of paving, so
// that the landmark appears on the map and in the viewer from the first minute. Replace
// every dimension and shape with the real building. State where each number comes from.
//
// Conventions every generator follows:
// - Units are metres. Before the heading in landmark.json is applied, +X is east, +Y is up
//   and +Z is south. The origin sits on the ground at the centre of the footprint.
// - Put the main front on +Z. The heading in landmark.json then says which way the back
//   (-Z) points, and the front faces heading + 180.  `npm run inspect` prints both.
// - `detail` says which of three models to build. "map" is the distant one, one of dozens on
//   screen: keep it light. "mapExterior" replaces it when the map comes close, and undefined is
//   the single-model viewer: both carry every part and the surface finishes, and must look alike.
// - Dirt, water runs, repairs and the dusk of covered ways come from HK_PROPS.weather, close up
//   only (docs/props.md). How much of it is a fact about this building: follow the photographs.
// - Finishes (stone coursing, roof tiles, weathered plaster, reflective glass, brushed metal)
//   come from makeHKFinishes and only take effect in the two close models. Register glass under
//   the same name in all three.
// - Triangles go to the silhouette and the main forms; realism on the big surfaces comes from
//   texture, colour variation, weathering and roughness. A part under 0.3 m gets a few
//   segments or a texture, not a fine sphere: npm test counts them (docs/realism.md).
// - Give every top-level group a name. `npm run inspect -- ymca-salisbury` lists them, and any name
//   listed under `scenery` in landmark.json is drawn on the map but is not clickable.
// - Reuse geometries and materials. On the map, meshes that share both are merged into one
//   draw call; repeated parts belong in an InstancedMesh.
// - Textures are painted in code on a canvas. Do not load image files.
// - This file sits in src/landmarks/ymca-salisbury/ and is fetched before the distant model is built. Put
//   anything only the close models use (big data tables, interiors, statues) in a separate script
//   in src/landmarks/ymca-salisbury/close/, so the map does not download it. Scripts refer to each other
//   only when called (window.name), never while loading.
window.buildYmcaSalisbury=detail=>{
  const T=window.THREE,map=detail==="map",root=new T.Group();
  const hk=window.makeHKFinishes(root,detail);
  const group=name=>{const part=new T.Group();part.name=name;root.add(part);return part;};
  const body=group("ymca-salisbury_body"),openings=group("ymca-salisbury_openings"),roof=group("ymca-salisbury_roof"),ground=group("ymca-salisbury_ground");

  // Placeholder dimensions. Measured, scaled from a drawing, or estimated from photographs?
  const size={width:24,depth:14,storey:3.4,storeys:5,parapet:1.1,apron:1.5};
  const height=size.storey*size.storeys;

  const box=new T.BoxGeometry(1,1,1);
  const wall=new T.MeshStandardMaterial({color:"#c2c8c6",roughness:.86});
  const glass=new T.MeshStandardMaterial({color:"#27404f",roughness:.22,metalness:.15});
  const paving=new T.MeshStandardMaterial({color:"#8f9697",roughness:.95});
  // Close up these become coursed stone and reflective glass; from afar they stay flat colours.
  hk.masonry(wall,1.2,.6,2);
  hk.masonry(paving,.6,.3,1);
  hk.glass("ymca-salisbury_windows",glass,.5,height,size.width/8);
  // x and z are the centre of the block, y is its underside.
  function block(parent,material,width,tall,depth,x,y,z){
    const mesh=new T.Mesh(box,material);
    mesh.scale.set(width,tall,depth);
    mesh.position.set(x,y+tall/2,z);
    mesh.castShadow=mesh.receiveShadow=true;
    parent.add(mesh);
    return mesh;
  }

  // Keep the ground piece close to the building. On the map it covers the real streets,
  // and anything clickable also clears the grey city blocks within 6 m of it.
  block(ground,paving,size.width+2*size.apron,.2,size.depth+2*size.apron,0,-.2,0);
  block(body,wall,size.width,height,size.depth,0,0,0);
  for(const side of [-1,1]){
    block(roof,wall,size.width,size.parapet,.3,0,height,side*(size.depth/2-.15));
    block(roof,wall,.3,size.parapet,size.depth,side*(size.width/2-.15),height,0);
  }

  // One InstancedMesh for every window on the two long sides.
  const bays=8,pane={width:1.7,tall:1.9,sill:1.0};
  const windows=new T.InstancedMesh(box,glass,bays*size.storeys*2);
  windows.name="ymca-salisbury_windows";
  const place=new T.Object3D();
  let index=0;
  for(const side of [-1,1]) for(let storey=0;storey<size.storeys;storey++) for(let bay=0;bay<bays;bay++){
    place.position.set((bay+.5)*size.width/bays-size.width/2,storey*size.storey+pane.sill+pane.tall/2,side*(size.depth/2+.02));
    place.scale.set(pane.width,pane.tall,.08);
    place.updateMatrix();
    windows.setMatrixAt(index++,place.matrix);
  }
  openings.add(windows);

  // Entrances, signs, interiors behind glass and street-level detail belong in the two
  // close models. Leave them out only of the distant one.
  if(!map) block(openings,glass,2.4,2.6,.1,0,0,size.depth/2+.03).name="ymca-salisbury_entrance";

  // Cameras for the viewer buttons listed under `views` in landmark.json.
  // - target is the point looked at, [x, y, z] in metres.
  // - theta is where the camera stands around it: 0 is on the +Z side looking back at the
  //   front, 1.57 is on the +X side, 3.14 behind. phi is the tilt: 0 looks straight down,
  //   1.57 is level with the target.
  // - A view with `distance` is a perspective shot from that many metres with `fieldOfView`
  //   in degrees. One with `span` and `frameWidth` is orthographic: the picture shows at
  //   least `span` metres top to bottom and `frameWidth` metres side to side.
  // "orbit" needs no entry: it frames the whole model.
  root.userData.detailViews={
    street:{target:[0,height*.42,size.depth/2],theta:.38,phi:1.5,distance:40,fieldOfView:52},
    roof:{target:[0,height,0],theta:.7,phi:.6,span:height*2.4,frameWidth:size.width*1.7}
  };
  hk.finish();
  // Over the finishes, last of all: it reads the ledges off the finished model.
  if(!map){
    const aged=window.HK_PROPS.weather({hk});
    aged(wall,"plaster");aged(paving,"shade");aged(glass,"shade");
    aged.finish(root);
  }
  return root;
};
