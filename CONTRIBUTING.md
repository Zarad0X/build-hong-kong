# Contributing to Build Hong Kong

Thank you for helping. Hong Kong is large, and nobody can model all of it alone.

- **Build a place.** A tower, an estate, a pier, a temple, a footbridge you cross every day. One building, a street or a whole district, famous or not. The [ideas list](docs/WISHLIST.md) is only a starting point.
- **Correct a place.** Local knowledge is the hardest thing to get from photographs. If an entrance is on the wrong side or a roof garden is on the wrong floor, open a "Correct a landmark" issue or fix it.
- **Improve the atlas or the way it is built.** Interaction, performance, tooling, and the instructions agents follow.

You do not need permission, and nothing is reserved. If you want others to know what you are working on, open an optional **I'm building this** issue.

## How the work is done

Almost every model here is written by a coding agent. Point yours (Claude Code, Codex or similar) at this repository; it reads [AGENTS.md](AGENTS.md), which is the full specification. Working by hand follows the same rules.

The standard is simple to state: **the model should match the real place as exactly as the evidence allows, and everything in it should trace back to evidence.** Nothing is invented to fill a gap. The work is a loop:

1. **Gather evidence**: photographs from every side, street-level and aerial imagery, drawings, measurements, official records. [studio/SOURCES.md](studio/SOURCES.md) lists places that have paid off before.
2. **Write the feature sheet** (`特徵表`) in the [working note](studio/templates/landmark.md) before building: what the model has to get right, with sizes, dated photographs and whether each is measured, seen or guessed. Mark with ★ what only this place has. `npm run plan -- <id>` checks it.
3. **Compare a rough model** (volumes, floors, openings, main colours) with at least three photographs: `npm run match -- <id> --rough cams.json`.
4. **Build the detail**, part by part. Sculpted or freeform parts are made in [Blender](studio/PLAYBOOK.md#blender-構件).
5. **Have it reviewed once, in full, by someone who did not build it** (a fresh agent with only the brief `npm run match` writes). Fix everything it lists in one go; the severe fixes go back to a reviewer, the others you check against the same photographs and say so. See [studio/QUALITY.md](studio/QUALITY.md#獨立複核).
6. **Record** what is still different or unverified.

A landmark begun before the feature sheet existed keeps the older form of note; nothing has to be rewritten.

Partial work is welcome if it says honestly how far it got.

## Tools

You need Node 22 or newer and Chrome, Chromium or Edge. Clone with `git clone --filter=blob:none` to skip old screenshots in the history, then run `npm ci` once.

```sh
npm run outline -- "Blue House Wan Chai"                  # find the building's outline on OpenStreetMap
npm run new -- blue-house 藍屋 "Blue House" way/153095930   # a starter model, standing on the map
npm run plan -- blue-house                                # the feature sheet, before anything is built
npm run references -- blue-house                          # photographs, recorded facts and articles
npm run context -- blue-house                             # what is mapped around it, and where
npm start                                                 # http://127.0.0.1:8765/#blue-house
npm run inspect -- blue-house                             # six-view sheet, screenshots, measurements, checks
npm run compare -- blue-house photo.jpg --bearing 200 --distance 40   # a photograph beside the model
npm run thumb -- blue-house                               # the list thumbnail
npm run links -- blue-house                               # every cited source still answers
npm run match -- blue-house                               # dated photographs beside the model from roughly the same side, for an independent reviewer
npm run ready                                             # every check CI runs, inspect, and a drafted PR description
```

Run any of them without arguments to see its options. Output goes to `shots/<id>/`, which is not committed. The registry fields, generator conventions and every command are described in [docs/architecture.md](docs/architecture.md).

## Before you open a pull request

- **No third-party files, no screenshots.** Photographs, drawings and meshes are for looking at: record them as links. Attach your own screenshots to the pull request.
- **One landmark or one topic.** Your landmark is one folder, `src/landmarks/<id>/`, with its thumbnail and working note. A change to shared code goes in its own pull request first; `npm run scope` checks this.
- **Fine on the map, and light.** Most visitors zoom in on the map and never open the viewer. The distant model has a budget; put scripts only the close model needs in `close/`. See [docs/architecture.md](docs/architecture.md) and [docs/realism.md](docs/realism.md).
- Interface text is in Traditional Chinese. Put the name you want credited in `builtBy`.

Run `npm run ready` and paste the description it drafts. The other bottom lines are in [AGENTS.md](AGENTS.md#底線). If fetching photographs fails behind a proxy, try `NODE_USE_ENV_PROXY=1`.

Reviews are done by the maintainer in spare time and can take a while. Deployment to the public site is handled by the maintainer after merge.

## Conduct

Be kind, be specific, and assume good faith. Disagreements about how a building looks are settled with sources.

## Licence

By contributing you agree that your contribution is released under the [MIT Licence](LICENSE).
