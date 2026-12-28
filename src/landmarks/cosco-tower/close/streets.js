// Near view, single model only: Wing Lok Street with the lay-by before the square, and Bonham Strand and Queen's Road Central.
// Centre lines and house fronts: OpenStreetMap (ways 148228878, 1215805491, 148228831, 1201898418 and their pavements), turned
// into metres of this model. Surfaces, paint and furniture: photographs of 2020 to 2026. Widths of the carriageways are estimates.
window.buildCoscoStreets=(K,M,P,Q,{std})=>{
  const {T,hk,front}=K,{N}=P,holder=K.group("studio"),D=.14;
  const at=(line,x)=>{if(x<=line[0][0])return line[0][1];for(let i=1;i<line.length;i++)if(x<=line[i][0]){const [a,b]=[line[i-1],line[i]];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}return line.at(-1)[1];};
  const smooth=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t)),r=window.HK_PROPS.roadside({hk,group:holder,seed:"cosco-tower"});
  const joint={color:[.10,.095,.09],width:.009};
  const make={
    grey:()=>r.bricks({size:[.60,.30],joint,mix:[[.30,.29,.268,.5],[.245,.238,.222,.35],[.205,.20,.19,.15]]}),          // 17, 20: grey pavers
    red:()=>r.bricks({size:[.205,.103],joint,mix:[[.33,.145,.112,.55],[.245,.105,.088,.28],[.37,.185,.15,.17]]}),       // 54, 17: red clay
    rose:()=>r.bricks({size:[.30,.15],joint,mix:[[.40,.295,.25,.5],[.33,.24,.21,.3],[.46,.38,.335,.2]]}),               // 57: pale rose pavers
    lane:()=>r.concrete({path:true,slab:[5.5,3.1],patch:.14,from:[.235,.224,.198],to:[.34,.325,.288]}),                  // 17, 53, 54: pale concrete, its bays unequal
    main:()=>r.concrete({path:true,slab:[6,3.3],patch:.12,from:[.20,.194,.180],to:[.29,.280,.258]}),
    tar:()=>r.asphalt({along:"z",tone:1.1}),kerb:()=>std("kerb","#a59a8a",.9)};
  const solid={},soft={},pick=(kind,fade)=>(fade?soft:solid)[kind]??=(()=>{const m=make[kind]();m.name="street-"+kind;if(fade)Object.assign(m,{vertexColors:true,transparent:true,depthWrite:false});return m;})();
  const sheets=new Map();
  // Ground between two lines z = a(x) and z = b(x), at the height y(x). It fades over the last metres of [x0, x1] and, with `out`, towards b.
  function strip(kind,x0,x1,a,b,y,{ends=[1,1],out=false}={}){
    const n=Math.max(2,Math.ceil((x1-x0)/1.6)),cols=out?5:3,E=16;
    for(let i=0;i<n;i++){const u=x0+(x1-x0)*i/n,v=x0+(x1-x0)*(i+1)/n,edge=x=>Math.min(ends[0]?smooth((x-x0)/E):1,ends[1]?smooth((x1-x)/E):1);
      const fade=out||edge(u)<.999||edge(v)<.999,key=kind+fade;if(!sheets.has(key))sheets.set(key,{m:pick(kind,fade),fade,p:[],t:[],c:[]});const s=sheets.get(key);
      for(let j=0;j<cols;j++){const q=(x,k)=>{const A=a(x),B=b(x),z=A+(B-A)*k/cols;return {p:[x,y(x,z,k/cols),z],t:[x,z-A],c:edge(x)*(out?1-smooth(k/cols):1)};},e=[q(u,j),q(u,j+1),q(v,j+1),q(v,j)];
        for(const k of b(u)>a(u)?[0,1,2,0,2,3]:[0,2,1,0,3,2]){s.p.push(...e[k].p);s.t.push(...e[k].t);s.c.push(1,1,1,e[k].c);}}}
  }
  const kerb=(x0,x1,line,y,side,ends)=>{ // granite edge: `side` 1 where the road lies towards +z
    const z=x=>line(x);strip("kerb",x0,x1,x=>z(x)-side*.16,z,y,{ends});
    const F=.02;strip("kerb",x0,x1,z,x=>z(x)+side*F,(x,_,k)=>y(x)-(D+.02)*k,{ends});};

  // ---- Wing Lok Street, level. South kerb, the edge of the square, the kerb round the clock tower; north kerb and house fronts.
  const rim=[...Q.edge].sort((a,b)=>a[0]-b[0]).filter(([x])=>x>-6.4&&x<15.4),flat=h=>()=>h,road=-D,S1=x=>at([[-92,-31.3],[-59,-31.7],[-14.5,-31.9],[-12,-31.2],[-9.5,-29.9],...rim.map(([x,z])=>[x,z-.62]),[17.2,-37.0],[19,-37.9],[40,-41.3],[58,-44.3],[74,-46.9]],x);
  const N1=x=>at([[-92,-37.8],[-17,-38.2],[-8,-39.2],[5.6,-41.0],[19,-43.2],[58.7,-49.8],[74,-52.3]],x),arc=N.line.map(p=>[p[0],p[1]]).sort((a,b)=>a[0]-b[0]);
  const wall=x=>x<-58.7?at([[-92,-25.6],[-58.7,-25]],x):x<-8.4?at(arc,x)+1.6:x<21.6?at([[-8.4,-25.4],...rim.map(([x,z])=>[x,z+.3]),[16,-33.6],[21.6,-31.4]],x):at([[21.6,-31.4],[29.7,-31.5],[32.5,-33.2],[36.6,-35.1],[40.2,-35.7],[44.2,-36.2],[49.2,-35.0],[51,-37.3],[74,-41]],x);
  const X0=-92,X1=74;
  strip("lane",X0,X1,S1,N1,flat(road));strip("grey",X0,X1,wall,x=>S1(x)+.16,flat(-.02));kerb(X0,X1,S1,flat(-.02),-1,[1,1]);
  for(const [a,b,e] of [[X0,-15,[1,0]],[-5,X1,[0,1]]]){strip("red",a,b,x=>N1(x)-.16,x=>N1(x)-2.3,flat(-.02),{ends:e});strip("red",a,b,x=>N1(x)-2.3,x=>N1(x)-5,flat(-.02),{ends:e,out:true});kerb(a,b,N1,flat(-.02),1,e);}
  strip("lane",-15,-5,N1,x=>N1(x)-8,flat(road),{ends:[0,0],out:true}); // mouth of Rumsey Street, and the kerbs along it
  for(const [x,s] of [[-15,1],[-5,-1]])for(const [k,a,b] of [["kerb",0,2.3],["kerb",2.3,5]]){const z=N1(x),fade=a>0,key=k+fade;if(!sheets.has(key))sheets.set(key,{m:pick(k,fade),fade,p:[],t:[],c:[]});
    const q=sheets.get(key),v=[[-D-.02,a],[-D-.02,b],[-.02,b],[-.02,a]];for(const i of s>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]){q.p.push(x,v[i][0],z-v[i][1]);q.t.push(v[i][1],v[i][0]);q.c.push(1,1,1,fade&&v[i][1]===b?0:1);}}
  // The island between the street and the lay-by.
  {const I=[[-5.6,-34.3],[-3.4,-33.1],[1,-32.0],[7,-32.5],[10,-34.2],[12,-36.9]],lo=x=>at([[-5.6,-34.3],[12,-36.9]],x);strip("grey",-5.6,12,x=>at(I,x),lo,flat(-.02),{ends:[0,0]});kerb(-5.6,12,x=>at(I,x)+.16,flat(-.02),1,[0,0]);kerb(-5.6,12,x=>lo(x)-.16,flat(-.02),-1,[0,0]);}
  // Asphalt drive over the pavement into the car park (20).
  strip("tar",31.8,40.4,x=>wall(x)+1.2,x=>S1(x)+.02,x=>-.005,{ends:[0,0]});
  const mark=(line,o={})=>r.line(line,{y:road,wear:.55,...o}),along=(f,a,b,off,o)=>{const q=[];for(let x=a;x<=b+.01;x+=2)q.push([x,f(x)+off]);mark(q,o);};
  for(const o of [-.28,-.5]){along(S1,-66,-16,o,{color:"yellow",width:.1});along(S1,19,31,o,{color:"yellow",width:.1});}along(N1,-66,-18,.34,{color:"yellow",width:.12,wear:.8});
  for(const o of [0,.5])mark([[-15.4-o,-32.6],[-13.6-o,-37.6]],{dash:.6,gap:.3,width:.2});             // give way at the lay-by (17)
  for(const x of [-58,-56.9,-55.8,-54.7,-31,-29.9])r.grate(x,N1(x)+.36,{y:road});
  for(const [x,o,s] of [[-52,-3,.8],[-44,-1.8,.6],[-36.5,-3.6,.7],[-27,-2.2,.6],[-21,-4,.7],[3,-9.6,.7],[24,-3,.7]])r.cover(x,S1(x)+o,{y:road,size:s});
  r.hydrant(21.3,-36.9,{y:-.02});r.hydrant(-16.2,-39.3,{y:-.02});

  // ---- Bonham Strand and Queen's Road Central. The ground falls to the west along the foot of the wall (24, 26).
  const fall=x=>x>-26.5?4+.3*Math.max(0,Math.min(1,(-20.5-x)/6)):Math.max(1.1,2.3+.05*(x+66)),up=h=>x=>fall(x)+h;
  const foot=x=>at([[-90,9.5],[-67.65,16.5],[-59.2,18.5],[-49.7,20.9],[-40.5,23.3],[-34.3,24],[-26,23.4],[-20,23.1],[-18.6,25.4],[-15.5,29.6],[-8.3,36.2],[-5,37.2],[3,39.8],[12,44.3],[22,49.8],[26,51.2],[34.6,54.2],[58,65.6]],x);
  const S2=x=>at([[-90,15.4],[-82,17.9],[-67.5,22],[-53.6,25.5],[-39,29.1],[-28.9,32.2],[-18,35.6],[-9.5,39.9],[-5,41.2],[2,43.6],[10.9,47.7],[21,53.2],[34,60],[58,72]],x);
  const N2=x=>at([[-90,21.8],[-82,23.9],[-53.6,31.4],[-39,35.2],[-33,37.6],[-29,42],[-24,50],[-18,55.5],[-8,55.6],[3.4,54.2],[22.5,64],[34,70],[58,82]],x),Y0=-90,Y1=58;
  strip("main",Y0,Y1,S2,N2,up(-D-.02));strip("rose",Y0,Y1,foot,x=>S2(x)-.16,(x,_,k)=>fall(x)-.02-.02*(1-k)*smooth((x+24)/4));kerb(Y0,Y1,S2,up(-.02),1,[1,1]);
  strip("rose",Y0,Y1,x=>N2(x)+.16,x=>N2(x)+2.2,up(-.02));strip("rose",Y0,Y1,x=>N2(x)+2.2,x=>N2(x)+5,up(-.02),{out:true});kerb(Y0,Y1,N2,up(-.02),-1,[1,1]);
  {const lane=[];for(let x=-6;x<=44;x+=2.2)lane.push(x);for(let i=0;i<lane.length;i+=2){const x=lane[i],z=t=>(S2(t)*.62+N2(t)*.38)+.4;r.line([[x,z(x)],[x+1.8,z(x+1.8)]],{y:fall(x)-D-.034,width:.12,wear:.7});}}
  for(const [x,k,s] of [[-46,.4,.7],[-33,.6,.7],[-12,.35,.8],[4,.7,.7],[17,.4,.7]])r.cover(x,S2(x)+(N2(x)-S2(x))*k,{y:fall(x)-D-.015,size:s});

  for(const {m,fade,p,t,c} of sheets.values()){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(t,2));if(fade)g.setAttribute("color",new T.Float32BufferAttribute(c,4));g.computeVertexNormals();
    const o=new T.Mesh(g,m);o.name="studio_only_road_extension";o.receiveShadow=true;if(fade)o.renderOrder=-2;holder.add(o);}

  // ---- the sides without a street photograph: a plain pavement that fades
  const pave=pick("grey",true),skirt=(q,rings)=>{const pts=[q[0]];for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/4);for(let k=1;k<=n;k++)pts.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]);}
    const F=front(pts,{round:q.length>6}),c=F.cuts(0,F.L),P0=[],C0=[],U0=[];
    for(let i=0;i<c.length-1;i++)for(const [p,s,a,b] of rings){const e=(u,d)=>{const o=F.p(u,0),f=F.p(u,0,d);return [f[0],Math.min(K.street(o[0],o[2]),4+.3*Math.max(0,Math.min(1,(-20.5-o[0])/6)))-.03,f[2]];},v=[e(c[i],p),e(c[i],s),e(c[i+1],s),e(c[i+1],p)],al=[a,b,b,a];for(const k of [0,1,2,0,2,3]){P0.push(...v[k]);C0.push(1,1,1,al[k]);U0.push(v[k][0],v[k][2]);}}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(P0,3));g.setAttribute("color",new T.Float32BufferAttribute(C0,4));g.setAttribute("uv",new T.Float32BufferAttribute(U0,2));g.setAttribute("normal",new T.Float32BufferAttribute(P0.map((_,k)=>k%3===1?1:0),3));
    const o=new T.Mesh(g,pave);o.name="studio_only_road_extension";o.receiveShadow=true;o.renderOrder=-3;holder.add(o);};
  pave.side=T.DoubleSide;
  skirt([[-58.76,-25.47],[-58.6,5.4]],[[-.3,12,1,1],[12,18,1,0]]);skirt([[-66.24,3.0],[-65.65,5.8],[-66.2,8.85],[-66.9,13.1],[-67.65,17.2]],[[-.3,6,1,1],[6,11,1,0]]);
  for(const q of [[[57.1,-16.6],[49.1,-18.3],[44.8,-15.3],[39.3,-16.7]],[[39.3,-16.7],[40.0,-19.3],[41.2,-24.2],[44.2,-36.5]]])skirt(q,[[-.5,2.8,1,1],[2.8,5,1,0]]);
  skirt([[34.6,55.2],[56.2,-7.3],[57.4,-16.7]],[[-.7,2.8,1,1],[2.8,5.5,1,0]]);skirt([[54.16,-8.05],[57.1,-16.6]],[[-.3,1.3,1,1]]); // the wall steps back here

  // ---- a row of square planters along the kerb (17) and lamp posts with a crook and a hanging globe (17, 20, 53)
  const add=(g,m,x,y,z,turn=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=turn;o.castShadow=o.receiveShadow=true;o.name="studio_only_road_extension";holder.add(o);return o;};
  const tub=new T.CylinderGeometry(.5,.38,.55,4,1).rotateY(Math.PI/4).translate(0,.275,0),earth=new T.BoxGeometry(.6,.03,.6);
  const G=window.HK_PROPS.grove({group:holder,seed:"cosco-street"},"close"),stone=std("planter","#9d968b",.85);
  for(let i=0;i<8;i++){const x=-23.8-i*2.0-(i>2?1.4:0),z=S1(x)+.75;add(tub,stone,x,-.02,z);add(earth,M.soil,x,.52,z);G.shrubs([[x-.12,.5,z],[x+.12,.5,z]],{height:.42,width:.62,kind:"green",seed:i+3});}
  G.plant("cosco-street");
  const post=K.lathe([[.17,0],[.17,.25],[.13,.32],[.13,1.0],[.16,1.06],[.075,1.2],[.06,3.4],[.085,3.46],[.055,3.55],[.045,7.3],[.02,7.36]],14),crook=new T.TorusGeometry(.62,.028,8,20,Math.PI),inner=new T.TorusGeometry(.2,.016,6,16,Math.PI*1.7),hood=K.lathe([[.05,.34],[.12,.3],[.25,.1],[.27,.02]],16),globe=new T.SphereGeometry(.2,14,10);
  for(const x of [-16.2,-49.4,23.2]){const z=S1(x)+.42;add(post,M.fin,x,-.02,z);add(crook,M.fin,x,7.2,z-.62,Math.PI/2);add(inner,M.fin,x,7.3,z-.42,Math.PI/2);add(hood,M.fin,x,6.86,z-1.24);add(globe,M.lamp,x,6.86,z-1.24);}

  // ---- signs, signals and railings, each where a photograph shows it. The words are those one can read there; banners stay blank.
  const zinc=std("zinc","#8d979c",.5,.3),pole=new T.CylinderGeometry(.038,.038,1,10).translate(0,.5,0),stick=(x,y,z,h)=>add(pole,zinc,x,y,z).scale.set(1,h,1);
  const face=(W,H,draw)=>{const m=std("sign","#ffffff",.55);m.map=hk.canvas(Math.round(256*Math.min(4,W/H)),256,(c,w,h)=>{c.textAlign="center";c.textBaseline="middle";draw(c,w,h);});return m;};
  const plate=(m,x,y,z,W,H,turn,both=true)=>add(new T.BoxGeometry(W,H,.03),[zinc,zinc,zinc,zinc,m,both?m:zinc],x,y,z,turn);
  const arrow=(c,x,y,s,a)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle="#f1f3f2";c.beginPath();for(const [u,v] of [[-.09,.42],[.09,.42],[.09,-.1],[.27,.06],[.27,-.14],[0,-.42],[-.27,-.14],[-.27,.06],[-.09,-.1]])c.lineTo(u*s,v*s);c.fill();c.restore();},sans='"Noto Sans TC","PingFang TC",sans-serif';
  const blue=a=>face(1,1,(c,w,h)=>{c.fillStyle="#1f5fa8";c.fillRect(0,0,w,h);c.strokeStyle="#e8ecee";c.lineWidth=9;c.strokeRect(6,6,w-12,h-12);arrow(c,w/2,h/2,w*.9,a);}),ahead=blue(0);
  // Queen's Road name plate behind the fountain (59)
  const name=face(2.2,.5,(c,w,h)=>{c.fillStyle="#1b1c1d";c.fillRect(0,0,w,h);c.fillStyle="#dcdcd4";c.beginPath();for(const [u,v] of [[.02,.5],[.1,.1],[.9,.1],[.98,.5],[.9,.9],[.1,.9]])c.lineTo(u*w,v*h);c.fill();c.fillStyle="#1b1c1d";c.font=`600 74px ${sans}`;c.fillText("Queen's Road Central",w/2,h*.31,w*.62);c.font=`700 84px ${sans}`;c.fillText("皇后大道中",w/2,h*.68,w*.42);c.font=`600 50px ${sans}`;c.fillText("161-181",w*.175,h*.68);c.fillText("183-189",w*.825,h*.68);});
  {const x=16,s=.52,z=S2(x)-.75,turn=-Math.atan(s),y=fall(x);for(const e of [-.62,.62])stick(x+e*Math.cos(turn),y-.02,z-e*Math.sin(turn),2.0);plate(name,x,y+2.2,z,2.2,.5,turn);}
  // direction sign and the finger to the toilets, facing the traffic from the east (57)
  const ways=face(2.6,1.7,(c,w,h)=>{c.fillStyle="#1d5fae";c.fillRect(0,0,w,h);c.strokeStyle="#e6e8e4";c.lineWidth=6;c.strokeRect(5,5,w-10,h-10);c.fillStyle="#f1f2ee";c.textAlign="left";c.font=`600 38px ${sans}`;c.fillText("Wan Chai (N)",24,40);c.font=`600 44px ${sans}`;c.fillText("灣仔(北)",24,92);c.font=`600 38px ${sans}`;c.fillText("North Point",24,142);arrow(c,w*.86,72,90,Math.PI/4);});
  const toilets=face(1.05,.5,(c,w,h)=>{c.fillStyle="#1f4f86";c.fillRect(0,0,w,h);c.fillStyle="#e9e4d2";c.beginPath();for(const [u,v] of [[.02,.05],[.8,.05],[.98,.5],[.8,.95],[.02,.95]])c.lineTo(u*w,v*h);c.fill();c.fillStyle="#1a1a1a";c.font=`700 84px ${sans}`;c.fillText("Toilets",w*.35,h*.3,w*.55);c.fillText("公廁",w*.33,h*.72);c.beginPath();for(const [u,v] of [[.66,.14],[.78,.14],[.92,.5],[.78,.86],[.66,.86],[.8,.5]])c.lineTo(u*w,v*h);c.fill();});
  {const x=11,z=S2(x)-.7,y=fall(x);for(const e of [-.9,.9])stick(x,y-.02,z-.9+e,4.0);plate(ways,x+.06,y+3.1,z-.9,2.6,1.7,Math.PI/2,false);stick(x+2.2,y-.02,z+.8,2.75);plate(toilets,x+2.26,y+2.5,z+.8,1.05,.5,Math.PI/2);}
  // signals at the junction with Wellington Street and Bonham Strand (24, 59)
  for(const [x,side,turn,o] of [[-18.7,-1,.35,{show:"green"}],[-29.5,-1,Math.PI*.55,{}],[-11,-1,-Math.PI*.6,{}],[8.5,1,Math.PI/2,{}],[-31,1,Math.PI*.9,{}]])r.signal(x,side<0?S2(x)-.55:N2(x)+.6,turn,{y:fall(x)-.02,...o});
  {const x=-27.3,z=S2(x)-.55,y=fall(x);stick(x,y-.02,z,3.0);plate(ahead,x,y+2.2,z,.45,.6,.4);} // 24
  // railings of flat rails and upright bars along both kerbs, open at the crossings
  const rails=(line,off,a,b)=>{for(let x=a;x<b-.1;){const X=Math.min(b,x+3.6),y=(fall(x)+fall(X))/2-.03;r.rail([[x,line(x)+off],[X,line(X)+off]],{y,bars:true,color:"#a3a9ab"});x=X;}};
  rails(S2,-.42,-7,23);rails(S2,-.42,-27,-20.5);rails(N2,.42,10.5,30);rails(N2,.42,-62,-33);
  for(const [x,c] of [[4.4,"#9db7c4"],[8.2,"#b9707a"],[19,"#9db7c4"]]){const X=x+1.9,m=std("banner",c,.8);plate(m,(x+X)/2,fall(x)+.56,(S2(x)+S2(X))/2-.47,1.9,.66,-Math.atan2(S2(X)-S2(x),X-x));}
  // lamp posts: one arm on the far pavement (57), two arms before the square (25), and the tall mast with its ring of floodlights (24)
  r.lamp(25,N2(25)+1,Math.PI,{y:fall(25)-.02,height:9.6,color:"#8d979c"});r.lamp(-44,N2(-44)+1,Math.PI,{y:fall(-44)-.02,height:9.6,color:"#8d979c"});for(const a of [.45,.45+Math.PI])r.lamp(-6.5,S2(-6.5)-.75,a,{y:fall(-6.5)-.02,height:9.4,color:"#8d979c"});
  {const x=-16.8,z=S2(x)-.75,y=fall(x);add(K.lathe([[.3,0],[.3,.06],[.2,.1],[.19,1.6],[.1,16],[.3,16.05],[.3,16.2],[.02,16.3]],16),zinc,x,y-.02,z);const lamp=new T.BoxGeometry(.5,.34,.3).translate(0,0,.5);for(let i=0;i<6;i++)add(lamp,M.fin,x,y+16.1,z,i*Math.PI/3).rotation.set(.5,i*Math.PI/3,0,"YXZ");}
  // yellow box of the junction (26, 59)
  {const a=-23,b=-9,at_=(s,t)=>{const x=a+(b-a)*s;return [x,S2(x)+1.3+t*9.6];},put=q=>r.line(q,{y:fall((q[0][0]+q.at(-1)[0])/2)-D-.012,color:"yellow",width:.14,wear:.5}),run=(p,q)=>{const n=5,l=[];for(let i=0;i<=n;i++)l.push(at_(p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n));for(let i=0;i<n;i++)put([l[i],l[i+1]]);};
    for(const [p,q] of [[[0,0],[1,0]],[[1,0],[1,1]],[[1,1],[0,1]],[[0,1],[0,0]]])run(p,q);for(let k=1;k<10;k++){const c=k/5;run([Math.max(0,c-1),Math.min(1,c)],[Math.min(1,c),Math.max(0,c-1)]);run([Math.max(0,c-1),1-Math.min(1,c)],[Math.min(1,c),1-Math.max(0,c-1)]);}}
  // Wing Lok Street (17): turn right, two ahead-only plates, the parking plate on its green post, a grey cabinet
  {const y=-.02,at1=(x,o=.45)=>[x,y,S1(x)+o];stick(...at1(-15.6),2.7);{const round=face(1,1,(c,w,h)=>{c.fillStyle="#1f5fa8";c.fillRect(0,0,w,h);c.strokeStyle="#e8ecee";c.lineWidth=8;c.beginPath();c.arc(w/2,h/2,w*.46,0,7);c.stroke();arrow(c,w/2,h/2,w*.85,Math.PI/2);}),disc=new T.CircleGeometry(.3,28),z=S1(-15.6);add(disc,round,-15.6,2.45,z+.4,Math.PI);add(disc,zinc,-15.6,2.45,z+.402);}stick(...at1(-18.5),2.7);plate(ahead,-18.5,2.4,S1(-18.5)+.4,.34,.5,Math.PI);
    const park=face(.45,1.1,(c,w,h)=>{c.fillStyle="#d9d8d0";c.fillRect(0,0,w,h);c.fillStyle="#e0ab22";c.fillRect(0,0,w,h*.3);c.fillStyle="#24479a";c.beginPath();c.arc(w/2,h*.15,h*.1,0,7);c.fill();c.strokeStyle="#c0322b";c.lineWidth=7;c.stroke();c.fillStyle="#222";c.font=`700 24px ${sans}`;c.fillText("8-10",w/2,h*.42);c.fillText("5-7",w/2,h*.55);for(let i=0;i<5;i++)c.fillRect(w*.15,h*(.68+.06*i),w*.7,3);});
    add(pole,M.green,...at1(-24.6)).scale.set(1,2.9,1);plate(park,-24.6,2.4,S1(-24.6)+.4,.42,1.05,Math.PI,false);add(new T.BoxGeometry(.75,1.25,.45),std("cabinet","#a39c90",.8),-28.0,.6,S1(-28)+.85);}
  for(const o of r.finish("studio_only_road_extension")){o.castShadow=!/paint/.test(o.name);o.name="studio_only_road_extension";}
};
