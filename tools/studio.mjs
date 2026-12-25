// Local, dependency-free field notes. Only "init" writes, never over an existing file.
import {affected} from "./affected.mjs";
import assert from "node:assert/strict";
import {readFile, readdir, stat, writeFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {join} from "node:path";
import {loadRegistry} from "./registry.mjs";
import {checkReviews} from "./quality.mjs";
import {checkAll} from "./hybrid.mjs";
import {checkNote, legacyNotes} from "./notes.mjs";
import {recurring} from "./match-core.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = path => readFile(join(root, path), "utf8");
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const nonempty = value => typeof value === "string" && value.trim().length > 0;
const states = ["trial", "verified", "shared", "retired"];
const evidenceLink = /^https:\/\/(github\.com\/(user-attachments\/|Zarad0X\/build-hong-kong\/(assets\/|raw\/[0-9a-f]{40}\/studio\/evidence\/))|user-images\.githubusercontent\.com\/|private-user-images\.githubusercontent\.com\/)/;
// A later failure supersedes an earlier pass on the same landmark.
function latestOutcomes(r) {
  return [...new Map(r.cases.map(c => [c.id, c.outcome])).values()];
}
const distinct = r => latestOutcomes(r).filter(o => o === "pass").length;

async function load() {
  const names = (await readdir(join(root,"studio/records"))).filter(n => n.endsWith(".json")).sort();
  assert(names.length, "No records found");
  return Promise.all(names.map(async name => {
    const file = "studio/records/" + name;
    try {
      const r = JSON.parse(await read(file));
      const key = name.slice(0, -5);
      assert(slug.test(key), "Use a lowercase filename with hyphens");
      assert(["lesson","asset"].includes(r.type), "Invalid type");
      assert(states.includes(r.status), "Invalid status");
      for (const field of ["title","method","limit","retest"]) assert(nonempty(r[field]), "Missing " + field);
      assert(Array.isArray(r.tags) && r.tags.length && r.tags.every(nonempty), "Missing tags");
      assert(Array.isArray(r.cases) && r.cases.length, "Missing cases");
      for (const c of r.cases) {
        assert(nonempty(c.id) && slug.test(c.id) && nonempty(c.result), "Missing landmark or result");
        assert(["pass","fail","partial"].includes(c.outcome), "Invalid outcome");
        assert(Array.isArray(c.evidence) && c.evidence.length, "Missing evidence");
        for (const path of c.evidence) {
          // Screenshots are links (a pull request attachment, or a file kept in an old commit of main), never files in the repository.
          if (/^https:\/\//.test(path)) {
            assert(evidenceLink.test(path), "Evidence images must be a GitHub attachment link or a raw link pinned to a full commit id: " + path);
            continue;
          }
          assert(nonempty(path) && /^(studio|src|research|tools)\//.test(path) && !path.split("/").includes(".."), "Invalid evidence path");
          assert(!/\.(png|jpe?g|gif|webp)$/i.test(path), "Do not commit screenshots; link them instead (see AGENTS.md): " + path);
          assert((await stat(join(root,path))).isFile(), "Not a file: " + path);
        }
      }
      if (r.status === "verified") assert(distinct(r) >= 1, "Need a passing case");
      if (r.status === "shared") {
        assert(distinct(r) >= 2, "Need passing cases on two distinct landmarks");
        assert(latestOutcomes(r).every(o => o === "pass"), "Recheck unresolved cases before sharing");
        assert(nonempty(r.decision), "Document the shared scope, review and rollback");
      }
      if (r.status === "retired") assert(nonempty(r.decision), "Document reason and fallback");
      return {...r,key};
    } catch (err) { throw new Error(file + " — " + err.message); }
  }));
}

async function main([cmd = "find", ...args]) {
  if (cmd === "init") {
    assert(args.length === 1 && slug.test(args[0]), "Usage: init <landmark-id>");
    const file = "studio/landmarks/" + args[0] + ".md";
    const template = await read("studio/templates/landmark.md");
    await writeFile(join(root,file), template.replaceAll("{{id}}",args[0]), {flag:"wx"});
    console.log(file);
    return;
  }
  if (cmd === "notes") {
    // npm run studio -- notes [id ...]: check working notes against the template (tools/notes.mjs).
    const ids = args.length ? args : (await loadRegistry()).map(place => place.id).filter(id => !legacyNotes.has(id));
    let failed = false;
    for (const id of ids) {
      const {errors, warnings} = await checkNote(id);
      failed ||= errors.length > 0;
      console.log(`${id}: ${errors.length ? errors.length + " problem(s)" : "ok"}${warnings.length ? ", " + warnings.length + " warning(s)" : ""}${legacyNotes.has(id) ? " (legacy note, not enforced)" : ""}`);
      for (const line of errors) console.log("  FAIL  " + line);
      for (const line of warnings) console.log("  warn  " + line);
    }
    if (failed) process.exitCode = 1;
    return;
  }
  const records = await load();
  if (cmd === "check") {
    let notes = 0;
    // With ids, only those landmarks: for one pull request over a main that has passed. CI gives none.
    // HK_BASE narrows it to what the branch can have changed (tools/affected.mjs).
    const all=await loadRegistry(),places=args.length?all.filter(place=>args.includes(place.id)):await affected(all);
    for (const id of args) assert(places.some(place=>place.id===id), "Unknown landmark " + id);
    const reviewed=await checkAll(places);
    console.log((await checkReviews(places))+" versioned reviews and spatial checks passed in both close views.");
    console.log(reviewed+" method plans checked. "+(places.length-reviewed)+" unchanged legacy models excluded.");
    for (const place of places) {
      if (legacyNotes.has(place.id)) continue;
      const {errors} = await checkNote(place.id);
      assert(!errors.length, errors.join("\n") + "\nRun: npm run studio -- notes " + place.id);
      notes++;
    }
    console.log(records.length + " records OK. Evidence paths and structure checked. " + notes + " working notes trace to evidence (" + legacyNotes.size + " older notes not yet in the template's form). Visual review remains manual.");
  } else if (cmd === "show") {
    const record = records.find(r => r.key === args[0]);
    assert(record, "Unknown record. Use find to list keys.");
    if(args.includes("--json")){console.log(JSON.stringify(record,null,2));return;}
    const label={pass:"通過",partial:"部分",fail:"失敗"};
    console.log(`${record.key}  [${record.status} · ${record.type}]
${record.title}

做法　${record.method}
限制　${record.limit}
複驗　${record.retest}${record.decision?`\n決定　${record.decision}`:""}

案例`);
    for(const item of record.cases) console.log(`  ${item.id} · ${label[item.outcome]}　${item.result}\n    ${item.evidence.join("  ")}`);
  } else if (cmd === "find") {
    const terms = args.map(t => t.toLowerCase());
    const matches = records.map(r => {
      const content = JSON.stringify(r).toLowerCase();
      return {r, score:terms.filter(t => content.includes(t)).length};
    }).filter(m => !terms.length || m.score).sort((a,b) => b.score-a.score);
    for (const {r} of matches) console.log(r.key, "[" + r.status + "/" + r.type + "]", r.title);
    if (!matches.length) console.log("No match. Try a landmark ID or a shorter term.");
  } else if (cmd === "review") {
    for (const r of records) {
      if (r.status === "retired") continue;
      const next = latestOutcomes(r).some(o => o !== "pass") ? "recheck" :
        r.status === "shared" ? "maintain" : distinct(r) >= 2 ? "review for reuse" :
        r.status === "trial" ? "review trial" : "one landmark";
      console.log(r.key, "[" + next + "]", r.retest);
    }
    // Differences reviewers keep finding, from the 差異清單 of every working note.
    const notes = await Promise.all((await readdir(join(root,"studio/landmarks"))).filter(n => n.endsWith(".md")).map(async n => [n.slice(0,-3), await read("studio/landmarks/"+n)]));
    for (const [item, ids] of recurring(notes)) console.log("差異清單 " + item, "[" + ids.length + " landmarks]", ids.join(", ") + ". Is it one cause? Then make it a rule, a shared material or a check (studio/EVOLUTION.md).");
  } else throw new Error("Use find [terms], show <key>, init <id>, notes [id], check or review.");
}
main(process.argv.slice(2)).catch(err => { console.error(err.message); process.exitCode = 1; });
