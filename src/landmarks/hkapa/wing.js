// The three-cornered teaching wing on Gloucester Road and the garden: two long window walls with struts, a solid pier at each
// corner, a white steel frame from pier to pier, and behind it the atrium over the drive.
(()=>{
  const S=window.HKAPA=window.HKAPA||{};
  S.driveDoors=[[34,35.1,.2,2.3,"d"],[36,37.1,.2,2.3,"t"],[37.3,39.7,1,2.3,"t"],[41.5,42.6,.2,2.3,"t"],[42.8,47.1,1,2.3,"t"]];
  S.wing=K=>{
    const{G,G:{wing:g,atrium:t},m,wall,sheet,bar,quad,block,far}=K,C=m.concrete,W=(a,b,y0,y1,o)=>wall(g,C,a,b,y0,y1,o);
    // West, from the north pier to the south-west pier.
    W([-19.9,-28.9],[-19.9,-16.2],0,36.2);W([-19.9,-16.2],[-19.8,-12],0,33.5);W([-19.8,-12],[-19.8,29.7],0,28.7);W([-19.8,29.7],[-19.8,32.7],0,24.7);W([-19.8,32.7],[-19.8,45],0,35.6);
    // The notch beside the pier: entrance court, full height, under the frame.
    W([-19.8,45],[-8.6,33.8],0,35.6);W([-8.6,33.8],[-2.2,40.2],0,28.7);W([-2.2,40.2],[-6.9,45],0,28.7);
    W([-6.9,45],[40.3,45],0,28.7);W([40.3,45],[40.3,42.4],0,28.7);W([40.3,42.4],[43,45],0,28.7);
    W([43,45],[54,44.9],0,34);wall(g,m.under,[54,44.9],[31.4,22.4],0,4.9);W([54,44.9],[31.4,22.4],4.9,34);W([-3.4,-12.6],[-19.9,-28.9],0,36.2);
    // Terraces behind the parapet, and the set-back top floor.
    const south=[[-7.2,35.3],[-2.2,40.2],[-6.9,45],[40.3,45],[40.3,42.4],[33.7,35.8],[33.6,39.7],[5.9,39.6],[5.9,41.5],[2.5,41.7],[-4.8,34.3]],west=[[-19.8,-12],[-19.8,29.7],[-16.8,29.7],[-13.7,26.6],[-17.6,22.7],[-17.7,-12]];
    sheet(g,m.grey,south,27.7);sheet(g,m.grey,west,27.7);
    bar(g,C,[-6.9,28.2,44.84],[40.3,28.2,44.84],.3,1);bar(g,C,[-19.64,28.2,-12],[-19.64,28.2,29.7],.3,1);bar(g,C,[-2.35,28.2,40.2],[-7,28.2,44.85],.3,1);
    for(const[a,b]of[[[-17.7,-12],[-17.6,22.7]],[[-17.6,22.7],[-13.7,26.6]],[[-4.8,34.3],[2.5,41.7]],[[2.5,41.7],[5.9,41.5]],[[5.9,41.5],[5.9,39.6]],[[5.9,39.6],[33.6,39.7]],[[33.6,39.7],[33.7,35.8]],[[33.7,35.8],[43,45]],[[-8.8,34],[-4.8,34.3]]])wall(g,m.coat,a,b,27.7,33.5);
    block(g,m.band,[[-18.6,-12],[-18.5,23],[-14.3,27.1],[-6.5,34.9],[-4.8,34.7],[2.3,41.9],[33.8,42],[33.8,35.8],[31.2,33.4],[31.4,22.4],[6.2,22.5],[-3.5,12.8],[-3.4,.3],[-19.9,-16.2],[-19.8,-12]],33.2,33.55,{deck:33.55,roof:m.sheet,under:m.grey});
    // Ends of the west terrace: a step down beside the south pier, the solid flank of the north one.
    sheet(g,m.soil,[[-19.8,29.7],[-19.8,32.7],[-16.8,29.7]],24.7);W([-19.8,29.7],[-16.8,29.7],24.7,28.7);W([-16.8,29.7],[-19.8,32.7],24.7,28.7);W([-19.8,-12],[-17.7,-12],27.7,33.5);
    // Piers: solid walls round sunken roofs full of plant.
    const pier=(poly,y0,y1,deck)=>block(g,C,poly,y0,y1,{deck,roof:m.grey,rim:.28});
    pier([[-19.9,-28.9],[-19.9,-16.2],[-3.4,.3],[-3.4,-12.6]],33.2,36.2,33.4);
    pier([[-19.8,45],[-19.8,32.7],[-6.4,19.3],[-.2,25.4]],27.7,35.6,32.9);pier([[-2.4,15.3],[-6.4,19.3],[-.2,25.4],[3.7,21.5],[3.7,20],[-.9,15.5]],33.2,36.3,36.1);
    pier([[43,45],[54,44.9],[31.4,22.4],[31.2,33.4]],28.7,34,32);
    if(far)for(const[x,z,w,h,d]of[[-7.8,24.9,3.3,2.1,2.2],[-11,28.2,3.3,2.1,2.2],[-15.9,32.3,2.6,2,2.6],[-7,-9,4.6,1.6,1.7],[-12.3,-14.2,4.6,1.6,1.7],[38,32.5,5,1.6,2.4]])K.box(g,m.plant,x,32.9+h/2,z,w,h,d,Math.PI/4);
    // Posters change with the programme: plain colours from afar, drawings of our own close by, at the places of 2022-12 (notch) and 2019-03 (east pier, prow).
    if(far)for(const[i,x0,x1,y0,y1]of[[0,-6.05,2.45,17,28.4],[1,44.75,52.9,22.4,33.8]])quad(g,m.posters[i],[x0,y0,45.07],[x1,y0,45.07],[x1,y1,45.07],[x0,y1,45.07]);
    if(far){const at=(u,y)=>[45.6+.7051*u-.05,y,18.7+.7091*u+.05];quad(G.theatre,m.posters[2],at(38.9,13.7),at(48,13.7),at(48,25.9),at(38.9,25.9));}
    // White frame: one beam along each front, on posts at the bay lines, tied across the notch and the terrace.
    bar(g,m.white,[-19.4,32.55,44.57],[43,32.55,44.57],.85,1.3);bar(g,m.white,[-19.4,32.75,-12],[-19.4,32.75,32.5],.8,1.1);
    for(const x of[-3.2,3.2,8.7,14.3,20.1,25.5,31.3,37])bar(g,m.white,[x,28.7,44.5],[x,31.95,44.5],.34,.34);
    for(const z of[-6.8,-1,4.6,10.4,15.9,22.8,29.6])bar(g,m.white,[-19.4,28.7,z],[-19.4,32.25,z],.3,.3);
    for(const[x,z]of[[-11.55,36.8],[-3.4,35.7],[37.1,39.3]])bar(g,m.white,[x,32.7,z],[x,32.7,44.2],.4,.6);
    // Entrance court in the notch: two low steps, doors at the back, a fascia across.
    sheet(g,m.pave,[[-19.8,45],[-8.6,33.8],[-2.2,40.2],[-6.9,45]],.5);wall(g,m.step,[-19.8,45],[-6.9,45],0,.5,[]);
    block(g,C,[[-15.4,40.6],[-8.6,33.8],[-2.2,40.2],[-6.9,45],[-8.5,44.1]],3.3,4.6,{deck:4.3,roof:m.soil,under:m.slats});

    // --- atrium ---
    const slope=(x,z)=>18.4+(x-z-9.2)*.6/17.3,rise=(x,z)=>18.4+(9.2-(x-z))*8.6/25.5;
    const strip=[[-5.1,-14.3],[46,36.9],[54.9,28.2],[51.3,24.6],[45.4,18.8],[39.5,18.8],[35.9,14.9],[35.8,9.1],[33.7,7],[32.7,7.9],[25,7.9],[10.3,-6.8],[10.2,-14.7],[11.3,-15.8],[3.4,-23]];
    sheet(t,m.strip,strip,slope);sheet(t,m.grey,strip,(x,z)=>slope(x,z)-.12,true);
    sheet(t,m.atrium,[[-3.4,-12.7],[31.4,22.4],[6.2,22.5],[-3.5,12.8]],rise);
    block(t,m.band,[[44.7,35.6],[53.5,26.9],[51.3,24.6],[42.5,33.4]],18.3,20.8,{deck:20.8,roof:m.strip,under:m.grey});
    // Walls of the wing inside the hall, its floor, and the drive below with its slatted ceiling.
    for(const[a,b]of[[[31.4,22.4],[6.2,22.5]],[[6.2,22.5],[-3.5,12.8]],[[-3.5,12.8],[-3.4,-12.6]]])wall(t,m.shade??C,a,b,.2,33.2,[]);
    sheet(t,m.slats,[[-5.1,-14.3],[46,36.9],[50.8,32.3],[57.1,38.6],[65,38.7],[8,-18.4],[3.4,-23]],4.9,true);
    sheet(t,m.grey,[[-5.1,-14.3],[46,36.9],[50.8,32.3],[54.9,28.2],[8,-18.4],[3.4,-23]],5.4);
    if(far)sheet(t,m.grey,[[-3.4,-12.6],[31.4,22.4],[6.2,22.5],[-3.5,12.8]],.2);
    // Doors and office windows of the wing on the drive
    // (photograph of 2019-09; which bay they stand in is not certain), and the way through the glass lobby, 10 m wide.
    wall(t,m.under,[31.4,22.4],[-3.4,-12.6],0,4.9,[...S.driveDoors,[59.5,69.1,.2,2.9,"e"],[70.05,77.15,.9,2.55,"e"]].map(([a,b,...o])=>[a-31.84,b-31.84,...o]));
    // Both glass ends: blue space frame behind dark glass.
    const end=(a,b,y0,y1)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),r=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-r[1],r[0]],at=(u,y,d=0)=>[a[0]+r[0]*u-n[0]*d,y,a[1]+r[1]*u-n[1]*d];
      quad(t,m.atrium,at(0,y0),at(L,y0),at(L,y1),at(0,y1));const c=Math.max(1,Math.round(L/2.2)),h=Math.max(1,Math.round((y1-y0)/2.2));
      for(let i=0;i<=c;i++)bar(t,m.space,at(L*i/c,y0,-.06),at(L*i/c,y1,-.06),.12,.12);for(let j=0;j<=h;j++){const y=y0+(j?0:.05)+(y1-y0)*j/h;bar(t,m.space,at(0,y,-.06),at(L,y,-.06),.12,.12);}
      if(!far)for(let i=0;i<c;i++)for(let j=0;j<h;j++){const[p,q]=(i+j)%2?[j,j+1]:[j+1,j];bar(t,m.space,at(L*i/c,y0+(y1-y0)*p/h,-.05),at(L*(i+1)/c,y0+(y1-y0)*q/h,-.05),.09,.09);}};
    end([3.4,-23],[-5.1,-14.3],6.3,18.3);end([46,36.9],[50.8,32.3],6.4,18.3);end([50.8,32.3],[54.9,28.2],14.4,18.3);
    wall(t,C,[3.4,-23],[-5.1,-14.3],4.9,6.3,[]);wall(t,C,[46,36.9],[50.8,32.3],4.9,6.4,[]);
  };
})();
