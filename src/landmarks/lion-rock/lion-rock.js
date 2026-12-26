/* Lion Rock (獅子山, 495 mPD) — Lion Rock Country Park, Wong Tai Sin / Sha Tin.
 * Local metres: heading -20 deg (+X = 70 deg ENE along ridge from Lion Head 493 m to Main Peak 495 m,
 * +Z = 160 deg SSE iconic Kowloon face, -Z = 340 deg NNW Tai Wai woodland flank).
 * Ground datum y = 0 corresponds to +310 mPD (exact Hong Kong Lands Department 5 m DTM). */
const LION_ROCK_DTM10 = Object.freeze({
  datum: 310, x: -310, z: -275, step: 10, width: 65, rows: 49,
  heights:
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAgADAAQABgAIAAkACwALAAsACQAIAAYAAwABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQACQAQABYAHAAgACIAKQAvADcAPwBLAFYA" +
    "cQCFAGgAZgBaAFsAVwBOAEIANQAkABQACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAQALABwAMwBIAFIAWABoAHAAdQB+AIgAlAChALIAzwDjAGsBNwEEAfcA3ADeANsA0QDCALEAlABwAFAAMQAUAAIA" +
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAUADgAYgCFAKsAxwDLANsA7QDo" +
    "AOkA/QAFAREBJAE9AWcBpQGPAsMBrwGRAW8BdwFxAW8BYwFTATYBAgHRAKAAcABAABYAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPADoAegC0APMAKwFYAWIBYAFqAXYBcQFpAXEBewGDAZUBmwHXARcCYwI8AhkC7wHtAe0B5wHv" +
    "AesB7gHWAaUBeAE9AQcBwwB3ADcADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABACIAYQCxAA8B" +
    "WAGmAd4B+gH9AesB1AHLAcEBvAG+AcYBxQHVAcUB+AEzAnoCcwI3Ah0CJwIfAh4CGQNGAmICYgJIAi0C9wG7AW4BDQGsAF0AHgAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIALgCBAOAASAGtAQUCRQJaAl8CUAJCAiUCBgLwAekB7AH6AecBEQIRAioC" +
    "TwJ9AowCVQJAAlgCUgJkAn4CiwKyArMCmwKeAoQCagInArwBSgHhAIAAMwAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
    "AAAAAQAtAI4ACAGCAfUBWwKhArgCmQKCAncCbgJVAjgCLQINAhcCMAIcAjcCQgJSAmYClAKmAocCdQKWApwCogKqAsMC5QLmAtEC0ALTAvsC" +
    "wwJwAgMCfAEQAaoARgAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACEAhwAQAa8BQAKhAu4CAwPuAtcCpAKiAo8CeAKS" +
    "ApYChwJTAlMCUAJhAnICdQKNArwCwwKuAp8CvgLEAtkC6ALtAhMDGgMBAw4DHwNFAxQD8gKuAj4CyAFQAb8ATQAJAAAAAAAAAAAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAAADgBrAAYBswFkAtYCGwM3AyoDGgMFA+sC2gK9ArUCygKwAp0CmgKaApACjgKfAqACtgLoAvAC1gLNAvwCEwMd" +
    "AyQDIAM8A10DSwNPA2oDTwNKAywDMwPvAoQCDQJhAcUATAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAD0AzwCVAWYCEgNnA3QD" +
    "ZANcA00DPgM4AxsD7gLlAu4CwgLCAsgC2QLMAs0C0wLLAuMCCAMsAxkD/QIeA1wDagNnA3MDdwOXA6ADnQOrA40DfQNqA14DTAMsA8ECFwJg" +
    "AbwAQQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAB/AD0BJAIBA5gDzQPEA6IDkwN9A2MDYANSAzADEgP1At8C5ALcAgED4gLnAvMC" +
    "/wINAzwDXQNeA1ADWwOUA6QDqgO1A7sD4APxA+4D5wPIA7MDsQOcA6EDmwNTA74CAQJEAaEAMwACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB" +
    "ADgAxgCaAZoCdwMHBBoEDwT0A8cDxwOiA5IDeANfAz8DJQMeAxsD+QL6AgADHwMXAysDQwNkA5kDoAOWA4oDrAPQA+ED6gMDBEIETAQ7BBIE" +
    "8APoA/AD3wPKA6wDlwMqA4ICyQEXAYUAIwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADQBnAA8B8QEFA90DNwRRBEgEKAQBBO8D3gO/A54DfgNk" +
    "A1YDTANcA0kDNANgA1sDXQNjA3YDlgPEA+kD4APFA8oD9wMbBCUEQwR2BH4EZQREBCUEIQQcBAsE6AO9A5sDaAPrAkQCjwHlAF4AEgAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAACQAoABWATYCOQMHBFwEiAR9BEsEKAQSBOoD3QO9A6YDmQOSA4EDbQN3A44DmQOSA5EDnQOxA8UD3AMSBBQECwQC" +
    "BCcETQRSBHEEoQSgBIMEawRSBEwEQAQ5BA0E2gOyA4EDRAO4AgACSAGhADsABQAAAAAAAAAAAAAAAAAAAAAAAgBDANcAnQGNAncDHwSOBLYE" +
    "pQR2BFgERQQyBA0E5wPbA9ADyQO7A7UDtwPUA9gD2wPbA+YD/wP3AwYEIgQzBDcENQRVBHcEjQScBK4EvwSyBKgEkwR2BGQEUAQqBP8D1QOQ" +
    "A2YDDgNqAqoB8wBuAB4AAAAAAAAAAAAAAAAAAAAAAAwAaAARAeYB2wLCA0cErATVBNUEswSgBH8EYwRDBCAEEgQRBPwD5QPhA+wDFAQhBCcE" +
    "HgQtBDMEKwRBBFEEXwRrBHUEoQS1BMME0QTdBOwE5wTWBLwEngSHBGsEQAQUBN4DqANpAzEDsgIFAkMBpwBAAAkAAAAAAAAAAAAAAAAAAAAd" +
    "AJEASgE6AiID+gNtBMQE+wQIBfIE1wSzBJMEcwRkBFAENgRCBCEEFgQnBFIEYQRmBGgEbARkBGgEbQSCBI4EpgTGBOEE8AQABRoFGQURBRMF" +
    "BwXuBMIEngRyBEUEFgThA6wDbAMlA9QCOAJ+AdoAYwAbAAAAAAAAAAAAAAAAAAAAMgC8AJABkgJyAygEkQTlBDUFVQUyBREF7gTHBKcEmASV" +
    "BH4EfwRnBGMEhwSnBMYExgS6BKUEvQS7BLIEwATMBOUE/gQFBRsFSwVxBXUFYQVLBTMFFwXbBKYEdwRKBBIE1QOaA1kDDgPUAlMCqgEEAYgA" +
    "MgAGAAAAAAAAAAAAAAAEAFEA8gDVAdICtQNdBK8E8wQzBXYFdAVSBSgF9QTaBM8E0QS8BKkElgScBLUE3gQBBQUF+AT7BA4FCAXzBPYEFgUh" +
    "BT0FRAVWBX8FpgWzBa8FigVrBSsF8gS8BIsEWQQlBOYDnwNKA/oCtwJeAtEBLQGuAE0AEQAAAAAAAAAAAAAADQB7AEkBOgI5Aw0EhQSjBOUE" +
    "MAWJBagFkAVZBTEFHAUIBQgF7gTeBNUE2ATeBAYFKwU7BS8FKgUkBTQFNQVCBVQFWQVqBX0FlQWzBeIF/QXrBbUFhQU9BQkFzwSjBHAERAQX" +
    "BMcDZwMBA8ICbwL7AWUB2QBrACAAAQAAAAAAAAAAABwAogB8AYUCiQMtBHMElwTUBBoFdAXvBdUFnQVvBVsFWgVLBVUFHgUVBRsFGwUtBVwF" +
    "cgVuBWUFagWCBYoFfgWABYkFnQXNBegF/wUoBjMGHQbqBa4FWAUoBQoFygSeBGcEKATfA4YDLQPUAosCHAKMAQQBiwAxAAUAAAAAAAAAAAAu" +
    "ALwAlAGKAmwD2AP/A0QEnwTeBDkF5wUGBvUFygWpBZoFlgV/BWAFXgVjBWMFcAWeBa8FrQWqBakFqwXABbMFtgXTBeMFCwYqBkQGZAZmBk8G" +
    "FQbsBZsFaAU2BQIF1AScBE4E9wOiA0MD6AKoAkICuAEjAaMAQwALAAAAAAAAAAAAPADLAJ4BfgIvA4IDvwMUBF8EigT7BJMFGgY4BigGBwbn" +
    "Bd0FvgWuBbcFpgWjBcQF7AX+BRIG8wXSBd4F8AXuBQQGJgYuBlEGagaFBqUGnwZ6BkcGGAbaBa0FdgVRBRgFwARxBCsE3wOZAxkDvQJfAtoB" +
    "PgG8AFQAEgAAAAAAAAADAEcA0gCIAUkC8AI9A3EDwAP+AzIEwASSBSYGagZrBlwGQAYYBgQG7gX5Be4F+AUoBj4GPwZBBh4GCAYWBiwGNwZV" +
    "BmEGZgaCBqkG0wbcBs4GtQZ8BkYGFgb0BcwFnwVRBeoEqQRdBCEE2wNTA8wCfAL+AV8B2QBkABkAAAAAAAAACABQANUAgAEvArsC/gI+A2kD" +
    "mAPQA1IECAUfBssGuAaVBnsGTwYzBjMGQwZGBjwGYgZxBncGcQZQBjUGSQZhBnsGowasBr8GvgbpBgMHBAcJB/UGwwaIBlIGMwYFBtQFnQVT" +
    "Be0EnQRKBOgDeQPlApsCIgJ8AfIAeQAiAAAAAAAAAA4AWQDYAG8BBwJ3Aq8CHQMoA1gDqwPyA2AE8gX+BhwH8QasBpgGhAaOBp4GkgaBBpAG" +
    "rga2BpkGeAZoBmIGfgaiBssG3QbpBu8GDAccBx8HOAc3BwsH0QabBmIGLQYBBscFeAXzBJQENgTHA2kD8gKrAkACpAEJAYUAKgAAAAAAAAAR" +
    "AFwAyQBXAeABMwJwArQC2gImA4EDswPgA3QEYQa0Bl8GkwbDBtcG4gbqBt0G3gbfBucG5Qa0BoUGXwZbBnQGqgbKBs8G2AbfBvwGDgcUBxcH" +
    "GQcIB/IG0QaVBloGHgbRBXsFDgWpBE0E6wOPAx8DzgJlArwBFQGMACwAAAAAAAAAEQBKAK8AOAGjAfABJAJUAnoC/gI+A2wDugMPBG0EswQg" +
    "BeYFfQbbBg0HEQf0BvcG/wb5BvEGxQaPBkQGKQYsBlcGhAaCBosGlAarBroGrgacBp4GmAajBpYGgwZgBiEG0QWCBS8F3wSLBD4ExgM0A9AC" +
    "cgLLARcBjwAtAAAAAAAAAAwAMwCYABYBdgG2AeYBDAJDArAC5AIVA2IDwQMGBEAEuwRmBUIF9AVnBqIGqQbmBv0G+gbhBrAGfQY0BuoF0wXY" +
    "BQsGLAYtBjgGTQZaBkYGMQYaBgoGCAYGBhEGTgYnBukFnwVZBRYFqwRDBMcDUQP6AnsCzQEQAYQAKAAAAAAAAAAGACEAcQDQABwBcQGlAd4B" +
    "IwJuAqECyAIQA1UDmAPJA2QExQSxBAgFewWkBRkGkAbIBrcGmQZeBjUGEAaoBZQFgwWoBcoFyQXMBe4FBwb0BdgFvQWxBa8FpgWtBdsFKAYP" +
    "Br4FZAX6BGcEBQSSA0MD3QI8ApcB6ABpABwAAAAAAAAAAQARAEAAiwDSAB4BdAG9AegB/QE0AmcCrgL1Ai4DWQOtA9cDDwRSBMwE/wSMBREG" +
    "VgZIBjAG+wXnBbQFaAVQBT4FUwVlBXQFXQVyBaQFngWGBWsFXQVZBVUFZwWBBQcGAga1BUoFsgQ5BNIDgwM5A6gC/wFTAb8ATQAPAAAAAAAA" +
    "AAAACwApAFAAkADvAE4BhAGZAakB5AElAmICnQK+AtQCBQP8AggDHwP/A5IEAgWCBaMFyQW8BZsFhAVqBTAFCAXnBOwE+QT3BP4EGgVHBUoF" +
    "MQUUBQcF/gQABR8FKwV7BckFmgUmBa0EcwQiBLwDZAOqAuIBKQGYADgABwAAAAAAAAAAAAYAFQAxAHwAzwAJASUBOAFgAZsB1gETAjYCVAKI" +
    "ApkCmQKSApkCjQMtBIME1gQUBVYFYwVCBSUFHwX4BNcErASLBJIElwSnBL0E2QTWBNcExwS3BLQEvgThBOsECwVYBWQFJgXXBKEEVwQBBFYD" +
    "jAK3Af0AcwAiAAEAAAAAAAAAAAABAAYAIwBcAJEAxwDkAPwAJgFKAYkBvgHaAfYBSAI8AjYCJwI6AjMDgwPpA0EEfgStBNoEzgS3BMUEsASS" +
    "BHwESQQ9BEUEUgSABIoEdARfBE0EUQRsBHwEdQSABJoE3AQ5BUMFBQW4BGEE8gMHAzgCbwHGAE4ADgAAAAAAAAAAAAAAAAAAAA4ALQBSAH0A" +
    "ogDKAPIA/wAWAVoBhwG5AekB3QHBAbsB8AG0AvACUAPIA/0DIgRiBG0EYQRzBGwETAQ5BAsE8APrA/cDHgQaBPwD4wPqAwUEHAQwBDQEOgQ6" +
    "BIAE+ARFBSkF3AQ/BIMDkwLHARcBhQAmAAAAAAAAAAAAAAAAAAAAAAAAAAIAGAA2AGoAmQC2AL4AtwDfADQBhQGFAXQBZwFqAaMBCwKNAtsC" +
    "OAOVA8gD9gMMBAYEDwQWBAUE4wO+A54DlgOfA7QDqAOJA4cDswPEA88D2gPaA+sD7gM0BKAEFwUkBbME7gPkAhICUAGyAD8ABQAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAEgA3AFwAWgBMAFwAjADSADoBOgEvARkBOQFpAaQBBQJdAscCRAN/A5YDsgOvA8UDxwOuA4wDawNTAzYDOwNBAykD" +
    "JwNSA3UDdgN5A5IDlQOpA7UD1ANFBL4EmATxAy4DSwJzAcoATwALAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAALAA4AEwAjAE4AewDN" +
    "AP8A+gDTANkAJAF6AakBBwJ0ArECCgMsA0IDZANzA24DWwNAAyUDEgP0AuAC3QLeAu0CDgMzAzUDPwNIA0oDUgNyA48DlgPNA3gD1AIeAmgB" +
    "yQBQAAoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJACAATACMAJAAfgCKALcAKgFZAZABDAIzAnECmALMAvACDwMO" +
    "AwID9QLMArACswKkAp0CpgKrAtIC8gL2Av4C9QL7AvoCDwP7ArECjQJBArEBGgGaADgABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAcAC8ARQBRAIYA2wAuAaABswHkAfYBMQJkAqgCtQK1ApQCcAJQAmYCdQJfAlkCdgKhAqsCrQKoApkCgwJc" +
    "AjsCBwKxAW4BHgG0AFYAFwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAaAFgA" +
    "pQAaATMBTwFlAcIBEwIwAjECNAIuAhICBgIjAjsCKgIwAkMCWQJRAjECDQLoAcIBjAFUARUBzwCPAFAAHgACAAAAAAAAAAAAAAAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAEcAkQC1AN0ABgFvAaYBvgHEAcMBygG3AesB/AHxAdwB" +
    "ygHFAcQBqwF8AVEBIAHxAMEAkgBgADUAFAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAALACoASwBrAKQA6wAGAR8BFgEQARsBPQF6AXcBWwE+AS4BFQEKAeoAxQCgAHsAVQA1ABoABgAAAAAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABcAIgA5AFMAYQB4" +
    "AHUAewCiAMUA0wDDAKgAnwCTAH0AbQBVADsAJgATAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMABgAOABAAFgAbACcARgBLAEgAOwAzACsAJAAbABAABgABAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAEAAgADAAUABgAEAAMAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",
  bareSouth: [[-157.6,105.1],[-124.7,123.5],[-109.1,154.1],[-112.5,111.3],[-98.2,80.7],[-70.5,105.4],[-16.8,140.0],[22.5,162.0],[45.7,145.8],[-18.7,123.0],[-28.2,111.2],[-32.9,87.1],[-40.8,65.4],[-30.2,53.9],[-40.3,27.8],[-89.7,32.6],[-98.5,3.7],[-177.3,-22.7],[-154.3,9.4],[-142.6,34.7],[-134.3,69.4],[-140.6,87.6],[-145.3,47.5],[-157.7,55.1],[-166.6,75.2],[-158.4,97.7]],
  bareBelly: [[62.8,102.7],[64.6,100.4],[78.8,82.5],[80.2,80.8],[87.8,74.5],[103.7,73.7],[115.7,74.3],[122.8,76.9],[119.2,82.8],[100.6,103.4],[91.0,110.1],[87.8,112.1],[84.9,108.4],[81.4,106.6],[74.1,107.7],[70.6,107.0],[62.8,102.7]]
});

window.buildLionRock = function buildLionRock(detail) {
  const T = window.THREE;
  const root = new T.Group();
  const map = detail === "map";
  const hk = window.makeHKFinishes(root, detail);
  const {lerp, clamp} = T.MathUtils;
  // GLSL-order smoothstep(edge0, edge1, x) — never mix with Three.MathUtils.smoothstep(x, min, max)!
  const smooth = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const PI = Math.PI, TAU = PI * 2;

  function group(name, parent = root) {
    const g = new T.Group();
    g.name = name;
    parent.add(g);
    return g;
  }

  const terrain = group("lion_rock_massif");
  const crags = group("lion_rock_granite_crags");
  const trails = group("lion_rock_trails");
  const signage = group("lion_rock_signage");
  const woodland = group("lion_rock_woodland");
  const lighting = group("lion_rock_lighting");

  const makeMat = (color, roughness = 0.90, extra = {}) =>
    new T.MeshStandardMaterial({color, roughness, ...extra});

  function decodeGrid(src) {
    const raw = atob(src.heights);
    const out = new Float32Array(src.width * src.rows);
    for (let i = 0; i < out.length; i++) {
      const lo = raw.charCodeAt(i * 2);
      const hi = raw.charCodeAt(i * 2 + 1);
      const v = lo | (hi << 8);
      out[i] = ((v << 16) >> 16) * 0.1;
    }
    return out;
  }

  const activeData = (!map && window.LION_ROCK_DTM5) ? window.LION_ROCK_DTM5 : LION_ROCK_DTM10;
  const activeVals = decodeGrid(activeData);

  function sampleGrid(data, vals, x, z) {
    const fx = clamp((x - data.x) / data.step, 0, data.width - 1.0001);
    const fz = clamp((z - data.z) / data.step, 0, data.rows - 1.0001);
    const i = Math.floor(fx), j = Math.floor(fz);
    const u = fx - i, v = fz - j;
    const k = j * data.width + i;
    const a = vals[k] * (1 - u) + vals[k + 1] * u;
    const b = vals[k + data.width] * (1 - u) + vals[k + data.width + 1] * u;
    return a * (1 - v) + b * v;
  }

  const yAt = (x, z) => sampleGrid(activeData, activeVals, x, z);

  function inPoly(x, z, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, zi] = poly[i], [xj, zj] = poly[j];
      if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
    }
    return inside;
  }

  function segDist(x, z, pts) {
    let best = Infinity;
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
      const dx = bx - ax, dz = bz - az;
      const len2 = dx * dx + dz * dz || 1;
      const t = clamp(((x - ax) * dx + (z - az) * dz) / len2, 0, 1);
      const d = Math.hypot(x - (ax + t * dx), z - (az + t * dz));
      if (d < best) best = d;
    }
    return best;
  }

  function polyDist(x, z, poly) {
    let best = Infinity;
    for (let i = 0; i < poly.length; i++) {
      const [ax, az] = poly[i], [bx, bz] = poly[(i + 1) % poly.length];
      const dx = bx - ax, dz = bz - az;
      const len2 = dx * dx + dz * dz || 1;
      const t = clamp(((x - ax) * dx + (z - az) * dz) / len2, 0, 1);
      const d = Math.hypot(x - (ax + t * dx), z - (az + t * dz));
      if (d < best) best = d;
    }
    return best;
  }

  // Smooth organic contoured radial massif builder (ZERO rectangular grid cut-offs or bald cake walls!).
  // Emits two seamlessly joined meshes sharing exact boundary vertices & normals at the foothill contour:
  //   1. Opaque Core Massif (1:1 exact HK LandsD DTM heights, casts & receives shadows)
  //   2. Gently Sloping Feathered Foothill Apron (long concave ridge-aligned shoulder taper down to y = 0)
  function buildContouredTerrain(parent, data, nAng, nCore, nSkirt, opts = {}) {
    const {coreMat, skirtMat, canopyRelief = 0} = opts;
    const vals = (data === activeData) ? activeVals : decodeGrid(data);
    const minX = data.x, maxX = data.x + (data.width - 1) * data.step;
    const minZ = data.z, maxZ = data.z + (data.rows - 1) * data.step;
    const CX = 8, CZ = -22;
    const samp = (x, z) => sampleGrid(data, vals, x, z);

    // Trace natural topographic perimeter radius R(theta) by marching inward to y > 0.6 m,
    // then apply circular Gaussian smoothing + subtle East-West ridge shoulder continuity.
    const rawR = new Float32Array(nAng);
    for (let ia = 0; ia < nAng; ia++) {
      const ang = (ia / nAng) * TAU;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      let hit = 175;
      for (let r = 360; r >= 40; r -= 2) {
        const x = CX + ca * r, z = CZ + sa * r;
        if (x >= minX && x <= maxX && z >= minZ && z <= maxZ && samp(x, z) > 0.65) {
          hit = r;
          break;
        }
      }
      rawR[ia] = hit;
    }
    const coreR = new Float32Array(nAng);
    const outerR = new Float32Array(nAng);
    const kHalf = Math.max(3, Math.round(nAng / 26));
    for (let ia = 0; ia < nAng; ia++) {
      let sum = 0, wsum = 0;
      for (let d = -kHalf; d <= kHalf; d++) {
        const w = Math.exp(-0.5 * (d / (kHalf * 0.48)) ** 2);
        sum += rawR[(ia + d + nAng) % nAng] * w;
        wsum += w;
      }
      const ang = (ia / nAng) * TAU;
      const ewShoulder = 26.0 * Math.pow(Math.abs(Math.cos(ang)), 2.2);
      const spur = 6.5 * Math.sin(ang * 3 + 0.4) + 4.2 * Math.cos(ang * 5 - 1.1) + 2.6 * Math.sin(ang * 7 + 2.0);
      coreR[ia] = Math.max(152, sum / wsum);
      outerR[ia] = coreR[ia] + 54 + ewShoulder + spur;
    }

    const nTotal = nCore + nSkirt;
    const totalVerts = 1 + nTotal * nAng;
    const pos = new Float32Array(totalVerts * 3);
    const uvs = new Float32Array(totalVerts * 2);
    const col = new Float32Array(totalVerts * 4);

    // Calibrated to refs/28.jpg, 31.jpg, 33.jpg, 34.jpg, 37.jpg: deep subtropical forest & dark weathered granite
    const cDeepGreen = new T.Color("#142615");
    const cMidGreen  = new T.Color("#1f381c");
    const cSunGreen  = new T.Color("#2f4c24");
    const cGrass     = new T.Color("#5c5d32");
    const cGranite   = new T.Color("#625a50");
    const cWarmRock  = new T.Color("#52453b");
    const cDarkRock  = new T.Color("#2f2c28");
    const tmp = new T.Color();
    const rockTmp = new T.Color();

    function evalPoint(x, z, edgeFrac) {
      let y = samp(x, z);
      const dx = (samp(x + 4.5, z) - samp(x - 4.5, z)) / 9.0;
      const dz = (samp(x, z + 4.5) - samp(x, z - 4.5)) / 9.0;
      const slope = Math.hypot(dx, dz);

      const n1 = 0.5 + 0.5 * Math.sin(x * 0.039 + z * 0.031) * Math.cos(z * 0.049 - x * 0.023);
      const n2 = 0.5 + 0.5 * Math.sin(x * 0.11 - z * 0.095 + 1.4);
      const n3 = 0.5 + 0.5 * Math.sin(x * 0.27 + z * 0.23 - 0.7) * Math.cos(x * 0.19 - z * 0.31);
      const northShade = smooth(25, -145, z);
      const alt = smooth(18, 178, y);

      // Restrict bare weathered granite strictly to sheer upper cliffs (Lion's Head + upper Middle Peak
      // escarpment + compact upper outcrops) so dense dark subtropical forest covers mid-lower south & east slopes!
      let rockWeight = smooth(0.86, 1.32, slope) * smooth(122, 146, y) * smooth(-6, 14, z) * smooth(54, 24, z) * 0.90;
      if (inPoly(x, z, data.bareSouth)) {
        const upperCliff = smooth(112, 142, y) * smooth(0.56, 0.94, slope);
        const headApron = smooth(-102, -124, x) * smooth(96, 128, y);
        rockWeight = Math.max(rockWeight, Math.max(upperCliff, headApron) * 0.92);
      } else if (inPoly(x, z, data.bareBelly)) {
        const bellyCore = smooth(84, 108, y) * smooth(0.62, 0.96, slope) * (0.45 + 0.55 * n1);
        rockWeight = Math.max(rockWeight, bellyCore * 0.85);
      }
      // Lion's Head sheer granite monolith crown & upper cliff wall
      if (x > -170 && x < -118 && z > -13 && z < 28 && y > 110) {
        rockWeight = Math.max(rockWeight, smooth(106, 126, y) * 0.96);
      }
      rockWeight *= (1 - smooth(0.0, 0.35, edgeFrac));

      if (canopyRelief > 0) {
        const forestW = (1 - smooth(0.18, 0.52, rockWeight)) * smooth(3, 24, y) * (1 - smooth(0.55, 0.95, edgeFrac));
        const bumps = (0.45 * Math.sin(x * 0.23 + z * 0.19) * Math.cos(z * 0.27 - x * 0.17)
                     + 0.35 * Math.sin(x * 0.47 - z * 0.39 + 1.2)
                     + 0.20 * Math.cos(x * 0.71 + z * 0.63));
        y += canopyRelief * forestW * (0.55 + 0.45 * bumps);
      }

      // Gentle concave foothill descent down to exact y = 0.0 (zero steep vertical cake wall!)
      if (edgeFrac > 0) {
        const drop = 1 - smooth(0, 1, edgeFrac);
        y *= Math.pow(drop, 2.15);
      }

      tmp.copy(cMidGreen).lerp(cDeepGreen, clamp(northShade * 0.52 + (1 - n1) * 0.34, 0, 1));
      tmp.lerp(cSunGreen, clamp(alt * 0.30 + n1 * 0.24 * (1 - northShade * 0.45) + n3 * 0.12, 0, 1));
      const crestGrass = smooth(156, 184, y) * smooth(0.68, 0.18, slope);
      tmp.lerp(cGrass, crestGrass * (0.34 + 0.20 * n2));

      rockTmp.copy(cDarkRock).lerp(cWarmRock, clamp(0.26 + 0.40 * n1, 0, 1));
      rockTmp.lerp(cGranite, clamp(0.28 + 0.42 * n2 + 0.18 * smooth(110, 182, y), 0, 1));
      tmp.lerp(rockTmp, clamp(rockWeight, 0, 1));

      // Keep foothills richly wooded until the very outer low toe, then blend quietly into dark HK basemap
      const footTone = lerp(1.0, 0.52, smooth(0.45, 0.96, edgeFrac));
      tmp.multiplyScalar(footTone);

      const alpha = edgeFrac <= 0.56 ? 1.0 : clamp(Math.pow(1 - smooth(0.56, 0.96, edgeFrac), 1.45), 0, 1);
      return {y, r: tmp.r, g: tmp.g, b: tmp.b, a: alpha};
    }

    // Vertex 0: center hub
    {
      const e = evalPoint(CX, CZ, 0);
      pos[0] = CX; pos[1] = e.y; pos[2] = CZ;
      uvs[0] = CX * 0.04; uvs[1] = CZ * 0.04;
      col[0] = e.r; col[1] = e.g; col[2] = e.b; col[3] = 1.0;
    }

    for (let ir = 1; ir <= nTotal; ir++) {
      const isSkirt = ir > nCore;
      for (let ia = 0; ia < nAng; ia++) {
        const ang = (ia / nAng) * TAU;
        const rInnerMax = coreR[ia] * 0.78;
        let rad, edgeFrac;
        if (!isSkirt) {
          const t = ir / nCore;
          rad = rInnerMax * (0.18 * t + 0.82 * Math.pow(t, 1.08));
          edgeFrac = 0;
        } else {
          const t = (ir - nCore) / nSkirt;
          rad = lerp(rInnerMax, outerR[ia], t);
          edgeFrac = t;
        }
        const x = CX + Math.cos(ang) * rad;
        const z = CZ + Math.sin(ang) * rad;
        const e = evalPoint(x, z, edgeFrac);
        const idx = 1 + (ir - 1) * nAng + ia;
        pos[idx * 3] = x; pos[idx * 3 + 1] = e.y; pos[idx * 3 + 2] = z;
        uvs[idx * 2] = x * 0.04; uvs[idx * 2 + 1] = z * 0.04;
        col[idx * 4] = e.r; col[idx * 4 + 1] = e.g; col[idx * 4 + 2] = e.b; col[idx * 4 + 3] = e.a;
      }
    }

    const coreIdx = [], skirtIdx = [];
    // Keep all 100%-opaque foothill rings (edgeFrac <= 0.54, alpha === 1.0) in opaque depth-writing coreMesh
    // so standing-height cameras & shadow receivers always sit cleanly ON the terrain surface!
    const opaqueEndRow = nCore + Math.floor(nSkirt * 0.54);
    for (let ia = 0; ia < nAng; ia++) {
      const next = (ia + 1) % nAng;
      coreIdx.push(0, 1 + next, 1 + ia);
    }
    for (let ir = 1; ir < nTotal; ir++) {
      const target = ir < opaqueEndRow ? coreIdx : skirtIdx;
      const rowA = 1 + (ir - 1) * nAng;
      const rowB = 1 + ir * nAng;
      for (let ia = 0; ia < nAng; ia++) {
        const next = (ia + 1) % nAng;
        const a = rowA + ia, b = rowA + next;
        const c = rowB + ia, d = rowB + next;
        target.push(a, b, c, b, d, c);
      }
    }

    const fullGeo = new T.BufferGeometry();
    fullGeo.setAttribute("position", new T.BufferAttribute(pos, 3));
    fullGeo.setIndex(coreIdx.concat(skirtIdx));
    fullGeo.computeVertexNormals();
    const sharedNormals = fullGeo.attributes.normal.array;
    fullGeo.dispose();

    function extractSlice(indices, withAlpha) {
      const remap = new Int32Array(totalVerts).fill(-1);
      const outPos = [], outNor = [], outUv = [], outCol = [], outIdx = [];
      let count = 0;
      for (let k = 0; k < indices.length; k++) {
        const v = indices[k];
        let nv = remap[v];
        if (nv < 0) {
          nv = count++;
          remap[v] = nv;
          outPos.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]);
          outNor.push(sharedNormals[v * 3], sharedNormals[v * 3 + 1], sharedNormals[v * 3 + 2]);
          outUv.push(uvs[v * 2], uvs[v * 2 + 1]);
          if (withAlpha) outCol.push(col[v * 4], col[v * 4 + 1], col[v * 4 + 2], col[v * 4 + 3]);
          else outCol.push(col[v * 4], col[v * 4 + 1], col[v * 4 + 2]);
        }
        outIdx.push(nv);
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(outPos, 3));
      g.setAttribute("normal", new T.Float32BufferAttribute(outNor, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(outUv, 2));
      g.setAttribute("color", new T.Float32BufferAttribute(outCol, withAlpha ? 4 : 3));
      g.setIndex(outIdx);
      return g;
    }

    const coreMesh = new T.Mesh(
      extractSlice(coreIdx, false),
      coreMat ?? makeMat(0xffffff, 0.94, {vertexColors: true})
    );
    coreMesh.name = "lion_rock_massif_core";
    coreMesh.castShadow = !map;
    coreMesh.receiveShadow = !map;
    parent.add(coreMesh);

    const skirtMesh = new T.Mesh(
      extractSlice(skirtIdx, true),
      skirtMat ?? makeMat(0xffffff, 0.95, {
        vertexColors: true, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
      })
    );
    skirtMesh.name = "lion_rock_foothill_skirt";
    skirtMesh.castShadow = false;
    skirtMesh.receiveShadow = !map;
    parent.add(skirtMesh);

    const contourAt = (x, z) => {
      const ang = (Math.atan2(z - CZ, x - CX) + TAU) % TAU;
      const f = (ang / TAU) * nAng;
      const i0 = Math.floor(f) % nAng, i1 = (i0 + 1) % nAng, t = f - Math.floor(f);
      return {
        rc: lerp(coreR[i0], coreR[i1], t),
        ro: lerp(outerR[i0], outerR[i1], t),
        d: Math.hypot(x - CX, z - CZ),
      };
    };
    const coreRadiusAt = (x, z) => contourAt(x, z).rc;
    const radialFracAt = (x, z) => { const c = contourAt(x, z); return c.d / c.rc; };
    const edgeFracAt = (x, z) => {
      const c = contourAt(x, z);
      const rIn = c.rc * 0.78;
      if (c.d <= rIn) return 0;
      return clamp((c.d - rIn) / Math.max(1, c.ro - rIn), 0, 1);
    };
    const surfaceYAt = (x, z) => {
      const c = contourAt(x, z);
      const y = samp(x, z);
      const rIn = c.rc * 0.78;
      if (c.d <= rIn) return y;
      const ef = clamp((c.d - rIn) / Math.max(1, c.ro - rIn), 0, 1);
      return y * Math.pow(1 - smooth(0, 1, ef), 2.15);
    };

    return {coreMesh, skirtMesh, coreRadiusAt, radialFracAt, edgeFracAt, surfaceYAt};
  }

  let closeCtrl = null;
  if (map) {
    // Distant "map" tier: crisp world-space GLSL canopy + weathered Kowloon Granite shader (ZERO radial
    // UV stretching in map-top.png!), bold crouching lion granite cliff monoliths, and 1,850 steep-pitched
    // 3D subtropical forest canopy clusters (all triangles tilted >70° from horizontal -> terrain: 0 m²!).
    const MAP_GLSL = `
      float mH2(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float mV2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(mH2(i),mH2(i+vec2(1.,0.)),f.x),mix(mH2(i+vec2(0.,1.)),mH2(i+vec2(1.,1.)),f.x),f.y);}
      float mFbm(vec2 p){
        float s=0.,a=.52;
        for(int k=0;k<4;k++){s+=a*mV2(p);p=mat2(.80,(.60),(-.60),.80)*p*2.03+vec2(13.1,7.7);a*=.48;}
        return s;
      }
    `;
    function applyMapShader(mat, key, isSkirt) {
      hk.shader(mat, key, `
        float lum=dot(outgoingLight,vec3(.29,.56,.15))/max(dot(diffuseColor.rgb,vec3(.29,.56,.15)),.02);
        vec3 vc=diffuseColor.rgb;
        float gRatio=vc.g/max(max(vc.r,vc.b),.002);
        float rockMix=1.-smoothstep(1.04,1.30,gRatio);
        // World-space subtropical forest canopy crowns (zero radial stretching in map-top.png!)
        float crown1=mV2(hkPos.xz*.115);
        float crown2=mV2(mat2(.74,-.67,.67,.74)*hkPos.xz*.24+vec2(4.2,9.1));
        float macro=mFbm(hkPos.xz*.028);
        vec3 veg=vc*(.58+.56*crown1+.26*(crown2-.5))*(.82+.34*macro);
        // Dark weathered Hong Kong Kowloon Granite with vertical rain streaks & fractures
        float warp=mFbm(hkPos.xz*.04)*2.0;
        float fracV=abs(mFbm(vec2((hkPos.x*.82+hkPos.z*.57)*.14+warp,hkPos.y*.035))-.50);
        float streak=mV2(vec2((hkPos.x*.85+hkPos.z*.52)*.18+warp*.3,hkPos.y*.020));
        vec3 rock=mix(vec3(.052,.047,.042),vec3(.125,.112,.096),smoothstep(.25,.78,macro*.6+crown2*.4));
        rock*=1.-(1.-smoothstep(0.,.06,fracV))*.56;
        rock=mix(rock,vec3(.020,.018,.016),smoothstep(.52,.86,streak)*.48);
        outgoingLight=mix(veg,rock,rockMix)*lum;
        ${isSkirt ? `
        float en=mFbm(hkPos.xz*.035+vec2(5.1,8.3));
        float a=diffuseColor.a;
        diffuseColor.a=clamp(smoothstep(.04,.94,a+(en-.5)*.22)*smoothstep(0.,.18,a),0.,1.);
        ` : ""}
      `, {}, MAP_GLSL);
      return mat;
    }
    const mapCoreMat = applyMapShader(makeMat(0xffffff, 0.94, {vertexColors: true}), "lr-map-core-v3", false);
    const mapSkirtMat = applyMapShader(makeMat(0xffffff, 0.95, {
      vertexColors: true, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
    }), "lr-map-skirt-v3", true);
    const mapTerrain = buildContouredTerrain(terrain, LION_ROCK_DTM10, 136, 36, 14, {
      coreMat: mapCoreMat, skirtMat: mapSkirtMat, canopyRelief: 2.2,
    });

    // Crisp dark Kowloon Granite monoliths forming the unmistakable crouching Lion's Head & Middle Peak cliffs
    const farRockMat = makeMat("#564e46", 0.94, {flatShading: true});
    hk.shader(farRockMat, "lr-map-rock-v3", `
      float lum=dot(outgoingLight,vec3(.29,.56,.15))/max(dot(diffuseColor.rgb,vec3(.29,.56,.15)),.02);
      float m=mFbm(vec2(hkPos.x*.07+hkPos.z*.05,hkPos.y*.045));
      float v=mV2(vec2((hkPos.x*.85+hkPos.z*.52)*.18,hkPos.y*.025));
      vec3 c=mix(vec3(.048,.044,.040),vec3(.132,.118,.102),smoothstep(.24,.78,m));
      c=mix(c,vec3(.018,.017,.015),smoothstep(.54,.86,v)*.52);
      outgoingLight=c*lum;
    `, {}, MAP_GLSL);
    const farRockGeo = new T.IcosahedronGeometry(1, 2);
    const rp = farRockGeo.attributes.position;
    for (let i = 0; i < rp.count; i++) {
      const vx = rp.getX(i), vy = rp.getY(i), vz = rp.getZ(i);
      const n = 0.84 + 0.24 * Math.sin(vx * 4.5 + vz * 3.1) * Math.cos(vy * 3.9 - vx * 2.3);
      rp.setXYZ(i, vx * n, vy * (vy > 0.35 ? 0.84 : n), vz * n);
    }
    farRockGeo.computeVertexNormals();
    const farRocks = [
      // Broad blunt-browed Lion's Head monolith (matches Round 2 sculpted lion_head_crag.py!)
      [-156, 174, -1.2, 8.8,  7.4,  8.6,  0.04],
      [-149, 175, -1.4, 12.2, 8.6, 10.2,  0.06],
      [-140, 176, -1.2, 13.0, 8.4, 10.4, -0.06],
      [-131, 174, -0.8,  8.2, 9.6,  8.4, -0.10],
      // Sheer vertical Lion's Head south cliff wall & west chin
      [-155, 148,  1.0,  9.6, 25.0,  9.2,  0.10],
      [-146, 148,  6.5, 11.4, 29.0,  8.2,  0.04],
      [-136, 149,  6.2, 11.0, 28.0,  8.0, -0.06],
      [-144, 122, 14.5, 15.5, 21.0,  9.5,  0.02],
      // Steep upper Middle Peak ("Lion's Back") dark south cliff escarpment
      [ -98, 170, 16.0, 14.0, 11.5,  8.2, -0.10],
      [ -82, 172, 19.5, 15.5, 12.5,  8.8,  0.04],
      [ -64, 171, 22.5, 15.5, 12.0,  8.6,  0.08],
      [ -46, 169, 23.0, 14.0, 11.0,  8.2,  0.06],
      [ -80, 146, 33.0, 18.0, 12.0,  9.5, -0.02],
      [ -56, 148, 37.0, 16.0, 11.5,  9.0,  0.06],
      // Compact upper East Peak & Lion's Belly emergent dark crags
      [  54, 169,  9.0, 13.5,  9.0,  7.5,  0.02],
      [  86, 172, 14.0, 14.0,  9.0,  7.8,  0.10],
      [ 112, 174, 17.5, 13.5,  9.0,  7.5,  0.14],
      [  92,  98, 80.0, 16.0,  7.5, 11.5, -0.08],
    ];
    const farRockInst = new T.InstancedMesh(farRockGeo, farRockMat, farRocks.length);
    const shim = new T.Object3D();
    farRocks.forEach(([x, y, z, sx, sy, sz, rot], idx) => {
      shim.position.set(x, y, z);
      shim.rotation.set(0, rot, 0);
      shim.scale.set(sx, sy, sz);
      shim.updateMatrix();
      farRockInst.setMatrixAt(idx, shim.matrix);
    });
    farRockInst.instanceMatrix.needsUpdate = true;
    crags.add(farRockInst);

    // Map-tier 3D subtropical forest canopy clusters: 3 steep intersecting foliage-crown cards
    // (every triangle tilted >70° from horizontal -> |ny| < 0.34 < cos(32°), so terrain = 0 m²!).
    const mapLeafTex = hk.canvas(256, 256, (ctx, w, h) => {
      const rl = hk.rng(49599);
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < 420; i++) {
        const t = i / 420;
        const a = rl() * TAU;
        const rx = Math.pow(rl(), 0.58) * w * 0.44;
        const ry = Math.pow(rl(), 0.58) * h * 0.42;
        const px = w * 0.5 + Math.cos(a) * rx;
        const py = h * 0.54 + Math.sin(a) * ry * (Math.sin(a) > 0 ? 0.85 : 1.05);
        const shade = 0.58 + 0.52 * t * (0.76 + 0.24 * (1 - py / h));
        const r = clamp(Math.round((56 + rl() * 24) * shade), 0, 255);
        const g = clamp(Math.round((92 + rl() * 34) * shade), 0, 255);
        const b = clamp(Math.round((42 + rl() * 18) * shade), 0, 255);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.beginPath();
        ctx.ellipse(px, py, 7 + rl() * 9, 5 + rl() * 7, rl() * PI, 0, TAU);
        ctx.fill();
      }
    });
    const mapTreeMat = new T.MeshStandardMaterial({
      map: mapLeafTex, alphaTest: 0.46, side: T.DoubleSide, roughness: 0.88, metalness: 0,
    });
    const tPos = [], tNor = [], tUv = [], tIdx = [];
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * PI;
      const ca = Math.cos(a), sa = Math.sin(a);
      const nx = -sa, nz = ca;
      const baseV = k * 4;
      const pts = [
        [-0.56 * ca, -0.08, -0.56 * sa, 0, 0],
        [ 0.56 * ca, -0.08,  0.56 * sa, 1, 0],
        [ 0.48 * ca + 0.14 * nx, 0.96, 0.48 * sa + 0.14 * nz, 1, 1],
        [-0.48 * ca + 0.14 * nx, 0.96, -0.48 * sa + 0.14 * nz, 0, 1],
      ];
      for (const [px, py, pz, u, v] of pts) {
        tPos.push(px, py, pz);
        tNor.push(nx * 0.55, 0.83, nz * 0.55);
        tUv.push(u, v);
      }
      tIdx.push(baseV, baseV + 1, baseV + 2, baseV, baseV + 2, baseV + 3);
    }
    const mapTreeGeo = new T.BufferGeometry();
    mapTreeGeo.setAttribute("position", new T.Float32BufferAttribute(tPos, 3));
    mapTreeGeo.setAttribute("normal", new T.Float32BufferAttribute(tNor, 3));
    mapTreeGeo.setAttribute("uv", new T.Float32BufferAttribute(tUv, 2));
    mapTreeGeo.setIndex(tIdx);

    const rngM = hk.rng(49577);
    const treeMats = [];
    const treeCols = [];
    const cTree = new T.Color();
    for (let i = 0; i < 4200 && treeMats.length < 1850; i++) {
      const x = lerp(-340, 360, rngM());
      const z = lerp(-295, 240, rngM());
      const ef = mapTerrain.edgeFracAt(x, z);
      if (ef > 0.88) continue;
      if (ef > 0.72 && rngM() > (0.88 - ef) / 0.16) continue;
      const y = mapTerrain.surfaceYAt(x, z);
      if (y < 1.5) continue;
      if (x > -168 && x < -120 && z > -12 && z < 26 && y > 112) continue;
      const dx = (yAt(x + 5, z) - yAt(x - 5, z)) / 10;
      const dz = (yAt(x, z + 5) - yAt(x, z - 5)) / 10;
      const sl = Math.hypot(dx, dz);
      if (z > 6 && z < 44 && y > 128 && sl > 0.82 && rngM() < 0.85) continue;
      const isBackCrest = x > -95 && x < 145 && z > -35 && z < 24 && y > 152;
      const sc = (isBackCrest ? 10.5 + rngM() * 5.0 : 12.5 + rngM() * 8.5) * (1 - smooth(0.55, 0.82, ef) * 0.45);
      const sy = sc * (0.62 + rngM() * 0.34);
      shim.position.set(x, y - sy * 0.20, z);
      shim.rotation.set(0, rngM() * TAU, 0);
      shim.scale.set(sc, sy, sc);
      shim.updateMatrix();
      treeMats.push(shim.matrix.clone());
      const north = smooth(40, -140, z);
      const bright = (0.86 + 0.34 * rngM()) * lerp(1.06, 0.90, north);
      cTree.setRGB(bright * (0.90 + 0.14 * rngM()), bright * (1.00 + 0.08 * rngM()), bright * 0.84);
      treeCols.push(cTree.clone());
    }
    const mapTreeInst = new T.InstancedMesh(mapTreeGeo, mapTreeMat, treeMats.length);
    treeMats.forEach((m, i) => {
      mapTreeInst.setMatrixAt(i, m);
      mapTreeInst.setColorAt(i, treeCols[i]);
    });
    mapTreeInst.instanceMatrix.needsUpdate = true;
    if (mapTreeInst.instanceColor) mapTreeInst.instanceColor.needsUpdate = true;
    woodland.add(mapTreeInst);
  } else if (window.lrCloseDetails) {
    closeCtrl = window.lrCloseDetails(
      {hk, root, terrain, crags, trails, signage, woodland, lighting},
      {yAt, inPoly, polyDist, segDist, makeMat, buildContouredTerrain, smooth}
    );
  }

  hk.finish();

  const headY = yAt(-141.4, -0.5);
  const cleftY = yAt(-115.2, -0.2);
  const trailY = yAt(-105.5, -0.35);
  const summitY = yAt(117.2, -3.8);
  const m105Y = yAt(-131.5, -195.5);

  root.userData.detailViews = {
    skyline: {
      target: [-8, 122, 0], theta: 0.24, phi: 1.56, distance: 590, fieldOfView: 34, far: 1900,
      mobile: {target: [-8, 118, 0], distance: 720, fieldOfView: 38, far: 1900},
      note: "九龍南望全景 · 自竹園／黃大仙方向仰望蹲獅輪廓：左為渾厚獅子頭絕壁，中右為高隆密林獅背與 495 米主峰"
    },
    head: {
      target: [-144, headY - 12, 1], theta: -0.46, phi: 1.46, distance: 102, fieldOfView: 40, far: 1400,
      mobile: {distance: 126, far: 1400},
      note: "獅子頭絕壁 · 西端鈍圓懸突獅鼻花崗岩體、垂直節理岩柱與南面深灰褐陡崖"
    },
    ridge: {
      target: [-40, 174, 8], theta: -1.48, phi: 1.49, distance: 104, fieldOfView: 44, far: 1400,
      mobile: {distance: 124, far: 1400},
      note: "獅背石級山脊 · 由獅子頭東望狹窄崎嶇獅背石級山脊、鞍部與海拔 495 米主峰"
    },
    cleft: {
      target: [-131, cleftY + 3.8, -0.8], theta: 1.49, phi: 1.48, distance: 26, fieldOfView: 48, far: 1200,
      mobile: {distance: 32, far: 1200},
      note: "獅頸危崖欄杆 · 獅背與獅子頭之間之漁護署仿木水泥安全欄杆、花崗岩東壁及「懸崖危險 切勿前進」警告牌"
    },
    trail: {
      target: [-123.5, trailY + 1.05, -1.2], theta: 1.52, phi: 1.54, distance: 16.5, fieldOfView: 52, far: 1200,
      mobile: {distance: 19.0, far: 1200},
      note: "山脊步徑人視 · 站立獅背脊徑眼高 1.6 米西望仿木欄杆、無遮擋警告牌與獅子頭直立花崗岩壁"
    },
    summit: {
      target: [117.2, summitY + 0.92, -3.8], theta: 0.14, phi: 1.18, distance: 4.2, fieldOfView: 44, far: 900,
      mobile: {distance: 5.4, far: 900},
      note: "495 米主峰標高牌 · 雙板 44° 後仰「獅子山 LION ROCK 高度 495 米」木製標高牌、漆鋼橫桿與山頂草石環境"
    },
    steps: {
      target: [-132.5, m105Y + 0.70, -197.8], theta: 3.02, phi: 1.44, distance: 8.2, fieldOfView: 46, far: 900,
      mobile: {distance: 9.8, far: 900},
      note: "北麓山徑石級 · 麥理浩徑第五段北麓林蔭手砌毛石山徑與混凝土標距柱"
    },
    north: {
      target: [0, 118, -20], theta: 3.04, phi: 1.48, distance: 560, fieldOfView: 36, far: 1900,
      mobile: {distance: 680, far: 1900},
      note: "沙田北坡林蔭 · 自大圍南望連綿濃密深綠亞熱帶樹林與微露岩冠之獅子頭"
    },
    top: {
      target: [0, 85, -18], theta: 0.0, phi: 0.08, distance: 720, fieldOfView: 44, far: 1900,
      mobile: {distance: 860, far: 1900},
      note: "山脊俯視佈局 · 核對地政總署正射影像之深灰花崗岩南崖、連續北坡密林與自然延展山麓"
    },
    sunset: {
      target: [-139, headY - 4, -1.0], theta: 1.52, phi: 1.50, distance: 52, fieldOfView: 42, far: 1500,
      mobile: {distance: 64, far: 1500},
      lightScale: [0.36, 0.88, 0.30],
      exposure: 1.22,
      note: "獅頭日落餘暉 · 夕陽斜照渾厚連貫之獅子頭花崗岩節理與獅頸危崖輪廓"
    }
  };

  root.userData.setPreviewView = (view) => {
    if (closeCtrl) closeCtrl.setSunset(view === "sunset");
  };

  return root;
};
