<!-- 由 npm run index 從 src/landmarks/*/about.md 生成，請改各地標資料夾裏的檔案。 -->
# 地標製作說明

各地標的範圍、採用的尺寸和近似處，寫給想知道「這個模型有多準」的讀者。量測細節寫進 [studio/landmarks/](../studio/landmarks/)。

新增地標時寫在自己的資料夾 `src/landmarks/<id>/about.md`：用 `## 名稱` 作標題，寫明重現的年代和範圍、依據甚麼資料、哪些已核對、哪些仍是估計。這份文件由 `npm run index` 從各地標的 `about.md` 生成，不要直接修改；相對連結以 `docs/` 為起點。連結用正式網址，例如 `https://zarad0x.github.io/build-hong-kong/#<id>` 或 `?building=<id>&view=<視角>`。

## 中銀大廈

從[維港方向](https://zarad0x.github.io/build-hong-kong/?building=boc)打開四座三角塔體，可拖動滑桿拆解。十二個鏡位涵蓋玻璃斜面、交叉鋁框、雙桅、[北面石拱門](https://zarad0x.github.io/build-hong-kong/?building=boc&view=arch)、拱頂通道、疊水庭園、南面車廊及夜景。參閱[同角度對照](../studio/evidence/boc-comparison.png)與[量測和限制](../studio/landmarks/boc.md)。

## 滙豐總行單體

從 [滙豐總行檢視](http://127.0.0.1:8765/?building=hsbc) 開啟四個視角。南北退台、高跨鋼桅柱和懸掛桁架參考 Arup Journal 的圖 4–9、17–18。鋼桅柱格距按圖示 4.8 × 5.1 米，桁架東西主跨 33.6 米，典型層高 3.9 米。退台及桁架的絕對標高由公開剖面估讀。外牆、扶梯、維修吊臂、直升機坪和銅獅按照片近似建模。

## 香港會議展覽中心新翼

從 [會展中心新翼單體](http://127.0.0.1:8765/?building=hkcec) 打開維港立面、飛翼屋頂或金紫荊廣場。新翼的平面位置和朝向按 OpenStreetMap 輪廓定位，三層屋面、海濱玻璃大堂、博覽道東入口和中庭連接段參考 SOM 圖片及已發表平面。屋頂自由曲面的局部標高、幕牆內側、廣場和 2009 年中庭擴建細部為近似。

## 尖沙咀鐘樓

從 [尖沙咀鐘樓單體](http://127.0.0.1:8765/?building=clock) 打開整座鐘樓、鐘盤與鐘亭或水池步道。塔身按 44 米建模，頂部另有 7 米避雷針。四面直徑八英尺鐘盤用香港時間設定指針，保留羅馬數字 IIII 與放射紋飾。花崗石隅石、八角鐘亭、圓頂及海旁水池按史料和實景近似建模。

## M+ 博物館

從 [M+ 單體](http://127.0.0.1:8765/?building=mplus) 打開維港立面、懸挑與入口、天台花園或媒體幕牆。模型採博物館公布的 94 米總高、117 米平台寬度和 110 米媒體幕牆寬度。直向筒形陶瓦和橫向陶百葉參考博物館與建築師實景。天台依館方三樓平面和航拍重畫南北花園，加入海景廊架、天窗、升降機、欄杆與天台開口。地面按館方平面及照片復原藝術公園入口、海天長廊和海濱長廊入口的可見結構。植栽細節與公共入口進深屬近似建模，媒體幕牆展示原創燈光示意。

## 銅鑼灣 DONKI

從 [名珠城店單體](http://127.0.0.1:8765/?building=donki) 打開百德新街拱門、左側入口或記利佐治街角。左側入口可直接透過 `?building=donki&view=entrance` 開啟。幾何見 `src/landmarks/donki/donki.js`。基座和住宅塔樓沿 OpenStreetMap 的珠城大廈輪廓定位，地圖標籤採用 DONKI 店舖點位。拱門採用品牌開幕時發布的外觀，街角另參考實景照片。上蓋屋面、局部室內與立面尺度為近似重建。

## 百老匯電影中心

從 [BC 單體](http://127.0.0.1:8765/?building=bc) 打開廣場立面、眾坊街角與海報、Kubrick 書店與柱廊、戲院入口、售票大堂、整幢、屋頂字牌與機房或油麻地夜色，並接入[地圖近景](https://zarad0x.github.io/build-hong-kong/?map=bc)。六邊形外殼以 OpenStreetMap 輪廓定位。冷白分格立面、深凹斜切木窗、白色馬賽克柱廊與墨綠燈箱、Kubrick 玻璃導演字帶、眾坊街巨幅原創海報與大王椰子花槽、駿發花園牌坊及 2026 年售票大堂參考 EDGE 改建圖、旅發局外觀及 2020–2026 年實景。模型保留常設店招並以原創圖樣替代換檔海報，細部尺寸屬近似。詳見[量測與驗收](../studio/landmarks/bc.md)。

## 國際金融中心二期

從 [IFC 二期單體](https://zarad0x.github.io/build-hong-kong/?building=ifc) 打開維港側整幢、鏤空塔冠或金融街入口。塔樓按 OpenStreetMap 輪廓定位，採用 CVU 的 412 米建築高度，57 米底部尺度和約 4.2 米標準層高取自工程資料。幕牆退台、鋁鰭、設備層及玻璃雨棚參考 Pelli 的詳圖及實景。中間標高和天台設備為近似重建。相接的商場由國際金融中心商場另外表示。

## 維園網球區

[維園網球區模型](http://127.0.0.1:8765/?building=victoria) 包含網球主場、兩側 13 片外場、南側收費處與相連步道。主場朝向和外場位置按 OpenStreetMap 輪廓與航拍核對，網球場標線按 ITF 尺寸建模。看台、立面、座椅、燈架和植栽按照片及座位平面近似還原。

## 將軍澳海濱南橋與長廊

[海濱場景](http://127.0.0.1:8765/?building=tko) 包含全橋、西岸觀景台、銜接兩岸的樓梯與坡道，以及分開鋪設的行人道和單車徑。橋身以 OpenStreetMap 的橋面中心線定位，按公開工程資料及航拍還原 100 米主跨、斜向鋼拱與 28 條吊桿。岸線和路線按地圖及航拍配準，標高、欄杆與植栽屬照片近似。地圖初始的維港範圍可用「全覽」擴展至全部地標。

## K11 MUSEA、文華東方酒店、啟德主場館與紅館

- [K11 MUSEA](http://127.0.0.1:8765/?building=k11) 按建築師平面與地圖落位。模型描繪裙樓兩翼、海濱通道、金立方和相接的一段星光大道。Art House 視角重建四樓售票大堂局部。[西側綠牆地圖近景](https://zarad0x.github.io/build-hong-kong/?map=k11&view=living)可見面向麗晶酒店的兩面植牆、退台、入口雨棚和棕櫚樹列。斜向葉帶與下緣依照片比例重建。[單體近景](https://zarad0x.github.io/build-hong-kong/?building=k11&view=living)可旋轉查看側面。
- [香港文華東方酒店](http://127.0.0.1:8765/?building=mandarin) 按地圖定位塔樓、基座及遮打道天橋。客房幕牆、屋頂和干諾道門廊依酒店發佈的照片與街景近似建模。
- [啟德主場館](http://127.0.0.1:8765/?building=kaitak) 預設顯示閉合屋頂。「開頂結構」展示 87 × 141 米的開口、鋼桁架、看台與球場。外殼的個別鋁板、屋頂機械與座位分區為照片近似。拉近地圖可看見鋁板錯縫、內凹通風格、F 閘門扇、屋面導軌和種植層。
- [香港體育館（紅館）](http://127.0.0.1:8765/?building=coliseum) 以公佈剖面校準倒金字塔和平台標高，依現況實景重建白色立縫屋面與肋紋外殼、四色入口閘口、綠閘反光玻璃大堂與上翹樹形雨棚、西南旗杆列與樹群、暢運道落客側及紅磡站東側行人隧道口，並接入[地圖近景](https://zarad0x.github.io/build-hong-kong/?map=coliseum)與紅館夜景。詳見[量測與驗收](../studio/landmarks/coliseum.md)。
- [戲曲中心](http://127.0.0.1:8765/?building=xiqu) 按 OSM 輪廓與建築師剖面配準 58.26 米穹頂與四角月洞門，重建斜向起伏銀灰鋁片、交叉白色帷幕肋條、半透發光朱紅／琥珀杏仁窗隙、廣東道木色台階、深紅穹頂內 19 排波浪銀白擋板及燈籠夜景，並接入[地圖近景](https://zarad0x.github.io/build-hong-kong/?map=xiqu)。詳見[量測與驗收](../studio/landmarks/xiqu.md)。
- [香港故宮文化博物館](http://127.0.0.1:8765/?building=palace) 按 OSM 791245504 與許李嚴平剖面重建香檳金摺面鋁板、平滑底裙、鏽銅東中庭凸盒、九排銅釘朱紅正門、瓦當玻璃長廊與南中庭曲面扶欄大樓梯，遠景面數下降 95.5% 並接入[地圖近景](https://zarad0x.github.io/build-hong-kong/?map=palace)。詳見[量測與驗收](../studio/landmarks/palace.md)。
- [力寶中心](http://127.0.0.1:8765/?building=lippo) 按地政總署輪廓與 Paul Rudolph／王歐陽圖則升級藍銀鏡面懸挑雙塔、三層金鐘道飛瀑水池、三環紅色標誌與發光門楣、暖光八角花崗石大堂坐凳及成片辦公室夜景，接入[地圖近景](https://zarad0x.github.io/build-hong-kong/?map=lippo)。詳見[量測與驗收](../studio/landmarks/lippo.md)。
- [香港摩天輪](http://127.0.0.1:8765/?building=wheel) 按 OSM 323202868 與海濱事務委員會圖則升級三層地圖精度，保留 21 組全輻條桁架、亮漆朱紅與反光水藍窗吊艙、紅底白字發光 AIA 輪軸、經典旋轉木馬與中環九、十號公眾碼頭拱頂，接入[地圖近景](https://zarad0x.github.io/build-hong-kong/?map=wheel)。詳見[量測與驗收](../studio/landmarks/wheel.md)。
- [合和中心](http://127.0.0.1:8765/?building=hopewell) 按 OSM 88391069 與業主樓層圖則升級三層地圖精度，補齊地圖近景停車場百葉、深石板藍反光圓塔與斜坡塔冠、皇后大道東 183 號深銅門楣與 HH 銘牌、空氣感山坡林木及三道金光塔冠夜景，保留雙觀景梯與 62 樓旋轉餐廳動畫，接入[地圖近景](https://zarad0x.github.io/build-hong-kong/?map=hopewell)。詳見[量測與驗收](../studio/landmarks/hopewell.md)。

### 尖沙咀海濱

[街區模型](https://zarad0x.github.io/build-hong-kong/?building=tst)與[地圖定位](https://zarad0x.github.io/build-hong-kong/?map=tst)共用天星碼頭、鐘樓、香港文化中心、香港太空館、[香港藝術館](../studio/landmarks/hkmoa.md)、[半島酒店](../studio/landmarks/peninsula.md)、[1881 Heritage](../studio/landmarks/heritage.md)、K11 MUSEA、星光大道、香港麗晶酒店、香港瑰麗酒店和沿岸街道。用地圖左上角的「尖沙咀海濱」進入，或在十一處地標的檢視器中切換。街區另有星光行、港青及行政樓的簡化背景。車輛、行人和燈光為示意。

[街區模型生成器](../src/districts/tsim-sha-tsui.js)使用文化中心經緯度作原點，+X 向東、+Z 向南，局部單位為米。平面參看 [LCSD 場地圖](https://www.hkculturalcentre.gov.hk/en/hkcc/common/images/Maps/HKCC%20Site%20Map_202212.pdf)與 [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)，藝術館外牆參看[發展局介紹](https://www.devb.gov.hk/en/home/my_blog/index_id_373.html)。碼頭以通道標高接廣場，海面在 −2.48 m，下層平台 −1.22 m，上層觀景台 3.96 m。這些是配準用的估值。操作及回歸測試見[驗收說明](../studio/tools/trio/README.md)。

#### [星光大道](https://zarad0x.github.io/build-hong-kong/?building=avenue&view=trellis)

沿藝術館外的海堤伸出，繞過麗晶再轉向維港東段。四組弧形花架由縱肋和橫肋交織，扶欄有手印銘牌，木亭以逐根木條繞過窗口。掌印、銘牌刻字和紀念雕塑為原創示意，沒有逐位複製影星手印、名單及肖像。 [模型記錄](../studio/landmarks/avenue.md)

#### [香港麗晶酒店](https://zarad0x.github.io/build-hong-kong/?building=regent&view=harbour)

以 2023 年重開後的面貌建模。白色窗帶在折角處連續轉向，三層退台可以從海上辨認。背面由棕櫚車道接到紅磚車庭、噴泉和門廊。窗簾開合、燈光、噴泉水線、泳池傢具與機房位置按外觀估計。沒有室內平面。 [模型記錄](../studio/landmarks/regent.md)

#### [香港瑰麗酒店](https://zarad0x.github.io/build-hong-kong/?building=rosewood&view=tower)

重現瑰麗酒店與 K11 ATELIER 共用的塔樓，豎框隨不同高度的退台收窄，冠部有密排百葉。車庭設石柱、簷底燈、橢圓草坪和上層花園。柱距、房內簾幕、車道標高、屋面設備和門廊細節按照片及比例推算。草坪銅雕為抽象示意。 [模型記錄](../studio/landmarks/rosewood.md)

## 怡和大廈

[怡和大廈](https://zarad0x.github.io/build-hong-kong/#jardine)重現 1973 年落成的塔樓現況。四面共 1,748 個圓窗是按官方數字和照片逐個核對的：長邊 12 列、短邊 7 列、46 排，其中由上數第 31 排是百葉機電層。高度取 178.54 米。面板寬度、塔頂斜屋面和基座斜墩的尺寸是按照片估計；西立面和屋頂設備未核實。廣場水池中的銅雕是亨利・摩爾的《對環》（1966），形體按照片近似。行人天橋、巴士站、噴泉和樹木沒有建。依據與對照記錄見[工作筆記](../studio/landmarks/jardine.md)。

## 灣仔中環廣場

[中環廣場](https://zarad0x.github.io/build-hong-kong/#plaza) 的截角塔身、三色幕牆、三腳塔桅和裙樓東北面的噴泉。四道報時光帶用固定顏色示意。機房位置、門廊、花壇及局部有蓋橋的高度為估計。見[製作筆記](../studio/landmarks/plaza.md)。

## 終審法院大樓

[終審法院大樓](https://zarad0x.github.io/build-hong-kong/#cfa) 展示皇后像廣場一側的山花、花崗岩柱廊、穹頂和兩翼瓦頂。正義女神與浮雕屬輪廓重建，未重建室內。見[製作筆記](../studio/landmarks/cfa.md)。

## 交易廣場

[交易廣場](https://zarad0x.github.io/build-hong-kong/#exchange) 包含一、二、三座、富臨閣、平台水景及康樂廣場天橋的一段。採用各自的地圖平面，橋面與平台標高、幕牆分格及花槽位置為估計。見[製作筆記](../studio/landmarks/exchange.md)。

## 中國銀行大廈

[德輔道中舊中行](https://zarad0x.github.io/build-hong-kong/?building=oldbank) 採用 1951 年建成的花崗岩退台外形及近年「私人銀行」門楣。五列窗間板、通花格、三扇門及石獅按照片重建，未核實屋面機房和每一處浮雕。見[製作筆記](../studio/landmarks/oldbank.md)。

## 長江集團中心

[長江集團中心](https://zarad0x.github.io/build-hong-kong/?building=ckcentre) 位於皇后大道中，鋼框玻璃、遮簷、石牆和花槽按竣工後照片製作。長江公園只取主要平台和部分植栽。設備層位置及反射為近似。見[製作筆記](../studio/landmarks/ckcentre.md)。

## 置地廣場

[置地廣場](https://zarad0x.github.io/build-hong-kong/?building=landmark) 以新一輪改建前的外觀為本，包括告羅士打大廈、公爵大廈、約克大廈及兩道跨街天橋。[中庭](https://zarad0x.github.io/build-hong-kong/?building=landmark&view=atrium) 顯示桁架、噴泉、樓座和扶梯，不含完整商舖平面。見[製作筆記](../studio/landmarks/landmark.md)。

## 渣打銀行大廈

[六級退台](https://zarad0x.github.io/build-hong-kong/?building=scb&view=setbacks)沿兩側不同的折線收窄。從[德輔道中](https://zarad0x.github.io/build-hong-kong/?building=scb&view=stairs)看石球、扶手與斜向入口。分段高度依地圖，皇后大道中基座的開間、招牌位置及塔冠比例為估計，未包含室內彩繪玻璃。

## 香港大會堂

[高低座](https://zarad0x.github.io/build-hong-kong/?building=cityhall)以走廊相連，沿愛丁堡廣場可看北面窗格、婚姻登記處大樓梯和[紀念龕](https://zarad0x.github.io/build-hong-kong/?building=cityhall&view=memorial)。展城館和停車場作為周邊體量，沒有重現展覽、室內表演廳或臨時活動。

## 聖約翰座堂

[座堂](https://zarad0x.github.io/build-hong-kong/?building=stjohn)的方塔下有三面開敞的[門廊](https://zarad0x.github.io/build-hong-kong/?building=stjohn&view=porch)。從鋸齒細柱往內看，吊燈下面是菱紋地磚，木門在另一端。[東窗](https://zarad0x.github.io/build-hong-kong/?building=stjohn&view=east)五道長窗上方有分叉石格和圓花。門拱、窗券、東窗石格、角塔與紀念十字架由 Blender 製作，近看地圖和單體都能見到。塔高與細部尺寸按照片推定，彩窗圖像、室內、碑文和附屬樓未完整重現。

## 舊油麻地警署

[舊油麻地警署](https://zarad0x.github.io/build-hong-kong/?building=ymt-police)按廣東道 627 號大院現況重建 1922 年 V 字形愛德華式主樓與西側 1950 年代新翼。[轉角正門](https://zarad0x.github.io/build-hong-kong/?building=ymt-police&view=portico)設凹入式半圓門廊、三角山牆與不鏽鋼「油蔴地警署」門楣；[廣東道](https://zarad0x.github.io/build-hong-kong/?building=ymt-police&view=canton)與[眾坊街](https://zarad0x.github.io/build-hong-kong/?building=ymt-police&view=publicsq)兩翼地舖騎樓全段貫通，並還原北翼東斜瓦、西平頂的屋面分界。半圓門廊簷口、三座角樓的三連窄拱與古典圓柱、四處騎樓端拱、廊內圓拱門框及門廊浮雕警察徽章由 Blender 製作，近看地圖和單體均可見到。各層標高與新翼西面、內院細部按航拍及照片比例推定，不含展館內部展品。見[製作筆記](../studio/landmarks/ymt-police.md)。

## 重慶大廈

[重慶大廈](https://zarad0x.github.io/build-hong-kong/?building=chungking)以彌敦道 36–44 號 2011 年翻新後的現況重建三層 L 形商業基座與五座十七層塔樓（面向彌敦道的 H 形 A 座及後方兩對十字形 B–E 座）。[正門](https://zarad0x.github.io/build-hong-kong/?building=chungking&view=entrance)設六拼板墨綠黑麻石門罩、立體楷書金字、十四盞筒燈與 18 米深地面商場通廊；[重慶站入口](https://zarad0x.github.io/build-hong-kong/?building=chungking&view=cke)保留並列雙扶手電梯、慶方地庫口、全線常設商戶招牌、中央 LED 屏及深挑簷商舖；[北側後巷](https://zarad0x.github.io/build-hong-kong/?building=chungking&view=alley)配置冷氣支架與排風槽。黑麻石門罩、3D 楷書金字與銅框、南北角燈箱桁架、雙扶手電梯、波浪帳篷及後巷冷氣機架由 Blender 製作，近看地圖和單體均可見到。各層實測淨高與東側後巷細部按照片及航拍推定，會更換的 LED 商業廣告與花卉海報採原創佔位圖。見[製作筆記](../studio/landmarks/chungking.md)。

## 油麻地戲院及紅磚屋

[油麻地戲院及紅磚屋](https://zarad0x.github.io/build-hong-kong/?building=ymt-theatre)由三座相連的建築組成：窩打老道 6 號 1930 年的油麻地戲院、上海街 344 號 1895 年的紅磚屋，以及兩者之間的二期新翼。戲院自 2022 年 9 月起關閉擴建，預計 2027 年初重開；模型表現完工後的樣子，不放工地圍板。[正門](https://zarad0x.github.io/build-hong-kong/?building=ymt-theatre&view=front)有弧肩山牆、半圓百葉拱和掛着銅字的玻璃雨篷，[入口](https://zarad0x.github.io/build-hong-kong/?building=ymt-theatre&view=portal)兩旁是刻滿眼睛與捲線的面具柱；[新填地街一面](https://zarad0x.github.io/build-hong-kong/?building=ymt-theatre&view=reclamation)有九根壁柱和鵝頸壁燈，[南端](https://zarad0x.github.io/build-hong-kong/?building=ymt-theatre&view=rear)是玻璃山牆，[屋脊](https://zarad0x.github.io/build-hong-kong/?building=ymt-theatre&view=roofs)有八座氣樓。[二期新翼](https://zarad0x.github.io/build-hong-kong/?building=ymt-theatre&view=newwing)由銀白穿孔板高座和黑色印花玻璃低座組成，按 2026 年 6 月和 9 月的照片製作，低座天台是放滿黑色花槽的露台。[紅磚屋](https://zarad0x.github.io/build-hong-kong/?building=ymt-theatre&view=redbrick)有五拱游廊、麻石過樑和紅瓦頂，[後面](https://zarad0x.github.io/build-hong-kong/?building=ymt-theatre&view=courtyard)是戲院辦事處。另有[夜景](https://zarad0x.github.io/build-hong-kong/?building=ymt-theatre&view=night)。山牆、氣樓、壁燈、磚拱和排水斗由 Blender 製作，面具柱的面譜由照片描繪，近看地圖和單體均可見到。海報經常更換，畫面只用面譜、水袖和海浪等圖案，不畫真人。見[製作筆記](../studio/landmarks/ymt-theatre.md)。

## 中環中心

[中環中心](https://zarad0x.github.io/build-hong-kong/?building=the-center)以 1:1 真實尺度重現皇后大道中 99 號由劉榮廣伍振民建築師事務所（DLN）設計、1998 年落成的 73 層 346 米全鋼結構八角星形摩天大樓。[皇后大道中主入口](https://zarad0x.github.io/build-hong-kong/?building=the-center&view=podium)與[懸挑倒錐幕牆](https://zarad0x.github.io/build-hong-kong/?building=the-center&view=corbel)呈現 12 支不鏽鋼巨柱、八組 K 形斜撐、點支拉索玻璃大堂與四向 45° 懸挑倒金字塔；[廣場水池與銅牛](https://zarad0x.github.io/build-hong-kong/?building=the-center&view=plaza)、[長發花園玻璃廳](https://zarad0x.github.io/build-hong-kong/?building=the-center&view=garden)與[階梯塔冠與塔尖](https://zarad0x.github.io/build-hong-kong/?building=the-center&view=crown)涵蓋梁巨廷 2012 年《雙牛》銅雕、296° 圓形拉索玻璃廳、54 米鋼構塔尖及[夜間霓虹燈帶](https://zarad0x.github.io/build-hong-kong/?building=the-center&view=night)。鋼構格構塔尖、45° 懸挑倒金字塔底錐、基座 K 形斜撐、梁巨廷《雙牛》鑄銅雕塑及圓形拉索玻璃廳結構單元（共 42 件實例）由 Blender 製作，近看地圖和單體均可見到。屋頂凹坑細部機電與德輔道中北段低層按航拍與對稱推算，不含地庫內部。見[製作筆記](../studio/landmarks/the-center.md)。

## 文武廟

[文武廟](https://zarad0x.github.io/build-hong-kong/?building=man-mo-temple)按 2011–2025 年常設保育面貌重現上環荷李活道 124–130 號與樓梯街交界的 1847–1862 年法定古蹟廟宇組群（文武廟、列聖宮、公所及後接善德宮）。[文武廟門廊與石獅](https://zarad0x.github.io/build-hong-kong/?building=man-mo-temple&view=portal)與[綠瓦屋頂與石灣脊](https://zarad0x.github.io/build-hong-kong/?building=man-mo-temple&view=roofs)還原青磚綠琉璃瓦殿宇、石灣陶塑博古花脊、鑊耳山牆、階梯花崗岩前坪與紅磚化寶亭；[天井塔香與香爐](https://zarad0x.github.io/build-hong-kong/?building=man-mo-temple&view=courtyard)與[樓梯街與善德宮](https://zarad0x.github.io/build-hong-kong/?building=man-mo-temple&view=ladder)展現 24 盞懸掛螺旋塔香、獅耳銅香爐、步月／履中巷額與樓梯街石級。石灣博古花脊、廣式鑊耳山牆、門柱綠琉璃瓦帽、花崗岩守門石獅、懸掛巨型盤香、三足獅耳銅香爐及白色獅子雀替（共 48 件實例）由 Blender 製作，近看地圖和單體均可見到。各殿屋脊與地坪確切施工標高依多組照片疊圖校準，南面後牆高窗及列聖宮／公所內部神壇按傳統形制推定。見[製作筆記](../studio/landmarks/man-mo-temple.md)。

## 恒基兆業大廈

[恒基兆業大廈](https://zarad0x.github.io/build-hong-kong/?building=the-henderson)按 2025 年春夏的樣子重現美利道 2 號、由札哈·哈蒂建築事務所設計的 36 層曲面玻璃大樓。[落客處](https://zarad0x.github.io/build-hong-kong/?building=the-henderson&view=podium)有鏡面鋼天花和綠金色大堂，[東北入口](https://zarad0x.github.io/build-hong-kong/?building=the-henderson&view=north)的行人廊與門形支座是同一塊鋼殼；[三樓大堂](https://zarad0x.github.io/build-hong-kong/?building=the-henderson&view=lobby)放着 Jeff Koons《氣球天鵝（紅色）》，[琳寶徑花園](https://zarad0x.github.io/build-hong-kong/?building=the-henderson&view=garden)立有 Ned Kahn《呼吸之樹》。位置依地圖輪廓和航拍，細部按十八張有日期的照片逐張對照；氣球天鵝由 Blender 製作。總高按照片比例取街面以上約 185 米，發展商公佈的是 190 米。屋頂設備、東北門廳背面和大堂深處屬推定，不含地庫和辦公樓層裝修。見[製作筆記](../studio/landmarks/the-henderson.md)。

## 香港美利酒店

[香港美利酒店](https://zarad0x.github.io/build-hong-kong/?building=the-murray)重現中環紅棉路 22 號由工務司署 Ron Phillips 建於 1969 年、2018 年經福斯特建築事務所（Foster + Partners）活化為豪華酒店的前政府總部美利大廈。[拱廊與前庭](https://zarad0x.github.io/build-hong-kong/?building=the-murray&view=arches)與[古樹節果決明](https://zarad0x.github.io/build-hong-kong/?building=the-murray&view=tree)呈現 22 道高拱、平台下的落客區，以及四月花期的節果決明古樹；[斜向深凹方窗](https://zarad0x.github.io/build-hong-kong/?building=the-murray&view=facade)及[天台 Popinjays](https://zarad0x.github.io/build-hong-kong/?building=the-murray&view=rooftop)還原立面 880 扇 45° 斜向深凹防曬方窗與頂層玻璃銅框天台餐廳。拱廊單元、內凹尖拱轉角、長短兩面的斜向窗格及天台 Popinjays 屋頂（共 907 件）由 Blender 製作，近看地圖和單體均可見到。花園道和紅棉路的斜坡只在單體檢視鋪設，地圖保持平地。客房和大堂只做到隔着玻璃看得見的深度。見[製作筆記](../studio/landmarks/the-murray.md)。

## 中環天星碼頭

[中環天星碼頭](https://zarad0x.github.io/build-hong-kong/?building=central-ferry)重現民光街 11 號 2006 年啟用的中環七號、八號碼頭與兩者之間的鐘樓大樓；八號碼頭自 2013 年起為香港海事博物館。[鐘樓](https://zarad0x.github.io/build-hong-kong/?building=central-ferry&view=clock)四面鐘依香港時間行走，牆面分格、齒飾、紅字與玻璃雨棚按 2008 及 2014 年照片。[七號碼頭與小輪](https://zarad0x.github.io/build-hong-kong/?building=central-ferry&view=pier7)有星飾橫樑、按 2026 年照片做的下層候船處、紅色登船斜橋、泊位閘架、帶蠔殼的黑木樁，以及雙頭小輪「日星」；橋頂平台有盆栽和收起的太陽傘；[八號碼頭](https://zarad0x.github.io/build-hong-kong/?building=central-ferry&view=pier8)東面按 2023 年、西面按 2014 年照片。[候船大堂](https://zarad0x.github.io/build-hong-kong/?building=central-ferry&view=concourse)地上是環形鐘面拼花。長廊的人字紅磚、花崗石座塊、圓柏、滿鋪的地被和王棕都可走近看。鐘樓頂、船體和柱礎由 Blender 製作。廣告從略，走廊只寫照片讀得到的店名，舖內與候船室深處的陳設為簡化推定。見[製作筆記](../studio/landmarks/central-ferry.md)。

## 益昌大廈（怪獸大廈）

[益昌大廈](https://zarad0x.github.io/build-hong-kong/?building=monster-bldg)按 2018–2024 年實景重現鰂魚涌英皇道 1026–1056 號 1972 年落成的 E 形五座十九層連體商住大廈群（海景樓、海山樓、福昌樓、益昌大廈、益發大廈）。[中庭仰望](https://zarad0x.github.io/build-hong-kong/?building=monster-bldg&view=courtyard)與[益昌平台中庭](https://zarad0x.github.io/build-hong-kong/?building=monster-bldg&view=podium)展現兩道深邃 U 形彩色凸窗峽谷、架高薄荷綠四坡頂混凝土通風井平台、入庭階梯及綠色商舖斜簷篷；[英皇道正立面](https://zarad0x.github.io/build-hong-kong/?building=monster-bldg&view=kingsrd)、[東匯坊轉角](https://zarad0x.github.io/build-hong-kong/?building=monster-bldg&view=corner)及[中庭萬家燈火](https://zarad0x.github.io/build-hong-kong/?building=monster-bldg&view=night)呈現弧形街舖基座與密集萬家燈火。凸窗鐵皮簷篷／窗花／冷氣／晾衫組件、東匯坊轉角立體招牌、中庭波浪斜簷篷、通風井平台、入庭階梯扶手及天台圓筒水箱（共 684 件實例）由 Blender 製作，近看地圖和單體均可見到。各層淨高、海山樓西側低層細節及住戶冷氣窗簾採照片反推與代表性取樣。見[製作筆記](../studio/landmarks/monster-bldg.md)。

## 香港仔避風塘

[香港仔避風塘](https://zarad0x.github.io/build-hong-kong/?building=aberdeen-shelter)按 2015–2026 年現況重現長約 276 米的香港仔海濱公園與避風塘核心岸段（1992 年啟用、2013–2015 年景觀改善）。[街渡與舢舨浮躉](https://zarad0x.github.io/build-hong-kong/?building=aberdeen-shelter&view=pontoons)與[大帆船觀景台](https://zarad0x.github.io/build-hong-kong/?building=aberdeen-shelter&view=deck)呈現西端魚類批發市場東翼拍賣大棚、鴨脷洲街渡與觀光舢舨浮躉、斜角花崗岩海堤、暖木板廣場及中式帆船木桅觀景台；[青銅漁民與梯級](https://zarad0x.github.io/build-hong-kong/?building=aberdeen-shelter&view=fisherman)、[象棋亭與長廊](https://zarad0x.github.io/build-hong-kong/?building=aberdeen-shelter&view=chess)與[漁船與木製街渡](https://zarad0x.github.io/build-hong-kong/?building=aberdeen-shelter&view=fleet)涵蓋漁船涼亭、青銅斗笠漁民雕塑、老榕與海濱喬木花槽、翠華渡輪碼頭，以及帶水線舊痕、索具、網具、膠箱、水桶與輪胎護舷的紅架拖網漁船、彩色篷布舢舨、木製街渡與住家艇。木製拖網漁船船體、觀光舢舨與街渡船體、漁船造型弧頂涼亭、大帆船木桅雕塑及青銅斗笠漁民雕塑（共 37 件實例）由 Blender 製作並展開 UV，近看地圖和單體均可見到。洗手間與浮躉內艙以外殼近似，象棋亭細字與浮雕牆採程序紋理近似，批發市場西側留待底圖承接。見[製作筆記](../studio/landmarks/aberdeen-shelter.md)。

## 朗豪坊

[朗豪坊](https://zarad0x.github.io/build-hong-kong/?building=langham-place)按 2016–2025 年現況重現旺角亞皆老街 8 號及上海街 555–557 號由美國捷得（Jerde）與王歐陽（香港）設計、2004 年落成的三合一綜合巨構。[亞皆老街正門](https://zarad0x.github.io/build-hong-kong/?building=langham-place&view=argyle)與[玻璃天幕塔頂](https://zarad0x.github.io/build-hong-kong/?building=langham-place&view=crown)展現 255.1 米 59 層多柱束鏡面玻璃辦公大樓、V 形斜撐退縮帶、斜升發光玻璃圓頂及正門 Larry Bell 九米半銅雕《快樂人》；[商場玻璃中庭](https://zarad0x.github.io/build-hong-kong/?building=langham-place&view=atrium)、[上海街雙天橋](https://zarad0x.github.io/build-hong-kong/?building=langham-place&view=skybridge)及[康得思酒店](https://zarad0x.github.io/build-hong-kong/?building=langham-place&view=cordis)涵蓋 15 層弧形銀頂購物商場、跨上海街雙座玻璃天橋與 42 層香港康得思酒店。辦公大樓百葉塔冠、《快樂人》九米半銅雕、康得思橢圓天幕與小圓頂、雙天橋鋼門架、休憩處旋轉樓梯及立體「LP」標誌（共 34 件實例）由 Blender 製作，近看地圖和單體均可見到。各層確切淨高、山東街背側高層窗格與小巴總站內部依照片與航拍比例推定。見[製作筆記](../studio/landmarks/langham-place.md)。

## 九龍清真寺暨伊斯蘭中心

[九龍清真寺暨伊斯蘭中心](https://zarad0x.github.io/build-hong-kong/?building=kowloon-mosque)在尖沙咀彌敦道 105 號，1984 年落成，建築師是 I. M. Kadri。[彌敦道正面](https://zarad0x.github.io/build-hong-kong/?building=kowloon-mosque&view=nathan)有十五個尖拱，窗花的花紋和厚度按近照重做，雲石板有石紋、板縫和簷口下的水漬；[入口](https://zarad0x.github.io/build-hong-kong/?building=kowloon-mosque&view=entrance)退入底層，由兩段石級夾着花槽通上去，橫帶上的阿拉伯文由照片逐筆描出。[圓頂](https://zarad0x.github.io/build-hong-kong/?building=kowloon-mosque&view=dome)、[宣禮塔](https://zarad0x.github.io/build-hong-kong/?building=kowloon-mosque&view=minaret)、尖拱線腳、齒牆和鐵花閘由 Blender 製作。北面有[九龍公園樓梯](https://zarad0x.github.io/build-hong-kong/?building=kowloon-mosque&view=park)和梯級上的荷塘壁畫，南面有機房、紅磚花槽和扇葉葵；獨立觀看時，門前還有彌敦道中央的狐尾椰子。西面沒有貼牆照片，按其餘三面推定。見[製作筆記](../studio/landmarks/kowloon-mosque.md)。

## 雷生春

[雷生春](https://zarad0x.github.io/build-hong-kong/?building=lui-seng-chun)是旺角荔枝角道 119 號的四層騎樓唐樓，W. H. Bourne 設計，1931 年落成，2012 年活化為香港浸會大學中醫藥學院－雷生春堂，2022 年列為法定古蹟。模型按 2020 至 2023 年的照片重現。[弧形轉角](https://zarad0x.github.io/build-hong-kong/?building=lui-seng-chun&view=prow)有八根花崗石柱托起的迴廊、弧形門楣和「春生雷」山牆；[荔枝角道地下](https://zarad0x.github.io/build-hong-kong/?building=lui-seng-chun&view=shopfront)依次是白色櫥窗、玻璃門涼茶舖和 1931 年的木板趟門；[塘尾道一面](https://zarad0x.github.io/build-hong-kong/?building=lui-seng-chun&view=tongmi)看到後方露台、鋼樓梯和小院；[天台](https://zarad0x.github.io/build-hong-kong/?building=lui-seng-chun&view=rooftop)是藥圃。欄杆柱、門楣、兩面山牆、字、兩種柱頭、托臂、銅茶鼎、門內木雕和院內銅像由 Blender 製作，近看地圖和單體均可見到。各層高度由照片量得；樓梯走法、舖內家具尺寸和背景樓的窗屬推定。見[製作筆記](../studio/landmarks/lui-seng-chun.md)。

## 恒生銀行總行大廈

在[地圖上查看](https://zarad0x.github.io/build-hong-kong/?building=hang-seng)。重現 2025 年基座翻新完成後的樣子，連同門前一段德輔道中：電車路軌與架空線、巴士站、斑馬線、黃格，以及四條行人天橋。

塔身的平面、高度和層數取自街道圖，每面開間、層高和招牌由 2010 至 2026 年的照片數出。基座的高度沒有公開圖則，是用 2021 年和 2025 年兩張正面照片一起反算，再以設計方的完工照核對，誤差約半米；前後深度的誤差可達兩米。

東面轉角的弧形屏幕播放的內容會更換，這裏放原創圖案。恒生指數板的數字取自 2025 年 6 月 30 日的照片。平台上 ∞ 形雕塑的作者和名稱未能查到。塔樓東西兩面的上段、天台設備和平台後半部沒有近照。兩旁的樓宇尚未建模。

## 海運大廈

在[地圖上查看](https://zarad0x.github.io/build-hong-kong/?building=ocean-terminal)。重現 2024 年前後的樣子：1966 年啟用的碼頭大樓、2017 年完成的西端擴建、螺旋車道、正門廣場，以及通往天星碼頭的雨棚步道。

平面取自街道圖。南立面的柱網和高度由一張 2017 年的照片反算，每個開間 7.78 米，誤差約 0.3 米。擴建部分的樓面和退台取自設計方公開的剖面圖。三座登船橋沿軌道移動，這裏停在 2017 年 11 月的位置。

屏幕上的內容會更換，這裏放原創圖案。北立面沒有近照，按南面的柱網推定；桌椅、遮陽傘和停車格的位置是估計。碼頭上的郵輪、車輛和短期展品不包括在內。

## 國際金融中心一期

在[地圖上查看](https://zarad0x.github.io/build-hong-kong/?building=ifc-one)。重現塔樓、腳下的圓形石座和上面的玻璃大堂，外觀以 2008 至 2018 年的照片為準。

平面和每一級退台的高度取自街道圖，總高 210 米與[高層建築資料庫](https://www.skyscrapercenter.com/building/wd/1470)一致。幕牆的橫檔、豎框、三處深色百葉和塔頂的彎鰭按照片數出來。[2018 年的照片](https://commons.wikimedia.org/wiki/File:IFC_One_after_Typhoon_Mangkhut.jpg)看得到石座的雙凹線、兩個窗口、轉角外凸的玻璃和每面兩條圓柱。

石座高 22.5 米、塔底離地 31.5 米是由照片比例量得，屬估計。照片只看到石座的西北一邊，另外三邊有沒有開口未能核實，沒有加上。大堂內只做了雲石地面、米色核心牆和天花燈帶。

## 國際金融中心商場

在[地圖上查看](https://zarad0x.github.io/build-hong-kong/?building=ifc-mall)。重現夾着民祥街的兩座長樓、兩端的玻璃天橋和海旁的天台花園，外觀以 2008 至 2020 年的照片為準。

平面取自街道圖。波浪形車站屋頂、玻璃天橋、的士站的鋁百葉簷篷、港景街正門、綠玻璃梯間和三個採光盒都按有日期的照片做。石牆照[2010 年近照](https://commons.wikimedia.org/wiki/File:HK_Airport_Express_MTR_%E9%A6%99%E6%B8%AF%E7%AB%99_Hong_Kong_Station_%E6%B8%AF%E6%99%AF%E8%A1%97_Harbour_View_Street.jpg)分成錯縫的灰色花崗岩，縫下有雨水痕。

各部分的高度由照片比例量得，沒有公開圖則。天台花園確實存在，但草坪和樹的準確位置是估計。金融街一側和幾個屋頂沒有照片，只做了簡單的面。店舖招牌和海報會更換，沒有做。

## 香港四季酒店 · 四季匯

在[地圖上查看](https://zarad0x.github.io/build-hong-kong/?building=four-seasons)。重現兩座弧形塔樓和它們共用的基座，外觀以 2008 至 2017 年的照片為準。

平面和高度取自街道圖：酒店 165 米、45 層，四季匯 205 米、55 層，玻璃頂到 214 米。[高層建築資料庫](https://www.skyscrapercenter.com/building/wd/3022)把酒店記為 42 層，相信是點算方法不同。每格幕牆的闊窄窗和實板、圓豎條、塔頂百葉、酒店名字、四季匯深縫裏的白色橫樑，以及基座的八個窗格、深色直條、玻璃中庭和帶圓線條的弧形白牆，都按照片做。

幕牆一格闊 6.5 米、層高 3.3 米和基座四層的高度是估計，沒有公開圖則。城市一側基座的凹凸比照片簡單，酒店大門和泳池平台沒有足夠照片，沒有做。

## 中環一至六號碼頭

在[地圖上查看](https://zarad0x.github.io/build-hong-kong/?building=central-piers)。重現政府碼頭和往馬灣、愉景灣、南丫島、長洲、坪洲、梅窩的五座渡輪碼頭，連同它們後面的有蓋行人道、通往國金的橋頭平台和海濱的樹。七、八號碼頭是另一個地標。

平面取自街道圖。[2010 年的一張俯瞰照片](https://commons.wikimedia.org/wiki/File:Central_Piers_Overview_2010.jpg)拍到了全部六座，用已知角點反算出相機後，開間、屋頂構件、有蓋行人道和樹的位置都由照片量出：四至六號碼頭約準到一米，西邊三座約三至六米。外牆、招牌和鋼柱顏色按 2007 至 2026 年的近照。

高度是由照片比例推算，沒有公開圖則。政府碼頭只有東南面的遠照，西面和入口沒有核實。五號碼頭屋頂的顏色、三號碼頭屋頂花園的形狀以 2010 年為準，現況可能不同。

五艘渡輪停在照片拍到它們的泊位：二號碼頭的海永（2019）、三號的愉景灣 3 號（2026）、四號的海鈴（2026）、五號的新飛（2024）和新輝拾壹（2022）。它們不是同一天拍到的。船殼按照片的比例製作，營辦商標誌不畫。入口的店面按 2023 至 2026 年的照片逐座佈置，店名、廣告和公司標誌留空，海報是原創的佔位圖。

## 中環核心區

[街區聯覽](https://zarad0x.github.io/build-hong-kong/?building=central) 把交易廣場、怡和大廈、國金二期、文華東方、終審法院、滙豐總行、中銀大廈、中國銀行大廈、長江集團中心、置地廣場、渣打銀行大廈、香港大會堂、聖約翰座堂、太子大廈、歷山大廈、遮打大廈、環球大廈、畢打行、會德豐大廈、中建大廈及華人行置於同一街道平面，可由機位列往返各單體。

[皇后像廣場](https://zarad0x.github.io/build-hong-kong/?building=central&view=square) 有水池、涼亭、Mario Raggi 的《昃臣爵士銅像》簡化造型和北段和平紀念碑。地圖拉近法院亦可見廣場。[畢打街](https://zarad0x.github.io/build-hong-kong/?building=central&view=bridges) 可見兩道接往歷山大廈的廊橋。只重建部分街面、電車軌道、車站和行人連接，並非實時施工或通行資料。見[街區筆記](../studio/landmarks/central.md)。

[渣打與滙豐](https://zarad0x.github.io/build-hong-kong/?building=central&view=chartered)由電車路望向兩個入口。[愛丁堡廣場](https://zarad0x.github.io/build-hong-kong/?building=central&view=edinburgh)連同天星碼頭停車場，保留拆卸前的街景。[炮台里](https://zarad0x.github.io/build-hong-kong/?building=central&view=battery)一帶補上花園道和律政中心主座、東座的街牆，地勢仍為平面。

## 畢打街與遮打道

從[四廈聯覽](https://zarad0x.github.io/build-hong-kong/?building=central&view=pedder)可切換到[雪廠街的橋底](https://zarad0x.github.io/build-hong-kong/?building=central&view=arcade)、[中環站 E 口](https://zarad0x.github.io/build-hong-kong/?building=central&view=station)和[環球大廈的轉角](https://zarad0x.github.io/build-hong-kong/?building=central&view=corner)。沿用置地廣場翻新前的主要街道關係，店面取自不同年份。電車與的士是靜態比例參照。橋面高度、機房、商場內部可見部分和街景擺設依照片推定。

- [太子大廈](https://zarad0x.github.io/build-hong-kong/?building=prince&view=street)　用淺色斜口窗框、窗內橫檔及局部簾片分開前後兩排窗。東北角的黑白石面、另一角的銅色格柵和北面接往文華東方的橋頭各自落位。
- [歷山大廈](https://zarad0x.github.io/build-hong-kong/?building=alexandra&view=entrance)　窄面兩組、長面三組帶窗。白色翼柱沿十字形平面轉折。南角挑高門面朝向電車彎道，另一側有金色格幕與中環站 H 口。
- [遮打大廈](https://zarad0x.github.io/build-hong-kong/?building=chater&view=roof)　曲面玻璃分層收口，北面突出玻璃屏與百葉。沿遮打道的石牆下方留出一排矮櫥窗。
- [環球大廈](https://zarad0x.github.io/build-hong-kong/?building=worldwide&view=street)　兩個相交的方形塔體有高差，深色橫帶在圓角延續。辦公門楣帶黃色雙語字，轉角雙屏採用原創圖案。約 107 米含機房，屬模型估值。

## 畢打街南段與皇后大道中

從[畢打行門前](https://zarad0x.github.io/build-hong-kong/?building=central&view=arches)看三拱與兩側門廊。沿街有[會德豐大廈外的巴士站](https://zarad0x.github.io/build-hong-kong/?building=central&view=stop)和[候車隊伍](https://zarad0x.github.io/build-hong-kong/?building=central&view=queue)。[跨街天橋](https://zarad0x.github.io/build-hong-kong/?building=central&view=crossing)連到中匯大廈的局部基座。街景綜合不同年份，車輛與行人靜置，站牌不提供出行資訊。

- [畢打行](https://zarad0x.github.io/build-hong-kong/?building=pedder&view=detail)　窄端的三拱通往內層門廊，側巷另有入口。沿立體樓名往上看橢圓卷托、掌葉帶、石柱與三角楣。兩層有吊燈，門楣和樓上欄杆有卷鐵花。
- [會德豐大廈](https://zarad0x.github.io/build-hong-kong/?building=wheelock&view=entrance)　立面的銀肋與層間板分開建模。畢打街入口的兩道扶梯夾著石階，基座另有銀行櫥窗和中環站出入口。
- [中建大廈](https://zarad0x.github.io/build-hong-kong/?building=centralbuilding&view=detail)　青綠色拱篷沿著兩個街面折回去。斜角商店用金屬直條包面。從皇后大道中一側看長面入口和西橋。
- [華人行](https://zarad0x.github.io/build-hong-kong/?building=chinabuilding&view=entrance)　兩個街面分別用直框和橫帶。黑石門廊內分兩行頂燈，畢打街面有通往首層的扶梯。屏幕用原創的山形圖案。
