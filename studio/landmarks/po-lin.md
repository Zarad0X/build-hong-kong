# po-lin · 工作筆記

## 範圍

香港大嶼山昂坪**寶蓮禪寺（Po Lin Monastery）**中軸宮殿式佛寺建築群（主殿坐標 `113.907887, 22.2555017`，朝向 `86.95°`，主立面 `+Z` 朝西 267° 望向昂坪廣場與天壇大佛）。重現 2014 年萬佛寶殿落成後至 2023 年實景格局：由西至東依中軸包括四柱三間沖天式石牌坊（山門牌坊）、祈福廣場香爐與七寶蓮池、韋馱殿（下層拱門通道）、中庭銅寶鼎香爐與左右鐘樓（地藏殿）／鼓樓（彌陀殿）、南北廂房（齋堂與紀公紀念堂）、抬升花崗岩台基上的雙重簷大雄寶殿（下層羅漢堂）與石梯法輪柱，以及後方四重簷宋式萬佛寶殿。

鄰界與退讓：天壇大佛地標 `tian` 涵蓋木魚峰、268 級石階、地壇（`tian` 局部 `z <= 229`，通往寶蓮禪寺的石道終點在 `po-lin` 局部 `(27.1, 107.7)`）。本模型範圍限定在 `x ∈ [-47, 50]`、`z ∈ [-52, 79]`，最近角距 `tian` 地形邊界逾 43 米（`tianZ >= 237`），零重疊，並於西面留空逾 270 米予未來昂坪 360。實地山門石牌坊位於地壇東緣（`113.90658, 22.25521`，屬 `tian` 地形內），本模型將牌坊依 1:1 實景比例與形制沿真實中軸行人道（`way/46486829`）前移至祈福廣場入口（`z = 73.5`），避免與 `tian` 地形高差衝突。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 寶蓮禪寺官方建築簡介 | https://www.plm.org.hk/eng/temple.php | 創寺 1906 年、中軸山門—韋馱殿—大雄寶殿（1970 七開間重簷歇山）—萬佛寶殿（2014 五層宋式）佈局 | 官方資料，現況 |
| 大雄寶殿平面輪廓 | https://www.openstreetmap.org/way/46486825 | 主殿中心、朝向 86.95°、26.8 × 12.6 米平面 | © OpenStreetMap contributors，輪廓參考 |
| 萬佛寶殿平面輪廓 | https://www.openstreetmap.org/way/486775882 | 後殿中心 `[0, -33.34]`、34.9 × 30.4 米平面與朝向 87.05° | © OpenStreetMap contributors，輪廓參考 |
| 韋馱殿平面輪廓 | https://www.openstreetmap.org/way/46486833 | 前殿 `[-0.71, 46.36]`、14.8 × 10.4 米平面與穿堂通道 `way/1515769008` | © OpenStreetMap contributors，輪廓參考 |
| 鐘鼓樓與廂房輪廓 | https://www.openstreetmap.org/way/114127061 | 鐘樓 `[23.2, 33.2]`、鼓樓 `way/114127027`、齋堂 `way/46486830`、南廂 `way/114127045` 與七寶蓮池 `way/700634978` | © OpenStreetMap contributors，輪廓參考 |
| 全寺高角度全景（2017） | https://commons.wikimedia.org/wiki/File:Hong_Kong_(2017)_-_234.jpg | 全寺層級關係、萬佛寶殿四重簷宋式輪廓與高度、大雄寶殿、鐘鼓樓及南廂紅磚樓與雙閣頂 | 實景照片，2017-11 |
| 大雄寶殿與庭院香爐實景 | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E6%98%82%E5%9D%AA_Ngong_Ping_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E5%AF%B6%E8%93%AE%E7%A6%AA%E5%AF%BA_Po_Lin_Monastery_%E5%A4%A7%E9%9B%84%E5%AF%B6%E6%AE%BF_Hall_of_Great_Hero_April_2023_Px3_01.jpg | 庭院灰白格紋鋪地、銅寶鼎香爐、花崗岩台基、重簷橙黃瓦、藍底金字「大雄寶殿」匾及後方萬佛寶殿疊影 | 實景照片，2023-04 |
| 大雄寶殿石階與法輪柱 | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E6%98%82%E5%9D%AA_Ngong_Ping_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E5%AF%B6%E8%93%AE%E7%A6%AA%E5%AF%BA_Po_Lin_Monastery_%E5%A4%A7%E9%9B%84%E5%AF%B6%E6%AE%BF_Hall_of_Great_Hero_April_2023_Px3_02.jpg | 梯級中央盆栽與階中香爐、梯腳石獅與雙法輪蓮柱、七開間八根石雕龍柱與斗拱 | 實景照片，2023-04 |
| 大雄寶殿龍柱近照 | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E6%98%82%E5%9D%AA_Ngong_Ping_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E5%AF%B6%E8%93%AE%E7%A6%AA%E5%AF%BA_Po_Lin_Monastery_%E5%A4%A7%E9%9B%84%E5%AF%B6%E6%AE%BF_Hall_of_Great_Hero_%E9%BE%8D%E6%9F%B1_dragon_column_April_2023_Px3_01.jpg | 八角花崗岩盤龍石柱浮雕、八角柱礎及深褐花格木門 | 實景照片，2023-04 |
| 大雄寶殿殿內三寶佛 | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E6%98%82%E5%9D%AA_Ngong_Ping_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E5%AF%B6%E8%93%AE%E7%A6%AA%E5%AF%BA_Po_Lin_Monastery_%E5%A4%A7%E9%9B%84%E5%AF%B6%E6%AE%BF_Hall_of_Great_Hero_April_2023_Px3_12.jpg | 殿內明黃牆面、朱紅梁架、三尊金身佛像、蓮花吊燈與粉紅描金木欄 | 實景照片，2023-04 |
| 韋馱殿立面與牌匾實景 | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E6%98%82%E5%9D%AA_Ngong_Ping_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E5%AF%B6%E8%93%AE%E7%A6%AA%E5%AF%BA_Po_Lin_Monastery_%E9%9F%8B%E9%A6%B1%E6%AE%BF_Welto_Temple_April_2023_Px3_01.jpg | 下層毛石拱門與紅欞半圓窗、上層白石欄杆、粉紅牆紅柱、藍底金字直額「寶蓮禪寺」（筏可題）與單簷橙黃歇山頂 | 實景照片，2023-04 |
| 萬佛寶殿正門與斗拱 | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E6%98%82%E5%9D%AA_Ngong_Ping_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E5%AF%B6%E8%93%AE%E7%A6%AA%E5%AF%BA_Po_Lin_Monastery_%E8%90%AC%E4%BD%9B%E5%AF%B6%E6%AE%BF_Great_Hall_of_Ten_Thousand_Buddhas_April_2023_Px3_05.jpg | 青綠藍紫相間宋式斗拱、垂蓮柱彩繪額枋、盤龍石柱、深紅金字「萬佛殿／佛法金城」額及殿前旗桿 | 實景照片，2023-04 |
| 石牌坊實景 | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E6%98%82%E5%9D%AA_Ngong_Ping_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E5%AF%B6%E8%93%AE%E7%A6%AA%E5%AF%BA_Po_Lin_Monastery_Chinese_Stone_Gate_April_2023_Px3_Di_Tan.jpg | 四柱三間沖天式白灰石牌坊、三座石雕歇山樓頂、正額「寶蓮禪寺」與背額「弘傳不朽」及抱鼓石獅 | 實景照片，2023-04 |
| 地藏殿鐘樓實景 | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E6%98%82%E5%9D%AA_Ngong_Ping_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E5%AF%B6%E8%93%AE%E7%A6%AA%E5%AF%BA_Po_Lin_Monastery_%E5%9C%B0%E8%97%8F%E6%AE%BF_%E9%90%98%E6%A8%93_Bell_Tower_April_2023_Px3_01.jpg | 雙重簷橙黃歇山頂、下層白石台階與紅柱、上層朱紅卍字欄杆及藍底金字「地藏殿」匾 | 實景照片，2023-04 |
| 白石蓮花柱頭近照 | https://commons.wikimedia.org/wiki/File:Baluster_1.JPG | 寶蓮禪寺欄杆特有的八瓣束腰蓮蕾柱頭與蓮瓣托座造型 | 實景照片，2008-07 |
| 寶蓮禪寺庭院導覽圖 | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E6%98%82%E5%9D%AA_Ngong_Ping_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E5%AF%B6%E8%93%AE%E7%A6%AA%E5%AF%BA_Po_Lin_Monastery_map_sign_April_2023_Px3.jpg | 確認全寺 19 處殿堂編號、位置與名稱（牌坊、韋馱殿、大雄寶殿／羅漢堂、萬佛寶殿、鐘鼓樓、七寶蓮池） | 現場導覽圖，2023-04 |

還缺甚麼：萬佛寶殿正東背面（靠林地山坡側）及北廂齋堂北外牆缺乏公開近照，該兩面依全寺高角度全景、前後立面對稱及 OSM 輪廓推估。

## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 主殿中心 `113.907887, 22.2555017`，朝向 `86.95°`，中軸由西向東依次排列牌坊、韋馱殿、大雄寶殿、萬佛寶殿 | 大雄寶殿平面輪廓、萬佛寶殿平面輪廓、韋馱殿平面輪廓、寶蓮禪寺庭院導覽圖 | 符合；石牌坊實地在地壇東緣（`tian` 地形內），為免重疊而沿真實中軸行人道移至祈福廣場口（`z = 73.5`） |
| 大雄寶殿 26.8 × 12.6 米、七開間雙重簷橙黃琉璃歇山頂，建於約 4.1 米高花崗岩羅漢堂台基上 | 大雄寶殿平面輪廓、大雄寶殿與庭院香爐實景、大雄寶殿石階與法輪柱 | 符合，台基高度與主脊高 17.85 米按實景人高與疊圖比例核實 |
| 萬佛寶殿 34.9 × 30.4 米，九開間進深七間，五層四重簷宋式巨閣，高約 33 米（連石台達 38.9 米） | 萬佛寶殿平面輪廓、全寺高角度全景（2017）、萬佛寶殿正門與斗拱 | 符合，還原四層出簷、二三層平坐白石欄杆、青綠藍紫相間宋式斗拱及雙旗桿 |
| 韋馱殿 14.8 × 10.4 米兩層，下層毛石拱門通道貫穿中軸並設左右紅欞半圓窗，上層白石欄杆、粉紅牆紅柱與單簷歇山頂 | 韋馱殿平面輪廓、韋馱殿立面與牌匾實景 | 符合，拱門實心貫通並可見殿內彌勒／韋馱壇龕與香油箱 |
| 庭院左右對稱設雙重簷鐘樓（地藏殿，南）與鼓樓（彌陀殿，北），上層朱紅欄杆；外側為北齋堂與南紀公紀念堂 | 鐘鼓樓與廂房輪廓、地藏殿鐘樓實景、全寺高角度全景（2017） | 符合，南廂還原紅磚立面、白框窗帶與雙端屋頂閣樓 |
| 永久常設牌匾：石牌坊「寶蓮禪寺／弘傳不朽」、韋馱殿直額「寶蓮禪寺」、大雄寶殿藍底金字「大雄寶殿」、萬佛寶殿「萬佛寶殿／佛法金城」、鐘鼓樓「地藏殿／彌陀殿」 | 石牌坊實景、韋馱殿立面與牌匾實景、大雄寶殿與庭院香爐實景、萬佛寶殿正門與斗拱、地藏殿鐘樓實景 | 符合，字序依傳統右至左及直書排布，韋馱殿匾附「筏可」落款 |
| 專屬立體構件：正脊鴟吻龍吻、六角亭頂三足銅香爐、八角石雕盤龍柱、須彌座石獅及八瓣束腰蓮花欄杆柱頭 | 大雄寶殿龍柱近照、大雄寶殿與庭院香爐實景、白石蓮花柱頭近照、全寺高角度全景（2017） | 符合，五類均以 Blender 5.2.6 LTS 建模並於雙近景等量掛載（共 225 件實例） |
| 大雄寶殿前石階中央列植盆栽與階中香爐，階腳設雙石獅與白石三法輪柱，庭院灰白格紋石板與七寶蓮池 | 大雄寶殿石階與法輪柱、大雄寶殿與庭院香爐實景、鐘鼓樓與廂房輪廓 | 符合，大雄寶殿與萬佛寶殿敞開中門直視殿內三寶佛與五方金佛 |

## 專屬構件與工法

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 屋脊鴟吻龍吻 | sculpt | blender | https://commons.wikimedia.org/wiki/File:Hong_Kong_(2017)_-_234.jpg | 龍口吞脊、曲背鋸齒鰭與捲尾屬有機曲面雕塑 | studio/tools/po-lin/chiwen.py | landmarks/po-lin/close/chiwen.js | poLinChiwen | roofs | 核對牌坊及五大殿堂正脊兩端共 16 件，鱗紋依遠中景減面表現 |
| 六角亭頂銅寶鼎香爐 | sculpt | blender | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E6%98%82%E5%9D%AA_Ngong_Ping_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E5%AF%B6%E8%93%AE%E7%A6%AA%E5%AF%BA_Po_Lin_Monastery_%E5%A4%A7%E9%9B%84%E5%AF%B6%E6%AE%BF_Hall_of_Great_Hero_April_2023_Px3_01.jpg | 三獸足、鼓腹雙 S 形捲耳與反宇六角亭頂需迴轉放樣與曲脊 | studio/tools/po-lin/cauldron.py | landmarks/po-lin/close/cauldron.js | poLinCauldron | courtyard | 與 2023 實景疊圖比例吻合，共 4 座（中庭、大殿梯中、韋馱殿前雙爐），爐身細部銘文簡化 |
| 八角石雕盤龍柱 | sculpt | blender | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E6%98%82%E5%9D%AA_Ngong_Ping_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E5%AF%B6%E8%93%AE%E7%A6%AA%E5%AF%BA_Po_Lin_Monastery_%E5%A4%A7%E9%9B%84%E5%AF%B6%E6%AE%BF_Hall_of_Great_Hero_%E9%BE%8D%E6%9F%B1_dragon_column_April_2023_Px3_01.jpg | 螺旋盤柱立體龍身、探出龍首與八角柱礎無法以圓柱代替 | studio/tools/po-lin/dragon_pillar.py | landmarks/po-lin/close/dragon-pillar.js | poLinDragonPillar | main | 核對大雄寶殿前廊 8 柱與萬佛寶殿外廊 20 柱共 28 柱，細部龍鱗雲紋減面表現 |
| 須彌座蹲坐石獅子 | sculpt | blender | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E6%98%82%E5%9D%AA_Ngong_Ping_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E5%AF%B6%E8%93%AE%E7%A6%AA%E5%AF%BA_Po_Lin_Monastery_%E5%A4%A7%E9%9B%84%E5%AF%B6%E6%AE%BF_Hall_of_Great_Hero_April_2023_Px3_02.jpg | 蹲坐獅體、螺旋鬃毛、繡球與捲尾屬立體圓雕 | studio/tools/po-lin/guardian_lion.py | landmarks/po-lin/close/guardian-lion.js | poLinGuardianLion | archway | 核對大殿梯腳 2 尊、韋馱殿門前 2 尊及石牌坊抱鼓石 8 尊共 12 尊 |
| 八瓣束腰蓮花柱頭 | sculpt | blender | https://commons.wikimedia.org/wiki/File:Baluster_1.JPG | 寶蓮欄杆標誌性八瓣瓜稜束腰蓮蕾及瓣狀托萼 | studio/tools/po-lin/lotus_finial.py | landmarks/po-lin/close/lotus-finial.js | poLinLotusFinial | wanfo | 核對大雄寶殿、萬佛寶殿、韋馱殿及鐘鼓樓白石欄杆共 165 件望柱柱頭 |
| 琉璃重簷歇山頂與宋清斗拱 | measured | parametric | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E6%98%82%E5%9D%AA_Ngong_Ping_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E5%AF%B6%E8%93%AE%E7%A6%AA%E5%AF%BA_Po_Lin_Monastery_%E8%90%AC%E4%BD%9B%E5%AF%B6%E6%AE%BF_Great_Hall_of_Ten_Thousand_Buddhas_April_2023_Px3_05.jpg | 按各殿平面與開間參數生成凹曲舉架屋坡、飛簷起翹、分段筒瓦肋與青綠藍紫斗拱 | - | landmarks/po-lin/po-lin.js | - | overview | 各殿重簷層數與舉折比例經 2017 全景與 2023 疊圖核對，斗拱簡化為三層實例 |
| 常設書法牌匾 | graphic | vector | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E6%98%82%E5%9D%AA_Ngong_Ping_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E5%AF%B6%E8%93%AE%E7%A6%AA%E5%AF%BA_Po_Lin_Monastery_%E9%9F%8B%E9%A6%B1%E6%AE%BF_Welto_Temple_April_2023_Px3_01.jpg | 高解析程式繪製藍底／紅木／石刻金字匾額與邊框，還原實地文字與排布 | - | landmarks/po-lin/close/details.js | - | weituo | 還原「寶蓮禪寺」「弘傳不朽」「大雄寶殿」「萬佛寶殿」「佛法金城」「地藏殿」「彌陀殿」，書法字體採宋楷近似 |
| 毛石台基、格紋鋪地與彩繪額枋 | surface | material | https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF_%E9%9B%A2%E5%B3%B6_Islands_District_%E5%A4%A7%E5%B6%BC%E5%B1%B1_Lantau_Island_%E6%98%82%E5%9D%AA_Ngong_Ping_%E5%A4%A7%E8%8C%85%E8%93%AC_Tai_Mao_Pun_%E5%AF%B6%E8%93%AE%E7%A6%AA%E5%AF%BA_Po_Lin_Monastery_%E5%A4%A7%E9%9B%84%E5%AF%B6%E6%AE%BF_Hall_of_Great_Hero_April_2023_Px3_01.jpg | 以 `makeHKFinishes` 米制塊石分縫、金屬反光與程式灰白格紋石板還原表面質感 | - | landmarks/po-lin/po-lin.js | - | main | 紋理按米制校準，局部石刻浮雕與風化分佈採程序模擬 |

## 對照記錄

| 與甚麼比、哪個方向 | 怎麼比的（命令或方法） | 發現的差異 | 處理結果 |
|---|---|---|---|
| 全寺高角度全景（2017），西南西俯視 | `compare po-lin hk2017-234.jpg --bearing 241 --distance 270 --eye 76 --aim 14 --fov 35 --pan 11 --tilt -4 --name overview-2017` | 初版外圍灰石基地過大、四重簷屋面角隅筒瓦肋有直線跨弦；校準鏡頭後萬佛寶殿四重簷、大雄寶殿、鐘樓、韋馱殿及南廂紅磚雙閣樓均與實景相合 | 改用昂坪山林綠地圍邊、分段彎折屋面瓦肋貼合歇山曲坡，並以 `makeHKFinishes` 啟用 `mapExterior` 切換 |
| 大雄寶殿與庭院香爐實景，正西中庭仰視 | `compare po-lin main-01.jpg --bearing 264 --distance 34 --eye 1.7 --aim 7.5 --fov 52 --pan 2 --tilt -10 --name main-front` | 初版羅漢堂下層半圓拱門框誤作水平圓盤突出；中庭鏡頭誤立於韋馱殿屋脊後方被鴟吻遮擋 | 改為垂直貼牆半圓白框拱門並重設 `courtyard` 鏡頭於中庭內；疊圖中庭大香爐、灰白格紋、法輪柱、石階、`大雄寶殿` 匾與後方萬佛寶殿層次吻合 |
| 韋馱殿立面與牌匾實景，正西祈福廣場 | `compare po-lin weituo-01.jpg --bearing 269 --distance 63 --eye 1.7 --aim 5.5 --fov 54 --pan 5 --tilt -2 --name weituo-front` | 初版直額「寶蓮禪寺」頂端被出簷略切、側燈籠穿過柏樹、牌坊額枋鏤空口誤用黑塊 | 下移並外推「寶蓮禪寺」直額避開屋簷、移正燈籠與柏樹並以實體石欞留出牌坊真透空口；疊圖拱門、壇龕、白石欄杆與前爐比例相符 |
| 流動端地圖截圖 `map-phone.png` 與 `map.png` | `npm run inspect -- po-lin` 逐圖目視檢查 | 初版詳情卡遮蓋流動端牌坊與韋馱殿 | 於 `landmark.json` 加入 `pinCoordinates: [113.90730, 22.25525]` 並調為 `focusZoom: 16.75`，桌面與手機均完整露出全寺於詳情卡上方 |

## 交付複核

模型版本 61d1201e09383572d475

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | overview | 全寺高角度全景（2017） | 萬佛寶殿四重簷高度（38.9 米）、大雄寶殿雙重簷、鐘鼓樓與南廂紅磚雙閣樓的層級與比例 | 符合 | 經 241° 高角度疊圖核實各殿軸線與高度比；石牌坊依中軸前移至祈福廣場口以避讓 `tian` 地壇 |
| 入口與動線 | weituo | 韋馱殿立面與牌匾實景 | 下層拱門通道貫通直視彌勒韋馱壇龕、左右紅欞半圓窗、上層直額「寶蓮禪寺」與前爐 | 符合 | 修正直額避開屋簷並調整燈籠與盆柏避讓穿插，拱門經空間抽查驗證貫通 |
| 專屬構件 | main | 大雄寶殿石階與法輪柱 | 前廊 8 根 Blender 盤龍石柱、階腳石獅與雙法輪柱、階中銅爐、白石八瓣蓮花柱頭及正脊鴟吻 | 近似 | 五類 Blender 5.2.6 網格雙近景等量掛載（共 225 實例）；龍柱鱗紋與石獅毛捲依預算減面表現 |
| 側背與屋頂 | roofs | 全寺高角度全景（2017） | 雙重簷及四重簷凹曲歇山頂、深紅山花、分段筒瓦肋、角脊起翹與北齋堂／南紀公紀念堂屋面 | 近似 | 修復屋面角隅筒瓦肋跨弦使全數貼合屋坡，萬佛寶殿東背面與齋堂北牆缺近照而依對稱推估 |
| 材質與街區 | courtyard | 大雄寶殿與庭院香爐實景 | 灰白格紋花崗岩中庭、羅漢堂毛石台基拱門、青綠藍紫斗拱、彩繪額枋、明黃殿內三寶佛與綠林圍邊 | 符合 | 接入 `makeHKFinishes` 米制石縫與金屬光澤並改用自然山林綠地圍邊，石刻細節採程序紋理 |
| 地圖近景 | map-close | 石牌坊實景 | 地圖拉近切換完整近景外觀（696,064 面與單體一致），呈現牌坊鏤空透景、全部匾額與五類 Blender 雕塑 | 符合 | 核對 `map-top` 與 `tian` 地壇淨距逾 43 米零重疊，`map` 與 `map-phone` 詳情卡不遮擋全寺 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 山門石牌坊中跨門洞淨空貫通並越過韋馱殿拱門直達殿內壇龕 | -1.0,2.5,76 | 0,0,-1 | 28.5 | 30.8 |
| 韋馱殿中央拱門貫通無封堵直達殿內彌勒韋馱壇龕 | -0.7,1.6,54 | 0,0,-1 | 6.8 | 8.5 |
| 大雄寶殿中門敞開越過前廊直達殿內三寶佛金像 | 0,6.2,8 | 0,0,-1 | 9.8 | 11.8 |
| 萬佛寶殿中門敞開越過龍柱前廊直達殿內五方金佛 | 0,8.5,-16 | 0,0,-1 | 19.2 | 21.5 |
| 中庭中軸銅寶鼎香爐實體就位 | -0.2,1.4,32 | 0,0,-1 | 3.0 | 4.0 |

## 現況

- 已核對全寺中軸、山門牌坊、韋馱殿、鐘鼓樓、大雄寶殿、萬佛寶殿、南北廂房、屋脊與六向／近景／手機視圖，並與三張 2017／2023 實景照片完成疊圖對照。
- 仍為估計或限制之處：萬佛寶殿正東背面及齋堂北外牆缺公開近景照片；山門石牌坊為零重疊避讓 `tian` 地壇地形而沿真實中軸移置祈福廣場口（`z = 73.5`）；未於實體手機實測（僅以無頭 Edge 手機視窗模擬）。
- 本機檢查結果（Blender 5.2.6 LTS）：
  - `npm run budget -- po-lin`：遠景 `60,286` 三角面、`78` 次繪製、`62 KB` 根腳本（全數遠低於 `200,000 / 150 / 100 KB` 上限）。
  - `npm run hybrid -- po-lin --rebuild`：5 支 Python 腳本全數逐位元一致重建，零 `__pycache__`，遠景零洩漏，地圖近景與單體等量掛載 `poLinChiwen`×16、`poLinCauldron`×4、`poLinDragonPillar`×28、`poLinGuardianLion`×12、`poLinLotusFinial`×165（共 225 件實例）。
  - `npm run thumb -- po-lin`：`src/thumbs/po-lin.png`（小於 300 KB）。
  - `npm run inspect -- po-lin`：`All checks passed.`（懸停與點擊開啟單體通過，地圖近景與單體同為 `696,064` 面 / `199` 網格，零警告）。
  - `npm run studio -- notes po-lin` 與 `checkQuality(po-lin)`（5/5 空間抽查於 `mapExterior` 與 `viewer` 雙通過）皆通過。

## 學到甚麼

- 在 Blender 5.2.6 `bmesh` 中若不使用 `voxel_remesh()`，直接呼叫 `bmesh.ops.create_uvsphere`、`create_cone` 或建立大邊數 n-gon 封蓋會因內部雜湊與三角化順序導致跨次執行位元組差異；改用顯式頂點迴圈放樣（`add_lathe`／`add_sweep`）搭配中心三角形扇封蓋即可確保 `hybrid --rebuild` 100% 逐位元一致。
- 歇山頂屋面筒瓦肋必須在 `t = hip` 歇山折點分段生成，否則單一直線段會從下坡跨弦懸浮於轉角飛簷上方。
- 接入 `window.makeHKFinishes(root, detail)` 與 `hk.finish()` 不僅提供米制塊石分縫與金屬光澤，亦是地圖近景切換 `mapExterior` 的必要旗標。
