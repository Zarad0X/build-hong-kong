// 梳士巴利道和天星碼頭巴士總站的巴士、的士。車款是香港共用零件（docs/props.md 的 bus、taxi）；位置在量得的行車線中間，車頭順着行車方向。
// 停在哪裏、哪一款車是佈置，不是某一刻的記錄：照片只說明這條路常見這幾種車（2020-05-09、2021-07-22、2022-05-04、2022-10-26）。
(()=>{
const HP=Math.PI/2,road=(x,z,turn,kind)=>({x:x-203.807,z:z+384.512,y:.01,turn:turn-HP,kind}),stand=(x,z,turn,kind)=>({x,z,y:.4,turn,kind});
// Distant copies share one paint for each kind of car; close up every car is one of its own.
const KINDS={taxi:["taxi",{livery:"red",seed:3}],kmb:["bus",{model:"e500mmc-12",livery:"kmb",seed:7,ad:2}],red:["bus",{model:"e500mmc-12",livery:"kmb-red",seed:12,ad:0}],city:["bus",{model:"e500mmc-12",livery:"citybus",seed:21,ad:0}]};
(window.HK_STREET_TRAFFIC??={}).tst={kinds:KINDS,cars:[
  road(-36.2,-91.4,1.807,"taxi"),road(163.8,-118.7,1.656,"kmb"),road(-1.2,-94.1,1.732,"taxi"),road(93.8,-102.9,1.631,"taxi"),road(289.8,-124.3,1.639,"red"),road(141.8,-111.2,1.625,"taxi"),road(271.8,-115.8,1.622,"taxi"),road(453.8,-158.6,1.827,"taxi"),
  road(82.8,-88.8,-1.492,"kmb"),road(262,-105.1,-1.5,"taxi"),road(169.8,-95.3,-1.528,"taxi"),road(273.8,-97.7,-1.511,"kmb"),road(133.8,-97.6,-1.543,"taxi"),road(13.8,-86.2,-1.45,"taxi"),road(399.8,-107.9,-1.387,"city"),road(435.8,-122.5,-1.26,"taxi"),
  stand(-343.5,340.6,-2.319,"kmb"),stand(-330.8,340.4,-2.263,"red"),stand(-319.7,342.1,-2.238,"kmb"),stand(-313.4,349.8,-2.204,"city"),stand(-311.2,376.6,-2.014,"taxi"),stand(-315.6,381,-1.995,"taxi")]};

// Copies of the distant car, drawn together kind by kind; a car within `reach` metres of the eye is built in full, at most `most` of them.
window.buildStreetTraffic=(id,{reach=45,most=4}={})=>{
  const {kinds,cars}=window.HK_STREET_TRAFFIC[id],T=window.THREE,root=new T.Group(),P=window.HK_PROPS,UP=new T.Vector3(0,1,0);root.name="street-traffic";
  const place=c=>new T.Matrix4().compose(new T.Vector3(c.x,c.y,c.z),new T.Quaternion().setFromAxisAngle(UP,c.turn),new T.Vector3(1,1,1));
  const far=Object.entries(kinds).map(([kind,[prop,options]])=>{
    const own=cars.filter(c=>c.kind===kind);if(!own.length)return null;
    const one=P[prop](options,"map"),parts=[],m=new T.Matrix4();one.updateMatrixWorld(true);
    one.traverse(o=>{if(!o.isMesh)return;const poses=[];for(let k=0;k<(o.isInstancedMesh?o.count:1);k++){const at=o.matrixWorld.clone();if(o.isInstancedMesh){o.getMatrixAt(k,m);at.multiply(m);}poses.push(at);}
      const copy=new T.InstancedMesh(o.geometry,o.material,own.length*poses.length);copy.name="street-traffic";copy.renderOrder=o.renderOrder;root.add(copy);parts.push([copy,poses]);});
    const set=list=>{for(const [mesh,poses] of parts){list.forEach((c,i)=>poses.forEach((p,k)=>mesh.setMatrixAt(i*poses.length+k,m.multiplyMatrices(place(c),p))));mesh.count=list.length*poses.length;mesh.visible=mesh.count>0;mesh.instanceMatrix.needsUpdate=true;}};
    set(own);for(const [mesh] of parts)mesh.computeBoundingSphere();return {kind,own,set};
  }).filter(Boolean);
  let shown="";
  root.userData.update=(at,allowed)=>{
    const near=allowed?cars.filter(c=>Math.hypot(at.x-c.x,at.y-c.y,at.z-c.z)<reach).sort((a,b)=>Math.hypot(at.x-a.x,at.z-a.z)-Math.hypot(at.x-b.x,at.z-b.z)).slice(0,most):[],key=near.map(c=>cars.indexOf(c)).sort().join();
    if(key===shown)return;shown=key;
    for(const c of near)if(!c.full){const [prop,options]=kinds[c.kind];c.full=P[prop]({...options,seed:options.seed+cars.indexOf(c)*13},"mapExterior");c.full.position.set(c.x,c.y,c.z);c.full.rotation.y=c.turn;root.add(c.full);c.full.updateMatrixWorld(true);}
    for(const c of cars)if(c.full)c.full.visible=near.includes(c);
    for(const f of far)f.set(f.own.filter(c=>!near.includes(c)));
  };
  return window.HK_STREET_TRAFFIC[id].root=root;
};
})();
