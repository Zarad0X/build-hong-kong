const probes = [
  { name: "main lawn", at: [-15.4, 2.1], range: [30.37, 30.4], group: "k11_7f_bohemian_garden" },
  { name: "west lawn clear", at: [-27.2, 0.3], range: [30.37, 30.4], group: "k11_7f_bohemian_garden" },
  { name: "cafe lawn", at: [-2.9, 23.24], range: [30.44, 30.49], group: "k11_7f_cafe_planting" },
  { name: "west 7F planted cap", at: [-24.3, -14.2], range: [32.77, 32.85], group: "k11_7f_bohemian_garden" },
  { name: "east 7F planted cap", at: [16.9, -14.8], range: [32.96, 33.03], group: "k11_7f_bohemian_garden" },
  {
    name: "8F west planted cap",
    at: [47.2, 5.8],
    range: [38.66, 38.74],
    group: "k11_8f_green_service_roofs",
  },
  {
    name: "8F raised long green roof",
    at: [53.83, -4.29],
    range: [38.4, 38.46],
    group: "k11_8f_green_service_roofs",
  },
  { name: "8F greenhouse", at: [61.6, -2.7], range: [38.23, 38.55], group: "k11_8f_nature_discovery_park" },
  {
    name: "8F crop row east of greenhouse",
    at: [71.81, -4.59],
    range: [35.5, 36.15],
    group: "k11_8f_east_crop_garden",
  },
  {
    name: "8F scalloped crop lawn east of greenhouse",
    at: [73.2, -3.1],
    range: [35.49, 35.56],
    group: "k11_8f_east_crop_garden",
  },
  {
    name: "landward gap between walls",
    at: [57.52, -16.9],
    range: [35.4, 35.54],
    group: "k11_8f_nature_discovery_park",
  },
  {
    name: "glazed playground gallery",
    at: [1.21, -7.97],
    range: [33.0, 33.4],
    group: "k11_7f_playground_planting",
  },
  {
    name: "playground oval island",
    at: [14.05, -5.49],
    range: [30.6, 31.21],
    group: "k11_7f_playground_planting",
  },
  {
    name: "playground walkway around the island",
    at: [14.8, -3.15],
    range: [30.3, 30.4],
    group: "k11_7f_playground_planting",
  },
  {
    name: "coffee terrace small lawn",
    at: [-34.5, 18.75],
    range: [30.42, 30.56],
    group: "k11_7f_cafe_planting",
  },
  {
    name: "coffee terrace mature tree",
    at: [-27.81, 19.56],
    range: [31.95, 34.4],
    group: "k11_7f_cafe_planting",
  },
  {
    name: "harbour terrace skylight",
    at: [-4.05, 41.56],
    range: [31.58, 31.7],
    group: "k11_harbour_terrace_planting",
  },
  {
    name: "harbour terrace planting beyond the skylight",
    at: [12.92, 46.04],
    range: [31.66, 32.35],
    group: "k11_harbour_terrace_planting",
  },
  {
    name: "east skylight planting",
    at: [79.53, -11.1],
    range: [36.25, 39.1],
    group: "k11_8f_skylight_planting",
  },
  { name: "east skylight", at: [82, -0.3], range: [36, 36.24], group: "k11_8f_nature_discovery_park" },
  {
    name: "west landward garden",
    at: [50.6, -17.62],
    range: [36.2, 39.9],
    group: "k11_8f_landward_woodland_gardens",
  },
  {
    name: "east landward garden",
    at: [65.86, -16.62],
    range: [36.35, 41.3],
    group: "k11_8f_landward_woodland_gardens",
  },
  {
    name: "former raised sea-side garden now open paving",
    at: [53.5, 7],
    range: [35.4, 35.54],
    group: "k11_8f_nature_discovery_park",
  },
];
const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--enable-gpu", "--use-angle=metal"],
  });
  try {
    const p = await b.newPage();
    await p.addInitScript(() =>
      Object.defineProperty(window, "maplibregl", {
        get() {
          return {};
        },
        set() {},
        configurable: true,
      }),
    );
    await p.goto(process.argv[2], { waitUntil: "domcontentloaded" });
    // Models load on demand (src/loader.js); fetch K11's full scripts before building it here.
    await p.waitForFunction(() => window.HK_LOADER);
    await p.evaluate(() => HK_LOADER.load("k11", "close"));
    for (const detail of ["studio", "mapExterior", "map"]) {
      const data = await p.evaluate(
        ({ detail, probes }) => {
          const T = THREE,
            model = buildHongKongLandmark("k11", detail);
          model.updateMatrixWorld(true);
          const path = [
            [32, 1.72, -43],
            [29, 1.72, -37],
            [32, 1.72, -24],
            [43, 1.72, -11],
            [50, 1.72, 3],
            [55, 1.72, 15],
            [58.5, 1.72, 24],
            [61, 1.72, 33],
            [59, 1.72, 44],
            [52, 1.72, 58],
          ];
          const course = path.slice(1).map((p, i) => {
            const start = new T.Vector3(...path[i]),
              end = new T.Vector3(...p);
            const delta = end.clone().sub(start);
            const ray = new T.Raycaster(start, delta.clone().normalize(), 0, delta.length());
            return ray
              .intersectObject(model.getObjectByName("k11_musea_podium"), true)
              .map(({ object, point }) => [object.parent.name, point.toArray()]);
          });
          window.raycastRoof = () => {
            model.updateMatrixWorld(true);
            return [
              [-21, 1],
              [-30, 1],
              [4, 3.3],
              [-2.8, 23.8],
              [-36.42, 21.3],
              [-14, 13.95],
              [61.3, -2.55],
              [53.47, -4.85],
              [71.6, -5.7],
              [56.3, 11.2],
              [67.0, 7.15],
              [9, 46.7],
              [55, -41],
              [58, -28],
              [-68, 25],
              [-38, 3],
              [59.8, 8.4],
              [46.45, -6.3],
              [45.7, 5.1],
            ].map(([x, z]) => {
              const ray = new T.Raycaster(new T.Vector3(x, 55, z), new T.Vector3(0, -1, 0), 0, 60);
              const hit = ray.intersectObject(model.getObjectByName("k11_musea_podium"), true)[0];
              if (!hit) return null;
              let part = hit.object;
              while (part && !["k11_7f_bohemian_garden", "k11_8f_nature_discovery_park"].includes(part.name))
                part = part.parent;
              return [
                hit.point.y,
                part?.name ?? hit.object.parent.name,
                hit.object.material?.color?.getHexString(),
              ];
            });
          };
          const roof = model.getObjectByName("k11_musea_podium");
          const rays = probes.map(({ name, at: [x, z], group }) => {
            const ray = new THREE.Raycaster(new THREE.Vector3(x, 72, z), new THREE.Vector3(0, -1, 0));
            const hit = ray.intersectObject(roof, true)[0];
            let ancestor = hit?.object;
            while (ancestor && ancestor.name !== group) ancestor = ancestor.parent;
            return {
              name,
              at: [x, z],
              height: hit?.point.y,
              match: !!ancestor,
              actual: hit?.object.parent.name,
              color: hit?.object.material?.color?.getHexString(),
            };
          });

          // Test the planted envelope itself, independent of seasonal leaf tips.
          const screens = ["west_lower_planting", "west_upper_planting"].map(name => model.getObjectByName(name));
          const west = [[16, 11], [39, 20], [16, 2], [39, 10], [29, 15], [16, 19]].map(([z, y]) => {
            const ray = new T.Raycaster(new T.Vector3(-105, y, z), new T.Vector3(1, 0, 0));
            return ray.intersectObjects(screens, false)[0]?.object.name ?? null;
          });
          return { course, rays, west, legacy: window.raycastRoof() };
        },
        { detail, probes },
      );
      const misses = data.rays.filter(
        ({ height, match }, i) => !match || !(height >= probes[i].range[0] && height <= probes[i].range[1]),
      );
      console.log(
        detail,
        "corridor",
        data.course.flat().length,
        "legacy19",
        data.legacy.map(([y]) => y.toFixed(2)).join(","),
        "survey23 misses",
        misses,
      );
      assert.deepEqual(data.course.flat(), []);
      assert.deepEqual(data.west, ["west_lower_planting", "west_upper_planting", null, null, null, null]);
      if (misses.length) process.exitCode = 1;
    }
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
