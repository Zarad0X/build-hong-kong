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
  const {lerp, clamp, smoothstep} = T.MathUtils;
  const PI = Math.PI;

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

  // Custom jagged multi-lobe organic subtropical tree crown geometry with dark-understory
  // to sunlit-crown vertex tinting (replaces smooth plastic spheres on both map & close tiers!).
  function makeCanopyGeo(seed) {
    const rng = hk.rng(seed);
    const lobes = [
      [0.0,  0.14,  0.0,  0.96, 0.80, 0.94],
      [0.54, -0.08,  0.34, 0.68, 0.58, 0.66],
      [-0.52, -0.06,  0.32, 0.66, 0.56, 0.68],
      [0.08, -0.10, -0.56, 0.70, 0.58, 0.64],
    ];
    const base = new T.IcosahedronGeometry(1, 0);
    const bp = base.attributes.position;
    const bi = base.index;
    const pos = [], col = [];
    const cBot = new T.Color("#5c6d56"), cTop = new T.Color("#d8e4c8"), tmp = new T.Color();
    for (const [lx, ly, lz, sx, sy, sz] of lobes) {
      // Deterministic perturbed vertex table for this lobe
      const nVerts = bp.count;
      const pts = [];
      for (let i = 0; i < nVerts; i++) {
        let vx = bp.getX(i), vy = bp.getY(i), vz = bp.getZ(i);
        const h = Math.sin(vx * 5.7 + seed + lx * 3) * Math.cos(vy * 4.3 - vz * 6.1 + ly * 5);
        const jitter = 0.82 + 0.34 * (0.5 + 0.5 * h) + (rng() - 0.5) * 0.14;
        vx = lx + vx * sx * jitter;
        vy = ly + vy * sy * jitter;
        vz = lz + vz * sz * jitter;
        pts.push([vx, vy, vz]);
      }
      const emit = (idx) => {
        const [x, y, z] = pts[idx];
        pos.push(x, y, z);
        tmp.copy(cBot).lerp(cTop, smoothstep(-0.65, 0.85, y));
        col.push(tmp.r, tmp.g, tmp.b);
      };
      if (bi) {
        for (let k = 0; k < bi.count; k++) emit(bi.getX(k));
      } else {
        for (let k = 0; k < nVerts; k++) emit(k);
      }
    }
    base.dispose();
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    return g;
  }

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

  // Shared DTM terrain builder with organic contour perimeter trimming (zero flat rectangular carpet!).
  // Blends lush emerald subtropical woodland with cool weathered Kowloon Granite cliffs using
  // real OSM bare-rock polygons (ways 628983983 & 863546737) and terrain slope.
  function buildTerrainMesh(parent, data, nx, nz, detailMap) {
    const vals = (data === activeData) ? activeVals : decodeGrid(data);
    const minX = data.x, maxX = data.x + (data.width - 1) * data.step;
    const minZ = data.z, maxZ = data.z + (data.rows - 1) * data.step;
    const positions = [], uvs = [], colors = [], indices = [];
    const ys = new Float32Array((nx + 1) * (nz + 1));

    const cDeepGreen = new T.Color("#254126");  // deep shaded subtropical canopy
    const cMidGreen  = new T.Color("#365830");  // rich emerald Hong Kong hillside
    const cSunGreen  = new T.Color("#4e6d3d");  // sunlit upper montane scrub
    const cGrass     = new T.Color("#7d8554");  // windswept summit silvergrass
    const cGranite   = new T.Color("#9c968b");  // cool silver-buff Kowloon Granite (matches Blender crags!)
    const cDarkRock  = new T.Color("#5d5952");  // steep weathered granite fissures
    const tmp = new T.Color();

    const samp = (x, z) => sampleGrid(data, vals, x, z);

    for (let j = 0; j <= nz; j++) {
      const z = lerp(minZ, maxZ, j / nz);
      for (let i = 0; i <= nx; i++) {
        const x = lerp(minX, maxX, i / nx);
        const yRaw = samp(x, z);
        const y = yRaw < 0.22 ? 0.0 : yRaw;
        ys[j * (nx + 1) + i] = y;

        const dx = (samp(x + 4, z) - samp(x - 4, z)) / 8;
        const dz = (samp(x, z + 4) - samp(x, z - 4)) / 8;
        const slope = Math.hypot(dx, dz);

        const n1 = 0.5 + 0.5 * Math.sin(x * 0.041 + z * 0.029) * Math.cos(z * 0.053 - x * 0.019);
        const n2 = 0.5 + 0.5 * Math.sin(x * 0.13 - z * 0.11 + 1.4);
        const northShade = smoothstep(30, -140, z);
        const alt = smoothstep(20, 178, y);

        tmp.copy(cMidGreen).lerp(cDeepGreen, clamp(northShade * 0.55 + (1 - n1) * 0.35, 0, 1));
        tmp.lerp(cSunGreen, clamp(alt * 0.42 + n1 * 0.24 * (1 - northShade * 0.5), 0, 1));
        const crestGrass = smoothstep(155, 182, y) * smoothstep(0.65, 0.22, slope);
        tmp.lerp(cGrass, crestGrass * (0.36 + 0.20 * n2));

        let rockWeight = smoothstep(0.74, 1.24, slope) * (z > -20 ? 0.94 : 0.40);
        if (inPoly(x, z, data.bareSouth)) rockWeight = Math.max(rockWeight, 0.88);
        else if (inPoly(x, z, data.bareBelly)) rockWeight = Math.max(rockWeight, 0.92);
        else {
          const dMin = Math.min(polyDist(x, z, data.bareSouth), polyDist(x, z, data.bareBelly));
          if (dMin < 14) rockWeight = Math.max(rockWeight, (1 - dMin / 14) * 0.72);
        }
        if (x > -172 && x < -112 && z > -14 && z < 32 && y > 100) rockWeight = Math.max(rockWeight, 0.95);

        const rockTone = cDarkRock.clone().lerp(cGranite, clamp(0.32 + 0.44 * n2 + 0.22 * smoothstep(95, 182, y), 0, 1));
        tmp.lerp(rockTone, clamp(rockWeight, 0, 1));

        const skirtAO = lerp(0.82, 1.0, smoothstep(0, 24, y));
        tmp.multiplyScalar(skirtAO);

        positions.push(x, y, z);
        uvs.push(x * 0.055, z * 0.055);
        colors.push(tmp.r, tmp.g, tmp.b);
      }
    }

    // Emit ONLY triangles belonging to the mountain massif (skip outer zero-height floor apron!)
    for (let j = 0; j < nz; j++) {
      for (let i = 0; i < nx; i++) {
        const a = j * (nx + 1) + i;
        const b = a + nx + 1;
        const c = a + 1;
        const d = b + 1;
        if (ys[a] > 0.22 || ys[b] > 0.22 || ys[c] > 0.22) indices.push(a, b, c);
        if (ys[c] > 0.22 || ys[b] > 0.22 || ys[d] > 0.22) indices.push(c, b, d);
      }
    }

    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const mat = makeMat(0xffffff, 0.95, {
      vertexColors: true,
      ...(detailMap ? {map: detailMap} : {}),
    });
    const mesh = new T.Mesh(geo, mat);
    mesh.castShadow = !map;
    mesh.receiveShadow = !map;
    parent.add(mesh);
    return mesh;
  }

  let closeCtrl = null;
  if (map) {
    // Distant "map" tier: trimmed organic 10 m DTM massif + simplified Lion Head prow +
    // organic multi-lobe forest clusters (well below 200k tris / 150 draw calls / 100 KB).
    buildTerrainMesh(terrain, LION_ROCK_DTM10, 56, 42, null);

    const farRockMat = makeMat("#8e8980", 0.92, {flatShading: true});
    const farRockGeo = new T.DodecahedronGeometry(1, 0);
    const farRocks = [
      [-152, 173, -1, 12, 10, 8,  0.10],
      [-142, 176, -1, 14, 10, 10, -0.08],
      [-143, 148,  6, 20, 22, 10,  0.04],
      [ -76, 174, 16, 24, 13, 11,  0.06],
      [  92, 100, 88, 28, 12, 18, -0.12],
      [  50, 170,  6, 18, 11,  9, -0.10],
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

    const rng = hk.rng(49599);
    const farTreeGeo = makeCanopyGeo(49598);
    const farMats = ["#2c4a2b", "#395c34", "#476c3d"].map(c =>
      makeMat(c, 0.95, {vertexColors: true, flatShading: true})
    );
    const buckets = farMats.map(() => []);
    for (let i = 0; i < 620; i++) {
      const x = lerp(-285, 305, rng());
      const z = lerp(-245, 185, rng());
      const y = yAt(x, z);
      if (y < 6 || y > 168) continue;
      if (x > -168 && x < -115 && z > -14 && z < 32 && y > 105) continue;
      if (inPoly(x, z, LION_ROCK_DTM10.bareSouth) || inPoly(x, z, LION_ROCK_DTM10.bareBelly)) continue;
      const r = 7.0 + rng() * 6.5;
      shim.position.set(x, y + r * 0.30, z);
      shim.rotation.set(0, rng() * PI * 2, 0);
      shim.scale.set(r * 1.15, r * 0.62, r * 1.12);
      shim.updateMatrix();
      buckets[i % farMats.length].push(shim.matrix.clone());
    }
    buckets.forEach((list, idx) => {
      if (!list.length) return;
      const im = new T.InstancedMesh(farTreeGeo, farMats[idx], list.length);
      list.forEach((m, j) => im.setMatrixAt(j, m));
      im.instanceMatrix.needsUpdate = true;
      woodland.add(im);
    });
  } else if (window.lrCloseDetails) {
    closeCtrl = window.lrCloseDetails(
      {hk, root, terrain, crags, trails, signage, woodland, lighting},
      {yAt, inPoly, polyDist, segDist, makeMat, buildTerrainMesh, makeCanopyGeo}
    );
  }

  hk.finish();

  const headY = yAt(-141.4, -0.5);
  const cleftY = yAt(-115.2, -0.2);
  const summitY = yAt(117.2, -3.8);
  const m105Y = yAt(-131.5, -195.5);

  root.userData.detailViews = {
    skyline: {
      target: [-8, 102, 0], theta: 0.24, phi: 1.44, distance: 595, fieldOfView: 36, far: 1800,
      mobile: {target: [-8, 98, 0], distance: 730, fieldOfView: 40, far: 1800},
      note: "九龍南望全景 · 自竹園／黃大仙方向遠眺蹲獅輪廓：左為獅子頭絕壁，中為獅背，右為 495 米主峰與獅尾脊"
    },
    head: {
      target: [-144, headY - 12, 2], theta: -0.52, phi: 1.40, distance: 108, fieldOfView: 42, far: 1400,
      mobile: {distance: 132, far: 1400},
      note: "獅子頭絕壁 · 西端懸突獅鼻花崗岩體、眉心岩裂與南面垂直節理崖壁"
    },
    ridge: {
      target: [10, 168, 4], theta: -1.48, phi: 1.42, distance: 192, fieldOfView: 42, far: 1400,
      mobile: {distance: 232, far: 1400},
      note: "獅背石級山脊 · 由獅子頭東望獅背石級山徑、鞍部與海拔 495 米主峰"
    },
    cleft: {
      target: [-130, cleftY + 3.5, -1.0], theta: 1.48, phi: 1.44, distance: 31, fieldOfView: 48, far: 1200,
      mobile: {distance: 38, far: 1200},
      note: "獅頸危崖欄杆 · 獅背與獅子頭之間之漁護署仿木水泥安全欄杆及「懸崖危險・切勿前進」警告牌"
    },
    summit: {
      target: [119.6, summitY + 0.95, -4.0], theta: 0.24, phi: 1.34, distance: 9.8, fieldOfView: 42, far: 900,
      mobile: {distance: 12.2, far: 900},
      note: "495 米主峰標高牌 · 漁護署「獅子山 LION ROCK 高度 495 米」木製標高牌與東側懸崖警告牌（地政總署資料庫核實山頂無三角網測站柱）"
    },
    steps: {
      target: [-130.5, m105Y + 1.15, -195.6], theta: 3.04, phi: 1.38, distance: 8.6, fieldOfView: 44, far: 900,
      mobile: {distance: 10.8, far: 900},
      note: "麥理浩徑支口 · 麥理浩徑第五段標距柱 M105（KK 099 747）、漁護署木製路牌與「此段路艱險難行」警告牌"
    },
    north: {
      target: [0, 102, -20], theta: 3.04, phi: 1.34, distance: 575, fieldOfView: 38, far: 1800,
      mobile: {distance: 695, far: 1800},
      note: "沙田北坡林蔭 · 自大圍南望緩峻茂密之亞熱帶山林與橫貫北麓之麥理浩徑第五段"
    },
    top: {
      target: [0, 85, -18], theta: 0.0, phi: 0.08, distance: 720, fieldOfView: 44, far: 1900,
      mobile: {distance: 860, far: 1900},
      note: "山脊俯視佈局 · 核對地政總署正射影像之裸露花崗岩南崖、北坡林地與麥理浩徑山脊走線"
    },
    sunset: {
      target: [-140, headY - 6, -1], theta: 1.48, phi: 1.48, distance: 66, fieldOfView: 42, far: 1500,
      mobile: {distance: 80, far: 1500},
      lightScale: [0.36, 0.88, 0.30],
      exposure: 1.22,
      note: "獅頭日落餘暉 · 夕陽斜照獅子頭花崗岩節理與獅頸危崖輪廓"
    }
  };

  root.userData.setPreviewView = (view) => {
    if (closeCtrl) closeCtrl.setSunset(view === "sunset");
  };

  return root;
};
