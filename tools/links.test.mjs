// The link checker's address extraction (tools/links.mjs). The network checks run in their own
// CI job (.github/workflows/links.yml), not in npm test.
import assert from "node:assert/strict";
import test from "node:test";
import {check,urlsIn} from "./links.mjs";

test("addresses come out of Markdown, JSON and Chinese prose whole",()=>{
  assert.deepEqual(urlsIn("見[獅子](https://history.hsbc.com/lions)及[條目](<https://en.wikipedia.org/wiki/Exchange_Square_(Hong_Kong)>)。"),
    ["https://history.hsbc.com/lions","https://en.wikipedia.org/wiki/Exchange_Square_(Hong_Kong)"]);
  assert.deepEqual(urlsIn('["圖則","https://example.org/a.pdf#page=3"]'),["https://example.org/a.pdf#page=3"]);
  assert.deepEqual(urlsIn("參見 https://example.org/x，另見 https://example.org/y)."),["https://example.org/x","https://example.org/y"]);
  assert.deepEqual(urlsIn('"https://commons.wikimedia.org/wiki/File:HK_WC_灣仔_Hopewell.jpg"'),["https://commons.wikimedia.org/wiki/File:HK_WC_灣仔_Hopewell.jpg"]);
  assert.deepEqual(urlsIn("見 https://en.wikipedia.org/wiki/St._John's_Cathedral_(Hong_Kong)。"),["https://en.wikipedia.org/wiki/St._John's_Cathedral_(Hong_Kong)"]);
  assert.deepEqual(urlsIn("['https://example.org/a','https://example.org/b']"),["https://example.org/a","https://example.org/b"]);
  assert.deepEqual(urlsIn('"https://tiles.example.org/xyz/{z}/{x}/{y}.png"'),[]);
});

test("every address is asked for once, never more than four at a time on one site",async()=>{
  const urls=[...Array(9)].map((_,i)=>`https://a.org/${i}`).concat("https://b.org/1","https://c.org/1"),open=new Map();let most=0;
  const results=await check(urls,{ask:async url=>{
    const at=new URL(url).hostname;open.set(at,(open.get(at)??0)+1);most=Math.max(most,open.get(at));
    await new Promise(done=>setTimeout(done,2));open.set(at,open.get(at)-1);
    if(url==="https://b.org/1") throw new Error("broken");
    return {status:"ok",detail:"200"};
  }});
  assert.equal(results.size,urls.length);assert.equal(most,4);assert.equal(results.get("https://b.org/1").status,"warn");
});

test("a site that never answers is given up after a few tries, not for the others",async()=>{
  const asked=[],urls=[...Array(12)].map((_,i)=>`https://a.org/${i}`).concat("https://b.org/1");
  const results=await check(urls,{each:1,ask:async url=>{asked.push(url);return url.includes("a.org")?{status:"warn",detail:"TimeoutError"}:{status:"ok",detail:"200"};}});
  assert.equal(asked.length,4);assert.equal(results.size,13);assert.equal(results.get("https://a.org/9").detail,"site not answering");assert.equal(results.get("https://b.org/1").status,"ok");
});
