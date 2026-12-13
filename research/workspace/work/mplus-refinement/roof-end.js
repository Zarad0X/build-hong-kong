  ];
  plantingOutlines.forEach(([name,points],i)=>plantingBed(name,points,i));

  // The roof uses one long north-east bank of sawtooth skylights.
  const skylights=group("north_east_sawtooth_skylight_bank",roofDetails);
  const skyWest=17.9,skyEast=39.1,skyNorth=-63.6,skySouth=-24.0;
  floorBlock(skylights,skirt,skyWest-.25,skyEast+.25,skyNorth-.24,skySouth+.24,roofY+.55,.52);
  const pitch=(skySouth-skyNorth)/12;
  for(let i=0;i<12;i++){
    const z=skyNorth+i*pitch;
    const top=roofY+2.67, bottom=roofY+.52;
    const verts=[skyWest,top,z,skyEast,top,z,skyEast,bottom,z+pitch,skyWest,bottom,z+pitch];
    const slope=new T.BufferGeometry();
    slope.setAttribute("position",new T.Float32BufferAttribute(verts,3));
    slope.setIndex([0,2,1,0,3,2]);slope.computeVertexNormals();
    mesh(skylights,slope,metalRoof);
    box(skylights,roofGlazing,skyEast-skyWest,2.13,.067,(skyWest+skyEast)/2,(top+bottom)/2,z+.036);
    box(skylights,steel,skyEast-skyWest+.25,.099,.161,(skyWest+skyEast)/2,top,z+.08);
    for(let j=0;j<13;j++){
      const x=skyWest+(skyEast-skyWest)*j/12;
      beam(skylights,edge,v(x,bottom,z+pitch),v(x,top,z),.062,.069);
      box(skylights,edge,.079,2.13,.119,x,(top+bottom)/2,z+.067);
    }
  }
  for(const x of [skyWest-.17,skyEast+.17])
    box(skylights,concrete,.35,1.24,skySouth-skyNorth,x,roofY+.62,(skyNorth+skySouth)/2);

  // Toilets and two clerestory roofs read as separate parts of the southwest pavilion.
  const amenities=group("south_west_roof_amenities",roofDetails);
  floorBlock(amenities,terrazzo,-46,-12.6,37.8,57.2,roofY+.22,.21);
  const toilets=side(amenities,"roof_toilets_entrance",Math.PI,37.47,roofY);
  box(amenities,skirt,13.5,3.12,17.88,-30.96,roofY+1.56,47.15);
  box(amenities,metalRoof,13.87,.185,18.42,-30.96,roofY+3.14,47.15);
  for(const x of [27.93,34.02]){
    plane(toilets,shadowGlass,1.61,2.25,x,1.45,.735);
    box(toilets,edge,.075,2.26,.091,x,1.45,.823);
  }
  box(toilets,concrete,13.69,.28,1.09,30.96,2.75,.41);
  for(const [left,right] of [[-46.0,-37.5],[-24.27,-12.6]]){
    const mid=(left+right)/2,w=right-left;
    box(amenities,darkRib,w,1.63,18.24,mid,roofY+.81,47.4);
    const textureGroup=group("amenity_longitudinal_skylights",amenities);
    floorBlock(textureGroup,roofGlazing,left+.24,right-.23,40.19,54.78,roofY+1.81,.107);
    for(let u=left+.25;u<=right-.20;u+=.96){
      beam(textureGroup,metalRoof,v(u,roofY+1.9,39.96),v(u,roofY+1.9,54.86),.076,.092);
    }
    for(let z=40.2;z<55;z+=2.02) box(textureGroup,edge,w-.36,.093,.077,mid,roofY+1.91,z);
    for(const z of [38.57,56.73]) box(amenities,roofStone,w,.29,1.68,mid,roofY+1.75,z);
  }
  const elevator=group("roof_garden_lift_from_art_park",roofDetails);
  box(elevator,concrete,3.43,3.72,4.15,-46.35,roofY+1.87,27.95);
  box(elevator,roofStone,3.66,.22,4.28,-46.35,roofY+3.75,27.92);
  plane(elevator,shadowGlass,1.68,2.44,-46.35,roofY+1.29,30.05);
  box(elevator,brushed,.049,2.44,.103,-46.35,roofY+1.29,30.101);
  box(elevator,metalRoof,2.11,.186,.245,-46.35,roofY+2.66,30.15);
  floorBlock(elevator,deckMat,-49.25,-43.38,29.96,32.18,roofY+.01,.09);

  // The terrace opening is cut through the roof slab and lined. The visible stair descends below the parapet.
  const roofAccess=group("south_roof_open_escalator_landing",roofDetails);
  const ra=roofStair;
  for(const z of [ra.z0,ra.z1]){
    box(roofAccess,concrete,ra.x1-ra.x0+.32,5.7,.23,(ra.x0+ra.x1)/2,roofY-2.57,z);
    box(roofAccess,metalRoof,ra.x1-ra.x0,.093,.117,(ra.x0+ra.x1)/2,roofY+.98,z);
    for(let x=ra.x0+.22;x<ra.x1;x+=.77) box(roofAccess,edge,.043,.92,.052,x,roofY+.54,z);
  }
  for(const [x,top] of [[ra.x0,roofY-.11],[ra.x1,roofY-.18]])
    box(roofAccess,concrete,.23,4.74,ra.z1-ra.z0,x,top-2.37,(ra.z0+ra.z1)/2);
  floorBlock(roofAccess,recess,ra.x0,ra.x1,ra.z0,ra.z1,roofY-4.76,.2);
  for(let i=0;i<19;i++){
    const z=ra.z0+.44, x=ra.x0+.2+i*(ra.x1-ra.x0-.45)/19;
    const y=roofY-3.7+i*.20;
    floorBlock(roofAccess,brushed,x,x+.45,z,z+4.19,y,.235);
  }
  for(const z of [ra.z0+.32,ra.z1-.33]){
    beam(roofAccess,steel,v(ra.x0+.18,roofY-2.69,z),v(ra.x1-.14,roofY+.92,z),.083,.085,true);
  }

  // Open timber pergola. Its crossed beams leave daylight visible between the members.
  const pergola=group("harbour_view_pergola",roofDetails);
  const pergolaX=26.45,pergolaZ=46.15;
  floorBlock(pergola,deckMat,19.65,33.25,38.1,54.22,roofY+.025,.1);
  for(const x of [-5.33,0,5.33]) for(const z of [-7.05,0,7.05]){
    if(x===0&&z===0) continue;
    box(pergola,raisedTimber,.285,3.20,.295,pergolaX+x,roofY+1.61,pergolaZ+z);
  }
  for(const z of [-7.05,0,7.05]) box(pergola,timberTrim,12.32,.309,.292,pergolaX,roofY+3.19,pergolaZ+z);
  for(let x=-5.92;x<=5.93;x+=.61) box(pergola,raisedTimber,.129,.203,15.09,pergolaX+x,roofY+3.425,pergolaZ);
  for(let z=-7.27;z<=7.28;z+=.735) box(pergola,raisedTimber,12.27,.118,.110,pergolaX,roofY+3.53,pergolaZ+z);
  for(const [x,z,length] of [[-34,62.37,7.1],[-5.25,61.77,4.55],[37.18,60.82,5.05],[-44.75,-42.07,4.58],[-18.17,-30.59,4.54]]){
    box(roofDetails,concrete,length,.35,.48,x,roofY+.185,z);
    box(roofDetails,timberTrim,length+.07,.073,.57,x,roofY+.392,z);
  }
  const terraceRails=group("roof_edge_parapets_and_railing",landscape);
  for(const [i,angle] of faceAngles.entries()){
    const length=i%2===0?116.17:132.05,distance=i%2===0?66.13:58.02;
    const f=side(terraceRails,"roof_edge",angle,distance);
    box(f,roofStone,length,.17,.5,0,roofY+.063,.002);
    for(const y of [.19,.68,1.22]) box(f,edge,length,.062,.094,0,roofY+y,0);
    for(let x=-length/2+.13;x<length/2;x+=1.21){
      box(f,edge,.044,1.17,.054,x,roofY+.612,0);
    }
  }
