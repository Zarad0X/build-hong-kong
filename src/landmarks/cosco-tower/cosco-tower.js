// 中遠大廈 · COSCO Tower and Grand Millennium Plaza, 183 Queen's Road Central, Sheung Wan
//
// Metres; +X runs along the long fronts (105 degrees), +Z to Queen's Road, y = 0 is Wing Lok Street.
// Plan: building record of the Lands Department and OpenStreetMap ways 148228836 and 148228839. Heights: record
// (204.9 m above datum at the inner parapet) and photographs with solved cameras. The site rises 4.3 m to the
// south; the map is flat, so the kit brings the foot of each wall down there. See studio/landmarks/cosco-tower.md.
window.buildCoscoTower=detail=>{
  const T=window.THREE,far=detail==="map",flat=detail==="map"||detail==="mapExterior",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const K=window.makeCoscoKit(root,hk,far,flat),M={},H=3.4,BASE=43.1;
  for(const [name,color,roughness,metalness=0,more] of [
    ["curtain","#5b7390",.2,.2],["blue","#4a617e",.18,.2],["pane","#3f4c57",.2,.2],["shop","#4a4238",.25,.05],["glassDark","#373631",.35,.05],
    ["strip","#b9b6b2",.45,.3],["fin","#272d35",.5,.3],["louvre","#5d5650",.6,.2],["vent","#4d3f38",.7,.1],["slot","#26282b",.8],["rail","#a88a78",.6,.2],["pale","#c4c5be",.8],
    ["granite","#c8b4a9",.72],["wedge","#c8b4a9",.72],["jamb","#c8b4a9",.72],["slab","#605b57",.6],["garage","#4b4038",.8],["store","#4a4238",.25,.05],["ribbon","#a09a78",.18,.1],["flower","#b3322c",.8],["streak","#6f625b",.9],["base","#5f5852",.6],["soffit","#8c8077",.85],["band","#74716f",.32,.05],["bronze","#a6978a",.4,.1],["rungs","#5f564d",.6,.1],["backing","#3b3835",.45],["frieze","#5d554e",.8],["joint","#6a5c54",.9],
    ["tan","#937a69",.75],["tanEdge","#7b6757",.8],["wall","#a0978f",.85],["ceiling","#9c9a96",.32,.35],["panel","#8b8f92",.8],["deck","#9b9890",.95],["dark","#2b2d2f",.95],["ribbed","#8f8d89",.7,.1],
    ["cream","#b09f8a",.85],["pink","#aa8f86",.88],["riser","#6f5a50",.9],["paving","#8b8b86",.88],["floor","#827a70",.75],["slate","#4f565e",.6],["bell","#b58d4e",.45,.2,{emissive:"#5a4018",emissiveIntensity:.5}],["dine","#5a4a38",.25,.05],["poolFloor","#7b6a42",.2,.05],["water","#4a5a35",.1,.1],["copper","#565e52",.5,.2],["marble","#596059",.35,.05],["rust","#8a5a33",.75,.05],
    ["rim","#6d6257",.5,.3],["dial","#d8d0bd",.6],["soil","#4a4034",1],["clay","#8f5f4c",.85],["leaf","#4c6b2c",.9],["green","#1d4a3f",.5,.1],["car","#9a9c9f",.35,.4],["rail2","#8a847c",.4,.5],["pales","#8f866f",.9]])
    M[name]=Object.assign(K.std(color,roughness,metalness,more),{name});
  for(const [m,k] of [[M.wedge,-2],[M.joint,-4]])Object.assign(m,{polygonOffset:true,polygonOffsetFactor:k,polygonOffsetUnits:k});
  M.sheet=Object.assign(K.std("#9db3b0",.12,.1,{transparent:true,opacity:.35,depthWrite:false,side:T.DoubleSide}),{name:"sheet"});
  M.dim=Object.assign(K.std("#1d2624",.1,.1,{transparent:true,opacity:.55,depthWrite:false,side:T.DoubleSide}),{name:"dim"});
  M.carving=Object.assign(K.std("#5d554e",.75),{name:"carving"});M.ochre=Object.assign(K.std("#9c6f35",.7),{name:"ochre"});
  const clear=(name,color,opacity,rough=.3)=>M[name]=Object.assign(K.std(color,rough,0,{transparent:true,opacity,depthWrite:false,side:T.DoubleSide}),{name});clear("pure","#46534f",.16,.08);clear("pool","#66703f",.42,.06);clear("falls","#f2f6f4",.95);clear("foam","#eef3ee",.9);clear("jet","#e6eef0",.6,.15);
  M.hall=Object.assign(K.std("#7a5c3e",.6),{name:"hall"});M.ceil2=Object.assign(K.std("#4a3a2c",.35,.2),{name:"lobby-ceiling"});M.spot=Object.assign(K.std("#fff1d2",.5,0,{emissive:"#ffe2a8",emissiveIntensity:1.2}),{name:"spot"});M.blind=Object.assign(K.std("#b3ab80",.8),{name:"blind"});M.disc=Object.assign(K.std("#a3a79c",.85),{name:"disc"});
  M.lamp=Object.assign(K.std("#fff1d2",.5,0,{emissive:"#ffdf9e",emissiveIntensity:.5}),{name:"lamp"});
  M.leaf.side=T.DoubleSide;M.fount=Object.assign(M.copper.clone(),{name:"fountain"});M.fish=Object.assign(K.std("#666e64",.65,.03),{name:"fish"});M.scales=Object.assign(K.std("#7a8378",.65,.03),{name:"scales"});M.shell=Object.assign(K.std("#8a9d90",.7,.05,{side:T.DoubleSide}),{name:"shell"});

  // Glass: the middle of eight photographs in different weather (2017 to 2024). sky: facing the lens from afar (sunny
  // #5c7ea3, overcast #687b95); up: seen from the foot, from #386ba7 on a clear day to #bcd1e6 under cloud, #9badc8 in
  // the middle; town: where it mirrors towers (#48566d).
  const clad=window.HK_PROPS.cladding({hk,across:34,roofs:62,seed:"cosco-tower"}),glass=M.curtain;
  clad.glass(M.curtain,{sky:"#4d6985",up:"#9db1cc",town:"#36455b",roofs:38,mirror:.95,pane:[1.147,H/2],at:[0,BASE],joint:42,line:"#2f3842",tilt:.16,bow:.12,uv:true});
  clad.glass(M.blue,{sky:"#4c6780",up:"#8ba3be",town:"#2f435c",roofs:30,tilt:.2,bow:.25,mirror:.85,pane:[1.5,1.2],at:[0,5.8],joint:40,line:"#23292f",uv:true});
  // Dark green glass behind the lattices of the arches, and the long window over Queen's Road.
  clad.glass(M.glassDark,{sky:"#6e7a78",up:"#525e5c",town:"#2b3331",pane:[1.3,1.55],joint:30,line:"#4a4742",tilt:.25,bow:.3,mirror:.7,uv:true});
  clad.glass(M.ribbon,{sky:"#bcb592",up:"#a39d7c",town:"#6a664c",pane:[1.5,3.1],at:[0,13.1],joint:70,line:"#4c4a40",tilt:.5,bow:.4,mirror:.75,uv:true});
  // Lamps and the bright street light what stands under the canopy: `lit` gives a surface the tone read off a photograph.
  const lit=K.lit=(m,hex,k=.8)=>{const v=clad.light(hex);m.emissive.setRGB(v.x*k,v.y*k,v.z*k);m.emissiveIntensity=1;if(m.map)m.emissiveMap=m.map;(K.lamplit??=[]).push(m);};K.clad=clad;
  clad.metal(M.strip,{sky:"#c3c0bc",up:"#aeb0b4",town:"#8d8780",panel:[1.147,.85],at:[0,BASE],joint:14,line:"#5b5a58",matte:.5,uv:true});
  clad.metal(M.band,{sky:"#958c86",up:"#999089",town:"#69615d",finish:"polished",panel:[1.2,1.15],at:[0,14.05],joint:12,line:"#4a4744",matte:.45,vary:.06,uv:true,roofs:40});
  clad.metal(M.ribbed,{sky:"#a5a39e",town:"#7b7873",ribs:{pitch:420,width:60,depth:50},uv:true});
  if(!far){hk.masonry(M.cream,1.1,.55,1);hk.masonry(M.base,1.3,.6,1);hk.masonry(M.pink,.6,.6,2);hk.masonry(M.tan,1.5,1.5,2);hk.masonry(M.wall,1.6,1.6,2);hk.masonry(M.floor,1.2,.6,1);hk.masonry(M.hall,1.2,.9,1);lit(M.hall,"#5f4125",.72);lit(M.ceil2,"#3a291d",.9);lit(M.garage,"#4f3f33",.8);lit(M.ceiling,"#8f8b87");lit(M.floor,"#5f5a53",.75);
    // Blue sky light takes the colour out of brown metal and stone in the shade; these keep their own hue.
    for(const m of [M.bronze,M.rungs,M.backing,M.slot,M.slab,M.base])hk.shader(m,"cosco-hue","{float l=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.001);outgoingLight=mix(outgoingLight,diffuseColor.rgb*l,.8);}");}
  // Black marble of the fountain, its veins and the brown ledges round the foot.
  for(const [m,pale,k] of [[M.marble,"vec3(.55,.52,.42)","1."],[M.rust,"vec3(.62,.44,.2)",".8"]])hk.shader(m,"cosco-vein-"+k,`
    {vec2 p=hkPos.xz*.7+hkPos.y*vec2(.6,-.8);p+=2.2*vec2(hkNoise(p*.9),hkNoise(p*.9+17.));float n=hkNoise(p*vec2(.8,2.2)),v=1.-smoothstep(.0,.07+fwidth(n),abs(n-.5));outgoingLight=mix(outgoingLight,outgoingLight+${pale}*.09,v*${k});}`);
  // Granite of the walls: courses of 0.93 and 0.58 m in turn, open joints. The grains
  // are drawn once as uneven flakes on a tile of 0.8 m, so they stay sharp near and melt into the tone far away.
  if(!far){
    const grain=hk.canvas(1024,1024,(c,W)=>{const r=hk.rng(1997);c.fillStyle="#838080";c.fillRect(0,0,W,W);
      for(const [n,size,colours] of [[2600,17,["#a58f8a","#a08a86","#8d8a89","#9c9592"]],[2300,13,["#cbc6c3","#bdb8b6","#b79a93"]],[2100,11,["#3b3838","#4a4645","#2e2c2c"]]])for(let i=0;i<n;i++){
        const x=r()*W,y=r()*W,q=size*(.4+.9*r()),k=5+Math.floor(r()*4),turn=r()*7,flat=.55+.45*r(),pts=Array.from({length:k},(_,j)=>{const a=turn+j/k*6.283,l=q*(.6+.5*r());return [l*Math.cos(a),l*Math.sin(a)*flat];});
        c.fillStyle=colours[Math.floor(r()*colours.length)];for(const X of [x,x-W])for(const Y of [y,y-W]){if(X+q*1.2<0||Y+q*1.2<0)continue;c.beginPath();pts.forEach(([u,v],j)=>j?c.lineTo(X+u,Y+v):c.moveTo(X+u,Y+v));c.closePath();c.fill();}}});
    grain.colorSpace=T.NoColorSpace;grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.anisotropy=8;M.grain=grain;
    const smooth="uniform sampler2D coscoGrain;float cgC(float d,float h,float w){return clamp((min(d+.5*w,h)-max(d-.5*w,-h))/w,0.,1.);}float cgH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float cgV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cgH(i),cgH(i+vec2(1.,0.)),f.x),mix(cgH(i+vec2(0.,1.)),cgH(i+1.),f.x),f.y);}";
    // Water marks: four ragged black runs side by side, fading downwards; podium.js hangs them under cornices, sills and wall lamps.
    const run=hk.canvas(256,256,(c,W,H)=>{const r=hk.rng(31);c.clearRect(0,0,W,H);for(let i=0;i<4;i++)for(let k=0;k<22;k++){const x=i*64+9+46*r(),l=H*(.25+.75*r()),q=2.5+8*r(),g=c.createLinearGradient(0,0,0,l);g.addColorStop(0,"rgba(38,31,29,.125)");g.addColorStop(.3,"rgba(40,33,31,.085)");g.addColorStop(1,"rgba(34,28,26,0)");c.fillStyle=g;c.beginPath();c.moveTo(x-q,0);c.lineTo(x+q,0);c.lineTo(x+q*.3,l);c.lineTo(x-q*.3,l);c.fill();}});
    run.wrapS=T.ClampToEdgeWrapping;Object.assign(M.streak,{map:run,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6});M.streak.color.set("#ffffff");
    const Y=flat?"(hkPos.y<13.?hkPos.y*15./13.:hkPos.y+2.)":"hkPos.y",stone=(courses,jamb)=>`
    {vec3 n=abs(inverseTransformDirection(normal,viewMatrix));vec2 p=n.y>.65?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,${Y}),fw=max(fwidth(p),vec2(.0001));
    vec3 g=texture2D(coscoGrain,p*1.25).rgb*2.,g2=texture2D(coscoGrain,p.yx*.53+.37).rgb*2.;outgoingLight*=mix(g,g2,.25)*(.94+.12*cgV(p*vec2(1.1,.5)));
    ${courses?`float row=floor(p.y/1.51),v=p.y-row*1.51,up=step(.93,v),x=p.x/1.32+up*.5+mod(row,2.)*.25;vec2 id=vec2(floor(x),row*2.+up);
    // Bed joints 28 mm and upright ones 18 mm wide, sunk: dark under the edge above, a lit lip on the stone below, each by the share of the pixel it covers.
    float s0=v-(v>.465?.93:0.),s1=v>1.22?v-1.51:s0,sv=s1+(cgV(vec2(p.x*9.,row))-.5)*.005,sx=min(fract(x),1.-fract(x))*1.32;
    float bed=cgC(sv,.014,fw.y),up_=cgC(sx,.009,fw.x),lip=cgC(sv+.022,.008,fw.y),brow=cgC(sv-.021,.007,fw.y);
    outgoingLight*=(.93+.14*cgH(id))*(1.-.74*max(bed,up_))*(1.+.20*lip-.22*brow);`:""}${jamb?`float lit=dot(outgoingLight,vec3(.3,.55,.15))/dot(diffuseColor.rgb,vec3(.3,.55,.15));outgoingLight=mix(outgoingLight,diffuseColor.rgb*lit,.8)*mix(.72,1.,smoothstep(5.9,6.5,p.y));`:""}}`;
    // Under the canopy of Wing Lok Street the piers are a shade darker and browner (17: #5e4939 below, #7b7161 above).
    const under="{float k=smoothstep(-24.6,-24.9,hkPos.z)*(1.-smoothstep(6.0,6.2,hkPos.y))*smoothstep(-58.,-57.6,hkPos.x)*(1.-smoothstep(-17.6,-17.2,hkPos.x));outgoingLight*=mix(vec3(1.),vec3(.74,.64,.58),k);}";
    hk.shader(M.granite,"cosco-granite-v6-"+flat,stone(true)+under,{coscoGrain:{value:grain}},smooth);// Jambs over the arcades take the warm hue and the shade below the canopy here, not from HK_PROPS.weather: its map of ceilings blends
    // the walk's (4.9 m) with the arch's (17 m) across these faces, and where the blend passes a point's own height it drew a dark spike.
    hk.shader(M.jamb,"cosco-jamb-v3-"+flat,stone(true,true)+under,{coscoGrain:{value:grain}},smooth);
    hk.shader(M.wedge,"cosco-wedge-v5-"+flat,stone(false),{coscoGrain:{value:grain}},smooth);
  }
  // Metal ceiling of the covered walk: long panels with two white grooves folded at the corners; it mirrors the street at a flat angle.
  if(!far)hk.shader(M.ceiling,"cosco-ceiling-v3",`
    {vec2 S=vec2(3.6,2.5),q=abs(fract(hkPos.xz/(2.*S))-.5)*2.*S;float w=length(fwidth(hkPos.xz)),edge=min(min(S.x-q.x,S.y-q.y),(S.x+S.y-1.15-q.x-q.y)*.7071);
    float groove=max(1.-smoothstep(.005,.012+w,abs(edge-.42)),1.-smoothstep(.005,.012+w,abs(edge-.56)))*.014/(.014+w*.7),seam=1.-smoothstep(0.,.012+w,min(S.x-q.x,S.y-q.y));
    vec3 ray=normalize(hkWorld-cameraPosition);float flat_=pow(1.-abs(ray.y),2.2),out_=smoothstep(-.25,.5,dot(normalize(ray.xz+1e-4),normalize(vec2(.55,-.83))));
    outgoingLight*=.86*(1.-.5*seam);
    // Polished: the ray goes on to the piers and the bright openings between them, or back to the lamps of the lobby.
    vec2 g=normalize(ray.xz+1e-4)/max(.06,length(ray.xz)/max(.02,abs(ray.y)));vec2 q0=hkPos.xz;float tz=ray.z<0.?(q0.y+26.6)/max(-ray.z,.02):60.,tx=ray.x>0.?(-8.6-q0.x)/max(ray.x,.02):60.,t=max(0.,min(tz,tx)),h=4.9-abs(ray.y)*t,along=tz<tx?q0.x+ray.x*t:q0.y+ray.z*t;
    float soft=.03+t*.006,f=abs(fract((along+8.4)/7.75)-.5),open=(1.-smoothstep(.36-soft,.36+soft,f))*smoothstep(.6,1.6,h)*step(t,40.);
    float mirror=.16+.62*pow(1.-abs(ray.y),3.);outgoingLight=mix(outgoingLight,mix(vec3(.085,.078,.07),vec3(.33,.34,.33),open),mirror);outgoingLight=mix(outgoingLight,vec3(.80,.80,.78),groove*.8);}`);
  // Paving of the lower square: light grey slabs, a rose ring, and the sun with pointed rays of small stones.
  hk.shader(M.paving,"cosco-sun-v2",`
    {vec2 p=hkPos.xz-vec2(6.4,-8.);float r=length(p),a=atan(p.y,p.x),w=fwidth(r)+.01,k=a/6.28319*26.,id=mod(floor(k),26.);
    float len=6.6+2.*step(.5,fract(id*.5))+.8*hkNoise(vec2(id,3.)),t=clamp((r-3.3)/(len-3.3),0.,1.),f=abs(fract(k+.03*sin(r*1.7+id))-.5)*2.;
    float edge0=1.-pow(t,.62)*.98-f*.9,ray=smoothstep(-w*1.6/max(r,.5),w*1.6/max(r,.5)+.02,edge0)*step(3.3,r)*step(r,len),dark=smoothstep(.0,.05+w,abs(fract(k+.03*sin(r*1.7+id))-.5)*2.-(1.-pow(t,.62))*.72)*ray;
    float disc=1.-smoothstep(3.3-w,3.3+w,r),core=1.-smoothstep(1.4-w,1.4+w,r),fine=.02/(.02+fwidth(r)),grain=mix(.5,hkNoise(floor(p*13.)),fine);
    vec2 q=hkPos.xz/vec2(.9,.6);q.x+=mod(floor(q.y),2.)*.5;vec2 d=min(fract(q),1.-fract(q))*vec2(.9,.6);float fw=length(fwidth(hkPos.xz)),line=(1.-smoothstep(0.,fw+.014,min(d.x,d.y)))*.014/(fw+.014);
    vec2 s=hkPos.xz*.35;vec2 si=floor(s),sf=fract(s);sf=sf*sf*(3.-2.*sf);float soil=mix(mix(hkNoise(si),hkNoise(si+vec2(1.,0.)),sf.x),mix(hkNoise(si+vec2(0.,1.)),hkNoise(si+vec2(1.,1.)),sf.x),sf.y);
    vec3 base=vec3(1.)*(.9+.2*hkNoise(floor(q)));float edge=max(smoothstep(10.8,10.9,r)*(1.-smoothstep(12.6,12.7,r)),smoothstep(12.0,12.1,abs(hkPos.x-6.4)));
    base=mix(base,vec3(1.36,.90,.74)*(.93+.14*hkNoise(floor(q)+9.)),edge);base*=(1.-.4*line)*(.74+.52*soil)*(1.+.34*(hkNoise(floor(hkPos.xz*42.))-.5)*fine);
    vec3 stone=mix(vec3(1.44,.95,.80),vec3(1.24,.74,.64),smoothstep(.45,.7,grain));stone=mix(stone,vec3(.82,.50,.43)*(.9+.2*grain),dark);
    base=mix(base,stone,max(ray,disc));base=mix(base,vec3(.92,.70,.66)*(.88+.24*grain),core);base=mix(base,vec3(1.3,1.12,.98),disc*(1.-smoothstep(.03,.07+w,abs(r-2.2))));
    outgoingLight*=base;}`);

  const A=window.buildCoscoTowers(K,M),P=window.buildCoscoPodium(K,M,A),Q=window.buildCoscoPlaza(K,M,detail);
  const done=far?null:window.buildCoscoClose?.(K,M,A,P,Q);
  K.build();
  if(!far){
    const aged=window.HK_PROPS.weather({hk,seed:"cosco-tower"});
    aged(M.granite,"stone",{runs:.5,foot:.3,broad:.1});aged(M.slab,"stone",{runs:.3,broad:.1});aged(M.garage,"shade");aged(M.wedge,"stone",{runs:.4,broad:.1});aged(M.cream,"stone",{runs:.45,broad:.12,foot:.4});aged(M.base,"stone",{runs:.15,foot:.4});aged(M.wall,"concrete",{runs:.4,broad:.08,patch:.05});aged(M.tan,"paint",{runs:.2});
    aged(M.deck,"tile",{});for(const m of [M.pink,M.riser])aged(m,"shade");
    aged.finish(root);
  }
  const shot=(eye,target,fieldOfView,more={})=>{const d=[0,1,2].map(i=>eye[i]-target[i]),distance=Math.hypot(...d);return {target,theta:Math.atan2(d[0],d[2]),phi:Math.acos(d[1]/distance),distance,fieldOfView,...more};};
  root.userData.detailViews={
    orbit:shot([150,120,-300],[-6,96,0],42),street:shot([24,1.7,-56],[-22,40,-14],72),square:shot([19,14,-20],[2,4,18],62),entrance:shot([-9.5,2.7,-28],[-15,3.0,-18],58),
    clock:shot([-6,2.2,-42],[24,19,-22],62),night:shot([8.6,5.7,44.5],[2,49,-14],78,{exposure:.85,lightScale:[.2,.2,.2]}),queens:shot([-52,6.2,52],[-22,34,14],72),roof:shot([-86,232,92],[-33,200,-8],36)
  };
  done?.();hk.finish();
  return root;
};
