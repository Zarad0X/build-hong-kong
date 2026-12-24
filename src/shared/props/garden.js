// Garden planting. The plants are close-range only; this file says so if they are asked for on the map.
// A distant garden is a few green shapes of the landmark's own. See garden-plants.js and docs/props.md.
window.HK_PROPS = window.HK_PROPS || {};
window.HK_PROPS.garden = window.HK_PROPS.garden || (() => { throw new Error("HK_PROPS.garden is for close detail only: call it from close/*.js."); });
