// Street reflections for the close-up materials of The Henderson, after the method used for The Center:
// trace the mirrored ray from each point to a street box 62 m out (paving, trees, buildings, sky).
window.buildTheHendersonReflections = function({ T, hk, atlas }) {
  const STREET = `
    uniform mat4 hkLocal; uniform vec3 hkEye; uniform bool hkAtlas; uniform float hkStrength;
    float hdHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float hdValue(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hdHash(i),hdHash(i+vec2(1.,0.)),f.x),mix(hdHash(i+vec2(0.,1.)),hdHash(i+vec2(1.,1.)),f.x),f.y);}
    vec3 hdAxis(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define hdRay() hdAxis(isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(hkAtlas?hkEye:cameraPosition)))
    vec3 hdStreet(vec3 p,vec3 r){
      vec3 s=mix(vec3(.74,.80,.84),vec3(.25,.40,.58),smoothstep(0.,.8,r.y));
      s=mix(s,vec3(.95,.96,.97),.6*smoothstep(.45,.75,hdValue(r.xz*3./(.25+abs(r.y))+4.)));
      vec3 q=vec3(r.x==0.?1e-4:r.x,r.y,r.z==0.?1e-4:r.z);
      vec2 w=(62.*sign(q.xz)-p.xz)/q.xz;
      float t=min(w.x,w.y);
      vec3 h=p+q*t;
      if(h.y<0.){
        vec3 g=p-q*(p.y/min(q.y,-1e-4));
        return vec3(.25,.243,.232)*(.6+.7*hdValue(g.xz*.16));
      }
      float u=(w.x<w.y?h.z+300.:h.x+90.)*.06;
      float id=floor(u),f=fract(u);
      float m=smoothstep(.86,1.,f);
      float a=mix(hdHash(vec2(id,3.)),hdHash(vec2(id+1.,3.)),m),b=mix(hdHash(vec2(id,11.)),hdHash(vec2(id+1.,11.)),m);
      float top=16.+58.*a*a;
      vec3 c=mix(vec3(.03,.035,.04),vec3(.42,.39,.36),b*b);
      c*=.75+.5*smoothstep(0.,top,h.y);
      // Soft edges: the cladding is rolled sheet, and hard ones would crawl on thin rods.
      c=mix(c,vec3(.055,.10,.035)*(.6+.9*hdValue(h.xz*.5+h.y)),(1.-smoothstep(4.,9.,h.y))*smoothstep(.35,.6,a));
      return mix(s,c,.92*(1.-smoothstep(top-2.,top+2.,h.y)));
    }`;
  // What brushed steel sees: the same street without its edges. b is the width of the blur.
  // Rays that go down meet the real ground plan: the shaded drive with its cobbled circle, the lit lobby,
  // the fern beds and the sunny paving outside the footprint of the tower.
  const SOFT = `
    vec3 hdGround(vec3 p,vec3 r,float b){
      float t=min(p.y/max(-r.y,.012),160.);
      vec2 g=p.xz+r.xz*t;
      float e=.05+b*t*1.5;
      float out1=length(g/vec2(20.5,22.));
      float sun=smoothstep(1.-.02*e-.05,1.14+.05*e,out1);
      vec3 c=mix(vec3(.112,.12,.127),vec3(.245,.262,.275),sun);
      // The circle: dark cobbles, pale courses, setts.
      float d=distance(g,vec2(15.6,-18.7));
      float ring=smoothstep(5.2+e,5.2-e,d);
      c=mix(c,vec3(.20,.198,.19),ring);
      c=mix(c,vec3(.44,.435,.42),ring*(smoothstep(.22+e,.1,abs(d-2.72))+smoothstep(.2+e,.08,abs(d-4.55)))*.14/(.14+e*.5));
      c=mix(c,vec3(.085,.084,.082),smoothstep(2.5+e,2.5-e,d));
      // Fern beds.
      float bed=smoothstep(21.6-e,21.8+e,g.x)*smoothstep(26.4+e,25.6-e,g.x)*smoothstep(-21.5-e,-20.5+e,g.y)*smoothstep(-1.5+e,-3.-e,g.y);
      bed=max(bed,smoothstep(-22.6+e,-23.-e,g.y)*smoothstep(-25.6-e,-25.+e,g.y)*smoothstep(20.5+e,19.6-e,g.x)*smoothstep(4.-e,5.+e,g.x));
      c=mix(c,vec3(.07,.1,.036)*(.7+.6*hdValue(g*1.3)),bed);
      // The lobby glass stops the ray before the floor does: warm stone at its foot, green glass above.
      float wall=8.9-.0135*(g.y-4.)*(g.y-4.);
      float lob=smoothstep(wall+.9+e,wall+.2,g.x)*smoothstep(-15.5-e,-14.5+e,g.y)*smoothstep(14.5+e,13.-e,g.y)*step(-19.,g.x);
      c=mix(c,mix(vec3(.34,.24,.145),vec3(.12,.128,.095),smoothstep(wall+.7,wall-1.2-e,g.x)),lob*smoothstep(-19.-e,-17.+e,g.x));
      c*=mix(1.12,.66,smoothstep(.25,1.,-r.y));
      // Road and trees far out.
      c=mix(c,vec3(.23,.23,.235),smoothstep(26.-e,28.+e,max(abs(g.x),g.y>30.?0.:-g.y-4.)));
      return c;
    }
    vec3 hdSoft(vec3 p,vec3 r,float b){
      vec2 az=r.xz/max(length(r.xz),.05);
      float n=hdValue(az*1.6+p.xz*.012+11.),k=hdValue(az*3.1+p.xz*.018+3.),y=r.y;
      vec3 sky=mix(vec3(.84,.88,.91),vec3(.34,.47,.62),smoothstep(0.,.95,y));
      sky=mix(sky,vec3(1.02,1.02,1.01),.6*smoothstep(.3,.75,hdValue(r.xz*1.25+5.)));
      vec3 c=mix(vec3(.045,.05,.056),vec3(.235,.225,.215),k*k);
      c=mix(c,sky,smoothstep(.02+.44*n-b,.14+.44*n+b*1.5,y));
      c=mix(c,vec3(.055,.077,.038),(1.-smoothstep(.0,.17+b,y))*smoothstep(.25,.65,hdValue(az*2.2+p.xz*.015+20.)));
      return y<.03+b?mix(hdGround(p,vec3(r.x,min(y,-.012),r.z),b),c,smoothstep(-.05-b*.6,.03+b,y)):c;
    }`;
  // hk.satin carries the map's eye position in its uniforms; read it from there.
  const probe = new T.MeshStandardMaterial();
  hk.satin(probe, 0);
  const probed = { uniforms: {}, vertexShader: "", fragmentShader: "" };
  probe.onBeforeCompile(probed);
  probe.dispose();
  const uniforms = () => ({ hkEye: probed.uniforms.hkEye, hkAtlas: { value: atlas }, hkStrength: hk.strength });
  // Joints between sheets, for bodies: a near-black line of `width` metres at distance d from its middle.
  const JOINT = "\n#define hdJoint(d,w,fw) mir*=1.-.93*(1.-smoothstep((w)*.5,(w)*.5+(fw),(d)))*min(1.,(w)/((fw)*.75)+.12);\n";
  // Stainless sheet. tint: reflectance. blur: under .04 a mirror, .1 satin, .2 dull. wave: how far the sheet
  // is out of true. grain: strength of the brushing. body adds GLSL that may change `mir` (joints, stains).
  function steel(material, { tint = [0.6, 0.6, 0.59], blur = 0.1, wave = 0.05, grain = 0.5, key = "", body = "" } = {}) {
    const mirror = blur < 0.04;
    hk.shader(material, "hd-steel-v2-" + (mirror ? "mirror-" : "") + key, `
      vec3 mn=hdAxis(inverseTransformDirection(normal,viewMatrix)),ray=hdRay();
      vec3 wp=hkPos*.42;
      mn=normalize(mn+hdWave*(vec3(hdValue(wp.xy+wp.z),hdValue(wp.zy+7.3),hdValue(wp.xz+wp.y+3.1))-.5));
      vec3 tx=normalize(abs(mn.y)>.9?vec3(1.,0.,0.):cross(vec3(0.,1.,0.),mn)),ty=cross(mn,tx);
      vec3 mir=${mirror ? "hdStreet(hkPos,reflect(ray,mn))" : "hdSoft(hkPos,reflect(ray,mn),hdBlur)"};
      ${mirror ? "" : `// Fine horizontal brushing, seen only from close by.
      float bw=max(length(fwidth(hkPos)),1e-4);
      mir*=1.+hdGrain*.16*(1.-smoothstep(.002,.009,bw))*(hdValue(vec2(dot(hkPos,tx)*5.,dot(hkPos,ty)*310.))-.5);`}
      ${body}
      float fres=pow(1.-abs(dot(mn,ray)),5.);
      outgoingLight=mir*mix(hdTint,vec3(.9),fres*.8)*hkStrength+outgoingLight*.12;
    `, { ...uniforms(), hdTint: { value: new T.Color(...tint) }, hdBlur: { value: blur }, hdWave: { value: wave }, hdGrain: { value: grain } },
    STREET + SOFT + JOINT + "uniform vec3 hdTint;uniform float hdBlur,hdWave,hdGrain;");
    return material;
  }
  return { STREET: STREET + SOFT, uniforms, steel };
};
