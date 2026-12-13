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
          ctx.fillRect(x,y,.85,dy);ctx.fillRect(x,y,dx,1);
        }
      }
      for(let i=0;i<5700;i++){
        const alpha=rand()*.075;
        ctx.fillStyle=rand()>.5?`rgba(255,255,255,${alpha})`:`rgba(47,37,26,${alpha})`;
        ctx.fillRect(rand()*width,rand()*height,rand()*3+.6,rand()*2+.5);
      }
    },true);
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
  function skin(parent,materials,lower,upper,repeatX,repeatY){
    for(let i=0;i<4;i++){
      const next=(i+1)%4;
      const lo=Math.hypot(lower[next][0]-lower[i][0],lower[next][2]-lower[i][2])/2/repeatX;
      const hi=Math.hypot(upper[next][0]-upper[i][0],upper[next][2]-upper[i][2])/2/repeatX;
      const run=i%2===0?upper[i][2]-lower[i][2]:upper[i][0]-lower[i][0];
      const rise=Math.hypot(upper[i][1]-lower[i][1],run)/repeatY;
      shellSurface(parent,materials[i%materials.length],
        [lower[i],lower[next],upper[next],upper[i]],[[-lo,0],[lo,0],[hi,rise],[-hi,rise]]);
    }
  }
  const stone=mat(0xc8c2b1);
  const parapet=mat(0xd6cfc0);
  const cutStone=mat(0xaca89c);
  const paleRoofMetal=mat(0xa4a6a5,{roughness:.68});
  const roofTrim=mat(0xc1c2b7,{metalness:.23});
  const roofMembrane=art(1024,1024,(ctx,width,height)=>{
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
  const ceramic=tiles(27,7,5,[228,223,211],7,.24);
  const soffit=[0xebe2cf,0xe6ddca,0xdbd1bf,0xe4dcca].map(color=>mat(color,{
    map:ceramic,emissive:0xc2a78a,emissiveIntensity:.35
  }));
  const fascia=[mat(0xf1e9df,{map:tiles(2,6,1,[238,232,222],4,.12),emissive:0xbbac95,emissiveIntensity:.12})];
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
  const tactile=mat(0xb8a159,{map:tiles(14,5,5,[231,201,119],8,.16)});
  const pavers=mat(0xafaaa4,{map:tiles(911,7,9,[190,187,179],17,.4,true)});
  const pavedLane=mat(0xa39f97,{map:tiles(971,7,9,[170,168,160],12,.34,true)});
  const undercroftPavers=mat(0x817b70,{map:tiles(317,7,9,[177,171,158],12,.28,true)});
  const paverDark=mat(0x666965,{map:tiles(156,7,9,[180,177,168],19,.28,true)});
  const entryPavers=mat(0xc4bfb0,{map:tiles(270,6,8,[201,194,181],17,.29,true)});
  const terracotta=mat(0xb6936d,{map:tiles(71,12,6,[196,174,148],18,.33,true)});
  const pavingEdge=mat(0x9c9b92);
  const podiumEdge=mat(0x8a8a83);
  const soil=mat(0x5c5743);
  const awningFabric=mat(0xddd8c3,{side:T.DoubleSide,transparent:true,opacity:.8,depthWrite:false});
  const trunk=mat(0x695e42);
  const shrubs=[0x657544,0x536940,0x65744d].map(color=>mat(color));
  const frondMaterial=mat(0x536940,{side:T.DoubleSide});
  const leaf=new T.IcosahedronGeometry(1,1);
  const warmSeat=mat(0x9d7454);

  // Recessed louvre at the narrow end of the tile soffit, white fascia and folded gutter cap.
  const roofEave=profileRing(51.77,52.82,24.23);
  skin(structure,soffit,profileRing(35.9,34.78,7.37),profileRing(50.02,51.02,19.50),4.9,4.1);
  skin(structure,fascia,profileRing(50.02,51.02,19.50),roofEave,5.6,4.7);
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
  const gateColors=[0x17628c,0x98332f,0xb48d20,0x246a58];
  const gateNames=["藍閘  BLUE GATE","紅閘  RED GATE","黃閘  YELLOW GATE","綠閘  GREEN GATE"];
  const gates=gateColors.map(color=>mat(color,{roughness:.66}));
  function lettering(parent,text,x,y,z,w,h,style={}){
    const {color="#f5f3ea",background,align="center",font=90,fontWeight=650}=style;
    const texture=art(768,160,(ctx,width,height)=>{
      if(background){ctx.fillStyle=background;ctx.fillRect(0,0,width,height);}
      ctx.fillStyle=color;
      ctx.textAlign=align;
      ctx.textBaseline="middle";
      ctx.font=`${fontWeight} ${font}px 'PingFang HK','Arial',sans-serif`;
      ctx.fillText(text,align==="left"?15:width/2,height*.53,width-30);
    });
    batch(parent,textPlane,new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,alphaTest:.14,toneMapped:false}),v(x,y,z),[w,h,1]);
  }
  function gateBand(parent,side,width,z){
    const texture=art(2048,64,(ctx,pixels,height)=>{
      ctx.fillStyle="#f5f3ea";
      ctx.textBaseline="middle";
      ctx.textAlign="center";
      ctx.font="700 37px 'PingFang HK', Arial, sans-serif";
      ctx.fillText(gateNames[side],pixels*.50,height*.5);
      const first=[51,41,71,61][side];
      ctx.font="600 34px Arial";
      [-26,-19,-12,-5,5,12,19,26].forEach((x,index)=>{
        ctx.fillText(String(first+index),(x/width+.5)*pixels,height*.5);
      });
    });
    const ink=new T.MeshBasicMaterial({map:texture,transparent:true,alphaTest:.14,depthWrite:false,toneMapped:false});
    batch(parent,textPlane,ink,v(0,6,z),[width,.60,1]);
  }
  function guardrail(parent,x1,z1,x2,z2,y1,y2,material=steel,posts=1.75,lower=true){
    for(const h of lower?[.53,.99]:[.99]){
      beam(parent,material,v(x1,y1+h,z1),v(x2,y2+h,z2),.035,.035,true);
    }
    const count=Math.ceil(Math.hypot(x2-x1,z2-z1)/posts);
    for(let i=0;i<=count;i++){
      const t=i/count;
      cylinder(parent,material,.032,1.01,x1+(x2-x1)*t,y1+(y2-y1)*t+.48,z1+(z2-z1)*t);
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
      box(parent,cutStone,w,.027,.033,x,y+.004,z+tread+landing-.028);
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
    for(let row=0;row<8;row++) box(side,steel,2*halfWall,.027,.43,0,6.31+row*.121,setback+.22);
    box(side,accent,2*halfWall,.55,.43,0,5.99,setback+.25);
    box(side,accent,i===3?50:31,.72,.34,i===0?-7:i===1?4:i===2?0:3,3.69,deckFront+.09);
    if(i!==3) lettering(side,gateNames[i],i===0?-17:i===1?8:1,3.68,deckFront+.28,10,.58,{font:97});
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
    }
    if(i===0||i===2){
      const w=i===0?14.6:12.1;
      const x=i===0?-.38:.1;
      stairs(side,x,w,deckFront,54.02,4.46,0);
      guardrail(side,-deckHalf,deckFront,x-w/2-.19,deckFront,4.45,4.45);
      guardrail(side,x+w/2+.19,deckFront,deckHalf,deckFront,4.45,4.45);
    }else{
      guardrail(side,-deckHalf,deckFront,deckHalf,deckFront,4.45,4.45);
    }
  }

  // West piazza entrance, rebuilt with a turquoise glass lobby and a white steel tree canopy.
  westFoyer.rotation.y=-Math.PI/2;
  const foyerGreen=mat(0x28675a);
  const glassPanes=[0x2e5451,0x446e67,0x577c72,0x39766d,0x294b48].map(color=>mat(color,{roughness:.3,metalness:.16}));
  const canopySteel=mat(0xd3d7cf,{roughness:.56});
  const foldedPanel=mat(0xaeb3b0,{roughness:.65,metalness:.24});
  const seed=seedRandom(231);
  box(westFoyer,stone,52.5,.43,9.25,1.2,4.27,40.89);
  box(westFoyer,foyerGreen,28.6,1.01,.24,-.05,3.65,45.57);
  lettering(westFoyer,"香港體育館  HONG KONG COLISEUM",-1,3.64,45.706,16.5,.57,{font:105,fontWeight:700});
  lettering(westFoyer,"綠閘 G",11.95,3.65,45.706,4.9,.66,{font:123});
  for(let i=0;i<16;i++){
    const x=-13.77+i*1.74;
    const z=45.45;
    box(westFoyer,glassPanes[i%5],1.67,3.01,.12,x,1.57,z);
    box(westFoyer,glassReflection,.104,2.89,.071,x+.64,1.57,z+.087);
    box(westFoyer,foyerGreen,.075,3.07,.18,x-.852,1.59,z+.015);
    box(westFoyer,steel,1.72,.057,.15,x,.94,z+.036);
    box(westFoyer,steel,1.72,.051,.15,x,2.26,z+.036);
    if(i>=5&&i<=11){
      box(westFoyer,whiteSteel,.22,.043,.09,x+.33,1.02,z+.119);
      box(westFoyer,whiteSteel,.22,.043,.09,x-.33,1.02,z+.119);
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
  for(const x of [-22.5,21.9]){
    box(westFoyer,stone,11.0,3.75,.65,x,1.89,43.32);
    ventGrille(westFoyer,x,1.85,43.67,6.55,2.44);
    door(westFoyer,x-4.1,43.72,.03,1.51,2.67,innerWall);
  }
  const yCanopy=x=>6.38+3.05*(Math.abs(x)/36)**2.85;
  const facadeCanopy=group("coliseum_glazed_canopy",westFoyer);
  for(let i=0;i<=24;i++){
    const x=-36+i*3,xNext=x+3;
    const y=yCanopy(x),yn=yCanopy(xNext);
    beam(facadeCanopy,canopySteel,v(x,6.07,40.4),v(x,y,53.58),.076,.076,true);
    if(i===24) continue;
    beam(facadeCanopy,whiteSteel,v(x,y,53.12),v(xNext,yn,53.12),.094,.094,true);
    beam(facadeCanopy,whiteSteel,v(x,6.05,40.62),v(xNext,6.05,40.62),.075,.075,true);
    shellSurface(facadeCanopy,transparentCanopy,
      [[x,6.15,40.64],[xNext,6.15,40.64],[xNext,yn+.035,53.02],[x,y+.035,53.02]],[[0,0],[1,0],[1,1],[0,1]]);
  }
  for(let i=0;i<9;i++){
    const x=-32+i*8.0;
    const y=yCanopy(x);
    cylinder(facadeCanopy,canopySteel,.135,4.1,x,2.05,50.26);
    const split=v(x,4.03,50.26);
    for(const delta of [-3.63,3.63]){
      beam(facadeCanopy,canopySteel,split,v(x+delta,yCanopy(x+delta),53.17),.081,.081,true);
      beam(facadeCanopy,canopySteel,split,v(x+delta,6.07,41.0),.058,.058,true);
    }
    beam(facadeCanopy,canopySteel,split,v(x,y,53.18),.062,.062,true);
  }
  const ticketBooth=group("coliseum_box_office",concourse);
  ticketBooth.position.set(-27,0,3.55);
  box(ticketBooth,stone,17.5,3.31,4.2,0,1.655,43.42);
  box(ticketBooth,parapet,16.2,1.06,.24,-.58,.73,45.59);
  for(let i=0;i<6;i++){
    const x=-7.65+i*2.62;
    box(ticketBooth,glazing,2.29,1.35,.12,x,1.941,45.59);
    box(ticketBooth,ventFrame,2.32,.10,.22,x,1.28,45.66);
    box(ticketBooth,steel,.053,1.34,.12,x,1.94,45.68);
  }
  box(ticketBooth,parapet,16.2,.39,.26,-.59,2.99,45.65);
  lettering(ticketBooth,"城市售票網  URBTIX BOX OFFICE",-1.12,3.0,45.796,14.14,.35,{color:"#363c39",font:105});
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

  const palms=[];
  function streetTree(x,z,scale=1,palm=false){
    const h=(palm?4.6:2.65)*scale;
    const wobble=(seed()-.5)*.4;
    beam(furniture,trunk,v(x,0,z),v(x+wobble,h,z),.14*scale,.14*scale,true);
    if(palm){
      for(let i=0;i<9;i++){
        const a=i*Math.PI*2/9+seed()*.38;
        const points=[v(x+wobble,h,z),v(x+Math.cos(a)*scale,h+.56*scale,z+Math.sin(a)*scale),
          v(x+Math.cos(a)*2.55*scale,h-.5*scale,z+Math.sin(a)*2.55*scale)];
        const left=points[1].clone().add(v(Math.sin(a)*.35*scale,0,-Math.cos(a)*.35*scale));
        const right=points[1].clone().add(v(-Math.sin(a)*.35*scale,0,Math.cos(a)*.35*scale));
        for(const point of [points[0],left,points[2],points[0],points[2],right]){
          palms.push(...point.toArray());
        }
      }
    }else{
      for(let i=0;i<9;i++){
        const a=i*Math.PI*2/9;
        const radius=(.35+seed()*1.05)*scale;
        batch(furniture,leaf,shrubs[i%3],v(x+Math.cos(a)*radius+wobble,h+(seed()-.3)*1.85*scale,z+Math.sin(a)*radius),
          [(1.2+seed()*.4)*scale,(.8+seed()*.45)*scale,(1.2+seed()*.35)*scale]);
      }
    }
  }
  for(const [x,z] of [[-101.9,37.6],[-101.9,49.6],[-101.9,61.2],[-101.9,72.9]]){
    box(site,parapet,8.4,.59,7.1,x,.305,z);
    box(site,soil,7.55,.10,6.28,x,.623,z);
    streetTree(x-.4,z,.96);
  }
  for(const [x,z] of [[-98,-14],[-92,-15],[-87,-15.5],[-81,-16]]){
    box(site,parapet,4.24,.59,4.24,x,.30,z);
    box(site,soil,3.82,.10,3.82,x,.626,z);
    streetTree(x,z,.82,true);
  }
  const palmGeometry=new T.BufferGeometry();
  palmGeometry.setAttribute("position",new T.Float32BufferAttribute(palms,3));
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
  box(treeStrip,soil,122.28,.1,3.26,6,.495,79.6);
  for(let i=0;i<15;i++) streetTree(-53+i*8.34,79.5,.64+seed()*.47);
  guardrail(site,-105,84.8,-13,84.8,.02,.02,steel,2.7);
  guardrail(site,-12,84.8,56,84.8,.02,.02,steel,2.7);
  guardrail(site,57,84.8,84,84.6,.02,.02,steel,2.7);
  guardrail(site,-109,-53,-96,-53,.03,.03,steel,2.6);
  for(const [x,z] of [[-108,-32],[-108,-12],[-108,24],[-77,-55],[-48,-56],[-25,-59],[27,-61],[51,-62],[74,-55],[99,-11],[104,60],[86,81],[58,81],[24,82],[-16,82],[-53,81],[-90,79]]){
    box(furniture,cutStone,.45,.25,.45,x,.135,z);
    cylinder(furniture,steel,.065,5.05,x,2.64,z);
    box(furniture,lampHead,.47,.18,.37,x+.14,5.24,z);
    box(furniture,lampLens,.41,.039,.34,x+.15,5.13,z);
  }
  // The five steel lattice shade structures, each with a round seat plinth and coloured rim.
  const shelterRims=[0x315d71,0xbba454,0x26634f,0x9c4945,0xb4b8b5].map(color=>mat(color,{roughness:.54}));
  const capGeometry=new T.CircleGeometry(1,64);
  const shelterGeometry=new T.CylinderGeometry(1,.91,1,18);
  for(const [index,x,z,R] of [[0,-89.2,37.3,4.28],[1,-79.3,26.4,3.56],[2,-87.9,28.6,3.91],[3,-79.8,34.1,3.63],[4,-80.0,42.4,3.28]]){
    const height=4.85+R*.2;
    const baseR=R*.55;
    batch(furniture,shelterGeometry,stone,v(x,.31,z),[baseR+.35,.61,baseR+.35]);
    batch(furniture,shelterGeometry,warmSeat,v(x,.67,z),[baseR+.15,.15,baseR+.15]);
    batch(furniture,ring,steel,v(x,.70,z),[baseR+.09,baseR+.09,1.5],flatRotation);
    for(const sign of [-1,1]){
      for(let i=0;i<10;i++){
        const phase=i*Math.PI*2/10;
        let prior;
        for(let j=0;j<=14;j++){
          const t=j/14;
          const r=R*(.35-.62*t+.94*t*t+.33*t**3);
          const a=phase+sign*t*1.53;
          const pt=v(x+Math.cos(a)*r,.74+t*(height-.74),z+Math.sin(a)*r);
          if(prior) beam(furniture,whiteSteel,prior,pt,.041,.041,true);
          prior=pt;
        }
      }
    }
    batch(furniture,ring,shelterRims[index],v(x,height,z),[R,R,7.0],flatRotation);
    batch(furniture,ring,whiteSteel,v(x,height-.10,z),[R*.96,R*.96,3.0],flatRotation);
    batch(furniture,capGeometry,awningFabric,v(x,height-.14,z),[R*.93,R*.93,1],flatRotation);
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4;
      beam(furniture,whiteSteel,v(x,height-.45,z),v(x+Math.cos(a)*R*.94,height-.10,z+Math.sin(a)*R*.94),.045,.045,true);
    }
    for(let j=0;j<22;j++){
      const a=j*Math.PI*2/22;
      const dir=new T.Quaternion().setFromAxisAngle(up,a);
      batch(furniture,cube,parapet,v(x+Math.sin(a)*baseR,.64,z+Math.cos(a)*baseR),[.04,.91,.072],dir);
    }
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
      part.castShadow=branch===structure||(branch===concourse&&!part.material.transparent);
    });
  }
  root.userData.detailViews={
    piazza:{target:[-8,11.9,10],theta:-.79,phi:1.385,span:87,frameWidth:168},
    entrance:{target:[-45.4,5.6,-.8],theta:-1.18,phi:1.647,distance:45,fieldOfView:54},
    station:{target:[0,10.45,-12],theta:2.78,phi:1.37,span:82,frameWidth:153},
    roof:{target:[-1,18.2,2.7],theta:.22,phi:.57,span:127,frameWidth:156}
  };
  return root;
};
