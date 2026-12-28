// One lazy, static exterior per map. The middle level borrows its glazing,
// keeping the coarse mesh and pick list until thin metalwork is resolvable.
// Without a queue a model is made in one go.
const atOnce=async steps=>{while(!steps.next().done);};
window.createLandmarkLod=function({scene,base,target,isScenery,repaint,cache,busy,warm,still,blend,early=1,work=atOnce},[span,...sizes]){
  const T=window.THREE,[mid,close]=sizes.map(size=>size*early);
  const coarse={meshes:target.meshes,bounds:target.bounds,center:target.center};
  const original=base.userData.facade;
  const keys=new Map(Object.entries(original.surfaces??original).map(([name,m])=>[m,name]));
  const surfaces=[],wear=window.HK_WEAR;
  base.traverseVisible(mesh=>{
    const worn=wear.of(mesh);
    if(mesh.isMesh&&keys.has(worn))surfaces.push({mesh,key:keys.get(worn)});
  });
  const frustum=new T.Frustum(),clip=new T.Vector4();
  const idle=window.requestIdleCallback?.bind(window)??(fn=>setTimeout(fn,16));
  const cancel=window.cancelIdleCallback?.bind(window)??clearTimeout;
  const tick=model=>{if(model.userData.tick){model.userData.tick();model.updateMatrixWorld(true);}};
  let enhanced,making=null,level=0,pending=null,failed=false,loading=false,retryAt=0;
  // How much of the close model is showing, 0 to 1. It moves over FADE ms, so nothing changes in one frame.
  const FADE=380;
  let mix=0,stepped=0;
  function fetchClose(){
    loading=true;
    // A failed download (offline, or a chunk replaced by a newer deploy) is retried after a pause;
    // `failed` stays reserved for a generator that throws.
    window.HK_LOADER.load(target.place.id,"close").then(repaint,error=>{retryAt=performance.now()+30000;console.warn(target.place.name+"保留遠景模型",error);}).finally(()=>{loading=false;});
  }

  function prepare(){
    pending=null;
    // The close exterior may need scripts the distant model did not (src/landmarks/<id>/close/).
    // Fetch them first; the next update schedules the build again if the view still wants it.
    const loader=window.HK_LOADER,id=target.place.id;
    if(!loader.ready(id,"close")){if(!loading)fetchClose();return;}
    // One at a time: several built in the same moment would add up to a visible halt.
    if(!cache.turn()){setTimeout(repaint,cache.gap);return;}
    if(!cache.reserve(api))return;
    const mine=making=work(make());
    mine.then(()=>{if(making===mine)making=null;},error=>{
      if(making!==mine)return;
      making=null;cache.discard(api);failed=true;
      console.warn(target.place.name+"保留遠景模型",error);
    });
  }
  // The close model, a few milliseconds of it a frame (src/steps.js).
  function* make(){
    const model=yield* window.stepsOf(window.buildHongKongLandmark,target.place.id,"mapExterior");
    model.position.copy(base.position);
    model.quaternion.copy(base.quaternion);
    model.scale.copy(base.scale);
    const meshes=yield* window.stepsOf(window.batchLandmarkForMap,model,isScenery);
    const bounds=new T.Box3();
    for(const mesh of meshes)bounds.expandByObject(mesh);
    const facade=model.userData.facade;
    facade.view.toLocal.copy(model.matrixWorld).invert();
    model.visible=false;
    const built=enhanced={model,facade,ready:!warm,pick:{meshes,bounds,center:bounds.getCenter(new T.Vector3())}};
    scene.add(model);still?.(model);cache.weigh(api,window.modelBytes(model));
    dissolve(meshes,()=>mix,false);
    // Its shaders are compiled before it is first drawn, or that frame would stall.
    if(warm)warm(model,()=>built===enhanced).then(()=>{built.ready=true;repaint();});
    else repaint();
  }

  // Draws a mesh on a share of the samples of each pixel, and the other model on the rest. The materials
  // stay as they are, and outside a transition nothing is added to a frame.
  function dissolve(meshes,share,rest){
    for(const mesh of meshes){
      const before=mesh.onBeforeRender,after=mesh.onAfterRender;
      mesh.onBeforeRender=function(renderer,...more){
        before.call(this,renderer,...more);
        const part=share();
        if(part>0&&part<1){const gl=renderer.getContext();gl.enable(gl.SAMPLE_COVERAGE);gl.sampleCoverage(part,rest);}
      };
      mesh.onAfterRender=function(renderer,...more){
        const gl=renderer.getContext();gl.disable(gl.SAMPLE_COVERAGE);
        after.call(this,renderer,...more);
      };
    }
  }
  let dissolves=false;
  function show(){base.visible=mix<1;enhanced.model.visible=mix>0;}
  function step(){
    const goal=level===2?1:0;
    if(mix===goal)return;
    const now=performance.now();
    if(!pixels||!blend?.())mix=goal;
    else mix=goal>mix?Math.min(1,mix+(now-stepped)/FADE):Math.max(0,mix-(now-stepped)/FADE);
    stepped=now;show();
    if(mix!==goal)repaint();
  }

  function change(next){
    if(next===level)return;
    level=next;stepped=performance.now();
    if(!dissolves){dissolves=true;base.traverse(mesh=>{if(mesh.isMesh)dissolve([mesh],()=>mix,true);});}
    Object.assign(target,level===2?enhanced.pick:coarse);
    if(level)cache.touch(api);
    step();
    // The distant model keeps what it wears while the close one covers it.
    if(level===2)return;
    const source=level===1?enhanced.facade:original;
    // A close model that lacks one of these finishes leaves the distant one in place: a mesh
    // without a material stops the renderer, and every landmark on the map disappears.
    const finish=source.surfaces??source,own=original.surfaces??original;
    for(const {mesh,key} of surfaces)wear.dress(mesh,finish[key]??own[key]);
  }

  let pixels=0,focus=1,nearby=0;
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
    // What it would measure if it were in view, for getting ready what the next turn or drag brings.
    const m=projection.elements;
    nearby=is3D?span*.5*base.scale.x*width*Math.hypot(m[0],m[8])/Math.hypot(m[3],m[7],m[11])/Math.max(1,base.position.distanceTo(cache.eye)):0;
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
    if(pixels>0)tick(base);
    if(!selected){stop();if(level)change(0);if(enhanced)step();return}
    // Scripts come down well before they are needed, also while the map is moving.
    if(!enhanced&&!loading&&!failed&&pixels>=mid*.35&&performance.now()>=retryAt&&!window.HK_LOADER.ready(target.place.id,"close"))fetchClose();
    if(!enhanced){
      if(making)return;
      if(pixels>=mid*.70&&!failed&&!loading&&performance.now()>=retryAt&&pending===null&&cache.available()&&!busy?.(pixels*focus>=close*.75))pending=idle(prepare,{timeout:220});
      if(pixels<mid*.60)stop();
      return;
    }
    if(!enhanced.ready)return;
    // Distinct entry/exit thresholds avoid oscillation during wheel or pinch zoom.
    change(pixels>=(level===2?close*.82:close)?2:pixels>=(level?mid*.8:mid)?1:0);
    step();
    if(!level&&!mix)return;
    tick(enhanced.model);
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
  const api={measure,
    // Out of sight but near enough to be wanted at once when the view turns.
    wants:()=>!enhanced&&!making&&!failed&&!loading&&pending===null&&performance.now()>=retryAt&&nearby>=mid*.7?nearby/close:0,
    ahead(){if(pending===null)prepare();},
    priority:()=>pixels*focus/close*(level?1.12:1),
    clockVisible:()=>!!base.userData.tick&&pixels>3,
    update,stop,inactive:()=>level===0&&mix===0,away:()=>base.position.distanceTo(cache.eye)/span,evict(){
    stop();
    if(making){making.cancel?.();making=null;}
    if(!enhanced)return;
    change(0);mix=0;show();scene.remove(enhanced.model);
    cache.release(enhanced.model);enhanced=null;
  }};
  return api;
};

// Only inactive models may be displaced. A hidden model can still own a
// material borrowed by the middle tier, so visibility alone is insufficient.
// `limit` may show at once. More stay built while they weigh less than `room` bytes together, so that turning round
// and back does not build them again.
window.createExteriorCache=function(release,limit=2,room=0){
  const models=new Map(),gap=200;
  let built=-Infinity;
  function turn(){const now=performance.now();if(now-built<gap)return false;built=now;return true;}
  const weight=()=>[...models.values()].reduce((sum,bytes)=>sum+bytes,0);
  // The one that looks smallest from where the eye is goes first; what stands round the visitor stays.
  const spare=but=>[...models.keys()].filter(model=>model!==but&&model.inactive()).sort((a,b)=>b.away()-a.away())[0];
  const full=()=>models.size>=limit&&weight()>=room;
  const available=()=>!full()||Boolean(spare());
  function touch(model,bytes=models.get(model)??0){models.delete(model);models.set(model,bytes)}
  function drop(old){if(!old)return false;old.evict();return models.delete(old);}
  function reserve(model){
    if(full()&&!drop(spare()))return false;
    touch(model);return true;
  }
  // Once a model stands its weight is known, and others out of use make way for it.
  function weigh(model,bytes){
    touch(model,bytes);
    while(models.size>limit&&weight()>room&&drop(spare(model)));
  }
  return {limit,gap,roomy:()=>weight()<room*.6,eye:new window.THREE.Vector3(),turn,available,reserve,weigh,release,touch,discard:model=>models.delete(model),
    clear(){for(const model of models.keys())model.evict();models.clear()}};
};

// What a model holds on the graphics card: its points, and its pictures with their smaller copies.
window.modelBytes=function(model){
  const seen=new Set();let bytes=0;
  const list=a=>{const b=a?.array??a?.data?.array;if(b&&!seen.has(b)){seen.add(b);bytes+=b.byteLength;}};
  model.traverse(part=>{
    if(!part.geometry)return;
    Object.values(part.geometry.attributes).forEach(list);list(part.geometry.index);list(part.instanceMatrix);list(part.instanceColor);
    for(const material of [].concat(part.material))for(const key in material){
      const map=material[key];
      if(map?.isTexture&&!seen.has(map.source)){seen.add(map.source);bytes+=(map.image?.width??0)*(map.image?.height??0)*5.3;}
    }
  });
  return bytes;
};
