// OSM, © OpenStreetMap contributors. Coordinates relative to Exchange Square,
// east and south in metres. Street and podium heights are not survey levels.
window.buildPedderFrontages=(kit,onMap=false)=>{
  const {far,mat,glass,metal,ring,slab,gallery,ground:g}=kit;
  const stone=mat(0xcfc4b1),white=mat(0xddd8ca),trim=metal(0xbcb4a1),iron=metal(0x50535a);
  const dark=glass("retail",0x363333,.21,16,2.1),grey=glass("prince",0x52545a,.31,83,2.32);
  const blue=glass("chater",0x446577,.49,115,1.6);
  kit.hk.masonry(stone,1.2,.86);
  // Map indices belong to the Landmark. In the district the same geometry
  // is already in the parent coordinate system.
  function local([x,z]){
    if(!onMap)return [x,z];
    const a=-37.5*Math.PI/180,u=x+21,v=z-319;
    return [u*Math.cos(a)+v*Math.sin(a),v*Math.cos(a)-u*Math.sin(a)];
  }
  function frontage(outline,tower,top,n,kind){
    const base=outline.map(local),wall=tower.map(local);
    const prince=kind==="prince",chater=kind==="chater",y0=prince?16:14.2;
    slab(g,dark,base,.15,y0);
    ring(base,({panel:p,w})=>{
      const n=Math.max(1,Math.ceil(w/3.25));
      for(let j=0;j<=n;j++)p(g,trim,w*(j/n-.5),y0/2,.093,.15,y0,.24);
      for(const y of [4.7,8.05,y0])p(g,stone,0,y,.13,w+.29,.62,.52);
      if(!far)for(let j=0;j<n;j++){
        const x=w*((j+.5)/n-.5);
        p(g,iron,x,2.63,.21,w/n-.19,4.02,.33);
        p(g,grey,x,2.61,.46,w/n-.59,3.65,.2);
        p(g,trim,x,2.61,.6,.072,3.65,.12);
      }
      p(g,white,0,y0+.34,.04,w+.48,.52,.55);
    });
    slab(g,chater?blue:grey,wall,y0,top-y0);
    ring(wall,({panel:p,w},i)=>{
      const bays=Math.ceil(w/(prince?2.52:chater?1.71:3.48));
      const dy=(top-y0)/n;
      for(let j=0;j<=n;j++){
        const y=y0+dy*j;
        p(g,prince?stone:chater?iron:trim,0,y,.2,w+.48,chater?.23:.78,.59);
        if(!far&&!chater)p(g,white,0,y+.38,.36,w+.35,.13,.43);
      }
      for(let j=0;j<bays;j++){
        const x=w*(j/bays-.5);
        p(g,chater?trim:white,x,(top+y0)/2,.28,j===0&&!chater?1.21:prince?.48:.148,top-y0,.63);
        if(!far&&!chater)p(g,iron,x+w/bays*.5,(top+y0)/2,.11,.071,top-y0,.17);
      }
      if(prince)for(let j=0;j<bays;j++)p(g,white,w*(j/bays-.5),top-1.44,.51,.36,4.48,.68);
      if(!prince&&!chater&&w<6)p(g,white,0,(top+y0)/2,.38,w,top-y0,.73);
      p(g,stone,0,top+.31,0,w+.24,.59,.42);
    });
  }
  frontage([[85.4,331.93],[137.69,346.62],[156.84,278.46],[104.55,263.77]],
    [[147.75,280.31],[111.35,270.1],[109.45,276.83],[107.04,276.15],[93.98,322.66],[96.39,323.34],[94.61,329.66],[131.02,339.88],[132.79,333.56],[135.2,334.23],[148.26,287.73],[145.85,287.05]],83.7,23,"prince");
  frontage([[28.49,240.61],[26.51,245.2],[19.41,250.98],[68.96,317.7],[77.49,312.09],[93.38,259.19]],
    [[75.05,280.96],[78.45,285.57],[61.82,297.84],[58.42,293.24],[53.8,296.63],[34.9,271.02],[39.5,267.61],[36.1,263],[52.73,250.74],[56.13,255.35],[60.74,251.94],[79.65,277.57]],124,34,"alexandra");
  frontage([[84.59,182.68],[71.48,229.32],[1.98,209.75],[.09,205.36],[25.92,166.08]],
    [[31.39,170.83],[32.2,167.99],[36.08,169.17],[79.5,181.25],[68.97,219.06],[13.3,203.56],[20.67,177.12],[22.05,177.51],[24.44,168.89]],136.4,27,"chater");
  for(const [a,b,y] of [[[80.99,300.42],[93.29,303.86],9.95],[[38.31,219.98],[32.35,241.7],6.79]]){
    gallery(g,local(a),local(b),y,4.1,stone,trim,grey);
  }
  // Pick up the southern end of Exchange Square's existing covered span.
  // Keep its 8.2 m datum through to the Chater House portal.
  kit.walk(g,[[79.52,91.45],[71.76,103.76],[35.98,160.23],[33.42,168.36]].map(local),8.2,5,stone,iron,trim);
  for(const xy of [[79.52,91.45],[65,114.44],[50.45,137.39],[35.98,160.23]]){
    const [x,z]=local(xy);
    kit.tube(g,stone,x,3.88,z,.69,7.92,.81,14);
  }
};
window.statueSquarePools=[
    [[200.5,236.4],[194.9,255.8],[214.4,261.4],[219.9,241.9]],
    [[185.0,331.4],[195.0,334.5],[189.6,351.6],[179.6,348.4],[180.1,347.0]],
    [[178.2,287.8],[190.4,291.5],[189.0,296.0],[184.9,294.8],[185.4,293.1],[177.3,290.6]],
    [[160.0,333.7],[165.2,335.3],[162.8,343.2],[170.2,345.4],[168.9,349.7],[156.2,345.9]],
    [[195.1,311.0],[201.1,312.9],[198.2,321.9],[206.3,324.5],[204.0,331.6],[190.0,327.2],[193.1,317.2]],
    [[200.6,294.4],[199.5,297.7],[206.4,299.9],[205.2,303.9],[212.1,306.1],[214.4,298.7]],
    [[195.1,311.0],[193.1,317.2],[190.7,316.4],[188.3,315.7],[186.0,314.9],[183.6,314.2],[179.8,313.0],[181.7,306.8],[185.5,308.0],[187.9,308.7],[190.3,309.5],[192.7,310.2]],
];
window.buildStatueSquare=(kit,onMap=false)=>{
  const {hk,mat,metal,glass,slab,beam,box,tube,oval,face,ring,edge,tree,ground:g}=kit;
  if(!onMap)window.buildPedderFrontages(kit);
  const white=mat(0xf6eddb),pale=mat(0xe2d7c0),grey=mat(0x7e807d),slate=mat(0x3e4540);
  const bronze=metal(0x494539),railing=metal(0x939899),paving=mat(0xb5a99b),tile=mat(0xa19b8c),green=mat(0x547346);
  const aqua=mat(0x86c6bc,.32,.14),blue=mat(0x507f8b),pine=mat(0x355d53),red=mat(0x8e3b2b);
  const line=mat(0xf3c962),sign=mat(0x31614c),pane=glass("platform",0x567374,.26,5,1.2);
  hk.masonry(paving,.62,.33);hk.masonry(tile,1.25,.42);hk.masonry(pale,1.38,.71);
  const bark=mat(0x615140),foliage=[0x557443,0x4e6b36,0x698747,0x496b35].map(c=>mat(c));
  const jitter=hk.rng(1904);
  function gardenTree(x,y,z,h){
    tree(g,x,y,z,h);
    for(let i=0;i<7;i++){
      const a=i*2.3999,d=h*(.14+jitter()*.087);
      const px=x+Math.sin(a)*d,pz=z+Math.cos(a)*d,py=y+(.62+jitter()*.24)*h;
      beam(g,bark,[x,y+h*.32,z],[px,py,pz],.135);
      oval(g,foliage[i%4],px,py,pz,.18*h,.135*h,.171*h,a);
    }
  }
  if(onMap){
    for(const poly of window.statueSquarePools){
      slab(g,aqua,poly,-.27,.31);
      ring(poly,({panel:p,w})=>p(g,tile,0,.065,0,w+.12,.41,.47));
    }
  }
  const south=[[161,280],[222,298.7],[204,364],[142.1,346.6]];
  const north=[[191,227],[236,239],[226.8,270.6],[181.5,257.5]];
  for(const poly of [south,north]){
    slab(g,paving,poly,-.33,.31);
    ring(poly,({panel:p,w})=>p(g,pale,0,-.069,0,w,.21,.34));
  }
  // Pale stripes in the paving break at the raised coping.
  for(let i=0;i<5;i++){
    const {panel:p,w}=edge([159.1-3*i,287+10*i],[218-3*i,305+10*i]);
    for(let j=0;j<4;j++)p(g,pale,0,-.009,j*.35,w,.014,.128);
  }
  // Folded concrete parasols. Build the curved section on each column line.
  function canopy(a,b,d,crests=2){
    const {pt,w,panel:p}=edge(a,b);
    const point=(i,t,h=0)=>{
      const f=i/(crests*16);
      return pt((f-.5)*w,3.78+.59*Math.cos(f*crests*Math.PI*2)+h,t*d/2);
    };
    for(let i=0;i<crests*16;i++){
      for(const t of [-1,1]){
        face(g,white,point(i,t),point(i+1,t),point(i+1,t,-.21),point(i,t,-.21));
        face(g,white,point(i,-1,t===1?0:-.21),point(i+1,-1,t===1?0:-.21),point(i+1,1,t===1?0:-.21),point(i,1,t===1?0:-.21));
      }
    }
    for(const i of [0,crests*16])face(g,pale,point(i,1),point(i,-1),point(i,-1,-.21),point(i,1,-.21));
    for(let k=0;k<crests;k++){
      const x=((k+.5)/crests-.5)*w;
      for(const t of [-1,1])p(g,white,x,1.53,t*d*.33,.23,3.14,.24);
      for(const z of [-.86,.86]){
        p(g,slate,x,.24,z,w/crests-.8,.42,.43);
        p(g,tile,x,.51,z,w/crests-.65,.12,.56);
      }
    }
  }
  canopy([153.93,332.09],[150.27,344.05],3.5);
  canopy([181.68,313.57],[178.52,323.57],4);
  canopy([186.49,298.3],[183.63,307.37],4);
  canopy([210.1,312.42],[196.27,308.07],4.75,3);
  canopy([200.13,336.15],[193.82,356.18],4.75,4);
  // Paved crossing of the narrower pool, stairs and metal balusters.
  const foot=edge([191.21,306.61],[187.45,318.53]);
  foot.panel(g,pale,0,.46,0,6.61,.38,2.89);
  for(const t of [-1,1]){
    for(let j=0;j<7;j++)foot.panel(g,tile,t*(3.44+j*.362),.55-j*.089,0,.391,.15,2.87);
    for(let k=0;k<8;k++)foot.panel(g,railing,k*.91-3.18,1.09,t*1.37,.048,.95,.055);
    foot.panel(g,railing,0,1.56,t*1.37,6.63,.062,.079);
  }
  for(const s of [-1,1]){
    for(const t of [-1,1]){
      beam(g,railing,foot.pt(3.23*t,1.56,s*1.37),foot.pt(5.81*t,1.01,s*1.37),.064);
      for(let i=0;i<7;i++)foot.panel(g,railing,t*(3.44+i*.362),1.02-i*.081,s*1.37,.05,.97,.05);
    }
  }
  // Tiled water wall, the northern fountain and the south pool.
  const wall=edge([181.1,344],[190.9,347]);
  wall.panel(g,blue,0,1.09,0,10.29,2.19,.79);
  for(let i=0;i<24;i++)for(let j=0;j<5;j++)for(const z of [-.43,.43]){
    wall.panel(g,(i+j)%3?aqua:pine,(i-11.5)*.42,.23+j*.413,z,.376,.38,.096);
  }
  wall.panel(g,pale,0,2.21,0,10.54,.16,1.04);
  const jet=mat(0xb8dfde);
  for(const [x,z,r,n] of [[207.4,248.9,5,26],[188.27,338.8,1.36,11]]){
    tube(g,slate,x,.23,z,r*.73,.34,r*.67,40);
    for(let j=0;j<n;j++){
      const a=2*Math.PI*j/n;
      tube(g,jet,x+Math.sin(a)*r,.47,z+Math.cos(a)*r,.067,.91,.028,8);
    }
  }
  // Mario Raggi, Sir Thomas Jackson, facing the bank on Des Voeux Road.
  const sx=171.04,sz=329.33;
  for(const [h,w,d,m] of [[.16,2.98,.32,tile],[.43,2.54,.25,pale],[.71,2.21,.33,tile],[1.72,1.72,1.79,pale],[2.66,2.03,.19,tile],[2.82,1.89,.16,bronze]])
    box(g,m,sx,h,sz,w,d,w*.86,-.27);
  const figure=edge([170.08,329.06],[172,329.6]),at=figure.pt;
  figure.panel(g,bronze,0,1.78,.762,1.06,.69,.052);
  for(const s of [-1,1]){
    beam(g,bronze,at(.19*s,2.99,.05*s),at(.144*s,4.02,0),.2,.25);
    oval(g,bronze,...at(.19*s,2.98,.09+.05*s),.135,.104,.236);
    beam(g,bronze,at(.36*s,4.85,0),at(.41*s,4.32,.08),.173);
    beam(g,bronze,at(.41*s,4.32,.08),at(.28*s,4.01,.19),.155);
    oval(g,bronze,...at(.28*s,4.02,.19),.092,.139,.089);
  }
  oval(g,bronze,sx,4.43,sz,.4,.61,.252);
  tube(g,bronze,sx,4.07,sz,.386,.75,.29,16);
  oval(g,bronze,sx,5.169,sz,.206,.275,.211);
  oval(g,bronze,...at(0,5.16,.196),.055,.056,.061);
  oval(g,bronze,...at(0,5.03,.167),.155,.16,.082);
  // Cenotaph. The north garden is across Chater Road.
  for(let j=0;j<6;j++)box(g,pale,265.51,.13+j*.229,259.61,11.2-j*.88,.256,8.9-j*.92,-.277);
  for(const [y,w,h,d] of [[2.11,5.26,1.55,3.42],[6.66,4.67,7.66,2.9],[10.55,4.94,.3,3.1],[11.16,4.3,.97,2.63],[11.79,3.92,.34,2.21],[12.29,3.59,.69,1.64]])
    box(g,pale,265.51,y,259.61,w,h,d,-.277);
  for(const dx of [-3,-2,2,3])tube(g,bronze,265.51+dx,5.37,259.61+dx*.27,.057,8.05);
  // MTR street structure, garden beds and tree rows.
  const mtr=edge([160.99,295.31],[154.19,317.54]);
  mtr.panel(g,tile,0,1.58,-5,23.26,3.18,9.48);
  mtr.panel(g,slate,0,2.59,-.16,22.9,.86,.17);
  mtr.panel(g,white,0,3.37,-5,23.68,.33,10.46);
  for(let j=-10;j<=10;j++)mtr.panel(g,grey,j,2.54,-.064,.071,1.21,.15);
  const rng=hk.rng(435);
  for(const [x,z,l,d] of [[169.7,309.8,25,5],[210.61,321.73,20,4],[206.31,349,19,6],[217.4,304.9,6,9],[158.23,324.5,6,7]]){
    box(g,green,x,.15,z,d,.34,l,-.29);
    for(let j=1;j<l;j+=1.16){
      const k=j-l/2;
      oval(g,j%3<1?pine:green,x-.292*k,.51,z+.956*k,d*.54,.49+rng()*.3,1.27,-.29);
    }
    for(let j=3;j<l;j+=6.8){
      const k=j-l/2;gardenTree(x-.292*k,.41,z+.956*k,6+rng()*3.8);
    }
  }
  for(const [x,z] of [[148,337],[154,314],[156,307],[158,299],[161,291],[184,280],[202,286],[221,263],[188,253],[196,236],[231,249]])gardenTree(x,0,z,6+rng()*4);
  if(onMap)return; // Leave road surfaces and rails to the atlas.
  // Measured platform centrelines on Des Voeux Road, on either side of the rails.
  for(const [a,b] of [[[235.76,382.12],[208.67,375.03]],[[47.16,303.53],[62.88,324.73]]]){
    const {w,panel:p}=edge(a,b);
    p(g,tile,0,.008,0,w,.29,1.29);
    p(g,green,0,3.28,0,w-.85,.18,1.49);
    p(g,pale,0,3.134,0,w-.86,.13,1.48);
    p(g,pane,0,1.74,.57,w-1.54,2.62,.099);
    for(let i=0;i<=9;i++)p(g,sign,(i/9-.5)*(w-1.37),1.63,.52,.091,3.19,.129);
    for(const y of [.36,1.09,2.93])p(g,sign,0,y,.57,w-1.15,.107,.19);
  }
  function fence(a,b){
    const {w,panel:p}=edge(a,b);
    const n=Math.ceil(w/2.5);
    for(let j=0;j<=n;j++)p(g,railing,w*(j/n-.5),.51,0,.069,1.17,.063);
    for(let j=0;j<n*9;j++)p(g,railing,w*(j/(n*9)-.5),.67,0,.027,.71,.028);
    for(const y of [.28,1.06])p(g,railing,0,y,0,w,.059,.063);
  }
  for(const [a,b] of [[[207,389],[218,392]],[[231,395.6],[237.5,397.3]],[[209,366.9],[223,370.7]],[[95.6,334.8],[134.4,345.6]],[[110,259],[151,271.1]],[[113.4,249.9],[147.1,260.2]],[[31.1,267.1],[52.1,295.2]],[[12,283.7],[31.3,309.4]]])fence(a,b);
  // Bank Street tram refuge, paired wires, yellow crossing bars and signals.
  const tram=edge([178.01,373.95],[197.71,379.4]);
  tram.panel(g,pale,0,.022,0,20.46,.31,1.21);
  tram.panel(g,green,0,3.24,0,19.36,.18,1.57);
  tram.panel(g,white,0,3.12,0,19.25,.084,1.49);
  for(let j=-9;j<=9;j+=3){
    tram.panel(g,sign,j,1.61,.49,.108,3.1,.11);
    if(j<9)tram.panel(g,pane,j+1.5,1.65,.52,2.88,2.05,.071);
  }
  for(const s of [-1,1]){
    tram.panel(g,sign,0,2.77,.668*s,7.46,.54,.09);
    hk.lettering(g,"銀行街    BANK STREET",6,.535,...tram.pt(0,2.76,.729*s),tram.r+(s<0?Math.PI:0),"#fffbe0","Arial");
  }
  for(let i=0;i<8;i++){
    const [x,,z]=tram.pt(-98+i*21.4,-.11,0);
    if(i<7)for(const t of [-1.55,1.55])tram.panel(g,slate,-87.3+i*21.4,5.72,t,21.44,.042,.044);
    tube(g,slate,x,3.24,z,.081,6.94,.051,10);
    tram.panel(g,slate,-98+i*21.4,5.87,0,.073,.085,4.78);
  }
  const bend=edge([5,251.8],[60.05,325.98]);
  for(let i=-2;i<=2;i++){
    tube(g,slate,...bend.pt(21*i,3.24,0),.084,6.96,.054,10);
    bend.panel(g,slate,21*i,5.87,0,.077,.089,4.84);
    if(i<2)for(const s of [-1.52,1.52])bend.panel(g,slate,21*i+10.5,5.72,s,21.08,.045,.044);
  }
  for(const t of [-1.53,1.53]){
    beam(g,slate,bend.pt(42,5.72,t),tram.pt(-98,5.72,t),.045);
  }
  for(const [x,z] of [[170.1,270.9],[144.9,359.9],[202.96,377.06]]){
    const e=edge([x-.96,z-.27],[x+.96,z+.27]);
    for(let i=-7;i<=7;i++)e.panel(g,line,0,.027,i*1.29,4.19,.035,.36);
    for(const t of [-1,1]){
      tube(g,grey,...e.pt(t*2.65,1.95,t*9.14),.067,4.2);
      e.panel(g,slate,t*2.65,3.29,t*9.14,.46,1.16,.36);
      for(let k=0;k<3;k++)oval(g,[sign,line,red][k],...e.pt(t*2.65,2.94+k*.345,t*9.14+.192),.118,.118,.081);
    }
  }
  for(const [x,z] of [[121,249.2],[139,254.7],[165,263],[182.2,279.1],[212,287.2],[105.2,339],[157.5,351.2],[210,366.6],[238,374.6]]){
    tube(g,grey,x,4.9,z,.107,10.28,.067);
    beam(g,grey,[x,9.62,z],[x-.78,10.39,z+2.26],.097);
    box(g,slate,x-.86,10.34,z+2.43,.45,.17,1.09,-.29);
    box(g,white,x-.86,10.23,z+2.43,.37,.073,.94,-.29);
  }
  for(const [x,z] of [[164.4,353.8],[174.1,356.6],[181.2,358.6],[196,362.8],[216.7,274.4],[220.7,275.6],[204.8,271]]){
    tube(g,grey,x,1.4,z,.052,2.82);
    box(g,white,x,1.8,z,.52,.89,.094,-.27);
    oval(g,red,x,2.77,z,.31,.31,.072,-.27);
  }
};
