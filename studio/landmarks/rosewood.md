# 香港瑰麗酒店 · Rosewood Hong Kong

2026-12-13　基準版本 `0ce8d3a`。重現瑰麗酒店與 K11 ATELIER 共用的塔樓，豎框隨不同高度的退台收窄，冠部有密排百葉。車庭設石柱、簷底燈、橢圓草坪和上層花園。

## 配準與範圍

WGS84 經度 114.175743，緯度 22.29489184，登記朝向 -3.667°。沿用文化中心局部米制座標，+X 向東、+Z 向南，轉向後以建築自身為準。海旁步道為 0，水面為 −2.48 米。按 KPF 立面和 OSM 668219664、693489168 定主樓和附翼。採用約 273 米的建築高度，沒有按其他樓高口徑拉伸。基座 32 米、退台 171 及 212 米為照片比例估計。

- [建築師設計及立面](<https://www.kpf.com/project/rosewood-hong-kong>)
- [發展項目及樓高](<https://www.k11atelier.com/hk/victoria-dockside/premises-info/>)
- [塔樓平面](<https://www.openstreetmap.org/way/668219664>)
- [OpenStreetMap 693489168](<https://www.openstreetmap.org/way/693489168>)

照片及影像服務列在[來源索引](../../src/landmarks/rosewood/sources.md)，用作外觀對照，沒有在網頁分發。柱距、房內簾幕、車道標高、屋面設備和門廊細節按照片及比例推算。草坪銅雕為抽象示意。

## 與中銀定稿對照

[生成器](../../src/landmarks/rosewood/rosewood.js)以 Three.js 配合 [kowloon-parts](../../src/shared/kowloon-parts.js) 繪製，隨機種子 668219664。固定幾何採實例及曲面合批。與[中銀](boc.md)一樣，遠景保留辨識輪廓，中景借用材質，近景同步換外觀和點選網格。街區共用地面，只有單體能獨自選擇細節視角。

- 地圖 `?map=rosewood` 的遠景 62,796 個三角形，近景 314,632 個三角形、58 個網格，按實例展開計數。近景保留小部件，地圖沒有單體的棚燈。
- 單體 `?building=rosewood&view=tower` 與 `view=fins`，街區 `?building=tst&view=rosewood`。相機數值見生成器的 `detailViews`，正交採跨度，透視採距離與垂直視角。
- [同機位前後](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/east-before-after.png)對照街區和地圖。舊版沒有此單體。[單體細節](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/east-details.png)列出各處近景。

## 驗收與迭代

本機打包版 Chrome 桌面 1372 × 890 與觸控模擬 390 × 844，檢查街區十一處點選、單體預設、旋轉、縮放回切、2D／3D、深連結和重開。未在低階手機實機測量。驗收命令見[海濱回歸工具](https://github.com/Zarad0X/build-hong-kong/blob/baf7103cc0f110a4b6464b2baf06f8d2374827a9/studio/tools/trio/README.md)。

高塔置於畫面邊緣容易切去塔冠。核對完整塔冠及底座，再用入口、窗框和塔頂特寫核對近景。 回退時按同一版本一併還原模型註冊、街區接縫、相機和縮圖。線上校驗使用 `npm run pages:check`。
