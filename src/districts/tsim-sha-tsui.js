// One site, oriented east (+X) and south (+Z) about the Cultural Centre.
// Coordinates reduced from © OpenStreetMap contributors, the LCSD plan and
// LandsD imagery. The apron is datum 0. Water in the pier frame is 2.48 m lower.
window.tstSite={
  id:"tst",name:"尖沙咀海濱",credit:"天星碼頭　·　鐘樓　·　文化中心　·　太空館　·　藝術館　·　半島酒店　·　1881　·　星光大道　·　麗晶酒店　·　K11 MUSEA　·　瑰麗酒店",
  coordinates:[114.170219,22.293742],height:280,breadth:896,azimuth:-.27,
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

// Planted beds of the promenade: {ring, trees: [[x, z, height]]}, in the metres of the site. On the map their trees and shrubs are grown with
// those of the streets (ground/tst-garden.js, which has Salisbury Garden too); the single-model viewer grows them itself.
window.tstBeds=(()=>{
  const oval=(x,z,w,d,n=16)=>Array.from({length:n},(_,i)=>[x+w*Math.cos(i*2*Math.PI/n),z+d*Math.sin(i*2*Math.PI/n)]),bed=(ring,...trees)=>({ring,trees});
  return [bed([[-67,30],[-64,41],[-58,51],[-54,55],[-47,48]]),bed([[-48,60],[-40,65],[-29,69],[-22,70],[-42,53]]),
    bed([[-98,-41],[-91,-22],[-84,-6],[-80,-16],[-79,-41]],[-89,-27,8],[-84,-36,9]),bed([[-82,-5],[-73,-12],[-59,-8],[-65,0],[-76,6]],[-72,-5,7],[-77,-1,6]),
    ...[[93,28,8],[93,42,7],[102,53,7.4],[81,43,8.2],[77,31,6.6]].map(([x,z,h])=>bed(oval(x,z,2.78,2.41),[x,z,h])),
    ...[[100,14,6],[110,44,5],[89,49,5.6],[81,13,4.6],[229,-29,5.4],[251,4,5.8],[255,15,4.8],[252,38,5.2],[230,51,6]].map(([x,z,h])=>bed(oval(x,z,2.18,2.13),[x,z,h])),
    ...[145,150,155,161,194,201,207].map((x,i)=>bed(oval(x,55-(x-145)*.084,2.25,1.31),[x,55-(x-145)*.084,5.4+i%3*.8])),
    bed(oval(523,-8,4.21,4.21),[523,-8,6.68]),bed([[475,2.3],[475,-.35],[508,-2.6],[508,.21]])];
})();

// The ground round the Space Museum lies at 0, as its model does; towards the garden, the Museum of Art and the corner of the Cultural Centre it
// rises to the .331 m of the slab in this file. Metres of the area `tst`: `rise` is the height at a place, `cut` lays an outline on that ground.
window.tstLie=(()=>{
  const ramps=[(x,z)=>(x-13)/11,(x,z)=>(z-377)/9,(x,z)=>((x-13.6)*.527+(z-376.5)*.85+9)/8.5,(x,z)=>(-141-x)/11];
  const rise=(x,z)=>.331*Math.min(1,Math.max(0,...ramps.map(f=>f(x,z)))),creases=[...ramps.flatMap(f=>[f,(x,z)=>f(x,z)-1]),(x,z)=>ramps[0](x,z)-ramps[2](x,z),(x,z)=>ramps[1](x,z)-ramps[2](x,z)];
  const cut=(ring,holes=[])=>{
    const T=window.THREE,to=p=>new T.Vector2(...p),all=[...ring,...holes.flat()];let out=T.ShapeUtils.triangulateShape(ring.map(to),holes.map(h=>h.map(to))).map(t=>t.map(i=>all[i]));
    for(const f of creases)out=out.flatMap(poly=>{const v=poly.map(p=>f(...p));if(v.every(a=>a>-1e-6)||v.every(a=>a<1e-6))return [poly];const A=[],B=[];
      poly.forEach((p,i)=>{const j=(i+1)%poly.length,a=v[i],b=v[j];if(a>=0)A.push(p);if(a<=0)B.push(p);if(a*b<0){const t=a/(a-b),m=[p[0]+(poly[j][0]-p[0])*t,p[1]+(poly[j][1]-p[1])*t];A.push(m);B.push(m);}});return [A,B].filter(r=>r.length>2);});
    return out.map(poly=>poly.map(([x,z])=>[x,rise(x,z),z]));};
  // What is laid anew: from the back of the southern pavement to the wall of the Museum of Art, from the garden to the Cultural Centre.
  const plot=[[-152,304.7],[-141.5,303.8],[-127,302.4],[-116,301.5],[-79.5,300],[-56,299.4],[-42.3,298.6],[-17,297.2],[1,296.9],[34.5,296.5],[34.5,362.9],[13.6,375.9],[-9.8,390.4],[-13.2,386],[-54.2,388.8],[-86.6,390],[-108,388],[-108,373],[-120,373],[-120,350],[-129,331],[-146,318]];
  // The two ramps of the basement road: the corners of the way in and of the way out, and how deep they get. 推斷：深度。
  const sunk=[{ring:[[-66.4,303.2],[-93,327.6],[-95.9,324.4],[-69.4,300]],deep:4},{ring:[[-131.6,311.9],[-120.1,326.6],[-117,324.2],[-128.5,309.5]],deep:3.2}];
  return {rise,cut,plot,sunk};
})();
window.buildTstGround=function(atlas){
  const T=window.THREE,root=new T.Group(),v=(x,y,z)=>new T.Vector3(x,y,z);
  root.name="tst_common_ground";
  const hk=window.makeHKFinishes(root,atlas?"mapExterior":"district");
  const rand=hk.rng(184574181),pi=Math.PI,up=v(0,1,0),temp=new T.Object3D(),batches=new Map();
  const cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,10);
  const stone=(color,roughness=.85,extra={})=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide,...extra});
  const granite=stone("#a49d8c"),kerb=stone("#d7d3c4"),band=stone("#756d62"),paving=stone("#c9beaa");
  const road=stone(atlas?"#504b44":"#4f5558"),paint=stone("#ece3ce"),ochre=stone("#d9ae44");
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
  // How far the ground round the Space Museum lies below the slab, in the metres of the site.
  const low=(x,z)=>{const [X,Z]=[x-203.807,z+384.512],r=window.tstLie.plot;let c=false;for(let i=0,j=r.length-1;atlas&&i<r.length;j=i++){const [a,b]=r[i],[p,q]=r[j];if((b>Z)!==(q>Z)&&X<(p-a)*(Z-b)/(q-b)+a)c=!c;}return c?.331-window.tstLie.rise(X,Z):0;};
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
  function slab(m,points,bottom,top,side=m,bare=()=>false,hole=[]){
    const a=points.map(([x,z])=>new T.Vector2(x,z)),n=a.length,all=[...points,...hole],low=all.length;
    const ix=T.ShapeUtils.triangulateShape(a,hole.length?[hole.map(([x,z])=>new T.Vector2(x,z))]:[]).flat(),coords=[];
    for(const y of [top,bottom])for(const [x,z] of all)coords.push(x,y,z);
    for(let i=0;i<ix.length;i+=3)[ix[i],ix[i+2]]=[ix[i+2],ix[i]];
    const count=ix.length;
    for(let i=0;i<n;i++){
      const b=(i+1)%n;if(bare(i))continue;
      ix.push(i,b,b+low,b+low,i+low,i);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(coords,3));g.setIndex(ix);
    const geo=g.toNonIndexed();g.dispose();geo.computeVertexNormals();
    geo.addGroup(0,count,0);geo.addGroup(count,ix.length-count,1);
    const obj=new T.Mesh(geo,[m,side]);root.add(obj);return obj;
  }
  const deckEdge=[[-79.6,29.7],[-77.9,35.3],[-73.8,43.6],[-69.4,51.1],[-64.1,57.2],[-57.8,63.7],[-49.7,69.5],[-41,73.6],[-35.2,75.6],[-29.4,76.8],[-20.5,78],[25.1,74.9],[60.5,72]];
  // To the north it ends at the back of the southern pavement of Salisbury Road, which the area `tst` draws (ground/tst-salisbury.js).
  const land=[[-196,-47],[-192,-119],[-100,-141],[-80.2,-140.9],[-75.8,-120.5],[-70.9,-97.9],[-70.6,-90.5],[-74.4,-86.1],[-80.4,-85.1],[-77,-56.9],[-67.8,-57.1],[-58.2,-63.1],[-48.7,-66.7],[-31.7,-71.1],[-6.8,-74.6],[17.2,-76.8],[46.8,-79.5],[62.3,-80.7],[76.8,-82.1],[87.8,-83],[124.3,-84.5],[147.8,-85.1],[161.5,-85.9],[186.8,-87.3],[204.8,-87.6],[236.8,-87.7],[255.3,-88.1],[256.8,-83.5],[263.8,-74.7],[269.8,-73.5],[303.8,-73.5],[313.3,-78.5],[317.4,-85.5],[318.3,-91.9],[354.8,-92.1],[369.8,-96.9],[384.8,-99.1],[398.8,-100.5],[409.8,-102.5],[420.8,-105.1],[430.8,-108.5],[442.8,-112.5],[452.8,-116.7],[459.8,-121.7],[472.8,-127],[482.8,-131.5],[496.8,-137.5],[505.8,-141.8],[515.8,-145.5],[531.8,-152.9],[541.8,-157.1],[556.3,-164.5],[567.8,-170.9],[577.8,-176.9],[587.8,-183.9],[605.8,-197.3],[617.8,-206.5],[645,-212],[622,-148],[617,-147],[618,-136],[608,-106],[599,-87],[590,-75],[529,-2],[459.63,3.52],
    [455.6,50.86],[329.98,60.59],[324.81,-4.73],[309.7,-3.78],[310.1,2.16],[272.89,45.46],[264.5,55.2],[190.5,61.2],[190.4,62.5],[163.8,64.5],[163.3,63.5],[81.6,70.2],[72,80.9],[61.4,81.54],
    ...deckEdge.slice().reverse(),[-82,30.4],[-89.6,27.9],[-100.1,25.2],[-108,21.8],[-118,32],[-130,35.7],[-145,13],[-169,-15],[-185,-31]];
  // The Space Museum paves its own forecourt (the outline `site` of its model): the slab leaves it open. On the map the opening is wider and
  // `museumEdge` below lays what is round it.
  const museum=[[123.24,-59.07],[155.85,-84.32],[169.12,-86.01],[201.54,-86.86],[212.98,-73.34],[216.44,-33.77],[201.09,-20.87],[172.14,-18.73],[166.23,-23.66],[165.26,-35.92],[147.08,-34.48],[125.38,-32.76]].map(([x,z])=>[170+(x-170)*.992,-52+(z+52)*.988]);
  if(!atlas)slab(paving,land,-2.76,-.049,wall,i=>i>2&&i<57,museum);
  else{
    // The edge of the slab goes round what is laid anew instead of along the pavement.
    const round=window.tstLie.plot.map(([x,z])=>[x+203.807,z-384.512]),[from,to]=[round[0],round.reduce((a,p)=>p[1]<-87.9&&p[0]>a[0]?p:a,round[0])],k=round.indexOf(to),north=land.map(([x],i)=>i>2&&i<58&&x>from[0]&&x<to[0]?i:-1).filter(i=>i>=0);
    const shape=[...land.slice(0,north[0]),from,...round.slice(k).reverse(),...land.slice(north.at(-1)+1)],more=shape.length-land.length;
    slab(paving,shape,-2.76,-.049,wall,i=>i>2&&i<57+more);museumEdge();
  }
  // The single-model viewer has no area `tst` beside it: there the land goes on to the north, with a plain carriageway between the measured kerbs.
  if(!atlas){
    slab(paving,[[-100,-141],[-96,-233],[16,-248],[57,-199],[107,-211],[224,-221],[230,-137],[346,-142],[446,-164],[562,-211],[646,-242],...land.slice(3,58).reverse()],-2.76,-.06,wall);
    slab(road,[...[[-58.2,-89.7],[-36.2,-96.5],[-10.2,-101],[32.3,-107.9],[64.8,-110.9],[118.3,-115.9],[159.3,-119.8],[204.2,-123.1],[255.8,-127.5],[293.8,-130.4],[334.8,-133.9],[373.8,-139.3],[403.8,-146.3],[435.6,-157.7],[471.1,-168.5],[495.3,-183.5],[529.3,-201.5],[557,-214.7],[583.8,-229.9],[612.8,-247.9]],...[[-71.7,-58.5],[-57.7,-66.9],[-41.2,-73.1],[-20.7,-76.9],[7.3,-80],[33.8,-82.1],[65.8,-84.9],[87.8,-87],[124.3,-88.5],[161.3,-89.5],[204.3,-91.4],[234.8,-91.8],[257.3,-94.6],[283.8,-96.2],[315.8,-97],[345.8,-97.2],[369.3,-101.8],[398.3,-105.3],[419.3,-109.5],[440.8,-116.5],[457.8,-125.5],[480.8,-135.5],[503.8,-145.9],[527.3,-154.7],[554.3,-168.3],[575.3,-180.5],[603.3,-201.1]].reverse()],-.2,-.03);
  }
  // ==== Round the Space Museum, in the metres of the area `tst` with 0 at the foot of the museum: the setts, the drive and its basement road, the
  // eastern wing of the Cultural Centre over it, the ramp behind the museum and the covered walk (studio/districts/tst.md「太空館四周」). What is
  // small stands in ground/tst-museum.js. ====
  function museumEdge(){
    const {rise,cut,plot,sunk}=window.tstLie,E=new T.Group(),sheets=new Map();E.name="museum_edge";E.position.set(203.807,-.38,-384.512);root.add(E);
    const under={polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1},over={polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-4};
    // Square setts of about .15 m in rows that wander, grey, dark and pale; under the covered walk brown (2022-10-26, 2023-01-11).
    const setts=stone("#74726d",.9,under);hk.shader(setts,"tst-setts",`{
      vec2 q=hkPos.xz,g=q*.55,p=mat2(.94,.34,-.34,.94)*q/.15+vec2(sin(g.x*2.1+1.7*sin(g.y*1.3)),sin(g.y*2.3+1.9*sin(g.x*1.1+2.)))*1.35;float w=max(fwidth(p.x),fwidth(p.y)),tone=.93;
      if(w<1.6){vec2 id=floor(p),f=p-id-.5;float t=.8*(hkNoise(id+3.)-.5);f=mat2(cos(t),sin(t),-sin(t),cos(t))*f;float d=.475-max(abs(f.x),abs(f.y)),h=hkNoise(id+5.),joint=1.-smoothstep(.0,.05+w,d);
        tone=mix(mix(h<.3?.56:h<.64?.88:1.32,.88,joint*.75)*(.94+.12*hkNoise(floor(q*90.))),.93,smoothstep(.7,1.6,w));}
      float brown=step(-91.,-(q.x-103.))*step(-24.5,q.y)*step(q.y,-12.1-.085*(q.x-124.8));outgoingLight*=tone*mix(vec3(1.),vec3(1.0,.88,.76),brown);}`);
    const drive=stone("#77756f",.92,over),tile=stone("#bd9f91",.7),square=stone("#6c564d",.8,over),coping=stone("#c4ab9e",.75),brick=stone("#a5766a",.85,over),pale=stone("#aca69a",.8),cast=stone("#a19b8d",.85),earth=stone("#3c4526",.95),rib=stone("#75594c",.85),steel=stone("#9fb0aa",.5),soffit=stone("#b98a62",.9,{emissive:0x8a5c34,emissiveIntensity:.35}),dark=stone("#2b2a29",.6),frame=stone("#3a3634",.5),bulb=stone("#fff0cc",.4,{emissive:0xffc987,emissiveIntensity:.5});
    hk.masonry(drive,4.6,4.6,2);hk.masonry(tile,.075,.24,2);hk.masonry(coping,.075,.24,2);hk.masonry(square,.2,.2,2);hk.masonry(brick,.22,.11,1);hk.masonry(pale,1.2,.45,2);hk.masonry(cast,1.5,.9,2);
    const face=(m,...pts)=>{let a=sheets.get(m);if(!a)sheets.set(m,a=[]);for(let i=1;i+1<pts.length;i++)a.push(...pts[0],...pts[i],...pts[i+1]);};
    const lay=(m,ring,y=.026,holes=[])=>{for(const poly of cut(ring,holes))face(m,...poly.map(([x,h,z])=>[x,h+y,z]));};
    const wall_=(m,p,q,y0,y1)=>{const [a,b]=[y0].flat().length>1?y0:[y0,y0],[c,d]=[y1].flat().length>1?y1:[y1,y1];face(m,[p[0],a,p[1]],[q[0],b,q[1]],[q[0],d,q[1]],[p[0],c,p[1]]);};
    const plate=(m,ring,y)=>{for(const t of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[]))face(m,...t.map(i=>[ring[i][0],typeof y==="number"?y:y[i],ring[i][1]]));};
    const block_=(ring,y0,y1,side,top=side,under=null)=>{ring.forEach((p,i)=>{const j=(i+1)%ring.length;wall_(side,p,ring[j],y0,typeof y1==="number"?y1:[y1[i],y1[j]]);});plate(top,ring,y1);if(under)plate(under,ring,y0);};
    const mid=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],off=(p,q,k)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return [-(q[1]-p[1])/l*k,(q[0]-p[0])/l*k];};
    // An upright wall of thickness t to the left of p to q.
    const thick=(p,q,y0,y1,t,side=tile,top=coping)=>{const n=off(p,q,t),a=[p[0]+n[0],p[1]+n[1]],b=[q[0]+n[0],q[1]+n[1]],h=[y1].flat().length>1?y1:[y1,y1],l=[y0].flat().length>1?y0:[y0,y0];wall_(side,p,q,l,h);wall_(side,b,a,[l[1],l[0]],[h[1],h[0]]);wall_(side,a,p,l[0],h[0]);wall_(side,q,b,l[1],h[1]);face(top,[p[0],h[0],p[1]],[q[0],h[1],q[1]],[b[0],h[1],b[1]],[a[0],h[0],a[1]]);};
    const bar=(m,p,q,w,h)=>line(m,v(p[0]+203.807,p[1]-.38,p[2]-384.512),v(q[0]+203.807,q[1]-.38,q[2]-384.512),w,h);
    const post=(m,x,z,y0,y1,w)=>box(m,x+203.807,(y0+y1)/2-.38,z-384.512,w,y1-y0,w,.07),round=(m,x,z,y0,y1,r)=>put(barrel,m,v(x+203.807,(y0+y1)/2-.38,z-384.512),v(r,y1-y0,r)),barrel=new T.CylinderGeometry(1,1,1,20);
    // ---- the ground: setts everywhere, the other paving on it
    const POOL=[[-37.6,360.7],[-31.65,365.65],[-2.85,363.5],[12.45,350.65],[9.15,311.2],[-2.35,297.65],[-33.9,298.55],[-39.4,304.6],[-43,320],[-37.6,336]];
    lay(setts,plot,.012,[POOL,...sunk.map(r=>r.ring)]);
    // The drive, of concrete, from the mouth on Salisbury Road past the western wall of the museum and out again by the corner of the Cultural Centre.
    lay(drive,[[-65.6,299.6],[-47.4,299],[-54,302.4],[-58.7,306.6],[-62.4,310.6],[-66.7,314.5],[-79.6,322.8],[-82.5,326],[-84.5,330.3],[-87.3,334],[-92,336.4],[-99.5,337.1],[-113.4,337.8],[-119.2,336.4],[-123.5,332.8],[-126.4,328],[-137.8,313.3],[-141,307.6],[-141.2,303.9],[-131.6,302.9],[-131.2,309.5],[-131.9,311.4],[-120.4,326.1],[-117.2,331],[-114.2,331.3],[-111.6,331.2],[-108,330.4],[-101,330],[-94,330],[-66,303.4]]);
    // Red brick before the steps, pale and grey slabs along the hedge of the lawn, brown square tiles under the deck and along the ramp.
    lay(brick,[[-47.4,298.8],[-54,302.4],[-52.2,304.2],[-46.4,299.7],[-39.9,299.3],[-39.9,298.4]]);
    lay(pale,[[-54,302.4],[-58.7,306.6],[-62.4,310.6],[-66.7,314.5],[-79.6,322.8],[-80.2,325.9],[-78.4,324.2],[-65.1,315.8],[-56.9,307.6],[-52.4,303.9]]);
    lay(square,[[-80.6,323.6],[-79.6,322.8],[-82.5,326],[-84.5,330.3],[-87.3,334],[-92,336.4],[-99.5,337.1],[-113.4,337.8],[-119.2,336.4],[-123.5,332.8],[-126,334],[-119,349],[-119,358],[-104,358],[-92,352],[-86,355],[-79,357.2],[-76.4,358],[-69.4,360.6],[-66,360.2],[-42.4,358.4],[-42.2,366.4],[-31.9,365.8],[-37.7,360.6],[-37.7,349],[-43.6,350.4],[-78,352.6]]);
    // ---- the basement road
    const fall=(t,deep)=>-deep*(t<.12?t*t/.24:(t-.06)/.94);
    for(const [k_,{ring:[a,b,c,d],deep}] of sunk.entries()){const n=8,y=t=>fall(t,deep);for(let i=0;i<n;i++){const s=i/n,e=(i+1)/n,p=mid(a,b,s),q=mid(a,b,e),r=mid(d,c,e),o=mid(d,c,s);face(drive,[o[0],y(s),o[1]],[r[0],y(e),r[1]],[q[0],y(e),q[1]],[p[0],y(s),p[1]]);wall_(k_?pale:tile,p,q,[y(s),y(e)],0);wall_(pale,r,o,[y(e),y(s)],0);}
      wall_(dark,b,c,-deep,-.9);wall_(tile,b,c,-.9,1);const k=off(b,c,-.3);wall_(tile,[c[0]+k[0],c[1]+k[1]],[b[0]+k[0],b[1]+k[1]],0,1);face(coping,[b[0],1,b[1]],[c[0],1,c[1]],[c[0]+k[0],1,c[1]+k[1]],[b[0]+k[0],1,b[1]+k[1]]);}
    // The long wall between the way down and the drive: its end rises out of the ground, stepped brown tiles along its foot (2017-11-25, 2022-10-19).
    {const a=[-66.4,303.2],b=[-93,327.6],u=t=>mid(a,b,t/36.1);thick(u(0),u(2.4),0,[.22,1.12],-.42);thick(u(2.4),b,0,1.12,-.42);for(let i=0;i<12;i++){const s=1.2+i*2.9;thick(u(s),u(s+2.9),fall((s+2.9)/36.1,4)-.02,fall(s/36.1,4)+.36,.03,square,square);}thick(b,[-94,328.6],0,1.12,-.42);thick([-94,328.6],[-100,328.9],0,.92,-.42);}
    thick([-69.4,300],[-73.3,303.6],-.3,.4,.34,square,square);thick([-73.3,303.6],[-95.9,324.4],-1.4,.4,.34,square,square);
    // Its way out, behind a wall with a broad sloping top and a corner cut off at the south (2022-05-04). 推斷：the northern side.
    {const O=[[-132.1,312.3],[-118.2,330.1],[-116.8,330.9],[-114.2,330.8],[-114,328.4]];for(let i=1;i<O.length;i++)thick(O[i-1],O[i],0,.98,-.62);thick([-117,324.2],[-128.5,309.5],-.4,.45,.34,pale,pale);}
    // ---- the eastern wing of the Cultural Centre; heights solved from the photographs of 2020-01-15 and 2022-10-26, within about a metre
    const EAST=[-127,326],LONG=[EAST,[-79,385],[-97,386],[-108,372],[-127,373],[-128,354],[-128.6,347],[-137.4,335.9]],at=s=>mid(EAST,LONG[1],s/76.06);
    block_([EAST,[-137.4,335.9],[-145,341.8],[-156.4,327.6],[-138,312]],0,[44,36.8,31,29.5,45.4],tile,coping);
    plate(coping,LONG,15.6);plate(soffit,LONG,9.8);LONG.forEach((p,i)=>{if(i)wall_(tile,p,LONG[(i+1)%LONG.length],i===1?0:9.8,16);});
    wall_(tile,EAST,LONG[1],9.8,12);wall_(tile,EAST,LONG[1],14.2,16);wall_(tile,EAST,at(2),12,14.2);wall_(tile,at(62),LONG[1],12,14.2);
    {const n=off(EAST,LONG[1],.22),g=(s,k=1)=>{const p=at(s);return [p[0]+n[0]*k,p[1]+n[1]*k];};wall_(glass,g(2),g(62),12,14.2);for(let i=0;i<=40;i++)bar(frame,[g(2+i*1.5,.6)[0],12,g(2+i*1.5,.6)[1]],[g(2+i*1.5,.6)[0],14.2,g(2+i*1.5,.6)[1]],.05);for(const y of [12,14.2])bar(frame,[g(2,.4)[0],y,g(2,.4)[1]],[g(62,.4)[0],y,g(62,.4)[1]],.08,.08);}
    block_([at(63.4),LONG[1],LONG[2],LONG[3],[-103,373]],0,9.8,tile);for(let i=0;i<9;i++)for(let k=0;k<3;k++){const p=at(24+i*4.5),n=off(EAST,LONG[1],2.2+k*3.6);round(bulb,p[0]+n[0],p[1]+n[1],9.62,9.8,.2);}
    // The three-cornered part between it and the museum, with one band of windows to the south.
    const NEAR=[-96,361],W1=[[-99,350],[-82,349],NEAR],w=mid(NEAR,W1[1],.556);plate(coping,W1,11);plate(soffit,W1,6.8);wall_(tile,W1[0],W1[1],3.3,11.2);wall_(tile,NEAR,W1[1],6.8,8.4);wall_(tile,NEAR,W1[1],9.6,11.2);wall_(tile,w,W1[1],8.4,9.6);wall_(glass,mid(NEAR,w,.01),w,8.4,9.6);wall_(tile,W1[0],NEAR,6.8,11.2);
    {const far_=[-109,372.2];wall_(glass,NEAR,far_,6.9,9.6);wall_(soffit,NEAR,far_,3.3,6.9);wall_(tile,[-119,349],[-119,373],0,9.8);wall_(tile,[-133.4,332.1],[-125,349],0,9.8);wall_(tile,[-125,349],[-119,349],0,9.8);}
    // The deck at the head of the ramp, with a tiled edge; round columns under it.
    const DECK=[[-101.8,343.9],[-89.5,337.3],[-79.8,337.8],[-78.6,352.4],[-78,356.7],[-66,355.8],[-66.6,357.8],[-85.6,375.3],[-84.6,376],[-100,376],[-108,372],[-119,372],[-119,349],[-107,350.4]];
    plate(square,DECK,3.3);plate(soffit,DECK,3.08);for(const i of [1,2,5,6])wall_(tile,DECK[i],DECK[i+1],3.08,i===2?3.6:3.75);thick(DECK[5],DECK[6],3.08,3.75,-.3);thick(DECK[6],DECK[7],3.08,3.75,-.3);
    for(const [x,z] of [[-100.5,342],[-87.8,341.7],[-85.9,370.4],[-84.2,356.6],[-92.6,347.7],[-102.5,354.6],[-110.4,363.3]]){round(tile,x,z,.35,3.1,.65);round(dark,x,z,0,.35,.67);}
    // Over the way in the name on a slanting board, its top cut by a steel edge that rises to the south-west (2022-05-04).
    wall_(tile,[-89.5,337.2],[-102,343.9],3.05,[4.45,7.1]);wall_(soffit,[-102.1,344.15],[-89.6,337.45],3.05,[7.1,4.45]);{const a=[-87.9,336.5],b=[-102.6,344.4];for(const [k,m] of [[.9,zinc],[.05,zinc]]){const n=off(a,b,k);bar(m,[a[0]+n[0],4.6,a[1]+n[1]],[b[0]+n[0],8.15,b[1]+n[1]],.1,.34);}for(let i=0;i<=14;i++){const t=i/14,p=mid(a,b,t),n=off(a,b,.9);bar(zinc,[p[0],4.6+3.55*t,p[1]],[p[0]+n[0],4.6+3.55*t,p[1]+n[1]],.05,.12);}}
    // Tiled beams that hang down over the drive like a fan (航空照片, 2022-05-04).
    {const curve=(k,n=8)=>Array.from({length:n+1},(_,i)=>{const t=i/n;return [-103.4-5.2*k+(4-9.6*k+5.2*k)*t*t*.95,5+1.7*t*.9+3.1*t*t,333.4+16.8*t];});for(let k=0;k<7;k++){const c=curve(k/6);for(let i=1;i<c.length;i++){const p=c[i-1],q=c[i],h=k%6?.5:1.5,s=k%6?.09:.2;for(const e of [-s,s])face(k%6?rib:tile,[p[0]+e,p[1],p[2]],[q[0]+e,q[1],q[2]],[q[0]+e,q[1]+h,q[2]],[p[0]+e,p[1]+h,p[2]]);face(k%6?rib:tile,[p[0]-s,p[1],p[2]],[p[0]+s,p[1],p[2]],[q[0]+s,q[1],q[2]],[q[0]-s,q[1],q[2]]);face(coping,[p[0]-s,p[1]+h,p[2]],[p[0]+s,p[1]+h,p[2]],[q[0]+s,q[1]+h,q[2]],[q[0]-s,q[1]+h,q[2]]);}}
      bar(tile,[-110.6,6.5,344.9],[-102.2,6.5,344.9],.5,.8);post(tile,-110.2,344.9,0,7.4,.7);}
    // ---- the ramp behind the museum, up to the east and back again to the deck. 推斷：the slope, from its length and the height of the deck
    {const y=[0,1.65,1.65,3.3],up=[[-66,358.1],[-44.6,356.5]],lo=[[-66,360.1],[-44.6,358.5]],hi=[[-65,355.9],[-44.6,354.4]];
      face(square,[lo[0][0],y[0]+.02,lo[0][1]],[lo[1][0],y[1],lo[1][1]],[up[1][0],y[1],up[1][1]],[up[0][0],y[0]+.02,up[0][1]]);
      face(square,[hi[0][0],y[3],hi[0][1]],[hi[1][0],y[2],hi[1][1]],[up[1][0],y[2],up[1][1]],[up[0][0]+1,y[3],358]);face(rib,[hi[0][0],y[3]-.28,hi[0][1]],[hi[1][0],y[2]-.28,hi[1][1]],[up[1][0],y[2]-.28,up[1][1]],[up[0][0]+1,y[3]-.28,358]);
      face(square,[hi[1][0],y[1],hi[1][1]],[-42.4,y[1],354.2],[-42.4,y[1],358.3],[lo[1][0],y[1],lo[1][1]]);
      thick(lo[0],lo[1],0,[.95,y[1]+1],.36);thick(lo[1],[-42.4,358.3],0,y[1]+1,.36);thick([-42.4,358.7],[-42.4,354.2],0,y[1]+1,.36);thick([-42.4,354.2],hi[1],0,y[1]+1,.3);wall_(square,up[0],up[1],0,[.02,y[1]]);
      thick(hi[1],hi[0],[y[2]-.28,y[3]-.28],[y[2]+1,y[3]+1],.26);thick(up[1],[-66,357.95],[y[2]-.28,3.02],[y[2]+1,4.3],.26);for(const [x,z,h] of [[-59,356.4,2.5],[-51.5,355.9,1.9]])post(tile,x,z,0,h,.6);}
    // ---- the garden behind the ramp: pale stone round it, a still pool at its western end
    {const G_=[[-85.6,361.9],[-81.2,366.7],[-42.3,364.2],[-42.3,359.2],[-66.2,360.8],[-69.4,360.6],[-76.6,357.8]],n=G_.length;G_.forEach((p,i)=>{if(i===3)return;thick(p,G_[(i+1)%n],0,i===4?.5:.9,.4,cast,cast);});thick([-74.6,366],[-69.2,360.9],0,.9,.4,cast,cast);plate(dark,[[-85.2,361.9],[-81,366.3],[-74.8,365.9],[-69.4,360.8],[-76.4,358]],.42);plate(earth,[[-74.2,366],[-42.4,364],[-42.4,359.3],[-69,361]],.62);}
    // ---- the covered walk: square posts, long beams, slats like the teeth of a saw, sheets of glass on small studs
    // Posts 6 m apart on two lines 2.9 m from one another (solved from 2020-01-15 and 2022-10-26); the last bay to the west has none on the north.
    const canopy=(a,b,wide,n,posts=null)=>{const o=off(a,b,wide),e=.66/Math.abs(wide),P=(t,k,y)=>{const p=mid(a,b,t);return [p[0]+o[0]*k,y+rise(p[0],p[1]+o[1]*k),p[1]+o[1]*k];},L=Math.hypot(b[0]-a[0],b[1]-a[1]),at=i=>posts?(posts[i]-a[0])/(b[0]-a[0]):.02+.96*i/n;
      for(const k of [e,1-e]){bar(steel,P(.004,k,3.12),P(.996,k,3.12),.12,.28);for(let i=0;i<=n;i++){const [x,y,z]=P(at(i),k,0);if(i||k===e||!posts)post(steel,x,z,y,3.02+y,.22);bar(steel,P(at(i),k,3.24),P(at(i),k,3.42),.03);}}
      for(let i=0;i<=n;i++)bar(steel,P(at(i),.02,3.1),P(at(i),.98,3.1),.1,.16);const m=Math.round(L/.24);for(let i=0;i<m;i++){const t=(i+.5)/m,u=P(t,e+.02,2.92),w=P(t,.98-e,2.92),q=([x,y,z])=>[x,y+.19,z];face(pale,u,w,q(w),q(u));face(pale,w,u,q(u),q(w));}
      for(let i=0;i<n+1;i++){const t=(i+.03)/(n+1),c=(i+.97)/(n+1);face(panes,P(t,0,3.44),P(c,0,3.44),P(c,1,3.44),P(t,1,3.44));for(const d of [.25,.75])bar(lamp,P((i+d)/(n+1),.2,3.3),P((i+d)/(n+1),.8,3.3),.05,.06);}};
    canopy([-83,372.7],[-46.6,369.7],-4.2,5,[-79.2,-72.7,-67.6,-61.6,-55.6,-49.4]);canopy([-46.6,369.7],[-6,367.5],-3.4,7);canopy([-46.5,373.6],[-19.6,371.5],-3.1,4);
    // The floor of the area `tst` lies at 0 and would cover them: a lid sets the mark at which it leaves dots out (ground/surface.js,
    // ground/sunk.js). Looking straight down the map cuts off all that is below 0; then the lid itself, in the grey of the road, is what is seen.
    {const at=[];for(const {ring:[a,b,c,d]} of sunk)for(const p of [a,b,c,a,c,d])at.push(p[0],.02,p[1]);const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(at,3));g.computeVertexNormals();
      const lid=new T.Mesh(g,stone("#4f4d49",.95,{depthWrite:false,stencilWrite:true,stencilRef:128,stencilWriteMask:128,stencilFunc:T.AlwaysStencilFunc,stencilZPass:T.ReplaceStencilOp}));lid.name="museum_edge_lid";lid.renderOrder=-10.5;E.add(lid);}
    for(const [m,a] of sheets){const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(a,3));g.computeVertexNormals();const o=new T.Mesh(g,m);o.name="museum_edge";E.add(o);}
  }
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
  const north=[[-190,-56],[-163,-64],[-82,-75]];
  path(road,north,-.005,13.1,.115);
  for(const dz of [5.72,5.94,-5.72,-5.94])path(ochre,north.map(([x,z])=>[x,z+dz]),.061,.097,.025);
  for(let x=-166;x<-84;x+=6.48){
    const z=x<-163?-56-.296*(x+190):-64-.136*(x+163);
    box(paint,x,.061,z,3.22,.025,.132,.077);
  }
  const ring=(x,z,w,d)=>Array.from({length:24},(_,i)=>[x+w*Math.cos(i*pi/12),z+d*Math.sin(i*pi/12)]);
  // Beds: kerb and earth. In the viewer the shared kit grows what stands in them.
  const grown=!atlas&&window.HK_PROPS?.grove?window.HK_PROPS.grove({group:root,seed:"tst"},"close"):null;
  function tree(x,z,h,kind="camphor"){hk.contact(root,x,.06,z,h*1.1,h,.65);grown?.tree(x,0,z,h,{kind,spread:h*.8,seed:Math.round(x+z)&7});}
  for(const {ring:outline,trees} of window.tstBeds){
    slab(kerb,outline,-.084,.26);
    const mid=outline.reduce((a,[x,z])=>a.add(v(x,0,z)),v(0,0,0)).divideScalar(outline.length),inner=outline.map(([x,z])=>[.934*x+.066*mid.x,.934*z+.066*mid.z]);
    slab(grass,inner,.262,.284);
    if(!atlas)for(const q of trees)tree(...q);
    grown?.shrubs([...inner,inner[0]].map(([x,z])=>[x+(mid.x-x)*.08,.27,z+(mid.z-z)*.08]),{height:.8,kind:"green",seed:3});
  }
  // The road opens towards the junction with Canton Road.
  slab(road,[[-80.4,-85.1],[-83.2,-84.3],[-83.2,-66.9],[-98.2,-64.5],[-87.2,-52.5],[-77.6,-49.5],[-77,-56.9]],-.075,.042);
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
  for(const [x,z] of [[-102,14],[-87,16],[-78,20],[83,23],[77,53],[221,-29]])beacon(x,-low(x,z),z,0);
  // Keep pedestrian groups clear of the stair openings and tactile route.
  const clothes=[iron,timber,ochre,white,glass,rose,stone("#344259"),stone("#9b5146")];
  const skin=stone("#c99672"),hair=stone("#302824"),float=stone("#ce4b24");
  const head=new T.IcosahedronGeometry(1,1),hoop=new T.TorusGeometry(.304,.073,8,24);
  function walker(x,y,z,a,pose){
    y-=low(x,z);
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
  for(const [x,z] of [[-56,18],[-20,40],[184,34],[52,-45],[-81,-25],[-21,-43],...atlas?[]:[[106,-2],[137,-39],[192,-39]]]){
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
  if(!atlas){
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
  }
  // Salisbury Road and the streets north of it are in the area `tst` (ground/tst-salisbury.js), measured kerb by kerb.
  // Salisbury Garden and the link from the museum apron to Victoria Dockside.
  // Continue the stone apron to the boardwalk at the KUBE court.
  const eastCourt=[[456,-17],[516,-31],[565,-79],[597,-79],[551,-15],[532,2],[456,6]];
  slab(paving,eastCourt,-2.65,.017,wall);
  rail([[460,6],[530,2]],.017,true);
  path(granite,[[459,4],[526,-1],[549,-20],[593,-73]],.033,1.57,.034);
  // Salisbury Garden is in the area `tst` as well (ground/tst-garden.js). The viewer has its outlines: lawn, pavilion, the two service blocks, trees.
  if(!atlas){
    const at=ps=>ps.map(([x,z])=>[x+203.807,z-384.512]);
    slab(kerb,at([[69.4,344],[66.3,354],[67.3,367.1],[71.5,378],[77,385],[81,386.2],[85,385],[91.4,376],[94.3,361],[91.6,347],[89.6,342.8],[81.6,345],[72.8,344.4]]),0,.3);
    slab(grass,at([[70,345],[67,354],[68,367],[72,377.4],[77.4,384.3],[81,385.4],[84.6,384.3],[90.7,375.7],[93.5,361],[91,347.6],[89.2,343.7],[81.6,345.8],[73,345.2]]),.3,.42);
    slab(panes,ring(282.1,-60.4,11.6,8.3),.1,8.4);slab(zinc,ring(282.1,-60.4,13.9,10.4),8.5,9.1);
    for(const [ps,h] of [[[[40.3,309.6],[51.8,308.9],[52.2,314.8],[54.4,314.6],[55.1,327.4],[43,328]],4.9],[[[106.6,313.1],[108.4,308.9],[111.6,308.7],[114.2,331.7],[106.4,332.2]],7.9]]){slab(timber,at(ps),0,h*.5);slab(white,at(ps),h*.5,h);}
    for(const [x,z,h] of [[34.4,301.5,8],[35.6,307.6,8.4],[35,314.4,7.6],[36.8,321,8],[34.6,327.4,7.4],[17,322,7.6],[17.8,341,8],[47,346,6.4],[52,351,6.2],[98,316,7],[101.6,320,7.4],[102.6,328.6,7]])tree(x+203.807,z-384.512,h,"terminalia");
    for(const [x,z] of [[108,352],[114,358],[108,366],[122,346],[130,340],[139,336],[140,346],[168,334],[168,346]])tree(x+203.807,z-384.512,9.5);
  }
  rail([[272.89,45.46],[310.1,2.16],[309.7,-3.78],[324.81,-4.73],[329.98,60.59]],0,true);
  for(let i=0;i<9;i++){
    const x=249+i*2.38;
    for(let j=0;j<4;j++)box(timber,x,.49,40.41+.159*j,2.24,.089,.121);
    for(const s of [-1,1])box(iron,x+s*.84,.21,40.64,.111,.47,.58);
  }
  for(let x of [145,150,155,161,194,201,207]){
    const z=55-(x-145)*.084;
    if(x%2)seat(x,0,z+1.69,.076);
  }
  for(let i=0;i<45;i++){
    const x=135+rand()*98,z=58-(x-145)*.076+rand()*1.8;
    walker(x,0,z,pi*(i%2+.5),0);
  }
  for(let x of [123,125,128,142,165,171,177,191,193,195,206,211,220,227,242]){
    walker(x,0,-8.5+rand()*5,pi*.74,1);
  }
  grown?.plant("tst");
  if(!atlas)for(const [x,z,h] of [[80,-41,13.61],[82,3,10.41]]){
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
    // Its buses and taxis are plain boxes, for the pier's own viewer. On the map those of the terminus and of Salisbury Road are the shared ones
    // (ground/tst-traffic.js, in the metres of the area `tst`); they arrive after the ground, which stands without them.
    // Its asphalt takes the warm grey of the streets it runs into.
    const boxes=[];traffic.traverse(o=>{if(/^star_ferry_(bus_terminus_vehicle|taxi)$/.test(o.name))boxes.push(o);for(const m of [o.material].flat())if(m?.color?.getHexString()==="848a89")m.color.set("#7f7a72");});for(const o of boxes)o.removeFromParent();
    const cars=new T.Group();cars.name="street_traffic";cars.position.set(203.807,-.38,-384.512);root.add(cars);
    Promise.all([window.HK_LOADER.loadProps(["bus","taxi"],"map"),window.HK_LOADER.files(window.HK_STREETS.flatMap(s=>s.planting??[]).filter(f=>/tst-traffic/.test(f)))]).then(()=>{
      const all=window.buildStreetTraffic("tst");all.traverse(o=>{if(o.isMesh&&!o.renderOrder&&!o.material.transparent)o.renderOrder=-6;});cars.add(all);cars.updateMatrixWorld(true);
    }).catch(error=>console.warn("車輛未能載入",error));
    // The Sheraton lays an unseen sheet over the ground round it (renderOrder -5): whatever is low is drawn before it.
    root.traverse(o=>{if(o.isMesh&&!o.renderOrder&&![o.material].flat().some(m=>m.transparent))o.renderOrder=-6;});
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
