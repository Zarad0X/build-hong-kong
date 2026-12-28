// Keeps what a visitor has fetched, so the next visit starts from the disk. Only the packed site has it: tools/build-site.mjs
// writes it with KEEP, the names of all its files with a hash in them, and STAMPS, the hashes of those without.
// A name with a hash never changes what it holds, so it can be kept for good; the page itself always comes from the network,
// and names the files that go with it. To take all this back, publish a sw.js that only calls registration.unregister().
"use strict";
const KEEP=new Set([]),STAMPS={},STORE="atlas";
const home=new URL("./",self.location.href).href,hashed=/\.[0-9a-f]{10}\.(?:js|css|woff)$/;
// What a file is kept under; null for one that is left to the browser.
const keyOf=url=>{
  if(!url.startsWith(home))return null;
  const name=url.slice(home.length).replace(/\?.*$/,"");
  return hashed.test(name)?home+name:Object.hasOwn(STAMPS,name)?`${home}${name}?${STAMPS[name]}`:null;
};
async function take(url,key,again){
  const store=await caches.open(STORE),kept=await store.match(key);
  if(kept)return kept;
  // A name without a hash may be an older copy in the browser's own cache.
  const answer=await fetch(url,hashed.test(key)?again:{cache:"no-cache"});
  if(answer.ok&&answer.type==="basic")store.put(key,answer.clone()).catch(()=>{});
  return answer;
}
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  // Only now is every tab with the page before this one closed.
  const store=await caches.open(STORE),wanted=new Set([...KEEP].map(name=>home+name).concat(Object.keys(STAMPS).map(name=>keyOf(home+name))));
  for(const request of await store.keys())if(!wanted.has(request.url))await store.delete(request);
  await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
  const {request}=event,key=request.method==="GET"&&!request.headers.has("range")?keyOf(request.url):null;
  if(key)event.respondWith(take(request.url,key).catch(()=>fetch(request)));
});
// The page says what it fetched before this was listening; it is still in the browser's own cache.
self.addEventListener("message",event=>{
  if(!Array.isArray(event.data))return;
  event.waitUntil((async()=>{for(const url of event.data){const key=typeof url==="string"&&keyOf(url);if(key)await take(url,key,{cache:"force-cache"}).catch(()=>{});}})());
});
