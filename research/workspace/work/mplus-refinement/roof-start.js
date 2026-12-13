  const roofY=28.214;
  const deckGroup=group("roof_promenade_and_visitable_paths",landscape);
  const garden=group("mapped_roof_garden_planting_beds",landscape);
  const roofDetails=group("roof_access_and_service_structures",landscape);
  const deckMat=mat(0xb7b29f,{map:repeat(boardPaving,5.6,4.5)});
  const bedKerb=mat(0x6f7664);
  const metalRoof=mat(0x3c4d4a,{roughness:.49,metalness:.24});
  const roofGlazing=mat(0x607476,{roughness:.33,metalness:.19});
  const raisedTimber=mat(0xaca38b);
  const darkRib=mat(0x273832,{roughness:.61});
  const skirt=mat(0x303c33);
  const plantPalette=[...gardenTones,mat(0x824c52),mat(0x783f4b),mat(0x7c8651),mat(0xa0a458),mat(0x687b42)];
  const turf=art(256,256,(ctx,w,h)=>{
    const rng=random(905);
    ctx.fillStyle="#c7c3ac";ctx.fillRect(0,0,w,h);
    for(let i=0;i<4800;i++){
      ctx.fillStyle=rng()>.48?"#f3eacd35":"#544c3239";
      const size=.35+rng()*3.9;
      ctx.fillRect(rng()*w,rng()*h,size,size*(.5+rng()));
    }
  });
  const plantedColors=[0x697a49,0x607345,0x657850,0x7b653d,0x66533d,0x735744]
    .map(c=>mat(c,{map:repeat(turf,5,5)}));
  floorBlock(deckGroup,deckMat,-58,58,-66,roofStair.z0,roofY,.073);
  floorBlock(deckGroup,deckMat,-58,roofStair.x0,roofStair.z0,roofStair.z1,roofY,.073);
  floorBlock(deckGroup,deckMat,roofStair.x1,58,roofStair.z0,roofStair.z1,roofY,.073);
  floorBlock(deckGroup,deckMat,-58,58,roofStair.z1,66,roofY,.073);

  function curvedOutline(points){
    const curve=new T.CatmullRomCurve3(points.map(([x,z])=>v(x,0,z)),true,"centripetal");
    return curve.getPoints(points.length*3).slice(0,-1).map(c=>[c.x,c.z]);
  }
  function includesPoint(points,x,z){
    let contained=false;
    for(let i=0,j=points.length-1;i<points.length;j=i++){
      const [ax,az]=points[i],[bx,bz]=points[j];
      if((az>z)!==(bz>z) && x<(bx-ax)*(z-az)/(bz-az)+ax) contained=!contained;
    }
    return contained;
  }
  function plantingBed(name,points,k){
    const smooth=curvedOutline(points);
    const path=new T.Shape(smooth.map(([x,z])=>new T.Vector2(x,-z)));
    if(name==="South pavilion garden"){
      path.holes.push(new T.Path([[-46,37.8],[-12.6,37.8],[-12.6,57.2],[-46,57.2]]
        .map(([x,z])=>new T.Vector2(x,-z))));
    }
    const geom=new T.ExtrudeGeometry(path,{depth:k%5===0?.34:.19,bevelEnabled:false,curveSegments:1});
    const uv=geom.attributes.uv;
    for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)/10.1,uv.getY(i)/10.1);
    const bed=mesh(garden,geom,[plantedColors[k%plantedColors.length],bedKerb],0,roofY+.016,0);
    bed.name=name;
    bed.rotation.x=-Math.PI/2;
    const minX=Math.min(...points.map(p=>p[0])),maxX=Math.max(...points.map(p=>p[0]));
    const minZ=Math.min(...points.map(p=>p[1])),maxZ=Math.max(...points.map(p=>p[1]));
    for(let z=minZ+.8;z<maxZ;z+=1.38) for(let x=minX+.8;x<maxX;x+=1.41){
      const dx=x+(parkSeed()-.5)*.86,dz=z+(parkSeed()-.5)*.84;
      if(!includesPoint(smooth,dx,dz)||!includesPoint(smooth,dx+.32,dz)||!includesPoint(smooth,dx-.32,dz)
        ||!includesPoint(smooth,dx,dz+.32)||!includesPoint(smooth,dx,dz-.32)) continue;
      const northLight=dx>16.9&&dx<39.7&&dz>-63.8&&dz<-23.6;
      const towerClearance=Math.abs(dz)<5.9;
      const serviceBlock=dx>-46.6&&dx<-11.6&&dz>36.4&&dz<57.5;
      const access=dx>-10.1&&dx<.6&&dz>35.1&&dz<44.6;
      const lift=dx>-48.5&&dx<-43.5&&dz>25.5&&dz<30.9;
      if(northLight||towerClearance||serviceBlock||access||lift) continue;
      const radius=.47+parkSeed()*.51;
      const color=(k*5+Math.floor((dx*(-.24)+dz*.27)+180)+Math.floor(parkSeed()*2))%plantPalette.length;
      const shrub=plantPalette[color];
      object(garden,leaf,shrub,v(dx,roofY+.42,dz),[radius,.25+parkSeed()*.33,radius*.87]);
      if(parkSeed()>.37) object(garden,leaf,shrub,v(dx+.24,roofY+.51,dz-.19),[radius*.66,.22+parkSeed()*.36,radius*.69]);
    }
  }
  const plantingOutlines=[
