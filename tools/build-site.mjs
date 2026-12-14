// Packs src/ into a deployable folder: every landmark script is minified and joined
// into one file in page order, so the browser makes one request instead of seventy.
// The generators, textures and thumbnails are not altered.
//
//   npm run build            -> site/
//   node tools/build-site.mjs <output folder>
import {createHash} from "node:crypto";
import {cp, mkdir, readFile, rm, writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {transform} from "esbuild";

const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const source=path.join(root,"src");
const output=path.resolve(process.argv[2]??path.join(root,"site"));
const stamp=text=>createHash("sha256").update(text).digest("hex").slice(0,10);

let page=await readFile(path.join(source,"index.html"),"utf8");
const tag=/[ \t]*<script defer src="(?!vendor\/)([^"?]+)(?:\?[^"]*)?"><\/script>\n/g;
const scripts=[...page.matchAll(tag)].map(match=>match[1]);
if(!scripts.length) throw new Error("No landmark scripts found in src/index.html");

const parts=[];
for(const name of scripts){
  const code=await readFile(path.join(source,name),"utf8");
  parts.push((await transform(code,{minify:true,legalComments:"none",sourcefile:name})).code.trimEnd());
}
const bundle=parts.join("\n;\n")+"\n";
const bundleName=`landmarks.${stamp(bundle)}.js`;

const css=(await transform(await readFile(path.join(source,"style.css"),"utf8"),{loader:"css",minify:true})).code;
const cssName=`style.${stamp(css)}.css`;

let first=true;
page=page.replace(tag,()=>{
  if(!first) return "";
  first=false;
  return `  <script defer src="${bundleName}"></script>\n`;
});
const styleTag=/<link rel="stylesheet" href="style\.css[^"]*">/;
if(!styleTag.test(page)) throw new Error("Stylesheet link not found in src/index.html");
page=page.replace(styleTag,`<link rel="stylesheet" href="${cssName}">`);

await rm(output,{recursive:true,force:true});
await mkdir(output,{recursive:true});
await Promise.all([
  writeFile(path.join(output,"index.html"),page),
  writeFile(path.join(output,bundleName),bundle),
  writeFile(path.join(output,cssName),css),
  cp(path.join(source,"vendor"),path.join(output,"vendor"),{recursive:true}),
  cp(path.join(source,"thumbs"),path.join(output,"thumbs"),{recursive:true}),
  cp(path.join(source,"icon.png"),path.join(output,"icon.png")),
  cp(path.join(source,"og.jpg"),path.join(output,"og.jpg")),
]);
console.log(`${scripts.length} scripts -> ${bundleName} (${(bundle.length/1024).toFixed(0)} KB) in ${path.relative(process.cwd(),output)||"."}`);
