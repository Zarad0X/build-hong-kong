# Build Hong Kong

以維多利亞港為起點的香港地標 3D 地圖。可探索建築、海濱、橋梁和園林，在地圖上定位後近看各處的結構、材質與入口。地標名單和參考資料見 [地標資料](dist/landmarks.js)。

## 製作與經驗庫

從 [Agent 工作指引](AGENTS.md) 進入，依[製作手冊](studio/PLAYBOOK.md)選擇參數建模、Blender 和 Three.js 的分工。開工前先查[經驗與資產記錄](studio/EVOLUTION.md)，交付時用[單體驗收表](studio/templates/landmark.md)保留證據。可參閱[中銀大廈定稿與驗收標準](studio/landmarks/boc.md)及 [M+ 圖例與 36 個地標基準](studio/evidence/README.md)。

```sh
npm run studio -- find k11 屋顶
npm run studio -- show k11-roof
npm run studio -- check
npm run studio -- review
```

## 開啟

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

在瀏覽器開啟 [本機地圖](http://127.0.0.1:8765/)。地圖和單體需要 WebGL，底圖圖磚需要網絡連線。點選地圖上的建築可直接打開單體，也可從目錄定位後按「查看單體」。中銀大廈可展開四個三角塔體。

地圖可用滑鼠左鍵拖曳平移。按住中鍵左右拖曳可旋轉，三維模式也可上下拖曳調整俯仰。右上角兩個箭頭每次旋轉 30 度。

## 建築資料與模型

- `dist/landmarks.js` 為地標登記資料，包含經緯度、模型朝向、尺度和原始參考。經緯度使用 WGS84（經度在前），按 OpenStreetMap 建築輪廓中心定位。
- `dist/models.js` 登記各地標的模型生成器。各地標的 JS 檔包含模型、材質和細部場景，同一套生成器同時供地圖和單體檢視使用。
- `dist/app.js` 用 MapLibre 的 Mercator 座標把 Three.js 的局部模型放入地圖。模型尺寸以米計，塔樓位於簡化的地面高度。
- `dist/map-style.js` 設定底圖樣式。圖磚由 OpenFreeMap 提供，底圖資料屬 OpenStreetMap 貢獻者，署名在地圖右下方。

新增地標時，先核對輪廓、朝向及主要尺寸，加入登記資料，寫一個回傳 `THREE.Group` 的模型函數並加入生成器，最後補上 `dist/thumbs/` 中的同名縮圖。首版模型聚焦建築外觀，幕牆、屋面細節、入口和地形為近似。資料來源可在每座建築的單體檢視中打開。

MapLibre GL JS 4.7.1 和 Three.js 0.160.1 隨專案提供。授權文件見 `dist/vendor/`。

## 同步到個人網站

[正式地圖](https://zarad0x.github.io/build-hong-kong/) 和 [專案介紹](https://zarad0x.github.io/projects/build-hong-kong/) 由 [個人網站倉庫](https://github.com/Zarad0X/Zarad0X.github.io) 的 `main` 分支透過 Astro 和 GitHub Pages 發佈。每次更新地圖、模型或互動都要同步這兩處。

1. 在本倉庫更新並測試 `dist/`，將源碼推送到 `main`。首次使用先執行 `npm install`。
2. 取得個人網站最新的 `main`。假設該倉庫在相鄰的 `build-hong-kong-pages/`，從本倉庫執行 `npm run pages:sync -- ../build-hong-kong-pages`。指令會重新打包到 `site/`，同步到個人站的 `public/build-hong-kong/`，若 `src/content/projects/build-hong-kong/index.md` 仍列地標數量則一併更新，保留未列數量的新版介紹。若這兩處有待處理的變更，指令會停下。
3. 檢查個人網站的差異，僅提交和推送上述兩處的相關變更。同步指令只寫本機檔案。研究資料、草稿及備份留在私有倉庫或工作區。
4. 個人站的 Astro 部署成功後，從本倉庫執行 `npm run pages:check`，重新打包並逐檔比對正式網址，核對專案介紹的地圖連結與可選地標數量。再從正式地圖打開本次改動的地標，測試相關操作。

## 其他靜態部署

`dist/` 已包含靜態網頁、程序化 3D 模型、地形、縮圖和前端函式庫，可以直接由靜態伺服器提供。以 Git 倉庫接入 Cloudflare Pages 時，將輸出目錄選為 `dist`，建置指令留空。底圖仍由 OpenFreeMap 提供。

## 效能與打包

- `dist/map-batching.js` 在地圖圖層合併繪製。每個地標建好後，共用幾何和材質的網格合成一個 `InstancedMesh`，其餘共用材質的單件網格烘焙成一個幾何。半透明、自訂著色器和帶剪切變換的網格維持原狀，畫面與點選結果不變。
- 地圖載入後由近至遠分幀建立地標，建模期間仍可拖曳地圖。`#map` 的 `data-ready` 在全部地標建好後才設為 `true`。
- 單體檢視只保留最近三個模型，其餘釋放幾何和貼圖，重新打開時由生成器重建。
- `npm install` 後執行 `npm run build`，會把地標腳本壓縮併成一個檔案並輸出到 `site/`，用於部署。`dist/` 仍可直接由靜態伺服器提供。

## 建模資料與工作區

- [地標來源索引](research/SOURCES.md) 按地標列出圖紙、照片、航拍和地圖頁面。[JSON 索引](research/sources.json) 也記錄可核對到原始檔名的下載網址和採集程式。
- [建模筆記](research/MODEL-NOTES.md) 記錄採用的尺寸和對照照片。[工作檔](research/workspace/work/) 包含採集、建模、驗證腳本及未發佈的都爹利街模型。
- [Google Drive 備份目錄](https://drive.google.com/drive/folders/1qqc6KFqw9oDm9GCz5UjuFSwVS4d24VzW) 用於存放大型圖像、測繪資料、歷次部署包和全部工作區檔案。備份附路徑及校驗清單和恢復說明。

## 中銀大廈

從[維港方向](https://zarad0x.github.io/build-hong-kong/?building=boc)打開四座三角塔體，可拖動滑桿拆解。十二個鏡位涵蓋玻璃斜面、交叉鋁框、雙桅、[北面石拱門](https://zarad0x.github.io/build-hong-kong/?building=boc&view=arch)、拱頂通道、疊水庭園、南面車廊及夜景。參閱[同角度對照](studio/evidence/boc-comparison.png)與[量測和限制](studio/landmarks/boc.md)。

## 滙豐總行單體

從 [滙豐總行檢視](http://127.0.0.1:8765/?building=hsbc) 開啟四個視角。南北退台、高跨鋼桅柱和懸掛桁架參考 Arup Journal 的圖 4–9、17–18。鋼桅柱格距按圖示 4.8 × 5.1 米，桁架東西主跨 33.6 米，典型層高 3.9 米。退台及桁架的絕對標高由公開剖面估讀。外牆、扶梯、維修吊臂、直升機坪和銅獅按照片近似建模。

## 銅鑼灣 DONKI

從 [名珠城店單體](http://127.0.0.1:8765/?building=donki) 打開百德新街拱門、左側入口或記利佐治街角。左側入口可直接透過 `?building=donki&view=entrance` 開啟。幾何見 `dist/donki.js`。基座和住宅塔樓沿 OpenStreetMap 的珠城大廈輪廓定位，地圖標籤採用 DONKI 店舖點位。拱門採用品牌開幕時發布的外觀，街角另參考實景照片。上蓋屋面、局部室內與立面尺度為近似重建。

## 百老匯電影中心

從 [BC 單體](http://127.0.0.1:8765/?building=bc) 打開廣場立面、戲院入口、售票大堂或整幢視角。六邊形外殼以 OpenStreetMap 輪廓定位。臨廣場的立面、屋頂字牌、窗框、柱廊、Kubrick 書店及售票大堂參考 EDGE 改建圖、旅發局外觀照片及 2026 年室內照片。模型採用常設招牌，以原創圖樣替代換檔海報，外牆高度、天台設施及大堂細部為近似。

## 國際金融中心二期

從 [IFC 二期單體](http://127.0.0.1:8765/?building=ifc) 打開維港側整幢、鏤空塔冠或金融街入口。塔樓按 OpenStreetMap 輪廓定位，採用 CVU 的 412 米建築高度，57 米底部尺度和約 4.2 米標準層高取自工程資料。幕牆退台、鋁鰭、設備層及玻璃雨棚參考 Pelli 的詳圖及實景。中間標高、天台設備和相接一段商場平台為近似重建。

## 香港會議展覽中心新翼

從 [會展中心新翼單體](http://127.0.0.1:8765/?building=hkcec) 打開維港立面、飛翼屋頂或金紫荊廣場。新翼的平面位置和朝向按 OpenStreetMap 輪廓定位，三層屋面、海濱玻璃大堂、博覽道東入口和中庭連接段參考 SOM 圖片及已發表平面。屋頂自由曲面的局部標高、幕牆內側、廣場和 2009 年中庭擴建細部為近似。

## M+ 博物館

從 [M+ 單體](http://127.0.0.1:8765/?building=mplus) 打開維港立面、懸挑與入口、天台花園或媒體幕牆。模型採博物館公布的 94 米總高、117 米平台寬度和 110 米媒體幕牆寬度。直向筒形陶瓦和橫向陶百葉參考博物館與建築師實景。天台依館方三樓平面和航拍重畫南北花園，加入海景廊架、天窗、升降機、欄杆與天台開口。地面按館方平面及照片復原藝術公園入口、海天長廊和海濱長廊入口的可見結構。植栽細節與公共入口進深屬近似建模，媒體幕牆展示原創燈光示意。

## 尖沙咀鐘樓

從 [尖沙咀鐘樓單體](http://127.0.0.1:8765/?building=clock) 打開整座鐘樓、鐘盤與鐘亭或水池步道。塔身按 44 米建模，頂部另有 7 米避雷針。四面直徑八英尺鐘盤用香港時間設定指針，保留羅馬數字 IIII 與放射紋飾。花崗石隅石、八角鐘亭、圓頂及海旁水池按史料和實景近似建模。

## 維園網球區

[維園網球區模型](http://127.0.0.1:8765/?building=victoria) 包含網球主場、兩側 13 片外場、南側收費處與相連步道。主場朝向和外場位置按 OpenStreetMap 輪廓與航拍核對，網球場標線按 ITF 尺寸建模。看台、立面、座椅、燈架和植栽按照片及座位平面近似還原。

## 將軍澳海濱南橋與長廊

[海濱場景](http://127.0.0.1:8765/?building=tko) 包含全橋、西岸觀景台、銜接兩岸的樓梯與坡道，以及分開鋪設的行人道和單車徑。橋身以 OpenStreetMap 的橋面中心線定位，按公開工程資料及航拍還原 100 米主跨、斜向鋼拱與 28 條吊桿。岸線和路線按地圖及航拍配準，標高、欄杆與植栽屬照片近似。地圖初始的維港範圍可用「全覽」擴展至全部地標。

## K11 MUSEA、文華東方酒店、啟德主場館與紅館

- [K11 MUSEA](http://127.0.0.1:8765/?building=k11) 按建築師平面與地圖落位。模型描繪裙樓兩翼、海濱通道、金立方和相接的一段星光大道。Art House 視角重建四樓售票大堂局部。
- [香港文華東方酒店](http://127.0.0.1:8765/?building=mandarin) 按地圖定位塔樓、基座及遮打道天橋。客房幕牆、屋頂和干諾道門廊依酒店發佈的照片與街景近似建模。
- [啟德主場館](http://127.0.0.1:8765/?building=kaitak) 預設顯示閉合屋頂。「開頂結構」展示 87 × 141 米的開口、鋼桁架、看台與球場。外殼的個別鋁板、屋頂機械與座位分區為照片近似。
- [香港體育館（紅館）](http://127.0.0.1:8765/?building=coliseum) 以公佈剖面校準倒金字塔和平台標高，按現場相片重建四色入口與廣場雨棚，向車站一側延伸至相接的平台。

### 尖沙咀海濱

[街區模型](https://zarad0x.github.io/build-hong-kong/?building=tst)與[地圖定位](https://zarad0x.github.io/build-hong-kong/?map=tst)共用天星碼頭、鐘樓、香港文化中心、香港太空館、[香港藝術館](studio/landmarks/hkmoa.md)、[半島酒店](studio/landmarks/peninsula.md)、[1881 Heritage](studio/landmarks/heritage.md) 和沿岸街道。用地圖左上角的「尖沙咀海濱」進入，或在七處地標的檢視器中切換。全圖共 38 處。街區另有星光行、港青及行政樓的簡化背景。車輛、行人和燈光為示意。

[街區模型生成器](dist/tsim-sha-tsui.js)使用文化中心經緯度作原點，+X 向東、+Z 向南，局部單位為米。平面參看 [LCSD 場地圖](https://www.hkculturalcentre.gov.hk/en/hkcc/common/images/Maps/HKCC%20Site%20Map_202212.pdf)與 [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)，藝術館外牆參看[發展局介紹](https://www.devb.gov.hk/en/home/my_blog/index_id_373.html)。碼頭以通道標高接廣場，海面在 −2.48 m，下層平台 −1.22 m，上層觀景台 3.96 m。這些是配準用的估值。操作及回歸測試見[驗收說明](studio/tools/trio/README.md)。
