/* Mandarin Oriental, Hong Kong. Metres, with +z facing Chater Road.
 * Survey footprint: OSM 42293822 and 107324775. Form and entrances: hotel photography,
 * Leigh & Orange project archive and current street photographs. */
(() => {
  const T=window.THREE;
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const TAU=Math.PI*2;
  const wave=(x,y)=>Math.sin(x*39.73+y*11.97)*43758.5453%1;
  window.buildMandarinOriental=()=>{
    const root=new T.Group();
    const group=(name,parent=root)=>{
      const g=new T.Group();g.name=name;parent.add(g);return g;
    };
    const tower=group("guestroom_tower");
    const crown=group("upper_restaurant_and_roof");
    const podium=group("stone_podium");
    const main=group("connaught_road_entrance");
    const chater=group("chater_road_entrance");
    const crossing=group("princes_building_footbridge");
    const streets=group("mandarin_streets");
    const streetProps=group("mandarin_street_fittings");
    const studio=group("mandarin_studio_roads");
    studio.visible=false;

    const boxGeometry=new T.BoxGeometry(1,1,1);
    const cylGeometry=new T.CylinderGeometry(1,1,1,10);
    const sphereGeometry=new T.IcosahedronGeometry(1,1);
    const planeGeometry=new T.PlaneGeometry(1,1);
    const dummy=new T.Object3D();
    const matrices=new Map();
    const texture=(w,h,paint)=>{
      const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
      paint(canvas.getContext("2d"),w,h);
      const map=new T.CanvasTexture(canvas);
      map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;return map;
    };
    const standard=(color,roughness=.74,metalness=0,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});
    function stone(colors,mortar,flecks){
      return texture(256,256,(ctx,w,h)=>{
        ctx.fillStyle=mortar;ctx.fillRect(0,0,w,h);
        for(let row=0;row<4;row++) for(let col=-1;col<4;col++){
          const x=col*86+(row%2)*43,y=row*64;
          ctx.fillStyle=colors[((col+2)*13+row*7)%colors.length];ctx.fillRect(x+1,y+1,85,63);
          for(let i=0;i<190;i++){
            ctx.fillStyle=flecks[(col+i+2)%flecks.length];
            ctx.fillRect(x+Math.abs(wave(i,5+row*9+col))*85,y+Math.abs(wave(i,38+row*3-col))*63,1.2,1.1);
          }
        }
      });
    }
    const limestone=stone(["#b4aa9a","#bcb2a3","#b7ae9e","#c1b7a7","#afa598"],"#8c8277",["#fcf5e222","#3a312c24","#b1a49136"]);
    const blackStone=stone(["#242a2a","#272c2a","#2c302e","#212627"],"#141819",["#ffffff19","#05070928","#a69a892f"]);
    const pavement=stone(["#939292","#878987","#8e8a83","#9a9892","#838682"],"#626461",["#ffffff34","#37363328"]);
    function glassPattern(dusk){
      return texture(128,128,(ctx,w,h)=>{
        const sky=ctx.createLinearGradient(0,0,0,h);
        sky.addColorStop(0,dusk?"#597482":"#91a3ab");
        sky.addColorStop(.38,dusk?"#526a72":"#718e9c");
        sky.addColorStop(1,dusk?"#2d454c":"#425e70");
        ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
        ctx.fillStyle=dusk?"#07272c32":"#e5f9fa22";
        ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(w*.75,0);ctx.lineTo(w*.24,h);ctx.lineTo(0,h);ctx.fill();
        ctx.fillStyle="#20374124";ctx.fillRect(w*.79,0,w*.21,h);
      });
    }
    const blue=glassPattern(false),teal=glassPattern(true);
    const m={
      stone:standard(0xffffff,.83,0,{map:limestone}), beam:standard(0xbebaad,.68,.05),
      corner:standard(0xe3ded0,.65,.03), darkJoint:standard(0x807b70), recessed:standard(0x484c48),
      glass:[standard(0xa9aab4,.31,.15,{map:blue}),standard(0x92a6b5,.32,.12,{map:blue}),
        standard(0x9eabab,.30,.16,{map:teal}),standard(0x788f9b,.36,.18,{map:blue}),
        standard(0x638080,.31,.15,{map:blue}),standard(0x77867c,.42,.10,{map:teal})],
      blind:standard(0xbbb29d,.72), metal:standard(0x656765,.49,.30), seam:standard(0x6d695e,.55,.14),
      champagne:standard(0xa8a293,.45,.26), panel:standard(0x505854,.66,.12), panelLight:standard(0x777975,.72),
      stoneCap:standard(0xc4bcaa,.75), grayRoof:standard(0x424745,.95), rubber:standard(0x272b2a,.98),
      grayLintel:standard(0x81837a,.53,.10), zinc:standard(0xb2b6b1,.48,.24), zincDark:standard(0x767e78,.58,.24),
      graphite:standard(0xffffff,.32,.10,{map:blackStone}), bronze:standard(0x79613e,.49,.48),
      brass:standard(0xc6a36a,.37,.54), gold:standard(0xe3ba74,.45,.37),
      shopGlass:standard(0x436063,.29,.11,{map:teal}), doorGlass:standard(0x89978f,.23,.11,{map:blue}),
      lobbyGlass:standard(0x949893,.28,.08,{map:blue,transparent:true,opacity:.48,depthWrite:false}),
      floor:standard(0xb8ad98,.58), stair:standard(0xdedacf,.51,.03), mortar:standard(0x7e796d,.83),
      coffer:standard(0xb3956e,.66,.14), lamp:standard(0xffe4a5,.39,.08,{emissive:0xdeaa54,emissiveIntensity:.30}),
      darkRoom:standard(0x382f24,.87), carpet:standard(0x312d2d,.98), redPot:standard(0x822f2a,.57,.12),
      dirt:standard(0x665945), leaf:standard(0x495b34,.86), branch:standard(0x655945,.85),
      drive:standard(0x62666b,.90), paving:standard(0xffffff,.95,0,{map:pavement}), asphalt:standard(0x373e43,.96),
      yellow:standard(0xc69f51,.84), roadWhite:standard(0xc0bfb2,.84), redCurtain:standard(0x9e322d,.79),
      steel:standard(0x9da5a3,.47,.33)
    };
    function inst(g,mat,geometry,p,size,angle=0,axis){
      if(!matrices.has(g)) matrices.set(g,new Map());
      const palette=matrices.get(g);
      if(!palette.has(mat)) palette.set(mat,new Map());
      const batches=palette.get(mat);
      if(!batches.has(geometry)) batches.set(geometry,[]);
      dummy.position.copy(p);dummy.scale.copy(size);
      if(axis) dummy.quaternion.setFromUnitVectors(V(0,1,0),axis);
      else dummy.rotation.set(0,angle,0);
      dummy.updateMatrix();batches.get(geometry).push(dummy.matrix.clone());
    }
    const block=(g,mat,x,y,z,w,h,d,angle=0)=>inst(g,mat,boxGeometry,V(x,y,z),V(w,h,d),angle);
    function post(g,mat,a,b,r){
      const axis=b.clone().sub(a);
      inst(g,mat,cylGeometry,a.clone().lerp(b,.5),V(r,axis.length(),r),0,axis.normalize());
    }
    const side=(axis,sign,along,depth)=>{
      const n=axis==="z"?V(0,0,sign):V(sign,0,0);
      return {n,u:V(n.z,0,-n.x),angle:Math.atan2(n.x,n.z),center:V(n.x*depth,0,n.z*depth),width:along};
    };
    const at=(face,u,y,offset)=>face.center.clone().addScaledVector(face.u,u).addScaledVector(face.n,offset).setY(y);
    const panel=(g,mat,face,u,y,offset,w,h,d)=>inst(g,mat,boxGeometry,at(face,u,y,offset),V(w,h,d),face.angle);
    function sheet(g,mat,face,u,y,offset,w,h){
      const mesh=new T.Mesh(planeGeometry,mat);
      mesh.position.copy(at(face,u,y,offset));mesh.scale.set(w,h,1);mesh.rotation.y=face.angle;g.add(mesh);
    }
    function fan(ctx,x,y,r,color){
      const first=-Math.PI*.92,last=-Math.PI*.08;
      for(let i=0;i<17;i++){
        const a=first+(last-first)*i/17,b=first+(last-first)*(i+1)/17;
        ctx.beginPath();
        ctx.moveTo(x+Math.cos(a+.007)*r*.14,y+Math.sin(a+.007)*r*.14);
        ctx.lineTo(x+Math.cos(a+.013)*r,y+Math.sin(a+.013)*r);
        ctx.arc(x,y,r,a+.013,b-.013);
        ctx.lineTo(x+Math.cos(b-.007)*r*.14,y+Math.sin(b-.007)*r*.14);
        ctx.closePath();ctx.fillStyle=color;ctx.fill();
      }
    }
    const roofName=texture(1024,106,(ctx,w,h)=>{
      fan(ctx,76,92,61,"#e9e5d5");
      ctx.font='61px Georgia, serif';ctx.fillStyle="#101a1c";
      ctx.fillText("MANDARIN ORIENTAL",150,75,w-159);
      ctx.fillStyle="#f1eee1";ctx.fillText("MANDARIN ORIENTAL",148,73,w-159);
    });
    const plaque=texture(384,248,(ctx,w)=>{
      fan(ctx,w/2,136,119,"#dab06a");
      ctx.textAlign="center";ctx.fillStyle="#ecd19b";ctx.font="25px Georgia, serif";
      ctx.fillText("MANDARIN ORIENTAL",w/2,174);
      ctx.font="22px Georgia, serif";ctx.fillText("HONG KONG",w/2,204);
    });
    const roofSign=new T.MeshBasicMaterial({map:roofName,transparent:true,depthWrite:false});
    const entrySign=new T.MeshBasicMaterial({map:plaque,transparent:true,depthWrite:false});
    const towerFaces=[side("z",-1,42.9,22.46),side("z",1,42.9,22.45),side("x",1,44.6,21.72),side("x",-1,44.6,21.72)];
    block(tower,m.recessed,0,42.5,.1,42.58,61.2,44.5);
    for(const [index,face] of towerFaces.entries()){
      const paneWidth=(face.width-5.8)/8;
      const floorStart=12.15,floorPitch=3.545;
      for(const pos of [-(face.width/2-1.19),face.width/2-1.19]){
        panel(tower,m.corner,face,pos,42.28,.03,2.38,60.52,.48);
        for(let j=0;j<34;j++) panel(tower,m.darkJoint,face,pos,12.45+j*1.78,.274,2.29,.017,.012);
        panel(tower,m.stoneCap,face,pos*.935,42.3,.315,.175,60.55,.165);
      }
      for(let j=0;j<17;j++){
        const floor=floorStart+floorPitch*j;
        panel(tower,m.beam,face,0,floor+.48,.185,face.width-4.66,.91,.56);
        panel(tower,m.stoneCap,face,0,floor+.94,.467,face.width-4.48,.10,.08);
        panel(tower,m.zincDark,face,0,floor+3.37,.16,face.width-4.92,.075,.11);
        for(let i=0;i<8;i++){
          const u=(i-3.5)*paneWidth;
          panel(tower,m.champagne,face,u-paneWidth*.5,floor+2.03,.235,.194,2.53,.40);
          for(let k=0;k<3;k++){
            const cx=u+(k-1)*paneWidth/3;
            const pick=Math.abs((i*17+k*13+j*7+index*11+i*j)%m.glass.length);
            panel(tower,m.glass[pick],face,cx,floor+2.09,-.025,paneWidth/3-.063,2.38,.079);
            if(k<2) panel(tower,m.metal,face,cx+paneWidth/6,floor+2.09,.049,.058,2.43,.116);
            if(k>0&&(i*13+j*11+k)%23===3){
              panel(tower,m.blind,face,cx,floor+2.92,.031,paneWidth/3-.12,.6,.021);
            }
          }
        }
        panel(tower,m.champagne,face,4*paneWidth,floor+2.1,.235,.178,2.47,.41);
      }
      panel(tower,m.corner,face,0,72.35,.08,face.width,1.18,.36);
      panel(tower,m.stoneCap,face,0,72.9,.33,face.width+.1,.14,.28);
    }
    block(crown,m.recessed,0,78.6,0,41.9,10.8,43.45);
    for(const [index,face] of towerFaces.entries()){
      const w=face.width, module=(w-5.4)/8;
      for(let j=0;j<2;j++){
        const y=74.13+j*2.65;
        panel(crown,m.corner,face,0,y-1.18,.08,w,1.39,.53);
        panel(crown,m.corner,face,0,y+1.11,.08,w,1.03,.53);
        for(let i=0;i<8;i++){
          const x=(i-3.5)*module;
          panel(crown,m.corner,face,x-module*.5,y,.10,1.07,1.49,.51);
          panel(crown,m.stone,face,x,y,.03,module-.98,1.49,.29);
          panel(crown,m.glass[(i+index)%5],face,x,y,.183,module*.62,1.28,.094);
          for(const k of [-1,0,1]) panel(crown,m.champagne,face,x+k*module*.155,y,.25,.069,1.30,.088);
        }
        for(const s of [-1,1]) panel(crown,m.corner,face,s*(w/2-1.62),y,.135,3.24,1.47,.53);
      }
      panel(crown,m.stoneCap,face,0,78.1,.35,w+.10,.25,.55);
      panel(crown,m.glass[2],face,0,80.64,-.10,w-3,3.32,.20);
      for(let t=0;t<=7;t++) panel(crown,m.corner,face,(t-3.5)*(w-4)/7,80.63,.19,.71,3.44,.60);
      for(let t=0;t<7;t++){
        const u=(t-3)*(w-4)/7;
        for(const k of [-.33,.33]) panel(crown,m.metal,face,u+k,80.64,.034,.062,3.34,.066);
      }
      panel(crown,m.corner,face,0,82.69,.12,w+.02,.91,.59);
      panel(crown,m.stoneCap,face,0,83.16,.31,w+.15,.22,.62);
      panel(crown,m.panel,face,0,85.42,.11,w-.06,4.28,.48);
      for(let i=0;i<33;i++){
        const u=(i-16)*(w-.3)/33;
        panel(crown,m.panelLight,face,u,85.56,.38,.017,4.03,.018);
        panel(crown,m.panel,face,u,88.26,.07,.215,1.50,.38);
      }
      sheet(crown,roofSign,face,0,85.08,.38,w*.86,w*.089);
    }
    block(crown,m.grayRoof,0,86.31,0,42.66,.37,44.68);
    for(const [x,z,w,d] of [[-12,-8,6.7,10.8],[-10.7,8.85,6.9,7.9],[.1,6.5,10,4],[-3.7,-13.1,11.4,3.95]]){
      block(crown,m.zincDark,x,87.07,z,w,1.25,d);
      block(crown,m.grayLintel,x,87.78,z,w+.17,.18,d+.19);
    }
    block(crown,m.panel,-1.2,88.16,1.3,11.75,3.50,17.15);
    block(crown,m.grayRoof,-1.2,89.97,1.3,11.94,.17,17.23);
    for(const dir of [-1,1]) for(let i=0;i<32;i++){
      block(crown,m.zincDark,-1.2+(i-15.5)*.366,88.27,1.3+dir*8.64,.14,3.29,.14);
    }
    for(const x of [11.1,16.8]) for(const z of [-15,-8.85,-2.7,3.45]){
      block(crown,m.zincDark,x,87.21,z,4.71,1.71,4.60);
      inst(crown,m.zinc,cylGeometry,V(x,88.13,z),V(2.09,.32,2.09),Math.PI/10);
      inst(crown,m.rubber,cylGeometry,V(x,88.31,z),V(1.74,.07,1.74));
      for(let j=0;j<7;j++){
        const a=j*TAU/7;
        block(crown,m.zincDark,x+Math.cos(a)*.81,88.35,z+Math.sin(a)*.81,1.47,.04,.266,-a-.24);
      }
      inst(crown,m.zincDark,cylGeometry,V(x,88.43,z),V(.30,.21,.30));
    }
    for(const z of [-15.1,-8.98,-2.83,3.32]){
      block(crown,m.zincDark,7.66,86.72,z,2.41,.52,.89);
      for(const x of [6.75,8.54]) block(crown,m.grayLintel,x,86.76,z,.08,.67,.94);
    }
    for(const [x,z] of [[-18,-18],[1.4,-16],[.5,14.5],[15.7,16.3]]){
      post(crown,m.zinc,V(x,86.4,z),V(x,89.72,z),.105);
      block(crown,m.zinc,x,89.68,z,1.32,.08,.09);
    }
    function roofRail(x1,z1,x2,z2,y){
      for(const top of [.23,1.09]) post(crown,m.zinc,V(x1,y+top,z1),V(x2,y+top,z2),.025);
      for(let j=0;j<=14;j++){
        const q=j/14,x=T.MathUtils.lerp(x1,x2,q),z=T.MathUtils.lerp(z1,z2,q);
        post(crown,m.zincDark,V(x,y,z),V(x,y+1.09,z),.04);
      }
    }
    roofRail(-19,-18,-19,18,86.5);
    roofRail(-19,18,19,18,86.5);
    roofRail(-18,-19,18,-19,86.5);

    const podiumFaces=[side("z",-1,53.72,26.0),side("z",1,53.72,25.8),side("x",1,51.9,27.11),side("x",-1,51.9,26.54)];
    block(podium,m.recessed,.3,5.05,0,48.80,10.0,37.40);
    block(podium,m.grayRoof,.3,11.66,-.15,53.78,.97,51.86);
    for(const [index,face] of podiumFaces.entries()){
      const length=face.width,bays=index===2?7:9,spacing=(length-3.6)/bays;
      panel(podium,m.stone,face,0,11.51,.01,length,.63,.76);
      panel(podium,m.stoneCap,face,0,11.84,.36,length+.33,.24,.64);
      panel(podium,m.stone,face,0,10.11,-.03,length,2.25,.48);
      panel(podium,m.graphite,face,0,3.78,-.06,length,.54,.48);
      panel(podium,m.stone,face,0,8.83,-.26,length,.38,.70);
      for(let i=0;i<=bays;i++){
        const x=(i-bays*.5)*spacing;
        panel(podium,m.stone,face,x,7.0,0,spacing*.31,5.36,.82);
        panel(podium,m.stoneCap,face,x,4.22,.18,spacing*.305,.23,.64);
      }
      for(let i=0;i<bays;i++){
        const x=(i-(bays-1)*.5)*spacing,pane=spacing*.68;
        panel(podium,m.shopGlass,face,x,6.92,-.322,pane,5.18,.26);
        for(const u of [-.32,0,.32]) panel(podium,m.champagne,face,x+pane*u,6.92,-.136,.089,5.11,.092);
        for(let j=0;j<5;j++) panel(podium,m.champagne,face,x,4.96+j*.935,-.13,pane,.087,.098);
      }
      for(const sign of [-1,1]){
        const x=sign*(length*.5-1.04);
        panel(podium,m.stone,face,x,7.35,.04,2.08,7.55,.73);
      }
    }
    // The vehicle drop-off is on Connaught Road; the pedestrian connection is on Chater Road.
    function portal(g,face,center,width,depth,rise,ornate){
      const black=width*.5+.57,door=width*.34;
      const sideMat=ornate?m.graphite:m.bronze;
      for(const sign of [-1,1]){
        panel(g,sideMat,face,center+sign*black,2.04,-depth*.51,1.12,4.08,depth+1.06);
        if(ornate) sheet(g,entrySign,face,center+sign*black,2.18,.043,1.00,.66);
      }
      panel(g,m.darkRoom,face,center,2.42,-depth-1.65,width,4.85,.24);
      panel(g,m.floor,face,center,rise-.09,-depth*.63-.67,width,.18,depth+2.44);
      panel(g,m.graphite,face,center,4.01,-depth*.42,width+2.48,.55,depth+1.1);
      panel(g,m.bronze,face,center,3.75,.12,width+2.3,.185,.66);
      for(let i=0;i<6;i++){
        const y=rise*(i+1)/6;
        const x=center;
        panel(g,m.stair,face,x,y*.5,-.49-i*.36,width-.42,y,.37);
        panel(g,m.mortar,face,x,y-.025,-.303-i*.36,width-.57,.024,.041);
      }
      panel(g,m.carpet,face,center,.027,.135,width*.91,.044,2.4);
      const rug=new T.Mesh(planeGeometry,new T.MeshBasicMaterial({map:texture(384,220,(ctx,w,h)=>fan(ctx,w/2,h*.8,123,"#c7a66b")),transparent:true,depthWrite:false}));
      rug.position.copy(at(face,center,.051,.12));rug.rotation.set(-Math.PI/2,0,-face.angle);rug.scale.set(width*.6,1.6,1);g.add(rug);
      for(const sign of [-1,1]){
        const railU=center+sign*(width*.5-.30);
        const a=at(face,railU,1.00,-.15),b=at(face,railU,rise+1.02,-2.60);
        post(g,m.brass,a,b,.03);
        for(const point of [a,a.clone().lerp(b,.5),b]) post(g,m.bronze,point,point.clone().setY(point.y-.92),.026);
      }
      for(let i=0;i<5;i++){
        const x=center+(i-2)*door*.415;
        if(ornate) sheet(g,m.lobbyGlass,face,x,rise+1.35,-depth+.13,door*.41,2.66);
        else panel(g,m.doorGlass,face,x,rise+1.35,-depth+.09,door*.41,2.69,.12);
        panel(g,m.brass,face,x-door*.207,rise+1.35,-depth+.19,.063,2.72,.081);
        panel(g,m.brass,face,x+.105,rise+1.04,-depth+.23,.047,.70,.079);
      }
      panel(g,m.brass,face,center+door*1.04,rise+1.35,-depth+.19,.063,2.72,.081);
      panel(g,m.brass,face,center,rise+2.68,-depth+.16,door*2.1,.074,.086);
      if(ornate){
        for(const s of [-1,1]){
          panel(g,m.coffer,face,center+s*door*.81,1.91,-depth-1.36,door*.43,1.84,.23);
          panel(g,m.graphite,face,center+s*door*.46,2.3,-depth-1.12,.25,2.55,.33);
          panel(g,m.brass,face,center+s*door*.61,2.41,-depth+.214,.117,2.61,.105);
          panel(g,m.bronze,face,center+s*door*.88,1.22,-depth+.216,door*.208,.14,.089);
        }
        panel(g,m.lamp,face,center,3.54,-depth-.86,door*1.25,.17,.63);
        panel(g,m.bronze,face,center,3.68,-depth-.90,door*1.33,.21,.72);
      }
      for(const sign of [-1,1]){
        panel(g,sideMat,face,center+sign*(door*1.07+.34),rise+1.15,-depth+.13,.55,2.50,.39);
        const pot=at(face,center+sign*(width*.42),rise+.38,-depth+1.05);
        inst(g,m.redPot,cylGeometry,pot,V(.49,.73,.49));
        inst(g,m.dirt,cylGeometry,pot.clone().add(V(0,.364,0)),V(.437,.029,.437));
        for(let j=0;j<7;j++){
          const a=j*2.399;
          const end=pot.clone().add(V(Math.cos(a)*.68,1.14+Math.abs(wave(j,3))*.44,Math.sin(a)*.60));
          post(g,m.branch,pot.clone().add(V(0,.33,0)),end,.031);
          inst(g,m.leaf,sphereGeometry,end,V(.334,.278,.331),a);
        }
      }
      for(let i=0;i<3;i++) for(let j=0;j<3;j++){
        const x=center+(i-1)*width*.31,z=-.43-j*depth*.29;
        panel(g,m.coffer,face,x,3.698,z,width*.304,.143,depth*.266);
        panel(g,m.bronze,face,x,3.607,z,width*.253,.079,depth*.216);
        panel(g,m.gold,face,x,3.55,z,width*.171,.067,depth*.166);
        panel(g,m.lamp,face,x,3.432,z,width*.154,.176,depth*.146);
        for(let k=-2;k<=2;k++){
          panel(g,m.brass,face,x+k*width*.027,3.395,z,.018,.211,depth*.152);
        }
      }
    }
    // The dark storefront rhythm differs on the four sides. Here the two doors interrupt it.
    for(const [index,face] of podiumFaces.entries()){
      const entry=index<2;
      const opening=index===0?[-9.07,9.07]:[-6.47,6.47];
      const edge=face.width/2;
      const ranges=entry?[[-edge,opening[0]],[opening[1],edge]]:[[-edge,edge]];
      for(const [left,right] of ranges){
        panel(podium,m.graphite,face,(left+right)/2,2.00,-.105,right-left,4.00,.64);
        const counts=Math.max(1,Math.round((right-left)/4.75));
        for(let i=0;i<counts;i++){
          const along=(right-left)/counts;
          const x=left+along*(i+.50);
          panel(podium,m.shopGlass,face,x,1.72,.26,along*.74,2.72,.094);
          panel(podium,m.bronze,face,x,3.10,.28,along*.77,.10,.148);
          for(const side of [-1,0,1]) panel(podium,m.bronze,face,x+side*along*.38,1.79,.34,.06,2.78,.123);
          if((i+index*5)%3===0) panel(podium,m.coffer,face,x,.69,.30,along*.67,.59,.14);
        }
      }
    }
    portal(main,podiumFaces[0],0,16.9,5.25,1.03,true);
    portal(chater,podiumFaces[1],0,11.7,4.50,.58,false);
    sheet(chater,entrySign,podiumFaces[1],9.1,3.16,.247,2.15,1.38);
    block(crossing,m.stone,-11.39,9.77,26.32,5.75,4.18,.83);
    block(crossing,m.panel,-11.31,8.11,35.72,4.51,.49,20.2);
    block(crossing,m.zinc,-11.31,11.65,35.78,4.83,.64,20.15);
    for(const s of [-1,1]){
      const x=-11.31+s*2.15;
      block(crossing,m.zincDark,x,8.68,35.77,.17,.91,20.15);
      block(crossing,m.zinc,x,9.26,35.77,.23,.15,20.15);
      for(let j=0;j<10;j++){
        const z=26.89+j*1.978;
        block(crossing,m.glass[(j+s+6)%6],x,10.24,z,.083,2.09,1.91);
        block(crossing,m.zinc,x+s*.06,10.24,z-.966,.15,2.20,.148);
        if(j%3===0) block(crossing,m.zinc,x+s*.105,9.84,z,.14,3.43,.229);
      }
    }
    block(crossing,m.zinc,-11.31,11.54,45.76,5.04,.72,.52);
    for(const s of [-1,1]) block(crossing,m.zinc,-11.31+s*2.18,9.74,45.76,.55,4.13,.52);

    // Site context is loose street furniture and paving only. Lanes are studio-only;
    // map mode uses the actual street lines from the basemap.
    for(const [x,z,w,d] of [[0,-28.4,57,4.94],[0,28.15,56.8,4.64],[-29.03,0,5.0,55.88],[28.9,0,4.30,55.64]]){
      block(streets,m.paving,x,-.13,z,w,.23,d);
      if(w>d) block(streets,m.stoneCap,x,-.04,z+Math.sign(z)*d*.504,w,.20,.21);
    }
    block(streets,m.drive,.04,-.086,-28.84,19.78,.163,4.63);
    block(studio,m.asphalt,-.03,-.18,-36.01,65,.13,10.18);
    block(studio,m.asphalt,0,-.22,35.99,67,.11,11.45);
    block(studio,m.asphalt,-35.23,-.21,1.99,8.29,.115,64.70);
    for(let i=0;i<10;i++){
      block(studio,m.roadWhite,-30.9+i*6.72,-.105,-35.73,3.32,.015,.109);
      block(studio,m.roadWhite,-30.9+i*6.72,-.152,36.21,3.32,.018,.109);
    }
    for(let i=0;i<8;i++){
      block(studio,m.yellow,-25.3+i*.77,-.107,-35.57,.364,.022,9.18);
      block(studio,m.yellow,-34.96,-.143,23.05+i*.72,6.89,.023,.33);
    }
    for(const x of [-24.1,-20.45,-16.8]){
      post(streetProps,m.steel,V(x,.12,-28.56),V(x,9.2,-28.56),.057);
      post(streetProps,m.zinc,V(x,9.13,-28.56),V(x,9.30,-28.56),.106);
      const flutter=new T.PlaneGeometry(2.35,1.32,14,5);
      const position=flutter.attributes.position;
      for(let i=0;i<position.count;i++){
        const u=(position.getX(i)+1.175)/2.35;
        position.setZ(i,Math.sin(u*10+x)*u*.23);
      }
      flutter.computeVertexNormals();
      const cloth=m.redCurtain.clone();cloth.side=T.DoubleSide;
      const flag=new T.Mesh(flutter,cloth);
      flag.position.set(x+1.19,8.41,-28.56);streetProps.add(flag);
    }
    for(const [x,z] of [[-28,-30.04],[29.7,-30.15],[-30.02,24.7],[29.5,29.1]]){
      post(streetProps,m.metal,V(x,0,z),V(x,6.73,z),.095);
      const dir=z>0?1:-1;
      post(streetProps,m.metal,V(x,6.66,z),V(x,6.8,z+dir*1.39),.048);
      block(streetProps,m.metal,x,6.73,z+dir*1.57,.314,.17,.64);
    }
    for(const x of [11,12.06,13.12,-11,-12.06,-13.12]){
      post(streetProps,m.graphite,V(x,.05,-26.86),V(x,.83,-26.86),.077);
      post(streetProps,m.brass,V(x,.70,-26.86),V(x,.748,-26.86),.084);
    }
    for(const [g,materials] of matrices) for(const [material,objects] of materials) for(const [geometry,transforms] of objects){
      const batch=new T.InstancedMesh(geometry,material,transforms.length);
      for(const [index,matrix] of transforms.entries()) batch.setMatrixAt(index,matrix);
      batch.computeBoundingBox();batch.computeBoundingSphere();g.add(batch);
    }
    root.userData.setPreviewView=()=>{studio.visible=true;};
    root.userData.detailViews={
      connaught:{target:[0,42.6,-2],theta:-2.57,phi:1.32,span:110,frameWidth:91,exposure:1.07},
      arrival:{target:[-.97,2.12,-25.73],theta:-2.84,phi:1.621,distance:12.98,fieldOfView:56,exposure:1.11},
      chater:{target:[-5.7,21.6,20.3],theta:-.57,phi:1.19,span:56,frameWidth:67,exposure:1.08},
      roof:{target:[0,87.5,-1],theta:2.64,phi:.68,span:57,frameWidth:64,exposure:1.06}
    };
    return root;
  };
})();
