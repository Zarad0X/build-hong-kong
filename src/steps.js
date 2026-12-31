// Long work in short steps. A building may take half a second to make, and the map must keep moving meanwhile, so it
// is made a few milliseconds at a time, between frames. Nobody writes that by hand: tools/pauses.mjs gives every long
// function, as the site is packed, a second form that can stop and go on,
//
//   window.buildX=window.inSteps(function*(detail){ …walls…; if(HK_DUE(…))yield; …roof…; return root; });
//
// buildX(detail) still does everything at once and returns the model, as the tools want it, and
// window.stepsOf(buildX,detail) hands the steps to the queue below. On unpacked scripts stepsOf simply calls buildX.
(() => {
  "use strict";
  // Everything at once: the clock stands still meanwhile, so nothing gives way.
  let until=Infinity,read=0;
  const all=run=>{
    const before=until;until=Infinity;
    try{for(;;){const step=run.next();if(step.done)return step.value;}}finally{until=before;}
  };
  // Is it time to give way? Asked between the statements of a long function (tools/pauses.mjs). Reading the clock costs
  // more than most statements, so every place where it is asked keeps, in `wait` and `every`, how often it is worth
  // it: half as often as before if the clock was read a moment ago, down to one in 32, or one in 256 where even that
  // many pass in a hundredth of a millisecond; every time if it was not.
  window.HK_DUE=(wait,every,i)=>{
    if(until===Infinity)return false;
    if(wait[i]){wait[i]--;return false;}
    const now=performance.now(),since=now-read;read=now;
    every[i]=since>.5?0:since<.05?Math.min(since<.01?255:31,every[i]*2+1):every[i]>>1;
    wait[i]=every[i];
    return now>until;
  };
  // forEach, map and Array.from for a function that can stop.
  function* each(list,one){
    if(!Array.isArray(list)){const seen=[];list.forEach((...given)=>{seen.push(given);});for(const given of seen)yield* one(...given);return;}
    for(let i=0,n=list.length;i<n;i++)if(i in list)yield* one(list[i],i,list);
  }
  function* map(list,one){
    if(!Array.isArray(list))return list.map((...given)=>all(one(...given)));
    const out=new Array(list.length);for(let i=0,n=list.length;i<n;i++)if(i in list)out[i]=yield* one(list[i],i,list);
    return out;
  }
  function* from(source,one){
    const list=Array.from(source),out=[];
    for(let i=0;i<list.length;i++)out.push(yield* one(list[i],i));
    return out;
  }
  // owner.name(…), when that may be a function that can stop.
  const of=(owner,name,...given)=>owner[name].steps?owner[name].steps(...given):ready(owner[name](...given));
  window.HK_STEPS={all,each,map,from,of};
  // `plain` is the same function as it was written, for a small one.
  window.inSteps=(make,plain=(...given)=>all(make(...given)))=>Object.assign(plain,{steps:make});
  // Called as `yield* stepsOf(…)`: a function without steps has run when it returns, and only hands over its value.
  const done={value:undefined,[Symbol.iterator](){return this;},next(){const {value}=this;this.value=undefined;return {done:true,value};}};
  const ready=value=>{done.value=value;return done;};
  window.stepsOf=(build,...given)=>build.steps?build.steps(...given):ready(build(...given));

  // One queue for the page: jobs run one after another, `slice()` milliseconds after each frame. Those of a lower rank
  // go before the others (streets -2, models in view as the page opens -1), and what is `later`, rank 1, waits until the rest is done and `slice(true)` leaves it time, but what has been begun is finished first: kits
  // keep things between calls, so two models are never made in turns.
  // The viewer has a queue of its own that goes `ahead`: the map ends what it has begun and then waits for it.
  const queues=new Set();
  window.createWorkQueue=function(slice,next=run=>requestAnimationFrame(()=>setTimeout(run)),ahead=false){
    const jobs=[];let waiting=false,open=null;
    function wait(){if(!waiting&&jobs.length){waiting=true;next(run);}}
    function end(job){jobs.splice(jobs.indexOf(job),1);if(open===job)open=null;}
    // One more step of a job; true when that was the last.
    function advance(job,limit){
      let step;open=job;until=limit;
      try{step=job.steps.next();}catch(error){end(job);job.fail(error);return true;}finally{until=Infinity;}
      if(step.done){end(job);job.done(step.value);}
      return step.done;
    }
    const best=()=>jobs.reduce((a,b)=>b.rank<a.rank?b:a);
    function run(){
      waiting=false;
      const from=performance.now();
      for(let first=true;jobs.length;first=false){
        if(!open&&[...queues].some(other=>other!==queue&&(other.making()||other.ahead&&!ahead&&other.busy())))break;
        const next=best(),job=open??next,given=slice(next.rank>0),left=from+given-performance.now();
        // However short the time given, one step is made, or a slow machine would never finish.
        if(given<=0||left<=0&&!first)break;
        advance(job,performance.now()+left);
      }
      wait();
    }
    const queue={
      ahead,
      busy:()=>jobs.length>0,
      making:()=>open!==null,
      // Resolves with what the steps return. `cancel()` leaves the promise open and drops the job.
      add(steps,rank=0){
        const job={steps,rank:+rank},result=new Promise((done,fail)=>Object.assign(job,{done,fail}));
        jobs.push(job);wait();
        return Object.assign(result,{cancel(){if(jobs.includes(job)){end(job);steps.return();}}});
      },
      clear(){jobs.length=0;open=null;queues.delete(queue);},
    };
    queues.add(queue);
    return queue;
  };
})();
