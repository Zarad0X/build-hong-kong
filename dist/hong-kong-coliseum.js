/* Hong Kong Coliseum, above the Hung Hom Station podium. Local +z faces the harbour.
 * OSM fixes the plan; the original AA/BB sections fix the five profile elevations.
 * The 2009 entrance renovation and today's roof and piazza follow LCSD photos and aerial imagery.
 */
window.buildHongKongColiseum=function buildHongKongColiseum(){
  const T=window.THREE;
  const root=new T.Group();
  root.name="hong_kong_coliseum";
  const group=(name,parent=root)=>{
    const result=new T.Group();
    result.name=name;
    parent.add(result);
    return result;
  };
  const structure=group("coliseum_inverted_pyramid");
  const rooftop=group("coliseum_space_frame_roof_cover");
  const concourse=group("coliseum_four_gates_and_concourse");
  const westFoyer=group("coliseum_green_gate_and_foyer");
  const site=group("coliseum_piazza_and_podium");
  const furniture=group("coliseum_piazza_fittings");
  const northLanding=group("coliseum_station_approach");
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const up=v(0,1,0);
  const mat=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.82,...options});
  const cube=new T.BoxGeometry(1,1,1);
  const pole=new T.CylinderGeometry(1,1,1,7);
  const ring=new T.TorusGeometry(1,.012,7,72);
  const lampCover=new T.ConeGeometry(1,1,4);
  const textPlane=new T.PlaneGeometry(1,1);
  const item=new T.Object3D();
  const noRotation=new T.Quaternion();
  const flatRotation=new T.Quaternion().setFromAxisAngle(v(1,0,0),Math.PI/2);
  const batches=new Map();
  function batch(parent,geometry,material,position,scale,rotation=noRotation){
    const key=`${parent.id}/${geometry.id}/${material.id}`;
    if(!batches.has(key)) batches.set(key,{parent,geometry,material,matrices:[]});
    item.position.copy(position);
    item.scale.set(...scale);
    item.quaternion.copy(rotation);
    item.updateMatrix();
    batches.get(key).matrices.push(item.matrix.clone());
  }
  const box=(parent,material,w,h,d,x,y,z)=>batch(parent,cube,material,v(x,y,z),[w,h,d]);
  const cylinder=(parent,material,r,h,x,y,z)=>batch(parent,pole,material,v(x,y,z),[r,h,r]);
  function beam(parent,material,a,b,w,d=w,rounded=false){
    const delta=b.clone().sub(a);
    const rotation=new T.Quaternion().setFromUnitVectors(up,delta.clone().normalize());
    batch(parent,rounded?pole:cube,material,a.clone().lerp(b,.5),[w,delta.length(),d],rotation);
  }
  function mesh(parent,geometry,material){
    const result=new T.Mesh(geometry,material);
    parent.add(result);
    return result;
  }
  function seedRandom(seed){
    return ()=>{
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      return seed/4294967296;
    };
  }
  function art(width,height,paint,repeat=false){
    const canvas=document.createElement("canvas");
    canvas.width=width;canvas.height=height;
    paint(canvas.getContext("2d"),width,height);
    const texture=new T.CanvasTexture(canvas);
    texture.colorSpace=T.SRGBColorSpace;
    texture.anisotropy=8;
    if(repeat) texture.wrapS=texture.wrapT=T.RepeatWrapping;
    return texture;
  }
  function tiles(seed,columns,rows,base,wash,joint,stagger=false){
    return art(512,512,(ctx,width,height)=>{
      const rand=seedRandom(seed);
      const dx=width/columns,dy=height/rows;
      for(let row=0;row<rows;row++){
        const offset=stagger&&row%2?dx*.5:0;
        for(let col=-1;col<columns;col++){
          const x=col*dx+offset,y=row*dy;
          const tone=(rand()-.5)*wash;
          ctx.fillStyle=`rgb(${base.map(channel=>channel+tone).join(",")})`;
          ctx.fillRect(x,y,dx+.1,dy+.1);
          ctx.fillStyle=`rgba(49,44,35,${joint})`;
          ctx.fillRect(x,y,1.35,dy);ctx.fillRect(x,y,dx,1.5);
          ctx.fillStyle="rgba(249,245,232,.11)";
          ctx.fillRect(x+1.35,y+1.5,dx-1.35,1);
          ctx.fillRect(x+1.35,y+1.5,.6,dy-1.5);
        }
      }
      for(let i=0;i<5700;i++){
        const alpha=rand()*.075;
        ctx.fillStyle=rand()>.5?`rgba(255,255,255,${alpha})`:`rgba(47,37,26,${alpha})`;
        ctx.fillRect(rand()*width,rand()*height,rand()*3+.6,rand()*2+.5);
      }
    },true);
  }
  function washedPanels(columns,rows,seed,bump=false){
    const texture=art(1024,768,(ctx,w,h)=>{
      const rnd=seedRandom(seed);
      const pw=w/columns,ph=h/rows;
      for(let column=0;column<columns;column++){
        const columnTone=(rnd()-.5)*8;
        for(let row=0;row<rows;row++){
          const x=column*pw,y=row*ph;
          const light=223+columnTone+(rnd()-.5)*6;
          const fill=ctx.createLinearGradient(x,y,x+pw*.75,y+ph);
          fill.addColorStop(0,`rgb(${light+5},${light+2},${light-4})`);
          fill.addColorStop(1,`rgb(${light-2},${light-5},${light-11})`);
          ctx.fillStyle=bump?"#868686":fill;
          ctx.fillRect(x,y,pw+.25,ph+.25);
          ctx.fillStyle=bump?"#575757":"rgba(78,73,64,.31)";
          ctx.fillRect(x,y,pw,1.7);
          ctx.fillRect(x,y,2.2,ph);
          ctx.fillStyle=bump?"#818181":"rgba(255,255,241,.34)";
          ctx.fillRect(x+2.25,y+1.7,1.05,ph-1.7);
          ctx.fillRect(x+2.25,y+1.7,pw-2.25,1.1);
        }
      }
      if(bump) return;
      for(let i=0;i<19000;i++){
        ctx.fillStyle=rnd()>.45?"rgba(52,45,34,.11)":"rgba(255,255,252,.18)";
        ctx.fillRect(rnd()*w,rnd()*h,.45+rnd()*2,.45+rnd()*2);
      }
    },true);
    if(bump) texture.colorSpace=T.NoColorSpace;
    return texture;
  }
  function shellSurface(parent,material,corners,uvs){
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.Float32BufferAttribute(corners.flat(),3));
    geometry.setAttribute("uv",new T.Float32BufferAttribute(uvs.flat(),2));
    geometry.setIndex([0,1,2,0,2,3]);
    geometry.computeVertexNormals();
    return mesh(parent,geometry,material);
  }
  function surface(parent,material,polygon,elevation,repeat=4,holes=[]){
    const vertices=polygon.concat(...holes);
    const positions=vertices.flatMap(([x,z])=>[x,elevation,z]);
    const toPoints=loop=>loop.map(([x,z])=>new T.Vector2(x,z));
    const points=toPoints(vertices);
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.Float32BufferAttribute(positions,3));
    geometry.setAttribute("uv",new T.Float32BufferAttribute(vertices.flatMap(([x,z])=>[x/repeat,z/repeat]),2));
    const triangles=T.ShapeUtils.triangulateShape(toPoints(polygon),holes.map(toPoints));
    geometry.setIndex(triangles.flatMap(([a,b,c])=>{
      const ab=points[b].clone().sub(points[a]),ac=points[c].clone().sub(points[a]);
      return ab.cross(ac)>0?[a,c,b]:[a,b,c];
    }));
    geometry.computeVertexNormals();
    return mesh(parent,geometry,material);
  }
  function rectangle(parent,material,x,z,w,d,y,repeat){
    return surface(parent,material,[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]],y,repeat);
  }
  function profileRing(x,z,y){
    return [[-x,y,z],[x,y,z],[x,y,-z],[-x,y,-z]];
  }
  function skin(parent,materials,lower,upper,repeatX,repeatY,weather){
    for(let i=0;i<4;i++){
      const next=(i+1)%4;
      const lo=Math.hypot(lower[next][0]-lower[i][0],lower[next][2]-lower[i][2])/2/repeatX;
      const hi=Math.hypot(upper[next][0]-upper[i][0],upper[next][2]-upper[i][2])/2/repeatX;
      const run=i%2===0?upper[i][2]-lower[i][2]:upper[i][0]-lower[i][0];
      const rise=Math.hypot(upper[i][1]-lower[i][1],run)/repeatY;
      shellSurface(parent,materials[i%materials.length],
        [lower[i],lower[next],upper[next],upper[i]],[[-lo,0],[lo,0],[hi,rise],[-hi,rise]]);
      if(weather){
        const normal=v(...lower[next]).sub(v(...lower[i])).cross(v(...upper[i]).sub(v(...lower[i]))).normalize();
        const corners=[lower[i],lower[next],upper[next],upper[i]].map(position=>v(...position).addScaledVector(normal,.014).toArray());
        const atlas=[[.5-lo/(2*hi),0],[.5+lo/(2*hi),0],[1,1],[0,1]];
        const weatherUV=i%2===0?atlas:atlas.map(([u,v])=>[1-u,v]);
        shellSurface(parent,weather,corners,weatherUV);
      }
    }
  }
  const stone=mat(0xc8c2b1);
  const parapet=mat(0xd6cfc0);
  const cutStone=mat(0xaca89c);
  const paleRoofMetal=mat(0xa4a6a5,{roughness:.68});
  const roofTrim=mat(0xc1c2b7,{metalness:.23});
  const roofMembrane=art(768,768,ctx=>{
    const width=1024,height=1024;
    ctx.scale(.75,.75);
    ctx.fillStyle="#9d999c";ctx.fillRect(0,0,width,height);
    const rand=seedRandom(312);
    for(let x=0;x<width;x+=16){
      const tone=Math.round(150+rand()*15);
      ctx.fillStyle=`rgb(${tone+5},${tone},${tone+4})`;
      ctx.fillRect(x,0,16,height);
      ctx.fillStyle="#898789";ctx.fillRect(x,0,.6,height);
    }
    for(const [x,y,w,h,fill] of [[755,40,160,211,"#9d989d"],[601,117,130,425,"#a4a0a3"],[284,846,235,123,"#918e96"],[34,120,243,144,"#a19ca1"],[194,165,203,110,"#979395"]]){
      ctx.globalAlpha=.36;ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);
    }
    for(let i=0;i<6000;i++){
      ctx.globalAlpha=rand()*.095;ctx.fillStyle=rand()>.5?"#ddd9de":"#55505a";
      ctx.fillRect(rand()*width,rand()*height,rand()*4+.3,rand()*4+.3);
    }
    ctx.globalAlpha=1;
    ctx.strokeStyle="rgba(64,59,64,.2)";ctx.lineWidth=1;
    ctx.strokeRect(17,17,990,990);
  });
  const roofBase=mat(0xaaabaf,{map:roofMembrane,roughness:.94});
  const roofSkirt=mat(0xc0bfb7,{map:tiles(14,16,2,[214,213,207],6,.22),roughness:.62});
  const ceramic=washedPanels(9,7,27);
  const ceramicBump=washedPanels(9,7,27,true);
  const fasciaPanels=washedPanels(12,2,28);
  function panelWeather(side,soffit){
    const texture=art(1152,256,(ctx,w,h)=>{
      const rnd=seedRandom(187+side);
      const wash=ctx.createLinearGradient(0,0,0,h);
      if(soffit){
        wash.addColorStop(0,"rgba(72,64,50,.035)");
        wash.addColorStop(.83,"rgba(83,70,52,.012)");
        wash.addColorStop(1,"rgba(52,45,34,.24)");
      }else{
        wash.addColorStop(0,"rgba(68,65,58,.34)");
        wash.addColorStop(.21,"rgba(74,68,59,.045)");
        wash.addColorStop(1,"rgba(87,72,55,.12)");
      }
      ctx.fillStyle=wash;ctx.fillRect(0,0,w,h);
      for(let i=0;i<(soffit?45:126);i++){
        const x=rnd()*w,y=soffit?h-rnd()*35:rnd()*11;
        const length=6+rnd()**1.8*(soffit?25:125);
        const edge=soffit?Math.max(0,y-length):y;
        const streak=ctx.createLinearGradient(x,edge,x,edge+length);
        streak.addColorStop(soffit?1:0,`rgba(60,54,45,${(.04+rnd()*.27).toFixed(2)})`);
        streak.addColorStop(soffit?0:1,"rgba(74,67,60,0)");
        ctx.fillStyle=streak;
        ctx.fillRect(x,edge,.8+rnd()**2*10,length);
      }
    });
    return new T.MeshBasicMaterial({map:texture,transparent:true,opacity:soffit?.70:.58,depthWrite:false,toneMapped:false});
  }
  const soffit=[0xebe2cf,0xe6ddca,0xdbd1bf,0xe4dcca].map(color=>mat(color,{
    map:ceramic,bumpMap:ceramicBump,bumpScale:.044,
    emissiveMap:ceramic,emissive:0xccb69c,emissiveIntensity:.39
  }));
  const fascia=[mat(0xf2ebe2,{map:fasciaPanels,emissiveMap:fasciaPanels,emissive:0xc6baa8,emissiveIntensity:.16})];
  const soffitWeather=panelWeather(1,true);
  const fasciaWeather=panelWeather(3,false);
  const vent=mat(0x44474a,{metalness:.17});
  const ventFrame=mat(0x898982,{metalness:.23});
  const steel=mat(0x9ca2a0,{metalness:.22,roughness:.5});
  const whiteSteel=mat(0xe2e2d7,{metalness:.08,roughness:.53});
  const roofMast=mat(0xb0b1aa,{metalness:.34,roughness:.5});
  const louver=mat(0x666762,{metalness:.22});
  const shadow=mat(0x393c39);
  const shaft=mat(0x4c473c);
  const innerWall=mat(0x8b8171);
  const innerFloor=mat(0xada48f);
  const glazing=mat(0x244a4a,{roughness:.26,metalness:.2});
  const glassReflection=mat(0x80a6a1,{roughness:.3,transparent:true,opacity:.32,depthWrite:false});
  const transparentCanopy=mat(0xc3d4d0,{transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide,roughness:.41});
  const lampHead=mat(0x4d5351);
  const lampLens=mat(0xefead7,{emissive:0xe8bb6c,emissiveIntensity:.29});
  function tactileTexture(color,ridge){
    return art(256,256,(ctx,w,h)=>{
      ctx.fillStyle=color;ctx.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=64){
        ctx.fillStyle="rgba(73,62,46,.28)";ctx.fillRect(0,y,w,1.8);
        for(const x of [27,78,128,179,230]){
          ctx.fillStyle="rgba(89,58,39,.24)";ctx.fillRect(x+1,y+6,10,53);
          ctx.fillStyle=ridge;ctx.fillRect(x,y+5,8,52);
        }
      }
    },true);
  }
  const tactile=mat(0xc7ad6f,{map:tactileTexture("#c4aa62","#ebd49b")});
  const pavers=mat(0xafaaa4,{map:tiles(911,7,9,[190,187,179],17,.4,true)});
  const pavedLane=mat(0xa39f97,{map:tiles(971,7,9,[170,168,160],12,.34,true)});
  const undercroftPavers=mat(0x817b70,{map:tiles(317,7,9,[177,171,158],12,.28,true)});
  const paverDark=mat(0x666965,{map:tiles(156,7,9,[180,177,168],19,.28,true)});
  const entryPavers=mat(0xc4bfb0,{map:tiles(270,6,8,[201,194,181],17,.29,true)});
  const terracotta=mat(0xb6936d,{map:tiles(71,12,6,[196,174,148],18,.33,true)});
  const pavingEdge=mat(0x9c9b92);
  const podiumEdge=mat(0x8a8a83);
  const soil=mat(0x5c5743);
  const awningFabric=mat(0xddd8c3,{side:T.DoubleSide,transparent:true,opacity:.82,depthWrite:false});
  const trunk=mat(0x695e42);
  const shrubs=[0x5e683e,0x4b5835,0x697653,0x536441,0x6d7450].map(color=>mat(color));
  const leafGeometry=new T.IcosahedronGeometry(1,0);
  const frondMaterial=mat(0xffffff,{vertexColors:true,side:T.DoubleSide});
  const bark=mat(0x746952,{map:tiles(911,16,4,[172,165,145],21,.26)});
  const earth=mat(0x77775a,{map:tiles(171,13,13,[160,164,119],39,.05)});
  const warmSeat=mat(0x9d7454);

  // Recessed louvre at the narrow end of the tile soffit, white fascia and folded gutter cap.
  const roofEave=profileRing(51.77,52.82,24.23);
  skin(structure,soffit,profileRing(35.9,34.78,7.37),profileRing(50.02,51.02,19.50),7.65,5.95,soffitWeather);
  skin(structure,fascia,profileRing(50.02,51.02,19.50),roofEave,10.5,9.45,fasciaWeather);
  skin(structure,[roofTrim],roofEave,profileRing(51.76,52.81,24.38),8,1);
  skin(rooftop,[ventFrame],profileRing(51.76,52.81,24.38),profileRing(48.15,49.2,24.29),8,3);
  skin(rooftop,[roofSkirt],profileRing(48.15,49.2,24.29),profileRing(45.03,46.08,29.10),6.7,3.9);
  shellSurface(rooftop,roofBase,
    [[-45.03,29.1,46.08],[45.03,29.1,46.08],[45.03,29.1,-46.08],[-45.03,29.1,-46.08]],
    [[0,0],[1,0],[1,1],[0,1]]);
  const roofEdge=profileRing(45.03,46.08,29.11);
  for(let side=0;side<4;side++){
    beam(rooftop,roofTrim,v(...roofEdge[side]),v(...roofEdge[(side+1)%4]),.11);
  }

  function ventGrille(parent,x,y,z,w,h){
    box(parent,ventFrame,w+.14,h+.13,.105,x,y,z-.015);
    box(parent,vent,w,h,.095,x,y,z+.045);
    for(let k=-2;k<=2;k++) box(parent,steel,w,.041,.11,x,y+k*h/5,z+.08);
  }
  const services=group("coliseum_roof_vents",rooftop);
  for(const [x,z,w,d] of [[-7,-18,5.7,4.9],[9.6,-18,5.5,4.8],[-7.7,10.5,5.9,4.8],[9.5,10.7,5.5,4.7],[-41,-39,2.2,1.8],[-23.3,40,2.1,1.8],[41.6,-27.4,1.8,2.1],[23,32.6,1.8,1.5],[-14.5,20,3.8,3.7]]){
    box(services,roofTrim,w+.3,.09,d+.3,x,29.15,z);
    box(services,ventFrame,w,.35,d,x,29.35,z);
    box(services,paleRoofMetal,w+.13,.09,d+.13,x,29.55,z);
    ventGrille(services,x,29.36,z+d*.5,w*.86,.27);
  }
  const skirtVents=[[-35,-29,-23,-17,29,44],[-35,-29,-14,9,29,38],[-32,-26,-21,-15,28],[-35]];
  for(let i=0;i<4;i++){
    const side=group(`coliseum_roof_elevation_${i+1}`,rooftop);
    side.rotation.y=i*Math.PI/2;
    const edge=i%2?48.15:49.2;
    const grilleRotation=new T.Quaternion().setFromAxisAngle(v(1,0,0),.575);
    for(const x of skirtVents[i]){
      const z=edge-1.73;
      batch(side,cube,roofTrim,v(x,26.97,z),[1.82,1.56,.15],grilleRotation);
      batch(side,cube,vent,v(x,26.99,z+.09),[1.55,1.31,.12],grilleRotation);
      for(let j=-2;j<=2;j++){
        batch(side,cube,ventFrame,v(x,27+j*.206,z+.17-j*.134),[1.56,.04,.12],grilleRotation);
      }
    }
    for(const x of [-40.8,40.8]){
      box(side,roofTrim,.24,.16,2.6,x,24.52,edge+.76);
    }
    for(const x of [-39.8,22.3,42]) cylinder(side,roofMast,.036,.72,x,24.77,edge+2.3);
    for(let x=-46;x<=46;x+=1.86) box(side,roofTrim,.083,.059,.23,x,24.41,edge+.94);
    for(const x of i===0?[-38.6,29.4]:i===1?[37.0]:[]){
      for(const dx of [-.24,.24]){
        beam(side,paleRoofMetal,v(x+dx,24.42,edge+.24),v(x+dx,29.39,edge-3.31),.022,.022,true);
        beam(side,paleRoofMetal,v(x+dx,29.39,edge-3.31),v(x+dx,29.39,edge-3.71),.022,.022,true);
      }
      for(let rung=0;rung<17;rung++){
        const t=rung/16;
        beam(side,steel,v(x-.242,24.6+4.45*t,edge+.094-3.12*t),v(x+.242,24.6+4.45*t,edge+.094-3.12*t),.014,.014,true);
      }
    }
  }
  // The four corner box supports remain legible below the overhanging bowl.
  for(const x of [-32.3,31.55]) for(const z of [-31.45,31.1]){
    box(concourse,stone,6.7,7.65,6.6,x,3.825,z);
    box(concourse,parapet,6.88,.23,6.8,x,6.46,z);
    box(concourse,cutStone,6.73,.25,6.64,x,.125,z);
  }
  box(concourse,shadow,69.5,7.31,67.3,-.41,3.655,-.05);
  box(concourse,stone,79.46,.52,77.48,-.42,4.15,-.06);
  box(concourse,innerFloor,85.18,.36,82.46,-.42,4.30,-.06);
  const gateColors=[0x196fba,0x9b302b,0xd3aa2d,0x188268];
  const gateInitials=["B","R","Y","G"];
  const gates=gateColors.map(color=>mat(color,{roughness:.66}));
  const plaque=mat(0xacaead,{metalness:.22,roughness:.46});
  const ivoryPanel=mat(0xe1ded2);
  const fixtureDark=mat(0x4d4d48);
  const noticePaper=mat(0xe2dece);
  const antiSlip=mat(0x605f57);
  const slate=mat(0x686968,{map:tiles(550,6,8,[156,161,166],11,.25,true)});
  const charcoal=mat(0x4f5555,{map:tiles(552,5,7,[124,132,137],13,.29,true)});
  function lettering(parent,text,x,y,z,w,h,style={}){
    const {color="#f5f3ea",background,align="center",font=90,fontWeight=650,fontFamily="'PingFang HK',Arial,sans-serif"}=style;
    const textureWidth=Math.max(128,Math.min(1536,Math.round(144*w/h)));
    const texture=art(textureWidth,128,(ctx,width)=>{
      const height=160;
      ctx.scale(1,.8);
      if(background){ctx.fillStyle=background;ctx.fillRect(0,0,width,height);}
      ctx.fillStyle=color;
      ctx.textAlign=align;
      ctx.textBaseline="middle";
      ctx.font=`${fontWeight} ${font}px ${fontFamily}`;
      ctx.fillText(text,align==="left"?15:width/2,height*.53,width-30);
    });
    batch(parent,textPlane,new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,alphaTest:.16,toneMapped:false}),v(x,y,z),[w,h,1]);
  }
  function gateBand(parent,side,width,z){
    const texture=art(3072,48,(ctx,pixels,height)=>{
      ctx.fillStyle=side===2?"#383324":"#f5f3ea";
      ctx.textBaseline="middle";
      ctx.textAlign="center";
      const first=[59,49,79,69][side];
      const numbers=[-28,-23,-18,-13,-8,8,13,18,23,28];
      ctx.font="600 30px Arial";
      numbers.forEach((x,index)=>{
        ctx.fillText(String(first-index),(x/width+.5)*pixels,height*.5,25);
      });
      ctx.font="550 24px 'PingFang HK', Arial, sans-serif";
      ctx.fillText("AISLE 段",pixels*.5,height*.52,100);
    });
    const ink=new T.MeshBasicMaterial({map:texture,transparent:true,alphaTest:.14,depthWrite:false,toneMapped:false});
    batch(parent,textPlane,ink,v(0,6,z),[width,.60,1]);
  }
  function gatePlaque(parent,side,x,y,z,w=2.65,h=.97,arrow=false){
    const textColor=side===2?"#252820":"#f2f3eb";
    box(parent,plaque,w+.071,h+.08,.105,x,y,z-.034);
    box(parent,gates[side],w,h,.065,x,y,z+.024);
    lettering(parent,gateInitials[side],x-w*.265,y,z+.059,w*.44,h*.95,{color:textColor,font:139,fontWeight:580});
    box(parent,plaque,.023,h,.015,x-w*.018,y,z+.061);
    const tag=art(112,280,(ctx,ww,hh)=>{
      ctx.fillStyle=textColor;ctx.textBaseline="middle";ctx.textAlign="center";
      ctx.font="450 50px 'PingFang HK',sans-serif";ctx.fillText("閘",ww/2,hh*.16);
      ctx.save();ctx.translate(ww/2,hh*.64);ctx.rotate(-Math.PI/2);
      ctx.font="500 40px Arial";ctx.fillText("GATE",0,0);ctx.restore();
    });
    batch(parent,textPlane,new T.MeshBasicMaterial({map:tag,transparent:true,alphaTest:.17,depthWrite:false,toneMapped:false}),
      v(x+w*.09,y,z+.060),[w*.18,h*.87,1]);
    if(arrow) lettering(parent,"↓",x+w*.345,y,z+.06,w*.29,h*.87,{color:textColor,font:139});
  }
  function guardrail(parent,x1,z1,x2,z2,y1,y2,material=steel,posts=1.75,lower=true){
    for(const h of lower?[.24,.59,1.035]:[.96]){
      const radius=h>.9?.027:.019;
      beam(parent,material,v(x1,y1+h,z1),v(x2,y2+h,z2),radius,radius,true);
    }
    const count=Math.ceil(Math.hypot(x2-x1,z2-z1)/posts);
    for(let i=0;i<=count;i++){
      const t=i/count;
      const x=x1+(x2-x1)*t,y=y1+(y2-y1)*t,z=z1+(z2-z1)*t;
      cylinder(parent,material,.027,1.055,x,y+.522,z);
      cylinder(parent,ventFrame,.049,.028,x,y+.025,z);
    }
  }
  function door(parent,x,z,y,w,h,material=glazing){
    box(parent,shadow,w+.17,h+.16,.17,x,y+h*.5,z-.12);
    box(parent,material,w,h,.12,x,y+h*.5,z-.025);
    for(const side of [-1,0,1]) box(parent,steel,.047,h,.085,x+side*w/2,y+h*.5,z+.057);
    for(const level of [.02,.45,.83,.985]) box(parent,steel,w,.044,.085,x,y+h*level,z+.057);
    for(const side of [-1,1]) box(parent,whiteSteel,.19,.034,.075,x+side*.17,y+.98,z+.088);
  }
  function solidSlope(parent,material,x,w,inside,outside,low,high,thickness){
    const dist=outside-inside;
    const run=Math.hypot(dist,high-low);
    const rotation=new T.Quaternion().setFromAxisAngle(v(1,0,0),Math.atan2(high-low,dist));
    batch(parent,cube,material,v(x,(low+high)*.5-thickness*.5,(inside+outside)*.5),[w,thickness,run],rotation);
  }
  function stairs(parent,x,w,topZ,bottomZ,topY,bottomY,split=true){
    const count=Math.max(2,Math.round((topY-bottomY)/.155));
    const landingDepth=split?1.38:0;
    const tread=(bottomZ-topZ-landingDepth)/count;
    const halfway=Math.floor(count/2);
    const riser=(topY-bottomY)/count;
    for(let i=0;i<count;i++){
      const landing=split&&i===halfway?landingDepth:0;
      const z=topZ+i*tread+(i>halfway?landingDepth:0);
      const y=topY-i*riser;
      box(parent,stone,w,y-bottomY+.12,tread+landing,x,(y+bottomY-.12)*.5,z+(tread+landing)/2);
      box(parent,cutStone,w,.027,.032,x,y+.004,z+tread+landing-.026);
      box(parent,antiSlip,w-.06,.011,.072,x,y+.016,z+tread+landing-.073);
      box(parent,parapet,w-.016,.031,.014,x,y-riser*.64,z+tread+landing+.004);
    }
    for(const side of [-1,1]){
      const edge=x+side*(w/2+.15);
      solidSlope(parent,parapet,edge,.31,topZ-.21,(topZ+bottomZ-landingDepth)/2,topY+.8-(topY-bottomY)/2,topY+.8,.89);
      solidSlope(parent,parapet,edge,.31,(topZ+bottomZ+landingDepth)/2,bottomZ+.13,bottomY+.78,(topY+bottomY)/2+.8,.89);
      if(split) box(parent,parapet,.31,.9,landingDepth,edge,(topY+bottomY)*.5+.35,(topZ+bottomZ)*.5);
      guardrail(parent,edge,topZ,edge,bottomZ,topY-.1,bottomY-.06,steel,3,false);
    }
    for(let i=1;i<Math.ceil(w/3.6);i++){
      const line=x-w/2+i*w/Math.ceil(w/3.6);
      guardrail(parent,line,topZ,line,bottomZ,topY,bottomY,steel,2.6,false);
    }
    for(const z of [topZ-.65,bottomZ+.51]){
      const y=z<topZ?topY:bottomY;
      rectangle(parent,tactile,x,z,w,.36,y+.03,1.3);
    }
  }
  for(let i=0;i<4;i++){
    const side=group(`coliseum_gate_${["blue","red","yellow","green"][i]}`,concourse);
    side.rotation.y=i*Math.PI/2;
    const setback=i%2?36.3:35.16;
    const deckFront=i%2?42.54:41.21;
    const deckHalf=i%2?41.14:42.56;
    const halfWall=i%2?30.3:32.1;
    const accent=gates[i];
    box(side,shadow,2*halfWall,3.9,.52,0,1.96,setback-.11);
    box(side,ventFrame,2*halfWall,.21,.2,0,7.37,setback+.115);
    box(side,louver,2*halfWall,1.04,.38,0,6.76,setback+.19);
    for(let row=0;row<22;row++) box(side,steel,2*halfWall,.011,.43,0,6.272+row*.0456,setback+.22);
    for(let x=-halfWall+2.75;x<halfWall;x+=4){
      box(side,ventFrame,.039,1.036,.035,x,6.76,setback+.449);
    }
    box(side,accent,2*halfWall,.55,.43,0,5.99,setback+.25);
    const plateCentre=[-11.3,10.7,9.7,1.7][i];
    box(side,ivoryPanel,i===3?50:31,.77,.34,i===0?-7:i===1?4:i===2?13:3,3.77,deckFront+.09);
    box(side,accent,i===3?50:31,.18,.38,i===0?-7:i===1?4:i===2?13:3,3.29,deckFront+.09);
    if(i!==3) gatePlaque(side,i,plateCentre,3.79,deckFront+.29);
    if(i===2){
      lettering(side,"香港體育館",17.25,3.94,deckFront+.275,9,.51,{color:"#646566",font:143});
      lettering(side,"HONG KONG COLISEUM",17.25,3.55,deckFront+.275,11.45,.30,{color:"#686969",font:112,fontWeight:740});
      box(side,shadow,14.7,2.54,.20,13.1,1.77,deckFront-.15);
      box(side,ivoryPanel,14.8,.85,.25,13.1,.83,deckFront-.044);
      box(side,plaque,14.59,.084,.24,13.1,1.279,deckFront-.030);
      for(let x=5.8;x<20.48;x+=.143){
        box(side,ventFrame,.049,1.70,.21,x,1.974,deckFront-.010);
        box(side,steel,.049,.074,.23,x,1.18,deckFront+.012);
      }
    }
    gateBand(side,i,2*halfWall,setback+.475);
    box(side,shadow,2*halfWall,1.4,.25,0,5.095,setback+.21);
    for(const x of [-26,-19,-12,-5,5,12,19,26]){
      box(side,stone,.41,1.62,.6,x,5.26,setback+.30);
    }
    for(let x=-halfWall+.8;x<halfWall;x+=4.55){
      box(side,stone,.52,3.88,4.56,x,1.94,setback+2.06);
      if(i!==3){
        door(side,x+1.32,setback+.58,.04,1.95,2.5);
        box(side,innerWall,1.28,3.77,.44,x+3.24,1.89,setback+.39);
      }
    }
    for(const x of [-25,-18,-11,-4,4,11,18,25]){
      box(side,ventFrame,.52,.17,.24,x,7.28,setback+.5);
      box(side,lampLens,.35,.09,.078,x,7.31,setback+.64);
      box(side,steel,.91,.042,.19,x,7.154,setback+.48);
    }
    for(const x of [-26,-17,-8,9,18,27]){
      box(side,fixtureDark,.21,.34,.15,x,2.90,deckFront-.14);
      box(side,lampLens,.12,.21,.018,x,2.90,deckFront-.054);
    }
    if(i===0||i===2){
      const w=i===0?14.6:12.1;
      const x=i===0?-.38:.1;
      stairs(side,x,w,deckFront,54.02,4.46,0);
      guardrail(side,-deckHalf,deckFront,x-w/2-.19,deckFront,4.45,4.45);
      guardrail(side,x+w/2+.19,deckFront,deckHalf,deckFront,4.45,4.45);
      if(i===0){
        const barrier=group("coliseum_blue_gate_steel_barricades",side);
        for(const bx of [-11.15,-8.79,8.61,10.97]){
          const bz=53.95;
          for(const y of [.16,.21,.99]) beam(barrier,steel,v(bx-1.06,y,bz),v(bx+1.06,y,bz),.021,.021,true);
          for(let bar=-9;bar<=9;bar++) cylinder(barrier,steel,.014,.795,bx+bar*.111,.598,bz);
          for(const dx of [-1.065,1.065]){
            cylinder(barrier,steel,.023,.98,bx+dx,.513,bz);
            beam(barrier,steel,v(bx+dx,.056,bz-.22),v(bx+dx,.056,bz+.22),.025,.025,true);
          }
        }
      }
    }else{
      guardrail(side,-deckHalf,deckFront,deckHalf,deckFront,4.45,4.45);
    }
  }

  // West piazza entrance, rebuilt with a turquoise glass lobby and a white steel tree canopy.
  westFoyer.rotation.y=-Math.PI/2;
  const foyerGreen=mat(0x397b71);
  const glassPanes=[0x376d69,0x51877d,0x609c90,0x4c8578,0x3b746e].map(color=>mat(color,{
    roughness:.24,metalness:.15,transparent:true,opacity:.52,depthWrite:false
  }));
  const mirrorGlass=mat(0xadc6be,{roughness:.29,transparent:true,opacity:.18,depthWrite:false});
  const canopySteel=mat(0xd3d7cf,{roughness:.56});
  const foldedPanel=mat(0xaeb3b0,{roughness:.65,metalness:.24});
  const paleTactile=mat(0xc8bca8,{map:tactileTexture("#c6bca5","#e2d9c6")});
  const lobbySoffit=mat(0x898b83);
  const lobbyWall=mat(0xa5aa9e);
  const matting=mat(0x743c39);
  const seed=seedRandom(231);
  box(westFoyer,ivoryPanel,52.5,.63,9.25,1.2,4.19,40.89);
  box(westFoyer,ivoryPanel,30.9,.52,.41,-.05,3.61,45.45);
  box(westFoyer,lobbyWall,29.5,.12,.22,-.05,3.29,45.52);
  box(westFoyer,gates[3],5.4,.88,.24,15.75,3.55,46.15);
  gatePlaque(westFoyer,3,14.45,3.55,46.31,2.77,.87,true);
  rectangle(westFoyer,charcoal,.1,47.84,40.8,9.0,.055,3.4);
  rectangle(westFoyer,slate,.1,41.8,28.9,7.35,.066,3.4);
  rectangle(westFoyer,paleTactile,-.32,50.8,36.2,.21,.059,1.3);
  rectangle(westFoyer,paleTactile,-6,48.45,.25,4.50,.061,1.3);
  rectangle(westFoyer,paleTactile,-6,50.8,.49,.43,.064,1.3);
  box(westFoyer,charcoal,29.35,.135,.41,-.18,.11,45.43);
  box(westFoyer,lobbyWall,27.8,3.3,.17,-.05,1.66,38.2);
  box(westFoyer,stone,27.83,.15,7.4,-.05,3.48,41.92);
  for(let x=-13.7;x<14;x+=.225){
    box(westFoyer,lobbySoffit,.064,.048,7.6,x,3.374,41.8);
  }
  for(const x of [-11,-5,1,7,12]){
    for(const z of [39.1,43.1]){
      cylinder(westFoyer,steel,.094,.055,x,3.343,z);
      cylinder(westFoyer,lampLens,.073,.044,x,3.306,z);
    }
    cylinder(westFoyer,foyerGreen,.29,3.23,x,1.74,42.3);
  }
  box(westFoyer,innerWall,3.7,.91,1.18,6.1,.55,39.85);
  box(westFoyer,stone,3.79,.083,1.29,6.1,1.035,39.85);
  box(westFoyer,matting,4.1,.043,1.95,-6, .20,45.32);
  for(const [w,d,y,z] of [[4.4,.46,.105,46.27],[4.4,.37,.17,45.93]]){
    box(westFoyer,charcoal,w,y,d,-6,.5*y,z);
    box(westFoyer,ivoryPanel,w,.018,.043,-6,y+.014,z+d*.5-.027);
  }
  guardrail(westFoyer,-8.13,45.78,-8.13,46.55,.14,.043,steel,.62,false);
  const mapKiosk=group("coliseum_tactile_map_stand",westFoyer);
  mapKiosk.position.set(10.43,.057,47.3);
  box(mapKiosk,fixtureDark,.64,.105,.44,0,.052,0);
  box(mapKiosk,plaque,.59,.55,.32,0,.334,0);
  box(mapKiosk,ventFrame,.67,.75,.20,0,.965,.005);
  box(mapKiosk,plaque,.58,.59,.031,0,.927,.115);
  rectangle(westFoyer,tactile,10.43,47.87,.56,.52,.061,1.6);
  const mapDiagram=art(432,512,(ctx,w,h)=>{
    ctx.fillStyle="#ece9db";ctx.fillRect(0,0,w,h);
    ctx.fillStyle="#304e5a";ctx.fillRect(0,0,w,65);
    ctx.fillStyle="#eeead7";ctx.textAlign="center";ctx.font="700 38px 'PingFang HK', sans-serif";
    ctx.fillText("香港體育館",w*.5,47);
    ctx.fillStyle="#404e48";ctx.font="650 24px Arial";ctx.fillText("HONG KONG COLISEUM",w*.5,102);
    ctx.lineWidth=5;ctx.strokeStyle="#45636f";ctx.strokeRect(79,142,265,252);
    ctx.fillStyle="#739d91";ctx.fillRect(145,197,136,120);
    for(const [x,y,color] of [[145,181,"#cfba55"],[145,319,"#597f9e"],[124,213,"#71a56c"],[283,213,"#b16657"]]){
      ctx.fillStyle=color;ctx.fillRect(x,y,18,18);
    }
    ctx.fillStyle="#556769";ctx.textAlign="center";ctx.font="600 28px 'PingFang HK',sans-serif";
    ctx.fillText("位置圖  LOCATION MAP",w*.50,450);
  });
  batch(mapKiosk,textPlane,new T.MeshBasicMaterial({map:mapDiagram,toneMapped:false}),v(0,.94,.134),[.50,.53,1]);
  for(let i=0;i<16;i++){
    const x=-13.77+i*1.74;
    const z=45.45;
    box(westFoyer,glassPanes[i%5],1.675,3.05,.048,x,1.69,z);
    box(westFoyer,glassReflection,.099,2.89,.028,x+.64,1.67,z+.036);
    box(westFoyer,foyerGreen,.032,3.07,.12,x-.852,1.69,z+.015);
    for(const y of [.301,1.038,2.25,3.11]){
      box(westFoyer,mirrorGlass,1.67,.022,.023,x,y,z+.031);
      for(const dx of [-.64,.64]){
        box(westFoyer,steel,.068,.042,.045,x+dx,y+.025,z+.06);
      }
    }
    if(i===4||i===5||i===10||i===11){
      const hand=x+(i%2?-.46:.46);
      beam(westFoyer,whiteSteel,v(hand,.86,z+.13),v(hand,1.63,z+.13),.017,.017,true);
      for(const y of [.926,1.55]) beam(westFoyer,steel,v(hand,y,z+.03),v(hand,y,z+.133),.012,.012,true);
    }
  }
  for(const x of [-13.91,-5.4,5.49,14.01]){
    box(westFoyer,foyerGreen,.19,2.99,.41,x,1.54,45.54);
    box(westFoyer,glassPanes[3],.10,1.72,.36,x,1.94,45.79);
  }
  for(const x of [-14.3,14.2]){
    for(let i=0;i<6;i++){
      const z=36.5+i*1.52;
      box(westFoyer,glassPanes[i%5],.15,3.0,1.44,x,1.55,z);
      box(westFoyer,foyerGreen,.21,3.12,.064,x,1.56,z-.735);
    }
  }
  for(const x of [-22.5]){
    box(westFoyer,stone,11.0,3.75,.65,x,1.89,43.32);
    ventGrille(westFoyer,x,1.85,43.67,6.55,2.44);
    door(westFoyer,x-4.1,43.72,.03,1.51,2.67,innerWall);
  }
  const ticketOffice=group("coliseum_box_office",westFoyer);
  ticketOffice.position.set(21.25,0,42.9);
  const satin=mat(0xaeb3b0,{roughness:.43,metalness:.36});
  const blackGranite=mat(0x252c2e,{map:tiles(40,4,5,[140,144,142],5,.10),roughness:.59});
  const counterInterior=mat(0xb8ad91,{emissive:0x8e7954,emissiveIntensity:.14});
  box(ticketOffice,ivoryPanel,9.9,3.41,1.65,0,1.71,-1.18);
  box(ticketOffice,fixtureDark,8.04,.15,.42,.03,3.22,.055);
  box(ticketOffice,satin,7.94,.54,.17,.03,2.86,.46);
  lettering(ticketOffice,"城市售票網售票處",-1.9,2.87,.549,3.62,.43,{color:"#292d2c",font:121,fontFamily:"'Songti TC',serif"});
  lettering(ticketOffice,"URBTIX BOX OFFICE",1.8,2.86,.549,3.43,.42,{color:"#292d2c",font:117,fontFamily:"Georgia,serif"});
  box(ticketOffice,blackGranite,7.82,.94,.44,.05,.488,.15);
  box(ticketOffice,blackGranite,7.94,.117,.68,.05,.989,.19);
  box(ticketOffice,blackGranite,1.90,.165,.77,2.70,.801,.30);
  for(const [i,x] of [-.94,1.0].entries()){
    box(ticketOffice,counterInterior,1.82,1.56,.36,x,1.79,-.44);
    box(ticketOffice,mirrorGlass,1.81,1.49,.023,x,1.80,.285);
    box(ticketOffice,ivoryPanel,1.8,.47,.027,x,2.32,.245);
    lettering(ticketOffice,String(i+1),x,2.31,.274,.23,.27,{color:"#283139",background:"#e9dbb6",font:139});
    box(ticketOffice,fixtureDark,.55,.36,.105,x-.49,1.35,-.11);
    lettering(ticketOffice,"URBTIX",x-.49,1.35,-.052,.50,.26,{color:"#e9e9e0",background:"#25434c",font:97});
    for(let slat=0;slat<13;slat++){
      box(ticketOffice,ivoryPanel,1.68,.023,.045,x,1.18+slat*.069,.135);
    }
  }
  for(const x of [-3.82,-1.91,0,1.92,3.87]) box(ticketOffice,satin,.063,1.63,.076,x,1.842,.311);
  for(const [x,y] of [[-3.3,1.44],[-2.58,1.44],[-3.3,2.03],[-2.58,2.03],[2.72,1.33],[3.37,2.05]]){
    box(ticketOffice,noticePaper,.56,.44,.011,x,y,.288);
    for(let row=0;row<5;row++) box(ticketOffice,ventFrame,.40,.008,.013,x,y+.128-row*.045,.294);
  }
  guardrail(ticketOffice,-3.75,1.2,3.85,1.2,0,0,steel,1.47);
  guardrail(ticketOffice,-3.75,2.48,2.65,2.48,0,0,steel,1.47);
  for(const x of [-4.7,4.65]){
    box(ticketOffice,ivoryPanel,.64,1.74,.38,x,.87,.50);
    box(ticketOffice,steel,.60,.96,.047,x,1.25,.706);
    lettering(ticketOffice,"URBTIX",x,1.45,.735,.49,.29,{background:"#26465a",font:103});
    box(ticketOffice,fixtureDark,.48,.32,.069,x,1.15,.725);
  }
  const yCanopy=x=>6.38+3.05*(Math.abs(x)/36)**2.85;
  const facadeCanopy=group("coliseum_glazed_canopy",westFoyer);
  const canopyGlassPositions=[];
  for(let i=0;i<=24;i++){
    const x=-36+i*3,xNext=x+3;
    const y=yCanopy(x),yn=yCanopy(xNext);
    beam(facadeCanopy,canopySteel,v(x,6.07,40.4),v(x,y,53.58),.076,.076,true);
    if(i===24) continue;
    beam(facadeCanopy,whiteSteel,v(x,y,53.12),v(xNext,yn,53.12),.094,.094,true);
    beam(facadeCanopy,whiteSteel,v(x,6.05,40.62),v(xNext,6.05,40.62),.075,.075,true);
    canopyGlassPositions.push(x,6.15,40.64,xNext,6.15,40.64,xNext,yn+.035,53.02,
      x,6.15,40.64,xNext,yn+.035,53.02,x,y+.035,53.02);
  }
  const canopyGlazing=new T.BufferGeometry();
  canopyGlazing.setAttribute("position",new T.Float32BufferAttribute(canopyGlassPositions,3));
  canopyGlazing.computeVertexNormals();
  mesh(facadeCanopy,canopyGlazing,transparentCanopy);
  for(let i=0;i<9;i++){
    const x=-32+i*8.0;
    const y=yCanopy(x);
    cylinder(facadeCanopy,canopySteel,.135,4.1,x,2.05,50.26);
    cylinder(facadeCanopy,steel,.31,.067,x,.043,50.26);
    cylinder(facadeCanopy,canopySteel,.194,.145,x,.134,50.26);
    for(const z of [50.03,50.49]){
      for(const dx of [-.17,.17]) cylinder(facadeCanopy,fixtureDark,.027,.022,x+dx,.082,z);
    }
    const split=v(x,4.03,50.26);
    for(const delta of [-3.63,3.63]){
      beam(facadeCanopy,canopySteel,split,v(x+delta,yCanopy(x+delta),53.17),.081,.081,true);
      beam(facadeCanopy,canopySteel,split,v(x+delta,6.07,41.0),.058,.058,true);
    }
    beam(facadeCanopy,canopySteel,split,v(x,y,53.18),.062,.062,true);
  }
  const ticketBooth=group("coliseum_piazza_refreshment_kiosk",concourse);
  ticketBooth.position.set(-27,0,3.55);
  box(ticketBooth,stone,17.5,3.31,4.2,0,1.655,43.42);
  box(ticketBooth,parapet,16.2,1.06,.24,-.58,.73,45.59);
  for(let i=0;i<6;i++){
    const x=-7.65+i*2.62;
    box(ticketBooth,ventFrame,2.29,1.35,.12,x,1.941,45.59);
    for(let slat=0;slat<14;slat++){
      box(ticketBooth,parapet,2.25,.020,.061,x,1.321+slat*.088,45.65);
    }
    box(ticketBooth,ventFrame,2.32,.10,.22,x,1.28,45.66);
    box(ticketBooth,steel,.053,1.34,.12,x,1.94,45.68);
  }
  box(ticketBooth,matting,16.2,.39,.26,-.59,2.99,45.65);
  for(const x of [-5.1,0,5.05]){
    lettering(ticketBooth,"Deli-C",x,3.0,45.789,2.4,.30,{color:"#f0e6dc",font:104});
  }
  // Folded silver roof continues down one side of the ticket booth as parallel ribs.
  const kioskProfile=[[-8.9,0],[-8.9,2.06],[-8.36,3.03],[-7.6,3.49],[-6.55,3.81],[8.79,3.81]];
  const kioskSkin=mat(0xaab0ac,{side:T.DoubleSide});
  for(let k=0;k<kioskProfile.length-1;k++){
    const [x,y]=kioskProfile[k],[nx,ny]=kioskProfile[k+1];
    shellSurface(ticketBooth,kioskSkin,
      [[x,y,40.5],[nx,ny,40.5],[nx,ny,46.26],[x,y,46.26]],[[0,0],[1,0],[1,1],[0,1]]);
    for(let i=0;i<22;i++){
      const z=40.54+i*.27;
      beam(ticketBooth,foldedPanel,v(x,y+.05,z),v(nx,ny+.05,z),.05,.082);
    }
  }

  // The east ramp rises past Red Gate. The station-side landing also ties into the ring.
  const redApproach=group("coliseum_red_gate_ramp",concourse);
  redApproach.rotation.y=Math.PI/2;
  function ramp(parent,x,w,topZ,bottomZ,high,low){
    solidSlope(parent,stone,x,w,topZ,bottomZ,low,high,.32);
    for(const side of [-1,1]){
      const edge=x+w*.5*side;
      solidSlope(parent,parapet,edge,.42,topZ,bottomZ,low+.35,high+.35,.35);
      guardrail(parent,edge,topZ,edge,bottomZ,high,low,steel,2.65);
    }
  }
  const parallelRamp=group("coliseum_accessible_switchback",redApproach);
  parallelRamp.rotation.y=-Math.PI/2;
  parallelRamp.position.set(0,0,43.55);
  ramp(parallelRamp,0,3.8,4,28,4.46,1.91);
  ramp(parallelRamp,4.29,3.8,4,28,0,1.91);
  rectangle(parallelRamp,entryPavers,2.145,29.60,8.36,3.24,1.91);
  box(parallelRamp,stone,8.36,.28,3.24,2.145,1.77,29.60);
  guardrail(parallelRamp,-2.04,31.22,6.32,31.22,1.91,1.91);
  box(redApproach,stone,9.5,.32,4.9,-6.0,4.28,44.25);
  guardrail(redApproach,-10.75,46.70,-1.25,46.70,4.44,4.44);
  stairs(redApproach,21.8,9.3,42.54,54.2,4.46,0);
  const westSteps=group("coliseum_west_piazza_access",concourse);
  westSteps.rotation.y=-Math.PI/2;
  stairs(westSteps,-23.5,8.3,43.2,52.28,4.46,0);
  const stationRamp=group("coliseum_station_drop_off_paths",northLanding);
  stationRamp.rotation.y=Math.PI;
  ramp(stationRamp,-22.0,4.28,50.3,65.1,2.1,0);
  ramp(stationRamp,-17.37,4.28,50.3,65.1,2.1,4.46);
  rectangle(stationRamp,entryPavers,-19.72,49.23,9.08,2.22,2.10);
  box(stationRamp,stone,9.08,.27,2.22,-19.72,1.97,49.23);

  // The raised arena is on a larger irregular deck. Only its immediate approaches are modelled.
  const perimeter=[[-112,-55.4],[-40,-56.8],[-30.1,-60.4],[58.8,-64.7],[70.1,-65.2],[93.8,-46.2],
    [103.5,30],[105.4,45],[109.2,84.8],[30,85.5],[-80.7,85.54],[-112.2,85.15]];
  const lowerStairOpening=[[91,22.4],[99,22.4],[99,49.7],[91,49.7]];
  surface(site,pavers,perimeter,.002,4.5,[lowerStairOpening]);
  for(let i=0;i<perimeter.length;i++){
    const [x,z]=perimeter[i],[nx,nz]=perimeter[(i+1)%perimeter.length];
    shellSurface(site,podiumEdge,[[nx,-.48,nz],[x,-.48,z],[x,.02,z],[nx,.02,nz]],[[0,0],[1,0],[1,1],[0,1]]);
    beam(site,pavingEdge,v(x,.021,z),v(nx,.021,nz),.16,.21);
  }
  rectangle(site,pavedLane,-86,-34.2,45,42.2,.016,4.5);
  rectangle(site,entryPavers,0,49.2,98,14.37,.019,4.5);
  rectangle(site,entryPavers,76.5,14,22.6,81,.019,4.5);
  rectangle(site,pavedLane,-.8,65.3,147.8,9.7,.017,4.5);
  rectangle(site,undercroftPavers,-.4,-.1,85.3,82.85,.023,4.5);
  rectangle(site,undercroftPavers,-47.3,.15,9.2,74.4,.022,4.5);
  rectangle(site,paverDark,-70.5,18,.49,85,.03,4.5);
  rectangle(site,paverDark,-15.8,60.6,136,.64,.034,4.5);
  rectangle(site,paverDark,-16,65.1,136,.54,.034,4.5);
  rectangle(site,paverDark,-20,69.6,129,.45,.034,4.5);
  rectangle(site,paverDark,-106.5,14,.72,123,.031,4.5);
  rectangle(site,terracotta,-92,48.4,31,.58,.024,4.5);
  rectangle(site,terracotta,-91,29.6,30,.55,.024,4.5);
  rectangle(site,tactile,-92.5,11.5,26,.28,.036,1.15);
  rectangle(site,tactile,-78.1,33.1,.28,42.0,.037,1.15);
  rectangle(site,tactile,-39.25,57.8,78,.28,.038,1.15);
  rectangle(site,tactile,1.0,-57.2,29.9,.28,.035,1.15);
  rectangle(site,tactile,6.5,55.8,.28,10.3,.038,1.15);
  rectangle(site,tactile,-8.6,55.9,31.3,.28,.043,1.15);
  const drainage=group("coliseum_piazza_drains",site);
  function drain(x,z,w,d){
    box(drainage,ventFrame,w+.06,.024,d+.05,x,.043,z);
    box(drainage,vent,w-.044,.026,d-.054,x,.046,z);
    for(let dx=-w*.41;dx<w*.44;dx+=.064) box(drainage,steel,.023,.019,d-.036,x+dx,.061,z);
  }
  for(const [x,z,w,d] of [[-5,61.8,1.02,.30],[13,61.8,1.03,.31],[30,61.8,1.03,.31],[-32.7,56.5,.65,.37],
    [-49.3,60.6,.63,.58],[-66.8,34.9,.63,.39],[-76.4,42.2,.48,.27],[-91.5,51.3,.52,.38],[77,41.0,.51,.38]]){
    drain(x,z,w,d);
  }
  const landing=[[12,-58],[28,-58],[29,-67],[35,-70],[30,-78],[18,-75],[18,-66],[12,-64]];
  surface(northLanding,pavers,landing,.052,4.5);
  box(northLanding,podiumEdge,11.1,.46,10.4,22.4,-.19,-69.15);
  for(const [a,b,c,d] of [[12,-58,12,-64],[12,-64,17.9,-66],[18,-66,18,-75],[29,-67,35,-70]]){
    guardrail(northLanding,a,b,c,d,.06,.06,steel,1.6);
  }
  const approach=group("coliseum_east_podium_stairs",site);
  rectangle(site,pavedLane,95.1,24.7,8.26,12.8,-3.31,4.5);
  for(const x of [90.96,99.02]){
    box(site,podiumEdge,.20,3.3,27.3,x,-1.65,36.0);
    guardrail(site,x,22.4,x,49.7,.03,.03,steel,2.1);
  }
  guardrail(site,91,22.4,99,22.4,.03,.03,steel,2.0);
  approach.position.set(95.0,0,30.5);
  approach.rotation.y=Math.PI;
  stairs(approach,0,7.4,-19.3,7.3,.13,-3.29);
  rectangle(site,paverDark,85,28.6,.51,57,.03,4.5);
  guardrail(site,101.3,25,106,85,.03,.03,steel,2.5);
  guardrail(site,101.4,-33,97,-53,.03,.03,steel,2.4);
  guardrail(site,-111,-51,-111,83,.03,.03,steel,2.5);

  const palms=[],palmTones=[];
  function streetTree(x,z,scale=1,palm=false){
    const h=(palm?4.6:2.85)*scale;
    const wobble=(seed()-.5)*1.12*scale;
    const base=v(x,.36,z),bend=v(x+wobble*.62,h*.54,z+.12*scale),top=v(x+wobble,h,z);
    beam(furniture,trunk,base,bend,(palm?.125:.18)*scale,(palm?.125:.18)*scale,true);
    beam(furniture,bark,bend,top,(palm?.11:.143)*scale,(palm?.11:.143)*scale,true);
    if(palm){
      for(let i=0;i<9;i++){
        const a=i*Math.PI*2/9+seed()*.38;
        const direction=v(Math.cos(a),0,Math.sin(a));
        const across=v(Math.sin(a),0,-Math.cos(a));
        const length=(1.75+seed()*.80)*scale;
        const frond=t=>top.clone().addScaledVector(direction,length*t).addScaledVector(up,scale*(2.14*t-2.56*t*t));
        const ribColor=new T.Color(0x77864d);
        for(let k=1;k<6;k++) beam(furniture,trunk,frond((k-1)/5),frond(k/5),.012*scale,.012*scale,true);
        for(let k=1;k<=12;k++){
          const t=k/13;
          const base=frond(t),back=frond(t-.056);
          const broad=Math.pow(Math.sin(t*Math.PI),.68)*scale*.51;
          for(const side of [-1,1]){
            const tip=base.clone().addScaledVector(across,broad*side).addScaledVector(direction,.28*scale).addScaledVector(up,-.19*scale);
            const middle=base.clone().lerp(tip,.40).addScaledVector(direction,.11*scale);
            const tone=new T.Color(seed()<.5?0x617649:0x738353);
            for(const [point,color] of [[base,ribColor],[middle,tone],[tip,tone],[back,ribColor]]){
              palms.push(...point.toArray());
              palmTones.push(color.r,color.g,color.b);
            }
          }
        }
      }
    }else{
      for(let i=0;i<9;i++){
        const a=2.399963*i+seed()*.13;
        const radius=(.39+seed()*1.16)*scale;
        const b=top.clone().add(v(Math.cos(a)*radius,(seed()-.33)*1.38*scale,Math.sin(a)*radius));
        beam(furniture,bark,bend,b,.043*scale,.043*scale,true);
        for(let j=0;j<5;j++){
          const angle=j*Math.PI*.4+a;
          const size=(.53+seed()*.42)*scale;
          const leafPosition=b.clone().add(v(Math.cos(angle)*size,(seed()-.31)*.68*scale,Math.sin(angle)*size));
          const rotation=new T.Quaternion().setFromAxisAngle(up,angle);
          batch(furniture,leafGeometry,shrubs[(i+j)%shrubs.length],leafPosition,[size*1.12,size*.71,size],rotation);
        }
      }
    }
  }
  for(const [x,z] of [[-101.9,37.6],[-101.9,49.6],[-101.9,61.2],[-101.9,72.9]]){
    box(site,parapet,8.4,.59,7.1,x,.305,z);
    box(site,earth,7.55,.10,6.28,x,.623,z);
    for(const [dx,dz] of [[-2.7,-2.0],[2.4,-2.1],[-.8,-2.26],[2,2.03],[-2.3,1.63]]){
      batch(furniture,leafGeometry,shrubs[1],v(x+dx,.73,z+dz),[.85,.36,.62]);
      batch(furniture,leafGeometry,shrubs[2],v(x+dx+.28,.74,z+dz+.22),[.61,.43,.55]);
    }
    streetTree(x-.4,z,.96);
  }
  for(const [x,z] of [[-98,-14],[-92,-15],[-87,-15.5],[-81,-16]]){
    box(site,parapet,4.24,.59,4.24,x,.30,z);
    box(site,soil,3.82,.10,3.82,x,.626,z);
    streetTree(x,z,.82,true);
  }
  const palmGeometry=new T.BufferGeometry();
  palmGeometry.setAttribute("position",new T.Float32BufferAttribute(palms,3));
  palmGeometry.setAttribute("color",new T.Float32BufferAttribute(palmTones,3));
  const frondIndices=[];
  for(let start=0;start<palms.length/3;start+=4) frondIndices.push(start,start+1,start+2,start,start+2,start+3);
  palmGeometry.setIndex(frondIndices);
  palmGeometry.computeVertexNormals();
  mesh(furniture,palmGeometry,frondMaterial);
  const ventPlaza=group("coliseum_west_vent_shaft_courtyard",furniture);
  box(ventPlaza,parapet,11.6,.38,20.4,-98,.19,6.83);
  box(ventPlaza,soil,10.85,.09,19.55,-98,.39,6.83);
  for(const z of [1.1,6.4,11.7]){
    const x=-100.1;
    box(ventPlaza,stone,2.85,2.9,3.2,x,1.68,z);
    box(ventPlaza,vent,2.52,.68,2.87,x,3.03,z);
    shellSurface(ventPlaza,parapet,
      [[x-1.45,3.28,z+1.64],[x+2.34,4.38,z+1.64],[x+2.34,4.38,z-1.64],[x-1.45,3.28,z-1.64]],
      [[0,0],[1,0],[1,1],[0,1]]);
    for(const dz of [-1.59,1.59]){
      beam(ventPlaza,parapet,v(x-1.45,3.28,z+dz),v(x+2.34,4.38,z+dz),.18,.18);
      beam(ventPlaza,parapet,v(x+1.17,2.83,z+dz),v(x+2.33,4.39,z+dz),.37,.29);
    }
  }
  const treeStrip=group("coliseum_harbour_edge_planting",furniture);
  box(treeStrip,parapet,123,.45,3.75,6,.235,79.6);
  box(treeStrip,earth,122.28,.1,3.26,6,.495,79.6);
  for(const [x,s] of [[-53,.93],[-47,.86],[-35,.98],[-25,.79],[-14,1],[0,.88],[10,.76],[19,1.03],
    [27,.63],[35,.70],[45,1.09],[53,.78],[62,.88]]){
    streetTree(x,79.5,s);
    for(const dx of [-1.02,.91]) batch(furniture,leafGeometry,shrubs[2],v(x+dx,.59,78.64),[1.06,.37,.56]);
  }
  guardrail(site,-105,84.8,-13,84.8,.02,.02,steel,2.7);
  guardrail(site,-12,84.8,56,84.8,.02,.02,steel,2.7);
  guardrail(site,57,84.8,84,84.6,.02,.02,steel,2.7);
  guardrail(site,-109,-53,-96,-53,.03,.03,steel,2.6);
  for(const [x,z] of [[-108,-32],[-108,-12],[-108,24],[-77,-55],[-48,-56],[-25,-59],[27,-61],[51,-62],[74,-55],[99,-11],[104,60],[86,81],[58,81],[24,82],[-16,82],[-53,81],[-90,79]]){
    box(furniture,cutStone,.45,.25,.45,x,.135,z);
    cylinder(furniture,steel,.065,5.05,x,2.64,z);
    const luminaire=new T.Quaternion().setFromAxisAngle(up,Math.PI*.25);
    batch(furniture,lampCover,lampHead,v(x+.05,5.333,z),[.37,.29,.32],luminaire);
    box(furniture,lampLens,.47,.039,.39,x+.05,5.14,z);
  }
  const piazzaPosts=group("coliseum_piazza_information_and_lights",furniture);
  for(const [x,z] of [[-34.6,56.6],[-15.4,57.8],[15.6,56.5],[38.7,56.3]]){
    box(piazzaPosts,parapet,.425,.102,.39,x,.06,z);
    box(piazzaPosts,plaque,.34,3.75,.23,x,1.936,z);
    box(piazzaPosts,glassPanes[3],.28,3.31,.05,x,1.776,z+.135);
    box(piazzaPosts,ivoryPanel,.17,.54,.025,x,1.111,z+.167);
    cylinder(piazzaPosts,steel,.033,1.05,x,4.18,z);
    batch(piazzaPosts,lampCover,lampHead,v(x,4.766,z),[.37,.37,.29]);
    box(piazzaPosts,lampLens,.494,.035,.366,x,4.565,z);
  }
  // The five steel lattice shade structures, each with a round seat plinth and coloured rim.
  const shelterRims=[0x315d71,0xbba454,0x26634f,0x9c4945,0x3c4d4c].map(color=>mat(color,{roughness:.54}));
  const capGeometry=new T.RingGeometry(.29,1,64);
  const shelterGeometry=new T.CylinderGeometry(1,.96,1,36);
  const slats=[0x81624b,0x9b7858,0x886c55,0xa07d60].map(color=>mat(color));
  for(const [index,x,z,R] of [[0,-89.2,37.3,4.28],[1,-79.3,26.4,3.56],[2,-87.9,28.6,3.91],[3,-79.8,34.1,3.63],[4,-80.0,42.4,3.28]]){
    const height=4.85+R*.2;
    const baseR=R*.55;
    batch(furniture,shelterGeometry,podiumEdge,v(x,.127,z),[baseR+.15,.25,baseR+.15]);
    batch(furniture,shelterGeometry,ventFrame,v(x,.305,z),[baseR+.32,.14,baseR+.32]);
    batch(furniture,shelterGeometry,stone,v(x,.412,z),[baseR+.40,.092,baseR+.40]);
    batch(furniture,shelterGeometry,warmSeat,v(x,.505,z),[baseR+.34,.092,baseR+.34]);
    batch(furniture,shelterGeometry,parapet,v(x,.675,z),[baseR-.19,.29,baseR-.19]);
    batch(furniture,ring,steel,v(x,.554,z),[baseR+.21,baseR+.21,1.3],flatRotation);
    for(const sign of [-1,1]){
      for(let i=0;i<10;i++){
        const phase=i*Math.PI*2/10;
        let prior;
        for(let j=0;j<=14;j++){
          const t=j/14;
          const r=R*(.35-.62*t+.94*t*t+.33*t**3);
          const a=phase+sign*t*1.53;
          const pt=v(x+Math.cos(a)*r,.85+t*(height-.85),z+Math.sin(a)*r);
          if(prior) beam(furniture,whiteSteel,prior,pt,.043,.043,true);
          prior=pt;
        }
      }
    }
    batch(furniture,ring,shelterRims[index],v(x,height,z),[R,R,7.0],flatRotation);
    batch(furniture,ring,whiteSteel,v(x,height-.10,z),[R*.96,R*.96,3.0],flatRotation);
    batch(furniture,capGeometry,awningFabric,v(x,height-.14,z),[R*.89,R*.89,1],flatRotation);
    batch(furniture,ring,whiteSteel,v(x,height-.184,z),[R*.274,R*.274,1.7],flatRotation);
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4;
      beam(furniture,whiteSteel,v(x,height-.45,z),v(x+Math.cos(a)*R*.94,height-.10,z+Math.sin(a)*R*.94),.045,.045,true);
    }
    const slatCount=Math.ceil(2*Math.PI*baseR/.15);
    for(let j=0;j<slatCount;j++){
      const a=j*Math.PI*2/slatCount;
      const dir=new T.Quaternion().setFromAxisAngle(up,a);
      const rotation=dir.clone().multiply(new T.Quaternion().setFromAxisAngle(v(1,0,0),-.245));
      batch(furniture,cube,slats[j%slats.length],v(x+Math.sin(a)*(baseR-.19),.82,z+Math.cos(a)*(baseR-.19)),[.129,.61,.071],rotation);
    }
    batch(furniture,ring,steel,v(x,1.118,z),[baseR-.265,baseR-.265,.9],flatRotation);
  }

  const rings=group("coliseum_southern_piazza_ring_sculpture",furniture);
  rings.position.set(-62.3,0,62.1);
  for(const [i,x,z,height,tilt] of [[0,-.87,.17,5.18,.42],[1,-.30,-.32,5.66,.73],
    [2,.27,.36,5.56,.29],[3,.89,-.23,5.28,.58]]){
    const material=shelterRims[[1,0,3,2][i]];
    cylinder(rings,material,.044,height,x,height*.5,z);
    const rotation=new T.Quaternion().setFromEuler(new T.Euler(tilt,.22*(i-1),-.25*(i-1)));
    batch(rings,ring,material,v(x,height+.37,z),[.58,.43,2.3],rotation);
    cylinder(rings,steel,.079,.075,x,.059,z);
  }

  for(const {parent,geometry,material,matrices} of batches.values()){
    const result=new T.InstancedMesh(geometry,material,matrices.length);
    matrices.forEach((matrix,index)=>result.setMatrixAt(index,matrix));
    result.computeBoundingBox();
    parent.add(result);
  }
  for(const branch of [structure,concourse,westFoyer,site,furniture,northLanding]){
    branch.traverse(part=>{
      if(!part.isMesh) return;
      part.receiveShadow=true;
      part.castShadow=(branch===structure||branch===concourse)&&!part.material.transparent;
    });
  }
  root.userData.detailViews={
    piazza:{target:[-8,11.9,10],theta:-.79,phi:1.385,span:87,frameWidth:168},
    entrance:{target:[-45.35,3.67,5.6],theta:-1.18,phi:1.619,distance:26.5,fieldOfView:55},
    station:{target:[0,10.45,-12],theta:2.78,phi:1.37,span:82,frameWidth:153},
    roof:{target:[-1,18.2,2.7],theta:.22,phi:.57,span:127,frameWidth:156},
    bluegate:{target:[-11.5,6.6,41.7],theta:-.47,phi:1.67,distance:37.5,fieldOfView:51}
  };
  return root;
};
