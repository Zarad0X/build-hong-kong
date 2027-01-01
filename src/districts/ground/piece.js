// A piece of a street area's ground round one landmark, for the viewer that shows it alone. A landmark inside an area
// lays no ground of its own, because on the map the area does; "streets" in landmark.json names that area, and the
// loader calls this for the viewer only. Ground alone: bridges, podiums, blocks, trees and sunken ramps have other scripts.
window.layStreetPiece=function(place,model){
  const T=window.THREE,area=window.HK_STREETS.find(s=>s.id===place.streets),[lng,lat]=area.coordinates,aside="studio_only_road_extension";
  // The landmark where it stands in the area, as on the map.
  const stand=new T.Group(),box=new T.Box3(),size=new T.Vector3(),away=model.parent;
  stand.position.set((place.coordinates[0]-lng)*111195*Math.cos(lat*Math.PI/180),0,(lat-place.coordinates[1])*111195);stand.rotation.y=-T.MathUtils.degToRad(place.heading);
  stand.add(model);stand.updateMatrixWorld(true);
  model.traverseVisible(o=>{if(o.isMesh&&o.name!==aside)box.expandByObject(o);});
  stand.remove(model);away?.add(model);model.updateMatrixWorld(true);
  // Solid for ten metres or more past the walls, then out of sight; never past the edge of what the area knows.
  box.getSize(size);const margin=T.MathUtils.clamp(.2*Math.max(size.x,size.z),25,40),fade=margin*.6,[x0,z0,x1,z1]=area.box;
  const clip=[Math.max(x0,box.min.x-margin),Math.max(z0,box.min.z-margin),Math.min(x1,box.max.x+margin),Math.min(z1,box.max.z+margin)];
  const ground=window.buildStreetGround(area.id,{box:area.box,clip,fade}),floor=ground.getObjectByName("street-surface"),{index,attributes}=floor.geometry;
  // Only the triangles that reach into the piece, and their corners.
  const at=attributes.position.array,list=index.array,to=new Int32Array(at.length/3).fill(-1),from=[],kept=[],{min,max}=Math;
  for(let i=0;i<list.length;i+=3){
    const a=list[i]*3,b=list[i+1]*3,c=list[i+2]*3;
    if(max(at[a],at[b],at[c])<clip[0]||min(at[a],at[b],at[c])>clip[2]||max(at[a+2],at[b+2],at[c+2])<clip[1]||min(at[a+2],at[b+2],at[c+2])>clip[3])continue;
    for(let k=i;k<i+3;k++){const n=list[k];if(to[n]<0)to[n]=from.push(n)-1;kept.push(to[n]);}
  }
  for(const [name,{array,itemSize:n}] of Object.entries(attributes)){const out=new Float32Array(from.length*n);from.forEach((v,i)=>{for(let k=0;k<n;k++)out[i*n+k]=array[v*n+k];});floor.geometry.setAttribute(name,new T.BufferAttribute(out,n));}
  floor.geometry.setIndex(kept);
  // As on the map it is drawn before all else and leaves no depth, so whatever the landmark has at y 0, or a road of its own
  // a kerb lower, lies over it without flicker. The canvas is clear here: the edge is blended into it, without the grain that
  // helps the few steps the map fades in. Not quite opaque, in name only: then occlusion.js does not weigh it with the walls.
  const paint=floor.material,lay=paint.onBeforeCompile;
  paint.onBeforeCompile=s=>{lay(s);s.fragmentShader=s.fragmentShader.replace("-.5)*.24","-.5)*.008");};paint.customProgramCacheKey=()=>"hk-ground-piece";
  Object.assign(paint,{opacity:.99,alphaToCoverage:false,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor});
  floor.renderOrder=-100;floor.onBeforeRender=(renderer,scene,camera)=>ground.userData.eye.setFromMatrixPosition(camera.matrixWorld);
  // Not part of the model: no bounds, nothing to click. `solid` is where it has not begun to fade (west, north, east, south), for tools/site.mjs.
  floor.name=aside;floor.raycast=()=>{};floor.userData.solid=[clip[0]+fade,clip[1]+fade,clip[2]-fade,clip[3]-fade];
  const piece=new T.Group();piece.name=aside;piece.add(floor);
  stand.position.y=(model.userData.mapDatum??place.mapDatum??0)+.05;stand.updateMatrix();piece.applyMatrix4(stand.matrix.invert());
  return piece;
};
