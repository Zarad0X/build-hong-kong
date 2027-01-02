# 中環至半山自動扶梯 · Central–Mid-Levels Escalator

## 範圍

香港中環至半山自動扶手電梯系統（1993 年啟用，由香港政府路政署興建與管理）**完整全線約 800 米、垂直攀升 135 米**之戶外有蓋扶梯及行人天橋系統：北起**皇后大道中 100QRC**（緊鄰中環街市南側而不重疊），經**士丹利街**、**威靈頓街**、**閣麟街**雙酒紅飾帶高架天橋、**擺花街**折彎與港鐵特惠站、**上段閣麟街**與**荷李活道**天橋（嚴格位於大館西側零重疊），轉入**蘇豪區些利街**淺灰綠天幕斜坡扶梯，穿越**士丹頓街**、**伊利近街**（潮人生命堂與蘇豪 7-Eleven）、**堅道**高架天橋、**列拿士地臺**、**回教清真禮拜總堂**及**摩羅廟街**，再經**摩羅廟交加街**、**卑利街**、**羅便臣道**花崗岩擋土牆高架天橋與曲頂階梯，最後沿 `22E`、`23E` 陡坡扶梯直抵**干德道終點站**。

**分段精建範圍與各段表現年份（依維護者最新建議進一步收窄精細街景至「中環至荷李活道」一段，保留全線 800 m 完整扶梯本體，荷李活道以上兩旁大廈全面以淡色簡化建築體量帶過，不再留空或堆疊半完成細節）：**

| 路段 | 座標範圍 (`zOld`) | 精建層次 | 表現年份 | 主要參考實景照片 |
|---|---|---|---|---|
| 皇后大道中起點與 100QRC | `79 .. 113` | **精建街景與入口**：100QRC 退台柱廊、落地鋼梯與沿街實景地舖 | 2012–2021（起點樓梯 2021-10） | 2021-10 皇后大道中天橋鋼梯、2012-06 100QRC 扇形拱棚 |
| **核心精細段：中環閣麟街至擺花街與荷李活道** | `-106 .. 79` | **全細節實景街區**：逐棟差異化舊樓立面與高低不一深凹多格窗／通長商業窗、風扇格冷氣機與支架、外露喉管、斜簷篷與捲閘、明亮陳設內凹地舖（零編造店名）、擺花街兩層綠舖 LINLEE＋上方舊淺紫擺花大廈、粉灰帶紅線高架橋身與透黃光半透明頂篷、`HK_PROPS.roadside`/`street` 鋪面 | **2024-09 至 2025-02** | 2025-02 士丹利街春回堂／閣麟大廈、2024-09 閣麟街翡翠中心／蛇王芬、2025-02 擺花街 LINLEE／擺花大廈／LUSH／7-Eleven、2023-02 荷李活道天橋 |
| 荷李活道以上至干德道（些利街、堅道、摩羅廟街、羅便臣道至 23E 終點） | `-564 .. -106` | **收窄範圍（淡色簡化體量帶過）**：完整保留 800 m 扶梯、瓷磚柱與梯級、跨街天橋、羅便臣道花崗岩擋土牆與階梯、干德道 23E 拱門、斜坡鋪面及共用喬木；兩旁大廈改為連貫錯落的淡色簡化建築體量（無半完成窗格或零散雜件），待後續逐段擴充 | 2021–2025（扶梯本體與終點） | 2025-01 些利街斜道與伊利近街、2023-02 羅便臣道天橋與干德道 23E 拱門 |

全模型採中心對齊坐標系：原點 `[114.1526623, 22.2813648]`（位於伊利近街／些利街中段），朝向 `heading = 223.3°`，涵蓋 `79.3 m × 688.3 m`（單體檢視總高度 `143.6 m`，山坡地面由皇后大道中 `0.00 m` 沿 5.8 m 封閉貼坡台基持續攀升至干德道終點 `135.00 m`）。地圖遠景（`map`）與地圖近景（`mapExterior`）嚴格遵守「地圖是平的」規範，將全線街道與建築落在 `y = 0.00 m` 平面（且底板採貼近深色地圖底色的收緊邊界，無突兀淺色直切方塊）、高架橋與天橋置於街面以上約 `5.6 m`、`terrain` 實測抬升地面面積為 `0 m²`（遠景與近景皆零抬升），荷李活道折角距大館（`taikwun`）淨空逾 `+9.9 m`、北端 100QRC 距中環街市（`cm`）南緣零重疊。所有文字招牌嚴格核對有日期之實景照片與有效官方來源（共 81 條核實文字），照片讀不到的店名與展示板一律留白或改用純色無字燈箱，絕不編造店名。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 皇后大道中 100QRC 起點（2012） | https://commons.wikimedia.org/wiki/File:Central%E2%80%93Mid-levels_Escalators_Central_Entrance.jpg | 100QRC 扇形透光拱頂起點大廳、黃格防停線、綠箭指示箱與 5T 爬升起點 | 現場實景照片，2012-06（附 GPS） |
| 皇后大道中 2021 天橋鋼梯（2021） | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_Queen%27s_Road_Central_Market_footbridge_stairs_visitors_October_2021_SS2.jpg | 皇后大道中起點白包樑玻璃護欄天橋、深灰鋼構落地樓梯、交通燈與左側樹池闊葉行道樹 | 現場實景照片，2021-10（附 GPS） |
| 士丹利街春回堂與閣麟街高架（2025-02） | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_shop_Good_Spring_Company_n_Central-Mid-levels_Escalator_February_2025_R12S_02.jpg | 春回堂藥行白紙皮石、青綠捲閘、鐵花氣窗與三台冷氣機、士丹利街紅消防栓、閣麟大廈 7-Eleven 橙牆、King's Tailor、雙黃線柏油路與渠蓋 | 現場實景照片，2025-02 |
| 閣麟街翡翠中心與沿街地舖（2024-09） | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_%E4%B8%AD%E7%92%B0%E8%87%B3%E5%8D%8A%E5%B1%B1%E8%87%AA%E5%8B%95%E6%89%B6%E6%89%8B%E9%9B%BB%E6%A2%AF%E7%B3%BB%E7%B5%B1_Central-Mid-Levels_escalators_September_2024_R12S_07.jpg | 翡翠中心花崗岩拱門與階梯牆、挑出三層深色玻璃幕牆、Silk.、Tommy Yummy、Alice PIZZA 及閣麟街磚鋪人行道與渠蓋 | 現場實景照片，2024-09 |
| 閣麟街扶梯通道與招牌（2024-09） | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_%E4%B8%AD%E7%92%B0%E8%87%B3%E5%8D%8A%E5%B1%B1%E8%87%AA%E5%8B%95%E6%89%B6%E6%89%8B%E9%9B%BB%E6%A2%AF%E7%B3%BB%E7%B5%B1_Central-Mid-Levels_escalators_September_2024_R12S_05.jpg | 閣麟街 6T 自動行人道內部半透明拱頂、並行步行梯、安全掛牌及沿街舊樓與蛇王芬街景 | 現場實景照片，2024-09 |
| 閣麟街高架扶梯全貌（日間） | https://commons.wikimedia.org/wiki/File:HK_Central_Cochrane_Street_Central-Mid-Levels_escalators_1.JPG | 閣麟街高架混凝土箱樑雙酒紅水平飾帶、白磚壓頂、灰綠垂直瓷磚圓柱、拉絲不鏽鋼圓柱列與弧形天幕 | 現場實景照片，2008-06 |
| 閣麟街高架扶梯夜景（2016） | https://commons.wikimedia.org/wiki/File:HK_Central_footbridge_night_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_May_2016_DSC.jpg | 夜間天幕螢光燈帶發光效果、箱樑雙酒紅條紋與中環暖黃街燈夜景氣氛 | 現場夜景照片，2016-05 |
| 扶梯通道與弧頂天幕（2022） | https://commons.wikimedia.org/wiki/File:Central-Mid-Levels_Escalator_and_Walkway_System_20-05-2022.jpg | 通道內中央燈槽脊樑、弧形香檳灰鋼肋、半透明白頂棚、圓筒監控與平行階梯步行道 | 現場實景照片，2022-05 |
| 扶梯入口端頭與綠箭燈箱（2015） | https://commons.wikimedia.org/wiki/File:Central-Mid-Levels_Escalator_and_Walkway_System_15-07-2015(1).jpg | 弧形不鏽鋼扶手端頭、黃格防停地線、雙吊桿綠箭方向燈箱與弧頂出口梯口 | 現場實景照片，2015-07 |
| 港鐵特惠站與指示牌夜景 | https://commons.wikimedia.org/wiki/File:HK_Central_footbridge_interior_night_Hollywood_Road_MTR_Fare_saver_terminal.jpg | 港鐵特惠站（拍一拍即慳 $2）機座、黑黃斜紋邊、八達通拍卡座與政府棕紅吊掛指示牌 | 現場夜景照片，2016-05 |
| 擺花街天橋交界與路牌（2025-02） | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%93%BA%E8%8A%B1%E8%A1%97_Lyndhurst_Terrace_name_sign_n_Central-MidLevels_Escalators_footbridge_February_2025_R12S_02.jpg | 擺花街 60-44 雙箭路牌、紫白擺花大廈、LINLEE 青綠店與銀捲閘及紅消防栓、藍色祥興 7-Eleven、LUSH、倒角混凝土橋墩與磨損柏油路 | 現場實景照片，2025-02 |
| 擺花街天橋無障礙升降機（2022） | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_Lyndhurst_Terrace_footbridge_elevator_November_2022_Px3.jpg | 擺花街南端玻璃鋼架無障礙升降機井、雨篷與紫紅政府路標柱 | 現場實景照片，2022-11（附 GPS） |
| 蛇王芬飯店與橋底出口梯（2018） | https://commons.wikimedia.org/wiki/File:Ser_Wong_Fun_Restaurant,_Hong_Kong_(20181012150936).jpg | 閣麟街 30 號蛇王芬飯店黑金橫匾、伸出招牌、暗紅布篷、燈籠、花槽與弧頂出口樓梯 | 現場實景照片，2018-10（附 GPS） |
| 荷李活道天橋與大館西翼（2023-02） | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA%E5%8D%80_SOHO_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Central-Mid-Levels_escalators_view_Tai_Kwun_Old_Bailey_Street_Hollywood_Road_footbridge_February_2023_Px3.jpg | 荷李活道高架轉折天橋於奧卑利街與大館警察總部西側淨空穿越並銜接些利街 | 現場實景照片，2023-02（附 GPS） |
| 蘇豪些利街斜道與舊樓（2025-01） | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Mid-levels_Escalators_January_2025_R12S_08.jpg | 些利街深灰掃帚紋舊混凝土斜路、渠蓋、錯級鍍鋅圓角護欄、右側嚴重水漬米白舊牆、外露直立排水管、冷氣支架與坑鐵小簷篷 | 現場實景照片，2025-01 |
| 伊利近街 7-Eleven 與潮人生命堂（2025-01） | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_shop_7-Eleven_Store_n_Hong_Kong_Swatow_Christian_Church_n_Central_Mid-levels_Escalators_January_2025_R12S.jpg | 伊利近街轉角 7-Eleven（urban:）白磚唐樓與突出 7-Eleven 燈箱、潮人生命堂白三角豎肋與冷氣機、斑馬線五道集水溝格柵、黃色觸覺磚與黃黑斑馬燈柱 | 現場實景照片，2025-01 |
| 伊利近街 7-Eleven 與 EL CERDO（2025-01） | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_shop_7-Eleven_Store_January_2025_R12S_09.jpg | 伊利近街 EL CERDO 深木內凹餐廳門面、7-Eleven、灰磚人行道、磨損斑馬線與渠蓋 | 現場實景照片，2025-01 |
| 些利街潮人生命堂外牆與路牌（2025-01） | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg | 潮人生命堂粉紅馬賽克牆「基督教香港潮人生命堂」直排銅字與紅白直牌、些利街 14-20 牆牌、紫紅／藍政府路標柱及白色外露排水喉管 | 現場實景照片，2025-01 |
| 蘇豪區些利街與潮人生命堂（2023-02） | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA%E5%8D%80_SOHO_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Central-Mid-Levels_escalators_Elgin_Street_February_2023_Px3_01.jpg | 高角度俯瞰些利街灰黑通花磚舊唐樓、黃綠塗漆 1F 店面、CAPO CENTRALE、Sole Mio、潮人生命堂大銅十字架、木長椅與伊利近街斑馬線 | 現場實景照片，2023-02（附 GPS） |
| 堅道與些利街口東望（2017-01） | https://commons.wikimedia.org/wiki/File:Caine_Road_near_Shelley_Street_towards_East.jpg | 堅道北側紫白中國銀行唐樓、墨綠唐樓與粉紅唐樓排屋、南側深色玻璃綠牆商廈、雙白實線柏油車道、雙黃線、灰磚行人路與護欄 | 現場實景照片，2017-01 |
| 堅道高架跨街天橋（2007） | https://commons.wikimedia.org/wiki/File:HK_Central_Mid-Level_Caine_Road_n_Elgin_Street_Junction_a.jpg | 些利街 15E 扶梯凌空橫跨堅道行車道的淺灰綠鑲邊有蓋天橋與兩側樓宇尺度 | 現場實景照片，2007-11 |
| 回教清真禮拜總堂街門（2011） | https://commons.wikimedia.org/wiki/File:HK_Mid-levels_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_%E6%91%A9%E7%BE%85%E5%BB%9F_Jamia_Mosque_entrance_gate_Jan-2011.jpg | 些利街上段一級歷史建築回教清真禮拜總堂淡綠抹灰殿宇與圓頂 | 現場實景照片，2011-01（附 GPS） |
| 羅便臣道高架天橋與休憩平台（2023-02） | https://commons.wikimedia.org/wiki/File:HK_ML_%E5%8D%8A%E5%B1%B1%E5%8D%80_Mid-levels_%E7%BE%85%E4%BE%BF%E8%87%A3%E9%81%93_Robinson_Road_%E4%B8%AD%E7%92%B0%E8%87%B3%E5%8D%8A%E5%B1%B1%E8%87%AA%E5%8B%95%E6%89%B6%E6%89%8B%E9%9B%BB%E6%A2%AF_Central-Mid-levels_escalators_%E5%A4%A9%E6%A9%8B_footbridge_Peel_Street_Mosque_Junction_February_2023_Px3.jpg | 羅便臣道香檳米色高架橫向天橋、橋旁長椅與老榕休憩平台及山坡車行淨空 | 現場實景照片，2023-02（附 GPS） |
| 羅便臣道高架天橋與擋土牆樓梯（2023-02） | https://commons.wikimedia.org/wiki/File:HK_ML_%E5%8D%8A%E5%B1%B1%E5%8D%80_Mid-levels_%E7%BE%85%E4%BE%BF%E8%87%A3%E9%81%93_Robinson_Road_%E4%B8%AD%E7%92%B0%E8%87%B3%E5%8D%8A%E5%B1%B1%E8%87%AA%E5%8B%95%E6%89%B6%E6%89%8B%E9%9B%BB%E6%A2%AF_Central-Mid-levels_escalators_%E5%A4%A9%E6%A9%8B_footbridge_stairs_February_2023_Px3.jpg | 羅便臣道花崗岩擋土牆及沿牆斜降的七跨曲頂弧棚出口樓梯 | 現場實景照片，2023-02（附 GPS） |
| 干德道終點 23E 拱門與路標（2023-02） | https://commons.wikimedia.org/wiki/File:HK_ML_%E5%8D%8A%E5%B1%B1%E5%8D%80_Mid-levels_%E5%B9%B2%E5%BE%B7%E9%81%93_Conduit_Road_February_2023_Px3_002.jpg | 干德道終點 23E 雙圓米磚柱、曲頂香檳弧門與折彎下坡簷口、石球門柱、紫紅／藍色半山路標柱 | 現場實景照片，2023-02（附 GPS） |
| 干德道終點近照（2017） | https://commons.wikimedia.org/wiki/File:Central-Mid-Levels_Escalator_near_Conduit_Road.jpg | 23E 頂端雙圓磁磚柱細部、懸吊 LED 顯示盒、黃格防停線與平行露天梯級 | 現場實景照片，2017-01 |
| OSM 全線 800 米自動扶梯關係 | https://www.openstreetmap.org/relation/21912378 | 全系統 54 條 OSM 路徑精確坐標與沿線建築輪廓 | © OpenStreetMap contributors |
| 地政總署數碼地圖與正射影像 | https://portal.csdi.gov.hk/ | Z18 數碼底圖、樓宇名稱標籤、正射航拍及皇后大道中至干德道分區高程 | 政府地圖與正射影像 |

還缺甚麼：未取得路政署原設計施工圖與各沿街私人大廈竣工剖面圖，故每段山坡細部標高曲線與後巷背牆開窗係依 OSM、地政總署 mPD 高程與 2012–2025 實景照片比例推定；半山上段（堅道以南至干德道）沿街私人住宅待後續取得近期逐棟立面照後再分段補建。

## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 全系統自皇后大道中 100QRC 經士丹利街、威靈頓街、閣麟街、擺花街、荷李活道、些利街（士丹頓街、伊利近街、堅道、列拿士地臺、摩羅廟街）、摩羅廟交加街及羅便臣道直達干德道終點，全長約 800 米（主軸三維路徑 769 m＋100QRC 大廳與五組出口梯逾 800 m） | OSM 全線 800 米自動扶梯關係、地政總署數碼地圖與正射影像 | 符合，29 段連續路徑依 OSM relation/21912378 對位，荷李活道折角退讓大館 `+9.9 m`（連地圖排除框淨距 `+3.1 m`）、北端距中環街市 `+3.0 m` 零重疊 |
| 單體檢視保留皇后大道中（0.00 m）至干德道終點（135.00 m）完整 135 m 山坡攀升；地圖遠景與地圖近景按平面街面（y = 0.00 m）鋪設，高架天橋距街面約 5.6 m、山坡段貼地運行，零懸空斜坡 | 地政總署數碼地圖與正射影像、OSM 全線 800 米自動扶梯關係 | 符合，`npm run terrain` 於 `map` 與 `mapExterior` 均為 `0 m²`（`ok`），單體檢視完整保留 26 節點 135 m 山坡與羅便臣道花崗岩擋土牆 |
| 全線呈現三段實景色彩、金屬玻璃材質、營運安全設施與錯落天際線：皇后大道中 2021 現況設落地深灰鋼樓梯、白包樑玻璃護欄天橋、灰綠垂直肋紋圓柱與 100QRC 退台花崗岩騎樓及八角放射扇形拱棚；中環閣麟街高架為深炭灰烤漆屋簷（零屋簷紅線）、帶雙道棗紅凹槽飾線與白方磚壓頂的舊化混凝土箱樑、預製分縫底板配雙排方形嵌入底燈、透明玻璃護欄與拉絲不鏽鋼圓柱、修長灰綠肋紋瓷磚圓柱與倒角混凝土跨街橋墩，廊道內配連續暖白頂燈、紅／綠方向燈箱、琥珀點陣 LED 時間方向屏、雙語安全掛牌及並行棕灰槽紋步行梯；蘇豪些利街段依 2021 實景改為灰綠折線封簷與圓鋼柱、深綠直欄、窄條垂直肋紋灰綠瓷磚矮牆與柱身雙語守則牌；半山上段轉為香檳米色天幕＋米磚承柱；兩側為 3–5 層舊唐樓配後方纖細高層住宅大廈、0.46 m 內凹暖光地舖與分區拼花／框格地磚、排水鐵篦、鍍鋅護欄、交通燈、紫色垃圾桶、正尺度舊化消防栓、棕櫚花槽及共用 `HK_PROPS.tree`／`HK_PROPS.topiary` 成熟行道樹 | 閣麟街高架扶梯全貌（日間）、蘇豪區些利街與潮人生命堂（2023）、摩羅廟交加街與輝煌豪園（2023） | 符合，大面平塗比例僅 0.2%，金屬拉絲（`hk.satin`）、玻璃反射（`hk.glass`）、接觸陰影（`hk.contact`）、全線營運安全構件及共用老榕／修剪街樹已全面套用 |
| 閣麟街核心段完整保留雙酒紅高架箱樑、外張圓柱、弧頂天幕、威靈頓街／擺花街弧頂出口梯、擺花街南端玻璃升降機、港鐵特惠站及兩側 15 棟中環實景建築（蛇王芬、Alice Pizza 18、翡翠中心、LUSH、7-Eleven、LINLEE、一點心、The Mood、ZEROONE） | 擺花街天橋交界與路牌（2025）、蛇王芬飯店與橋底出口梯（2018）、港鐵特惠站與指示牌夜景 | 符合，閣麟街核心段三條空間抽查數值與舊版精確吻合至釐米級 |
| 100QRC 起點設八角透光玻璃拱頂大廳與士丹利街春回堂藥行街景；蘇豪伊利近街設粉紅磚牆配大銅十字架與白肋窗的基督教香港潮人生命堂、對街 7-Eleven（「urban:」）及些利街上段一級古蹟回教清真禮拜總堂；羅便臣道設青藤花崗岩擋土牆、七跨曲頂階梯及老榕長椅休憩平台 | 皇后大道中 100QRC 起點（2012）、士丹利街春回堂與高架橋（2025）、蘇豪區些利街與潮人生命堂（2023）、回教清真禮拜總堂街門（2011）、羅便臣道高架天橋與擋土牆樓梯（2023） | 符合，起點大廳、春回堂、潮人生命堂、蘇豪 7-Eleven、清真寺與羅便臣道擋土牆平台均已依實景定位建模 |
| 干德道終點站（23E）設雙圓米磚出入口柱、曲頂香檳弧門與向下折彎簷口、懸吊 LED 顯示盒、黃格防停線、路政署 23E 雙語告示牌、紫紅／藍色半山路標柱及石球門柱，並沿全線 14 條橫街布設官方雙箭路牌與 22 座彎臂街燈 | 干德道終點 23E 拱門與路標（2023）、干德道終點近照（2017）、擺花街天橋交界與路牌（2025） | 符合，干德道 23E 雙柱曲頂拱門由 Blender 5.2.6 專屬建模並與下坡扶梯精準對接 |
| 夜景模式（`night`）將天空反射降至 0.12，呈現整條 800 米連續發光的半透明天幕光帶自中環蜿蜒攀升 135 米山坡至干德道，同步點亮商舖燈箱、橋底嵌燈、街燈與住宅窗光 | 閣麟街高架扶梯夜景（2016）、港鐵特惠站與指示牌夜景 | 符合，`lightScale: [0.14, 0.10, 0.18]` 並加設全線 26 跨天幕夜光帶及單體專用暖冷點光源 |

## 專屬構件與工法

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 扶梯弧頂天幕鋼肋與端托架 | sculpt | blender | https://commons.wikimedia.org/wiki/File:Central-Mid-Levels_Escalator_and_Walkway_System_20-05-2022.jpg | 具凹槽工字截面的圓弧鋼肋、兩端斜撐托架與中央燈槽吊鞍須由曲面掃掠成型 | studio/tools/midlevels-escalator/canopy_arch.py | landmarks/midlevels-escalator/close/canopy-arch.js | mleCanopyArch | deck | 全線 800 m 三色分區掛接 276 組實例，依高架與山坡槽寬比例縮放並配 `hk.satin` 拉絲金屬反光 |
| 高架橋修長圓柱與緊湊倒角承帽 | sculpt | blender | https://commons.wikimedia.org/wiki/File:HK_Central_Cochrane_Street_Central-Mid-Levels_escalators_1.JPG | 修長 0.82 m 圓柱柱身附柱面垂直 UV 並向頂部收斂成緊湊倒角托樑柱帽，統一貼淺灰綠垂直肋紋瓷磚與半山米磚（跨行車道 7 座改採倒角方形風化混凝土 T 形橋墩） | studio/tools/midlevels-escalator/viaduct_pier.py | landmarks/midlevels-escalator/close/viaduct-pier.js | mleViaductPier | cochrane | 全線瓷磚圓柱與半山米磚柱共 19 組實例，重建加入柱面垂直 UV 紋理映射並移除粗糙六角領圈 |
| 扶梯不鏽鋼弧形扶手端頭 | sculpt | blender | https://commons.wikimedia.org/wiki/File:Central-Mid-Levels_Escalator_and_Walkway_System_15-07-2015(1).jpg | 180 度迴轉 C 形黑色扶手導軌、圓弧不鏽鋼護板與斜面裙腳須掃掠精雕 | studio/tools/midlevels-escalator/escalator_newel.py | landmarks/midlevels-escalator/close/escalator-newel.js | mleEscalatorNewel | deck | 全線 5T–7T 及 8E–23E 進出端頭共置 72 組實例，貼合左右欄板 |
| 出口樓梯弧頂天棚罩拱架 | sculpt | blender | https://commons.wikimedia.org/wiki/File:HK_ML_%E5%8D%8A%E5%B1%B1%E5%8D%80_Mid-levels_%E7%BE%85%E4%BE%BF%E8%87%A3%E9%81%93_Robinson_Road_%E4%B8%AD%E7%92%B0%E8%87%B3%E5%8D%8A%E5%B1%B1%E8%87%AA%E5%8B%95%E6%89%B6%E6%89%8B%E9%9B%BB%E6%A2%AF_Central-Mid-levels_escalators_%E5%A4%A9%E6%A9%8B_footbridge_stairs_February_2023_Px3.jpg | 出口梯兩側捲邊天溝縱樑與多段圓弧鋁肋罩框具連續曲率與折邊 | studio/tools/midlevels-escalator/stair_hood.py | landmarks/midlevels-escalator/close/stair-hood.js | mleStairHood | upper | 100QRC、威靈頓街、擺花街、堅道及羅便臣道擋土牆階梯共 25 組實例 |
| 港式雙箭街名路牌框座與柱 | sculpt | blender | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%93%BA%E8%8A%B1%E8%A1%97_Lyndhurst_Terrace_name_sign_n_Central-MidLevels_Escalators_footbridge_February_2025_R12S_02.jpg | 鍍鋅圓柱、階梯底座、背面抱箍及八邊倒角雙箭牌框須實體車削與斜切 | studio/tools/midlevels-escalator/street_sign_post.py | landmarks/midlevels-escalator/close/street-sign-post.js | mleStreetSignPost | lyndhurst | 沿全線皇后大道中至干德道 14 條交界街道布設 14 組實例，正面貼雙語路牌 |
| 路政署彎臂眼鏡蛇頭街燈柱 | sculpt | blender | https://commons.wikimedia.org/wiki/File:HK_Central_Cochrane_Street_Central-Mid-Levels_escalators_1.JPG | 八角檢修底座、錐形燈柱、流線彎臂與橢圓燈罩須由路徑掃掠與放樣成形 | studio/tools/midlevels-escalator/lamp_post.py | landmarks/midlevels-escalator/close/lamp-post.js | mleLampPost | cochrane | 沿 800 m 全線斜坡布設 22 座實例，夜間自動點亮暖黃燈頭 |
| 干德道終點 23E 雙柱曲頂拱門 | sculpt | blender | https://commons.wikimedia.org/wiki/File:Central-Mid-Levels_Escalator_near_Conduit_Road.jpg | 雙圓米磚出入口柱、曲頂前挑弧門、陡坡折彎簷口樑與懸吊 LED 框架須立體放樣掃掠成型 | studio/tools/midlevels-escalator/conduit_portal.py | landmarks/midlevels-escalator/close/conduit-portal.js | mleConduitPortal | upper | 置於干德道終點 23E 頂端，精準對接陡坡扶梯並通過射線淨空抽查 |
| 全線 800 m 扶梯結構、山坡地形與沿街建築群 | measured | parametric | https://www.openstreetmap.org/relation/21912378 | 依 OSM 關係與地政總署底圖以實例合批組裝 29 段扶梯／天橋、135 m 山坡地形及沿線 40+ 棟實景與脈絡樓宇 | - | landmarks/midlevels-escalator/midlevels-escalator.js | - | orbit | 遠景以 InstancedMesh 控制在預算內；非核心段住宅確切層高與背巷細節為推定 |
| 全線 14 街雙箭路牌、特惠站與沿街常設招牌 | graphic | vector | https://commons.wikimedia.org/wiki/File:HK_Central_footbridge_interior_night_Hollywood_Road_MTR_Fare_saver_terminal.jpg | 高解析向量畫布還原 100QRC、春回堂、蛇王芬、Alice Pizza、翡翠中心、LUSH、三處 7-Eleven、LINLEE、潮人生命堂、清真寺、港鐵特惠站及半山／擺花街政府路標柱 | - | landmarks/midlevels-escalator/close/details.js | - | soho | 常設招牌均核對 2012–2026 實景照片，系統字體近似，通道海報採原創文化展佔位 |
| 三分區瓷磚承柱、花崗岩擋土牆與 800 m 夜景光帶 | surface | material | https://commons.wikimedia.org/wiki/File:HK_Central_footbridge_night_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_May_2016_DSC.jpg | 米制分縫灰磚／米磚／青綠磚、花崗岩擋土牆、紅磚與人字磚斜道配半透明聚碳酸酯弧頂及夜間可調反射玻璃 | - | landmarks/midlevels-escalator/midlevels-escalator.js | - | night | 夜間模式將天空反射降至 0.12 並點亮全線 800 m 天幕螢光光帶與燈火 |

## 對照記錄

| 與甚麼比、哪個方向 | 怎麼比的（命令或方法） | 發現的差異 | 處理結果 |
|---|---|---|---|
| 閣麟街高架扶梯全貌（日間），東南側仰望西南上坡 | `compare midlevels-escalator shots/midlevels-escalator/refs_curated/01.jpg --from 114.154319,22.282986 --eye 10.60 --aim 10.60 --fov 62 --pan 6.65 --tilt 1.80 --name cochrane-day` | 首輪機位偏高偏左致箱樑斜向偏差；微調至東南側 `10.6 m` 高後，雙酒紅飾帶箱樑、白磚壓頂、不鏽鋼柱列與弧形天幕與實景 1:1 平行重疊，並已修正西側圍板分段錯級 | 已重校機位確認閣麟街雙酒紅箱樑與天幕弧度精準重疊 |
| 擺花街天橋交界與路牌（2025），西南望東北 | `compare midlevels-escalator shots/midlevels-escalator/refs_streets/11.jpg --from 114.153861,22.282561 --eye 12.08 --aim 12.08 --fov 68 --pan 173.76 --tilt 10.27 --name lyndhurst2025` | 前輪 `--pan` 偏右致畫面偏向 LUSH；改以 `view-lyndhurst` 精確機位重校後，擺花街雙箭路牌、LINLEE 青綠店、祥興 7-Eleven、外張承柱與 LUSH 炭黑立面全面對齊 2025 實景 | 已重校機位確認擺花街轉角與 2025 實景照片高度對齊 |
| 蘇豪區些利街與潮人生命堂（2023），由伊利近街上方向下望些利街 | `compare midlevels-escalator shots/midlevels-escalator/refs_full/06_shelley_elgin_2023.jpg --from 114.152572,22.281239 --eye 71.80 --aim 71.80 --fov 60 --pan 7.96 --tilt -16.48 --name soho-elgin2023` | 複核指出伊利近街斑馬線與黃格被斜坡掩埋、11E/13E/17Eb 出口有 1 m 高差、潮人生命堂大銅十字架偏高被裁且伊利近街路牌背向留灰；已逐一修正並調低出口落差與補全雙面路牌 | 已補全貼坡斑馬線與黃格、調整銅十字架至 `x=-13.2`、翻正並雙面化路牌及微調機位驗證 |
| 干德道終點 23E 拱門與路標（2023），由干德道平視終點站 | `compare midlevels-escalator shots/midlevels-escalator/refs_full/18_conduit_2023.jpg --from 114.150633,22.278893 --eye 136.70 --aim 136.70 --fov 66 --pan -22.06 --tilt 3.01 --name conduit2023` | 複核指出前輪疊圖偏右約 20°、干德道行人路邊欠欄杆護柱、摩羅廟交加街橋樑偏低、8E/9E 與 22E 扶梯槽底懸空及 4 處脈絡建築與高架重疊；已全數修正並重校 `conduit2023` 疊圖鎖定右方 23E 拱門與左方半山路標 | 已消除全線 4 處撞樓與 2 處懸空槽、抬高摩羅廟交加街淨空、增設干德道人行道護欄護柱並重拍疊圖驗證 |

## 交付複核

模型版本 9ee7a3742f036fa234dc

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | orbit | OSM 全線 800 米自動扶梯關係 | 全長逾 800 m 連續 29 段走線、聚焦精建「中環至荷李活道」核心街區（2024-09 至 2025-02）、荷李活道以上兩旁全面改為連貫錯落的淡色簡化建築體量（消除上半段空曠與半完成雜件）、地圖零抬升（`terrain = 0 m²`）及大館／中環街市零重疊 | 符合 | 第七輪依維護者建議收窄精細街景至中環至荷李活道，荷李活道以上至干德道以 36 組淡色簡化體量平滑銜接，地圖底板收緊配色消除生硬切邊 |
| 入口與動線 | stanley | 士丹利街春回堂與閣麟街高架（2025-02） | 2021 皇后大道中落地深灰鋼梯、100QRC 扇形拱棚、士丹利街春回堂暗紫紅布篷與完整金字、閣麟大廈明亮陳設 7-Eleven 與深色捲閘 King's Tailor、翡翠中心拱門與 Silk.／Tommy Yummy、擺花街兩層綠舖 LINLEE 銀捲閘＋上方舊淺紫擺花大廈、藍色祥興 7-Eleven、LUSH 明亮陳設與干德道 23E 入口 | 符合 | 100QRC 三條空間射線抽查於雙近景均精確吻合；沿街地舖全面升級明亮陳設內裝、捲閘箱與斜篷撐桿，消除空店感並維持零編造店名 |
| 專屬構件 | upper | 干德道終點 23E 拱門與路標（2023-02） | 七組 Blender 5.2.6 構件（276 弧肋、19 柱面 UV 垂直肋紋修長承柱、72 扶手端頭、25 出口梯罩、14 雙箭雙面路牌座、22 彎臂街燈及 1 干德道 23E 雙柱曲頂拱門，共 429 實例）形態與雙端對位 | 符合 | 七支腳本經 `hybrid --rebuild` 全數重現一致，扶梯本體結構、柱與梯級保持完整不變 |
| 側背與屋頂 | roofs | 地政總署數碼地圖與正射影像 | 連續 800 m 透暖黃光半透明聚碳酸酯弧頂天幕、粉灰帶紅線高架箱樑與同色淺粉灰倒角混凝土橋墩、橋底羽葉棕櫚花槽、羅便臣道樹池喬木及共用 `HK_PROPS.garden`／`HK_PROPS.tree` 綠化 | 符合 | 第七輪依 2025 照片校正高架橋身與橋底為帶雨漬之淺粉灰色混凝土＋鮮明雙紅線，弧頂天幕改為透出暖黃光的半透明聚碳酸酯質感 |
| 材質與街區 | lyndhurst | 擺花街天橋交界與路牌（2025-02） | 中環至荷李活道逐棟差異化深凹多格鐵窗／商業通長窗（四套獨立深淺窗洞著色＋三維窗框窗台）、帶圓形風扇格柵之冷氣機與支架、外露直立排水管、捲閘、布篷／坑鐵簷篷、擺花街兩層綠舖＋舊淺紫擺花大廈紫豎肋、官方 `HK_PROPS.roadside` 與 `HK_PROPS.street` 鋪面設施 | 符合 | 大面平塗率僅 0.2%，全線 81 條文字招牌均對應有日期實景照片與有效官方連結（已更新兩條運輸署半山電梯官方頁，`npm run links` 實測 0 死鏈） |
| 地圖近景 | map-close | 士丹利街春回堂與閣麟街高架（2025-02） | 地圖遠景與近景皆平放於 `y = 0` 底圖街道零浮空、邊界貼合深色底圖無淺色硬切板、大館與中環街市邊界零重疊、429 件 Blender 實例近景一致及底圖點選 | 符合 | `map.png`、`map-top.png`、`map-close.png` 與 `map-phone.png` 均確認零山坡浮起、零壓蓋大館，並通過實景拾取 |

## 差異清單

由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。

實景狀態 2025-02

建模者 bclz19

### 複核輪次

| 輪次 | 複核者 | 模型版本 | 行人視角 |
|---|---|---|---|
| 1 | Independent Photo-Match Reviewer (research subagent) | aa08ecf7a08bd79b1478 | 街上 8、近牆 8 |
| 2 | Independent Photo-Match Reviewer (research subagent) | c905439f9a954ad5b33c | 街上 2、近牆 2、登記視角 3 |
| 3 | Independent Photo-Match Reviewer (research subagent) | 75cbe799d190e750d790 | 街上 2、近牆 2、登記視角 4 |
| 4 | Independent Photo-Match Reviewer (research subagent) | c6fba3d0d058ba68d026 | 街上 2、近牆 2、登記視角 1 |
| 5 | Independent Photo-Match Reviewer (research subagent) | 9f7a6b53f9573d88c936 | 街上 2、近牆 2、登記視角 1 |
| 6 | Independent Photo-Match Reviewer (research subagent) | ac694ce66c7d84624867 | 街上 2、近牆 2、登記視角 2 |
| 7 | Mid-Levels Escalator Blind Reviewer R7 (c35fe4e8) | f9ef07e637cd2d2ae0c9 | 街上 2、近牆 2、登記視角 5 |
| 8 | Mid-Levels Escalator Blind Reviewer R8 (independent research subagent) | 301b0cd3254ecf7ecf48 | 街上 8、近牆 8、登記視角 6 |
| 9 | Mid-Levels Escalator Blind Reviewer R9 (independent research subagent) | 17dd003e7783b7995541 | 街上 2、近牆 2、登記視角 2 |
| 10 | Mid-Levels Escalator Blind Reviewer R10 (independent research subagent) | dcaeae2669396c247464 | 街上 2、近牆 2、登記視角 4 |
| 11 | independent-blind-reviewer-r11 | 9ee7a3742f036fa234dc | 街上 2、近牆 2、登記視角 1 |

### 逐項結論

| 標準 | 結論 | 依據 |
|---|---|---|
| 地圖遠看 | 合格 | [2007-11-25](https://commons.wikimedia.org/wiki/File:HK_Central_Mid-Level_Caine_Road_n_Elgin_Street_Junction_a.jpg) sheet.png 的 -Z 背面斜坡底殼已完全收口為單一封閉暗灰底殼，橫向板條縫隙與外凸板片徹底消除；map.png、map-phone.png 及 map-top.png 中 800 米扶梯脊線構圖清晰且與 central-west 街區樓零重疊，map-close.png 路面標線整潔無凸出黃線。 |
| 街上看 | 合格 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%93%BA%E8%8A%B1%E8%A1%97_Lyndhurst_Terrace_name_sign_n_Central-MidLevels_Escalators_footbridge_February_2025_R12S_02.jpg) eye-street-r11.jpg 223° SW 原先兩堵空白背面已完整補上港式建築立面細節（擺花大廈紫磚柱墩、層間滴水線、凹入反光窗、掛牆冷氣機列、白廣告牌與地舖；紅磚基座樓花崗岩勒腳、凹入暖光地舖、三開間凹窗、冷氣機與排水管），與 42_lyndhurst_2025_02.jpg 實景高度吻合；43° NE 及沿線各街景視角落地穩妥且單體外圍行人路裙邊向外自然淡出。 |
| 走近看 | 合格 | [2021-10-11](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_Queen%27s_Road_Central_Market_footbridge_stairs_visitors_October_2021_SS2.jpg) eye-near-r11.jpg 223° SW 已完全消除中空斜坡底面與 3 塊穿模方塊，鏡頭穩立於實心花崗岩街面，正面呈現落地紅磚暖光地舖、花崗岩勒腳、黑色排水管、對街紫磚樓掛牆冷氣機與綠色 LINLEE® 捲閘門面；43° NE 皇后大道中入口柱墩、欄杆與 100QRC 柱廊近看無穿模或退化。 |
| 體量與比例 | 合格 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%93%BA%E8%8A%B1%E8%A1%97_Lyndhurst_Terrace_name_sign_n_Central-MidLevels_Escalators_footbridge_February_2025_R12S_02.jpg) 42_lyndhurst_2025_02-r7 與 view-lyndhurst.png 準確區分底層 2 層綠舖（LINLEE）與上方具直立壁柱肋條的 6 層淺紫灰擺花大廈及後方藍灰舊廈；33/36_cochrane*-r7、04/09/11-r7 與 map-close.png 中環至荷李活道街牆高低錯落、窗洞深凹比例自然；荷李活道以上按聚焦範圍改為乾淨簡潔的淡色建築背景量體，整體比例與扶梯銜接自然。（沿用第 7 輪） |
| 金屬 | 合格 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_shop_Good_Spring_Company_n_Central-Mid-levels_Escalator_February_2025_R12S_02.jpg) 33_cochrane_2025_02-r7、35_cochrane_2024_05-r7、42_lyndhurst_2025_02-r7 與 29-r7 中，波紋金屬捲閘、支架冷氣外機與扇葉格柵、外露直立水管、拉絲不鏽鋼圓柱扶手、深炭灰與淺灰綠烤漆封簷、深綠直條鐵欄及鍍鋅護欄皆清晰分得出鏡面、拉絲與啞面油漆層次。（沿用第 7 輪） |
| 玻璃 | 合格 | [2024-09-29](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_%E4%B8%AD%E7%92%B0%E8%87%B3%E5%8D%8A%E5%B1%B1%E8%87%AA%E5%8B%95%E6%89%B6%E6%89%8B%E9%9B%BB%E6%A2%AF%E7%B3%BB%E7%B5%B1_Central-Mid-Levels_escalators_September_2024_R12S_05.jpg) 35_cochrane_2024_05-r7、42_lyndhurst_2025_02-r7、29-r7 與 map-close.png 的暖黃透光弧形聚碳酸酯頂棚內外透光均勻自然，較前輪更貼近 2024–2025 實景；扶梯強化玻璃護欄、36_cochrane_2024_07-r7 翡翠中心反光玻璃幕牆及沿街深凹窗扇皆具明暗反光變化。（沿用第 7 輪） |
| 石材磚瓦 | 合格 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_shop_Good_Spring_Company_n_Central-Mid-levels_Escalator_February_2025_R12S_02.jpg) 33_cochrane_2025_02-r7、42_lyndhurst_2025_02-r7、eye-street-r7 與 eye-near-r7 顯示天橋混凝土大樑與平台側壁已升級為帶垂直雨水流痕的淡粉灰風化混凝土配雙道磚紅線，質地高度貼近 2025-02 實景；擺花大廈淺紫灰條磚、閣麟街舊廈瓷磚與批盪、灰綠豎紋瓷磚柱、100QRC 石材柱廊及磨損磚面與斜坡掃帚紋混凝土皆表現自然。（沿用第 7 輪） |
| 標誌構件 | 合格 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%93%BA%E8%8A%B1%E8%A1%97_Lyndhurst_Terrace_name_sign_n_Central-MidLevels_Escalators_footbridge_February_2025_R12S_02.jpg) 42_lyndhurst_2025_02-r7、35_cochrane_2024_05-r7、38_shelley_2025_08-r7、29-r7 與 19-r7 完整保留並強化核心標誌構件：淡粉灰雙磚紅線混凝土天橋樑、暖黃透光弧頂、上段灰綠封簷與直條鐵欄、干德道拱門、方向燈箱、LED 運行時間屏、中英文使用守則牌、春回堂金字招牌及擺花街路牌與 LINLEE 黃鴨，原有扶梯踏步、桁架與瓷磚柱零退步。（沿用第 7 輪） |
| 入口與地面層 | 合格 | [2021-10-11](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_Queen%27s_Road_Central_Market_footbridge_stairs_visitors_October_2021_SS2.jpg) 29-r7 與 eye-street-r7（43°）皇后大道中入口下行鋼樓梯斜底板平整乾淨、零踏步穿出；33_cochrane_2025_02-r7 春回堂招牌完整露於暗紅斜篷下方並配青綠捲閘；36_cochrane_2024_07-r7 翡翠中心 Tommy Yummy 與蛇王芬門面完整無裁切；42_lyndhurst_2025_02-r7 LINLEE 捲閘入口及 19-r7 干德道終點拱門與黃格地貼均穩妥落地。（沿用第 7 輪） |
| 室內 | 合格 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%93%BA%E8%8A%B1%E8%A1%97_Lyndhurst_Terrace_name_sign_n_Central-MidLevels_Escalators_footbridge_February_2025_R12S_02.jpg) 第 9 輪實景對照 42_lyndhurst_2025_02-r9.jpg 與 view-lyndhurst.png 顯示，LUSH 櫥窗已修正為深炭灰有色玻璃配低調微暗的店內陳設層次，明暗與反光強度貼近 2025-02 實景，不再出現發白銀灰一片；同時覆核同輪 33_cochrane_2025_02-r9.jpg／view-stanley.png 的 7-Eleven 可清楚透過深框玻璃見到冷白燈光與多層彩色貨架景深，04-r9.jpg／view-cochrane.png 的閣麟大廈對街地舖及士丹利街轉角舖亦呈現柔和暖光與木色層架進深，三處櫥窗室內表現一致合格。（沿用第 9 輪） |
| 綠植 | 合格 | [2016-04-05](https://commons.wikimedia.org/wiki/File:Mid-level,_Hong_Kong_-_panoramio_(1).jpg) 18-r7 羅便臣道左側兩棵喬木穩妥植於行人路樹池內無懸空；29-r7 與 eye-street-r7 皇后大道中起點老樹枝幹自然收窄、樹冠成簇落地；33_cochrane_2025_02-r7 閣麟街橋底花槽棕櫚與 19-r7 干德道終點行道樹均自然舒展、無退步。（沿用第 7 輪） |
| 周邊 | 合格 | [2007-11-25](https://commons.wikimedia.org/wiki/File:HK_Central_Mid-Level_Caine_Road_n_Elgin_Street_Junction_a.jpg) map-top.png 與 map-close.png 確認全段 800 米精準對齊街網並順暢銜接中環街市，全線簡化白樓牆腳均坐落於連續灰色行人路帶內無裸腳懸空。（沿用第 10 輪） |

### 差異

| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 輪次 | 狀態 |
|---|---|---|---|---|---|---|---|---|
| 全線百米垂直深灰楔形基座、空心底板穿幫與橫街接駁 | 周邊 | [2007-11-25](https://commons.wikimedia.org/wiki/File:HK_Central_Mid-Level_Caine_Road_n_Elgin_Street_Junction_a.jpg) | 半山扶梯沿中半山街道自然貼坡攀升，在皇后大道中（29.jpg）、擺花街／荷李活道（11/16.jpg）、伊利近街／士丹頓街（13.jpg）、堅道／羅便臣道（01/18.jpg）及干德道（19.jpg）均與橫向街道自然平順銜接，無懸空底板與空白斷崖。 | 第四輪已補齊最後幾處邊界收口：11-r4 橋底右側懸空灰板已清除並補建米白商住鄰樓封住天空缺口，18-r4 中央車道盡頭已補高樓與擋土牆收住視線，29-r4 右側鋼樓梯與支座亦完整落地接通街面，全線與周邊自然銜接無穿幫。 | 嚴重 | 已於第四輪確認修正。 | 1→4 | 複核者確認已修正 |
| 整體遠景輪廓與自動扶梯主體辨識度 | 地圖遠看 | [2021-09-21](https://commons.wikimedia.org/wiki/File:10_Shelley_Street_2021.jpg) | 01/08/13/18.jpg 遠看半山為低矮舊唐樓間雜高瘦住宅大廈的錯落天際線，貫穿其間的半透明乳白弧頂與灰綠／深炭灰封簷扶梯走廊清晰可辨。 | 第三輪 01-r3 已補回完整 orbit 遠景，原本百米深灰大斜牆與純黑骨牌高樓皆已消除，全線貼坡展開、建築高低色彩錯落有致，且有蓋扶梯脊線在 01-r3 與 13-r3 中清晰可辨（第四輪 01-r4 維持一致）。 | 嚴重 | 已於第三輪確認修正。 | 1→3 | 複核者確認已修正 |
| 閣麟街高架扶梯支撐柱形與橋墩 | 體量與比例 | [2008-06-07](https://commons.wikimedia.org/wiki/File:HK_Central_Cochrane_Street_Central-Mid-Levels_escalators_1.JPG) | 09.jpg 為細長圓柱（直徑約 0.7–0.9 米）貼淺灰綠垂直瓷磚配緊湊柱帽，07.jpg 與 11.jpg 跨車道處為收斂淺灰倒角混凝土橋墩。 | 第三輪 04-r3／09-r3／05-r3／07-r3 及 eye-near-r3（43°）全線閣麟街支撐柱已統一為細長圓柱貼淺灰綠窄條垂直瓷磚配平滑灰基座，11-r3 擺花街跨橋亦改為帶風化水漬的倒角方形混凝土 T 形橋墩。 | 嚴重 | 已於第三輪確認修正。 | 1→3 | 複核者確認已修正 |
| 100 QRC 起點體量、沿線鄰樓高低層次與跨街折角弧線 | 體量與比例 | [2012-06-06](https://commons.wikimedia.org/wiki/File:Cochrane_Street_near_Stanley_Street.jpg) | 04/06.jpg 顯示 100 QRC 具寬敞退台石材玻璃騎樓與金屬挑簷；01/08/13.jpg 顯示沿線為舊唐樓配高瘦住宅並立（含 13.jpg 右側帶大十字架粉紅教堂）；11.jpg 與 18.jpg 顯示擺花街折角跨橋與堅道／羅便臣道跨橋；19.jpg 終點右側緊貼白色方窗住宅樓。 | 第四輪已補全最後三處體量缺口：19-r4 干德道終點右後方已延伸補回白色方窗住宅樓收住天空，11-r4 橋下右側已補建多層商住樓圍合街道，29-r4 皇后大道中起點右側下行鋼樓梯亦完整延伸落地。 | 一般 | 已於第四輪確認修正。 | 1→4 | 複核者確認已修正 |
| 上下段頂棚封簷分色、側樑雙道棗紅飾線與 100 QRC 扇形拱棚 | 標誌構件 | [2021-09-21](https://commons.wikimedia.org/wiki/File:10_Shelley_Street_2021.jpg) | 下段高架廊道（04/09/11.jpg）為深炭灰金屬封簷、淺灰混凝土側樑雙道棗紅凹槽飾線與白方磚壓頂；上段些利街／蘇豪段（2021 照 08.jpg 及 13/14.jpg）為淺灰綠（sage green）封簷、淺灰綠圓柱與深綠密集直條鐵欄；100 QRC 入口（06.jpg）具寬闊乳白半透明扇形拱頂大棚。 | 第四輪 11-r4 擺花街跨橋頂棚內原本異常扭曲的灰白色橢圓環已清除，拱肋沿橋身折角均勻規整排列；其餘上下段分色、雙棗紅側樑、深綠直欄與乳白拱棚均維持準確到位。 | 一般 | 已於第四輪確認修正。 | 1→4 | 複核者確認已修正 |
| 懸吊紅綠方向燈箱、點陣 LED 運作時間牌、黃色交叉地貼與守則牌 | 標誌構件 | [2011-09-15](https://commons.wikimedia.org/wiki/File:HK_Central_SOHO_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Tree_lunch_time_Subway_Sept-2011.jpg) | 全線各段出入口懸吊圓角灰殼紅／綠方向燈箱（02/06/08/10/12.jpg）與琥珀點陣 LED 時間方向顯示屏（23–28.jpg），地面鋪黃色交叉斜紋防滑安全地貼（03/06/13/19.jpg），並掛雙語安全牌與柱身正面使用守則牌（03/08/10.jpg）。 | 第三輪新增 03-r3／08-r3（sohoEntry）正面近景可見雙語守則牌已放大並端正貼合於兩側瓷磚圓柱正面，黃色交叉斜紋防滑地貼與排水溝篦完整鋪設於各段入口（02/03/08/13/14/19-r3），方向燈箱與點陣 LED 顯示屏（06/10/23-r3）清晰無誤。 | 一般 | 已於第三輪確認修正。 | 1→3 | 複核者確認已修正 |
| 垂直肋紋灰綠瓷磚柱牆、高架預製底板縫與分區街面鋪磚 | 石材磚瓦 | [2008-06-07](https://commons.wikimedia.org/wiki/File:HK_Central_Cochrane_Street_Central-Mid-Levels_escalators_1.JPG) | 全線柱基與階梯矮牆貼淺灰綠窄條垂直肋紋瓷磚（03/08/09/14.jpg）；高架橋底具兩列預製板縫與方形嵌入底燈（07.jpg）；側樑帶雨水流痕（09/11/18.jpg）；街面分區為閣麟街拼花磚（04.jpg）、橋底框格磚與排水篦（07/03.jpg）、些利街混凝土斜道井蓋（14.jpg）及棕灰槽紋梯磚（10.jpg）。 | 第三輪已全面修正：全線柱基、些利街矮牆與花槽（02/03/04/05/07/08/09/14/29-r3、eye-near-r3）統一改用低飽和淺灰綠窄條垂直肋紋瓷磚；高架側樑與橋墩具自然雨漬舊痕；04-r3 右側補齊路緣與深灰車道帶；02/03/08/14-r3 消除摩爾紋並補上鑄鐵排水溝篦與井蓋。 | 嚴重 | 已於第三輪確認修正。 | 1→3 | 複核者確認已修正 |
| 拉絲不鏽鋼圓柱扶手與烤漆金屬屋簷欄杆質感分級 | 金屬 | [2008-06-07](https://commons.wikimedia.org/wiki/File:HK_Central_Cochrane_Street_Central-Mid-Levels_escalators_1.JPG) | 下段為具鮮明環境高光條紋的拉絲不鏽鋼圓柱、橫管扶手與深炭灰半啞烤漆屋簷（04/09/10/20/24.jpg）；上段為淺啞灰綠與深綠噴漆鋼架欄杆及街邊鍍鋅鋼管扶手（08/14.jpg）。 | 第三輪 04/09/10/11/23-r3 下段不鏽鋼圓柱與扶手已具明確金屬高光明暗對比，與深炭灰烤漆屋簷、淺灰綠啞光上段鋼柱封簷（08-r3）、深綠直條鐵欄及鍍鋅街邊護欄清楚分開。 | 一般 | 已於第三輪確認修正。 | 1→3 | 複核者確認已修正 |
| 乳白半透明聚碳酸酯弧頂、強化玻璃護欄與鄰樓地舖透光玻璃 | 玻璃 | [2008-06-07](https://commons.wikimedia.org/wiki/File:HK_Central_Cochrane_Street_Central-Mid-Levels_escalators_Upsidedown.JPG) | 扶梯弧形頂棚為乳白磨砂半透明聚碳酸酯板配細密橫肋（內暖白柔光透射、外微反光 02/06/10/13/20/22.jpg），高架側護欄為清透強化玻璃（09/10.jpg）；鄰樓窗與地舖玻璃具逐格環境反光變化並透出室內樓板與燈光。 | 第三輪 06/10/11/13/18/23-r3 弧形頂棚已改為柔和乳白磨砂半透明聚碳酸酯質感；高架玻璃護欄通透帶反光；全線地舖櫥窗（eye-street-r3、eye-near-r3、04/05/07/11-r3）已移除單一卡通書架圖改為多樣暖光與反光玻璃；原純黑大樓窗亦換成寫實反光幕牆。 | 一般 | 已於第三輪確認修正。 | 1→3 | 複核者確認已修正 |
| 皇后大道中 2021 起點天橋樓梯、中段街面拱形入口與沿街內凹地舖 | 入口與地面層 | [2021-10-11](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_Queen%27s_Road_Central_Market_footbridge_stairs_visitors_October_2021_SS2.jpg) | 最新 2021-10-11 照（29.jpg）顯示皇后大道中起點設有面向街面的顯眼深灰鋼結構落地樓梯接駁 100 QRC 玻璃護欄天橋；06.jpg 顯示 100 QRC 寬敞黃格入口平台；19.jpg 干德道終點入口前方敞開無阻；沿街地舖具內凹門洞、台階與門牌。 | 第四輪 29-r4 皇后大道中起點右側鋼樓梯已完整延伸至地面行人路並穩妥落於白地磚上（旁側商舖亦具清晰內凹門洞）；04-r4 閣麟街右側商舖與 11-r4 地舖亦已補出內凹深色門框、門檻與白色門牌，全線入口均清晰可步入。 | 嚴重 | 已於第四輪確認修正。 | 1→4 | 複核者確認已修正 |
| 扶梯長廊內部暖白頂燈、雙通道結構與地舖室內深度 | 室內 | [2008-06-07](https://commons.wikimedia.org/wiki/File:HK_Central_Cochrane_Street_Central-Mid-Levels_escalators_Upsidedown.JPG) | 06/09/10/20–28.jpg 扶梯長廊內具暖米白柔光頂棚、灰色中央燈樑與連續暖白長條光管及閉路電視群、銀灰坑紋扶梯踏板與黑膠扶手，右側緊貼深色直條鐵欄與棕灰防滑磚步行梯；地舖櫥窗透出多樣暖光陳設。 | 第三輪 10-r3／23-r3／06-r3 已將頂棚改為柔和乳白半透明質感，中央補出灰黑燈樑配雙道長條光管及閉路電視，右側並行步行梯已改回深綠密集直條鐵欄；沿街地舖櫥窗亦已替換卡通書架圖為暖光多樣室內層次。 | 一般 | 已於第三輪確認修正。 | 1→3 | 複核者確認已修正 |
| 皇后大道中、些利街高大闊葉行道樹與閣麟街橋底棕櫚花槽 | 綠植 | [2011-09-15](https://commons.wikimedia.org/wiki/File:HK_Central_SOHO_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Tree_lunch_time_Sept-2011.jpg) | 02.jpg 些利街花槽為枝葉舒展的 6–8 米高闊葉行道樹，05/08.jpg 閣麟街橋底花槽為羽狀熱帶棕櫚與自然葉簇灌木，18.jpg 橋下為小型垂吊花籃與細藤，29.jpg 天橋左側樹池有修長單幹自然闊葉行道樹。 | 第四輪 18-r4 橋底殘留的兩片綠色多邊形已徹底刪除；02-r4、08-r4、19-r4、29-r4 與 eye-street-r4／eye-near-r4（43°）沿線所有喬木均已改為枝幹連續收窄、樹冠不規則多簇展開的自然闊葉行道樹並穩妥種於樹池與瓷磚花槽內，完全消除修剪球狀棒棒糖感。 | 一般 | 已於第四輪確認修正。 | 1→4 | 複核者確認已修正 |
| 街道路緣斑馬線、香港標準街道設施、消防栓尺度與外伸雙語招牌 | 街上看 | [2006-09-16](https://commons.wikimedia.org/wiki/File:Central-Mid-Levels_escalators_from_above_Elgin_Street,_2006_(01).jpg) | 街面具完整行人路緣、瀝青車道標線與整齊斑馬線（11/13.jpg）、無穿插的鍍鋅行人護欄（02/07/11/14.jpg）、街燈、交通燈、紫色垃圾桶與正常比例消防栓，以及層疊雙語外伸燈箱招牌與遮陽棚。 | 第三輪已全數解決原列道具碰撞與鋪面問題：02/08/14-r3 些利街護欄分段避開樹池與紫色垃圾桶、19-r3 打開終點入口並移正橙色垃圾桶、11-r3 改鋪深灰瀝青車道配白色箭頭並截斷護欄避開橋柱、13-r3 斑馬線拉齊、04-r3 補齊右側路緣與深灰路帶。 | 嚴重 | 已於第三輪確認修正。 | 1→3 | 複核者確認已修正 |
| 近距收口細節及第二輪斜坡街面／廊道實景對照視角配置 | 走近看 | [2021-09-21](https://commons.wikimedia.org/wiki/File:10_Shelley_Street_2021.jpg) | 近看可見淺灰綠窄豎瓷磚接縫、壓頂白磚與棗紅凹槽、欄杆基座、內凹地舖門框與排水鐵篦等細緻收口，且關鍵路段（含 2021 現狀 08.jpg、29.jpg 及全線遠景）應有對應視角。 | 第三輪 eye-near-r3（43°）柱身垂直灰綠瓷磚、路緣與商舖玻璃細節紮實，223° 亦已落地收邊無懸空；03-r3／08-r3 新增正面對準些利街入口門廊與柱身守則牌的 sohoEntry 視角，01-r3 亦補回全線 orbit 遠景。 | 嚴重 | 已於第三輪確認修正。 | 1→3 | 複核者確認已修正 |
| 皇后大道中 2021 起點門廊頂部招牌遭斜向鋼樑切穿及 100QRC 牆牌半埋 | 標誌構件 | [2021-10-11](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_Queen%27s_Road_Central_Market_footbridge_stairs_visitors_October_2021_SS2.jpg) | 29.jpg（2021-10-11）皇后大道中起點天橋結構乾淨完整，無結構樑切穿招牌或字牌被底板半埋的穿插現象。 | 第三輪 29-r3 頂部「中環至半山自動扶梯系統 / CENTRAL - MID-LEVELS ESCALATOR · 100QRC」招牌已完全避開屋頂鋼樑、字面完整無穿插，左側 100QRC 牆牌亦位於橋底之下無被橋板裁切。 | 嚴重 | 已於第三輪確認修正。 | 2→3 | 複核者確認已修正 |
| 羅便臣道／堅道斜坡扶梯直接插入實心瀝青車道並於橋身刺出綠色多邊形 | 周邊 | [2016-04-05](https://commons.wikimedia.org/wiki/File:Mid-level,_Hong_Kong_-_panoramio_(1).jpg) | 18.jpg 高架米色天橋完整跨越彎曲瀝青車道並接入街邊入口，橋樑外壁平整（僅簷下懸掛小型花籃與細藤），無扶梯插進馬路中央或異物刺穿橋牆。 | 第四輪 18-r4 橋樑底面殘留的兩片綠色多邊形已完全清除，右下側階梯落於白色行人路平台並由護欄隔開，中央雙白線車道盡頭亦補上背景住宅高樓與擋土牆完整收口。 | 一般 | 已於第四輪確認修正。 | 2→4 | 複核者確認已修正 |
| 干德道終點入口遭前景連續護欄橫向封死、垃圾桶撞路標及些利街護欄貫穿花槽 | 入口與地面層 | [2016-04-05](https://commons.wikimedia.org/wiki/File:Mid-level,_Hong_Kong_-_panoramio_(2).jpg) | 19.jpg 干德道終點黃色斜格入口前方路面完全開放供行人進出，護欄僅位於右側高差邊緣；02/08.jpg 些利街花槽、垃圾桶與欄杆彼此錯開無穿插。 | 第三輪 19-r3 終點入口前方護欄已完全移除並把橙色垃圾桶移回右側，02/08/14-r3 些利街護欄亦已分段避開樹池與紫色垃圾桶，穿插與阻擋全數消除。 | 嚴重 | 已於第三輪確認修正。 | 2→3 | 複核者確認已修正 |
| 皇后大道中 2021 起點新增下行樓梯與灰磚梯座懸浮於半空及擺花街橋底懸空灰板 | 街上看 | [2021-10-11](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_Queen%27s_Road_Central_Market_footbridge_stairs_visitors_October_2021_SS2.jpg) | 29.jpg（2021-10-11）皇后大道中天橋下行鋼樓梯連續落地接通街面行人路，結構穩妥接地；11.jpg 擺花街橋底兩側街屋與地面連續無懸空片狀物。 | 第四輪 29-r4 右側鋼樓梯已完整延伸至皇后大道中白色地磚並由落地橋柱支撐，原本懸空平台與浮空灰磚梯座已完全消除；11-r4 擺花街右側橋墩旁的懸空深灰小板已刪除，並由新增米白街屋封住背景天空缺口。 | 嚴重 | 已於第四輪確認修正。 | 3→4 | 複核者確認已修正 |
| 扶梯兩旁樓宇仍為乾淨方盒子，欠缺每棟差異化層高、開窗、冷氣機、喉管、簷篷、褪色與水跡 | 體量與比例 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Mid-levels_Escalators_January_2025_R12S_08.jpg) | 閣麟街（33/35/36/42）與蘇豪些利街至堅道（30/31/32/38/39/41/43）兩旁樓宇每棟色調、層高、新舊與開窗樣式迥異，外牆佈滿褪色斑駁、窗台垂直黑灰水漬、密集錯落冷氣機與支架、外露直立排水喉管、鏽蝕坑鐵小簷篷及通花磚梯間。 | 第五輪閣麟街（04/33/36/42-r5、view-stanley、view-viaductUnder）與蘇豪些利街至堅道（30/32/38/39/43-r5、view-soho、view-caine）兩大核心段已逐棟差異化層高、色調與開窗，補齊外牆雨水流痕與舊化瓷磚／批盪質感、通花磚舊唐樓、翡翠中心拱門與挑出玻璃幕牆、錯落冷氣機支架、外露直立喉管及鏽蝕斜簷篷，徹底擺脫乾淨均質方盒（個別地舖懸空與立體綠牆平塗色塊另列新增差異）。 | 嚴重 | 逐棟差異化閣麟街與蘇豪些利街建築立面、加入雨水流痕與舊化貼圖、批次裝設冷氣機／支架／外露喉管／坑鐵簷篷與通花磚。 | 4→5 | 複核者確認已修正 |
| 沿街地舖與招牌太少且過於相似，須依有日期實景逐間做小店並嚴禁編造讀不到的店名 | 入口與地面層 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_shop_Good_Spring_Company_n_Central-Mid-levels_Escalator_February_2025_R12S_02.jpg) | 閣麟街與蘇豪些利街沿街是一間接一間各不相同的小店（捲閘、鐵花窗、深木餐館門面、塗漆牆身、彩色篷布與層疊外伸燈箱），有照片依據的招牌寫實還原（如 2024–2025 的春回堂、閣麟大廈、King's Tailor、7-Eleven、Alice PIZZA、翡翠中心、Silk.、Tommy Yummy、蛇王芬、LUSH、LINLEE、潮人生命堂、urban:、EL CERDO、CAPO CENTRALE、Sole Mio、堅道中國銀行），讀不到的店名留空絕不編造。 | 第五輪已成功拆細兩大核心段為逐間不同小店（青綠／灰捲閘、鐵花氣窗、LINLEE®、7-Eleven、LUSH、King's Tailor、Silk.、Tommy Yummy、CAPO CENTRALE、Sole Mio、潮人生命堂及大量留白無字燈箱）並清除未核實編造店名，但仍有四處門面安裝與懸空缺陷未過關：02-r5／view-sohoStreet 右側棕色地舖懸浮於斜坡上約 1 米露出底板；33_cochrane_2025_02-r5／view-stanley 春回堂紅色斜篷完全遮擋「行藥堂回春」金字；32_caine_shelley-r5／view-caine「中國銀行(香港)」招牌遭紅色頂框裁切；view-viaductUnder「Silk.」字牌局部被翡翠中心拱框裁切。 | 嚴重 | 依 2023–2025 有日期照片逐間細分閣麟街與些利街小店，全面清除所有編造文字，讀不到的招牌改為留白燈箱。 | 4→6 | 複核者確認已修正 |
| 路面呈大片淺色平滑板面，須改用磨損實景鋪面、渠蓋、排水溝格柵、觸覺磚與標準路邊護欄設施 | 街上看 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_shop_7-Eleven_Store_n_Hong_Kong_Swatow_Christian_Church_n_Central_Mid-levels_Escalators_January_2025_R12S.jpg) | 閣麟街、擺花街、些利街、依利近街與堅道的馬路為帶車轍與補丁的舊柏油，行人路為磨損灰磚／紅磚與深灰掃帚紋舊混凝土斜路，配備圓角鋼管護欄（斜坡段錯級安裝）、渠蓋、橫街與斑馬線五道集水溝格柵、黃色觸覺磚、斑馬線雙黃線、斑馬燈柱、消防栓、紫色垃圾桶與三色回收箱。 | 第五輪全線鋪面與路邊設施已明顯升級：04/33/42/32/18-r5 馬路改用帶車轍補丁舊柏油與雙黃／雙白線，行人路改用磨損灰磚、紅磚、花崗岩與些利街深灰掃帚紋混凝土（38-r5），並補齊渠蓋、集水溝格柵、黃色觸覺磚（33-r5）、錯級圓管護欄（38-r5）、斑馬燈柱（30/39/43-r5）、消防栓與紫色垃圾桶（堅道馬路中央誤植路燈與橋柱、QRC 樓梯踏步穿底及依利近街錯別字另列新增差異）。 | 嚴重 | 全面採用 HK_PROPS.roadside 與 HK_PROPS.street 升級鋪面、渠蓋、格柵、觸覺磚、護欄與標線。 | 4→5 | 複核者確認已修正 |
| 沿線參考照片年份偏舊且全線 800 米街景過散，須補充 2023–2025 近期照片並收窄精建範圍至閣麟街與蘇豪些利街兩大核心段 | 周邊 | [2017-01-16](https://commons.wikimedia.org/wiki/File:Caine_Road_near_Shelley_Street_towards_East.jpg) | 閣麟街高架段（2024–2025）與蘇豪些利街至堅道段（2017–2025）應以最新有日期照片為準精建真實街景，其餘半山上段（堅道以南至干德道）保留完整 800 米扶梯、擋土牆、簡單街道與自然綠化，避免用粗糙乾淨方盒子塞滿全線。 | 已補齊 2023–2025 年閣麟街、擺花街與蘇豪些利街照片（33–44）及 stanley／caine 視角，並依指引精簡堅道以南上段（01-r5、19-r5、map-top.png 與大館無衝突），但拆除上段佔位方盒後，18-r5（robinson）左側兩棵喬木懸浮於空白天空邊界外無地面支撐，且 32_caine_shelley-r5 堅道新視角出現馬路正中央立街燈與橋下幼柱立於行車道之嚴重收口問題。 | 一般 | 收窄精細街景至閣麟街與蘇豪些利街兩大核心段，拆除半山上段粗糙方盒佔位樓，補全 2023–2025 近期照片與分段年份表。 | 4→6 | 複核者確認已修正 |
| 堅道馬路正中央雙白線上誤植街燈柱，且跨堅道扶梯橋下四根幼柱直接立於行車道中央 | 街上看 | [2017-01-16](https://commons.wikimedia.org/wiki/File:Caine_Road_near_Shelley_Street_towards_East.jpg) | 32_caine_shelley.jpg（2017-01-16）堅道雙白線車道完全暢通供車輛行駛，街燈設於路側牆身或行人路，跨街天橋由兩側路旁橋墩承托，路面中央絕無燈柱或橋柱。 | 32_caine_shelley-r5 與 view-caine 中，一支街燈柱筆直插於堅道雙白線馬路正中央的排水溝格柵上；後方跨堅道扶梯橋底亦有四根幼細灰白色圓柱直接立於兩條行車道柏油路面上。 | 嚴重 | 將堅道馬路中央的街燈移至行人路路側或鄰樓壁掛位，並移除立於堅道行車道內的四根幼柱，改由兩側行人路上的簡潔混凝土橋墩跨距承托。 | 5→6 | 複核者確認已修正 |
| 些利街斜坡右側棕色地舖底板懸空於半空，且皇后大道中入口下行樓梯踏步向下刺穿底板 | 入口與地面層 | [2011-09-15](https://commons.wikimedia.org/wiki/File:HK_Central_SOHO_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Tree_lunch_time_Sept-2011.jpg) | 02.jpg（2011-09-15）些利街兩旁商舖緊貼斜坡路面落地無懸空底板；29.jpg（2021-10-11）皇后大道中下行鋼樓梯底面平整無踏步向下刺穿。 | 02-r5 與 view-sohoStreet 右側（紫色垃圾桶後方）一間棕色地舖箱體水平懸浮於些利街斜坡混凝土上方約 1 米，清楚露出懸空灰底板；eye-street-r5（43°）與 29-r5 皇后大道中下行鋼樓梯則有約 8 級棕色踏步直接向下穿透白色斜底板外露。 | 嚴重 | 將些利街斜坡右側棕色地舖底座裙牆向下延伸貼實斜坡地面消除懸空；微調 29-r5 皇后大道中下行樓梯踏步厚度或下移樓梯底板避免踏步穿模外露。 | 5→6 | 複核者確認已修正 |
| 春回堂「行藥堂回春」金字被紅篷遮蓋、堅道中銀招牌被紅框裁切及 Silk. 字牌穿拱框 | 入口與地面層 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_shop_Good_Spring_Company_n_Central-Mid-levels_Escalator_February_2025_R12S_02.jpg) | 33_cochrane_2025_02.jpg（2025-02-10）春回堂大字「行藥堂回春」與英文完整露於斜篷下方；32_caine_shelley.jpg（2017-01-16）中國銀行(香港)中英文招牌完整露出於店面上方；36_cochrane_2024_07.jpg（2024-09-29）Silk. 招牌清晰無遮擋。 | 33_cochrane_2025_02-r5 與 view-stanley 紅色斜篷整個蓋住春回堂招牌上半部，令「行藥堂回春」金字完全不可見；32_caine_shelley-r5 與 view-caine「中國銀行(香港)」招牌被紅色地舖頂框切去上半並遮沒英文；view-viaductUnder「Silk.」招牌左側亦遭翡翠中心石拱灰框截切。 | 一般 | 依實景層序將春回堂紅篷上移至招牌上方完整露出「行藥堂回春」金字；將堅道中銀招牌前移或上移避開紅色門框；調整 Silk. 招牌水平位置避開翡翠中心拱門灰框。 | 5→6 | 複核者確認已修正 |
| 羅便臣道左側兩棵喬木懸浮於空白藍天中，且堅道右側垂直植物牆做成平塗純綠矩形色塊 | 綠植 | [2016-04-05](https://commons.wikimedia.org/wiki/File:Mid-level,_Hong_Kong_-_panoramio_(1).jpg) | 18.jpg（2016-04-05）羅便臣道兩側樹木穩妥生於山坡護土牆與樹池；32_caine_shelley.jpg（2017-01-16）堅道右側商廈裙樓外牆為茂密立體的垂直綠化植物牆。 | 18-r5（robinson）移除上段佔位方盒後，左側行人路邊界外的兩棵綠樹懸浮於空白藍天之中，樹幹底端完全懸空無地面支撐；32_caine_shelley-r5 與 view-caine 右側大廈的垂直綠化牆僅以一整塊平坦啞光鮮綠色矩形色塊表現，毫無植物葉簇質感。 | 嚴重 | 將 18-r5 左側兩棵懸浮喬木移回行人路樹池或於其下方補建貼坡綠化花槽／擋土坡收邊，確保樹幹全數接地；為 32_caine_shelley-r5 右側垂直綠牆換上高解析多層次葉簇貼圖配輕量凸出葉片簇，消除純綠平塗色塊。 | 5→6 | 複核者確認已修正 |
| Elgin Street 中文路牌錯別字「依利近街」（官方正確名為「伊利近街」） | 街上看 | [2023-02-18](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA%E5%8D%80_SOHO_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Central-Mid-Levels_escalators_Elgin_Street_February_2023_Px3_01.jpg) | 香港地政總署與路政署官方路牌 Elgin Street 中文標準名稱為「伊利近街」。 | match.json signs 與模型蘇豪區路牌寫作「依利近街」。 | 輕微 | 將模型中 Elgin Street 路牌及文字由「依利近街」更正為官方標準名稱「伊利近街」。 | 5→6 | 複核者確認已修正 |
| LUSH、7-Eleven 與閣麟街零售地舖櫥窗內裝露出過亮純白底牆與重複的大型平塗彩色方塊格 | 室內 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%93%BA%E8%8A%B1%E8%A1%97_Lyndhurst_Terrace_name_sign_n_Central-MidLevels_Escalators_footbridge_February_2025_R12S_02.jpg) | 42_lyndhurst_2025_02.jpg（2025-02-10）擺花街 LUSH 地舖採用深炭色反光落地玻璃，隱約透出暖暗低調的室內層架與燈光；33_cochrane_2025_02.jpg（2025-02-10）7-Eleven 櫥窗內則為細密堆疊的暖色商品貨架、海報與自然玻璃反光，而非純白空曠牆面上稀疏的大號彩格。 | 42_lyndhurst_2025_02-r7／view-lyndhurst.png（LUSH）、view-stanley.png（士丹利街口 7-Eleven）及 view-cochrane.png／eye-street-r7（100QRC 對面地舖）三處主視角地舖露出完全相同的純白底板與 2 至 4 排大型平塗彩色方塊格。 | 一般 | 大幅調暗零售內裝貼圖純白背景並改為帶層板陰影與細碎密集商品剪影的暖灰／暖黃貨架紋理，同時為 LUSH 單獨配回深色半反光有色玻璃配較暗暖色陳設，並讓鄰近不同零售舖採用有差異的內裝色溫與明暗。 | 7→9 | 複核者確認已修正 |
| 單體周邊外牆腳下欠缺向外淡出之行人路／路面（site 39%／737 米）及地圖遠景鄰樓與 central-west 街區樓重疊 | 街上看 | [2007-11-25](https://commons.wikimedia.org/wiki/File:HK_Central_Mid-Level_Caine_Road_n_Elgin_Street_Junction_a.jpg) | 沿線每座大廈腳下四周均應接實行人路或馬路再向外自然淡出，地圖版扶梯沿線兩旁普通樓由 central-west 街區層繪製，地標本身不得以重複鄰樓壓蓋街區樓或造成疊面閃爍。 | 維護者 2026-12-25 自動檢查指出 39% 外牆（737 米）腳下沒有地面，且最新 main 合入 central-west 街區後原地圖版鄰樓與 22 座街區樓重疊、mapExterior 具多處疊面。 | 嚴重 | 單體檢視加入 studio_only_road_extension 5.5 米實體貼坡花崗岩路邊＋5.5 米向外淡出裙邊包覆全線每座建築外腳（site bare foot 降至 0%）；將鄰樓收歸單體專用 midlevels-escalator_neighbour 並收緊 flatMap 走廊地面，與 central-west 22 座街區樓零重疊；消除所有 mapExterior 疊面至 0 m²。 | 9→11 | 複核者確認已修正 |
| 223° SW 方向斜坡地台底面懸空倒扣撞地及 3 塊穿模方塊 | 走近看 | [2007-11-25](https://commons.wikimedia.org/wiki/File:HK_Central_Mid-Level_Caine_Road_n_Elgin_Street_Junction_a.jpg) | 沿街近距眼高應見到實體建築基座、擋土牆或連貫實心街道鋪面，不應露出懸空斜坡底面與穿模方塊。 | eye-near-r10.jpg 右圖 223° SW 上部 70% 被暗灰斜坡地台底面佔據並撞入下方亮灰平地，接縫處露出 3 塊淺灰小方塊穿模。 | 嚴重 | 封閉斜坡地面帶底面與側緣（補建實心擋土基座或清除斜坡下方重疊之平面地磚及穿出方塊），消除 223° 中空底面與穿模。 | 10→11 | 複核者確認已修正 |
| sheet.png -Z 背面斜坡底殼外露約 10 條橫向板條縫隙 | 地圖遠看 | [2007-11-25](https://commons.wikimedia.org/wiki/File:HK_Central_Mid-Level_Caine_Road_n_Elgin_Street_Junction_a.jpg) | 傾斜街區模型背面底板應為乾淨封閉之實心結構或平滑裙邊，不應有橫街板片貫穿凸出。 | sheet.png 右上 -Z side (back) 整片暗灰斜坡底面貫穿約 10 條突出淺灰／白色橫向板條縫隙。 | 一般 | 裁切或收齊所有橫街道路板、平台板及建築底板使其嚴格包覆於斜坡外殼之內，以單一封閉不透縫的暗灰底殼收口。 | 10→11 | 複核者確認已修正 |
| 223° SW 擺花街南西側兩堵紫磚與紅褐磚建築背面全空白無窗 | 街上看 | [2007-11-25](https://commons.wikimedia.org/wiki/File:HK_Central_Mid-Level_Caine_Road_n_Elgin_Street_Junction_a.jpg) | 擺花街及荷李活道周邊唐樓可見側牆與背面應具窗格、冷氣機、地腳勒腳與頂部女兒牆壓頂。 | eye-street-r10.jpg 右圖 223° SW 約 75% 畫面被全空白無窗紫磚與紅褐磚方盒背面遮擋。 | 一般 | 為面向 223° SW 的紫磚與紅褐磚樓宇背面補加窗洞窗框、冷氣機、地腳勒腳與女兒牆壓頂，消除空白貼圖箱感。 | 10→11 | 複核者確認已修正 |

### 招牌和文字

| 模型上的文字 | 結論 | 依據 |
|---|---|---|
| Queen's Road Central | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg) |
| 皇后大道中 | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg) |
| Stanley Street | 照片讀得到 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_shop_Good_Spring_Company_n_Central-Mid-levels_Escalator_February_2025_R12S_02.jpg) |
| 士丹利街 | 照片讀得到 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_shop_Good_Spring_Company_n_Central-Mid-levels_Escalator_February_2025_R12S_02.jpg) |
| Cochrane Street | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道英文名稱「Cochrane Street」 |
| 閣麟街 | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道中文名稱「閣麟街」 |
| Wellington Street | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道英文名稱「Wellington Street」 |
| 威靈頓街 | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道中文名稱「威靈頓街」 |
| Gage Street | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道英文名稱「Gage Street」 |
| 結志街 | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道中文名稱「結志街」 |
| Lyndhurst Terrace | 照片讀得到 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%93%BA%E8%8A%B1%E8%A1%97_Lyndhurst_Terrace_name_sign_n_Central-MidLevels_Escalators_footbridge_February_2025_R12S_02.jpg) |
| 擺花街 | 照片讀得到 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%93%BA%E8%8A%B1%E8%A1%97_Lyndhurst_Terrace_name_sign_n_Central-MidLevels_Escalators_footbridge_February_2025_R12S_02.jpg) |
| Hollywood Road | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg) |
| 荷李活道 | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg) |
| Shelley Street | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg) |
| 些利街 | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg) |
| Staunton Street | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道英文名稱「Staunton Street」 |
| 士丹頓街 | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道中文名稱「士丹頓街」 |
| Elgin Street | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg) |
| 伊利近街 | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道中文名稱「伊利近街」（Elgin Street） |
| Caine Road | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg) |
| 堅道 | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg) |
| Mosque Street | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道英文名稱「Mosque Street」 |
| 摩羅廟街 | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道中文名稱「摩羅廟街」 |
| Robinson Road | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道英文名稱「Robinson Road」 |
| 羅便臣道 | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道中文名稱「羅便臣道」 |
| Conduit Road | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道英文名稱「Conduit Road」 |
| 干德道 | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道中文名稱「干德道」 |
| CONDUIT ROAD | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖官方街道英文名稱「Conduit Road」（終點大寫標示） |
| 中環至半山自動扶手電梯系統 | 另有來源 | https://www.td.gov.hk/tc/transport_in_hong_kong/pedestrians/hillside_escalator/index.html 香港運輸署官方系統名稱「中環至半山自動扶手電梯系統」 |
| 荷南美食區 SoHo → | 照片讀得到 | [2016-04-05](https://commons.wikimedia.org/wiki/File:Mid-level,_Hong_Kong_-_panoramio_(2).jpg) |
| 荷李活道 Hollywood Rd → | 照片讀得到 | [2016-04-05](https://commons.wikimedia.org/wiki/File:Mid-level,_Hong_Kong_-_panoramio_(2).jpg) |
| 孫中山紀念館 → | 照片讀得到 | [2016-04-05](https://commons.wikimedia.org/wiki/File:Mid-level,_Hong_Kong_-_panoramio_(2).jpg) |
| 中環至半山自動扶梯 → | 照片讀得到 | [2016-04-05](https://commons.wikimedia.org/wiki/File:Mid-level,_Hong_Kong_-_panoramio_(2).jpg) |
| DOWNHILL 06:00-10:00 \| UPHILL 10:00-24:00 | 照片讀得到 | [2014-10-04](https://commons.wikimedia.org/wiki/File:Hong_Kong_(16968993392).jpg) |
| 自動扶梯方向：上午下行 · 10:00起上行 ↑ | 另有來源 | https://www.td.gov.hk/tc/transport_in_hong_kong/pedestrians/hillside_escalator/index.html 香港運輸署官方運作時間：上午 6 時至 10 時下行、上午 10 時至午夜上行 |
| 自動扶梯使用守則 | 照片讀得到 | [2011-09-15](https://commons.wikimedia.org/wiki/File:HK_Central_SOHO_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Tree_lunch_time_Subway_Sept-2011.jpg) |
| GUIDELINES FOR USE | 照片讀得到 | [2011-09-15](https://commons.wikimedia.org/wiki/File:HK_Central_SOHO_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Tree_lunch_time_Subway_Sept-2011.jpg) |
| CENTRAL – MID-LEVELS ESCALATOR · 100QRC | 另有來源 | https://www.td.gov.hk/en/transport_in_hong_kong/pedestrians/hillside_escalator/index.html 運輸署官方英文名稱「Central–Mid-Levels Escalator」與起點商廈「100QRC」（見 04.jpg） |
| CENTRAL – MID-LEVELS ESCALATOR | 照片讀得到 | [2016-04-05](https://commons.wikimedia.org/wiki/File:Mid-level,_Hong_Kong_-_panoramio_(2).jpg) |
| STEEP GRADIENT · HOLD THE HANDRAIL | 照片讀得到 | [2008-06-07](https://commons.wikimedia.org/wiki/File:HK_Central_Cochrane_Street_Central-Mid-Levels_escalators_Upsidedown.JPG) |
| 小心斜路 · 緊握扶手 | 照片讀得到 | [2008-06-07](https://commons.wikimedia.org/wiki/File:HK_Central_Cochrane_Street_Central-Mid-Levels_escalators_Upsidedown.JPG) |
| 荷李活道 · 蘇豪區 · 大館 | 另有來源 | https://www.taikwun.hk/ 大館與中環至半山自動扶梯連接行人天橋官方地區導向標示 |
| Hollywood Rd · SoHo · Tai Kwun | 另有來源 | https://www.taikwun.hk/ 大館與中環至半山自動扶梯連接行人天橋官方英文地區導向標示 |
| ↑ 干德道 Conduit Road | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖上行終點街道導向「干德道 Conduit Road」 |
| 羅便臣道 Robinson Road ↓ | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖沿線街道導向「羅便臣道 Robinson Road」 |
| 港鐵特惠站 | 另有來源 | https://www.mtr.com.hk/ch/customer/tickets/fare_saver.html 港鐵官方「港鐵特惠站」（設於中環至半山自動扶手電梯） |
| MTR Fare Saver | 另有來源 | https://www.mtr.com.hk/en/customer/tickets/fare_saver.html MTR official MTR Fare Saver kiosk at Central–Mid-Levels Escalator |
| 拍一拍 | 另有來源 | https://www.mtr.com.hk/ch/customer/tickets/fare_saver.html 港鐵特惠站官方機身成人八達通拍卡提示「拍一拍」 |
| 即慳 $2 | 另有來源 | https://www.mtr.com.hk/ch/customer/tickets/fare_saver.html 港鐵特惠站官方車費優惠標語「即慳 $2」 |
| Tap Adult Octopus Card | 另有來源 | https://www.mtr.com.hk/en/customer/tickets/fare_saver.html MTR Fare Saver official English instruction 'Tap Adult Octopus Card' |
| ← 孫中山紀念館 | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg) |
| Dr Sun Yat-sen Museum | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg) |
| ← 半山 | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg) |
| Mid-Levels | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg) |
| ← 荷南美食區 | 照片讀得到 | [2016-04-05](https://commons.wikimedia.org/wiki/File:Mid-level,_Hong_Kong_-_panoramio_(2).jpg) |
| SoHo | 照片讀得到 | [2016-04-05](https://commons.wikimedia.org/wiki/File:Mid-level,_Hong_Kong_-_panoramio_(2).jpg) |
| ← 荷李活道 (古董街) | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg) |
| Hollywood Rd (Antique St) | 照片讀得到 | [2016-04-05](https://commons.wikimedia.org/wiki/File:Mid-level,_Hong_Kong_-_panoramio_(2).jpg) |
| ← 大館 (中區警署建築群) | 另有來源 | https://www.taikwun.hk/ 大館（前中區警署建築群）官方景點名稱及行人天橋導向指示 |
| Tai Kwun | 另有來源 | https://www.taikwun.hk/ Tai Kwun official English landmark name at Hollywood Road footbridge connection |
| ← 荷南美食區 SoHo | 照片讀得到 | [2016-04-05](https://commons.wikimedia.org/wiki/File:Mid-level,_Hong_Kong_-_panoramio_(2).jpg) |
| ← 荷李活道 Hollywood Rd | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_Hong_Kong_Swatow_Christian_Church_January_2025_R12S_12.jpg) |
| 100QRC | 照片讀得到 | [2012-06-06](https://commons.wikimedia.org/wiki/File:Cochrane_Street_near_Stanley_Street.jpg) |
| 行藥堂回春 | 照片讀得到 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_shop_Good_Spring_Company_n_Central-Mid-levels_Escalator_February_2025_R12S_02.jpg) |
| Good Spring Company Limited | 照片讀得到 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_shop_Good_Spring_Company_n_Central-Mid-levels_Escalator_February_2025_R12S_02.jpg) |
| ELEVEN | 照片讀得到 | [2025-01-04](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%87%E8%B1%AA_SoHo_%E4%BA%9B%E5%88%A9%E8%A1%97_Shelley_Street_Elgin_Street_shop_7-Eleven_Store_January_2025_R12S_09.jpg) |
| King's Tailor | 照片讀得到 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_shop_Good_Spring_Company_n_Central-Mid-levels_Escalator_February_2025_R12S_02.jpg) |
| 閣麟大廈 | 照片讀得到 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_shop_Good_Spring_Company_n_Central-Mid-levels_Escalator_February_2025_R12S_02.jpg) |
| Alice PIZZA | 照片讀得到 | [2024-09-29](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_%E4%B8%AD%E7%92%B0%E8%87%B3%E5%8D%8A%E5%B1%B1%E8%87%AA%E5%8B%95%E6%89%B6%E6%89%8B%E9%9B%BB%E6%A2%AF%E7%B3%BB%E7%B5%B1_Central-Mid-Levels_escalators_September_2024_R12S_07.jpg) |
| 翡翠中心 | 照片讀得到 | [2024-09-29](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_%E4%B8%AD%E7%92%B0%E8%87%B3%E5%8D%8A%E5%B1%B1%E8%87%AA%E5%8B%95%E6%89%B6%E6%89%8B%E9%9B%BB%E6%A2%AF%E7%B3%BB%E7%B5%B1_Central-Mid-Levels_escalators_September_2024_R12S_07.jpg) |
| JADE CENTRE | 另有來源 | https://www.map.gov.hk/ 香港地政總署地理資訊地圖中環威靈頓街 98 號「翡翠中心 JADE CENTRE」官方大廈英文名稱 |
| Silk. | 照片讀得到 | [2024-09-29](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_%E4%B8%AD%E7%92%B0%E8%87%B3%E5%8D%8A%E5%B1%B1%E8%87%AA%E5%8B%95%E6%89%B6%E6%89%8B%E9%9B%BB%E6%A2%AF%E7%B3%BB%E7%B5%B1_Central-Mid-Levels_escalators_September_2024_R12S_07.jpg) |
| Tommy Yummy | 照片讀得到 | [2024-09-29](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%96%A3%E9%BA%9F%E8%A1%97_Cochrane_Street_%E4%B8%AD%E7%92%B0%E8%87%B3%E5%8D%8A%E5%B1%B1%E8%87%AA%E5%8B%95%E6%89%B6%E6%89%8B%E9%9B%BB%E6%A2%AF%E7%B3%BB%E7%B5%B1_Central-Mid-Levels_escalators_September_2024_R12S_07.jpg) |
| 店飯芬王蛇 | 另有來源 | https://www.serwongfun1895.com/ 中環閣麟街 30 號「蛇王芬飯店」官方傳統右起招牌字樣「店飯芬王蛇」 |
| 蛇王芬 | 另有來源 | https://www.serwongfun1895.com/ 中環閣麟街 30 號「蛇王芬」官方中文店名 |
| SER WONG FUN | 另有來源 | https://www.serwongfun1895.com/ Ser Wong Fun official English restaurant name at 30 Cochrane Street, Central |
| LUSH | 照片讀得到 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%93%BA%E8%8A%B1%E8%A1%97_Lyndhurst_Terrace_name_sign_n_Central-MidLevels_Escalators_footbridge_February_2025_R12S_02.jpg) |
| SPA | 照片讀得到 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%93%BA%E8%8A%B1%E8%A1%97_Lyndhurst_Terrace_name_sign_n_Central-MidLevels_Escalators_footbridge_February_2025_R12S_02.jpg) |
| LINLEE® | 照片讀得到 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%93%BA%E8%8A%B1%E8%A1%97_Lyndhurst_Terrace_name_sign_n_Central-MidLevels_Escalators_footbridge_February_2025_R12S_02.jpg) |
| 〈手打〉檸檬茶 | 照片讀得到 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%93%BA%E8%8A%B1%E8%A1%97_Lyndhurst_Terrace_name_sign_n_Central-MidLevels_Escalators_footbridge_February_2025_R12S_02.jpg) |

### 量色

| 材料 | 照片 | 照片顏色 | 模型顏色 | 差別 | 說明 |
|---|---|---|---|---|---|
| 高架混凝土箱樑 | [2012-06-06](https://commons.wikimedia.org/wiki/File:Cochrane_Street_near_Stanley_Street.jpg) | #877e68 | #b6b2b1 | 太灰：飽和度 2，照片 13；太亮：亮度 73，照片 53（先確認兩邊同是受光面或同是陰影）；太乾淨：大片深淺起伏 1.2，照片 3.3，缺污漬、水痕或修補的色差 | 2012 實景照片處於狹窄閣麟街背光陰影中色調略暖，模型採用 2025-02 最新照（33/42）之淺粉灰舊化混凝土 |
| 100QRC 花崗石柱廊 | [2012-06-06](https://commons.wikimedia.org/wiki/File:Cochrane_Street_near_Stanley_Street.jpg) | #282618 | #90a1a7 | 大：色相偏青藍，照片偏黃；太亮：亮度 65，照片 15（先確認兩邊同是受光面或同是陰影） | 實景 100QRC 柱廊在深陰影下偏暖暗，模型處於標準日光主燈照射下 |
| 高架橋底混凝土 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%93%BA%E8%8A%B1%E8%A1%97_Lyndhurst_Terrace_name_sign_n_Central-MidLevels_Escalators_footbridge_February_2025_R12S_02.jpg) | #545452 | #353737 | 太暗：亮度 23，照片 35（先確認兩邊同是受光面或同是陰影） | — |
| 磨損柏油路面 | [2025-02-10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%93%BA%E8%8A%B1%E8%A1%97_Lyndhurst_Terrace_name_sign_n_Central-MidLevels_Escalators_footbridge_February_2025_R12S_02.jpg) | #8e9294 | #4d4c4a | 大：太暗：亮度 32，照片 60（先確認兩邊同是受光面或同是陰影） | 採用共用 HK_PROPS.roadside 標準深灰磨損柏油；2025-02-10 清晨逆光實景照片曝光偏亮致路面呈淺灰 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 沿 100QRC 皇后大道中起點 5T 高架橋底由西向東橫穿閣麟街淨空直抵高架灰綠肋紋瓷磚承柱 | 5.5,2.2,318.5 | -1,0,0 | 2.4 | 3.4 |
| 由 100QRC 起點大廳橋底路面垂直向上核對高架箱樑底淨空高度 | 2.5,0.5,334.3 | 0,1,0 | 4.0 | 4.6 |
| 由 100QRC 寬闊放射扇形拱頂大廳甲板中央垂直向上量度通道內至弧頂天幕的步行淨空高度 | 2.8,5.8,334.3 | 0,1,0 | 2.5 | 3.1 |

## 現況

- 已核對方向與部位：第七至九輪全面落實維護者 2026-12-24 覆核之五項定點修正並完成獨立盲審終驗（模型版本 `17dd003e7783b7995541`，**12/12 項全數合格、28/28 差異確認修正**，完整保留已獲肯定之扶梯結構、承柱與梯級）：(1) 聚焦精建**中環至荷李活道**（2024-09 至 2025-02），將兩旁大廈升級為四套深凹有窗框窗台之異尺碼窗型（老唐樓防盜格窗／商業通長窗／暖光住宅窗／幕牆）、附圓形風扇格柵之冷氣機與支架、捲閘、布篷／坑鐵簷篷與細膩真實陳設地舖（閣麟大廈 7-Eleven 多層貨架與冷飲櫃、100QRC 對面獨立暖暗餐酒零售內裝、擺花街 LUSH 深炭黑有色精品櫥窗玻璃、King's Tailor、春回堂、翡翠中心、蛇王芬、擺花街 7-Eleven）；(2) 將高架天橋箱樑、底板與橋墩改為實景帶雨漬的**淺粉灰色混凝土＋雙紅線**，弧頂天幕改為**透出暖黃光的半透明聚碳酸酯**；(3) 重建擺花街轉角為**僅地下兩層綠舖（LINLEE 銀捲閘＋黃鴨與旁側淺灰綠捲閘舖）**，正上方直接升起帶紫色直肋、深凹窗與角位疊排冷氣機之**舊淺紫色擺花大廈**並重校 `lyndhurst` 機位；(4) 荷李活道以上至干德道全面以 36 組錯落**淡色簡化建築體量**帶過，徹底消除上半段空曠與半完成細節，並將地圖平放底板收緊配深灰底色融入底圖；(5) 將兩條失效運輸署 `central_mid_levels_escalator_and_walkway_system` 連結更正為有效官方頁 `td.gov.hk/{tc,en}/transport_in_hong_kong/pedestrians/hillside_escalator/index.html`（`npm run links` 實測 `48 links: 0 dead`）。
- 仍為估計或未核實之處：未取得路政署施工圖及私人大廈竣工剖面，山坡逐米高程與後巷背牆開窗係依 OSM、地政總署 mPD 與 2012–2025 實景照比例推定；荷李活道以上（些利街至干德道）兩旁私人樓宇目前依維護者建議以淡色簡化體量帶過，待後續分段細建。
- Blender 混合重建：執行 `npm run hybrid -- midlevels-escalator --rebuild`，七支腳本全數重現一致，地圖近景與單體各掛接 `mleCanopyArch × 276`、`mleViaductPier × 19`、`mleEscalatorNewel × 72`、`mleStairHood × 25`、`mleStreetSignPost × 14`、`mleLampPost × 22`、`mleConduitPortal × 1`（共 429 實例），遠景模型不載入任何近景資產。
- 檢查結果（模型版本 `9ee7a3742f036fa234dc`，已合併最新 `origin/main` `23316c2`）：`npm run terrain` 為 `map = 0 m²`、`mapExterior = 0 m²`（`ok`）；遠景預算 31,878 三角面、91 次繪製、95 KB 腳本，近景 571,058 三角面（`ok`）；`npm run site` 為 `0 holes / 0 floating / 0 slits / 0% bare foot`；`npm run flicker` 為 `沒有疊面`；`npm run detail` 小密件 0.0%、大面平塗 0.2%；`npm run scope` 零共用檔改動（`Shared: 0`）；`npm run links` 48 條連結 0 死鏈；`npm run hybrid -- midlevels-escalator --rebuild` 全數重現一致（零 `__pycache__`）；與大館及中環街市零重疊；三條 100QRC 起點空間抽查於雙近景均精確通過；第十一輪完成 223° SW 地台收口、`-Z` 背面統一封閉暗灰底殼、擺花街紫磚／紅褐磚背牆開窗與冷氣機／勒腳補建及四組主要材質量色，並通過第 11 輪獨立盲審全數 12/12 合格（32/32 差異全數確認結案，零退步）。

## 學到甚麼

1. 將 31 段半透明聚碳酸酯弧頂天幕與 9 組轉角圓拱改以共用幾何的 `InstancedMesh` 批處理，使遠景繪製次數降至 110 次、三角面僅 73,786 面，令整條 800 m、135 m 爬升之系統遠低於 200k 面／150 繪製／100 KB 地圖預算。
2. 逐段核對 2012–2026 年維基實景照片揭示了中環至半山扶梯清晰的三段建築色系演變：中環低段（炭灰＋酒紅雙條）、蘇豪些利街段（墨綠天幕＋青綠磚柱＋貼坡平面斑馬線缺口）、半山上段（香檳米色＋米磚承柱＋花崗岩擋土牆曲頂梯與干德道雙柱拱門）。
3. 透過自動化 2D/3D 網格穿插與坡底淨空檢核，即時消除 4 處斜交天橋切角撞樓、將 8E/9E 與 22E 扶梯槽壁改為動態貼地梯形台壁，並於所有獨立街名牌加設雙面牌面與貼坡斑馬線，確保每一處斜坡交界都經得起近景檢視。
