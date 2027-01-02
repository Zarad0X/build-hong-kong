// Street surfaces that lie between landmarks (src/districts/ground/). `box` is west, north, east and
// south in metres from `coordinates`; the surface fades into the map along it. `blocks` is the area
// where the ordinary buildings are modelled as well (docs/blocks.md). `scripts` are fetched on
// approach; `planting` holds the street trees, grown from the shared `props`, and the rest stands without
// them; the site build packs every file named here. Where the ordinary buildings end along a slanting street, `within` is the
// outline of that area inside `blocks`, corner by corner. Areas may overlap: a place belongs to the first area of this
// list that reaches it, and a later one fills only what is left around it. `paving` is what the pavements are laid with (brick, or
// concrete slabs when it is left out) and `kerb` how wide the kerbstones are;
// `asphalt` and `brick` do the same for its roads and its red pavements (surface.js);
// `leaves` darkens or shifts the leaves of its street trees, [red, green, blue], after a photograph.
// `doorsteps` names the parts of an area's fronts that belong before the door of a landmark: `of` by landmark, `from` the
// global in which the files <id>-<part>.js leave them, `kit` what they draw with, `bodies` by landmark the ordinary buildings under it
// (a podium), by OpenStreetMap number. The viewer of that landmark alone builds them.
window.HK_STREETS=[
  {id:"central-west",coordinates:[114.1575,22.2864],box:[-540,-420,640,500],blocks:[-463,-300,640,434],props:["grove"],
    scripts:["districts/ground/surface.js","districts/ground/central-west.js",
      "districts/ground/blocks.js","districts/ground/central-west-blocks.js",
      "districts/ground/walkways.js","districts/ground/central-west-walkways.js"],
    planting:["districts/ground/trees.js","districts/ground/central-west-trees.js"]},
  {id:"jervois",coordinates:[114.1505,22.2855],box:[-135,-113,250,133],blocks:[-120,-115,105,105],paving:"brick",kerb:.22,
    scripts:["districts/ground/surface.js","districts/ground/jervois.js",
      "districts/ground/blocks.js","districts/ground/jervois-blocks.js",
      "districts/ground/fronts.js","districts/ground/jervois-fronts.js"]},
  {id:"sheung-wan",coordinates:[114.1502,22.2864],box:[-400,-470,360,378],blocks:[-376,-460,380,330],
    within:[[-376,-335],[60,-335],[60,-460],[380,-460],[380,-300],[289,-300],[289,330],[234,323],[-105,162],[-130,166],[-172,158],[-244,152],[-300,106],[-376,72]],props:["grove"],
    scripts:["districts/ground/surface.js","districts/ground/sheung-wan.js",
      "districts/ground/blocks.js","districts/ground/sheung-wan-blocks.js","districts/ground/walkways.js","districts/ground/sheung-wan-walkways.js",
      "districts/ground/fronts.js","districts/ground/sheung-wan-fronts.js"],
    planting:["districts/ground/trees.js","districts/ground/sheung-wan-trees.js"]},
  {id:"admiralty",coordinates:[114.1646,22.2807],box:[-512,-520,526,510],blocks:[-442,-430,456,440],props:["grove"],
    scripts:["districts/ground/surface.js","districts/ground/admiralty.js",
      "districts/ground/blocks.js","districts/ground/admiralty-blocks.js",
      "districts/ground/walkways.js","districts/ground/admiralty-walkways.js",
      "districts/ground/fronts.js","districts/ground/admiralty-fronts.js"],
    planting:["districts/ground/trees.js","districts/ground/admiralty-trees.js"]},
  {id:"tst",coordinates:[114.1722,22.2972],box:[-420,-530,510,400],blocks:[-350,-462,345,262],within:[[-350,262],[-350,-250],[-55.1,-250],[-62.4,-356.2],[-16,-362],[-16,-446],[88,-461],[93,-432],[106,-426],[146,-428],[146,-380],[138,-336],[110,-321],[110.1,-274.2],[28.3,-268.6],[30,-250],[345,-250],[345,262]],props:["grove","bus","taxi"],leaves:[.62,.48,.95],asphalt:[1.4,1.28,1.13],
    scripts:["districts/ground/surface.js","districts/ground/sunk.js","districts/ground/tst.js",
      "districts/ground/blocks.js","districts/ground/tst-blocks.js",
      "districts/ground/fronts.js","districts/ground/old.js","districts/ground/tst-west.js","districts/ground/tst-east.js","districts/ground/tst-north.js","districts/ground/tst-one.js","districts/ground/tst-lanes.js","districts/ground/tst-park.js","districts/ground/tst-salisbury.js","districts/ground/tst-terrace.js","districts/ground/tst-garden.js","districts/ground/tst-museum.js","districts/ground/tst-kimberley.js","districts/ground/tst-signs.js","districts/ground/tst-fronts.js"],
    planting:["districts/ground/trees.js","districts/ground/tst-trees.js","districts/ground/tst-traffic.js"]},
  {id:"wan-chai",coordinates:[114.1730,22.2808],box:[-480,-640,490,330],blocks:[-463,-600,412,240],
    within:[[-463,-600],[412,-600],[412,193],[381,196],[346,199],[179,217],[161,219],[60,231],[27,234],[-418,218],[-463,216]],asphalt:[2.2,1.98,1.82],brick:[1.31,1.38,1.33],leaves:[.8,.72,1.5],props:["grove"],
    scripts:["districts/ground/surface.js","districts/ground/wan-chai.js",
      "districts/ground/blocks.js","districts/ground/wan-chai-blocks.js",
      "districts/ground/walkways.js","districts/ground/wan-chai-walkways.js",
      "districts/ground/fronts.js","districts/ground/wan-chai-signs.js","districts/ground/wan-chai-shrubs.js","districts/ground/wan-chai-kit.js",
      "districts/ground/wan-chai-works.js","districts/ground/wan-chai-garden.js","districts/ground/wan-chai-aprons.js","districts/ground/wan-chai-roads.js","districts/ground/wan-chai-podiums.js","districts/ground/wan-chai-fronts.js","districts/ground/wan-chai-shore.js"],
    planting:["districts/ground/trees.js","districts/ground/wan-chai-trees.js"]},
  {id:"east-tst",coordinates:[114.1797,22.2986],box:[-500,-560,500,526],blocks:[-427,-600,432,454],within:[[-427,-410],[118,-410],[118,-600],[432,-600],[432,454],[-427,454]],
    scripts:["districts/ground/surface.js","districts/ground/sunk.js","districts/ground/east-tst.js",
      "districts/ground/blocks.js","districts/ground/east-tst-blocks.js",
      "districts/ground/fronts.js","districts/ground/east-tst-signs.js","districts/ground/wan-chai-kit.js","districts/ground/east-tst-kit.js","districts/ground/east-tst-tunnel.js","districts/ground/east-tst-decks.js",
      "districts/ground/east-tst-forms.js","districts/ground/east-tst-shops.js","districts/ground/east-tst-gardens.js","districts/ground/east-tst-road.js","districts/ground/east-tst-museum.js","districts/ground/east-tst-podium.js","districts/ground/east-tst-shore.js",
      "districts/ground/walkways.js","districts/ground/east-tst-walkways.js"],
    props:["grove"],planting:["districts/ground/trees.js","districts/ground/east-tst-trees.js"],
    doorsteps:{from:"HK_EAST_SIDES",kit:["districts/ground/fronts.js","districts/ground/wan-chai-kit.js","districts/ground/east-tst-kit.js"],of:{"history-museum":["museum"],"hung-hom-station":["podium"]}}},
];
// What lays a piece of such a surface round one landmark in the viewer ("streets" in its landmark.json), with the area's own ground. The last
// of them also sets a landmark beside the one it is joined to ("beside").
window.HK_STREET_PIECE=["districts/ground/surface.js","districts/ground/piece.js"];
// The ordinary city from afar, fetched once the opening view stands.
window.HK_FAR_SCRIPTS=["districts/ground/far-city.js"];
