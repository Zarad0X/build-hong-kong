// MW Tower · 111 Bonham Strand, Sheung Wan
//
// Metres. +Z is the front on Bonham Strand, +X its east (Lee Man) side, y = 0 the pavement.
// Plan: OpenStreetMap way 1215805535 (7.71 m of street, 15.7 m deep). Heights: building record less 3.2 m
// of street level, and the photographs, whose cameras were solved from the panel grid. Which corner of
// each panel is set back, and which are glass, was read off three rectified photographs (2015, 2020, 2022)
// and checked against a fourth. Sources and what is unverified: studio/landmarks/mw-tower.md.
window.buildMwTower=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name=name;root.add(g);return g;};
  const podium=group("mw-tower_podium"),skin=group("mw-tower_skin"),entrance=group("mw-tower_entrance"),
    tower=group("mw-tower_tower"),roof=group("mw-tower_roof");
  const std=(color,roughness,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});

  const W=7.71,L=W/2,F=7.85,           // half the depth is the street line
    skinZ=F-.22,base=5.39,row=.4763,col=W/10,fold=.14, // 23 half-rows of panels, 10 columns
    top=base+23*row,podiumRoof=14.3,storey=3.008,mainRoof=83.5,crest=90.9,
    towerZ=skinZ-1.65,towerBack=towerZ-9.5;

  // ---- one mesh per material: polygons are gathered here and built at the end
  const sheets=new Map();
  function face(parent,material,points,shade){
    const key=parent.name+material.uuid;
    if(!sheets.has(key))sheets.set(key,{parent,material,p:[],c:[],uv:[]});
    const s=sheets.get(key);
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){
      const q=points[n],c=shade?.[n]??shade;
      s.p.push(...q);s.uv.push(q[0],q[1]);if(c!==undefined)s.c.push(c,c,c);
    }
  }
  // Axis-aligned block from corner to corner; `skip` leaves out faces nobody can see.
  function block(parent,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,...q)=>skip.includes(k)||face(parent,m,q);
    f("f",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("b",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }

  // ---- materials
  const aluminium=std("#b0b4b6",.5,.3,{vertexColors:true}),
    trim=std("#8f9293",.5,.35),joint=std("#17191b",.9),
    render=std("#8f8c86",.92),roofing=std("#8d8b85",.95),stone=std("#d3d2ce",.72),
    dark=std("#3d393a",.36,.35),fin=std("#445368",.72,.08),
    rail=std("#6b6047",.4,.4),paving=std("#5d5f60",.85),steel=std("#a5a4a1",.35,.7),lining=std("#2b2724",1),brushed=std("#b8b1ad",.36,.6);
  // Bronze mirror glass, one skin over windows and floor edges. What it shows depends on the ray: open sky
  // once the reflected ray clears the buildings opposite (`top`), otherwise their fronts in bronze, darker
  // when looked down on. Colours read off the listing picture (up, sky), the 2020 street photograph
  // (oblique, bronze) and the satellite pictures (from above, dark olive bronze).
  function mirror(top,tone,sheen){
    const m=std("#7d6a4c",.16,.3),c=v=>({value:new T.Color(v)});
    hk.shader(m,"mw-tower-mirror-v1",`
      vec3 mn=inverseTransformDirection(normal,viewMatrix);
      vec3 ray=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(hkAtlas?hkEye:cameraPosition));
      vec2 cell=vec2((hkPos.x+1.59)/2.42,(hkPos.y-14.3)/3.008),span=fwidth(cell);
      float near=1.-smoothstep(.12,.5,max(span.x,span.y)),seed=mix(.5,hkNoise(floor(cell)+3.),near);
      vec3 r=reflect(ray,mn);
      // each pane bows a little, so what it mirrors runs in slow vertical ripples
      float bow=near*(sin(hkPos.x*5.2+sin(hkPos.y*2.1+seed*9.)*1.3+seed*20.)+.5*sin(hkPos.y*3.7+hkPos.x*2.+seed*31.));
      float hit=hkPos.y+16.*r.y/max(.15,length(r.xz))+(seed-.5)*2.+bow*.25;
      // the roof line opposite falls away to the east: seen steeply from the street it cuts the lowest panes in a curve
      float edge=hkTop-1.1*hkPos.x-.22*hkPos.x*hkPos.x;
      float open=smoothstep(edge-1.8,edge+1.8,hit)*smoothstep(-.03,.12,r.y);
      vec3 town=mix(hkBelow,hkTown,smoothstep(-.35,.45,r.y))*(1.+.1*bow*smoothstep(-.1,.3,r.y)+.12*(seed-.5));
      vec3 air=mix(hkHaze,hkZenith,smoothstep(.15,1.,r.y))*(1.+.1*(seed-.5)+.018*bow)*(.93+.07*smoothstep(edge,edge+70.,hit));
      outgoingLight=mix(outgoingLight*hkTone,mix(town,air,open)*hkTone*mix(.4,1.,hkStrength),hkSheen);
    `,{hkTop:{value:top},hkTone:{value:new T.Vector3(...tone)},hkSheen:{value:sheen},hkBelow:c("#5b5340"),hkTown:c("#8a7a65"),hkHaze:c("#c3c7c8"),hkZenith:c("#b4bfc7"),
      hkEye:{value:hk.view.eye},hkAtlas:hk.view.onMap,hkStrength:hk.strength},
    "uniform float hkTop,hkSheen,hkStrength;uniform vec3 hkTone,hkBelow,hkTown,hkHaze,hkZenith,hkEye;uniform bool hkAtlas;");
    return m;
  }
  const curtain=mirror(55.5,[1,1,1],.92),backed=mirror(55.5,[.86,.89,.93],.86), // panes, and the same glass over the floor edges
    casement=mirror(80,[.88,.9,.92],.92),spandrel=mirror(55.5,[.84,.88,.95],.8);                                 // the opening lights keep the buildings up to the fifth floor
  let holes;
  const shaded2=std("#3d3733",1);                    // drilled returns, in the shade of the panel above
  const perforated=std("#b4b8ba",.5,.3,{vertexColors:true});
  if(!far){
    holes=hk.canvas(64,64,(c,w,h)=>{c.fillStyle="#fff";c.fillRect(0,0,w,h);c.fillStyle="#2a2d30";
      for(const [x,y] of [[16,16],[48,48]]){c.beginPath();c.arc(x,y,10,0,7);c.fill();}});
    holes.wrapT=T.RepeatWrapping;holes.repeat.set(1/.058,1/.058);perforated.map=shaded2.map=holes;
  }else perforated.color.set("#8f9293");
  const pane=far?std("#6d5631",.2,.2):std("#4a3a1c",.08,.1,{transparent:true,opacity:.42,depthWrite:false});
  hk.glass("mw-tower_panes",pane,far?.12:.2,20,.9);
  const shop=far?std("#4b3a28",.2,.1):std("#1b1712",.06,.1,{transparent:true,opacity:.2,depthWrite:false});
  hk.glass("mw-tower_shop",shop,far?.1:.1,12,.9);
  hk.satin(brushed,.5);
  if(!far){brushed.map=hk.canvas(256,8,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0),q=hk.rng(6);for(const [k,v] of [[0,"#6f6a68"],[.22,"#fff"],[.4,"#8d8784"],[.75,"#5f5a58"],[.9,"#c9c4c0"],[1,"#6f6a68"]])g.addColorStop(k,v);c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<w;i++){c.fillStyle=`rgba(0,0,0,${.12*q()})`;c.fillRect(i,0,1,h);}});brushed.map.wrapS=T.RepeatWrapping;brushed.map.repeat.set(1/.365,1);}
  const glow=(color,emissive,k)=>std(color,.9,0,{emissive,emissiveIntensity:k});
  const lamp=new T.MeshBasicMaterial({color:"#fff0c4"});

  // ---- the folded skin
  // One letter a panel, column 0 (west) to 9, row 0 at the bottom. Each triangle leans because one corner
  // is set back: T the upper end of its upright edge, B the lower end, A the point opposite.
  const set=["ABATTBTTTB","TABATBAATA","ATBAATTATT","TTBATBBTBT","TTAAATTBTT","TAATTTATAA","ATTTTTTATB","TABAAATATB",
    "TTBBATABAT","BBAATTTBTB","ATATATATAA","ATTABTTTTT","ATTTATTTTA","ABTTABAATT","ATTTABAATA","ABTTAATBTA",
    "ATABTTTTTT","BTATTTTBTT","ATBTATATBA","ABAABTTTTA","TTATTABTTA","TABTTATTAT","AATTTTATTT","AAAAAAAAAA"];
  const glazed={4:[1,6],5:[1,7],6:[1,6],10:[5,8],11:[2,8],12:[3,8]};
  const drilled=["7.6","8.6","1.12","2.12"];
  // Returns drilled for air: the under edge (u) or the upright one (s) of these panels.
  const vents={"3.21":"u","1.17":"u","4.16":"u","5.19":"u","8.18":"u","2.10":"u","4.8":"u","6.14":"u",
    "0.13":"s","1.8":"s","4.1":"s","7.2":"s","6.9":"s"};
  const at=(i,k)=>[-L+i*col,base+k*row];
  // Keep the part of a convex polygon on the left of the line a→b moved inwards by d.
  function cut(poly,a,b,d){
    const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy),side=p=>(dx*(p[1]-a[1])-dy*(p[0]-a[0]))/n-d,out=[];
    poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length],s=side(p),t=side(q);
      if(s>=0)out.push(p);if(s*t<0)out.push([p[0]+(q[0]-p[0])*s/(s-t),p[1]+(q[1]-p[1])*s/(s-t)]);});
    return out;
  }
  const inset=(poly,d)=>poly.reduce((o,p,i)=>cut(o,p,poly[(i+1)%poly.length],d),poly);
  const rnd=hk.rng(111);
  for(let k=0;k<24;k++)for(let i=0;i<10;i++){
    const right=(i+k)%2===0,e=right?i:i+1,           // right: points east, upright edge on the west
      T0=at(e,k+1),B0=at(e,k-1),A0=at(right?i+1:i,k),back={T:T0,B:B0,A:A0}[set[k][i]];
    const others=[T0,B0,A0].filter(p=>p!==back),[p,q]=others;
    const line=x=>((q[0]-p[0])*(x[1]-p[1])-(q[1]-p[1])*(x[0]-p[0])),unit=line(back);
    const lift=([x,y],d=0)=>[x,y,skinZ-fold*line([x,y])/unit-d];
    let shape=right?[B0,A0,T0]:[B0,T0,A0];
    shape=cut(cut(shape,[-9,base],[9,base],0),[9,top],[-9,top],0);
    const id=i+"."+k,glass=glazed[k]&&i>=glazed[k][0]&&i<=glazed[k][1],outer=inset(shape,.0035);
    // Photographs from the street, 2015 to 2025, agree on the order: a panel leaning up is the palest,
    // one leaning down the darkest, and of those leaning sideways the west-facing one is the darker.
    const tone={T:1,A:right?.93:.83,B:.76}[set[k][i]]*(.99+.02*rnd());
    const out=q=>q.map(v=>lift(v)),shaded=q=>q.map(v=>tone*(1.02-.09*Math.max(0,line(v)/unit))); // duller towards the corner set back
    if(glass){
      const inner=inset(shape,.036);
      outer.forEach((a,n)=>{const b=outer[(n+1)%outer.length],c=inner[(n+1)%inner.length],d=inner[n];
        face(skin,aluminium,[a,b,c,d].map(v=>lift(v)),.9);
        if(!far)face(skin,aluminium,[lift(d),lift(c),lift(c,.05),lift(d,.05)],.55);});
      face(skin,pane,inner.map(v=>lift(v,.03)));
    }else if(drilled.includes(id))face(skin,perforated,out(outer),shaded(outer));
    else face(skin,aluminium,out(outer),shaded(outer));
    if(!far)outer.forEach((a,n)=>{const b=outer[(n+1)%outer.length],upright=Math.abs(a[0]-b[0])<.01,under=!upright&&b[0]>a[0];
      const vent=vents[id]&&(vents[id]==="u"?under:upright),q=[lift(b),lift(a),[a[0],a[1],skinZ-.2],[b[0],b[1],skinZ-.2]];
      if(vent)face(skin,shaded2,q);else face(skin,lining,q);});
    // Black behind the joints: whole behind a metal panel, a rim behind a pane.
    if(!far){const flat=q=>q.map(([x,y])=>[x,y,skinZ-.2]);
      if(!glass)face(skin,joint,flat(shape));
      else{const inner=inset(shape,.034);shape.forEach((a,n)=>face(skin,joint,flat([a,shape[(n+1)%shape.length],inner[(n+1)%inner.length],inner[n]])));}}
  }
  const behind=skinZ-.2;
  if(far)block(skin,joint,-L,L,base,top,behind-.02,behind,"bweut");
  block(skin,trim,-L,L,top,top+.07,skinZ-.34,skinZ+.03);            // coping
  block(skin,render,-L,L,podiumRoof,top,skinZ-.34,skinZ-.26,"fut");
  for(const s of [-1,1]){const a=s<0?-L:L-.03;block(skin,lining,a,a+.03,base,top,skinZ-.26,skinZ-.02,"b");}
  for(let i=0;i<5;i++)block(skin,trim,-L+(2*i)*col+.006+(i?0:-.006),-L+(2*i+2)*col-.006,5.24,5.385,skinZ-.3,skinZ-.03,"b");
  block(skin,joint,-L,L,5.25,5.39,skinZ-.3,skinZ-.06,"b");

  // ---- the two floors behind the glass triangles: warm, tubes on the ceiling
  if(!far){
    // Painted light: brighter under the lamps, with the partitions and ceiling bays the photographs show.
    const lit=(base,draw)=>{const m=glow("#8a8a8a","#ffffff",.8);m.map=m.emissiveMap=hk.canvas(512,256,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);draw(c,w,h,hk.rng(5));});return m;};
    const pool=(c,x,y,rad,color)=>{const g=c.createRadialGradient(x,y,2,x,y,rad);g.addColorStop(0,color);g.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=g;c.fillRect(x-rad,y-rad,2*rad,2*rad);};
    const wall=lit("#4e3110",(c,w,h,r)=>{for(let i=0;i<7;i++)pool(c,40+i*72,40,90,"rgba(226,158,62,.75)");
      for(let i=0;i<9;i++){c.fillStyle=r()<.5?"rgba(50,32,14,.6)":"rgba(230,190,120,.35)";const x=r()*w,ww=14+50*r();c.fillRect(x,h*(.25+.3*r()),ww,h);}
      c.fillStyle="rgba(40,26,12,.8)";for(let i=1;i<6;i++)c.fillRect(i*88,0,3,h);});
    const ceiling=lit("#6e4514",(c,w,h)=>{for(let i=0;i<4;i++)for(let j=0;j<2;j++)pool(c,64+i*128,70+j*120,90,"rgba(255,196,96,.8)");
      c.fillStyle="rgba(52,34,14,.75)";for(let i=1;i<8;i++)c.fillRect(i*64,0,i%2?2:5,h);for(let j=1;j<4;j++)c.fillRect(0,j*64,w,3);});
    const lowerFloor=std("#4c3d29",.9);
    const lay=(m,q)=>{const key=skin.name+m.uuid;face(skin,m,q);const s=sheets.get(key),uv=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];s.uv.splice(-12,12,...uv.flat());};
    for(const [y0,y1,n] of [[5.6,8.95,0],[9.05,11.85,1]]){
      const z0=skinZ-4.6,z1=behind-.06;
      lay(wall,[[-L+.16,y0,z0],[L-.16,y0,z0],[L-.16,y1,z0],[-L+.16,y1,z0]]);
      lay(wall,[[-L+.16,y0,z1],[-L+.16,y0,z0],[-L+.16,y1,z0],[-L+.16,y1,z1]]);
      lay(wall,[[L-.16,y0,z0],[L-.16,y0,z1],[L-.16,y1,z1],[L-.16,y1,z0]]);
      lay(ceiling,[[-L+.16,y1,z0],[L-.16,y1,z0],[L-.16,y1,z1],[-L+.16,y1,z1]]);
      face(skin,lowerFloor,[[-L+.16,y0,z1],[L-.16,y0,z1],[L-.16,y0,z0],[-L+.16,y0,z0]]);
      for(const x of [-2.3,-.2,2])block(skin,lamp,x-.6,x+.6,y1-.09,y1-.03,z1-1.2-n*.3,z1-1.05-n*.3,"t");
      block(skin,rail,1.1,1.25,y0,y1,z1-.5,z1-.35,"tu");block(skin,rail,-2.75,-2.6,y0,y1,z1-.5,z1-.35,"tu"); // posts seen through the panes
      for(const [x,w,h] of n?[[-1.6,.9,1.1],[2.2,1.2,.9]]:[[-1.9,1.2,1.3],[.4,1.1,1.6],[2.6,.7,1.2]])block(skin,lowerFloor,x-w/2,x+w/2,y0,y0+h,z1-3.1,z1-2.5,"u");
    }
  }

  // ---- podium body behind it
  block(podium,render,-L+.03,L-.03,far?0:5.24,podiumRoof,-F,far?skinZ-.3:skinZ-4.75,"ut");
  block(podium,roofing,-L+.03,L-.03,podiumRoof-.02,podiumRoof,-F,skinZ-.3,"fbweu");
  for(const [x0,x1,z0,z1] of [[-L+.03,L-.03,-F,-F+.15],[-L+.03,-L+.18,-F+.15,towerBack],[L-.18,L-.03,-F+.15,towerBack]])
    block(podium,render,x0,x1,podiumRoof,podiumRoof+1.1,z0,z1,"u");
  if(!far){
    block(podium,render,-L+.03,L-.03,0,5.24,-F,F-5.6,"ut");
    for(const s of [-1,1])for(const [y0,y1,z1] of [[0,5.24,skinZ-.9],[5.24,podiumRoof,skinZ-.3]])block(podium,render,s<0?-L+.03:L-.12,s<0?-L+.12:L-.03,y0,y1,F-5.6,z1,"u");
    block(podium,render,-L+.12,L-.12,5.1,5.24,F-5.6,skinZ-.3,"we");
    block(podium,render,-L+.12,L-.12,podiumRoof-.4,podiumRoof-.02,skinZ-4.75,skinZ-.3,"wet");
  }

  // ---- entrance: stone piers, dark fascia, glazed screen standing back .8 m
  const x=v=>-L+v*W/8.25,glassZ=skinZ-.8,step=.15,head=4.83;
  const pierW=x(.72),pierE=x(7.13);
  // Whole slabs in level courses; heights read off the 2020 and 2022 photographs, the same on both piers.
  // Drawn, not cut: a painted joint softens with distance where a real 6 mm gap breaks into dashes.
  if(!far){
    const slabs=stone.map=hk.canvas(16,2048,(c,w,h)=>{c.fillStyle="#fff";c.fillRect(0,0,w,h);const q=hk.rng(12);let last=0;
      for(const y of [.27,.94,1.68,2.44,3.2,3.44,4.06,4.68,5.2]){c.fillStyle=`rgba(60,58,54,${.05*q()})`;c.fillRect(0,h*(1-y/5.2),w,h*(y-last)/5.2);
        if(y<5.2){c.fillStyle="#8d8b87";c.fillRect(0,h*(1-y/5.2)-1.5,w,3);}last=y;}});
    slabs.wrapS=slabs.wrapT=T.RepeatWrapping;slabs.repeat.set(1,1/5.2);slabs.anisotropy=8;
  }
  const setIn=.05,notch=F+.08-.42;
  for(const west of [true,false]){
    const a=west?-L+.02:pierE,b=west?pierW:L-.02;
    if(far)block(entrance,stone,a,b,0,5.22,glassZ-.1,F+.08,"ut");
    else{
      if(west){ // below 3.2 m the reveal is set back behind the corner slab
        block(entrance,stone,a,b,3.2,5.2,glassZ-.1,F+.08);block(entrance,stone,a,b,0,3.2,notch,F+.08,"t");block(entrance,stone,a,b-setIn,0,3.2,glassZ-.1,notch,"tf");
      }else block(entrance,stone,a,b,0,5.2,glassZ-.1,F+.08,"t");
      block(entrance,stone,a-(west?0:.03),b+(west?.03:0),0,.262,glassZ+.1,F+.11,"u"); // plinth
    }
    block(entrance,stone,a-(west?0:.05),b+(west?.05:0),5.2,5.38,glassZ,F+.13);
  }
  block(entrance,dark,pierW,pierE,head,5.23,glassZ-.1,skinZ-.02,"we");
  block(entrance,dark,x(2.05),x(6.33),head+.06,5.13,skinZ-.02,skinZ+.02,"b");     // the signboard field, one panel
  const kerb=x(1.55);                                          // the narrow west door opens at pavement level
  block(entrance,paving,kerb,pierE,0,step,glassZ-(far?0:.1),F+.02,"bu");block(entrance,paving,pierW,kerb,0,.02,glassZ-(far?0:4.3),F+.02,"beu");
  const bar=(a,b,y0,y1,d=.1,m=dark)=>block(entrance,m,x(a),x(b),y0,y1,glassZ-d/2,glassZ+d/2);
  // Uprights and rails: positions measured on the 2020 photograph with its camera solved.
  bar(.72,7.13,4.58,head,.16);bar(.72,7.13,3.2,3.46,.18);
  for(const [a,b,d] of [[.72,.82,.14],[1.58,1.95,.24],[5.86,6.17,.24],[7.04,7.13,.14]])bar(a,b,a<1?.02:step,4.6,d);
  face(entrance,shop,[[x(.8),.02,glassZ],[x(7.05),.02,glassZ],[x(7.05),4.6,glassZ],[x(.8),4.6,glassZ]]);
  if(!far){
    for(const [a,b] of [[2.88,2.93],[4.86,4.91]])bar(a,b,3.46,4.58,.08);
    for(const [a,b] of [[.82,1.58],[1.95,2.88],[4.91,5.86],[6.17,7.04]])bar(a,b,3.99,4.04,.06);
    // four main leaves in pairs, the narrow west door, the steel door on the east
    for(const [a,b] of [[.82,1.58],[1.95,2.9],[2.9,3.88],[3.99,4.9],[4.9,5.86]]){
      const foot=a<1?.02:step;
      for(const [p,q] of [[a,a+.08],[b-.08,b]])bar(p,q,foot,3.2,.09);
      bar(a,b,3.1,3.2,.09);bar(a,b,foot,foot+.11,.09);
      for(const y of [2.44,1.79,1.1])bar(a,b,y,y+.03,.07);
    }
    bar(3.88,3.99,step,3.2,.14);
    bar(6.17,6.56,step,3.2,.1,brushed);bar(6.56,6.62,step,3.2,.12);
    // Square black pulls: one closed frame across each pair of leaves, a narrow one on the west door.
    const pull=(u0,u1,y0,y1,mid)=>{const [a,b]=[x(u0),x(u1)],z=glassZ+.11,t=.045;
      for(const [p,q] of [[a,a+t],[b-t,b]])block(entrance,joint,p,q,y0,y1,z,z+.035);
      for(const [p,q] of [[y0,y0+t],[y1-t,y1]]){
        if(mid){block(entrance,joint,a+t,mid-.006,p,q,z,z+.035,"we");block(entrance,joint,mid+.006,b-t,p,q,z,z+.035,"we");}
        else block(entrance,joint,a+t,b-t,p,q,z,z+.035,"we");
      }
      for(const p of [a+.005,b-t+.005])for(const y of [y0+.12,y1-.15])block(entrance,joint,p,p+.03,y,y+.03,glassZ+.04,z,"f");};
    pull(2.72,3.08,.62,2.3,x(2.9));pull(4.72,5.08,.62,2.3,x(4.9));pull(1.36,1.52,.62,1.22);
    // speaker and the two call plates on the post beside the west door, the box on the east post
    const post=glassZ+.12,pale=std("#c9cac8",.4,.4);
    block(entrance,steel,x(1.62),x(1.74),2.36,2.54,post,post+.05,"b");block(entrance,steel,x(5.95),x(6.07),2.36,2.54,post,post+.05,"b");
    for(const y of [1.3,1.45]){block(entrance,pale,x(1.7),x(1.8),y,y+.115,post,post+.008,"b");block(entrance,joint,x(1.7)+.01,x(1.8)-.01,y+.01,y+.105,post+.008,post+.012,"b");}
    for(const u of [1.02,2.35,3.75,5.3])block(entrance,lamp,x(u)-.05,x(u)+.05,head-.012,head-.004,skinZ-.36,skinZ-.26,"t");
    // stone face of the west pier towards the door: alarm bells, camera, the two inlets
    const px=pierW+.004,disc=(y,z,r,m,d)=>{const g=new T.Mesh(new T.CylinderGeometry(r,r*1.04,d,20),m);g.rotation.z=-Math.PI/2;g.position.set(px+d/2,y,z);entrance.add(g);};
    const red=std("#a3161f",.42),white=std("#e7e6e2",.5);
    disc(3.86,glassZ+.62,.13,red,.07);disc(3.86,glassZ+.62,.05,white,.09);disc(3.52,glassZ+.62,.13,red,.07);disc(3.52,glassZ+.62,.05,white,.09);
    disc(3.76,glassZ+.88,.09,red,.05);
    block(entrance,white,px,px+.17,3.58,3.65,glassZ+.3,glassZ+.38);
    const label=(text,w,h,u,y,z,angle,color,font)=>{
      const map=hk.canvas(1024,Math.round(1024*h/w),(c,cw,ch)=>{c.fillStyle=color;c.textBaseline="middle";c.textAlign="left";
        text.forEach((t,n)=>{c.font=font.replace("%",Math.round(ch/text.length*.74));c.fillText(t,4,ch*(n+.5)/text.length,cw-8);});});
      const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
      m.position.set(u,y,z);m.rotation.y=angle;entrance.add(m);return m;};
    // four lines filling the slab, with the slot above them
    const inlet=hk.canvas(1024,640,(c)=>{c.fillStyle="#3f3f3e";c.textBaseline="alphabetic";
      for(const [t,y,h,w] of [["F.S. INLET",120,132,560],["消防入水掣",285,132,590],["SPRINKLER INLET",455,132,1000],["花灑入水掣",620,132,590]]){c.font=`600 ${h}px "Helvetica Neue","Noto Sans TC",sans-serif`;c.fillText(t,6,y,w);}});
    const plate=new T.Mesh(new T.PlaneGeometry(.54,.4),new T.MeshBasicMaterial({map:inlet,transparent:true,depthWrite:false}));
    plate.position.set(pierW-setIn+.006,.62,notch-.345);plate.rotation.y=Math.PI/2;entrance.add(plate);
    block(entrance,joint,pierW-setIn,pierW-setIn+.004,.925,.955,notch-.2,notch-.02,"w");
    block(entrance,joint,pierW-setIn,pierW-setIn+.004,2.25,2.275,glassZ+.1,notch-.01,"w");
    // the round outlet low on the front of the west pier
    const ring=new T.Mesh(new T.TorusGeometry(.088,.014,6,24),steel);ring.position.set((pierW-L)/2,.47,F+.083);entrance.add(ring);
    const hole=new T.Mesh(new T.CircleGeometry(.086,24),new T.MeshBasicMaterial({color:"#08090a"}));hole.position.set((pierW-L)/2,.47,F+.084);entrance.add(hole);
    label(["111 Bonham Strand"],.92,.12,x(2.43),3.33,glassZ+.105,0,"#a39a90",'500 %px "Avenir Next","Century Gothic",sans-serif');

    // The name over the doors: M, and W lower and in front of it, matt bronze-brown with darker edges; "Tower"
    // in script from the M's right shoulder. Boxes [left, top, width, height] in thousandths, off the 2020 photograph.
    const bold='700 400px "Bodoni 72","Bodoni MT","Didot","Times New Roman",serif',script='italic 300px "Snell Roundhand","Edwardian Script ITC","Brush Script MT",cursive';
    for(const [text,font,box,z,line] of [["M",bold,[20,108,440,391],0,0],["W",bold,[405,216,505,397],.035,0],["Tower",script,[542,20,417,166],.03,3]]){
      const map=hk.canvas(1200,768,(c,w,h)=>{c.font=font;const m=c.measureText(text),l=m.actualBoundingBoxLeft,u=m.actualBoundingBoxAscent;
        c.scale(1.2,1.2);c.translate(box[0],box[1]);c.scale(box[2]/(l+m.actualBoundingBoxRight),box[3]/(u+m.actualBoundingBoxDescent));
        c.fillStyle=c.strokeStyle="#fff";c.fillText(text,l,u);if(line){c.lineWidth=line;c.strokeText(text,l,u);}});
      for(let n=0;n<4;n++){
        const m=new T.MeshStandardMaterial({color:n===3?"#75563f":"#35261c",roughness:.62,metalness:.15,map,alphaTest:.5,side:T.DoubleSide,emissive:"#4a3220",emissiveIntensity:n===3?.22:.05});
        const g=new T.Mesh(new T.PlaneGeometry(1.596,1.09),m);g.position.set(x(3.09)+.766,3.98,glassZ+.05+z+n*.012);g.name="mw-tower_name";entrance.add(g);
      }
    }

    // The lobby seen through the glass: warm marble, a grey desk, pale ceiling with two dark slots.
    const marble=glow("#98765c","#ffe9da",.42);
    marble.map=marble.emissiveMap=hk.canvas(1024,1024,(c,w,h)=>{const r=hk.rng(9);c.fillStyle="#b99373";c.fillRect(0,0,w,h);
      for(let i=0;i<420;i++){c.fillStyle=`rgba(${r()<.55?"112,76,50":"246,212,172"},${.02+.05*r()})`;c.beginPath();c.ellipse(r()*w,r()*h,24+110*r(),6+34*r(),r()*3,0,7);c.fill();}
      for(let i=0;i<60;i++){c.strokeStyle=`rgba(250,226,184,${.08+.16*r()})`;c.lineWidth=1+2*r();let x=r()*w,y=r()*h;c.beginPath();c.moveTo(x,y);for(let k=0;k<6;k++)c.lineTo(x+=(r()-.4)*70,y+=(r()-.5)*60);c.stroke();}
      c.fillStyle="rgba(96,68,38,.55)";for(let i=0;i<3;i++){c.fillRect(0,i*341,w,2);c.fillRect(((i%2)*.5+.25)*w,i*341,2,341);}});
    marble.map.wrapT=T.RepeatWrapping;marble.map.repeat.set(1/2.4,1/2.8);
    const inside=glow("#6d645a","#5f4c36",.3),white2=glow("#c0ab88","#d2a566",.42),z0=glassZ-4.2,a=x(.4),b=x(7.6);
    face(entrance,marble,[[a,step,z0],[b,step,z0],[b,4.7,z0],[a,4.7,z0]]);
    for(const [u,m] of [[a,marble],[b,dark]]){const q=[[u,step,z0],[u,step,glassZ-.1],[u,4.7,glassZ-.1],[u,4.7,z0]];face(entrance,m,u===a?q.reverse():q);}
    face(entrance,white2,[[a,4.7,z0],[b,4.7,z0],[b,4.7,glassZ-.1],[a,4.7,glassZ-.1]]);
    const cream=new T.MeshBasicMaterial({color:"#ffdf9e"});
    for(const u of [1.4,4])for(const z of [1.2,2.9])block(entrance,lamp,x(u)-.05,x(u)+.05,4.685,4.695,z0+z,z0+z+.1,"t");
    for(const u of [2.9,5.1]){block(entrance,joint,x(u)-.14,x(u)+.14,4.66,4.69,z0+.4,glassZ-.4,"t");
      for(let n=0;n<4;n++)block(entrance,lamp,x(u)-.05,x(u)+.05,4.64,4.655,z0+.9+n*.8,z0+1+n*.8,"t");
      for(const e of [-.17,.15])block(entrance,cream,x(u)+e,x(u)+e+.02,4.655,4.69,z0+.4,glassZ-.4,"t");}  // light along the slot
    block(entrance,lamp,a+.3,b-1.2,4.62,4.66,z0+.02,z0+.06);
    // light from the cove washing down the wall
    const wash=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:hk.canvas(8,128,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"rgba(255,226,160,.8)");g.addColorStop(.35,"rgba(255,214,140,.25)");g.addColorStop(1,"rgba(255,210,130,0)");c.fillStyle=g;c.fillRect(0,0,w,h);})});
    const cove=new T.Mesh(new T.PlaneGeometry(b-a-1.5,1.7),wash);cove.position.set((a+b)/2-.45,3.8,z0+.03);entrance.add(cove);
    face(entrance,inside,[[a,step+.004,glassZ-.1],[b,step+.004,glassZ-.1],[b,step+.004,z0],[a,step+.004,z0]]);
    const desk0=std("#7a4a32",.7);
    // shelves behind the counter: a thin black frame with two lit ledges
    for(const [u,v,p,q] of [[3.95,3.98,1.2,2.35],[5.1,5.13,1.2,2.35],[3.95,5.13,2.32,2.35]])block(entrance,joint,x(u),x(v),p,q,z0+.05,z0+.3,"b");
    for(const y of [1.62,1.92])block(entrance,joint,x(3.95),x(5.13),y,y+.025,z0+.05,z0+.3,"b");
    for(const y of [1.95,2.29])block(entrance,cream,x(4),x(5.08),y,y+.025,z0+.05,z0+.09,"b");
    const shelf=hk.rng(4);for(let n=0;n<14;n++){const u=x(4.02)+n*.07,h=.08+.14*shelf(),y=n%2?1.645:1.945;block(entrance,[dark,desk0,brushed][n%3],u,u+.055,y,y+h,z0+.12,z0+.24,"bu");}
    const desk=glow("#8d8b84","#6a6252",.3);desk.map=hk.canvas(256,256,(c,w,h)=>{const r=hk.rng(3);c.fillStyle="#c9c7c0";c.fillRect(0,0,w,h);for(let i=0;i<90;i++){c.fillStyle=`rgba(${r()<.5?"90,88,80":"250,248,240"},${.05+.1*r()})`;c.beginPath();c.ellipse(r()*w,r()*h,8+30*r(),4+14*r(),r()*3,0,7);c.fill();}});desk.map.wrapS=desk.map.wrapT=T.RepeatWrapping;block(entrance,desk,x(3.7),x(5.75),step,1.22,z0+1.5,z0+2.1,"u");block(entrance,std("#3a4547",.6),x(5.15),x(5.7),1.22,1.75,z0+1.5,z0+1.56,"u");
    block(entrance,dark,x(5.9),x(6.0),step,4.7,z0,glassZ-.9,"tu"); // wall between the lobby and the east door
    for(const u of [1.9,2.4])block(entrance,lamp,x(u)-.04,x(u)+.04,2.45,2.6,z0+.05,z0+.13);
    hk.contact(entrance,0,step+.006,glassZ+.05,W-1.8,.7,.5);
  }

  // Metal flashing where the podium's side walls stop: the tower's frame stands on this line.
  for(const s of [-1,1])block(podium,trim,s<0?-L:L-.03,s<0?-L+.03:L,podiumRoof-.1,podiumRoof+.02,-F,skinZ-.3,far?"u":"");

  // ---- tower
  const fw=.6,glassFront=towerZ-.25,inner=L-fw,bays=[-inner,-inner+1.665,-inner+1.665+2.42,inner],floors=23;
  const chamfer=.85;
  // Blank side walls and the chamfered back.
  function shaft(parent,m,y0,y1,front){
    const e=L-.03,k=towerBack+chamfer,ring=[[e,front],[e,k],[L-chamfer,towerBack],[-L+chamfer,towerBack],[-e,k],[-e,front]];
    for(let i=0;i<5;i++){const [p,q]=[ring[i],ring[i+1]];face(parent,m,[[p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]]]);}
    return ring;
  }
  shaft(tower,render,podiumRoof,mainRoof,towerZ-.9);
  // Dark metal fins either side of the glass, joined by a beam at the top; both stand .25 m proud.
  for(const s of [-1,1]){
    const p=s<0?-L:inner,q=s<0?-inner:L;
    if(far)block(tower,fin,p,q,podiumRoof,crest,towerZ-.9,towerZ,"u");
    else for(let n=0;n<26;n++){const y0=podiumRoof+n*storey;block(tower,fin,p,q,y0+(n?.015:0),Math.min(crest,y0+storey),towerZ-.9,towerZ,(n<25?"utb":"ub")+(s<0?"e":"w"));}
    if(!far)block(tower,joint,p+.05,q-.05,podiumRoof,crest-.05,towerZ-.85,towerZ-.05,"utb");
  }
  for(const s of [-1,1])block(tower,far?fin:lining,s*inner-.002,s*inner+.002,podiumRoof,crest,towerZ-.9,towerZ-.004,s<0?"fbwtu":"fbetu"); // dark returns beside the glass
  block(tower,fin,-inner,inner,crest-.5,crest,towerZ-.6,towerZ,"we");
  // Glass band 1.9 m, spandrel 1.0 m, floor after floor; the same screen goes on up past the main roof.
  const gx=far?[[bays[0],bays[3]]]:[[bays[0],bays[1]],[bays[1],bays[2]],[bays[2],bays[3]]];
  for(let n=0;n<=25;n++){
    const y=podiumRoof+n*storey,w0=y+.1,w1=Math.min(y+2,crest-.5),s1=Math.min(y+storey+.1,crest-.5);
    if(w0>=crest-.5)break;
    for(const [a,b] of gx){
      const g=far?0:.012;
      face(tower,!far&&b===bays[1]?casement:curtain,[[a+g,w0+g,glassFront],[b-g,w0+g,glassFront],[b-g,w1-g,glassFront],[a+g,w1-g,glassFront]]);
      if(s1>w1)face(tower,!far&&b===bays[1]?spandrel:backed,[[a+g,w1+g,glassFront],[b-g,w1+g,glassFront],[b-g,s1-g,glassFront],[a+g,s1-g,glassFront]]);
    }
    // the west bay opens: a frame round each window
    if(!far&&n<floors){const a=bays[0]+.012,b=bays[1]-.012;for(const q of [[a,b,w0+.012,w0+.06],[a,b,w1-.06,w1-.012],[a,a+.05,w0+.06,w1-.06],[b-.05,b,w0+.06,w1-.06]])block(tower,rail,...q,glassFront,glassFront+.025,"b");}
  }
  if(!far)block(tower,rail,bays[1]-.03,bays[1]+.03,podiumRoof,crest-.5,glassFront,glassFront+.03,"but"); // the bronze strip between them
  block(tower,joint,-inner,inner,podiumRoof,mainRoof,glassFront-.15,glassFront-.05,"bweut");
  if(!far){ // three windows a floor at the back, and the ledge beside the first
    const pw=std("#3c4648",.2,.2);hk.glass("mw-tower_back",pw,.25,90,1.2);
    for(let n=0;n<floors;n++){const y=podiumRoof+n*storey;
      for(const [u,w] of [[-2.55,.62],[-.98,.6],[2.75,.42]]){
        block(tower,trim,u-w/2-.04,u+w/2+.04,y+1,y+2.2,towerBack-.03,towerBack,"f");
        block(tower,pw,u-w/2,u+w/2,y+1.04,y+2.16,towerBack-.06,towerBack-.03,"fweut");
      }
      block(tower,render,-3.0+.15,-1.75,y+.3,y+.42,towerBack-.42,towerBack,"f");
    }
  }else for(const [u,w] of [[-2.55,.62],[-.98,.6],[2.75,.42]])block(tower,joint,u-w/2,u+w/2,podiumRoof+1,mainRoof-.8,towerBack-.03,towerBack,"futwe");

  // ---- roof: the front third is an open well behind the screen, the lift and stair core stands higher
  const coreFront=towerZ-4.7,coreTop=88.6;
  face(roof,roofing,[[-L,mainRoof,towerZ-.4],[L,mainRoof,towerZ-.4],[L,mainRoof,coreFront],[-L,mainRoof,coreFront]]);
  block(roof,trim,-inner,inner,mainRoof,crest-.5,glassFront-.1,glassFront-.04,"wfeu");
  for(const s of [-1,1])block(roof,render,s<0?-L:L-.15,s<0?-L+.15:L,mainRoof,mainRoof+1.2,coreFront,towerZ-.9,"u");
  const ring=shaft(roof,render,mainRoof,coreTop,coreFront);
  face(roof,render,[[-L,mainRoof,coreFront],[L,mainRoof,coreFront],[L,coreTop,coreFront],[-L,coreTop,coreFront]]);
  face(roof,roofing,ring.map(([a,b])=>[a,coreTop-.5,b]));
  const inn=ring.map(([a,b])=>[a*.96,towerBack+(b-towerBack)*.95+.12]);
  ring.forEach((p,i)=>{const n=(i+1)%6,q=ring[n],r=inn[n],t=inn[i];
    face(roof,render,[[p[0],coreTop,p[1]],[q[0],coreTop,q[1]],[r[0],coreTop,r[1]],[t[0],coreTop,t[1]]]);
    face(roof,render,[[r[0],coreTop-.5,r[1]],[t[0],coreTop-.5,t[1]],[t[0],coreTop,t[1]],[r[0],coreTop,r[1]]]);});
  if(!far){
    block(roof,roofing,.2,1.7,coreTop-.5,coreTop+.5,towerBack+1.3,towerBack+2.6,"u");
    block(roof,steel,-1.9,-.9,mainRoof,mainRoof+1.5,coreFront+.8,coreFront+1.7,"u");block(roof,steel,.4,1.6,mainRoof,mainRoof+1.5,coreFront+.8,coreFront+1.7,"u");
  }

  if(!detail){ // the viewer has no street of its own: brick pavement, a strip of road, the yard beside the walls
    const ground=group("mw-tower_ground"),brick=std("#8a5f53",.92),road=std("#5b5d5e",.95),yard=std("#8b8a86",.95),kerb=std("#a3a29d",.85);
    hk.masonry(brick,.2,.1,1);
    const flat=(m,x0,x1,z0,z1)=>face(ground,m,[[x0,0,z1],[x1,0,z1],[x1,0,z0],[x0,0,z0]]);
    flat(brick,-9,9,F-.05,F+1.9);flat(kerb,-9,9,F+1.9,F+2.1);flat(road,-9,9,F+2.1,F+6.5);
    flat(yard,-9,-L+.03,-F-3,F-.05);flat(yard,L-.03,9,-F-3,F-.05);flat(yard,-L+.03,L-.03,-F-3,-F);
  }

  for(const {parent,material,p,c,uv} of sheets.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    if(c.length)g.setAttribute("color",new T.Float32BufferAttribute(c,3));
    g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=!material.transparent&&material!==lamp;m.receiveShadow=true;parent.add(m);
  }
  root.userData.detailViews={
    street:{target:[0,7.4,F],theta:.42,phi:1.62,distance:15,fieldOfView:62},
    skin:{target:[.4,10.4,skinZ],theta:.3,phi:1.62,distance:11,fieldOfView:56},
    entrance:{target:[-.2,2.4,F-1],theta:.32,phi:1.56,distance:8,fieldOfView:50},
    tower:{target:[0,46,0],theta:.5,phi:1.35,span:104,frameWidth:30},
    roof:{target:[0,84,0],theta:.45,phi:.75,span:26,frameWidth:22},
    back:{target:[0,48,0],theta:2.7,phi:1.3,span:100,frameWidth:30}
  };
  hk.finish();
  if(!far){
    const aged=window.HK_PROPS.weather({hk});
    aged(render,"plaster",{runs:.3,foot:.2,broad:.08,patch:.04});aged(stone,"stone",{runs:.22,foot:.55,broad:.1});
    aged(roofing,"tile");
    for(const m of [paving,steel])aged(m,"shade");
    aged.finish(root);
  }
  return root;
};
