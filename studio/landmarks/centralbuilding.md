# 中建大廈 · Central Building

## 範圍

皇后大道中 21–27 號。兩面深色鏡牆在畢打街口相接，綠色波浪形雨篷圍過金屬格幕。兩側天橋分別通往中匯大廈和置地廣場。 依不同年份照片重建外觀和可見門廳，不復原整座室內。先檢查門頭不堵門、入口深於外框，並從斜角檢查裝飾是否有實際厚度。

## 證據

| 資料 | 連結 | 用途 | 限制 |
|---|---|---|---|
| 斜角與篷架 | https://commons.wikimedia.org/wiki/File:Central_Building_2020.jpg | 斜角與篷架 | 以來源年代及可見範圍為限 |
| 窗格 | https://commons.wikimedia.org/wiki/File:Central_Building_2017.jpg | 窗格 | 以來源年代及可見範圍為限 |
| 門口與拱篷 | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%95%A2%E6%89%93%E8%A1%97_Pedder_Street_The_Landmark_Atrium_n_Central_Building_shop_FENDI_Store_March_2026_N13P_01.jpg | 門口與拱篷 | 以來源年代及可見範圍為限 |
| 樓梯 | https://commons.wikimedia.org/wiki/File:Central_Building_link_to_Landmark_201903.jpg | 樓梯 | 以來源年代及可見範圍為限 |
| 玻璃連橋 | https://commons.wikimedia.org/wiki/File:HK_CentralBuilding.jpg | 玻璃連橋 | 以來源年代及可見範圍為限 |
| 業主介紹 | https://central-development.com/zh/%E4%B8%AD%E5%BB%BA%E5%A4%A7%E5%BB%88/ | 業主介紹 | 以來源年代及可見範圍為限 |
| 樓層及落成年 | https://oir.centanet.com/property/office/central-building/detail/5107c289-810e-4cac-b7d3-e74ab344d1c8/ | 樓層及落成年 | 以來源年代及可見範圍為限 |
| 樓身圖徵 | https://www.openstreetmap.org/way/295407365 | 樓身圖徵 | 以來源年代及可見範圍為限 |
| 西橋 | https://www.openstreetmap.org/way/929729630 | 西橋 | 以來源年代及可見範圍為限 |
| 東南橋 | https://www.openstreetmap.org/way/1270638648 | 東南橋 | 以來源年代及可見範圍為限 |
| 地塊 | https://www.openstreetmap.org/way/1270638646 | 地塊 | 以來源年代及可見範圍為限 |

## 專屬構件與工法

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 拱篷端肋 | sculpt | blender | https://commons.wikimedia.org/wiki/File:Central_Building_2020.jpg | 起拱、雙級斜邊與兩端的排水槽 | studio/tools/pedder/ribs.py | landmarks/centralbuilding/close/ribs.js | CentralBow | detail | 對照斜面及輪廓，槽深依相片推定 |
| 樓身與基座 | measured | parametric | https://www.openstreetmap.org/way/1270638646 | 按地圖邊界及相片排開間 | - | landmarks/centralbuilding/centralbuilding.js | - | orbit | 平面與相片樓層依據見下 |
| 門廳 | surface | material | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%95%A2%E6%89%93%E8%A1%97_Pedder_Street_The_Landmark_Atrium_n_Central_Building_shop_FENDI_Store_March_2026_N13P_01.jpg | 以可見位置分層處理玻璃及金屬 | - | landmarks/centralbuilding/centralbuilding.js | - | entrance | 核對由街上可見的範圍 |
## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 畢打街口是兩面深色幕牆之間的斜切角 | 斜角與篷架 | 符合外觀，尺寸按影像估計 |
| 雨篷在街角由連續弧段拼成 | 門口與拱篷 | 符合外觀，尺寸按影像估計 |
| 跨街連橋接入商場 | 玻璃連橋 | 符合外觀，尺寸按影像估計 |

## 對照記錄

| 方向 | 方法 | 差異 | 處理 |
|---|---|---|---|
| 斜角與篷架 | compare 西 280°／73 m／70°，相機高 2 m，方位為估算 | 最初入口誤放在斜牆，皇后大道中長面讀不到凹位 | 依街角的兩個長面重新排序，入口及橋口移回長面，另做兩側轉角金屬格柵 |

## 現況

外露拱篷由兩層端肋承托。位置和商場標誌以不同時期照片綜合，屋頂凹井和設備只依輪廓近似。 連橋與街道在中環核心區共用，單體只保留本樓接駁口。由不同年份相片重構，不代表同一日現況。

## 交付複核

模型版本 93373b2349f50ed30db2

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | orbit | 斜角與篷架 | 兩面深色玻璃由窄斜角收口，店面繞角 | 近似 | 按地塊分兩長面和斜面，實景有高反射亮帶，模型只模擬主要變化 |
| 入口與動線 | entrance | 樓梯 | 皇后大道中入口在長面，中段有凸篷 | 近似 | 修正角位次序，沿長面讓玻璃門後退，沒有連到樓內扶梯 |
| 專屬構件 | detail | 門口與拱篷 | 雨棚下方每段拱肋呈弧形，背後另有支撐 | 近似 | 兩層截面與吊桿在斜看時分開，弧形曲率依照片推算 |
| 側背與屋頂 | roof | 樓身圖徵 | 天面外圈有機房，玻璃上方留女兒牆 | 近似 | 外輪廓參照地塊，內庭和天面管線僅表現主要分區 |
| 材質與街區 | street | 窗格 | 銅色幕片在角位分兩面銜接玻璃 | 近似 | 依橫帶和窗格分出層次，隔壁高樓反射為合成 |
| 地圖近景 | map-close | 玻璃連橋 | 橋身轉入西側長面，綠色篷段在橋前收束 | 近似 | 保留兩處接駁並驗證橋端落點，玻璃連橋標高為近似 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 皇后大道中退入式玻璃門 | -32,2,2.278 | 1,0,0 | 11.41 | 11.72 |
| 上楣較門扇靠外 | -32,5.25,2.278 | 1,0,0 | 9.53 | 9.82 |
| 街角金屬店面前緣 | -32,2,-11 | 1,0,0 | 9.51 | 9.82 |

## 重建與複用

Blender 5.2.3 LTS。`npm run hybrid -- centralbuilding --rebuild` 重建結果與入庫網格一致。CentralBow 在地圖近景與單體各掛接 40 次。先比對斜角旁兩條長邊的索引，再開門和放接橋口。用門扇和門楣的深度差驗證。
