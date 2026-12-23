// Close-range parts of The Henderson, loaded for the map close-up and the viewer alike.
// tower.js: everything above the glass bowl's underside. podium.js: ground and second floors. grounds.js: garden and streets.
window.buildTheHendersonCloseDetails = function({ T, root, hk, atlas, groups, mats, math, petals }) {
  function mountSculpt(factoryName, parent, mat, pos = [0, 0, 0], castShadow = true) {
    const fn = window[factoryName];
    if (typeof fn !== "function") return null;
    const m = new T.Mesh(fn(T), mat);
    m.position.set(pos[0], pos[1], pos[2]);
    m.castShadow = castShadow;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  const stainlessMat = new T.MeshStandardMaterial({
    color: 0x9a9d9f,
    roughness: 0.22,
    metalness: 0.78,
  });

  const reflections = window.buildTheHendersonReflections({ T, hk, atlas });
  reflections.steel(stainlessMat, { key: "plain" });
  const glassRailMat = new T.MeshStandardMaterial({
    color: 0xb8d4e6,
    roughness: 0.10,
    metalness: 0.20,
    transparent: true,
    opacity: 0.48,
    side: T.DoubleSide,
  });
  const lettering = window.buildTheHendersonLettering({ T, hk });
  const shared = { mountSculpt, stainlessMat, reflections, glassRailMat, lettering };
  const parts = ["buildTheHendersonTower", "buildTheHendersonPodium", "buildTheHendersonGrounds"]
    .map(name => window[name]({ T, root, hk, atlas, groups, mats, math, petals, shared }));
  return { setNight(isNight) { for (const part of parts) if (part && part.setNight) part.setNight(isNight); } };
};
