// 淺水灣影灣園 · The Repulse Bay — Close-tier Metric Procedural Surfaces & Shaders
// Loaded ONLY for mapExterior & viewer (ZERO distant "map" leakage).
// Every major material carries crisp metric world/local-space texture: 65%-solid ice-blue ceramic mosaic
// with 3x4 perforated vent-block piers, deep dark recessed residential glazing, articulated rear/side walls,
// coarse HK granite ashlar street wall, bold 45-deg diamond retaining blocks, dark terracotta courtyard tiles,
// peacock-fan granite forecourt setts, ivy-draped Chinese Garden wall, deep koi pond & forest floor micro-detail.
window.repulseBaySurfaces=(kit,ctx)=>{
  const {T,hk}=kit;
  const {
    detail,waveWhite,waveIce,waveSoffit,waveBlueBox,waveShade,dragonPeach,
    holeYellow,holeYellowWall,holeCream,pilotisWhite,retainStone,streetAshlar,ivyWallMat,
    colCream,courtWallMat,colTrim,colGrey,archVoussoirMat,teakWood,courtShutterMat,bridgeRed,awningGreen,pavRoofGreen,clayTile,marqueeWhite,tentSand,
    plazaStone,poolDeckMat,courtTile,lawnGreen,hillGreen,hillSkirtMat,poolWater,koiPondMat,fountainWaterMat,tennisBlue,roofDeck,
    soilDark,carParkFloorMat,annexInnerMat,resGlass,roadMeshes,walkMeshes,onFinish
  }=ctx;

  const street=window.HK_PROPS.street({hk,detail});
  const NOISE=`
    uniform mat4 hkLocal;
    float rbH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float rbV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(rbH(i),rbH(i+vec2(1.,0.)),f.x),mix(rbH(i+vec2(0.,1.)),rbH(i+vec2(1.,1.)),f.x),f.y);}
    float rbLine(float d,float w,float fw){return (1.-smoothstep(w*.5,w*.5+fw,abs(d)))*min(1.,w/(fw*.8+w*.35));}
  `;
  const LOC="vec3 n=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);vec3 p=hkPos;";
  const WALL="vec2 w=abs(n.y)>.65?p.xz:vec2(abs(n.x)>abs(n.z)?p.z:p.x,p.y);float fw=max(length(fwidth(w))*.7,1e-4),near=1.-smoothstep(.008,.055,fw);";

  // 1. WAVY RESIDENTIAL TOWER CRISP NEAR-WHITE CERAMIC MOSAIC + DEEP OVERHANG RIBBON SHADOWS (01/03/07.jpg!)
  function applyCeramicTile(mat,key,withVentBlocks){
    hk.shader(mat,"rb-tile4-"+key,LOC+WALL+`
      vec2 tSize=vec2(.22,.11), q=w/tSize, tf=fract(q);
      vec2 td=min(tf,1.-tf)*tSize;
      float joint=max(rbLine(td.x,.008,fw),rbLine(td.y,.007,fw))*near*.28;
      float tileVar=(rbH(floor(q))-.5)*.040*near;
      float broad=.98+.04*rbV(w*vec2(.14,.18))+.02*(rbV(w*1.4)-.5);
      float streak=smoothstep(.60,.95,rbV(vec2(w.x*1.5,w.y*.08)))*.032;
      float k=broad*(1.+tileVar)*(1.-joint)*(1.-streak);
      // Airy bright recessed balcony undersides & gentle cast overhang drip shadow (#27!)
      if(n.y<-.45) k*=.80;
      else if(n.y>.55) k*=.96;
      else if(p.y>18.0 && abs(n.y)<.4){
        float dupMod=mod(p.y-33.9,6.70);
        float underShadow=smoothstep(5.65,6.68,dupMod);
        k*=1.-.08*underShadow;
        if(abs(n.x)>.45) k*=.93;
      }
      ${withVentBlocks?`
      // Crisp 3x5 perforated square vent-block shadow grids on wide solid Harston/Nicholson piers (04.jpg!)
      if(abs(n.y)<.35 && n.z>.35 && p.y>34.0 && p.x>(-6.2)){
        float bayMod=mod(p.x+60.82,6.50);
        float flMod=mod(p.y-33.9,3.35);
        if(bayMod<1.12 && bayMod>0.12 && flMod>0.68 && flMod<2.58){
          vec2 vg=vec2((bayMod-0.12)/.25, (flMod-0.68)/.30);
          vec2 vf=abs(fract(vg)-.5);
          float dotHole=(1.-smoothstep(.20,.32,max(vf.x,vf.y)))*(1.-smoothstep(.03,.24,fw));
          k*=1.-.52*dotHole;
        }
      }`:""}
      outgoingLight*=k;
    `,{},NOISE);
  }
  applyCeramicTile(waveWhite,"white",false);
  applyCeramicTile(waveIce,"ice",true);

  // Balanced cool-grey airy recessed balcony ceilings & overhangs (01/03/04.jpg, #27!)
  hk.shader(waveSoffit,"rb-soffit-6",LOC+WALL+`
    float k=.86+.06*rbV(w*.45)+.02*(rbV(w*2.6)-.5);
    if(n.y<-.45) k*=.84;
    outgoingLight=max(outgoingLight*k, diffuseColor.rgb*vec3(.19,.22,.25));
  `,{},NOISE);

  // Sculptural muted steel grey-blue projecting wide balcony fronts (01/04/15.jpg, #33!)
  hk.shader(waveBlueBox,"rb-bluebox-4",LOC+WALL+`
    vec2 tSize=vec2(.20,.12), q=w/tSize, tf=fract(q);
    vec2 td=min(tf,1.-tf)*tSize;
    float j=max(rbLine(td.x,.008,fw),rbLine(td.y,.008,fw))*near*.34;
    float k=(.92+.08*rbV(w*.55))*(1.+(rbH(floor(q))-.5)*.05*near)*(1.-j);
    if(n.y<-.4) k*=.74;
    outgoingLight*=k;
  `,{},NOISE);

  // Articulated rear & side service facades: crisp ceramic panel joints + floor seams + louvered vents (#40!)
  hk.shader(waveShade,"rb-rear-facade-3",LOC+WALL+`
    vec2 pSize=vec2(1.65,3.35), pq=w/pSize, pf=fract(pq);
    vec2 pd=min(pf,1.-pf)*pSize;
    float pJoint=max(rbLine(pd.x,.020,fw),rbLine(pd.y,.028,fw))*(1.-smoothstep(.04,.22,fw))*.34;
    vec2 tSize=vec2(.30,.15), tq=w/tSize, tf=fract(tq);
    vec2 td=min(tf,1.-tf)*tSize;
    float tJoint=max(rbLine(td.x,.008,fw),rbLine(td.y,.008,fw))*near*.24;
    float ventBand=0.;
    if(abs(n.y)<.35 && p.y>14.0){
      float bx=fract(w.x/4.2), by=fract((p.y-14.0)/3.35);
      if(bx>.22 && bx<.78 && by>.52 && by<.78){
        float slat=.55+.45*sin(by*110.);
        ventBand=.42*slat*(1.-smoothstep(.05,.25,fw));
      }
    }
    float weather=.96+.05*rbV(w*.35)-.03*smoothstep(.64,.95,rbV(vec2(w.x*1.5,w.y*.12)));
    float k=weather*(1.-pJoint)*(1.-tJoint)*(1.-ventBand);
    outgoingLight*=k;
  `,{},NOISE);

  hk.weathered(pilotisWhite,2.6,2.8);

  // NW Parking Annex recessed ventilated bays: concrete structural frame + dark-grey horizontal aluminum louvers (#39 & #44!)
  // Replaces pitch-black featureless wall at 346° AND softens harsh B&W zebra stripes on sheet.png!
  hk.shader(annexInnerMat,"rb-annex-louver-1",LOC+WALL+`
    float bayX=fract(w.x/4.6), bayY=fract((p.y-0.25)/3.6);
    float isPier=1.-smoothstep(.09,.12,min(bayX,1.-bayX));
    float isLint=1.-smoothstep(.10,.14,min(bayY,1.-bayY));
    float frame=max(isPier,isLint);
    // Recessed horizontal louvered ventilation slats inside each parking bay (crisp architectural depth at 346°!)
    float slatWave=.5+.5*sin(p.y*34.0);
    float slat=mix(.56,.82,slatWave)*(1.-smoothstep(.02,.18,fw)) + .66*smoothstep(.02,.18,fw);
    float grilleV=1.-.18*rbLine(fract(w.x/0.92)-.5,.04,fw)*(1.-smoothstep(.02,.15,fw));
    vec3 concreteCol=vec3(.56,.58,.60)*(.92+.10*rbV(w*1.6));
    vec3 louverCol=vec3(.26,.29,.32)*slat*grilleV;
    vec3 col=mix(louverCol,concreteCol,frame);
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=max(col*lum, col*vec3(.24,.26,.28));
  `,{},NOISE);

  // Dragon Gate blush-peach barrel vault & butter-yellow curved balconies
  // Hold warm blush-peach hue cleanly inside shaded vault soffit + authentic weathered stucco mottling (04.jpg!)
  hk.shader(dragonPeach,"rb-peach-3",LOC+WALL+`
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    vec3 basePeach=mix(outgoingLight,diffuseColor.rgb*lum,.78);
    float mottling=.90+.22*rbV(w*.22)+.08*(rbV(w*1.6)-.5)+.04*(rbV(w*6.5)-.5)*near;
    float streak=smoothstep(.54,.92,rbV(vec2(w.x*1.6,w.y*.12)))*.10;
    float k=mottling*(1.-streak);
    if(n.y<-.35) k*=.66;
    outgoingLight=basePeach*k;
  `,{},NOISE);
  hk.shader(holeYellow,"rb-yellow-2",LOC+WALL+`
    float k=.95+.08*rbV(w*.42)+.025*(rbV(w*3.2)-.5);
    if(n.y<-.35) k*=.66;
    outgoingLight*=k;
  `,{},NOISE);
  applyCeramicTile(holeYellowWall,"hwall",false);
  hk.weathered(holeCream,1.2,2.4);

  // 2. OFFICIAL HK_PROPS.rooms PER-APARTMENT 3D PARALLAX INTERIORS, AIRY CURTAINS & SKY REFLECTIONS (#27, 01/03/04.jpg!)
  //    Balanced coastal blue-grey glazing depth + varied sunlit curtains & rooms matching 01/03/04.jpg contrast!
  const rooms=window.HK_PROPS.rooms({hk,seed:"repulse-bay"});
  rooms(resGlass,"home",{
    cell:[3.25,3.35],
    depth:4.3,
    hang:[0.28,0.20,0.16,0.14], // 78% varied sheer white/cream/grey/blue-grey curtains + 22% deeper rooms!
    slats:0.34,
    lit:0.18,
    power:0.38,
    mirror:0.24,
    fill:0.94,
    wall:[0.76,0.75,0.71],
    floor:[0.38,0.32,0.26],
    cloth:[
      [0.92,0.91,0.87],
      [0.78,0.80,0.78],
      [0.64,0.68,0.72],
      [0.54,0.62,0.68]
    ],
    glass:[0.72,0.81,0.87],
    city:false
  });
  ctx.rooms=rooms;

  // 3. RECONSTRUCTED 1920s COLONIAL SURFACES, GRANITE ASHLAR STREET WALL & CURVED DIAMOND WALL
  // Sunlit warm colonial cream-ivory Fountain Courtyard stucco (#41, 09.jpg — leaves exterior colCream 07.jpg swatch untouched!)
  hk.shader(courtWallMat,"rb-court-stucco-1",LOC+WALL+`
    float nearS=1.-smoothstep(.04,.22,fw);
    float fine=(rbH(floor(w*36.))-.5)*.10*nearS+(rbV(w*16.)-.5)*.06*nearS;
    float broad=.96+.08*rbV(w*vec2(.32,.28));
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    vec3 warmCream=mix(outgoingLight,diffuseColor.rgb*vec3(1.03,1.00,.93)*lum,.74);
    outgoingLight=warmCream*broad*(1.+fine);
  `,{},NOISE);

  // Fine closely-spaced warm chestnut-teak louvered double shutters for 09.jpg Fountain Courtyard (#41!)
  hk.shader(courtShutterMat,"rb-court-shutter-1",LOC+WALL+`
    float fwL=max(length(fwidth(w))*.7,1e-4), nearL=1.-smoothstep(.008,.09,fwL);
    float slat=sin(p.y*112.0);
    float louver=mix(0.68,1.16,smoothstep(-0.3,0.45,slat)*nearL + 0.5*(1.-nearL));
    float wood=.92+.14*rbV(vec2(w.x*3.5,w.y*18.));
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    vec3 richTeak=mix(outgoingLight,diffuseColor.rgb*lum,.65);
    outgoingLight=richTeak*louver*wood;
  `,{},NOISE);
  // Weathered fine-coarse rough-cast pale grey-beige colonial stucco (07.jpg #a0a19a: sat ~4, L ~66, fine render grain, #30!)
  hk.shader(colCream,"rb-stucco-4",LOC+WALL+`
    float nearS=1.-smoothstep(.04,.22,fw);
    float coarse=(rbH(floor(w*28.))-.5)*.26*nearS+(rbH(floor(w*54.))-.5)*.22*nearS+(rbV(w*16.)-.5)*.12*nearS;
    float mottling=.90+.18*rbV(w*vec2(.38,.30))+.08*(rbV(w*1.5)-.5);
    float drip=smoothstep(.54,.92,rbV(vec2(w.x*2.4,w.y*.16)))*.12;
    float plinth=mix(.84,1.,smoothstep(5.6,6.8,p.y))*mix(.88,1.,smoothstep(0.0,1.2,p.y));
    float k=mottling*(1.+coarse)*(1.-drip)*plinth;
    if(n.y<-.4) k*=.78;
    outgoingLight*=k;
  `,{},NOISE);

  // Coarse weathered Hong Kong granite ashlar retaining wall with non-uniform courses & stone relief (#31, 05/06.jpg!)
  hk.shader(streetAshlar,"rb-ashlar-3",LOC+WALL+`
    float row=floor(w.y/0.36), fy=fract(w.y/0.36);
    float rowOff=rbH(vec2(row,3.7))*1.4;
    float bw=0.68+0.34*rbH(vec2(floor((w.x+rowOff)/0.85),row*1.7));
    vec2 bq=vec2((w.x+rowOff)/bw, w.y/0.36);
    vec2 cell=vec2(floor(bq.x),row), bf=fract(bq);
    vec2 bd=min(bf,1.-bf)*vec2(bw,0.36);
    float mortar=max(rbLine(bd.x,.028,fw),rbLine(bd.y,.026,fw))*(1.-smoothstep(.02,.18,fw));
    // Subtle 3D pillowed stone bevel (brighter top edge, shaded lower lip) + natural grey-taupe/ochre granite variation
    float bevel=0.90+0.18*smoothstep(.15,.85,bf.y)-0.08*smoothstep(.0,.18,min(bf.x,1.-bf.x));
    float hC=rbH(cell+vec2(7.1,2.3));
    vec3 stoneTint=mix(vec3(.88,.86,.82),vec3(1.10,1.02,.92),rbH(cell+11.3));
    float blockTone=.76+.42*hC+.09*(rbV(w*2.4)-.5);
    float rough=(rbH(floor(w*32.))-.5)*.16*(1.-smoothstep(.02,.16,fw))+(rbH(floor(w*95.))-.5)*.12*near;
    float damp=mix(.78,1.0,smoothstep(0.0,1.4,p.y))*mix(.84,1.0,smoothstep(3.65,2.7,p.y));
    float moss=smoothstep(.62,.90,rbV(w*vec2(.65,.95)+3.1))*smoothstep(3.6,1.2,p.y)*.26;
    vec3 baseCol=outgoingLight*stoneTint*blockTone*bevel*(1.+rough)*(1.-.58*mortar)*damp;
    outgoingLight=mix(baseCol,baseCol*vec3(.55,.78,.42),moss);
  `,{},NOISE);

  // Dense climbing lush green ivy strictly on the SOUTH Chinese Garden face (n.z > 0.3); clean ribbed stone on north 31° face (#40!)
  hk.shader(ivyWallMat,"rb-ivy-wall-3",LOC+WALL+`
    if(n.z>0.30){
      float n1=rbV(w*.28), n2=rbV(w*1.15+5.4), n3=rbV(w*4.8), leaf=rbV(w*16.0);
      float topCover=smoothstep(15.2,20.2,p.y)*.65;
      float vineField=clamp(n1*.58+n2*.42+topCover-.16,0.,1.);
      float ivyMask=smoothstep(.34,.56,vineField+(n3-.5)*.22);
      float winClear=step(8.2,p.x)*step(p.x,12.4)*step(16.9,p.y)*step(p.y,20.4);
      ivyMask*=1.-winClear*.72;
      vec3 stucco=vec3(.84,.85,.82)*(.92+.10*rbV(w*2.2));
      vec3 darkIvy=vec3(.075,.175,.052);
      vec3 brightIvy=vec3(.195,.345,.088);
      vec3 ivyCol=mix(darkIvy,brightIvy,clamp(n2*.55+leaf*.45,0.,1.))*(.75+.42*rbH(floor(w*24.)));
      float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
      outgoingLight=mix(stucco,ivyCol,ivyMask)*lum;
    } else {
      // Clean weathered architectural concrete panel cladding on north/rear embankment (31° -> ZERO flat flower billboard!)
      vec2 pSize=vec2(1.80,1.20), pq=w/pSize, pf=fract(pq);
      vec2 pd=min(pf,1.-pf)*pSize;
      float j=max(rbLine(pd.x,.018,fw),rbLine(pd.y,.018,fw))*(1.-smoothstep(.03,.18,fw))*.30;
      float k=(.88+.08*rbV(w*.55))*(1.-j);
      outgoingLight*=vec3(.82,.83,.80)*k;
    }
  `,{},NOISE);

  hk.weathered(colTrim,1.0,2.4);
  hk.masonry(colGrey,1.05,0.52,1);
  hk.weathered(archVoussoirMat,0.8,1.8);

  // Uniform bright sunlit pale coral-orange terracotta barrel clay-tile roof (03.jpg #e5ae92: L ~76, sat ~28, blotch <= 2.0, #29!)
  hk.shader(clayTile,"rb-claytile-4",LOC+`
    vec2 tp=p.xz;
    float fwT=max(length(fwidth(tp))*.7,1e-4), nearT=1.-smoothstep(.02,.18,fwT);
    float flute=0.96+0.06*sin(tp.x*34.0)*nearT;
    float course=1.-0.05*rbLine(fract(tp.y/0.34)-.5,.025,fwT)*nearT;
    float calmVar=0.99+0.02*rbH(floor(vec2(tp.x/0.19,tp.y/0.34)))*nearT;
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    vec3 warmClay=mix(outgoingLight,diffuseColor.rgb*lum,.88);
    outgoingLight=warmClay*flute*course*calmVar;
  `,{},NOISE);

  // Dark green pitched poolside pavilion ribbed roof (02.jpg)
  hk.shader(pavRoofGreen,"rb-pavroof-2",LOC+WALL+`
    float seam=rbLine(fract(p.x/.38)-.5,.028,fw)*(1.-smoothstep(.02,.15,fw))*.42;
    float k=(.90+.14*rbV(w*.8))*(1.-seam);
    outgoingLight*=k;
  `,{},NOISE);

  // Bold 45-degree diagonal interlocking diamond concrete block retaining wall (Finding #16, 04.jpg!)
  hk.shader(retainStone,"rb-diamond-wall-2",LOC+`
    vec2 dp=vec2(p.x,p.y*1.26);
    vec2 rot=vec2(dp.x+dp.y,dp.x-dp.y)*0.7071/0.66;
    vec2 cell=floor(rot), f=fract(rot);
    vec2 d=min(f,1.-f)*0.66;
    float fwD=max(length(fwidth(dp))*.7,1e-4), nearD=1.-smoothstep(.03,.28,fwD);
    float mortar=max(rbLine(d.x,.042,fwD),rbLine(d.y,.042,fwD))*nearD;
    // Crisp sunlit top bevel vs shaded bottom bevel on each diamond block
    float bevel=.94+.10*((f.x-f.y));
    float tone=.88+.20*rbH(cell)+.05*(rbV(dp*1.2)-.5);
    float grain=(rbH(floor(dp*95.))-.5)*.08*nearD;
    float topShadow=mix(.84,1.0,smoothstep(23.1,21.2,p.y));
    outgoingLight*=tone*bevel*(1.+grain)*(1.-.62*mortar)*topShadow;
  `,{},NOISE);

  // Sunken Fountain Courtyard: DARK weathered terracotta-rust diamond tiles inside muted grey granite bands (Finding #17, 09.jpg!)
  hk.shader(courtTile,"rb-courtyard-tile-2",`
    vec2 cp=hkPos.xz;
    vec2 rot=vec2(cp.x+cp.y,cp.x-cp.y)*0.7071/0.68;
    vec2 cell=floor(rot), f=fract(rot);
    vec2 d=min(f,1.-f)*0.68;
    float fwC=max(length(fwidth(cp))*.7,1e-4), nearC=1.-smoothstep(.01,.09,fwC);
    float isBand=1.-smoothstep(.055,.068+fwC,min(d.x,d.y));
    float grout=rbLine(min(d.x,d.y)-.062,.010,fwC)*nearC;
    vec3 terra=vec3(.27,.098,.054)*(.84+.26*rbH(cell)+.10*(rbV(cp*2.6)-.5));
    vec3 stone=vec3(.45,.435,.405)*(.90+.14*rbV(cp*3.4));
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    vec3 col=mix(terra,stone,isBand)*(1.-.36*grout);
    outgoingLight=col*lum;
  `,{},NOISE);

  // Rich mahogany-teak wood grain & vermilion Chinese bridge timber
  hk.shader(teakWood,"rb-teak-2",LOC+WALL+`
    float grain=.90+.16*rbV(vec2(w.x*2.8,w.y*16.))+near*.06*(rbH(floor(w*120.))-.5);
    outgoingLight*=grain;
  `,{},NOISE);
  hk.shader(bridgeRed,"rb-bridgered-2",LOC+WALL+`
    float grain=.90+.16*rbV(vec2(w.x*3.0,w.y*14.))+near*.05*(rbH(floor(w*100.))-.5);
    outgoingLight*=grain;
  `,{},NOISE);

  // Deep forest-green striped colonial canvas awnings
  hk.shader(awningGreen,"rb-awning-2",LOC+WALL+`
    float stripe=.88+.22*smoothstep(.44,.56,fract(p.x/0.26));
    float weave=.96+.07*rbV(w*14.);
    outgoingLight*=stripe*weave;
  `,{},NOISE);
  hk.weathered(marqueeWhite,0.6,2.2);
  hk.weathered(tentSand,0.6,2.6);

  // Flamed neutral granite forecourt setts & deep charcoal-grey speckled Verandah entrance stairs (#30, 07.jpg!)
  hk.shader(plazaStone,"rb-granite-pave-3",LOC+`
    vec2 gp=abs(n.y)>.65?p.xz:vec2(abs(n.x)>abs(n.z)?p.z:p.x,p.y);
    float fwP=max(length(fwidth(gp))*.7,1e-4), nearP=1.-smoothstep(.02,.18,fwP);
    float k=1.;
    bool isVerStair=(p.y>5.82 && p.y<10.2 && p.z>41.5 && p.z<49.5 && p.x>10.0 && p.x<26.5);
    if(abs(n.y)>.65 && p.y>5.2 && p.y<6.5 && p.z>41.5 && p.z<58.8 && p.x>(-16.0) && p.x<48.0){
      // Crisp interlocking European peacock-fan granite cobble setts across sunlit Verandah forecourt (07.jpg!)
      vec2 fanCell=vec2(floor(gp.x/2.0),floor(gp.y/1.6));
      vec2 fc=gp-vec2((fanCell.x+.5)*2.0,fanCell.y*1.6);
      float fr=length(fc), fa=atan(fc.y,fc.x);
      float ringD=min(fract(fr/0.15),1.-fract(fr/0.15))*0.15;
      float spokeD=min(fract(fa*max(fr,.25)/0.13),1.-fract(fa*max(fr,.25)/0.13))*0.13;
      float settGap=max(rbLine(ringD,.014,fwP),rbLine(spokeD,.014,fwP))*nearP;
      float settTone=.94+.22*rbH(vec2(floor(fr/0.15),floor(fa*7.))+fanCell*7.)+.06*(rbV(gp*.6)-.5);
      k=settTone*(1.-.46*settGap);
    } else if(isVerStair){
      // Deep neutral charcoal-grey flamed speckled granite steps matching 07.jpg (#414149, L ~27-30!)
      float speck=(rbH(floor(gp*26.))-.5)*.16*nearP+(rbH(floor(gp*58.))-.5)*.14*nearP;
      float wear=.95+.10*rbV(gp*.85);
      float seam=rbLine(fract(gp.x/1.25)-.5,.010,fwP)*nearP*.28;
      k=0.68*wear*(1.+speck)*(1.-seam);
      if(abs(n.y)<.45) k*=0.88;
    } else {
      // Flamed neutral-grey granite slabs in staggered courses
      vec2 sSize=vec2(.72,.48), sq=gp/sSize;
      sq.x+=mod(floor(sq.y),2.)*.5;
      vec2 sf=fract(sq), sd=min(sf,1.-sf)*sSize;
      float sj=max(rbLine(sd.x,.012,fwP),rbLine(sd.y,.012,fwP))*nearP;
      float sTone=.88+.16*rbH(floor(sq))+.05*(rbV(gp*.45)-.5);
      k=sTone*(1.-.40*sj);
    }
    k*=1.+nearP*.09*(rbH(floor(gp*48.))-.5);
    // Neutral granite color-hold keeping slight cool-slate balance matching #414149 (ZERO green or cyan cast!)
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    vec3 stairTint=isVerStair?vec3(.96,.96,1.03):vec3(1.0);
    vec3 neutralLit=mix(outgoingLight,diffuseColor.rgb*stairTint*lum,isVerStair?.78:.52);
    outgoingLight=neutralLit*k;
  `,{},NOISE);

  // Warm sandstone swimming pool deck tiles (Finding #22, 02.jpg!)
  hk.shader(poolDeckMat,"rb-pooldeck-2",LOC+`
    vec2 gp=p.xz;
    float fwP=max(length(fwidth(gp))*.7,1e-4), nearP=1.-smoothstep(.01,.08,fwP);
    vec2 sSize=vec2(.65,.65), sq=gp/sSize, sf=fract(sq), sd=min(sf,1.-sf)*sSize;
    float sj=max(rbLine(sd.x,.011,fwP),rbLine(sd.y,.011,fwP))*nearP;
    float tone=.90+.16*rbH(floor(sq))+.05*(rbV(gp*.8)-.5);
    outgoingLight*=tone*(1.-.36*sj);
  `,{},NOISE);

  // Worn dark-grey asphalt inside car park drive-in (Finding #13, 06.jpg!)
  hk.shader(carParkFloorMat,"rb-cpfloor-2",LOC+`
    vec2 ap=p.xz;
    float fwA=max(length(fwidth(ap))*.7,1e-4), nearA=1.-smoothstep(.01,.08,fwA);
    float grit=(rbH(floor(ap*120.))-.5)*.14*nearA;
    float wear=.88+.18*rbV(ap*.45)-.10*rbV(ap*1.9);
    // Darken gently deeper inside garage while keeping warm receding column depth readable under occlusion (06.jpg!)
    float depthFade=mix(.60,1.0,smoothstep(38.0,51.0,p.z));
    outgoingLight*=wear*(1.+grit)*depthFade;
  `,{},NOISE);

  hk.masonry(roofDeck,2.2,2.2,1);

  // 4. DEEP NATURAL FRONT LAWN & HIGH-FREQUENCY SUBTROPICAL FOREST FLOOR (Findings #20, #22, #24!)
  hk.shader(lawnGreen,"rb-lawn-3",`
    vec2 lp=hkPos.xz;
    float fwL=max(length(fwidth(lp))*.7,1e-4), nearL=1.-smoothstep(.02,.25,fwL);
    float stripe=.94+.10*sin((lp.x*0.98-lp.y*0.18)*1.50);
    float patch1=rbV(lp*.22), patch2=rbV(lp*.95+11.3);
    float blades=(rbH(floor(lp*14.))-.5)*.22*nearL+(rbV(lp*4.2)-.5)*.16*nearL;
    vec3 deepGrass=vec3(.036,.098,.022), lushGrass=vec3(.084,.172,.040);
    vec3 c=mix(deepGrass,lushGrass,clamp(patch1*.55+patch2*.45,0.,1.))*stripe*(1.+blades);
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=c*lum;
  `,{},NOISE);

  // Smooth true-triplanar subtropical forest floor shader (#43 — ZERO vertical stretching or UV seams on steep slopes!)
  //   (A) hillGreen (SOLID OPAQUE elevated Violet Hill & inner ground -> site no floor = 0, full occlusion & shadows!)
  //   (B) hillSkirtMat (flat ground-level outer organic apron smoothly fading into dark basemap with matching shadows!)
  const isMapExt=(detail==="mapExterior");
  const hillBody=LOC+`
      vec3 triW=pow(abs(n),vec3(3.0));
      triW/=(triW.x+triW.y+triW.z+1e-4);
      vec2 uvY=p.xz, uvZ=p.xy, uvX=p.zy;
      float fwH=max(length(fwidth(p))*.65,1e-4), nearH=1.-smoothstep(.02,.22,fwH);
      float broad=rbV(uvY*.09)*triW.y + rbV(uvZ*.09)*triW.z + rbV(uvX*.09)*triW.x;
      float mid=rbV(uvY*.42+4.7)*triW.y + rbV(uvZ*.42+4.7)*triW.z + rbV(uvX*.42+4.7)*triW.x;
      float fine=rbV(uvY*2.4+9.1)*triW.y + rbV(uvZ*2.4+9.1)*triW.z + rbV(uvX*2.4+9.1)*triW.x;
      float micro=rbV(uvY*8.5)*triW.y + rbV(uvZ*8.5)*triW.z + rbV(uvX*8.5)*triW.x;
      float detailV=rbV(uvY*22.0+3.7)*triW.y + rbV(uvZ*22.0+3.7)*triW.z + rbV(uvX*22.0+3.7)*triW.x;
      vec3 deepWood=vec3(.022,.062,.018);
      vec3 fernMoss=vec3(.048,.112,.030);
      vec3 lushBush=vec3(.065,.138,.036);
      vec3 rockOutcrop=vec3(.112,.110,.098)*(.78+.34*fine+.18*(detailV-.5)*nearH);
      vec3 veg=mix(deepWood,fernMoss,clamp(broad*.45+mid*.35+fine*.20,0.,1.));
      veg=mix(veg,lushBush,smoothstep(.54,.84,mid*.6+fine*.4)*.45);
      // Keep wooded hillside lush mossy green on gentle/moderate slopes; show crisp granite rock only on very steep patches!
      float steep=1.-smoothstep(.35,.68,abs(n.y));
      float rockMask=clamp(steep*.38*smoothstep(.36,.78,broad*.5+mid*.5),0.,0.42);
      vec3 c=mix(veg,rockOutcrop,rockMask);
      c*=.86+.22*micro+.16*(detailV-.5)*nearH;
      float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
      vec3 lit=c*lum;`;
  hillGreen.transparent=false;
  hillGreen.depthWrite=true;
  hk.shader(hillGreen,"rb-hillside-opaque-6",hillBody+`outgoingLight=lit;`,{},NOISE);

  hillSkirtMat.transparent=true;
  hillSkirtMat.depthWrite=false;
  {
    const prevKey="rb-hillside-skirt-6-"+(isMapExt?"atlas":"viewer");
    hk.shader(hillSkirtMat,prevKey,hillBody+`
      ${isMapExt?`
        float ef=pow(smoothstep(0.0,0.96,vRbFade),1.35);
        outgoingLight=mix(vec3(.014,.032,.041),lit,ef);
        diffuseColor.a*=smoothstep(0.0,0.82,vRbFade);
      `:`
        outgoingLight=lit;
        diffuseColor.a*=smoothstep(0.0,0.52,vRbFade);
      `}
      if(diffuseColor.a<0.01) discard;
    `,{},NOISE+"\nvarying float vRbFade;");
    const oldSkirtCompile=hillSkirtMat.onBeforeCompile;
    hillSkirtMat.onBeforeCompile=(s,r)=>{
      oldSkirtCompile(s,r);
      s.vertexShader="attribute float aFade;varying float vRbFade;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvRbFade=aFade;");
    };
    hillSkirtMat.customProgramCacheKey=()=>prevKey+"-afade";
  }

  hk.shader(soilDark,"rb-soil-2",`
    vec2 sp=hkPos.xz;
    float k=.84+.28*rbV(sp*3.4)+.14*(rbH(floor(sp*48.))-.5);
    outgoingLight*=k;
  `,{},NOISE);

  // 5. DEEP AZURE POOL WATER GRADIENT, REFLECTIVE KOI POND & TENNIS COURTS (Findings #19 & #22!)
  hk.shader(poolWater,"rb-pool-2",`
    vec2 wp=hkPos.xz;
    float dist=length((wp-vec2((-27.0),(-12.5)))*vec2(.042,.085));
    float caustic=.86+.22*sin(wp.x*2.6+sin(wp.y*2.1))*cos(wp.y*2.4-wp.x*.9)+.08*rbV(wp*5.2);
    vec3 shallowCol=vec3(.06,.42,.64), deepCol=vec3(.02,.18,.38);
    vec3 col=mix(deepCol,shallowCol,clamp(dist,0.,1.))*caustic;
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=col*clamp(lum,.45,1.05);
  `,{},NOISE);

  // Glossy dark mirror-emerald Chinese Garden koi stream with subtle canopy/sky Fresnel reflection & gliding koi (#42, 12.jpg!)
  hk.shader(koiPondMat,"rb-koipond-4",LOC+`
    vec2 kp=hkPos.xz;
    vec3 V=normalize(vViewPosition);
    vec3 N=normalize(normal);
    float w1=sin(kp.x*5.2+kp.y*3.6)*cos(kp.y*4.8-kp.x*2.8);
    float w2=sin(kp.x*13.0-kp.y*9.5)*0.45;
    float rip=w1*0.65+w2*0.35;
    vec3 Np=normalize(N+vec3(rip*0.09,0.,(rbV(kp*7.5)-.5)*0.09));
    float ndv=clamp(dot(Np,V),0.,1.);
    float fres=pow(1.-ndv,3.2);
    // Deep mirror-dark emerald-charcoal water matching 12.jpg left (reflecting dark canopy + dappled sky streaks!)
    vec3 deepBed=mix(vec3(.005,.012,.007),vec3(.014,.024,.014),rbV(kp*2.2));
    float canopyGap=smoothstep(.48,.84,rbV(kp*vec2(.38,.55)+vec2(1.4,2.8)));
    vec3 reflCol=mix(vec3(.022,.050,.020),vec3(.22,.28,.30),canopyGap);
    // Crisp narrow specular ripple glints + clear subtle orange-white koi silhouettes gliding beneath surface
    float glint=pow(smoothstep(.68,.99,rip*.5+.5),5.0)*0.30;
    vec2 kc=floor(kp*1.45), kf=fract(kp*1.45)-.5;
    float hasKoi=step(.84,rbH(kc+7.3));
    float koiBody=exp(-(kf.x*kf.x*55.+kf.y*kf.y*160.));
    vec3 koiCol=mix(vec3(.78,.24,.05),vec3(.88,.82,.70),step(.58,rbH(kc+19.1)));
    vec3 baseWater=mix(deepBed,koiCol,hasKoi*koiBody*.62);
    vec3 waterCol=mix(baseWater,reflCol,clamp(0.14+0.62*fres,0.,0.76))+vec3(glint*0.85,glint*0.92,glint);
    outgoingLight=waterCol+outgoingLight*0.32;
  `,{},NOISE);

  // Deep dark reflective Fountain Courtyard basin water with gentle concentric ripples (#41, 09.jpg!)
  hk.shader(fountainWaterMat,"rb-fountainwater-1",LOC+`
    vec2 fp=hkPos.xz-vec2(18.05,18.75);
    float r=length(fp);
    float ring=.92+.14*sin(r*26.0);
    vec3 V=normalize(vViewPosition);
    float fres=pow(1.-clamp(dot(normalize(normal),V),0.,1.),2.8);
    vec3 deep=vec3(.022,.052,.040)*ring;
    vec3 sky=vec3(.32,.42,.46);
    outgoingLight=mix(deep,sky,0.16+0.55*fres)+outgoingLight*0.35;
  `,{},NOISE);

  const tennisTex=hk.canvas(256,512,(c,w,h)=>{
    c.fillStyle="#2a5e73"; c.fillRect(0,0,w,h);
    c.fillStyle="#357389"; c.fillRect(34,58,w-68,h-116);
    c.strokeStyle="#eef4f6"; c.lineWidth=5;
    c.strokeRect(34,58,w-68,h-116);
    c.strokeRect(56,58,w-112,h-116);
    c.beginPath(); c.moveTo(56,154); c.lineTo(w-56,154); c.stroke();
    c.beginPath(); c.moveTo(56,h-154); c.lineTo(w-56,h-154); c.stroke();
    c.beginPath(); c.moveTo(w/2,154); c.lineTo(w/2,h-154); c.stroke();
    c.strokeStyle="#ffffff"; c.lineWidth=4;
    c.beginPath(); c.moveTo(22,h/2); c.lineTo(w-22,h/2); c.stroke();
  });
  tennisBlue.map=tennisTex; tennisBlue.color.set(0xffffff); tennisBlue.needsUpdate=true;

  // 6. OFFICIAL HK_PROPS.roadside & street MATERIALS FOR REPULSE BAY ROAD + FULL 3-SIDE DUSK-BLEND FEATHERING!
  const roadHelper=window.HK_PROPS.roadside({hk,group:kit.ground,seed:"repulse-bay-surf"});
  const wornAsphalt=roadHelper.asphalt({along:"x",tone:1.00,lane:3.4});
  function featherRoadMat(baseMat,key){
    const m=baseMat.clone();
    const prev=baseMat.onBeforeCompile;
    m.transparent=true;
    m.depthWrite=false;
    m.customProgramCacheKey=()=>(baseMat.customProgramCacheKey?baseMat.customProgramCacheKey():"std")+"-rbfade3-"+key+(isMapExt?"-a":"-v");
    m.onBeforeCompile=s=>{
      if(prev) prev(s);
      s.vertexShader="attribute float aFade;varying float vRbFade;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvRbFade=aFade;");
      s.fragmentShader="varying float vRbFade;\n"+s.fragmentShader.replace("#include <opaque_fragment>",`
        ${isMapExt?`
          outgoingLight=mix(vec3(.014,.032,.041),outgoingLight,smoothstep(0.0,0.72,vRbFade));
          diffuseColor.a*=smoothstep(0.0,0.52,vRbFade);
        `:`
          diffuseColor.a*=smoothstep(0.0,0.42,vRbFade);
        `}
        #include <opaque_fragment>
      `);
    };
    return m;
  }
  const roadFadeMat=featherRoadMat(wornAsphalt,"asphalt");
  const walkFadeMat=featherRoadMat(street.paving(0x9a978e,[0.55,0.45],1),"walk");
  for(const rm of roadMeshes) rm.material=roadFadeMat;
  for(const wm of walkMeshes) wm.material=walkFadeMat;

  // 7. OFFICIAL HK_PROPS.weather ON FLAT COLONIAL MASONRY, STUCCO, RETAINING WALLS & COVERED PAVING!
  //    Calibrated for realistic roughcast plaster weathering (#30), calm uniform terracotta roof (#29) & crisp rear concrete (#40).
  const aged=window.HK_PROPS.weather({hk,ground:0,seed:"repulse-bay"});
  aged(colCream,"plaster",{runs:0.28,foot:0.28,broad:0.12,grain:0.26,patch:0.06,top:0.28,hold:0.88});
  aged(colTrim,"plaster",{runs:0.16,foot:0.16,broad:0.05,patch:0.02,top:0.24,hold:0.84});
  aged(colGrey,"stone",{runs:0.18,foot:0.22,broad:0.07,top:0.28,hold:0.84});
  aged(streetAshlar,"stone",{runs:0.28,foot:0.34,broad:0.09,top:0.30,hold:0.86});
  aged(retainStone,"concrete",{runs:0.26,foot:0.24,broad:0.08,top:0.30,hold:0.85});
  aged(waveShade,"concrete",{runs:0.10,foot:0.12,broad:0.03,top:0.18,hold:0.84});
  aged(roofDeck,"tile",{broad:0.12,top:0.42,hold:0.85});
  aged(plazaStone,"shade");
  aged(courtTile,"shade");
  aged(poolDeckMat,"shade");
  onFinish.push(()=>{
    rooms.finish(kit.root,{join:0.18});
    aged.finish(kit.root);
  });
};
