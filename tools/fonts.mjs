// Temple boards and shop signs are written with a brush (Kai) typeface through canvas, which can
// only use what the visitor's computer has installed. Windows, phones and many Macs have none of
// the names the landmarks ask for, and the boards came out in ordinary print. The page therefore
// carries a small Kai font with just the characters the landmarks use, and src/loader.js puts it
// behind the usual names when the computer has none of them. Landmark code does not change: write
// ctx.font='700 90px "Kaiti TC","Noto Serif TC",serif' as before.
//
//   npm run fonts              rebuild src/fonts/kai.woff from the pinned open-licence font
//   npm run fonts -- --check   name the characters it lacks (also run before the site is published)
//
// src/fonts/ is shared, so a landmark pull request leaves it alone; the maintainer rebuilds it after
// merging. The font is LXGW WenKai under the SIL Open Font License
// (src/fonts/OFL.txt), whose notice allows subsets made for web delivery.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {mkdir,readFile,readdir,writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {deflateSync,inflateSync} from "node:zlib";
import {loadRegistry,root,source} from "./registry.mjs";

export const kaiFile="fonts/kai.woff";
// The names loader.js defines. Asking for any Kai typeface counts as a user of the font.
const asks=/Kaiti|KaiTi|BiauKai|DFKai|UKai/;
const ascii=Array.from({length:95},(_,i)=>String.fromCharCode(32+i));

// {ids, characters}: the landmarks and streets (<id>-fronts.js) that ask for a Kai typeface, and every character of Chinese
// text or punctuation in their scripts. Comments count too; the few extra glyphs are cheaper than
// guessing which strings end up on a board. landmark.json does not: its text stands on the page, not on a model.
export async function kaiUse(places){
  const ids=[],characters=new Set(ascii),add=text=>{for(const c of text) if(/[\p{Script=Han}\u00b7\u3000-\u303f\uff01-\uff5e]/u.test(c)) characters.add(c);};
  for(const place of places){
    const code=(await Promise.all([...place.scripts.map,...place.scripts.close].map(file=>readFile(path.join(source,file),"utf8")))).join("\n");
    if(!asks.test(code)) continue;
    ids.push(place.id);
    add(code.replace(/\\u([0-9a-fA-F]{4})/g,(_,hex)=>String.fromCharCode(parseInt(hex,16))));
  }
  for(const file of await readdir(path.join(source,"districts/ground"))){
    if(!file.endsWith("-fronts.js")) continue;
    const code=await readFile(path.join(source,"districts/ground",file),"utf8");
    if(/kai:true|KAI/.test(code)){ids.push(file.replace("-fronts.js",""));add(code);}
  }
  return {ids,characters:[...characters].sort()};
}

// Table directory of a TrueType or WOFF file: name -> bytes.
function tables(file){
  const woff=file.toString("latin1",0,4)==="wOFF",count=file.readUInt16BE(woff?12:4),found=new Map();
  for(let i=0;i<count;i++){
    const at=woff?44+i*20:12+i*16,name=file.toString("latin1",at,at+4);
    if(!woff){const from=file.readUInt32BE(at+8);found.set(name,file.subarray(from,from+file.readUInt32BE(at+12)));continue;}
    const from=file.readUInt32BE(at+4),packed=file.readUInt32BE(at+8),size=file.readUInt32BE(at+12);
    const bytes=file.subarray(from,from+packed);found.set(name,packed<size?inflateSync(bytes):bytes);
  }
  return found;
}

// Character code -> glyph number, from a format 12 or format 4 table.
function characterMap(cmap){
  const map=new Map(),places=[];
  for(let i=0;i<cmap.readUInt16BE(2);i++) places.push(cmap.readUInt32BE(8+i*8));
  const at=places.find(p=>cmap.readUInt16BE(p)===12)??places.find(p=>cmap.readUInt16BE(p)===4);
  assert(at!==undefined,"The font has no Unicode table this tool can read.");
  if(cmap.readUInt16BE(at)===12){
    for(let i=0,n=cmap.readUInt32BE(at+12);i<n;i++){
      const [from,to,glyph]=[0,4,8].map(k=>cmap.readUInt32BE(at+16+i*12+k));
      for(let c=from;c<=to;c++) map.set(c,glyph+c-from);
    }
    return map;
  }
  const n=cmap.readUInt16BE(at+6)/2,ends=at+14,starts=ends+n*2+2,deltas=starts+n*2,ranges=deltas+n*2;
  for(let i=0;i<n;i++){
    const from=cmap.readUInt16BE(starts+i*2),to=cmap.readUInt16BE(ends+i*2),delta=cmap.readUInt16BE(deltas+i*2),range=cmap.readUInt16BE(ranges+i*2);
    for(let c=from;c<=to&&c<0xffff;c++){
      const glyph=range?cmap.readUInt16BE(ranges+i*2+range+(c-from)*2):c;
      if(!range||glyph) map.set(c,(glyph+delta)&0xffff);
    }
  }
  return map;
}
export const charactersIn=file=>new Set([...characterMap(tables(file).get("cmap")).keys()].map(c=>String.fromCodePoint(c)));

// One outline without its hinting program; parts of a composite are renumbered through `number`.
function outline(glyph,number){
  if(!glyph.length) return glyph;
  const contours=glyph.readInt16BE(0);
  if(contours>=0){
    const at=10+contours*2,skip=glyph.readUInt16BE(at);
    return Buffer.concat([glyph.subarray(0,at),Buffer.alloc(2),glyph.subarray(at+2+skip)]);
  }
  const copy=Buffer.from(glyph);let at=10,flags;
  do{
    flags=copy.readUInt16BE(at);
    copy.writeUInt16BE(flags&~0x100,at);copy.writeUInt16BE(number(copy.readUInt16BE(at+2)),at+2);
    at+=4+(flags&1?4:2)+(flags&8?2:flags&0x40?4:flags&0x80?8:0);
  }while(flags&0x20);
  return copy.subarray(0,at);
}

const words=(...list)=>{const b=Buffer.alloc(list.length*2);list.forEach((v,i)=>b.writeUInt16BE(v&0xffff,i*2));return b;};
const longs=(...list)=>{const b=Buffer.alloc(list.length*4);list.forEach((v,i)=>b.writeUInt32BE(v>>>0,i*4));return b;};
const padded=b=>Buffer.concat([b,Buffer.alloc((4-b.length%4)%4)]);
function checksum(b){let sum=0;for(let i=0,p=padded(b);i<p.length;i+=4) sum=(sum+p.readUInt32BE(i))>>>0;return sum;}

function nameTable(entries){
  const strings=[],records=[];let at=0;
  for(const [id,text] of entries){
    const b=Buffer.from(text,"utf16le").swap16();
    records.push(words(3,1,0x409,id,b.length,at));strings.push(b);at+=b.length;
  }
  return Buffer.concat([words(0,entries.length,6+entries.length*12),...records,...strings]);
}

// A WOFF file holding only `characters`.
export function subset(font,characters){
  const from=tables(font),map=characterMap(from.get("cmap")),head=Buffer.from(from.get("head")),glyf=from.get("glyf"),loca=from.get("loca");
  const long=head.readInt16BE(50)===1,start=g=>long?loca.readUInt32BE(g*4):loca.readUInt16BE(g*2)*2;
  const codes=characters.map(c=>c.codePointAt(0)).sort((a,b)=>a-b);
  const absent=codes.filter(c=>!map.get(c));
  assert(!absent.length,"The font itself has no "+absent.map(c=>String.fromCodePoint(c)).join(" "));
  assert(codes.every(c=>c<0xffff),"Characters outside the basic plane need a format 12 table.");
  const kept=[0],place=new Map([[0,0]]),number=g=>{if(!place.has(g)){place.set(g,kept.length);kept.push(g);}return place.get(g);};
  codes.forEach(c=>number(map.get(c)));
  const outlines=[];
  for(let i=0;i<kept.length;i++) outlines.push(padded(outline(glyf.subarray(start(kept[i]),start(kept[i]+1)),number)));
  const offsets=[0];outlines.forEach(o=>offsets.push(offsets.at(-1)+o.length));
  const hhea=Buffer.from(from.get("hhea")),maxp=Buffer.from(from.get("maxp")),hmtx=from.get("hmtx"),wide=hhea.readUInt16BE(34);
  const metrics=kept.map(g=>g<wide?hmtx.subarray(g*4,g*4+4)
    :Buffer.concat([hmtx.subarray((wide-1)*4,(wide-1)*4+2),hmtx.subarray(wide*4+(g-wide)*2,wide*4+(g-wide)*2+2)]));
  hhea.writeUInt16BE(kept.length,34);maxp.writeUInt16BE(kept.length,4);
  maxp.fill(0,16,28);head.writeInt16BE(1,50);head.writeUInt32BE(0,8);
  const runs=[];
  for(const c of codes){const last=runs.at(-1),g=place.get(map.get(c));if(last&&last[1]+1===c&&last[2]+c-last[0]===g) last[1]=c;else runs.push([c,c,g]);}
  runs.push([0xffff,0xffff,0]);
  const n=runs.length,power=2**Math.floor(Math.log2(n)),body=Buffer.concat([
    words(n*2,power*2,Math.log2(power),(n-power)*2),words(...runs.map(r=>r[1])),words(0),words(...runs.map(r=>r[0])),
    words(...runs.map(([c,,g])=>c===0xffff?1:g-c)),words(...runs.map(()=>0))]);
  const cmap=Buffer.concat([words(0,1,3,1),longs(12),words(4,body.length+6,0),body]);
  const post=Buffer.alloc(32);from.get("post").copy(post,0,0,32);post.writeUInt32BE(0x30000,0);
  const out=new Map([["OS/2",from.get("OS/2")],["cmap",cmap],["glyf",Buffer.concat(outlines)],["head",head],["hhea",hhea],["hmtx",Buffer.concat(metrics)],
    ["loca",longs(...offsets)],["maxp",maxp],["name",nameTable([[0,"LXGW WenKai © 2021-2026 LXGW; Klee © 2020 The Klee Project Authors. Subset for web delivery."],
      [1,"LXGW WenKai web subset"],[2,"Regular"],[4,"LXGW WenKai web subset"],[6,"LXGWWenKai-WebSubset"],[13,"SIL Open Font License 1.1"],[14,"https://openfontlicense.org"]])],["post",post]]);
  // head holds a checksum of the whole uncompressed font.
  const size=12+out.size*16+[...out.values()].reduce((sum,b)=>sum+padded(b).length,0),two=2**Math.floor(Math.log2(out.size));
  let at=12+out.size*16;const directory=[longs(0x10000),words(out.size,two*16,Math.log2(two),(out.size-two)*16)];
  for(const [name,b] of out){directory.push(Buffer.from(name),longs(checksum(b),at,b.length));at+=padded(b).length;}
  const sums=(checksum(Buffer.concat(directory))+[...out.values()].reduce((sum,b)=>sum+checksum(b),0))>>>0;
  const originals=new Map([...out].map(([name,b])=>[name,checksum(b)]));
  head.writeUInt32BE((0xB1B0AFBA-sums)>>>0,8);
  const list=[],data=[];at=44+out.size*20;
  for(const [name,b] of out){
    const small=deflateSync(b,{level:9}),bytes=small.length<b.length?small:b;
    list.push(Buffer.from(name),longs(at,bytes.length,b.length,originals.get(name)));data.push(padded(bytes));at+=padded(bytes).length;
  }
  return Buffer.concat([Buffer.from("wOFF"),longs(0x10000,at),words(out.size,0),longs(size),words(1,0),longs(0,0,0,0,0),...list,...data]);
}

// Characters in use that the committed font lacks.
export async function missing(places){
  const has=charactersIn(await readFile(path.join(source,kaiFile)));
  return (await kaiUse(places)).characters.filter(c=>!has.has(c));
}

// The full font, pinned by address and SHA-256 in studio/tools/fonts.py, which Blender recipes use too.
async function pinned(name){
  const list=await readFile(path.join(root,"studio/tools/fonts.py"),"utf8");
  const [,url,sha]=list.match(new RegExp(`"${name}": \\{\\s*"url": "([^"]+)",\\s*"sha256": "([0-9a-f]{64})"`))??[];
  assert(url,`${name} is not pinned in studio/tools/fonts.py`);
  const cache=path.join(root,"shots/fonts",name+".ttf"),good=b=>createHash("sha256").update(b).digest("hex")===sha;
  const local=await readFile(cache).catch(()=>null);
  if(local&&good(local)) return local;
  console.log("Downloading "+url);
  const reply=await fetch(url,{headers:{"User-Agent":"build-hong-kong font fetch"}});
  assert(reply.ok,`${url} answered ${reply.status}`);
  const bytes=Buffer.from(await reply.arrayBuffer());
  assert(good(bytes),`${name}: the downloaded file does not have the pinned SHA-256.`);
  await mkdir(path.dirname(cache),{recursive:true});await writeFile(cache,bytes);
  return bytes;
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const places=await loadRegistry();
  if(process.argv.includes("--check")){
    const lacks=await missing(places);
    if(lacks.length){console.error(`src/${kaiFile} has no ${lacks.join(" ")}\nRun npm run fonts and commit the result.`);process.exit(1);}
    console.log(`src/${kaiFile} has every character the landmarks write with a Kai typeface.`);
  }else{
    const {ids,characters}=await kaiUse(places),file=subset(await pinned("lxgw-wenkai-medium"),characters);
    await mkdir(path.join(source,"fonts"),{recursive:true});await writeFile(path.join(source,kaiFile),file);
    console.log(`src/${kaiFile}: ${characters.length} characters, ${(file.length/1024).toFixed(0)} KB, for ${ids.join(", ")}`);
  }
}
