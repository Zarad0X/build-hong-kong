// The narrow elevation faces Pedder Street. The right-hand return faces the
// lane to Theatre Lane. Positive Z is the street, heights in local metres.
window.buildPedder=detail=>{
  const k=window.makeCentralParts("pedder",detail,1924);
  const {T,far,hk,mat,metal,glass,emit,box,tube,beam,face,slab,oval,edge,ring,rect,pi,base,body,ground,roof,
    warm,shadow,brass,iron,steel,coal,concrete,granite,paving,windowPane,letters,parapet,equipment,camera,sides,rng,done}=k;
  const limestone=mat(0xd5cdbd),cream=mat(0xede6d7),ash=mat(0xb9b1a4),mortar=mat(0x837d72);
  const bronze=metal(0x493525),black=metal(0x242323),lamp=mat(0xffb144,.39,.13,{emissive:0xff7c1b,emissiveIntensity:1.41});
  const amber=mat(0xc5712e,.4,.28,{emissive:0xdb6e1e,emissiveIntensity:.49});
  const clear=mat(0x514432,.28,.08,{transparent:true,opacity:.121,depthWrite:false});
  const shades=[0x272825,0x40362d,0x34312b,0x383532].map((c,i)=>glass("sash"+i,c,.133,37,2.1));
  const consoleMesh=far?null:window.PedderConsole(T),palm=far?null:window.PedderPalm(T),scroll=far?null:window.PedderScroll(T);
  hk.masonry(limestone,1.286,.562,1);hk.masonry(cream,1.113,.645,1);hk.masonry(ash,.763,.413,1);
  const z=25.27,front=edge([-6.56,z],[6.56,z]),side=edge([6.56,z],[6.56,-z]),back=edge([6.56,-z],[-6.56,-z]);
  const p=front.panel,pt=front.pt;
  const plan=rect(13.12,50.54);
  slab(ground,paving,[[-6.63,-26.35],[-6.63,28.42],[7.99,28.42],[7.99,-26.35]],-.23,.341);
  slab(base,ash,plan,.085,.118);
  // The rear of the arcade is 4.2 m from the face. No full-footprint
  // ground-storey box behind the arches, including on the map.
  box(base,limestone,0,4.275,-2.12,13.12,8.28,46.3);
  box(base,cream,-6.26,4.27,z-2.13,.599,8.31,4.26);
  box(base,cream,0,7.739,z-2.18,12.76,1.272,4.118);
  box(base,cream,0,7.08,z-2.22,12.03,.118,3.37);
  const bays=[[-4.046,2.076],[0,3.346],[4.046,2.076]];
  function arch(e,u,spring,r,depth,m,target,major=false){
    const at=(a,r,h,d)=>e.pt(u+r*Math.cos(a),spring+h*Math.sin(a),d);
    const n=far?18:54,rise=r*(major?1:.78);
    for(let j=0;j<n;j++){
      const a=j*pi/n,b=(j+1)*pi/n,A=at(a,r,rise,.001),B=at(b,r,rise,.001);
      const ceiling=q=>[q[0],spring+rise+.04,q[2]];
      face(target,m,A,B,ceiling(B),ceiling(A));
      face(target,m,B,A,at(a,r,rise,-depth),at(b,r,rise,-depth));
      const C=at(a,r,rise,-depth),D=at(b,r,rise,-depth);
      face(target,m,D,C,ceiling(C),ceiling(D));
      if(far)continue;
      const outer=major?.51:.142,d=major?.092:.057;
      const A1=at(a,r+outer,rise+outer,d),B1=at(b,r+outer,rise+outer,d);
      face(target,major?limestone:cream,at(a,r,rise,d),at(b,r,rise,d),B1,A1);
      face(target,ash,A,B,at(b,r,rise,d),at(a,r,rise,d));
      face(target,cream,A1,B1,at(b,r+outer,rise+outer,-.019),at(a,r+outer,rise+outer,-.019));
      if(j%6===0)beam(target,mortar,at(a,r,rise,d+.009),A1,major?.026:.013);
    }
  }
  function arcade(e,span,openings){
    const {panel:q}=e;
    let from=-span/2;
    const pier=(a,b)=>{
      const w=b-a;if(w<.02)return;
      const x=(a+b)/2;
      q(base,limestone,x,4.215,-.36,w,8.242,.721);
      q(base,ash,x,1.344,.018,w+.043,2.312,.098);
      for(const [h,d,y] of [[.08,.15,2.53],[.079,.104,5.047],[.122,.173,5.174],[.062,.221,5.268],[.136,.27,5.365]])
        q(base,cream,x,y,d/2,w+d*.91,h,d);
      if(!far)for(let j=0;j<10;j++){
        const y=2.817+j*.539;
        q(base,limestone,x,y,.029,w-.019,.498,.071);
        q(base,ash,x,y-.262,.014,w-.01,.024,.042);
      }
    };
    for(const [u,w] of openings){
      const r=w/2,top=5.45+r+.04;
      pier(from,u-r);from=u+r;
      arch(e,u,5.45,r,.719,limestone,base,true);
      q(base,limestone,u,(8.35+top)*.5,-.362,w,8.35-top,.721);
      if(!far)for(const t of sides){
        for(let j=0;j<5;j++)q(base,ash,u+t*(r+.016),2.555+j*.537,-.29,.055,.05,.582);
        for(const y of [5.13,5.29,5.401])q(base,cream,u+t*r,y,-.337,.172,.087,.81);
      }
    }
    pier(from,span/2);
  }
  arcade(front,13.12,bays);
  arcade(edge([6.56,z],[6.56,z-4.3]),4.3,[[.18,2.06]]);
  // Door recess, staircase, stone treads, recessed ceiling and bronze door rails.
  for(const [u,w] of bays){
    const n=u===0?4:2;
    p(base,granite,u,2.99,-4.171,w+.69,5.602,.078);
    p(base,shades[0],u,2.989,-4.097,w+.21,5.57,.086);
    p(base,black,u,4.129,-3.912,w+.39,.247,.375);
    for(let j=0;j<=n;j++){
      const x=u+w*(j/n-.5);
      p(base,bronze,x,2.98,-3.969,.097,5.554,.167);
      if(j<n&&!far){
        p(base,windowPane,x+w/(2*n),2.034,-3.858,w/n-.086,3.529,.031);
        p(base,brass,x+.13,1.79,-3.781,.039,.78,.065);
        p(base,lamp,x+w/(2*n),3.946,-3.876,w/n-.161,.041,.04);
      }
    }
    if(!far){
      for(const s of sides)for(let j=0;j<3;j++){
        const x=u+s*(w*.33),d=-1.171-j*1.189;
        tube(base,bronze,x,7.01,z+d,.143,.061,.146);
        tube(base,lamp,x,6.969,z+d,.117,.031);
      }
      for(let j=0;j<5;j++)p(base,ash,u,.216,-.527-.718*j,w+.242,.022,.031);
    }
  }
  for(let i=0;i<4;i++)p(base,ash,0,.247+i*.101,-2.78-i*.312,3.63,.154,.324);
  for(const s of sides){
    const x=s*1.832;
    beam(base,brass,pt(x,1.109,-2.611),pt(x,1.521,-4.062),.058);
    for(let j=0;j<=3;j++)tube(base,bronze,...pt(x,.667+.123*j,-2.691-j*.439),.024,.898);
  }
  for(const u of [-2.564,2.564]){
    p(base,cream,u,3.644,-3.911,.7,6.935,.557);
    for(const h of [.46,5.417,6.91])p(base,ash,u,h,-3.878,.81,.18,.643);
  }
  // The hanging grille terminates at the inner vault, not in mid-air.
  if(!far)for(const s of sides){
    for(let i=0;i<3;i++){
      const u=s*(1.198+i*.207);
      p(base,bronze,u,6.409,-1.471,.024,1.237,.033);
      p(base,bronze,u,6.965,-1.471,.129,.073,.137);
    }
    for(let j=0;j<4;j++)emit(base,bronze,scroll,...pt(s*(.47+j*.298),5.238,-1.468),.83,.828,1);
    for(let j=0;j<5;j++){
      p(base,brass,s*1.881,1.531,-3.311+j*.211,.025,.076,.136);
    }
    for(let i=0;i<2;i++){
      const x=s*(1.742+i*3.364);
      tube(base,bronze,...pt(x,6.999,-2.433),.121,.047);
    }
  }
  p(base,cream,0,6.656,-3.979,12.64,.841,.64);
  p(base,bronze,0,4.563,-1.486,3.956,.071,.074);
  p(base,bronze,0,5.011,-1.486,3.956,.054,.066);
  if(!far){
    for(const s of sides){
      emit(base,bronze,scroll,s*1.398,4.785,z-1.491,1.44,.93,1.07);
      for(let i=0;i<3;i++)p(base,bronze,s*(1.198+i*.207),5.404,-1.471,.024,.796,.029);
    }
    letters(front,"PEDDER BUILDING",0,4.798,-1.406,2.576,.343,"#dbbb80","Georgia");
    letters(front,"PEDDER BUILDING   12",4.04,3.24,-3.78,1.842,.261);
  }
  // Stepped, continuous cornices. The lower one turns into the side lane.
  function course(y,a,w=13.12,d=50.54,shift=0){
    for(const [dy,l,h,m] of [[-.231,.115,.109,ash],[-.129,.182,.092,cream],[-.026,.27,.11,limestone],
      [.066,.409,.083,cream],[.154,.497,.105,limestone],[.237,.541,.061,cream]]){
      if(!far||dy===.154)box(body,m,0,y+dy*a,shift,w+l*a*2,h*a,d+l*a*2);
    }
  }
  course(8.238,.714);course(12.545,1.071);course(29.317,1.46);
  // Cut metal lettering. Strokes stand off the stone and cast their own shadows.
  if(!far)window.pedderInscription(k,front,bronze);
  else p(base,bronze,0,7.833,.072,6.622,.193,.089);
  // The side elevation has pairs separated by broad piers. The upper window
  // heads spring below the projecting main cornice.
  slab(body,limestone,rect(13.12,49.46,0,-.54),8.303,21.033);
  slab(body,limestone,rect(13.12,1.08,0,z-.54),16.6,12.736);
  for(const [b,t] of [[8.303,8.96],[11.894,13.33],[16.57,16.61]])
    p(body,limestone,0,(b+t)/2,-.54,13.12,t-b,1.08);
  for(const [x,w] of [[-5.751,1.618],[-2.223,1.069],[2.223,1.069],[5.751,1.618]])
    p(body,limestone,x,12.47,-.54,w,8.34,1.08);
  const rails=[9.089,21.429,25.509];
  function rail(e,u,w,y,forged){
    const q=e.panel,h=forged?.484:.393;
    for(const b of [0,h])q(body,black,u,y+b,.241,w,.047,.076);
    if(far)return;
    const count=Math.floor(w/(forged?.38:.239));
    for(let i=0;i<count;i++){
      const x=u+((i+.5)/count-.5)*w;
      if(forged)emit(body,black,scroll,...e.pt(x,y+h*.5,.231),1.074,1.004,.831,e.r);
      else for(const [dy,r,t,l] of [[.028,.046,.061,.06],[.122,.061,.031,.132],[.218,.032,.046,.075],[.302,.044,.021,.11],[.369,.049,.049,.04]])
        tube(body,black,...e.pt(x,y+dy,.237),r,l,t,12);
      q(body,black,x+w/count/2,y+h/2,.219,.023,h,.024);
    }
  }
  function chandelier(u,y){
    const pos=(x,h,d)=>pt(u+x,y+h,-.499+d);
    tube(body,brass,...pos(0,.816,0),.013,1.494);
    tube(body,amber,...pos(0,-.139,0),.227,.262,.078);
    for(let j=0;j<7;j++)oval(body,amber,...pos(0,-.441+j*.131,0),.087,.096,.087);
    for(const [radius,h] of [[.309,-.287],[.213,.096],[.12,.367]]){
      for(let j=0;j<18;j++){
        const at=t=>pos(radius*Math.cos(t*pi/9),h,radius*Math.sin(t*pi/9));
        beam(body,amber,at(j),at(j+1),.025);
      }
    }
    for(const [r,h,n] of [[.383,-.241,12],[.256,.142,9],[.137,.413,6]]){
      for(let j=0;j<n;j++){
        const a=j*2*pi/n,x=r*Math.cos(a),d=r*Math.sin(a);
        beam(body,brass,pos(0,h-.117,0),pos(x,h,d),.019);
        oval(body,lamp,...pos(x,h+.042,d),.039,.071,.038);
        beam(body,brass,pos(x,h,d),pos(x*.42,h-.309,d*.42),.014);
        oval(body,amber,...pos(.73*x,h-.138,.73*d),.031,.061,.031);
      }
    }
  }
  // Actual reveals are cut out of separate front wall sections below.
  const cols=[[-3.854,2.149],[0,3.39],[3.854,2.149]];
  function windowBay(e,x,w,y,h,arched,depth=.186,lit=false,index=0){
    const q=e.panel,r=w/2,m=shades[Math.floor(rng()*shades.length)];
    const archH=arched?.78*r:0,head=y+h-archH;
    const d=lit?-.797:depth-.122;
    q(body,m,x,y+h/2,d,w,h,.038);
    if(lit&&!far){
      chandelier(x,y+1.19);
      q(body,clear,x,y+h/2,depth-.113,w,h,.016);
    }
    for(const s of sides)q(body,ash,x+s*(r+.058),y+(head-y)*.5,depth-.085,.134,head-y,.231);
    q(body,cream,x,y-.067,depth,w+.269,.141,.326);
    if(arched){
      // Arched head obscures the rectangular upper corners of the sash.
      const at=(a,r,h,d)=>e.pt(x+r*Math.cos(a),head+h*Math.sin(a),d);
      const n=far?10:36;
      for(let j=0;j<n;j++){
        const a=j*pi/n,b=(j+1)*pi/n,A=at(a,r,archH,depth),B=at(b,r,archH,depth);
        face(body,limestone,A,B,[B[0],y+h+.12,B[2]],[A[0],y+h+.12,A[2]]);
        face(body,ash,A,B,at(b,r,archH,d),at(a,r,archH,d));
        if(!far){
          beam(body,black,A,B,.074);
          if(j%4===0)beam(body,mortar,A,at(a,r+.201,archH+.224,depth),.018);
        }
      }
    }else q(body,ash,x,head+.051,depth-.061,w+.17,.131,.274);
    if(far)return;
    const n=lit?3:w>2.85?3:2;
    for(let i=0;i<=n;i++){
      const t=(i/n-.5),u=x+w*t,top=head+archH*Math.sqrt(1-4*t*t);
      q(body,black,u,(y+top)/2,depth-.049,i===0||i===n?.085:.061,top-y,.088);
    }
    for(const b of [y+.072,head-.073,head-.642])q(body,black,x,b,depth-.047,w,.081,.084);
    if(lit){
      for(const j of sides)q(body,black,x+j*w/3,head-.917,depth-.061,w/3,.038,.068);
      q(body,black,x,head-.357,depth-.062,w/3,.038,.07);
    }
    if(arched)q(body,black,x,head+.344*archH,depth-.041,w*.934,.057,.076);
    if(!lit&&index!==4&&rng()<.21)q(body,k.concrete,x,head-.312,depth-.088,w-.171,.392,.017);
  }
  // Front stands forward of the backing, which is set behind the lit windows.
  // Keep a void for the lamps in the two lower rows.
  for(let j=0;j<5;j++){
    const y=[8.962,13.33,17.579,21.562,25.541][j],h=[2.932,3.244,3.011,3.12,3.505][j];
    for(const [u,w] of cols){
      windowBay(front,u,w,y,h,j===4,.186,j<2,j);
      if(j<2){
        for(const s of sides)p(body,limestone,u+s*(w*.5+.091),y+h/2,-.363,.173,h+.082,1.021);
        p(body,ash,u,y-.121,-.369,w+.189,.212,1.18);
        p(body,limestone,u,y+h+.094,-.373,w+.231,.182,1.064);
      }
      if(j===0||j>=3)rail(front,u,w,rails[j===0?0:j-2],j>0);
      if(j===1&&!far){
        const count=Math.round(w/.69);
        for(let t=0;t<count;t++)emit(body,cream,palm,...pt(u+w*((t+.5)/count-.5),12.858,.208),w/count/.66,1,1);
      }
      if(j===4&&!far)for(const s of sides)for(let t=0;t<20;t++)
        p(body,limestone,u+s*(w*.5+.141),17.52+t*.568,.127,.245,.526,.214);
    }
  }
  for(const s of sides){
    const u=2.307*s;
    p(body,cream,u,20.631,.042,.789,16.973,.283);
    p(body,cream,u,12.779,.43,.79,1.132,.693);
    if(!far)emit(body,cream,consoleMesh,...pt(u,11.598,.353),1,1,1);
    tube(body,cream,...pt(u,15.019,.518),.263,3.68,.223,32);
    for(const [y,r,h] of [[13.3,.372,.241],[13.48,.315,.141],[16.646,.298,.123],[16.745,.32,.102],[16.847,.367,.119]])
      tube(body,cream,...pt(u,y,.522),r,h,r,32);
    p(body,limestone,u,17.091,.456,.811,.391,1.058);
    for(const d of [.33,.86])beam(body,cream,pt(0,18.268,d),pt(2.932*s,17.512,d),.132,.253);
    face(body,limestone,pt(0,18.211,.706),pt(2.876*s,17.47,.706),pt(0,17.47,.706));
  }
  for(const [y,h,w,d] of [[17.29,.264,5.625,.872],[17.454,.098,5.877,1.064],[17.557,.063,5.992,1.117]])
    p(body,cream,0,y,d/2,w,h,d);
  for(let i=0;i<14;i++){
    const u=-22.95+i*3.51+(i%2?.348:-.348);
    for(let j=i===0?1:0;j<6;j++)windowBay(side,u,1.557,j===0?4.649:8.988+(j-1)*4.123,j===0?1.714:3.137,j===5,.174);
  }
  // Vents, recessed metal doors and granite string course along the lane.
  side.panel(base,ash,2.3,3.934,.072,45.85,.143,.201);
  for(const u of [-18.28,-10.79,3.291,15.006,22.108]){
    side.panel(base,iron,u,1.697,.049,2.169,3.057,.122);
    side.panel(base,ash,u,3.216,.135,2.427,.16,.346);
    if(!far)for(let j=0;j<14;j++)side.panel(base,steel,u,2.314+.058*j,.131,1.981,.024,.054);
  }
  for(const u of [-20.73,-6.82,7.23,18.97]){
    side.panel(body,ash,u,15.075,.099,.126,28.691,.192);
    if(!far)for(let j=0;j<8;j++)side.panel(body,steel,u,2.74+3.4*j,.178,.178,.057,.118);
  }
  for(let j=0;j<6;j++)for(const u of [-3.88,0,3.88])windowBay(back,u,1.84,4.257+j*4.125,3.032,j===5);
  // Party wall abuts China Building. Upper floors step back on the street.
  for(let j=0;j<3;j++){
    const zz=[-.58,-1.309,-6.765][j],length=[49.38,47.922,36.95][j],b=[29.35,31.928,34.779][j],h=[2.578,2.851,2.105][j];
    const poly=rect(12.91,length,0,zz);
    slab(roof,limestone,poly,b,h);
    ring(poly,(e,i)=>{
      if(i===3)return;
      const count=i===1?Math.round(length/3.55):3;
      for(let l=0;l<count;l++)windowBay(e,e.w*((l+.5)/count-.5),i===1?1.43:l===1?3.29:2.114,b+.318,h-.667,j===2);
    });
    parapet(poly,b+h-.032,cream,j===2?.319:.141);
  }
  // Aerial imagery shows a clear rear roof and a narrow raised centre.
  box(roof,ash,0,36.932,-7.59,6.481,.125,23.747);
  for(const t of sides){
    box(roof,mortar,t*5.86,36.907,-6.73,.166,.054,36.55);
    if(!far)for(let j=0;j<15;j++)box(roof,ash,t*4.656,36.901,-23.627+j*2.39,3.083,.029,.044);
  }
  if(!far)for(let j=0;j<16;j++)p(roof,cream,(j-7.5)*.801,29.046,.345,.203,.281,.648);
  hk.contact(ground,0,.119,0,22,61,.7);
  return done({
    orbit:{target:[0,18.42,0],theta:.478,phi:1.268,span:55,frameWidth:62},
    detail:camera(front,1.295,13.211,.55,10.19,.321,1.776,53),
    entrance:camera(front,0,4.812,0,12.09,.128,1.762,48),
    street:camera(front,0,12.973,0,29.39,-.176,1.935,62),
    roof:{target:[0,31,1.27],theta:.861,phi:.656,span:46,frameWidth:64},
    reverse:camera(side,-4,17,.05,33.9,-.514,1.697,58),
    iron:camera(front,0,26.77,.15,7.98,-.46,1.874,44),
    lobby:camera(front,.2,3.084,-1.45,6.807,.172,1.778,57)
  });
};
