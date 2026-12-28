import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import {addPauses} from "./pauses.mjs";
import {atlasContext,measure} from "./sandbox.mjs";
import {loadRegistry,source} from "./registry.mjs";

// A clock that never reads the same twice, as on Linux: work that waits for it to stand still would hang there only.
let read=0;const performance={now:()=>read=Math.max(globalThis.performance.now(),read+1e-6)};
const steps=await readFile(path.join(source,"steps.js"),"utf8");
function page(code){
  const ctx=vm.createContext({performance});ctx.window=ctx;
  vm.runInContext(steps,ctx);vm.runInContext(addPauses(code,"t.js").code,ctx);
  return ctx;
}
// Runs steps to the end with a clock that is always up, and counts the stops.
const stopped=(ctx,call)=>vm.runInContext(`(async()=>{let n=0,run;const q=createWorkQueue(()=>1e-9,f=>{run=f;}),p=q.add(${call});while(run){const go=run;run=null;go();n++;}return JSON.stringify([await p,n]);})()`,ctx).then(JSON.parse);

test("a function gets a form that can stop, and gives the same in one go and in steps",async()=>{
  const ctx=page(`(()=>{
    const KINDS={square:n=>{const out=[];for(let i=0;i<n;i++)out.push(i*i);return out;},pair(n){let s=0;for(const k of [n,n])s+=k;return s;}};
    const kit={once:new Map(),keep(key,make){if(!this.once.has(key))this.once.set(key,make());return this.once.get(key);}};
    function sum(list){let s=0;list.forEach((v,i)=>{for(let k=0;k<v;k++)s+=i;});return s;}
    const pick=(kind,{size=3}={})=>{const make=Object.hasOwn(KINDS,kind)&&KINDS[kind];return make(size);};
    window.buildIt=(size)=>{
      const seen=[],early=n=>{for(let i=0;i<9;i++)if(i===n)return i;return -1;};
      for(const kind in KINDS){if(kind==="none")continue;seen.push(pick(kind,{size}));}
      const lists=[3,4].map(n=>{const l=[];for(let i=0;i<n;i++)l.push(Math.sqrt(i*n));return l;}),grid=Array.from({length:3},(_,i)=>{let t=0;for(let k=0;k<=i;k++)t+=k;return t;});
      seen.push(sum(lists.map(l=>l.length)),early(4),grid,kit.keep("a",()=>{let t=0;for(let i=0;i<50;i++)t+=i;return t;}),window.missing?.(1)??"none");
      return seen;
    };
  })();`);
  const whole=JSON.parse(vm.runInContext("JSON.stringify(buildIt(5))",ctx)),[made,stops]=await stopped(ctx,"stepsOf(buildIt,5)");
  assert.deepEqual(whole,[[0,1,4,9,16],10,4,4,[0,1,3],1225,"none"]);
  assert.deepEqual(made,whole);
  assert(addPauses("window.f=(o,k)=>{const make=k in o&&o[k];return make(1);};","t.js").code.includes("make.steps"));
  assert(stops>10,`only ${stops} stops`);
});

test("shader hooks, methods with a this of their own and one-line helpers stay as written",()=>{
  const code=`window.f=m=>{m.onBeforeCompile=s=>{for(const k of s.list)s.n+=k;};m.go=function(){for(const k of this.list)this.n+=k;};const one=x=>x+1;return one(m.n);};`,out=addPauses(code,"t.js").code;
  assert(out.includes("m.onBeforeCompile=s=>{for(")&&out.includes("m.go=function(){for(")&&out.includes("const one=x=>x+1"),out);
});

test("a function that is sent to a worker as text stays as written",()=>{
  const body="function bake(list){const each=f=>{for(const x of list)f(x);};let s=0;each(x=>{for(let i=0;i<x;i++)s+=Math.sqrt(i);});return s;}";
  const out=addPauses(`(()=>{${body}window.go=l=>{const all=[];for(const x of l)all.push(bake(x));return [all,new Worker(\`const bake=\${bake};\`)];};})();`,"t.js");
  assert(out.count>0&&out.code.includes(body),out.code);
});
test("the shade of the corners is worked out by code that runs on its own",async()=>{
  const code=addPauses(await readFile(path.join(source,"occlusion.js"),"utf8"),"occlusion.js").code,sent=[];
  const ctx=page("");Object.assign(ctx,{console,Blob:class{constructor(parts){sent.push(parts.join(""));}},URL:{createObjectURL:()=>""},Worker:class{postMessage(){}}});
  vm.runInContext(code,ctx);
  const THREE=(await atlasContext()).THREE;ctx.THREE=THREE;
  const root=new THREE.Group(),material=new THREE.MeshStandardMaterial();root.add(new THREE.Mesh(new THREE.BoxGeometry(4,4,4),material));
  ctx.HK_OCCLUSION.apply(root,{repaint(){}});
  root.children[0].material.onBeforeCompile({fragmentShader:"",vertexShader:"",uniforms:{}});
  const worker=vm.createContext({});let answer;worker.postMessage=r=>{answer=r;};
  vm.runInContext(sent[0],worker);
  worker.onmessage({data:{parts:ctx.HK_OCCLUSION.collect(root),most:1e5}});
  assert(answer.data.length>0);
});

test("a small function called in one go runs as written, and a call that can stop does not go through a helper",async()=>{
  const code=`(()=>{const kit={sum(l){let s=0;for(const x of l)s+=x;return s;},at:n=>{let i=0;while(i<n)i++;return i;}};window.go=(list,other)=>{const out=[];for(const l of list){out.push(kit.sum(l));out.push(other(l.length));}return [out,kit.at(7),kit.sum([4,5])];};})();`;
  const {code:out}=addPauses(code,"t.js"),ctx=page(code);
  assert(out.includes(",function(l){let s=0;for(const x of l)s+=x;return s;})")&&out.includes(",n=>{let i=0;while(i<n)i++;return i;})"),out);
  assert(!out.includes("HK_STEPS.of(")&&!out.includes("stepsOf("),out);
  const wanted=[[3,2,3,1],7,9];
  assert.deepEqual(JSON.parse(vm.runInContext("JSON.stringify(go([[1,2],[3]],n=>n))",ctx)),wanted);
  assert.deepEqual((await stopped(ctx,"stepsOf(go,[[1,2],[3]],n=>n)"))[0],wanted);
});

// The whole atlas is packed this way: each script must still parse, and a real building must come out the same.
test("every script can be given pauses, and a building made in steps is the building",async()=>{
  const places=await loadRegistry(),files=places.flatMap(place=>[...place.scripts.map,...place.scripts.close]);
  let functions=0;for(const file of files)functions+=addPauses(await readFile(path.join(source,file),"utf8"),file).count;
  assert(functions>1500,`only ${functions} functions can stop`);
  const plain=await atlasContext(),paused=await atlasContext();
  for(const ctx of [plain,paused])await ctx.HK_LOADER.load("western","close");
  const place=places.find(p=>p.id==="western");
  for(const file of [...place.props.flatMap(kind=>[...places.props[kind].map,...places.props[kind].close]),...place.scripts.map,...place.scripts.close])
    if(!file.endsWith("core.js"))vm.runInContext(addPauses(await readFile(path.join(source,file),"utf8"),file).code,paused,{filename:file});
  const a=plain.buildHongKongLandmark("western","mapExterior");
  const b=await vm.runInContext(`new Promise((done,fail)=>createWorkQueue(()=>2,f=>setTimeout(f)).add(stepsOf(window[HK_LANDMARKS.find(p=>p.id==="western").builder],"mapExterior")).then(done,fail))`,paused);
  const [p,q]=[measure(plain,a),measure(paused,b)];
  assert.equal(q.vertices,p.vertices);assert.equal(q.meshes,p.meshes);
  assert.deepEqual([...b.children].map(c=>c.name),[...a.children].map(c=>c.name));
});
