/* Pearl City DON DON DONKI, Causeway Bay.
 * Local x follows Great George Street eastward, y is up, z follows Paterson
 * Street southward. The podium and tower outlines follow OSM; the shopfront
 * and corner are interpreted from the PPIH release and street photographs.
 * What each part rests on, and what is still unverified, is in
 * studio/landmarks/donki.md. The passage left of the arch and the shop door
 * on its right-hand wall were confirmed on site by the project owner
 * (studio/records/donki-entry.json): do not move them.
 *
 * detail: "map" is the distant model: the same masses, openings, signs and
 * colours, without interiors, fittings and thin metalwork. "mapExterior"
 * replaces it when the map comes close and, like the viewer (no argument),
 * carries every part and the surface finishes. Only the 225 m studio road is
 * left to the viewer, because the base map draws the streets itself.
 */
window.buildPearlCityDonki = function buildPearlCityDonki(detail) {
  const T = window.THREE;
  const root = new T.Group();
  const hk = window.makeHKFinishes(root,detail);
  const far = hk.far, onMap = hk.far||hk.atlas;
  const v = (x,y,z) => new T.Vector3(x,y,z);
  const up = v(0,1,0);
  const unitBox = new T.BoxGeometry(1,1,1);
  const tube = new T.CylinderGeometry(1,1,1,far?6:12);
  const batch = new Map();
  const matrixPart = new T.Object3D();
  const namedGroup = (name,parent=root)=>{
    const group = new T.Group();
    group.name = name;
    parent.add(group);
    return group;
  };
  const podium = namedGroup("retail_podium");
  const towers = namedGroup("pearl_city_mansion");
  const street = namedGroup("paterson_and_great_george_streets");
  const storefront = namedGroup("donki_arch_paterson_street");
  storefront.position.set(-27.39,0,-27.2);
  storefront.rotation.y = -Math.PI/2;
  const corner = namedGroup("jp_plaza_southwest_corner");
  corner.position.set(-23.08,0,40.56);

  const mat = (color, roughness=.72, more={})=>new T.MeshStandardMaterial({color,roughness,...more});
  const stone = mat(0xb9afa0);
  const stoneDark = mat(0x807b72);
  const cream = mat(0xd7cdbc);
  const shadow = mat(0x24252a,.88);
  const black = mat(0x262527,.56);
  const bronze = mat(0x7e7265,.49,{metalness:.22});
  const frame = mat(0x504e4b,.47,{metalness:.16});
  const glazing = mat(0x52605e,.33,{metalness:.23});
  const tinted = mat(0x48605c,.43,{metalness:.14});
  const panes = [0x394749,0x566a68,0x5e6762,0x74827e,0x3c5352,0x6e7570].map(color=>mat(color,.46,{metalness:.13}));
  const whiteTint = mat(0xc3cbc1,.49);
  const road = mat(0x43474a,.99);
  const curb = mat(0x96958d,.93);
  const walk = mat(0xa19991,.92);
  const walkDark = mat(0x8c867d,.97);
  const roadYellow = mat(0xc99729,.89);
  const warmYellow = mat(0xffc619,.53,{emissive:0xd78508,emissiveIntensity:.12});
  const litYellow = mat(0xffc62b,.42,{emissive:0xe9a315,emissiveIntensity:.25});
  const warmLamp = mat(0xffe6ad,.46,{emissive:0xffbf69,emissiveIntensity:.42});
  const red = mat(0xb22628,.58);
  const plant = [0x385c36,0x426840,0x5f7346,0x4a6a41].map(color=>mat(color,.93));
  // Tree trunks used to share the bronze material; they keep its colour but not its sheen.
  const bark = mat(0x7e7265,.9);

  // Surface finishes. They take effect in the viewer and in the close map model;
  // the distant model shows the plain colours above.
  // Metal: the dark cladding of the arch and fascias, window frames, mullions, rails.
  hk.satin(bronze,.22);
  hk.satin(frame,.3);
  // Glass is registered under the same names in all three details, so the map can
  // lend the distant model its reflections at middle distance.
  hk.glass("donki_curtain_wall",glazing,.5,19,2.38);
  hk.glass("donki_curtain_wall_tinted",tinted,.45,19,2.38);
  // Flat windows and shop windows are clear glass: a weak reflection, so the six
  // tones of curtains and interiors still read.
  panes.forEach((pane,index)=>hk.glass("donki_window_"+index,pane,.3,108,1.4));

  function place(group,geometry,material,position,scale,rotation) {
    const key = `${group.id}/${geometry.id}/${material.id}`;
    if(!batch.has(key)) batch.set(key,{group,geometry,material,matrices:[]});
    matrixPart.position.copy(position);
    matrixPart.scale.set(...scale);
    if(rotation) matrixPart.quaternion.copy(rotation); else matrixPart.quaternion.identity();
    matrixPart.updateMatrix();
    batch.get(key).matrices.push(matrixPart.matrix.clone());
  }
  function box(group,material,w,h,d,x,y,z) {place(group,unitBox,material,v(x,y,z),[w,h,d]);}
  function line(group,material,a,b,width,depth=width,round=false) {
    const delta=b.clone().sub(a);
    if(delta.lengthSq()<1e-8) return;
    const pose=new T.Quaternion().setFromUnitVectors(up,delta.clone().normalize());
    place(group,round?tube:unitBox,material,a.clone().lerp(b,.5),[width,delta.length(),depth],pose);
  }
  function mesh(group,geometry,material,x=0,y=0,z=0) {
    const result=new T.Mesh(geometry,material);
    result.position.set(x,y,z);
    group.add(result);
    return result;
  }

  function art(width,height,painter) {
    const canvas=document.createElement("canvas");
    canvas.width=width;canvas.height=height;
    painter(canvas.getContext("2d"),width,height);
    const texture=new T.CanvasTexture(canvas);
    texture.colorSpace=T.SRGBColorSpace;
    texture.anisotropy=8;
    return texture;
  }
  function sign(group,w,h,x,y,z,texture) {
    const material=new T.MeshBasicMaterial({map:texture,transparent:true,alphaTest:.018,toneMapped:false});
    // Signs sit a centimetre off their backing. The map's depth buffer is too coarse for that.
    if(onMap){material.polygonOffset=true;material.polygonOffsetFactor=-2;material.polygonOffsetUnits=-4;}
    return mesh(group,new T.PlaneGeometry(w,h),material,x,y,z);
  }
  function centered(ctx,text,x,y,size,color,weight=900) {
    ctx.fillStyle=color;
    ctx.font=`${weight} ${size}px Arial, 'PingFang TC', sans-serif`;
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText(text,x,y);
  }
  function donkiWordmark(ctx,x,y,w,h,color) {
    centered(ctx,"DON DON:",x+w*.5,y+h*.26,h*.42,color);
    centered(ctx,"DONKI",x+w*.5,y+h*.73,h*.65,color);
  }
  const banner = art(1024,168,(ctx,w,h)=>{
    ctx.fillStyle="#f8c315";ctx.fillRect(0,0,w,h);
    ctx.fillStyle="#292117";ctx.fillRect(13,9,w-26,6);ctx.fillRect(13,h-15,w-26,6);
    donkiWordmark(ctx,w*.20,h*.16,w*.6,h*.65,"#221e13");
  });

  function penguin(ctx,x,y,r) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(r/100,r/100);
    const oval=(color,x,y,rx,ry,tilt=0)=>{
      ctx.beginPath();ctx.ellipse(x,y,rx,ry,tilt,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
    };
    ctx.beginPath();
    ctx.arc(2,-5,90,-.93,2.54);
    ctx.quadraticCurveTo(39,90,58,11);ctx.quadraticCurveTo(64,-42,2,-5);
    ctx.fillStyle="#ffe67c";ctx.strokeStyle="#fff2a5";ctx.lineWidth=3;ctx.fill();ctx.stroke();
    oval("#f4f0d4",-17,13,53,56);
    oval("#1544a3",-16,13,49,51);
    oval("#195eb8",-59,27,13,28,.44);oval("#195eb8",21,25,13,26,-.55);
    oval("#f9f7dd",-15,28,31,31);
    oval("#fff",-37,-9,15,20,-.06);oval("#fff",-7,-9,15,20,.06);
    oval("#111c2a",-34,-8,5,9);oval("#111c2a",-5,-8,5,9);
    oval("#fbd947",-20,9,17,7);
    oval("#efcb31",-43,58,15,8,-.14);oval("#efcb31",1,58,15,8,.08);
    oval("#b7242a",-21,-45,38,15,.08);
    oval("#fff3de",-24,-35,37,6,.08);oval("#f8f0da",20,-47,7,7);
    oval("#c83631",-9,41,15,16);
    centered(ctx,"D",-9,42,23,"#fff4db");
    ctx.restore();
  }

  // Drawn at the proportions of the panel it fills (4.04 m by 5.19 m), with a
  // semicircular head, so nothing is stretched: mascot above, ribbon, wordmark below.
  const centralLogo=art(624,802,(ctx,w,h)=>{
    ctx.beginPath();
    ctx.moveTo(0,h);
    ctx.lineTo(0,w*.5);
    ctx.arc(w*.5,w*.5,w*.5,Math.PI,Math.PI*2);
    ctx.lineTo(w,h);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle="#ffc51c";ctx.fillRect(0,0,w,h);
    penguin(ctx,w*.50,h*.315,w*.335);
    ctx.beginPath();ctx.moveTo(78,384);ctx.quadraticCurveTo(w*.5,451,w-78,384);
    ctx.lineTo(w-98,422);ctx.quadraticCurveTo(w*.5,499,98,422);ctx.closePath();
    ctx.fillStyle="#d03130";ctx.strokeStyle="#fff5cf";ctx.lineWidth=7;ctx.fill();ctx.stroke();
    centered(ctx,"JAPAN DISCOUNT KING",w*.5,436,26,"#fff4d2",750);
    donkiWordmark(ctx,56,536,w-112,204,"#201b16");
  });
  const plazaLogo=art(768,288,(ctx,w,h)=>{
    ctx.fillStyle="#174469";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#c0aa70";ctx.lineWidth=7;ctx.strokeRect(12,12,w-24,h-24);
    centered(ctx,"JP PLAZA",w*.5,h*.39,95,"#efd391",800);
    centered(ctx,"翡翠明珠廣場",w*.5,h*.775,44,"#e5dfce",650);
  });
  const display=art(768,480,(ctx,w,h)=>{
    const gradient=ctx.createLinearGradient(0,0,w,h);
    gradient.addColorStop(0,"#15233d");gradient.addColorStop(.63,"#16638a");gradient.addColorStop(1,"#e06038");
    ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#75c1c8";ctx.globalAlpha=.68;ctx.lineWidth=6;
    for(let i=0;i<8;i++){
      ctx.beginPath();ctx.moveTo(-80,200+i*32);ctx.quadraticCurveTo(450,10+i*42,w+120,135+i*16);ctx.stroke();
    }
    ctx.globalAlpha=1;
    ctx.fillStyle="#0e2334";ctx.fillRect(0,h-34,w,34);
    centered(ctx,"JP PLAZA",w*.5,h*.52,96,"#f3dfba");
  });

  function archLoop(r,spring,bottom) {
    const path = new T.Shape();
    path.moveTo(-r,bottom);path.lineTo(r,bottom);path.lineTo(r,spring);
    path.absarc(0,spring,r,0,Math.PI,false);path.lineTo(-r,bottom);
    return path;
  }
  // A band between two arches. Each arch is given as [half width, springing height].
  function archFrame([outer,outerSpring],[inner,innerSpring],depth,material,z) {
    const shape=new T.Shape();
    const a = -.002;
    shape.moveTo(-outer,a);shape.lineTo(-inner,a);shape.lineTo(-inner,innerSpring);
    shape.absarc(0,innerSpring,inner,Math.PI,0,true);shape.lineTo(inner,a);shape.lineTo(outer,a);shape.lineTo(outer,outerSpring);
    shape.absarc(0,outerSpring,outer,0,Math.PI,false);shape.lineTo(-outer,a);
    return mesh(storefront,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:far?14:44}),material,0,0,z);
  }
  // The outer arch is 8.10 m wide and 10.53 m tall. The widths of the bands are
  // read off the frontal picture in the PPIH opening release (2020) and agree
  // with a street photograph of March 2021: dark surround 0.73 m, yellow glazed
  // band 0.69 m, dark inner band 0.61 m, picture panel 4.04 m. Every band is
  // thinner at the crown than on the legs, so each arch springs a little higher
  // than the one outside it. Read to about 0.1 m.
  const arch={outer:4.05,spring:6.48,total:10.53,width:8.10,
    rings:[[4.05,6.48],[3.32,6.58],[2.63,6.82],[2.02,6.92]],panelFoot:3.75};
  const [surround,glazedOuter,glazedInner,panelEdge]=arch.rings;
  archFrame(surround,glazedOuter,.57,bronze,.16);
  archFrame(glazedOuter,glazedInner,.35,litYellow,.33);
  archFrame(glazedInner,panelEdge,.58,bronze,.19);
  // Glazing bars: one a metre up each leg, and eight panes round the head.
  const paneMiddle=(glazedOuter[0]+glazedInner[0])/2,paneWidth=glazedOuter[0]-glazedInner[0];
  if(!far) for(const dir of [-1,1]){
    box(storefront,bronze,paneWidth+.04,.27,.07,dir*paneMiddle,.135,.705);
    for(let y=1.2;y<glazedOuter[1];y+=1)
      box(storefront,bronze,paneWidth+.04,.054,.10,dir*paneMiddle,y,.73);
  }
  if(!far) for(let i=0;i<=8;i++){
    const a=i*Math.PI/8,inner=glazedInner[0]-.02,outer=glazedOuter[0]+.02;
    line(storefront,bronze,v(inner*Math.cos(a),glazedInner[1]+inner*Math.sin(a),.715),
      v(outer*Math.cos(a),glazedOuter[1]+outer*Math.sin(a),.715),.057,.076);
  }
  const panelTop=panelEdge[1]+panelEdge[0];
  const archPanel=archLoop(panelEdge[0],panelEdge[1],arch.panelFoot);
  const archGeometry=new T.ExtrudeGeometry(archPanel,{depth:.19,bevelEnabled:false,curveSegments:far?14:42});
  mesh(storefront,archGeometry,warmYellow,0,0,.43);
  // The picture fills the panel inside the inner band.
  sign(storefront,2*panelEdge[0],panelTop-arch.panelFoot,0,(panelTop+arch.panelFoot)/2,.63,centralLogo);
  for(const side of [-1,1]){
    box(storefront,bronze,7.65,1.04,2.08,side*8.05,5.77,-.15);
    box(storefront,red,7.67,.11,2.28,side*8.06,5.20,-.13);
    box(storefront,black,7.66,.10,1.53,side*8.06,5.085,-.34);
    box(storefront,warmYellow,6.91,.83,.065,side*8.05,5.78,.93);
    sign(storefront,6.82,.76,side*8.05,5.78,.971,banner);
    if(far) continue;
    for(let i=-3;i<=3;i++)
      box(storefront,warmLamp,.17,.055,.19,side*8.05+i*.8,5.115,.58);
    // Four spotlights on arms above each fascia (official picture and 2021 photograph).
    for(let i=0;i<4;i++){
      const x=side*8.05+(i-1.5)*1.73;
      line(storefront,black,v(x,6.32,.43),v(x,6.68,.93),.062);
      box(storefront,black,.22,.12,.28,x,6.67,.97);
    }
  }

  function framedShop(group,x,z,width,top,clearDoor) {
    const bay=width/Math.ceil(width/1.15);
    box(group,shadow,width,top,.09,x,top/2,z-.55);
    for(let col=0;col<=Math.round(width/bay);col++){
      const lx=x-width/2+col*bay;
      if(!far) box(group,frame,.075,top,.10,lx,top/2,z);
      if(col<Math.round(width/bay) && (clearDoor===0 || Math.abs(lx+bay*.5-x)>clearDoor*.5))
        box(group,panes[(col+1)%panes.length],bay-.084,top-.37,.061,lx+bay*.5,(top-.37)/2,z-.035);
    }
    box(group,bronze,width,.13,.19,x,top-.04,z+.021);
    box(group,walkDark,width,.09,.19,x,.044,z+.024);
  }
  // The arch faces Paterson Street. The DONKI door is farther in, on the
  // right wall of the passage left of the arch.
  const passage = { left:-10.34, right:-5.13, depth:12.3, doorZ:-7.7, doorWidth:2.85, height:3.13 };
  // What stands under the arch fits between the legs of the inner band.
  framedShop(storefront,0,.28,2*panelEdge[0],3.68,0);
  framedShop(storefront,-11.56,.03,1.95,4.12,0);
  framedShop(storefront,7.59,.04,7.08,4.18,1.15);
  const wellcome=art(768,150,(ctx,w,h)=>{
    ctx.fillStyle="#b62330";ctx.fillRect(0,0,w,h);
    centered(ctx,"惠康",w*.23,h*.52,79,"#ffe23d");
    centered(ctx,"wellcome",w*.64,h*.55,69,"#fff3d9",700);
  });
  sign(storefront,4.0,.78,0,3.31,.53,wellcome);
  box(storefront,whiteTint,5.46,.17,1.72,-.36,2.75,.85);
  if(!far) for(let i=-2;i<=2;i++) box(storefront,warmLamp,.19,.05,.31,i*.9,2.635,.99);

  function merchandise(group,x0,z0,width,count) {
    if(far) return;
    const palette=[0xdf5d38,0xffe0a0,0x84a58c,0xd9bd5a,0x67a3b0,0xcf777c].map(color=>mat(color,.83));
    for(let i=0;i<count;i++){
      const x=x0+i*width;
      box(group,black,width-.13,1.36,.06,x,.85,z0-.211);
      for(const side of [-1,1])
        box(group,frame,.042,1.36,.49,x+side*(width*.5-.063),.85,z0);
      for(let row=0;row<4;row++){
        box(group,stone,width-.15,.048,.55,x,.27+row*.32,z0);
        for(let col=0;col<6;col++){
          const w=(width-.21)/6;
          box(group,palette[(col*7+i*3+row*5)%6],w*.77,.14+(col%3)*.027,.126,
            x+(col-2.5)*w,.414+row*.32,z0+.13);
        }
      }
    }
  }
  merchandise(storefront,5.75,-.21,1.26,4);
  const arrival = art(768,200,(ctx,w,h)=>{
    ctx.fillStyle="#22221c";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#e9ba24";ctx.lineWidth=7;ctx.strokeRect(7,7,w-14,h-14);
    ctx.fillStyle="#f5c52a";ctx.beginPath();ctx.moveTo(39,103);ctx.lineTo(86,43);
    ctx.lineTo(134,103);ctx.lineTo(106,103);ctx.lineTo(106,157);
    ctx.lineTo(67,157);ctx.lineTo(67,103);ctx.closePath();ctx.fill();
    donkiWordmark(ctx,164,22,306,144,"#ffd447");
    centered(ctx,"入口",623,87,73,"#ffd447");
    centered(ctx,"ENTRANCE",623,143,28,"#ffd447",750);
  });
  function buildEntrance() {
    const lane = namedGroup("covered_left_passage",storefront);
    const {left,right,depth,doorZ,doorWidth,height}=passage;
    const width=right-left,cx=(left+right)/2;
    const tile=mat(0xbdbcb3,.88);
    const tileJoints=mat(0xa3a49b,.94);
    const soffit=mat(0xd0ccbf,.88);
    const warmStore=mat(0xcab39c,.8);
    const visor=mat(0x323431,.53);
    const grate=mat(0x555856,.87);
    const doorTop=2.64;
    // The door leaves are deep under the passage ceiling, out of sight of the sky,
    // so they keep the plain tint and take no skyline reflection.
    const doorGlass=mat(0x48605c,.43,{metalness:.14});
    const rear=-depth,front=.40;
    box(lane,tile,width,.16,depth+front,cx,-.047,(front+rear)/2);
    box(lane,soffit,width,.23,depth+.66,cx,height+.115,(front+rear)/2);
    box(lane,stone,.29,height+.20,depth+.38,left-.13,height/2,(front+rear)/2);
    box(lane,stone,.31,height,1.32,right+.155,height/2,-.53);
    box(lane,bronze,width+.36,.18,.22,cx,height-.014,.37);
    box(lane,stone,.39,height,.52,left-.035,height/2,.13);
    box(lane,stone,.36,height,.52,right+.035,height/2,.13);
    // The distant model keeps the passage, its end wall, the door opening and the
    // room behind it, and leaves out joints, gratings, beams and lamps.
    if(!far){
      for(let x=left+.56;x<right-.16;x+=.6)
        box(lane,tileJoints,.016,.009,depth+.39,x,.038,(front+rear)/2);
      for(let d=.21;d<depth;d+=.59)
        box(lane,tileJoints,width-.018,.009,.013,cx,.038,-d);
      for(const d of [-1.5,-5.04,-10.65]){
        box(lane,grate,.38,.021,.30,left+.48,.047,d);
        for(let j=0;j<5;j++) box(lane,bronze,.017,.006,.256,left+.34+j*.067,.06,d);
      }
      for(let z=-.83;z>rear+.43;z-=1.22){
        box(lane,bronze,width-.06,.048,.055,cx,height-.037,z);
        for(const x of [left+1.07,right-.96])
          box(lane,warmLamp,.18,.031,.19,x,height-.055,z-.49);
      }
      box(lane,frame,.081,2.91,.36,left+.03,1.45,-9.62);
      box(lane,frame,.081,2.91,.36,left+.03,1.45,-5.91);
    }
    box(lane,shadow,width,.20,.22,cx,height-.21,rear);
    box(lane,grate,width-.12,2.80,.056,cx,1.42,rear+.122);
    if(!far){
      for(let i=0;i<7;i++)
        box(lane,stoneDark,.13,2.49,.051,left+.50+i*.687,1.29,rear+.172);
      box(lane,warmLamp,.1,.04,1.51,left+.87,2.89,rear+1.21);
      box(lane,warmLamp,.1,.04,1.51,right-.92,2.89,rear+1.21);
    }
    box(lane,black,2.50,.42,.14,cx,2.87,-.90);
    sign(lane,2.46,.39,cx,2.87,-.818,arrival);
    const jambLeft=doorZ-doorWidth/2, jambRight=doorZ+doorWidth/2;
    const walls=[[rear,jambLeft],[jambRight,-1.19]];
    for(const [a,b] of walls)
      box(lane,stone,.23,height,b-a,right+.078,height/2,(a+b)/2);
    box(lane,frame,.22,height-doorTop,doorWidth+.10,right+.079,(height+doorTop)/2,doorZ);
    box(lane,tile,3.7,.17,5.08,right+1.78,-.044,doorZ);
    box(lane,warmStore,3.70,.19,5.08,right+1.78,2.96,doorZ);
    box(lane,warmStore,.21,2.96,4.96,right+3.61,1.47,doorZ);
    for(const offset of [-2.48,2.48])
      box(lane,warmStore,3.70,2.96,.16,right+1.78,1.47,doorZ+offset);
    if(!far) for(let i=0;i<4;i++)
      box(lane,warmLamp,.24,.04,.22,right+1.95,2.838,doorZ-1.5+i);
    const portal=namedGroup("recessed_right_hand_sliding_door",lane);
    portal.position.set(right+.015,0,doorZ);
    portal.rotation.y=-Math.PI/2;
    for(const x of [-doorWidth/2,doorWidth/2])
      box(portal,bronze,.093,doorTop+.1,.167,x,doorTop/2,.039);
    box(portal,bronze,doorWidth+.13,.143,.18,0,doorTop,.039);
    box(portal,frame,doorWidth+.09,.021,.197,0,.043,.050);
    for(const side of [-1,1]){
      const panelX=side*(doorWidth/2+.285);
      box(portal,doorGlass,.58,doorTop-.25,.032,panelX,doorTop/2,.113);
      if(far) continue;
      box(portal,bronze,.033,doorTop-.12,.085,panelX-side*.28,doorTop/2,.144);
      box(portal,bronze,.033,doorTop-.12,.085,panelX+side*.28,doorTop/2,.144);
      box(portal,warmYellow,doorWidth*.5-.52,.049,.067,side*(doorWidth*.245+.38),2.76,.17);
    }
    box(portal,visor,4.52,.39,.24,0,2.967,.157);
    sign(portal,2.31,.383,0,2.963,.289,arrival);
    if(!far) for(const x of [-1.63,1.63]){
      box(portal,warmYellow,.81,.026,.06,x,3.012,.291);
      box(portal,warmYellow,.81,.026,.06,x,2.927,.292);
    }
    // The fittings of the shop behind the door belong to the two complete models.
    if(far) return;
    const mural = art(780,430,(ctx,w,h)=>{
      const background=ctx.createLinearGradient(0,0,0,h);
      background.addColorStop(0,"#243e2d");background.addColorStop(.75,"#355842");background.addColorStop(1,"#227687");
      ctx.fillStyle=background;ctx.fillRect(0,0,w,h);
      function frond(x,y,size,color,angle){
        ctx.save();ctx.translate(x,y);ctx.rotate(angle);
        for(let k=-2;k<=2;k++){
          const a=k*.37;
          ctx.save();ctx.rotate(a);ctx.beginPath();
          ctx.moveTo(0,0);ctx.quadraticCurveTo(-size*.26,-size*.45,0,-size);
          ctx.quadraticCurveTo(size*.20,-size*.4,0,0);ctx.fillStyle=color;ctx.fill();ctx.restore();
        }
        ctx.restore();
      }
      for(let i=0;i<30;i++)
        frond((167*i+13)%w,68+(73*i+24)%(h-62),48+(61*i)%100,
          ["#526f3d","#7e9b51","#9dae61","#466445"][i%4],-.50+((43*i)%90)/47);
      penguin(ctx,w*.77,h*.76,69);
      centered(ctx,"WELCOME",w*.46,h*.25,51,"#ffdf71");
      donkiWordmark(ctx,134,157,344,132,"#ffda53");
    });
    sign(portal,1.33,2.01,doorWidth/2+1.21,1.37,.158,mural);
    sign(portal,1.27,2.01,-doorWidth/2-1.16,1.37,.159,mural);
    const shopCounter=namedGroup("visible_store_entry_displays",lane);
    shopCounter.position.set(right+2.94,0,doorZ);
    shopCounter.rotation.y=-Math.PI/2;
    merchandise(shopCounter,-1.28,.018,.91,4);
    box(shopCounter,cream,3.64,.14,.33,.06,2.34,-.07);
    const returnDisplay=namedGroup("shop_display_return_wall",lane);
    returnDisplay.position.set(right+1.82,0,doorZ-2.17);
    merchandise(returnDisplay,-.92,.00,.92,3);
    box(returnDisplay,visor,2.81,.52,.11,0,2.06,-.07);
    sign(returnDisplay,2.70,.44,0,2.06,.012,banner);
  }
  buildEntrance();

  function roughConcrete(base,grain) {
    const texture=art(256,256,(ctx,w,h)=>{
      ctx.fillStyle=base;ctx.fillRect(0,0,w,h);
      let seed=193;
      const next=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
      for(let i=0;i<2250;i++){
        const color = next()>.6 ? "255,250,233" : "38,34,28";
        ctx.fillStyle=`rgba(${color},${next()*grain})`;
        ctx.fillRect(next()*w,next()*h,.35+next()*2.7,.35+next()*4.6);
      }
    });
    texture.wrapS=texture.wrapT=T.RepeatWrapping;
    texture.repeat.set(5,5);
    return mat(0xffffff,.88,{map:texture});
  }
  const wall = roughConcrete("#a6a69f",.14);
  const limestone = roughConcrete("#c7bda9",.13);
  const painted = roughConcrete("#c9ceca",.13);
  // The flats are rendered and scored into panels: a line at every storey and
  // upright joints between, as photographs of the flank walls show (2019, 2026).
  // The storey is this model's 2.65 m; the width of a panel is estimated from them.
  const towerWall = mat(0xffffff,.88,{map:wall.map});
  hk.masonry(towerWall,2.65,2.65,2);

  // Podium uses an open street-level arcade along Paterson and Great George;
  // the upper mass occupies the full footprint behind its setback.
  const frontEdge = storefront.position.x;
  const north = storefront.position.z + passage.left;
  const south = storefront.position.z + passage.right;
  const roomSouth = south+3.7;
  const backOfPassage = frontEdge+passage.depth;
  const innerDoorEnd = frontEdge-passage.doorZ-passage.doorWidth/2-.35;
  function lowerMass(west,east,minZ,maxZ) {
    box(podium,shadow,east-west,4.54,maxZ-minZ,(west+east)/2,2.25,(minZ+maxZ)/2);
  }
  lowerMass(-24.955,24.695,-38.18,north);
  lowerMass(backOfPassage,24.695,north,south);
  lowerMass(-24.955,innerDoorEnd,south,roomSouth);
  lowerMass(backOfPassage,24.695,south,roomSouth);
  lowerMass(-24.955,24.695,roomSouth,39.42);
  box(podium,limestone,53.1,11.23,81.45,-.61,10.14,-.13);
  box(podium,wall,51.43,2.52,79.18,-.32,17.04,-.11);
  box(podium,stoneDark,54.0,.27,81.6,-.45,18.43,-.07);
  box(podium,painted,48.4,.35,76.1,.15,18.67,0);
  for(const y of [5.04,9.52,12.89,16.15]){
    box(podium,cream,.22,.16,80.85,-27.22,y,-.18);
    box(podium,cream,51.50,.16,.21,-.62,y,40.60);
  }
  // The west entrance bay is a distinct pale finish above its original arch.
  box(podium,painted,.26,6.63,18.9,-27.34,11.55,-26.9);
  for(const y of [7.57,8.48]) box(podium,glazing,.35,.54,21.7,-27.57,y,-27.19);
  if(!far) for(let i=0;i<12;i++){
    const z=-38.5+i*1.92;
    box(podium,frame,.40,.55,.064,-27.58,8.48,z);
  }
  for(let col=0;col<14;col++){
    const z=-8.0+col*3.21;
    box(podium,stone,.83,4.54,.60,-26.98,2.27,z);
    box(podium,panes[col%panes.length],.088,2.69,2.75,-26.65,1.99,z+1.5);
    box(podium,black,.45,.56,2.91,-26.91,3.79,z+1.5);
    if(far) continue;
    box(podium,bronze,.24,.13,2.77,-26.82,3.40,z+1.5);
    box(podium,warmLamp,.46,.033,2.6,-26.94,3.484,z+1.5);
  }
  for(let col=0;col<13;col++){
    const x=-14.7+col*3.02;
    box(podium,stone,.55,4.50,.72,x,2.25,40.04);
    box(podium,panes[(col+2)%panes.length],2.70,2.70,.082,x+1.50,1.96,39.54);
    box(podium,black,2.60,.64,.40,x+1.50,3.82,39.81);
  }

  const westGlass = namedGroup("paterson_glazed_commercial_frontage",podium);
  westGlass.position.set(-27.46,0,18.07);
  westGlass.rotation.y=-Math.PI/2;
  box(westGlass,shadow,38.7,8.23,.18,0,8.87,.125);
  for(let col=0;col<16;col++){
    const x=(col-7.5)*2.38;
    box(westGlass,col%5===1?glazing:tinted,2.28,7.76,.072,x,8.81,.233);
    if(far) continue;
    box(westGlass,frame,.096,8.04,.16,x-1.17,8.84,.283);
    for(const y of [6.1,9.04,11.94])
      box(westGlass,bronze,2.32,.08,.15,x,y,.289);
  }
  for(const [x,color] of [[.4,0x1c4366],[10.9,0x344632]]){
    box(westGlass,mat(color,.69),5.7,7.45,.17,x,8.57,.34);
    sign(westGlass,5.46,2.05,x,10.71,.437,plazaLogo);
    if(!far) for(let i=0;i<3;i++) box(westGlass,stone,.9+i*.45,.34,.055,x,7.45+i*.71,.455);
  }

  // Street junction as a separate local scene: glazed canopy, corner display,
  // stair from the pavement and the external upper passage along Great George.
  const stairN=23,stairW=4.3;
  for(let i=0;i<stairN;i++){
    const y=.177*(i+1);
    box(corner,walkDark,stairW,y,.31,0,y/2,.73-i*.285);
    if(!far) box(corner,cream,stairW,.029,.061,0,y+.012,.875-i*.285);
  }
  box(corner,bronze,4.7,.30,2.5,0,4.01,-6.68);
  if(!far) for(const x of [-2.19,2.19]){
    line(corner,black,v(x,.87,1.0),v(x,4.93,-5.76),.039,.039,true);
    for(let i=0;i<7;i++) line(corner,frame,v(x,i*.55,.9-i*1.04),v(x,.84+i*.61,.9-i*1.04),.028,.028,true);
  }
  box(corner,shadow,8.38,3.7,2.23,-.02,6.12,-.55);
  box(corner,black,8.6,.18,.31,0,8.06,.65);
  sign(corner,8.13,3.54,0,6.16,.59,display);
  const displaySide = namedGroup("display_paterson_return",corner);
  displaySide.position.set(-4.24,6.18,-1.38);
  displaySide.rotation.y=-Math.PI/2;
  sign(displaySide,3.3,3.45,0,0,0,plazaLogo);
  for(let i=-4;i<=4;i++){
    const x=i*.91;
    line(corner,frame,v(x,9.06,-2.1),v(x,8.61,1.83),.105,.22);
    box(corner,tinted,.85,.1,3.91,x,8.99,-.047);
  }
  box(corner,frame,8.45,.17,.19,0,8.61,1.93);
  for(const x of [24.2,43.20]){
    box(corner,stoneDark,8.25,3.75,.245,x,9.28,-.09);
    sign(corner,7.96,3.47,x,9.28,.052,plazaLogo);
  }
  for(const x of [8,22]){
    box(corner,shadow,9.82,1.14,.091,x,11.62,.457);
    box(corner,bronze,9.5,1.06,.5,x,13.38,.27);
    sign(corner,8.98,.94,x,13.38,.535,banner);
  }
  box(corner,stone,15.5,.25,.74,5.6,15.39,.45);
  box(corner,shadow,13.0,1.42,.18,5.8,14.75,.116);
  if(!far) for(let i=0;i<9;i++) box(corner,bronze,13.12,.04,.26,5.8,14.11+i*.16,.205);
  const sideFascia=art(688,140,(ctx,w,h)=>{
    ctx.fillStyle="#282523";ctx.fillRect(0,0,w,h);
    centered(ctx,"PEARL CITY MANSION",w*.5,h*.52,55,"#eee6d0",750);
  });
  sign(corner,6.2,.49,6.21,3.76,.067,sideFascia);
  const skywalk=namedGroup("great_george_upper_walkway",corner);
  box(skywalk,limestone,42.6,.42,2.19,25,4.27,1.16);
  for(let i=0;i<12;i++){
    const x=4.3+i*3.48;
    box(skywalk,glazing,3.29,.75,.077,x,4.88,2.24);
    if(!far) line(skywalk,frame,v(x-1.67,4.43,2.28),v(x-1.67,5.33,2.28),.045);
  }
  if(!far) box(skywalk,frame,42.9,.081,.094,25,5.29,2.30);

  // Repeating residential modules above the retail podium.
  function residentialWing(name,a,b,c,d,floors,offset=0) {
    const wing=namedGroup(name,towers);
    const width=b-a,depth=d-c,base=18.5+offset, level=2.65, crown=base+floors*level;
    box(wing,towerWall,width,crown-base,depth,(a+b)/2,(base+crown)/2,(c+d)/2);
    box(wing,stoneDark,width+.34,.36,depth+.42,(a+b)/2,crown+.18,(c+d)/2);
    box(wing,painted,width-1,.29,depth-1,(a+b)/2,crown+.55,(c+d)/2);
    for(let i=0;i<Math.floor(width/4.65);i++)
      box(wing,cream,1.56,1.65,1.78,a+2.0+i*4.65,crown+1.05,(c+d)/2);
    for(const outward of [-1,1]){
      const bandCount=Math.floor(depth/3.84), bay=depth/bandCount;
      const x=outward<0?a:b;
      for(let col=0;col<bandCount;col++){
        const z=c+bay*(col+.51);
        box(wing,painted,.38,crown-base,.37,x+outward*.12,(base+crown)/2,z-bay*.465);
        for(let floor=0;floor<floors;floor++){
          const y=base+floor*level+.91;
          const color=panes[(col*7+floor*5+Math.floor(floor/7))%panes.length];
          box(wing,color,.073,1.002,bay*.62,x+outward*.072,y,z);
          // From afar a window is its pane; reveal, sill, frame and air conditioner come with the close models.
          if(far) continue;
          box(wing,shadow,.051,1.18,bay*.69,x+outward*.034,y,z);
          box(wing,painted,.155,.075,bay*.71,x+outward*.127,y-.54,z);
          for(const panel of [-1,1]) box(wing,frame,.091,1.084,.041,x+outward*.114,y,z+panel*bay*.106);
          if((floor*7+col*11)%13<5){
            const az=z+bay*.29;
            box(wing,whiteTint,.31,.40,.50,x+outward*.31,y-.43,az);
            box(wing,frame,.045,.27,.36,x+outward*.48,y-.43,az);
          }
        }
      }
      const zz=outward<0?c:d,n=Math.floor(width/3.86),step=width/n;
      for(let col=0;col<n;col++){
        const x0=a+step*(col+.5);
        box(wing,painted,.34,crown-base,.38,x0-step*.46,(crown+base)/2,zz+outward*.14);
        for(let floor=0;floor<floors;floor++){
          const y=base+floor*level+.97;
          box(wing,panes[(col*3+floor*5)%panes.length],step*.62,1.08,.09,x0,y,zz+outward*.074);
          if(far) continue;
          box(wing,painted,step*.69,.07,.19,x0,y-.571,zz+outward*.126);
          box(wing,frame,.048,1.08,.11,x0,y,zz+outward*.131);
        }
      }
    }
    return crown;
  }
  residentialWing("block_a_south",-20.61,-4.70,2.25,40.46,26);
  residentialWing("block_b_paterson",-20.73,-4.92,-37.73,2.19,26);
  residentialWing("block_c_east",-4.85,23.34,-29.03,-12.79,33);
  for(const [x,z,w,d] of [[-7.3,-7.6,5.9,9.8],[13.8,20.3,12.5,13.2],[17.9,-34.5,8.0,5.2]]){
    box(towers,wall,w,2.31,d,x,19.75,z);
    box(towers,cream,w+.26,.23,d+.28,x,21.02,z);
  }

  // Only the immediately adjacent pavement and junction are part of the display.
  box(street,walk,5.76,.28,81.62,-30.36,-.11,-.16);
  box(street,walk,54.7,.28,5.95,-.15,-.11,43.48);
  box(street,curb,.34,.19,84.00,-33.37,-.026,1.08);
  box(street,curb,53.9,.23,.34,-.12,-.031,46.27);
  // The two pavements meet at the junction. This corner was left open, with the
  // signal post standing over the gap. Its kerb is drawn square; the real radius is not measured.
  box(street,walk,5.74,.28,5.805,-30.37,-.11,43.5525);
  box(street,curb,.34,.19,3.36,-33.37,-.026,44.76);
  box(street,curb,6.47,.23,.34,-30.305,-.031,46.27);
  box(street,road,8.47,.134,94.4,-37.54,-.10,1.97);
  box(street,road,69.4,.14,10.85,-9.0,-.10,51.55);
  for(let i=0;i<12;i++){
    box(street,roadYellow,3.9,.012,.315,-14.0+i*2.08,-.014,49.46);
    box(street,roadYellow,.34,.012,4.72,-36.5+i*.50,-.013,38.65);
  }
  for(const dx of [-.04,.40]){
    box(street,roadYellow,.113,.012,77.7,-33.83+dx,-.017,-.67);
    box(street,roadYellow,46.1,.012,.115,-1.8,-.015,46.7+dx);
  }
  if(!far) for(const [a,b] of [[23.4,37.82],[-31.38,-21.0]]){
    for(let z=a;z<=b;z+=2.06)
      line(street,frame,v(-32.18,.071,z),v(-32.18,1.04,z),.032,.032,true);
    for(const y of [.39,.97]) line(street,bronze,v(-32.19,y,a),v(-32.19,y,b),.034,.036,true);
  }
  function trafficSignal(x,z) {
    line(street,frame,v(x,.09,z),v(x,4.41,z),.078,.078,true);
    box(street,black,.34,.95,.29,x,3.86,z+.17);
    if(far) return;
    for(let i=0;i<3;i++){
      const col=[red,roadYellow,plant[2]][i];
      const lens=new T.CircleGeometry(.103,16);
      mesh(street,lens,col,x,4.16-i*.29,z+.326);
      box(street,black,.25,.065,.15,x,4.27-i*.29,z+.34);
    }
    box(street,bronze,.36,.53,.32,x,1.40,z);
  }
  trafficSignal(-32.5,42.45);
  trafficSignal(-11.1,45.84);
  const treeGeometry=new T.IcosahedronGeometry(1,far?0:1);
  for(const [x,z] of [[-31.0,-13.7],[-31.35,19.8],[11.8,43.57]]){
    box(street,stoneDark,1.18,.12,1.24,x,.08,z);
    line(street,bark,v(x,.13,z),v(x,4.6,z+.29),.102,.102,true);
    for(let j=0;j<23;j++){
      const angle=j*2.39996;
      const ring=.52+(j*13%17)/13;
      const top=v(x+Math.cos(angle)*ring,4.08+(j*7%13)/6,z+.2+Math.sin(angle)*ring*.86);
      if(j<6) line(street,bark,v(x,2.9+j*.29,z+.12),top,.043,.039,true);
      const leaf=.43+(j*3%8)*.068;
      place(street,treeGeometry,plant[j%4],top,[leaf*1.16,leaf*.89,leaf]);
    }
  }

  for(const {group,geometry,material,matrices} of batch.values()){
    const cloud=new T.InstancedMesh(geometry,material,matrices.length);
    for(const [i,matrix] of matrices.entries()) cloud.setMatrixAt(i,matrix);
    cloud.computeBoundingBox();
    group.add(cloud);
  }
  // The wide road under the street views exists only in the viewer. On the map the
  // base map draws Paterson Street and Great George Street.
  if(onMap) root.userData.setStreetCloseup=()=>{};
  else{
    const studioRoad=mesh(root,new T.PlaneGeometry(225,225),road,0,-.044,0);
    studioRoad.rotation.x=-Math.PI/2;
    studioRoad.visible=false;
    studioRoad.name="studio_only_road_extension";
    root.userData.setStreetCloseup=enabled=>{studioRoad.visible=enabled;};
  }
  root.userData.donkiSpec={arch,passage,levels:[1,2,3,4],block:"22–36 Paterson Street",
    focus:{arch:[-27.16,5.08,-27.20],entrance:[-20.62,1.63,-32.91],corner:[-23.0,6.3,37.2]}};
  // Street-level viewer cameras; the studio road shows under every view but the orbit.
  const focus=root.userData.donkiSpec.focus;
  root.userData.detailViews={
    arch:{target:focus.arch,theta:-1.41,phi:1.65,distance:30,fieldOfView:42,mobile:{distance:34}},
    entrance:{target:focus.entrance,theta:-2.57,phi:1.585,distance:5.35,fieldOfView:53,mobile:{distance:5.95}},
    corner:{target:focus.corner,theta:-.73,phi:1.62,distance:38,fieldOfView:46},
  };
  root.userData.setPreviewView=view=>root.userData.setStreetCloseup(view!=="orbit");
  return root;
};
