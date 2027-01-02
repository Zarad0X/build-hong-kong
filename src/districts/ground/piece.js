// A piece of a street area's ground round one landmark, for the viewer that shows it alone. A landmark inside an area
// lays no ground of its own, because on the map the area does; "streets" in landmark.json names that area, and the
// loader calls this for the viewer only. Ground alone: bridges, podiums, blocks, trees and sunken ramps have other scripts. Only
// where the area says so ("doorsteps" in streets.js) the forecourt or plaza before the landmark's door is built too, and
// the podium it stands on ("bodies": ordinary buildings of the area by their OpenStreetMap number).
// It reaches round the `others` as well, the landmarks set beside this one (below).
(()=>{
const T=window.THREE,BLEND={blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor};
// Parts of the fronts of an area with their planting, cut off where the ground ends and fading with it.
function doorstep(area,names,bodies,clip,fade){
  const {id,doorsteps:{from}}=area,sides=names.map(name=>window[from][name]),[x0,z0,x1,z1]=clip,eye=new T.Vector3((x0+x1)/2,2,(z0+z1)/2),inner=fade*.6;
  const grows=([x,,z])=>x>x0+inner&&x<x1-inner&&z>z0+inner&&z<z1-inner;
  // The builders read what an area has from the page. For this moment it has these parts only; on the map it stays whole.
  const whole={HK_STREET_FRONTS:{[id]:{origin:[0,0],along:[1,0],cuts:[],shrubs:sides.flatMap(s=>s.shrubs??[]).filter(grows),make(kit){for(const s of sides)s.make(kit);}}},HK_STREET_TREES:{[id]:[]},HK_STREET_SIGNS:{},HK_WALKWAYS:{},HK_STREET_OLD:undefined};
  if(bodies)whole.HK_BLOCK_DATA={[id]:window.HK_BLOCK_DATA[id].filter(([key])=>bodies.includes(key))};
  const kept=Object.fromEntries(Object.keys(whole).map(name=>[name,window[name]]));let fronts,plants,blocks;
  try{Object.assign(window,whole);if(bodies){window.HK_STREET_FRONTS={};blocks=window.buildStreetBlocks(id);window.HK_STREET_FRONTS=whole.HK_STREET_FRONTS;}fronts=window.buildStreetFronts(id,eye,{value:1});plants=window.buildStreetTrees(id);plants.userData.update(eye,true);}finally{Object.assign(window,kept);}
  const edge={hkClip:{value:new T.Vector4(...clip)},hkSoft:{value:fade}},done=new Set();
  // The walls of the blocks tell glass from the line of sight, in the axes of the area; the piece is turned with the landmark.
  blocks?.traverse(o=>{if(!o.isMesh)return;const lay=o.material.onBeforeCompile;
    o.material.onBeforeCompile=(s,renderer)=>{lay.call(o.material,s,renderer);s.vertexShader=s.vertexShader.replace("vWorld=(modelMatrix*vec4(position,1.)).xyz","vWorld=position");};
    o.onBeforeRender=(renderer,scene,camera)=>o.worldToLocal(blocks.userData.eye.setFromMatrixPosition(camera.matrixWorld));});
  for(const root of [fronts,blocks])root?.traverse(o=>{if(!o.isMesh)return;
    const at=o.geometry.attributes.position,{array:list}=o.geometry.index,left=[];
    for(let i=0;i<list.length;i+=3){const x=[0,1,2].map(k=>at.getX(list[i+k])),z=[0,1,2].map(k=>at.getZ(list[i+k]));if(Math.max(...x)>x0&&Math.min(...x)<x1&&Math.max(...z)>z0&&Math.min(...z)<z1)left.push(list[i],list[i+1],list[i+2]);}
    o.geometry.setIndex(left);const m=o.material;if(done.has(m))return;done.add(m);
    const lay=m.onBeforeCompile,key=m.customProgramCacheKey();m.customProgramCacheKey=()=>key+"-piece";
    m.onBeforeCompile=(s,renderer)=>{lay.call(m,s,renderer);Object.assign(s.uniforms,edge);
      s.vertexShader="varying vec2 vStep;\n"+s.vertexShader.replace("#include <project_vertex>","vStep=position.xz;\n#include <project_vertex>");
      s.fragmentShader="varying vec2 vStep;uniform vec4 hkClip;uniform float hkSoft;\n"+s.fragmentShader.replace("#include <clipping_planes_fragment>","#include <clipping_planes_fragment>\nvec2 hkRim=min(vStep-hkClip.xy,hkClip.zw-vStep);float hkStay=smoothstep(0.,hkSoft,min(hkRim.x,hkRim.y));if(hkStay<.01)discard;")
        .replace("#include <dithering_fragment>","#include <dithering_fragment>\ngl_FragColor.a*=hkStay;");};
    // Blended into the clear canvas at the edge like the ground, yet drawn among the solid things and with depth.
    if(!m.transparent)Object.assign(m,BLEND);});
  const out=[];for(const root of [fronts,plants,blocks])root?.traverse(o=>{if(o.isMesh&&(o.isInstancedMesh?o.count:o.geometry.index.count))out.push(o);});
  for(const o of out){o.name="studio_only_road_extension";o.raycast=()=>{};Object.assign(o.userData,{aside:true,solid:false});}
  return out;
}
window.layStreetPiece=function(place,model,others=[]){
  const T=window.THREE,area=window.HK_STREETS.find(s=>s.id===place.streets),[lng,lat]=area.coordinates,aside="studio_only_road_extension";
  // The landmark where it stands in the area, as on the map.
  const stand=new T.Group(),box=new T.Box3(),size=new T.Vector3(),away=model.parent;
  stand.position.set((place.coordinates[0]-lng)*111195*Math.cos(lat*Math.PI/180),0,(lat-place.coordinates[1])*111195);stand.rotation.y=-T.MathUtils.degToRad(place.heading);
  stand.add(model);stand.updateMatrixWorld(true);
  model.traverseVisible(o=>{if(o.isMesh&&o.name!==aside)box.expandByObject(o);});for(const other of others)other.traverseVisible(o=>{if(o.isMesh)box.expandByObject(o);});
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
  // helps the few steps the map fades in.
  const paint=floor.material,lay=paint.onBeforeCompile;
  // In the shadow of the viewer's sun only its blue lamps are left, and a wide shadow on a grey street looked like a sheet of blue
  // glass. There the ground keeps how bright it is, less a little, and most of its own colour.
  paint.onBeforeCompile=s=>{lay(s);s.fragmentShader=s.fragmentShader.replace("-.5)*.24","-.5)*.008").replace("#include <shadowmap_pars_fragment>","#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>")
    .replace("#include <opaque_fragment>",`if(vKind.x>.5){vec3 own=max(diffuseColor.rgb,vec3(.001)),lit=outgoingLight/own;
      outgoingLight=mix(own*dot(lit,vec3(.2126,.7152,.0722))*vec3(.69,.77,.84),outgoingLight,getShadowMask());}
      #include <opaque_fragment>`);};
  paint.customProgramCacheKey=()=>"hk-ground-piece";
  Object.assign(paint,{alphaToCoverage:false,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor});
  floor.renderOrder=-100;floor.onBeforeRender=(renderer,scene,camera)=>ground.userData.eye.setFromMatrixPosition(camera.matrixWorld);
  // Not part of the model: no bounds, nothing to click. `solid` is where it has not begun to fade (west, north, east, south), for tools/site.mjs.
  floor.name=aside;floor.raycast=()=>{};floor.userData.aside=true;floor.userData.solid=[clip[0]+fade,clip[1]+fade,clip[2]-fade,clip[3]-fade];
  const piece=new T.Group();piece.name=aside;piece.add(floor);
  const parts=area.doorsteps?.of[place.id];if(parts)for(const part of doorstep(area,parts,area.doorsteps.bodies?.[place.id],clip,fade))piece.add(part);
  stand.position.y=(model.userData.mapDatum??place.mapDatum??0)+.05;stand.updateMatrix();piece.applyMatrix4(stand.matrix.invert());
  return piece;
};
})();

// A landmark this one is joined to ("beside" in landmark.json), as the map has it from afar, set where it stands: without it
// the viewer shows a wall that nobody can see in the street. Like the ground it is no part of the model: no bounds, nothing
// to click, nothing to count, and no ground to stand on for tools/site.mjs.
window.setBeside=function(place,model,near,other){
  const T=window.THREE,turn=a=>-T.MathUtils.degToRad(a),datum=(p,m)=>m.userData.mapDatum??p.mapDatum??0;
  const at=new T.Vector3((near.coordinates[0]-place.coordinates[0])*111195*Math.cos(place.coordinates[1]*Math.PI/180),datum(near,other)-datum(place,model),(place.coordinates[1]-near.coordinates[1])*111195);
  const holder=new T.Group();holder.name="studio_only_road_extension";holder.userData.beside=near.id;holder.add(other);
  holder.position.copy(at.applyAxisAngle(new T.Vector3(0,1,0),-turn(place.heading)));holder.rotation.y=turn(near.heading)-turn(place.heading);
  other.traverse(o=>{if(o.geometry){o.name=holder.name;o.raycast=()=>{};Object.assign(o.userData,{aside:true,solid:false});}});
  // Its glass has the sky painted on and would stay in daylight in the night views.
  const sky=other.userData.facade?.view?.strength,day=sky?.value,own=model.userData.setPreviewView;
  if(sky)model.userData.setPreviewView=view=>{own?.(view);sky.value=day*(["media","night","show"].includes(view)?.14:1);};
  return holder;
};
