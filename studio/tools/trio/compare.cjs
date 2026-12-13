const { chromium } = require("playwright"),
  fs = require("fs"),
  path = require("path"),
  assert = require("node:assert/strict");
const out = path.resolve(
  process.argv[2] || ".",
  process.env.EAST ? "east-before-after" : process.env.SOUTH
    ? "south-before-after"
    : process.env.TST
      ? "tst-before-after"
      : process.env.RIDGE
        ? "ridge-before-after"
        : process.env.HARBOUR
          ? "harbour-before-after"
          : "trio-before-after",
);
const series = process.env.EAST
  ? [
      ["tst", "尖沙咀海濱", {dockside: "維港東段", harbour: "全景", plan: "平面", night: "夜景", map: "地圖"}],
      ["avenue", "星光大道", {map: "地圖近景"}],
      ["regent", "香港麗晶酒店", {map: "地圖近景"}],
      ["rosewood", "香港瑰麗酒店", {map: "地圖近景"}],
    ]
  : process.env.SOUTH
  ? [
      [
        "tst",
        "尖沙咀街區",
        {
          art: "藝術館海旁",
          entry: "藝術館入口",
          harbour: "全景",
          map: "地圖",
          plan: "俯視",
          salisbury: "梳士巴利道",
          heritage: "古蹟群",
          hotel: "半島車庭",
          night: "夜景",
        },
      ],
      [
        "heritage",
        "1881 Heritage",
        {
          piazza: "海圖廣場",
          map: "地圖近景",
          fire: "舊消防局",
          colonnade: "主樓拱廊",
          shops: "拱廊店面",
          banyan: "迴梯",
          chart: "海圖",
          cascade: "庭園水牆",
          night: "夜景",
        },
      ],
      ["peninsula", "半島酒店", { map: "地圖近景" }],
      ["hkmoa", "香港藝術館", { map: "地圖近景" }],
    ]
  : process.env.TST
    ? [
        [
          "ferry",
          "尖沙咀天星碼頭",
          {
            hall: "候船通道",
            map: "地圖近景",
            gate: "灣仔閘口",
            grille: "星形窗花",
            shops: "碼頭商舖",
            lower: "下層船艙",
          },
        ],
        [
          "cultural",
          "香港文化中心",
          {
            landing: "大堂門廊",
            map: "地圖近景",
            entrance: "梳士巴利道",
            valley: "雙翼天窗",
            roof: "兩翼屋面",
            colonnade: "柱廊",
          },
        ],
        [
          "space",
          "香港太空館",
          {
            entrance: "紅磚台階",
            map: "地圖近景",
            lobby: "入口門扇",
            ceramic: "穹頂接縫",
            salisbury: "全景",
            night: "夜景",
          },
        ],
      ]
    : process.env.RIDGE
      ? [
          [
            "peak",
            "山頂凌霄閣",
            {
              ridge: "山脊全景",
              map: "地圖近景",
              ride: "纜車斜軌",
              station: "上站月台",
              entry: "廣場門廊",
              night: "夜景",
            },
          ],
          [
            "icc",
            "環球貿易廣場",
            {
              atrium: "九龍站中庭",
              map: "地圖近景",
              seam: "斜疊幕牆",
              crown: "塔冠",
              dropoff: "酒店車廊",
              tail: "龍尾雨棚",
            },
          ],
          [
            "mandarin",
            "文華東方酒店",
            {
              taxi: "抵埗",
              map: "地圖近景",
              connaught: "全幢",
              arrival: "正門",
              suite: "窗內陳設",
              lobby: "門廳",
            },
          ],
        ]
      : process.env.HARBOUR
        ? [
            [
              "hsbc",
              "滙豐總行大廈",
              {
                stephen: "德輔道銅獅",
                map: "地圖近景",
                orbit: "整幢",
                node: "懸掛桁架",
                stairs: "玻璃天花與扶梯",
                roof: "屋頂吊臂",
              },
            ],
            [
              "hkcec",
              "香港會議展覽中心",
              {
                flower: "金紫荊雕塑",
                map: "地圖近景",
                harbour: "維港立面",
                skylights: "屋脊與天窗",
                eaves: "翼尖與弧形玻璃",
                drive: "博覽道雨棚",
              },
            ],
            [
              "clock",
              "尖沙咀鐘樓",
              {
                pools: "水池步道",
                map: "地圖近景",
                tower: "全塔",
                dial: "羅馬數字鐘盤",
                belfry: "八角鐘亭",
                door: "舊站門廊",
              },
            ],
          ]
        : [
            [
              "mplus",
              "M+ 博物館",
              {
                pergola: "天台廊架",
                map: "地圖近景",
                harbour: "維港立面",
                tiles: "筒形陶瓦",
                blades: "陶瓦百葉",
                portico: "入口門廊",
              },
            ],
            [
              "ifc",
              "國際金融中心二期",
              {
                entrance: "金融街入口",
                map: "地圖近景",
                harbour: "全塔",
                facade: "轉角幕牆",
                canopy: "玻璃雨棚",
                fins: "塔冠金屬翼",
              },
            ],
            [
              "k11",
              "K11 MUSEA",
              {
                arches: "七樓花園廊架",
                map: "地圖近景",
                salisbury: "梳士巴利道",
                threshold: "沿街門面",
                greenhouse: "八樓溫室",
                arthouse: "K11 Art House",
              },
            ],
          ];
const src = (f) => "data:image/png;base64," + fs.readFileSync(f + ".png", "base64");
const data = series.map(([id, title, shots]) => [
  id,
  title,
  Object.entries(shots).map(([v, label]) => [
    v,
    label,
    ...(v === "map"
      ? ["old-map-" + id, "final-map-" + id]
      : ["old-" + id + "-" + v, "new-" + id + "-" + v]
    ).map(src),
  ]),
]);
const css = `*{box-sizing:border-box}body{margin:0;background:#0c1922;color:#f4f4eb;font:16px/1.55 system-ui,sans-serif}main{width:min(100% - 32px,1080px);margin:24px auto}header,nav,footer{display:flex;align-items:center;gap:8px;flex-wrap:wrap}header,footer{justify-content:space-between}small,a{color:#8ddacb;font-weight:600;letter-spacing:1px}h1{font-size:clamp(22px,4vw,32px);margin:0}button{border:1px solid #38505d;border-radius:5px;padding:7px 12px;color:inherit;background:transparent;font:inherit;cursor:pointer}button:hover{border-color:#8ddacb}button[aria-pressed=true]{background:#8ddacb;border-color:#8ddacb;color:#0c1922}nav,footer{margin:12px 0;font-size:14px}article{position:relative;overflow:hidden;border-radius:8px;--x:50%;height:min(59vh,652px);min-height:275px}img{display:block;background:radial-gradient(#344f5c,#11212c);object-fit:contain}article img{position:absolute;width:100%;height:100%}#before{clip-path:inset(0 calc(100% - var(--x)) 0 0)}#split{position:absolute;left:var(--x);height:100%;border-left:2px solid #fff;pointer-events:none}#split:after{content:'‹  ›';position:absolute;top:50%;left:-1px;transform:translate(-50%,-50%);background:#fff;color:#10242d;border-radius:50%;font:bold 23px/40px system-ui;text-align:center;width:40px}input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}article:focus-within{outline:2px solid #8ddacb}span{position:absolute;bottom:12px;left:12px;padding:5px 12px;background:#0b1c25dc;border-radius:4px;font-size:13px}span+span{left:auto;right:12px}footer{color:#a9bcc5}@media(max-width:620px){main{margin:16px auto;width:calc(100% - 20px)}button{font-size:13px;padding:5px 8px}article{height:65vw}article.map{height:84vw}nav{gap:5px}}`;
function save() {
  fs.writeFileSync(
    out + ".html",
    `<!doctype html><html lang="zh-HK"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>香港建築細讀 · 新舊對照</title><style>${css}</style><main>
<header><h1>香港建築細讀</h1><small>BUILD HONG KONG　/　2026.12.13</small></header>
<nav id="places" aria-label="選擇建築"></nav><nav id="angles" aria-label="選擇視角"></nav>
<article><img id="after" alt="精修後"><img id="before" alt="精修前"><div id="split"></div><span>精修前</span><span>精修後</span><input aria-label="拖動比較新舊版本" type="range" min="0" max="100" value="50" step=".1"></article>
<footer>左右拖動分界線，比較同一機位的模型與光影。<a target="_blank" rel="noopener">開啟線上模型 ↗</a></footer></main>
<script>const data=${JSON.stringify(data)};
const el=s=>document.querySelector(s),art=el('article'),range=el('input');
range.oninput=()=>art.style.setProperty('--x',range.value+'%');
function menu(t,items,fn){const root=el(t);root.replaceChildren();items.forEach(([id,label],i)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>{for(const j of root.children)j.setAttribute('aria-pressed',j===b);fn(items[i])};root.append(b)});root.firstChild.click()}
menu('#places',data,([id,title,views])=>menu('#angles',views,([v,label,a,b])=>{el('#before').src=a;el('#after').src=b;art.classList.toggle('map',v==='map');el('a').href='https://zarad0x.github.io/build-hong-kong/?'+(v==='map'?'map='+id:'building='+id+'&view='+v);range.value=50;range.oninput()}))</script></html>`,
  );
}
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  });
  try {
    const p = await b.newPage({ viewport: { width: 1648, height: 1750 } });
    // Keep the PNG evidence intact and encode just the portable comparison.
    if (process.env.SOUTH || process.env.EAST) {
      for (const [, , shots] of data)
        for (const row of shots)
          for (const j of [2, 3]) {
            row[j] = await p.evaluate(async (src) => {
              const img = new Image();
              img.src = src;
              await img.decode();
              const c = document.createElement("canvas");
              c.width = img.width;
              c.height = img.height;
              c.getContext("2d").drawImage(img, 0, 0);
              return c.toDataURL("image/webp", 0.942);
            }, row[j]);
          }
    }
    save();
    await p.setContent(
      '<meta charset="utf-8"><style>' +
        css +
        "body{padding:28px}h2{font-size:21px;margin:19px 0 8px}section{display:grid;grid-template-columns:1fr 1fr;gap:16px}img{width:788px}small{font-size:17px}header{border-bottom:1px solid #38505d;padding-bottom:13px}</style><header><h1>香港建築細讀　·　同機位對照</h1><small>精修前　／　精修後　　　2026.12.13</small></header>" +
        data
          .map(
            ([id, title, [[v, label, a, b]]], i) =>
              "<h2><small>0" +
              (i + 1) +
              "　</small>" +
              title +
              "　·　" +
              label +
              '</h2><section><img src="' +
              a +
              '"><img src="' +
              b +
              '"></section>',
          )
          .join(""),
    );
    await p.screenshot({ path: out + ".png", fullPage: true });
    await p.goto("file://" + out + ".html");
    for (let i = 0; i < data.length; i++) {
      await p.locator("#places button").nth(i).click();
      for (let j = 0; j < data[i][2].length; j++) {
        await p.locator("#angles button").nth(j).click();
        assert((await p.locator("a").getAttribute("href")).includes(data[i][0]));
        await p.evaluate(() => Promise.all([...document.images].map((im) => im.decode())));
        if (process.env.TST || process.env.SOUTH || process.env.EAST)
          assert(
            await p.evaluate(() => document.images[0].naturalHeight === document.images[1].naturalHeight),
          );
        assert(await p.evaluate(() => document.images[0].naturalWidth === document.images[1].naturalWidth));
      }
    }
    await p.locator("input").press("ArrowRight");
    assert.equal(await p.locator("input").inputValue(), "50.1");
    await p.setViewportSize({ width: 390, height: 844 });
    await p.locator("#places button").first().click();
    await p.locator("#angles button").nth(1).click();
    assert(await p.evaluate(() => document.body.scrollWidth <= 390));
    console.log(
      data.reduce((n, r) => n + r[2].length, 0),
      "pairs, range, links and mobile width checked",
    );
  } finally {
    await b.close();
  }
})();
