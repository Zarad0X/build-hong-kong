# 發佈到個人網站

給維護者的流程。貢獻者提交 PR 時無需執行。

[正式地圖](https://zarad0x.github.io/build-hong-kong/) 和 [專案介紹](https://zarad0x.github.io/projects/build-hong-kong/) 由 [個人網站倉庫](https://github.com/Zarad0X/Zarad0X.github.io) 的 `main` 分支透過 Astro 和 GitHub Pages 發佈。每次更新地圖、模型或互動都要同步這兩處。研究草稿、備份和原始圖像不放入任何公開倉庫。

1. 新建或精修地標先完成[交付複核](../studio/QUALITY.md)。`pages:sync` 寫入個人站之前會重查工法、交付記錄和空間判據。在本倉庫更新並測試 `src/`，將源碼推送到 `main`。首次使用先執行 `npm install`。
2. 取得個人網站最新的 `main`。假設該倉庫在相鄰的 `build-hong-kong-pages/`，從本倉庫執行 `npm run pages:sync -- ../build-hong-kong-pages`。指令會重新打包到 `site/`，同步到個人站的 `public/build-hong-kong/`，若 `src/content/projects/build-hong-kong/index.md` 仍列地標數量則一併更新，保留未列數量的新版介紹。若這兩處有待處理的變更，指令會停下。
3. 檢查個人網站的差異，僅提交和推送上述兩處的相關變更。同步指令只寫本機檔案。
4. 個人站的 Astro 部署成功後，從本倉庫執行 `npm run pages:check`，重新打包並逐檔比對正式網址，核對專案介紹的地圖連結與可選地標數量。再從正式地圖打開本次改動的地標，測試相關操作。

## 審閱 PR

`npm run pulls` 列出所有開着的 PR，按輪到誰分組：我們上次留言之後有新提交的，輪到我們；其餘等投稿人。

```sh
npm run pulls -- 23 27 41       # 一次幾個，最多三個同時跑
npm run pulls -- --clean 23 27  # 看完後刪去工作副本
```

每個 PR 的地標檔案會鋪在最新的 `main` 上，跑 `inspect`、工法和複核記錄，以及 `npm test` 裏這個地標的部分。分支不用先更新，也會碰到今天的檢查。分支裏的工具和共用程式不會在本機執行，只列出來給人讀；地標自己的腳本仍會執行，所以陌生人的 PR 要先看過差異。

結果在 `shots/pulls/<編號>/`：一張截圖總覽、`reply.md` 回覆草稿、工作副本 `tree/`。程式查不出像不像，所以草稿的「看圖」一段要自己對着照片寫：位置、數字、怎樣改。在 `tree/` 裏可以用 `npm run match -- <id> --look`。指令不會留言、批准或推送。

## 一個 PR 放多少

一個 PR 說清楚一件完整的事，看得懂，也能單獨撤回。維護者自己的改動這樣分：

- 會影響整張地圖的共用程式單獨開，先合併。
- 連在一起、分開合併會重疊或留下缺口的地標，放在同一個 PR。小修小補按區域攢成一批，例如中環碼頭一帶。
- 手續跟着正事走：維護者決定不做獨立實景對照時，`tools/match-waived.json` 的記錄放在地標的 PR 裏，說明誰決定、甚麼沒有複核。索引、願望清單和字體順帶更新。

投稿人仍是一座地標一個 PR，方便逐座審閱。由 fork 開的 PR 帶有豁免記錄時，`npm run scope` 會報錯；其他 PR 會在頁面上列出來。

## 合併地標 PR 之後

`npm run pulls -- --merged <id> ...` 從最新的 `main` 開一個分支，把這些地方從願望清單劃去，並執行下面的 `index` 和 `fonts`。看過差異後提交。這些只是例行更新，不單獨開 PR：在同一個分支接着做下一項改動，或攢幾座一起提交。發佈不用等它。

來源索引和製作說明分散在各地標資料夾（`sources.json`、`sources.md`、`about.md`），PR 不改共用的 `research/sources.json`、`research/SOURCES.md` 和 `docs/landmark-notes.md`，所以多個地標 PR 互不衝突。維護者在自己的下一個 PR 裏順帶執行 `npm run index`，提交這三份檔案的變化。有用楷體寫字的地標（牌匾、對聯）時再執行 `npm run fonts`，把新用到的字補進 `src/fonts/kai.woff`；`pages:sync` 也會查有沒有漏字。正式網站不含這三份索引，所以未更新時 `pages:sync` 只提醒，不會停下。

仍按舊方式把段落直接加進共用索引的分支：合併時兩邊的段落都保留，然後執行 `npm run index -- --split`，它把沒有對應檔案的段落和條目拆到該地標資料夾（不覆蓋已存在的檔案；認不出歸屬的標題會列出來，標題末尾加 `` `<id>` `` 即可），再執行 `npm run index`。

## 其他靜態部署

`src/` 的登記資料分散在各地標資料夾，頁面要的 `registry.js` 由 `npm start` 或 `npm run build` 生成，所以 `src/` 不能直接交給靜態伺服器。部署用 `npm run build` 的輸出 `site/`：以 Git 倉庫接入 Cloudflare Pages 時，建置指令填 `npm ci && npm run build`，輸出目錄選 `site`。底圖仍由 OpenFreeMap 提供。

## 效能與打包

- `src/map-batching.js` 在地圖圖層合併繪製。每個地標建好後，共用幾何和材質的網格合成一個 `InstancedMesh`，其餘共用材質的單件網格烘焙成一個幾何。半透明、自訂著色器和帶剪切變換的網格維持原狀，畫面與點選結果不變。
- 地圖載入後由近至遠分幀建立地標，建模期間仍可拖曳地圖。畫面內的地標先下載腳本並建好，`#map` 的 `data-ready` 隨即設為 `true`；其餘在空閒時逐個下載和建立。
- 單體檢視只保留最近三個模型，其餘釋放幾何和貼圖，重新打開時由生成器重建。
- `npm install` 後執行 `npm run build`，輸出到 `site/`：共用腳本和登記資料壓縮成一個檔，每個地標另成 `landmarks/<id>.map.<雜湊>.js`，有近景腳本的再加 `landmarks/<id>.close.<雜湊>.js`。檔名帶內容雜湊，改過的地標才需重新下載。`pages:sync` 會同步 `landmarks/` 並刪去舊的分塊。
