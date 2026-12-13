const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
const [host, prefix] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--enable-gpu", "--use-angle=metal"],
  });
  const errors = [];
  try {
    for (const mobile of [true, false]) {
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 1030 },
        deviceScaleFactor: 1,
        reducedMotion: "reduce",
        hasTouch: mobile,
        isMobile: mobile,
      });
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error" && /THREE|WebGL|Shader/.test(m.text())) errors.push(m.text());
      });
      const wait = async (view) => {
        await p
          .locator('#inspector[open] [aria-pressed=true][data-model-view="' + view + '"]')
          .waitFor({ timeout: 5000 });
        assert(await p.locator("#model-message").isHidden());
      };
      for (const [id, v] of process.env.EAST
        ? [["avenue", "prints"], ["rosewood", "drive"], ["regent", "fountain"], ["tst", "dockside"]]
        : process.env.SOUTH
        ? [
            ["peninsula", "fountain"],
            ["heritage", "shops"],
            ["hkmoa", "entrance"],
            ["tst", "art"],
          ]
        : process.env.TST
          ? [
              ["ferry", "arrival"],
              ["space", "lobby"],
              ["cultural", "landing"],
              ["tst", "deck"],
            ]
          : process.env.RIDGE
            ? [
                ["peak", "ride"],
                ["icc", "show"],
                ["mandarin", "taxi"],
              ]
            : process.env.HARBOUR
              ? [
                  ["hsbc", "stephen"],
                  ["hkcec", "flower"],
                  ["clock", "dial"],
                ]
              : [
                  ["ifc", "canopy"],
                  ["k11", "arches"],
                  ["k11", "marquee"],
                  ["mplus", "tiles"],
                ]) {
        await p.goto(host + "?building=" + id + "&view=" + v, { waitUntil: "domcontentloaded" });
        await wait(v);
        console.log(mobile, id, v);
        if (mobile) await p.screenshot({ path: prefix + "-phone-" + v + ".png" });
      }
      await p.waitForFunction(
        () => document.querySelector("#map").dataset.ready === "true",
        {},
        { timeout: 45000 },
      );
      await p.evaluate(() => {
        for (const place of HK_LANDMARKS) {
          if (
            ![place.focusZoom, place.pinBearing, place.azimuth, ...place.coordinates].every(Number.isFinite)
          )
            throw Error("Incomplete camera for " + place.id);
        }
      });
      for (const [id, v] of process.env.EAST
        ? [["regent", "pool"], ["rosewood", "crown"], ["avenue", "trellis"], ["tst", "stars"]]
        : process.env.SOUTH
        ? [
            ["hkmoa", "folds"],
            ["heritage", "banyan"],
            ["peninsula", "lions"],
            ["heritage", "cascade"],
          ]
        : process.env.TST
          ? [
              ["clock", "night"],
              ["ferry", "grille"],
              ["space", "ceramic"],
              ["cultural", "valley"],
              ["ferry", "gate"],
            ]
          : process.env.RIDGE
            ? [
                ["peak", "station"],
                ["icc", "seam"],
                ["boc", "street"],
                ["mandarin", "night"],
                ["peak", "portal"],
              ]
            : process.env.HARBOUR
              ? [
                  ["hsbc", "night"],
                  ["hkcec", "eaves"],
                  ["boc", "street"],
                  ["clock", "night"],
                  ["hsbc", "stairs"],
                ]
              : [
                  ["ifc", "night"],
                  ["k11", "tickets"],
                  ["boc", "street"],
                  ["mplus", "pergola"],
                  ["k11", "greenhouse"],
                ]) {
        await p.locator("#close-model").click();
        if (id === "tst") await p.locator("#waterfront").click();
        else {
          await p.locator('[data-landmark="' + id + '"]').click();
          await p.locator("#inspect").click({ timeout: 5000 });
        }
        await p.locator('button[data-model-view="' + v + '"]').click({ timeout: 5000 });
        await wait(v);
      }
      console.log(mobile, "studio re-entry passed");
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
