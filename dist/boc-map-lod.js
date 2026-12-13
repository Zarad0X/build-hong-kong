// One lazy, static exterior per map. The middle level borrows its glazing,
// keeping the coarse mesh and pick list until thin metalwork is resolvable.
window.createBocMapLod=function({scene,base,target,isScenery,repaint}){
  const T=window.THREE;
  const coarse={meshes:target.meshes,bounds:target.bounds,center:target.center};
  const original=base.userData.facade;
  const surfaces=coarse.meshes.filter(mesh=>mesh.material===original.glass||mesh.material===original.roof)
    .map(mesh=>({mesh,key:mesh.material===original.glass?"glass":"roof"}));
  const frustum=new T.Frustum(),clip=new T.Vector4();
  const idle=window.requestIdleCallback?.bind(window)??(fn=>setTimeout(fn,16));
  const cancel=window.cancelIdleCallback?.bind(window)??clearTimeout;
  let enhanced,level=0,pending=null,failed=false;

  function prepare(){
    pending=null;
    try{
      const model=window.buildHongKongLandmark("boc","mapExterior");
      model.position.copy(base.position);
      model.quaternion.copy(base.quaternion);
      model.scale.copy(base.scale);
      const meshes=window.batchLandmarkForMap(model,isScenery);
      const bounds=new T.Box3();
      for(const mesh of meshes)bounds.expandByObject(mesh);
      const facade=model.userData.facade;
      facade.view.toLocal.copy(model.matrixWorld).invert();
      model.visible=false;
      enhanced={model,facade,pick:{meshes,bounds,center:bounds.getCenter(new T.Vector3())}};
      scene.add(model);
      repaint();
    }catch(error){
      failed=true;
      console.warn("中銀大廈保留遠景模型",error);
    }
  }

  function change(next){
    if(next===level)return;
    level=next;
    base.visible=level!==2;
    enhanced.model.visible=level===2;
    for(const {mesh,key} of surfaces)mesh.material=(level===1?enhanced.facade:original)[key];
    Object.assign(target,level===2?enhanced.pick:coarse);
  }

  function update(projection,inverse,width,is3D){
    let pixels=0;
    if(is3D&&frustum.setFromProjectionMatrix(projection).intersectsBox(coarse.bounds)){
      // Horizontal span in CSS pixels of the 52 m shaft at its foot.
      const e=projection.elements;
      clip.set(base.position.x,base.position.y,base.position.z,1).applyMatrix4(projection);
      pixels=26*base.scale.x*width*Math.hypot(e[0],e[8])/Math.max(.001,clip.w);
    }
    if(!enhanced){
      if(pixels>=21&&!failed&&pending===null)pending=idle(prepare,{timeout:220});
      if(pixels<18)stop();
      return;
    }
    // Distinct entry/exit thresholds avoid oscillation during wheel or pinch zoom.
    change(pixels>=(level===2?64:78)?2:pixels>=(level?24:30)?1:0);
    if(!level)return;
    const view=enhanced.facade.view;
    // MapLibre supplies a combined matrix. The camera centre is the inverse
    // image of (0,0,1,0), not the origin of Three's identity view matrix.
    clip.set(0,0,1,0).applyMatrix4(inverse);
    view.eye.set(clip.x,clip.y,clip.z).divideScalar(clip.w);
    view.strength.value=T.MathUtils.smoothstep(pixels,22,45);
  }
  function stop(){
    if(pending!==null)cancel(pending);
    pending=null;
  }
  return {update,stop};
};
