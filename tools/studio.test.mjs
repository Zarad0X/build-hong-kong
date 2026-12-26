import test from "node:test";
import assert from "node:assert/strict";
import {copyFile, mkdir, mkdtemp, readFile, rm, writeFile} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {spawnSync} from "node:child_process";

async function fixture(t) {
  const dir = await mkdtemp(join(tmpdir(), "hk-studio-"));
  t.after(() => rm(dir, {recursive:true, force:true}));
  for (const path of ["tools","studio/templates","studio/records","studio/landmarks","src/landmarks"]) {
    await mkdir(join(dir,path), {recursive:true});
  }
  for (const file of ["studio.mjs","affected.mjs","scope.mjs","limits.mjs","registry.mjs","notes.mjs","quality.mjs","quality-baseline.json","match-core.mjs","match-baseline.json","match-waived.json","notes-baseline.json","hybrid.mjs","hybrid-baseline.json","sandbox.mjs"])
    await copyFile(new URL("./"+file,import.meta.url),join(dir,"tools",file));
  const evidence = "studio/templates/landmark.md";
  await writeFile(join(dir,evidence), "# {{id}}");
  const call = (...args) => spawnSync(process.execPath, ["tools/studio.mjs",...args], {cwd:dir,encoding:"utf8"});
  const item = {type:"lesson",status:"verified",title:"天台",tags:["roof"],method:"compare",
    limit:"local",retest:"inspect",cases:[{id:"k11",outcome:"pass",result:"measured",evidence:[evidence]}]};
  const save = () => writeFile(join(dir,"studio/records/roof-check.json"),JSON.stringify(item));
  return {dir,call,item,save};
}

test("initialization preserves notes and rejects invalid IDs", async t => {
  const {dir,call} = await fixture(t);
  assert.equal(call("init","new-id").status,0);
  const path = join(dir,"studio/landmarks/new-id.md");
  assert.equal(await readFile(path,"utf8"),"# new-id");
  await writeFile(path,"kept");
  assert.notEqual(call("init","new-id").status,0);
  assert.equal(await readFile(path,"utf8"),"kept");
  assert.notEqual(call("init","../escape").status,0);
});

test("find and show work, missing evidence fails checks", async t => {
  const {call,item,save} = await fixture(t);
  await save();
  assert.match(call("find","ROOF").stdout,/roof-check/);
  assert.match(call("find","天台").stdout,/roof-check/);
  assert.equal(JSON.parse(call("show","roof-check","--json").stdout).title,"天台");
  item.cases[0].evidence = ["studio/missing.png"];
  await save();
  assert.notEqual(call("check").status,0);
});

test("independent passes suggest review, never silently promote, regression invalidates a pass", async t => {
  const {call,item,save} = await fixture(t);
  item.status = "shared";
  item.decision = "review and fallback";
  item.cases.push({...item.cases[0]});
  await save();
  assert.match(call("check").stderr,/distinct/);
  item.cases.push({...item.cases[0],id:"mplus"});
  item.status = "verified";
  await save();
  assert.match(call("review").stdout,/review for reuse/);
  assert.equal(JSON.parse(call("show","roof-check","--json").stdout).status,"verified");
  item.status = "shared";
  await save();
  assert.equal(call("check").status,0);
  item.cases.push({...item.cases[0],outcome:"fail"});
  await save();
  assert.notEqual(call("check").status,0);
  item.status = "verified";
  await save();
  assert.match(call("review").stdout,/recheck/);
});
