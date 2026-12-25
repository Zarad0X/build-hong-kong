// Windows with rooms behind them. Close-range only; this file says so if it is asked for on the map.
// See rooms-glass.js and docs/props.md.
window.HK_PROPS = window.HK_PROPS || {};
window.HK_PROPS.rooms = window.HK_PROPS.rooms || (() => { throw new Error("HK_PROPS.rooms is for close detail only: call it from close/*.js, and keep hk.glass for the map."); });
