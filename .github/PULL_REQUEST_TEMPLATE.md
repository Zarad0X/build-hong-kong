<!-- `npm run ready` runs every check and drafts this description in shots/pull-request.md. -->

## What this changes

<!-- Landmark id and name, or the bug / behaviour being changed. Link the related issue if there is one. -->

## How far it got

<!-- For a landmark: which sides and parts were checked against real material, what is still different or unverified, and why. -->

## Evidence

<!-- Drag in from shots/<id>/ after `npm run inspect -- <id>`: sheet.png, map-top.png, map.png and viewer.png. Attach them here; do not commit them. For a change to an existing landmark, the same view before and after. Link the reference material rather than uploading it. -->

## Photo match

<!-- Paste the 差異清單 from studio/landmarks/<id>.md (npm run match -- <id> --note): the number of rounds, the date of the real state the model follows, and each difference with its severity and status. Say who reviewed it (not the builder). No photographs. -->

Rounds: <!-- 對照輪數 -->

## Checklist

- [ ] Everything in the model traces to evidence listed in `studio/landmarks/<id>.md`; nothing was invented to fill a gap
- [ ] The model was compared with real material from the same viewpoints, and the differences found are listed in the notes
- [ ] An independent reviewer compared it with dated photographs (`npm run match`); no severe difference is open, and the 差異清單 and round count are above
- [ ] Review signature parts, method choices and comparisons in the [hybrid workflow](../studio/HYBRID.md). For Blender assets include the version and local `npm run hybrid -- <id> --rebuild` result.
- [ ] `npm run inspect -- <id>` reports no failures; `npm test`, `npm run studio -- check` and `npm run build` pass
- [ ] No third-party photographs, drawings or meshes are committed or uploaded
- [ ] Screenshots are attached to this pull request, not committed
- [ ] Only `src/landmarks/<id>/`, `src/thumbs/<id>.png` and the associated notes, offline recipes and sources changed; any change to shared code is explained above
- [ ] Scripts only the close-up or viewer use are in `src/landmarks/<id>/close/`
- [ ] The distant model is within the map budget; if `tools/map-budget.json` changed, the reason is given above
