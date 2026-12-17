// Kai Tak Stadium. Metres, with east at +X and south at +Z.
// Plan envelope: OpenStreetMap way 609099609. Shell and roof: as-built Arup,
// Hip Hing, Populous and IStructE photography; roof aperture: sbp technical data.
window.buildKaiTakStadium=detail=>{
  const T=window.THREE;
  const root=new T.Group();
  root.name="kai_tak_stadium";
  const hk=window.makeHKFinishes(root,detail);
  const distant=hk.far, exterior=hk.atlas;
  const group=(name,parent=root)=>{
    const result=new T.Group();
    result.name=name;
    parent.add(result);
    return result;
  };
  const envelope=group("kai_tak_pearlescent_envelope");
  const southGlass=group("kai_tak_south_terrace_glazing");
  const concourse=group("kai_tak_stadium_concourse");
  const roof=group("kai_tak_fixed_roof");
  const machinery=group("kai_tak_roof_services",roof);
  const structure=group("kai_tak_orthogonal_roof_trusses");
  const interior=group("kai_tak_seating_bowl");
  const approach=group("kai_tak_north_entrance_canopy");
  const landscaping=group("kai_tak_pedestrian_edges");
  const landscapingDetail=group("kai_tak_forecourt_fittings",landscaping);
  const plantingDetails=group("kai_tak_nursery_and_grasses",landscapingDetail);
  const stairDetails=group("kai_tak_terrace_rail_and_nosings",landscaping);
  const shellDetails=group("kai_tak_panel_returns",envelope);
  const roofDetails=group("kai_tak_roof_maintenance",machinery);
  const leafEast=group("kai_tak_east_retractable_roof_leaf");
  const leafWest=group("kai_tak_west_retractable_roof_leaf");
  const roofSeal=group("kai_tak_closed_roof_seal");
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const TAU=Math.PI*2;
  const clamp=T.MathUtils.clamp, mix=T.MathUtils.lerp;
  const wrap=a=>((a%TAU)+TAU)%TAU;
  const distAngle=(a,b)=>Math.abs(wrap(a-b+Math.PI)-Math.PI);
  const hash=(a,b=0)=>{const n=Math.sin(a*127.1+b*311.7+39.3)*43758.5453;return n-Math.floor(n);};
  const c=hex=>new T.Color(hex);
  const material=(color,roughness=.8,metalness=0,rest={})=>
    new T.MeshStandardMaterial({color,roughness,metalness,...rest});
  const m={
    substrate:material(0xffffff,.76,.19,{vertexColors:true}),
    shell:material(0xffffff,.49,.35,{vertexColors:true}),
    folds:material(0xffffff,.55,.28,{vertexColors:true}),
    perforation:material(0x303748,.71,.16),
    grille:material(0x8392af,.52,.28),
    collar:material(0x53627e,.48,.36),
    copperMotor:material(0x857c6a,.72,.22),
    aluminiumPlate:material(0x99a1a8,.58,.20),
    roofTube:material(0x71818c,.58,.28),
    roofEdge:material(0x93a1af,.46,.35),
    lightStrip:material(0xd9e5eb,.4,.23),
    roofSteel:material(0xaeb9c7,.72,.31),
    roofLeaf:material(0xb3beca,.69,.29),
    leafCrown:material(0xc9d0d8,.64,.27),
    roofSeam:material(0xb1bcc5,.77,.24),
    roofBatten:material(0xc9cfd4,.77,.24),
    trench:material(0x535f6e,.85,.21),
    silver:material(0xb7c1c8,.52,.28),
    solar:material(0x30415b,.56,.27,{vertexColors:true}),
    solarRack:material(0x8494a3,.52,.26),
    underside:material(0x43474f,.93,.08),
    truss:material(0xd0d4d5,.63,.24),
    bearing:material(0x8996a5,.63,.22),
    panelGlass:material(0x57808d,.33,.29,{vertexColors:true,emissive:0x092030,emissiveIntensity:.45}),
    southPane:material(0xabc0d0,.32,.19,{vertexColors:true,emissive:0x264457,emissiveIntensity:.18}),
    southFrame:material(0x344b58,.49,.39),
    southTie:material(0xa2adb3,.65,.24),
    doorFrame:material(0x3f4a50,.55,.23),
    tallGlass:material(0x38515a,.35,.15,{vertexColors:true,emissive:0x233234,emissiveIntensity:.14}),
    glazedDoors:material(0x77939b,.25,.24,{transparent:true,opacity:.36,depthWrite:false,side:T.DoubleSide}),
    gateFloor:material(0xa4927f,.82),
    gateWall:material(0x925939,.75,.08,{emissive:0x53371f,emissiveIntensity:.30}),
    gateDevice:material(0x68413d,.78,.20),
    gateDisplay:material(0x395b53,.62,.11,{emissive:0x255146,emissiveIntensity:.58}),
    gateQueue:material(0x303335,.66,.26),
    gateKick:material(0x454747,.66,.29),
    soffitRib:material(0x99999a,.77,.19),
    canopyDownlight:material(0xb9b5a7,.48,.15,{emissive:0x7a6a45,emissiveIntensity:.15}),
    lobbyGlow:material(0x9b7c56,.57,.1,{emissive:0x5a311a,emissiveIntensity:.31}),
    plinth:material(0x777c7d,.91),
    plinthInsert:material(0x63676a,.88,.12),
    canopy:material(0xededef,.74,.11),
    canopyTrim:material(0xd4d6da,.66,.15),
    ceiling:material(0xb3b6b9,.88,.08),
    podium:material(0x888e90,.86),
    paving:material(0xc8c8c6,.95,0,{vertexColors:true}),
    paverJoint:material(0x9da2a5,.93),
    curb:material(0xb8bcb9,.9),
    stairNosing:material(0x646768,.84),
    stairTactile:material(0xb0a489,.93),
    planterLip:material(0xaea597,.9),
    lawn:material(0xffffff,.97,0,{vertexColors:true}),
    pavingApron:material(0xa5a6a0,.95),
    planter:material(0x948879,.93),
    mulch:material(0x5c5444,.98),
    foliage:material(0xffffff,.96,0,{vertexColors:true,side:T.DoubleSide}),
    grass:material(0xffffff,.98,0,{vertexColors:true,side:T.DoubleSide}),
    bark:material(0x696250,.96),
    branchStake:material(0x8d8268,.92),
    binding:material(0x42423a,.94),
    steelPost:material(0x737c82,.62,.3),
    concourseRail:material(0xb1b9bb,.53,.24),
    pitch:material(0xffffff,.97,0,{vertexColors:true}),
    pitchLine:material(0xd4dfb5,.84),
    seatTerrace:material(0x969697,.96,0,{vertexColors:true}),
    seatBack:material(0xffffff,.91,0,{vertexColors:true}),
    fascia:material(0x592834,.84),
    fasciaLip:material(0xbe3344,.69,0,{emissive:0x411522,emissiveIntensity:.25}),
    tunnel:material(0x343238,.9)
  };

  // Fine local grains are filtered in screen space. Far views keep the broad
  // colour and reflectance, while the joints and fine finish resolve up close.
  function finish(mat,id,colour,roughness=""){
    mat.onBeforeCompile=shader=>{
      shader.vertexShader=shader.vertexShader
        .replace("#include <common>",`#include <common>
          varying vec3 vKtLocal;
        `)
        .replace("#include <begin_vertex>",`#include <begin_vertex>
          vKtLocal=transformed;
          #ifdef USE_INSTANCING
            vKtLocal=(instanceMatrix*vec4(transformed,1.0)).xyz;
          #endif
        `);
      shader.fragmentShader=shader.fragmentShader
        .replace("#include <common>",`#include <common>
          varying vec3 vKtLocal;
          float ktSample(vec3 cell) {
            return fract(sin(dot(mod(cell,217.0),vec3(19.19,51.71,37.29)))*14327.539);
          }
          float ktGrain(vec3 p,float scale) {
            vec3 f=p*scale;
            vec3 i=floor(f), a=fract(f);
            vec3 u=a*a*(3.0-2.0*a);
            vec3 footprint=fwidth(f);
            float attenuation=1.0-smoothstep(0.32,1.35,max(max(footprint.x,footprint.y),footprint.z));
            if(attenuation<0.003) return 0.0;
            float g=mix(
              mix(mix(ktSample(i),ktSample(i+vec3(1,0,0)),u.x),mix(ktSample(i+vec3(0,0,1)),ktSample(i+vec3(1,0,1)),u.x),u.z),
              mix(mix(ktSample(i+vec3(0,1,0)),ktSample(i+vec3(1,1,0)),u.x),mix(ktSample(i+vec3(0,1,1)),ktSample(i+vec3(1,1,1)),u.x),u.z),u.y);
            return (g-0.5)*attenuation;
          }
        `)
        .replace("#include <color_fragment>",`#include <color_fragment>
${colour}`);
      if(roughness) shader.fragmentShader=shader.fragmentShader.replace("#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
${roughness}`);
    };
    mat.customProgramCacheKey=()=>id;
  }
  finish(m.shell,"kai_tak_pearlescent_panel",`
    float ktFace=abs(dot(normalize(vNormal),normalize(vViewPosition)));
    float ktGrazing=1.0-smoothstep(0.095,0.89,ktFace);
    float ktSilk=ktGrain(vKtLocal*vec3(1.0,0.66,1.0),9.0);
    float ktFlake=ktGrain(vKtLocal,26.0);
    float ktBloom=smoothstep(-0.23,0.35,ktGrain(vKtLocal,0.15));
    vec3 ktFlop=mix(vec3(0.91,1.04,1.10),vec3(1.27,0.90,1.065),ktGrazing);
    diffuseColor.rgb*=ktFlop*(0.992+0.033*ktSilk+0.059*ktFlake+0.024*ktBloom);
    `,`roughnessFactor=clamp(roughnessFactor+ktSilk*0.042+ktFlake*0.025,0.31,0.70);`);
  finish(m.paving,"kai_tak_stone_aggregate",`
    float ktChip=ktGrain(vKtLocal,42.0), ktFine=ktGrain(vKtLocal,11.5);
    float ktCloud=ktGrain(vKtLocal,1.7);
    diffuseColor.rgb*=1.0+ktChip*0.29+ktFine*0.15+ktCloud*0.11;
    `,`roughnessFactor=clamp(roughnessFactor+ktFine*0.09,0.78,1.0);`);
  finish(m.lawn,"kai_tak_lawn_edge",`
    const float ktScale=2.5;
    float ktTurf=ktGrain(vKtLocal,ktScale);
    diffuseColor.rgb*=0.94+ktTurf*0.30+ktGrain(vKtLocal,16.5)*0.23;
  `);
  for(const sheet of [m.roofSteel,m.roofLeaf,m.leafCrown]){
    finish(sheet,"kai_tak_roof_standing_seam",`
      vec3 ktP=vKtLocal;
      float ktSheet=ktGrain(ktP*vec3(2.3,1.0,0.12),4.1);
      diffuseColor.rgb*=1.0+ktSheet*0.075+ktGrain(ktP,0.27)*0.07;
      `,`roughnessFactor=clamp(roughnessFactor+ktSheet*0.11,0.48,0.93);`);
  }
  hk.glass("south",m.southPane,.34,42,3.8);
  hk.glass("slots",m.panelGlass,.25,30,1.9);
  hk.glass("belt",m.tallGlass,.36,15,2.28);
  hk.satin(m.silver,.33);
  hk.satin(m.southFrame,.24);

  const faces=new Map();
  const batches=new Map();
  const unitCube=new T.BoxGeometry(1,1,1);
  const unitRound=new T.CylinderGeometry(1,1,1,10);
  const q=new T.Quaternion();
  const yAxis=v(0,1,0);
  const buffer=(target,mat)=>{
    if(!faces.has(target)) faces.set(target,new Map());
    const byMaterial=faces.get(target);
    if(!byMaterial.has(mat)) byMaterial.set(mat,{positions:[],colors:[]});
    return byMaterial.get(mat);
  };
  function tri(target,mat,a,b,d,color,reverse=false){
    const data=buffer(target,mat);
    for(const p of reverse?[a,d,b]:[a,b,d]){
      data.positions.push(p.x,p.y,p.z);
      if(color) data.colors.push(color.r,color.g,color.b);
    }
  }
  function quad(target,mat,a,b,d,e,color,reverse=false){
    tri(target,mat,a,b,d,color,reverse);
    tri(target,mat,a,d,e,color,reverse);
  }
  function instance(target,mat,geo,point,scale,rotation=q.identity()){
    if(!batches.has(target)) batches.set(target,new Map());
    const byMat=batches.get(target);
    if(!byMat.has(mat)) byMat.set(mat,new Map());
    const byGeo=byMat.get(mat);
    if(!byGeo.has(geo)) byGeo.set(geo,[]);
    byGeo.get(geo).push(new T.Matrix4().compose(point,rotation,scale));
  }
  function box(target,mat,x,y,z,w,h,d,yaw=0){
    instance(target,mat,unitCube,v(x,y,z),v(w,h,d),q.setFromAxisAngle(yAxis,yaw));
  }
  function rod(target,mat,a,b,rx,rz=rx,round=false){
    const delta=b.clone().sub(a);
    const length=delta.length();
    if(length<.001) return;
    const rotation=q.setFromUnitVectors(yAxis,delta.multiplyScalar(1/length));
    instance(target,mat,round?unitRound:unitCube,a.clone().lerp(b,.5),v(rx,length,rz),rotation);
  }
  function flat(target,mat,x0,x1,z0,z1,y,color){
    quad(target,mat,v(x0,y,z0),v(x0,y,z1),v(x1,y,z1),v(x1,y,z0),color);
  }
  function slab(target,mat,edge,y0,y1,holes=[]){
    const asPath=(points,path)=>{
      points.forEach(([x,z],i)=>i===0?path.moveTo(x,-z):path.lineTo(x,-z));
      path.closePath();
      return path;
    };
    const shape=asPath(edge,new T.Shape());
    shape.holes=holes.map(points=>asPath(points,new T.Path()));
    const geo=new T.ExtrudeGeometry(shape,{depth:y1-y0,bevelEnabled:false});
    geo.rotateX(-Math.PI/2);
    geo.translate(0,y0,0);
    const object=new T.Mesh(geo,mat);
    target.add(object);
    return object;
  }
  function circle(x,z,rx,rz,n=100){
    return Array.from({length:n},(_,i)=>{
      const a=i/n*TAU;
      return [x+rx*Math.cos(a),z+rz*Math.sin(a)];
    });
  }

  // Smoothed polar traces sampled from the mapped outer belt at 10 degree intervals.
  const outline=[113.11,115.13,119.06,124.70,129.18,133.30,137.69,140.16,141.18,
    141.18,140.64,139.24,136.13,131.62,126.28,120.92,116.40,113.26,112.75,
    115.15,119.93,125.53,130.95,135.67,139.43,140.89,141.36,141.31,141.93,
    142.88,141.25,138.41,132.59,125,118.09,114.53];
  function cubic(a,b,d,e,t){
    return b+t*.5*(d-a+t*(2*a-5*b+4*d-e+t*(3*b-a-3*d+e)));
  }
  function radius(a){
    const cursor=wrap(a)/TAU*outline.length;
    const i=Math.floor(cursor);
    const get=j=>outline[(j+outline.length)%outline.length];
    return cubic(get(i-1),get(i),get(i+1),get(i+2),cursor-i);
  }
  const section=[.934,.971,.993,1,.997,.988,.974,.953,.930,.902];
  function taper(t){
    const f=clamp(t,0,1)*(section.length-1);
    const i=Math.floor(f);
    const at=j=>section[clamp(j,0,section.length-1)];
    return cubic(at(i-1),at(i),at(i+1),at(i+2),f-i);
  }
  const lipHeight=a=>64.15+.62*Math.sin(a+.40)+.41*Math.cos(2*a-.15);
  const baseHeight=a=>9.15+.74*Math.sin(a+.75)+.9*Math.cos(2*a-.4)+8.65*Math.pow(Math.max(0,-Math.sin(a)),7);
  function shellPoint(a,t,offset=0){
    const r=radius(a)*taper(t)+offset;
    return v(Math.cos(a)*r,mix(baseHeight(a),lipHeight(a),t),Math.sin(a)*r);
  }
  function glassPoint(a,t,recess=.43){
    return shellPoint(a,t,-recess);
  }

  // The four small billet-shaped openings are set in the lower skin. The south
  // curtain spans almost two full concourse levels above the lower exterior glazing.
  const southAngle=Math.PI/2;
  const smallWindows=[
    {angle:.12,width:.137,center:.119,tall:.058},
    {angle:Math.PI-.31,width:.137,center:.120,tall:.060},
    {angle:Math.PI+.56,width:.098,center:.159,tall:.073},
    {angle:TAU-.46,width:.159,center:.143,tall:.074}
  ];
  function windowDistance(a,t){
    const ds=distAngle(a,southAngle);
    const wide=mix(.450,.335,clamp((t-.118)/.553,0,1));
    const south=Math.pow(ds/wide,7)+Math.pow(Math.abs(t-.397)/.274,6);
    if(south<1.3) return {south:true,power:south};
    let power=Infinity;
    for(const win of smallWindows){
      const lens=Math.pow(distAngle(a,win.angle)/win.width,4)+Math.pow(Math.abs(t-win.center)/win.tall,4);
      power=Math.min(power,lens);
    }
    return {south:false,power};
  }

  // Equal distances around the perimeter retain a consistent panel module.
  const shellCols=distant?148:400,shellRows=distant?16:35;
  const belt=[0];
  for(let i=1;i<=1440;i++){
    const a=i/1440*TAU, prior=(i-1)/1440*TAU;
    belt.push(belt[i-1]+shellPoint(a,.32).distanceTo(shellPoint(prior,.32)));
  }
  const angles=[0];
  let cursor=1;
  for(let i=1;i<shellCols;i++){
    const d=belt.at(-1)*i/shellCols;
    while(belt[cursor]<d) cursor++;
    const ratio=(d-belt[cursor-1])/(belt[cursor]-belt[cursor-1]);
    angles.push((cursor-1+ratio)/1440*TAU);
  }
  angles.push(TAU);
  const cobalt=c(0x365bbd),periwinkle=c(0x6b75ce),lavender=c(0xcb9fd2);
  const shellSilver=c(0xabb8ce),teal=c(0x5c93a5);
  const faceGlass=c(0x9bb4b6),southSky=c(0xc5ddeb),southLower=c(0x4e6981);
  const rimTriangles=[];
  function coatedPanel(a,t,seed){
    const ripple=.38+.20*Math.sin(2.6*a+5.2*t)+.19*Math.sin(5.1*a-8*t);
    const blush=Math.exp(-Math.pow((t-.71-.19*Math.cos(2*a+.6))*4.6,2));
    const cool=Math.exp(-Math.pow((t-.4+.12*Math.sin(2.9*a))*3.8,2));
    return cobalt.clone().lerp(periwinkle,ripple)
      .lerp(teal,Math.max(0,cool*.24*(.65+.36*Math.sin(3*a+.73))))
      .lerp(lavender,blush*.79)
      .lerp(shellSilver,Math.pow(t,11)*.38)
      .multiplyScalar(.94+.12*seed);
  }
  let panelCount=0;
  for(let i=0;i<shellCols;i++){
    for(let j=0;j<shellRows;j++){
      const a0=angles[i],a1=angles[i+1];
      const t0=j/shellRows,t1=(j+1)/shellRows;
      // IStructE panel photograph: alternating half-height offsets on
      // neighbouring vertical rails. Keep the two edge rings continuous.
      const shift=t=>t===0||t===1?t:t+.5/shellRows;
      const right=i%2===1;
      const cells=right?[[a0,shift(t0)],[a1,t0],[a1,t1],[a0,shift(t1)]]
        :[[a0,t0],[a1,shift(t0)],[a1,shift(t1)],[a0,t1]];
      const pieces=right?[[0,2,1],[0,3,2]]:[[0,3,1],[1,3,2]];
      for(let k=0;k<2;k++){
        const indices=pieces[k];
        const coords=indices.map(index=>cells[index]);
        const a=coords.reduce((sum,p)=>sum+p[0],0)/3;
        const t=coords.reduce((sum,p)=>sum+p[1],0)/3;
        const rand=hash(i*2+k,j);
        const aperture=windowDistance(a,t);
        if(aperture.power<1){
          const glass=coords.map(([theta,height])=>glassPoint(theta,height,aperture.south?.73:.51));
          if(aperture.south){
            const shade=southLower.clone().lerp(southSky,clamp((t-.08)*1.87,0,.97))
              .multiplyScalar(.87+.14*Math.sin(a*12+2*t)**2+.07*Math.sin(t*53+a*8)**2+.03*rand);
            tri(southGlass,m.southPane,...glass,shade);
          } else {
            tri(envelope,m.panelGlass,...glass,faceGlass.clone().multiplyScalar(.65+.28*rand));
          }
          continue;
        }
        if(distant){
          tri(envelope,m.shell,...coords.map(([u,w])=>shellPoint(u,w)),coatedPanel(a,t,rand));
          continue;
        }
        const seams=coords.map(([theta,height])=>shellPoint(theta,height,-.073));
        const shade=coatedPanel(a,t,rand).multiplyScalar(.985+rand*.028);
        tri(envelope,m.substrate,...seams,shade.clone().multiplyScalar(.19+.10*rand));
        const inset=.029+.006*rand;
        const offset=.022+.031*(rand-.5);
        const center=shellPoint(a,t,offset);
        const detail=coords.map(([theta,height],corner)=>
          shellPoint(theta,height,offset+.032*(hash(i+j,corner+k)-.5)).lerp(center,inset));
        panelCount++;
        const perforated=j<23&&aperture.power<2.8&&rand<.48;
        if(perforated){
          const notch=detail.map(point=>point.clone().lerp(center,.115));
          const recessed=notch.map(p=>p.clone().lerp(shellPoint(a,t,-.59),.153));
          for(let l=0;l<3;l++){
            const next=(l+1)%3,far=(l+2)%3;
            quad(envelope,m.shell,detail[l],detail[next],notch[next],notch[l],shade);
            quad(shellDetails,m.folds,notch[l],recessed[l],recessed[next],notch[next],shade.clone().multiplyScalar(.4));
            for(const span of [1/3,2/3]){
              const from=notch[l].clone().lerp(notch[next],span);
              const to=notch[l].clone().lerp(notch[far],span);
              rod(shellDetails,m.grille,from,to,.039,.043);
            }
          }
          tri(envelope,m.perforation,...recessed);
        } else if(j<15&&aperture.power<3.4&&rand>.82){
          const apex=shellPoint(a,t,.15+.17*rand);
          for(let l=0;l<3;l++) tri(envelope,m.shell,detail[l],detail[(l+1)%3],apex,shade);
        } else {
          tri(envelope,m.shell,...detail,shade);
          if(j<14&&rand<.13){
            const [p,n]=detail;
            const fold=p.clone().lerp(seams[0],.44),returnEnd=n.clone().lerp(seams[1],.44);
            quad(shellDetails,m.folds,p,fold,returnEnd,n,shade.clone().multiplyScalar(.79+.13*rand));
          }
        }
        if(aperture.power<1.25) rimTriangles.push([a,t]);
      }
    }
  }

  for(let i=0;i<shellCols;i++){
    const a=angles[i],b=angles[i+1];
    const top=shellPoint(a,1),following=shellPoint(b,1);
    rod(envelope,m.roofEdge,top,following,.54,.69);
    rod(envelope,m.lightStrip,top.clone().add(v(0,.11,0)),following.clone().add(v(0,.11,0)),.105,.105);
    const low=shellPoint(a,0),lowNext=shellPoint(b,0);
    rod(envelope,m.collar,low,lowNext,.42,.49);
    rod(envelope,m.lightStrip,low.clone().add(v(0,-.16,0)),lowNext.clone().add(v(0,-.16,0)),.105,.11);
  }

  // The south elevation follows the shell curvature, with deeper vertical mullions
  // and level terrace beams behind the outer glass skin.
  function glassFrame(target,aMin,aMax,tMin,tMax,entry,bays,rows,recess){
    const within=(a,t)=>{
      const found=windowDistance(a,t);
      return found.south===entry&&found.power<1.04;
    };
    const step=distant?.061:.014;
    for(let i=0;i<=bays;i++){
      const a=mix(aMin,aMax,i/bays);
      for(let t=tMin;t<tMax;t+=step){
        if(!within(a,t+step/2)) continue;
        rod(target,m.southFrame,glassPoint(a,t,recess),glassPoint(a,t+step,recess),
          entry?(i%3===0?.38:.17):.13,entry?.32:.13);
      }
    }
    for(let j=0;j<=rows;j++){
      const t=mix(tMin,tMax,j/rows);
      for(let i=0;i<bays*2;i++){
        const a=mix(aMin,aMax,i/(bays*2)),b=mix(aMin,aMax,(i+1)/(bays*2));
        if(!within((a+b)*.5,t)) continue;
        rod(target,m.southFrame,glassPoint(a,t,recess),glassPoint(b,t,recess),
          entry?(j%2===0?.37:.13):.14,entry?.23:.13);
      }
    }
  }
  glassFrame(southGlass,southAngle-.457,southAngle+.457,.118,.673,true,24,8,.71);
  for(const win of smallWindows){
    glassFrame(envelope,win.angle-win.width,win.angle+win.width,win.center-win.tall,win.center+win.tall,false,10,3,.48);
  }
  for(const [a,t] of rimTriangles){
    const adj=glassPoint(a,t,.31);
    rod(envelope,m.collar,adj,adj.clone().add(v(0,.19,0)),.10,.18);
  }
  for(const y of [11,21.0,28.0,34.4]){
    for(let i=0;i<36;i++){
      const a=southAngle-.398+i*.796/36,b=a+.796/36;
      const back=theta=>{
        const r=radius(theta)*.925-4.1;
        return v(Math.cos(theta)*r,y,Math.sin(theta)*r);
      };
      rod(southGlass,m.southTie,back(a),back(b),.30,.75);
    }
  }

  // Recessed concourse, concrete piers, glazing and door modules under the shell.
  const atGrade=(a,y,s=.873)=>{
    const r=radius(a)*s;
    return v(Math.cos(a)*r,y,Math.sin(a)*r);
  };
  const bays=176;
  for(let i=0;i<bays;i++){
    const a=i/bays*TAU,b=(i+1)/bays*TAU,mid=(a+b)*.5;
    const northness=Math.max(0,-Math.sin(mid));
    const terrace=distAngle(mid,southAngle)<.64;
    const entrance=distAngle(mid,3*Math.PI/2)<.68;
    const floor=entrance?6.9:terrace?2.1:.72;
    const soffit=mix(baseHeight(mid)-.23,15.1,Math.pow(northness,8));
    const frontTop=y=>[atGrade(a,y),atGrade(b,y)];
    const [p0,p1]=frontTop(floor);
    const [p2,p3]=frontTop(soffit);
    quad(concourse,m.underside,p2,shellPoint(a,0),shellPoint(b,0),p3);
    const solid=!entrance&&!terrace&&((i>21&&i<32)||(i>58&&i<67)||(i>100&&i<105)||i%12===7);
    if(floor>2) quad(concourse,m.podium,atGrade(a,.02),atGrade(a,floor),atGrade(b,floor),atGrade(b,.02));
    if(solid){
      quad(concourse,i%3?m.plinth:m.plinthInsert,p0,p2,p3,p1);
    } else {
      const beam=floor+(soffit-floor)*.72;
      const [b0,b1]=frontTop(beam);
      quad(concourse,m.tallGlass,p0,b0,b1,p1,c(0x85a6af).multiplyScalar(.54+.45*hash(i,7)));
      quad(concourse,m.tallGlass,b0,p2,p3,b1,c(0xa6bbc1).multiplyScalar(.68+.29*hash(i,9)));
      rod(concourse,m.doorFrame,b0,b1,.22,.3);
      rod(concourse,m.doorFrame,atGrade(mid,floor),atGrade(mid,beam),.13,.22);
      if(i%6===2) rod(concourse,m.lobbyGlow,atGrade(a,beam-.32,.870),atGrade(b,beam-.32,.870),.12,.19);
    }
    rod(concourse,m.doorFrame,p0,p2,.25,.27);
    if(i%2===0){
      const outer=atGrade(mid,0,.903),cap=atGrade(mid,soffit-.10,.903);
      outer.y=floor;
      rod(concourse,m.silver,outer,cap,.245,.245,true);
      rod(concourse,m.underside,atGrade(mid,soffit-.08),shellPoint(mid,0),.16,.27);
    }
  }

  // A fixed steel roof wraps around the 87 × 141 m opening. The side trenches
  // under the travelling leaves stay lower than the northern and southern crowns.
  const halfX=43.5,halfZ=70.5;
  function fixedY(x,z){
    const a=Math.atan2(z,x);
    const r=Math.hypot(x,z),outer=radius(a)*taper(1);
    const inner=Math.min(halfX/Math.abs(Math.cos(a)),halfZ/Math.abs(Math.sin(a)));
    const s=clamp((r-inner)/(outer-inner),0,1);
    const end=clamp((Math.abs(z)-halfZ+1)/22,0,1);
    const flank=58.35+.20*Math.cos(z*.053)+.23*Math.sin(a+.6);
    const crown=63.23+.46*Math.sin(a+.5);
    return mix(mix(flank,crown,end),lipHeight(a)-.12,Math.pow(s,2.2));
  }
  function roofRing(a,s){
    const outer=radius(a)*taper(1);
    const aperture=Math.min(halfX/Math.abs(Math.cos(a)),halfZ/Math.abs(Math.sin(a)));
    const r=mix(aperture,outer,s);
    const x=r*Math.cos(a),z=r*Math.sin(a);
    return v(x,fixedY(x,z),z);
  }
  const roofSlices=distant?96:300;
  for(let i=0;i<roofSlices;i++){
    const a0=i/roofSlices*TAU,a1=(i+1)/roofSlices*TAU;
    for(let row=0;row<16;row++){
      const t0=row/16,t1=(row+1)/16;
      quad(roof,m.roofSteel,roofRing(a0,t0),roofRing(a1,t0),roofRing(a1,t1),roofRing(a0,t1));
    }
    const edge=roofRing(a0,0),end=roofRing(a1,0);
    quad(roof,m.trench,edge,end,end.clone().add(v(0,-2.1,0)),edge.clone().add(v(0,-2.1,0)));
    rod(roof,m.silver,edge,end,.27,.28);
    const outer=roofRing(a0,.989);
    rod(machinery,m.trench,outer,roofRing(a1,.989),.42,.42);
    if(i%2===0){
      const start=roofRing(a0,.966);
      rod(machinery,m.trench,start,start.clone().add(v(0,.22,0)),.26,.31);
    }
  }
  for(let x=-99;x<100;x+=2.28){
    for(let z=-127;z<130;z+=3.0){
      const mid=z+1.5;
      if(Math.abs(x)<halfX+.3&&Math.abs(mid)<halfZ+.7) continue;
      const a=Math.atan2(mid,x);
      if(Math.hypot(x,mid)>radius(a)*taper(1)-1.8) continue;
      const near=fixedY(x,z)+.027,far=fixedY(x,z+3)+.027;
      quad(roof,m.roofSeam,v(x,near,z),v(x,far,z+3),v(x+.068,far,z+3),v(x+.068,near,z));
    }
  }
  for(const sign of [-1,1]){
    for(const z of [-70.7,70.7]){
      const x0=sign*halfX,x1=sign*79.8;
      const start=v(x0,60.45,z),end=v(x1,60.45,z);
      rod(machinery,m.trench,start,end,.79,1.17);
      rod(machinery,m.silver,start.clone().add(v(0,.42,.23)),end.clone().add(v(0,.42,.23)),.13,.14);
      rod(machinery,m.silver,start.clone().add(v(0,.42,-.23)),end.clone().add(v(0,.42,-.23)),.13,.14);
      for(let x=46;x<81;x+=3.15) box(machinery,m.bearing,sign*x,60.01,z,1.12,.47,2.0);
    }
    for(const x of [84.7,89.4]){
      for(let z=-46;z<51;z+=6.4){
        if(Math.hypot(x,z)>98) continue;
        const px=x*sign;
        box(machinery,m.trench,px,fixedY(px,z)+.21,z,1.4,.43,3.4);
        for(let l=0;l<4;l++) box(machinery,m.silver,px,fixedY(px,z)+.43,z-1.22+.77*l,1.5,.08,.12);
      }
    }
  }

  // The southern fixed roof has banks of blue-grey photovoltaics.
  for(let row=0;row<10;row++){
    const z=78.8+row*4.20;
    for(let i=-34;i<=34;i++){
      const x=i*2.16;
      if(Math.abs(i)%9===0||Math.abs(i)===34) continue;
      if(Math.hypot(x,z)>radius(Math.atan2(z,x))*taper(1)-6.5) continue;
      const y=fixedY(x,z)+.49;
      const shade=c(0xd1dae8).multiplyScalar(.68+.25*hash(i,row));
      const x0=x-.97,x1=x+.97,z0=z-1.83,z1=z+1.83;
      quad(machinery,m.solar,v(x0,y-.26,z0),v(x0,y+.26,z1),v(x1,y+.26,z1),v(x1,y-.26,z0),shade);
      rod(machinery,m.solarRack,v(x0,y+.28,z1),v(x1,y+.28,z1),.07,.07);
      rod(machinery,m.solarRack,v(x0,y-.24,z0),v(x0,y+.28,z1),.072,.072);
      rod(machinery,m.solarRack,v(x0,y,z),v(x1,y,z),.033,.033);
    }
  }

  // Roof maintenance fittings are visible in the roof study. In photographs the
  // outer trench hides louvers, and the south solar banks are raised on rails.
  for(const side of [-1,1]){
    for(const end of [-1,1]){
      const z=end*70.66,x=side*81.3,y=fixedY(x,z);
      box(roofDetails,m.bearing,x,y+.31,z,3.58,.63,3.45);
      box(roofDetails,m.roofTube,x-side*1.72,y+.48,z,1.26,.54,1.74);
      box(roofDetails,m.copperMotor,x-side*2.28,y+.68,z,.88,.53,.73);
      box(roofDetails,m.aluminiumPlate,x-side*.23,y+.68,z,3.12,.14,2.94);
      const shaftA=v(x-side*1.32,y+.75,z),shaftB=v(x+side*.61,y+.75,z);
      rod(roofDetails,m.concourseRail,shaftA,shaftB,.11,.11,true);
      rod(roofDetails,m.roofTube,shaftA.clone().lerp(shaftB,.53),
        shaftA.clone().lerp(shaftB,.65),.61,.61,true);
      for(const shift of [-1.18,1.18]){
        box(roofDetails,m.roofTube,x,y+.814,z+shift,2.7,.104,.13);
        for(const t of [-1.36,.78]){
          instance(roofDetails,m.aluminiumPlate,unitRound,
            v(x+side*t,y+.918,z+shift),v(.063,.10,.063));
        }
      }
    }
    const a0=side===1?-.66:2.67;
    for(let i=0;i<80;i++){
      const a=a0+i*.0154;
      const p=roofRing(a,.956),n=roofRing(a+.007,.956);
      rod(roofDetails,m.roofTube,p.clone().add(v(0,.18,0)),n.clone().add(v(0,.18,0)),.045,.098);
      if(i%4===0){
        const foot=roofRing(a,.927),top=foot.clone().add(v(0,.91,0));
        rod(roofDetails,m.roofTube,foot,top,.026,.026,true);
        const adjoining=roofRing(a+.0616,.927).add(v(0,.91,0));
        rod(roofDetails,m.concourseRail,top,adjoining,.029,.037,true);
      }
    }
  }
  for(let row=0;row<10;row++){
    const z=78.8+row*4.20;
    for(const side of [-1,1]){
      const x=side*18.2;
      for(let col=0;col<10;col++){
        const sx=x+side*col*4.5;
        if(Math.hypot(sx,z)>radius(Math.atan2(z,sx))*taper(1)-7.5) continue;
        const y=fixedY(sx,z);
        for(const dz of [-1.58,1.58]){
          rod(roofDetails,m.solarRack,v(sx,y+.06,z+dz),v(sx,y+(dz>0?.71:.32),z+dz),.065,.095);
          rod(roofDetails,m.solarRack,v(sx-1.91,y+.08,z+dz),v(sx+1.91,y+.08,z+dz),.087,.11);
        }
        rod(roofDetails,m.trench,v(sx,y+.20,z-1.47),v(sx,y+.31,z+1.47),.057,.077);
      }
    }
  }

  function leafPoint(sign,u,z){
    const x=sign*u;
    const crown=Math.max(0,1-(z/72.7)**2);
    const blend=clamp((u-9)/22,0,1);
    const y=61.8+crown*(1.65+3.35*Math.sin(Math.PI*blend)**1.32)+.14*sign;
    return v(x,y,z);
  }
  for(const [sign,leaf] of [[-1,leafWest],[1,leafEast]]){
    for(let i=0;i<32;i++){
      const z0=mix(-72.5,72.5,i/32),z1=mix(-72.5,72.5,(i+1)/32);
      for(let j=0;j<24;j++){
        const x0=mix(.18,43.76,j/24),x1=mix(.18,43.76,(j+1)/24);
        const skin=j>=7&&j<=15?m.leafCrown:m.roofLeaf;
        quad(leaf,skin,leafPoint(sign,x0,z0),leafPoint(sign,x0,z1),
          leafPoint(sign,x1,z1),leafPoint(sign,x1,z0),undefined,sign<0);
      }
      for(const width of [.18,43.76]){
        const p=leafPoint(sign,width,z0),n=leafPoint(sign,width,z1);
        const down=width===.18?.66:5.18;
        const bottom0=v(p.x,p.y-down,p.z),bottom1=v(n.x,n.y-down,n.z);
        quad(leaf,m.bearing,p,n,bottom1,bottom0,undefined,width===.18?sign>0:sign<0);
        quad(leaf,m.trench,p,bottom0,bottom1,n,undefined,width===.18?sign>0:sign<0);
      }
    }
    if(!distant) for(let z=-71;z<72;z+=1.93){
      for(let x=.4;x<43.1;x+=1.75){
        const start=leafPoint(sign,x,z).add(v(0,.045,0));
        const end=leafPoint(sign,Math.min(x+1.75,43.5),z).add(v(0,.045,0));
        quad(leaf,m.roofBatten,start,start.clone().add(v(0,0,.064)),
          end.clone().add(v(0,0,.064)),end,undefined,sign<0);
      }
    }
    for(const x of [.35,8.3,29.8,43.6]){
      for(let i=0;i<24;i++){
        const start=leafPoint(sign,x,mix(-72.5,72.5,i/24));
        const end=leafPoint(sign,x,mix(-72.5,72.5,(i+1)/24));
        rod(leaf,x<1?m.trench:m.silver,start,end,x<1?.20:.12,.18);
      }
    }
    for(const z of [-72.3,72.3]){
      rod(leaf,m.silver,leafPoint(sign,.18,z),leafPoint(sign,43.7,z),.58,.47);
      for(const x of [4.0,38.6]){
        const p=leafPoint(sign,x,z);
        box(leaf,m.bearing,p.x,p.y+.53,p.z,4.8,1.10,2.28);
        box(leaf,m.silver,p.x,p.y+1.07,p.z,3.55,.24,1.79);
      }
    }
  }

  for(let i=0;i<32;i++){
    const a=leafPoint(1,.02,mix(-72.5,72.5,i/32));
    const b=leafPoint(1,.02,mix(-72.5,72.5,(i+1)/32));
    rod(roofSeal,m.trench,a,b,.41,.67);
  }

  function bowlPoint(a,rx,rz,y){
    const x=Math.cos(a),z=Math.sin(a);
    const upperSouth=distAngle(a,southAngle);
    const drop=y>16?clamp((.74-upperSouth)/.24,0,1)*(y-15.6):0;
    return v(Math.sign(x)*Math.pow(Math.abs(x),.59)*rx,y-drop,
      Math.sign(z)*Math.pow(Math.abs(z),.59)*rz);
  }
  // Both map layers show the roof closed. The bowl and trusses
  // are only revealed by the interactive roof study.
  if(!distant&&!exterior){
    // Two orthogonal pairs of main trusses bear on four corner cores. The chords
    // and diagonals are visible from the field, under the closed leaves and open roof.
    function truss(start,end,top0,mid,bottom0,bays){
      const point=(i,upper)=>{
        const t=i/bays;
        const p=start.clone().lerp(end,t);
        p.y=upper?top0+mid*Math.sin(Math.PI*t):bottom0+1.3*Math.sin(Math.PI*t);
        return p;
      };
      for(let i=0;i<bays;i++){
        const a=point(i,true),b=point(i+1,true),d=point(i,false),e=point(i+1,false);
        rod(structure,m.truss,a,b,.58,.67,true);
        rod(structure,m.truss,d,e,.61,.66,true);
        rod(structure,m.truss,a,d,.27,.27,true);
        rod(structure,m.truss,i%2===0?a:b,i%2===0?e:d,.37,.37,true);
        if(i%3===0) rod(structure,m.truss,b,d,.17,.17,true);
      }
    }
    for(const side of [-1,1]){
      truss(v(-91,0,side*71.6),v(91,0,side*71.6),57.4,4.4,51.2,17);
      truss(v(side*45.4,0,-86),v(side*45.4,0,86),58.9,2.1,50.7,16);
      for(const x of [-78,78]){
        box(structure,m.plinth,x,32,side*79,6.0,51,7.1);
        box(structure,m.bearing,x,54.5,side*79,8.2,2.8,9.2);
      }
      for(let z=-80;z<=80;z+=8.6){
        rod(structure,m.truss,v(side*45.4,51.6,z),v(side*89.4,56.1,z),.38,.39);
        rod(structure,m.bearing,v(side*46.2,53.9,z),v(side*91.4,57.1,z),.25,.21);
      }
      for(let x=-72;x<=72;x+=8.6){
        rod(structure,m.truss,v(x,52.5,side*71.4),v(x,59.7,side*110),.28,.29);
      }
    }

    // Pitch and the stepped bowl are visible in the open-roof study.
    for(let i=0;i<18;i++){
      const turf=c(i%2===0?0x71994e:0x638848);
      flat(interior,m.pitch,-41.5,41.5,-59+i*6.55,-59+(i+1)*6.55,.20,turf);
    }
    function paint(x0,x1,z0,z1){
      flat(interior,m.pitchLine,x0,x1,z0,z1,.214);
    }
    paint(-34,-33.86,-52.57,52.57);
    paint(33.86,34,-52.57,52.57);
    paint(-34,34,-52.57,-52.43);
    paint(-34,34,52.43,52.57);
    paint(-34,34,-.07,.07);
    for(let i=0;i<96;i++){
      const a=i/96*TAU,b=(i+1)/96*TAU;
      const point=(t,r)=>v(Math.cos(t)*r,.216,Math.sin(t)*r);
      quad(interior,m.pitchLine,point(a,9.10),point(b,9.10),point(b,9.23),point(a,9.23));
    }
    for(const sign of [-1,1]){
      for(const [w,d] of [[20.16,16.5],[9.16,5.5]]){
        const a=sign*52.5,b=sign*(52.5-d);
        paint(-w,-w+.13,Math.min(a,b),Math.max(a,b));
        paint(w-.13,w,Math.min(a,b),Math.max(a,b));
        paint(-w,w,b-.067,b+.067);
      }
      const z=52.5*sign;
      const goalLeft=v(-3.66,2.44,z),goalRight=v(3.66,2.44,z);
      rod(interior,m.pitchLine,goalLeft,goalRight,.108,.108);
      for(const g of [goalLeft,goalRight]){
        rod(interior,m.pitchLine,g,v(g.x,.21,z),.098,.098);
        rod(interior,m.pitchLine,g,v(g.x,.21,z+2.15*sign),.075,.075);
      }
    }
    const seats=[c(0x9b314f),c(0xc14657),c(0x7e354a),c(0x9d505b),c(0x533b56)];
    const stairColor=c(0xa8a29f);
    const bowlBands=[
      {steps:24,rx:43,rz:60,dx:1.03,dz:1.02,y:1.6,step:.465},
      {steps:9,rx:70.2,rz:86.7,dx:.92,dz:.98,y:17.2,step:.63},
      {steps:21,rx:82.0,rz:98.6,dx:.76,dz:.83,y:26.2,step:.733}
    ];
    const seatSections=168;
    for(const band of bowlBands){
      for(let row=0;row<band.steps;row++){
        const y=band.y+row*band.step,rx=band.rx+row*band.dx,rz=band.rz+row*band.dz;
        for(let i=0;i<seatSections;i++){
          const a=i/seatSections*TAU,b=(i+1)/seatSections*TAU;
          if(band.y>16&&distAngle((a+b)*.5,southAngle)<.56) continue;
          const p=(theta,k,height)=>bowlPoint(theta,rx+k*band.dx,rz+k*band.dz,height);
          const aisle=i%8===0;
          const u=.12+.035*hash(i,row);
          const shade=stairColor.clone().multiplyScalar(aisle?.95:.80+hash(i,row)*.18);
          quad(interior,m.seatTerrace,p(a,0,y),p(b,0,y),p(b,1,y),p(a,1,y),shade);
          quad(interior,m.seatTerrace,p(a,0,y),p(a,0,y-band.step),p(b,0,y-band.step),p(b,0,y),shade);
          if(aisle){
            if(row%5===0) rod(interior,m.concourseRail,p(a,.24,y+.83),p(a,.24,y),.088,.088);
            continue;
          }
          const left=mix(a,b,u),right=mix(a,b,1-u);
          const seat=seats[Math.floor(hash(row,i)*seats.length)];
          quad(interior,m.seatBack,p(left,.59,y+.20),p(right,.59,y+.20),
            p(right,.79,y+.61),p(left,.79,y+.61),seat);
          quad(interior,m.seatBack,p(left,.36,y+.22),p(left,.61,y+.22),
            p(right,.61,y+.22),p(right,.36,y+.22),seat,true);
        }
      }
      for(let i=0;i<seatSections;i++){
        const a=i/seatSections*TAU,b=(i+1)/seatSections*TAU;
        if(band.y>16&&distAngle((a+b)*.5,southAngle)<.59) continue;
        const front=bowlPoint(a,band.rx,band.rz,band.y-.11),next=bowlPoint(b,band.rx,band.rz,band.y-.11);
        rod(interior,m.fasciaLip,front,next,.20,.18);
        quad(interior,m.fascia,front,front.clone().add(v(0,-1.9,0)),next.clone().add(v(0,-1.9,0)),next);
        if(i%8===0){
          const p=front.clone().lerp(next,.5).add(v(0,1.22,0));
          box(interior,m.tunnel,p.x,p.y,p.z,3.6,2.32,2.9,-a);
        }
      }
    }
  }
  for(let i=0;i<58;i++){
    const a=southAngle-.65+i*.0224,b=a+.0224;
    for(const floor of [14.88,19.15,26.05,33.1]){
      const back=bowlPoint(a,88,105,floor);
      const back2=bowlPoint(b,88,105,floor);
      const front=bowlPoint(a,99,122,floor);
      const front2=bowlPoint(b,99,122,floor);
      front.y=front2.y=back.y=back2.y=floor;
      quad(southGlass,m.podium,back,back2,front2,front);
      rod(southGlass,m.concourseRail,back.clone().add(v(0,1.1,0)),back2.clone().add(v(0,1.1,0)),.12,.13);
    }
  }

  // North atrium and adjoining gate. The slim white roof curves around a large
  // oval skylight and a second circular opening next to the stadium connection.
  function smoothEdge(handles,n){
    return new T.CatmullRomCurve3(handles.map(([x,z])=>v(x,0,z)),true,"centripetal")
      .getPoints(n).slice(0,-1).map(p=>[p.x,p.z]);
  }
  const canopyBoundary=smoothEdge([[-103,-146],[-80,-173],[-66,-203],[-57,-226],
    [-22,-232],[17,-231],[51,-218],[63,-197],[69,-166],[70,-149],[50,-131],
    [9,-126],[-28,-126],[-61,-121],[-84,-128]],128);
  const oval=circle(-11,-182,34.7,42.8,108).map(([x,z])=>{
    const dx=x+11,dz=z+182,rot=.29;
    return [-11+dx*Math.cos(rot)-dz*Math.sin(rot),-182+dx*Math.sin(rot)+dz*Math.cos(rot)];
  });
  const oculus=circle(43.1,-160.4,8.1,7.8,48);
  const northFloor=6.9;
  const northY=(x,z)=>14.4+.008*(z+185)-.60*Math.cos((x+14)/62)+.13*Math.sin(z*.05);
  const canopy=slab(approach,m.canopy,canopyBoundary,0,.62,[oval,oculus]);
  const canopyVertices=canopy.geometry.attributes.position;
  for(let i=0;i<canopyVertices.count;i++)
    canopyVertices.setY(i,canopyVertices.getY(i)+northY(canopyVertices.getX(i),canopyVertices.getZ(i)));
  canopy.geometry.computeVertexNormals();
  slab(approach,m.podium,smoothEdge([[-110,-143],[-102,-194],[-67,-226],
    [-39,-244],[11,-246],[54,-232],[77,-207],[81,-179],[79,-142],[54,-124],
    [-8,-117],[-64,-114],[-94,-120]],96),5.97,northFloor);
  for(const loop of [canopyBoundary,oval,oculus]){
    for(let i=0;i<loop.length;i++){
      const [x,z]=loop[i],[nx,nz]=loop[(i+1)%loop.length];
      const a=v(x,northY(x,z)+.33,z),b=v(nx,northY(nx,nz)+.33,nz);
      rod(approach,m.canopyTrim,a,b,.16,.13);
      rod(approach,m.lightStrip,a.clone().add(v(0,-.39,0)),b.clone().add(v(0,-.39,0)),.073,.105);
      const columns=loop===oval?4:loop===oculus?8:5;
      if(i%columns!==0) continue;
      const radius=loop===oval?.22:.31;
      rod(approach,m.canopyTrim,v(x,northFloor,z),v(x,northY(x,z)+.12,z),radius,radius,true);
    }
  }
  for(let i=0;i<oval.length;i+=3){
    const [x,z]=oval[i];
    const a=Math.atan2(z+182,x+11);
    const [xo,zo]=canopyBoundary.reduce((best,p)=>{
      const angle=Math.atan2(p[1]+182,p[0]+11);
      return distAngle(a,angle)<distAngle(a,Math.atan2(best[1]+182,best[0]+11))?p:best;
    },canopyBoundary[0]);
    if((x>17&&z>-192&&z<-147)||(xo>14&&zo>-174)) continue;
    for(let k=0;k<6;k++){
      const x0=mix(x,xo,k/6),z0=mix(z,zo,k/6);
      const x1=mix(x,xo,(k+1)/6),z1=mix(z,zo,(k+1)/6);
      const p=v(x0,northY(x0,z0)-.019,z0),e=v(x1,northY(x1,z1)-.019,z1);
      rod(approach,m.ceiling,p,e,.027,.047);
      rod(approach,m.canopyTrim,p.clone().add(v(0,.654,0)),e.clone().add(v(0,.654,0)),.032,.055);
    }
  }
  const northPaving=[c(0xb6b2ac),c(0x969591),c(0x848583),c(0xa3a19b),c(0x90918d)];
  for(let i=-45;i<36;i++) for(let j=0;j<44;j++){
    const t=i*1.82,z=-241+j*2.82+(i%2)*1.41;
    const x=(t+.235*(z+179));
    if(((x+13)/92)**2+((z+179)/60)**2>.98) continue;
    const tone=Math.floor(clamp(hash(i,j)*3.9+(Math.sin(i*.5+Math.floor(j*.5))>.2?.95:0),0,4));
    const tint=northPaving[tone];
    quad(approach,m.paving,v(x,northFloor+.015,z),v(x+.652,northFloor+.015,z+2.78),
      v(x+2.434,northFloor+.015,z+2.78),v(x+1.782,northFloor+.015,z),tint);
  }
  const atriumInlay=circle(-10.5,-182.5,9.0,9.0,64);
  slab(approach,m.silver,atriumInlay,northFloor+.018,northFloor+.115);
  slab(approach,m.podium,circle(-10.5,-182.5,5.55,5.55,52),northFloor+.116,northFloor+.155);
  const northGate=group("kai_tak_gate_f",approach);
  const gateDetails=group("kai_tak_gate_f_fittings",northGate);
  const gateOrigin=v(-19,10.83,-128.37);
  function graphic(width,height,draw){
    const canvas=document.createElement("canvas");
    canvas.width=width;canvas.height=height;
    draw(canvas.getContext("2d"),width,height);
    const texture=new T.CanvasTexture(canvas);
    texture.colorSpace=T.SRGBColorSpace;
    texture.anisotropy=4;
    return texture;
  }
  function mountSign(target,texture,point,width,height,yaw=Math.PI){
    const plaque=new T.Mesh(new T.PlaneGeometry(width,height),
      material(0xffffff,.78,.04,{map:texture,emissive:0x222324,emissiveIntensity:.30}));
    plaque.position.copy(point);
    plaque.rotation.y=yaw;
    target.add(plaque);
  }
  const text=(ctx,value,x,y,size,weight=500,align="left")=>{
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(ctx.canvas.width===2048?.59:.78,1);
    ctx.fillStyle="#efede6";ctx.textAlign=align;
    ctx.font=`${weight} ${size}px "Arial", "PingFang HK", sans-serif`;
    ctx.fillText(value,0,0);
    ctx.restore();
  };
  const gateTexture=graphic(2048,256,(ctx,w,h)=>{
    const coat=ctx.createLinearGradient(0,0,0,h);
    coat.addColorStop(0,"#424146");coat.addColorStop(1,"#313236");
    ctx.fillStyle=coat;ctx.fillRect(0,0,w,h);
    for(const x of [172,1831]){
      text(ctx,"F",x,195,127,600);
      text(ctx,"閘",x+96,126,55,500);
      text(ctx,"GATE",x+96,191,38,500);
    }
    text(ctx,"啟德主場館",1136,120,73,600,"center");
    text(ctx,"KAI TAK STADIUM",1136,191,52,600,"center");
    // The red bilingual signs flank the venue name in the photographed gate.
    for(const x of [452,1710]){
      ctx.fillStyle="#a72b25";ctx.fillRect(x-57,22,114,212);
      ctx.fillStyle="#df3725";ctx.fillRect(x-52,28,104,201);
      ctx.fillStyle="#f4e6cc";
      for(const points of [
        [[x-37.4,93],[x-18.4,64],[x-18.4,122]],
        [[x-18.4,64],[x,93],[x+18.4,64]],
        [[x-18.4,122],[x,93],[x+18.4,122]],
        [[x+18.4,64],[x+37.4,93],[x+18.4,122]]
      ]){
        ctx.beginPath();ctx.moveTo(...points[0]);
        points.slice(1).forEach(p=>ctx.lineTo(...p));ctx.fill();
      }
      text(ctx,"滙豐",x,157,24,650,"center");
      text(ctx,"HSBC",x,192,28,650,"center");
    }
    ctx.fillStyle="#565356";
    for(const seam of [90,432,534,835,1425,1616,1788,2024]) ctx.fillRect(seam,0,1.8,h);
  });
  mountSign(northGate,gateTexture,gateOrigin.clone().add(v(0,0,-.07)),36.7,2.34);
  box(northGate,m.underside,gateOrigin.x,gateOrigin.y,gateOrigin.z+.06,36.8,2.38,.23);
  const levelSign=graphic(384,160,(ctx,w,h)=>{
    ctx.fillStyle="#29292c";ctx.fillRect(0,0,w,h);
    text(ctx,"啟德展館",14,59,35,600);
    text(ctx,"KAI TAK GALLERY",15,110,22,550);
    text(ctx,"2/F",309,111,30,600);
  });
  mountSign(gateDetails,levelSign,v(-41.4,9.64,-130.22),4.0,1.05);
  box(gateDetails,m.underside,-41.4,9.64,-130.14,4.08,1.11,.11);
  box(northGate,m.gateFloor,-19,6.94,-123.65,36.7,.14,8.9);
  box(northGate,m.gateWall,-19,8.55,-123.8,36.7,3.57,.28);
  box(northGate,m.gateWall,-19,10.0,-123.85,36.7,.32,8.45);
  const threshold=gateOrigin.z-.26;
  box(northGate,m.gateKick,-19,6.97,threshold,36.7,.082,.72);
  for(let i=0;i<16;i++){
    const x=gateOrigin.x-17.20+i*2.28;
    const front=gateOrigin.z-.045,glassZ=gateOrigin.z+.12;
    const transom=c(0xa7b8bd).multiplyScalar(.77+.21*hash(i,95));
    quad(northGate,m.tallGlass,v(x-1.04,12.04,glassZ),v(x-1.04,14.25,glassZ),
      v(x+1.04,14.25,glassZ),v(x+1.04,12.04,glassZ),transom);
    for(const offset of [-.55,.55]){
      const center=x+offset;
      quad(northGate,m.glazedDoors,v(center-.49,7.12,front),v(center-.49,9.42,front),
        v(center+.49,9.42,front),v(center+.49,7.12,front));
      box(northGate,m.gateKick,center,7.08,front,1.02,.25,.108);
      box(gateDetails,m.silver,center,6.855,front-.12,.98,.029,.22);
      const handleX=center-Math.sign(offset)*.32;
      rod(gateDetails,m.silver,v(handleX,7.98,front-.118),v(handleX,8.47,front-.118),.021,.021,true);
      for(const y of [8.01,8.44])
        rod(gateDetails,m.silver,v(handleX,y,front-.017),v(handleX,y,front-.118),.023,.023,true);
      for(const top of [7.29,9.11])
        box(gateDetails,m.doorFrame,center+Math.sign(offset)*.47,top,front-.021,.086,.104,.12);
      box(gateDetails,m.lobbyGlow,center,8.52,front-.003,.91,.04,.042);
    }
    for(const offset of [-1.08,0,1.08]){
      box(northGate,m.doorFrame,x+offset,8.29,front,.077,2.72,.097);
      if(offset!==0) box(northGate,m.silver,x+offset,13.05,glassZ-.07,.083,2.28,.11);
    }
    box(northGate,m.doorFrame,x,9.55,front,2.18,.085,.091);
    box(northGate,m.gateKick,x,8.32,front-.012,2.11,.046,.078);
    box(gateDetails,m.gateDevice,x+.25,7.41,front+2.25,.34,.87,.49);
    box(gateDetails,m.gateDisplay,x+.25,7.88,front+2.25,.284,.06,.38);
    box(gateDetails,m.silver,x+.25,7.47,front+2.32,.74,.051,.055);
    box(gateDetails,m.lobbyGlow,x,9.795,front+3.8,1.79,.058,.116);
    box(gateDetails,m.lobbyGlow,x-1.00,8.51,front+4.36,.072,2.73,.063);
    if(i%4===0) box(gateDetails,m.gateDevice,x,8.01,front+4.36,1.62,1.73,.085);
    if(i%2===0){
      const post=v(x-.86,northFloor,front-2.15);
      instance(gateDetails,m.gateQueue,unitRound,post.clone().add(v(0,.037,0)),v(.23,.075,.23));
      rod(gateDetails,m.gateQueue,post,post.clone().add(v(0,1.01,0)),.039,.039,true);
      if(i<14) rod(gateDetails,m.gateQueue,post.clone().add(v(0,.936,0)),post.clone().add(v(4.56,.936,0)),.037,.071);
    }
  }

  // Two short curved glazed returns, reflecting the entrance soffit and apron.
  for(let i=0;i<20;i++){
    const a=mix(Math.PI*.90,Math.PI*1.75,i/20),b=mix(Math.PI*.90,Math.PI*1.75,(i+1)/20);
    const pos=(angle,y)=>v(4.0+Math.cos(angle)*3.4,y,-127.0+Math.sin(angle)*3.4);
    quad(northGate,m.tallGlass,pos(a,6.95),pos(a,11.76),pos(b,11.76),pos(b,6.95),
      c(0x829e97).multiplyScalar(.74+hash(i,43)*.26));
    rod(northGate,m.doorFrame,pos(a,6.95),pos(a,11.9),.097,.091);
    for(const y of [7.06,9.62,11.83]) rod(northGate,m.doorFrame,pos(a,y),pos(b,y),.095,.104);
  }

  // Recessed white soffit cassettes, access hatches and round uplight housings.
  for(let x=-52;x<=33;x+=5.7){
    for(const z of [-134,-139,-149]){
      if(z<-141&&x>-30&&x<15) continue;
      const y=northY(x,z);
      instance(gateDetails,m.soffitRib,unitRound,v(x,y-.07,z),v(.125,.104,.125));
      instance(gateDetails,m.canopyDownlight,unitRound,v(x,y-.126,z),v(.083,.027,.083));
      rod(gateDetails,m.soffitRib,v(x-2.85,northY(x-2.85,z)-.031,z),
        v(x+2.85,northY(x+2.85,z)-.031,z),.027,.039);
    }
  }
  for(const x of [-35,4,27]){
    const z=-136.5,y=northY(x,z)-.065;
    box(gateDetails,m.ceiling,x,y,z,1.21,.045,.46);
    for(let i=0;i<5;i++) box(gateDetails,m.soffitRib,x-.40+i*.20,y-.022,z,.046,.021,.34);
  }

  // Textured bands of stone paving, planters, stair treads and clipped side paths.
  const promenadeSamples=300,pathRows=11;
  const walkwayPaving=[c(0xbdbab4),c(0xaaaca9),c(0xb2ada2),c(0xc6c0b4),c(0xb9b8b2)];
  function edgePoint(a,r){
    const south=Math.pow(Math.max(0,Math.sin(a)),14);
    const west=Math.pow(Math.max(0,-Math.cos(a)),5);
    const outer=radius(a)*.852+r*(30+14*south+6*west);
    return v(Math.cos(a)*outer,.11+south*(1.45-r*.68),Math.sin(a)*outer);
  }
  for(let i=0;i<promenadeSamples;i++){
    const a=i/promenadeSamples*TAU,b=(i+1)/promenadeSamples*TAU;
    if(a>4.05&&b<5.2) continue;
    for(let j=0;j<pathRows;j++){
      const u=j/pathRows,w=(j+1)/pathRows;
      const tint=walkwayPaving[Math.floor(hash(i,j+17)*walkwayPaving.length)];
      quad(landscaping,m.paving,edgePoint(a+.00012,u+.00064),edgePoint(b-.00012,u+.00064),
        edgePoint(b-.00012,w-.00064),edgePoint(a+.00012,w-.00064),tint);
    }
    const outerA=edgePoint(a,1),outerB=edgePoint(b,1);
    const subbase=v(0,-.023,0);
    quad(landscaping,m.curb,edgePoint(a,0).add(subbase),edgePoint(b,0).add(subbase),
      outerB.clone().add(subbase),outerA.clone().add(subbase));
    quad(landscaping,m.podium,outerA,outerB,outerB.clone().add(v(0,-.37,0)),outerA.clone().add(v(0,-.37,0)));
    rod(landscaping,m.curb,outerA,outerB,.21,.23);
    if(i%23===0){
      const base=edgePoint(a,.90);
      rod(landscapingDetail,m.steelPost,base,base.clone().add(v(0,7.9,0)),.12,.12,true);
      box(landscapingDetail,m.steelPost,base.x+.15,base.y+7.73,base.z,.56,.15,.97);
    }
  }
  function terraceStep(i){
    return {z:143.6+i*2.18,width:49-i*.72,y:.97-i*.084};
  }
  for(let i=0;i<10;i++){
    const {z,width,y}=terraceStep(i);
    const tint=walkwayPaving[i%2].clone().multiplyScalar(.88+.11*hash(i,42));
    quad(landscaping,m.paving,v(-width,y,z),v(-width,y,z+2.17),
      v(width,y,z+2.17),v(width,y,z),tint);
    box(landscaping,m.curb,0,y-.092,z+2.06,width*2,.18,.20);
    for(const offset of [.052,.103,.154]){
      flat(stairDetails,m.stairNosing,-width+.08,width-.08,z+2.17-offset,z+2.19-offset,y+.005);
    }
    for(let j=-10;j<=10;j++){
      const x=j*4.5;
      if(Math.abs(x)<width-.5) box(landscaping,m.paverJoint,x,y+.009,z+1.04,.037,.013,1.98);
    }
  }
  for(const sign of [-1,1]){
    for(let i=0;i<10;i++){
      const {z,width,y}=terraceStep(i);
      const x=sign*(width-.58);
      const end=terraceStep(i+1);
      const base=v(x,y,z+.33),top=base.clone().add(v(0,.92,0));
      rod(stairDetails,m.steelPost,base,top,.027,.027,true);
      rod(stairDetails,m.concourseRail,top,v(sign*(end.width-.58),end.y+.92,end.z+.33),.044,.044,true);
    }
    for(let j=0;j<6;j++){
      const x=sign*(124+j*.61),y=.92-j*.13;
      box(landscaping,m.curb,x,y,-43,.72,.165,60);
      box(stairDetails,m.stairNosing,x+sign*.21,y+.09,-43,.043,.016,59.78);
      for(const z of [-70,-47,-25,-15]){
        const foot=v(x,y+.08,z),top=foot.clone().add(v(0,1.04,0));
        if(j>=5) continue;
        rod(stairDetails,m.steelPost,foot,top,.035,.035,true);
        rod(stairDetails,m.concourseRail,top,top.clone().add(v(sign*.61,-.13,0)),.042,.042,true);
      }
    }
    for(let i=0;i<22;i++){
      const x=sign*(18.1+i*.155);
      for(let j=0;j<4;j++) box(stairDetails,m.stairTactile,x,.968,143.68+j*.16,.103,.024,.117);
    }
  }

  function leafPatch(target,mat,point,a,scale,aspect,lift,shade){
    const axis=v(Math.cos(a),0,Math.sin(a)),side=v(-axis.z,0,axis.x);
    const p=point.clone().addScaledVector(axis,-scale*.53);
    const tip=point.clone().addScaledVector(axis,scale*.73).add(v(0,lift,0));
    const bend=Math.sin(a*3.7+point.y)*scale*.36;
    const left=point.clone().addScaledVector(side,scale*aspect).add(v(0,bend,0));
    const right=point.clone().addScaledVector(side,-scale*aspect).add(v(0,-bend,0));
    const ridge=point.clone().add(v(0,scale*.11+lift*.4,0));
    tri(target,mat,p,left,ridge,shade);
    tri(target,mat,left,tip,ridge,shade);
    const lower=shade.clone().multiplyScalar(.87);
    tri(target,mat,tip,right,ridge,lower);
    tri(target,mat,right,p,ridge,lower);
  }
  const greens=[c(0x52643d),c(0x6d783f),c(0x748350),c(0x626f4c),c(0x838256),c(0x8f7950)];
  const dryGreens=[c(0x71764b),c(0xa29861),c(0x9b8756),c(0x7d7951)];
  function tree(x,y,z,seed,form){
    const leafSparse=form==="sparse";
    const narrow=form==="narrow";
    const h=leafSparse?4.9+1.43*hash(seed,3):5.5+1.54*hash(seed,2);
    const foot=v(x,y,z);
    const elbow=foot.clone().add(v(.15,h*.46,-.12));
    const top=foot.clone().add(v(.35,h,.11));
    rod(landscapingDetail,m.bark,foot,elbow,.133,.116,true);
    rod(landscapingDetail,m.bark,elbow,top,.095,.082,true);
    for(let k=0;k<9;k++){
      const a=(k*.618+hash(seed,k)*.17)*TAU;
      const reach=(narrow?1.67:2.36)*(.63+.34*hash(seed,k+20));
      const shoulder=elbow.clone().lerp(top,.33+.51*hash(seed,k+26));
      const fork=shoulder.clone().add(v(Math.cos(a)*reach*.61,h*.19,Math.sin(a)*reach*.61));
      rod(landscapingDetail,m.bark,shoulder,fork,.043,.045,true);
      for(let j=0;j<4;j++){
        const b=a+(j-1.4)*.62;
        const spray=fork.clone().add(v(Math.cos(b)*reach*.53,.29+hash(seed+k,j)*.54,Math.sin(b)*reach*.53));
        rod(landscapingDetail,m.bark,fork,spray,.021,.022);
        if(leafSparse&&hash(k+seed,j)>.34) continue;
        const hue=greens[Math.floor(hash(k+seed,j+12)*greens.length)];
        for(let l=0;l<6;l++){
          const tangent=(l/6+hash(k+l,seed)*.19)*TAU;
          const d=.20+.38*hash(l+k,seed+j);
          const leaf=spray.clone().add(v(Math.cos(tangent)*d,(hash(l,seed+j)-.5)*.46,Math.sin(tangent)*d));
          leafPatch(landscapingDetail,m.foliage,leaf,tangent,.37+hash(j+l+k,seed)*.36,.52,.18,hue);
          for(let n=0;n<3;n++){
            const twig=leaf.clone().add(v(.2*(hash(l+n,j+k)-.45),.10+n*.10,-.16+n*.10));
            leafPatch(plantingDetails,m.foliage,twig,tangent+n*.51,.10+.08*hash(n+seed,l),.33,.09,
              hue.clone().multiplyScalar(.88+.23*hash(n+k,l)));
          }
        }
      }
    }
    for(let i=0;i<3;i++){
      const a=i/3*TAU+.52;
      const bottom=foot.clone().add(v(Math.cos(a)*.97,.02,Math.sin(a)*.97));
      const end=foot.clone().add(v(.082,y<1.5?2.04:1.82,-.048));
      rod(plantingDetails,m.branchStake,bottom,end,.065,.064,true);
      const tie=bottom.clone().lerp(end,.78);
      rod(plantingDetails,m.binding,tie,end.clone().add(v(0,-.23,0)),.034,.029);
    }
  }

  function tuft(x,y,z,seed,height){
    for(let blade=0;blade<11;blade++){
      const a=(blade/11+hash(seed,blade)*.23)*TAU;
      const len=height*(.65+hash(seed+blade,1)*.57),dx=Math.cos(a),dz=Math.sin(a);
      const d=.095+.18*hash(seed,blade+21);
      const base=v(x+dx*d,y,z+dz*d);
      const knee=base.clone().add(v(dx*len*.32,len*.71,dz*len*.32));
      const tip=knee.clone().add(v(dx*len*.49,len*.25,dz*len*.49));
      const width=.032+.024*hash(seed,blade+7);
      const shade=dryGreens[Math.floor(hash(seed+blade,5)*dryGreens.length)];
      const l=base.clone().add(v(-dz*width,0,dx*width));
      const r=base.clone().add(v(dz*width,0,-dx*width));
      quad(plantingDetails,m.grass,l,r,knee.clone().add(v(dz*width*.36,0,-dx*width*.36)),
        knee.clone().add(v(-dz*width*.36,0,dx*width*.36)),shade);
      tri(plantingDetails,m.grass,knee.clone().add(v(-dz*width*.36,0,dx*width*.36)),
        knee.clone().add(v(dz*width*.36,0,-dx*width*.36)),tip,shade);
    }
  }

  function bedSlab(mat,edge,y0,y1,x,z){
    const center=v(x,y1,z);
    for(let i=0;i<edge.length;i++){
      const [x0,z0]=edge[i],[x1,z1]=edge[(i+1)%edge.length];
      const a=v(x0,y1,z0),b=v(x1,y1,z1);
      tri(landscaping,mat,center,b,a);
      quad(landscaping,mat,v(x0,y0,z0),a,b,v(x1,y0,z1));
    }
  }

  function plantingBed(x,y,z,angle,seed,width,depth,form){
    const at=(u,w,dy)=>v(x+Math.cos(angle)*u+Math.sin(angle)*w,y+dy,z-Math.sin(angle)*u+Math.cos(angle)*w);
    const skirting=Array.from({length:30},(_,i)=>{
      const a=i/30*TAU;
      const sn=Math.sin(a),cs=Math.cos(a);
      const p=at(Math.sign(cs)*Math.abs(cs)**.59*width*.5,Math.sign(sn)*Math.abs(sn)**.59*depth*.5,0);
      return [p.x,p.z];
    });
    bedSlab(m.planter,skirting,y-.14,y+.35,x,z);
    const soil=skirting.map(([px,pz])=>[mix(x,px,.934),mix(z,pz,.892)]);
    bedSlab(m.mulch,soil,y+.347,y+.37,x,z);
    for(let i=0;i<skirting.length;i++){
      const [x0,z0]=skirting[i],[x1,z1]=skirting[(i+1)%skirting.length];
      rod(stairDetails,m.planterLip,v(x0,y+.35,z0),v(x1,y+.35,z1),.086,.092);
    }
    const stem=at((hash(seed,3)-.5)*width*.25,0,.38);
    tree(stem.x,stem.y,stem.z,seed,form);
    for(let i=0;i<17;i++){
      const px=(hash(seed,i)-.5)*width*.82,pz=(hash(seed,i+17)-.5)*depth*.72;
      const p=at(px,pz,.38);
      const hue=greens[Math.floor(hash(i,seed)*greens.length)].clone();
      if(i%5===0) hue.lerp(c(0x896849),.42);
      for(let n=0;n<7;n++){
        const a=n*.898,off=.11+.38*hash(n+seed,i);
        const leaf=p.clone().add(v(off*Math.cos(a),.21+hash(n,i+seed)*.17,off*Math.sin(a)));
        leafPatch(landscapingDetail,m.foliage,leaf,a,.35+hash(n+i,seed)*.22,.58,.11,hue);
      }
      if(i%3!==1) tuft(p.x+.13,p.y,p.z+.15,seed+i,.32+hash(seed,i)*.57);
    }
    // Straight drainage gratings occur beside the stone planter lips.
    for(let i=-3;i<=3;i++){
      const p=at(i*.133,depth*.5+.22,.005);
      box(stairDetails,m.stairNosing,p.x,p.y,p.z,.064,.017,.27,angle);
    }
  }

  for(const sign of [-1,1]){
    const paving=[
      [sign*42,153],[sign*50,169],[sign*72,164],
      [sign*87,151],[sign*100,130],[sign*74,138]
    ];
    const apron=[
      [sign*36,142],[sign*45,180],[sign*77,174],
      [sign*101,151],[sign*110,127],[sign*103,118],
      [sign*78,120],[sign*52,130]
    ];
    slab(landscaping,m.pavingApron,apron,-.12,.068);
    slab(landscaping,m.pavingApron,paving,.057,.106);
    const green=c(sign<0?0x788453:0x7d8757);
    const a=v(sign*49,.115,151),b=v(sign*55,.115,165),d=v(sign*74,.115,159),e=v(sign*89,.115,143);
    tri(landscaping,m.lawn,a,b,d,green,sign<0);
    tri(landscaping,m.lawn,a,d,e,green.clone().multiplyScalar(.95),sign<0);
    rod(landscaping,m.curb,b,d,.19,.26);
    rod(landscaping,m.curb,d,e,.19,.26);
    for(let i=0;i<28;i++){
      const along=(i+.45)/28;
      const edge=along<.58?b.clone().lerp(d,along/.58):d.clone().lerp(e,(along-.58)/.42);
      edge.lerp(a,.057+hash(i,sign)*.073);
      tuft(edge.x,edge.y,edge.z,sign*60+i,.21+hash(i,67)*.27);
    }
  }
  for(let i=0;i<15;i++){
    const a=.16+i*.194;
    if(distAngle(a,southAngle)<.56) continue;
    const p=edgePoint(a,.89);
    plantingBed(p.x,p.y,p.z,-a+Math.PI/2,i+9,8.2,2.85,i%4===0?"sparse":i%3===0?"narrow":"broad");
  }
  for(const [i,[x,z,angle]] of [[-64,156,-.19],[63,157,.19],[-81,144,-.49],[81,146,.45],
    [-67,-187,1.19],[60,-187,-1.29],[-79,-158,-.52],[70,-157,.49],[-118,-30,1.57],[-118,11,1.57]].entries()){
    const y=z<-100?northFloor+.02:z>130?.124:.125;
    plantingBed(x,y,z,angle,31+i,9.2,3.29,i%3===0?"sparse":i%3===1?"narrow":"broad");
  }

  if(distant){
    for(const extra of [roofDetails,shellDetails,plantingDetails,stairDetails,gateDetails]){
      faces.delete(extra);
      batches.delete(extra);
    }
  }
  for(const [target,set] of faces){
    for(const [mat,data] of set){
      const geometry=new T.BufferGeometry();
      geometry.setAttribute("position",new T.Float32BufferAttribute(data.positions,3));
      if(mat.vertexColors) geometry.setAttribute("color",new T.Float32BufferAttribute(data.colors,3));
      geometry.computeVertexNormals();
      geometry.computeBoundingSphere();
      target.add(new T.Mesh(geometry,mat));
    }
  }
  for(const [target,set] of batches){
    for(const [mat,items] of set){
      for(const [geometry,transforms] of items){
        const batch=new T.InstancedMesh(geometry,mat,transforms.length);
        transforms.forEach((matrix,i)=>batch.setMatrixAt(i,matrix));
        batch.instanceMatrix.needsUpdate=true;
        batch.computeBoundingBox();
        batch.computeBoundingSphere();
        target.add(batch);
      }
    }
  }
  root.userData.stadium={
    coordinates:[114.19735565,22.32221305],
    heading:0,
    mappedEnvelope:[226,282],
    roofOpening:[87,141],
    defaultRoof:"closed",
    panelCount
  };
  root.userData.detailViews={
    orbit:{target:[-7,24,-32],theta:2.34,phi:1.01,span:293,frameWidth:391,exposure:1.07},
    harbour:{target:[9,25,54],theta:.23,phi:1.48,span:130,frameWidth:281,exposure:1.03},
    entrance:{target:[-14.6,10.17,-128.50],theta:2.55,phi:1.625,distance:14.0,fieldOfView:69,exposure:1.13,mobile:{distance:20}},
    facade:{target:[106,19.6,15.4],theta:1.32,phi:1.66,distance:42,fieldOfView:54,exposure:1.11},
    louvers:{target:[103,17.8,31],theta:1.12,phi:1.70,distance:20,fieldOfView:47,exposure:1.09,mobile:{distance:29}},
    doors:{target:[-18.6,8.9,-128.4],theta:2.8,phi:1.73,distance:7.7,fieldOfView:54,exposure:1.17,mobile:{distance:11}},
    garden:{target:[-59.8,5.9,148.8],theta:-.39,phi:1.58,distance:29.6,fieldOfView:61,exposure:1.12},
    roofdetail:{target:[41,63,90],theta:.62,phi:.95,distance:102,fieldOfView:49,exposure:1.07},
    roof:{target:[0,37,-11],theta:2.48,phi:.74,span:270,frameWidth:345,exposure:1.04}
  };
  root.userData.setPreviewView=view=>{
    const open=view==="roof";
    structure.visible=interior.visible=open;
    roofSeal.visible=!open;
    // Exterior fittings must survive map batching before the user clicks.
    shellDetails.visible=!distant;
    stairDetails.visible=plantingDetails.visible=!distant;
    gateDetails.visible=!distant;
    roofDetails.visible=!distant;
    leafEast.position.x=open?43.50:0;
    leafWest.position.x=open?-43.50:0;
  };
  root.userData.setPreviewView("map");
  hk.finish();
  return root;
};
