# ngong-ping-360 · 工作筆記

## 範圍

香港大嶼山昂坪**昂坪 360（Ngong Ping 360）**山巔雙纜索道總站與傳統中式主題文化市集（主模型原點 `[113.90188, 22.25638]`，朝向 `25.23°`，`−Z` 軸正對 `25.23°` 北東北方向沿昂坪纜車站大堂及雙纜索道攀升至 7 號纜塔，`+X` 軸沿 `115.23°` 東東南方向貫穿圓形廣場、昂坪市集大街直達東南牌坊）。建築由 Aedas 設計、奧雅納（Arup）負責土木結構與機電工程、Leitner 提供雙纜索道系統，於 2006 年 9 月 18 日開幕。本模型依 2017–2024 年現況實景及 1:1 OpenStreetMap 平面與香港地政總署航空正射影像，完整涵蓋：

- **昂坪纜車站（Ngong Ping Cable Car Terminal，`way/103947139`）**：深灰褐直立鎖邊懸挑梯形鋼頂、向北東北敞開之雙纜發車大堂（內露中央混凝土驅動柱、巨型水平驅動輪轉盤、雙紅色液壓張緊缸與出入吊廂）、下方臨坡白牆灰瓦底層裙簷、西側白色機電及車廂整備翼、東側不對稱斜頂白牆灰瓦主入口（立體「昂坪 NGONG PING 360」標誌與「售票處及纜車月台入口」深藍懸牌、豎向竹木百葉格柵）及東南弧形有蓋長廊；
- **雙纜索道、7 號鋼格纜塔與標準／水晶吊廂（`way/26351045`）**：雙車道四條鋼纜（上承重索 70 mm、下牽引索 42 mm）以真實懸鏈線自發車口攀升至四腳收分鍍鋅鋼格纜塔與雙弧形 Leitner 鞍座滑輪組，懸掛 14 部（纜上 12 部 + 站內 2 部）標準車廂（鈷藍／香檳色百葉下身）與水晶／全景水晶車廂（透明碧綠玻璃底板）；（實地 7 號纜塔位於發車口北東北 384 米處 `node/1234252768`，本模型沿精確 `25.23°` 索道軸線縮距置於 `Z = -88 m` 處之山脊坡墩上，以便單體與地圖完整呈現站體、纜線、吊廂與纜塔之空間關係）；
- **圓形廣場（Stupa Square）、祈福鼓台階與立農茗茶八角亭**：六級寬花崗岩台階、八面朱紅祈福鼓與紅旗（「平安、快樂、吉祥、如意、成功、富貴、健康、幸福」）、圓形多級花崗岩石欄廣場及西南角白牆重簷灰瓦八角「立農茗茶」亭；
- **昂坪市集（Ngong Ping Village，`way/45605614`）**：北側弧形灰瓦商鋪群（1–7 號，`way/486784997`）、貫通石板長街的白色拱形行人天橋（中式幾何花格鐵欄）、朱紅磚牆配橙黃琉璃瓦之「與佛同行」（`way/486788704`）、氣根古菩提許願樹（樹龕坐佛與紅絲帶）與「菩提許願亭」木架及雙祈福鼓、灰牆橙黃重簷「纜車探知館」與「360動感影院」（`way/396857656`）、兩側踏階灰瓦白牆中式商鋪群（11–24 號，含「昂坪自然中心」），以及東南端四柱三間花崗岩「NGONG PING VILLAGE 昂坪市集」牌坊。

鄰界與零重疊核實：鄰居 `tian`（天壇大佛）地形邊界西緣於本模型坐標系位於 `X = 240–337 m`，本模型東南最遠點為牌坊與東緣鋪地（`X <= 214.9 m`），淨距逾 84 米；鄰居 `po-lin`（寶蓮禪寺）中心位於 `X = 587.3 m`，淨距逾 390 米，完全零重疊。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 昂坪 360 官方網站 | https://www.np360.com.hk/ | 確認昂坪 360 纜車（標準、水晶及全景水晶車廂）、昂坪市集、纜車探知館、360動感影院、與佛同行及菩提許願亭等正式中英文名稱與佈局 | 官方資料，現行 |
| OSM 昂坪纜車站輪廓 | https://www.openstreetmap.org/way/103947139 | 昂坪纜車站 1:1 建築平面（62 × 57 米）、朝向 `25.23°`、西側機電翼與東南弧形走廊輪廓 | © OpenStreetMap contributors |
| OSM 昂坪市集與雙纜索道 | https://www.openstreetmap.org/way/45605614 | 昂坪市集整體邊界、雙纜索道軸線（`way/26351045`，`25.23°`）、與佛同行（`way/486788704`）、360動感影院（`way/396857656`）及 1–24 號商鋪 1:1 輪廓 | © OpenStreetMap contributors |
| 地政總署航空正射影像 | https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI | Z19 航拍量測纜車站直立鎖邊灰綠大頂、圓形廣場精確直徑與圓心、弧形入口群樓、拱橋落點、與佛同行與纜車探知館橙黃屋瓦及菩提樹冠精確坐標 | 香港地政總署公開數據 |
| 昂坪纜車站正門與祈福鼓實景 | https://commons.wikimedia.org/wiki/File:Hong_Kong_(2017)_-_329.jpg | 纜車站白色不對稱斜頂灰瓦入口、「昂坪 NGONG PING 360」立體彩字、竹木百葉屏、深灰懸挑大頂、六級花崗岩台階及朱紅祈福鼓與紅旗 | 實景照片，2017-11 |
| 昂坪纜車站售票入口實景 | https://commons.wikimedia.org/wiki/File:Hong_Kong_(2017)_-_183.jpg | 纜車站東側雙層豎向竹木百葉格柵、白色混凝土柱框、懸挑折肋深灰底簷及深藍「售票處及纜車月台入口」懸掛常設站牌 | 實景照片，2017-11 |
| 昂坪纜車站發車口與雙纜吊廂實景 | https://commons.wikimedia.org/wiki/File:NgongPing360_Ngong_Ping_Station.jpg | 纜車站北東北敞開式發車口、內見巨型鋼架軌道、底層灰瓦裙簷、西側白色機電牆立管，以及上承重索與下牽引索雙纜爬升角度與吊廂 | 實景照片，2010 年代 |
| 纜車站室內驅動巨輪與車廂實景 | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E6%98%82%E5%9D%AA%E7%AB%99_Ngong_Ping_360_Terminal_April_2023_Px3_12.jpg | 站內中央混凝土柱、巨型水平鋼質驅動輪轉盤、雙紅色液壓張緊缸、標準鈷藍百葉與銀色全景車廂結構 | 實景照片，2023-04 |
| 雙纜鋼格纜塔與水晶車廂實景 | https://commons.wikimedia.org/wiki/File:Ngong_Ping_Cable_Car_Tower_and_Glass_Bottom_Crystal_Cabin_Cable_Car,_Ngong_Ping_360,_Tung_Chung_(Hong_Kong).jpg | 四腳收分鍍鋅 X 形交叉鋼格纜塔、內置安全爬梯、雙纜索鞍座以及透明碧綠玻璃底板之水晶車廂 | 實景照片，2010–2020 年代 |
| 3 號纜塔 Leitner 弧形鞍座實景 | https://commons.wikimedia.org/wiki/File:%E6%98%82%E5%9D%AA360_3%E8%99%9F%E7%BA%9C%E5%A1%94.jpg | Leitner 重型弧形鋼軌鞍座、底部串聯牽引索滑輪組、上方三角鋼管檢修拱架及藍色編號牌 | 實景照片，2010–2020 年代 |
| 昂坪市集導覽圖實景 | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E6%98%82%E5%9D%AA%E5%B8%82%E9%9B%86_Ngong_Ping_Village_map_sign_April_2023_Px3_06.jpg | 核對全村 1–24 號鋪位分佈、圓形廣場、立農茗茶、天橋、與佛同行、菩提許願樹、纜車探知館、360動感影院及昂坪自然中心相對位置 | 現場導覽圖，2023-04 |
| 祈福鼓與立農茗茶亭實景 | https://commons.wikimedia.org/wiki/File:Hong_Kong_(2017)_-_334.jpg | 圓形廣場白灰花崗岩蓮蕾柱石欄、白牆深木格窗重簷灰瓦八角「立農茗茶」亭，並結合 `Hong Kong (2017) - 185.jpg` 確立四面祈福鼓紅白鼓面題字與紅旗 | 實景照片，2017-11 |
| 昂坪市集拱形行人天橋實景 | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E6%98%82%E5%9D%AA%E5%B8%82%E9%9B%86_Ngong_Ping_Village_footbridge_April_2023_Px3.jpg | 跨越石板大街之白色弧拱混凝土天橋、深灰中式幾何花格欄杆、底層貫通街景直視「與佛同行」 | 實景照片，2023-04 |
| 菩提許願樹與纜車探知館實景 | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E6%98%82%E5%9D%AA%E5%B8%82%E9%9B%86_%E8%8F%A9%E6%8F%90%E8%A8%B1%E9%A1%98%E6%A8%B9_Bodhi_tree_April_2023_Px3_02.jpg | 濃密氣根古菩提樹與紅絲帶祈福球、樹下健康／幸福祈福鼓、灰石底牆與藍檐橙黃重簷四坡「纜車探知館」方亭；另見 05 號照確認樹龕坐佛及 2016 年照確認「菩提許願亭」木牌與六角許願木牌架 | 實景照片，2016–2023 |
| 昂坪市集大街與昂坪自然中心實景 | https://commons.wikimedia.org/wiki/File:Ngong_Ping_Village_22-06-2024(12).jpg | 淺暖石板長街、兩側傳統灰瓦白牆人字山牆商鋪與常設「昂坪自然中心 Ngong Ping Nature Centre」招牌；另見 `與佛同行 April 2023 Px3 01.jpg` 確認「與佛同行」大門及紅牆橙瓦 | 實景照片，2023–2024 |
| 昂坪市集牌坊實景 | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E6%98%82%E5%9D%AA%E5%B8%82%E9%9B%86_Ngong_Ping_Village_gate_April_2023_Px3.jpg | 四柱三間白灰花崗岩牌坊、抱鼓石礎、白色弧形雀替、深褐額枋正背金字「NGONG PING VILLAGE 昂坪市集」、灰筒瓦頂及捲尾脊飾 | 實景照片，2023-04 |

尚缺資料：纜車站西側機電整備翼背面及市集北側靠溪谷後巷缺乏公開近照，該等背面立面按航拍屋頂輪廓與正立面材質統一推估；實地 7 號纜塔位於北東北 384 米處（`node/1234252768`），為保持地標整體緊湊且不吞噬郊野公園山體，沿精確 `25.23°` 軸線縮距置於 `Z = -88 m` 山脊展示。

## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 昂坪纜車站中心約 `113.90135, 22.25628`，與雙纜索道同向 `25.23°` 北東北，整體與昂坪市集東西綿延約 302 米，與鄰居 `tian` 及 `po-lin` 淨距逾 84 米及 390 米 | OSM 昂坪纜車站輪廓、OSM 昂坪市集與雙纜索道、地政總署航空正射影像 | 符合，採原點 `[113.90188, 22.25638]` 與 `heading = 25.23°`，雙纜索道軸偏差僅 0.07°，與鄰居零重疊 |
| 纜車站主堂為深灰褐直立鎖邊懸挑梯形鋼頂，北東北發車口完全敞開可見巨型水平驅動輪、雙紅液壓缸與出入吊廂，下層附灰瓦裙簷，東側為竹木百葉屏及不對稱斜頂灰瓦「昂坪 NGONG PING 360」入口 | 昂坪纜車站正門與祈福鼓實景、昂坪纜車站售票入口實景、昂坪纜車站發車口與雙纜吊廂實景、纜車站室內驅動巨輪與車廂實景 | 符合，經 `compare-terminal` 與 `compare-station-bay` 雙疊圖驗證懸挑頂、發車口、竹木屏與立體標誌位置 |
| 雙纜索道含雙車道上承重索（70 mm）與下牽引索（42 mm），攀升至四腳收分 X 形鋼格纜塔與 Leitner 弧形鞍座滑輪組，懸掛標準（鈷藍／香檳下身）與水晶（透明玻璃底）六角切面鋁架吊廂 | 雙纜鋼格纜塔與水晶車廂實景、3 號纜塔 Leitner 弧形鞍座實景、昂坪纜車站發車口與雙纜吊廂實景 | 符合，以 Blender 5.2.6 精塑六角吊廂外架與 Leitner 雙鞍座並於雙近景等量實例 14 部車廂與 2 組鞍座（塔距依說明縮至 88 米） |
| 纜車站出口經六級花崗岩台階與八面朱紅祈福鼓（配紅旗）接連直徑約 16 米的圓形花崗岩石欄「圓形廣場」，對側設白牆雙重簷灰瓦八角「立農茗茶」亭 | 昂坪纜車站正門與祈福鼓實景、祈福鼓與立農茗茶亭實景、地政總署航空正射影像 | 符合，1:1 定位圓形廣場與八角茶亭並以 Blender 實例 10 面祈福鼓（廣場 8 面 + 菩提樹 2 面） |
| 市集入口廣場北側由三段弧形兩層灰瓦白牆群樓圍合，大街中段橫跨白色混凝土拱形行人天橋（中式幾何花格鐵欄，橋底貫通高逾 4 米） | OSM 昂坪市集與雙纜索道、昂坪市集拱形行人天橋實景、地政總署航空正射影像 | 符合，拱橋底部實質中空貫通（空間抽查射線直穿橋洞 23.177 米） |
| 大街北側核心為紅牆橙黃琉璃瓦之「與佛同行」、濃密氣根古菩提許願樹（內龕坐佛、紅絲帶及「菩提許願亭」木架），及灰石牆配藍檐橙黃重簷四坡頂之「纜車探知館／360動感影院」 | 菩提許願樹與纜車探知館實景、昂坪市集導覽圖實景、地政總署航空正射影像 | 符合，經 `compare-bodhi` 疊圖驗證氣根菩提樹、樹龕坐佛、祈福鼓與重簷橙黃探知館比例與位置 |
| 市集大街兩側為 1–2 層白牆灰筒瓦中式商鋪群（11–24 號），含常設「昂坪自然中心」招牌，東南端以四柱三間花崗岩抱鼓石牌坊（「NGONG PING VILLAGE 昂坪市集」、灰瓦頂與捲尾脊飾）收口 | 昂坪市集大街與昂坪自然中心實景、昂坪市集牌坊實景、昂坪市集導覽圖實景 | 符合，11 組商鋪按 OSM 1:1 輪廓建造，牌坊經 `compare-archway` 與空間抽查（141.066 米貫通）驗證 |
| 全部招牌限還原實景常設站牌、景點名、祈福鼓題字及市集牌坊，不杜撰虛構商鋪名 | 昂坪纜車站正門與祈福鼓實景、菩提許願樹與纜車探知館實景、昂坪市集牌坊實景 | 符合，僅繪製經實景核實之常設站名、景點牌與鼓面題字 |

## 專屬構件與工法

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 昂坪 360 雙纜六角吊廂外架與曲頸吊臂 | sculpt | blender | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E6%98%82%E5%9D%AA%E7%AB%99_Ngong_Ping_360_Terminal_April_2023_Px3_05.jpg | CWA/Leitner 六角切面外骨鋁架、腰部護角膠墊、S 形曲頸吊臂與四輪雙纜走行台車為複合空間曲面鋼構 | studio/tools/ngong-ping-360/gondola_cabin.py | landmarks/ngong-ping-360/close/gondola-cabin.js | np360GondolaCabin | cableway | 與 compare-station-bay.jpg 實景疊圖吻合，14 部吊廂（標準鈷藍／香檳＋水晶玻璃底）於雙近景等量實例；內部扶手細件簡化 |
| Leitner 纜塔弧形承重索鞍座與檢修拱架 | sculpt | blender | https://commons.wikimedia.org/wiki/File:%E6%98%82%E5%9D%AA360_3%E8%99%9F%E7%BA%9C%E5%A1%94.jpg | 拋物線凹槽雙纜鋼鞍座、底部 14 輪牽引索滑輪組與上方三跨三角管架拱形檢修龍門需樣條放樣雕刻 | studio/tools/ngong-ping-360/pylon_saddle.py | landmarks/ngong-ping-360/close/pylon-saddle.js | np360PylonSaddle | cableway | 雙軌各 1 組（雙近景共 2 件）精確承托雙纜並經空間抽查 6.027 m 驗證就位；電纜護套與細螺栓依遠中景簡化 |
| 氣根古菩提許願樹主幹與樹龕 | sculpt | blender | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E6%98%82%E5%9D%AA%E5%B8%82%E9%9B%86_%E8%8F%A9%E6%8F%90%E8%A8%B1%E9%A1%98%E6%A8%B9_Bodhi_tree_April_2023_Px3_02.jpg | 雙股扭結溝槽樹身、正面中空坐佛樹龕與環垂 22 條氣生支柱根屬高度有機雕塑 | studio/tools/ngong-ping-360/bodhi_tree.py | landmarks/ngong-ping-360/close/bodhi-tree.js | np360BodhiTree | bodhi | 與 compare-bodhi.jpg 疊圖比對樹冠尺度、氣根簾與正面坐佛樹龕（空間抽查 4.111 m）吻合；葉片以多球團塊與紅絲帶近似 |
| 昂坪市集朱紅祈福鼓與木鼓架 | sculpt | blender | https://commons.wikimedia.org/wiki/File:Hong_Kong_(2017)_-_185.jpg | 鼓腹凸弧桶身、雙圈銅釘鼓緣及斜腳 A 字紅漆木座為迴轉與木作複合體 | studio/tools/ngong-ping-360/blessing_drum.py | landmarks/ngong-ping-360/close/blessing-drum.js | np360BlessingDrum | stupa | 與 compare-terminal.jpg 及 compare-bodhi.jpg 疊圖吻合，雙近景共實例 10 面（廣場 8 面配紅旗＋菩提樹 2 面）；木座榫卯細雕簡化 |
| 嶺南捲尾陶瓷脊飾（吻獸） | sculpt | blender | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E6%98%82%E5%9D%AA%E5%B8%82%E9%9B%86_Ngong_Ping_Village_gate_April_2023_Px3.jpg | S 形內捲陶瓷捲尾、背脊珠飾與階梯底座為傳統立體脊端雕塑 | studio/tools/ngong-ping-360/archway_finial.py | landmarks/ngong-ping-360/close/archway-finial.js | np360ArchwayFinial | archway | 與 compare-archway.jpg 實景疊圖輪廓相符，雙近景共實例 16 件（牌坊 2、立農八角亭 8、探知館 4、與佛同行 2）；細釉花紋減面表現 |
| 昂坪纜車站懸挑鋼頂、驅動巨輪與鋼格纜塔 | measured | parametric | https://commons.wikimedia.org/wiki/File:NgongPing360_Ngong_Ping_Station.jpg | 依 OSM 1:1 輪廓與 `25.23°` 索道軸參數化組裝混凝土柱架、懸挑梯形頂、站內驅動輪、雙纜懸鏈線及六層 X 撐鋼格塔 | - | landmarks/ngong-ping-360/ngong-ping-360.js | - | terminal | 與 compare-terminal.jpg 及 compare-station-bay.jpg 疊圖吻合，發車口敞開 22.100 m 直視驅動柱；7 號纜塔依實軸縮距至 88 m 展示 |
| 昂坪市集傳統瓦頂群樓、拱形天橋與三間石牌坊 | measured | parametric | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E6%98%82%E5%9D%AA%E5%B8%82%E9%9B%86_Ngong_Ping_Village_footbridge_April_2023_Px3.jpg | 依 11 組 OSM 建築輪廓與航拍尺度參數化建造白牆灰瓦／紅牆橙瓦群樓、圓形廣場、八角茶亭、貫通拱橋與花崗岩牌坊 | - | landmarks/ngong-ping-360/ngong-ping-360.js | - | village | 修正人字屋坡與外挑橙瓦方向後全部屋脊、拱橋（23.177 m 淨空）與牌坊（141.066 m 貫通）皆與航拍及實景吻合 |
| 常設站牌、彩字標誌與祈福鼓題字 | graphic | vector | https://commons.wikimedia.org/wiki/File:Hong_Kong_(2017)_-_329.jpg | 高解析程式繪製「昂坪 NGONG PING 360」、售票處懸牌、「NGONG PING VILLAGE 昂坪市集」雙面金字、「菩提許願亭」、「纜車探知館」、「昂坪自然中心」及八鼓題字 | - | landmarks/ngong-ping-360/close/details.js | - | terminal | 抬高東翼斜頂並調整字幅後「昂坪 NGONG PING 360」及各景點常設字牌完全無遮擋裁切，零虛構商鋪名 |
| 扇形麻石鋪地、灰筒瓦、橙黃琉璃瓦與竹木格柵 | surface | material | https://commons.wikimedia.org/wiki/File:Ngong_Ping_Village_22-06-2024(12).jpg | 以 `makeHKFinishes` 天空反光玻璃、拉絲金屬、米制石縫搭配程序化石板鋪地、筒瓦肋紋及竹木百葉表現豐富山城質感 | - | landmarks/ngong-ping-360/ngong-ping-360.js | - | overview | 地圖近景與單體同步啟用天空反射玻璃與石材分縫，夜景視角將 `hk.strength` 降至 0.15 避免夜窗泛藍 |

## 對照記錄

| 與甚麼比、哪個方向 | 怎麼比的（命令或方法） | 發現的差異 | 處理結果 |
|---|---|---|---|
| 昂坪纜車站正門與祈福鼓實景（東北望西南） | `npm run compare -- ngong-ping-360 shots/ngong-ping-360/refs/hk2017_329.jpg --name terminal --bearing 6.8 --distance 14.2 --eye 5.2 --aim 5.2 --fov 62 --pan 150.9 --tilt 8.2` | 首輪東翼斜頂偏低致「昂坪 NGONG PING 360」左角略遭白簷遮擋、祈福鼓貼近台階邊緣、發車口外坡呈硬直角 | 抬高東翼斜頂至 6.7 m 並微縮置中彩字標誌、將 4 面祈福鼓穩置上層平台並補建北坡綠林斜坡；疊圖屋頂斜率、竹木屏、藍懸牌與祈福鼓完全吻合 |
| 昂坪纜車站發車口與雙纜吊廂實景（北東北望南西南） | `npm run compare -- ngong-ping-360 shots/ngong-ping-360/refs/term_station.jpg --name station-bay --bearing 342.1 --distance 63.0 --eye 7.2 --aim 7.2 --fov 54 --pan 80.2 --tilt 6.9` | 首輪發車口標牌邊緣字體偏大、底層灰瓦裙簷傾角倒反 | 縮小發車口站牌字號留足邊距、翻正底層灰瓦外斜傾角；疊圖懸挑大頂、敞開發車口、站內紅缸驅動輪、西側四支立管及雙纜標準／水晶車廂吻合 |
| 菩提許願樹與纜車探知館實景（西南望東北） | `npm run compare -- ngong-ping-360 shots/ngong-ping-360/refs/bodhi_2023_02.jpg --name bodhi --bearing 104.2 --distance 119.7 --eye 5.0 --aim 5.0 --fov 66 --pan 102.8 --tilt 8.4` | 首輪 `polyMotion` 灰屋頂穿入纜車探知館方亭、`bodhi` 鏡頭遭前排灰屋頂遮擋、方亭面菩提樹側欠豎向字牌與木格門、路燈微擋左鼓 | 退縮 `polyMotionRear` 釋放完整重簷橙黃方亭、前移 `bodhi` 鏡頭至庭院內、補設面對菩提樹的雙開門與豎向「纜車探知館」字牌並移開路燈；疊圖菩提氣根、坐佛、雙鼓與探知館高度吻合 |
| 昂坪市集牌坊實景（東南望西北） | `npm run compare -- ngong-ping-360 shots/ngong-ping-360/refs/village_gate_2023.jpg --name archway --bearing 118.6 --distance 205.9 --eye 5.0 --aim 5.0 --fov 64 --pan 7.3 --tilt 8.3` | 首輪全部市集群樓人字屋坡倒呈 V 形、牌坊前景左樹擋住左側副門、手機地圖底卡略觸纜車站南角；次輪覆核再發現 11 盞路燈紅燈籠懸空且燈芯遭實心箱封閉、站前兩面北側祈福鼓外緣略探出高台、立農八角亭與與佛同行吻獸略離屋簷 | 修正人字瓦坡與 `YXZ` 外挑橙瓦、外移牌坊側樹並調整 `pinCoordinates` 避讓底卡；次輪增設全部 11 盞路燈水平挑臂＋斜撐＋吊桿與透空燈框並把 `[190.5,5.5]` 路燈移至路緣、延伸 `polyTermTerrace` 令 10 面祈福鼓 40 個底座角 100% 著地、對齊立農八角亭八脊角及與佛同行正脊樑落實全部 16 件吻獸 |

## 交付複核

模型版本 a2bb972fb2e0de29bf11

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | overview | 地政總署航空正射影像 | 纜車站直立鎖邊主堂、西側機電翼、圓形廣場、弧形 1–7 號樓、拱橋、與佛同行、纜車探知館與 11–24 號商鋪之 1:1 平面與相對高度 | 近似 | 建築群與航拍及底圖道路 1:1 吻合，與 `tian` 淨距逾 84 m、與 `po-lin` 淨距逾 390 m；7 號纜塔依實軸縮距至 88 m 展示 |
| 入口與動線 | terminal | 昂坪纜車站正門與祈福鼓實景 | 東翼斜頂灰瓦入口、「昂坪 NGONG PING 360」彩字、售票通道深藍懸牌、竹木格柵、六級花崗岩台階、祈福鼓與敞開發車口 | 符合 | 經 `compare-terminal` 疊圖並抬高斜頂消除標誌裁切，發車口（22.100 m）與售票通道（55.077 m）均經空間抽查驗證貫通 |
| 專屬構件 | cableway | 雙纜鋼格纜塔與水晶車廂實景 | Blender 精塑 14 部六角標準／水晶吊廂、2 組 Leitner 弧形雙纜鞍座滑輪組、7 號四腳 X 撐鋼格纜塔與雙軌懸鏈線 | 符合 | 五類 Blender 5.2.6 資產全部逐位元一致重建，雙近景等量實例 43 件並經 `compare-station-bay` 驗證雙纜與吊廂輪廓 |
| 側背與屋頂 | bodhi | 菩提許願樹與纜車探知館實景 | 與佛同行紅牆橙黃琉璃簷、古菩提樹氣根與樹龕坐佛、「菩提許願亭」木架及重簷橙黃「纜車探知館」方亭與捲尾脊飾 | 近似 | 修復全部人字屋坡與外挑橙瓦並分離 `Motion 360` 後廳使探知館完整獨立，北側溪谷背牆缺近照而依航拍與主立面材質推估 |
| 材質與街區 | village | 昂坪市集拱形行人天橋實景 | 白色弧拱混凝土天橋、中式幾何花格鐵欄、貫通石板大街、灰筒瓦白牆群樓、紅燈籠與「與佛同行」「昂坪自然中心」等常設字牌 | 符合 | 修正拱橋視角與商鋪人字瓦坡，空間抽查證實拱橋橋洞貫通 23.177 m，全程零虛構商鋪名 |
| 地圖近景 | map-close | 昂坪市集牌坊實景 | 地圖拉近切換完整近景（84,690 面與單體完全一致），核對纜車站弧廊、圓形廣場、祈福鼓、立農八角亭、牌坊貫通與手機避讓 | 符合 | 調整 `pinCoordinates` 至 `[113.90180, 22.25445]`（`focusZoom: 15.48`）後 `map.png` 與 `map-phone.png` 均完整露出全站與市集於底卡上方 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 纜車站北東北發車口貫通無封堵直視室內驅動柱 | -43.1,8.5,-4.0 | 0,0,1 | 21.0 | 23.2 |
| 纜車站東側有蓋售票通道貫通直入站體後方 | -29.7,6.2,1.0 | 0,0,1 | 53.5 | 56.5 |
| 昂坪市集白色拱形天橋底部淨空貫通直達與佛同行立面 | 46.0,5.2,-49.2 | 1,0,0 | 22.0 | 24.5 |
| 古菩提許願樹正面中空樹龕無遮擋直視龕內坐佛 | 118.84,4.4,-35.88 | -0.276,0,-0.961 | 3.6 | 4.6 |
| 東南昂坪市集牌坊中跨門洞貫通直穿石板長街 | 198.0,5.5,9.0 | -0.916,0,-0.400 | 138.0 | 144.0 |
| 7 號鋼格纜塔頂部 Leitner 弧形雙纜鞍座實體就位 | -46.8,27.6,-78.0 | 0,0,-1 | 5.2 | 6.8 |

## 現況

- 已完成兩輪視覺精修、全部八個單體視角（`overview`、`terminal`、`cableway`、`stupa`、`village`、`bodhi`、`archway`、`night`）、六向正交圖（`sheet.png`）、地圖俯視與近景（`map-top.png`、`map-close.png`、`map.png`、`map-phone.png`、`viewer-phone.png`）、縮圖（`src/thumbs/ngong-ping-360.png`，12 KB）及四組實景疊圖對照（`compare-terminal.jpg`、`compare-station-bay.jpg`、`compare-bodhi.jpg`、`compare-archway.jpg`）逐張人工目視核驗。
- 仍為估計或限制之處：7 號纜塔實地距纜車站北東北 384 米（`node/1234252768`），為兼顧單體與地圖構圖而沿精確 `25.23°` 索道軸線縮距置於 `Z = -88 m` 山脊；纜車站西側機電整備翼背面及市集北緣溪谷背牆缺乏公開近照而依航拍輪廓與正面材質推估；手機版僅於本機無頭 Microsoft Edge 模擬視窗檢驗，未於實體手機實測。
- 本機檢查結果（Blender 5.2.6 LTS）：
  - `npm run budget -- ngong-ping-360`：遠景 `17,904` 三角面、`62` 次繪製、`66 KB` 根腳本（全數遠低於 `200,000 / 150 / 100 KB` 上限）。
  - `npm run hybrid -- ngong-ping-360 --rebuild`：5 支 Python 腳本全數逐位元一致重建，零 `__pycache__`，遠景零洩漏，`mapExterior` 與 `viewer` 等量掛載 `np360GondolaCabin`×14、`np360PylonSaddle`×2、`np360BodhiTree`×1、`np360BlessingDrum`×10、`np360ArchwayFinial`×16（共 43 件實例）。
  - `npm run thumb -- ngong-ping-360`：`src/thumbs/ngong-ping-360.png`（12 KB，遠低於 300 KB）。
  - `npm run inspect -- ngong-ping-360`：`All checks passed.`（懸停與點擊開啟單體通過，地圖近景與單體同為 `84,690` 面 / `273` 網格，零錯誤零警告）。
  - `npm run studio -- notes ngong-ping-360` 與 `checkQuality(ngong-ping-360)`（6/6 空間抽查於 `mapExterior` 與 `viewer` 雙通過）全數通過。

## 學到甚麼

- 透過將模型朝向精準對齊雙纜索道真實方位（`25.23°`），昂坪纜車站主堂、雙軌承重／牽引鋼纜、14 部吊廂與 7 號纜塔全部沿純 `-Z` 軸展開（方位偏差僅 0.07°），懸挑結構與雙纜幾何完全免於斜向誤差。
- 批次實例化（`InstancedMesh`）兼具水平偏航 `ry` 與斜瓦俯仰 `rx` 的中式挑簷時，必須設定 `dummy.rotation.order = "YXZ"` 並以多邊形有號面積判定外法線方向，方可保證非正交多邊形各邊屋簷全部一致向外向下傾斜而不翻轉穿插。
