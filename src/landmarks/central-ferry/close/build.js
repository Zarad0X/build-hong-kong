// Everything that only shows close to, put together in the order it is needed.
window.centralFerryClose=k=>{
  // Whatever shines after dark: [material, strength].
  k.lit=[];
  k.mat=window.centralFerrySurfaces(k);
  window.centralFerryPiers(k);
  const clock=window.centralFerryPavilion(k);
  window.centralFerryVessel(k);
  const shore=window.centralFerryWaterfront(k),signs=window.centralFerrySigns(k);
  return{
    tick:clock.tick,
    // Glass and water throw no shadow of their own.
    settle(){k.sea.traverse(o=>{o.castShadow=false;o.receiveShadow=!!o.userData.ground;});k.night.traverse(o=>{o.castShadow=o.receiveShadow=false;});},
    setView(view,dark){k.mat.night.value=dark?1:0;for(const[q,on,off=0]of k.lit)q.emissiveIntensity=dark?on:off;shore.setNight(dark);signs.setNight(dark);}
  };
};
