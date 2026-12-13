# M+、IFC 二期及 K11 MUSEA · 2026-12-13

[三組同機位截圖](../../evidence/trio-before-after.png)左為 89167f2，右為本次精修，包含模型、材質及投影改動。舊版沒有的近景沿用新版相機重拍。只比較相同場景，戲院用兩版皆有的 arthouse。完整對照含 18 組，各含地圖和五個單體視角。

| 地標 | 遠景三角面 | 地圖近景三角面 | 桌面首次建立外觀 | 單體相機 |
|---|---:|---:|---:|---:|
| [M+](../../landmarks/mplus.md) | 161,632 | 687,242 | 30 ms | 9 |
| [IFC 二期](../../landmarks/ifc.md) | 115,982 | 483,330 | 36 ms | 10 |
| [K11 MUSEA](../../landmarks/k11.md) | 462,780 | 1,114,850 | 71 ms | 16 |

本地打包版一次 Chrome / Metal 取樣。三角面按場景網格和實例計數，含遮擋部分。首次計時只涵蓋生成器，沒有計入合批、編譯或顯示。桌面 1372 × 890、手機模擬 390 × 844，預熱後各旋轉 15 次的中位渲染間隔約 16.5–17 ms。結果會隨負載改變，低階真機與冷啟動卡頓仍待測。主腳本未壓縮由 1,643,579 增至 1,727,195 bytes。沒有可核實的 token 比例。

- 地圖實際點選、35 個視角按鈕、縮放重返、2D/3D、跨四棟地圖快取上限兩份、單體快取三份後重開、日夜及戲院切換均在桌面和手機模擬通過。中銀獨立重跑 map-lod.cjs 和 verify.cjs，含回差、分解、門廊和拾取。本次地圖保留靜態精細外觀，單體另有局部場景及光影。
- 共用 [makeHKFinishes](../../../dist/architectural-finishes.js) 採米制局部座標。各模型自有材質與程序生成紋理，註冊玻璃鍵名須在遠近一致，掛在材質上的 skyline 由 release 回收。模型只取參考圖的造型資訊。玻璃反射、植被、夜景和未有詳圖的細節為近似，地圖相機與單體分別校準。局部 Y 向上，原點及標高見各棟筆記。
- [K11 肋架](../k11-arch.py)為本專案製作。Blender 5.2.3 生成 1,328 頂點、2,652 面並轉軸輸出同步 JS，重建時在倉庫根目錄執行下列指令。網頁只依賴現有 Three.js。若需回退，保留已驗收的生成檔或使用遠景柱梁分支。

```sh
blender -b --factory-startup -P studio/tools/k11-arch.py -- dist/k11-arch.js
```

## 重跑

先執行 npm run build，將 site/ 與 89167f2 的打包版分別用本地 HTTP 服務提供。在空白輸出目錄執行下列命令。T 指向此工具目錄的絕對路徑，Node 須可載入 Playwright，CHROME 可覆寫 macOS 預設路徑。網址末尾保留斜線。日常改動可用 shoot.cjs 指定單棟、單角度，發佈前完整驗證。

```sh
NEW=http://127.0.0.1:8893/
OLD=http://127.0.0.1:8891/
CHECK=1 node "$T/atlas.cjs" "$NEW" final mplus ifc k11
MOBILE=1 CHECK=1 node "$T/atlas.cjs" "$NEW" phone mplus ifc k11
node "$T/links.cjs" "$NEW" final
node "$T/roof.cjs" "$NEW"
SPECS=1 node "$T/shoot.cjs" new "$NEW" mplus ifc k11
MOBILE=1 node "$T/shoot.cjs" mob "$NEW" mplus ifc k11
REPLAY=1 node "$T/atlas.cjs" "$OLD" old mplus ifc k11
REPLAY=1 node "$T/shoot.cjs" old "$OLD" mplus,tiles,blades,pergola,harbour,portico ifc,fins,facade,canopy,entrance,harbour k11,arches,greenhouse,arthouse,salisbury,threshold
node "$T/compare.cjs" .
```

atlas.cjs 寫出中心、方位、俯角和縮放。shoot.cjs 記錄相機目標、球面角、距離或投影跨度及直幅修正，單體畫布 788 × 480。這兩支程式用途不同，單體截圖會停用底圖，地圖測試使用正常網站。發佈後以正式網址重跑 atlas、links 和 roof。

## 第二組 · 滙豐總行、會展中心新翼、尖沙咀鐘樓

2026-12-13 以更新過單體視窗的 13ac206 為基準。使用相同的工具、瀏覽器設定與輸出目錄約定，另開空目錄避免覆蓋前次截圖。[單體對照](../../evidence/harbour-before-after.png)由原生 WebGL 截圖組成。比較圖以香港 10 時 09 分固定兩版單體指針，實際走時另測。單體畫布 1408 × 789，地圖沿用相同的中心、俯角、方位及縮放。單體有獨立燈光，地圖保留日間外觀。

| 地標 | 遠景三角面 | 近景三角面 | 單體視角 | 對照重點 |
|---|---:|---:|---:|---|
| [滙豐](../../landmarks/hsbc.md) | 188,434 | 695,212 | 11 | 桁架、入口、兩頭銅獅 |
| [會展](../../landmarks/hkcec.md) | 107,402 | 535,392 | 10 | 屋面、簷口、金紫荊 |
| [鐘樓](../../landmarks/clock.md) | 67,244 | 322,182 | 9 | 鐘盤、花崗石、水池 |

地圖使用 Chrome 桌面和 390 × 844 手機模擬。兩者均測試三棟點選、30 個按鈕、2D/3D、旋轉、縮放、跨地標回收及復位，另測近景直達和單體重開。首次生成近景可能有停頓，真機效能仍待測。minute.cjs 用洛杉磯瀏覽器時區，跨香港午夜檢查 3 份鐘樓共 24 枝指針，亦核對三棟幾何有限值、指標範圍、最高點和各一條行人動線。射線是抽樣，不能代表完整通行性。

```sh
export HARBOUR=1
CHECK=1 node "$T/atlas.cjs" "$NEW" final hsbc hkcec clock
MOBILE=1 CHECK=1 node "$T/atlas.cjs" "$NEW" finalph hsbc hkcec clock
node "$T/links.cjs" "$NEW" final
node "$T/minute.cjs" "$NEW"
SPECS=1 node "$T/shoot.cjs" new "$NEW" hsbc hkcec clock
MOBILE=1 node "$T/shoot.cjs" mob "$NEW" hsbc hkcec clock
REPLAY=1 node "$T/atlas.cjs" "$OLD" old hsbc hkcec clock
REPLAY=1 node "$T/shoot.cjs" old "$OLD" hsbc,stephen,orbit,node,stairs,roof hkcec,flower,harbour,skylights,eaves,drive clock,pools,tower,dial,belfry,door
node "$T/compare.cjs" .
unset HARBOUR
```

兩項原創 Blender 資產在倉庫根目錄重建，已用 5.2.3 LTS 驗證。第二條命令另需 Node.js。只發佈生成的幾何與高度修正。瀏覽器無須 Blender 或額外模型下載。

```sh
blender -b --factory-startup -P studio/tools/guardians.py -- dist/hsbc-bronze.js
blender -b --factory-startup -P studio/tools/roof-loft.py -- dist/hkcec-roofs.js
```
