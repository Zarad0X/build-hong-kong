// How a single landmark is lit: the lamps, and the shadows its `viewerLight` asks for. The viewer
// and the tools that photograph a model (match, compare, inspect, thumb) all use this file, so that
// what a reviewer compares with a photograph is what a visitor sees.
// The settings are described in docs/architecture.md「單體檢視的光影」.
window.HK_STUDIO_LIGHT=(()=>{
  "use strict";
  // Views that never cast shadows, whatever the landmark's viewerLight says.
  const unshadowed=["media","arthouse","tickets","marquee","night","show","ride","portal","departure","arrival"];

  function lamps(scene){
    const T=window.THREE;
    const key=new T.DirectionalLight(0xffead0,2.3),rim=new T.DirectionalLight(0xb5e1ff,1.5);
    key.position.set(-100,230,170);rim.position.set(135,190,-100);
    scene.add(new T.HemisphereLight(0xd8edff,0x717f86,2.45),key,rim);
    return key;
  }

  function rig(renderer,scene,shadowSize=3072){
    const T=window.THREE,key=lamps(scene),home=key.position.clone();
    scene.add(key.target);
    const all=scene.children.filter(node=>node.isLight),day=all.map(lamp=>lamp.intensity);
    key.shadow.mapSize.set(shadowSize,shadowSize);
    key.shadow.bias=-.00014;
    renderer.shadowMap.type=T.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate=false;

    // `shot` is the generator's detail view, if the view has one; target, span and frameWidth say
    // what is in the frame.
    function aim(place,view,{shot,target,span,frameWidth}){
      const light=place.viewerLight??{};
      all.forEach((lamp,i)=>{lamp.intensity=day[i]*(shot?.lightScale?.[i]??light.lightScale?.[i]??1);});
      renderer.toneMappingExposure=shot?.exposure??light.exposure??1.15;
      // "study": shadows on, framed on the view, except night and screen previews.
      // Otherwise shadowViews / noShadowViews switch shadows per view, and the remaining
      // settings apply while the entry casts them.
      const pick=(value,fallback)=>value===undefined?fallback:typeof value==="number"?value:value[view]??value["*"]??fallback;
      const study=Boolean(light.study)&&!unshadowed.includes(view);
      const cast=light.study?study:light.shadowViews?light.shadowViews.includes(view):light.noShadowViews?!light.noShadowViews.includes(view):null;
      key.castShadow=renderer.shadowMap.enabled=cast??Boolean(place.shadows);
      const own=!study&&cast!==false,lit=study||own;
      key.shadow.normalBias=study?.022:own?light.bias??.046:.046;
      const reach=study?(shot?.distance?Math.min(67,shot.distance*1.3):pick(light.reach,Math.min(140,Math.max(span,frameWidth)*.68))):own?pick(light.reach,112):112;
      const follow=own?light.follow:undefined;
      key.target.position.set(follow?target.x:0,follow==="xyz"?target.y:0,follow?target.z:0);
      if(study)key.target.position.copy(target);
      key.position.copy(home);
      if(study&&light.keyPosition)key.position.set(...light.keyPosition);
      key.position.add(key.target.position);
      Object.assign(key.shadow.camera,{left:-reach,right:reach,top:study?reach:reach-4,bottom:study?-reach:4-reach,near:lit?pick(light.near,100):100,far:lit?pick(light.far,420):420});
      key.shadow.camera.updateProjectionMatrix();
      renderer.shadowMap.needsUpdate=key.castShadow;
    }
    return {key,aim};
  }

  return {lamps,rig};
})();
