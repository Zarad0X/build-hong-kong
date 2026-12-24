<!-- 由 npm run index 從 src/landmarks/*/about.md 生成，請改各地標資料夾裏的檔案。 -->
# 地標製作說明

各地標的範圍、採用的尺寸和近似處，寫給想知道「這個模型有多準」的讀者。量測細節寫進 [studio/landmarks/](../studio/landmarks/)。

新增地標時寫在自己的資料夾 `src/landmarks/<id>/about.md`：用 `## 名稱` 作標題，寫明重現的年代和範圍、依據甚麼資料、哪些已核對、哪些仍是估計。這份文件由 `npm run index` 從各地標的 `about.md` 生成，不要直接修改；相對連結以 `docs/` 為起點。連結用正式網址，例如 `https://zarad0x.github.io/build-hong-kong/#<id>` 或 `?building=<id>&view=<視角>`。
