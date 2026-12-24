// The link checker's address extraction (tools/links.mjs). The network checks run in their own
// CI job (.github/workflows/links.yml), not in npm test.
import assert from "node:assert/strict";
import test from "node:test";
import {urlsIn} from "./links.mjs";

test("addresses come out of Markdown, JSON and Chinese prose whole",()=>{
  assert.deepEqual(urlsIn("見[獅子](https://history.hsbc.com/lions)及[條目](<https://en.wikipedia.org/wiki/Exchange_Square_(Hong_Kong)>)。"),
    ["https://history.hsbc.com/lions","https://en.wikipedia.org/wiki/Exchange_Square_(Hong_Kong)"]);
  assert.deepEqual(urlsIn('["圖則","https://example.org/a.pdf#page=3"]'),["https://example.org/a.pdf#page=3"]);
  assert.deepEqual(urlsIn("參見 https://example.org/x，另見 https://example.org/y)."),["https://example.org/x","https://example.org/y"]);
  assert.deepEqual(urlsIn('"https://commons.wikimedia.org/wiki/File:HK_WC_灣仔_Hopewell.jpg"'),["https://commons.wikimedia.org/wiki/File:HK_WC_灣仔_Hopewell.jpg"]);
  assert.deepEqual(urlsIn('"https://tiles.example.org/xyz/{z}/{x}/{y}.png"'),[]);
});
