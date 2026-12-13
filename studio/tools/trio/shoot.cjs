const { chromium } = require("playwright"),
  fs = require("fs");
(async () => {
  const [prefix, host, ...ids] = process.argv.slice(2);
  const b = await chromium.launch({
    executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--enable-gpu", "--use-angle=metal"],
  });
  try {
    const mobile = !!process.env.MOBILE;
    const p = await b.newPage({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 1030 },
      deviceScaleFactor: mobile ? 1.5 : 1,
      isMobile: mobile,
      hasTouch: mobile,
      reducedMotion: "reduce",
    });
    p.on("pageerror", (e) => console.error(e));
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 600));
    });
    if (process.env.HARBOUR) await p.clock.setFixedTime(new Date("2026-12-13T10:09:00+08:00"));
    await p.addInitScript(() => {
      Object.defineProperty(window, "maplibregl", {
        configurable: true,
        set() {},
        get() {
          return {};
        },
      });
      let build;
      Object.defineProperty(window, "buildHongKongLandmark", {
        configurable: true,
        set(x) {
          build = (...a) => (window.obj = x(...a));
        },
        get() {
          return build;
        },
      });
    });
    for (const str of ids) {
      const [id, ...list] = str.split(",");
      await p.goto(host + "?building=" + id, { waitUntil: "domcontentloaded" });
      await p.waitForFunction(() => window.obj, {}, { timeout: 16000 });
      if (process.env.TST && !process.env.THUMB && !mobile)
        await p.addStyleTag({ content: ".model-stage#model-stage{height:789px!important}" });
      if (process.env.THUMB)
        await p.addStyleTag({
          content:
            ".model-stage#model-stage{width:384px!important;height:384px!important;min-height:0!important;}",
        });
      if (process.env.SPECS)
        fs.writeFileSync(
          id + "-views.json",
          JSON.stringify(await p.evaluate(() => obj.userData.detailViews || obj.userData.ifcViews)),
        );
      const views = await p
        .locator("[data-model-view]")
        .evaluateAll((a) => a.map((i) => i.dataset.modelView));
      for (const name of list.length ? list : views) {
        const data = await p.evaluate(
          ({ name, over, force }) => {
            const btn = document.querySelector('[data-model-view="' + name + '"]');
            if (btn && over && force) {
              obj.userData.detailViews[name] = over;
              btn.click();
            } else if (!btn && over) {
              const views = (obj.userData.detailViews ??= obj.userData.ifcViews || {});
              const first = document.querySelector("[data-model-view]");
              views[first.dataset.modelView] = over;
              first.click();
            } else if (btn) btn.click();
            else throw Error(name);
            const canvas = document.querySelector("#model-stage canvas");
            let n = 0;
            obj.traverseVisible((o) => {
              if (o.isMesh)
                n += ((o.geometry.index || o.geometry.attributes.position).count / 3) * (o.count || 1);
            });
            return [n, canvas.toDataURL("image/png").split(",")[1]];
          },
          {
            name,
            force: !!process.env.SOUTH,
            over: process.env.REPLAY ? JSON.parse(fs.readFileSync(id + "-views.json"))[name] : null,
          },
        );
        console.log(id, name, data[0]);
        fs.writeFileSync(prefix + "-" + id + "-" + name + ".png", Buffer.from(data[1], "base64"));
      }
    }
  } finally {
    await b.close();
  }
})();
