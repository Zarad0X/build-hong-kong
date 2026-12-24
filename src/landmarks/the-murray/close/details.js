/* 香港美利酒店近景組裝：地圖近景（mapExterior）與單體檢視共用同一套零件，只有斜路因地圖是平的而只在單體鋪設。
 * Close-range assembly. The parts live in one file each: materials.js, kit.js, tower.js, arcade.js, podium.js,
 * street.js, tree.js, roof.js. Blender factories are attached in equal numbers in both close tiers. */
window.buildTheMurrayClose = C => {
  C.m = window.theMurrayMaterials(C);
  C.K = window.theMurrayKit(C);
  // Height of the two streets above the lane: level by Three Garden Road, then 11 cm a metre uphill to the
  // south-west (kerb heights solved from the photograph of January 2021). The map is flat.
  C.H = C.detail === "mapExterior" ? () => 0 : x => { const d = 30 - x, s = .5 * (d + Math.sqrt(d * d + 4)); return .112 * (s < 62 ? s : 62 + 8 * (1 - Math.exp((62 - s) / 8))); };
  C.plants = window.HK_PROPS.garden({group: C.gPlant, seed: "the-murray"});
  window.buildTheMurrayTower(C);
  window.buildTheMurrayArcade(C);
  window.buildTheMurrayPodium(C);
  window.buildTheMurrayStreet(C);
  window.buildTheMurrayTree(C);
  window.buildTheMurrayRoof(C);
  C.K.flush();
  C.flushBatches();
};
