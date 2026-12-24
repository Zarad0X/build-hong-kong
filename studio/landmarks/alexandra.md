# 歷山大廈 · Alexandra House

## 範圍

遮打道 18 號 · 香港置地。十字形辦公樓的深色帶窗由白色直肋分隔，落在不對稱的商場上。沿街可看斜角門廳和連廊入口。 配合置地廣場模型，取新一輪商場工程前的混合年代街景。主攻外觀，室內只延伸至玻璃後可見的局部。

## 證據

| 資料 | 連結 | 用途 | 限制 |
|---|---|---|---|
| 樓身與門廳 | https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%AD%E7%92%B0_Central_%E6%AD%B7%E5%B1%B1%E5%A4%A7%E5%BB%88_Alexandra_House%2C_2023.jpg | 樓身與門廳 | 以來源年代和可見範圍為限 |
| 轉角與機房 | https://commons.wikimedia.org/wiki/File:HK_Central_Nine_Queen%27s_Road_C_view_Alexandra_House_1.JPG | 轉角與機房 | 以來源年代和可見範圍為限 |
| 窄面 | https://commons.wikimedia.org/wiki/File:Alexandra_House.JPG | 窄面 | 以來源年代和可見範圍為限 |
| 商場轉角 | https://commons.wikimedia.org/wiki/File:Chater_Road_Pedestrian_Precinct_16-11-2025%282%29.jpg | 商場轉角 | 以來源年代和可見範圍為限 |
| 發光格幕 | https://commons.wikimedia.org/wiki/File:HK_Central_Alexandra_House_view_Chater_Road_House_shop_Bulgari_clothing_March_2025_R12S.jpg | 發光格幕 | 以來源年代和可見範圍為限 |
| 轉角柱 | https://www.openstreetmap.org/way/1323090097 | 轉角柱 | 以來源年代和可見範圍為限 |
| 沿革 | https://zh.wikipedia.org/wiki/歷山大廈 | 沿革 | 以來源年代和可見範圍為限 |
| 地塊 | https://www.openstreetmap.org/way/42293759 | 地塊 | 以來源年代和可見範圍為限 |
| 樓身輪廓 | https://www.openstreetmap.org/way/107302743 | 樓身輪廓 | 以來源年代和可見範圍為限 |
| 步行網絡 | https://webfile.hkland.com/assets/financial-reports-and-results/2024/en/ar2023.pdf#page=118 | 步行網絡 | 以來源年代和可見範圍為限 |

## 專屬構件與工法

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 折角翼柱 | sculpt | blender | https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%AD%E7%92%B0_Central_%E6%AD%B7%E5%B1%B1%E5%A4%A7%E5%BB%88_Alexandra_House%2C_2023.jpg | 退入牆角的雙向翼板及柱端折邊須共用轉角 | studio/tools/pedder/alexandra.py | landmarks/alexandra/close/profile.js | AlexandraFin | detail | 以相片核對層間節奏及陰影，截面尺寸推定 |
| 辦公樓及商場 | measured | parametric | https://www.openstreetmap.org/way/107302743 | 由地圖輪廓控制塔身及橋口位置 | - | landmarks/alexandra/alexandra.js | - | orbit | 樓高和樓層分組見下表 |
| 店面及門廳 | surface | material | https://commons.wikimedia.org/wiki/File:Alexandra_House.JPG | 分層處理玻璃、石板及收口 | - | landmarks/alexandra/alexandra.js | - | entrance | 對比門楣和玻璃進深，商戶以參考年代為準 |
## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 窄面兩組帶窗，長面三組，折角為白色翼牆 | 轉角與機房 | 符合外觀，尺寸按影像估計 |
| 南端雙層店面夾在兩道淺色側牆之間 | 樓身與門廳 | 符合外觀，尺寸按影像估計 |
| 格幕和照明沿店面分格 | 發光格幕 | 符合外觀，尺寸按影像估計 |

## 對照記錄

| 方向 | 方法 | 差異 | 處理 |
|---|---|---|---|
| 樓身與門廳 | compare 南偏東 161°／135 m／32°，相機高 2 m，方位為估算 | 南角高窗原落在斜長邊，照片中在兩座橋之間的窄邊 | 移到面向電車彎道的短邊，將簷角抬高，遠側橋位在街區核對 |

## 現況

翼柱用局部折面拼接，照片暗帶闊度有變化，採用統一層距。轉角商舖改以樓名表示，非租戶清單。 連橋與街道在中環核心區共用，單體只保留本樓接駁口。由不同年份相片重構，不代表同一日現況。

## 交付複核

模型版本 be94e03c3efca607d0e7

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | orbit | 樓身與門廳 | 窄端兩道窗及轉角白牆的比例 | 近似 | 南端露出兩組，與照片相比塔頂出框，另以正投影核對 |
| 入口與動線 | entrance | 樓身與門廳 | 南角高窗在兩端石柱之間 | 近似 | 移到臨電車路短邊，招牌用樓名，走廊只看見外門 |
| 專屬構件 | detail | 轉角柱 | 折角翼柱接到兩個方向的窗帶 | 近似 | 兩排窗分別在折角前停止，柱腳沒有伸到商場地面 |
| 側背與屋頂 | roof | 轉角與機房 | 塔樓十字平面上可見兩組機房 | 近似 | 保留四處凹角，設備輪廓和風口尺寸估計 |
| 材質與街區 | street | 發光格幕 | 店面金屬格幕分成多排透光小格 | 近似 | 單元傾角交錯，在街區機位還可看到橋底，光點配置為示意 |
| 地圖近景 | map-close | 商場轉角 | 南端高窗及斜牆沿街關係 | 近似 | 單體和地圖可見尖角，高樓夾縫有遮擋，選取沿雙橋方向的地圖角度 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 窄面中央凸肋先於玻璃 | 0,55,30 | 0,0,-1 | 7.5 | 7.8 |
| 窄面凸肋旁的窗玻璃 | 4,56.8,30 | 0,0,-1 | 8.1 | 8.45 |
| 南角門扇在挑高門框後 | -11.54,2.17,52 | 0,0,-1 | 11.2 | 11.7 |
