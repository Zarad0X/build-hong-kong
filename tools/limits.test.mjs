// Loosened checks are listed with their old and new values (tools/limits.mjs).
import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {loosened,watched} from "./limits.mjs";

const note=rows=>`# x\n\n## 空間抽查\n\n| 判據 | 起點 | 方向 | 最短米 | 最長米 |\n|---|---|---|---|---|\n${rows.map(r=>`| ${r.join(" | ")} |`).join("\n")}\n`;
const file="studio/landmarks/the-center.md";
const bull=["銅牛","0,1,30","0,0,-1","6.4","7.8"],door=["門廊","0,2,20","0,0,-1","3","4"];

test("a wider, moved or removed probe is listed; a tighter or new one is not",()=>{
  const from=note([bull,door]),to=(...rows)=>loosened(file,from,note(rows));
  assert.deepEqual(to(["銅牛","0,1,30","0,0,-1","7.0","8.6"],door),["the-center 空間抽查「銅牛」: 6.4–7.8 m → 7–8.6 m"]);
  assert.deepEqual(to(["銅牛","0,1,30","0,0,-1","6.6","7.6"],door,["新","0,0,0","1,0,0","1","9"]),[]);
  assert.match(to(bull)[0],/門廊.*removed/);
  assert.match(to(["銅牛","2,1,30","0,0,-1","6.4","7.8"],door)[0],/aims elsewhere/);
  // A reworded row is still the same ray.
  assert.match(to(["牛身","0,1,30","0,0,-1","6","7.8"],door)[0],/6.4–7.8 m → 6–7.8 m/);
  assert.deepEqual(loosened(file,null,from),[]);
});

test("raised budgets and shares, and refreshed exemptions, are listed",()=>{
  const j=JSON.stringify,cost={triangles:100,drawCalls:9,scriptKB:5};
  const budget=(a,b)=>loosened("tools/map-budget.json",j(a),j(b));
  assert.deepEqual(budget({boc:cost},{boc:{...cost,triangles:200,drawCalls:8},fresh:cost}),["boc map budget, triangles: 100 → 200"]);
  assert.match(budget({boc:cost},{})[0],/removed/);
  const detail=(a,b)=>loosened("tools/detail-baseline.json",j(a),j(b));
  assert.deepEqual(detail({clock:.27,ferry:.3},{clock:.2}),[]);
  assert.equal(detail({clock:.27},{clock:.3,ferry:.4}).length,2);
  const excused=(a,b)=>loosened("tools/match-baseline.json",j(a),j(b));
  assert.deepEqual(excused({prince:"a",pedder:"b"},{prince:"a"}),[]);
  assert.match(excused({prince:"a"},{prince:"b"})[0],/prince excused from the photo match: a → b/);
  const oldForm=(a,b)=>loosened("tools/old-form.json",j(a),j(b));
  assert.deepEqual(oldForm(["k11","prince"],["prince"]),[]);
  assert.deepEqual(oldForm(["prince"],["k11","prince"]),["k11 excused from the feature sheet: not excused → excused"]);
  const waive=(a,b)=>loosened("tools/match-waived.json",j(a),j(b)),one={model:"a",date:"2026-12-26",why:"seen"};
  assert.deepEqual(waive({prince:one},{prince:one}),[]);
  assert.match(waive({},{prince:one})[0],/prince excused .* not excused → a \(seen\)/);
});

test("limits written in the tools are found, and a change to one is listed",async()=>{
  for(const [tool,name] of [["budget","newLandmark"],["budget","slack"],["budget","closeLimit"],["detail","detailRule"],["terrain","rule"],["hybrid","tolerance"]]){
    const path=`tools/${tool}.mjs`,text=await readFile(new URL("../"+path,import.meta.url),"utf8");
    assert(watched(path));
    assert.deepEqual(loosened(path,text,text),[]);
    const changed=text.replace(new RegExp(`(const ${name}=\\{\\w+:)`),"$19");
    assert.equal(loosened(path,text,changed).length,1,name);
  }
  assert(!watched("src/app.js"));
});
