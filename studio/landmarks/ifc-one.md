# ifc-one · 工作筆記

跟著 [AGENTS.md](../../AGENTS.md) 的循環寫。未核實的寫「未核實」或「估計」。

## 範圍

港景街 1 號塔樓、圓形石座與大堂，外觀按 2008 至 2018 年。與商場的室內連接、石座東南一邊未做。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 街道圖輪廓 | [way 148554945](https://www.openstreetmap.org/way/148554945) | 平面、41 個分段的退台高度 | 社群測繪 |
| 高層建築資料庫 | [Skyscraper Center](https://www.skyscrapercenter.com/building/wd/1470) | 210 米、38 層 | 專業資料庫 |
| 建築期刊 | [Building Journal 1999](https://hkapi.lib.cuhk.edu.hk/handle/msO8s77aBT/3537) | 建築師 Cesar Pelli 與許李嚴 | 1999 |
| 石座與大堂（2018-09） | [照片](https://commons.wikimedia.org/wiki/File:IFC_One_after_Typhoon_Mangkhut.jpg) | 石座、柱、大堂玻璃、底部百葉 | 2018-09-17 |
| 由商場天台看塔樓（2017-12） | [照片](https://commons.wikimedia.org/wiki/File:One_IFC_viewed_from_IFC_Mall.jpg) | 塔樓腳下、幕牆色調 | 2017-12-01 |
| 海旁一面與塔頂（2008-06） | [照片](https://commons.wikimedia.org/wiki/File:HK_ifc_Phase1.jpg) | 塔頂彎鰭、百葉、分格 | 2008-06-21 |
| 民祥街看轉角（2020-02） | [照片](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_IFC_mall_%E6%B0%91%E7%A5%A5%E8%A1%97_Man_Cheung_Street_February_2020_SS2_03.jpg) | 轉角的比例 | 2020-02-22 |
| 寫字樓大堂（2022-10） | [照片](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_IFC_%E8%BE%A6%E5%85%AC%E5%AE%A4%E5%A4%A7%E6%A8%93_office_building_main_lobby_entrance_October_2022_Px3.jpg) | 大堂弧形玻璃牆、雲石地面、燈 | 2022-10-19 |
| 寫字樓大堂（2014-01） | [照片](https://commons.wikimedia.org/wiki/File:Ifc1_office_lobby_2014.jpg) | 大堂米色核心牆 | 2014-01-04 |

還缺甚麼：石座的東面和南面、大堂的正門、任何圖則。政府正射影像下載不到。

## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 位置與朝向：按街道圖輪廓 | 街道圖 | 符合 |
| 總高 210 米，退台在 126 至 202.5 米之間分級 | 街道圖、資料庫 | 符合 |
| 幕牆每層：深色窗、淺色層間板、橫檔 | 2008 照片 | 近似，格闊 1.5 米是估計 |
| 深色百葉：塔底、中段、塔頂 | 2008、2018 照片 | 符合 |
| 塔頂每面九片彎鰭 | 2008 照片 | 符合 |
| 圓形石座，直徑與塔樓相近，頂約 22.5 米 | 2018 照片 | 符合，高度是估計 |
| 石座每約 3.75 米一道雙凹線，板間有深淺 | 2018 照片 | 近似 |
| 石座頂上每面兩條圓柱，轉角玻璃外凸 | 2018 照片 | 符合 |
| 石座西北有兩個窗口、兩個地面開口、天橋口有綠玻璃簷 | 2018 照片 | 近似，方位由照片反算 |
| 大堂：雲石地、米色核心牆、燈帶 | 2014、2022 照片 | 近似 |
| 入口與地面層的正門 | 未核實 | 待核 |
| 綠植與街道：由街面資料表示 | 街道圖 | 近似，街樹未種 |

資料庫記 38 層，百科記 39 層。模型按街道圖的退台高度建，不依賴層數。

## 專屬構件與工法

沒有雕刻或自由曲面：塔樓是直牆退台，石座是正圓筒，彎鰭是固定截面拉伸。

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 圓形石座與雙凹線 | measured | parametric | https://commons.wikimedia.org/wiki/File:IFC_One_after_Typhoon_Mangkhut.jpg | 等半徑圓筒，凹線和板色由着色器按米計 | - | landmarks/ifc-one/ifc-one.js | - | base | 與 2018 年照片同機位比，次序相符，高度為估計 |
| 外凸轉角玻璃與圓柱 | measured | parametric | https://commons.wikimedia.org/wiki/File:IFC_One_after_Typhoon_Mangkhut.jpg | 等半徑弧和等距直框 | - | landmarks/ifc-one/ifc-one.js | - | base | 柱位按照片角度反算 |
| 塔頂彎鰭 | measured | parametric | https://commons.wikimedia.org/wiki/File:HK_ifc_Phase1.jpg | 同一截面拉伸後重複 | - | landmarks/ifc-one/ifc-one.js | - | crown | 每面九片，彎度為估計 |
| 鍍膜玻璃 | surface | material | https://commons.wikimedia.org/wiki/File:One_IFC_viewed_from_IFC_Mall.jpg | 用共用的 hk.sky，只反映雲和天空 | - | landmarks/ifc-one/ifc-one.js | - | orbit | 色調比陰天照片亮 |

## 對照記錄

| 與甚麼比、哪個方向 | 怎麼比的（命令或方法） | 發現的差異 | 處理結果 |
|---|---|---|---|
| 正射影像，正上方 | `npm run aerial -- ifc-one` | 影像服務連線失敗 | 沒有比過，平面以街道圖為準 |
| 西北偏西（2018-09） | `node tools/match.mjs ifc-one --look` | 原先塔樓直落地面，沒有石座、柱和大堂；玻璃太淺 | 全部補上，玻璃調深 |
| 海旁一面（2008-06） | `node tools/match.mjs ifc-one --look` | 彎鰭和百葉位置相符 | 保留 |
| 民祥街轉角（2020-02） | `node tools/match.mjs ifc-one --look` | 轉角退台次序相符 | 保留 |

## 交付複核

模型版本 2f9658e88023f0fa4852

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | orbit | 海旁一面與塔頂（2008-06） | 退台的次序和塔頂收窄 | 符合 | 格闊為估計 |
| 入口與動線 | base | 石座與大堂（2018-09） | 天橋落在石座的位置、地面開口 | 近似 | 正門沒有照片，未做 |
| 專屬構件 | crown | 海旁一面與塔頂（2008-06） | 九片彎鰭和下面的百葉帶 | 近似 | 彎度為估計 |
| 側背與屋頂 | corner | 民祥街看轉角（2020-02） | 四角逐級退入 | 符合 | 屋頂設備沒有照片 |
| 材質與街區 | base | 由商場天台看塔樓（2017-12） | 石座石色、玻璃色調和分格 | 近似 | 石板深淺是示意 |
| 地圖近景 | map-close | 地圖輪廓與退台高度 | 石座接上現有天橋和商場 | 符合 | 街樹未種 |

## 差異清單

維護者在 2026-12-26 看過地圖和本機對照頁後決定直接合併，沒有安排獨立複核者。建模者自己逐張比過，結果見「對照記錄」；這不能代替獨立複核。

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 由外面平射，先碰到石座的牆 | 40,10,0 | -1,0,0 | 13.3 | 13.9 |
| 石座頂到塔底是空的，塔樓懸在上面 | 23.5,23.2,0 | 0,1,0 | 7.6 | 8.3 |

## 現況

- 塔樓、石座西北一邊和塔頂都與照片比過。
- 沒有核實：石座東面和南面、大堂正門、屋頂設備、綠植。
- 石座高度、塔底高度、玻璃格闊是由照片比例量的估計。
- 沒有做獨立複核，沒有在真機上測過。

## 學到甚麼

- 塔樓腳下的樣子，海旁一面的照片全部被前面的樓擋住，要找由馬路另一邊拍的。
- 由兩座塔在照片裏的左右次序和兩面牆的寬窄比，可以推出拍攝方位，再把石座上每個開口換算成角度。
