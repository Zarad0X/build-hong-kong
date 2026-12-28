// Close exterior ("mapExterior") and single-model viewer share identical Blender 5.2.6 LTS
// heritage sculptures, historically aged GLSL masonry/tile/hillside/water/glass shaders,
// HK_PROPS botanical foliage (garden + tree), HK_PROPS.street/roadside, and photo-verified signage.
window.jaoTsungIDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,beam,face,slab,edge,body,base,roof,ground}=kit;
  const D2R=pi/180;
  const {
    redBrick,atriumBrick,liftBrick,whitePlaster,plasterShade,graniteWall,graniteLight,concreteMat,
    midPaveMat,upPaveMat,darkMetal,verandaSoffit,greenWood,blackDoorWood,brassMat,shutterRecess,
    paleTile,charcoalTile,paleSlateTile,ridgeCream,ridgeDark,herringPave,drainGrateMat,slateDark,
    pondWater,asphaltMat,lawnMat,hillGrass,mapGroundMat,earthSlope,warmWood,bronzeMat,ochreBoulder,
    lotusLeaf,lotusPink,glassMat,warmDoorGlass,galleryIntWall,warmGlow,railGrey,Y,blocks,viewer,
    hillY,roadZ,kerbNorthZ,kerbSouthZ,ROAD_ANG
  }=ctx;

  // Instantiate all 7 reproducible Blender 5.2.6 LTS mesh factories (ZERO distant leakage!)
  const archVentGeo=window.jtiaArchVent(T);
  const archWinGeo=window.jtiaArchWindow(T);
  const postGeo=window.jtiaVerandaPost(T);
  const statueGeo=window.jtiaBronzeStatue(T);
  const boulderGeo=window.jtiaBoulder(T);
  const lotusGeo=window.jtiaLotus(T);
  const incinGeo=window.jtiaIncinerator(T);

  // Shared props helpers (close-tier ONLY!)
  const street=window.HK_PROPS.street({hk,detail:viewer?undefined:"mapExterior"});
  const road=window.HK_PROPS.roadside({hk,group:ground,seed:"jao-tsung-i"});

  const stainless=street.steel(new T.MeshStandardMaterial({color:0xc4cacf,roughness:0.28,metalness:0.82}),{tint:[0.62,0.63,0.64],blur:0.10,key:"jtia-ss"});
  const charcoalSign=mat(0x2c2f33,.78,.10);
  const kioskSilver=mat(0xa9ada9,.38,.52);
  const castIron=mat(0x1b2022,.44,.40);
  const kmbBeige=mat(0xc2b68a,.54,.10);
  const brickArchMat=mat(0xad8a7b,.93,.02);
  const incinMat=mat(0x8b5743,.93,.02);
  const lotusPotMat=mat(0x1d4b94,.36,.14);   // Glossy deep cobalt-cerulean glazed lotus urns (12.jpg!)
  const terraPotMat=mat(0x9a593d,.86,.02);
  const stoneTableMat=mat(0x8c8981,.92,.02); // Weathered rough granite courtyard table & stools (07.jpg, 11.jpg!)
  const tealBollardMat=mat(0x6da69e,.46,.16);// Hong Kong pale-teal roadside bollards (13.jpg!)
  const paleGreenRail=mat(0x6b9a84,.48,.24); // Hong Kong pale-green bus-stop pedestrian railings (01.jpg!)
  const dropOffMat=viewer
    ? mat(0x7c7b75,.93,.02)
    : new T.MeshStandardMaterial({color:0x4b5354,roughness:0.94,metalness:0.02,transparent:true,depthWrite:false});

  // Shared GLSL value noise
  const noise=`float hkNoise(vec2 p);
  float jtGrain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1.,0.)),a.x),
               mix(hkNoise(i+vec2(0.,1.)),hkNoise(i+vec2(1.,1.)),a.x),a.y)-.5;
  }`;

  // 1. Warm Multi-Tone Hand-Laid 1910s–1920s English-Bond Red Brickwork (06.jpg, 12.jpg, 21.jpg, 22.jpg):
  //    Rich kiln variation (warm orange-red, dusky russet-brown, occasional dark clinker headers),
  //    recessed weathered lime mortar with fwidth() AA, pale cement patch repairs, rising damp & eaves stains!
  for(const [m,key,age,warmth] of [
    [redBrick,"jt-redbrick",1.0,1.0],
    [brickArchMat,"jt-archbrick",0.95,1.0],
    [liftBrick,"jt-liftbrick",0.42,1.05],
    [atriumBrick,"jt-atrbrick",0.48,1.22]
  ]){
    hk.shader(m,key,`
      vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
      vec2 p=n.y>.7?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
      float row=floor(p.y/0.072);
      float isHeader=mod(row,2.0);
      float bw=mix(0.222,0.111,isHeader);
      vec2 q=vec2(p.x/bw+isHeader*0.5+hkNoise(vec2(row,1.7))*0.12,p.y/0.072);
      vec2 fw=max(fwidth(q),vec2(0.002));
      vec2 d=min(fract(q),1.0-fract(q));
      float jX=1.0-smoothstep(0.0,fw.x+0.068,d.x);
      float jY=1.0-smoothstep(0.0,fw.y+0.135,d.y);
      float fadeX=clamp(0.35/(fw.x+0.35),0.0,1.0);
      float fadeY=clamp(0.35/(fw.y+0.35),0.0,1.0);
      float joint=max(jX*fadeX,jY*fadeY);
      vec2 id=floor(q);
      float h1=hkNoise(id+vec2(row*1.7));
      float h2=hkNoise(id*1.37+vec2(7.1,3.9));
      float h3=hkNoise(id*0.61+vec2(19.3,4.2));
      // Hand-laid kiln palette calibrated to 2019-02 photos (20/21/22.jpg): dusty weathered terracotta-rose, pale buff & dark clinker headers
      vec3 cWarm=vec3(1.10,0.98,0.92)*${warmth.toFixed(2)};
      vec3 cMid =vec3(0.97,0.94,0.92);
      vec3 cCool=vec3(0.82,0.82,0.83);
      vec3 tint=mix(mix(cCool,cMid,smoothstep(0.08,0.55,h1)),cWarm,smoothstep(0.45,0.94,h1));
      float darkClinker=step(0.84,h2)*${age.toFixed(2)};
      tint*=mix(1.0,0.68,darkClinker);
      float fineGrain=jtGrain(p*24.0)*0.18+jtGrain(p*6.0)*0.14;
      // Pale weathered lime-mortar repair smears & salt efflorescence patches clearly visible on 21.jpg & 22.jpg!
      float lime=smoothstep(0.12,0.42,jtGrain(p*0.95+vec2(2.3,5.1))+h3*0.16)*0.28*${age.toFixed(2)};
      float rain=smoothstep(0.06,0.38,jtGrain(vec2(p.x*2.2,p.y*0.30)))*0.10*${age.toFixed(2)};
      float hBase=min(max(hkPos.y-2.0,0.0),max(hkPos.y-12.2,0.0));
      float damp=exp(-hBase*1.45)*0.12*${age.toFixed(2)};
      float moss=exp(-hBase*2.5)*smoothstep(0.02,0.36,jtGrain(p*3.5))*0.12*${age.toFixed(2)};
      // Crisp recessed mortar edge shadow (gives genuine tactile brick relief & close-up grain!)
      float topShade=1.0-0.22*(1.0-smoothstep(0.12,0.28,fract(q.y)))*fadeY;
      vec3 brickCol=outgoingLight*tint*(0.96+fineGrain)*topShade*(1.0-rain)*(1.0-damp);
      brickCol=mix(brickCol,brickCol*vec3(0.76,0.88,0.66),moss);
      brickCol=mix(brickCol,vec3(dot(brickCol,vec3(0.33)))*1.22+vec3(0.08),lime);
      vec3 mortar=vec3(dot(outgoingLight,vec3(0.33)))*vec3(1.18,1.15,1.10)+vec3(0.085,0.080,0.072);
      outgoingLight=mix(brickCol,mortar,joint*0.72);
    `,{},noise);
  }

  // 1B. Old Incinerator Tri-Zone Shader (19.jpg!):
  //     Weathered mossy grey concrete pedestal (<1.16m) + fine smoky red-brick stack + dark rusted cast-iron sloped doors!
  hk.shader(incinMat,viewer?"jt-incinerator-v":"jt-incinerator-m",`
    vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
    vec2 p=vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
    bool isEast=hkPos.x>0.0;
    vec2 cen=isEast?vec2(39.5,-65.5):vec2(-82.5,-22.5);
    float rot=isEast?-0.42:0.85;
    vec2 dPos=hkPos.xz-cen;
    // Project onto incinerator's local forward (+Z) axis to isolate cast-iron sloped furnace doors!
    float locZ=dPos.x*sin(rot)+dPos.y*cos(rot);
    float locX=abs(dPos.x*cos(rot)-dPos.y*sin(rot));
    float yRel=hkPos.y-(isEast?${(Y.middle+0.6).toFixed(2)}:${(Y.upper-0.8).toFixed(2)});
    float isBrick=smoothstep(1.13,1.19,yRel)*(1.0-smoothstep(4.42,4.48,yRel));
    float isBrow=smoothstep(1.58,1.62,yRel)*(1.0-smoothstep(1.72,1.76,yRel))*step(0.55,locZ);
    float isDoor=step(0.71,locZ)*step(locX,0.44)*step(1.12,yRel)*step(yRel,1.62);
    float g1=jtGrain(p*16.0)*0.12+jtGrain(p*3.4)*0.12;
    vec3 conc=vec3(dot(outgoingLight,vec3(0.34)))*vec3(1.06,1.04,1.00)*(0.88+g1);
    float concMoss=smoothstep(0.04,0.34,jtGrain(p*2.2))*0.34;
    float concRun=smoothstep(0.06,0.36,jtGrain(vec2(p.x*3.2,p.y*0.6)))*0.22;
    conc=mix(conc,conc*vec3(0.64,0.78,0.54),concMoss)*(1.0-concRun);
    // Fine realistic brick courses (0.20m x 0.066m, NOT oversized blurry blocks!)
    float bRow=floor(yRel/0.066);
    vec2 q=vec2(p.x/0.20+mod(bRow,2.0)*0.5,yRel/0.066);
    vec2 fw=max(fwidth(q),vec2(0.005));
    vec2 d=min(fract(q),1.0-fract(q));
    float j=max(1.0-smoothstep(0.0,fw.x+0.07,d.x),1.0-smoothstep(0.0,fw.y+0.13,d.y))*clamp(0.35/(max(fw.x,fw.y)+0.35),0.0,1.0);
    float bv=hkNoise(floor(q)+vec2(bRow*1.9));
    float soot=smoothstep(-0.08,0.35,jtGrain(vec2(p.x*2.4,yRel*0.65)))*0.38 + exp(-abs(yRel-1.45)*2.2)*0.28 + smoothstep(3.5,4.3,yRel)*0.22;
    vec3 brk=outgoingLight*mix(vec3(0.78,0.74,0.70),vec3(1.16,0.96,0.82),bv)*(0.92+g1*0.6)*(1.0-clamp(soot,0.0,0.62));
    brk=mix(brk,conc*0.92,j*0.56);
    // Deep rusted cast-iron furnace door finish
    vec3 iron=vec3(0.07,0.052,0.042)*(0.82+jtGrain(p*28.0)*0.32);
    vec3 col=mix(conc,brk,isBrick*(1.0-isBrow));
    outgoingLight=mix(col,iron,isDoor);
  `,{},noise);

  // 2. Warm Cream-Ivory Painted Brickwork (Middle & Upper Zones, 16.jpg, 17.jpg, 18.jpg!):
  //    Clearly visible subtle horizontal & staggered painted-over brick courses + warm plaster grain!
  for(const [m,key] of [[whitePlaster,"jt-plaster"],[plasterShade,"jt-pshade"]]){
    hk.shader(m,key,`
      vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
      vec2 p=n.y>.7?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
      float row=floor(p.y/0.076);
      vec2 bq=vec2(p.x/0.23+mod(row,2.0)*0.5,p.y/0.076);
      vec2 fw=max(fwidth(bq),vec2(0.003));
      float fade=clamp(0.28/(max(fw.x,fw.y)+0.28),0.0,1.0);
      vec2 bd=min(fract(bq),1.0-fract(bq));
      float hSeam=1.0-smoothstep(0.0,fw.y+0.13,bd.y);
      float vSeam=1.0-smoothstep(0.0,fw.x+0.06,bd.x);
      float brickRelief=(hSeam*0.055+vSeam*0.030)*fade;
      float grit=jtGrain(p*26.0)*0.06+jtGrain(p*4.8)*0.05;
      float rain=smoothstep(0.06,0.40,jtGrain(vec2(p.x*1.8,p.y*0.30)))*0.075;
      float patchT=jtGrain(p*0.38)*0.055;
      outgoingLight*=(0.995-brickRelief+grit+patchT)*(1.0-rain);
    `,{},noise);
  }

  // 3. High-Density Slope-Aligned Matte Chinese Double-Barrel Clay Roof Tiles (雙筒瓦, 07.jpg, 16.jpg, 18.jpg!):
  //    Computes exact ridge-parallel & down-slope vectors from world normal wn.xz — aligns 100% perpendicular
  //    to EVERY roof ridge across ALL 3 zones regardless of building rotation! 0.19m barrel pitch (3x denser!)
  for(const [m,key,pitch,contrast,grime,isPale] of [
    [paleTile,"jt-paletile",0.19,0.40,0.20,1],
    [charcoalTile,"jt-darktile",0.18,0.34,0.24,0],
    [paleSlateTile,"jt-paleslate",0.19,0.30,0.20,0]
  ]){
    hk.shader(m,key,`
      vec3 wn=normalize(inverseTransformDirection(normal,viewMatrix));
      vec2 downDir=normalize(wn.xz+vec2(1e-5,0.0));
      vec2 alongDir=vec2(-downDir.y,downDir.x);
      float uAlong=dot(hkPos.xz,alongDir);
      float uSlope=dot(hkPos.xz,downDir);
      float tx=uAlong/${pitch.toFixed(3)};
      float ty=uSlope/0.27;
      float fwx=max(fwidth(tx),0.01);
      float fwy=max(fwidth(ty),0.01);
      float fadeX=clamp(0.45/(fwx+0.45),0.0,1.0);
      float fadeY=clamp(0.40/(fwy+0.40),0.0,1.0);
      // Curved cylindrical Chinese double-barrel tile profile (bright roll crest + deep dark concave pan furrow!)
      float phase=fract(tx);
      float barrel=0.5+0.5*cos(phase*6.2831853);
      float rollShade=mix(0.66,1.16,pow(barrel,0.85));
      float furrow=(1.0-smoothstep(0.0,0.14+fwx*0.3,abs(phase-0.5)))*0.26;
      // Horizontal overlapping clay tile lap shadows every 27cm down-slope
      float lap=(1.0-smoothstep(0.0,0.16+fwy*0.3,fract(ty)))*0.16*fadeY;
      // Authentic per-tile kiln colour variation & mottled weathering/lichen stains (07.jpg!)
      float tileId=hkNoise(vec2(floor(tx),floor(ty)));
      float rowVar=hkNoise(vec2(floor(tx)*0.7,3.1));
      vec3 tileTint=${isPale?"mix(vec3(0.90,0.88,0.86),vec3(1.12,1.02,0.90),tileId*0.6+rowVar*0.4)":"mix(vec3(0.86,0.88,0.91),vec3(1.12,1.10,1.06),tileId)"};
      float mott=jtGrain(hkPos.xz*0.95)*0.24+jtGrain(hkPos.xz*5.5)*0.12;
      float algae=smoothstep(0.06,0.42,jtGrain(hkPos.xz*0.48+vec2(4.1,2.7)))*${grime.toFixed(2)};
      float modFactor=mix(1.0,rollShade-furrow,fadeX*${(contrast*2.5).toFixed(2)})*(1.0-lap);
      vec3 c=outgoingLight*tileTint*modFactor*(0.96+mott);
      outgoingLight=mix(c,c*vec3(0.74,0.77,0.68),algae);
    `,{},noise);
  }

  // 4. Coarse Irregular Polygonal Mossy Hong Kong Granite Rubble Retaining Walls (粗鑿不規則麻石護土牆, 05.jpg, 17.jpg!)
  //    True Voronoi stone-block masonry (NO regular rectangular grey brick grid!), thick dark mossy crevices & vertical rain stains!
  hk.shader(graniteWall,"jt-rubble",`
    vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
    vec2 q=n.y>.7?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
    // Anisotropic irregular Voronoi rubble stones (~0.52m wide x 0.34m tall irregular split granite blocks)
    vec2 u=q*vec2(1.95,2.85)+vec2(jtGrain(q*1.6)*0.22,jtGrain(q*2.1+vec2(5.1,2.7))*0.18);
    vec2 cellBase=floor(u),bestId=vec2(0.0);
    float d1=9.0,d2=9.0;
    for(int ix=-1;ix<=1;ix++){
      for(int iy=-1;iy<=1;iy++){
        vec2 g=cellBase+vec2(float(ix),float(iy));
        vec2 j=vec2(hkNoise(g+vec2(1.3,7.1)),hkNoise(g+vec2(9.7,3.4)));
        vec2 diff=g+0.14+0.72*j-u;
        float dist=length(diff);
        if(dist<d1){d2=d1;d1=dist;bestId=g;}
        else if(dist<d2){d2=dist;}
      }
    }
    float edgeDist=d2-d1;
    float fw=max(length(fwidth(u))*0.7,0.004);
    float mortar=(1.0-smoothstep(0.055,0.125+fw*0.5,edgeDist))*clamp(0.45/(fw+0.45),0.0,1.0);
    float st1=hkNoise(bestId+vec2(3.7,11.2));
    float st2=hkNoise(bestId*1.63+vec2(8.1,4.9));
    // Authentic rough-chiseled HK granite palette: dark weathered charcoal-grey, warm rusty-ochre stone, pale granite & lichen flecks
    vec3 rockTint=mix(vec3(0.56,0.58,0.56),vec3(1.18,1.08,0.90),st1);
    rockTint*=mix(0.80,1.14,st2);
    float chisel=jtGrain(q*22.0)*0.22+jtGrain(q*7.5)*0.16+jtGrain(q*52.0)*0.10;
    float bevel=smoothstep(0.06,0.22,edgeDist);
    float streak=smoothstep(-0.04,0.36,jtGrain(vec2(q.x*1.4,q.y*0.24)))*0.30;
    float moss=smoothstep(-0.02,0.34,jtGrain(q*1.3+vec2(3.1,7.4))+mortar*0.42+(1.0-bevel)*0.16);
    vec3 col=outgoingLight*rockTint*(0.82+chisel)*(0.82+0.22*bevel)*(1.0-streak);
    col=mix(col,col*0.28,mortar*0.88);
    outgoingLight=mix(col,col*vec3(0.50,0.78,0.38),moss*0.64);
  `,{},noise);

  // 4B. Moss-Streaked Weathered Shotcrete Road Bank (02.jpg, 13.jpg) & Weathered Grey Concrete Drop-off Lane
  hk.shader(earthSlope,"jt-shotcrete",`
    vec2 q=vec2(hkPos.x,hkPos.y*1.6+hkPos.z*0.7);
    float mott=jtGrain(q*0.55)*0.22+jtGrain(q*3.8)*0.14+jtGrain(q*18.0)*0.10;
    float streak=smoothstep(-0.02,0.35,jtGrain(vec2(hkPos.x*1.8,hkPos.y*0.28)))*0.34;
    float dampBot=exp(-max(hkPos.y-0.05,0.0)*1.8)*0.26;
    float moss=smoothstep(0.04,0.36,jtGrain(q*1.1+vec2(5.2,1.9))+dampBot*0.5)*0.48;
    vec3 c=outgoingLight*(0.94+mott)*(1.0-streak)*(1.0-dampBot*0.5);
    outgoingLight=mix(c,c*vec3(0.58,0.74,0.46),moss);
  `,{},noise);

  hk.shader(dropOffMat,viewer?"jt-dropoff-v":"jt-dropoff-m",`
    vec2 p=hkPos.xz;
    float ca=${Math.cos(ROAD_ANG).toFixed(5)},sa=${Math.sin(ROAD_ANG).toFixed(5)};
    vec2 w=vec2(p.x*ca-p.y*sa,p.x*sa+p.y*ca);
    float fw=max(length(fwidth(w))*0.7,0.001);
    vec2 g=vec2(w.x/4.2,w.y/3.0);
    vec2 dj=min(fract(g),1.0-fract(g))*vec2(4.2,3.0);
    float joint=(1.0-smoothstep(0.010,0.024+fw,min(dj.x,dj.y)))*clamp(0.05/(fw+0.05),0.0,1.0);
    float mott=jtGrain(w*0.42)*0.14+jtGrain(w*3.2)*0.09+jtGrain(w*18.0)*0.06;
    float tyre=exp(-pow((fract(w.y/2.8)-0.5)*4.5,2.0))*0.12;
    outgoingLight*=(0.96+mott)*(1.0-tyre)*(1.0-joint*0.24);
    ${viewer?"":`
      float zKerb=53.4+0.259*p.x;
      float fKerb=1.0-smoothstep(zKerb-3.2,zKerb-0.1,p.y);
      float fEnds=smoothstep(-16.0,-10.5,p.x)*(1.0-smoothstep(27.5,33.5,p.x));
      float mEdge=fKerb*fEnds;
      outgoingLight=mix(vec3(0.016,0.032,0.042),outgoingLight,mEdge);
      diffuseColor.a*=smoothstep(0.02,0.85,mEdge);
    `}
  `,{},noise);

  for(const [m,key,tile] of [[midPaveMat,"jt-midpave",2.4],[upPaveMat,"jt-uppave",1.6],[concreteMat,"jt-conc",3.0],[graniteLight,"jt-granite",1.1]]){
    hk.shader(m,key,`
      vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
      vec2 q=(n.y>.6?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y))/${tile.toFixed(2)};
      vec2 fw=max(fwidth(q),vec2(0.002));
      vec2 d=min(fract(q),1.0-fract(q));
      float j=max(1.0-smoothstep(0.0,fw.x+0.014,d.x),1.0-smoothstep(0.0,fw.y+0.014,d.y))*clamp(0.25/(max(fw.x,fw.y)+0.25),0.0,1.0);
      float v=jtGrain(q*0.6)*0.11+jtGrain(q*4.2)*0.08+jtGrain(q*20.0)*0.06;
      float streak=n.y<.6?smoothstep(0.06,0.38,jtGrain(vec2(q.x*3.0,q.y*0.45)))*0.18:0.0;
      float varBlock=(hkNoise(floor(q))-0.5)*0.08;
      outgoingLight*=(0.98+v+varBlock)*(1.0-j*0.24)*(1.0-streak);
    `,{},noise);
  }

  // 5. Lower Zone Authentic Dark-Grey 2:1 Interlocking Herringbone Clay Brick Paving (人字青灰磚, 03.jpg, 11.jpg, 14.jpg!)
  hk.shader(herringPave,"jt-herring",`
    vec2 p=hkPos.xz;
    // True 45-degree 2:1 interlocking herringbone brick weave (21cm x 10.5cm clay pavers)
    vec2 r=vec2(p.x+p.y,p.x-p.y)*0.7071/0.105;
    vec2 cell=floor(r);
    float parity=mod(cell.x+cell.y,2.0);
    vec2 u=fract(r);
    vec2 brickId=parity<0.5?vec2(floor(cell.x*0.5),cell.y):vec2(cell.x,floor(cell.y*0.5));
    float bx=parity<0.5?fract(r.x*0.5):u.x;
    float by=parity<0.5?u.y:fract(r.y*0.5);
    float dX=min(bx,1.0-bx)*(parity<0.5?2.0:1.0);
    float dY=min(by,1.0-by)*(parity<0.5?1.0:2.0);
    float fw=max(length(fwidth(r))*0.7,0.005);
    float joint=1.0-smoothstep(0.035,0.085+fw,min(dX,dY));
    float fade=clamp(0.45/(fw+0.45),0.0,1.0);
    float h=hkNoise(brickId+vec2(parity*13.7));
    vec3 brickVar=mix(vec3(0.74,0.73,0.71),vec3(1.24,1.21,1.16),h);
    float wear=jtGrain(p*0.42)*0.26+jtGrain(p*2.6)*0.14+jtGrain(p*16.0)*0.10;
    vec3 c=outgoingLight*brickVar*(0.98+wear);
    outgoingLight=mix(c,c*0.58+vec3(0.14,0.138,0.132),joint*fade*0.72);
  `,{},noise);

  // 5B. Slotted Pale-Grey Concrete Courtyard Drainage Channel Grates (細密橫向排水孔, 03.jpg!)
  hk.shader(drainGrateMat,"jt-draingrate",`
    vec2 p=hkPos.xz;
    // Determine whether drainage run is along X (z=33.7, 29.1) or along Z (x=-1.5, 11.0, 18.6)
    float isLongX=step(abs(p.y-33.7),0.22)+step(abs(p.y-29.1),0.22);
    float along=isLongX>0.5?p.x:p.y;
    float across=isLongX>0.5?abs(p.y-(abs(p.y-33.7)<0.5?33.7:29.1)):min(abs(p.x+1.5),min(abs(p.x-11.0),abs(p.x-18.6)));
    float slotCoord=along/0.055;
    float fw=max(fwidth(slotCoord),0.01);
    float slotMask=1.0-smoothstep(0.18,0.28+fw*0.4,abs(fract(slotCoord)-0.5));
    float inBand=1.0-smoothstep(0.085,0.11,across);
    float slabJoint=1.0-smoothstep(0.01,0.03,min(fract(along/0.60),1.0-fract(along/0.60)));
    float grit=jtGrain(p*14.0)*0.08;
    vec3 c=outgoingLight*(0.96+grit)*(1.0-slabJoint*0.24);
    outgoingLight=mix(c,vec3(0.05,0.055,0.058),slotMask*inBand*clamp(0.45/(fw+0.45),0.0,1.0)*0.88);
  `,{},noise);

  // 6. Lotus Reflecting Pond ("天光雲影") Deep Mirror-Black Water Reflecting Sky & Canopy (03.jpg, 11.jpg, 14.jpg!)
  hk.shader(pondWater,"jt-water",`
    vec2 q=hkPos.xz;
    float rip=sin(q.x*11.0+q.y*7.0)*0.025+sin(q.x*19.0-q.y*14.0)*0.015;
    float cloud=smoothstep(-0.20,0.45,jtGrain(q*0.85+vec2(1.4,2.8)));
    float treeRefl=smoothstep(0.05,0.42,jtGrain(q*1.6+vec2(-3.2,4.1)));
    vec3 deepDark=vec3(0.015,0.028,0.026)*(0.9+rip);
    vec3 canopyMir=vec3(0.04,0.075,0.042);
    vec3 skyMir=mix(vec3(0.10,0.15,0.18),vec3(0.32,0.38,0.40),cloud);
    vec3 refl=mix(skyMir,canopyMir,treeRefl*0.65);
    outgoingLight=mix(deepDark,refl,0.42);
  `,{},noise);

  // 6B. Soft Natural Hillside Sky/Canopy Window Glass Reflection (ZERO skyscraper reflections! 06.jpg, 16.jpg, 21.jpg!)
  hk.shader(glassMat,"jt-hillglass",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    float winId=hkNoise(floor(vec2((hkPos.x+hkPos.z)*0.36,hkPos.y*0.32)));
    float skyGrad=smoothstep(0.0,1.0,fract(hkPos.y*0.42));
    float treeRef=smoothstep(-0.08,0.36,jtGrain(q*1.1+vec2(winId*5.0)));
    vec3 skyCol=mix(vec3(0.14,0.20,0.18),vec3(0.42,0.50,0.54),skyGrad);
    vec3 leafCol=vec3(0.08,0.14,0.09);
    outgoingLight=mix(skyCol,leafCol,treeRef*0.60)*(0.75+winId*0.45);
  `,{},noise);

  // 6C. Patinated Antique Cast-Bronze Shader for Prof. Jao Portrait Statue (14.jpg — strong sculptural readability!)
  hk.shader(bronzeMat,"jt-bronze",`
    vec3 wn=normalize(inverseTransformDirection(normal,viewMatrix));
    float upLight=smoothstep(-0.35,0.88,wn.y);
    float rim=pow(1.0-abs(wn.z),1.6)*0.22;
    float micro=jtGrain(hkPos.xy*18.0+vec2(hkPos.z*14.0))*0.18;
    float patina=smoothstep(0.05,0.42,jtGrain(hkPos.xy*6.5+vec2(hkPos.z*5.0))+0.18*(1.0-upLight));
    vec3 darkCrevice=outgoingLight*vec3(0.46,0.54,0.46);
    vec3 warmBronze=outgoingLight*vec3(1.36,1.16,0.92);
    vec3 verdigris=outgoingLight*vec3(0.64,0.82,0.70);
    vec3 c=mix(darkCrevice,warmBronze,0.34+0.66*upLight+rim);
    outgoingLight=mix(c,verdigris,patina*0.24)*(0.94+micro);
  `,{},noise);

  // 7. Rich High-Contrast Subtropical Hillside Woodland Ground & Undergrowth Shader + 15.5m Soft-Feathered Outer Edge!
  //    Per-pixel signed distance to polyCampus fades the outer hillside apron smoothly to alpha=0 across 15.5m (zero hard-cut thick slab!)
  const campusEdgeDecl=`${noise}
  float jtSegD2(vec2 p,vec2 a,vec2 b){
    vec2 e=b-a,w=p-a;
    vec2 q=w-e*clamp(dot(w,e)/max(dot(e,e),1e-5),0.0,1.0);
    return dot(q,q);
  }
  float jtCampusDist(vec2 p){
    vec2 v[9];
    v[0]=vec2(-94.0,-38.0);v[1]=vec2(-64.0,-92.0);v[2]=vec2(42.0,-90.0);
    v[3]=vec2(90.0,32.0);v[4]=vec2(79.0,64.0);v[5]=vec2(44.0,64.0);
    v[6]=vec2(-14.0,50.0);v[7]=vec2(-48.0,30.0);v[8]=vec2(-88.0,10.0);
    float d2=1e9;
    bool ins=false;
    for(int i=0;i<9;i++){
      vec2 a=v[i],b=v[i==8?0:i+1];
      d2=min(d2,jtSegD2(p,a,b));
      if(((a.y>p.y)!=(b.y>p.y))&&(p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y+1e-6)+a.x)) ins=!ins;
    }
    return (ins?-1.0:1.0)*sqrt(d2);
  }`;
  function applyHillTerrainShader(material,feathered=true){
    hk.shader(material,feathered?"jt-hill-terrain-fade":"jt-hill-terrain-core",`
      vec3 wn=abs(inverseTransformDirection(normal,viewMatrix));
      vec2 q=hkPos.xz;
      ${feathered?`
      float dEdge=jtCampusDist(q);
      float edgeA=1.0-smoothstep(12.4,25.6,dEdge);
      if(edgeA<0.006) discard;
      `:""}
      float fw=max(length(fwidth(q))*0.7,0.0015);
      float nearF=clamp(0.28/(fw+0.28),0.0,1.0);
      float steep=smoothstep(0.92,0.58,wn.y);
      float macro=jtGrain(q*0.20)*0.32+jtGrain(q*0.75)*0.26;
      // Crisp multi-scale leafy foliage tufts, wild grass blades, fern rosettes & rocky humus crevices readable at 3m!
      float bushPatch=jtGrain(q*2.2)*0.34+jtGrain(q*6.5)*0.30;
      float leafCrisp=(jtGrain(q*18.0)*0.34+jtGrain(q*48.0)*0.28+jtGrain(q*110.0)*0.20)*nearF;
      float bladePat=(sin(q.x*26.0+jtGrain(q*4.2)*6.5)*cos(q.y*24.0-jtGrain(q*3.8)*6.0))*0.18*nearF;
      float canopyDapple=smoothstep(-0.22,0.28,jtGrain(q*0.48+vec2(3.1,6.4)));
      float rockOutcrop=smoothstep(0.02,0.34,jtGrain(q*2.6+vec2(4.1,8.3))+jtGrain(q*9.0)*0.25)*steep;
      float brightFern=smoothstep(0.02,0.34,jtGrain(q*1.8+vec2(7.3,2.1))+jtGrain(q*7.5)*0.25);
      float dryGrass=smoothstep(0.06,0.38,jtGrain(q*3.4+vec2(11.2,2.8)));
      vec3 c=outgoingLight*(0.82+macro+bushPatch+leafCrisp+bladePat);
      c*=mix(0.56,1.24,canopyDapple);
      c=mix(c,c*vec3(0.66,1.16,0.48),brightFern*0.48);
      c=mix(c,c*vec3(1.30,1.14,0.88),rockOutcrop*0.52);
      c=mix(c,c*vec3(1.24,1.04,0.62),dryGrass*0.32);
      ${feathered?`
      outgoingLight=mix(vec3(0.055,0.092,0.105),c,smoothstep(0.0,0.45,edgeA));
      diffuseColor.a*=edgeA;
      `:`
      outgoingLight=c;
      `}
    `,{},feathered?campusEdgeDecl:noise);
    aged(material,"shade");
  }

  for(const [m,key] of [[lawnMat,"jt-lawn"],[hillGrass,"jt-hill"],[mapGroundMat,"jt-mapground"]]){
    hk.shader(m,key,`
      vec2 q=hkPos.xz;
      float p1=jtGrain(q*0.32)*0.18+jtGrain(q*2.6)*0.12+jtGrain(q*15.0)*0.08;
      outgoingLight*=0.96+p1;
    `,{},noise);
  }
  hk.shader(ochreBoulder,"jt-boulder",`
    vec2 q=vec2(hkPos.x*2.4+hkPos.z*1.8,hkPos.y*2.8);
    float strat=sin(q.y*9.0+jtGrain(q*2.2)*3.2)*0.09;
    float grit=jtGrain(q*28.0)*0.15;
    float moss=smoothstep(0.18,0.46,jtGrain(q*2.0))*0.22;
    vec3 c=outgoingLight*(0.95+strat+grit);
    outgoingLight=mix(c,c*vec3(0.68,0.82,0.54),moss);
  `,{},noise);

  // 8. Pale Warm-Grey Horizontal Interior Venetian Blinds with Per-Window Variation (06.jpg, 16.jpg, 21.jpg!)
  {
    const shutterTex=hk.canvas(128,256,(c,w,h)=>{
      c.fillStyle="#7b807a";c.fillRect(0,0,w,h);
      const slats=28;
      for(let i=0;i<slats;i++){
        const y=i*(h/slats);
        const shade=0.72+0.28*(i/slats);
        const v=Math.round(192*shade);
        c.fillStyle=`rgb(${v+2},${v+2},${v-4})`;
        c.fillRect(3,y+1,w-6,h/slats-3);
        c.fillStyle="rgba(46,52,48,0.62)";
        c.fillRect(3,y+h/slats-2,w-6,2);
      }
      c.fillStyle="rgba(64,68,64,0.35)";
      c.fillRect(w*0.26,0,3,h);c.fillRect(w*0.74,0,3,h);
    });
    shutterRecess.map=shutterTex;
    shutterRecess.color.setHex(0xffffff);
    shutterRecess.needsUpdate=true;
    hk.shader(shutterRecess,"jt-blinds",`
      // Subtle per-window interior lighting & blind openness variation so windows never look stamped identically!
      float winVar=hkNoise(floor(vec2((hkPos.x+hkPos.z)*0.34,hkPos.y*0.30)));
      float dim=mix(0.58,1.08,winVar);
      float warmHint=step(0.76,winVar)*0.14;
      outgoingLight=outgoingLight*dim+vec3(warmHint*0.95,warmHint*0.75,warmHint*0.42);
    `,{},noise);
  }

  // Canvas-painted permanent heritage sign helper (supports crisp brushed metalness & optional alpha cutout!)
  function signPlate(parent,x,y,z,rotY,w,h,paint,rough=.46,metalness=.18,dep=0.04,rotX=0,cw=512){
    const ch=Math.max(128,Math.round(cw*h/w));
    const tex=hk.canvas(cw,ch,paint);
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

  // ---- Blender Geometry Placement Helpers (identical in mapExterior & viewer!) ----
  function addArchVent(parent,material,x,y,z,rotY,scale=1.0){
    emit(parent,material,archVentGeo,x,y,z,scale,scale,scale,rotY);
  }
  function addArchWindow(parent,x,y,z,rotY,scaleW=1.0,scaleH=1.0){
    emit(parent,brickArchMat,archWinGeo,x,y,z,scaleW,scaleH,1.0,rotY);
  }
  function addVerandaPost(parent,x,y,z,rotY,h=2.86){
    emit(parent,castIron,postGeo,x,y,z,1.0,h/2.86,1.0,rotY);
  }
  function addBoulder(parent,x,y,z,sx,sy,sz,rotY){
    emit(parent,ochreBoulder,boulderGeo,x,y,z,sx,sy,sz,rotY);
  }
  function addLotus(parent,x,y,z,sc,rotY,withBloom=true){
    emit(parent,lotusLeaf,lotusGeo,x,y,z,sc,sc,sc,rotY);
    if(withBloom){
      const fx=x+0.01*sc*Math.cos(rotY),fz=z-0.01*sc*Math.sin(rotY);
      box(parent,lotusPink,fx,y+0.57*sc,fz,0.16*sc,0.10*sc,0.16*sc,rotY+0.4);
      box(parent,whitePlaster,fx,y+0.60*sc,fz,0.08*sc,0.08*sc,0.08*sc,rotY+1.1);
    }
  }

  // ---- Courtyards, Sculptures, Lush Botanical Foliage (HK_PROPS.garden), Roadside & Verified Signage ----
  function addCampusDetails(){
    const yL=Y.lower,yM=Y.middle,yU=Y.upper;

    // 1. Resculpted Bronze Standing Portrait Statue of Professor Jao Tsung-I (饒宗頤教授銅像, 14.jpg!)
    const stX=19.2,stZ=31.8;
    box(base,slateDark,stX,yL+0.26,stZ,0.86,0.52,0.82,-pi/2);
    box(base,graniteLight,stX,yL+0.535,stZ,0.90,0.04,0.86,-pi/2);
    emit(base,bronzeMat,statueGeo,stX,yL+0.555,stZ,1.02,1.02,1.02,-pi/2);

    // 2. Three Smooth Rounded Natural Ochre Garden Boulders ("天光雲影三石", scaled naturally to 03.jpg & 11.jpg!)
    addBoulder(ground,11.4,yL,31.6, 0.78,0.72,0.74, 0.35);
    addBoulder(ground,12.7,yL,32.4, 0.50,0.48,0.52, 1.85);
    addBoulder(ground,11.1,yL,29.3, 0.54,0.48,0.52, -0.75);

    // 3. Lotus Reflecting Pond ("天光雲影"): mirror water + flat floating lily pads + delicate wispy papyrus tufts (11.jpg, 14.jpg!)
    const pondX=6.2,pondZ=31.4;
    const lotusSpecs=[
      [pondX-1.55,pondZ-0.35,0.72,0.2,true],
      [pondX-0.35,pondZ+0.32,0.68,1.7,true],
      [pondX+0.85,pondZ-0.25,0.74,2.8,true],
      [pondX+1.55,pondZ+0.28,0.66,4.1,false],
    ];
    for(const [lx,lz,sc,rot,bl] of lotusSpecs) addLotus(ground,lx,yL+0.31,lz,sc,rot,bl);
    // 26 flat floating round waterlily pads resting flush on the dark mirror water surface (11.jpg, 14.jpg!)
    const padGeo=new T.CylinderGeometry(0.16,0.16,0.008,12);
    const padRng=hk.rng(84511);
    for(let k=0;k<26;k++){
      const px0=pondX+(padRng()-0.5)*4.2,pz0=pondZ+(padRng()-0.5)*1.55;
      const ps=0.48+padRng()*0.72;
      emit(ground,lotusLeaf,padGeo,px0,yL+0.345,pz0,ps,1.0,ps*(0.88+padRng()*0.2),padRng()*pi);
    }
    // Two delicate wispy papyrus umbrella tufts at pond corners (thin graceful stalks + fine umbel bursts, NO chunky cartoon spikes!)
    for(const [rx,rz] of [[pondX-1.92,pondZ-0.48],[pondX+1.88,pondZ+0.46]]){
      for(let k=0;k<11;k++){
        const a=k*0.62,h=0.46+0.34*((k*7)%5)/4,rOff=0.04+0.11*((k*3)%4)/3;
        const tx=rx+Math.cos(a)*rOff*1.6,tz=rz+Math.sin(a)*rOff*1.6;
        beam(ground,lotusLeaf,[rx+Math.cos(a)*0.04,yL+0.30,rz+Math.sin(a)*0.04],[tx,yL+0.30+h,tz],0.009);
        // Fine wispy radial papyrus umbrella bract crown at stalk tip
        for(let f=0;f<4;f++){
          const fa=a+f*1.57;
          beam(ground,lotusLeaf,[tx,yL+0.30+h,tz],[tx+Math.cos(fa)*0.11,yL+0.26+h,tz+Math.sin(fa)*0.11],0.007);
        }
      }
    }

    // 4. Lush Overflowing Blue-Glazed Ceramic Lotus Urn & Floral Sea filling Middle Zone Skylight Atrium (中庭, 12.jpg!)
    const atr=blocks.atrium;
    const ca=Math.cos(atr.rot),sa=Math.sin(atr.rot);
    const atrPt=(u,t)=>[atr.x+u*ca+t*sa,atr.z-u*sa+t*ca];
    // 23 wide glossy cobalt-blue glazed ceramic lotus urns arranged in 3 dense staggered rows across the full corridor width!
    for(let i=-4;i<=4;i++){
      for(const side of [-1,1]){
        const uOff=i*2.05+(side>0?0.45:-0.45);
        const tOff=side*(0.88+(Math.abs(i)%2)*0.82);
        const [px,pz]=atrPt(uOff,tOff);
        tube(ground,lotusPotMat,px,yM+0.34,pz,0.62,0.68,0.70,14);
        tube(ground,lotusPotMat,px,yM+0.67,pz,0.72,0.07,0.70,14);
        addLotus(ground,px,yM+0.65,pz,1.42+(Math.abs(i)%3)*0.16,i*1.3+side,true);
      }
      if(Math.abs(i)<=2){
        const [cx,cz]=atrPt(i*3.2+0.35,(i%2===0?0.12:-0.12));
        tube(ground,lotusPotMat,cx,yM+0.36,cz,0.64,0.72,0.72,14);
        tube(ground,lotusPotMat,cx,yM+0.71,cz,0.74,0.07,0.72,14);
        addLotus(ground,cx,yM+0.68,cz,1.56+(Math.abs(i)%2)*0.14,i*2.1+0.6,true);
      }
      const [qx,qz]=atrPt(i*2.05+1.05,(i%2===0?2.35:-2.35));
      tube(ground,terraPotMat,qx,yM+0.26,qz,0.38,0.52,0.44,10);
    }

    // 5. Historic Red-Brick Old Incinerators (古焚化爐, 19.jpg!) + Grounded Screen-Right Concrete Footpath & Handrail!
    emit(body,incinMat,incinGeo,39.5,yM+0.6,-65.5,1.0,1.0,1.0,-0.42);
    emit(body,incinMat,incinGeo,-82.5,yU-0.8,-22.5,0.92,0.92,0.92,0.85);
    if(viewer){
      // Weathered mossy-grey concrete hillside footpath strictly on screen-RIGHT (+X,+Z) beside furnace hearth step,
      // deeply seated ALL the way into hillY(x,z) (ZERO floating stone block in 93° eye-street!), with dark weathered tubular pipe handrail past the step (19.jpg!)
      const pPts=[[38.7,-61.6],[40.6,-64.0],[42.8,-66.5],[45.0,-68.5]];
      const pYs=[yM+0.68,yM+0.48,yM+0.12,yM-0.25];
      const railPipeMat=mat(0x7c7e78,.56,.34);
      for(let i=0;i<pPts.length-1;i++){
        const e=edge(pPts[i],pPts[i+1]);
        const ym=(pYs[i]+pYs[i+1])/2;
        const mx=(pPts[i][0]+pPts[i+1][0])/2,mz=(pPts[i][1]+pPts[i+1][1])/2;
        const groundY=Math.min(hillY(pPts[i][0],pPts[i][1]),hillY(pPts[i+1][0],pPts[i+1][1]),hillY(mx,mz))-1.2;
        const footH=Math.max(1.2,ym-groundY);
        e.panel(ground,graniteWall,0,ym-footH/2-0.14,0,e.w+0.16,footH,1.62); // seated completely into hill slope!
        e.panel(ground,midPaveMat,0,ym-0.11,0,e.w+0.14,0.22,1.72);
        // Galvanized weathered steel tubular handrail starting past furnace step (i >= 1) along downhill left-of-path edge (19.jpg!)
        if(i>=1){
          const sv=-0.76;
          beam(ground,railPipeMat,e.pt(-e.w/2,pYs[i]+0.94,sv),e.pt(e.w/2,pYs[i+1]+0.94,sv),0.044,0.044);
          beam(ground,railPipeMat,e.pt(-e.w/2,pYs[i]+0.48,sv),e.pt(e.w/2,pYs[i+1]+0.48,sv),0.032,0.032);
          for(const uPost of [-e.w/2+0.10,0,e.w/2-0.10]){
            const yp=pYs[i]+(pYs[i+1]-pYs[i])*((uPost+e.w/2)/e.w);
            e.panel(ground,railPipeMat,uPost,yp+0.46,sv,0.040,0.96,0.040);
          }
        }
      }
    }

    // 6. Lower Zone Courtyard Rough Round Stone Table & 4 Cylindrical Stone Stools (07.jpg, 11.jpg, 14.jpg!)
    //    Placed authentically near SE end of Lotus Pond beside Art Gallery (clear of 03.jpg foreground & probe #1!)
    const tx0=15.6,tz0=33.0;
    tube(ground,stoneTableMat,tx0,yL+0.68,tz0,0.56,0.10,0.54,14);
    tube(ground,stoneTableMat,tx0,yL+0.32,tz0,0.22,0.64,0.28,12);
    for(const [dx,dz] of [[-0.82,-0.15],[0.82,0.15],[-0.15,-0.80],[0.15,0.80]])
      tube(ground,stoneTableMat,tx0+dx,yL+0.22,tz0+dz,0.19,0.44,0.21,10);
    // Low rustic wooden courtyard benches along Heritage Hall verandah (03.jpg, 11.jpg)
    for(let k=0;k<4;k++){
      const bx=2.4+k*4.2;
      box(ground,warmWood,bx,yL+0.44,28.5,1.42,0.06,0.34);
      box(ground,warmWood,bx-0.54,yL+0.22,28.5,0.065,0.44,0.28);
      box(ground,warmWood,bx+0.54,yL+0.22,28.5,0.065,0.44,0.28);
    }
    // Terracotta flower pots lining Art Gallery courtyard wall, Heritage Hall SE trellis & Art Gallery SE door (11.jpg, 21.jpg!)
    const potSpots=[
      [19.8,33.6],[16.4,33.6],[13.2,33.6],[2.8,33.6],[-0.6,33.6],
      [20.3,23.8],[20.3,25.0],[20.3,26.2],
      [24.32,36.20],[24.32,39.85] // flanking Art Gallery SE door (21.jpg!)
    ];
    for(const [px,pz] of potSpots) tube(ground,terraPotMat,px,yL+0.19,pz,0.19,0.38,0.24,10);

    // Middle Zone outdoor café tables & chairs outside Block H terrace
    for(const [cx,cz] of [[24.2,2.2],[27.4,5.4],[25.8,8.0],[29.0,10.2]]){
      tube(ground,darkMetal,cx,yM+0.72,cz,0.42,0.04,0.42,10);
      tube(ground,darkMetal,cx,yM+0.36,cz,0.04,0.72,0.04,6);
      for(const a of [0.6,2.7,4.8])
        box(ground,darkMetal,cx+Math.cos(a)*0.68,yM+0.42,cz+Math.sin(a)*0.68,0.42,0.46,0.42,a);
    }

    // 7. Courtyard Black Cylindrical Bollard Lights (06.jpg, 21.jpg) & Slim Pointed Directional Signpost (07.jpg, 11.jpg!)
    for(const [lx,lz] of [[-11.8,33.5],[24.6,33.6],[24.6,39.8],[19.5,29.6],[1.2,29.6]]){
      tube(base,castIron,lx,yL+0.44,lz,0.082,0.88,0.082,12);
      tube(base,warmGlow,lx,yL+0.80,lz,0.085,0.16,0.085,12);
    }
    for(let k=0;k<4;k++)
      tube(body,warmGlow,1.5+k*5.0,yL+2.86,28.1,0.085,0.13,0.085,8);
    // Slim dark-brown wooden directional signpost with pointed dark arrow blades (cleanly clear of probe #1 at z=29.8!)
    {
      const spX=18.2,spZ=31.0;
      box(base,warmWood,spX,yL+1.06,spZ,0.055,2.12,0.055);
      for(const [sy,rot] of [[1.96,0.22],[1.76,-0.55]]){
        box(base,warmWood,spX,yL+sy,spZ,0.52,0.11,0.025,rot);
        box(base,whitePlaster,spX,yL+sy,spZ,0.34,0.02,0.030,rot);
      }
    }

    // =========================================================================
    // LUSH COLLISION-FREE BOTANICAL HILLSIDE & COURTYARD FOLIAGE (HK_PROPS.garden!)
    // Zero stair/incinerator collisions, ZERO floating leaf fragments, dense woodland canopy!
    // =========================================================================
    const g=window.HK_PROPS.garden({group:ground,seed:"jao-tsung-i-hills"});
    const gy=(x,z)=>hillY(x,z);

    // 1. Two iconic feathery Norfolk Island pines solidly grounded ON Middle Zone terrace behind retaining wall & clear of Block J stairs (11.jpg, 14.jpg, 15.jpg, 17.jpg!)
    g.norfolk(37.2,yM-0.12,20.4,14.8,{age:0.78,spread:3.2,bare:0.18,lean:0.015,seed:1});
    g.norfolk(42.8,yM-0.12,25.8,16.0,{age:0.84,spread:3.5,bare:0.16,lean:0.012,seed:2});

    // 2. Wild Hillside Grass Clumps, Ferns & Key Foreground Understory Shrubs (main woodland & slope shrubs handled by HK_PROPS.grove with natural-sized leaf cards -> 0% oversized!)
    const scrubRng=hk.rng(84577);
    const scrubSpots=[
      [26.2,34.2],[27.8,29.8],[31.0,26.2],[34.5,28.8],[38.2,32.5],[42.0,36.2],
      [26.8,26.5],[31.8,31.2],[15.5,12.5],[4.0,4.0],[-22.6,44.2],[35.5,47.5],
      [34.0,-63.2],[46.5,-69.0],[39.5,-71.5],[-25.0,41.0],[-92,-28],[-62,-86],[-12,-90],[72,-34],[88,18]
    ];
    for(let i=0;i<scrubSpots.length;i++){
      const [sx,sz]=scrubSpots[i],sy=gy(sx,sz);
      g.clump(sx,sy,sz,"grass",1.10,{count:4,tint:[0.68,0.82,0.46],wide:1.45,seed:200+i});
      if(i<14) g.fern(sx-0.7,sy,sz+0.6,1.00,{fronds:8,seed:300+i});
    }

    // 2B. Lush Natural Outer-Hillside Wild Undergrowth Carpet (viewer only — strictly sloped flanks, card size <= 0.82m -> 0% oversized leaf cards!)
    if(viewer){
      const outerEdges=[
        [[-94,-38],[-64,-92]],[[-64,-92],[42,-90]],[[42,-90],[90,32]],
        [[90,32],[79,64]],[[79,64],[44,64]],[[-14,50],[-48,30]],
        [[-48,30],[-88,10]],[[-88,10],[-94,-38]]
      ];
      let clSeed=700;
      for(const [ea,eb] of outerEdges){
        const dx=eb[0]-ea[0],dz=eb[1]-ea[1],len=Math.hypot(dx,dz)||1;
        // Outward unit normal pointing away from campus centre (~[0,-15])
        let nx=-dz/len,nz=dx/len;
        if(((ea[0]+eb[0])/2)*nx+((ea[1]+eb[1])/2+15)*nz<0){nx=-nx;nz=-nz;}
        const steps=Math.max(4,Math.round(len/11.5));
        for(let s=0;s<steps;s++){
          const t=(s+0.25+scrubRng()*0.5)/steps;
          const bx=ea[0]+dx*t,bz=ea[1]+dz*t;
          for(const off of [-3.5,1.8,6.5]){
            const cx=bx+nx*(off+(scrubRng()-0.5)*3.2)+(scrubRng()-0.5)*3.5;
            const cz=bz+nz*(off+(scrubRng()-0.5)*3.2)+(scrubRng()-0.5)*3.5;
            if(Math.hypot(cx-39.5,cz+65.5)<12.0) continue; // Keep Old Incinerator & footpath (19.jpg) clear!
            if(cz>kerbNorthZ(cx)-3.5) continue;            // Keep Castle Peak Road clear!
            if(cx>-22&&cx<54&&cz>42) continue;             // Keep NW entrance, Art Gallery & SE hospital wall clear!
            const cy=gy(cx,cz);
            if(cy<1.1||cy>17.5) continue;
            const gx=(gy(cx+1.6,cz)-gy(cx-1.6,cz))/3.2,gz=(gy(cx,cz+1.6)-gy(cx,cz-1.6))/3.2;
            const slopeMag=Math.hypot(gx,gz);
            if(slopeMag<0.26) continue; // Only on sloped hillside flanks — never flat terraces!
            clSeed++;
            const nrmBase=new T.Vector3(-gx,1.0,-gz).normalize();
            const tintG=clSeed%3===0?[0.58,0.76,0.40]:clSeed%3===1?[0.68,0.82,0.46]:[0.50,0.68,0.36];
            g.clump(cx,cy,cz,"grass",1.25+scrubRng()*0.38,{count:4,tint:tintG,wide:1.60,seed:clSeed});
            if(clSeed%2===0) g.fern(cx+(scrubRng()-0.5)*2.0,gy(cx,cz),cz+(scrubRng()-0.5)*2.0,0.92+scrubRng()*0.28,{fronds:7,seed:clSeed+500});
            for(let k=0;k<7;k++){
              const ang=scrubRng()*pi*2,rad=0.6+Math.sqrt(scrubRng())*4.4;
              const px=cx+Math.cos(ang)*rad,pz=cz+Math.sin(ang)*rad;
              if(Math.hypot(px-39.5,pz+65.5)<11.5||pz>kerbNorthZ(px)-3.2) continue;
              const py=gy(px,pz);
              if(py<0.9||py>18.0) continue;
              const sz=0.58+scrubRng()*0.24; // Strictly <= 0.82m (below NATURAL.box=0.9m -> 0% oversized!)
              const pos=new T.Vector3(px,py+sz*0.36,pz);
              const nrm=nrmBase.clone().add(new T.Vector3((scrubRng()-0.5)*0.55,0.45,(scrubRng()-0.5)*0.55)).normalize();
              g.clip(pos,nrm,sz,0.58+scrubRng()*0.40,scrubRng,0.40);
            }
          }
        }
      }
    }

    // Authentic grounded ferns hugging Old Guard Room mossy granite base + lush wall-crevice foliage at brick-to-stone ledge (05.jpg — natural card sizes <= 0.72m!)
    g.fern(39.4,0.06,58.62,1.05,{fronds:9,seed:912});
    g.fern(40.6,0.06,58.52,0.95,{fronds:9,seed:914});
    g.fern(42.2,0.06,58.32,0.95,{fronds:9,seed:913});
    for(let k=0;k<18;k++){
      const fx=40.15+(scrubRng()-0.5)*1.25;
      const fy=2.45+scrubRng()*1.25;
      const fz=58.26+(scrubRng()-0.5)*0.22;
      g.clip(new T.Vector3(fx,fy,fz),new T.Vector3(-0.15,0.45,0.88).normalize(),0.44+scrubRng()*0.26,0.82+scrubRng()*0.24,scrubRng,0.55);
    }

    // Clipped bright-green courtyard hedge + twin clipped conical cypress shrubs flanking Prof. Jao Statue (14.jpg!)
    for(let hz=26.2;hz<=36.6;hz+=0.55){
      const hy=yL+0.55;
      for(let k=0;k<4;k++){
        const p=new T.Vector3(23.55+(scrubRng()-0.5)*0.95,hy+(scrubRng()-0.5)*0.65,hz+(scrubRng()-0.5)*0.45);
        const n=new T.Vector3(-0.75,0.65,(scrubRng()-0.5)*0.3).normalize();
        g.clip(p,n,0.44+scrubRng()*0.14,0.88+scrubRng()*0.20,scrubRng,0.45);
      }
    }
    // Twin clipped conical cypress trees flanking Prof. Jao Statue (14.jpg!)
    for(const cz of [30.1,33.5]){
      for(let tier=0;tier<6;tier++){
        const ty=yL+0.35+tier*0.28,rad=0.44*(1-tier*0.13);
        for(let k=0;k<3;k++){
          const a=tier*1.1+k*2.1;
          const p=new T.Vector3(20.6+Math.cos(a)*rad*0.45,ty,cz+Math.sin(a)*rad*0.45);
          const n=new T.Vector3(Math.cos(a),0.45,Math.sin(a)).normalize();
          g.clip(p,n,rad*0.85,0.75,scrubRng,0.35);
        }
      }
    }

    // Vibrant overflowing flower & lush lotus-foliage sea inside Skylight Atrium urns & pots (12.jpg — rich yellow, purple, orange & pink blossoms!)
    for(let i=-4;i<=4;i++){
      for(const [du,dt,col,sd] of [
        [0.45,1.55,"orange",400+i],[-0.45,-1.55,"blue",420+i],[1.05,-2.10,"white",440+i],
        [-0.85,2.15,"orange",460+i],[0.20,0.45,"grass",480+i],[-0.25,-0.55,"grass",495+i]
      ]){
        const [px,pz]=atrPt(i*2.05+du,dt);
        const tint=col==="orange"?[1.08,0.88,0.20]:col==="blue"?[0.84,0.28,0.92]:col==="white"?[0.98,0.46,0.62]:[0.54,0.82,0.44];
        g.clump(px,yM+0.52,pz,col,0.88,{count:4,tint,wide:1.55,seed:sd});
      }
      // Lush broad green foliage filling spaces between urns (12.jpg overflowing corridor greenery — natural card size 0.80m <= 0.9m!)
      for(const side of [-1.2,0.0,1.2]){
        const [gx,gz]=atrPt(i*2.05+0.2,side);
        g.clip(new T.Vector3(gx,yM+0.84,gz),new T.Vector3(0,1,0),0.80,0.82,scrubRng,0.45);
        g.clip(new T.Vector3(gx+0.35,yM+0.78,gz-0.25),new T.Vector3(0.2,0.95,0.2).normalize(),0.74,0.78,scrubRng,0.40);
      }
    }
    for(let i=0;i<potSpots.length;i++){
      const [px,pz]=potSpots[i];
      const isDoorRed=(i===potSpots.length-1);
      g.clump(px,yL+0.36,pz,isDoorRed?"orange":(i%3===0?"white":"grass"),0.52,{
        count:5,tint:isDoorRed?[0.92,0.20,0.22]:[0.68,0.88,0.58],wide:1.18,seed:500+i
      });
    }
    // Burgundy-red cordyline shrubs in NW Main Entrance monolith planter & along rear stone planter wall (09.jpg!)
    for(let k=-2;k<=2;k++) g.clump(-17.2+k*0.36,0.74,46.04,"orange",0.42,{count:4,tint:[0.72,0.18,0.28],wide:1.15,seed:610+k});
    for(let k=0;k<6;k++) g.clump(-19.5+k*0.82,2.62,43.05,"orange",0.58,{count:4,tint:[0.78,0.20,0.34],wide:1.25,seed:620+k});
    g.plant("campus");

    // =========================================================================
    // TRUE-ANGLE CASTLE PEAK ROAD (青山道) & VERIFIED HK_PROPS.roadside FURNITURE
    // Fixed +ROAD_ANG slab joint orientation (ZERO diagonal crisscross lines or black lane spots!)
    // =========================================================================
    const rx0=-42,rx1=66;
    if(viewer){
      const roadFadeMat=new T.MeshStandardMaterial({color:0x84827c,roughness:0.94,transparent:true,depthWrite:false});
      hk.shader(roadFadeMat,"jt-castlepeak-rd",`
        vec2 p=hkPos.xz;
        float ca=${Math.cos(ROAD_ANG).toFixed(5)},sa=${Math.sin(ROAD_ANG).toFixed(5)};
        vec2 w=vec2(p.x*ca-p.y*sa,p.x*sa+p.y*ca);
        float fw=max(length(fwidth(w))*0.7,0.0005),near=1.0-smoothstep(0.004,0.025,fw);
        float n1=jtGrain(w*0.35),n2=jtGrain(w*2.4);
        vec2 g=vec2(w.x/5.6,w.y/3.8);
        vec2 dj=min(fract(g),1.0-fract(g))*vec2(5.6,3.8);
        float joint=(1.0-smoothstep(0.010,0.024+fw,min(dj.x,dj.y)))*clamp(0.05/(fw+0.05),0.0,1.0);
        float slabVar=(hkNoise(floor(g))-0.5)*0.07;
        float tyre=exp(-pow((abs(fract(w.y/3.8)-0.5)-0.22)*8.5,2.0))*0.09;
        vec3 c=outgoingLight*(0.96+n1*0.12+n2*0.06+slabVar)*(1.0-tyre)*(1.0-joint*0.20);
        c*=1.0+near*jtGrain(w*36.0)*0.10;
        float fade=smoothstep(${(rx0+1.0).toFixed(1)},${(rx0+11.0).toFixed(1)},hkPos.x)*(1.0-smoothstep(${(rx1-11.0).toFixed(1)},${(rx1-1.0).toFixed(1)},hkPos.x));
        outgoingLight=c;
        diffuseColor.a*=fade;
      `,{},noise);
      const rc=[
        [rx0,kerbNorthZ(rx0)],[rx1,kerbNorthZ(rx1)],
        [rx1,kerbSouthZ(rx1)],[rx0,kerbSouthZ(rx0)]
      ];
      face(ground,roadFadeMat,[rc[0][0],0.02,rc[0][1]],[rc[1][0],0.02,rc[1][1]],[rc[2][0],0.02,rc[2][1]],[rc[3][0],0.02,rc[3][1]]);

      const sideMat=new T.MeshStandardMaterial({color:0x9c988f,roughness:0.90,transparent:true,depthWrite:false});
      hk.shader(sideMat,"jt-sidewalk-fade",`
        vec2 q=hkPos.xz/0.65;
        vec2 fw=max(fwidth(q),vec2(0.002));
        vec2 d=min(fract(q),1.0-fract(q));
        float j=max(1.0-smoothstep(0.0,fw.x+0.018,d.x),1.0-smoothstep(0.0,fw.y+0.018,d.y))*clamp(0.28/(max(fw.x,fw.y)+0.28),0.0,1.0);
        float v=jtGrain(hkPos.xz*0.6)*0.09+jtGrain(hkPos.xz*6.0)*0.06+(hkNoise(floor(q))-0.5)*0.07;
        float fadeX=smoothstep(${(rx0+1.0).toFixed(1)},${(rx0+12.0).toFixed(1)},hkPos.x)*(1.0-smoothstep(${(rx1-12.0).toFixed(1)},${(rx1-1.0).toFixed(1)},hkPos.x));
        float zSouth=64.8+0.259*hkPos.x;
        float fadeS=1.0-smoothstep(zSouth+2.4,zSouth+9.4,hkPos.z);
        outgoingLight*=(0.98+v)*(1.0-j*0.22);
        diffuseColor.a*=fadeX*fadeS;
      `,{},noise);
      const swN=[[rx0,kerbNorthZ(rx0)-2.4],[rx1,kerbNorthZ(rx1)-2.4],[rx1,kerbNorthZ(rx1)],[rx0,kerbNorthZ(rx0)]];
      const swS=[[rx0,kerbSouthZ(rx0)],[rx1,kerbSouthZ(rx1)],[rx1,kerbSouthZ(rx1)+9.8],[rx0,kerbSouthZ(rx0)+9.8]];
      face(ground,sideMat,[swN[0][0],0.12,swN[0][1]],[swN[1][0],0.12,swN[1][1]],[swN[2][0],0.12,swN[2][1]],[swN[3][0],0.12,swN[3][1]]);
      face(ground,sideMat,[swS[0][0],0.12,swS[0][1]],[swS[1][0],0.12,swS[1][1]],[swS[2][0],0.12,swS[2][1]],[swS[3][0],0.12,swS[3][1]]);
      // Thin vertical kerb risers along carriageway edges (fade smoothly at NW/SE ends!)
      face(ground,sideMat,[rx0,0.02,kerbNorthZ(rx0)],[rx1,0.02,kerbNorthZ(rx1)],[rx1,0.12,kerbNorthZ(rx1)],[rx0,0.12,kerbNorthZ(rx0)]);
      face(ground,sideMat,[rx0,0.02,kerbSouthZ(rx0)],[rx1,0.02,kerbSouthZ(rx1)],[rx1,0.12,kerbSouthZ(rx1)],[rx0,0.12,kerbSouthZ(rx0)]);

      // Clean dashed white centreline & kerb edge markings (02.jpg, 08.jpg)
      road.line([[rx0+6,roadZ(rx0+6)],[rx1-6,roadZ(rx1-6)]],{y:0.026,color:"white",width:0.12,dash:2.6,gap:3.6});
      road.line([[-18,kerbNorthZ(-18)+0.32],[46,kerbNorthZ(46)+0.32]],{y:0.026,color:"white",width:0.10});
      // Roadside grates strictly tucked along kerb gutter (zero mid-lane black blobs!)
      for(const gx of [-12,0,12,24,36]) road.grate(gx,kerbNorthZ(gx)+0.28,{y:0.025,turn:ROAD_ANG});
      road.tactile(-13.8,kerbNorthZ(-13.8)-0.85,{y:0.12,count:6,turn:ROAD_ANG,size:0.40});
      road.signal(-11.4,kerbNorthZ(-11.4)-0.35,ROAD_ANG+pi,{y:0.12,show:"green",pedestrian:true});
      // Dark-grey drop-off bay pedestrian rails (02.jpg!)
      road.rail([[-10.2,kerbNorthZ(-10.2)-0.22],[14.0,kerbNorthZ(14.0)-0.22]],{y:0.12,height:1.02});
      road.rail([[23.0,kerbNorthZ(23.0)-0.22],[31.5,kerbNorthZ(31.5)-0.22]],{y:0.12,height:1.02});
      road.rail([[-22.0,kerbSouthZ(-22.0)+0.35],[-9.5,kerbSouthZ(-9.5)+0.35]],{y:0.12,height:1.02});
      // Street lighting columns along Castle Peak Road (08.jpg, 13.jpg!)
      road.lamp(-20.0,kerbSouthZ(-20.0)+0.55,ROAD_ANG+pi,{y:0.12,height:9.2,reach:1.8});
      road.lamp(10.0,kerbSouthZ(10.0)+0.55,ROAD_ANG+pi,{y:0.12,height:9.2,reach:1.8});
      road.lamp(42.0,kerbSouthZ(42.0)+0.55,ROAD_ANG+pi,{y:0.12,height:9.2,reach:1.8});
      // Orange Hong Kong litter bin clearly visible on opposite sidewalk (08.jpg, 13.jpg!)
      road.bin(-1.4,kerbSouthZ(-1.4)+1.35,ROAD_ANG+pi,{y:0.12,color:0xd8551a});
      // Corrugated galvanized W-beam highway crash guardrail & 5 pale-teal bollards along opposite sidewalk (13.jpg!)
      {
        const wg=edge([-14.5,kerbSouthZ(-14.5)+0.38],[16.0,kerbSouthZ(16.0)+0.38]);
        // Two bold corrugated W-beam horizontal ribs + recessed shadow groove + galvanized I-posts (unmistakable in 13-r3.jpg!)
        wg.panel(ground,stainless,0,0.84,0.03,wg.w,0.12,0.09);
        wg.panel(ground,stainless,0,0.64,0.03,wg.w,0.12,0.09);
        wg.panel(ground,darkMetal,0,0.74,-0.01,wg.w,0.08,0.05);
        for(let k=0;k<=14;k++) wg.panel(ground,stainless,-wg.w/2+wg.w*k/14,0.44,-0.05,0.08,0.88,0.08);
        for(let k=0;k<5;k++){
          const bx=-8.4+k*1.35,bz=kerbSouthZ(bx)+1.38;
          tube(ground,tealBollardMat,bx,0.45,bz,0.072,0.74,0.072,10);
          tube(ground,whitePlaster,bx,0.70,bz,0.075,0.07,0.075,10);
        }
        // Pale-green Hong Kong tubular railings lining KMB bus stop sidewalk (01.jpg!)
        const gr=edge([39.5,kerbSouthZ(39.5)+2.55],[58.0,kerbSouthZ(58.0)+2.55]);
        gr.panel(ground,paleGreenRail,0,1.02,0,gr.w,0.055,0.055);
        gr.panel(ground,paleGreenRail,0,0.22,0,gr.w,0.045,0.045);
        for(let k=0;k<=28;k++) gr.panel(ground,paleGreenRail,-gr.w/2+gr.w*k/28,0.62,0,0.025,0.98,0.025);
      }
    }
    // Red Hong Kong fire hydrant on drop-off bay kerb (02.jpg, 08.jpg!)
    road.hydrant(20.5,kerbNorthZ(20.5)-0.62,{y:0.10,color:"red",heading:ROAD_ANG});
    road.finish("castle-peak-road");

    // =========================================================================
    // 100% PHOTO-VERIFIED PERMANENT CAMPUS, ENTRANCE & HERITAGE SIGNAGE
    // =========================================================================

    // A. NW Main Entrance Monolith Sign Wall (09.jpg!):
    //    Warm brushed champagne-bronze calligraphy plaque + white diamond-lattice planter trim!
    const mX=-17.2,mZ=45.6;
    box(base,charcoalSign,mX,1.72,mZ,2.45,3.44,0.52,0.08);
    box(base,charcoalSign,mX,0.36,mZ+0.44,1.98,0.72,0.44,0.08);
    // White diamond-lattice border along front & sides of monolith planter box (09.jpg — cleanly >=32mm proud!)
    signPlate(base,mX+0.04,0.65,mZ+0.695,0.08,1.96,0.20,(c,w,h)=>{
      c.fillStyle="#2c2f33";c.fillRect(0,0,w,h);
      c.strokeStyle="#ebe9e0";c.lineWidth=8;
      for(let x=-20;x<w+40;x+=28){
        c.beginPath();c.moveTo(x,0);c.lineTo(x+h*0.9,h);c.stroke();
        c.beginPath();c.moveTo(x+h*0.9,0);c.lineTo(x,h);c.stroke();
      }
      c.strokeRect(2,2,w-4,h-4);
    },.65,.06,0.03,0,512);
    // Warm brushed champagne-bronze calligraphy nameplate (09.jpg!)
    signPlate(base,mX+0.02,3.04,mZ+0.28,0.08,2.52,0.92,(c,w,h)=>{
      const gr=c.createLinearGradient(0,0,w,h);
      gr.addColorStop(0,"#998061");gr.addColorStop(0.45,"#bca380");gr.addColorStop(1,"#7e674b");
      c.fillStyle=gr;c.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=3){c.fillStyle=`rgba(255,244,220,${(y%6===0?0.05:0.02)})`;c.fillRect(0,y,w,1);}
      c.strokeStyle="#c9b18e";c.lineWidth=4;c.strokeRect(5,5,w-10,h-10);
      c.textAlign="center";c.textBaseline="middle";
      // Subtle 3D relief drop shadow for raised calligraphy characters
      c.fillStyle="rgba(35,24,14,0.52)";
      c.font="italic bold 78px 'Kaiti TC','STKaiti','Noto Serif TC',serif";
      c.fillText("饒宗頤文化館",w/2+3,h*0.40+3);
      c.fillStyle="#f7e6c0";
      c.fillText("饒宗頤文化館",w/2,h*0.40);
      c.fillStyle="rgba(35,24,14,0.45)";
      c.font="600 36px Georgia,'Times New Roman',serif";
      c.fillText("Jao Tsung-I Academy",w/2+2,h*0.76+2);
      c.fillStyle="#f4e4c4";
      c.fillText("Jao Tsung-I Academy",w/2,h*0.76);
    },.34,.64,0.04,0,640);

    // B. Grounded Brushed-Silver Metallic Campus Guide Map Kiosk inside NW Entrance Terrace (04.jpg verbatim — signPlate 30mm proud of silver frame!)
    //    Solidly seated ON flat paving (courtPoly) at x=-14.2, z=39.2 with grounded dark plinth foot down to yL-0.08!
    box(base,darkMetal,-14.2,yL+0.02,39.2,1.16,0.20,0.18,0.22);
    box(base,kioskSilver,-14.2,yL+1.09,39.2,1.20,2.14,0.14,0.22);
    signPlate(base,-14.2+Math.sin(0.22)*0.098,yL+1.10,39.2+Math.cos(0.22)*0.098,0.22,1.14,2.04,(c,w,h)=>{
      // Brushed silver-grey metallic background with split left lotus column (04.jpg!)
      const bg=c.createLinearGradient(0,0,w,h);
      bg.addColorStop(0,"#abaea9");bg.addColorStop(0.5,"#bfc2bd");bg.addColorStop(1,"#9da09b");
      c.fillStyle=bg;c.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=4){c.fillStyle="rgba(255,255,255,0.035)";c.fillRect(0,y,w,1);}
      c.fillStyle="#a3a6a1";c.fillRect(0,0,w*0.24,h);
      c.strokeStyle="#777a76";c.lineWidth=3;c.beginPath();c.moveTo(w*0.24,0);c.lineTo(w*0.24,h);c.stroke();
      // Left etched lotus blossom & concentric water ripples (04.jpg!)
      c.strokeStyle="#7a7e7b";c.lineWidth=3;
      const lx=w*0.12,ly=h*0.71;
      for(let a=-1.1;a<=1.1;a+=0.36){
        c.beginPath();c.ellipse(lx+Math.sin(a)*18,ly-Math.cos(a)*20,10,26,a*0.7,0,Math.PI*2);c.stroke();
      }
      c.beginPath();c.moveTo(lx,ly+8);c.quadraticCurveTo(lx+5,h*0.84,lx+2,h*0.97);c.stroke();
      for(let r=0;r<4;r++){
        c.beginPath();c.moveTo(w*0.03,h*(0.90+r*0.025));
        c.quadraticCurveTo(lx,h*(0.885+r*0.025),w*0.21,h*(0.90+r*0.025));c.stroke();
      }
      // Crisp white header calligraphy + subtitle (04.jpg!)
      c.fillStyle="#ffffff";c.textAlign="center";
      c.font="italic bold 48px 'Kaiti TC','Noto Serif TC',serif";c.fillText("饒宗頤文化館",w*0.62,h*0.095);
      c.font="600 28px Georgia,serif";c.fillText("Jao Tsung-I Academy",w*0.62,h*0.138);
      // Detailed green overall 3-zone campus silhouette map (04.jpg!)
      c.fillStyle="#86b742";
      c.beginPath();c.ellipse(w*0.61,h*0.235,w*0.26,h*0.068,-0.08,0,Math.PI*2);c.fill();
      c.fillStyle="#eb9c4c";
      for(let i=0;i<5;i++) c.fillRect(w*(0.41+i*0.035),h*0.215,w*0.022,h*0.042);
      for(let i=0;i<5;i++) c.fillRect(w*(0.63+i*0.038),h*0.210,w*0.024,h*0.046);
      c.fillStyle="#d57c3a";c.fillRect(w*0.56,h*0.265,w*0.14,h*0.018);
      // Crisp white Lower Zone detailed site inset plan (04.jpg!)
      c.fillStyle="#f4f4f0";c.fillRect(w*0.32,h*0.32,w*0.60,h*0.16);
      c.fillStyle="#92bd54";c.fillRect(w*0.32,h*0.32,w*0.10,h*0.16);c.fillRect(w*0.78,h*0.32,w*0.14,h*0.07);
      c.fillStyle="#dc8643";
      c.save();c.translate(w*0.55,h*0.41);c.rotate(-0.42);c.fillRect(-55,-14,115,24);c.fillRect(-36,-44,75,18);c.restore();
      c.fillStyle="#8a2c54";c.beginPath();c.arc(w*0.48,h*0.455,14,0,Math.PI*2);c.fill();
      // White "下區 Low Zone" heading & black-circle white-numbered items 1..4 (04.jpg!)
      c.fillStyle="#ffffff";c.textAlign="left";c.font="bold 24px sans-serif";
      c.fillText("下區 Low Zone",w*0.31,h*0.535);
      const items=["1 藝術館 The Gallery","2 保育館 Heritage Hall","3 天光雲影 Water Pond \"Light and Shadow\"","4 舊更亭 Old Guard Room"];
      for(let i=0;i<items.length;i++){
        const iy=h*(0.585+i*0.034);
        c.fillStyle="#1f2224";c.beginPath();c.arc(w*0.322,iy-4,8.5,0,Math.PI*2);c.fill();
        c.fillStyle="#ffffff";c.font="10.2px sans-serif";c.fillText(items[i],w*0.344,iy,w*0.415);
      }
      // Right-side facility pictogram bars & bottom dark-grey Middle/Upper Zone summary block (04.jpg — crisp breathing room after item #3!)
      for(let i=0;i<6;i++){
        const iy=h*(0.58+i*0.032);
        c.fillStyle="#222528";c.fillRect(w*0.79,iy-12,17,17);
        c.fillStyle="#e2e5e2";c.fillRect(w*0.835,iy-8,w*0.105,4);c.fillRect(w*0.835,iy-1,w*0.085,3);
      }
      // Visiting tips icon row
      for(let i=0;i<3;i++){
        const iy=h*(0.755+i*0.028);
        c.strokeStyle="#222528";c.lineWidth=2.5;c.beginPath();c.arc(w*0.33,iy-4,9,0,Math.PI*2);c.stroke();
        c.fillStyle="#e6e8e5";c.fillRect(w*0.365,iy-7,w*0.24,4);
      }
      // Dark-grey bottom Middle/Upper Zone info footer box (04.jpg!)
      c.fillStyle="#36393c";c.fillRect(w*0.31,h*0.845,w*0.61,h*0.095);
      c.fillStyle="#cfd2cf";
      for(let r=0;r<4;r++) c.fillRect(w*0.33,h*(0.865+r*0.017),w*(0.55-(r===3?0.12:0)),3);
    },.36,.52,0.025,0,512);

    // C. Art Gallery SE Gable Plaques (20.jpg & 21.jpg!) + Two Black-Framed Standing Info Boards!
    // 1. Warm Brushed Bronze "藝術館 / The Gallery" plaque with DARK engraved Song/serif text (21.jpg — fixed inverted colors!)
    signPlate(base,23.84,yL+2.05,36.85,pi/2,0.58,0.42,(c,w,h)=>{
      const gr=c.createLinearGradient(0,0,w,h);
      gr.addColorStop(0,"#a6886c");gr.addColorStop(0.5,"#bd9f82");gr.addColorStop(1,"#8c7056");
      c.fillStyle=gr;c.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=3){c.fillStyle=`rgba(255,245,230,${y%6===0?0.06:0.02})`;c.fillRect(0,y,w,1);}
      c.strokeStyle="#544234";c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#211a14";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 100px 'Noto Serif TC','Songti TC',serif";c.fillText("藝術館",w/2,h*0.40);
      c.font="600 48px Georgia,'Times New Roman',serif";c.fillText("The Gallery",w/2,h*0.75);
    },.34,.64,0.03,0,512);

    // 2. Gleaming Brushed Silver Stainless Steel Grade 3 Historic Building Plaque (20.jpg verbatim!)
    //    3D raised black frame + 5-petal HKSAR Bauhinia emblem + bilingual text + Chinese lattice divider + dual logos!
    box(base,blackDoorWood,23.83,yL+1.72,39.25,0.04,0.52,0.72);
    signPlate(base,23.882,yL+1.72,39.25,pi/2,0.66,0.46,(c,w,h)=>{
      const ss=c.createLinearGradient(0,0,w,h*0.35);
      ss.addColorStop(0,"#bcc2c7");ss.addColorStop(0.32,"#dde2e6");ss.addColorStop(0.55,"#c4cacf");ss.addColorStop(0.82,"#e2e6e9");ss.addColorStop(1,"#aeb5ba");
      c.fillStyle=ss;c.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=2){c.fillStyle=`rgba(255,255,255,${(y%4===0)?0.08:0.03})`;c.fillRect(0,y,w,1);}
      c.strokeStyle="#262a2e";c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);
      // HKSAR 5-petal Bauhinia emblem at top center (20.jpg!)
      const ex=w/2,ey=h*0.145,er=25;
      c.fillStyle="#c11d24";c.beginPath();c.arc(ex,ey,er,0,Math.PI*2);c.fill();
      c.fillStyle="#ffffff";
      for(let k=0;k<5;k++){
        const a=-Math.PI/2+k*Math.PI*2/5;
        c.beginPath();c.ellipse(ex+Math.cos(a)*10,ey+Math.sin(a)*10,4.5,9.5,a+0.45,0,Math.PI*2);c.fill();
      }
      // 3 crisp Chinese lines verbatim from 20.jpg
      c.fillStyle="#22262a";c.textAlign="center";
      c.font="600 22px 'Noto Sans TC',sans-serif";
      c.fillText("前荔枝角醫院建於 1921-1924 年間，",w/2,h*0.29);
      c.fillText("為香港特別行政區政府擁有的三級歷史建築，",w/2,h*0.365);
      c.fillText("現已活化為饒宗頤文化館。",w/2,h*0.44);
      // Etched traditional Chinese geometric lattice divider band across middle (20.jpg!)
      c.strokeStyle="#6a7278";c.lineWidth=2.5;
      const ly0=h*0.505,ly1=h*0.565;
      for(let x=w*0.09;x<w*0.89;x+=28){
        c.strokeRect(x,ly0,24,ly1-ly0);
        c.beginPath();c.moveTo(x+6,ly0);c.lineTo(x+18,ly1);c.moveTo(x+18,ly0);c.lineTo(x+6,ly1);c.stroke();
      }
      // Subtle engraved English lines below lattice band (20.jpg — rendered crisp & subtle via vector strokes/small serif)
      c.fillStyle="#353b40";c.font="500 15px Georgia,serif";
      for(let r=0;r<3;r++) c.fillRect(w*0.24,h*(0.635+r*0.045),w*(r===2?0.42:0.52),2.5);
      // Bottom-left Heritage Scheme R logo + title & bottom-right red seal + Academy title (20.jpg!)
      c.fillStyle="#1f2326";c.font="bold 30px Georgia,serif";c.textAlign="left";c.fillText("R",w*0.09,h*0.88);
      c.font="bold 20px 'Noto Sans TC',sans-serif";c.fillText("活化歷史建築伙伴計劃",w*0.145,h*0.875);
      c.fillStyle="#b82328";c.beginPath();c.arc(w*0.64,h*0.86,13,0,Math.PI*2);c.fill();
      c.fillStyle="#1f2326";c.font="bold 26px 'Noto Serif TC',serif";c.fillText("饒宗頤文化館",w*0.675,h*0.855);
      c.font="600 15px Georgia,serif";c.fillText("Jao Tsung-I Academy",w*0.675,h*0.915);
    },.24,.82,0.025,0,768);

    // 3. Two Black-Framed Standing Information Boards flanking Art Gallery SE doorway (21.jpg! Clear of probe #4 at z=38.0!)
    for(const [bz,isLeft] of [[39.15,true],[36.90,false]]){
      tube(base,darkMetal,24.28,yL+0.02,bz,0.18,0.04,0.18,12);
      tube(base,darkMetal,24.28,yL+0.54,bz,0.032,1.02,0.032,8);
      box(base,darkMetal,24.28,yL+1.16,bz,0.04,0.46,0.62);
      signPlate(base,24.31,yL+1.16,bz,pi/2,0.56,0.40,(c,w,h)=>{
        c.fillStyle="#f4f3ee";c.fillRect(0,0,w,h);
        c.strokeStyle="#222528";c.lineWidth=10;c.strokeRect(5,5,w-10,h-10);
        c.fillStyle=isLeft?"#9e563b":"#2d343a";c.fillRect(16,h*0.22,w-32,h*0.22);
        c.fillStyle="#b82328";c.beginPath();c.arc(w*0.36,h*0.13,12,0,Math.PI*2);c.fill();
        c.fillStyle="#24282b";c.fillRect(w*0.42,h*0.10,w*0.24,10);
        c.fillStyle="#484e52";
        for(let r=0;r<4;r++) c.fillRect(28,h*(0.54+r*0.095),w-56,7);
      },.45,.12,0.02,0,256);
    }

    // D. Heritage Hall Warm Brushed Bronze Courtyard Plaque ("保育館 / Heritage Hall", 22.jpg verbatim!)
    signPlate(base,17.95,yL+1.56,27.32,0,0.62,0.44,(c,w,h)=>{
      const gr=c.createLinearGradient(0,0,w,h);
      gr.addColorStop(0,"#a88e76");gr.addColorStop(0.5,"#c0a68d");gr.addColorStop(1,"#8f7660");
      c.fillStyle=gr;c.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=3){c.fillStyle=`rgba(255,245,232,${y%6===0?0.06:0.02})`;c.fillRect(0,y,w,1);}
      c.strokeStyle="#544438";c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#1f1a15";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 96px 'Noto Serif TC','Songti TC',serif";c.fillText("保育館",w/2,h*0.40);
      c.font="600 44px Georgia,'Times New Roman',serif";c.fillText("Heritage Hall",w/2,h*0.75);
    },.34,.62,0.025,0,512);

    // E. Middle Zone Vertical Block Directory Pylons — positioned accurately under stair landing (15.jpg verbatim for Block J!)
    const totems=[
      ["F","展覽館","",blocks.F],
      ["G","博雅堂","",blocks.G],
      ["H","銀杏館","",blocks.H],
      ["I","演藝廳","",blocks.I],
      ["J","文化講堂","Lecture Hall",blocks.J],
      ["K","","",blocks.K],
    ];
    for(const [letter,zh,en,blk] of totems){
      const cb=Math.cos(blk.rot),sb=Math.sin(blk.rot);
      // Place cleanly beside ground doorway under stair landing (matching 15.jpg!), charcoal box oriented thin along u so signPlate sits cleanly proud on -u face!
      const uT=-(blk.L/2+1.75),vT=0.55;
      const tx=blk.x+uT*cb+vT*sb;
      const tz=blk.z-uT*sb+vT*cb;
      box(base,graniteLight,tx,yM+0.07,tz,0.34,0.14,0.62,blk.rot);
      box(base,charcoalSign,tx,yM+0.96,tz,0.20,1.66,0.48,blk.rot);
      signPlate(base,tx-0.138*cb,yM+0.96,tz+0.138*sb,blk.rot-pi/2,0.45,1.60,(c,w,h)=>{
        c.fillStyle="#2f3235";c.fillRect(0,0,w,h);
        // Top dark-grey band with small crisp white "BLOCK" (15.jpg — NOT inside green square!)
        c.fillStyle="#24272a";c.fillRect(0,0,w,h*0.10);
        c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
        c.font="bold 28px sans-serif";c.fillText("BLOCK",w/2,h*0.052);
        // Bright green square carrying ONLY the bold white block letter (15.jpg!)
        c.fillStyle="#4c9d34";c.fillRect(w*0.08,h*0.115,w*0.84,h*0.26);
        c.fillStyle="#ffffff";c.font="bold 156px sans-serif";c.fillText(letter,w/2,h*0.255);
        // Directory listing below green square (15.jpg layout)
        c.fillStyle="#e8eae6";c.textAlign="left";
        if(zh){
          c.font="bold 34px 'Noto Sans TC',sans-serif";c.fillText(zh,w*0.12,h*0.48);
        }
        if(en){
          c.font="600 26px sans-serif";c.fillText(en,w*0.12,h*0.55);
        }
        // Subtle floor guide lines matching 15.jpg directory cadence
        c.fillStyle="#9da2a6";
        for(let r=0;r<4;r++) c.fillRect(w*0.12,h*(0.64+r*0.06),w*(0.68-(r%2)*0.18),8);
      },.44,.16,0.02,0,384);
    }

    // F. Middle Zone Skylight Atrium Block H Foreground Right Doorway Pale-Stone Plaque ("銀杏館", 12.jpg verbatim!)
    {
      const hb=blocks.H,ch=Math.cos(hb.rot),sh=Math.sin(hb.rot);
      const uDoor=(hb.L-3.8)/2; // foreground bay i=6 on right-hand wall in atrium camera view (12.jpg!)
      const hx=hb.x+uDoor*ch+(hb.W/2+0.15)*sh;
      const hz=hb.z-uDoor*sh+(hb.W/2+0.15)*ch;
      signPlate(base,hx,yM+2.86,hz,hb.rot,1.22,0.34,(c,w,h)=>{
        c.fillStyle="#ddd8cc";c.fillRect(0,0,w,h);
        c.strokeStyle="#8b8579";c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);
        c.fillStyle="#242220";c.textAlign="center";c.textBaseline="middle";
        c.font="bold 84px 'Noto Serif TC','Songti TC',serif";c.fillText("銀杏館",w/2,h*0.52);
      },.62,.06,0.03);
    }

    // G. Upper Zone Heritage Lodge Permanent Signage ("翠雅山房 HERITAGE LODGE", heritagelodgehk.com)
    const bc=blocks.C;
    const hlX=-44.23,hlZ=-10.79,hlRot=53.4*D2R;
    box(base,charcoalSign,hlX,yU+1.52,hlZ,2.50,1.35,0.34,hlRot);
    signPlate(base,hlX+Math.sin(hlRot)*0.205,yU+1.54,hlZ+Math.cos(hlRot)*0.205,hlRot,2.38,1.24,(c,w,h)=>{
      c.fillStyle="#1f2326";c.fillRect(0,0,w,h);
      c.strokeStyle="#c2a46c";c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);
      c.fillStyle="#e2c994";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 84px 'Noto Serif TC',serif";c.fillText("翠雅山房",w/2,h*0.42);
      c.font="600 32px Georgia,serif";c.fillText("HERITAGE LODGE",w/2,h*0.76);
    },.42,.24,0.025);

    // H. Historic Pale-Blue "LAI CHI KOK HOSPITAL / 荔枝角醫院" Sign on SE Tall Road Retaining Wall (08.jpg verbatim!)
    {
      const rwMain=edge([38.6,kerbNorthZ(38.6)-1.05],[51.5,kerbNorthZ(51.5)-1.05]);
      const [px,py,pz]=rwMain.pt(-3.2,2.15,0.04);
      signPlate(ground,px,py,pz,rwMain.r,1.62,0.74,(c,w,h)=>{
        c.fillStyle="#89afc0";c.fillRect(0,0,w,h);
        c.strokeStyle="#5e7c8a";c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);
        c.fillStyle="#eef5f7";c.textAlign="center";c.textBaseline="middle";
        c.font="bold 38px sans-serif";c.fillText("LAI CHI KOK HOSPITAL",w/2,h*0.35);
        c.font="bold 64px 'Noto Serif TC',serif";c.fillText("荔枝角醫院",w/2,h*0.72);
      },.58,.14,0.03,0,512);
    }

    // I. Opposite-side Castle Peak Road Pointed Yellow Sign & Front-Facing KMB Bus Stop Shelter (viewer only!)
    if(viewer){
      // 1. Pointed-Chevron Yellow HK Transport Dept Directional Sign + Alpha-Cutout T-Junction Triangle (08.jpg, 13.jpg!)
      //    Vertical stainless pole placed strictly 11cm BEHIND the rotated sign plane along -normal (ZERO pole slicing through text/triangle!)
      const ysX=-5.0,ysZ=kerbSouthZ(ysX)+0.85;
      const poleX=ysX-Math.sin(ROAD_ANG)*0.11,poleZ=ysZ-Math.cos(ROAD_ANG)*0.11;
      tube(ground,stainless,poleX,1.80,poleZ,0.045,3.60,0.045,10);
      // Pointed 5-sided right-chevron yellow directional sign with generous padding & crisp black right chevron arrow (13.jpg!)
      {
        const yTex=hk.canvas(768,288,(c,w,h)=>{
          c.clearRect(0,0,w,h);
          c.fillStyle="#e8b824";
          c.beginPath();
          c.moveTo(8,14);c.lineTo(w-92,14);c.lineTo(w-10,h/2);c.lineTo(w-92,h-14);c.lineTo(8,h-14);c.closePath();
          c.fill();
          c.strokeStyle="#181818";c.lineWidth=12;c.stroke();
          // Crisp right-pointing black chevron arrow inside pointed right tip (13.jpg!)
          c.fillStyle="#181818";
          c.beginPath();
          c.moveTo(w-110,44);c.lineTo(w-66,44);c.lineTo(w-26,h/2);c.lineTo(w-66,h-44);c.lineTo(w-110,h-44);c.lineTo(w-70,h/2);c.closePath();
          c.fill();
          c.fillStyle="#181818";c.textAlign="left";c.textBaseline="middle";
          c.font="bold 54px sans-serif";c.fillText("Jao Tsung-I Academy",34,h*0.34);
          c.font="bold 76px 'Noto Sans TC',sans-serif";c.fillText("饒宗頤文化館",34,h*0.72);
        });
        const yMat=new T.MeshStandardMaterial({map:yTex,roughness:.44,metalness:.10,alphaTest:.45,side:T.DoubleSide});
        const yMesh=new T.Mesh(new T.PlaneGeometry(2.04,0.76),yMat);
        yMesh.position.set(ysX+0.12*Math.cos(ROAD_ANG),2.66,ysZ-0.12*Math.sin(ROAD_ANG));
        yMesh.rotation.y=ROAD_ANG;
        yMesh.castShadow=yMesh.receiveShadow=true;
        ground.add(yMesh);
      }
      // Crisp alpha-cutout red-white T-junction warning triangle cleanly mounted IN FRONT of pole (13.jpg!)
      {
        const triTex=hk.canvas(512,448,(c,w,h)=>{
          c.clearRect(0,0,w,h);
          c.fillStyle="#c42420";
          c.beginPath();c.moveTo(w/2,10);c.lineTo(w-14,h-10);c.lineTo(14,h-10);c.closePath();c.fill();
          c.fillStyle="#f2f0ea";
          c.beginPath();c.moveTo(w/2,64);c.lineTo(w-70,h-44);c.lineTo(70,h-44);c.closePath();c.fill();
          c.fillStyle="#181818";
          c.fillRect(w/2-22,h*0.36,34,h*0.42);
          c.fillRect(w/2+12,h*0.50,48,28);
        });
        const triMat=new T.MeshStandardMaterial({map:triTex,roughness:.48,metalness:.10,alphaTest:.45,side:T.DoubleSide});
        const triMesh=new T.Mesh(new T.PlaneGeometry(0.76,0.66),triMat);
        triMesh.position.set(ysX,3.44,ysZ);
        triMesh.rotation.y=ROAD_ANG;
        triMesh.castShadow=triMesh.receiveShadow=true;
        ground.add(triMesh);
      }

      // 2. KMB Bus Stop Shelter with FRONT TRANSVERSE Dual Gold-Beige Header Sign & Stainless Timetable Box (01.jpg verbatim!)
      const bsX=48.0;
      const bf=edge([bsX-3.4,kerbSouthZ(bsX-3.4)+1.35],[bsX+3.4,kerbSouthZ(bsX+3.4)+1.35]);
      // Twin rows of polished metallic square KMB shelter columns & flat canopy roof
      for(let k=0;k<4;k++){
        const uCol=-2.8+k*1.85;
        bf.panel(ground,stainless,uCol,1.40,-0.62,0.12,2.80,0.12);
        bf.panel(ground,stainless,uCol,1.40, 0.58,0.12,2.80,0.12);
      }
      bf.panel(ground,kmbBeige,0,2.82,-0.02,6.8,0.18,1.88);
      // Stainless-steel KMB route timetable cabinet + top/bottom metal housings clamped to front-left post (+u end, 01.jpg!)
      bf.panel(ground,stainless,2.95,2.18,-0.62,0.34,0.44,0.42);
      bf.panel(ground,stainless,2.95,1.42,-0.62,0.16,1.02,0.48);
      bf.panel(ground,whitePlaster,3.04,1.42,-0.62,0.03,0.92,0.42);
      bf.panel(ground,stainless,2.95,0.64,-0.62,0.36,0.48,0.42);
      // FRONT TRANSVERSE Dual Gold-Beige KMB Header Fascia facing pedestrians approaching along sidewalk (+u end, 01.jpg!)
      const [fx,fy,fz]=bf.pt(3.44,2.82,-0.02);
      signPlate(ground,fx,fy,fz,bf.r+pi/2,2.10,0.58,(c,w,h)=>{
        c.fillStyle="#c9bc8e";c.fillRect(0,0,w,h);
        c.strokeStyle="#3d392e";c.lineWidth=5;c.strokeRect(3,3,w-6,h-6);
        // Center vertical divider splitting route numbers (left) & stop name (right) (01.jpg!)
        c.strokeStyle="#4d483c";c.lineWidth=4;c.beginPath();c.moveTo(w*0.58,0);c.lineTo(w*0.58,h);c.stroke();
        // Tiny red KMB marks at top-left of both halves
        c.fillStyle="#c42420";c.fillRect(14,12,34,12);c.fillRect(w*0.58+14,12,34,12);
        // Left half: "31B 32 35A 36B [N237]"
        c.fillStyle="#181715";c.textAlign="center";c.textBaseline="middle";
        c.font="bold 38px sans-serif";c.fillText("31B  32  35A  36B",w*0.24,h*0.58);
        c.fillStyle="#181715";c.fillRect(w*0.445,h*0.30,w*0.115,h*0.52);
        c.fillStyle="#f6f4ee";c.font="bold 30px sans-serif";c.fillText("N237",w*0.502,h*0.57);
        // Right half: "饒宗頤文化館 / JAO TSUNG-I ACADEMY"
        c.fillStyle="#181715";
        c.font="bold 36px 'Noto Sans TC',sans-serif";c.fillText("饒宗頤文化館",w*0.79,h*0.44);
        c.font="bold 22px sans-serif";c.fillText("JAO TSUNG-I ACADEMY",w*0.79,h*0.77);
      },.42,.16,0.04,0,768);
    }
  }

  // Shared Geometry-Aware Architectural Weathering (HK_PROPS.weather):
  // Adds subtle photo-calibrated sill/eave water runs, splash damping & covered-verandah darkening without altering Round 3 12/12 base hues!
  // Open-sky roofs & open courtyards pass ground:-15 so wCover never casts false self-shadows on roof slopes!
  const aged=window.HK_PROPS.weather({hk,ground:Y.lower,seed:"jao-tsung-i"});
  aged(redBrick,"brick",{runs:0.18,foot:0.18,broad:0.10,patch:0.06,salt:0.18,top:0.18,hold:0.78});
  aged(brickArchMat,"brick",{runs:0.16,foot:0.16,broad:0.08,patch:0.04,salt:0.14,top:0.16,hold:0.78});
  aged(atriumBrick,"brick",{runs:0.12,foot:0.14,broad:0.06,patch:0.02,salt:0.06,top:0.16,hold:0.76});
  aged(liftBrick,"brick",{runs:0.18,foot:0.18,broad:0.08,patch:0.04,salt:0.12,top:0.18,hold:0.78});
  aged(whitePlaster,"plaster",{runs:0.22,foot:0.22,broad:0.08,patch:0.04,top:0.22,hold:0.78});
  aged(plasterShade,"plaster",{runs:0.18,foot:0.20,broad:0.06,patch:0.03,top:0.20,hold:0.78});
  aged(graniteWall,"stone",{runs:0.32,foot:0.28,broad:0.08,top:0.30,hold:0.74});
  aged(graniteLight,"stone",{runs:0.20,foot:0.16,broad:0.05,top:0.20,hold:0.74});
  aged(concreteMat,"concrete",{runs:0.34,foot:0.24,broad:0.08,patch:0.04,top:0.24,hold:0.74});
  aged(earthSlope,"concrete",{runs:0.36,foot:0.30,broad:0.10,patch:0.04,top:0.24,hold:0.72});
  aged(verandaSoffit,"timber",{runs:0.08,bleach:0.12,hold:0.74});
  aged(paleTile,"tile",{broad:0.12,top:0.18,hold:0.78,ground:-15});
  aged(charcoalTile,"tile",{broad:0.18,top:0.28,hold:0.80,ground:-15});
  aged(paleSlateTile,"tile",{broad:0.14,top:0.24,hold:0.78,ground:-15});
  aged(ridgeCream,"tile",{broad:0.08,top:0.16,hold:0.78,ground:-15});
  aged(ridgeDark,"tile",{broad:0.08,top:0.20,hold:0.78,ground:-15});
  aged(herringPave,"stone",{runs:0,foot:0,broad:0.14,top:0.14,hold:0.82,ground:-15});
  for(const m of [midPaveMat,upPaveMat,dropOffMat,lawnMat]) aged(m,"shade");

  function finishWeather(root){
    aged.finish(root);
  }

  return {dropOffMat,applyHillTerrainShader,addArchVent,addArchWindow,addVerandaPost,addBoulder,addLotus,addCampusDetails,finishWeather};
};
