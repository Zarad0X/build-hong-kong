// A fetch that does as a busy site asks. After 429 or 503 it waits as long as `retry-after` says and tries
// again; if that is longer than `patience` seconds, the host is left alone and every later request to it
// fails at once, while other hosts go on. So is a host that gives no answer within `silence` seconds, if that is set. Requests to one host go one after another, `gap` ms apart.
export function politeFetch({fetch=globalThis.fetch,gap=150,patience=45,tries=3,silence=0,wait=ms=>new Promise(done=>setTimeout(done,ms)),now=Date.now}={}){
  const queues=new Map(),closed=new Map();
  const get=(url,options)=>{
    const host=new URL(url).hostname;
    const turn=(queues.get(host)??Promise.resolve()).then(async()=>{
      for(let k=1;;k++){
        const left=Math.ceil(((closed.get(host)??0)-now())/1000);
        if(left>0) throw new Error(`${host} asks to be left alone for another ${left} s`);
        const reply=await fetch(url,silence?{...options,signal:AbortSignal.timeout(silence*1000)}:options).catch(e=>{if(silence&&e.name==="TimeoutError")closed.set(host,now()+600000);throw e;});
        await wait(gap);
        if(reply.status!==429&&reply.status!==503) return reply;
        const asked=reply.headers.get("retry-after"),date=Date.parse(asked??"");
        const seconds=Number(asked)||(date?Math.max(1,Math.ceil((date-now())/1000)):10*k);
        if(seconds>patience||k>=tries){closed.set(host,now()+seconds*1000);if(k>=tries&&seconds<=patience) return reply;continue;}
        await wait(seconds*1000);
      }
    });
    queues.set(host,turn.catch(()=>{}));
    return turn;
  };
  // Hosts still closed: [name, seconds left].
  get.closed=()=>[...closed].map(([host,until])=>[host,Math.ceil((until-now())/1000)]).filter(([,left])=>left>0);
  return get;
}
