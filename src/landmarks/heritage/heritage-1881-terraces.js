window.buildHeritage1881Terraces=({
  T,map,hk,connected,group,site,landscape,streets,fittings,lights,v,levels,position,lerp,tau,m,random,tex,mat,frame,box,cyl,sphere,beam,
  face,flatPoly,wall,solid,rect,ellipse,outline,ring,trace,panel,rail,point,inst,columnGeo,cluster
})=>{
  const lower=group("heritage_1881_grand_piazza",site);
  const podium=group("heritage_1881_curved_podium",site);
  const hotel=group("heritage_1881_hotel_gardens",site);
  const stairs=group("heritage_1881_stairs_and_escalators",site);
  const towerDeck=group("heritage_1881_tower_terrace",site);
  const roundPlanter=group("heritage_1881_retained_tree_planter",site);
  const detail=group("heritage_1881_grand_piazza_details",fittings);
  const {first,second,piazza,tower,hotel:Y}=levels;
  const lot=[[-43.9,-44.8],[24.2,-46.4],[45.1,36.5],[45.6,63.4],[42,77.6],[37.7,83.0],[27.5,85.5],
    [-31.5,86.2],[-41.4,84.2],[-45.0,75.9],[-45.0,14.5]];
  const walkways=[];
  const coast=mat("#8da09b",.88),mapStone=mat("#dccbb2",.88,{map:m.granite.map});
  const balconyGreen=mat("#728a50",.9),goldenStone=mat("#b19877",.83,{map:m.blocks.map,bumpMap:m.blocks.bumpMap,bumpScale:.054});
  const bands=mat("#e6cfb7",.84),slatMetal=mat("#485153",.51,{metalness:.37});
  const glassBlue=mat("#a5c5bc",.22,{metalness:.20,transparent:true,opacity:.51,side:T.DoubleSide,depthWrite:false});
  const runnels=mat("#c4ae91",.73);
  const rng=random(681658);
  const mapCenter=[8.87,51.13];

  solid(lower,m.pavers,m.granite,lot,-.37,.04);
  const pavingUV=.82;
  const groundSlate=mat("#9b9d97",.88,{map:m.pavers.map});
  const inlays=group("heritage_1881_nautical_chart",site);
  const chartCenters=[[...mapCenter,5.83],[.82,62.85,5.69],[17.18,62.89,5.68],[8.92,74.11,5.94]];
  for(const [x,z,r] of chartCenters){
    flatPoly(inlays,mapStone,outline(x,z,r,r),.066,[],pavingUV);
    ring(inlays,m.darkStone,x,z,r,r,.31,.066,.076);
    ring(inlays,m.greenStone,x,z,r+.62,r+.62,.60,.064,.071);
    ring(inlays,m.red,x,z,r+1.19,r+1.19,.56,.057,.067);
  }
  const seaMap=tex(512,512,(g,w,h)=>{
    g.clearRect(0,0,w,h);
    const shapes=[
      [[-3.1,-5.7],[-3.0,-4.6],[-4.2,-3.9],[-3.4,-3.1],[-4.6,-2.1],[-3.5,-1.2],[-4.8,-.12],[-3.1,.25],[-2.6,-.53],
       [-1.91,-.13],[-1.34,-.52],[-.75,-.22],[-.55,-.91],[.71,-.61],[1.75,-1.13],[2.14,-.39],[2.35,-1.73],[3.55,-1.89],
       [4.31,-2.64],[3.8,-3.53],[5.1,-4.1],[3.83,-5.16],[2.75,-4.63],[1.66,-5.35],[.2,-4.83],[-.28,-5.89]],
      [[-2.75,1.38],[-1.85,.62],[-.5,.24],[.49,.52],[.68,.20],[1.64,.52],[1.88,1.27],[3.2,1.17],[3.79,2.47],[2.53,2.91],
       [2.31,4.01],[1.31,3.43],[.51,4.12],[.27,3.0],[-.91,3.27],[-1.23,2.52],[-2.28,2.93],[-3.31,2.47]],
      [[-5.21,1.05],[-4.19,.78],[-3.51,1.32],[-3.86,2.07],[-4.71,1.96]],
      [[-4.39,3.51],[-3.68,2.86],[-3.2,3.63],[-3.80,4.07],[-4.23,4.1]],
      [[4.2,1.33],[4.77,.87],[5.17,1.31],[4.58,2.07]]
    ];
    g.save();g.beginPath();g.arc(w*.5,h*.5,w*.458,0,tau);g.clip();
    g.strokeStyle="#88918c45";g.lineWidth=.7;
    for(let x=33;x<w;x+=32){
      g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();
      g.beginPath();g.moveTo(0,x);g.lineTo(w,x);g.stroke();
    }
    const at=(x,z)=>[(x/13+.5)*w,(z/13+.5)*h];
    for(const land of shapes){
      g.beginPath();land.forEach(([x,z],i)=>i?g.lineTo(...at(x,z)):g.moveTo(...at(x,z)));g.closePath();
      g.fillStyle="#65928da1";g.fill();g.strokeStyle="#416962";g.lineWidth=1.8;g.stroke();
    }
    g.fillStyle="#364744";g.font="17px Georgia";g.textAlign="center";
    for(const [label,x,z] of [["KOWLOON",.1,-1.9],["HONG KONG ISLAND",.12,2.30],["Victoria Harbour",.3,.1],["尖沙咀",-1.05,-.87]]){
      g.fillText(label,...at(x,z));
    }
    g.translate(387,341);g.fillStyle="#4c6d63";
    for(let i=0;i<8;i++){
      g.rotate(tau/8);g.beginPath();g.moveTo(-5,0);g.lineTo(0,i%2?31:18);g.lineTo(4,0);g.fill();
    }
    g.restore();
  });
  for(const [i,[x,z,r]] of chartCenters.entries()){
    const pic=new T.Mesh(new T.PlaneGeometry(2*r,2*r),new T.MeshBasicMaterial({map:seaMap,transparent:true,depthWrite:false,
      polygonOffset:true,polygonOffsetFactor:-2,color:"#eee1c7"}));
    pic.rotation.x=-Math.PI/2;pic.position.set(x,.091,z);pic.rotation.z=[0,-1.05,1.03,Math.PI][i];inlays.add(pic);
    if(!map){
      for(let j=0;j<96;j++){
        const a=tau*j/96;
        box(inlays,m.brass,x+(r-.16)*Math.sin(a),.084,z+(r-.16)*Math.cos(a),.026,.014,j%4?.09:.21,a);
      }
      ring(inlays,m.brass,x,z,r+.65,r+.65,.034,.072,.087);
      if(i===0)hk.masonry(mapStone,.64,.41,2);
    }
  }
  for(const [a,b] of [[0,1],[0,2],[1,3],[2,3]]){
    const [x,z,r]=chartCenters[a],[u,w,rad]=chartCenters[b];
    const d=Math.hypot(u-x,w-z),dx=(u-x)/d,dz=(w-z)/d;
    const s=v(x+dx*(r+1.04),.057,z+dz*(r+1.04));
    const t=v(u-dx*(rad+1.04),.057,w-dz*(rad+1.04));
    beam(inlays,groundSlate,s,t,.018,1.42);
  }
  for(const [x,z,r] of [[-7.55,67.43,2.02],[20.21,50.66,1.48],[22.08,72.14,3.2],[-20.62,62.25,2.78]]){
    ring(inlays,m.red,x,z,r,r,.223,.05,.061,18);
    ring(inlays,m.greenStone,x,z,r*.88,r*.88,.134,.05,.058,18);
  }
  for(const [x,z,w,d] of [[7.97,81.34,10.10,5.13],[-12.2,73.58,5.72,4.24],[23.1,50.7,6.37,4.65]]){
    box(inlays,m.darkStone,x,.054,z,w,.018,d);box(inlays,m.greenStone,x,.062,z,w-.36,.013,d-.35);
    box(inlays,m.pavers,x,.069,z,w-.75,.012,d-.69);
  }
  const [wx,wz]=[19.43,79.05];
  ring(detail,m.stone,wx,wz,2.57,1.67,.33,.04,.53,36);
  solid(detail,m.water,m.stone,outline(wx,wz,2.32,1.41,36),.06,.355);
  if(!map)for(let i=0;i<7;i++){
    const a=tau*i/7,c=wx+1.58*Math.cos(a),d=wz+.90*Math.sin(a);
    cyl(detail,m.brass,c,.374,d,.036,.051);
  }

  // The two concave shopfronts follow separate paths at +6.9 and +10.3 mPD.
  const extent=[-39.9,41.70],center=.1;
  function arcPoint(x,outer){
    const u=(x-center)/40.8;
    return [x,(outer?35.1:23.96)+(outer?17.25:18.22)*u*u+(u<0?.9*u:0)];
  }
  function arcLine(start,end,outer){
    const n=Math.max(4,Math.ceil((end-start)/(map?5.6:2.0)));
    return Array.from({length:n+1},(_,i)=>arcPoint(lerp(start,end,i/n),outer));
  }
  const front1=arcLine(...extent,true);
  const front2=arcLine(...extent,false);
  const toLotBack=line=>[...line,[42.2,21.5],[26,-43.37],[-42.8,-43.18],[-43.12,40.89]];
  function floorBand(line,y){
    const shell=toLotBack(line);
    solid(podium,m.pavers,m.stone,shell,y-.32,y);
    for(const [d,h,w] of [[.03,.06,.282],[-.22,.146,.385],[-.371,.092,.204]]){
      trace(podium,bands,line,y+d,w,h);
    }
  }
  floorBand(front1,first);
  floorBand(front2,second);
  const shopSignsG={3:"1881",12:"HERITAGE"};
  const shopSigns1={2:"1881 HERITAGE",5:"HERITAGE HALL"};
  const bouquet=hk.spray(1881,39),leaf=mat("#91b657",.95,{side:T.DoubleSide,vertexColors:true});
  const flowers=["#ba4059","#f4d7aa","#d96577"].map(t=>mat(t,.83));
  const foliage=random(18814);
  function basket(p,q,r){
    inst(p,cluster,m.leaves[3],q,v(r,.7*r,r));
    inst(p,bouquet,leaf,q,v(1.61*r,1.33*r,1.66*r),foliage()*tau);
    for(let j=0;j<9;j++){
      const a=2.4*j,h=.41+foliage()*.45;
      inst(p,cluster,flowers[j%3],q.clone().add(v(Math.cos(a)*r*h,r*(1.14-h),Math.sin(a)*r*h)),v(.047,.04,.044));
    }
  }
  function shopFront(x1,x2,outer,bottom,top,index){
    const [x,z]=arcPoint(x1,outer),[a,b]=arcPoint(x2,outer);
    const angle=Math.atan2(z-b,a-x),len=Math.hypot(a-x,b-z),height=top-bottom;
    const group=frame(podium,(x+a)/2,(z+b)/2,angle),u=len/2;
    const arched=outer,openingWidth=len-.59;
    const archSpring=bottom+height-1.15;
    const darkGap=bottom+.24,archRadius=.73;
    const backdrop=bottom+(height-.21)*.50;
    group.box(m.darkGlass,0,backdrop,-.038,openingWidth,height-.28,.055);
    if(arched){
      const steps=map?6:18;
      for(let i=0;i<steps;i++){
        const t=Math.PI*i/steps,n=Math.PI*(i+1)/steps;
        const r=openingWidth/2;
        const p0=group.at(r*Math.cos(t),archSpring+archRadius*Math.sin(t),.015);
        const p1=group.at(r*Math.cos(n),archSpring+archRadius*Math.sin(n),.015);
        const q0=group.at((r+.165)*Math.cos(t),archSpring+(archRadius+.15)*Math.sin(t),.041);
        const q1=group.at((r+.165)*Math.cos(n),archSpring+(archRadius+.15)*Math.sin(n),.041);
        face(podium,m.stone,[p0,p1,q1,q0].reverse());
        face(podium,m.blocks,[q1,q0,group.at((r+.165)*Math.cos(t),top-.22,.04),group.at((r+.165)*Math.cos(n),top-.22,.04)]);
      }
    }else{
      group.box(m.blocks,0,top-.31,.014,openingWidth,.42,.319);
      group.box(m.stone,0,top-.561,.039,openingWidth+.09,.11,.132);
    }
    group.box(m.granite,0,bottom+.077,.087,len,.151,.149);
    for(const x of [-u+.138,u-.138]){
      group.box(m.blocks,x,backdrop,.033,.275,height-.171,.349);
      group.box(m.stone,x,top-.58,.087,.34,.269,.348);
      group.box(m.white,x,top-.392,.068,.386,.125,.385);
      group.box(m.stone,x,bottom+.178,.08,.361,.183,.386);
      if(!map){
        const pos=group.at(x+(x>0?-.044:.044),bottom+1.86,.22);
        cyl(podium,m.stone,pos.x,pos.y,pos.z,.079,height*.79);
      }
    }
    for(const x of [-.306,0,.307]){
      group.box(index%3===1?m.brass:m.iron,openingWidth*x,bottom+(height-.88)/2,.031,
        x===0?.092:.055,height-(arched?1.03:.62),.086);
    }
    group.box(m.iron,0,archSpring-.04,.067,openingWidth,.062,.042);
    if(!map){
      for(const edge of [-1,1]){
        group.box(m.woodDark,edge*openingWidth*.362,darkGap+.60,.030,openingWidth*.17,1.20,.069);
        group.box(m.opal,edge*openingWidth*.361,darkGap+1.216,.075,openingWidth*.11,.026,.045);
      }
      for(const s of [-1,1]){
        const t=s*(u-.34);
        group.box(m.white,t,backdrop,.17,.37,height-.32,.31);
        group.box(m.stone,t,bottom+.23,.24,.53,.46,.49);
        for(const [a,h,w] of [[.08,.09,.59],[.17,.067,.55],[.35,.148,.48],[.49,.055,.58]])group.box(m.bright,t,archSpring+a,.22,w,h,.48);
        for(let j=0;j<4;j++)group.box(m.stone,t,archSpring-.27-j*.45,.334,.399,.046,.074);
        group.box(m.brass,s*.128,bottom+1.26,.15,.041,.65,.082);
        group.box(m.iron,s*openingWidth*.2,bottom+1.23,.06,.047,2.46,.15);
        group.box(m.brass,s*openingWidth*.372,bottom+2.01,.087,openingWidth*.22,.063,.137);
        group.box(m.opal,s*openingWidth*.37,bottom+1.92,.081,openingWidth*.18,.046,.1);
        if(index%2===0){
          const q=group.at(t,bottom+.37,.72);
          cyl(podium,m.iron,q.x,q.y,q.z,.228,.61);cyl(podium,m.brass,q.x,q.y+.28,q.z,.244,.062);
          basket(podium,q.clone().add(v(0,.442,0)),.335);
        }
      }
      if(arched)for(let j=1;j<14;j++){
        const a=j*Math.PI/14;
        beam(podium,j===7?m.bright:m.stone,group.at(Math.cos(a)*openingWidth*.5,archSpring+.722*Math.sin(a),.156),
          group.at(Math.cos(a)*(openingWidth*.5+.22),archSpring+.94*Math.sin(a),.156),j===7?.21:.07,.194);
      }
      group.box(m.brass,0,bottom+.133,.14,openingWidth,.074,.08);
      const name=(outer?shopSignsG:shopSigns1)[index];
      if(name)panel(group,0,top-.69,.091,openingWidth*.72,.25,[name],{serif:true,ink:"#d9c6a4",background:"#35413b"});
      const p=group.at(0,bottom+2.44,.46);
      point(lights,p.x,p.y,p.z,14.1,6.0);
    }
  }
  const bays=[
    {outer:true,start:-39.7,stop:40,bottom:0,top:first,skip:7,count:15},
    {outer:false,start:-39.7,stop:-4.64,bottom:first,top:second,skip:-1,count:7},
    {outer:false,start:4.68,stop:40.8,bottom:first,top:second,skip:-1,count:7}
  ];
  for(const {outer,start,stop,bottom,top,count,skip} of bays){
    for(let i=0;i<count;i++){
      const x1=lerp(start,stop,i/count),x2=lerp(start,stop,(i+1)/count);
      if(i===skip){
        const [x,z]=arcPoint((x1+x2)*.5,outer);
        box(podium,m.blocks,x,top-.48,z+.21,x2-x1,.51,.48);
        box(podium,m.stone,x,top-.74,z+.24,x2-x1+.15,.093,.39);
        box(podium,m.pavers,x,bottom+.045,z-2.1,x2-x1-.32,.110,4.76);
        box(podium,m.woodDark,x,bottom+1.29,z-4.4,x2-x1-.36,2.60,.126);
        if(!map){
          panel(frame(podium,x,z),0,top-.469,.503,4.33,.256,["1881   HERITAGE HALL"],{ink:"#63523e"});
          point(lights,x,bottom+2.34,z-1,26,7.3);
        }
      }else shopFront(x1,x2,outer,bottom,top,i);
    }
  }
  function planterBand(line,y){
    for(let i=1;i<line.length;i++){
      const [x,z]=line[i-1],[a,b]=line[i];
      beam(landscape,balconyGreen,v(x,y+.135,z-.54),v(a,y+.135,b-.54),.211,.48);
      if(!map)for(let k=0;k<6;k++){
        if(k%2===0)basket(landscape,v(lerp(x,a,k/6),y+.89,lerp(z,b,k/6)-.146),.29);
        const t=(k+.5)/6,r=.044+rng()*.112;
        inst(landscape,cluster,m.leaves[(i+k)%m.leaves.length],v(lerp(x,a,t),y+.28,lerp(z,b,t)-.54),v(r*1.72,r,r*1.08),t*12.3);
      }
    }
  }
  function edgePaving(line,y){
    const pointAt=(p,d)=>v(p[0],y+.013,p[1]-d);
    const rules=[[.45,.12,m.greenStone],[.77,.15,m.red],[1.24,.091,m.darkStone],[3.55,.125,m.red]];
    for(let i=1;i<line.length;i++){
      const a=line[i-1],b=line[i];
      for(const [d,w,material] of rules){
        const p=[pointAt(a,d),pointAt(a,d+w),pointAt(b,d+w),pointAt(b,d)];
        if(p[1].clone().sub(p[0]).cross(p[2].clone().sub(p[0])).y<0)p.reverse();
        face(podium,material,p);
      }
      if(i%3===1){
        const f=frame(podium,a[0],a[1]);
        f.box(m.granite,0,y+.014,-2.38,.09,.022,2.25);
      }
    }
  }
  for(const line of [arcLine(-38.1,-5.25,true),arcLine(5.14,39.55,true)])edgePaving(line,first);
  for(const line of [arcLine(-38.15,-5.30,false),arcLine(5.53,39.55,false)])edgePaving(line,second);
  const trimmedFirst=[arcLine(-39.9,-7.05,true),arcLine(-4.43,4.53,true),arcLine(7.05,41.7,true)];
  for(const line of trimmedFirst){rail(podium,line,first,"stone");planterBand(line,first);}
  for(const line of [arcLine(-39.9,-5.41,false),arcLine(5.17,41.7,false)]){rail(podium,line,second,"iron");planterBand(line,second);}
  for(const [x,z] of Array.from({length:11},(_,i)=>arcPoint(-36.2+7.38*i,true))){
    cyl(podium,m.stone,x,first+.38,z,.22,.78);
    sphere(podium,m.stone,x,first+.82,z,.137,.166);
  }

  const highFront=[[-41.5,37.1],[-37.15,27.68],[-31.45,18.80],[-27.18,13.30],[-20.9,12.72],[-12.17,13.91],
    [-7.1,15.42],[-.25,15.68],[7.21,15.10],[12.67,13.62],[22.25,12.25],[27.09,15.58],[32.15,22.12],[33.71,29.7],[32.27,38.14]];
  const highLot=[...highFront,[37.82,39.51],[40.16,27.08],[25.64,-43.85],[-41.90,-43.20],[-44,25.50]];
  solid(hotel,m.pavers,m.blocks,highLot,second-.19,Y);
  rail(hotel,highFront,Y,"iron");
  planterBand(highFront,Y);
  const stoneFace=[
    [-10.51,14.51],[-8.34,15.19],[-5.68,15.64],[-2.85,15.87],[0,16.0],[2.92,15.88],[5.73,15.60],[8.47,15.11],[10.7,14.39]
  ];
  for(let i=1;i<stoneFace.length;i++){
    const [x,z]=stoneFace[i-1],[a,b]=stoneFace[i],f=frame(hotel,(x+a)*.5,(z+b)*.5,Math.atan2(z-b,a-x));
    const w=Math.hypot(a-x,b-z);
    for(let j=0;j<7;j++)for(let k=0;k<3;k++){
      const h=(Y-second-.54)/7,l=lerp(-w*.5,w*.5,(k+.50)/3);
      f.box(goldenStone,l,second+.28+(j+.5)*h,(rng()-.42)*.093,w/3-.034,h-.027,.261);
    }
    if(!map)for(let j=0;j<7;j++){
      const y=second+.28+(j+.47)*(Y-second-.54)/7;
      for(let k=0;k<13;k++)f.box(j<3?m.rubble:goldenStone,(k/13-.46)*w,y+.067*foliage(),.105,w/13,.327+foliage()*.169,.12+foliage()*.15);
    }
    f.box(m.stone,0,Y-.076,0,w+.08,.14,.32);
  }
  if(!map){
    const wet=mat("#6d7d73",.17,{side:T.DoubleSide,transparent:true,opacity:.13,depthWrite:false});
    for(let i=1;i<stoneFace.length;i++){
      const [x,z]=stoneFace[i-1],[a,b]=stoneFace[i];
      for(let j=0;j<34;j++){
        const t=j/34,d=lerp(x,a,t),r=lerp(z,b,t)+.162;
        const h=second+.132+foliage()*.08;
        beam(hotel,wet,v(d,h,r+.17),v(d,Y-.24,r),.068+foliage()*.031,.014);
        inst(hotel,cluster,m.white,v(d,h,r+.25),v(.086,.042,.112));
      }
    }
    const f=frame(hotel,0,18.32);
    f.box(m.granite,0,second+.49,0,1.72,.98,.84);
    f.box(m.brass,0,second+.99,0,1.73,.052,.86);
    panel(f,0,second+.57,.428,1.46,.43,["1881","H E R I T A G E"],{serif:true,ink:"#584434"});
  }
  const pondAway=stoneFace.map(([x,z])=>[x,z+.20]);
  const pond=stoneFace.map(([x,z])=>[x*.95,z+1.57]);
  solid(hotel,m.water,m.greenStone,[...pondAway,...pond.toReversed()],second+.024,second+.132);
  trace(hotel,m.stone,pond,second+.139,.24,.124);
  if(!map){

    for(const s of [-1,1]){
      const px=s*10.8;
      box(hotel,m.stone,px,second+1.98,15.08,1.36,4.03,.88,Math.PI*.035*s);
      cyl(hotel,m.granite,px,Y+.232,14.93,.237,.464);
      sphere(hotel,m.stone,px,Y+.55,14.93,.178);
      point(lights,s*7.61,second+.22,15.75,28,7.4);
    }
  }
  // The dark granite perimeter follows Kowloon Park Drive behind the upper gardens.
  const graniteWall=[[25.86,-43.21],[30.52,-22.86],[34.57,-5.75],[39.47,16.62],[40.77,24.29]];
  wall(hotel,m.rubble,graniteWall,second-.09,Y-.33);
  trace(hotel,m.stone,graniteWall,Y-.33,.32,.24);
  if(!map){
    for(let i=1;i<graniteWall.length;i++){
      const [x,z]=graniteWall[i-1],[a,b]=graniteWall[i],w=Math.hypot(a-x,b-z);
      const f=frame(hotel,(x+a)*.5+.133,(z+b)*.5,Math.atan2(z-b,a-x));
      for(let j=0;j<8;j++){
        const count=Math.ceil(w/(j%2===0?.89:1.11)),h=(Y-second-.40)/8;
        for(let k=0;k<count;k++){
          const width=w/count-.032;
          f.box(m.rubble,-w/2+(k+.5)*w/count,second+(j+.44)*h+.04,-.121,width,h-.025,.109+.042*rng());
        }
      }
    }
  }
  function localRail(f,from,to,width,type){
    for(const s of [-1,1]){
      const a=f.at(from[0],from[1],s*width/2),b=f.at(to[0],to[1],s*width/2);
      beam(f.parent,type==="stone"?m.stone:m.iron,a.clone().add(v(0,.94,0)),b.clone().add(v(0,.94,0)),.068,.085);
      for(let i=0;i<=10;i++){
        const p=a.clone().lerp(b,i/10);
        beam(f.parent,type==="stone"?m.stone:m.steel,p,p.clone().add(v(0,.95,0)),.046,.053,columnGeo);
      }
      if(type==="glass")face(f.parent,glassBlue,[a.clone().add(v(0,.135,0)),b.clone().add(v(0,.135,0)),
        b.clone().add(v(0,.843,0)),a.clone().add(v(0,.843,0))]);
    }
  }
  function flight(label,a,b,width,steps,{type="stone",escalator=false}={}){
    const p=group("heritage_1881_"+label,stairs);
    const dx=b[0]-a[0],dz=b[2]-a[2],run=Math.hypot(dx,dz),y0=a[1],y1=b[1];
    const f=frame(p,(a[0]+b[0])/2,(a[2]+b[2])/2,Math.atan2(-dz,dx)),dy=y1-y0;
    const n=steps,h=dy/n;
    for(let i=0;i<n;i++){
      const along=(-.5+(i+.50)/n)*run,top=y0+h*(i+1);
      f.box(escalator?slatMetal:m.granite,along,top-.5*h,0,run/n+.024,h+.002,width);
      f.box(escalator?m.steel:m.stone,along-run/(2*n)+.022,top+.007,0,.044,.019,width+.051);
      if(escalator&&!map)for(let k=1;k<9;k++)f.box(slatMetal,along,top+.003,width*(k/9-.5),run/n-.004,.007,.012);
    }
    const under=(end,below,side)=>f.at(end*run/2,(end===1?y1:y0)-below,side*width*.492);
    const bottom=[under(-1,.28,-1),under(1,.28,-1),under(1,.28,1),under(-1,.28,1)];
    const top=[under(-1,.032,-1),under(1,.032,-1),under(1,.032,1),under(-1,.032,1)];
    const fascia=escalator?m.steel:m.blocks;
    face(p,fascia,bottom);
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      face(p,fascia,[bottom[i],bottom[j],top[j],top[i]]);
    }
    localRail(f,[-run/2,y0],[run/2,y1],width+.152,type);
    for(const x of [-run/2,run/2])for(const s of [-1,1]){
      const A=f.at(x,x<0?y0:y1,s*(width*.50+.133));
      if(!escalator)box(p,m.stone,A.x,A.y+.413,A.z,.234,.826,.234);
    }
    walkways.push({label,a,b,width,steps});
  }
  flight("central_steps",[-.06,first,35.40],[-.06,second,23.53],3.67,23);
  flight("central_escalator_w",[-3.28,first,35.42],[-3.28,second,23.52],1.19,35,{type:"glass",escalator:true});
  flight("central_escalator_e",[3.19,first,35.42],[3.19,second,23.52],1.19,35,{type:"glass",escalator:true});
  flight("hotel_steps_w",[-10.04,second,15.75],[-18.22,Y,14.11],2.94,25);
  flight("hotel_steps_e",[10.58,second,15.35],[18.38,Y,13.44],2.96,25);
  flight("east_piazza_steps",[29.8,piazza,57.67],[29.0,first,45.26],3.96,23);
  flight("east_piazza_escalator",[33.6,piazza,57.22],[32.7,first,45.54],1.19,36,{type:"glass",escalator:true});
  flight("west_piazza_steps",[-20.7,piazza,54.9],[-27.1,first,44.87],3.04,22);
  flight("east_podium_steps",[30.9,first,46.47],[34.87,second,35.51],3.56,22);
  flight("canton_steps",[-44.63,levels.street,67.08],[-39.12,first,60.37],3.49,17);
  flight("salisbury_garden_steps",[-35.32,levels.street,83.65],[-33.58,first,77.16],2.72,17);
  if(!map){
    const lift=frame(detail,-20.02,56.30,-.263);
    for(const x of [-1.47,1.47])for(const z of [-1.28,1.28])lift.box(m.steel,x,4.27,z,.115,8.54,.115);
    for(let y=.67;y<8.44;y+=.72){
      for(const s of [-1,1]){
        lift.box(m.steel,0,y,s*1.28,2.91,.056,.069);
        lift.box(m.steel,s*1.46,y,0,.061,.069,2.56);
      }
    }
    for(const a of [-1,1])lift.box(glassBlue,a*1.463,4.13,0,.027,8.26,2.584);
    lift.box(m.glass,0,4.07,-1.285,2.89,8.15,.038);
    lift.box(m.stone,0,8.54,0,3.10,.198,2.84);
  }

  function tree(p,x,y,z,height,radius,seed){
    const r=random(seed),n=map?8:17,twist=r()*tau;
    const trunk=v(x+.25*r(),y+height*.52,z+.18*r());
    beam(p,m.bark,v(x,y,z),trunk,height*.037,height*.031,columnGeo);
    for(let i=0;i<n;i++){
      const t=i*2.39996+twist,reach=(.25+r()*.77)*radius;
      const limb=v(x+Math.cos(t)*reach,y+height*(.50+r()*.48),z+Math.sin(t)*reach*.88);
      beam(p,m.bark,trunk,limb,height*(.010+r()*.014),height*.012,columnGeo);
      if(!map){
        for(let b=0;b<3;b++){
          const tips=limb.clone().add(v((r()-.52)*radius*.55,r()*height*.20,(r()-.51)*radius*.58));
          beam(p,m.bark,limb,tips,height*.005,height*.006,columnGeo);
          const nLeaf=11;
          for(let k=0;k<nLeaf;k++){
            const w=(.075+r()*.129)*radius,s=(k*2.39996)+twist;
            const a=r()*radius*.42;
            const q=tips.clone().add(v(a*Math.cos(s),(.09-r()*.20)*height,a*Math.sin(s)));
            inst(p,cluster,m.leaves[(i+b+k)%m.leaves.length],q,v(w*.77,w*(.26+r()*.32),w*.71),s);
            inst(p,bouquet,leaf,q,v(w*1.34,w*1.17,w*1.39),s);
          }
        }
      }else{
        const w=(.26+r()*.23)*radius;
        inst(p,cluster,m.leaves[i%m.leaves.length],limb,v(w,w*.58,w*.93),t);
      }
    }
  }
  function groundCover(p,x,y,z,w,d,seed){
    box(p,m.lawn,x,y+.052,z,w,.108,d);
    if(map)return;
    const r=random(seed);
    for(let i=0;i<Math.ceil(w*d*1.17);i++){
      const size=.054+r()*.197;
      inst(p,cluster,m.leaves[i%m.leaves.length],v(x+(r()-.5)*(w-.15),y+.10+r()*.105,z+(r()-.5)*(d-.15)),
        v(size,size*.62,size*.94),r()*tau);
    }
  }
  function palm(x,y,z,h,seed){
    const r=random(seed),trunk=v(x+.27,y+h*.79,z-.21),top=v(x+.55,y+h,z-.256);
    beam(landscape,m.bark,v(x,y,z),trunk,.16,.138,columnGeo);
    beam(landscape,m.bark,trunk,top,.116,.100,columnGeo);
    const n=map?8:15;
    for(let i=0;i<n;i++){
      const angle=tau*i/n+r()*.22,c=Math.cos(angle),s=Math.sin(angle),len=h*(.36+r()*.18);
      const stem=[top,top.clone().add(v(c*len*.42,len*.21,s*len*.42)),top.clone().add(v(c*len*.74,len*.13,s*len*.74)),
        top.clone().add(v(c*len*.94,-len*.03,s*len*.94)),top.clone().add(v(c*len,-len*.38,s*len))];
      for(let j=1;j<stem.length;j++)beam(landscape,m.leaves[(i+3)%5],stem[j-1],stem[j],.019,.025);
      for(let j=1;j<(map?6:14);j++){
        const t=j/(map?6:14),idx=Math.min(3,Math.floor(t*4)),p=stem[idx].clone().lerp(stem[idx+1],t*4-idx);
        const w=Math.sin(Math.PI*t)*len*.154;
        for(const d of [-1,1]){
          const a=p.clone().add(v(c*len*.127+d*s*w,-.059,s*len*.127-d*c*w));
          const b=p.clone().add(v(c*len*.049+d*s*w*.53,.028,s*len*.049-d*c*w*.53));
          const k=[p,a,b],material=m.leaves[(i+j)%m.leaves.length];
          face(landscape,material,k);face(landscape,material,k.toReversed());
        }
      }
    }
  }

  const [tx,tz]=position.tower;
  const towerFloor=outline(tx,tz,11.40,11.68);
  solid(towerDeck,m.pavers,m.blocks,towerFloor,.04,tower);
  const cantilever=ellipse(tx,tz,11.48,11.77,.30,2.98,map?14:38);
  wall(towerDeck,m.darkGlass,cantilever,first+.27,tower-.43);
  trace(towerDeck,m.stone,cantilever,first+.25,.212,.13);
  trace(towerDeck,m.bright,cantilever,tower-.45,.205,.18);
  for(const [i,[x,z]] of cantilever.entries()){
    if(i%2===0)box(towerDeck,m.stone,x,(first+tower)/2,z,.188,tower-first-.42,.182);
  }
  const glassApron=ovalApron(towerDeck,tx,tz,tower+.029);
  function ovalApron(p,x,z,y){
    ring(p,glassBlue,x,z,6.72,6.93,3.59,y,y+.062,map?20:60);
    for(let i=0;i<(map?10:26);i++){
      const a=tau*i/(map?10:26);
      beam(p,m.steel,v(x+3.14*Math.cos(a),y+.072,z+3.14*Math.sin(a)),v(x+6.68*Math.cos(a),y+.072,z+6.89*Math.sin(a)),.042,.034);
    }
    return [x,z,y];
  }
  for(const s of [-1,1]){
    const angle=s===1?-.4:2.52;
    rail(towerDeck,ellipse(tx,tz,10.98,11.0,angle,angle+1.82,map?6:15),tower,"stone");
  }
  for(const a of [-.39,.23,.84,1.50,2.11,2.82,3.45]){
    const x=tx+11.0*Math.cos(a),z=tz+11.07*Math.sin(a);
    box(towerDeck,m.stone,x,tower+.457,z,.774,.897,.765);
    box(towerDeck,m.bright,x,tower+.937,z,.88,.123,.90);
    sphere(towerDeck,m.stone,x,tower+1.196,z,.25);
  }
  const westStrip=[[-39.17,26.5],[-32.16,17.8],[-27.49,25.48],[-24.23,47.49],[-24.24,61.14],
    [-21.8,67.62],[-33.62,68.1],[-39.20,57.17],[-40.23,45.18]];
  solid(towerDeck,m.lawn,m.blocks,westStrip,.032,tower);
  const towerWalk=[[-30.76,29.48],[-29.55,47.5],[-27.88,63.0],[-26.71,68.11]];
  for(let i=1;i<towerWalk.length;i++){
    const [x,z]=towerWalk[i-1],[b,c]=towerWalk[i];
    beam(towerDeck,m.pavers,v(x,tower+.03,z),v(b,tower+.03,c),.081,2.16);
  }
  rail(towerDeck,[[-39.43,37.76],[-38.05,48.55],[-35.56,60.90],[-33.95,65.44]],tower,"iron");
  flight("tower_garden_link",[-30.65,tower,30.38],[-28.33,Y,21.85],2.71,16);
  flight("tower_front_steps",[-30.13,first,81.24],[-33.45,tower,76.86],2.66,29);
  const [gx,gz]=position.gardenTree,G=6.48;
  solid(roundPlanter,m.stone,m.blocks,outline(gx,gz,G,G),.023,tower-.06);
  solid(roundPlanter,m.lawn,m.stone,outline(gx,gz,G-.52,G-.52),tower-.06,tower+.066);
  ring(roundPlanter,m.bright,gx,gz,G+.34,G+.34,.43,tower-.16,tower+.05);
  ring(roundPlanter,m.stone,gx,gz,G+.21,G+.21,.39,tower-.65,tower-.34);
  rail(roundPlanter,ellipse(gx,gz,G-.12,G-.12,0,tau,map?18:36),tower+.045,"glass");
  if(!map){
    for(let i=0;i<56;i++){
      const a=tau*i/56;
      basket(roundPlanter,v(gx+5.95*Math.cos(a),tower+.51,gz+5.95*Math.sin(a)),.48);
      const f=frame(roundPlanter,gx+G*Math.sin(a),gz+G*Math.cos(a),a);
      f.box(m.white,0,tower-.29,.17,.297,.43,.41);
      for(let j=0;j<4;j++)f.box(m.bright,0,tower-.69-j*.09,.08,.276-.035*j,.089,.32-j*.031);
      f.box(m.granite,0,3.79,0,.019,7.51,.063);
    }
    for(const h of [.21,.42,2.45,5.21,7.27])ring(roundPlanter,m.stone,gx,gz,G+.088,G+.088,.156,h,h+.128);
  }
  const helixStart=.26,helixEnd=4.62;
  const helixN=map?23:49,helixY=.13,helixRise=tower-.21;
  const railing=[[],[]];
  for(let i=0;i<helixN;i++){
    const a=lerp(helixStart,helixEnd,i/helixN),b=lerp(helixStart,helixEnd,(i+1)/helixN);
    const high=helixY+helixRise*(i+1)/helixN,low=helixY+helixRise*i/helixN;
    const at=(r,t)=>[gx+r*Math.cos(t),gz+r*Math.sin(t)];
    const poly=[at(G+.08,a),at(G+2.04,a),at(G+2.04,b),at(G+.08,b)];
    solid(roundPlanter,m.granite,m.steel,poly,low-.135,high);
    for(const [idx,r] of [G+.025,G+2.105].entries()){
      const a0=at(r,a),b0=at(r,b),A=v(a0[0],low,a0[1]),B=v(b0[0],high,b0[1]);
      railing[idx].push([A,B]);
    }
  }
  for(const path of railing){
    for(const [i,[a,b]] of path.entries()){
      beam(roundPlanter,m.steel,a.clone().add(v(0,1.0,0)),b.clone().add(v(0,1.0,0)),.048,.052);
      if(i%3===0)beam(roundPlanter,m.steel,a,a.clone().add(v(0,1.0,0)),.034,.035,columnGeo);
      if(!map)face(roundPlanter,glassBlue,[a.clone().add(v(0,.11,0)),b.clone().add(v(0,.11,0)),
        b.clone().add(v(0,.97,0)),a.clone().add(v(0,.97,0))]);
    }
  }
  beam(towerDeck,m.pavers,v(-27.4,tower+.03,60.67),v(gx-5.12,tower+.03,gz-2.02),.19,2.53);
  rail(towerDeck,[[-28.0,59.55],[gx-5.12,gz-3.25]],tower,"glass");
  tree(landscape,gx-.33,tower+.046,gz+.16,10.46,6.14,22519);
  const [ex,ez]=position.eastTree;
  const eastOutline=outline(ex,ez,8.68,9.03);
  solid(hotel,m.lawn,m.blocks,eastOutline,first-.075,Y+.072);
  const galleryEdge=ellipse(ex,ez,8.91,9.22,-.21,1.68,map?9:37);
  wall(hotel,m.darkGlass,galleryEdge,first+.36,second-.17);
  trace(hotel,m.stone,galleryEdge,second-.11,.125,.101);
  trace(hotel,m.stone,galleryEdge,first+.33,.142,.111);
  for(let i=0;i<galleryEdge.length;i+=map?2:4){
    const [x,z]=galleryEdge[i];
    box(hotel,m.stone,x,(first+second)/2,z,.144,second-first-.15,.144);
  }
  ring(hotel,m.stone,ex,ez,8.76,9.11,.25,Y+.03,Y+.233);
  rail(hotel,ellipse(ex,ez,8.62,8.97,-.42,2.40,map?8:22),Y+.12,"glass");
  tree(landscape,ex-.42,Y+.02,ez+.52,10.35,6.88,52555);
  for(const [x,z,h,r,s] of [[-39.0,27.51,10.9,6.37,926],[-40.37,-38.65,9.13,5.03,9342],[-33.4,-44.1,7.8,4.28,6031],
    [22.90,-28.4,7.76,4.33,913],[-41.12,79.57,11.09,7.76,3321],[26.85,-14.5,8.67,4.5,1552]]){
    const y=z>70?tower-.1:Y;
    tree(landscape,x,y,z,h,r,s);
  }
  if(!map){
    // A low double hedge skirts the two preserved garden trees.
    for(const [x,z,y,r,count] of [[gx,gz,tower,5.48,89],[ex,ez,Y,7.37,101]]){
      for(let i=0;i<count;i++){
        const a=i*tau/count,size=.128+rng()*.202;
        inst(landscape,cluster,m.leaves[i%m.leaves.length],v(x+r*Math.cos(a),y+.19+rng()*.12,z+r*Math.sin(a)),
          v(size*1.18,size*.82,size),a);
      }
    }
    for(const [x,z,y,turn] of [[-37.74,-3.01,Y,Math.PI/2],[-38.07,-13.12,Y,Math.PI/2],
      [-13.46,34.58,first,.22],[13.10,34.44,first,-.18],[25.34,38.31,first,-.29],
      [-13.72,24.46,second,.31],[14.01,24.59,second,-.28],[-33.86,53.14,tower,Math.PI/2]]){
      const f=frame(fittings,x,z,turn);
      for(const q of [-.56,.56]){
        f.box(m.iron,q,y+.21,0,.074,.42,.41);
        f.box(m.iron,q,y+.50,-.22,.067,.62,.066);
      }
      for(let i=0;i<4;i++){
        f.box(m.wood,0,y+.42,(i-1.5)*.131,1.54,.058,.107);
        f.box(m.woodDark,0,y+.55+.102*i,-.26,1.54,.075,.054);
      }
    }
    for(const [x,y,z,angle] of [[-26.97,tower,70.35,0],[-30.44,tower,70.45,.12],[-5.63,.08,60.21,0],[22.43,3.75,40.97,-.3]]){
      const stand=frame(fittings,x,z,angle);
      stand.box(m.steel,0,y+.36,0,.082,.71,.082);
      stand.box(m.granite,0,y+.033,0,.51,.065,.34);
      const A=stand.at(-.28,y+.70,.20),B=stand.at(.28,y+.70,.20),C=stand.at(.28,y+.93,-.121),D=stand.at(-.28,y+.93,-.121);
      face(fittings,m.stone,[A,B,C,D]);
      for(let i=0;i<6;i++){
        const j=(i+.5)/6;
        beam(fittings,m.darkStone,A.clone().lerp(D,j).lerp(B.clone().lerp(C,j),.1),
          A.clone().lerp(D,j).lerp(B.clone().lerp(C,j),i===0?.83:.64),.006,.011);
      }
    }
  }
  const beds=[
    [-32.51,-13.41,5.67,32.17,Y],[-27.80,-16.17,2.17,32.14,Y],[-38.34,-16.22,2.49,24.99,Y],
    [23.42,-24.78,3.39,19.36,Y],[24.79,-4.44,2.96,13.88,Y],[20.83,8.41,3.07,6.20,Y],
    [-32.6,50.14,2.18,14.93,tower],[-25.66,51.99,2.31,15.48,tower],[-17.80,67.16,5.72,2.84,tower],
    [-34.25,-28.88,7.15,3.56,Y],[-38.65,-34.83,3.15,6.04,Y],[-14.92,11.03,8.42,1.55,Y],
    [-2.09,10.58,13.49,1.45,Y],[12.70,10.73,5.32,1.43,Y],[37.37,53.21,2.45,4.29,.09],[39.91,76.83,2.59,4.53,.09]
  ];
  beds.forEach(([x,z,w,d,y],i)=>groundCover(landscape,x,y,z,w,d,1427+i*158));
  for(let i=0;i<12;i++){
    const z=-29.38+2.61*i;
    palm(-33.1,Y+.087,z,2.89+(i%3)*.22,412+i*192);
  }
  for(const [i,x] of [-13.51,-6.07,5.28,12.02].entries())palm(x,Y+.067,10.78,5.46+(i%3)*.43,615+i*351);
  if(!map)for(const [i,z] of [-30.51,-26.79,-23.15,-19.91,-16.19].entries()){
    for(const x of [-14.84,12.27])palm(x,Y+.30,z,2.32+i*.10,801+i*955+Math.round(x*10));
  }
  function lamp(p,x,y,z,seed){
    const h=2.78+(seed%5)*.051;
    cyl(p,m.iron,x,y+.112,z,.129,.222);
    cyl(p,m.iron,x,y+.40,z,.088,.58);
    cyl(p,m.iron,x,y+h*.50,z,.041,h*.88);
    cyl(p,m.iron,x,y+h-.31,z,.122,.071);
    cyl(p,m.opal,x,y+h-.161,z,.096,.281);
    cyl(p,m.iron,x,y+h+.02,z,.142,.097);
    sphere(p,m.iron,x,y+h+.127,z,.039,.088);
    if(!map&&seed%2===0)point(lights,x,y+h-.17,z,11.1,8.4);
  }
  function pot(p,x,y,z,size=.67){
    inst(p,columnGeo,m.iron,v(x,y+.34*size,z),v(size*.35,size*.68,size*.35));
    cyl(p,m.earth,x,y+.65*size,z,size*.367,.042);
    if(!map)for(let i=0;i<11;i++){
      const a=i*2.39996,r=size*(.18+rng()*.37);
      inst(p,cluster,m.leaves[i%m.leaves.length],v(x+Math.cos(a)*size*.27,y+size*.96+(.40*rng())*size,z+Math.sin(a)*size*.27),v(r,r*.68,r),a);
    }
  }
  for(const [i,[x,y,z]] of [
    [-33.89,tower,67.31],[-28.81,tower,75.72],[-29.78,tower,81.43],[-15.30,piazza+.06,54.79],
    [-13.84,.07,45.10],[.99,.07,44.27],[21.04,.07,45.04],[31.61,.07,53.11],[19.2,.07,80.21],
    [-14.71,first,34.19],[14.17,first,35.38],[-13.62,second,22.1],[15.60,second,23.4],
    [-11.12,Y,13.89],[11.53,Y,13.38],[-34.74,Y,-30.32],[24.50,Y,-26.04]
  ].entries())lamp(fittings,x,y,z,i);
  for(const [i,[x,z,base]] of [[-43,54,0],[-16,40,0],[-5.1,39,0],[5.9,40,0],[16.8,40,0],[26.2,43,0],
    [-25.2,36.9,first],[-16.1,35.2,first],[-7,34.5,first],[7,34.8,first],[16.2,35.7,first],[25,37.6,first],
    [-13.7,22.4,second],[-7.33,22.08,second],[7.08,23.24,second],[17.24,24.44,second],
    [-19.51,11.25,Y],[-7.66,12.57,Y],[7.83,12.85,Y],[19.58,11.93,Y]].entries()){
    pot(fittings,x,base,z,.64+(i%3)*.081);
  }
  if(!map){
    const heritagePlaque=frame(detail,.03,39.51);
    heritagePlaque.box(m.stone,0,3.195,-4.18,4.61,.421,.19);
    panel(heritagePlaque,0,3.195,-4.072,4.43,.347,["1881  HERITAGE"],{serif:true,ink:"#635142"});

    const lampHead=(x,z,a)=>{
      const f=frame(detail,x,z,a);
      f.box(m.brass,0,.92,0,.079,1.82,.071);
      f.box(m.iron,0,.092,0,.403,.166,.379);
      f.box(m.iron,0,1.45,.059,.227,.058,.117);
      f.box(m.opal,0,1.375,.138,.165,.11,.203);
    };
    for(const [x,z,a] of [[-17.21,73.80,.37],[-9.13,82.64,-.26],[25.56,53.91,.11],[19.93,82.24,.21]])lampHead(x,z,a);
    panel(frame(detail,9.22,82.7),0,.72,.042,3.10,.48,["1881 HERITAGE"],{serif:true,ink:"#5d4d3d"});
    const marker=frame(detail,3.0,44.04);
    marker.box(m.stone,0,.452,0,.88,.904,.277);
    panel(marker,0,.68,.144,.78,.31,["古蹟展覽館","HERITAGE HALL"],{ink:"#594d3c"});
    const bollard=frame(detail,4.47,81.68);
    for(let i=0;i<10;i++){
      const p=bollard.at(i*1.13-4.52,.44,0);
      cyl(detail,m.iron,p.x,p.y,p.z,.059,.81);
      sphere(detail,m.brass,p.x,.868,p.z,.062);
    }
    for(const x of [-20.3,-9.4,0,10.5,20.3])point(lights,x,Y+.37,8.93,28,11.5);
    for(const x of [-22.1,-12.0,2.0,15.2,22.8])point(lights,x,Y+4.51,8.97,26,9.2);
    for(const [x,z] of [position.tower,position.gardenTree])point(lights,x-2.12,tower+.47,z-2.95,31,10.6);
    for(const z of [73.4,82.02])point(lights,29.45,2.44,z,34,11.0);
  }

  if(!connected){
    function roadway(points,w,y){
      for(let i=1;i<points.length;i++){
        const [x,z]=points[i-1],[a,b]=points[i],f=frame(streets,(x+a)*.5,(z+b)*.5,Math.atan2(z-b,a-x));
        const len=Math.hypot(a-x,b-z);
        f.box(m.asphalt,0,y-.076,0,len-.04,.171,w);
        f.box(m.granite,0,y-.086,w*.51,len-.04,.185,.46);
        f.box(m.pavers,0,y-.073,w*.638,len-.04,.168,2.26);
        for(const sign of [-1,1]){
          f.box(m.red,0,y+.018,sign*(w*.50-.28),len,.014,.064);
        }
      }
    }
    roadway([[-62.0,93.01],[-23.1,92.81],[12.88,91.02],[43.4,89.54],[60.5,86.83]],11.43,.89);
    roadway([[-52.43,-42.4],[-51.93,-2.05],[-52.13,44.61],[-52.76,82.61],[-52.0,93.0]],11.45,1.02);
    roadway([[32.84,-50.48],[39.04,-20.84],[49.45,28.13],[53.88,59.22],[50.82,77.92],[44.21,88.03]],11.4,.91);
    const walkwayWest=[[-48.0,-43.97],[-43.0,-44.14],[-44.5,61.42],[-43.28,75.79],[-38.07,83.46],
      [-37.0,86.97],[-48.14,85.95]];
    const walkwayEast=[[24.76,-44.2],[29.3,-44.7],[35.51,-18.87],[45.9,29.09],[50.42,58.55],
      [48.37,76.66],[42.1,83.70],[37.67,84.54],[41.41,78.71],[44.83,64.12],[44.7,37.40]];
    solid(streets,m.pavers,m.stone,walkwayWest,.1,.91);
    solid(streets,m.pavers,m.stone,walkwayEast,.06,.89);
    trace(streets,m.granite,[[-48.10,-44.2],[-48.4,36.5],[-48.23,84.70]],.92,.238,.10);
    trace(streets,m.granite,walkwayEast.slice(1,7),.9,.225,.11);
    const y=.94;
    for(const [x,z] of [[-51.2,88.63],[-36.4,91.5],[44.43,84.45]]){
      for(let i=0;i<8;i++)box(streets,m.bright,x+(i-3.5)*.78,y+.019,z,.45,.029,3.24);
    }
    for(const x of [-41.5,-29.8,-16.2,1.03,17.11,30.24,40.11]){
      box(streets,m.pavers,x,.80,85.71,12.70,.36,4.54);
    }
    for(const [x,z] of [[-50.5,80.5],[-38.8,89.1],[45.23,82.05],[54.39,69.4]]){
      const f=frame(streets,x,z,Math.PI*.56);
      cyl(streets,m.steel,x,2.34,z,.050,2.9);
      f.box(m.iron,0,3.88,0,.215,.66,.244);
      for(let i=0;i<3;i++)f.box(i===0?mat("#885648",.55):slatMetal,0,4.1-i*.232,.129,.105,.109,.045);
    }
    panel(frame(streets,14.29,86.39),0,2.58,.056,2.57,.262,["梳士巴利道  Salisbury Road"],{background:"#e1d7bf",ink:"#354b43"});
    panel(frame(streets,-44.63,68.22,Math.PI/2),0,2.57,.062,2.25,.239,["廣東道  Canton Road"],{background:"#e1d7bf",ink:"#354b43"});
  }
  return {walkways,chartCenters,helixN,glassApron,highFront,lowArc:front1,highArc:front2};
};
