// The three lower storeys of Mirador Mansion on four streets. Openings are read off the Lands Department's 3D model square on
// (undated, after June 2020); names stand only where a dated photograph shows them: June 2020 on Nathan Road, November 2022 on
// Carnarvon Road, June 2022 on Mody Road, April 2015 on the corner of the lane. All other boards are old and bare.
window.miradorPodium=({T,hk,detail,F,parent,box,materials})=>{
  const {std,wall:run,dice,SHAPES}=F,far=hk.far,{cream,slab}=materials;
  const wallM=std("#bbb8ad",.93,0,{vertexColors:true}),wallG=std("#94928b",.94,0,{vertexColors:true}),END=F.paints.WHITE,beam=std("#b7b3a8",.92),fin=std("#93938f",.92),steel=std("#9b9d9c",.5,.35),shutterM=std("#8d8f8f",.55,.3),brown=std("#6d5a45",.6,.2),black=std("#17181a",.4,.1),ply=std("#bdb9ab",.95),dark=F.deep,tiled=std("#d8d8d4",.5);
  const paints=new Map(),shared=std("#ffffff",.6,.05,{vertexColors:true}),paint=(key,make)=>{if(!paints.has(key))paints.set(key,make());return paints.get(key);};
  const coat=c=>paint(c,()=>far?{base:shared,tone:new T.Color(c)}:std(c,.6,.05));
  // A board or picture lit from within, or by lamps close to it: `k` by day, twice that after dark.
  const shine=(c,k=.5)=>far?coat(c):paint(c+k,()=>{const m=std(c,.6,0,{emissive:c,emissiveIntensity:k});m.userData.dusk=[k,Math.min(1,k*1.8)];return m;});
  // Thin sheets laid on something else, one above the other: `n` counts from the bottom.
  const film=(c,n=1)=>far?coat(c):paint(c+"/"+n,()=>std(c,.6,.05,{polygonOffset:true,polygonOffsetFactor:-n,polygonOffsetUnits:-4*n}));
  // Mirror-bright stainless steel round the board over the entrance; from afar a plain grey.
  const chrome=std("#c4c8ca",.12,.6);if(!far&&window.HK_PROPS.street)window.HK_PROPS.street({hk,detail}).steel(chrome,{tint:[.86,.88,.89],blur:.015,wave:.3,grain:.05,key:"mirador-board",
    // thin sheet, buckled every few decimetres: the street comes back in it bent and torn into long bands
    body:"vec3 q=hkPos*vec3(1.7,7.,1.7);mn=normalize(mn+vec3(.25,1.1,.25)*(vec3(hsValue(q.xy+q.z),hsValue(q.zy*vec2(.6,1.)+q.x*.6+4.),hsValue(q.xz+q.y))-.5));mir=hsStreet(hkPos,reflect(ray,mn));"});
  const brushed=std("#b4b7b8",.3,.5);if(!far&&window.HK_PROPS.street)window.HK_PROPS.street({hk,detail}).steel(brushed,{tint:[.72,.73,.73],blur:.2,wave:.12,grain:.7,key:"mirador-slope"});
  if(!far)SHAPES.rail=[chrome,()=>new T.CylinderGeometry(1,1,1,12,1,true)];
  const shop=window.HK_PROPS.shopfront({hk,seed:"mirador"},detail),letters=window.HK_PROPS.lettering({hk,seed:"mirador"},detail);
  const HEI='"PingFang HK","Noto Sans TC","Microsoft JhengHei",sans-serif',KAI='"Kaiti TC","BiauKai","DFKai-SB","Noto Serif TC",serif',ARIAL="Arial,Helvetica,sans-serif",SCRIPT='"Snell Roundhand","Brush Script MT",cursive';

  const prints=far?null:window.miradorPrints({T,F,parent});
  let cases=null,ways=null;                                             // set once `say` exists; the shop windows are drawn close by only

  // Walls with true openings: the bands between their edges, a pane in each band left and right of every opening.
  function pierce(w,m,y0,y1,holes,from=0,to=w.len){
    const ys=[...new Set([y0,y1,...holes.flatMap(h=>[h[2],h[3]])].map(v=>+v.toFixed(3)))].filter(v=>v>=y0&&v<=y1).sort((a,b)=>a-b);
    for(let i=0;i<ys.length-1;i++){const a=ys[i],b=ys[i+1],mid=(a+b)/2;let t=from;
      for(const [u,v] of holes.filter(h=>h[2]<mid&&h[3]>mid&&h[1]>from&&h[0]<to).sort((p,q)=>p[0]-q[0])){w.pane(m,t,u,a,b,0,1);t=Math.max(t,v);}
      w.pane(m,t,to,a,b,0,1);}
  }
  const cond=(w,t,y,s=1)=>{w.put("split",t,y,0,F.pick(["#cfcdc4","#c0bcae","#d8d7d1"],t,y),s*1.08);w.put("run",t,y-.3,.014,"#75503a",[.8,.8+.5*dice(t,y),1]);};
  // condensers in racks: rows from the bottom up, "s" a large single fan, "d" a tall one with two; from afar the fans alone
  const stacked=(w,t,y,rows,arms)=>far?rows.forEach((row,j)=>[...row].forEach((k,i)=>{for(let q=0;q<(k==="d"?2:1);q++)w.put("split",t+i*1.02,y+.34+j*.92+q*.62,.04,"#cfccc2",1.12);})):ways.stacked(w,t,y,rows,arms);
  const unit=(w,t,y)=>{w.put("ac",t,y,.02,F.pick(["#cbc7bb","#bdb39f"],t,y),1);w.put("run",t,y-.24,.014,"#5a4c40",[.5,.7,1]);};
  function upper(w,[a,b,kind,n=4],y0,y1,key){
    const deep=.3,m=wallM;
    F.reveal(w,m,a,b,y0,y1,.9,.3);
    if(kind==="fins"){                                        // deep concrete fins with a narrow steel window between each two
      for(let i=0;i<n;i++){const u=a+(b-a)*i/n,v=a+(b-a)*(i+1)/n,q=dice(key,i);
        if(i)w.bar(fin,u-.06,u+.06,y0-.05,y1+.05,-deep,.24);
        if(q<.14)w.pane(ply,u,v,y0,y1,-.2);
        else if(q<.42){w.pane(dark,u,v,y0,y1,-.2);const k=far?4:15;for(let j=0;j<k;j++){const c=y0+(y1-y0)*(j+.2)/k;w.pane(coat(q<.28?"#8d938f":"#6f7573"),u+.1,v-.1,c,c+(y1-y0)*.62/k,-.12);if(!far)w.flat(coat("#a9aca6"),u+.1,v-.1,c+(y1-y0)*.62/k,-.2,-.12,true);}w.bar(F.frames.b,(u+v)/2-.03,(u+v)/2+.03,y0,y1,-.14,-.1);}
        else{F.window_(w,u+.08,v-.08,y0+.02,y1-.02,2,q<.7?"b":"a",F.pick("KKKKWGN",key,i),key+i,{turn:q<.5?1:0});}}
    }else if(kind==="win")F.window_(w,a,b,y0,y1,n,F.pick("bba",key),F.pick("KKKW",key),key,{turn:.4});
    else if(kind==="glass"){w.pane(F.PANE.K,a,b,y0,y1,-.12);w.bar(steel,a,b,y0,y0+.07,-.12,-.04);w.bar(steel,a,b,y1-.07,y1,-.12,-.04);for(let i=1;i<n;i++)w.bar(steel,a+(b-a)*i/n-.03,a+(b-a)*i/n+.03,y0,y1,-.12,-.04);}
    else if(kind==="louvre"||kind==="grille"){w.pane(dark,a,b,y0,y1,-.2);const k=far?6:kind==="grille"?14:24;for(let i=0;i<k;i++)w.bar(kind==="grille"?black:coat("#8f9088"),a,b,y0+(y1-y0)*(i+.25)/k,y0+(y1-y0)*(i+.75)/k,-.12,-.05);for(let i=0;i<=n;i++){const u=a+(b-a)*i/n;w.bar(steel,Math.max(a,u-.03),Math.min(b,u+.03),y0,y1,-.1,-.02);}}
    else if(kind==="torsos"){if(far)w.pane(coat("#5a4636"),a,b,y0,y1,-.12);else cases.torsos(w,a,b,y0,y1);}
    else if(kind!=="none")w.pane(kind==="void"?dark:ply,a,b,y0,y1,kind==="void"?-.28:-.03);
  }
  const say=(w,t,y,d,spec)=>letters({at:w.at(t,y,d),turn:w.turn,depth:.025,off:spec.depth===0?0:.015,side:"#3b3c3e",...spec});
  if(!far){cases=window.miradorCases({T,hk,F,parent,coat,film,say,steel,prints});ways=window.miradorWays({F,run,coat,film,shine,say,cases,prints,steel,black,ARIAL,dice,letters,dark,detail});}
  function board(w,a,b,[y0,y1,out,colour],bare){const m=coat(colour);if(!bare)w.pane(m,a,b,y0,y1,out);w.flat(m,a,b,y0,0,out,false);w.flat(m,a,b,y1,0,out,true);w.cheek(m,a,y0,y1,0,out,false);w.cheek(m,b,y0,y1,0,out,true);if(!far){w.bar(steel,a,b,y0-.04,y0,0,out+.02);w.bar(steel,a,b,y1,y1+.04,0,out+.02);}}
  const SHUT=new Set(["light","stain","paper","brown","rusty","holes","green","tag","line"]);
  const roller=(w,a,b,head,kind)=>{F.reveal(w,w.skin??wallM,a,b,0,head,.8,.2);if(far)w.pane(kind==="S"?brown:shutterM,a,b,0,head,-.14);else ways.roller(w,a,b,head,kind);};
  // One shop: [from, to, head, kind, board, more]. `kind` "s" a grey shutter, "S" a brown one, "v" dark, or a list of bays.
  function front(w,[a,b,head,kind,sign,more={}]){
    if(sign){const skin=!far&&!more.named;board(w,a-.12,b+.12,sign,skin);if(skin)ways.cover(w,a-.12,b+.12,sign,more.picture?prints.picture:more.box?prints.lightbox(sign[3],more.box):undefined);}
    if(kind==="s"||kind==="S"||SHUT.has(kind))roller(w,a,b,head,kind);
    else if(kind==="q");                                     // drawn by hand further down
    else if(typeof kind==="function"){F.reveal(w,w.skin??wallM,a,b,0,head,.7,.2);if(far)w.pane(shine(more.glow??"#b9b09a",.35),a,b,more.sill??.3,head,-.2),w.pane(coat("#6d6a64"),a,b,0,more.sill??.3,-.1);else kind(w,a,b,head);}
    else if(kind==="v"){F.reveal(w,wallM,a,b,0,head,.6,.3);w.pane(dark,a,b,0,head,-.3);w.bar(F.sill,a,b,0,.035,-.3,.1);}
    else{if(more.setback)w.bar(steel,a,b,head-.03,head+.06,-more.setback-.05,.01);const {named,picture,box,...rest}=more;shop({at:w.at((a+b)/2,0,0),turn:w.turn,width:b-a,head,bays:kind,sells:"nothing",depth:3,...rest});}
  }
  // A whole side. shops as above; lanes [from,to,top]; one and two list the openings of the two upper storeys.
  function side(p,q,name,{shops,lanes,one,two,beams=true,y1=[4.95,6.55],y2=[8,9.55],piers=[],conds=[],units=[],racks=[],paint=wallM,end=null,decay}){
    const w=run(p,q),stop=end??w.len;w.turn=Math.atan2(q[1]-p[1]===0?0:-(q[1]-p[1]),q[0]-p[0]);
    const holes=[...shops.filter(s=>s[3]!=="q").map(s=>[s[0],s[1],0,s[2]]),...lanes.map(l=>[l[0],l[1],0,l[2]])],H=(list,[a,b])=>list.map(o=>[o[0],o[1],o[4]??a,o[5]??b]);
    const top=[...H(one,y1),...H(two,y2)];pierce(w,paint,0,10.4,[...holes,...top],0,stop);if(end)pierce(w,END,0,10.4,[...holes,...top],end);
    one.forEach((o,i)=>upper(w,o,o[4]??y1[0],o[5]??y1[1],name+"1"+i));two.forEach((o,i)=>upper(w,o,o[4]??y2[0],o[5]??y2[1],name+"2"+i));
    shops.forEach(s=>front(w,s));
    // beams run the length of the wall and break where a lane is two storeys high
    if(beams)for(const [y,h,out] of [[7.1,.42,.42],[9.95,.45,.5]]){let t=0;for(const [a,b,l] of [...lanes,[stop,stop,99]]){if(l>y){if(a>t)w.bar(beam,t,a,y,y+h,0,out);t=b;}}}
    for(const t of piers)w.bar(wallM,t-.2,t+.2,0,10.1,0,.1);
    for(const [t,y,s] of conds)cond(w,t,y,s);for(const v of racks)stacked(w,...v);for(const [t,y] of units)unit(w,t,y);
    // From afar: rust and soot straight down from the sills. Close by the wall has lost its paint in sheets, is black under the eaves
    // and beside the condensers, and rust runs from a few pipe ends and windows; where, is read off the photographs of each street.
    const all=[...holes,...top],RUST=["#64432e","#6e4c36","#4f463d","#454440"];
    if(!far)for(const [u,v,y0] of top)w.bar(F.sill,u-.06,v+.06,y0-.07,y0,0,.07);
    if(far){for(const [i,[u,v,y0]] of top.entries())for(let t=u+.12,k=0;t<Math.min(v,stop);t+=.35+.6*dice(name,"st",i,k),k++){const q=dice(name,"s",i,k);w.put("run",t,y0-.02,.013,RUST[Math.floor(q*4)],[.2+.5*q,.9+2*dice(name,"l",i,k)**2*1.3,1]);}}
    else if(decay){
      const {heavy=1,peels=[],rusts=[]}=decay;peels.forEach(([a,b,y0,y1],i)=>ways.decal(w,prints.peel(i%4),a,b,y0,y1,.006,all));
      for(const [y,reach] of [[9.95,1.9],[7.1,1.7]])ways.decal(w,prints.mould(),0,stop,y-reach*heavy,y,.009,all,y,y+stop/11);
      for(const [t,y] of [...conds,...racks])ways.decal(w,prints.mould(),t-.8,t+1.3,y-1.6,y+.4,.0095,all,t,t+.2);
      rusts.forEach(([t,y,l,wide=.6,v],i)=>ways.decal(w,prints.rust(v??i%5),t-wide/2,t+wide/2,y-l,y,.012,all));
    }
    // bare pipes, a few alone and some two together; none on the blank end wall but one
    for(let t=1.1,k=0;t<stop-.6;t+=1+2.6*dice(name,"p",k)**1.5,k++){if(lanes.some(l=>t>l[0]-.3&&t<l[1]+.3)||top.some(o=>t>o[0]-.15&&t<o[1]+.15))continue;const q=dice(name,"q",k),low=4.75;w.put("pipe",t,(low+10.4)/2,.1,q<.5?"#a19c90":"#7d766b",[.05+.03*q,10.4-low,.05+.03*q]);w.put("pole",t,low,.07,"#7d766b",[.13,.12,.14]);
      if(!far)for(let y=5.3;y<10;y+=1.6)w.put("pole",t,y,.07,"#6e675c",[.2,.05,.14]);if(q>.45)w.put("pole",t+1,6.75+.4*q,.07,"#8a8378",[2,.045,.045]);}
    return w;
  }

  const comb=(w,a,b,y0,y1,out)=>{if(far)return;for(let u=a+.06,i=0;u<b-.1;u+=.2,i++)for(let y=y0+.08+(i%2)*.1;y<y1-.1;y+=.2)w.pane(film("#33322f"),u,u+.11,y,y+.11,out+.004);};
  const glow={light:"face"};

  // ---- Nathan Road, metres from the Carnarvon Road corner (add 30.5 to x)
  const N=side([-30.5,29.7],[30.9,29.7],"n",{beams:false,piers:[0.2,4.75,9.35,13.75,18.1,22.65,27.15,31.9,36.15,41.1,45.6,50.1,54.2,61.1],
    lanes:[[36.4,40.9,7.6]],
    shops:[[1,2.5,2.95,["door"],null,{sells:"jewels",floor:.3,setback:.5,lit:true}],[2.65,4.5,2.95,(...a)=>cases.tsl(...a),null,{glow:"#c79468",sill:.45}],
      [5,9.1,2.9,["open"],[2.95,4.7,.45,"#dcdcd6"],{sells:"medicine",stock:1,named:1}],
      [9.6,13.55,2.85,"s",[2.9,4.6,.42,"#4d4230"]],
      [14.1,17.9,3,"s",null],
      [18.35,22.45,2.9,["glass",["open",1.7],"glass"],[3.05,4.55,.35,"#7394b3"],{sells:"food"}],
      [22.95,27.1,2.95,"s",[3.1,4.4,.35,"#93403b"]],
      [27.4,31.7,2.4,"s",[2.55,3.9,.4,"#96503f"]],
      [32.2,36,3.1,"s",[3.2,4.6,.1,"#c9c8c2"]],
      [42.35,45.3,2.95,(...a)=>cases.lukfook(...a),null,{glow:"#e6c08a",sill:.72}],[45.5,47.4,2.95,["open"],null,{sells:"jewels",lit:true,frame:"#4a3227",back:"#b98a5e"}],
      [47.9,50,2.95,["glass"],[3,4.5,.5,"#7d6a45"],{sells:"clothes",window:"figures",figures:1}],
      [50.3,54.3,2.95,["glass",["door",1.4],"glass"],[3.1,4.4,.4,"#1b1c1e"],{sells:"clothes",window:"figures",figures:2}],
      [54.8,60.9,2.95,"holes",[3.1,4.4,.45,"#7f8aa0"],{picture:1}]],
    one:[[.6,4.5,"none",2,4.75,6.4],[5.1,9,"glass",2,4.85,6.4],[9.7,13.5,"glass",2,4.85,6.4],[14.1,17.9,"grille",4,4.9,6.3],[19.2,22.4,"win",3,4.85,6.3],[27.9,29.4,"win",2,4.8,6],
      [41.2,54,"slats",1,4.95,7.4],[54.4,61.2,"slats",1,4.95,7.4]].filter(o=>o[2]!=="slats"),
    two:[[.5,4.4,"louvre",3,7.65,9.25],[5.2,9,"glass",3,7.65,9.2],[9.6,13.5,"win",4,7.7,9.2],[14.1,17.8,"ply",1,7.6,9.3],[18.5,22.4,"win",6,7.75,9.2],[23,26.3,"win",3,7.7,9.1],[27.9,31.5,"win",5,7.6,9],[32.4,35.9,"glass",2,7.6,9.1],[36.8,40.6,"win",4,7.95,9.1],[41.7,45.2,"win",4,7.8,9.2],[46.1,49.7,"win",4,7.8,9.2],[50.6,53.8,"win",4,7.8,9.2],[55,60.6,"win",6,7.8,9.2]],
    conds:[[23.6,5.6],[24.7,5.4],[26,5.9],[31,6.7]],units:[[13.2,7.75],[22.3,6.4],[30.9,9.2]]});
  // brushed slats over the first floor south of the entrance; the bare brick over the fourth shop where a board has gone
  for(const [a,b] of [[41.2,54],[54.4,61.2]]){N.pane(coat("#8b8d8a"),a,b,4.95,7.5,.12);const k=far?8:26;for(let i=0;i<k;i++)N.bar(coat("#c3c4c0"),a,b,4.97+2.5*i/k,4.97+2.5*(i+.62)/k,.12,.2);}
  N.pane(coat("#7a5a48"),14.1,17.9,3.35,4.5,.03);N.pane(coat("#a79f90"),14.1,15.2,3.4,4.45,.06);N.pane(coat("#b4ab9c"),16.6,17.9,3.8,4.5,.06);
  // TSL, June 2020: a dark board of raised blocks round the corner, stone piers, brown walls lit from above, and the name once more
  // in a lit recess on the first floor. On Carnarvon Road the wall holds one large light box.
  const STONE=coat("#a9a295"),blocks=(w,a,b,y0,y1,out)=>{board(w,a,b,[y0,y1,out,"#25272b"]);if(far)return;for(let u=a+.04,i=0;u<b-.16;u+=.17,i++)for(let y=y0+.05-(i%3)*.16;y<y1-.05;y+=.49){const lo=Math.max(y,y0+.03),hi=Math.min(y+.45,y1-.03);if(hi-lo>.08)w.bar(coat(["#303338","#393c42","#2a2c31"][Math.floor(dice("bl",i,y)*3)]),u,u+.14,lo,hi,out,out+.015+.05*dice("b",i,y));}};
  const TSL=(w,a,b,y,d,s=1)=>{const c={colour:"#fbf9f2",...glow},m=(a+b)/2;["T","S","L"].forEach((q,i)=>say(w,m+s*(-1.42+i*.46),y,d,{text:q,font:ARIAL,weight:900,height:.4*s,...c}));w.bar(shine("#f4f2ea",.8),m-.1*s-.02,m-.1*s+.02,y-.3*s,y+.3*s,d-.02,d+.03);["謝","瑞","麟"].forEach((q,i)=>say(w,m+s*(.33+i*.52),y,d,{text:q,font:KAI,weight:700,height:.44*s,...c}));};
  const recess=(w,a,b)=>{w.bar(coat("#c9c4b8"),a-.12,b+.12,4.72,4.82,0,.2);w.pane(shine("#87553a",.24),a,b,4.82,6.3,-.1);for(const [u,v] of [[a-.12,a],[b,b+.12]])w.bar(coat("#c9c4b8"),u,v,4.82,6.3,-.1,.2);w.bar(coat("#c9c4b8"),a-.12,b+.12,6.3,6.42,0,.2);TSL(w,a,b,5.5,-.07,.95);};
  blocks(N,.03,4.72,3,4.6,.38);TSL(N,.03,4.72,3.8,.45,1.15);recess(N,.6,4.5);for(const [a,b] of [[.02,.98],[2.5,2.65],[4.5,4.8]])N.bar(STONE,a,b,0,3,0,.14);
  comb(N,4.9,9.2,2.95,4.7,.45);board(N,6.3,8.45,[3.05,4.15,.5,"#17191c"],!far);if(!far)ways.cover(N,6.3,8.45,[3.05,4.15,.5,"#23262a"]);
  // Luk Fook, June 2020: the board starts beyond the sign that stands out beside the entrance; three lamps shine down on it
  board(N,41.95,47.5,[3.05,4.4,.42,"#85898b"]);N.bar(coat("#5d6163"),41.35,42.3,0,3,-.2,.06);N.bar(coat("#d9dcdb"),41.9,47.55,4.5,4.95,0,.3);
  "六福珠寶".split("").forEach((q,i)=>say(N,42.75+i*.52,3.72,.43,{text:q,font:HEI,weight:900,height:.46,colour:"#fbfbf8",...glow}));
  if(!far){board(N,41.6,42.05,[1.5,1.78,.08,"#26282a"]);say(N,41.82,1.64,.085,{text:"六福",font:HEI,weight:700,height:.13,colour:"#f4f4f0",depth:0});
    for(const t of [42.6,43.9,45.2]){N.bar(coat("#4a4c4e"),t-.02,t+.02,4.62,4.66,0,.95);N.put("pole",t,4.62,1,"#6b6d6f",[.34,.1,.26],.5);N.pane(shine("#fff6e2",.9),t-.14,t+.14,4.5,4.54,1.1);}}
  // The way in from Nathan Road, June 2020: letters the full width of a black stone board between two bands of bright steel,
  // piers of speckled granite, red-brown over black
  board(N,35.95,41.05,[3.12,4.38,.5,"#141618"]);N.bar(chrome,35.9,41.1,2.92,3.14,0,.54);N.bar(chrome,35.9,41.1,4.36,4.52,0,.54);for(const [a,b] of [[35.86,35.97],[41.03,41.14]])N.bar(chrome,a,b,2.92,4.52,0,.54);
  const metal={};
  "美麗都大廈".split("").forEach((q,i)=>say(N,36.62+i*.92,3.97,.52,{text:q,font:KAI,weight:700,height:.56,colour:"#999fa2",...metal}));
  say(N,37.72,3.42,.52,{text:"MIRADOR",font:ARIAL,weight:700,height:.23,width:1.5,colour:"#a9afb2",...metal});say(N,39.42,3.42,.52,{text:"MANSION",font:ARIAL,weight:700,height:.23,width:1.55,colour:"#a9afb2",...metal});
  say(N,40.6,3.24,.52,{text:"彌敦道62號",font:HEI,weight:500,height:.09,colour:"#c4c9cc",depth:0});
  for(const [a,b] of [[35.95,36.5],[40.8,41.35]]){if(far){N.bar(black,a,b,0,1.08,-.4,.16);N.bar(coat("#5a3a30"),a,b,1.08,2.92,-.4,.16);}else cases.pier(N,a,b,1.08,2.92,-.4,.16);}
  // handrails of steel tube on the steps
  if(!far){for(const t of [36.9,40.4]){N.put("rail",t,1.12,-.55,"#ffffff",[.024,1.9,.024],Math.PI/2+.24);for(const [d,y] of [[.2,.45],[-1.35,.75]])N.put("rail",t,y,d,"#ffffff",[.022,.95,.022]);}
    // notices of the management on the side of the pier, 2020; strokes for words
    for(const [d,y,h,c,v] of [[-.26,1.95,.36,"#efe9c8",0],[-.02,1.9,.3,"#f4f4f0",1],[-.26,1.52,.34,"#f1f0ea",3],[-.02,1.5,.32,"#efe3a8",2],[-.27,1.18,.26,"#f4f4f0",5]])prints.side(N,prints.paper(c,v),40.8-.004,y,y+h,d-.1,d+.1,false);}
  // A sign that stands out from the wall, `t` to `u` thick, with a face to either side: two walls to write on, outer edge at d1.
  const flag=(w,t,u,d0,d1,y0,y1,m)=>{w.bar(m,t,u,y0,y1,d0,d1);const side=(k,a,b)=>{const p=w.at(k,0,a),q=w.at(k,0,b),f=run([p[0],p[2]],[q[0],q[2]]);f.turn=Math.atan2(-(q[2]-p[2]),q[0]-p[0]);return f;};return [side(t,d0,d1),side(u,d1,d0)];};
  for(const f of flag(N,41.18,41.33,.56,1.75,3.3,4.72,coat("#2b211e"))){if(!far){for(let i=0;i<5;i++)for(let j=0;j<6;j++)f.pane(film("#3a2d28"),.06+i*.23,.06+i*.23+.17,3.35+j*.23,3.35+j*.23+.17,.004);}say(f,.6,4.2,.012,{text:"六福",font:HEI,weight:900,height:.42,colour:"#f4f2ec",...glow,depth:.02});say(f,.6,3.75,.012,{text:"LUKFOOK",font:ARIAL,weight:900,height:.17,width:.88,colour:"#f4f2ec",...glow,depth:.02});}
  // the fire inlet: a white plate at the back of a small recess with a frame of the same steel
  if(!far){const [a,b,c,e]=[40.86,41.29,.42,.98];N.pane(black,a,b,c,e,.164);for(const v of [[a,a+.045,c,e],[b-.045,b,c,e],[a,b,c,c+.045],[a,b,e-.045,e]])N.bar(chrome,...v,.16,.2);N.bar(coat("#e4e4e0"),a+.09,b-.09,.6,.84,.164,.17);say(N,(a+b)/2,.77,.172,{text:"F.S. INLET",font:ARIAL,weight:700,height:.032,colour:"#b3261e",depth:0});say(N,(a+b)/2,.69,.172,{text:"消防入水掣",font:HEI,weight:700,height:.04,colour:"#b3261e",depth:0});}

  // ---- Carnarvon Road, metres from the lane (add 29.8 to z)
  const C=side([-30.5,-29.8],[-30.5,29.7],"c",{lanes:[[33.9,36.7,7.6]],end:48,
    decay:{heavy:.75,peels:[[.3,5.6,6.4,9.9],[9.6,15.6,5,8.1],[17.6,24.4,6.3,8.2],[23.8,31,7.3,10.3],[27.4,33.8,4,7.2],[36.8,41.9,6.2,8.1],[40.9,47.9,8.8,10.4],[47.6,53.6,4.1,7.6],[54.2,59.4,6.2,10.2],[49.9,53.2,8.1,10.4]],
      rusts:[[3.4,8,2.6,.8],[8.3,7,2.2],[15.9,8,3.1,.9],[19.9,4.9,1],[22.9,8,2.9,1.2],[30.1,4.95,1.7],[31.9,8,1.5],[42.2,8,1.6,.8],[45.4,8,3,1],[51.1,8.8,3.3,.9],[54.8,11.8,5.4,.95,"deep"],[51.6,5.2,1.3,.5],[58.6,7.9,2.2,.5]]},
    racks:[[34.35,7.9,["ss","s"]],[28.45,5.2,["d"],1]],
    shops:[[.4,1.7,2.9,far?"v":ways.wayup,null],[2,5.9,2.95,"s",[3.1,3.85,.3,"#a9904c"]],[6.2,10.2,2.95,"s",[3.1,3.85,.3,"#a9904c"]],[10.7,12.6,2.8,["door"],[3,3.7,.3,"#e4e4e0"],{sells:"drinks"}],
      [13.2,17.2,2.9,"s",[3,3.8,.25,"#54504a"]],[17.7,21.8,2.9,"s",[3,3.9,.25,"#6b3a34"]],[22.3,27.6,2.9,"s",[3,3.8,.25,"#3f4a55"]],
      [28.4,33.5,2.95,"S",[3,3.95,.35,"#84343a"]],
      [37.1,41.7,2.75,(...a)=>cases.lees(...a),[2.85,3.98,.35,"#10111a"],{glow:"#cfd2c6",named:1}],
      [42.1,46.4,2.75,["glass","glass",["door",1.05]],[3.05,4.25,.4,"#2a1a17"],{sells:"clothes",window:"figures",figures:5,frame:"#4b2a1e",named:1}],
      [47.8,50.2,2.6,far?"v":ways.salon,null],[50.9,54.9,2.75,"s",[2.9,3.7,.35,"#dcdad4"]],[55.6,59,2.75,"q",null]],
    one:[[2.2,5,"win",3],[6,9.8,"fins",4],[14,18,"fins",4],[18.6,22.6,"fins",4],[23.2,27.2,"fins",4],[29.6,33.2,"win",3],[37.3,41.5,"torsos",3,4.6,6.2],[42.3,46.3,"glass",2,4.65,6.2],[51,52,"win",1,5.2,6.2],[55.7,58.9,"none",2,4.75,6.35]],
    two:[[.6,3.6,"ply",1],[4,9.6,"fins",6],[10.4,14.6,"fins",4],[15.4,19.6,"fins",4],[20.2,24.4,"fins",4],[25,29.2,"fins",4],[29.8,33.2,"fins",3],[37.4,46.2,"fins",8],[50.6,51.5,"win",1,8.8,9.6],[52.2,53.2,"win",1,8.8,9.6],[53.7,54.4,"win",1,8.8,9.6],[55.4,58.8,"louvre",3,7.95,9.6]],
    conds:[[5.5,5.6],[11,5.8],[12,5.1],[12.1,6.4],[13.3,6.9],[16.2,6.9],[21,6.8],[25.5,6.9],[51.7,7.6],[53.4,7.6],[47.9,6.1],[49.4,6.1]],units:[[8.6,9.3],[44.8,9.4],[40.9,8.9]]});
  C.put("pipe",55.22,7.5,.1,"#77675b",[.055,5.6,.055]);
  if(!far)for(const [t,s] of [[3.9,1],[8.2,1]])C.bar(coat("#c2ab63"),t-1.95,t+1.95,4,4.9,0,.22);
  // Lee's, November 2022: a brilliant, the name in script and in characters; over it the older canopy with its scalloped edge
  if(!far)cases.gem(C,37.92,3.44,.5,.356);say(C,39.4,3.43,.36,{text:"Lee's",font:SCRIPT,weight:700,height:.74,width:1.45,colour:"#fdfdfa",...glow});
  "多福珠寶".split("").forEach((q,i)=>say(C,40.52+i*.32,3.62,.36,{text:q,font:KAI,weight:700,height:.31,colour:"#fdfdfa",...glow,depth:.03}));say(C,40.93,3.24,.36,{text:"JEWELLERY CO.,LTD.",font:'Georgia,"Times New Roman",serif',weight:700,height:.15,width:1.28,colour:"#f1f1ec",...glow,depth:.02});say(C,41.6,3.08,.36,{text:"No.3",font:ARIAL,weight:700,height:.06,colour:"#e8e8e4",depth:0});
  board(C,37.1,41.7,[4.1,4.5,.3,"#23242b"]);say(C,38.75,4.3,.31,{text:"LEE'S JEWELLERY",font:ARIAL,weight:700,height:.26,width:2.75,colour:"#a9aab0",depth:0});say(C,40.95,4.3,.31,{text:"多福珠寶",font:HEI,weight:700,height:.27,width:1.25,colour:"#a9aab0",depth:0});
  if(!far)for(let t=37.1;t<41.65;t+=.23)C.quad(film("#23242b"),[[t+.04,4.04],[t+.19,4.04],[t+.23,4.1],[t,4.1]],.3);
  say(C,42.95,3.64,.41,{text:"L",font:SCRIPT,weight:400,height:.72,colour:"#fbfaf4",...glow});say(C,44.75,3.85,.41,{text:"LALWANI",font:'Georgia,"Times New Roman",serif',weight:400,height:.26,spacing:.06,colour:"#a9a39d"});say(C,44.95,3.42,.41,{text:"BESPOKE TAILOR & CLOTHIERS",font:ARIAL,weight:400,height:.14,colour:"#f1efe9",...glow});
  blocks(C,54.9,59.5,3,4.6,.38);TSL(C,54.9,59.5,3.8,.45,1.2);recess(C,55.6,59);
  // walls of pale rough slabs on a dark foot; brown boards only round the light box
  C.pane(STONE,54.9,55.6,.3,3,.06);C.pane(STONE,58.9,59.48,.3,3,.06);C.bar(coat("#4a4845"),54.9,59.48,0,.3,0,.09);C.pane(shine("#7d533a",.1),55.6,58.9,.3,3,.05);
  if(!far){for(const [w,a,b] of [[C,54.9,55.6],[C,58.9,59.48]])for(let i=0,y=.3;y<3;i++){const h=.09+.12*dice("slab",a,i),e=Math.min(3,y+h);w.bar(coat(["#b3ab9d","#a59d8f","#bab3a6","#aca495"][Math.floor(dice("sl",a,i)*4)]),a,b,y,e-.006,.06,.085+.012*dice("so",a,i));y=e;}
    for(let y=.42;y<3;y+=.16)C.bar(film("#66422e"),55.6,58.9,y,y+.008,.05,.052);}
  if(far)C.pane(shine("#cdbb92",.5),56.05,58.45,.7,2.35,.06);else{cases.poster(C,56.05,58.45,.7,2.35,.08,["#8f7a50","#e6d9b4","#f3ead0"],"tsl");for(let t=55.8;t<59;t+=.6)C.put("lit",t,2.97,.2,"#fff2d2",[.1,.02,.1]);}

  // Over the terrace on Carnarvon Road, June 2020: broad black sheets above the windows of the last bays, a lean-to under dark
  // sheets, a grey canvas that sags from bamboo poles, and rust from a broken pipe down the blank wall.
  {
    const U=run([-28.2,-28.4],[-28.2,16.8]),y=k=>10.4+2.907*k,sheet=(t,h,wide,out,c,tilt)=>U.put("awn",t,h,.02,c,[wide,1,out],tilt);
    sheet(42.9,y(1)+2.62,4.7,1.9,"#1f2123",.3);sheet(38.2,y(1)+2.55,3.6,1.5,"#26282a",.34);sheet(33.9,y(2)+2.6,4.2,1.6,"#232527",.3);sheet(24.8,y(1)+2.6,3.9,1.5,"#2a2c2e",.32);sheet(42.9,y(4)+2.6,4.5,1.5,"#242628",.3);
    sheet(42.6,y(0)+2.1,5,2.35,"#22303f",.2);sheet(41.2,y(0)+1.75,2.4,2.5,"#1d1f22",.24);U.bar(coat("#4b4f52"),40.4,45,y(0),y(0)+1.45,1.7,1.78);U.bar(coat("#3b3e41"),40.4,40.5,y(0),y(0)+1.9,0,1.78);
    if(!far){const P=(t,h,d,l,rx,rz,c="#a08a5c")=>U.put("pole",t,h,d,c,[.05,l,.05],rx,0,rz);
      for(let i=0;i<8;i++){const q=dice("bam",i);P(36+i*.62,y(0)+2.1+q*.5,1.5+.7*q,4+q,(q-.5)*.2,(q-.5)*.24);}for(let i=0;i<5;i++)P(38.2,y(0)+1.1+i*.75,1.9+.2*dice("bb",i),5.2,0,Math.PI/2+(dice("bc",i)-.5)*.1);
      for(let i=0;i<5;i++)P(36.4+i*.9,y(0)+3.1,1.1,2.4,Math.PI/2-.2,0);
      for(let i=0;i<9;i++){const q=dice("cv",i),t=36.3+i*.5;U.put("wear",t,y(0)+3.05-.5*Math.sin(i/8*3.1),2+.12*(i%3),["#55585b","#686b6d","#474a4d"][i%3],[1.05,1.2+1.3*q,1.6],-.12+.2*q,0,(q-.5)*.35);}
      U.put("wear",39.9,y(0)+2.5,2.35,"#b9c6d6",[.5,1.9,1.5],.05,0,-.12);U.put("wear",35.8,y(0)+2.2,2.3,"#3a3d40",[1.6,1,2],.3,0,.2);}
    C.put("run",57.3,14.6,.016,"#7a3a18",[1.1,4.6,1]);
  }

  // ---- Mody Road, metres from the Nathan Road corner
  const M=side([30.9,29.7],[27.9,-29.8],"m",{lanes:[[38.4,43.4,7.6]],paint:wallG,
    decay:{heavy:1,peels:[[7,13.4,5.4,8.2],[11,17.6,8.7,10.4],[16.9,23.6,6.2,8.3],[21.5,28.4,4.4,7.4],[27,33.6,7.8,10.4],[32.4,38.2,5.1,7.9],[43.6,50,6.4,9.9],[48.8,54,4.2,7.6],[53,59.4,6.4,8.3]],
      rusts:[[8.1,7.8,2.6,.8],[13.9,8,3.3,1],[18.1,7.9,2,.7],[23.1,8,3.4,1.1],[28.4,4.9,1.4],[31.3,7.9,2.8,.6],[37.4,8,3,1.2],[45.1,7.9,1.7],[49.9,7.9,2.9,.9],[53.9,7.9,2.2,.6],[57.4,8,1.6]]},
    racks:[[13.85,4.3,["ss"]],[15.95,4.3,["d"]],[8.35,4.7,["s","ss"]],[10.95,5.1,["s"]],[23.1,4.7,["ss"]],[25.2,4.7,["d"]],[45.7,5.2,["ss"],1]],
    shops:[[.4,4.6,2.95,(...a)=>ways.corner(...a),[3.05,4.5,.5,"#7d8ea0"],{picture:1,glow:"#6d7a86"}],[4.9,7.9,2.95,(...a)=>ways.corner(...a),[3.05,4.5,.5,"#7d8ea0"],{picture:1,glow:"#6d7a86"}],[8.3,9.7,2.9,far?"v":ways.wayup,null],
      [10.25,11.6,2.45,(...a)=>cases.mouth(...a),null,{glow:"#f0c51e",sill:0}],
      [13.35,17,2.95,(...a)=>cases.store(...a),null,{glow:"#e6ece8",sill:.95}],[19,21.3,2.9,far?["open"]:ways.show("snacks",2,.1),null,{sells:"drinks",lit:true}],
      [21.9,26.3,2.9,"s",[3.1,4.5,.35,"#a8523c"]],[26.9,31.4,2.9,"S",[3.1,4.3,.35,"#2c3036"]],[31.9,37.9,2.9,"s",[3.1,4,.3,"#4a4640"]],
      [43.8,48.2,2.75,"s",[2.95,3.9,.35,"#c9a83c"]],[48.7,52.8,2.8,"s",[2.95,3.95,.35,"#26282c"]],[53.5,59.1,2.9,far?["glass","glass","glass"]:ways.show("bags",1),[3.05,4.1,.3,"#dedfdc"],{sells:"nothing"}]],
    one:[[9,12,"fins",3],[13.3,17.3,"fins",4],[18.4,22.4,"fins",4],[23.2,27.2,"fins",4],[28,32,"fins",4],[32.8,37.4,"fins",4],[44.2,48,"fins",4],[53.6,59,"glass",3]],
    two:[[1.6,7,"fins",5],[7.8,11.2,"fins",3],[13.4,18.4,"fins",5],[19.2,24.2,"fins",5],[25,30,"fins",5],[30.8,37.6,"fins",6],[44,48.6,"fins",4],[49.4,52.6,"fins",3],[53.4,58.8,"fins",5]],
    conds:[[18.7,5.6],[20.1,4.9],[23.6,7.4],[26.9,5.9],[48.6,5.9],[50.6,5.5],[31.5,6.1],[35.2,6]],units:[[19.6,6.3],[22.6,9.3],[56.2,9.1]]});
  M.bar(coat("#5f6862"),-.35,5.4,5,7.35,.02,.75);M.pane(F.PANE.K,.1,5,5.3,7.05,.79);                       // the big framed box over the corner
  N.bar(coat("#5f6862"),59.4,61.75,5,7.35,.21,.75);
  // JHC, June 2022: two lit yellow boards, striped jambs beside the stair, a steel gate, a pipe covered in stickers
  const YEL=far?shine("#e6bd00",.5):prints.plain("#f0c800"),blue={colour:"#1c6fb0"};
  board(M,9.95,12.92,[3.5,4.92,.45,"#c9a90e"]);M.pane(YEL,9.99,12.88,3.54,4.88,.48);board(M,9.98,11.88,[2.95,3.46,.32,"#c9a90e"]);M.pane(YEL,10.01,11.85,2.98,3.43,.35);
  ["日","本","城"].forEach((q,i)=>say(M,10.43+i*.52,4.24,.485,{text:q,font:HEI,weight:600,height:.5,...blue,depth:0}));say(M,12.28,4.23,.485,{text:"JHC",font:'"Avenir Next","Century Gothic",Futura,Arial,sans-serif',weight:500,height:.44,width:.88,...blue,depth:0});
  // a paler blue wave across the second character and across the H
  if(!far)for(const [t,wide] of [[10.95,.36],[12.24,.4]])for(let i=0;i<10;i++){const f=k=>[t+wide*(k/10-.5),4.21+.045*Math.sin(k/10*Math.PI*1.7-.5)],q=k=>.034*Math.sin(Math.PI*(.12+.76*k/10)),[a,c]=f(i),[b,e]=f(i+1);M.quad(film("#5fb4e6",3),[[a,c-q(i)],[b,e-q(i+1)],[b,e+q(i+1)],[a,c+q(i)]],.5);}
  say(M,10.95,3.2,.355,{text:"jhceshop.com",font:'"Arial Rounded MT Bold",Arial,sans-serif',weight:700,height:.21,width:1.45,...blue,depth:0});
  M.pane(YEL,9.98,11.88,2.45,2.95,.14);for(const [a,b] of [[9.98,10.25],[11.6,11.88]]){M.bar(coat("#e9bf18"),a,b,0,2.95,0,.14);if(!far)for(let i=0;i<3;i++)M.bar(coat("#e9e6dc"),a+.03+i*.09,a+.07+i*.09,0,2.4,.14,.15);}
  if(!far){for(const [u,v,c] of [[10.35,11.5,"#7d8f98"],[10.42,10.8,"#e07a2c"],[10.86,11.16,"#d8b92c"],[11.2,11.42,"#b84a6a"]])M.pane(film(c,c==="#7d8f98"?1:2),u,v,2.52+(c==="#7d8f98"?0:.05),2.88-(c==="#7d8f98"?0:.07),.143+(c==="#7d8f98"?0:.004));}
  M.bar(coat("#4a3f36"),11.92,12.78,0,2.55,0,.04);M.bar(coat("#5c4d41"),11.98,12.72,.1,1.15,.04,.07);M.bar(coat("#5c4d41"),11.98,12.72,1.2,2.4,.04,.07);
  if(!far){for(const [t,y,h] of [[12.35,1.95,.24],[12.12,1.6,.26],[12.35,1.6,.26],[12.57,1.6,.26],[12.38,.95,.2]])M.pane(film("#d6d4cb"),t-.09,t+.09,y,y+h,.074);for(let i=0;i<16;i++){const q=dice("stk",i);M.put("lit",13.03+.02*(q-.5),.7+i*.13,.235,["#b9574f","#d8d3c6","#5f8aa8","#c9b34a","#8f8c84"][Math.floor(q*5)],[.09,.07+.05*q,.01]);}}
  M.put("pipe",13.03,2.4,.15,"#a8877c",[.08,4.8,.08]);
  for(const f of flag(M,12.95,13.02,.2,.68,3.52,3.98,YEL))say(f,.24,3.75,.01,{text:"JHC",font:ARIAL,weight:700,height:.16,width:.36,...blue,depth:0});
  // 7-Eleven, June 2022: three stripes on a white board that run on after the mark; a sill of sheet steel over dark tiles
  board(M,13.25,21.35,[3.15,4.1,.4,"#e6e7e4"]);for(const [y,h,c] of [[3.85,.15,"#e4602f"],[3.5,.24,"#1d7746"],[3.22,.15,"#c62f36"]])for(const [a,b] of [[13.27,16.72],[17.78,21.33]])M.bar(shine(c,.25),a,b,y,y+h,.4,.43);
  M.bar(coat("#c8492a"),17.02,18.88,0,3.1,0,.12);M.bar(coat("#d9593a"),17.12,18.78,.95,2.95,.12,.15);M.bar(coat("#1d5a3c"),17.5,18.4,1.24,2.28,.15,.18);M.pane(shine("#eef0ec",.4),17.58,18.32,1.32,2.2,.21);
  // a foot of dark grey brick with pale louvres, a sheet of brushed steel sloping from it to the glass
  M.bar(coat("#34363c"),13.3,17.05,0,.62,0,.16);M.quad(brushed,[[13.3,.62],[17.05,.62],[17.05,.96],[13.3,.96]],.17);
  if(!far){for(let j=0;j<8;j++){M.pane(film("#1f2125"),13.3,17.05,j*.077+.07,j*.077+.077,.162);for(let t=13.3+(j%2)*.12;t<17;t+=.48)M.pane(film("#1f2125"),t,t+.007,j*.077,j*.077+.077,.163);}
    for(const [a,b] of [[13.5,14.2],[14.9,16.1],[16.4,16.95]]){M.pane(film("#c9cac6",2),a,b,.16,.48,.166);for(let y=.19;y<.46;y+=.045)M.pane(film("#6d6f70",3),a+.03,b-.03,y,y+.016,.168);}
    cases.seven(M,17.25,3.63,.82,.405);cases.seven(M,17.95,1.77,.62,.215);
    for(const f of flag(M,18.88,19.04,.45,1.35,3.02,3.92,coat("#1d5a3c"))){f.pane(shine("#eef0ec",.4),.06,.84,3.08,3.86,.03);cases.seven(f,.45,3.47,.62,.036);}
    // the round sign of its coffee counter under it
    for(const f of flag(M,18.93,18.99,.61,1.13,2.31,2.83,coat("#e9e9e6")).map((f,i)=>[f,i]))cases.cafe(f[0],.26,2.57,.44);
    // short steel barriers one after another on a dark stone step, none before the door
    M.bar(coat("#2b2c30"),13.3,18.8,.02,.16,.1,.72);for(const [a,b] of [[13.4,14.5],[14.75,16.6],[16.85,18.6]]){const y0=.16,tube=(u,v,y,r=.022)=>M.put("rail",(u+v)/2,y,.55,"#ffffff",[r,v-u,r],0,0,Math.PI/2);tube(a,b,1.02,.026);for(const y of [.32,.42,.52])tube(a,b,y);for(const t of [a,b])M.put("rail",t,(y0+1.04)/2,.55,"#ffffff",[.026,1.04-y0,.026]);}}

  // ---- The lane behind (Bristol Avenue), metres from Mody Road
  const L=side([27.9,-29.8],[-30.5,-29.8],"l",{lanes:[[31.9,36.1,7.6]],
    decay:{heavy:.9,peels:[[8.2,14.6,5.9,8.2],[14.4,20.8,4.2,7.6],[20,27,6.4,10.3],[26.4,31.8,5,8.1],[36.2,42.6,6,9.9],[41,47.6,4.9,8.2],[49.4,56,6.5,10.2]],rusts:[[10,8,3,.9],[15.7,8,2.4],[21.3,8,3.2,1],[26.7,8,1.8],[37.6,8,2.6,.8],[44.1,8,3,1],[49.9,8,3.4,.8],[55.2,8,1.7]]},
    racks:[[8.75,4.45,["ss","s"]],[45.95,5,["ss","ss"],1],[48.2,5,["d"],1]],
    shops:[[.5,8.1,3.1,["glass",["door",1.6],"glass","glass"],[3.2,4.3,.35,"#16171a"],{sells:"bags",frame:"#17181a",named:1}],[9.1,13.2,2.9,"s",[3,3.9,.3,"#2a332c"]],[13.7,18.1,2.9,far?["glass","glass"]:ways.show("clothes",2),[3,3.7,.3,"#d9d7cf"],{sells:"nothing"}],[18.5,21.8,2.9,far?"v":ways.wayup,[3,3.8,.3,"#23262b"]],
      [22.5,27.4,2.9,["glass",["door",1.1],"glass"],[3.2,3.75,.3,"#393a3c"],{sells:"food",frame:"#1b1c1d",grid:[3,3]}],[27.9,31.5,2.95,"s",[3.2,4.2,.35,"#5d6b7c"]],
      [36.5,40,2.95,"s",[3.05,4.1,.35,"#1d1e20"]],[42,45.2,2.75,"s",[2.95,4.9,.4,"#8a3a40"]],[45.8,49.4,3.4,far?"v":ways.wayup,null],[50,53.8,3,"s",[3.6,4.4,.35,"#a9904c"]],[54.2,58,3,"s",[3.6,4.4,.35,"#a9904c"]]],
    one:[[.6,4.4,"glass",2],[5,8.4,"glass",2],[9.2,13.2,"fins",4],[13.8,17.8,"fins",4],[18.4,22,"fins",3],[22.6,27.4,"grille",6,4.1,5.9],[28,31.4,"fins",3],[36.8,40.4,"fins",3],[41,45,"win",4],[50.4,57.8,"glass",4,5,6.4]],
    two:[[.6,4.6,"fins",4],[5.2,9,"fins",4],[9.6,14.6,"fins",5],[15.2,20.2,"fins",5],[20.8,25.6,"fins",5],[26.2,31.4,"fins",5],[36.6,41.4,"fins",5],[42,47,"fins",5],[47.6,52.6,"fins",5],[53.2,58,"fins",5]],
    conds:[[8.7,6.4],[7.6,6.7],[10.2,5.3],[14.5,6.7],[16.5,6.8],[19,6.6],[45.2,5.9],[49.2,7.1],[54.4,5.9]],units:[[5.6,9.5],[10.6,9.4],[14.1,9.4],[24.6,6.9],[29.6,6.8],[39,6.9]]});
  say(L,4.4,3.75,.36,{text:"mendoza",font:ARIAL,weight:700,height:.24,colour:"#eceae4",...glow});
  board(L,31.7,36.3,[3.3,4.5,.45,"#1b1c1e"]);say(L,34,4.07,.47,{text:"美麗都大廈",font:KAI,weight:700,height:.4,spacing:.16,colour:"#c9cdd0",finish:"steel",sideFinish:"steel"});say(L,34,3.6,.47,{text:"MIRADOR MANSION",font:ARIAL,weight:700,height:.18,spacing:.04,colour:"#d3d7d9",finish:"steel",sideFinish:"steel"});
  for(let i=0;i<9;i++)L.bar(tiled,31.9,36.1,4.9+i*.24,4.98+i*.24,-.1,.05);
  // the bare black boards over the ways in from the two side streets
  board(C,33.7,36.9,[3.1,4.2,.4,"#1b1c1e"]);board(M,38.2,43.6,[3.1,4.2,.45,"#1b1c1e"]);

  if(!far)window.miradorArcade({T,F,parent,box,front,pierce,board,say,cond,letters,cases,shine,materials:{wallM,steel,black,shutterM,coat},prints});
  shop.finish(parent);letters.finish(parent);prints?.finish();
  return {wallM,wallG,walls:{N,C,M,L},steel,beam};
};
