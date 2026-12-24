<!-- 由 npm run index 從 src/landmarks/*/sources.md 生成，請改各地標資料夾裏的檔案。 -->
# Build Hong Kong 資料索引

按地標列出建築師、營運方、政府圖則、實景相冊與地圖資料。原始頁碼及定位資訊跟隨條目保存。

- [可供程式讀取的索引](sources.json) 包含地標 ID、座標、朝向、主要來源 `sources`，以及建模時查閱過的其他頁面與圖片網址 `reference_urls`。
- [建模及驗證筆記](MODEL-NOTES.md) 記錄量測控制點、採用的尺寸、照片近似與驗證範圍。
- 每個地標的條目寫在自己的資料夾：`src/landmarks/<id>/sources.md` 是這裏的一節（標題寫成「## 名稱 · `<id>`」，相對連結以 `research/` 為起點），`src/landmarks/<id>/sources.json` 是 sources.json 的一項（ID、名稱、座標和朝向取自 `landmark.json`，不必重寫）。不屬於單一地標的段落放 `research/index/places/<名稱>/`。三份索引由維護者合併後執行 `npm run index` 生成，PR 不要直接改它們。
- 本倉庫只保存連結，沒有收錄第三方的圖紙和照片。網站內容可能隨時間更新，索引不保證第三方深連結長期有效。

用地標 ID 找來源，例如 K11 MUSEA。

```sh
jq -r '.landmarks[] | select(.id=="k11") | .sources[] | [.label,.url] | @tsv' research/sources.json
```
