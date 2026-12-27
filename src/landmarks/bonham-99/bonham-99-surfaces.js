// What the surfaces of 99 Bonham give back: glass, anodised panels, ribs and mosaic all live from the street
// opposite. It is computed, without a picture: rows of buildings across the way, met by the reflected ray, so
// that they shift as one walks. Buildings are of a kind with the photographs, not portraits of real neighbours.
window.Bonham99Surfaces=({T,hk,M,K})=>{
  const day={value:new T.Color(1,1,1)};
  const TOWN=`
    float bHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float bWave(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bHash(i),bHash(i+vec2(1.,0.)),f.x),mix(bHash(i+vec2(0.,1.)),bHash(i+1.),f.x),f.y);}
    // p: a point of the wall, n: the way it faces, r: the reflected ray, all in the model's metres; soft: blur in metres.
    vec3 bTown(vec3 p,vec3 n,vec3 r,float soft){
      vec3 t=vec3(n.z,0.,-n.x);float ahead=max(dot(r,n),.05),side=dot(r,t)/ahead,up=r.y/ahead,along=dot(p,t);
      vec3 c=mix(vec3(.74,.86,.92),vec3(.36,.56,.70),smoothstep(0.,.95,r.y));
      for(int i=2;i>=0;i--){
        float k=float(i),D=i==0?13.:i==1?36.:85.,W=i==0?10.:i==1?19.:31.,s=along+side*D,y=p.y+up*D;
        float cell=floor(s/W+k*.37),f=s-(cell-k*.37)*W,a=bHash(vec2(cell,k*7.+n.x*3.)),b=bHash(vec2(cell+.5,31.+k*3.));
        float high=i==0?15.+24.*a*a:i==1?30.+100.*a:60.+125.*a,wide=W*(i==0?1.:.62+.3*b),w=soft*(1.+D*.05);
        float in_=smoothstep(w,-w,y-high)*(i==0?1.:smoothstep(-w,w,f)*smoothstep(-w,w,wide-f));
        // The nearest row is old rendered fronts, the towers stand behind it.
        vec3 wall=i==0?mix(vec3(.17,.18,.19),vec3(.42,.41,.38),b):b<.5?vec3(.17,.33,.36):b<.7?vec3(.50,.58,.61):b<.85?vec3(.17,.21,.26):vec3(.40,.38,.34);
        vec2 g=abs(fract(vec2(f/(b<.5?1.45:2.1),y/3.2))-.5);float fine=1.-smoothstep(.25,.9,w);
        float pane=smoothstep(.40,.34,g.x)*smoothstep(.34,.28,g.y);
        wall*=mix(.96,mix(1.10,.86,pane),fine);
        if(i==0){wall=mix(wall,wall*.5,smoothstep(4.6+w,4.2-w,y));wall=mix(wall,vec3(.24,.235,.23),smoothstep(w*.5,-w*.5,y));}
        c=mix(c,wall,in_);
      }
      return c;
    }
    uniform vec3 bEye,bDay;uniform bool bAtlas;
  `;
  const VIEW=`
    vec3 bn=inverseTransformDirection(normal,viewMatrix);
    vec3 bv=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(bAtlas?bEye:cameraPosition));
    vec3 sn=normalize((hkLocal*vec4(bn,0.)).xyz),sv=normalize((hkLocal*vec4(bv,0.)).xyz),sr=reflect(sv,sn);
    vec2 bp=vec2(abs(sn.x)>abs(sn.z)?hkPos.z:hkPos.x,hkPos.y);float bpx=max(length(fwidth(bp)),.0005),bgraze=pow(1.-min(1.,abs(dot(sn,sv))),3.);
  `;
  const own=(more={})=>({bEye:{value:hk.view.eye},bAtlas:hk.view.onMap,bDay:day,...more}),LOCAL="uniform mat4 hkLocal;";

  // ---- Glass. Every pane leans a little its own way and is not quite flat, which bends what it mirrors.
  const GLASS=(share,ground,pitch,bend=.014)=>`{
    vec2 q=bp/vec2(${pitch}),id=floor(q);float still=1.-smoothstep(.15,.6,max(bpx/1.8,0.));
    vec2 lean=(vec2(bHash(id),bHash(id+9.))-.5)*.03;
    vec2 wave=vec2(bWave(bp*vec2(1.1,2.3)+id*7.)-.5,bWave(bp*vec2(1.7,1.2)+id*5.+20.)-.5)*${bend};
    vec3 along=vec3(sn.z,0.,-sn.x),r=normalize(sr+(along*(lean.x+wave.x)+vec3(0.,lean.y+wave.y,0.))*still);
    vec3 seen=bTown(hkPos,sn,r,.12+bpx*1.6)*vec3(.76,.91,.97);seen=mix(seen,vec3(.17,.235,.27)*(.8+.4*bHash(id+3.)),.62*smoothstep(-.02,-.5,sr.y));
    float k=clamp(${share}+.42*bgraze,0.,.94);
    ${ground}
  }`;
  const under=`k*=mix(.22,1.,bDay.r);outgoingLight=mix(outgoingLight,seen*bDay,k);`;
  const spandrel=()=>hk.shader(M.spandrel,"bonham-99-spandrel",VIEW+GLASS(".56","seen*=.74;"+under,"1.78,3.219"),own(),TOWN+LOCAL);
  spandrel();
  // The distant model has no rooms: a pane is its own colour under the reflection.
  hk.shader(M.pane,"bonham-99-pane",VIEW+GLASS(".62",under,"1.78,3.219"),own(),TOWN+LOCAL);
  hk.shader(M.black,"bonham-99-black",VIEW+GLASS(".07","seen=vec3(dot(seen,vec3(.33)));"+under,"9.,3.",.012),own(),TOWN+LOCAL);

  // ---- Anodised metal. Upright, it gives back sky where one looks up at it and the brick street where one looks
  // level: silver at the top of the front, warmer and darker at the foot (both photographs, 2020 and 2025).
  // kind: 0 flat panel, 1 ribbed, 2 ribbed with a louvre behind, 3 reveal, 4 ribbed screen set back, 5 its open part.
  const metal=(m,kind)=>hk.shader(m,"bonham-99-metal-"+kind,VIEW+`{
    float up=smoothstep(.10,.70,sr.y);
    vec3 glow=mix(vec3(.25,.225,.212),vec3(.60,.625,.64),up);
    glow*=.97+.06*bWave(bp*vec2(.35,.22)+3.);
    ${kind===0?`
      // Satin sheet: bright only where it looks well up into the strip of sky, and brighter towards the east end,
      // where the street opens; a slow sheen crosses each sheet.
      float climb=smoothstep(.12,.80,sr.y);
      glow=mix(vec3(.205,.205,.203),vec3(.565,.585,.60),climb*climb*.55+climb*.45);
      glow*=mix(.84,1.04,smoothstep(-5.5,2.5,hkPos.x))*(.90+.20*bWave(vec2(hkPos.x*.8+sr.x*2.,hkPos.y*.13+5.)));`:""}
    ${kind===3?"glow=mix(vec3(.13,.125,.115),vec3(.185,.18,.175),smoothstep(1.,8.,hkPos.y));":""}
    ${kind>3?`
      // Set back under a lintel: near the top the reflected ray meets the soffit, not the sky.
      float reach=hkPos.y+1.35*max(sr.y,0.)/max(sr.z,.25);
      glow*=mix(.26,1.,smoothstep(.2,-1.9,reach-12.85))*mix(.74,1.,smoothstep(4.4,7.5,hkPos.y));`:""}
    vec3 c=mix(outgoingLight,glow,sn.z>.5||${kind===3}?${kind>3?".9":".8"}:.6);
    ${kind===3?"":"if(sn.z<.5&&hkPos.z>6.62&&hkPos.y<13.)c*=.22;   // the sides of a joint"}
    ${[0,3].includes(kind)?"":`if(sn.z>.5){
      // Ribs 34 mm wide at 57 mm, 34 mm deep. Within a groove the ray is followed to its side or its floor; from
      // farther off the pattern is averaged over the pixel, so nothing beats against the grid of the screen.
      float P=.057,G=${kind===2||kind===5?".52":".4"},x=hkPos.x/P,w=max(1.2*fwidth(x),.002),lo=x-.5*w,hi=x+.5*w;
      float cover=clamp((floor(hi)*G+min(fract(hi),G)-floor(lo)*G-min(fract(lo),G))/w,0.,1.);cover=mix(cover,G,smoothstep(.48,.66,w));
      float slant=abs(sv.x)/max(abs(sv.z),.05),u=fract(x)*P,wide=G*P,dist=clamp(sv.x>0.?wide-u:u,0.,wide),deep=dist/max(slant,.001);
      float near=1.-smoothstep(.10,.30,w),open=clamp(1.-.034*slant/wide,0.,1.);
      float floor_=${kind===5?".03":kind===2?".07":".24"};
      ${kind===2?"floor_+=.22*(1.-smoothstep(.10,.16,abs(fract(hkPos.y/.05)-.5)))*(1.-smoothstep(.01,.03,bpx));":""}
      float exact=deep<.034?${kind===2||kind===5?"mix(.26,.07,deep/.034)":"mix(.55,.30,deep/.034)"}:floor_,mean=mix(${kind===2||kind===5?".13":".42"},floor_,open);
      c*=mix(1.,mix(mean,exact,near),cover);
    }`}
    outgoingLight=c*bDay;
  }`,own(),TOWN+LOCAL);
  metal(M.metal,0);metal(M.ribbed,1);metal(M.louvre,2);metal(M.reveal,3);metal(M.screen,4);metal(M.grille,5);
  // Mirror-polished steel: the street in narrow bright and dark bands.
  hk.shader(M.steel,"bonham-99-steel",VIEW+`{
    float bend=(bWave(bp*vec2(9.,1.3))-.5)*.34;vec3 r=normalize(sr+vec3(bend,bend*.6,0.));
    vec3 seen=bTown(hkPos,sn,r,.25+bpx);float l=dot(seen,vec3(.3,.55,.15));
    outgoingLight=mix(outgoingLight*.5,mix(vec3(l),seen,.45)*(.22+1.15*smoothstep(.12,.62,l))+.03,.86)*bDay;
  }`,own(),TOWN+LOCAL);

  // ---- Mirror-finish stoneware mosaic, 95 by 45 mm (the architects' words; it is not metal). The tiler's hand
  // leaves a ripple that runs over many tiles, so the town in it is drawn out into soft upright streaks.
  hk.shader(M.mosaic,"bonham-99-mosaic",VIEW+`{
    vec2 q=bp/vec2(.095,.045);float fw=max(fwidth(q.x),fwidth(q.y)),near=1.-smoothstep(.18,.6,fw);
    float broad=1.-smoothstep(.06,.5,bpx);
    vec2 ripple=(vec2(bWave(bp*vec2(3.1,.8)),bWave(bp*vec2(4.3,1.1)+40.))-.5)*.14+(vec2(bWave(bp*vec2(12.,3.5)+9.),bWave(bp*vec2(14.,5.)+70.))-.5)*.07*broad;
    vec2 id=floor(q);ripple+=(vec2(bHash(id),bHash(id+17.))-.5)*.025*near;
    vec3 r=normalize(sr+vec3(sn.z,0.,-sn.x)*ripple.x+vec3(0.,ripple.y,0.));
    // Only the soft outline of the town survives: sky above, darker below, the more so low down in the street.
    float ahead=max(dot(r,sn),.08),line=dot(hkPos,vec3(sn.z,0.,-sn.x))+dot(r,vec3(sn.z,0.,-sn.x))/ahead*30.;
    float roofs=26.+44.*bWave(vec2(line*.055,sn.x*3.+5.)),y=hkPos.y+r.y/ahead*30.;
    vec3 sky=mix(vec3(.52,.55,.62),vec3(.18,.23,.33),smoothstep(-.05,.95,r.y)),town=vec3(.17,.185,.215)*(.8+.5*bWave(vec2(line*.13,y*.05)));
    vec3 back=mix(town,sky,smoothstep(-9.,11.,y-roofs));
    float wall=step(abs(sn.y),.6);
    outgoingLight=mix(outgoingLight*mix(vec3(1.),bDay,.7),back*bDay,(.50+.4*bgraze)*wall);
    vec2 f=abs(fract(q)-.5);outgoingLight*=1.-.3*max(smoothstep(.46,.5,f.x),smoothstep(.43,.5,f.y))*near;
    float d=abs(fract((hkPos.y-bJoint.y)/bJoint.x+.5)-.5)*bJoint.x,w=max(fwidth(hkPos.y),.004);
    outgoingLight*=1.-.62*(1.-smoothstep(.02,.02+w,d))*min(1.,.04/w)*wall;
  }`,own({bJoint:{value:new T.Vector2(K.joint,K.firstJoint)}}),TOWN+LOCAL+"uniform vec2 bJoint;");
  // Party walls that the neighbours hide. Inferred: cast concrete, lift by lift, with old runs.
  hk.shader(M.party,"bonham-99-party",VIEW+`{
    float lift=abs(fract(hkPos.y/1.35)-.5)*1.35,w=bpx;
    float stain=bWave(bp*vec2(2.4,.16))*.6+bWave(bp*vec2(.5,.5)+8.)*.4;
    outgoingLight*=(.80+.34*stain)*(1.-.28*(1.-smoothstep(.008,.012+w,lift))*min(1.,.02/w))*(1.-.22*smoothstep(1.6,0.,hkPos.y));
  }`,own(),TOWN+LOCAL);
  // Grey stone at the threshold: streaks along the slabs, jointed.
  hk.shader(M.stone,"bonham-99-stone",VIEW+`{
    vec2 g=hkPos.xz;float w=max(length(fwidth(g)),.001),joint=abs(fract((g.x+3.48)/1.493+.5)-.5)*1.493;
    float grain=bWave(g*vec2(1.6,34.))*.6+bWave(g*vec2(5.,90.)+7.)*.4;
    outgoingLight*=(.84+.3*mix(.5,grain,1.-smoothstep(.02,.08,w)))*(.94+.12*bWave(g*1.7))*(1.-.55*(1.-smoothstep(.003,.005+w,joint))*min(1.,.012/w));
  }`,own(),TOWN+LOCAL);

  // At the doors one meets the ground floor opposite: shutters, piers and lit shops in bays, the road before them.
  const SHOPS=`{
    float ahead=max(dot(r,sn),.05),x=hkPos.x+r.x/ahead*13.,y=hkPos.y+r.y/ahead*13.,w=.03+bpx,bay=floor(x/3.3),f=fract(x/3.3)*3.3,a=bHash(vec2(bay,5.));
    vec3 shop=a<.4?vec3(.15,.155,.16)*(.93+.12*step(.5,fract(y/.24))):a<.7?mix(vec3(.05,.06,.065),vec3(.36,.31,.23),smoothstep(.75-w,.75+w,y)*smoothstep(2.7+w,2.7-w,y)*(.45+.55*bHash(vec2(floor(f/.55),floor(y/.65)+bay)))):vec3(.07,.085,.09);
    float pier=smoothstep(.42+w,.42-w,f),sign=smoothstep(3.15-w,3.15+w,y);
    shop=mix(shop,vec3(.40,.39,.36),pier);shop=mix(shop,mix(vec3(.12,.13,.14),vec3(.42,.40,.35),bHash(vec2(bay,8.))),sign);
    seen=mix(seen,shop,smoothstep(-w,w,y)*smoothstep(4.4+w,4.4-w,y));
  }`;
  return {
    day,
    // Close model: rooms behind the panes give way to the same reflection, stronger towards grazing.
    overRooms(m){
      const compile=m.onBeforeCompile,key=m.customProgramCacheKey();
      m.onBeforeCompile=(s,r)=>{compile.call(m,s,r);s.uniforms.rDay={value:0};Object.assign(s.uniforms,own());
        s.fragmentShader=TOWN+s.fragmentShader.replace("#include <opaque_fragment>",VIEW+GLASS(".62",under,"1.78,3.219")+"\n#include <opaque_fragment>");};
      m.customProgramCacheKey=()=>key+"-bonham-99";
    },
    // Glass one looks through: the reflection covers what is behind by as much as it is bright.
    clear(m){hk.shader(m,"bonham-99-clear",VIEW+GLASS(".40",SHOPS+"k*=mix(.3,1.,bDay.r);float a=mix(diffuseColor.a,1.,k);outgoingLight=(outgoingLight*diffuseColor.a*(1.-k)+seen*.8*bDay*k)/a;diffuseColor.a=a;","9.,9.",.004),own(),TOWN+LOCAL);}
  };
};
