// The two measurements of the finished model that need no browser, each on its own thread so that `npm run inspect`
// takes them while the pictures are being made.
import {isMainThread, parentPort, Worker, workerData} from "node:worker_threads";

const jobs={
  async detail(place){return (await import("./detail.mjs")).detailReport(place);},
  async site(place){
    const {atlasContext}=await import("./sandbox.mjs"),{siteReport}=await import("./site.mjs");
    const ctx=await atlasContext();
    await ctx.HK_LOADER.load(place.id,"viewer");
    return siteReport(ctx,ctx.buildHongKongLandmark(place.id));
  }
};

export function measureAside(job,place){
  return new Promise((done,fail)=>{
    const worker=new Worker(new URL(import.meta.url),{workerData:{job,place}});
    worker.once("message",done);
    worker.once("error",fail);
    worker.once("exit",code=>fail(new Error(`${job} stopped with code ${code} before it had a result`)));
  });
}

// JSON, because the reports are built in a sandbox whose arrays belong to another realm.
if(!isMainThread&&workerData?.job) parentPort.postMessage(JSON.parse(JSON.stringify(await jobs[workerData.job](workerData.place))));
