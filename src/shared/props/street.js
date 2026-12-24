// Street materials. They are close-range only; this file says so if they are asked for on the map.
// See street-surfaces.js and docs/props.md.
window.HK_PROPS = window.HK_PROPS || {};
window.HK_PROPS.street = window.HK_PROPS.street || (() => { throw new Error("HK_PROPS.street is for close detail only: call it from close/*.js."); });
