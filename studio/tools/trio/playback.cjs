const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
const [host] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--enable-gpu", "--use-angle=metal"],
  });
  try {
    const errors = [];
    for (const reducedMotion of ["reduce", "no-preference"]) {
      const p = await b.newPage({ reducedMotion, viewport: { width: 1360, height: 900 } });
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error" && /WebGL|Shader|THREE/.test(m.text())) errors.push(m.text());
      });
      await p.addInitScript(() => {
        let make;
        Object.defineProperty(window, "buildHongKongLandmark", {
          configurable: true,
          get: () => make,
          set: (build) => {
            make = (id, detail) => {
              const o = build(id, detail);
              if (!detail) {
                window.landmark = o;
                window.calls = 0;
                const advance = o.userData.advancePreview;
                o.userData.advancePreview = (t) => {
                  calls++;
                  window.time = t;
                  advance(t);
                };
              }
              return o;
            };
          },
        });
      });
      for (const [id, view, reset] of [
        ["peak", "ride", "ridge"],
        ["peak", "portal", "track"],
        ["icc", "show", "night"],
      ]) {
        await p.goto(host + "?building=" + id + "&view=" + view, { waitUntil: "domcontentloaded" });
        const control = p.locator("[data-playback]");
        await control.waitFor({ timeout: 9000 });
        assert.equal(await control.textContent(), reducedMotion === "reduce" ? "播放動畫" : "暫停動畫");
        if (reducedMotion === "reduce") await control.click();
        await p.waitForFunction(() => window.time > 0.27);
        await control.click();
        const sample = () => p.evaluate(() => [calls, window.time]);
        const first = await sample();
        await p.waitForTimeout(210);
        assert.deepEqual(await sample(), first);
        await control.click();
        await p.waitForFunction((t) => window.time > t + 0.14, first[1]);
        await control.click();
        if (reducedMotion === "reduce") {
          const frames = await p.evaluate((view) => {
            const root = landmark,
              train = root.getObjectByName("peak_sixth_generation_tram");
            const exposure = root.getObjectByName("icc_harbour_waves");
            const data = [];
            for (let i = 0; i <= 320; i++) {
              root.userData.advancePreview(i / 10);
              if (train) {
                train.updateMatrixWorld(true);
                const q = train.position;
                if (Math.abs(q.z - 13.03 - 0.0132 * q.x) > 1e-6) throw Error("track centre");
                for (const axle of train.children.filter((o) => o.name === "peak_running_gear")) {
                  const { x, y } = new THREE.Vector3(
                    axle.children[0].instanceMatrix.array[12],
                    0,
                    0,
                  ).applyMatrix4(axle.matrixWorld);
                  const grade =
                    x < 27 ? -0.192 - 0.055 * x : -1.677 - 0.138 * (x - 27) - 0.00055 * (x - 27) ** 2;
                  if (Math.abs(y - 0.368 - grade) > 0.015)
                    throw Error("wheel error at " + x + " " + (y - 0.368 - grade));
                }
                data.push(q.x);
              } else data.push(exposure.children[0].material.uniforms.phase.value);
            }
            return [Math.min(...data), Math.max(...data)];
          }, view);
          console.log(view, frames);
          assert(frames[1] - frames[0] > 9);
        }
        await p.locator('[data-model-view="' + reset + '"]').click();
        assert.equal(await control.count(), 0);
        const last = await sample();
        await p.waitForTimeout(140);
        assert.deepEqual(await sample(), last);
        await p.locator('[data-model-view="' + view + '"]').click();
        if (reducedMotion === "reduce") await control.click();
        await p.locator("#close-model").click();
        const done = await sample();
        await p.waitForTimeout(170);
        assert.deepEqual(await sample(), done);
        console.log(reducedMotion, view, "pause/resume, reset, close OK");
      }
      await p.close();
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
