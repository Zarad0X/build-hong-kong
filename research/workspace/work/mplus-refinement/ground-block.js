  const podiumFloorY=6.78;
  const groundTimber=mat(0xafa48e,{map:repeat(boardPaving,8,8)});
  const timberTrim=mat(0xa18461);
  const shadowGlass=mat(0x354647,{roughness:.29,metalness:.11});
  const brushed=mat(0x898e86,{roughness:.47,metalness:.38});
  const offWhite=mat(0xb9bab0);
  const terrazzo=mat(0x88857a);
  const groundHalls=group("ground_floor_approaches",base);
  const westEntry=side(groundHalls,"art_park_entrance_and_main_hall",-Math.PI/2,38.7);
  const northEntry=side(groundHalls,"artist_square_entrance",Math.PI,42.65);
  const eastEntry=side(groundHalls,"east_entrance_and_cinema",Math.PI/2,40.1);
  const horizon=group("horizon_terrace_and_waterfront_entrance",base);
  const ceilingY=canopyY-.16;
  const roomH=ceilingY-podiumFloorY;
  function floorBlock(p,m,x0,x1,z0,z1,y,thickness){
    box(p,m,x1-x0,thickness,z1-z0,(x0+x1)/2,y-thickness/2,(z0+z1)/2);
  }
  function wallRun(p,m,a,b,y0,y1,depth){
    const mid=a.map((x,i)=>(x+b[i])/2);
    const angle=Math.atan2(a[1]-b[1],b[0]-a[0]);
    const spin=new T.Quaternion().setFromAxisAngle(up,angle);
    object(p,unitBox,m,v(mid[0],(y0+y1)/2,mid[1]),[Math.hypot(b[0]-a[0],b[1]-a[1]),y1-y0,depth],spin);
  }
  function crossWall(p,x0,x1,z,y0=podiumFloorY,y1=ceilingY,material=concrete){
    wallRun(p,material,[x0,z],[x1,z],y0,y1,.62);
  }
  function sideWall(p,x,z0,z1,y0=podiumFloorY,y1=ceilingY,material=concrete){
    wallRun(p,material,[x,z0],[x,z1],y0,y1,.64);
  }
  function glassFront(p,x0,x1,z,y0,y1,{door,spacing=1.68}={}){
    const sill=y0+.105, lintel=y1-.13;
    const doorStop=door??[];
    const stops=[x0,...doorStop,x1];
    for(let i=0;i<stops.length-1;i++){
      const start=stops[i],end=stops[i+1],leaves=door&&i===1;
      const count=leaves?4:Math.ceil((end-start)/spacing);
      for(let j=0;j<count;j++){
        const a=start+(end-start)*j/count,b=start+(end-start)*(j+1)/count;
        if(leaves){
          const top=sill+3.12;
          plane(p,lobbyGlass,b-a-.094,top-sill,(a+b)/2,(top+sill)/2,z+.14);
          box(p,recess,b-a-.045,.085,.09,(a+b)/2,top,z+.155);
          box(p,recess,.052,top-sill,.09,b-.032,(sill+top)/2,z+.16);
          cylinder(p,brushed,.035,.54,b-.24,sill+1.19,z+.24);
          plane(p,lobbyGlass,b-a-.05,lintel-top,(a+b)/2,(lintel+top)/2,z);
        }else{
          plane(p,lobbyGlass,b-a-.055,lintel-sill,(a+b)/2,(sill+lintel)/2,z);
          box(p,edge,b-a,.043,.07,(a+b)/2,sill+(lintel-sill)*.448,z+.034);
        }
        box(p,recess,.066,lintel-sill,.11,a,(sill+lintel)/2,z+.018);
      }
    }
    box(p,recess,.066,lintel-sill,.116,x1,(sill+lintel)/2,z+.019);
    for(const y of [sill,lintel]) box(p,edge,x1-x0,.116,.168,(x0+x1)/2,y,z+.045);
  }
  function lightStrips(p,x0,x1,z0,z1,y){
    const start=Math.ceil(x0/.95)*.95;
    for(let a=start;a<x1;a+=.95){
      box(p,recess,.162,.075,z1-z0,a,y,(z0+z1)/2);
      box(p,lampWhite,.062,.025,z1-z0-.12,a,y-.044,(z0+z1)/2);
    }
  }
  function suspendedLights(p,positions,y){
    for(const [x,z,bottom,scale] of positions){
      for(let k=0;k<3;k++){
        const a=k/3*Math.PI*2;
        beam(p,warmerSteel,v(x+scale*.94*Math.sin(a),y,z+scale*.94*Math.cos(a)),
          v(x,bottom+.11,z),.027,.027,true);
      }
      object(p,lampDome,warmerSteel,v(x,bottom,z),[scale,scale*.76,scale]);
      cylinder(p,lampWhite,scale*.707,.061,x,bottom-.026,z);
    }
  }
  // Open the west forecourt and the two lower-level harbour approaches in the base.
  floorBlock(base,concrete,-46.5,46.5,-51,37.5,podiumFloorY-.29,6.45);
  floorBlock(base,concrete,-46.5,-15,37.5,52.5,podiumFloorY-.29,6.45);
  floorBlock(base,concrete,8,46.5,37.5,52.5,podiumFloorY-.29,6.45);
  floorBlock(base,promenadeFloor,-57.2,57.2,-63.3,43.2,podiumFloorY,.26);
  floorBlock(base,promenadeFloor,-57.2,-16.3,43.2,64.65,podiumFloorY,.26);
  floorBlock(base,promenadeFloor,9.7,57.2,43.2,64.65,podiumFloorY,.26);

  // G/F: the Art Park doors sit between two projecting concrete volumes.
  crossWall(westEntry,-61.5,1.8,13.1);
  crossWall(westEntry,16.8,38.1,11.4);
  crossWall(westEntry,38.1,58.7,7.45);
  sideWall(westEntry,1.8,-9.7,13.1);
  sideWall(westEntry,16.8,-7.0,11.4);
  sideWall(westEntry,38.1,7.45,11.4);
  glassFront(westEntry,1.8,16.8,-.15,podiumFloorY,14.6,{door:[4.3,13.7]});
  glassFront(westEntry,-7.6,1.5,12.7,podiumFloorY,11.84);
  label(westEntry,-1.9,9.84,13.48,4.74,1.84,"M+");
  // The recessed lintel and return cheeks remain visible through the portico.
  box(westEntry,warmerConcrete,15.76,1.47,13.88,9.28,15.34,6.58);
  lightStrips(westEntry,2.13,16.51,-.15,11.75,14.53);
  lightStrips(westEntry,4.3,15.9,-8.8,-.18,14.65);
  floorBlock(westEntry,terrazzo,1.52,20.2,-11.8,.14,podiumFloorY+.018,.061);
  sideWall(westEntry,18.3,-11.8,-3.5,podiumFloorY,13.98,warmerConcrete);
  crossWall(westEntry,3.0,10.8,-11.8,podiumFloorY,13.98,warmerConcrete);
  box(westEntry,concrete,4.15,1.17,1.67,14.11,7.405,-7.8);
  box(westEntry,offWhite,4.31,.106,1.78,14.11,7.999,-7.8);
  box(westEntry,brushed,.105,1.33,.105,2.28,7.435,10.7);
  const parkPortico=group("art_park_concrete_piers",westEntry);
  for(const [x,z,w,d] of [[-16,18.1,2.72,1.8],[19.4,16.1,2.65,1.72],[41.65,13.55,2.03,1.85]]){
    box(parkPortico,concrete,w,roomH,d,x,podiumFloorY+roomH/2,z);
  }
  suspendedLights(westEntry,[[5.1,8.4,10.1,.84],[9.8,9.7,10.3,.76],[13.8,8.7,9.95,.75],
    [18.75,9.4,10.22,.64],[9.06,4.24,10.27,.58],[13.75,4.4,10.02,.66]],ceilingY);

  // The north and east doors flank the main hall and have their own setbacks.
  crossWall(northEntry,-54.9,-14.8,8.25);
  crossWall(northEntry,14.8,55,13.15);
  sideWall(northEntry,-14.8,-2.6,8.25);
  sideWall(northEntry,14.8,-2.6,13.15);
  glassFront(northEntry,-14.7,14.7,-2.6,podiumFloorY,15.31,{door:[-8.45,3.7],spacing:2.01});
  box(northEntry,concrete,29.8,.64,12.6,0,15.73,3.46);
  for(const u of [-17.5,17.9]) box(northEntry,concrete,2.4,roomH,1.92,u,podiumFloorY+roomH/2,17.28);
  label(northEntry,19.2,9.6,13.52,4.4,1.69,"M+");
  lightStrips(northEntry,-14.5,14.66,-.5,7.7,15.365);
  suspendedLights(northEntry,[[-11.9,13.29,10.33,.92],[-5.26,14.88,9.95,1.03],
    [2.26,12.2,10.51,.84],[7.7,15.5,10.21,.92],[12.65,11.82,10.1,.82],
    [-8.6,8.84,10.59,.73],[-1.8,7.9,10.34,.83],[4.85,9.77,10.52,.63],
    [10.25,7.8,9.99,.71]],ceilingY);
  crossWall(eastEntry,-59.5,-33.3,9.7);
  crossWall(eastEntry,-18.1,-13,11.2);
  crossWall(eastEntry,17.1,26.5,12.6);
  crossWall(eastEntry,48.0,62.2,9.6);
  glassFront(eastEntry,-33.3,-18.1,4.35,podiumFloorY,14.8,{door:[-30.91,-21.25]});
  glassFront(eastEntry,-13,17.1,-3.6,podiumFloorY,14.1,{door:[-4.8,7.3]});
  glassFront(eastEntry,26.5,48,7.9,podiumFloorY,14.9);
  for(const [u,depth] of [[-33.3,5.35],[-18.1,6.85],[-13,14.8],[17.1,16.2],[26.5,4.70],[48,1.7]]){
    sideWall(eastEntry,u,4.35-depth,4.35+depth*.45);
  }
  for(const u of [-45.55,-18,23.28,52.4]) box(eastEntry,concrete,2.13,roomH,1.28,u,podiumFloorY+roomH/2,15.25);
  lightStrips(eastEntry,-12.62,16.83,-3.6,4.22,14.24);

  // South: a timber terrace cuts into the centre of the podium above the B1 entrance.
  const south=side(groundHalls,"harbour_level_recesses",0,44.9);
  crossWall(south,-49,-17.6,7.62);
  crossWall(south,12.7,55.8,9.1);
  sideWall(south,-17.6,-6.2,11.55);
  sideWall(south,12.7,-6.2,13.15);
  glassFront(south,-14.2,9.8,-6.2,podiumFloorY,15.3,{door:[-7.6,3.36]});
  floorBlock(horizon,groundTimber,-16.3,9.7,43.2,49.7,6.69,.36);
  const terraceTiers=group("horizon_terrace_timber_seating_and_steps",horizon);
  for(let i=0;i<6;i++){
    const z=49.7+2.25*i,y=6.67-.46*(i+1);
    floorBlock(terraceTiers,concrete,-16.3,9.7,z,z+2.25,y,.56);
    floorBlock(terraceTiers,groundTimber,-16.19,9.59,z+.06,z+2.20,y+.086,.085);
    if(i%2===1) floorBlock(terraceTiers,timberTrim,-14.9,-3.03,z-.23,z+.45,y+.255,.17);
    for(let j=0;j<3;j++){
      const d=z+.75*j;
      floorBlock(terraceTiers,groundTimber,5.59,9.69,d,d+.754,y+.083+.145*(2-j),.235);
    }
  }
  for(const x of [-16.28,9.72]){
    box(horizon,concrete,.75,3.18,13.74,x,5.26,55.75);
    beam(horizon,edge,v(x,7.49,49.55),v(x,4.80,63.29),.049,.055,true);
    for(let i=0;i<9;i++){
      const zz=49.62+i*1.70;
      cylinder(horizon,steel,.027,1.02,x,7.86-i*.338,zz);
    }
  }
  for(const [x,z,w,d] of [[-44.1,57.9,2.5,3.15],[-18.1,55.25,2.46,2.1],[13.4,56.0,2.25,1.91],[43.7,60.2,2.57,2.55]]){
    box(horizon,concrete,w,roomH,d,x,podiumFloorY+roomH/2,z);
  }
  floorBlock(horizon,promenadeFloor,-39.2,34.7,50.4,70.4,.695,.27);
  crossWall(horizon,-46.3,-14.95,51.35,.64,6.43,concrete);
  crossWall(horizon,12.76,46.85,51.35,.64,6.43,concrete);
  glassFront(horizon,-14.95,12.76,48.05,.65,6.34,{door:[-8.39,2.45],spacing:1.94});
  crossWall(horizon,-12.8,10.8,36.95,.66,6.4,shadowGlass);
  lightStrips(horizon,-13.5,10.8,47.74,53.05,6.41);
  suspendedLights(horizon,[[-10.6,55.72,3.71,.61],[-3.89,54.30,3.62,.58],[2.24,54.25,3.46,.54],[9.1,55.52,3.74,.58]],6.37);

  // Public access next to the Learning Hub. Model the visible approach flights and rail profiles.
  function accessEscalator(p,x,z0,z1,y0,y1){
    const run=z1-z0,w=2.03,steps=Math.ceil(Math.abs(run)/.43);
    for(let i=0;i<steps;i++){
      const a=i/steps,b=(i+1)/steps,za=z0+run*a,zb=z0+run*b;
      const y=y0+(y1-y0)*a;
      floorBlock(p,brushed,x-w/2,x+w/2,Math.min(za,zb),Math.max(za,zb)+.004,y,.164);
      box(p,recess,w-.105,.02,.038,x,y+.01,za);
    }
    for(const s of [-1,1]){
      const xx=x+s*(w/2+.074);
      beam(p,brushed,v(xx,y0-.53,z0),v(xx,y1-.53,z1),.21,1.06);
      beam(p,edge,v(xx,y0+1.01,z0-.05),v(xx,y1+1.01,z1),.086,.104,true);
      for(let i=0;i<=7;i++){
        const t=i/7,z=z0+run*t,y=y0+(y1-y0)*t;
        cylinder(p,brushed,.021,1.02,xx,y+.51,z);
      }
    }
  }
  const escalators=group("art_park_public_escalator_approaches",base);
  for(const [x,z] of [[-53.3,64.8],[-20.3,61.7]]){
    for(const off of [-1.14,1.14]) accessEscalator(escalators,x+off,z,z-16.85,6.79,14.32);
    box(escalators,concrete,5.86,.49,2.66,x,14.03,z-17.88);
    for(const side of [-1,1]) box(escalators,concrete,.4,roomH,2.7,x+side*2.9,podiumFloorY+roomH/2,z-17.85);
  }
