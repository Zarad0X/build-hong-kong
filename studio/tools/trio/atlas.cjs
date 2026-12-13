const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  fs = require("fs");
const [host, prefix, ...places] = process.argv.slice(2);
const mobile = !!process.env.MOBILE,
  check = !!process.env.CHECK;
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--enable-gpu", "--use-angle=metal"],
  });
  const errors = [];
  try {
    const p = await b.newPage({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1372, height: 890 },
      deviceScaleFactor: mobile ? 1.5 : 1.25,
      reducedMotion: "reduce",
      hasTouch: mobile,
      isMobile: mobile,
    });
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    p.on("console", (m) => {
      if (m.type() === "error" && /THREE|WebGL|Shader/.test(m.text())) {
        errors.push(m.text());
        console.log(m.text().slice(0, 500));
      }
    });
    await p.addInitScript(() => {
      let lib, make, build;
      window.qa = {
        moves: {},
        list: {},
        builds: {},
        shots: {},
        visible: () => Object.keys(qa.list).filter((k) => !qa.list[k].base.visible),
      };
      Object.defineProperty(window, "maplibregl", {
        configurable: true,
        set(x) {
          lib = {
            ...x,
            Map: class extends x.Map {
              constructor(o) {
                super(o);
                qa.map = this;
              }
              addLayer(l, b) {
                if (l.id === "landmark-models") {
                  const r = l.render;
                  l.render = function (g, m) {
                    qa.proj = Array.from(m);
                    return r.call(this, g, m);
                  };
                }
                return super.addLayer(l, b);
              }
            },
          };
        },
        get() {
          return lib;
        },
      });
      Object.defineProperty(window, "createLandmarkLod", {
        configurable: true,
        set(x) {
          make = (o, ...args) => {
            const id = o.target.place.id;
            qa.list[id] = o;
            qa.moves[id] = o.target.meshes;
            return x(o, ...args);
          };
        },
        get() {
          return make;
        },
      });
      Object.defineProperty(window, "buildHongKongLandmark", {
        configurable: true,
        set(x) {
          build = (id, mode) => {
            const t = performance.now(),
              obj = x(id, mode);
            if (mode === "mapExterior") {
              qa.builds[id] = (qa.builds[id] || 0) + 1;
              qa.shots[id] = { model: obj, ms: Math.round(performance.now() - t) };
            }
            if (!mode) qa.model = obj;
            return obj;
          };
        },
        get() {
          return build;
        },
      });
    });
    for (const id of places) {
      await p.goto(host + "?map=" + id, { waitUntil: "domcontentloaded" });
      if (process.env.REPLAY) {
        await p.waitForFunction(() => document.querySelector("#map").dataset.ready === "true");
        await p.locator(".atlas").scrollIntoViewIfNeeded();
        await p.evaluate(
          (c) => qa.map.jumpTo({ ...c, padding: { top: 0, right: 0, bottom: 0, left: 0 } }),
          JSON.parse(fs.readFileSync("final-" + id + ".json")),
        );
        await p.waitForTimeout(900);
        await p
          .locator("#map canvas")
          .first()
          .screenshot({ path: prefix + "-map-" + id + ".png" });
        continue;
      }
      if (id === "tst") {
        await p.waitForFunction(
          () =>
            document.querySelector("#map").dataset.ready === "true" &&
            qa.list.clock.scene.getObjectByName("tst_common_ground")?.visible,
          null,
          { timeout: 60000 },
        );
        await p.locator(".atlas").scrollIntoViewIfNeeded();
        const vehicles = await p.evaluate(() => {
          let count = 0;
          qa.list.clock.scene.getObjectByName("tst_common_ground").traverseVisible((o) => {
            if (o.name === "star_ferry_bus_terminus_vehicle" && o.children.length) count++;
          });
          return count;
        });
        assert(vehicles >= 4, "Bus interchange missing from the common street layer");
        await p.waitForTimeout(850);
        await p
          .locator("#map canvas")
          .first()
          .screenshot({ path: prefix + "-map-tst.png" });
        await p.screenshot({ path: prefix + "-overview.png" });
        fs.writeFileSync(
          prefix + "-tst.json",
          JSON.stringify(
            await p.evaluate(() => ({
              zoom: qa.map.getZoom(),
              center: qa.map.getCenter(),
              bearing: qa.map.getBearing(),
              pitch: qa.map.getPitch(),
            })),
          ),
        );
        for (const [name, pt] of Object.entries({
          peninsula: [0, 61, -17],
          hkmoa: [3, 20, 19],
          heritage: [-1, 19, 1],
          avenue: [-34, 0, 4],
          regent: [0, 30, 14],
          rosewood: [0, 98, 20],
          k11: [16, 23, 5],
          ferry: [47, 6, 33],
          clock: [0, 23, 0],
          cultural: [-10, 19, -10],
          space: [18, 16, -2],
        })) {
          const [x, y] = await p.evaluate(
            ([name, [x, h, z]]) => {
              const item = qa.list[name].target.place,
                c = maplibregl.MercatorCoordinate.fromLngLat(item.coordinates);
              const v = new THREE.Vector3(x, h, z)
                .applyAxisAngle(new THREE.Vector3(0, 1, 0), (-item.heading * Math.PI) / 180)
                .multiplyScalar(c.meterInMercatorCoordinateUnits())
                .add(new THREE.Vector3(c.x, 0, c.y));
              const q = new THREE.Vector3(v.x, v.z, v.y).applyMatrix4(new THREE.Matrix4().fromArray(qa.proj));
              const r = qa.map.getCanvas().getBoundingClientRect();
              return [r.x + ((1 + q.x) * r.width) / 2, r.y + ((1 - q.y) * r.height) / 2];
            },
            [name, pt],
          );
          if (mobile) await p.waitForTimeout(490);
          console.log(name, x, y);
          if (mobile) await p.touchscreen.tap(x, y);
          else await p.mouse.click(x, y);
          await p.locator("dialog[open]").waitFor({ timeout: 6000 });
          assert.equal(
            await p.locator("#model-name").textContent(),
            await p.evaluate((name) => qa.list[name].target.place.name, name),
          );
          assert(await p.locator("#model-message").isHidden());
          await p.locator("#close-model").click();
        }
        await p.locator("#waterfront").click();
        await p.screenshot({ path: prefix + "-tst-panel.png" });
        for (const v of await p.locator("[data-model-view]").all()) {
          await v.click();
          assert.equal(await v.getAttribute("aria-pressed"), "true");
        }
        await p.locator(".district-link").first().click();
        await p.locator('[data-model-view="arrival"]').click();
        const ship = () => p.evaluate(() => qa.model.getObjectByName("star_ferry_northern_star").position.z);
        const z = await ship();
        await p.locator("[data-playback]").click();
        await p.waitForTimeout(760);
        await p.locator("[data-playback]").click();
        const z1 = await ship();
        assert(z1 < z);
        await p.waitForTimeout(290);
        assert.equal(z1, await ship());
        await p.locator(".district-link").click();
        await p.locator('[data-model-view="pools"]').click();
        assert(await p.locator("#model-message").isHidden());
        await p.locator("#close-model").click();
        console.log("district, click, pause and return passed");
        continue;
      }
      await p.waitForFunction(
        (id) => document.querySelector("#map").dataset.ready === "true" && qa.visible().includes(id),
        id,
        { timeout: 45000 },
      );
      await p.locator(".atlas").scrollIntoViewIfNeeded();
      await p.waitForTimeout(350);
      const map = p.locator("#map canvas").first();
      await map.screenshot({ path: prefix + "-map-" + id + ".png" });
      const [stats, camera, probe] = await p.evaluate((id) => {
        const { model, ms } = qa.shots[id],
          { target, base } = qa.list[id];
        function stats(obj) {
          let tri = 0,
            draw = 0;
          obj.traverse((o) => {
            if (o.isMesh) {
              draw++;
              tri += ((o.geometry.index || o.geometry.attributes.position).count / 3) * (o.count || 1);
            }
          });
          return { tri, draw };
        }
        const r = qa.map.getCanvas().getBoundingClientRect(),
          m = new THREE.Matrix4().fromArray(qa.proj);
        const c = maplibregl.MercatorCoordinate.fromLngLat(target.place.coordinates);
        const s = c.meterInMercatorCoordinateUnits();
        const [x, h, z] = {
          peak: [0, 17, 0],
          icc: [0, 34, 0],
          mandarin: [0, 27, 0],
          peninsula: [0, 61, -17],
          hkmoa: [3, 20, 19],
          heritage: [-1, 19, 1],
          avenue: [-34, 0, 4],
          regent: [0, 30, 14],
          rosewood: [0, 98, 20],
          ferry: [47.76, 7, 43],
          cultural: [10, 20, -20],
          space: [18, 11, 1],
          hsbc: [0, 38, -26],
          hkcec: [-7, 18, 46],
          clock: [0, 20, 0],
          mplus: [0, 54, 0],
          ifc: [0, 32, 0],
          k11: [-54, 15, -6],
          boc: [0, 26, 0],
        }[id];
        const v = new THREE.Vector3(x, h, z).applyAxisAngle(
          new THREE.Vector3(0, 1, 0),
          (-target.place.heading * Math.PI) / 180,
        );
        v.multiplyScalar(s).add(new THREE.Vector3(c.x, 0, c.y));
        const q = new THREE.Vector3(v.x, v.z, v.y).applyMatrix4(m);
        return [
          {
            ms,
            far: stats(base),
            near: stats(model),
            index: qa.moves[id] !== target.meshes,
            vis: qa.visible(),
          },
          {
            zoom: qa.map.getZoom(),
            center: qa.map.getCenter(),
            bearing: qa.map.getBearing(),
            pitch: qa.map.getPitch(),
          },
          { x: r.left + (q.x + 1) * 0.5 * r.width, y: r.top + (1 - q.y) * 0.5 * r.height },
        ];
      }, id);
      console.log(id, JSON.stringify(stats), probe);
      fs.writeFileSync(prefix + "-" + id + ".json", JSON.stringify(camera));
      assert(stats.index && stats.vis.length <= 2);
      if (!check) continue;
      if (mobile) await p.touchscreen.tap(probe.x, probe.y);
      else {
        await p.mouse.move(probe.x, probe.y);
        await p.mouse.click(probe.x, probe.y);
      }
      await p.locator("dialog[open]").waitFor({ timeout: 5000 });
      assert.equal(await p.evaluate(() => qa.model.name), id);
      const count = await p.evaluate(() => {
        const views = [...document.querySelectorAll("[data-model-view]")];
        for (const btn of views) {
          btn.click();
          if (btn.getAttribute("aria-pressed") !== "true") throw Error(btn.innerText);
        }
        views[0].click();
        return views.length;
      });
      console.log("views", id, count);
      await p.locator("#close-model").click();
      await p.locator("#mode").click();
      await p.waitForFunction(() => qa.visible().length === 0);
      await p.locator("#mode").click();
      await p.waitForFunction((id) => qa.visible().includes(id), id);
      const time = await p.evaluate(async (id) => {
        const map = qa.map,
          start = map.getBearing(),
          ms = [];
        for (let i = 0; i < 15; i++) {
          const t = performance.now();
          await new Promise((resolve) => {
            map.once("render", resolve);
            map.jumpTo({ bearing: start + i * 3.45 });
          });
          ms.push(performance.now() - t);
        }
        return ms.sort((a, b) => a - b)[7];
      }, id);
      console.log("warm rotation median", time);
      await p.evaluate(() => qa.map.jumpTo({ zoom: 13.4 }));
      await p.waitForFunction(() => qa.visible().length === 0);
      await p.evaluate((camera) => qa.map.jumpTo(camera), camera);
      await p.waitForFunction((id) => qa.visible().includes(id), id);
      assert.equal(await p.evaluate((id) => qa.builds[id], id), 1);
    }
    if (check && process.env.EAST) {
      // Zoom in on both ends. A single marker at the elbow is outside the frame.
      for (const [east, south] of [[279.3, 63.5], [643, -184]]) {
        await p.evaluate(([x, z]) => qa.map.jumpTo({
          center: [114.170219 + x / 103005, 22.293742 - z / 111319.49],
          zoom: 19.1,
        }), [east, south]);
        await p.waitForFunction(() => qa.visible().includes("avenue"), null, { timeout: 6500 });
        console.log("boardwalk", east, await p.evaluate(() => qa.visible()));
      }
    }
    if (check) {
      for (const id of process.env.EAST
        ? ["avenue", "regent", "rosewood", "k11", "clock", "boc", "avenue"]
        : process.env.SOUTH
        ? ["peninsula", "heritage", "hkmoa", "clock", "boc", "ifc", "peninsula"]
        : process.env.TST
          ? ["ferry", "space", "cultural", "clock", "boc", "ifc", "ferry"]
          : process.env.RIDGE
            ? ["peak", "icc", "mandarin", "ifc", "clock", "peak"]
            : process.env.HARBOUR
              ? ["hsbc", "ifc", "hkcec", "k11", "boc", "clock", "hsbc"]
              : ["mplus", "ifc", "k11", "boc", "mplus"]) {
        await p.evaluate(
          (id) =>
            qa.map.jumpTo({
              center: HK_LANDMARKS.find((k) => k.id === id).coordinates,
              zoom: id === "clock" ? 19.5 : 18.2,
            }),
          id,
        );
        await p.waitForFunction((id) => qa.visible().includes(id), id, { timeout: 6500 });
        assert(await p.evaluate(() => Object.values(qa.shots).filter((o) => o.model.parent).length <= 2));
      }
      console.log("cache", await p.evaluate(() => qa.builds));
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
