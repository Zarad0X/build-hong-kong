# 發佈到個人網站

給維護者的流程。貢獻者提交 PR 時無需執行。

[正式地圖](https://zarad0x.github.io/build-hong-kong/) 和 [專案介紹](https://zarad0x.github.io/projects/build-hong-kong/) 由 [個人網站倉庫](https://github.com/Zarad0X/Zarad0X.github.io) 的 `main` 分支透過 Astro 和 GitHub Pages 發佈。每次更新地圖、模型或互動都要同步這兩處。研究草稿、備份和原始圖像不放入任何公開倉庫。

1. 在本倉庫更新並測試 `src/`，將源碼推送到 `main`。首次使用先執行 `npm install`。
2. 取得個人網站最新的 `main`。假設該倉庫在相鄰的 `build-hong-kong-pages/`，從本倉庫執行 `npm run pages:sync -- ../build-hong-kong-pages`。指令會重新打包到 `site/`，同步到個人站的 `public/build-hong-kong/`，若 `src/content/projects/build-hong-kong/index.md` 仍列地標數量則一併更新，保留未列數量的新版介紹。若這兩處有待處理的變更，指令會停下。
3. 檢查個人網站的差異，僅提交和推送上述兩處的相關變更。同步指令只寫本機檔案。
4. 個人站的 Astro 部署成功後，從本倉庫執行 `npm run pages:check`，重新打包並逐檔比對正式網址，核對專案介紹的地圖連結與可選地標數量。再從正式地圖打開本次改動的地標，測試相關操作。

## 其他靜態部署

`src/` 已包含靜態網頁、程序化 3D 模型、地形、縮圖和前端函式庫，可以直接由靜態伺服器提供。以 Git 倉庫接入 Cloudflare Pages 時，將輸出目錄選為 `src`，建置指令留空。底圖仍由 OpenFreeMap 提供。

## 效能與打包

- `src/map-batching.js` 在地圖圖層合併繪製。每個地標建好後，共用幾何和材質的網格合成一個 `InstancedMesh`，其餘共用材質的單件網格烘焙成一個幾何。半透明、自訂著色器和帶剪切變換的網格維持原狀，畫面與點選結果不變。
- 地圖載入後由近至遠分幀建立地標，建模期間仍可拖曳地圖。`#map` 的 `data-ready` 在全部地標建好後才設為 `true`。
- 單體檢視只保留最近三個模型，其餘釋放幾何和貼圖，重新打開時由生成器重建。
- `npm install` 後執行 `npm run build`，會把地標腳本壓縮併成一個檔案並輸出到 `site/`，用於部署。`src/` 仍可直接由靜態伺服器提供。
