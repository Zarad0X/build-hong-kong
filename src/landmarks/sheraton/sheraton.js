// 香港喜來登酒店 Sheraton Hong Kong Hotel & Towers, 20 Nathan Road, with the Sogo store in its podium. January 2023.
//
// Metres. Everything below is written in the building's own square frame: x east along Salisbury Road, z south along Nathan
// Road, from the podium's corner at Middle Road; `face` moves it so that the origin of the model is the middle of the plot.
// Bays of 3.77 m, storeys of 2.74 m, podium 16 m and parapet 57.2 m come from five photographs whose cameras were solved
// together; the H-shaped plan, the inner court and the backs from the building record: studio/landmarks/sheraton.md.
window.buildSheraton=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="sheraton_"+name;root.add(g);return g;};
  const tower=group("tower"),podium=group("podium"),corner=group("corner"),hotel=group("hotel"),shops=group("shops"),roof=group("roof"),garden=group("garden"),ground=group("ground");
  const OX=49.25,OZ=35.45;
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});

  // ---- one mesh per material: polygons are gathered here and built at the end. uv: metres along the wall and up it.
  const sheets=new Map();
  function face(parent,material,points,uv){
    const key=parent.name+material.uuid;
    if(!sheets.has(key))sheets.set(key,{parent,material,p:[],uv:[]});
    const s=sheets.get(key),[a,b]=points,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){const q=points[n];s.p.push(q[0]-OX,q[1],q[2]-OZ);s.uv.push(...(uv?uv[n]:[((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]]));}
  }
  function block(g,m,x0,x1,y0,y1,z0,z1,skip="u"){
    const f=(k,...q)=>skip.includes(k)||face(g,m,q);
    f("f",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("b",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }
  const deck=(g,m,y,...p)=>face(g,m,p.map(([x,z])=>[x,y,z]),p.map(([x,z])=>[x,z]));   // level, corners counter-clockwise from above: SW, SE, NE, NW
  const slabTop=(g,m,x0,x1,z0,z1,y)=>deck(g,m,y,[x0,z1],[x1,z1],[x1,z0],[x0,z0]);
  // A bar of n sides between two points.
  const rod=(g,m,a,b,r,n=4)=>{const P=new T.Vector3(...a),d=new T.Vector3(...b).sub(P),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).setLength(r),y=new T.Vector3().crossVectors(d,x).setLength(r);
    const c=Array.from({length:n},(_,i)=>{const t=(i+.5)/n*2*Math.PI;return P.clone().addScaledVector(x,Math.cos(t)).addScaledVector(y,Math.sin(t));});
    for(let i=0;i<n;i++){const p=c[i],q=c[(i+1)%n];face(g,m,[p,q,q.clone().add(d),p.clone().add(d)].map(v=>v.toArray()));}};
  const line=(g,m,pts,r,n)=>pts.slice(1).forEach((p,i)=>rod(g,m,pts[i],p,r,n));

  // A wall from (x0,z0) to (x1,z1), left to right as seen from outside. u: metres from its left end, v: up, w: out of the wall.
  function plan(g,x0,z0,x1,z1){
    const L=Math.hypot(x1-x0,z1-z0),a=(x1-x0)/L,b=(z1-z0)/L,at=(u,v,w=0)=>[x0+a*u-b*w,v,z0+b*u+a*w];
    const F={g,L,at,turn:Math.atan2(-b,a),zero:0,rise:0,
      plane(m,u0,u1,v0,v1,w=0,uv){if(u1-u0>.001&&v1-v0>.001)face(F.g,m,[at(u0,v0,w),at(u1,v0,w),at(u1,v1,w),at(u0,v1,w)],uv??[[u0-F.zero,v0-F.rise],[u1-F.zero,v0-F.rise],[u1-F.zero,v1-F.rise],[u0-F.zero,v1-F.rise]]);},
      side(m,[u0,w0],[u1,w1],v0,v1){face(F.g,m,[at(u0,v0,w0),at(u1,v0,w1),at(u1,v1,w1),at(u0,v1,w0)]);},
      slope(m,u0,u1,v0,w0,v1,w1){const l=Math.hypot(v1-v0,w1-w0);face(F.g,m,[at(u0,v0,w0),at(u1,v0,w0),at(u1,v1,w1),at(u0,v1,w1)],[[u0,0],[u1,0],[u1,l],[u0,l]]);},
      flat(m,u0,u1,v,w0,w1){F.slope(m,u0,u1,v,w0,v,w1);},      // looks down when w1 is further out, up when it is further in
      box(m,u0,u1,v0,v1,w0,w1,skip="b"){const s=k=>!skip.includes(k);
        if(s("f"))F.plane(m,u0,u1,v0,v1,w1);if(s("l"))F.side(m,[u0,w0],[u0,w1],v0,v1);if(s("r"))F.side(m,[u1,w1],[u1,w0],v0,v1);
        if(s("t"))F.flat(m,u0,u1,v1,w1,w0);if(s("u"))F.flat(m,u0,u1,v0,w0,w1);if(s("b"))F.side(m,[u1,w0],[u0,w0],v0,v1);},
      rod(m,p,r,n){line(F.g,m,p.map(q=>at(...q)),r,n);}};
    return F;
  }
  const range=(n,f)=>Array.from({length:n},(_,i)=>f(i));

  // ---- materials. Colours read from the photographs of 2023-01-11 (overcast, late sun on the south face).
  const clad=window.HK_PROPS.cladding({hk,across:34,roofs:44,seed:"sheraton"}),rooms=far?null:window.HK_PROPS.rooms({hk,seed:"sheraton"});
  function over(m,key,body){
    const before=m.onBeforeCompile,k0=m.customProgramCacheKey;m.customProgramCacheKey=()=>k0.call(m)+"-"+key;
    m.onBeforeCompile=(q,r)=>{before.call(m,q,r);q.fragmentShader=q.fragmentShader.replace("#include <opaque_fragment>",`{${body}\n}\n#include <opaque_fragment>`);};
    m.defines={...m.defines,USE_UV:""};return m;
  }
  // Granite: round dark and light grains of several sizes, coarser in the lowest course, that melt into one tone from further off. The joint is a soft
  // brown line close by and is kept visible from across the road. `runs` adds the grey streaks water leaves; by night the canopy lamps warm the foot of the wall.
  const veined=(m,key,grain,deep,runs)=>far?m:over(m,"granite-"+key,`float px=max(fwidth(vUv.x),fwidth(vUv.y)),big=${runs?"mix(1.,.42,step(vUv.y,.985))":"1."},g_=0.;
      for(int i=0;i<4;i++){float k=float(i),fq=${grain.toFixed(1)}*big*(1.-.19*k);vec2 w_=vUv*fq+vec2(k*17.3,k*5.1)+.55*vec2(cWave(vUv*fq*.45+k),cWave(vUv*fq*.45+k+40.)),n_=floor(w_),o_=fract(w_)-.5-.22*(vec2(cHash(n_+k),cHash(n_+k+7.))-.5);
        float r_=.16+.30*cHash(n_+k+3.),d_=length(o_*vec2(1.,.75+.6*cHash(n_+11.))),on=(1.-smoothstep(r_*.55,r_,d_))*(1.-smoothstep(.4,1.3,px*fq));g_+=on*(cHash(n_+k+19.)<.62?-1.:.55)*(.5+.7*cHash(n_+23.));}
      outgoingLight*=1.+${deep.toFixed(2)}*g_+${(deep*.35).toFixed(3)}*(cWave(vUv*${(grain*.22).toFixed(1)})-.5)*(1.-smoothstep(.3,1.,px*${(grain*.22).toFixed(1)}));
      vec2 jt=vUv/vec2(.9425,.985),jd=abs(fract(jt+.5)-.5)*vec2(.9425,.985);float away=smoothstep(.007,.028,px)*(1.-smoothstep(.10,.32,px));outgoingLight*=1.-.40*away*(1.-smoothstep(.2*px,.012+.85*px,min(jd.x,jd.y)));
      outgoingLight*=mix(vec3(.97,.975,.985),vec3(1.03,1.025,1.015),cWave(vUv*vec2(.9,.35)));
      float a_=cWave(vec2(vUv.x*2.6,1.5)),e_=cWave(vec2(vUv.x*13.,5.5)),s_=step(vUv.y,14.8)*exp((vUv.y-14.8)*.38)+.6*step(vUv.y,11.7)*exp((vUv.y-11.7)*.6)*step(.45,cHash(vec2(floor(vUv.x/1.885),7.)))+.6*step(vUv.y,5.0)*exp((vUv.y-5.)*.8);
      outgoingLight*=1.-${(runs*.30).toFixed(2)}*smoothstep(.38,.95,a_)*(.35+.65*e_)*min(1.,s_)*vec3(.92,.98,1.05);
      outgoingLight+=max(0.,1.-cDay)*(vec3(.085,.075,.060)+vec3(.30,.19,.085)*(1.-smoothstep(1.8,5.2,vUv.y))*(.55+.45*cos((vUv.x-.94)*3.3333)));`);
  const lived=(m,kind,look,glass)=>{if(rooms)rooms(m,kind,look);return clad.glass(m,glass);};
  const metal=(color,more={})=>std(color,.5,.35,more);
  const P=3.77,HS=2.74,Y0=19.95,TOP=57.2,HEAD=Y0+12*HS,D=.7,RY=15.1,CT=16;
  const view={sky:"#bcc9c2",up:"#a7b5ae",town:"#7d8a80",tilt:.10,bow:.10,roofs:40,uv:true};
  const curtains=[[.80,.88,.68],[.88,.93,.76],[.70,.81,.60],[.92,.92,.78]];
  const M={
    white:std("#dcd9ce",.85),shade:std("#c4c1b6",.88),crown:std("#dcd9ce",.85),soffit:std("#94795a",.85),
    tone:["#dcd9ce","#c9a25e","#c39a5a","#b38657","#a07a56","#7d7064"].map(c=>std(c,.8)),
    // Close by every window is a room of its own; on the map a row is one sheet whose panes differ in the shader.
    win:far?over(clad.glass(std("#8fa196",.2,.05),{...view,mirror:.20,pane:[P,HS],joint:0}),"rows",`
      vec2 id=floor((vUv-cPane.zw)/cPane.xy);float r_=cHash(id+1.7);outgoingLight*=mix(.30,1.10,smoothstep(.12,.34,r_))*(.92+.16*cHash(id+5.));`)
      :over(lived(std("#262d2c",.1,.1),"hotel",{cell:[6,5],lit:.06,mirror:.05,hang:[1,0,0,0],cloth:curtains,depth:5.2},{...view,sky:"#c6c9b6",mirror:.10,pane:[P,HS],joint:0}),"lamps",`
      vec2 q_=vec2(vUv.x/3.77,vUv.y/2.74),id=floor(q_),f_=fract(q_);float r_=cHash(id+11.),px=fwidth(vUv.x),X=f_.x*3.77,e_=cHash(id+13.)<.5?f_.x:1.-f_.x;
      // sheer curtains in pleats: one room in ten stands open, two are half drawn, the others closed; no two of one tint
      float l_=r_<(id.y<3.?.42:.12)?.10:r_<.34?.32+.5*cHash(id+12.):1.2,cover=1.-smoothstep(l_-.008,l_+.008,e_+.010*sin(f_.y*6.+r_*40.)),sway=.05*sin(f_.y*3.+r_*30.);
      float w1=1.-smoothstep(.02,.05,px),w2=1.-smoothstep(.07,.22,px),k_=.55+.20*w2*sin((X+sway)*19.+2.*sin(X*5.+r_*50.))+.24*w1*sin((X+sway)*62.+2.5*sin(X*9.+r_*30.));
      vec3 cloth_=mix(vec3(.09,.16,.125),vec3(.37,.48,.35),clamp(k_,0.,1.))*(.60+.55*cHash(id+14.))*(1.-.35*smoothstep(.62,1.,f_.y));
      float lit_=step(id.x>2047.?.74:.36,cHash(id+9.))*max(0.,1.-cDay);
      outgoingLight=mix(outgoingLight,outgoingLight*.30+cloth_*(id.x>2047.?.44:.29)*max(cDay,.015),cover*.86);outgoingLight+=vec3(1.,.56,.17)*lit_*(.35+.75*cHash(id+4.))*(.7+.45*f_.y)*mix(.35,.25+1.1*k_,cover);`),
    alu:metal("#a9aba6"),rim:std("#6f716c",.7),
    ribbon:clad.glass(std("#0f1112",.12,.1),{...view,sky:"#9aa3a4",town:"#2c3031",mirror:.13,pane:[1.24,2.2],joint:far?90:0,line:"#87857d"}),
    dark:clad.glass(std("#11151b",.12,.1),{...view,sky:"#46515f",up:"#38424e",town:"#1e252d",mirror:.16,pane:[1.26,3.2],joint:far?50:0,line:"#77756e"}),warm:std("#cbbba4",.88),
    frame:metal("#8b857a"),steel:metal("#8d8c86"),dim:metal("#3a3733"),black:std("#1b1b1c",.6,.2),shaft:std("#4b3a31",.8,.05),lattice:metal("#d2d4d1"),rail:metal("#241c19"),bronze:std("#574a3d",.4,.45),
    car:clad.glass(std("#6b5a48",.1,.2),{...view,sky:"#8f8571",mirror:.25,pane:[.5,1.2],joint:0}),
    // Square stone slabs, .94 by .985 m, laid in line; the joints are open and dark (2023-01-11).
    stone:veined(clad.tile(std("#c7c0b2",.85),{color:"#c7c0b2",grout:far?"#4d473e":"#8f8576",size:[942.5,985],joint:far?30:11,bond:0,vary:.07,gloss:.03,uv:true}),"stone",400.,.17,1.),
    foot:veined(clad.tile(std("#a69e90",.85),{color:"#a69e90",grout:"#7b7366",size:[942.5,985],joint:9,bond:0,vary:.10,gloss:.04,uv:true}),"foot",300.,.30,0.),
    coping:std("#d0cac1",.85),lip:metal("#8f887b"),lampbox:metal("#73757a"),slot:std("#2b2b2c",.8),
    fin:std("#e4dfd6",.55,.1),finside:std("#dcd5c8",.55,.1),brown:std("#83705a",.85),umber:std("#6b4d38",.85),
    louvre:clad.metal(std("#77756c",.6,.25),{sky:"#99978d",town:"#5d5b54",ribs:{pitch:150,width:75,depth:80,run:"across",behind:.2},matte:.6,vary:.02,roofs:40,uv:true}),
    slats:clad.metal(std("#3a3a3c",.6,.3),{sky:"#55585a",town:"#29292b",ribs:{pitch:190,width:80,depth:90,run:"across",behind:.12},matte:.5,vary:.02,roofs:40,uv:true}),
    // Expanded metal on the two corners: slanting strands that catch the light over a dark gap; by night lamps behind it glow gold.
    mesh:over(clad.metal(std("#aeaba3",.55,.3),{sky:"#dfdacf",town:"#beb8ac",panel:[1.05,3.2],joint:0,matte:.6,vary:.03,roofs:40,uv:true}),"mesh",`
      vec2 q=vUv/vec2(.105,.075);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5);float px=max(fwidth(vUv.x),fwidth(vUv.y)),e=f.x*.9+f.y,w=clamp(px*7.,.03,.9);
      float hole=(1.-smoothstep(.30-w*.4,.30+w,e))*(1.-.45*smoothstep(.03,.10,px)),lip=smoothstep(.25,.5,fract(q.y))*(1.-smoothstep(.03,.12,px));
      // the sheets are bent in upright waves; close by one looks through the gaps at the frame and the stone behind
      float wv=vUv.x/.525,s_=.5+.5*sin(wv*3.1416),ed_=1.-smoothstep(.012,.035+px,abs(fract(wv)-.5));if(px<.020&&hole>.50&&cDay>.5)discard;
      outgoingLight*=(1.-.50*hole)*(.95+.24*lip)*(.90+.16*s_)*(1.+.40*ed_)*(1.+.32*(1.-smoothstep(.012,.035+px,abs(fract(vUv.y/1.6+.5)-.5)*1.6)));float up_=.55+.45*cos(vUv.y*1.96);outgoingLight+=vec3(1.05,.64,.17)*(.30+.55*up_*hole+.25*up_)*max(0.,1.-cDay);`),
    shop:std(far?"#8e7c5c":"#d8bf90",.7,0,{emissive:"#c79a5a",emissiveIntensity:far?.28:.12}),pale:std("#dfe3e4",.6,0,{emissive:"#ffffff",emissiveIntensity:.10}),blue:std("#1c3a94",.5,0,{emissive:"#1c3a94",emissiveIntensity:.15}),
    fascia:std("#171717",.45,.2),band:metal("#6b6962"),canopy:clad.glass(std("#6c7a70",.15,.05,{transparent:true,opacity:.72,side:T.DoubleSide,depthWrite:false}),{...view,mirror:.25,pane:[.9425,3],joint:far?30:14,line:"#58655c"}),
    arm:metal("#85847b"),deck:std("#a19c91",.95),coat:std("#c9c8c2",.9),pave:std("#c3b9a4",.9),grey:std("#8c8f8c",.85),plant:std("#b9bbb6",.75,.1),lawn:std("#56683c",.95),water:std("#43aedb",.08,.05),deep:std("#2487c6",.08,.05),concrete:std("#a49d92",.92),party:std("#d8cfc6",.88)
  };
  const TONE=[0,0,0,0,1,1,2,3,3,5,5,5,0].map(i=>M.tone[i]);

  // ==== the tower: an egg-crate of piers and coloured slabs with the windows .7 m behind ====
  let nth=0;
  function light(F,u0,u1,v0,v1,side,w=-D,m=M.win){
    const a=++nth*P,k=Math.round((v0-Y0)/HS)*HS;F.plane(m,u0,u1,v0,v1,w,m===M.win?[[a+.1,k+.1],[a+P-.1,k+.1],[a+P-.1,k+HS-.1],[a+.1,k+HS-.1]]:undefined);if(far)return;
    const alu=m===M.win?M.alu:M.frame,f=(a,b,c,d,e=.045)=>F.plane(alu,a,b,c,d,w+e),t=side?side<0?u0+(u1-u0)*.24:u1-(u1-u0)*.24:(u0+u1)/2;
    f(u0,u1,v0,v0+.11);f(u0,u1,v1-.10,v1);f(u0,u0+.10,v0,v1);f(u1-.10,u1,v0,v1);if(m===M.win){const g=(a,b,c,d)=>F.plane(M.rim,a,b,c,d,w+.052);g(u0,u0+.022,v0,v1);g(u1-.022,u1,v0,v1);g(u0,u1,v1-.03,v1);g(u0+.10,u1-.10,v0+.11,v0+.128);}F.box(alu,t-.06,t+.06,v0+.09,v1-.09,w,w+.07,"btu");
    if(m===M.win){f(t+(side<0?.09:-.13),t+(side<0?.13:-.09),v0+.09,v1-.09,.02);F.box(M.white,u0,u1,v0-.03,v0+.05,w,w+.17,"blr");}      // the sliding sash behind the post, and a white sill
  }
  const sill=(F,a,b,k,y=Y0+k*HS)=>{const m=TONE[Math.max(0,k)];if(k<12){F.plane(m,a,b,y-.14,y+.14,-.03);F.flat(m,a,b,y+.14,-.03,-D);}F.flat(k===12?M.soffit:m,a,b,y-.14,-D,-.03);};
  // piers: [middle, half its width] from the left. `skip(row,bay)` leaves a window out, `from` is the lowest row.
  function crate(F,piers,{side=1,from=0,skip,splay=.14,ends=[1,1],top}={}){
    const low=from<0?15.6:20.05,open=(k,i)=>!skip?.(k,i);
    piers.forEach(([m,h],i)=>{F.plane(M.white,m-h,m+h,low,HEAD+.14);if(i||ends[0])F.side(M.white,[m-h-splay,-D],[m-h,0],low,HEAD);if(i<piers.length-1||ends[1])F.side(M.white,[m+h,0],[m+h+splay,-D],low,HEAD);});
    const a=piers[0][0],b=piers.at(-1)[0],n=piers.length-1;
    for(let k=from+1;k<=12;k++)if(k<12||(top??b)>a)sill(F,a,k===12?top??b:b,k);
    F.flat(M.white,a,b,from<0?15.6:20.1,-.03,-D);
    for(let k=from;k<12;k++){const v0=Y0+k*HS+(k<0?.3:.14),v1=Y0+(k+1)*HS-.14;
      if(far&&range(n,i=>open(k,i)).every(Boolean)){F.plane(M.win,a,b,v0,v1,-D,[[0,k*HS+.1],[n*P,k*HS+.1],[n*P,(k+1)*HS-.1],[0,(k+1)*HS-.1]]);continue;}
      for(let i=0;i<n;i++)if(open(k,i)){const l=piers[i],r=piers[i+1];light(F,l[0]+l[1]+splay,r[0]-r[1]-splay,v0,v1,side);}}
  }
  const belt=(F,u0,u1,w=.12)=>{F.box(M.crown,u0,u1,18.6,20.1,-.1,w,"bu");F.flat(M.warm,u0,u1,18.6,-1.6,w);};
  const crown=(F,u0,u1,v0=HEAD+.14,v1=TOP,w=0)=>F.box(M.crown,u0,u1,v0,v1,-.35,w,"");
  const solid=(F,u0,u1,v0,v1,w=0,m=M.white)=>F.plane(m,u0,u1,v0,v1,w);
  const strip=(F,u0,u1)=>{F.side(M.white,[u0,0],[u0,-D],20.1,HEAD);F.side(M.white,[u1,-D],[u1,0],20.1,HEAD);for(let k=1;k<=12;k++)sill(F,u0,u1,k);F.flat(M.white,u0,u1,20.1,-.03,-D);for(let k=0;k<12;k++)light(F,u0+.02,u1-.02,Y0+k*HS+.14,Y0+(k+1)*HS-.14,0);};
  const blank=(F,u0,u1,v0,v1,d=.5)=>{solid(F,u0,u1,v0,v1,-d);F.side(M.white,[u0,0],[u0,-d],v0,v1);F.side(M.white,[u1,-d],[u1,0],v0,v1);F.flat(M.shade,u0,u1,v1,-d,0);F.flat(M.white,u0,u1,v0,0,-d);if(!far)for(let y=v0+5.3;y<v1-2;y+=5.4)F.box(M.shade,u0,u1,y-.012,y+.012,-d,-d+.012);};
  const ribbon=(F,u0,u1,n,v0=HEAD+.14,v1=55.15)=>{F.plane(M.ribbon,u0,u1,v0,v1,-.35);F.flat(M.shade,u0,u1,v1,-.35,0);F.flat(M.white,u0,u1,v0,0,-.35);if(!far)for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n;F.box(M.frame,u-.045,u+.045,v0,v1,-.35,-.27,"btu");}};
  const tall=(F,a,b,v1,n=3)=>{F.plane(M.ribbon,a,b,Y0+11*HS+.14,v1,-D+.01);if(!far)for(let i=1;i<n;i++){const u=a+(b-a)*i/n;F.box(M.frame,u-.05,u+.05,Y0+11*HS+.14,v1,-D+.01,-D+.08,"btu");}if(!far){F.box(M.frame,a,b,HEAD-.06,HEAD+.06,-D+.01,-D+.07,"blr");for(const u of [a,b-.07])F.plane(M.frame,u,u+.07,Y0+11*HS+.14,v1,-D+.05);}};

  const NE=48.4,SX=33,NZ=53.6;                                  // east end of the north wing, east side of the spine, north side of the south wing
  { // North wing, to Middle Road: twelve bays, and its end to Nathan Road
    const F=plan(tower,NE,2.4,2.45,2.4);
    crate(F,range(13,i=>{const x=2.93+P*(12-i);return i===0?[(NE-x)/2+.1,(NE-x)/2+.12]:i===12?[F.L-.43,.43]:[NE-x,.18];}),{side:-1,ends:[0,0]});
    belt(F,0,F.L);crown(F,4.2,F.L-4.15,HEAD+.14,55);crown(F,0,4.2);crown(F,F.L-4.15,F.L);
    const W=plan(tower,2.45,2.4,2.45,19.6),L=W.L;
    for(const [a,b] of [[0,.7],[2.5,2.65],[14.75,15.05],[16.9,L]])solid(W,a,b,20.1,HEAD+.14);
    strip(W,.7,2.5);strip(W,15.05,16.9);blank(W,2.65,14.75,20.35,HEAD-.4);solid(W,2.65,14.75,20.1,20.35);solid(W,2.65,14.75,HEAD-.4,HEAD+.14);
    belt(W,-.12,L);crown(W,0,L);
    const S=plan(tower,2.45,19.6,13.8,19.6);crate(S,[[.25,.25],[4.02,.18],[7.79,.18],[11.25,.1]],{side:-1,from:-1,ends:[0,0]});crown(S,0,S.L);
    // its side to the inner court and its end to the neighbour (the same grid in 2016; the end wall is a guess)
    const C=plan(tower,SX,19.6,NE,19.6);crate(C,range(5,i=>[i===4?C.L-.2:.2+P*i,.2]),{side:1,from:-1,ends:[0,0]});crown(C,0,C.L);
    const E=plan(tower,NE,19.6,NE,2.4);solid(E,0,E.L,15.6,HEAD+.14,0,M.party);crown(E,0,E.L);
  }
  { // The set-back front on the terrace over Nathan Road: nine bays, and a thirteenth storey over the middle five
    const F=plan(tower,13.8,19.6,13.8,NZ),piers=range(10,i=>[i===0?.12:i===9?F.L-.12:.04+P*i,i%9?.18:.12]);
    crate(F,piers,{side:-1,from:-1,ends:[0,0]});const y0=HEAD+.2,y1=55.3,a=piers[2][0]+.18,b=piers[7][0]-.18;
    solid(F,0,a,HEAD+.14,y1);solid(F,b,F.L,HEAD+.14,y1);solid(F,a,b,HEAD+.14,y0);F.flat(M.white,a,b,y0,0,-D);F.flat(M.shade,a,b,y1,-D,0);F.side(M.white,[a,0],[a,-D],y0,y1);F.side(M.white,[b,-D],[b,0],y0,y1);
    for(let i=2;i<7;i++){const l=piers[i][0]+.18,r=piers[i+1][0]-.18;if(i>2)F.box(M.white,l-.36,l,y0,y1,-D,0,"btu");light(F,l,r,y0,y1,-1);}
    crown(F,0,F.L,y1);
    // the back of the spine, nine bays to the inner court (2016)
    const E=plan(tower,SX,NZ,SX,19.6);crate(E,range(10,i=>[i===0?.12:i===9?E.L-.12:.04+P*i,i%9?.18:.12]),{side:1,from:-1,ends:[0,0]});crown(E,0,E.L);
  }
  { // South wing: its return on the terrace, the end wall with the lifts, the long front to the harbour
    const F=plan(tower,13.8,NZ,2.7,NZ);crate(F,[[.12,.12],[3.55,.18],[7.32,.18],[F.L-.3,.3]],{side:1,from:-1,ends:[0,0]});
    ribbon(F,.2,F.L-.55,9);solid(F,0,.2,HEAD+.14,55.15);solid(F,F.L-.55,F.L,HEAD+.14,55.15);crown(F,0,F.L,55.15);
    const W=plan(tower,2.7,NZ,2.7,70.9),L=W.L;
    solid(W,0,.4,15.6,HEAD+.14);solid(W,L-.55,L,20.1,HEAD+.14);solid(W,14.75,14.9,20.1,HEAD+.14);solid(W,9.8,14.75,HEAD-.35,HEAD+.14);solid(W,9.8,14.75,20.1,20.6);
    strip(W,.4,2.05);solid(W,.4,2.05,15.6,20.1);strip(W,14.9,L-.55);blank(W,9.9,14.75,20.6,HEAD-.35,.4);solid(W,9.8,9.9,20.1,HEAD);
    ribbon(W,.5,1.95,1);solid(W,0,.5,HEAD+.14,55.15);solid(W,L-.35,L,HEAD+.14,55.15);solid(W,9.8,10.2,HEAD+.14,55.15);ribbon(W,10.2,L-.35,5);crown(W,0,L,55.15,TOP,.1);belt(W,9.8,L+.12);
    // two shafts between three piers, open to the street, brown inside
    for(const [a,b] of [[2.0,3.3],[5.15,6.45],[8.3,9.8]])W.box(M.white,a,b,15.55,57.6,-.02,.16,"b");
    for(const [a,b] of [[3.3,5.15],[6.45,8.3]]){W.plane(M.shaft,a,b,15.6,54.6,-.62);W.side(M.shaft,[a,-.02],[a,-.62],15.6,54.6);W.side(M.shaft,[b,-.62],[b,-.02],15.6,54.6);solid(W,a,b,54.6,57.6);W.flat(M.shaft,a,b,54.6,-.62,.16);}
    // the hood over them: a white shell .18 m thick with round corners, its lower edge dipping at both sides, dark inside
    const N=far?3:12,rc=1.0,low=t=>54-1.05*(1-Math.sqrt(Math.max(0,1-t*t))),shell=(a,b,w1,r)=>[[a,.14,1],...range(N+1,i=>{const t=i/N*Math.PI/2;return [a+r*(1-Math.cos(t)),w1-r*(1-Math.sin(t)),1-Math.sin(t)];}),...range(N+1,i=>{const t=(1-i/N)*Math.PI/2;return [b-r*(1-Math.cos(t)),w1-r*(1-Math.sin(t)),1-Math.sin(t)];}),[b,.14,1]];
    const q=shell(2.55,8.55,1.55,rc),qi=shell(2.73,8.37,1.37,rc-.18);
    q.slice(1).forEach((p,i)=>{const o=q[i],a=qi[i],b=qi[i+1],y0=low(o[2]),y1=low(p[2]);
      face(tower,M.crown,[W.at(o[0],y0,o[1]),W.at(p[0],y1,p[1]),W.at(p[0],58.4,p[1]),W.at(o[0],58.4,o[1])]);
      face(tower,M.crown,[W.at(a[0],y0,a[1]),W.at(b[0],y1,b[1]),W.at(p[0],y1,p[1]),W.at(o[0],y0,o[1])]);
      face(tower,M.shaft,[W.at(b[0],y1,b[1]),W.at(a[0],y0,a[1]),W.at(a[0],54.6,a[1]),W.at(b[0],54.6,b[1])]);});
    face(tower,M.crown,q.map(([u,w])=>W.at(u,58.4,w)));face(tower,M.shaft,qi.map(([u,w])=>W.at(u,54.6,w)).reverse());
  }
  { // Salisbury Road, twenty-five bays; the last two have windows two storeys high at the top
    const F=plan(tower,2.7,70.9,98.5,70.9),L=F.L,m=i=>.95+P*i,piers=range(26,i=>i===0?[.65,.65]:i===25?[(m(25)+L)/2-.1,(L-m(25))/2+.1]:[m(i),.18]);
    nth+=2048;crate(F,piers,{side:1,ends:[0,0],skip:(k,i)=>k===11&&i>22,top:m(23)});
    const v1=55.15,v0=HEAD+.14;solid(F,0,1.3,v0,v1);ribbon(F,1.3,m(20),60);
    for(let i=20;i<23;i++){solid(F,m(i)-.18,m(i)+.18,v0,v1);light(F,m(i)+.18,m(i+1)-.18,v0,v1,1,-.35,M.ribbon);}F.flat(M.white,m(20),m(23),v0,0,-.35);
    for(let i=23;i<25;i++)tall(F,m(i)+.3,i===24?piers[25][0]-piers[25][1]-.14:m(i+1)-.3,v1);
    for(const i of [23,24])F.box(M.white,m(i)-.18,m(i)+.18,v0,v1,-D,0,"btu");solid(F,L-.6,L,v0,v1);F.flat(M.shade,m(20),L,v1,-D,0);crown(F,0,L,v1);belt(F,-.12,L+.12);
    // east end: one bay, a blank strip, three bays (2021-07-22)
    const E=plan(tower,98.5,70.9,98.5,51.9),e=[[.55,.55],[4.6,.35],[7.45,.35],[11.2,.18],[14.95,.18],[18.7,.3]];
    crate(E,e,{side:1,ends:[0,0],skip:(k,i)=>i===1||k===11,top:0});solid(E,4.6,7.45,20.1,HEAD-2.5);
    for(const [a,b] of [[1.24,4.1],[4.98,7.07],[7.95,10.85],[11.55,14.6],[15.3,18.2]])tall(E,a,b,v1,2);
    for(const [c,h] of e)E.box(M.white,Math.max(0,c-h),Math.min(E.L,c+h),HEAD,v1,-D,0,"btu");E.flat(M.shade,0,E.L,v1,-D,0);crown(E,0,E.L,v1);belt(E,-.12,E.L);
    // the back: at the east a blank party wall, four bays with slabs but no windows, then guest rooms as far as the spine (2016)
    const B=plan(tower,91,51.9,98.5,51.9);
    nth-=2048;const N1=plan(tower,98.5,51.9,91,51.9);solid(N1,0,N1.L,15.6,HEAD+.14,0,M.concrete);crown(N1,0,N1.L);const N2=plan(tower,91,51.9,91,NZ);solid(N2,0,N2.L,15.6,TOP,0,M.concrete);
    const N=plan(tower,91,NZ,SX,NZ),n=15,pp=N.L/n,noWindow=i=>i>0&&i<6;
    crate(N,range(n+1,i=>[i===0?.2:i===n?N.L-.2:pp*i,.18]),{side:-1,from:-1,ends:[0,0],skip:(k,i)=>noWindow(i)});N.plane(M.party,pp,pp*6,15.6,HEAD,-.35);crown(N,0,N.L);
  }

  // ==== the storey between podium and tower, set back in the dark ====
  {
    const N=plan(podium,49.5,.65,2.55,.65);N.plane(M.slats,0,N.L,15.6,18.9);N.box(M.slats,N.L-.02,N.L,15.6,18.9,-2.6,0,"btu");plan(podium,2.55,.65,2.55,3.2).plane(M.slats,0,2.55,15.6,18.9);slabTop(podium,M.fascia,2.55,49.5,.65,2.6,18.9);
    const back=(F,n,m=M.dark)=>{F.plane(m,0,F.L,15.6,18.7);if(!far)for(let i=0;i<=n;i++){const u=F.L*i/n;F.box(M.frame,u-.025,u+.025,15.6,18.6,0,.07,"btu");}};
    back(plan(podium,4,3.2,4,19.6),9);back(plan(podium,4.1,63.4,4.1,69.4),6);
    const S=plan(podium,4.1,69.4,98.5,69.4),end=41.2;S.plane(M.dark,0,end,15.6,18.7);S.plane(M.brown,end,S.L,15.6,18.7);if(!far)for(let i=0;i<34;i++)S.box(M.frame,i*1.26-.022,i*1.26+.022,15.6,18.6,0,.07,"btu");
    for(const i of [1,3,5,7,9,12,14,16,18,20,22,24]){const u=3.65+P*i-4.1;S.box(M.brown,u-.55,u+.55,15.6,18.6,0,.75,"btu");}
    const E=plan(podium,97.1,69.4,97.1,51.9);E.plane(M.umber,0,E.L,15.6,18.7);
  }

  // ==== the podium: square stone slabs, twin fins, mesh boxes on two corners ====
  const upperBack=-.28,NM=12.45,WM=10.05,SM=63.45,MB=11.96;
  const pierX=i=>3.65+P*i,FINS={n:[5.2,16.5,24,31.6].map(u=>u),w:[17.45,28.65,36.2,43.75,51.25],s:[3,5,7,9,12,14,16,18,20,22,24].map(pierX)};
  // Everything let into the podium walls. kind: "up" a first-floor window, "shop", "niche", "way". Positions along each wall from its left end.
  const WALL={
    w:plan(podium,0,0,0,70.9),s:plan(podium,0,70.9,98.5,70.9),n:plan(podium,52.2,.75,0,0),e:plan(podium,98.5,70.9,98.5,51.9)
  };
  const NX=x=>WALL.n.L-x;
  WALL.w.zero=28.65;WALL.s.zero=pierX(1);WALL.n.zero=NX(20.6);WALL.e.zero=4.6;for(const k in WALL)WALL[k].rise=RY-15*.985;
  const HOLES={
    w:[["up",18.6,27.7],["up",29.35,35.5],["up",44.4,50.5],["up",51.95,62.3],["shop",18.6,27.7],["shop",29.35,35.5],["niche",11.3,17],["niche",44.4,50.5],["niche",51.95,62.3],["way",36.95,43,.02,7.95],["way",63.9,70.9,.02,4.5]],
    s:[["up",15.55,21.65],["up",23.1,29.4],["up",30.7,36.7],["up",38.3,47.9],["up",49.7,55.6],["up",57.3,63.2],["up",64.8,70.7],["up",72.4,78.3],["up",79.9,85.8],["up",87.5,93.4],
      ["shop",15.55,21.65],["shop",23.1,29.4],["shop",30.7,36.7],["niche",38.3,47.9],["niche",49.7,55.6],["shop",57.3,63.2],["shop",64.8,70.7],["shop",72.4,78.3],["shop",79.9,85.8],["shop",87.5,93.4],["way",0,7,.02,4.5],["way",7.9,13.95,.02,4.5]],
    n:[["up",NX(27.2),NX(21.6)],["up",NX(34.8),NX(29.1)],["up",NX(45.9),NX(36.8)],["shop",NX(19.8),NX(13.9)],["shop",NX(27.2),NX(21.6)],["shop",NX(34.8),NX(29.1)],["niche",NX(45.9),NX(36.8)]],
    e:[]
  };
  const SPAN={up:[5.4,8.5,.28],shop:[1.05,4.85,.3],niche:[.02,4.85,.35]};
  function ashlar(F,u0,u1,v0,v1,list){
    const holes=list.map(([k,a,b,c,d])=>({k,u0:a,u1:b,v0:c??SPAN[k][0],v1:d??SPAN[k][1],deep:SPAN[k]?.[2]??.3}));
    const vs=[...new Set([v0,v1,...holes.flatMap(h=>[h.v0,h.v1])])].filter(v=>v>=v0&&v<=v1).sort((a,b)=>a-b);
    for(let i=0;i+1<vs.length;i++){let at=u0;for(const h of holes.filter(h=>h.v0<vs[i+1]-.001&&h.v1>vs[i]+.001).sort((a,b)=>a.u0-b.u0)){if(h.u0>at+.001)F.plane(M.stone,at,h.u0,vs[i],vs[i+1]);at=h.u1;}if(u1>at+.001)F.plane(M.stone,at,u1,vs[i],vs[i+1]);}
    for(const h of holes){const m=h.k==="up"?M.lip:M.band;F.side(m,[h.u0,0],[h.u0,-h.deep],h.v0,h.v1);F.side(m,[h.u1,-h.deep],[h.u1,0],h.v0,h.v1);F.flat(m,h.u0,h.u1,h.v1,-h.deep,0);F.flat(m,h.u0,h.u1,h.v0,0,-h.deep);
      if(far){const d=-h.deep;if(h.k==="up"){F.plane(M.louvre,h.u0,h.u1,7.9,8.5,d);F.plane(Math.abs(h.u0-79.9)<.1||Math.abs(h.u0-44.4)<.1?M.blue:M.pale,h.u0,h.u1,5.4,7.9,d);}else if(h.k==="shop"){F.plane(M.shop,h.u0,h.u1,1.05,4.15,d);F.plane(M.fascia,h.u0,h.u1,4.15,4.85,d);}else F.plane(h.k==="way"?M.fascia:M.foot,h.u0,h.u1,h.v0,h.v1,h.k==="way"?-2.4:d);}}
  }
  const coping=(F,u0,u1)=>{F.box(M.coping,u0,u1,15.3,CT,-.4,.1,"");F.box(M.lip,u0,u1,15.12,15.32,0,.22);};
  const fins=(F,u,half=0)=>{for(const k of half?[half]:[-.46,.46]){const a=u+k-.09,b=u+k+.09,s=k>0?-1:1;
      F.side(s>0?M.finside:M.fin,[b,.17],[b,0],12.05,15.72);F.side(s>0?M.fin:M.finside,[a,0],[a,.17],12.05,15.72);
      F.slope(M.fin,a,b,12.05,.17,15.72,.36);F.flat(M.fin,a,b,12.05,0,.17);F.flat(M.fin,a,b,15.72,.36,0);
      for(const [t,m] of [[a,s>0?M.fin:M.finside],[b,s>0?M.finside:M.fin]]){const q=[F.at(t,12.05,.17),F.at(t,15.72,.36),F.at(t,15.72,.17)];face(F.g,m,t===a?q:q.reverse());}}
    if(half)return;F.box(M.lampbox,u-.36,u+.36,14.45,15.6,0,.18);F.box(M.slot,u-.3,u+.3,13.95,14.45,0,.08);};
  const canopy=(F,u0,u1,{y=4.95,rise=.15,reach=2.05}={})=>{F.slope(M.canopy,u0,u1,y+.42,.05,y+.42+rise,reach+.25);F.box(M.band,u0,u1,y-.1,y+.35,0,.12);F.box(M.arm,u0,u1,y+.33+rise,y+.40+rise,reach+.18,reach+.25,"");
    const n=Math.round((u1-u0)/(P/4));if(!far)for(let i=0;i<=n;i++){const u=u0+.06+(u1-u0-.12)*i/n;F.box(M.arm,u-.05,u+.05,y+.02,y+.36,.1,reach,"b");}};
  const net=(F,u0,u1,v0,v1)=>{F.rise=v0-1.6;F.box(M.mesh,u0,u1,v0,v1,0,.28,"b");F.rise=RY-15*.985;const n=Math.round((u1-u0)/1.05);if(!far){for(let i=1;i<n;i++)F.box(M.lip,u0+(u1-u0)*i/n-.03,u0+(u1-u0)*i/n+.03,v0,v1,.04,.12,"btu");for(let y=v0+1.6;y<v1-.6;y+=1.6){F.box(M.lip,u0,u1,y-.03,y+.03,.12,.16,"b");F.box(M.lattice,u0,u1,y-.010,y+.010,.28,.292,"b");}}for(const [y,h] of [[v0,.09],[v1,.09]])F.box(M.lip,u0-.03,u1+.03,y-h,y+h,-.05,.34);};
  {
    const {w,s,n,e}=WALL;
    ashlar(w,WM,w.L,-.08,15.12,HOLES.w);coping(w,-.1,w.L+.1);fins(w,WM+.55,.35);for(const u of FINS.w)fins(w,u);fins(w,SM-.75);
    ashlar(s,0,s.L,-.08,15.12,HOLES.s);coping(s,-.1,s.L+.1);fins(s,pierX(1),.35);for(const u of FINS.s)fins(s,u);
    const c=NX(NM);ashlar(n,0,c,-.08,15.12,HOLES.n);coping(n,0,n.L+.1);fins(n,NX(NM+.65),-.35);for(const x of [20.6,28.2,35.7,47])fins(n,NX(x));
    ashlar(e,0,e.L,-.08,15.12,[]);coping(e,-.1,e.L);fins(e,4.6);fins(e,15.9);
    net(w,SM,w.L+.28,5.46,15.2);net(s,-.28,7,5.46,15.2);net(w,0,WM,MB,15.2);net(n,c,n.L+.28,MB,15.2);
    canopy(w,11.3,36.6);canopy(w,43.4,w.L+2.1);canopy(w,36.6,43.4,{y:7.95,rise:.10,reach:3});canopy(s,0,86.3);canopy(s,80,87.4,{y:7.9,rise:.9,reach:2.4});canopy(s,88,s.L-.3,{y:4.6,reach:2.4});canopy(n,NX(50),NX(13.3));
    // the backs: plain walls to the neighbour's plot, and the roof of the podium
    plan(podium,52.2,51.9,52.2,.75).plane(M.concrete,0,51.15,-.08,16);plan(podium,98.5,51.9,52.2,51.9).plane(M.concrete,0,46.3,-.08,16);
    slabTop(podium,M.deck,.3,52,.7,51.9,15.55);slabTop(podium,M.deck,.3,98.2,51.9,70.6,15.55);
    // the corner under the mesh at Salisbury Road, and the soffit of the open corner at Middle Road
    slabTop(podium,M.band,0,7,SM,70.9,5.42);block(podium,M.band,.05,7,3.95,4.80,SM+.3,70.85,"");
    deck(corner,far?M.coping:M.black,11.2,[0,0],[NM,0],[NM,WM],[0,WM]);
  }
  if(far){const g=corner;plan(g,NM,1.9,NM,WM).plane(M.stone,0,WM-1.9,0,11.2);plan(g,NM,6,0,6).plane(M.shop,0,NM,1.2,3.7);plan(g,NM,5.6,0,5.6).box(M.band,0,NM,3.7,4.65,-1,0,"b");plan(g,NM,5.7,0,5.7).plane(M.shop,0,NM,4.65,7);
    plan(g,NM,WM,0,WM).plane(M.dark,0,NM,0,11.2);block(g,M.band,2.5,NM,7,8,.75,WM,"");block(g,M.dark,3.2,NM,8,11.2,1.9,WM);block(g,M.foot,3.65,5.3,0,7,1.7,3.35);
    block(hotel,M.shaft,2.5,2.6,1.7,7.9,37,43);slabTop(hotel,M.fascia,.1,2.5,37,43,.9);}

  // ==== roofs: parapet insides, decks, the pool, the garden, the white roof, the plant, the lattice of the hoarding ====
  const R={n:53.7,s:55.9,pool:54.75};
  {
    slabTop(roof,M.pave,2.8,31,2.75,19.6,R.n+.02);slabTop(roof,M.grey,31,NE-.35,2.75,19.6,R.n+.02);
    slabTop(roof,M.deck,13.8,SX,19.6,33,R.s);slabTop(roof,M.coat,13.8,SX,33,54,R.s);slabTop(roof,M.grey,3,98.2,54,70.6,R.s-.05);
    const inner=(x0,z0,x1,z1,v0,v1=TOP)=>plan(roof,x0,z0,x1,z1).plane(M.shade,0,Math.hypot(x1-x0,z1-z0),v0,v1,.05);
    inner(2.8,2.75,NE-.35,2.75,R.n,55.1);inner(2.8,19.25,2.8,2.75,R.n);inner(NE-.35,2.75,NE-.35,19.25,R.n);inner(NE-.35,19.25,SX,19.25,R.n);inner(13.8,19.25,2.8,19.25,R.n);
    plan(roof,SX,19.62,13.8,19.62).plane(M.white,0,19.2,R.n,R.s+.9);plan(roof,SX,19.6,13.8,19.6);
    inner(98.15,70.55,3.05,70.55,R.s);inner(98.15,52.2,98.15,70.55,R.s);inner(14.15,NZ,14.15,19.9,R.s);inner(SX-.35,19.9,SX-.35,NZ,R.s);inner(SX,53.95,90.8,53.95,R.s);inner(3.05,53.95,13.8,53.95,R.s);
    // pool: straight sides with cut corners on the south, a dark band across the middle; the plane of water lies .12 m below the edge
    const pool=[[8.6,13.0],[11,14.6],[14.2,13.7],[20.5,13.7],[23.2,14.6],[25.6,12.6],[25.6,5.6],[8.6,5.6]],Q=R.pool;
    slabTop(roof,M.pave,6.6,28,3.9,5.6,Q);slabTop(roof,M.pave,6.6,8.6,5.6,15.4,Q);slabTop(roof,M.pave,25.6,28,5.6,15.4,Q);deck(roof,M.pave,Q,[8.6,15.4],[11,15.4],[11,14.6],[8.6,13]);deck(roof,M.pave,Q,[11,15.4],[14.2,15.4],[14.2,13.7],[11,14.6]);slabTop(roof,M.pave,14.2,20.5,13.7,15.4,Q);deck(roof,M.pave,Q,[20.5,15.4],[23.2,15.4],[23.2,14.6],[20.5,13.7]);deck(roof,M.pave,Q,[23.2,15.4],[25.6,15.4],[25.6,12.6],[23.2,14.6]);
    block(roof,M.concrete,6.6,28,R.n,Q-.02,3.9,15.4,"ut");
    deck(roof,M.water,Q-.12,[8.6,13],[11,14.6],[14.2,13.7],[14.2,5.6],[8.6,5.6]);deck(roof,M.deep,Q-.12,[14.2,13.7],[20.5,13.7],[20.5,5.6],[14.2,5.6]);deck(roof,M.water,Q-.12,[20.5,13.7],[23.2,14.6],[25.6,12.6],[25.6,5.6],[20.5,5.6]);
    pool.forEach((p,i)=>{const q=pool[(i+1)%pool.length];plan(roof,...q,...p).plane(M.deep,0,Math.hypot(q[0]-p[0],q[1]-p[1]),Q-.14,Q);});
    // plant: the pale tank room on the north wing, the dark funnel on the white roof, a row of units behind the hoarding (positions from satellite pictures)
    block(roof,M.plant,36.8,41,R.n,R.n+3.1,4.8,14);block(roof,M.grey,42.6,47,R.n,R.n+1.7,5,9);block(roof,M.plant,42.8,45,R.n,R.n+1.5,12,17);block(roof,M.plant,32.4,34.6,R.n,R.n+2.2,14,18.5);
    block(roof,M.dim,21.2,25.2,R.s,R.s+1.5,36.6,40.6);block(roof,M.plant,28,31.5,R.s,R.s+2.4,44,51);block(roof,M.shade,14.6,17.4,R.s,R.s+2.3,21,33);
    for(let i=0;i<11;i++)block(roof,i%3?M.plant:M.grey,19+i*6.9,22.6+i*6.9,R.s,R.s+1.5+.5*(i%2),55,57.4);
    // the hoarding: 87.5 by 12 m, thirteen steel frames behind it. January 2023; its bank's picture is replaced by one of our own.
    const H=plan(roof,7.5,68,95,68),L=H.L,st=M.lattice;H.box(M.band,0,L,57.7,69.7,-.25,0,"f");
    for(let i=0;i<13;i++){const u=.3+i*(L-.6)/12,p=(a,b,c,d,r=.1)=>H.rod(st,[[u,a,b],[u,c,d]],r);p(57,-.5,69.9,-.5,.13);p(R.s,-7.4,69.8,-.6,.13);if(far)continue;p(61,-.5,57.2,-5);p(61.5,-4.9,61.5,-.5);p(61.5,-4.7,65.4,-.5);p(65.5,-2.8,65.5,-.5);
      if(i<12){const v=u+(L-.6)/12;for(const [a,b,c,d,r] of [[61.5,-4.8,61.5,-4.8,.07],[69.7,-.6,69.7,-.6,.08],[61.5,-4.8,65.5,-2.8,.06],[57.2,-7,61.5,-4.8,.06],[70.35,-.4,70.35,-.4,.035]])H.rod(st,[[u,a,b],[v,c,d]],r);}
      H.rod(st,[[u,69.7,-.4],[u,70.35,-.4]],.03);}
  }

  // ---- signs: canvases a hand's breadth off the wall
  const sans='"Helvetica Neue",Arial,Helvetica,sans-serif',hei='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',serif='Georgia,"Times New Roman",serif';
  const poster=(F,u0,u1,v0,v1,w,W,H,paint,more={})=>{const pic=hk.canvas(W,H,paint),m=new T.Mesh(new T.PlaneGeometry(u1-u0,v1-v0),std("#fff",.6,0,{map:pic,...more}));if(more.emissive)m.material.emissiveMap=pic;const p=F.at((u0+u1)/2,(v0+v1)/2,w);m.position.set(p[0]-OX,p[1],p[2]-OZ);m.rotation.y=F.turn;m.userData.sign=true;m.renderOrder=3;F.g.add(m);return m;};
  const clear={transparent:true,depthWrite:false,alphaTest:.05},lit=(i=.2)=>({emissive:"#ffffff",emissiveIntensity:i});
  const text=(c,t,x,y,size,color,{font=sans,weight=600,wide,italic}={})=>{c.save();c.font=`${italic?"italic ":""}${weight} ${size}px ${font}`;c.textAlign="center";c.textBaseline="middle";c.fillStyle=color;c.translate(x,y);if(wide)c.scale(wide/c.measureText(t).width,1);c.fillText(t,0,0);c.restore();};
  // Solid letters: the drawn lettering is traced along its outline (marching squares), thinned, and cut out of a plate `deep` thick.
  function outlines(W,H,draw){
    const pic=hk.canvas(W,H,c=>draw(c,W,H)).image,data=pic?.getContext?.("2d")?.getImageData?.(0,0,W,H)?.data;if(!data||data.length<W*H*4)return [];
    const v=(x,y)=>x<0||y<0||x>=W||y>=H?0:data[(y*W+x)*4+3],next=new Map(),at=new Map(),cut=(a,b)=>(127.5-a)/(b-a);
    const go=[,"LB","BR","LR","RT","RTLB","BT","LT","TL","TB","TLBR","TR","RL","RB","BL"];
    for(let y=-1;y<H;y++)for(let x=-1;x<W;x++){const a=v(x,y),b=v(x+1,y),c=v(x+1,y+1),d=v(x,y+1),k=(a>127)*8+(b>127)*4+(c>127)*2+(d>127);if(!k||k===15)continue;
      const e={T:["h"+x+","+y,()=>[x+cut(a,b),y]],B:["h"+x+","+(y+1),()=>[x+cut(d,c),y+1]],L:["v"+x+","+y,()=>[x,y+cut(a,d)]],R:["v"+(x+1)+","+y,()=>[x+1,y+cut(b,c)]]};
      for(let i=0;i<go[k].length;i+=2){const [p,P_]=e[go[k][i]],[q]=e[go[k][i+1]];next.set(p,q);at.set(p,P_());}}
    const thin=(p,tol=.45)=>{if(p.length<3)return p;const a=p[0],b=p.at(-1),l=Math.hypot(b[0]-a[0],b[1]-a[1]);let far_=0,k=0;p.forEach((q,i)=>{const d=l<1e-6?Math.hypot(q[0]-a[0],q[1]-a[1]):Math.abs((b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]))/l;if(d>far_){far_=d;k=i;}});return far_<=tol?[a,b]:[...thin(p.slice(0,k+1),tol).slice(0,-1),...thin(p.slice(k),tol)];};
    const loops=[];while(next.size){const s=next.keys().next().value,l=[];let k=s;while(next.has(k)){l.push(at.get(k));const n=next.get(k);next.delete(k);k=n;}
      const p=thin([...l,l[0]]).slice(0,-1),area=p.reduce((t,q,i)=>{const r=p[(i+1)%p.length];return t+q[0]*r[1]-r[0]*q[1];},0)/2;if(p.length>2&&Math.abs(area)>3)loops.push({p,area});}
    return loops;
  }
  function solid_(F,u0,u1,v0,v1,w,deep,W,H,draw,front,edge,more={}){
    if(far)return null;const loops=outlines(W,H,draw);if(!loops.length)return null;
    const kx=(u1-u0)/W,ky=(v1-v0)/H,V=([x,y])=>new T.Vector2((x+.5-W/2)*kx,(H/2-y-.5)*ky),inside=(q,p)=>{let z=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>q[1])!==(p[j][1]>q[1])&&q[0]<(p[j][0]-p[i][0])*(q[1]-p[i][1])/(p[j][1]-p[i][1])+p[i][0])z=!z;return z;};
    const outer=loops.filter(l=>l.area>0).sort((a,b)=>a.area-b.area),shapes=outer.map(l=>new T.Shape(l.p.map(V)));
    for(const h of loops.filter(l=>l.area<0)){const i=outer.findIndex(o=>o.area>-h.area&&inside(h.p[0],o.p));if(i>=0)shapes[i].holes.push(new T.Path(h.p.map(V)));}
    const g=new T.ExtrudeGeometry(shapes,{depth:deep,bevelEnabled:false}),m=new T.Mesh(g,[std(front,.42,.05,more),std(edge,.6,.1)]),p=F.at((u0+u1)/2,(v0+v1)/2,w);
    m.position.set(p[0]-OX,p[1],p[2]-OZ);m.rotation.y=F.turn;m.castShadow=m.receiveShadow=true;m.userData.sign=true;F.g.add(m);return {material:m.material[0]};
  }
  // Letters that stand off the wall: solid near by; far away a dark edge behind a blue face.
  const SIGN="#2d6fba",raised=(F,u0,u1,v0,v1,W,H,draw,colors=["#5d4a3c",SIGN],w=.36,deep=.14)=>{const one=solid_(F,u0,u1,v0,v1,w,deep,W,H,(c,a,b)=>draw(c,a,b,"#fff"),colors.at(-1),colors[0]);return one?[one,one]:colors.map((k,i)=>poster(F,u0,u1,v0,v1,w+i*.10,W,H,(c,a,b)=>draw(c,a,b,k),{...clear,...(i?lit(.06):{})}));};
  const blueSigns=[];
  {
    const {w,s,n}=WALL,ring=(c,W,H,k)=>{c.strokeStyle=k;c.lineWidth=W*.10;c.beginPath();c.arc(W/2,H/2,W*.44,0,7);c.stroke();};
    blueSigns.push(...raised(w,65.65,68.95,11.65,14.95,256,256,ring).slice(1),
      ...raised(w,66.5,68.1,6.0,11.3,200,662,(c,W,H,k)=>["そ","ご","う"].forEach((t,i)=>text(c,t,W/2,H*(.18+.32*i),W*.92,k,{font:hei,weight:800}))).slice(1),
      ...raised(w,3.0,7.1,12.7,14.8,512,262,(c,W,H,k)=>{text(c,"崇",W*.25,H*.53,H*.92,k,{font:hei});text(c,"光",W*.75,H*.53,H*.92,k,{font:hei});}).slice(1),
      ...raised(s,2.2,5.3,8.35,14.35,264,512,(c,W,H,k)=>{text(c,"崇",W/2,H*.25,W*.92,k,{font:hei});text(c,"光",W/2,H*.75,W*.92,k,{font:hei});}).slice(1),
      ...raised(n,NX(9.3),NX(3.7),12.55,14.85,640,263,(c,W,H,k)=>text(c,"SOGO",W/2,H*.53,H*1.02,k,{font:serif,weight:700,wide:W*.98})).slice(1));
    // steel letters on the roof edge and the rope ring on the lifts' hood. The operator's S inside the ring is left out.
    const S=plan(roof,2.7,70.9,98.5,70.9);if(!solid_(S,5.6,17.2,56.25,57.75,.03,.14,1024,128,(c,W,H)=>text(c,"SHERATON",W/2,H*.54,H*1.22,"#fff",{weight:400,wide:W*.98}),"#5d5f63","#3f4144"))for(const [d,k] of far?[[-.2,"#55575b"]]:[[-.36,"#3f4144"],[-.30,"#3f4144"],[-.24,"#46484b"],[-.18,"#5d5f63"]])poster(S,5.6,17.2,56.25,57.75,d+.4,1024,128,(c,W,H)=>text(c,"SHERATON",W/2,H*.54,H*1.22,k,{weight:400,wide:W*.985}),{...clear,side:T.DoubleSide});
    const rope=(c,W,H)=>{c.translate(W/2,H/2);c.strokeStyle="#3a352e";c.lineWidth=W*.034;for(const r of [.47,.31]){c.beginPath();c.arc(0,0,W*r,0,7);c.stroke();}c.lineWidth=W*.046;for(let i=0;i<34;i++){c.save();c.rotate(i*Math.PI/17);c.beginPath();c.moveTo(-W*.028,-W*.345);c.lineTo(W*.028,-W*.455);c.stroke();c.restore();}};
    poster(plan(tower,2.7,NZ,2.7,70.9),3.95,7.15,54.95,58.15,1.58,far?128:512,far?128:512,rope,clear);
    const H=plan(roof,7.5,68,95,68);M.hoard=poster(H,.05,H.L-.05,57.75,69.65,.03,far?1024:2048,far?139:279,(c,W,h)=>{const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,"#bdb4d8");g.addColorStop(.5,"#b2a9d2");g.addColorStop(1,"#aaa0cc");c.fillStyle=g;c.fillRect(0,0,W,h);
      c.fillStyle="#2f49a8";c.beginPath();c.arc(h*1.62,h*.46,h*.34,0,7);c.fill();c.strokeStyle="#c8c6e4";c.lineWidth=h*.05;c.beginPath();c.arc(h*1.62,h*.46,h*.20,.4,4.4);c.stroke();
      c.fillStyle="#2c2a4e";const q=hk.rng(12),x0=h*2.2,l=W-h*2.65;for(let i=0;i<6;i++)c.fillRect(x0+i*l/6,h*.20,l/6-h*.16,h*.34);for(let x=x0;x<x0+l-h*.2;){const a=h*(.3+.6*q());c.fillRect(x,h*.66,Math.min(a,x0+l-x),h*.12);x+=a+h*.12;}},lit(.10)).material;
  }

  const K={T,hk,far,root,std,face,block,deck,slabTop,rod,line,plan,range,M,clad,rooms,lived,over,veined,metal,view,P,HS,Y0,TOP,HEAD,D,RY,CT,NM,WM,SM,MB,NX,NE,SX,NZ,R,WALL,HOLES,FINS,pierX,OX,OZ,tower,podium,corner,hotel,shops,roof,garden,ground,poster,clear,lit,text,solid:solid_,raised,sans,hei,serif,blueSigns,canopy,studio:!detail};
  // Planting on the terrace over Nathan Road (2023-01-11): five small trees and clumps along the edge.
  const green=window.HK_PROPS.grove({group:garden,seed:"sheraton"},far?"map":undefined),gx=x=>x-OX,gz=z=>z-OZ;
  // Close by the small trees are grown at full size in a group shrunk to a third, so that twigs and leaves are those of a tree three metres high.
  const KS=far?1:.36,mini=new T.Group();mini.scale.setScalar(KS);if(!far)garden.add(mini);const twig=far?green:window.HK_PROPS.grove({group:mini,seed:"sheraton-roof"});
  for(const [z,x,high,wide,thin] of [[27.5,2.3,3.4,2.6,.50],[33,2.0,2.3,1.6,.55],[40,2.3,3.1,2.4,.5],[45.5,2.3,4.0,3.2,.45]])twig.tree(gx(x)/KS,15.6/KS,gz(z)/KS,high/KS,{kind:"slender",spread:wide*1.25/KS,tint:[.70,.50,.52],thin:far?thin:thin*.4,seed:Math.round(z)});
  if(far)for(const [z,h] of [[51.0,5.0],[54.4,4.4]])green.tree(gx(2.4),15.6,gz(z),h,{kind:"terminalia",spread:h*.85,tint:[.34,.36,.40],thin:.1,seed:Math.round(z)});
  green.shrubs([[gx(.75),15.75,gz(1.2)],[gx(.75),15.75,gz(20)]],{height:.8,width:.8,kind:"dark",seed:4});green.shrubs([[gx(1.2),15.7,gz(20.6)],[gx(1.2),15.7,gz(60)]],{height:.45,width:.8,kind:"green",tint:[.85,.80,.78],seed:5});
  if(far){green.shrubs([[gx(6),R.n,gz(3.4)],[gx(29),R.n,gz(3.4)]],{height:1.6,width:.7,kind:"green",seed:6});green.plant("sheraton_planting");slabTop(ground,M.grey,.3,NM,.3,WM,-.02);}
  else window.SheratonClose({...K,green,twig,KS,gx,gz});

  for(const {parent,material,p,uv} of sheets.values()){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=!material.transparent;m.receiveShadow=true;if(material.transparent)m.renderOrder=2;parent.add(m);
  }
  root.userData.detailViews={
    front:{target:[-24,27,24],theta:-.88,phi:1.60,distance:84,fieldOfView:62},
    corner:{target:[-42,4.2,-30],theta:3.75,phi:1.60,distance:21,fieldOfView:64},
    middle:{target:[-43.5,1.2,-29],theta:3.2,phi:1.52,distance:12,fieldOfView:66},
    entrance:{target:[-45.5,3.4,4.5],theta:-1.5,phi:1.6,distance:12.5,fieldOfView:62},
    lobby:{target:[-31.5,3.4,5],theta:-1.45,phi:1.52,distance:11.5,fieldOfView:72},
    lifts:{target:[-46,42,26],theta:-1.1,phi:1.78,distance:42,fieldOfView:52},
    shops:{target:[-22,5,36],theta:-.35,phi:1.57,distance:22,fieldOfView:64},
    pool:{target:[-32,54.5,-25],theta:-.35,phi:1.12,distance:30,fieldOfView:56},
    court:{target:[-6,30,2],theta:2.2,phi:1.05,distance:66,fieldOfView:56},
    roof:{target:[0,55,5],theta:.5,phi:.72,span:88,frameWidth:100},
    east:{target:[46,26,24],theta:1.15,phi:1.56,distance:70,fieldOfView:56},
    night:{target:[-22,18,24],theta:-.75,phi:1.62,distance:66,fieldOfView:62,exposure:1.05,lightScale:[.14,.10,.16]}
  };
  hk.finish();
  if(!far)root.userData.afterFinish?.();delete root.userData.afterFinish;
  return root;
};
