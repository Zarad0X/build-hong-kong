/* HKUST close-tier University Road & Piazza street furniture (powered by HK_PROPS.roadside).
 * Positions grounded in dated photographs (02.jpg 2022, 06.jpg 2013, 17.jpg 2011, 18.jpg 2010, 27.jpg 2005)
 * and OpenStreetMap context (shots/hkust/context.json):
 *   - Tubular pedestrian guardrails along University Road & Piazza edge
 *   - Street lighting columns along University Road drop-off approach
 *   - Litter bins, fire hydrants, gully grates & manhole covers along circular drop-off kerb & University Rd
 *   - Worn road lane & kerb markings along University Road
 *   - Low uplight fixtures around the Sundial stepped forecourt (17.jpg, 27.jpg)
 */
window.hkustStreet = function hkustStreet(ctx) {
  const {hk, Y_PIAZZA, SUN_X, SUN_Z, groups} = ctx;
  const PI = Math.PI;
  const {gContext} = groups;
  const r = window.HK_PROPS.roadside({hk, group: gContext, seed: "hkust-university-rd"});

  const Y_RD = Y_PIAZZA - 0.14;
  const Y_KERB = Y_PIAZZA;

  // 1. University Road worn white center dashed lane line & yellow kerb lines (extended past Gate island to x = -92)
  r.line([[-92, 86.4], [48, 86.4]], {y: Y_RD, color: "white", width: 0.12, dash: 2.2, gap: 4.0});
  r.line([[-92, 91.6], [48, 91.6]], {y: Y_RD, color: "yellow", width: 0.12});
  r.line([[-92, 81.2], [-22, 81.2]], {y: Y_RD, color: "yellow", width: 0.12});
  r.line([[22, 81.2], [48, 81.2]], {y: Y_RD, color: "yellow", width: 0.12});

  // 2. Standard HK tubular pedestrian guardrails along University Road sidewalk & Piazza perimeter
  r.rail([[-92, 92.6], [-32, 92.6]], {y: Y_KERB, height: 1.04});
  r.rail([[30, 92.6], [48, 92.6]], {y: Y_KERB, height: 1.04});
  r.rail([[-46, 73.5], [-40, 73.5]], {y: Y_KERB, height: 1.04});

  // 3. Street lighting columns along University Road drop-off approach (clear of Gate Monument view!)
  for (const lx of [-54, -36, -12, 14, 34]) {
    r.lamp(lx, 92.2, PI, {y: Y_KERB, height: 8.8, reach: 1.6});
  }

  // 4. Red freshwater fire hydrants & litter bins
  r.hydrant(-44.0, 92.0, {y: Y_KERB, color: "red"});
  r.hydrant(24.0, 92.0, {y: Y_KERB, color: "red"});
  r.bin(-40.5, 91.9, PI, {y: Y_KERB, color: 0x265c8c});
  r.bin(22.0, 62.5, 0, {y: Y_KERB, color: 0x265c8c});
  r.bin(-22.0, 62.5, 0, {y: Y_KERB, color: 0x265c8c});

  // 5. Gully grates & iron manhole covers along the Sundial drop-off kerb & University Road (17.jpg!)
  for (let i = 0; i < 8; i++) {
    const a = -1.25 + 2.50 * (i / 7);
    const gx = SUN_X + 19.1 * Math.sin(a);
    const gz = SUN_Z - 19.1 * Math.cos(a);
    r.grate(gx, gz, {y: Y_RD, turn: -a});
  }
  // West Sundial forecourt drainage grates directly matching 17.jpg bottom foreground!
  r.grate(-3.2, 82.5, {y: Y_RD, turn: 0});
  r.grate(-0.6, 82.6, {y: Y_RD, turn: 0});
  r.grate(4.8, 82.2, {y: Y_RD, turn: 0});
  r.cover(-18.5, 85.4, {y: Y_RD, size: 0.72});
  r.cover(18.5, 85.4, {y: Y_RD, size: 0.72});
  r.cover(-36.0, 88.2, {y: Y_RD, size: 0.68, turn: 0.15});

  // 6. Tactile crossing plates at the North Gate bus bay crossing
  r.tactile(-22.2, 76.2, {y: Y_KERB, count: 5, turn: 0.10});

  // 7. Ground uplight floodlights ringing the Sundial forecourt apron (17.jpg, 27.jpg)
  for (const a of [-0.85, 0.85, 2.55, -2.55]) {
    const ux = SUN_X + 10.6 * Math.sin(a);
    const uz = SUN_Z - 10.6 * Math.cos(a);
    r.floodlight(ux, Y_PIAZZA + 0.04, uz, -a, 0.55);
  }

  r.finish("hkust_roadside");
};
