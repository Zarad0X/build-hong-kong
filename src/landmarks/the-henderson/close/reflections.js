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
  // hk.satin carries the map's eye position in its uniforms; read it from there.
  const probe = new T.MeshStandardMaterial();
  hk.satin(probe, 0);
  const probed = { uniforms: {}, vertexShader: "", fragmentShader: "" };
  probe.onBeforeCompile(probed);
  probe.dispose();
  const uniforms = () => ({ hkEye: probed.uniforms.hkEye, hkAtlas: { value: atlas }, hkStrength: hk.strength });
  // Bead-blasted or brushed stainless sheet. tint: reflectance. blur: 0 is a mirror, .1 satin, .2 dull.
  // wave: how far the sheet is out of true. body adds GLSL that may change `mir` (joints, stains).
  function steel(material, { tint = [0.6, 0.6, 0.59], blur = 0.1, wave = 0.05, key = "", body = "" } = {}) {
    hk.shader(material, "hd-steel-v1-" + key, `
      vec3 mn=hdAxis(inverseTransformDirection(normal,viewMatrix)),ray=hdRay();
      vec3 wp=hkPos*.42;
      mn=normalize(mn+hdWave*(vec3(hdValue(wp.xy+wp.z),hdValue(wp.zy+7.3),hdValue(wp.xz+wp.y+3.1))-.5));
      vec3 tx=normalize(abs(mn.y)>.9?vec3(1.,0.,0.):cross(vec3(0.,1.,0.),mn)),ty=cross(mn,tx);
      vec3 mir=hdStreet(hkPos,reflect(ray,mn))*.28;
      mir+=.18*(hdStreet(hkPos,reflect(ray,normalize(mn+tx*hdBlur)))+hdStreet(hkPos,reflect(ray,normalize(mn-tx*hdBlur)))
        +hdStreet(hkPos,reflect(ray,normalize(mn+ty*hdBlur)))+hdStreet(hkPos,reflect(ray,normalize(mn-ty*hdBlur))));
      mir=mix(mir,vec3(.34,.35,.355)*(.8+.4*mn.y),clamp(length(fwidth(mn))*2.-.2,0.,1.));
      ${body}
      float fres=pow(1.-abs(dot(mn,ray)),4.);
      outgoingLight=mir*mix(hdTint,vec3(.95),fres)*hkStrength+outgoingLight*.3;
    `, { ...uniforms(), hdTint: { value: new T.Color(...tint) }, hdBlur: { value: blur }, hdWave: { value: wave } },
    STREET + "uniform vec3 hdTint;uniform float hdBlur,hdWave;");
    return material;
  }
  return { STREET, uniforms, steel };
};
