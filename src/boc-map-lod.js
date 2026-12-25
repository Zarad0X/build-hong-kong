// One lazy, static exterior per map. The middle level borrows its glazing,
// keeping the coarse mesh and pick list until thin metalwork is resolvable.
window.createLandmarkLod=function({scene,base,target,isScenery,stripSuperseded,repaint,cache,busy},[span,mid,close]){
  const T=window.THREE;
  const coarse={meshes:target.meshes,bounds:target.bounds,center:target.center};
  const original=base.userData.facade;
  const keys=new Map(Object.entries(original.surfaces??original).map(([name,m])=>[m,name]));
  const surfaces=[];
  base.traverseVisible(mesh=>{
    if(mesh.isMesh&&keys.has(mesh.material))surfaces.push({mesh,key:keys.get(mesh.material)});
  });
  const frustum=new T.Frustum(),clip=new T.Vector4();
  const idle=window.requestIdleCallback?.bind(window)??(fn=>setTimeout(fn,16));
  const cancel=window.cancelIdleCallback?.bind(window)??clearTimeout;
  let enhanced,level=0,pending=null,failed=false,loading=false,retryAt=0;

  function prepare(){
    pending=null;
    // The close exterior may need scripts the distant model did not (src/landmarks/<id>/close/).
    // Fetch them first; the next update schedules the build again if the view still wants it.
    const loader=window.HK_LOADER,id=target.place.id;
    if(!loader.ready(id,"close")){
      loading=true;
      // A failed download (offline, or a chunk replaced by a newer deploy) is retried after a pause;
      // `failed` stays reserved for a generator that throws.
      loader.load(id,"close").then(repaint,error=>{retryAt=performance.now()+30000;console.warn(target.place.name+"保留遠景模型",error);}).finally(()=>{loading=false;});
      return;
    }
    if(!cache.reserve(api))return;
    try{
      const model=window.buildHongKongLandmark(target.place.id,"mapExterior");
      stripSuperseded?.(model);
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
      cache.discard(api);failed=true;
      console.warn(target.place.name+"保留遠景模型",error);
    }
  }

  function change(next){
    if(next===level)return;
    level=next;
    base.visible=level!==2;
    enhanced.model.visible=level===2;
    const source=level===1?enhanced.facade:original;
    // A close model that lacks one of these finishes leaves the distant one in place: a mesh
    // without a material stops the renderer, and every landmark on the map disappears.
    const finish=source.surfaces??source,own=original.surfaces??original;
    for(const {mesh,key} of surfaces)mesh.material=finish[key]??own[key];
    if(level)cache.touch(api);
    Object.assign(target,level===2?enhanced.pick:coarse);
  }

  let pixels=0,focus=1;
  const top=new T.Vector4();
  // The point between two projected ones that is nearest the centre of the screen, and how far off it is.
  function nearest(p,q){
    const dx=q.x-p.x,dy=q.y-p.y;
    const t=T.MathUtils.clamp(-(p.x*dx+p.y*dy)/(dx*dx+dy*dy||1),0,1);
    const x=p.x+t*dx,y=p.y+t*dy,w=p.w+t*(q.w-p.w);
    return {w,score:(x*x+y*y)/(w*w)};
  }
  function measure(projection,width,is3D){
    pixels=0;
    if(is3D&&frustum.setFromProjectionMatrix(projection).intersectsBox(coarse.bounds)){
      // Horizontal span in CSS pixels at the part of the building that is being looked at.
      const e=projection.elements;
      const at=({w,score})=>{
        // In a dense block, a small landmark under the centre of the screen
        // should not lose its close exterior to two larger neighbours off-axis.
        focus=1/(1+2.4*score);
        pixels=span*.5*base.scale.x*width*Math.hypot(e[0],e[8])/Math.max(.001,w);
      };
      // A long promenade can be in close view hundreds of metres from its origin.
      // Project the nearest point on each span, retaining the same cache budget.
      const path=base.userData.lodPath;
      if(path){
        let best=null;
        top.w=0;
        for(const [x,z] of path){
          clip.set(x,0,z,1).applyMatrix4(base.matrixWorld).applyMatrix4(projection);
          if(top.w>0&&clip.w>0){
            const point=nearest(top,clip);
            if(!best||point.score<best.score)best=point;
          }
          top.copy(clip);
        }
        if(best){at(best);return;}
      }
      // A tower is measured anywhere from its foot to its roof: with the roof in the middle of the
      // screen the foot is far below the edge, and the roof is much nearer the eye than the street.
      clip.set(base.position.x,base.position.y,base.position.z,1).applyMatrix4(projection);
      top.set(base.position.x,Math.max(base.position.y,coarse.bounds.max.y),base.position.z,1).applyMatrix4(projection);
      at(top.w>0&&clip.w>0?nearest(clip,top):{w:clip.w,score:(clip.x**2+clip.y**2)/Math.max(.001,clip.w**2)});
    }
  }
  function update(inverse,selected){
    if(pixels>0)base.userData.tick?.();
    if(!selected){stop();if(level)change(0);return}
    if(!enhanced){
      if(pixels>=mid*.70&&!failed&&!loading&&performance.now()>=retryAt&&pending===null&&cache.available()&&!busy?.())pending=idle(prepare,{timeout:220});
      if(pixels<mid*.60)stop();
      return;
    }
    // Distinct entry/exit thresholds avoid oscillation during wheel or pinch zoom.
    change(pixels>=(level===2?close*.82:close)?2:pixels>=(level?mid*.8:mid)?1:0);
    if(!level)return;
    enhanced.model.userData.tick?.();
    const view=enhanced.facade.view;
    // MapLibre supplies a combined matrix. The camera centre is the inverse
    // image of (0,0,1,0), not the origin of Three's identity view matrix.
    clip.set(0,0,1,0).applyMatrix4(inverse);
    view.eye.set(clip.x,clip.y,clip.z).divideScalar(clip.w);
  }
  function stop(){
    if(pending!==null)cancel(pending);
    pending=null;
  }
  const api={measure,priority:()=>pixels*focus/close*(level?1.12:1),
    clockVisible:()=>!!base.userData.tick&&pixels>3,
    update,stop,inactive:()=>level===0,evict(){
    stop();
    if(!enhanced)return;
    change(0);scene.remove(enhanced.model);
    cache.release(enhanced.model);enhanced=null;
  }};
  return api;
};

// Only inactive models may be displaced. A hidden model can still own a
// material borrowed by the middle tier, so visibility alone is insufficient.
window.createExteriorCache=function(release,limit=2){
  const models=new Set();
  const available=()=>models.size<limit||[...models].some(model=>model.inactive());
  function touch(model){models.delete(model);models.add(model)}
  function reserve(model){
    if(models.size>=limit){
      const old=[...models].find(m=>m.inactive());
      if(!old)return false;
      old.evict();models.delete(old);
    }
    touch(model);return true;
  }
  return {limit,available,reserve,release,touch,discard:model=>models.delete(model),
    clear(){for(const model of models)model.evict();models.clear()}};
};
