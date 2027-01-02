// Street fronts seen from the pavement: windows with depth, shopfronts, signs, air conditioners, awnings,
// pipes, and what stands in the street. <id>-fronts.js says what is where, from dated photographs, and
// calls the parts below. Buildings without a front keep the plain facade of blocks.js.
//
// Places are given as people measure a street: s metres along it, d metres across. Each front has its own
// frame: u from its left end as seen from the street, v up, w out towards the street. Everything becomes
// two meshes, one of solid parts whose surface is worked out in a shader and one of painted signs; the small
// parts have a mesh of their own that is left out from far away.
window.buildStreetFronts=function(id,eye,shown){
  const T=window.THREE,{origin,along,make,trade="goods",early=false}=window.HK_STREET_FRONTS[id],root=new T.Group(),[tx,tz]=along;
  const colour=new T.Color(),linear=c=>{if(Array.isArray(c))return c;if(c[0]==="#")throw new Error(`fronts.js: write the colour ${c} without #`);colour.set("#"+c);return [colour.r,colour.g,colour.b];};
  const pick=a=>a[Math.floor(rand()*a.length)];
  const street=(s,d)=>[origin[0]+s*tx+d*tz,origin[1]+s*tz-d*tx];
  // What a surface is: the shader reads this number.
  const KIND={plaster:0,metal:1,tile:2,cloth:3,shutter:4,glass:5,fan:6,grille:7,goods:8,stone:9,lamp:10,curtain:11,slats:12,patch:13,room:14,pebble:15,paint:16,rubber:16,shade:17,asphalt:18,panel:19,mark:20,beauty:22,wear:23,jewels:24,gadgets:25,bark:26,drinks:27,medicine:28,pavers:29,setts:30,squares:31};
  const sheet=()=>({pos:[],nor:[],col:[],info:[],uv:[],index:[]}),big=sheet(),small=sheet(),veil=sheet(),signs={pos:[],nor:[],uv:[],glow:[],index:[]};
  let seed=1;const rand=()=>{seed=Math.imul(seed^seed>>>15,2246822519)+0x9e3779b9|0;const v=Math.imul(seed^seed>>>13,3266489917);return ((v^v>>>16)>>>0)/4294967296;};

  // ---- Painted sheets for signs and plates, packed on shelves. A sheet grows downwards when it is full and a new one is
  // begun after that; places are kept in dots, the sheet in steps of TALL. At the end every piece of street gets a picture
  // of its own with what it wears, so that the far ones can be small (src/pictures.js). ----
  const W=2048,PX=78,TALL=4096,sheets=[];let ctx,shelves,below;
  const turnOver=()=>{const canvas=document.createElement("canvas");canvas.width=W;canvas.height=1024;ctx=canvas.getContext("2d");sheets.push(canvas);shelves=[];below=4;};turnOver();
  const SANS='"PingFang HK","PingFang TC","Microsoft JhengHei","Noto Sans TC","Noto Sans CJK TC",sans-serif',KAI='"Kaiti TC","STKaiti","KaiTi","Noto Serif TC",serif',LATIN='"Helvetica Neue",Arial,sans-serif',SERIF='"Times New Roman",Georgia,serif';
  function paint(w,h,draw,px=PX){
    // A great board is read from across the road: past 100,000 dots it gets sharper only half as fast as it grows.
    px*=Math.min(1,(1e5/(w*h*px*px))**.25);
    const pw=Math.min(W-8,Math.max(8,Math.round(w*px))),ph=Math.min(700,Math.max(8,Math.round(h*px)));
    // The lowest shelf it fits on; otherwise a new one.
    let shelf=null;for(const r of shelves)if(r.high>=ph&&r.x+pw+4<=W&&!(shelf?.high<=r.high))shelf=r;
    if(!shelf){if(below+ph+6>TALL)turnOver();shelves.push(shelf={x:4,y:below,high:ph});below+=ph+6;}
    const canvas=sheets.at(-1),deep=(sheets.length-1)*TALL;
    if(shelf.y+shelf.high+4>canvas.height){
      const old=document.createElement("canvas");old.width=W;old.height=canvas.height;old.getContext("2d").drawImage(canvas,0,0);canvas.height=Math.min(TALL,Math.ceil(below/512)*512);ctx.drawImage(old,0,0);
    }
    const x=shelf.x,y=shelf.y;shelf.x+=pw+6;
    ctx.save();ctx.beginPath();ctx.rect(x-2,y-2,pw+4,ph+4);ctx.clip();ctx.translate(x,y);ctx.textAlign="center";ctx.textBaseline="middle";draw(ctx,pw,ph);ctx.restore();
    return [x,-deep-y-ph,x+pw,-deep-y];
  }
  // One line of lettering, squeezed to fit: [text, x, y, size, colour, {kai, latin, serif, weight, fit, up, left}], in shares of the board.
  function letter(c,w,h,[text,x,y,size,ink,o={}]){
    c.fillStyle=ink;c.textAlign=o.left?"left":"center";const px=h*size,face=o.kai?KAI:o.serif?SERIF:o.latin?LATIN:SANS;c.font=`${o.italic?"italic ":""}${o.weight??(o.kai?700:800)} ${px}px ${face}`;
    if(o.up){[...text].forEach((t,i)=>{c.fillText(t,w*x,h*y+i*px*1.12);});return;}
    if(o.gap){const n=[...text],step=w*o.gap;n.forEach((t,i)=>{if(o.shade){c.fillStyle=o.shade;c.fillText(t,w*x+(i-(n.length-1)/2)*step+px*.05,h*y+px*.05);c.fillStyle=ink;}c.fillText(t,w*x+(i-(n.length-1)/2)*step,h*y);});return;}
    c.save();c.translate(w*x,h*y);const wide=c.measureText(text).width,k=Math.min(1,w*(o.fit??.94)/wide);c.scale(k,1);if(o.shade){c.fillStyle=o.shade;c.fillText(text,px*.05,px*.05);c.fillStyle=ink;}c.fillText(text,0,0);c.restore();
  }

  // ---- Faces. ----
  const cross=(a,b,c)=>{const p=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],q=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],l=Math.hypot(...n)||1;return n.map(v=>v/l);};
  const VEIL=new Set(["patch","shade","asphalt"]);   // drawn over what is behind them, with soft edges
  // Light that reaches down between the houses: little at the pavement, all of it at the roofs.
  const canyon=y=>.60+.40*Math.min(1,Math.max(0,y/24))**.8;
  function face(to,corners,want,{colour:c="888888",kind="plaster",uv,light=1,dirt=.5,mark=rand()}={}){
    let n=cross(corners[0],corners[1],corners[2]),q=corners,t=uv??[[0,0],[1,0],[1,1],[0,1]];
    if(want&&n[0]*want[0]+n[1]*want[1]+n[2]*want[2]<0){q=[...corners].reverse();t=[...t].reverse();n=n.map(v=>-v);}
    const first=to.pos.length/3,tone=linear(c),k=typeof light==="function"?light:()=>light;
    q.forEach((p,i)=>{to.pos.push(...p);to.nor.push(...n);to.col.push(...tone);to.info.push(KIND[kind],canyon(p[1])*k(p),dirt,mark);to.uv.push(...t[i]);});
    to.index.push(first,first+1,first+2);if(q.length>3)to.index.push(first,first+2,first+3);
  }

  // ---- The frame of one front: left and right end as seen from the street, in street metres. ----
  function front(s0,d0,s1,d1,{out=0,dirt=.5}={}){
    const a=street(s0,d0),b=street(s1,d1),L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,wx=-uz,wz=ux;
    const P=(u,v,w=0)=>[a[0]+ux*u+wx*(w+out),v,a[1]+uz*u+wz*(w+out)],N=(u,v,w)=>[ux*u+wx*w,v,uz*u+wz*w];
    const F={L,P,N,dirt};
    const target=o=>VEIL.has(o?.kind)||o?.kind==="glass"&&o.dirt<0?veil:o?.small?small:big;
    const plane=(u0,u1,v0,v1,w,o={})=>face(target(o),[P(u0,v0,w),P(u1,v0,w),P(u1,v1,w),P(u0,v1,w)],N(0,0,1),{dirt,uv:[[u0,v0],[u1,v0],[u1,v1],[u0,v1]],...o});
    F.plane=plane;
    // A box; `skip` leaves faces out: b back, f front, t top, u underside, l left, r right.
    F.box=(u0,u1,v0,v1,w0,w1,o={})=>{
      const s=o.skip??"b",q=(p,n,uv)=>face(target(o),p,n,{dirt,...o,uv});
      if(!s.includes("f"))q([P(u0,v0,w1),P(u1,v0,w1),P(u1,v1,w1),P(u0,v1,w1)],N(0,0,1),[[u0,v0],[u1,v0],[u1,v1],[u0,v1]]);
      if(!s.includes("b"))q([P(u0,v0,w0),P(u1,v0,w0),P(u1,v1,w0),P(u0,v1,w0)],N(0,0,-1),[[u0,v0],[u1,v0],[u1,v1],[u0,v1]]);
      if(!s.includes("l"))q([P(u0,v0,w0),P(u0,v0,w1),P(u0,v1,w1),P(u0,v1,w0)],N(-1,0,0),[[w0,v0],[w1,v0],[w1,v1],[w0,v1]]);
      if(!s.includes("r"))q([P(u1,v0,w0),P(u1,v0,w1),P(u1,v1,w1),P(u1,v1,w0)],N(1,0,0),[[w0,v0],[w1,v0],[w1,v1],[w0,v1]]);
      if(!s.includes("t"))q([P(u0,v1,w0),P(u1,v1,w0),P(u1,v1,w1),P(u0,v1,w1)],N(0,1,0),[[u0,w0],[u1,w0],[u1,w1],[u0,w1]]);
      if(!s.includes("u"))q([P(u0,v0,w0),P(u1,v0,w0),P(u1,v0,w1),P(u0,v0,w1)],N(0,-1,0),[[u0,w0],[u1,w0],[u1,w1],[u0,w1]]);
    };
    // A wall with openings {u0,u1,v0,v1,deep}: the wall is cut into strips round them, and each gets its reveals.
    F.wall=(u0,u1,v0,v1,holes,o={})=>{
      const w=o.w??0,vs=[...new Set([v0,v1,...holes.flatMap(h=>[h.v0,h.v1])])].filter(v=>v>=v0&&v<=v1).sort((x,y)=>x-y);
      for(let i=0;i+1<vs.length;i++){
        const a0=vs[i],a1=vs[i+1];if(a1-a0<1e-4)continue;let at=u0;
        for(const h of holes.filter(h=>h.v0<a1-1e-4&&h.v1>a0+1e-4).sort((x,y)=>x.u0-y.u0)){if(h.u0-at>1e-4)plane(at,h.u0,a0,a1,w,{mark:.3,...o});at=Math.max(at,h.u1);}
        if(u1-at>1e-4)plane(at,u1,a0,a1,w,{mark:.3,...o});
      }
      // A front that stands out from the building line is closed back to it at both ends.
      if(out>0&&!w)for(const [u,n,end] of [[u0,-1,u0<=0],[u1,1,u1>=L]])if(end)face(big,[P(u,v0,-out),P(u,v0,0),P(u,v1,0),P(u,v1,-out)],N(n,0,0),{dirt,...o,uv:[[0,v0],[out,v0],[out,v1],[0,v1]]});
      for(const h of holes){const d=w-(h.deep??.18),r={...o,light:.72};
        face(big,[P(h.u0,h.v0,w),P(h.u0,h.v0,d),P(h.u0,h.v1,d),P(h.u0,h.v1,w)],N(1,0,0),r);face(big,[P(h.u1,h.v0,w),P(h.u1,h.v0,d),P(h.u1,h.v1,d),P(h.u1,h.v1,w)],N(-1,0,0),r);
        face(big,[P(h.u0,h.v1,w),P(h.u1,h.v1,w),P(h.u1,h.v1,d),P(h.u0,h.v1,d)],N(0,-1,0),{...o,light:.5});face(big,[P(h.u0,h.v0,w),P(h.u1,h.v0,w),P(h.u1,h.v0,d),P(h.u0,h.v0,d)],N(0,1,0),{...o,light:.95,dirt:.9});}
    };
    // A window: frame, `panes` across, a `top` light, glass, and perhaps a curtain. Returns its opening.
    F.window=(u0,u1,v0,v1,{w=0,deep=.18,panes=2,rows=1,top=0,frame="c9cbc8",glass="2b3438",curtain=rand()<.45?["b9b5a8","8f958f","c7c2b2","7f8a92"][Math.floor(rand()*4)]:null,bar=.045,sill=false}={})=>{
      const z=w-deep;plane(u0,u1,v0,v1,z,{kind:"glass",colour:glass,uv:[[0,0],[u1-u0,0],[u1-u0,v1-v0],[0,v1-v0]],dirt:curtain?.9:0});
      if(curtain){const part=rand()<.5;plane(u0+.04,part?u0+(u1-u0)*(.25+.3*rand()):u1-.04,v0+.03,v1-.03,z+.012,{kind:"curtain",colour:curtain,small:true});}
      const f=(p0,p1,q0,q1)=>F.box(p0,p1,q0,q1,z,z+.05,{kind:"metal",colour:frame,skip:"b",dirt:.3,small:bar<.06});
      f(u0,u1,v0,v0+bar);f(u0,u1,v1-bar,v1);f(u0,u0+bar,v0,v1);f(u1-bar,u1,v0,v1);
      for(let i=1;i<panes;i++){const x=u0+(u1-u0)*i/panes;f(x-bar/2,x+bar/2,v0,v1);}
      for(let i=1;i<rows;i++){const y=v0+(v1-v0)*i/rows;f(u0,u1,y-bar/2,y+bar/2);}
      if(top){const y=v1-(v1-v0)*top;f(u0,u1,y-bar/2,y+bar/2);}
      // Here and there a sash stands open: never in a curtain wall, whose panes are fixed.
      if(panes>1&&rows===1&&v0>4&&v1-v0<2.2&&(u1-u0)/panes<.95&&rand()<.16){const x=u0+(u1-u0)*(rand()<.5?0:1),t=v1-(v1-v0)*top,q=[P(x,v0+bar,z+.05),P(x,v0+bar,z+.05+(u1-u0)/panes),P(x,t,z+.05+(u1-u0)/panes),P(x,t,z+.05)];for(const n of [1,-1])face(small,q,N(n,0,0),{kind:"glass",colour:glass,dirt:.9});F.box(x-.02,x+.02,v0+bar,t,z+.02+(u1-u0)/panes,z+.07+(u1-u0)/panes,{kind:"metal",colour:frame,small:true});}
      if(sill)F.box(u0-.08,u1+.08,v0-.09,v0,w,w+.1,{colour:sill===true?"b9b2a2":sill});
      return {u0,u1,v0,v1,deep};
    };
    // A leaning slab between w0 and w1, its face given by four [u, v] corners from the lower left.
    F.slab=(q,w0,w1,o={})=>{const c=q.map(([u,v])=>[Math.max(0,Math.min(L,u)),v]);face(big,c.map(([u,v])=>P(u,v,w1)),N(0,0,1),{dirt,...o,uv:c});for(const [i,j,n] of [[0,3,-1],[1,2,1]])face(big,[P(...c[i],w0),P(...c[i],w1),P(...c[j],w1),P(...c[j],w0)],N(n,0,0),{dirt,...o,light:.75});};
    // A sloping underside or roof from (v0, w0) to (v1, w1), closed at both ends.
    F.slope=(u0,u1,v0,w0,v1,w1,o={})=>{if(v0===v1&&w0>w1&&v0>3)v0=v1=v0+.02;/* a roof lies on the block's own */const to=o.kind==="glass"&&o.dirt<0?veil:big;face(to,[P(u0,v0,w0),P(u1,v0,w0),P(u1,v1,w1),P(u0,v1,w1)],N(0,(w0-w1)/(Math.abs(v1-v0)||1),1),{dirt,...o,uv:[[u0,v0],[u1,v0],[u1,v1],[u0,v1]]});for(const [u,n] of to===veil?[]:[[u0,-1],[u1,1]])face(big,[P(u,v0,w0),P(u,v1,w1),P(u,v1,w0)],N(n,0,0),{dirt,...o,uv:[[w0,v0],[w1,v1],[w0,v1]]});};
    F.pipe=(points,r=.05,o={})=>pipe(points.map(p=>P(...p)),r,o);
    // Air conditioners: "split" is the outdoor half on brackets, "window" sits in the window with its grille out.
    F.ac=(u,v,{type="split",w=0,wide=.82,colour:c=["d9d8d0","cfcdc2","e2e1da","bdb9ac"][Math.floor(rand()*4)],bracket=true,drip=true}={})=>{
      const o={colour:c,kind:"metal",small:true,dirt:.75};
      if(type==="split"){const h=wide*.70,z0=w+.10,z1=z0+.32;
        F.box(u-wide/2,u+wide/2,v,v+h,z0,z1,{...o,skip:"f"});plane(u-wide/2,u+wide/2,v,v+h,z1,o);
        const r=h*.44,cx=u-wide*.12;plane(cx-r,cx+r,v+h/2-r,v+h/2+r,z1+.006,{...o,kind:"fan",uv:[[-1,-1],[1,-1],[1,1],[-1,1]]});
        if(bracket)for(const x of [u-wide*.32,u+wide*.32]){F.box(x-.02,x+.02,v-.05,v,w,z1+.02,{colour:"55524c",kind:"metal",small:true});pipe([P(x,v-.32,w+.01),P(x,v-.03,z1-.04)],.014,{colour:"55524c",sides:4});}
        if(drip)F.pipe([[u+wide*.42,v+.12,z0+.05],[u+wide*.55,v-.05,w+.05],[u+wide*.55,v-.9-rand()*1.2,w+.03]],.016,{colour:"d8d4c4",sides:4});
      }else{const h=wide*.62,z1=w+.34;F.box(u-wide/2,u+wide/2,v,v+h,w-.12,z1,o);plane(u-wide*.42,u+wide*.42,v+h*.12,v+h*.88,z1+.006,{...o,colour:"8d8b83",kind:"grille",uv:[[0,0],[wide,0],[wide,h],[0,h]]});
        if(drip&&rand()<.6){const x=u+wide*(.2+.2*rand());F.pipe([[x,v,z1-.06],[x+.05,v-.12,w+.05],[x+.05,v-.5-rand()*1.1,w+.03]],.013,{colour:"cfcabb",sides:4});}
        if(bracket)F.box(u-wide/2-.03,u+wide/2+.03,v-.05,v,w,z1,{colour:"6f6a60",kind:"metal",small:true});}
    };
    // A cloth awning on a frame, with a hanging edge. `stripe` paints alternate widths.
    F.awning=(u0,u1,v,{reach=1.3,drop=.5,edge=.24,colour:c="9b2b26",stripe=null,scallop=true,w=.05,arms=true}={})=>{
      const n=Math.max(2,Math.round((u1-u0)/(stripe?.32:.5)));
      for(let i=0;i<n;i++){
        const x0=u0+(u1-u0)*i/n,x1=u0+(u1-u0)*(i+1)/n,o={kind:"cloth",colour:stripe&&i%2?stripe:c,dirt:.7},sag=.03+.03*rand(),low=v-drop;
        const p=[P(x0,v,w),P(x1,v,w),P(x1,low,w+reach),P(x0,low,w+reach)];
        face(big,p,N(0,1,.3),{...o,uv:[[x0,0],[x1,0],[x1,reach],[x0,reach]]});face(big,p,N(0,-1,-.3),{...o,light:1.5,uv:[[x0,0],[x1,0],[x1,reach],[x0,reach]]});
        const e=edge-(scallop&&i%2?.06:0),q=[P(x0,low-e,w+reach+.02),P(x1,low-e+sag*(scallop?1:0),w+reach+.02),P(x1,low,w+reach),P(x0,low,w+reach)];
        face(big,q,N(0,0,1),o);face(big,q,N(0,0,-1),{...o,light:.5});
      }
      for(const x of [u0,u1]){const t=[P(x,v,w),P(x,v-drop,w+reach),P(x,v-drop,w)];if(!arms)face(big,t,null,{kind:"cloth",colour:c});}
      // Folding arms under the cloth, elbow outwards, fixed to the wall above the sign; a bar along the front.
      if(arms){for(const [x,k] of [[u0+.12,1],[u1-.12,-1]])F.pipe([[x,v-.16,w],[x+k*.32,v-drop*.5-.10,w+reach*.52],[x,v-drop-.03,w+reach-.04]],.022,{colour:"8b8a84",sides:4});F.pipe([[u0,v-drop-.01,w+reach-.02],[u1,v-drop-.01,w+reach-.02]],.028,{colour:"a5a39b",sides:5});}
    };
    // A board on the wall: a box with lettering on its face; ground:null leaves the letters alone on the wall. lines as letter() takes them.
    F.sign=(u0,u1,v0,v1,{w=.02,deep=.16,ground="1b1b1a",edge=null,side=null,lines=[],draw=null,glow=0,px=ground?PX:170}={})=>{
      if(ground)F.box(u0,u1,v0,v1,w,w+deep,{colour:side??edge??ground,kind:"metal",skip:"bf",dirt:.4});
      const r=paint(u1-u0,v1-v0,(c,pw,ph)=>{if(ground){c.fillStyle="#"+ground;c.fillRect(-2,-2,pw+4,ph+4);}if(edge){c.strokeStyle="#"+edge;c.lineWidth=Math.max(3,ph*.05);c.strokeRect(c.lineWidth/2,c.lineWidth/2,pw-c.lineWidth,ph-c.lineWidth);}
        draw?.(c,pw,ph);for(const l of lines)letter(c,pw,ph,l);
        // Dust along the bottom, drips from the top edge.
        for(let i=0;ground&&i<26;i++){c.fillStyle=`rgba(40,34,26,${(.02+.05*rand()).toFixed(3)})`;c.fillRect(rand()*pw,rand()<.5?0:ph*.6,2+rand()*pw*.05,ph*(.2+rand()*.5));}},px);
      stick([P(u0,v0,w+deep),P(u1,v0,w+deep),P(u1,v1,w+deep),P(u0,v1,w+deep)],N(0,0,1),r,glow);
    };
    // A sign that stands out from the wall, painted on both sides.
    F.blade=(u,v0,v1,{reach=1.2,from=.25,deep=.14,ground="e9e6de",edge=null,lines=[],draw=null,glow=0}={})=>{
      const z0=from,z1=from+reach;F.box(u-deep/2,u+deep/2,v0,v1,z0,z1,{colour:edge??ground,kind:"metal",skip:"lr",dirt:.4});
      const r=paint(reach,v1-v0,(c,pw,ph)=>{c.fillStyle="#"+ground;c.fillRect(-2,-2,pw+4,ph+4);if(edge){c.strokeStyle="#"+edge;c.lineWidth=Math.max(3,ph*.03);c.strokeRect(2,2,pw-4,ph-4);}draw?.(c,pw,ph);for(const l of lines)letter(c,pw,ph,l);});
      stick([P(u-deep/2,v0,z0),P(u-deep/2,v0,z1),P(u-deep/2,v1,z1),P(u-deep/2,v1,z0)],N(-1,0,0),r,glow);stick([P(u+deep/2,v0,z1),P(u+deep/2,v0,z0),P(u+deep/2,v1,z0),P(u+deep/2,v1,z1)],N(1,0,0),r,glow);
      for(const v of [v0+.12,v1-.12])F.box(u-.02,u+.02,v-.02,v+.02,0,z0,{colour:"4a4843",kind:"metal",small:true});
    };
    // Ground floor opening u0..u1 up to `top`. type: shutter, glass (door and show window) or open.
    F.shop=(u0,u1,{top=2.9,type="glass",frame="3a3835",colour:c="9a9a96",room="cfc4ac",goods=.6,deep=type==="shutter"?.12:.22,inside=2.6,panes=3,sill=.12,lit=.9,floor="6f6a62",half=0,sells=trade}={})=>{
      const hole={u0,u1,v0:.02,v1:top,deep},z=-deep;
      if(type==="shutter"){plane(u0,u1,.02,top,z,{kind:"shutter",colour:c,dirt:.8});F.box(u0,u1,.02,.12,z,z+.05,{kind:"metal",colour:"5a5852"});F.box(u0,u0+.07,.02,top,z,z+.07,{kind:"metal",colour:"6d6a63"});F.box(u1-.07,u1,.02,top,z,z+.07,{kind:"metal",colour:"6d6a63"});return hole;}
      // The room behind the opening, whose own edges the wall makes: floor, ceiling with tubes, side walls, a back wall with shelves.
      const back=z-inside,o={dirt:.1},dim=p=>lit;
      face(big,[P(u0,.02,back),P(u1,.02,back),P(u1,.02,z),P(u0,.02,z)],N(0,1,0),{...o,colour:floor,kind:"room",light:lit*.8});
      face(big,[P(u0,top,back),P(u1,top,back),P(u1,top,z),P(u0,top,z)],N(0,-1,0),{...o,colour:room,kind:"room",light:lit});
      for(const [x,n] of [[u0,1],[u1,-1]])face(big,[P(x,.02,back),P(x,.02,z),P(x,top,z),P(x,top,back)],N(n,0,0),{...o,colour:room,kind:goods?sells:"room",light:lit*.9,dirt:goods,uv:[[0,0],[inside,0],[inside,top],[0,top]]});
      plane(u0,u1,.02,top,back,{...o,colour:room,kind:goods?sells:"room",light:lit,dirt:goods});
      const tubes=Math.max(1,Math.round((u1-u0)/2));for(let i=0;i<tubes;i++){const x=u0+(u1-u0)*(i+.5)/tubes;F.box(x-.05,x+.05,top-.09,top-.04,back+.5,z-.35,{kind:"lamp",colour:"fff4dc",skip:"",small:true});}
      if(!goods&&inside>1.5){ // a place to eat: a counter at the back, menus over it, tables with stools
        const wood=pick(["8a5f3a","6b4a31","a58560"]),f=(a,b,c,d,e,g,o)=>F.box(a,b,c,d,e,g,{kind:"paint",small:true,skip:"",light:lit*.8,...o});
        f(u0+.1,u1-.5,.02,1.05,back+.25,back+.75,{colour:wood});for(let i=0,n=Math.floor((u1-u0-.3)/.62);i<n;i++)f(u0+.2+i*.62,u0+.72+i*.62,top-1.05,top-.45,back+.02,back+.05,{colour:pick(["f0e6cf","d8b46a","2e2a26","e4e0d6"]),kind:"lamp",light:.35});
        for(let u=u0+.35;u<u1-.6;u+=1.25){f(u,u+.65,.70,.75,z-1.15,z-.45,{colour:wood});f(u+.29,u+.36,.02,.7,z-.85,z-.78,{colour:"3a3836"});for(const w of [z-1.45,z-.38])f(u+.15,u+.5,.42,.47,w,w+.3,{colour:pick(["b3402c","3b3a38","c9a56a"])});}}
      if(half)F.box(u0,u1,top-half,top,z,z+.08,{kind:"shutter",colour:c,dirt:.8});
      if(type==="open")return hole;
      plane(u0,u1,sill,top,z,{kind:"glass",colour:"20262a",dirt:-1,uv:[[0,0],[u1-u0,0],[u1-u0,top],[0,top]]});
      F.box(u0,u1,.02,sill,z-.02,z+.06,{colour:frame,kind:"metal"});F.box(u0,u1,top-.07,top,z,z+.06,{colour:frame,kind:"metal"});
      for(let i=0;i<=panes;i++){const x=u0+(u1-u0-.06)*i/panes;F.box(x,x+.06,sill,top,z,z+.06,{colour:frame,kind:"metal"});}
      const x=u0+(u1-u0)*(panes>1?1/panes:.5);F.pipe([[x-.12,.85,z+.1],[x-.12,1.35,z+.1]],.018,{colour:"c9c9c4",sides:5});
      return hole;
    };
    // The narrow stair door between two shops, with a barred gate.
    F.gate=(u0,u1,{top=2.5,colour:c="4b4a48",bars=6,behind="2c2a27",deep=.35}={})=>{
      const z=-deep;plane(u0,u1,.02,top,z,{kind:"room",colour:behind,dirt:.2,light:.6});
      for(let i=0;bars&&i<=bars;i++){const x=u0+.03+(u1-u0-.06)*i/bars;F.box(x-.011,x+.011,.05,top-.05,z+.12,z+.15,{kind:"metal",colour:c,small:true});}
      if(bars)for(const v of [.05,.95,1.12,top-.09])F.box(u0,u1,v,v+.05,z+.115,z+.155,{kind:"metal",colour:c});if(bars)F.box(u0,u1,.95,1.17,z+.12,z+.15,{kind:"metal",colour:c});
      else{F.box(u0+.04,u1-.04,.05,top-.05,z+.02,z+.06,{kind:"metal",colour:behind});for(const x of [u0,(u0+u1)/2-.03,u1-.06])F.box(x,x+.06,.02,top,z+.05,z+.1,{kind:"metal",colour:c});F.box(u0,u1,top-.07,top,z+.05,z+.1,{kind:"metal",colour:c});}
      return {u0,u1,v0:.02,v1:top,deep};
    };
    // Loose sheets, menus and red paper on a wall: little coloured rectangles without readable text.
    F.papers=(list,w=.012)=>{for(const [u0,u1,v0,v1,c,lines=6] of list){const r=paint(u1-u0,v1-v0,(x,pw,ph)=>{x.fillStyle="#"+c;x.fillRect(-2,-2,pw+4,ph+4);const dark=parseInt(c.slice(0,2),16)<110;x.fillStyle=dark?"rgba(230,220,190,.55)":"rgba(40,30,25,.5)";for(let i=0;i<lines;i++)x.fillRect(pw*.12,ph*(.1+.8*i/lines),pw*(.35+.4*rand()),Math.max(1,ph*.28/lines));},56);stick([P(u0,v0,w),P(u1,v0,w),P(u1,v1,w),P(u0,v1,w)],N(0,0,1),r,0);}};
    // Small sheets stuck up at random inside an area: menus, notices, a photograph of a dish.
    F.notices=(u0,u1,v0,v1,n,w=.012)=>{const made=[];for(let i=0;i<n*6&&made.length<n;i++){const a=.2+.16*rand(),b=a*(rand()<.7?1.4:.72),x=u0+rand()*Math.max(0,u1-u0-a),y=v0+rand()*Math.max(0,v1-v0-b);if(made.some(m=>x<m[1]+.03&&x+a>m[0]-.03&&y<m[3]+.03&&y+b>m[2]-.03))continue;made.push([x,x+a,y,y+b]);
      const c=pick(["f3f0e8","efe9da","f0d9a0","cfe3df","d9482e","f3f0e8","2f8f86"]),r=paint(a,b,(t,pw,ph)=>{t.fillStyle="#"+c;t.fillRect(-2,-2,pw+4,ph+4);const dish=rand()<.4,ink=/^(d9|2f)/.test(c)?"rgba(255,245,225,.8)":"rgba(45,38,34,.62)";t.fillStyle=pick(["#b5322a","#33302c","#2f5f8a"]);t.fillRect(pw*.15,ph*.08,pw*.7,ph*.08);
        if(dish){t.fillStyle="#7a3f24";t.beginPath();t.ellipse(pw*.5,ph*.42,pw*.36,ph*.19,0,0,7);t.fill();t.fillStyle="#d99a45";t.beginPath();t.ellipse(pw*.45,ph*.40,pw*.2,ph*.10,0,0,7);t.fill();}
        t.fillStyle=ink;for(let k=dish?6:2;k<9;k++)t.fillRect(pw*.12,ph*(.05+.1*k),pw*(.4+.36*rand()),Math.max(1,ph*.025));},130);stick([P(x,y,w),P(x+a,y,w),P(x+a,y+b,w),P(x,y+b,w)],N(0,0,1),r,0);}};
    // Leaves in a trough or on a rack: small blades at every angle round a line.
    F.leaves=(u0,u1,v,w,{high=.5,wide=.35,n=Math.round((u1-u0)*42),tones=["41602c","577a35","6e8a40","35502a","7d8a45"],size=1}={})=>{for(let i=0;i<n;i++){const u=u0+rand()*(u1-u0),y=v+rand()*rand()*high,z=w+(rand()-.5)*wide,a=rand()*6.3,l=(.07+.1*rand())*size,t=(rand()-.3)*1.2,p=(x,k)=>P(u+Math.cos(a)*x*l-Math.sin(a)*k*l*.4,y+t*x*l+.03,z+Math.sin(a)*x*l*.9+Math.cos(a)*k*l*.4);
      const tone=pick(tones);for(const s of [1,-1])face(small,[p(-1,0),p(0,-1),p(1,0),p(0,1)],N(0,s,.2*s),{colour:tone,kind:"plaster",dirt:0,light:s>0?1:.55});}};
    // Plastic tubs in a stack, rim over rim.
    F.tubs=(u,w,n,c,r=.17)=>{for(let i=0;i<n;i++){const y=.02+i*.17;pipe([P(u,y,w),P(u,y+.16,w)],[r*.86,r],{colour:c,sides:10,kind:"paint",dirt:.4});pipe([P(u,y+.15,w),P(u,y+.18,w)],r*1.07,{colour:c,sides:10,kind:"paint",dirt:.4,cap:i===n-1});}};
    F.patch=(u0,u1,v0,v1,c,{w=.012,mark=rand()}={})=>plane(u0,u1,v0,v1,w,{kind:"patch",colour:c,mark,uv:[[0,0],[u1-u0,0],[u1-u0,v1-v0],[0,v1-v0]],dirt:0});
    // The dark foot of a wall on the pavement, and anything that stands close to it.
    F.foot=(reach=1.1)=>face(veil,[P(0,.022,0),P(L,.022,0),P(L,.022,reach),P(0,.022,reach)],[0,1,0],{kind:"shade",colour:"000000",uv:[[0,1],[1,1],[1,0],[0,0]]});
    return F;
  }
  function stick(p,n,[u0,v0,u1,v1],glow){
    const c=cross(p[0],p[1],p[2]),turned=c[0]*n[0]+c[1]*n[1]+c[2]*n[2]<0,first=signs.pos.length/3;
    p.forEach((q,i)=>{signs.pos.push(...q);signs.nor.push(...n);signs.uv.push(...[[u0,v0],[u1,v0],[u1,v1],[u0,v1]][i]);signs.glow.push(canyon(q[1]),glow);});
    signs.index.push(...(turned?[0,2,1,0,3,2]:[0,1,2,0,2,3]).map(i=>first+i));
  }
  function pipe(points,r,{colour:c="7c7a74",sides=6,kind="paint",dirt=.6,to,cap=false}={}){to??=small;
    for(let i=0;i+1<points.length;i++){
      const a=points[i],b=points[i+1],d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d)||1,k=d.map(v=>v/l),up=Math.abs(k[1])>.9?[1,0,0]:[0,1,0];
      const p=[k[1]*up[2]-k[2]*up[1],k[2]*up[0]-k[0]*up[2],k[0]*up[1]-k[1]*up[0]],m=Math.hypot(...p),e=p.map(v=>v/m),f=[k[1]*e[2]-k[2]*e[1],k[2]*e[0]-k[0]*e[2],k[0]*e[1]-k[1]*e[0]];
      const first=to.pos.length/3,tone=linear(c),mark=.5,[r0,r1]=Array.isArray(r)?r:[r,r];
      for(const [q,rr,v] of [[a,r0,0],[b,r1,l]])for(let j=0;j<=sides;j++){const t=j/sides*Math.PI*2,n=e.map((v,x)=>v*Math.cos(t)+f[x]*Math.sin(t));to.pos.push(...q.map((v,x)=>v+n[x]*rr));to.nor.push(...n);to.col.push(...tone);to.info.push(KIND[kind],canyon(q[1]),dirt,mark);to.uv.push(j/sides,v);}
      for(let j=0;j<sides;j++){const g=first+j,h=g+sides+1;to.index.push(g,h+1,h,g,g+1,h+1);}
      if(cap){const n=k,g=to.pos.length/3;to.pos.push(...b);to.nor.push(...n);to.col.push(...tone);to.info.push(KIND[kind],canyon(b[1]),dirt,mark);to.uv.push(0,0);for(let j=0;j<=sides;j++){const t=j/sides*Math.PI*2;to.pos.push(...b.map((v,x)=>v+(e[x]*Math.cos(t)+f[x]*Math.sin(t))*r1));to.nor.push(...n);to.col.push(...tone);to.info.push(KIND[kind],canyon(b[1]),dirt,mark);to.uv.push(0,0);}for(let j=0;j<sides;j++)to.index.push(g,g+j+1,g+j+2);}
    }
  }

  // ---- What stands in the street. Places in street metres; `turn` faces a thing along the street (0 = +s). ----
  const S={};
  const at=(s,d,turn=0)=>{const c=Math.cos(turn),n=Math.sin(turn),f=front(s+.5*n,d-.5*c,s-.5*n,d+.5*c);return f;};   // a one-metre frame whose w looks along `turn`
  const upright=(s,d,h,r,c,o={})=>{const [x,z]=street(s,d);pipe([[x,0,z],[x,h,z]],r,{colour:c,sides:10,...o});};
  const blot=(s,d,r)=>{const [x,z]=street(s,d);face(veil,[[x-r,.024,z-r],[x+r,.024,z-r],[x+r,.024,z+r],[x-r,.024,z+r]],[0,1,0],{kind:"shade",colour:"000000",uv:[[-1,-1],[1,-1],[1,1],[-1,1]],dirt:1});};
  S.lamp=(s,d,turn,{h=8.5,reach=1.8,tag=null}={})=>{const [x,z]=street(s,d),f=at(s,d,turn);upright(s,d,1.5,.125,"8d9192",{to:big});pipe([[x,1.5,z],[x,h,z]],[.09,.06],{colour:"8d9192",sides:10,to:big});
    pipe([f.P(.5,h,0),f.P(.5,h+.28,reach)],.035,{colour:"8d9192"});f.box(.37,.63,h+.2,h+.32,reach-.1,reach+.65,{colour:"b9bcba",kind:"metal",skip:"",small:true});if(tag)f.papers([[.44,.56,1.7,2.2,"e9e9e4",5]],.12);blot(s,d,.4);};
  S.post=(s,d,h=2.6,c="7f8486")=>{upright(s,d,h,.038,c,{cap:true});blot(s,d,.18);};
  // A plate on its own post: draw paints it, w by h metres, its foot at v.
  S.plate=(s,d,turn,{v=2.1,w=.45,h=.45,draw,post=true,round=false,back="8b8f90"}={})=>{if(post)S.post(s,d,v+h+.05);const f=at(s,d,turn);if(round){for(const [a,b] of [[.03,.055],[.055,.03]])pipe([f.P(.5,v+h/2,a),f.P(.5,v+h/2,b)],w/2,{colour:back,kind:"metal",sides:20,cap:true});if(!draw)return;}const r=paint(w,h,draw,150);stick([f.P(.5-w/2,v,.06),f.P(.5+w/2,v,.06),f.P(.5+w/2,v+h,.06),f.P(.5-w/2,v+h,.06)],f.N(0,0,1),r,0);
    if(!round)f.plane(.5-w/2,.5+w/2,v,v+h,.05,{colour:back,kind:"metal",small:true});if(!round)face(small,[f.P(.5-w/2,v,.05),f.P(.5+w/2,v,.05),f.P(.5+w/2,v+h,.05),f.P(.5-w/2,v+h,.05)],f.N(0,0,-1),{colour:back,kind:"metal"});};
  S.parking=(s,d,turn)=>S.plate(s,d,turn,{v:2.1,w:.42,h:.95,draw:(c,w,h)=>{c.fillStyle="#1d5fae";c.fillRect(0,0,w,h*.5);c.strokeStyle="#fff";c.lineWidth=2;c.strokeRect(3,3,w-6,h*.5-6);letter(c,w,h,["P",.5,.265,.38,"#fff",{latin:true}]);c.fillStyle="#e2ae1f";c.fillRect(0,h*.52,w,h*.48);c.fillStyle="#2b261b";for(let i=0;i<6;i++)c.fillRect(w*.1,h*(.57+.065*i),w*(.5+.3*((i*37)%10)/10),h*.022);}});
  S.oneway=(s,d,turn)=>S.plate(s,d,turn,{v:2.1,w:.34,h:.75,draw:(c,w,h)=>{c.fillStyle="#1d5fae";c.fillRect(0,0,w,h);c.fillStyle="#fff";c.fillRect(w*.42,h*.35,w*.16,h*.5);c.beginPath();c.moveTo(w*.5,h*.1);c.lineTo(w*.82,h*.42);c.lineTo(w*.18,h*.42);c.fill();}});
  // The street name plate: white, black letters, a pointed end; the numbers of the houses on either side.
  S.name=(s,d,turn,[english,chinese,left,right])=>{for(const k of [0,1]){const l=k?right:left,r=k?left:right;S.plate(s,d,turn+k*Math.PI,{v:2.3,w:1.25,h:.42,post:!k,draw:(c,w,h)=>{c.fillStyle="#15171a";c.fillRect(0,0,w,h);c.fillStyle="#f1f1ec";c.beginPath();for(const [x,y] of [[.02,.5],[.10,.05],[.90,.05],[.98,.5],[.90,.95],[.10,.95]])c.lineTo(w*x,h*y);c.fill();letter(c,w,h,[english,.5,.29,.32,"#15171a",{latin:true,weight:600}]);letter(c,w,h,[chinese,.5,.70,.38,"#15171a",{weight:600,gap:.13}]);letter(c,w,h,[l,.16,.72,.22,"#15171a",{latin:true,weight:600}]);letter(c,w,h,[r,.84,.72,.22,"#15171a",{latin:true,weight:600}]);}});}};
  // The orange litter bin of the Food and Environmental Hygiene Department (2018-08, 2019-03): a round drum with a
  // domed top, a steel ashtray let into it, one mouth with a black rubber edge, a raised ring at the foot. `turn` is
  // where the mouth looks; notices go under it and, at `side` radians round, on the flank.
  S.bin=(s,d,turn,{colour:c="dc5520",side=null}={})=>{
    const f=at(s,d,turn),on=(a,v,r)=>f.P(.5+r*Math.sin(a),v,r*Math.cos(a)),R=.236,profile=[[.01,.19],[.03,.212],[.15,.216],[.165,.246],[.215,.246],[.235,R],[.70,R],[.80,.231],[.87,.215],[.925,.184],[.958,.142]];
    const turned=(list,tone,kind)=>{const n=20,first=small.pos.length/3,rgb=linear(tone),mark=rand();for(const [i,[y,r]] of list.entries()){const p=list[Math.max(0,i-1)],q=list[Math.min(list.length-1,i+1)],up=p[1]-q[1],out=q[0]-p[0],l=Math.hypot(up,out)||1;for(let k=0;k<=n;k++){const a=k/n*Math.PI*2;small.pos.push(...on(a,y,r));small.nor.push(...f.N(Math.sin(a)*out/l,up/l,Math.cos(a)*out/l));small.col.push(...rgb);small.info.push(KIND[kind],canyon(y),.55,mark);small.uv.push(a*r,y);}}
      for(let i=0;i+1<list.length;i++)for(let k=0;k<n;k++){const a=first+i*(n+1)+k,b=a+n+1;small.index.push(a,a+1,b+1,a,b+1,b);}};
    turned(profile,c,"paint");turned([[.956,.144],[.968,.136],[.968,.118]],"a3a6a5","metal");turned([[.968,.118],[.930,.108],[.926,.001]],"4d4b47","metal");
    // The mouth: a dark opening bent round the drum, and its edge.
    const wide=.80,low=.50,high=.70,steps=6,cut=.045,edge=[];
    for(let k=0;k<steps;k++){const a=-wide+2*wide*k/steps,b=a+2*wide/steps;face(small,[on(a,low+(k?0:cut*.4),R+.004),on(b,low+(k<steps-1?0:cut*.4),R+.004),on(b,high-(k<steps-1?0:cut*.4),R+.004),on(a,high-(k?0:cut*.4),R+.004)],f.N(Math.sin((a+b)/2),0,Math.cos((a+b)/2)),{colour:"0c0b0a",kind:"rubber",light:.35,dirt:0});}
    for(const [a0,v0,t0] of [[wide-cut/R,high-cut,0],[-wide+cut/R,high-cut,1],[-wide+cut/R,low+cut,2],[wide-cut/R,low+cut,3]])for(let k=0;k<=3;k++){const t=(t0+k/3)*Math.PI/2;edge.push([a0+Math.cos(t)*cut/R,v0+Math.sin(t)*cut]);}
    const ring=[];edge.concat([edge[0]]).forEach(([a,v],i,all)=>{if(i){const [p,q]=all[i-1],n=Math.ceil(Math.abs(a-p)/.25)||1;for(let k=1;k<n;k++)ring.push([p+(a-p)*k/n,q+(v-q)*k/n]);}ring.push([a,v]);});
    pipe(ring.map(([a,v])=>on(a,v,R+.006)),.011,{colour:"161514",sides:5,kind:"rubber",dirt:.2});
    // The department's green notice against dumping beside the bin; its small print is left as lines.
    const notice=(a,v0,v1,half)=>{const r=paint(half*2*R,v1-v0,(x,w,h)=>{x.fillStyle="#a9b92f";x.fillRect(0,0,w,h);x.fillStyle="#f4f3ec";x.beginPath();x.ellipse(w*.52,h*.40,w*.40,h*.30,0,0,7);x.fill();x.fillStyle="#4a4650";for(let i=0;i<5;i++)x.fillRect(w*(.25+.04*(i%2)),h*(.22+.085*i),w*(.52-.07*(i%3)),h*.035);x.fillStyle="#e06a2a";x.fillRect(w*.12,h*.76,w*.18,h*.17);x.fillRect(w*.55,h*.8,w*.3,h*.12);},190),n=4;
      for(let k=0;k<n;k++){const p=a-half+2*half*k/n,q=p+2*half/n;stick([on(p,v0,R+.004),on(q,v0,R+.004),on(q,v1,R+.004),on(p,v1,R+.004)],f.N(Math.sin((p+q)/2),0,Math.cos((p+q)/2)),[r[0]+(r[2]-r[0])*k/n,r[1],r[0]+(r[2]-r[0])*(k+1)/n,r[3]],0);}};
    notice(0,.27,.45,.42);if(side!==null)notice(side,.30,.56,.5);blot(s,d,.5);};
  // A signal head on a post that is there already: black, square, every lamp under its own hood and one of them lit. For drivers red, amber and
  // green; with `man` the standing red and the walking green figure (2022-10-26, 2023-01-11, 2025-08-01). `lit`: which one burns.
  S.signal=(s,d,turn,{v=2.35,man=false,lit=man?"green":"red"}={})=>{const F=at(s,d,turn),black={colour:"17191a",kind:"paint",skip:"",dirt:.2},names=man?["red","green"]:["red","amber","green"],half=man?.17:.15,step=man?.33:.31;
    F.box(.5-half,.5+half,v,v+step*names.length+.02,.06,.22,black);
    names.forEach((name,i)=>{const y=v+step*(names.length-i-.5)+.01,on=name===lit,glow={red:"ff3420",amber:"ffb02a",green:"2ff0a0"}[name],o={colour:glow,kind:"lamp",sides:4},r=man?.125:.105;
      for(const [a,b] of [[.5-half,.5-half+.015],[.5+half-.015,.5+half]])F.box(a,b,y-.02,y+.14,.22,.38,black);F.box(.5-half,.5+half,y+.13,y+.145,.22,.42,black);
      if(!man){F.pipe([[.5,y,.215],[.5,y,.23]],r,{colour:on?glow:{red:"2e1512",amber:"2e2413",green:"11261f"}[name],sides:16,cap:true,kind:on?"lamp":"paint"});return;}
      F.pipe([[.5,y,.215],[.5,y,.226]],r,{colour:"0d0f10",sides:16,cap:true,kind:"paint"});const c=on?o:{colour:"2c3030",kind:"paint",sides:4},w=.232;
      F.pipe([[.5,y+.075,w],[.5,y+.075,w+.004]],.019,{...c,sides:8,cap:true});F.pipe([[.5,y+.05,w],[.5,y-.01,w]],.021,c);
      for(const k of [1,-1]){F.pipe(name==="red"?[[.5+k*.026,y+.045,w],[.5+k*.034,y-.015,w]]:[[.5+k*.015,y+.045,w],[.5+k*.05,y+.005,w]],.0085,c);F.pipe(name==="red"?[[.5+k*.012,y-.005,w],[.5+k*.013,y-.095,w]]:[[.5+k*.006,y-.005,w],[.5+k*.042,y-.095,w]],.0115,c);}});};
  S.bollard=(s,d,h=.95,c="a9adac")=>{upright(s,d,h,.065,c,{cap:true});blot(s,d,.22);};
  S.cone=(s,d)=>{const [x,z]=street(s,d);for(const [a,b,r0,r1,c] of [[.04,.28,.15,.11,"d2401f"],[.28,.46,.11,.075,"e9e6de"],[.46,.74,.075,.03,"d2401f"]])pipe([[x,a,z],[x,b,z]],[r0,r1],{colour:c,sides:12,kind:"paint"});at(s,d).box(.31,.69,0,.045,-.19,.19,{colour:"2b2a28",small:true,skip:"u"});blot(s,d,.3);};
  S.rail=(points,h=1.05)=>{const p=points.map(q=>street(...q));for(const y of [h,.55,.18])pipe(p.map(([x,z])=>[x,y,z]),y===h?.028:.018,{colour:"a7aaa8"});for(const [x,z] of p)pipe([[x,0,z],[x,h,z]],.028,{colour:"a7aaa8"});};
  S.crate=(s,d,turn,w,h,deep,c,kind="paint")=>{at(s,d,turn).box(.5-w/2,.5+w/2,.02,h,-deep/2,deep/2,{colour:c,kind,small:true,skip:"u",dirt:.6});blot(s,d,Math.max(w,deep)*.8);};
  // A folded hand trolley, leaning up against a post.
  S.trolley=(s,d,turn,h=1.15)=>{const f=at(s,d,turn),o={colour:"4c4a48",sides:5};for(const x of [.25,.75])f.pipe([[x,.05,.32],[x,h,.10]],.018,o);for(const k of [.1,.3,.5,.7,.9,1])f.pipe([[.25,.05+(h-.05)*k,.32-.22*k],[.75,.05+(h-.05)*k,.32-.22*k]],.013,o);for(const x of [.3,.7])f.box(x-.03,x+.03,.10,.26,.26,.42,{colour:"2c4e86",small:true,skip:"",kind:"paint"});};
  S.board=(s,d,turn,draw,{w=.6,h=1.1}={})=>{const f=at(s,d,turn),r=paint(w,h,draw,70);stick([f.P(.5-w/2,.06,.18),f.P(.5+w/2,.06,.18),f.P(.5+w/2,h,.02),f.P(.5-w/2,h,.02)],f.N(0,0,1),r,0);face(small,[f.P(.5-w/2,.06,.17),f.P(.5+w/2,.06,.17),f.P(.5+w/2,h,.01),f.P(.5-w/2,h,.01)],f.N(0,0,-1),{colour:"8b7a5c"});blot(s,d,.4);};
  // Marks on the ground, all in street metres: a line, a filled shape, an iron cover.
  const ground=(p,c,o={})=>face(VEIL.has(o.kind)?veil:big,p.map(([s,d])=>{const [x,z]=street(s,d);return [x,o.y??.014,z];}),[0,1,0],{kind:"mark",colour:c,dirt:1,...o,uv:p});
  S.line=(s0,d0,s1,d1,c="d9d7cf",wide=.1)=>{const l=Math.hypot(s1-s0,d1-d0),n=[-(d1-d0)/l*wide/2,(s1-s0)/l*wide/2];ground([[s0+n[0],d0+n[1]],[s1+n[0],d1+n[1]],[s1-n[0],d1-n[1]],[s0-n[0],d0-n[1]]],c,{y:.032});};
  S.area=ground;
  // A face at any slope, its corners [s, d, height]: ramps and raised pavements.
  S.tilt=(q,o={},want=[0,1,0])=>face(o.kind==="glass"&&o.dirt<0?veil:o.small?small:big,q.map(([s,d,y])=>{const [x,z]=street(s,d);return [x,y,z];}),want,{dirt:.5,uv:q.map(([s,d])=>[d,s]),...o});
  S.cover=(s,d,w=.6,l=.6)=>ground([[s-l/2,d-w/2],[s+l/2,d-w/2],[s+l/2,d+w/2],[s-l/2,d+w/2]],"4a4744",{kind:"grille",y:.018});
  S.mark=(s,d,turn,w,l,draw,c)=>{const f=at(s,d,turn),r=paint(w,l,draw,60),p=(u,k)=>{const q=f.P(.5+u,0,k);return [q[0],.021,q[2]];};stick([p(-w/2,l/2),p(w/2,l/2),p(w/2,-l/2),p(-w/2,-l/2)],[0,1,0],r,0);};
  // The kerbs as measured (tools/ground.mjs): `odd` and `even` are k metres in from either kerb, `mid` the middle of the road.
  const kerbs=window.HK_GROUND_DATA[id].kerbs,kerb=(s,side)=>{const n=kerbs.findIndex(k=>k[0]>=s),i=n<0?kerbs.length-1:Math.max(1,n),a=kerbs[i-1],b=kerbs[i],t=Math.min(1,Math.max(0,(s-a[0])/(b[0]-a[0])));return a[side]*(1-t)+b[side]*t;};
  const odd=(s,k=0)=>kerb(s,1)+k,even=(s,k=0)=>kerb(s,2)-k,mid=s=>(odd(s)+even(s))/2,stands=root.userData.stands=[];
  // What stands in the street is placed by its side, how far along, and how far in from the kerb: it cannot be put on
  // the carriageway. Where each thing went is kept for tools/street.mjs.
  const spot=(kind,side,s,k)=>{if(side!=="odd"&&side!=="even"||!(k>=.3))throw new Error(`${id}: ${kind} at ${s}: a side, and .3 m or more in from the kerb`);const d=(side==="odd"?odd:even)(s,k);stands.push([kind,s,d]);return [s,d];},open={...S};
  for(const kind of ["lamp","post","plate","parking","oneway","name","bin","bollard","cone","crate","trolley","board"])open[kind]=(side,s,k,...o)=>S[kind](...spot(kind,side,s,k),...o);
  // Where a mast of height h can stand near [x, z] in the area's own metres: it moves along [tx, tz] until no footbridge of the
  // area is over it. Lamps, tram poles and signs that reach higher than a deck ask here first.
  const spans=(window.HK_WALKWAYS?.[id]?.bridges??[]).flatMap(b=>b.line.slice(1).map((q,i)=>[b.line[i],q,b.half+.6]));
  const covered=(x,z,h)=>spans.some(([a,b,r])=>{const vx=b[0]-a[0],vz=b[2]-a[2],t=Math.min(1,Math.max(0,((x-a[0])*vx+(z-a[2])*vz)/(vx*vx+vz*vz||1)));return a[1]+(b[1]-a[1])*t<h+1&&Math.hypot(x-a[0]-vx*t,z-a[2]-vz*t)<r;});
  open.mast=([x,z],[tx,tz],h)=>{for(let k=0;k<40;k++)for(const s of k?[k*.5,-k*.5]:[0])if(!covered(x+tx*s,z+tz*s,h))return [x+tx*s,z+tz*s];throw new Error(`${id}: no place free of footbridges for a mast near ${x}, ${z}`);};
  // What an area of several streets places by its own coordinates says so here, and is checked the same way.
  open.stood=(kind,s,d)=>{stands.push([kind,s,d]);};
  open.rail=(side,points,...o)=>S.rail(points.map(([s,k])=>spot("rail",side,s,k)),...o);
  make({front,street:open,odd,even,mid,letter,rand,pipe});
  // Signs of the ordinary buildings, as photographs have them (tools/blocks.mjs); a wall drawn above has its own.
  const place=(x,z)=>{const a=x/10-origin[0],b=z/10-origin[1];return [a*along[0]+b*along[1],a*along[1]-b*along[0]];},{cuts=[]}=window.HK_STREET_FRONTS[id];
  for(const [x0,z0,x1,z1,share,low,high,wide,text,ink,ground,out] of window.HK_STREET_SIGNS?.[id]??[]){
    const a=place(x0,z0),b=place(x1,z1),same=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])<.3;
    if(cuts.some(([s,d,t,e])=>same(a,[s,d])&&same(b,[t,e])||same(b,[s,d])&&same(a,[t,e])))continue;
    const F=front(...a,...b),w=Math.min(wide,F.L*.96),h=high-low,u=Math.min(F.L-w/2-.05,Math.max(w/2+.05,share*F.L)),han=(text.match(/[\u3400-\u9fff]+/g)??[]).join(""),latin=text.replace(/[\u3400-\u9fff]+/g," ").replace(/\s+/g," ").trim();
    let lines;
    if(h>1.3*w){ // one letter under the other
      const n=[...(han||latin.replace(/ /g,""))],size=Math.min(.94/(n.length*1.12),.8*w/h);lines=[[n.join(""),.5,.5-(n.length-1)*.56*size,size,"#"+ink,{up:true}]];
    }else lines=han&&latin?[[han,.5,.37,.48,"#"+ink],[latin,.5,.78,.24,"#"+ink,{latin:true}]]:[[han||latin,.5,.52,.6,"#"+ink,{latin:!han,fit:.9}]];
    if(out)F.blade(u,low,high,{reach:w,ground,lines});else F.sign(u-w/2,u+w/2,low,high,{ground,lines,deep:.14});
  }

  // ---- One surface shader for every solid part: what it does depends on the kind, always in metres. ----
  const surface=soft=>{const m=new T.MeshStandardMaterial({color:"#ffffff",roughness:.85,metalness:0,polygonOffset:true,polygonOffsetFactor:soft?-2:-1,polygonOffsetUnits:soft?-2:-1,transparent:soft,depthWrite:!soft});
  m.customProgramCacheKey=()=>"hk-fronts-"+soft;
  m.onBeforeCompile=s=>{
    s.uniforms.hkEye={value:eye};s.uniforms.hkIn=shown;
    s.vertexShader="attribute vec3 tint;attribute vec4 info;attribute vec2 place;varying vec3 vTint;varying vec4 vInfo;varying vec2 vPlace;varying vec3 vWorld;varying vec3 vOut;varying float vHigh;\n"+s.vertexShader.replace("#include <project_vertex>","vTint=tint*tint;vInfo=info;vPlace=place;vOut=normal;vHigh=position.y;vWorld=(modelMatrix*vec4(position,1.)).xyz;\n#include <project_vertex>");
    s.fragmentShader=`varying vec3 vTint;varying vec4 vInfo;varying vec2 vPlace;varying vec3 vWorld;varying vec3 vOut;varying float vHigh;uniform vec3 hkEye;uniform float hkIn;
      float h1(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
      float n3(vec2 p){return .5*n1(p)+.3*n1(p*2.7+9.)+.2*n1(p*6.1+31.);}
      float line(float x,float w,float a){float d=abs(fract(x+.5)-.5);return (1.-smoothstep(w,w+a,d))*smoothstep(.7,.2,a);}
      vec3 hkGlow;float hkGloss,hkAlpha;
      vec3 around(vec3 r){float t=atan(r.z,r.x)*7.,l=.25+.45*h1(vec2(floor(t),3.)),k=smoothstep(l+.04,l-.04,r.y);vec3 sky=mix(vec3(.55,.61,.64),vec3(.26,.38,.50),smoothstep(0.,.8,r.y));
        vec3 wall=mix(vec3(.17,.165,.155),vec3(.30,.285,.25),h1(vec2(floor(t),5.)))*(.7+.3*step(.42,fract(r.y*17.)));return mix(sky,wall*(.55+.6*max(0.,r.y)),k);}
      vec3 surface(out float rough){
        float k=vInfo.x,lit=vInfo.y,dirt=vInfo.z,seed=vInfo.w;vec2 p=vPlace;vec3 c=vTint;rough=.88;hkGlow=vec3(0.);hkGloss=0.;hkAlpha=1.;
        vec2 px2=fwidth(p);float px=max(px2.x,px2.y),near=smoothstep(.03,.004,px);vec2 g=p+seed*17.;
        float broad=n3(g*vec2(.35,.22)),fine=n3(g*3.1),run=n1(vec2(g.x*4.6,g.y*.17))*n1(vec2(g.x*1.3,g.y*.09+3.)),low=smoothstep(1.6,0.,vHigh);
        vec3 ray=normalize(vWorld-hkEye),refl=reflect(ray,vOut);float fres=pow(1.-max(.05,abs(dot(ray,vOut))),4.);
        if(k<.5){ // plaster: broad fading, runs under every ledge, hairlines, lost flakes, a dirty foot
          c*=.80+.26*broad+.12*fine;c*=1.+near*.10*(h1(floor(p*140.))-.5);c*=1.-dirt*(.40*smoothstep(.16,.6,run)+.34*low*fine);
          float crack=abs(n1(g*vec2(.9,.6)+n1(g*2.3)*.5)-.5);c*=1.-.35*near*(1.-smoothstep(.002,.008,crack))*smoothstep(.45,.7,n1(g*.3+7.));
          float gone=smoothstep(.80,.815,n3(g*vec2(.9,1.1)+40.)+.10*dirt*low);c=mix(c,vec3(.36,.34,.31)*(.7+.5*fine),gone*dirt);}
        else if(k<1.5){rough=.5;c*=.88+.16*broad;c*=1.-dirt*(.35*smoothstep(.2,.55,run)+.18*fine*low);c=mix(c,vec3(.23,.12,.065),dirt*.5*smoothstep(.70,.80,n3(g*2.3+11.)));}
        else if(k<2.5){vec2 q=p/vec2(.098,.048);q.x+=.5*mod(floor(q.y),2.);float j=max(line(q.x,.03,fwidth(q.x)),line(q.y,.05,fwidth(q.y))),cell=max(px2.x/.098,px2.y/.048);c*=mix(1.,.82+.36*h1(floor(q)),(near+.25)*smoothstep(1.1,.35,cell))*(.82+.28*broad);c=mix(c,vec3(.25,.24,.22),mix(.15,j,smoothstep(.9,.3,cell))*.6);c*=1.-dirt*.45*smoothstep(.12,.5,run);rough=.42;hkGloss=.05+.3*fres;}
        else if(k<3.5){rough=.95;c*=.80+.24*n3(g*vec2(1.2,.7))+.10*fine;c*=1.-dirt*.38*smoothstep(.45,.8,n3(g*vec2(.9,1.6)+5.));c*=1.+.05*sin(p.x*9.+3.*n1(p*1.5));}
        else if(k<4.5){float y=p.y/.078,f=fract(y),a=fwidth(y);c*=mix(1.,.62+.62*smoothstep(0.,.35,f)*(1.-smoothstep(.72,1.,f)),smoothstep(.8,.2,a));c*=.82+.22*broad;c*=1.-dirt*(.42*smoothstep(.2,.55,run)+.30*low*fine);c=mix(c,vec3(.24,.14,.09),.45*dirt*smoothstep(.66,.8,n3(g*vec2(1.6,2.2))));rough=.55;}
        else if(k<5.5){ // glass: a dim room, and what stands across the street
          float clear=step(vInfo.z,-.5);vec3 r=normalize(refl+vec3(h1(vec2(floor(seed*99.),1.))-.5,0.,h1(vec2(floor(seed*99.),2.))-.5)*.06);
          float who=h1(vec2(floor(seed*991.),4.));vec3 room=c*(.5+1.1*who)*mix(1.,.45,smoothstep(.2,1.4,p.y));room+=vec3(.42,.34,.20)*step(.94,who)*.22;
          rough=.1;hkGloss=1.;if(clear>.5){ // a shop window: seen through, so only the reflection is drawn
            float pane=step(vInfo.z,-1.5);hkAlpha=clamp(.13+.27*pane+.75*fres+.08*n1(p*2.),0.,.9);return mix(around(r),c*(.7+.5*lit),pane*.45);}
          return mix(room,around(r),clamp(.20+.8*fres,0.,.85))*(.55+.45*lit)*(1.-.2*n3(p*3.));}
        else if(k<6.5){float d=length(p),t=atan(p.y,p.x);if(d>1.)discard;float a=fwidth(d);float ring=line(d*8.,.16,a*8.),blade=.35+.3*smoothstep(-.2,.6,sin(t*3.+d*2.4));c=mix(vec3(.035)*blade*2.,c*.75,max(ring,step(d,.17)));c=mix(c,vTint*.8,smoothstep(.92,.95,d));c*=.8;}
        else if(k<7.5){vec2 q=p/vec2(.055,.03);float a=max(fwidth(q.x),fwidth(q.y));c*=mix(.62,mix(.28,1.,max(step(.62,fract(q.y)),step(.86,fract(q.x)))),smoothstep(.9,.25,a));c*=.8+.3*fine;rough=.6;}
        else if(k<8.5){ // shelves of small things; dirt is how full they are
          // Bays of .9 m, each shelf of a bay with one sort of thing: cartons, jars, packets, bundles, or left half empty.
          float bay=floor(p.x/.9+seed*5.),sh=p.y/(.36+.10*h1(vec2(bay,seed*7.))),row=floor(sh),in_=fract(sh),sort_=h1(vec2(bay*3.1+seed*13.,row)),same=h1(vec2(bay+5.,row*2.3+seed*3.));
          float each=sort_<.34?.30:sort_<.58?.17:sort_<.80?.23:.45;vec2 q=vec2(p.x/each,row);float one=h1(vec2(floor(q.x),row+seed*31.)),id=mix(same,one,sort_<.34||sort_>.8?.75:.18),tall=sort_<.34?.88:sort_<.58?.50:sort_<.80?.46+.14*step(.5,one):.40+.35*one;
          float t=fract(id*7.3+seed*3.);vec3 thing=t<.30?vec3(.30,.20,.12):t<.52?vec3(.52,.50,.45):t<.66?vec3(.10,.09,.08):t<.76?vec3(.30,.07,.05):t<.86?vec3(.33,.21,.06):t<.93?vec3(.08,.15,.11):vec3(.09,.13,.22);thing*=.75+.4*h1(vec2(floor(q.x)+9.,row));thing*=.7+.5*smoothstep(.1,.5,fract(q.x))*smoothstep(1.,.6,fract(q.x));thing=mix(thing,c*dot(thing,vec3(.6)),.45);float is=step(in_,tall)*step(h1(vec2(floor(q.x)*1.7,row)),dirt*(sort_>.8?.75:1.))*step(.05,fract(q.x));thing*=1.-.35*smoothstep(.04,.0,abs(in_-tall*.62))*step(sort_,.34);float jar=step(.34,sort_)*step(sort_,.80);thing=mix(thing,thing*.45+vec3(.05),jar*step(tall*.86,in_));thing=mix(thing,vec3(.62,.58,.48),jar*near*step(abs(in_-tall*.42),tall*.17)*step(abs(fract(q.x)-.5),.34));
          vec3 wall=c*(.55+.3*smoothstep(0.,2.8,p.y));wall*=1.-.55*step(.93,in_);float far=smoothstep(.02,.10,px);c=mix(mix(wall,thing,is),mix(wall,vec3(.36,.32,.27),dirt*.55),far);hkGlow=c*.42*lit;}
        else if(k<9.5){vec2 q=p/vec2(1.6,.92);float j=max(line(q.x,.004,fwidth(q.x)),line(q.y,.007,fwidth(q.y)));c*=.90+.12*broad+.05*fine;c*=.95+.09*h1(floor(q+.5));c=mix(c,c*.45,j*.7);c*=1.-dirt*(.28*smoothstep(.2,.55,run)+.2*low*fine);rough=.55;hkGloss=.04;}
        else if(k<10.5){hkGlow=c*1.6;}
        else if(k<11.5){c*=.50+.22*n1(vec2(p.x*13.,p.y*.7+seed*9.))+.10*n1(vec2(p.x*31.,p.y*.4));}
        else if(k<12.5){float q=p.x/.12,f=fract(q),a=fwidth(q);c*=mix(.62,mix(.16,1.,smoothstep(.0,.08,f)*(1.-smoothstep(.58,.66,f))),smoothstep(.9,.2,a));c*=.7+.6*h1(vec2(floor(q),seed));rough=.7;}
        else if(k<13.5){float e=n3(g*vec2(1.0,.34))*.75+n1(g*4.3)*.17+n1(g*17.)*.08;hkAlpha=smoothstep(.34,.60,e)*.72;vec2 b=p/vec2(.23,.075);b.x+=.5*mod(floor(b.y),2.);float j=max(line(b.x,.03,fwidth(b.x)),line(b.y,.07,fwidth(b.y)));c*=.62+.5*fine+.2*h1(floor(b));c=mix(c,vec3(.30,.27,.23),j*.35*step(c.b*1.35,c.r));}
        else if(k<14.5){c*=.62+.28*n3(p*1.3)+.1*fine;hkGlow=c*.36*lit;}
        else if(k<15.5){float a=n1(p*52.)*.6+n1(p*95.)*.4;c*=mix(1.,.55+.9*a,smoothstep(.03,.006,px));c*=.86+.2*broad;c*=1.-dirt*.3*smoothstep(.15,.5,run);}
        else if(k>29.5){ // small square tiles: of .1 in straight rows both ways, or of .15, hardly varied, every course half a tile on
          float big=step(30.5,k),w=.1+.05*big;vec2 q=p/w;q.x+=.5*big*mod(floor(q.y),2.);vec2 e=(.5-abs(fract(q)-.5))*w;c*=.84+.22*big+(.30-.22*big)*mix(.5,h1(floor(q)+3.),smoothstep(.10,.01,px));c*=.86+.26*broad;c*=1.-.5*smoothstep(.06,.01,px)*(1.-smoothstep(.003,.003+max(px,.002),min(e.x,e.y)));c*=1.-dirt*.3*smoothstep(.5,.8,n3(g*1.9));rough=.95;}
        else if(k>28.5){ // bricks of .2 by .1 in herringbone, as the "grey" ground of surface.js, for paving that slopes
          vec2 q=p/.1,i=floor(q),f=q-i;float d=mod(i.x-i.y,4.);bool up=d>1.5;vec2 one=up?i-vec2(0.,step(d,2.5)):i-vec2(d,0.),at=up?vec2(f.y+step(d,2.5),f.x):vec2(f.x+d,f.y),e=.1*min(at,vec2(2.,1.)-at);
          c*=.74+.52*mix(.5,h1(one+3.),smoothstep(.12,.01,px));c*=.86+.26*broad;c*=1.-.6*smoothstep(.05,.01,px)*(1.-smoothstep(.003,.003+max(px,.002),min(e.x,e.y)));c*=1.-dirt*.3*smoothstep(.5,.8,n3(g*1.9));rough=.95;}
        else if(k>25.5&&k<26.5){float f=n1(vec2(p.x*26.,p.y*1.5+seed*9.))*.6+n1(vec2(p.x*70.,p.y*5.))*.4;c*=.72+.42*mix(.5,f,smoothstep(.09,.02,px))+.16*n1(g*1.4);c=mix(c,vec3(.20,.21,.15),dirt*.35*smoothstep(.5,.8,n3(g*1.7)));rough=1.;}   // bark: long furrows, grey-green blotches
        else if(k>21.5){ // what a shop sells, on its walls; dirt is how full they are
          float far=smoothstep(.02,.10,px);vec3 wall=c*(.62+.3*smoothstep(0.,2.8,p.y)),thing=wall,mean=wall;float is=0.;
          if(k<22.5){ // creams and medicine: many equal packets side by side, bright, a label on each, a lit edge to the shelf
            float bay=floor(p.x/1.1+seed*5.),h=.27+.07*h1(vec2(bay,seed)),row=floor(p.y/h),y=fract(p.y/h),lot=floor(p.x/(.28+.3*h1(vec2(row,seed*3.)))+seed),each=.055+.06*h1(vec2(lot,row)),x=fract(p.x/each),t=h1(vec2(lot*3.1,row+seed*9.));
            vec3 pack=t<.34?vec3(.78,.76,.74):t<.48?vec3(.72,.30,.38):t<.60?vec3(.74,.60,.32):t<.72?vec3(.22,.42,.55):t<.82?vec3(.24,.48,.34):t<.92?vec3(.60,.12,.14):vec3(.12,.12,.14);
            float tall=.45+.38*h1(vec2(lot,row*1.7));is=step(y,tall)*step(.10,x)*step(h1(vec2(lot*1.9,row)),dirt);thing=pack*(.75+.25*smoothstep(.1,.45,x));thing=mix(thing,mix(vec3(.85),vec3(.16),step(.5,t)),near*step(abs(y-tall*.55),tall*.16)*step(abs(x-.55),.27)*.75);
            wall=mix(wall,vec3(1.1,1.05,.95),step(.94,y));mean=mix(wall,vec3(.55,.45,.42),dirt*.5);}
          else if(k<23.5){ // clothes: two rails of garments, folded ones between them, a bay of panel here and there
            float bay=floor(p.x/1.4+seed*3.),open=step(h1(vec2(bay,seed*5.)),dirt+.15),half_=mod(p.y,1.28),row=floor(p.y/1.28),each=.055+.035*h1(vec2(bay,row)),i=floor(p.x/each),t=h1(vec2(floor(i/(2.+floor(4.*h1(vec2(bay,row+4.))))),row+seed*11.)),hem=.18+.16*h1(vec2(floor(i/3.),bay));
            vec3 cloth=t<.24?vec3(.62,.60,.56):t<.42?vec3(.07,.07,.08):t<.56?vec3(.10,.14,.24):t<.68?vec3(.38,.30,.21):t<.78?vec3(.30,.33,.30):t<.88?vec3(.42,.12,.12):vec3(.50,.42,.44);
            is=step(hem,half_)*step(half_,1.10)*open;thing=cloth*(.55+.6*sin(3.14*fract(p.x/each)))*(.8+.25*smoothstep(hem,1.1,half_));
            float fold=step(.05,half_)*step(half_,hem-.05)*open*step(.2,fract(p.x/.34));thing=mix(thing,cloth*(.7+.4*step(.5,fract(half_/.045))),fold);is=max(is,fold);
            thing=mix(thing,vec3(.5),step(abs(half_-1.12),.012)*open);is=max(is,step(abs(half_-1.12),.012)*open);mean=mix(wall,vec3(.27,.25,.24),dirt*.5);}
          else if(k<24.5){ // jewels and watches: few lit niches in a plain wall, a dark counter with a bright glass top
            vec2 q=vec2(p.x/.95+seed*3.,(p.y-1.25)/.75),f=fract(q);float in_=step(.14,f.x)*step(f.x,.86)*step(.16,f.y)*step(f.y,.84)*step(0.,q.y)*step(q.y,2.);vec2 d=(f-vec2(.5,.34))*vec2(.95,.75);float bust=smoothstep(.13,.12,length(d*vec2(1.,.75)));
            wall=mix(wall,vec3(1.25,1.12,.86)*(.75+.35*f.y),in_);wall=mix(wall,mix(vec3(.10,.09,.10),vec3(.55,.50,.42),step(.5,h1(floor(q)))),in_*bust);wall=mix(wall,vec3(1.1,.85,.35),near*in_*bust*step(abs(length(d+vec2(0.,-.05))-.055),.006));
            float low_=step(p.y,.98);wall=mix(wall,vec3(.16,.12,.09)*(.8+.3*n1(vec2(p.x*3.,p.y*30.))),low_*step(p.y,.70));wall=mix(wall,vec3(1.3,1.2,1.)*(.55+.45*step(.35,h1(vec2(floor(p.x/.07),floor(p.y/.05))))),low_*step(.70,p.y));mean=wall;}
          else if(k<25.5){ // telephones and cameras: boxes in blocks of one make, a row of lit screens
            float block=floor(p.x/.8+seed*3.),row=floor(p.y/.16),x=fract(p.x/.105),t=h1(vec2(block,floor(p.y/.48)+seed*7.));vec3 pack=t<.4?vec3(.80):t<.6?vec3(.10):t<.75?vec3(.12,.25,.50):t<.88?vec3(.75,.45,.10):vec3(.55,.10,.12);
            is=step(.07,x)*step(.10,fract(p.y/.16))*step(h1(vec2(floor(p.x/.105),row)),dirt)*step(.95,p.y);thing=pack*(.75+.3*h1(vec2(floor(p.x/.105),row)));thing=mix(thing,mix(vec3(.9),vec3(.14),step(.5,dot(pack,vec3(.33)))),near*step(abs(fract(p.y/.16)-.5),.12)*step(abs(x-.5),.30)*.7);
            float s_=step(.62,p.y)*step(p.y,.90)*step(.12,fract(p.x/.24));thing=mix(thing,.3+.9*vec3(h1(vec2(floor(p.x/.24),3.)),h1(vec2(floor(p.x/.24),5.)),h1(vec2(floor(p.x/.24),7.))),s_);is=max(is,s_);mean=mix(wall,vec3(.42),dirt*.5);}
          else if(k<27.5){ // a convenience store: coolers with glass doors, bottles and cans in rows of one sort, a lit head over them; between them racks of bags
            float run_=floor(p.x/2.6+seed*3.),cool=step(h1(vec2(run_,seed*7.)),.62),inn=step(.14,p.y)*step(p.y,2.02);
            vec2 q=vec2(p.x/.65,p.y/.30);float x=fract(q.x),row=floor(q.y),y=fract(q.y),lot=floor(p.x/.216),each=.072,t=h1(vec2(lot*2.3,row+seed*5.)),bx=fract(p.x/each)-.5;
            vec3 can=t<.18?vec3(.12,.42,.20):t<.34?vec3(.66,.10,.09):t<.48?vec3(.10,.28,.58):t<.62?vec3(.80,.52,.10):t<.78?vec3(.78,.82,.84):t<.9?vec3(.30,.17,.08):vec3(.70,.66,.20);
            float high=.55+.28*h1(vec2(lot,row*3.)),neck=mix(.40,.17,smoothstep(high*.62,high*.80,y));is=step(abs(bx),neck)*step(y,high)*step(h1(vec2(floor(p.x/each),row)),dirt+.25);
            thing=can*(.55+.75*sqrt(max(0.,1.-4.*bx*bx)));thing=mix(thing,vec3(.92)-.5*can,near*step(abs(y-high*.36),.10));thing=mix(thing,vec3(dot(thing,vec3(.33))),.15)*.85;
            vec3 box_=vec3(.80,.86,.86)*(.62+.3*p.y/2.);box_=mix(box_,vec3(1.05),step(.93,y));thing=mix(box_,thing,is);
            float frame=max(step(.955,x),step(x,.045));thing=mix(thing,vec3(.33,.35,.36),frame);thing+=.16*step(abs(fract(x-p.y*.22)-.35),.05)*(1.-frame);
            thing=mix(thing,vec3(.18,.19,.20),step(p.y,.14));vec3 head=mix(vec3(1.1,1.08,1.),vec3(.12,.46,.28),step(abs(p.y-2.14),.035));thing=mix(thing,head,step(2.02,p.y)*step(p.y,2.28));float isc=step(p.y,2.28);
            float r2=floor(p.y/.26),y2=fract(p.y/.26),l2=floor(p.x/.17),t2=h1(vec2(floor(l2/2.),r2+seed*9.));vec3 bag=t2<.2?vec3(.80,.56,.08):t2<.38?vec3(.66,.12,.10):t2<.54?vec3(.16,.42,.22):t2<.7?vec3(.16,.30,.60):t2<.85?vec3(.82,.78,.70):vec3(.62,.26,.46);
            float isb=step(.05,fract(p.x/.17))*step(y2,.80+.08*h1(vec2(l2,r2)))*step(p.y,2.05)*step(h1(vec2(l2,r2+4.)),dirt+.2);bag*=.72+.45*smoothstep(0.,.4,fract(p.x/.17))*smoothstep(1.,.7,fract(p.x/.17));bag=mix(bag,vec3(.9,.86,.7),near*step(abs(y2-.42),.13)*step(abs(fract(p.x/.17)-.5),.3));
            thing=mix(bag,thing,cool);is=mix(isb,isc,cool);wall=mix(wall,vec3(.95),(1.-cool)*step(.92,y2)*step(p.y,2.1));mean=mix(wall,mix(vec3(.46,.38,.28),vec3(.50,.54,.50),cool),step(p.y,2.2)*.8);is*=1.;c=wall;}
          else{ // a pharmacy: small boxes packed from the floor to the ceiling, lots of one make, and price cards in loud colours along the shelves
            float bay=floor(p.x/1.05+seed*5.),h=.165+.05*h1(vec2(bay,seed)),row=floor(p.y/h),y=fract(p.y/h),lot=floor(p.x/(.17+.22*h1(vec2(row,bay+seed*3.)))),each=.052+.07*h1(vec2(lot,row)),x=fract(p.x/each),t=h1(vec2(lot*3.1,row+seed*9.)),u=h1(vec2(lot*1.7,row+seed*4.));
            vec3 pack=t<.34?vec3(.80,.79,.76):t<.46?vec3(.72,.14,.12):t<.58?vec3(.80,.60,.14):t<.70?vec3(.16,.42,.26):t<.82?vec3(.16,.32,.58):t<.92?vec3(.78,.42,.50):vec3(.34,.20,.10);vec3 mark_=u<.4?vec3(.70,.12,.10):u<.65?vec3(.14,.34,.56):u<.85?vec3(.14,.44,.26):vec3(.85,.82,.74);
            float tall=.62+.30*u;is=step(y,tall)*step(.07,x)*step(h1(vec2(floor(p.x/each),row)),dirt+.3);thing=pack*(.80+.24*smoothstep(.07,.3,x));thing=mix(thing,mix(mark_,vec3(.88),step(.5,1.-t)*step(.34,t)),step(abs(y-tall*(.35+.3*t)),tall*.15)*smoothstep(.05,.012,px));thing=mix(thing,vec3(dot(thing,vec3(.33))),.26)*(.58+.32*smoothstep(0.,.5,y));
            wall*=.62;wall=mix(wall,vec3(.92,.90,.84),step(.95,y));
            vec2 q=vec2(p.x/.31+.37*row,p.y/h);float who=h1(vec2(floor(q.x),row+seed*6.));vec2 d=abs(vec2(fract(q.x)-.5,fract(q.y+.18)-.18)*vec2(.31,h));float card=step(.55,who)*step(d.x,.055)*step(d.y,.035);vec3 loud=who<.68?vec3(1.05,.50,.08):who<.80?vec3(1.05,.92,.12):who<.90?vec3(1.05,.30,.48):vec3(.45,.95,.25);
            loud=mix(loud,vec3(.12,.05,.05),near*step(d.x,.036)*step(d.y,.014));thing=mix(thing,loud,card);is=max(is,card);mean=mix(wall,vec3(.50,.40,.32),.75);}
          c=mix(mix(wall,thing,is),mean,far*.9);hkGlow=c*.42*lit;rough=.8;}
        else if(k<16.5||k>19.5){c*=.84+.2*broad;c*=1.-dirt*.35*smoothstep(.45,.8,n3(g*3.3));if(k>19.5){float worn=n3(g*5.)+.25*n1(g*23.);if(worn>.92)discard;c=mix(c,vec3(.17,.163,.152),.62*smoothstep(.6,.92,worn));}rough=.7;}   // only marks on the road wear through
        else if(k<17.5){float a=vInfo.z>.8?1.-smoothstep(.15,1.,length(p)):p.y*p.y;hkAlpha=a*.55;return vec3(.012);}
        else if(k>18.5){vec2 q=p/vec2(.56,1.93);float j=max(line(q.x,.022,fwidth(q.x)),line(q.y,.007,fwidth(q.y)));c*=.93+.08*broad+.04*fine;c*=.965+.06*h1(floor(q+.5));c=mix(c,c*vec3(.62,.58,.52),j*.75);c*=1.-dirt*(.34*smoothstep(.2,.55,run)+.15*low*fine);rough=.5;hkGloss=.03;}   // tall tiles, .56 by 1.93 m
        else{c*=.85+.3*n3(p*1.6)+near*.35*(h1(floor(p*130.))-.5);hkAlpha=.62;rough=.95;}
        return c*vec3(1.07,1.,.89)*lit;
      }
      `+s.fragmentShader
      .replace("#include <color_fragment>","#include <color_fragment>\nfloat hkRough;diffuseColor.rgb=surface(hkRough);diffuseColor.a=hkAlpha;")
      .replace("#include <roughnessmap_fragment>","float roughnessFactor=hkRough;")
      .replace("#include <lights_physical_fragment>","#include <lights_physical_fragment>\nif(hkRough>.99){material.specularColor*=.1;material.specularF90*=.1;}")
      .replace("#include <opaque_fragment>","outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.2,step(.5,hkGloss))+hkGlow;\n#include <opaque_fragment>")
      .replace("#include <dithering_fragment>","#include <dithering_fragment>\nif(hkIn<1.)gl_FragColor.rgb=mix(linearToOutputTexel(vec4(.036,.071,.10,1.)).rgb,gl_FragColor.rgb,hkIn);"+(soft?"\ngl_FragColor.a*=hkIn;":""));
  };return m;},hard=surface(false);
  // One mesh for every 90 m of street (120 m across it), so what is out of sight or too far away costs nothing.
  const piece=(x,z)=>{const a=x-origin[0],b=z-origin[1];return Math.floor((a*along[0]+b*along[1])/90)+100*Math.round((a*along[1]-b*along[0])/120);};
  const meshes=(s,name,m=hard)=>{
    const cells=new Map();
    for(let i=0;i<s.index.length;i+=3){
      const v=s.index[i]*3,key=piece(s.pos[v],s.pos[v+2]);
      let c=cells.get(key);if(!c)cells.set(key,c={at:new Map(),index:[]});
      for(let j=i;j<i+3;j++){let n=c.at.get(s.index[j]);if(n===undefined)c.at.set(s.index[j],n=c.at.size);c.index.push(n);}
    }
    const out=[...cells].sort((a,b)=>a[0]-b[0]).map(([key,c])=>{
      const g=new T.BufferGeometry(),from=[...c.at.keys()];
      const put=(n,list,size)=>{const a=new Float32Array(from.length*size);from.forEach((v,i)=>{for(let j=0;j<size;j++)a[i*size+j]=list[v*size+j];});g.setAttribute(n,new T.BufferAttribute(a,size));};
      put("position",s.pos,3);put("place",s.uv,2);
      const info=new Uint16Array(from.length*4);const last=[],half=[];from.forEach((v,i)=>{for(let j=0;j<4;j++){const k=s.info[v*4+j];if(k!==last[j]){last[j]=k;half[j]=T.DataUtils.toHalfFloat(k);}info[i*4+j]=half[j];}});g.setAttribute("info",new T.Float16BufferAttribute(info,4));
      // Directions and colours need no more than a byte each; the root of a colour keeps the dark ones apart.
      const small=(n,list,Kind,to)=>{const a=new Kind(from.length*4);from.forEach((v,i)=>{for(let j=0;j<3;j++)a[i*4+j]=to(list[v*3+j]);});g.setAttribute(n,new T.BufferAttribute(a,4,true));};
      small("normal",s.nor,Int8Array,v=>Math.round(v*127));small("tint",s.col,Uint8Array,v=>Math.round(Math.sqrt(Math.min(1,Math.max(0,v)))*255));g.setIndex(c.index);g.computeBoundingSphere();
      const o=new T.Mesh(g,m);o.name=name;o.userData.cell=key;o.castShadow=m===hard;o.receiveShadow=true;root.add(o);return o;
    });
    for(const k in s)s[k].length=0;   // copied into the meshes; the materials would keep these alive
    return out;
  };
  meshes(big,"street-fronts");const fine=meshes(small,"street-fronts-small");for(const o of meshes(veil,"street-fronts-veil",surface(true)))o.renderOrder=1;
  const boards=map=>{const board=new T.MeshStandardMaterial({map,alphaTest:.45,roughness:.6,metalness:0,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
  board.customProgramCacheKey=()=>"hk-front-signs";
  board.onBeforeCompile=s=>{s.uniforms.hkIn=shown;s.vertexShader="attribute vec2 glow;varying vec2 vGlow;\n"+s.vertexShader.replace("#include <project_vertex>","vGlow=glow;\n#include <project_vertex>");
    s.fragmentShader="varying vec2 vGlow;uniform float hkIn;\n"+s.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>\nvec3 hkInk=diffuseColor.rgb;diffuseColor.rgb*=vGlow.x;").replace("#include <opaque_fragment>","outgoingLight+=hkInk*vGlow.y;\n#include <opaque_fragment>");};
    return board;};
  // Every sign is four corners. Those of one piece of street are laid out anew, tallest first, on a picture just large enough.
  const pieces=new Map();
  for(let i=0;i<signs.pos.length/3;i+=4){const key=piece(signs.pos[i*3],signs.pos[i*3+2]);if(!pieces.has(key))pieces.set(key,[]);pieces.get(key).push(i);}
  const pictures=[],lettering=[...pieces].sort((a,b)=>a[0]-b[0]).map(([key,quads])=>{
    const rects=new Map();
    for(const i of quads){const u=[0,1,2,3].map(j=>signs.uv[(i+j)*2]),v=[0,1,2,3].map(j=>-signs.uv[(i+j)*2+1]),r=[Math.min(...u),Math.min(...v),Math.max(...u),Math.max(...v)];rects.set(r.join(),r);}
    const list=[...rects.values()].sort((a,b)=>(b[3]-b[1])-(a[3]-a[1])),widest=Math.max(...list.map(r=>r[2]-r[0]))+8;
    // In rows, each on the first with room for it. Of all widths the one that leaves least empty: what is empty fills the card as well.
    const lay=wide=>{const rows=[];let y=4;const at=list.map(r=>{const w=r[2]-r[0]+6;let row=rows.find(q=>q.x+w<=wide);if(!row){rows.push(row={x:4,y});y+=r[3]-r[1]+6;}const spot=[row.x,row.y];row.x+=w;return spot;});const tall=Math.ceil(y/16)*16;return {wide,tall,at,cost:wide*tall*(tall>4096?99:1)};};
    let best;for(let wide=Math.ceil(widest/64)*64;wide<=2048;wide+=64){const one=lay(wide);if(!best||one.cost<best.cost)best=one;}
    const {wide,tall,at}=best;list.forEach((r,i)=>{r.at=at[i];});
    const canvas=document.createElement("canvas");canvas.width=wide;canvas.height=tall;const c=canvas.getContext("2d");
    for(const r of list){const page=Math.floor(r[1]/TALL),w=r[2]-r[0]+4,h=r[3]-r[1]+4;c.drawImage(sheets[page],r[0]-2,r[1]-page*TALL-2,w,h,r.at[0]-2,r.at[1]-2,w,h);}
    pictures.push(canvas);
    const g=new T.BufferGeometry(),take=(from,size)=>quads.flatMap(i=>from.slice(i*size,(i+4)*size)),uv=take(signs.uv,2);
    quads.forEach((i,n)=>{const u=[0,1,2,3].map(j=>uv[(n*4+j)*2]),v=[0,1,2,3].map(j=>-uv[(n*4+j)*2+1]),r=rects.get([Math.min(...u),Math.min(...v),Math.max(...u),Math.max(...v)].join());for(let j=0;j<4;j++){uv[(n*4+j)*2]=(u[j]-r[0]+r.at[0])/wide;uv[(n*4+j)*2+1]=1-(v[j]-r[1]+r.at[1])/canvas.height;}});
    g.setAttribute("position",new T.Float32BufferAttribute(take(signs.pos,3),3));g.setAttribute("normal",new T.Float32BufferAttribute(take(signs.nor,3),3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setAttribute("glow",new T.Float32BufferAttribute(take(signs.glow,2),2));
    g.setIndex(quads.flatMap((i,n)=>signs.index.slice(i/4*6,i/4*6+6).map(v=>v-i+n*4)));g.computeBoundingSphere();
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    const o=new T.Mesh(g,boards(map));o.name="street-signs";o.userData.cell=key;o.receiveShadow=true;root.add(o);return o;
  });
  for(const k in signs)signs[k].length=0;
  for(const sheet of sheets)sheet.width=sheet.height=0;
  // Small parts are under two pixels wide beyond this distance.
  const centre=new T.Vector3();
  // Next to a landmark that lays an unseen sheet over the ground (the Sheraton, renderOrder -5), what is low has to be drawn before it.
  if(early)for(const o of root.children)if(o.renderOrder===0)o.renderOrder=-6;
  root.userData.tell=()=>{for(const o of fine){const {center,radius}=o.geometry.boundingSphere;o.visible=eye.distanceTo(centre.copy(center).applyMatrix4(o.matrixWorld))<(radius+420)*root.matrixWorld.getMaxScaleOnAxis();}};
  root.userData.pictures=pictures;
  return root;
};
