// iSQUARE 國際廣場 · 63 Nathan Road, Tsim Sha Tsui
//
// Metres; y = 0 is the pavement at the corner of Nathan Road and Peking Road (4.1 m above datum). +Z is Peking Road, +X
// Nathan Road, -X Lock Road, -Z the neighbour at 65 Nathan Road. Outline and block tops from the building record, the
// tower's plan from the map; storey lines, panes, openings and signs were measured on photographs of 2010, 2013 and 2022
// whose cameras were solved together: studio/landmarks/isquare.md.
window.buildIsquare=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="isquare_"+name;root.add(g);return g;};
  const mall=group("mall"),tower=group("tower"),inside=group("inside"),garden=group("terraces"),roof=group("roof"),street=group("streetlevel"),ground=group("ground");
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const X=20.32,Z=45.06,GAP=[-17.1,11.17];                       // half the plot; the lower middle part between the two blocks
  const RAIL=[7.1,11.7,16.5,21.2,26.2,31,35.8,40.3,44.8,49.4,55,60,65.5,71.3,75.7]; // storey lines of the mall
  const K={X,Z,GAP,RAIL,far,south:74.6,skin:76,mid:55,midSkin:60,top:130.3,crown:138,storey:4.55,box:-12.3,boxW:3.1,open:[-4.3,9],lintel:25.2,recess:43.65,atrium:13.5};
  const FLOORS=Array.from({length:13},(_,i)=>75.7+i*K.storey);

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
  // A square bar between two points, w thick.
  const beam=(g,m,a,b,w)=>{const P=new T.Vector3(...a),d=new T.Vector3(...b).sub(P),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).setLength(w/2),y=new T.Vector3().crossVectors(d,x).setLength(w/2),c=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>P.clone().addScaledVector(x,i).addScaledVector(y,j));
    for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4];face(g,m,[p,q,q.clone().add(d),p.clone().add(d)].map(v=>v.toArray()));}};
  // A wall from p to q, left to right as seen from outside: at(t,y,d) is t metres from the left, d metres out.
  function wall(p,q){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[-u[1],u[0]];
    const at=(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d];
    return {L,u,n,at,turn:Math.atan2(n[0],n[1]),
      pane(g,m,a,b,y0,y1,d=0,uv=(t,y)=>[t,y]){if(b-a>.001&&y1-y0>.001)face(g,m,[at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d)],[uv(a,y0),uv(b,y0),uv(b,y1),uv(a,y1)]);},
      bar(g,m,a,b,y0,y1,d0,d1,ends=true,lids=true){
        this.pane(g,m,a,b,y0,y1,d1);
        if(ends){face(g,m,[at(a,y0,d0),at(a,y0,d1),at(a,y1,d1),at(a,y1,d0)]);face(g,m,[at(b,y0,d1),at(b,y0,d0),at(b,y1,d0),at(b,y1,d1)]);}
        if(lids){face(g,m,[at(a,y1,d1),at(b,y1,d1),at(b,y1,d0),at(a,y1,d0)]);face(g,m,[at(a,y0,d0),at(b,y0,d0),at(b,y0,d1),at(a,y0,d1)]);}
      }};
  }
  const S=wall([-X,Z],[X,Z]),E=wall([X,Z],[X,-Z]),N=wall([X,-Z],[-X,-Z]),W=wall([-X,-Z],[-X,Z]);
  const sx=x=>x+X,ez=z=>Z-z,wz=z=>z+Z,nx=x=>X-x;                 // positions along S, E, W and N from the model's own x and z

  // ---- materials. Glass and metal colours: 2022-07 (overcast), 2010-06 and 2013-08 (blue sky), 2024-04 (entrance).
  const clad=window.HK_PROPS.cladding({hk,across:32,roofs:52,seed:"isquare"});
  const rgb=hex=>{const v=clad.light(hex);return `vec3(${v.x.toFixed(4)},${v.y.toFixed(4)},${v.z.toFixed(4)})`;};
  function over(m,key,body){
    const before=m.onBeforeCompile,k0=m.customProgramCacheKey;
    m.customProgramCacheKey=()=>k0.call(m)+"-"+key;
    m.onBeforeCompile=(q,r)=>{before.call(m,q,r);q.fragmentShader=q.fragmentShader.replace("#include <opaque_fragment>",`{${body}\n}\n#include <opaque_fragment>`);};
    return m;
  }
  const rooms=far?null:window.HK_PROPS.rooms({hk,seed:"isquare"});
  const lived=(m,kind,look,glass)=>{if(rooms)rooms(m,kind,look);return clad.glass(m,glass);};
  const BAY=1.15,ROW=5;                                          // frosted panes: 1.15 m wide, one row to a storey
  const plate=(color,sky,town,more={})=>clad.metal(std(color,.5,.25),{sky,town,panel:[2.5,4],joint:0,matte:.55,vary:.03,uv:true,...more});
  const M={
    // Clear greenish glass over pale horizontal strips of uneven width and spacing (2009-12, 2015-06 close by; 2022-07 from afar).
    // The strips scatter, the glass between them mirrors: the houses opposite show softly low down, the sky higher up.
    // The strips scatter, the glass between them mirrors. What it mirrors is worked out here and not by clad: from the street a high
    // pane meets open sky and a low one the houses across, from above every pane meets the street; soft all through, no single house.
    // line: the tone of the houses, sky: the bright cloud (2022-07-06). It is the same on the map.
    frost:over(clad.glass(std("#a3a6a3",.3,0),{sky:"#c8cac6",up:"#a9afaf",town:"#b2b5b1",line:"#4a5550",mirror:.03,pane:[BAY,ROW],joint:0,tilt:.05,bow:.05,roofs:0,uv:true}),"bands",`
      float px=max(fwidth(vUv.y),2e-4),pu=max(fwidth(vUv.x),2e-4),up_=mod(vUv.y,cPane.y),run_=hkPos.x-hkPos.z;vec2 id=floor((vUv-cPane.zw)/cPane.xy);
      vec3 n_=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz),v_=normalize((hkLocal*vec4(isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):hkWorld-(cAtlas?cEye:cameraPosition),0.)).xyz),r_=reflect(v_,n_);
      float face_=max(.05,dot(r_,n_)),rise=r_.y/face_,go=dot(r_,vec3(n_.z,0.,-n_.x))/face_,far_=run_+go*22.;
      float top_=hkPos.y+rise*22.-(24.+16.*cWave(vec2(far_*.035+4.,1.))+7.*cWave(vec2(far_*.10,9.))),open_=smoothstep(-26.,20.,top_);
      vec2 q_=r_.xz/(max(r_.y,0.)+.5)*1.1;float cloud=cWave(q_*1.3+vec2(run_*.010,hkPos.y*.012))*.65+cWave(q_*3.1+vec2(7.+run_*.03,hkPos.y*.03))*.35;
      vec3 see_=mix(cLine,mix(cUp,cSky,smoothstep(.22,.72,cloud)),open_)*mix(.84,1.12,smoothstep(-.4,.8,r_.y));
      #define BAND(f_,o_) mix(.5,cWave(vec2(id.x*.13+o_,vUv.y*f_+o_*7.)),1.-smoothstep(.25,.75,px*f_))
      float raw=BAND(7.,1.)*.34+BAND(17.,2.)*.38+BAND(43.,3.)*.28,strips=smoothstep(.34,.64,raw);
      float slab=smoothstep(.95,.15,up_)*.6+smoothstep(4.35,4.8,up_)*.7,room=step(.80,cHash(vec2(floor(vUv.x/4.6),id.y)+2.7)),lamp=smoothstep(.16,.04,abs(up_-3.9))*room*smoothstep(.47,.40,abs(fract(vUv.x/2.3)-.5));
      outgoingLight*=(.985+.03*cHash(id+3.3))*(1.-.24*slab*(1.-.5*strips));
      outgoingLight*=mix(vec3(.62,.74,.69),vec3(1.18,1.19,1.16),strips);
      outgoingLight+=vec3(.20,.165,.11)*lamp*(1.-.5*strips)*cDay;
      see_*=mix(vec3(.90,.97,.94),vec3(1.),strips);float shine=mix(.55,.34,strips);shine+=(1.-shine)*.8*pow(1.-min(1.,abs(dot(n_,v_))),4.);outgoingLight=mix(outgoingLight,see_*cDay,shine);
      outgoingLight*=1.-.50*cRule(vUv.x,cPane.x,max(.026,pu*.55),pu)-.16*cRule(vUv.x-.09,cPane.x,.02,pu);
      outgoingLight+=vec3(.074,.078,.064)*(.55+.9*strips)*(.86+.28*cHash(id+7.1))*(1.+1.6*lamp)*max(0.,1.-cDay);`),
    // The terraces' walls: the same milky glass with upright joints only.
    flute:clad.glass(std("#c3cbc8",.3,.05),{sky:"#dbe3e2",up:"#b6c4c8",town:"#c0c7c5",mirror:.3,pane:[1.2,ROW],joint:far?60:44,line:"#7d8684",tilt:.05,bow:.06,roofs:0,uv:true}),
    // clear glass low down, where it shows the dark street; higher up it is mostly sky (veil)
    clear:clad.glass(std("#5d6d66",.05,.1,{transparent:true,opacity:far?.36:.30,depthWrite:false}),{sky:"#96a39f",up:"#7f8d8d",town:"#3f4a45",mirror:.36,pane:[1.63,1.6],joint:far?30:20,line:"#8fa09a",tilt:.10,bow:.12,roofs:50,uv:true}),
    veil:clad.glass(std("#97a29e",.07,.05,{transparent:true,opacity:.76,depthWrite:false}),{sky:"#c0c9c7",up:"#a4b0b2",town:"#c3cac8",mirror:.40,pane:[1.63,1.6],joint:far?30:16,line:"#7f8b87",tilt:.05,bow:.06,roofs:0,uv:true}),
    curtain:lived(std("#262d2e",.1,.1),"hotel",{cell:[2.3,2.4],lit:.15,mirror:.04,hang:[0,.05,0,.95],cloth:[[.36,.11,.12],[.42,.14,.14],[.30,.09,.10],[.46,.19,.18]]},{sky:"#9aa6a8",up:"#7d8c91",town:"#6b7170",mirror:.35,pane:[1.15,2.4],joint:far?40:30,line:"#5c6361",tilt:.12,bow:.12,roofs:44,uv:true}),
    violet:lived(std("#38365a",.1,.15),"office",{cell:[3.44,K.storey],lit:.10,fill:.3,depth:7,mirror:.05,wall:[.10,.08,.14],floor:[.06,.05,.08],hang:[1,0,0,0]},{sky:"#6d6581",up:"#625b78",town:"#5a526e",mirror:.74,pane:[1.72,K.storey],at:[0,76],joint:far?40:24,line:"#8a8499",tilt:.12,bow:.16,roofs:40,uv:true}),
    // The tower's flush glass: long storeys, a thin line at each floor.
    sheer:lived(std("#3a474c",.1,.1),"office",{cell:[4.5,K.storey],lit:.06,fill:.2,depth:6,mirror:.05,wall:[.16,.16,.15],floor:[.10,.09,.09],hang:[1,0,0,0]},{sky:"#ccd2d4",up:"#a9b6bb",town:"#d3d8d8",mirror:.70,pane:[1.5,K.storey],at:[0,75.7],joint:far?60:40,line:"#8b9696",tilt:.05,bow:.06,roofs:0,uv:true}),
    window:lived(std("#262d2e",.1,.1),"shop",{cell:[3.9,2.4],lit:.22,shelves:0,fill:.3,depth:4.5,mirror:.03,wall:[.24,.21,.17],floor:[.14,.12,.10]},{sky:"#8d9998",up:"#717f83",town:"#4b5350",mirror:.24,pane:[2.46,2.4],joint:far?40:30,line:"#5c6361",tilt:.12,bow:.12,roofs:75,uv:true}),
    rail:plate("#c5c8c6","#dcdfde","#9ea3a1"),slot:std("#1b1e1f",.8),
    white:plate("#dddcd9","#eceae7","#bcbab6",{panel:[3.2,1.6],joint:far?0:8,line:"#a9a7a3",matte:.6}),
    band:over(plate("#dddcd9","#eceae7","#bcbab6",{panel:[3.2,1.6],joint:far?0:8,line:"#a9a7a3",matte:.6}),"band","outgoingLight+=vec3(.36,.35,.39)*max(0.,1.-cDay);"),
    panel:plate("#d3d4d2","#e8eaea","#adafad",{panel:[2.03,K.storey],at:[0,75.7],joint:far?28:20,line:"#9d9f9e",matte:.6,vary:.035}),
    blank:plate("#a5aca8","#bcc4c0","#8a918d",{panel:[2.3,2.28],at:[0,26.2],joint:far?26:18,line:"#84888a"}),
    grey:plate("#8b8d8c","#aeb1b0","#6f7170",{panel:[1.9,2.4],joint:10,line:"#5b5d5c"}),
    ink:plate("#232833","#3b4250","#1c1f26",{panel:[2.44,1.4],joint:8,line:"#12141a",matte:.35}),
    maroon:std("#4e141a",.35,.1),bronze:std("#4a3a30",.4,.4),
    louvre:over(clad.metal(std("#8b8987",.6,.25),{sky:"#a9a8a5",town:"#6f6d6a",ribs:{pitch:160,width:70,depth:90,run:"across",behind:.16},matte:.6,vary:.02,roofs:40,uv:true}),"glow","outgoingLight+=vec3(.42,.27,.09)*max(0.,1.-cDay);"),
    dark:clad.metal(std("#3a3c3c",.6,.3),{sky:"#565a5b",town:"#2e3030",ribs:{pitch:150,width:60,depth:90,run:"across",behind:.1},matte:.5,vary:.02,roofs:40,uv:true}),
    stone:clad.tile(std("#87857f",.75),{color:"#87857f",grout:"#4d4b47",size:[900,600],joint:6,bond:0,vary:.06,gloss:.04,uv:true}),
    beige:std("#a8957c",.7,0,{emissive:"#8f7657",emissiveIntensity:.18}),
    steel:std("#b4bbb7",.45,.2),frame:std("#656467",.55,.4),wall:std("#a2a9a6",.7),hall:std("#7d7771",.8,0,{emissive:"#8f8272",emissiveIntensity:.22}),post:std("#7d8480",.45,.25),slab:std("#d5d8d5",.6,0,{emissive:"#c8bda6",emissiveIntensity:.14}),
    warm:std(far?"#a08a68":"#ffffff",.7,0,{emissive:far?"#d29a57":"#ffffff",emissiveIntensity:far?.32:.55}),soffit:std("#9a9996",.8),under2:std("#8d8983",.85),
    // tin: the i board. tab: inner ceilings, lit. cream: what is left of a floor seen across the atrium.
    tin:clad.metal(std("#93918c",.45,.3,{emissive:"#93918c",emissiveIntensity:.06}),{sky:"#a3a19c",town:"#8a8883",panel:[1.95,4.8],joint:far?0:10,line:"#8b8984",finish:"brushed-up",matte:.45,vary:.07,roofs:0,uv:true}),
    tab:std("#d2cdc3",.8,0,{emissive:"#d8c39c",emissiveIntensity:.42}),
    red:null,sign:std("#d8222d",.4),deck:std("#a3a19b",.95),under:std("#3f3a34",.95),plant:std("#b9bbb8",.8,.1),ivy:std("#3f5a2c",.95),brown:std("#6a5d4e",.95),lag:std("#6e6456",.9),duct:over(std("#6a5947",1),"lagged","float px=fwidth(vUv.x),s=fract(vUv.x/.62),fine=1.-smoothstep(.1,.5,px);outgoingLight*=1.-fine*.30*(1.-smoothstep(.0,.16,abs(s-.5)))-fine*.12*sin(vUv.x*3.1+2.*sin(vUv.x*.7));"),black:std("#151718",.7),// granite strips in light and dark bands along the fronts (2015-06), one dark band before the mat (2024-04), trodden and stained
    pave:over(clad.tile(std("#8f8b85",.85),{color:"#8f8b85",second:"#827e78",share:.35,grout:"#55524e",size:[900,300],joint:7,bond:.5,vary:.12,gloss:.02}),"bands",`
      float out_=max(hkPos.z-45.06,hkPos.x-20.32),px=fwidth(hkPos.x)+fwidth(hkPos.z),band=smoothstep(-px,px,abs(fract(out_/1.8)-.5)-.25),mat_=smoothstep(.85,.9,out_)*(1.-smoothstep(1.8,1.85,out_))*step(abs(hkPos.x-2.35),6.7);
      float line2=smoothstep(2.85,2.9,out_)*(1.-smoothstep(3.3,3.35,out_))*step(abs(hkPos.x-2.35),6.7);
      float grime=cWave(hkPos.xz*.45)*.5+cWave(hkPos.xz*1.7+5.)*.3+cWave(hkPos.xz*6.+9.)*.2,gum=smoothstep(.70,.95,cWave(hkPos.xz*vec2(2.1,5.3)+31.+2.*cWave(hkPos.xz*1.3)))*(1.-smoothstep(.02,.08,px));
      outgoingLight*=mix(1.,.76,band*.85)*mix(1.,.50,mat_)*mix(1.,.58,line2)*(.72+.52*grime)*(1.-.10*gum);`)
  };
  // The red wall inside the corner box: small matt tabs pressed out in wavy rows, each lapping the next, a thin shadow between
  // (2010-03); lamps along the floor edge and the ceiling wash it (2013-08, 2024-12). At night it glows.
  M.red=over(std("#e22a20",.85,0,{emissive:"#e2281c",emissiveIntensity:.24}),"tabs",`
      vec2 q=vUv/vec2(.34,.21);float fw=max(fwidth(q.x),fwidth(q.y)),fine=1.-smoothstep(.30,.9,fw);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);
      float lens=.13*sin(3.1416*f.y),slit=(1.-smoothstep(lens-.02-fw,lens+.03+fw,f.x))*smoothstep(.03,.2,f.y),swell=.80+.34*sin(1.5708*min(1.,f.x*1.15)),lap=mix(.72,1.,smoothstep(0.,.24+fw,f.y));
      float lamp_=0.;for(int i=0;i<2;i++){float d=(i==0?17.3:23.5)-vUv.y;lamp_+=smoothstep(2.6,.2,d)*step(0.,d)*smoothstep(.62,.05,abs(fract(vUv.x/1.7)-.5)*(1.7-.35*d));}
      outgoingLight*=mix(.90,swell*lap*(1.-.80*slit),fine)*(1.+.55*lamp_);outgoingLight+=vec3(.10,.035,.02)*lamp_;`);
  M.duct.defines={...M.duct.defines,USE_UV:""};M.red.defines={...M.red.defines,USE_UV:""};

  // The walls seen across the atrium: on each storey a pale floor edge, a glass rail and shops lit in their own ways.
  if(!far){const pic=hk.canvas(1024,512,(c,w,h)=>{const r=hk.rng(17),m=h/4.75;c.fillStyle="#b9ae9c";c.fillRect(0,0,w,h);c.fillStyle="#e8e0cf";c.fillRect(0,0,w,.35*m);
      for(let x=0,i=0;x<w;i++){const v=[190,130,230,160,170,144][i%6],tone=["#e9d6ae","#d8cdbb","#f0e4c8","#8f8478","#e6d9c2","#cfb58c"][i%6];c.fillStyle="#6d6256";c.fillRect(x,.5*m,v,4.25*m);c.fillStyle=tone;c.fillRect(x+7,1.35*m,v-14,3.2*m);c.fillStyle=["#4d4038","#7a2f2c","#39424a","#a08a68","#2f2b29","#5c5147"][i%6];c.fillRect(x+7,.6*m,v-14,.65*m);c.fillStyle="#f6eedb";c.fillRect(x+v*.3,.85*m,v*.4,.16*m);
        for(let k=0;k<4;k++)for(let j=0;j<6;j++){c.fillStyle=["#7b6a55","#a8543f","#53616b","#f4ecdc","#b39a6d"][Math.floor(r()*5)];const y=(1.9+k*.62)*m,z=(.14+.3*r())*m;c.fillRect(x+14+j*(v-28)/6,y-z+.4*m,(v-28)/6*(.4+.5*r()),z);}c.fillStyle="#fff3d6";for(let j=0;j<3;j++)c.fillRect(x+v*(.2+.3*j),1.38*m,10,5);x+=v;}
      c.fillStyle="rgba(214,226,220,.42)";c.fillRect(0,3.65*m,w,.95*m);c.fillStyle="#d9dcda";c.fillRect(0,3.6*m,w,5);c.fillStyle="#e8e0cf";c.fillRect(0,4.6*m,w,h);});
    pic.wrapS=pic.wrapT=T.RepeatWrapping;pic.repeat.set(1/12,1/4.75);pic.offset.set(0,-11.7/4.75);M.warm.map=M.warm.emissiveMap=pic;}

  // ---- helpers of the skin
  // A rail: two pale metal lines with a dark slot between them, standing proud of the glass.
  const rail=(w,a,b,y,g=mall)=>{if(far)return (w.pane(g,M.slot,a,b,y-.27,y-.1,.06),w.bar(g,M.rail,a,b,y-.1,y+.16,0,.10,false,true));w.pane(g,M.slot,a,b,y-.21,y+.07,.03);w.bar(g,M.rail,a,b,y+.07,y+.17,0,.13);w.bar(g,M.rail,a,b,y-.15,y-.03,0,.13);};
  // Frosted glass in one pane to a storey; the upright joints shift from row to row, as photographed.
  const frost=(w,a,b,y0,y1,g=mall,m=M.frost)=>{
    const cuts=[y0,...RAIL.filter(y=>y>y0+.3&&y<y1-.3),y1];
    for(let i=0;i<cuts.length-1;i++){const k=RAIL.findIndex(y=>y>cuts[i]+.2),s=((k*37)%10)/10*BAY,v=k*ROW;w.pane(g,m,a,b,cuts[i],cuts[i+1],0,(t,y)=>[t+s,v+(y-cuts[i])]);if(i)rail(w,a,b,cuts[i],g);}
  };
  const clear=(w,a,b,y0,y1,d=0,g=mall,wide=1.63,from=a)=>w.pane(g,y0>26?M.veil:M.clear,a,b,y0,y1,d,(t,y)=>[(t-from)/wide*1.63,y-y1]);

  // ---- south front, Peking Road
  const [OA,OB]=K.open.map(sx),SE=sx(X),SW=0;
  frost(S,SW,OA,7.1,26.2);frost(S,SW,SE,26.2,40.3);
  // 40.3 to 44.8: a blank upper half over a strip of window, red curtains on the left and louvres on the right, round the corner to z 37
  const strip=(w,a,b)=>{w.pane(mall,M.blank,a,b,42.6,44.8);w.bar(mall,M.rail,a,b,42.55,42.68,0,.06,false);};
  strip(S,SW,SE);strip(E,0,ez(37.3));
  S.pane(mall,M.curtain,SW,sx(1),40.3,42.6,-.05);S.pane(mall,M.louvre,sx(1),SE,40.3,42.6,-.04);E.pane(mall,M.louvre,0,ez(37.3),40.3,42.6,-.04);
  for(const w of [S,E])for(const y of [40.3,44.8])rail(w,0,w===S?SE:ez(37.3),y);
  frost(S,SW,SE,44.8,49.4);rail(S,SW,OA,7.16);rail(S,SW,SE,26.2);rail(S,SW,SE,49.4);
  clear(S,SW,SE,49.4,K.skin,0,mall,1.27);S.bar(mall,M.blank,sx(7),sx(8.7),49.6,55.3,-.12,.03);
  for(const y of [55,60,65,70])S.bar(mall,M.rail,SW,SE,y-.03,y+.03,0,.03,false);
  S.bar(mall,M.rail,SW-.03,SE+.03,K.skin-.06,K.skin+.06,-.12,.05);

  // ---- east front, Nathan Road
  const EN=ez(-41.7),ES=ez(14),EG=ez(GAP[1]),ET=ez(GAP[0]-.3);
  frost(E,0,EG,26.2,40.3);frost(E,ez(37.3),EG,40.3,49.4);frost(E,0,ez(37.3),44.8,49.4);rail(E,0,EG,49.4);rail(E,0,E.L,26.2);
  frost(E,ES,EN,12,26.2);frost(E,ET,EN,26.2,71.3);rail(E,ET,E.L,71.3);
  E.pane(mall,M.grey,EN,E.L,12,71.3);E.pane(mall,M.grey,ET,E.L,71.3,75.7);
  clear(E,0,EG,49.4,K.skin);clear(E,EG,ET,26.2,K.midSkin);
  for(const y of [55,60,65,70])E.bar(mall,M.rail,0,y>60?EG:ET,y-.03,y+.03,0,.03,false);
  for(const y of [31,35.8,40.3,44.8,49.4])E.bar(mall,M.rail,EG,ET,y-.03,y+.03,0,.03,false);
  E.bar(mall,M.rail,0,EG,K.skin-.06,K.skin+.06,-.12,.05);E.bar(mall,M.rail,EG,ET,K.midSkin-.06,K.midSkin+.06,-.12,.05);
  E.bar(mall,M.rail,EG-.12,EG+.12,26.2,K.midSkin,-.02,.06);E.bar(mall,M.rail,ET-.12,ET+.12,26.2,71.3,-.02,.06);
  {const a=ez(-32.5),b=ez(-34.8);E.bar(mall,M.rail,a,b,56.7,58.3,0,.08);E.pane(mall,M.dark,a+.15,b-.15,56.85,58.15,.13);}
  // the corner box: clear glass from the name band to 26.2 m, with two steel lines
  clear(S,sx(9),SE,12,26.2,0,mall,1.257,SE);clear(E,0,ES,12,26.2);
  for(const y of [16.6,21.35]){S.bar(mall,M.rail,sx(9),SE,y-.03,y+.03,0,.02,false);E.bar(mall,M.rail,0,ES,y-.03,y+.03,0,.02,false);}
  for(const [w,t] of [[S,sx(9)],[E,ES]])w.bar(mall,M.rail,t-.08,t+.08,12,26.2,-.1,.06);

  // ---- what stands behind the clear glass
  const cols=[];                                                  // steel columns right behind the skin
  const post=(x,z,y0,y1,w=.45)=>{block(inside,y0<26?M.post:M.steel,x-w/2,x+w/2,y0,y1,z-w/2,z+w/2,"tu");cols.push([x,z,y0,y1]);};
  const slabs=[12,16.5,21.2,26.2,31,35.8,40.3,44.8,49.4,55,60,65,70];
  // south block, upper part: a white room two metres deep on Peking Road, an atrium 6.8 m deep on Nathan Road
  const back=wall([-X+1.7,Z-2.1],[K.atrium,Z-2.1]),side=wall([K.atrium,Z-2.1],[K.atrium,GAP[1]]),mid=wall([K.atrium,GAP[1]],[K.atrium,GAP[0]]);
  back.pane(inside,M.wall,0,back.L,49.4,K.south);side.pane(inside,M.wall,0,side.L,49.4,K.south);mid.pane(inside,M.wall,0,mid.L,26.2,K.mid+4.6);
  for(const y of [55,60,65,70]){back.bar(inside,M.slab,0,back.L,y-.32,y+.12,0,.9);side.bar(inside,M.slab,0,side.L,y-.32,y+.12,0,1.3);side.pane(inside,M.warm,0,side.L,y-2.9,y-.4,.05);
    S.bar(inside,M.steel,0,S.L,y-.16,y+.16,-.95,-.65,false);E.bar(inside,M.steel,0,EG,y-.16,y+.16,-.95,-.65,false);}
  for(const y of slabs.slice(3,11)){if(y<56)mid.bar(inside,M.slab,0,mid.L,y-.32,y+.12,0,1.3);E.bar(inside,M.steel,EG,ET,y-.16,y+.16,-.95,-.65,false);if(y<55)mid.pane(inside,M.warm,0,mid.L,y+.7,y+3.4,.05);}
  for(let i=0;i<=7;i++)post(-X+1.1+i*(2*X-2.2)/7,Z-.95,49.5,K.skin-.2);
  for(let z=Z-8.6;z>GAP[1];z-=8.2)post(X-.95,z,49.5,K.skin-.2);
  for(let z=GAP[1]-.4;z>GAP[0];z-=6.9)post(X-.95,z,26.3,K.midSkin-.2);
  for(const [x0,x1,z0,z1,y] of [[-X+.1,-X+1.7,GAP[1],Z-2.1,49.42],[-X+.1,X-.1,Z-2.1,Z-.1,49.42],[K.atrium,X-.1,GAP[1],Z-2.1,49.42],[K.atrium,X-.1,GAP[0],GAP[1],26.25]])face(inside,M.slab,[[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]]);
  // Express escalators climb along the glass on Nathan Road: a long slope for each flight (2022-07, 2024-12, 2019-02).
  const RUN=[[40,59.5,25,50.4],[29.5,65.5,22,60.6],[10.2,48.4,2.6,44.6],[10.2,35.2,2.6,31.2],[9.4,54.2,-14.8,40.6],...(far?[[42.4,12.2,25.6,21.5]]:[])];
  for(const [z0,y0,z1,y1] of RUN)for(const s of [0,1]){const x=16.2+s*1.75;for(const d of far?[0]:[-.62,.62])beam(inside,M.steel,[x+d,y0+.45,z0],[x+d,y1+.45,z1],far?1.1:.16);if(!far){const q=[[x-.55,y0+.02,z0],[x+.55,y0+.02,z0],[x+.55,y1+.02,z1],[x-.55,y1+.02,z1]];face(inside,M.black,z0>z1?q:q.reverse());const u=[[x-.7,y0-.75,z0],[x-.7,y1-.75,z1],[x+.7,y1-.75,z1],[x+.7,y0-.75,z0]];face(inside,M.slab,z0>z1?u:u.reverse());for(const d of [-.7,.7])for(const f of [1,-1]){const v=[[x+d,y0-.75,z0],[x+d,y1-.75,z1],[x+d,y1+.35,z1],[x+d,y0+.35,z0]];face(inside,M.slab,f>0?v:v.reverse());}}}
  // the corner box: red basketwork round a room set back behind the escalators, a dark ceiling, steel posts and lines
  const RED=[wall([9.4,42.1],[15.2,42.1]),wall([15.2,42.1],[15.2,20.5])];
  for(const w of RED){w.pane(inside,M.red,0,w.L,12.2,23.6);w.bar(inside,M.slab,0,w.L,11.9,12.2,-.1,.2);}
  wall([15.2,20.5],[15.2,14]).pane(inside,M.hall,0,6.5,12,26);
  face(inside,M.black,[[9,26.1,GAP[1]+3],[X,26.1,GAP[1]+3],[X,26.1,Z-.05],[9,26.1,Z-.05]]);face(inside,M.slab,[[9,12.14,Z-.1],[X-.1,12.14,Z-.1],[X-.1,12.14,14],[9,12.14,14]]);
  wall([X,14],[15.2,14]).pane(inside,M.hall,0,5,12,26);wall([9.05,14],[9.05,Z]).pane(inside,M.wall,Z-14-4,Z-14-2.9,12,26);
  for(const [x,z] of [[X-1.15,Z-1.15],[13.3,Z-1.15],[X-1.15,36.4],[X-1.15,28.2],[X-1.15,20.2]])post(x,z,12.1,26.1,.62);
  for(const y of [16.6,21.35]){S.bar(inside,M.post,sx(9),SE-1,y-.2,y+.2,-1.35,-.95);E.bar(inside,M.post,1,ES,y-.2,y+.2,-1.35,-.95);}

  // ---- the opening over the entrance: 13.3 m wide, glass 1.9 m back, a deep white metal lintel
  const IN=wall([K.open[0],K.recess],[K.open[1],K.recess]);
  clear(IN,0,IN.L,5.5,K.lintel,0,mall,IN.L/8,0);
  frost(wall([K.open[0],Z],[K.open[0],K.recess]),0,Z-K.recess,7.1,K.lintel);
  wall([K.open[1],K.recess],[K.open[1],Z]).pane(mall,M.grey,0,Z-K.recess,0,12);
  face(mall,M.white,[[K.open[0],K.lintel,K.recess],[K.open[1],K.lintel,K.recess],[K.open[1],K.lintel,Z],[K.open[0],K.lintel,Z]]);S.bar(mall,M.blank,OA,OB,K.lintel+.35,26.02,-.3,.05);S.bar(mall,M.grey,OA,OB,K.lintel,K.lintel+.35,-.3,.02);
  // the atrium behind it: floors with glass edges, lit ceilings, a wall of shops at the back
  const [HX0,HX1]=K.open,HB=12;K.hallBack=HB;
  for(const [y,z] of [[5.5,28],[11.7,17.2],[16.5,31],[21.2,34]]){block(inside,M.slab,HX0,HX1,y-.4,y,HB,z);if(!far){const w=wall([HX0,z],[HX1,z]);w.bar(inside,M.rail,0,w.L,y+1.02,y+1.08,-.03,.03);}face(inside,M.tab,[[HX0,y-.41,HB],[HX1,y-.41,HB],[HX1,y-.41,z],[HX0,y-.41,z]]);}
  wall([HX0,HB],[HX1,HB]).pane(inside,M.warm,0,13.3,5.5,K.lintel);face(inside,M.tab,[[HX0,K.lintel,HB],[HX1,K.lintel,HB],[HX1,K.lintel,K.recess],[HX0,K.lintel,K.recess]]);
  for(const t of [1,-1]){const x=t>0?HX0:HX1,w=t>0?wall([x,K.recess],[x,HB]):wall([x,HB],[x,K.recess]);w.pane(inside,M.hall,0,w.L,5.5,K.lintel);for(const y of [7.2,13.2,18])w.pane(inside,M.window,t>0?6:3,t>0?w.L-3:w.L-6,y,y+2.4,.04);}

  // ---- west front, Lock Road (no photograph of the whole wall: frosted glass as on the other fronts, the clear corner seen from the tower)
  const WG=wz(GAP[0]),WS=wz(GAP[1]);
  frost(W,0,WG,7.1,71.3);rail(W,0,WG,7.16);W.pane(mall,M.grey,0,WG,71.3,75.7);frost(W,WG,W.L,7.1,30.8);rail(W,WG,W.L,7.16);frost(W,WS,W.L,30.8,49.4);rail(W,WS,W.L,49.4);
  clear(W,WS,W.L,49.4,K.skin,0,mall,1.69);for(const y of [55,60,65,70]){W.bar(mall,M.rail,WS,W.L,y-.03,y+.03,0,.03,false);W.bar(inside,M.steel,WS,W.L,y-.16,y+.16,-.95,-.65,false);}
  wall([-X+1.7,GAP[1]],[-X+1.7,Z-2.1]).pane(inside,M.wall,0,Z-2.1-GAP[1],49.4,K.south);W.bar(mall,M.rail,WS,W.L,K.skin-.06,K.skin+.06,-.12,.05);
  // north: a blank wall against the neighbour up to the tower
  N.pane(mall,M.blank,0,N.L,0,75.7);

  // ---- terraces stepping up from Lock Road between the two blocks
  const STEP=[[-X,30.8],[-15,35.5],[-9.6,40],[-5,44.5],[.8,49],[8.5,K.mid],[K.atrium]];
  const [Z0,Z1]=GAP;
  for(let i=0;i<6;i++){
    const [x0,y]=STEP[i],x1=STEP[i+1][0],w=wall([x0,Z0],[x0,Z1]);
    face(garden,M.deck,[[x0,y,Z1],[x1,y,Z1],[x1,y,Z0],[x0,y,Z0]]);
    if(i){const b=STEP[i-1][1];w.pane(garden,M.flute,0,w.L,b,y,0,(t,v)=>[t,v-b]);if(i>1){w.pane(garden,M.window,1.2,w.L-1.2,b+.1,b+2.5,.03,(t,v)=>[t,v-b]);w.bar(garden,M.rail,1.2,w.L-1.2,b+2.5,b+2.62,0,.08,false);}}
    // white coping with a trough of ivy, a glass balustrade behind it
    block(garden,M.white,x0-.08,x0+.95,y-.75,y+.55,Z0,Z1,"u");
    if(far)block(garden,M.ivy,x0-.05,x0+.8,y+.5,y+.85,Z0+.4,Z1-.4,"u");
  }
  const sN=wall([K.atrium+6.8,GAP[1]],[-X,GAP[1]]),tS=wall([-X,GAP[0]],[X,GAP[0]]);
  // the two blocks' walls above the terraces: banded glass with a strip of windows under louvres (2009-12)
  for(const [w,x] of [[sN,t=>X-t],[tS,t=>t-X]])for(let i=0;i<6;i++){
    const a=STEP[i][0],b=w===tS?Math.min(3.1,STEP[i+1][0]):i===5?X:STEP[i+1][0],[p,q]=w===sN?[X-b,X-a]:[a+X,b+X],y=STEP[i][1],end=w===sN?K.skin:75.7;
    if(q<=p)continue;const z=Math.max(y,i===5&&w===sN?K.midSkin:0);
    frost(w,p,q,z,Math.max(z,59.2),garden);w.pane(garden,M.window,p,q,59.2,62,-.05);w.pane(garden,M.louvre,p,q,62,63.4);frost(w,p,q,63.4,end,garden);rail(w,p,q,59.2,garden);rail(w,p,q,63.4,garden);
  }
  // the middle part's own roof and the head of its glass
  face(garden,M.clear,[[K.atrium,K.midSkin,Z1],[X,K.midSkin,Z1],[X,K.midSkin,Z0],[K.atrium,K.midSkin,Z0]]);wall([K.atrium,Z0],[K.atrium,Z1]).pane(garden,M.flute,0,Z1-Z0,K.mid,K.midSkin,0,(t,v)=>[t,v-K.mid]);

  // ---- tower
  const ZB=K.box,XB=K.boxW,TE=wall([X,ZB],[X,-Z]),TW=wall([-X,-Z],[-X,Z0]),TS=wall([-X,Z0],[XB,Z0]),TR=wall([XB,Z0],[X,Z0]),lines=(w,a,b,ys)=>{for(const y of ys)w.bar(tower,M.rail,a,b,y-.06,y+.06,0,.05,false);};
  TE.pane(tower,M.sheer,-ZB+Z0+0,TE.L,75.7,K.top);lines(TE,4.8,TE.L,FLOORS);TW.pane(tower,M.sheer,0,TW.L,75.7,K.top);lines(TW,0,TW.L,FLOORS);
  TS.pane(tower,M.sheer,0,TS.L,75.7,K.top);lines(TS,0,TS.L,FLOORS);
  // three violet boxes, each two storeys, with terraces cut in between them
  const BOX=[[74.8,85.4],[93,103.6],[110.8,121]],fw=wall([XB,ZB],[X,ZB]),bw=wall([XB,Z0],[XB,ZB]),be=wall([X,ZB],[X,Z0]);
  for(const [y0,y1] of BOX){
    const v=(t,y)=>[t,y-y0+76-1.2];
    fw.pane(tower,M.violet,0,fw.L,y0,y1,0,v);bw.pane(tower,M.violet,0,bw.L,y0,y1,0,v);be.pane(tower,M.sheer,0,be.L,y0,y1);
    for(const w of [fw,bw,be]){lines(w,0,w.L,[y0+1.2,y0+5.75]);w.bar(tower,M.rail,0,w.L,y1-.55,y1+.02,-.12,.06);w.bar(tower,M.rail,0,w.L,y0-.02,y0+.22,-.1,.06);}
    face(tower,M.under2,[[XB,y0,Z0],[X,y0,Z0],[X,y0,ZB],[XB,y0,ZB]]);face(tower,M.deck,[[XB,y1-.5,ZB],[X,y1-.5,ZB],[X,y1-.5,Z0],[XB,y1-.5,Z0]]);
  }
  for(const [y0,y1] of [[85.4,93],[103.6,110.8],[121,K.top]]){TR.pane(tower,M.window,0,TR.L,y0-.5,y1);TR.bar(tower,M.rail,0,TR.L,(y0+y1)/2+.2,(y0+y1)/2+.36,0,.06);}
  // under the lowest box: dark metal with a strip of banded glass
  {const w=wall([XB,Z0+.02],[X,Z0+.02]);w.pane(tower,M.grey,0,w.L,K.midSkin,74.8);w.pane(tower,M.flute,1.5,w.L-6,62,71,.03,(t,y)=>[t,y-62]);for(const y of [65.7,71.2])rail(w,0,w.L,y,tower);}
  // north wall: white panels between two narrow strips of blue glass, five hung sheets with the mall's sign
  const G=1.65;for(const [a,b] of [[0,G],[N.L-G,N.L]])N.pane(tower,M.sheer,a,b,75.7,K.top);N.pane(tower,M.panel,G,N.L-G,75.7,K.top);lines(N,0,N.L,FLOORS.filter(y=>y<91));
  const hei='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',arial='"Helvetica Neue",Arial,Helvetica,sans-serif';
  const poster=(g,w,t0,t1,y0,y1,d,W_,H_,paint,more={})=>{const pic=hk.canvas(W_,H_,paint),m=new T.Mesh(new T.PlaneGeometry(t1-t0,y1-y0),std("#fff",.6,0,{map:pic,...more}));if(more.emissive)m.material.emissiveMap=pic;m.position.set(...w.at((t0+t1)/2,(y0+y1)/2,d));m.rotation.y=w.turn;m.userData.sign=true;m.renderOrder=3;g.add(m);return m;};
  const clearText={transparent:true,depthWrite:false,alphaTest:.05};
  // text squeezed or stretched to lie between x0 and x1
  const fit=(c,text,x0,x1,y,size,color,font,weight=500)=>{c.save();c.font=`${weight} ${size}px ${font}`;c.textAlign="center";c.textBaseline="middle";c.fillStyle=color;const w=c.measureText(text).width;c.translate((x0+x1)/2,y);c.scale((x1-x0)/w,1);c.fillText(text,0,0);c.restore();};
  // The mall's English name is set in a wide, thin humanist face. Its letters are drawn here stroke by stroke after the photographs
  // (2021-05, 2022-12), so they look the same on every machine. Units: the height of a capital, from the foot of the line up.
  const FACE={S:[.6,"M.54 .88C.44 1.04 .07 1.06 .07 .76C.07 .46 .55 .56 .55 .26C.55 -.07 .16 -.06 .04 .11"],Q:[1,"M.5 1C.17 1 .03 .76 .03 .5C.03 .24 .17 0 .5 0C.83 0 .97 .24 .97 .5C.97 .76 .83 1 .5 1M.56 .05L.98 -.17"],U:[.76,"M.07 1L.07 .37C.07 -.12 .69 -.12 .69 .37L.69 1"],
    A:[.78,"M.02 0L.39 1L.76 0M.16 .33L.62 .33"],R:[.63,"M.08 0L.08 1L.30 1C.64 1 .64 .5 .30 .5L.08 .5M.28 .5L.62 0"],E:[.56,"M.53 1L.08 1L.08 0L.54 0M.08 .53L.47 .53"],C:[.82,"M.8 .88C.52 1.1 .04 .98 .04 .5C.04 .02 .52 -.1 .8 .12"],
    h:[.56,"M.07 0L.07 1.06M.07 .42C.15 .76 .50 .80 .50 .42L.50 0"],n:[.56,"M.07 0L.07 .68M.07 .42C.15 .76 .50 .80 .50 .42L.50 0"],o:[.68,"M.34 .68C.12 .68 .04 .52 .04 .34C.04 .16 .12 0 .34 0C.56 0 .64 .16 .64 .34C.64 .52 .56 .68 .34 .68"],
    p:[.66,"M.07 -.32L.07 .68M.07 .46C.12 .60 .22 .68 .34 .68C.68 .68 .68 0 .34 0C.22 0 .12 .08 .07 .22"],g:[.62,"M.60 .68L.30 .68C.0 .68 .0 .28 .30 .28C.58 .28 .56 .68 .30 .68M.16 .31C-.02 .16 .12 .06 .34 .05C.66 .03 .64 -.30 .30 -.30C-.02 -.30 .0 -.06 .20 .05"],
    e:[.60,"M.05 .37L.55 .37C.55 .78 .05 .80 .05 .34C.05 -.08 .42 -.06 .55 .10"],t:[.40,"M.17 .90L.17 .20C.17 -.02 .30 -.02 .38 .03M.0 .68L.36 .68"],r:[.36,"M.07 0L.07 .68M.07 .42C.12 .62 .24 .70 .35 .66"],i:[.16,"M.08 0L.08 .68M.08 .88L.08 .99"]};
  const gill=(c,text,x0,x1,base,cap,color,thick=.1)=>{let at=0;const set=[];for(const ch of text){if(ch===" "){at+=.42;continue;}set.push([FACE[ch][1],at]);at+=FACE[ch][0]+.15;}const k=(x1-x0)/(at-.15);
    c.save();c.strokeStyle=color;c.lineWidth=cap*thick;c.lineJoin="round";c.beginPath();for(const [d,o] of set)for(const [,op,n] of d.matchAll(/([MLC])([^MLC]*)/g)){const q=n.trim().split(" ").map((v,i)=>i%2?base-v*cap:x0+(o+ +v)*k);if(op==="M")c.moveTo(...q);else if(op==="L")c.lineTo(...q);else c.bezierCurveTo(...q);}c.stroke();c.restore();};
  // Chinese beside it: one character at a time, evenly spaced
  const han=(c,text,x0,x1,y,size,color,weight=300)=>{const t=[...text];c.save();c.font=`${weight} ${size}px ${hei}`;c.textAlign="center";c.textBaseline="middle";c.fillStyle=color;t.forEach((ch,i)=>c.fillText(ch,x0+size/2+(x1-x0-size)*i/(t.length-1),y));c.restore();};
  // The mall's mark: a red square with an i cut out of it, the dot standing over its top edge. x,y: its upper left corner.
  const mark=(c,x,y,s,red="#cf1f2b",slot="#e9e8e6")=>{c.fillStyle=red;c.fillRect(x,y,s,s);c.fillStyle=slot;c.beginPath();c.rect(x+s*.27,y-1,s*.12,s*.52);c.arc(x+s*.33,y+s*.51,s*.06,0,Math.PI);c.fill();c.fillStyle=red;c.beginPath();c.arc(x+s*.33,y-s*.085,s*.075,0,7);c.fill();};
  {const a=nx(18.8),b=nx(-18.8),y0=89.9,y1=124.2,div=[10.85,4.1,-4.6,-11.8].map(nx);
    poster(tower,N,a,b,y0,y1,.10,1024,934,(c,w,h)=>{const u=w/37.6,Y=y=>(y1-y)*u,P=x=>(18.8-x)*u;c.fillStyle="#e4e3e1";c.fillRect(0,0,w,h);const r=hk.rng(3);
      c.fillStyle="#d94c5e";c.fillRect(P(10.85),Y(118.1),22.65*u,19.6*u);c.globalAlpha=.10;for(let i=0;i<150;i++){c.fillStyle=r()<.6?"#fff":"#8e1426";c.fillRect(P(10.85),Y(98.5)-r()*19.6*u,(r()<.5?6.7:15.4)*u,1+r()*3);}c.globalAlpha=1;
      c.fillStyle="#e4e3e1";c.beginPath();c.rect(P(6.3),Y(118.2),1.9*u,10.2*u);c.arc(P(5.35),Y(108.05),.95*u,0,Math.PI);c.fill();c.fillStyle="#d94c5e";c.beginPath();c.arc(P(5.3),Y(120.2),1.15*u,0,7);c.fill();
      han(c,"國際廣場",P(13.6),P(3.4),Y(95.5),1.9*u,"#dcaeb4",400);han(c,"購物中心",P(-1.8),P(-13.4),Y(95.5),1.9*u,"#dcaeb4",400);gill(c,"i SQUARE Shopping Centre",P(10.4),P(-9.6),Y(92.3),1.0*u,"#dfb9be",.115);});
    for(const t of div)N.bar(tower,M.rail,t-.16,t+.16,y0,y1,.05,.2,true,false);N.bar(tower,M.rail,a-.1,b+.1,y1,y1+.16,.02,.24);N.bar(tower,M.rail,a-.1,b+.1,y0-.16,y0,.02,.24);
    if(!far)for(const y of [y0-.3,y1+.1])[a,...div,b].slice(0,-1).forEach((t,i,q)=>{const e=[...div,b][i];for(const k of [.3,.72])N.bar(tower,M.frame,t+(e-t)*k-.09,t+(e-t)*k+.09,y,y+.32,.1,.95);});}

  // ---- the crown: an open steel cage round the roof, plain sheets in the middle of its north side
  const cage=(w,a,b,y0,y1,deep)=>{const n=Math.max(2,Math.round((b-a)/2.9)),rows=far?2:3,q=far?.24:.17;
    for(let i=0;i<=n;i++){const t=a+(b-a)*i/n;for(const d of far?[-.12]:[-.12,-deep])beam(roof,M.frame,w.at(t,y0,d),w.at(t,y1,d),q);if(!far)for(let r=1;r<=rows;r++)beam(roof,M.frame,w.at(t,y0+(y1-y0)*r/rows,-.12),w.at(t,y0+(y1-y0)*r/rows,-deep),.11);}
    for(let r=0;r<=rows;r++)for(const d of far?[-.12]:[-.12,-deep])beam(roof,M.frame,w.at(a,y0+(y1-y0)*r/rows,d),w.at(b,y0+(y1-y0)*r/rows,d),q);
    if(!far)for(let i=0;i<n;i++)beam(roof,M.frame,w.at(a+(b-a)*i/n,i%2?y0:y1,-deep),w.at(a+(b-a)*(i+1)/n,i%2?y1:y0,-deep),.09);};
  const [cy0,cy1]=[K.top,K.crown];
  cage(N,0,nx(7.5),cy0,cy1,4.6);cage(N,nx(-14),N.L,cy0,cy1,4.6);N.bar(roof,M.panel,nx(7.5),nx(-14),cy0,cy1,-4.6,-.1);
  cage(TE,0,TE.L,cy0,cy1,4.6);cage(fw,0,fw.L,cy0,cy1,4.6);cage(TS,0,TS.L,cy0,cy1-2.4,4.6);cage(TW,0,TW.L,cy0,cy1,4.6);
  // the open deck under the crown's south side: posts where the box below stops
  for(let i=0;i<=5;i++)beam(roof,M.frame,fw.at(.3+i*(fw.L-.6)/5,121,-.3),fw.at(.3+i*(fw.L-.6)/5,cy0,-.3),.3);fw.bar(roof,M.rail,0,fw.L,cy0-.35,cy0,-.3,.04);be.bar(roof,M.rail,0,be.L,cy0-.35,cy0,-.3,.04);TE.bar(roof,M.rail,4.8,TE.L,cy0-.1,cy0+.15,-.2,.08);
  N.bar(roof,M.rail,0,N.L,cy0-.1,cy0+.15,-.2,.08);TS.bar(roof,M.rail,0,TS.L,cy0-.1,cy0+.15,-.2,.08);TW.bar(roof,M.rail,0,TW.L,cy0-.1,cy0+.15,-.2,.08);
  face(roof,M.deck,[[-X,cy0,Z0],[X,cy0,Z0],[X,cy0,-Z],[-X,cy0,-Z]]);face(roof,M.deck,[[XB,cy0-.05,ZB],[X,cy0-.05,ZB],[X,cy0-.05,Z0],[XB,cy0-.05,Z0]]);
  // plant on the tower's roof: positions from the government orthophoto, heights guessed
  const box=(...q)=>block(roof,M.plant,...q);
  box(-13.5,7,cy0,cy0+4.4,-37,-24.5);box(-4,3,cy0+4.4,cy0+6.4,-34,-28);box(9,14.5,cy0,cy0+2.6,-38,-22);box(6,18,cy0,cy0+.7,-16.5,-14.5);box(-15,-9,cy0,cy0+2.4,-23,-19);
  {const n=far?8:20,R=1.5,cx=-13.5,cz=-42;for(let i=0;i<n;i++)for(let j=0;j<3;j++){const p=(a,b)=>[cx+R*Math.cos(b)*Math.sin(a),cy1-1.2+R*1.25*Math.sin(b),cz+R*Math.cos(b)*Math.cos(a)],a0=i/n*6.2832,a1=(i+1)/n*6.2832,b0=j*.5236,b1=(j+1)*.5236;face(roof,M.white,[p(a0,b0),p(a1,b0),p(a1,b1),p(a0,b1)]);}block(roof,M.plant,cx-1.3,cx+1.3,cy0,cy1-1.1,cz-1.3,cz+1.3,"u");}
  const crane=(x0,z0,x1,z1,y,lift)=>{const a=Math.atan2(z1-z0,x1-x0),c=Math.cos(a),s=Math.sin(a);block(roof,M.plant,x0-1.1,x0+1.1,y,y+1.6,z0-1.1,z0+1.1);beam(roof,M.white,[x0,y+1.4,z0],[x0,y+lift,z0],.7);beam(roof,M.white,[x0-c*2.6,y+lift,z0-s*2.6],[x1,y+lift+.5,z1],.5);beam(roof,M.white,[x1-s*1.6,y+lift+.3,z1+c*1.6],[x1+s*1.6,y+lift+.3,z1-c*1.6],.35);};
  crane(5,-31,-4,-19,cy0+2.6,5.6);crane(-4,14,12,24.5,K.south+.2,3.1);
  // south block: roof, white parapet, a paved west part, plant in the east part
  face(roof,M.under,[[-X+1.7,K.south,Z-2.1],[K.atrium,K.south,Z-2.1],[K.atrium,K.south,Z1],[-X+1.7,K.south,Z1]]);
  for(const [a,b] of [[[-X+1.7,Z-2.1],[K.atrium,Z-2.1]],[[K.atrium,Z-2.1],[K.atrium,Z1+.1]],[[K.atrium,Z1+.14],[-X+1.7,Z1+.14]],[[-X+1.7,Z1+.1],[-X+1.7,Z-2.1]]])wall(a,b).bar(roof,M.white,0,wall(a,b).L,K.south-.2,K.south+3.0,-.8,0);
  face(roof,M.clear,[[-X,K.skin,Z],[X,K.skin,Z],[X,K.skin,Z-2.1],[-X,K.skin,Z-2.1]]);face(roof,M.clear,[[K.atrium,K.skin,Z-2.1],[X,K.skin,Z-2.1],[X,K.skin,Z1],[K.atrium,K.skin,Z1]]);face(roof,M.clear,[[-X,K.skin,Z-2.1],[-X+1.7,K.skin,Z-2.1],[-X+1.7,K.skin,Z1],[-X,K.skin,Z1]]);
  for(let z=Z-1;z>Z1;z-=4.1)block(roof,M.steel,K.atrium,X-.1,K.skin-.42,K.skin-.1,z-.12,z+.12);for(let x=-X+1;x<X;x+=4.1)block(roof,M.steel,x-.12,x+.12,K.skin-.42,K.skin-.1,Z-2.1,Z-.1);
  for(let z=Z1-1;z>Z0;z-=4.1)block(garden,M.steel,K.atrium,X-.1,K.midSkin-.42,K.midSkin-.1,z-.12,z+.12);
  // seen from the tower in August 2013: a brown deck with two hatches on the west, and to the east a grid of steel beams
  // round thick lagged ducts bent like a maze
  const ry=K.south;block(roof,M.brown,-18.2,-9.4,ry,ry+1.1,Z1+.3,Z-2.6,"u");
  // the hatches: raised kerbs of the same brown round a sunken lid
  for(const [x,z,u,v] of [[-15.6,33.6,3.2,5.4],[-15.2,20.6,4,4.6]])for(const [a,b,c,d,t] of [[x,x+u,z,z+v,1.18],[x,x+.25,z,z+v,1.5],[x+u-.25,x+u,z,z+v,1.5],[x,x+u,z,z+.25,1.5],[x,x+u,z+v-.25,z+v,1.5]])block(roof,t<1.3?M.lag:M.brown,a,b,ry+1.05,ry+t,c,d,"u");
  // round pipes along a line of points, the corners bent to radius q
  const pipe=(m,pts,y,rad,q,sides=far?6:12,flat=1)=>{const path=new T.CurvePath(),V=p=>new T.Vector3(p[0],0,p[1]);let from=V(pts[0]);for(let i=1;i<pts.length;i++){const p=V(pts[i]);if(i===pts.length-1){path.add(new T.LineCurve3(from,p));break;}const n=V(pts[i+1]),a=p.clone().addScaledVector(from.clone().sub(p).setLength(1),q),b=p.clone().addScaledVector(n.clone().sub(p).setLength(1),q);path.add(new T.LineCurve3(from,a));path.add(new T.QuadraticBezierCurve3(a,p,b));from=b;}
    const g=new T.TubeGeometry(path,far?16:Math.min(72,pts.length*14),rad,sides,false),uv=g.attributes.uv,L=path.getLength();for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*L);g.scale(1,flat,1);const o=new T.Mesh(g,m);o.position.y=y;o.castShadow=o.receiveShadow=true;roof.add(o);};
  pipe(M.duct,[[-1.1,25.6],[5.7,25.6],[5.7,36.7],[-.4,36.7],[-.4,30]],ry+1.45,1.12,2.2);pipe(M.duct,[[-2,37],[-5.4,37],[-5.4,20],[-.5,20],[-.5,16.6],[4.6,16.6]],ry+1.35,1.0,1.8);pipe(M.duct,[[-7.8,35],[-7.8,18]],ry+1.1,.66,1.2);pipe(M.duct,[[1.6,30.6],[1.6,20.6],[8.6,20.6]],ry+1.1,.7,1.4);block(roof,M.plant,2.2,4,ry,ry+1.6,28.6,33);
  for(const [d,q] of [[0,3.4],[1.15,2.4]])pipe(M.post,[[-9,42-d],[11.7-d,42-d],[11.7-d,13+d],[-9,13+d]],ry+2.75,.11,q,far?4:6);
  if(!far){for(let x=-8.4;x<K.atrium-.5;x+=1.9)beam(roof,M.post,[x,ry+2.6,Z1+.6],[x,ry+2.6,Z-2.7],.16);for(let z=Z1+1.4;z<Z-2.6;z+=2.6)beam(roof,M.post,[-9.2,ry+2.42,z],[K.atrium-.5,ry+2.42,z],.2);
    for(let x=-8.4;x<K.atrium-.5;x+=5.7)for(let z=Z1+1.4;z<Z-2.6;z+=5.2)beam(roof,M.post,[x,ry,z],[x,ry+2.5,z],.14);}
  face(garden,M.deck,[[8.5,K.mid+.01,Z1],[K.atrium,K.mid+.01,Z1],[K.atrium,K.mid+.01,Z0],[8.5,K.mid+.01,Z0]]);

  // ---- lower fronts: name band, white i board, upper shop window, dark band, shop fascia
  const BX=X+.98,BZ=Z+.3,band=[wall([3.1,BZ],[BX,BZ]),wall([BX,BZ],[BX,9.5])],[bs,be2]=band;
  block(street,M.band,3.1,BX,9.6,12.05,Z-.6,BZ);block(street,M.band,X-.6,BX,9.6,12.05,9.5,Z-.6);
  // the white board over the band's left end, with the i cut into it and its red dot standing over the edge
  {const w=S,a=sx(3.2),b=sx(9),d=.22,i0=sx(4.6),i1=sx(5.4),c=(i0+i1)/2,r=(i1-i0)/2,yb=13.7;
    w.bar(street,M.tin,a,i0,12.05,16.75,-.35,d);w.bar(street,M.tin,i1,b,12.05,16.75,-.35,d);w.bar(street,M.tin,i0,i1,12.05,yb-r,-.35,d,false);w.pane(street,M.slot,i0,i1,yb-r,16.75,-.28);
    const n=far?4:12;for(let k=0;k<n;k++){const p=q=>[c+r*Math.cos(q),yb+r*Math.sin(q)],q0=Math.PI+k/n*Math.PI,q1=Math.PI+(k+1)/n*Math.PI,[x0,y0]=p(q0),[x1,y1]=p(q1);face(street,M.tin,[w.at(x0,yb-r,d),w.at(x1,yb-r,d),w.at(x1,y1,d),w.at(x0,y0,d)]);}
    const ball=new T.Mesh(new T.CylinderGeometry(.5,.5,.34,far?12:32),std("#c3202a",.85));ball.rotation.x=Math.PI/2;ball.position.set(...w.at(c,17.12,-.06));street.add(ball);}
  const LET="#b3202c",GROUND="#e6e4e1";
  poster(street,be2,BZ-43.4,BZ-31.1,9.75,11.95,.02,1024,183,(c,w,h)=>gill(c,"i SQUARE Shopping Centre",6,w-6,h*.66,h*.36,LET,.115),clearText);
  poster(street,be2,BZ-28.4,BZ-26.5,9.85,11.95,.02,160,177,(c,w,h)=>mark(c,10,28,138,"#c4202c",GROUND),clearText);
  poster(street,be2,BZ-24.1,BZ-12.2,10,11.8,.02,1024,155,(c,w,h)=>han(c,"國際廣場購物中心",6,w-6,h*.52,96,LET),clearText);
  poster(street,bs,7.15-3.1,8.85-3.1,9.85,11.75,.02,160,179,(c,w,h)=>mark(c,6,28,146,"#c4202c",GROUND),clearText);
  poster(street,bs,9.05-3.1,17.25-3.1,9.85,11.65,.02,1024,225,(c,w,h)=>{han(c,"國際廣場購物中心",8,w-8,h*.27,98,LET);gill(c,"i SQUARE Shopping Centre",w*.15,w-10,h*.86,h*.225,LET,.115);},clearText);
  // round the corner under it: a shop window, a dark band and a dark red fascia, 0.6 m proud of the wall
  const PX=X+.58,PZ=Z+.58,s2=wall([8.9,PZ],[PX,PZ]),e2=wall([PX,PZ],[PX,-8]);
  for(const [w,a,b] of [[s2,0,s2.L],[e2,0,e2.L]]){if(far)w.pane(street,M.window,a,b,7.2,9.6,-.35);w.bar(street,M.ink,a,b,5.75,7.2,-.6,0);w.bar(street,M.rail,a,b,7.2,7.28,-.4,.03);}
  s2.bar(street,M.maroon,0,s2.L,4.5,5.75,-.6,.02);e2.bar(street,M.maroon,0,PZ-23,4.5,5.75,-.6,.02);
  face(street,M.ink,[[PX,5.75,-8],[X-1,5.75,-8],[X-1,9.6,-8],[PX,9.6,-8]]);face(street,M.soffit,[[X-.6,4.5,23],[PX,4.5,23],[PX,4.5,PZ],[X-.6,4.5,PZ]]);face(street,M.soffit,[[8.9,4.5,Z-.7],[PX,4.5,Z-.7],[PX,4.5,PZ],[8.9,4.5,PZ]]);
  face(street,M.soffit,[[X-1,5.75,-8],[PX,5.75,-8],[PX,5.75,23],[X-1,5.75,23]]);
  // north of the name band: louvres over the windows as far as the end wall
  for(const [m,y0,y1,z] of [[M.ink,5.75,9.6,PZ],[M.maroon,4.5,5.75,PZ+.02],[M.grey,0,4.5,PZ]])wall([8.85,K.recess],[8.85,z]).pane(street,m,0,z-K.recess,y0,y1);
  E.pane(street,M.louvre,ez(9.5),E.L,9.9,12);E.bar(street,M.rail,ez(9.5),E.L,9.75,9.9,-.1,.08);E.bar(street,M.rail,ez(9.5),E.L,11.92,12.05,-.1,.08);
  if(far)E.pane(street,M.window,ez(-8),E.L,7.1,9.75,-.1);E.bar(street,M.ink,ez(-8),E.L,5.8,7.1,-.4,.05);
  // Peking Road west of the entrance: dark band over the shops
  S.bar(street,M.ink,-.05,OA,5.55,7.1,-.5,.12);wall([K.open[0],Z+.12],[K.open[0],K.recess]).pane(street,M.ink,0,Z-K.recess+.12,5.55,7.1);

  // the frosted sign over the entrance, red mark with its dot above the edge, white letters
  poster(street,IN,3.05,8.45,3.9,5.9,.12,1024,380,(c,w,h)=>{const u=w/5.4;mark(c,.30*u,.49*u,1.24*u,"#d2222e","#c9d8d3");gill(c,"i SQUARE",1.94*u,5.35*u,1.36*u,.60*u,"#ffffff",.115);han(c,"國際廣場",3.42*u,5.35*u,1.67*u,.37*u,"#ffffff",400);},{...clearText,emissive:"#ffffff",emissiveIntensity:.8});
  poster(street,IN,11.85,12.99,3.96,4.34,.12,256,86,(c,w,h)=>{fit(c,"彌敦道63號",4,w*.62,h*.26,34,"#6d7673",hei,500);fit(c,"63 NATHAN ROAD",4,w-4,h*.74,32,"#6d7673",arial,500);},clearText);
  IN.bar(street,M.flute,0,IN.L,3.85,5.5,-.1,.05,true,true);IN.bar(street,M.white,0,IN.L,3.5,3.85,-1.6,.3);IN.bar(mall,M.rail,0,IN.L,6.95,7.12,-.25,-.05);
  face(ground,M.pave,[[-X,.0,Z],[X,.0,Z],[X,.0,-Z],[-X,.0,-Z]]);
  // the paved forecourt in front of Peking Road and the strip along the fronts
  face(ground,M.pave,[[-X-1.4,.03,Z+4.2],[X+2.6,.03,Z+4.2],[X+2.6,.03,Z-.1],[-X-1.4,.03,Z-.1]]);face(ground,M.pave,[[X-.6,.03,Z-.1],[X+2.6,.03,Z-.1],[X+2.6,.03,-Z],[X-.6,.03,-Z]]);face(ground,M.pave,[[-X-1.4,.03,Z-.1],[-X+.5,.03,Z-.1],[-X+.5,.03,-Z],[-X-1.4,.03,-Z]]);
  if(far){
    // street level seen from afar; the near model puts rooms, doors and escalators here
    s2.pane(street,M.warm,0,s2.L,0,4.5,-.25);e2.pane(street,M.warm,0,PZ-23,0,4.5,-.25);E.pane(street,M.dark,ez(23),ez(11.3),0,5.75,.1);E.pane(street,M.window,ez(11.3),EN,0,5.8,-.1);E.pane(street,M.stone,EN,E.L,0,5.8);
    S.pane(street,M.warm,0,sx(-9.2),0,5.55,-.1);S.pane(street,M.stone,sx(-9.2),sx(-5.8),0,5.55);S.pane(street,M.warm,sx(-5.8),OA,0,5.55,-.1);wall([-4.3,38],[9,38]).pane(street,M.beige,0,13.3,0,4.2);
    W.pane(street,M.stone,0,W.L,0,7.1);for(const [a,b,y] of [[-26,-19.4,4.4],[.4,2.8,2.8]])W.pane(street,M.black,wz(a),wz(b),0,y,.04);
    
  }else window.IsquareClose({group,studio:!detail,T,hk,K,M,root,std,face,block,beam,wall,over,rgb,clad,mall,tower,inside,garden,roof,street,ground,S,E,N,W,IN,s2,e2,band,sx,ez,wz,nx,OA,OB,EN,ES,EG,ET,rooms,GAP,poster,fit,han,gill,mark,clearText,hei,arial,STEP,BOX,fw,bw,TR,PX,PZ,RAIL,FLOORS,cols,rail});

  for(const {parent,material,p,uv} of sheets.values()){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=!material.transparent;m.receiveShadow=true;if(material.transparent)m.renderOrder=2;parent.add(m);
  }
  // Night, as in December 2024: the red wall under its lamps, the milky glass faintly lit from within.
  if(!far){const GLOW=[[M.red,"#e01c12",.8],[M.warm,"#ffd9a0",.9],[M.tab,"#e2b069",.7],[M.hall,"#c08d4c",.32],[M.curtain,"#c08a35",.35],[M.slab,"#8d7f68",.12],[M.post,"#6d6f64",.12]].map(([m,c,i])=>[m,new T.Color(c),i,m.emissive.clone(),m.emissiveIntensity]);
    root.userData.setPreviewView=view=>{const dark=view==="night";hk.strength.value=dark?.12:1;for(const [m,c,i,c0,i0] of GLOW){m.emissive.copy(dark?c:c0);m.emissiveIntensity=dark?i:i0;}};}
  root.userData.detailViews={
    night:{target:[12,30,30],theta:.62,phi:1.70,distance:50,fieldOfView:76,exposure:1.05,lightScale:[.14,.10,.16]},
    street:{target:[14,16,38],theta:.75,phi:1.62,distance:44,fieldOfView:70},
    entrance:{target:[2.4,3.6,42],theta:.06,phi:1.54,distance:15,fieldOfView:62},
    hall:{target:[1.4,3.1,36],theta:-.10,phi:1.62,distance:9.4,fieldOfView:70},
    corner:{target:[15,18,38],theta:.72,phi:1.6,distance:27,fieldOfView:60},
    nathan:{target:[20,8,8],theta:1.15,phi:1.55,distance:32,fieldOfView:64},
    boxes:{target:[10,98,-14],theta:.55,phi:1.5,distance:62,fieldOfView:50},
    terrace:{target:[-4,42,-3],theta:-1.35,phi:1.15,distance:40,fieldOfView:52},
    north:{target:[0,106,-45],theta:3.3,phi:1.5,distance:70,fieldOfView:48},
    lock:{target:[-20,10,4],theta:-1.2,phi:1.55,distance:36,fieldOfView:64},
    roof:{target:[0,100,0],theta:.7,phi:.8,span:70,frameWidth:80}
  };
  hk.finish();
  if(!far)root.userData.afterFinish?.();delete root.userData.afterFinish;
  return root;
};
