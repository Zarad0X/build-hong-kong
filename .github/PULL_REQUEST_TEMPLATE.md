## What this changes

<!-- Landmark id and name, or the bug / behaviour being changed. Link the related issue if there is one. -->

## Stage

<!-- For a landmark: Draft 初稿, Recognisable 可辨認, or a step towards Finished 定稿. See CONTRIBUTING.md. -->

## Evidence

<!-- From shots/<id>/ after `npm run inspect -- <id>`: sheet.png, map.png and viewer.png. For a change to an existing landmark, the same view before and after. Paste the tool's printed summary if it has warnings, and say why each is acceptable. -->

## Checklist

- [ ] `npm run inspect -- <id>` reports no failures, and I opened the images and compared them with the real place
- [ ] `npm test`, `npm run studio -- check` and `npm run build` pass
- [ ] Clicked the landmark on the map, tried each view, and looked at it at phone width
- [ ] Sources are links in `src/landmarks.js`; no third-party drawings, photographs or meshes are committed
- [ ] `studio/landmarks/<id>.md` says what was measured, what was estimated and what was not tested
