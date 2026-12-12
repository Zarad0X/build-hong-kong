/* Two International Finance Centre, Central.
 * Dimensions use the 412 m architectural height and the engineer's 57 m plan.
 * The tower profile and curtain-wall details follow Pelli's study and facade
 * plates. Intermediate levels and the small podium section are photo estimates.
 */
window.buildTwoIFC = function buildTwoIFC() {
  const T=window.THREE;
  const root=new T.Group();
  const group=(name,parent=root)=>{
    const item=new T.Group();
    item.name=name;
    parent.add(item);
    return item;
  };
  const shaft=group("stepped_curved_curtain_wall");
  const crown=group("open_aluminium_crown");
  const base=group("finance_street_lobby");
  const terrace=group("adjacent_podium_and_forecourt");
  const vec=(x,y,z)=>new T.Vector3(x,y,z);
  const mat=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.71,...options});
  const silver=mat(0xa5b4bb,{metalness:.32,roughness:.44});
  const pearl=mat(0xd3dad8,{metalness:.16,roughness:.42});
  const edge=mat(0x7c9099,{metalness:.27,roughness:.53});
  const rails=mat(0x697e85,{metalness:.38,roughness:.50});
  const grille=mat(0x38464a,{metalness:.24});
  const stem=mat(0x625f58,{roughness:.89});
  const soil=mat(0x5f5e4a);
  const foliage=[0x426051,0x516957,0x678064,0x3e594e].map(color=>mat(color,{roughness:.92}));
  const roofGrey=mat(0x5b696a);
  const roofTrim=mat(0x889698,{roughness:.82});
  const roofDark=mat(0x414c4f,{roughness:.84});
  const glass=mat(0xffffff,{vertexColors:true,roughness:.31,metalness:.14});
  const luminous=mat(0xffe6bd,{emissive:0xfac284,emissiveIntensity:.80});
  const boxUnit=new T.BoxGeometry(1,1,1);
  const planeUnit=new T.PlaneGeometry(1,1);
  const cylinder=new T.CylinderGeometry(1,1,1,12);
  const crownJoint=new T.SphereGeometry(1,10,8);
  const leaves=new T.IcosahedronGeometry(1,2);
  const up=vec(0,1,0);
  const transform=new T.Object3D();
  const identity=new T.Quaternion();
  const instances=new Map();

  function put(parent,geometry,material,location,scale,rotation=identity) {
    const key=`${parent.id}/${geometry.id}/${material.id}`;
    if(!instances.has(key)) instances.set(key,{parent,geometry,material,matrices:[]});
    transform.position.copy(location);
    transform.scale.set(...scale);
    transform.quaternion.copy(rotation);
    transform.updateMatrix();
    instances.get(key).matrices.push(transform.matrix.clone());
  }
  function box(p,m,w,h,d,x,y,z) { put(p,boxUnit,m,vec(x,y,z),[w,h,d]); }
  function round(p,m,r,h,x,y,z) { put(p,cylinder,m,vec(x,y,z),[r,h,r]); }
  function beam(p,m,a,b,w,d=w,tube=false) {
    const delta=b.clone().sub(a);
    const rotation=new T.Quaternion().setFromUnitVectors(up,delta.clone().normalize());
    put(p,tube?cylinder:boxUnit,m,a.clone().lerp(b,.5),[w,delta.length(),d],rotation);
  }
  function mesh(p,g,m) {
    const object=new T.Mesh(g,m);
    p.add(object);
    return object;
  }
  function texture(width,height,paint) {
    const canvas=document.createElement("canvas");
    canvas.width=width;canvas.height=height;
    paint(canvas.getContext("2d"),width,height);
    const result=new T.CanvasTexture(canvas);
    result.colorSpace=T.SRGBColorSpace;
    result.anisotropy=8;
    return result;
  }
  function random(seed) {
    return ()=>{
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      return seed/4294967296;
    };
  }

  const zones=[
    [31.7,106,28.70,28.70],
    [106,185.8,27.85,27.85],
    [185.8,252.9,26.95,26.95],
    [252.9,313.0,26.03,26.03],
    [313.0,346.6,25.10,23.34],
    [346.6,369.2,22.47,21.29],
    [369.2,383.3,20.38,18.90],
    [383.3,392,18.40,16.55]
  ];
  const louvers=[[108.0,114.1],[193.8,200.2],[271.1,277.3],[389.8,392]];
  const angular=6;
  const bays=18;
  const faceRotations=[0,Math.PI/2,Math.PI,Math.PI*1.5];
  const turn=(point,angle)=>point.clone().applyAxisAngle(up,angle);
  const interpolate=(a,b,t)=>a+(b-a)*t;
  const cubic=(a,b,c,d,t)=>{
    const q=1-t;
    return a*q*q*q+3*b*q*q*t+3*c*q*t*t+d*t*t*t;
  };
  function crossSection(y,r) {
    const half=r*.477;
    const tuck=1.90-(28.7-r)*.023;
    const bow=.84*r/28.7;
    const center=Array.from({length:bays+1},(_,i)=>{
      const f=i/bays*2-1;
      return vec(f*half,y,r-bow*f*f);
    });
    // The curved corner joins two recessed edges of the main faces.
    const join=r-bow-tuck;
    const corner=Array.from({length:angular+1},(_,i)=>{
      const t=i/angular;
      return vec(cubic(half,r*.83,join,join,t),y,cubic(join,join,r*.83,half,t));
    });
    return {center,corner};
  }
  function edges(section){
    const {center,corner}=section;
    return [
      {points:center,recessed:false},
      {points:[center.at(-1),corner[0]],recessed:true},
      {points:corner,recessed:true},
      {points:[corner.at(-1),vec(corner.at(-1).x+1.90-(28.7-center[bays/2].z)*.023,corner[0].y,corner.at(-1).z)],recessed:true}
    ];
  }

  // Render one merged mesh per surface material. Panels use subtly
  // correlated shades so the convex faces read continuously across the fins.
  const surface={positions:[],colors:[],indices:[]};
  function quad(target,points,color) {
    const start=target.positions.length/3;
    for(const p of points){
      target.positions.push(p.x,p.y,p.z);
      target.colors.push(color.r,color.g,color.b);
    }
    target.indices.push(start,start+1,start+2,start,start+2,start+3);
  }
  function strip(target,low,high,color,from=0,to=1) {
    quad(target,[
      low[0].clone().lerp(high[0],from),low[1].clone().lerp(high[1],from),
      low[1].clone().lerp(high[1],to),low[0].clone().lerp(high[0],to)
    ],color);
  }
  function writeMesh(parent,buffer,material) {
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(buffer.positions,3));
    g.setAttribute("color",new T.Float32BufferAttribute(buffer.colors,3));
    g.setIndex(buffer.indices);
    g.computeVertexNormals();
    return mesh(parent,g,material);
  }
  const faceReflectance=[0x789aaa,0x6b8799,0x6f8fa4,0x829fa9].map(color=>new T.Color(color));
  const spandrel=new T.Color(0x81939c);
  const jointTint=new T.Color(0x98a8ae);
  const mechanical=new T.Color(0x4d656d);
  const slatTint=new T.Color(0x748488);
  const haze=new T.Color(0xa1b1b5);
  const seeded=random(1098);
  let rows=0;

  for(const [zoneIndex,[start,end,r0,r1]] of zones.entries()){
    const sample=y=>edges(crossSection(y,interpolate(r0,r1,(y-start)/(end-start))));
    const divisions=new Set([start,end]);
    for(let floor=35.9;floor<392;floor+=4.2){
      if(floor>start+.12&&floor<end-.12) divisions.add(Number(floor.toFixed(2)));
    }
    for(const [low,high] of louvers)
      for(const y of [low,high]) if(y>start+.12&&y<end-.12) divisions.add(y);
    const floorY=[...divisions].sort((a,b)=>a-b);
    const sections=floorY.map(sample);
    rows+=floorY.length-1;
    for(const [face,angle] of faceRotations.entries()){
      const originLow=sections[0];
      const originHigh=sections.at(-1);
      for(const [part,{points,recessed}] of originLow.entries()){
        const last=part===0?points.length:points.length-1;
        for(let i=0;i<last;i++){
          const point=points[i];
          const next=originHigh[part].points[i];
          const delta=part===0?vec(0,0,.14):vec(.05,0,.07);
          const a=turn(point.clone().add(delta),angle);
          const b=turn(next.clone().add(delta),angle);
          if(!recessed&&i!==0&&i!==last-1){
            beam(shaft,silver,a,b,.119,.23);
          }else if(part===0||part===2){
            beam(shaft,part===0?pearl:edge,a,b,part===0?.26:.078,.19);
          }
        }
      }
      for(let row=0;row<floorY.length-1;row++){
        const y=floorY[row], nextY=floorY[row+1], height=nextY-y;
        const vent=louvers.some(([lo,hi])=>(y+nextY)/2>=lo&&(y+nextY)/2<=hi);
        for(const [part,{points,recessed}] of sections[row].entries()){
          for(let i=0;i<points.length-1;i++){
            const lo=[turn(points[i],angle),turn(points[i+1],angle)];
            const following=sections[row+1][part].points;
            const hi=[turn(following[i],angle),turn(following[i+1],angle)];
            const wave=.055*Math.sin(i*.51+face*.58+y*.026)+.045*Math.sin(y*.035+face*1.6);
            const panel=faceReflectance[face].clone().multiplyScalar((recessed ? .74 : 1)+wave);
            panel.lerp(haze,Math.max(0,(y-265)/1600));
            panel.multiplyScalar(.93+seeded()*.16);
            if(vent&&!recessed&&i>=1&&i<bays-1){
              let last=0;
              for(let k=.29;k<height;k+=.43){
                const from=k/height,to=Math.min(from+.093/height,1);
                strip(surface,lo,hi,mechanical,last,from);
                strip(surface,lo,hi,slatTint,from,to);
                last=to;
              }
              if(last<1) strip(surface,lo,hi,mechanical,last,1);
            }else{
              const head=Math.min(.77,height*.31)/height;
              const joint=Math.min(.16,height*.11)/height;
              strip(surface,lo,hi,panel,0,1-head);
              strip(surface,lo,hi,spandrel.clone().lerp(panel,.52),1-head,1-joint);
              strip(surface,lo,hi,jointTint,1-joint,1);
            }
          }
        }
      }
      if(zoneIndex>0){
        const previous=zones[zoneIndex-1][3];
        const outside=edges(crossSection(start,previous));
        const inside=sections[0];
        for(const [part,{points}] of outside.entries()){
          for(let k=0;k<points.length-1;k++){
            const inset=inside[part].points;
            quad(surface,[turn(points[k],angle),turn(points[k+1],angle),turn(inset[k+1],angle),turn(inset[k],angle)],
              jointTint.clone().multiplyScalar(.9));
          }
        }
      }
    }
  }
  writeMesh(shaft,surface,glass).name="vision_spandrel_joints_and_vent_louvres";

  // The public canopy is only on the Finance Street side. The translucent
  // multi-storey entrance over that face uses deeper support tubes.
  const lowGlass=[
    mat(0x4f7178,{roughness:.39,metalness:.19}),
    mat(0x557b81,{roughness:.43,metalness:.17}),
    mat(0x5c8183,{roughness:.39,metalness:.14}),
    mat(0x456267,{roughness:.41,metalness:.23})
  ];
  const glassClear=new T.MeshStandardMaterial({
    color:0x8dbbc0,metalness:.19,roughness:.28,opacity:.30,transparent:true,
    depthWrite:false,side:T.DoubleSide
  });
  const glassCanopy=new T.MeshStandardMaterial({
    color:0x98bcba,metalness:.18,roughness:.36,opacity:.57,transparent:true,
    depthWrite:false,side:T.DoubleSide
  });
  const amber=mat(0xcdad80,{emissive:0xb47f40,emissiveIntensity:.24});
  const landscapeWalk=mat(0x788788);
  const paleStone=mat(0xa6a69b);
  const terrazzo=mat(0x969b91);
  const asphalt=mat(0x414b51);
  const edgePaint=mat(0xb59f77);
  const planting=mat(0x535e51);
  const granite=mat(0x82867e);
  const canopy=group("layered_glass_entrance_canopy",base);
  const mainLobby=group("finance_street_glass_lobby",base);
  const entry=group("entrance_bays",mainLobby);
  entry.rotation.y=Math.PI;
  const wallStart=28.32;

  function panel(parent,material,w,h,x,y,z,angle=0) {
    const rotation=new T.Quaternion().setFromAxisAngle(up,angle);
    put(parent,planeUnit,material,vec(x,y,z),[w,h,1],rotation);
  }
  const baseShape=edges(crossSection(0,28.7));
  const lowWall=group("lower_tower_glazing",base);
  const lowStart=1.02;
  const floorBands=[lowStart,6.58,12.14,17.71,23.27,27.45,31.7];
  function faceBase(angle,face){
    const facade=group("lobby_perimeter",lowWall);
    facade.rotation.y=angle;
    for(const [part,{points}] of baseShape.entries()){
      for(let i=0;i<points.length-1;i++){
        const a=points[i],b=points[i+1];
        const frontOpening=face===2&&part===0&&i>=1&&i<bays-1;
        if(frontOpening) continue;
        const width=a.distanceTo(b);
        const phi=-Math.atan2(b.z-a.z,b.x-a.x);
        for(let f=0;f<floorBands.length-1;f++){
          const y=floorBands[f],next=floorBands[f+1];
          panel(facade,lowGlass[(i+f+face)%lowGlass.length],width,next-y,(a.x+b.x)/2,(y+next)/2,(a.z+b.z)/2,phi);
          beam(facade,silver,a.clone().setY(y),b.clone().setY(y),.16,.23);
        }
        beam(facade,part===0?pearl:silver,a.clone().setY(1.12),a.clone().setY(31.7),.18,.26);
      }
    }
  }
  faceRotations.forEach(faceBase);
  box(mainLobby,paleStone,29.5,.38,27.0,0,.81,-16);
  box(mainLobby,granite,29,31.0,.31,0,16.15,-13.65);
  for(const y of [6.58,12.14,17.71,23.27,27.45,31.25]){
    box(entry,paleStone,28.90,.49,12.41,0,y-.24,20.36);
    box(entry,amber,28.3,.19,.31,0,y-.53,16.03);
    for(let j=-7;j<=7;j++) box(entry,luminous,.37,.04,1.7,j*1.78,y-.514,23.4);
  }
  for(let i=-8;i<=8;i++){
    const x=i*1.52;
    const z=wallStart-.29*Math.pow(x/12.16,2);
    round(entry,pearl,.121,30.7,x,16.12,z+.10);
    if(i===8) continue;
    const windowX=x+.76;
    const windowZ=wallStart-.30*Math.pow(windowX/12.16,2);
    for(let j=1;j<floorBands.length-1;j++){
      const low=floorBands[j],high=floorBands[j+1];
      panel(entry,glassClear,1.52,high-low,windowX,(high+low)/2,windowZ);
      beam(entry,pearl,vec(x,low,z),vec(x+1.52,low,wallStart-.29*Math.pow((x+1.52)/12.16,2)),.11,.15,true);
    }
    if(Math.abs(windowX)>5.35) panel(entry,glassClear,1.52,5.56,windowX,3.80,windowZ);
  }
  for(const x of [-11.6,-6.55,6.55,11.6]){
    box(entry,paleStone,.91,5.43,.86,x,3.72,27.78);
    box(entry,granite,1.02,1.28,.91,x,1.74,27.83);
  }
  for(const x of [-3.62,0,3.62]){
    box(entry,rails,3.27,.16,.13,x,5.38,28.24);
    box(entry,rails,.12,4.14,.16,x-1.51,3.23,28.24);
    box(entry,rails,.12,4.14,.16,x+1.51,3.23,28.24);
    box(entry,rails,.10,4.07,.16,x,3.23,28.17);
    for(const side of [-1,1]){
      panel(entry,glassClear,1.45,4.05,x+side*.75,3.24,28.145);
      round(entry,silver,.063,1.20,x+side*.21,3.01,28.32);
    }
  }
  const sign=texture(1100,139,(ctx,w,h)=>{
    ctx.fillStyle="#c1c6bd";ctx.fillRect(0,0,w,h);
    ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle="#455252";
    ctx.font="600 49px Arial";ctx.fillText("TWO INTERNATIONAL FINANCE CENTRE",w/2,h*.35);
    ctx.font="600 43px 'PingFang TC', sans-serif";ctx.fillText("國  際  金  融  中  心  二  期",w/2,h*.76);
  });
  panel(entry,new T.MeshBasicMaterial({map:sign,toneMapped:false}),13.65,1.52,0,5.87,28.28);

  const coverLevels=[6.95,12.30,17.85,23.45,28.85];
  canopy.rotation.y=Math.PI;
  for(const [row,y] of coverLevels.entries()){
    const projection=row===0?6.9:3.55+(row%2)*.40;
    const outer=wallStart+projection;
    const width=24.94;
    const lineY=y+.34;
    for(let i=0;i<9;i++){
      const x=-width/2+i*width/8;
      beam(canopy,pearl,vec(x,y,wallStart-.10),vec(x,y+.35,outer),row===0?.23:.15,.21);
      if(row>0) beam(canopy,silver,vec(x,y+.35,outer),vec(x,y-4.65,wallStart+.23),.073,.073,true);
      if(i===8) continue;
      const tile=mesh(canopy,new T.PlaneGeometry(width/8-.06,projection+.09),glassCanopy);
      tile.rotation.x=-Math.PI/2+Math.atan2(.35,projection);
      tile.position.set(x+width/16,y+.19,wallStart+projection*.5);
      box(canopy,luminous,.15,.051,.35,x+width/16,y-.085,outer-.54);
    }
    beam(canopy,silver,vec(-width/2,lineY,outer),vec(width/2,lineY,outer),.15,.15,true);
    beam(canopy,silver,vec(-width/2,lineY-.17,outer-.68),vec(width/2,lineY-.17,outer-.68),.11,.13,true);
  }
  for(const x of [-12.47,-6.23,0,6.23,12.47]){
    beam(canopy,silver,vec(x,7.30,35.22),vec(x,12.43,31.55),.12,.12,true);
    put(canopy,crownJoint,edge,vec(x,7.30,35.22),[.16,.16,.16]);
  }

  // Roof equipment stays behind the open ring of white panelised fins.
  const roofShell=group("crown_mechanical_deck",crown);
  const roofSection=edges(crossSection(392,16.53));
  const roofPath=new T.Shape();
  const roofPoints=faceRotations.flatMap(angle=>roofSection.flatMap(({points})=>
    points.slice(0,-1).map(p=>turn(p,angle))));
  roofPoints.forEach((point,i)=>{
    if(i===0) roofPath.moveTo(point.x,-point.z);
    else roofPath.lineTo(point.x,-point.z);
  });
  roofPath.closePath();
  const roofDeck=mesh(roofShell,new T.ShapeGeometry(roofPath),roofDark);
  roofDeck.rotation.x=-Math.PI/2;
  roofDeck.position.y=392.024;
  box(roofShell,roofTrim,19.75,.42,19.75,0,396.7,0);
  box(roofShell,roofGrey,19.5,4.91,19.5,0,394.18,0);
  for(const sign of [-1,1]){
    box(roofShell,edge,20.2,.81,.27,0,397.20,sign*9.88);
    box(roofShell,edge,.27,.81,20.2,sign*9.88,397.20,0);
  }
  for(const [x,z] of [[-6.5,-5.4],[-6.5,1.45],[5.2,6.3],[5.7,-4.5]]){
    box(roofShell,grille,3.20,.98,2.21,x,397.29,z);
    for(let i=0;i<5;i++) box(roofShell,edge,.075,.04,2.09,x-1.16+i*.55,397.80,z);
  }
  const deckAntenna=group("maintenance_equipment",roofShell);
  round(deckAntenna,pearl,.10,6.0,-1.66,399.90,1.10);
  beam(deckAntenna,edge,vec(-3.1,400.9,1.1),vec(-.25,400.9,1.1),.06,.07,true);
  const boom=group("telescopic_roof_maintenance_rig",roofShell);
  boom.rotation.y=Math.PI*.36;
  box(boom,roofDark,2.6,.45,2.6,0,397.16,-3.15);
  round(boom,edge,.66,1.50,0,398.11,-3.15);
  beam(boom,edge,vec(0,398.78,-3.1),vec(0,405.67,13.6),.31,.57);
  beam(boom,rails,vec(0,405.67,13.6),vec(0,405.25,19.0),.17,.18);
  box(boom,pearl,1.28,.24,.23,0,405.24,19.05);
  const finGeometry={positions:[],colors:[],indices:[]};
  const finProfiles=[
    [392,16.75,1.02,2.16],
    [395.6,16.18,.85,2.18],
    [399.4,15.02,.70,2.01],
    [403.3,13.54,.52,1.64],
    [406.7,12.01,.36,1.18],
    [409.8,10.56,.23,.71],
    [412,9.53,.11,.33]
  ];
  const finCount=10;
  const skin=new T.Color(0xffffff);
  const underside=new T.Color(0xbac8cb);

  function finRing(fraction,profile,drop,angle) {
    const [y,z,w,d]=profile;
    const x=fraction*interpolate(10.75,8.2,(y-392)/20);
    const result=[];
    for(let i=0;i<8;i++){
      const a=i/8*Math.PI*2;
      const point=vec(x+Math.cos(a)*w/2,y-drop,z-d/2+Math.sin(a)*d/2);
      result.push(turn(point,angle));
    }
    return result;
  }
  for(const angle of faceRotations){
    for(let i=0;i<finCount;i++){
      const f=(i/(finCount-1))*2-1;
      const drop=Math.max(0,Math.abs(f)-.58)*10.8;
      const rings=finProfiles.map(profile=>finRing(f,profile,drop,angle));
      for(let row=0;row<rings.length-1;row++){
        const a=rings[row],b=rings[row+1];
        for(let k=0;k<a.length;k++){
          const j=(k+1)%a.length;
          quad(finGeometry,[a[k],b[k],b[j],a[j]],k>=4?underside:skin);
        }
        if(row%2===1){
          const height=finProfiles[row][0]-drop;
          const bracketStart=turn(vec(f*10.3,height,finProfiles[row][1]-1.5),angle);
          const bracketEnd=turn(vec(f*8.4,height-1.64,9.48),angle);
          beam(crown,edge,bracketEnd,bracketStart,.09,.13,true);
        }
      }
      const tip=rings.at(-1);
      const center=tip[0].clone().lerp(tip[4],.5);
      for(let k=0;k<8;k+=2) quad(finGeometry,[tip[k],tip[k+1],tip[(k+2)%8],center],skin);
      const spot=turn(vec(f*10.7,392.14-drop,15.25),angle);
      box(crown,edge,.31,.15,.35,spot.x,spot.y,spot.z);
      box(crown,luminous,.18,.036,.19,spot.x,spot.y+.08,spot.z);
    }
    const frame=group("roof_fin_secondary_frame",crown);
    frame.rotation.y=angle;
    for(const h of [393.65,397.75,401.96]){
      const z=interpolate(15.15,11.65,(h-393.65)/8.31);
      beam(frame,rails,vec(-10.8,h,z),vec(10.8,h,z),.15,.18);
    }
    for(const x of [-11.6,11.6]){
      beam(frame,edge,vec(x,389.9,15.06),vec(x*.78,406.3,11.24),.21,.32);
      beam(frame,rails,vec(x,391.15,14.98),vec(x*.81,400,9.94),.15,.17,true);
    }
  }
  const fins=writeMesh(crown,finGeometry,mat(0xe5e8e5,{
    vertexColors:true,metalness:.12,roughness:.44,side:T.DoubleSide
  }));
  fins.name="curved_white_aluminium_fins";

  const stoneTexture=texture(256,256,(ctx,w,h)=>{
    const rnd=random(5161);
    ctx.fillStyle="#777a76";
    ctx.fillRect(0,0,w,h);
    for(let i=0;i<9500;i++){
      const tone=rnd()>.5?"#9b9e9331":"#555c5c38";
      ctx.fillStyle=tone;
      ctx.fillRect(rnd()*w,rnd()*h,1+rnd()*2,1+rnd()*2);
    }
    ctx.fillStyle="#3c4b4b68";
    ctx.fillRect(0,0,w,2);
    ctx.fillRect(0,0,2,h);
    ctx.fillStyle="#bbc0b444";
    ctx.fillRect(2,2,w,1.5);
    ctx.fillRect(2,2,1.5,h);
  });
  const tiled=(color,columns,rows)=>{
    const map=stoneTexture.clone();
    map.wrapS=map.wrapT=T.RepeatWrapping;
    map.repeat.set(columns,rows);
    map.needsUpdate=true;
    return mat(color,{map});
  };
  const forecourt=group("entrance_forecourt",terrace);
  box(forecourt,landscapeWalk,80,.40,70,4,.18,-1);
  const square=mesh(forecourt,new T.PlaneGeometry(82,28),tiled(0xc2c0af,35,19));
  square.rotation.x=-Math.PI/2;
  square.position.set(2,.42,-25.8);
  box(forecourt,terrazzo,58,.46,8.4,5,.71,-32.0);
  for(let i=0;i<4;i++){
    const y=.39+i*.123,z=-39.5+i*.53;
    box(forecourt,paleStone,25.4,y,.75,0,y/2,z);
    box(forecourt,edge,.062,.052,.45,-12.66,y+.02,z);
    box(forecourt,edge,.062,.052,.45,12.66,y+.02,z);
    for(const x of [-8,8]) box(forecourt,luminous,.14,.035,.07,x,y+.018,z-.25);
  }
  box(forecourt,asphalt,104,.10,11.8,-.7,.077,-45.25);
  for(let i=-7;i<8;i++) box(forecourt,edgePaint,2.10,.022,.10,i*6.45,.14,-45.44);
  for(let i=-5;i<=5;i++){
    const x=i*3.34;
    round(forecourt,edge,.137,.85,x,.87,-37.07);
    round(forecourt,pearl,.117,.090,x,1.34,-37.07);
  }
  for(const [x,z] of [[-19.5,-33.1],[21.6,-32.9],[-21.5,-26.2]]){
    box(forecourt,granite,5.75,.54,3.08,x,.67,z);
    box(forecourt,planting,5.36,.15,2.77,x,.98,z);
  }
  const treeRandom=random(25778);
  function tree(p,x,y,z,h){
    round(p,stem,.17,h*.73,x,y+h*.367,z);
    for(let j=0;j<11;j++){
      const a=j*Math.PI*.76;
      const span=treeRandom()*h*.375;
      const size=h*(.27+.135*treeRandom());
      put(p,leaves,foliage[j%foliage.length],vec(x+Math.cos(a)*span,y+h*.64+treeRandom()*h*.41,z+Math.sin(a)*span),
          [size,size*(.7+treeRandom()*.23),size]);
    }
  }
  for(const [x,z,h] of [[-20.6,-33.0,5.25],[21.0,-32.9,5.4],[-21.6,-26.2,4.51],[25.7,-4.2,4.10]])
    tree(forecourt,x,1.02,z,h);

  const mall=group("ifc_podium_connection",terrace);
  const wall=mat(0x9daaa8);
  const buttress=mat(0xb3b2a4);
  const shopGlass=mat(0x477073,{roughness:.41,metalness:.18});
  const dryGreen=mat(0x657d63,{roughness:.92});
  const slabHeight=22.6;
  box(mall,wall,55.2,21.91,58.0,-55.1,11.02,2.0);
  box(mall,terrazzo,56.9,.58,59.9,-55.05,22.26,2.0);
  box(mall,dryGreen,31.65,.16,10.7,-55.2,22.625,-14.65);
  box(mall,dryGreen,38.6,.16,11.57,-55.2,22.625,18.9);
  for(const y of [4.70,11.30,17.55,21.75]){
    box(mall,buttress,55.3,.63,.82,-55.05,y,-27.25);
    box(mall,buttress,55.3,.63,.82,-55.05,y,31.12);
  }
  const lengths=[-80.42,-76.55,-72.68,-68.81,-64.94,-61.07,-57.2,-53.33,-49.46,-45.59,-41.72,-37.85,-33.98,-30.11];
  for(const z of [-27.26,31.13]){
    for(const [i,x] of lengths.entries()){
      for(const [y,h] of [[3.0,2.9],[7.97,5.5],[14.43,5.15],[19.59,3.2]]){
        const m=i%5===1?lowGlass[2]:shopGlass;
        box(mall,m,3.65,h,.18,x,y,z);
      }
      if(i%3===1) box(mall,buttress,.63,20.95,.81,x-1.984,11.18,z);
    }
    box(mall,edge,55.9,.10,.10,-55.2,23.62,z);
    for(const x of lengths){
      box(mall,edge,.085,1.07,.095,x,23.125,z);
      panel(mall,glassClear,3.78,.91,x-1.94,23.12,z,0);
    }
  }
  const glassSkylight=group("podium_roof_skylight",mall);
  glassSkylight.position.set(-53.6,slabHeight,1.8);
  const ribs=12;
  const panels=6;
  const skylight=mat(0x6d9599,{roughness:.34,metalness:.18,side:T.DoubleSide});
  const skylightGeometry={positions:[],colors:[],indices:[]};
  const skylightTint=new T.Color(0x8caaa8);
  const arch=(i,x)=>vec(x,1.0+2.40*Math.sin(i*Math.PI/panels),-6.6+13.2*i/panels);
  for(let i=0;i<=ribs;i++){
    const x=(i-ribs/2)*2.15;
    for(let j=0;j<panels;j++){
      const a=arch(j,x),b=arch(j+1,x);
      beam(glassSkylight,silver,a,b,.11,.124);
      if(i===ribs) continue;
      const c=arch(j+1,x+2.15),d=arch(j,x+2.15);
      quad(skylightGeometry,[a,b,c,d],skylightTint);
      beam(glassSkylight,pearl,a,d,.12,.13);
      if(j===panels-1) beam(glassSkylight,pearl,b,c,.12,.13);
    }
  }
  writeMesh(glassSkylight,skylightGeometry,skylight);
  for(const [x,z] of [[-75,-19],[-65,-18],[-52,-18],[-42,-16],[-69,19],[-53,18],[-42,19],[-74,11]]){
    box(mall,granite,3.75,.38,3.63,x,22.85,z);
    box(mall,soil,3.39,.062,3.29,x,23.074,z);
    tree(mall,x,23.12,z,3.30);
  }
  // Join the tower to the adjacent terrace above the mall concourse.
  box(mall,wall,10.4,18.2,28.65,-31.75,9.30,10.0);
  box(mall,terrazzo,10.5,.52,28.75,-31.8,18.63,10.0);
  for(let i=0;i<10;i++) box(mall,shopGlass,.17,11.4,2.38,-26.51,11.91,-3.0+i*2.83);

  for(const {parent,material,geometry,matrices} of instances.values()){
    const result=new T.InstancedMesh(geometry,material,matrices.length);
    matrices.forEach((matrix,i)=>result.setMatrixAt(i,matrix));
    result.computeBoundingBox();
    parent.add(result);
  }
  root.userData.ifcSpec={architectureHeight:412,finCount:finCount*4,curtainRows:rows};
  root.userData.ifcViews={
    harbour:{target:[-11,203,0],theta:2.53,phi:1.415,span:452,frameWidth:125},
    crown:{target:[0,382.8,0],theta:2.43,phi:.93,span:76,frameWidth:67},
    entrance:{target:[-.9,12.85,-27.5],theta:2.82,phi:1.67,distance:48,fieldOfView:51}
  };
  return root;
};
