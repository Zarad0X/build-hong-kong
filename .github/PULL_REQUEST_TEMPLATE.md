<!-- `npm run ready` runs every check and drafts this description in shots/pull-request.md. -->

## What this changes

<!-- Landmark id and name, or the bug / behaviour being changed. Link the related issue if there is one. -->

## How far it got

<!-- For a landmark: which sides and parts were checked against real material, what is still different or unverified, and why. -->

## Evidence

<!-- Drag in from shots/<id>/ after `npm run inspect -- <id>`: sheet.png, map-top.png, map.png and viewer.png. Attach them here; do not commit them. For a change to an existing landmark, the same view before and after. Link the reference material rather than uploading it. -->

## Photo match

<!-- npm run ready fills this in from the 差異清單 of studio/landmarks/<id>.md: rounds, model version, items not judged for want of photographs. Say who reviewed each round and how they were kept apart from the builder. No photographs. -->

## Checklist

- [ ] Everything in the model traces to evidence listed in `studio/landmarks/<id>.md`; nothing was invented to fill a gap
- [ ] The model was compared with real material from the same viewpoints, and the differences found are listed in the notes
- [ ] An independent reviewer compared it with dated photographs (`npm run match`); every item of the [standard](../studio/QUALITY.md#通用標準) that applies passes on this version of the model, and fixes were confirmed by a reviewer, not the builder
- [ ] Review signature parts, method choices and comparisons in the [hybrid workflow](../studio/HYBRID.md). For Blender assets include the version and local `npm run hybrid -- <id> --rebuild` result.
- [ ] `npm run inspect -- <id>` reports no failures; `npm test`, `npm run studio -- check` and `npm run build` pass
- [ ] No third-party photographs, drawings or meshes are committed or uploaded
- [ ] Screenshots are attached to this pull request, not committed
- [ ] Only `src/landmarks/<id>/`, `src/thumbs/<id>.png` and the associated notes, offline recipes and sources changed; any change to shared code is explained above
- [ ] Scripts only the close-up or viewer use are in `src/landmarks/<id>/close/`
- [ ] Every loosened limit that `npm run scope` lists (wider probe, higher budget, refreshed exemption) has its reason above
- [ ] The distant model is within the map budget; if `tools/map-budget.json` changed, the reason is given above
