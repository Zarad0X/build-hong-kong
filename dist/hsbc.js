/* HSBC Main Building, after the Foster Associates drawings and Arup Journal
 * 4/1985, Figs. 4–9 and 17–18. Local x points east, y up, z south.
 * Dimensions are in metres. Schematic levels and envelope details are
 * interpreted from the published drawings and photographs.
 */
window.buildHsbcMain = function buildHsbcMain(detail) {
  const T = window.THREE;
  const model = new T.Group();
  const finish=window.makeHKFinishes(model,detail),{far,atlas}=finish;
  const v = (x,y,z) => new T.Vector3(x,y,z);
  const up = v(0,1,0);
  const unitBox = new T.BoxGeometry(1,1,1);
  const unitTube = new T.CylinderGeometry(1,1,1,far?10:24);
  const unitSphere = new T.SphereGeometry(1,12,8);
  const frame = new T.Group();
  const envelope = new T.Group();
  const ground = new T.Group();
  const terraces = new T.Group();
  frame.name = "eight_masts_and_five_suspension_zones";
  envelope.name = "office_floors_cores_and_curtain_walls";
  ground.name = "public_plaza_and_banking_hall";
  terraces.name = "terraces_cranes_and_helipad";
  model.add(frame,envelope,ground,terraces);

  const spec = {
    mastX: [-16.8,16.8],
    rows: [-24.3,-8.1,8.1,24.3],
    mastTops: [146.1,170.8,170.8,119.2],
    tubeGrid: [4.8,5.1],
    trussFloors: [41.9,77.0,108.2,135.5,158.9],
    storey: 3.9,
    depth: [-27.9,27.4],
    atriumTop: 47.7,
    roofTop:178.8
  };
  const standard = (color,roughness=.64,metalness=0) =>
    new T.MeshStandardMaterial({color,roughness,metalness});
  const steel = standard(0xc3cbd0,.47,.24);
  const paleSteel = standard(0xd7dad7,.53,.18);
  const darkSteel = standard(0x6b7c83,.49,.18);
  const shadow = standard(0x22353b,.81);
  const glassPanes = [0x203d4c,0x294957,0x345360,0x456570,0x526e76,0x355759]
    .map(color=>standard(color,.37,.12));
  const spandrel = standard(0x5a6b70,.62,.15);
  const panel = standard(0xb9c3c4,.66,.16);
  const metalSeam = standard(0x87989f,.65,.12);
  const riserGlazing = standard(0x527881,.39,.12);
  const slab = standard(0xa7aba2,.88);
  const planter = standard(0x59625a,.88);
  const planting = standard(0x4c6a51,.9);
  const paving = standard(0xa6a69a,.92);
  const curb = standard(0xc6c1b3,.89);
  const groove = standard(0x818980,.89);
  const bronze = standard(0x3f4b3c,.62,.22);
  const red = standard(0xb6222c,.63);
  const canopyGlass = new T.MeshStandardMaterial({
    color:0x77a4a0, roughness:.32, transparent:true, opacity:.38,
    depthWrite:false, side:T.DoubleSide
  });

  const alloy=standard(0x919da0,.44,.35), graphite=standard(0x344046,.53,.28);
  const gold=standard(0xb7915c,.40,.41),black=standard(0x171b1e,.57);
  const lamp=standard(0xffebc2);lamp.emissive.setHex(0xffdca1);lamp.emissiveIntensity=.53;
  const office=standard(0x6c787c,.41,.14);
  const lawn=new T.MeshStandardMaterial({color:0x728149,vertexColors:true,side:T.DoubleSide});
  const foliage=finish.spray(470,58);
  const pin=new T.CylinderGeometry(1,1,1,8);
  glassPanes.forEach((m,i)=>finish.glass("bay"+i,m,.52,174,1.36));
  finish.glass("riser",riserGlazing,.41,174,1.04);
  finish.glass("vault",canopyGlass,.32,174,1.55);
  [panel,steel,paleSteel,darkSteel,alloy,spandrel].forEach(m=>finish.satin(m,.57));
  finish.masonry(paving,1,.5,2);finish.masonry(curb,.92,.4,1);
  finish.satin(bronze,.79);finish.satin(gold,.81);
  const batches = new Map();
  const part = new T.Object3D();
  function instance(group,geometry,material,position,scale,rotation) {
    const key = `${group.id}/${geometry.id}/${material.id}`;
    if (!batches.has(key)) batches.set(key,{group,geometry,material,matrices:[]});
    part.position.copy(position);
    part.scale.set(...scale);
    if(rotation) part.quaternion.copy(rotation); else part.quaternion.identity();
    part.updateMatrix();
    batches.get(key).matrices.push(part.matrix.clone());
  }
  function block(group,material,w,h,d,x,y,z) {
    instance(group,unitBox,material,v(x,y,z),[w,h,d]);
  }
  function oval(group,material,x,y,z,a,b,c) {
    instance(group,unitSphere,material,v(x,y,z),[a,b,c]);
  }
  function member(group,material,a,b,w,d=w,geometry=unitBox) {
    const axis=b.clone().sub(a);
    if(axis.lengthSq()<1e-8) return;
    const rotation=new T.Quaternion().setFromUnitVectors(up,axis.clone().normalize());
    instance(group,geometry,material,a.clone().lerp(b,.5),[w,axis.length(),d],rotation);
  }
  function taperedTube(group,x,z,y0,y1,bottom,top) {
    const tube=new T.Mesh(new T.CylinderGeometry(top,bottom,y1-y0,far?14:36),steel);
    tube.position.set(x,(y0+y1)/2,z);
    group.add(tube);
  }
  function haunchGeometry() {
    const profile=new T.Shape();
    profile.moveTo(-.63,0);profile.quadraticCurveTo(-.26,.12,-.25,.5);
    profile.quadraticCurveTo(-.26,.88,-.63,1);profile.lineTo(.63,1);
    profile.quadraticCurveTo(.27,.88,.25,.5);profile.quadraticCurveTo(.27,.12,.63,0);
    profile.closePath();
    const solid=new T.ExtrudeGeometry(profile,{depth:1,steps:1,bevelEnabled:false,curveSegments:far?2:6});
    solid.translate(0,-.5,-.5);
    return solid;
  }
  const haunch=haunchGeometry();

  function mastRow(z,top) {
    const dx=spec.tubeGrid[0]/2,dz=spec.tubeGrid[1]/2;
    for(const x of spec.mastX) {
      const dir=Math.sign(x);
      for(const ox of [-dx,dx]) for(const oz of [-dz,dz]){
        taperedTube(frame,x+ox,z+oz,.02,top,.71,.43);
        if(!far){
          const xx=x+ox,zz=z+oz;
          for(let y=3.24;y<top;y+=3.9){
            const r=.723-.28*y/top;
            instance(frame,unitTube,metalSeam,v(xx,y,zz),[r,.044,r]);
          }
          for(const [r,y,h,m] of [[.82,.45,.118,alloy],[.765,.538,.065,darkSteel],[.744,.648,.155,steel]]){
            instance(frame,unitTube,m,v(xx,y,zz),[r,h,r]);
          }
          for(let i=0;i<12;i++){
            const a=(i+.5)*Math.PI/6;
            instance(frame,pin,graphite,v(xx+Math.cos(a)*.792,.531,zz+Math.sin(a)*.792),[.027,.06,.027]);
          }
          finish.contact(ground,xx,.042,zz,3.46,3.46,.8);
        }
        block(frame,paving,1.67,.42,1.68,x+ox,.21,z+oz);
      }
      // Four tubular columns on each mast, with haunched Vierendeel beams.
      for(let y=7.1;y+1<top;y+=spec.storey){
        for(const zz of [z-dz,z+dz])
          member(frame,steel,v(x-dx,y,zz),v(x+dx,y,zz),1.0,.88,haunch);
        for(const xx of [x-dx,x+dx])
          member(frame,steel,v(xx,y,z-dz),v(xx,y,z+dz),1.0,.86,haunch);
      }
      block(frame,darkSteel,1.15,.56,1.13,x+dir*dx,top-.37,z-dz);
    }
  }
  spec.rows.forEach((z,index)=>mastRow(z,spec.mastTops[index]));

  function suspensionPlane(z,y,xExtent,outer) {
    const low=v(0,y,z);
    const outEast=v(xExtent,y,z),outWest=v(-xExtent,y,z);
    member(frame,steel,outWest,outEast,.90,outer?.95:1.08);
    for(const side of [-1,1]){
      const upper=v(side*16.8,y+7.25,z);
      const inner=v(side*14.1,y+5.95,z);
      const outerNode=v(side*19.35,y+5.35,z);
      member(frame,paleSteel,low,upper,.81,.95);
      member(frame,steel,outerNode,side<0?outWest:outEast,.75,.94);
      member(frame,darkSteel,inner,v(side*15.4,y,z),.43,.50);
      if(!outer) member(frame,darkSteel,v(0,y+7.25,z),upper,.63,.76);
      for(const x of [side*16.8,side*(xExtent-.68)])
        block(frame,steel,.92,1.12,1.08,x,y+.05,z);
      const outside=v(side*(xExtent-.65),y-.07,z);
      const centerHanger=outer?.14:.19;
      member(frame,steel,outside,v(outside.x,y-28,z),centerHanger,centerHanger,unitTube);
    }
    if(outer) block(frame,paleSteel,.31,28.0,.43,0,y-14,z);
    if(outer&&!far){
      const d=Math.sign(z);
      // Paired box chords, cap strips and the pin plates at the V apex.
      for(const side of [-1,1]){
        const high=v(side*16.8,y+7.25,z);
        const axis=high.clone().sub(low),normal=v(-7.25,side*16.8,0).normalize();
        for(const sign of [-1,1]){
          const offset=normal.clone().multiplyScalar(sign*.38);
          member(frame,steel,low.clone().add(offset),high.clone().add(offset),.084,1.06);
          block(frame,alloy,xExtent,.079,1.045,side*xExtent*.5,y+sign*.421,z);
        }
        for(let k=1;k<=7;k++){
          const p=low.clone().addScaledVector(axis,k/8);
          member(frame,metalSeam,p.clone().addScaledVector(normal,-.394),p.clone().addScaledVector(normal,.394),.044,1.01);
          block(frame,metalSeam,.048,.86,1.005,side*k*3.9,y,z);
        }
        const pad=v(side*14.4,y+6.17,z+d*.59);
        member(frame,steel,pad,v(pad.x,y+7.62,pad.z),.68,.38);
        for(const dx of [-.36,.36])block(frame,alloy,.06,1.34,.44,pad.x+dx,pad.y+.6,pad.z);
        block(frame,alloy,.25,28,.39,side*8.4,y-14,z+.1*d);
        for(let k=0;k<7;k++)block(frame,steel,.41,.36,.52,side*8.4,y-2-k*3.9,z+d*.1);
      }
      for(const [xx,yy,r] of [[0,y+.08,.58],[-14.4,y+6.41,.4],[14.4,y+6.41,.4],[-31.42,y,.36],[31.42,y,.36]]){
        const a=v(xx,yy,z+d*(Math.abs(xx)===14.4?.77:.47)),b=a.clone().add(v(0,0,d*.11));
        member(frame,darkSteel,a,b,r,r,unitTube);
        member(frame,paleSteel,b,b.clone().add(v(0,0,d*.083)),r*.79,r*.79,unitTube);
        member(frame,alloy,b,b.clone().add(v(0,0,d*.106)),r*.45,r*.45,unitTube);
        for(let i=0;i<10;i++){
          const t=i*Math.PI/5,p=b.clone().add(v(Math.cos(t)*r*.626,Math.sin(t)*r*.626,0));
          member(frame,graphite,p,p.clone().add(v(0,0,d*.12)),.033,.033,pin);
        }
      }
    }
  }

  for(const [level,y] of spec.trussFloors.entries()){
    for(const [row,z] of spec.rows.entries()){
      if(y+7.35>spec.mastTops[row]) continue;
      // Pairs of frame planes at each mast line reveal the depth of a truss.
      const edge = row===0 || row===3 || (row===1&&level===4) || (row===2&&level>=3);
      const outside = row<2?-1:1;
      suspensionPlane(z+outside*2.45,y,32.5-(level>=3?1.0:0),edge);
      if(edge) suspensionPlane(z-outside*1.95,y,30.9,false);
    }
  }
  for(const [lo,hi] of [[-24.3,-8.1],[-8.1,8.1],[8.1,24.3]]){
    const a=spec.rows.indexOf(lo), b=spec.rows.indexOf(hi);
    const cap=Math.min(spec.mastTops[a],spec.mastTops[b]);
    const heights=[18.2,...spec.trussFloors].filter(y=>y+7.8<cap);
    for(const y of heights){
      for(const x of [-18.98,18.98]){
        member(frame,steel,v(x,y,lo+.75),v(x,y+7.8,hi-.75),.53,.7);
        member(frame,steel,v(x,y,hi-.75),v(x,y+7.8,lo+.75),.53,.7);
      }
    }
  }

  // Floor plates and cladding. Southern and northern strips step back at
  // different heights. The banking hall void cuts through the centre below 48 m.
  const strips = [
    {a:spec.depth[0],b:-10.6,last:135.5},
    {a:-10.6,b:10.6,last:160.2},
    {a:10.6,b:spec.depth[1],last:108.2}
  ];
  const officeFloorYs=Array.from({length:40},(_,i)=>10.7+i*spec.storey);
  for(const y of officeFloorYs) {
    for(const [strip,s] of strips.entries()){
      if(y>s.last+.55) continue;
      const depth=s.b-s.a-(strip===1?0:1.69),z=(s.a+s.b)/2+(strip===1?0:strip===0?.845:-.845);
      const xEast= y>123?18.7:y>68?22.6:24.1;
      const voided=strip===1 && y<spec.atriumTop;
      if(voided){
        block(envelope,slab,11.5,.43,depth,-18.1,y,z);
        block(envelope,slab,9.3,.43,depth,18.2,y,z);
      } else {
        block(envelope,slab,xEast+25,.48,depth,(xEast-25)/2,y,z);
      }
    }
  }

  function broadCurtain(z,lower,upper,side) {
    const width=34.0, bays=25, cell=width/bays;
    for(let row=0,y=lower;y<upper-.3;row++,y+=spec.storey){
      const h=Math.min(spec.storey,upper-y);
      // Wrapped returns are set behind the mast tubes on the stepped sides.
      for(const s of [-1,1]){
        const end=s===-1?24.27:y>123?19.04:y>68?22.64:23.54;
        const width=end-16.89;
        const zz=z-side*.56;
        block(envelope,shadow,width,h,.168,s*(16.89+width/2),y+h*.5,zz-side*.18);
        block(envelope,alloy,width,.54,.25,s*(16.89+width/2),y+.27,zz);
        for(let i=0;i<Math.ceil(width/1.35);i++){
          const w=width/Math.ceil(width/1.35),xx=s*(16.89+(i+.5)*w);
          if(h>.6)block(envelope,glassPanes[(i+row)%4],w-.048,h-.565,.094,xx,y+(h+.55)/2,zz);
          block(envelope,alloy,.076,h,.196,xx+s*w*.49,y+h*.5,zz+side*.061);
        }
        if(!far&&h>1){
          block(envelope,alloy,width,.069,.446,s*(16.89+width/2),y+.667,zz+side*.161);
          block(envelope,graphite,.254,h,1.14,s*16.971,y+h*.5,zz+side*.364);
        }
      }
      block(envelope,shadow,width,h,.15,0,y+h/2,z-side*.12);
      block(envelope,spandrel,width,.55,.19,0,y+.30,z+side*.052);
      block(envelope,darkSteel,width,.15,.86,0,y+.62,z+side*.40);
      block(envelope,paleSteel,width,.092,.31,0,y+.72,z+side*.74);
      if(h<.9) continue;
      for(let i=0;i<bays;i++){
        const x=-width/2+cell*(i+.5);
        const tint=(i*17+row*7+(i+row)%4+Math.floor(i/3))%13;
        const color=tint>9?glassPanes[4]:tint>7?glassPanes[3]:glassPanes[tint%3];
        if(!far){
          block(envelope,alloy,.045,h-.62,.117,x-cell/2,y+(h+.62)/2,z+side*.34);
          block(envelope,metalSeam,cell-.096,.052,.17,x,y+h-.37,z+side*.156);
          block(envelope,metalSeam,cell-.096,.045,.32,x,y+.97,z+side*.22);
          if((row*11+i*13)%7<3)block(envelope,office,cell-.185,.10,.066,x,y+h-.48,z+side*.116);
        }
        block(envelope,color,cell-.10,h-.73,.078,x,y+(h+.73)/2,z+side*.05);
        block(envelope,darkSteel,.098,h-.50,.36,x-cell/2,y+(h+.50)/2,z+side*.15);
      }
    }
  }
  broadCurtain(-26.25,11.0,138.25,-1);
  broadCurtain(26.25,11.0,110.5,1);
  broadCurtain(-10.1,136.1,163.9,-1);
  broadCurtain(10.1,109.3,163.9,1);

  function claddedCore(x,z,top,side) {
    // Perimeter service pods and the glazed external lift runs beside them.
    const w=7.3,d=11.6,base=2.1;
    block(ground,graphite,w-.33,base,d-.44,x,base/2,z);
    if(!far){
      for(const s of [-1,1]){
        for(let j=-2;j<=2;j++){
          block(ground,riserGlazing,1.31,1.96,.081,x+j*1.35,1.07,z+s*5.63);
          block(ground,steel,.044,2.04,.152,x+j*1.35-.68,1.04,z+s*5.66);
        }
        block(ground,alloy,w,.13,.27,x,2.082,z+s*5.77);
      }
    }
    block(envelope,panel,w,top-base,d,x,(top+base)/2,z);
    for(let y=7;y<top;y+=3.9){
      for(const sign of [-1,1])
        block(envelope,metalSeam,w,.043,.12,x,y,z+sign*(d/2+.024));
      block(envelope,metalSeam,.09,.055,d,x+side*(w/2+.023),y,z);
    }
    for(const q of [-1,1])
      block(envelope,darkSteel,.068,top-base,.072,x+q*1.18,(base+top)/2,z-d/2-.045);
    const glazedX=x+side*3.98,liftW=2.65,liftDepth=3.4,liftZ=z+3.65;
    block(envelope,shadow,liftW,top-7.5,liftDepth,glazedX,(top+7.5)/2,liftZ);
    for(let y=8.1;y<top-1.8;y+=2.23){
      block(envelope,riserGlazing,liftW,2.08,.16,glazedX,y+1,liftZ+liftDepth*.5);
      block(envelope,darkSteel,liftW+.44,.19,liftDepth+.26,glazedX,y-.13,liftZ);
      block(envelope,riserGlazing,.17,1.99,liftDepth-.15,glazedX+side*liftW/2,y+1,liftZ);
    }
    for(const k of [-1,1]){
      block(envelope,paleSteel,.19,top-6.8,.19,glazedX+k*liftW/2,(top+6.8)/2,liftZ+liftDepth*.51);
      block(envelope,paleSteel,.19,top-6.8,.19,glazedX+side*liftW/2,(top+6.8)/2,liftZ+k*liftDepth*.50);
      block(envelope,metalSeam,.095,top-base,.125,x+side*w/2,(base+top)/2,z+k*2.80);
    }
    if(!far){
      for(let y=8.65;y<top-1;y+=3.9){
        for(const s of [-1,1]){
          for(let j=0;j<5;j++)block(envelope,darkSteel,2.12,.053,.132,x+side*2.25,y+j*.12,z+s*5.84);
          for(let j=0;j<3;j++) block(envelope,metalSeam,.043,3.88,.10,x-2.1+j*1.84,y+.3,z+s*5.83);
        }
        for(let j=0;j<=4;j++)block(envelope,alloy,.08,3.9,.046,x+side*3.675,y+.3,z-4.93+j*2.35);
      }
    }
    block(terraces,paleSteel,w+.35,.42,d+.28,x,top+.21,z);
  }

  spec.rows.forEach((z,i)=>{
    claddedCore(-27.9,z*.86,spec.mastTops[i]-1.6,-1);
    claddedCore(26.85,z*.86,spec.mastTops[i]-4.6,1);
  });
  for(const side of [-1,1]){
    const x=side*25;
    for(const [lo,hi] of [[-18.6,-13.4],[-2.7,2.7],[13.4,18.6]]){
      const top=hi>0&&lo>0?111.6:hi<0?137.4:163.5;
      block(envelope,shadow,5.7,top-10.6,hi-lo,x,(top+10.6)/2,(lo+hi)/2);
      for(let y=11.7;y<top;y+=spec.storey){
        block(envelope,glassPanes[(Math.round(y)%4)],.15,2.95,hi-lo-.16,x+side*2.91,y+1.38,(lo+hi)/2);
        block(envelope,steel,.40,.22,hi-lo+.3,x+side*3.06,y-.18,(lo+hi)/2);
      }
    }
  }

  // Roof gardens, oblong helipad parapet, and façade-maintenance jibs.
  function garden(y,a,b) {
    const width=49, depth=b-a,z=(b+a)/2;
    block(terraces,slab,width,.78,depth,-.9,y,z);
    block(terraces,darkSteel,width,.26,.19,-.9,y+.72,a+.27);
    block(terraces,darkSteel,width,.26,.19,-.9,y+.72,b-.27);
    if(!far)for(const zz of [a+.27,b-.27]){
      for(let x=-25.15;x<23.4;x+=1.5)block(terraces,steel,.061,1.05,.062,x,y+.92,zz);
      for(const h of [1.02,1.46])block(terraces,steel,width,.055,.07,-.9,y+h,zz);
    }
    for(let x=-21;x<21;x+=6.1){
      block(terraces,planter,2.9,.50,1.4,x,y+.69,a+1.3);
      if(!far)for(let j=-2;j<=2;j++)instance(terraces,foliage,lawn,v(x+j*.51,y+1.24,a+1.3),[.58,.82,.68]);
      oval(terraces,planting,x,y+1.02,a+1.3,1.22,.53,.62);
    }
  }
  garden(109.05,10.55,26.65);
  garden(136.28,-26.60,-10.6);
  garden(164.15,-10.15,10.25);
  function capsuleShape(length,width) {
    const r=width/2,h=length/2-r;
    const shape=new T.Shape();
    shape.moveTo(-h,-r);shape.lineTo(h,-r);shape.absarc(h,0,r,-Math.PI/2,Math.PI/2,false);
    shape.lineTo(-h,r);shape.absarc(-h,0,r,Math.PI/2,Math.PI*1.5,false);
    shape.closePath();
    return shape;
  }
  function capsuleDeck() {
    const shape=capsuleShape(39.2,16.3);
    const deck=new T.ExtrudeGeometry(shape,{depth:.55,steps:1,bevelEnabled:false,curveSegments:22});
    deck.rotateX(Math.PI/2);
    const cx=-8.5, cy=175.95, cz=.2;
    const mesh=new T.Mesh(deck,darkSteel);mesh.position.set(cx,cy,cz);terraces.add(mesh);
    const points=shape.getSpacedPoints(64);
    for(let i=0;i<points.length-1;i++){
      const a=points[i],b=points[i+1];
      for(const h of [-.75,-.31,.13,.57,1.01,1.45,1.89,2.33,2.69])
        member(terraces,h===2.69?paleSteel:steel,v(cx+a.x,cy+h,cz+a.y),v(cx+b.x,cy+h,cz+b.y),.435,.36);
    }
    block(terraces,paving,11.7,.27,11.7,cx,cy+.19,cz);
    for(const dir of [-1,1]){
      member(terraces,paleSteel,v(cx+dir*1.27,cy+.38,cz-1.95),v(cx+dir*1.27,cy+.38,cz+1.95),.27,.064);
    }
    member(terraces,paleSteel,v(cx-1.26,cy+.38,cz),v(cx+1.26,cy+.38,cz),.09,.27);
    for(const x of [-20.8,-1.05]){
      for(const z of [-4.5,4.55]){
        member(terraces,steel,v(x,166.50,z),v(x*.94-1.8,175.72,z*.92),.35,.35,unitTube);
        member(terraces,darkSteel,v(x-2.0,165.6,z),v(x+1.9,175.38,z*.88),.40);
      }
    }
    if(!far){
      for(let i=0;i<64;i++){
        const p=points[i];
        instance(terraces,pin,graphite,v(cx+p.x,cy+1.25,cz+p.y),[.068,3.22,.068]);
        if(!(i%4))instance(terraces,pin,red,v(cx+p.x,cy+2.967,cz+p.y),[.119,.154,.119]);
      }
      for(const side of [-1,1]){
        block(terraces,alloy,3.75,.67,6.3,cx+side*11,cy+.39,cz);
        for(let j=-10;j<=10;j++)block(terraces,graphite,3.4,.11,.103,cx+side*11,cy+.751,cz+j*.269);
      }
      const circle=new T.Mesh(new T.RingGeometry(5.13,5.268,80),paleSteel);
      circle.rotation.x=-Math.PI/2;circle.position.set(cx,cy+.35,cz);terraces.add(circle);
    }
    const sign=document.createElement("canvas");
    sign.width=768;sign.height=144;
    const ctx=sign.getContext("2d");
    ctx.font='104px Georgia, serif';
    ctx.fillStyle="#252a2a";
    ctx.textBaseline="middle";
    ctx.fillText("HSBC",14,77);
    const x=370,y=69,w=43;
    ctx.fillStyle="#b71929";
    for(const points of [[[x-w*2,y],[x-w,y-w],[x-w,y+w]],[[x+w*2,y],[x+w,y-w],[x+w,y+w]],
      [[x-w,y+w],[x+w,y+w],[x,y]],[[x-w,y-w],[x+w,y-w],[x,y]]]){
      ctx.beginPath(); points.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.fill();
    }
    const map=new T.CanvasTexture(sign);map.colorSpace=T.SRGBColorSpace;
    const logo=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
    for(const side of [-1,1]){
      const signMesh=new T.Mesh(new T.PlaneGeometry(18.85,3.53),logo);
      signMesh.rotation.y=side<0?Math.PI:0;
      signMesh.position.set(cx+side*1.95,cy+1.03,cz+side*8.35);
      terraces.add(signMesh);
    }
  }
  capsuleDeck();

  function maintenanceJib(x,y,z,length,angle) {
    const jig=new T.Group();
    jig.position.set(x,y,z);jig.rotation.y=angle;
    terraces.add(jig);
    block(jig,paleSteel,2.25,5.58,2.35,0,2.8,0);
    block(jig,darkSteel,2.95,.61,2.76,0,5.03,0);
    block(jig,paleSteel,2.53,2.32,2.26,.22,6.34,0);
    const start=-length*.23,end=length*.77;
    block(jig,steel,length,.53,1.13,(start+end)/2,7.18,0);
    for(const side of [-1,1]){
      const zz=side*.51;
      member(jig,darkSteel,v(start,6.89,zz),v(end,6.89,zz),.14);
      member(jig,paleSteel,v(start,7.88,zz),v(end,7.88,zz),.097);
      for(let xx=start;xx<end-1;xx+=1.15){
        member(jig,steel,v(xx,6.89,zz),v(xx,7.88,zz),.068);
        member(jig,darkSteel,v(xx,6.89,zz),v(xx+1.15,7.43,zz),.09);
      }
    }
    if(!far){
      for(const sign of [-1,1]){
        for(const yy of [5.86,6.22,6.58,6.94])block(jig,graphite,1.93,.13,.127,.22,yy,sign*1.108);
        member(jig,alloy,v(-.9,7.8,sign*.54),v(-.9,9,sign*.54),.126);
        for(const x of [end,start])member(jig,graphite,v(-.9,8.94,sign*.54),v(x,7.88,sign*.54),.031);
      }
      for(let yy=.45;yy<5;yy+=.341)block(jig,steel,.64,.062,.128,.13,yy,1.28);
    }
    block(jig,red,.22,.19,.22,end,7.67,.46);
    member(jig,darkSteel,v(end-.37,7.02,0),v(end-.37,5.5,0),.057,.057,unitTube);
  }
  maintenanceJib(16.7,169.8,-8.1,19.6,.48);
  maintenanceJib(16.7,169.5,8.1,19.7,.48);
  maintenanceJib(16.8,145.9,-24.3,16.5,-1.36);
  maintenanceJib(-16.6,118.9,24.3,15.9,-1.65);

  // At grade, leave the north–south passage free. Escalators rise into the
  // atrium through the glazed, shallow curved soffit.
  block(ground,paving,72,.6,65,0,-.29,-1.9);
  block(ground,curb,71.5,.22,3.4,0,.13,-31.8);
  for(let i=-34;i<=34;i+=2)
    block(ground,groove,.025,.014,62.0,i,.023,-1.5);
  for(let i=-30;i<=28;i+=2)
    block(ground,groove,69.5,.014,.025,0,.024,i);
  for(const side of [-1,1]){
    const x=side*25.9;
    block(ground,slab,10.75,.52,44.5,x,8.72,0);
    block(ground,shadow,10.9,.26,42.2,x,8.41,0);
    for(let zz=-21;zz<=22;zz+=2.1)
      member(ground,steel,v(x-5.45,8.21,zz),v(x+5.45,8.21,zz),.33,.28);
    for(let i=0;i<19;i++){
      const xx=side*(14.5+i*.78);
      block(ground,riserGlazing,.49,4.0,.24,xx,6.45,-25.6);
      block(ground,steel,.09,4.40,.35,xx+.30,6.56,-25.56);
    }
    block(ground,curb,3.65,1.18,1.82,side*23.25,.60,-30.39);
    if(!far){
      const xx=side*23.25,zz=-30.5;
      block(ground,slab,3.81,.15,1.99,xx,1.24,zz);
      block(ground,bronze,3.31,.12,1.52,xx,1.371,zz);
      block(ground,alloy,3.29,.028,1.51,xx,1.428,zz);
      block(ground,bronze,1.06,.36,.041,xx,.75,-31.315);
      finish.lettering(ground,side>0?"STEPHEN":"STITT",.94,.169,xx,.751,-31.343,Math.PI);
      finish.contact(ground,xx,.255,zz-.6,6.8,3.5,.66);
      const cast=new T.Group();
      cast.name=side>0?"Stephen":"Stitt";
      cast.position.set(xx,1.454,zz);cast.rotation.y=side>0?Math.PI-.14:.14;
      ground.add(cast);
      const patina=standard(0x67553f,.422,.42);
      finish.satin(patina,.92);
      cast.add(new T.Mesh(window.makeHsbcLion(T,side>0),patina));
      // Tapered locks are cast over the voxel-remeshed volume.
      const locks=standard(0x544632,.46,.38);
      finish.satin(locks,.81);
      const curl=new T.CylinderGeometry(.58,1,1,7);
      for(const sign of [-1,1]){
        for(let k=0;k<31;k++){
          const a=(k+.5)/31*2.72;
          let last;
          for(let j=0;j<=7;j++){
            const t=j/7,ang=a+.064*Math.sin(9*t+k*.71);
            const r=.285+.092*Math.sin(t*Math.PI)+.106*t+.028*Math.sin(k*5.7);
            const q=v(.649-.532*t+.036*Math.sin(ang*4+t*3),1.219+r*Math.cos(ang)-.431*t*t,
              sign*r*Math.sin(ang));
            if(last){
              const w=.042*(1-.67*t);
              member(cast,k%3?patina:locks,last,q,w,w,curl);
            }
            last=q;
          }
        }
      }
      for(const sign of [-1,1]){
        oval(cast,black,.901,1.278,sign*.172,.054,.043,.035);
        oval(cast,bronze,.928,1.279,sign*.173,.034,.037,.026);
        oval(cast,gold,.955,1.284,sign*.186,.009,.012,.011);
        oval(cast,black,1.098,1.205,sign*.046,.029,.028,.029);
        oval(cast,bronze,.456,1.479,sign*.329,.06,.033,.072);
        for(let j=0;j<3;j++)oval(cast,gold,1.072,1.164-j*.023,sign*(.127-j*.011),.008,.009,.008);
        if(side>0)member(cast,gold,v(1.023,1.094,sign*.081),v(1.006,.999,sign*.077),.018,.016,pin);
      }
      oval(cast,black,1.064,1.213,0,.054,.045,.105);
      oval(cast,black,.974,side>0?1.024:1.088,0,.11,side>0?.069:.011,.144);
      if(side>0)oval(cast,bronze,1.016,.981,0,.059,.014,.081);
      continue;
    }
    // Distant silhouette.
    const lx=side*23.25,lz=-30.50;
    oval(ground,bronze,lx,1.52,lz,.81,.33,.40);
    oval(ground,bronze,lx-side*.56,1.70,lz,.34,.36,.32);
    oval(ground,bronze,lx-side*.79,1.72,lz+.01,.24,.22,.23);
    oval(ground,bronze,lx-side*1.02,1.35,lz-.20,.32,.12,.14);
    oval(ground,bronze,lx-side*.88,1.35,lz+.18,.31,.12,.15);
  }
  if(!far){
    // Suspended soffit and the recessed banking hall behind the lettering.
    for(const side of [-1,1]){
      for(let i=0;i<20;i++){
        const zz=-26.5+i*1.56;
        block(ground,alloy,21.3,.10,.074,side*10.69,10.09,zz);
        if(zz<-10.2)block(ground,panel,21.3,.088,1.491,side*10.68,10.27,zz);
        for(const xx of [5.6,15.1]){
          if(zz>-10.2&&xx<10)continue;
          block(ground,graphite,1.1,.128,.35,side*xx,9.956,zz);
          block(ground,lamp,.96,.05,.19,side*xx,9.876,zz);
        }
      }
      for(let i=0;i<12;i++)block(ground,alloy,.075,.25,16.4,side*(.82+i*1.66),10.01,-18.6);
    }
    block(ground,graphite,27.2,.176,.128,0,8.82,-26.76);
    for(let i=-12;i<=12;i+=3)block(ground,metalSeam,.04,1.68,.05,i,9.7,-26.76);
    finish.lettering(ground,"Hongkong and Shanghai Banking Corporation",26.5,1.87,0,9.527,-26.86,Math.PI);
    for(let i=-13;i<=13;i++){
      const x=i*1.4;
      block(ground,metalSeam,.087,9.52,.135,x,4.87,24.4);
      block(ground,glassPanes[2],1.31,9.35,.08,x+.695,4.87,24.42);
      block(ground,steel,1.4,.12,.2,x+.7,3.44,24.32);
    }
  }
  function soffitHeight(x){return 10.0+.016*x*x;}
  for(let i=-7;i<=7;i++){
    const x=i*1.55;
    const zStart=-10.2,zEnd= i>=-3&&i<=3?5.4:10.45;
    member(ground,darkSteel,v(x,soffitHeight(x),zStart),v(x,soffitHeight(x),zEnd),.12,.18);
    if(i===7) continue;
    const xx=x+1.55;
    for(let z=zStart;z+1.55<=zEnd+.02;z+=1.55){
      const y0=soffitHeight(x), y1=soffitHeight(xx);
      const glass=new T.BufferGeometry();
      glass.setAttribute("position",new T.Float32BufferAttribute([x,y0,z,xx,y1,z,xx,y1,z+1.55,x,y0,z+1.55],3));
      glass.setIndex([0,1,2,0,2,3]);glass.computeVertexNormals();
      ground.add(new T.Mesh(glass,canopyGlass));
      member(ground,steel,v(x,y0-.035,z),v(xx,y1-.035,z),.09,.16);
    }
  }
  function escalator(start,end) {
    const travel=end.clone().sub(start), cross=v(travel.z,0,-travel.x).normalize();
    const heading=Math.atan2(travel.x,travel.z);
    const yaw=new T.Quaternion().setFromAxisAngle(up,heading);
    member(ground,darkSteel,start.clone().add(v(0,-.36,0)),end.clone().add(v(0,-.36,0)),1.18,1.42);
    const steps=Math.ceil(travel.y/.235);
    for(let i=0;i<=steps;i++){
      const point=start.clone().lerp(end,i/steps);
      instance(ground,unitBox,i%3===0?steel:spandrel,point,[1.12,.22,.45],yaw);
    }
    if(!far){
      for(let i=0;i<=steps;i++){
        const p=start.clone().lerp(end,i/steps);
        instance(ground,unitBox,gold,p.clone().add(v(0,.116,0)).addScaledVector(travel.clone().setY(0).normalize(),-.187),[1.05,.024,.042],yaw);
      }
      const landing=start.clone().addScaledVector(travel.clone().setY(0).normalize(),-.94);
      instance(ground,unitBox,alloy,landing.clone().setY(.113),[1.478,.198,1.94],yaw);
      for(let j=0;j<9;j++)instance(ground,unitBox,graphite,landing.clone().setY(.218).addScaledVector(travel.clone().setY(0).normalize(),-.68+.17*j),[1.36,.012,.022],yaw);
    }
    for(const side of [-1,1]){
      const a=start.clone().addScaledVector(cross,side*.67),b=end.clone().addScaledVector(cross,side*.67);
      if(!far){
        const mid=a.clone().lerp(b,.5);
        const rot=yaw.clone().multiply(new T.Quaternion().setFromAxisAngle(v(1,0,0),-Math.asin(travel.y/travel.length())));
        instance(ground,unitBox,canopyGlass,mid.clone().add(v(0,.56,0)),[.064,.76,travel.length()],rot);
        instance(ground,unitBox,lamp,mid.clone().add(v(0,.26,0)),[.116,.044,travel.length()],rot);
        instance(ground,unitBox,panel,mid.clone().add(v(0,-.31,0)),[.15,.72,travel.length()],rot);
        for(let i=0;i<6;i++){
          const u=i/6*Math.PI,w=(i+1)/6*Math.PI;
          const along=travel.clone().setY(0).normalize();
          const curve=t=>a.clone().addScaledVector(along,-.476*Math.sin(t)).add(v(0,.534+.476*Math.cos(t),0));
          member(ground,black,curve(u),curve(w),.077,.077,unitTube);
        }
      }
      member(ground,steel,a,b,.20,.14);
      member(ground,black,a.clone().add(v(0,1.01,0)),b.clone().add(v(0,1.01,0)),.099,.099,unitTube);
      for(let i=0;i<=8;i++){
        const p=a.clone().lerp(b,i/8);
        member(ground,paleSteel,p,p.clone().add(v(0,1.01,0)),.045,.085);
      }
    }
  }
  for(const sign of [-1,1]){
    for(const lane of [0,1]){
      escalator(v(sign*(10.9+lane*1.55),.22,-6.45),v(sign*(3.32+lane*1.55),10.78,10.5));
    }
  }

  for(const {group,geometry,material,matrices} of batches.values()){
    const mesh=new T.InstancedMesh(geometry,material,matrices.length);
    for(let i=0;i<matrices.length;i++) mesh.setMatrixAt(i,matrices[i]);
    mesh.computeBoundingBox();
    group.add(mesh);
  }
  finish.finish();
  if(!far&&!atlas)model.userData.setPreviewView=view=>{
    const night=view==="night";
    for(const [m,c,k] of [[lamp,0xffc16b,2],[office,0xffcc91,1.6],[steel,0xffaa56,.086],[paleSteel,0xff8c3e,.23],[riserGlazing,0x80d4ff,.3]]){
      m.emissive.setHex(c);m.emissiveIntensity=night?k:m===lamp?.53:0;
    }
    glassPanes.forEach((m,i)=>{
      m.emissive.setHex([0x7b9abd,0x98aeba,0xffd093,0xd7dcdb,0x6899a8,0x486686][i]);
      m.emissiveIntensity=night?[.16,.28,1.45,.65,.22,.12][i]:0;
    });
    finish.strength.value=night?.19:1;
  };
  model.userData.detailViews={
    plaza:{target:[0,8.2,-1.5],theta:2.92,phi:1.69,distance:51,fieldOfView:52,mobile:{theta:3.09,distance:61,phi:1.675,fieldOfView:56}},
    node:{target:[1.34,42.98,-26.73],theta:2.4,phi:1.71,distance:15.3,fieldOfView:39},
    glazing:{target:[-10.31,78.4,-26.9],theta:-2.44,phi:1.39,distance:22,fieldOfView:50},
    roof:{target:[-1.5,168.6,-2.49],theta:2.57,phi:.993,span:42.8,frameWidth:75},
    stairs:{target:[8.91,4.53,-1.4],theta:-2.937,phi:1.752,distance:16.12,fieldOfView:51,mobile:{phi:1.719,distance:19}},
    stephen:{target:[23.25,1.926,-30.55],theta:-2.38,phi:1.375,distance:4.86,fieldOfView:38,mobile:{distance:7.43}},
    stitt:{target:[-23.25,1.926,-30.55],theta:2.39,phi:1.397,distance:4.86,fieldOfView:39,mobile:{distance:7.43}},
    night:{target:[0,60,-23],theta:-2.78,phi:2.132,distance:104,fieldOfView:71,lightScale:[.11,.12,.18],exposure:1.04}
  };
  model.userData.hsbcSpec = spec;
  return model;
};
