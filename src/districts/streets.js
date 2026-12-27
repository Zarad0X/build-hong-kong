// Street surfaces that lie between landmarks (src/districts/ground/). `box` is west, north, east and
// south in metres from `coordinates`; the surface fades into the map along it. `blocks` is the area
// where the ordinary buildings are modelled as well (docs/blocks.md). `scripts` are fetched on
// approach, with the shared `props` its trees are grown from; the site build packs every file named here.
window.HK_STREETS=[
  {id:"central-west",coordinates:[114.1575,22.2864],box:[-540,-420,640,500],blocks:[-463,-300,640,434],props:["grove"],
    scripts:["districts/ground/surface.js","districts/ground/central-west.js",
      "districts/ground/blocks.js","districts/ground/central-west-blocks.js",
      "districts/ground/trees.js","districts/ground/central-west-trees.js"]},
];
