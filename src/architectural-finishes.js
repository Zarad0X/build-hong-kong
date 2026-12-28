// Once a picture is on the graphics card, app.js empties the canvas it was painted on: a district holds a gigabyte of
// them. Not those of a page-wide pool, which the next model may need again: whatever goes into one is noted here.
window.HK_KEPT=(()=>{
  const sources=new WeakSet();
  const keep=(value,deep=2)=>{
    if(value?.isTexture)sources.add(value.source);
    else if(value?.isMaterial){for(const key in value)if(value[key]?.isTexture)sources.add(value[key].source);const look=window.HK_LOOK.of(value);for(const set of [look?.fixed,look?.uniforms])for(const key in set)keep(set[key].value,0);}
    else if(value&&deep&&!value.isBufferGeometry&&(Array.isArray(value)||value.constructor===Object||value instanceof Map))for(const one of value instanceof Map?value.values():Object.values(value))keep(one,deep-1);
    return value;
  };
  return {keep,has:texture=>sources.has(texture.source)};
})();
// What a shader of our own depends on, so that map-batching.js can tell which materials are alike and draw them as
// one: its key and its inputs. `fixed` never change once the model stands; of the others it matters which object it is.
// Whoever puts a layer over a shader takes `under=HK_LOOK.of(material)` before, and gives it to `set` after.
window.HK_LOOK={
  of:material=>{const own=Object.hasOwn(material,"onBeforeCompile"),{look}=material.userData;return own?look?.compile===material.onBeforeCompile?look:null:{fixed:{},uniforms:{}};},
  // Out of sight of clone(), which would write it out as text.
  set(material,fixed,uniforms,under={fixed:{},uniforms:{}}){
    const value=under&&{key:material.customProgramCacheKey(),compile:material.onBeforeCompile,fixed:{...under.fixed,...fixed},uniforms:{...under.uniforms,...uniforms}};
    Object.defineProperty(material.userData,"look",{value,configurable:true});
  },
};
// Procedural surfaces in metres. Each model owns its textures, also on the map.
window.makeHKFinishes=function(root,detail){
  const T=window.THREE,far=detail==="map",atlas=detail==="mapExterior";
  const eye=new T.Vector3(),toLocal=new T.Matrix4(),strength={value:1},surfaces={};
  if(detail==="district")root.userData.toLocal=toLocal;
  // On the map the camera has no position of its own, so app.js hands every model the eye.
  const onMap={value:atlas};
  if(far||atlas)root.userData.facade={surfaces,view:{eye,toLocal,strength,onMap}};
  function rng(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
  function canvas(w,h,paint){
    const c=document.createElement("canvas");c.width=w;c.height=h;
    paint(c.getContext("2d"),w,h);
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
    t.wrapS=T.RepeatWrapping;t.anisotropy=4;return t;
  }
  // A painted infinity cylinder, shared by every model. No photographed skyline or live scene capture.
  function city(c,w,h){
    const r=rng(719),g=c.createLinearGradient(0,0,0,h);
    for(const [k,col] of [[0,"#275783"],[.25,"#78aacc"],[.46,"#e6e7dc"],[.54,"#a3b6bc"],[.74,"#436273"],[1,"#213a4a"]])g.addColorStop(k,col);
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let i=0;i<170;i++){
      const x=r()*w,y=45+175*r(),rad=10+r()*32;
      c.save();c.translate(x,y);c.scale(3.6,1);
      const f=c.createRadialGradient(0,0,1,0,0,rad);
      f.addColorStop(0,"rgba(255,250,245,.45)");f.addColorStop(1,"rgba(255,250,245,0)");
      c.fillStyle=f;c.fillRect(-rad,-rad,rad*2,rad*2);c.restore();
    }
    for(let l=0;l<3;l++){
      c.beginPath();c.moveTo(0,h);
      for(let x=0;x<=w;x+=2)c.lineTo(x,240+17*l+14*Math.cos(x*.018)+9*Math.sin(x*.052)+r()*4);
      c.lineTo(w,h);c.fillStyle=["#9caeb3","#788f99","#667c7d"][l];c.fill();
    }
    for(let l=0;l<2;l++)for(let x=0;x<w;){
      const a=9+Math.floor(r()*33),y=Math.floor(236+54*l+59*r()-(r()<.12?42:0));
      const k=48+Math.floor(75*r());
      c.fillStyle='rgb('+k+','+(k+18)+','+(k+32)+')';
      c.fillRect(x,y,a,148);c.fillRect(x+3,y-4,a*.6,6);
      c.fillStyle="#14273866";c.fillRect(x+a*.64,y,a*.36,148);
      for(let j=y+3;j<y+144;j+=3){
        c.fillStyle=r()<.07?"#ffdfa088":"#bdd1d94a";c.fillRect(x,j,a-1,1);
      }
      for(let j=x+2;j<x+a;j+=4){c.fillStyle="#22344555";c.fillRect(j,y,1,144)}
      x+=a+1;
    }
  }
  function shader(material,key,body,uniforms={},decl=""){
    material.customProgramCacheKey=()=>key;
    // The shader works from world position and handles instancing, so the map may merge
    // meshes that use it. See map-batching.js.
    material.userData.mergeable=true;
    material.onBeforeCompile=s=>{
      Object.assign(s.uniforms,{hkLocal:{value:toLocal}},uniforms);
      s.vertexShader="varying vec3 hkWorld;varying vec3 hkPos;uniform mat4 hkLocal;\n"+s.vertexShader.replace("#include <project_vertex>",`
        vec4 hkVertex=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          hkVertex=instanceMatrix*hkVertex;
        #endif
        hkWorld=(modelMatrix*hkVertex).xyz;
        hkPos=(hkLocal*vec4(hkWorld,1.)).xyz;
        #include <project_vertex>`);
      s.fragmentShader=decl+`
        varying vec3 hkWorld;varying vec3 hkPos;
        float hkNoise(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      `+s.fragmentShader.replace("#include <opaque_fragment>",body+"\n#include <opaque_fragment>");
    };
    window.HK_LOOK.set(material,{},uniforms);
  }
  function glass(name,material,amount=.55,height=100,pitch=1.55){
    surfaces[name]=material;
    // The distant model reflects too. Without a sky to mirror, dark glazing reads as a black hole.
    const skyline=window.HK_SKYLINE??=window.HK_KEPT.keep(canvas(1536,512,city));
    shader(material,"hk-glass-v2",`
      vec3 n=inverseTransformDirection(normal,viewMatrix);
      vec3 incident=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(hkAtlas?hkEye:cameraPosition));
      vec2 coord=vec2((hkPos.x+hkPos.z)/hkPitch,hkPos.y/4.2);
      // Panes smaller than a pixel would sparkle as the map moves, so they settle to the mean.
      vec2 span=fwidth(coord);
      float seed=mix(hkNoise(floor(coord)),.5,smoothstep(.3,.9,max(span.x,span.y)));
      vec3 reflected=reflect(incident,n);
      vec2 skyUV=vec2(.5+atan(reflected.z,reflected.x)*.159155+dot(hkPos.xz,vec2(-reflected.z,reflected.x))*.0012,
        .445+.215*clamp(hkPos.y/hkHeight,0.,1.)+reflected.y*.16);
      skyUV+=vec2(seed-.5,.5-seed)*.004+sin(coord*6.283)*.00085;
      vec3 sky=texture2D(hkSky,skyUV).rgb;
      float fresnel=pow(1.-abs(dot(n,incident)),3.);
      vec3 tint=vec3(.55,.78,.96)*(.83+.17*seed);
      float f=(hkAmount+.13*fresnel)*hkStrength;
      outgoingLight=mix(outgoingLight,sky*tint+diffuseColor.rgb*.14,clamp(f,0.,.91));
    `,{hkSky:{value:skyline},hkEye:{value:eye},hkStrength:strength,hkAtlas:onMap,hkAmount:{value:amount},hkHeight:{value:height},hkPitch:{value:pitch}},
    "uniform bool hkAtlas;uniform float hkAmount,hkHeight,hkPitch,hkStrength;uniform sampler2D hkSky;uniform vec3 hkEye;");
  }
  // Coated curtain wall that mirrors cloud and open sky, no buildings: for towers that stand clear
  // of their neighbours, and wherever the photographs show only sky in the glass. `low` and `high`
  // are the darkest and palest colours seen in the panes; `share` is how much of the surface is
  // reflection, `vary` the difference from pane to pane, `pitch` and `floor` the pane in metres.
  function sky(material,{low="#33566e",high="#a9c6d8",share=.75,vary=.16,pitch=1.5,floor=4.2,offset=0,rise=0}={}){
    shader(material,"hk-sky-v1",`
      vec3 mn=inverseTransformDirection(normal,viewMatrix);
      vec3 ray=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(hkAtlas?hkEye:cameraPosition));
      vec3 r=reflect(ray,mn),ln=abs(normalize((hkLocal*vec4(mn,0.)).xyz));
      float along=ln.x>ln.z?hkPos.z:hkPos.x;
      vec2 cell=vec2((along+hkPane.z)/hkPane.x,hkPos.y/hkPane.y),span=fwidth(cell);
      float seed=mix(hkNoise(floor(cell)+7.),.5,smoothstep(.3,.9,max(span.x,span.y)));
      float cloud=.5+.3*sin(r.x*4.+along*.05+sin(r.y*7.+along*.09+hkPos.y*.021)*1.4)+.2*sin(r.z*6.-along*.13+r.y*9.+hkPos.y*.043);
      vec3 open=mix(hkLow,hkHigh,clamp((cloud-.5)*(1.+hkSkyVary)+.42+r.y*.5+.1*(seed-.5)+hkPane.w*hkPos.y,0.,1.))*(1.+hkSkyVary*(2.*seed-1.));
      float slant=1.-min(1.,abs(dot(mn,ray))),edge=pow(slant,3.);
      outgoingLight=mix(outgoingLight,open*mix(.45,1.,hkStrength),min(1.,hkSkyShare*(.55+.75*smoothstep(.1,.7,slant))+.3*edge));
      diffuseColor.a=min(1.,diffuseColor.a+.3*edge);
    `,{hkLow:{value:new T.Color(low)},hkHigh:{value:new T.Color(high)},hkSkyShare:{value:share},hkSkyVary:{value:vary},hkPane:{value:new T.Vector4(pitch,floor,offset,rise)},hkEye:{value:eye},hkAtlas:onMap,hkStrength:strength},
    "uniform vec3 hkLow,hkHigh,hkEye;uniform vec4 hkPane;uniform float hkSkyShare,hkSkyVary,hkStrength;uniform bool hkAtlas;uniform mat4 hkLocal;");
  }
  // Broad reflected bands on satin aluminium. Keep the underlying daylight
  // shading on both sides of curved roofs and shaded steelwork.
  function satin(material,weight=.28){
    if(far)return;
    shader(material,"hk-satin-v1",`
      vec3 sn=inverseTransformDirection(normal,viewMatrix);
      vec3 ray=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(hkAtlas?hkEye:cameraPosition));
      vec3 r=reflect(ray,sn);
      float sky=smoothstep(-.16,.38,r.y);
      float soft=.5+.5*cos(8.*r.x+3.*r.y-2.*r.z);
      float edge=pow(1.-abs(dot(sn,ray)),2.);
      vec3 glow=mix(vec3(.23,.31,.34),vec3(.84,.91,1.),sky);
      float brushed=.982+.036*hkNoise(floor(hkPos.xz*vec2(48.,260.)+hkPos.y*151.));
      outgoingLight*=brushed*mix(vec3(1.),.35+glow*(.72+.48*soft)+.37*edge,hkWeight);
    `,{hkWeight:{value:weight},hkEye:{value:eye},hkAtlas:{value:atlas}},
    "uniform float hkWeight;uniform vec3 hkEye;uniform bool hkAtlas;");
  }
  // The same words on several sides are one picture.
  const plates=new Map();
  function lettering(group,text,w,h,x,y,z,angle,color="#f8dfa0",font="Georgia"){
    const key=[text,color,font].join("\n"),map=plates.get(key)??canvas(1536,160,(ctx,W,H)=>{
      ctx.font='bold 112px '+font+',serif';ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.fillStyle=color;ctx.fillText(text,W/2,H*.54,W*.985);
    });
    plates.set(key,map);
    const label=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false}));
    label.position.set(x,y,z);label.rotation.y=angle;group.add(label);return label;
  }
  // Metric coursing continues around openings independently of the box UVs.
  function masonry(m,w,h,type=0){
    if(far)return;
    shader(m,"hk-courses-"+type,`
      vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
      vec2 p=n.y>.65?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
      vec2 q=p/hkSize;
      ${type===1?"q.x+=mod(floor(q.y),3.)/3.;":""}
      vec2 d=min(fract(q),1.-fract(q))*hkSize;
      vec2 fw=max(fwidth(p),vec2(.0001));
      vec2 line=1.-smoothstep(vec2(.0),fw+.011,d);
      float grain=hkNoise(floor(p*143.));
      float joint=max(line.x*.012/(fw.x+.012),line.y*.012/(fw.y+.012));
      float k=.94+.12*hkNoise(floor(q))+.09*(grain-.5)-.54*joint;
      ${type===0?`vec2 hole=(fract(q*vec2(2.,2.))-.5)*hkSize*.5;
      k-=.48*(1.-smoothstep(.012,.023+min(.05,length(fw)),length(hole)))*.04/(.04+length(fw));
      k+=.065*(hkNoise(vec2(floor(p.x*10.),floor(p.y*.4)))-.5);`:""}
      outgoingLight*=k;
    `,{hkSize:{value:new T.Vector2(w,h)}},"uniform vec2 hkSize;");
  }
  // Smooth value noise for the shaders below, and the surface normal in the landmark's own axes.
  const local=`uniform mat4 hkLocal;
    float hkHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float hkValue(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hkHash(i),hkHash(i+vec2(1.,0.)),f.x),mix(hkHash(i+vec2(0.,1.)),hkHash(i+vec2(1.,1.)),f.x),f.y);}`;
  const localNormal="normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz)";
  // Roof tiles in courses down the slope: each tile rounded across, shadowed where the next
  // course laps over it, and a little different in tone. Sizes in metres.
  function tiles(m,width=.24,course=.3){
    if(far)return;
    shader(m,"hk-tiles",`
      vec3 n=${localNormal};
      vec3 down=vec3(n.x*n.y,n.y*n.y-1.,n.z*n.y);
      down=length(down)>.05?normalize(down):vec3(0.,0.,1.);
      vec3 along=normalize(cross(n,down));
      vec2 q=vec2(dot(hkPos,along),dot(hkPos,down))/hkTile;
      vec2 f=fract(q);
      float k=(.86+.18*hkHash(floor(q))+.06*(hkValue(q*vec2(.15,.4))-.5))
        *(.74+.26*sin(3.14159*f.x))*(1.-.38*smoothstep(.78,1.,f.y));
      outgoingLight*=k;
    `,{hkTile:{value:new T.Vector2(width,course)}},local+"uniform vec2 hkTile;");
  }
  // Paint and plaster that have lived outdoors: broad patches of tone, faint rain streaks and
  // grime rising from the ground to `stain` metres.
  function weathered(m,stain=1.2,patch=2.5){
    if(far)return;
    shader(m,"hk-weathered",`
      vec3 n=abs(${localNormal});
      vec2 p=n.y>.65?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
      float k=(.93+.1*hkValue(p/hkWear.y)+.04*(hkValue(p*1.7)-.5))
        *mix(.8,1.,smoothstep(0.,hkWear.x,hkPos.y))
        *(1.-.07*smoothstep(.55,1.,hkValue(vec2(p.x*2.3,p.y*.08))));
      outgoingLight*=k;
    `,{hkWear:{value:new T.Vector2(stain,patch)}},local+"uniform vec2 hkWear;");
  }
  let pad,fade;
  function contact(group,x,y,z,w,d,opacity=.55){
    if(far)return;
    pad??=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
    fade??=canvas(128,128,c=>{
      const g=c.createRadialGradient(64,64,0,64,64,64);
      g.addColorStop(0,"#000e");g.addColorStop(.48,"#0007");g.addColorStop(1,"#0000");
      c.fillStyle=g;c.fillRect(0,0,128,128);
    });
    const o=new T.Mesh(pad,new T.MeshBasicMaterial({map:fade,transparent:true,opacity,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
    o.scale.set(w,1,d);o.position.set(x,y,z);group.add(o);return o;
  }
  // An instanced spray of folded, double-sided leaves in a unit ellipsoid.
  function spray(seed,count=30){
    const r=rng(seed),p=[],colors=[];
    for(let i=0;i<count;i++){
      const a=i*2.4,rad=.18+r()*.73,b=r()*.95-.44,x=rad*Math.cos(a),z=rad*Math.sin(a);
      const s=.14+r()*.18,dx=Math.sin(a)*s*.56,dz=-Math.cos(a)*s*.56;
      const base=[x*.65,b-.11,z*.65],tip=[x*(1+s),b+.12+r()*.29,z*(1+s)];
      p.push(...base,x+dx,b,z+dz,...tip,...tip,x-dx,b+.06,z-dz,...base);
      const l=.68+r()*.55+.26*b;
      for(let k=0;k<6;k++)colors.push(l,l,l*.95);
    }
    const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(p,3));geo.setAttribute("color",new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();return geo;
  }
  function finish(){
    if(far||atlas)return;
    root.traverse(o=>{
      if(!o.isMesh)return;
      const clear=[].concat(o.material).some(m=>m.transparent||m.isMeshBasicMaterial);
      // Ground that fades out at its rim takes the same shadow as the road beside it.
      o.castShadow=!clear;o.receiveShadow=!clear||o.userData.ground===true;
    });
  }
  return {far,atlas,toLocal,strength,view:{eye,onMap},shader,glass,sky,satin,lettering,masonry,tiles,weathered,contact,spray,canvas,rng,finish};
};
