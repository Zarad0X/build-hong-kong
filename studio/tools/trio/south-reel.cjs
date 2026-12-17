const { chromium } = require("playwright"),
  fs = require("fs");
(async () => {
  const b = await chromium.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--enable-gpu", "--use-angle=metal"],
  });
  const p = await b.newPage({ reducedMotion: "reduce" });
  try {
    await p.addInitScript(() => {
      Object.defineProperty(window, "maplibregl", { get: () => ({}), set() {} });
    });
    await p.goto(process.argv[2] || "http://127.0.0.1:8893/", { waitUntil: "domcontentloaded" });
    // The district's members load on demand (src/loader.js); fetch them before building it.
    await p.waitForFunction(() => window.HK_LOADER);
    await p.evaluate(() => HK_LOADER.load("tst", "close"));
    await p.evaluate(() => {
      const T = THREE,
        W = 1440,
        H = 810,
        C = document.createElement("canvas");
      C.width = W;
      C.height = H;
      const c = C.getContext("2d"),
        r = new T.WebGLRenderer({ antialias: true, alpha: true });
      r.setSize(W, H);
      r.toneMapping = T.ACESFilmicToneMapping;
      const sc = new T.Scene(),
        o = buildHongKongLandmark("tst"),
        f = o.getObjectByName("ferry");
      const sky = new T.HemisphereLight(0xd8edff, 0x717f86, 1.6),
        key = new T.DirectionalLight(0xffead0, 2.7),
        rim = new T.DirectionalLight(0xb5e1ff, 1);
      key.shadow.mapSize.set(3072, 3072);
      key.shadow.bias = -0.00014;
      key.shadow.normalBias = 0.022;
      r.shadowMap.type = T.PCFSoftShadowMap;
      r.shadowMap.autoUpdate = false;
      sc.add(sky, key, key.target, rim, o);
      rim.position.set(135, 190, -100);
      const views = [
        ["harbour", "尖沙咀海濱", "TSIM SHA TSUI WATERFRONT", 3.5, -0.36, -0.136],
        ["fountain", "半島酒店  ·  車庭", "THE PENINSULA", 3.5, -0.21, 0.16, "peninsula"],
        ["veranda", "藍白條紋簷篷", "THE PENINSULA  /  VERANDAH", 2.5, -0.335, -0.06, "peninsula"],
        ["heritage", "前水警總部建築群", "1881 HERITAGE", 3.5, 0.57, 0.26],
        ["shops", "海圖廣場  ·  石砌拱廊", "1881 HERITAGE  /  PIAZZA", 3, -0.74, -0.23, "heritage"],
        ["art", "香港藝術館", "HONG KONG MUSEUM OF ART", 3.5, 0.36, 0.07],
        ["folds", "折面外牆", "HONG KONG MUSEUM OF ART  /  FACADE", 2.5, 1.21, 0.82, "hkmoa"],
        ["entry", "玻璃空橋", "HONG KONG MUSEUM OF ART  /  ENTRY", 2.5, 2.62, 2.91],
        ["night", "維港夜色", "VICTORIA HARBOUR", 3.5, -0.33, -0.05],
      ];
      let prev = -1,
        cam,
        spec,
        target;
      window.renderTST = (i, t) => {
        const [v, zh, en, d, start, end] = views[i],
          part = views[i][6] ? o.getObjectByName(views[i][6]) : o;
        if (i !== prev) {
          prev = i;
          o.userData.setPreviewView(v);
          if (v === "pier") f.userData.setPreviewView("arrival");
          spec = part.userData.detailViews[v];
          target = new T.Vector3(...spec.target);
          if (v === "pier") target.set(-180, 5, 27);
          const night = v === "night";
          key.castShadow = r.shadowMap.enabled = !night && v !== "pier";
          key.intensity = night ? 0.43 : 2.74;
          sky.intensity = night ? 0.78 : 1.49;
          rim.intensity = night ? 0.39 : 0.88;
          const R = part === o ? 347 : 65;
          key.target.position.copy(part.localToWorld(target.clone()));
          key.position.set(-176, 175, 145).add(key.target.position);
          Object.assign(key.shadow.camera, { left: -R, right: R, bottom: -R, top: R, near: 1, far: 670 });
          key.shadow.camera.updateProjectionMatrix();
          r.shadowMap.needsUpdate = true;
          r.toneMappingExposure = night ? 1.11 : 1.04;
          const w = Math.max(spec.frameWidth * 1.043, spec.span * 1.9) || 0,
            h = (w * H) / W;
          cam = w
            ? new T.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 2200)
            : new T.PerspectiveCamera(spec.fieldOfView, W / H, 0.12, 960);
        }
        const u = t * t * (3 - 2 * t),
          theta = start + (end - start) * u;
        if (v === "pier") f.userData.advancePreview(1.24 + t * 10.1);
        const dist =
          v === "hall"
            ? 16 - 7 * u
            : v === "pier"
              ? 173 - 36 * u
              : spec.distance
                ? spec.distance * (1.013 - 0.025 * u)
                : 890;
        const eye = target.clone().add(new T.Vector3().setFromSphericalCoords(dist, spec.phi, theta));
        cam.position.copy(part.localToWorld(eye));
        cam.lookAt(part.localToWorld(target.clone()));
        r.render(sc, cam);
        const g = c.createRadialGradient(W * 0.53, 332, 0, W * 0.53, 375, 820);
        g.addColorStop(0, v === "night" ? "#1f3746" : "#38525e");
        g.addColorStop(1, "#101e28");
        c.fillStyle = g;
        c.fillRect(0, 0, W, H);
        c.drawImage(r.domElement, 0, 0);
        const fade = c.createLinearGradient(0, 645, 0, H);
        fade.addColorStop(0, "#07182600");
        fade.addColorStop(1, "#071826f4");
        c.fillStyle = fade;
        c.fillRect(0, 645, W, H - 645);
        c.fillStyle = "#ffdfaa";
        c.font = "600 17px Arial";
        c.fillText("0" + (i + 1) + "     /     " + en, 43, 723);
        c.fillStyle = "#fff";
        c.font = "600 33px system-ui";
        c.fillText(zh, 41, 771);
        c.font = "600 17px Arial";
        c.fillStyle = "#dbdfdc";
        c.fillText("BUILD HONG KONG", 1229, 772);
        return C.toDataURL("image/jpeg", 0.94).split(",")[1];
      };
      window.durs = views.map((v) => v[3] * 24);
    });
    const dur = await p.evaluate(() => durs);
    for (let i = 0; i < dur.length; i++)
      for (let j = 0; j < dur[i]; j++) {
        if (process.env.TEST && j !== 0 && j !== dur[i] - 1) continue;
        const data = Buffer.from(
          await p.evaluate(([i, t]) => renderTST(i, t), [i, j / (dur[i] - 1)]),
          "base64",
        );
        if (j === 0 || j === dur[i] - 1)
          fs.writeFileSync("take" + i + "-" + (j === 0 ? 0 : 1) + ".jpg", data);
        if (!process.env.TEST && !process.stdout.write(data))
          await new Promise((r) => process.stdout.once("drain", r));
      }
  } finally {
    await b.close();
  }
})();
