// 金普頓酒店 · Kimpton Tsim Sha Tsui Hong Kong (with The Mariners in the lower floors) · 11 Middle Road
//
// Metres; +X east, +Y up, +Z south (Middle Road). Origin on the ground at 114.173872, 22.295941;
// Y 0 is the kerb of Middle Road, 4.7 m above Principal Datum.
// The plan is an L: a thin wing along Middle Road and one going north. Both outer fronts step outward toward the
// south-east corner. Every figure was measured on photographs whose cameras were solved: studio/landmarks/kimpton.md.
window.buildKimpton=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="kimpton_"+name;root.add(g);return g;};
  const body=group("body"),skin=group("fins"),podium=group("podium"),roof=group("roof"),ground=group("ground");
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const lit=(color,glow=.4,rough=.75,more={})=>std(color,rough,0,{emissive:color,emissiveIntensity:glow,...more});

  // ---- one mesh per material and group: polygons are gathered here and built at the end. uv in metres unless given.
  const sheets=new Map();
  function face(parent,material,points,uv){
    const key=parent.name+material.uuid;
    if(!sheets.has(key))sheets.set(key,{parent,material,p:[],uv:[]});
    const s=sheets.get(key),[a,b]=points,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){const q=points[n];s.p.push(...q);s.uv.push(...(uv?uv[n]:[((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]]));}
  }
  function block(g,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,...q)=>skip.includes(k)||face(g,m,q);
    f("f",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("b",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }
  // A path [[x,z],…] runs left to right as seen from outside. off() moves it d metres out, corners mitred.
  const off=(P,d,closed)=>P.map((p,i)=>{
    const n=P.length,dir=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[0]-a[0])/l,(b[1]-a[1])/l];};
    const u=i||closed?dir(P[(i+n-1)%n],p):null,v=i<n-1||closed?dir(p,P[(i+1)%n]):null,a=u??v,b=v??u,m=[-(a[1]+b[1]),a[0]+b[0]],k=Math.min(2.2,2/(m[0]**2+m[1]**2))*d;
    return [p[0]+m[0]*k,p[1]+m[1]*k];});
  const runs=(P,closed)=>{const U=[0];for(let i=1;i<P.length+(closed?1:0);i++){const a=P[i-1],b=P[i%P.length];U.push(U[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]));}return U;};
  function strip(g,m,P,y0,y1,{d=0,closed=false,u=runs(P,closed),v}={}){
    const Q=d?off(P,d,closed):P,n=P.length;
    for(let i=0;i<n-(closed?0:1);i++){const a=Q[i],b=Q[(i+1)%n],[v0,v1]=v??[y0,y1];face(g,m,[[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],[[u[i],v0],[u[i+1],v0],[u[i+1],v1],[u[i],v1]]);}
  }
  // A moulding along a path: front at d1, top and underside back to d0, ends closed.
  function band(g,m,P,y0,y1,d0,d1,{closed=false,lids="tb",u,v}={}){
    strip(g,m,P,y0,y1,{d:d1,closed,v,...(u?{u}:{})});const A=off(P,d0,closed),B=off(P,d1,closed),n=P.length;
    for(let i=0;i<n-(closed?0:1);i++){const j=(i+1)%n;
      if(lids.includes("t"))face(g,m,[[B[i][0],y1,B[i][1]],[B[j][0],y1,B[j][1]],[A[j][0],y1,A[j][1]],[A[i][0],y1,A[i][1]]]);
      if(lids.includes("b"))face(g,m,[[A[i][0],y0,A[i][1]],[A[j][0],y0,A[j][1]],[B[j][0],y0,B[j][1]],[B[i][0],y0,B[i][1]]]);}
    if(!closed)for(const [i,s] of [[0,0],[n-1,1]]){const q=[[A[i][0],y0,A[i][1]],[B[i][0],y0,B[i][1]],[B[i][0],y1,B[i][1]],[A[i][0],y1,A[i][1]]];face(g,m,s?q.reverse():q);}
  }
  // A flat wall from p to q: at(t,y,d) is t metres from its left end, d metres out.
  function wall(p,q){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[-u[1],u[0]],at=(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d];
    return {L,u,n,at,turn:Math.atan2(n[0],n[1]),
      pane(g,m,a,b,y0,y1,d=0,uv){face(g,m,[at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d)],uv?[[uv[0],uv[2]],[uv[1],uv[2]],[uv[1],uv[3]],[uv[0],uv[3]]]:[[a,y0],[b,y0],[b,y1],[a,y1]]);},
      bar(g,m,a,b,y0,y1,d0,d1,ends=true,lids=true){
        this.pane(g,m,a,b,y0,y1,d1);
        if(ends){face(g,m,[at(a,y0,d0),at(a,y0,d1),at(a,y1,d1),at(a,y1,d0)]);face(g,m,[at(b,y0,d1),at(b,y0,d0),at(b,y1,d0),at(b,y1,d1)]);}
        if(lids){face(g,m,[at(a,y1,d1),at(b,y1,d1),at(b,y1,d0),at(a,y1,d0)]);face(g,m,[at(a,y0,d0),at(b,y0,d0),at(b,y0,d1),at(a,y0,d1)]);}
      },
      // a frame round a..b, y0..y1, w wide
      frame(g,m,a,b,y0,y1,w,d0,d1){this.bar(g,m,a,a+w,y0,y1,d0,d1);this.bar(g,m,b-w,b,y0,y1,d0,d1);this.bar(g,m,a+w,b-w,y0,y0+w,d0,d1,false);this.bar(g,m,a+w,b-w,y1-w,y1,d0,d1,false);}};
  }
  const flat=(g,m,pts,y,up=true)=>{for(const t of T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(p[0],-p[1])),[])){
    const q=t.map(i=>[pts[i][0],typeof y==="function"?y(pts[i]):y,pts[i][1]]),v=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]),o=(v<0)===up?q:q.reverse();face(g,m,o,o.map(p=>[p[0],-p[2]]));}};
  // a square or flat bar between two points
  const beam=(g,m,a,b,w,h=w)=>{const P=new T.Vector3(...a),d=new T.Vector3(...b).sub(P),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).setLength(w/2),y=new T.Vector3().crossVectors(x,d).setLength(h/2);
    const c=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([i,j])=>P.clone().addScaledVector(x,i).addScaledVector(y,j));for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4];face(g,m,[p,q,q.clone().add(d),p.clone().add(d)].map(v=>v.toArray()));}
    face(g,m,c.map(v=>v.toArray()).reverse());face(g,m,c.map(v=>v.clone().add(d).toArray()));};
  const drum=(g,m,x,z,r,y0,y1,n=far?8:20,r1=r)=>{for(let i=0;i<n;i++){const a=i/n*6.28319,b=(i+1)/n*6.28319,p=(t,s)=>[x+s*Math.sin(t),z+s*Math.cos(t)],[ax,az]=p(a,r),[bx,bz]=p(b,r),[cx,cz]=p(b,r1),[dx,dz]=p(a,r1);face(g,m,[[ax,y0,az],[bx,y0,bz],[cx,y1,cz],[dx,y1,dz]],[[a*r,y0],[b*r,y0],[b*r,y1],[a*r,y1]]);face(g,m,[[x,y1,z],[dx,y1,dz],[cx,y1,cz]],[[0,0],[1,0],[1,1]]);}};

  const prism=(g,m,P,y0,y1,lid=m,sides=m)=>{strip(g,sides,P,y0,y1,{closed:true});if(lid)flat(g,lid,P,y1);};

  // ---- materials: colours read off the harbour photograph, the street (2026-06-10) and the front (2025-11)
  const bayDay=far?hk.strength:{value:1};                            // the daylight that the bays mirror; the open sky they face is black at night
  const P=window.HK_PROPS,clad=P.cladding({hk,across:70,roofs:20,seed:"kimpton"}),low=P.cladding({hk:{...hk,strength:bayDay},across:14,roofs:far?14:5,seed:"kimpton-base"}),
    // what the bays mirror: the hills of Hong Kong Island some 3.4 km across the water, so seen from the harbour the lower half is
    // deep and the upper half bright (photograph from the harbour), and from the park nearby all is sky (November 2025)
    front=P.cladding({hk:{...hk,strength:bayDay},across:3400,roofs:218,seed:"kimpton-front"}),
    // the two western openings of the base face the open plaza and stay bright, the others face trees (June 2026)
    plaza=P.cladding({hk:{...hk,strength:bayDay},across:14,roofs:far?8.5:4,seed:"kimpton-plaza"});
  const rooms=far?null:P.rooms({hk,seed:"kimpton"});
  const glass=(c,color,o,inside)=>{const m=std(color,.12,.1);if(rooms&&inside)rooms(m,...inside);return c.glass(m,{tilt:.16,bow:.12,joint:0,uv:true,...o});};
  const TINT={glass:[.55,.78,.9],lit:.14,power:.3,depth:5,wall:[.1,.115,.125],floor:[.06,.065,.07],fill:.4},ROOM={...TINT,cell:[3.9,3.45],cloth:["#7d969f","#74909b","#6c8894","#86999c"],hang:[.34,.36,.02,.28]},BAYROOM={...TINT,power:.5,glass:[.36,.7,.82],cell:[1.33,3.45],cloth:["#41697c","#3a6378","#4b7182","#365d72"],hang:[.45,.33,.02,.2]};
  const CLUB={...TINT,glass:[.4,.72,.8],cell:[4,3.4],lit:.3,depth:7,fill:.5};
  const tex=(w,h,draw,size)=>{const m=hk.canvas(w,h,draw);m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.set(1/size,1/size);m.anisotropy=4;return m;};
  // Granite of the base, measured on the west pillar (street photograph, June 2026): courses of 1.47 m whose joints run level round
  // every face, each split at a third of its height (.49 and .98), a slab of half a metre and full height at the corner.
  const granite=m=>{m.defines={...m.defines,USE_UV:""};hk.shader(m,"kimpton-granite",`{
      vec2 p=vUv;float w=max(max(fwidth(p.x),fwidth(p.y)),.0005),y=p.y-.165,c=floor(y/1.4735),b=y-c*1.4735,k=0.,d=min(b,1.4735-b);
      float u=p.x-.5;if(u<0.){d=min(d,-u);k=-1.;}
      else{if(p.x>1.65)u+=.575*mod(c,2.);float n=floor(u/1.15),e=u-n*1.15;d=min(d,min(e,1.15-e));if(p.x>1.65)d=min(d,p.x-1.65);else d=min(d,1.65-p.x);k=n*2.+step(.491,b);d=min(d,abs(b-.491));}
      float tone=1.+.10*(hkNoise(vec2(k,c)+7.3)-.5)+.04*(kWave(vUv*1.7)-.5);
      // separate grains, 4 to 9 mm: mostly grey, some near black, some near white (the hotel's picture of September 2025)
      tone*=1.-.20*kGrain(vUv,.011,.52,w)-.42*kGrain(vUv.yx+3.7,.019,.80,w)+.24*kGrain(vUv+9.1,.014,.74,w);
      float line=clamp((.008+.5*w-d)/w,0.,1.)*min(1.,.028/w);
      outgoingLight*=tone*mix(vec3(1.),vec3(.24,.22,.20),line);}`,{},`float kWave(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 q=vec4(0.);
      for(int j=0;j<4;j++){vec2 c=vec2(float(j%2),float(j/2));vec3 a=fract((i+c).xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);q[j]=fract((a.x+a.y)*a.z);}
      return mix(mix(q.x,q.y,f.x),mix(q.z,q.w,f.x),f.y);}
    float kGrain(vec2 p,float s,float few,float w){p=p/s+17.;vec2 i=floor(p),f=fract(p);vec3 a=fract(i.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);vec3 h=fract((a.xxy+a.yzz)*a.zyx);
      float z=.20+.16*h.z,e=.6*w/s+.04,on=step(few,fract(h.x*7.3+h.y*3.1));f-=vec2(.36)+.28*h.xy;f*=vec2(1.,1.+.7*h.z);return mix((1.-smoothstep(z-e,z+e,length(f)))*on,(1.-few)*2.4*z*z,smoothstep(.35,.9,w/s));}`);return m;};
  // A layer of this building's own over the shared glass or metal. In it: a the wall's normal, v the look, ry the mirrored ray, far_ the distance.
  const over=(m,name,body)=>{const under=m.onBeforeCompile,key=m.customProgramCacheKey();m.customProgramCacheKey=()=>key+"|kimpton-"+name;
    m.onBeforeCompile=(s,g)=>{under.call(m,s,g);s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`{
      vec3 from=cAtlas?cEye:cameraPosition,a=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz),v=normalize((hkLocal*vec4(isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):hkWorld-from,0.)).xyz),ry=reflect(v,a);float far_=isOrthographic?1e4:distance(hkWorld,from);
      ${body}}
      #include <opaque_fragment>`);};return m;};
  // What the tower mirrors, by the height of the mirrored ray. From across the harbour the shared sky and hills are left as they are.
  // From the park and the street (November 2025, June 2026): pale teal low down, deepening evenly over more than ten storeys to a deep
  // teal at the crown; close under it, the violet blue of the open sky that the base mirrors too, plain blue straight above (from below). From the air the south bays mirror
  // streets in shade, the east ones a sunlit slope. Colours set by measuring both photographs (match, swatches).
  const V3=c=>{const q=new T.Color(c);return `vec3(${[q.r,q.g,q.b].map(v=>v.toFixed(4)).join()})`;};
  const NEAR={low:"#61757a",mid:"#1f5963",high:"#1b4358",sky:"#6c97ff",over:"#4c9bd6"};
  const deep_=(m,air=true)=>over(m,"sky"+air,`float n_=cDay*(1.-smoothstep(600.,1200.,far_))*smoothstep(-.24,-.10,ry.y),up_=smoothstep(.80,.95,ry.y);
      vec3 t_=mix(${V3(NEAR.low)},${V3(NEAR.mid)},smoothstep(-.06,.22,ry.y));t_=mix(t_,${V3(NEAR.high)},smoothstep(.22,.52,ry.y));float s_=(1.-smoothstep(70.,170.,far_))*smoothstep(.14,.42,ry.y)*(a.x>.5?.35:1.);vec2 q_=ry.xz/(max(ry.y,0.)+.45);
      float c_=smoothstep(.44,.66,cWave(q_*2.3+4.)*.6+cWave(q_*6.)*.4);t_=mix(t_,mix(mix(${V3(NEAR.sky)},${V3(NEAR.over)}*mix(1.,.6,up_),smoothstep(.66,.80,ry.y)),${V3("#a8c4f2")},c_*.38*smoothstep(.62,.86,ry.y)),s_);
      t_*=.88+.24*cHash(floor(vUv/vec2(1.33,3.45))+3.);outgoingLight=mix(outgoingLight,t_,.90*n_*(1.-.3*up_));
      ${air?"outgoingLight*=mix(1.,mix(1.,a.x>.5?1.45:.55,smoothstep(.12,.5,-ry.y)),cDay);":""}`);
  // One step of a screen is wider than a blade from afar: there it is drawn brighter, not broader.
  const shine=m=>over(m,"shine",`outgoingLight*=mix(1.,1.65,smoothstep(90.,320.,far_));
      {float w=fwidth(vUv.x)+.001;outgoingLight*=mix(1.,.30,clamp((.017+.5*w-abs(vUv.x-.115))/w,0.,1.)*min(1.,.034/w)*(1.-smoothstep(40.,120.,far_)));}`);
  // What the glass of the base mirrors, near only (street and from below, June 2026): the open sky high up, below it an unbroken dark row
  // of houses in shade, and before that the soft crowns of the trees across the road. top: how high the dark reaches.
  const leafy=(m,top)=>far?m:over(m,"leafy"+top,`
      vec2 id=floor(vUv/vec2(1.3,3.1));vec3 e=vec3(a.z,0.,-a.x);ry=reflect(v,normalize(a+e*(cHash(id)-.5)*.03+vec3(0.,(cHash(id+7.)-.5)*.03,0.)));float ah=dot(ry,a);
      if(abs(a.y)<.3&&ah>.05){vec3 q=hkPos+ry*(12./ah);vec2 c=vec2(dot(q,e),q.y);float w=fwidth(c.x)+fwidth(c.y),sharp=1.-smoothstep(.15,.8,w),day=.35+.65*cDay;
        outgoingLight=mix(outgoingLight,mix(${V3("#4f94bd")},${V3("#6f97b4")},step(100.,far_)),cDay*.85*max(max(smoothstep(.46,.60,ry.y),1.-smoothstep(17.,25.,far_)),smoothstep(90.,180.,far_)));outgoingLight*=.86+.28*cHash(id+3.);
        float row=floor(c.x/8.5),B=${top.toFixed(1)}*(.74+.34*cHash(vec2(row,5.)));vec2 g=abs(fract(vec2(c.x/1.7,c.y/1.6))-.5);
        vec3 dark=vec3(.016,.022,.029)*(.75+.5*cHash(vec2(row,8.)))*(1.+.5*sharp*step(g.x,.3)*step(g.y,.3)*cHash(floor(vec2(c.x/1.7,c.y/1.6))));
        outgoingLight=mix(outgoingLight,dark*day,.93*smoothstep(.35,-.35,c.y-B));
        float H=${top.toFixed(1)}*(.30+1.2*cWave(vec2(c.x*.12,2.7)))+2.4*(cWave(vec2(c.x*.55,9.))-.5)+1.0*(mix(.5,cWave(c*1.7),sharp)-.5);
        float in_=smoothstep(.75,-.75,c.y-H+1.1*(mix(.5,cWave(c*3.7),sharp)-.5));
        vec3 green=mix(vec3(.005,.010,.008),vec3(.022,.042,.027),smoothstep(.35,.85,mix(.5,cWave(c*2.6+20.)*.6+cWave(c*6.)*.4,sharp)));
        outgoingLight=mix(outgoingLight,green*day,.88*in_);}`);
  const M={
    // the plain curtain wall of the shell and of the outer strips: grey-blue, squarer panes
    shell:deep_(glass(clad,"#3d5461",{sky:"#85a8bb",up:"#4f7e9e",town:"#2a3741",mirror:.86,pane:[1.3,3.45],at:[0,.3]},["hotel",ROOM]),false),
    shellBand:deep_(glass(clad,"#3a505c",{sky:"#7fa2b5",up:"#4b7896",town:"#28353e",mirror:.86,pane:[1.3,3.45],at:[0,.3]}),false),
    // the bay at the south-east corner: rooms with pale curtains show through it from the air
    corner:glass(clad,"#46565a",{sky:"#7fa2b5",up:"#4b7896",town:"#2c393d",mirror:.36,pane:[1.27,3.45],at:[0,.3]},["hotel",{...ROOM,glass:[.8,.9,.86],cell:[3.8,3.45],cloth:["#8d9b94","#82918a","#9aa89f","#77867f"],hang:[.3,.1,.15,.45]}]),
    // between the fins: brighter, greenish from below
    bay:deep_(glass(front,"#265f78",{sky:"#a2d0ea",up:"#2f74b6",town:"#34628a",mirror:.86,tilt:.1,bow:.3,pane:[1.33,3.45],at:[0,.3]},["hotel",BAYROOM])),
    bayBand:deep_(glass(front,"#2a657e",{sky:"#99c8e2",up:"#2f72b0",town:"#305b81",mirror:.86,tilt:.1,bow:.3,pane:[1.33,3.45],at:[0,.3]})),
    side:glass(clad,"#0f2a3c",{sky:"#29557a",up:"#0f3352",town:"#0e1e2a",mirror:.6,tilt:.3,pane:[1.2,3.45],at:[0,.3]}),
    sideHigh:glass(clad,"#1c4058",{sky:"#5c92bf",up:"#25608f",town:"#142a3a",mirror:.7,tilt:.3,pane:[1.2,3.45],at:[0,.3]}),
    club:deep_(glass(front,"#245a68",{sky:"#a2d0ea",up:"#2f74b6",town:"#325f86",mirror:.82,pane:[1.33,4.2],at:[0,.4]},["office",CLUB])),
    base:leafy(glass(low,"#0f2a33",{sky:"#8bb6f4",up:"#66a2d8",town:"#1b2a38",mirror:.7,tilt:.55,bow:.5,pane:[2.6,3.1],at:[0,1.3]},["hall",{cell:[4.4,4.6],lit:.55,depth:9,lamp:[1,.8,.55],power:.3,glass:[.45,.68,.72],wall:[.13,.12,.1],floor:[.08,.07,.06]}]),15),
    baseWest:leafy(glass(plaza,"#0f2a33",{sky:"#8bb6f4",up:"#66a2d8",town:"#1b2a38",mirror:.7,tilt:.55,bow:.5,pane:[2.6,3.1],at:[0,1.3]},["hall",{cell:[4.4,4.6],lit:.55,depth:9,lamp:[1,.8,.55],power:.3,glass:[.45,.68,.72],wall:[.13,.12,.1],floor:[.08,.07,.06]}]),9.5),
    drum:glass(clad,"#16334f",{sky:"#8bb4e0",up:"#1d62a6",town:"#1c3148",mirror:.7,tilt:.5,bow:.6,pane:[2.36,3.45],at:[0,.3]}),
    drumDark:glass(clad,"#0b141c",{sky:"#2c4058",up:"#0f1b2b",town:"#0b1118",mirror:.6,pane:[2.36,3.45],at:[0,.3]}),
    crown:glass(clad,"#1a2c38",{sky:"#5f8fb0",up:"#2c5270",town:"#1a2a35",mirror:.7,pane:[1.18,3.4],joint:40,line:"#101a21"}),
    north:clad.metal(std("#5b6670",.5,.25),{sky:"#76848f",town:"#39434b",panel:[1.3,3.45],at:[0,.3],joint:16,line:"#2a3238",matte:.55,vary:.06,uv:true}),
    panel:clad.metal(std("#8b9599",.6,.05),{sky:"#a3adb2",town:"#7f8a8f",panel:[1.5,3.45],at:[0,.3],joint:42,line:"#2b3236",matte:.6,vary:.17,uv:true}),
    west:clad.metal(std("#8b949b",.5,.25),{sky:"#a7b2bb",town:"#5f6a73",panel:[1.75,3.45],at:[0,.3],joint:18,line:"#4b555d",matte:.5,vary:.05,uv:true}),
    core:clad.tile(std("#9a9b9a",.85),{color:"#9a9b9a",grout:"#7f8080",size:[3400,3450],joint:22,bond:0,vary:.05,gloss:.02,uv:true}),
    louvre:clad.metal(std("#2b333a",.5,.3),{sky:"#46525c",town:"#1b2126",ribs:{pitch:260,width:150,depth:160,run:"up",behind:.1},matte:.5,vary:.03,uv:true}),
    fin:clad.metal(std("#e6ebed",.45,.05),{sky:"#eff3f5",town:"#b4bcc0",panel:[9,3.45],at:[0,.3],joint:14,line:"#8a9499",matte:.6,vary:.02,uv:true}),
    // drawn a hair nearer: from across the harbour one step of the depth buffer is wider than a blade is deep
    // the upright blades, 23 cm wide with a groove down the middle: measured on the photograph from below
    blade:shine(clad.metal(std("#d3d8db",.4,.15,{polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-3}),{sky:"#dbe1e4",town:"#e4e9eb",panel:[.23,3.45],at:[.092,.3],joint:18,line:"#6f787d",matte:.75,vary:.03,uv:true,...(far?{}:{ribs:{pitch:230,width:58,depth:90,run:"up",behind:.2}})})),
    // the east front stands in the sun in the photograph from the air: its blades are the brightest lines of the tower
    bladeEast:shine(clad.metal(std("#f4f6f7",.35,0,{emissive:"#ffffff",emissiveIntensity:.16,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-3}),{sky:"#fbfcfd",town:"#f3f5f6",panel:[.23,3.45],at:[.092,.3],joint:18,line:"#6f787d",matte:.25,vary:.03,uv:true,...(far?{}:{ribs:{pitch:230,width:58,depth:90,run:"up",behind:.2}})})),
    flank:clad.metal(std(far?"#c3cacd":"#a6afb3",.45,.15),{sky:far?"#dde3e6":"#c8d0d4",town:far?"#bcc4c8":"#a5aeb3",panel:[9,3.45],at:[0,.3],joint:14,line:"#4a5358",matte:.75,vary:.03,uv:true}),
    line:std("#3b5a6c",.5,.2,{polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-2}),edge:std("#56707f",.4,.3,{polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-2}),seam:std("#20374f",.5,.2),ret:std("#122434",.35,.2),pale:std("#aebcc6",.45,.25),white:std("#e2e2de",.6),black:std("#17191c",.6,.1),pit:std("#141a1f",.95),conc:std("#a09f9a",.9),
    stone:granite(std("#999896",.8)),inner:granite(std("#969390",.85)),
    cap:std("#b9b5ae",.8),darkstone:low.tile(std("#585a5c",.85),{color:"#585a5c",grout:"#303234",size:[1500,690],joint:12,bond:.5,vary:.07,gloss:.04,uv:true}),
    deck:std("#e9e6df",.85),sand:std("#d8bd97",.9),wood:std("#8d6f55",.85),cream:std("#e6dfd1",.8),grey:std("#8f9396",.9),
    water:std("#ffffff",.12,.05,{map:tex(256,256,(c,w,h)=>{c.fillStyle="#169fae";c.fillRect(0,0,w,h);c.lineCap="round";for(const [x,s,a] of [[40,20,"#a9e6e4"],[120,28,"#8fdcdc"],[205,18,"#b7ebe8"]]){c.strokeStyle=a;c.lineWidth=s*.45;c.beginPath();for(let y=-10;y<=h+10;y+=8)c.lineTo(x+26*Math.sin(y/h*6.2832+x)+8*Math.sin(y/h*12.566),y);c.stroke();}},6.5)}),roofwater:std("#0f6f66",.3),shade:std("#ffffff",.85,0,{map:tex(64,64,(c,w,h)=>{c.fillStyle="#8b8a8e";c.fillRect(0,0,w,h);c.fillStyle="#5d5c62";c.fillRect(0,0,w/2,h/2);c.fillRect(w/2,h/2,w/2,h/2);},1)}),check:std("#ffffff",.85,0,{map:tex(64,64,(c,w,h)=>{c.fillStyle="#e9dfd4";c.fillRect(0,0,w,h);c.fillStyle="#c98d78";c.fillRect(0,0,w/2,h/2);c.fillRect(w/2,h/2,w/2,h/2);},1)}),slat:std("#cfa95c",.6,.1),leaf:std("#3d5231",.95),bronze:std("#6b4a35",.38,.7),silver:std("#b9bec2",.35,.6),fan:std("#cfcdc6",.7),
    plaster:low.tile(std("#ece5dd",.85),{color:"#ece5dd",grout:"#bdb6ae",size:[2400,1200],joint:10,bond:0,vary:.035,gloss:.03,uv:true}),tread:std("#4c4f52",.9),
    soil:std("#ffffff",1,0,{map:tex(256,256,(c,w,h)=>{c.fillStyle="#4a3f2e";c.fillRect(0,0,w,h);let n=5;const q=()=>(n=(n*16807+11)%2147483647)/2147483647;for(let i=0;i<2600;i++){c.fillStyle=["#5a4c36","#3a3224","#4c5a2f","#61703a","#6d5a38","#38472a"][i%6];c.globalAlpha=.35+.5*q();const x=q()*w,y=q()*h,s=1.5+q()*6;c.beginPath();c.ellipse(x,y,s,s*.45,q()*3.1,0,6.3);c.fill();}c.globalAlpha=1;},3.2)}),
    ivy:std("#ffffff",.95,0,{map:tex(256,256,(c,w,h)=>{c.fillStyle="#1c2a15";c.fillRect(0,0,w,h);let n=9;const q=()=>(n=(n*16807+11)%2147483647)/2147483647;for(let i=0;i<1500;i++){c.fillStyle=["#2c4220","#3b5629","#4b6a33","#24361b","#5a7a3d"][Math.floor(q()*4.6)];const x=q()*w,y=q()*h,s=4+q()*7;c.beginPath();c.ellipse(x,y,s,s*.55,q()*3.1,0,6.3);c.fill();}},1.5)}),
    copper:std("#dcb8aa",.24,.62,{emissive:"#a87866",emissiveIntensity:.20}),plate:std("#4e3d34",.55,.2),
    rail:std("#b9d3d8",.08,.1,{transparent:true,opacity:.3,depthWrite:false,side:T.DoubleSide}),
    ceil:low.tile(std("#4a4b50",.6,.05,{emissive:"#3a3b40",emissiveIntensity:.45}),{color:"#3b3c41",grout:"#101114",size:[1900,1200],joint:16,bond:0,vary:.10,gloss:.12,uv:true}),
    paving:low.tile(std("#74726d",.95),{color:"#74726d",grout:"#55534f",size:[600,600],joint:8,bond:.5,vary:.08,gloss:.03,uv:true})
  };

  // ---- heights above Middle Road. Storeys of 3.45 m: a window of 2.55 and a band of .9 between two transoms.
  const ROW=160.8,STOREY=3.45,PARAPET=163.5,DECK=162.6,TOP=175,FOOT=17.8;
  const SLOT=[[37.8,41.3],[62.9,64.5],[134.9,135.9]];              // garden floor, plant, upper plant
  const LV=[[161.1,PARAPET,"b"]];                                  // [from, to, w window | b band]
  {let y=161.1;const to=(v,k)=>{LV.push([v,y,k]);y=v;};
    for(let k=0;k<28;k++){to(ROW-STOREY*k,k?"w":"b");to(ROW-STOREY*k-.9,"b");}
    to(64.5,"w");to(62.9,"b");to(61,"w");for(const t of [60.1,55.35,50.6,45.9]){to(t,"b");to(t-1.23,"w");if(t>46)to(t-3.8,"w");}
    to(42.1,"w");to(41.3,"b");to(37.8,"b");to(37.1,"b");to(35.9,"w");to(33.3,"w");for(const t of [32.5,29.1,25.7,22.4]){to(t,"b");to(t>23?t-2.55:19.85,"w");}to(FOOT,"b");}
  // one stretch of curtain wall: bands and windows, a transom at every line
  function curtain(w,a,b,lo,hi,win,bandM,{bars=true,g=body}={}){
    for(const [y0,y1,k] of LV){const p=Math.max(lo,y0),q=Math.min(hi,y1);if(q-p<.05)continue;
      w.pane(g,k==="w"?win:bandM,a,b,p,q);
      if(bars&&p>lo+.05)w.bar(g,M.line,a,b,p-.03,p+.03,0,.05,false,!far);}
  }
  const upright=(w,t,lo,hi,m,wide,d0,d1)=>w.bar(skin,m,t-wide/2,t+wide/2,lo,hi,d0,d1,true,false);
  const finAt=(w,t,lo,hi,g=skin,D=.18,m=M.blade)=>{                          // front with its groove, darker flanks
    const a=t-.115,b=t+.115;w.pane(g,m,a,b,lo,hi,D,[0,.23,lo,hi]);
    face(g,M.flank,[w.at(a,lo,-.02),w.at(a,lo,D),w.at(a,hi,D),w.at(a,hi,-.02)]);face(g,M.flank,[w.at(b,lo,D),w.at(b,lo,-.02),w.at(b,hi,-.02),w.at(b,hi,D)]);};
  // the return of a bay: glass too, with a transom at every line and a frame at its edges
  const ret=(w,a,b,lo,hi)=>{
    if(lo<62.9){w.pane(body,M.side,a,b,lo,Math.min(hi,62.9));}if(hi>62.9)w.pane(body,M.sideHigh,a,b,Math.max(lo,62.9),hi);for(const [y0] of LV)if(y0>lo+.05&&y0<hi-.05)w.bar(body,M.edge,a,b,y0-.025,y0+.025,0,.03,false,false);
    if(b-a>.3)for(const x of [a+.03,b-.03])w.bar(body,M.edge,x-.03,x+.03,lo,hi,0,.035,false,false);};

  // ---- plan
  const SOUTH=[[-21.2,17.4],[-13.34,17.4],[-13.34,18.6],[-5.57,18.6],[-5.57,19.8],[2.2,19.8],[2.2,21],[19.8,21]];
  const X=i=>19.8-1.4*i,Z=i=>21-3.8*i,EAST=[];for(let i=0;i<9;i++)EAST.push([X(i),Z(i)],[X(i),Z(i)-3.8]);
  const CAPS=[0,0,157.35,157.35,157.35,153.9,153.9,150.45,150.45];

  // ---- south front. Five levels of tops, one storey apart: x from, x to, face, top
  const BAYS=[[-17.34,-13.4,20,136.65],[-13.4,-8.93,20,140.1],[-8.93,-5.17,20,140.1],[-5.17,-1.5,20,143.55],[-1.5,2.5,21.2,143.55],
    [2.5,6.5,22.6,147],[6.5,10.7,24,147],[10.7,15.6,25.4,150.45]];
  const HIGH=[-17.34,-16.3,-14,-13.2,-10,-8.93,-6.15,-5.17,-2.4,-1.5,-.6,1.6,2.5,3.3,5.6,6.5,7.3,9.7,10.7,11.9,14.3,15.5];
  const CLUBS=[[-13.4,-9.6,20],[-9.6,-5.2,20],[-5.2,-1.4,20],[-1.4,1.2,20.8],[1.2,3.9,21.8],[3.9,6.5,22.7],[6.5,9.1,23.7],[9.1,11.9,24.6]];
  const LOWF=[-13.2,-11.9,-11,-9.25,-8.35,-6.07,-5.17,-3.95,-3.05,-1.4,-.7,1.2,2,3.9,4.6,6.5,7.3,9.1,10];
  // the shell above the tops of the bays, and the two outer strips all the way down
  for(let i=0;i<8;i+=2){
    const [a,z]=SOUTH[i],b=SOUTH[i+1][0],w=wall([a,z],[b,z]);
    for(const [s,e,top] of [[-21.2,-17.34,136.65],...BAYS.map(q=>[q[0],q[1],q[3]]),[15.6,19.8,FOOT]]){const p=Math.max(a,s),q=Math.min(b,e);if(q-p>.02)curtain(w,p-a,q-a,top,PARAPET,M.shell,M.shellBand);}
    for(let t=a;t<b-.5;t+=7.8)for(const [o,m,k] of [[2.55,M.line,.08],[3.9,M.pale,.13],[6.6,M.line,.08]]){const x=t+o;if(x>b-.3)continue;const top=x<-17.34?136.65:x>15.6?FOOT:BAYS.find(q=>x<=q[1])[3];upright(w,x-a,top,PARAPET,m,k,0,m===M.pale?.12:.07);}
    if(i<6)wall([b,z],[b,SOUTH[i+2][1]]).pane(body,M.ret,0,1.2,BAYS.find(q=>b<=q[1])[3],PARAPET);
  }
  {const w=wall([-21.2,18.7],[-17.34,18.7]);curtain(w,0,3.86,17.5,136.65,M.shell,M.shellBand);upright(w,2.6,17.5,136.65,M.line,.08,0,.07);wall([-21.2,17.4],[-21.2,18.7]).pane(body,M.west,0,1.3,17.5,136.65);
    block(skin,M.fin,-21.25,-17.34,136.65,136.95,17.4,18.85,"b");upright(wall([15.6,21],[19.8,21]),2.45,FOOT,PARAPET,M.line,.08,0,.07);}
  const deep=(a,b,z,lo,hi)=>{                                   // an open floor behind the line of the front
    face(body,M.black,[[a,hi,17.2],[b,hi,17.2],[b,hi,z],[a,hi,z]]);face(body,M.conc,[[a,lo,z],[b,lo,z],[b,lo,17.2],[a,lo,17.2]]);
    face(body,M.louvre,[[a,lo,17.2],[b,lo,17.2],[b,hi,17.2],[a,hi,17.2]]);block(skin,M.black,a,b,hi-.16,hi+.02,z-.3,z+.06,"b");block(skin,M.line,a,b,lo-.05,lo+.06,z-.3,z+.06,"b");};
  const step=(x,z0,z1,lo,hi)=>z1-z0>.05&&ret(wall([x,z0],[x,z1]),0,z1-z0,lo,hi);
  BAYS.forEach(([a,b,z,top],i)=>{
    const w=wall([a,z],[b,z]),L=b-a,cut=i===7?1.2:L,zones=i?[[41.3,62.9],[64.5,134.9],[135.9,top]]:[[FOOT,top]];
    for(const [lo,hi] of zones){curtain(w,0,cut,lo,hi,M.bay,M.bayBand);for(const x of HIGH)if(x>a-.01&&x<a+cut-.01)finAt(w,Math.max(.155,x-a),lo,hi);}
    if(i===7){curtain(w,1.2,L,FOOT,top,M.bay,M.bayBand);for(const x of [11.9,14.3,15.5])finAt(w,x-a,FOOT,top);ret(wall([b,z],[b,21]),0,z-21,FOOT,top);}
    if(i)for(const [n,[lo,hi]] of SLOT.entries())if(n)deep(a,a+cut,z,lo,hi);
    const zb=i?BAYS[i-1][2]:18.7,tb=i?BAYS[i-1][3]:136.65;      // west return: the step in plan, and the step in height above the lower neighbour
    step(a,zb,z,i?41.3:FOOT,Math.min(top,tb));if(top>tb)step(a,17.4,z,tb,top);
    block(skin,M.fin,a-.04,b+.04,top,top+.3,17.4,z+.2,"b");
  });
  for(const [n,[lo,hi]] of SLOT.entries()){                       // ends of the open floors
    const e=n?BAYS[7][0]+1.2:11.9;face(body,M.pit,[[e,lo,25.4],[e,lo,17.2],[e,hi,17.2],[e,hi,25.4]]);face(body,M.pit,[[-13.4,lo,17.2],[-13.4,lo,20],[-13.4,hi,20],[-13.4,hi,17.2]]);}
  // the garden floor: its ceiling follows the bays above, its edge the club floors below
  BAYS.forEach(([a,b,z],i)=>{if(i){const e=Math.min(b,11.9);face(body,M.black,[[a,41.3,17.2],[e,41.3,17.2],[e,41.3,z],[a,41.3,z]]);block(skin,M.fin,a,e,41.26,41.36,z-.3,z+.06,"b");}});
  CLUBS.forEach(([a,b,z],i)=>{
    const w=wall([a,z],[b,z]);curtain(w,0,b-a,FOOT,37.8,M.club,M.bayBand);for(const x of LOWF)if(x>a-.01&&x<b-.01)finAt(w,Math.max(.155,x-a),FOOT,37.8);
    if(i)step(a,CLUBS[i-1][2],z,FOOT,37.8);face(body,M.conc,[[a,37.8,z],[b,37.8,z],[b,37.8,17.2],[a,37.8,17.2]]);block(skin,M.grey,a,b,37.76,37.98,z-.35,z+.1,"b");
  });
  face(body,M.pit,[[-13.4,37.8,17.2],[11.9,37.8,17.2],[11.9,41.3,17.2],[-13.4,41.3,17.2]]);
  const COLS=[-6.9,1,9.4];for(const x of COLS)for(const [n,d] of [[0,0],[1,.6]])block(body,M.conc,x-.575,x+.575,SLOT[n][0],SLOT[n][1],17.6+d,18.75+d,"tu");
  {const w=wall([6.5,25.3],[9.1,25.3]);curtain(w,0,2.6,FOOT,21.7,M.club,M.bayBand);finAt(w,.1,FOOT,21.7);ret(wall([6.5,23.7],[6.5,25.3]),0,1.6,FOOT,21.7);block(skin,M.line,6.5,9.1,21.7,21.78,23.6,25.32,"b");}

  // ---- east front: nine steps, fins from the third to the ninth, the same open floors
  const XO=i=>X(i)+(CAPS[i]?.45:0);
  for(let i=0;i<9;i++){
    const top=CAPS[i]||FOOT,w=wall([X(i),Z(i)],[X(i),Z(i)-3.8]);
    curtain(w,0,3.8,top,PARAPET,i<2?M.corner:M.shell,M.shellBand);for(const [t,m,k] of [[1.27,M.line,.08],[2.53,M.line,.08]])upright(w,t,top,PARAPET,m,k,0,.07);
    const n=i<8?X(i+1):7.7;ret(wall([X(i),Z(i)-3.8],[n,Z(i)-3.8]),0,X(i)-n,CAPS[i]||FOOT,PARAPET);
    if(!CAPS[i])continue;
    const o=wall([XO(i),Z(i)],[XO(i),Z(i)-3.8]),zones=[[i<6?41.3:FOOT,62.9],[64.5,134.9],[135.9,top]];
    for(const [lo,hi] of zones){curtain(o,0,3.8,lo,hi,M.bay,M.bayBand);for(const t of [.155,1.05,2.85])finAt(o,t,lo,hi,skin,.18,M.bladeEast);}
    const nx=i<8?XO(i+1):7.7;for(const [lo,hi] of zones)ret(wall([XO(i),Z(i)-3.8],[nx,Z(i)-3.8]),0,XO(i)-nx,lo,hi);
    for(const [k,[lo,hi]] of SLOT.entries()){if(!k&&i>5)continue;const x0=X(i)-2.2;face(body,k?M.louvre:M.pit,[[x0,lo,Z(i)],[x0,lo,Z(i)-3.8],[x0,hi,Z(i)-3.8],[x0,hi,Z(i)]]);
      face(body,M.black,[[x0,hi,Z(i)-3.8],[XO(i),hi,Z(i)-3.8],[XO(i),hi,Z(i)],[x0,hi,Z(i)]]);face(body,M.conc,[[x0,lo,Z(i)],[XO(i),lo,Z(i)],[XO(i),lo,Z(i)-3.8],[x0,lo,Z(i)-3.8]]);
      if(k||i<4)block(skin,M.black,XO(i)-.3,XO(i)+.06,hi-.16,hi+.02,Z(i)-3.8,Z(i),"w");if(k||i<4)block(skin,M.line,XO(i)-.3,XO(i)+.06,lo-.05,lo+.06,Z(i)-3.8,Z(i),"w");}
    block(skin,M.fin,X(i)-.05,XO(i)+.2,top,top+.3,Z(i)-3.84,Z(i)+.04,"w");
  }
  face(body,M.pit,[[14.8,37.8,13.4],[17.05,37.8,13.4],[17.05,41.3,13.4],[14.8,41.3,13.4]].reverse());
  // club floors on the east: their own steps, planted edges on top
  const ECLUB=[[19.4,21,14],[18.9,14,10.4],[18.1,10.4,7.3],[17.4,7.3,4.2],[15,4.2,1.2],[13.2,1.2,-1.8]];
  ECLUB.forEach(([x,z1,z0],i)=>{const w=wall([x,z1],[x,z0]),L=z1-z0,top=i?37.8:FOOT+.02;if(i){curtain(w,0,L,FOOT,top,M.club,M.bayBand);for(const t of [.155,1.05])finAt(w,t,FOOT,top,skin,.18,M.bladeEast);block(skin,M.fin,x-.35,x+.1,37.76,37.98,z0,z1,"w");}
    const nx=ECLUB[i+1]?.[0]??11.4;if(i)ret(wall([x,z0],[nx,z0]),0,x-nx,FOOT,37.8);if(i)face(body,M.wood,[[x-5,37.83,z1],[x,37.83,z1],[x,37.83,z0],[x-5,37.83,z0]]);});
  face(body,M.side,[[18.4,FOOT,14],[18.9,FOOT,14],[18.9,37.8,14],[18.4,37.8,14]]);

  // the glass stair in its cylinder, from the ceiling of the garden floor up
  const CYL=[13.2,1.8,3.75,41.3,63.3];
  const ring=(x,z,r,n)=>Array.from({length:n},(_,i)=>[x+r*Math.sin(i/n*6.28319),z+r*Math.cos(i/n*6.28319)]);
  {const [x,z,r,y0,y1]=CYL,R=ring(x,z,r,far?20:56);
    const U=runs(R,true),deg=i=>(i+.5)/R.length*360;for(let i=0;i<R.length;i++){const a=R[i],b=R[(i+1)%R.length],g=deg(i);face(body,g>184&&g<268?M.drumDark:M.drum,[[a[0],y0+.25,a[1]],[b[0],y0+.25,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],[[U[i],y0],[U[i+1],y0],[U[i+1],y1],[U[i],y1]]);}
    for(let k=0;k<10;k++){const a=(14+36*k)/180*Math.PI,s=Math.sin(a),c=Math.cos(a),p=o=>[x+(r+.02)*s+o*c,z+(r+.02)*c-o*s];wall(p(-.035),p(.035)).pane(body,M.seam,0,.07,y0+.25,y1,.02);}for(const y of [44.7,48.1,51.6,55,58.4,61.4])band(body,M.line,R,y,y+.07,0,.03,{closed:true});flat(body,M.white,R,y1+.01);flat(body,M.black,R,y0,false);
    band(skin,M.fin,R,y0,y0+.16,0,.08,{closed:true});band(skin,M.fin,R,y1-.12,y1+.2,0,.1,{closed:true});}

  const YP=13.2;                                                  // pool terrace, estimated from the photograph from the air
  // ---- north wing, west side, core: plain and quiet, after the construction photographs and the satellite picture (unverified)
  const quiet=(p,q,lo,hi,m=M.north)=>wall(p,q).pane(body,m,0,Math.hypot(q[0]-p[0],q[1]-p[1]),lo,hi),LOUV=165.4;
  // the rear of the east side, from the air: dark glass with storeys and mullions down to about 113 m, below it grey panels with joints
  {const w=wall([7.7,-13.2],[7.7,-22.2]),C=112.7;w.pane(body,M.panel,0,w.L,0,C);curtain(w,0,w.L,C,PARAPET,M.shell,M.shellBand);w.pane(body,M.north,0,w.L,PARAPET,LOUV);w.bar(skin,M.edge,0,w.L,C-.08,C+.08,0,.06,false);
    for(let t=1.5;t<w.L-.1;t+=1.5)upright(w,t,C,PARAPET,M.line,.08,0,.07);if(!far)for(let y=YP+3.45;y<C;y+=3.45)w.bar(skin,M.edge,0,w.L,y-.03,y+.03,0,.03,false,false);
    for(const [t,k] of [[2.2,17],[5.2,19],[2.2,21],[6.7,22],[3.7,24],[5.2,26],[2.2,27]])w.pane(body,M.side,t-.55,t+.55,.3+3.45*k+.9,.3+3.45*k+2.6,.03);}
  quiet([7.7,-22.2],[1,-22.2],0,LOUV);quiet([1,-22.2],[1,-26.1],0,LOUV);quiet([1,-26.1],[-4,-26.1],0,LOUV);quiet([-4,-26.1],[-4,-16],0,LOUV);quiet([-4,-5],[-4,9.7],5.3,DECK);
  quiet([-4,9.7],[-21.2,9.7],5.3,PARAPET);quiet([-21.2,9.7],[-21.2,17.4],17.5,PARAPET,M.west);
  const CORE=[[-2.4,-16],[-8,-16]];for(let i=0;i<=(far?4:10);i++){const a=i/(far?4:10)*1.5708;CORE.push([-5.2-2.8*Math.cos(a),-7.8+2.8*Math.sin(a)]);}CORE.push([-2.4,-5]);
  strip(body,M.core,CORE,0,TOP-.5,{closed:true});flat(body,M.sand,CORE,TOP-.5);band(body,M.cap,CORE,TOP-.5,TOP,-.3,0,{closed:true});
  // plant room: louvres in three rows, three fans, an open frame at the north end
  const PLANT=[[9.1,-9.6],[9.1,-13.2],[7.7,-13.2],[7.7,-22.2],[-2.4,-22.2]];
  strip(roof,M.louvre,PLANT.slice(0,2),LOUV+3,TOP);strip(roof,M.louvre,PLANT.slice(1),LOUV,TOP);for(const y of [LOUV,LOUV+3.1,LOUV+6.2,TOP-.12])band(roof,M.silver,PLANT,y,y+.16,0,.1);
  strip(roof,M.louvre,[[-2.4,-22.2],[-2.4,-16]],LOUV,TOP);
  const FANS=[[4.5,-9.4],[2.2,-14.6],[2.3,-19.3]];flat(roof,M.grey,[[-2.4,-7.1],[9.1,-7.1],[9.1,-13.2],[7.7,-13.2],[7.7,-22.2],[-2.4,-22.2]],TOP-1.6);
  for(const [x,z] of FANS){block(roof,M.fan,x-2.3,x+2.3,TOP-1.6,TOP-.9,z-2.1,z+2.1,"u");drum(roof,M.fan,x,z,2,TOP-.9,TOP+.1,far?12:32,1.75);drum(roof,M.grey,x,z,1.5,TOP+.1,TOP+.16,far?12:32);}
  flat(roof,M.grey,[[-4,-22.2],[1,-22.2],[1,-26.1],[-4,-26.1]],LOUV);
  for(const x of [-3.85,.85])for(const z of [-26,-22.3])block(roof,M.silver,x-.15,x+.15,LOUV,TOP,z-.15,z+.15,"u");
  for(const [a,b] of [[[-3.85,-26],[.85,-26]],[[-3.85,-26],[-3.85,-22.3]],[[.85,-26],[.85,-22.3]],[[-3.85,-22.3],[.85,-22.3]]])for(const y of [TOP-.2,LOUV+5])beam(roof,M.silver,[a[0],y,a[1]],[b[0],y,b[1]],.26,.4);

  // two glass boxes on the garden side, standing on the pool terrace, the northern one a storey higher
  {const w=wall([12.3,-7.6],[12.3,-13.1]);curtain(w,0,5.5,YP,66,M.bay,M.bayBand);for(const t of [.155,1.1,2.9,3.9,5.34])finAt(w,t,YP,66,skin,.18,M.bladeEast);
    ret(wall([9,-7.6],[12.3,-7.6]),0,3.3,YP,66);ret(wall([12.3,-13.1],[10.2,-13.1]),0,2.1,YP,66);block(skin,M.fin,8.6,12.45,66,66.35,-13.15,-7.5,"b");
    const v=wall([10.2,-13.1],[10.2,-17.6]);curtain(v,0,4.5,YP,69.6,M.shell,M.shellBand);wall([10.2,-17.6],[7.7,-17.6]).pane(body,M.north,0,2.5,YP,69.6);ret(wall([7.7,-13.1],[10.2,-13.1]),0,2.5,66,69.6);block(skin,M.fin,7.7,10.3,69.6,69.95,-17.7,-13,"b");}

  // ---- roof deck: pool along the south rail, checked paving, the round bar roof over all
  const SHELL=[...SOUTH,...EAST.slice(1),[7.7,-13.2],[-4,-13.2],[-4,9.7],[-21.2,9.7]];
  flat(roof,M.check,SHELL,DECK);const EDGE=[[-4,9.7],[-21.2,9.7],...SOUTH,...EAST.slice(1)];
  band(roof,M.cap,EDGE,PARAPET-.02,PARAPET+.06,-.32,.05);strip(roof,M.cream,[...EDGE].reverse(),DECK,PARAPET,{d:.32});
  const rails=P.railing({hk,seed:"kimpton"},detail),RAIL={infill:"glass",gap:.06,fixings:"clamps",post:.09,colour:"#6d7679"};
  const E1=off(EDGE,-.14);rails({...RAIL,path:E1.map(([x,z])=>[x,PARAPET+.06,z]),height:2.15,posts:2.45,top:.05,topShape:"flat"});
  // small steel frames standing on the tops of the bays
  for(const [a,b,z,y] of [[-16.9,-14.3,19.4,136.95],[-8.5,-6,19.4,140.4],[-.9,1.3,20.6,143.85],[3.1,5.3,22,147.3],[11.6,14,24.8,150.75]]){for(const x of [a,b])beam(roof,M.silver,[x,y,z],[x,y+1.35,z],.07);beam(roof,M.silver,[a,y+1.35,z],[b,y+1.35,z],.07);}
  const POOL=[[-3.1,16.7],[1.95,17.3],[1.95,18.2],[16.9,18.6],[15.4,14.7],[-3,14]];
  strip(roof,M.cream,POOL,DECK,DECK+.5,{closed:true});flat(roof,M.roofwater,POOL,DECK+.42);
  // the dark checked floor that rounds the nose of the drum on the pool side (from the air)
  flat(roof,M.shade,Array.from({length:far?14:36},(_,i,n=far?14:36)=>{const a=i/n*6.2832;return [-1.3+6.4*Math.cos(a),11.2+2.3*Math.sin(a)];}),DECK+.05);
  // bar and plant drum: a round nose to the south, straight flanks; dark glass over a silver ring
  const NOSE=(cx,cz,r,back,n=far?14:40)=>[[cx-r,back],...Array.from({length:n+1},(_,i)=>{const a=Math.PI*(1-i/n);return [cx+r*Math.cos(a),cz+r*Math.sin(a)];}),[cx+r,back]];
  const CROWN=NOSE(4.4,8.6,4.7,-9.6),PAV=NOSE(4.2,8.2,3.2,-9.6);
  strip(roof,M.cream,PAV,DECK,167.2);strip(roof,M.west,CROWN.slice(0,2),168.3,TOP);strip(roof,M.crown,CROWN.slice(1),168.3,TOP);flat(roof,M.black,CROWN,167.32,false);
  for(const d of far?[-.6]:[-.2,-.5,-.8,-1.1])band(roof,M.slat,CROWN,167.12,167.3,d-(far?.5:.11),d+(far?.3:.06));
  band(roof,M.silver,CROWN,167.2,167.75,0,.25);band(roof,M.black,CROWN,167.75,168.3,-.1,.05);band(roof,M.silver,CROWN,TOP-.02,TOP+.22,-.3,.06);
  flat(roof,M.black,CROWN,171.4);flat(roof,M.sand,[[-.2,9.4],[9,9.4],[9,1.6],[-.2,1.6]],TOP-.1);strip(roof,M.black,[[9,9.4],[-.2,9.4]].reverse(),171.4,TOP-.1);
  // plant in the open well behind the sand-coloured roof, as from the air: units and ducts (their exact places are a guess)
  for(const [a,b,h,c,d] of [[.3,3.1,2.7,-6.6,-3.6],[3.7,5.4,1.9,-6.4,-4.2],[6,8.6,2.9,-6.7,-2.4],[.4,2.2,1.6,-2.8,.4],[3.2,5.2,2.4,-2.9,.9]])block(roof,b-a>2.5?M.fan:M.grey,a,b,171.4,171.4+h,c,d,"u");
  beam(roof,M.silver,[2.7,173.6,.9],[2.7,173.6,-6.4],.7,.6);beam(roof,M.silver,[2.7,174.2,-3.2],[8.4,174.2,-3.2],.55,.5);
  for(const [p,q] of [[[1,172.6,-6.8],[8.4,172.9,-6.4]],[[.6,172.2,-1],[8.2,172.4,-1.3]],[[5.7,171.6,1.2],[5.8,173.9,1.2]],[[5.8,173.9,1.2],[5.7,173.9,-6.6]],[[3.3,174.3,.8],[3.3,174.3,-6.6]],[[8.5,173,1],[8.5,173.2,-6.6]],[[1.4,173.5,1.2],[7.8,173.5,1]]])beam(roof,M.silver,p,q,.16);
  for(const x of [2.4,6.2])block(roof,M.grey,x-.25,x+.25,TOP-.8,TOP-.3,9.4,12.6);
  block(roof,M.north,-2.4,-.3,DECK,170,-13,-5,"u");
  // window-cleaning gantry on the roof
  beam(roof,M.grey,[-2.2,176.3,5.2],[-2.6,176.3,-8.5],1.5,1.7);block(roof,M.grey,-1.8,.8,175,177.6,-1.4,1.2,"u");beam(roof,M.silver,[-1,176.6,1],[-3.6,176.6,2.6],1.3,1.5);

  // ---- the stone frames of the base, solved from the street photograph and the one from below: pillar, opening, pillar
  const SILL=5.6,SOFFIT=5.35;
  const FRAMES=[{x:[-23.8,-22.15,-17.6,-17.6],z:19,gz:18.6,top:17.5,head:14.9,fins:[-22.05,-21.1,-18.5,-17.7],lines:[7.2,9.55,10.7,13.7,14.8],back:9.7},
    {x:[-10.8,-8.25,-3.9,-3.9],z:23.9,gz:23.5,top:17.95,head:15.1,fins:[-8.1,-7.6,-5.2,-4.05],lines:[7.2,9.55,10.6,13.7,14.8],back:18},
    {x:[-3.9,-1.8,6.95,6.95],z:24.65,gz:23.35,top:17.8,head:15.05,fins:[-1.65,-.7,1.6,2.5,3.45,5.8,6.75],lines:[7.2,9.55,10.6,13.7,14.8],back:18},
    {x:[6.95,8.8,14,15.9],z:25.5,gz:24.2,top:18,head:15.05,fins:[8.95,9.9,12.6,13.85],lines:[7.2,9.55,10.6,13.7,14.8],back:18}];
    for(const [n,{x:[a,b,c,d],z,gz,top,head,fins,lines,back}] of FRAMES.entries()){
    const w=wall([a,z],[d,z]);
    block(podium,M.stone,a,b,0,top,z-2.2,z,"tu");if(d>c)block(podium,M.stone,c,d,0,top,z-2.2,z,"tu");
    w.pane(podium,M.stone,b-a,c-a,head,top);                     // lintel
    face(podium,M.stone,[[b,head,gz],[c,head,gz],[c,head,z],[b,head,z]]);
    block(podium,M.cap,a,d,top-.02,top+.05,back,z+.04,"u");
    if(d===c)face(podium,M.stone,[[c,SILL,z],[c,SILL,gz-1],[c,top,gz-1],[c,top,z]]);
    const q=wall([b,gz],[c,gz]);q.pane(podium,n?M.base:M.baseWest,0,c-b,SILL,head,0,[0,c-b,SILL,head]);
    for(const y of lines)if(y<head)q.bar(podium,M.black,0,c-b,y-.05,y+.05,0,.06,false);
    for(const f of fins)finAt(q,f-b,SILL,head,podium,.2);
    block(podium,M.fin,b,c,SOFFIT,SILL,gz-.5,gz+.32);
  }
  // sides of the frames where one stands in front of the next
  face(podium,M.stone,[[-23.8,0,9.7],[-23.8,0,10.9],[-23.8,17.5,10.9],[-23.8,17.5,9.7]]);face(podium,M.stone,[[-23.8,SOFFIT,10.9],[-23.8,SOFFIT,16.8],[-23.8,17.5,16.8],[-23.8,17.5,10.9]]);
  face(podium,M.stone,[[-21.2,SOFFIT,9.7],[-23.8,SOFFIT,9.7],[-23.8,17.5,9.7],[-21.2,17.5,9.7]]);
  flat(podium,M.cap,[[-23.8,9.7],[-21.2,9.7],[-21.2,17.4],[-17.3,17.4],[-17.3,19],[-23.8,19]],17.45);
  // the glass box between the two signs, its rail, its white edges
  {const BOX=[[-17.6,18.6],[-17.6,22.7],[-10.8,22.7]],y1=17.5;
    for(const [p,q,F] of [[BOX[0],BOX[1],[.1,1,3.1,4]],[BOX[1],BOX[2],[.1,.95,3,3.9,5.9,6.7]]]){const w=wall(p,q);w.pane(podium,M.baseWest,0,w.L,SILL,y1);for(const y of [7.2,9.35,10.5,13.5,14.7])w.bar(podium,M.black,0,w.L,y-.05,y+.05,0,.06,false);for(const t of F)finAt(w,t,SILL,y1,podium,.2);}
    band(podium,M.fin,BOX,SOFFIT,SILL+.03,-.5,.32);band(podium,M.fin,BOX,y1,y1+.2,-.3,.1);flat(podium,M.cap,[[-17.6,17.2],[-17.6,22.7],[-10.8,22.7],[-10.8,17.2]],y1+.02);
    rails({...RAIL,path:off(BOX.slice(0,3),-.2).map(([x,z])=>[x,y1+.2,z]),height:1,posts:1.7});}
  const GT=5.7;                                                 // wall top 6.6: July 2025 and June 2026 from the street, just under the three windows from the air
  // east return with three small windows, the stone wall toward the garden
  {const e=wall([15.9,25.5],[15.9,20.9]),f=wall([15.9,20.9],[20.85,20.9]),g=wall([20.85,20.9],[20.85,2.6]);
    e.pane(podium,M.stone,0,4.6,0,18);f.pane(podium,M.stone,0,f.L,GT,17.8);for(const [t,y0,y1] of [[1.2,7.2,9.6],[2.5,7.2,9.6],[3.8,7.2,9.6]]){f.pane(podium,M.base,t-.45,t+.45,y0,y1,.045);f.frame(podium,M.black,t-.5,t+.5,y0-.05,y1+.05,.06,0,.05);}
    g.pane(podium,M.stone,0,14.6,0,17.8);g.pane(podium,M.stone,15.4,g.L,0,17.8);g.pane(podium,M.stone,14.6,15.4,16.6,17.8);g.pane(podium,M.pit,14.6,15.4,0,16.6,-.4);for(const [s,c] of [[14.6,0],[15.4,1]]){const q=[g.at(s,0,-.4),g.at(s,0,0),g.at(s,16.6,0),g.at(s,16.6,-.4)];face(podium,M.stone,c?q:q.reverse());}face(podium,M.stone,[g.at(14.6,16.6,0),g.at(14.6,16.6,-.4),g.at(15.4,16.6,-.4),g.at(15.4,16.6,0)]);
    wall([20.85,2.6],[13.2,2.6]).pane(podium,M.stone,0,7.65,0,17.8);
    flat(podium,M.cap,[[11,17.2],[11,25.5],[15.9,25.5],[15.9,20.9],[20.85,20.9],[20.85,2.6],[11,2.6]],17.78);band(podium,M.cap,[[15.9,20.9],[20.85,20.9],[20.85,2.6],[13.2,2.6]],17.75,18.1,-.35,.04);}
  // a planted terrace between the stone wall and the garden, two concrete beams over it (from the photograph from the air; heights estimated)
  for(const z of [7.6,20.4]){block(podium,M.conc,20.85,30.8,16.1,17.6,z-.4,z+.4);block(podium,M.conc,30,30.8,0,16.1,z-.4,z+.4,"tu");}
  const G=[[15.9,21.6],[26.2,21.6],[26.6,3.6],[20.85,2.6]];
  strip(podium,M.stone,G,0,GT);flat(podium,M.deck,[[20.85,20.9],...G.slice(1)],GT-.02);flat(podium,M.cap,[[15.9,21.4],[26.1,21.4],[26.1,20.9],[15.9,20.9]],GT+.02);
  band(podium,M.stone,G,GT-.02,GT+.9,-.3,0);flat(podium,M.leaf,[[24.9,20.8],[25.9,20.8],[26.3,4.2],[25.3,4.2]],GT+.7);block(podium,M.wood,22.2,25.9,GT,GT+.75,20.2,21.3,"u");
  // pool terrace in the north-east corner, an open court and a stair before it
  const TERR=[[9,-3],[14.4,-3.2],[15.9,-3.8],[18.4,-5.8],[20.9,-1.9],[22.1,-3],[20.4,-6.4],[21.2,-8.5],[21.2,-23.4],[19.8,-26.2],[7.2,-27.3],[7.2,-22.2],[7.7,-22.2],[7.7,-13]];
  // the side of the sunken court is dark, with a band of glass; the walls toward the garden are off-white (from the air)
  strip(podium,M.darkstone,TERR.slice(0,5),0,YP-2.9);strip(podium,M.base,TERR.slice(0,5),YP-2.9,YP-.6);strip(podium,M.white,TERR.slice(0,5),YP-.6,YP);strip(podium,M.plaster,TERR.slice(4,12),0,YP);flat(podium,M.deck,TERR,YP);
  // the stair between two walls that shows from the air, from the pool terrace down to the garden terrace (its foot is under the trees: a guess)
  {const x0=20.9,x1=22.35,z0=-2.1,z1=9.6,n=44,y=z=>YP-(YP-GT)*(z-z0)/(z1-z0),dz=(z1-z0)/n,h=(YP-GT)/n;
    if(far)face(podium,M.tread,[[x0,y(z1),z1],[x1,y(z1),z1],[x1,YP,z0],[x0,YP,z0]]);
    else for(let i=0;i<n;i++){const a=z0+i*dz,t=YP-(i+1)*h;face(podium,M.tread,[[x0,t,a+dz],[x1,t,a+dz],[x1,t,a],[x0,t,a]]);face(podium,M.grey,[[x0,t-h,a+dz],[x1,t-h,a+dz],[x1,t,a+dz],[x0,t,a+dz]]);}
    const side=(a,b,s,e,m)=>{const q=(x,rev)=>{const P=[[x,0,s],[x,0,e],[x,y(e)+1.05,e],[x,y(s)+1.05,s]];face(podium,m,rev?P.reverse():P);};q(a);q(b,true);face(podium,m,[[a,y(e)+1.05,e],[b,y(e)+1.05,e],[b,y(s)+1.05,s],[a,y(s)+1.05,s]]);face(podium,m,[[a,0,e],[b,0,e],[b,y(e)+1.05,e],[a,y(e)+1.05,e]]);face(podium,m,[[b,0,s],[a,0,s],[a,y(s)+1.05,s],[b,y(s)+1.05,s]]);
      if(!far)beam(podium,M.silver,[(a+b)/2,y(s)+1.15,s+.1],[(a+b)/2,y(e)+1.15,e-.1],.05);};
    side(x1-.02,x1+.16,z0+.05,z1,M.plaster);side(x0-.16,x0+.02,z0+.05,2.55,M.plaster);}
  const POOL2=[[12.8,-5],[15.7,-4.5],[17.8,-6.6],[20.2,-7],[20.2,-21.2],[12.9,-21.6]];
  strip(podium,M.cream,POOL2,YP,YP+.18,{closed:true});flat(podium,M.water,POOL2,YP+.16);
  rails({...RAIL,path:off(TERR.slice(0,7),-.12).map(([x,z])=>[x,YP,z]),height:1.25,posts:1.6});block(podium,M.wood,8.2,19.6,YP,YP+2.6,-26.2,-25.9,"u");block(podium,M.plaster,21.2,22.4,0,YP-.7,-22.6,-9.4,"u");

  // ---- under the base: the covered drive, black ceiling, the glazed lobby in the middle
  const DRIVE=[[-23.8,9.7],[-23.8,18.6],[-17.6,18.6],[-17.6,22.7],[-10.8,22.7],[-10.8,23.5],[-3.9,23.5],[-3.9,23.3],[7,23.3],[7,24.2],[15.9,24.2],[15.9,3],[-4,3],[-4,9.7]];
  flat(podium,far?M.black:M.ceil,DRIVE,SOFFIT-.07,false);band(podium,M.black,DRIVE,SOFFIT-.12,SOFFIT+.01,-.09,-.01,{closed:true});
  const HALL=[[-12,10],[-12,16.4],[9.6,16.4],[9.6,10]];
  // the north wing stands on stone too: nothing hangs over an open yard
  wall([-4,-5],[-4,3]).pane(podium,M.inner,0,8,0,5.3);
  {const back=wall([-4,3],[15.9,3]);back.pane(podium,M.inner,0,back.L,0,SOFFIT);face(podium,M.inner,[[15.9,0,3],[15.9,0,24.2],[15.9,SOFFIT,24.2],[15.9,SOFFIT,3]]);
    if(far)strip(podium,M.base,HALL,0,SOFFIT,{closed:true});}
  // walls and slabs that nothing should be seen through
  flat(podium,M.pit,[[-23.6,9.9],[-23.6,18.4],[15.8,18.4],[15.8,3],[-4,3],[-4,9.9]],SOFFIT+.1);

  // ---- letters, as photographed in June 2026
  const letters=P.lettering({hk,seed:"kimpton"},detail),BR={colour:"#dcb8aa",side:"#9c7363",finish:M.copper,light:"none"};
  letters({text:"KIMPTON",font:"'Avenir Next','Century Gothic',Futura,sans-serif",weight:400,at:[-20.7,16.4,19.01],height:.98,width:5.75,spacing:.06,depth:.14,off:.06,...BR});
  letters({text:"The Mariners",font:"Garamond,'Times New Roman',serif",weight:600,at:[2.75,16.62,24.66],height:1.02,width:7.7,depth:.14,off:.06,...BR});
letters({text:"TAXI",font:"Arial,sans-serif",weight:600,at:[-24.1,2.42,23.93],height:.17,width:.42,depth:0,colour:"#f0ece4"});letters({text:"的士",font:"'PingFang HK','Noto Sans TC',sans-serif",weight:600,at:[-24.1,2.18,23.93],height:.17,width:.36,depth:0,colour:"#f0ece4"});
  letters({text:"The Mariners",font:"Garamond,'Times New Roman',serif",weight:600,at:[-2.78,4.1,24.72],height:.14,width:.9,depth:0,colour:"#efe9dc"});
  // the hotel's name on the side of the low taxi wall that faces the drive: read in the hotel's picture of September 2025,
  // the same four copper lines as in the street photograph of June 2026; rows measured in both
  if(!far)for(const [text,y,height,width] of [["KIMPTON",1.92,.33,2.05],["TSIM SHA TSUI",1.43,.33,3.05],["HONG KONG",1.01,.18,1.6],["香港尖沙咀金普頓酒店",.69,.2,2.25]])
    letters({text,font:/^[A-Z]/.test(text)?"Futura,'Century Gothic',sans-serif":"'PingFang HK','Noto Sans TC',sans-serif",weight:500,at:[-23.318,y,21.075],turn:Math.atan2(.984,.176),height,width,depth:.03,...BR});
  letters.finish(podium);rails.finish(podium);
  // the low wall by the taxi stand, solved from the street photograph: narrow end to the road, its long side slanting back to the pillar
  {const Q=[[-24.38,23.9],[-23.82,23.88],[-22.95,19.02],[-24.38,19.02]];strip(podium,M.stone,Q,0,2.93,{closed:true,u:[0,.49,5.43,6.86,11.74]});flat(podium,M.cap,Q,2.93);}{const w=wall([-24.38,23.9],[-23.82,23.88]);w.bar(podium,M.plate,0,w.L,2.07,2.7,-.02,.03);}
  block(podium,M.plate,-3.38,-2.17,3.75,4.72,24.6,24.71);

  // planting: the strip on top of the two middle frames, the garden terrace, the edge of the pool terrace
  const g=P.grove({group:ground,seed:"kimpton"},detail);
  for(const z of [20.9,22.2])g.shrubs([[-10,17.95,z],[6.6,17.95,z]],{height:.8,width:1.2,kind:"dark",seed:Math.round(z)});
  g.shrubs([[21.6,GT,10.6],[21.6,GT,16.2]],{height:1.9,width:1.3,kind:"dark",seed:5});g.shrubs([[25.6,GT+.7,20.4],[25.8,GT+.7,4.6]],{height:.7,width:.9,kind:"green",seed:6});g.shrubs([[21.9,YP-.7,-9.6],[21.9,YP-.7,-22.4]],{height:1,width:.9,kind:"green",seed:7});
  // trees of the slope, close round the ends of the two beams in the photograph from the air (kind and height estimated)
  // none stands where its crown would take in one of the two posts of the beams, at 30.4, 7.6 and 30.4, 20.4
  for(const [x,z,h,s,kind,tint] of [[27.4,14.4,15.5,8.8,"camphor"],[31,13.6,14,8,"camphor",[.8,.86,.8]],[28.1,10,11.5,5.6,"acacia",[1.1,1.1,.85]],[30.2,1.8,15,8.8,"camphor",[.9,.95,.85]],[27.6,1.2,10,6.2,"paperbark"],[28.2,24.1,11.5,7.6,"acacia"],[24.2,22.8,7.5,5,"terminalia",[1.15,1.1,.8]],[26.6,-3.4,12.5,7.5,"camphor",[1.1,1.08,.85]],[24.4,-8.4,8,5,"acacia",[.9,1,.85]]])g.tree(x,0,z,h,{kind,spread:s,seed:Math.round(x*3+z),...(tint?{tint}:{})});
  for(const [line,height,width,kind,seed] of [[[[27.3,0,4.4],[27,0,12],[27,0,20.8]],1.5,1.3,"dark",11],[[[29,0,3],[29.2,0,17]],1,1.2,"green",12],[[[17.2,0,22.4],[26.4,0,22.6]],1.1,1.1,"green",13],[[[23.3,0,-8],[23.1,0,-3.2]],1.3,1.1,"dark",14],[[[30.9,0,0],[31,0,23]],1.2,1.2,"light",15]])g.shrubs(line,{height,width,kind,seed});
  g.plant("kimpton");
  // ---- ground of the plot: paving up to the pavement of Middle Road, the yard and the drive north to Minden Row
  const PLOT=[[-25.3,-27],[-25.3,24.4],[-10.4,25.2],[7,26],[16.2,26.4],[22.4,24],[22.4,-27.4]];
  flat(ground,M.paving,PLOT,.03);
  // planted slope between the terraces and Signal Hill Garden, up to the edge of the garden on the map
  flat(ground,M.soil,[[22.4,24],[31.8,25],[32,-1.7],[22.4,-12.5]],.02);
  const kit={granite,T,far,detail,hk,bayDay,root,rooms,clad,low,std,lit,glass,face,block,strip,band,off,runs,wall,flat,beam,drum,ring,M,P,body,skin,podium,roof,ground,SOUTH,EAST,X,Z,XO,CAPS,BAYS,CLUBS,ECLUB,SLOT,COLS,CYL,EDGE,POOL,CROWN,PAV,CORE,FANS,FRAMES,SILL,SOFFIT,HALL,DRIVE,POOL2,TERR,YP,G,GT,DECK,TOP,PARAPET,FOOT,LV};
  if(!far)window.KimptonClose?.(kit);
  for(const {parent,material,p,uv} of sheets.values()){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=!material.transparent;m.receiveShadow=true;parent.add(m);
  }
  root.userData.detailViews={
    street:{target:[-6,24,20],theta:-.5,phi:1.55,distance:46,fieldOfView:70},
    harbour:{target:[0,85,10],theta:-.21,phi:1.52,distance:420,fieldOfView:30},
    entrance:{target:[-12,3,16],theta:-.45,phi:1.53,distance:22,fieldOfView:62},
    garden:{target:[4,85,0],theta:.72,phi:1.05,distance:330,fieldOfView:36},
    back:{target:[0,85,0],theta:-1.6,phi:1.35,distance:330,fieldOfView:36},
    roof:{target:[2,PARAPET,4],theta:.7,phi:.8,span:60,frameWidth:60},
    night:{target:[0,34,18],theta:-.35,phi:1.5,distance:104,fieldOfView:50,exposure:1.25,lightScale:[.16,.18,.24]}
  };
  hk.finish();
  if(!far){root.userData.afterFinish?.();delete root.userData.afterFinish;}
  return root;
};
