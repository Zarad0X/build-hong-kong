// Infinitus Plaza (Vicwood Plaza until 2010) · 199 Des Voeux Road Central, Sheung Wan
//
// Metres; y = 0 is the pavement (3.7 m above datum). +Z is Des Voeux Road Central, -Z Connaught Road Central,
// -X Rumsey Street, +X Li Po Chun Chambers (party wall). Podium outline and top from the building record, the tower's six
// corners from the map. Storeys, panes and the podium's levels were measured on photographs whose cameras were
// solved: studio/landmarks/infinitus-plaza.md.
window.buildInfinitusPlaza=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="infinitus_"+name;root.add(g);return g;};
  const tower=group("tower"),podium=group("podium"),roof=group("roof"),ground=group("streetlevel");
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const K={base:17.98,storey:3.27,storeys:26,pod:18.05,south:19.1,glass:110.3,crest:118.1,core:115.5,row:1.549,far};

  // ---- one mesh per material: polygons are gathered here and built at the end. uv: metres along the wall and up it.
  const sheets=new Map();
  function face(parent,material,points,uv){
    const key=parent.name+material.uuid;
    if(!sheets.has(key))sheets.set(key,{parent,material,p:[],uv:[]});
    const s=sheets.get(key),[a,b]=points,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){const q=points[n];s.p.push(...q);s.uv.push(...(uv?uv[n]:[((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]]));}
  }
  function block(parent,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,...q)=>skip.includes(k)||face(parent,m,q);
    f("f",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("b",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }
  // A wall from p to q, left to right as seen from outside: at(t,y,d) is t metres from the left, d metres out.
  function wall(p,q){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[-u[1],u[0]];
    const at=(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d];
    return {L,u,n,at,turn:Math.atan2(n[0],n[1]),
      pane(g,m,a,b,y0,y1,d=0,uv=(t,y)=>[t,y]){face(g,m,[at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d)],[uv(a,y0),uv(b,y0),uv(b,y1),uv(a,y1)]);},
      // a bar on the wall from d0 out to d1; ends: its two ends, lids: top and underside
      bar(g,m,a,b,y0,y1,d0,d1,ends=true,lids=true){
        this.pane(g,m,a,b,y0,y1,d1);
        if(ends){face(g,m,[at(a,y0,d0),at(a,y0,d1),at(a,y1,d1),at(a,y1,d0)]);face(g,m,[at(b,y0,d1),at(b,y0,d0),at(b,y1,d0),at(b,y1,d1)]);}
        if(lids){face(g,m,[at(a,y1,d1),at(b,y1,d1),at(b,y1,d0),at(a,y1,d0)]);face(g,m,[at(a,y0,d0),at(b,y0,d0),at(b,y0,d1),at(a,y0,d1)]);}
      }};
  }
  // A flat polygon of [x,z] corners, given counter-clockwise from above when it looks up.
  const flat=(g,m,pts,y,up=true)=>{const s=T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(p[0],-p[1])),[]);for(const t of s){const q=t.map(i=>[pts[i][0],y,pts[i][1]]),v=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);face(g,m,(v<0)===up?q:q.reverse(),(v<0)===up?t.map(i=>[pts[i][0],-pts[i][1]]):t.map(i=>[pts[i][0],-pts[i][1]]).reverse());}};

  // ---- materials
  const clad=window.HK_PROPS.cladding({hk,across:60,roofs:60,seed:"infinitus-plaza"});
  const rgb=hex=>{const v=clad.light(hex);return `vec3(${v.x.toFixed(4)},${v.y.toFixed(4)},${v.z.toFixed(4)})`;};
  function over(m,key,body){
    const before=m.onBeforeCompile,k0=m.customProgramCacheKey;
    m.customProgramCacheKey=()=>k0.call(m)+"-"+key;
    m.onBeforeCompile=(q,r)=>{before.call(m,q,r);q.fragmentShader=q.fragmentShader.replace("#include <opaque_fragment>",`{${body}\n}\n#include <opaque_fragment>`);};
    return m;
  }
  // What the mirror glass shows is known: the towers round about, from the building records, as boxes in this model's metres.
  // x0,x1, z0,z1, top, storey, share of the storey that is window, wall and window colours (photographs of 2020 and 2024).
  const TOWN=[[-106,-46,-17,40,97,3.45,.42,"#6c7768","#202b28"],[-13,19,50,70,106,3.5,.42,"#7e7768","#42535d"],[-52,6,90,137,201,3.9,.55,"#5d7387","#26394a"],
    [-46,-20,50,80,76,3.2,.5,"#66676a","#262b2e"],[19.6,51,-22,11,126,3.6,.45,"#77777a","#2f545f"],[73,140,-107,-74,92,3.4,.4,"#8f9293","#434b50"],[39,63,79,154,116,3.8,.6,"#aab6bd","#5a7484"],[-200,-147,-96,-36,147,3.6,.5,"#a19b96","#4a4747"]];
  // Wing On's podium across Rumsey Street as this wall shows it at half past nine: a grey sign board in sunlit buff cladding, over a
  // buff fascia and a dark covered way. The bounds are where 04.jpg's reflection lands on a wall at x -46.
  const WING=`float wing=0.;vec3 wingC=vec3(0.);{float a=(-46.-hkPos.x)/min(-1e-4,r.x);vec2 q=(hkPos+r*a).zy;if(gn.x<-.5&&r.x<-.02&&q.x>-24.4&&q.x<16.&&q.y>0.&&q.y<17.2+.25*sin(q.x*.9)){float w=.06+a*.004;
        wing=1.;vec3 buff=mix(${rgb("#8f8a83")},${rgb("#c6b7a3")},1.-smoothstep(-13.6,-12.2,q.x+.5*sin(q.y*.7)));buff*=1.-.18*max(cRule(q.x,3.1,.08,w),cRule(q.y,1.6,.06,w));
        vec3 board=${rgb("#a9adb2")}*(.94+.06*smoothstep(7.,14.,q.y))*(1.-.16*max(cRule(q.x+1.,1.75,.05,w),cRule(q.y,2.4,.05,w)));
        float in_=smoothstep(-23.-w,-23.+w,q.x)*(1.-smoothstep(-15.9-w,-15.9+w,q.x))*smoothstep(6.75-w,6.75+w,q.y)*(1.-smoothstep(14.2-w,14.2+w,q.y));
        wingC=mix(buff,board,in_);wingC=mix(${rgb("#2b2b2a")},wingC,smoothstep(4.8-w,4.8+w,q.y));if(q.x<-23.)wingC=${rgb("#7f8a88")}*step(6.,q.y)+.03;wingC*=cDay;}}`;
  const mirror=(m,key,amount,sway)=>over(m,`town-${key}`,`
      vec3 gn=inverseTransformDirection(normal,viewMatrix),ge=cAtlas?cEye:cameraPosition,gv=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-ge);
      gn=normalize((hkLocal*vec4(gn,0.)).xyz);gv=normalize((hkLocal*vec4(gv,0.)).xyz);
      float far_=isOrthographic?1e4:max(.2,distance(hkWorld,ge)),px=max(max(fwidth(vUv.x),fwidth(vUv.y)),2e-4),facing=min(1.,abs(dot(gn,gv)));
      vec2 id=floor((vUv-cPane.zw)/cPane.xy),at=fract((vUv-cPane.zw)/cPane.xy)-.5;vec4 h=vec4(cHash(id+3.),cHash(id+17.7),cHash(id+29.1),cHash(id+43.9));float still=1.-smoothstep(.12,.5,px/cPane.x);
      vec3 gt=normalize(vec3(gn.z,0.,-gn.x)+1e-5);
      vec2 lean=((h.xy-.5)*.0032+at*(h.zw-.3)*.006+(vec2(cWave(vUv*vec2(1.3,.5)+h.x*9.),cWave(vUv*vec2(.45,1.25)+h.y*9.))-.5)*${sway.toFixed(4)})*still${key==="skin"?"*3.":""};
      vec3 r=reflect(gv,normalize(gn+gt*lean.x+vec3(0.,1.,0.)*lean.y));
      float best=1e5;vec3 seen=vec3(0.);float hit=0.;
      ${TOWN.map(([x0,x1,z0,z1,top,st,share,a,b],i)=>`{vec3 lo=(vec3(${x0.toFixed(1)},-2.,${z0.toFixed(1)})-hkPos)/(r+1e-6),hi=(vec3(${x1.toFixed(1)},${top.toFixed(1)},${z1.toFixed(1)})-hkPos)/(r+1e-6),n0=min(lo,hi),n1=max(lo,hi);
        float a=max(max(n0.x,n0.y),n0.z),b=min(min(n1.x,n1.y),n1.z);
        if(b>max(a,0.)&&a>1.&&a<best){best=a;vec3 q=hkPos+r*a;float w=px*(1.+a/far_)*.8+.04+a*.0016*(1.-still);float s=n0.x>n0.z?q.z:q.x,shade=n0.x>n0.z?${(x0+x1)/2>0?".80":"1."}:${(z0+z1)/2>0?".72":"1.08"};
          float win=cRule(q.y,${st.toFixed(2)},${(st*share).toFixed(2)},w),post=cRule(s,${(i===0?2.9:3.3).toFixed(1)},${i===0?".22":".7"},w);
          vec3 c=mix(${rgb(key==="skin"&&i===0?"#b4b0a8":a)},${rgb(key==="skin"&&i===0?"#62686e":b)}*(.95+.1*cHash(vec2(floor(q.y/${st.toFixed(2)}+.5),${i}.))),win*(1.-post*${key==="tower"?".22":".75"}));
          c=mix(c,${rgb(a)}*.95,smoothstep(${(top-4).toFixed(1)}-w,${(top-4).toFixed(1)}+w,q.y));
          seen=c*shade*cDay+vec3(1.,.72,.42)*win*step(.66,cHash(floor(vec2(s/2.9,q.y/${st.toFixed(2)}))+${i}.))*.22*max(0.,1.-cDay);hit=1.;}}`).join("\n")}
      ${key==="skin"?WING+"if(wing>0.){seen=wingC;hit=1.;}":""}
      float k=${amount.toFixed(2)}+(1.-${amount.toFixed(2)})*.9*pow(1.-facing,4.);
      float line=max(cRule(vUv.x-cPane.z,cPane.x,cMix.z,px),cRule(vUv.y-cPane.w,cPane.y,cMix.z,px));
      ${key==="skin"?`k=${amount.toFixed(2)}+(1.-${amount.toFixed(2)})*.9*pow(1.-facing,2.4);k=mix(k,max(k,.58),wing);
        // the sky over the roofs opposite: open towards the harbour and up Rumsey Street, shut out by the towers across Des Voeux Road
        float north=smoothstep(.5,.9,-gn.z),west=smoothstep(.5,.9,-gn.x),open_=mix((1.-hit)*smoothstep(.05,.30,r.y),smoothstep(.10,.215,r.y+.02*cWave(hkPos.xy*.35)),north);
        vec3 sky_=mix(${rgb("#c3ccd2")},${rgb("#bac5d0")},north)*(.82+.36*cWave(vec2(r.x*5.+r.z*3.,r.y*7.)))*cDay;
        outgoingLight=mix(outgoingLight,sky_,open_*(1.-line)*min(.8,.05+.33*north+.12*west+.75*pow(1.-facing,2.2)));`:""}
      ${key==="tower"?`seen=mix(seen,${rgb("#94b0ac")}*cDay,.04+.08*cWave(vUv*vec2(.21,.13)+h.x*.3));`:""}
      outgoingLight=mix(outgoingLight,seen,hit*k*(1.-line)${key==="skin"?"*(1.-smoothstep(.5,.9,-gn.z))":""});`);
  const PANE=1.2,M={
    glass:mirror(clad.glass(std("#1d2f33",.1,.2),{sky:"#b6d6e6",up:"#68a0c4",town:"#59625f",mirror:.93,pane:[PANE,K.storey],at:[0,K.base],joint:far?70:0,line:"#8b8f8b",tilt:.12,bow:.18,roofs:0,uv:true}),"tower",.93,.011),
    // see-through columns beside the slot: dark green, with teal blinds half down in some windows
    green:clad.glass(std("#16251f",.12,.1),{sky:"#8fb4b4",up:"#4c7672",town:"#1d2c28",mirror:.22,pane:[PANE,K.storey],at:[0,K.base],joint:far?60:0,line:"#5d6662",tilt:.12,bow:.2,roofs:70,uv:true}),
    dark:clad.glass(std("#1e2826",.2,.2),{sky:"#5f7674",up:"#43605f",town:"#28302e",mirror:.55,pane:[PANE,.35],at:[0,105.8],joint:far?40:28,line:"#141a19",tilt:.1,bow:.1,roofs:40,uv:true}),
    mullion:std("#a9a79c",.5,.35),slim:std("#7e8482",.5,.3),black:std("#14181a",.7),
    crown:clad.metal(std("#9a9c9e",.55,.3),{sky:"#acb0b4",town:"#7f8386",panel:[2.4,1.93],at:[0,K.glass],joint:24,line:"#5e6163",matte:.75,vary:.05,uv:true}),
    core:clad.tile(std("#464246",.7),{color:"#464246",grout:"#1c1a1e",size:[1200,1090],joint:26,bond:0,vary:.13,gloss:.02,uv:true}),
    window:clad.glass(std("#39464a",.1,.1),{sky:"#dfe3e2",up:"#9fb0b4",town:"#6b6f70",mirror:.7,pane:[.9,.95],joint:0,tilt:.4,bow:.3,roofs:40,uv:true}),
    skin:null,
    grey:clad.metal(std("#75737a",.6,.25),{sky:"#a09da1",town:"#7b777b",panel:[1.33,4.2],at:[0,-.4],joint:12,line:"#2a282b",matte:.32,vary:.05,across:26,roofs:40,uv:true}),
    pale:clad.metal(std("#a49a90",.65,.15),{sky:"#cbc6bf",town:"#a49e97",panel:[1.45,3.4],at:[.6,-.3],joint:12,line:"#4c4742",matte:.35,vary:.04,across:30,roofs:12,uv:true}),
    canopy:clad.metal(std("#6e7175",.5,.35),{sky:"#90959a",town:"#6a6b6e",panel:[1.5,3],joint:9,line:"#3a3b3d",matte:.4,vary:.05,across:26,roofs:40}),
    drum:clad.metal(std("#c6c1ba",.4,.35),{sky:"#e4e1dc",town:"#b5b0a9",panel:[40,3.35],joint:4,line:"#77736d",matte:.35,vary:.02,across:22,roofs:40,uv:true}),
    grille:clad.metal(std("#8d857d",.6,.2),{sky:"#b3aaa3",town:"#7d756e",ribs:{pitch:150,width:92,depth:60,run:"across",behind:.32},matte:.6,vary:.03,across:30,roofs:12,uv:true}),
    pier:clad.metal(std("#87837f",.45,.3),{sky:"#a3a09d",town:"#777370",panel:[40,3.35],joint:4,line:"#4d4a47",matte:.4,vary:.02,across:22,roofs:40,uv:true}),
    louvre:clad.metal(std("#6b6462",.6,.25),{sky:"#8f8984",town:"#575150",ribs:{pitch:150,width:62,depth:95,run:"across",behind:.1},matte:.6,vary:.03,across:26,roofs:40,uv:true}),
    white:clad.metal(std("#c9ccca",.6,.1),{sky:"#dfe2e0",town:"#a5a8a6",ribs:{pitch:95,width:60,depth:50,run:"across",behind:.25},matte:.7,vary:.02,across:30,roofs:12,uv:true}),
    clear:clad.glass(std("#1d2422",.08,.1),{sky:"#b7c4c4",up:"#8b9b9d",town:"#4c4e49",mirror:.3,pane:[1.6,3],joint:far?35:0,line:"#6c6f6c",tilt:.12,bow:.1,across:26,roofs:50}),
    warm:std("#8a6a45",.7,0,{emissive:"#c08a4c",emissiveIntensity:.35}),soffit:std("#8b898a",.8),deck:std("#a8a59c",.95),plant:std("#c3c3bf",.8,.1),steel:std("#a7a39f",.35,.55),
    red:std("#b8313a",.45),gold:std("#e2a32c",.45),ink:std("#2b2a2f",.55,.2)
  };
  // blinds: one pane in three has a teal blind part of the way down (photographs of 2013 and 2024)
  over(M.green,"blinds",`vec2 c=floor((vUv-cPane.zw)/cPane.xy),f=fract((vUv-cPane.zw)/cPane.xy);float px=max(fwidth(vUv.x),fwidth(vUv.y)),a=cHash(c+5.),b=cHash(c+71.);
      float on=step(.54,a),down=.94-(.25+.65*b),e=px/3.27;float blind=mix(on*smoothstep(down-e,down+e,f.y)*(1.-smoothstep(.94-e,.94+e,f.y)),.26,smoothstep(.5,2.2,px));
      outgoingLight=mix(outgoingLight,${rgb("#3f9c8b")}*(.7+.5*cHash(c+9.))*cDay+vec3(.05,.045,.03)*max(0.,1.-cDay),blind*.72);`);

  // ---- the podium's screen: one plant to a pane, printed in white lines on glass in front of dark ribbed metal
  const print=(c,w,h)=>{
    c.fillStyle="#495057";c.fillRect(0,0,w,h);
    for(let i=0;i<40;i++){c.fillStyle="#3d444a";c.fillRect(i*w/40,0,w/40*.42,h);c.fillStyle="#525a61";c.fillRect(i*w/40+w/40*.5,0,w/40*.16,h);}
    const m=document.createElement("canvas");m.width=w;m.height=h;const g=m.getContext("2d"),X=w,Y=h;g.fillStyle="#fff";
    const plant=(x,y)=>{
      const P=(a,b)=>[x+a*X,y+b*Y],shape=q=>{g.beginPath();g.moveTo(...P(...q[0]));for(const s of q.slice(1))s.length===4?g.quadraticCurveTo(...P(s[0],s[1]),...P(s[2],s[3])):g.bezierCurveTo(...P(s[0],s[1]),...P(s[2],s[3]),...P(s[4],s[5]));g.fill();};
      // one V with a solid foot; a hair's breadth outside it, on each side, a horn that runs on into the arch. The arch is a tenth
      // of a pane thick by the foot, thins to a line towards the pane's lower corner and meets its neighbours there.
      shape([[0,0],[.10,-.13,.155,-.42],[.045,-.27,0,-.205],[-.045,-.27,-.155,-.42],[-.10,-.13,0,0]]);
      for(const s of [1,-1]){
        shape([[s*.016,.024],[s*.135,-.12,s*.205,-.345],[s*.168,-.19,s*.165,-.115],[s*.172,-.075,s*.20,-.068],[s*.30,-.05,s*.395,.07,s*.493,.325],[s*.487,.325],[s*.405,.115,s*.27,.012,s*.016,.024]]);
        g.save();g.translate(...P(s*.268,-.168));g.scale(s,1);g.rotate(-.27);g.beginPath();g.moveTo(-.115*X,0);g.bezierCurveTo(0,-.06*Y,.115*X,-.055*Y,.115*X,0);g.bezierCurveTo(.115*X,.045*Y,0,.04*Y,-.115*X,0);g.fill();g.restore();
      }
      g.beginPath();g.ellipse(...P(0,-.42),.018*X,.15*Y,0,0,7);g.fill();
    };
    // clear glass under each arch shows the dark sheet behind; above it a fine frit makes the pane a little paler
    const lens=(x,y)=>{const P=(a,b)=>[x+a*X,y+b*Y];c.beginPath();c.moveTo(...P(-.49,.31));c.bezierCurveTo(...P(-.40,.12),...P(-.27,.03),...P(0,.035));c.bezierCurveTo(...P(.27,.03),...P(.40,.12),...P(.49,.31));c.quadraticCurveTo(...P(0,.27),...P(-.49,.31));c.fill();};
    c.fillStyle="rgba(196,212,222,.10)";c.fillRect(0,0,w,h);c.fillStyle="rgba(20,25,30,.11)";for(const dy of [-1,0,1]){lens(.5*X,(.70+dy)*Y);for(const x of [0,1])lens(x*X,(.20+dy)*Y);}
    for(const dy of [-1,0,1]){plant(.5*X,(.70+dy)*Y);for(const x of [0,1])plant(x*X,(.20+dy)*Y);}
    g.globalCompositeOperation="destination-out";const n=40;for(let i=0;i<n;i++)g.fillRect(0,(i+.66)*h/n,w,h/n*.34);
    c.globalAlpha=.88;c.globalCompositeOperation="source-over";const tint=document.createElement("canvas");tint.width=w;tint.height=h;const t=tint.getContext("2d");t.drawImage(m,0,0);t.globalCompositeOperation="source-in";t.fillStyle="#cddade";t.fillRect(0,0,w,h);c.drawImage(tint,0,0);c.globalAlpha=1;
    {const v=c.createLinearGradient(0,0,0,h);v.addColorStop(0,"rgba(12,15,18,.55)");v.addColorStop(.09,"rgba(12,15,18,.10)");v.addColorStop(.3,"rgba(12,15,18,0)");v.addColorStop(1,"rgba(190,205,215,.07)");c.fillStyle=v;c.fillRect(0,0,w,h);}
    c.fillStyle="#191d20";c.fillRect(0,0,6,h);c.fillRect(w-6,0,6,h);c.fillRect(0,0,w,9);c.fillRect(0,h-5,w,5);c.fillStyle="#7d868b";c.fillRect(6,0,2,h);
  };
  // plant centre: .70 of the pane from its top; canvas y runs down, v runs up: flipY puts row 0 at v=1
  const map=hk.canvas(1024,534,print);map.wrapT=T.RepeatWrapping;map.anisotropy=8;
  // uv in panes; `pane` 1×1 makes the reflection break from pane to pane
  M.skin=mirror(clad.glass(std("#e6e2df",.3,0,{map,emissive:"#61646a",emissiveIntensity:.27,emissiveMap:map}),{sky:"#aab6be",up:"#84949e",town:"#83888a",mirror:.17,pane:[1,1],joint:0,tilt:.12,bow:.12,across:30,roofs:0,uv:true}),"skin",.17,.004);
  // no two panes hang alike or are equally clean
  over(M.skin,"panes",`outgoingLight*=mix(1.,mix(.62,.96,smoothstep(.10,.34,diffuseColor.g)),smoothstep(.3,.8,normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz).z));vec2 c=floor(vUv);float px=max(fwidth(vUv.x),fwidth(vUv.y)),a=cHash(c+13.),b=cHash(c+57.);vec2 f=fract(vUv);outgoingLight*=mix(1.,.87+.24*a+(f.y-.5)*.20*(b-.4),1.-smoothstep(.3,1.2,px));`);
  over(M.skin,"wash",`float f=fract(vUv.y),px=min(1.,fwidth(vUv.y)*2.);float wash=mix(.25+.75*pow(f,3.),.44,px)+.25*pow(1.-f,8.)*(1.-px);
      outgoingLight+=(diffuseColor.rgb*2.6+.02)*vec3(.62,.86,.70)*wash*max(0.,1.-cDay)*step(4.7,hkPos.y);`);
  const skin=(w,t0,t1,y0,y1,{W=2.97,from=0,Y=K.pod,H=K.row,d=.12}={})=>w.pane(podium,M.skin,t0,t1,y0,y1,d,(t,y)=>[(t-from)/W,(y-Y)/H]);

  // ---- tower: six faces of mirror glass
  const A={C:[11.6,-21.8],D:[-.1,-21.9],E:[-12.6,9.6],G:[-8.1,22.9],H:[3.4,22.8],I:[7,13.5],B:[14.8,-11.9]};
  const sides=[["N","C","D",10],["L","D","E",28],["W","E","G",12],["S","G","H",10],["SE","H","I",9],["NE","B","C",9]].map(([k,p,q,n])=>Object.assign(wall(A[p],A[q]),{k,n}));
  const TOP0=K.base+K.storey*K.storeys,topDark={N:[1,4,7],W:[1,4,7,10],S:[1,4,7],L:[1,4,7,10,16,19,22,25],SE:[1,4,7],NE:[1,4]},SLOT=[12,16],SEE=[8,10,17,19];
  for(const w of sides){
    const b=w.bay=w.L/w.n,uv=(t,y)=>[t/b*PANE,y],long=w.k==="L",g=(m,i,j,y0,y1,d=0)=>w.pane(tower,m,i*b,j*b,y0,y1,d,uv);
    const dark=topDark[w.k];let at=0;
    if(!long)g(M.glass,0,w.n,K.pod,105.8);
    else{
      const cuts=[...SEE.map(i=>[i,i+1,M.green]),[...SLOT,null]].sort((x,y)=>x[0]-y[0]);
      for(const [i,j,m] of cuts){if(i>at)g(M.glass,at,i,K.pod,TOP0);if(m)g(m,i,j,K.pod,TOP0);at=j;}
      g(M.glass,at,w.n,K.pod,TOP0);g(M.glass,0,w.n,TOP0,105.8);
      // the slot: green windows on the left half, two pale pipes in the black on the right, a stepped head
      const x0=SLOT[0]*b,x1=SLOT[1]*b,d=-1.6,m=x0+2.45;
      w.pane(tower,M.green,x0,m,K.pod,TOP0,d,(t,y)=>[(t-x0)/1.22*PANE,y]);w.pane(tower,M.black,m,x1,K.pod,TOP0,d-.6);
      face(tower,M.black,[w.at(m,K.pod,d),w.at(m,K.pod,d-.6),w.at(m,TOP0,d-.6),w.at(m,TOP0,d)]);
      face(tower,M.green,[w.at(x0,K.pod,0),w.at(x0,K.pod,d),w.at(x0,TOP0,d),w.at(x0,TOP0,0)],[[0,K.pod],[1.6,K.pod],[1.6,TOP0],[0,TOP0]]);face(tower,M.black,[w.at(x1,K.pod,d-.6),w.at(x1,K.pod,0),w.at(x1,TOP0,0),w.at(x1,TOP0,d-.6)]);
      face(tower,M.black,[w.at(x0,TOP0,d-.6),w.at(x1,TOP0,d-.6),w.at(x1,TOP0,0),w.at(x0,TOP0,0)]);
      for(const [i,y] of [[0,1.1],[1,2.3]])for(const s of [0,1]){const a=s?x1-(2-i)*.6:x0+i*.6;w.bar(tower,M.black,a,a+.6,TOP0-(i?1.1:2.3),TOP0,d,-.04);}
      for(const t of [m+.55,m+1.35])w.bar(tower,M.mullion,t,t+.16,K.pod,TOP0-1.2,d-.2,d-.04,true,false);
    }
    at=0;
    for(const i of [...dark,...(long?[13]:[])].sort((p,q)=>p-q)){if(i>at)g(M.glass,at,i,105.8,108.6);g(long&&i===13?M.black:M.dark,i,i+2,105.8,108.6,long&&i===13?-.02:0);at=i+2;}
    g(M.glass,at,w.n,105.8,108.6);g(M.glass,0,w.n,108.6,K.glass);
    // every third mullion is a heavier rail; on the long face the slot and the see-through strips are framed too
    for(let i=0;i<=w.n;i++){
      const heavy=i===0||i===w.n||i%3===0||(long&&(SLOT.includes(i)||SEE.includes(i)||SEE.includes(i-1)));
      if(long&&i>SLOT[0]&&i<SLOT[1])continue;
      if(heavy)w.bar(tower,M.mullion,i*b-.055,i*b+.055,K.pod,K.glass,0,far?.09:.13,true,false);
      else if(!far)w.bar(tower,M.slim,i*b-.025,i*b+.025,K.pod,K.glass,0,.04,true,false);
    }
    w.bar(tower,M.mullion,0,w.L,K.glass-.1,K.glass+.05,0,.12);
  }
  // The crown: flat sheets, half a metre behind the glass; the walkway behind the parapet.
  const inset=(pts,d)=>pts.map((p,i)=>{const a=pts[(i+pts.length-1)%pts.length],b=pts[(i+1)%pts.length],l=(q,r)=>{const L=Math.hypot(r[0]-q[0],r[1]-q[1]);return [(r[0]-q[0])/L,(r[1]-q[1])/L];},u=l(a,p),v=l(p,b),n=[u[1]+v[1],-(u[0]+v[0])],k=d*2/(n[0]**2+n[1]**2);return [p[0]+n[0]*k,p[1]+n[1]*k];});
  const hexagon=[A.C,A.D,A.E,A.G,A.H,[15.7,-8.9]],ring=inset(hexagon,.5),inner=inset(hexagon,1.3);
  ring.forEach((p,i)=>{
    const j=(i+1)%6,w=wall(p,ring[j]),v=wall(inner[j],inner[i]);
    w.pane(roof,M.crown,0,w.L,K.glass,K.crest);v.pane(roof,M.crown,0,v.L,K.crest-2.6,K.crest);
    face(roof,M.crown,[[p[0],K.crest,p[1]],[ring[j][0],K.crest,ring[j][1]],[inner[j][0],K.crest,inner[j][1]],[inner[i][0],K.crest,inner[i][1]]]);
    face(roof,M.slim,[hexagon[i],hexagon[j],ring[j],ring[i]].map(q=>[q[0],K.glass+.02,q[1]]));
  });
  flat(roof,M.deck,inner,K.crest-2.6);

  // ---- service core at the back: stone sheets, one small window to a storey in each column
  const core=[wall([7,13.5],[19.4,13.4]),wall([19.4,13.4],[19.4,-11.9]),wall([19.4,-11.9],[14.8,-11.9])];
  for(const w of core)w.pane(tower,M.core,0,w.L,K.pod-7,K.core);
  flat(roof,M.deck,[[7,13.5],[19.4,13.4],[19.4,-11.9],[14.8,-11.9]],K.core-.9);
  const holes=[[core[0],[3.2,6.6,8.2]],[core[2],[2.3]]];
  for(const [w,ts] of holes)for(const t of ts)for(let i=0;i<K.storeys+3;i++){const y=K.base+1.05+i*K.storey;if(y+1<K.core-1)w.pane(tower,M.window,t,t+.9,y,y+.95,.05,(a,b)=>[a-t+i*.9,b]);}

  // ---- podium
  const N=wall([19.45,-21.95],[-24.13,-21.95]),Q1=wall([-24.13,-21.95],[-24.13,-18.8]),Q2=wall([-24.13,-18.8],[-29.4,-18.85]),Q3=wall([-29.4,-18.85],[-30.46,-16.4]),
    W=wall([-30.46,-16.4],[-19.38,20.28]),SW=wall([-19.38,20.28],[-9.76,20.3]),DI=wall([-9.76,20.3],[-8.18,22.86]),BAY=wall([-8.18,22.86],[4.02,22.85]),RE=wall([4.02,22.85],[4.5,24.59]),S=wall([4.5,24.59],[19.43,24.59]),E=wall([19.43,24.59],[19.45,-21.95]);
  const at=x=>19.45-x,near=t=>W.L-t,east=x=>x-4.5; // positions on N by x, on W by metres from the Des Voeux Road corner, on S by x
  // Connaught Road: 12 panes, their seams from the solved photograph; the louvre strip and the white grille stand in them.
  const NO={W:2.97,from:at(-16.2),Y:3.07};
  skin(N,at(15.6),at(-16.4),3.07,K.pod,NO);skin(N,0,at(15.6),3.3,6.2,{W:1.92,Y:6.2,from:0});N.pane(podium,M.grille,.25,at(15.6),6.2,K.pod,.12);N.pane(podium,M.pale,0,.25,6.2,K.pod,.12);N.bar(podium,M.pale,.02,at(15.6)-.02,3.05,3.36,-.1,.06);
  N.bar(podium,M.white,at(1.6),at(-4.2),5.62,6.2,.12,.27);
  N.pane(podium,M.pale,at(-16.4),at(-18.9),5.6,8.8,.12);skin(N,at(-16.4),N.L,8.8,K.pod,NO);N.bar(podium,M.canopy,at(-16.4),N.L,8.72,8.82,.1,.2);N.pane(podium,M.pale,at(-23.9),N.L,0,8.8,.12);
  N.bar(podium,M.pale,.05,at(-16.4),2.8,3.07,-.1,.16);
  Q1.pane(podium,M.pale,0,Q1.L,0,K.pod,.12);skin(Q2,0,Q2.L,7.6,K.pod,{W:2.63});skin(Q3,0,Q3.L,3.4,K.pod,{W:2.67});Q2.pane(podium,M.pale,0,Q2.L,3.4,7.6,.12);
  // Rumsey Street: patterned to the ledge over the first-floor windows, further north down to the arcade.
  const WE={W:2.95,from:0},ledge=7.7;
  // One ribbon of glass runs from the corner to a frame 26.2 m up the street, patterned panes above and below it. The grey board and the
  // buff stone 04.jpg shows in its middle are Wing On across the road in the glass: turned round, they read WING ON under its emblem.
  const OUT=26.2,ROOM=8.15,WIN=[ROOM,25.6,4.6,6.98];
  skin(W,0,near(OUT),3.45,ledge,WE);skin(W,0,W.L,ledge,K.pod,WE);skin(W,near(OUT),W.L,6.98,ledge,WE);skin(W,near(OUT),W.L,3.5,4.6,{...WE,Y:4.6});
  W.bar(podium,M.canopy,near(OUT),near(WIN[1]),4.6,6.98,-.14,.12);W.bar(podium,M.canopy,near(OUT),near(ROOM),6.9,7.02,-.14,.15);W.bar(podium,M.canopy,near(OUT),near(ROOM),4.56,4.66,-.14,.15);
  W.bar(podium,M.canopy,near(OUT+.06),near(OUT),3.45,ledge,-.35,.2);
  // Des Voeux Road, west block
  const SO={W:2.24,from:0};
  skin(SW,0,SW.L,ledge,K.pod,SO);skin(SW,0,SW.L,7,ledge,SO);skin(SW,0,SW.L,3.5,4.65,{...SO,Y:4.65});
  skin(DI,0,DI.L,7.2,K.pod,{W:DI.L});DI.pane(podium,M.grey,0,DI.L,0,7.2,.1);
  skin(BAY,0,BAY.L,7.2,K.pod,{W:BAY.L/4});skin(RE,0,RE.L,7.2,K.south,{W:RE.L});RE.pane(podium,M.grey,0,RE.L,0,7.2,.1);
  // south block: screen, louvres, printed glass, then the plain pier at the party wall
  const SB={W:2.97,from:-.2,Y:7.2,d:.1},P0=14.35;
  skin(S,0,P0,4.15,7.2,SB);skin(S,11.36,P0,7.2,K.south,{...SB,W:P0-11.45,from:11.4});S.pane(podium,M.grey,P0,S.L,4.15,K.south,.16);S.pane(podium,M.grey,0,11.36,K.south-.35,K.south,.12);S.pane(podium,M.grey,6.2,11.36,7.2,K.south-.35,.02);S.pane(podium,M.louvre,6.65,11.3,7.3,K.south-.45,.05);
  S.bar(podium,M.canopy,-.3,S.L+.06,3.88,4.15,0,1.75);
  // the metal corner posts where two screens meet
  for(const [a,b,y0,skinOf] of [[N,Q1,0],[Q1,Q2,0],[Q2,Q3,3.4],[Q3,W,3.4],[W,SW,7],[W,SW,3.5],[SW,DI,7.2],[DI,BAY,7.2],[BAY,RE,7.2],[RE,S,4.2],[Q2,Q3,0,M.pale],[Q3,W,0,M.pale],[RE,S,0,M.grey]]){const y1=skinOf?(b===S?4.2:3.5):y0===3.5?4.65:b===S?K.south:K.pod,p=a.at(a.L,0,skinOf?.101:.16),q=b.at(0,0,skinOf?.101:.16),c=a.u[0]*b.u[1]-a.u[1]*b.u[0];if(Math.abs(c)<.05)continue;
    const k=((q[0]-p[0])*b.u[1]-(q[2]-p[2])*b.u[0])/c,m=[p[0]+a.u[0]*k,p[2]+a.u[1]*k],e=(u,v)=>{const w=wall(u,v);w.pane(podium,skinOf??M.canopy,0,w.L,y0,y1);};if(k>0){e([p[0]-a.u[0]*.06,p[2]-a.u[1]*.06],m);e(m,[q[0]+b.u[0]*.06,q[2]+b.u[1]*.06]);}}
  // parapets, roofs, party wall
  E.pane(podium,M.core,-.02,E.L+.14,0,4.15);E.pane(podium,M.core,-.16,E.L+.14,4.15,K.pod-.02);E.pane(podium,M.core,-.16,11.2,K.pod-.02,K.south);N.bar(podium,M.pale,.04,.32,0,3.3,-.4,.13);face(podium,M.grey,[S.at(P0,4.15,-.1),S.at(S.L+.01,4.15,-.1),S.at(S.L+.01,4.15,.16),S.at(P0,4.15,.16)]);
  const outer=[[19.45,-21.95],[-24.13,-21.95],[-24.13,-18.8],[-29.4,-18.85],[-30.46,-16.4],[-19.38,20.28],[-9.76,20.3],[-8.18,22.86],[4.02,22.85],[4.2,13.4],[19.43,13.4]];
  flat(podium,M.deck,outer,K.pod-.75);flat(podium,M.deck,[[4.02,13.4],[4.02,22.85],[4.5,24.59],[19.43,24.59],[19.43,13.4]],K.south-.6);
  const back=wall([19.43,13.4],[4.2,13.4]);back.pane(podium,M.core,0,back.L,K.pod-1,K.south);wall([4.02,13.4],[4.02,22.85]).pane(podium,M.pale,0,9.45,K.pod-1,K.south);
  for(const w of [N,Q1,Q2,Q3,W,SW,DI,BAY]){w.bar(podium,M.canopy,-.12,w.L+.12,K.pod,K.pod+.09,-.35,.2);wall([w.at(w.L,0,-.35)[0],w.at(w.L,0,-.35)[2]],[w.at(0,0,-.35)[0],w.at(0,0,-.35)[2]]).pane(podium,M.pale,0,w.L,K.pod-.8,K.pod);}
  for(const w of [RE,S])w.bar(podium,M.canopy,0,w.L,K.south,K.south+.09,-.35,.2);
  for(const w of [SW,W])w.bar(podium,M.canopy,w===W?near(OUT+.06):-.1,w===W?W.L+.1:SW.L,ledge-.03,ledge+.02,.1,.2);

  // entrance bay: canopy with solid end boxes and sloping blades between them, two drums
  const CZ=26.4;
  block(podium,M.canopy,-8.3,-6.2,6.9,7.45,22.4,CZ);block(podium,M.canopy,2.05,4.85,6.9,7.45,22.4,CZ);block(podium,M.canopy,-6.2,2.05,7.05,7.2,22.4,23.1);
  for(let i=0;i<8;i++){const x=-5.65+i*1.02;for(const s of [0,1]){const q=[[x+s*.09,6.98,23.1],[x+s*.09,7.2,CZ-.2],[x+s*.09,7.42,CZ-.2],[x+s*.09,7.42,23.1]];face(podium,M.canopy,s?q.reverse():q);}
    face(podium,M.canopy,[[x,6.98,23.1],[x+.09,6.98,23.1],[x+.09,7.2,CZ-.2],[x,7.2,CZ-.2]]);face(podium,M.canopy,[[x,7.42,CZ-.2],[x+.09,7.42,CZ-.2],[x+.09,7.42,23.1],[x,7.42,23.1]]);face(podium,M.canopy,[[x,7.2,CZ-.2],[x+.09,7.2,CZ-.2],[x+.09,7.42,CZ-.2],[x,7.42,CZ-.2]]);}
  const drum=(x,z,r,y0,y1,m=M.drum)=>{const n=far?12:112;for(let i=0;i<n;i++){const p=a=>[x+r*Math.sin(a),z+r*Math.cos(a)],a0=i/n*6.28319,a1=(i+1)/n*6.28319,[ax,az]=p(a0),[bx,bz]=p(a1);face(podium,m,[[ax,y0,az],[bx,y0,bz],[bx,y1,bz],[ax,y1,az]],[[a0*r,y0],[a1*r,y0],[a1*r,y1],[a0*r,y1]]);}};
  // polished cladding: soft upright streaks where a column mirrors the open ends of the street
  for(const m of [M.drum,M.pier])over(m,"streak",`vec3 gn=inverseTransformDirection(normal,viewMatrix),ge=cAtlas?cEye:cameraPosition,gv=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-ge);gn=normalize((hkLocal*vec4(gn,0.)).xyz);gv=normalize((hkLocal*vec4(gv,0.)).xyz);vec3 r=reflect(gv,gn);outgoingLight*=.94+.18*exp(-pow(r.z/.30,2.))-.09*exp(-pow((abs(r.z)-.62)/.20,2.));`);
  drum(-5.05,22.15,1,0,7,M.pier);drum(2.75,22.15,.72,0,7,M.pier);drum(-18.35,19.2,.48,0,3.5);
  for(const s of [9.2,17.4,25.6,32.5]){const q=W.at(near(s),0,-.75);drum(q[0],q[2],.48,0,3.5);}
  // the bay between canopy and wall: soffit, returns
  face(podium,M.soffit,[[-8.2,6.95,20.4],[4.05,6.95,20.4],[4.05,6.95,22.86],[-8.2,6.95,22.86]]);
  block(podium,M.grey,-8.32,-8.18,0,6.95,20.4,22.8);block(podium,M.grey,4.02,4.2,0,6.95,20.4,22.8);block(podium,M.grey,3.9,4.3,0,7.2,22.74,23.0);
  // the arcade round the south-west corner: the ground floor stands 2.1 and 2.6 m back
  const IN=wall([-27.6,-10.7],[-18.85,18.2]),IS=wall([-18.85,18.2],[-9.76,18.2]);
  flat(podium,M.soffit,[[-19.38,20.28],[-9.76,20.3],[-9.76,18.2],[-18.85,18.2],[-27.6,-10.7],W.at(near(33.2),0).filter((v,i)=>i!==1)],3.5,false);
  W.pane(podium,M.pale,0,near(33.2),0,3.5,.1);Q3.pane(podium,M.pale,0,Q3.L,0,3.45,.1);Q2.pane(podium,M.pale,0,Q2.L,0,3.45,.1);
  {const a=W.at(near(33.2),0),e=wall([a[0],a[2]],[-27.6,-10.7]);face(podium,M.pale,[[a[0],0,a[2]],[-27.6,0,-10.7],[-27.6,3.5,-10.7],[a[0],3.5,a[2]]]);}
  for(const [w,a,b] of [[W,near(33.6),W.L+.06],[SW,-.06,SW.L]])face(podium,M.soffit,[w.at(a,3.5,-.04),w.at(b,3.5,-.04),w.at(b,3.5,.13),w.at(a,3.5,.13)]);
  W.bar(podium,M.pale,near(33.5),near(33.2),0,3.5,-.4,.1);block(podium,M.grey,-19.02,-18.74,0,3.5,17.9,18.26,"tu");
  block(podium,M.canopy,-30.38,-29.9,0,K.pod-.8,-16.7,-16.2,"tu");
  block(podium,M.grey,-9.76,-8.3,0,3.5,18.1,20.25,"tu");

  // ---- signs of the building: letters and simplified petals
  const say=(c,text,x,y,size,color,font,weight=700)=>{c.font=`${weight} ${size}px ${font}`;c.fillStyle=color;c.textAlign="center";c.textBaseline="middle";c.fillText(text,x,y);};
  const fit=(c,text,x0,x1,y,size,color,font,weight=700)=>{c.save();c.font=`${weight} ${size}px ${font}`;const w=c.measureText(text).width;c.translate((x0+x1)/2,y);c.scale((x1-x0)/w,1);say(c,text,0,0,size,color,font,weight);c.restore();};
  const hei='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',song='"Songti TC","Noto Serif TC",serif',arial="Arial,Helvetica,sans-serif";
  const poster=(g,w,t0,t1,y0,y1,d,W_,H_,paint,more={})=>{const pic=hk.canvas(W_,H_,paint),m=new T.Mesh(new T.PlaneGeometry(t1-t0,y1-y0),std("#fff",.6,0,{map:pic,...more}));if(more.emissive)m.material.emissiveMap=pic;m.position.set(...w.at((t0+t1)/2,(y0+y1)/2,d));m.rotation.y=w.turn;m.userData.sign=true;g.add(m);return m;};
  const clearText={transparent:true,depthWrite:false,alphaTest:.05};
  // a flat shape cut out of sheet: corners [metres along the wall, height], given a thickness back to `back`
  const cut=(parent,w,m,pts,d,back,edge=M.ink)=>{
    let v=pts.map(p=>new T.Vector2(p[0],p[1]));if(T.ShapeUtils.area(v)<0)v.reverse();
    for(const t of T.ShapeUtils.triangulateShape(v,[]))face(parent,m,t.map(i=>w.at(v[i].x,v[i].y,d)));
    if(!far)v.forEach((a,i)=>{const b=v[(i+1)%v.length];face(parent,edge,[w.at(a.x,a.y,back),w.at(b.x,b.y,back),w.at(b.x,b.y,d),w.at(a.x,a.y,d)]);});
  };
  const bend=(...q)=>{const n=far?3:8,out=[q[0]];for(let i=1;i<q.length;i+=2)for(let j=1;j<=n;j++){const u=j/n,[a,b,c]=[q[i-1],q[i],q[i+1]];out.push([0,1].map(e=>(1-u)*(1-u)*a[e]+2*u*(1-u)*b[e]+u*u*c[e]));}return out;};
  // The building's emblem, traced from the lobby wall (10.jpg, October 2022) and checked on the corner (02.jpg, 17.jpg): a free
  // drop over a pointed yellow V, on each side a red blade that forks and hangs outwards, and a loose red leaf.
  // `s` is half its width; the V stands on (t, y).
  const emblem=(parent,w,t,y,s,d,back)=>{
    const put=(m,q)=>cut(parent,w,m,q.map(([a,b])=>[t+a*s,y+b*s]),d,back,M.slim);
    put(M.gold,bend([0,.43],[.075,.70],[.035,.87],[0,.94],[-.035,.87],[-.075,.70],[0,.43]));
    const arm=bend([0,0],[.12,.27],[.43,.66],[.14,.55],[0,.31]);put(M.gold,[...arm,...arm.slice(1,-1).reverse().map(([a,b])=>[-a,b])]);
    for(const k of [1,-1]){const at_=q=>q.map(([a,b])=>[a*k,b]);
      put(M.red,at_([...bend([.10,.035],[.24,.33],[.55,.54],[.42,.38],[.385,.185],[.72,.10],[1,-.165],[.62,.055],[.10,.035])].slice(0,-1)));
      put(M.red,at_(bend([.42,.185],[.66,.35],[.82,.345],[.90,.32],[.82,.265],[.66,.20],[.42,.185]).slice(0,-1)));}
  };
  emblem(podium,SW,2.36,16.2,1.6,.4,.33);emblem(podium,Q2,2.6,15.45,1.55,.4,.33);
  poster(podium,SW,.72,4.01,14.4,15.95,.42,768,362,(c,w,h)=>{fit(c,"INFINITUS",0,w,h*.2,118,"#2a292e",arial);say(c,"無 限 極",w/2,h*.7,170,"#2a292e",hei,700);},clearText);
  // the red arch on Rumsey Street: half a disc with a round bite out of its lower left (traced from 13.jpg, seen on the wall in 04.jpg)
  {const t0=near(6.9),t1=near(1.69),L=t1-t0,c=(t0+t1)/2,y=14.98,n=far?10:32,m=far?6:14,b=t0+.265*L,q=[];
    for(let i=0;i<=n;i++){const a=Math.PI*i/n;q.push([c+L/2*Math.cos(a),y+.5*L*.72*Math.sin(a)]);}
    for(let i=0;i<=m;i++){const a=Math.PI*(1-i/m);q.push([b+.16*L*Math.cos(a),y+.16*L*.95*Math.sin(a)]);}
    cut(podium,W,M.red,q,.55,.2);
    poster(podium,W,t0+.42*L,t1-.05*L,15.08,16.0,.57,512,220,(x,w,h)=>say(x,"李錦記",w/2,h/2,166,"#fff",song,900),clearText);
    for(const d of far?[.5]:[.36,.40,.44,.48,.52])poster(podium,W,t0,t1,14.05,14.9,d,1024,168,(x,w,h)=>fit(x,"LEE KUM KEE",8,w-8,h/2,142,d>.5?"#45434a":"#1f1e22",arial),clearText);}
  // changing pictures: our own drawings, no advert is copied
  // The real ones change; ours are abstract ribbons without words, so that nobody takes them for an advert or a flag.
  const ribbons=(c,w,h,ground_,colours,turn,seed)=>{const r=hk.rng(seed),g=c.createLinearGradient(0,0,w*.4,h);g.addColorStop(0,ground_[0]);g.addColorStop(1,ground_[1]);c.fillStyle=g;c.fillRect(0,0,w,h);c.save();c.translate(w/2,h/2);c.rotate(turn);const R=Math.hypot(w,h)/2,u=Math.min(w,h);
    colours.forEach((k,i)=>{const y=(i+.5)/colours.length*2*R*.86-R*.86,a=u*(.10+.10*r()),b=u*(.07+.10*r()),p=r()*6;c.globalAlpha=.82;c.fillStyle=k;c.beginPath();for(let x=-R;x<=R;x+=R/24)c.lineTo(x,y+a*Math.sin(x/R*3+p));for(let x=R;x>=-R;x-=R/24)c.lineTo(x,y+b+u*.05*Math.sin(x/R*2+p*2)+a*Math.sin(x/R*3+p+.35));c.fill();});c.restore();c.globalAlpha=1;};
  poster(podium,S,.06,6.14,7.22,18.95,.3,512,988,(c,w,h)=>ribbons(c,w,h,["#d8c89c","#86aaa3"],["#e0b45c","#4f8f8b","#d98a63","#2f5f73","#8fb39a","#c9a24d","#3d7d86","#e3c58a"],-.62,5),{emissive:"#ffffff",emissiveIntensity:.42});
  poster(podium,N,at(1.6),at(-23.9),12.36,17.9,.31,1400,304,(c,w,h)=>ribbons(c,w,h,["#c98a5e","#a85f58"],["#e2b98a","#8f4f55","#d9a06b","#5f6f78","#e6cba3","#9c5a52","#c98f6a","#6d8580","#dcae7c"],-1.05,9),{emissive:"#ffffff",emissiveIntensity:.25});
  S.bar(podium,M.canopy,0,6.2,7.1,7.22,.05,.38);S.bar(podium,M.canopy,6.14,6.3,7.1,19,.05,.38);S.bar(podium,M.canopy,0,.07,7.1,19,.05,.38);S.bar(podium,M.canopy,0,6.2,18.94,19.06,.05,.38);

  // ---- street level seen from afar; the near model puts rooms, doors and steps here
  if(far){
    const g=ground;
    S.pane(g,M.grey,0,S.L,0,3.88,.02);for(const [a,b,y] of [[4.32,5.76,3],[5.99,8.56,2.83],[12.11,14.33,2.73]])S.pane(g,M.black,a,b,0,y,.05);
    IS.pane(g,M.warm,0,IS.L,0,3.5);IN.pane(g,M.clear,0,IN.L,0,3.5);wall([-8.18,20.4],[4.02,20.4]).pane(g,M.warm,0,12.2,0,6.95);
    SW.pane(g,M.warm,0,SW.L,4.65,7,-.1);W.pane(g,M.warm,near(ROOM),W.L,4.65,7,-.1);W.pane(g,M.clear,near(WIN[1]),near(WIN[0]),WIN[2],WIN[3],-.1);
    N.pane(g,M.pale,0,at(3.3),0,2.8,.05);N.pane(g,M.clear,at(9.2),at(-6.5),.35,2.8,.08);N.pane(g,M.pale,at(-6.5),at(-16.4),0,2.8,.05);N.pane(g,M.black,at(15.6),at(12),0,2.8,.07);N.pane(g,M.black,at(-6.9),at(-10.6),0,2.8,.07);
    N.pane(g,M.black,at(-16.4),at(-23.9),0,5.6,-.5);N.pane(g,M.warm,at(-18.9),at(-23.9),6,8.8,-.5);
    const box=(...q)=>block(roof,M.plant,...q);box(-6,3,115.5,117.8,2,12);box(3,9,115.5,117.4,-10,-2);
  }else window.InfinitusPlazaClose({group,studio:!detail,T,hk,K,M,root,std,face,block,wall,flat,over,rgb,clad,skin,sides,TOWN,A,ring,inner,core,holes,tower,podium,roof,ground,N,Q1,Q2,Q3,W,SW,DI,BAY,RE,S,E,IN,IS,at,near,say,poster,clearText,hei,song,arial,drum,fit,SLOT,SEE,PANE,TOP0,NO,WE,SO,SB,ledge,topDark,cut,bend,emblem,OUT,WIN,ROOM,WING});

  for(const {parent,material,p,uv} of sheets.values()){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=!material.transparent;m.receiveShadow=true;parent.add(m);
  }
  root.userData.detailViews={
    street:{target:[2,9,22],theta:.12,phi:1.56,distance:34,fieldOfView:62},
    entrance:{target:[-1.6,3.4,21],theta:.1,phi:1.53,distance:13,fieldOfView:60},
    lobby:{target:[3.2,2.5,11],theta:-.46,phi:1.56,distance:8.2,fieldOfView:72},
    rumsey:{target:[-23,9,6],theta:-.75,phi:1.56,distance:36,fieldOfView:62},
    connaught:{target:[-2,8,-22],theta:3.45,phi:1.52,distance:30,fieldOfView:66},
    bridge:{target:[-21.5,7.2,-20],theta:3.35,phi:1.5,distance:15,fieldOfView:52},
    slot:{target:[-6.6,70,-5],theta:-1.95,phi:1.5,distance:58,fieldOfView:50},
    podium:{target:[-14.5,12,20.3],theta:-.1,phi:1.55,distance:11,fieldOfView:52},
    roof:{target:[0,116,2],theta:.6,phi:.95,span:46,frameWidth:56}
  };
  hk.finish();
  if(!far)root.userData.afterFinish?.();delete root.userData.afterFinish;
  return root;
};
