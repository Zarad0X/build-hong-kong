# four-seasons · 工作筆記

跟著 [AGENTS.md](../../AGENTS.md) 的循環寫。每一輪往下補，保留前一輪仍然有效的結論。未核實的寫「未核實」或「估計」，不要留空，也不要填造數字。

## 範圍

中環金融街 8 號的酒店、四季匯和共用基座，外觀按 2008 至 2017 年。酒店大門、泳池平台和基座內部未做。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 街道圖輪廓 | [酒店](https://www.openstreetmap.org/way/148554935)、[四季匯](https://www.openstreetmap.org/way/148554936)、[基座](https://www.openstreetmap.org/way/1097239635) | 平面、高度、層數 | 社群測繪 |
| 酒店資料 | [四季酒店](https://press.fourseasons.com/hongkong/hotel-facts) | 建築師許李嚴、45 層 | 官方 |
| 高層建築資料庫 | [CTBUH](https://www.skyscrapercenter.com/building/wd/3022) | 165 米；層數記為 42 | 專業資料庫 |
| 照片 | [Four Seasons Hotel Hong Kong 4250.JPG](https://commons.wikimedia.org/wiki/File:Four_Seasons_Hotel_Hong_Kong_4250.JPG) | 海旁正面、基座窗格與中庭、酒店名字 | 2010-10-17 |
| 照片 | [2016 - Four Seasons Hotel Hong Kong ( Ank Ku](https://commons.wikimedia.org/wiki/File:2016_-_Four_Seasons_Hotel_Hong_Kong_(_Ank_Kumar_)_01.jpg) | 西北面、弧形白牆、深色樓層 | 2016-05-14 |
| 照片 | [Four Seasons Hotel Hong Kong.jpg](https://commons.wikimedia.org/wiki/File:Four_Seasons_Hotel_Hong_Kong.jpg) | 城市一側、端牆窗槽、基座綠玻璃 | 2015-12-02 |
| 照片 | [HK Four Seasons Hotel 2008.jpg](https://commons.wikimedia.org/wiki/File:HK_Four_Seasons_Hotel_2008.jpg) | 由維港看兩座的比例、基座由東至西的次序 | 2008-06-21 |
| 照片 | [Four Seasons Hotel Hong Kong viewed from IFC](https://commons.wikimedia.org/wiki/File:Four_Seasons_Hotel_Hong_Kong_viewed_from_IFC_Mall.jpg) | 四季匯東面、設備層、玻璃頂 | 2017-12-01 |
| 照片 | [Alain Robert ascend of Four Seasons Hotel Ho](https://commons.wikimedia.org/wiki/File:Alain_Robert_ascend_of_Four_Seasons_Hotel_Hong_Kong_-_01.jpg) | 幕牆分格、圓豎條、百葉實板 | 2008-04-15 |
| 照片 | [Alain Robert ascend of Four Seasons Hotel Ho](https://commons.wikimedia.org/wiki/File:Alain_Robert_ascend_of_Four_Seasons_Hotel_Hong_Kong_-_33.jpg) | 塔頂百葉帶與玻璃冠 | 2008-04-15 |

還缺甚麼：酒店大門、泳池平台、基座城市一側的近照，以及任何圖則。

## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 位置與朝向：按街道圖輪廓 | 街道圖 | 符合 |
| 總高：酒店 165 米，四季匯 205 米，玻璃頂 214 米 | 街道圖、CTBUH | 符合 |
| 海旁面外凸、城市面內凹 | 街道圖、2010 與 2015 照片 | 符合 |
| 幕牆一格：闊窗、窄窗、兩塊實板、窄窗，外加圓豎條 | 2008 近拍 | 近似，格闊是估計 |
| 塔頂一圈百葉，上面是玻璃冠 | 2008 塔頂近拍 | 近似 |
| 端牆是素白鋁板，有一列長窗槽 | 2015 照片 | 符合 |
| 四季匯兩段弧面之間是深縫，有白色橫樑 | 2010 照片 | 近似，橫樑間距是估計 |
| 塔樓腳下一層深色 | 2010、2016 照片 | 符合 |
| 基座海旁：弧形白牆、八個窗格、通高中庭、白柱、再接窗格 | 2008、2010、2016 照片 | 近似 |
| 每個窗格：白柱、深啡直條、四片窗、淺綠樓板 | 2010 照片 | 符合 |
| 城市一側：白牆、兩段綠玻璃、一個百葉口、酒店名字 | 2015 照片 | 近似，凹位未做 |
| 入口與地面層 | 未核實 | 待核 |
| 綠植：基座平台有樹 | 2017 照片 | 近似，位置是估計 |

街道圖和酒店記 45 層，資料庫記 42 層。採用 45 層，因為官方資料一致。





## 專屬構件與工法

沒有雕刻或自由曲面：兩座塔是等半徑弧面，基座是平面和弧牆，其餘是規則重複件。

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 弧形塔樓與幕牆一格 | measured | parametric | https://commons.wikimedia.org/wiki/File:Alain_Robert_ascend_of_Four_Seasons_Hotel_Hong_Kong_-_01.jpg | 固定單元沿弧線重複 | - | landmarks/four-seasons/four-seasons.js | - | skin | 次序與 2008 年近拍相符，格闊為估計 |
| 塔頂百葉與玻璃冠 | measured | parametric | https://commons.wikimedia.org/wiki/File:Alain_Robert_ascend_of_Four_Seasons_Hotel_Hong_Kong_-_33.jpg | 等高帶沿輪廓 | - | landmarks/four-seasons/four-seasons.js | - | orbit | 百葉疏密簡化 |
| 基座窗格與中庭 | measured | parametric | https://commons.wikimedia.org/wiki/File:Four_Seasons_Hotel_Hong_Kong_4250.JPG | 八個相同窗格和直柱 | - | landmarks/four-seasons/four-seasons.js | - | podium | 與 2010 年照片相符，層高為估計 |
| 酒店名字 | graphic | vector | https://commons.wikimedia.org/wiki/File:Four_Seasons_Hotel_Hong_Kong.jpg | 平面字形 | - | landmarks/four-seasons/four-seasons.js | - | name | 字體近似 |

## 對照記錄

| 與甚麼比、哪個方向 | 怎麼比的（命令或方法） | 發現的差異 | 處理結果 |
|---|---|---|---|
| 正射影像，正上方 | `npm run aerial -- four-seasons` | 影像服務連線失敗 | 沒有比過，平面以街道圖為準 |
| 七個方向的照片 | `node tools/match.mjs four-seasons --look` | 初版牆面全是一種顏色，面板像混凝土 | 加了面板分縫、實板色差、雨痕和窗後陳設 |
| 疊面檢查 | `npm run flicker -- four-seasons` | 窗台實板和基座頂邊與鄰面同一平面 | 分開 5 至 10 厘米 |

## 交付複核

模型版本 bd94e14e4a45f489de12

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | harbour | 維港遠看（2008-06） | 兩座塔的高低和距離 | 符合 | 由街道圖高度 |
| 入口與動線 | podium | 海旁正面與基座（2010-10） | 通高中庭和白柱 | 近似 | 酒店大門沒有照片，未做 |
| 專屬構件 | skin | 幕牆近拍（2008-04） | 闊窄窗、實板和圓豎條的次序 | 近似 | 格闊為估計 |
| 側背與屋頂 | city | 城市一側（2015-12） | 端牆窗槽、綠玻璃和名字 | 近似 | 凹位簡化 |
| 材質與街區 | orbit | 西北面（2016-05） | 白鋁板、藍灰玻璃和深色樓層 | 近似 | 街樹未種 |
| 地圖近景 | map-close | 地圖輪廓：基座 | 基座與商場相接 | 符合 | 北面平台樹位是估計 |

## 差異清單

維護者在 2026-12-26 看過地圖和本機對照頁後決定直接合併，沒有安排獨立複核者。建模者自己逐張比過，結果見「對照記錄」；這不能代替獨立複核。

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 兩座塔之間是空的，向東先碰到四季匯 | -19,100,-15 | 1,0,0 | 19.7 | 20.5 |
| 向西先碰到酒店 | -19,100,-15 | -1,0,0 | 5.8 | 6.5 |

## 現況

- 海旁、西北、城市一側、塔頂和幕牆都與照片比過。
- 沒有核實：入口與地面層、泳池平台、綠植位置。
- 幕牆格闊、層高和基座四層高度是估計。
- 沒有做獨立複核，沒有在真機上測過。

## 學到甚麼

- 鋁板用共用舊痕時，大片明暗要收得很低，否則會變成混凝土。
- 近拍攀爬照片雖然不是拍建築，卻是幕牆分格最清楚的資料。
