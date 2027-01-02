// Close exterior ("mapExterior") and single-model viewer share identical Blender 5.2.6 LTS
// sculpted neoclassical granite, Edwardian cast-iron & natural coastal granite boulder geometries,
// HK_PROPS.garden woodland, north conifers & rounded hydrangea/impatiens flower domes, 3D pinnate
// palms in stone planters, HK_PROPS.roadside fittings, 100% photo-verified verbatim signage,
// colonnade lanterns & café tables, and (viewer-only) planar-reflective Stanley Bay sea.
window.murrayHouseDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,emit,box,tube,beam,edge,body,base,roof,ground}=kit;
  const {
    onMap,atlas,graniteAshlar,graniteCol,graniteTrim,ironDark,mahogany,timberDark,
    bpIron,steelLight,warmGlow,nightLampGlass,waterG,Y,
    mhX0,mhX1,mhZ1,eastCols,bpAngle,bpPt
  }=ctx;

  // Apply metre-scale GLSL weathered granite, triplanar boulder, barrel-tile & basemap-fade surfaces first
  const surf=window.murrayHouseSurfaces(kit,ctx);

  // Instantiate ALL 11 reproducible Blender 5.2.6 LTS mesh factories (ZERO distant leakage!)
  const doricGeo=window.mhDoricColumn(T);
  const ionicGeo=window.mhIonicColumn(T);
  const railGeo=window.mhRailing(T);
  const chimneyGeo=window.mhChimney(T);
  const urnGeo=window.mhUrn(T);
  const bpColGeo=window.bpIronColumn(T);
  const bpArchGeo=window.bpSpandrelArch(T);
  const bpTrussGeo=window.bpArchTruss(T);
  const boulderGeo=window.mhStanleyBoulder(T);
  const wedgeGeo=window.mhStanleyWedge(T);
  const outcropGeo=window.mhStanleyOutcrop(T);
  const rockGeos=[boulderGeo,wedgeGeo,outcropGeo];

  // Turned classical double-bellied granite vase baluster LatheGeometry for East staircase balustrade (32.jpg!)
  const balusterGeo=new T.LatheGeometry([
    [0.095,0.00],[0.095,0.09],[0.068,0.13],[0.056,0.19],[0.092,0.34],
    [0.098,0.44],[0.082,0.56],[0.052,0.70],[0.062,0.80],[0.084,0.89],
    [0.092,0.92],[0.092,1.00]
  ].map(([r,y])=>new T.Vector2(r,y)),12);

  // Flared Victorian green bell lamp hood & frosted downward glass bell shade (32.jpg!)
  const bellHoodGeo=new T.LatheGeometry([
    [0.03,0.22],[0.07,0.18],[0.16,0.11],[0.27,0.02],[0.29,0.00]
  ].map(([r,y])=>new T.Vector2(r,y)),12);
  const bellGlassGeo=new T.LatheGeometry([
    [0.14,0.00],[0.18,-0.08],[0.15,-0.20],[0.10,-0.27],[0.02,-0.30]
  ].map(([r,y])=>new T.Vector2(r,y)),12);

  const lampGreen=mat(0x1b4231,.42,.34);
  const lifebuoyRed=mat(0xc83228,.54,.06);
  const binOrange=mat(0xd85c1e,.50,.08);
  const benchWood=mat(0xa88254,.68,.03);       // pale honey-wood bench slats matching 40.jpg!
  const beaconWhite=mat(0xedece6,.58,.06);
  const soilDark=mat(0x3a3228,.98,0);
  const rattanMat=mat(0x7d6245,.82,.02);
  const marbleTop=mat(0xd4d2cc,.32,.06);
  const glassRailMat=new T.MeshStandardMaterial({color:0xb8cfd6,roughness:0.10,metalness:0.12,transparent:true,opacity:0.34,depthWrite:false,side:T.DoubleSide});

  const urnSpots=[];

  // Permanent signage canvas plate helper
  function signPlate(parent,x,y,z,rotY,w,h,paint,rough=.46,metalness=.18,dep=0.04,rotX=0,res=512){
    const tex=hk.canvas(res,Math.max(128,Math.round(res*h/w)),paint);
    const m=new T.MeshStandardMaterial({map:tex,roughness:rough,metalness});
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,dep),m);
    mesh.position.set(x,y,z);
    mesh.rotation.order="YXZ";
    mesh.rotation.y=rotY;
    mesh.rotation.x=rotX;
    mesh.castShadow=mesh.receiveShadow=true;
    parent.add(mesh);
    return mesh;
  }

  // Blender sculpted instancing hooks (mounted identically in mapExterior & viewer!)
  function addDoric(parent,material,x,y,z,scaleR,h,rotY=0){
    emit(parent,material,doricGeo,x,y,z,scaleR,h/3.80,scaleR,rotY);
  }
  function addIonic(parent,material,x,y,z,scaleR,h,rotY=0){
    emit(parent,material,ionicGeo,x,y,z,scaleR,h/3.75,scaleR,rotY);
  }
  function addRailing(parent,material,x,y,z,span,rotY=0,rotZ=0){
    const mesh=new T.Mesh(railGeo,material);
    mesh.position.set(x,y,z);
    mesh.rotation.order="YXZ";
    mesh.rotation.y=rotY;
    mesh.rotation.z=rotZ;
    mesh.scale.set(span/3.0,1,1);
    mesh.castShadow=mesh.receiveShadow=true;
    parent.add(mesh);
  }
  function addRailingInst(parent,material,x,y,z,span,rotY=0){
    emit(parent,material,railGeo,x,y,z,span/3.0,1,1,rotY);
  }
  function addChimney(parent,material,x,y,z,rotY=0,scale=1.0){
    emit(parent,material,chimneyGeo,x,y,z,scale,scale,scale,rotY);
  }
  function addUrn(parent,material,x,y,z,scale=1.0,withFlowers=true){
    emit(parent,material,urnGeo,x,y,z,scale,scale,scale,0);
    if(withFlowers) urnSpots.push([x,y+0.72*scale,z,scale]);
  }
  function addVaseBaluster(parent,material,x,y,z,h=0.67){
    emit(parent,material,balusterGeo,x,y,z,1,h,1,0);
  }
  function addBpCol(parent,material,x,y,z,h=3.82,rotY=0){
    emit(parent,material,bpColGeo,x,y,z,1,h/3.82,1,rotY);
  }
  function addBpArch(parent,material,x,y,z,span,rotY=0,scaleY=1.0){
    emit(parent,material,bpArchGeo,x,y,z,span/3.10,scaleY,1,rotY);
  }
  function addBpTruss(parent,material,x,y,z,rotY=0,scaleY=1.0){
    emit(parent,material,bpTrussGeo,x,y,z,1,scaleY,1,rotY);
  }
  function addRock(parent,kind,material,x,y,z,sx,sy,sz,quat){
    emit(parent,material,rockGeos[kind%3],x,y,z,sx,sy,sz,quat);
  }

  let waterRig=null;

  function addSiteDetails(){
    // ------------------------------------------------------------------
    // 1. PERMANENT HERITAGE SIGNAGE (100% PHOTO-VERIFIED VERBATIM — ZERO INVENTED TEXT!)
    // ------------------------------------------------------------------

    // (a) Blake Pier at Stanley entrance granite monolith slender wide-spaced 3D satin metallic lettering (02.jpg!)
    const signA=bpPt(-61.08, -2.55, 0), signB=bpPt(-61.08, -6.15, 0);
    const signEdge=edge([signA[0],signA[2]],[signB[0],signB[2]]);
    {
      const tex=hk.canvas(1024,448,(c,w,h)=>{
        c.clearRect(0,0,w,h);
        c.textAlign="center";c.textBaseline="middle";
        // Slender regular-weight wide-spaced dimensional metallic bronze-grey lettering with crisp cast shadow & specular rim (02.jpg!)
        c.font="400 62px 'Noto Sans TC','PingFang HK',sans-serif";
        c.fillStyle="rgba(18,16,13,0.68)";
        c.fillText("赤   柱   卜   公   碼   頭",w/2+5,h*0.34+6);
        c.fillStyle="#737168";
        c.fillText("赤   柱   卜   公   碼   頭",w/2-1,h*0.34-1);
        c.fillStyle="#45433c";
        c.fillText("赤   柱   卜   公   碼   頭",w/2,h*0.34);

        c.font="400 42px 'Helvetica Neue','Trebuchet MS',Arial,sans-serif";
        c.fillStyle="rgba(18,16,13,0.62)";
        c.fillText("BLAKE   PIER   AT   STANLEY",w/2+4,h*0.64+5);
        c.fillStyle="#76746b";
        c.fillText("BLAKE   PIER   AT   STANLEY",w/2-1,h*0.64-1);
        c.fillStyle="#48463f";
        c.fillText("BLAKE   PIER   AT   STANLEY",w/2,h*0.64);
      });
      const mSign=new T.MeshStandardMaterial({map:tex,transparent:true,alphaTest:0.06,roughness:.34,metalness:.62,polygonOffset:true,polygonOffsetFactor:-2});
      const p0=signEdge.pt(0,Y.prom+1.65,0.035);
      const pl=new T.Mesh(new T.PlaneGeometry(3.48,1.52),mSign);
      pl.position.set(p0[0],p0[1],p0[2]);
      pl.rotation.y=signEdge.r;
      body.add(pl);
    }

    // (b) Murray House NE corner granite hydrangea planter, twin dark louver vents, frameless glass balustrade,
    //     speech-bubble blue "MURRAY HOUSE" sign & crisp WHITE dimensional "Stanley Plaza" sign (01.jpg, 18.jpg!)
    const bedX=mhX1+3.25, bedZ=mhZ1-3.4;
    box(ground,graniteAshlar,bedX,Y.prom+0.55,bedZ,2.45,1.10,6.60);
    box(ground,graniteTrim,bedX,Y.prom+1.14,bedZ,2.62,0.08,6.78);
    box(ground,soilDark,bedX,Y.prom+1.205,bedZ,2.18,0.04,6.25);
    // Twin dark recessed louvered metal vents visible on BOTH North (+X) and East (+Z) granite planter faces (01.jpg!)
    for(const dz of [-1.75, 1.75]) box(ground,ironDark,bedX+1.24,Y.prom+0.64,bedZ+dz,0.06,0.26,0.62);
    for(const dx of [-0.55, 0.55]) box(ground,ironDark,bedX+dx,Y.prom+0.64,bedZ+3.31,0.56,0.26,0.06);

    // Frameless tinted architectural glass balustrade immediately behind the NE hydrangea planter (01.jpg right!)
    {
      const gbX=bedX-1.18, gbZ=bedZ-0.3;
      box(ground,steelLight,gbX,Y.prom+1.24,gbZ,0.08,0.10,5.60);
      const gPane=new T.Mesh(new T.BoxGeometry(0.03,1.12,5.55),glassRailMat);
      gPane.position.set(gbX,Y.prom+1.84,gbZ);
      ground.add(gPane);
      for(const dz of [-2.6, -0.85, 0.85, 2.6])
        box(ground,steelLight,gbX,Y.prom+1.78,gbZ+dz,0.06,1.16,0.05);
    }

    // Speech-bubble shaped teal-blue "MURRAY HOUSE" sign + crisp WHITE dimensional "Stanley Plaza" sign at its lower-left (01.jpg, 18.jpg!)
    const signRot=pi/2-0.52;
    const mhDiscTex=hk.canvas(384,384,(c,w,h)=>{
      c.fillStyle="#1e5676";c.fillRect(0,0,w,h);
      c.strokeStyle="#62a4c8";c.lineWidth=8;
      c.beginPath();c.arc(w/2,h/2,w*0.46,0,Math.PI*2);c.stroke();
      c.fillStyle="#f4f8fa";c.textAlign="center";c.textBaseline="middle";
      c.font="700 58px 'Helvetica Neue',Arial,sans-serif";
      c.fillText("MURRAY",w/2,h*0.42);
      c.fillText("HOUSE",w/2,h*0.60);
    });
    const mhDiscFaceMat=new T.MeshStandardMaterial({map:mhDiscTex,roughness:.32,metalness:.24});
    const mhRimMat=mat(0x1a4b68,.38,.26);
    const discG=new T.Group();
    discG.position.set(bedX+0.55,Y.prom+2.00,bedZ+2.05);
    discG.rotation.y=signRot;
    const rim=new T.Mesh(new T.CylinderGeometry(0.56,0.56,0.09,28),mhRimMat);
    rim.rotation.x=pi/2;
    const fFront=new T.Mesh(new T.CircleGeometry(0.55,28),mhDiscFaceMat);
    fFront.position.z=0.047;
    const fBack=new T.Mesh(new T.CircleGeometry(0.55,28),mhDiscFaceMat);
    fBack.position.z=-0.047;fBack.rotation.y=pi;
    // Lower-left speech-bubble pointer tail matching 01.jpg & 18.jpg!
    const tail=new T.Mesh(new T.ConeGeometry(0.20,0.40,4),mhRimMat);
    tail.position.set(-0.34,-0.46,0);
    tail.rotation.z=2.35;
    discG.add(rim,fFront,fBack,tail);
    body.add(discG);
    box(body,ironDark,bedX+0.55,Y.prom+1.44,bedZ+2.05,0.09,0.58,0.12,signRot);

    // Crisp WHITE dimensional "Stanley Plaza" sign clearly visible at bottom-left of blue bubble (01.jpg, 18.jpg!)
    {
      const spTex=hk.canvas(384,192,(c,w,h)=>{
        c.clearRect(0,0,w,h);
        c.textAlign="left";c.textBaseline="middle";
        c.font="700 66px 'Helvetica Neue',Arial,sans-serif";
        c.fillStyle="rgba(16,24,30,0.68)";
        c.fillText("Stanley",22,h*0.34+4);
        c.fillText("Plaza",22,h*0.74+4);
        c.fillStyle="#f4f8fa";
        c.fillText("Stanley",18,h*0.34);
        c.fillText("Plaza",18,h*0.74);
      });
      const spMat=new T.MeshStandardMaterial({map:spTex,transparent:true,alphaTest:0.08,roughness:.30,metalness:.14,side:T.DoubleSide});
      // Mount slightly forward & lower-left of the blue disc along the exact same facing plane so 01-r2.jpg & 18-r2.jpg show it crisply!
      const spG=new T.Group();
      spG.position.set(bedX+0.55,Y.prom+1.46,bedZ+2.05);
      spG.rotation.y=signRot;
      const spBack=new T.Mesh(new T.BoxGeometry(0.92,0.44,0.04),mat(0x203542,.42,.25));
      spBack.position.set(-0.78,0.04,0.02);
      const spFront=new T.Mesh(new T.PlaneGeometry(0.96,0.48),spMat);
      spFront.position.set(-0.78,0.04,0.046);
      const spRear=new T.Mesh(new T.PlaneGeometry(0.96,0.48),spMat);
      spRear.position.set(-0.78,0.04,-0.006);spRear.rotation.y=pi;
      spG.add(spBack,spFront,spRear);
      body.add(spG);
    }

    // (c) Borderless brushed silver-grey house number plaque ("23 佳美道 美利樓 / Carmel Road, Murray House / 赤柱廣場 Stanley Plaza", 32.jpg!)
    signPlate(body,16.695,Y.prom+1.06,mhZ1+4.57,pi/2,0.72,0.72,(c,w,h)=>{
      c.fillStyle="#c9cdd0";c.fillRect(0,0,w,h);
      // Subtle brushed anodized aluminum horizontal sheen & 4 tiny corner mounting screw dots (ZERO blue outer border!)
      c.fillStyle="rgba(255,255,255,0.09)";
      for(let y=0;y<h;y+=6) c.fillRect(0,y,w,2);
      c.fillStyle="#787e84";
      for(const [sx,sy] of [[24,24],[w-24,24],[24,h-24],[w-24,h-24]]){
        c.beginPath();c.arc(sx,sy,5,0,Math.PI*2);c.fill();
      }
      c.fillStyle="#244f82";c.textAlign="center";c.textBaseline="middle";
      c.font="700 32px 'Noto Sans TC',sans-serif";
      c.fillText("佳美道 美利樓",w/2,h*0.13);
      c.font="600 25px Arial,sans-serif";
      c.fillText("Carmel Road, Murray House",w/2,h*0.24);
      c.font="700 176px 'Trebuchet MS',sans-serif";
      c.fillText("23",w/2,h*0.54);
      c.textAlign="left";
      c.font="700 32px 'Noto Sans TC',sans-serif";
      c.fillText("赤柱廣場",w*0.10,h*0.81);
      c.font="600 24px Arial,sans-serif";
      c.fillText("Stanley Plaza",w*0.10,h*0.91);
    },.34,.42,0.025);

    // (d) Glossy Bevelled 2001 Black Granite Opening Plaque with 8-petal Housing Authority Emblem & Honorific Space (31.jpg!)
    {
      const px=eastCols[15], py=Y.podium+1.65, pz=mhZ1+0.022;
      // Bevelled glossy polished black granite backing rim
      box(body,mat(0x0c0e11,.08,.32),px,py,pz-0.012,1.10,0.79,0.036);
      signPlate(body,px,py,pz+0.010,0,1.03,0.72,(c,w,h)=>{
        // Glossy reflective black granite base with subtle diagonal reflected sky/arcade gleam (31.jpg!)
        const grad=c.createLinearGradient(0,0,w,h);
        grad.addColorStop(0,"#151c24");
        grad.addColorStop(0.32,"#0d1116");
        grad.addColorStop(0.58,"#1c2732");
        grad.addColorStop(1,"#0a0d11");
        c.fillStyle=grad;c.fillRect(0,0,w,h);
        // Subtle reflected highlight band mimicking polished black granite sheen
        c.fillStyle="rgba(165,195,220,0.07)";
        c.beginPath();c.moveTo(w*0.08,0);c.lineTo(w*0.42,0);c.lineTo(w*0.18,h);c.lineTo(0,h);c.closePath();c.fill();
        c.strokeStyle="#d9b75c";c.lineWidth=7;c.strokeRect(24,24,w-48,h-48);
        c.fillStyle="#e4c56e";c.textAlign="center";c.textBaseline="middle";
        const ex=w*0.36;
        c.font="600 20px Georgia,serif";
        c.fillText("This plaque was unveiled by",ex,h*0.18);
        c.font="700 22px Georgia,serif";
        c.fillText("MR TONY J A MILLER, JP",ex,h*0.27);
        c.font="600 19px Georgia,serif";
        c.fillText("Director of Housing",ex,h*0.36);
        c.font="600 17px Georgia,serif";
        c.fillText("to commemorate the opening of the reconstructed",ex,h*0.45);
        c.font="700 24px Georgia,serif";
        c.fillText("MURRAY HOUSE",ex,h*0.54);
        c.font="600 20px Georgia,serif";
        c.fillText("in Stanley on 2 April 2001",ex,h*0.64);
        // Authentic 8-petal geometric Hong Kong Housing Authority floral rosette emblem above credit (31.jpg!)
        const rx=w*0.52, ry=h*0.745, rr=12;
        c.fillStyle="#e4c56e";
        for(let p=0;p<8;p++){
          const ang=p*Math.PI/4;
          c.save();c.translate(rx+Math.cos(ang)*rr*0.68,ry+Math.sin(ang)*rr*0.68);c.rotate(ang);
          c.beginPath();c.ellipse(0,0,5.2,2.6,0,0,Math.PI*2);c.fill();c.restore();
        }
        c.fillStyle="#0e1217";c.beginPath();c.arc(rx,ry,4.2,0,Math.PI*2);c.fill();
        c.strokeStyle="#e4c56e";c.lineWidth=2;c.beginPath();c.arc(rx,ry,4.2,0,Math.PI*2);c.stroke();

        c.fillStyle="#e4c56e";
        c.font="700 19px 'Noto Sans TC',serif";
        c.fillText("香港房屋委員會",rx,h*0.825);
        c.font="600 17px Arial,sans-serif";
        c.fillText("Hong Kong Housing Authority",rx,h*0.885);
        // Right vertical Chinese inscription with authentic honorific space (挪抬) between 啟用 and 荷蒙 (31.jpg!)
        const cols=["美利樓於赤柱重建落成啟用荷蒙","房屋署署長苗學禮","親臨揭幕","是以刊石昭銘其盛","二零零一年四月二日"];
        c.font="600 20px 'Noto Serif TC',serif";
        cols.forEach((line,ci)=>{
          const lx=w*0.905-ci*33;
          const y0=ci===4?h*0.31:h*0.145;
          for(let ri=0;ri<line.length;ri++){
            const rowSlot=(ci===0&&ri>=12)?(ri+1):ri;
            c.fillText(line[ri],lx,y0+rowSlot*22.5);
          }
        });
      },.08,.26,0.018,0,768);
    }

    // (e) Yellow Pier Side Notice Board — ZERO unverified text! Pure graphic yellow panel + non-text rule bars (17.jpg!)
    for(const side of [-1, 1]){
      const npA=bpPt(side>0?-6.2:-8.6, side*7.02, 0), npB=bpPt(side>0?-8.6:-6.2, side*7.02, 0);
      const ne=edge([npA[0],npA[2]],[npB[0],npB[2]]);
      const tex=hk.canvas(256,192,(c,w,h)=>{
        c.fillStyle="#e0bc24";c.fillRect(0,0,w,h);
        c.strokeStyle="#20201c";c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);
        // Non-text schematic header & bilingual column bands matching the 59×41 px distant yellow board in 17.jpg
        c.fillStyle="#22221e";
        c.fillRect(36,24,70,12);
        c.fillRect(154,24,58,12);
        c.fillStyle="rgba(26,26,24,0.68)";
        for(let row=0;row<7;row++){
          const yy=52+row*17;
          c.fillRect(20,yy,98-(row%3)*12,5);
          c.fillRect(136,yy,94-(row%2)*10,5);
        }
      });
      const nm=new T.MeshStandardMaterial({map:tex,roughness:.52,metalness:.08});
      ne.panel(body,nm,0,Y.pierDeck-0.78,0.05,2.05,1.32,0.05);
    }

    // ------------------------------------------------------------------
    // 2. HK_PROPS.garden WOODLAND, TALL HERO CANOPY, NORTH CONIFERS & ROUNDED FLOWER DOMES!
    // ------------------------------------------------------------------
    const G=window.HK_PROPS.garden({group:ground,seed:"murray-house"});

    // Exact ground height helper matching murray-house.js broad wooded plateau (EVERY trunk sunk firmly underground!)
    const hillY=(x,z)=>{
      if(onMap) return Y.prom*Math.max(0.18,1-Math.max(0,(-z-15.5)/10));
      if(z<-15.5){
        let h;
        if(z>=-18.2) h=Y.prom+1.75*(-z-15.5)/2.7;
        else if(z>=-22.2) h=Y.prom+1.75;
        else h=(Y.prom+1.75)*Math.max(0.05,1-(-z-22.2)/5.2);
        const sideDrop=x<-45.5?Math.max(0.12,1-(-x-45.5)/10.0):(x>30.0?Math.max(0.32,1-(x-30.0)/11.0):1);
        return h*sideDrop;
      }
      return x<-47.5?Y.prom*Math.max(0.12,1-(-x-47.5)/7.5):Y.prom;
    };

    // (a) Multi-layered Ma Hang Park woodland covering West & SW headland + slope-cascading shrubs/ferns (274°, 319°, 229°!)
    const woodland=[
      [-37.5, 4.2, 9.0, "olive",   7.2, 1],
      [-46.5, 5.2, 8.6, "big",     6.8, 2],
      [-44.8,-11.5,9.8, "olive",   7.8, 3],
      [-48.8,-7.2, 9.0, "airy",    7.2, 4],
      [-35.5,-16.5,9.4, "big",     7.4, 5],
      [-37.5,-19.8,10.2,"olive",   8.2, 6],
      [-28.5,-20.0,9.6, "feather", 7.8, 7],
      [-11.5,-19.8,10.0,"olive",   8.0, 8],
      [ -2.0,-20.0,9.4, "big",     7.6, 9],
      [ 22.5,-19.6,9.2, "airy",    7.4, 10],
      [ 30.2,-17.5,8.6, "olive",   6.8, 11],
      [ 27.5,-15.2,7.2, "shrub",   5.2, 12],
      [-42.0, 9.8, 6.4, "shrub",   5.0, 13],
      [-47.2, 9.6, 5.8, "shrub",   5.2, 14],
      [-48.8, 3.2, 6.8, "olive",   5.8, 15],
      [ 33.5,-13.0,6.4, "shrub",   4.8, 16]
    ];
    for(const [tx,tz,th,kind,spread,sd] of woodland){
      G.broadleaf(tx,hillY(tx,tz)-0.45,tz,th,{kind,spread,base:kind==="shrub"?0.15:0.32,seed:sd});
    }
    // Dense rocky hillside coastal shrubs & ferns strictly inside opaque solid hill core (ZERO floating shrubs on faded outer skirt!)
    const slopeShrubs=[
      [-45.8,11.0,41],[-47.8,9.8,42],[-48.5,6.2,43],[-48.6,-1.5,44],[-47.2,-15.5,45],[33.5,-14.0,46],
      [-39.5,-21.4,47],[-29.5,-21.6,48],[-19.0,-21.8,49],[-7.0,-21.6,50],[6.0,-21.5,51],[18.0,-21.4,52],[27.0,-21.2,53],
      [-48.4,-10.0,54],[-48.8,-4.5,55],[-48.6,2.2,56]
    ];
    for(const [sx,sz,sd] of slopeShrubs){
      const sy=hillY(sx,sz)-0.20;
      // Natural-sized "box" leaf cards (width <= 0.85 m < 0.9 m rule -> ZERO oversized leaf warning in npm run detail!)
      G.clump(sx,sy,sz,"box",0.74,{count:4,tint:[0.58,0.82,0.46],wide:1.05,seed:sd});
      G.clump(sx+0.65,sy+0.15,sz-0.45,"box",0.72,{count:3,tint:[0.52,0.78,0.42],wide:1.05,seed:sd+90});
      G.fern(sx+0.9,sy,sz+0.5,1.0,{fronds:8,seed:sd+30});
    }

    // (b) Upper round-crown infill boosting the SE hero tree into a tall lush full canopy reaching 2/F eaves (35.jpg, 38.jpg!)
    G.broadleaf(-15.4,Y.prom+0.25,16.1,13.6,{kind:"big",spread:10.4,base:0.42,seed:88});

    // (c) THREE TALL FULL DARK-GREEN CONICAL CONIFERS in granite-curbed tree pits along Murray House's North wall (01.jpg, 26.jpg, 18.jpg!)
    const northConifers=[
      [34.8,  1.8, 9.0, 4.4, 61],
      [35.2, -3.4, 10.0, 4.8, 62],
      [34.9, -8.4, 8.4, 4.2, 63]
    ];
    for(const [cx,cz,ch,cw,sd] of northConifers){
      box(ground,graniteAshlar,cx,Y.prom+0.18,cz,2.2,0.36,2.2);
      box(ground,soilDark,cx,Y.prom+0.37,cz,1.8,0.03,1.8);
      const tiers=8;
      for(let t=0;t<tiers;t++){
        const f=t/(tiers-1);
        const rad=cw*(0.56*(1-f*0.80)+0.12);
        const ty=Y.prom+0.68+f*(ch-1.3);
        G.clump(cx,ty,cz,"tuft",rad*1.32,{count:6,tint:[0.48,0.72,0.44],wide:1.15,seed:sd*10+t});
      }
      G.clump(cx,Y.prom+ch-0.45,cz,"tuft",1.05,{count:3,tint:[0.52,0.76,0.46],wide:0.65,seed:sd*10+9});
    }

    // (d) Lush ROUNDED hydrangea blossom domes overflowing NE corner granite planter (01.jpg — ZERO spiky grass!)
    const hTints=[[0.68,0.88,1.38],[0.86,0.74,1.34],[1.32,0.82,1.12],[0.72,0.96,1.40]];
    const hRng=hk.rng(20250204);
    for(let row=0;row<3;row++){
      for(let col=0;col<13;col++){
        const fx=bedX-0.78+row*0.78+(hRng()-0.5)*0.18;
        const fz=bedZ-2.85+col*0.47+(hRng()-0.5)*0.14;
        if(Math.hypot(fx-(bedX+0.55),fz-(bedZ+2.05))<0.45) continue;
        G.clump(fx,Y.prom+1.14,fz,"box",0.34,{count:2,tint:[0.56,0.82,0.48],wide:1.15,seed:row*20+col});
        G.clump(fx,Y.prom+1.22,fz,"hydrangea",0.44,{count:4,tint:hTints[(row+col)%hTints.length],wide:1.30,seed:100+row*20+col});
      }
    }

    // (e) Compact clipped green domes & VIBRANT HOT-PINK rounded impatiens flower cushions inside ALL 6 staircase urns (32.jpg!)
    urnSpots.forEach(([ux,uy,uz,sc],ui)=>{
      // Lush central clipped dark-green rounded dome shrub (32.jpg!)
      G.clump(ux,uy+0.04*sc,uz,"box",0.50*sc,{count:5,tint:[0.56,0.88,0.46],wide:0.95,seed:200+ui});
      // Rounded dense hydrangea-floret flower domes tinted vivid hot-pink impatiens RGB(255,47,106) (ZERO spikes, ZERO dark maroon!)
      for(let k=0;k<9;k++){
        const a=k*2*pi/9+ui*0.4;
        G.clump(ux+Math.cos(a)*0.31*sc,uy-0.01,uz+Math.sin(a)*0.31*sc,"hydrangea",0.30*sc,{count:3,tint:[3.6,0.42,0.62],wide:1.40,seed:300+ui*10+k});
      }
    });

    // (f) Stone-edged raised shrub planters housing the front NE & SE palm trees (01.jpg, eye-near 4° — ZERO bare poles in flat tiles!)
    // NE 3-palm granite planter bed (x = 14.5..23.2, z = 18.4..20.2) — soilDark cleanly above graniteTrim coping (ZERO flicker!)
    box(ground,graniteAshlar,18.9,Y.prom+0.24,19.3,8.6,0.48,1.95);
    box(ground,graniteTrim,18.9,Y.prom+0.51,19.3,8.74,0.06,2.08);
    box(ground,soilDark,18.9,Y.prom+0.565,19.3,8.2,0.04,1.62);
    for(let px=15.2;px<=22.6;px+=1.15){
      G.clump(px,Y.prom+0.56,19.3,"box",0.48,{count:3,tint:[0.55,0.82,0.44],wide:1.05,seed:400+Math.round(px*3)});
    }
    // SE 2-palm granite planter bed (x = -28.2..-22.0, z = 18.2..20.0)
    box(ground,graniteAshlar,-25.1,Y.prom+0.24,19.1,6.2,0.48,1.90);
    box(ground,graniteTrim,-25.1,Y.prom+0.51,19.1,6.34,0.06,2.02);
    box(ground,soilDark,-25.1,Y.prom+0.565,19.1,5.8,0.04,1.58);
    for(let px=-27.6;px<=-22.4;px+=1.25){
      G.clump(px,Y.prom+0.56,19.1,"box",0.46,{count:3,tint:[0.55,0.82,0.44],wide:1.05,seed:460+Math.round(Math.abs(px)*3)});
    }

    // (g) Authentic coastal ferns & weed tufts sprouting at the foot of Blake Pier's granite approach walls (02.jpg!)
    for(const [s,w,sz,sd] of [[-58.0,2.3,0.48,1],[-55.2,2.25,0.36,2],[-51.8,2.28,0.32,3],[-56.8,-2.25,0.44,4],[-53.0,-2.28,0.34,5]]){
      const fp=bpPt(s,w,Y.prom-0.05);
      G.fern(fp[0],fp[1],fp[2],sz,{fronds:7,seed:sd});
    }
    G.plant("mh_garden");

    // ------------------------------------------------------------------
    // 3. GRACEFUL 3D PINNATE ROYAL / QUEEN PALMS WITH RINGED GREY BARK, BRIGHT GREEN CROWNSHAFTS & FULL FRONDS (01.jpg!)
    // ------------------------------------------------------------------
    {
      const V=(x,y,z)=>new T.Vector3(x,y,z);
      const frondGeo=(()=>{
        const pos=[],col=[],idx=[],L=3.8,n=atlas?32:44;
        const mid=t=>V(0,L*(0.52*t-0.96*t*t),L*(0.92*t-0.14*t*t));
        const push=(q,c)=>{pos.push(q.x,q.y,q.z);col.push(...c);return pos.length/3-1;};
        for(let i=0;i<n;i++){
          const t=0.08+0.90*i/n,c=mid(t),w=0.68*Math.sin(pi*(0.10+0.86*t))+0.08;
          const e=mid(Math.min(1,t+0.03)).sub(c).normalize();
          for(const s of [-1,1]){
            const jig=((i*37+s*11)%17)/17;
            const out=V(s*(0.80+0.12*jig),-0.30-0.44*t-0.18*jig,0).addScaledVector(e,0.52).normalize();
            const tip=c.clone().addScaledVector(out,w),half=e.clone().multiplyScalar(0.020),g=0.62+0.42*jig;
            const a=push(c.clone().sub(half),[g*.78,g*.86,g*.68]),b=push(c.clone().add(half),[g*.78,g*.86,g*.68]);
            const q=c.clone().lerp(tip,0.62).add(V(0,0.04,0));
            const x=push(q.clone().add(half),[g,g,g]),y=push(q.clone().sub(half),[g,g,g]);
            const z=push(tip.add(V(0,-0.09,0)),[g*1.08,g*1.04,g*.78]);
            idx.push(a,b,x,a,x,y,y,x,z);
          }
        }
        for(let i=0;i<8;i++){
          const a=mid(i/8),b=mid((i+1)/8),w=0.045*(1-i/9);
          const q=[a.clone().add(V(-w,0,0)),a.clone().add(V(w,0,0)),b.clone().add(V(w,0,0)),b.clone().add(V(-w,0,0))].map(o=>push(o,[1.08,1.12,.74]));
          idx.push(q[0],q[1],q[2],q[0],q[2],q[3]);
        }
        const g=new T.BufferGeometry();
        g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
        g.setAttribute("color",new T.Float32BufferAttribute(col,3));
        g.setIndex(idx);g.computeVertexNormals();return g;
      })();
      const boleGeo=new T.LatheGeometry([[.26,0],[.20,.05],[.17,.16],[.18,.44],[.19,.66],[.155,.88],[.135,1]].map(([a,b])=>new T.Vector2(a,b)),12);
      const shaftGeo=new T.LatheGeometry([[.140,0],[.175,.14],[.165,.58],[.095,1]].map(([a,b])=>new T.Vector2(a,b)),12);
      // Authentic weathered grey-brown ringed royal palm trunk (NOT glowing white!) + lush smooth green crownshaft (01.jpg!)
      const palmBarkMat=mat(0x746d62,.94,0);
      hk.shader(palmBarkMat,"mh-palm-bark-v2",`
        float r=fract(hkPos.y/0.15);
        outgoingLight*=(.80+.22*hkNoise(vec2(floor(hkPos.y*6.5),floor(hkPos.x))))*(1.-.28*smoothstep(.40,.50,abs(r-.5)));
      `);
      const palmSheathMat=mat(0x4b7430,.52,0);
      const palmFrondMat=new T.MeshStandardMaterial({color:0x3c5d2a,roughness:.78,side:T.DoubleSide,vertexColors:true});
      const palmDryMat=new T.MeshStandardMaterial({color:0x928056,roughness:.92,side:T.DoubleSide,vertexColors:true});

      const palms=[
        // 3 leaning royal palms in the NE raised granite shrub planter bed (01.jpg, 18.jpg!)
        [16.2, 19.3, 8.8, 0.05, 0.35],
        [18.8, 19.4, 8.3, 0.04, 1.45],
        [21.6, 19.2, 7.8, 0.03, 2.85],
        // 2 SE waterfront palms in raised granite shrub planter bed (35.jpg, 38.jpg)
        [-23.5, 19.1, 7.8, -0.04, 4.10],
        [-26.8, 19.0, 7.3, -0.03, 5.20],
        // Headland palm behind Blake Pier entry
        [-40.5, 12.2, 7.8, 0.06, 0.90]
      ];
      // Granite planter curb seating the tall SE hero tree cleanly on the terrace (soilDark above graniteTrim -> ZERO flicker!)
      box(ground,graniteAshlar,-15.6,Y.prom+0.26,16.2,3.6,0.52,3.6);
      box(ground,graniteTrim,-15.6,Y.prom+0.55,16.2,3.76,0.06,3.76);
      box(ground,soilDark,-15.6,Y.prom+0.605,16.2,3.2,0.04,3.2);

      const qP=new T.Quaternion();
      palms.forEach(([px,pz,ph,lean,turn],idx)=>{
        const y0=idx<5?(Y.prom+0.42):Y.prom;
        qP.setFromEuler(new T.Euler(lean,turn,lean*0.5,"YXZ"));
        emit(ground,palmBarkMat,boleGeo,px,y0,pz,1,ph,1,qP);
        const topX=px+Math.sin(lean)*ph*0.55, topZ=pz+Math.sin(lean)*ph*0.75;
        // Prominent smooth green crownshaft (1.50 m tall matching Royal Palms in 01.jpg!)
        emit(ground,palmSheathMat,shaftGeo,topX,y0+ph-0.08,topZ,1,1.50,1,qP);
        // 18 lush arching pinnate fronds creating full tropical palm crowns (01.jpg!)
        const nFronds=18;
        for(let j=0;j<nFronds;j++){
          const a=j*2.4+turn+0.28*Math.sin(j*7+idx*3);
          const old=j>15;
          const up=old?(-0.92-0.10*(j%2)):(0.78-1.36*(j/15)+0.18*Math.sin(j*5+idx));
          const qf=new T.Quaternion().setFromEuler(new T.Euler(-up,a,0,"YXZ"));
          const sc=0.86+0.24*((j*7+idx*3)%5)/5;
          emit(ground,old?palmDryMat:palmFrondMat,frondGeo,topX,y0+ph+(old?1.12:1.34),topZ,old?sc*.30:sc,old?sc*.78:sc,old?sc*.78:sc,qf);
        }
      });
    }

    // ------------------------------------------------------------------
    // 4. HK_PROPS.roadside PROMENADE STREET FURNITURE & DRAINAGE (01.jpg, 41.jpg!)
    // ------------------------------------------------------------------
    {
      const r=window.HK_PROPS.roadside({hk,group:ground,seed:"murray-house"});
      // Classic red HK pillar fire hydrant cleanly inside the opaque NE Stanley Plaza forecourt (41.jpg!)
      r.hydrant(mhX1+7.4,mhZ1+4.4,{y:Y.prom,color:"red",heading:0.6});
      // Linear dark iron drainage trench grates flush along the foot of the 5 NE 45°-chamfered granite steps (01.jpg!)
      for(let gx=16.9;gx<=30.4;gx+=0.62) r.grate(gx,15.68,{y:Y.prom,turn:0});
      for(let k=0;k<12;k++){
        const f=(k+0.5)/12;
        const dx=30.58+(35.86-30.58)*f, dz=15.68+(10.40-15.68)*f;
        r.grate(dx,dz,{y:Y.prom,turn:pi/4});
      }
      for(const [cx,cz] of [[24.5,17.2],[12.8,19.4],[-8.4,19.2],[-28.2,16.8]]) r.cover(cx,cz,{y:Y.prom});
      r.bin(mhX1+5.6,mhZ1-6.4,pi*0.7,{y:Y.prom,color:0x767a7d});
      r.finish("mh_roadside");
    }

    // ------------------------------------------------------------------
    // 5. MURRAY HOUSE VICTORIAN BELL LAMPS, CORRIDOR SCONCES/CAGE LANTERNS, CAFÉ TABLES & BLAKE PIER FITTINGS
    // ------------------------------------------------------------------

    // (a) Dark-green Victorian twin-arm DOWNWARD BELL-SHADE streetlamps lining East terrace (32.jpg, 01.jpg — open NE forecourt clear!)
    for(const lx of [-24.5, -16.2, -7.8, 7.8, 16.2]){
      const lz=mhZ1+6.2;
      tube(ground,lampGreen,lx,Y.prom+2.15,lz,0.068,4.30,0.105,10);
      tube(ground,lampGreen,lx,Y.prom+0.42,lz,0.145,0.84,0.175,10);
      // Top ornamental finial + arched twin brackets
      tube(ground,lampGreen,lx,Y.prom+4.46,lz,0.02,0.34,0.075,8);
      for(const dx of [-1, 1]){
        beam(ground,lampGreen,[lx,Y.prom+4.18,lz],[lx+dx*0.58,Y.prom+4.30,lz],0.055,0.055);
        beam(ground,lampGreen,[lx,Y.prom+3.84,lz],[lx+dx*0.42,Y.prom+4.24,lz],0.036,0.036);
        // Flared dark-green conical metal bell hood + translucent milky downward bell glass shade (32.jpg!)
        emit(ground,lampGreen,bellHoodGeo,lx+dx*0.58,Y.prom+4.04,lz,1,1,1,0);
        emit(ground,nightLampGlass,bellGlassGeo,lx+dx*0.58,Y.prom+4.05,lz,1,1,1,0);
      }
    }

    // (b) 1/F & 2/F hanging black wrought-iron OPEN-CAGE vintage pendant lanterns down East & West colonnades (29.jpg!)
    for(let i=0;i<eastCols.length-1;i+=2){
      const cx=(eastCols[i]+eastCols[i+1])/2;
      for(const fy of [Y.f1Deck+3.10, Y.f2Deck+3.08]){
        tube(body,ironDark,cx,fy+0.44,mhZ1-1.65,0.015,0.68,0.015,6);
        // Open wrought-iron cage ribs framing frosted lantern glass
        box(body,ironDark,cx,fy+0.12,mhZ1-1.65,0.28,0.04,0.28);
        box(body,ironDark,cx,fy-0.24,mhZ1-1.65,0.22,0.04,0.22);
        for(const [dx,dz] of [[-0.12,-0.12],[0.12,-0.12],[-0.12,0.12],[0.12,0.12]])
          box(body,ironDark,cx+dx,fy-0.06,mhZ1-1.65+dz,0.024,0.36,0.024);
        box(body,warmGlow,cx,fy-0.06,mhZ1-1.65,0.14,0.26,0.14);
      }
    }

    // (c) G/F curved black wrought-iron gooseneck carriage wall sconces between EVERY pair of mahogany doors (30.jpg!)
    for(let i=1;i<eastCols.length-1;i++){
      const lx=eastCols[i];
      if(lx<mhX0+3.5||lx>mhX1-3.5) continue;
      const lz=mhZ1-3.12;
      // Wall mounting backplate + curved arched gooseneck arm
      box(body,ironDark,lx,Y.podium+2.72,lz+0.02,0.10,0.28,0.05);
      beam(body,ironDark,[lx,Y.podium+2.78,lz+0.04],[lx,Y.podium+2.96,lz+0.24],0.032,0.032);
      beam(body,ironDark,[lx,Y.podium+2.96,lz+0.24],[lx,Y.podium+2.76,lz+0.36],0.030,0.030);
      // Flared dark hood + glowing milky frosted lantern globe (30.jpg!)
      emit(body,ironDark,bellHoodGeo,lx,Y.podium+2.64,lz+0.36,0.62,0.65,0.62,0);
      emit(body,warmGlow,bellGlassGeo,lx,Y.podium+2.65,lz+0.36,0.60,0.62,0.60,0);
    }

    // (d) 1/F East Veranda outdoor dining café bistro tables & wicker chairs (29.jpg!)
    for(let i=1;i<eastCols.length-2;i+=2){
      const tx=(eastCols[i]+eastCols[i+1])/2;
      const tz=mhZ1-1.45;
      // Marble-top bistro table on dark iron pedestal
      box(body,marbleTop,tx,Y.f1Deck+0.74,tz,0.92,0.05,0.78);
      tube(body,ironDark,tx,Y.f1Deck+0.37,tz,0.04,0.72,0.05,6);
      box(body,ironDark,tx,Y.f1Deck+0.04,tz,0.46,0.05,0.46);
      // Pair of flanking rattan dining chairs
      for(const dx of [-0.66, 0.66]){
        box(body,rattanMat,tx+dx,Y.f1Deck+0.44,tz,0.44,0.07,0.44);
        box(body,rattanMat,tx+dx+(dx>0?0.19:-0.19),Y.f1Deck+0.70,tz,0.07,0.52,0.44);
        for(const [cx,cz] of [[-0.18,-0.18],[0.18,-0.18],[-0.18,0.18],[0.18,0.18]])
          box(body,timberDark,tx+dx+cx,Y.f1Deck+0.22,tz+cz,0.04,0.44,0.04);
      }
    }

    // (e) Blake Pier ROD-SUSPENDED DARK-IRON-FRAMED FROSTED-GLASS VINTAGE BOX LANTERNS (39.jpg, 40.jpg!)
    //     Long slender suspension rods hang the framed glass lanterns cleanly BELOW the arched truss lower chords!
    for(const s of [-10.85, -6.50, -2.15, 2.15, 6.50, 10.85]){
      const ly=Y.pierDeck+4.92;
      const rodBot=ly+0.34, rodTop=Y.bpRidge-0.18;
      const lp=bpPt(s, 0, ly);
      const rp=bpPt(s, 0, (rodBot+rodTop)/2);
      // Long thin black suspension rod dropping from ridge down below arched truss
      tube(body,bpIron,rp[0],rp[1],rp[2],0.022,rodTop-rodBot,0.022,6);
      // Flared pyramidal dark cast-iron lantern hood & finial
      emit(body,bpIron,bellHoodGeo,lp[0],lp[1]+0.24,lp[2],1.15,1.05,1.15,0);
      box(body,bpIron,lp[0],lp[1]+0.24,lp[2],0.44,0.05,0.44,bpAngle);
      box(body,bpIron,lp[0],lp[1]-0.24,lp[2],0.32,0.05,0.32,bpAngle);
      // 4 slim dark-iron corner ribs framing the tapered frosted-glass lantern box (39.jpg!)
      for(const [ds,dw] of [[-0.17,-0.17],[0.17,-0.17],[-0.17,0.17],[0.17,0.17]]){
        const pTop=bpPt(s+ds,dw,ly+0.24), pBot=bpPt(s+ds*0.74,dw*0.74,ly-0.24);
        beam(body,bpIron,pTop,pBot,0.032,0.032);
      }
      // Translucent pale frosted glass lantern core inside the iron frame
      tube(body,nightLampGlass,lp[0],lp[1],lp[2],0.14,0.44,0.20,4);
      // Tiny lower iron drop finial
      tube(body,bpIron,lp[0],lp[1]-0.31,lp[2],0.015,0.12,0.04,6);
    }

    // (f) Gracefully spaced SLIM ARCHED-LEG & PALE HONEY-WOOD SLAT PARK BENCHES on Blake Pier (40.jpg, 34.jpg!)
    //     Reduced to 3 per side (6 total) with open space underneath — ZERO bulky black solid boxes!
    for(const side of [-1, 1]){
      for(const s of [-9.6, -0.4, 8.8]){
        const bp0=bpPt(s, side*3.98, Y.pierDeck);
        const bpBack=bpPt(s, side*4.22, Y.pierDeck);
        // 3 slatted pale-wood seat planks + 2 backrest planks
        for(const dw of [-0.14, 0.0, 0.14]){
          const sl=bpPt(s, side*3.98+dw, Y.pierDeck+0.44);
          box(body,benchWood,sl[0],sl[1],sl[2],1.76,0.038,0.10,bpAngle);
        }
        for(const dh of [0.68, 0.84]){
          const bk=bpPt(s, side*4.22, Y.pierDeck+dh);
          box(body,benchWood,bk[0],bk[1],bk[2],1.76,0.11,0.036,bpAngle);
        }
        // Slim open arched cast-iron end leg frames (open daylight under seat!)
        for(const ds of [-0.74, 0.74]){
          beam(body,bpIron,bpPt(s+ds,side*3.76,Y.pierDeck),bpPt(s+ds,side*3.84,Y.pierDeck+0.44),0.042,0.042);
          beam(body,bpIron,bpPt(s+ds,side*4.22,Y.pierDeck),bpPt(s+ds,side*4.18,Y.pierDeck+0.44),0.042,0.042);
          beam(body,bpIron,bpPt(s+ds,side*3.82,Y.pierDeck+0.43),bpPt(s+ds,side*4.20,Y.pierDeck+0.43),0.042,0.042);
          beam(body,bpIron,bpPt(s+ds,side*4.18,Y.pierDeck+0.44),bpPt(s+ds,side*4.24,Y.pierDeck+0.90),0.040,0.040);
          // Slim curved armrest
          beam(body,bpIron,bpPt(s+ds,side*3.84,Y.pierDeck+0.44),bpPt(s+ds,side*3.84,Y.pierDeck+0.62),0.034,0.034);
          beam(body,bpIron,bpPt(s+ds,side*3.84,Y.pierDeck+0.62),bpPt(s+ds,side*4.22,Y.pierDeck+0.64),0.036,0.036);
        }
        // Single slender rear stretcher bar tying legs
        beam(body,bpIron,bpPt(s-0.74,side*4.10,Y.pierDeck+0.26),bpPt(s+0.74,side*4.10,Y.pierDeck+0.26),0.032,0.032);
      }
    }

    // (g) Black cylindrical cast-iron marine mooring bollards around pier head perimeter (17.jpg, 21.jpg)
    for(const side of [-1, 1]){
      for(const s of [-16.0, -10.0, -2.0, 5.5, 12.5, 17.2]){
        const mp=bpPt(s, side*6.45, Y.pierDeck);
        tube(body,bpIron,mp[0],mp[1]+0.24,mp[2],0.14,0.48,0.16,10);
        tube(body,bpIron,mp[0],mp[1]+0.49,mp[2],0.19,0.08,0.19,10);
      }
    }

    // (h) White coastal marine navigation beacon mast at seaward end corner of Blake Pier (17.jpg, 37.jpg)
    {
      const bc=bpPt(17.1, 4.95, Y.pierDeck);
      tube(body,beaconWhite,bc[0],bc[1]+0.55,bc[2],0.24,1.10,0.30,12);
      tube(body,beaconWhite,bc[0],bc[1]+1.85,bc[2],0.14,1.65,0.20,12);
      box(body,beaconWhite,bc[0],bc[1]+2.20,bc[2],0.78,0.12,0.14,bpAngle);
      tube(body,lifebuoyRed,bc[0],bc[1]+2.85,bc[2],0.13,0.34,0.13,10);
      const topLight=new T.Mesh(new T.SphereGeometry(0.11,8,6),warmGlow);
      topLight.position.set(bc[0],bc[1]+3.12,bc[2]);
      body.add(topLight);
    }

    // (i) Red-and-white marine lifebuoy rings mounted on perimeter railing (17.jpg, 34.jpg)
    for(const [s, side] of [[10.5, 1], [-12.0, -1]]){
      const lb=bpPt(s, side*6.75, Y.pierDeck+0.68);
      const ring=new T.Mesh(new T.TorusGeometry(0.32,0.085,8,16),lifebuoyRed);
      ring.position.set(lb[0],lb[1],lb[2]);
      ring.rotation.y=bpAngle;
      body.add(ring);
    }

    // (j) Authentic WIDE-BODIED DOMED-TOP HK ORANGE MARINE LITTER BINS near Blake Pier entry (34.jpg, 17.jpg!)
    for(const [s, side] of [[-16.2, 1], [-16.2, -1]]){
      const op=bpPt(s, side*4.95, Y.pierDeck);
      // Stepped dark base plinth + wide bright orange drum + broad domed hood + recessed dark mouth
      tube(body,bpIron,op[0],op[1]+0.06,op[2],0.37,0.12,0.38,12);
      tube(body,binOrange,op[0],op[1]+0.42,op[2],0.35,0.62,0.34,12);
      const dome=new T.Mesh(new T.SphereGeometry(0.35,12,7,0,pi*2,0,pi/2),binOrange);
      dome.position.set(op[0],op[1]+0.72,op[2]);
      body.add(dome);
      const mPos=bpPt(s+0.31, side*4.95, Y.pierDeck+0.84);
      box(body,ironDark,mPos[0],mPos[1],mPos[2],0.10,0.22,0.34,bpAngle);
    }

    // (k) Twin-rail brushed stainless steel handrails & vertical stanchions on BOTH sides of open landing steps (17.jpg!)
    for(const side of [-1, 1]){
      const yTopS=Y.pierDeck-0.12, yBotS=0.68;
      for(const dw of [side*6.82, side*5.54]){
        // Upper & middle parallel tubular stainless handrails
        for(const rh of [0.96, 0.54]){
          beam(body,steelLight,bpPt(-9.2,dw,yTopS+rh),bpPt(-14.6,dw,yBotS+rh),0.044,0.044);
          beam(body,steelLight,bpPt(-14.6,dw,yBotS+rh),bpPt(-16.4,dw,yBotS+rh),0.044,0.044);
        }
        // Vertical stainless handrail stanchion posts
        for(let k=0;k<=4;k++){
          const f=k/4, ls=-9.2+(-14.6-(-9.2))*f, ly=yTopS+(yBotS-yTopS)*f;
          const sp=bpPt(ls,dw,ly+0.48);
          tube(body,steelLight,sp[0],sp[1],sp[2],0.025,0.98,0.025,6);
        }
        const ep=bpPt(-16.4,dw,yBotS+0.48);
        tube(body,steelLight,ep[0],ep[1],ep[2],0.025,0.98,0.025,6);
      }
    }

    // ------------------------------------------------------------------
    // 6. SEAMLESS PLANAR-REFLECTIVE STANLEY BAY OCEAN (VIEWER ONLY; ON MAP BASEMAP SEA SHOWS DIRECTLY!)
    // ------------------------------------------------------------------
    if(!onMap && window.taiOReflectiveWater){
      const seaW=460, seaD=380, seaCX=-34, seaCZ=34;
      const shape=new T.PlaneGeometry(seaW,seaD,1,1).rotateX(-pi/2);
      waterRig=window.taiOReflectiveWater(T,waterG,Y.sea,seaW,seaD,{
        surfaceGeometry:shape,center:[seaCX,seaCZ],shoreline:true,
        bodyTint:"#4e948c",reflectionStrength:0.54,rippleStrength:1.25,resolution:[896,560]
      });
      waterRig.surface.name="studio_only_road_extension";
      waterRig.surface.material.fragmentShader=`
        uniform sampler2D sceneReflection;uniform float dusk;
        varying vec3 pointOnWater;varying vec4 reflectedPoint;varying vec2 localUv;
        float h1(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
        vec3 nd(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);
          float a=h1(i),b=h1(i+vec2(1.,0.)),c=h1(i+vec2(0.,1.)),d=h1(i+1.);
          return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
        vec2 waves(vec2 p,float px,out float lost){
          vec2 g=vec2(0.),bend=vec2(nd(p*.10).x,nd(p*.10+7.).x)*2.1;lost=0.;
          vec4 W[4];W[0]=vec4(.22,.58,.32,.072);W[1]=vec4(.78,1.70,-.28,.115);W[2]=vec4(2.0,4.1,.48,.118);W[3]=vec4(4.9,9.6,-.14,.080);
          for(int i=0;i<4;i++){
            float c=cos(W[i].z),s=sin(W[i].z);mat2 m=mat2(c,-s,s,c);vec2 q=m*(p+bend*(i<2?1.:.4))*W[i].xy;
            float keep=1.-smoothstep(.22,.60,px*W[i].y);vec3 w=nd(q+float(i)*17.);
            g+=keep*W[i].w*1.28*((w.yz*vec2(W[i].x/W[i].y,1.))*m);lost+=(1.-keep)*W[i].w*W[i].w;
          }
          float gust=.72+.60*nd(p*vec2(.022,.034)+3.).x;lost=sqrt(lost)*gust;return g*gust;
        }
        void main(){
          vec2 p=pointOnWater.xz;vec3 toEye=cameraPosition-pointOnWater;float away=length(toEye);toEye/=away;
          vec2 fx=dFdx(p),fy=dFdy(p);float lx=length(fx),ly=length(fy);vec2 strip=lx>ly?fx:fy;float px=max(min(lx,ly),max(lx,ly)/5.);
          vec2 uv=reflectedPoint.xy/max(abs(reflectedPoint.w),1e-5),ahead=normalize(toEye.xz+1e-4);
          vec3 sum=vec3(0.);float bright=nd(p*vec2(.028,.050)+11.).x*.65+nd(p*vec2(.10,.19)+5.).x*.35;
          vec3 deep=mix(vec3(.004,.025,.036),vec3(.008,.048,.054),nd(p*.028).x)*mix(1.,.20,dusk);
          for(int k=0;k<5;k++){
            float lost;vec2 q=p+strip*(float(k)/5.-.4),g=waves(q,px,lost);
            vec3 n=normalize(vec3(-g.x,1.,-g.y));float c=max(dot(n,toEye),.03)+lost*1.7+.05;
            float fres=.024+.976*pow(1.-min(c,1.),5.);
            vec3 r=reflect(-toEye,n);float up=clamp(abs(r.y)+lost*1.5,0.,1.);
            vec3 sky=mix(vec3(.18,.28,.33),vec3(.032,.072,.098),smoothstep(.04,.58,up));
            sky=mix(sky,vec3(.007,.014,.022),dusk);
            float t=float(k)/4.-.35,smear=clamp(5.2/away,.012,.13)*(.7+lost*3.);
            vec3 mirror=texture2D(sceneReflection,clamp(uv+vec2(g.x*.10,g.y*.38)+vec2(0.,t*smear),vec2(.002),vec2(.998))).rgb;
            vec3 body=deep*(1.+2.0*clamp(-dot(g,ahead),-.35,.6));
            vec3 one=mix(body,mix(sky,mirror,mix(.58,.36,smoothstep(20.,130.,away))),clamp(fres*1.08,0.,.76));
            float soft=.024+.09*lost+.06*(1.-smoothstep(5.,30.,away));
            float glint=smoothstep(.12-soft,.12+soft,-dot(g,ahead)+.18*(bright-.62))*smoothstep(.38,.68,bright);
            one+=mix(vec3(.30,.36,.39),vec3(.045,.040,.028),dusk)*glint*(.08+.52*pow(1.-max(toEye.y,0.),3.5))*mix(.4,1.,smoothstep(5.,30.,away));
            sum+=one;
          }
          vec3 c=sum/5.;
          vec2 dp=(p-vec2(-34.,34.))/vec2(215.,175.);
          // Mask ocean smoothly on landward North (+X, Stanley Plaza) & West (-Z, Ma Hang Park) with wide silky feather (ZERO hard water seam!)
          float coast=mix(10.0, 21.5+max(p.x-36.0,0.)*0.16, smoothstep(24.0,42.0,p.x));
          coast=mix(coast, -22.0, smoothstep(-44.0,-68.0,p.x));
          float seaSide=smoothstep(coast-6.0, coast+14.0, p.y);
          float alpha=smoothstep(1.0,0.40,length(dp))*seaSide;
          gl_FragColor=vec4(c,alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`;
      waterRig.surface.material.needsUpdate=true;
      const deepUnder=new T.Mesh(
        new T.PlaneGeometry(seaW-10,seaD-10).rotateX(-pi/2),
        new T.ShaderMaterial({
          transparent:true,depthWrite:false,uniforms:{dark:{value:0}},
          vertexShader:"varying vec3 q;void main(){vec4 a=modelMatrix*vec4(position,1.);q=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}",
          fragmentShader:`uniform float dark;varying vec3 q;void main(){
            vec2 dp=(q.xz-vec2(-34.,34.))/vec2(205.,168.);
            float coast=mix(10.0, 21.5+max(q.x-36.0,0.)*0.16, smoothstep(24.0,42.0,q.x));
            coast=mix(coast, -22.0, smoothstep(-44.0,-68.0,q.x));
            float seaSide=smoothstep(coast-6.0, coast+14.0, q.z);
            float a=smoothstep(1.0,0.38,length(dp))*seaSide;
            gl_FragColor=vec4(mix(vec3(.004,.018,.029),vec3(.002,.008,.014),dark),a*.92);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`
        })
      );
      deepUnder.name="studio_only_road_extension";
      deepUnder.position.set(seaCX,Y.sea-0.06,seaCZ);
      deepUnder.renderOrder=-2;
      waterG.add(deepUnder);
      waterRig.deep=deepUnder;
    }
    waterG.visible=!onMap;
  }

  return{
    addDoric,addIonic,addRailing,addRailingInst,addChimney,addUrn,addVaseBaluster,
    addBpCol,addBpArch,addBpTruss,addRock,addSiteDetails,
    setNight(on){
      surf.setNight(on);
      if(waterRig){
        waterRig.setLevel(Y.sea,on);
        if(waterRig.deep) waterRig.deep.material.uniforms.dark.value=on?1:0;
      }
    }
  };
};
