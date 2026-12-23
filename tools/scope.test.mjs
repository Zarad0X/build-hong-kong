// The one-landmark-or-one-topic guard (tools/scope.mjs).
import assert from "node:assert/strict";
import test from "node:test";
import {classify, verdict} from "./scope.mjs";

test("a landmark with its notes, thumbnail, recipe and budget record passes",()=>{
  const v=verdict(classify(["src/landmarks/po-lin/landmark.json","src/landmarks/po-lin/close/chiwen.js","src/thumbs/po-lin.png",
    "studio/landmarks/po-lin.md","studio/tools/po-lin/chiwen.py","tools/map-budget.json"]));
  assert.deepEqual(v,{problems:[],warnings:[]});
});
test("a landmark with a change to shared code fails; shared code alone passes",()=>{
  assert.equal(verdict(classify(["src/landmarks/tsz-shan/landmark.json","src/app.js"])).problems.length,1);
  assert.equal(verdict(classify(["src/landmarks/x/x.js","studio/tools/export_mesh.py"])).problems.length,1);
  assert.deepEqual(verdict(classify(["src/app.js","tools/budget.mjs"])).problems,[]);
});
test("shared lists only warn",()=>{
  const v=verdict(classify(["src/landmarks/x/x.js","docs/WISHLIST.md"]));
  assert.equal(v.problems.length,0);assert.equal(v.warnings.length,1);
});
