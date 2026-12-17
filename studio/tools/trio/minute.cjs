const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
const host = process.argv[2];
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--enable-gpu", "--use-angle=metal"],
  });
  const errors = [];
  try {
    const p = await b.newPage({
      viewport: { width: 1400, height: 960 },
      timezoneId: "America/Los_Angeles",
      reducedMotion: "reduce",
    });
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error" && /THREE|WebGL|Shader/.test(m.text())) errors.push(m.text());
    });
    await p.clock.setFixedTime(new Date("2026-12-13T15:59:59.000Z"));
    await p.addInitScript(() => {
      let build;
      window.assets = {};
      Object.defineProperty(window, "buildHongKongLandmark", {
        configurable: true,
        set(x) {
          build = (id, mode) => {
            const obj = x(id, mode);
            if (id === "clock") assets[mode || "studio"] = obj;
            return obj;
          };
        },
        get() {
          return build;
        },
      });
      window.hands = (obj) => {
        const pairs = [];
        obj.traverse((o) => {
          if (o.name === "clock_hand") pairs.push([o.rotation.z, o.children.length]);
        });
        return pairs;
      };
    });
    await p.goto(host + "?map=clock", { waitUntil: "domcontentloaded" });
    await p.waitForFunction(
      () => document.querySelector("#map").dataset.ready === "true" && assets.mapExterior?.visible === true,
      null,
      { timeout: 50000 },
    );
    await p.locator("[data-landmark=clock]").click();
    await p.locator("#inspect").click();
    await p.locator("button[data-model-view=dial]").click();
    const sample = () => p.evaluate(() => ["map", "mapExterior", "studio"].map((k) => hands(assets[k])));
    const old = await sample();
    for (const list of old) {
      assert.equal(list.length, 8);
      list.forEach(([ang, count], i) => {
        assert(count > 0);
        assert(Math.abs(ang + (i % 2 ? ((11 + 59 / 60) * Math.PI) / 6 : (59 * Math.PI) / 30)) < 1e-6);
      });
    }
    await p.clock.setFixedTime(new Date("2026-12-13T16:00:00.000Z"));
    await p.waitForFunction(
      () =>
        ["map", "mapExterior", "studio"].every((k) => hands(assets[k]).every(([a, n]) => a === 0 && n > 0)),
      null,
      { timeout: 7000 },
    );
    console.log("Hong Kong 23:59 to 00:00, four faces updated at all three levels while idle.");
    await p.locator("#close-model").click();
    // Models load on demand (src/loader.js); fetch their full scripts before building them here.
    await p.evaluate(() => Promise.all(["hsbc", "hkcec", "clock"].map((id) => HK_LOADER.load(id, "close"))));
    const stats = await p.evaluate(() => {
      const result = [];
      for (const id of ["hsbc", "hkcec", "clock"]) {
        const root = buildHongKongLandmark(id);
        root.updateMatrixWorld(true);
        const bounds = new THREE.Box3().setFromObject(root);
        const seen = new Set();
        let bad = 0;
        root.traverse((o) => {
          if (!o.isMesh) return;
          if (o.instanceMatrix && !o.instanceMatrix.array.every(Number.isFinite)) bad++;
          const g = o.geometry;
          if (seen.has(g)) return;
          seen.add(g);
          for (const attr of Object.values(g.attributes)) if (!attr.array.every(Number.isFinite)) bad++;
          if (g.index && !g.index.array.every((v) => v < g.attributes.position.count)) bad++;
        });
        const ray = (x, y, z, dx, dy, dz, d) =>
          new THREE.Raycaster(new THREE.Vector3(x, y, z), new THREE.Vector3(dx, dy, dz), 0, d)
            .intersectObject(root, true)
            .filter((h) => h.object.isMesh && !h.object.material.transparent).length;
        result.push({
          id,
          bad,
          top: bounds.max.y,
          obstructions:
            id === "hsbc"
              ? ray(0, 1.62, -33, 0, 0, 1, 54)
              : id === "clock"
                ? ray(5, 1.72, 4.23, 1, 0, 0, 68)
                : ray(-29, 1.76, 118, 1, 0, 0, 48),
        });
      }
      return result;
    });
    console.log(stats);
    stats.forEach((s, i) => {
      assert.equal(s.bad, 0);
      assert.equal(s.obstructions, 0);
      assert(Math.abs(s.top - [178.8, 49, 51][i]) < 1.1);
    });
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
