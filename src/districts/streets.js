// Street surfaces that lie between landmarks (src/districts/ground/). `box` is west, north, east and
// south in metres from `coordinates`; the surface fades into the map along it. `blocks` is the area
// where the ordinary buildings are modelled as well (docs/blocks.md). `scripts` are fetched on
// approach; `planting` holds the street trees, grown from the shared `props`, and the rest stands without
// them; the site build packs every file named here. `paving` is what the pavements are laid with (brick, or
// concrete slabs when it is left out) and `kerb` how wide the kerbstones are.
window.HK_STREETS=[
  {id:"central-west",coordinates:[114.1575,22.2864],box:[-540,-420,640,500],blocks:[-463,-300,640,434],props:["grove"],
    scripts:["districts/ground/surface.js","districts/ground/central-west.js",
      "districts/ground/blocks.js","districts/ground/central-west-blocks.js",
      "districts/ground/walkways.js","districts/ground/central-west-walkways.js"],
    planting:["districts/ground/trees.js","districts/ground/central-west-trees.js"]},
  {id:"jervois",coordinates:[114.1505,22.2855],box:[-135,-140,250,133],blocks:[-120,-115,105,105],paving:"brick",kerb:.22,
    scripts:["districts/ground/surface.js","districts/ground/jervois.js",
      "districts/ground/blocks.js","districts/ground/jervois-blocks.js",
      "districts/ground/fronts.js","districts/ground/jervois-fronts.js"]},
];
// The ordinary city from afar, fetched once the opening view stands.
window.HK_FAR_SCRIPTS=["districts/ground/far-city.js"];
