// 113 Bonham Strand, close tier: painted surfaces, ironwork, open fanlights, chains, the shopfront and the torn flashing.
// Everything drawn here is in the photographs of 2020-03-24 and 2022-11-05 listed in landmark.json.
window.closeBonham113=function({T,hk,root,body,timber,m,S,add,box,walls,put,sheet,lintel,pipe,detail}){
  const {F,W}=S,r=hk.rng(1137),R=(a,b)=>a+(b-a)*r();
  const std=(color,roughness=.9,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});
  const tile=(w,h,metresW,metresH,paint)=>{const t=hk.canvas(w,h,paint);t.wrapT=T.RepeatWrapping;t.repeat.set(1/metresW,1/metresH);return t;};
  // Smooth noise from 0 to 1 in cells of nx by ny, repeating at the edges, so that a painted tile has no seam.
  const noise=(w,h,nx,ny,octaves)=>{
    const out=new Float32Array(w*h);let sum=0;
    for(let o=0,a=1;o<octaves;o++,a*=.5){
      const gx=nx<<o,gy=ny<<o,g=Float32Array.from({length:gx*gy},r),ease=t=>t*t*(3-2*t);sum+=a;
      for(let y=0;y<h;y++){
        const fy=y/h*gy,j=Math.floor(fy),v=ease(fy-j),a0=j%gy*gx,a1=(j+1)%gy*gx;
        for(let x=0;x<w;x++){const fx=x/w*gx,i=Math.floor(fx),u=ease(fx-i),i1=(i+1)%gx;
          out[y*w+x]+=a*((g[a0+i]*(1-u)+g[a0+i1]*u)*(1-v)+(g[a1+i]*(1-u)+g[a1+i1]*u)*v);}
      }
    }
    for(let i=0;i<out.length;i++)out[i]/=sum;return out;
  };
  const step=(a,b,v)=>{const t=Math.min(1,Math.max(0,(v-a)/(b-a)));return t*t*(3-2*t);};
  // Paints every pixel: the function gets its number and place and sets red, green and blue in q.
  const pixels=(c,w,h,colour)=>{const im=c.getImageData(0,0,w,h),d=im.data,q=[0,0,0];
    for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){colour(i,x,y,q);d[i*4]=q[0];d[i*4+1]=q[1];d[i*4+2]=q[2];d[i*4+3]=255;}c.putImageData(im,0,0);};
  const crack=(c,x,y,dx,dy,n,k,a=.6)=>{for(let i=0;i<n;i++){const x1=x+dx/n*R(.7,1.3),y1=y+dy/n+R(-1,1)*Math.abs(dx)/n*.28;c.strokeStyle="rgba(62,58,53,"+a*R(.6,1)+")";c.lineWidth=k*R(.6,1.3);c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);c.stroke();x=x1;y=y1;}};
  const grain=(c,w,h,n,a)=>{for(let i=0;i<n;i++){const v=r()<.5?0:255;c.fillStyle="rgba("+v+","+v+","+v+","+a*r()+")";c.fillRect(r()*w,r()*h,1+r()*2,1+r()*2);}};

  // ---- Surfaces -------------------------------------------------------------------------------------------
  // The pier: near-even cement render, faint upright streaks and hairline cracks at the heights read from the
  // photograph. Along: .52 front, .46 east side, then the narrow wall that faces the street, a tone darker.
  m.pier.map=tile(512,2048,2.8,17.9,(c,w,h)=>{
    const cloud=noise(w,h,5,28,4),streak=noise(w,h,46,14,3),swirl=noise(w,h,17,96,4);
    pixels(c,w,h,(i,x,y,q)=>{
      const run=x/w*2.8,up=(1-y/h)*17.9,narrow=run>.98&&run<1.395,warm=step(9,1,up),foot=step(1.5,.1,up+.9*(cloud[i]-.5));
      let v=236*(1+.09*(cloud[i]-.5)+(narrow?.12:.05)*(streak[i]-.5)+.17*(swirl[i]-.5))*(narrow?.925:1);
      // Render fallen off beside the broken moulding at the top of the pier.
      const by=Math.exp(-((run-.60)**2)/.010-((up-16.62)**2)/.025),off=by>.05?step(.62,.66,swirl[i]*.95+.26*by):0;v*=1+.12*off*(cloud[i]>.5?1:-1);
      if(up>16.8&&run<.52)v*=up>17.485&&up<17.66?.62:.88;    // dirt under the crown and in the sunk panel
      q[0]=v*(1-.015*foot);q[1]=v*(1-.028*warm-.036*foot);q[2]=v*(.985-.075*warm-.086*foot);
    });
    const X=u=>u/2.8*w,Y=u=>(1-u/17.9)*h;
    // Three hairlines, no two alike: one under the crown that turns the corner, a long one over the shop, a short one below.
    crack(c,X(.19),Y(16.19),X(.33),.14*h/17.9,9,.8,.45);crack(c,X(.52),Y(16.05),X(.33),.03*h/17.9,9,.7,.36);
    crack(c,X(.16),Y(4.93),X(.52),.05*h/17.9,12,.7,.34);crack(c,X(.33),Y(2.12),X(.17),-.06*h/17.9,6,.6,.26);
    for(let i=0;i<360;i++)r();   // keeps the sequence, and so every surface painted after this one
    c.filter="blur(1px)";c.fillStyle="rgba(255,255,255,.35)";for(let i=0;i<7;i++)c.fillRect(X(.66+.012*r()),Y(1.5-.1*i),R(2,4),R(5,14));c.filter="none";
    grain(c,w,h,16000,.08);
  });
  const render=(contrast,cracks=5)=>(c,w,h)=>{const a=noise(w,h,5,5,4),b=noise(w,h,40,3,3);
    pixels(c,w,h,(i,x,y,q)=>{const v=232*(1+contrast*(a[i]-.5)+contrast*.5*(b[i]-.5));q[0]=v;q[1]=v*.995;q[2]=v*.983;});for(let i=0;i<cracks;i++)crack(c,r()*w,r()*h,R(60,130),R(-20,20),12,1.2,.4);grain(c,w,h,w*h/50,.08);};
  m.wall.map=m.beam.map=tile(512,512,4,4,render(.20));
  // The cast edges of the slabs are smooth and cool grey, with a joint near each end. The gable shares the surface.
  m.slab.map=tile(1024,256,6.5,2,(c,w,h)=>{render(.13)(c,w,h);for(const u of [1.46,1.80,4.95])for(let y=0;y<h;y+=4){c.fillStyle="rgba(70,68,63,"+R(.15,.4)+")";c.fillRect(u/6.5*w,y,1.4,4);}});
  // Side and back walls that nobody has photographed: plain quiet render, not verified.
  m.party.map=tile(512,512,7.6,7.6,render(.07,0));

  // The undersides, each painted for itself: paint lifting in ragged flakes with an edge, most of it along the
  // front; small rust-edged holes; darker towards the wall and beside the brackets. Places read from the photograph.
  const peel=[   // x, w, strength, reach along, reach across
    [[.9,.35,.10,.8,.14],[-1.6,.3,.06,.5,.12]],
    [[1.75,.42,.24,.35,.10],[1.05,.44,.24,.45,.08],[.85,.2,.16,.4,.09],[1.5,.36,.20,.3,.08],[-1.6,.4,.10,.5,.08]],
    [[1.04,.12,.18,.3,.10],[.84,.32,.24,.35,.09],[1.32,.42,.20,.4,.07],[1.11,-.28,.13,.2,.10],[.55,.2,.16,.3,.09],[.2,.44,.20,.4,.06],[-1.55,.36,.22,.25,.09],[-2.05,.24,.22,.22,.09],[-1.5,-.2,.16,.14,.07],[1.8,.3,.16,.25,.12]],
    [[1.26,.45,.30,.42,.10],[1.6,.32,.28,.3,.10],[.4,.42,.22,.55,.09],[.1,.3,.16,.4,.12],[-.8,.36,.24,.35,.10],[-1.9,.3,.16,.35,.16],[.9,.05,.08,.5,.2]]];
  const holes=[[[.9,.25],[1.75,.2],[-.8,.38],[-1.75,.25]],[[.46,.31],[-1.7,.32],[-.6,.32]],[[.35,.24],[1.48,.24],[-1.82,.23],[-.74,.23],[1.79,.23]],[[.31,.19],[-.81,.19],[1.75,-.1]]];
  const wide_=4.75,deep=1.16,tone=[1.24,1.26,1.27,1.12],pink=[.4,.7,.15,.5];
  m.soffit.map=hk.canvas(1024,1024,(c,w,h)=>{
    const band=h/4,broad=noise(w,h,9,9,3),flake=noise(w,h,26,40,5),fine=noise(w,h,120,120,2);
    pixels(c,w,h,(i,px,py,q)=>{
      const k=Math.min(3,Math.floor(py/band)),x=px/w*wide_+S.west,d=(py-k*band)/band*deep+S.beam;
      let near=0;for(const [a,b,s,u,v] of peel[k])near+=.8*s*Math.exp(-(((x-a)/u)**2)-((d-b)/v)**2);
      const f=flake[i]+near,top=k===3?.075:0,bare=step(.68+top,.715+top,f),edge=step(.655+top,.68+top,f)*(1-bare),thin=step(.50,.68,broad[i]*.6+f*.4);
      let v=186*tone[k]*(1+.20*(broad[i]-.5)+.12*(fine[i]-.5)+.05*(flake[i]-.5));
      v*=(1+.125*bare-.045*edge+.07*thin)*(1-.27*Math.exp(-(d-S.beam)/.22));
      for(const [b,far] of [[-2.33,.1],[-.12,.45],[2.19,.1]])if(d<far)v*=1-.24*Math.exp(-Math.max(0,Math.abs(x-b)-.11)/.13);
      const warm=pink[k]*(.35+.65*step(.45,.62,broad[(i+w*37)%broad.length]))*(1-.4*bare);
      const dry=k===3?.35:1;q[0]=v*(1+.05*warm);q[1]=v*(.978-.015*warm-.014*bare);q[2]=v*(.945-.03*warm-.055*bare*dry);
    });
    holes.forEach((list,k)=>{for(const [x,d] of list){const X=(x-S.west)/wide_*w,Y=(k+(d-S.beam)/deep)*band,s=R(2.2,4);c.fillStyle="rgba(120,78,52,.22)";c.beginPath();c.ellipse(X+1,Y+1,s*2.4,s*1.8,r(),0,7);c.fill();c.fillStyle="rgba(34,28,24,.92)";c.beginPath();c.ellipse(X,Y,s,s*.8,r(),0,7);c.fill();
      if(k===3)crack(c,X,Y,-90,-12,12,1.4,.6);}});
    for(let i=0;i<9;i++)crack(c,r()*w,r()*h,R(40,120),R(-14,14),12,1,.4);grain(c,w,h,20000,.10);});
  let slab=0;body.traverse(o=>{if(o.name!=="bonham-113_soffit")return;const p=o.geometry.attributes.position,uv=o.geometry.attributes.uv,k=slab++;
    for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)-S.west)/wide_,1-(k+(p.getZ(i)-F-S.beam)/deep)/4);});
  m.soffit.emissiveMap=m.soffit.map;   // lit from the pale street below: the photographs show them mid grey, never black

  // Between the pier and No. 115 stands a strip of old wall: grey-brown render that peels, with long upright water marks.
  // Soot climbs it from the shop's head and is gone about a metre higher; only on the top storey, beside the balcony,
  // is it black. Along: 0 to .80 is that strip. Nothing in it changes along a level line.
  const under=y=>S.soffit.find(v=>v>y)??18;   // the edge that the water comes from
  m.side.color.set(0xb0ada4);
  m.side.map=tile(512,2048,2.6,18,(c,w,h)=>{
    const run=noise(w,h,30,11,4),fine=noise(w,h,110,46,3),flake=noise(w,h,14,70,4),ragged=noise(w,h,2,90,3);
    pixels(c,w,h,(i,x,y,q)=>{
      const u=x/w*2.6,up=(1-y/h)*18;
      if(u>.80){const v=196*(1+.08*(flake[i]-.5));q[0]=v;q[1]=v*.99;q[2]=v*.96;return;}
      const wander=1.1*(flake[i]-.5)+.8*(run[i]-.5),soot=step(5.75,4.35,up+wander),high=step(12.6,14.2,up+wander),by=step(.12,.62,u+.35*(ragged[i]-.5));
      const wet=.20+.12*soot+high*(.06+.44*by),mark=step(.50,.86,run[i]*.75+fine[i]*.25+wet*.42);
      const bare=step(.60,.625,flake[i]+.03)*(1-.7*soot)*(1-.5*high*by);
      let v=166*(1+.28*(fine[i]-.5)+.16*(flake[i]-.5));v*=(1+.08*bare)*(1-(.52-.14*bare)*mark)*(1-.50*soot)*(1-.34*high*by);
      if(u<.03+.08*(ragged[i]-.35))v*=.45;                      // the ragged joint with the next building
      q[0]=v;q[1]=v*(.972-.012*soot);q[2]=v*(.905+.05*mark);
    });
    grain(c,w,h,30000,.14);});
  // The pier's own narrow face: paler along its west arris, stained under each bracket, filthy beside the shop.
  const jamb=m.wall.clone();jamb.map=tile(256,2048,1,17.2,(c,w,h)=>{
    const run=noise(w,h,16,14,4),fine=noise(w,h,50,120,3);
    pixels(c,w,h,(i,x,y,q)=>{
      const u=x/w,up=(1-y/h)*17.2,fall=under(up)-up-.34,shop=step(5.7,4.3,up+1.2*(run[i]-.5));
      const mark=step(.52,.84,run[i]+.26*Math.exp(-Math.max(0,fall)/.8));
      let v=(u<.15?238:206)*(1+.14*(fine[i]-.5)+.12*(run[i]-.5));v*=1-.34*mark;v*=1-shop*(u<.15?.40:.62+.4*(run[i]-.5));
      q[0]=v;q[1]=v*(.985-.03*shop);q[2]=v*(.955-.08*shop);
    });grain(c,w,h,9000,.12);});
  body.traverse(o=>{if(o.name==="bonham-113_west_pier")o.material=jamb;});
  const wood=(base,light)=>tile(512,512,1.4,1.4,(c,w,h)=>{
    c.fillStyle=base;c.fillRect(0,0,w,h);for(let i=0;i<900;i++){const v=r();c.fillStyle=v<.55?`rgba(44,40,36,${.3*r()})`:`rgba(${light},${.32*r()})`;c.fillRect(r()*w,r()*h,R(1,4),R(20,220));}
    const n=noise(w,h,4,6,4);const im=c.getImageData(0,0,w,h);for(let i=0;i<n.length;i++)for(let k=0;k<3;k++)im.data[i*4+k]*=1+.7*(n[i]-.5);c.putImageData(im,0,0);});
  m.wood.map=wood("#e4e0d8","255,250,240");m.brown.map=wood("#d2c8c2","150,112,98");

  // ---- Joinery: panes, fanlights, iron ----------------------------------------------------------------------
  const grime=std(0x2c211b,.88),clamp=std(0x6f6e6a,.6),board_=std(0x2b2a28,.85);
  const pale=std(0x595954,.55),clear=m.glass,g=S.glass,iron=std(0x23211f,.7),rods=[];
  const pane=(mat,x0,x1,y0,y1,w)=>{const o=add(timber,new T.PlaneGeometry(x1-x0,y1-y0),mat,"pane");o.position.set((x0+x1)/2,(y0+y1)/2,F+w);return o;};
  // What the 2022 photograph shows from west to east; the last one, behind the pipe, is taken from 2020.
  const state=[["shut","gone","pale","gone","pale","shut","shut"],["edge","side","gone","out","shut","shut","shut"],["board","board","board","shut","ajar","shut","shut"]];
  S.floors.forEach((f,k)=>{
    const kind=k?"wood":"brown",sill=f.floor+.86,y1=f.rail-.16;
    for(let i=0;i<S.leaves;i++){
      const a=S.bay[0]+i*S.step+.028,b=a+S.step-.056;
      pane(clear,a+.08,b-.08,sill,y1,g-.03);
      // Upright rods, two cross bars and a row of short loops at each of them.
      for(let j=0;j<7;j++)rods.push([a+.12+(b-a-.24)*j/6,(sill+y1)/2,F+g-.005,.011,y1-sill,.011]);
      const tall=y1-sill;
      for(const t of [.33,.66]){rods.push([(a+b)/2,sill+tall*t,F+g-.003,b-a-.17,.016,.014],[(a+b)/2,sill+tall*t-.055,F+g-.003,b-a-.17,.010,.012]);}
      S.bar(kind,a+.09,b-.09,sill-.24,sill-.20,g-.03,g+.04);     // the moulded drip on the lower panel
      const lo=f.rail+.065,hi=f.top-.075,what=state[k][i];
      if(what==="gone")continue;
      const frame=new T.Group(),half=(b-a)/2,high=hi-lo;frame.name="bonham-113_fanlight";
      const part=(x0,x1,y0,y1)=>{const o=new T.Mesh(new T.BoxGeometry(x1-x0,y1-y0,.045),m[kind]);o.position.set((x0+x1)/2,(y0+y1)/2-high,0);frame.add(o);};
      part(-half,-half+.07,0,high);part(half-.07,half,0,high);part(-half+.07,half-.07,high-.07,high);part(-half+.07,half-.07,0,.07);
      const light=new T.Mesh(new T.PlaneGeometry(2*half-.14,high-.14),what==="pale"?pale:what==="board"?board_:clear);light.position.set(0,-high/2,-.005);frame.add(light);
      frame.position.set((a+b)/2,hi,F+g-.02);
      if(what==="out")frame.rotation.x=-.09;
      if(what==="ajar")frame.rotation.x=-.04;
      if(what==="edge"){frame.position.set(a+half*Math.cos(.62),hi,F+g+half*Math.sin(.62));frame.rotation.y=-.62;}   // hinged at the side, seen edge on
      if(what==="side"){frame.position.set(b+half*.17,hi,F+g+half*.985);frame.rotation.y=Math.PI*.555;}   // swung right out, square to the front
      timber.add(frame);
    }
  });
  const set=(list,mat,name,group)=>{const o=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mat,list.length);o.name="bonham-113_"+name;list.forEach(([x,y,z,a,b,c,rx=0,ry=0,rz=0],i)=>{put.position.set(x,y,z);put.rotation.set(rx,ry,rz);put.scale.set(a,b,c);put.updateMatrix();o.setMatrixAt(i,put.matrix);});put.rotation.set(0,0,0);put.scale.set(1,1,1);group.add(o);return o;};
  set(rods,iron,"window_bars",timber);

  // ---- Ropes: three rows of thin old line, slack, from post to post; the ends are tied to the wall ------------
  const chain=std(0x80776a,.85);chain.map=tile(64,16,.09,1,(c,w,h)=>{c.fillStyle="#d8d2c6";c.fillRect(0,0,w,h);c.strokeStyle="#8d8578";c.lineWidth=7;for(const x of [-16,16,48,80]){c.beginPath();c.moveTo(x,0);c.lineTo(x+16,h);c.stroke();}});
  const eyes=[],line=(pts,k=.0068)=>{const curve=new T.CatmullRomCurve3(pts),g=new T.TubeGeometry(curve,Math.max(12,pts.length*2),k,4),uv=g.attributes.uv,long=curve.getLength();for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*long);return add(body,g,chain,"rope");};
  // One length: how far it hangs, and where along it the lowest point lies, differ from span to span.
  const slung=(a,b,drop,lean=0)=>{const pts=[];for(let i=0;i<=8;i++){const t=i/8,k=4*t*(1-t)*(1+lean*(t-.5));pts.push(new T.Vector3(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-drop*k,F+a[2]+(b[2]-a[2])*t));}line(pts);};
  S.floors.forEach((f,k)=>{
    const P=S.posts,ends=[[S.west+.06,S.beam+.02],...P,[S.east+.02,.02]],[least,most]=[[.15,.24],[.10,.21],[.06,.16]][k];
    for(let s=0;s<ends.length-1;s++)for(const [row,high] of [1.08,.69,.27].entries()){
      const [ax,aw]=ends[s],[bx,bw]=ends[s+1],long=Math.hypot(bx-ax,bw-aw),lift=()=>R(-.03,.03);
      slung([ax,f.floor+high+(s?lift():R(-.12,.10)),aw],[bx,f.floor+high+lift(),bw],Math.min(long*R(least,most),high-.03),R(-.7,.7));
    }
    // Loose ends at the west: a line that has come off the wall and trails to the floor, and a coil left on the post.
    const [x,w]=P[0];
    if(k)slung([x,f.floor+.66,w],[S.west+.12,f.floor+.05,-.40],k===1?.10:.03,.4);
    if(k===1){slung([x,f.floor+.27,w],[S.west+.12,f.floor+.04,-.40],.06);line(Array.from({length:22},(_,i)=>{const a=i*.62,q=.09+.018*Math.sin(i*1.7);return new T.Vector3(x+q*Math.cos(a),f.floor+1.13+q*Math.sin(a),F+w+.03+.002*i);}),.004);}
    for(const [x,w] of P)for(const high of [1.08,.69,.27])eyes.push([x,f.floor+high,F+w,.055,.012,.055]);
    // A flange at the foot of each post.
    for(const [x,w] of P)eyes.push([x,f.floor+.012,F+w,.10,.024,.10]);
  });
  // Polished tube: a bright band that faces you and dark edges, as it mirrors the pale street and the shade beside it.
  hk.shader(m.steel,"bonham-113-steel",`
    vec3 sn=inverseTransformDirection(normal,viewMatrix);
    vec3 ray=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-cameraPosition);
    vec2 a=normalize(sn.xz+1e-5),b=normalize(ray.xz+1e-5);float side=a.x*b.y-a.y*b.x;
    float shine=smoothstep(-.70,-.42,side)*(1.-smoothstep(.02,.34,side)),second=smoothstep(.55,.68,side)*(1.-smoothstep(.74,.86,side));
    float up=smoothstep(.6,.9,abs(sn.y));
    outgoingLight=mix(vec3(.10,.105,.10)+vec3(.95,.96,.93)*shine+vec3(.34,.35,.34)*second,outgoingLight,up);
  `);
  set(eyes,clamp,"post_eyes",body);
  // Timber left on the balconies: a plank on the fourth floor, a slab leaning on the second (2022-11).
  set([[.95,S.floors[2].floor+.32,F-.32,.16,.72,.03,-.3,.2,.42],[1.45,S.floors[0].floor+.36,F-.36,.30,.78,.05,-.35,0,-.35]],m.wood,"planks",body);

  // ---- Shopfront ----------------------------------------------------------------------------------------------
  const gate=S.gate,wide=gate[1]-gate[0],tall=3.32,slat=.083;
  const curtain=hk.canvas(1024,752,(c,w,h)=>{
    const X=v=>(v-gate[0])/wide*w,Y=v=>h-v/tall*h,M=v=>v/wide*w,dirt=noise(w,h,7,5,4),along=noise(w,h,6,90,3);
    const k=slat/tall*h,rows=Math.ceil(tall/slat);
    // Slats, each a tone of its own.
    for(let n=0;n<rows;n++){const y=Y(n*slat),v=R(.78,1.12);c.fillStyle="rgb("+[192*v,182*v,170*v].map(Math.round).join()+")";c.fillRect(0,y-k,w,k);}
    // Ten rows of oblong holes, 189 mm apart; between them the metal is worn pale.
    for(let n=30;n<40;n++){const y=Y((n+.5)*slat);for(let u=gate[0]+.07;u<gate[1];u+=.189){c.fillStyle="rgba(226,216,202,.34)";c.fillRect(X(u+.112),y-k*.30,M(.062),k*.6);c.fillStyle="#070605";c.beginPath();c.roundRect(X(u),y-k*.25,M(.108),k*.52,3);c.fill();}}
    // Rust lies along the slats, thickest just under the holes and at the west end.
    for(const [x,v,l,a] of [[-2.56,2.44,.5,.75],[-2.56,2.36,.42,.8],[-2.56,2.27,.45,.7],[-2.56,2.19,.36,.7],[-2.56,2.11,.3,.45],[-.25,2.36,.75,.75],[-.15,2.28,.6,.6],[.35,2.27,.9,.4],[.9,2.36,1.0,.4],[-1.7,2.36,.7,.28],[-1.2,2.19,1.3,.22],[-2.5,1.45,.6,.4],[-2.4,1.36,.5,.4],[.2,3.2,1.2,.6],[-.1,3.11,.9,.5],[1.1,3.03,1.1,.45],[.7,.45,1.2,.3],[-1.9,.2,1.6,.35]]){
      for(let i=0;i<9;i++){const x0=X(x+l*r()*.5),q=c.createLinearGradient(x0,0,x0+M(l),0),t=r()<.5?"150,78,34":"112,46,28";q.addColorStop(0,x<=-2.5?"rgba("+t+","+a*.62+")":"rgba("+t+",0)");q.addColorStop(.4,"rgba("+t+","+a*.72*r()+")");q.addColorStop(1,"rgba("+t+",0)");c.fillStyle=q;c.fillRect(x0,Y(v)-k*r()*.9,M(l),k*R(.15,.6));}}
    // Old white spray paint west of the wicket: line over line, too thick to read, with a soft edge.
    const spray=(x,y,l,a)=>{const pts=[[x,y]];for(let i=0;i<3;i++)pts.push([pts[i][0]+R(-16,24),pts[i][1]+l*R(-.7,1.1)]);
      for(const [blur,wide,alpha] of [[4,14,.22],[.8,R(6,11),Math.min(.97,a*1.9)]]){c.filter="blur("+blur+"px)";c.strokeStyle="rgba(226,226,222,"+alpha+")";c.lineWidth=wide;c.lineCap="round";c.beginPath();c.moveTo(...pts[0]);c.bezierCurveTo(...pts[1],...pts[2],...pts[3]);c.stroke();}c.filter="none";};
    for(const [v,from,to,n,a] of [[2.0,-2.36,-.95,13,.5],[1.80,-2.40,-.92,24,.62],[1.62,-2.2,-.90,24,.58],[1.46,-1.95,-.98,12,.42]])for(let i=0;i<n;i++)spray(X(from+(to-from)*(i+r()*.8)/n),Y(v+R(-.05,.07)),R(28,52),a*R(.6,1.1));
    // The wicket door in its rust-brown frame.
    const x0=X(-.80),x1=X(-.13);c.strokeStyle="#45291d";c.lineWidth=M(.06);c.strokeRect(x0,Y(1.76),x1-x0,Y(.04)-Y(1.76));c.strokeStyle="rgba(10,7,5,.8)";c.lineWidth=2;c.strokeRect(x0+8,Y(1.72),x1-x0-16,Y(.05)-Y(1.72));
    // The grooves, over paint and rust alike; then soot, which hangs from the top and the west edge.
    for(let n=0;n<=rows;n++){const y=Y(n*slat),q=c.createLinearGradient(0,y-k,0,y);q.addColorStop(0,"rgba(8,6,4,.9)");q.addColorStop(.16,"rgba(255,246,232,.22)");q.addColorStop(.45,"rgba(40,32,26,.02)");q.addColorStop(.82,"rgba(20,14,10,.42)");q.addColorStop(1,"rgba(8,6,4,.92)");c.fillStyle=q;c.fillRect(0,y-k,w,k);}
    const im=c.getImageData(0,0,w,h),d=im.data;
    for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){const v=(1-y/h)*tall,soot=.14*step(2.40,2.52,v)+.62*step(2.95,3.42,v+.6*(dirt[i]-.5))+.75*step(.22,0,x/w*wide+.3*(dirt[i]-.5)),f=(1+.35*(dirt[i]-.5)+.5*(along[i]-.5))*Math.max(.07,1-soot);for(let n=0;n<3;n++)d[i*4+n]*=f;}
    c.putImageData(im,0,0);
    c.fillStyle="#dcdbd2";c.fillRect(X(-.35),Y(31.5*slat)-3,16,6);c.fillRect(X(-.17),Y(31.5*slat)-3,15,5);   // two dabs of tape in the holes
    for(const x of [-2.02,-1.72,-1.50])c.fillRect(X(x),Y(.16),R(10,17),5);
    const low=c.createLinearGradient(0,Y(.26),0,h);low.addColorStop(0,"rgba(8,6,5,0)");low.addColorStop(.6,"rgba(8,6,5,.45)");low.addColorStop(1,"rgba(8,6,5,.92)");c.fillStyle=low;c.fillRect(0,Y(.26),w,h);   // one soft shadow along the foot
    grain(c,w,h,12000,.14);
  });
  const front=add(timber,new T.PlaneGeometry(wide,tall),std(0xa19a92,.68,{metalness:.1,map:curtain}),"shutter_face");front.position.set((gate[0]+gate[1])/2,.04+tall/2,F-.46);
  // The bare tube it rolls on, brown with rust, and four black lumps of bearing and grease.
  timber.traverse(o=>{if(o.name==="bonham-113_drum")o.material=grime;});
  for(const [i,x] of [-2.36,-1.21,.01,1.26].entries()){const g=new T.CylinderGeometry(.105,.115,.17,11,2).rotateZ(Math.PI/2),p=g.attributes.position;for(let j=0;j<p.count;j++){const q=1+.10*Math.sin(p.getY(j)*31+i*2)+.08*Math.sin(p.getZ(j)*43+i);p.setY(j,p.getY(j)*q);p.setZ(j,p.getZ(j)*q);}g.computeVertexNormals();const o=add(timber,g,m.dark,"bearing");o.position.set(x,3.44,F-.55);}
  const black=std(0x141210,.85),grey=std(0x77746c,.75),wire=(points,k,mat=black)=>add(body,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(([x,y,w])=>new T.Vector3(x,y,F+w))),24,k,4),mat,"cable");
  const yb=S.soffit[0]-.34;
  // Cables of every thickness slung under the beam, none of them straight, gathered at the west end into a tangle that
  // drops beside the shopfront; three have come loose.
  for(let i=0;i<15;i++){const y=yb-.015-.013*i+R(-.01,.01),w=-.50+R(-.03,.05),pts=[[-2.72-R(0,.3),y-R(.02,.18),w-.03]];for(let j=0;j<6;j++)pts.push([-2.45+j*.94+R(-.1,.1),y+R(-.035,.02)-(j%2?.02:0),w+R(-.02,.02)]);wire(pts,i%4===0?R(.018,.026):R(.005,.013));}
  for(let i=0;i<9;i++){const x=-2.80+R(-.13,.13),low=[2.45,3.3,1.2,3.7,2.9,2.2,3.5,4.0,2.7][i],pts=[[x+R(-.1,.2),yb-.06,-.50]];for(let j=1;j<=6;j++)pts.push([x+R(-.06,.06),yb-.06-(yb-low)*j/6,-.50+R(-.03,.06)]);if(i%3===0)pts.push([x+.12,low+.10,-.45],[x+.15,low+.32,-.46]);wire(pts,i%3===1?R(.012,.018):R(.004,.009),i===2?grey:black);}
  wire([[-1.12,yb-.13,-.49],[-.82,4.35,-.47],[-.5,4.03,-.48],[-.44,3.98,-.52]],.007);
  wire([[-.40,3.97,-.52],[-.02,3.80,-.44],[.42,3.735,-.42],[.95,3.77,-.38],[1.5,3.74,-.2],[2.42,3.74,.04]],.006,grey);
  wire([[-1.35,yb-.15,-.49],[-.7,4.52,-.47],[0,4.57,-.47],[.7,4.70,-.47],[2.2,yb-.03,-.45]],.004,grey);

  // The wall above the opening, black with soot: 113 painted on it, and the old board 彭裕泰, read from the right (2022-11).
  const board=add(body,new T.PlaneGeometry(S.bay[1]-S.bay[0],yb-4.09),std(0x675e50,.95,{map:hk.canvas(1024,256,(c,w,h)=>{
    const a=noise(w,h,14,5,5),b=noise(w,h,60,6,3),wide=S.bay[1]-S.bay[0];
    pixels(c,w,h,(i,x,y,q)=>{const soot=step(.42,.06,y/h+.35*(a[i]-.5))+.8*step(.10,.0,x/w+.1*(a[i]-.5)),v=190*(1+.6*(a[i]-.5)+.5*(b[i]-.5))*Math.max(.05,1-soot);q[0]=v;q[1]=v*.99;q[2]=v*.93;});
    c.save();c.translate((.76-S.bay[0])/wide*w,h*.55);c.fillStyle="rgba(24,17,15,.62)";c.font='700 56px "Arial Narrow","Noto Sans TC",sans-serif';c.textAlign="center";c.textBaseline="middle";c.scale(.86,1);c.fillText("№113",0,0,190);c.restore();
    grain(c,w,h,9000,.3);
  })}),"lintel_face");board.position.set((S.bay[0]+S.bay[1])/2,(yb+4.09)/2,F-.66);
  const sign=new T.Group();sign.name="bonham-113_sign";body.add(sign);
  add(sign,walls([[-1.0,F-.60],[.385,F-.60],[.385,F-.62],[-1.0,F-.62]],4.10,4.57,{bottom:true}),std(0x24261f,.95),"sign_board");
  const face=add(sign,new T.PlaneGeometry(1.38,.47),std(0x8f8b7f,.93,{map:hk.canvas(768,260,(c,w,h)=>{
    c.fillStyle="#8d9a8b";c.fillRect(0,0,w,h);c.fillStyle="#b7ac9c";c.fillRect(w*.035,h*.08,w*.93,h*.85);
    c.fillStyle="#a2443b";c.font='700 196px "Kaiti TC","Noto Serif TC",serif';c.textAlign="center";c.textBaseline="middle";
    ["泰","裕","彭"].forEach((t,i)=>c.fillText(t,w*(.19+.31*i),h*.53));
    // Half the paint is gone: board and letters flake alike, and soot covers what is left.
    const flake=noise(w,h,26,10,4),soot=noise(w,h,6,3,4),im=c.getImageData(0,0,w,h),d=im.data;
    for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){const off=step(.53,.58,flake[i])*.62,f=(1-.55*step(.30,0,y/h+.3*(soot[i]-.5)))*(1+.8*(soot[i]-.5));for(let n=0;n<3;n++)d[i*4+n]=(d[i*4+n]*(1-off)+[128,122,108][n]*off)*f;}
    c.putImageData(im,0,0);grain(c,w,h,6000,.18);
  })}),"sign_face");face.position.set(-.308,4.335,F-.545);

  // ---- Rainwater pipe: clamps, and the remains of handbills on its lowest metres ---------------------------------
  const [px,pw]=S.pipe,ring=new T.CylinderGeometry(.075,.075,.028,12,1,true),clamps=[.64,2.49,4.16,6.02,7.05,8.11,10.2,12.08,13.69,15.55],o=new T.InstancedMesh(ring,clamp,clamps.length);
  o.name="bonham-113_clamps";clamps.forEach((h,i)=>{put.position.set(px,h,F+pw);put.updateMatrix();o.setMatrixAt(i,put.matrix);});body.add(o);
  // Paper torn off in layers: ragged pale scraps over grey glue, a few red and white stickers. Nothing on them can be read.
  const bills=add(body,new T.CylinderGeometry(.0705,.0705,2.42,14,1,true),std(0xe2dfd6,.85,{map:hk.canvas(256,1024,(c,w,h)=>{
    const glue=noise(w,h,6,22,4);pixels(c,w,h,(i,x,y,q)=>{const v=214*(1-.34*step(.50,.62,glue[i]));q[0]=v;q[1]=v*.985;q[2]=v*.95;});
    const scrap=(x,y,a,b,col)=>{for(const ox of [0,-w]){const st=[];c.beginPath();for(let i=0;i<26;i++){const t=i/26*4,e=Math.floor(t),f=t-e,k=R(-.09,.05);st.push(k);const p=[[f,k],[1-k,f],[1-f,1-k],[k,1-f]][e];c.lineTo(x+ox+p[0]*a,y+p[1]*b);}c.closePath();c.fillStyle=col;c.fill();c.strokeStyle="rgba(84,78,70,.6)";c.lineWidth=1;c.stroke();}};
    for(let i=0;i<70;i++)scrap(r()*w,r()*h,R(24,92),R(18,64),r()<.62?"rgba("+[236,234,228].map(v=>v-Math.round(24*r())).join()+","+R(.5,.95)+")":"rgba("+(r()<.5?"168,164,156":"146,142,136")+","+R(.3,.7)+")");
    for(const [y,deep] of [[.18,30],[.52,17]])for(const x of [0,.34,.67]){const X=(x+.12*r())*w,Y=(y+.02*r())*h;scrap(X,Y,R(50,66),deep,"rgba(186,70,62,.72)");for(let i=0;i<4;i++){c.fillStyle="rgba(240,226,220,.6)";c.fillRect(X+R(6,40),Y+R(3,deep-6),R(3,12),R(1.5,4));}}
    for(let i=0;i<64;i++){const x=r()*w,y=r()*h;c.strokeStyle=r()<.2?"rgba(52,86,150,.6)":"rgba(40,38,36,.6)";c.lineWidth=R(1,2.4);c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+R(-14,22),y+R(-14,14),x+R(-12,24),y+R(-10,22),x+R(0,24),y+R(-8,14));c.stroke();}
    grain(c,w,h,5000,.2);const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"rgba(222,218,208,1)");g.addColorStop(.03,"rgba(222,218,208,0)");g.addColorStop(.74,"rgba(214,208,196,0)");g.addColorStop(.80,"rgba(214,208,196,.8)");g.addColorStop(1,"rgba(170,158,138,.9)");c.fillStyle=g;c.fillRect(0,0,w,h);})}),"bills");bills.position.set(px,1.27,F+pw);
  // A small card tied to the pipe, red lettering too small to read, and a coil of old cable at its foot.
  const card=add(body,new T.BoxGeometry(.21,.115,.012),std(0xd9d3cb,.8,{map:hk.canvas(128,64,(c,w,h)=>{c.fillStyle="#f2ece6";c.fillRect(0,0,w,h);c.strokeStyle="#4f8d8c";c.lineWidth=7;c.strokeRect(0,0,w,h);for(let y=17;y<46;y+=8){c.fillStyle="rgba(196,64,64,.75)";for(let x=30;x<106;x+=R(8,14))c.fillRect(x,y,R(4,8),5);}})}),"card");card.position.set(px-.03,2.76,F+pw+.085);
  // Loose line at the foot of the pipe: it comes down the pipe, hangs in long uneven loops, and the last of them lie flat.
  {const own=hk.rng(77),O=(a,b)=>a+(b-a)*own(),loop=[[-.05,.66,.075],[-.055,.52,.08],[-.03,.40,.09]];
    for(let n=0;n<5;n++){const cx=O(-.02,.09),half=O(.055,.10),low=O(-.10,.03),high=O(.24,.40)-.035*n,lean=O(-.05,.08);
      for(let i=0;i<9;i++){const a=2*Math.PI*i/9+1.8,y=(low+high)/2+(high-low)/2*Math.sin(a),lie=Math.max(0,.012+.006*n-y);   // what would go below the paving spreads out on it
        loop.push([cx+half*Math.cos(a)*O(.75,1.2)+lean*(y-.1)*2+lie*O(.2,1.1),Math.max(y,.012+.006*n),.085+.012*n+lie*O(1.1,1.7)+O(-.008,.012)]);}}
    loop.push([.24,.012,.22],[.36,.012,.17],[.43,.012,.24]);
    add(body,new T.TubeGeometry(new T.CatmullRomCurve3(loop.map(([x,y,w])=>new T.Vector3(px+x,y,F+pw+w-.02))),230,.0052,4),black,"loose_line");}

  // ---- The torn sheet on the gable, the broken moulding on the pier, the scrap of film at the west end ------------
  const lead=std(0xb4b2ab,.8,{side:T.DoubleSide}),film=std(0xc6cac9,.5,{side:T.DoubleSide,transparent:true,opacity:.62,depthWrite:false});
  const crease=(light,folds,dark)=>(c,w,h)=>{const a=noise(w,h,10,4,4);pixels(c,w,h,(i,x,y,q)=>{const v=light*(1+.35*(a[i]-.5));q[0]=v;q[1]=v*.995;q[2]=v*.98;});
    for(let i=0;i<folds;i++){const x=r()*w,y=r()*h,dx=R(-26,26),dy=R(10,70),v=r()<.55;c.strokeStyle=v?"rgba(58,54,48,"+dark*R(.35,1)+")":"rgba(255,255,252,"+R(.15,.5)+")";c.lineWidth=R(.8,2.6);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+dx*.2,y+dy*.6,x+dx,y+dy);c.stroke();}};
  lead.map=hk.canvas(512,256,crease(205,170,.6));film.map=hk.canvas(256,256,crease(226,60,.14));
  const cloth=(cols,rows,at,mat,name)=>{const p=[],uv=[],index=[];for(let i=0;i<=cols;i++)for(let k=0;k<=rows;k++){const v=at(i/cols,k/rows);p.push(v[0],v[1],F+v[2]);uv.push(i/cols,k/rows);if(i&&k){const b=p.length/3-1,a=b-rows-1;index.push(a-1,a,b,a-1,b,b-1);}}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(index);g.computeVertexNormals();return add(body,g,mat,name);};
  // Thin cloth over the crown of the gable and down its east side to the pier: it lies on the wall top, turns over the
  // edge and hangs in soft folds. Along it: x, height of the wall top, how far the hem hangs, how much it is bunched up.
  const A=S.arch,over=x=>A.y+Math.sqrt(Math.max(0,A.r*A.r-(x-A.x)**2));
  const lay=[[.12,0,.01,0],[.34,0,.05,.03],[.55,0,.07,.05],[.72,0,.12,.03],[.86,0,.20,.03],[.97,0,.34,.03],[1.05,18.40,.22,.02],[1.14,18.28,.09,.04],[1.26,18.23,.05,.10],[1.40,18.17,.09,.10],[1.56,18.12,.13,.05],[1.70,18.09,.12,.09],[1.80,18.06,.09,.11],[1.92,18.03,.08,.10],[2.06,18.02,.05,.07],[2.29,18.01,.03,.05]].map(v=>v[1]?v:[v[0],over(v[0]),v[2],v[3]]);
  const along=t=>{const q=t*(lay.length-1),i=Math.min(lay.length-2,Math.floor(q)),f=q-i,e=f*f*(3-2*f);return lay[i].map((v,k)=>v+(lay[i+1][k]-v)*(k<2?f:e));};
  const wave=(a,b)=>Math.sin(a*2.1+b*1.3)*.5+Math.sin(a*4.7-b*2.1+1.1)*.3+Math.sin(a*9.3+b*3.7+4.1)*.2;
  cloth(132,16,(t,v)=>{
    const [x0,y,hang,bunch]=along(t),s=t*15,x=x0+(x0<1.1?.035*Math.max(0,x0-A.x)/A.r:0),edge=A.w+.012;
    if(v<.45){const q=v/.45;return [x,y+.012+bunch*Math.sin(Math.PI*Math.min(1,q*.9+.1))*(.6+.7*wave(s*.75,q*2)),A.w-.38+(edge-A.w+.38)*q];}
    const q=(v-.45)/.55,drop=hang*(1+.16*wave(s*1.1,7))+.006*Math.sin(s*11)*Math.sin(s*7.1),fold=Math.sin(s*2.9+1.6*wave(s,2))*.5+.5*wave(s*1.5,q*2);
    return [x+.03*q*wave(s*.8,3),y+.012+bunch*.35*(1-q)*(.6+.7*wave(s*.75,3))-drop*q,edge+Math.sin(Math.min(1,q*3)*Math.PI/2)*(.012+.05*Math.min(1,hang*3.5)*(.5+.5*fold))];
  },lead,"torn_sheet");
  // A scrap of plastic film caught on the west end of the canopy: a low torn piece, thin enough to see through.
  const lobes=x=>Math.max(.55*Math.max(0,1-((x+1.56)/.27)**4)**.4*(1-.35*(x+1.56)),.24*Math.max(0,1-((x+1.18)/.32)**4)**.4,.02);
  cloth(48,12,(t,v)=>{const x=-1.84+1.0*t,q=lobes(x)*(1+.09*Math.sin(t*17)+.06*Math.sin(t*41+1));return [x-.06*v*q,S.roof-.01+q*v,.40+.02*wave(t*9,v*2)-.06*v*v];},film,"film");
  // The sunk panel on the pier's front: a thin raised frame, whole at the top, broken off below, two pieces still hanging.
  for(const [x0,x1,y0,y1,w1] of [[2.335,2.36,16.80,17.46,.022],[2.385,2.40,16.86,17.41,.012],[2.36,2.80,17.435,17.46,.022],[2.40,2.79,17.395,17.41,.012],[2.795,2.82,17.10,17.46,.018]])box(body,m.wall,x0,x1,y0,y1,-.01,w1,"frame");
  for(const [x,y,w,a,b,c,rz,ry] of [[2.60,16.80,.035,.24,.05,.10,.10,.2],[2.47,16.83,.02,.13,.045,.06,-.2,0],[2.79,16.90,.045,.20,.055,.075,.95,-.4]]){
    const g=new T.BoxGeometry(a,b,c,2,1,1),p=g.attributes.position,jag=(x,y,z)=>.16*Math.sin(x*71+y*133+z*57);for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),j=jag(X,Y,Z);p.setXYZ(i,X*(1+j*.6),Y*(1+j*2),Z*(1+j));}
    const flat=g.toNonIndexed();flat.computeVertexNormals();const o=add(body,flat,m.slab,"fragment");o.position.set(x,y,F+w);o.rotation.set(0,ry,rz);}
  // Broken render on the wall beside the gable, below the sheet.
  const scar=m.slab.clone();scar.map=tile(256,256,1.35,1.5,(c,w,h)=>{const a=noise(w,h,5,5,4),b=noise(w,h,3,4,4);pixels(c,w,h,(i,x,y,q)=>{const off=step(.53,.56,a[i]),rim=step(.50,.53,a[i])*(1-off),v=226*(1+.18*(b[i]-.5))*(1-.06*off-.09*rim);q[0]=v;q[1]=v*.99;q[2]=v*.96;});grain(c,w,h,2600,.16);});
  body.traverse(o=>{if(o.name==="bonham-113_shoulder_east")o.material=scar;});

  // Brick paving to the kerb, in the single-building view only: on the map the street area draws it.
  if(detail===undefined){
    const ground=new T.Group();ground.name="bonham-113_ground";root.add(ground);
    const paving=std(0x865a4c,.92);hk.masonry(paving,.2,.1,1);
    const slab=add(ground,walls([[-W-2.5,F+2.6],[W+2.5,F+2.6],[W+2.5,F-1.4],[-W-2.5,F-1.4]],-.14,0),paving,"paving");
    m.paving=paving;add(ground,walls([[-W-2.5,F+2.88],[W+2.5,F+2.88],[W+2.5,F+2.6],[-W-2.5,F+2.6]],-.14,.0),std(0x8d8a84,.9),"kerb");slab.receiveShadow=true;
    // The neighbours' plots are left as one plain surface: they are other people's models, or not yet made.
    m.plots=std(0x8f8d87,.95);add(ground,walls([[-W-2.5,F-1.4],[W+2.5,F-1.4],[W+2.5,S.BACK-2.5],[-W-2.5,S.BACK-2.5]],-.14,-.01),m.plots,"plots").receiveShadow=true;
  }

  const rooms=window.HK_PROPS.rooms({hk,seed:"bonham-113"});
  rooms(clear,"home",{lit:0,hang:[0,0,0,0],mirror:.035,depth:4,fill:.4,wall:[.10,.10,.10],floor:[.06,.05,.05],cloth:[[.30,.28,.25],[.22,.24,.26],[.26,.22,.18],[.2,.22,.24]],glass:[.38,.42,.45]});
  rooms.finish(root);
  // The marks of water, soot and peeling are painted above where the photographs show them: here only a trace is added.
  const aged=window.HK_PROPS.weather({hk,seed:5});
  aged(m.pier,"concrete",{runs:.05,foot:.12,broad:.015,patch:0,salt:0,top:.5});
  aged(m.slab,"concrete",{runs:.10,foot:0,broad:.03,patch:0,salt:0,top:.8});aged(scar,"concrete",{runs:0,foot:0,broad:.03,patch:0,salt:0,top:.8});
  for(const k of [m.wall,m.beam,jamb])aged(k,"concrete",{runs:.06,foot:.1,broad:.03,patch:0,salt:0,top:.7});
  aged(m.side,"concrete",{runs:0,foot:.2,broad:.03,patch:0,salt:0});aged(m.party,"concrete",{runs:.12,foot:.2,broad:.02,patch:0,salt:0});
  aged(m.roof,"tile",{});
  aged(m.wood,"timber",{bleach:.45,runs:.06});aged(m.brown,"timber",{bleach:.05,runs:.06});
  aged(m.pipe,"paint",{runs:.2,foot:.4});aged(m.shutter,"paint",{runs:.4});
  aged(m.dark,"shade");aged(front.material,"shade");
  for(const k of [m.steel,m.drip,grey,black,grime,pale,clamp,bills.material,lead,film,chain,board_])aged(k,"paint",{broad:0,runs:0,foot:0,top:0,patch:0});
  if(m.paving){aged(m.paving,"shade");aged(m.plots,"shade");}
  window.closeBonham113.finish=()=>aged.finish(root);
};
