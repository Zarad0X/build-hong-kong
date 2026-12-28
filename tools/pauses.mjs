// Lets the page make a model a few milliseconds at a time, without its author having to think of it.
//
// A script is written as usual: window.buildX=detail=>{ …; return root; }. When the site is packed (tools/build-site.mjs)
// every long function in it also gets a form that can stop and go on: the same statements, with a look at the clock
// between them (src/steps.js). Called as before, a function does everything at once and returns what it always did;
// the map runs the other form, and gives way to the next frame when its few milliseconds are up.
//
// What becomes a function that can stop: one that holds a loop, or calls another that can, and is put on window or in an
// object, declared, named by a const, or written straight into forEach, map, Array.from or a call of such a function.
// One that uses `this` or `arguments`, and one that three.js calls (onBeforeCompile, whose text names the shader), is left
// as it is and runs in one go. A function* whose yields are all bare gets the looks at the clock too.
import {createRequire} from "node:module";
const {parse}=createRequire(import.meta.url)("./vendor/acorn.cjs");

const isFn=n=>n.type==="FunctionDeclaration"||n.type==="FunctionExpression"||n.type==="ArrowFunctionExpression";
const isLoop=n=>/^(For|While|DoWhile)/.test(n.type);
const held=new WeakMap();
// for(const side of [-1,1]), for(let i=0;i<4;i++): over at once.
const isShort=n=>n.type==="ForOfStatement"&&n.right.type==="ArrayExpression"&&n.right.elements.length<9&&n.right.elements.every(e=>e&&/^(Literal|Identifier|Unary|Binary)/.test(e.type))
  ||n.type==="ForStatement"&&n.test?.type==="BinaryExpression"&&n.test.right.type==="Literal"&&n.test.right.value<9;
const isMath=n=>n.type==="CallExpression"&&n.callee.type==="MemberExpression"&&n.callee.object.type==="Identifier"&&n.callee.object.name==="Math";
const children=n=>{
  if(held.has(n))return held.get(n);
  const out=[];
  for(const key in n){
    if(key==="type"||key==="start"||key==="end")continue;
    const v=n[key];
    if(Array.isArray(v)){for(const x of v)if(x&&typeof x.type==="string")out.push(x);}
    else if(v&&typeof v==="object"&&typeof v.type==="string")out.push(v);
  }
  // `{a}` and `{a=1}` hold the name twice, as key and as value: the longer one stands for both.
  out.sort((a,b)=>a.start-b.start||b.end-a.end);
  let end=-1;const once=out.filter(x=>x.start>=end&&(end=x.end,true));
  held.set(n,once);return once;
};

export function addPauses(code,name="script"){
  const tree=parse(code,{ecmaVersion:"latest"}),up=new Map(),own=new Map(),scopeOf=new Map(),fns=[],calls=[];

  // ---- Names: which declaration does an identifier mean? ----
  // KINDS[kind], has(kind)&&KINDS[kind], KINDS[kind]??other
  const chosen=e=>e?.type==="LogicalExpression"?chosen(e.right)||e.operator!=="&&"&&chosen(e.left):e?.type==="ConditionalExpression"?chosen(e.consequent)||chosen(e.alternate):e?.type==="MemberExpression"&&e.computed;
  const scope=(node,parent)=>({node,parent,names:new Map()});
  const bind=(s,pattern,what)=>{
    if(!pattern)return;
    if(pattern.type==="Identifier")s.names.set(pattern.name,s.names.has(pattern.name)?{twice:true}:what);
    else if(pattern.type==="ObjectPattern")for(const p of pattern.properties)bind(s,p.type==="RestElement"?p.argument:p.value,{});
    else if(pattern.type==="ArrayPattern")for(const p of pattern.elements)bind(s,p,{});
    else if(pattern.type==="AssignmentPattern")bind(s,pattern.left,what);
    else if(pattern.type==="RestElement")bind(s,pattern.argument,{});
  };
  (function walk(n,parent,fn,s){
    up.set(n,parent);own.set(n,fn);
    let inner=s;
    if(isFn(n)){
      fns.push(n);inner=scope(n,s);
      if(n.type==="FunctionDeclaration")bind(s,n.id,{fn:n});else if(n.id)bind(inner,n.id,{self:n});
      for(const p of n.params)bind(inner,p,{param:n});
    }else if(n.type==="Program"||n.type==="BlockStatement"&&!isFn(parent)||isLoop(n)||n.type==="SwitchStatement"||n.type==="CatchClause"){
      inner=scope(n,s);if(n.type==="CatchClause")bind(inner,n.param,{});
    }
    if(n.type==="VariableDeclaration"){
      let to=s;if(n.kind==="var")while(to.parent&&!isFn(to.node))to=to.parent;
      for(const d of n.declarations)bind(to,d.id,n.kind==="const"&&d.id.type==="Identifier"&&d.init&&isFn(d.init)?{fn:d.init}:{param:n.kind==="const"&&chosen(d.init)});   // const make=KINDS[kind]
    }
    if(n.type==="ClassDeclaration")bind(s,n.id,{});
    if(n.type==="CallExpression")calls.push(n);
    scopeOf.set(n,inner);
    for(const c of children(n))walk(c,n,isFn(n)?n:fn,inner);
  })(tree,null,null,null);
  const meaning=id=>{for(let s=scopeOf.get(id);s;s=s.parent)if(s.names.has(id.name))return s.names.get(id.name);return null;};

  // `${bake}`, bake.toString(), String(bake): what is sent elsewhere as text (occlusion.js gives it to a worker) finds
  // none of our helpers there, so it and everything in it stays as written.
  const texts=new Set();
  const text=e=>{const f=e?.type==="Identifier"&&meaning(e)?.fn;if(f)texts.add(f);};
  (function look(n){
    if(n.type==="TemplateLiteral")n.expressions.forEach(text);
    if(n.type==="CallExpression"&&n.callee.type==="MemberExpression"&&n.callee.property.name==="toString")text(n.callee.object);
    if(n.type==="CallExpression"&&n.callee.type==="Identifier"&&n.callee.name==="String")text(n.arguments[0]);
    children(n).forEach(look);
  })(tree);
  const sent=f=>{for(let g=f;g;g=own.get(g))if(texts.has(g))return true;return false;};

  // ---- Which functions can stop? ----
  const taken=new Map();      // `this`, `arguments`, its own name
  const plain=f=>{
    if(!taken.has(f)){
      let ok=!f.async&&!sent(f);
      const look=(n,top)=>{
        if(!ok)return;
        if(n.type==="ThisExpression"||n.type==="Super"||n.type==="MetaProperty"||n.type==="Identifier"&&n.name==="arguments")ok=false;
        if(f.id&&f.type==="FunctionExpression"&&n.type==="Identifier"&&n!==f.id&&n.name===f.id.name&&meaning(n)?.self===f)ok=false;
        if(isFn(n)&&n.type!=="ArrowFunctionExpression"&&!top)return;
        for(const c of children(n))look(c,false);
      };
      look(f,true);taken.set(f,ok);
    }
    return taken.get(f);
  };
  const windowName=e=>e.type==="MemberExpression"&&!e.computed&&e.object.type==="Identifier"&&e.object.name==="window"&&e.property.name;
  const windowAny=e=>e.type==="MemberExpression"&&e.computed&&e.object.type==="Identifier"&&e.object.name==="window";
  const isProp=e=>e.type==="MemberExpression"&&!e.computed&&(e.object.type==="Identifier"&&e.object.name==="HK_PROPS"||windowName(e.object)==="HK_PROPS");
  const isCanvas=e=>e.type==="MemberExpression"&&!e.computed&&e.property.name==="canvas"&&e.object.type==="Identifier"&&e.object.name==="hk";
  const known=/^(inSteps|stepsOf|afterwards|thenAfter|HK_|require|addEvent|removeEvent|setTimeout|clear|request|match|device|local)/;
  const outside=e=>isProp(e)||isCanvas(e)||windowAny(e)||Boolean(windowName(e)&&!known.test(windowName(e)));
  const each=call=>{          // list.forEach(x=>{…}), list.map(x=>{…}), Array.from(…,x=>{…}): [kind, list, function]
    const e=call.callee;if(e.type!=="MemberExpression"||e.computed||call.optional||e.optional)return null;
    const last=call.arguments.at(-1);if(!last||!isFn(last)||last.type==="FunctionDeclaration")return null;
    if((e.property.name==="forEach"||e.property.name==="map")&&call.arguments.length===1&&e.object.type!=="Super")return [e.property.name==="map"?"map":"each",e.object,last];
    if(e.property.name==="from"&&e.object.type==="Identifier"&&e.object.name==="Array"&&call.arguments.length===2)return ["from",call.arguments[0],last];
    return null;
  };
  const depth=n=>{let d=0;for(let m=up.get(n);m&&!isFn(m);m=up.get(m))if(isLoop(m))d++;return d;};
  const can=new Set();        // functions that get the form that stops
  const local=e=>{const m=e.type==="Identifier"?meaning(e):null;return m?.fn&&can.has(m.fn)?m.fn:null;};
  const handed=call=>call.callee.type==="Identifier"&&Boolean(meaning(call.callee)?.param)&&depth(call)===0;   // paint(c): a function that was passed in
  const stops=call=>Boolean(outside(call.callee)||local(call.callee)||handed(call));
  // Something from elsewhere that may be able to stop: `painted(…)` out of `const {painted}=…`, `street.kerb(…)`. It is
  // asked when it is called, outside inner loops; by itself it does not make its caller one that can stop, except for
  // finish(), which by custom is where a kit does its long work.
  const common=/^(add|set|get|push|copy|clone|rotate|translate|scale|apply|fill|stroke|arc|ellipse|rect|clear|clip|move|line|quadratic|bezier|close|begin|save|restore|create|measure|draw|put|join|map|forEach|filter|reduce|slice|splice|concat|has|min|max|sort|find|some|every|includes|indexOf|test|exec|match|replace|split|trim|pad|to[A-Z]|from|update|compute|normalize|multiply|cross|dot|sub|length|distance|lerp|traverse|remove|delete|dispose|keys|values|entries|charCodeAt|codePointAt|repeat|flat|fill|pop|shift|unshift|reverse|at|call|bind|random|floor|round|abs|sin|cos|hypot|pow|sqrt|then|catch)/;
  const globals=/^(Math|Object|JSON|Array|Number|String|THREE|T|console|performance|document|window|Promise|Reflect|Symbol|HK_STEPS|\w+Array)$/;
  const ours=e=>e.type==="Identifier"?Boolean(meaning(e))&&!globals.test(e.name):e.type==="MemberExpression"&&!e.computed&&!e.optional&&(ours(e.object)||Boolean(windowName(e)));   // aged.finish(…), K.clad.finish(…)
  const perhaps=call=>{
    const e=call.callee;if(depth(call)>1)return null;
    if(e.type==="Identifier"){const m=meaning(e);return m&&!m.fn&&!m.self?"name":null;}
    if(e.type==="MemberExpression"&&e.computed&&!e.optional&&e.object.type==="Identifier")return "member";   // kinds[kind](…)
    return e.type==="MemberExpression"&&!e.computed&&!e.optional&&ours(e.object)&&!common.test(e.property.name)?"member":null;
  };
  // Generators written by hand for the queue: every yield is bare.
  const gens=new Set(fns.filter(f=>{
    if(!f.generator||f.async)return false;
    let bare=0,other=0;(function look(n){if(n!==f&&isFn(n))return;if(n.type==="YieldExpression"&&!n.delegate)n.argument?other++:bare++;children(n).forEach(look);})(f);
    return bare&&!other;
  }));
  const runs=f=>f&&(can.has(f)||gens.has(f));
  const long=f=>{             // a loop, or a call of something that can stop, of its own
    let yes=false;
    const look=n=>{if(yes)return;if(n!==f&&isFn(n))return;if(isLoop(n)&&!isShort(n)||n.type==="CallExpression"&&(stops(n)||each(n)&&can.has(each(n)[2])||perhaps(n)&&(n.callee.computed||n.callee.property?.name==="finish"||n.arguments.some(a=>isFn(a)&&!a.generator&&plain(a)&&long(a)))))yes=true;else children(n).forEach(look);};
    look(f);return yes;
  };
  // pixels(c,w,h,(i,x,y)=>…): a function that is called for every pixel has nothing to gain.
  const perItem=(call,f)=>{
    const to=call.callee.type==="Identifier"&&meaning(call.callee)?.fn,name=to&&to.params[call.arguments.indexOf(f)];
    if(name?.type!=="Identifier")return false;
    const at=calls.filter(c=>c.callee.type==="Identifier"&&c.callee.name===name.name&&meaning(c.callee)?.param===to);
    // Handed on, `page=paint=>sprite(w,h,c=>{…;paint(c);})`, it is called as often as what it is handed on in.
    const once=c=>{
      const g=own.get(c);if(depth(c)>0||!g)return false;if(g===to)return true;
      const p=up.get(g);
      return p?.type==="CallExpression"&&p.callee.type==="Identifier"&&p.callee!==g&&meaning(p.callee)?.fn&&meaning(p.callee).fn!==to&&!perItem(p,g)&&once(p);
    };
    return at.length>0&&!at.some(once);
  };
  const isWindow=f=>{const p=up.get(f);return p?.type==="AssignmentExpression"&&p.operator==="="&&p.right===f&&windowName(p.left)&&!known.test(windowName(p.left));};
  const left=/^on[A-Z]|CacheKey$/;
  const isMember=f=>{          // kit.tree=…, {tree:…}, {tree(…){…}}
    const p=up.get(f);
    if(p?.type==="AssignmentExpression")return p.operator==="="&&p.right===f&&p.left.type==="MemberExpression"&&!p.left.computed&&!left.test(p.left.property.name)&&!windowName(p.left);
    return p?.type==="Property"&&p.value===f&&p.kind==="init"&&!p.computed&&up.get(p).type==="ObjectExpression"&&!left.test(p.key.name??p.key.value);
  };
  const asks=f=>calls.some(c=>own.get(c)===f&&perhaps(c));    // trees.forEach(t=>grow.tree(t))
  for(let grown=true;grown;){
    grown=false;
    for(const f of fns){
      if(can.has(f)||f.generator||!plain(f))continue;
      const p=up.get(f),inside=runs(own.get(f));
      let ok=false;
      if(isWindow(f)||isMember(f))ok=long(f);
      else if(f.type==="FunctionDeclaration")ok=(p.type==="Program"||p.type==="BlockStatement"&&up.get(p)&&isFn(up.get(p)))&&long(f);
      else if(p?.type==="VariableDeclarator"&&p.init===f&&p.id.type==="Identifier"&&up.get(p).kind==="const")ok=long(f);
      else if(p?.type==="CallExpression"&&inside&&each(p)&&asks(f))ok=true;
      else if(p?.type==="CallExpression"&&p.callee!==f&&inside&&(each(p)||(stops(p)||perhaps(p))&&!perItem(p,f)))ok=long(f);
      else if(p?.type==="CallExpression"&&p.callee===f&&inside)ok=long(f);
      if(ok){can.add(f);grown=true;}
    }
  }
  // A function inside another that is never called where giving way is possible (`list.filter(x=>inside(x))`) stays as it was.
  const uses=new Map(fns.map(f=>[f,[]]));
  (function look(n){
    if(n.type==="Identifier"){const m=meaning(n),p=up.get(n);if(m?.fn&&uses.has(m.fn)&&p!==m.fn&&!(p.type==="VariableDeclarator"&&p.id===n)&&!(p.type==="MemberExpression"&&p.property===n&&!p.computed)&&!(p.type==="Property"&&p.key===n&&!p.shorthand))uses.get(m.fn).push(n);}
    children(n).forEach(look);
  })(tree);
  for(let fewer=true;fewer;){
    fewer=false;
    for(const f of [...can]){
      if(!own.get(f)||!(f.type==="FunctionDeclaration"||up.get(f).type==="VariableDeclarator"))continue;
      const useful=uses.get(f).some(n=>{const p=up.get(n);return p.type!=="CallExpression"||p.callee!==n||runs(own.get(n));});
      if(!useful){can.delete(f);fewer=true;}
    }
  }
  // A second meaning for a name (declared twice) leaves its function alone.
  for(const f of [...can])if(f.type==="FunctionDeclaration"&&scopeOf.get(f).parent.names.get(f.id.name)?.fn!==f)can.delete(f);
  if(!can.size&&!gens.size)return {code,count:0};

  // ---- Writing it down ----
  const steps=f=>"$"+f.id.name+"_steps";
  const between=(n,kids,put)=>{let out="",at=n.start;for(const k of kids){out+=code.slice(at,k.start)+put(k);at=k.end;}return out+code.slice(at,n.end);};
  const busy=s=>{let yes=false;(function look(n){if(yes||isFn(n))return;if(n.type==="CallExpression"&&!isMath(n)||n.type==="NewExpression"||isLoop(n))yes=true;else children(n).forEach(look);})(s);return yes;};
  // After every statement that calls something; at the end of a loop's body even if none does; in a loop within a loop only there.
  const last=(s,kids)=>s===kids.at(-1)&&isLoop(up.get(up.get(s))??{});
  const worth=(s,kids)=>{const d=depth(s);return d<2?busy(s)||d===1&&last(s,kids):last(s,kids)&&kids.some(busy);};
  let looks=0;
  const clock=s=>depth(s)<3?`if(HK_DUE($wait,$every,${looks++}))yield;`:"";
  const list=(n,kids,sure)=>{   // the statements of a block, with a look at the clock after each
    const heads=isFn(up.get(n)??{})||n.type==="Program"?kids.filter(k=>k.type==="FunctionDeclaration"&&can.has(k)).map(k=>`${k.id.name}.steps=${steps(k)};`).join(""):"";
    let first=true;
    const body=between(n,kids,k=>{
      const directive=k.directive!==undefined;
      let s=(first&&!directive?(first=false,heads):"")+emit(k);
      if(sure&&!directive&&!/^(FunctionDeclaration|ReturnStatement|BreakStatement|ContinueStatement|ThrowStatement|EmptyStatement)$/.test(k.type)&&worth(k,kids)){const c=clock(k);if(c)s+=";"+c;}
      return s;
    });
    return body;
  };
  const member=n=>[emit(n.callee.object),n.callee.computed?emit(n.callee.property):JSON.stringify(n.callee.property.name),...n.arguments.map(emit)].join(",");
  const params=f=>f.params.map(emit).join(",");
  const body=f=>f.body.type==="BlockStatement"?emit(f.body):`{return ${emit(f.body)};}`;
  const star=f=>`function*(${params(f)})${body(f)}`;
  function emit(n){
    const f=own.get(n),sure=runs(f)&&!(isFn(up.get(n))&&up.get(n).params.includes(n));
    if(isFn(n)&&can.has(n)){
      if(n.type==="FunctionDeclaration")return `function ${n.id.name}(...given){return HK_STEPS.all(${steps(n)}(...given));}function* ${steps(n)}(${params(n)})${body(n)}`;
      // A small one is called at once a hundred thousand times over: for that it stays as written.
      const plain=code.slice(n.start,n.end);
      return `window.inSteps(${star(n)}${plain.length<300?`,${up.get(n).method?"function":""}${plain}`:""})`;
    }
    if(n.type==="Property"&&n.method&&can.has(n.value))return `${code.slice(n.key.start,n.key.end)}:${emit(n.value)}`;
    if(n.type==="Program"||n.type==="BlockStatement")return list(n,n.body,n.type==="BlockStatement"&&(isFn(up.get(n))?runs(up.get(n)):sure));
    if(sure&&!inParams(n)&&n.type==="CallExpression"){
      const e=each(n);
      if(e&&can.has(e[2]))return `(yield* HK_STEPS.${e[0]}(${emit(e[1])},${star(e[2])}))`;
      if(isFn(n.callee)&&can.has(n.callee))return `(yield* (${star(n.callee)})(${n.arguments.map(emit).join(",")}))`;
      const may=stops(n)?"name":perhaps(n);
      if(may&&n.optional){          // k.age?.(): the ChainExpression around it holds nothing else
        const whole=up.get(n).type==="ChainExpression";
        if(whole)return `(${emit(n.callee)}==null?undefined:${may==="name"?`yield* stepsOf(${[n.callee,...n.arguments].map(emit).join(",")})`:`yield* HK_STEPS.of(${member(n)})`})`;
      }else if(may){
        // Written out where that is short: going through stepsOf costs more than many of these functions do themselves.
        const c=n.callee,direct=c.type==="Identifier"||c.type==="MemberExpression"&&!c.computed&&c.object.type==="Identifier";
        const given=n.arguments.map(emit).join(",");
        if(direct&&given.length<240&&!/yield|=>|function/.test(given)){const f=code.slice(c.start,c.end);if(c.type==="Identifier"&&can.has(meaning(c)?.fn))return `(yield* ${f}.steps(${given}))`;return `(${f}.steps?yield* ${f}.steps(${given}):${f}(${given}))`;}
        return may==="name"?`(yield* stepsOf(${emit(c)}${given&&","+given}))`:`(yield* HK_STEPS.of(${[emit(c.object),c.computed?emit(c.property):JSON.stringify(c.property.name)].join(",")}${given&&","+given}))`;
      }
    }
    // A loop with a single statement gets a look at the clock too.
    if(sure&&isLoop(n)&&n.body.type!=="BlockStatement"&&n.body.type!=="EmptyStatement"&&(depth(n.body)<2||busy(n.body))){
      const c=clock(n.body);if(c)return between(n,children(n),k=>k===n.body?`{${emit(k)};${c}}`:emit(k));
    }
    return between(n,children(n),emit);
  }
  // Default values of parameters cannot give way.
  function inParams(n){for(let m=n,p=up.get(n);p;m=p,p=up.get(p))if(isFn(p))return p.params.includes(m);return false;}
  // Two scripts may be packed into one file, so the counters sit in a function around the script, unless it declares
  // names for others to use.
  const written=emit(tree),named=tree.body.some(n=>/Declaration$/.test(n.type));
  const mark=named?"$"+[...name].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,7).toString(36):"";
  const counters=`const $wait${mark}=new Uint8Array(${looks}),$every${mark}=new Uint8Array(${looks});`;
  const marked=mark?written.replace(/HK_DUE\(\$wait,\$every,/g,`HK_DUE($wait${mark},$every${mark},`):written;
  const out=!looks?written:mark?counters+marked:`(()=>{${counters}${marked}\n})();`;
  try{parse(out,{ecmaVersion:"latest"});}catch(error){throw new Error(`${name}: tools/pauses.mjs wrote something that does not parse: ${error.message}`);}
  return {code:out,count:can.size};
}
