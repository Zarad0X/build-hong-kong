// Tram route and kerb lines registered to the EPD figure and LandsD topographic map.
// On the close map (atlas) the faded road ribbons are left to the base map.
window.buildWesternMarketStreets=({
  T,hk,atlas,base,streets,lighting,group,m,random,mat,tile,v,box,cyl,sphere,beam,frame,face,polygon,
  label,point,line,instance,cylinder,tau
})=>{
  const paving=group("western_paving",base),road=group("western_rail_and_road",streets);
  const furniture=group("western_street_furniture",streets),bridge=group("western_footbridge",streets);
  const tram=group("western_tram",streets),plants=group("western_street_planting",streets);
  const streetLights=group("western_street_lamps",lighting);
  const roundLeaf=new T.IcosahedronGeometry(1,atlas?0:1),rnd=random(162709);
  const leaves=["#354c25","#40602b","#537033","#5f7d3c","#3d632f","#6f8545"].map(c=>mat(c,.95));
  const bark=mat("#6a5640",.94),soil=mat("#4f4a35",.98);
  // Surfaces of the shared roadside set, in the colours of the photographs of 2022 and 2025: red and brown clay
  // pavers, thin sand-coloured borders, grey slabs, and carriageways of concrete with an asphalt side street.
  const r=window.HK_PROPS.roadside({hk,group:road,seed:"western"});
  // Each pavement is a mixture of three clays; a yellow one lies round the feet of the shaft and in a band from there to the south-west corner (08.jpg, 09.jpg, 2023-05).
  const joint={color:[.080,.074,.068],width:.008},size=[.215,.107];
  const brickWalk=r.bricks({size,joint,mix:[[.285,.150,.126,.56],[.200,.128,.112,.27],[.146,.124,.119,.17]]});
  const frontWalk=r.bricks({size,joint,mix:[[.290,.150,.108,.46],[.205,.120,.096,.32],[.148,.112,.100,.22]],
    accent:{color:[.50,.345,.185],out:1.45,near:[[2.72,32.11,2.72,32.11,2.75],[-2.4,34.4,1.2,34.5,.35],[-11.3,32.6,-9.9,28.4,.55],[-9.9,28.4,-7.8,26.6,.6],[-8.2,26.4,-3.2,26.4,1.35]]}});
  const sandBrick=r.bricks({from:[.44,.33,.21],to:[.36,.27,.17]});
  const slabs=r.bricks({from:[.290,.298,.288],to:[.215,.224,.218],size:[.60,.40]});
  // Laid in the pavement a centimetre over it: the depth buffer is told which lies on top.
  [frontWalk,slabs,sandBrick].forEach((k,i)=>Object.assign(k,{polygonOffset:true,polygonOffsetFactor:-1-i*.7,polygonOffsetUnits:-1-i}));
  const lane=r.concrete({path:true,patch:.10}),bed=r.concrete({path:true,patch:0,slab:[5.5,2.44],from:[.140,.142,.130],to:[.180,.182,.168]}),tar=r.asphalt({path:true});
  const rail=mat("#77736f",.38,{metalness:.6}),groove=mat("#2b272a",.72,{metalness:.2});
  // Granite kerbs a metre long, worn round at the edge: sooty on the north side, a little paler on the other three.
  const kerbs=m.kerbs=["#7a7061","#8e8678"].map(c=>mat(c,.93)),setts=window.HK_PROPS.cladding({hk,across:12,roofs:45,seed:"western-kerb"});
  kerbs.forEach((k,i)=>setts.tile(k,{color:["#7a7061","#8e8678"][i],grout:"#3f3a33",size:[1000,600],joint:9,vary:.035,gloss:0,uv:true}));
  const sill=r.bricks({joint,mix:[[.27,.105,.085,.7],[.20,.095,.080,.3]]});
  const redSign=mat("#b64035",.73),whiteLine=mat("#ded6be",.87);
  const pathFrom=points=>new T.CatmullRomCurve3(points.map(([x,z])=>v(x,0,z)),false,"centripetal");
  // Down the middle of each track, as recorded in OpenStreetMap; the rails of c008.jpg, c044.jpg and c046.jpg agree within half a metre.
  const tracks=[
    [[-62,-35.8],[-39.8,-35.8],[2.9,-35.9],[5.7,-35.7],[8.5,-34.9],[10.8,-33.6],[12.9,-31.9],[14.6,-29.7],[15.8,-27.2],[16.5,-24.6],[16.75,-22.4],[16.85,-18.9],
      [16.9,0],[16.9,19.1],[17,24.8],[17.4,27.4],[18.3,30],[19.8,32.3],[22.2,34.8],[24.3,36.1],[26.7,37],[29.8,37.3],[45,37.5],[62,37.6]],
    [[62,-39.2],[37.4,-39.2],[33.3,-38.8],[29.7,-37.7],[26.4,-35.9],[24.3,-34.2],[22.4,-31.8],[21.3,-29.4],[20.8,-27.8],[20.5,-26],[20.5,-22.6],[20.6,-19],
      [20.6,0],[20.8,19.2],[21,22.1],[21.6,24.9],[22.5,27.3],[24.2,29.7],[26.7,31.7],[30.4,33.3],[34.3,33.6],[48,33.7],[62,33.8]]
  ].map(pathFrom);
  const fullRoad=pathFrom([[-62,-33.5],[-40,-33.5],[-10,-33.6],[3,-33.4],[9.5,-32],[14.2,-28.8],[17.4,-25],[18.75,-20],[18.75,0],[18.8,19],[19.2,24],[20.3,28.5],[23.5,32.5],[28.5,34.8],[38,36],[55,36.5],[70,36.6]]);
  const sideRoad=pathFrom([[62,-35.2],[46,-35.4],[35,-35.8],[28,-35],[22.5,-32],[18,-29]]);
  const westRoad=pathFrom([[-56,17],[-39,16.3],[-29,16.7],[-22,20],[-20,26],[-17,31],[-10,37.2],[-3,39.6],[6,40.4],[17,40.6]]);
  const extension=atlas?null:group("studio_only_road_extension",streets);
  // A strip of ground along a curve that fades at its ends; its uv holds metres along and across, for the joints and the wear.
  function ribbon(p,curve,width,y,surface,order,{start=.13,end=.11,edge=true,shift=0}={}){
    const n=200,xyz=[],uv=[],alpha=[],long=curve.getLength();
    const across=edge?[-.50,-.41,-.32,0,.32,.41,.50]:[-.5,.5],fall=edge?[0,.62,1,1,1,.62,0]:[1,1];
    const rows=Array.from({length:n+1},(_,i)=>{const u=i/n;return [u,curve.getPointAt(u),curve.getTangentAt(u)];});
    function sample(i,j){
      const [t,a,dir]=rows[i],o=width*across[j];
      xyz.push(a.x+dir.z*o,y,a.z-dir.x*o);uv.push(t*long,o+shift);
      alpha.push(1,1,1,Math.max(0,fall[j]*Math.min(1,t/start,(1-t)/end)));
    }
    for(let i=0;i<n;i++)for(let j=0;j<across.length-1;j++){
      // Wound to face the sky: seen from behind, a double-sided face takes its light from below and turns black.
      sample(i,j);sample(i+1,j+1);sample(i,j+1);
      sample(i,j);sample(i+1,j);sample(i+1,j+1);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
    g.setAttribute("normal",new T.Float32BufferAttribute(xyz.map((_,k)=>k%3===1?1:0),3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setAttribute("color",new T.Float32BufferAttribute(alpha,4));
    Object.assign(surface,{transparent:true,vertexColors:true,depthWrite:false,side:T.DoubleSide});
    const o=new T.Mesh(g,surface);o.receiveShadow=true;o.renderOrder=order;o.name="studio_only_road_extension";p.add(o);
  }
  // On the close map the streets of the area carry the carriageway, the tracks and the marks.
  if(!atlas){
    ribbon(extension,fullRoad,17.4,-.053,lane,2,{start:.27,end:.21});
    ribbon(extension,sideRoad,13.4,-.0525,lane,2.1,{start:.30,end:.3});
    ribbon(extension,pathFrom([[4,38.3],[17,37.9],[30,38.5],[48,40.5]]),18,-.0528,lane,2.05,{start:.3,end:.35});
    ribbon(extension,westRoad,13,-.052,tar,2.2,{start:.38,end:.10});
    for(const curve of tracks){
      const fade={start:.2,end:.2,edge:false};
      ribbon(extension,curve,2.44,-.050,bed,2.3,{...fade,shift:1.22});
      // Each rail lies in a dark strip: the head, and a thinner lip on the inner side of the groove.
      for(const s of [-1,1]){
        const beside=o=>new T.CatmullRomCurve3(Array.from({length:120},(_,i)=>{const a=curve.getPointAt(i/119),d=curve.getTangentAt(i/119);a.x+=d.z*o;a.z-=d.x*o;return a;}));
        ribbon(extension,beside(s*.545),.19,-.026,groove,3,fade);ribbon(extension,beside(s*.57),.062,-.020,rail,3.1,fade);ribbon(extension,beside(s*.492),.022,-.020,rail,3.1,fade);
      }
    }
  }
  // The kerb. The photographs put the north one 4.2 m from the wall and the east one 1 m from the nearer rail.
  const pathFromCurb=new T.CatmullRomCurve3([[-14.2,24.0],[-14.0,27.3],[-13.3,29.5],[-11.9,32.2],[-9.1,34.5],[-3.8,36.3],[2.5,36.5],[8.6,36.1],[11.8,35.1],[13.6,33.4],
    [14.4,31],[14.7,26.4],[15.1,19],[15.3,12],[15.35,3],[15.35,-7],[15.35,-16],[15.3,-21.5],[14.95,-24.6],[13.9,-26.7],[12.0,-28.2],[8.5,-29.1],[4,-29.35],[-4.9,-29.35],
    [-13.4,-29.3],[-16.4,-28.4],[-18,-25.6],[-18.8,-20],[-19.0,-10.2],[-18.6,-4.4],[-17.7,7.3],[-17.0,13.0],[-15.5,19.0]].map(([x,z])=>v(x,0,z)),true,"centripetal");
  const curbOutline=pathFromCurb.getSpacedPoints(130).slice(0,-1).map(a=>[a.x,a.z]);
  // The kerb line moved out into the road by `by` metres, a number or a function of the place.
  const outside=(by,keep=()=>true)=>{
    const runs=[[]];
    curbOutline.forEach(([x,z],i)=>{
      const [ax,az]=curbOutline.at(i-1),[bx,bz]=curbOutline[(i+1)%curbOutline.length],l=Math.hypot(bx-ax,bz-az),o=typeof by==="function"?by(x,z):by;
      if(keep(x,z))runs.at(-1).push([x-(bz-az)/l*o,z+(bx-ax)/l*o]);else if(runs.at(-1).length)runs.push([]);
    });
    return runs.filter(run=>run.length>1);
  };
  // The kerb stands 11 cm over the road, level with the pavement behind it: a face, a rounded edge and a flat top.
  const profile=[[.15,-.12],[.15,.02],[.14,.043],[.115,.057],[-.15,.061]],lines=profile.map(([o])=>outside(o)[0]);
  polygon(paving,brickWalk,lines.at(-1),.061);
  let along=0;
  curbOutline.forEach((a,j)=>{
    const n=(j+1)%curbOutline.length,b=curbOutline[n],next=along+Math.hypot(b[0]-a[0],b[1]-a[1]);let rise=0;
    for(let k=1;k<profile.length;k++){
      const [p,q]=[k-1,k],up=rise+Math.hypot(profile[q][0]-profile[p][0],profile[q][1]-profile[p][1]),at=(k,i)=>v(lines[k][i][0],profile[k][1],lines[k][i][1]);
      face(paving,kerbs[a[1]<-24?0:1],[at(p,j),at(p,n),at(q,n),at(q,j)],[[along,rise],[next,rise],[next,up],[along,up]]);rise=up;
    }
    along=next;
  });
  // Flat pieces laid in the pavement: slabs across it, borders one brick wide, square covers in a border of their own.
  const quad=(m,x,z,X,Z,y=.081)=>polygon(paving,m,[[x,z],[X,z],[X,Z],[x,Z]],y);
  const border=(x,z,X,Z,w=.1)=>{quad(sandBrick,x,z,X,z+w,.091);quad(sandBrick,x,Z-w,X,Z,.091);quad(sandBrick,x,z,x+w,Z,.091);quad(sandBrick,X-w,z,X,Z,.091);};
  const pit=(x,z,size=.42,ring=true)=>{if(ring)border(x-size/2-.1,z-size/2-.1,x+size/2+.1,z+size/2+.1);r.cover(x,z,{y:.094,size});};
  // Connaught Road, from c029.jpg (2025-08) and c009.jpg (2022-11): slabs along the wall and beside the main door, red panels between.
  quad(slabs,-13.3,-25.75,13.3,-24.3);quad(slabs,3.35,-29.15,4.55,-25.7);quad(slabs,-5.3,-29.15,-3.95,-25.7);quad(slabs,12.0,-27.6,13.3,-25.7);
  for(const [x,X] of [[.1,2.9],[-3.35,-.45],[5.0,7.5],[8.3,11.2],[-8.4,-5.75],[-11.9,-9.1]])border(x,-28.5,X,-25.95);
  for(const x of [1.48,6.45,9.75,-7.05,-10.5])pit(x,-27.2);
  pit(-1.75,-27.35,.42,false);pit(-1.25,-26.95,.34,false);
  // Morrison Street, from c044.jpg and c046.jpg (2022-09): a frame and a cover before each shop, slabs before each pier.
  for(let i=0;i<5;i++){const z=11.96-i*5.98;border(12.75,z-1.75,14.75,z+1.75);pit(13.95,z);if(i)quad(slabs,13.1,z+2.35,14.95,z+3.6);}
  quad(slabs,13.45,-23.6,15.0,-21.7);quad(slabs,13.45,-19.9,15.05,-18.5);
  // The south front, from c014.jpg (2025-08) and c008.jpg (2025-10): slabs along the wall, brown pavers, a course of red ones on end round the drums.
  polygon(paving,frontWalk,[[-13.6,24.3],[14.4,24.3],[14.2,30.5],[13.2,33.2],[11.2,34.8],[8.3,35.75],[2.5,36.1],[-3.6,35.95],[-8.9,34.0],[-12.6,29.8]],.071);
  quad(slabs,-13.3,24.3,13.6,25.15);for(const [x,z,k] of [[-3.08,32.66,1.65],[2.72,32.11,2.24]])polygon(paving,sill,Array.from({length:40},(_,i)=>[x+Math.sin(i*tau/40)*(k+.12),z+Math.cos(i*tau/40)*(k+.12)]),.091);
  // What is painted and set in the road, placed from the same photographs: rays through their solved cameras to the ground.
  if(!atlas){
    const y=-.052,north=(x,z)=>z<-24&&x>-14&&x<14.9,ease=x=>Math.min(1,Math.max(0,(13-x)/6)),mark=(p,o={})=>r.line(p,{y,width:.1,wear:.25,...o});
    // Double yellow lines hug the kerb of Morrison Street and stand off that of Connaught Road, behind a white edge line with ticks.
    for(const k of [0,.26])for(const run of outside((x,z)=>north(x,z)?.36+.80*ease(x)+k:.36+k,(x,z)=>(x>12&&z<29)||north(x,z)))mark(run,{color:"yellow"});
    // Des Voeux Road, 2023-05: one yellow line close to the kerb, two from the steps of the shaft eastwards.
    for(const run of outside(.42,(x,z)=>z>24&&x<-.9&&x>-13.9))mark(run,{color:"yellow"});
    for(const k of [.36,.62])for(const run of outside(k,(x,z)=>z>29&&x>-1.4))mark(run,{color:"yellow"});
    for(const run of outside(.80,(x,z)=>z<-24&&x<9.4&&x>-14))mark(run,{width:.12});
    for(let x=-12;x<9;x+=1.38)mark([[x,-29.55],[x-.45,-30.13]],{width:.12});
    // The crossing of Morrison Street, its stop line, the double white line and one lane mark between the rails.
    for(let i=0;i<7;i++){const x=16.15+i*1.09;mark([[x,-26.6-.18*i],[x-.05,-23.35+.09*i]],{color:"yellow",width:.42});}
    mark([[15.55,-20.62],[22.9,-19.82]],{width:.32});
    for(const x of [18.58,18.88])mark([[x,-20.1],[x,24]],{width:.11});
    for(const z of [-10.6,-2.6,5.4,13.4])mark([[17,z],[17,z+1.6]],{width:.14});
    // The stretch of the crossing that was dug up and filled with asphalt.
    polygon(extension,r.asphalt({tone:.9}),[[18.3,-23.75],[18.8,-23.5],[19.35,-23.55],[19.75,-23.3],[21.6,-23.3],[22.3,-24.1],[22.5,-27.4],[20.4,-27.7],[18.5,-27.2],[18.2,-25.3]],-.040);
    // Before the crossing in Connaught Road: the left-turn arrow of 2022.
    mark([[7.3,-34.1],[4.9,-33.65]],{width:.12});for(let i=0;i<5;i++)mark([[4.95-i*.2,-33.65+(-.34+i*.075)],[4.95-i*.2,-33.6+(.36-i*.075)]],{width:.2});
    // The yellow box where Morrison Street meets Des Voeux Road, 2025.
    const corner=[[16.9,42.4],[16.2,34.8],[19.2,27.2],[30.4,38.3],[27.2,42.6]];
    corner.forEach((a,i)=>mark([a,corner[(i+1)%5]],{color:"yellow",width:i===3||i===4?.3:.16}));
    for(const [a,b] of [[[17.0,41.0],[28.6,41.0]],[[16.6,38.2],[30.2,38.5]],[[16.3,35.4],[27.4,35.4]],[[16.9,32.6],[24.6,32.6]],[[18.1,29.8],[21.8,29.8]],
      [[18.3,29.4],[28.9,40.3]],[[17.1,32.3],[27.2,42.4]],[[16.3,35.6],[23.2,42.5]],[[16.7,39.8],[19.3,42.4]]])mark([a,b],{color:"yellow",width:.13});
    for(const [x,z,size,turn] of [[18.45,-19.15,.72,.05],[18.95,-9.1,.75,.08],[25.6,39.4,.9,.5],[10.2,-31.4,.6,.2],[6.6,-32.6,.6,.1],[-3,-31.6,.6,0]])r.cover(x,z,{y:y+.012,size,turn});
    for(const [x,z,turn] of [[3.75,-29.6,0],[-6.9,-29.6,0],[15.6,-5.6,Math.PI/2],[15.6,9.4,Math.PI/2],[14.7,30.2,Math.PI/2]])r.grate(x,z,{y:y+.012,turn});
    // The marks lie on the viewer's own road, so they go where it goes.
    for(const o of r.finish()){o.name="studio_only_road_extension";extension.add(o);}
  }
  // The salt-water hydrant of Connaught Road, cream yellow in 2020, 2022 and 2025.
  r.hydrant(-4.35,-28.55,{y:.061,color:0xd8bd84});
  r.finish("western_roadside");
  // On the close map the Morrison Street footbridge belongs to the area (sheung-wan-walkways.js), which has
  // its whole length from photographs of 2022.
  if(!atlas){
    // Vermilion square posts and beams, dark blue railings, a pale vaulted roof; the deck height follows the camera solved for the photograph of 2022-11.
    const f=frame(bridge,-16.37,-18.44),foot=f.box,L=32.3,mid=-16.22,vermilion=mat("#a63a34",.72),navy=mat("#2b3446",.7),pale=mat("#c4beb0",.8);
    foot(m.grey,0,6.42,mid,3.4,.3,L);
    for(const x of [-1.68,1.68]){
      foot(vermilion,x,6.35,mid,.2,.52,L);foot(vermilion,x,9.02,mid,.14,.2,L);foot(pale,x*.96,7.72,mid,.1,.07,L);foot(navy,x*.96,6.82,mid,.05,.06,L);
      for(let i=0;i<108;i++)foot(navy,x*.96,7.25,-.2-i*.297,.022,.9,.022);
      for(let i=0;i<9;i++)foot(vermilion,x,7.8,-.3-i*3.98,.16,2.4,.16);
    }
    pale.side=T.DoubleSide;
    const vault=i=>{const a=Math.PI*i/10;return [Math.cos(a)*1.74,9.08+Math.sin(a)*.62];};
    for(let i=0;i<10;i++){const [x,y]=vault(i),[X,Y]=vault(i+1);face(bridge,pale,[f.at(x,y,.1),f.at(X,Y,.1),f.at(X,Y,-L-.1),f.at(x,y,-L-.1)]);}
    for(const z of [-4.5,-18,-30.5])foot(m.grey,0,3.1,z,.9,6.2,.9);
  }
  // Lady palms in terracotta on Morrison Street, from the photographs of 2022 (the pair at the north arch had gone by 2025-08):
  // square tubs at the piers of Morrison Street with low troughs under two of the shop fronts.
  const bay=29.9/5,gardens=[...[1,2,3,4].map(i=>[12.55,14.95-bay*i,1,1]),...[1.5,3.5].flatMap(i=>[-1.05,0,1.05].map(k=>[12.45,14.95-bay*i+k,.5,2]))];
  // One fan: seven narrow leaflets on a half circle, each bent twice so that its tip hangs.
  const fans=[0,1,2].map(n=>{
    const g=new T.BufferGeometry(),tips=[];
    for(let i=0;i<7;i++){
      const a=(i-3)*.42+(rnd()-.5)*.16,x=Math.sin(a),z=Math.cos(a),k=(.74+.26*Math.cos(a))*(.86+rnd()*.24),w=.046,drop=.10+rnd()*.12+n*.06;
      const at=(t,s,y)=>[x*t*k+z*w*s,y,z*t*k-x*w*s],q=[at(.04,.3,0),at(.04,-.3,0),at(.42,1,.05),at(.42,-1,.05),at(.76,.8,-drop*.45),at(.76,-.8,-drop*.45),at(1,0,-drop*1.5)];
      for(const t of [[0,2,1],[1,2,3],[2,4,3],[3,4,5],[4,6,5]])for(const j of t)tips.push(...q[j]);
    }
    g.setAttribute("position",new T.Float32BufferAttribute(tips,3));g.setAttribute("uv",new T.Float32BufferAttribute(new Array(tips.length/3*2).fill(0),2));g.computeVertexNormals();return g;
  });
  for(const l of leaves)l.side=T.DoubleSide;
  function plant(x,z,s,tub){
    const pot=tub===0?.62*s:tub===1?.55:.3;
    if(tub===0){cyl(plants,m.terra,x,pot*.45,z,.36*s,pot*.9);cyl(plants,m.terra,x,pot*.93,z,.42*s,pot*.14);cyl(plants,soil,x,pot+.005,z,.35*s,.02);}
    else{box(plants,m.terra,x,pot*.45,z,tub===1?.72:.42,pot*.9,tub===1?.72:.9);box(plants,m.terra,x,pot*.93,z,tub===1?.84:.5,pot*.14,tub===1?.84:.98);box(plants,soil,x,pot+.01,z,.62*(tub===1?1:.55),.02,tub===1?.62:.86);}
    // Thin canes of nearly one height with the fans scattered over all of it: an upright clump with a round top.
    const canes=tub===2?10:22,tall=tub===2?.5:1.6*s,e=new T.Euler(),turn=new T.Quaternion();
    for(let i=0;i<canes;i++){
      const a=i*2.4+rnd()*.8,r=Math.sqrt((i+.4)/canes)*.25*s,h=tall*(1.02-.34*(r/(.25*s))**2-rnd()*(i%3?.16:.5)),X=x+Math.sin(a)*r,Z=z+Math.cos(a)*r*(tub===2?2:1),lean=.05+rnd()*.10*h,P=v(X+Math.sin(a)*lean,pot+h,Z+Math.cos(a)*lean);
      beam(plants,bark,v(X,pot,Z),P,.013,.013,cylinder);
      const n=tub===2?5:11;
      for(let j=0;j<n;j++){
        const t=j===0?1:.10+rnd()*.88,b=a+(rnd()-.5)*(r<.12*s?6.3:3.4),o=v(X,pot,Z).lerp(P,t),L=(tub===2?.2:.30*s)*(.75+rnd()*.55),reach=L*(.25+rnd()*.55),up=L*(.55-rnd()*.6);
        const tip=o.clone().add(v(Math.sin(b)*reach,up,Math.cos(b)*reach));beam(plants,leaves[1],o,tip,.006);
        e.set(.75-rnd()*1.25,b+(rnd()-.5)*.7,(rnd()-.5)*.8,"YXZ");turn.setFromEuler(e);instance(plants,fans[Math.floor(rnd()*3)],leaves[Math.floor(rnd()*leaves.length)],tip,v(L,L,L),turn.clone());
      }
    }
  }
  for(const [x,z,r,tub] of gardens)plant(x,z,r,tub);
  // Bollards 2.5 m apart, from c046.jpg and 08.jpg: dark grey, a bronze band under the cap, one at the foot and a strip on each
  // face, with two or three slack chains along Morrison Street and round the south side.
  const bronze=m.bronze=mat("#8d6d49",.42,{metalness:.35}),post=m.post=mat("#3d4044",.42,{metalness:.1}),chain=mat("#8f8c86",.5,{metalness:.4});
  const posts=pathFromCurb.getSpacedPoints(46).slice(0,-1).map(p=>{const k=Math.hypot(p.x,p.z);return v(p.x-p.x/k*.55,0,p.z-p.z/k*.55);});
  posts.forEach((p,i)=>{
    const n=posts[(i+1)%posts.length],turn=Math.atan2(n.x-p.x,n.z-p.z),part=(k,y,w,h,d=w)=>box(furniture,k,p.x,y,p.z,w,h,d,turn);
    part(post,.54,.13,.96);part(post,.99,.145,.11);part(bronze,.89,.146,.085);part(bronze,.125,.15,.13);
    for(const [w,d] of [[.022,.136],[.136,.022]])part(bronze,.51,w,.58,d);
    if(!(p.x>11&&n.x>11||p.z>30&&n.z>30&&(p.x>3||n.x<-1)))return;
    // Links: one flat, the next on edge.
    for(const [y,slack] of p.z>30?[[.86,.07],[.62,.12],[.40,.16]]:[[.86,.10],[.52,.16]]){
      const at=t=>p.clone().lerp(n,t).setY(y-4*slack*t*(1-t)),N=40;
      for(let k=0;k<N;k++)beam(furniture,chain,at((k-.12)/N),at((k+1.12)/N),k%2?.024:.012,k%2?.012:.024);
    }
  });
  // The pair of lanterns beside the arch on Connaught Road, 5.3 m high; none stands on the south side any more.
  for(const x of [-3.95,3.95]){
    const z=-24.95;
    cyl(furniture,m.iron,x,2.45,z,.045,4.9);cyl(furniture,m.iron,x,.5,z,.085,1.0);cyl(furniture,m.iron,x,1.04,z,.105,.09);
    for(const y of [2.6,4.2])cyl(furniture,m.iron,x,y,z,.065,.07);
    cyl(furniture,m.iron,x,4.92,z,.11,.05);box(furniture,m.glow,x,5.1,z,.17,.3,.17);
    for(const a of [-1,1])for(const b of [-1,1])box(furniture,m.iron,x+a*.1,5.1,z+b*.1,.02,.32,.02);
    box(furniture,m.iron,x,5.28,z,.30,.05,.30);box(furniture,m.iron,x,5.34,z,.17,.08,.17);cyl(furniture,m.iron,x,5.43,z,.02,.1);
    point(streetLights,x,5.1,z,30,9);
  }
  for(const [x,z] of [[0,24.9],[13.6,14.6],[13.6,0],[13.6,-14.6]])point(streetLights,x,4.6,z,26,9);
  function traffic(x,z,rot,stop=false){
    const f=frame(furniture,x,z,rot);
    f.box(m.steel,0,1.39,0,.074,2.68,.074);
    if(stop){
      line(f,redSign,[0,2.54,-.042],[0,2.54,.046],.263,.263,cylinder);
      f.box(whiteLine,0,2.54,.051,.343,.067,.019);
    }else{
      f.box(m.iron,.19,2.40,0,.236,.716,.312);
      const red=mat("#b1332b",.45,{emissive:"#8d1d12",emissiveIntensity:.40});
      for(let i=0;i<3;i++){
        line(f,i===0?red:m.steel,[.19,2.61-i*.20,.145],[.19,2.61-i*.20,.180],.072,.072,cylinder);
        f.box(m.iron,.19,2.69-i*.20,.181,.199,.035,.162);
      }
    }
  }
  traffic(13.86,24.66,-.27,true);traffic(-13.77,26.31,.48,true);
  // The two lights of the crossing and the tall column at each corner (c044.jpg, 08.jpg, c008.jpg); r.finish() below draws them.
  const walk={turn:Math.PI/2,scale:1.05,up:2.45};r.signal(14.9,-21.82,0,{y:.061,height:3.15,pedestrian:walk});r.signal(14.35,-26.03,0,{y:.061,height:3.0,vehicle:false,pedestrian:walk});
  const column=mat("#7d8c92",.55,{metalness:.2});
  for(const [x,z,h,k] of [[14.1,-25.75,3.25,.07],[9.7,34.6,9.4,.10]]){cyl(furniture,column,x,h/2,z,k,h);cyl(furniture,column,x,.75,z,k*1.25,1.5);}
  r.bin(5.9,33.0,0,{y:.061,color:0xd9601f});r.finish("western_roadside");
  traffic(16.94,26.36,-.19);traffic(-13.14,27.84,.30);
  const wire=mat("#4d5154",.5,{metalness:.4});
  for(const [i,z] of [-22.0,-7.0,8.0,23.0].entries()){
    const x=16.49+(i%2)*.2,X=i%3?22.66:25.06;
    cyl(furniture,post,X,2.91,z,.064,5.98);cyl(furniture,m.grey,X,.411,z,.10,.77);
    beam(furniture,wire,v(X,5.88,z),v(x,5.51,z),.006,.006,cylinder);
    beam(furniture,wire,v(x,5.51,z),v(12.12,6.97,z),.005,.005,cylinder);
    if(i>0){
      beam(furniture,wire,v(17.51,5.48,z-15),v(17.44,5.44,z-7.5),.007,.007,cylinder);
      beam(furniture,wire,v(17.44,5.44,z-7.5),v(17.51,5.48,z),.007,.007,cylinder);
    }
  }
  const tramAt=v(20.6,0,5),heading=v(0,0,1);
  const f=frame(tram,tramAt.x,tramAt.z,Math.atan2(heading.x,heading.z));
  const enamel=mat("#376c4c",.56),creamBand=mat("#dcdbc1",.58),darkTrim=mat("#2c4438",.65),tramGlass=mat("#587177",.34,{metalness:.34});
  hk.glass("western_tram_glazing",tramGlass,.3,4.4,.74);
  f.box(m.iron,0,.319,0,1.84,.293,7.68);
  const loop=[[-.69,-4.16],[.69,-4.16],[1.06,-3.71],[1.06,3.71],[.69,4.16],[-.69,4.16],[-1.06,3.71],[-1.06,-3.71]];
  function shell(m,y,Y,size=1){
    for(let i=0;i<loop.length;i++){
      const [x,z]=loop[i],[X,Z]=loop[(i+1)%loop.length];
      face(tram,m,[f.at(x*size,y,z*size),f.at(x*size,Y,z*size),f.at(X*size,Y,Z*size),f.at(X*size,y,Z*size)]);
    }
    polygon(tram,m,loop.map(([x,z])=>{const p=f.at(x*size,0,z*size);return [p.x,p.z];}),Y);
  }
  shell(enamel,.53,1.43);shell(enamel,2.16,2.94);shell(creamBand,2.18,2.32,1.006);
  for(const [i,j] of [[1,2],[3,4],[5,6],[7,0]])for(const [y,Y] of [[1.40,2.2],[2.9,3.9]]){const [x,z]=loop[i],[X,Z]=loop[j],q=[f.at(x,y,z),f.at(x,Y,z),f.at(X,Y,Z),f.at(X,y,Z)];face(tram,enamel,q);face(tram,enamel,q.toReversed());}
  for(const s of [-1,1])for(const [y,h] of [[1.8,.8],[3.42,.96]])for(const x of [-.72,-.255,.255,.72])f.box(enamel,x,y,s*4.14,.09,h,.07);
  shell(enamel,3.86,4.12,1.025);shell(creamBand,4.12,4.29,.99);shell(creamBand,4.29,4.355,.88);
  for(const s of [-1,1]){
    for(const z of [-2.65,2.65]){
      line(f,m.iron,[s*.54-.079,.31,z],[s*.54+.079,.31,z],.279,.279,cylinder);
      line(f,m.steel,[s*.54+.078,.31,z],[s*.54+.105,.31,z],.20,.20,cylinder);
    }
    const bay=7.38/10;
    for(let i=0;i<10;i++){
      const z=-3.69+(i+.5)*bay;
      for(const [y,h] of [[1.80,.69],[3.40,.87]]){
        f.box(darkTrim,s*1.039,y===3.4?3.385:y,z,.064,h+(y===3.4?.07:.10),bay+.016);
        f.box(tramGlass,s*1.086,y,z,.025,h,bay-.107);
        f.box(creamBand,s*1.116,y-.17,z,.024,.031,bay-.063);
      }
    }
  }
  for(const s of [-1,1]){
    for(const x of [-.51,0,.51]){
      f.box(tramGlass,x,1.80,s*4.155,.47,.69,.036);
      f.box(tramGlass,x,3.42,s*4.156,.47,.74,.038);
      f.box(creamBand,x+.235,3.42,s*4.171,.063,.80,.062);
    }
    const end=frame(tram,f.at(0,0,s*4.19).x,f.at(0,0,s*4.19).z,f.a+(s===1?0:Math.PI));
    end.box(m.iron,0,.86,.029,.31,.18,.13);
    end.box(m.glow,0,.86,.095,.15,.081,.039);
  }
  line(f,m.steel,[0,4.416,-1.30],[0,5.49,1.97],.043,.043,cylinder);
  f.box(m.iron,0,4.38,-1.30,.71,.086,.76);
};
