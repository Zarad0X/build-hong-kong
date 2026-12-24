# Contributing to Build Hong Kong

Thank you for helping. Hong Kong is large, and nobody can model all of it alone.

- **Build a place.** A tower, an estate, a pier, a temple, a footbridge you cross every day. One building, a street or a whole district, famous or not. The [ideas list](docs/WISHLIST.md) is only a starting point.
- **Correct a place.** Local knowledge is the hardest thing to get from photographs. If an entrance is on the wrong side or a roof garden is on the wrong floor, open a "Correct a landmark" issue or fix it.
- **Improve the atlas or the way it is built.** Interaction, performance, tooling, and the instructions agents follow.

You do not need permission, and nothing is reserved. If you want others to know what you are working on, open an optional **I'm building this** issue.

## How the work is done

Almost every model here is written by a coding agent. Point yours (Claude Code, Codex or similar) at this repository; it reads [AGENTS.md](AGENTS.md), which is the full specification. Working by hand follows the same rules.

The standard is simple to state: **the model should match the real place as exactly as the evidence allows, and everything in it should trace back to evidence.** Nothing is invented to fill a gap. The work is a loop:

1. **Gather evidence**: photographs from every side, street-level and aerial imagery, drawings, measurements, official descriptions, map records. Search widely and on your own initiative; [studio/SOURCES.md](studio/SOURCES.md) lists places that have paid off before, as a starting point.
2. **List the facts** that evidence establishes, each with its source. That list is the specification.
3. **Plan and build by component.** Follow [the hybrid workflow](studio/HYBRID.md) for new models and refinements, including legacy entries. Fill the `專屬構件與工法` table in the [working note](studio/templates/landmark.md). Use Three.js for measured repetition and assembly. Sculpted ornaments, irregular junctions and freeform signature pieces require Blender and must appear in both close exterior and viewer. Justify a procedural-only choice with measurements and visual comparisons. Record missing evidence or unavailable tooling as unfinished work.
4. **Compare** the model with the real material from the same viewpoint and list every difference.
5. **Close the differences**, and compare again. Follow [the visual review procedure](studio/QUALITY.md). Before showing a first version, inspect the least convincing angle and fix visible errors. Check all six aspects in the note against at least three sources and three viewer angles. Record a spatial test with a local origin, direction and first-hit range in metres. The [cathedral](studio/landmarks/stjohn.md#交付複核) shows how to catch an accidentally sealed opening. New models and revisions need a current review in CI. Keep comparison images local.
6. **Record** what it rests on, what is still unverified, and what you learned.

Steps 2 to 6 live in the working note `studio/landmarks/<id>.md`, in the form of [the template](studio/templates/landmark.md); `npm run new` creates it. `npm test` checks that every evidence row has a link and every fact names its source and whether the model matches, with no 待填 placeholders left. `npm run studio -- notes <id>` runs the same check on its own.

Partial work is welcome if it says honestly how far it got.

## Tools

You need Node 22 or newer and Chrome, Chromium or Edge. Clone with `git clone --filter=blob:none` to skip old screenshots in the history, then run `npm ci` once.

```sh
npm run outline -- "Blue House Wan Chai"                  # find the building's outline on OpenStreetMap
npm run new -- blue-house 藍屋 "Blue House" way/153095930   # a starter model, standing on the map
npm run references -- blue-house                          # photographs, recorded facts and articles
npm run context -- blue-house                             # what is mapped around it, and where
npm start                                                 # http://127.0.0.1:8765/#blue-house
npm run inspect -- blue-house                             # six-view sheet, screenshots, measurements, checks
npm run hybrid -- k11                   # inspect an existing hybrid model, then use your own id
# After reviewing the recipe locally, use npm run hybrid -- k11 --rebuild with Blender.
npm run compare -- blue-house photo.jpg --bearing 200 --distance 40   # a photograph beside the model
npm run thumb -- blue-house                               # the list thumbnail
npm run links -- blue-house                               # every cited source still answers
npm run review -- blue-house                            # open shots/blue-house/review.html and record findings
npm run match -- blue-house                               # dated photographs beside the model from roughly the same side, for an independent reviewer
npm run ready                                             # every check CI runs, inspect, and a drafted PR description
```

Run any of them without arguments to see its options. Output goes to `shots/<id>/`, which is not committed. The registry fields, generator conventions and every command are described in [docs/architecture.md](docs/architecture.md).

The tools are aids, not limits. `references`, `outline` and `context` each fetch from one or two public sources; running them is not the same as having researched the place. If you can find better sources or a better way to check a model, use it, and add it to the repository so the next person has it too.

## Rules

- **No third-party files.** Photographs, drawings and meshes are for looking at. Record them as links; do not commit them, and do not upload a comparison image that contains someone else's photograph. Geometry and textures are generated in code.
- **Signage and public art as they stand.** Permanent names and signs on a building may be depicted. Artworks permanently installed in public and part of a place's identity, such as a sculpture in a plaza, should be modelled too, as accurately as the evidence allows, with the artist and title credited in the notes. Use original placeholder artwork for posters and advertisements, which change.
- **Stay in your own landmark.** A landmark is one folder, `src/landmarks/<id>/`: `landmark.json` (the register entry) and its scripts. Keep runtime scripts there. Original Blender rebuild scripts go in `studio/tools/` alongside the separate working note, thumbnail and source index updates. Do not add special cases for one landmark to `src/app.js`; describe it in `landmark.json` instead. Changes to shared code need their own explanation, and `npm test` rebuilds every landmark to show nothing else changed.
- **Keep the map light.** Scripts only the close-up and the viewer need (large data tables, interiors, statues, terrain) go in `src/landmarks/<id>/close/`; they download only when someone comes near. `npm test` checks every file in the folder root is used by the distant model and tells you what to move. The distant model also has a budget (triangles, draw calls, script size) in `tools/map-budget.json`; `npm run budget -- <id>` shows where yours stands. A new landmark gets 200,000 triangles, 150 draw calls and 100 KB; raising a recorded budget is allowed, but say why in the pull request. Close models get advice, not a limit: when the larger of the close exterior and the viewer passes 600,000 triangles, `npm test` prints a warning. Face count says little about fidelity; put detail into materials and textures first ([docs/realism.md](docs/realism.md)).
- **The map is flat.** The basemap has no terrain, so a hillside site is drawn on the map as if it were levelled: keep the ground of the distant model at street level and put slopes, long stairs and hills only in the viewer. `npm test` fails when more than 2,000 m² of scenery ground sits over 20 m above the map. See [docs/architecture.md](docs/architecture.md#地圖是平的).
- **Triangles for shape, realism from surfaces.** Spend geometry on the silhouette and the main forms, and make the large surfaces people see look real with textures, colour variation, weathering, matte against gloss and contact shadow. Parts under 0.3 m (tile caps, rivets, baluster balls) go into a texture, a primitive with a few segments, or nowhere. `npm test` fails when such small dense parts carry more than 25% of the viewer model's triangles; `npm run inspect` and `npm run detail -- <id>` show where the triangles go. Read [docs/realism.md](docs/realism.md) before you start.
- **No screenshots in the repository.** Attach them to the pull request instead, and link them from notes. Committed images are limited to catalogue thumbnails, the page icon, the share card and `docs/images/`; `npm test` enforces it.
- **Interface text in Traditional Chinese.**
- **Fine on the map, not only in the viewer.** Most visitors look at a landmark by zooming in on the map. A generator builds three models: a light one for the distant map, and two full ones, for the map up close and for the viewer, which must look alike. `closeUp` in the registry entry turns this on, and `npm run inspect` checks it. See [docs/architecture.md](docs/architecture.md).

## Pull requests

```sh
npm run inspect -- <id>
npm test
npm run studio -- check
npm run build
```

Attach `sheet.png`, `map-top.png`, a map screenshot and a viewer screenshot from `shots/<id>/` to the pull request description (drag them in; do not commit them). Before opening it, have someone who did not build the model (a fresh agent with [studio/prompts/photo-match-reviewer.md](studio/prompts/photo-match-reviewer.md)) compare it with dated photographs of the same place through `npm run match -- <id>`, item by item against the [standard](studio/QUALITY.md#通用標準) (never against another landmark); fix what fails, have a reviewer confirm the fixes, and record the result with `npm run match -- <id> --note` (see [studio/QUALITY.md](studio/QUALITY.md#獨立實景對照與精修)). If fetching photographs fails behind a proxy, try `NODE_USE_ENV_PROXY=1`. Fill in the notes file at `studio/landmarks/<id>.md`, put the name you want credited in `builtBy`, and write the reader-facing paragraph in `src/landmarks/<id>/about.md` and your sources in `src/landmarks/<id>/sources.json` and `sources.md`. The maintainer gathers these into [docs/landmark-notes.md](docs/landmark-notes.md), [research/SOURCES.md](research/SOURCES.md) and [research/sources.json](research/sources.json) with `npm run index` after merging; do not edit those three files in a landmark pull request, so landmark pull requests do not conflict with each other. One landmark or one topic per pull request: a pull request that changes a landmark and shared code (`src/app.js`, `src/shared/`, `tools/`, the docs) fails `npm run scope`, which CI runs. Put the shared change in its own pull request first.

Reviews are done by the maintainer in spare time and can take a while. Deployment to the public site is handled by the maintainer after merge.

## Conduct

Be kind, be specific, and assume good faith. Disagreements about how a building looks are settled with sources.

## Licence

By contributing you agree that your contribution is released under the [MIT Licence](LICENSE).
