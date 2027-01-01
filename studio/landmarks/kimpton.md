# kimpton · 工作筆記

流程見 [AGENTS.md](../../AGENTS.md)。未核實的寫「未核實」，不要填造數字。

## 範圍

金普頓酒店（Kimpton Tsim Sha Tsui Hong Kong），中間道 11 號，2025 年 9 月開業；低層是海員之家（The Mariners）。重現 2026 年 6 月的樣子。包括主樓、石框基座、東北面泳池平台和天台；不包括旁邊的公共樓梯、訊號山花園和尖東站平台。

原點：114.173872, 22.295941，中間道路面（香港主水平基準以上約 4.7 米）。+X 東，+Z 南。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 香港建築師學會年獎「An ICON Reimagined」四張照片 | [HKIA](https://hkia.net/en/awards-gallery/2/hkia-awards/detail/255) | 東南航拍、隔海正面、南面和東面仰望；巴馬丹拿設計 | 2025 年獎，拍攝日不詳；隔海一張喜來登燈牌是蛇年賀年字，約 2025 年 1 至 2 月 |
| 重建後的街道照片 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 石框、玻璃盒、兩個招牌、入口、樓梯、旗杆 | 高 |
| 開業時的南面全高照片 | [2025-11](https://www.cathaypacific.com/cx/en_US/inspiration/hong-kong/kimpton-tsim-sha-tsui-hong-kong.html) | 南面每格的鰭、三道暗縫、頂邊的級；同頁的天台泳池照片見到藍色荷葉邊太陽傘、草傘、躺椅和紅毛巾 | 高；酒店提供的宣傳照；照片修正過透視，直橫比例不同，只用來數和比 |
| 尖東站 K 出口的街道照片 | [2025-07-08](https://commons.wikimedia.org/wiki/File:East_Tsim_Sha_Tsui_Station_Exit_K_2025_07_part2.jpg) | 石框頂的植物；東南角的矮牆是同一種淺灰花崗石，頂高約 6.6 米；招牌當時仍是白底黑字 | 高；機位解出來和照片的定位差 19 米，只用來定牆的高度和材料 |
| 高層建築資料庫 | [CTBUH](https://www.skyscrapercenter.com/building/kimpton-hong-kong/41036) | 175 米、地上 43 層、495 間客房、全混凝土 | 中高 |
| 施工期西面 | [2023-03-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E4%B8%AD%E9%96%93%E9%81%93_Middle_Road_%E6%B5%B7%E5%93%A1%E4%B9%8B%E5%AE%B6_Mariner%27s_Club_%E5%BB%BA%E7%AF%89%E9%87%8D%E5%BB%BA%E5%9C%B0%E7%9B%A4_rebuilding_construction_site_%E7%81%AB%E7%81%BD%E4%B9%8B%E5%BE%8C_after_fire_March_2023_Px3_03.jpg)、[2023-03-06](https://commons.wikimedia.org/wiki/File:Rebuild_Mariners%27_Club,Tsim_Sha_Tsui_after_conflagation_06-03-2023(9).jpg) | 平面分兩條翼；北翼西面是實牆，轉角圓；中間凹入 | 完工前，只用來定體量 |
| 地圖輪廓 | [OpenStreetMap](https://www.openstreetmap.org/way/1430321985) | 平面的範圍；標 50 層，沒有高度 | 中 |
| 衛星圖 | [Esri World Imagery Wayback](https://livingatlas.arcgis.com/wayback/) | 屋頂平面、天台機房、西面 | 拍攝日未查到；已扣除樓頂傾斜 |
| 海員之家的說明 | [Mission to Seafarers](https://www.missiontoseafarers.org/) | 低十層是海員之家，有客房、教堂、健身室和泳池 | 中 |
| 酒店介紹 | [2026-05](https://www.esquiresg.com/?p=47996) | V 形像帆；酒店用 11 至 50 樓的編號；同頁門口照片讀得出的士牌矮牆向車道一面的四行字「KIMPTON」「TSIM SHA TSUI」「HONG KONG」「香港尖沙咀金普頓酒店」 | 高；照片由酒店提供，檔案日期 2025-09，2026-05-08 刊出；行數和長短與 2026-06 街道照片的四行銅字相同 |

量度：航拍機位用十一個已知高度的鄰樓牆角解出（誤差約 0.5 至 2 米）；南面仰望機位用十二個牆角解出，除一點外誤差 5 像素內；街道照片用六個牆角解出，誤差 7 像素內。官方三維模型仍未收錄這座樓。

還缺甚麼：完工後的北端和西面近照；西面往緬甸臺的車路；石框最東一格的正面（照片被樹遮住）；衛星圖日期。

## 特徵表

動手前寫好，`npm run plan -- kimpton` 檢查。★ 是只有這裏才有的。

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 逐格踏出的轉角形平面 | 南翼闊 41 米、西端只深約 7 米；北翼到 z −26.1。上段南面四級，每級 1.2 米；東面九格，每格 3.8 米、退 1.4 米。位置約準至 1.5 米。這就是文章說的 V 形 | [HKIA（2025 年獎，拍攝日不詳）](https://hkia.net/en/awards-gallery/2/hkia-awards/detail/255)、[2026-06](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg)、[2023-03](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E4%B8%AD%E9%96%93%E9%81%93_Middle_Road_%E6%B5%B7%E5%93%A1%E4%B9%8B%E5%AE%B6_Mariner%27s_Club_%E5%BB%BA%E7%AF%89%E9%87%8D%E5%BB%BA%E5%9C%B0%E7%9B%A4_rebuilding_construction_site_%E7%81%AB%E7%81%BD%E4%B9%8B%E5%BE%8C_after_fire_March_2023_Px3_03.jpg) | 量度 | `kimpton.js` 的 `shell` | 符合 |
| ★ 白鰭像帆一樣逐級升高 | 南面八格外層，由西到東五個高度，各差一層：136.65、140.1（兩格）、143.55（兩格）、147（兩格）、150.45 米；照片裏像七級，是因為每格向前踏 1.2 至 1.4 米的透視，空中花園的底線有同樣的錯位。白色頂邊；每格左邊一對直鰭，相距約 1 米；東角約 4 米是平玻璃。東面鰭頂 157.35（三格）、153.9（兩格）、150.45（兩格）米（±2 米） | [2025-11](https://www.cathaypacific.com/cx/en_US/inspiration/hong-kong/kimpton-tsim-sha-tsui-hong-kong.html)、[HKIA（2025 年獎，拍攝日不詳）](https://hkia.net/en/awards-gallery/2/hkia-awards/detail/255) | 量度 | `bays`、`caps` | 近似：鰭面闊約 0.23 米、中間一道深縫、每層一個接口，由南面仰望照片量出；深約 0.1 至 0.15 米，模型做 0.18 米。隔海看是連續的線，仍比照片細而暗 |
| ★ 三道橫向暗縫 | 空中花園高 37.8 至 41.3 米，露出混凝土柱；中間一道 62.9 至 64.5 米；上面一道 134.9 至 135.9 米。由 x −13.5 到 12，東角不斷開；轉到東面，東面一段較不準 | [2025-11](https://www.cathaypacific.com/cx/en_US/inspiration/hong-kong/kimpton-tsim-sha-tsui-hong-kong.html) | 量度 | `SLOTS` | 近似：東面一段只準到約 2 米 |
| ★ 圓頭的天台機房 | 深色玻璃，闊約 9.6 米，南端半圓，頂 175 米，下面收入、露出高約 3.5 米的一層；旁邊是灰色核心牆，西南角圓 | [HKIA（2025 年獎，拍攝日不詳）](https://hkia.net/en/awards-gallery/2/hkia-awards/detail/255)、[2025-11](https://www.cathaypacific.com/cx/en_US/inspiration/hong-kong/kimpton-tsim-sha-tsui-hong-kong.html) | 量度 | `drumRing`、`core` | 符合 |
| 東面的玻璃圓筒 | 半徑約 3.75 米，高 41.3 至 63.3 米，黑色圓底；裏面應有樓梯，高低約準至 2 米 | [HKIA（2025 年獎，拍攝日不詳）](https://hkia.net/en/awards-gallery/2/hkia-awards/detail/255) | 量度 | 圓柱 | 近似：每圈十道直縫，由仰望照片見到的四、五道推出；裏面的樓梯未做 |
| ★ 石框基座和兩個招牌 | 灰花崗石框高 16.4 至 18.1 米，由西到東一個比一個踏出；石柱闊 1.65、2.55、2.1、1.85、1.9 米，開口闊 4.55、4.35、8.75、5.2 米，由街道和仰望兩張照片一起解出；「KIMPTON」在西框，「The Mariners」在東框，都是銅色立體字；中間一個伸出的玻璃盒，離地 5.5 米 | [2026-06](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 量度 | `frame()`；字用 `HK_PROPS.lettering` | 符合 |
| 石框最東一格 | 再踏出約 0.6 米，高約 18.6 米；街道照片被樹遮住，仰望照片只見一角 | [2026-06](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 推斷 | `frame()` | 近似：被樹遮住，闊度是推斷 |
| 位置與朝向 | 南面平行中間道，朝正南；南翼由西到東 41 米，石框最前的一面在原點以南 25.9 米 | [OSM](https://www.openstreetmap.org/way/1430321985) | 量度 | 原點和 heading 0 | 符合 |
| 總高、層數、層高 | 頂 175 米；主屋頂女兒牆 163.5 米（±2），上加玻璃欄板 2.2 米。實際約 43 層，樓層編號跳到 50。客房 28 行、每層 3.45 米；四層約 4.7 米；空中花園下面約五層。總高照資料庫，其餘量度 | [CTBUH](https://www.skyscrapercenter.com/building/kimpton-hong-kong/41036)、[2025-11](https://www.cathaypacific.com/cx/en_US/inspiration/hong-kong/kimpton-tsim-sha-tsui-hong-kong.html) | 量度 | `LINES` | 近似：隔海照片直向比模型短約 1.5% |
| 每面的開間和闊度 | 南面外層每格約 4.1 米，東格 4.9 米；空中花園以下改為每 2.65 米一格、每格踏出 0.95 米；東面每格 3.8 米 | [HKIA（2025 年獎，拍攝日不詳）](https://hkia.net/en/awards-gallery/2/hkia-awards/detail/255) | 量度 | `bays`、`club`、`east` | 符合 |
| 主要牆面：材料、顏色、舊痕 | 南、東面是藍玻璃幕牆；石框是淺灰花崗石，錯縫大塊；北翼西面深灰肋紋，核心是素灰實牆。新樓，沒有明顯舊痕。西面只有衛星圖和施工期照片 | [2026-06](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 照片 | `HK_PROPS.cladding` | 近似：橫縫每 1.47 米一道、全裙樓連續，高低兩層相間；直縫位置是示意；細點比照片淡；北端和西面沒有完工後照片 |
| 玻璃與金屬 | 玻璃映天空，由淺藍到深藍；每層兩條橫線，中間一條窗間牆；南面的鰭是銀灰金屬、中間有深槽，東面受陽光的一邊很亮；北翼東面約 112.7 米以上是深色玻璃，以下是灰板 | [2026-06](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 照片 | `cladding.glass` 加 `rooms` | 近似：隔海看上段亮、約 108 米以下轉深；邊界比照片整齊；街道上比照片偏青；航拍裏玻璃沒有照片的鄰樓碎影 |
| 入口與地面層 | 石框下是開敞的落客處，深灰板天花、暖黃小燈、黑框玻璃門；望穿車道見到綠牆、淺灰石牆和約 4 米見方的深色開口（用街道照片機位和石層高度解出，±1 米）；西邊矮牆窄端有深棕色「TAXI 的士」牌，側面四行銅色字是酒店中英文名；四枝旗杆 | [2026-06](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 照片 | `DRIVE`、`HALL`，近景在 `close/` | 近似：大堂平面照室內照片推斷；後院地面實際向北升約 1.4 米，地圖是平的，沒有做 |
| 屋頂 | 南邊一條綠藍色泳池，粉紅和白色地面，太陽傘；機房頂有三把大風扇；南邊玻璃欄板 | [2025-11](https://www.cathaypacific.com/cx/en_US/inspiration/hong-kong/kimpton-tsim-sha-tsui-hong-kong.html)、[HKIA（2025 年獎，拍攝日不詳）](https://hkia.net/en/awards-gallery/2/hkia-awards/detail/255) | 照片 | `POOL`、`CROWN`、`FANS`，近景在 `close/` | 近似：傘和躺椅的數目是估計；航拍（2025 年獎，拍攝日不詳）裏未見傘 |
| 周邊：街道、樹、鄰樓 | 東北面平台高約 17 米，池水有波浪紋，四周是訊號山花園的樹；西面是公共樓梯和愛馬仕樓；南面是紅磚行人路 | [2026-06](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 照片 | `TERR`、`G`；樹和路在街區資料 | 近似：西面公共樓梯在地盤外，未做 |

## 差異清單

由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。

實景狀態 2026-06

建模者 建模子代理（claude-opus-5-6）

草模對照 2026-12-31，6 張照片：南面首三格外層原來和上段牆同面而閃爍，移前 0.2 米；暗縫轉到東面並加黑色底面；圓筒由高 31 至 55 米改為 38.5 至 57 米；天台機房向東移 1 米並收窄；空中花園以下改為較窄的 2.65 米一格；石框向東加一格並補回西框後面的牆；玻璃調淺

交付版本 9d6401977c2b5f14de6b：#3 #12 #16 #17 #18 #19 #21

### 複核輪次

| 輪次 | 複核者 | 模型版本 | 行人視角 |
|---|---|---|---|
| 1 | 獨立複核子代理（claude-opus-5-6），沒有參與製作 | a24f5890fc5b5e4a922b | 街上 6、近牆 5 |
| 2 | 獨立複核子代理（claude-opus-5-6） | 12869f0b69de74a10df9 | 街上 7、近牆 7 |

### 逐項結論

| 標準 | 結論 | 依據 |
|---|---|---|
| 地圖遠看 | 不合格 | [2025-11](https://www.cathaypacific.com/cx/en_US/inspiration/hong-kong/kimpton-tsim-sha-tsui-hong-kong.html) 塔身下段仍有淺藍帶和硬邊，頂冠偏灰綠；天台仍有未見證據的藍傘 |
| 街上看 | 不合格 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) 懸空樓梯已去，的士牌和四行字已對；KIMPTON 仍粗而偏橙，車道後面有一片單獨豎立的薄牆 |
| 走近看 | 不合格 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) 花崗石斑點仍是厘米級的迷彩斑塊 |
| 體量與比例 | 合格 | [2025-11](https://www.cathaypacific.com/cx/en_US/inspiration/hong-kong/kimpton-tsim-sha-tsui-hong-kong.html) 梯級頂、頂上圓筒、三道黑縫的次序和位置，以及裙樓以上的塔身一致。西面、北面的體量未能核對；01、02 的角度也未核（沿用第 1 輪） |
| 金屬 | 合格 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) 豎框已是有明暗面的銀灰金屬，只欠中間深槽 |
| 玻璃 | 不合格 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) 塔樓和裙樓仍是兩種藍，倒影像剪影，低處不夠暗 |
| 石材磚瓦 | 不合格 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) 分縫和泳池外牆已改好；裙樓石色由暖灰變成偏藍紫的灰。未量色，只憑目視 |
| 標誌構件 | 合格 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) 凸出的玻璃盒、KIMPTON 和 The Mariners 立體字、四支旗、塔身逐級凸出的玻璃位置一致；圓筒形玻璃艙只有日期不明的 hkia-334e.jpg 可對，位置和弧底相符（沿用第 1 輪） |
| 入口與地面層 | 不合格 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) 天花破口已修好；但從正面望入門廊，盡頭是空的，見不到綠牆和石牆 |
| 室內 | 照片不足 | 沒有大堂或客房的室內照片；35.jpg 只見門廊內很暗，有暖黃小燈。模型大堂的白色方塊椅、吊燈和暗紅牆都無從核對（沿用第 1 輪） |
| 綠植 | 照片不足 | 照片不足：東面花園是這一項的主體，只有日期不明的航拍拍到；35.jpg（2026-06）只能核對綠牆、盆栽和裙樓頂的綠帶，看不到花園的樹形、灌木和地面 |
| 周邊 | 不合格 | 35.jpg 緊貼的士牌左邊的公共樓梯，模型沒有，旁邊是空的（沿用第 1 輪） |

### 差異

| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 輪次 | 狀態 |
|---|---|---|---|---|---|---|---|---|
| 門廊天花與玻璃盒底的交接 | 入口與地面層 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 深色天花平整，沿玻璃盒底的折線收口，嵌暖黃小燈 | 行人視角 225° 抬頭看：黑色格柵條的端頭像梳齒伸出天花，與灰白底板互相穿插，兩側有鋸齒狀三角破面 | 嚴重 | 格柵按玻璃盒底和石柱的實際邊線裁切；底板與格柵拉開至少 5 厘米，刪去重疊的面；外沿加一道連續深色收邊。改後用同一行人視角再拍 | 1→2 | 複核者確認已修正 |
| 花園側通往泳池平台的樓梯 | 街上看 | [2025](https://hkia.net/en/awards-gallery/2/hkia-awards/detail/255) | 泳池與裙樓之間是實體牆、平台和樓板，看不到單獨懸空的梯級 | 行人視角 90°：一串灰藍色薄梯級懸在兩牆之間，沒有梯梁、底板和扶手，看穿到天空 | 嚴重 | 先找照片或圖則證實有這道樓梯；沒有依據就刪去，改做照片見到的牆和平台。有依據就補梯梁、底板、扶手和上下兩端的接口 | 1→2 | 複核者確認已修正 |
| 塔樓南面整體顏色 | 地圖遠看 | [2025-11](https://www.cathaypacific.com/cx/en_US/inspiration/hong-kong/kimpton-tsim-sha-tsui-hong-kong.html) | 整幅是中深的青藍，由頂到裙樓連續，只有柔和的雲影 | 中段已調深成青藍，但腰帶之間的下段漸變成很淺的藍，到低處黑色橫槽突然轉成深藍，仍有一道硬邊；頂冠是偏淺的灰綠，照片是深青藍。近看約 24 米高處也見到平直的反射分界 | 一般 | 反射圖的地平線一帶減亮，過渡拉長到十層以上，低處不要突然轉深；頂冠改為比主幅更深的青藍；兩邊同樣受光的位置量色後再拍 | 1 | 建模者稱已處理 |
| 塔樓與裙樓玻璃 | 玻璃 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 塔樓和裙樓同是帶紫的藍；低處的玻璃反映對面樓和樹，明顯較暗，每塊略有不同 | 裙樓已有樹和樓的倒影，但塔樓偏青綠、裙樓偏淺灰藍，仍是兩種藍，都沒有照片的紫藍；左側退入的一面是灰綠，照片是淡紫藍。倒影樹邊像鋸齒剪影，樹後直到玻璃底仍是亮天空，照片低處整片是暗的 | 一般 | 塔樓和裙樓用同一個偏紫的藍；裙樓下半先鋪連續的暗色樓群倒影，再疊邊緣柔化的樹；逐塊明度差稍為加大；保留原因：塔樓和裙樓已改為同一種帶紫的藍，樹後不再是整片亮天空；但暗樓影只蓋住玻璃盒最低一截，照片約到一半，樓影邊緣糊，不見窗格；模型已定稿給用戶看，留待下次 | 1 | 保留 |
| 塔樓東面後段（白色豎條的北側） | 玻璃 | [2025](https://hkia.net/en/awards-gallery/2/hkia-awards/detail/255) | 上段是反光的深色玻璃，有細密分格和窗；下段是有分縫的灰色板 | 已換成上段深色玻璃連分格、下段灰板；但灰板近乎一片素面，板縫很淡，也沒有照片見到的零星窗口，兩段交界是一刀切。沒有 2025 年後的東面照片可核對 | 輕微 | 加深大塊板縫和少量板間色差，補零星窗口；在筆記寫明日期未核實；保留原因：板縫、板間色差和零星窗口已補；兩段交界仍是一刀切，灰板比航拍暗，窗口位置是估計，沒有 2025 年後的東面照片可以核對 | 1 | 保留 |
| 玻璃幕牆豎框 | 金屬 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 銀灰色金屬，中間有深色凹槽，看似兩條細線，受光和背光深淺不同 | 已由白色改為銀灰，受光面和背光面分得開；近看是平滑的方管，中間沒有見到深色凹槽 | 輕微 | 貼圖正面中央加一道窄深灰槽，令它看似兩條細線；保留原因：已加深灰槽，街上看到兩條細線，但槽比照片淺得多，近看不明顯；模型已定稿給用戶看，留待下次 | 1 | 保留 |
| 裙樓石牆的分縫 | 石材磚瓦 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 橫縫大致水平並連續繞過石柱，高低兩種石層相間，石板多為橫向或近方形 | 橫直石塊隨機互嵌，有不少直立石塊，橫縫斷斷續續，像人字拼法 | 一般 | 重做分縫貼圖：全裙樓統一橫縫標高，高低石層交替，只錯開直縫；轉角兩面的橫縫對齊 | 1→2 | 複核者確認已修正 |
| 花崗石近看 | 走近看 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 細密的灰、黑、白晶點，表面平整 | 對比已減低，表面平整，但 3 米外仍見彎曲的迷彩狀斑塊，按石板比例目測約兩厘米，只有兩種灰，不是細晶點 | 一般 | 斑點再縮細到數毫米，改為獨立的顆粒而不是連成條的噪聲，加入少量近黑和近白的點；石板之間留少許明度差；保留原因：迷彩斑塊已改成 4 至 9 毫米的獨立顆粒，有近黑和近白；但貼近看仍隱約見到橫行排列，黑點偏橢圓，比照片疏；模型已定稿給用戶看，留待下次 | 1 | 保留 |
| 的士牌和地址矮牆 | 街上看 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 矮牆窄端嵌一塊深棕牌，白字「TAXI」「的士」；向車道的側面有四行發亮的銅色字 | 「TAXI」「的士」是黑字直接寫在石面，沒有深棕底牌；同一角度看不到銅色字 | 一般 | 窄端加深棕色牌和白字；側面放銅色立體字，朝向車道，位置和四行的高低跟照片 | 1→2 | 複核者確認已修正 |
| 「TSIM SHA TSUI」「HONG KONG」「香港尖沙咀金普頓酒店」 | 街上看 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 矮牆側面只見四行銅色字的輪廓，讀不到內容 | 模型寫了這三句 | 一般 | 找一張正對矮牆的有日期照片，逐行核對字句和行數；找不到就只留讀不出內容的銅色字痕，或刪去 | 1→2 | 複核者確認已修正 |
| 東面花園（訊號山一側） | 綠植 | [2025](https://hkia.net/en/awards-gallery/2/hkia-awards/detail/255) | 濃密而高低不一的樹冠貼着裙樓和泳池，連成一片，深淺綠相間 | 一小條平塗深綠地面，上面幾棵大小相近的圓球樹，樹下沒有泥土、灌木或落葉 | 一般 | 用共用樹木道具，混合兩三種樹形、高度和綠色，樹冠互相重疊；地面換成泥土和草的貼圖，牆腳加灌木。只補到地盤邊緣 | 1→2 | 複核者確認已修正 |
| 門廊盡頭的綠牆 | 綠植 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 車後的綠牆有葉的深淺和凹凸，與盆栽相連 | 近入口一段已有葉簇起伏，另一段在 270° 近看仍是平面的重複葉紋，沒有突出的葉 | 輕微 | 把同一種疏落葉片鋪到餘下的一段 | 1 | 建模者稱已處理 |
| 的士牌左邊的公共樓梯 | 周邊 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 緊貼矮牆有一道寬闊的上行石級，有扶手，旁邊是樹 | 矮牆外面甚麼都沒有 | 一般 | 用共用石級和欄杆做最貼近的一段，接到矮牆側面，遠端在地盤邊自然收住；梯級數按照片數；保留原因：公共樓梯在本座地盤外，屬街區資料；街區現時也沒有，已寫進「未做」 | 1 | 保留 |
| 平台泳池的外牆 | 石材磚瓦 | [2025](https://hkia.net/en/awards-gallery/2/hkia-awards/detail/255) | 向花園的外牆是受光的米白色平牆，牆頂有細長花槽 | 整幅深灰石磚牆，行人視角 45° 和 0° 都佔滿畫面，與白色裙樓對比很強 | 一般 | 航拍日期不明，而且門前仍有圍欄，可能未完工。先找 2025 年後的花園側照片；沒有就跟航拍改成米白牆面，留分縫和牆腳水痕 | 1→2 | 複核者確認已修正 |
| 天台 | 地圖遠看 | [2025](https://hkia.net/en/awards-gallery/2/hkia-awards/detail/255) | 圓角機房後面的凹位塞滿機器和喉管；泳池邊沒有見到成排藍色太陽傘；池水是較深的青綠 | 凹位已放機組和喉管，但仍是幾件淨色方塊；泳池邊仍有四把藍色太陽傘和成排躺椅，所給材料沒有照片見到；池水仍是淺而鮮的青綠；照片中池邊的深色弧形平台沒有做 | 一般 | 刪去太陽傘，或附上有日期的照片；池水調深；凹位加密細喉管貼圖；按航拍補深色弧形平台；保留原因：太陽傘有 2025-11 泳池照片為據，池水已調深，深色弧形地面已補；機房凹位仍是幾件淨色方塊加幾條喉管，沒有照片的密；模型已定稿給用戶看，留待下次 | 1 | 保留 |
| KIMPTON、The Mariners 立體字和石柱上的小牌 | 街上看 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 字是較淺、有光澤的玫瑰銅色，KIMPTON 筆畫幼；小牌上有圓形徽號，下面兩行字；黑旗上有白字 | 小牌已有圓徽和兩行字，黑旗有淡字痕；但 KIMPTON 筆畫仍然粗，兩組字都是偏橙的啞面銅色，照片是幼筆畫、較淺、有光澤的玫瑰銅 | 一般 | KIMPTON 筆畫收幼約四成；字身改淺玫瑰銅，減橙色，提高金屬反射 | 1 | 建模者稱已處理 |
| 門廊盡頭（左邊石柱與玻璃大堂之間） | 入口與地面層 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 望穿門廊見到綠牆、相連的淺灰石牆和牆上的深色開口 | 同一位置是空的天空色，只有一條米色柱邊；綠牆落在玻璃大堂後面 | 一般 | 機位只是大致，先核對綠牆和後面石牆的平面位置，再移到由正面能望見的地方，補石牆和開口 | 2 | 建模者稱已處理 |
| 裙樓石牆和石柱的顏色 | 石材磚瓦 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 淺而略暖的灰色花崗石 | 比上一次偏冷，背光面呈藍紫灰，和旁邊米白牆反差大 | 一般 | 量兩邊同樣受光的石面，底色調回淺暖灰，減去藍紫；不改分縫 | 2 | 建模者稱已處理 |
| 車道後面、泳池外牆前的薄牆 | 街上看 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 門廊後面見到的是有厚度、連續的石牆和綠牆 | 從 270° 望入，一片很薄的深色牆單獨立在地上，上面接一塊玻璃，像漏出的單面；上一次沒有拍這個角度，不知是否新出現 | 一般 | 查這片面屬於哪個構件；沒有依據就刪去，有依據就補厚度並接到旁邊的牆 | 2 | 建模者稱已處理 |
| 門廊天花和大堂 | 入口與地面層 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | 天花是深灰板，看到板縫，小燈暖黃；玻璃大堂很暗 | 天花近乎純黑沒有板縫，小燈偏白；大堂透亮，見到素白方塊座椅 | 輕微 | 天花改深灰加板縫，小燈轉暖黃；大堂玻璃調暗，座椅換成有材質的樣子；保留原因：天花已改深灰並見到板縫，小燈轉暖黃，大堂玻璃已調暗；座椅只改了顏色，沒有布面或皮面的材質；模型已定稿給用戶看，留待下次 | 2 | 保留 |
| 花園的框架柱 | 綠植 | [2025](https://hkia.net/en/awards-gallery/2/hkia-awards/detail/255) | 淺色樑伸向花園平台，樹冠在外側 | 框架柱直落花園，穿過樹冠 | 輕微 | 移開與柱重疊的樹；柱腳位置另找照片核對 | 2 | 建模者稱已處理 |

### 招牌和文字

| 模型上的文字 | 結論 | 依據 |
|---|---|---|
| KIMPTON | 照片讀得到 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) |
| The Mariners | 照片讀得到 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) |
| TAXI | 照片讀得到 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) |
| 的士 | 照片讀得到 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) |
| TSIM SHA TSUI | 照片讀得到 | [2025-09](https://www.esquiresg.com/?p=47996) |
| HONG KONG | 照片讀得到 | [2025-09](https://www.esquiresg.com/?p=47996) |
| 香港尖沙咀金普頓酒店 | 照片讀得到 | [2025-09](https://www.esquiresg.com/?p=47996) |

### 量色

| 材料 | 照片 | 照片顏色 | 模型顏色 | 差別 | 說明 |
|---|---|---|---|---|---|
| 石框花崗石 | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | #95989f | #9d9c98 | 色相偏黃，照片偏藍紫；太平滑：細紋理 2.6，照片 7.3 | 照片的晶點密而對比大，模型的顆粒較疏較淡 |
| 塔樓玻璃（街上，2026-06） | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | #88b0e5 | #8ba7ce | 太灰：飽和度 23，照片 31 | 兩邊的框都連同豎框和橫線；照片的天空倒影較鮮，模型較灰 |
| 裙樓玻璃（玻璃盒） | [2026-06-10](https://commons.wikimedia.org/wiki/File:The_Mariners_after_rebuild.jpg) | #7eaaf3 | #83aded | 接近 | — |
| 凸格玻璃 | [2025-11](https://www.cathaypacific.com/cx/en_US/inspiration/hong-kong/kimpton-tsim-sha-tsui-hong-kong.html) | #377487 | #337390 | 色相差 14°，同屬偏青藍 | — |
| 泳池外牆 | [2025](https://hkia.net/en/awards-gallery/2/hkia-awards/detail/255) | #efe7e0 | #c8c7c4 | 太暗：亮度 80，照片 92（先確認兩邊同是受光面或同是陰影） | 照片是中午正照的受光面，模型的太陽較斜；同一面牆 |
| 東面後段灰板 | [2025](https://hkia.net/en/awards-gallery/2/hkia-awards/detail/255) | #697479 | #545e63 | 太花：大片深淺起伏 10.2，照片 4.4 | 模型的板間色差較大、整體較暗；照片日期不詳 |

## 空間抽查

測最容易做錯的位置，寫法見[空間抽查](../QUALITY.md#程式先查的錯)。

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 空中花園是凹入的，由南面看進去 | 0,39.5,60 | 0,0,-1 | 40.5 | 46 |
| 石框下是空的，穿過大堂的清玻璃，到裏面的石柱才停 | -11.1,2,60 | 0,0,-1 | 45 | 46 |
| 主屋頂不高於 163.5 米 | -18,200,14 | 0,-1,0 | 36 | 38 |
| 天台機房頂（南端的平台）175 米 | 4,200,5 | 0,-1,0 | 24.5 | 25.5 |

## 現況

- 兩輪獨立複核完成，兩項嚴重的已由複核者確認；第二輪餘下的由建模者自己和照片再對過：七項已處理，六項保留並寫明原因，沒有第三輪。處理見「差異清單」。街區讓位（簡化樓、招牌、樹、車路）是另外的提交，只改 `src/districts` 和 `studio/districts`，先合併。
- 相似度 1 至 5，自評：街道 2026-06 4.5、正面 2025-11 4.5、南面仰望 4、東南航拍 4、隔海 4、東面仰望 3.5。正面照片修正過透視，只用來數和比顏色。
- 玻璃顏色隨角度變：正面遠看是青藍，街上近看是帶紫的藍，兩張照片各自量過；隔海和航拍沒有改。
- 仍然不同：隔海看，倒影的明暗邊界比照片整齊，下段略淺；街上塔樓玻璃比照片淡；航拍的南面玻璃沒有雲和鄰樓碎影，東面沒有照片的青綠；東面仰望的照片背光，近乎全黑，模型較亮；花崗石的顆粒比照片疏，貼近看隱約有橫行；裙樓玻璃低處的暗樓影比照片矮；豎框的槽比照片淺；機房凹位仍是淨色方塊；大堂座椅沒有材質。
- 太陽傘四把、草傘一把、池邊躺椅：照 2025-11 泳池照片；躺椅的準確數目、酒吧枱椅是估計。東面後段的零星窗口照航拍（2025 年獎，拍攝日不詳），位置是估計，沒有 2025 年後的東面照片。
- 石牆上緣和牆上深色橫窗在街道照片裏被天花遮住，高度是推斷；機房凹位的喉管位置是示意。
- 花園往泳池的樓梯：航拍見到泳池平台南面兩幅牆之間有一段深色梯級，所以做成實心樓梯；下端被樹遮住，落腳處和級數是推斷。
- 泳池外牆：照航拍，向花園的一面和欄牆是米白，只有平台底下凹入的部分是深色和玻璃。
- 未做：「TAXI」矮牆西邊的公共樓梯，在地盤外，街區資料裏也沒有。
- 矮牆上酒店名的字體用相近的幾何字體代替，真的筆畫頂端較尖、粗幼較分明。
- 東南轉角：放大航拍照片看，像露台的橫線是東面第一格玻璃後面的樓板和窗簾，不是露台。
- 未核實：完工後的北端和西面（照衛星圖和施工期照片做得素淨）；東面中段的高低約 ±2 米；泳池平台高 13.2 米、花園平台高 5.7 米（牆頂 6.6 米，±1 米）和兩條橫樑的兩端；斜坡的樹；天台家具的數目；樓層編號；夜景沒有照片，亮燈是推斷；HKIA 照片（2025 年獎）拍攝日不詳，衛星圖沒有日期。
- 新樓，照片裏沒有流痕和污跡，所以大部分外牆不用舊化。
- 地面在行人路、訊號山花園和北面車路的邊停下，那裏由街區的地面接上，所以是硬邊。
- 看得穿的縫是真的空隙：樹和橫樑柱之間。
- 用時：由提交時間看，草模約 40 分鐘，細節約 1 小時；token 沒有計數。
- 沒有做的檢查：真機。
