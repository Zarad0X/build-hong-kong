// Loads each landmark's scripts when they are needed and builds its models.
//
// registry.js lists every landmark with two groups of scripts (see tools/registry.mjs):
//   map    what the distant map model needs; fetched when the landmark is about to be built
//   close  what only the close exterior and the viewer need; fetched on the first approach
//   viewer  the close scripts and, for a landmark with "streets" in landmark.json, the ground of that street area,
//          and for one with "beside" the map scripts of the landmarks it is joined to; only the viewer shows them
//          round it: on the map they are there themselves
//   props  shared street props a landmark lists in landmark.json ("props": ["tree"]): each kind's
//          map scripts come with the landmark's map tier, its close scripts with the close tier
// The page starts with the shared code only, so the first view does not wait for
// every landmark in the territory, and heavy close-up data never reaches a visitor
// who does not come near.
(()=>{
  "use strict";
  const places=new Map(window.HK_LANDMARKS.map(place=>[place.id,place]));
  // The two street districts are not catalogue entries. They build from their members.
  const districts=new Map([
    ["central",{builder:"buildCentralDistrict",site:window.centralSite}],
    ["tst",{builder:"buildTstDistrict",site:window.tstSite}],
  ]);
  const propScripts=window.HK_PROP_SCRIPTS??{};
  const requested=new Map(),done=new Set();

  function script(url){
    if(!requested.has(url)) requested.set(url,new Promise((resolve,reject)=>{
      const tag=document.createElement("script");
      tag.src=url;
      // Dynamic scripts run in insertion order when async is off, like the old page did.
      tag.async=false;
      tag.onload=()=>{done.add(url);resolve();};
      tag.onerror=()=>{requested.delete(url);tag.remove();reject(new Error(`無法載入 ${url}`));};
      document.head.append(tag);
    }));
    return requested.get(url);
  }

  // Every script a landmark needs for one tier, including landmarks it calls into (`uses`).
  function urls(id,tier,seen=new Set()){
    if(seen.has(id)) return [];
    seen.add(id);
    const district=districts.get(id);
    if(district) return (district.site?.members??[]).flatMap(member=>urls(member,"close",seen));
    const place=places.get(id);
    if(!place) throw new Error(`沒有登記 ${id}`);
    const own=tier==="close"?[...place.scripts.map,...place.scripts.close]:place.scripts.map;
    return [...propUrls(place.props??[],tier),...(place.uses??[]).flatMap(other=>urls(other,tier,seen)),...own];
  }
  function propUrls(kinds,tier){
    return kinds.flatMap(kind=>{
      const entry=propScripts[kind];
      if(!entry) throw new Error(`沒有共用道具 ${kind}`);
      return tier==="close"?[...entry.map,...entry.close]:entry.map;
    });
  }
  const tierFor=detail=>detail==="map"?"map":"close";
  // The ground of a street area for one landmark: the scripts that lay it and, of the area's own, the one named after it.
  function groundUrls(id){
    const {streets}=places.get(id)??{};
    if(!streets) return [];
    const {scripts,planting=[],props=[],doorsteps}=window.HK_STREETS.find(area=>area.id===streets),named=(list,...names)=>list.filter(url=>names.includes(url.split("/").pop().split(".")[0]));
    // Before the doors of a few landmarks stand parts of the area's fronts as well, with what grows there.
    const parts=doorsteps?.of[id],bodies=doorsteps?.bodies?.[id];
    return [...window.HK_STREET_PIECE,...named(scripts,streets),...(bodies?named(scripts,"blocks",`${streets}-blocks`):[]),...(parts?[...doorsteps.kit,...named(scripts,...parts.map(part=>`${streets}-${part}`)),...propUrls(props,"close"),...named(planting,"trees")]:[])];
  }
  // What came of it, by landmark: the ground, and which neighbours. Asked for by the viewer only, so a tool on the map page
  // does not get them by chance.
  const settings=new Map(),neighbours=id=>places.get(id)?.beside??[];
  async function surround(id){
    const ground=groundUrls(id);
    if(!ground.length&&!neighbours(id).length) return;
    // The building is shown all the same when its street or a neighbour cannot be fetched.
    const got=list=>Promise.all(list.map(script)).then(()=>true,error=>{console.warn("四周未能載入",error);return false;});
    const [street,...sides]=await Promise.all([ground.length>0&&got(ground),...neighbours(id).map(other=>got([window.HK_STREET_PIECE.at(-1),...urls(other,"map")]))]);
    settings.set(id,{street,beside:neighbours(id).filter((_,i)=>sides[i])});
  }

  // Temple boards and shop signs are written with a Kai typeface that many computers and phones do
  // not have. When this one has none, a small font with the characters in use (tools/fonts.mjs)
  // takes the names the landmarks ask for, before a close model that writes with them is built.
  // Without the network or in time, the model is built all the same, in ordinary type.
  const kai=window.HK_KAI,kaiNames=["Kaiti TC","Kaiti SC","STKaiti"];
  let kaiFont;
  function kaiReady(ids){
    if(!kai||!window.FontFace||!document.fonts||!ids.some(id=>kai.ids.includes(id))) return undefined;
    kaiFont??=(async()=>{
      const installed=await Promise.all(kaiNames.map(name=>new FontFace("hk-kai-probe",`local("${name}"),local("${name} Regular")`).load().then(()=>true,()=>false)));
      const absent=kaiNames.filter((name,i)=>!installed[i]);
      if(!absent.length) return;
      const reply=await fetch(kai.url);
      if(!reply.ok) throw new Error(`${kai.url}: ${reply.status}`);
      const bytes=await reply.arrayBuffer();
      for(const name of absent) document.fonts.add(await new FontFace(name,bytes).load());
    })().catch(error=>{kaiFont=undefined;console.warn("楷體字未能載入",error);});
    return Promise.race([kaiFont,new Promise(resolve=>setTimeout(resolve,5000))]);
  }
  const members=id=>districts.get(id)?.site?.members??[id,...(places.get(id)?.uses??[])];

  const loader={
    // Resolves once the scripts for `tier` ("map", "close" or "viewer") have run.
    load(id,tier="viewer"){
      const own=tier==="map"?"map":"close";
      return Promise.all([...urls(id,own).map(script),own==="close"?kaiReady(members(id)):undefined,tier==="viewer"?surround(id):undefined]).then(()=>undefined);
    },
    ready(id,tier="close"){return urls(id,tier==="map"?"map":"close").every(url=>done.has(url))&&(tier!=="viewer"||settings.has(id)||!groundUrls(id).length&&!neighbours(id).length);},
    // Shared props without a landmark, for tools such as npm run props: loadProps(["tree"],"close").
    loadProps(kinds,tier="close"){return Promise.all(propUrls(kinds,tier).map(script)).then(()=>undefined);},
    // Files of the page itself that are only wanted on approach, such as a street surface.
    // Given the street it belongs to, the Kai font for its signs comes too.
    files(list,street){return Promise.all([...list.map(script),street&&kaiReady([street])]).then(()=>undefined);},
    // Starts fetching without waiting, for landmarks that are likely to be needed next.
    prefetch(id,tier="map"){loader.load(id,tier).catch(()=>{});},
  };
  window.HK_LOADER=loader;

  window.buildHongKongLandmark=(id,detail)=>{
    const tier=tierFor(detail);
    if(!loader.ready(id,tier)) throw new Error(`${id} 的${tier==="map"?"遠景":"近景"}腳本尚未載入。先呼叫 HK_LOADER.load("${id}","${tier}")。`);
    const place=districts.get(id)??places.get(id),name=place.builder;
    const build=window[name];
    if(typeof build!=="function") throw new Error(`${id} 的生成器 window.${name} 不存在。`);
    const result=build(detail);
    result.name=id;
    if(place.occlusion&&tier!=="map")window.HK_OCCLUSION.apply(result,{street:detail==="mapExterior"});
    const around=detail===undefined&&settings.get(id);
    if(around){
      const sides=[];
      for(const other of around.beside){
        try{const side=window.setBeside(place,result,places.get(other),window.buildHongKongLandmark(other,"map"));result.add(side);sides.push(side);}
        catch(error){console.warn(`${other} 未能放在旁邊`,error);}
      }
      if(around.street) result.add(window.layStreetPiece(place,result,sides));
    }
    return result;
  };
})();
