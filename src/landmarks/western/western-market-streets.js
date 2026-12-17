// The MTR ventilation shaft in the forecourt, as photographed between 2020 and 2025: maroon
// render over a grey base, three round drums and two horizontal ducts with louvred ends.
// The plan follows OpenStreetMap way 764547825. Heights, duct diameters and the mesh boxes
// are scaled from photographs; the duct on the east side and everything on the north side
// are estimates (studio/landmarks/western.md). Built in all three details, because on the
// map it has to stand in for the grey block the base map would otherwise draw here.
window.buildWesternMarketVent=({T,map,base,group,m,mat,tile,v,box,beam,instance})=>{
  const shaft=group("western_mtr_vent_shaft",base);
  const round=map?20:48,drum=new T.CylinderGeometry(1,1,1,round),disc=new T.CircleGeometry(1,round);
  const render=mat("#733a3d",.9),paint=mat("#c9c8c2",.88),cream=mat("#d9cda9",.8),mesh=mat("#2e3230",.7,{metalness:.3});
  const slats=tile(256,256,(g,w,h)=>{
    g.fillStyle="#25282a";g.fillRect(0,0,w,h);
    for(let row=0;row<26;row++){
      const y=row*h/26;
      g.fillStyle="#b7b4aa";g.fillRect(0,y+1,w,h/26*.52);
      g.fillStyle="#74726b";g.fillRect(0,y+1+h/26*.52,w,1.4);
    }
    g.fillStyle="#8e8b83";
    for(const x of [.25,.5,.75])g.fillRect(w*x-2.5,0,5,h);
    g.fillStyle="#d9cda9";g.fillRect(0,h*.90,w,h*.10);
  });
  const louvre=mat("#ffffff",.62,{metalness:.15,map:slats});
  const foot=1.7;
  function upright(x,z,r,top){
    instance(shaft,drum,paint,v(x,foot/2,z),v(r,foot,r));
    instance(shaft,drum,render,v(x,(foot+top)/2,z),v(r,top-foot,r));
    if(map)return;
    instance(shaft,drum,render,v(x,foot-.16,z),v(r+.007,.05,r+.007));
    instance(shaft,drum,cream,v(x,top-.01,z),v(r+.035,.1,r+.035));
    instance(shaft,drum,render,v(x,top+.07,z),v(r-.1,.1,r-.1));
  }
  // A horizontal duct along Z. Each end named in `faces` gets a cream ring; `open` ends are louvred.
  function duct(x,y,r,from,to,open){
    beam(shaft,render,v(x,y,from),v(x,y,to),r,r,drum);
    for(const [z,turn,louvred] of [[Math.max(from,to),0,open.includes("south")],[Math.min(from,to),Math.PI,open.includes("north")]]){
      const out=turn?-1:1;
      instance(shaft,disc,cream,v(x,y,z+out*.012),v(r,r,1),turn);
      instance(shaft,disc,louvred?louvre:render,v(x,y,z+out*.024),v(r*.86,r*.86,1),turn);
    }
  }
  // A cantilevered intake box with mesh panels on its outer (west) face.
  function intake(x,z,deep,wide,bottom,top){
    box(shaft,render,x,(bottom+top)/2,z,deep,top-bottom,wide);
    for(const row of [0,1])for(const side of [-1,1]){
      const h=(top-bottom)/2;
      box(shaft,mesh,x-deep/2-.012,bottom+(row+.5)*h,z+side*wide/4,.03,h-.16,wide/2-.14);
    }
  }
  box(shaft,paint,.05,foot/2,31.3,6.5,foot,6.6);
  box(shaft,render,.05,(foot+7)/2,31.3,6.5,7-foot,6.6);
  box(shaft,paint,4.3,foot/2,29.4,2,foot,3.2);
  box(shaft,render,4.3,(foot+3.1)/2,29.4,2,3.1-foot,3.2);
  upright(-2.85,33.55,1.7,9);
  upright(-3.15,29.75,1.75,7.6);
  upright(3.3,33.1,2,7.4);
  duct(3.3,5.05,2.1,33.1,36,["south"]);
  duct(4.6,5,2,27.4,31.3,["south"]);
  intake(-4.95,33.55,1,2,3.8,8.5);
  intake(-5.2,29.75,1,1.7,3.4,7);
  if(map)return;
  box(shaft,render,.05,foot-.16,34.607,6.5,.05,.02);
  box(shaft,m.zinc,.1,1.55,34.63,1.4,2.1,.07);
  box(shaft,m.steel,.1,1.55,34.67,.03,2.1,.02);
  for(let i=0;i<3;i++)box(shaft,m.granite,.1,.075+i*.15,34.6+(3-i)*.15,2.3,.15,(3-i)*.3);
};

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
  const leaves=["#425a2c","#4e6e32","#637e37","#729046","#4b7337","#83964e"].map(c=>mat(c,.95));
  const bark=mat("#6a5640",.94),soil=mat("#4f4a35",.98);
  const baseWalk=mat("#d3c4ad",.97,{map:m.sidewalk.map,bumpMap:m.sidewalk.bumpMap,bumpScale:.016});
  const pavingTile=tile(512,512,(g,w,h)=>{
    const r=random(7555),palette=["#9b8c79","#a1927e","#aa9985","#a68e7a","#b09c85","#9d907d","#a89886"];
    g.fillStyle="#7f7668";g.fillRect(0,0,w,h);
    for(let i=0;i<16;i++)for(let j=-1;j<8;j++){
      g.fillStyle=palette[Math.floor(r()*palette.length)];
      g.fillRect((j+(i%2)*.5)*64+1,32*i+1,62,30);
    }
    for(let i=0;i<7000;i++){
      g.fillStyle=i%2?"#65594430":"#cdbca64c";g.fillRect(r()*w,r()*h,.6+r()*1.3,1+r()*2);
    }
  });
  const brickWalk=mat("#f0e7dc",.96,{map:pavingTile,bumpMap:pavingTile,bumpScale:.020});
  const rail=mat("#a3aaa6",.49,{metalness:.52}),groove=mat("#4b4b43",.92);
  const matchRoad=mat("#85847b",.97,{map:m.asphalt.map,bumpMap:m.asphalt.bumpMap,bumpScale:.018});
  const redSign=mat("#b64035",.73),whiteLine=mat("#ded6be",.87);
  const bridgeCover=mat("#6f9396",.70,{metalness:.09});
  const pathFrom=points=>new T.CatmullRomCurve3(points.map(([x,z])=>v(x,0,z)),false,"centripetal");
  const local=(x,z)=>{
    const a=.266;
    return [Math.cos(a)*(x+.17)+Math.sin(a)*(z-.50),-Math.sin(a)*(x+.17)+Math.cos(a)*(z-.50)];
  };
  const tracks=[
    [[-50,-48],[-34,-43.8],[-18,-39.5],[-2,-35.1],[9.5,-31.3],[16.2,-27.4],[20.1,-21.5],[19.9,-13],[16.9,-4],[14.1,6],[11.3,16],[9.5,26],[9.0,34.7],[13.0,40.6],[22.9,44.7],[44.0,50.5],[54.9,53.5]],
    [[58,-20.0],[46,-23.5],[36,-25.6],[29.4,-23.8],[25.5,-18.4],[23.4,-11],[20.5,-1.0],[17.6,9],[14.8,19],[12.9,27],[13.3,33.5],[17.0,38.1],[27,42.0],[41,45.6],[55,49.6]]
  ].map(points=>pathFrom(points.map(([x,z])=>local(x,z))));
  const fullRoad=pathFrom([[-63,-51],[-33,-43],[-7,-36],[8,-32],[17.25,-26],[22.4,-18],
    [20.9,-8],[17.8,4],[13.9,18],[11.3,29],[12.0,35.6],[18.0,41.0],[37,46.2],[62,53.2]].map(([x,z])=>local(x,z)));
  const sideRoad=pathFrom([[62,-18.8],[47,-23.4],[37,-26.1],[29.8,-23.9],[24.7,-19.1],[21.5,-10.8]].map(([x,z])=>local(x,z)));
  const westRoad=pathFrom([[-56,17],[-39,16.3],[-29,16.7],[-22,20],[-20,26],[-17,31],[-10,34.3],[3,35.7],[14,39.8]]);
  const extension=atlas?null:group("studio_only_road_extension",streets);
  function ribbon(p,curve,width,y,start=.13,end=.11){
    const n=128,xyz=[],uv=[],alpha=[];
    const across=[-.50,-.41,-.285,0,.285,.41,.50],fall=[0,.62,1,1,1,.62,0];
    function sample(i,j){
      const t=i/n,dir=curve.getTangent(t),a=curve.getPoint(t);
      a.x+=dir.z*width*across[j];a.z-=dir.x*width*across[j];
      xyz.push(a.x,y,a.z);uv.push(a.x*.21,a.z*.21);
      const A=Math.min(1,t/start,(1-t)/end);
      alpha.push(1,1,1,Math.max(0,fall[j]*A));
    }
    for(let i=0;i<n;i++)for(let j=0;j<across.length-1;j++){
      sample(i,j);sample(i,j+1);sample(i+1,j+1);
      sample(i,j);sample(i+1,j+1);sample(i+1,j);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setAttribute("color",new T.Float32BufferAttribute(alpha,4));
    g.computeVertexNormals();
    const material=matchRoad.clone();material.transparent=true;material.vertexColors=true;material.depthWrite=false;
    material.side=T.DoubleSide;
    const o=new T.Mesh(g,material);o.receiveShadow=true;o.renderOrder=2;o.name="studio_only_road_extension";p.add(o);
  }
  if(!atlas){
    ribbon(extension,fullRoad,16.0,-.053,.27,.21);
    ribbon(extension,sideRoad,14.1,-.052,.30,.079);
    ribbon(extension,westRoad,8.87,-.051,.38,.106);
  }
  function trackPoint(curve,t,offset,height){
    const a=curve.getPoint(t),d=curve.getTangent(t);
    a.x+=offset*d.z;a.z-=offset*d.x;a.y=height;
    return a;
  }
  function taperedTracks(curve){
    const N=144;
    function strip(offset,width,y,material,dash){
      const pos=[],uv=[],color=[];
      function vertex(i,s){
        const p=trackPoint(curve,i/N,offset+s*width*.5,y);
        const alpha=Math.min(1,(i-5)/31,(N-5-i)/24);
        pos.push(p.x,p.y,p.z);uv.push(p.x*.5,p.z*.5);color.push(1,1,1,Math.max(0,alpha));
      }
      for(let i=5;i<N-5;i++){
        if(dash&&i%5>=2)continue;
        vertex(i,-1);vertex(i+1,-1);vertex(i+1,1);
        vertex(i,-1);vertex(i+1,1);vertex(i,1);
      }
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
      g.setAttribute("color",new T.Float32BufferAttribute(color,4));g.computeVertexNormals();
      const c=material.clone();c.transparent=true;c.depthWrite=false;c.vertexColors=true;c.side=T.DoubleSide;
      const o=new T.Mesh(g,c);o.renderOrder=3;o.receiveShadow=true;o.name="studio_only_road_extension";road.add(o);
    }
    for(const s of [-.5335,.5335]){
      strip(s,.133,-.038,groove,false);
      strip(s+.018,.047,-.014,rail,false);
    }
    strip(2.18,.083,-.022,whiteLine,true);
  }
  for(const curve of tracks)taperedTracks(curve);
  const curbRaw=[[-20.2,20.0],[-20.9,23.4],[-20.4,27.0],[-19.0,30.2],[-16.4,33.3],[-10.1,36.1],
    [-3.4,37.7],[.55,38.3],[3.45,37.4],[5.30,34.4],[6.1,30.7],[7.5,26.3],[9.7,19.9],[11.6,13],
    [13.8,5.1],[16.4,-4.2],[18.2,-12.8],[18.7,-18.8],[17.1,-21.7],[12.6,-24.0],[3.45,-26.8],
    [-5.4,-29.3],[-9.6,-29.6],[-11.7,-26.8],[-15.7,-15],[-17.9,-3.3],[-20.0,8.4],[-20.2,20]];
  const pathFromCurb=buildKurb();
  const curbOutline=Array.from({length:110},(_,i)=>{
    const a=pathFromCurb.getPoint(i/110);return [a.x,a.z];
  });
  function buildKurb(){
    const p=new T.CatmullRomCurve3(curbRaw.slice(0,-1).map(([x,z])=>v(...toVec(local(x,z)))),true,"centripetal");
    return p;
  }
  function toVec([x,z]){return [x,0,z];}
  function kerbstone(a,b,i){
    beam(paving,i%4===1?m.buff:m.granite,v(a[0],.030,a[1]),v(b[0],.030,b[1]),.144,.21);
  }
  polygon(paving,brickWalk,curbOutline,.061);
  for(let j=0;j<curbOutline.length;j++)kerbstone(curbOutline[j],curbOutline[(j+1)%curbOutline.length],j);
  const frontStone=[[-12.91,24.31],[12.91,24.31],[12.53,26.81],[9.31,29.10],[-9.75,29.12],[-12.90,26.75]];
  polygon(paving,baseWalk,frontStone,.066);
  for(const [x,z,w,h] of [[-12.3,28.3,1.1,.83],[11.65,27.64,1.26,.74],[14.45,-22.2,1.21,.74]]){
    box(paving,m.paint,x,.070,z,w,.022,h);
    for(let i=0;i<14;i++)cyl(paving,m.buff,x+(i%7-3)*w/8,.086,z+(i>6?.19:-.19),.031,.017);
  }
  const footX=-16.37,footFrame=frame(bridge,footX,-18.44);
  const foot=footFrame.box;
  foot(m.granite,0,4.968,-16.22,3.74,.37,32.30);
  foot(bridgeCover,0,7.83,-16.22,3.87,.19,32.30);
  for(const x of [-1.73,1.73]){
    foot(m.red,x,5.33,-16.22,.17,.19,32.21);
    foot(bridgeCover,x,7.47,-16.22,.23,.31,32.19);
    for(let i=0;i<53;i++){
      const z=-.20-i*.614;
      foot(m.iron,x,6.07,z,.034,1.18,.039);
      if(i%6===0)foot(m.zinc,x,6.54,z,.115,2.30,.124);
    }
  }
  for(const z of [-3.18,-13.5,-24.8,-30.0])foot(m.grey,0,2.45,z,.87,4.94,.86);
  for(let i=0;i<27;i++){
    const z=5.51-i*.202,y=.24+i*.174;
    foot(m.granite,0,y,z,3.26,.183,.233);
    for(const x of [-1.51,1.51])foot(m.iron,x,y+.563,z,.031,1.06,.032);
  }
  for(const x of [-1.53,1.53])line(footFrame,m.red,[x,1.17,5.61],[x,5.80,.082],.078,.10);
  const gardens=[[4.65,24.76,.75],[-4.85,24.95,.68],[-11.80,27.37,.58],[10.56,27.86,.58],
    [13.64,13.12,.54],[13.39,6.05,.51],[13.22,-3.78,.41],[13.43,-12.64,.41],[-7.44,30.99,.53],
    [-4.3,-25.25,.42],[4.3,-25.25,.42]];
  function plant(x,z,s){
    cyl(plants,m.terra,x,.27*s,z,.42*s,.53*s);
    cyl(plants,soil,x,.552*s,z,.374*s,.061*s);
    const a=v(x,.52*s,z),b=v(x+(.11*rnd()-.035)*s,2.34*s,z-.04);
    beam(plants,bark,a,b,.057*s,.057*s,cylinder);
    for(let k=0;k<16;k++){
      const t=k*tau/16+rnd()*.36,h=s*(1.92+rnd()*.89),r=(.20+.52*rnd())*s;
      const X=x+Math.sin(t)*r,Z=z+Math.cos(t)*r;
      beam(plants,bark,b.clone().lerp(a,.45),v(X,h-.19*s,Z),.022*s,.022*s,cylinder);
      for(let j=0;j<13;j++){
        const ang=rnd()*tau,k=rnd()*.37*s,Q=.065*s+rnd()*.15*s;
        instance(plants,roundLeaf,leaves[Math.floor(rnd()*leaves.length)],v(X+Math.sin(ang)*k,h+rnd()*.44*s,Z+Math.cos(ang)*k),v(Q*1.08,Q*.76,Q),ang);
      }
    }
  }
  for(const [x,z,r] of gardens)plant(x,z,r*1.43);
  for(const [x,z] of [[-9.2,27.06],[-7.8,27.07],[-6.40,27.07],[-5.03,27.08],[5.30,27.15],[6.72,27.13],[8.10,27.09],
    [14.6,18],[14.47,15.9],[14.10,12.6],[13.85,9.3],[13.91,5.9],[14.15,2.4],[14.26,-1.7],[14.3,-5.1],[14.5,-8.6]]){
    cyl(furniture,m.iron,x,.466,z,.052,.83);
    cyl(furniture,m.brass,x,.831,z,.061,.055);cyl(furniture,m.iron,x,.116,z,.089,.115);
  }
  for(const [x,z] of [[-3.88,24.66],[3.88,24.65],[13.72,19.0],[13.59,-8.9],[-12.9,-25.1],[-3.88,-24.66],[3.88,-24.66]]){
    cyl(furniture,m.iron,x,1.66,z,.055,3.21);cyl(furniture,m.iron,x,.28,z,.105,.45);
    box(furniture,m.iron,x,3.07,z,.24,.12,.25);box(furniture,m.glow,x,3.20,z,.16,.235,.164);
    box(furniture,m.iron,x,3.34,z,.24,.083,.24);
    point(streetLights,x,3.20,z,24,7.6);
  }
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
  traffic(16.94,26.36,-.19);traffic(-13.14,27.84,.30);
  for(const [i,z] of [-22.0,-7.0,8.0,23.0].entries()){
    const x=16.49+(i%2)*.2,X=22.66+(i===3?2.40:0);
    cyl(furniture,m.iron,X,2.91,z,.064,5.98);cyl(furniture,m.grey,X,.411,z,.10,.77);
    beam(furniture,m.steel,v(X,5.88,z),v(x,5.51,z),.020,.022,cylinder);
    beam(furniture,m.steel,v(x,5.51,z),v(12.12,6.97,z),.016,.018,cylinder);
    if(i>0){
      beam(furniture,m.steel,v(17.51,5.48,z-15),v(17.44,5.44,z-7.5),.021,.021,cylinder);
      beam(furniture,m.steel,v(17.44,5.44,z-7.5),v(17.51,5.48,z),.020,.021,cylinder);
    }
  }
  const tramCurve=tracks[1],tramAt=tramCurve.getPoint(.595),heading=tramCurve.getTangent(.595);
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
        f.box(darkTrim,s*1.039,y,z,.064,h+.10,bay+.016);
        f.box(tramGlass,s*1.078,y,z,.025,h,bay-.107);
        f.box(creamBand,s*1.092,y-.17,z,.024,.031,bay-.063);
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
    label(end,0,2.604,0,1.19,.259,"西港城",{bg:"#efdd9a",color:"#241f1c",font:"600 47px sans-serif"});
    label(end,0,1.16,0,.46,.29,"88",{color:"#ead8ad",font:"700 62px sans-serif"});
    end.box(m.iron,0,.86,.029,.31,.18,.13);
    end.box(m.glow,0,.86,.095,.15,.081,.039);
  }
  line(f,m.steel,[0,4.416,-1.30],[0,5.49,1.97],.043,.043,cylinder);
  f.box(m.iron,0,4.38,-1.30,.71,.086,.76);
  for(const s of [-1,1]){
    const p=f.at(s*1.084,0,0),side=frame(tram,p.x,p.z,f.a+s*Math.PI/2);
    label(side,0,2.55,.007,3.50,.275,"HONG KONG TRAMWAYS",{color:"#eee0b7",font:"700 37px Georgia, serif"});
  }
};
