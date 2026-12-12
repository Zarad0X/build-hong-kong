window.buildBankOfChina = function buildBankOfChina() {
  const T = window.THREE;
  const tower = new T.Group();
  // 52 m square and overall height follow the architect and owner.
  // Section drawing and axonometry guide approximate intermediate sloping cuts.
  const spec = {
    side: 52, podium: 15, top: 315, antenna: 367.4,
    cuts: [
      {name:"north_shaft", edge:86, apex:115, tint:0x4c7892},
      {name:"east_shaft", edge:202, apex:230, tint:0x396986},
      {name:"south_shaft", edge:286, apex:315, tint:0x6896af},
      {name:"west_shaft", edge:143, apex:172, tint:0x547b94},
    ]
  };
  const mat = (color, roughness=.65) => new T.MeshStandardMaterial({color,roughness});
  const aluminium = mat(0xd7e1e3,.38);
  const roofMat = mat(0x7094a9,.56);
  const granite = mat(0xa9a39c);
  const plinth = mat(0x8d9a9f,.87);
  const darkGlass = mat(0x3d5967,.36);
  const water = mat(0x326d7a,.32);
  const units = new T.BoxGeometry(1,1,1);
  const up = new T.Vector3(0,1,0);
  function addBox(parent,name,size,pos,material) {
    const mesh = new T.Mesh(units,material);
    mesh.name = name;
    mesh.scale.set(...size);
    mesh.position.set(...pos);
    parent.add(mesh);
    return mesh;
  }
  function bar(parent,a,b,material,w=1.4,depth=.65) {
    const d = b.clone().sub(a);
    if (d.lengthSq()<1e-5) return;
    const mesh = addBox(parent,"frame_member",[w,d.length(),depth],a.clone().lerp(b,.5).toArray(),material);
    mesh.quaternion.setFromUnitVectors(up,d.normalize());
  }
  function polygon(parent,name,points,material,uv) {
    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position",new T.Float32BufferAttribute(points.flatMap(p=>p.toArray()),3));
    if (uv) geometry.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    geometry.setIndex(points.length===4?[0,1,2,0,2,3]:[0,1,2]);
    geometry.computeVertexNormals();
    const mesh = new T.Mesh(geometry,material);
    mesh.name=name;
    parent.add(mesh);
    return mesh;
  }
  const v=(x,y,z)=>new T.Vector3(x,y,z);

  function glassMaterial(tint) {
    const tex=document.createElement("canvas");
    tex.width=512; tex.height=512;
    const ctx=tex.getContext("2d");
    for (let row=0;row<16;row++) {
      for (let col=0;col<16;col++) {
        const shade=106 + ((97*row+71*col+19*row*col)%24);
        ctx.fillStyle=`rgb(${shade},${shade+20},${shade+31})`;
        ctx.fillRect(col*32,row*32,32,32);
      }
      ctx.fillStyle="#263d4d";
      ctx.fillRect(0,row*32,512,2.6);
    }
    ctx.fillStyle="#38596b";
    for (let col=0;col<16;col++) ctx.fillRect(col*32,0,2.1,512);
    const texture=new T.CanvasTexture(tex);
    texture.wrapS=texture.wrapT=T.RepeatWrapping;
    texture.colorSpace=T.SRGBColorSpace;
    texture.anisotropy=Math.min(8,8);
    return new T.MeshStandardMaterial({color:tint,map:texture,roughness:.41,side:T.DoubleSide});
  }

  // SDK-style building elements. All shafts share the same plan and facade routines.
  function facade(parent,a,b,ya,yb,base,material,outer) {
    const length=b.distanceTo(a);
    const normal=new T.Vector3(b.z-a.z,0,a.x-b.x).normalize();
    const point=(t,y,offset=0)=>a.clone().lerp(b,t).setY(y).addScaledVector(normal,offset);
    const topAt=t=>ya+(yb-ya)*t;
    polygon(parent,"curtain_wall",[point(0,base),point(1,base),point(1,yb),point(0,ya)],material,
      [0,base/64,length/52,base/64,length/52,yb/64,0,ya/64]);
    for (const t of [0,1]) bar(parent,point(t,base,.24),point(t,topAt(t),.24),aluminium,outer?2.65:1.4,1.16);
    bar(parent,point(0,ya,.23),point(1,yb,.23),aluminium,1.65,.9);

    function clippedBrace(t0,y0,t1,y1) {
      const d0=topAt(t0)-y0, d1=topAt(t1)-y1;
      if (d0<0&&d1<0) return;
      if (d0<0 || d1<0) {
        const factor=d0/(d0-d1);
        const cutT=t0+(t1-t0)*factor,cutY=y0+(y1-y0)*factor;
        if (d0<0) {t0=cutT;y0=cutY;} else {t1=cutT;y1=cutY;}
      }
      bar(parent,point(t0,y0,.28),point(t1,y1,.28),aluminium,outer?1.65:1.16,.88);
    }
    const pitch=outer?55:56;
    const start=outer?base:base+27.5;
    for (let y=start;y<Math.max(ya,yb);y+=pitch) {
      clippedBrace(0,y,1,y+pitch);
      clippedBrace(1,y,0,y+pitch);
    }
  }

  const half=spec.side/2;
  const corners=[v(-half,0,-half),v(half,0,-half),v(half,0,half),v(-half,0,half)];
  const center=v(0,0,0);
  const shafts=spec.cuts.map((cut,i)=>{
    const a=corners[i], b=corners[(i+1)%4];
    const group=new T.Group();
    group.name=cut.name;
    const glass=glassMaterial(cut.tint);
    facade(group,a,b,cut.edge,cut.edge,spec.podium,glass,true);
    facade(group,b,center,cut.edge,cut.apex,spec.podium,glass,false);
    facade(group,center,a,cut.apex,cut.edge,spec.podium,glass,false);
    const top=polygon(group,"sloped_roof",[
      b.clone().setY(cut.edge),a.clone().setY(cut.edge),center.clone().setY(cut.apex)
    ],roofMat);
    top.material.side=T.DoubleSide;
    tower.add(group);
    return { group, direction:a.clone().add(b).normalize() };
  });
  const tallest=shafts[2].group;
  for (const x of [-7.2,7.2]) {
    bar(tallest,v(x,300,9),v(x,329,9),aluminium,1.05,.98);
    bar(tallest,v(x,329,9),v(x,spec.antenna,9),aluminium,.54,.54);
  }
  bar(tallest,v(-7.2,327,9),v(7.2,327,9),aluminium,.83,.62);
  bar(tallest,v(-7.2,315,9),v(7.2,327,9),aluminium,.70,.60);

  const base=new T.Group();
  base.name="schematic_entrance_plaza";
  addBox(base,"promenade",[74,2.7,72],[0,-1.3,0],plinth);
  addBox(base,"podium",[53.2,15,53.2],[0,7.5,0],granite);
  for (const angle of [0,Math.PI/2,Math.PI,3*Math.PI/2]) {
    const row=new T.Group();
    row.rotation.y=angle;
    base.add(row);
    for (let i=-5;i<=5;i++) {
      addBox(row,"lobby_glazing",[3.2,7.4,.46],[4.2*i,6,26.8],darkGlass);
      addBox(row,"clerestory",[3.2,2.45,.4],[4.2*i,12.1,26.82],darkGlass);
    }
    addBox(row,"cornice",[53.8,.65,1.6],[0,15.0,26.5],aluminium);
  }
  for (const sign of [-1,1]) {
    polygon(base,"reflecting_pool",[
      v(sign*27,.075,22),v(sign*36,.075,22),v(sign*36,.075,-25)
    ],new T.MeshStandardMaterial({color:water.color,roughness:.32,side:T.DoubleSide}));
  }
  for (let i=0;i<6;i++) {
    addBox(base,"entry_step",[24,.18,1.45],[0,.09+i*.17,36-i*1.39],granite);
  }
  tower.add(base);

  tower.userData.setSeparation = amount => {
    for (const {group,direction} of shafts) group.position.copy(direction).multiplyScalar(amount * 42);
  };
  return tower;
};
