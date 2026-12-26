# ifc-mall · 工作筆記

跟著 [AGENTS.md](../../AGENTS.md) 的循環寫。未核實的寫「未核實」或「估計」。

## 範圍

港景街至金融街的商場、香港站上蓋、兩端天橋和天台花園，外觀按 2008 至 2020 年。店內和店舖招牌未做。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 街道圖輪廓 | [way 664250329](https://www.openstreetmap.org/way/664250329) | 平面 | 社群測繪 |
| 建築師項目頁 | [Pelli Clarke](https://pcparch.com/work/ifc-hong-kong) | 整個項目的建築師 | 官方 |
| 百科 | [IFC](https://en.wikipedia.org/wiki/International_Finance_Centre_%28Hong_Kong%29) | 落成年份 | 二手 |
| 天台花園遊記 | [Hong Kong Hustle](https://www.hongkonghustle.com/?p=242) | 天台有草坪、樹和座位 | 網誌 |
| 民耀街玻璃天橋（2018-06） | [照片](https://commons.wikimedia.org/wiki/File:AppleStoreIFCMall.jpg) | 天橋玻璃、百葉、遮陽板 | 2018-06-10 |
| 玻璃天橋與車站石座（2013-08） | [照片](https://commons.wikimedia.org/wiki/File:Exterior_of_Apple_store_at_IFC_mall,_Hong_Kong.jpg) | 天橋與車站石座 | 2013-08-05 |
| 民祥街的士站（2020-02） | [照片](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_IFC_mall_%E6%B0%91%E7%A5%A5%E8%A1%97_Man_Cheung_Street_February_2020_SS2_08.jpg) | 的士站簷篷、一期旁的天橋 | 2020-02-22 |
| 民祥街全長（2009-09） | [照片](https://commons.wikimedia.org/wiki/File:Hong_Kong_Station_Outside_View_2009.jpg) | 民祥街闊度、波浪屋頂、棕櫚 | 2009-09-25 |
| 港景街正門（2011-08） | [照片](https://commons.wikimedia.org/wiki/File:IFC_Mall_from_Harbour_View_St.jpg) | 港景街正門、梯級、標誌 | 2011-08-01 |
| 車站石座與綠玻璃梯間（2008-04） | [照片](https://commons.wikimedia.org/wiki/File:HK_LaneCrawford_IFC.JPG) | 綠玻璃梯間、石座、站徽 | 2008-04-05 |
| 由碼頭看石角（2012-12） | [照片](https://commons.wikimedia.org/wiki/File:IFC_Mall_viewed_from_Central_Piers.jpg) | 石角、站徽和標誌 | 2012-12-24 |
| 石牆分縫與水痕（2010-04） | [照片](https://commons.wikimedia.org/wiki/File:HK_Airport_Express_MTR_%E9%A6%99%E6%B8%AF%E7%AB%99_Hong_Kong_Station_%E6%B8%AF%E6%99%AF%E8%A1%97_Harbour_View_Street.jpg) | 石塊尺寸、錯縫、水痕 | 2010-04-22 |
| 港景街石牆（2014-11） | [照片](https://commons.wikimedia.org/wiki/File:Harbour_View_Street.JPG) | 石牆在陽光下的顏色 | 2014-11-19 |

還缺甚麼：金融街一側、各個屋頂、天台花園的平面、任何圖則。

## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 位置與朝向：按街道圖輪廓 | 街道圖 | 符合 |
| 兩座長樓夾着民祥街，兩端天橋跨過馬路 | 街道圖、2009 照片 | 符合 |
| 天橋：中間大玻璃，兩端白色百葉，上面五組遮陽板 | 2018 照片 | 符合 |
| 車站屋頂是深色金屬長波浪 | 2009 照片 | 近似，曲線由照片讀出 |
| 的士站鋁百葉簷篷由斜撐托起 | 2020 照片 | 符合 |
| 港景街正門：淺色玻璃、深色門間、雨棚、梯級 | 2011 照片 | 近似，梯級中間的指示牌未做 |
| 石牆：灰色花崗岩，每塊約 1.8 乘 0.62 米，錯縫，縫下有水痕 | 2010、2014 照片 | 符合 |
| 綠玻璃梯間夾在兩座石墩之間 | 2008 照片 | 符合 |
| 站徽和 ifc 標誌 | 2008、2011、2012 照片 | 近似，字體是相近的無襯線體 |
| 綠植：民祥街棕櫚、天台草坪和樹 | 2009 照片、遊記 | 近似，位置是估計 |
| 室內 | 2018 照片 | 近似，只有樓板、燈和背牆 |
| 金融街入口 | 未核實 | 待核 |

屋頂花園沒有平面圖，存在是確定的，每塊草坪的位置是估計。

## 專屬構件與工法

沒有雕刻件：波浪屋頂是固定曲線拉直，其餘是直桿、平板和規則玻璃格。

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 民耀街玻璃天橋 | measured | parametric | https://commons.wikimedia.org/wiki/File:AppleStoreIFCMall.jpg | 規則玻璃格和等距百葉 | - | landmarks/ifc-mall/ifc-mall.js | - | junction | 與 2013、2018 年照片次序相符 |
| 波浪形車站屋頂 | measured | parametric | https://commons.wikimedia.org/wiki/File:Hong_Kong_Station_Outside_View_2009.jpg | 單向曲線沿長度拉伸，沒有雙曲面 | - | landmarks/ifc-mall/ifc-mall.js | - | orbit | 曲線由 2009 年照片讀出 |
| 的士站鋁簷篷 | measured | parametric | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_IFC_mall_%E6%B0%91%E7%A5%A5%E8%A1%97_Man_Cheung_Street_February_2020_SS2_08.jpg | 等距直桿和百葉 | - | landmarks/ifc-mall/ifc-mall.js | - | street | 斜撐角度為估計 |
| 港景街正門 | measured | parametric | https://commons.wikimedia.org/wiki/File:IFC_Mall_from_Harbour_View_St.jpg | 平板雨棚、直框和梯級 | - | landmarks/ifc-mall/ifc-mall.js | - | door | 缺指示牌 |
| 站徽與 ifc 標誌 | graphic | vector | https://commons.wikimedia.org/wiki/File:HK_LaneCrawford_IFC.JPG | 平面圖案按照片描畫 | - | landmarks/ifc-mall/ifc-mall.js | - | junction | 字體近似 |
| 錯縫花崗岩 | surface | material | https://commons.wikimedia.org/wiki/File:HK_Airport_Express_MTR_%E9%A6%99%E6%B8%AF%E7%AB%99_Hong_Kong_Station_%E6%B8%AF%E6%99%AF%E8%A1%97_Harbour_View_Street.jpg | 用共用石縫材質加雨痕 | - | landmarks/ifc-mall/ifc-mall.js | - | junction | 石塊尺寸由照片中人的高度估計 |

## 對照記錄

| 與甚麼比、哪個方向 | 怎麼比的（命令或方法） | 發現的差異 | 處理結果 |
|---|---|---|---|
| 正射影像，正上方 | `npm run aerial -- ifc-mall` | 影像服務連線失敗 | 沒有比過，平面以街道圖為準 |
| 八個方向的街上照片 | `node tools/match.mjs ifc-mall --look` | 石牆原先像米色混凝土板，沒有錯縫 | 改成灰色花崗岩和雨痕 |
| 地圖上轉動 0.6 度前後對比 | `npm run flicker -- ifc-mall` | 西端屋頂兩塊面同在 17 米高，交替露出，拖動時閃爍 | 分開兩層，其餘疊面一併修正 |

## 交付複核

模型版本 9fbd109cfce2c8a53f83

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | orbit | 民祥街全長（2009-09） | 兩座長樓和馬路的闊度 | 近似 | 高度為估計 |
| 入口與動線 | door | 港景街正門（2011-08） | 梯級、雨棚和深色門間 | 近似 | 缺梯級中間的指示牌 |
| 專屬構件 | junction | 民耀街玻璃天橋（2018-06） | 天橋玻璃、百葉和遮陽板的次序 | 符合 | 店舖標誌不做 |
| 側背與屋頂 | terrace | 由碼頭看石角（2012-12） | 石角的窗、站徽和標誌 | 近似 | 天台花園位置是估計 |
| 材質與街區 | street | 民祥街的士站（2020-02） | 的士站簷篷、白色橫條和玻璃分格 | 近似 | 車輛只放七架的士 |
| 地圖近景 | map-close | 地圖輪廓 | 兩端接上一期和二期 | 符合 | 街樹未種 |

## 差異清單

維護者在 2026-12-26 看過地圖和本機對照頁後決定直接合併，沒有安排獨立複核者。建模者自己逐張比過，結果見「對照記錄」；這不能代替獨立複核。

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 民耀街天橋下可以通車 | 120,1.6,12 | 0,1,0 | 5.6 | 6.2 |
| 一期旁天橋下可以通車 | -65,1.6,10 | 0,1,0 | 5.6 | 6.2 |
| 由港景街梯級走向正門，前面沒有東西擋住 | 39,2.4,84 | 0,0,-1 | 7.7 | 8.4 |

## 現況

- 天橋、民祥街兩邊、港景街正門、石座和海旁石角都與照片比過。
- 沒有核實：金融街入口和立面、各屋頂、天台花園的佈局。
- 各部分高度由照片比例量得，沒有圖則。
- 沒有做獨立複核，沒有在真機上測過。

## 學到甚麼

- 兩塊不同材質的面放在同一高度，靜態截圖看不出，轉動地圖才會閃。`npm run flicker` 由這次問題而來。
- 石牆像不像，主要看錯縫、石塊大小和縫下的水痕，不是底色。
