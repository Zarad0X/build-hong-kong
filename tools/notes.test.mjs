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

test("the legacy notes list only shrinks",async()=>{
  const gone=[...legacyNotes].filter(id=>!ids.has(id));
  assert.deepEqual(gone,[],"these landmarks no longer exist; remove them from legacyNotes in tools/notes.mjs");
  const passing=[];
  for(const id of legacyNotes) if(!(await checkNote(id)).errors.length) passing.push(id);
  assert.deepEqual(passing,[],"these notes now pass the checks; remove them from legacyNotes in tools/notes.mjs so they stay that way");
});
