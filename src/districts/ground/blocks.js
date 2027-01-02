// Ordinary buildings between the landmarks, in one mesh and one draw call.
//
// The data (<id>-blocks.js, made by tools/blocks.mjs) gives each outline, height, floor count, wall
// and glass colour, and which of the shared kinds of facade it has. What is drawn from that is
// simplified on purpose: how windows are spaced, the plant on the roof and the shopfronts follow
// common practice for the kind, not a record of the building. No names or signs here: those
// a photograph shows are in <id>-fronts.js. Nothing is clickable.
//
// A building can say more about itself: the tenth value of a row is an object of words, all optional, in metres and
// heights above the street. Without it nothing changes. What is only drawn on the wall costs no triangles:
//   window {lo, hi, wide, bay, split, bar}  glass within a storey and a bay, as shares; bay in metres; panes in a bay; height of a cross bar, as a share of the storey
//   frame "hex", hue 0..1              colour of the window frames; how much the glass colours what it reflects
//   mirror 0..1                        reflecting glass from edge to edge of a pane: share of the light it sends back (.9 silver, .6 gold, .15 near black); hue then says how much of its own colour that takes
//   skin [name, w, h]                  stone, louvres, fins, brick, panels or tiles on the wall
//   dirt 0..1, ac 0..1                 stains (1 as usual), share of windows with an air conditioner
//   piers {every, wide, colour, from, to}   upright strips over wall and glass alike
//   belts [[from, to, what, "hex"]]    up to four: band, open (a storey left open), louvres or glass
//   plinth [height, "hex"]             the dark foot of a wall
//   shops false, boards ["hex", ...]   no shopfronts at the street; colours of the blank boards over them
// and what changes the outline, a few triangles each:
//   round / cut  radius, or [[x, z, radius], ...] for the corners nearest to those places
//   bays {every, wide, deep, from, to, kind, wall, glass, facing, words}   upright bays that stand out from the wall
//   fins {every, wide, deep, from, to, colour, facing}   blades that stand out from the wall
//   ledges [[y, out, thick, "hex", facing]]   slabs or balcony bands round the outline
//   rim                                height of the parapet
//   plant false                        no tanks or lift rooms on the roof but those that are parts of their own
// facing [x, z] keeps those to the walls that look that way.
// Walls that differ are said one by one, also without triangles; the others stay as they were:
//   sides [{facing, blank: true} | {facing, kind, wall, glass, window, frame, skin, ac, belts, ...}]   what is said here goes before the building's
//   window of a side may place its glass:   {cols: [[left, right, low, high, every, times, first, last], ...], from, storey, rows, bay, trim: [width, "hex", widest]}
//     left, right   metres from the left end of the part's outline as seen square on from that side, across all its walls that look that way
//     low, high     metres above the line of the storey (lo and hi if left out);  every, times   the same window again to the right, that far on
//     first, last   storeys that have it, 0 the lowest;  from, storey, rows   height of the lowest line above the street, metres to a storey, how many;  bay   metres to a pane
//     trim          a pale or dark band round each opening, or only round those up to `widest` metres. A wall that none of them falls on is blank
window.buildStreetBlocks=function(id){
  const T=window.THREE,D=window.HK_BLOCK_DATA[id],root=new T.Group();
  const pos=[],nor=[],wall=[],look=[],tint=[],glass=[],said=[],index=[],colour=new T.Color();
  const linear=hex=>{colour.set("#"+hex);return [colour.r,colour.g,colour.b];};
  // The words of a building as one row of a small picture that the shader reads: 20 dots of four bytes.
  const WIDE=20,rows=[new Uint8Array(WIDE*4)],SKIN={stone:1,louvres:2,fins:3,brick:4,panels:5,tiles:6},BELT={band:1,open:2,louvres:3,glass:4};
  const bytes=hex=>[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16));
  // Windows placed one by one, a row to a wall: three dots about the wall, two for each window or even run of them.
  const RUNS=12,LONG=3+RUNS*2,placed=[],told=new Map();
  function place(g,[a,b],ring){
    const l=a.distanceTo(b),ux=(b.x-a.x)/l,uz=(b.y-a.y)/l,end=Math.max(...ring.map(p=>(p.x-a.x)*ux+(p.y-a.y)*uz)),storey=g.storey??now.floor,from=g.from??(now.foot||4.4),rows=g.rows??Math.max(1,Math.floor((now.h-from)/storey+.1)),lo=(g.lo??.3)*storey,hi=(g.hi??.84)*storey;
    const runs=[];let glass=0;
    for(const [left,right,low=lo,high=hi,every=0,times=1,first=0,last=rows-1] of g.cols){let run=null;for(let k=times-1;k>=0;k--){   // a wall runs from right to left as seen from outside
      const u0=Math.max(.05,end-right-every*k),u1=Math.min(l-.05,end-left-every*k);if(u1-u0<Math.min(.3,(right-left)*.5))continue;glass+=(u1-u0)*(high-low)*(last-first+1);
      if(run&&Math.abs(u1-u0-run[1]+run[0])<.01)run[5]++;else runs.push(run=[u0,u1,low,high,every||1e3,1,g.split??Math.max(1,Math.round((right-left)/(g.bay??.9))),first*64+last]);}}
    if(!runs.length)return 0;
    const row=new Float32Array(LONG*4),trim=g.trim;row.set([from,storey,Math.min(RUNS,runs.length),glass/(l*rows*storey),...(trim?linear(trim[1]):[0,0,0]),trim?.[0]??0,from+rows*storey,trim?.[2]??1e3]);runs.slice(0,RUNS).forEach((r,i)=>row.set(r,12+i*8));return placed.push(row);
  }
  // What a wall wears when a side is said for the way it looks; the best match counts.
  function wearing(words,a,b,ring){
    const l=a.distanceTo(b),n=[(b.y-a.y)/l,-(b.x-a.x)/l],side=l<.05?null:(words?.sides??[]).map(s=>[(n[0]*s.facing[0]+n[1]*s.facing[1])/Math.hypot(...s.facing),s]).filter(([d])=>d>.8).sort((p,q)=>q[0]-p[0])[0]?.[1];
    if(!side)return now;
    const {blank:bare,kind,wall:w,glass:g,...own}=side,cols=!bare&&own.window?.cols?place(own.window,[a,b],ring):0,blank=bare||!!own.window?.cols&&!cols,all={...words,sides:0,...(blank?{belts:[],piers:null}:{}),...own,...(blank?{window:null}:{})},key=JSON.stringify([all,cols]);
    if(!told.has(key))told.set(key,say({...all,window:all.window??{}},cols));
    return {...now,said:told.get(key),kind:blank?4:kind??now.kind,wall:w?linear(w):now.wall,glass:g?linear(g):now.glass,bay:own.window?.bay??now.bay};
  }
  function say(w,cols=0){
    if(!w)return 0;
    const row=new Uint8Array(WIDE*4),set=(i,...v)=>v.forEach((x,k)=>{row[i*4+k]=Math.max(0,Math.min(255,Math.round(x)));}),{window:g={},skin,piers,plinth,belts=[],boards=[]}=w;
    set(0,(g.lo??0)*255,(g.hi??0)*255,(g.wide??0)*255,(w.dirt??1)*255);
    if(skin)set(1,SKIN[skin[0]],(skin[1]??1.2)*20,(skin[2]??.8)*20,0);row[7]=(w.hue??0)*255;
    if(piers){const from=(piers.from??0)*10,to=(piers.to??6e3)*10;set(2,...bytes(piers.colour),piers.every*10);set(3,piers.wide*50,from>>8,from&255);set(7,Math.min(255,to>>8),to>>8>255?255:to&255);}
    row[30]=cols>>8;row[31]=cols&255;
    if(plinth)set(4,...bytes(plinth[1]),plinth[0]*20);
    if(w.frame)set(5,...bytes(w.frame));row[23]=(w.frame?128:0)+Math.round(Math.min(1,w.mirror??0)*127);
    set(6,w.ac===undefined?0:1+w.ac*254,w.shops===false?1:0,boards.length,(g.split??0)+16*Math.round((g.bar??0)*15));
    boards.slice(0,4).forEach((c,i)=>set(8+i,...bytes(c)));
    belts.slice(0,4).forEach(([a,b,what,c="808080"],i)=>{const y=Math.round(a*10);set(12+i*2,y>>8,y&255,(b-a)*10,BELT[what]);set(13+i*2,...bytes(c));});
    return rows.push(row)-1;
  }
  // kind: 0 curtain wall, 1 ribbon windows, 2 windows in a wall, 3 piers, 4 blank, 5 open car park, 8 roof plant, 9 roof
  // Walls that <id>-fronts.js draws window by window are left out here, whole or up to a height.
  const fronts=window.HK_STREET_FRONTS?.[id],cuts=(fronts?.cuts??[]).map(([a,b,c,d,top=1e3])=>[...[[a,b],[c,d]].map(([s,t])=>[fronts.origin[0]+s*fronts.along[0]+t*fronts.along[1],fronts.origin[1]+s*fronts.along[1]-t*fronts.along[0]]),top]);
  const cut=(a,b)=>cuts.find(([p,q])=>[[a,b],[b,a]].some(([m,n])=>Math.hypot(m.x-p[0],m.y-p[1])<.2&&Math.hypot(n.x-q[0],n.y-q[1])<.2))?.[2]??0;
  let now;
  const vertex=(x,y,z,nx,ny,nz,u,v,length,kind=now.kind)=>{
    pos.push(x,y,z);nor.push(nx,ny,nz);wall.push(u,v,length,now.h);look.push(kind,now.floor,now.bay,now.seed);tint.push(...(kind===9?now.roof:kind===8?now.plant:now.wall));glass.push(...now.glass,now.foot);said.push(kind>7?0:now.said);return pos.length/3-1;};
  function face(ax,az,bx,bz,y0,y1,kind,flip=1,arc=null){
    const dx=bx-ax,dz=bz-az,l=Math.hypot(dx,dz);if(l<.05)return;
    const nx=dz/l*flip,nz=-dx/l*flip,[p,q,u0,u1,L]=arc??[[nx,nz],[nx,nz],0,l,l],a=vertex(ax,y0,az,p[0],0,p[1],u0,y0,L,kind),b=vertex(bx,y0,bz,q[0],0,q[1],u1,y0,L,kind),c=vertex(bx,y1,bz,q[0],0,q[1],u1,y1,L,kind),d=vertex(ax,y1,az,p[0],0,p[1],u0,y1,L,kind);
    if(flip>0)index.push(a,c,b,a,d,c);else index.push(a,b,c,a,c,d);
  }
  function box(x,z,w,d,cos,sin,y0,y1,kind=8){
    const p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*w/2*cos-b*d/2*sin,z+a*w/2*sin+b*d/2*cos]);
    for(let i=0;i<4;i++)face(...p[i],...p[(i+1)%4],y0,y1,kind);
    const t=p.map(([a,b])=>vertex(a,y1,b,0,1,0,a,b,9,8));index.push(t[0],t[2],t[1],t[0],t[3],t[2]);
  }
  // Corners taken off an outline, in one cut or in short steps that share one run of windows.
  function eased(ring,how,cut){
    if(!how)return ring;const n=ring.length,area=T.ShapeUtils.area(ring),out=[],want=new Map();
    if(Array.isArray(how))for(const [x,z,r] of how){let best=0;ring.forEach((p,i)=>{if(Math.hypot(p.x-x,p.y-z)<Math.hypot(ring[best].x-x,ring[best].y-z))best=i;});want.set(best,r);}
    for(let i=0;i<n;i++){
      const p=ring[i],a=ring[(i+n-1)%n],b=ring[(i+1)%n],r=Array.isArray(how)?want.get(i):how,la=p.distanceTo(a),lb=p.distanceTo(b),d1=new T.Vector2().subVectors(p,a).divideScalar(la||1),d2=new T.Vector2().subVectors(b,p).divideScalar(lb||1),turn=(d1.x*d2.y-d1.y*d2.x)*Math.sign(area),angle=Math.acos(Math.max(-1,Math.min(1,d1.dot(d2))));
      if(!r||turn<=0||angle<.5||angle>2.6){out.push(p);continue;}
      const reach=Math.min(cut?r:r*Math.tan(angle/2),la*.47,lb*.47),R=reach/Math.tan(angle/2),s=new T.Vector2(p.x-d1.x*reach,p.y-d1.y*reach),e=new T.Vector2(p.x+d2.x*reach,p.y+d2.y*reach);
      if(cut){out.push(s,e);continue;}
      const side=Math.sign(area),m=[s.x-d1.y*R*side,s.y+d1.x*R*side],steps=Math.max(2,Math.ceil(angle/.27)),t0=Math.atan2(s.y-m[1],s.x-m[0]),id={};
      for(let k=0;k<=steps;k++){const t=t0+angle*side*k/steps,q=new T.Vector2(m[0]+Math.cos(t)*R,m[1]+Math.sin(t)*R);q.arc=[id,[Math.cos(t),Math.sin(t)],R*angle*k/steps,R*angle];out.push(q);}
    }
    return out;
  }
  const bend=(a,b)=>a.arc&&b.arc&&a.arc[0]===b.arc[0]?[a.arc[1],b.arc[1],a.arc[2],b.arc[2],a.arc[3]]:null;
  const offset=(ring,d)=>ring.map((p,i)=>{const n=ring.length,a=ring[(i+n-1)%n],b=ring[(i+1)%n],d1=new T.Vector2().subVectors(p,a).normalize(),d2=new T.Vector2().subVectors(b,p).normalize(),k=new T.Vector2(-d1.y-d2.y,d1.x+d2.x),q=Math.max(.5,k.lengthSq()/2);return new T.Vector2(p.x+k.x*d/q,p.y+k.y*d/q);});
  // What stands out from the walls: bays, blades and slabs.
  function outworks(ring,h,w,base){
    const looks=(a,b,to)=>{if(!to)return true;const l=a.distanceTo(b);return ((b.y-a.y)*to[0]-(b.x-a.x)*to[1])/l>.8*Math.hypot(...to);},was=now,paint=c=>({...was,plant:linear(c),roof:linear(c),said:0});
    for(const [y,out,thick,c="b9b7af",to] of w.ledges??[]){now=paint(c);const o=offset(ring,-out);
      ring.forEach((p,i)=>{const j=(i+1)%ring.length,q=ring[j],a=o[i],b=o[j];if(p.distanceTo(q)<.05||!looks(p,q,to))return;face(a.x,a.y,b.x,b.y,y,y+thick,8,1,bend(p,q));if(to){face(p.x,p.y,a.x,a.y,y,y+thick,8);face(b.x,b.y,q.x,q.y,y,y+thick,8);}
        for(const [v,n] of [[y+thick,1],[y,-1]]){const t=[a,b,q,p].map(m=>vertex(m.x,v,m.y,0,n,0,m.x,m.y,9,8));if(n>0)index.push(t[0],t[2],t[1],t[0],t[3],t[2]);else index.push(t[0],t[1],t[2],t[0],t[2],t[3]);}});}
    for(const [f,bay] of [[w.fins,false],[w.bays,true]])if(f)ring.forEach((p,i)=>{
      const q=ring[(i+1)%ring.length],l=p.distanceTo(q);if(p.arc&&q.arc&&bend(p,q)||l<f.every*.8||!looks(p,q,f.facing))return;
      const ux=(q.x-p.x)/l,uz=(q.y-p.y)/l,nx=uz,nz=-ux,n=Math.max(1,Math.round(l/f.every)),from=f.from??base,to=Math.min(f.to??h,h+30),half=f.wide/2,at=(u,d)=>[p.x+ux*u+nx*d,p.y+uz*u+nz*d];
      now=bay?{...was,kind:f.kind??1,wall:f.wall?linear(f.wall):was.wall,glass:f.glass?linear(f.glass):was.glass,plant:f.wall?linear(f.wall):was.wall,foot:from,said:f.words?say(f.words):was.said,bay:f.words?.window?.bay??was.bay}:paint(f.colour);
      for(let k=0;k<(bay?n:n+1);k++){const u=bay?l*(k+.5)/n:Math.max(half,Math.min(l-half,l*k/n)),c=[at(u-half,0),at(u-half,f.deep),at(u+half,f.deep),at(u+half,0)];
        for(let j=0;j<3;j++)face(...c[j],...c[j+1],from,to,bay?now.kind:8);
        for(const [v,s] of [[to,1],[from,-1]]){const t=c.map(([x,z])=>vertex(x,v,z,0,s,0,x,z,9,8));if(s>0)index.push(t[0],t[3],t[2],t[0],t[2],t[1]);else index.push(t[0],t[1],t[2],t[0],t[2],t[3]);}}
    });
    now=was;
  }
  // Where something taller rises from the very line of this one, two walls or a wall and a parapet
  // would lie in one plane and flicker. The taller part has that stretch: here it stops at the other's foot, without a parapet.
  const kin=D.map(([,base,h,,,,,,[list]])=>{const ring=[];for(let i=0;i<list.length;i+=2)ring.push(new T.Vector2(list[i]/10,list[i+1]/10));if(T.ShapeUtils.area(ring)<0)ring.reverse();const box=new T.Box2().setFromPoints(ring).expandByScalar(.1);return {base,h,ring,box};});
  function stretches(a,b,h){
    const l=a.distanceTo(b),ux=(b.x-a.x)/l,uz=(b.y-a.y)/l,along=p=>(p.x-a.x)*ux+(p.y-a.y)*uz,off=p=>Math.abs((p.x-a.x)*uz-(p.y-a.y)*ux),taken=[];
    const line=new T.Box2().setFromPoints([a,b]);for(const o of kin)if(o.h>h+.05&&o.box.intersectsBox(line))o.ring.forEach((p,i)=>{const q=o.ring[(i+1)%o.ring.length];if(off(p)>.08||off(q)>.08)return;const from=Math.max(0,along(p)),to=Math.min(l,along(q));if(to-from>.4)taken.push([from,to,o.base]);});
    if(!taken.length)return [[0,1,null]];
    const at=[...new Set([0,l,...taken.flatMap(([f,t])=>[f<.2?0:f,t>l-.2?l:t])])].sort((m,n)=>m-n);
    return at.slice(1).map((t,i)=>{const mid=(at[i]+t)/2,over=taken.filter(([f,e])=>f<mid&&e>mid);return [at[i]/l,t/l,over.length?Math.min(...over.map(o=>o[2])):null];});
  }
  const random=s=>()=>{s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0;const v=Math.imul(s^s>>>13,3266489917);return ((v^v>>>16)>>>0)/4294967296;};
  for(const [key,base,h,floors,kind,wallHex,glassHex,roofHex,rings,words] of D){
    let outer=[];const list=rings[0];for(let i=0;i<list.length;i+=2)outer.push(new T.Vector2(list[i]/10,list[i+1]/10));
    if(T.ShapeUtils.area(outer)<0)outer.reverse();                    // seen from above with z down the page: clockwise
    if(words)outer=eased(eased(outer,words.round),words.cut,true);
    const holes=rings.slice(1).map(r=>{const o=[];for(let i=0;i<r.length;i+=2)o.push(new T.Vector2(r[i]/10,r[i+1]/10));if(T.ShapeUtils.area(o)>0)o.reverse();return o;});
    const rand=random((key+Math.round(base*10))%2147483647|0),foot=base>0?base:4.4,upper=Math.max(1,base>0?floors:floors-1);
    now={kind,h,foot:base>0?base:0,floor:Math.max(2.5,(h-foot)/Math.max(1,Math.round((h-foot)/Math.max(2.5,Math.min(5,(h-foot)/upper))))),bay:[1.45,1.5,2.5+rand()*.9,3.2+rand()*1.2,4,7.5][kind]??3,said:say(words),seed:rand()*100,wall:linear(wallHex),glass:linear(glassHex),roof:linear(roofHex),plant:linear(roofHex).map((c,i)=>c*.45+linear(wallHex)[i]*.55)};
    let longest=0,cos=1,sin=0;outer.forEach((p,i)=>{const q=outer[(i+1)%outer.length],l=p.distanceTo(q);if(l>longest){longest=l;cos=(q.x-p.x)/l;sin=(q.y-p.y)/l;}});
    if(words?.window?.bay)now.bay=words.window.bay;
    const rim=words?.rim??(h>9?1.1:.5);
    for(const ring of [outer,...holes]){
      const n=ring.length,runs=[];
      for(let i=0;i<n;i++){const a=ring[i],b=ring[(i+1)%n];const from=base>0?base:cut(a,b),l=a.distanceTo(b);runs[i]=l>.4&&!bend(a,b)?stretches(a,b,h):[[0,1,null]];
        for(const [t0,t1,foot] of runs[i]){const top=foot===null?h+rim:Math.min(h,foot);if(from>=h||top<=from)continue;const p=a.clone().lerp(b,t0),q=a.clone().lerp(b,t1),k=[(b.y-a.y)/l,-(b.x-a.x)/l],plain=now;now=wearing(words,a,b,ring);face(p.x,p.y,q.x,q.y,from,top,now.kind,1,runs[i].length>1?[k,k,t0*l,t1*l,l]:bend(a,b));now=plain;}}
      // The inner side and the top of the parapet.
      const inset=offset(ring,.25);
      for(let i=0;i<n;i++)if(rim>.02)for(const [t0,t1,foot] of runs[i])if(foot===null){const j=(i+1)%n,a=ring[i].clone().lerp(ring[j],t0),b=ring[i].clone().lerp(ring[j],t1),c=inset[i].clone().lerp(inset[j],t1),d=inset[i].clone().lerp(inset[j],t0);face(d.x,d.y,c.x,c.y,h,h+rim,8,-1);
        const t=[a,b,c,d].map(p=>vertex(p.x,h+rim,p.y,0,1,0,p.x,p.y,9,8));index.push(t[0],t[2],t[1],t[0],t[3],t[2]);}
    }
    if(words)outworks(outer,h,words,base);
    const first=pos.length/3;for(const r of [outer,...holes])for(const p of r)vertex(p.x,h,p.y,0,1,0,p.x*cos+p.y*sin,p.y*cos-p.x*sin,9,9);
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(outer,holes))index.push(first+a,first+c,first+b);
    // A part that starts above the street has an underside: it may stand out over the storey below.
    if(base>0&&base<9){const f=pos.length/3;for(const r of [outer,...holes])for(const p of r)vertex(p.x,base,p.y,0,-1,0,p.x,p.y,9,8);for(const [a,b,c] of T.ShapeUtils.triangulateShape(outer,holes))index.push(f+a,f+b,f+c);}
    // Lift and plant rooms with tanks, kept clear of the edge.
    const inside=(x,z)=>{let c=false,d=1e9;for(const r of [outer,...holes])for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a.y>z)!==(b.y>z)&&x<(b.x-a.x)*(z-a.y)/(b.y-a.y)+a.x)c=!c;
      const vx=b.x-a.x,vz=b.y-a.y,t=Math.max(0,Math.min(1,((x-a.x)*vx+(z-a.y)*vz)/(vx*vx+vz*vz||1)));d=Math.min(d,Math.hypot(x-a.x-vx*t,z-a.y-vz*t));}return c?d:-d;};
    const xs=outer.map(p=>p.x),zs=outer.map(p=>p.y),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs),spots=[];
    for(let i=0;i<60;i++){const x=x0+(x1-x0)*rand(),z=z0+(z1-z0)*rand(),d=inside(x,z);if(d>1.3)spots.push([d,x,z]);}
    spots.sort((a,b)=>b[0]-a[0]);
    if(spots.length&&h>12&&kind!==5&&words?.plant!==false){
      // Five ways to arrange the plant, by size and chance: stepped in the middle, a stair core to one side,
      // a long plant room, a louvred screen round open plant, or little more than a stair hut.
      const big=spots[0][0],pick=rand(),type=big<3?(pick<.55?4:1):pick<.26?0:pick<.48?1:pick<.70?2:pick<.88?3:4,taken=[];
      const put=(d,x,z,l,w,up)=>{box(x,z,l,w,cos,sin,h,h+up);taken.push([x,z,Math.hypot(l,w)/2]);return h+up;};
      const side=spots.find(([d])=>d>big*.35&&d<big*.65)??spots[0];
      if(type===0){const [d,x,z]=spots[0],w=Math.min(d*1.2,9),l=Math.min(d*1.45,13),top=put(d,x,z,l,w,2.8+rand()*2.2);if(d>3)box(x-l*.18*cos,z-l*.18*sin,l*.42,w*.62,cos,sin,top,top+1.6+rand());}
      if(type===1){const [d,x,z]=side,w=Math.min(d*1.3,6),top=put(d,x,z,w*(.9+rand()*.4),w,3.4+rand()*2.6);if(rand()<.6)box(x,z,w*.5,w*.5,cos,sin,top,top+1.8);}
      if(type===2){let l=0,at=spots[0];const reach=(x,z)=>{let n=0;while(n<16&&inside(x+cos*(n+1),z+sin*(n+1))>1.2&&inside(x-cos*(n+1),z-sin*(n+1))>1.2)n++;return n;};for(const p of spots.slice(0,8)){const n=reach(p[1],p[2]);if(n>l){l=n;at=p;}}
        const w=Math.min(at[0]*.95,5.5);put(at[0],at[1],at[2],Math.max(w,l*1.7),w,2.6+rand()*1.6);}
      if(type===3){const [d,x,z]=spots[0],w=Math.min(d*1.25,14),l=Math.min(d*1.4,18),up=2.6+rand()*1.6,t=.18;
        for(const k of [-1,1]){box(x-k*w/2*sin,z+k*w/2*cos,l,t,cos,sin,h,h+up);box(x+k*l/2*cos,z+k*l/2*sin,t,w,cos,sin,h,h+up);}
        for(let i=0;i<4;i++){const u=(i%2?.24:-.24)*l,v=(i<2?.24:-.24)*w;box(x+u*cos-v*sin,z+u*sin+v*cos,l*.28,w*.28,cos,sin,h,h+up*(.45+.4*rand()));}
        taken.push([x,z,Math.hypot(l,w)/2]);}
      if(type===4){const [d,x,z]=side,w=Math.min(2.2+rand(),d*1.2);put(d,x,z,w*1.3,w,2.4+rand()*.5);}
      const more=Math.floor((type===4?1:2)+rand()*(1+big/3));
      for(const [e,a,b] of spots.slice(1)){
        if(taken.length>more)break;const s=Math.min(.7+rand()*1.7,e*.8);if(taken.some(([p,q,r])=>Math.hypot(p-a,q-b)<r+s))continue;
        taken.push([a,b,s]);box(a,b,s*(1.1+rand()*.9),s*(.7+rand()*.6),cos,sin,h+.25,h+1+rand()*1.3);
      }
    }
  }
  const page=new Uint8Array(rows.length*WIDE*4);rows.forEach((r,i)=>page.set(r,i*WIDE*4));
  const book=new T.DataTexture(page,WIDE,rows.length);book.needsUpdate=true;
  const plans=new Float32Array(Math.max(1,placed.length)*LONG*4);placed.forEach((r,i)=>plans.set(r,i*LONG*4));
  const plan=new T.DataTexture(plans,LONG,Math.max(1,placed.length),T.RGBAFormat,T.FloatType);plan.needsUpdate=true;
  const eye=new T.Vector3(),shown={value:1},m=new T.MeshStandardMaterial({color:"#ffffff",roughness:.85,metalness:0});
  m.customProgramCacheKey=()=>"hk-blocks";
  m.onBeforeCompile=s=>{
    s.uniforms.hkEye={value:eye};s.uniforms.hkIn=shown;s.uniforms.hkWords={value:book};s.uniforms.hkRows={value:rows.length};s.uniforms.hkPlan={value:plan};s.uniforms.hkBusy={value:window.HK_STREET_FRONTS?.[id]?.trade?1:0};
    s.vertexShader="attribute vec4 wall;attribute vec4 look;attribute vec3 tint;attribute vec4 pane;attribute float said;varying float vSaid;varying vec4 vWall;varying vec4 vLook;varying vec3 vTint;varying vec3 vPane;varying float vFoot;varying vec3 vWorld;varying vec3 vOut;\n"
      +s.vertexShader.replace("#include <project_vertex>","vWall=wall;vLook=look;vTint=tint;vPane=pane.rgb;vFoot=pane.w;vSaid=said;vOut=normal;vWorld=(modelMatrix*vec4(position,1.)).xyz;\n#include <project_vertex>");
    s.fragmentShader=`varying vec4 vWall;varying vec4 vLook;varying vec3 vTint;varying vec3 vPane;varying float vFoot;varying float vSaid;varying vec3 vWorld;varying vec3 vOut;uniform sampler2D hkWords;uniform highp sampler2D hkPlan;uniform float hkRows;uniform float hkBusy;uniform vec3 hkEye;uniform float hkIn;
      float h1(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
      float n3(vec2 p){return .5*n1(p)+.3*n1(p*2.7+9.)+.2*n1(p*6.1+31.);}
      // 1 inside lo..hi, with an edge one pixel wide.
      float span(float x,float lo,float hi,float a){return smoothstep(lo-a*.5,lo+a*.5,x)*(1.-smoothstep(hi-a*.5,hi+a*.5,x));}
      vec3 hkGlow;float hkMirror;
      // What a pane returns: open sky above, the buildings opposite below.
      // From far away (soft = 1) a whole wall returns one direction, so the skyline opposite is averaged.
      vec3 sky(vec3 r,float soft){
        float turn=atan(r.z,r.x)*9.,line=mix(.10+.34*h1(vec2(floor(turn),3.))+.10*h1(vec2(floor(turn*2.7),8.)),.30,soft),blur=mix(.03,.34,soft),far=smoothstep(line+blur,line-blur,r.y);
        vec3 c=mix(vec3(.50,.58,.63),vec3(.17,.30,.45),smoothstep(0.,.75,r.y));
        float rows=mix(.75+.25*step(.45,fract(r.y*38.)),.89,soft);
        return mix(c,vec3(.16,.17,.17)*mix(.6+.8*h1(vec2(floor(turn),5.)),1.,soft)*rows,far*.85);
      }
      // The words of a building (see the top of the file), a dot at a time, in bytes.
      vec4 word(float i){return floor(texture2D(hkWords,vec2((i+.5)/${WIDE}.,(floor(vSaid+.5)+.5)/hkRows))*255.+.5);}
      // The windows of a wall that places them itself, a dot at a time, in metres.
      vec4 plan(float i,float row){return texelFetch(hkPlan,ivec2(int(i+.5),int(row-.5)),0);}
      vec3 tone(vec4 w){return pow(w.rgb/255.,vec3(2.2));}
      float hkHue,hkShine;
      // What the pane adds of its own colour to what it reflects.
      vec3 through(vec3 c){vec3 own=vPane/max(.02,dot(vPane,vec3(.3,.55,.15)));if(hkShine>.001)return mix(c,vec3(dot(c,vec3(.3,.55,.15))),.7*hkHue)*mix(vec3(1.),own,hkHue)*hkShine*1.3;return c*mix(.55+vPane*1.5,own*.72,hkHue);}
      float joint(float x,float w,float a){float d=abs(fract(x+.5)-.5);return (1.-smoothstep(w,w+a,d))*smoothstep(.6,.2,a);}
      // The face of a wall, w by h metres to a piece.
      vec3 clad(vec3 c,float id,vec2 p,vec2 size,inout float rough){
        if(id<.5)return c;vec2 q=p/size;
        if(id>3.5&&id<4.5){size=vec2(.23,.075);q=p/size;}if(id>5.5){size=vec2(.10,.05);q=p/size;}
        vec2 a=max(fwidth(q),vec2(1e-4));bool small=id>3.5&&id<4.5||id>5.5;if(small)q.x+=.5*mod(floor(q.y),2.);
        if(id>1.5&&id<2.5){float f=fract(q.y);rough=.6;return c*mix(.62,.30+.85*smoothstep(.0,.45,f)*(1.-smoothstep(.75,1.,f)),smoothstep(.8,.2,a.y));}
        if(id>2.5&&id<3.5){float f=fract(q.x);rough=.6;return c*mix(.80,.42+.66*smoothstep(.10,.22,f)*(1.-smoothstep(.62,.74,f)),smoothstep(.8,.2,a.x));}
        float m=max(a.x,a.y),fine=small?smoothstep(.42,.12,m):smoothstep(1.,.3,m),w=id<1.5?.012:id<4.5?.05:id<5.5?.008:.04;
        float j=max(joint(q.x,w/(id<1.5||id>4.5&&id<5.5?size.x:1.),a.x),joint(q.y,w/(id<1.5||id>4.5&&id<5.5?size.y:1.),a.y));
        if(small){j*=fine;c*=mix(id<4.5?.88:.95,1.,fine);}   // far off, joints are only a darker wall
        c*=1.+(h1(floor(q)+3.)-.5)*fine*(id<1.5?.13:id<4.5?.34:id<5.5?.05:.10);if(id>4.5)rough=.5;
        return mix(c,id>3.5&&id<4.5?vec3(.30,.27,.23):c*.5,j*(id<4.5?.75:.6));}
      vec3 facade(vec3 ray,out float rough){
        float u=vWall.x,v=vWall.y,L=vWall.z,H=vWall.w,kind=vLook.x,fh=vLook.y,seed=vLook.w;
        rough=.88;hkGlow=vec3(0.);hkMirror=0.;hkHue=0.;hkShine=0.;
        bool own=vSaid>.5;float laid=0.,bar=0.;vec4 W0=vec4(0.,0.,0.,255.),W1=vec4(0.),W5=vec4(0.),W6=vec4(0.);if(own){vec4 W7=word(7.);laid=W7.z*256.+W7.w;W0=word(0.);W1=word(1.);W5=word(5.);W6=word(6.);bar=floor(W6.w/16.)/15.;W6.w=mod(W6.w,16.);hkHue=W1.w/255.;hkShine=mod(W5.w,128.)/127.;}
        vec2 at=vec2(u+seed*7.,v);float px=max(fwidth(u),fwidth(v)),near=smoothstep(.10,.015,px);
        float broad=n3(at*vec2(.05,.03)+seed),grain=n3(at*vec2(1.3,.9));
        // Rain runs down from every ledge; the top and the foot of a wall are the dirtiest.
        float run=n1(vec2(u*1.9+seed,v*.05))*n1(vec2(u*.55,v*.02+seed)),dirt=(run*.55+.25*smoothstep(H*.72,H+1.,v)*run+.22*smoothstep(7.,0.,v))*W0.w/255.;
        vec3 body=vTint*(.86+.24*broad)*(.95+.10*grain);body*=kind>3.5&&kind<8.5?vec3(1.15,1.,.83):vec3(1.05,1.,.93);body*=1.-.42*dirt;body=mix(body,vec3(dot(body,vec3(.33)))*vec3(1.02,1.,.95),.25*dirt);
        if(own){body=clad(body,W1.x,vec2(u,v),max(vec2(.05),W1.yz*.05),rough);vec4 foot=word(4.);body=mix(body,tone(foot)*(.85+.2*grain),step(v,foot.w*.05)*step(.5,foot.w));}
        if(kind>8.5){ // roof: slabs or paint, ponding stains, no pattern far away
          vec2 p=vec2(u,v);float pond=smoothstep(.55,.75,n3(p*.16+seed));vec2 f=abs(fract(p/2.4)-.5)*2.4;float j=(1.-smoothstep(.02,.02+px,1.2-max(f.x,f.y)))*smoothstep(.35,.08,px);
          rough=.95;return vTint*(.72+.42*n3(p*.09+seed))*(1.-.22*pond)*(1.-.10*j)*(.93+.14*n3(p*1.7));}
        if(kind>7.5){float louvre=.86+.14*step(.5,fract(v*4.));rough=.8;return body*mix(1.,louvre,near*step(.5,h1(vec2(seed,2.)))*step(abs(vOut.y),.5));}
        float edge=min(u,L-u);
        if(kind>3.5&&kind<4.5||L<(hkShine>.001?.5:2.2)&&laid<.5)return body;
        float street=vFoot>.1?vFoot:kind>4.5?0.:4.4;if(W6.y>.5&&v<street)return body;float margin=hkShine>.001&&L<8.?.02:kind<.5||W0.z>251.?.12:min(.8,L*.08),n=max(1.,floor((L-2.*margin)/vLook.z+.5)),b=(L-2.*margin)/n;
        vec3 t=normalize(cross(vOut,vec3(0.,1.,0.)));float into=max(.08,-dot(ray,vOut));vec2 slope=vec2(dot(ray,t),ray.y)/into;
        vec3 refl=reflect(ray,vOut);float fres=.05+.95*pow(1.-into,5.);
        if(v<street&&vFoot<.1){ // street floor: columns, a plain fascia, glass with light behind
          float bays=max(1.,floor(L/4.6+.5)),w=L/bays,c=fract(u/w),i=floor(u/w),a=fwidth(u)/w;float open=span(c,.07,.93,a)*span(v,.25,3.25,fwidth(v));
          float shut=step(hkBusy>.5?.88:kind>1.5?.45:.80,h1(vec2(i+seed,1.)));vec2 q=vec2(fract((u+slope.x*2.5)/w),v+slope.y*2.5);
          // Behind the glass: a lit wall with shelves of goods up to head height, a door every third pane.
          vec2 z=vec2(q.x*w,q.y),g=floor(z/vec2(.42,.40)),gf=fract(z/vec2(.42,.40));float soft=smoothstep(.02,.10,px),one=h1(g+seed+i*7.);
          vec3 back=vec3(.34,.29,.22)*(.55+.6*h1(vec2(i,seed))),ware=mix(vec3(.26,.22,.17),vec3(.07,.075,.085),one)*(.5+.9*h1(g+3.+i));ware=mix(back*.45,ware,step(gf.y,.45+.4*one)*step(.05,gf.x));
          vec3 room=mix(back,mix(ware,back*.5,soft),step(z.y,2.0)*step(.3,h1(vec2(i,seed+5.))))*(.45+.55*smoothstep(0.,2.6,q.y));
          room=mix(back*.42,room,.45)*.62;   // seen from the bright street a shop is dim, its goods hardly apart
          // On a shopping street the shops are lit. Each sells one thing in colours of its own: clothes on rails, small boxes on
          // shelves, or a few pieces on plinths before a plain wall.
          if(hkBusy>.5){float mood=h1(vec2(i*3.+seed,8.)),sort=h1(vec2(i+seed,14.)),own1=h1(vec2(i+seed,21.));
            vec3 hall=mood<.4?vec3(.50,.48,.44):mood<.72?vec3(.40,.29,.18):vec3(.075,.07,.068),main=mix(vec3(.34,.30,.26),.18+.38*vec3(own1,h1(vec2(i+seed,22.)),h1(vec2(i+seed,23.))),.55);
            vec2 cell=sort<.4?vec2(.075,1.05):vec2(.16,.29),G=floor(z/cell),F=fract(z/cell);float fine2=smoothstep(cell.x*.5,cell.x*1.6,px),a1=h1(G+seed+i*5.),b1=h1(G+seed+i*9.+2.);
            vec3 good=mix(main*(.35+1.1*a1),vec3(.55,.52,.47)*(.4+.8*b1),step(.62,b1)),show=hall*.5;
            if(sort<.4)show=mix(hall*.35,good*.8*(.75+.25*F.x),step(F.y,.62+.25*b1));
            else if(sort<.78)show=mix(hall*.30,good,step(F.y,.50+.35*a1)*step(.10,F.x)*step(.08,b1));
            else show=mix(hall*.8,good,step(.86,h1(floor(z/vec2(.55,.9))+i))*step(abs(fract(z.x/.55)-.5),.22)*step(fract(z.y/.9),.5));
            show=mix(show,mix(hall*.42,main*.6,.45),fine2);
            room=mix(hall*(.45+.55*smoothstep(0.,2.4,q.y)),show,step(.45,z.y)*step(z.y,2.05));room=mix(room,hall*.38,step(z.y,.45));
            room+=vec3(.30,.27,.20)*smoothstep(1.2,2.7,q.y)*exp(-pow((fract(z.x/1.1)-.5)*4.,2.))*(1.-.6*fine2);room*=.80;}
          vec3 inside=mix(room,vec3(.30,.31,.31)*(.8+.2*step(.5,fract(v*9.))),shut);
          inside=mix(inside,sky(refl,0.),(1.-shut)*clamp(fres+.16,0.,.75));hkGlow=room*.22*open*(1.-shut);
          float pane=fract(c*3.),fr=1.-span(pane,.03,.97,a*3.)*span(v,.38,3.18,fwidth(v));inside=mix(inside,vec3(.10,.10,.105),fr*(1.-shut)*.9);rough=mix(.8,.25,open*(1.-shut));vec3 fascia=mix(body,W6.z>.5?tone(word(8.+floor(h1(vec2(i+3.,seed))*W6.z*.999)))*(.75+.3*grain):vec3(.20,.20,.20)*(.6+.9*h1(vec2(i+3.,seed))),span(v,3.35,4.15,fwidth(v))*span(c,.03,.97,a));
          return mix(fascia,inside,open)*mix(.8,1.,smoothstep(0.,.5,v));}
        float fx=(u-margin)/b,fy=(v-street)/fh,cx=fract(fx),cy=fract(fy),ax=fwidth(fx),ay=fwidth(fy);vec2 cell=vec2(floor(fx),floor(fy));
        float inner=step(0.,fx)*step(fx,n)*step(v,H-.35)*step(street,v);
        // Windows placed one by one: the nearest of them, in a cell a quarter wider than itself.
        vec4 G=vec4(0.),trim=vec4(0.);vec2 size=vec2(0.),whole=cell;float panes=0.,widest=0.;
        if(laid>.5){
          G=plan(0.,laid);trim=plan(1.,laid);float top=plan(2.,laid).x,best=1e6;widest=plan(2.,laid).y;fh=G.y;vec2 mid=vec2(0.);
          for(int g=0;g<${RUNS};g++){if(float(g)>=G.z)break;vec4 A=plan(3.+2.*float(g),laid),B=plan(4.+2.*float(g),laid);vec2 half_=vec2(A.y-A.x,A.w-A.z)*.5;float first=floor(B.w/64.),last=B.w-first*64.;
            vec2 to=vec2(clamp(floor((u-A.x-half_.x)/B.x+.5),0.,B.y-1.),clamp(floor((v-G.x-(A.z+A.w)*.5)/fh+.5),first,last)),c=vec2(A.x+half_.x+to.x*B.x,G.x+(A.z+A.w)*.5+to.y*fh),d=abs(vec2(u,v)-c)-half_;float away=max(d.x,d.y);
            if(away<best){best=away;mid=c;size=half_*2.;panes=B.z;cell=to+vec2(float(g)*13.,0.);}}
          b=size.x*1.25;cx=(u-mid.x)/b+.5;cy=(v-mid.y)/fh+.5;ax=fwidth(u)/b;ay=fwidth(v)/fh;inner=step(street,v)*step(G.x,v)*step(v,top);
          whole=cell;cell.x+=floor(clamp((cx-.1)*1.25,0.,.999)*panes*.5)*7.;   // blinds hang behind every second pane, not across a whole ribbon
        }
        float far=smoothstep(.28,.75,max(ax,ay));   // cells under two pixels melt into their mean
        if(kind>4.5){ // car park: open decks behind a parapet
          float gap=span(cy,.42,.90,ay)*inner;vec3 deck=vec3(.035)+vec3(.10,.095,.08)*smoothstep(.95,.6,cy);return mix(body,mix(deck,body*.5,step(.93,cx)),mix(gap,.45,far));}
        // lo/hi of the glass in a cell, how deep it sits, and how far a slab edge shows.
        vec2 lo=vec2(.03,.02),hi=vec2(.97,.98);float deep=.05,share=.92;
        if(kind>.5){lo=vec2(-.1,.30);hi=vec2(1.1,.86);deep=.22;share=.56;}
        if(kind>1.5){float wide=.62+.22*h1(vec2(seed,4.));lo=vec2(.5-wide*.5,.30);hi=vec2(.5+wide*.5,.84);deep=.24;share=wide*.54;}
        if(kind>2.5){lo=vec2(.17,.22);hi=vec2(.83,.97);deep=.40;share=.50;}
        if(W0.y>.5){lo.y=W0.x/255.;hi.y=W0.y/255.;share=(hi.y-lo.y)*(hi.x-lo.x>1.?.98:hi.x-lo.x);}
        if(W0.z>.5){float w=W0.z/255.;lo.x=w>.985?-.1:.5-w*.5;hi.x=w>.985?1.1:.5+w*.5;share=(hi.y-lo.y)*w;}
        if(laid>.5){lo=vec2(.1,.5-size.y*.5/fh);hi=1.-lo;share=G.w;W6.w=panes;}
        float open=span(cx,lo.x,hi.x,ax)*span(cy,lo.y,hi.y,ay)*inner;
        // Looking past the edge of the opening: the reveal, not the glass.
        vec2 s=vec2(cx,cy)+slope*deep/vec2(b,fh);float clear=span(s.x,lo.x,hi.x,ax)*span(s.y,lo.y,hi.y,ay);
        vec3 reveal=body*(s.y>hi.y?.42:s.y<lo.y?.95:.62);
        // Behind the glass: a dim room, a ceiling with lights, a blind in some of the windows.
        float who=h1(cell+seed),who2=h1(cell*1.7+seed+40.);
        vec2 q=vec2(s.x,s.y)+slope*vec2(1.6/b,1.6/fh);vec3 room=mix(vec3(.028,.032,.036),vec3(.10,.10,.092),smoothstep(.55,1.2,q.y))*(kind<.5?.85+.3*who:.6+.9*who);
        float along=h1(vec2(floor(cell.x/5.+seed),cell.y)+seed);float blind=kind<.5?step(.86,along)*step(1.-.55*along*who2-.2,s.y):step(.52,who)*step(1.-.75*who2,s.y);room=mix(room,vec3(.40,.39,.36)*(.55+.5*who2)*(.88+.12*step(.5,fract(s.y*fh*11.))*near),blind*.8);
        float lit=step(.90,who2)*step(.8,fract(q.y));room+=vec3(.55,.50,.40)*lit*.5;
        vec3 mullion=kind<.5?mix(vPane*.6,vec3(.30,.31,.32),.4):vec3(.16,.165,.17);if(W5.w>127.5)mullion=tone(W5);
        float rail=laid>.5?.05/b:.045,frame=1.-span(s.x,lo.x+rail,hi.x-rail,ax)*span(s.y,lo.y+.03,hi.y-.03,ay);
        if(kind>.5&&kind<1.5&&laid<.5)frame=max(1.-span(s.y,lo.y+.03,hi.y-.03,ay),1.-span(cx,.02,.98,ax));
        if(kind>1.5&&kind<2.5&&laid<.5)frame=max(frame,span(s.x,.485,.515,ax));
        if(W6.w>1.5){float m=fract((s.x-lo.x)/(hi.x-lo.x)*W6.w),am=ax*W6.w/(hi.x-lo.x);frame=max(frame,1.-span(m,.05,.95,am));}
        if(bar>.01)frame=max(frame,1.-smoothstep(.02,.02+ay,abs(s.y-bar)));
        float gleam=kind<.5?.64:.24,bent=kind<.5?.014:.05,tilt=(who-.5)*bent;vec3 r=normalize(refl+vec3(tilt,(who2-.5)*bent,-tilt));
        vec3 paned=mix(room*(.35+vPane*1.9),through(sky(r,far)),hkShine>.001?.94:clamp(gleam*(.65+.7*vPane.b)+fres,0.,.92));
        if(kind<.5&&laid<.5&&hkShine<.001){float slab=1.-span(cy,.20,.985,ay);paned=mix(paned,vPane*.55+sky(r,far)*.25,slab*.75);}   // opaque glass at the slab
        vec3 hole=mix(reveal,mix(paned,mullion,frame*.85),clear);
        hkMirror=open*clear*(1.-frame);rough=mix(.88,.30,hkMirror);
        vec3 outer=body;
        if(trim.w>0.&&size.x<widest)outer=mix(outer,trim.rgb*(.86+.24*broad),span(cx,lo.x-trim.w/b,hi.x+trim.w/b,ax)*span(cy,lo.y-trim.w/fh,hi.y+trim.w/fh,ay)*inner);
        if(kind>.5&&kind<2.5){ // a ledge under the glass with its shadow, and air conditioners on the older walls
          outer*=1.-.28*span(cy,lo.y-.055,lo.y-.005,ay)*span(cx,lo.x-.03,hi.x+.03,ax);outer*=1.-.10*smoothstep(lo.y-.30,lo.y,cy)*step(cy,lo.y)*(laid>.5?step(abs(cx-.5),.5):1.)*n1(vec2(u*5.,cell.y));
          if(kind>1.5){float one=who2,a0=.56,a1=.86,s0=.57,s1=.90;if(laid>.5){one=h1(whole*1.7+seed+40.);a0=.5+(size.x-.8)/b*(h1(whole+seed+7.)-.5)-.35/b;a1=a0+.7/b;s0=a0;s1=a1+.04/b;}
            float has=W6.x>.5?step(1.-(W6.x-1.)/254.,one):step(.45,h1(vec2(seed,9.)))*step(.42,one);if(laid>.5)has*=step(.9,size.x);float unit=span(cx,a0,a1,ax)*span(cy,.055,.215,ay)*has*inner;float under=span(cx,s0,s1,ax)*span(cy,.0,.055,ay)*has*inner;
            outer*=1.-.45*under;outer=mix(outer,vec3(.42,.41,.38)*(.65+.5*who)*(.9+.2*(step(.5,fract(cy*fh*14.))-.5)*smoothstep(.02,.008,px)),unit);}
        }
        if(kind>2.5&&laid<.5)outer=mix(body*.72,body,max(1.-span(cx,lo.x,hi.x,ax),step(abs(cy-.11),0.)));   // spandrels set back between the piers
        vec3 colour=mix(outer,hole,open);
        vec3 mean=mix(body*(kind>2.5?.85:.95),mix(vec3(.10,.105,.11)*(.4+vPane*1.7),through(sky(refl,1.)),hkShine>.001?.9:clamp(gleam+fres,0.,.85)),share*inner);
        rough=mix(rough,.65,far);hkMirror=mix(hkMirror,share*.6,far);
        return mix(colour,mean,far);
      }
      // Strips and bands that run across wall and glass alike.
      vec3 dressed(vec3 ray,out float rough){
        vec3 c=facade(ray,rough);if(vSaid<.5||vLook.x>7.5)return c;
        float u=vWall.x,v=vWall.y,L=vWall.z,av=fwidth(v),au=fwidth(u),shade=.86+.24*n3(vec2(u+vLook.w*7.,v)*vec2(.05,.03));vec2 slope=vec2(0.,ray.y)/max(.08,-dot(ray,vOut));
        for(int i=0;i<4;i++){
          vec4 a=word(12.+2.*float(i));if(a.w<.5)break;float y0=(a.x*256.+a.y)*.1,y1=y0+a.z*.1,in_=span(v,y0,y1,av);if(in_<.001)continue;
          vec3 t=tone(word(13.+2.*float(i))),b=t*shade;float r=.85,shine=0.;
          if(a.w>1.5&&a.w<2.5){float y=v+slope.y*3.,n=max(1.,floor(L/7.+.5)),f=abs(fract(u/L*n+.5)-.5)*L/n;b=mix(vec3(.022,.024,.026),vTint*.30,smoothstep(y1-.2,y1+1.4,y));b=mix(b,vTint*.62*shade,1.-smoothstep(.42,.42+au,f));b=mix(b,vTint*shade,step(v,y0+1.));}
          else if(a.w>2.5&&a.w<3.5){float q=v/.30,f=fract(q),k=fwidth(q);b*=mix(.62,.28+.9*smoothstep(0.,.4,f)*(1.-smoothstep(.72,1.,f)),smoothstep(.8,.2,k));r=.6;}
          else if(a.w>3.5){vec3 e=reflect(ray,vOut);float fr=.05+.95*pow(1.-max(.08,-dot(ray,vOut)),5.);b=mix(b*.25,through(sky(e,0.)),clamp(.45+fr,0.,.9));float q=u/1.5;b*=1.-.6*joint(q,.025,fwidth(q));r=.3;shine=.9;}
          c=mix(c,b,in_);rough=mix(rough,r,in_);hkMirror=mix(hkMirror,shine,in_);hkGlow*=1.-in_;
        }
        vec4 P=word(2.);if(P.w>.5){
          vec4 q=word(3.),e=word(7.);float from=(q.y*256.+q.z)*.1,to=(e.x*256.+e.y)*.1,n=max(1.,floor(L*10./P.w+.5)),f=abs(fract(u/L*n+.5)-.5)*L/n,wide=q.x*.01;
          float on=step(L*10.,P.w*.6)<.5?span(v,from,to,av):0.,p=(1.-smoothstep(wide-au*.5,wide+au*.5,f))*on;
          c*=1.-.30*on*(1.-p)*(1.-smoothstep(wide,wide+.3,f))*smoothstep(.12,.03,au);c=mix(c,tone(P)*shade,p);rough=mix(rough,.85,p);hkMirror*=1.-p;hkGlow*=1.-p;}
        return c;
      }
      `+s.fragmentShader
      .replace("#include <color_fragment>","#include <color_fragment>\nfloat hkRough;vec3 hkRay=normalize(vWorld-hkEye);diffuseColor.rgb=dressed(hkRay,hkRough);")
      .replace("#include <roughnessmap_fragment>","float roughnessFactor=hkRough;")
      // Glass shows what it reflects whatever way it faces the sun; walls take the light as usual.
      .replace("#include <opaque_fragment>","outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.25,hkMirror*.85)+hkGlow;\n#include <opaque_fragment>")
      // Far out these wear the colours of the plain city (src/app.js) and take on their own as `show` goes to 1.
      .replace("#include <dithering_fragment>",`#include <dithering_fragment>
        if(hkIn<1.){float up=step(.5,vOut.y),shade=up>.5?1.2:(.86+.2*dot(vOut.xz,vec2(-.55,-.83)))*mix(.74,1.,clamp(vWall.y/vWall.w,0.,1.));
          vec3 plain=mix(vec3(.0242,.0497,.0685),vec3(.0561,.1070,.1559),min(1.,vWall.w/260.))*shade;gl_FragColor.rgb=mix(linearToOutputTexel(vec4(plain,1.)).rgb,gl_FragColor.rgb,hkIn);}`);
  };
  const g=new T.BufferGeometry(),put=(name,list,size)=>g.setAttribute(name,new T.Float32BufferAttribute(list,size));
  put("position",pos,3);put("normal",nor,3);put("wall",wall,4);put("look",look,4);put("tint",tint,3);put("pane",glass,4);put("said",said,1);g.setIndex(index);
  for(const list of [pos,nor,wall,look,tint,glass,said,index])list.length=0;   // copied into the mesh; the material would keep these alive
  const o=new T.Mesh(g,m);o.name="street-blocks";o.userData.overGround=true;o.castShadow=o.receiveShadow=true;root.add(o);root.userData.eye=eye;root.userData.show=t=>{shown.value=t;};
  if(fronts){const made=window.buildStreetFronts(id,eye,shown);root.add(made);o.onBeforeRender=()=>made.userData.tell();}
  return root;
};
