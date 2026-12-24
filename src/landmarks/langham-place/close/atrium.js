// The hall behind the glass of both streets, as far as it can be seen from outside, from the bridges and from above:
// brown-green polished marble, white lattice masts, two leaf-clad pillars that open into bent steel tubes, a white
// round desk, escalators, stone galleries with shopfronts (refs 13, 14, 15, 44). No floor numbers, no names.
window.langhamPlaceAtrium=(kit,S)=>{
  const {T,hk,body,mat,metal,box,tube,beam}=kit,{MALL,officeGlass,officeColumn,darkMetal,brazilGranite,uplightGlow,eyes,LP}=S,PI=Math.PI;
  const tubeGeo=new T.CylinderGeometry(1,1,1,8,1,true),pipes=[],steel=mat(0xc7cbc9,.42,.25);
  const round=(a,b,r)=>{const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=d.length(),m=new T.Object3D();
    m.scale.set(r,l,r);m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());m.updateMatrix();pipes.push(m.matrix.clone());};
  const path=(pts,r)=>{for(let i=0;i+1<pts.length;i++)round(pts[i],pts[i+1],r);};
  // Lattice masts behind the glass: one stout post, one slim one, zigzag bracing.
  const eave=(side,z)=>MALL.at(side<0?.9:.1,z).low-.6,F=15.52;
  for(const side of [-1,1]){
    const xo=side<0?-36.3:-9.9,xi=side<0?-34.0:-12.2,zs=side<0?[-5.5,1.5,8.5,15.5,22.5,27.5]:[-9.5,-1,7.5,16,24.5,33,40.5];
    for(const z of zs){const y0=5.4,y1=eave(side,z),n=Math.round((y1-y0)/4.2);
      round([xi,y0,z],[xi,y1,z],.30);round([xo,y0,z],[xo,y1,z],.16);
      for(let k=0;k<n;k++){const a=y0+(y1-y0)*k/n,b=y0+(y1-y0)*(k+1)/n;round(k%2?[xo,a,z]:[xi,a,z],k%2?[xi,b,z]:[xo,b,z],.11);round([xo,b,z],[xi,b,z],.08);}}
    for(let k=0;k+1<zs.length;k++)for(let y=12;y<eave(side,Math.max(zs[k],zs[k+1]))-2;y+=9.5){round([xi,y,zs[k]],[xi,y,zs[k+1]],.14);round([xi,y,zs[k]],[xi,y+9.5,zs[k+1]],.09);}
  }
  // Floor of the hall.
  const marble=mat(0x4f463a,.22,.05);
  hk.shader(marble,"lp-marble",`vec2 q=hkPos.xz;vec2 s=vec2(1.2),g=q/s,d=min(fract(g),1.-fract(g))*s;vec2 id=floor(g);float a=lpV(q*1.1+lpV(q*2.3+lpH(id)*9.)*2.6),v=1.-smoothstep(0.,.06,abs(a-.5));
    vec3 c=mix(vec3(.70,.72,.60),vec3(1.02,.90,.76),smoothstep(.25,.75,lpV(q*.6+lpH(id)*5.)));c=mix(c,vec3(1.9,1.75,1.45),v*.10);float strip=step(abs(q.x+23.),.55);
    outgoingLight*=mix(c,vec3(2.3,2.3,2.2),strip)*(1.-.4*(1.-smoothstep(.004,.02,min(d.x,d.y))));
    // Polished: sky and the white masts stand in it as upright streaks.
    vec3 ray=lpRay(),rr=reflect(ray,vec3(0.,1.,0.));float az=atan(rr.x,rr.z),mast=smoothstep(.62,.8,lpV(vec2(az*14.,q.x*.15+q.y*.1)));
    outgoingLight+=step(.5,lpN.y)*(lpSky(rr)*vec3(.62,.52,.40)+vec3(.62,.56,.46)*mast*mast)*(.05+.24*pow(1.-abs(ray.y),3.))*hkStrength;`,eyes,LP);
  // The hall floor leaves a well along Shanghai Street, so that both bridges come in under the open height (ref 40).
  const well=[-15,-9.5,-4,26];
  box(body,marble,-25.75,F-.03,13,21.5,.06,59);for(const [z,d] of [[-10.25,12.5],[34.25,16.5]])box(body,marble,-12.25,F-.03,z,5.5,.06,d);
  box(body,S.skybridgeGlass,well[0],F+.55,11,.05,1.1,30);box(body,darkMetal,well[0],F+1.12,11,.09,.07,30);
  for(const z of [well[2],well[3]]){box(body,S.skybridgeGlass,-12.25,F+.55,z,5.5,1.1,.05);box(body,darkMetal,-12.25,F+1.12,z,5.5,.07,.09);}
  box(body,marble,-23,5.24,-2,27,.06,90);
  // Both stop behind the stone wall; only the doorways reach the bridges.
  box(body,marble,-21.7,6.90,20,28.4,.1,43);box(body,marble,-6.2,6.90,22.04,2.6,.1,4.5);
  box(body,marble,-20.7,12.10,-2.7,30.4,.1,11.6);box(body,marble,-5.1,12.10,-.7,.8,.1,4.5);
  box(body,darkMetal,-20.7,11.9,-2.7,30.4,.3,11.6);box(body,S.skybridgeGlass,-20.7,12.7,3.05,30.4,1.1,.05);
  // Two pillars clad in leaves; the tubes inside them spread and curl overhead.
  const leaf=mat(0x24402a,.8),r=hk.rng(1305),leaves=[];
  for(const [x,z,h,R] of [[-28.6,9.5,7.2,1.7],[-17.6,21.5,6.4,1.5]]){
    const g=new T.Mesh(new T.CylinderGeometry(R*1.32,R*.92,h,22),mat(0x15231a,.95));g.position.set(x,F+h/2,z);body.add(g);
    for(let i=0;i<900;i++){const a=r()*2*PI,t=r(),q=new T.Object3D(),k=R*(.92+.4*t)+.02+r()*.09;q.position.set(x+k*Math.cos(a),F+t*h,z+k*Math.sin(a));q.rotation.set(r()*1.2-.6,PI/2-a+r()*1.4-.7,r()*6);q.scale.setScalar(.13+r()*.13);q.updateMatrix();leaves.push(q.matrix.clone());}
    for(let i=0;i<18;i++){const a=i/18*2*PI+r()*.2,o=R*.7,s=3.2+r()*3.2,up=5+r()*4,pts=[];
      for(let k=0;k<=9;k++){const t=k/9,b=a+t*t*(1.1+r()*.05)*(i%2?1:-1),k2=o+s*Math.pow(t,2.2);pts.push([x+k2*Math.cos(b),F+h-.4+up*Math.sin(t*PI*.62),z+k2*Math.sin(b)]);}path(pts,.07);}
    for(let j=0;j<5;j++){const y=F+h+1+j*1.05,k=R*(1.1+j*.32),pts=[];for(let i=0;i<=16;i++){const a=i/16*2*PI*.86+j*1.3;pts.push([x+k*Math.cos(a),y+.35*Math.sin(a*2+j),z+k*Math.sin(a)]);}path(pts,.05);}
  }
  {const g=new T.PlaneGeometry(1,.8,1,1),m=new T.InstancedMesh(g,leaf,leaves.length),c=new T.Color();leaf.side=T.DoubleSide;leaves.forEach((q,i)=>{m.setMatrixAt(i,q);const k=.55+r()*.9;m.setColorAt(i,c.setRGB(k*(.8+r()*.4),k,k*.8));});m.computeBoundingBox();m.computeBoundingSphere();body.add(m);}
  {const m=new T.InstancedMesh(tubeGeo,steel,pipes.length);pipes.forEach((q,i)=>m.setMatrixAt(i,q));m.computeBoundingBox();m.computeBoundingSphere();body.add(m);}
  // Round white desk before the taller pillar.
  const white=mat(0xe7e5df,.4),black=mat(0x1d1f21,.4);
  for(const [y,h,R,m] of [[.08,.16,2.75,black],[.42,.5,2.85,white],[.72,.03,2.80,black],[.95,.42,2.85,white],[1.2,.07,2.95,black]]){const g=new T.Mesh(new T.CylinderGeometry(R,R,h,40,1,false,PI*.75,PI*1.15),m);g.position.set(-28.6,F+y,9.5);m.side=T.DoubleSide;body.add(g);}
  // The tower comes down into the hall as a dark blue-green drum; a stone box hangs before it with a dark screen.
  tube(body,officeGlass,-23.0,36.0,42.0,9.5,38.0,9.5,32);
  for(let y=20;y<54;y+=4.2)tube(body,steel,-23,y,42,9.56,.08,9.56,32);
  box(body,brazilGranite,-25.5,27.0,28.5,14.0,7.2,6.2,.28);box(body,black,-26.8,27.4,25.2,7.4,4.0,.24,.28);
  // Stone galleries at the south end, each with a glass rail and a row of shops of three kinds.
  const stone=mat(0x9c8670,.72,.03),rail=S.skybridgeGlass,brown=mat(0x4a3327,.6),green=mat(0x1f4a36,.5),cream=mat(0xd8cdb4,.6);
  hk.shader(stone,"lp-gallery",`vec3 n=lpN;vec2 q=lpFace(hkPos,n),s=vec2(1.2,.72),g=q/s,d=min(fract(g),1.-fract(g))*s;outgoingLight*=(.86+.24*lpH(floor(g))+.1*lpV(q*3.))*(1.-.5*(1.-smoothstep(.004,.02,min(d.x,d.y))));`,eyes,LP);
  const front=(seed,back,trim,unit)=>{const map=hk.canvas(1024,224,(c,W,H)=>{const q=hk.rng(seed);c.fillStyle=trim;c.fillRect(0,0,W,H);
      for(let x=6;x<W-40;){const w=unit*(.75+q()*.7),k=q();c.fillStyle="#14110f";c.fillRect(x-4,30,w,H-34);const g=c.createLinearGradient(0,34,0,H);g.addColorStop(0,"#fff1d2");g.addColorStop(.3,k<.35?back:k<.7?"#8d7c68":"#cfc6b6");g.addColorStop(1,"#241d18");c.fillStyle=g;c.fillRect(x,34,w-8,H-42);
        for(let i=0;i<w/9;i++){c.fillStyle=`hsla(${q()*360|0},${q()*40|0}%,${25+q()*50|0}%,.8)`;c.fillRect(x+4+q()*(w-24),H*(.4+q()*.34),4+q()*9,10+q()*34);}
        if(k>.6){c.fillStyle="#0f0e0d";c.fillRect(x+w*.4,H*.38,3,H*.6);c.fillRect(x+w*.62,H*.38,3,H*.6);}x+=w+4;}});
    return new T.MeshStandardMaterial({map,roughness:.6,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.42});};
  const fronts=[front(61,"#b98a5a","#3a2a20",170),front(62,"#d9d2c4","#8b8378",120),front(63,"#7e4a44","#24272a",230)],night=[...fronts];
  const deck=(y,z0,z1,sgn,k)=>{const zc=(z0+z1)/2,d=Math.abs(z1-z0),edge=sgn>0?z1:z0;
    box(body,stone,-23,y-.1,zc,23.6,.7,d);box(body,marble,-23,y+.27,zc,23.4,.05,d-.2);box(body,uplightGlow,-23,y-.47,edge-sgn*.8,22.8,.05,.2);
    box(body,rail,-23,y+.85,edge-sgn*.12,23.2,1.1,.05);box(body,darkMetal,-23,y+1.42,edge-sgn*.12,23.4,.07,.09);
    const q=new T.Mesh(new T.PlaneGeometry(23,4.6),fronts[k%3]);q.position.set(-23,y+2.6,(sgn>0?z0:z1)+sgn*.2);q.rotation.y=sgn>0?0:PI;body.add(q);
    for(const x of [-34,-28.5,-17.5,-12])tube(body,stone,x,y+3.9,zc-sgn*d*.1,.42,7.2,.42,14);};
  [20,28.2,36.4,44.6,52.8].forEach((y,i)=>deck(y,-8.2,2.6,1,i));
  // A dark timber canopy and a green and cream railway carriage at the edge of the hall (ref 15).
  {const x=-31.2,z=-1.2;box(body,green,x,F+.65,z,8.4,1.3,2.4);box(body,cream,x,F+1.75,z,8.42,.95,2.42);box(body,green,x,F+2.45,z,8.4,.45,2.4);for(let i=-1;i<=1;i++)for(const s of [-1,1])box(body,black,x+i*2.5,F+1.75,z+s*1.22,1.5,.7,.05);for(let i=0;i<20;i++)box(body,brown,x-4.6+i*.48,F+3.35,z+.5,.24,.4,3.6);}
  // Two shop fronts under the hall floor, opposite the bridges.
  for(const [y,z,w,k] of [[6.95,20,23,1],[12.15,-2.2,11,0]]){const q=new T.Mesh(new T.PlaneGeometry(w,3.2),fronts[k]);q.position.set(-26,y+1.6,z);q.rotation.y=PI/2;body.add(q);box(body,stone,-26.2,y+1.6,z,.3,3.3,w+.6);}
  // Long escalators: brushed sides, dark level treads, black handrails.
  const steps=[],tread=mat(0x34383a,.45,.4);
  for(const [xs,a,b] of [[[-26.2,-20.2],[F,31.0],[41.5,1.5]],[[-25.6,-20.8],[44.9,2.0],[53,20.0]]])for(const x of xs){
    const p=(dx,dy,q)=>[x+dx,q[0]+dy,q[1]];beam(body,officeColumn,p(0,-.3,a),p(0,-.3,b),1.9,.9);{const run=b[1]-a[1],n=Math.floor(Math.abs(run)/.4),q=new T.Object3D();for(let i=0;i<=n;i++){const t=i/n;q.position.set(x,a[0]+(b[0]-a[0])*t+.27,a[1]+run*t);q.updateMatrix();steps.push(q.matrix.clone());}}
    for(const s of [-.72,.72]){beam(body,rail,p(s,.65,a),p(s,.65,b),.05,.9);beam(body,black,p(s,1.14,a),p(s,1.14,b),.12,.1);}}
  {const m=new T.InstancedMesh(new T.BoxGeometry(1.24,.22,.385),tread,steps.length);steps.forEach((q,i)=>m.setMatrixAt(i,q));m.computeBoundingBox();m.computeBoundingSphere();body.add(m);}
  return {setNight(n){for(const m of night)m.emissiveIntensity=n?1.1:.42;}};
};
