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
  function foliage(material,w,h){
    material.customProgramCacheKey=()=>`hk-prop-foliage-v4-${w}x${h}`;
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

  return {T,TAU,clamp,mix,hash,rng,lattice,noise3,once,painted,dataTexture,gridNoise,foliage,rgb,scale3,contact,builder,tube,bezier,triangles};
})();
window.HK_PROPS.triangles=window.HK_PROPS.lib.triangles;
window.HK_PROPS.rng=window.HK_PROPS.lib.rng;
window.HK_PROPS.noise3=window.HK_PROPS.lib.noise3;
