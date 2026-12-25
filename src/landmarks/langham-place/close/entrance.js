// The Argyle Street entrance close up: lamps in the curved black glass, the emblem and its letters, doors and lintel,
// the two corner shops (2019-07, 2021-03, 2022: refs 24, 25, 47). No shop names or advertisements are copied.
window.langhamPlaceEntrance=(kit,S)=>{
  const {T,hk,base,mat,metal,box,tube,beam}=kit,{ENT,funnel,repeatTex,darkMetal,shopGlass,officeColumn,uplightGlow,goldMonogram}=S,rot=-Math.PI/4;
  const at=(m,w,h,d,u,o,y,ry=rot)=>box(base,m,...ENT(u,o,y),w,h,d,ry);
  // The hall seen through the doors.
  const lobbyDepthMap=repeatTex(1024,384,(c,W,H)=>{
    // A deep hall seen through the doors: dark ceiling with rows of lights, shop fronts receding on both sides.
    const r=hk.rng(200480);c.fillStyle="#2a2420";c.fillRect(0,0,W,H);
    const X=W/2,Y=H*.52,at=(x,y,d)=>[X+(x-X)*d,Y+(y-Y)*d];
    const quad=(p,f)=>{c.fillStyle=f;c.beginPath();p.forEach((q,i)=>c[i?"lineTo":"moveTo"](...q));c.fill();};
    quad([at(0,H,1),at(W,H,1),at(W,H,.2),at(0,H,.2)],"#8d7a63");quad([at(0,0,1),at(W,0,1),at(W,0,.2),at(0,0,.2)],"#191614");
    for(const e of [0,W])for(let k=0;k<6;k++){const a=1-k*.14,b=a-.115;quad([at(e,H*.94,a),at(e,H*.94,b),at(e,H*.16,b),at(e,H*.16,a)],["#c9a877","#8f6f4d","#d8c5a5","#6f6358","#b98f5c","#e0cfae"][(k+(e?3:0))%6]);
      for(let j=0;j<4;j++)quad([at(e,H*(.3+j*.16),a-.01),at(e,H*(.3+j*.16),b+.01),at(e,H*(.35+j*.16),b+.01),at(e,H*(.35+j*.16),a-.01)],`rgba(${40+r()*120|0},${40+r()*70|0},${40+r()*60|0},.75)`);}
    quad([at(0,H,.2),at(W,H,.2),at(W,0,.2),at(0,0,.2)],"#d9bb86");
    for(let k=0;k<7;k++)for(let i=0;i<5;i++){const [x,y]=at(W*(.18+i*.16),H*.04,1-k*.12);c.fillStyle="#fff2d4";c.beginPath();c.ellipse(x,y,9*(1-k*.12),4*(1-k*.12),0,0,7);c.fill();}
  });
  const argyleLobbyMat=new T.MeshStandardMaterial({
    color:0xffffff, map:lobbyDepthMap, roughness:0.42, metalness:0.04,
    emissive:0xffd896, emissiveMap:lobbyDepthMap, emissiveIntensity:0.68
  });
  const uv=S.uvCollector(base,argyleLobbyMat);uv.ubox(-31.05,2.22,71.25,11.6,4.44,0.34,rot,11.6,4.44);uv.finish();
  // Lamps let into the curve, nine rows deep at the front and thinning towards the doors.
  for(const [t,n] of [[.10,7],[.26,6],[.42,6],[.58,5]]){const f=funnel(t),e=funnel(t+.04);
    for(let i=0;i<n;i++){const u=((i+.5)/n*2-1)*f.w*.82+(t*10%2-.8)*.3,p=ENT(u,f.d+.05,f.y-.07),q=new T.Mesh(new T.CylinderGeometry(.11,.11,.06,12),uplightGlow);
      q.position.set(...p);q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...ENT(0,f.d-e.d+0,0)).sub(new T.Vector3(...ENT(0,0,0))).setY(0).normalize().multiplyScalar(e.y-f.y).add(new T.Vector3(0,f.d-e.d,0)).normalize());base.add(q);}}
  // Mullions of the door wall and the row of doors.
  for(const u of [-6.6,-3.9,3.9,6.6]) at(darkMetal,.16,10.2,.34,u,-.3,5.1);
  for(const u of [-1.3,1.3]) at(darkMetal,.08,5.8,.16,u,-.34,7.3);
  for(const y of [7.0,10.1]) at(darkMetal,13.4,.12,.22,0,-.3,y);
  at(darkMetal,13.4,.5,.4,0,-.2,4.22);
  for(const u of [-5.25,5.25]){at(shopGlass,2.5,4.0,.08,u,-.3,2.0);at(darkMetal,2.5,.08,.14,u,-.3,2.9);}
  for(const u of [-3.1,3.1]){at(shopGlass,1.35,3.1,.05,u,.35,1.6,rot+Math.sign(u)*1.25);tube(base,officeColumn,...ENT(u*.93,.8,1.3),.022,1.1,.022,8);}
  at(darkMetal,7.8,.1,.2,0,-.3,3.2);at(shopGlass,7.8,.85,.06,0,-.3,3.65);
  // ---- Emblem in four pieces, letters straight under it.
  const night=[],bronze=mat(0x8f6a45,.42,.45);hk.satin(bronze,.2);
  const emblem=(parent,gold,mid,x,y,z,ry,k,dz)=>{if(!window.lpMonogram)return;const g=window.lpMonogram(T),uvs=g.attributes.uv,ix=g.index.array,a=[],b=[];
    for(let i=0;i<ix.length;i+=3)(uvs.getX(ix[i])>1.001?b:a).push(ix[i],ix[i+1],ix[i+2]);
    // One mesh, two materials: the wedge in the middle is darker.
    g.setIndex([...a,...b]);g.clearGroups();g.addGroup(0,a.length,0);g.addGroup(a.length,b.length,1);
    const o=new T.Mesh(g,[gold,mid]);o.position.set(x,y,z);o.rotation.y=ry;o.scale.set(k,k,k*dz);parent.add(o);};
  const make=window.langhamPlaceSigns(T);
  const words=(parent,face,side,right,y,ry,h,depth,stroke=.17)=>{for(const [t,yy] of [["LANGHAM",0],["PLACE",-1.12]]){const g=make(t,{depth:depth/h,wide:1.0,stroke});
      const c=Math.cos(ry),s=Math.sin(ry),o=new T.Mesh(g,[face,side]);g.clearGroups();
      // Front faces take one material, the sides the other.
      const n=g.attributes.normal,F=[],R=[];for(let i=0;i<n.count;i+=3)(Math.abs(n.getZ(i))>.5?F:R).push(i,i+1,i+2);
      g.setIndex([...F,...R]);g.addGroup(0,F.length,0);g.addGroup(F.length,R.length,1);
      o.position.set(right[0]-c*g.width*h,y+yy*h,right[2]+s*g.width*h);o.rotation.y=ry;o.scale.setScalar(h);parent.add(o);}};
  emblem(base,goldMonogram,bronze,...ENT(0,.9,11.55),rot,.95,1);
  const silver=metal(0xc9cccd,.28),shade=mat(0x2b2f33,.45,.4);
  {const p=ENT(2.42,1.0,8.28);words(base,silver,silver,p,8.28,rot,.86,.46,.21);words(base,shade,shade,p,8.28,rot,.86,.49,.095);
    // The photograph shows the letters as bright outlines round a dark face.
    for(const y of [8.2,7.24]) at(darkMetal,4.9,.05,.5,0,.95,y);}
  // Shanghai Street: the same emblem in off-white stone, dark letters under it over the dark stones (2025-11-07).
  {const x=-6.0,z=36.8,pale=mat(0xcfc9c2,.62,.05),grey=mat(0xb7aeaa,.62,.05);
    box(kit.body,S.graniteDark,-6.12,8.7,z,.14,2.0,7.6);emblem(kit.body,pale,grey,x,11.6,z,Math.PI/2,.80,1.15);
    words(kit.body,mat(0x9a9791,.5,.2),mat(0x3f4346,.5,.3),[x,0,z-2.05],8.95,Math.PI/2,.72,.55);}
  // ---- The two banners of the restaurant upstairs hang from the curve (refs 24, 25, 47).
  for(const u of [-6.3,6.3]){const map=hk.canvas(192,448,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#8a744f");g.addColorStop(.5,"#ab9264");g.addColorStop(1,"#7a6543");c.fillStyle=g;c.fillRect(0,0,W,H);
      c.fillStyle="#1e1710";c.textAlign="center";c.textBaseline="middle";c.font="600 78px 'Noto Serif CJK TC','Songti TC',serif";["八","月","花"].forEach((t,i)=>c.fillText(t,W/2,H*(.22+i*.25)));});
    const m=new T.MeshStandardMaterial({map,roughness:.6,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.25}),q=new T.Mesh(new T.PlaneGeometry(1.15,2.7),m);night.push({mat:m});
    q.position.set(...ENT(u,3.6,14.6));q.rotation.y=rot;base.add(q);}
  // ---- Lintel: number, name and street in small letters either side of the large name (ref 47).
  {const map=hk.canvas(2560,150,(c,W,H)=>{c.fillStyle="#17191d";c.fillRect(0,0,W,H);c.fillStyle="#e4dfd2";c.textBaseline="middle";c.textAlign="center";
      c.font="600 92px 'PingFang TC','Noto Sans CJK TC',sans-serif";c.fillText("朗豪坊",W*.31,H*.52);
      c.font="600 88px 'Helvetica Neue','Liberation Sans',sans-serif";c.fillText("LANGHAM PLACE",W*.555,H*.54,W*.32);
      c.font="500 46px 'PingFang TC','Noto Sans CJK TC',sans-serif";c.fillText("亞皆老街8號",W*.13,H*.56);
      c.font="500 46px 'Helvetica Neue','Liberation Sans',sans-serif";c.fillText("8 Argyle Street",W*.85,H*.57);});
    map.anisotropy=8;const m=new T.MeshStandardMaterial({map,roughness:.5,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.35}),q=new T.Mesh(new T.PlaneGeometry(7.7,.45),m);night.push({mat:m});
    q.position.set(...ENT(0,.02,4.22));q.rotation.y=rot;base.add(q);}
  return night;
};
