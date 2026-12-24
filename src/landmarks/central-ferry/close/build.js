// Everything that only shows close to, put together in the order it is needed.
window.centralFerryClose=k=>{
  k.mat=window.centralFerrySurfaces(k);
  window.centralFerryPiers(k);
  const clock=window.centralFerryPavilion(k);
  window.centralFerryVessel(k);
  const shore=window.centralFerryWaterfront(k),signs=window.centralFerrySigns(k);
  return{
    tick:clock.tick,
    // Glass and water throw no shadow of their own.
    settle(){k.sea.traverse(o=>{o.castShadow=o.receiveShadow=false;});k.night.traverse(o=>{o.castShadow=o.receiveShadow=false;});},
    setView(view,dark){k.mat.night.value=dark?1:0;shore.setNight(dark);signs.setNight(dark);}
  };
};
