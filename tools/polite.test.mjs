// Fetching photographs: wait when a site asks, leave it alone when it asks for long.
import assert from "node:assert/strict";
import test from "node:test";
import {politeFetch} from "./polite.mjs";

function site(answers){
  let clock=0;const calls=[];
  const get=politeFetch({now:()=>clock,wait:async ms=>{clock+=ms;},fetch:async url=>{
    calls.push([new URL(url).hostname,clock]);const [status,after]=answers(new URL(url).hostname,calls.length)??[200];
    return {status,ok:status<400,headers:{get:()=>after??null}};
  }});
  return {get,calls};
}

test("a short request to wait is honoured, then the picture comes",async()=>{
  const {get,calls}=site((_,n)=>n===1?[429,"20"]:[200]);
  assert.equal((await get("https://a.org/1")).status,200);
  assert.equal(calls.length,2);assert(calls[1][1]-calls[0][1]>=20000);
});

test("a site that asks for long is left alone, others go on",async()=>{
  const {get,calls}=site(host=>host==="a.org"?[429,"600"]:[200]);
  const all=await Promise.allSettled(["https://a.org/1","https://a.org/2","https://b.org/1"].map(url=>get(url)));
  assert.deepEqual(all.map(r=>r.status),["rejected","rejected","fulfilled"]);
  assert.equal(calls.filter(([host])=>host==="a.org").length,1,"the second picture was not even asked for");
  assert.equal(get.closed()[0][0],"a.org");
});

test("a site that keeps answering 429 is not asked for ever",async()=>{
  const {get,calls}=site(()=>[429]);
  assert.equal((await get("https://a.org/1")).status,429);assert.equal(calls.length,3);
});

test("a host that does not answer is asked once and then left alone",async()=>{
  let asked=0;const get=politeFetch({silence:.02,gap:0,fetch:(url,{signal})=>{asked++;return new Promise((_,no)=>signal.addEventListener("abort",()=>no(signal.reason)));}});
  const hold=setTimeout(()=>{},5000);
  await assert.rejects(get("https://quiet.example/1"),{name:"TimeoutError"});await assert.rejects(get("https://quiet.example/2"),/left alone/);assert.equal(asked,1);clearTimeout(hold);
});
