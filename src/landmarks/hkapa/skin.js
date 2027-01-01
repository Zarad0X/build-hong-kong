// What the walls are made of, worked out in metres in the shader: no pictures, and each pattern settles to its mean when it is
// finer than a pixel. Every wall counts along its own face, so walls at 45° are laid as truly as square ones.
//
//   tile    the 1985 buildings: narrow unglazed tiles set upright, 45 × 240 mm, every column broken at its own height; panels
//           parted by a level joint at each floor. Read beside the 190 mm glass blocks of the stairs (2022-11) and over the drive (2019-03).
//   render  the annex of 2018: smooth coat with black sealed joints (2022-11)
//   seam    metal sheets with upright seams;  block  squares on a wall: glass blocks, the tiled risers (`run`: height to width, difference from one to the next);
//    slats  the red-brown ceiling of the drive;  pave  small mixed slabs of the terrace
(()=>{
  const S=window.HKAPA=window.HKAPA||{},SIZE=18;
  const DECL="uniform mat4 hkLocal;uniform float hkLv["+SIZE+"];uniform vec2 hkAt["+SIZE+"];uniform vec4 hkMade;uniform vec3 hkGap;"+`
    float hkSoft(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec3 k=vec3(.1031,.103,.0973);
      #define HKN(q) fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453)
      return mix(mix(HKN(i),HKN(i+vec2(1,0)),f.x),mix(HKN(i+vec2(0,1)),HKN(i+vec2(1,1)),f.x),f.y);}
    float hkRule(float d,float w,float p){return clamp((w*.5+p*.5-abs(d))/p,0.,1.)*min(1.,w/p);}
  `;
  const FACE=`vec3 ln=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);
    vec2 tg=abs(ln.y)>.8?vec2(.7071,-.7071):normalize(vec2(-ln.z,ln.x));float u=dot(hkPos.xz,tg),y=hkPos.y,pu=max(fwidth(u),1e-4),py=max(fwidth(y),1e-4),line=0.;vec3 tone=vec3(1.);`;
  const JOINTS=`if(abs(ln.y)<.8){for(int i=0;i<${SIZE};i++){line=max(line,hkRule(y-hkLv[i],max(hkMade.x,min(.6*py,.06)),py));vec2 q=hkPos.xz-hkAt[i];if(abs(dot(q,ln.xz))<.5)line=max(line,.8*hkRule(dot(q,tg),max(hkMade.x,min(.5*pu,.05)),pu));}}`;
  const BODY={
    tile:`if(abs(ln.y)<.8){
        float c=floor(u/.045),off=hkNoise(vec2(c,7.)),v=y/.24+off,near=1.-smoothstep(.008,.03,max(pu,py));vec2 f=vec2(fract(u/.045)*.045,fract(v)*.24);
        // Grout has gone from the joints in drifts: there they are dark, elsewhere hardly to be seen.
        float lost=smoothstep(.48,.8,hkSoft(vec2(u*.9,y*.45))*.6+hkSoft(vec2(u*5.,y*1.6)+9.)*.4),j=max(hkRule(f.x-.0225-.0225*sign(f.x-.0225),.0035,pu),hkRule(f.y-.12-.12*sign(f.y-.12),.0035,py));
        tone*=1.+near*.11*(hkNoise(vec2(c,floor(v)))-.5)-j*(.16+.5*lost);
        tone*=1.+.10*(hkSoft(vec2(u*7.,y*.5))-.5)*(1.-smoothstep(.05,.3,pu))+.05*(hkSoft(vec2(u*1.9,y*.16)+31.)-.5);
        tone*=mix(vec3(1.018,.995,.985),vec3(.985,1.,1.008),hkSoft(vec2(u*.35,y*.22)+4.));
      }`+JOINTS,
    render:`float near=1.-smoothstep(.01,.05,pu);tone*=1.+near*.07*(hkSoft(vec2(u,y)*85.)-.5)+.045*(hkSoft(vec2(u*.5,y*.3)+5.)-.5)+.04*(hkSoft(vec2(u*6.,y*.25))-.5);`+JOINTS,
    seam:`float s=(abs(ln.y)>.8?dot(hkPos.xz,hkMade.zw):u)/hkMade.y,w=max(fwidth(s),1e-4),f=fract(s)-.5;line=.55*hkRule(f,hkMade.x/hkMade.y,w);tone*=1.+.10*(hkNoise(vec2(floor(s),3.))-.5)*(1.-smoothstep(.3,.9,w))+.10*(hkSoft(hkPos.xz*.35)-.5)+.06*smoothstep(-.5,.5,f)*(1.-smoothstep(.2,.6,w));`,
    slats:`float s=dot(hkPos.xz,vec2(.7071,-.7071))/.15,w=max(fwidth(s),1e-4);line=hkRule(fract(s)-.5,.2,w);tone*=1.+.22*(hkNoise(vec2(floor(s),floor(dot(hkPos.xz,vec2(.7071))/2.4+hkNoise(vec2(floor(s),1.)))))-.5)*(1.-smoothstep(.3,.9,w));`,
    block:`if(abs(ln.y)<.8){vec2 q=vec2(u/hkMade.y,y/(hkMade.y*hkMade.z)),b=fract(q)-.5,w=max(fwidth(q),vec2(1e-4));line=.8*max(hkRule(abs(b.x)-.5,hkMade.x/hkMade.y,w.x),hkRule(abs(b.y)-.5,hkMade.x/hkMade.y,w.y));tone*=1.+(.5*hkMade.w)*(hkNoise(floor(q))-.5)*(1.-smoothstep(.3,1.,w.x))-.25*hkMade.w*hkSoft(vec2(u,y)*9.)*(1.-smoothstep(.3,1.,w.x));}`,
    glass:`if(abs(ln.y)<.8){vec2 q=vec2(u,y)/hkMade.y,b=fract(q)-.5,w=max(fwidth(q),vec2(1e-4)),i=floor(q);line=max(hkRule(abs(b.x)-.5,hkMade.x/hkMade.y,w.x),hkRule(abs(b.y)-.5,hkMade.x/hkMade.y,w.y));
      float wave=hkSoft(vec2(u*16.+hkNoise(i)*9.,y*11.+u*9.));tone=mix(vec3(.10,.12,.12),vec3(.34,.40,.45),hkNoise(i+3.)*.6+.35*wave)*(1.-.5*smoothstep(.34,.5,max(abs(b.x),abs(b.y))))+.30*smoothstep(.82,.95,wave);tone=mix(tone,vec3(.85),line);line=0.;}`,
    pave:`vec2 q=hkPos.xz/hkMade.y,b=fract(q)-.5,w=max(fwidth(q),vec2(1e-4));float n=hkNoise(floor(q)),fade=1.-smoothstep(.3,1.,max(w.x,w.y));line=.6*max(hkRule(abs(b.x)-.5,hkMade.x/hkMade.y,w.x),hkRule(abs(b.y)-.5,hkMade.x/hkMade.y,w.y));
      tone*=mix(vec3(1.),n<.34?vec3(.90,.895,.89):n<.72?vec3(1.02,1.,.97):vec3(1.11,1.08,1.03),fade)*(1.+.12*(hkSoft(hkPos.xz*.6)-.5));`
  };
  // `levels`: heights of the level joints; `at`: points [x, z] of the upright ones; `joint` and `pitch` in metres; `run`: across the seams.
  S.skin=(hk,m,kind,{levels=[],at=[],joint=.018,pitch=.45,run=[1,0],gap="#3a3733"}={})=>{
    const T=window.THREE,pad=(a,v)=>[...a,...Array(SIZE).fill(v)].slice(0,SIZE);
    hk.shader(m,"hkapa-"+kind,FACE+BODY[kind]+"outgoingLight*=mix(tone,hkGap,line);",{hkLv:{value:pad(levels,-999)},hkAt:{value:pad(at,[-999,-999]).map(p=>new T.Vector2(...p))},hkMade:{value:new T.Vector4(joint,pitch,...run)},hkGap:{value:new T.Color(gap)}},DECL);
  };
  // Level joints of the 1985 buildings (photographs of 2015-12, 2019-03 and 2022-12, walls laid flat with the solved cameras) and of the annex.
  S.levels={old:[31.2,24.85,21.35,17.95,17.05,14.3,13.15,12.4,10.2,6.1,5.2,2.3],annex:[46.7,43.9,41.1,38.3,35.5,32.7,29.85,27.05,24.2,21.2,17.7,14.05,10.5,7.7,4.2,2.2]};
  S.uprights={old:[[50.05,44.94],[-19.8,44.75],[-19.55,44.75],[-3,45],[2.9,45],[39.7,45],[40.3,44.7],[79.9,45.7],[-19.8,10],[-19.8,-6],[92.5,-19.6],[74.5,38.75],[8.7,-37.6],[62.5,36.2]],
    annex:[[90.76,-45.64],[83.94,-52.46],[58.85,-60.1],[39.4,-57.8],[70.5,-56.6],[67.1,-60.1],[50.6,-60.1],[85.8,-34.35],[30.6,-50.3],[61.2,-43.7]]};
})();
