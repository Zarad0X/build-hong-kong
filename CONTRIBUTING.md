# Contributing to Build Hong Kong

Thank you for helping. Issues and pull requests are welcome in English or Chinese (中文同樣歡迎).

## Ways to help

- **Build a place.** A tower, an estate, a pier, a temple, a footbridge you cross every day. It can be one building, a street or a whole district, and it does not have to be famous. The [ideas list](docs/WISHLIST.md) is only a starting point.
- **Correct a place.** Local knowledge is the hardest thing to get from photographs. If an entrance is on the wrong side or a roof garden is on the wrong floor, open a "Correct a landmark" issue or fix it.
- **Improve the atlas.** Map interaction, performance, mobile behaviour, accessibility, tooling.

## Before you start

You do not need permission, and nothing is reserved. If you want to let others know what you are working on, open an **I'm building this** issue; it is optional and only helps avoid two people doing the same tower. If two versions of a place do arrive, the more accurate one is merged and the other can improve it.

## Working with an agent

Most models here were written by coding agents following a shared playbook, and you are welcome to work the same way with your own agent and your own usage allowance.

- [AGENTS.md](AGENTS.md) is the entry point. Codex reads it directly; Claude Code reads it through [CLAUDE.md](CLAUDE.md).
- [studio/PLAYBOOK.md](studio/PLAYBOOK.md) explains how to choose a method for each kind of structure and how to establish scale.
- [studio/EVOLUTION.md](studio/EVOLUTION.md) is the lessons library. `npm run studio -- find <id or keyword>` searches it, so earlier mistakes are not repeated.
- [studio/landmarks/boc.md](studio/landmarks/boc.md) documents the Bank of China Tower, the accepted reference for fidelity.

Working by hand is equally fine. The steps and the bar are the same.

## Adding a landmark

Everything lives in `src/`, which is plain JavaScript loaded by `src/index.html` with no build step.

1. **Register it** in `src/landmarks.js`: id, names, district, year, WGS84 coordinates (longitude first), heading, height, breadth, a one-line description, credit, and source links. Add `builtBy:"your name"` so the model viewer credits you.
2. **Write the generator** in `src/<name>.js`. It defines one global function that returns a `THREE.Group` in metres, with +X east, +Y up and +Z south before the heading is applied. It receives `"map"` when building for the map layer and nothing for the single-model viewer, so the map version can be lighter. Give groups meaningful names.
3. **Wire it up**: add the function to `src/models.js`, and a `<script defer>` tag to `src/index.html` before `models.js`.
4. **Add views** (optional) to `presetsByPlace` in `src/app.js`, and list ground or street groups that should not be clickable in the `landscape` set there.
5. **Add a thumbnail** at `src/thumbs/<id>.png`.
6. **Keep notes**: `npm run studio -- init <id>` creates `studio/landmarks/<id>.md` from the acceptance template. Record what was measured, what was derived from drawings, and what was estimated from photographs. Add a paragraph to [docs/landmark-notes.md](docs/landmark-notes.md).

Run `npm start` and check the landmark on the map and in the viewer, at desktop and phone width.

## The bar

- **Recognisable from the street, the side, the entrances and the roof**, not only from one postcard angle.
- **Honest about accuracy.** Say which dimensions are measured, which are scaled from drawings, and which are estimates. Do not invent survey figures.
- **Procedural and original.** Geometry and textures are generated in code. Do not commit third-party meshes, drawings or photographs; record sources as links. Small generated assets from Blender scripts are fine if the script is included (see `studio/tools/`).
- **Signage as it stands.** Permanent names and signs on a building may be depicted. Use original placeholder artwork for posters, advertisements and artworks.
- **Interface text in Traditional Chinese**, matching the rest of the atlas.
- **It still runs well.** Reuse geometries and materials so parts can be batched; the map view may be simpler than the single-model view.

## Before opening a pull request

```sh
npm install
npm test
npm run studio -- check
npm run build
```

Include screenshots of the map view and the single-model view. For a change to an existing landmark, show the same camera before and after. Keep a pull request to one landmark or one topic.

Reviews are done by the maintainer in spare time and can take a while. Deployment to the public site is handled by the maintainer after merge.

## Licence

By contributing you agree that your contribution is released under the [MIT licence](LICENSE).
