// Admiralty Centre · 18 Harcourt Road, Admiralty
//
// Metres; y = 0 is the pavement (5.7 m above datum). -Z is Harcourt Road and Tamar, +Z Drake Street, +X Rodney
// Street, -X Far East Finance Centre. Plan and roof heights: building records 3505215628 (Tower I), 3509915604
// (Tower II) and 3506215608 (podium). Storeys, bays and stone courses were counted and measured on photographs of
// 2006 to 2025, two of them with solved cameras: studio/landmarks/admiralty-centre.md.
window.buildAdmiraltyCentre=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="admiralty-centre_"+name;root.add(g);return g;};
  const tower=group("towers"),podium=group("podium"),shops=group("street"),bridges=group("bridges"),roof=group("roof");
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});

  const K={S:3.43,glass:18.29,first:.35,cap:15.7,roof:15.05,foot:4.68,canopy:[4.02,4.5],deck:7,out:far?-.03:-.05};
  const TOWERS=[
    {id:"I",x0:-49.8,x1:-6.35,z0:-16,z1:27.6,cx:1.6,cz:1.6,n:40,storeys:28,crest:122.3,top:125.7,plant:14},
    {id:"II",x0:33.65,x1:63.88,z0:-24.23,z1:5.43,cx:2.05,cz:1.7,n:28,storeys:22,crest:101.7,top:101.7,plant:-1}];
  // The podium's outline, clockwise from the north-west corner; walls look to the left of the way they run.
  const ring=[[-56.5,-16],[-6.4,-16],[-6.4,-15.2],[.5,-15.2],[.5,-16],[18.2,-16],[18.2,-15.2],[23.9,-15.2],[23.9,-21.1],[33.6,-21.1],[33.6,-24.23],[40.4,-24.23],[40.4,-26.3],[57.45,-26.3],[57.45,-24.23],[63.87,-24.23],
    [63.87,-18.4],[65,-18.4],[65,-.9],[63.7,-.9],[63.7,5.45],[57.35,5.45],[57.35,8.95],[48.9,8.95],[48.9,12.4],[40.97,12.4],[40.97,16.3],[32.8,16.3],[32.8,20.2],[24.7,20.2],[24.7,23.85],[16.05,23.85],[16.05,27.8],
    [-1.1,27.8],[-1.1,22.8],[-6.3,22.8],[-6.3,27.6],[-48.4,27.6],[-48.4,28.4],[-59.55,28.4],[-59.55,18.4],[-50.3,18.4],[-50.3,13.4],[-56.5,13.4]];
  const SLOT_W=2,SLOT_E=6,SLOT_S=34,NORTH=4,EAST=17,SOUTH=32,BOARD=12;

  // ---- one mesh per material: polygons are gathered here and built at the end. uv: metres along the first edge, or given.
  const sheets=new Map();
  function face(parent,material,points,uvs){
    const key=parent.name+material.uuid;
    if(!sheets.has(key))sheets.set(key,{parent,material,p:[],uv:[]});
    const s=sheets.get(key),[a,b]=points,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){const q=points[n];s.p.push(...q);if(uvs)s.uv.push(...uvs[n]);else s.uv.push(((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]);}
  }
  function block(parent,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,...q)=>skip.includes(k)||face(parent,m,q);
    f("f",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("b",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }
  // A wall from p to q seen from outside: `at(s,y,d)` is s metres along it, d metres out of its line.
  function wall(p,q){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[u[1],-u[0]];
    const at=(s,y,d=0)=>[p[0]+u[0]*s+n[0]*d,y,p[1]+u[1]*s+n[1]*d];
    return {p,q,L,u,n,at,side:Math.abs(n[1])>Math.abs(n[0])*.9?(n[1]>0?"S":"N"):(n[0]>0?"E":"W"),
      pane:(g,m,s0,s1,y0,y1,d=0,uvs)=>face(g,m,[at(s1,y0,d),at(s0,y0,d),at(s0,y1,d),at(s1,y1,d)],uvs),
      // a bar standing on the wall between d0 and d1; ends: also its two ends, lids: also top and bottom
      bar(g,m,s0,s1,y0,y1,d0,d1,ends=true,lids=true){
        this.pane(g,m,s0,s1,y0,y1,d1);
        if(ends){face(g,m,[at(s0,y0,d1),at(s0,y0,d0),at(s0,y1,d0),at(s0,y1,d1)]);face(g,m,[at(s1,y0,d0),at(s1,y0,d1),at(s1,y1,d1),at(s1,y1,d0)]);}
        if(lids){face(g,m,[at(s1,y1,d1),at(s0,y1,d1),at(s0,y1,d0),at(s1,y1,d0)]);face(g,m,[at(s0,y0,d1),at(s1,y0,d1),at(s1,y0,d0),at(s0,y0,d0)]);}
      },
      // the four cheeks of an opening, from `from` back to d
      jamb(g,m,s0,s1,y0,y1,d,sill=true,from=0){
        const q=(a,b,h0,h1)=>face(g,m,[at(a,h0,d),at(b,h1,d),at(b,h1,from),at(a,h0,from)]);
        q(s1,s0,y1,y1);if(sill)q(s0,s1,y0,y0);q(s0,s0,y1,y0);q(s1,s1,y0,y1);
      }};
  }
  // A square bar from a to b.
  function beam(g,m,a,b,w){
    const A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).setLength(w/2),y=new T.Vector3().crossVectors(d,x).setLength(w/2);
    const c=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>A.clone().addScaledVector(x,i).addScaledVector(y,j));
    for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4];face(g,m,[p,q,q.clone().add(d),p.clone().add(d)].map(v=>v.toArray()));}
  }
  const flat=(g,m,pts,y,up=true)=>{for(const t of T.ShapeUtils.triangulateShape(pts.map(([x,z])=>new T.Vector2(x,-z)),[]))face(g,m,(up?t:[...t].reverse()).map(i=>[pts[i][0],y,pts[i][1]]));};

  // ---- materials
  // What each side looks at: how far the opposite buildings are and how high (building records, map).
  const faces={I:{N:{across:150},S:{across:75},E:{across:44},W:{across:48}},II:{N:{across:120},S:{across:62},E:{across:120},W:{across:42}}};
  const clad=window.HK_PROPS.cladding({hk,across:60,roofs:90,seed:"admiralty-centre"});
  const rooms=far?null:window.HK_PROPS.rooms({hk,seed:"admiralty-centre"});
  const mirror={sky:"#8aa09f",up:"#62807f",town:"#1a2726",mirror:.88,joint:far?90:0,line:"#23292a",tilt:.2,bow:.3};
  const glass={},louvre={};
  // A layer of this building's own over what the shared cladding draws; the cladding's helpers (cHash, cWave, cPane) are at hand.
  const over=(m,key,body,own={})=>{
    const base=m.onBeforeCompile,name=m.customProgramCacheKey();m.customProgramCacheKey=()=>name+"|admiralty-centre-"+key;
    m.onBeforeCompile=(s,r)=>{base.call(m,s,r);Object.assign(s.uniforms,own);
      s.fragmentShader=Object.entries(own).map(([k,u])=>`uniform vec4 ${k}[${u.value.length}];\n`).join("")+s.fragmentShader.replace("#include <opaque_fragment>",`{vec3 oe=cAtlas?cEye:cameraPosition,on=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz),ov=normalize((hkLocal*vec4(isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):hkWorld-oe,0.)).xyz);
        vec3 ot=abs(on.y)>.8?vec3(1.,0.,0.):normalize(vec3(on.z,0.,-on.x)),ou=abs(on.y)>.8?vec3(0.,0.,1.):vec3(0.,1.,0.);vec2 op=vec2(dot(hkPos,ot),dot(hkPos,ou));float od=isOrthographic?1e4:max(.2,distance(hkWorld,oe));vec2 ow=max(fwidth(op),vec2(2e-4));${body}}\n#include <opaque_fragment>`);};
    return m;};
  // What the towers mirror: the real neighbours as plain blocks, farthest first, from the building records [x0,x1,z0,z1,foot,top,colour].
  // Their colours are what the dark glass gives back of them, read off photographs of 2006 to 2025: deep green to near black.
  const TOWN=[[255,320,-150,-88,0,185,"#3b4a4c"],[234,281,-67,-18,0,124,"#3f4e50"],[65,120,-260,-205,0,125,"#2a3838"],[-61,34,-290,-182,0,62,"#435250"],[-31,26,167,242,0,204,"#38484a"],[78,116,-202,-144,0,71,"#37453f"],
    [90,157,103,160,0,159,"#364648"],[-184,-141,69,113,0,168,"#1f343c"],[-134,-92,74,118,0,182,"#1f343c"],[-134,-92,-178,-85,0,121,"#1e3a41"],[-38,5,-178,-85,0,121,"#1e3a41"],[-92,-38,-178,-85,78,121,"#132326"],
    [-156,-123,-12,15,0,166,"#4a4334"],[38,81,44,87,0,135,"#1f3236"],[-49.8,-6.35,-16,27.6,0,122,"#111f20"],[33.65,63.88,-24.23,5.43,0,101.7,"#111f20"]];
  const town={
    oG:{value:[(l=>new T.Vector4(l.x,l.y,l.z,0))(clad.light("#2f3d3b"))]},
    oA:{value:TOWN.map(b=>new T.Vector4(b[0],b[4],b[2],0))},oB:{value:TOWN.map(b=>new T.Vector4(b[1],b[5],b[3],0))},
    oC:{value:TOWN.map(b=>{const l=clad.light(b[6]);return new T.Vector4(l.x,l.y,l.z,0);})}};
  const NEIGHBOURS=`
    vec2 bp=op-cPane.zw,id=floor(bp/cPane.xy),at=fract(bp/cPane.xy)-.5;float still=1.-smoothstep(.05,.3,max(ow.x/cPane.x,ow.y/cPane.y));vec4 h=vec4(cHash(id+3.3),cHash(id+17.7),cHash(id+29.1),cHash(id+53.9));
    vec2 lean=((h.xy-.5)*vec2(.026,.018)+at*(h.zw-.35)*vec2(.026,.018)+(vec2(cWave(bp*vec2(1.1,.8)+h.x*30.),cWave(bp*vec2(.9,1.2)+h.y*30.))-.5)*.012)*still;
    vec3 r=normalize(reflect(ov,normalize(on+ot*lean.x+ou*lean.y))),s=mix(vec3(1e-4),r,step(1e-4,abs(r))),p=hkPos+on*.4,c=outgoingLight;
    // looking down: streets, trees and low roofs, dull and greenish, never black
    float down=smoothstep(.0,.22,-r.y);vec2 g=(p-r*(p.y/min(r.y,-.02))).xz;
    c=mix(c,oG[0].xyz*cDay*(.55+.55*cWave(g*.035)+.4*cWave(g*.13+7.)),down*.95);
    for(int i=0;i<${TOWN.length};i++){
      vec3 a=(oA[i].xyz-p)/s,b=(oB[i].xyz-p)/s,lo=min(a,b),hi=max(a,b);float n=max(lo.x,max(lo.y,lo.z)),f=min(hi.x,min(hi.y,hi.z));
      if(n>.5&&f>n){vec3 q=p+s*n;float w=max(ow.x,ow.y)*(1.+n/od),fine=1.-smoothstep(.5,2.2,w),cover=smoothstep(0.,3.+.05*n,f-n);
        float across=lo.x>lo.z?q.z:q.x,grid=smoothstep(.22,.34,abs(fract(q.y/3.7)-.5))*.55+smoothstep(.36,.46,abs(fract(across/3.1)-.5))*.35;
        vec3 wall=oC[i].xyz*(lo.y>max(lo.x,lo.z)?1.25:lo.x>lo.z?.78:1.05)*(1.+(grid-.32)*.45*fine)*(.86+.28*cWave(vec2(across,q.y)*vec2(.05,.03)+float(i)));
        wall=mix(vec3(dot(wall,vec3(.25,.6,.15))),wall,1.)*.74;c=mix(c,mix(wall*cDay,cSky*cDay,min(.10,.01+n*.0003)),cover*.93);}
    }
    c=max(mix(vec3(dot(c,vec3(.25,.6,.15))),c,1.02),vec3(0.));outgoingLight=mix(outgoingLight,c,.92);`;
  // Granite: crystals of several sizes, each fading out before it is finer than a pixel. `mid` and `wide` weigh the coarser two.
  const grit=(a,b=0,z=1,wide=.08,mid=wide>.1?.6:.32)=>`{vec3 gn=abs(cross(dFdx(hkPos),dFdy(hkPos)));op=(gn.y>max(gn.x,gn.z)?hkPos.xz:gn.x>gn.z?hkPos.zy:hkPos.xy)*${z.toFixed(2)};ow=max(fwidth(op),vec2(2e-4));}vec2 k=vec2(0.);for(int i=0;i<4;i++){float z=i==0?.012:i==1?.03:i==2?.075:.17;vec2 e=1.-smoothstep(vec2(.35),vec2(1.1),ow/z);vec2 o=mat2(.8,.6,-.6,.8)*op/z*(i<1?1.:.7)+float(i)*7.3;k.x+=(i<1?cHash(floor(op/z))-.5:1.5*(cWave(o)-.5))*e.x*e.y*(i==3?${wide.toFixed(2)}:i==2?${mid.toFixed(2)}:1.);k.y=max(k.y,i<3?smoothstep(.70,.80,cWave(o*1.3+91.))*e.x*e.y:0.);}outgoingLight*=1.+${a.toFixed(3)}*k.x;outgoingLight*=mix(vec3(1.),vec3(1.7,1.42,1.16),k.y*${b.toFixed(3)});`;
  // Polished floors and stone in the hall give back the lit ceiling and its rows of lamps.
  const polish=(k,tone="1.,.78,.50")=>`vec3 r=reflect(ov,normalize(on+(vec3(cHash(floor(op/.8)),.5,cHash(floor(op/.8)+9.))-.5)*.006));float fr=${k.toFixed(3)}*(.25+.75*pow(1.-min(1.,abs(dot(on,ov))),2.5));
    if(r.y>.02){float t=(4.02-hkPos.y)/r.y;vec2 q=hkPos.xz+r.xz*t,g=abs(fract((q+vec2(4.6,4.4))/vec2(2.4,2.6)+.5)-.5)*vec2(2.4,2.6);float lamp=exp(-dot(g,g)*1.5);outgoingLight+=vec3(${tone})*fr*cDay*(.24+.36*lamp)*exp(-t*.03);}else outgoingLight+=vec3(${tone})*fr*cDay*.05;`;
  for(const t of TOWERS)for(const s of ["N","S","E","W","C"]){
    const ns=s==="N"||s==="S",c=ns?t.cx:t.cz,L=ns?t.x1-t.x0-2*t.cx:t.z1-t.z0-2*t.cz,at=[(ns?t.x0:t.z0)+c,K.glass+K.first*K.S];
    const m=glass[t.id+s]=std("#0f2429",.1,.3);
    if(rooms)rooms(m,"office",{lit:.16,depth:7,fill:.3,cell:[t.id==="I"?5:4.7,K.S],mirror:.3,wall:[.24,.26,.25],floor:[.12,.13,.13]});
    clad.glass(m,{...mirror,...(faces[t.id][s]??{across:90}),roofs:6,pane:[s==="C"?t.cx/2:L/t.n,K.S],at:s==="C"?[t.x0,at[1]]:at,...(s==="C"?{joint:0}:{})});
    over(m,"town"+TOWN.length,NEIGHBOURS,town);
  }
  for(const s of "NSEW")louvre[s]=clad.metal(std("#33271f",.65,.2),{sky:"#51433a",town:"#2a211c",...faces.I[s],matte:.6,ribs:{pitch:120,width:66,depth:60,run:"across",behind:.16},vary:.06});
  const stone=(color,more={})=>clad.tile(std(color,.62),{color,grout:"#645e5a",size:[1040,1000],joint:far?14:11,uv:true,vary:far?.04:.075,gloss:.06,...(far?{}:{relief:4}),...more});
  const M={
    beige:stone("#a49e99"),blue:stone("#999fa6"),red:stone("#7a4f5b",{grout:"#472e35"}),grey:stone("#787674",{grout:"#575559"}),
    crown:clad.metal(std("#1e1a19",.55,.25),{sky:"#2d2826",town:"#1a1716",across:90,roofs:60,matte:.65,vary:.08,panel:[1.006,2.25],at:[-48.2,115.53],joint:far?40:0,line:"#1d1a19"}),
    line:std("#1f2324",.55,.3),recess:std("#0e1011",.9),brown:std("#73665c",.75,.05),pillar:std("#7b6e63",.7,.05),
    granite:clad.tile(std("#62524a",.35),{color:"#62524a",grout:"#372e29",size:[900,600],joint:6,vary:.12,gloss:.4}),
    cream:std("#cfc9b8",.7),soffit:std("#a59b8c",.8,0,{emissive:"#a59b8c",emissiveIntensity:.1}),deck:clad.tile(std("#8a7363",.92),{color:"#8a7363",grout:"#66544a",size:[1200,1200],joint:16,vary:.1,gloss:.03}),flat:std("#a5a199",.95),well:std("#6b6963",.95),plant:std("#a0968a",.9),grille:clad.metal(std("#2b2a29",.6,.2),{sky:"#4b4a48",town:"#262524",across:30,roofs:20,matte:.6,ribs:{pitch:100,width:52,depth:46,run:"across",behind:.12}}),
    steelblue:std("#6a7a82",.65,.15,{emissive:"#6a7a82",emissiveIntensity:.07}),roofing:std("#565b5d",.75,.1,{emissive:"#565b5d",emissiveIntensity:.12}),concrete:std("#a9a69d",.9),rail:std("#dfe1de",.45,.2),steel:std("#b3b0a8",.4,.3),black:std("#17191a",.4,.4),
    clear:std("#1b2427",.1,.1),hallglass:std("#2a2622",.1,.1),cafe:std("#2a2119",.1,.1),film:std("#4a4d4a",.5,.05)
  };
  for(const m of [M.beige,M.blue,M.red,M.grey])over(m,"grit",grit(.5,0,2.4,0,.1));over(M.granite,"grit-dark",grit(.42,.10));
  M.cool=std("#23282a",.1,.1);for(const k of ["office_","warm_","dim_"])M[k]=std("#23282a",.1,.1);
  if(rooms){
    rooms(M.cool,"shop",{lit:1,cell:[3.6,3.6],depth:8,shelves:.35,fill:.9,mirror:.2,wall:[.50,.55,.54],floor:[.34,.34,.32]});
    // shops differ: a counter under white light, a warm eating place, one already dark
    rooms(M.office_,"office",{lit:1,cell:[5.8,3.6],depth:5,fill:.7,mirror:.16,wall:[.62,.64,.62],floor:[.30,.31,.32]});
    rooms(M.warm_,"shop",{lit:1,cell:[6.4,3.6],depth:5,shelves:0,fill:.95,mirror:.14,wall:[.62,.40,.12],floor:[.24,.16,.10]});
    rooms(M.dim_,"shop",{lit:.15,cell:[6.4,3.6],depth:9,shelves:0,fill:.5,mirror:.24,wall:[.20,.19,.18],floor:[.12,.11,.10]});
    rooms(M.clear,"office",{lit:.35,cell:[3.4,3.2],depth:5,mirror:.3,wall:[.40,.37,.31],floor:[.2,.18,.15]});
    rooms(M.cafe,"shop",{lit:1,cell:[5.4,3.6],depth:7,shelves:0,fill:.8,mirror:.2,wall:[.42,.24,.12],floor:[.22,.13,.08]});
    rooms(M.hallglass,"shop",{lit:1,cell:[4.2,3.6],depth:6,shelves:.62,fill:.6,mirror:.2,wall:[.46,.33,.20],floor:[.30,.22,.14]});
  }
  clad.glass(M.clear,{sky:"#a6b6bb",up:"#7f949c",town:"#333b3c",mirror:.42,pane:[1.3,3],at:[0,K.roof],joint:far?60:0,line:"#2a2a28",tilt:.14,bow:.2,across:40,roofs:40});
  clad.glass(M.cafe,{sky:"#4d5654",up:"#434c4e",town:"#1c1815",mirror:.14,pane:[2.1,3.2],at:[0,0],joint:0,line:"#33302c",tilt:.12,bow:.15,across:24,roofs:26});
  for(const m of [M.office_,M.warm_,M.dim_])clad.glass(m,{sky:"#4d5654",up:"#434c4e",town:"#1c1815",mirror:.15,pane:[1.8,3.2],at:[0,0],joint:0,line:"#33302c",tilt:.12,bow:.15,across:24,roofs:26});
  clad.glass(M.cool,{sky:"#4d5654",up:"#434c4e",town:"#1c1815",mirror:.16,pane:[1.8,3.2],at:[0,0],joint:0,line:"#33302c",tilt:.12,bow:.15,across:24,roofs:26});
  clad.glass(M.film,{sky:"#8a9492",up:"#6f7a7c",town:"#2b2a27",mirror:.5,pane:[1.5,3.2],at:[0,0],joint:0,line:"#33302c",tilt:.2,bow:.25,across:24,roofs:26});
  clad.glass(M.hallglass,{sky:"#4d5654",up:"#434c4e",town:"#1c1815",mirror:.12,pane:[2.1,3.2],at:[0,0],joint:far?60:0,line:"#33302c",tilt:.12,bow:.15,across:24,roofs:26});

  // ---- the two towers
  for(const t of TOWERS){
    const {x0,x1,z0,z1,cx,cz}=t,o=K.out,pts=[[x0+cx,z0],[x1-cx,z0],[x1,z0+cz],[x1,z1-cz],[x1-cx,z1],[x0+cx,z1],[x0,z1-cz],[x0,z0+cz]];
    t.pts=pts;t.b0=K.glass+K.first*K.S;t.head=t.b0+t.storeys*K.S;t.band=j=>t.b0+j*K.S;
    t.walls=pts.map((p,i)=>{const w=wall(p,pts[(i+1)%8]);w.cut=i%2===1;w.bays=w.cut?2:t.n;w.bay=w.L/w.bays;w.glass=glass[t.id+(w.cut?"C":w.side)];return w;});
    for(const w of t.walls){
      const y=t.plant<0?null:t.band(t.plant),hi=y?y+.63*K.S:0;
      if(far)for(const [a,b] of y?[[K.glass,y],[hi,t.head]]:[[K.glass,t.head]])w.pane(tower,w.glass,0,w.L,a,b,o);
      else for(let j=-1;j<t.storeys;j++)w.pane(tower,w.glass,0,w.L,j<0?K.glass:j===t.plant?hi:t.band(j)+.09,t.band(j+1)-.09,o);   // cut at the storey joints
      if(y)w.pane(tower,louvre[w.side],0,w.L,y,hi,far?o:o-.05);
      if(far)for(let j=0;j<=t.storeys;j++)w.pane(tower,M.line,0,w.L,t.band(j)-.13,t.band(j)+.13,.02);
      w.pane(tower,M.crown,0,w.L,t.head,t.crest,o);
      w.pane(roof,M.crown,w.L,0,t.crest-2.3,t.crest,-.4);w.pane(roof,M.crown,0,w.L,t.crest,t.crest,0);
      face(roof,M.crown,[w.at(w.L,t.crest,0),w.at(0,t.crest,0),w.at(0,t.crest,-.4),w.at(w.L,t.crest,-.4)]);
    }
    flat(tower,M.recess,pts,K.glass,false);flat(roof,M.well,pts,t.crest-2.3);
    // The storey set back under the glass: brown piers and walls, dark windows between them.
    const i=1.65,r=[[x0+i,z0+i],[x1-i,z0+i],[x1-i,z1-i],[x0+i,z1-i]];
    t.neck=r.map((p,n)=>wall(p,r[(n+1)%4]));
    for(const w of t.neck)for(const [a,b,k] of [[0,.174,1],[.174,.216,2],[.216,.273,0],[.273,.315,2],[.315,.675,3],[.675,.718,2],[.718,.775,0],[.775,.822,2],[.822,1,1]]){
      const s0=a*w.L,s1=b*w.L;
      if(k===1)w.pane(tower,M.brown,s0,s1,K.roof,K.glass);
      else if(k===2)w.bar(tower,M.pillar,s0,s1,K.roof,K.glass,-.4,.55,true,false);
      else{const d=k===3?-.4:-.35;w.pane(tower,k===3?M.clear:M.grille,s0,s1,K.roof+.5,K.glass-.35,d);w.pane(tower,M.brown,s0,s1,K.roof,K.roof+.5,d);w.pane(tower,M.brown,s0,s1,K.glass-.35,K.glass,d);}
    }
  }

  // ---- podium: courses of stone from the cap down (measured on 1.21.2020 and 5.5.2025 photographs)
  const COURSES=[[15.18,"beige"],[14.93,"red"],[14.7,"beige"],[13.62,"red"],[13.42,"beige"],[13.17,"red"],[12.82,"beige"],[12.02,"blue"],[11.2,"beige"],[10.75,"beige"],[9.9,"blue"],[9.1,"beige"],[8.68,"beige"],[7.85,"blue"],[7.05,"beige"],[6.6,"beige"],[5.85,"blue"],[5.05,"blue"],[K.foot,"beige"]];
  const walls=ring.map((p,i)=>Object.assign(wall(p,ring[(i+1)%ring.length]),{i}));
  // Doors where the footbridges come in: [wall, centre along the wall, width]; the Tamar bridge enters through the glass slot.
  const DOORS=[{i:22,s:4.25,w:3.2},{i:28,s:6.1,w:3.2},{i:36,s:2.7,w:3.4}].map(d=>({...d,s0:d.s-d.w/2,s1:d.s+d.w/2,y0:K.deck,y1:K.deck+2.7}));
  const EMBLEM={s0:5*17.6/17,s1:12*17.6/17,y0:6.6,y1:12.82};
  function clothe(w){
    const holes=DOORS.filter(d=>d.i===w.i).map(d=>[d.s0,d.s1,d.y0,d.y1]);
    if([NORTH,EAST,SOUTH].includes(w.i)){const e=EMBLEM,m=w.L/2,h=(e.s1-e.s0)/2;w.emblem=[m-h,m+h,e.y0,e.y1];holes.push(w.emblem);}
    const n=Math.max(1,Math.round(w.L/1.04)),U=s=>s/w.L*n*1.04;let top=K.cap;
    COURSES.forEach(([low,name],row)=>{
      const kind=w.i===NORTH&&row===3?"grey":name,cuts=[...new Set([top,low,...holes.flatMap(h=>[h[2],h[3]]).filter(y=>y<top&&y>low)])].sort((a,b)=>b-a);
      const V=y=>40-row-(top-y)/(top-low);
      for(let c=0;c<cuts.length-1;c++){
        const y1=cuts[c],y0=cuts[c+1],gone=holes.filter(h=>h[2]<=y0+1e-6&&h[3]>=y1-1e-6).sort((a,b)=>a[0]-b[0]);let s=0;
        for(const [a,b] of [...gone,[w.L,w.L]]){if(a>s+1e-6)w.pane(podium,M[kind],s,a,y0,y1,0,[[U(a),V(y0)],[U(s),V(y0)],[U(s),V(y1)],[U(a),V(y1)]]);s=b;}
      }
      top=low;
    });
    w.pane(podium,M.recess,0,w.L,K.canopy[1]-.1,K.foot,-.12);face(podium,M.beige,[w.at(0,K.foot,0),w.at(w.L,K.foot,0),w.at(w.L,K.foot,-.12),w.at(0,K.foot,-.12)]);
  }
  for(const w of walls)if(![SLOT_W,SLOT_E,SLOT_S].includes(w.i))clothe(w);
  // The emblem: an arch and a ring of beige stone round a dark disc, a square and a red lozenge, inlaid flush in grey.
  const emblem=north=>hk.canvas(1024,874,(c,W,H)=>{
    const p=W/(EMBLEM.s1-EMBLEM.s0),X=m=>W/2+m*p,Y=y=>(EMBLEM.y1-y)*p,r=hk.rng(7),cy=north?9.55:9.7,bone="#a39d98",dark="#787674",deep="#636260",seam="#6d6865";
    const slab=(x0,x1,y0,y1,col,joint)=>{for(let x=x0;x<x1-1e-6;x+=1.035)for(const [a,b] of [[y0,y1]]){const e=Math.min(x1,x+1.035);c.fillStyle=col;c.fillRect(X(x),Y(b),(e-x)*p+1,(b-a)*p+1);c.fillStyle=r()<.5?`rgba(0,0,0,${.07*r()})`:`rgba(255,255,255,${.07*r()})`;c.fillRect(X(x),Y(b),(e-x)*p+1,(b-a)*p+1);c.strokeStyle=joint;c.lineWidth=1.4;c.strokeRect(X(x),Y(b),(e-x)*p,(b-a)*p);}};
    const w=(EMBLEM.s1-EMBLEM.s0)/2,rows=[[12.82,12.02,north?"#959ca4":dark],[12.02,11.2,dark],[11.2,10.75,bone],[10.75,9.9,dark],[9.9,9.1,dark],[9.1,8.68,bone],[8.68,7.85,dark],[7.85,7.05,dark],[7.05,6.6,bone]];
    for(const [a,b,col] of rows)slab(-w,w,b,a,col,"#5b595d");
    // next to the arch the beige courses give way to grey
    for(const [a,b] of [[11.2,10.75],[9.1,8.68]])slab(-3.05,3.05,b,a,dark,"#5b595d");
    const R=2.45,arch=(rad,foot)=>{c.beginPath();c.arc(X(0),Y(cy),rad*p,Math.PI,0);c.lineTo(X(rad),Y(foot));c.lineTo(X(-rad),Y(foot));c.closePath();};
    arch(R,6.75);c.fillStyle=bone;c.fill();c.strokeStyle=seam;c.lineWidth=2;c.stroke();
    c.save();arch(R,6.75);c.clip();c.strokeStyle=seam;c.lineWidth=1.6;for(let a=-10;a<=190;a+=22.5){if(Math.abs(a-90)<3||a<8||a>172)continue;const t=-a*Math.PI/180;c.beginPath();c.moveTo(X(0)+1.67*p*Math.cos(t),Y(cy)+1.67*p*Math.sin(t));c.lineTo(X(0)+R*p*Math.cos(t),Y(cy)+R*p*Math.sin(t));c.stroke();}
    for(const x of [-1.6,-.8,.8,1.6]){c.beginPath();c.moveTo(X(x),Y(cy-1.7));c.lineTo(X(x),Y(6.75));c.stroke();}c.restore();
    c.fillStyle=deep;for(const [x,y,a,b] of [[0,cy+R-.39,.17,.8],[-R+.39,cy,.8,.17],[R-.39,cy,.8,.17],[0,cy-2.05,.17,.8],[0,7.45,2*R,.11]])c.fillRect(X(x-a/2),Y(y+b/2),a*p,b*p);
    c.beginPath();c.arc(X(0),Y(cy),1.67*p,0,7);c.fillStyle=deep;c.fill();
    c.fillStyle="#aaa49f";c.fillRect(X(-1.2),Y(cy+1.2),2.4*p,2.4*p);c.strokeStyle=seam;c.strokeRect(X(-1.2),Y(cy+1.2),2.4*p,2.4*p);
    c.beginPath();for(const [x,y] of [[0,1.2],[1.2,0],[0,-1.2],[-1.2,0]])c.lineTo(X(x),Y(cy+y));c.closePath();c.fillStyle="#6f4852";c.fill();
  });
  for(const [i,m] of [[NORTH,emblem(true)],[EAST,emblem(false)]]){
    M["emblem"+i]=std("#fff",.6,0,{map:m});
    for(const w of i===NORTH?[walls[i]]:[walls[EAST],walls[SOUTH]]){const [a,b,y0,y1]=w.emblem;w.pane(podium,M["emblem"+i],a,b,y0,y1,0,[[0,0],[1,0],[1,1],[0,1]]);}
  }
  // cap, parapet and roof
  flat(roof,M.deck,ring,K.roof);
  for(const w of walls){w.pane(podium,M.beige,w.L,0,K.roof,K.cap,-.35);face(podium,M.beige,[w.at(w.L,K.cap,0),w.at(0,K.cap,0),w.at(0,K.cap,-.35),w.at(w.L,K.cap,-.35)]);}
  // glass slots
  for(const i of [SLOT_W,SLOT_E,SLOT_S]){
    const w=walls[i];
    if(far)w.pane(podium,M.clear,0,w.L,K.canopy[1],15.05,-.05);
    w.pane(podium,M.grey,0,w.L,15.05,K.cap,0);
  }
  if(far)for(const d of DOORS)walls[d.i].pane(podium,M.hallglass,d.s0,d.s1,d.y0,d.y1,-.05);

  // ---- canopy round the whole foot: the outline pushed out by 1.2 m
  const push=(pts,d)=>pts.map((p,i)=>{const a=walls[(i+pts.length-1)%pts.length],b=walls[i];return [p[0]+(a.n[0]+b.n[0])*d,p[1]+(a.n[1]+b.n[1])*d];});
  const lip=push(ring,1.2),lipWalls=lip.map((p,i)=>wall(p,lip[(i+1)%lip.length]));
  lipWalls.forEach((w,i)=>{
    const v=walls[i],[a,b]=[ring[i],ring[(i+1)%ring.length]],[c,d]=[w.p,w.q];
    w.pane(podium,M.cream,0,w.L,K.canopy[0],K.canopy[1]);
    face(podium,M.flat,[[...d.slice(0,1),K.canopy[1],d[1]],[c[0],K.canopy[1],c[1]],[a[0],K.canopy[1],a[1]],[b[0],K.canopy[1],b[1]]]);
    face(podium,M.soffit,[[c[0],K.canopy[0],c[1]],[d[0],K.canopy[0],d[1]],[b[0],K.canopy[0],b[1]],[a[0],K.canopy[0],a[1]]]);v.lip=w;
  });

  flat(podium,M.soffit,ring,K.canopy[0],false);                 // the underside, right up to the street walls

  // ---- street level. Runs along each wall: [from, to, sill, head, kind]; between them brown granite.
  const G=.55;                                                  // the street walls stand back this far under the stone
  const RUNS={
    0:[[2,7.4,0,3.3,"grille"],[9,14.6,0,3.3,"cave"],[16,21.6,.35,3.3,"shop"],[23.2,28.8,0,3.2,"grille"],[30.4,36,0,3.3,"cave"],[37.4,43,.35,3.3,"shop"],[44.4,49.4,.1,3.3,"shop"]],
    2:[[.4,6.5,0,3.4,"shop"]],4:[[1.2,8,0,3.4,"cave"],[9.6,16.4,.1,3.4,"shop"]],6:[[.4,5.3,.1,3.4,"shop"]],7:[[.4,5.3,.1,3.4,"shop"]],
    8:[[.5,4.2,.1,3.4,"cave"],[4.7,9.3,0,3.4,"cave"]],10:[[.5,6.3,0,3.4,"bay"]],12:[[7.6,9.5,0,2.5,"door"],[10.6,12.5,0,2.5,"door"],[13.4,15.0,1.2,2.9,"grille"],[15.4,16.8,0,2.5,"door"]],14:[[.8,5.4,0,3.5,"bay"]],
    [EAST]:[[.6,1.9,0,2.5,"door"],[2.3,3.6,0,2.5,"door"],[4,5.3,0,2.5,"door"],[6.1,11.2,0,3.75,"bay"],[11.9,17.2,0,3.75,"bay"]],19:[[1,5.6,.5,3.3,"grille"]],
    36:[[.7,5.6,.1,3.4,"shop"],[6.4,12.2,0,3.4,"cave"],[13,18.8,.1,3.4,"shop"],[20.4,25.4,0,3.2,"grille"],[27,32.6,.35,3.3,"shop"],[34.2,39.8,.35,3.3,"shop"]],38:[[1.4,9.8,.6,3.3,"grille"]],39:[[1.4,8.6,.6,3.3,"grille"]],43:[[3,9,0,3.2,"grille"],[13,14.6,0,2.5,"door"],[18,26,.6,3.3,"grille"]]};
  const ARCADE=new Set([20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35]);
  for(const w of walls){
    if(ARCADE.has(w.i))continue;
    let s=0;const runs=RUNS[w.i]??[];
    for(const [a,b,y0,y1,kind] of [...runs,[w.L,w.L]]){
      if(a>s)w.pane(shops,M.granite,s,a,0,K.canopy[0],-G);
      if(b>a){
        w.pane(shops,M.granite,a,b,y1,K.canopy[0],-G);if(y0)w.pane(shops,M.granite,a,b,0,y0,-G);
        if(far)w.pane(shops,kind==="shop"?M.hallglass:kind==="bay"||kind==="cave"?M.recess:M.grille,a,b,y0,y1,-G-.02);
      }
      s=b;
    }
    for(const s of [0,w.L]){ // the short returns that close the setback at each corner
      const e=w.at(s,0,0),f=w.at(s,0,-G);
      face(shops,M.granite,[e,f,[f[0],K.canopy[0],f[2]],[e[0],K.canopy[0],e[2]]]);face(shops,M.granite,[f,e,[e[0],K.canopy[0],e[2]],[f[0],K.canopy[0],f[2]]]);
    }
  }
  // The arcade on Drake Street: white columns at the stepped edge, a hall one flight of steps up.
  const A={floor:1.2,x0:-6.3,x1:57.35,back:-6,step:[[-6.3,24.7,13.4],[24.7,40.97,8.6]],east:3.6};
  if(far){block(shops,M.recess,A.x0,24.7,0,4.02,-6,13,"btuwe");block(shops,M.recess,24.7,40.97,0,4.02,-6,8,"btuw");block(shops,M.hallglass,40.97,57.35,0,4.02,-6,3.6,"btuw");}
  // The base behind the shops has a floor too: nowhere in it may the sky show (no photograph of this part; plain paving).
  for(const [x0,x1,z0,z1] of [[-56,-6.3,-15.4,27],[-6.3,3.4,-14.9,13.3],[3.4,11.8,-14.9,-10.8],[11.8,24.7,-14.9,13.3],[24.7,56.9,-14.9,3.4],[23.4,34,-20.6,-14.9],[34,56.9,-23.6,-14.9],[40,57,-25.7,-23.6],[56.9,63.3,-23.6,5]])if(!far)face(shops,M.base_??=clad.tile(std("#7a6a55",.8,0,{emissive:"#7a6a55",emissiveIntensity:.12}),{color:"#7a6a55",grout:"#544838",size:[600,600],joint:5,vary:.06,gloss:.05}),[[x0,-.06,z1],[x1,-.06,z1],[x1,-.06,z0],[x0,-.06,z0]]);
  const COLUMNS=[[-5.6,22],[-.4,27],[8,27],[15.3,27],[24,23],[32.1,19.4],[40.3,15.5],[48.2,11.6],[56.6,8.1],[-5.6,14.6],[3.5,17.2],[14.5,17.2],[24,14.4]];
  for(const [x,z] of COLUMNS)block(shops,M["tile"]??=clad.tile(std("#ddd8cc",.2,0,{emissive:"#e8d3a4",emissiveIntensity:.26}),{color:"#ddd8cc",grout:"#8e8c86",size:[1100,1150],joint:5,at:[0,0],vary:.03,gloss:.6}),x-.55,x+.55,0,K.canopy[0],z-.55,z+.55,"tu");
  // the street wall turns in beside the arcade here: without it one looks from the shops into the hall
  block(shops,M.granite,-6.62,-6.3,0,K.canopy[0],22.4,27.06,"tu");
  // the corner by Rodney Street: a plain wall under the podium's last steps
  block(shops,M.granite,57.35,62.9,0,K.canopy[0],-6,4.6,"tubwe");block(shops,M.granite,62.9,63.15,0,K.canopy[0],4.2,5.4,"tubw");

  // ---- roofs, laid out from the government's aerial photograph: a machine room in the middle, wells round it, and
  // a ring of concrete beams with rungs behind the crest. Between the towers a plain raised roof.
  const CORE={I:[-37,-19,-3,15],II:[43.4,54,-15,1]};
  for(const t of TOWERS){
    const y=t.crest-2.3,[a,b,c,d]=CORE[t.id],top=t.id==="I"?t.top:t.top-.3,e=2.7;
    block(roof,M.plant,a,b,y,top,c,d,"u");
    for(const [x0,x1,z0,z1] of [[a+1,b-1,c-6.4,c-1.6],[a+2,b-2,d+1.4,Math.min(d+4,t.z1-3.2)]])block(roof,M.grille,x0,x1,y,y+.7,z0,z1,"u");
    if(far)continue;
    const Y=t.crest-.32,[X0,X1,Z0,Z1]=[t.x0+e,t.x1-e,t.z0+e,t.z1-e],bar=(p,q,w=.3)=>beam(roof,M.concrete,p,q,w);
    for(const z of [Z0,Z1])bar([X0,Y,z],[X1,Y,z],.42);for(const x of [X0,X1])bar([x,Y,Z0],[x,Y,Z1],.42);
    for(let i=1;i<t.n/2;i++){const x=t.x0+t.cx+(t.x1-t.x0-2*t.cx)*i/(t.n/2),z=t.z0+t.cz+(t.z1-t.z0-2*t.cz)*i/(t.n/2);if(x>X0&&x<X1){bar([x,Y,t.z0+.42],[x,Y,Z0]);bar([x,Y,Z1],[x,Y,t.z1-.42]);}if(z>Z0&&z<Z1){bar([t.x0+.42,Y,z],[X0,Y,z]);bar([X1,Y,z],[t.x1-.42,Y,z]);}}
    for(const x of [a-1.2,b+1.2])bar([x,Y,Z0],[x,Y,Z1]);for(const z of [c-1.2,d+1.2])bar([X0,Y,z],[X1,Y,z]);
    for(const x of [X0,X1,a-1.2,b+1.2])for(const z of [Z0,Z1,c-1.2,d+1.2])block(roof,M.concrete,x-.2,x+.2,y,Y,z-.2,z+.2,"tu");
  }
  block(roof,M.deck,1,20.2,K.roof,15.95,-1.6,14,"u");
  block(roof,M.plant,-58.6,-52.6,K.roof,18.2,19.6,26.4,"u");block(roof,M.grille,-58,-53.2,18.2,18.9,20.2,25.8,"u");
  // the picture board on Harcourt Road; what hangs there changes, so its picture is drawn for this model
  const board=walls[BOARD];board.bar(podium,M.black,.5,15.6,6.05,12.55,0,.19);

  // ---- three short footbridges to the walkway over Drake Street, decks 7 m above the pavement
  const LINKS=[{x:53.1,z0:8.95,z1:20.3,w:3.6,i:22},{x:26.7,z0:20.2,z1:33,w:3.6,i:28},{x:-9,z0:27.6,z1:36.4,w:4,i:36,solid:true}];
  for(const l of LINKS){
    const a=l.x-l.w/2,b=l.x+l.w/2,m=l.solid?M.concrete:M.steelblue;
    block(bridges,m,a,b,K.deck-.75,K.deck-.08,l.z0-.02,l.z1);
    for(const x of [a,b])for(const y of [K.deck-.75,K.deck-.12])block(bridges,m,x-.09,x+.09,y,y+.12,l.z0,l.z1);
    block(bridges,M.roofing,a-.25,b+.25,10.05,10.17,l.z0+.1,l.z1+.2);
  }

  // ---- the covered escalators on Harcourt Road, up to the footbridge's landing (OpenStreetMap way 114127527; slope and heights
  // from the solved cameras of the January 2020 photographs, the canopy's width from the government's aerial photograph).
  // at(s,y,d): s metres from the landing down towards the east, d towards the road. The girder stands on the building's side.
  const E={o:[.1,-21.5],u:[.9917,-.1291],n:[-.1291,-.9917],top:2.6,foot:14.72,end:22.2,y:K.deck,posts:[.95,8.9,15.9,21.8]},rise=group("escalator");
  E.at=(s,y,d)=>[E.o[0]+E.u[0]*s+E.n[0]*d,y,E.o[1]+E.u[1]*s+E.n[1]*d];
  E.step=s=>s<=E.top?E.y:s>=E.foot?0:E.y*(E.foot-s)/(E.foot-E.top);E.roof=s=>s<=3?11.15:s>=15.55?3.9:11.15-(s-3)*(11.15-3.9)/12.55;
  // a slab along the run between s0 and s1: its height follows `h`, from d0 to d1, `a` below to `b` above it
  E.slab=(m,s0,s1,h,d0,d1,a,b,skip="")=>{
    const q=(...p)=>face(rise,m,p),P=(s,o,d)=>E.at(s,h(s)+o,d),f=k=>!skip.includes(k);
    if(f("t"))q(P(s0,b,d0),P(s1,b,d0),P(s1,b,d1),P(s0,b,d1));if(f("u"))q(P(s0,a,d1),P(s1,a,d1),P(s1,a,d0),P(s0,a,d0));
    if(f("o"))q(P(s1,a,d1),P(s0,a,d1),P(s0,b,d1),P(s1,b,d1));if(f("i"))q(P(s0,a,d0),P(s1,a,d0),P(s1,b,d0),P(s0,b,d0));
    if(f("e")){q(P(s1,a,d0),P(s1,a,d1),P(s1,b,d1),P(s1,b,d0));q(P(s0,a,d1),P(s0,a,d0),P(s0,b,d0),P(s0,b,d1));}};
  E.M={girder:std("#5b6872",.6,.2,{emissive:"#5b6872",emissiveIntensity:.06}),truss:std("#a4a6a2",.7,.1),
    glass:std("#fff",.25,.05,{map:hk.canvas(64,64,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="rgba(150,176,170,.42)";c.fillRect(0,0,W,H);c.fillStyle="rgba(226,235,229,.86)";c.fillRect(0,0,W,H*.55);},),transparent:true,side:T.DoubleSide,depthWrite:false,emissive:"#ffffff",emissiveIntensity:.42})};
  E.M.glass.emissiveMap=E.M.glass.map;
  E.M.glass.map.wrapS=E.M.glass.map.wrapT=T.RepeatWrapping;
  E.runs=[[.8,3],[3,15.55],[15.55,E.end]];
  for(const [a,b] of E.runs){
    E.slab(E.M.girder,a,b,E.roof,-2.0,-1.78,-.62,-.18);
    const L=b-a,y=s=>E.roof(s),uv=[[0,0],[0,3.95/.12],[1,3.95/.12],[1,0]];
    face(rise,E.M.glass,[E.at(a,y(a)+.12,-2.25),E.at(a,y(a)+.42,1.7),E.at(b,y(b)+.42,1.7),E.at(b,y(b)+.12,-2.25)],uv.map(([u,v])=>[u*L/.5,v]));
  }
  for(const s of E.posts){const p=E.at(s,0,-1.89);block(rise,E.M.girder,p[0]-.17,p[0]+.17,0,E.roof(s)-.6,p[2]-.17,p[2]+.17,"tu");}
  E.slab(E.M.truss,.75,E.top,E.step,-1.7,1.7,-.85,-.02,"");E.slab(E.M.truss,E.top,E.foot-.9,E.step,-1.7,1.7,-.95,-.12,far?"":"t");
  if(far)E.slab(M.black,E.top,E.foot,E.step,-1.55,1.55,.0,.95,"ue");

  const aging=[];                                              // surfaces the near file wants weathered: [material, kind, amounts]
  const kit={T,hk,K,M,clad,rooms,over,grit,polish,E,rise,std,face,block,wall,beam,flat,ring,walls,lipWalls,TOWERS,DOORS,LINKS,RUNS,ARCADE,A,G,aging,SLOT_W,SLOT_E,SLOT_S,NORTH,EAST,SOUTH,BOARD,tower,podium,shops,bridges,roof,group,louvre,studio:!detail};
  if(!far)window.AdmiraltyCentreClose(kit);
  else board.pane(podium,std("#5f8fae",.6),.6,15.5,6.15,12.45,.24);

  for(const {parent,material,p,uv} of sheets.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=!material.transparent;if(material===E.M.glass)m.renderOrder=2;m.receiveShadow=true;parent.add(m);
  }
  root.userData.detailViews={
    street:{target:[46,11,-18],theta:2.5,phi:1.5,distance:58,fieldOfView:62},
    rodney:{target:[64,9.5,-9],theta:1.5,phi:1.42,distance:36,fieldOfView:56},
    arcade:{target:[8,2.6,16],theta:.2,phi:1.5,distance:22,fieldOfView:66},
    name:{target:[9.4,11,-16],theta:3.0,phi:1.5,distance:24,fieldOfView:56},
    escalator:{target:[9,6,-21],theta:3.55,phi:1.4,distance:27,fieldOfView:58},
    bridge:{target:[26.7,8,20.4],theta:.55,phi:1.4,distance:24,fieldOfView:58},
    glass:{target:[34,40,-23],theta:3.7,phi:1.5,distance:26,fieldOfView:50},
    harbour:{target:[4,58,0],theta:3.35,phi:1.42,span:150,frameWidth:140},
    roof:{target:[6,60,0],theta:.7,phi:.72,span:130,frameWidth:150}
  };
  hk.finish();
  if(!far){
    rooms.finish(root);
    const aged=window.HK_PROPS.weather({hk});
    for(const m of [M.beige,M.blue,M.red,M.grey,M.emblem4,M.emblem17])aged(m,"stone",{runs:.1,foot:.08,broad:0,patch:0,salt:0,top:.3,grain:.1});
    aged(M.granite,"stone",{foot:.55,runs:.25,broad:.08,patch:0,salt:0,grain:0,top:0});aged(M.brown,"paint",{runs:.4,broad:.12});aged(M.pillar,"paint",{runs:.4,broad:.1});
    aged(M.cream,"paint",{runs:.55,broad:.14,patch:.05});aged(M.deck,"concrete",{runs:0,broad:.2,patch:.1,foot:0});aged(M.flat,"concrete",{runs:0,broad:.2,patch:.1,foot:0});aged(M.plant,"plaster",{runs:.4});aged(M.well,"concrete",{runs:0,broad:.25,patch:.15,foot:0});aged(M.concrete,"concrete",{runs:.5});aged(M.steelblue,"paint",{runs:.4});aged(E.M.girder,"paint",{runs:.35});aged(E.M.truss,"paint",{runs:.5});
    aged(M.recess,"shade");
    for(const q of aging)aged(...q);
    aged.finish(root);
  }
  return root;
};
