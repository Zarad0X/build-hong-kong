// 香港歷史博物館 · Hong Kong Museum of History, 100 Chatham Road South
//
// Metres; y = 0 is the pavement of Chatham Road South (4.2 m above datum), the terrace shared with the Science Museum lies at
// 7.1. +Z is the front with the drum tower (south-west), +X the terrace (south-east), -X the galleries along Chatham Road.
// Plan, heights, roof curves and window positions: the Lands Department's 3D model. Colours, the metal, the entrance and the
// screen on the terrace: dated photographs of 2010 to 2026, listed in studio/landmarks/history-museum.md.
window.buildHistoryMuseum=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=n=>{const g=new T.Group();g.name="history-museum_"+n;root.add(g);return g;};
  const front=group("front"),bar=group("bar"),halls=group("galleries"),north=group("north"),wing=group("wing"),terrace=group("terrace"),ground=group("ground"),plants=group("plants");
  const DECK=7.1,pi=Math.PI;

  // ---- one mesh per material and group. uv: metres along the wall and up it; `out` is a direction the face looks to.
  const sheets=new Map(),BARS=new Map();
  function face(g,m,pts,out,uv){
    const k=g.name+m.uuid;if(!sheets.has(k))sheets.set(k,{g,m,p:[],uv:[]});
    const s=sheets.get(k),[a,b]=pts,c=pts[pts.length-1],d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    const U=uv??pts.map(q=>[((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]]);
    const u=b.map((v,i)=>v-a[i]),v=c.map((w,i)=>w-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],turn=out&&n[0]*out[0]+n[1]*out[1]+n[2]*out[2]<0;
    for(let i=1;i<pts.length-1;i++)for(const q of turn?[0,i+1,i]:[0,i,i+1]){s.p.push(...pts[q]);s.uv.push([...U[q]]);}
  }
  const UP=[0,1,0],DOWN=[0,-1,0];
  const flat=(g,m,poly,y,out=UP)=>{for(const f of T.ShapeUtils.triangulateShape(poly.map(p=>new T.Vector2(...p)),[]))face(g,m,f.map(i=>[poly[i][0],y,poly[i][1]]),out,f.map(i=>poly[i]));};
  // A wall from p to q, left to right as seen from outside: at(t,y,d) is t metres from the left and d metres out.
  function wall(p,q){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[-u[1],u[0]],o=[n[0],0,n[1]],at=(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d];
    const W={L,n,at,
      pane(g,m,a,b,y0,y1,d=0){if(!(b-a>.001&&y1-y0>.001))return;face(g,m,[at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d)],o,[[a,y0],[b,y0],[b,y1],[a,y1]]);const k=BARS.get(m);if(k)W.grid(g,k.m,a,b,y0,y1,k.w,k.h,d+.01,k.d,k.t);},
      // Bars over the whole of an opening, as many as fit the width w and the height h.
      grid(g,m,a,b,y0,y1,w,h,d0,d1,t,edge=true){const nx=Math.max(1,Math.round((b-a)/w)),ny=Math.max(1,Math.round((y1-y0)/h)),e=edge?0:1;for(let i=e;i<=nx-e;i++){const q=Math.min(b-t/2,Math.max(a+t/2,a+(b-a)*i/nx));W.bar(g,m,q-t/2,q+t/2,y0,y1,d0,d0+d1);}for(let i=e;i<=ny-e;i++){const q=Math.min(y1-t/2,Math.max(y0+t/2,y0+(y1-y0)*i/ny));W.bar(g,m,a,b,q-t/2,q+t/2,d0,d0+d1-.01);}},
      bar(g,m,a,b,y0,y1,d0,d1){W.pane(g,m,a,b,y0,y1,d1);
        face(g,m,[at(a,y0,d0),at(a,y0,d1),at(a,y1,d1),at(a,y1,d0)],[-u[0],0,-u[1]]);face(g,m,[at(b,y0,d0),at(b,y0,d1),at(b,y1,d1),at(b,y1,d0)],[u[0],0,u[1]]);
        face(g,m,[at(a,y1,d1),at(b,y1,d1),at(b,y1,d0),at(a,y1,d0)],UP);face(g,m,[at(a,y0,d1),at(b,y0,d1),at(b,y0,d0),at(a,y0,d0)],DOWN);},
      // The wall with openings {a,b,y0,y1,d,m}: each d metres deep, its back of material m (none: really open), its sides of the wall.
      cut(g,m,a,b,y0,y1,holes){
        const X=[...new Set([a,b,...holes.flatMap(h=>[h.a,h.b])])].filter(v=>v>=a&&v<=b).sort((i,j)=>i-j),Y=[...new Set([y0,y1,...holes.flatMap(h=>[h.y0,h.y1])])].filter(v=>v>=y0&&v<=y1).sort((i,j)=>i-j);
        for(let j=1;j<Y.length;j++){let from=null;for(let i=1;i<=X.length;i++){const hole=i===X.length||holes.some(h=>(X[i-1]+X[i])/2>h.a&&(X[i-1]+X[i])/2<h.b&&(Y[j-1]+Y[j])/2>h.y0&&(Y[j-1]+Y[j])/2<h.y1);
          if(hole){if(from!==null)W.pane(g,m,from,X[i-1],Y[j-1],Y[j]);from=null;}else from??=X[i-1];}}
        for(const h of holes){const d=-(h.d??.3),r=h.side??m;if(h.m)W.pane(g,h.m,h.a,h.b,h.y0,h.y1,d);
          face(g,r,[at(h.a,h.y0,0),at(h.a,h.y0,d),at(h.a,h.y1,d),at(h.a,h.y1,0)],[u[0],0,u[1]]);face(g,r,[at(h.b,h.y0,0),at(h.b,h.y0,d),at(h.b,h.y1,d),at(h.b,h.y1,0)],[-u[0],0,-u[1]]);
          face(g,r,[at(h.a,h.y0,0),at(h.b,h.y0,0),at(h.b,h.y0,d),at(h.a,h.y0,d)],UP);face(g,r,[at(h.a,h.y1,0),at(h.b,h.y1,0),at(h.b,h.y1,d),at(h.a,h.y1,d)],DOWN);}
      }};
    return W;
  }
  const order=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1];},0)<0?p:[...p].reverse();
  function prism(g,m,poly,y0,y1,lid=m,skip=()=>false){
    const P=order(poly);let u=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);
      if(!skip(p,q)){const o=[-(q[1]-p[1]),0,q[0]-p[0]];face(g,m,[[p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]]],o,[[u,y0],[u+l,y0],[u+l,y1],[u,y1]]);}u+=l;});
    if(lid)flat(g,lid,P,y1);
  }
  const rect=(x0,x1,z0,z1)=>[[x0,z1],[x1,z1],[x1,z0],[x0,z0]],box=(g,m,x0,x1,y0,y1,z0,z1,lid,under=true)=>{prism(g,m,rect(x0,x1,z0,z1),y0,y1,lid);if(under&&y0>.3)flat(g,m,rect(x0,x1,z0,z1),y0,DOWN);};
  // Round things: a = 0 looks to +Z and grows towards +X.
  const R=(cx,cz,r,a)=>[cx+r*Math.sin(a),cz+r*Math.cos(a)];
  function drum(g,m,cx,cz,r,y0,y1,a0=0,a1=2*pi,n=32,inside=false,row=0,ru=r){const V=y=>row?(y-y0)/row:y;for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n,p=R(cx,cz,r,a),q=R(cx,cz,r,b),c=(a+b)/2,k=inside?-1:1;
    face(g,m,[[p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]]],[k*Math.sin(c),0,k*Math.cos(c)],[[a*ru,V(y0)],[b*ru,V(y0)],[b*ru,V(y1)],[a*ru,V(y1)]]);}}
  function disc(g,m,cx,cz,r0,r1,y,out=UP,a0=0,a1=2*pi,n=32,y0=y){for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n,q=[[r0,a,y0],[r1,a,y],[r1,b,y],[r0,b,y0]].map(([r,t,h])=>{const p=R(cx,cz,Math.max(r,.001),t);return [p[0],h,p[1]];});
    face(g,m,q,out,q.map(p=>[p[0],p[2]]));}}
  const ring=(g,m,cx,cz,r0,r1,y0,y1,a0,a1,n)=>{drum(g,m,cx,cz,r1,y0,y1,a0,a1,n);disc(g,m,cx,cz,r0,r1,y1,UP,a0,a1,n);disc(g,m,cx,cz,r0,r1,y0,DOWN,a0,a1,n);};
  const rod=(g,m,a,b,w)=>{const P=new T.Vector3(...a),d=new T.Vector3(...b).sub(P),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).setLength(w/2),y=new T.Vector3().crossVectors(d,x).setLength(w/2),c=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>P.clone().addScaledVector(x,i).addScaledVector(y,j));
    for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4],mid=p.clone().add(q).multiplyScalar(.5).sub(P);face(g,m,[p,q,q.clone().add(d),p.clone().add(d)].map(v=>v.toArray()),mid.toArray());}};
  // A round bar from a to b, r metres in radius.
  const tube=(g,m,a,b,r,n=far?6:14)=>{const P=new T.Vector3(...a),Q=new T.Vector3(...b),d=Q.clone().sub(P),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).setLength(r),y=new T.Vector3().crossVectors(d,x).setLength(r),e=i=>x.clone().multiplyScalar(Math.cos(i*2*pi/n)).addScaledVector(y,Math.sin(i*2*pi/n));
    for(let i=0;i<n;i++){const u=e(i),v=e(i+1);face(g,m,[P.clone().add(u),P.clone().add(v),Q.clone().add(v),Q.clone().add(u)].map(p=>p.toArray()),u.clone().add(v).toArray());}};
  const lerp=(t,z)=>{let i=1;while(i<t.length-1&&t[i][0]<z)i++;const [a,b]=[t[i-1],t[i]];return a[1]+(b[1]-a[1])*Math.min(1,Math.max(0,(z-a[0])/(b[0]-a[0])));};

  // ---- colours, each read off a dated photograph (2022-02, 2022-05, 2022-07, 2026-07, 2026-10)
  const std=(color,roughness=.85,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide,...more});
  const clad=window.HK_PROPS.cladding({hk,across:45,roofs:45,seed:"history-museum"}),rooms=far?null:window.HK_PROPS.rooms({hk,seed:"history-museum"});
  // What lies over a whole wall, in metres of its uv: wide joints every w by h, pairs of holes left by the shuttering ties,
  // water run down the face, the grain of granite. Near only.
  const seam=(m,[w,h],{at=[0,0],joint=12,dark=.4,ties=0,runs=0,grain=0,slabs=0}={})=>{
    if(far)return m;const own=Object.hasOwn(m,"onBeforeCompile"),under=own?m.customProgramCacheKey():"";if(!own)hk.shader(m,"","");
    const base=m.onBeforeCompile,look=window.HK_LOOK.of(m),u={hmSize:{value:new T.Vector4(w,h,...at)},hmMore:{value:new T.Vector4(joint*.001,dark,ties,runs)},hmGrain:{value:new T.Vector2(grain,slabs)}};
    m.defines={...m.defines,USE_UV:""};m.customProgramCacheKey=()=>"history-museum-seam|"+under;
    m.onBeforeCompile=(s,r)=>{base.call(m,s,r);Object.assign(s.uniforms,u);s.fragmentShader=s.fragmentShader.replace("void main()",`uniform vec4 hmSize,hmMore;uniform vec2 hmGrain;
      float hmWave(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hkNoise(i),hkNoise(i+vec2(1.,0.)),f.x),mix(hkNoise(i+vec2(0.,1.)),hkNoise(i+1.),f.x),f.y);}
      void main()`).replace("#include <opaque_fragment>",`{vec2 p=vUv-hmSize.zw,w=max(fwidth(vUv),vec2(2e-4))*1.3,q=p/hmSize.xy,d=abs(fract(q+.5)-.5)*hmSize.xy;
      vec2 l=clamp(min(d+.5*w,vec2(.5*hmMore.x))-max(d-.5*w,vec2(-.5*hmMore.x)),0.,1.)/w;float k=(1.-hmMore.y*max(l.x,l.y))*(1.+.07*(hkNoise(floor(q)+3.)-.5)),f=max(w.x,w.y);
      if(hmMore.z>0.){vec2 c=abs(vec2(fract(p.x/1.2+.5)-.5,fract((p.y+.3)/.6+.5)-.5))*vec2(1.2,.6);c.x=abs(c.x-.24);float e=smoothstep(.10,.40,hkNoise(vec2(floor(p.x/1.2+.5),floor((p.y+.3)/.6+.5))+11.));k-=hmMore.z*e*(1.-smoothstep(.016,.028+f,length(c)))*.03/(.03+f);}
      float r=hmWave(vec2(p.x*2.7,p.y*.09))*.6+hmWave(vec2(p.x*11.,p.y*.14))*.4;k*=1.-hmMore.w*smoothstep(.50,.85,r);
      // Slabs in upright columns 1.06 m wide, tall ones (1.08) and short ones (.54) in turn, every column one short slab further on.
      if(hmGrain.y>0.){float c=floor(vUv.x/1.06),t=vUv.y/.54+c,r=mod(t,3.),v=min(min(r,abs(r-1.)),3.-r)*.54,h=abs(fract(vUv.x/1.06+.5)-.5)*1.06,j=.5*hmMore.x;vec2 e=clamp(min(vec2(h,v)+.5*w,vec2(j))-max(vec2(h,v)-.5*w,vec2(-j)),0.,1.)/w;k*=1.-.74*max(e.x,e.y);k*=1.+.10*(hkNoise(vec2(c+5.,floor(t/3.)*2.+step(1.,r)))-.5);}
      if(hmGrain.x>0.){float n=1.-smoothstep(.003,.02,f),i=hkNoise(floor(vUv*150.)),j=hkNoise(floor(vUv*62.)+7.);k*=1.+hmGrain.x*n*((i-.5)*.9+(j-.5)*.8);outgoingLight*=mix(vec3(1.),vec3(1.08,.97,.95),n*hmGrain.x*step(.6,j));}
      outgoingLight*=k;}
      #include <opaque_fragment>`);};
    window.HK_LOOK.set(m,{},u,look);return m;};
  const metal=(color,sky,town,{shine=.5,...o}={},runs=.16)=>{const m=clad.metal(std(color,.42,shine),{sky,town,up:"#aab2ba",panel:[1,1],joint:far?0:22,line:"#55585a",vary:.09,tilt:.7,bow:1.2,matte:.34,uv:true,...o});return runs?seam(m,[1e4,1e4],{runs}):m;};
  // kind and look: what is seen behind the pane (HK_PROPS.rooms). On the map the bars are drawn in the pane, close by they stand before it.
  const glass=(pane,o={},kind,look,m=std("#232c2e",.12,.1))=>{if(kind&&rooms)rooms(m,kind,{...look,mirror:.05});return clad.glass(m,{sky:far?"#8fa3b2":"#7c8d99",town:"#2b3534",up:"#5f7a96",pane,joint:50,line:"#b7b8b6",mirror:.5,tilt:.3,bow:.3,uv:true,...o});};
  const barred=(pane,o,kind,look,m,d,t)=>{const g=glass(pane,far?o:{...o,joint:0,line:null},kind,look);if(!far)BARS.set(g,{m,w:pane[0],h:pane[1],d,t});return g;};
  const tile=(color,grout,size,joints,more={})=>seam(clad.tile(std(color,.6),{color,grout,size:[size,size],joint:9,vary:.05,uv:true}),joints,{joint:22,dark:.5,runs:.10,...more});
  const concrete=(color,runs)=>seam(std(color,.88),[3.6,1.8],{joint:14,dark:.22,ties:.5,runs});
  const white=std("#ded4c8",.6,.05),grille=std("#cdc2b4",.6,.05),frameGrey=std("#5d6468",.5,.3);
  const DIM={glass:[.34,.38,.38],wall:[.13,.14,.14],floor:[.10,.10,.10],power:.5},clear=()=>far?{}:{transparent:true,opacity:.74,depthWrite:false,side:T.FrontSide};
  const M={white,grille,frameGrey,
    concrete:concrete("#c3c8ca",.16),pale:concrete("#d3d6d6",.10),pilaster:seam(std("#9fadb0",.85),[9,3.6],{joint:12,dark:.25,runs:.14}),
    stone:seam(std("#ab9b92",.74),[1e4,1e4],{grain:.34,slabs:1,joint:19}),shield:seam(std("#cdb9ab",.76),[1e4,1e4],{grain:.30,slabs:1,joint:17,runs:.05}),
    tile:tile("#ecd0c0","#967868",150,[1.95,1.5]),red:tile("#d68a80","#b0685f",150,[1.95,1.9],{dark:.6}),
    drum:metal("#dadada","#edeff1","#838f99",{up:"#a4b1bd",shine:.22,vary:.20,tilt:1.1,bow:2,matte:.44,panel:[1.113,1]},.06),curtain:metal("#dcdee0","#eaeff3","#959fa9",{up:"#a6b1bc",shine:.22,vary:.18,tilt:1.1,bow:2,matte:.44,panel:[1.005,1],at:[0,10.8]},.06),edge:metal("#adb1b3","#cfd2d4","#7c8186",{panel:[2.4,9],joint:far?0:14,matte:.5}),
    sheet:seam(std("#cbc8bc",.82),[.42,60],{joint:70,dark:.26,runs:.14}),soffit:metal("#b4b9ba","#cdd2d3","#8d9394",{panel:[1.2,1.5],joint:far?0:16,matte:.7,vary:.04},0),
    louvre:metal("#bab6b0","#c9c6c0","#8f8c87",{ribs:{pitch:150,width:95,depth:60,run:"across",behind:.35},panel:[1.95,4],matte:.7,vary:.03},0),
    dark:barred([1.2,.95],{},"office",{lit:.16,...DIM},white,.07,.055),tall:glass([1.113,4],{at:[0,0]},null,null,std("#232c2e",.12,.1,clear())),round:glass([1.005,.87],{},null,null,std("#232c2e",.12,.1,clear())),
    stairs:barred([1.2,.75],{line:"#a9adae",joint:90},"hall",{lit:.12,depth:5,cell:[4,3.7],...DIM},grille,.05,.045),
    lattice:barred([1.12,.76],{line:"#c9c8c2",joint:120,mirror:.16,sky:"#5a6265",town:"#1c2122",up:"#353c40"},"hall",{lit:0,depth:5,...DIM},white,.5,.10),slot:barred([.74,.78],{line:"#c9c8c2",joint:90,mirror:.16,sky:"#5a6265",town:"#1c2122",up:"#353c40"},"hall",{lit:0,depth:4,...DIM},white,.24,.07),
    strip:barred([1.32,.95],{line:"#d2cdc8",joint:70},"hall",{lit:.08,depth:4,cell:[5.3,3.8],...DIM},white,.08,.06),
    grey:barred([1.25,1.2],{sky:"#9ba9b4",town:"#6d7273",line:"#5c6266",joint:60,mirror:.35},"office",{hang:[0,0,.85,0],slats:.9,lit:.05,cell:[2.1,4],cloth:[[.46,.46,.45],[.40,.40,.40],[.5,.5,.48],[.42,.42,.42]],glass:[.6,.64,.64]},frameGrey,.07,.05),
    blue:barred([2.1,3.8],{sky:"#6f8bb4",town:"#27355a",line:"#39466a"},"hall",{lit:.06,depth:6,...DIM},frameGrey,.10,.06),
    screen:clad.glass(std("#b4b0a8",.2,.1,{transparent:true,opacity:.80,depthWrite:false}),{sky:"#dedbd4",town:"#8d8a84",up:"#c9c6bf",pane:[.98,.975],joint:0,line:null,mirror:.6,tilt:.35,bow:.9,uv:true}),
    // the doors on the terrace, seen from outside: nearly black, the forecourt mirrored in them (2021-04, 2026-10)
    dim:clad.glass(std("#0d0f0f",.08,.1,{transparent:true,opacity:.84,depthWrite:false}),{sky:"#5c6563",town:"#191c1c",pane:[2,2],mirror:.34,tilt:.2,bow:.3,uv:true}),
    vent:metal("#8b8883","#a5a29d","#63605c",{ribs:{pitch:150,width:95,depth:60,run:"across",behind:.5},panel:[1.9,4],matte:.8,vary:.04},0),
    name:std("#c4b6a7",.5,.12),plate:std("#e2d1c1",.62,.04),shaded:tile("#94806f","#64503f",150,[1.95,1.5]),
    dusk:clad.glass(std("#101313",.08,.1,{transparent:true,opacity:.68,depthWrite:false}),{sky:"#5f6b70",town:"#1b1f1f",pane:[1,2],mirror:.34,tilt:.2,bow:.2,uv:true}),canopy:std("#c6c7c5",.62,.08),joint:std("#a39e91",.55,.1),link:clad.glass(std("#a9b0b0",.25,.1,{transparent:true,opacity:.6,depthWrite:false}),{sky:"#c9d0d2",town:"#7f8686",pane:[.9,2.4],joint:30,line:"#d6d8d6",mirror:.3,uv:true}),planter:tile("#a8705c","#7c5444",200,[1e4,1e4]),
    clear:clad.glass(std("#343c3c",.08,.1,{transparent:true,opacity:.38,depthWrite:false}),{sky:"#a9b8c2",town:"#2b3230",pane:[2,3],mirror:.3,tilt:.2,bow:.2,uv:true}),
    rim:seam(std("#bdbfba",.7,.05),[1.2,9],{joint:9,dark:.3,runs:.1}),lip:std("#b9b8b2",.65,.1),steel:std("#cbc0b3",.5,.05),deep:std("#5f6467",.9),roof:seam(std("#8d8375",.95),[.3,.3],{joint:10,dark:.25,runs:.1}),cream:seam(std("#d5d2c6",.9),[3,3],{joint:10,dark:.2,runs:.12}),plant:std("#8c8f8e",.9),
    paving:std("#8b8884",.9),light:std("#a5a19b",.9),band:std("#57544f",.9),brick:std("#a97c6a",.92),grey2:std("#989288",.92),granite:std("#3f3d3b",.8),walk:std("#7f746a",.92),hedge:std("#8aa33c",1),kerb:std("#c08a78",.8),lawn:std("#5b6440",1),poster:std("#dcdcd6",.8),spandrel:metal("#dddedd","#ebecec","#b6b8b8",{shine:.15,panel:[1.005,3],joint:far?0:16,matte:.75,vary:.05},.03),strake:metal("#dddedd","#ebecec","#b6b8b8",{shine:.15,panel:[1.2,3],joint:far?0:16,matte:.75,vary:.05},.03),panel:metal("#d2d3d2","#e2e3e2","#b2b5b5",{panel:[.94,3],joint:far?0:10,matte:.75,vary:.03},0),letters:std("#8d999d",.5,.35),ink:std("#23272b",.6,.1),door:seam(std("#6a5746",.65,.05),[.6,2.6],{joint:10,dark:.5,runs:.2}),entry:std("#2b2d2e",.5),shutter:seam(std("#54483f",.7),[.16,9],{joint:26,dark:.45,runs:.1}),slat:std("#b5afa5",.65,.1),navy:std("#1f4a78",.5,.1),teal:std("#4d7f86",.5,.2)
  };
  if(!far){for(const [m,w,h] of [[M.paving,.2,.1],[M.light,.2,.1],[M.band,.2,.1],[M.granite,.9,.7],[M.walk,.2,.1],[M.kerb,.6,.19]])hk.masonry(m,w,h,1);for(const m of [M.brick,M.grey2])hk.masonry(m,.2,.2,2);}

  // ---- the museum's name in the hand of its signs, traced from the frontal photograph of the terrace sign (2016-10): each
  // stroke a run of points [x, y, width] in the picture, 3330 wide and 325 high. The same hand on all three signs.
  const HAND=[[168,196,34,225,184,36,286,182,12],[126,264,38,230,240,44,352,226,34],[248,184,24,246,260,26,238,330,20],[212,255,20,196,290,14,181,326,12],[262,256,18,288,308,16],[232,328,20,150,384,28,92,410,40],[238,324,20,330,374,40,404,424,48,446,408,12],[224,366,18,222,456,20],[266,358,20,265,462,22],[212,370,14,276,364,16],[228,410,10,262,407,10],[216,454,18,268,452,16],[166,394,14,206,378,12],[630,206,28,666,216,30],[636,312,22,656,320,28],[630,430,34,684,400,18],[738,200,36,800,192,36,858,202,30],[768,190,26,766,262,24],[822,190,26,824,258,24],[702,276,34,800,254,42,906,244,36],[792,276,26,704,368,24],[832,268,24,880,346,44,930,404,54,972,386,12],[764,322,18,828,312,22],[822,312,24,806,384,24],[774,322,20,778,436,26,812,456,34,854,444,30],[772,376,16,808,370,16],[1208,188,36,1378,178,42],[1218,188,30,1206,290,28,1152,412,36],[1226,266,16,1284,250,16],[1256,236,18,1250,336,20],[1246,274,14,1208,322,20],[1262,278,14,1282,312,18],[1298,262,16,1364,240,20],[1338,230,16,1334,326,18],[1326,272,14,1300,312,16],[1346,276,14,1392,320,26],[1288,352,14,1290,376,18],[1314,350,14,1326,374,22],[1374,350,18,1390,376,22],[1250,362,22,1260,394,30,1340,424,40,1408,462,48,1446,444,12],[1668,222,32,1760,198,28,1826,206,44],[1672,216,30,1674,288,24],[1826,208,42,1800,264,30],[1676,284,20,1804,262,26],[1754,196,22,1760,290,22,1740,352,22,1706,398,26,1664,438,34],[1796,314,14,1766,352,20],[1706,346,20,1740,392,32,1850,434,40,1906,448,44],[2086,286,34,2126,250,40,2186,250,40],[2142,208,34,2136,300,40,2132,458,34],[2250,222,26,2354,196,26],[2292,186,22,2292,345,20],[2240,242,24,2240,330,22],[2342,238,28,2334,322,26],[2240,242,18,2346,234,20],[2242,276,12,2340,271,12],[2242,306,12,2336,300,12],[2240,332,18,2336,324,18],[2196,386,34,2280,366,32,2420,376,32],[2352,350,32,2346,436,36,2322,472,34,2284,462,20],[2254,428,22,2290,414,16],[2590,192,26,2634,196,34,2646,262,24,2664,306,20],[2746,202,18,2692,296,18],[2672,186,22,2676,458,30],[2634,308,22,2716,304,20],[2602,388,34,2660,364,22,2722,340,18],[2852,192,28,2800,254,24,2756,312,20],[2786,290,26,2862,278,32,2900,306,38,2880,372,36,2812,434,34],[2818,310,18,2752,384,24],[2858,322,18,2752,428,24],[3160,188,32,3140,224,32,3084,264,34],[3160,206,26,3216,246,24],[3152,262,22,3154,360,18],[3106,326,20,3196,310,18],[3146,284,16,3200,276,14],[3116,372,22,3122,424,22,3190,426,20,3190,368,20,3116,378,16],[3308,184,16,3306,224,18],[3240,256,22,3230,292,18],[3240,252,18,3320,240,20,3392,250,30,3370,278,10],[3276,286,26,3270,460,28],[3276,290,20,3350,282,22],[3350,284,26,3342,350,24],[3276,358,22,3344,352,20],[3280,388,22,3360,380,24],[3360,382,26,3350,452,28],[3276,464,26,3352,458,28]];
  // Written on the wall W between t = a and b, its foot at y0, h high; d from the wall.
  function brand(g,m,W,a,b,y0,h,d,depth){
    const X=v=>a+(b-a)*(v-74)/3322,Y=v=>y0+h*(484-v)/325,k=h/325;
    for(const t of HAND){const P=[];for(let i=0;i<t.length;i+=3)P.push([X(t[i]),Y(t[i+1]),t[i+2]*k/2]);
      for(let i=1;i<P.length;i++){const [A,B]=[P[i-1],P[i]],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,n=[-(B[1]-A[1])/l,(B[0]-A[0])/l],r=Math.atan2(n[1],n[0]),N=4;
        if(far){face(g,m,[[A[0]+n[0]*A[2],A[1]+n[1]*A[2]],[A[0]-n[0]*A[2],A[1]-n[1]*A[2]],[B[0]-n[0]*B[2],B[1]-n[1]*B[2]],[B[0]+n[0]*B[2],B[1]+n[1]*B[2]]].map(([u,v])=>W.at(u,v,d+depth)),[W.n[0],0,W.n[1]]);continue;}
        const o=[];for(let j=0;j<=N;j++){const q=r+pi*j/N;o.push([A[0]+Math.cos(q)*A[2]*.96,A[1]+Math.sin(q)*A[2]*.96]);}for(let j=0;j<=N;j++){const q=r+pi+pi*j/N;o.push([B[0]+Math.cos(q)*B[2]*.96,B[1]+Math.sin(q)*B[2]*.96]);}
        face(g,m,o.map(([u,v])=>W.at(u,v,d+depth+i*.0006)),[W.n[0],0,W.n[1]]);
        for(let j=0;j<o.length;j++){const p=o[j],q=o[(j+1)%o.length],e=W.at((p[0]+q[0])/2-(A[0]+B[0])/2,0,0),z=W.at(0,0,0);face(g,m,[W.at(...p,d),W.at(...q,d),W.at(...q,d+depth),W.at(...p,d+depth)],[e[0]-z[0],(p[1]+q[1]-A[1]-B[1])/2,e[2]-z[2]]);}}}
  }

  const ENGLISH=[],BEDS=[];let vaultEdge;
  // ---- front: entrance wall, bowed metal curtain, the open frame and the drum tower
  const X0=-6.7,X1=12,Z1=70.4,ZB=61.4,ROOF=24;
  {
    const S=wall([X0,Z1],[X1,Z1]),x=v=>v-X0;
    S.cut(front,M.stone,0,S.L,0,8,[{a:x(1.6),b:x(5.8),y0:.02,y1:4.6,d:1.6,m:far?M.dark:null}]);
    brand(front,M.letters,S,x(.3),x(6.4),5.4,.57,.05,.07);ENGLISH.push({at:[3.35,5.11,Z1],height:.43,width:5.68,colour:"#8d999d",off:.05,depth:.06});
    wall([X0,ZB],[X0,Z1]).pane(front,M.stone,0,9,0,8);wall([X1,Z1],[X1,ZB]).pane(front,M.stone,0,9,0,8);
    flat(front,M.lawn,rect(X0,X1,ZB,Z1),7.3);for(const r of [rect(X0,X1,Z1-.6,Z1),rect(X0,X0+.5,ZB,Z1),rect(X1-.6,X1,ZB,Z1)])prism(front,M.stone,r,7.3,8,M.stone);
    const c=[2.6,ZB],r=8,half=[-pi/2,pi/2,far?18:36];
    for(const [m,y0,y1] of [[M.curtain,7.3,8.2],[M.round,8.2,10.8],[M.curtain,10.8,13.8],[M.round,13.8,15.6],[M.curtain,15.6,19.3]])drum(front,m,...c,r,y0,y1,...half);
    for(const y of [8.2,10.8,13.8,15.6])ring(front,M.edge,...c,r-.05,r+.06,y-.05,y+.05,...half);
    drum(front,M.plant,...c,r-.5,18.1,19.3,...half,true);disc(front,M.edge,...c,r-.5,r,19.3,UP,...half);disc(front,M.roof,...c,0,r-.5,18.1,UP,...half);
    // the wall of the long block behind it
    const B=wall([X0,ZB],[X1,ZB]);B.cut(front,M.concrete,0,B.L,8,ROOF,[{a:1.1,b:17.6,y0:18.4,y1:22.2,d:.7,m:M.dark}]);
    // the frame: front and two sides, two beams each, posts at the corners
    for(const [y0,y1] of [[16.5,18.3],[22.3,ROOF]]){box(front,M.concrete,X0,X1,y0,y1,Z1-.6,Z1);box(front,M.concrete,X0,X0+.55,y0,y1,ZB,Z1-.6);box(front,M.concrete,X1-.65,X1,y0,y1,ZB,Z1-.6);}
    for(const [a,b] of [[X0,X0+.55],[X1-.65,X1]])for(const [y0,y1] of [[8,16.5],[18.3,22.3]])box(front,M.concrete,a,b,y0,y1,Z1-.6,Z1);
  }
  {
    const c=[-13.1,58.9],r=4.25,n=24,all=[0,2*pi,n],LEVEL=[6.75,12.5,18.3,24.2];
    const band=(m,r,y0,y1,rows=1)=>drum(front,m,...c,r,y0,y1,...all,false,(y1-y0)/rows,24/2/pi*1.113);
    band(M.drum,r+.1,-.3,5.2,2);band(M.drum,r,5.2,6.75);
    LEVEL.slice(0,3).forEach((y,i)=>{const top=LEVEL[i+1];band(M.drum,r,y,y+1.15);band(M.tall,r-.06,y+1.15,y+2.95,.45);band(M.drum,r,y+2.95,top,2);});
    band(M.drum,r-.12,24.2,26.9);band(M.drum,r-.12,26.9,28.2);ring(front,M.edge,...c,r-.3,r+.06,28.1,28.4,...all);band(M.drum,r-.12,28.4,29.9);
    // louvred panels, two and two, in the same four places on every floor
    if(!far)for(let k=0;k<4;k++)for(const [y0,y1,q] of [[3.95,4.95,.12],[6.9,7.8,.02],[9.75,10.4,.02],[12.65,13.55,.02],[15.5,16.2,.02],[18.45,19.35,.02],[21.3,22.2,.02],[27,28.05,-.1]])drum(front,M.louvre,...c,r+q,y0,y1,-1.13+k*pi/2,-.66+k*pi/2,3);
    disc(front,M.roof,...c,0,r-.5,29.3,UP,...all);disc(front,M.edge,...c,r-.5,r-.1,29.9,UP,...all);drum(front,M.plant,...c,r-.5,29.3,29.9,...all,true);
    for(const y of LEVEL){ring(front,M.edge,...c,r-.1,4.98,y-.16,y,...all);if(!far)disc(front,M.deep,...c,r,4.9,y-.17,DOWN,...all);}   // balconies, dark below
    if(far)for(const y of [5.2,10.5,16.3,22.3])ring(front,M.edge,...c,r,y===5.2?5.1:4.95,y-.05,y+.06,...all);                                       // thin eaves
    // the link between the tower and the long block: dark glass between metal bands
    for(const [m,y0,y1] of [[M.dark,0,4.2],[M.drum,4.2,6.6],[M.dark,6.6,9.6],[M.drum,9.6,12.4],[M.dark,12.4,15.6],[M.drum,15.6,18.4],[M.dark,18.4,21.6],[M.drum,21.6,ROOF]])wall([-9.3,57],[X0,57]).pane(front,m,0,2.6,y0,y1);
  }

  // ---- the long block: terrace side, the round bay, the glass rotunda on its roof
  const Z0=-15.8,C=[2.6,38.6],BAY=Math.acos((X1-C[0])/11);
  {
    const E=wall([X1,ZB],[X1,Z0]),z=v=>ZB-v,low=12.7,mid=16.5,glassy={d:.45,m:M.dark},band=(a,b,y0,y1)=>[{a:z(a),b:z(b),y0,y1:y0+.95,d:.4,m:M.strake},{a:z(a),b:z(b),y0:y0+.95,y1:y1-1,...glassy},{a:z(a),b:z(b),y0:y1-1,y1,d:.4,m:M.strake}];
    E.cut(bar,M.concrete,0,z(7.5),DECK,ROOF,[
      {a:z(51.5),b:z(47.8),y0:DECK,y1:22.1,d:.5,m:M.stairs},{a:z(28.3),b:z(23.8),y0:DECK,y1:22.1,d:.5,m:M.stairs},
      ...band(60.5,52.3,low,mid),...band(23.3,15.9,low,mid),...band(14.8,7.9,low,mid),...band(60.5,52.3,18.35,22.2),...band(23.3,15.9,18.35,22.2),...band(14.8,7.9,18.35,22.2),
      {a:z(47.1),b:z(38.7),y0:low,y1:mid,d:.3,m:M.tile},{a:z(38.1),b:z(29.1),y0:low,y1:mid,d:.3,m:M.tile},
      ...band(47.1,44.2,18.35,22.2),...band(32.8,29.1,18.35,22.2),
      {a:z(60.5),b:z(56.2),y0:DECK,y1:10.9,d:.2,m:M.tile},{a:z(56.2),b:z(52.3),y0:DECK,y1:10.9,d:.6,m:M.dark},{a:z(47.1),b:z(29.1),y0:DECK,y1:10.9,d:1.2,m:far?M.dark:null},{a:z(23.3),b:z(15.2),y0:DECK,y1:10.9,d:.2,m:M.tile},{a:z(14.8),b:z(7.9),y0:DECK,y1:10.9,d:.5,m:M.dark}]);
    // the porch of the terrace: two pairs of doors, a pale pillar between, pale panels above (frontal photograph of the doors); dark under the lintel
    for(const [a,b,y,d] of [[39.07,38.35,DECK,-.95],[41.1,39.07,9.72,-1.06],[38.35,36.34,9.72,-1.06]])E.bar(bar,M.panel,z(a),z(b),y,10.88,-1.24,d);flat(bar,M.deep,rect(X1-1.2,X1-.01,29.1,47.1),10.89,DOWN);
    E.pane(bar,M.tile,0,z(7.5),0,DECK);E.pane(bar,M.concrete,z(7.5),E.L,13.7,ROOF);
    const N=wall([X1,Z0],[X0,Z0]);N.pane(bar,M.pale,0,N.L,0,ROOF);
    // the same wall runs on along the courtyard to both sides (official model)
    wall([20.2,Z0],[X1,Z0]).pane(bar,M.pale,0,8.2,0,ROOF);wall([-15,Z0],[-24,Z0]).pane(bar,M.pale,0,9,0,21);flat(bar,M.pale,rect(-24,-15,Z0,-15.1),21);
    // towards the galleries: blue glass between posts under one long beam
    const W=wall([X0,Z0],[X0,ZB]);W.pane(bar,M.blue,0,67.7,12.4,22.3);W.pane(bar,M.concrete,0,W.L,22.3,ROOF);W.pane(bar,M.concrete,67.7,W.L,0,22.3);
    box(bar,M.concrete,-11.3,-10.5,22.3,ROOF,Z0,51.9);for(const q of [Z0,2.2,6.8,24.8,29.3,47.2,51.1]){box(bar,M.concrete,-11.3,-10.5,12.4,22.3,q,q+.8);box(bar,M.concrete,-10.5,X0,22.3,ROOF,q,q+.8);}
    flat(bar,M.roof,rect(X0+.4,X1-.4,Z0+.5,ZB),23.75);for(const q of [rect(X0,X0+.4,Z0,ZB),rect(X1-.4,X1,Z0,ZB),rect(X0,X1,Z0,Z0+.5)])flat(bar,M.concrete,q,ROOF);
    flat(bar,M.cream,rect(X0+.4,X1-.4,49,ZB-.4),23.79);
    { // a dashed line of small skylights curves over the white part (official model)
      const q=new T.QuadraticBezierCurve3(new T.Vector3(-6,0,54.6),new T.Vector3(2,0,54.2),new T.Vector3(8,0,49.8));for(let i=0;i<9;i++){const a=q.getPoint(i/9+.015),b=q.getPoint(i/9+.085);rod(bar,M.deep,[a.x,23.86,a.z],[b.x,23.86,b.z],.34);}}
  }
  {
    const r=11,n=far?12:24,side=[[pi/2-BAY,pi/2+BAY]];side.push([-pi/2-Math.acos((C[0]-X0)/r),-pi/2+Math.acos((C[0]-X0)/r)]);
    for(const [a0,a1] of side){for(const [m,y0,y1] of [[M.spandrel,17.85,19.1],[M.round,19.1,21.1],[M.spandrel,21.1,22.2],[M.concrete,22.2,ROOF]])drum(bar,m,...C,r,y0,y1,a0,a1,n);
      disc(bar,M.edge,...C,8,r,17.85,DOWN,a0,a1,n);disc(bar,M.concrete,...C,8,r,ROOF,UP,a0,a1,n);}
    const m=far?28:56;drum(bar,M.deep,...C,9.6,ROOF-.3,25,0,2*pi,m);ring(bar,M.spandrel,...C,r-.4,r,25,26.8,0,2*pi,m);disc(bar,M.deep,...C,7,r,25.05,DOWN,0,2*pi,m);drum(bar,M.plant,...C,r-.4,25.8,26.8,0,2*pi,m,true);
    for(let i=0;i<10;i++){const p=R(...C,10.5,i*pi/5+.3);box(bar,M.concrete,p[0]-.35,p[0]+.35,ROOF-.3,25,p[1]-.35,p[1]+.35);}
    disc(bar,M.cream,...C,6.8,r-.4,25.8,UP,0,2*pi,m);drum(bar,M.edge,...C,6.9,25.8,27.8,0,2*pi,m);disc(bar,M.dark,...C,3.4,6.9,27.8,UP,0,2*pi,m,28.3);disc(bar,M.cream,...C,0,3.4,28.3,UP,0,2*pi,m,28.6);for(let i=0;i<32;i++){const a=i*pi/16,p=R(...C,6.9,a),q=R(...C,3.4,a);rod(bar,M.cream,[p[0],27.85,p[1]],[q[0],28.35,q[1]],.14);}
  }

  // ---- the five galleries along Chatham Road: a vault each, a free curved stone wall before it, grey towers between
  const ROOFS=[
    {y:[[-61.2,24.3],[-56.5,26.9],[-53.3,28.3],[-49.6,29.6],[-46.6,30.1],[-43.3,30.4],[-41.4,30.4]],l:[[-61.2,-52.5],[-56.5,-55.2],[-50,-57.2],[-41.4,-58.5]],r:[[-61.2,-27.6],[-56.5,-25.2],[-50,-23],[-41.4,-22]],th:1},
    {y:[[-38.4,30.6],[-33,29.9],[-28.3,28.7],[-25.6,27.5],[-22.3,26],[-19,24.2]],l:[[-38.4,-58.5],[-30,-57.3],[-24,-55.3],[-19,-52.5]],r:[[-38.4,-22],[-30,-23],[-24,-25],[-19,-28]],th:1},
    {y:[[-16.2,22.8],[-13,23.7],[-10.7,24],[-6.6,24],[-2.8,23.3],[.1,22.6],[3.4,21.4]],l:[[-16.2,-49.4],[-12.4,-49.1],[-5,-47.7],[.3,-45],[3.4,-43.5]],r:[[-16.2,-14.3],[3.4,-14.2]],th:1.1},
    {y:[[6.3,20],[8.2,20.5],[10.9,21],[15.8,21.4],[19.9,20.7],[23.6,19.5],[26.1,18.5]],l:[[6.3,-40.2],[11,-40],[16,-38.8],[21,-37],[26.1,-34.5]],r:[[6.3,-14.3],[26.1,-14.5]],th:.8},
    {y:[[28.7,17.3],[30.5,17.8],[34.4,18.3],[36.6,18.5],[41.1,18.1],[45,17.2],[48.5,15.9]],l:[[28.7,-31.4],[34.4,-30.7],[43.1,-28.5],[48.5,-25]],r:[[28.7,-14.2],[48.5,-14.2]],th:.7}];
  for(const H of ROOFS){let v=0;for(let i=1;i<H.y.length;i++){const [[a,p],[b,q]]=[H.y[i-1],H.y[i]],l=[lerp(H.l,a),lerp(H.l,b)],r=[lerp(H.r,a),lerp(H.r,b)],w=v;v+=Math.hypot(b-a,q-p);
      face(halls,M.sheet,[[l[0],p,a],[l[1],q,b],[r[1],q,b],[r[0],p,a]],UP,[[l[0],w],[l[1],v],[r[1],v],[r[0],w]]);face(halls,M.soffit,[[l[0],p-H.th,a],[l[1],q-H.th,b],[r[1],q-H.th,b],[r[0],p-H.th,a]],DOWN,[[l[0],w],[l[1],v],[r[1],v],[r[0],w]]);
      for(const [e,k] of [[l,-1],[r,1]])face(halls,M.edge,[[e[0],p-H.th,a],[e[1],q-H.th,b],[e[1],q,b],[e[0],p,a]],[k,0,0]);}
    const n=far?2:5,lip=(p,q,o)=>{const h=H.th/2;for(let i=0;i<n;i++){const t=pi/2-pi*i/n,u=pi/2-pi*(i+1)/n,at=(v,a)=>[v[0]+o[0]*h*Math.cos(a),v[1]-h+h*Math.sin(a),v[2]+o[1]*h*Math.cos(a)];face(halls,M.rim,[at(p,t),at(q,t),at(q,u),at(p,u)],[o[0]*Math.cos((t+u)/2),Math.sin((t+u)/2),o[1]*Math.cos((t+u)/2)]);}};
    for(let i=1;i<H.y.length;i++){const [a,p]=H.y[i-1],[b,q]=H.y[i];lip([lerp(H.l,a),p,a],[lerp(H.l,b),q,b],[-1,0]);lip([lerp(H.r,a),p,a],[lerp(H.r,b),q,b],[1,0]);}
    for(const [i,k] of [[0,-1],[H.y.length-1,1]]){const [z,y]=H.y[i];lip([lerp(H.l,z),y,z],[lerp(H.r,z),y,z],[0,k]);if(!far)for(const x of [lerp(H.l,z),lerp(H.r,z)]){const b=new T.Mesh(new T.SphereGeometry(H.th/2,10,8),M.rim);b.position.set(x,y-H.th/2,z);halls.add(b);}face(halls,M.edge,[[lerp(H.l,z),y-H.th,z],[lerp(H.r,z),y-H.th,z],[lerp(H.r,z),y,z],[lerp(H.l,z),y,z]],[0,0,k]);}}
  // The lattice under a vault, between the wall head and the curve.
  const LATTICE=[];
  const under=(H,a,b,[xa,xb],base,k)=>{const cuts=[a,...H.y.map(p=>p[0]).filter(z=>z>a+.05&&z<b-.05),b],x=z=>xa+(xb-xa)*(z-a)/(b-a);for(let i=1;i<cuts.length;i++){const [p,q]=[cuts[i-1],cuts[i]],top=z=>lerp(H.y,z)-H.th;if(!far)LATTICE.push({a:[x(p),p],b:[x(q),q],base,top:[top(p),top(q)],k:[k,0,0]});face(halls,M.lattice,[[x(p),base,p],[x(q),base,q],[x(q),top(q),q],[x(p),top(p),p]],[k,0,0],[[p,base],[q,base],[q,top(q)],[p,top(p)]]);}};
  {
    const [A,B,C3,D,E]=ROOFS,bands=(x,z0,z1,ys)=>{const w=wall([x,z0],[x,z1]);for(const [y0,y1] of ys)w.bar(halls,M.pilaster,0,w.L,y0,y1,0,.06);},belts=[[5.1,6.9],[11.2,12.8]];
    for(const [x0,z0,z1,top,m,H,a,b] of [[-52,-60.7,-42.9,21,M.tile,A,-60.7,-42.9],[-52,-37.5,-19.5,21,M.tile,B,-37.5,-19.5]]){box(halls,m,x0,-28.6,0,top,z0,z1,M.roof);bands(x0,z0,z1,belts);under(H,a,b,[x0,x0],top,-1);under(H,a,b,[-28.6,-28.6],top,1);}
    for(const [z,k,H] of [[-60.7,-1,A],[-19.5,1,B]]){const t=lerp(H.y,z)-H.th;if(!far)LATTICE.push({a:[-52,z],b:[-28.6,z],base:21,top:[t,t],k:[0,0,k]});face(halls,M.lattice,[[-52,21,z],[-28.6,21,z],[-28.6,t,z],[-52,t,z]],[0,0,k],[[0,21],[23.4,21],[23.4,t],[0,t]]);}
    box(halls,M.concrete,-51.95,-28.65,0,25.3,-43,-37.4,M.roof);
    // grey piers at the corners of the two large halls (2019-06)
    for(const z of [-60.7,-43.5,-37.5,-20.1])wall([-52,z],[-52,z+.6]).bar(halls,M.pilaster,0,.6,0,21,0,.10);
    {const w=wall([-28.6,-60.7],[-52,-60.7]);for(const a of [0,11.4,22.8])w.bar(halls,M.pilaster,a,a+.6,0,21,0,.10);for(const [y0,y1] of belts)w.bar(halls,M.pilaster,0,w.L,y0,y1,0,.06);w.pane(halls,M.entry,20.2,21.9,.07,4.6,.03);}
    box(halls,M.tile,-42.7,-15,0,16.2,-15.1,3,M.roof);box(halls,M.tile,-33.7,-15,0,16.2,3,7.5,M.roof);bands(-42.7,-15.1,3,belts);under(C3,-15.1,3,[-42.7,-42.7],16.2,-1);under(C3,-15.1,3,[-15.2,-15.2],16.2,1);
    box(halls,M.tile,-33.7,-14.8,0,15.2,7.4,25.5,M.roof);bands(-33.7,7.5,25.5,belts);under(D,7.5,25.5,[-33.7,-33.7],15.2,-1);under(D,7.5,25.5,[-15,-15],15.2,1);
    prism(halls,M.tile,[[-28.8,28.3],[-25.1,48],[-14.9,48],[-14.9,28.3]],0,14,M.roof);under(E,28.7,48,[-28.7,-25.1],14,-1);under(E,28.7,48,[-15,-15],14,1);
    for(const [z,k,H,x0,x1,base] of [[-15.1,-1,C3,-42.7,-15.2,16.2],[3,1,C3,-42.7,-15.2,16.2],[7.5,-1,D,-33.7,-15,15.2],[25.5,1,D,-33.7,-15,15.2],[28.8,-1,E,-28.7,-15,14],[48,1,E,-25.1,-15,14]]){const t=lerp(H.y,z)-H.th;face(halls,M.tile,[[x0,base,z],[x1,base,z],[x1,t,z],[x0,t,z]],[0,0,k]);}
    // free-standing stone walls
    for(const [top,p] of [[18.4,[[-52,-58.6],[-53.9,-58.6],[-55,-56.5],[-56.5,-52.9],[-57.5,-49.2],[-58.2,-44.2],[-52,-44.2]]],[18.2,[[-52.2,-36],[-58.1,-36],[-58.1,-34.4],[-57.6,-30.9],[-56.5,-26.8],[-55.6,-24.4],[-54,-21.6],[-52.1,-21.6]]],[15.5,[[-42.7,-13.5],[-49.1,-13.5],[-48.8,-9.7],[-47.8,-5.3],[-47,-2.9],[-46.1,-.7],[-44.9,1],[-42.8,1]]],[12.7,[[-33.8,8.2],[-40.1,8.9],[-40.2,10.4],[-39.3,15.7],[-38.2,18.9],[-37.4,20.7],[-35.9,23.2],[-33.6,23.2]]]])prism(halls,M.shield,p,0,top);
    for(const [x0,x1,z0,z1] of [[-57.9,-52,-44.2,-42.9],[-57.8,-52,-37.6,-36],[-53.6,-52,-21.6,-19.6],[-48.9,-42.6,-15.1,-13.5],[-44.7,-42.6,1,2.9],[-39.8,-33.6,7.5,8.6],[-35.7,-33.6,23.2,25.5]])for(const [y0,y1] of belts)if(y1<(x0<-45?18:14))box(halls,M.pilaster,x0+.25,x1,y0,y1,z0,z1,M.pilaster);
    // grey towers, a latticed slit in each
    for(const [x,x1,a,b,top] of [[-60.8,-52,-42.9,-37.6,23.3],[-52.1,-24,-19.6,-15.1,20.2],[-42.8,-33.7,2.9,7.5,17.3],[-33.7,-28.8,25.5,29.9,14.9],[-25.1,-15,48,52.4,11.6]]){const w=wall([x,a],[x,b]);w.cut(halls,M.pilaster,0,w.L,0,top,[{a:.75,b:w.L-.75,y0:2.4,y1:top-1.8,d:.5,m:M.slot}]);
      wall([x1,a],[x,a]).pane(halls,M.pilaster,0,x1-x,0,top);wall([x,b],[x1,b]).pane(halls,M.pilaster,0,x1-x,0,top);flat(halls,M.concrete,rect(x,x1,a,b),top);}
    // the lower strip between the galleries and the long block, with its plant
    box(halls,M.concrete,-15.1,X0+.1,0,18,Z0,25.5,M.roof);box(halls,M.concrete,-15.1,X0+.1,0,12.4,25.4,52,M.roof);box(halls,M.steel,-10.1,-8.4,12.4,12.7,29.9,47.1,null);flat(halls,M.blue,rect(-10,-8.5,30,47),12.72);box(halls,M.concrete,-11.3,X0+.1,0,ROOF,51.9,56.9,M.roof);
    for(const [a,b,h] of [[-14,-9,2.3],[-6,-2,2.6],[1,5,2.2],[9,14,2.6],[17,21,1.9]])box(halls,M.plant,-14,-12,17.9,18+h,a,b);
  }

  // ---- north: the half-round stair, the lifts, the wall with the name on Science Museum Road, the courtyard
  {
    drum(north,M.shield,-20.1,-60.8,9.75,0,15.7,pi/2,1.5*pi,far?14:28);drum(north,M.edge,-20.1,-60.8,9.9,15.7,18.4,pi/2,1.5*pi,far?14:28);disc(north,M.roof,-20.1,-60.8,0,9.9,18.3,UP,pi/2,1.5*pi,far?14:28);
    const court=[[-5.5,-50.8],[-10.8,-50.8],[-24,-37.5]],arc=[[-5.5,-50.8],[-3.5,-46.7],[-1,-43],[.9,-40.9],[3.2,-38.8],[6.9,-36.3],[11,-34.4],[13.1,-33.7],[15.9,-33.1],[20.2,-32.7]];
    prism(north,M.pale,[[-28.6,-60.7],[-10.6,-60.7],[-10.6,-50.8],...court.slice(1),[-24,-15.1],[-28.6,-15.1]],0,21,M.roof);
    const back=wall([.7,-60.7],[-10.6,-60.7]);back.cut(north,M.concrete,0,back.L,0,23.5,[...[[.3,4.6],[13.1,17],[18.6,22.3]].flatMap(([y0,y1])=>[[1.3,7.4]].map(([a,b])=>({a,b,y0,y1,d:.3,m:M.tile}))),...[[.3,4.4],[6.8,10.8]].map(([y0,y1])=>({a:1.3,b:7.4,y0:y0===.3?4.9:y0+1,y1:y0===.3?6.6:y1+1,d:.3,m:M.tile})),...[.4,5.6,11.6,17.6].map(y=>({a:8.1,b:9.1,y0:y,y1:y+4.6,d:.4,m:M.stairs}))].filter((h,i,l)=>!l.some((o,j)=>j<i&&o.a<h.b&&h.a<o.b&&o.y0<h.y1&&h.y0<o.y1)));
    const slot=wall([.7,-55.9],[.7,-60.7]);slot.cut(north,M.concrete,0,slot.L,0,23.5,[.4,6.4,12.4,18.4].map(y=>({a:1.1,b:3.7,y0:y,y1:y+4.2,d:.4,m:M.stairs})));
    prism(north,M.pale,[[-10.6,-60.7],[.7,-60.7],[.7,-50.8],[-10.6,-50.8]],0,23.5,M.roof,(p,q)=>p[1]===-60.7&&q[1]===-60.7||p[0]===.7&&q[0]===.7);
    box(north,M.tile,-11.1,-6.1,23.4,26.1,-60.6,-55.6,M.roof);
    // the lens: straight tiled wall outside, curved wall to the courtyard, its roof sunk 6 m with plant between beams
    const S=wall([21.5,-38.3],[3,-56.8]),L=S.L,slit=y=>Array.from({length:10},(_,i)=>({a:7.0+i*1.27,b:7.0+i*1.27+1.27,y0:y,y1:y+.88,d:.12,m:i%2?M.vent:M.edge}));
    S.cut(north,M.tile,0,L,0,23.8,[...slit(3.75),...slit(9.6),...slit(15.5),{a:2,b:3.1,y0:.06,y1:2.5,d:.15,m:M.door},{a:3.3,b:4.4,y0:.06,y1:2.5,d:.15,m:M.door},{a:20.2,b:21.4,y0:.3,y1:3.3,d:.15,m:M.door},{a:21.9,b:24.1,y0:.3,y1:3.3,d:.15,m:M.door}]);
    brand(north,M.ink,S,7.5,19.4,19.2,1.04,.06,.10);{const q=S.at(13.45,18.55,0);ENGLISH.push({at:q,turn:Math.atan2(S.n[0],S.n[1]),height:.86,width:11.7,colour:"#23272b",off:.06,depth:.09});}
    wall([3,-56.8],[2.1,-55.9]).pane(north,M.tile,0,1.28,0,23.8);wall([2.1,-55.9],[.7,-55.9]).pane(north,M.tile,0,1.4,0,23.8);
    const lens=[[.7,-55.9],[2.1,-55.9],[3,-56.8],[21.5,-38.3],[20.5,-37.3],[20.2,-32.7],...arc.slice(0,-1).reverse(),[.7,-50.8]];
    for(let i=1;i<arc.length;i++){const w=wall(arc[i-1],arc[i]);w.pane(north,M.pale,0,w.L,0,23.8);w.bar(north,M.concrete,0,w.L,22.9,23.8,-.5,.05);}S.bar(north,M.tile,0,L,17.6,23.8,-.5,-.01);
    flat(north,M.roof,lens,17.7);for(const [a,b] of [[[4.6,-53.9],[.9,-41.9]],[[9.4,-49.1],[5,-38.6]],[[14,-44.5],[10.6,-35.6]],[[17.8,-40.9],[15.6,-34.1]]])rod(north,M.concrete,[a[0],23.3,a[1]],[b[0],23.3,b[1]],.8);
    for(const [x,z,w,d] of [[2.5,-48,3,2.4],[7,-44,4,2.6],[11.5,-40,3,3],[15.5,-38,2.4,3.4]])box(north,M.plant,x,x+w,17.6,20.6,z,z+d);
    // glazed corner stair between the lens and the wing
    for(const w of [wall([25.4,-36],[20.6,-36]),wall([25.4,-29.3],[25.4,-36])]){w.cut(north,M.concrete,0,w.L,0,23.5,[{a:.6,b:w.L-.6,y0:.4,y1:22.3,d:.3,m:M.stairs}]);}
    flat(north,M.roof,rect(20.2,25.4,-36,-29.3),23.4);wall([20.6,-36],[20.5,-37.3]).pane(north,M.concrete,0,1.3,0,23.5);
    // courtyard: lawn, a glazed bridge across it
    flat(ground,M.lawn,[[-24,-15.8],[20.2,-15.8],[20.2,-32.7],...arc.slice(0,-1).reverse(),[-10.8,-50.8],[-24,-37.5]],.12);
    const w=wall([20.2,-32.7],[20.2,-15.8]);w.pane(north,M.pale,0,w.L,0,ROOF);for(const [x,a,b] of [[7.2,Z0,-37],[3.2,-37,Z0]])wall([x,a],[x,b]).pane(north,M.stairs,0,Math.abs(a-b),6.9,10.4);flat(north,M.steel,rect(3.2,7.2,-37,Z0),10.4);flat(north,M.pale,rect(3.2,7.2,-37,Z0),6.9,DOWN);
  }

  // ---- the wing between the terrace and Science Museum Road
  {
    const Xa=15.8,Xe=57,Zs=3,Zn=-29.3,S=wall([Xa,Zs],[Xe,Zs]),x=v=>v-Xa;
    S.cut(wing,M.pale,0,S.L,13.7,ROOF,[{a:x(16.6),b:x(20.4),y0:13.7,y1:16.6,d:2.6},{a:x(52.4),b:x(56.4),y0:13.7,y1:16.6,d:.4,m:null},{a:x(20.4),b:x(52.3),y0:13.7,y1:16.6,d:.02,m:M.tile},...Array.from({length:9},(_,i)=>({a:x(16.75+4.49*i),b:x(20.65+4.49*i),y0:18.35,y1:22.2,d:.25,m:far?M.louvre:M.entry}))]);
    flat(wing,M.deep,rect(Xa,20.4,Zs-2.6,Zs),13.78);
    // eave: a round metal lip on a thin slab
    const lip=(g,m,a,b,z,y,r,k=6)=>{for(let i=0;i<k;i++){const t=pi/2-pi*i/k,u=pi/2-pi*(i+1)/k,P=[[z+r*Math.cos(t),y+r*Math.sin(t)],[z+r*Math.cos(u),y+r*Math.sin(u)]];face(g,m,[[a,P[0][1],P[0][0]],[b,P[0][1],P[0][0]],[b,P[1][1],P[1][0]],[a,P[1][1],P[1][0]]],[0,Math.sin((t+u)/2),Math.cos((t+u)/2)]);}};
    box(wing,M.panel,15.2,57.6,23.7,24.5,1.9,3.35);lip(wing,M.panel,15.2,57.6,3.35,24.1,.4);
    // the glazed gallery in front and the open walk below it
    const G=wall([X1,7.5],[Xe,7.5]);G.pane(wing,M.pale,0,4.6,9.9,13.7);G.pane(wing,M.strip,4.6,G.L,9.9,13.7);flat(wing,M.pale,rect(X1,Xe-.3,Zs,7.2),12.5);wall([Xe,7.2],[X1,7.2]).pane(wing,M.pale,0,Xe-X1,12.5,13.7);flat(wing,M.edge,rect(X1,Xe,7.2,7.5),13.7);flat(wing,M.pale,rect(X1,Xe,Zs,7.5),9.55,DOWN);
    lip(wing,M.panel,X1,Xe,7.5,9.72,.18);wall([Xe,7.5],[Xe,Zs]).pane(wing,M.strip,0,4.5,9.9,13.7);box(wing,M.edge,X1,Xe,13.55,13.8,7.4,7.62);
    const shop=wall([X1,Zs+.2],[Xe,Zs+.2]);shop.pane(wing,M.shutter,0,shop.L,DECK,9.55);flat(wing,M.grey2,rect(X1,Xe,Zs,7.5),DECK);
    for(let i=0;i<8;i++){const q=18+5.35*i;box(wing,M.pale,q-.2,q+.2,DECK,9.55,6.5,6.9);}
    wall([X1,7.5],[Xe,7.5]).pane(wing,M.tile,0,52.3-X1,0,DECK);
    // Science Museum Road side: recess at the street, two rows of tiled panels, then the arched windows
    const E=wall([Xe,7.5],[Xe,Zn]),z=v=>7.5-v,bay=[[2.4,-1.8],[-2.4,-6.4],[-7,-11],[-11.6,-15.3]],top=[[-16.3,25.3],[-13.6,26],[-9,26.5],[-5,26.6],[0,25.9],[3.5,24.4]];
    E.cut(wing,M.concrete,z(3),z(Zn),5.2,18.5,[...bay.flatMap(([a,b],i)=>[[7,11],[12.8,16.6]].map(([y0,y1],k)=>i===0&&k?{a:z(a),b:z(b),y0,y1,d:.5,m:null}:{a:z(a),b:z(b),y0,y1,d:.2,m:M.tile})),{a:z(-15.9),b:z(-19.7),y0:12.8,y1:16.6,d:.2,m:M.tile},{a:z(-20.3),b:z(-28.8),y0:12.8,y1:16.6,d:.2,m:M.tile},{a:z(-15.9),b:z(-19.7),y0:7,y1:11,d:.6,m:null},{a:z(-20.3),b:z(-28.8),y0:7,y1:11,d:.6,m:null}]);
    E.cut(wing,M.concrete,z(-15.3),z(Zn),18.5,ROOF,[[-15.9,-19.9],[-20.5,-24.4],[-25,-28.8]].map(([a,b])=>({a:z(a),b:z(b),y0:18.7,y1:22.3,d:.3,m:M.grey})));
    vaultEdge=q=>lerp(top,q);const zs=[3,...bay.flat()],hi=q=>lerp(top,q)-.15;for(let i=1;i<zs.length;i++){const [a,b]=[zs[i-1],zs[i]],open=i%2===0;if(open){for(let k=0;k<3;k++){const p=a+(b-a)*k/3,q=a+(b-a)*(k+1)/3;face(wing,M.grey,[[Xe-.3,18.5,p],[Xe-.3,18.5,q],[Xe-.3,hi(q)-.9,q],[Xe-.3,hi(p)-.9,p]],[1,0,0],[[-p,18.5],[-q,18.5],[-q,hi(q)-.9],[-p,hi(p)-.9]]);face(wing,M.concrete,[[Xe,hi(p)-.95,p],[Xe,hi(q)-.95,q],[Xe,hi(q),q],[Xe,hi(p),p]],[1,0,0]);}}else box(wing,M.concrete,Xe-.5,Xe,18.5,Math.min(hi(a),hi(b)),b,Math.min(a,2.96));}
    // two terraces 4.7 m deep, each open on two sides (official model; 2022-02): the corner on the third row and the two bays on the second
    flat(wing,M.grey2,rect(52.36,Xe-.02,-1.78,Zs-.02),12.84);flat(wing,M.pale,rect(52.36,Xe-.02,-1.78,Zs-.02),16.58,DOWN);wall([52.36,Zs],[52.36,-1.8]).pane(wing,M.pale,0,4.8,12.8,16.6);wall([52.36,-1.79],[Xe-.02,-1.79]).pane(wing,M.pale,0,4.6,12.8,16.6);box(wing,M.shutter,52.38,52.75,12.84,14.95,-1.2,-.1);
    flat(wing,M.grey2,rect(52.3,Xe-.02,Zn+.02,-15.72),7.04);flat(wing,M.pale,rect(52.3,Xe-.02,Zn+.02,-15.72),10.97,DOWN);wall([52.3,-15.7],[52.3,Zn]).pane(wing,M.shaded,0,13.6,7,11);wall([Xe-.02,-15.72],[52.3,-15.72]).pane(wing,M.shaded,0,4.68,7,11);
    // the recess: back wall, columns, soffit
    const B=wall([52.3,Zs],[52.3,Zn]);B.cut(wing,M.pale,0,B.L,0,5.2,[{a:17,b:31,y0:.3,y1:4.6,d:.3,m:M.dark}]);flat(wing,M.pale,rect(52.3,Xe,Zn,Zs),5.2,DOWN);for(const q of [-16,-20.4,-29])box(wing,M.pale,Xe-.6,Xe,0,5.2,q,q+.6);box(wing,M.pale,Xe-1.7,Xe,0,3.1,-5.8,-1.8);
    wall([52.3,7.5],[Xe,7.5]).pane(wing,M.concrete,0,4.7,0,DECK);
    // back, towards the north
    // from the official elevation: a band of louvres over every panel of tile, a tall recess at x 34.5 to 38.4, doors and windows at the street
    const N=wall([Xe,Zn],[25.4,Zn]),n=v=>Xe-v,o=(a,b,y0,y1,d,m,side)=>({a:n(a),b:n(b),y0,y1,d,m,side});
    N.cut(wing,M.concrete,0,N.L,.3,ROOF,[...[[56.35,52.54],[51.8,48.1],[47.36,43.57],[42.9,39],[38.4,34.5],[33.85,30],[29.3,25.6]].map(([a,b])=>o(a,b,18.3,22.05,.3,M.grey)),
      o(56.35,48.1,12.75,16.55,.2,M.tile),o(47.36,39,12.75,16.55,.2,M.tile),o(33.85,30,12.75,16.55,.3,M.grey),o(29.3,25.6,12.75,16.55,.3,M.grey),
      o(56.4,52.35,7.1,10.9,.6,null),o(52.2,48.05,7.1,10.9,.2,M.tile),o(47.4,39.1,7.1,10.9,.2,M.tile),o(38.4,34.5,7.1,16.55,2.4,M.shaded,M.shaded),o(33.7,25.6,7.1,10.9,.2,M.tile),
      o(56.4,52.4,.3,5.2,.6,null),o(52.25,48.05,.7,6.3,.2,M.tile),o(47.35,40.3,.7,6.3,.2,M.tile),o(39.45,34.5,.7,6.3,.2,M.tile),o(33.8,25.6,.7,6.3,.2,M.tile)]);
    for(const [a,b,y0,y1] of [[56.3,52.5,15.75,16.53],[51.85,48.15,15.75,16.53],[47.3,43.5,15.75,16.53],[42.95,39.05,15.75,16.53],[51.8,48.1,10.05,10.88],[47.35,43.6,10.05,10.88],[42.9,39.15,10.05,10.88],[33.65,29.9,10.05,10.88],[29.1,25.65,10.05,10.88],[52.2,48.1,5.3,6.27],[47.3,40.35,5.3,6.27],[39.4,34.55,5.3,6.27],[33.75,25.65,5.3,6.27]])N.bar(wing,M.vent,n(a),n(b),y0,y1,-.2,-.1);
    for(const [a,b] of [[52.5,51.84],[43.53,42.94],[29.96,29.34]])N.pane(wing,M.tile,n(a),n(b),18.3,22.05,.035);N.pane(wing,M.tile,n(29.96),n(29.34),12.75,16.55,.035);
    for(const [a,b] of [[52.15,49],[38.35,34.6]]){N.bar(wing,M.panel,n(a),n(b),4.1,4.95,-.2,-.13);N.pane(wing,M.dark,n(a),n(b),2.05,4.1,-.17);}
    for(const [a,b] of [[47.1,45.9],[42.9,41.75],[33.45,32.1],[28.5,27.2]]){N.bar(wing,M.door,n(a),n(b),.7,3.8,-.2,-.12);N.bar(wing,M.frameGrey,n(a)-.1,n(b)+.1,3.82,3.9,-.2,.1);}for(const [a,b] of [[44.4,43.2],[30.4,29]])N.bar(wing,M.vent,n(a),n(b),1.05,1.7,-.2,.02);
    flat(wing,M.roof,rect(20.2,Xe-.5,Zn+.8,Zs-.5),18.1);for(const q of [rect(Xe-.5,Xe,Zn,-15.5),rect(25.4,Xe,Zn,Zn+.5),rect(20.2,Xe,Zs-.5,Zs)])flat(wing,M.concrete,q,ROOF);
    wall([20.2,Zs-.5],[Xe,Zs-.5]);face(wing,M.pale,[[Xa,18.1,Zs-.5],[Xe,18.1,Zs-.5],[Xe,ROOF,Zs-.5],[Xa,ROOF,Zs-.5]],[0,0,-1]);
    for(const [a,b,c,d,h] of [[45,48.3,-9,1,3.6],[51.5,55,-9,1,3.6],[44,47.5,-28,-17,3],[51.5,55,-28,-17,3.4],[24.8,30,-12,-7,3],[35,38,-4,1,1.8]])box(wing,M.plant,a,b,18,18.1+h,c,d);
    // vaults over the plant: the large one is an open lattice (official model; light comes through it in 2022-02)
    const main=[[-29.7,27.6],[-25.9,28.7],[-21.1,29.2],[-16,28.6],[-12,27.4],[-9.5,26.3]],RIBS=[24.8,29.4,34,38.6,43.2,47.9],vault=(t,a,b,ribs,step,solid=[])=>{
      for(const q of ribs)for(let i=1;i<t.length;i++)rod(wing,M.lip,[q,t[i-1][1],t[i-1][0]],[q,t[i][1],t[i][0]],q===ribs[0]||q===ribs.at(-1)?.75:.35);
      const n=Math.round((t.at(-1)[0]-t[0][0])/step);for(let i=0;i<=n;i++){const q=t[0][0]+(t.at(-1)[0]-t[0][0])*i/n;box(wing,M.lip,a,b,lerp(t,q)-.12,lerp(t,q)+.14,q-.11,q+.11);}
      for(const [u,v] of solid)for(let i=1;i<t.length;i++)for(const [m,h,o] of [[M.sheet,.34,UP],[M.soffit,-.16,DOWN]])face(wing,m,[[u,t[i-1][1]+h,t[i-1][0]],[v,t[i-1][1]+h,t[i-1][0]],[v,t[i][1]+h,t[i][0]],[u,t[i][1]+h,t[i][0]]],o);};
    vault(main,24.6,48.4,RIBS,4.8);for(const q of RIBS)for(const s of [-29,-20.5,-10.3])box(wing,M.concrete,q-.25,q+.25,18.1,lerp(main,s),s-.25,s+.25);
    for(let q=-20;q<=-10;q+=far?1.1:.55)box(wing,M.cream,29.4,38.6,lerp(main,q)+.10,lerp(main,q)+.16,q-.16,q+.16);   // one bay of slats
    // the two outer vaults: a broad metal lip outside, the rest an open frame (official roof, 2022-02)
    vault(top,14.4,20.8,[14.6,20.6],2.4,[[14.3,15.5]]);vault(top,51.9,58.4,[52.1,58.2],2.4,[[57.1,58.5]]);box(wing,M.rim,14.9,57.8,25,25.6,-16.3,-15.5);
    for(const [u,v,k] of [[14.3,14.3,-1],[58.5,58.5,1]])for(let i=1;i<top.length;i++)face(wing,M.rim,[[u,top[i-1][1]-.16,top[i-1][0]],[v,top[i][1]-.16,top[i][0]],[v,top[i][1]+.34,top[i][0]],[u,top[i-1][1]+.34,top[i-1][0]]],[k,0,0]);
    for(const q of [-9.5,-5.5,-1.5,2.5])box(wing,M.concrete,20.8,51.9,22.9,23.5,q-.2,q+.2);   // concrete beams over the plant
  }

  // ---- the terrace on the museum's own side: paving, covered walk, screen and canopy of the entrance, three pavilions
  {
    wall([24,Z1],[24,7.5]).pane(terrace,M.concrete,0,Z1-7.5,0,DECK);
    { // black granite bands about five metres apart; between them red-brown tile with grey fields laid in (2021-04, 2026-10)
      const y=DECK+.03,ZS=[7.5,8.2,19,19.7,31.6,32.3,44.9,45.6,55,55.7,Z1],flatten=(m,x0,x1,z0,z1)=>flat(terrace,m,rect(x0,x1,z0,z1),y);
      flatten(M.grey2,X1,20.9,7.5,Z1);flatten(M.granite,20.9,21.6,7.5,Z1);for(let i=1;i<ZS.length;i++){const [a,b]=[ZS[i-1],ZS[i]];if(b-a<1){flatten(M.granite,21.6,24,a,b);continue;}
        if(a===32.3){flatten(M.brick,21.6,24,a,b);continue;}const c=(a+b)/2;flatten(M.brick,21.6,24,a,a+1.1);flatten(M.brick,21.6,24,b-1.1,b);flatten(M.brick,21.6,22.6,a+1.1,b-1.1);flatten(M.grey2,22.6,24,a+1.1,c-1.2);flatten(M.grey2,22.6,24,c+1.2,b-1.1);flatten(M.brick,22.6,24,c-1.2,c+1.2);}
      flatten(M.grey2,X1,17.2,Z1,91);}
    for(const [a,b] of [[7.6,34.8],[42.4,91]]){box(terrace,M.edge,X1,15.1,9.1,9.8,a,b);const k=5;for(let i=0;i<k;i++){const t=pi/2-pi*i/k,u=pi/2-pi*(i+1)/k;face(terrace,M.edge,[[15.1+.35*Math.cos(t),9.45+.35*Math.sin(t),a],[15.1+.35*Math.cos(t),9.45+.35*Math.sin(t),b],[15.1+.35*Math.cos(u),9.45+.35*Math.sin(u),b],[15.1+.35*Math.cos(u),9.45+.35*Math.sin(u),a]],[1,0,0]);}
      for(let q=a+.5;q<b;q+=(b-a-.9)/Math.round((b-a)/4.4))box(terrace,M.pale,14.5,14.85,DECK,9.1,q-.18,q+.18);}
    // Glass screen on a steel frame: 9.8 m wide, eight rows of .975; fields .6, two of 1, the door, two of 1, .6 (counted on 2021-04).
    // The lower five rows are behind exhibition boards since 2026-10; above them the glass is a dull beige mirror.
    const P=wall([21,43.5],[21,33.7]),[o0,o1]=[2.6,7.2],FIELDS=[.6,1.6,2.6,3.6,4.58,5.22,6.2,7.2,8.2,9.2],head=12.95;
    for(const [a,b,y0,y1] of [[0,o0,DECK,14.9],[o1,9.8,DECK,14.9],[o0,o1,head,14.9]])P.pane(terrace,M.screen,a,b,y0,y1);
    for(const t of FIELDS)P.bar(terrace,M.joint,t-.028,t+.028,t>o0-.1&&t<o1+.1?head:12.05,14.9,-.01,.025);for(const y of [12.95,13.925])P.bar(terrace,M.joint,0,9.8,y-.028,y+.028,-.01,.022);
    P.bar(terrace,M.plate,o0,o1,11,head,-.06,.05);for(const [a,b] of [[.02,o0-.04],[o1+.04,9.78]])P.bar(terrace,M.poster,a,b,DECK+.07,12.05,.04,.10);
    for(const t of [o0,o1])P.bar(terrace,M.steel,t-.05,t+.05,DECK,11,-.05,.06);P.bar(terrace,M.steel,o0,o1,10.94,11.02,-.05,.065);
    brand(terrace,M.name,P,2.65,7.13,11.4,.42,.05,.07);ENGLISH.push({at:P.at(4.87,11.22,.05),turn:pi/2,height:.37,width:4.09,colour:"#c4b6a7",off:.02,depth:.06});
    for(const t of [.06,o0-.25,o1+.25,9.74]){for(const d of [-.12,-.9])tube(terrace,M.steel,P.at(t,DECK,d),P.at(t,d<-.5?13.8:14.9,d),.065);for(let y=DECK+.1,i=0;y<13;y+=1.5,i++)tube(terrace,M.steel,P.at(t,y,i%2?-.12:-.9),P.at(t,y+1.5,i%2?-.9:-.12),.04);}
    for(const y of [12.95,13.9,14.9])rod(terrace,M.steel,P.at(0,y,-.12),P.at(9.8,y,-.12),.09);for(const [a,b] of [[.1,2.4],[7.4,9.7],[2.6,4.9],[4.9,7.2]])rod(terrace,M.steel,P.at(a,12.95,-.2),P.at(b,14.8,-.2),.07);
    // The canopy bends like a bow across the door and rises a little outwards; a round tube runs along its three free edges (2026-10).
    {const A=o0-.1,B=o1+.1,D=2.3,k=far?8:22,q=(t,d,h=0)=>P.at(A+(B-A)*t,12.05+.13*d+.6*Math.sin(pi*t)+h,d);
      for(let i=0;i<k;i++){const a=i/k,b=(i+1)/k;face(terrace,M.canopy,[q(a,.05,.14),q(b,.05,.14),q(b,D,.14),q(a,D,.14)],UP);face(terrace,M.canopy,[q(a,.05),q(b,.05),q(b,D),q(a,D)],DOWN);tube(terrace,M.canopy,q(a,D,.05),q(b,D,.05),.1);}
      for(const t of [0,1])tube(terrace,M.canopy,q(t,.05,.05),q(t,D+.08,.05),.1);}
    // The covered way from the screen to the doors: a glazed roof on four trusses that grow thin towards the screen (2021-04, 2026-10; frontal photograph).
    {const roof=x=>11.8+(x-12)*.03;face(terrace,M.link,[[X1,roof(X1),43.5],[20.9,roof(20.9),43.5],[20.9,roof(20.9),33.7],[X1,roof(X1),33.7]],UP,[[0,0],[8.9,0],[8.9,9.8],[0,9.8]]);for(let x=12.5;x<20.9;x+=far?1.8:.9)rod(terrace,M.steel,[x,roof(x)-.05,33.7],[x,roof(x)-.05,43.5],.08);
      for(const z of [43.3,40.6,36.6,33.9]){const t=(a,b,r=.05)=>tube(terrace,M.steel,[...a,z],[...b,z],r);t([12.1,roof(12.1)-.1],[20.8,roof(20.8)-.1],.06);t([13,11],[16.4,11.05],.06);t([16.4,11.05],[20.8,11.9],.06);t([12.1,11.7],[13,11]);t([13,11],[13,11.75]);t([16.4,11.05],[16.4,11.85]);t([13,11],[16.4,11.82],.035);}
      for(const [x,y] of [[13,11],[16.4,11.05]])rod(terrace,M.steel,[x,y,33.9],[x,y,43.3],.055);for(const [z,k] of [[42.24,-1],[34.96,1]]){box(terrace,M.pale,12.9,13.18,8.95,11.75,z-.14,z+.14);box(terrace,M.pale,12.9,13.7,8.95,9.3,z-.14,z+.14);}}
    for(const z of [72.4,49.9,27.3]){const [a,b,c,d]=[15.9,20.85,z-2.45,z+2.45];box(terrace,M.pale,a,b,12.05,12.5,c,d,M.edge);for(const x of [a,b-.3])for(const s of [c,d-.3])box(terrace,M.pale,x,x+.3,DECK,12.05,s,s+.3);
      for(const s of [c,d-.15])box(terrace,M.pale,a,b,9.1,9.7,s,s+.15);const q=[[a+1.5,c+1.5],[b-1.5,c+1.5],[b-1.5,d-1.5],[a+1.5,d-1.5]],t=[(a+b)/2,13.35,z];for(let i=0;i<4;i++){const u=q[i],v=q[(i+1)%4];face(terrace,M.screen,[[u[0],12.5,u[1]],[v[0],12.5,v[1]],t],UP);rod(terrace,M.steel,[u[0],12.5,u[1]],t,.07);}}
    for(const z of [49.25,26.65]){box(terrace,M.steel,20.9,21.3,DECK+.3,12.3,z-2.05,z+2.05);wall([21.34,z+1.9],[21.34,z-1.9]).pane(terrace,M.poster,0,3.8,DECK+.5,12.1);}
    // the red wall beside the forecourt and the covered walk on it
    const Q=wall([X1,91],[X1,Z1]);Q.pane(terrace,M.red,0,Q.L,0,7.55);box(terrace,M.red,X1,X1+.3,DECK,7.55,Z1,91);face(terrace,M.red,[[17.2,0,Z1],[17.2,0,91],[17.2,DECK,91],[17.2,DECK,Z1]],[1,0,0]);face(terrace,M.red,[[X1,0,91],[17.2,0,91],[17.2,DECK,91],[X1,DECK,91]],[0,0,1]);
    wall([X1,Z1],[24,Z1]).pane(terrace,M.red,5.2,12,0,DECK);
  }

  // ---- forecourt and planting
  {
    const plot=[[-.6,108.6],[X1,100],[X1,87],[X1,-15],[-80,-15],[-79.8,-39.9],[-74.7,-55.1],[-62.7,-66.9],[-14.1,-88.8],[9.2,-52.6],[22.1,-41.1],[62,-41.1],[62,3],[X1,3],[X1,-14],[-76,-14],[-68.3,-.2],[-43.3,44.4],[-10.9,98.4]];
    flat(ground,M.light,[[-.6,108.6],[X1,100],[X1,70.45],[-6.65,70.45],[-6.65,57],[-35.6,57],[-10.9,98.4]],.06);flat(ground,M.light,rect(1.6,5.8,68.7,70.45),.06);
    flat(ground,M.walk,[[-35.6,57],[-9,57],[-9,0],[-68,0],[-43.3,44.4]],.07);flat(ground,M.walk,[[-68,0],[-9,0],[-9,-62],[-69,-61],[-74.7,-55.1],[-79.8,-39.9],[-76.8,-19.1],[-76,-14]],.07);
    const PLOTS=[[[-65.5,-58.5],[-72.6,-53.2],[-76.8,-40.5],[-75.2,-26],[-69.8,-26],[-67.4,-40],[-64.6,-51]],[[-73.6,-20.5],[-73,-12],[-66.4,-1],[-58.2,-1],[-60.5,-12],[-65.4,-20.5]],[[-63.4,3.5],[-50.6,24],[-44.2,24],[-46,14],[-52,3.5]],[[-47.8,28.5],[-36.5,48],[-30.8,48],[-36,34],[-40.2,28.5]]];
    BEDS.push(...PLOTS);for(const b of BEDS)prism(ground,far?M.hedge:M.lawn,b,0,far?.62:.14,far?M.hedge:M.lawn);
    flat(ground,M.walk,[[-69,-61],[3,-61],[4,-60.6],[-14.1,-88.8],[-62.7,-66.9]],.07);
    flat(ground,M.paving,[[.7,-61],[3,-61],[3,-56.8],[2.1,-55.9],[.7,-55.9]],.05);
    flat(ground,M.paving,[[3,-61],[22,-42],[62,-42],[62,3],[3,3]],.05);
    // rings of dark and light pavers round the circle before the door, radii by two cameras (2022-02, 2026-07)
    const O=[2.7,76.6],side=z=>z<76.6?6.6+(z-70.4)*.07:Math.min(9.1,7.05+(z-76.6)*.27);
    for(const [r0,r1,m] of [[0,1.85,M.band],[3.3,4.1,M.band],[7.2,9.1,M.paving],[9.1,10.3,M.band],[10.3,13.3,M.paving],[13.3,14.4,M.band]])for(let i=0,n=far?48:96;i<n;i++){const j=m===M.paving&&i%2?.16:0,q=[[r0+(r0===7.2?j:0),i],[r1+(r1===13.3?0:0),i],[r1,i+1],[r0+(r0===7.2?j:0),i+1]].map(([s,t])=>[O[0]+s*Math.sin(t*2*pi/n),.1,O[1]+s*Math.cos(t*2*pi/n)]);if(q.every(p=>p[2]>Z1+.1&&p[0]<side(p[2])+.3&&p[0]<X1))face(ground,m,q,UP);}
    const curve=b=>{const n=b.length-(b[0][0]<0?4:2),c=new T.SplineCurve(b.slice(0,n).map(p=>new T.Vector2(...p))).getPoints(far?10:24).map(p=>[p.x,p.y]);return [...c,...b.slice(n)];};
    // beds with a low tiled kerb
    for(const b of [[[-20,57.5],[-18.2,70],[-12.2,78.4],[-9.3,79.9],[-5.6,79.6],[-2.6,77.4],[-.3,74.4],[.9,70.5],[-7,70.5],[-9.2,64.2],[-18.2,62]],[[6.6,70.5],[6.7,73.6],[7.05,76.6],[7.6,79.1],[8.4,81.5],[9,84.5],[9.2,88],[9.3,91],[11.9,91],[11.9,70.5]]]){b.splice(0,b.length,...curve(b));prism(ground,M.kerb,b,0,.38,M.kerb);const c=b.reduce((s,p)=>[s[0]+p[0]/b.length,s[1]+p[1]/b.length],[0,0]),i=b.map(p=>[p[0]+(c[0]-p[0])*.05,p[1]+(c[1]-p[1])*.05]);flat(ground,M.lawn,i,.42);}
    // notice board at the kerb: two posts, a blue head, a cased board below a small roof (2022-02, 2026-07)
    {const w=wall([7.75,79.4],[7.63,82.24]);for(const t of [.08,w.L-.2])w.bar(ground,M.steel,t,t+.12,.06,2.45,-.06,.06);w.bar(ground,M.steel,-.2,w.L+.2,2.45,2.53,-.35,.35);w.bar(ground,M.navy,.08,w.L-.08,2.08,2.42,-.08,.08);w.bar(ground,M.steel,.08,w.L-.08,.95,2.08,-.07,.07);w.pane(ground,M.poster,.2,w.L-.2,1.05,2,.085);}
    const g=window.HK_PROPS.grove({group:plants,seed:"history-museum"},detail);
    // oil palms: three before the tower, ten along the red wall; feet and crowns by two cameras (2022-02, 2026-07)
    [[-7.7,73.5,11.2,6.5],[-5.35,75,5.2,3.1],[-2.5,72.2,5.7,2.6]].forEach(([x,z,h,reach],i)=>g.palm(x,.4,z,h,{kind:"oil",reach,tint:[1.4,1.5,1.12],seed:i+1}));
    [[71,12],[73.3,13.2],[76.4,12.4],[79.7,10.2],[82.3,12.6],[84.1,12],[84.9,14.6],[87.4,13.6],[88.2,12.8],[90,13.4]].forEach(([z,h],i)=>g.palm(i%3===1?10.4:9.6,.4,z,h,{kind:"oil",reach:3.6+(i*7%4)*.2,lean:.02,seed:10+i}));
    g.shrubs([[-17,.42,69],[-12.4,.42,76.8],[-9.3,.42,78.9],[-5.9,.42,78.6],[-3.1,.42,76.6],[-1.1,.42,74],[-.2,.42,71.4]],{height:.75,width:1.1,kind:"green",tint:[.72,.78,.72],seed:3});g.shrubs([[7.3,.42,71.2],[7.4,.42,74],[7.8,.42,77],[8.3,.42,79.4],[9.1,.42,82],[9.6,.42,84.8],[9.8,.42,88],[9.9,.42,90.4]],{height:.75,width:1.1,kind:"green",tint:[.72,.78,.72],seed:4});g.shrubs([[10,.42,71.5],[10.4,.42,80],[11,.42,89.5]],{height:.6,width:1.7,kind:"dark",seed:5});
    for(const [x,z,h] of [[-5,-24,10],[4,-22,9],[13,-25,10]])g.tree(x,.12,z,h,{kind:"slender",spread:7,seed:x+30});
    // Paperbarks before the halls: tall airy crowns on pale peeling trunks (2019-06).
    const PAPER=(x,z)=>[18.2+(Math.abs(x*7+z)%5)*.6,{kind:"melaleuca",spread:5.8+(Math.abs(x*3-z)%4)*.5,lean:.03,tint:[.86,.76,1],fork:.14+(Math.abs(x*5+z)%5)*.055,seed:Math.round(Math.abs(x*7+z))}];
    for(const [x,z] of [[-71.5,-37],[-70.6,-28],[-66.6,-9],[-61,1],[-54,14],[-49,22],[-42,33],[-36.5,42],[-45,-67],[-37.5,-68.5],[-30,-70]])g.tree(x,.08,z,...PAPER(x,z));
    // The row along Science Museum Road, each tree after the photograph of 2022-07: place, height, habit.
    // Heights from the crown tops in that picture; forks: one bent trunk, a pair of stems, or limbs that part low like a U. The tall one is half bare.
    for(const [t,h,spread,fork,thin,lean] of [[10.2,15.7,10.4,.46,.1,.05],[17.2,14.8,9.6,.44,.1,.06],[21.6,15,6.6,.24,.25,.04],[25,16.6,7,.44,.05,.05],[30.6,16.2,10.2,.26,0,.03],[34.4,15.8,8.8,.22,.1,.04],[37,20.4,8.6,.42,.9,.07],[39.6,14.8,8.6,.34,.1,.05],[44,15,9.4,.38,.05,.03],[47.5,13,8.4,.3,.15,.05]])g.tree(21.5-(t-3.8)*.707,.06,-38.3-(t+3.8)*.707,h,{kind:"roadside",spread,fork,thin,lean,tint:[.84,.72,.9],seed:Math.round(50+t*3)});
    // The end of the brick planter that reaches onto this strip of the terrace; the rest of it belongs to the plaza (2017-11, 2021-04, 2022-05).
    {const c=new T.SplineCurve([[24,30.2],[23.1,29.3],[22.6,27],[22.6,24],[22.9,20],[23.4,16],[24,12.6]].map(p=>new T.Vector2(...p))).getPoints(far?10:26).map(p=>[p.x,p.y]),top=c.map(([x,z])=>[Math.min(24,x+.34),z]);let u=0;
      for(let i=1;i<c.length;i++){const [p,q,a,b]=[c[i-1],c[i],top[i-1],top[i]],l=Math.hypot(q[0]-p[0],q[1]-p[1]);face(ground,M.planter,[[p[0],DECK,p[1]],[q[0],DECK,q[1]],[b[0],DECK+.62,b[1]],[a[0],DECK+.62,a[1]]],[-1,.5,0],[[u,0],[u+l,0],[u+l,.7],[u,.7]]);u+=l;}
      flat(ground,M.lawn,[...top,[24,20]],DECK+.58);g.shrubs([[23.5,DECK+.55,28.6],[23.3,DECK+.55,25.5],[23.4,DECK+.55,22]],{height:.8,width:.8,kind:"green",tint:[1.1,1.05,.9],seed:21});g.shrubs([[23.5,DECK+.55,21],[23.75,DECK+.55,15.4]],{height:.9,width:.6,kind:"purple",tint:[1.5,.8,.6],seed:22});
      // one thin young tree behind a dark bush (2022-05; its crown has closed a little by 2026-10)
      g.shrubs([[23.55,DECK+.5,27.3],[23.6,DECK+.5,26.1]],{height:1.5,width:1.1,kind:"dark",seed:23});g.tree(23.5,DECK+.5,26.8,3.8,{kind:"slender",spread:2,thin:.9,leaf:.45,lean:.08,tint:[1.15,.95,.95],seed:26});}
    for(const [x,z,h] of [[-62.6,-57.5,18.4],[-63.4,-54,19.4],[-62.9,-50.2,18],[-18,-76,14]])g.tree(x,.08,z,h,{...PAPER(x,z)[1]});
    g.plant("history-museum");
  }

  {const letters=window.HK_PROPS.lettering({hk,seed:"history-museum"},detail);for(const o of ENGLISH)letters({text:o.height>.8?"Hong   Kong   Museum   of   History":"Hong Kong Museum of History",font:"Futura,'Century Gothic','Avenir Next',Jost,sans-serif",weight:500,...o});letters.finish(front);}
  const GLOW=[];
  if(!far)window.HistoryMuseumClose({T,hk,root,M,std,clad,seam,metal,glass,rooms,GLOW,face,flat,wall,prism,rect,box,drum,disc,ring,rod,lerp,tube,R,UP,DOWN,DECK,X0,X1,Z1,ZB,ROOF,ROOFS,LATTICE,BEDS,vaultEdge,group,groups:{front,bar,halls,north,wing,terrace,ground,plants}});

  // one normal per point, so that a vault reads as a curve
  const round=q=>{const P=q.attributes.position,N=q.attributes.normal,sum=new Map(),key=i=>[P.getX(i),P.getY(i),P.getZ(i)].map(v=>v.toFixed(2)).join();for(let i=0;i<P.count;i++){const k=key(i),v=sum.get(k)??new T.Vector3();v.x+=N.getX(i);v.y+=N.getY(i);v.z+=N.getZ(i);sum.set(k,v);}for(let i=0;i<P.count;i++){const v=sum.get(key(i)).clone().normalize();N.setXYZ(i,v.x,v.y,v.z);}};
  for(const {g,m,p,uv} of sheets.values()){const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.setAttribute("uv",new T.Float32BufferAttribute(uv.flat(),2));q.computeVertexNormals();if(m===M.sheet)round(q);const o=new T.Mesh(q,m);o.castShadow=!m.transparent;o.receiveShadow=true;g.add(o);}
  if(!far){
    root.userData.afterSheets?.();delete root.userData.afterSheets;
    root.userData.setPreviewView=view=>{const dark=view==="night";hk.strength.value=dark?.1:1;rooms.night.value=dark?1:0;for(const [m,a,b] of GLOW)m.emissiveIntensity=dark?b:a;};
  }
  root.userData.detailViews={
    front:{target:[0,11,66],theta:-.05,phi:1.5,distance:46,fieldOfView:50},
    tower:{target:[-11,15,60],theta:-.5,phi:1.52,distance:36,fieldOfView:50},
    terrace:{target:[20,14,30],theta:1.25,phi:1.45,distance:46,fieldOfView:52},
    hall:{target:[36,14,5],theta:.12,phi:1.5,distance:46,fieldOfView:55},
    galleries:{target:[-45,12,-12],theta:-1.45,phi:1.45,distance:85,fieldOfView:45},
    name:{target:[10,13,-48],theta:2.5,phi:1.5,distance:48,fieldOfView:50},
    road:{target:[56,14,-13],theta:1.75,phi:1.5,distance:55,fieldOfView:45},
    roof:{target:[0,15,0],theta:.5,phi:.5,span:150,frameWidth:150},
    night:{target:[0,10,66],theta:-.05,phi:1.5,distance:46,fieldOfView:52,lightScale:[.16,.14,.2]}};
  return root;
};
