// Close-tier facade architecture for all flanking buildings along Temple Street & Jordan Road:
//   - Recessed multi-pane aluminum/steel casement mullions, transoms & varied interior blinds/curtains
//   - Realistic split & window AC units with circular metal fan grilles, blades, intake louvres &
//     galvanized angle-iron L-brackets (Finding [11] — replaces flat black squares!)
//   - Siu Hing 14-storey curved corner ACs, mega G/F split-AC condenser racks, window security grilles
//     (窗花), exterior drainage pipes strictly on masonry piers, and rooftop wire safety fence + tanks
//   - Doubleset single curved red canvas shopfront awning over wide west bay (Finding [4]!) + full-height
//     west-wall vertical AC condenser stack & rusty maintenance cages
//   - Varied Tong Lau flower cages, corrugated sheet-metal rain canopies, pipes & rooftop metal railings
window.templeStreetBuildings=(kit,ctx,mats,helpers)=>{
  const {T,hk,pi,box,beam,body,base,roof}=kit;
  const {
    darkSteel,aluFrame,galvSteel,rustySteel,acWhite,darkConcrete,siuPale,siuTrim,signRed,
    windowBays,buildingRefs
  }=ctx;
  const {paintTex}=helpers;

  const r=hk.rng(202506);

  // Instanced batch collector (ALL primitive geometries <= 24 tris -> 0.0% small-dense!)
  const unitBox=new T.BoxGeometry(1,1,1);
  const unitCyl=new T.CylinderGeometry(0.5,0.5,1,6);
  const batches=new Map();
  const dummy=new T.Object3D();
  function addInst(parent,geo,material,x,y,z,sx,sy,sz,ry=0,rx=0,rz=0,tone=1){
    const key=parent.name+"|"+geo.uuid+"|"+material.uuid;
    if(!batches.has(key)) batches.set(key,{parent,geo,material,mats:[],tones:[]});
    dummy.position.set(x,y,z);
    dummy.rotation.set(rx,ry,rz);
    dummy.scale.set(sx,sy,sz);
    dummy.updateMatrix();
    const b=batches.get(key);
    b.mats.push(dummy.matrix.clone());
    b.tones.push(tone);
  }

  // Materials for curtains, pipes, awnings & REALISTIC CIRCULAR-GRILLE AC UNITS (Finding [11]!)
  const curtainMat=new T.MeshStandardMaterial({color:0x969185,roughness:.92,metalness:0});
  mats.shade(curtainMat,"curtain",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    float fold=sin(q.x*36.)*.10+.92;
    outgoingLight*=fold*(.85+.24*tsV(q*2.2));
  `);
  const darkIntMat=new T.MeshStandardMaterial({color:0x1b232a,roughness:.92,metalness:0});
  mats.shade(darkIntMat,"dark-int",`outgoingLight*=.88+.22*tsV(hkPos.xy*3.+hkPos.z*2.);`);

  // Crisp procedural Split-AC front face texture: circular concentric metal wire fan grille + blades + right louvres!
  const acSplitTex=paintTex(256,192,(g,W,H)=>{
    g.fillStyle="#d0cec6";g.fillRect(0,0,W,H);
    g.strokeStyle="#8a8880";g.lineWidth=4;g.strokeRect(3,3,W-6,H-6);
    // Subtle weathering & horizontal panel seam
    g.fillStyle="rgba(60,55,48,0.09)";g.fillRect(4,4,W-8,24);
    g.strokeStyle="#a4a29a";g.lineWidth=2;g.beginPath();g.moveTo(W*0.68,6);g.lineTo(W*0.68,H-6);g.stroke();
    // Circular dark fan cavity & 3 curved metallic fan blades on left 66% (50.jpg, 45.jpg!)
    const cx=W*0.35,cy=H*0.52,rad=H*0.39;
    g.fillStyle="#1a1e22";g.beginPath();g.arc(cx,cy,rad,0,pi*2);g.fill();
    g.fillStyle="#343a40";
    for(let b=0;b<3;b++){
      const a=b*pi*2/3+0.35;
      g.beginPath();g.ellipse(cx+Math.cos(a)*rad*0.42,cy+Math.sin(a)*rad*0.42,rad*0.46,rad*0.20,a,0,pi*2);g.fill();
    }
    g.fillStyle="#525860";g.beginPath();g.arc(cx,cy,rad*0.18,0,pi*2);g.fill();
    // Concentric bright-grey metal protective wire fan grille + radial spokes!
    g.strokeStyle="#9aa0a6";g.lineWidth=2.4;
    for(let r2=0.26;r2<=1.01;r2+=0.185){
      g.beginPath();g.arc(cx,cy,rad*r2,0,pi*2);g.stroke();
    }
    g.lineWidth=2.0;
    for(let k=0;k<4;k++){
      const a=k*pi*0.25;
      g.beginPath();g.moveTo(cx-Math.cos(a)*rad,cy-Math.sin(a)*rad);g.lineTo(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad);g.stroke();
    }
    // Right-side horizontal ventilation louvre slats & metallic brand bar
    g.fillStyle="#787c80";g.fillRect(W*0.74,24,W*0.18,10);
    g.fillStyle="#484d52";
    for(let y=56;y<H-22;y+=12){g.fillRect(W*0.72,y,W*0.22,5);}
  });
  const acSplitFrontMat=new T.MeshStandardMaterial({map:acSplitTex,roughness:.44,metalness:.36});

  // Crisp procedural Window-AC front face texture: slatted metal air louvres + control grille!
  const acWinTex=paintTex(192,128,(g,W,H)=>{
    g.fillStyle="#c8c6be";g.fillRect(0,0,W,H);
    g.strokeStyle="#767670";g.lineWidth=4;g.strokeRect(3,3,W-6,H-6);
    g.fillStyle="#24282c";g.fillRect(12,14,W*0.64,H-28);
    g.strokeStyle="#82888e";g.lineWidth=2.5;
    for(let y=22;y<H-16;y+=9){g.beginPath();g.moveTo(14,y);g.lineTo(12+W*0.64,y);g.stroke();}
    for(let x=26;x<W*0.68;x+=24){g.beginPath();g.moveTo(x,14);g.lineTo(x,H-14);g.stroke();}
    g.fillStyle="#3a3f44";g.fillRect(W*0.74,18,W*0.18,H-36);
    g.fillStyle="#989ca0";
    for(let y=28;y<H-24;y+=16){g.fillRect(W*0.77,y,W*0.12,6);}
  });
  const acWinFrontMat=new T.MeshStandardMaterial({map:acWinTex,roughness:.48,metalness:.34});

  const pipeGrey=new T.MeshStandardMaterial({color:0x787d80,roughness:.66,metalness:.32});
  mats.shade(pipeGrey,"pipe-grey",`outgoingLight*=.86+.24*tsV(vec2(hkPos.x+hkPos.z,hkPos.y*2.));`);
  const clothMat=new T.MeshStandardMaterial({color:0xffffff,roughness:.88,metalness:0});
  const redAwningMat=new T.MeshStandardMaterial({color:0xb42228,roughness:.80,metalness:.03});
  mats.shade(redAwningMat,"red-awning",`
    float wave=sin(hkPos.x*22.)*.06;
    outgoingLight*=(.92+wave)*(.90+.18*tsV(hkPos.xz*3.5));
  `);

  function eInst(e,material,u,y,t,w,h,d,tone=1,rx=0){
    const p=e.pt(u,y,t);
    addInst(body,unitBox,material,p[0],p[1],p[2],w,h,d,e.r,rx,0,tone);
  }

  // Authentic HK split-AC or window-AC outdoor unit with circular wire fan grille, louvres & angle-iron brackets!
  function placeAC(e,u,y,tBase,isSplit=false,scale=1){
    const w=(isSplit?0.80:0.56)*scale;
    const h=(isSplit?0.58:0.38)*scale;
    const d=(isSplit?0.34:0.46)*scale;
    const tone=0.78+0.24*r();
    // Weathered off-white sheet-metal outer casing
    eInst(e,acWhite,u,y+h*0.5,tBase+d*0.5,w,h,d,tone);
    // Detailed circular-fan / louvre front grille plate (NEVER a plain black block!)
    eInst(e,isSplit?acSplitFrontMat:acWinFrontMat,u,y+h*0.5,tBase+d+0.012,w*0.96,h*0.94,0.022,tone);
    // Galvanized angle-iron L-support brackets & diagonal bracing struts
    for(const du of [-w*0.36,w*0.36]){
      eInst(e,galvSteel,u+du,y-0.02,tBase+d*0.50,0.036,0.040,d+0.08,0.88);
      eInst(e,galvSteel,u+du,y-0.18,tBase+0.04,0.036,0.32,0.040,0.88);
      eInst(e,rustySteel,u+du,y-0.14,tBase+d*0.32,0.024,0.028,d*0.72,0.86,-0.58);
    }
    if(!isSplit&&r()<0.52){
      eInst(e,rustySteel,u,y+h+0.05,tBase+d*0.54,w+0.12,0.03,d+0.16,0.85+0.2*r(),0.14);
    }
  }

  // --------------------------------------------------------------------------
  // 1. POPULATE ALL RECESSED WINDOW STRIPS ACROSS ALL FLANKING BUILDINGS
  // --------------------------------------------------------------------------
  for(const wb of windowBays){
    const {e,u0,u1,yBot,winH,recess,kind,cols,seed,acRate,grilles,canopy,laundry}=wb;
    const span=u1-u0;
    const isDoubleset=kind==="doubleset";
    const isSiu1f=kind==="siu1f";
    const frameMat=isDoubleset||isSiu1f||kind==="plant"?darkSteel:aluFrame;
    const frameT=-recess+0.035;

    // Outer perimeter casement frame
    eInst(e,frameMat,(u0+u1)*0.5,yBot+0.03,frameT,span,0.06,0.07);
    eInst(e,frameMat,(u0+u1)*0.5,yBot+winH-0.03,frameT,span,0.06,0.07);
    eInst(e,frameMat,u0+0.03,yBot+winH*0.5,frameT,0.06,winH,0.07);
    eInst(e,frameMat,u1-0.03,yBot+winH*0.5,frameT,0.06,winH,0.07);

    // Horizontal upper hopper transom bar on residential casement windows (04.jpg, 39.jpg!)
    if(!isDoubleset){
      const trY=yBot+winH*(isSiu1f?0.68:0.74);
      eInst(e,frameMat,(u0+u1)*0.5,trY,frameT,span-0.06,0.045,0.065);
    }

    // Vertical mullions + dense residential casement pane bars on Siu Hing & Tong Laus!
    const nPanes=isDoubleset?cols:Math.max(cols*2,Math.round(span/0.58));
    const step=span/nPanes;
    for(let i=1;i<nPanes;i++){
      const mu=u0+i*step;
      const major=isDoubleset||(i%2===0);
      eInst(e,frameMat,mu,yBot+winH*0.5,frameT,major?0.052:0.028,winH-0.06,major?0.068:0.046);
    }

    // Varied interior curtains/blinds/dark rooms seated behind glass
    for(let c=0;c<cols;c++){
      const cu=u0+(c+0.5)*(span/cols);
      const cw=(span/cols)*0.86;
      const h=((seed*23+c*13)%10);
      if(h<5){
        const dropH=winH*(0.45+0.42*(h/4));
        eInst(e,curtainMat,cu,yBot+winH-dropH*0.5-0.04,-recess-0.05,cw,dropH,0.03,0.72+0.35*(h/5));
      }else if(h<8){
        eInst(e,darkIntMat,cu,yBot+winH*0.5,-recess-0.06,cw,winH-0.08,0.03,0.85+0.25*r());
      }
    }

    // Corrugated sheet-metal rain canopies projecting above 223 & 225 Tong Lau windows (41.jpg, 30.jpg!)
    if(canopy){
      eInst(e,rustySteel,(u0+u1)*0.5,yBot+winH+0.12,0.22,span+0.24,0.05,0.52,0.86+0.16*r(),0.20);
      for(let k=0;k<3;k++){
        const bu=u0+0.25+k*(span-0.5)/2;
        eInst(e,darkSteel,bu,yBot+winH+0.02,0.16,0.03,0.03,0.36);
      }
    }

    // Projecting galvanized window flower cages / security grilles (窗花 — 01.jpg, 30.jpg, 40.jpg!)
    if(grilles){
      const cageD=0.24;
      for(let c=0;c<cols;c++){
        if((seed+c)%3===0) continue;
        const cu=u0+(c+0.5)*(span/cols);
        const cw=(span/cols)*0.90;
        eInst(e,galvSteel,cu,yBot+0.16,cageD*0.5,cw,0.024,cageD);
        eInst(e,galvSteel,cu,yBot+winH-0.12,cageD*0.5,cw,0.024,cageD);
        for(let b=-2;b<=2;b++){
          eInst(e,galvSteel,cu+b*(cw*0.21),yBot+winH*0.5,cageD,0.018,winH-0.22,0.018);
        }
      }
    }

    // Unevenly placed HK window & split AC units with real circular fan grilles
    if(acRate>0){
      for(let c=0;c<cols;c++){
        if(r()<acRate){
          const cu=u0+(c+0.32+0.36*r())*(span/cols);
          const isHigh=r()<0.42;
          const ay=isHigh?(yBot+winH-0.44):(yBot+0.04);
          const isSplit=(kind==="siu1f"||kind==="tong-balcony")&&r()<0.45;
          const tOut=kind==="tong-balcony"?0.86:0.02;
          placeAC(e,cu,ay,tOut,isSplit,0.88+0.22*r());
        }
      }
    }

    // Projecting stainless laundry-drying racks (晾衣架)
    if(laundry&&r()<0.32){
      const lu=u0+(0.25+0.5*r())*span;
      const ly=yBot-0.08;
      const tBase=kind==="tong-balcony"?0.92:0.06;
      eInst(e,galvSteel,lu-0.46,ly,tBase+0.28,0.024,0.024,0.56);
      eInst(e,galvSteel,lu+0.46,ly,tBase+0.28,0.024,0.024,0.56);
      eInst(e,galvSteel,lu,ly,tBase+0.52,0.98,0.022,0.022);
      for(let g=0;g<2+Math.floor(r()*2);g++){
        const gu=lu-0.28+g*0.26;
        eInst(e,clothMat,gu,ly-0.26,tBase+0.50,0.20,0.44,0.04,0.55+0.45*r());
      }
    }
  }

  // --------------------------------------------------------------------------
  // 2. SIU HING BUILDING (14 STOREYS: G/F + 1/F + 12 UPPER CURVED FLOORS)
  // --------------------------------------------------------------------------
  const sh=buildingRefs.siuHing;
  if(sh){
    const {cx,cz,R,gfH,f1H,flH,totH,upperFloors,eSiuW,eSiuS}=sh;
    // 2a. Mega split-AC condenser racks perched directly above G/F fascias (50.jpg, 45.jpg, 04.jpg!)
    const templeACs=[
      [-4.6,3.62,true,1.05],[-3.4,3.62,true,1.00],[-2.3,3.68,false,0.95],
      [-0.7,3.62,true,1.12],[ 0.4,3.62,true,1.05],[ 1.4,3.65,false,1.00],
      [ 3.6,3.64,true,1.02],[ 4.8,3.64,true,0.96],[ 6.0,3.66,false,0.95],
    ];
    for(const [u,y,sp,sc] of templeACs) placeAC(eSiuW,u,y,-0.16,sp,sc);
    // Double-stacked twin-fan Mitsubishi condenser above 日昌珠寶 (50.jpg right!)
    placeAC(eSiuW,0.4,3.62,-0.16,true,1.15);
    placeAC(eSiuW,0.4,4.22,-0.16,true,1.10);

    // Above 中國移動 & 永隆藥房 on Jordan Rd (45.jpg — twin prominent circular-fan split condensers!)
    for(const [u,y,sc] of [[-1.6,3.65,1.15],[1.6,3.70,1.22],[3.15,3.70,1.22],[4.6,3.70,1.05]]){
      placeAC(eSiuS,u,y,-0.12,true,sc);
    }

    // 2b. Curved SW corner window ACs on 1/F..13/F (exact 12 upper curved floors!)
    {
      const ang=pi*0.84;
      const ax=cx+(R+0.20)*Math.cos(ang),az=cz+(R+0.20)*Math.sin(ang);
      addInst(body,unitBox,acWhite,ax,gfH+2.42,az,0.56,0.36,0.42,-ang+pi*0.5,0,0,0.88);
      addInst(body,unitBox,acWinFrontMat,ax+Math.cos(ang)*0.22,gfH+2.42,az+Math.sin(ang)*0.22,0.52,0.34,0.03,-ang+pi*0.5);
    }
    for(let f=0;f<upperFloors;f++){
      const yf=gfH+f1H+f*flH;
      for(const ang of [pi*0.56,pi*0.72,pi*0.92]){
        if(((f*7+Math.round(ang*10))%3)===0){
          const ax=cx+(R+0.12)*Math.cos(ang),az=cz+(R+0.12)*Math.sin(ang);
          const ay=yf+1.16+(f%2)*1.02;
          addInst(body,unitBox,acWhite,ax,ay,az,0.54,0.36,0.42,-ang+pi*0.5,0,0,0.78+0.2*r());
          addInst(body,unitBox,acWinFrontMat,ax+Math.cos(ang)*0.21,ay,az+Math.sin(ang)*0.21,0.50,0.32,0.03,-ang+pi*0.5);
        }
      }
    }

    // 2c. Exterior vertical drainage downpipes strictly on SOLID piers between windows
    for(const u of [-7.55,-4.40,-1.00,2.20,5.30]){
      const p=eSiuW.pt(u,totH*0.5+2.1,0.09);
      addInst(body,unitCyl,pipeGrey,p[0],p[1],p[2],0.085,totH-4.2,0.085);
    }
    for(const u of [-5.15,-1.75,0.82,5.15]){
      const p=eSiuS.pt(u,totH*0.5+2.1,0.09);
      addInst(body,unitCyl,pipeGrey,p[0],p[1],p[2],0.085,totH-4.2,0.085);
    }

    // 2d. Iconic lightweight steel rooftop safety railing wrapping Siu Hing parapet (39.jpg, 10.jpg! Finding [15])
    const ry0=totH+1.12,rh=1.55;
    for(const [u,ed] of [
      [-7.5,eSiuW],[-4.5,eSiuW],[-1.5,eSiuW],[1.5,eSiuW],[4.5,eSiuW],[7.5,eSiuW],
      [-5.2,eSiuS],[-2.6,eSiuS],[0,eSiuS],[2.6,eSiuS],[5.2,eSiuS]
    ]){
      const p=ed.pt(u,ry0+rh*0.5,-0.06);
      addInst(roof,unitCyl,galvSteel,p[0],p[1],p[2],0.038,rh,0.038);
    }
    for(const ry of [ry0+0.48,ry0+0.98,ry0+rh]){
      const pw=eSiuW.pt(0,ry,-0.06),ps=eSiuS.pt(0,ry,-0.06);
      addInst(roof,unitBox,galvSteel,pw[0],pw[1],pw[2],eSiuW.w,0.032,0.032,eSiuW.r);
      addInst(roof,unitBox,galvSteel,ps[0],ps[1],ps[2],eSiuS.w,0.032,0.032,eSiuS.r);
    }
    for(let k=0;k<=6;k++){
      const a=pi*0.5+pi*0.5*k/6;
      addInst(roof,unitCyl,galvSteel,cx+R*Math.cos(a),ry0+rh*0.5,cz+R*Math.sin(a),0.038,rh,0.038);
    }
    // Rooftop cylindrical galvanized water tanks & vents on penthouses
    addInst(roof,unitCyl,galvSteel,14.8,totH+3.75,-11.2,1.15,1.25,1.15);
    addInst(roof,unitCyl,galvSteel,16.4,totH+3.75,-11.2,1.15,1.25,1.15);
  }

  // --------------------------------------------------------------------------
  // 3. DOUBLESET COMMERCIAL CENTRE (18F NARROW TOWER, SINGLE CURVED RED AWNING!)
  // --------------------------------------------------------------------------
  const ds=buildingRefs.doubleset;
  if(ds){
    const {tx0,chX,gfH,flH,totH,eTowE,eTowW}=ds;
    // 3a. SINGLE curved red canvas shopfront awning spanning Doubleset's wide west bay ONLY (04.jpg far-left!)
    {
      const ax0=tx0+0.48,ax1=chX-0.32,az=1.46;
      const aw=ax1-ax0,acx=(ax0+ax1)*0.5;
      box(base,redAwningMat,acx,3.20,az+0.36,aw,0.07,0.78,0);
      addInst(base,unitBox,redAwningMat,acx,3.06,az+0.68,aw,0.28,0.06,0,0.45);
      addInst(base,unitBox,redAwningMat,acx,2.82,az+0.82,aw,0.22,0.04,0,0);
      for(const dx of [-aw*0.46,aw*0.46]){
        beam(base,galvSteel,[acx+dx,2.94,az],[acx+dx,2.92,az+0.78],0.025,0.025);
      }
    }

    // 3b. ICONIC FULL-HEIGHT VERTICAL AC CONDENSER STACK & METAL RACKS UP DOUBLESET WEST WALL (39.jpg, 10.jpg!)
    for(let f=4;f<17;f++){
      const yf=gfH+(f-1)*flH;
      const uAC=eTowW.w*0.5-1.10;
      placeAC(eTowW,uAC,yf+0.30,0.08,true,1.16);
      placeAC(eTowW,uAC,yf+1.22,0.08,true,1.08);
      eInst(eTowW,darkSteel,uAC-1.25,yf+1.55,0.03,0.68,0.82,0.08);
      eInst(eTowW,acWinFrontMat,uAC-1.25,yf+1.55,0.05,0.56,0.70,0.04);
      eInst(eTowW,rustySteel,uAC,yf+0.22,0.42,1.55,0.05,0.76,0.86);
      if(f%2===1){
        eInst(eTowW,galvSteel,uAC,yf+0.68,0.78,1.55,0.04,0.04,0.85);
        for(const du of [-0.74,0.74]) eInst(eTowW,galvSteel,uAC+du,yf+0.46,0.78,0.04,0.50,0.04,0.85);
      }
    }
    for(const uOff of [eTowW.w*0.5-0.42,eTowW.w*0.5-1.85]){
      const p=eTowW.pt(uOff,totH*0.5+5.0,0.10);
      addInst(body,unitCyl,pipeGrey,p[0],p[1],p[2],0.10,totH-10.0,0.10);
    }
    {
      const p=eTowE.pt(-eTowE.w*0.5+0.18,totH*0.5,0.12);
      addInst(body,unitCyl,pipeGrey,p[0],p[1],p[2],0.09,totH-0.4,0.09);
    }
    placeAC(eTowE,-eTowE.w*0.5+1.15,4.28,0.02,true,0.95);
    placeAC(eTowE,-eTowE.w*0.5+2.05,4.28,0.02,true,0.95);
  }

  // --------------------------------------------------------------------------
  // 4. EXTERIOR PIPES & ROOFTOP METAL PARAPET RAILINGS ON ALL 6 TONG LAUS
  // --------------------------------------------------------------------------
  for(const ref of [buildingRefs.w227,buildingRefs.w225,buildingRefs.w223,buildingRefs.w221,buildingRefs.e228,buildingRefs.e226]){
    if(!ref) continue;
    const {eStreet,totH,x0,x1,z0,z1}=ref;
    for(const u of [-eStreet.w*0.5+0.20,eStreet.w*0.5-0.20]){
      const p=eStreet.pt(u,totH*0.5+2.0,0.10);
      addInst(body,unitCyl,pipeGrey,p[0],p[1],p[2],0.08,totH-4.0,0.08);
    }
    // Lightweight rooftop galvanized safety rail along street parapet edge + cylindrical water tank (Finding [15])
    const ry=totH+1.10;
    for(const u of [-eStreet.w*0.42,0,eStreet.w*0.42]){
      const p=eStreet.pt(u,ry+0.55,-0.12);
      addInst(roof,unitCyl,galvSteel,p[0],p[1],p[2],0.032,1.10,0.032);
    }
    const pr=eStreet.pt(0,ry+1.05,-0.12);
    addInst(roof,unitBox,galvSteel,pr[0],pr[1],pr[2],eStreet.w-0.4,0.028,0.028,eStreet.r);
    addInst(roof,unitCyl,galvSteel,(x0+x1)*0.5,totH+0.72,(z0+z1)*0.5,0.95,1.15,0.95);
  }

  // Finalize all instanced facade batches
  const tint=new T.Color();
  for(const b of batches.values()){
    const im=new T.InstancedMesh(b.geo,b.material,b.mats.length);
    for(let i=0;i<b.mats.length;i++){
      im.setMatrixAt(i,b.mats[i]);
      im.setColorAt(i,tint.setScalar(b.tones[i]));
    }
    im.computeBoundingBox();
    im.computeBoundingSphere();
    im.castShadow=im.receiveShadow=true;
    im.name="temple-street_facade_details";
    b.parent.add(im);
  }
};
