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
- [docs/architecture.md](docs/architecture.md) describes the registry fields, the generator conventions and the tools.

Working by hand is equally fine. The steps and the bar are the same.

## Adding a landmark

You need Node 22 or newer and Chrome, Chromium or Edge. Run `npm ci` once; there is nothing else to install.

Start from the building's outline on OpenStreetMap:

```sh
npm run outline -- "Blue House Wan Chai"     # lists matching outlines with their way numbers
npm run outline -- 153095930                 # centre, heading, which way each side faces, outline in metres
npm run new -- blue-house 藍屋 "Blue House" way/153095930
npm start
```

`npm run new` takes a short lowercase id, the Chinese name, the English name, and either `way/<number>` or `<longitude>,<latitude>`. It writes a starter generator at `src/<id>.js`, registers it, and creates working notes at `studio/landmarks/<id>.md`. Open http://127.0.0.1:8765/#blue-house and a plain grey block is already standing on the map in the right place. From there you normally edit two files:

- **`src/<id>.js`**, the generator. It returns a `THREE.Group` in metres with +X east, +Y up and +Z south, origin on the ground at the centre of the footprint. It receives `"map"` on the map, where the model should be lighter, and nothing in the single-model viewer. The starter file explains the conventions in its comments.
- **The entry in `src/landmarks.js`**: names, district, year, heading, height, breadth, a one-line description, credit, source links, your name in `builtBy`, and the viewer buttons in `views`. Every field is described in [docs/architecture.md](docs/architecture.md).

You should not need to touch `src/app.js`. Source links go in the entry's `sources`; that is the only place they are required.

The grey city blocks around your model are generated from the base map. Any block standing within about 6 m of your clickable geometry is removed automatically, so if you model only the main building its neighbours stay as grey blocks, and if you model the neighbours too, theirs give way.

## Seeing what you built

```sh
npm run inspect -- blue-house
```

This checks the registry entry, builds the model both ways, and writes to `shots/blue-house/`:

- `sheet.png`: the four sides, a three-quarter view and the roof plan of the same model, each labelled with the compass direction it really faces. Compare it face by face with photographs of the real place. This is the quickest way to catch a wrong proportion or a missing wing.
- `map-top.png`: straight down with north up. Is the model on its own plot, and does its front face the right street? The front of a model is its +Z side.
- `viewer.png`, `viewer-phone.png`, `map.png`, `map-phone.png` and one image per view: the atlas as a visitor sees it.

It also clicks the model on the map to confirm it opens, and prints the model's real size, triangle and mesh counts, and warnings, for example when the model is not standing on the ground or its height disagrees with the registry. Fix every `FAIL`; read every `warn`. The tool can measure, but it cannot tell whether the model looks like the place. That part is yours.

## Checking it against the real place

This step is not optional. A model that passes every automatic check can still be the wrong building.

```sh
npm run compare -- blue-house photo.jpg --bearing 200 --distance 40
```

Give it a photograph of the real place (a file or a URL) and roughly where the photographer stood: `--bearing` is the compass direction from the building to the camera, so 180 means the camera was due south of it, and `--distance` is in metres. It writes `shots/blue-house/compare-*.jpg` with the photograph, the model seen from the same spot, and the two blended. `--eye`, `--fov`, `--aim`, `--pan` and `--tilt` refine the camera; run it with no arguments for the full list.

First change only the camera numbers until the outlines agree. After that, every remaining difference is the model's. Count storeys and bays, and compare the roof line, the openings, the setbacks and where the entrance is. Fix the model and compare again. Record each photograph's link, the command and what you found in the notes file.

Use photographs from at least two different directions before calling a landmark Recognisable. Photographs are for looking at only: do not commit them, and do not upload a comparison image that contains someone else's photograph.

## Real details, in their real places

```sh
npm run context -- blue-house
```

lists what OpenStreetMap has mapped around the landmark, in the model's own metres: entrances, named streets and which side they are on, tram lines, bus stops, steps, footbridges, trees, street lamps and neighbouring buildings. The full data goes to `shots/blue-house/context.json`.

Every tree, lamp, sign, railing, bus stop or tram you add should be something that is really there, placed where it really is, with the evidence noted: a map record, a photograph or an official source. Do not scatter generic props to make a scene look busier. If you are not sure something exists, leave it out and say so.

## Finishing

When it looks right, `npm run thumb -- blue-house` writes the thumbnail for the list. Until you do, the list shows a blank placeholder.

For a neighbouring building, a courtyard or the street in front, `npm run outline -- <way> --in blue-house` gives its outline in your model's coordinates.

## The bar

Contributions can land in stages. Say which one you reached.

| Stage | What it means |
|---|---|
| **Draft** 初稿 | Right place, right heading, right overall size. Main massing, roof shape and the most obvious openings are there. `inspect` reports no failures, and you have compared it with at least one photograph. |
| **Recognisable** 可辨認 | Entrances where they really are, facade rhythm, main materials and immediate surroundings. Someone who knows the place recognises it from the street, the side and the roof. Compared with photographs from at least two directions; storey and bay counts match. |
| **Finished** 定稿 | Holds up in close-up: joints, lettering, reflections, planting, interiors where visible. The references are the [Bank of China Tower](studio/landmarks/boc.md), the Mandarin Oriental and the ICC. The maintainer marks a landmark finished. |

A draft is a welcome pull request. Someone else, or you, can take it further later.

At every stage:

- **Honest about accuracy.** Say which dimensions are measured, which are scaled from drawings, and which are estimates. Do not invent survey figures.
- **Procedural and original.** Geometry and textures are generated in code. Do not commit third-party meshes, drawings or photographs; record sources as links. Small generated assets from Blender scripts are fine if the script is included (see `studio/tools/`).
- **Signage as it stands.** Permanent names and signs on a building may be depicted. Use original placeholder artwork for posters, advertisements and artworks.
- **Interface text in Traditional Chinese**, matching the rest of the atlas.
- **It still runs well.** Reuse geometries and materials so parts can be merged; keep the map version lighter than the viewer version.

## Before opening a pull request

```sh
npm run inspect -- <id>
npm run thumb -- <id>
npm test
npm run studio -- check
npm run build
```

Attach `sheet.png`, `map-top.png`, a map screenshot and a viewer screenshot from `shots/<id>/`. Put the name you want credited in `builtBy`. If the place was on the [ideas list](docs/WISHLIST.md), delete it there. Anything you could not test, such as a real phone, say so rather than leaving it out. For a change to an existing landmark, show the same view before and after. Add a paragraph about the place to [docs/landmark-notes.md](docs/landmark-notes.md), and keep a pull request to one landmark or one topic.

Reviews are done by the maintainer in spare time and can take a while. Deployment to the public site is handled by the maintainer after merge.

## Licence

By contributing you agree that your contribution is released under the [MIT licence](LICENSE).
