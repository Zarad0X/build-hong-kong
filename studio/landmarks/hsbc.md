# 滙豐總行大廈 · 2026-12-13

沿用 13ac206 的 WGS84 (114.1595368, 22.2802849)，heading 14.7°，局部 +X 向東、−Z 向德輔道。參照[結構圖與施工照片](../../src/landmarks/hsbc/sources.md)，按 Arup Journal 4/1985 圖 4–9、17–18 保留八組桅柱、五層懸掛桁架及 178.8 米登記高度。連屋頂附件的網格頂點約 179.0 米。

- [地圖](https://zarad0x.github.io/build-hong-kong/?map=hsbc)核轉角、懸吊和退台。舊版邊跨露出樓板，現已收短並補玻璃回邊。node 看夾板、銷軸、螺栓與拉桿，roof 看吊臂、檢修箱及頂部環欄。plaza、stairs 核英文標字、扶梯踏步、扶手和玻璃天花，直幅機位避開圓柱。
- [滙豐歷史檔案](https://history.hsbc.com/exhibitions/roaring-to-life)及[修復資料](https://www.about.hsbc.com.hk/-/media/hong-kong/en/news-and-media/201022-hsbc-unveils-the-lions-after-initial-cleaning-en.pdf)核對方位及神態。從德輔道面向大樓，左方為張口 Stephen，右方為閉口 Stitt。[Blender 程式](../tools/guardians.py)將自建體塊、前爪、鬃毛和尾巴體素重網格化，簡化至每頭 13,500 面，Three.js 疊加五官與鬃毛。只在近景和單體解碼，遠景保留剪影。
- [驗收、對照與重建](https://github.com/Zarad0X/build-hong-kong/blob/baf7103cc0f110a4b6464b2baf06f8d2374827a9/studio/tools/trio/README.md)按中銀基準檢查 11 個視角。桁架節點、銅獅體態、玻璃反射、維修設備和夜光為視覺重建，無掃描或構造實測。回退時可暫用遠景銅獅並保留通道。

## 專屬構件與工法

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| Stephen 及 Stitt 兩尊銅獅 | sculpt | blender | https://history.hsbc.com/exhibitions/roaring-to-life | 兩者口部與姿態不同，分開做體素重網格，鬃毛細部在 Three.js 追加 | studio/tools/guardians.py | landmarks/hsbc/close/hsbc-bronze.js | makeHsbcLion | stephen | 另從 stitt 看閉口輪廓。造型沿用上面資料的視覺重建，沒有實物掃描，兩個近景均須有兩尊。 |

Blender 5.2.3 LTS 重建兩獅，各 6754 頂點和 13500 三角面，檔案與既有版本一致。本次只驗重建與裝配。
