// Weathering for walls and roofs. Close-range only; this file says so if it is asked for on the map.
// See weather-surfaces.js and docs/props.md.
window.HK_PROPS = window.HK_PROPS || {};
window.HK_PROPS.weather = window.HK_PROPS.weather || (() => { throw new Error("HK_PROPS.weather is for close detail only: call it from close/*.js."); });
