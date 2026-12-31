// The maintainer's pull request tool: whose turn it is, the wishlist, shared records and what a check said.
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import {findings,measured,mergeRecord,strike,turn} from "./pulls.mjs";
import {root} from "./registry.mjs";

test("it is the maintainer's turn when commits are newer than their last word",()=>{
  const pull=(pushed,...words)=>({author:"guest",pushed,words:words.map(([by,at])=>({by,at}))});
  assert.equal(turn(pull("2026-12-25T08:00:00Z"),"host"),"new");
  assert.equal(turn(pull("2026-12-25T08:00:00Z",["guest","2026-12-25T09:00:00Z"]),"host"),"new","the contributor's own comment is no answer");
  assert.equal(turn(pull("2026-12-25T08:00:00Z",["host","2026-12-24T09:00:00Z"],["guest","2026-12-25T08:01:00Z"]),"host"),"updated");
  assert.equal(turn(pull("2026-12-25T08:00:00Z",["host","2026-12-25T09:00:00Z"]),"host"),"waiting");
  assert.equal(turn({...pull("2026-12-25T08:00:00Z"),author:"host"},"host"),"own");
});

test("a merged place comes off the wishlist and nothing else moves",()=>{
  const text="# List\n\n**Kowloon** · 金魚街 · 油麻地戲院及紅磚屋 · 獅子山\n\n**Islands** · 長洲海傍\n\n| 油麻地戲院 | done |";
  assert.deepEqual(strike(text,["油麻地戲院"]),{text:text.replace(" · 油麻地戲院及紅磚屋",""),missing:[]});
  assert.equal(strike(text,["長洲海傍"]).text.includes("Islands"),false,"an empty district goes too");
  assert.deepEqual(strike(text,["藍屋"]),{text,missing:["藍屋"]});
});

test("the real wishlist has lists this can read",async()=>{
  const text=await readFile(path.join(root,"docs/WISHLIST.md"),"utf8"),line=text.split("\n").find(l=>/^\*\*[^*]+\*\* · /.test(l));
  assert(line,"docs/WISHLIST.md no longer lists taken places as **district** · name · name");
  const name=line.split(" · ")[1];assert.deepEqual(strike(text,[name]).missing,[]);
});

test("only a pull request's own entries reach the shared records",()=>{
  assert.deepEqual(mergeRecord({a:1,b:2},{a:9,b:3,c:4},["b","c"]),{a:1,b:3,c:4});
  assert.deepEqual(mergeRecord({a:1,b:2},{a:1},["b"]),{a:1});
});

test("each failure of a check is listed once",()=>{
  const out="  FAIL  pmq: a hole\n  warn  pmq: hard edge\n✖ pmq: each tier builds (12.5ms)\n  AssertionError [ERR_ASSERTION]: pmq: a hole\n  TypeError: x is not a function\n  site  0 holes\n  warn  pmq: hard edge\nNo failures.";
  assert.deepEqual(findings(out),{fails:["pmq: a hole","x is not a function"],warnings:["pmq: hard edge"]});
});

test("only what the official model says otherwise reaches the draft reply",()=>{
  const roofs="Roofs and terraces   area m²   at x, z        official   model   difference",walls="Walls   area m²   facing   at x, z        heights        model lies";
  const low="                         475   -8, 13           22.2     26.4   +4.2";
  const out=[roofs,"                         818   -25, -4          27.8     27.8   +0.0",low+"  <","",walls,"            822    223°   -32, -4      0.7 to 27.9    0.1 m further in","","< more than half a metre."].join("\n");
  assert.deepEqual(measured(out),[roofs,low]);
});
