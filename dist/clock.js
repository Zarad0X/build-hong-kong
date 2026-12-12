/* Former Kowloon–Canton Railway Clock Tower, Tsim Sha Tsui.
 * Local +x follows the two reflecting pools. The measured ground plan is
 * aligned with OSM; the elevation is interpreted from the heritage drawings
 * and photographs. The stone tower is 44 m, plus its 7 m lightning conductor.
 */
window.buildTsimShaTsuiClockTower=function buildTsimShaTsuiClockTower(){
  const T=window.THREE;
  const root=new T.Group();
  const group=(name,p=root)=>{
    const g=new T.Group();g.name=name;p.add(g);return g;
  };
  const tower=group("red_brick_and_granite_clock_tower");
  const capital=group("octagonal_belfry_and_dome",tower);
  const plaza=group("clock_promenade");
  const clockLevels=group("four_roman_clock_faces",tower);
  const cube=new T.BoxGeometry(1,1,1);
  const circle=new T.PlaneGeometry(1,1);
  const smoothTube=new T.CylinderGeometry(1,1,1,20);
  const pose=new T.Object3D();
  const identity=new T.Quaternion();
  const vec=(x,y,z)=>new T.Vector3(x,y,z);
  const up=vec(0,1,0);
  const batches=new Map();
  const material=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.73,...options});
  function put(p,geometry,mat,position,size,rotation=identity){
    const key=`${p.id}/${geometry.id}/${mat.id}`;
    if(!batches.has(key)) batches.set(key,{p,geometry,mat,entries:[]});
    pose.position.copy(position);pose.quaternion.copy(rotation);pose.scale.set(...size);
    pose.updateMatrix();batches.get(key).entries.push(pose.matrix.clone());
  }
  const box=(p,m,w,h,d,x,y,z)=>put(p,cube,m,vec(x,y,z),[w,h,d]);
  const round=(p,m,r,h,x,y,z)=>put(p,smoothTube,m,vec(x,y,z),[r,h,r]);
  const panel=(p,m,w,h,x,y,z)=>put(p,circle,m,vec(x,y,z),[w,h,1]);
  function line(p,m,a,b,w,d=w,rounded=false){
    const delta=b.clone().sub(a);
    const q=new T.Quaternion().setFromUnitVectors(up,delta.clone().normalize());
    put(p,rounded?smoothTube:cube,m,a.clone().lerp(b,.5),[w,delta.length(),d],q);
  }
  function mesh(p,g,m,x=0,y=0,z=0){
    const node=new T.Mesh(g,m);node.position.set(x,y,z);p.add(node);return node;
  }
  function rng(seed){
    return ()=>{
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      return seed/4294967296;
    };
  }
  function art(w,h,paint){
    const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
    paint(canvas.getContext("2d"),w,h);
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    return map;
  }
  function tile(tex,x,y){
    const map=tex.clone();map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(x,y);
    map.needsUpdate=true;return map;
  }
  const brickMap=art(768,768,(ctx,w,h)=>{
    const random=rng(87);
    ctx.fillStyle="#9a8371";ctx.fillRect(0,0,w,h);
    for(let row=0,y=0;y<h;row++,y+=18){
      for(let x=row%2?-28:0;x<w;x+=56){
        const shade=Math.floor(random()*32);
        ctx.fillStyle=`rgb(${147+shade},${81+shade*.74},${63+shade*.58})`;
        ctx.fillRect(x+1,y+1,54.1,16.0);
        ctx.fillStyle="#c38c6724";ctx.fillRect(x+2,y+2,52,1);
        ctx.fillStyle="#38271f2d";ctx.fillRect(x+2,y+15,52,1.42);
      }
    }
    for(let i=0;i<27000;i++){
      ctx.fillStyle=random()>.56?"#64493b24":"#d0a58434";
      ctx.fillRect(random()*w,random()*h,.4+random()*1.8,.45+random()*1.8);
    }
  });
  const graniteMap=art(512,512,(ctx,w,h)=>{
    const random=rng(330);
    ctx.fillStyle="#b9b7a9";ctx.fillRect(0,0,w,h);
    for(let i=0;i<23000;i++){
      ctx.fillStyle=random()>.6?"#66665c49":"#ede9d840";
      ctx.fillRect(random()*w,random()*h,.5+random()*2.2,.55+random()*2.17);
    }
    for(let i=0;i<60;i++){
      ctx.fillStyle=random()>.52?"#8c8b7533":"#d4cebc26";
      const x=random()*w,y=random()*h;
      ctx.fillRect(x,y,12+random()*55,2+random()*14);
    }
  });
  const stoneColors=[0xa3a096,0xb4b0a3,0xaaa99b,0x96968c,0xa9a49a,0xb6b0a3].map(color=>
    material(color,{map:graniteMap}));
  const moulding=material(0xbcb7a5,{map:graniteMap});
  const pale=material(0xcfccbb,{map:graniteMap});
  const groove=material(0x817f70,{map:graniteMap});
  const chalk=material(0xcbcabd,{roughness:.79});
  const brick=material(0xe3c0a7,{map:tile(brickMap,2.26,9.10)});
  const upperBrick=material(0xd5aa90,{map:tile(brickMap,.66,1.34)});
  const brickArch=material(0xc29b81,{map:brickMap});
  const caseIron=material(0x272f33,{metalness:.34,roughness:.54});
  const handSteel=material(0x131d22,{metalness:.37,roughness:.46});
  const glass=material(0x3d5159,{roughness:.35,metalness:.13});
  const windowWood=material(0x584a3e,{roughness:.81});
  const shadow=material(0x252e30);
  const rod=material(0x424e55,{metalness:.31});
  const poolSide=material(0x515d61,{map:graniteMap});
  const walkMap=art(384,384,(ctx,w,h)=>{
    const random=rng(181);
    ctx.fillStyle="#777971";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=24){
      for(let x=-24;x<w;x+=36){
        const tone=157+Math.floor(random()*25);
        ctx.fillStyle=`rgb(${tone},${tone+2},${tone-6})`;
        ctx.fillRect(x+y/24%2*18,y,35,22.8);
      }
    }
  });
  const walk=material(0xabaca1,{map:tile(walkMap,7,3.6)});
  const waterMap=art(512,256,(ctx,w,h)=>{
    const random=rng(48);
    const water=ctx.createLinearGradient(0,0,0,h);
    water.addColorStop(0,"#3d656e");water.addColorStop(.42,"#345863");water.addColorStop(1,"#507b82");
    ctx.fillStyle=water;ctx.fillRect(0,0,w,h);
    for(let i=0;i<1500;i++){
      ctx.strokeStyle=i%3?"#abd4cc34":"#1c3f5360";
      const x=random()*w,y=random()*h,l=2+random()*20;
      ctx.lineWidth=.45+random()*.45;ctx.beginPath();
      ctx.moveTo(x,y);ctx.quadraticCurveTo(x+l/2,y+.5,x+l,y);ctx.stroke();
    }
  });
  const water=material(0x9fc0c2,{map:tile(waterMap,1,4),roughness:.31,metalness:.17});
  const spray=material(0xb3d5d8,{roughness:.32,transparent:true,opacity:.51,depthWrite:false});
  const plantBed=material(0x526448);
  const trunk=material(0x716e5d,{map:graniteMap});
  const palmGreen=material(0x5b8650,{side:T.DoubleSide,roughness:.84,vertexColors:true});

  function courses(p,members){
    for(const [w,bottom,height,m] of members) box(p,m,w,height,w,0,bottom+height/2,0);
  }
  courses(tower,[
    [7.26,0,.13,groove],[7.17,.13,.77,moulding],[7.34,.90,.14,pale],
    [7.32,1.04,.115,groove],[7.28,1.155,.178,moulding]
  ]);
  box(tower,brick,6.88,29.71,6.88,0,16.175,0);
  // Stone quoins, the brick panels and the heavy cornice read as one shaft.
  for(const [y,w,h,m] of [
    [30.99,7.21,.19,groove],[31.10,7.42,.22,moulding],[31.28,7.51,.23,pale],
    [31.52,7.51,.26,moulding],[31.77,7.66,.18,groove],[31.93,7.88,.19,pale],
    [32.13,8.06,.22,moulding],[32.31,7.80,.15,groove]
  ]) box(tower,m,w,h,w,0,y,0);
  box(tower,material(0xd5aa90,{map:tile(brickMap,2.24,.64)}),6.82,2.08,6.82,0,33.46,0);
  courses(tower,[[7.07,34.49,.24,moulding],[7.33,34.73,.15,groove],[7.45,34.88,.22,pale],[7.21,35.10,.145,moulding]]);

  const faceAngles=[0,Math.PI/2,Math.PI,-Math.PI/2];
  const clockY=25.11;
  const roman=["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"];
  const dialTex=art(768,768,(ctx,w,h)=>{
    const c=w/2,R=w*.471;
    ctx.translate(c,c);
    ctx.beginPath();ctx.arc(0,0,R,0,Math.PI*2);ctx.clip();
    const blend=ctx.createLinearGradient(-R,-R,R,R);
    blend.addColorStop(0,"#4e6470");blend.addColorStop(.42,"#829797");blend.addColorStop(1,"#536c78");
    ctx.fillStyle=blend;ctx.fillRect(-c,-c,w,h);
    const random=rng(127);
    for(let i=0;i<3800;i++){
      ctx.fillStyle=random()>.5?"#e2e2d628":"#253b4c23";
      ctx.fillRect((random()-.5)*w,(random()-.5)*h,1+random()*2,1+random()*2);
    }
    const circle=(r,thickness,color)=>{
      ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.strokeStyle=color;ctx.lineWidth=thickness;ctx.stroke();
    };
    circle(R-8,25,"#26383f");circle(R*.62,9,"#24363b");circle(R*.85,8,"#293c42");
    for(let n=0;n<60;n++){
      const a=n*Math.PI/30,d=R*.939;
      ctx.fillStyle=n%5===0?"#dadbca":"#b4bcae";
      ctx.beginPath();ctx.arc(Math.sin(a)*d,-Math.cos(a)*d,n%5===0?5.4:2.65,0,Math.PI*2);ctx.fill();
    }
    ctx.textAlign="center";ctx.textBaseline="middle";
    for(const [i,number] of roman.entries()){
      ctx.save();ctx.rotate(i*Math.PI/6);ctx.fillStyle="#222f35";
      ctx.font="600 79px Georgia, serif";ctx.fillText(number,0,-R*.75,R*.28);ctx.restore();
    }
    ctx.lineWidth=8.6;ctx.lineJoin="round";ctx.strokeStyle="#e3e8de";
    for(let i=0;i<8;i++){
      ctx.save();ctx.rotate(i*Math.PI/4);ctx.beginPath();
      ctx.moveTo(0,0);ctx.lineTo(-28,-R*.38);ctx.lineTo(0,-R*.56);
      ctx.lineTo(28,-R*.38);ctx.closePath();ctx.stroke();ctx.restore();
    }
  });
  const dialMat=new T.MeshBasicMaterial({map:dialTex,toneMapped:false,transparent:true,alphaTest:.10});
  const handPairs=[];
  function ring(p,m,outer,inner,x,y,z){
    mesh(p,new T.RingGeometry(inner,outer,72),m,x,y,z);
  }
  function makeHand(parent,length,wide,z){
    const hand=group("clock_hand",parent);
    hand.position.z=z;
    const shape=new T.Shape();
    shape.moveTo(-wide*.49,-length*.23);shape.lineTo(-wide*.44,length*.62);
    shape.lineTo(-wide*.82,length*.76);shape.lineTo(0,length);shape.lineTo(wide*.82,length*.76);
    shape.lineTo(wide*.44,length*.62);shape.lineTo(wide*.49,-length*.23);shape.closePath();
    mesh(hand,new T.ExtrudeGeometry(shape,{depth:.019,bevelEnabled:false}),handSteel);
    return hand;
  }
  function dial(side){
    const time=group("clock_dial",side);
    time.position.set(0,clockY,3.545);
    ring(time,groove,1.552,1.407,0,0,0);
    ring(time,pale,1.498,1.193,0,0,.042);
    ring(time,moulding,1.267,1.191,0,0,.075);
    ring(time,caseIron,1.209,1.178,0,0,.068);
    panel(time,dialMat,2.59,2.59,0,0,.066);
    const minute=makeHand(time,1.06,.10,.108);
    const hour=makeHand(time,.82,.146,.135);
    const hub=mesh(time,new T.CircleGeometry(.117,24),handSteel,0,0,.162);
    hub.name="clock_hand_pivot";
    handPairs.push([minute,hour]);
  }

  const stoneRandom=rng(772);
  for(const [index,angle] of faceAngles.entries()){
    const side=group("granite_quoin_elevation",tower);
    side.rotation.y=angle;
    for(let course=0;course<47;course++){
      const y=1.355+course*.628;
      for(const direction of [-1,1]){
        const half=1.63+course*.0012+(direction>0?.008:0);
        const x=direction*(3.52-half/2);
        const color=stoneColors[Math.floor(stoneRandom()*stoneColors.length)];
        box(side,color,half-.015,.604,.26,x,y+.299,3.482);
        if(course<12&&course%3!==0){
          const m=course%2===0?.20:-.21;
          box(side,groove,.017,.577,.012,x+direction*m,y+.296,3.618);
        }
      }
    }
    for(const direction of [-1,1]){
      box(side,moulding,1.88,1.90,.29,direction*2.55,33.50,3.416);
      box(side,pale,2.04,.145,.42,direction*2.52,34.39,3.431);
    }
    for(let i=0;i<13;i++) box(side,pale,.136,.128,.13,-3.43+i*.573,31.613,3.80);
    if(index===1||index===0){
      const upperY=29.23;
      box(side,groove,3.12,1.94,.079,0,upperY,3.515);
      for(const x of [-1.03,0,1.03]){
        box(side,windowWood,.83,1.63,.1,x,upperY,3.566);
        box(side,glass,.702,1.37,.085,x,upperY,3.622);
        box(side,windowWood,.037,1.35,.045,x,upperY,3.676);
        for(const y of [upperY-.43,upperY,upperY+.43]) box(side,windowWood,.71,.04,.036,x,y,3.677);
      }
      box(side,pale,3.33,.15,.24,0,upperY-.966,3.583);
      box(side,pale,3.23,.165,.22,0,upperY+.963,3.577);
      for(const x of [-1.51,-.51,.51,1.51])
        box(side,moulding,.15,1.92,.18,x,upperY,3.584);
    } else {
      for(const y of [7.45,14.75,21.5,28.51]){
        box(side,groove,1.15,1.51,.117,0,y,3.531);
        box(side,windowWood,.92,1.21,.086,0,y,3.61);
        box(side,glass,.763,1.106,.034,0,y,3.667);
        box(side,windowWood,.034,1.113,.067,0,y,3.697);
        box(side,windowWood,.784,.047,.057,0,y,3.696);
        box(side,pale,1.32,.128,.28,0,y-.748,3.592);
        box(side,moulding,1.24,.137,.215,0,y+.735,3.56);
      }
    }
    if(index===3){
      box(side,shadow,1.61,2.97,.15,0,1.69,3.487);
      box(side,windowWood,1.43,2.77,.13,0,1.681,3.58);
      for(let q=0;q<8;q++) box(side,groove,.018,2.57,.026,-.60+q*.17,1.70,3.66);
      for(const x of [-.88,.88]){
        box(side,moulding,.31,3.17,.42,x,1.63,3.525);
        box(side,pale,.39,.17,.49,x,3.11,3.57);
      }
      box(side,moulding,2.27,.18,.49,0,3.33,3.57);
      const triangle=new T.Shape();
      triangle.moveTo(-1.23,0);triangle.lineTo(1.23,0);triangle.lineTo(0,.52);triangle.closePath();
      mesh(side,new T.ExtrudeGeometry(triangle,{depth:.22,bevelEnabled:false}),pale,0,3.42,3.63);
      box(side,caseIron,.37,.27,.063,1.20,2.19,3.72);
    }
    const dialSide=group("clock_face_elevation",clockLevels);
    dialSide.rotation.y=angle;
    dial(dialSide);
  }

  const octagon=new T.CylinderGeometry(1,1,1,8);
  const octave=new T.Quaternion().setFromAxisAngle(up,Math.PI/8);
  const oct=(m,r,y,h)=>put(capital,octagon,m,vec(0,y,0),[r,h,r],octave);
  oct(upperBrick,2.90,35.90,1.37);
  oct(moulding,2.98,36.53,.19);
  oct(pale,3.045,36.67,.13);
  const faceRadius=2.36;
  const halfFacet=faceRadius*Math.tan(Math.PI/8);
  const belfryColumn=new T.LatheGeometry([
    [.28,0],[.28,.10],[.20,.13],[.20,.24],[.25,.29],[.25,.37],
    [.189,.43],[.179,1.38],[.163,2.52],[.161,2.80],[.202,2.89],
    [.202,2.96],[.243,3.02],[.243,3.13],[.27,3.16]
  ].map(([r,y])=>new T.Vector2(r,y)),28);
  const balusterRadius=.69;
  for(let side=0;side<8;side++){
    const angle=side*Math.PI/4;
    const facet=group("belfry_brick_facet",capital);
    facet.rotation.y=angle;
    facet.position.set(faceRadius*Math.sin(angle),0,faceRadius*Math.cos(angle));
    const columnAngle=angle+Math.PI/8;
    mesh(capital,belfryColumn,pale,2.76*Math.sin(columnAngle),36.67,2.76*Math.cos(columnAngle));
    if(side%2===0){
      const outline=new T.Shape();
      outline.moveTo(-halfFacet,36.66);outline.lineTo(halfFacet,36.66);
      outline.lineTo(halfFacet,39.88);outline.lineTo(-halfFacet,39.88);outline.closePath();
      const arch=new T.Path();
      const spring=38.50,archRadius=.50,bottom=37.00;
      arch.moveTo(-archRadius,bottom);arch.lineTo(-archRadius,spring);
      arch.absarc(0,spring,archRadius,Math.PI,0,true);arch.lineTo(archRadius,bottom);arch.closePath();
      outline.holes.push(arch);
      const g=new T.ShapeGeometry(outline);
      const uv=g.attributes.uv,pos=g.attributes.position;
      for(let i=0;i<uv.count;i++) uv.setXY(i,(pos.getX(i)+halfFacet)/(2*halfFacet),(pos.getY(i)-36.66)/3.22);
      mesh(facet,g,upperBrick);
      box(facet,shadow,1.07,2.25,.092,0,38.02,-.20);
      for(let i=0;i<15;i++) box(facet,windowWood,.85,.033,.11,0,37.14+i*.087,-.130);
      for(let i=0;i<11;i++){
        const a=i/11*Math.PI,b=(i+1)/11*Math.PI-.023;
        const block=new T.Shape();
        block.moveTo(Math.cos(a)*.52,Math.sin(a)*.52);
        block.lineTo(Math.cos(a)*.66,Math.sin(a)*.66);
        block.lineTo(Math.cos(b)*.66,Math.sin(b)*.66);
        block.lineTo(Math.cos(b)*.52,Math.sin(b)*.52);block.closePath();
        mesh(facet,new T.ExtrudeGeometry(block,{depth:.048,bevelEnabled:false}),brickArch,0,spring,.014);
      }
      const deckPart=mesh(facet,new T.CylinderGeometry(.80,.81,.16,27,1,false,0,Math.PI),moulding,0,36.74,.065);
      deckPart.rotation.y=-Math.PI/2;
      for(let i=0;i<=12;i++){
        const a=i/12*Math.PI;
        const x=-Math.cos(a)*balusterRadius,z=.044+Math.sin(a)*balusterRadius;
        const span=.090*Math.sin(a);
        line(facet,caseIron,vec(x,36.82,z),vec(x+Math.cos(a)*span,37.37,z-span),.021,.021,true);
        if(i===12) continue;
        const b=(i+1)/12*Math.PI;
        for(const y of [36.857,37.385])
          line(facet,caseIron,vec(x,y,z),vec(-Math.cos(b)*balusterRadius,y,.044+Math.sin(b)*balusterRadius),.027,.027,true);
      }
      box(facet,chalk,1.14,.43,.06,0,36.16,.268);
      box(facet,chalk,.84,.43,.06,0,35.96,.269);
    }else{
      box(facet,upperBrick,halfFacet*2+.01,3.26,.14,0,38.24,-.080);
    }
    for(const y of [35.10,39.73]){
      const scroll=new T.Shape();
      scroll.moveTo(-.42,0);scroll.lineTo(.59,0);scroll.lineTo(.59,.17);
      scroll.bezierCurveTo(.19,.18,.14,.40,.08,.77);
      scroll.lineTo(-.32,.77);
      scroll.bezierCurveTo(-.29,.53,-.28,.26,-.42,0);scroll.closePath();
      if(side%2===1) mesh(facet,new T.ExtrudeGeometry(scroll,{depth:.29,bevelEnabled:false}),pale,0,y,.11);
    }
  }
  for(const [r,y,h,m] of [
    [3.00,39.72,.19,moulding],[3.10,39.88,.16,groove],[3.23,40.00,.19,pale],
    [3.06,40.17,.16,moulding],[2.43,40.85,1.28,upperBrick],
    [2.37,41.46,.15,groove],[2.40,41.57,.16,pale],[2.28,41.71,.17,moulding]
  ]) oct(m,r,y,h);
  for(let n=0;n<8;n++){
    const a=n*Math.PI/4;
    const window=group("small_drum_vent",capital);
    window.rotation.y=a;
    window.position.set(2.212*Math.sin(a),40.88,2.212*Math.cos(a));
    if(n%2===0){
      box(window,groove,.39,.50,.055,0,0,.012);
      box(window,windowWood,.27,.365,.060,0,0,.049);
      const diagonal=new T.Quaternion().setFromAxisAngle(vec(0,0,1),Math.PI/4);
      put(window,cube,glass,vec(0,0,.092),[.19,.19,.031],diagonal);
    }
  }
  const dome=new T.LatheGeometry([
    [2.205,41.76],[2.195,41.96],[2.171,42.19],[2.100,42.52],
    [1.96,42.86],[1.71,43.18],[1.40,43.44],[1.06,43.65],
    [.66,43.83],[.29,43.96],[.10,44.0],[0,44.0]
  ].map(([r,y])=>new T.Vector2(r,y)),56);
  mesh(capital,dome,chalk);
  round(capital,rod,.127,.60,0,44.31,0);
  const staff=group("seven_metre_lightning_conductor",capital);
  const corners=[[-.20,-.20],[.20,-.20],[.20,.20],[-.20,.20]];
  for(let i=0;i<4;i++){
    const [x,z]=corners[i],[nx,nz]=corners[(i+1)%4];
    line(staff,rod,vec(x,44.29,z),vec(x*.63,49.64,z*.63),.031,.031);
    for(let j=0;j<9;j++){
      const bottom=44.36+j*.59;
      const t=j/9,bot=.99-.36*t,top=bot-.04;
      line(staff,rod,vec(x*bot,bottom,z*bot),vec(nx*bot,bottom,nz*bot),.021,.021);
      line(staff,rod,vec(x*bot,bottom,z*bot),vec(nx*top,bottom+.59,nz*top),.015,.015);
    }
  }
  const cap=mesh(staff,new T.ConeGeometry(.26,.48,4),rod,0,49.86,0);
  cap.rotation.y=Math.PI/4;
  round(staff,rod,.028,.902,0,50.549,0);
  box(staff,rod,.164,.019,.026,0,50.94,0);
  for(let i=0;i<28;i++){
    const a=i/28*Math.PI*2,b=(i+1)/28*Math.PI*2;
    const p=y=>vec(Math.cos(a)*.67,y,Math.sin(a)*.67);
    if(i%4===0) line(staff,rod,p(43.83),p(44.52),.018,.018,true);
    for(const y of [44.29,44.52])
      line(staff,rod,p(y),vec(Math.cos(b)*.67,y,Math.sin(b)*.67),.017,.017,true);
  }

  box(plaza,walk,88.2,.20,23.2,35.85,-.106,0);
  for(const [from,to] of [[9.86,37.77],[45.0,73.21]]){
    const l=to-from,x=(from+to)/2;
    box(plaza,poolSide,l+.40,.37,7.32,x,.187,.018);
    box(plaza,water,l-.45,.074,6.592,x,.376,.018);
    for(const offset of [-3.516,3.516]){
      box(plaza,poolSide,l+.42,.12,.35,x,.492,offset);
      box(plaza,moulding,l+.43,.046,.39,x,.57,offset);
    }
    for(const xx of [from,to]) box(plaza,poolSide,.31,.22,7.15,xx,.48,.018);
    for(let i=1;i<6;i++){
      const xx=from+l*i/6;
      round(plaza,groove,.079,.051,xx,.424,0);
      const jet=new T.ConeGeometry(.168+.032*(i%2),.78+.17*(i%3),8,1,true);
      mesh(plaza,jet,spray,xx,.82+.08*(i%3),0);
    }
  }

  const leaves={positions:[],colors:[],indices:[]};
  const frondRandom=rng(819);
  for(let frond=0;frond<12;frond++){
    const a=frond*(Math.PI*2/12)+.13*frondRandom();
    const ux=Math.cos(a),uz=Math.sin(a),span=1.68+frondRandom()*1.18;
    const centre=t=>vec(ux*t*span,.16+t*.95-t*t*1.52,uz*t*span);
    for(let i=2;i<=14;i++){
      const t=i/15,p=centre(t);
      const length=.74*Math.sin(t*Math.PI)*(.82+frondRandom()*.37);
      for(const sign of [-1,1]){
        const direction=vec(-uz*sign,0,ux*sign).add(vec(ux*.45,-.19,uz*.45)).normalize();
        const base=p.clone();
        const chord=vec(ux,.12,uz).multiplyScalar(.09);
        const tip=p.clone().addScaledVector(direction,length);
        const start=leaves.positions.length/3;
        for(const point of [base.clone().sub(chord),base.clone().add(chord),tip]){
          leaves.positions.push(point.x,point.y,point.z);
          const shade=.60+frondRandom()*.33;
          leaves.colors.push(shade*.90,shade,shade*.64);
        }
        leaves.indices.push(start,start+1,start+2);
      }
    }
  }
  const frondGeometry=new T.BufferGeometry();
  frondGeometry.setAttribute("position",new T.Float32BufferAttribute(leaves.positions,3));
  frondGeometry.setAttribute("color",new T.Float32BufferAttribute(leaves.colors,3));
  frondGeometry.setIndex(leaves.indices);frondGeometry.computeVertexNormals();
  const palmRandom=rng(937);
  for(const side of [-1,1]){
    for(let i=0;i<15;i++){
      const x=8.7+i*4.63,z=side*(5.82+.11*palmRandom());
      const h=6.68+palmRandom()*2.44;
      const bend=.19+(palmRandom()-.5)*.40;
      const at=t=>vec(x+bend*t*t,.10+h*t,z+side*.35*t*t);
      box(plaza,poolSide,1.69,.087,1.74,x,.047,z);
      box(plaza,plantBed,1.43,.093,1.50,x,.061,z);
      for(let s=0;s<7;s++) line(plaza,trunk,at(s/7),at((s+1)/7),.147-s*.006,.147-s*.006,true);
      const q=new T.Quaternion().setFromAxisAngle(up,palmRandom()*Math.PI*2);
      const size=.82+palmRandom()*.30;
      put(plaza,frondGeometry,palmGreen,at(1),[size,size,size],q);
    }
  }
  for(const {p,geometry,mat,entries} of batches.values()){
    const result=new T.InstancedMesh(geometry,mat,entries.length);
    entries.forEach((matrix,i)=>result.setMatrixAt(i,matrix));
    result.computeBoundingBox();p.add(result);
  }

  const hongKongTime=new Intl.DateTimeFormat("en-GB",{
    timeZone:"Asia/Hong_Kong",hourCycle:"h23",hour:"numeric",minute:"numeric"
  });
  root.userData.setPreviewView=()=>{
    const time=hongKongTime.formatToParts(new Date());
    const hour=Number(time.find(part=>part.type==="hour").value);
    const minute=Number(time.find(part=>part.type==="minute").value);
    for(const [minuteHand,hourHand] of handPairs){
      minuteHand.rotation.z=-minute*Math.PI/30;
      hourHand.rotation.z=-(hour%12+minute/60)*Math.PI/6;
    }
  };
  root.userData.setPreviewView();
  root.userData.detailViews={
    tower:{target:[8,26,0],theta:1.04,phi:1.39,span:59,frameWidth:65},
    clock:{target:[0,35.7,0],theta:1.188,phi:1.47,span:34.5,frameWidth:29},
    pools:{target:[17,21.3,0],theta:1.59,phi:1.853,distance:69,fieldOfView:48}
  };
  return root;
};
