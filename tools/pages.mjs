// Sync a reviewed build to a local checkout, or compare it to the deployed site.
import {execFileSync} from "node:child_process";
import {mkdir, readFile, readdir, realpath, unlink, writeFile} from "node:fs/promises";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
import assert from "node:assert/strict";
import {checkAll} from "./hybrid.mjs";
import {checkReviews} from "./quality.mjs";
import {loadRegistry} from "./registry.mjs";

const base = "https://zarad0x.github.io";
const atlas = "public/build-hong-kong";
const project = "src/content/projects/build-hong-kong/index.md";
const site = fileURLToPath(new URL("../site/", import.meta.url));
const [mode, checkout] = process.argv.slice(2);
const bundle = /^(?:landmarks\.[a-f0-9]{10}\.js|style\.[a-f0-9]{10}\.css)$/;

const places = await loadRegistry();
const ids = places.map(place => place.id);
assert(ids.length && new Set(ids).size === ids.length, "Invalid landmark registry");
const files = ["index.html", "sw.js", "icon.png", "og.jpg", ...(await readdir(site)).filter(name => bundle.test(name))];
assert.equal(files.length, 6, "Expected one JS and one CSS bundle");
// landmarks/ holds one or two hashed chunks per landmark, fetched on demand by loader.js.
const chunk = /^[a-z0-9-]+\.(?:map|close)\.[a-f0-9]{10}\.js$/;
// props/ holds the shared trees and buses, which landmarks load the same way.
const prop = /^[a-z0-9-]+(?:\.(?:map|close))?\.[a-f0-9]{10}\.js$/;
for (const folder of ["thumbs", "vendor", "landmarks", "props", "ground", "fonts"]) {
  for (const entry of await readdir(join(site, folder), {withFileTypes:true})) {
    assert(entry.isFile() && !entry.name.startsWith("."), "Unexpected asset in " + folder);
    files.push(folder + "/" + entry.name);
  }
}
assert.deepEqual(files.filter(f => f.startsWith("thumbs/")).sort(), ids.map(id => "thumbs/" + id + ".png").sort());
assert(files.filter(f => f.startsWith("landmarks/")).every(f => chunk.test(f.slice(10))), "Unexpected file in landmarks/");
assert.match(files.filter(f => f.startsWith("fonts/")).sort().join(" "), /^fonts\/OFL\.txt fonts\/kai\.[a-f0-9]{10}\.woff$/, "Unexpected file in fonts/");
assert(files.filter(f => f.startsWith("props/")).every(f => prop.test(f.slice(6))), "Unexpected file in props/");
// ground/ holds the street surfaces between landmarks, fetched when the view comes near.
assert(files.filter(f => f.startsWith("ground/")).every(f => /^ground\/[a-z0-9-]+\.[a-f0-9]{10}\.js$/.test(f)), "Unexpected file in ground/");
// Everything the bundle loads on demand has to be published with it.
const named = /(?:landmarks|props|ground|fonts)\/[a-z0-9-]+(?:\.(?:map|close))?\.[a-f0-9]{10}\.(?:js|woff)/g;
const loaded = (await readFile(join(site, files.find(f => /^landmarks\.[a-f0-9]{10}\.js$/.test(f))), "utf8")).match(named) ?? [];
assert.deepEqual([...new Set(loaded)].filter(f => !files.includes(f)), [], "The bundle loads files that would not be published");
assert.deepEqual([...new Set(files.filter(f => f.startsWith("landmarks/") && f.includes(".map.")).map(f => f.slice(10).split(".")[0]))].sort(), [...ids].sort(), "Every landmark needs a map chunk");
const counts = [/\b\d+(?= Hong Kong landmarks\b)/g, /(?<=Build Hong Kong places )\d+(?= landmarks\b)/g];

async function sync() {
  assert(checkout, "Pass the path to the Zarad0X.github.io checkout after --");
  await checkAll(places);
  await checkReviews(places);
  const root = await realpath(checkout);
  const git = (...args) => execFileSync("git", args, {cwd:root, encoding:"utf8"}).trim();
  assert.equal(git("rev-parse","--show-toplevel"), root);
  assert.match(git("remote","get-url","origin"), /^(?:https:\/\/github\.com\/|git@github\.com:)Zarad0X\/Zarad0X\.github\.io(?:\.git)?$/i);
  assert.equal(git("status","--porcelain","--untracked-files=all","--ignored","--",atlas,project), "", "Review pending website edits before syncing");
  const dest = join(root, atlas);
  const page = join(root, project);
  for (const path of [dest, join(dest,"thumbs"), join(dest,"vendor"), page]) {
    assert.equal(await realpath(path), path, "Unexpected symlink in website checkout");
  }
  for (const folder of ["landmarks", "props", "ground", "fonts"]) {
    await mkdir(join(dest,folder), {recursive:true});
    assert.equal(await realpath(join(dest,folder)), join(dest,folder), "Unexpected symlink in website checkout");
  }
  // Tabs opened before this deploy still hold the previous register and fetch its chunks on
  // demand, so the chunks the deployed bundle names are kept for one more release.
  const previous = new Set();
  for (const name of await readdir(dest)) {
    if (!/^landmarks\.[a-f0-9]{10}\.js$/.test(name)) continue;
    for (const match of (await readFile(join(dest,name), "utf8")).matchAll(named)) previous.add(match[0]);
  }
  const original = await readFile(page, "utf8");
  let text = original;
  // The current portfolio copy deliberately omits a numeric landmark count.
  const numbered = counts.some(pattern => text.match(pattern));
  assert(text.includes("/build-hong-kong/"), "Check the atlas link in the project page");
  if (numbered) for (const pattern of counts) {
    assert.equal(text.match(pattern)?.length, 1, "Review the changed landmark count wording in " + project);
    text = text.replace(pattern, String(ids.length));
  }
  const tracked = git("ls-files","--stage","--",atlas).split("\n");
  assert(tracked.every(line => line.startsWith("100")), "Unexpected symlink or submodule in " + atlas);
  for (const name of files) {
    const bytes = await readFile(join(site,name));
    const target = join(dest,name);
    const old = await readFile(target).catch(err => { if (err.code !== "ENOENT") throw err; });
    if (!old?.equals(bytes)) await writeFile(target, bytes);
  }
  for (const name of await readdir(dest)) {
    if (bundle.test(name) && !files.includes(name)) await unlink(join(dest,name));
  }
  // Older chunks are removed: the folders hold what this build and the one before it load.
  for (const [folder, pattern] of [["landmarks", chunk], ["props", prop], ["ground", /^[a-z0-9-]+\.[a-f0-9]{10}\.js$/], ["fonts", /^kai\.[a-f0-9]{10}\.woff$/]]) for (const name of await readdir(join(dest,folder))) {
    const file = folder + "/" + name;
    if (pattern.test(name) && !files.includes(file) && !previous.has(file)) await unlink(join(dest,folder,name));
  }
  if (text !== original) await writeFile(page,text);
  console.log(git("status","--short","--",atlas,project) || "Website checkout already matches.");
}

async function download(path) {
  const res = await fetch(base + path, {signal:AbortSignal.timeout(30000)});
  assert(res.ok, path + " returned HTTP " + res.status);
  return Buffer.from(await res.arrayBuffer());
}

async function check() {
  const queue = [...files];
  async function worker() {
    while (queue.length) {
      const name = queue.shift();
      const live = await download("/build-hong-kong/" + name);
      assert(live.equals(await readFile(join(site,name))), "Live file differs: " + name);
    }
  }
  await Promise.all(Array.from({length:5}, worker));
  const text = (await download("/projects/build-hong-kong/")).toString();
  assert(text.includes("/build-hong-kong/"), "Missing atlas link on the project page");
  const numbered = counts.some(pattern => text.match(pattern));
  if (numbered) for (const pattern of counts) {
    const values = text.match(pattern);
    assert(values?.every(n => Number(n) === ids.length), "Check the landmark count on the project page");
  }
  console.log(base + "/build-hong-kong/ matches all " + files.length + " files. Project link verified. Registry size: " + ids.length);
}

if (mode === "sync") await sync();
else if (mode === "check") await check();
else throw new Error("Use pages:sync or pages:check");
