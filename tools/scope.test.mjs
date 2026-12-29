// The one-landmark-or-one-topic guard (tools/scope.mjs).
import assert from "node:assert/strict";
import test from "node:test";
import {classify, fromFork, verdict} from "./scope.mjs";

test("a landmark with its notes, thumbnail, recipe and budget record passes",()=>{
  const v=verdict(classify(["src/landmarks/po-lin/landmark.json","src/landmarks/po-lin/close/chiwen.js","src/thumbs/po-lin.png",
    "studio/landmarks/po-lin.md","studio/tools/po-lin/chiwen.py","tools/map-budget.json","tools/old-form.json"]));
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
test("the maintainer may waive the photo match beside the landmark; a fork may not",()=>{
  const groups=classify(["src/landmarks/x/x.js","tools/match-waived.json"]),repo=full_name=>({repo:{full_name}});
  assert.deepEqual(groups.shared,[]);
  assert.equal(verdict(groups,{fork:true}).problems.length,1);
  for(const fork of [false,null]){const v=verdict(groups,{fork});assert.equal(v.problems.length,0);assert.equal(v.warnings.length,1);}
  assert.equal(verdict(classify(["tools/match-waived.json"]),{fork:true}).problems.length,1);
  assert.equal(fromFork({pull_request:{head:repo("someone/atlas"),base:repo("owner/atlas")}}),true);
  assert.equal(fromFork({pull_request:{head:repo("owner/atlas"),base:repo("owner/atlas")}}),false);
  // A deleted fork has no repository any more; it is still not ours.
  assert.equal(fromFork({pull_request:{head:{repo:null},base:repo("owner/atlas")}}),true);
  assert.equal(fromFork(null),null);
});
test("the maintainer's own pull request may bring the indexes along",()=>{
  assert.deepEqual(verdict(classify(["src/landmarks/x/x.js","docs/WISHLIST.md","studio/ledger.json"]),{fork:false}),{problems:[],warnings:[]});
});
