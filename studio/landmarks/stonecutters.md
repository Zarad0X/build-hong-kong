# stonecutters · 昂船洲大橋 · 工作筆記

## 範圍

香港八號幹線昂船洲大橋（Stonecutters Bridge），橫越葵青貨櫃碼頭入口的藍巴勒海峽，連接青衣南灣角（西岸九號貨櫃碼頭與油庫旁）與昂船洲（東岸八號貨櫃碼頭旁）。重現 2009 年 12 月通車至 2026 年 3 月現況：全長 1,596 米主橋及邊跨（1,018 米主跨及兩側各 289 米下坡邊跨），並沿 OpenStreetMap 八號幹線真實平縱線型向東西兩端平滑延伸 172 米漸隱引橋（西端直向南灣隧道方向、東端半徑 390 米左彎往西九龍公路）配落地漸隱雙柱橋墩，避免橋面硬切截斷；兩座 +298 米單柱收分複合橋塔（+175 米以下 96 段光滑收分暖調灰 4 米爬模混凝土，具層間色調與冷暖微差、修補色塊、向下淺色水痕及共用 `HK_PROPS.weather` 風化；+175 米以上開放海面光影校準之銀灰拉絲雙相不鏽鋼外殼、深凹縱槽、28 對深色橢圓拉索錨口與導管套筒，連 +293 至 +297.7 米青綠微透玻璃頂燈、內凹鋼格柵檢修平台及 +301.2 米細長避雷針）、224 條雙扇斜拉索、53.3 米寬分離式雙箱流線型橋面（中央 14.3 米淨空槽配 56 根深炭灰齊平梯形加腋鋼橫樑、內嵌式邊跨橫樑與橋底檢修走道、三線舊化輪轍柏油路面、主跨四道金屬護欄配錐形阻尼靴、邊跨實心混凝土防撞牆、內側路燈、無字樣電子行車線龍門架與細部車流含官方雙層巴士）、兩側 6 座寬闊單柱橢圓拱腋邊跨橋墩及 2 座內收雙柱端墩；近景補齊東岸昂船洲八號貨櫃碼頭與西岸青衣九號貨櫃碼頭前緣地帶（包括葵涌海上交通控制站 OSM `way/448895716`、深藍與深紅岸橋、輪胎式龍門吊、高密度壓筋瓦楞貨櫃堆場、鋼桁架高燈塔、貨櫃碼頭南路舊化街景與熱帶喬木，以及青衣南灣角 11 座白色圓柱儲油庫），海堤與消波塊僅設於真實臨海 OSM 岸線，內陸三面以 `HK_PROPS.roadside().fade()` 沿實線切向柔化溶入底圖海面／地坪並啟用環境光遮蔽（`occlusion: true`），徹底消除矩形切塊硬邊與外緣泛白光暈。地圖視圖不疊加藍色水條，讓暗色底圖海面自然接上兩岸海堤；單體檢視另配深色維港海面與連續藍青塔燈及醒目紅頂航空燈夜景。引橋漸隱端以外的青沙公路高架段、貨櫃碼頭深處貨場及遠景山巒由底圖承接，不納入本模型。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 路政署昂船洲大橋單張 | https://www.hyd.gov.hk/tc/information_corner/hyd_factsheets/doc/C_Stonecutters_Bridge.pdf | 全長 1,596 米、主跨 1,018 米、邊跨 289 米、塔高 +298.0 mPD、+175 mPD 混凝土與雙相不鏽鋼分界、鋼主樑伸入邊跨 49.75 米、橋寬約 53 米、224 條斜拉索、最長拉索 540 米及立面圖 | 官方工程資料，2009 年通車後發布 |
| 路政署英文技術單張 | https://www.hyd.gov.hk/en/information_corner/hyd_factsheets/doc/e_Stonecutters_Bridge.pdf | 核實英文專名、結構鋼 33,500 噸、不鏽鋼 1,100 噸、立面比例與兩岸標示 | 官方工程資料，2009 年通車後發布 |
| 奧雅納工程項目資料 | https://www.arup.com/projects/stonecutters-bridge/ | 雙箱分離式流線型橋面、單柱複合不鏽鋼橋塔、航道淨空與抗風工程設計 | 詳細設計主顧問官方頁，現況 |
| 維基百科條目 | https://en.wikipedia.org/wiki/Stonecutters_Bridge | Dissing+Weitling 概念方案及奧雅納/COWI 詳設、塔基 24×18 米收分至塔頂 7 米直徑、73.5 米淨空高度、雙相 1.4462 噴丸不鏽鋼外殼、主跨鋼箱及邊跨混凝土箱 | 二手綜述，與官方及工程文獻交叉核對 |
| 地圖橋線與塔位 | https://www.openstreetmap.org/way/151705898 | 兩座橋塔精確座標（node 5998384558 青衣塔、node 5998384557 昂船洲塔，實測跨距 1,017.2 米，方位 129.52°）、雙向車道分離中線及海堤岸線輪廓 | © OpenStreetMap contributors，空間定位參考 |
| 葵涌海上交通控制站輪廓 | https://www.openstreetmap.org/way/448895716 | 東塔北側八號貨櫃碼頭海事處葵涌海上交通控制站精確位置與平底輪廓（本地座標 x = +493.5 至 +513.4 米、z = -53.3 至 -75.0 米） | © OpenStreetMap contributors，空間定位參考 |
| 東岸橋塔與八號貨櫃碼頭（2026-03-17） | https://commons.wikimedia.org/wiki/File:Sunset_with_Stonecutters_Bridge_17-03-2026(2).jpg | 2026 年現況東邊跨獨柱橋墩、東塔、葵涌海上交通控制站圓塔、八號碼頭藍灰岸橋與堆場關係 | 現場照片（附 GPS），2026-03-17 |
| 海峽全橋實景照片 | https://commons.wikimedia.org/wiki/File:Stonecutters_Bridge_and_Kwai_Tsing_Container_Terminals_Hong_Kong_2024_dllu.jpg | 西南向正立面全橋拱度、兩座 298 米單柱塔比例、雙扇拉索斜率、兩側 3 座單柱邊跨墩及 1 座端墩、西岸深紅岸橋與東岸藍灰岸橋分佈 | 現場照片，2024-09-13 |
| 昂船洲引橋橋墩與貨櫃碼頭南路（2024-06-30） | https://commons.wikimedia.org/wiki/File:HK_SSP_%E6%98%82%E8%88%B9%E6%B4%B2_Stonecutters_Island_%E8%B2%A8%E6%AB%83%E7%A2%BC%E9%A0%AD%E8%B7%AF%E5%8D%97_Container_Port_Road_South_%E6%98%82%E8%88%B9%E6%B4%B2%E5%A4%A7%E6%A9%8B_Stonecutters_Bridge_%E9%9D%92%E6%B2%99%E5%85%AC%E8%B7%AF_Tsing_Sha_Highway_flyover_June_2024_R12S_04.jpg | 地面視高之東側邊跨混凝土獨柱墩槽線、貨櫃碼頭南路路面、行人護欄與路旁喬木 | 現場照片（附 GPS），2024-06-30 |
| 昂船洲橋底道路綠植與龍門吊（2024-06-30） | https://commons.wikimedia.org/wiki/File:HK_SSP_%E6%98%82%E8%88%B9%E6%B4%B2_Stonecutters_Island_%E8%B2%A8%E6%AB%83%E7%A2%BC%E9%A0%AD%E8%B7%AF%E5%8D%97_Container_Port_Road_South_%E6%98%82%E8%88%B9%E6%B4%B2%E5%A4%A7%E6%A9%8B_Stonecutters_Bridge_%E9%9D%92%E6%B2%99%E5%85%AC%E8%B7%AF_Tsing_Sha_Highway_flyover_June_2024_R12S_14.jpg | 貨櫃碼頭南路雙程柏油路、鐵欄、草坪喬木、橋底陰影與背景八號碼頭貨櫃吊機 | 現場照片（附 GPS），2024-06-30 |
| 八號貨櫃碼頭堆場與龍門吊俯視（2024-06-03） | https://commons.wikimedia.org/wiki/File:Kwai_Tsing_Container_Terminals_03-06-2024(2).jpg | 從東邊跨四道金屬防撞欄向下俯視八號貨櫃碼頭多層貨櫃堆場、紅橙輪胎式龍門吊、高桿燈柱與藍灰岸橋 | 現場照片（附 GPS），2024-06-03 |
| 東邊跨橋面與橋塔材質實景 | https://commons.wikimedia.org/wiki/File:Stonecutters%27_Bridge_23-10-2023.jpg | 東邊跨西行三線柏油路面雙輪轍痕跡、白色虛實線、四道金屬防撞欄、內側單臂路燈、電子龍門架，以及清晰對比的暖灰風化混凝土下塔與銀白反光不鏽鋼上塔 | 現場照片（附 GPS），2023-10-23 |
| 橋底雙箱與橫樑實景 | https://commons.wikimedia.org/wiki/File:Peeks_through_the_Stonecutters_Bridge_in_June_2022.jpg | 雙箱斜腹底板焊縫、14.3 米中央開敞天窗、帶斜角腋部之流線型鋼橫樑、橋底檢修路軌及仰視單柱塔凹槽 | 現場照片（附 GPS），2022-06-12 |
| 外側四道護欄、拉索阻尼靴與青衣岸邊（2021-07-27） | https://commons.wikimedia.org/wiki/File:Sun_in_Ngong_Shuen_Chau_Bridge_27-07-2021.jpg | 橋面外側四道橫桿防撞欄、拉索底部黑色圓筒阻尼靴及西岸青衣碼頭輪廓 | 現場照片，2021-07-27 |
| 東塔頂俯視塔冠、橋面橫樑及八號碼頭塔座（2017-12-01） | https://commons.wikimedia.org/wiki/File:High_Angle_Rescue_Training_at_Stonecutters_Bridge.jpg | 東塔頂俯瞰橋面中央橫樑天窗、消波塊突角、葵涌海上交通控制站及八號碼頭吊機佈局 | 現場照片，2017-12-01 |
| 青衣側全橋與九號及八號貨櫃碼頭（2017-07-09） | https://commons.wikimedia.org/wiki/File:Stonecutters_Bridge_201707.jpg | 青衣西南高處俯視全橋、九號貨櫃碼頭深紅岸橋與南灣角綠化海岸 | 現場照片，2017-07-09 |
| 葵青貨櫃碼頭與昂船洲大橋高空航拍（2017-06-29） | https://commons.wikimedia.org/wiki/File:Kwai_Tsing_Container_Terminals_aerial_view_2017.jpg | 北側高空航拍確認海峽兩岸突堤形狀、青衣九號碼頭凹階岸線與昂船洲八號碼頭斜角泊位 | 現場照片（附 GPS），2017-06-29 |
| 雙塔與海峽全橋夜景（2015-06-13） | https://commons.wikimedia.org/wiki/File:Stonecutters_Bridge%2C_Hong_Kong_-_18150868184.jpg | 夜間雙塔藍青洗牆投光、縱向冷白光槽、塔頂玻璃燈籠及橋面暖金燈帶全貌 | 現場照片，2015-06-13 |
| 維港偏南遠景定位照片 | https://commons.wikimedia.org/wiki/File:Stonecutters_Bridge_(7278414304).jpg | 附拍攝座標（114.123401, 22.297435）之偏南視角全橋高寬比與兩岸塔位對齊 | 現場照片（附 GPS），2011-08-19 |
| 橋塔材質過渡近景 | https://commons.wikimedia.org/wiki/File:Stonecutter_Bridge_Tower.jpg | +175 米不鏽鋼與混凝土齊平接縫、4 米水平模板層縫、拉桿孔、縱向凹槽斜倒角與成對斜拉索出口細節 | 現場照片（附 GPS），2010-08-15 |
| 橋塔與橋面近景 | https://commons.wikimedia.org/wiki/File:Stonecutter_Bridge_Tower-2.jpg | 混凝土水平模板縫至反光噴丸不鏽鋼過渡、上塔縱向凹槽、16 分格圓柱玻璃頂燈、外側拉索阻尼靴、內側路燈桿、三線雙程輪轍路面及電子行車線龍門架（無綠底文字牌） | 現場照片（附 GPS），2010-08-15 |
| 大橋夜間燈光實景 | https://commons.wikimedia.org/wiki/File:Stonecutters_Bridge_night_view-3.jpg | 塔頂冷白發光玻璃燈籠與紅色航空警示燈、不鏽鋼上塔縱向冷青光槽、塔身藍青色洗牆投光、橋面暖金燈帶及海堤消波塊 | 現場照片，2010-01-16 |

還缺甚麼：無正式施工圖則及邊跨橋墩底部精確截面尺寸，塔內電梯井及錨箱內部結構未公開；引橋漸隱段（±970 米）以外的青沙公路高架段、九號及八號貨櫃碼頭深處貨場與遠景山丘未納入模型。

## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 橋址中心 `[114.1185521, 22.3257562]`，橋軸朝向東南東 129.52°（heading `39.519199`），青衣塔位於 x = -509 米、昂船洲塔位於 x = +509 米 | 地圖橋線與塔位、路政署昂船洲大橋單張 | 符合，map-top.png 與底圖青沙公路雙線及兩岸海堤完全吻合 |
| 全長 1,596 米（-798 至 +798 米）：主跨 1,018 米，兩側邊跨各 289 米；主跨及塔側 49.75 米為鋼箱樑，其餘邊跨為混凝土箱樑 | 路政署昂船洲大橋單張、海峽全橋實景照片 | 符合，主跨與邊跨界線、鋼箱 18 米板縫與混凝土分區一致 |
| 航道淨空 73.5 米，流線型雙箱橋面總寬 53.3 米、箱高 3.9 米、中央淨空槽寬 14.3 米，橋面呈緩拱縱坡 | 奧雅納工程項目資料、維基百科條目、橋底雙箱與橫樑實景 | 符合，跨中底面 +73.5 米、路面 +77.4 米，中央 14.3 米槽完全貫通 |
| 主跨橫樑每 18 米一組（共 56 根），端部帶斜角腋部銜接雙箱內側斜腹；邊跨每 10 米設混凝土橫樑 | 橋底雙箱與橫樑實景、路政署昂船洲大橋單張 | 符合，56 根主跨橫樑以 Blender 精修流線型腋部構件實例化，配橋底檢修軌與天橋走道 |
| 兩座單柱收分橋塔總高 +298.0 mPD：基座 18×24 米跑道橢圓形平滑收分至橋面處 14 米正圓，+175 米以上轉為 11 米至 7 米拉絲雙相不鏽鋼外殼，縱向兩面開深凹槽 | 路政署昂船洲大橋單張、橋塔材質過渡近景、東邊跨橋面與橋塔材質實景 | 符合，下塔結合 world-space 著色器與 `HK_PROPS.weather` 呈現暖調灰混凝土、4 米爬模層間色差、拉桿孔、修補色塊與向下淺色水痕；上塔採 `HK_PROPS.street.steel` 反光不鏽鋼配環向板縫，+175 米分界鮮明 |
| 塔頂 +293 至 +298 米設圓柱形不鏽鋼直欞玻璃燈籠及中央航空紅燈與避雷針 | 橋塔與橋面近景、大橋夜間燈光實景 | 符合，16 根立欞、上下環簷與發光內膽還原日夜效果 |
| 共 224 條斜拉索（每塔每側 28 對，共 112 對），錨固於上塔凹槽兩側及外側橋面邊緣黑色阻尼靴，最長約 540 米 | 路政署昂船洲大橋單張、外側四道護欄、拉索阻尼靴與青衣岸邊（2021-07-27） | 符合，224 條拉索逐條定位，近景補齊上塔錨罩與橋面黑色阻尼靴 |
| 每側邊跨由 3 座單柱收分混凝土獨柱墩（距塔 79.75、149.75、219.75 米，帶懸臂帽樑）及 1 座雙柱門架端墩（距塔 289 米）承托 | 海峽全橋實景照片、昂船洲引橋橋墩與貨櫃碼頭南路（2024-06-30） | 符合，6 座單柱帽樑以 Blender 精修並附模板分層與豎縫著色，端墩設雙柱及門架橫樑 |
| 橋面為三線雙程八號幹線，深灰柏油具三線雙輪轍磨耗與伸縮縫，配白實/虛車道線、外側四道金屬防撞欄、內側單臂路燈、銀色電子行車線龍門架（無綠底文字牌）及無偽造字樣車流 | 東邊跨橋面與橋塔材質實景、橋塔與橋面近景 | 符合，移除無照片佐證的杜撰綠底文字，保留電子行車線顯示盒、頂燈與對側瓦楞背板 |
| 地圖海面與藍巴勒海峽底圖色調（`#0b202e`）無縫銜接，不可出現硬邊亮藍色水條 | 地圖橋線與塔位、維港偏南遠景定位照片 | 符合，`map` 與 `mapExterior` 隱藏水面由底圖自然延伸至兩岸海堤；單體檢視使用 `#0b202e` 暗海著色器與橢圓徑向透明淡出 |
| 東岸昂船洲八號貨櫃碼頭設防撞護墩、塔座混凝土門洞與圍欄、葵涌海上交通控制站、5 座深藍岸橋、3 座紅橙輪胎吊、多色瓦楞貨櫃堆場、高桿燈塔及貨櫃碼頭南路（行人鐵欄、路燈、雙黃線與榕樹/喬木） | 葵涌海上交通控制站輪廓、東岸橋塔與八號貨櫃碼頭（2026-03-17）、昂船洲引橋橋墩與貨櫃碼頭南路（2024-06-30）、八號貨櫃碼頭堆場與龍門吊俯視（2024-06-03） | 符合，按 OSM 臨海岸線與控制站輪廓佈局，僅於真實臨海面設海堤，內陸側以 `HK_PROPS.roadside().fade()` 與預暗淡出柔化銜接底圖，並以 `HK_PROPS.tree`、`HK_PROPS.garden` 及 `HK_PROPS.weather` 建構街景與舊化 |
| 西岸青衣南灣角及九號貨櫃碼頭設凹階碼頭岸線、消波塊護岸、塔座圍欄、深紅岸橋、輪胎吊、貨櫃堆場、11 座白色圓柱儲油庫、青衣航運路與海岸喬木灌叢 | 青衣側全橋與九號及八號貨櫃碼頭（2017-07-09）、葵青貨櫃碼頭與昂船洲大橋高空航拍（2017-06-29）、大橋夜間燈光實景 | 符合，臨海側依 OSM 岸線設海堤與三層消波塊，內陸側以 `HK_PROPS.roadside().fade()` 平滑溶入底圖無浮塊硬邊，並配合 `HK_PROPS.tree` 與 `HK_PROPS.garden` 綠植 |
| 夜間塔頂玻璃燈籠發冷白光、上塔縱向槽發冷青白光、混凝土下塔具藍青色洗牆投光、橋側路燈成暖金光帶及兩岸碼頭高桿燈暖光 | 雙塔與海峽全橋夜景（2015-06-13）、大橋夜間燈光實景 | 符合，`night` 視角切換燈光群組、海面反光與碼頭泛光燈 |

## 專屬構件與工法

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 下部混凝土單柱橋塔（0 至 +175 米） | sculpt | blender | https://commons.wikimedia.org/wiki/File:Stonecutter_Bridge_Tower.jpg | 18×24 米跑道橢圓基座平滑過渡至橋面 14 米正圓及橋面側向支承牛腿，需連續曲面收分與銳利模板陰影線 | studio/tools/stonecutters/tower_lower.py | landmarks/stonecutters/close/tower-lower.js | makeStonecuttersTowerLower | tower | 對照橋塔近景確認橢圓至圓形收分與接縫，未含內部樓梯井 |
| 上部不鏽鋼複合橋塔（+175 至 +293 米） | sculpt | blender | https://commons.wikimedia.org/wiki/File:Stonecutter_Bridge_Tower-2.jpg | 圓錐殼體正反縱面開鑿深斜倒角燈槽並整合 28 層 112 個斜拉索出口錨罩，須在 Blender 一次成型以防布林破面 | studio/tools/stonecutters/tower_upper.py | landmarks/stonecutters/close/tower-upper.js | makeStonecuttersTowerUpper | tower | 核對雙面縱槽、環向板縫及 28 層錨罩排列，細部螺栓未刻畫 |
| 塔頂不鏽鋼直欞玻璃燈籠（+293 至 +298 米） | sculpt | blender | https://commons.wikimedia.org/wiki/File:Stonecutters_Bridge_night_view-3.jpg | 16 根梯形截面的豎向不鏽鋼直欞、中橫環、上下挑簷與雙避雷針頂冠，為辨識度最高的塔頂標誌 | studio/tools/stonecutters/tower_lantern.py | landmarks/stonecutters/close/tower-lantern.js | makeStonecuttersLanternFrame | lantern | 對照日夜照片核實燈籠比例與直欞節奏，頂部檢修吊臂未細建 |
| 主跨流線型腋部鋼橫樑（14.3 米跨） | sculpt | blender | https://commons.wikimedia.org/wiki/File:Peeks_through_the_Stonecutters_Bridge_in_June_2022.jpg | 六邊形風洞流線截面於兩端平滑展寬為斜角腋部並銜接雙箱內腹，構成橋底天窗梯格核心輪廓 | studio/tools/stonecutters/cross_girder.py | landmarks/stonecutters/close/cross-girder.js | makeStonecuttersCrossGirder | under | 56 根主跨橫樑實例化，與橋底仰拍照天窗節奏一致，底部軌架近似 |
| 邊跨單柱混凝土懸臂帽樑 | sculpt | blender | https://commons.wikimedia.org/wiki/File:Stonecutters_Bridge_and_Kwai_Tsing_Container_Terminals_Hong_Kong_2024_dllu.jpg | 八角倒角獨柱頂部向上漸變展寬為雙翼弧形承重帽樑，同時支撐兩幅分離箱樑 | studio/tools/stonecutters/back_pier.py | landmarks/stonecutters/close/back-pier.js | makeStonecuttersBackPier | piers | 6 座邊跨中墩實例化，翼端下弧收分按遠近照比例推定 |
| 雙箱橋面、漸隱引橋、224 條斜拉索及門架端墩 | measured | parametric | https://www.hyd.gov.hk/tc/information_corner/hyd_factsheets/doc/C_Stonecutters_Bridge.pdf | 按公式精確控制 1,596 米拋物線拱度、53.3 米雙箱斷面、±798 米外 172 米 OSM 線型漸隱引橋與 224 條拉索端點座標，遠景近景共用同一主骨架 | - | landmarks/stonecutters/stonecutters.js | - | elevation | 遠景保持 12,188 三角面與 11 次繪製，近景拆分為 `surfaces.js`、`deck-details.js`、`shores.js`、`water-night.js` |
| 模板混凝土、拉絲不鏽鋼、輪轍柏油與海堤材質 | surface | material | https://commons.wikimedia.org/wiki/File:Stonecutter_Bridge_Tower.jpg | 以 world-space 著色器、`HK_PROPS.weather` 與 `HK_PROPS.street.steel` 呈現暖調灰 4 米混凝土爬模層色差與向下淺色水痕、拉絲不鏽鋼上塔天光反射、三線柏油車轍、瓦楞貨櫃、潮位海堤及預暗淡出岸緣與海面 | - | landmarks/stonecutters/close/surfaces.js | - | tower | 對照 2010–2023 年實景精校 +175 米上下材質反差與暖灰水痕，共用舊化覆蓋 54%，地圖與單體檢視無硬邊水條或岸緣泛白光暈 |

## 對照記錄

| 與甚麼比、哪個方向 | 怎麼比的（命令或方法） | 發現的差異 | 處理結果 |
|---|---|---|---|
| 2024-12-24 審查意見與 16 張 2010–2026 年實景照（`shots/stonecutters/refs/01.jpg` 至 `16.jpg`） | 拆解舊版截圖（`shots/stonecutters/before/`）並以 `npm run inspect -- stonecutters`、`npm run match -- stonecutters --all` 產生 16 組對照圖及 4 張眼高照 | 舊版存在四大短板：(1) 塔身混凝土與不鏽鋼缺乏材質反差且裸面比例達 56%；(2) 橋面缺少三線輪轍、正確標線、四道護欄與無偽造字樣龍門架；(3) 海面呈硬邊亮藍長條未能與 `#0b202e` 地圖水色銜接；(4) 兩岸塔座及八號/九號貨櫃碼頭過空 | 全面重構近景為 `surfaces.js`、`deck-details.js`、`shores.js`、`water-night.js` 四個模組；裸面降至 0.5%，地圖視圖改由底圖海面自然接岸並補齊兩岸碼頭、葵涌控制站、岸橋、輪胎吊、貨櫃堆場與 `HK_PROPS` 街道及樹林 |
| 橋塔 +175 米材質過渡近景（`14.jpg`、`15.jpg`、`06.jpg`） | `npm run inspect -- stonecutters` + `npm run match -- stonecutters --all`（`14-r1.jpg`、`15-r1.jpg`、`06-r1.jpg`） | 重構初版 `towerSteelBody` 的局部變數 `tx` 與 `HK_PROPS.street.steel` 內建 `vec3 tx` 重名致著色器編譯失敗、上塔消失；舊版龍門架含無照片依據之綠底文字 | 更名全部著色器局部變數消除 WebGL 編譯錯誤，拉絲不鏽鋼與 4 米模板混凝土對比鮮明；移除未核實文字並改建真實三盒電子行車線龍門架（`match.json` `signs: {}`） |
| 兩岸海堤、八號及九號貨櫃碼頭與地面塔座街景（`01.jpg`、`03.jpg`、`04.jpg`、`05.jpg`、`eye-near-r1.jpg`） | `npm run budget`、`npm run terrain`、`npm run match -- stonecutters --all` | 初版 `seawallEdge` 四段外法線朝內；全段使用高面數 `rs.rail` 及密植灌木致近景達 634k 三角面超標；輪胎吊頂樑（20.58 m）放於 `scenery` 觸發 terrain 警告；`eye-near-r1.jpg` 見塔基檢修門框凸出塔壁 1.1 m；`05-r1.jpg` 機位恰被 `x = 645` 阻尼靴遮擋 | 修正海堤折線方向與地台羽化邊界；按眼高區域精配 `rs.rail` 與海岸灌叢使近景降至 509k 三角面；將高架港口設施歸入非 scenery 港口群組達成 terrain `0 / 0`；將塔基門洞內嵌齊平塔壁並微調 `05.jpg` 機位 |
| 第一輪獨立盲審 14 項差異（`01-r1` 至 `16-r1`、`eye-near-r1`、`view-lantern`、`view-under`、`view-night`） | 逐項核對 `shots/stonecutters/match.json` 第一輪 8 項嚴重與 6 項中等差異，重建 5 支 Blender 腳本並以 `npm run inspect`、`npm run match -- stonecutters --all`（第 2 輪）全面複查 | 不鏽鋼上段近景發白如石膏、遠景反黑成炭灰，缺深色橢圓拉索錨口與導管；下段混凝土偏暖米黃且 3 米斜裙折角；邊跨墩橫樑外凸兼缺寬橢圓拱腋及邊跨下坡；橋底橫樑淺灰狗骨形且缺檢修走道；橋面車輛方盒粗糙、邊跨缺 New Jersey 護牆與阻尼靴過粗；八號碼頭岸橋向海伸臂不足、貨櫃平塗無波紋、燈塔為粗白柱且落圓影；青衣南岸誤作公園草坪而缺白色儲油庫群；單體岸緣泛灰白光暈、夜景水面現橙藍人造條紋 | 校準開放海面銀灰拉絲不鏽鋼與 96 段混凝土（48 段邊跨墩）；加建 28 對深色橢圓錨口與導管、深炭灰齊平梯形加腋橫樑及 10 座橋底檢修走道；重塑寬橢圓拱腋邊跨墩（橫樑嚴格內收 `|Z|<=16.4 m`）與 3.6% 邊跨下坡；以細節多件車輛與 2 輛無字樣官方 `HK_PROPS.bus`（`ad:0`）替換方盒車，補邊跨 New Jersey 護牆、錐形阻尼靴及 `HK_PROPS.roadside` 舊化道路磚鋪與防撞石躉；補建北泊位向海伸臂／仰臂深藍岸橋、輪胎吊輪組、鋼桁架高燈塔、Canvas 壓筋貨櫃、青衣 11 座白色圓柱儲油庫與三層消波塊；預暗岸緣消除光暈並重調連續藍青塔燈、紅頂航空燈與細膩垂直倒影 |
| PR 維護者（Zarad0X）12 月 25 日覆核意見三項及第 3 輪獨立盲審 13 項差異（`#15`–`#27`：`02.jpg`、`03.jpg`、`05.jpg`、`06.jpg`、`07.jpg`、`09.jpg`、`10.jpg`、`11.jpg`、`14.jpg`、`15.jpg`、`16.jpg`、`page-r3-5`／`6`） | 以維護者 `--look` 機位（`joint`、`ends`）、OSM 實線比對、5 組 `--look` 量色及第 4 輪 16 圖複核包全面複查 | (1) 兩岸最外側引橋墩立於硬切地台外海面，內陸漸隱邊界見接縫且消波塊偏細；(2) 上塔不鏽鋼過亮偏冷藍白（`#acb7c1`）致遠景融入灰天、近景過滑；(3) 主跨橋底與邊跨橋底過暗成死黑（`#0a0e11`），主跨橫樑呈厚重下凸狗骨塊；(4) 橋面柏油偏冷（`#757779`）、路燈桿過粗、`15.jpg` 紅巴過近，地面車道出現異常黑框；(5) 行人眼高鏡頭直面粗模橘色龍門吊與貨櫃牆，岸橋臂偏短，青衣油罐偏白單一 | (1) 擴展兩岸實心陸地至 ±935 米完整包覆全部引橋墩（零海面外墩），內陸三側改作 115–120 米 C1 切向無縫 `HK_PROPS.roadside().fade()`（共用同一 `HK_PROPS.weather` 零接縫），臨海面換六角柱消波塊與巨岩三層護岸；(2) 重校上塔雙相不鏽鋼為暖中性拉絲中灰（量色 `#aba8a6 → #989691` `接近`），加強 3.93 米板縫、拉絲細紋理與雨痕；(3) 為鋼箱底補海面天光反彈提亮至深藍灰（量色 `#131a24 → #1c2b3b` `接近`），邊跨底面提亮為淺中灰混凝土，並於 Blender 重建齊平瘦身鋼橫樑（延伸入雙箱 `|y|=12.6 m`）還原方正天窗；(4) 橋面柏油調暖並強化雙輪轍（量色 `#8b8d83 → #8c8e85` `接近`），收細路燈桿與燈頭、細化貨櫃車並後移 `15.jpg` 紅巴，改用無假方框顆粒柏油地面路；(5) 重排堆場令行人眼高鏡頭轉向橋底街景樹蔭與遠景碼頭，重做 62 米修長懸臂岸橋、細化龍門吊（輪轂、桁架、梯籠、散熱格柵）與 9 色角件鎖桿貨櫃，青衣油庫擴為 16 座大小不一舊化白灰／暗頂油罐配盤梯、輸油管架與圍堤；同步提亮下塔混凝土（`#b4b0a6 → #a8a69c`）並加密圍欄灌木 |

| 第 4 輪獨立盲審餘下 3 項一般差異（`#17`、`#20`、`#24`：`03.jpg`、`04.jpg`、`02.jpg`、`05.jpg`） | 對照 `03-r4.jpg`、`04-r4.jpg`、`02-r4.jpg`、`05-r4.jpg`、`07-r4.jpg` 及第 5 輪 16 圖複核包全面複核 | (1) `03-r4.jpg` 及 `02-r4.jpg` 主塔外側至首座岸邊橋墩間之近岸邊跨底面與橫樑仍誤用深藍灰鋼面，與實景淺中灰混凝土邊跨不符；(2) `05-r4.jpg` 貨櫃碼頭左側、岸線前方及右上大片水泥地仍偏空曠，堆高與箱長變化不足 | (1) 將鋼箱樑與混凝土邊跨分界移回東西主塔位置（`|x| = 509 m`），主塔外側整段邊跨箱底、斜腹板及橫樑全面改為淺中灰風化混凝土（`m.concreteDeck`），主跨 `|x| < 509 m` 保留深藍灰鋼箱樑（`#1c2b3b`）；(2) 擴充 `addContainerBlock` 混排 20 呎（5.95 m）與 40 呎（12.2 m）貨櫃及 1 至 5 層波浪起伏堆高，於八號碼頭前景、左岸背場、中通廊及東北側補滿 10 餘組貨櫃列並增設第 4 座 RTG 龍門吊，同時保持 `592,248` 三角面低於 60 萬上限且零疊面、零遮擋行人視角 |

## 交付複核

模型版本 5c27da865b68f96c33c1

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | elevation | 路政署昂船洲大橋單張 | 1,018 米主跨、兩側 289 米下坡邊跨、±798 米外 172 米 OSM 線型漸隱引橋、+298 米雙塔、73.5 米淨空緩拱與兩側寬橢圓拱腋獨柱墩比例 | 符合 | 立面與 2024 年西南全橋照及 2011 年維港 GPS 遠景逐塔重合，遠近景不鏽鋼上段一致呈銀灰色，兩岸引橋平滑漸隱無硬切斷口 |
| 入口與動線 | road | 東邊跨橋面與橋塔材質實景 | 三線舊化輪轍柏油、白實虛線、主跨四道防撞欄配錐形阻尼靴、邊跨混凝土防撞牆、內側單臂路燈、無字樣電子龍門架及多件細部車流（含 2 輛無字樣官方雙層巴士） | 符合 | 全部方盒車已替換，車牌、路線牌與龍門架零未核實文字（`match.json` `signs: {}`） |
| 專屬構件 | lantern | 橋塔材質過渡近景 | +175 米 96 段暖調灰爬模混凝土（4 米層間色差、向下淺色水痕與 `HK_PROPS.weather`）與銀灰拉絲雙相不鏽鋼齊平接縫、深凹縱槽、28 對深色橢圓拉索錨口與導管、青綠微透玻璃燈籠、內凹鋼格柵平台與 301.2 米細長避雷針 | 符合 | 五組 Blender 構件均設 `stable=True`，於 `mapExterior` 與 `viewer` 雙近景實例數完全一致並通過 Blender 5.2.6 重建比對 |
| 側背與屋頂 | under | 橋底雙箱與橫樑實景 | 雙箱深炭灰斜腹底板 18 米焊縫、14.3 米開敞天窗、56 根深炭灰齊平梯形加腋鋼橫樑、內嵌式邊跨橫樑與 10 座橋底檢修走道，及內收於箱寬內的邊跨拱腋墩 | 符合 | 橫樑與箱底色調齊平一致、無狗骨下凸與外凸／懸空橫樑，橋底檢修走道按實景比例佈設 |
| 材質與街區 | base | 昂船洲引橋橋墩與貨櫃碼頭南路（2024-06-30） | 眼高 1.8 米貨櫃碼頭南路舊化柏油與磚鋪行人路、防撞石躉、圍網與濃密熱帶喬木、葵涌控制站透明反光玻璃與立柱、向海伸臂／仰臂深藍岸橋、壓筋瓦楞貨櫃、桁架高燈塔及西岸白色圓柱儲油庫與三層消波塊 | 近似 | 兩岸僅建構緊鄰橋跨的八號及九號貨櫃碼頭前緣與油庫地帶，臨海設實景海堤，內陸側由 `HK_PROPS.roadside().fade()` 平滑過渡至底圖承接 |
| 地圖近景 | map-close | 地圖橋線與塔位 | 地圖視圖暗海面無硬邊水條、橋軸與青沙公路雙線底圖重合度、懸停命名、點擊開啟單體及手機構圖 | 符合 | 地圖端隱藏水面由 `#0b202e` 底圖直抵 OSM 岸線海堤，內陸邊界柔化漸隱零浮塊硬邊與白灰光暈；因共用工具 `map-close` 固定瞄準海峽跨中地面座標，73.5 米高架橋面由 `map.png` 與 `map-top.png` 核實對位 |

## 差異清單

由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。

實景狀態 2026-03

建模者 Antigravity

### 複核輪次

| 輪次 | 複核者 | 模型版本 | 行人視角 |
|---|---|---|---|
| 1 | Stonecutters Bridge Blind Reviewer (970f011d) | fa5329ae1f31b586e89a | 街上 2、近牆 2 |
| 2 | Stonecutters Bridge Blind Reviewer (970f011d) | 4f383bb69785426185d5 | 街上 2、近牆 2、登記視角 1 |
| 3 | blind-visual-reviewer-r3 | f0749e9ad830f24dfb15 | 街上 2、近牆 2、登記視角 1 |
| 4 | blind-reviewer-r4 | ee2ab76864f61947870a | 街上 2、近牆 2、登記視角 1 |
| 5 | blind-reviewer-r5 (research subagent) | 5c27da865b68f96c33c1 | 街上 2、近牆 2、登記視角 1 |

### 逐項結論

| 標準 | 結論 | 依據 |
|---|---|---|
| 地圖遠看 | 合格 | [2024-09-13](https://commons.wikimedia.org/wiki/File:Stonecutters_Bridge_and_Kwai_Tsing_Container_Terminals_Hong_Kong_2024_dllu.jpg) 兩座橋塔上段壓暗調暖至中灰後遠景剪影清晰，兩岸地台亦已延長並柔和漸隱，僅最右端橋墩落腳漸隱略早屬輕微（沿用第 4 輪） |
| 街上看 | 合格 | [2024-06-30](https://commons.wikimedia.org/wiki/File:HK_SSP_%E6%98%82%E8%88%B9%E6%B4%B2_Stonecutters_Island_%E8%B2%A8%E6%AB%83%E7%A2%BC%E9%A0%AD%E8%B7%AF%E5%8D%97_Container_Port_Road_South_%E6%98%82%E8%88%B9%E6%B4%B2%E5%A4%A7%E6%A9%8B_Stonecutters_Bridge_%E9%9D%92%E6%B2%99%E5%85%AC%E8%B7%AF_Tsing_Sha_Highway_flyover_June_2024_R12S_04.jpg) 03.jpg、04.jpg 地面道路上方從主塔至首座岸邊橋墩整段邊跨底面與橫樑已全改為淺中灰風化混凝土，與外側引橋及橋墩質感一致；06.jpg 橋面柏油（#8c8e85 對實景 #8b8d83）、輪跡與纖細路燈均準確，僅餘 #19 車輛屬輕微差異。 |
| 走近看 | 合格 | [2024-06-30](https://commons.wikimedia.org/wiki/File:HK_SSP_%E6%98%82%E8%88%B9%E6%B4%B2_Stonecutters_Island_%E8%B2%A8%E6%AB%83%E7%A2%BC%E9%A0%AD%E8%B7%AF%E5%8D%97_Container_Port_Road_South_%E6%98%82%E8%88%B9%E6%B4%B2%E5%A4%A7%E6%A9%8B_Stonecutters_Bridge_%E9%9D%92%E6%B2%99%E5%85%AC%E8%B7%AF_Tsing_Sha_Highway_flyover_June_2024_R12S_14.jpg) 04.jpg 及 3 米／8 米行人視角（page-r5-2.jpg、page-r5-3.jpg）近看橋墩模板環縫、已修正為淺中灰混凝土的上方邊跨底面與橫樑、護欄、樹叢及加密後的波紋貨櫃列均銜接自然，較上一輪無任何新退步。 |
| 體量與比例 | 合格 | [2024-09-13](https://commons.wikimedia.org/wiki/File:Stonecutters_Bridge_and_Kwai_Tsing_Container_Terminals_Hong_Kong_2024_dllu.jpg) 雙獨柱錐形橋塔高寬比、混凝土與不鏽鋼轉折高度、主跨弧度、雙分離箱樑與邊跨喇叭頭橋墩比例均與 02.jpg、01.jpg、14.jpg 吻合（沿用第 3 輪） |
| 金屬 | 合格 | [2022-06-12](https://commons.wikimedia.org/wiki/File:Peeks_through_the_Stonecutters_Bridge_in_June_2022.jpg) 鋼箱樑與混凝土邊跨分界已準確移回主塔位置，07.jpg 主跨橋底保持深藍灰鋼箱樑（#1c2b3b 對實景 #131a24）並具清晰斜腹板轉折與板縫細節，03.jpg、04.jpg、02.jpg 兩岸邊跨則改為淺中灰混凝土，橋塔上段不鏽鋼明度（#989691 對 #aba8a6）亦貼近實景。 |
| 玻璃 | 照片不足 | 斜拉公路大橋無建築玻璃幕牆，僅塔尖燈箱有極小面積玻璃且無近景可核對（沿用第 3 輪） |
| 石材磚瓦 | 合格 | [2010-08-15](https://commons.wikimedia.org/wiki/File:Stonecutter_Bridge_Tower.jpg) 14.jpg 橋塔下段暖灰混凝土明度與模板縫已貼近實景（#a8a69c 對 #b4b0a6），05.jpg 碼頭地坪已補分塊接縫與輪跡污漬，僅塔身表面大片舊化起伏仍略偏乾淨屬輕微（沿用第 4 輪） |
| 標誌構件 | 合格 | [2022-06-12](https://commons.wikimedia.org/wiki/File:Peeks_through_the_Stonecutters_Bridge_in_June_2022.jpg) 07.jpg 雙箱樑間橫樑已統一為深藍灰鋼面、底面基本齊平且通風槽開孔比例勻稱，僅端頭略帶收斜造型屬輕微（沿用第 4 輪） |
| 入口與地面層 | 照片不足 | 高架斜拉公路大橋無建築出入口或地面大堂，橋底地面道路空間已於 street 評核（沿用第 3 輪） |
| 室內 | 不適用 | 公路橋樑無室內空間（沿用第 3 輪） |
| 綠植 | 合格 | [2024-06-30](https://commons.wikimedia.org/wiki/File:HK_SSP_%E6%98%82%E8%88%B9%E6%B4%B2_Stonecutters_Island_%E8%B2%A8%E6%AB%83%E7%A2%BC%E9%A0%AD%E8%B7%AF%E5%8D%97_Container_Port_Road_South_%E6%98%82%E8%88%B9%E6%B4%B2%E5%A4%A7%E6%A9%8B_Stonecutters_Bridge_%E9%9D%92%E6%B2%99%E5%85%AC%E8%B7%AF_Tsing_Sha_Highway_flyover_June_2024_R12S_04.jpg) 03.jpg 及行人視角圍欄旁已補種高低錯落的低矮灌木叢，路旁喬木間距與樹冠大小自然變化（沿用第 4 輪） |
| 周邊 | 合格 | [2024-06-03](https://commons.wikimedia.org/wiki/File:Kwai_Tsing_Container_Terminals_03-06-2024(2).jpg) 05.jpg 葵涌貨櫃碼頭原先大片空白水泥區已補滿密集平行的 20 呎與 40 呎混排貨櫃列，呈一至五層錯落堆高並配紅色龍門吊、高杆照明燈與岸橋吊機，連綿堆場感充分成立；11.jpg 地台邊緣輪廓（#23）僅屬輕微差異。 |

### 差異

| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 輪次 | 狀態 |
|---|---|---|---|---|---|---|---|---|
| 橋塔上段雙相拉絲不鏽鋼外殼（+175至+293米） | 金屬 | [2010-08-15](https://commons.wikimedia.org/wiki/File:Stonecutter_Bridge_Tower.jpg) | 14.jpg、15.jpg與06.jpg顯示+175米以上橋塔包覆冷銀灰色拉絲不鏽鋼，具細膩金屬拉絲紋理、節段環縫與隨天空漸變的柔和緞面反光；02.jpg與10.jpg遠景立面中上段呈柔和銀灰，與下段混凝土協調或略亮。 | 01-r1.jpg、06-r1.jpg、14-r1.jpg、15-r1.jpg與16-r1.jpg中上段不鏽鋼日光下過曝發白如石膏或白漆，缺乏拉絲紋理與天空色彩反射；而在02-r1.jpg與10-r1.jpg遠景立面卻反轉為比下段混凝土明顯更暗的深炭灰色。 | 嚴重 | 重調雙相不鏽鋼材質的基礎銀灰明度、粗糙度與環境貼圖反射平衡，加入微細拉絲法線紋理與節段環縫微色差，消除日光下發白如石膏與遠景側光反黑的極端失真。 | 1→2 | 複核者確認已修正 |
| 不鏽鋼橋塔縱向開槽及雙排拉索錨固凹口／導管 | 標誌構件 | [2010-08-15](https://commons.wikimedia.org/wiki/File:Stonecutter_Bridge_Tower.jpg) | 14.jpg、15.jpg與06.jpg清晰可見上段不鏽鋼外殼沿橋軸東西兩面貫通縱向凹槽縫隙，並於槽兩側排列整齊的28對深色橢圓形拉索錨固凹口與微凸金屬導管套筒。 | 14-r1.jpg、15-r1.jpg與view-lantern.png中上段塔身僅為平滑圓筒畫上一道細黑線，白色斜拉索直接插入光滑表面，完全缺失縱向分殼凹槽、深色錨固凹口與導管護罩。 | 嚴重 | 於東西兩座橋塔+175至+293米不鏽鋼段東西兩側製作清晰的縱向凹槽結構，並在每根斜拉索穿出位置加上深色橢圓錨固凹口與導管套筒，使近景如14.jpg與15.jpg般立體可辨。 | 1→2 | 複核者確認已修正 |
| 邊跨橋墩橫樑懸空外凸與橋墩結構造型 | 體量與比例 | [2024-06-30](https://commons.wikimedia.org/wiki/File:HK_SSP_%E6%98%82%E8%88%B9%E6%B4%B2_Stonecutters_Island_%E8%B2%A8%E6%AB%83%E7%A2%BC%E9%A0%AD%E8%B7%AF%E5%8D%97_Container_Port_Road_South_%E6%98%82%E8%88%B9%E6%B4%B2%E5%A4%A7%E6%A9%8B_Stonecutters_Bridge_%E9%9D%92%E6%B2%99%E5%85%AC%E8%B7%AF_Tsing_Sha_Highway_flyover_June_2024_R12S_14.jpg) | 01.jpg、02.jpg與10.jpg顯示東西邊跨各4座橋墩為寬厚收分的單柱橢圓形整體混凝土獨柱，頂部沿橋向大弧度加腋形成拱門狀墩間開口，橫樑完全收斂於雙箱橋面寬度之內，且邊跨橋面向兩岸明顯下傾。 | 04-r1.jpg仰視清楚可見橋墩頂部T形混凝土橫樑右側尖端伸出北側橋面外緣數米懸於藍天中；同時邊跨橋墩做成纖細雙肢H形柱（16-r1.jpg、sheet.png），欠缺01.jpg寬闊單柱與弧形縱向加腋特徵，邊跨縱坡亦明顯過平（02-r1.jpg）。 | 嚴重 | 修正04-r1.jpg橋墩橫樑寬度與定位，確保端頭嚴格收於雙箱橋底邊緣之內絕不外凸懸空；重塑邊跨4對橋墩為實景的單柱寬橢圓混凝土獨柱及流暢弧形縱向加腋，並適度加大邊跨縱向下坡。 | 1→2 | 複核者確認已修正 |
| 青沙公路行車橋面車輛造型 | 街上看 | [2023-10-23](https://commons.wikimedia.org/wiki/File:Stonecutters%27_Bridge_23-10-2023.jpg) | 06.jpg、01.jpg與15.jpg橋面行駛之私家車、貨車及雙層巴士皆具清晰車身造型、前後擋風玻璃、車輪與頭尾燈。 | 06-r1.jpg、15-r1.jpg與view-road.png前中景貨車僅為浮於黑塊上的空白長方白盒，無車輪與駕駛室；對面行車線黃色巴士只是畫兩道黑線的黃方塊（06-r1.jpg）；08-r1.jpg中線私家車只是一個貼橙條的灰方磚，嚴重拉低街景真實度。 | 嚴重 | 以具備正確車體輪廓、車窗、車輪、駕駛室與頭尾燈細節的低面數車輛及共用雙層巴士替換橋面所有粗糙方盒車。 | 1→2 | 複核者確認已修正 |
| 東岸八號貨櫃碼頭岸邊吊機朝向與結構細節 | 周邊 | [2024-06-03](https://commons.wikimedia.org/wiki/File:Kwai_Tsing_Container_Terminals_03-06-2024(2).jpg) | 05.jpg、01.jpg與09.jpg顯示八號碼頭北側泊位並排多座深藍色岸邊貨櫃起重機，高大鋼桁架伸臂垂直海堤向外海伸出（部分高揚），搭配精細機房、吊具與後方白色鋼桁架高燈塔。 | 05-r1.jpg、01-r1.jpg與view-elevation.png中東岸3座深藍岸邊吊機方向錯轉90度，伸臂平行北岸向西指向橋塔而非垂直伸出海面，導致05-r1.jpg面向海域完全不見伸臂，只見細黑A字架夾純白方盒；橙色龍門吊（view-base.png）為無輪組與駕駛室的粗紅積木，高燈塔做成實心粗白柱配黑方塊頂。 | 嚴重 | 將東岸深藍岸邊吊機旋轉90度使桁架伸臂垂直北岸海堤伸向海面（可部分設為仰臂姿態呼應01.jpg、05.jpg），補全伸臂桁架、機房細節、駕駛室與吊具；細化橙色輪胎式龍門吊輪組與結構，並改建白色實心燈柱為細長鋼桁架高燈塔。 | 1→2 | 複核者確認已修正 |
| 貨櫃堆場貨櫃箱體材質與地坪鋪面 | 走近看 | [2024-06-03](https://commons.wikimedia.org/wiki/File:Kwai_Tsing_Container_Terminals_03-06-2024(2).jpg) | 05.jpg與10.jpg顯示貨櫃具有鮮明豎向波紋鋼板、頂底邊樑、端門鎖桿與舊化鏽漬，密實排列於帶車道標線、油污與輪跡的混凝土地坪上。 | 05-r1.jpg、04-r1.jpg、03-r1.jpg與view-base.png中貨櫃全為平塗純色光滑長方塊（紅、橙、藍、綠、白），零波紋、零門縫、零舊痕；碼頭地坪呈乾淨淺灰方格瓷磚紋，且05-r1.jpg中下方空地出現異常懸浮圓形暗影。 | 嚴重 | 為所有貨櫃加上波紋壓筋、角柱框線、端門鎖桿與舊化色差貼圖，按真實箱區與行車通道加密佈局；為地坪添加輪胎印、油漬、伸縮縫與堆場標線，並排查移除05-r1.jpg空地上的不明圓形陰影。 | 1→2 | 複核者確認已修正 |
| 主跨橋底雙箱鋼樑與流線鋼橫樑 | 標誌構件 | [2022-06-12](https://commons.wikimedia.org/wiki/File:Peeks_through_the_Stonecutters_Bridge_in_June_2022.jpg) | 07.jpg顯示雙箱鋼樑底面與橫樑為一致的深炭灰啞光鋼漆；鋼橫樑與箱底齊平焊接，兩端呈俐落梯形斜角加腋順接內腹板，中央開孔近方形，且每隔數跨設有橋底檢修天車走道。 | 07-r1.jpg與view-under.png中鋼橫樑錯塗淺藍灰色，兩端呈圓弧下凸的狗骨形而與深黑箱底脫節；雙箱樑底面出現大片模糊噪點斑塊，欠缺工整鋼箱焊縫；另缺少07.jpg可見之橋底檢修走道。 | 嚴重 | 將主跨鋼橫樑改為與雙箱樑一致的深炭灰工業鋼漆，修正兩端為與箱底齊平的梯形斜角加腋，收斂箱底過大模糊污漬並補繪鋼板節段接縫，增設跨間橋底檢修走道與護欄。 | 1→2 | 複核者確認已修正 |
| 橋塔下段現澆混凝土塔身與底部圓錐裙座 | 石材磚瓦 | [2010-08-15](https://commons.wikimedia.org/wiki/File:Stonecutter_Bridge_Tower.jpg) | 14.jpg與15.jpg下段混凝土呈中性冷灰色，具清晰爬模施工橫縫、規律對拉螺桿孔、局部修補淺灰斑塊、細微骨料質感與雨痕舊化。 | eye-near-r1.jpg、eye-street-r1.jpg、14-r1.jpg與03-r1.jpg下段混凝土偏暖米黃且光滑如塑膠，僅有生硬均勻的灰橫線，無顆粒、螺桿孔與水漬舊痕；eye-near-r1.jpg底部圓錐斜裙多邊形分段過粗而出現顯著折角稜線，並伴隨嚴重拉伸變形的條紋與斑點貼圖。 | 嚴重 | 提高橋塔底部圓錐裙座的圓周段數並重新展開正確UV以消除拉伸畸變；調整下段混凝土為中性冷灰，加入細緻混凝土顆粒、爬模縫、對拉螺桿孔、修補色差與塔腳水漬舊痕。 | 1→2 | 複核者確認已修正 |
| 塔頂玻璃燈籠、鋼格柵頂台、避雷針與控制站玻璃 | 玻璃 | [2017-12-01](https://commons.wikimedia.org/wiki/File:High_Angle_Rescue_Training_at_Stonecutters_Bridge.jpg) | 09.jpg、15.jpg與06.jpg顯示塔頂玻璃燈籠順接塔身收分，採青綠微透建築玻璃（隱約見內部構架與燈具），頂面為內凹式環形鋼格柵檢修平台配放射鋼肋，並立有數米高細長避雷針與頂端紅燈。 | view-lantern.png中塔頂燈籠蓋成外凸平板圓盤，缺少09.jpg鋼格柵平台與15.jpg細長避雷針；燈籠玻璃呈不透明死白／淺灰藍片，零內部層次與分片反光變化；03-r1.jpg與view-base.png的葵涌控制站瞭望層玻璃同樣平塗灰藍無深度。 | 一般 | 將塔頂燈籠玻璃改為青綠微透、可隱見內部燈組鋼架並帶分片反光差異的真實玻璃材質；重塑塔頂為順接塔身的內凹鋼格柵平台與放射肋，補上細長避雷針與航空紅燈；同步加強葵涌控制站玻璃反射與室內暗部進深。 | 1→2 | 複核者確認已修正 |
| 橋面護欄、邊跨中央橫樑、拉索阻尼靴、路面材質與地面護欄碰撞 | 街上看 | [2023-10-23](https://commons.wikimedia.org/wiki/File:Stonecutters%27_Bridge_23-10-2023.jpg) | 06.jpg東邊跨橋面內外側均設約1米高實心混凝土New Jersey防撞牆上加雙金屬橫桿，雙幅橋面間僅於橋墩處設深凹混凝土箱型橫樑；08.jpg與15.jpg主跨拉索下端設精巧黑色錐形阻尼靴；橋面與地面道路（06.jpg、03.jpg、04.jpg）為帶粗糙骨料、輪轍黑帶與伸縮縫的舊化柏油。 | 06-r1.jpg與view-road.png東邊跨缺底層混凝土防撞牆而全用鏤空細金屬欄杆，且雙幅間填滿淺灰階梯狀平樑；08-r1.jpg與06-r1.jpg黑色拉索阻尼靴過粗過高如黑色煙囪管；橋面與地面道路（03-r1.jpg、04-r1.jpg）光滑如灰塑膠板；04-r1.jpg左側路邊有一混凝土方塊直接穿插進金屬欄杆。 | 一般 | 於東西混凝土邊跨補建實心混凝土New Jersey防撞牆及深凹墩位箱型橫樑；將主跨黑色拉索阻尼套縮細修短並改作錐形收口配金屬箍環；為高架與地面道路加入瀝青顆粒、輪轍黑帶及伸縮縫貼圖；移除04-r1.jpg左側穿插欄杆的混凝土塊。 | 1→2 | 複核者確認已修正 |
| 塔座地面層檢修附屬構築、橋底街面設施與控制站燈桿干擾 | 入口與地面層 | [2024-06-30](https://commons.wikimedia.org/wiki/File:HK_SSP_%E6%98%82%E8%88%B9%E6%B4%B2_Stonecutters_Island_%E8%B2%A8%E6%AB%83%E7%A2%BC%E9%A0%AD%E8%B7%AF%E5%8D%97_Container_Port_Road_South_%E6%98%82%E8%88%B9%E6%B4%B2%E5%A4%A7%E6%A9%8B_Stonecutters_Bridge_%E9%9D%92%E6%B2%99%E5%85%AC%E8%B7%AF_Tsing_Sha_Highway_flyover_June_2024_R12S_14.jpg) | 03.jpg與04.jpg顯示貨櫃碼頭南路橋底具一列整齊混凝土防撞石躉、鐵絲圍網、舊化行人路磚及清晰道路邊界；01.jpg與09.jpg葵涌控制站矗立於東塔旁，輪廓獨立清晰。 | eye-near-r1.jpg與eye-street-r1.jpg塔座兩側後方附屬構築僅為無門框、無門扇、無百葉的生硬空白灰塊；03-r1.jpg與04-r1.jpg橋底行人路單調平塗且欠混凝土石躉與圍網；03-r1.jpg及view-base.png中一支粗白燈柱緊貼葵涌控制站正後方，視覺上彷彿從控制塔頂長出。 | 一般 | 為塔座地面層檢修構築補上凹進門框、金屬檢修門、通風百葉與舊化水泥貼圖；在貨櫃碼頭南路橋底補置混凝土防撞石躉、鐵絲圍欄與舊化路磚；調整東岸高燈柱位置避開葵涌控制站正後方剪影。 | 1→2 | 複核者確認已修正 |
| 橋底道路濃密綠化帶與青衣／昂船洲岸邊草地植栽 | 綠植 | [2024-06-30](https://commons.wikimedia.org/wiki/File:HK_SSP_%E6%98%82%E8%88%B9%E6%B4%B2_Stonecutters_Island_%E8%B2%A8%E6%AB%83%E7%A2%BC%E9%A0%AD%E8%B7%AF%E5%8D%97_Container_Port_Road_South_%E6%98%82%E8%88%B9%E6%B4%B2%E5%A4%A7%E6%A9%8B_Stonecutters_Bridge_%E9%9D%92%E6%B2%99%E5%85%AC%E8%B7%AF_Tsing_Sha_Highway_flyover_June_2024_R12S_14.jpg) | 03.jpg與04.jpg昂船洲貨櫃碼頭南路兩旁密植6至12米高熱帶野生喬木與灌木叢；08.jpg與10.jpg青衣西岸大橋南側以白色工業儲油庫群與粗獷岸坡為主，並非大片 manicured 公園綠地。 | 03-r1.jpg與04-r1.jpg橋底道路旁喬灌木過於稀疏；青衣西岸南側與東岸（10-r1.jpg、16-r1.jpg、view-tower.png、view-piers.png）大面積鋪設均勻亮綠平塗草坪並等距植小圓球樹，公園化失真明顯；eye-street-r1.jpg與eye-near-r1.jpg右側混凝土硬地旁另冒出一撮孤立尖刺草簇。 | 一般 | 在貨櫃碼頭南路兩側加密高低錯落之熱帶喬木與灌木叢；縮減並自然化青衣西岸南側及東岸的大面積亮綠平塗草坪，改作具土色雜草紋理之坡地或工業海濱緩衝帶；移除eye-near-r1.jpg硬地邊突兀的孤立草簇。 | 1→2 | 複核者確認已修正 |
| 青衣西岸油庫地景、消波塊海堤、單體岸緣光暈與夜景水面反射 | 周邊 | [2017-07-09](https://commons.wikimedia.org/wiki/File:Stonecutters_Bridge_201707.jpg) | 08.jpg、10.jpg與12.jpg顯示青衣西岸南側矗立成片白色圓柱儲油庫，16.jpg與09.jpg岸線為厚實斜坡疊砌的混凝土消波塊海堤；12.jpg與16.jpg夜景以雙塔連貫藍青色洗牆光帶、頂部紅警示燈及塔下垂直水面倒影為主。 | 10-r1.jpg與view-tower.png青衣西岸南側誤作公園草坪而欠白色儲油庫群；16-r1.jpg與view-piers.png消波塊僅為單排小碎石貼於平板邊緣；viewer.png與view-piers.png兩岸外緣在深海上泛出明顯灰白羽化光暈；view-night.png在跨中水面畫出過亮橫向橙色長條與兩道斜向藍青光斑，且塔身下段白光過爆掩蓋藍青主調與塔頂紅燈。 | 一般 | 於青衣西岸南側增設白色圓柱儲油庫群以還原工業海濱語境；加厚兩岸斜坡式消波塊海堤疊砌體量；收斂單體岸地外緣與深色水面的過渡消除白灰光暈；重調夜景水面反射去除人造橙藍條紋，加強雙塔貫通藍青洗牆光帶並凸顯塔頂紅色航空警示燈。 | 1→2 | 複核者確認已修正 |
| 地圖近景鏡頭（map-close）取景與遠景橋塔明暗一致性 | 地圖遠看 | [2024-09-13](https://commons.wikimedia.org/wiki/File:Stonecutters_Bridge_and_Kwai_Tsing_Container_Terminals_Hong_Kong_2024_dllu.jpg) | 02.jpg與10.jpg遠景中雙塔上段拉絲不鏽鋼明亮柔和，不應比下段混凝土更暗；地圖拉近檢視時應清楚展示大橋主體結構。 | 02-r1.jpg與10-r1.jpg遠景雙塔上段發暗成炭灰色與實景相反；map-close.png因聚焦於海峽跨中0米水面高度而低於73.5米橋面，導致整個地圖近景截圖只剩空白深海與兩條二維底圖道路線，完全未見三維大橋模型。 | 一般 | 配合不鏽鋼材質修正統一遠景雙塔上段為明亮銀灰色；調整map-close的目標點或觀察視角（例如改瞄準東／西橋塔或提高觀察高程），確保地圖近景截圖能清晰呈現大橋立體細節。；保留原因：遠景雙塔上段明暗一致性已在 02-r2.jpg 與 10-r2.jpg 完全修正；map-close.png 係因共用工具近景截圖機位固定瞄準 1,596 米跨海大橋跨中 0 米水面（低於 73.5 米通航淨空橋面），不修改共用工具即無法改變取景，不影響 map.png／map-top.png 與單體還原度，依獨立盲審建議保留並於現況說明。 | 1 | 保留 |
| 遠景橋塔上段明度與兩岸引橋落腳 | 地圖遠看 | [2024-09-13](https://commons.wikimedia.org/wiki/File:Stonecutters_Bridge_and_Kwai_Tsing_Container_Terminals_Hong_Kong_2024_dllu.jpg) | 兩座橋塔上段在灰天背景前呈清晰中深灰色剪影，兩岸引橋全程連續延伸入寬廣陸地 | 未改，無退步；02.jpg 右側引橋最外端橋墩底座仍緊貼右側地台漸隱邊緣。 | 輕微 | 將右側地台漸隱起點略再外移半跨，令最外端橋墩底座視覺上穩落於陸地範圍內。 | 3 | 未處理 |
| 橋塔上段不鏽鋼外殼 | 金屬 | [2023-10-23](https://commons.wikimedia.org/wiki/File:Stonecutters%27_Bridge_23-10-2023.jpg) | 暖中性拉絲灰鋼（#aba8a6），帶清晰水平板縫、金屬質感與大片深淺舊化起伏（起伏 11.9、細紋理 8.8） | 過亮偏冷藍紫灰白（#acb7c1），表面過淨過滑（起伏 5.5、細紋理 2.6），幾乎看不到水平板縫與水痕色差（09.jpg、14.jpg 亦明顯） | 一般 | 將不鏽鋼底色調暖偏灰並降明度，疊加水平鋼板分縫、拉絲細紋理與縱向深淺風化色差貼圖 | 3→4 | 複核者確認已修正 |
| 主跨與邊跨橋底鋼箱樑 | 金屬 | [2022-06-12](https://commons.wikimedia.org/wiki/File:Peeks_through_the_Stonecutters_Bridge_in_June_2022.jpg) | 深藍灰塗裝鋼箱樑（#131a24），底面與斜腹板間可見明暗轉折及面板細節；岸邊邊跨底面（03.jpg、04.jpg）為淺中灰混凝土 | 07.jpg 主跨鋼箱樑底面已提亮至深藍灰（#1c2b3b），底面與斜腹板轉折及板縫清晰；但 03.jpg 前景橋墩至主塔間的近岸邊跨底面仍為深藍灰鋼面，02.jpg 主塔外側首跨亦呈深色 | 一般 | 將鋼箱樑與混凝土邊跨分界移回主塔位置，把主塔至首座岸邊橋墩間的邊跨底面與橫樑改為淺中灰風化混凝土 | 3→5 | 複核者確認已修正 |
| 主跨雙箱樑間橫樑結構 | 標誌構件 | [2022-06-12](https://commons.wikimedia.org/wiki/File:Peeks_through_the_Stonecutters_Bridge_in_June_2022.jpg) | 橫向鋼橫樑底面與雙箱樑底面基本齊平整合，通風槽矩形開口比例勻稱俐落 | 未改，無退步；07.jpg 主跨雙箱樑間的橫向鋼橫樑兩端仍略見斜收膨出，未完全與雙箱樑底面平直齊平。 | 輕微 | 將橫樑兩端斜收膨出部位再拉平收直，令底面與雙箱樑內緣轉角更貼近實景平直矩形。 | 3 | 未處理 |
| 橋面柏油路面、路燈與車輛 | 街上看 | [2023-10-23](https://commons.wikimedia.org/wiki/File:Stonecutters%27_Bridge_23-10-2023.jpg) | 偏暖黃綠灰柏油（#8b8d83），三車道皆有明顯深色輪跡帶、修補起伏（6.2）與橫向伸縮縫；內側路燈桿極纖細 | 未改，無退步；06.jpg 橋面柏油色調（#8c8e85）與路燈均貼近實景，但右側車道的紅色車輛輪廓仍偏方正且車漆較亮紅。 | 輕微 | 微調橋面車輛輪廓圓滑度並壓暗車漆反光至深酒紅或中性色調。 | 3 | 未處理 |
| 橋底地面道路與上方引橋底面 | 街上看 | [2024-06-30](https://commons.wikimedia.org/wiki/File:HK_SSP_%E6%98%82%E8%88%B9%E6%B4%B2_Stonecutters_Island_%E8%B2%A8%E6%AB%83%E7%A2%BC%E9%A0%AD%E8%B7%AF%E5%8D%97_Container_Port_Road_South_%E6%98%82%E8%88%B9%E6%B4%B2%E5%A4%A7%E6%A9%8B_Stonecutters_Bridge_%E9%9D%92%E6%B2%99%E5%85%AC%E8%B7%AF_Tsing_Sha_Highway_flyover_June_2024_R12S_04.jpg) | 上方引橋底面為淺中灰風化混凝土箱樑；下方柏油道路帶顆粒質感、輪胎磨痕與斑駁舊化 | 03.jpg 地面柏油路右側異常深色方框已移除，並補上顆粒質感與雙道輪跡舊化；但道路上方由前景橋墩延至主塔的整段近岸邊跨（佔畫面頂部大部）底面仍為深藍灰鋼面，僅首墩正上方一小段為淺灰混凝土 | 一般 | 將 03.jpg 地面道路上方從主塔至首座岸邊橋墩整段邊跨底面與橫樑改為淺中灰風化混凝土，與外側引橋一致 | 3→5 | 複核者確認已修正 |
| 行人眼高近景貨櫃與龍門吊細節 | 走近看 | [2024-06-03](https://commons.wikimedia.org/wiki/File:Kwai_Tsing_Container_Terminals_03-06-2024(2).jpg) | 貨櫃碼頭堆場具真實鏽漬塗裝與貨櫃五金結構，龍門吊為複雜桁架、駕駛室與橡膠輪胎結構 | 這一輪 3 米與 8 米行人視角（130°、310°）較上一輪看橋墩底座明顯變差，直面極粗糙低模橘色龍門吊（平板支架、純白無紋理方盒、純黑平光圓柱輪）及塞滿畫面的重複瓦楞貨櫃牆（缺角件、門鎖桿、字樣與舊化），地坪過平 | 嚴重 | 調整貨櫃擺位勿緊貼橋墩視線阻塞行人視角，或大幅細化近處龍門吊（加輪胎輪轂、桁架紋理、梯籠與舊化）及貨櫃門鎖、角件、字樣與地坪接觸陰影 | 3→4 | 複核者確認已修正 |
| 橋塔上段近距不鏽鋼面板細節 | 走近看 | [2017-12-01](https://commons.wikimedia.org/wiki/File:High_Angle_Rescue_Training_at_Stonecutters_Bridge.jpg) | 近看塔身上段為深灰拉絲金屬面板，具清晰水平接縫、扣件陰影與明顯表面舊化斑駁 | 近看呈光潔均勻的亮淺藍白圓柱，幾乎缺乏水平板縫、表面微粒與污漬深淺變化（14.jpg 亦偏亮過滑） | 一般 | 為橋塔上段不鏽鋼增加清晰的水平板塊接縫法線／色差、拉絲粗糙度貼圖與縱向雨漬舊化 | 3→4 | 複核者確認已修正 |
| 兩岸地台邊緣與海堤收口 | 周邊 | [2017-06-29](https://commons.wikimedia.org/wiki/File:Kwai_Tsing_Container_Terminals_aerial_view_2017.jpg) | 大橋連接廣闊連續的青衣島與昂船洲／葵涌貨櫃碼頭陸地，岸線具碼頭泊位及 16.jpg 所示消波塊海堤 | 未改，無退步；11.jpg 高空視角下兩岸碼頭地台仍呈較規整的矩形輪廓。 | 輕微 | 酌情加寬地台內陸縱深與漸隱過渡帶寬度，弱化高空視角下的矩形輪廓。 | 3 | 未處理 |
| 葵涌貨櫃碼頭堆場與岸橋吊機 | 周邊 | [2024-06-03](https://commons.wikimedia.org/wiki/File:Kwai_Tsing_Container_Terminals_03-06-2024(2).jpg) | 大片密集連綿的貨櫃堆場與整排高大岸橋吊機（具修長水平懸臂、桁架、走道與機械室） | 05.jpg 岸橋吊機已重做並補上修長水平前伸臂、後伸臂、拉桿、桁架門腿、帶窗機房及斜收懸臂，龍門吊亦已補上交叉桁架；但貨櫃堆疊密度與尺度變化幾乎未增，左側、岸線前方及右上大半碼頭仍為大片空白水泥地，兩組貨櫃堆幾乎一律四層高且長度單一 | 一般 | 在 05.jpg 碼頭大片空白水泥區增補密集平行的貨櫃列，混排 20 呎與 40 呎貨櫃及一至五層錯落堆高以形成連綿堆場感 | 3→5 | 複核者確認已修正 |
| 青衣油庫儲油罐群 | 周邊 | [2017-07-09](https://commons.wikimedia.org/wiki/File:Stonecutters_Bridge_201707.jpg) | 數十座大小高低各異的舊化白灰儲油罐，配盤梯、護欄、防溢堤、輸送管線與工業建築 | 僅約 6–8 座高度相若的純白平光光滑圓柱配折面圓錐頂（07.jpg 左下亦顯純白假感），無盤梯、管線、圍堤與舊化色差 | 一般 | 增加油罐尺寸與佈局變化，調柔純白並加輕微鏽漬／頂蓋深淺舊化，補上簡化盤梯、環形管線與低矮圍堤 | 3→4 | 複核者確認已修正 |
| 橋塔下段混凝土明度與地坪質感 | 石材磚瓦 | [2010-08-15](https://commons.wikimedia.org/wiki/File:Stonecutter_Bridge_Tower.jpg) | 塔身下段為偏亮暖灰清水混凝土（#b4b0a6），具水平模板縫與輕微豎向水痕 | 未改，無退步（本輪未單開 14-r5.jpg，依量色數據及 06.jpg、03.jpg 可見橋塔下段仍偏乾淨）；下段混凝土為 #a8a69c、大片深淺起伏 4.0（實景 #b4b0a6、起伏 8.1），缺輕微豎向雨漬與模板節段色差。 | 輕微 | 為橋塔下段混凝土貼圖疊加輕微豎向雨漬與模板節段深淺色差，拉高大片起伏並再略提亮貼近 #b4b0a6。 | 3 | 未處理 |
| 橋底道路下層灌木與植栽排列 | 綠植 | [2024-06-30](https://commons.wikimedia.org/wiki/File:HK_SSP_%E6%98%82%E8%88%B9%E6%B4%B2_Stonecutters_Island_%E8%B2%A8%E6%AB%83%E7%A2%BC%E9%A0%AD%E8%B7%AF%E5%8D%97_Container_Port_Road_South_%E6%98%82%E8%88%B9%E6%B4%B2%E5%A4%A7%E6%A9%8B_Stonecutters_Bridge_%E9%9D%92%E6%B2%99%E5%85%AC%E8%B7%AF_Tsing_Sha_Highway_flyover_June_2024_R12S_04.jpg) | 橋底人行道與圍欄旁具茂密不規則的喬木與低矮灌木叢 | 喬木枝葉自然，但圍欄下層灌木較稀疏，且 01.jpg 高視角可見部分行道樹排列略顯整齊單一 | 輕微 | 在橋底圍欄旁補種高低錯落的低矮灌木叢，並稍微打散高視角路旁喬木間距與樹冠大小 | 3→4 | 複核者確認已修正 |

### 量色

| 材料 | 照片 | 照片顏色 | 模型顏色 | 差別 | 說明 |
|---|---|---|---|---|---|
| 橋塔下段混凝土 | [2010-08-15](https://commons.wikimedia.org/wiki/File:Stonecutter_Bridge_Tower.jpg) | #b4b0a6 | #a8a69c | 太乾淨：大片深淺起伏 4.0，照片 8.1，缺污漬、水痕或修補的色差 | — |
| 橋塔上段不鏽鋼 | [2010-08-15](https://commons.wikimedia.org/wiki/File:Stonecutter_Bridge_Tower-2.jpg) | #aba8a6 | #989691 | 接近 | — |
| 橋面柏油路面 | [2023-10-23](https://commons.wikimedia.org/wiki/File:Stonecutters%27_Bridge_23-10-2023.jpg) | #8b8d83 | #8c8e85 | 接近 | — |
| 主跨橋底鋼箱樑 | [2022-06-12](https://commons.wikimedia.org/wiki/File:Peeks_through_the_Stonecutters_Bridge_in_June_2022.jpg) | #131a24 | #1c2b3b | 接近 | — |
| 邊跨混凝土橋墩 | [2024-06-30](https://commons.wikimedia.org/wiki/File:HK_SSP_%E6%98%82%E8%88%B9%E6%B4%B2_Stonecutters_Island_%E8%B2%A8%E6%AB%83%E7%A2%BC%E9%A0%AD%E8%B7%AF%E5%8D%97_Container_Port_Road_South_%E6%98%82%E8%88%B9%E6%B4%B2%E5%A4%A7%E6%A9%8B_Stonecutters_Bridge_%E9%9D%92%E6%B2%99%E5%85%AC%E8%B7%AF_Tsing_Sha_Highway_flyover_June_2024_R12S_04.jpg) | #96908c | #a09e95 | 接近 | — |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 中央 14.3 米雙箱氣隙橫向貫通無封死 | 0,76.2,-6.5 | 0,0,1 | 13.0 | 14.5 |
| 主跨淨空 73.5 米正下方直擊 Blender 鋼橫樑底面 | 9,50,0 | 0,1,0 | 23.0 | 24.2 |
| 青衣西塔不鏽鋼上段縱向凹槽深度核對 | -490,234,0 | -1,0,0 | 14.9 | 15.7 |
| 青衣西塔頂部 +295.3 米玻璃燈籠圓周輪廓 | -509,295.3,-15 | 0,0,1 | 11.2 | 12.0 |
| 昂船洲邊跨首座單柱混凝土橋墩外廓與軸位 | 588.75,30,15 | 0,0,-1 | 10.4 | 11.4 |

## 現況

- 已按第 4 輪獨立盲審餘下 3 項一般差異（`#17`、`#20`、`#24`）完成第 5 輪收口修正（模型版本 `5c27da865b68f96c33c1`）：將鋼箱樑與混凝土邊跨分界移回主塔位置（`|x| = 509 m`），令 `03.jpg`、`04.jpg`、`02.jpg` 兩岸邊跨箱底及橫樑全為淺中灰風化混凝土而主跨保留深藍灰鋼箱樑（`#1c2b3b`）；全面加密八號碼頭 `05.jpg` 混排 20 呎／40 呎及 1 至 5 層錯落堆高之貨櫃列並加設第 4 座龍門吊，同時維持 `592,248` 三角面低於 60 萬上限及零疊面、行人眼高視角零退步，並已通過第 5 輪獨立盲審複核（**12/12 適用項目全數合格**、`likeness: 4`、0 嚴重／0 一般／僅 5 項輕微未結項，`#17`、`#20`、`#24` 全數確認修正）。
- 仍為近似或未核實之處：兩側邊跨帽樑弧線與橋底檢修走道屬照片比例推算；青衣九號貨櫃碼頭、南灣角油庫群及昂船洲八號貨櫃碼頭僅建構緊貼大橋兩岸之前緣地帶，內陸側以柔化過渡銜接底圖；東西引橋平滑漸隱止於 ±988 米，不延伸遠端青沙公路與南灣隧道；貨櫃、官方巴士路線牌及橋上龍門架均不印製未經照片逐字核實之文字（`signs: {}`）；`map-close.png` 因共用工具固定瞄準跨中 0 米水面（低於 73.5 米淨空橋面），維持原保留說明。
- 未測項目：未在實體手機或真機觸控環境實測，僅以桌面及手機模擬視窗驗證。
- 本機檢查結果（模型版本 `5c27da865b68f96c33c1`）：
  - `npm run budget -- stonecutters`：遠景 `12,280` 三角面、`11` 次繪製、`29 KB`；近景 `592,248` 三角面（低於 600,000 上限，`ok`）。
  - `npm run detail -- stonecutters`：小體積高密件 `0.0%`，無紋理大裸面 `0.0%`（總面積 1,173,301 m²），共用舊化覆蓋 `64%`。
  - `npm run site -- stonecutters`：`holes 0`、`floating 0`、`slits 0`、`no floor 0`、`bare foot 0%`。
  - `npm run flicker -- stonecutters`：`stonecutters 沒有疊面`。
  - `npm run gaps -- stonecutters`：`0 from 0 places`。
  - `npm run terrain -- stonecutters`：`map: 0`，`mapExterior: 0`（`ok`）。
  - `npm run scope -- origin/main`：`Shared: 0`（`Landmarks: stonecutters`）。
  - `node --test tools/fonts.test.mjs`：`6/6 pass`。
  - `npm run links -- stonecutters`：全部 22 條連結可達（`0 dead`）。
  - `npm run hybrid -- stonecutters --rebuild`：以 Blender 5.2.6 LTS 逐位元組重建全部 5 組近景腳本（`tower-lower.js` × 2、`tower-upper.js` × 2、`tower-lantern.js` × 2、`cross-girder.js` × 56、`back-pier.js` × 6）。
  - `npm run inspect -- stonecutters`：`All checks passed`（0 error、0 warning，`ground y = 0.00 m`）。

## 學到甚麼

1. 使用 `HK_PROPS.street.steel()` 搭配自訂 `onBeforeCompile` 著色器時，片元程式內已宣告 `mn, ray, wp, tx, ty, mir, bw, fres` 等局部變數，注入程式段必須使用專屬前綴變數名，避免因變數重名觸發 WebGL 編譯錯誤導致整座不鏽鋼塔段消失。
2. 跨海大橋的水面應只在單體檢視器中以貼合底圖水色（`#0b202e`）與橢圓徑向淡出的方式顯示，並在 `map` 與 `mapExterior` 隱藏，才能讓地圖底圖海面自然接上兩岸 OSM 海堤而絕不出現硬邊藍色水帶；內陸地坪外緣須用 C1 切向 `HK_PROPS.roadside().fade()`（`ends: 0`）配合預暗淡出，避免硬邊浮塊與泛白霧暈。
3. 將貨櫃碼頭高架設施（岸橋、輪胎吊、控制站、高桿燈塔）置於主橋結構群組內，而僅將 20 米以下的岸台、道路、貨櫃與林木列入 `scenery`，即可兼顧地面視覺豐富度與 `npm run terrain` `0 / 0` 規範。
4. 將 `HK_PROPS.weather` 套用於具自訂夜景洗牆著色器的塔身混凝土時，設 `hold: 0` 可在保留日間暖灰爬模水痕及 54% 共用舊化覆蓋的同時，避免洗淡夜景藍青投光。
