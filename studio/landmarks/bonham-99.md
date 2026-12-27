# bonham-99 · 工作筆記

流程見 [AGENTS.md](../../AGENTS.md)。未核實的寫「未核實」，不要填造數字。

## 範圍

寶恒酒店（99 Bonham），上環文咸東街 99 號，Antonio Citterio Patricia Viel 設計，2012 年落成。重現 2025 年的樣子。只有這座樓：四層平台、塔樓、天台和入口前的一小片門檻。鄰樓、行人路和馬路由街區 `jervois` 負責。

**不包括永樂街 127 號。** 測量記錄的平台輪廓向後伸出一條闊約 4 米、通到永樂街的窄條。[2024 年 1 月的照片](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%B0%B8%E6%A8%82%E8%A1%97_Wing_Lok_Street_January_2024_R12S_03.jpg)顯示那是另一個門牌的單層食店（木條門面，一樓平台有棚），前面和酒店沒有關係，所以不做；它在街區裏現在是一道空隙，應由街區補上。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 建築師項目頁 | https://acpvarchitects.com/project/99-bonham/ | 2012 年；不透光的四層平台，上面 28 層客房；84 間房；南面反光玻璃幕牆；東牆是有鏡面效果的炻瓷馬賽克；兩旁是承重混凝土牆 | 設計者自述 |
| 高層建築資料庫 | https://www.skyscrapercenter.com/building/99-bonham/27878 | 2012 年落成；地面以上 32 層；建築高度 115.5 米，連天線 118.6 米 | 和建築師的 4 + 28 層一致；高度的起點未寫明 |
| 米芝蓮指南 | https://guide.michelin.com/en/hotels-stays/hong-kong-island/99-bonham-6759 | 84 間房。每層三間（酒店自述），84 ÷ 3 = 28 層，和上面一致 | 第三方 |
| 地政總署建築物記錄 | https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71 | 平台闊 12.75 米；塔樓正面闊 10.9 米、深 13.4 米，西側在正面後 5.4 米向外突出約 1 米；門洞闊 4.44 米；塔樓頂 107.8 米（海拔），即街面以上 104.6 米 | 量度；層數寫 30，和上面兩項不同，未採用 |
| 地圖輪廓 | https://www.openstreetmap.org/way/540115815 | 位置；`building:levels` 寫 24，和其他來源不同，未採用。整體比測量記錄偏東北約 1.7 米 | 街區的鄰樓用這套座標，所以模型放在兩座鄰樓之間 |
| 酒店官網正立面照片 | https://national-hotels-resources.digisalad.cool/page-homes/Exterior.jpg | 塔樓西南角：六格玻璃、上五層側面三格、以下一格、馬賽克牆的分縫、天台高低兩級 | 2012-08（檔案內的拍攝日期），黃昏 |
| 維基共享資源 | [2025-02](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg)、[2020-03](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_25.jpg)、[2020-03 由西望](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_03.jpg)、[2024-06](https://commons.wikimedia.org/wiki/File:Bonham_Strand_14-06-2024(3).jpg) | 平台分板、直紋、百葉、入口、門牌字 | 日間，最新 2025 |
| 維基共享資源，背面 | [2020-11 北面](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Wing_Lok_Street_November_2020_SS2_08.jpg)、[2020-11 東北角](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Wing_Lok_Street_November_2020_SS2_13.jpg) | 北面和東面：馬賽克牆、北面一條直凹槽、東牆一列小窗 | 日間，由永樂街仰望 |
| 七期衛星圖 | https://livingatlas.arcgis.com/wayback/ | 天台：白色地台和女兒牆，前排四至五部、後排兩部機組，北半是高出一級的大盒 | 細節差 |

尺寸怎樣來：用酒店官網照片和 2025 年照片各自的 19 至 25 個點，連同測量記錄的闊度，反算機位和尺寸，平均誤差約 2 像素。照片反算的塔樓深度 5.32 米、13.28 米和測量記錄 5.38 米、13.4 米吻合。

## 特徵表

動手前寫好，`npm run plan -- bonham-99` 檢查。★ 是只有這裏才有的。

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 平台：大塊金屬板 | 高 13.1 米、不透光的銀灰色陽極氧化金屬面，仰望時亮、近地面較暗並略帶啡；分四段：地面至 3.0 米和 3.0 至 4.4 米是直紋板，4.4 至 8.8 米和 8.8 至 13.1 米是平滑大板；左邊板闊 0.6 至 1.4 米、右邊 0.6 至 1.4 米，上下兩段的直縫錯開；左右兩端各有一條約 0.2 米闊的退後窄邊 | [2025-02](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg)、[2020-03](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_25.jpg) | 照片 | 每塊板獨立，露出深色縫；直紋約 5.7 厘米一條，由著色器按視線計出深淺，不用面數 | 近似：四段高度、分縫和窄邊對得上；量色與 2025 年照片接近 |
| ★ 通高的門洞 | 闊 4.5 米、一直開到平台頂；上半是退入約 1.35 米的直紋屏，分四格，5.6 至 7.9 米一段透空，中間一條橫檔；屏底 4.5 米，下面再退到 3 米深才是門 | [2025-02](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg)、[2020-03](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_25.jpg) | 照片 | 板件；透空段用同一套直紋著色器，後面全暗，有幾點小燈 | 符合 |
| ★ 門上的「99 BONHAM」 | 黑色玻璃門楣上，兩個斜體 9 字一高一低，高共約 0.75 米，下面一行疏排的 BONHAM，闊約 1.25 米；拉絲金屬立體字，字背透白光 | [2018-05](https://national-hotels-resources.digisalad.cool/design-slides/99B%20Signage.jpg)、[2025-02](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | 照片 | 按照片描輪廓，擠出厚度 | 符合 |
| ★ 鏡面馬賽克牆 | 西、東、北三面高層是一整幅小塊炻瓷馬賽克，約 9.5 × 4.5 厘米一塊，像鏡面但逐塊略為不平，映出天空和對面樓的碎影；每兩層一道水平縫 | [2012-08](https://national-hotels-resources.digisalad.cool/page-homes/Exterior.jpg)、[2020-11](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Wing_Lok_Street_November_2020_SS2_08.jpg)、[2020-11](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Wing_Lok_Street_November_2020_SS2_13.jpg) | 照片 | 自己的著色器：連續起伏的反射 | 近似：映出的樓是程式生成的，不是對面真實的樓；磚的尺寸由照片估計 |
| ★ 玻璃角 | 正面六格，兩端闊 1.98 米、中間闊約 1.75 米；玻璃轉過街角，最上五層側面三格，以下只剩一格，其餘改為馬賽克 | [2012-08](https://national-hotels-resources.digisalad.cool/page-homes/Exterior.jpg) | 照片 | 幕牆逐格，深色細框 | 近似：西面和南面對得上；東面上五層闊三格是照西面推斷 |
| ★ 高低兩級的天台 | 北半的馬賽克盒子高出玻璃頂約 8.9 米，前面退後 8.1 米；兩側牆先高出玻璃頂約 0.5 米，再一級升到盒頂 | [2012-08](https://national-hotels-resources.digisalad.cool/page-homes/Exterior.jpg)、[2020-11](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Wing_Lok_Street_November_2020_SS2_08.jpg) | 照片 | 體塊 | 符合 |
| 位置與朝向 | 正面朝東南偏南，方位 193.8 度；夾在利文商業大廈和永達商業大廈之間，兩樓相距約 12.5 米 | https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71 | 量度 | 登記座標和朝向，按街區鄰樓的牆擺放 | 近似：照街區鄰樓的牆擺放，比測量記錄偏東北約 1.7 米 |
| 總高、層數、層高 | 平台 4 層高 13.1 米，塔樓 28 層、層高 3.22 米，玻璃頂 104.6 米，盒頂約 113.5 米 | https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71、https://www.skyscrapercenter.com/building/99-bonham/27878、照片反算 | 量度 | 參數 | 近似：盒頂的113.5米由照片反算，資料庫寫 115.5 米，相差 2 米未能解釋 |
| 每面的開間和闊度 | 平台闊 12.5 米；塔樓正面闊 10.9 米、深 13.4 米；西側在正面後 5.4 米向外突出約 0.8 至 1 米 | https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71 | 量度 | 參數 | 符合 |
| 玻璃與金屬 | 每層一幅 2.25 米高的清玻璃，加 0.97 米高的深色玻璃層間板；日間映出天空，偏青綠；室內有窗簾，天花邊有燈槽 | [2025-02](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg)、[2012-08](https://national-hotels-resources.digisalad.cool/page-homes/Exterior.jpg) | 照片 | `HK_PROPS.rooms` 加自己的對街反射著色器 | 近似：映出的樓是程式生成的；天花邊的燈槽用整間房的燈代替；夜裏只有約一半房間亮燈 |
| 入口與地面層 | 兩扇玻璃門闊 1.75 米、高 3 米，兩旁鏡面不銹鋼柱和固定玻璃；長直拉手；門前灰色石面，由行人路微斜上到門口；大堂有暖色地面、矮梳化和行李車；左邊直紋板上兩個小百葉，右邊上段兩個大百葉，都是順着坑紋的直條 | [2025-02](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg)、[2020-03](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_25.jpg) | 照片 | 可以看進去的大堂 | 近似：大堂深度和擺設位置沒有圖則；行李車在兩張照片裏的位置不同，取 2025 年的；沒有做行李 |
| 西面最低一層 | 塔樓最低一層的西側不是玻璃，貼街角是淺灰金屬板，後面是一幅橫條百葉；馬賽克和玻璃之間有一條淺色收邊 | [2020-03 由西望](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_03.jpg) | 照片 | 小件 | 符合 |
| 北面 | 整幅沒有窗的馬賽克，偏西一條闊約 1 米的直凹槽由下至上，槽內很暗，幾處有冷氣機架，位置疏落不等距 | [2020-11](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Wing_Lok_Street_November_2020_SS2_08.jpg)、[2020-11](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Wing_Lok_Street_November_2020_SS2_13.jpg) | 照片 | 體塊加凹槽 | 近似：凹槽和機架的位置對得上；鄰樓擋住的下半部沒有照片，照上半部延續 |
| 東牆的小窗 | 東牆中間一列小窗，每層 1 個 | [2020-11](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Wing_Lok_Street_November_2020_SS2_13.jpg) | 照片 | 小件 | 近似：只有一張遠照，窗的大小是估計 |
| 屋頂 | 白色地台和女兒牆；前排四部、後排兩部機組，每部約 1 米闊；北半盒子頂是淺灰色，有一圈女兒牆 | https://livingatlas.arcgis.com/wayback/ | 量度 | 體塊，約 1 米大小的機組 6 部 | 近似：衛星圖只看得出大件，機組的樣子是一般款式 |

## 差異清單

由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。

實景狀態 2026-07

建模者 建模子代理（Claude Opus 5.6）

草模對照 2026-12-27，5 張照片：金屬面改為偏冷的灰色；門洞內側由反光金屬改為偏暖的啞面；北面突出的牆由 1.15 米縮為 0.95 米；玻璃改為青綠；馬賽克降低亮度；西面最低一層改為金屬板和百葉。門洞、樓層、開間和天台高低對得上，沒有改。

交付版本 ae27e6190ede8ab47d51：#1 #3 #4 #5 #8 #16 #17

### 複核輪次

| 輪次 | 複核者 | 模型版本 | 行人視角 |
|---|---|---|---|
| 1 | 第 1 輪獨立複核子代理（Claude Opus 5.6） | f3df96df8469bae13002 | 街上 8、近牆 8 |
| 2 | 第 2 輪獨立複核子代理（Claude Opus 5.6，與第 1 輪同一複核者；任務單沒有附差異表，編號按 answer-r1.json 的 findings 次序 1 至 15） | 4c218329adb3742ee7cc | 街上 8、近牆 8 |

### 逐項結論

| 標準 | 結論 | 依據 |
|---|---|---|
| 地圖遠看 | 照片不足 | dusk12（2012 年）和 rear20（2020 年）的輪廓對得上，但沒有日間、看得到整座樓的遠景照片，主色和明暗分塊無法判斷；也沒有看深色地圖上的樣子。欠一張由高處或海旁拍的近年日間照片（沿用第 1 輪） |
| 街上看 | 合格 | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) 三段式基座、分縫、門楣和入口位置與照片一致，色帶和黑槽已消除；坑紋太淡和板面太白列在 metal |
| 走近看 | 合格 | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) 百葉已是直條，暗門槽不再搶眼；側牆和背面有分縫和雨痕，屬推斷，沒有照片可核對。暗門槽略闊只屬輕微 |
| 體量與比例 | 合格 | [2020-11-17](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Wing_Lok_Street_November_2020_SS2_08.jpg) 背面直槽已是一條連續深色槽，等距的鋸齒小片沒有了，頂部輪廓與照片一致 |
| 金屬 | 不合格 | 未量色，以目測判斷：色帶和鋸齒已改好，但基座板面變得太白，中央上半截的坑紋看不見 |
| 玻璃 | 不合格 | 幕牆是霧面淺綠配深藍橫帶，沒有街景反光；地面玻璃像黑洞（沿用第 1 輪） |
| 石材磚瓦 | 照片不足 | 未量色。正面全是金屬和玻璃；兩側和背面的低層牆身被鄰樓遮住，欠側牆或後巷近照。門前石地台放在 entrance（沿用第 1 輪） |
| 標誌構件 | 合格 | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) 斜排的兩個 9、BONHAM 的字形、比例和在門楣上的位置一致；只欠背光和拋光質感（沿用第 1 輪） |
| 入口與地面層 | 合格 | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) 門框已像拋光不鏽鋼，門前石面改為灰色、與行人路接近齊平，雙門位置和深度一致 |
| 室內 | 合格 | [2018-05-08](https://national-hotels-resources.digisalad.cool/design-slides/99B%20Signage.jpg) 天花已亮，有成組筒燈和兩側燈槽，木地板和長凳也接近 2020 年的 front20；筒燈不發光、側牆偏藍屬輕微，近年的室內沒有照片可核對 |
| 綠植 | 不適用 | 2020 和 2025 年的正面照片，門前都沒有樹或盆栽；急庇利街休憩處的樹不屬於這個地盤（沿用第 1 輪） |
| 周邊 | 不合格 | 門前欠引路磚、黃線、路面字和渠蓋，紅磚模糊；單體沒有鄰樓。沒有看地圖上的接合（沿用第 1 輪） |

### 差異

| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 輪次 | 狀態 |
|---|---|---|---|---|---|---|---|---|
| 正面中央凹位的直坑紋金屬板 | 金屬 | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | 銀灰色，上段很亮，由上而下柔和變暗；坑紋是一亮一暗的細線 | 顏色已由啡改為銀灰，硬影和摩爾紋沒有了；但改過了頭：front25 角度上半截幾乎看不到坑紋，像光滑平板 | 一般 | 坑紋遠看的淡出距離推後、對比加回約一倍，讓對面行人路仍看到一亮一暗的直紋；頂部暗影的過渡拉長 | 1 | 建模者稱已處理 |
| 基座兩翼的平面金屬板 | 金屬 | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | 整片同一種灰，有緞面柔光漸變；直縫、橫縫都是清楚的幼黑線 | 右翼相鄰的板一深一淺，像直條色帶，直縫反而幾乎看不見；左翼直縫有幾條變成淺藍色 | 一般 | 收窄逐塊板的色差到幾乎看不出；直縫統一用幼黑線，與橫縫同色；加一層低頻的天空和對街反光漸變 | 1→2 | 複核者確認已修正 |
| 塔樓側面和背面金屬牆的反光 | 金屬 | [2012-08-21](https://national-hotels-resources.digisalad.cool/page-homes/Exterior.jpg) | 細密錘紋，反光是連續、順滑的水波狀，明暗自然過渡 | 鋸齒碎塊沒有了；但 dusk12 角度整幅變成平滑淡紫灰，照片的錘紋水波光不見了 | 輕微 | 加回低對比、順滑的錘紋高光，不要硬邊 | 1 | 建模者稱已處理 |
| 基座以上的玻璃幕牆 | 玻璃 | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | 青藍色清玻璃，清楚映出對面大廈；樓板位的橫帶也是反光玻璃，與大玻璃同色系；框很幼 | 橫帶已和玻璃同色系，也有青藍倒影；倒影邊緣扭曲偏大，框仍偏粗偏黑 | 輕微 | 倒影扭曲減半，框線改深灰、再幼一些 | 1 | 建模者稱已處理 |
| 地面大門兩旁的落地玻璃 | 玻璃 | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | 整面玻璃映着對街棚架、店舖和路面，同時隱約看到大堂 | 不再是黑洞，看得到大堂；但 front25 角度幾乎沒有對街倒影，像沒有裝玻璃 | 一般 | 加強門面玻璃的對街倒影（店舖、棚架的明暗塊），蓋住約三至五成室內 | 1 | 建模者稱已處理 |
| 大門的金屬框 | 入口與地面層 | [2018-05-08](https://national-hotels-resources.digisalad.cool/design-slides/99B%20Signage.jpg) | 鏡面不鏽鋼，柱和橫樑映出深淺分明的倒影 | 霧面米白色平塗，像油漆鋁框，沒有倒影 | 一般 | 門框改鏡面不鏽鋼材質（低粗糙度、高金屬度），使用街景反射；尺寸不變 | 1→2 | 複核者確認已修正 |
| 門前石地台 | 入口與地面層 | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | 灰色石面，與行人路接近齊平，只有很淺的級，近門處有柔和反光 | 兩層明顯凸起的地台，下層近乎純白、沒有石紋，是正面最亮的一塊 | 一般 | 降低地台級高，石色壓到中灰，加幼分縫、少量鞋印和水漬 | 1→2 | 複核者確認已修正 |
| 大堂 | 室內 | [2018-05-08](https://national-hotels-resources.digisalad.cool/design-slides/99B%20Signage.jpg) | 天花光亮，整齊排着多組四點筒燈，兩側有斜向的線形燈槽和灰色牆板 | 天花已亮，有成組筒燈和兩側燈槽；筒燈只是淺灰圓點、不發光，側牆偏深藍 | 輕微 | 筒燈改成白色發光點；側牆去藍，改中性深灰 | 1 | 建模者稱已處理 |
| 大堂地面和長凳 | 室內 | [2020-03-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_25.jpg) | 暖色木地板有光澤，長凳是木色和橙啡色，行李車在門左邊（2020 年） | 長凳是一個紅啡色方盒，地面平塗；行李車在右邊 | 輕微 | 長凳分出坐墊與底座，地面加木紋和倒影；行李車是可移動物件，2025 年右側也見到雜物，位置可保留 | 1→2 | 複核者確認已修正 |
| 右翼的通風百葉、左翼的直身暗門縫和小百葉 | 走近看 | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | 右翼百葉是順着坑紋的幼直條，與牆同色，只略深；左翼暗縫很窄，也是啡灰色 | 黑色粗槽已改為同色，右翼百葉已是直條；暗門槽仍偏闊，是一條沒有坑紋的淺灰帶 | 輕微 | 槽寬再減約一半，顏色改為比牆略深的啡灰；保留原因：暗門槽按 2025 年照片量得約 0.17 米闊，沒有收窄 | 1 | 保留 |
| 基座兩側和背面近地面的牆 | 走近看 | [2020-03-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_25.jpg) | 西側緊貼利文商業大廈，兩樓之間沒有空隙，側牆在街上看不到 | 兩側和背面由地面到平台都是一色平塗的大牆，沒有材質、分縫或舊痕，單體檢視時四分三的行人視角都是空白 | 一般 | 側牆加低調的混凝土或抹灰紋理、模板縫和雨痕，寫明是推斷；或在單體檢視加上兩側鄰樓的簡化體量把它遮住 | 1→2 | 複核者確認已修正 |
| 門前行人路和馬路 | 周邊 | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | 紅磚逐塊看得清，門口偏右有一幅黃色凸點引路磚；路邊有黃線、白色「望左 LOOK LEFT」和坑渠蓋 | 已有黃線、渠蓋和黃色磚帶，紅磚近看分得出塊；引路磚太窄、沒有凸點，路面沒有「望左 LOOK LEFT」 | 輕微 | 引路磚加闊並加凸點和分格，補路面字；保留原因：引路磚已加闊；路面字屬街區 jervois 的範圍，沒有做 | 1 | 保留 |
| 兩旁鄰樓 | 周邊 | [2020-03-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_25.jpg) | 西鄰利文商業大廈的簷篷、冷氣機和茶莊緊貼酒店，灰色金屬在舊樓之間才顯得突出 | 單體檢視兩旁仍是空的；沒有看地圖上的接合 | 輕微 | 在地圖上確認貼合；單體可加無字的簡化鄰樓；保留原因：地圖上兩側的鄰樓由街區 jervois 負責；單體檢視不加沒有出處的簡化鄰樓 | 1 | 保留 |
| 門楣「99 BONHAM」字 | 標誌構件 | [2018-05-08](https://national-hotels-resources.digisalad.cool/design-slides/99B%20Signage.jpg) | 灰色拋光金屬立體字，背後透出白光，字邊有一圈光暈 | 字後有很淡的光暈，字面仍偏米白 | 輕微 | 光暈略加強，字面改中性銀灰；保留原因：2025 年照片的字面是偏暖的金屬色，照片優先；光暈夜間才全開 | 1 | 保留 |
| 背面直槽 | 體量與比例 | [2020-11-17](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Wing_Lok_Street_November_2020_SS2_08.jpg) | 一條連續的深色槽，旁邊是一道光身淺色的直牆，只有幾個疏落、不規則的支架 | 槽很幼，邊上由頂到底排滿等距的三角形小片，像鋸齒 | 輕微 | 減去大部分等距小片，只留照片見到的幾個；深色槽略為加闊 | 1→2 | 複核者確認已修正 |
| 基座兩翼的平面金屬板 | 金屬 | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | 中灰色金屬，有緞面光澤，與下面坑紋牆深淺相近 | 修改後變成接近白色的平滑面，像白漆板，與下面坑紋牆明顯分成兩截；比上一輪更淺 | 一般 | 底色調暗到介乎 front25 和較亮的 front20 之間，保留現在的分縫，加柔和的天空反光漸變 | 2 | 建模者稱已處理 |
| 路邊黃線 | 街上看 | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | 黃線完整連續 | 新加的黃線貼着路緣，中間有一段段深色碎點，像被路面蓋住 | 輕微 | 黃線略為抬高或改用貼圖偏移，避免與路面重疊 | 2 | 建模者稱已處理 |

### 量色

| 材料 | 照片 | 照片顏色 | 模型顏色 | 差別 | 說明 |
|---|---|---|---|---|---|
| panel-top | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | #cfd1d5 | #bdbebf | 接近 | — |
| panel-mid | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | #b4b1b4 | #a7a7a8 | 接近 | — |
| panel-mid-left | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | #9b9d9e | #9f9f9f | 接近 | — |
| ribs | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | #79706a | #847e7b | 接近 | — |
| ribs-upper | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | #73726e | #88827f | 接近 | — |
| screen-top | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | #494441 | #57554f | 太花：大片深淺起伏 4.4，照片 1.7 | — |
| screen | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | #b5b6b7 | #b0b1b2 | 接近 | — |
| screen-foot | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | #8f8c89 | #7e7b79 | 接近 | — |
| glass | [2025-02-23](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_99_Bonham_Strand_February_2025_R12S_09.jpg) | #96bec8 | #8eaaae | 接近 | 照片映着真實的對面大廈和白天空，深淺變化大；模型映的是程式生成的樓 |
| mosaic | [2020-11-17](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Wing_Lok_Street_November_2020_SS2_08.jpg) | #6d7b96 | #798aa1 | 接近 | — |
| mosaic-west | [2020-03-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_03.jpg) | #555658 | #818b9c | 大：太鮮豔：飽和度 10，照片 1；太亮：亮度 58，照片 36（先確認兩邊同是受光面或同是陰影）；太乾淨：大片深淺起伏 2.3，照片 5.0，缺污漬、水痕或修補的色差 | 照片是陰天，牆又夾在街上，映出的是灰色天空和鄰樓；模型是晴天，只有模型自己 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 門洞沒有封死：由街上平視，穿過門洞和玻璃門，到大堂後牆才碰到東西（抽查不計透明玻璃） | -1.7,1.5,9.7 | 0,0,-1 | 12.4 | 12.8 |
| 門洞上半的直紋屏退後 | -1.2,10.8,9.7 | 0,0,-1 | 4 | 4.6 |

## 現況

2026 年 12 月第一版。遠景、近景和單體檢視都已做好；整幢、門洞、入口、玻璃角、天台、背面和夜景各有一個視角。

照片裏金屬板和馬賽克都乾淨，沒有明顯水痕，所以沒有套用共用的舊痕。

行人路、馬路和兩側鄰樓在地圖上由街區 `jervois` 負責，地圖模型沒有重畫。單體檢視為了看得出入口怎樣接地，另外加了一塊紅磚路和一條會淡出的馬路，只在那裏出現。

第一輪獨立複核的 15 項差異，13 項已改，2 項保留（見差異清單）。複核者把側牆看成錘紋金屬；建築師項目頁寫明是有鏡面效果的炻瓷馬賽克，所以材料不改，只把反光改順。複核者在 2025 年照片讀到模型上的「99」和「BONHAM」兩句；字是立體件，工具列不出來，所以寫在這裏。

第二輪獨立複核（第 2 輪獨立複核子代理，Claude Opus 5.6，與第 1 輪同一複核者）：像真度 3，沒有嚴重差異；「街上看」「走近看」合格，「金屬」不合格。15 項中 6 項確認已改好，另有兩項新差異（兩翼板面太白、黃線有碎點）。「體量」「入口」「室內」三項由複核者其後補寫，都合格。

看過第二輪後再改了一次，沒有再送複核：兩翼板面調暗，加上下和左右的柔和漸變，三處量色都與 2025 年照片接近；凹位和兩翼的直紋在對面行人路也看得到，沒有摩爾紋；門面玻璃加上對面店面和路面的淡倒影；黃線改為完整一條；引路磚加闊；筒燈改白，大堂側牆去藍；塔樓玻璃倒影的扭曲減少，窗框調淺。

仍然不同：馬賽克的水波光比 2012 年照片弱，西牆比 2020 年陰天照片亮；凹位頂部暗帶的過渡比照片急；日間大堂比 2025 年照片亮，倒影是程式生成的店面，不是真實的對街；暗門槽按 2025 年照片量得約 0.17 米，沒有照複核意見收窄；字面照 2025 年照片保留偏暖的金屬色；沒有做路面字和鄰樓。

**未核實**

- 政府正射影像在製作時取不到，天台只靠衛星圖。
- 東面沒有近照：上五層闊玻璃的層數、最低一層是不是也有百葉，都未核實。
- 平台後半和一層高的後座，在街上看不見，只按測量記錄做體量；兩側和背面低層的混凝土牆面是推斷。
- 行人路（紅磚、闊約 5 米）只在單體檢視出現，寬度由 2025 年的照片反算。
- 大堂的深度和後牆是估計。
