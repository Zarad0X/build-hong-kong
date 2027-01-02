// 紅磡站大堂 · Hung Hom Station Concourse
//
// Metres; +X is along the hall to the north, +Z the road side (east), y 0 the podium, 13.7 m above datum.
// Sizes: sections through the Lands Department 3D model (roof, walls, columns in plan) and seven dated
// photographs whose cameras were solved together on those points, to about one pixel (the wave between crest
// and trough, ribs, tubes, glazing bars, doors, shop boxes). Three photographs taken in the hall (2022-05, 2023-11,
// 2026-03) were solved the same way for what stands inside. Each number is in studio/landmarks/hung-hom-station.md.
window.buildHungHomStation=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="hung-hom-station_"+name;root.add(g);return g;};
  const roof=group("roof"),steel=group("steel"),walls=group("walls"),hall=group("hall"),fronts=group("fronts");

  // ---- Measures ------------------------------------------------------------------------------------------
  const L=16.456,TROUGH=74.2,troughs=Array.from({length:10},(_,j)=>TROUGH-L*j);      // ten valleys, nine crests
  const X0=-77.28,X1=83.22,Z0=-23.5,Z1=30.93,WALL=24.05,BACK=-23.45,N=75.75,S=-75.57;   // roof edges; wall planes
  const BAY=3.29,M0=74.17,HEAD=8.97,SILL=.27,ROW=(HEAD-SILL)/7;                        // glazing of the long side
  const RIBS=Array.from({length:18},(_,k)=>28.65-3.06*k),DEPTH=.33;
  // Upper edge of the roof over one wave: s metres north of a valley. Slow up, short and steep down.
  const wave=[[0,10.85],[.9,10.93],[2.2,11.23],[3.9,11.73],[5.2,12.1],[7.5,12.77],[9.5,13.33],[10.6,13.61],[11.3,13.74],[11.9,13.72],[12.4,13.54],[13,13.12],[13.7,12.45],[14.4,11.76],[15.1,11.2],[15.6,10.97],[16.1,10.87],[L,10.85]];
  // Lower edge of a rib: a round foot under the tube, then a taper up to the crest.
  const foot=[[0,9.49],[.35,9.5],[.72,9.6],[1.2,9.84],[2.02,10.22],[3.31,10.67],[4.75,11.12],[6.2,11.58],[7.54,12.04],[8.9,12.45],[10.27,12.84],[11.4,13],[12.27,12.84],[13.14,12.21],[14.38,11],[15.12,10.35],[15.65,9.93],[16.1,9.6],[L,9.49]];
  // Monotone through the measured points, so that no bump appears that was not measured.
  const curve=table=>{
    const n=table.length-1,d=[],m=[];for(let i=0;i<n;i++)d.push((table[i+1][1]-table[i][1])/(table[i+1][0]-table[i][0]));
    for(let i=0;i<=n;i++){const a=d[(i+n-1)%n],b=d[i%n];m.push(a*b<=0?0:2*a*b/(a+b));}
    return x=>{const s=((x-TROUGH)%L+L)%L;let i=0;while(i<n-1&&s>table[i+1][0])i++;const h=table[i+1][0]-table[i][0],t=(s-table[i][0])/h;
      return table[i][1]*(1+2*t)*(1-t)**2+m[i]*h*t*(1-t)**2+table[i+1][1]*t*t*(3-2*t)+m[i+1]*h*t*t*(t-1);};
  };
  const top=curve(wave),under=curve(foot),phase=x=>((x-TROUGH)%L+L)%L,soffit=x=>top(x)-DEPTH;
  // The glass strip on the steep side stands on the roof: flat pane from just behind the crest, then a drop into the valley.
  const SKY=[12.6,15.62],PANE=[12.97,15.03],skyTop=s=>13.42-(s-SKY[0])*(13.42-11.65)/(SKY[1]-SKY[0]),skyZ=[-23,22.3];

  // ---- Materials: colours read off 2022 to 2026 photographs --------------------------------------------------
  const mat=(color,roughness=.7,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const sheet=mat("#cdcfca",.62,.05,{side:T.DoubleSide}),lining=mat("#b9bbb5",.8,0,{side:T.DoubleSide}),edge=mat("#dcdedb",.5,.1,{side:T.DoubleSide}),ceiling=mat("#dedbd2",.75,0,{side:T.DoubleSide});
  const rib=mat("#6f6b67",.65,0,{side:T.DoubleSide}),post=mat("#868684",.55,0,{side:T.DoubleSide}),bar=mat("#3a3b39",.6),cap=mat("#c4c2bb",.5);
  const thin=(color,opacity)=>mat(color,.12,0,{transparent:true,opacity,side:T.DoubleSide,depthWrite:false}),green=thin(far?"#1d3a33":"#1f4a3f",far?.7:.66),shade=thin("#16211f",far?.85:.8),clear=thin(far?"#3f4b48":"#8fa39b",far?.3:.14),skylight=mat("#2c4a4c",.15,.1),daylight=mat("#dfeaea",.4,0,{emissive:"#cfe2e4",emissiveIntensity:.55});
  // White sheet laid up the slope: a seam every 1.49 m with a finer one between, a grey cap along the crest, brown dirt
  // where the water stands in the valley, a few sheets renewed, and a row of outlets in the last valley, which has no glass.
  // All read off the roof of the official model, whose colours come from an aerial photograph.
  hk.shader(sheet,"hung-hom-roof",`
    float s=mod(hkPos.x-hhPlan.x,hhPlan.y),z=hkPos.z,w=fwidth(z)+.012;vec2 c=vec2(floor(z/2.),floor((hkPos.x-hhPlan.x)/hhPlan.y));
    float seam=(1.-smoothstep(0.,w,abs(fract(z/1.49+.5)-.5)*1.49))*min(1.,.03/w)*.5+(1.-smoothstep(0.,w,abs(fract(z/1.49)-.5)*1.49))*min(1.,.02/w)*.26;
    float crest=smoothstep(10.7,10.95,s)*(1.-smoothstep(12.5,12.7,s));
    float gutter=smoothstep(15.5,15.8,s)+(1.-smoothstep(.75+.35*hhValue(vec2(z*.8,3.+c.y)),1.9,s));
    float cloud=hhValue(vec2(z*.55,c.y*7.+s*.12)),fine=hhValue(vec2(z*3.1,s*.22+c.y*3.)),streak=smoothstep(.55,1.,fine)*(1.-smoothstep(1.,8.,s));
    vec3 k=mix(vec3(.60,.585,.545),vec3(.73,.745,.735),smoothstep(1.,7.,s))-.17*crest*vec3(1.,.98,.94)-.07*step(.9,hkNoise(c+31.))*vec3(1.1,.9,.5);
    k*=1.-seam-.24*streak*smoothstep(.2,.9,cloud+.25)-.12*(cloud-.5);
    k*=mix(vec3(1.),mix(vec3(.36,.31,.24),vec3(.22,.185,.14),smoothstep(.25,.8,cloud)),clamp(gutter,0.,1.)*(.86+.14*hhValue(vec2(z*1.3,9.+c.y))));
    vec2 d=vec2(hkPos.x-hhPlan.x+9.*hhPlan.y,(fract(z/1.49)-.5)*1.49);k*=mix(vec3(.34,.31,.27),vec3(1.),smoothstep(.16,.36,abs(d.x)+abs(d.y)));
    outgoingLight*=k;
  `,{hhPlan:{value:new T.Vector2(TROUGH,L)}},`uniform vec2 hhPlan;float hkNoise(vec2);
    float hhValue(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hkNoise(i),hkNoise(i+vec2(1.,0.)),f.x),mix(hkNoise(i+vec2(0.,1.)),hkNoise(i+vec2(1.,1.)),f.x),f.y);}`);
  const louvre=mat("#8b7f74",.7),panel=mat("#b8aea4",.4,.1),board=mat("#7c9c22",.6),band=mat("#c9c6bf",.35,.15),dark=mat("#191c1d",.8);
  const floor=mat(far?"#85857f":"#c9c7c0",.3),inside=mat("#8b8b86",.8),slab=mat("#7c7d7a",.8),lamp=mat("#ffffff",.5,0,{emissive:"#fff6e2",emissiveIntensity:.8});
  const clad=window.HK_PROPS.cladding({hk,across:95,roofs:45,seed:"hung-hom-station"});
  clad.glass(green,{sky:"#9db0bb",town:"#1f3834",pane:[BAY/2,ROW],at:[M0,SILL],mirror:.5,tilt:.7,bow:.7,across:60,roofs:15});
  clad.glass(shade,{sky:"#5f6d70",town:"#26312f",pane:[BAY,1.5],at:[M0,HEAD],mirror:.2,tilt:.3});
  clad.glass(clear,{sky:"#9aa5a6",town:"#4a5350",pane:[BAY/2,4.6],at:[M0,HEAD],mirror:.15,tilt:.25});
  // Brushed steel leaves of the plant rooms: each mirrors a little differently (2021-05, 2026-10).
  clad.metal(panel,{sky:"#b1aea8",town:"#716d67",finish:"brushed-up",panel:[1.52,2.7],at:[S,0],vary:.16,tilt:.5,bow:.9});
  clad.glass(skylight,{sky:"#b4c3c9",town:"#6d7f83",pane:[2.1,1.49],at:[0,0],mirror:.2,tilt:.3});

  // ---- Helpers ----------------------------------------------------------------------------------------------
  const unit=new T.BoxGeometry(1,1,1),boxes=new Map();
  const box=(parent,material,x0,x1,y0,y1,z0,z1)=>{const key=parent.uuid+material.uuid,e=boxes.get(key)??boxes.set(key,{parent,material,list:[]}).get(key);e.list.push([x0,x1,y0,y1,z0,z1]);};
  const flush=()=>{const m=new T.Matrix4();for(const {parent,material,list} of boxes.values()){const o=new T.InstancedMesh(unit,material,list.length);
    list.forEach(([a,b,c,d,e,f],i)=>o.setMatrixAt(i,m.makeScale(b-a,d-c,f-e).setPosition((a+b)/2,(c+d)/2,(e+f)/2)));parent.add(o);}};
  const mesh=(parent,material,position)=>{const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(position,3));g.computeVertexNormals();const o=new T.Mesh(g,material);parent.add(o);return o;};
  // Ruled surface between two rows of points of equal length; indexed, so that it shades as a curve.
  const ruled=(parent,material,a,b,uv)=>{const g=new T.BufferGeometry(),n=a.length,ix=[];for(let i=0;i<n-1;i++)ix.push(i,n+i,i+1,i+1,n+i,n+i+1);
    g.setAttribute("position",new T.Float32BufferAttribute([...a,...b].flat(),3));g.setIndex(ix);g.computeVertexNormals();const o=new T.Mesh(g,material);parent.add(o);return o;};
  const steps=(a,b,step)=>{const n=Math.max(1,Math.ceil((b-a)/step));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);};

  // ---- Roof -------------------------------------------------------------------------------------------------
  const fine=far?.8:.28,X=steps(X0,X1,fine),line=(y,z,xs=X)=>xs.map(x=>[x,y(x),z]);
  ruled(roof,sheet,line(top,Z1),line(top,skyZ[1]));                                       // over the pavement: unbroken
  ruled(roof,sheet,line(top,skyZ[0]),line(top,Z0));
  // Over the hall the roof stops at each glass strip.
  const open=[];{let from=X0;for(const t of [...troughs].reverse()){const a=t-L+SKY[0],b=t-L+SKY[1];if(a<X0)continue;if(a>from)open.push([from,a]);from=b;}open.push([from,X1]);}
  for(const [a,b] of open){const xs=steps(a,b,fine);ruled(roof,sheet,line(top,skyZ[1],xs),line(top,skyZ[0],xs));}
  for(const t of troughs.slice(1)){const a=t+SKY[0],b=t+SKY[1],ya=skyTop(SKY[0]),yb=skyTop(SKY[1]),[z0,z1]=skyZ;
    // White rim above and below, then the glass; seen from the hall it is bright sky.
    const strip=(material,p,q,dy=0,flip=false)=>{const A=[t+p,skyTop(p)+dy,z1],B=[t+q,skyTop(q)+dy,z1],C=[t+q,skyTop(q)+dy,z0],D=[t+p,skyTop(p)+dy,z0];mesh(roof,material,(flip?[A,C,B,A,D,C]:[A,B,C,A,C,D]).flat());};
    strip(edge,SKY[0],PANE[0]);strip(skylight,...PANE);strip(edge,PANE[1],SKY[1]);if(!far)strip(daylight,...PANE,-.06,true);
    mesh(roof,edge,[a,ya,z1, b,yb,z1, b,top(b),z1,  a,ya,z1, b,top(b),z1, a,top(a),z1,  a,ya,z0, b,yb,z0, b,top(b),z0,  a,ya,z0, b,top(b),z0, a,top(a),z0]);
    mesh(roof,bar,[b,yb,z1, b,top(b)-.05,z1, b,top(b)-.05,z0,  b,yb,z1, b,top(b)-.05,z0, b,yb,z0]);
    if(!far){const bars=new T.InstancedMesh(unit,cap,31),o=new T.Object3D(),slope=Math.atan2(yb-ya,b-a);
      for(let i=0;i<=30;i++){o.position.set(t+14,skyTop(14)+.03,z0+(z1-z0)*i/30);o.rotation.set(0,0,slope);o.scale.set(2.1/Math.cos(slope),.06,.05);o.updateMatrix();bars.setMatrixAt(i,o.matrix);}roof.add(bars);}
  }
  // Soffit: profiled sheet, its folds across the hall at about 0.3 m. Folded for real where one comes close.
  const fold=(a,b)=>{if(far)return steps(a,b,fine).map(x=>[x,soffit(x)+.05]);const out=[];for(let x=a,i=0;x<b;i++){for(const [d,h] of [[0,0],[.1,0],[.17,.09],[.26,.09]])if(x+d<b)out.push([x+d,soffit(x+d)+h]);x+=.3;}out.push([b,soffit(b)]);return out;};
  const under_=(a,b,z1,z0)=>{const p=fold(a,b);ruled(roof,lining,p.map(([x,y])=>[x,y,z0]),p.map(([x,y])=>[x,y,z1]));};
  // Folded sheet outside the glass; inside, white boards with open joints across the hall.
  under_(X0,X1,Z1-.05,WALL);under_(X0,S,WALL,Z0+.05);under_(N,X1,WALL,Z0+.05);
  {const line_=(x0,x1,z0,z1)=>{const xs=steps(x0,x1,fine);ruled(roof,ceiling,xs.map(x=>[x,soffit(x)+.02,z0]),xs.map(x=>[x,soffit(x)+.02,z1]));};
    line_(S,N,skyZ[1],WALL);for(const [a,b] of open)line_(Math.max(a,S),Math.min(b,N),Z0+.05,skyZ[1]);
    // The upstand between the glass and the boards below it.
    if(!far)for(const t of troughs.slice(1))for(const q of SKY){const x=t+q+(q<14?.06:-.06);mesh(roof,ceiling,[x,skyTop(q),skyZ[0], x,skyTop(q),skyZ[1], x,soffit(x),skyZ[1], x,skyTop(q),skyZ[0], x,soffit(x),skyZ[1], x,soffit(x),skyZ[0]]);}}
  // White edge, 0.33 m deep all round.
  for(const z of [Z1,Z0])ruled(roof,edge,line(x=>top(x)+.03,z),line(soffit,z));
  ruled(roof,edge,line(x=>top(x)+.03,Z1),line(x=>top(x)+.03,Z1-.14));
  for(const x of [X0,X1])mesh(roof,edge,[x,top(x)+.02,Z1, x,soffit(x),Z1, x,soffit(x),Z0,  x,top(x)+.02,Z1, x,soffit(x),Z0, x,top(x)+.02,Z0]);

  // ---- Steel: eighteen ribs across ten tubes, a column under each tube ---------------------------------------
  {const xs=steps(X0+.1,X1+.18,far?.9:.35),h=.11,up=x=>soffit(Math.min(x,X1))+.06,
    // At the turned-up south edge the rib ends in a short bracket.
    low=x=>x<troughs[9]?Math.min(up(x)-.02,under(x)+Math.max(0,troughs[9]-.4-x)*.35):Math.max(Math.min(under(x),up(x)-.05),x>troughs[0]+3?up(x)-.06-.52*Math.max(.42,1-(x-troughs[0]-3)/10):-9);
    const g=new T.BufferGeometry(),p=[],quad=(a,b,c,d)=>p.push(...a,...b,...c,...a,...c,...d);
    for(let i=0;i<xs.length-1;i++){const [a,b]=[xs[i],xs[i+1]],A=low(a),B=low(b),C=up(b),D=up(a);
      quad([a,A,h],[b,B,h],[b,C,h],[a,D,h]);quad([b,B,-h],[a,A,-h],[a,D,-h],[b,C,-h]);quad([a,A,-h],[b,B,-h],[b,B,h],[a,A,h]);}
    const e=xs.at(-1);quad([e,low(e),h],[e,low(e),-h],[e,up(e),-h],[e,up(e),h]);
    g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.computeVertexNormals();
    const o=new T.InstancedMesh(g,rib,RIBS.length),m=new T.Matrix4();RIBS.forEach((z,i)=>o.setMatrixAt(i,m.makeTranslation(0,0,z)));steel.add(o);}
  const place=(geometry,material,list)=>{const o=new T.InstancedMesh(geometry,material,list.length),m=new T.Matrix4();list.forEach((p,i)=>o.setMatrixAt(i,m.makeTranslation(...p)));steel.add(o);return o;};
  const tubeY=9.97,out=29.6,tube=new T.CylinderGeometry(.29,.29,out-Z0,far?10:20,1,true).rotateX(Math.PI/2);
  place(tube,post,troughs.map(t=>[t+.02,tubeY,(out+Z0)/2]));
  place(new T.CircleGeometry(.27,far?10:20),dark,troughs.map(t=>[t+.02,tubeY,out-.35]));
  // Outside one row at the kerb; inside three rows 15.2 m apart.
  const column=new T.CylinderGeometry(.24,.24,9.3,far?10:20,1,true),neck=new T.CylinderGeometry(.17,.17,.5,far?8:16,1,true),at=(z,y)=>troughs.map(t=>[t+.03,y,z]);
  const INNER=[11.9,-3.3,-18.5];place(column,post,[27.09,...INNER].flatMap(z=>at(z,4.65)));place(neck,post,[27.09,...INNER].flatMap(z=>at(z,9.5)));

  // ---- Glass walls ------------------------------------------------------------------------------------------
  const rows=Array.from({length:8},(_,i)=>SILL+ROW*i),mullions=Array.from({length:46},(_,k)=>M0-BAY*k);
  const pane=(x0,z0,x1,z1,y0,y1)=>mesh(walls,green,[x0,y0,z0, x1,y0,z1, x1,y1,z1, x0,y0,z0, x1,y1,z1, x0,y1,z0]);
  const BOX=[[11.5,54.3],[-61.1,-14.9]];                                                  // closed shop boxes in front of the glass
  // Three ways in, each in the middle of a bay; C3 is drawn from the station plan and the rhythm of the other two.
  const DOOR=[62.655,-3.145,-68.945],GAP=BAY/2-.04,LINTEL=SILL+ROW*3,clearOf=x=>!DOOR.some(d=>Math.abs(x-d)<GAP),solid=[];
  {let from=S;for(const d of [...DOOR].reverse()){solid.push([from,d-GAP]);from=d+GAP;}solid.push([from,N]);}
  const SHOPS=[[22.8,36.2],[-33.9,-19],[-55.1,-41.9]],glazed=far?solid:solid.flatMap(([a,b])=>{const out=[];for(const [c,d] of SHOPS.filter(([c,d])=>c>a&&d<b).sort((p,q)=>p[0]-q[0])){out.push([a,c]);a=d;}out.push([a,b]);return out;}),base=x=>!far&&SHOPS.some(([a,b])=>x>a&&x<b)?3.3:SILL;
  for(const [a,b] of glazed)pane(a,WALL,b,WALL,SILL,LINTEL);pane(S,WALL,N,WALL,LINTEL,HEAD);
  // Clerestory: from the head of the wall to the wave.
  // At both ends it stands back under the tube of the last valley, so that tube and rib feet are out in the open.
  const back=[-73.45,73.72];
  {const xs=steps(...back,far?.8:.4);for(const z of [WALL,BACK]){const low=xs.map(x=>[x,z===WALL?HEAD:9,z]),up=xs.map(x=>[x,soffit(x),z]);ruled(walls,clear,...(z===WALL?[up,low]:[low,up]));}}
  // A dark joint between two thin aluminium strips outside, a deep dark post inside; below the third row every bay is halved.
  const trim=far?[]:[-.05,.05];
  for(const x of mullions){box(walls,bar,x-.035,x+.035,base(x),HEAD,WALL,WALL+.06);for(const d of trim)box(walls,cap,x+d-.014,x+d+.014,base(x),HEAD,WALL,WALL+.085);box(walls,bar,x-.07,x+.07,.05,HEAD,WALL-.62,WALL-.1);}
  if(!far)for(const x0 of mullions){const x=x0-BAY/2;if(x<S+.2||!clearOf(x)||BOX.some(([a,b])=>x>a&&x<b))continue;box(walls,bar,x-.03,x+.03,SILL,LINTEL,WALL,WALL+.06);for(const d of trim)box(walls,cap,x+d-.014,x+d+.014,SILL,LINTEL,WALL,WALL+.085);}
  for(const y of rows)for(const [a,b] of y<LINTEL-.1?glazed:[[S,N]]){if(far){box(walls,cap,a,b,y-.03,y+.03,WALL,WALL+.07);continue;}box(walls,bar,a,b,y-.03,y+.03,WALL,WALL+.055);for(const d of trim)box(walls,cap,a,b,y+d-.014,y+d+.014,WALL,WALL+.08);}
  for(let i=1;i<90;i++){const x=M0-BAY/2*i;box(walls,bar,x-.05,x+.05,HEAD,soffit(x)+.05,WALL-.12,WALL+.04);if(i%2===0)box(walls,bar,x-.07,x+.07,9,soffit(x)+.05,BACK-.1,BACK+.1);}
  box(walls,bar,S-.1,N+.1,HEAD-.02,HEAD+.24,WALL-.3,WALL+.14);box(walls,cap,S-.1,N+.1,HEAD-.16,HEAD-.02,WALL-.2,WALL+.1);for(const [a,b] of solid)box(walls,dark,a,b,0,SILL,WALL-.2,WALL+.06);
  // White shelf inside at the head of the wall (2025-07).
  box(walls,ceiling,S+.3,N-.3,HEAD+.02,HEAD+.16,WALL-1.35,WALL-.3);
  // The two ends: glass either side of a field of louvres over metal panels.
  for(const [x,side,a,b,c,d] of [[N,1,-1.66,10.52,-1.66,10.52],[S,-1,-1.7,13.3,1.3,10.3]]){
    for(const [z0,z1] of [[b,WALL],[BACK,a]])side>0?pane(x,z1,x,z0,SILL,HEAD):pane(x,z0,x,z1,SILL,HEAD);
    const xs=x+side*.02,[i0,i1]=side>0?[x-.62,x-.1]:[x+.1,x+.62],[o0,o1]=side>0?[x,x+.09]:[x-.09,x];
    for(const z of [...[1,2,3,4].map(k=>b+3.04*k),...[1,2,3,4,5,6,7].map(k=>a-3.04*k)]){if(z>WALL-.3||z<BACK+.3)continue;box(walls,bar,o0,o1,SILL,HEAD,z-.035,z+.035);box(walls,bar,i0,i1,.05,HEAD,z-.11,z+.11);}
    if(far)for(const y of rows)for(const [z0,z1] of [[b,WALL],[BACK,a]])box(walls,cap,o0,o1,y-.03,y+.03,z0,z1);
    else{const out=(material,y0,y1,z0,z1,d)=>{const near=x+side*(material===cap?.04:0);box(walls,material,Math.min(near,x+side*d),Math.max(near,x+side*d),y0,y1,z0,z1);},step=3.04/2;
      for(const y of rows)for(const [z0,z1] of [[b,WALL],[BACK,a]]){out(bar,y-.03,y+.03,z0,z1,.07);for(const d of trim)out(cap,y+d-.014,y+d+.014,z0,z1,.118);}
      for(let i=1;b+step*i<WALL-.3||a-step*i>BACK+.3;i++)for(const z of [b+step*i,a-step*i]){if(z>WALL-.3||z<BACK+.3)continue;const high=i%2?LINTEL:HEAD;if(i%2)out(bar,SILL,high,z-.03,z+.03,.07);for(const d of trim)out(cap,SILL,high,z+d-.014,z+d+.014,.124);}}
    box(walls,dark,Math.min(xs,x-side*.25),Math.max(xs,x-side*.25),0,HEAD,a,b);
    for(let y=side>0?2.78:.3;y<HEAD-.1;y+=far?.36:.12)for(const [p,q] of y<2.7?[[a,c],[d,b]]:[[a,b]])box(walls,louvre,Math.min(x,x+side*.1),Math.max(x,x+side*.1),y,y+(far?.28:.088),p,q);
    for(let i=0,n=Math.round((d-c)/1.52);i<n;i++){const w=(d-c)/n;box(walls,panel,Math.min(x,x+side*.08),Math.max(x,x+side*.08),.1,2.7,c+w*i+.015,c+w*(i+1)-.015);}
    for(let z=a;z<=b+.01;z+=(b-a)/Math.round((b-a)/3.045))box(walls,bar,side>0?o0:o0-.08,side>0?o1+.08:o1,SILL,HEAD,z-.04,z+.04);
    box(walls,bar,o0-.3,o1+.05,HEAD-.02,HEAD+.24,BACK,WALL);
    const q=back[side>0?1:0];mesh(walls,shade,[q,HEAD,BACK, q,HEAD,WALL, q,soffit(q),WALL, q,HEAD,BACK, q,soffit(q),WALL, q,soffit(q),BACK]);
    box(walls,bar,q-.05,q+.05,9.5,9.6,BACK,WALL);box(walls,dark,Math.min(q,x),Math.max(q,x),HEAD+.1,HEAD+.2,BACK,WALL);
    for(let z=WALL;z>=BACK;z-=3.045)box(walls,bar,q-.05,q+.05,HEAD,soffit(q)+.05,z-.05,z+.05);
  }
  // West side: closed up to the roof of the older station building next to it (8 m), then a parapet panel and glass.
  box(walls,inside,S,N,0,8.1,BACK-.05,BACK+.1);box(walls,cap,S,N,8.1,9,BACK-.1,BACK+.1);

  // ---- Shop boxes, doors and what stands in the hall ----------------------------------------------------------
  // Stainless band over green boards and lit shop windows, in the lengths read off 2021-02, 2022-05 and 2022-11. South of door C2
  // only the first board and the pane beside it are photographed; the rest there repeats the measured lengths.
  const FILM=[[11.7,20.3],[20.75,22.5],[38.8,54.25],[-18.6,-14.95],[-41.6,-34.2],[-61.05,-55.4]];
  for(const [a,b] of BOX)box(fronts,band,a,b,3.3,3.95,WALL,WALL+.5);
  for(const [a,b] of FILM){box(fronts,board,a+.06,b-.06,.12,3.26,WALL+.3,WALL+.42);box(fronts,dark,a,b,0,.1,WALL+.2,WALL+.44);for(const x of [a,b])box(fronts,band,x-.06,x+.06,0,3.3,WALL+.1,WALL+.47);
    // Two dark pull bars at the leaves that open.
    if(!far&&b-a>3)for(const x of b-a>8?[a+1.05,b-1.05]:[a+1.35])for(const d of [-.13,.13])box(fronts,dark,x+d-.045,x+d+.045,.45,2.95,WALL+.425,WALL+.5);}
  box(fronts,dark,36.26,38.74,0,3.3,WALL+.1,WALL+.34);
  if(far)for(const [a,b] of SHOPS){box(fronts,slab,a,b,.1,3.3,WALL+.1,WALL+.2);box(fronts,lamp,a+.3,b-.3,2.5,2.62,WALL+.2,WALL+.24);for(let x=a;x<=b+.01;x+=(b-a)/5)box(fronts,bar,x-.06,x+.06,0,3.3,WALL+.2,WALL+.3);}
  const steelDoor=mat("#cfccc6",.3,.2,{side:T.DoubleSide}),whiteBand=mat("#e9e7e0",.5,0,{side:T.DoubleSide});
  for(const x of DOOR){const R=1.47,z=WALL-.35,seg=far?14:36;
    const ring=(y0,y1,r,material,from=0,to=Math.PI*2)=>{const o=new T.Mesh(new T.CylinderGeometry(r,r,y1-y0,far?seg:Math.ceil(seg*(to-from)/6.28),1,true,from,to-from),material);o.position.set(x,(y0+y1)/2,z);fronts.add(o);};
    // Stainless drum with a white band; two curved panes at the sides and nothing between them: one walks straight in.
    ring(3.05,3.3,R,steelDoor);ring(3.3,3.55,R+.005,whiteBand);ring(3.55,3.8,R,steelDoor);ring(0,3.05,R-.03,green,.85,2.29);ring(0,3.05,R-.03,green,-2.29,-.85);
    for(const y of [3.06,3.79]){const lid=new T.Mesh(new T.CircleGeometry(R,seg).rotateX(y<3.5?Math.PI/2:-Math.PI/2),y<3.5?dark:steelDoor);lid.position.set(x,y,z);fronts.add(lid);}
    for(const s of [-2.29,-.85,.85,2.29]){const px=x+Math.sin(s)*(R-.02),pz=z+Math.cos(s)*(R-.02);box(fronts,steelDoor,px-.05,px+.05,0,3.05,pz-.05,pz+.05);}
    for(const s of [-1,1])box(fronts,bar,x+s*(GAP+.02)-.05,x+s*(GAP+.02)+.05,0,LINTEL,WALL-.1,WALL+.06);
    box(fronts,bar,x-GAP,x+GAP,3.8,LINTEL,WALL-.05,WALL+.03);
    for(const [text,w,h,dx,font] of [["紅磡站",3.65,.38,-.66,"'Noto Serif TC','Songti TC'"],["Hung Hom Station",2.26,.235,.5,"'Helvetica Neue',Arial,'Noto Sans TC'"]])hk.lettering(fronts,text,w,h,x+dx,4.6,WALL+.1,0,"#eef1ee",font).renderOrder=2;}
  // Round red sign on the road face by the north corner, wider than high (last seen 2022-05-20), and a square lamp box standing off
  // the north face (2022-05, 2026-10). Both are bodies with their light; the railway's own mark is left off.
  const red_=mat("#c4161f",.45,0,{emissive:"#e01822",emissiveIntensity:.42}),rimLight=mat("#f3efe6",.5,0,{emissive:"#fff6e8",emissiveIntensity:.5}),boxFace=mat("#b5b08e",.5,0,{emissive:"#ffeec2",emissiveIntensity:.06}),boxDisc=mat("#b3502c",.5,0,{emissive:"#e8452a",emissiveIntensity:.06});
  {const seg=far?24:56,at=(g,m,x,y,z,sx=1,sy=1)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,1);fronts.add(o);return o;},R=1.17,q=.84;
    at(new T.CylinderGeometry(1,1,.3,seg,1,true).rotateX(Math.PI/2),rimLight,70.95,6.35,WALL+.42,R,R*q);at(new T.CircleGeometry(1,seg).rotateY(Math.PI),dark,70.95,6.35,WALL+.27,R,R*q);
    at(new T.RingGeometry(.945,1,seg),rimLight,70.95,6.35,WALL+.57,R,R*q);at(new T.CircleGeometry(.945,seg),red_,70.95,6.35,WALL+.57,R,R*q);
    for(const d of [-.5,.5])box(fronts,bar,70.95+d-.05,70.95+d+.05,6.25,6.45,WALL+.08,WALL+.28);
    const X=N+.5,Y=4.5,Z=22.68,e=.33;box(fronts,bar,X-e,X+e,Y-e,Y+e,Z-.1,Z+.1);box(fronts,bar,N+.1,X-e,Y-.2,Y-.1,Z-.04,Z+.04);box(fronts,bar,N+.1,X-e,Y+.1,Y+.2,Z-.04,Z+.04);
    for(const s of [-1,1]){at(new T.PlaneGeometry(2*e-.07,2*e-.07).rotateY(s>0?0:Math.PI),boxFace,X,Y,Z+s*.104);at(new T.CircleGeometry(1,far?16:36).rotateY(s>0?0:Math.PI),boxDisc,X,Y,Z+s*.13,.235,.2);}}
  if(detail)box(hall,floor,S,N,-.02,.05,BACK,WALL);
  // Upper floor along the west, its edge drawn in two shallow bows, with one oval opening; the two long dark red boxes with
  // ticket machines stand behind the shop fronts. What is smaller is in close/hall.js.
  const DECK=3.95,bow=[[-74.5,1.7],[-67,1.7],[-61,2.1],[-55,2.5],[-47,2.7],[-40,2.3],[-30,1.6],[-15,1.15],[0,1],[15,1.15],[28,1.7],[36,2.3],[42,2.4],[48,1.9],[53,1.3],[58,1.1],[63.5,1.1]];
  const rim=x=>{let i=0;while(i<bow.length-2&&x>bow[i+1][0])i++;const [a,b]=[bow[i],bow[i+1]],t=Math.min(1,Math.max(0,(x-a[0])/(b[0]-a[0]))),q=t*t*(3-2*t);return a[1]+(b[1]-a[1])*q;};
  const OVAL={x:.15,z:-9.5,a:7.4,b:4.9},deckShape=()=>{const o=new T.Shape(),xs=steps(-74.5,63.5,far?6:1.5);o.moveTo(-74.5,-(BACK+.1));o.lineTo(63.5,-(BACK+.1));for(const x of [...xs].reverse())o.lineTo(x,-rim(x));o.closePath();
    const hole=new T.Path();hole.absellipse(OVAL.x,-OVAL.z,OVAL.a,OVAL.b,0,Math.PI*2);o.holes.push(hole);return new T.ShapeGeometry(o,far?8:24).rotateX(-Math.PI/2);};
  const fascia=mat("#d9dad6",.6,0,{side:T.DoubleSide}),maroon=mat("#701c26",.5,.05,{side:T.DoubleSide});
  for(const [y,m] of [[DECK,floor],[2.95,fascia]]){const o=new T.Mesh(deckShape(),m);o.position.y=y;if(y<3)m.side=T.DoubleSide;hall.add(o);}
  {const xs=steps(-74.5,63.5,far?4:.9),edge_=(y,d)=>xs.map(x=>[x,y,rim(x)-d]);ruled(hall,fascia,edge_(DECK,0),edge_(3.5,0));{const lip=[[3.5,.02],[3.2,.07],[2.85,.24],[2.6,.5],[2.56,.7],[2.95,1.05]];for(let i=far?4:0;i<5;i++)ruled(hall,fascia,far?edge_(...lip[0]):edge_(...lip[i]),edge_(...lip[i+1]));}}
  for(const [a,b] of BOX){box(hall,maroon,a,b,0,3.95,17.6,WALL-.7);box(hall,slab,a-.1,b+.1,3.95,4.05,17.5,WALL-.65);}
  // Paving under the roof, only in the viewer: on the map the podium belongs to the area around it.
  if(!detail){const g=group("x");g.name="studio_only_road_extension";const paving=mat("#8b5f56",.95),ring=new T.Shape([[-83,-27],[89,-27],[89,35],[-83,35]].map(([x,z])=>new T.Vector2(x,-z))),inner=new T.Path([[S,BACK],[S,WALL],[N,WALL],[N,BACK]].map(([x,z])=>new T.Vector2(x,-z)));ring.holes.push(inner);
    const o=new T.Mesh(new T.ShapeGeometry(ring).rotateX(-Math.PI/2),paving);hk.masonry(paving,.2,.1,1);o.position.y=-.02;for(const [a,b,c,d] of [[S,N,WALL-.2,WALL-.02],[S,N,BACK-.04,BACK+.1],[N-.24,N-.01,BACK,WALL],[S+.01,S+.24,BACK,WALL]])box(g,dark,a,b,-.1,.045,c,d);o.receiveShadow=true;g.add(o);}
  if(far)box(hall,lamp,S+7,62,2.9,2.94,-4,-3.6);
  else window.buildHungHomHall({T,hk,clad,root,far,detail,hall,roof,walls,fronts,mat,box,mesh,ruled,steps,troughs,L,S,N,WALL,BACK,DECK,BOX,DOOR,OVAL,INNER,RIBS,PANE,skyTop,soffit,rim,
    FILM,SHOPS,red_,rimLight,boxFace,boxDisc,shade,M:{floor,post,bar,cap,band,dark,lamp,green,steelDoor,whiteBand,fascia,maroon,slab,ceiling,lining,edge,rib,sheet,louvre,panel,board,skylight,daylight,clear,inside}});
  flush();

  root.userData.detailViews={
    corner:{target:[66,6,18],theta:.95,phi:1.5,distance:62,fieldOfView:52},
    along:{target:[30,7,24],theta:.62,phi:1.36,distance:95,fieldOfView:46},
    door:{target:[62.8,3.4,24],theta:.25,phi:1.53,distance:15,fieldOfView:55},
    hall:{target:[36,3.2,8.5],theta:1.72,phi:1.6,distance:21,fieldOfView:72},
    upper:{target:[-40,4,6.5],theta:-1.86,phi:1.53,distance:34,fieldOfView:66},
    soffit:{target:[70,10,27],theta:1.15,phi:1.72,distance:19,fieldOfView:62},
    end:{target:[76,6,0],theta:1.571,phi:1.5,distance:62,fieldOfView:50},
    south:{target:[-74,6,10],theta:-.75,phi:1.42,distance:58,fieldOfView:50},
    west:{target:[0,11,-23],theta:3.3,phi:1.2,distance:120,fieldOfView:50},
    roof:{target:[3,11,3],theta:.5,phi:.5,span:70,frameWidth:185},
    night:{target:[62,5.8,18],theta:.78,phi:1.52,distance:40,fieldOfView:55,exposure:1.75,lightScale:[.12,.1,.14]}
  };
  hk.finish();
  return root;
};
