// The hotel lobby on Shanghai Street seen through its glass (2022-12-17, ref 02; from above 2013, ref 45): olive-green panes
// held by star fittings on ladder trusses, four banners, a cream stone wall with arches, a few plants, flags on the canopy.
window.langhamPlaceLobby=(kit,S)=>{
  const {T,hk,base,mat,box,tube,beam}=kit,PI=Math.PI,X=18.25,Z0=-42.6,Z1=-17.4,steel=mat(0x9aa09c,.4,.45),night=[];
  const inst=(geo,m,list)=>{const o=new T.InstancedMesh(geo,m,list.length);list.forEach((q,i)=>o.setMatrixAt(i,q));o.computeBoundingBox();o.computeBoundingSphere();base.add(o);return o;};
  const q=new T.Object3D(),mtx=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>{q.position.set(x,y,z);q.rotation.set(rx,ry,rz);q.scale.set(sx,sy,sz);q.updateMatrix();return q.matrix.clone();};
  // Star fittings at every pane corner: a hub, four arms along the glass and a stud behind.
  const stars=[],hubs=[];
  for(let z=Z0+2.1;z<Z1-.5;z+=2.1)for(let y=1.95;y<14;y+=1.95){hubs.push(mtx(X+.14,y,z,0,0,PI/2));for(const a of [1,-1])stars.push(mtx(X+.13,y,z,a*PI/4));}
  inst(new T.BoxGeometry(.035,.62,.045),steel,stars);inst(new T.CylinderGeometry(.045,.045,.26,8),steel,hubs);
  // Five ladder trusses from the floor to the canopy.
  for(const z of [-39.9,-35.2,-30.0,-24.8,-20.1]){for(const x of [X+.45,X+1.25])tube(base,steel,x,7.2,z,.07,14.2,.07,8);
    for(let y=.9;y<14;y+=1.0)beam(base,steel,[X+.45,y,z],[X+1.25,y,z],.05,.05);}
  // Cream wall with five arches; the middle three open into deeper, warmer rooms.
  const cream=mat(0xa8977a,.8),wash=mat(0xf0d9b2,.8,0,{emissive:0xe8b878,emissiveIntensity:.35}),dim=mat(0x9a7c58,.85,0,{emissive:0x7a5630,emissiveIntensity:.35});night.push([wash,.35,.9],[dim,.35,.8]);
  {const W=25.2,H=14.2,sh=new T.Shape([[0,0],[W,0],[W,H],[0,H]].map(p=>new T.Vector2(...p)));
    const doors=[2.9,7.6,12.6,17.6,22.3];doors.forEach((c,i)=>{const w=i===2?1.7:1.25,h=i===2?4.6:3.9,p=new T.Path();p.moveTo(c-w,.02);p.lineTo(c-w,h);p.absarc(c,h,w,PI,0,true);p.lineTo(c+w,.02);p.closePath();sh.holes.push(p);
      // Moulded surround and keystone.
      const s=new T.Shape();s.moveTo(c-w-.42,0);s.lineTo(c-w-.42,h);s.absarc(c,h,w+.42,PI,0,true);s.lineTo(c+w+.42,0);s.lineTo(c+w,0);s.lineTo(c+w,h);s.absarc(c,h,w,0,PI,false);s.lineTo(c-w,0);
      const g=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.18,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2,curveSegments:14}),cream);g.position.set(24.72,0,Z0+W);g.rotation.y=PI/2;g.position.z=Z0+W;g.position.x=24.52;base.add(g);
      box(base,dim,25.9,3.4,Z0+W-c,.1,6.8,w*2+1);box(base,cream,24.5,h+w+.2,Z0+W-c,.3,.62,.42);
      tube(base,wash,25.3,h+.9,Z0+W-c,.16,.3,.16,12);});
    const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:false,curveSegments:14}),cream);m.position.set(24.75,0,Z0+W);m.rotation.y=PI/2;base.add(m);
    box(base,cream,24.6,7.35,-30,.5,.34,W);box(base,cream,24.55,7.7,-30,.7,.16,W);box(base,wash,24.62,7.86,-30,.16,.05,W-.6);
    box(base,cream,24.6,13.3,-30,.5,.5,W);for(const z of [-39.6,-35.2,-24.9,-20.4])box(base,cream,24.6,10.4,z,.24,5.0,.7);}
  // Tall planted pots and a low planter inside the glass.
  const pot=mat(0x4b4a46,.7),leaf=mat(0x35512f,.75);leaf.side=T.DoubleSide;const blades=[],r=hk.rng(5552),blade=new T.PlaneGeometry(.16,1.5,1,3);
  {const p=blade.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)+.75;p.setXYZ(i,p.getX(i)*(1-y*.5),y,.32*y*y*.5);}blade.computeVertexNormals();}
  for(const [z,k] of [[-36.9,1.2],[-33.4,.8],[-26.6,.8],[-22.6,1.25],[-18.8,.9]]){tube(base,pot,20.6,.45,z,.34*k,.7,.26*k,16);for(let i=0;i<30;i++)blades.push(mtx(20.6,.75,z,-.15-r()*.7,r()*6.3,0,k*(.7+r()*.7)));}
  {q.rotation.order="YXZ";const L=blades.map((b,i)=>b);inst(blade,leaf,L);}
  // Flags: five poles; cloth that hangs and folds in the wind.
  [[-21.5,0xe8ecee],[-25.8,0xc9222a],[-30.0,0xb81e24],[-34.2,0xd8a846],[-38.5,0xe6e8ea]].forEach(([z,c],n)=>{
    tube(base,S.officeColumn,19.4,20.4,z,.065,10.6,.045,10);kit.oval(base,S.officeColumn,19.4,25.75,z,.09,.09,.09);
    const g=new T.PlaneGeometry(1.95,1.3,18,8),p=g.attributes.position,ph=n*1.7;
    for(let i=0;i<p.count;i++){const u=(p.getX(i)+.975)/1.95,v=p.getY(i);p.setXYZ(i,.05+u*1.72,v-u*u*(.45+.1*n%3*.3)+.05*Math.sin(u*9+ph),.20*u*Math.sin(u*8.5+ph+v*.9));}g.computeVertexNormals();
    const m=mat(c,.75);m.side=T.DoubleSide;const f=new T.Mesh(g,m);f.position.set(19.4,24.9,z);f.rotation.y=-PI/2+.35;base.add(f);});
  return {setNight(n){for(const [m,d,k] of night)m.emissiveIntensity=n?k:d;}};
};
