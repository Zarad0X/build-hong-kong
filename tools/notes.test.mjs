// Working notes: every landmark outside the frozen legacy list keeps a note in the template's
// form, with linked evidence and a source and verdict for each fact. See tools/notes.mjs.
import assert from "node:assert/strict";
import test from "node:test";
import {loadRegistry} from "./registry.mjs";
import {checkNote, legacyNotes} from "./notes.mjs";

const places=await loadRegistry();
const ids=new Set(places.map(place=>place.id));

for(const place of places){
  if(legacyNotes.has(place.id)) continue;
  test(`${place.id}: the working note traces the model to evidence`,async()=>{
    const {errors}=await checkNote(place.id);
    assert.deepEqual(errors,[],"\n"+errors.join("\n"));
  });
}

// The legacy list as it was when the check was introduced. legacyNotes may lose entries, never gain them:
// a new landmark's note is always checked.
const frozen=new Set(["avenue","bc","boc","cfa","choi","ckcentre","clock","coliseum","cultural","exchange","ferry",
  "heritage","hkcec","hkmoa","hku","hopewell","hsbc","icc","ifc","k11","kaitak","landmark","lippo",
  "mandarin","mhh","mplus","nanlian","oldbank","palace","peak","peninsula","plaza","regent",
  "rosewood","space","taio","tian","tko","tsingma","wheel","wts","xiqu"]);

test("the legacy notes list only shrinks",async()=>{
  const added=[...legacyNotes].filter(id=>!frozen.has(id));
  assert.deepEqual(added,[],"legacyNotes in tools/notes.mjs may only lose entries. Write the note in the template's form instead.");
  const gone=[...legacyNotes].filter(id=>!ids.has(id));
  assert.deepEqual(gone,[],"these landmarks no longer exist; remove them from legacyNotes in tools/notes.mjs");
  const passing=[];
  for(const id of legacyNotes) if(!(await checkNote(id)).errors.length) passing.push(id);
  assert.deepEqual(passing,[],"these notes now pass the checks; remove them from legacyNotes in tools/notes.mjs so they stay that way");
});
