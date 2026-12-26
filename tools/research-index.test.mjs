// The shared indexes are generated from per-landmark files (tools/research-index.mjs). These
// tests check the fragments a pull request adds; whether the committed indexes are regenerated
// is the maintainer's step (npm run index); pages:sync only reminds, as the site does not carry them.
import assert from "node:assert/strict";
import test from "node:test";
import {build, ownerOf, sections} from "./research-index.mjs";
import {loadRegistry} from "./registry.mjs";

test("every sources.json, sources.md and about.md fragment is well formed",async()=>{
  const {problems}=await build();
  assert.deepEqual(problems,[],problems.join("\n"));
});

test("sections split on level-two headings outside code blocks",()=>{
  const {head,sections:list}=sections("# T\n\nintro\n\n```sh\n## not a heading\n```\n\n## A\n\ntext\n\n### sub\n\n## B · `b`\n");
  assert.equal(head,"# T\n\nintro\n\n```sh\n## not a heading\n```\n");
  assert.deepEqual(list,["## A\n\ntext\n\n### sub\n","## B · `b`\n"]);
});

test("--split finds the landmark a section belongs to",async()=>{
  const places=await loadRegistry();
  assert.equal(ownerOf("## 中銀大廈 · `boc`",places,"sources"),"boc");
  assert.equal(ownerOf("## 渣打銀行大廈 · Standard Chartered Bank Building",places,"sources"),"scb");
  assert.equal(ownerOf("## 中銀大廈",places,"notes"),"boc");
  assert.equal(ownerOf("## 灣仔中環廣場",places,"notes"),"plaza");
  assert.equal(ownerOf("## 一處還沒有模型的地方",places,"notes"),null);
});
