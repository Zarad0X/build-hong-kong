# Build Hong Kong

An interactive 3D atlas of Hong Kong, built one place at a time. Every building is modelled in code from drawings, surveys and photographs, placed on a map of Victoria Harbour, and can be opened on its own to look at the structure, the materials and the way in.

**[Open the atlas →](https://zarad0x.github.io/build-hong-kong/)**

香港地標 3D 地圖。每座建築都按圖則、測繪和照片用程式建模，放在維港地圖上，可以單獨打開近看。中文說明見 [docs/](docs/)，歡迎用中文提 issue 和 PR。

[![The Tsim Sha Tsui waterfront: Star Ferry pier, Clock Tower, Cultural Centre, Space Museum, Museum of Art and The Peninsula](docs/images/tsim-sha-tsui.jpg)](https://zarad0x.github.io/build-hong-kong/?map=tst)

| | |
|---|---|
| [![Victoria Harbour overview](docs/images/harbour.jpg)](https://zarad0x.github.io/build-hong-kong/) | [![Bank of China Tower on its own](docs/images/bank-of-china.jpg)](https://zarad0x.github.io/build-hong-kong/?building=boc) |

## Help build it

Hong Kong is large and this is a long project. If there is a building, estate, bridge or temple you know well, you can add it.

The models are written by coding agents working from a shared playbook, so the usual way to contribute is to **bring your own agent and build whatever you like**: one building, a street, or a whole district.

1. Choose a place. Anywhere in Hong Kong is fair game; the [ideas list](docs/WISHLIST.md) is there if you want a starting point. Nothing needs approval first. If you would like to avoid overlapping with someone else, post an optional "I'm building this" issue.
2. Point your agent (Claude Code, Codex or similar) at this repository. It will read [AGENTS.md](AGENTS.md) and follow the [playbook](studio/PLAYBOOK.md). One command gives it a starting model standing on the map, and another shows it what it has built from every side:

   ```sh
   npm run new -- blue-house 藍屋 "Blue House" 114.1741,22.2741
   npm run inspect -- blue-house
   ```
3. Open a pull request and attach the screenshots to it (they are not committed). A careful draft is welcome; the [Bank of China Tower](studio/landmarks/boc.md) shows what a finished landmark looks like.

Corrections from people who know a place are just as useful as new models: a wrong entrance, a missing footbridge, a roof garden on the wrong floor. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Run it locally

```sh
git clone --filter=blob:none https://github.com/Zarad0X/build-hong-kong.git
cd build-hong-kong
npm start        # serves src/ at http://127.0.0.1:8765
```

There is no build step for development: `src/` is plain HTML, CSS and JavaScript, and `npm start` serves it as it is, assembling `registry.js` from the landmark folders on each request. It needs WebGL, and a network connection for the base map tiles. The tools need Node 22 or newer. `--filter=blob:none` downloads only the current files (about 10 MB instead of 66 MB); older versions, mostly screenshots committed before December 2026, are fetched only if you open them.

```sh
npm ci           # only needed for the commands below
npm test         # checks the landmark register and the tooling
npm run build    # minified bundle in site/, used for deployment
```

## How it is put together

| Path | What it holds |
|---|---|
| [`src/`](src/) | The atlas. Each landmark is one folder in [`src/landmarks/`](src/landmarks/): `landmark.json` is its register entry (coordinates, heading, size, sources) and its scripts build a `THREE.Group`; scripts in `close/` load only for the close-up and the viewer. `loader.js` fetches each folder when it is needed; `app.js` places the models on the map and runs the single-model viewer. |
| [`studio/`](studio/) | How landmarks are made: the [playbook](studio/PLAYBOOK.md), the [lessons library](studio/EVOLUTION.md), per-landmark working notes, acceptance evidence, and Blender and test scripts. |
| [`research/`](research/) | [Sources by landmark](research/SOURCES.md) and [measurement notes](research/MODEL-NOTES.md). Links only; no third-party drawings or photographs are stored here. |
| [`tools/`](tools/) | `new`, `inspect` and `thumb` for working on a landmark, the `studio` lessons command, bundling and publishing. |
| [`docs/`](docs/) | [Code structure](docs/architecture.md), [per-landmark notes](docs/landmark-notes.md), [realism](docs/realism.md), [wishlist](docs/WISHLIST.md), [publishing](docs/publishing.md). |

Models are procedural: no imported meshes, textures drawn on canvas. The map is [MapLibre GL JS](https://maplibre.org/) with a [Three.js](https://threejs.org/) custom layer.

## Credits and notices

- Inspired by [Building New York City with Agents](https://arxiv.org/abs/2612.07444).
- Base map tiles by [OpenFreeMap](https://openfreemap.org/), © [OpenMapTiles](https://www.openmaptiles.org/), data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
- Heights and storey counts of the ordinary buildings around Central come from Lands Department building records (Hong Kong SAR Government), as shared by Esri China (Hong Kong). See [how these buildings are made](docs/blocks.md).
- MapLibre GL JS 4.7.1 and Three.js 0.160.1 are vendored in `src/vendor/` under their own licences.
- Code and models are released under the [MIT licence](LICENSE).
- Building names, logos and signage belong to their owners and appear only to depict the places as they are. This project is not affiliated with or endorsed by any of them. Models are approximations and are not survey data.
