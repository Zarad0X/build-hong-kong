// Shared street props, part 1 of 2: what every prop kind uses. Loaded on demand, never in
// the page's shared bundle: a landmark lists the kinds it needs in landmark.json ("props":
// ["tree"]) and the loader fetches this file with them. See docs/props.md.
//
// Each kind lives in its own file, src/shared/props/<kind>.js, and adds HK_PROPS.<kind>.
// Files named <kind>-*.js hold what only the close model needs (meshes, large tables).
window.HK_PROPS=window.HK_PROPS||{};
window.HK_PROPS.lib=window.HK_PROPS.lib||(()=>{
  "use strict";
  const T=window.THREE,TAU=Math.PI*2;
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const mix=(a,b,t)=>a+(b-a)*t;

  // ---- Randomness. Strings and numbers hash to a stream; nothing reads Math.random.
  function hash(text){
    let h=2166136261;
    for(const ch of String(text)){h^=ch.codePointAt(0);h=Math.imul(h,16777619);}
    return h>>>0;
  }
  function rng(seed){
    let s=hash(seed)||1;
    return ()=>{
      s=(s+0x6D2B79F5)>>>0;let t=s;
      t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);
      return ((t^t>>>14)>>>0)/4294967296;
    };
  }
  function lattice(x,y,z,s){
    let h=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(z,1440662683)^s;
    h=Math.imul(h^h>>>13,1274126177);
    return ((h^h>>>16)>>>0)/4294967296;
  }
  // Smooth value noise in [0,1].
  function noise3(x,y,z,s=0){
    const ix=Math.floor(x),iy=Math.floor(y),iz=Math.floor(z);
    const f=v=>v*v*(3-2*v),u=f(x-ix),v=f(y-iy),w=f(z-iz);
    const l=(a,b,c)=>lattice(ix+a,iy+b,iz+c,s);
    return mix(mix(mix(l(0,0,0),l(1,0,0),u),mix(l(0,1,0),l(1,1,0),u),v),
      mix(mix(l(0,0,1),l(1,0,1),u),mix(l(0,1,1),l(1,1,1),u),v),w);
  }

  // ---- Shared resources: one texture or material per key for the whole page.
  const pool=new Map();
  const once=(key,make)=>{if(!pool.has(key))pool.set(key,window.HK_KEPT.keep(make()));return pool.get(key);};
  function painted(key,w,h,paint,{srgb=true,repeat=true}={}){
    return once("texture:"+key,()=>{
      const c=document.createElement("canvas");c.width=w;c.height=h;
      paint(c.getContext("2d"),w,h);
      const t=new T.CanvasTexture(c);
      if(srgb)t.colorSpace=T.SRGBColorSpace;
      if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping;
      t.anisotropy=8;
      return t;
    });
  }
  // ---- Pixels drawn straight into arrays: works the same in the browser and in Node tests.
  function dataTexture(key,w,h,fill,{srgb=true,repeat=true}={}){
    return once("texture:"+key,()=>{
      const data=new Uint8Array(w*h*4);fill(data,w,h);
      const t=new T.DataTexture(data,w,h,T.RGBAFormat);
      if(srgb)t.colorSpace=T.SRGBColorSpace;
      if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping;
      t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;
      t.anisotropy=8;t.flipY=false;t.needsUpdate=true;
      return t;
    });
  }

  // Tileable value noise from a periodic random grid, gx by gy cells over the whole picture.
  function gridNoise(W,H,gx,gy,seed){
    const r=rng(seed),g=Float32Array.from({length:gx*gy},()=>r()),out=new Float32Array(W*H);
    const f=v=>v*v*(3-2*v);
    for(let y=0;y<H;y++){
      const fy=y/H*gy,iy=Math.floor(fy),ty=f(fy-iy),y0=iy%gy*gx,y1=(iy+1)%gy*gx;
      for(let x=0;x<W;x++){
        const fx=x/W*gx,ix=Math.floor(fx),tx=f(fx-ix),x0=ix%gx,x1=(ix+1)%gx;
        const a=g[y0+x0]+(g[y0+x1]-g[y0+x0])*tx,b=g[y1+x0]+(g[y1+x1]-g[y1+x0])*tx;
        out[y*W+x]=a+(b-a)*ty;
      }
    }
    return out;
  }
  // Foliage cards keep the normals they were given on both faces, so a crown of crossing
  // cards shades as one rounded volume instead of flickering card by card; the leaf normal map
  // then tilts each leaf on top of that. A card seen edge-on fades out (its real plane is in
  // the `card` attribute). Alpha is sharpened by its screen derivative and lifted in the
  // smaller mipmaps, so the crown does not thin out as it recedes. w, h: the leaf picture's pixels.
  function foliage(material,w,h,through=0){
    material.customProgramCacheKey=()=>`hk-prop-foliage-v4-${w}x${h}-${through}`;
    material.onBeforeCompile=s=>{
      s.vertexShader="attribute vec3 card;varying float hkFacing;\n"+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        vec3 hkCard=normalize(normalMatrix*card);
        hkFacing=abs(dot(hkCard,normalize(-mvPosition.xyz)));`);
      s.fragmentShader="varying float hkFacing;\n"+s.fragmentShader
        // three.js expands #include after this runs, so the chunk itself is replaced.
        .replace("#include <normal_fragment_begin>",T.ShaderChunk.normal_fragment_begin.replace(/float faceDirection = [^;]+;/,"float faceDirection = 1.0;"))
        .replace("#include <alphatest_fragment>",`
          {
            vec2 hkTex=vMapUv*vec2(${w}.,${h}.);
            float hkMip=max(0.,.5*log2(max(dot(dFdx(hkTex),dFdx(hkTex)),dot(dFdy(hkTex),dFdy(hkTex)))));
            diffuseColor.a*=1.+hkMip*.28;
            diffuseColor.a=(diffuseColor.a-.5)/max(fwidth(diffuseColor.a),.0001)+.5;
          }
          diffuseColor.a*=smoothstep(.1,.38,hkFacing);
          #include <alphatest_fragment>`);
      // A leaf lets light through: a share of the sky behind it comes out on this side, yellower.
      if(through) s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
          #if NUM_HEMI_LIGHTS>0
            irradiance+=getHemisphereLightIrradiance(hemisphereLights[0],-normal)*vec3(1.12,1.1,.7)*${through.toFixed(2)};
          #endif`);
    };
    return material;
  }
  const rgb=hex=>{const c=new T.Color(hex);return [c.r,c.g,c.b];};
  const scale3=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];

  // A soft dark patch under a prop: grounding without a shadow map.
  function contact(w,d,opacity,round){
    const map=painted("contact-"+(round?"round":"box"),128,128,(c,W,H)=>{
      if(round){
        const g=c.createRadialGradient(64,64,0,64,64,64);
        g.addColorStop(0,"rgba(0,0,0,.85)");g.addColorStop(.55,"rgba(0,0,0,.45)");g.addColorStop(1,"rgba(0,0,0,0)");
        c.fillStyle=g;c.fillRect(0,0,W,H);
      }else{
        c.filter="blur(14px)";c.fillStyle="rgba(0,0,0,.9)";c.fillRect(26,26,W-52,H-52);
      }
    },{repeat:false});
    const plane=new T.Mesh(new T.PlaneGeometry(w,d).rotateX(-Math.PI/2),
      new T.MeshBasicMaterial({map,transparent:true,opacity,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
    plane.position.y=.012;plane.name="prop_contact";plane.renderOrder=-1;
    return plane;
  }

  // ---- A small geometry builder: positions, vertex colours, uvs, triangles.
  function builder(){
    const p=[],c=[],uv=[],ix=[],normals=[],extra={};
    return {
      attr(name,values){(extra[name]??=[]).push(...values);},
      vert(x,y,z,col=[1,1,1],u=0,v=0,n){p.push(x,y,z);c.push(col[0],col[1],col[2]);uv.push(u,v);if(n)normals.push(n[0],n[1],n[2]);return p.length/3-1;},
      tri(a,b,d){ix.push(a,b,d);},
      get size(){return p.length/3;},
      geometry(){
        const g=new T.BufferGeometry();
        g.setAttribute("position",new T.Float32BufferAttribute(p,3));
        g.setAttribute("color",new T.Float32BufferAttribute(c,3));
        g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
        if(ix.length)g.setIndex(ix);
        if(normals.length===p.length)g.setAttribute("normal",new T.Float32BufferAttribute(normals,3));
        else g.computeVertexNormals();
        for(const [name,values] of Object.entries(extra))g.setAttribute(name,new T.Float32BufferAttribute(values,3));
        return g;
      },
    };
  }
  // A tube through `points` (Vector3). radius(i,angle) gives the radius of ring i at an angle.
  // colour(point,i) gives a vertex colour. u wraps around, v runs along the length.
  function tube(b,points,radius,sides,colour,{uRepeat=1,vScale=2.5,squash=1}={}){
    const n=points.length,first=b.size;
    const tangent=new T.Vector3(),normal=new T.Vector3(),bi=new T.Vector3(),prev=new T.Vector3();
    let length=0;
    for(let i=0;i<n;i++){
      const a=points[Math.max(0,i-1)],z=points[Math.min(n-1,i+1)];
      tangent.subVectors(z,a).normalize();
      if(i===0){
        normal.set(0,1,0);if(Math.abs(tangent.y)>.9)normal.set(1,0,0);
        normal.sub(tangent.clone().multiplyScalar(normal.dot(tangent))).normalize();
      }else{
        length+=points[i].distanceTo(points[i-1]);
        normal.sub(tangent.clone().multiplyScalar(normal.dot(tangent))).normalize();
      }
      bi.crossVectors(tangent,normal);
      const col=colour(points[i],i/(n-1));
      for(let j=0;j<=sides;j++){
        const a=j/sides*TAU,r=radius(i/(n-1),a),cs=Math.cos(a),sn=Math.sin(a);
        const dx=normal.x*cs+bi.x*sn,dy=(normal.y*cs+bi.y*sn)*squash,dz=normal.z*cs+bi.z*sn;
        b.vert(points[i].x+dx*r,points[i].y+dy*r,points[i].z+dz*r,col,j/sides*uRepeat,length/vScale);
      }
      prev.copy(points[i]);
    }
    for(let i=0;i<n-1;i++)for(let j=0;j<sides;j++){
      const a=first+i*(sides+1)+j,c=a+sides+1;
      // Wound so the faces look outward: a front-side material shows the near wall.
      b.tri(a,a+1,c);b.tri(a+1,c+1,c);
    }
  }
  const bezier=(a,c,d,steps)=>Array.from({length:steps+1},(_,i)=>{
    const t=i/steps,s=1-t;
    return new T.Vector3(s*s*a.x+2*s*t*c.x+t*t*d.x,s*s*a.y+2*s*t*c.y+t*t*d.y,s*s*a.z+2*s*t*c.z+t*t*d.z);
  });

  function triangles(object){
    let n=0;
    object.traverse(o=>{
      if(!o.isMesh)return;
      const g=o.geometry;n+=(g.index?g.index.count:g.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);
    });
    return Math.round(n);
  }

  // ---- For parts drawn from figures read off a photograph (shopfront, railing, lettering).
  // What a part accepts. An unknown option, a missing figure or one outside its limits stops with a sentence that says what to give.
  function accepting(part,defaults){
    const wrong=text=>{throw new Error(`HK_PROPS.${part}: ${text}`);},show=v=>JSON.stringify(v)??String(v);
    return {wrong,
      all(given={}){for(const k of Object.keys(given))if(!(k in defaults))wrong(`no option "${k}". There are: ${Object.keys(defaults).join(", ")}.`);return {...defaults,...given};},
      number(name,v,lo,hi,unit=" metres"){if(!(Number.isFinite(v)&&v>=lo-1e-9&&v<=hi+1e-9))wrong(`${name} is ${lo} to ${+hi.toFixed(3)}${unit}, not ${show(v)}.`);return v;},
      whole(name,v,lo,hi){if(!(Number.isInteger(v)&&v>=lo&&v<=hi))wrong(`${name} is a whole number from ${lo} to ${hi}, not ${show(v)}.`);return v;},
      one(name,v,list){if(!list.includes(v))wrong(`${name} is ${list.map(show).join(" or ")}, not ${show(v)}.`);return v;},
      colour(name,v){if(!/^#[0-9a-f]{6}$/i.test(v))wrong(`${name} is a colour such as "#17181a", not ${show(v)}.`);return v;},
      point(name,v){if(!(Array.isArray(v)&&v.length===3&&v.every(Number.isFinite)))wrong(`${name} is a point [x, y, z] in metres, not ${show(v)}.`);return v;},
    };
  }
  // Faces of many pieces in one draw. A face is three or four corners in order round it, the side it looks to (one direction, or one
  // for each corner), a linear colour (or one for each corner), uv, and four numbers for the shader. It turns itself to look that way.
  function pile(){
    const p=[],n=[],c=[],u=[],k=[],ix=[];let co=1,si=0,o=[0,0,0];
    const turned=v=>[v[0]*co+v[2]*si,v[1],v[2]*co-v[0]*si];
    return {
      get size(){return ix.length/3;},
      place(at=[0,0,0],turn=0){co=Math.cos(turn);si=Math.sin(turn);o=at;},
      face(q,want,colour,uv,ink=[0,0,0,0]){
        const first=p.length/3,own=Array.isArray(want[0]),many=Array.isArray(colour[0]),N=own?want:q.map(()=>want),d=q.length===4?3:2;
        const a=q[2].map((v,i)=>v-q[0][i]),e=q[d].map((v,i)=>v-q[1][i]),f=[a[1]*e[2]-a[2]*e[1],a[2]*e[0]-a[0]*e[2],a[0]*e[1]-a[1]*e[0]];
        const s=N.reduce((t,v)=>t+f[0]*v[0]+f[1]*v[1]+f[2]*v[2],0);
        q.forEach((v,i)=>{const w=turned(v);p.push(w[0]+o[0],w[1]+o[1],w[2]+o[2]);n.push(...turned(N[i]));c.push(...(many?colour[i]:colour));u.push(...(uv?.[i]??[0,0]));k.push(...ink);});
        const order=q.length===4?[0,1,2,0,2,3]:[0,1,2];for(let i=0;i<order.length;i+=3)ix.push(first+order[i],first+order[s>0?i+1:i+2],first+order[s>0?i+2:i+1]);
      },
      geometry({normals=true,plain=false,colours=!plain}={}){
        const g=new T.BufferGeometry(),put=(name,list,size)=>g.setAttribute(name,new T.Float32BufferAttribute(list,size));
        put("position",p,3);if(normals)put("normal",n,3);if(colours)put("color",c,3);put("uv",u,2);if(!plain)put("ink",k,4);g.setIndex(ix);return g;
      },
    };
  }
  // One pile for each of a part's own materials, by name, and one for each material that a caller hands in.
  function piles(made){
    const all=new Map(Object.keys(made).map(k=>[k,pile()])),own=[];let spot=[];
    const of=f=>{const k=f?.isMaterial?f:String(f);if(!all.has(k)){const b=pile();b.place(...spot);all.set(k,b);own.push(k);}return all.get(k);};
    return {of,place(...where){spot=where;for(const b of all.values())b.place(...where);},
      meshes:name=>[...all].filter(([,b])=>b.size).map(([k,b])=>{const theirs=own.includes(k),m=new T.Mesh(theirs?b.geometry({plain:true,colours:k.vertexColors}):b.geometry(),theirs?k:made[k]);m.name=name+"_"+(theirs?"own":k);m.castShadow=m.receiveShadow=true;return m;})};
  }
  // The four numbers of a face of pile() travel to the shader as vInk; a draw that carries them is left alone by map batching.
  function inked(m){
    m.defines={...m.defines,USE_UV:""};const own=m.onBeforeCompile;
    m.onBeforeCompile=(x,r)=>{own.call(m,x,r);x.vertexShader="attribute vec4 ink;varying vec4 vInk;\n"+x.vertexShader.replace("#include <project_vertex>","vInk=ink;\n#include <project_vertex>");x.fragmentShader="varying vec4 vInk;\n"+x.fragmentShader;};
    m.userData.mergeable=false;return m;
  }
  // Clear sheets of glass for faces of pile(), ink = two numbers of its own, width, height: the street in them, each a hair out of true.
  const sheets=new WeakMap();
  function sheet(hk){
    if(!sheets.has(hk)){const s=window.HK_PROPS.street({hk}),m=new T.MeshStandardMaterial({color:0x8fa39d,transparent:true,opacity:.1,roughness:.1,depthWrite:false});
      hk.shader(m,"hk-sheet-glass-v1",`{
    vec3 n=normalize(hsAxis(inverseTransformDirection(normal,viewMatrix))+(vec3(hsHash(vInk.xy),hsHash(vInk.yx+3.),hsHash(vInk.xy+7.))-.5)*.012),ray=hsRay();float a=.07+.85*pow(1.-min(1.,abs(dot(n,ray))),4.5);
    float edge=min(min(vUv.x,1.-vUv.x)*vInk.z,min(vUv.y,1.-vUv.y)*vInk.w);a+=.12*(1.-smoothstep(.0,.012,edge));
    outgoingLight=hsStreet(hkPos,reflect(ray,n))*hkStrength;diffuseColor.a=min(.92,a);}`,s.uniforms(),s.STREET);sheets.set(hk,inked(m));}
    return sheets.get(hk);
  }
  return {T,TAU,clamp,mix,hash,rng,lattice,noise3,once,painted,dataTexture,gridNoise,foliage,rgb,scale3,contact,builder,tube,bezier,triangles,accepting,pile,piles,inked,sheet};
})();
window.HK_PROPS.triangles=window.HK_PROPS.lib.triangles;
window.HK_PROPS.rng=window.HK_PROPS.lib.rng;
window.HK_PROPS.noise3=window.HK_PROPS.lib.noise3;
