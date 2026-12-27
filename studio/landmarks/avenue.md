# 星光大道 · Avenue of Stars

2026-12-13　基準版本 `0ce8d3a`。沿藝術館外的海堤伸出，繞過麗晶再轉向維港東段。四組弧形花架由縱肋和橫肋交織，扶欄有手印銘牌，木亭以逐根木條繞過窗口。

## 配準與範圍

WGS84 經度 114.17474305，緯度 22.29304131，登記朝向 0°。沿用文化中心局部米制座標，+X 向東、+Z 向南，轉向後以建築自身為準。海旁步道為 0，水面為 −2.48 米。棧道中心線按 OSM 667356811 的折點簡化。闊約 14–18 米，靠近麗晶的短橋按 667673539 定位，估寬 7.45 米。橋墩、燈柱和種植槽按照片布置。

- [景觀設計及平面](<https://www.fieldoperations.net/project/avenue-of-the-stars>)
- [曲面花架結構](<https://www.eocengineers.com/projects/avenue-of-stars-salisbury-gardens-398/>)
- [海旁小亭](<https://www.e-architect.com/hong-kong/harbour-kiosk-by-the-entrance-to-the-avenue-of-stars-hong-kong>)
- [棧道走線](<https://www.openstreetmap.org/way/667356811>)
- [OpenStreetMap 667673539](<https://www.openstreetmap.org/way/667673539>)
- [OpenStreetMap 1103355691](<https://www.openstreetmap.org/way/1103355691>)

照片及影像服務列在[來源索引](../../src/landmarks/avenue/sources.md)，用作外觀對照，沒有在網頁分發。掌印、銘牌刻字和紀念雕塑為原創示意，沒有逐位複製影星手印、名單及肖像。

## 與中銀定稿對照

[生成器](../../src/landmarks/avenue/avenue-of-stars.js)以 Three.js 配合 [kowloon-parts](../../src/shared/kowloon-parts.js) 繪製，隨機種子 667356811。固定幾何採實例及曲面合批。與[中銀](boc.md)一樣，遠景保留辨識輪廓，中景借用材質，近景同步換外觀和點選網格。街區共用地面，只有單體能獨自選擇細節視角。

- 地圖 `?map=avenue` 的遠景 77,042 個三角形，近景 451,862 個三角形、50 個網格，按實例展開計數。近景保留小部件，地圖沒有單體的棚燈。
- 單體 `?building=avenue&view=trellis` 與 `view=prints`，街區 `?building=tst&view=stars`。相機數值見生成器的 `detailViews`，正交採跨度，透視採距離與垂直視角。
- [同機位前後](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/east-before-after.png)對照街區和地圖。舊版沒有此單體。[單體細節](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/east-details.png)列出各處近景。

## 驗收與迭代

本機打包版 Chrome 桌面 1372 × 890 與觸控模擬 390 × 844，檢查街區十一處點選、單體預設、旋轉、縮放回切、2D／3D、深連結和重開。未在低階手機實機測量。驗收命令見[海濱回歸工具](https://github.com/Zarad0X/build-hong-kong/blob/baf7103cc0f110a4b6464b2baf06f8d2374827a9/studio/tools/trio/README.md)。

相機靠近長棧道兩端時，單一中心點會低估優先級。只對指定折線計算各段投影，沿用兩份外觀快取。 回退時按同一版本一併還原模型註冊、街區接縫、相機和縮圖。線上校驗使用 `npm run pages:check`。
