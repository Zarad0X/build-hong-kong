// Close-only weathered coastal limewash shaders, rough-hewn HK granite & irregular polygonal
// white-pointed rubble wall textures, crisp jagged coastal granite headland shader, sparkling
// translucent Fresnel glass optics, verified permanent signage, and Blender sculpted mounts
// for Cape D'Aguilar Lighthouse (鶴咀燈塔 · HK-158). Never loaded by the distant "map" tier.
window.cdCloseDetails=(kit,cfg)=>{
  const T=window.THREE;
  const {hk,body,base,roof,ground}=kit;
  const {Y0,detail,mats}=cfg;
  const atlas=detail==="mapExterior";
  const street=window.HK_PROPS.street({hk,detail:atlas?"mapExterior":"viewer"});

  const DECL=street.STREET+`
    vec3 cdNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define cdN cdNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 cdFace(vec3 p,vec3 n){return abs(n.y)>.68?p.xz:abs(n.x)>abs(n.z)?vec2(-sign(n.x)*p.z,p.y):vec2(sign(n.z)*p.x,p.y);}
    float cdFine(vec2 p){return max(length(fwidth(p)),1e-4);}
  `;
  const HOLD=`float lum0=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.72);`;
  const shade=(m,key,bodyCode,extra="")=>hk.shader(m,"cd-"+key+(atlas?"-m":"-v"),bodyCode,street.uniforms(),DECL+extra);

  function makeTex(w,h,paint,rx=1,ry=1,isColor=true){
    const tex=hk.canvas(w,h,paint);
    tex.wrapS=tex.wrapT=T.RepeatWrapping;
    tex.repeat.set(rx,ry);
    tex.anisotropy=8;
    if(!isColor) tex.colorSpace=T.NoColorSpace;
    return tex;
  }

  // Metric box-projected UVs added in-place on UV-less Blender BufferGeometry
  // (preserves exact BufferGeometry object identity for hybrid.mjs verification!)
  function addBoxUV(geo,scale=0.5){
    const pos=geo.attributes.position;
    let norm=geo.attributes.normal;
    if(!norm){geo.computeVertexNormals();norm=geo.attributes.normal;}
    const uv=new Float32Array(pos.count*2);
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
      const nx=Math.abs(norm.getX(i)),ny=Math.abs(norm.getY(i)),nz=Math.abs(norm.getZ(i));
      if(ny>=nx&&ny>=nz){uv[i*2]=x*scale;uv[i*2+1]=z*scale;}
      else if(nx>=nz){uv[i*2]=z*scale;uv[i*2+1]=y*scale;}
      else{uv[i*2]=x*scale;uv[i*2+1]=y*scale;}
    }
    geo.setAttribute("uv",new T.BufferAttribute(uv,2));
    return geo;
  }

  // ---------------------------------------------------------------------------
  // 1. CLEAN THICK WHITEWASHED LIME-PLASTER SHAFT & CORNICE (01.jpg, 02.jpg, 14.jpg, 15.jpg, 16.jpg)
  //    ZERO dark masonry grid lines & ZERO heavy black rain ring under cornice!
  //    Underlying 1875 dressed granite courses telegraph ONLY as subtle white-on-white raking-light
  //    bump relief under thick hand-troweled ivory-white limewash with gentle realistic coastal patina!
  // ---------------------------------------------------------------------------
  const limeBump=makeTex(1024,1024,(ctx,w,h)=>{
    ctx.fillStyle="#c8c8c8";ctx.fillRect(0,0,w,h);
    const rb=hk.rng(18752);
    // Very gentle, soft-edged underlying stone course relief (purely geometric bump under thick paint — 01.jpg, 16.jpg!)
    const rows=20,cols=10,rh=h/rows,cw=w/cols;
    for(let r=0;r<rows;r++){
      const off=(r%2)*0.5;
      for(let c=-1;c<=cols;c++){
        const x=(c+off)*cw,y=r*rh;
        const v=194+Math.floor((rb()-0.5)*20);
        ctx.fillStyle=`rgb(${v},${v},${v})`;
        ctx.fillRect(x+4,y+4,cw-8,rh-8);
        // Soft wide feathered mortar indentation (light grey #9a9a9a, NOT dark harsh lines!)
        ctx.strokeStyle="rgba(148,148,148,0.45)";ctx.lineWidth=6.5;
        ctx.strokeRect(x+2,y+2,cw-4,rh-4);
      }
    }
    // Broad uneven hand-troweled limewash plaster undulations (raking sunlight texture in 01.jpg & 16.jpg!)
    for(let i=0;i<1100;i++){
      const v=128+Math.floor((rb()-0.5)*110);
      ctx.fillStyle=`rgba(${v},${v},${v},0.16)`;
      ctx.beginPath();
      ctx.ellipse(rb()*w,rb()*h,9+rb()*30,6+rb()*20,rb()*Math.PI,0,Math.PI*2);
      ctx.fill();
    }
    // Fine stippled limewash plaster orange-peel brush grit
    for(let i=0;i<46000;i++){
      const v=rb()>0.5?240:122;
      ctx.fillStyle=`rgba(${v},${v},${v},0.26)`;
      ctx.fillRect(rb()*w,rb()*h,1+rb()*2.5,1+rb()*2.5);
    }
  },3,2,false);

  const LIME_SHADER=`
    vec3 n=cdN;
    float ty=hkPos.y-(${Y0.toFixed(2)});
    float ang=atan(hkPos.x,hkPos.z);
    vec2 dir=normalize(hkPos.xz+vec2(1e-5,0.));
    vec2 uCyl=vec2(dir.x*3.6+dir.y*1.9, ty);
    vec2 vCyl=vec2(dir.y*3.6-dir.x*1.9, ty);
    vec2 pFlat=cdFace(hkPos,n);
    float fw=cdFine(pFlat), near=1.-smoothstep(.003,.024,fw);

    // Clean thick warm ivory-white limewash (01.jpg, 14.jpg, 15.jpg, 16.jpg) with subtle trowel variation & fine grit
    float patch1=hsValue(uCyl*.55+vCyl*.32);
    float patch2=hsValue(uCyl*1.8-vCyl*1.1+4.3);
    float stucco=hsValue(uCyl*9.5+vCyl*7.2+9.1)*.6+hsValue(uCyl*24.+vCyl*21.)*.4;
    float grit=(hsHash(floor(pFlat*155.))-.5)*near;

    vec3 tone=vec3(.98,.97,.945)*(.95+.055*patch1+.038*(patch2-.5)+.042*(stucco-.5)+.055*grit);
    tone=mix(tone,tone*vec3(.95,.94,.91),smoothstep(.48,.88,patch2)*.30);

    // Gentle, realistic, non-uniform coastal water streaks (subtle 2021-11 weathered limewash, ZERO black ring!)
    float sA=hsValue(vec2(dir.x*11.+dir.y*7., ty*.22+1.3));
    float sB=hsValue(vec2(dir.x*27.-dir.y*19., ty*.45+5.1));
    float sC=hsValue(vec2(dir.x*53.+dir.y*37., ty*1.1+9.7));
    float streak=smoothstep(.48,.86,sA*.45+sB*.35+sC*.25);

    // Soft patchy warmth/shadow tucked under cornice curves (never dark black band!)
    float underCornice=1.-smoothstep(.0,1.15+1.10*sA,max(0.,8.50-ty));
    float corniceRun=step(ty,8.55)*step(6.0,ty)*underCornice*streak;
    tone=mix(tone,tone*vec3(.86,.85,.82),clamp(corniceRun*.38,0.,.22));

    // Gentle sunlit limewash warmth on the 3 rounded cornice rings (16.jpg)
    float onCornice=step(8.42,ty)*step(ty,9.72)*(1.-step(.72,n.y));
    float coveSoft=smoothstep(.05,-.65,n.y);
    tone=mix(tone,tone*vec3(.85,.84,.80),onCornice*clamp(.22*coveSoft+.14*streak,0.,.28));

    // Subtle localized rain runoff streaks directly beneath lower corners of "158" window sill (01.jpg, 16.jpg)
    float winCorner=exp(-pow((abs(ang)-.115)/.055,2.));
    float belowWin=step(ty,6.98)*step(5.0,ty)*(1.-smoothstep(.0,1.45+.65*sB,max(0.,6.96-ty)));
    tone=mix(tone,tone*vec3(.82,.81,.78),clamp(winCorner*belowWin*(.38+.62*streak)*.48,0.,.28));

    // Subtle rain drip flanking outer Gibbs granite arch quoins (01.jpg, 03.jpg)
    float doorFlank=smoothstep(.56,.25,abs(ang))*step(1.48,ty)*step(ty,5.10);
    tone=mix(tone,tone*vec3(.87,.86,.82),clamp(doorFlank*streak*.28,0.,.20));

    // Gentle coastal dampness directly above granite base plinth coping (ty = 1.48..2.25 m)
    float plinthDamp=step(1.44,ty)*(1.-smoothstep(.0,.72+.35*sA,max(0.,ty-1.48)));
    tone=mix(tone,tone*vec3(.86,.85,.80),plinthDamp*(.30+.70*patch2)*.34);

    // Gallery waterproofed white roof deck (17.jpg: clean bright off-white with subtle edge wear)
    if(n.y>.72&&ty>9.55){
      float rDeck=length(hkPos.xz);
      float damp=hsValue(hkPos.xz*1.4)*.55+hsValue(hkPos.xz*4.2+3.)*.45;
      float rimDirt=smoothstep(2.05,2.78,rDeck);
      tone=vec3(.94,.93,.90)*(.92+.10*damp+.04*grit);
      tone=mix(tone,vec3(.78,.77,.73),clamp(rimDirt*(.32+.50*damp),0.,.32));
    }

    // Keep doorway recessed plaster lunette warm & sunlit-bounced (ZERO dark void behind fanlight!)
    ${HOLD}
    outgoingLight*=tone;
  `;

  mats.lime.bumpMap=limeBump;mats.lime.bumpScale=0.044;mats.lime.roughness=0.87;mats.lime.needsUpdate=true;
  mats.corniceWhite.bumpMap=limeBump;mats.corniceWhite.bumpScale=0.020;mats.corniceWhite.roughness=0.84;mats.corniceWhite.needsUpdate=true;
  shade(mats.lime,"lime",LIME_SHADER);
  shade(mats.corniceWhite,"cornice",LIME_SHADER);

  // ---------------------------------------------------------------------------
  // 2. ROUGH-HEWN CHISELED HONG KONG GRANITE (BASE PLINTH & GIBBS ARCH: 01.jpg, 02.jpg, 03.jpg, 11.jpg)
  //    Rugged quarry-chiseled rock bump, warm grey-brown per-block stone variation,
  //    coarse biotite/quartz mineral grain, dark recessed mortar & subtle coastal moss patina!
  // ---------------------------------------------------------------------------
  const graniteBump=makeTex(512,512,(ctx,w,h)=>{
    ctx.fillStyle="#808080";ctx.fillRect(0,0,w,h);
    const rb=hk.rng(18754);
    // Broad quarry-chiseled rocky facets & clefts
    for(let i=0;i<900;i++){
      const v=56+Math.floor(rb()*155);
      ctx.fillStyle=`rgba(${v},${v},${v},0.28)`;
      ctx.beginPath();
      const cx=rb()*w,cy=rb()*h,rx=7+rb()*22,ry=5+rb()*16;
      ctx.ellipse(cx,cy,rx,ry,rb()*Math.PI,0,Math.PI*2);
      ctx.fill();
    }
    // Crisp sharp chisel marks & coarse crystal grain
    for(let i=0;i<36000;i++){
      const v=rb()>0.5?236:38;
      ctx.fillStyle=`rgba(${v},${v},${v},0.42)`;
      ctx.fillRect(rb()*w,rb()*h,1+rb()*3.2,1+rb()*2.6);
    }
  },1,1,false);

  mats.granite.color.setHex(0x8a8072);
  mats.granite.bumpMap=graniteBump;mats.granite.bumpScale=0.095;mats.granite.roughness=0.93;mats.granite.needsUpdate=true;
  shade(mats.granite,"granite",`
    vec3 n=cdN; vec2 q=cdFace(hkPos,n); float fw=cdFine(q), near=1.-smoothstep(.002,.018,fw);
    float ty=hkPos.y-(${Y0.toFixed(2)});
    float ang=atan(hkPos.x,hkPos.z);

    // Block-to-block Hong Kong granite mineral color variation (warm ochre-brown vs cool weathered grey! 01.jpg, 02.jpg)
    vec2 blkId=ty<1.52 ? vec2(floor((ang+3.1416)*3.3), floor(ty*2.45))
                       : vec2(floor(hkPos.x*2.1+3.0), floor(ty*3.1));
    float blkVar=hsHash(blkId+vec2(4.2,1.9));
    float blkWarm=hsHash(blkId+vec2(11.7,6.3));

    // Coarse rock-chisel mottling & sharp Hong Kong biotite/quartz crystalline speckles
    float chiseled=hsValue(q*4.5+2.1)*.55+hsValue(q*13.5+7.3)*.45;
    float sp1=hsHash(floor(q*170.)), sp2=hsHash(floor(q*68.+11.));
    vec3 coolGran=vec3(.74,.74,.72);
    vec3 warmGran=vec3(.95,.82,.66);
    vec3 ironGran=vec3(.88,.72,.52);
    vec3 g=mix(coolGran,warmGran,smoothstep(.20,.82,blkWarm*.65+hsValue(q*2.2+5.)*.35));
    g=mix(g,ironGran,smoothstep(.58,.90,blkVar)*.45);
    g*=.78+.38*chiseled+near*(.28*(sp1-.5)+.16*(sp2-.5)-.22*step(.86,sp1));

    // Dark rainwater patina, charcoal lichen & moss on upward-facing bevels & top coping ledges (01.jpg, 02.jpg)
    float topWet=smoothstep(.22,.76,n.y);
    float mossN=hsValue(q*3.8+12.);
    g=mix(g,g*vec3(.48,.49,.42),topWet*(.45+.45*mossN));
    // Subtle dark recessed mortar shadow behind projecting stone faces (plinth & Gibbs arch!)
    float rHor=length(hkPos.xz);
    float inPlinthMortar=step(ty,1.52)*(1.-smoothstep(2.98,3.11,rHor));
    float inArchMortar=step(1.44,ty)*step(ty,4.90)*(1.-smoothstep(2.68,2.80,rHor))*step(.12,abs(hkPos.x)-.52);
    g*=1.-.46*clamp(inPlinthMortar+inArchMortar,0.,1.);
    // Deep damp earth splash along lowest granite course (02.jpg)
    g*=mix(.62,1.,smoothstep(.0,.48,ty));
    ${HOLD}
    outgoingLight*=g;
  `);

  // ---------------------------------------------------------------------------
  // 3. AUTHENTIC HK IRREGULAR POLYGONAL WHITE-POINTED RANDOM-RUBBLE RETAINING WALL (15.jpg!)
  //    True Voronoi irregular multi-sized granite stones + thick hand-pointed organic white lime mortar!
  //    ZERO regular horizontal brick grid & ZERO blue-grey checkerboard!
  // ---------------------------------------------------------------------------
  const rngR=hk.rng(18755);
  // Build tileable irregular polygonal Voronoi cells (78 varied granite boulders across 3.2m x 1.95m tile)
  const nSeeds=74;
  const seeds=[];
  for(let i=0;i<nSeeds;i++){
    // Stratified jittered grid with strong random displacement + varied weights for large & small rubble spalls!
    const gx=i%10, gy=Math.floor(i/10);
    const sx=(gx+0.12+rngR()*0.76)/10;
    const sy=(gy+0.12+rngR()*0.76)/8;
    const weight=0.72+rngR()*0.58; // varies stone size organically!
    const huePick=rngR();
    let cr,cg,cb;
    if(huePick<0.36){cr=130+rngR()*24;cg=116+rngR()*22;cb=96+rngR()*18;}       // warm beige-brown HK granite
    else if(huePick<0.74){cr=114+rngR()*24;cg=108+rngR()*22;cb=98+rngR()*20;}  // weathered taupe-grey HK granite
    else{cr=92+rngR()*22;cg=88+rngR()*20;cb=80+rngR()*18;}                     // dark warm charcoal granite
    seeds.push({x:sx,y:sy,w:weight,r:cr,g:cg,b:cb,shade:0.84+rngR()*0.30});
  }

  // Rasterize high-res 512x320 seamless tileable Voronoi polygonal rubble + matching bump!
  const rw=512,rh=320;
  const rubColData=new Uint8ClampedArray(rw*rh*4);
  const rubBmpData=new Uint8ClampedArray(rw*rh*4);
  for(let py=0;py<rh;py++){
    const uy=py/rh;
    for(let px=0;px<rw;px++){
      const ux=px/rw;
      // Subtle organic warp so stone edges are slightly hand-chipped, not razor-straight Voronoi lines
      const wx=ux+0.0045*Math.sin(uy*42.0+ux*19.0)+0.0025*Math.cos(uy*88.0-ux*53.0);
      const wy=uy+0.0055*Math.cos(ux*38.0-uy*23.0)+0.0025*Math.sin(ux*76.0+uy*47.0);
      let d1=1e9,d2=1e9,best=0;
      for(let s=0;s<nSeeds;s++){
        let dx=wx-seeds[s].x; if(dx>0.5)dx-=1; else if(dx<-0.5)dx+=1;
        let dy=wy-seeds[s].y; if(dy>0.5)dy-=1; else if(dy<-0.5)dy+=1;
        // Aspect-corrected metric distance (tile is 3.2m wide x 1.95m tall -> aspect ~1.64)
        const d=Math.hypot(dx*1.64,dy)/seeds[s].w;
        if(d<d1){d2=d1;d1=d;best=s;}else if(d<d2){d2=d;}
      }
      const edgeDist=d2-d1;
      const idx=(py*rw+px)*4;
      // Thick organic white-pointed mortar joint (~0.014..0.020 width, crisp authentic 15.jpg proportion!)
      const mWidth=0.0155+0.0035*Math.sin(ux*60.0+uy*45.0);
      const stoneMask=Math.max(0,Math.min(1,(edgeDist-mWidth)/0.008));
      const grain=(Math.sin(px*12.9898+py*78.233)*43758.5453)%1;
      const gVal=(grain-Math.floor(grain))-0.5;
      const sd=seeds[best];
      // Rough granite face shade + slight dark shadow hugging mortar rim
      const bevelShade=0.78+0.26*Math.min(1,edgeDist/0.055);
      const sr=Math.max(0,Math.min(255,sd.r*sd.shade*bevelShade+gVal*26));
      const sg=Math.max(0,Math.min(255,sd.g*sd.shade*bevelShade+gVal*24));
      const sb=Math.max(0,Math.min(255,sd.b*sd.shade*bevelShade+gVal*22));
      // Warm hand-troweled off-white lime pointing mortar (#e4e1d7)
      const mr=226+gVal*12, mg=223+gVal*12, mb=213+gVal*12;
      rubColData[idx  ]=mr*(1-stoneMask)+sr*stoneMask;
      rubColData[idx+1]=mg*(1-stoneMask)+sg*stoneMask;
      rubColData[idx+2]=mb*(1-stoneMask)+sb*stoneMask;
      rubColData[idx+3]=255;
      // Raised organic stone bump vs slightly recessed mortar pointing
      const bVal=Math.max(0,Math.min(255,68+152*stoneMask*(0.72+0.28*Math.min(1,edgeDist/0.05))+gVal*36));
      rubBmpData[idx]=rubBmpData[idx+1]=rubBmpData[idx+2]=bVal;rubBmpData[idx+3]=255;
    }
  }
  const rubbleMap=makeTex(rw,rh,(ctx)=>{
    const img=ctx.createImageData(rw,rh);img.data.set(rubColData);ctx.putImageData(img,0,0);
  },1,1,true);
  const rubbleBump=makeTex(rw,rh,(ctx)=>{
    const img=ctx.createImageData(rw,rh);img.data.set(rubBmpData);ctx.putImageData(img,0,0);
  },1,1,false);

  mats.rubble.color.setHex(0xdcd7ce);
  mats.rubble.map=rubbleMap;mats.rubble.bumpMap=rubbleBump;mats.rubble.bumpScale=0.058;mats.rubble.roughness=0.94;mats.rubble.needsUpdate=true;
  shade(mats.rubble,"rubble",`
    vec2 q=cdFace(hkPos,cdN);
    float stain=hsValue(q*vec2(1.4,.65))*.6+hsValue(q*4.2)*.4;
    float topDrip=1.-smoothstep(.0,.42,max(0.,(${(Y0-0.06).toFixed(2)})-hkPos.y));
    float toeMoss=1.-smoothstep(.0,.58,hkPos.y);
    outgoingLight*=.88+.22*stain;
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.74,.72,.66),topDrip*(.30+.55*stain)*.45);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.68,.72,.54),toeMoss*(.35+.60*stain)*.48);
  `);

  // ---------------------------------------------------------------------------
  // 4. CRISP JAGGED COASTAL GRANITE HEADLAND & RICH DARK-GREEN TURF SHADER (04.jpg, 13.jpg, 15.jpg)
  //    Eliminates blurry brown-green camo mud at eye-street 7° AND eliminates yellow map halo!
  //    High-frequency stratified fracture rock + crisp angular granite grain + deep coastal turf!
  //    (All surface colors in strict LINEAR RGB for Three.js #include <opaque_fragment>!)
  // ---------------------------------------------------------------------------
  const headlandMat=new T.MeshStandardMaterial({
    color:0x7c715e,roughness:0.96,metalness:0.01,
    bumpMap:graniteBump,bumpScale:0.088,
    transparent:true,depthWrite:true,side:T.DoubleSide
  });
  shade(headlandMat,"headland",`
    vec3 n=cdN; vec2 xz=hkPos.xz; float y=hkPos.y;
    float fw=cdFine(xz), near=1.-smoothstep(.004,.045,fw);

    // Multi-scale crisp geological rock fracture & triplanar strata (sharp at 2..8 m eye-street!)
    vec3 rp=hkPos;
    float rStrat1=1.-abs(hsValue(vec2(rp.x*.62+rp.y*1.75, rp.z*.62-rp.y*.85))-.5)*2.;
    float rStrat2=1.-abs(hsValue(vec2(rp.x*1.85-rp.z*1.45, rp.y*3.2+rp.x*.9))-.5)*2.;
    float rCrack=pow(max(rStrat1,rStrat2*.78),4.5);
    float nBroad=hsValue(xz*.32+1.7);
    float nMid=hsValue(xz*1.45+y*2.1+5.2);
    float nFine=hsValue(xz*6.2+y*7.8);
    float micro=(hsHash(floor(xz*95.+y*85.))-.5)*near;
    float ledgeEdge=1.-smoothstep(.0,.09+fw*.5,abs(fract(y*1.45+nBroad*.55)-.5));

    // LINEAR RGB authentic Hong Kong coastal granite/rhyolite cliff colors (04.jpg, 13.jpg):
    // warm buff-ochre cliff rock, cool grey-brown granite, deep dark fracture shadow
    vec3 buffRock=vec3(.24,.165,.088);
    vec3 greyRock=vec3(.105,.098,.084);
    vec3 darkFissure=vec3(.024,.021,.017);
    vec3 rockCol=mix(greyRock,buffRock,smoothstep(.28,.76,nBroad*.55+nMid*.45));
    rockCol*=.74+.48*nFine+.24*micro;
    rockCol=mix(rockCol,darkFissure,clamp(rCrack*.75+ledgeEdge*.35,0.,.82));

    // LINEAR RGB rich dark coastal evergreen turf, dry golden-brown hillside grass & reddish laterite earth (04.jpg, 06.jpg, 15.jpg)
    // Sharp separation between steep rock faces (n.y < 0.72) and grassy/earthy tops (n.y > 0.76) -> NO blurry mud!
    float nearFront=1.-smoothstep(2.2,5.8,length(xz-vec2(0.,4.6)));
    float onNWBank=smoothstep(2.5,-4.5,xz.x)*smoothstep(1.5,-7.5,xz.y);
    vec3 laterite=vec3(.135,.076,.035);          // reddish-brown HK laterite soil (06.jpg)
    vec3 dryGrass=vec3(.138,.110,.042);          // sun-cured dry coastal grass (15.jpg left slope)
    vec3 deepTurf=vec3(.036,.064,.020);          // rich dark-green coastal turf (04.jpg)
    vec3 vegCol=mix(deepTurf,dryGrass,smoothstep(.35,.74,nMid*.65+onNWBank*.38));
    vegCol=mix(vegCol,laterite,clamp(nearFront*.78+smoothstep(.60,.88,hsValue(xz*1.1+9.))*.35,0.,.88));
    vegCol*=.78+.42*nFine+.22*micro;

    // Crisp geological boundary between exposed granite cliff & grassy ledges (more rocky cliff exposure on steep flanks!)
    float turfThresh=.72+.12*(nMid-.5)+.08*(nFine-.5);
    float turfMask=smoothstep(turfThresh-.06,turfThresh+.08,n.y);
    vec3 surf=mix(rockCol,vegCol,turfMask);

    // Subtle dark moisture contact shadow hugging tower granite plinth & SW rubble wall
    float rTow=length(xz);
    surf*=mix(.66,1.,smoothstep(2.9,4.2,rTow));

    float light=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    vec3 lit=surf*light;

    // Organic outward perimeter alpha feathering + EARLY color-to-dark-map blend -> ZERO yellow halo!
    float edgeNoise=hsValue(xz*.38+2.1)*.58+hsValue(xz*1.25)*.42;
    float hFade=smoothstep(.04,.64+.32*edgeNoise,y);
    float eastEdge=1.-smoothstep(10.2,11.65,xz.y);
    float alpha=clamp(hFade*eastEdge,0.,1.);

    ${atlas
      ? `lit=mix(vec3(.011,.026,.036),lit,smoothstep(.22,.86,alpha));`
      : `lit=mix(vec3(.016,.034,.046),lit,smoothstep(.12,.76,alpha));`}
    outgoingLight=lit;
    diffuseColor.a=smoothstep(.02,.88,alpha);
  `);

  // ---------------------------------------------------------------------------
  // 5. SW TERRACE EARTH, CRACKED ENTRANCE CONCRETE APRON & WEATHERED 7 FRONT STEPS
  // ---------------------------------------------------------------------------
  mats.soil.color.setHex(0x635036);mats.soil.roughness=0.96;mats.soil.needsUpdate=true;
  shade(mats.soil,"earth",`
    vec2 q=hkPos.xz; float fw=cdFine(q), near=1.-smoothstep(.004,.025,fw);
    float a=hsValue(q*.65+3.1), b=hsValue(q*2.4+7.4), c=hsValue(q*9.5);
    float grit=(hsHash(floor(q*95.))-.5)*near;
    vec3 dirt=mix(vec3(.130,.078,.038),vec3(.185,.122,.058),a);
    vec3 dryGrass=vec3(.145,.118,.044);
    vec3 mossGrass=vec3(.042,.068,.022);
    vec3 col=mix(dirt,dryGrass,smoothstep(.36,.72,b*.7+a*.3)*.70);
    col=mix(col,mossGrass,smoothstep(.52,.84,hsValue(q*.9+14.)*.6+c*.4)*.62);
    col*=.80+.36*c+.20*grit;
    float rTow=length(hkPos.xz);
    col*=mix(.66,1.,smoothstep(3.0,4.5,rTow));
    float light=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=col*light;
  `);

  // Weathered cracked concrete for small entrance apron, SW rubble coping & wind turbine plinth (06.jpg, 15.jpg)
  mats.concrete.color.setHex(0x9a9486);mats.concrete.bumpMap=graniteBump;mats.concrete.bumpScale=0.028;mats.concrete.roughness=0.93;mats.concrete.needsUpdate=true;
  shade(mats.concrete,"concrete",`
    vec3 n=cdN; vec2 q=cdFace(hkPos,n); float fw=cdFine(q), near=1.-smoothstep(.003,.02,fw);
    float a=hsValue(q*.85+2.), b=hsValue(q*3.8+8.), grit=(hsHash(floor(q*135.))-.5)*near;
    // Irregular organic surface cracks on the small old concrete entrance apron & coping (06.jpg!)
    float crk=1.-smoothstep(.0,.032+fw*.6,abs(hsValue(q*1.65+b*.35)-.5));
    vec3 tone=vec3(.88,.85,.79)*(.80+.26*a+.14*(b-.5)+.18*grit)*(1.-.38*crk);
    // Coastal dark olive-brown algae, soil wash & weathered patina (06.jpg, 15.jpg)
    tone=mix(tone,tone*vec3(.60,.61,.48),smoothstep(.48,.82,hsValue(q*1.3+19.))*.62);
    ${HOLD}
    outgoingLight*=tone;
  `);

  // Rough weathered warm cream-ochre stone/concrete 7 front steps with worn treads & damp moss (02.jpg, 06.jpg)
  mats.stepStone.color.setHex(0xb8af9d);mats.stepStone.bumpMap=graniteBump;mats.stepStone.bumpScale=0.042;mats.stepStone.roughness=0.92;mats.stepStone.needsUpdate=true;
  shade(mats.stepStone,"steps",`
    vec3 n=cdN; vec2 q=cdFace(hkPos,n); float fw=cdFine(q), near=1.-smoothstep(.003,.02,fw);
    float a=hsValue(q*1.6+4.), b=hsValue(q*6.2+1.), grit=(hsHash(floor(q*145.))-.5)*near;
    vec3 tone=vec3(.96,.92,.83)*(.80+.28*a+.14*(b-.5)+.20*grit);
    float edgeWear=smoothstep(.28,.78,abs(hkPos.x));
    float moss=smoothstep(.42,.78,hsValue(q*2.8+9.))*(.36+.56*edgeWear);
    tone=mix(tone,tone*vec3(.58,.58,.44),moss*.68);
    // Warm sunlit foot-worn nosings vs slightly shadowed vertical risers
    tone*=mix(.82,1.,smoothstep(.15,.75,n.y));
    ${HOLD}
    outgoingLight*=tone;
  `);

  // ---------------------------------------------------------------------------
  // 6. WEATHERED IRON DOOR, REFLECTIVE GALVANIZED STEEL RAILING & SPARKLING FRESNEL GLASS OPTICS
  // ---------------------------------------------------------------------------
  mats.doorPaint.roughness=0.58;mats.doorPaint.needsUpdate=true;
  shade(mats.doorPaint,"door",`
    vec2 q=hkPos.xy; float fw=cdFine(q), near=1.-smoothstep(.002,.015,fw);
    float ty=hkPos.y-(${Y0.toFixed(2)});
    float a=hsValue(q*2.4+3.), b=hsValue(q*11.+7.);
    vec3 tone=vec3(.96,.96,.93)*(.94+.08*a+.05*(b-.5)+.05*(hsHash(floor(q*160.))-.5)*near);
    float bot=1.-smoothstep(.0,.22,max(0.,ty-1.42));
    tone=mix(tone,tone*vec3(.82,.75,.64),bot*(.35+.55*b)*.38);
    ${HOLD}
    outgoingLight*=tone;
  `);

  // Crisp sky-reflecting weathered galvanized/stainless steel on circular gallery railing & 3-sphere lightning mast (01.jpg, 16.jpg, 17.jpg!)
  mats.steelPipe.roughness=0.22;mats.steelPipe.metalness=0.80;mats.steelPipe.needsUpdate=true;
  street.steel(mats.steelPipe,{tint:[0.58,0.56,0.50],blur:0.06,wave:0.02,grain:0.26,key:"cd-steel"});

  // Translucent multi-ring catadioptric Fresnel glass drum with crisp horizontal prism refraction highlights (17.jpg!)
  const fresnelBump=makeTex(256,512,(ctx,w,h)=>{
    ctx.fillStyle="#808080";ctx.fillRect(0,0,w,h);
    const rings=26,rh=h/rings;
    for(let i=0;i<rings;i++){
      const y=i*rh;
      const g=ctx.createLinearGradient(0,y,0,y+rh);
      g.addColorStop(0.00,"#181818");
      g.addColorStop(0.32,"#f5f5f5");
      g.addColorStop(0.68,"#909090");
      g.addColorStop(1.00,"#181818");
      ctx.fillStyle=g;ctx.fillRect(0,y,w,rh);
    }
  },1,1,false);
  mats.fresnelGlass.bumpMap=fresnelBump;mats.fresnelGlass.bumpScale=0.055;mats.fresnelGlass.needsUpdate=true;
  shade(mats.fresnelGlass,"fresnel-glass",`
    vec3 n=cdN;
    vec3 vDir=normalize(cameraPosition-hkWorld);
    float ndv=abs(dot(n,vDir));
    float fres=pow(1.-ndv,2.2);
    float ty=hkPos.y-(${(Y0+10.92).toFixed(2)});
    // Crisp horizontal catadioptric prism flutes catching bright sky reflections & refracted dark bands (17.jpg!)
    float flute=fract(ty*32.0);
    float specBand=smoothstep(.15,.42,flute)*(1.-smoothstep(.48,.76,flute));
    float darkBand=smoothstep(.76,.94,flute)+smoothstep(.14,.02,flute);
    vec3 skyRefl=mix(vec3(.28,.34,.36),vec3(.96,.98,.99),clamp(specBand*.75+fres*.55,0.,1.));
    outgoingLight=mix(outgoingLight*0.55+skyRefl*0.85, vec3(.06,.08,.09), darkBand*.52);
    // More transparent in center of panes so dark internal lamp core reads clearly; bright specular on prism flutes & edges!
    diffuseColor.a=clamp(.24+.48*fres+.34*specBand+.18*darkBand, .20, .86);
  `);

  // Dark metallic internal optical drum texture visible inside the translucent glass
  const opticTex=makeTex(256,256,(ctx,w,h)=>{
    ctx.fillStyle="#1a2024";ctx.fillRect(0,0,w,h);
    const bands=16,bh=h/bands;
    for(let i=0;i<bands;i++){
      const y=i*bh;
      const g=ctx.createLinearGradient(0,y,0,y+bh);
      g.addColorStop(0.0,"#12171b");
      g.addColorStop(0.4,"#525e66");
      g.addColorStop(0.7,"#232c32");
      g.addColorStop(1.0,"#0e1215");
      ctx.fillStyle=g;ctx.fillRect(0,y,w,bh-1);
    }
  },1,1,true);
  mats.fresnelOptic.map=opticTex;mats.fresnelOptic.roughness=0.24;mats.fresnelOptic.metalness=0.68;mats.fresnelOptic.needsUpdate=true;

  // ---------------------------------------------------------------------------
  // 7. MOUNT ALL SIX BLENDER 5.2.6 LTS SCULPTED MESHES IDENTICALLY IN mapExterior & viewer
  // ---------------------------------------------------------------------------
  const basePlinth=new T.Mesh(addBoxUV(window.cdBasePlinth(T),0.62),mats.granite);
  basePlinth.position.set(0,Y0,0);
  body.add(basePlinth);

  const doorArch=new T.Mesh(addBoxUV(window.cdDoorArch(T),0.68),mats.granite);
  doorArch.position.set(0,Y0,0);
  base.add(doorArch);

  const fanlight=new T.Mesh(window.cdFanlight(T),mats.fanlightIron);
  fanlight.position.set(0,Y0+3.510,2.240);
  base.add(fanlight);

  const cornice=new T.Mesh(addBoxUV(window.cdCornice(T),0.22),mats.corniceWhite);
  cornice.position.set(0,Y0,0);
  roof.add(cornice);

  const lantern=new T.Mesh(window.cdLantern(T),mats.lanternWhite);
  lantern.position.set(0,Y0+10.68,0);
  roof.add(lantern);

  const headland=new T.Mesh(addBoxUV(window.cdHeadland(T),0.55),headlandMat);
  headland.position.set(0,0,0);
  ground.add(headland);

  // Subtle ambient contact shadows under front steps & weathered wind turbine plinth
  hk.contact(ground,0,Y0+0.04,4.62,2.1,1.0,.24);
  hk.contact(ground,-4.45,Y0-0.01,-2.75,1.65,1.65,.24);

  // ---------------------------------------------------------------------------
  // 8. VERIFIED PERMANENT SIGNAGE ONLY (2021-11 state: 01.jpg, 02.jpg, 03.jpg, 11.jpg)
  //    All 5 extracted text tokens verified verbatim against 11.jpg; zero unverified signage!
  // ---------------------------------------------------------------------------
  // 8a. Marine Department black navigational number "158" curved along tower wall beneath flush upper window
  const tex158=hk.canvas(256,112,(ctx,w,h)=>{
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle="#181b1d";
    ctx.font="700 92px 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif";
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText("158",w/2,h/2+4);
  });
  const r158=2.482,arc158=0.35;
  const geo158=new T.CylinderGeometry(r158-0.012,r158+0.012,0.36,16,1,true,-arc158/2,arc158);
  const mat158=new T.MeshStandardMaterial({
    map:tex158,transparent:true,alphaTest:0.15,roughness:0.84,metalness:0.02,
    polygonOffset:true,polygonOffsetFactor:-2
  });
  const mesh158=new T.Mesh(geo158,mat158);
  mesh158.position.set(0,Y0+6.68,0);
  body.add(mesh158);

  // 8b. Sun-weathered riveted metallic "DANGER HIGH VOLTAGE 危險 高壓電力" plaque on upper-right iron door leaf (02.jpg, 11.jpg)
  //     Lightly sun-faded silvery-grey anodized finish matching 2021-11 (02.jpg) while keeping all 5 verified signs legible!
  const texVolt=hk.canvas(256,210,(ctx,w,h)=>{
    ctx.fillStyle="#8a9092";ctx.fillRect(0,0,w,h);
    const rg=hk.rng(18758);
    // Sun-bleached salt-air metal oxidation & fine vertical weathering streaks (02.jpg!)
    for(let i=0;i<2400;i++){
      ctx.fillStyle=rg()>0.48?"rgba(195,198,196,0.22)":"rgba(62,66,64,0.20)";
      ctx.fillRect(rg()*w,rg()*h,2+rg()*3,2+rg()*5);
    }
    ctx.strokeStyle="#54595c";ctx.lineWidth=6;ctx.strokeRect(3,3,w-6,h-6);
    ctx.fillStyle="#454a4d";
    for(const [rx,ry] of [[14,14],[w-14,14],[14,h-14],[w-14,h-14]]){
      ctx.beginPath();ctx.arc(rx,ry,4.5,0,Math.PI*2);ctx.fill();
    }
    // Sun-faded brick-red lightning bolt (02.jpg shows faded muted red vs crisp 2010 11.jpg)
    ctx.fillStyle="rgba(130,44,40,0.72)";
    ctx.beginPath();
    ctx.moveTo(48,38);ctx.lineTo(30,95);ctx.lineTo(49,92);ctx.lineTo(34,136);
    ctx.lineTo(52,132);ctx.lineTo(42,182);ctx.lineTo(74,122);ctx.lineTo(54,125);
    ctx.lineTo(70,82);ctx.lineTo(52,85);ctx.lineTo(66,38);ctx.closePath();ctx.fill();
    // Sun-weathered dark charcoal lettering (all 5 verified words from 11.jpg)
    ctx.fillStyle="rgba(42,46,48,0.76)";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 28px Arial, sans-serif";ctx.fillText("DANGER",166,34);
    ctx.fillRect(98,51,136,2.5);
    ctx.font="700 20px Arial, sans-serif";ctx.fillText("HIGH",166,76);
    ctx.fillText("VOLTAGE",166,100);
    ctx.font="700 42px 'Noto Sans TC', 'Microsoft JhengHei', sans-serif";ctx.fillText("危險",166,144);
    ctx.fillRect(108,167,116,2);
    ctx.font="700 18px 'Noto Sans TC', 'Microsoft JhengHei', sans-serif";ctx.fillText("高壓電力",166,186);
  });
  const voltPlaque=new T.Mesh(
    new T.BoxGeometry(0.25,0.21,0.008),
    new T.MeshStandardMaterial({map:texVolt,roughness:0.56,metalness:0.38})
  );
  voltPlaque.position.set(0.28,Y0+3.00,2.214);
  base.add(voltPlaque);

  return headland;
};
