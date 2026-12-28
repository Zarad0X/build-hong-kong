// One site, oriented east (+X) and south (+Z) about the Cultural Centre.
// Coordinates reduced from © OpenStreetMap contributors, the LCSD plan and
// LandsD imagery. The apron is datum 0. Water in the pier frame is 2.48 m lower.
window.tstSite={
  id:"tst",name:"尖沙咀海濱",credit:"天星碼頭　·　鐘樓　·　文化中心　·　太空館　·　藝術館　·　半島酒店　·　1881　·　星光大道　·　麗晶酒店　·　K11 MUSEA　·　瑰麗酒店",
  coordinates:[114.170219,22.293742],height:273,breadth:896,azimuth:-.27,
  members:["ferry","clock","cultural","space","peninsula","heritage","hkmoa","avenue","regent","k11","rosewood"],
  // The street layer on the map borrows the pier's traffic and setting (buildTstGround).
  groundUses:["ferry"],
  // The single-model viewer: study lighting over the whole waterfront, and how members are linked.
  viewerLight:{study:true,reach:342,near:1,far:670,keyPosition:[-176,175,145],lightScale:[.62,1.17,.59],exposure:1.04},
  memberLabels:{clock:"鐘樓",cultural:"文化中心",space:"太空館",ferry:"天星碼頭",heritage:"1881",hkmoa:"藝術館",peninsula:"半島酒店",regent:"麗晶酒店",avenue:"星光大道",rosewood:"瑰麗酒店",k11:"K11 MUSEA"},
  linkLabel:"尖沙咀海濱 ↗",linkView:"harbour",
  sources:[["場地平面","https://www.hkculturalcentre.gov.hk/en/hkcc/common/images/Maps/HKCC%20Site%20Map_202212.pdf"],
    ["藝術館外牆","https://www.devb.gov.hk/en/home/my_blog/index_id_373.html"],
    ["© OpenStreetMap 貢獻者","https://www.openstreetmap.org/copyright"]],
  views:[["harbour","海濱全景"],["dockside","東段全景"],["stars","星光大道"],["regent","麗晶酒店"],["k11","K11 MUSEA"],["rosewood","瑰麗酒店"],["garden","梳士巴利花園"],["west","西段全景"],["pier","天星碼頭"],["terminus","巴士總站"],["bus","候車月台"],["pools","鐘樓水池"],["deck","觀景台"],
    ["quay","九龍公眾碼頭"],["walk","海濱長廊"],["gallery","有蓋通道"],["museum","太空館"],["art","藝術館海旁"],["entry","藝術館入口"],["salisbury","梳士巴利道"],["hotel","半島車庭"],["heritage","1881 古蹟群"],["plan","俯瞰街區"],["night","維港夜色"]]
};

window.buildTstGround=function(atlas){
  const T=window.THREE,root=new T.Group(),v=(x,y,z)=>new T.Vector3(x,y,z);
  root.name="tst_common_ground";
  const hk=window.makeHKFinishes(root,atlas?"mapExterior":"district");
  const rand=hk.rng(184574181),pi=Math.PI,up=v(0,1,0),temp=new T.Object3D(),batches=new Map();
  const cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,10);
  const stone=(color,roughness=.85,extra={})=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide,...extra});
  const granite=stone("#a49d8c"),kerb=stone("#d7d3c4"),band=stone("#756d62"),paving=stone("#c9beaa");
  const road=stone("#4f5558"),paint=stone("#ece3ce"),ochre=stone("#d9ae44");
  const zinc=stone("#a4afb3",.46,{metalness:.38}),iron=stone("#3f5157",.48),timber=stone("#936443"),black=stone("#243136");
  const sand=stone("#e3d0bb"),rose=stone("#cb9f8d"),white=stone("#ece8d9"),glass=stone("#456975",.31);
  const panes=stone("#91b6bd",.29,{transparent:true,opacity:.43,depthWrite:false});
  const wall=stone("#797873"),grass=stone("#637849"),rubber=stone("#303638");
  const lamp=stone("#fff3ce",.32,{emissive:0xffca82,emissiveIntensity:.25});
  hk.glass("east",glass,.45,36,1.5);hk.glass("cover",panes,.28,12,1.3);
  for(const m of [zinc,iron])hk.satin(m,.44);
  for(const [m,w,h,k] of [[paving,.84,.42,1],[granite,.67,.34,2],[kerb,1.22,.37,2],[rose,.27,.139,2],[wall,2.3,.8,1],[sand,1.3,.64,2]])hk.masonry(m,w,h,k);
  function put(g,m,pos,size,rot=0){
    const key=g.id+"."+m.id;
    if(!batches.has(key))batches.set(key,{g,m,poses:[]});
    temp.position.copy(pos);temp.scale.copy(size);
    if(typeof rot==="number")temp.rotation.set(0,rot,0);else temp.quaternion.copy(rot);
    temp.updateMatrix();batches.get(key).poses.push(temp.matrix.clone());
  }
  function box(m,x,y,z,w,h,d,a=0){put(cube,m,v(x,y,z),v(w,h,d),a)}
  function line(m,a,b,r,d){
    const dir=b.clone().sub(a),len=dir.length();
    if(len<.001)return;
    put(d?cube:tube,m,a.clone().lerp(b,.5),v(r,len,d||r),new T.Quaternion().setFromUnitVectors(up,dir.normalize()));
  }
  function path(m,ps,y,w,h){
    for(let i=1;i<ps.length;i++){
      const [x,z]=ps[i-1],[a,b]=ps[i];
      box(m,(x+a)/2,y,(z+b)/2,Math.hypot(a-x,b-z)+.016,h,w,-Math.atan2(b-z,a-x));
    }
  }
  function slab(m,points,bottom,top,side=m){
    const a=points.map(([x,z])=>new T.Vector2(x,z)),n=a.length;
    const ix=T.ShapeUtils.triangulateShape(a,[]).flat(),coords=[];
    for(const y of [top,bottom])for(const [x,z] of points)coords.push(x,y,z);
    for(let i=0;i<ix.length;i+=3)[ix[i],ix[i+2]]=[ix[i+2],ix[i]];
    const count=ix.length;
    for(let i=0;i<n;i++){
      const b=(i+1)%n;
      ix.push(i,b,b+n,b+n,i+n,i);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(coords,3));g.setIndex(ix);
    const geo=g.toNonIndexed();g.dispose();geo.computeVertexNormals();
    geo.addGroup(0,count,0);geo.addGroup(count,ix.length-count,1);
    const obj=new T.Mesh(geo,[m,side]);root.add(obj);return obj;
  }
  const deckEdge=[[-79.6,29.7],[-77.9,35.3],[-73.8,43.6],[-69.4,51.1],[-64.1,57.2],[-57.8,63.7],[-49.7,69.5],[-41,73.6],[-35.2,75.6],[-29.4,76.8],[-20.5,78],[25.1,74.9],[60.5,72]];
  const land=[[-196,-47],[-192,-119],[-100,-141],[-96,-233],[16,-248],[57,-199],[107,-211],[224,-221],[230,-137],[346,-142],[446,-164],[562,-211],[646,-242],[645,-212],[622,-148],[617,-147],[618,-136],[608,-106],[599,-87],[590,-75],[529,-2],[459.63,3.52],
    [455.6,50.86],[329.98,60.59],[324.81,-4.73],[309.7,-3.78],[310.1,2.16],[272.89,45.46],[264.5,55.2],[190.5,61.2],[190.4,62.5],[163.8,64.5],[163.3,63.5],[81.6,70.2],[72,80.9],[61.4,81.54],
    ...deckEdge.slice().reverse(),[-82,30.4],[-89.6,27.9],[-100.1,25.2],[-108,21.8],[-118,32],[-130,35.7],[-145,13],[-169,-15],[-185,-31]];
  slab(paving,land,-2.76,-.049,wall);
  // The elevated promenade forms the canopy of the lower public landing.
  const outer=[[-88.3,32.8],[-74.2,83],[-70.6,87.5],[-67.2,89.7],[-60.8,91.6],[61.3,81.5]];
  const pier=[...deckEdge,...outer.slice().reverse()];
  slab(granite,pier,-1.73,-1.22,wall);
  slab(paving,pier,3.47,3.96,kerb);
  path(iron,outer,3.52,.18,.12);path(kerb,outer,3.94,.32,.21);
  path(granite,deckEdge,3.91,.32,.22);
  path(wall,deckEdge,-.66,.23,1.41);
  function rail(ps,y,coastal=false){
    for(let j=1;j<ps.length;j++){
      const [x,z]=ps[j-1],[a,b]=ps[j],w=Math.hypot(a-x,b-z),n=Math.ceil(w/1.89);
      const q=(u,h)=>v(x+u*(a-x),y+h,z+u*(b-z));
      for(let i=0;i<n;i++){
        const t=i/n;
        line(zinc,q(t,.01),q(t,1.13),.047);
        line(iron,q(t,.006),q(t,.1),.089);
        if(!atlas&&coastal)for(let l=1;l<9;l++)line(zinc,q(t+l/(9*n),.18),q(t+l/(9*n),.92),.013);
      }
      for(const h of [.18,.46,.71,.93,1.13])line(zinc,q(0,h),q(1,h),h>1?.047:.024);
    }
  }
  rail(outer,4.02,true);rail(deckEdge,3.96);
  rail([[-108,21.8],[-100,25.2],[-89.6,27.9],[-88.3,32.8]],0,true);
  const east=[[61.3,81.5],[72,80.9],[81.6,70.2],[163.3,63.5],[163.8,64.5],[190.4,62.5],[190.5,61.2],[264.5,55.2]];
  rail(east,.03,true);path(kerb,east,.002,.67,.125);
  path(granite,[[63,71],[82,65],[166,58],[191,56],[258,50]],-.005,1.26,.108);
  for(const offset of [1.48,4.6,7.7,10.8]){
    const p=east.slice(2).map(([x,z])=>[x,z-offset]);
    path(band,p,-.018,.095,.082);
  }
  for(let i=0;i<32;i++){
    const x=83+i*5.59,z=69.64-(x-83)*.082;
    box(band,x,-.004,z-4.78,.089,.104,8.83,.081);
    if(i%2===0){
      box(iron,x,.035,z-.28,.6,.062,.33,.08);
      for(let j=0;j<8;j++)box(zinc,x-.24+j*.068,.072,z-.28,.027,.018,.27,.08);
    }
  }
  for(let i=0;i<16;i++){
    const x=-60+i*7.64,z=91.1-(x+60)*.082;
    for(const dz of [-1.4,-8.27]){
      box(kerb,x,1.07,z+dz,.48,4.85,.6,.08);
      box(granite,x,-.98,z+dz,.64,.52,.71,.08);
      box(white,x,3.16,z+dz,.93,.54,.72,.08);
    }
    box(white,x,3.27,z-4.79,.38,.4,9.31,.082);
    box(lamp,x,3.032,z-4.9,.166,.054,2.59,.08);
    for(const s of [-1,1]){
      box(rubber,x+s*1.65,-2.02,z+.47,.38,2.62,.47,.08);
      box(ochre,x+s*1.65,-.89,z+.473,.39,.15,.48,.08);
    }
    if(i%2===0)box(black,x,3.33,z+.47,2.55,.62,.09,.08);
    if(!atlas&&i%2===0)hk.lettering(root,"九龍公眾碼頭    "+(1+i/2),2.28,.38,x,3.33,z+.54,.08,"#fff5dc","Arial");
    box(ochre,x,-1.195,z+.01,7.62,.046,.19,.082);
    if(i%3===0)for(const off of [0,1]){
      const q=v(x+off*1.41,-1.18,z-.63);
      line(iron,q,q.clone().setY(-.78),.14);line(iron,q.clone().setY(-.79),q.clone().setY(-.74),.214);
    }
  }
  for(let i=0;i<8;i++){
    const x=-87.1+i*1.78,z=34.86+i*6.31;
    box(kerb,x,1.08,z,.57,4.86,.52,.26);
    box(rubber,x-1.09,-2,z,.41,2.52,.44,.26);
    if(i>3)box(kerb,x+6,1.08,z,.57,4.86,.52,.26);
  }
  function stair(x,z,a,w,n,rise,base=0){
    const run=n*.345,at=(d,h,off)=>v(x+Math.cos(a)*d+Math.sin(a)*off,h+base,z-Math.sin(a)*d+Math.cos(a)*off);
    for(let i=0;i<n;i++){
      const h=rise*(i+1)/n,q=at((i+.5)*.345,h/2,0),t=at(i*.345+.036,h+.007,0);
      box(granite,q.x,q.y,q.z,.349,h,w,a);box(kerb,t.x,t.y,t.z,.069,.015,w,a);
    }
    for(const s of [-1,0,1]){
      const d=s*(w*.5-.106);
      line(zinc,at(0,.93,d),at(run,.93+rise,d),.047);
      for(let i=0;i<=n;i+=3)line(iron,at(i*.345,rise*i/n,d),at(i*.345,rise*i/n+.93,d),.027);
    }
  }
  stair(70.2,76.1,Math.PI+.081,5.3,26,3.96);
  stair(-81.32,22.61,-1.834,3.7,26,3.96);
  // Public passage. Strips and granite borders follow the footprint of the arcade.
  const avenue=[[-174,-52],[-147,-20],[-120,10],[-96,10],[-84,15],[-72,25],[-43,51],[-24,66],[-8,69],[25,69.9],[60,67.1],[73,64],[80,60]];
  path(granite,avenue,-.014,4.75,.078);
  for(const s of [-1,1])path(band,avenue.map(([x,z])=>[x,z+s*1.88]),.031,.108,.019);
  const north=[[-190,-56],[-163,-64],[-82,-75],[-57,-82],[217,-103],[231,-96],[244,-77]];
  path(road,north,-.005,13.1,.115);
  for(const dz of [5.72,5.94,-5.72,-5.94])path(ochre,north.map(([x,z])=>[x,z+dz]),.061,.097,.025);
  for(let x=-166;x<208;x+=6.48){
    const z=x<-163?-56-.296*(x+190):x<-82?-64-.136*(x+163):-82-.077*(x+57);
    box(paint,x,.061,z,3.22,.025,.132,.077);
    if(x>179&&x<=185.48)for(let i=0;i<7;i++)box(ochre,192+i*.93,.071,-101,.48,.033,11.52,.077);
  }
  const ring=(x,z,w,d)=>Array.from({length:24},(_,i)=>[x+w*Math.cos(i*pi/12),z+d*Math.sin(i*pi/12)]);
  const spray=hk.spray(311,28),ball=new T.IcosahedronGeometry(1,0);
  const greens=["#405e39","#648339","#4b7335","#778942","#385d41"].map(c=>stone(c,.96));
  const tips=greens.map(m=>stone(m.color.clone().multiplyScalar(1.37),.94,{vertexColors:true}));
  function tree(x,z,h){
    if(!atlas)hk.contact(root,x,.06,z,h*1.1,h,.65);
    const a=v(x,0,z),b=v(x+.18,h*.65,z-.16);
    line(timber,a,b,h*.027);
    for(let i=0;i<11;i++){
      const angle=2.4*i,r=h*(.102+rand()*.204),q=v(x+Math.cos(angle)*r,h*(.65+rand()*.34),z+Math.sin(angle)*r);
      line(timber,b.clone().multiplyScalar(1).setY(h*.44),q,.067);
      const m=(i+Math.floor(x*x))%5;
      put(ball,greens[m],q,v(h*.234,h*.192,h*.212),angle);
      put(spray,tips[m],q.clone().add(v(0,h*.088,0)),v(h*.282,h*.248,h*.274),angle);
    }
  }
  function garden(outline,trees){
    slab(kerb,outline,-.084,.26);
    const mid=outline.reduce((a,[x,z])=>a.add(v(x,0,z)),v(0,0,0)).divideScalar(outline.length);
    slab(grass,outline.map(([x,z])=>[.934*x+.066*mid.x,.934*z+.066*mid.z]),.262,.284);
    for(const [x,z,h] of trees)tree(x,z,h);
    for(let j=0;j<outline.length;j++){
      const [x,z]=outline[j],[a,b]=outline[(j+1)%outline.length],n=Math.floor(Math.hypot(x-a,z-b)/.62);
      for(let i=0;i<n;i++){
        const p=v(x+(a-x)*i/n,.49,z+(b-z)*i/n).lerp(mid,.132);
        const s=.32+rand()*.32;
        put(ball,greens[i%5],p,v(.61,s,.56),i);
        if(!atlas||i%2===0)put(spray,tips[i%5],p.clone().setY(.65),v(.69,s+.22,.69),i);
      }
    }
  }
  garden([[-67,30],[-64,41],[-58,51],[-54,55],[-47,48]],[]);
  garden([[-48,60],[-40,65],[-29,69],[-22,70],[-42,53]],[]);
  garden([[-99,-49],[-91,-22],[-84,-6],[-80,-16],[-78,-58]],[[-89,-27,8],[-84,-39,9],[-84,-50,7]]);
  garden([[-82,-5],[-73,-12],[-59,-8],[-65,0],[-76,6]],[[-72,-5,7],[-77,-1,6]]);
  garden([[104,-76],[130,-85],[143,-83],[128,-72],[117,-61]],[ [117,-73,8],[123,-74,6],[130,-79,7]]);
  for(const [x,z] of [[-59,-65],[-50,-65],[-42,-67],[-32,-68],[-20,-68],[-13,-70],[46,-80],[55,-80],[69,-83],[84,-84],[97,-85],[213,-83],[219,-74],[224,-63],[224,-51],[224,-37],[93,28],[93,42],[102,53],[81,43],[77,31]])garden(ring(x,z,2.78,2.41),[[x,z,6+rand()*3]]);
  for(const [x,z] of [[100,14],[110,44],[89,49],[81,13],[114,-56],[229,-29],[233,-22],[251,4],[255,15],[252,38],[230,51]]){
    garden(ring(x,z,2.18,2.13),[[x,z,4.2+rand()*2.2]]);
  }
  const seat=(x,y,z,a=0)=>{
    for(const s of [-1,1])box(iron,x+s*Math.cos(a)*1.09,y+.245,z-s*Math.sin(a)*1.09,.13,.49,.62,a);
    for(let i=-2;i<=2;i++)box(timber,x+i*.135*Math.sin(a),y+.515,z+i*.135*Math.cos(a),2.74,.072,.116,a);
    for(const h of [.71,.87])box(timber,x-.29*Math.sin(a),y+h,z-.29*Math.cos(a),2.74,.127,.061,a);
    for(const s of [-1,1])box(iron,x+s*1.08*Math.cos(a)-.29*Math.sin(a),y+.627,z-s*1.08*Math.sin(a)-.29*Math.cos(a),.084,.57,.088,a);
  };
  function beacon(x,y,z,a){
    const foot=v(x,y,z),high=v(x,y+4.66,z);
    line(iron,foot,high,.061);line(zinc,foot,foot.clone().setY(y+.48),.123);
    for(const s of [-1,1]){
      const end=high.clone().add(v(.745*s*Math.cos(a),.11,.745*s*Math.sin(a)));
      line(iron,high.clone().setY(y+4.21),end,.047);
      line(zinc,end,end.clone().setY(y+4.86),.22);
      line(lamp,end.clone().setY(y+4.67),end,.18);
    }
  }
  for(let i=0;i<11;i++){
    const x=-60+11.27*i,z=91.5-(x+60)*.083;
    seat(x,3.96,z-5.46,.083);hk.contact(root,x,3.971,z-5.46,5.4,2.96,.72);
    if(i%2===0)beacon(x+2.3,3.96,z-3.77,.083);
    for(const d of [-3.15,3.15])box(band,x+d,3.974,z-4.73,.043,.033,8.65,.083);
  }
  for(let x=86;x<252;x+=12.54){
    const z=69.72-(x-82)*.082;
    hk.contact(root,x,.013,z-7.64,4.88,2.7,.78);seat(x,0,z-7.64,.083);beacon(x+3.6,0,z-7.11,.083);
    box(iron,x-2.12,.48,z-7.77,.59,1.05,.59);
    box(zinc,x-2.12,1.023,z-7.77,.62,.078,.62);
  }
  for(const [x,z] of [[-102,14],[-87,16],[-78,20],[83,23],[77,53],[108,-13],[115,-49],[154,-21],[184,-22],[221,-29]])beacon(x,0,z,0);
  // Keep pedestrian groups clear of the stair openings and tactile route.
  const clothes=[iron,timber,ochre,white,glass,rose,stone("#344259"),stone("#9b5146")];
  const skin=stone("#c99672"),hair=stone("#302824"),float=stone("#ce4b24");
  const head=new T.IcosahedronGeometry(1,1),hoop=new T.TorusGeometry(.304,.073,8,24);
  function walker(x,y,z,a,pose){
    const h=.9+rand()*.15,shirt=clothes[Math.floor(rand()*clothes.length)];
    const at=(u,t,d)=>v(x+h*(u*Math.cos(a)+d*Math.sin(a)),y+t*h,z+h*(d*Math.cos(a)-u*Math.sin(a)));
    const stride=pose===0?.24:0;
    for(const side of [-1,1]){
      const knee=at(side*.101,.49,.067+stride*.48*side),ankle=at(side*.129,.092,stride*side);
      line(iron,at(side*.091,.884,0),knee,.086);
      line(iron,knee,ankle,.069);
      put(head,black,at(side*.129,.064,stride*side+.068),v(.084,.074,.155),a);
      const elbow=at(side*.227,1.126,-stride*.71*side);
      line(shirt,at(side*.172,1.364,0),elbow,.072);
      line(skin,elbow,at(side*.182,pose===2?1.398:.904,pose===2?.297:.106-stride*side),.051);
    }
    put(head,shirt,at(0,1.142,0),v(.239,.381,.164).multiplyScalar(h),a);
    put(head,skin,at(0,1.548,.023),v(.129,.169,.138).multiplyScalar(h),a);
    put(head,hair,at(0,1.635,-.009),v(.139,.103,.148).multiplyScalar(h),a);
    if(pose===2)put(cube,black,at(.01,1.43,.29),v(.246,.139,.093),a);
    if(pose===0)put(head,timber,at(0,1.127,-.136),v(.162,.246,.11),a);
    if(!atlas)hk.contact(root,x,y+.014,z,1.29,1.17,.81);
  }
  for(let i=0;i<11;i++){
    const x=-56.1+i*10.32,z=91.11-(x+60)*.083;
    for(const d of [-.6,.6])box(zinc,x+d,4.016,z-1.15,.09,.08,1.89,.083);
    if(i%3===0){
      box(iron,x,4.62,z-.39,.087,1.32,.071);
      put(hoop,float,v(x,4.85,z-.533),v(1,1,1),.083);
      for(let j=0;j<4;j++)box(white,x+Math.cos(j*pi/2)*.307,4.85+Math.sin(j*pi/2)*.307,z-.528,.14,.142,.158);
    }
    if(i===6)continue;
    walker(x+1,3.97,z-1.55,.15,i%2+1);
    if(i%2)walker(x+.31,3.97,z-1.76,.41,1);
    if(i%3)walker(x+2.03,3.97,z-4.53,1.66,0);
  }
  for(const [x,z,a] of [[-91,8,1.35],[-89,9,1.66],[-79,13,2],[-74,24,2.71],[-73,24,-2.69],[-41,54,-.61],[-38,56,2.45],[-42,52,2.98],[-3,68,-2.32],[12,66,1.51],[73,73,2],[91,66,1.59],[94,66,1.59],[117,63,1.41],[130,64,-1.56],[162,62,.076],[166,62,.45],[207,59,1.65],[238,52,1.41],[124,-12,1.66],[148,-16,-1.4],[149,-16,1.65],[161,-17,1.74],[162,-17,1.5],[178,-17.5,1.35],[-38,-67,-1.5],[-25,-66,1.42],[-26,-65,1.41],[19,-78,1.52]]){
    walker(x,z<0&&x>100?.067:.061,z,a,a<.6&&a>0?2:0);
  }
  for(const [u,w] of [[21.04,-42],[21.64,-43],[20.82,-47],[21.63,-48],[21.08,-51],[21.14,-52],[20.99,-52.72],[29.64,-45],[30,-46.2],[30.53,-48.6],[30.3,-49.68],[30,-50.4]]){
    walker(-168.84+.799*u-.601*w,.255,-13.14+.601*u+.799*w,-.66,1);
  }
  for(let i=0;i<32;i++){
    const x=-61+i*8.63,z=-82-.077*(x+57);
    for(const k of [-1,1])box(paint,x,.069,z+k*3.19,2.83,.035,.13,.077);
    if(i%3===1){
      const a=v(x,.04,z+6.98),b=v(x,8.71,z+6.98);
      line(zinc,a,b,.094);line(iron,a,a.clone().setY(.82),.167);
      line(zinc,b,b.clone().add(v(0,.62,-2.13)),.057);
      box(iron,x,9.38,z+4.43,.49,.136,1.04);
      box(lamp,x,9.29,z+4.43,.413,.075,.91);
    }
  }
  for(const x of [-66,-59,-52,-45,59,66,73,80,87,94,101,108,115,122]){
    const z=-75-.077*(x+57);
    rail([[x,z],[x+7,z-.539]],.06);
  }
  for(const [x,z] of [[-56,18],[-20,40],[184,34],[52,-45],[-81,-25],[106,-2],[137,-39],[192,-39],[-21,-43]]){
    hk.contact(root,x,-.022,z,62,56,.31);
  }
  for(let j=0;j<8;j++){
    const x=107+j*18.7,z=60.23-(x-107)*.082;
    hk.contact(root,x,.004,z,14,8,.54);
  }
  // Low link block, administration and exhibition gallery. The arcade beneath
  // the shared podium stays open between the two museums.
  function block(poly,material,height,base=0){
    slab(sand,poly,base,height,material);
    path(kerb,[...poly,poly[0]],height,.25,.3);
    for(let i=0;i<poly.length;i++){
      const [x,z]=poly[i],[a,b]=poly[(i+1)%poly.length];
      const len=Math.hypot(a-x,b-z),ang=-Math.atan2(b-z,a-x);
      for(let j=0;j<Math.floor(len/2.8);j++){
        const u=(j+.5)/Math.floor(len/2.8);
        box(glass,x+(a-x)*u,base+2.17,z+(b-z)*u,2.4,3.27,.15,ang);
        if(height>10)box(glass,x+(a-x)*u,height-2.8,z+(b-z)*u,2.54,1.21,.132,ang);
      }
    }
  }
  block([[47,-57],[66,-73],[97,-33],[79,-20],[76,-37],[66,-49],[59,-43]],rose,13.6);
  block([[66,-9],[78,-10],[97,-21],[114,-17],[107,2],[97,10],[98,18],[69,21]],rose,10.4);
  slab(sand,[[77,-21],[96,-34],[122,-35],[112,-27],[139,-29],[140,-27],[118,-8],[105,1],[76,-4]],5.17,5.97,rose);
  for(let i=0;i<8;i++){
    const x=78+i*6.38;
    for(const z of [-24,-14])box(rose,x,2.61,z,.65,5.25,.65,.09);
    box(zinc,x,6.48,-26,.07,1.13,.071);
  }
  for(const h of [6.11,6.68,7.03])box(zinc,100,h,-26,44.76,.064,.065);
  const arcade=(x,z,u,w,n,d)=>{
    const a=-Math.atan2(w-z,u-x),L=Math.hypot(u-x,w-z);
    const at=(s,h,t)=>v(x+s*(u-x)+Math.sin(a)*t,h,z+s*(w-z)+Math.cos(a)*t);
    for(let j=0;j<=n;j++){
      const t=j/n;
      for(const side of [-1,1]){
        const s=side*(d*.5-.32);
        line(zinc,at(t,.03,s),at(t,3.83,s),.094);
        line(iron,at(t,2.86,s),at(t,3.81,s*.56),.047);
        line(iron,at(t,.03,s),at(t,.33,s),.16);
      }
      line(white,at(t,3.79,-d*.5),at(t,3.79,d*.5),.15,.12);
      if(j===n)break;
      const c=at(t+.5/n,3.93,0);
      box(panes,c.x,c.y,c.z,L/n-.025,.08,d,a);
      box(lamp,c.x,3.66,c.z,1.12,.067,.114,a);
      for(let k=-3;k<=3;k++)line(zinc,at(t,3.87,k*d/6),at(t+1/n,3.87,k*d/6),.037);
    }
    box(granite,(x+u)/2,0,(w+z)/2,L,.128,d+.47,a);
    for(const s of [-1,1])line(ochre,at(0,.074,s*.118),at(1,.074,s*.118),.055,.067);
  };
  arcade(121,-13.2,205.6,-19.93,19,4.29);
  arcade(139,-14.46,140,10,5,4.11);
  arcade(107,2,107.8,28,6,4.1);
  // Salisbury Road, Canton Road, Kowloon Park Drive and Nathan Road.
  // Salisbury Garden and the link from the museum apron to Victoria Dockside.
  // Continue the stone apron to the boardwalk at the KUBE court.
  const eastCourt=[[456,-17],[516,-31],[565,-79],[597,-79],[551,-15],[532,2],[456,6]];
  slab(paving,eastCourt,-2.65,.017,wall);
  rail([[460,6],[530,2]],.017,true);
  path(granite,[[459,4],[526,-1],[549,-20],[593,-73]],.033,1.57,.034);
  garden(ring(523,-8,4.21,4.21),[[523,-8,6.68]]);
  garden([[475,2.3],[475,-.35],[508,-2.6],[508,.21]],[]);
  const lawn=ring(262,-12,14.32,25.28);
  garden(lawn,[[252,-23,7.1],[253,-2,6.5],[263,-32,8.1]]);
  for(const r of [11.6,12.4,13.9,16.42]){
    const loop=ring(259,25,r,r*.82);
    path(r===13.9?granite:band,loop.concat([loop[0]]),.017,r===13.9?1.15:.154,.043);
  }
  garden([[279,23],[280,-35],[288,-44],[293,-41],[290,-19],[291,8]],[[282,14,7],[284,1,8.3],[284,-9,7.7],[285,-18,9],[285,-28,6]]);
  garden([[236,-44],[240,-70],[257,-81],[271,-77],[265,-50]],[[242,-57,8],[244,-67,10],[252,-73,8.7],[261,-63,6.7],[260,-54,7]]);
  for(let i=0;i<7;i++){
    const x=306+i*3.1,z=-80+i*4.7;
    garden(ring(x,z,2.8,2.51),[[x,z,8.2+rand()*2.9]]);
  }
  for(let i=0;i<10;i++)box(ochre,282+i*1.04,.067,-114-i*.08,.55,.029,19.8,.077);
  for(let i=0;i<11;i++){
    const x=338+i*14,z=-137-(x-338)*.31;
    tree(x,z,6.6+rand()*3.8);
  }
  rail([[272.89,45.46],[310.1,2.16],[309.7,-3.78],[324.81,-4.73],[329.98,60.59]],0,true);
  path(kerb,[[257,47],[278,26],[298,1],[294,-43],[292,-77],[278,-97]],-.012,4.03,.091);
  for(let i=0;i<9;i++){
    const x=249+i*2.38;
    for(let j=0;j<4;j++)box(timber,x,.49,40.41+.159*j,2.24,.089,.121);
    for(const s of [-1,1])box(iron,x+s*.84,.21,40.64,.111,.47,.58);
  }
  // Divided carriageway, tree pits and pedestrian refuges beside the drive.
  path(kerb,[[232,-109],[301,-115],[348,-119],[382,-124],[432,-135],[486,-154],[532,-178],[609,-213]],.118,.82,.18);
  path(band,[[298,-86],[312,-92],[350,-96],[374,-101]],.04,.18,.063);
  garden([[314,-18],[321,-19],[326,-54],[309,-72],[300,-63]],[[317,-26,6],[315,-35,8],[312,-43,7],[315,-55,9],[308,-61,8]]);
  for(let i=0;i<8;i++){
    const x=233+i*12.2;
    tree(x,-125-i*1.09,5.96+rand()*2.7);
    if(i%2===0)beacon(x,0,-96-i*1.07,.078);
  }
  for(let i=0;i<7;i++)tree(366+i*7.26,-84-i*3.52,5.36+rand()*2.16);
  const spine=x=>-82-.077*(x+57);
  const streets=[
    [[-70,-93.84],[223,spine(223)-13]],
    [[-69,-90],[-77,-143],[-88,-211],[-91,-232]],
    [[43.87,-99],[38.17,-127],[30.67,-195],[24,-245]],
    [[216.53,-111],[211.39,-196.56],[209,-225]],
    [[-172,-120],[-80,-140]],
    [[222,-109],[301,-115],[348,-119],[382,-124],[432,-135],[486,-154],[532,-178],[615,-216]]
  ];
  for(const [i,ps] of streets.entries()){
    const width=[12.1,11.5,14.6,16.67,6.8,20.66][i];
    path(road,ps,-.015,width,.121);
    for(let j=1;j<ps.length;j++){
      const [x,z]=ps[j-1],[u,d]=ps[j],a=Math.atan2(z-d,u-x),len=Math.hypot(u-x,d-z);
      const at=(t,h,q)=>v(x+t*Math.cos(a)+q*Math.sin(a),h,z-t*Math.sin(a)+q*Math.cos(a));
      for(const side of [-1,1]){
        for(const off of [.21,.43])line(ochre,at(0,.062,side*(width/2-off)),at(len,.062,side*(width/2-off)),.067,.082);
        for(let t=4;t<len-4;t+=6.4)line(paint,at(t,.062,side*width*.163),at(t+2.84,.062,side*width*.163),.056,.098);
        if(i>0&&i<4){
          const pos=t=>at(t,.058,side*(width/2+.34));
          line(kerb,pos(1),pos(len-1),.27,.19);
          for(let t=14;t<len-5;t+=13){
            const q=at(t,0,side*(width/2+1.87));
            if(i===1&&side>0||i===3&&side>0||i===2&&side<0)garden(ring(q.x,q.z,1.19,1.53),[[q.x,q.z,5.7+rand()*3.3]]);
            else beacon(q.x,0,q.z,a);
          }
        }
      }
    }
  }
  for(const [lo,hi] of [[-55,29],[57,200]]){
    path(kerb,[[lo,spine(lo)-6.64],[hi,spine(hi)-6.64]],.14,.74,.28);
    for(let t=lo+3;t<hi;t+=2.8)box(iron,t,.69,spine(t)-6.64,.07,1.08,.08);
    for(const h of [.61,1.21])path(zinc,[[lo,spine(lo)-6.64],[hi,spine(hi)-6.64]],h,.055,.067);
  }
  const stop=stone("#b53227"),go=stone("#36aa70");
  for(const x of [-56,29,55,191]){
    const z=spine(x)-6.55;
    for(let k=-3;k<=3;k++)box(ochre,x+k*1.09,.093,z-.077*k,.56,.036,24.18,.077);
    for(const side of [1,-1]){
      const u=x+side*5,d=z+side*13.37;
      box(paint,u,.09,z+side*6.45,.31,.033,11.7,.077);
      line(zinc,v(u,0,d),v(u,3.89,d),.076);
      box(black,u,3.23,d,.46,1.21,.34);
      for(let j=-1;j<=1;j++)line(j===side?j>0?stop:go:iron,v(u,3.23+j*.34,d-.201),v(u,3.23+j*.34,d+.201),.129);
      box(ochre,u,1.13,d,.185,.28,.24);
      for(let k=0;k<5;k++)walker(x+rand()*4-2,0,d+side*(.43+1.67*rand()),side>0?pi:0,k%2);
    }
  }
  for(const x of [-50,-35,-14,14,63,76,94,119,138,180,199]){
    const z=spine(x)-14.68;
    beacon(x,0,z,.075);seat(x+1.62,0,z-.21,.074);
    if(x<118||x>180)garden(ring(x-2.53,z,1.46,1.19),[[x-2.53,z,5.3+rand()*1.6]]);
    for(let i=0;i<4;i++)walker(x+rand()*7,0,z-rand()*2.41,pi/2,0);
  }
  for(let x of [145,150,155,161,194,201,207]){
    const z=55-(x-145)*.084;
    garden(ring(x,z,2.25,1.31),[[x,z,5.26+rand()*2.21]]);
    if(x%2)seat(x,0,z+1.69,.076);
  }
  for(let i=0;i<45;i++){
    const x=135+rand()*98,z=58-(x-145)*.076+rand()*1.8;
    walker(x,0,z,pi*(i%2+.5),0);
  }
  for(let x of [123,125,128,142,165,171,177,191,193,195,206,211,220,227,242]){
    walker(x,0,-8.5+rand()*5,pi*.74,1);
  }
  for(const [x,z,w,d,n] of [[-179,-91,4,26,4],[51,-157,4,32,5],[111,-158,3.5,31,6]]){
    garden(ring(x,z,w,d),Array.from({length:n},(_,j)=>[x+Math.sin(j),z+d*((j+.5)*2/n-1),6+rand()*2.61]));
  }
  for(let x of [42,211]){
    const z=spine(x)-6.64;
    for(let i=-4;i<=4;i++){
      const u=x+i*1.15;
      box(ochre,u,.1,z,10,.03,.095,.87);
      box(ochre,u,.1,z,10,.03,.095,-.72);
    }
  }
  // Neighbouring buildings use measured footprints and simplified elevations.
  const blue=stone("#49616c",.36),sill=stone("#b8ada4"),ivory=stone("#dcd8c8");
  hk.glass("street",blue,.39,56,2.12);
  function frontage(x,z,yaw,w,d,h,steps,kind){
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const unit=(m,u,y,t,W,H,D)=>box(m,x+c*u+s*t,y,z-s*u+c*t,W,H,D,yaw);
    unit(kind?ivory:sill,0,h/2,0,w,h,d);
    for(let i=0;i<4;i++){
      const width=i%2?d:w,r=(i%2?w:d)/2,a=yaw+i*pi/2;
      const on=(m,u,y,offset,W,H,D)=>box(m,x+Math.cos(a)*u+Math.sin(a)*(r+offset),y,z-Math.sin(a)*u+Math.cos(a)*(r+offset),W,H,D,a);
      for(let j=0;j<steps;j++){
        const dh=h/steps,mid=(j+.54)*dh;
        on(j<3?glass:blue,0,mid,.046,width-.41,dh*(j<3?.78:.59),.114);
        on(j<3?band:kerb,0,mid-dh*.323,.14,width+.37,.18,.36);
        if(j>2&&kind)on(ivory,0,mid+dh*.31,.19,width+.54,.21,.52);
      }
      const n=Math.floor(width/(kind?2.76:2.14));
      for(let j=0;j<=n;j++){
        const t=(j/n-.5)*(width-.39);
        on(kind?kerb:zinc,t,h/2,.14,j%4?.091:.29,h,.22);
        if(j<n)on(black,t+width/n*.52,4.63,.12,.046,8.9,.17);
      }
      on(kerb,0,h+.43,0,width+.3,.97,.42);
      on(iron,0,4.13,.29,width+.3,.29,.99);
    }
    for(let j=0;j<Math.floor(w/5);j++){
      const t=(j+.5)*5-w/2;
      unit(zinc,t,h+.77,0,3.72,1.52,4.37);
      unit(black,t,h+1.57,0,3.45,.11,4.12);
      for(let k=-4;k<=4;k++)unit(sill,t,h+1.69,k*.42,3.61,.087,.107);
    }
  }
  frontage(83.1,-125.68,.077,39.45,16,53.56,16,1);
  frontage(79.1,-178.87,.077,39.45,16,53.56,16,1);
  frontage(93.31,-153.81,.077,15.64,37.76,53.56,16,1);
  frontage(73.38,-152.41,.077,24.22,37.45,13.39,4,1);
  frontage(-124,-103.17,.222,88.71,43.97,53.81,18,0);
  for(const [x,z,a,label,width,y] of [[83.79,-117.16,.077,"THE SALISBURY    YMCA",20,8.96],[-119,-81.1,.222,"星  光  行     STAR  HOUSE",28,8.82]]){
    box(iron,x,y,z,width+2,2.09,.43,a);
    hk.lettering(root,label,width,1.63,x+.27*Math.sin(a),y,z+.27*Math.cos(a),a,"#f8e2b5","Georgia");
  }
  for(const [x,z,h] of [[80,-41,13.61],[82,3,10.41]]){
    for(let i=0;i<4;i++){
      box(iron,x+i*2.67-4,h+.61,z,2.42,1.21,4.36,.083);
      box(kerb,x+i*2.67-4,h+1.29,z,2.48,.15,4.46,.083);
      put(tube,black,v(x+i*2.67-4,h+1.39,z),v(.91,.12,.91));
      for(let j=0;j<6;j++)box(zinc,x+i*2.67-4,h+1.46,z,1.76,.038,.029,j*pi/6);
    }
  }
  for(const {g,m,poses} of batches.values()){
    const mesh=new T.InstancedMesh(g,m,poses.length);
    poses.forEach((tr,i)=>mesh.setMatrixAt(i,tr));mesh.computeBoundingBox();root.add(mesh);
  }
  // Keep the waterfront on the map paintable without making it a pick target.
  hk.finish();
  let water;
  if(!atlas){
    water=window.taiOReflectiveWater(T,root,-2.476,1250,790,{center:[212,28],resolution:[1024,640],bodyTint:"#91cde1",reflectionStrength:1.43,rippleStrength:.8,dockside:true});
    water.surface.renderOrder=99;
  }else{
    const traffic=window.buildStarFerryPier("streets");
    traffic.rotation.y=-36.95*pi/180;traffic.position.set(-168.84,-2.48,-13.14);
    root.add(traffic);
    const view=traffic.userData.facade.view;
    root.userData.streetEye=view.eye;
    root.userData.alignStreet=()=>view.toLocal.copy(traffic.matrixWorld).invert();
    const surface=new T.Mesh(new T.PlaneGeometry(1240,660).rotateX(-pi/2),new T.ShaderMaterial({
      transparent:true,depthWrite:false,
      vertexShader:"varying vec2 p; void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:`varying vec2 p;void main(){
        float f=(1.-smoothstep(452.,612.,abs(p.x)))*(1.-smoothstep(161.,319.,abs(p.y)));
        f*=smoothstep(-85.,-47.,p.y+clamp((p.x-280.)*1.48,0.,278.));
        // Far out the harbour is the map's own water.
        f*=smoothstep(2.4,.7,length(fwidth(p)));
        float a=sin(p.y*4.6+sin(p.x*.52+p.y*.9))*cos(p.y*2.1-p.x*.24);
        float rip=pow(abs(a),6.)*(1.-smoothstep(.45,2.5,fwidth(p.y)));
        float haze=.5+.5*sin(p.x*.054+cos(p.y*.044)+p.y*.047);
        gl_FragColor=vec4(mix(vec3(.082,.239,.264),vec3(.129,.358,.385),haze)+.21*rip,f*.84);
      }`
    }));
    surface.position.set(212,-2.48,36);surface.renderOrder=-1;root.add(surface);
  }
  root.userData.dusk=night=>{
    water?.setLevel(-2.476,night);
    hk.strength.value=night?.086:1;
    lamp.emissiveIntensity=night?2.1:.25;
    glass.emissive.setHex(night?0x553117:0);
  };
  return root;
};

window.buildTstDistrict=function(){
  const T=window.THREE,root=new T.Group(),site=window.tstSite,parts={};
  const ground=window.buildTstGround(false);
  root.add(ground);
  for(const id of site.members){
    const spec=window.HK_LANDMARKS.find(p=>p.id===id),o=window.buildHongKongLandmark(id,"district");
    const [x,z]=spec.coordinates,[cx,cz]=site.coordinates;
    o.position.set((x-cx)*111319.49*Math.cos(cz*Math.PI/180),o.userData.mapDatum??spec.mapDatum??0,(cz-z)*111319.49);
    o.rotation.y=-spec.heading*Math.PI/180;
    root.add(o);parts[id]=o;
    o.updateMatrixWorld(true);o.userData.toLocal?.copy(o.matrixWorld).invert();
  }
  root.userData.tick=parts.clock.userData.tick;
  root.userData.detailViews={
    harbour:{target:[202,68,-53],theta:-.154,phi:1.205,span:552,frameWidth:1022,mobile:{theta:-1.03,phi:.86,span:946,frameWidth:668}},
    dockside:{target:[454,110,-49],theta:-.33,phi:1.25,span:448,frameWidth:579,mobile:{span:488,frameWidth:405}},
    stars:{target:[359,3.8,87.7],theta:-1.31,phi:1.66,distance:24,fieldOfView:51},
    regent:{target:[394,27,30],theta:-.54,phi:1.38,distance:153,fieldOfView:43},
    k11:{target:[470,18,-36],theta:.27,phi:1.42,distance:120,fieldOfView:54},
    rosewood:{target:[568,122,-113],theta:.83,phi:1.323,span:353,frameWidth:248},
    garden:{target:[268,4,-13],theta:.41,phi:.874,distance:105,fieldOfView:53},
    west:{target:[6,24,-48],theta:-.22,phi:1.127,span:351,frameWidth:593,mobile:{theta:-1.05,phi:1.04,span:617,frameWidth:442}},
    pier:{target:[-147,7,5],theta:-.92,phi:1.28,distance:181,fieldOfView:38,mobile:{distance:212,fieldOfView:46}},
    terminus:{target:[-136,3,-29],theta:2.33,phi:.855,distance:64,fieldOfView:56},
    bus:{target:[-126.88,2.19,-33.39],theta:2.483,phi:1.576,distance:32,fieldOfView:49},
    pools:{target:[-67,15,18],theta:.874,phi:1.666,distance:79,fieldOfView:49},
    deck:{target:[-69,15.5,17],theta:.87,phi:1.669,distance:101.5,fieldOfView:54},
    quay:{target:[-29,6,84],theta:1.03,phi:1.428,distance:46,fieldOfView:41},
    walk:{target:[61,7,66],theta:1.666,phi:1.633,distance:78,fieldOfView:46},
    gallery:{target:[174,2,-17.36],theta:-1.491,phi:1.574,distance:47,fieldOfView:61},
    museum:{target:[165,9,-54],theta:2.44,phi:1.204,distance:122,fieldOfView:40,mobile:{distance:169,fieldOfView:53}},
    art:{target:[181,16,24],theta:.286,phi:1.319,distance:168,fieldOfView:36,mobile:{distance:203,fieldOfView:56}},
    entry:{target:[177,8,1],theta:2.68,phi:1.764,distance:17,fieldOfView:56},
    salisbury:{target:[113,12,-106],theta:-1.335,phi:1.417,distance:82,fieldOfView:47},
    hotel:{target:[162,13,-145],theta:.046,phi:1.86,distance:36,fieldOfView:56},
    heritage:{target:[-20,9,-158],theta:.45,phi:1.12,distance:94,fieldOfView:58},
    plan:{target:[215,3,-72],theta:0,phi:.014,span:522,frameWidth:988,mobile:{theta:1.57,span:967,frameWidth:414}},
    night:{target:[218,75,-48],theta:-.303,phi:1.29,span:561,frameWidth:1023,exposure:1.11,lightScale:[.34,.22,.25]}
  };
  root.userData.setPreviewView=view=>{
    const night=view==="night";
    ground.userData.dusk(night);
    for(const o of Object.values(parts))o.userData.setPreviewView?.(night?"night":"district");
  };
  return root;
};
