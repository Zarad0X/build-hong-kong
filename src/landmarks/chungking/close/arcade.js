// The ground-floor arcade behind the porch, near only. May 2021 for the first ten metres: a black mirror ceiling with rows of
// round lamps, a shutter and money changers' lamps on the north side, a glazed counter, a teal shop front and shutters on the
// south. January 2025 and August 2013 for what follows: bare soffit with tubes, trays and a red pipe, stalls stacked to the
// lintel, a red shop with a drinks cooler across the end. Which stall stands where past the first ones is our order.
window.chungkingArcade=(K,{north,south,stock,fill})=>{
  const {kit,T,hk,M,std,clad,say,over,goods:G}=K,{box,beam,face,tube,base}=kit,rnd=hk.rng(83),A=-7.3,B=-2.62,Y=.715,END=29,F=31.2;
  // ---- who stands where, from the door inwards: [kind, width, colour of the fascia]; a number is a shutter
  const LEFT=[[1,2.5,"dark",2.85],["office",2.4,"yellow"],["pile",3.1,"grey"],["phones",1.8,"cream"],["creams",2.4,"beige"],[0,2.3,"beige"]],
    RIGHT=[["office",2.6,"dark"],["grille",2.5,"teal",2.75],[0,2.3,"beige",2.8],[2,2.2,"beige"],["phones",2.6,"cream"],[1,2.2,"grey"]];
  // ---- light. In the photograph of January 2025 the way is dark (ceiling #1d281e, shutters #1c291d, fascia #232d1f) but for
  // the open stalls (#8b8e6f) and the shop at the end, and the floor takes its light from those (#959c85 to #d0d2c5). So every
  // surface here is dimmed by its place: near an open stall, under the lamps by the door, or in between.
  const pools=[];for(const [x,z0,list] of [[A,46.95,LEFT],[B,46.85,RIGHT]]){let z=z0;for(const [k,w] of list){if(typeof k!=="number")pools.push([x,z-w/2,w*.55,k==="office"||k==="grille"?.55:.8]);z-=w;}}
  const n=v=>v.toFixed(2),spill=(x,z)=>pools.map(([X,Z,w,g])=>`+${n(g)}*exp(-pow((${z}-(${n(Z)}))/${n(w)},2.)-abs(${x}-(${n(X)}))*.55)`).join("");
  const SHADE=`float in_=1.-smoothstep(46.4,47.3,hkPos.z),end_=1.-smoothstep(${n(F-.2)},${n(F+3.4)},hkPos.z);float lit_=.17+.34*smoothstep(37.4,39.5,hkPos.z)+.7*end_${spill("hkPos.x","hkPos.z")};lit_*=1.-.55*smoothstep(2.95,3.9,hkPos.y);lit_=mix(1.,min(lit_,1.12),in_);`;
  // dirt: a dark tide at the foot, runs from the top, a rubbed patch where shoulders pass
  const GRIME="vec2 g_=vec2(hkPos.x+hkPos.z,hkPos.y);float h_=hkPos.y-.715,foot_=1.-smoothstep(.02,.55,h_+.30*cWave(g_*vec2(5.,2.))-.10),run_=smoothstep(.56,.86,cWave(vec2(g_.x*13.,g_.y*.6)))*(.4+.6*cWave(vec2(g_.x*.9,3.)));outgoingLight*=1.-.62*foot_-.36*run_-.18*cWave(g_*vec2(2.1,1.7));outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.18,.92,.62),.6*foot_*step(.5,cWave(g_*3.3)));";
  const dusk=(m,dirt=GRIME,key="dusk")=>over(m,key,dirt+SHADE+"outgoingLight*=lit_*vec3(1.02,1.03,.93);");
  const skin=(tone,rough=.8)=>dusk(clad.tile(std(tone,rough),{color:tone,grout:tone,size:[9000,9000],joint:0,bond:0,vary:0,gloss:.01}));
  const D={dark:skin("#43464b"),cream:skin("#c9c3b2"),alu:skin("#a4a7a9",.5),chrome:skin("#bdbcb8",.4),pipe:skin("#a9aba8",.6),black:skin("#191a1c"),beige:skin("#a69e88"),teal:skin("#3b636a",.5),grey:skin("#8e9392",.6),red:skin("#b34a2c",.6),shell:skin("#6d695c",.9),yellow:skin("#c9a21f",.6),wood:skin("#c39a63",.6),soffit:skin("#4b4d45",.9)};
  const rib=(tone,sky)=>dusk(clad.metal(std(tone,.6,.25),{sky,town:"#4f4c47",ribs:{pitch:90,width:52,depth:40,run:"across",behind:.3},matte:.75,vary:.02})),shuts=[rib("#6f6c66","#7a776f"),rib("#565a5c","#666c6e"),rib("#7d776a","#827b6c")],
    glass=std("#cfe0e2",.08,.1,{transparent:true,opacity:.16,depthWrite:false}),tubes=std("#f4f7ff",.4,0,{emissive:"#f3f6e8",emissiveIntensity:1.15}),spot=std("#ffffff",.4,0,{emissive:"#f3f6ff",emissiveIntensity:1.3}),gloss=std("#0d0e11",.1,.35);
  // Speckled tiles worn to a shine: what they mirror is worked out from the eye, the lamps by the door, the open stalls and the end shop.
  const tile=dusk(clad.tile(std("#8f8d7c",.4),{color:"#8f8d7c",grout:"#3d3b35",size:[400,400],joint:4,bond:0,vary:.05,gloss:.02}),
    `vec2 q_=hkPos.xz;outgoingLight*=(.80+.34*cHash(floor(q_*160.)))*mix(.62,1.06,smoothstep(.28,.66,cWave(q_*vec2(1.9,.6))*.5+cWave(q_*5.3)*.3+cWave(q_*17.)*.2))*(1.-.5*smoothstep(1.55,2.3,abs(q_.x+4.96))*(.5+.5*cWave(q_*4.)));
    vec3 eye_=(hkLocal*vec4(cameraPosition,1.)).xyz,d_=normalize(hkPos-eye_);float down_=max(.02,-d_.y),ts_=(d_.x<0.?${n(A)}-q_.x:${n(B)}-q_.x)/(abs(d_.x)<.001?.001:d_.x),te_=(${n(F)}-q_.y)/min(-.001,d_.z),tc_=3.2/down_;vec3 m_=vec3(0.);
    if(d_.z<0.&&te_<ts_&&te_<tc_){float x_=q_.x+d_.x*te_,y_=down_*te_;m_=mix(vec3(.30,.10,.06),vec3(1.,.97,.86),smoothstep(-5.0,-4.7,x_)*(1.-smoothstep(-3.9,-3.6,x_)))*smoothstep(-7.2,-6.6,x_)*(1.-smoothstep(-3.8,-3.4,x_))*smoothstep(.1,.5,y_)*(1.-smoothstep(1.9,2.6,y_));}
    else if(ts_<tc_){float x_=d_.x<0.?${n(A)}:${n(B)},z_=q_.y+d_.z*ts_,y_=down_*ts_;m_=vec3(.95,.95,.82)*min(1.,0.${spill("x_","z_")})*smoothstep(.2,.8,y_)*(1.-smoothstep(2.1,2.7,y_));}
    else{float x_=q_.x+d_.x*tc_,z_=q_.y+d_.z*tc_;m_=vec3(.9,.93,1.)*smoothstep(37.6,38.6,z_)*(1.-smoothstep(46.,47.,z_))*smoothstep(.62,.95,cos((x_+5.05)*6.2)*.5+.5)*(.5+.5*cos(z_*6.16));}
    vec3 shine_=m_*(.10+.62*pow(1.-down_,4.))*(.55+.45*cWave(q_*3.1))*(1.-smoothstep(46.2,47.3,q_.y));`,"trod");
  {const add=tile.onBeforeCompile;tile.onBeforeCompile=(q,g)=>{add.call(tile,q,g);if(!/uniform mat4 hkLocal/.test(q.fragmentShader))q.fragmentShader="uniform mat4 hkLocal;\n"+q.fragmentShader;q.fragmentShader=q.fragmentShader.replace("outgoingLight*=lit_*vec3(1.02,1.03,.93);","outgoingLight*=lit_*vec3(1.02,1.03,.93);outgoingLight+=shine_;");};}
  // painted things stand in the same dusk: k is how much of it lies over the picture, more towards the floor
  const sign=(q,paint,lit,share,k=.5)=>K.sign(q,(c,w,h)=>{paint(c,w,h);if(lit==="glow")return;const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,`rgba(16,17,10,${k*.35})`);g.addColorStop(1,`rgba(12,12,7,${Math.min(.9,k*1.75)})`);c.fillStyle=g;c.fillRect(0,0,w,h);},lit,share);
  // ---- the shell: walls, floor, bare soffit
  face(base,tile,[A,Y,47.45],[B,Y,47.45],[B,Y,END],[A,Y,END]);
  for(const [x,a,b] of [[A,47.6,END],[B,END,47.6]])face(base,D.shell,[x,.7,a],[x,.7,b],[x,4.1,b],[x,4.1,a]);
  face(base,D.soffit,[A,4.1,END],[B,4.1,END],[B,4.1,47.6],[A,4.1,47.6]);face(base,D.dark,[A,.7,END],[B,.7,END],[B,4.1,END],[A,4.1,END]);

  // ---- what is painted on the back of a stall
  const wallOf=(kinds,row,lit)=>(c,w,h)=>{fill(c,w,h,"#2b2723");for(let y=0;y<h;y+=row){c.fillStyle=lit;c.fillRect(0,y,w,3);let x=1;while(x<w){const v=9+rnd()*13,n=1+Math.floor(rnd()*4),k=kinds[Math.floor(rnd()*kinds.length)],t=(row-5)*(.6+.4*rnd()),r0=Math.floor(rnd()*1e6);for(let i=0;i<n&&x<w;i++){G.print(c,x,y+row-t,v-.8,t,k,hk.rng(r0));x+=v;}}}};
  const cloth=(c,w,h)=>{fill(c,w,h,"#39322c");for(let x=0;x<w;x+=13+rnd()*8){const t=h*(.45+.45*rnd());c.fillStyle=["#8c2f3a","#2f4a72","#c9a45a","#e2dccf","#3f6a55","#6a3b63"][Math.floor(rnd()*6)];c.fillRect(x,h*.06,12,t);c.fillStyle="rgba(0,0,0,.25)";c.fillRect(x+8,h*.06,3,t);}};
  // the inside of a money changer's box: pale wall, notices, a yellow ticker, a clerk's lamp
  const office=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#d9dcd6");g.addColorStop(1,"#85877f");c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<9;i++){const x=w*(.04+.1*i+.02*rnd()),y=h*(.1+.3*rnd());c.fillStyle=["#f4f4ee","#e8e3cf","#cfe0e6","#f1d9d4"][i%4];c.fillRect(x,y,w*.075,h*.2);c.fillStyle="rgba(50,50,60,.6)";for(let k=0;k<5;k++)c.fillRect(x+w*.01,y+h*(.03+.03*k),w*.05*(.6+.4*rnd()),1.5);}
    c.fillStyle="#24251f";c.fillRect(w*.1,h*.56,w*.8,h*.1);c.fillStyle="#f0d91f";for(let x=w*.12;x<w*.88;x+=7)c.fillRect(x,h*(.58+.03*rnd()),4,h*.035);c.fillStyle="#3a3f42";c.fillRect(0,h*.86,w,h*.14);};
  // ---- one side at a time
  const side=(s,z,list)=>{const x=s<0?A+.05:B-.05,q=s<0?north:south;
    for(const [kind,w,tone,h0=2.95] of list){const trim=D[tone];const a=z-w+.05,b=z-.05,c=(a+b)/2,near_=(d)=>x-s*d;
      box(base,D.grey,near_(.09),1.95,z,.2,2.5,.09);
      if(typeof kind==="number")face(base,shuts[kind],[near_(.05),Y,a],[near_(.05),Y,b],[near_(.05),h0,b],[near_(.05),h0,a]);
      else if(kind==="office"){box(base,trim,near_(.2),1.18,c,.4,.93,w-.12);sign(q(near_(.06),a,b,1.62,h0),office,true,.6);box(base,D.alu,near_(.38),1.66,c,.08,.05,w-.12);for(const t of [a+.03,c,b-.03])box(base,D.alu,near_(.38),2.3,t,.05,1.3,.05);box(base,glass,near_(.38),2.3,c,.02,1.28,w-.14);}
      else if(kind==="grille"){box(base,trim,near_(.12),1.1,c,.24,.77,w-.1);sign(q(near_(.05),a,b,1.48,h0),office,true,.45);for(let t=a+.12;t<b;t+=.17)box(base,D.chrome,near_(.22),2.2,t,.02,1.44,.02);for(const y of [1.5,2.2,2.9])box(base,D.chrome,near_(.22),y,c,.03,.03,w-.1);}
      // stacked from the floor to the lintel and into the way, no counter (2013)
      else if(kind==="pile"){sign(q(near_(.06),a,b,1.2,h0),wallOf(["snack","cream"],26,"#cfc4ae"),true,.8);const tall=[];for(let t=a+.11;t<b-.05;t+=.19){const k=["drug","snack","cream","snack"][Math.floor(rnd()*4)],h=.13+.1*rnd(),d=.3+.22*rnd(),top=1.1+1.1*rnd();for(let y=Y;y<top;y+=h)G.pack(k,near_(d/2),y,t,.18,h-.006,d,-s*Math.PI/2);}
        for(let t=a+.08;t<b;t+=.1)for(const y of [2.2,2.48,2.74])if(rnd()<.85)G.pack("snack",near_(.3+.3*(y-2.2)),y,t,.09,.2,.02,-s*Math.PI/2);box(base,M.lamp,near_(.5),h0-.02,c,.1,.05,w-.3);}
      else{const kinds={packets:[["snack","cream"],26],phones:[["phone"],34],food:[["snack","drug"],28],creams:[["cream","drug"],25]}[kind];
        sign(q(near_(.06),a,b,1.5,h0),kinds?wallOf(...kinds,kind==="phones"?"#eef4f6":"#cfc4ae"):cloth,true,.8);
        box(base,kind==="phones"?D.alu:trim,near_(.24),1,c,.46,.55,w-.1);sign(q(near_(.48),a+.04,b-.04,.8,1.24),wallOf(kinds?kinds[0]:["cream"],22,"#e4e8e6"),true,.6);box(base,glass,near_(.24),1.38,c,.46,.2,w-.1);
        const k=kinds?kinds[0]:["cream"];for(let t=a+.12;t<b-.08;t+=.15)if(rnd()<.85){const hh=.14+.16*rnd();G.pack(k[Math.floor(rnd()*k.length)],near_(.18+.1*rnd()),1.485,t,.11,hh,.1,-s*Math.PI/2+(rnd()-.5)*.3);if(rnd()<.4)G.pack(k[0],near_(.2),1.485+hh,t,.1,.12,.1,-s*Math.PI/2);}
        for(let t=a+.1;t<b;t+=.13)if(rnd()<.8)G.pack(k[Math.floor(rnd()*k.length)],near_(.34),2.5+.22*rnd(),t,.1,.2,.02,-s*Math.PI/2);
        box(base,M.lamp,near_(.2),h0-.03,c,.1,.05,w-.3);}
      box(base,trim,near_(.14),(h0+3.55)/2+.02,c,.24,3.55-h0,w-.06);z-=w;}};
  G.light(.3);side(-1,46.95,LEFT);side(1,46.85,RIGHT);
  // the stack of dye boxes at the corner of the first stall (2013)
  for(let j=0;j<9;j++)for(let i=0;i<5;i++)G.pack("drug",A+.62,Y+.16*j,41.75-.17*i,.165,.155,.12,Math.PI/2);
  for(let i=0;i<6;i++)G.pack("carton",(i%2?A+.8:B-.75)+.1*rnd(),Y+(i>3?.36:0),38.8-(i>3?i-4:i)*2.4,.46,.36,.4,.3*rnd());

  // ---- the end of the view (January 2025): a drinks cooler under loaded shelves, a red shop that can be looked into, with a lit
  // glass counter in half of its front, then a stained pillar and a dark passage going off. The two light boxes stay blank: their
  // words are the name of a small shop.
  const glowOf=(tone,e,k)=>std(tone,.7,0,{emissive:e,emissiveIntensity:k}),cool=glowOf("#dfeaf0","#dcecf6",.75),redwall=glowOf("#9c4024","#b54a28",.30),box_=(m,x0,x1,y0,y1,z0,z1)=>box(base,m,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0);
  const top=3.12;box_(D.shell,A,B,top+.22,4.1,F-.25,F);                                    // the wall over the shops
  box_(D.dark,A,-5.98,Y,top+.22,END+.02,END+.1);box_(D.grey,-5.98,-5.82,Y,4.1,F-.2,F+.06);  // back of the cooler's bay, a pillar
  G.light(.5);for(const y of [2.62,2.92]){box_(D.dark,A+.05,-6,y-.03,y,F-.55,F-.1);for(let x=A+.12;x<-6.05;x+=.12)if(rnd()<.9)G.pack(rnd()<.5?"jar":"snack",x,y,F-.22,.1,.14+.1*rnd(),.12);}
  {const x0=-6.98,x1=-6.16,z0=F-.7,z1=F-.05;box_(D.dark,x0,x0+.05,Y,2.5,z0,z1);box_(D.dark,x1-.05,x1,Y,2.5,z0,z1);box_(D.dark,x0,x1,2.42,2.5,z0,z1);box_(D.dark,x0,x1,Y,Y+.16,z0,z1);box_(cool,x0+.05,x1-.05,Y+.16,2.42,z0,z0+.03);box_(tubes,x0+.06,x1-.06,2.36,2.4,z1-.12,z1-.08);
    G.light(.95);for(let j=0;j<6;j++){const y=Y+.2+.255*j;box_(D.alu,x0+.05,x1-.05,y-.015,y,z0+.03,z1-.08);for(const d of [.12,.3])for(let x=x0+.1;x<x1-.06;x+=.075)G.pack(["snack","drug","cream"][(j+(d>.2?1:0))%3],x,y,z1-d,.06,.15+.05*(j%2),.06);}box_(glass,x0+.04,x1-.04,Y+.16,2.42,z1-.04,z1-.02);box_(D.alu,x1-.12,x1-.09,1.3,1.9,z1,z1+.03);}
  // the red shop: x -5.82 to -3.78, open 2.1 m deep
  {const x0=-5.82,x1=-3.78,m=-4.86;box_(redwall,x0,x1,Y,top,END+.03,END+.06);box_(redwall,x0,x0+.03,Y,top,END,F-.05);box_(redwall,x1-.03,x1,Y,top,END,F-.05);box_(D.red,x0,x1,top-.03,top,END,F-.05);
    box_(D.red,x0,x1,2.74,top+.22,F-.06,F+.03);box_(D.red,x0,x0+.09,Y,2.74,F-.06,F+.03);box_(D.red,x1-.09,x1,Y,2.74,F-.06,F+.03);box_(D.red,m-.04,m+.04,Y,2.74,F-.06,F+.03);
    for(const [a,b] of [[x0+.12,m-.08],[m+.08,x1-.12]])box_(glowOf("#e6efef","#e4f0ee",.62),a,b,2.84,3.08,F+.03,F+.06);box_(tubes,x0+.05,x1-.05,top+.24,top+.28,F+.02,F+.07);box_(tubes,x0+.4,x1-.4,top-.09,top-.05,END+1,END+1.05);
    // on its back wall: papers, a calendar, one long cloth; then the shelf of goods behind the counter
    K.sign([x0+.06,m+.1,Y+.05,top-.06,END+.10],(c,w,h)=>{fill(c,w,h,"#a04526");const g=c.createRadialGradient(w*.6,h*.2,4,w*.6,h*.3,h*.8);g.addColorStop(0,"rgba(255,170,110,.45)");g.addColorStop(1,"rgba(40,6,2,.55)");c.fillStyle=g;c.fillRect(0,0,w,h);for(const [x,y,a,b,t] of [[.3,.16,.18,.1,"#efe6d2"],[.34,.29,.4,.07,"#e9dfc4"],[.12,.33,.13,.12,"#d8cdb4"],[.62,.5,.14,.1,"#6fa3b8"],[.8,.2,.14,.17,"#e7ddc6"]]){c.fillStyle="rgba(0,0,0,.3)";c.fillRect(w*x+2,h*y+3,w*a,h*b);c.fillStyle=t;c.fillRect(w*x,h*y,w*a,h*b);c.fillStyle="rgba(60,40,30,.5)";for(let i=0;i<3;i++)c.fillRect(w*(x+.02),h*(y+b*(.25+.22*i)),w*a*.7,1.5);}for(let k=0;k<26;k++){c.fillStyle="rgba(30,8,4,.18)";c.fillRect(w*rnd(),h*(.6+.4*rnd()),2+7*rnd(),h*.2*rnd());}},true,1);
    G.light(.85);for(const y of [1.35,1.72,2.09,2.46]){box_(D.wood,m+.12,x1-.05,y-.03,y,END+.08,END+.36);for(let x=m+.2;x<x1-.1;x+=.11)G.pack(["snack","gift","drug"][Math.floor(rnd()*3)],x,y,END+.24,.095,.16+.14*rnd(),.1);}
    // counter: a white base, two lit shelves of sweets under glass, a coffee machine and a pile of cups on it
    const a=m+.08,b=x1+.1,z0=F-.35,z1=F+.35;box_(glowOf("#d9d6c9","#e6e2d2",.18),a,b,Y+.05,Y+.52,z0,z1);box_(D.dark,a+.03,b-.03,Y,Y+.05,z0,z1-.05);box_(cool,a,b,Y+.52,Y+.55,z0,z1);box_(cool,a,b,Y+.55,Y+1.06,z0,z0+.02);box_(D.alu,a,b,Y+1.06,Y+1.09,z0,z1);box_(tubes,a+.03,b-.03,Y+1.02,Y+1.05,z1-.06,z1-.03);box_(D.alu,a,b,Y+.78,Y+.79,z0,z1-.06);
    G.light(1);for(const y of [Y+.55,Y+.79])for(let x=a+.08;x<b-.05;x+=.105)for(const d of [.12,.3])G.pack(y>1.4?"snack":"gift",x,y,z1-d,.09,.13,.12,(rnd()-.5)*.2);box_(glass,a,b,Y+.55,Y+1.06,z1-.02,z1);
    box_(D.black,a+.38,a+.78,Y+1.09,Y+1.56,z0+.08,z0+.46);box_(D.alu,a+.42,a+.74,Y+1.28,Y+1.34,z0+.46,z0+.49);G.light(.8);for(let i=0;i<4;i++)G.pack("cream",a+.12+.02*i,Y+1.09+.1*i,z0+.3,.1,.1,.1);
    // a bent-wood chair inside the door
    const cx=-5.3,cz=F-.75;tube(base,D.wood,cx,Y+.45,cz,.21,.035,.21,14);for(const [u,v] of [[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]])beam(base,D.wood,[cx+u,Y+.45,cz+v],[cx+u*1.2,Y,cz+v*1.2],.03);for(let i=0;i<8;i++){const p=t=>[cx-.25*Math.cos(t),Y+.74,cz-.22*Math.sin(t)-.02],t=i*Math.PI/8;beam(base,D.wood,p(t),p(t+Math.PI/8),.035);}for(const u of [-.24,0,.24])beam(base,D.wood,[cx+u,Y+.45,cz-(u?.05:.2)],[cx+u,Y+.74,cz-(u?.03:.24)],.025);}
  box_(D.beige,-3.68,-3.46,Y,4.1,F-.25,F+.12);                                               // the stained pillar; right of it the passage goes on
  box_(tubes,-3.25,-2.8,3.0,3.04,END+.5,END+.55);box_(D.dark,-3.1,-2.72,Y,2.7,END+.02,END+.05);G.light(.3);for(let i=0;i<7;i++)G.pack("carton",-2.86,Y+.3*(i%4),END+.45+.42*Math.floor(i/4),.36,.28,.36);
  G.light(.6);

  // ---- overhead: mirror panels and four rows of lamps, a grey duct across, then the bare soffit
  const z0=37.6;face(base,gloss,[A,3.98,z0],[B,3.98,z0],[B,3.98,46.3],[A,3.98,46.3]);
  const round=new T.CircleGeometry(.085,14);round.rotateX(Math.PI/2);{const at=[];for(const x of [-6.45,-5.35,-4.5,-3.5])for(let z=45.9;z>z0;z-=1.02)at.push([x,z]);const m=new T.InstancedMesh(round,spot,at.length),k=new T.Matrix4();at.forEach(([x,z],i)=>m.setMatrixAt(i,k.makeTranslation(x,3.965,z)));m.computeBoundingSphere();m.name="chungking_lamps";base.add(m);}
  box(base,D.beige,(A+B)/2,3.72,z0-.4,B-A-.1,.42,.7);box(base,D.dark,-4.4,3.44,z0-.9,1.7,.3,.3);
  for(const [x,z] of [[-6.1,36.2],[-5.95,33.4],[-3.9,34.8]]){box(base,D.pipe,x,3.9,z,.1,.05,1.5);box(base,tubes,x,3.85,z,.045,.045,1.35);} // few, as in 2025
  for(const [x,y,r,m] of [[-5.5,3.86,.16,D.dark],[-5.12,3.8,.07,D.red],[-4.5,3.9,.12,D.pipe],[-3.2,3.75,.09,D.dark],[-6.7,3.75,.07,D.red]])beam(base,m,[x,y,z0-.8],[x,y,END],r);
  for(let i=0;i<9;i++){const z=36-i*1.35,x=-6.6+rnd()*3.4;beam(base,D.black,[x,4.05,z],[x+.5*(rnd()-.5),3.62+.2*rnd(),z-.7],.025);}

  // ---- lamps and boards that stand out into the way; only signs, or words read on a dated photograph
  const leds=(c,w,h,body)=>{fill(c,w,h,"#0a0d1c");for(let x=6;x<w;x+=11)for(const y of [6,h-6]){c.fillStyle=Math.floor(x/11)%3?"#2f6dff":"#ff3b30";c.beginPath();c.arc(x,y,3.4,0,7);c.fill();}for(let y=17;y<h-8;y+=11)for(const x of [6,w-6]){c.fillStyle=Math.floor(y/11)%3?"#2f6dff":"#ff3b30";c.beginPath();c.arc(x,y,3.4,0,7);c.fill();}body();};
  const hang=(x0,x1,y0,y1,z,paint,m=D.black)=>{box(base,m,(x0+x1)/2,(y0+y1)/2,z,x1-x0+.04,y1-y0+.04,.1);sign([x0,x1,y0,y1,z+.065],paint,"glow");for(const x of [x0+.08,x1-.08])beam(base,D.dark,[x,y1,z],[x,3.98,z],.02);};
  hang(-6.98,-6.18,2.98,3.4,43.9,(c,w,h)=>leds(c,w,h,()=>{say(c,"$ ¥ €",w/2,h*.54,h*.5,"#ffc63a");}));
  hang(-6.9,-6.3,2.32,2.9,43.2,(c,w,h)=>leds(c,w,h,()=>{say(c,"外幣",w/2,h*.33,h*.33,"#ff4a36",{weight:900});say(c,"找換",w/2,h*.69,h*.33,"#ff4a36",{weight:900});}));
  hang(-6.72,-6.48,1.42,2.26,43.15,(c,w,h)=>{fill(c,w,h,"#0c0d0f");[["$","#ff4136"],["£","#35d46a"],["¥","#ff4136"],["€","#ffd23a"]].forEach(([t,k],i)=>say(c,t,w/2,h*(.14+.24*i),w*.8,k));});
  hang(-3.7,-2.9,2.55,3,43.95,(c,w,h)=>{fill(c,w,h,"#c3132c");say(c,"$ ¥ £ €",w/2,h*.54,h*.42,"#ffffff");},D.red);
  hang(-6.35,-5.35,2.28,2.74,46.6,(c,w,h)=>{fill(c,w,h,"#121516");say(c,"全球匯款",w/2,h*.3,h*.3,"#f1f3f0",{max:w*.9});say(c,"大額面議",w/2,h*.68,h*.3,"#f1f3f0",{max:w*.9});}); // 25 September 2024; on 4 October the same board said in English "Global Remittances / Negotiable for Large Amounts"
  hang(-3.95,-2.95,2.95,3.5,36.3,(c,w,h)=>{fill(c,w,h,"#141a24");[["$","#58a8ee"],["¥","#eef0f2"],["£","#e8473f"]].forEach(([s,t],i)=>say(c,s,w*(.2+.3*i),h*.53,h*.86,t));});
  hang(-6.9,-6.2,2.75,3.3,34.6,(c,w,h)=>{fill(c,w,h,"#dff3e6");c.strokeStyle="#2f9a5a";c.lineWidth=7;c.strokeRect(7,7,w-14,h-14);c.fillStyle="#8fcfa8";for(let i=0;i<4;i++)c.fillRect(w*.2,h*(.25+.14*i),w*(.6-.1*(i%2)),h*.06);});
  hang(-6.9,-5.9,3.02,3.34,31.7,(c,w,h)=>{fill(c,w,h,"#f3c321");c.fillStyle="#c33a28";c.fillRect(w*.06,h*.25,w*.24,h*.5);c.fillStyle="#6b3a14";for(let i=0;i<5;i++)c.fillRect(w*(.38+.11*i),h*.32,w*.08,h*.36);});
  hang(-3.8,-2.95,2.9,3.2,30.8,(c,w,h)=>{fill(c,w,h,"#e14a2a");c.fillStyle="#ffe5b0";for(let i=0;i<6;i++)c.fillRect(w*(.08+.15*i),h*.28,w*.1,h*.44);});
  };
