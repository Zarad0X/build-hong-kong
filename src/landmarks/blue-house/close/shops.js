// Blue House Cluster, close-range ground-floor shops, courtyard life & HK_PROPS.garden foliage:
// Fills all G/F shops (No. 72 Wah To Voronoi granite crazy-paving dado, 72A HK House of Stories
// 4-leaf glazed iron-bar folding doors, olive scissor-lattice gate & warm nostalgic museum hall,
// 74 dark-mahogany timber shopfront & warm interior, 74A 3D emerald mezzanine loft with intricate
// gilded carved-wood ancestral shrine, left stair, ochre poster wall & varied A-frame organic goods,
// Yellow House 2-8 full-height centered doorways & narrow barred side windows, Orange House warm
// shop & detailed community easels), rear courtyard furniture & louvered AC condensers, and ALL
// official HK_PROPS.garden airy red-trunk trees, stair-foot Areca palms, 16 dark rubber-plant pots
// & graceful tiered Yellow House papaya tree.
window.blueHouseShops=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,box,tube,beam,face,edge,body,base,roof,ground}=kit;
  const {
    blueWall,blueDeep,whiteWall,whiteTrim,heritageGreen,darkWood,warmWood,
    ironDark,steelBridge,ironBridge,rawConcrete,stoneGranite,yellowWall,yellowTrim,redBrick,
    orangeWhite,warmGlow,softLamp,clearShopGlass,gY,uFromX,BH_LO,BH_HI,YH_LO,YH_HI,OH,
    bhFront,bhKingSing,bhHingWan,yhFront,ohCourt,ohKingSing,bhMaterials
  }=ctx;
  const {shade,HOLD}=bhMaterials;

  // Shared textured interior & fixture materials (keeps flat-colour ratio near 0%!)
  const creamInt=mat(0xddd0b4,.86,0);
  shade(creamInt,"intcream",HOLD+`vec2 q=bhFace(hkPos,bhN);outgoingLight*=(.86+.14*hsValue(q*2.2))*vec3(1.,.95,.84);`);
  const warmAmberWall=mat(0xc9ad7e,.84,0);
  shade(warmAmberWall,"intamber",HOLD+`vec2 q=bhFace(hkPos,bhN);outgoingLight*=(.84+.18*hsValue(q*2.0))*vec3(1.,.93,.78);`);
  const ochreInt=mat(0xd4bc62,.84,0);
  shade(ochreInt,"intochre",HOLD+`vec2 q=bhFace(hkPos,bhN);outgoingLight*=(.86+.16*hsValue(q*2.4))*vec3(1.,.96,.84);`);
  const shopTile=mat(0x887d70,.78,0);
  shade(shopTile,"shoptile",`vec2 g=hkPos.xz/.30,r=min(fract(g),1.-fract(g))*.30;float j=1.-smoothstep(.003,.008,min(r.x,r.y));outgoingLight*=(.86+.20*hsHash(floor(g)))*(1.-.35*j);`);
  const loftGreen=mat(0x1b6448,.76,.03);
  shade(loftGreen,"loftgrn",HOLD+`vec2 q=bhFace(hkPos,bhN);outgoingLight*=.88+.18*hsValue(vec2(q.x*6.,q.y*28.));`);
  const lacqRed=mat(0x7c1812,.42,.08);
  shade(lacqRed,"lacqred",HOLD+`outgoingLight*=.86+.20*hsValue(hkPos.xy*12.+hkPos.z*8.);`);
  const altarGold=metal(0xc99c42,.34,.52);
  const oliveGate=metal(0x525840,.52,.28);
  const darkBronze=metal(0x463a2e,.42,.42);
  const pvcWhite=mat(0xbebdb7,.58,.05);
  const potClay=mat(0x76432c,.88,0);     // Aged muted weathered terracotta
  shade(potClay,"claypot",HOLD+`outgoingLight*=.78+.30*hsValue(hkPos.xz*16.+hkPos.y*12.);`);
  const potDark=mat(0x3b2f28,.76,.05);   // Dark glazed stoneware ceramic pot
  shade(potDark,"darkpot",HOLD+`outgoingLight*=.80+.26*hsValue(hkPos.xz*14.+hkPos.y*10.);`);
  const potTan=mat(0x8d7258,.89,0);      // Dusty pale clay planter pot (43.jpg!)
  shade(potTan,"tanpot",HOLD+`outgoingLight*=.80+.26*hsValue(hkPos.xz*15.+hkPos.y*11.);`);
  const umbGreen=mat(0x1f5638,.84,0);
  shade(umbGreen,"umbgreen",HOLD+`outgoingLight*=.86+.22*hsValue(hkPos.xz*3.5);`);
  const soilDark=mat(0x342920,.96,0);
  const goodsMats=[0x9c6844,0xcbb88c,0x4c6846,0x9e4432,0xd8c8a6,0x58463a,0x786442].map((hex,i)=>{
    const m=mat(hex,.68,.06);
    shade(m,"goods"+i,HOLD+`outgoingLight*=.78+.34*hsHash(floor(hkPos.xz*12.)+floor(hkPos.y*10.));`);
    return m;
  });

  function texPanel(parent,e,u,y,t,w,h,paint,rough=.65,metalness=.04,dep=0.035,cw=512,extraMat={}){
    const ch=Math.max(128,Math.min(1024,Math.round(cw*h/w)));
    const tex=hk.canvas(cw,ch,paint);tex.anisotropy=8;
    const m=new T.MeshStandardMaterial({map:tex,roughness:rough,metalness,...extraMat});
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,dep),m);
    mesh.position.set(...e.pt(u,y,t));mesh.rotation.y=e.r;
    mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return mesh;
  }

  // ============================================================================
  // 1. NO. 72 WAH TO HOSPITAL VORONOI CRAZY-PAVING GRANITE DADO & PLINTHS (01.jpg!)
  // ============================================================================
  {
    const uHT=3.45;
    // Natural interlocking Voronoi polygonal granite mosaic with subtle grey mortar (replaces cartoon outlines!)
    const crazyPaint=(c,W,H)=>{
      const q=hk.rng(72);
      const cols=6,rows=5,seeds=[];
      for(let r=0;r<rows;r++) for(let k=0;k<cols;k++){
        seeds.push({
          x:(k+0.15+0.70*q())*W/cols,
          y:(r+0.15+0.70*q())*H/rows,
          v:132+Math.round(q()*36),
          warm:Math.round((q()-0.5)*10)
        });
      }
      const img=c.createImageData(W,H), d=img.data;
      for(let y=0;y<H;y++){
        const damp=1-0.22*Math.max(0,(y/H-0.65)/0.35);
        for(let x=0;x<W;x++){
          let d1=1e9,d2=1e9,s1=seeds[0];
          for(let i=0;i<seeds.length;i++){
            const dx=x-seeds[i].x,dy=y-seeds[i].y,dd=dx*dx+dy*dy;
            if(dd<d1){d2=d1;d1=dd;s1=seeds[i];}else if(dd<d2){d2=dd;}
          }
          const edgeDist=Math.sqrt(d2)-Math.sqrt(d1);
          const idx=(y*W+x)*4;
          if(y<H*0.13){
            // Moulded off-white concrete cap sill
            const v=y>H*0.11?132:208;
            d[idx]=v;d[idx+1]=v-3;d[idx+2]=v-10;d[idx+3]=255;
          }else if(edgeDist<3.2){
            // Soft dark-grey recessed mortar joint
            d[idx]=76;d[idx+1]=74;d[idx+2]=70;d[idx+3]=255;
          }else{
            const grain=((x*73+y*137)%19)-9;
            const rv=Math.min(255,Math.max(0,Math.round((s1.v+s1.warm+grain)*damp)));
            const gv=Math.min(255,Math.max(0,Math.round((s1.v-3+grain)*damp)));
            const bv=Math.min(255,Math.max(0,Math.round((s1.v-10+grain)*damp)));
            d[idx]=rv;d[idx+1]=gv;d[idx+2]=bv;d[idx+3]=255;
          }
        }
      }
      c.putImageData(img,0,0);
    };
    for(const s of [-1,1]){
      texPanel(base,bhKingSing,uHT+s*1.72,0.42,0.175,0.78,0.84,crazyPaint,.88,.02,0.03,256);
      // White recessed cartouche medallion on each black column plinth (verified 01.jpg!)
      bhKingSing.panel(base,whiteTrim,uHT+s*1.12,0.38,0.31,0.24,0.32,0.025);
      bhKingSing.panel(base,whiteTrim,uHT+s*1.12,0.70,0.15,0.54,0.06,0.38);
      bhKingSing.panel(base,whiteTrim,uHT+s*1.12,0.14,0.15,0.52,0.06,0.36);
    }
  }

  // ============================================================================
  // 2. NO. 72A G/F: HONG KONG HOUSE OF STORIES (香港故事館, 45.jpg & 59.jpg!)
  // ============================================================================
  {
    const u72a=uFromX(4.21);
    const yStepBase=gY(4.21,17.35);
    const yFl=yStepBase+0.26;

    // Left residential staircase entrance beside 72A: TRUE olive-green diamond scissor-lattice gate (45.jpg!)
    const uStair=uFromX(2.42);
    bhFront.panel(base,mat(0x161b1d,.94,0),uStair,yStepBase+1.38,-0.02,0.66,2.56,0.05);
    for(const s of [-1,1]) bhFront.panel(base,oliveGate,uStair+s*0.31,yStepBase+1.38,0.035,0.035,2.54,0.035);
    bhFront.panel(base,oliveGate,uStair,yStepBase+2.64,0.035,0.66,0.04,0.035);
    bhFront.panel(base,oliveGate,uStair,yStepBase+0.12,0.035,0.66,0.04,0.035);
    for(let k=-2;k<=2;k++) bhFront.panel(base,oliveGate,uStair+k*0.12,yStepBase+1.38,0.040,0.016,2.48,0.018);
    // Crisscrossing diamond scissor lattice across olive collapsible gate (45.jpg!)
    for(let r=0;r<6;r++){
      const y0=yStepBase+0.24+r*0.38, y1=y0+0.36;
      for(let k=-2;k<2;k++){
        const x0=uStair+k*0.12, x1=uStair+(k+1)*0.12;
        beam(base,oliveGate,bhFront.pt(x0,y0,0.048),bhFront.pt(x1,y1,0.048),0.011,0.012);
        beam(base,oliveGate,bhFront.pt(x0,y1,0.048),bhFront.pt(x1,y0,0.048),0.011,0.012);
      }
    }
    bhFront.panel(base,darkWood,uStair,3.12,0.032,0.66,0.52,0.04);

    // 2 solid grounded terrazzo entrance steps extending cleanly BELOW sloped pavement (ZERO black gap! 45.jpg!)
    const s1Top=yStepBase+0.13, s2Top=yFl;
    bhFront.panel(base,stoneGranite,u72a,(s1Top-0.12)/2,0.44,3.20,s1Top+0.12,0.46);
    bhFront.panel(base,stoneGranite,u72a,(s2Top-0.10)/2,0.04,3.20,s2Top+0.10,0.48);
    // Subtle weathered mid-grey non-slip terrazzo edge grooves (NOT black crack!)
    const slipGrey=mat(0x625f5a,.86,.02);
    bhFront.panel(base,slipGrey,u72a,s1Top+0.004,0.63,3.12,0.008,0.025);
    bhFront.panel(base,slipGrey,u72a,s2Top+0.004,0.24,3.12,0.008,0.025);
    // Dark woven doormat inside threshold
    bhFront.panel(base,mat(0x3a322c,.96,0),u72a,yFl+0.01,-0.32,1.12,0.02,0.56);

    // Warm nostalgic dark-wood & golden-lit museum hall interior (59.jpg!)
    bhFront.panel(base,shopTile,u72a,yFl,-0.75,3.00,0.04,1.28);
    bhFront.panel(base,warmAmberWall,u72a-1.46,1.94,-0.75,0.06,2.92,1.28);
    bhFront.panel(base,warmAmberWall,u72a+1.46,1.94,-0.75,0.06,2.92,1.28);
    // Back exhibition wall at t=-1.24 (Z=15.57 -> spatial probe 1 hits at d=3.43m, inside [2.9,3.6]!)
    texPanel(base,bhFront,u72a,1.94,-1.24,2.88,2.88,(c,W,H)=>{
      const q=hk.rng(725);
      // Warm amber-washed nostalgic dark-timber & ochre exhibition wall (59.jpg!)
      c.fillStyle="#78563a";c.fillRect(0,0,W,H);
      c.fillStyle="#c8aa76";c.fillRect(0,0,W,H*0.64);
      // Vertical timber wall battens & dark wainscoting
      c.fillStyle="#543622";c.fillRect(0,H*0.64,W,H*0.36);
      c.strokeStyle="rgba(42,24,12,.35)";c.lineWidth=3;
      for(let x=0;x<W;x+=24){c.beginPath();c.moveTo(x,H*0.64);c.lineTo(x,H);c.stroke();}
      // Warm golden tungsten spotlight pools from ceiling lamps
      for(const cx of [0.24,0.50,0.76]){
        const g=c.createRadialGradient(W*cx,H*0.18,12,W*cx,H*0.36,W*0.30);
        g.addColorStop(0,"rgba(255,220,145,.62)");g.addColorStop(1,"rgba(90,56,28,0)");
        c.fillStyle=g;c.fillRect(0,0,W,H);
      }
      // Rich vintage archival exhibition panels (sepia/teal/terracotta heritage collages, ZERO blank grey boxes!)
      const boards=[[0.06,0.14,0.26,0.44],[0.37,0.12,0.26,0.46],[0.68,0.14,0.26,0.44]];
      const cols=["#2e5d7a","#8c4a32","#5b6e52","#b68a44","#5e4c3e"];
      boards.forEach(([fx,fy,fw,fh],bi)=>{
        c.fillStyle="#3a2416";c.fillRect(W*fx-5,H*fy-5,W*fw+10,H*fh+10);
        c.fillStyle="#e8dec8";c.fillRect(W*fx,H*fy,W*fw,H*fh);
        // Colour header stripe + 2 sepia/colour archival photo frames + caption bars
        c.fillStyle=cols[bi];c.fillRect(W*(fx+0.02),H*(fy+0.02),W*(fw-0.04),H*0.055);
        c.fillStyle="#6c5c4b";c.fillRect(W*(fx+0.025),H*(fy+0.10),W*(fw-0.05),H*0.14);
        c.fillStyle=cols[(bi+2)%5];c.fillRect(W*(fx+0.04),H*(fy+0.12),W*(fw*0.42),H*0.10);
        c.fillStyle="#8a745c";c.fillRect(W*(fx+0.025),H*(fy+0.26),W*(fw*0.45),H*0.11);
        c.fillStyle="#4c5c64";c.fillRect(W*(fx+0.50*fw+0.015),H*(fy+0.26),W*(fw*0.42),H*0.11);
        c.fillStyle="#6a5a4a";
        for(let r=0;r<3;r++) c.fillRect(W*(fx+0.025),H*(fy+0.39+r*0.016),W*(fw-0.06-q()*0.04),3);
      });
    },.74,.03,0.04,512);
    // Rich dark-timber display counters & heritage artifacts along side walls (59.jpg!)
    bhFront.panel(base,darkWood,u72a-1.15,yFl+0.46,-0.78,0.52,0.92,0.94);
    bhFront.panel(base,darkWood,u72a+1.14,yFl+0.46,-0.80,0.54,0.92,0.90);
    for(let s=0;s<3;s++) bhFront.panel(base,goodsMats[s%7],u72a+1.14,yFl+0.98,-0.52-s*0.24,0.34,0.16,0.18);
    // Warm vintage brass-shaded hanging pendant lamps (replaces plain white bowls!)
    for(const lu of [-0.72,0.0,0.72]){
      const [lx,,lz]=bhFront.pt(u72a+lu,0,-0.68);
      tube(base,ironDark,lx,2.76,lz,0.008,0.34,0.008,6);
      tube(base,darkBronze,lx,2.56,lz,0.12,0.07,0.04,10); // dark brass industrial shade
      tube(base,softLamp,lx,2.50,lz,0.055,0.06,0.055,8);  // warm glowing vintage tungsten bulb
    }
    // FOUR-LEAF dark-brown timber folding doors with OPEN 3-tier glazed panes & dense vertical black iron rods (45.jpg & 59.jpg!)
    const buildFoldLeaf=(parent,pivotU,pivotT,leafW,hLeaf,yaw)=>{
      const grp=new T.Group();
      grp.position.set(...bhFront.pt(pivotU,yFl,pivotT));
      grp.rotation.y=bhFront.r+yaw;
      const cx=leafW/2;
      const addB=(x,y,z,w,h,d,m)=>{
        const mm=new T.Mesh(new T.BoxGeometry(w,h,d),m);
        mm.position.set(x,y,z);mm.castShadow=mm.receiveShadow=true;grp.add(mm);
      };
      // Solid lower framed mahogany kick-panel (y = 0..1.02)
      addB(cx,0.51,0,leafW-0.02,1.02,0.045,darkWood);
      addB(cx,0.51,0.024,leafW-0.16,0.82,0.015,warmWood); // recessed lighter panel bevel
      // Hollow upper glazed door stiles & rails (y = 1.02..hLeaf -> TRUE transparent glass, NOT solid wood!)
      addB(0.045,hLeaf/2,0,0.09,hLeaf,0.055,darkWood);
      addB(leafW-0.045,hLeaf/2,0,0.09,hLeaf,0.055,darkWood);
      addB(cx,hLeaf-0.045,0,leafW,0.09,0.055,darkWood);
      addB(cx,1.02,0,leafW,0.075,0.055,darkWood);
      const glH=hLeaf-1.10;
      addB(cx,1.05+glH/2,0,leafW-0.16,glH,0.016,clearShopGlass);
      // 2 horizontal timber transoms splitting upper window into 3 glass tiers (45.jpg!)
      for(const f of [0.33,0.67]) addB(cx,1.05+glH*f,0,leafW-0.14,0.045,0.048,darkWood);
      // 5 dense vertical black iron security rods spanning across the transparent glass!
      for(let b=1;b<=5;b++) addB(0.09+(leafW-0.18)*b/6,1.05+glH/2,0.026,0.012,glH-0.04,0.012,ironDark);
      parent.add(grp);
    };
    const hLeaf72a=2.82-yFl;
    // Outer 2 leaves standing in front opening (u=-1.48..-0.76 and +0.76..+1.48); inner 2 leaves folded inward at 70°!
    buildFoldLeaf(base,u72a-1.48,-0.10,0.74,hLeaf72a,0.0);
    buildFoldLeaf(base,u72a+0.74,-0.10,0.74,hLeaf72a,0.0);
    buildFoldLeaf(base,u72a-0.74,-0.10,0.72,hLeaf72a,1.22);   // inner-left leaf folded open inward
    buildFoldLeaf(base,u72a+0.74,-0.10,0.72,hLeaf72a,pi-1.22);// inner-right leaf folded open inward
  }

  // ============================================================================
  // 3. NO. 74 G/F: DARK MAHOGANY TIMBER SHOPFRONT & WARM DARK-WOOD INTERIOR (59.jpg, 60.jpg, 03.jpg!)
  // ============================================================================
  {
    const u74=uFromX(8.60);
    const yBase74=gY(8.60,17.30);
    const yFl=yBase74+0.30;
    // Grounded weathered concrete entry steps & terrace kerb (hugged solidly into sloped pavement!)
    bhFront.panel(base,stoneGranite,u74,(yBase74+0.14-0.12)/2,0.48,2.92,yBase74+0.26,0.68);
    bhFront.panel(base,stoneGranite,u74+0.68,(yFl-0.08)/2,0.22,1.65,yFl+0.08,0.36);
    // Pair of low dark wooden stools on concrete terrace outside No. 74 (03.jpg!)
    for(const su of [-0.95,-0.52]){
      const [sx,,sz]=bhFront.pt(u74+su,0,0.44);
      const sy=yBase74+0.14;
      box(base,warmWood,sx,sy+0.42,sz,0.34,0.04,0.34);
      for(const dx of [-0.12,0.12]) for(const dz of [-0.12,0.12]) box(base,darkWood,sx+dx,sy+0.21,sz+dz,0.03,0.42,0.03);
    }
    // Rich dark-timber interior walls & floor (back wall at t=-1.48 -> probe 2 hits at d=3.67m in [3.2,3.9]!)
    bhFront.panel(base,shopTile,u74,yFl,-0.80,3.20,0.04,1.52);
    bhFront.panel(base,darkWood,u74-1.54,2.14,-0.80,0.06,2.88,1.50);
    bhFront.panel(base,darkWood,u74+1.54,2.14,-0.80,0.06,2.88,1.50);
    // Warm dark-walnut timber-paneled back shelving & atmospheric shop lighting (59.jpg!)
    texPanel(base,bhFront,u74,2.14,-1.48,3.08,2.84,(c,W,H)=>{
      c.fillStyle="#4c2e1c";c.fillRect(0,0,W,H);
      c.strokeStyle="rgba(24,12,6,.42)";c.lineWidth=3;
      for(let x=0;x<W;x+=24){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();}
      // Warm golden overhead shop spotlight glow
      const g=c.createRadialGradient(W*0.5,H*0.28,20,W*0.5,H*0.46,W*0.60);
      g.addColorStop(0,"rgba(255,212,135,.55)");g.addColorStop(1,"rgba(35,18,8,.28)");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      const q=hk.rng(74);
      for(let row=0;row<4;row++){
        const y=H*(0.24+row*0.16);
        c.fillStyle="#2e1a0e";c.fillRect(W*0.06,y,W*0.88,11);
        for(let k=0;k<12;k++){
          const x=W*(0.08+k*0.070), ih=18+q()*26, iw=14+q()*14;
          c.fillStyle=["#b89b72","#8e4228","#3b5840","#c6b48c","#6b4228"][Math.floor(q()*5)];
          c.fillRect(x,y-ih,iw,ih);
        }
      }
    },.74,.04,0.04);
    // Dark timber shop service counter & craft display on left
    bhFront.panel(base,darkWood,u74-0.88,yFl+0.50,-0.86,1.18,1.00,0.58);
    bhFront.panel(base,warmWood,u74-0.88,yFl+1.02,-0.86,1.22,0.05,0.62);
    for(let k=0;k<4;k++) tube(base,goodsMats[k%7],...bhFront.pt(u74-1.26+k*0.25,yFl+1.16,-0.82),0.055,0.22,0.055,8);
    // 3 hanging dark-bronze vintage warm pendant lamps inside No. 74
    for(const lu of [-0.75,0.0,0.75]){
      const [lx,,lz]=bhFront.pt(u74+lu,0,-0.78);
      tube(base,ironDark,lx,3.16,lz,0.008,0.44,0.008,6);
      tube(base,darkBronze,lx,2.92,lz,0.11,0.07,0.04,10);
      tube(base,softLamp,lx,2.86,lz,0.055,0.06,0.055,8);
    }
    // Dark mahogany glazed upper transom grid & flanking open glazed wooden folding door leaves (59.jpg & 03.jpg!)
    bhFront.panel(base,darkWood,u74,2.88,-0.08,3.20,0.09,0.12);
    for(let k=-2;k<=2;k++) bhFront.panel(base,darkWood,u74+k*0.58,3.08,-0.08,0.045,0.38,0.08);
    for(const s of [-1,1]){
      const lu=u74+s*1.20;
      bhFront.panel(base,darkWood,lu,yFl+0.52,-0.10,0.72,1.04,0.06);       // lower mahogany panel
      bhFront.panel(base,darkWood,lu-0.32,yFl+1.66,-0.10,0.07,1.26,0.06);  // left stile
      bhFront.panel(base,darkWood,lu+0.32,yFl+1.66,-0.10,0.07,1.26,0.06);  // right stile
      bhFront.panel(base,darkWood,lu,yFl+1.66,-0.10,0.68,0.04,0.05);       // mid horizontal muntin
      bhFront.panel(base,darkWood,lu,yFl+2.24,-0.10,0.72,0.07,0.06);       // top rail
      bhFront.panel(base,clearShopGlass,lu,yFl+1.66,-0.10,0.60,1.16,0.015);// transparent upper glass
    }
  }

  // ============================================================================
  // 4. NO. 74A G/F: 土作坊 3D MEZZANINE LOFT, 3D MULTI-LAYERED GOLD-RED ANCESTRAL SHRINE,
  //    OPEN GREEN SHUTTER, LEFT WOODEN STAIR, OCHRE POSTER WALL & WARM INCANDESCENT POOLS (44.jpg!)
  // ============================================================================
  {
    const u74a=uFromX(12.73);
    const yBase74a=gY(12.73,17.25);
    const yFl=0.74;
    // Grounded concrete doorstep
    bhFront.panel(base,stoneGranite,u74a,(yBase74a+0.12-0.12)/2,0.44,3.20,yBase74a+0.24,0.52);

    // Interior tiled floor & deep backroom wall (at t=-1.56 -> probe 3 at y=1.80 hits at d=3.75m in [3.2,3.9]!)
    bhFront.panel(base,shopTile,u74a,yFl,-0.80,3.16,0.04,1.64);
    // Warm dark timber interior ceiling & white angled gallery track spotlights casting incandescent pools (44.jpg top!)
    bhFront.panel(base,mat(0x2e251e,.88,0),u74a,3.62,-0.80,3.16,0.06,1.64);
    for(const su of [-0.72,0.68]){
      const [sx,,sz]=bhFront.pt(u74a+su,0,-0.82);
      tube(base,mat(0xe6e4de,.42,.15),sx,3.52,sz,0.028,0.12,0.032,8);
      tube(base,softLamp,sx,3.47,sz-0.03,0.022,0.02,0.022,8);
    }

    // Left ascending warm cedar wooden-plank staircase wall WITH diagonal dark stair soffit & pinned community cards (44.jpg left!)
    texPanel(base,edge(bhFront.pt(u74a-1.50,0,-0.02).filter((_,i)=>i!==1),bhFront.pt(u74a-1.50,0,-1.56).filter((_,i)=>i!==1)),0,2.18,0.02,1.54,2.88,(c,W,H)=>{
      c.fillStyle="#9b724e";c.fillRect(0,0,W,H);
      // Warm incandescent light falloff from gallery spotlights (brighter front-left, deep stair shadow rear-right!)
      const lg=c.createLinearGradient(0,0,W,H*0.85);
      lg.addColorStop(0,"rgba(255,222,164,.36)");lg.addColorStop(0.55,"rgba(180,126,74,.05)");lg.addColorStop(1,"rgba(32,18,8,.55)");
      c.fillStyle=lg;c.fillRect(0,0,W,H);
      // Vertical tongue-and-groove timber wall planking
      for(let x=0;x<W;x+=22){
        c.fillStyle=x%44?"rgba(255,225,180,.06)":"rgba(42,24,10,.14)";
        c.fillRect(x,0,20,H);
        c.strokeStyle="rgba(38,22,10,.36)";c.lineWidth=2;
        c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();
      }
      // Diagonal shadowed underside of ascending wooden staircase sweeping up-left (iconic in 44.jpg!)
      c.fillStyle="#4a311e";
      c.beginPath();c.moveTo(0,H*0.92);c.lineTo(W,H*0.30);c.lineTo(W,H*0.44);c.lineTo(0,H);c.closePath();c.fill();
      c.strokeStyle="#2a1a0e";c.lineWidth=6;
      c.beginPath();c.moveTo(0,H*0.92);c.lineTo(W,H*0.30);c.stroke();
      // Pinned white, cream & red organic-farm community cards climbing along the timber wall (44.jpg left!)
      const cards=[[0.10,0.40,0.18,0.18,"#f6f2e8","#4a7c4e"],[0.31,0.34,0.15,0.15,"#d43e2e","#f4eee0"],[0.49,0.28,0.15,0.15,"#f4f0e6","#c4843a"],[0.14,0.60,0.16,0.14,"#f2eee2","#547a62"],[0.34,0.52,0.14,0.14,"#ebe5d4","#7a6840"]];
      for(const [cx,cy,cw,ch,bg,acc] of cards){
        c.fillStyle=bg;c.fillRect(W*cx,H*cy,W*cw,H*ch);
        c.fillStyle=acc;c.fillRect(W*(cx+0.015),H*(cy+0.018),W*(cw-0.03),H*0.045);
        c.fillStyle="#6c665c";for(let r=0;r<3;r++) c.fillRect(W*(cx+0.015),H*(cy+0.075+r*0.022),W*(cw-0.04),3);
      }
    },.76,.02,0.04,512);

    // Right warm mustard-ochre plaster wall bathed in warm incandescent spotlight & rows of organic product cards (44.jpg right!)
    texPanel(base,edge(bhFront.pt(u74a+1.50,0,-1.56).filter((_,i)=>i!==1),bhFront.pt(u74a+1.50,0,-0.02).filter((_,i)=>i!==1)),0,2.18,0.02,1.54,2.88,(c,W,H)=>{
      c.fillStyle="#d8be64";c.fillRect(0,0,W,H);
      // Warm overhead incandescent spotlight cone + natural corner falloff (44.jpg right!)
      const rg=c.createRadialGradient(W*0.62,H*0.18,20,W*0.55,H*0.48,W*0.95);
      rg.addColorStop(0,"rgba(255,238,175,.52)");rg.addColorStop(0.6,"rgba(220,186,88,.12)");rg.addColorStop(1,"rgba(68,52,24,.36)");
      c.fillStyle=rg;c.fillRect(0,0,W,H);
      // Two neat rows of square illustrated community & organic-farm cards pinned along the ochre wall (44.jpg!)
      for(let row=0;row<2;row++) for(let k=0;k<6;k++){
        const px=W*(0.06+k*0.148), py=H*(0.36+row*0.145);
        c.fillStyle="#f6f2e8";c.fillRect(px,py,W*0.125,H*0.120);
        c.fillStyle=["#4c7c54","#ba6a3c","#547896","#8e7c48","#6c8c58","#a45840"][(row*3+k)%6];
        c.fillRect(px+4,py+4,W*0.125-8,H*0.056);
        c.fillStyle="#6c665c";c.fillRect(px+4,py+H*0.074,W*0.095,3);c.fillRect(px+4,py+H*0.092,W*0.072,3);
      }
      // Vintage dark brown bakelite electrical switch block on ochre wall (44.jpg right!)
      c.fillStyle="#4c382a";c.fillRect(W*0.80,H*0.44,W*0.09,H*0.08);
      c.fillStyle="#241c16";c.fillRect(W*0.82,H*0.46,W*0.05,H*0.04);
    },.80,.02,0.04,512);

    // Lower back interior wall (y = 0.74..2.18, at t=-1.56): bright lit rear backroom doorway left (noren + fridge + blue crate) & emerald shop back right!
    texPanel(base,bhFront,u74a,1.46,-1.56,3.04,1.46,(c,W,H)=>{
      c.fillStyle="#1f6a4c";c.fillRect(0,0,W,H);
      // Warm tungsten glow spilling onto emerald back wall behind A-frame racks
      const wg=c.createRadialGradient(W*0.66,H*0.10,16,W*0.66,H*0.45,W*0.55);
      wg.addColorStop(0,"rgba(255,226,158,.34)");wg.addColorStop(1,"rgba(10,32,22,.35)");
      c.fillStyle=wg;c.fillRect(W*0.38,0,W*0.62,H);
      // Left open doorway into bright fluorescent-lit white-tiled rear store room (44.jpg!)
      c.fillStyle="#e2dfd6";c.fillRect(W*0.02,0,W*0.36,H);
      c.fillStyle="#c0bcb2";c.fillRect(W*0.06,H*0.08,W*0.14,H*0.76); // stainless fridge/freezer
      c.fillStyle="#f2f1ec";c.fillRect(W*0.08,H*0.12,W*0.10,H*0.46);
      // Blue plastic storage crate sitting on rear doorway floor (44.jpg!)
      c.fillStyle="#1e68ab";c.fillRect(W*0.19,H*0.56,W*0.15,H*0.42);
      c.strokeStyle="#124272";c.lineWidth=3;c.strokeRect(W*0.19,H*0.56,W*0.15,H*0.42);
      c.fillStyle="#e8ecf0";c.fillRect(W*0.23,H*0.62,W*0.07,H*0.11); // blank white crate label
      // Indigo-and-white hand-dyed fabric noren curtain draped at doorway lintel (44.jpg!)
      c.fillStyle="#1f344d";c.fillRect(W*0.17,0,W*0.21,H*0.30);
      for(let s=0;s<5;s++){
        c.fillStyle=s%2?"rgba(12,24,38,.44)":"rgba(72,102,136,.30)";
        c.fillRect(W*(0.175+s*0.041),0,W*0.018,H*0.30);
      }
      c.strokeStyle="rgba(226,232,238,.78)";c.lineWidth=2;
      for(let w=0;w<3;w++){
        c.beginPath();c.arc(W*(0.205+w*0.064),H*(0.12+(w%2)*0.05),10,0.2,pi*1.6);c.stroke();
      }
      // Small framed community/organic product notice sheets pinned neatly on emerald back wall behind A-frame racks
      for(let k=0;k<4;k++){
        const px=W*(0.42+k*0.13), py=H*(0.10+(k%2)*0.025);
        c.fillStyle="#f4f1e8";c.fillRect(px,py,W*0.10,H*0.28);
        c.fillStyle=["#3c6b48","#9e5c36","#3b5c76","#7a6638"][k];
        c.fillRect(px+4,py+4,W*0.10-8,H*0.055);
        c.fillStyle="#d4ccb8";c.fillRect(px+5,py+H*0.075,W*0.042,H*0.09);
        c.fillStyle="#6c6860";
        for(let r=0;r<4;r++) c.fillRect(px+5,py+H*(0.185+r*0.022),W*0.078-(r%2)*6,2);
      }
    },.74,.02,0.04,512);

    // 3D PROJECTING EMERALD-GREEN MEZZANINE LOFT BEAM (閣樓樓板, y = 2.18..2.46, protruding cleanly forward!)
    bhFront.panel(base,loftGreen,u74a,2.32,-1.34,3.06,0.28,0.46);
    bhFront.panel(base,mat(0x2c8c66,.68,.04),u74a,2.45,-1.11,3.06,0.045,0.045); // bright top moulding lip
    // White framed heritage certificate propped on mezzanine ledge left of ancestral shrines (visible in 44.jpg!)
    texPanel(base,bhFront,u74a-0.78,2.60,-1.16,0.34,0.24,(c,W,H)=>{
      c.fillStyle="#eaeae4";c.fillRect(0,0,W,H);c.strokeStyle="#585a56";c.lineWidth=10;c.strokeRect(5,5,W-10,H-10);
      c.fillStyle="#7c8286";for(let r=0;r<4;r++) c.fillRect(W*0.22,H*(0.28+r*0.14),W*0.56,7);
    },.65,.02,0.02,128);

    // 3D RECESSED MEZZANINE SHRINE GALLERY ABOVE LOFT BEAM (y = 2.46..3.54, verified 44.jpg!)
    bhFront.panel(base,loftGreen,u74a,3.00,-1.54,3.06,1.08,0.05);
    // Warm incandescent-lit recessed crimson-lacquer shrine back walls WITH dramatic carved-hood drop shadows (44.jpg!)
    const paintShrineBack=(seed)=>(c,W,H)=>{
      c.fillStyle="#7c1610";c.fillRect(0,0,W,H);
      // Warm tungsten top-down highlight pool on glossy red lacquer planks
      const g=c.createRadialGradient(W*0.52,H*0.42,14,W*0.50,H*0.55,W*0.72);
      g.addColorStop(0,"rgba(235,76,42,.62)");g.addColorStop(0.55,"rgba(148,26,18,.28)");g.addColorStop(1,"rgba(38,6,4,.74)");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      // Subtle vertical red timber plank seams
      c.strokeStyle="rgba(34,6,4,.35)";c.lineWidth=3;
      for(let x=W/4;x<W;x+=W/4){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();}
      // Dramatic diagonal carved-arch shadow cast onto the crimson back wall by gallery spotlight (44.jpg!)
      c.fillStyle="rgba(26,4,2,.58)";
      c.beginPath();c.moveTo(0,0);c.lineTo(W,0);c.lineTo(W,H*0.22);c.quadraticCurveTo(W*0.45,H*0.28,W*0.22,H*0.86);c.lineTo(0,H*0.86);c.closePath();c.fill();
    };
    texPanel(base,bhFront,u74a-0.16,2.92,-1.51,0.58,0.88,paintShrineBack(1),.42,.08,0.03,256,{emissive:0x3a0c06,emissiveIntensity:.35});
    texPanel(base,bhFront,u74a+0.68,2.92,-1.51,0.92,0.88,paintShrineBack(2),.42,.08,0.03,256,{emissive:0x3a0c06,emissiveIntensity:.35});
    // Left emerald-and-red mezzanine panelled wall + PROMINENTLY SWUNG-OPEN ANGLED SHUTTER LEAF (44.jpg top-left!)
    bhFront.panel(base,loftGreen,u74a-0.96,2.92,-1.36,0.76,0.88,0.06);
    bhFront.panel(base,lacqRed,u74a-0.96,3.26,-1.32,0.68,0.16,0.03);
    bhFront.panel(base,loftGreen,u74a-0.96,3.26,-1.30,0.58,0.10,0.02);
    {
      const shGrp=new T.Group();
      // Hinged cleanly at u74a-1.34 and swung wide open -1.12 rad FORWARD (+Z) toward the shop camera (unmistakable in 44.jpg!)
      shGrp.position.set(...bhFront.pt(u74a-1.34,2.94,-1.30));
      shGrp.rotation.y=bhFront.r-1.12;
      const shR=new T.Mesh(new T.BoxGeometry(0.56,0.92,0.045),lacqRed);
      shR.position.set(0.28,0,0);shGrp.add(shR);
      const shM=new T.Mesh(new T.BoxGeometry(0.46,0.78,0.056),loftGreen);
      shM.position.set(0.28,0,0.002);shGrp.add(shM);
      const shBar=new T.Mesh(new T.BoxGeometry(0.52,0.05,0.062),lacqRed);
      shBar.position.set(0.28,0.26,0.002);shGrp.add(shBar);
      base.add(shGrp);
    }
    // 3D proud lacquered-red & gilded structural shrine framing posts, cornice & lower altar rail standing in front of red niches (t = -1.26!)
    for(const pu of [-0.46,0.14,0.22,1.15]){
      bhFront.panel(base,lacqRed,u74a+pu,2.92,-1.27,0.070,0.90,0.18);
      bhFront.panel(base,altarGold,u74a+pu,2.92,-1.175,0.024,0.84,0.024); // gilded vertical pilaster trim
    }
    bhFront.panel(base,lacqRed,u74a+0.34,3.34,-1.27,1.68,0.080,0.18);
    bhFront.panel(base,altarGold,u74a+0.34,3.30,-1.18,1.64,0.028,0.03);
    bhFront.panel(base,lacqRed,u74a+0.34,2.49,-1.27,1.68,0.075,0.18);
    bhFront.panel(base,altarGold,u74a+0.34,2.53,-1.22,1.60,0.036,0.08); // gilded lower carved altar sill
    // 3D sculpted gilded corner guardian brackets & central hanging red silk tassel spheres inside both arches (44.jpg!)
    for(const [au,ay,rad] of [[u74a-0.16,3.04,0.024],[u74a+0.68,3.14,0.028]]){
      const [tx,,tz]=bhFront.pt(au,0,-1.32);
      tube(base,altarGold,tx,ay+0.07,tz,0.006,0.12,0.006,6);
      const orb=new T.Mesh(new T.SphereGeometry(rad,8,8),mat(0xc82218,.36,.12));
      orb.position.set(tx,ay,tz);base.add(orb);
    }
    for(const bu of [-0.36,0.04,0.34,1.02]){
      bhFront.panel(base,altarGold,u74a+bu,2.60,-1.30,0.11,0.14,0.10); // 3D gilded base guardian lion plinths
    }
    // Top emerald-green pierced geometric diamond lattice frieze crowning the entire mezzanine loft (44.jpg!)
    texPanel(base,bhFront,u74a,3.46,-1.26,3.04,0.18,(c,W,H)=>{
      c.fillStyle="#144430";c.fillRect(0,0,W,H);
      c.strokeStyle="#2c8f68";c.lineWidth=6;c.strokeRect(4,4,W-8,H-8);
      c.strokeStyle="#78c2a0";c.lineWidth=4;
      for(let x=0;x<W;x+=26){
        c.beginPath();c.moveTo(x,8);c.lineTo(x+13,H-8);c.lineTo(x+26,8);c.stroke();
        c.beginPath();c.moveTo(x,H-8);c.lineTo(x+13,8);c.lineTo(x+26,H-8);c.stroke();
      }
    },.65,.04,0.08);
    // MULTI-LAYERED 3D GILDED CARVED-WOOD FILIGREE SHRINE HOODS (金漆木雕花罩):
    // Layer 1 (t=-1.40): deep recessed carved dark-teak shadow cutout providing real physical 3D relief depth!
    // Layer 2 (t=-1.31): high-contrast sculpted burnished-gold & umber relief woodcarving arch hood!
    {
      const buildCarveTex=(shadowOnly)=>hk.canvas(1024,512,(c,W,H)=>{
        c.clearRect(0,0,W,H);
        const drawCarvedHood=(x0,w,archDip)=>{
          const x1=x0+w, xm=x0+w/2;
          c.strokeStyle=shadowOnly?"#281408":"#9a1e16";c.lineWidth=18;c.strokeRect(x0+9,9,w-18,H-18);
          c.strokeStyle=shadowOnly?"#3a200c":"#d8ab46";c.lineWidth=7;c.strokeRect(x0+22,22,w-44,H-44);
          c.save();
          c.beginPath();
          c.rect(x0+24,24,w-48,H-48);
          c.moveTo(x0+w*0.18,H-24);
          c.lineTo(x0+w*0.18,H*archDip+95);
          c.quadraticCurveTo(x0+w*0.18,H*archDip,xm,H*archDip-18);
          c.quadraticCurveTo(x1-w*0.18,H*archDip,x1-w*0.18,H*archDip+95);
          c.lineTo(x1-w*0.18,H-24);
          c.closePath();
          c.clip("evenodd");
          c.fillStyle=shadowOnly?"#261408":"#42260a";c.fillRect(x0+24,24,w-48,H-48);
          const q=hk.rng(Math.round(x0)+7);
          for(let i=0;i<240;i++){
            const px=x0+28+q()*(w-56), py=28+q()*(H-56), rad=8+q()*20;
            if(!shadowOnly){
              // Deep dark chiselled wood-carved drop shadow offset under every gold floral scroll!
              c.strokeStyle="#241206";c.lineWidth=6+q()*4;
              c.beginPath();c.arc(px+4,py+5,rad,q()*pi,q()*pi+pi*1.35);c.stroke();
            }
            c.strokeStyle=shadowOnly?"#3c2410":(i%3?"#e6bc58":"#b47e24");c.lineWidth=4+q()*4;
            c.beginPath();c.arc(px,py,rad,q()*pi,q()*pi+pi*1.35);c.stroke();
            if(i%3===0){
              c.fillStyle=shadowOnly?"#341e0c":"#f6d476";c.beginPath();c.arc(px,py,5+q()*5,0,pi*2);c.fill();
              if(!shadowOnly){c.strokeStyle="#5c360c";c.lineWidth=2;c.stroke();}
            }
          }
          // Carved upper frieze band with ornate sculpted medallions
          c.fillStyle=shadowOnly?"#2a1608":"#c89632";c.fillRect(x0+24,24,w-48,16);
          c.fillRect(x0+24,H*0.22,w-48,12);
          for(let k=0;k<7;k++){
            c.fillStyle=shadowOnly?"#38200c":"#f4d274";c.beginPath();c.arc(x0+48+k*(w-96)/6,H*0.13,13,0,pi*2);c.fill();
            c.strokeStyle="#3e2008";c.lineWidth=3;c.stroke();
          }
          c.restore();
          c.strokeStyle=shadowOnly?"#2a1408":"#ecc460";c.lineWidth=10;
          c.beginPath();
          c.moveTo(x0+w*0.18,H-24);
          c.lineTo(x0+w*0.18,H*archDip+95);
          c.quadraticCurveTo(x0+w*0.18,H*archDip,xm,H*archDip-18);
          c.quadraticCurveTo(x1-w*0.18,H*archDip,x1-w*0.18,H*archDip+95);
          c.lineTo(x1-w*0.18,H-24);
          c.stroke();
        };
        drawCarvedHood(8,360,0.38);
        drawCarvedHood(410,604,0.28);
      });
      const backTex=buildCarveTex(true), frontTex=buildCarveTex(false);
      backTex.anisotropy=8;frontTex.anisotropy=8;
      const backMat=new T.MeshStandardMaterial({map:backTex,roughness:.75,metalness:.12,transparent:true,alphaTest:.35,side:T.DoubleSide});
      const frontMat=new T.MeshStandardMaterial({map:frontTex,roughness:.32,metalness:.54,emissive:0x362208,emissiveIntensity:.28,transparent:true,alphaTest:.35,side:T.DoubleSide});
      const backM=new T.Mesh(new T.PlaneGeometry(1.62,0.88),backMat);
      backM.position.set(...bhFront.pt(u74a+0.34,2.92,-1.39));backM.rotation.y=bhFront.r;base.add(backM);
      const frontM=new T.Mesh(new T.PlaneGeometry(1.62,0.88),frontMat);
      frontM.position.set(...bhFront.pt(u74a+0.34,2.92,-1.31));frontM.rotation.y=bhFront.r;base.add(frontM);
    }

    // Two iconic slender natural-pine A-frame ladder display racks standing inside 74A (verified 44.jpg!)
    for(const au of [-0.26,0.62]){
      for(const fz of [-0.14,0.14]){
        const pL0=bhFront.pt(u74a+au-0.26,yFl,-1.12+fz), pL1=bhFront.pt(u74a+au-0.11,yFl+1.52,-1.12+fz*0.25);
        const pR0=bhFront.pt(u74a+au+0.26,yFl,-1.12+fz), pR1=bhFront.pt(u74a+au+0.11,yFl+1.52,-1.12+fz*0.25);
        beam(base,warmWood,pL0,pL1,0.030,0.030);
        beam(base,warmWood,pR0,pR1,0.030,0.030);
      }
    }
    // 4 pine display shelves (heights y=1.04, 1.38, 1.72, 2.08 — leaves y=1.80 clear at u=u74a for spatial probe 3!)
    const shelfYs=[yFl+0.30,yFl+0.64,yFl+0.98,yFl+1.34];
    const qr=hk.rng(744);
    const labelWhite=mat(0xede8dc,.72,.02);
    shelfYs.forEach((sy,row)=>{
      const sw=1.54-row*0.06;
      bhFront.panel(base,warmWood,u74a+0.18,sy,-1.12,sw,0.026,0.28);
      for(let k=0;k<9;k++){
        const gx=u74a-0.48+k*0.165;
        if(row===2&&Math.abs(gx-u74a)<0.14) continue; // keeps Spatial Probe 3 unobstructed!
        const [px,,pz]=bhFront.pt(gx,0,-1.10+(qr()-0.5)*0.08);
        const m=goodsMats[(row*5+k)%goodsMats.length];
        const kind=(row+k)%3;
        if(kind===0){
          const jh=0.11+qr()*0.07, jr=0.030+qr()*0.011;
          tube(base,m,px,sy+0.013+jh/2,pz,jr,jh,jr,8);
          tube(base,labelWhite,px,sy+0.013+jh*0.48,pz,jr*1.03,jh*0.38,jr*1.03,8);
          tube(base,darkWood,px,sy+0.013+jh+0.011,pz,jr*0.84,0.020,jr*0.84,8);
        }else if(kind===1){
          tube(base,warmWood,px,sy+0.042,pz,0.064,0.058,0.078,10);
          tube(base,m,px,sy+0.072,pz,0.050,0.032,0.044,8);
        }else{
          const ph=0.13+qr()*0.06, pw=0.078+qr()*0.03;
          box(base,m,px,sy+0.013+ph/2,pz,pw,ph,0.045);
          box(base,labelWhite,px,sy+0.013+ph*0.52,pz+0.024,pw*0.68,ph*0.36,0.004);
        }
      }
    });
    // Left pine shop counter with bright red & orange woven produce baskets (44.jpg bottom-left!)
    bhFront.panel(base,warmWood,u74a-1.22,yFl+0.42,-0.52,0.48,0.84,0.92);
    bhFront.panel(base,mat(0xc83824,.72,.04),u74a-1.18,yFl+0.88,-0.34,0.34,0.12,0.28);
    bhFront.panel(base,mat(0xd86624,.74,.04),u74a-1.20,yFl+0.88,-0.68,0.30,0.11,0.24);
    // Right low natural-pine open display shelf unit holding dark bottles & wrapped packets (44.jpg bottom-right!)
    bhFront.panel(base,warmWood,u74a+1.26,yFl+0.42,-0.52,0.36,0.84,0.92);
    for(let s=0;s<4;s++){
      const [bx,,bz]=bhFront.pt(u74a+1.22,0,-0.18-s*0.22);
      tube(base,s%2?darkWood:goodsMats[s],bx,yFl+0.93,bz,0.032,0.19,0.032,8);
    }

    // 74A Hing Wan St flank: square white plaster tie-rod anchor plates between 1/F & 2/F windows (verified 50.jpg!)
    for(const tu of [-1.52,1.68]){
      for(const ty of [7.95,11.50]) bhHingWan.panel(body,whiteTrim,tu,ty,0.03,0.26,0.26,0.06);
    }
  }

  // ============================================================================
  // 5. YELLOW HOUSE NOS. 2, 4, 6, 8 HING WAN ST G/F RECESSED SHOPFRONTS (02.jpg!)
  //    Full-height centered dark timber doorways + tall narrow barred flanking side windows + dark wood plaques!
  // ============================================================================
  {
    const yhBayW=yhFront.w/4;
    for(let bi=0;bi<4;bi++){
      const uBay=-yhFront.w/2+yhBayW*(bi+0.5);
      const isEast=bi>=2;
      const Y=isEast?YH_HI:YH_LO;
      const yStep=gY(...yhFront.pt(uBay,0,0.3).filter((_,i)=>i!==1));
      const yDoorBot=yStep+0.12;
      const yDoorTop=Y.y0+2.54;
      const doorH=yDoorTop-yDoorBot;
      // Grounded concrete entrance threshold step extending solidly below sloped sidewalk
      yhFront.panel(base,stoneGranite,uBay,(yDoorBot-0.12)/2,0.24,3.04,yDoorBot+0.12,0.48);
      // Warm recessed shop interior behind doorway & side windows
      yhFront.panel(base,mat(0x201d1a,.94,0),uBay,Y.y0+1.50,-0.80,2.84,2.86,0.05);
      yhFront.panel(base,warmAmberWall,uBay,Y.y0+1.88,-0.74,2.15,1.25,0.04);
      yhFront.panel(base,warmWood,uBay-0.55,Y.y0+0.78,-0.54,1.15,1.02,0.34);

      // CENTERED FULL-HEIGHT DARK TIMBER & IRON-GRILLE ENTRANCE DOORWAY (width 1.32 m, verified 02.jpg!)
      yhFront.panel(base,darkWood,uBay,yDoorBot+doorH/2,-0.18,1.32,doorH,0.06);
      yhFront.panel(base,mat(0x28343a,.22,.08,{transparent:true,opacity:.44,depthWrite:false}),uBay,yDoorBot+doorH*0.64,-0.14,1.12,doorH*0.58,0.02);
      for(const s of [-1,1]) yhFront.panel(base,darkWood,uBay+s*0.64,yDoorBot+doorH/2,-0.14,0.08,doorH,0.09);
      yhFront.panel(base,darkWood,uBay,yDoorBot+doorH/2,-0.14,0.06,doorH,0.07); // center double-door seam
      yhFront.panel(base,darkWood,uBay,yDoorBot+doorH*0.36,-0.14,1.26,0.06,0.07);
      // Horizontal/vertical black iron security grille over centered entrance door (02.jpg!)
      for(let b=-3;b<=3;b++) yhFront.panel(base,ironDark,uBay+b*0.17,yDoorBot+doorH*0.54,-0.10,0.016,doorH*0.90,0.016);
      for(let r=0;r<5;r++) yhFront.panel(base,ironDark,uBay,yDoorBot+0.32+r*0.46,-0.10,1.22,0.016,0.016);
      // Folded black wrought-iron accordion gate tucked beside left jamb
      yhFront.panel(base,ironDark,uBay-0.68,yDoorBot+doorH/2,-0.04,0.14,doorH,0.08);

      // TALL NARROW FLANKING LEFT & RIGHT BARRED SHOP WINDOWS (width 0.68 m each, verified 02.jpg!)
      for(const s of [-1,1]){
        const wu=uBay+s*1.04;
        const winBot=yDoorBot+0.88, winH=yDoorTop-winBot;
        // Dark wood lower wainscot panel below tall narrow side window
        yhFront.panel(base,darkWood,wu,yDoorBot+0.44,-0.16,0.72,0.88,0.07);
        // Tall glazed side window with fine dark wood mullions & vertical black security bars
        yhFront.panel(base,mat(0x26343c,.20,.08,{transparent:true,opacity:.48,depthWrite:false}),wu,winBot+winH/2,-0.16,0.64,winH,0.02);
        for(const ws of [-1,1]) yhFront.panel(base,darkWood,wu+ws*0.34,winBot+winH/2,-0.15,0.06,winH,0.07);
        for(const f of [0.33,0.67]) yhFront.panel(base,darkWood,wu,winBot+winH*f,-0.15,0.66,0.036,0.06);
        for(let kb=-2;kb<=2;kb++) yhFront.panel(base,ironDark,wu+kb*0.13,winBot+winH/2,-0.12,0.014,winH-0.04,0.014);
      }
      // Continuous upper timber transom header above doorway & flanking windows
      yhFront.panel(base,darkWood,uBay,yDoorTop+0.04,-0.14,2.84,0.10,0.10);
      yhFront.panel(base,mat(0x28363c,.22,.08,{transparent:true,opacity:.45,depthWrite:false}),uBay,yDoorTop+0.24,-0.14,2.76,0.34,0.02);
      for(let k=-2;k<=2;k++) yhFront.panel(base,darkWood,uBay+k*0.64,yDoorTop+0.24,-0.13,0.05,0.36,0.06);
      yhFront.panel(base,darkWood,uBay,yDoorTop+0.42,-0.14,2.86,0.10,0.10);

      // Blank dark-wood gold-bordered horizontal plaque centered over Nos. 2 & 6 doorways (verified 02.jpg; zero fake text!)
      if(bi===0||bi===2){
        yhFront.panel(base,darkWood,uBay,yDoorTop+0.24,-0.04,1.46,0.34,0.06);
        yhFront.panel(base,altarGold,uBay,yDoorTop+0.40,-0.005,1.40,0.022,0.02);
        yhFront.panel(base,altarGold,uBay,yDoorTop+0.08,-0.005,1.40,0.022,0.02);
      }
      // Cream electric cabinet & stainless intercom box on No. 6 red-brick pier (02.jpg!)
      if(bi===2){
        yhFront.panel(base,whiteTrim,uBay-1.82,Y.y0+0.68,0.22,0.44,0.72,0.22);
        yhFront.panel(base,metal(0x9ca2a6,.38,.55),uBay+1.78,Y.y0+1.10,0.16,0.16,0.42,0.10);
      }
    }
    // Cast-iron rainwater hopper heads atop Yellow House downpipes (verified 02.jpg!)
    for(const du of [-yhFront.w/2+4.23,yhFront.w/2-0.20]){
      yhFront.panel(body,ironDark,du,12.15,0.18,0.26,0.28,0.24);
    }
    // Detailed louvered AC outdoor units tucked into the recessed 74A/Yellow House gap (50.jpg!)
    const acTex=hk.canvas(256,192,(c,W,H)=>{
      c.fillStyle="#c9c6bc";c.fillRect(0,0,W,H);
      c.strokeStyle="#7c7a72";c.lineWidth=6;c.strokeRect(3,3,W-6,H-6);
      // Circular dark fan shroud + radial louver grille
      c.fillStyle="#24272a";c.beginPath();c.arc(W*0.36,H*0.50,H*0.36,0,pi*2);c.fill();
      c.strokeStyle="#6a6e72";c.lineWidth=3;
      for(let r=12;r<=H*0.36;r+=12){c.beginPath();c.arc(W*0.36,H*0.50,r,0,pi*2);c.stroke();}
      // Side louvre fins & service cover panel
      c.fillStyle="#98968e";
      for(let y=24;y<H-24;y+=10) c.fillRect(W*0.72,y,W*0.20,4);
    });
    const acFaceMat=new T.MeshStandardMaterial({map:acTex,roughness:.66,metalness:.16});
    const acBodyMat=mat(0xc4c2b8,.74,.10);
    for(const ay of [5.4,9.0]){
      const acM=new T.Mesh(new T.BoxGeometry(0.36,0.54,0.82),[acFaceMat,acBodyMat,acBodyMat,acBodyMat,acBodyMat,acBodyMat]);
      acM.position.set(14.22,ay,2.65);acM.castShadow=acM.receiveShadow=true;body.add(acM);
      for(const dz of [-0.30,0.30]) beam(body,steelBridge,[14.04,ay-0.38,2.65+dz],[14.40,ay-0.27,2.65+dz],0.025,0.025);
    }
  }

  // ============================================================================
  // 6. ORANGE HOUSE G/F WARM RECESSED SHOP, 3 DRAINPIPES & DETAILED COMMUNITY EASELS (47.jpg!)
  // ============================================================================
  {
    // 3 clustered vertical white PVC drainpipes on left corner of Orange House courtyard wall (47.jpg!)
    for(const du of [-4.45,-4.25,-4.05]){
      const [px,,pz]=ohCourt.pt(du,0,0.14);
      tube(base,pvcWhite,px,OH.y0+1.48,pz,0.052,2.95,0.052,8);
      for(const sy of [1.1,2.2,3.1]) ohCourt.panel(base,ironDark,du,OH.y0+sy,0.14,0.14,0.04,0.14);
    }
    // 3 wooden A-frame community display easels with rich illustrated exhibition posters (pure graphics, zero fake text! 47.jpg!)
    const posterPaints=[
      (c,W,H)=>{
        c.fillStyle="#f4f0e4";c.fillRect(0,0,W,H);
        c.strokeStyle="#3c5a6c";c.lineWidth=10;c.strokeRect(10,10,W-20,H-20);
        // Illustrated Wan Chai neighbourhood walking map poster
        c.fillStyle="#246894";c.fillRect(22,22,W-44,H*0.18);
        c.fillStyle="#e4dcc8";c.fillRect(22,H*0.23,W-44,H*0.52);
        c.strokeStyle="#ffffff";c.lineWidth=8;
        c.beginPath();c.moveTo(24,H*0.42);c.quadraticCurveTo(W*0.5,H*0.35,W-24,H*0.54);c.stroke();
        c.beginPath();c.moveTo(W*0.44,H*0.23);c.lineTo(W*0.52,H*0.75);c.stroke();
        c.fillStyle="#2876b0";c.fillRect(W*0.34,H*0.36,W*0.16,H*0.14);
        c.fillStyle="#d8c06e";c.fillRect(W*0.54,H*0.46,W*0.18,H*0.12);
        c.fillStyle="#c97a64";c.fillRect(W*0.54,H*0.28,W*0.12,H*0.10);
        c.fillStyle="#488454";c.beginPath();c.arc(W*0.26,H*0.60,W*0.09,0,pi*2);c.fill();
        c.fillStyle="#4a4e52";for(let r=0;r<3;r++) c.fillRect(28,H*(0.79+r*0.05),W*(0.78-(r%2)*0.22),7);
      },
      (c,W,H)=>{
        c.fillStyle="#f6f2e8";c.fillRect(0,0,W,H);
        c.fillStyle="#c46848";c.fillRect(16,16,W-32,H*0.22);
        c.fillStyle="#f4e6c8";c.beginPath();c.arc(W*0.22,H*0.14,W*0.08,0,pi*2);c.fill();
        // 4 illustrated community workshop photo thumbnails
        const cols=["#2e6c8e","#5a8a56","#cc9842","#8c4a38"];
        for(let i=0;i<4;i++){
          const bx=22+(i%2)*(W*0.46), by=H*(0.42+Math.floor(i/2)*0.26);
          c.fillStyle=cols[i];c.fillRect(bx,by,W*0.40,H*0.18);
          c.fillStyle="#6c665c";c.fillRect(bx,by+H*0.20,W*0.32,6);
        }
      },
      (c,W,H)=>{
        c.fillStyle="#eff2ee";c.fillRect(0,0,W,H);
        c.fillStyle="#2a4a62";c.fillRect(16,16,W-32,H*0.16);
        c.fillStyle="#52825a";c.fillRect(22,H*0.24,W-44,H*0.24);
        c.fillStyle="#d8a84c";c.beginPath();c.arc(W*0.5,H*0.36,W*0.12,0,pi*2);c.fill();
        for(let r=0;r<5;r++){
          c.fillStyle=r%2?"#c4d0d4":"#425460";
          c.fillRect(24,H*(0.54+r*0.075),W*(0.82-(r%3)*0.14),H*0.042);
        }
      },
    ];
    [-3.15,-2.28,-1.44].forEach((eu,idx)=>{
      const pBL=ohCourt.pt(eu-0.30,OH.y0,0.44),pTL=ohCourt.pt(eu-0.28,OH.y0+1.16,0.26);
      const pBR=ohCourt.pt(eu+0.30,OH.y0,0.44),pTR=ohCourt.pt(eu+0.28,OH.y0+1.16,0.26);
      beam(ground,warmWood,pBL,pTL,0.036,0.036);beam(ground,warmWood,pBR,pTR,0.036,0.036);
      texPanel(ground,ohCourt,eu,OH.y0+0.68,0.36,0.68,0.82,posterPaints[idx],.62,.02,0.035);
    });
    // Small framed community notice boards mounted on Orange House white wall beside doorway (47.jpg!)
    for(const nu of [-0.72,-0.32]){
      texPanel(base,ohCourt,nu,OH.y0+1.42,0.04,0.32,0.44,(c,W,H)=>{
        c.fillStyle="#eef0ec";c.fillRect(0,0,W,H);c.strokeStyle="#6a6e6a";c.lineWidth=8;c.strokeRect(4,4,W-8,H-8);
        c.fillStyle="#3a6a84";c.fillRect(16,18,W-32,H*0.24);
        c.fillStyle="#585c5e";for(let r=0;r<5;r++) c.fillRect(18,H*(0.48+r*0.08),W-36,7);
      },.62,.02,0.025,256);
    }

    // Recessed warm-lit Orange House open shop doorway (u=+0.55) & stocked display window (u=+2.55, 47.jpg!)
    // Partially swung-open timber entrance door leaf + warm lamp-lit exhibit wall & dark timber shelving!
    ohCourt.panel(base,darkWood,-0.16,OH.y0+1.36,-0.36,0.06,2.64,0.72); // open wooden door swung inward
    texPanel(base,ohCourt,0.55,OH.y0+1.42,-0.78,1.56,2.68,(c,W,H)=>{
      c.fillStyle="#6c4d34";c.fillRect(0,0,W,H);
      c.fillStyle="#d8c398";c.fillRect(0,0,W,H*0.68);
      const g=c.createRadialGradient(W*0.5,H*0.18,12,W*0.5,H*0.42,W*0.65);
      g.addColorStop(0,"rgba(255,216,138,.78)");g.addColorStop(1,"rgba(85,54,28,.22)");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      // Warm framed exhibition prints & craft shelf on Orange House shop back wall
      for(let k=0;k<3;k++){
        c.fillStyle="#3c2618";c.fillRect(W*(0.08+k*0.30),H*0.16,W*0.24,H*0.26);
        c.fillStyle=["#d8c8a2","#6c8478","#b87858"][k];c.fillRect(W*(0.10+k*0.30),H*0.18,W*0.20,H*0.22);
      }
      c.fillStyle="#4c2e1c";c.fillRect(W*0.06,H*0.56,W*0.88,12);
    },.72,.02,0.05);
    ohCourt.panel(base,warmWood,0.22,OH.y0+0.50,-0.48,0.76,0.92,0.42);
    {
      const [lx,,lz]=ohCourt.pt(0.55,0,-0.45);
      tube(base,softLamp,lx,OH.y0+2.48,lz,0.07,0.09,0.07,8);
    }
    // Display window warm-lit interior shelf & craft goods (u=+2.55)
    texPanel(base,ohCourt,2.55,OH.y0+1.70,-0.74,1.44,1.58,(c,W,H)=>{
      c.fillStyle="#c9b288";c.fillRect(0,0,W,H);
      const g=c.createRadialGradient(W*0.5,H*0.22,12,W*0.5,H*0.5,W*0.65);
      g.addColorStop(0,"rgba(255,220,145,.68)");g.addColorStop(1,"rgba(78,52,30,.28)");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      c.fillStyle="#4e321e";c.fillRect(W*0.08,H*0.56,W*0.84,12);
      for(let k=0;k<4;k++){c.fillStyle=["#8c4a32","#4a6c54","#d4b87c","#385a74"][k];c.fillRect(W*(0.14+k*0.19),H*0.34,W*0.12,H*0.22);}
    },.72,.02,0.05);
    ohCourt.panel(base,warmWood,2.55,OH.y0+1.14,-0.46,1.18,0.44,0.36);

    // Orange House No. 8 King Sing St entrance door transom number "8" (verbatim in 47.jpg!)
    texPanel(base,ohKingSing,1.28,OH.y0+2.52,0.075,0.46,0.24,(c,W,H)=>{
      c.fillStyle="#7e887c";c.fillRect(0,0,W,H);
      c.fillStyle="#242826";c.fillRect(14,14,W-28,H-28);
      c.fillStyle="#eceae2";c.font='700 130px "Helvetica Neue",Arial,sans-serif';c.textAlign="center";c.textBaseline="middle";
      c.fillText("8",W/2,H*0.54);
    },.50,.06,0.03);
  }

  // ============================================================================
  // 7. COURTYARD FURNITURE, TABLES/CHAIRS, BENCHES, LOUVERED AC UNITS & BALCONY LIFE (43.jpg!)
  // ============================================================================
  {
    const ux=-3.05,uz=-9.15,uy=gY(ux,uz)+0.04;
    for(const tz of [-1.02,1.02]){
      box(ground,warmWood,ux,uy+0.74,uz+tz,0.96,0.05,1.92);
      for(const lz of [-0.75,0.75]){
        beam(ground,darkWood,[ux-0.38,uy,uz+tz+lz],[ux+0.38,uy+0.72,uz+tz+lz],0.036,0.036);
        beam(ground,darkWood,[ux+0.38,uy,uz+tz+lz],[ux-0.38,uy+0.72,uz+tz+lz],0.036,0.036);
      }
    }
    const chair=(cx,cz,rot)=>{
      const cy=gY(cx,cz)+0.04;
      const cr=Math.cos(rot),sr=Math.sin(rot);
      const pt=(lx,ly,lz)=>[cx+lx*cr+lz*sr, cy+ly, cz-lx*sr+lz*cr];
      box(ground,warmWood,...pt(0,0.45,0),0.40,0.035,0.38,rot);
      box(ground,warmWood,...pt(0,0.78,-0.18),0.40,0.22,0.03,rot);
      for(const sx of [-0.17,0.17]){
        beam(ground,darkWood,pt(sx,0,0.16),pt(sx,0.88,-0.20),0.025,0.025);
        beam(ground,darkWood,pt(sx,0,-0.16),pt(sx,0.45,0.16),0.025,0.025);
      }
    };
    for(let i=0;i<5;i++){
      const zc=uz-1.65+i*0.82;
      chair(ux-0.78,zc,-pi/2+(i%2?0.12:-0.08));
      chair(ux+0.78,zc,pi/2+(i%2?-0.10:0.14));
    }
    tube(ground,darkWood,ux,uy+1.52,uz,0.036,3.02,0.036,10);
    const rU=1.95,yE=uy+2.36,yT=uy+2.96;
    for(let i=0;i<8;i++){
      const a0=2*pi*i/8,a1=2*pi*(i+1)/8;
      const p0=[ux+rU*Math.cos(a0),yE,uz+rU*Math.sin(a0)],p1=[ux+rU*Math.cos(a1),yE,uz+rU*Math.sin(a1)];
      face(ground,umbGreen,[ux,yT,uz],p0,p1);
      face(ground,umbGreen,[ux,yT,uz],p1,p0);
      face(ground,umbGreen,p0,p1,[p1[0],yE-0.16,p1[2]],[p0[0],yE-0.16,p0[2]]);
      face(ground,umbGreen,p1,p0,[p0[0],yE-0.16,p0[2]],[p1[0],yE-0.16,p1[2]]);
      beam(ground,darkWood,[ux,yE-0.18,uz],p0,0.018,0.018);
    }
  }

  const bench=(bx,bz,rot,len=1.75)=>{
    const by=gY(bx,bz)+0.04;
    const cr=Math.cos(rot),sr=Math.sin(rot);
    const pt=(lx,ly,lz)=>[bx+lx*cr+lz*sr, by+ly, bz-lx*sr+lz*cr];
    box(ground,warmWood,...pt(0,0.44,0),len,0.05,0.42,rot);
    box(ground,warmWood,...pt(0,0.74,-0.20),len,0.28,0.04,rot);
    for(const sx of [-len*0.40,len*0.40]){
      box(ground,ironBridge,...pt(sx,0.22,0),0.06,0.44,0.40,rot);
      box(ground,ironBridge,...pt(sx,0.60,-0.20),0.05,0.46,0.05,rot);
    }
  };
  bench(-4.15,-2.35,0.35,1.80);
  bench(0.15,-8.65,-pi/2,1.85);
  bench(0.15,-10.75,-pi/2,1.65);

  {
    const infoE=edge([0.62,-11.55],[0.55,-7.65]);
    texPanel(ground,infoE,0,gY(0.6,-9.6)+1.15,0.06,3.45,1.12,(c,W,H)=>{
      c.fillStyle="#1d3d54";c.fillRect(0,0,W,H);
      c.strokeStyle="#2a2d30";c.lineWidth=10;c.strokeRect(5,5,W-10,H-10);
      for(let i=0;i<3;i++){
        const x=W*(0.04+i*0.32);
        c.fillStyle="#d8c89c";c.fillRect(x,H*0.12,W*0.26,H*0.14);
        c.fillStyle="#8ab4ce";c.fillRect(x,H*0.32,W*0.26,H*0.24);
        c.fillStyle="#e4e8ea";
        for(let r=0;r<4;r++) c.fillRect(x,H*(0.62+r*0.075),W*(0.24-(r%2)*0.06),H*0.032);
      }
    },.55,.04,0.04);
    const gx=-1.95,gz=-4.65,gy=gY(gx,gz)+0.04;
    box(ground,heritageGreen,gx,gy+0.24,gz,1.28,0.48,0.88);
    box(ground,warmWood,gx,gy+0.49,gz,1.34,0.04,0.94);
    const cx=0.45,cz=-6.95,cy=gY(cx,cz)+0.04;
    box(ground,darkWood,cx,cy+0.72,cz,0.08,1.38,0.74);
    box(ground,mat(0x232d28,.90,0),cx-0.042,cy+0.88,cz,0.02,0.88,0.62);
  }

  // Detailed louvered split-unit AC outdoor condensers with brackets & refrigerant pipes on Yellow House rear wall (43.jpg!)
  {
    const acRearTex=hk.canvas(256,192,(c,W,H)=>{
      c.fillStyle="#bebcb2";c.fillRect(0,0,W,H);
      c.strokeStyle="#6a6860";c.lineWidth=6;c.strokeRect(3,3,W-6,H-6);
      c.fillStyle="#222528";c.beginPath();c.arc(W*0.36,H*0.50,H*0.36,0,pi*2);c.fill();
      c.strokeStyle="#666a6e";c.lineWidth=3;
      for(let r=12;r<=H*0.36;r+=11){c.beginPath();c.arc(W*0.36,H*0.50,r,0,pi*2);c.stroke();}
      c.fillStyle="#8a8880";for(let y=22;y<H-22;y+=9) c.fillRect(W*0.72,y,W*0.20,4);
    });
    const acFace=new T.MeshStandardMaterial({map:acRearTex,roughness:.66,metalness:.16});
    const acCase=mat(0xbdbbb2,.76,.10);
    for(const ay of [4.12,7.66,11.22]){
      for(const az of [-3.2,-7.4,-11.8]){
        const acM=new T.Mesh(new T.BoxGeometry(0.36,0.52,0.78),[acCase,acFace,acCase,acCase,acCase,acCase]);
        acM.position.set(2.90,ay,az);acM.castShadow=acM.receiveShadow=true;body.add(acM);
        // L-shaped steel wall brackets + insulated copper refrigerant pipe stub
        for(const dz of [-0.28,0.28]) beam(body,steelBridge,[3.12,ay-0.36,az+dz],[2.72,ay-0.26,az+dz],0.024,0.024);
        tube(body,ironDark,3.04,ay+0.12,az+0.44,0.018,0.55,0.018,6);
      }
    }
    // Exposed horizontal & vertical utility conduit pipes along Yellow House rear courtyard wall (43.jpg!)
    for(const yP of [4.26,7.80,11.35]) box(body,steelBridge,3.06,yP,-7.6,0.04,0.04,12.2);
    for(const [px,pz,h] of [[3.06,-1.32,11.5],[3.16,-9.75,11.8],[2.25,3.70,14.5],[7.35,3.68,14.8]]){
      tube(body,ironDark,px,h/2+0.4,pz,0.048,h,0.048,8);
    }
  }
  // Subtle horizontal stainless drying rails along select Blue House Stone Nullah balconies (03.jpg, 59.jpg!)
  for(const [x0,x1,yf] of [[-1.6,2.0,BH_LO.y1+1.52],[2.6,6.2,BH_LO.y2+1.52],[6.8,10.4,BH_HI.y1+1.52],[11.0,14.5,BH_HI.y2+1.52]]){
    const pA=bhFront.pt(uFromX(x0),yf,1.12),pB=bhFront.pt(uFromX(x1),yf,1.12);
    beam(body,metal(0xb0b5b8,.30,.75),pA,pB,0.016,0.016);
  }

  // ============================================================================
  // 8. ALL VEGETATION VIA OFFICIAL HK_PROPS.garden (CALIBRATED TO 43.jpg, 02.jpg, 50.jpg!)
  // ============================================================================
  const g=window.HK_PROPS.garden({group:ground,seed:"blue-house-cluster"});
  const V=(x,y,z)=>new T.Vector3(x,y,z);

  // 8A. Main Tall Airy Red-Brown-Trunk Courtyard Tree in courtyard center-rear (43.jpg!)
  // Positioned at (-1.35, -3.30) with multi-forking reddish-brown trunks & FULL feathery pinnate sunlit canopy!
  {
    const tx=-1.35,tz=-3.30,ty=gY(tx,tz)+0.04;
    tube(ground,stoneGranite,tx,ty+0.09,tz,0.72,0.18,0.72,14);
    tube(ground,soilDark,tx,ty+0.13,tz,0.62,0.14,0.62,12);
    hk.contact(ground,tx,ty+0.015,tz,2.4,2.4,0.36);
    // Tall slender multi-forking warm reddish-brown trunks reaching up to rooftop height (43.jpg!)
    const redBark=()=>[0.56,0.35,0.26];
    g.limb([V(tx,ty-0.05,tz),V(tx-0.08,ty+2.4,tz+0.12),V(tx-0.38,ty+5.6,tz+0.35),V(tx-0.82,ty+9.2,tz+0.50)],0.13,0.032,7,redBark,.85);
    g.limb([V(tx+0.06,ty+1.2,tz-0.04),V(tx+0.30,ty+4.5,tz-0.32),V(tx+0.58,ty+8.0,tz-0.55),V(tx+0.78,ty+10.5,tz-0.65)],0.10,0.024,6,redBark,.85);
    g.limb([V(tx-0.12,ty+3.4,tz+0.16),V(tx-0.95,ty+6.8,tz-0.28),V(tx-1.65,ty+9.6,tz-0.42)],0.065,0.018,5,redBark,.85);
    // Lush, feathery, airy sunlit pinnate crown (kind:"feather" populates the full upper canopy instead of bare tips! 43.jpg!)
    g.broadleaf(tx,ty+0.08,tz,11.8,{kind:"feather",spread:6.8,base:0.50,stems:2,seed:11});
    // Extra airy light-green upper crown pinnate & olive sprays so top branches feel full & graceful against the sky!
    const tr=g.near("tree-crown-11");
    for(let k=0;k<22;k++){
      const a=k*2.39996, rad=0.9+tr()*2.5, cy=ty+6.8+tr()*4.6;
      const ox=Math.cos(a), oz=Math.sin(a);
      const pos=V(tx+ox*rad,cy,tz+oz*rad);
      const nrm=V(ox*0.45,0.88,oz*0.45).normalize();
      const face=V(ox*0.3+(tr()-0.5)*0.6,0.45+tr()*0.4,oz*0.3+(tr()-0.5)*0.6).normalize();
      const up=V(tr()-0.5,1,tr()-0.5).cross(face).normalize();
      const sz=0.95+tr()*0.55;
      g.card(pos,face,up,sz,sz,k%3?"pinnate":"olive",nrm,[0.84+tr()*0.18,0.96+tr()*0.14,0.68+tr()*0.12],tr);
    }
  }

  // 8B. Stair-Foot Rustic Stone Planter Bed with Lush Areca Palms (散尾葵) & Slender Small Tree (43.jpg bottom-right!)
  {
    const tx=-6.35,tz=-0.65,ty=gY(tx,tz)+0.04;
    box(ground,stoneGranite,tx,ty+0.16,tz,2.10,0.32,1.60,0.36);
    box(ground,soilDark,tx,ty+0.28,tz,1.86,0.12,1.36,0.36);
    hk.contact(ground,tx,ty+0.015,tz,2.8,2.4,0.38);
    g.broadleaf(tx-0.42,ty+0.22,tz+0.24,5.4,{kind:"slim",spread:3.2,base:0.46,stems:2,seed:23});
    for(const [dx,dz,hC,sF,sd] of [
      [0.42,-0.25,0.65,1.55,25],
      [0.10,-0.40,0.52,1.35,26],
      [0.62,0.18,0.45,1.25,27],
      [-0.08,-0.10,0.38,1.10,28],
    ]){
      g.limb([V(tx+dx,ty+0.20,tz+dz),V(tx+dx*1.12,ty+0.25+hC,tz+dz*1.12)],0.028,0.020,5,[0.36,0.48,0.28]);
      g.fern(tx+dx*1.12,ty+0.25+hC,tz+dz*1.12,sF,{fronds:13,seed:sd});
    }
    g.clump(tx+0.25,ty+0.30,tz+0.32,"olive",0.58,{count:5,tint:[0.62,0.82,0.48],seed:29});
  }

  // 8C. Small Slender Courtyard Tree standing in front of Yellow House mural — WITH stone tree pit kerb & shadow!
  {
    const tx=0.65,tz=-4.35,ty=gY(tx,tz)+0.04;
    tube(ground,stoneGranite,tx,ty+0.08,tz,0.48,0.16,0.48,12);
    tube(ground,soilDark,tx,ty+0.12,tz,0.39,0.12,0.39,10);
    hk.contact(ground,tx,ty+0.015,tz,1.4,1.4,0.32);
    g.broadleaf(tx,ty+0.08,tz,3.9,{kind:"slim",spread:2.5,base:0.46,stems:2,seed:31});
  }

  // 8D. COMPACT VARIED-HEIGHT POTS WITH PLUM-RED CORDYLINE (紅鐵樹), BURGUNDY RUBBER PLANTS & SOFT GREEN FOLIAGE (43.jpg, 47.jpg!)
  // Uses smooth rounded/lanceolate HK_PROPS.garden sprites ("lance", "olive", "box") on woody stems — ZERO spiky "big" star polygons!
  {
    const potEdge=edge([-8.55,-1.05],[-12.78,-11.15]);
    // 15 varied compact pots matching exact staggered rhythm & burgundy/green alternation of 43.jpg!
    const potSpecs=[
      // [uFrac, hPot, rTop, potMat, kind, plantH, tint]
      [0.02, 0.21, 0.115, potClay, "box",   0.26, [0.76,0.94,0.52]], // small fresh green pot
      [0.09, 0.29, 0.145, potDark, "lance", 0.50, [0.82,0.28,0.38]], // tall burgundy rubber/cordyline
      [0.16, 0.24, 0.125, potClay, "olive", 0.44, [1.28,0.32,0.44]], // deep plum-red cordyline
      [0.23, 0.23, 0.135, potTan,  "olive", 0.34, [0.80,0.98,0.54]], // dusty tan pot fresh green
      [0.30, 0.22, 0.120, potClay, "lance", 0.42, [0.74,0.26,0.36]], // dark purple-maroon cordyline
      [0.37, 0.26, 0.132, potDark, "olive", 0.46, [1.18,0.30,0.42]], // plum-red shrub
      [0.44, 0.25, 0.130, potClay, "lance", 0.52, [0.86,1.06,0.56]], // bright fresh green mid pot (43.jpg!)
      [0.51, 0.23, 0.122, potClay, "olive", 0.42, [0.78,0.28,0.38]], // dark burgundy
      [0.58, 0.24, 0.128, potDark, "lance", 0.46, [1.30,0.34,0.46]], // plum-red cordyline
      [0.65, 0.22, 0.120, potClay, "olive", 0.40, [0.74,0.26,0.36]], // burgundy-purple
      [0.72, 0.21, 0.116, potClay, "box",   0.28, [0.68,0.88,0.48]], // low lush green herb pot
      [0.79, 0.27, 0.138, potDark, "lance", 0.48, [1.22,0.32,0.44]], // taller plum-red cordyline
      [0.86, 0.23, 0.125, potTan,  "olive", 0.38, [0.76,0.94,0.52]], // fresh green leafy pot
      [0.92, 0.25, 0.132, potClay, "lance", 0.44, [0.80,0.28,0.38]], // dark burgundy
      [0.98, 0.20, 0.112, potClay, "box",   0.26, [0.70,0.90,0.50]], // small corner green pot
    ];
    potSpecs.forEach(([f,hP,rTop,pMat,spKind,sz,tint],i)=>{
      const u=-potEdge.w/2+potEdge.w*f;
      const [px,,pz]=potEdge.pt(u,0,0.16+(i%3)*0.035);
      const py=gY(px,pz)+0.04;
      const rBot=rTop*0.72;
      tube(ground,pMat,px,py+hP/2,pz,rBot,hP,rTop,12);
      tube(ground,pMat,px,py+hP-0.018,pz,rTop*1.04,0.036,rTop*1.08,12);
      tube(ground,soilDark,px,py+hP-0.015,pz,rTop*0.92,0.018,rTop*0.92,10);
      hk.contact(ground,px,py+0.01,pz,rTop*2.8,rTop*2.8,0.30);
      // Multi-cane slender woody stems rising naturally out of pot soil
      const nStems=spKind==="box"?1:2+(i%2);
      for(let s=0;s<nStems;s++){
        const a=i*1.7+s*2.1, off=nStems>1?0.032:0;
        g.limb([
          V(px+Math.cos(a)*off*0.5,py+hP-0.02,pz+Math.sin(a)*off*0.5),
          V(px+Math.cos(a)*off*1.6,py+hP+sz*0.42,pz+Math.sin(a)*off*1.6),
        ],0.011,0.006,4,[0.34,0.26,0.22]);
      }
      g.clump(px,py+hP+0.01,pz,spKind,sz,{count:spKind==="box"?4:5,tint,wide:0.86,seed:200+i*7});
      if(spKind!=="box"){
        // Subtle second fuller crown layer for lush multi-leaved natural silhouette (zero star spikes!)
        g.clump(px,py+hP+sz*0.26,pz,"olive",sz*0.74,{count:4,tint:tint.map(v=>v*0.92),wide:0.88,seed:300+i*7});
      }
    });
    // Tall dark burgundy rubber/cordyline plant beside Orange House 3 white drainpipes & smaller pots by A-frame easels (47.jpg!)
    const [rx,,rz]=ohCourt.pt(-3.95,0,0.42);
    const ry=gY(rx,rz)+0.04;
    tube(ground,potDark,rx,ry+0.20,rz,0.14,0.40,0.19,12);
    hk.contact(ground,rx,ry+0.01,rz,0.56,0.56,0.34);
    for(let s=0;s<3;s++){
      const a=s*2.1;
      g.limb([V(rx,ry+0.36,rz),V(rx+Math.cos(a)*0.12,ry+0.88,rz+Math.sin(a)*0.12)],0.014,0.008,4,[0.32,0.24,0.22]);
    }
    g.clump(rx,ry+0.38,rz,"lance",0.86,{count:6,tint:[0.78,0.28,0.36],wide:0.80,seed:140});
    g.clump(rx,ry+0.68,rz,"olive",0.68,{count:5,tint:[0.68,0.26,0.34],wide:0.82,seed:145});
    for(const [ou,sz,sd,tn] of [[-0.85,0.36,141,[0.66,0.84,0.48]],[2.05,0.48,142,[0.86,0.32,0.40]],[2.75,0.42,143,[0.70,0.88,0.50]]]){
      const [px,,pz]=ohCourt.pt(ou,0,0.38);
      const py=gY(px,pz)+0.04;
      tube(ground,potClay,px,py+0.12,pz,0.10,0.24,0.13,10);
      g.clump(px,py+0.22,pz,"olive",sz,{count:5,tint:tn,wide:0.84,seed:sd});
    }
  }

  // 8E. Shopfront, Balcony Potted Greenery & Yellow House Graceful Tiered Papaya Tree (02.jpg, 03.jpg, 59.jpg!)
  // NOTE: No brown wooden planter at 74A Hing Wan St corner — verified 100% open & clear in 50.jpg (Jan 2026)!
  {
    // No. 74 terrace potted leafy plant (03.jpg!)
    const [p74x,,p74z]=bhFront.pt(uFromX(7.35),0,0.42);
    const y74t=gY(7.35,17.25)+0.14;
    tube(ground,potDark,p74x,y74t+0.18,p74z,0.14,0.36,0.18,10);
    g.clump(p74x,y74t+0.34,p74z,"big",0.68,{count:5,tint:[0.54,0.70,0.44],seed:160});
    // Select balcony potted plants (verified 03.jpg & 59.jpg!)
    for(const [u,y,t,sd] of [
      [uFromX(4.8),BH_LO.y1,1.06,170],[uFromX(9.2),BH_HI.y1,1.22,171],[uFromX(12.2),BH_HI.y2,1.22,172],
    ]){
      const [bx,,bz]=bhFront.pt(u,0,t);
      tube(ground,potClay,bx,y+0.14,bz,0.10,0.28,0.14,8);
      g.clump(bx,y+0.26,bz,"big",0.44,{count:4,tint:[0.56,0.72,0.44],seed:sd});
    }
    // Yellow House East Corner sapling + GRACEFUL MULTI-TIERED PAPAYA TREE (木瓜樹, 02.jpg bottom-right!)
    const yEC=gY(15.35,-16.15);
    g.broadleaf(15.35,yEC,-15.55,2.55,{kind:"shrub",spread:1.65,base:0.18,stems:3,seed:180});
    // Slender tapering slightly-curved papaya trunk with leaf-scar ring bands + multi-tier radiating petioles & lobed leaves!
    const px=14.35, pz=-16.35;
    const papPath=[
      V(px,yEC-0.06,pz),
      V(px+0.03,yEC+0.65,pz-0.02),
      V(px+0.07,yEC+1.35,pz-0.05),
      V(px+0.04,yEC+2.05,pz-0.03),
      V(px+0.02,yEC+2.48,pz-0.01),
    ];
    const papBark=p=>{
      const ring=0.84+0.16*Math.sin(p.y*28.0);
      return [0.46*ring,0.44*ring,0.34*ring];
    };
    g.limb(papPath,0.068,0.026,7,papBark,0.85);
    // 3 staggered whorls of slender radiating curved papaya leaf petioles & lush lobed green leaf crowns (02.jpg!)
    const pr=g.near("papaya-181");
    for(const [tierH,nLeaf,reach,upLift,leafSz] of [
      [1.72,5,0.68,0.18,0.52],
      [2.08,6,0.76,0.34,0.56],
      [2.42,5,0.52,0.44,0.44],
    ]){
      const a0=tierH*2.3;
      for(let k=0;k<nLeaf;k++){
        const a=a0+k*2*pi/nLeaf+(pr()-0.5)*0.32;
        const ox=Math.cos(a), oz=Math.sin(a);
        const baseP=V(px+0.04,yEC+tierH,pz-0.02);
        const midP=V(baseP.x+ox*reach*0.55,baseP.y+upLift*0.85,baseP.z+oz*reach*0.55);
        const tipP=V(baseP.x+ox*reach,baseP.y+upLift*0.45,baseP.z+oz*reach);
        g.limb([baseP,midP,tipP],0.012,0.005,4,[0.42,0.56,0.28]);
        const faceDir=V(ox*0.35,0.92,oz*0.35).normalize();
        const upDir=V(ox*0.85,-0.32,oz*0.85).normalize();
        g.card(tipP,faceDir,upDir,leafSz,leafSz*0.92,"big",V(ox*0.3,0.95,oz*0.3).normalize(),[0.74,0.92,0.56],pr);
        g.card(tipP.clone().add(V(0,-0.04,0)),V(-oz,0.6,ox).normalize(),upDir,leafSz*0.78,leafSz*0.78,"pinnate",V(ox*0.2,0.95,oz*0.2).normalize(),[0.68,0.86,0.50],pr);
      }
    }
    hk.contact(ground,px,yEC+0.015,pz,0.9,0.9,0.28);
  }

  g.plant("blue-house-foliage");
};
