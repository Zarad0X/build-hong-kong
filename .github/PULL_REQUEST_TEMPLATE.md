## What this changes

<!-- Landmark id and name, or the bug / behaviour being changed. Link the related issue if there is one. -->

## How far it got

<!-- For a landmark: which sides and parts were checked against real material, what is still different or unverified, and why. -->

## Evidence

<!-- From shots/<id>/ after `npm run inspect -- <id>`: sheet.png, map-top.png, map.png and viewer.png. For a change to an existing landmark, the same view before and after. Link the reference material rather than uploading it. -->

## Checklist

- [ ] Everything in the model traces to evidence listed in `studio/landmarks/<id>.md`; nothing was invented to fill a gap
- [ ] The model was compared with real material from the same viewpoints, and the differences found are listed in the notes
- [ ] `npm run inspect -- <id>` reports no failures; `npm test`, `npm run studio -- check` and `npm run build` pass
- [ ] No third-party photographs, drawings or meshes are committed or uploaded
