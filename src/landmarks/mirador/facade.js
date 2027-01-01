// The upper walls of Mirador Mansion: windows, and everything the flats have hung outside them.
// Kind and place of each thing come from counts.js; the look of each kind from photographs of 2014 and 2017.
// Same walls, windows and things at every distance; close/flats.js only swaps in finer shapes.
window.miradorFacade=({T,root,hk,far,rooms,clad,group,rise,base,storeys})=>{
  const std=(color,roughness=.85,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  // One fixed number in 0..1 for each set of keys, so that nothing changes between the three models.
  const dice=(...k)=>{let h=2166136261;for(const c of k.join("/"))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>13;h=Math.imul(h,1274126177);return ((h^h>>>16)>>>0)/4294967296;};
  const pick=(list,...k)=>list[Math.floor(dice(...k)*list.length)];

  const sheets=new Map(),crowd=new Map(),o=new T.Object3D(),m4=new T.Matrix4(),tint=new T.Color();
  function face(m,a,b,c,d,shade=1){
    const tone=m.tone;if(tone)m=m.base;                      // a colour of a shared material: from afar all boards are one mesh
    if(!sheets.has(m))sheets.set(m,{p:[],c:[]});
    const s=sheets.get(m);s.p.push(...a,...b,...c,...a,...c,...d);
    if(m.vertexColors)for(let i=0;i<6;i++)tone?s.c.push(tone.r*shade,tone.g*shade,tone.b*shade):s.c.push(shade,shade,shade);
  }
  // Boxes [x0,x1,y0,y1,z0,z1,colour] and ready shapes [geometry, colour] joined into one coloured shape.
  function shape(parts){
    const p=[],n=[],c=[];
    for(const part of parts){
      let g=part[0],col=part[1];
      if(typeof g==="number"){const [x0,x1,y0,y1,z0,z1,k]=part;g=new T.BoxGeometry(x1-x0,y1-y0,z1-z0);g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);col=k;}
      if(g.index)g=g.toNonIndexed();
      p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);tint.set(col);
      for(let i=0;i<g.attributes.position.count;i++)c.push(tint.r,tint.g,tint.b);
    }
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("normal",new T.Float32BufferAttribute(n,3));g.setAttribute("color",new T.Float32BufferAttribute(c,3));return g;
  }
  const casing=std("#ffffff",.6,.05,{vertexColors:true}),cloth=std("#ffffff",.95,0,{side:T.DoubleSide}),sheet=std("#ffffff",.85,.05,{side:T.DoubleSide,vertexColors:true});

  // ---- shapes: back against the wall at z 0, looking out along +z ---------------------------
  const D="#2b2d2d",G="#8b8a84",W="#ffffff",S="#6a6760";
  const fine=!far&&window.miradorFlats?window.miradorFlats({T,shape}):{};
  const SHAPES={
    ac:[casing,()=>shape([[-.31,.31,-.21,.21,-.1,.52,W],[-.25,.25,-.16,.15,.52,.53,S],[-.315,.315,-.12,.12,.2,.46,"#a19f98"]])],
    split:[casing,()=>shape([[-.42,.42,-.29,.29,.1,.42,W],[-.33,.17,-.23,.23,.42,.43,S],[-.4,-.35,-.34,-.29,0,.5,G],[.35,.4,-.34,-.29,0,.5,G]])],
    awn:[sheet,()=>shape([[-.5,.5,-.02,.02,0,1,W]])],
    elbow:[casing,()=>shape([[-.08,.08,-.08,.08,-.05,.2,W],[-.08,.08,-.36,-.02,.12,.27,W]])],
    rack:[casing,()=>shape([[-1.5,-1.46,-.02,.02,0,1.1,G],[1.46,1.5,-.02,.02,0,1.1,G],[-1.7,1.7,-.015,.015,.6,.63,G],[-1.7,1.7,-.015,.015,1,1.03,G]])],
    wear:[cloth,()=>{const g=new T.PlaneGeometry(1,1,1,1);g.translate(0,-.5,0);return g;}],
    sash:[casing,()=>shape([[0,.06,-.6,.6,-.02,.02,W],[.46,.52,-.6,.6,-.02,.02,W],[0,.52,.54,.6,-.02,.02,W],[0,.52,-.6,-.54,-.02,.02,W]])],
    cage:[casing,()=>shape([[-1.4,1.4,-1.05,-.98,0,.8,W],[-1.5,1.5,.75,.8,-.05,.95,"#c4c8c2"],...Array.from({length:8},(_,i)=>[-1.4+i*.4-.02,-1.4+i*.4+.02,-1,.78,.77,.8,W])])],
    leaf:[casing,()=>shape([[new T.IcosahedronGeometry(.3,0),W]])],
    dish:[casing,()=>shape([[new T.ConeGeometry(.42,.14,12,1).rotateX(-Math.PI/2).translate(0,0,.5),W],[-.03,.03,-.4,.05,0,.5,G]])],
    pole:[casing,()=>shape([[-.5,.5,-.5,.5,-.5,.5,W]])],
    pipe:[casing,()=>{const g=new T.CylinderGeometry(1,1,1,far?5:12,1,true);return shape([[g,W]]);}]
  };
  SHAPES.plainsplit=SHAPES.split;Object.assign(SHAPES,fine);
  const near={};                                          // shapes only the close model has
  for(const k of Object.keys(fine))if(!["ac","split","awn","elbow","rack","wear","sash","cage","leaf","dish","pole","pipe"].includes(k))near[k]=1;

  function wall(p,q){
    const len=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/len,(q[1]-p[1])/len],n=[-u[1],u[0]],basis=new T.Matrix4().set(u[0],0,n[0],p[0],0,1,0,0,u[1],0,n[1],p[1],0,0,0,1);
    const at=(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d];
    const w={len,at,
      quad(m,pts,d=0,shade){face(m,...pts.map(([t,y])=>at(t,y,d)),shade);},
      pane(m,a,b,y0,y1,d=0,shade){if(b-a>.004&&y1-y0>.004)face(m,at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d),shade);},
      flat(m,a,b,y,d0,d1,up,shade){up?face(m,at(a,y,d1),at(b,y,d1),at(b,y,d0),at(a,y,d0),shade):face(m,at(a,y,d0),at(b,y,d0),at(b,y,d1),at(a,y,d1),shade);},
      cheek(m,t,y0,y1,d0,d1,right,shade){right?face(m,at(t,y0,d1),at(t,y0,d0),at(t,y1,d0),at(t,y1,d1),shade):face(m,at(t,y0,d0),at(t,y0,d1),at(t,y1,d1),at(t,y1,d0),shade);},
      bar(m,a,b,y0,y1,d0,d1){w.pane(m,a,b,y0,y1,d1);if(far)return;w.flat(m,a,b,y1,d0,d1,true);w.flat(m,a,b,y0,d0,d1,false);w.cheek(m,a,y0,y1,d0,d1,false);w.cheek(m,b,y0,y1,d0,d1,true);},
      put(key,t,y,d,color="#ffffff",size=1,rx=0,ry=0,rz=0){
        if(!SHAPES[key])return;
        if(!crowd.has(key))crowd.set(key,[]);
        o.position.set(t,y,d);o.rotation.set(rx,ry,rz);Array.isArray(size)?o.scale.set(...size):o.scale.setScalar(size);o.updateMatrix();
        crowd.get(key).push([m4.clone().multiplyMatrices(basis,o.matrix),color]);
      }};
    return w;
  }

  // ---- materials -----------------------------------------------------------------------------
  const paint=color=>std(color,.92,0,{vertexColors:true});
  const PALE=paint("#c1c1bd"),WARM=paint("#bcbcb7"),MAUVE=paint("#7f7476"),WHITE=paint("#d1d0ce"),BLUE=paint("#b2b4b4");
  const frames={a:std("#a6a59d",.5,.25),w:std("#d3d5d3",.55,.05),b:std("#5f5a50",.5,.25),g:std("#3b4844",.5,.2)};
  const post=std("#8f8f8e",.92),board=std("#b5b4ac",.9),sill=std("#d2d1cb",.9),line=std("#a9abab",.8);
  const cloths=(...c)=>c.map(h=>{const k=new T.Color(h);return [k.r,k.g,k.b].map(v=>1.1*Math.sqrt(v));});
  const PANE={};
  for(const [k,[tone,hang,col,glass,sky,up,town,mirror]] of Object.entries({
    K:["#30363a",[.25,.10,.08,.10],cloths("#77756f","#8b877c","#666a6c","#9a978e"),[.62,.68,.68],"#7f8a91","#59646c","#35393c",.12],
    W:["#878e8a",[.08,.32,0,.58],cloths("#d2d2c9","#c6c8bd","#bdb9ac","#dad8ce"),[.82,.87,.83],"#aab3b4","#8a9395","#66696a",.16],
    G:["#5f716c",[.2,.3,.1,.3],cloths("#b9ccc2","#a7bfb5","#cdd6cb","#8fa9a0"),[.66,.78,.72],"#8fa19d","#667a75","#42504c",.15],
    N:["#6b7073",[.1,.12,.63,.08],cloths("#c6c4bb","#b9b8ae","#d3d1c9","#aeb0ab"),[.80,.88,.90],"#a0adb5","#7f8c96","#54595e",.12],
    Y:["#7b7362",[.2,.25,.05,.45],cloths("#cdbf9d","#b9a888","#d8cfb8","#a5977d"),[.92,.9,.82],"#aeb2b0","#8f9391","#5f5e58",.12],
    B:["#456a80",[.05,.1,0,.8],cloths("#5d7f96","#7891a0","#4f7088","#8a9ca8"),[.62,.74,.82],"#8ea1ad","#66798a","#3d4953",.14]})){
    const m=std(far?tone:"#2a3033",.14,.05);
    if(rooms)rooms(m,"home",{hang,cloth:col,glass,lit:.2,power:.4,mirror:.03});
    PANE[k]=clad.glass(m,{sky,up,town,mirror,pane:[.55,1.3],joint:0,tilt:.7,bow:.4,roofs:24});
  }
  const deep=std("#1f2224",.95);

  const SILL=1.08,HEAD=2.36,IN=.15;
  // One window: lights side by side between a and b, `k` the frame, `mix` the kinds of pane, `turn` the hopper lights on top.
  function window_(w,a,b,y0,y1,n,k,mix,key,{wide=0,turn=.3}={}){
    const m=frames[k],f=-IN+.05,back=-IN,t=.05,ws=Array.from({length:n},(_,i)=>wide&&i%3===1?wide:1),sum=ws.reduce((s,v)=>s+v,0),split=y1-(y1-y0)*.3;
    const post=(l,r,left,right)=>{w.pane(m,l,r,y0+t,y1-t,f);if(far)return;if(left)w.cheek(m,l,y0+t,y1-t,back,f,false);if(right)w.cheek(m,r,y0+t,y1-t,back,f,true);};
    w.pane(m,a,b,y0,y0+t,f);w.pane(m,a,b,y1-t,y1,f);if(!far){w.flat(m,a,b,y0+t,back,f,true);w.flat(m,a,b,y1-t,back,f,false);}post(a,a+t,0,1);post(b-t,b,1,0);
    let x=a;ws.forEach((v,i)=>{const e=x+(b-a)*v/sum,l=x+(i?t*.4:t),r=e-(i<n-1?t*.4:t),pane=PANE[dice(key,i,"p")<.66?mix:pick("KKKGWNY",key,i)];
      if(i)post(x-t*.4,x+t*.4,1,1);
      if(turn&&(wide?i%3!==1:dice(key,"t")<turn)){w.pane(m,l,r,split-t*.4,split+t*.4,f);if(!far){w.flat(m,l,r,split+t*.4,back,f,true);w.flat(m,l,r,split-t*.4,back,f,false);}}
      w.pane(pane,l,r,y0+t,y1-t,back+.01);x=e;});
  }
  // An opening in a wall of paint m: its four sides.
  function reveal(w,m,a,b,y0,y1,shade,deepness=IN){w.flat(m,a,b,y0,-deepness,0,true,shade);w.flat(m,a,b,y1,-deepness,0,false,shade*.8);w.cheek(m,a,y0,y1,-deepness,0,true,shade*.9);w.cheek(m,b,y0,y1,-deepness,0,false,shade*.9);}

  const AC={w:["#cfcbc0","#c6bfae","#d6d4cc","#bfb7a4"],W:["#e6e6e2","#dedfdc"],r:["#b0a692","#a89a84","#a39a8b"],B:["#d4d1c7","#c9c1ae"],q:["#8f938f","#7d8283"],p:["#c3a0a2","#b98f93"]};
  const SHEET=["#cfcbc2","#948873","#6f6455","#414345","#a5694a","#9fb0ba"],WEAR=["#cfd4da","#31425e","#8a2f35","#e0ded6","#5f7f9e","#c5a24d","#4a4a4e","#b9808d","#6d8a70","#e6e4de"],HUNG={3:"#3f7a5c",5:"#7b3a40",7:"#a86f3e"};
  // A stain running down from (t, y): [width, length, colour, strength]
  const run=(w,t,y,wide,long,color)=>w.put("run",t,y,.012,color,[wide,long,1]);

  // One thing hung out. `x` is where along the wall, `y` the floor of its storey, [a,b] the opening it belongs to.
  function thing(w,kind,num,x,y,a,b,key){
    const j=dice(key,kind,x.toFixed(2)),j2=dice(key,x.toFixed(2),"b"),span=b-a;
    if("wWrBqp".includes(kind)){
      const size=(kind==="B"?1.25:1)*(.88+.14*j),low=j2<.3?.25+j*.35:0,h=.21*size,py=y+HEAD-h-.02-low;
      w.put("ac",x,py,0,pick(AC[kind],key,x.toFixed(2)),[size,size,size*(.88+.3*j2)],0,0,0);
      if(near.arm)w.put("arm",x,py-h,0,j<.4?"#8a5f43":"#8f8f8b",[size,1,1]);
      if(near.hose&&j<.6)w.put("hose",x+.2*size,py-h,0,"#d9d8d2",[j2<.5?1:-1,.75+j2*.6,1]);
      run(w,x,y+SILL-.05,.5,.55+.5*j,j2<.35?"#6d4a33":"#474a4b");
    }else if(kind==="s"){
      const py=y+.36+(j-.5)*.16;w.put("split",x,py,0,pick(["#d9d8d1","#cdc8ba","#d2d2cd","#c0b8a4","#e0e0dc"],key,x.toFixed(2),"c"),.96+.12*j2);
      if(near.trunk)w.put("trunk",x+.36,py+.2,0,"#d8d7d0",[1,.6+j*.5,1]);
      run(w,x,py-.3,.8,.6+.6*j,j2<.5?"#75503a":"#515354");
    }else if(kind==="A"){
      const out=(key.startsWith("north")?1.2:.95)+.4*j,tilt=.2+.38*j2,wide=Math.min(span+.1,span*(.92+.12*j));
      w.put("awn",(a+b)/2,y+HEAD+.16+.1*j,.01,SHEET[num],[wide,1,out],tilt,0,(j-.5)*.035);
      if(near.strut)for(const s of [-.42,0,.42])w.put("strut",(a+b)/2+s*wide,y+HEAD+.12,.02,"#6f6a62",[1,1,out],tilt);
      for(const s of [-.3,.05,.33])run(w,(a+b)/2+s*wide,y+HEAD+.12,.7,.5,"#5a4a3e");
      if(j<.6)w.put("wear",(a+b)/2+(j2-.5)*span*.6,y+HEAD+.12-out*.4*Math.sin(tilt),out*.5,"#e4e2db",[.5,.4,1],tilt-1.45,0,j*2);   // rags and plastic lying on it
    }else if(kind==="e"){w.put("elbow",x<(a+b)/2?a+.14:b-.14,y+HEAD-.06,-.04,"#e4e4e0",.85+.3*j);}
    else if(kind==="o"){w.put("sash",x,y+(SILL+HEAD)/2,-.05,"#d2d4d2",[1,.98,1],0,-.7-.9*j);}
    else if(kind==="l"){
      const c=(a+b)/2,py=y+SILL+.75;w.put("rack",c,py,0,"#ffffff",[Math.min(1.15,span/3.5),1,1]);
      const n=4+Math.floor(j*5);for(let i=0;i<n;i++){const q=dice(key,"l",i),wd=.32+.3*q;w.put(near.shirt&&i%3?i%3===1?"shirt":"trouser":"wear",Math.min(b-.25,Math.max(a+.25,x+(i-(n-1)/2)*.42)),py,.62+(i%2)*.4,WEAR[Math.floor(q*WEAR.length)],[wd,.45+.5*dice(key,i,"h"),1],0,(q-.5)*.5);}
    }else if(kind==="g"){
      w.put("pole",x,y+SILL-.02,.32,"#8b8a83",[1.5,.09,.5]);
      for(let i=0;i<6;i++){const q=dice(key,"g",i);w.put("leaf",x-.6+i*.24,y+SILL+.22+q*.25,.3+q*.2,pick(["#4d6e35","#5e823d","#3c5a30"],key,i),.7+.7*q,q*3,q*5);}
    }else if(kind==="t"){w.put("wear",x,y+HEAD-.02,.12,HUNG[num]??"#7b3a40",[1.5,1.15,1],.08);}
    else if(kind==="k"){w.put("cage",(a+b)/2,y+1.55,0,"#4d6b57",[Math.min(1.2,span/2.9),1,1]);}
    else if(kind==="D"){   // bamboo poles and a blue sheet
      for(let i=0;i<7;i++){const q=dice(key,"D",i);w.put("pole",x-.9+i*.33,y+1.1+q*.3,.5+q*.4,i%3?"#a58f62":"#8b7a55",[.05,2.4+q,.05],(q-.5)*.5,0,(q-.4)*.9);}
      w.put("wear",x,y+1.5,.6,"#4e6c93",[1.3,.8,1],.3,.2,.1);
    }else if(kind==="a"){w.put("dish",x,y+HEAD-.35,.05,"#dcdad2",1,-.4,.5);}
    else if(kind==="v"){for(let i=0;i<3;i++){const c=y+HEAD-.18-i*.52;w.pane(deep,x-.38,x+.38,c-.11,c+.11,.006);w.bar(sill,x-.4,x+.4,c-.15,c-.11,0,.05);}}
  }
  const things=(w,text,y,a,b,spot,key)=>{for(const [,k,n] of text.matchAll(/([a-zA-Z])(\d)/g))thing(w,k,+n,spot(+n),y,a,b,key);};

  // ---- a wall of bays: edges along the wall, one paint a bay, rows from counts.js, `top` the floor of the first row
  function bays(w,edges,paints,rows,name,{top=base+(storeys-1)*rise,low=0,pipes=true,pier=0}={}){
    rows.forEach((row,r)=>{const y=top-r*rise;row.forEach((cell,b)=>{
      const m=paints[b],a=edges[b],z=edges[b+1],key=name+r+"_"+b,style=cell[0],shade=.93+.1*dice(key),l=a+.17,e=z-.17,last=r===rows.length-1;
      w.pane(m,a,z,y+(last?low:HEAD-rise),y+SILL,0,shade);if(!r)w.pane(m,a,z,y+HEAD,y+rise,0,shade);
      const S=y+SILL,H=y+HEAD,q=dice(key,"f"),mix=pick(style==="c"?"WWWNY":style==="d"?"KKK":"KKKKWWGNNGYYKB",key,"mix");
      const cells=style==="n"?[[l,(l+e)/2-.2],[(l+e)/2+.2,e]]:style==="i"?(q<.5?[[l,l+(e-l)*.38],[l+(e-l)*.55,e]]:[[l,l+(e-l)*.5],[l+(e-l)*.72,e]]):[[l,e]];
      let t=a;for(const [c0,c1] of cells){w.pane(m,t,c0,S,H,0,shade);reveal(w,m,c0,c1,S,H,shade,style==="d"?.28:IN);t=c1;
        if(style==="d"){w.pane(PANE.K,c0,c1,S,H,-.27);if(q<.6)w.bar(frames.b,(c0+c1)/2-.03,(c0+c1)/2+.03,S,H,-.2,-.12);}
        else{const n=style==="f"?4:style==="n"||style==="i"?3:6+Math.floor(q*3);
          window_(w,c0,c1,S,H,n,style==="f"?"w":style==="n"?pick("wwag",key,"k"):pick("aaaaabg",key,"k"),mix,key+c0.toFixed(1),style==="f"||style==="n"&&q<.6?{wide:1.9,turn:1}:{turn:.45});}
        w.bar(sill,c0-.06,c1+.06,S-.07,S,0,.05);
        run(w,c0+.2,S-.07,.45,.7,"#54585a");run(w,c1-.3,S-.07,.6,.5+q*.6,"#54585a");
      }
      w.pane(m,t,z,S,H,0,shade);
      // the thin drain under the sill, clipped to the wall
      const d0=a+.2+.5*dice(key,"d"),d1=z-.2-.4*dice(key,"e"),dy=S-.44+.06*q;w.bar(line,d0,d1,dy,dy+.045,.05,.095);
      if(dice(key,"patch")<.3)w.put("patch",a+.6+q*2.4,y+.05+q*.4,.008,q<.5?"#e2e2dd":"#8d9193",[1+q,.5+q*.4,1]);
      if(near.wire&&dice(key,"w")<.4)w.put("wire",a+.1,y+SILL-.12-.5*dice(key,"w2"),.05,"#3a3b3d",[z-a,.5+dice(key,"w3"),1]);
      things(w,cell.slice(1),y,l,e,n=>a+(z-a)*Math.min(.92,Math.max(.09,(n+.5)/10)),key);
    });});
    const H=(rows.length-1)*rise+rise-low,y0=top-(rows.length-1)*rise+low;
    if(pier)edges.forEach((t,i)=>{const s=i===0?pier/2:i===edges.length-1?-pier/2:0;w.bar(post,t+s-pier/2,t+s+pier/2,y0,y0+H,0,.1);});
    if(pipes)edges.forEach((t,i)=>{const s=i===0?.12:i===edges.length-1?-.12:0;
      w.put("pipe",t+s-.06,y0+H/2,.13,"#989694",[.085,H,.085]);w.put("pipe",t+s+.1,y0+H/2,.09,"#a5a3a0",[.04,H,.04]);
      if(near.collar)rows.forEach((_,r)=>{const y=top-r*rise;w.put("collar",t+s-.06,y+.5,.13,"#8a8886");w.put("collar",t+s-.06,y+1.95,.13,"#8a8886");if(i&&dice(name,i,r)<.7)w.put("branch",t+s-.06,y+SILL-.42,.09,"#a3a19e",[dice(name,i,r,2)<.5?1:-1,1,1]);});
    });
  }
  // ---- a plain wall with single windows
  function plain(w,m,rows,name,{top=base+(storeys-1)*rise,low=0,high=0,drains=[],ledge=null,k="g"}={}){
    rows.forEach((row,r)=>{const y=top-r*rise,S=y+SILL,H=y+HEAD,key=name+r,last=r===rows.length-1,wins=[],loose=[];
      for(const c of row){const g=c.match(/^(\d+)-(\d+)(.*)$/);g?wins.push([g[1]/10,g[2]/10,g[3]]):loose.push(c);}
      wins.sort((a,b)=>a[0]-b[0]);w.pane(m,0,w.len,y+(last?low:HEAD-rise),S);if(!r)w.pane(m,0,w.len,H,y+rise+high);
      let t=0;for(const [a,b,more] of wins){const q=dice(key,a),W=b-a;w.pane(m,t,a,S,H);reveal(w,m,a,b,S,H,1,more.startsWith("x")?.28:IN);t=b;
        if(more.startsWith("x")){w.pane(deep,a,b,S,H,-.27);w.put("flake",(a+b)/2,H+.03,.01,"#8d877c",[W*1.5,.55,1]);w.put("flake",(a+b)/2,S-.08,.01,"#8d877c",[W*1.3,.6,1],Math.PI,Math.PI);run(w,(a+b)/2,S,W*.9,1.2+q,"#6a5a4c");things(w,more.slice(1),y,a,b,n=>a+W*n/10,key+a);continue;}
        window_(w,a,b,S,H,W<.75?1:W<1.35?2:3,pick(k+"gab",key,a,"k"),more.startsWith("c")?"W":pick("KKKGN",key,a),key+a,W>1.35?{wide:1.8,turn:q<.4?1:0}:{turn:.4});
        w.bar(sill,a-.06,b+.06,S-.07,S,0,.05);run(w,(a+b)/2,S-.07,W*.9,.8+q,"#6a6257");
        things(w,more,y,a,b,n=>a+W*Math.min(.8,Math.max(.2,(n+.5)/10)),key+a);}
      w.pane(m,t,w.len,S,H);
      for(const c of loose){const [,kind,n,a,b]=c.match(/^(\w)(\d?)@(\d+)(?:-(\d+))?$/);b?thing(w,kind,+n,(+a+ +b)/20,y,a/10,b/10,key+c):thing(w,kind,0,a/10,y,a/10-.4,a/10+.4,key+c);}
      // the blank end wall: lines of an old moulding over and under the windows, broken off here and there, and small losses of paint
      if(ledge)for(const [k,dy] of [[0,S-.4],[1,H+.2]])for(let t=ledge[0]+dice(key,"le",k)*2;t<ledge[1];){const l=.7+2.6*dice(key,"ll",k,t.toFixed(1));if(dice(key,"lo",k,t.toFixed(1))<.62)w.bar(line,t,Math.min(ledge[1],t+l),dy,dy+.06,0,.045);t+=l+.15;}
      if(ledge)for(let i=0;i<3;i++)w.put("flake",1.5+(w.len-3)*dice(key,"fx",i),y+dice(key,"fy",i)*1.6-.3,.009,i%2?"#7f7a70":"#a29d92",[1+2.2*dice(key,"fw",i),.7+1.1*dice(key,"fh",i),1]);
      for(const [a,b] of drains){const dy=S-.5+.05*dice(key,a);w.bar(line,a,b,dy,dy+.07,.04,.11);}
    });
  }

  function done(parent){
    for(const [m,{p,c}] of sheets){const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));if(c.length)g.setAttribute("color",new T.Float32BufferAttribute(c,3));g.computeVertexNormals();const mesh=new T.Mesh(g,m);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);}
    for(const [k,list] of crowd){const [m,make]=SHAPES[k],mesh=new T.InstancedMesh(make(),m,list.length);
      list.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,tint.set(color));});
      mesh.name="mirador_"+k;mesh.castShadow=!["run","patch","flake"].includes(k);mesh.receiveShadow=true;if(m===stain||m===fresh||m===flakes)mesh.renderOrder=1;parent.add(mesh);}
    sheets.clear();crowd.clear();
  }
  // Stains and patches: soft sheets laid on the wall, their shape in the alpha of a small made texture.
  function soft(fill,w=32,h=64){const d=new Uint8Array(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;d[i]=d[i+1]=d[i+2]=255;d[i+3]=255*Math.max(0,Math.min(1,fill(x/(w-1),1-y/(h-1))));}const t=new T.DataTexture(d,w,h);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;}
  const over=(map,opacity)=>std("#ffffff",.95,0,{map,transparent:true,opacity,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const stain=over(soft((x,y)=>{const c=Math.floor(x*13),reach=.25+.75*dice("run",c),side=Math.min(1,Math.min(x,1-x)*6);return side*(.25+.75*dice("s",c))*Math.pow(Math.max(0,1-y/reach),1.3);}),.62);
  const fresh=over(soft((x,y)=>Math.min(1,Math.min(x,1-x)*14)*Math.min(1,Math.min(y,1-y)*9)*(.75+.25*dice("f",Math.floor(y*5)))),.2);
  const hang=()=>{const g=new T.PlaneGeometry(1,1);g.translate(0,-.5,0);return g;};
  // flakes: many small holes in the paint, thick in the middle of the sheet
  const flakes=over(soft((x,y)=>{let v=0;for(let i=0;i<46;i++){const a=dice("fa",i)*6.283,d=dice("fd",i)**.8*.46,s=.008+.05*dice("fs",i)**3,u=x-.5-Math.cos(a)*d,z=y-.5-Math.sin(a)*d;if(u*u+z*z*1.6<s*s*(.6+.8*dice("fn",i,Math.floor(Math.atan2(z,u)*2))))v=.55+.45*dice("fv",i);}return v;},96,96),.6);
  SHAPES.flake=[flakes,()=>{const g=new T.PlaneGeometry(1,1);g.translate(0,.5,0);return g;}];
  SHAPES.run=[stain,hang];SHAPES.patch=[fresh,()=>{const g=new T.PlaneGeometry(1,1);g.translate(0,.5,0);return g;}];
  return {wall,bays,plain,done,std,shape,SHAPES,thing,dice,pick,paints:{PALE,WARM,MAUVE,WHITE,BLUE},frames,sill,line,board,deep,PANE,cloth,casing,sheet,reveal,window_,SILL,HEAD};
};
