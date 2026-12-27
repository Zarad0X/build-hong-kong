# 香港會議展覽中心新翼 · 2026-12-13

沿用 13ac206 的 WGS84 (114.1730014, 22.2833682)，heading 172°，局部 +Z 朝海，高約 49 米。按[來源索引](../../src/landmarks/hkcec/sources.md)的 SOM 實景、1998 年評介第 94 頁及中庭擴建照片，保留新翼、擴建段和海濱廣場的範圍。

- [地圖](https://zarad0x.github.io/build-hong-kong/?map=hkcec)查飛翼重疊和天台。四片屋面以原有站點為基準，[Blender](../tools/roof-loft.py)建立 33 × 33 控制網，沿高度方向平滑內點、修飾脊線和簷口，輸出 −168 至 +327 毫米的造型差值。這是模型調整量。遠景仍用原站點，精細三維網格、立縫、包邊、天窗和排水槽共享校正後的曲面。
- skylights 看到的深色三角原是展廳盒體穿出屋面，已縮小遮擋體並補沿海接合面。eaves、foyer 核弧形玻璃拉桿及露台，drive 核博覽道入口，garden 核環形種植和桁架。依[會展廣場實景](https://www.hkcec.com/en/node/16)重造花瓣翻邊、花蕊和基座，旗杆保持空杆。場地、入口標字、屋面分格、花座與燈光均有照片估計部分。
- [驗收、對照與重建](https://github.com/Zarad0X/build-hong-kong/blob/baf7103cc0f110a4b6464b2baf06f8d2374827a9/studio/tools/trio/README.md)按中銀基準檢查 10 個視角。若修改控制點，須先重建曲面並檢視最窄的交界。回退可使用不帶修正量的原型函式。
