# M+、IFC 二期及 K11 MUSEA · 2026-12-13

[三組同機位截圖](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/trio-before-after.png)左為 89167f2，右為本次精修，包含模型、材質及投影改動。舊版沒有的近景沿用新版相機重拍。只比較相同場景，戲院用兩版皆有的 arthouse。完整對照含 18 組，各含地圖和五個單體視角。

| 地標 | 遠景三角面 | 地圖近景三角面 | 桌面首次建立外觀 | 單體相機 |
|---|---:|---:|---:|---:|
| [M+](../../landmarks/mplus.md) | 161,632 | 687,242 | 30 ms | 9 |
| [IFC 二期](../../landmarks/ifc.md) | 115,982 | 483,330 | 36 ms | 10 |
| [K11 MUSEA](../../landmarks/k11.md) | 462,780 | 1,114,850 | 71 ms | 16 |

本地打包版一次 Chrome / Metal 取樣。三角面按場景網格和實例計數，含遮擋部分。首次計時只涵蓋生成器，沒有計入合批、編譯或顯示。桌面 1372 × 890、手機模擬 390 × 844，預熱後各旋轉 15 次的中位渲染間隔約 16.5–17 ms。結果會隨負載改變，低階真機與冷啟動卡頓仍待測。主腳本未壓縮由 1,643,579 增至 1,727,195 bytes。沒有可核實的 token 比例。

- 地圖實際點選、35 個視角按鈕、縮放重返、2D/3D、跨四棟地圖快取上限兩份、單體快取三份後重開、日夜及戲院切換均在桌面和手機模擬通過。中銀獨立重跑 map-lod.cjs 和 verify.cjs，含回差、分解、門廊和拾取。本次地圖保留靜態精細外觀，單體另有局部場景及光影。
- 共用 [makeHKFinishes](../../../src/architectural-finishes.js) 採米制局部座標。各模型自有材質與程序生成紋理，註冊玻璃鍵名須在遠近一致，掛在材質上的 skyline 由 release 回收。模型只取參考圖的造型資訊。玻璃反射、植被、夜景和未有詳圖的細節為近似，地圖相機與單體分別校準。局部 Y 向上，原點及標高見各棟筆記。
- [K11 肋架](../k11-arch.py)為本專案製作。Blender 5.2.3 生成 1,328 頂點、2,652 面並轉軸輸出同步 JS，重建時在倉庫根目錄執行下列指令。網頁只依賴現有 Three.js。若需回退，保留已驗收的生成檔或使用遠景柱梁分支。

```sh
blender -b --factory-startup -P studio/tools/k11-arch.py -- src/landmarks/k11/close/k11-arch.js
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

2026-12-13 以更新過單體視窗的 13ac206 為基準。使用相同的工具、瀏覽器設定與輸出目錄約定，另開空目錄避免覆蓋前次截圖。[單體對照](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/harbour-before-after.png)由原生 WebGL 截圖組成。比較圖以香港 10 時 09 分固定兩版單體指針，實際走時另測。單體畫布 1408 × 789，地圖沿用相同的中心、俯角、方位及縮放。單體有獨立燈光，地圖保留日間外觀。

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
blender -b --factory-startup -P studio/tools/guardians.py -- src/landmarks/hsbc/close/hsbc-bronze.js
blender -b --factory-startup -P studio/tools/roof-loft.py -- src/landmarks/hkcec/close/hkcec-roofs.js
```

## 凌霄閣、ICC、香港文華東方酒店 · 2026-12-13

以 b5a31da 為起點。[同機位截圖](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/ridge-before-after.png)取自 18 組對照，左舊右新。舊版原有視角先拍攝，再借用新相機重拍新增近景。單體 1408 × 789、地圖 1372 × 890 視窗、手機模擬 390 × 844。比較的是各版本的成品，包括模型、燈光、投影與材質。地圖使用相同地理相機，底圖圖磚可能隨載入時間有差異。

| 地標 | 地圖遠景面數 | 近景面數 | 單體視角 | 注意事項 |
|---|---:|---:|---:|---|
| [凌霄閣](../../landmarks/peak.md) | 20,732 | 818,270 | 11 | 沿軌視線、坡面穿出門檻 |
| [ICC](../../landmarks/icc.md) | 245,197 | 691,617 | 11 | 疊邊與凹角、入口、匯演回復 |
| [文華東方](../../landmarks/mandarin.md) | 163,472 | 428,874 | 9 | 窗內景、手機進入近景的門檻 |

沿用上文統計方式，面數包括遮擋和隱藏網格。打包版一次 Chrome / Metal 本機生成近景約 35–107 ms，ICC 須留意首次切換短暫停頓。未實測低階裝置、移動網絡和長時間耗電。手機用瀏覽器模擬。播放測試檢查兩種動態偏好、主動暫停及繼續、離開、關閉和取樣輪軸。匯演驗證相位變化，另核畫面。使用全新輸出目錄，T 指向本資料夾，OLD 和 NEW 以斜線結尾。

```sh
export RIDGE=1
CHECK=1 node "$T/atlas.cjs" "$NEW" final peak icc mandarin
MOBILE=1 CHECK=1 node "$T/atlas.cjs" "$NEW" phone peak icc mandarin
node "$T/links.cjs" "$NEW" final
node "$T/playback.cjs" "$NEW"
SPECS=1 node "$T/shoot.cjs" new "$NEW" peak icc mandarin
MOBILE=1 node "$T/shoot.cjs" mobile "$NEW" peak icc mandarin
REPLAY=1 node "$T/atlas.cjs" "$OLD" old peak icc mandarin
node "$T/shoot.cjs" old "$OLD" peak icc mandarin
REPLAY=1 node "$T/shoot.cjs" old "$OLD" peak,ride,entry icc,seam,dropoff mandarin,taxi,suite,lobby
node "$T/compare.cjs" .
unset RIDGE
```

## 尖沙咀海濱 · 2026-12-13

基準 d2065c5。地圖以新版相機回放，單體用 1408 × 789 畫布，避免按鈕換行改變投影。[定稿三組對照](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/tst-before-after.png)及[街區地圖](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/tst-map.png)。桌面與手機模擬均測試四棟投影點選、12 個街區機位、41 個單體機位、暫停和重開。手機指 390 × 844 的 Chrome 觸控模擬，低階真機仍待驗。中銀另跑 studio/tools/archive/boc-v2 的 map-lod.cjs 與 verify.cjs。

T 為本目錄絕對路徑，HOST 與 OLD 分別指向新舊 site/，網址末尾保留斜線。先用 Blender 重建截面時須在倉庫根目錄執行，其他指令在空白輸出資料夾執行。

```sh
blender -b --factory-startup -P studio/tools/harbour-roofs.py
# 換至輸出資料夾後
export TST=1
SPECS=1 node "$T/shoot.cjs" new "$HOST" tst ferry cultural space
REPLAY=1 node "$T/shoot.cjs" old "$OLD" ferry,hall,gate,grille,shops,lower cultural,landing,entrance,valley,roof,colonnade space,entrance,lobby,ceramic,salisbury,night
CHECK=1 node "$T/atlas.cjs" "$HOST" final tst ferry cultural space clock
MOBILE=1 CHECK=1 node "$T/atlas.cjs" "$HOST" phone tst ferry cultural space clock
node "$T/links.cjs" "$HOST" qa
REPLAY=1 node "$T/atlas.cjs" "$OLD" old tst ferry cultural space
node "$T/compare.cjs" .
```

### 梳士巴利道與藝術館

2026-12-13 以 1cf58e3 作 OLD。T 為此工具資料夾的絕對路徑，HOST 是打包網站，兩個 URL 均以斜線結尾。從空的輸出目錄執行。SOUTH 使用相同的相機重放新舊街區，保留藝術館原先的背景外牆和半島原址。對照中只有地圖及街區有這兩個原址。

```sh
export SOUTH=1 TST=1
SPECS=1 node "$T/shoot.cjs" new "$HOST" peninsula heritage hkmoa tst
REPLAY=1 node "$T/shoot.cjs" old "$OLD" heritage,piazza,fire,colonnade,shops,banyan,chart,cascade,night tst,art,entry,harbour,plan,salisbury,heritage,hotel,night
CHECK=1 node "$T/atlas.cjs" "$HOST" final tst peninsula hkmoa heritage
MOBILE=1 CHECK=1 node "$T/atlas.cjs" "$HOST" phone tst peninsula hkmoa heritage
node "$T/links.cjs" "$HOST" qa
REPLAY=1 node "$T/atlas.cjs" "$OLD" old tst heritage peninsula hkmoa
node "$T/compare.cjs" .
node "$T/south-reel.cjs" "$HOST" | ffmpeg -loglevel error -f image2pipe -vcodec mjpeg -r 24 -i - -vcodec libx264 -pix_fmt yuv420p -crf 17 -movflags +faststart south-preview.mp4
```

在目錄點選和 URL 定位會走不同的程式路徑。兩者都要測，特別是新增地標。舊版首次測試把藝術館和酒店漏填的 focusZoom 傳到 flyTo，出現 failed to invert matrix。補上參數並在 links 加入全目錄有限值檢查。新街區保留雙外觀快取，測七處點選及跨區再入。

### 尖沙咀海濱東段（2026-12-13）

由含 Playwright 的獨立工作目錄執行。下列變數分別指向驗收工具、打包後的本機網站及基準版 `0ce8d3a` 的靜態網站。兩版均服務同一根路徑，網址以斜線結尾。截圖、相機資料和互動頁留在工作目錄。

```sh
CHECK=1 EAST=1 node "$TOOLS/atlas.cjs" "$NEW" final tst avenue regent rosewood k11
MOBILE=1 CHECK=1 EAST=1 node "$TOOLS/atlas.cjs" "$NEW" phone tst avenue regent rosewood k11
EAST=1 node "$TOOLS/links.cjs" "$NEW" final
TST=1 SPECS=1 node "$TOOLS/shoot.cjs" new "$NEW" tst,harbour,dockside,plan,night avenue regent rosewood
TST=1 SOUTH=1 REPLAY=1 node "$TOOLS/shoot.cjs" old "$OLD" tst,harbour,dockside,plan,night
REPLAY=1 node "$TOOLS/atlas.cjs" "$OLD" old tst avenue regent rosewood
EAST=1 node "$TOOLS/compare.cjs" .
```

舊版沒有三處新單體，圖像只做街區四個相機與地圖四個相機的前後比較。舊版使用新版相機參數。地圖測試需連到圖磚服務。街區與目錄的入口分別為海濱按鈕和地標清單，回歸時要分開操作。
