(() => {
  const T = window.THREE;
  const cube = new T.BoxGeometry(1,1,1);
  const up = new T.Vector3(0,1,0);
  const v = (x,y,z) => new T.Vector3(x,y,z);
  const material = (color, options={}) => new T.MeshStandardMaterial({ color, roughness:.68, ...options });

  function box(group,name,color,width,height,depth,x=0,y=0,z=0) {
    const mesh = new T.Mesh(cube,color);
    mesh.name=name;
    mesh.position.set(x,y,z);
    mesh.scale.set(width,height,depth);
    group.add(mesh);
    return mesh;
  }

  function cylinder(group,name,color,radius1,radius2,height,x,y,z,sides=32) {
    const mesh=new T.Mesh(new T.CylinderGeometry(radius1,radius2,height,sides),color);
    mesh.name=name;
    mesh.position.set(x,y,z);
    group.add(mesh);
    return mesh;
  }

  function beam(group,name,color,thickness,a,b,depth=thickness) {
    const axis=b.clone().sub(a);
    const mid=a.clone().lerp(b,.5);
    const mesh=box(group,name,color,thickness,axis.length(),depth,mid.x,mid.y,mid.z);
    mesh.quaternion.setFromUnitVectors(up,axis.normalize());
    return mesh;
  }

  function surface(group,name,material,rows,cols,sample) {
    const vertices=[], uv=[], indices=[];
    for (let row=0;row<=rows;row++) {
      for (let col=0;col<=cols;col++) {
        const u=col/cols,t=row/rows;
        vertices.push(...sample(u,t));
        uv.push(u,t);
        if(row<rows&&col<cols) {
          const k=row*(cols+1)+col;
          indices.push(k,k+cols+1,k+1,k+1,k+cols+1,k+cols+2);
        }
      }
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
    geometry.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const mesh=new T.Mesh(geometry,material);
    mesh.name=name;
    group.add(mesh);
    return mesh;
  }

  function gridMaterial(palette,columns,rows,thick=.12) {
    const canvas=document.createElement("canvas");
    canvas.width=512; canvas.height=512;
    const ctx=canvas.getContext("2d");
    const dx=512/columns,dy=512/rows;
    for(let row=0;row<rows;row++){
      for(let col=0;col<columns;col++){
        ctx.fillStyle=palette[(row*7+col*5+row*col)%palette.length];
        ctx.fillRect(col*dx,row*dy,Math.ceil(dx),Math.ceil(dy));
      }
    }
    ctx.fillStyle=palette[0];
    for(let row=0;row<rows;row++) ctx.fillRect(0,row*dy,512,Math.max(.6,dy*thick));
    for(let col=0;col<columns;col++) ctx.fillRect(col*dx,0,Math.max(.6,dx*thick*.56),512);
    const map=new T.CanvasTexture(canvas);
    map.colorSpace=T.SRGBColorSpace;
    map.anisotropy=8;
    return material(0xffffff,{ map, roughness:.58, side:T.DoubleSide });
  }

  function buildHsbc() {
    const group=new T.Group();
    const steel=material(0xd5e0e3), darkSteel=material(0x84939a), stone=material(0xa2a7a0);
    const body=gridMaterial(["#6d858f","#9bb4bc","#506e7b","#7899a4","#557077"],14,35,.18);
    const modules=[{x:-23,w:16,h:143},{x:0,w:32,h:175},{x:23,w:16,h:115}];
    box(group,"open_plaza",stone,70,1,62,0,.18);
    for(const {x,w,h} of modules){
      box(group,"suspended_offices",body,w,h-16,48,x,(h+16)/2,0);
      box(group,"roof_frame",darkSteel,w+1,1.7,51,x,h,0);
      for(let y=26;y<h-6;y+=16)
        box(group,"mechanical_band",darkSteel,w+1,1.06,49.1,x,y,0);
    }
    for(const [x,h] of [[-31,150],[-15,178.8],[15,178.8],[31,126]]){
      for(const z of [-25.2,25.2]){
        for(const sign of [-1,1]) box(group,"paired_structural_mast",steel,1.45,h,1.54,x+sign*1.03,h/2,z);
        for(let y=10;y<h-7;y+=8) box(group,"mast_lacing",darkSteel,3.2,.45,1.67,x,y,z);
      }
    }
    for(const span of [[-31,-15,145],[-15,15,178],[15,31,122]]){
      const [a,b,h]=span;
      const x=(a+b)/2;
      for(const y of [33,62,91,120,149]){
        if(y>=h) continue;
        for(const z of [-26.65,26.65]){
          beam(group,"suspension_truss",steel,1.68,v(a,y+7,z),v(x,y,z));
          beam(group,"suspension_truss",steel,1.68,v(x,y,z),v(b,y+7,z));
          beam(group,"tie",darkSteel,.85,v(a,y+7,z),v(b,y+7,z));
        }
      }
    }
    for(const z of [-16,16]){
      const ramp=box(group,"escalator",darkSteel,3.15,1,20,3,5.9,z);
      ramp.rotation.x=z>0?.51:-.51;
    }
    return group;
  }

  function buildConventionCentre() {
    const group=new T.Group();
    const stone=material(0xb0aca0);
    const rim=material(0xc8d4d5,{roughness:.4});
    const glazed=gridMaterial(["#456674","#6c9aad","#567f8c","#78a1ab"],46,10);
    const roof=material(0x9db0b9,{side:T.DoubleSide,roughness:.45});
    const roofShade=material(0x879faa,{side:T.DoubleSide,roughness:.53});
    const flat=material(0xa5b6bf);
    box(group,"harbour_podium",stone,199,5,150,0,2.5,1);
    box(group,"conference_wing",flat,166,16,59,0,13,-32);
    const harbourEdge=(u,r)=>[r*112*Math.cos(u*Math.PI),r*77*Math.sin(u*Math.PI)+3];
    surface(group,"curved_glass_hall",glazed,3,64,(u,t)=>{
      const [x,z]=harbourEdge(u,1);
      return [x,5+27*t,z];
    });
    surface(group,"hall_canopy",roofShade,8,64,(u,t)=>{
      const [x,z]=harbourEdge(u,.001+.999*t);
      return [x,31.92,z];
    });
    box(group,"inland_hall",glazed,196,24,35,0,17,-13);
    for (const t of [.03,.36,.70,.97]){
      for(let i=0;i<36;i++){
        const [x0,z0]=harbourEdge(i/36,1),[x1,z1]=harbourEdge((i+1)/36,1);
        beam(group,"curtain_wall_ring",rim,.31,v(x0,6+26*t,z0),v(x1,6+26*t,z1));
      }
    }
    for(let tier=0;tier<3;tier++){
      const width=[122,105,84][tier], depth=[105,67,32][tier], offset=[-27,-8,15][tier];
      const profile=(u,t)=>{
        const span=2*u-1, arch=Math.sqrt(Math.max(0,1-span*span));
        const x=width*span*(.62+.38*Math.sin(t*Math.PI/2));
        const z=offset+depth*t*(.2+.8*arch);
        const y=30+tier*3+(9.2+tier*1.4)*arch*(.35+.65*Math.sin(Math.PI*t)) - 3.9*t + 4.8*span*span*t;
        return [x,y,z];
      };
      surface(group,"swept_aluminium_roof",tier===1?roofShade:roof,26,42,profile);
      for(let s=0;s<=12;s++){
        const u=s/12;
        for(let j=0;j<14;j++){
          const p=profile(u,j/14),q=profile(u,(j+1)/14);
          p[1]+=.11;q[1]+=.11;
          beam(group,"roof_seam",rim,.20,v(...p),v(...q));
        }
      }
      for(let i=0;i<46;i++){
        const p=profile(i/46,1),q=profile((i+1)/46,1);
        beam(group,"roof_leading_edge",rim,.76,v(...p),v(...q));
      }
    }
    group.scale.set(.73,1,1.65);
    return group;
  }

  function buildClock() {
    const group=new T.Group();
    const brick=gridMaterial(["#82483e","#aa5b4d","#b56354","#9b5345"],12,46,.10);
    const granite=material(0xcfc4b1), cream=material(0xe9ded1), copper=material(0x3e6d6b);
    const clockWhite=material(0xf7efe0), black=material(0x2a3030), pane=material(0x343739);
    box(group,"granite_base",granite,8.5,1.2,8.5,0,.6);
    box(group,"granite_plinth",granite,7.55,3.4,7.55,0,2.9);
    box(group,"brick_shaft",brick,7.04,30.5,7.2,0,19);
    for(const [e,y,h] of [[7.45,6.1,.55],[7.32,23.1,.41],[7.55,30.8,.52],[8.05,34.15,.63],[7.6,34.9,.46]])
      box(group,"projecting_cornice",granite,e,h,e,0,y);
    for(const angle of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
      const side=new T.Group();
      side.rotation.y=angle;
      group.add(side);
      for(const x of [-3.08,3.08]) box(side,"pilaster",granite,.34,20,.16,x,16.4,3.62);
      box(side,"vent_recess",pane,.55,3.35,.07,0,19.3,3.64);
      box(side,"belvedere_window",pane,.72,2.25,.07,0,11.6,3.65);
      const dial=cylinder(side,"clock_face",clockWhite,1.62,1.62,.15,0,28.65,3.686);
      dial.rotation.x=Math.PI/2;
      const border=cylinder(side,"dial_rim",granite,1.79,1.79,.12,0,28.65,3.63);
      border.rotation.x=Math.PI/2;
      for(let i=0;i<12;i++){
        const p=i*Math.PI/6;
        const mark=box(side,"hour_tick",black,.067,.26,.019,1.37*Math.sin(p),28.65+1.37*Math.cos(p),3.771);
        mark.rotation.z=-p;
      }
      beam(side,"minute_hand",black,.075,v(0,28.65,3.79),v(1.06,29.27,3.79),.04);
      beam(side,"hour_hand",black,.10,v(0,28.65,3.81),v(-.70,29.15,3.81),.05);
    }
    const octagonal=cylinder(group,"octagonal_belfry",brick,2.86,2.98,5.45,0,37.8,0,8);
    octagonal.rotation.y=Math.PI/8;
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      const col=cylinder(group,"belfry_pilaster",cream,.19,.22,4.9,Math.cos(a)*2.71,37.9,Math.sin(a)*2.71,12);
      col.rotation.y=a;
      const opening=box(group,"belfry_opening",pane,.63,2.65,.10,Math.cos(a+.393)*2.749,37.95,Math.sin(a+.393)*2.749);
      opening.rotation.y=Math.PI/2-a-.393;
    }
    const dome= new T.Mesh(new T.SphereGeometry(2.85,48,20,0,Math.PI*2,0,Math.PI/2),copper);
    dome.name="domed_belfry";
    dome.position.y=40.45;
    dome.scale.y=1.14;
    group.add(dome);
    cylinder(group,"finial",granite,.27,.43,.32,0,43.85,0,16);
    cylinder(group,"lightning_rod",black,.033,.061,7,0,47.5,0,12);
    return group;
  }

  function buildMPlus() {
    const group=new T.Group();
    const green=material(0x294139), edge=material(0x4f675b);
    const glass=gridMaterial(["#263a36","#344c48","#55716b","#476660"],31,7);
    const ceramic=gridMaterial(["#283930","#344b3e","#395446","#3b5144","#32493e"],48,28,.25);
    const base=gridMaterial(["#54605a","#6a776b","#637167","#768379"],30,9,.10);
    const roof=material(0x777e6f);
    box(group,"public_platform",roof,143,1.5,117,0,.75);
    box(group,"recessed_public_level",glass,101,9,72,0,5.7,0);
    box(group,"cantilevered_podium",base,143,20,111,0,20,0);
    box(group,"podium_roof",roof,143,1.0,111,0,30.5,0);
    box(group,"main_tower",ceramic,110,63,19,0,62.5,18.5);
    box(group,"tower_edge_west",green,.68,63,19.5,-55,62.5,18.5);
    box(group,"tower_edge_east",green,.68,63,19.5,55,62.5,18.5);
    box(group,"roof_coping",edge,110,1.35,19,0,93.325,18.5);
    const screen=gridMaterial(["#284038","#48695d","#517461","#3c5d50","#557663"],46,33,.16);
    box(group,"harbour_media_facade",screen,108,61,.47,0,62.35,28.20);
    for(const x of [-51,-34,34,51]){
      for(const z of [-31,31]) box(group,"colonnade",edge,2.3,8.7,2.25,x,5.35,z);
    }
    return group;
  }

  const builders = {boc:window.buildBankOfChina,hsbc:buildHsbc,hkcec:buildConventionCentre,clock:buildClock,mplus:buildMPlus};
  window.buildHongKongLandmark = id => {
    const result = builders[id]();
    result.name=id;
    return result;
  };
})();
