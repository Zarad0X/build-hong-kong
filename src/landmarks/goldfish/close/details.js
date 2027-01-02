// Close-tier coordinator for Goldfish Market (Tung Choi Street North).
// Shared identically by "mapExterior" and the single-model viewer; never loaded in distant "map".
window.goldfishDetails=(kit,ctx)=>{
  const M=window.goldfishMaterials(kit,ctx);
  window.goldfishFacades(kit,ctx,M);
  const shopsCtrl=window.goldfishShops(kit,ctx,M);
  const streetCtrl=window.goldfishStreet(kit,ctx,M);

  // Shared geometry-driven weathering (HK_PROPS.weather): real rain runs under window sills/ledges,
  // wall-foot splashes, roof dust/lichen, subtle Mong Kok mould & arcade shade darkening!
  // (Applied to flat-walled tenements & roofs; curved-wall pinkTong/ochreWall keep custom shaders to avoid dark spikes.)
  const aged=window.HK_PROPS.weather({hk:kit.hk,ground:0.14,seed:"goldfish-mk"});
  aged(ctx.peachWall,"plaster",{runs:0.42,foot:0.32,broad:0.06,patch:0.04,mould:0.16,hold:0.75});
  aged(ctx.creamWall,"concrete",{runs:0.52,foot:0.36,broad:0.08,patch:0.05,mould:0.24,hold:0.78});
  aged(ctx.butterWall,"plaster",{runs:0.44,foot:0.32,broad:0.06,patch:0.04,mould:0.18,hold:0.75});
  aged(ctx.sageWall,"stone",{runs:0.40,foot:0.30,broad:0.05,patch:0.03,mould:0.16,hold:0.76});
  aged(ctx.salmonWall,"stone",{runs:0.36,foot:0.28,broad:0.05,patch:0.03,mould:0.14,hold:0.76});
  aged(ctx.blueGreyWall,"stone",{runs:0.40,foot:0.30,broad:0.06,patch:0.04,mould:0.18,hold:0.78});
  aged(ctx.darkConcrete,"concrete",{runs:0.48,foot:0.35,broad:0.07,patch:0.04,mould:0.22,hold:0.78});
  aged(ctx.roofTank,"concrete",{runs:0.35,foot:0.25,broad:0.08,patch:0.04,top:0.55,hold:0.75});
  aged(ctx.roofDeck,"tile",{broad:0.10,top:0.62,hold:0.75});
  for(const trimM of [ctx.pinkBand,ctx.pinkTrim,ctx.ochreAccent,ctx.creamLedge,ctx.greenTrim]){
    aged(trimM,"concrete",{runs:0.26,foot:0.18,broad:0.04,patch:0.02,top:0.45,hold:0.75});
  }
  // Note: landmark.json enables "occlusion": true for full volumetric street-canyon / overhang / lightwell depth,
  // so recessed aquarium shop floors & ceilings omit redundant weather("shade") double-darkening!
  aged.finish(kit.root);

  return {
    setNight(isNight){
      shopsCtrl.setNight(isNight);
      streetCtrl.setNight(isNight);
      for(const m of M.tankCanvasMats) m.emissiveIntensity=isNight?1.65:0.86;
    }
  };
};
