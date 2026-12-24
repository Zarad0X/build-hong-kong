// The close budget's advice (tools/budget.mjs); the per-landmark checks run in landmark-checks.mjs.
import assert from "node:assert/strict";
import test from "node:test";
import {closeLimit, closeWarnings} from "./budget.mjs";

test("a close model only ever warns, and only past the advised size",()=>{
  assert.deepEqual(closeWarnings("x",closeLimit.warn),[]);
  assert.equal(closeWarnings("x",closeLimit.warn+1).length,1);
  assert.equal(closeWarnings("x",5000000).length,1);
});
