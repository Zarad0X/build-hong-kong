// 朗豪坊 · Langham Place (8 Argyle Street & 555 Shanghai Street, Mong Kok, 2004; Jerde Partnership + Wong & Ouyang)
// Local metres with heading = 169.05°, origin [114.168383, 22.318216]:
//   +Z faces 349.05° NNW (Argyle Street — 8 Argyle Street main entrance, Happy Man corner plaza, Office Tower)
//   -Z faces 169.05° SSE (Shantung Street — south retail wing & louvered roof deck)
//   -X faces  79.05° ENE (Portland Street — inward-canted sandstone prow & projecting glass Grand Atrium)
//   +X faces 259.05° WSW (Shanghai Street canyon, staggered twin skybridges & Site B Cordis, Hong Kong / Mongkok Complex)
window.buildLanghamPlace=detail=>{
  const kit=window.makeLandmarkParts("langham-place",detail);
  const {T,hk,root,far,pi,mat,metal,glass,box,tube,beam,body,base,roof,ground,done}=kit;

  function repeatTex(w,h,paint,linear=false){
    const t=hk.canvas(w,h,paint);
    t.wrapS=t.wrapT=T.RepeatWrapping;
    t.anisotropy=far?4:16;
    if(linear) t.colorSpace=T.NoColorSpace;
    return t;
  }

  // Metric-UV merged BufferGeometry collector (1 draw call per material, zero UV stretching!)
  function uvCollector(targetGroup,material,unit=[1,1]){
    const pos=[],nor=[],uv=[],idx=[];
    let vCount=0;
    const pushV=(x,y,z,nx,ny,nz,u,v)=>{pos.push(x,y,z);nor.push(nx,ny,nz);uv.push(u,v);return vCount++;};
    function quad(a,b,c,d,tileW,tileH,phaseY=true){
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2];
      const vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2];
      let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
      const nl=Math.hypot(nx,ny,nz)||1; nx/=nl; ny/=nl; nz/=nl;
      const wLen=Math.hypot(ux,uy,uz), hLen=Math.hypot(vx,vy,vz);
      const v0=phaseY?a[1]/tileH:0, v1=phaseY?(a[1]+hLen)/tileH:hLen/tileH;
      const i0=pushV(a[0],a[1],a[2],nx,ny,nz,0,v0);
      const i1=pushV(b[0],b[1],b[2],nx,ny,nz,wLen/tileW,v0);
      const i2=pushV(c[0],c[1],c[2],nx,ny,nz,wLen/tileW,v1);
      const i3=pushV(d[0],d[1],d[2],nx,ny,nz,0,v1);
      idx.push(i0,i1,i2,i0,i2,i3);
    }
    // One flat facet, coordinates in metres along and up its own plane; `out` is a point outside it.
    function tri(a,b,c,out){
      const sub=(p,q)=>[p[0]-q[0],p[1]-q[1],p[2]-q[2]],u=sub(b,a),v=sub(c,a);
      let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
      const l=Math.hypot(...n);if(l<1e-6)return;n=n.map(k=>k/l);
      const o=sub(out,a);if(n[0]*o[0]+n[1]*o[1]+n[2]*o[2]<0){n=n.map(k=>-k);[b,c]=[c,b];}
      const h=Math.hypot(n[0],n[2]),t=h>.2?[n[2]/h,0,-n[0]/h]:[1,0,0];
      const w=[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],d=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2];
      for(const p of [a,b,c]) idx.push(pushV(...p,...n,d(p,t)/unit[0],d(p,w)/unit[1]));
    }
    const four=(a,b,c,d,out)=>{tri(a,b,c,out);tri(a,c,d,out);};
    // Skin over cross-sections: rows[i] and rows[i+1] have the same number of points.
    const skin=(rows,out)=>{for(let i=0;i+1<rows.length;i++)for(let k=0;k+1<rows[i].length;k++){
      const [a,b,c,d]=[rows[i][k],rows[i+1][k],rows[i+1][k+1],rows[i][k+1]],o=typeof out==="function"?out(a):out;
      if((i+k)%2){tri(a,b,c,o);tri(a,c,d,o);}else{tri(a,b,d,o);tri(b,c,d,o);}}};
    // One smooth sheet over rows[i][k]: u runs in metres along i at mid height, v is the height, or the length along k.
    function sheet(rows,out,level=true){
      const K=rows[0].length,I=rows.length,D=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]),b=vCount,mid=K>>1;let u=0,flip=false;
      rows.forEach((row,i)=>{if(i)u+=D(row[mid],rows[i-1][mid]);let v=0;row.forEach((p,k)=>{if(k)v+=D(p,row[k-1]);
        const A=rows[Math.min(i+1,I-1)][k],B=rows[Math.max(i-1,0)][k],C=row[Math.min(k+1,K-1)],E=row[Math.max(k-1,0)],s=[0,1,2].map(j=>A[j]-B[j]),t=[0,1,2].map(j=>C[j]-E[j]);
        let n=[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]];const l=Math.hypot(...n)||1;
        flip=n[0]*(out[0]-p[0])+n[1]*(out[1]-p[1])+n[2]*(out[2]-p[2])<0;n=n.map(c=>c/(flip?-l:l));pushV(...p,...n,u,level?p[1]:v);});});
      for(let i=0;i+1<I;i++)for(let k=0;k+1<K;k++){const a=b+i*K+k,c=a+K;if(flip)idx.push(a,c+1,c,a,a+1,c+1);else idx.push(a,c,c+1,a,c+1,a+1);}
    }
    function cyl(cx,cz,r,y0,y1,segs,tileW,tileH,aStart=0,aSpan=pi*2){
      const perim=Math.abs(aSpan)*r, v0=y0/tileH, v1=y1/tileH, baseIdx=vCount;
      for(let i=0;i<=segs;i++){
        const frac=i/segs, a=aStart+aSpan*frac, ca=Math.cos(a), sa=Math.sin(a), u=frac*perim/tileW;
        pushV(cx+r*ca,y0,cz+r*sa,ca,0,sa,u,v0);
        pushV(cx+r*ca,y1,cz+r*sa,ca,0,sa,u,v1);
      }
      for(let i=0;i<segs;i++){
        const k=baseIdx+i*2;
        if(aSpan>=0) idx.push(k,k+1,k+3,k,k+3,k+2);
        else idx.push(k,k+3,k+1,k,k+2,k+3);
      }
    }
    function ubox(cx,cy,cz,w,h,d,ry,tileW,tileH,sidesOnly=false){
      const c=Math.cos(ry), s=Math.sin(ry), hw=w/2, hh=h/2, hd=d/2;
      const pt=(lx,ly,lz)=>[cx+lx*c+lz*s, cy+ly, cz-lx*s+lz*c];
      quad(pt(-hw,-hh, hd),pt( hw,-hh, hd),pt( hw, hh, hd),pt(-hw, hh, hd),tileW,tileH,true);
      quad(pt( hw,-hh,-hd),pt(-hw,-hh,-hd),pt(-hw, hh,-hd),pt( hw, hh,-hd),tileW,tileH,true);
      quad(pt( hw,-hh, hd),pt( hw,-hh,-hd),pt( hw, hh,-hd),pt( hw, hh, hd),tileW,tileH,true);
      quad(pt(-hw,-hh,-hd),pt(-hw,-hh, hd),pt(-hw, hh, hd),pt(-hw, hh,-hd),tileW,tileH,true);
      if(!sidesOnly){
        quad(pt(-hw, hh, hd),pt( hw, hh, hd),pt( hw, hh,-hd),pt(-hw, hh,-hd),tileW,tileW,false);
        quad(pt(-hw,-hh,-hd),pt( hw,-hh,-hd),pt( hw,-hh, hd),pt(-hw,-hh, hd),tileW,tileW,false);
      }
    }
    function stadium(ax,az,bx,bz,r,y0,y1,segs,tileW,tileH){
      const dx=bx-ax, dz=bz-az, len=Math.hypot(dx,dz);
      if(len<0.05){ cyl(ax,az,r,y0,y1,segs,tileW,tileH); return; }
      const ang=Math.atan2(dz,dx), halfSeg=Math.max(8,Math.round(segs/2));
      cyl(bx,bz,r,y0,y1,halfSeg,tileW,tileH,ang-pi/2,pi);
      cyl(ax,az,r,y0,y1,halfSeg,tileW,tileH,ang+pi/2,pi);
      const nx=-dz/len, nz=dx/len;
      quad([ax+nx*r,y0,az+nz*r],[bx+nx*r,y0,bz+nz*r],[bx+nx*r,y1,bz+nz*r],[ax+nx*r,y1,az+nz*r],tileW,tileH,true);
      quad([bx-nx*r,y0,bz-nz*r],[ax-nx*r,y0,az-nz*r],[ax-nx*r,y1,az-nz*r],[bx-nx*r,y1,bz-nz*r],tileW,tileH,true);
    }
    function uslab(poly,y0,h,tileW,tileH){
      const y1=y0+h, pts=poly.map(([x,z])=>new T.Vector2(x,z));
      for(const [a,b,c] of T.ShapeUtils.triangulateShape(pts,[])){
        const [ax,az]=poly[a],[bx,bz]=poly[b],[cx,cz]=poly[c];
        const i0=pushV(cx,y1,cz,0,1,0,cx/tileW,cz/tileW);
        const i1=pushV(bx,y1,bz,0,1,0,bx/tileW,bz/tileW);
        const i2=pushV(ax,y1,az,0,1,0,ax/tileW,az/tileW);
        idx.push(i0,i1,i2);
        const j0=pushV(ax,y0,az,0,-1,0,ax/tileW,az/tileW);
        const j1=pushV(bx,y0,bz,0,-1,0,bx/tileW,bz/tileW);
        const j2=pushV(cx,y0,cz,0,-1,0,cx/tileW,cz/tileW);
        idx.push(j0,j1,j2);
      }
      let area=0;
      for(let i=0;i<poly.length;i++){
        const [x0,z0]=poly[i],[x1,z1]=poly[(i+1)%poly.length];
        area+=x0*z1-x1*z0;
      }
      for(let i=0;i<poly.length;i++){
        const j=(i+1)%poly.length;
        const p=area<0?poly[i]:poly[j], q=area<0?poly[j]:poly[i];
        quad([p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]],tileW,tileH,true);
      }
    }
    function finish(){
      if(!idx.length) return null;
      const geo=new T.BufferGeometry();
      geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
      geo.setAttribute("normal",new T.Float32BufferAttribute(nor,3));
      geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
      geo.setIndex(idx);
      geo.computeBoundingBox(); geo.computeBoundingSphere();
      const m=new T.Mesh(geo,material);
      targetGroup.add(m);
      return m;
    }
    return {quad,tri,four,skin,sheet,cyl,ubox,stadium,uslab,finish};
  }

  // 1. CALIBRATED ARCHITECTURAL TEXTURES & MATERIALS
  const tHi=far?512:1024;

  // 1A. Mirror glazing. Dark glass that reflects sky and a street of blocks 35 to 75 m off, so the lower
  //     floors carry dark upright strips and the upper ones only sky, as in the 2025 photographs.
  //     Panes, transoms and joints come from the mesh's uv in metres; nothing here is a picture.
  const officeGlass=new T.MeshStandardMaterial({color:0x2a3a48,roughness:0.30,metalness:0.10});
  hk.glass("office_glass",officeGlass,0.30,3600,1.65);
  const eyes=(()=>{const p={uniforms:{},vertexShader:"",fragmentShader:""};officeGlass.onBeforeCompile(p);
    const {hkEye,hkAtlas,hkStrength}=p.uniforms;return {hkEye,hkAtlas,hkStrength};})();
  const LP=`uniform mat4 hkLocal;uniform vec3 hkEye;uniform bool hkAtlas;uniform float hkStrength;
    float lpH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float lpV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(lpH(i),lpH(i+vec2(1.,0.)),f.x),mix(lpH(i+vec2(0.,1.)),lpH(i+vec2(1.,1.)),f.x),f.y);}
    vec3 lpAxis(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define lpN lpAxis(inverseTransformDirection(normal,viewMatrix))
    #define lpRay() lpAxis(isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(hkAtlas?hkEye:cameraPosition)))
    // Metres along and up the face itself.
    vec2 lpFace(vec3 p,vec3 n){float h=length(n.xz);return h<.25?p.xz:vec2(dot(p.xz,vec2(n.z,-n.x)/h),p.y/max(h,.5));}
    vec3 lpSky(vec3 r){
      vec3 s=mix(vec3(.30,.36,.41),vec3(.14,.20,.29),smoothstep(-.05,.75,r.y));
      vec2 q=r.xz*2.1/(.3+abs(r.y));float c=lpV(q+3.)*.6+lpV(q*2.3+9.)*.28+lpV(q*5.1)*.12;
      return mix(s,vec3(.76,.79,.81),.74*smoothstep(.46,.82,c)*smoothstep(-.05,.40,r.y));
    }
    // One row of blocks round the site: their tops sink as you climb the tower.
    // far: 0 at street distance, 1 from the air; there single blocks melt into one haze with a wide, soft top edge.
    vec4 lpRow(vec3 p,vec3 r,float wide,float seed,float near,float px,float far){
      float az=atan(r.x,r.z)*wide+seed,id=floor(az),f=fract(az),h=lpH(vec2(id,seed)),d=near+30.*lpH(vec2(id,seed+3.));
      float soft=max(min(1.,px*2.2),far),top=mix(22.+46.*h+58.*smoothstep(.76,.94,h),50.,soft),y=p.y+r.y/max(length(r.xz),.05)*mix(d,near+15.,soft),w=.3+px*d+soft*46.;
      float b=lpH(vec2(id,seed+7.)),x=f*d*6.283/wide/6.283*6.;
      vec3 c=mix(vec3(.022,.028,.034),vec3(.20,.20,.195),b*b*b);
      vec2 g=abs(fract(vec2(x/3.1,y/3.2))-.5);
      float win=smoothstep(.30,.24,g.x)*smoothstep(.27,.21,g.y);win=mix(win,.35,smoothstep(.3,1.1,w));
      c=mix(c,c*.32+vec3(.012,.018,.024),win);
      float gap=smoothstep(0.,.05,f)*smoothstep(1.,.95,f)*step(.17,lpH(vec2(id,seed+11.)));
      gap=mix(gap,.62,soft)*(1.-.45*far);c=mix(c,vec3(.115,.13,.145),soft); // a round corner squeezes the row into one tone
      return vec4(c,gap*smoothstep(top+w,top-w,y));
    }
    vec3 lpCity(vec3 p,vec3 r,float px,float far){
      vec3 c=lpSky(r);float el=r.y/max(length(r.xz),.05);
      c=mix(c,mix(vec3(.105,.132,.155),vec3(.065,.085,.09),lpV(vec2(atan(r.x,r.z)*5.,2.))),smoothstep(.012+.5*far,-.012-.6*far,el-.05*lpV(vec2(atan(r.x,r.z)*4.,1.))+p.y*.0002)*(1.-.35*far));
      vec4 a=lpRow(p,r,9.,11.,62.,px,far),b=lpRow(p,r,7.,31.,32.,px,far);
      c=mix(c,a.rgb+.02,a.a);c=mix(c,b.rgb,b.a);
      float h=p.y+r.y/max(length(r.xz),.05)*22.;
      return mix(c,vec3(.075,.076,.076)*(.7+.6*lpV(p.xz*.2+r.xz*9.)),smoothstep(1.5+30.*far,-2.5-60.*far,h)*(1.-.6*far));
    }`;
  // pane: width and height in metres. bars: extra transoms as fractions of the height. pale: brightness of the
  // metal lines. clear: glass you see through; alpha is then what the reflection hides.
  const mirror=(m,key,{pane=[1.31,4.23],bars=[.28],line=.05,pale=.30,amount=.60,tint=[.84,.95,1.04],body=[.026,.040,.054],wave=.012,uv=false,rooms=uv,clear=0,deep=false}={})=>{
    if(uv) m.defines={...m.defines,USE_UV:""};
    hk.shader(m,"lp-mirror-"+key,`
      vec3 mn=lpN,ray=lpRay();if(dot(mn,ray)>0.)mn=-mn;
      vec2 q=${uv?"vUv":"lpFace(hkPos,mn)"},S=vec2(${pane.map(v=>v.toFixed(3))}),g=q/S,id=floor(g),k=fract(g),fw=max(fwidth(q),vec2(1e-4));
      float near=1.-smoothstep(.12,.8,max(fw.x/S.x,fw.y/S.y));
      vec3 t=normalize(cross(vec3(0.,1.,0.),mn)+vec3(1e-5));
      vec2 tilt=((vec2(lpH(id),lpH(id+7.3))-.5)*${wave.toFixed(4)}+(k-.5)*vec2(.012,.006))*near;
      vec3 r=reflect(ray,normalize(mn+t*tilt.x+vec3(0.,tilt.y,0.)));
      float px=length(fwidth(reflect(ray,mn)))*1.3+.003+min(.4,1.3*length(fwidth(mn))/max(length(fwidth(hkPos)),1e-4)),fres=pow(1.-abs(dot(mn,ray)),3.);
      float a=${amount.toFixed(3)}+(.96-${amount.toFixed(3)})*fres;
      float dist=isOrthographic?500.:length(hkWorld-(hkAtlas?hkEye:cameraPosition)),far=smoothstep(60.,230.,dist*(isOrthographic?1.:smoothstep(.30,-.12,-ray.y)));
      vec3 mir=lpCity(hkPos,r,px,far)*vec3(${tint.map(v=>v.toFixed(3))})*(.95+.10*lpH(id+3.));${deep?`
      // From afar and from the air the glass is steel blue, and darker the more it looks down (refs 22, 29, 43).
      float dp=smoothstep(110.,330.,dist)*(1.-smoothstep(.30,.80,r.y));
      mir=mix(mir,mix(vec3(dot(mir,vec3(.3,.5,.2))),mir,.35)*vec3(.47,.85,1.12)*mix(.88,.56,smoothstep(.12,-.65,r.y)),dp);
      // The atlas is dark blue all round: there the glass takes more of the sky, or the tower sinks into the blocks.
      if(hkAtlas)mir=mir*(1.+.95*dp)+vec3(.012,.022,.030)*dp;`:""}
      vec3 inside=vec3(${body.map(v=>v.toFixed(3))})*(.75+.5*lpH(id+19.));
      vec2 d=min(k,1.-k)*S;${bars.map(b=>`d.y=min(d.y,abs(k.y-${b.toFixed(3)})*S.y);`).join("")}
      vec2 on=(1.-smoothstep(vec2(${(line/2).toFixed(4)}),vec2(${(line/2).toFixed(4)})+fw,d))*min(vec2(1.),vec2(${line.toFixed(4)})/fw+.02);
      float hi=(1.-smoothstep(0.,fw.y,abs(d.y-${(line*1.1).toFixed(4)})))*min(1.,.05/fw.y+.05);
      ${clear?`
      float al=clamp(${clear.toFixed(3)}+a*.75,0.,1.);
      vec3 c=(mir*a*.85+inside*.6)/al;
      c=mix(c,vec3(${pale.toFixed(3)})*vec3(.95,1.,1.02),max(on.x,on.y));al=max(al,max(on.x,on.y));
      diffuseColor.a=al;`:`
      vec3 c=mix(inside,mir,a);
      c=mix(c,vec3(.016,.020,.025),max(on.x*.85,on.y));
      c=mix(c,vec3(${pale.toFixed(3)})*vec3(.92,.98,1.04),hi*.8);`}
      float day=smoothstep(.13,1.,hkStrength);
      ${rooms?`vec2 room=vec2(floor(id.x/4.+lpH(vec2(id.y,3.))*4.),id.y);float lit=step(.74,lpH(room+5.))*step(.10,lpH(id+9.))*step(.28,k.y)*(1.-day);
      c=mix(c*mix(.10,1.,day),mix(vec3(.62,.47,.28),vec3(.42,.47,.50),step(.6,lpH(room+8.)))*(.35+.5*k.y),lit*(1.-max(on.x,on.y)));`:clear?"c*=mix(.12,1.,day);diffuseColor.a*=mix(.45,1.,day);":"c*=mix(.10,1.,day);"}
      outgoingLight=c;`,eyes,LP);
    return m;
  };
  mirror(officeGlass,"office",{uv:true,deep:true,bars:[.28,.64]});

  // 1B. Warm Pewter-Bronze Metallic Horizontal Louvers
  const louverMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200402);
    c.fillStyle="#8f8c84"; c.fillRect(0,0,W,H);
    const slats=36, sh=H/slats;
    for(let i=0;i<slats;i++){
      const y=i*sh;
      c.fillStyle="#b6b3aa"; c.fillRect(0,y,W,sh*0.44);
      c.fillStyle="#8d8a81"; c.fillRect(0,y+sh*0.44,W,sh*0.24);
      c.fillStyle="#35312a"; c.fillRect(0,y+sh*0.68,W,sh*0.32);
    }
    for(let x=0;x<W;x+=W/2){
      c.fillStyle="#3b362e"; c.fillRect(x,0,4,H);
      c.fillStyle="#c4baa8"; c.fillRect(x+4,0,2,H);
      const k=Math.round((r()-0.5)*14);
      c.fillStyle=`rgba(${k>0?255:0},${k>0?255:0},${k>0?255:0},${Math.abs(k)/255})`;
      c.fillRect(x,0,W/2,H);
    }
  });
  const officeLouver=new T.MeshStandardMaterial({color:0xffffff,map:louverMap,roughness:0.40,metalness:0.52});
  hk.satin(officeLouver,0.30);

  // Fine dark charcoal horizontal architectural louvers
  const darkLouverMap=repeatTex(256,256,(c,W,H)=>{
    c.fillStyle="#24282d"; c.fillRect(0,0,W,H);
    for(let y=0;y<H;y+=6){
      c.fillStyle="#525860"; c.fillRect(0,y,W,2.5);
      c.fillStyle="#14171b"; c.fillRect(0,y+2.5,W,3.5);
    }
    c.fillStyle="#121518"; c.fillRect(0,0,2.5,H); c.fillRect(W/2,0,2.5,H);
  });
  const darkLouverMat=new T.MeshStandardMaterial({color:0xffffff,map:darkLouverMap,roughness:0.44,metalness:0.44});
  hk.satin(darkLouverMat,0.22);

  // Warm beige-taupe ventilation louvers (Cordis West podium & Mall south grilles)
  const warmLouverMap=repeatTex(256,256,(c,W,H)=>{
    c.fillStyle="#8a8174"; c.fillRect(0,0,W,H);
    for(let y=0;y<H;y+=8){
      c.fillStyle="#aba294"; c.fillRect(0,y,W,3.5);
      c.fillStyle="#575046"; c.fillRect(0,y+4.5,W,3.5);
    }
    c.fillStyle="#4c463d"; c.fillRect(0,0,3,H); c.fillRect(W/2,0,3,H);
  });
  const warmLouverMat=new T.MeshStandardMaterial({color:0xffffff,map:warmLouverMap,roughness:0.52,metalness:0.24});

  // Calibrated brushed metals
  const officeSpandrel=metal(0x636c74,.34);
  const officeCrownCap=metal(0x96a0aa,.36);
  // Gleaming brushed stainless steel street mega-columns
  const officeColumn=new T.MeshStandardMaterial({color:0xdce1e6,roughness:0.24,metalness:0.72});
  hk.satin(officeColumn,0.44);
  const darkMetal=metal(0x262b30,.28);
  const crownMetal=mat(0x9b9f9c,.45,.35);
  const bronzeTrim=metal(0x8a755e,.36); // warm champagne-bronze arcade fascia

  // 1C. Refined Narrow Horizontal-Course Warm Sandstone
  const gSize=far?512:1024;
  const graniteMap=repeatTex(gSize,gSize,(c,W,H)=>{
    const r=hk.rng(200403);
    const cols=4, rows=12, sw=W/cols, sh=H/rows; // narrow horizontal sandstone courses (~2.4 m x 0.56 m!)
    c.fillStyle="#c5b398"; c.fillRect(0,0,W,H);
    for(let row=0;row<rows;row++){
      const offset=(row%2)*(sw*0.48), rowTone=(r()-0.5)*5;
      for(let col=-1;col<=cols;col++){
        const x0=col*sw+offset, y0=row*sh;
        const d=(r()-0.5)*7+rowTone;
        c.fillStyle=`rgb(${Math.round(202+d)},${Math.round(184+d*0.92)},${Math.round(157+d*0.84)})`;
        c.fillRect(x0,y0,sw,sh);
        // Subtle horizontal sedimentary sandstone grain
        for(let v=0;v<4;v++){
          const vy=y0+r()*sh, vh=sh*(0.08+r()*0.10);
          c.fillStyle=r()<0.5?"rgba(155,134,106,0.06)":"rgba(232,222,204,0.06)";
          c.fillRect(x0,vy,sw,vh);
        }
        // Subtle vertical rain-stain streaks beneath eaves
        if(r()<0.25){
          c.fillStyle="rgba(118,102,80,0.05)";
          c.fillRect(x0+r()*sw,y0,sw*0.18,sh);
        }
        // Crisp narrow mortar joints
        c.fillStyle="rgba(104,89,70,0.42)"; c.fillRect(x0,y0,sw,1.8);
        c.fillStyle="rgba(104,89,70,0.28)"; c.fillRect(x0,y0,1.4,sh);
      }
    }
  });
  const graniteRough=repeatTex(gSize/2,gSize/2,(c,W,H)=>{
    const r=hk.rng(200404);
    const cols=4, rows=12, sw=W/cols, sh=H/rows;
    c.fillStyle="#cccccc"; c.fillRect(0,0,W,H);
    for(let row=0;row<rows;row++){
      const off=(row%2)*(sw*0.48);
      for(let col=-1;col<=cols;col++){
        const k=Math.round(196+r()*22);
        c.fillStyle=`rgb(${k},${k},${k})`;
        c.fillRect(col*sw+off+1,row*sh+1,sw-2,sh-2);
      }
    }
  },true);
  const brazilGranite=new T.MeshStandardMaterial({color:0xffffff,map:graniteMap,roughness:1.0,roughnessMap:graniteRough,metalness:0.03});
  hk.weathered(brazilGranite,2.4,6.0);
  const graniteAccent=new T.MeshStandardMaterial({color:0xf3ece0,map:graniteMap,roughness:1.0,roughnessMap:graniteRough,metalness:0.03});
  hk.weathered(graniteAccent,2.0,5.0);
  const graniteDark=new T.MeshStandardMaterial({color:0x9e8c74,map:graniteMap,roughness:1.0,roughnessMap:graniteRough,metalness:0.04});
  hk.weathered(graniteDark,1.8,4.2);

  // 1D. Cordis Warm Stone Palette
  //     (1) Smooth warm cream travertine/limestone slabs
  const travertineMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200421);
    const cols=2, rows=4, pw=W/cols, ph=H/rows;
    c.fillStyle="#d8ccba"; c.fillRect(0,0,W,H);
    for(let j=0;j<rows;j++) for(let i=0;i<cols;i++){
      const d=(r()-0.5)*10;
      c.fillStyle=`rgb(${Math.round(220+d)},${Math.round(209+d*0.95)},${Math.round(191+d*0.9)})`;
      c.fillRect(i*pw+2,j*ph+2,pw-4,ph-4);
      for(let v=0;v<6;v++){
        c.fillStyle=r()<0.5?"rgba(176,158,136,0.12)":"rgba(242,235,222,0.12)";
        c.fillRect(i*pw+2,j*ph+r()*ph,pw-4,2+r()*4);
      }
      c.fillStyle="rgba(96,84,70,0.48)"; c.fillRect(i*pw,j*ph,pw,2.2); c.fillRect(i*pw,j*ph,1.8,ph);
    }
  });
  const cordisTravertine=new T.MeshStandardMaterial({color:0xffffff,map:travertineMap,roughness:0.46,metalness:0.04});
  hk.weathered(cordisTravertine,1.2,4.0);

  //     (2) Warm buff-brown rough split-face ashlar stone
  const splitStoneMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200422);
    const cols=4, rows=10, sw=W/cols, sh=H/rows;
    c.fillStyle="#9b8368"; c.fillRect(0,0,W,H);
    for(let j=0;j<rows;j++){
      const off=(j%2)*(sw*0.5);
      for(let i=-1;i<=cols;i++){
        const d=(r()-0.5)*22;
        c.fillStyle=`rgb(${Math.round(170+d)},${Math.round(146+d*0.88)},${Math.round(118+d*0.78)})`;
        c.fillRect(i*sw+off+2,j*sh+2,sw-4,sh-4);
        c.fillStyle="rgba(232,216,192,0.22)"; c.fillRect(i*sw+off+2,j*sh+2,sw-4,3);
        c.fillStyle="rgba(72,56,40,0.58)"; c.fillRect(i*sw+off,j*sh,sw,2.4); c.fillRect(i*sw+off,j*sh,2.2,sh);
      }
    }
  });
  const cordisSplitStone=new T.MeshStandardMaterial({color:0xffffff,map:splitStoneMap,roughness:0.88,metalness:0.02});
  hk.weathered(cordisSplitStone,1.8,3.6);
  // Podium walls on Shanghai Street: larger beige blocks with straight joints (ref 27).
  const wallStone=new T.MeshStandardMaterial({color:0xdde2ee,map:splitStoneMap,roughness:.86,metalness:.02});

  //     (3) Warm beige-buff honed limestone/sandstone ashlar
  const westStoneMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200423);
    const cols=4, rows=6, pw=W/cols, ph=H/rows;
    c.fillStyle="#b8a286"; c.fillRect(0,0,W,H);
    for(let j=0;j<rows;j++){
      const off=(j%2)*(pw*0.35), rowWarm=(r()-0.5)*10;
      for(let i=-1;i<=cols;i++){
        const d=(r()-0.5)*18+rowWarm;
        const x0=i*pw+off, y0=j*ph;
        c.fillStyle=`rgb(${Math.round(202+d)},${Math.round(181+d*0.92)},${Math.round(152+d*0.84)})`;
        c.fillRect(x0+2,y0+2,pw-4,ph-4);
        // Natural horizontal honed-travertine sedimentary veins
        for(let v=0;v<6;v++){
          c.fillStyle=r()<0.5?"rgba(142,118,90,0.12)":"rgba(238,224,202,0.12)";
          c.fillRect(x0+2,y0+r()*ph,pw-4,1.5+r()*3.0);
        }
        // Subtle vertical rainwater stain streaks
        if(r()<0.35){
          c.fillStyle="rgba(104,88,68,0.08)";
          c.fillRect(x0+r()*pw,y0,pw*0.22,ph);
        }
        // Crisp recessed ashlar mortar joints
        c.fillStyle="rgba(86,72,56,0.56)"; c.fillRect(x0,y0,pw,2.4); c.fillRect(x0,y0,2.0,ph);
      }
    }
  });
  const cordisPodiumStone=new T.MeshStandardMaterial({color:0xffffff,map:westStoneMap,roughness:0.78,metalness:0.03});
  hk.weathered(cordisPodiumStone,2.6,4.5);

  //     (4) Bright luminous warm champagne-silver brushed aluminum panel cladding
  const aluPanelMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200409);
    const cols=2, rows=2, pw=W/cols, ph=H/rows;
    c.fillStyle="#dcd6ca"; c.fillRect(0,0,W,H);
    for(let j=0;j<rows;j++) for(let i=0;i<cols;i++){
      const k=Math.round(218+r()*14);
      const g=c.createLinearGradient(i*pw,j*ph,i*pw+pw,j*ph+ph);
      g.addColorStop(0,`rgb(${k+8},${k+5},${k})`);
      g.addColorStop(1,`rgb(${k-10},${k-12},${k-16})`);
      c.fillStyle=g; c.fillRect(i*pw+4,j*ph+4,pw-8,ph-8);
      // Subtle brushed metallic horizontal micro-sheen
      for(let s=0;s<14;s++){
        c.fillStyle=r()<0.5?"rgba(255,252,245,0.10)":"rgba(120,115,105,0.08)";
        c.fillRect(i*pw+4,j*ph+r()*ph,pw-8,2);
      }
      // Crisp dark anodized panel reveal seams matching 17.jpg!
      c.fillStyle="#3a3936"; c.fillRect(i*pw,j*ph,pw,4.0); c.fillRect(i*pw,j*ph,3.6,ph);
    }
  });
  const cordisPanelMat=new T.MeshStandardMaterial({color:0xc9c5bd,map:aluPanelMap,roughness:0.34,metalness:0.26});
  hk.satin(cordisPanelMat,0.30);

  // Deep shadow recessed gallery glass for Cordis curved East podium
  const cordisGalleryGlass=new T.MeshStandardMaterial({color:0x131b22,roughness:0.18,metalness:0.28});
  mirror(cordisGalleryGlass,"gallery",{pane:[1.9,3.72],bars:[.36],line:.05,pale:.20,amount:.34,tint:[.88,.90,.92],body:[.020,.024,.028]});

  // 1E. Glazing: Deep Blue-Green Atrium, Dark Mirror Entrance, Transparent Retail Shopfronts, Cordis Deep Teal Tower
  const atriumGlass=new T.MeshStandardMaterial({color:0x2c4250,roughness:0.2,metalness:0.1,transparent:!far,depthWrite:far});
  hk.glass("atrium_glass",atriumGlass,0.48,82,2.0);
  mirror(atriumGlass,far?"atrium-far":"atrium",{pane:[2.1,1.9],bars:[],line:.04,pale:.30,amount:far?.46:.36,tint:[.60,.92,.90],body:[.018,.062,.060],clear:far?0:.30});

  const entranceGlass=new T.MeshStandardMaterial({color:0x232c33,roughness:0.2,metalness:0.1});
  hk.glass("entrance_glass",entranceGlass,0.34,1200,1.6);
  mirror(entranceGlass,"entrance",{pane:[1.5,2.6],bars:[],amount:.36,pale:.14});
  // Smoked curtain wall behind the LP emblem: it mirrors the street darkly.
  const argyleEntranceGlass=new T.MeshStandardMaterial({color:0x10151a,roughness:0.2,metalness:0.1});
  hk.glass("argyle_entrance_glass",argyleEntranceGlass,0.14,1600,1.6);
  mirror(argyleEntranceGlass,"argyle",{uv:true,rooms:false,pane:[1.65,3.3],bars:[],amount:.24,pale:.10,body:[.012,.016,.021],wave:.02});
  const argyleMezzGlass=new T.MeshStandardMaterial({color:0x0e1318,roughness:0.2,metalness:0.1,transparent:!far,depthWrite:far});
  hk.glass("argyle_mezz_glass",argyleMezzGlass,0.14,1600,1.6);
  mirror(argyleMezzGlass,far?"mezz-far":"mezz",{pane:[1.75,4.4],bars:[],amount:.16,pale:.10,clear:far?0:.18});
  // Shop windows: clear, with the far pavement and sky faintly on them.
  const shopGlass=new T.MeshStandardMaterial({color:0x3b4d5a,roughness:0.2,metalness:0.1,transparent:!far,depthWrite:far});
  hk.glass("shop_glass",shopGlass,far?0.36:0.46,18,2.0);
  mirror(shopGlass,far?"shop-far":"shop",{pane:[2.4,9],bars:[],line:.03,amount:far?.3:.10,pale:.12,clear:far?0:.03});

  // Clear pale-greenish skybridge glass with crisp white vertical mullions
  const skybridgeGlass=new T.MeshStandardMaterial({
    color:0x9ac0c4, roughness:0.14, metalness:0.22,
    transparent:!far, opacity:far?1.0:0.34
  });
  hk.glass("skybridge_glass",skybridgeGlass,0.36,24,1.8);
  if(!far) mirror(skybridgeGlass,"bridge",{pane:[2.05,9],bars:[],line:.02,pale:.5,amount:.16,tint:[.80,1.02,1.0],body:[.12,.20,.19],clear:.24});

  // Crystal-clear spider-glazed Cordis 3-storey hotel lobby pavilion
  const lobbyGlass=new T.MeshStandardMaterial({
    color:0xc8dcd8, roughness:0.10, metalness:0.18,
    transparent:!far, opacity:far?1.0:0.24, depthWrite:far
  });
  hk.glass("cordis_lobby_glass",lobbyGlass,far?0.38:0.24,16,2.2);
  if(!far) mirror(lobbyGlass,"lobby",{pane:[2.1,1.95],bars:[],line:.018,pale:.34,amount:.20,tint:[.86,1.0,.86],body:[.060,.085,.058],clear:.17});

  // Shop interiors as seen from far off; the close tier builds its own (close/shops.js).
  const shopInteriorMap=repeatTex(512,256,(c,W,H)=>{
    const r=hk.rng(200407),w=W/6;
    for(let i=0;i<6;i++){const g=c.createLinearGradient(0,0,0,H),k=["#6a5140","#8f8577","#4a4744","#7d6a5e","#5d5a50","#927c68"][i];
      g.addColorStop(0,"#fff0cf");g.addColorStop(.2,k);g.addColorStop(1,"#1d1a18");c.fillStyle=g;c.fillRect(i*w,0,w-5,H);
      for(let j=0;j<9;j++){c.fillStyle=`rgba(${120+r()*120|0},${100+r()*90|0},${80+r()*90|0},.6)`;c.fillRect(i*w+6+r()*(w-24),H*(.35+r()*.45),8+r()*14,10+r()*26);}
      c.fillStyle="#18191c";c.fillRect(i*w-3,0,6,H);}
  });
  const warmShopGlow=new T.MeshStandardMaterial({
    color:0xffffff, map:shopInteriorMap, roughness:0.50, metalness:0.05,
    emissive:0xffd292, emissiveMap:shopInteriorMap, emissiveIntensity:0.52
  });

  const ledScreenMat=mat(0x1c2a3c,.3,.05,{emissive:0x27405f,emissiveIntensity:.4});

  // Hotel rooms: four storeys of 3.72 m a tile, counted on the 2016 photograph (ref 46); the glass colour is from the
  // unprocessed ones (refs 03, 29). A dark opening pair between two curtained panes, room by room.
  const cordisMap=repeatTex(tHi,tHi,(c,W,H)=>{
    const r=hk.rng(200408),pw=W/8,m=H/14.88;c.fillStyle="#1b2a2d";c.fillRect(0,0,W,H);
    for(let row=0;row<4;row++){const y=H-(.92+3.72*row+1.32)*m,h=2.64*m;
      for(const dy of y<0?[0,H]:[0])for(let i=0;i<8;i++){const x=i*pw,q=((row*7+i)*37%11)/11,open=i%4===1||i%4===2;
        c.fillStyle=open?`rgb(${26+q*16|0},${52+q*20|0},${56+q*20|0})`:`rgb(${84+q*44|0},${112+q*40|0},${106+q*38|0})`;c.fillRect(x,y+dy,pw,h);
        if(open){c.fillStyle="rgba(150,176,166,.5)";c.fillRect(x+(i%4===1?0:pw*.72),y+dy,pw*.28*(.4+q),h);}
        else for(let k=0;k<7;k++){c.fillStyle=k%2?"rgba(255,255,255,.10)":"rgba(20,40,36,.16)";c.fillRect(x+k*pw/7,y+dy,pw/9,h);}
        c.fillStyle="rgba(10,18,20,.75)";c.fillRect(x-W*.002,y+dy,W*.005,h);if(open)c.fillRect(x,y+dy+h*.72,pw,H*.004);}
      c.fillStyle="rgba(190,214,222,.16)";c.fillRect(0,y,W,h*.18);if(y<0)c.fillRect(0,y+H,W,h*.18);}
  });
  const cordisGlass=new T.MeshStandardMaterial({color:0xffffff,map:cordisMap,roughness:.22,metalness:.3});
  hk.glass("cordis_glass",cordisGlass,0.20,2400,2.0);
  // After dark about a third of the rooms have a light behind the curtain.
  cordisGlass.defines={...cordisGlass.defines,USE_UV:""};
  hk.shader(cordisGlass,"lp-rooms",`vec2 rm=vUv*vec2(2.,4.)+vec2(0.,.108),ri=floor(rm);float dark=1.-smoothstep(.13,1.,hkStrength);
    outgoingLight+=mix(vec3(.50,.36,.20),vec3(.40,.38,.33),lpH(ri+4.))*(.5+.6*lpH(ri+9.))*step(.68,lpH(ri+17.))*step(fract(rm.y),.71)*dark;`,eyes,LP);
  // Clear green glass round the foot of the hotel's south end, with a line at every floor (refs 02, 20).
  const lowGlass=mirror(new T.MeshStandardMaterial({color:0x24403a,roughness:.2,metalness:.1}),"low",{pane:[1.55,3.84],bars:[.5],line:.06,pale:.42,amount:.30,tint:[.84,1.0,.92],body:[.060,.105,.088]});

  const mallVaultMat=mat(0x717984,.58,.22);mallVaultMat.side=T.DoubleSide;
  const pergolaWhite=mat(0xdce0e3,.64,.12);
  hk.weathered(pergolaWhite,0.8,3.2);
  const cordisWhite=metal(0xdce2e6,.28);
  const cordisSilver=metal(0xc2c9cf,.42);
  const skybridgeSoffit=mat(0x85898c,.80,.10); // grey panels under the bridges (2025-11-07)
  hk.weathered(skybridgeSoffit,0.4,2.8);
  const poolWater=mat(0x2ea6cf,.15,.14,{emissive:0x105870,emissiveIntensity:0.20});

  // 1F. Street Paving: Warm Reddish-Brown Argyle Brick Pavers & Dark Grey Shanghai St Concrete Pavers
  const plazaMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200411);
    const cols=10, rows=20, bw=W/cols, bh=H/rows;
    c.fillStyle="#5a4940"; c.fillRect(0,0,W,H);
    for(let j=0;j<rows;j++){
      const off=(j%2)*(bw*0.5);
      for(let i=-1;i<=cols;i++){
        const warm=r()<0.55, k=(r()-0.5)*22;
        c.fillStyle=warm
          ?`rgb(${Math.round(146+k)},${Math.round(115+k*0.88)},${Math.round(101+k*0.80)})`
          :`rgb(${Math.round(126+k)},${Math.round(109+k*0.90)},${Math.round(100+k*0.86)})`;
        c.fillRect(i*bw+off+1.5,j*bh+1.5,bw-3,bh-3);
      }
    }
  });
  const plazaBrick=new T.MeshStandardMaterial({color:0xffffff,map:plazaMap,roughness:0.90,metalness:0.02});

  // Dark charcoal-grey rectangular concrete pavers for Shanghai St sidewalks
  const sidewalkMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200412);
    const cols=6, rows=12, pw=W/cols, ph=H/rows;
    c.fillStyle="#45484c"; c.fillRect(0,0,W,H);
    for(let j=0;j<rows;j++){
      const off=(j%2)*(pw*0.5);
      for(let i=-1;i<=cols;i++){
        const k=Math.round(92+r()*18);
        c.fillStyle=`rgb(${k},${k+1},${k+3})`;
        c.fillRect(i*pw+off+1.8,j*ph+1.8,pw-3.6,ph-3.6);
      }
    }
  });
  const sidewalkMat=new T.MeshStandardMaterial({color:0xffffff,map:sidewalkMap,roughness:0.92,metalness:0.01});

  const asphaltMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200413);
    c.fillStyle="#3a3e43"; c.fillRect(0,0,W,H);
    c.fillStyle="rgba(82,88,94,0.16)";
    c.fillRect(W*0.18,0,W*0.14,H); c.fillRect(W*0.68,0,W*0.14,H);
    for(let i=0;i<1800;i++){
      const v=r()<0.5?40:96;
      c.fillStyle=`rgba(${v},${v+2},${v+5},0.22)`;
      c.fillRect(r()*W,r()*H,2+r()*2,2+r()*2);
    }
  });
  const roadAsphalt=new T.MeshStandardMaterial({color:0xffffff,map:asphaltMap,roughness:0.95,metalness:0.01});

  const curbMat=mat(0x9a9ea4,.88,.02);
  hk.weathered(curbMat,0.4,1.8);
  const roofDeck=mat(0x63686d,.90,.04);
  hk.weathered(roofDeck,0.5,3.5);
  const yellowLine=mat(0xd9a830,.86,.02);
  const tactileYellow=mat(0xd8b236,.86,.02);
  const whiteLine=mat(0xdcdedf,.84,.02);

  // Oxidized dark charcoal-pewter antique bronze (upper) + rubbed warm burnished copper patina
  // Note: CanvasTexture has flipY=true, so y=0 is v=1 (top arms) and y=H is v=0 (bottom ground coils)!
  const bronzeMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200455);
    const g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#3a3d40"); g.addColorStop(0.55,"#46484b");
    g.addColorStop(0.74,"#5c3825"); g.addColorStop(0.88,"#7d462a"); g.addColorStop(1,"#8c4f30");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    for(let i=0;i<440;i++){
      const y=r()*H, rad=8+r()*36;
      const warm=y>H*0.72;
      c.fillStyle=warm?"rgba(156,86,48,0.22)":"rgba(104,108,112,0.14)";
      c.beginPath(); c.arc(r()*W,y,rad,0,pi*2); c.fill();
    }
  });
  const bronzeRough=repeatTex(256,256,(c,W,H)=>{
    const r=hk.rng(200456);
    const g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#8c8c8c"); g.addColorStop(0.70,"#6c6c6c"); g.addColorStop(1,"#424242");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    for(let i=0;i<180;i++){
      const k=Math.round(64+r()*86);
      c.fillStyle=`rgba(${k},${k},${k},0.28)`;
      c.fillRect(r()*W,r()*H,14+r()*24,10+r()*20);
    }
  },true);
  const bronzeSculpt=new T.MeshStandardMaterial({
    color:0xffffff, map:bronzeMap, roughness:1.0, roughnessMap:bronzeRough, metalness:0.78
  });
  hk.satin(bronzeSculpt,0.36);

  // Thick beveled brushed champagne-gold metallic for Argyle entrance LP monogram
  const goldBrushMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200488);
    const g=c.createLinearGradient(0,0,W,H);
    g.addColorStop(0,"#e6cb92"); g.addColorStop(0.5,"#d2b06f"); g.addColorStop(1,"#b99555");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    for(let y=0;y<H;y+=2){
      const k=Math.round((r()-0.5)*22);
      c.fillStyle=`rgba(${k>0?255:90},${k>0?240:70},${k>0?200:40},0.16)`;
      c.fillRect(0,y,W,1.5);
    }
  });
  const goldMonogram=new T.MeshStandardMaterial({
    color:0xffffff, map:goldBrushMap, roughness:0.26, metalness:0.74
  });
  hk.satin(goldMonogram,0.52);

  // Dark natural terrace paving, Cordis South Garden materials
  const shrubMat=mat(0x36542c,.92,.01,{vertexColors:true,side:T.DoubleSide});
  const purpleHedgeMat=mat(0x523140,.92,.01,{vertexColors:true,side:T.DoubleSide});
  const shrubBaseMat=mat(0x2d4525,.94,.01);
  hk.weathered(shrubBaseMat,0.6,2.2);

  // Lush multi-toned natural lawn grass
  const gardenLawnMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200471);
    c.fillStyle="#4c7a2d"; c.fillRect(0,0,W,H);
    for(let i=0;i<220;i++){
      const rad=12+r()*42, g0=Math.round(98+r()*42), r0=Math.round(58+r()*36), b0=Math.round(28+r()*22);
      c.fillStyle=`rgba(${r0},${g0},${b0},0.22)`;
      c.beginPath(); c.arc(r()*W,r()*H,rad,0,pi*2); c.fill();
    }
    for(let i=0;i<1600;i++){
      c.fillStyle=r()<0.5?"rgba(128,176,68,0.22)":"rgba(42,74,24,0.22)";
      c.fillRect(r()*W,r()*H,2,4+r()*5);
    }
  });
  const gardenLawnMat=new T.MeshStandardMaterial({color:0xffffff,map:gardenLawnMap,roughness:0.95,metalness:0.01});

  // Dark-grey horizontal split-stone retaining walls
  const gardenWallMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200472);
    const cols=4, rows=16, sw=W/cols, sh=H/rows;
    c.fillStyle="#3a3d40"; c.fillRect(0,0,W,H);
    for(let j=0;j<rows;j++){
      const off=(j%2)*(sw*0.48);
      for(let i=-1;i<=cols;i++){
        const k=Math.round(68+r()*30);
        c.fillStyle=`rgb(${k},${k+2},${k+3})`;
        c.fillRect(i*sw+off+2,j*sh+2,sw-4,sh-3);
        c.fillStyle="rgba(165,168,172,0.18)"; c.fillRect(i*sw+off+2,j*sh+2,sw-4,2.5);
        c.fillStyle="rgba(22,24,26,0.68)"; c.fillRect(i*sw+off,j*sh,sw,2.4);
      }
    }
  });
  const gardenRetainingMat=new T.MeshStandardMaterial({color:0xffffff,map:gardenWallMap,roughness:0.90,metalness:0.03});
  hk.weathered(gardenRetainingMat,1.6,3.4);

  // Turquoise-teal square rubber safety tiles for upper children's playground
  const playgroundMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200473);
    const n=8, s=W/n;
    c.fillStyle="#328c88"; c.fillRect(0,0,W,H);
    for(let j=0;j<n;j++) for(let i=0;i<n;i++){
      const d=(r()-0.5)*16;
      c.fillStyle=`rgb(${Math.round(58+d)},${Math.round(146+d)},${Math.round(140+d)})`;
      c.fillRect(i*s+2,j*s+2,s-4,s-4);
      c.fillStyle="rgba(26,64,62,0.34)"; c.fillRect(i*s,j*s,s,2); c.fillRect(i*s,j*s,2,s);
    }
  });
  const playgroundMat=new T.MeshStandardMaterial({color:0xffffff,map:playgroundMap,roughness:0.88,metalness:0.02});

  // Board-formed grey architectural concrete for spiral staircase
  const gardenConcreteMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200474);
    c.fillStyle="#8a8f94"; c.fillRect(0,0,W,H);
    for(let y=0;y<H;y+=32){
      const k=Math.round(132+r()*18);
      c.fillStyle=`rgb(${k},${k+3},${k+5})`; c.fillRect(0,y,W,30);
      c.fillStyle="rgba(58,62,66,0.30)"; c.fillRect(0,y,W,2);
    }
    for(let i=0;i<240;i++){
      const k=Math.round(90+r()*70);
      c.fillStyle=`rgba(${k},${k+2},${k+4},0.10)`;
      c.fillRect(r()*W,r()*H,16+r()*32,6+r()*14);
    }
  });
  const gardenConcreteMat=new T.MeshStandardMaterial({color:0xffffff,map:gardenConcreteMap,roughness:0.82,metalness:0.04});
  hk.weathered(gardenConcreteMat,1.2,3.0);

  // Sunken dark reflective water pool beneath spiral stair
  const darkPoolMat=mat(0x070a0a,.16,.1),bridgeStone=mat(0x454034,.22,.1),skybridgeGlassGreen=mat(0x1d7f63,.25,.1);

  // Light cool-grey stone tile paving for upper garden plaza & footpaths
  const gardenStoneMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200475);
    const n=8, s=W/n;
    c.fillStyle="#8a9096"; c.fillRect(0,0,W,H);
    for(let j=0;j<n;j++) for(let i=0;i<n;i++){
      const k=Math.round(156+r()*24);
      c.fillStyle=`rgb(${k},${k+2},${k+4})`;
      c.fillRect(i*s+2,j*s+2,s-4,s-4);
      c.fillStyle="rgba(68,72,76,0.34)"; c.fillRect(i*s,j*s,s,2); c.fillRect(i*s,j*s,2,s);
    }
  });
  const gardenPlazaMat=new T.MeshStandardMaterial({color:0xffffff,map:gardenStoneMap,roughness:0.86,metalness:0.02});
  hk.weathered(gardenPlazaMat,0.6,2.8);
  // Warm amber-peach coffered porte-cochère ceiling soffit
  const porteCochereMat=mat(0xe0aa72,.44,.04,{emissive:0xffb052,emissiveIntensity:0.74});

  // Emissive architectural / night materials (DAYTIME crown/domes cool metallic/glass, golden ONLY at night!)
  const towerDomeGlow=new T.MeshStandardMaterial({
    color:0x607382, roughness:0.24, metalness:0.34, emissive:0xff8418, emissiveIntensity:0.0
  });
  hk.glass("tower_dome_glass",towerDomeGlow,0.32,3600,1.5);
  const cordisDomeGlow=new T.MeshStandardMaterial({
    color:0x8e98a0, roughness:0.34, metalness:0.52, emissive:0xff8418, emissiveIntensity:0.0
  });
  hk.satin(cordisDomeGlow,0.34);

  const crownRimGlow=mat(0x9098a0,.34,.28,{emissive:0xff8a22,emissiveIntensity:0.0});
  const cordisNightBand=mat(0xd4dade,.38,.26,{emissive:0xffb648,emissiveIntensity:0.0});
  const officeNightWin=mat(0x3a4a56,.35,.15,{emissive:0xffe0a6,emissiveIntensity:0.0});
  const atriumGlow=mat(0xffe8c6,.40,0,{emissive:0xffcf88,emissiveIntensity:0.42});
  const xpressLed=mat(0xe8f4ff,.30,0,{emissive:0x62d6ff,emissiveIntensity:0.36});
  const uplightGlow=mat(0xfff0cc,.40,0,{emissive:0xffcb66,emissiveIntensity:0.22});

  function stadium(g,m,ax,az,bx,bz,r,y0,y1,segs=far?16:32){
    const h=y1-y0, ym=(y0+y1)/2;
    tube(g,m,ax,ym,az,r,h,r,segs);
    tube(g,m,bx,ym,bz,r,h,r,segs);
    const dx=bx-ax, dz=bz-az, len=Math.hypot(dx,dz);
    if(len>0.05) box(g,m,(ax+bx)/2,ym,(az+bz)/2,r*2,h,len,Math.atan2(dx,dz));
  }
  function stadiumBand(g,m,ax,az,bx,bz,r,y,h,segs=far?16:32){
    stadium(g,m,ax,az,bx,bz,r,y-h/2,y+h/2,segs);
  }

  const roundStone=mat(0xa89780,.85);
  if(!far&&window.langhamPlaceFinish) window.langhamPlaceFinish(kit,{LP,eyes,detail,roundStone,
    stone:[brazilGranite,graniteAccent],patch:graniteDark,column:officeColumn,panel:cordisPanelMat,silver:cordisSilver,podium:cordisPodiumStone,
    split:cordisSplitStone,ashlar:wallStone,pond:darkPoolMat,travertine:cordisTravertine,soffit:skybridgeSoffit,plaza:plazaBrick,walk:sidewalkMat,road:roadAsphalt,kerb:curbMat,
    lawn:gardenLawnMat,wall:gardenRetainingMat,terrace:gardenPlazaMat,concrete:gardenConcreteMat,vault:mallVaultMat,louver:officeLouver,
    darkLouver:darkLouverMat,rail:officeSpandrel,gallery:cordisGalleryGlass,bridge:bridgeStone,bronze:bronzeSculpt,emblem:goldMonogram,coffer:porteCochereMat});
  // Metric-UV merged collectors (1 draw call each!)
  const uvOffice=uvCollector(body,officeGlass);
  const uvOfficeRoof=uvCollector(roof,officeGlass);
  const uvLouver=uvCollector(body,officeLouver);
  const mallFascia=mat(0x999d9e,.6,.15),uvRoofStone=uvCollector(roof,roofDeck),uvRoofSlot=uvCollector(roof,darkMetal),uvFascia=uvCollector(roof,mallFascia);
  const uvFoot=uvCollector(body,darkLouverMat);
  const uvLouverRoof=uvCollector(roof,officeLouver);
  const uvGranite=uvCollector(body,brazilGranite,[9.6,6.8]);
  const uvGraniteAccent=uvCollector(body,graniteAccent);
  const uvGraniteDark=uvCollector(body,graniteDark,[9.6,6.8]);
  const uvCordisGlass=uvCollector(body,cordisGlass);
  const uvCordisPanel=uvCollector(body,cordisPanelMat);
  const uvCordisPodium=uvCollector(body,cordisPodiumStone);
  const uvCordisSplit=uvCollector(body,cordisSplitStone);
  const uvWall=uvCollector(body,wallStone);
  const uvCordisTrav=uvCollector(base,cordisTravertine);
  const uvCordisGallery=uvCollector(body,cordisGalleryGlass);
  const uvDarkLouver=uvCollector(body,darkLouverMat);
  const uvWarmLouver=uvCollector(body,warmLouverMat);
  const uvAtrium=uvCollector(body,atriumGlass);
  const uvEntrance=uvCollector(base,entranceGlass),lowSkin=uvCollector(body,lowGlass);
  const uvArgyleGlass=uvCollector(base,argyleEntranceGlass);
  const uvShopBack=uvCollector(base,warmShopGlow);
  const uvPlaza=uvCollector(ground,plazaBrick);
  const uvSidewalk=uvCollector(ground,sidewalkMat);
  const uvRoad=uvCollector(ground,roadAsphalt);
  const uvGardenWall=uvCollector(base,gardenRetainingMat);
  if(far){gardenLawnMat.color.set(0xb9a184);roadAsphalt.color.set(0xd8d2ca);}
  playgroundMat.color.set(0xaeb2ac);
  const uvGardenLawn=uvCollector(ground,gardenLawnMat);
  const uvPlayground=uvCollector(base,playgroundMat);
  const uvGardenPlaza=uvCollector(base,gardenPlazaMat);

  // 2. GROUND PLAZAS, DARK-GREY SHANGHAI ST SIDEWALKS & CARRIAGEWAY (scenery)
  // Argyle St corner plaza in warm reddish-brown interlocking brick pavers
  const argylePlaza=[[-48.0, 89.2], [ 0.4, 89.2], [ 0.4, 42.0], [-48.0, 42.0]];
  uvPlaza.uslab(argylePlaza,-0.22,0.22,2.2,2.2);
  // Site A Shanghai St & Portland St mall sidewalks in dark charcoal-grey rectangular concrete pavers
  const mallSidewalk=[[-48.0, 42.0], [ 0.4, 42.0], [ 0.4,-93.6], [-30.6,-93.6], [-30.6,-76.2], [-48.0,-76.2]];
  uvSidewalk.uslab(mallSidewalk,-0.22,0.22,2.4,2.4);

  // Shanghai Street asphalt carriageway (X = -0.2 .. +15.8)
  uvRoad.ubox(7.8,-0.10,-2.2,16.0,0.20,183.0,0,8.0,8.0);
  box(ground,curbMat,-0.25,0.04,-2.2,0.26,0.08,183.0);
  box(ground,curbMat,15.85,0.04,-11.2,0.26,0.08,165.0);
  if(far){
    for(const x of [0.5,15.12]) box(ground,yellowLine,x,0.01,-2.2,0.3,0.015,178.0);
    for(let z=-86;z<=84;z+=7.5) box(ground,whiteLine,7.8,0.01,z,0.16,0.015,3.2);
  }
  // Portland Street kerb lane.
  uvRoad.ubox(-50.1,-0.10,6.5,4.2,0.20,165.4,0,8.0,8.0);
  box(ground,curbMat,-48.05,0.04,6.5,0.26,0.08,165.4);

  // Site B dark-grey concrete sidewalk (Cordis Hong Kong + Mongkok Complex + South Garden L-parcel clear of SW apartment tower!)
  const siteBGround=[[15.8, 71.0], [47.2, 71.0], [47.2,-73.0], [32.6,-73.0], [32.6,-93.6], [15.8,-93.6]];
  uvSidewalk.uslab(siteBGround,-0.22,0.22,2.4,2.4);

  // Argyle Street northern kerb edge strip
  box(ground,curbMat,-23.8,0.04,89.15,48.6,0.08,0.28);
  uvRoad.ubox(-23.8,-0.10,91.2,48.6,0.20,3.8,0,8.0,8.0);

  // 3. LANGHAM PLACE OFFICE TOWER
  const OT={
    s0:[-35.30,53.59], s1:[-27.81,60.93], s2:[-20.32,68.27], s3:[-12.83,75.60],
    neA:[-41.21,65.76], neB:[-25.70,82.02],
    swA:[-23.07,47.91], swB:[-7.30,63.15],
    rMain:10.85, rStep:10.82, rNE:5.42, rSW:5.62,
    // Storeys and belts measured on the 2025-11-07 photograph from Argyle Street and checked on the 2006 one.
    storey:4.23, foot:23.8, ref1:[83.2,89.6], ref2:[184.8,191.6],
    hCheek:228.6, hS3:240.0, hS2:242.6, hS1:244.4, rDome:10.4, hDome:244.8
  };
  const segT=far?24:52, otTW=1, otTH=1; // uv in metres; mirror() draws the panes

  // The foot: glass and louvre bays set back behind free-standing columns under a dark slab edge at 24 m.
  // The entrance side stays open.
  for(const [cx,cz] of [OT.s3,OT.s0]){
    const r=OT.rMain-2.3;
    uvOffice.cyl(cx,cz,r,0.0,OT.foot,segT,1,1);
    for(const [a,b] of [[12.0,14.6],[21.2,23.7]]) uvFoot.cyl(cx,cz,r+0.16,a,b,far?14:26,1.6,1.6);
    uvCordisPanel.cyl(cx,cz,r+0.30,4.5,7.7,far?14:30,1.24,1.24);
  }
  uvOffice.stadium(...OT.s0,...OT.s3,OT.rMain,OT.foot,OT.ref1[0],segT,1,1);
  uvOffice.stadium(...OT.s0,...OT.s3,OT.rMain,OT.ref1[1],OT.ref2[0],segT,1,1);
  uvOffice.stadium(...OT.s0,...OT.s3,OT.rMain,OT.ref2[1],OT.hS3,segT,1,1);

  // Two warm pewter-bronze finely louvered refuge/mechanical drums
  uvLouver.stadium(...OT.s0,...OT.s3,OT.rMain-0.12,OT.ref1[0],OT.ref1[1],segT,3.4,3.4);
  uvLouver.stadium(...OT.s0,...OT.s3,OT.rMain-0.12,OT.ref2[0],OT.ref2[1],segT,3.4,3.4);
  for(const y of [OT.ref1[0],OT.ref1[1],OT.ref2[0],OT.ref2[1]]){
    stadiumBand(body,officeSpandrel,...OT.s0,...OT.s3,OT.rMain+0.15,y,0.30,segT);
  }

  // Two louvred terraces step up from the west to the dome on the highest lobe (refs 22, 29, 43).
  stadiumBand(roof,roofDeck,...OT.s0,...OT.s3,OT.rMain-0.24,OT.hS3-0.14,0.28,segT);
  stadiumBand(roof,officeSpandrel,...OT.s0,...OT.s3,OT.rMain+0.10,OT.hS3+0.12,0.52,segT);
  for(const [e,r,y0,y1] of [[OT.s2,OT.rStep-.2,OT.hS3,OT.hS2],[OT.s1,OT.rStep-.6,OT.hS2,OT.hS1]]){
    uvLouverRoof.stadium(...OT.s0,...e,r,y0,y1,segT,3.0,3.0);
    stadiumBand(roof,roofDeck,...OT.s0,...e,r-0.24,y1-0.14,0.28,segT);
    stadiumBand(roof,officeSpandrel,...OT.s0,...e,r+0.16,y1+0.10,0.40,segT);
    stadiumBand(roof,crownRimGlow,...OT.s0,...e,r+0.12,y1-0.25,0.20,segT);
  }

  uvLouverRoof.cyl(...OT.s0,OT.rMain+.12,234.2,239.4,segT,3.0,3.0,pi*.75,pi);
  // The upper half of the south-west lobe ends one floor higher (ref 29).
  uvOffice.stadium(...OT.swA,-15.2,55.5,OT.rSW-.05,OT.hCheek,OT.hCheek+4.2,far?14:24,1,1);
  stadiumBand(roof,roofDeck,...OT.swA,-15.2,55.5,OT.rSW-.25,OT.hCheek+4.1,.24,far?14:24);

  // Flanking diagonal cheek lobes + bright white structural columns & V-braces inside recessed refuge crevices
  for(const [ax,az,bx,bz,r,isNE] of [
    [...OT.neA,...OT.neB,OT.rNE,true],
    [...OT.swA,...OT.swB,OT.rSW,false]
  ]){
    const cs=far?14:24;
    if(!isNE){
      uvOffice.stadium(ax,az,bx,bz,r-1.3,0.0,OT.foot,cs,otTW,otTH);
      for(const [a,b] of [[12.0,14.6],[21.2,23.7]]) uvFoot.stadium(ax,az,bx,bz,r-1.15,a,b,cs,1.6,1.6);
      uvCordisPanel.stadium(ax,az,bx,bz,r-1.0,4.5,7.7,cs,1.24,1.24);
      for(const a of [-1.2,-.35,.5]) tube(base,officeColumn,bx+(r-.55)*Math.cos(a),12,bz+(r-.55)*Math.sin(a),.72,24,.72,far?10:24);
    }
    uvOffice.stadium(ax,az,bx,bz,r,OT.foot,OT.ref1[0],cs,otTW,otTH);
    uvOffice.stadium(ax,az,bx,bz,r,OT.ref1[1],OT.ref2[0],cs,otTW,otTH);
    uvOffice.stadium(ax,az,bx,bz,r,OT.ref2[1],OT.hCheek,cs,otTW,otTH);
    for(const [y0,y1] of [OT.ref1,OT.ref2]){
      // Warm pewter louvered recessed core (NOT pitch black!) — preserves exact spatial probe #4!
      stadium(body,officeLouver,ax,az,bx,bz,r-2.3,y0,y1,far?10:16);
      stadiumBand(body,officeSpandrel,ax,az,bx,bz,r+0.12,y0,0.44,cs);
      stadiumBand(body,officeSpandrel,ax,az,bx,bz,r+0.12,y1,0.44,cs);
      const mx=(ax+bx)/2, mz=(az+bz)/2;
      const nx=isNE?-0.707:0.707, nz=isNE?0.707:-0.707;
      // Bold bright white structural columns & diagonal V-bracing visible in BOTH outer cheek AND lobe crevices
      const pA=[ax+nx*(r-0.75),y0,az+nz*(r-0.75)];
      const pM=[mx+nx*(r-0.75),y1,mz+nz*(r-0.75)];
      const pB=[bx+nx*(r-0.75),y0,bz+nz*(r-0.75)];
      tube(body,cordisWhite,pA[0],(y0+y1)/2,pA[2],0.68,y1-y0,0.68,far?8:14);
      tube(body,cordisWhite,pB[0],(y0+y1)/2,pB[2],0.68,y1-y0,0.68,far?8:14);
      beam(body,cordisWhite,pA,pM,0.54,0.54);
      beam(body,cordisWhite,pB,pM,0.54,0.54);
      // Exposed white structural columns standing prominently right in the lobe-crevice notch
      const dx=bx-ax, dz=bz-az, dl=Math.hypot(dx,dz);
      const tx=dx/dl, tz=dz/dl;
      for(const [cx,cz] of [[ax-tx*(r-0.9),az-tz*(r-0.9)],[bx+tx*(r-0.9),bz+tz*(r-0.9)]]){
        tube(body,cordisWhite,cx,(y0+y1)/2,cz,0.64,y1-y0,0.64,far?8:14);
      }
      if(!far){
        beam(body,cordisWhite,[ax+nx*(r-0.75),y1,az+nz*(r-0.75)],[mx+nx*(r-0.75),y0,mz+nz*(r-0.75)],0.44,0.44);
        beam(body,cordisWhite,[bx+nx*(r-0.75),y1,bz+nz*(r-0.75)],[mx+nx*(r-0.75),y0,mz+nz*(r-0.75)],0.44,0.44);
      }
    }
    // Recessed dark mechanical roof deck + crisp parapet coping on cheek lobes (NO bright blank grey flats!)
    stadiumBand(roof,roofDeck,ax,az,bx,bz,r-0.20,OT.hCheek-0.12,0.24,cs);
    stadiumBand(roof,officeSpandrel,ax,az,bx,bz,r+0.08,OT.hCheek+0.12,0.50,cs);
    if(!far) stadiumBand(roof,officeLouver,ax,az,bx,bz,r-1.8,OT.hCheek+0.65,1.25,far?10:16);
  }

  // Rails that stand off the middle drum on brackets: every fourth floor below the first belt, every second
  // between the belts, every floor above (2006 and 2025-11-07). The side lobes have none.
  const F=OT.storey,rails=[];
  for(let y=OT.ref1[0]-13.8;y>32;y-=4*F) rails.push(y);
  for(let y=OT.ref1[1]+1.2;y<OT.ref2[0]-3;y+=2*F) rails.push(y);
  for(let y=OT.ref2[1]+1.0;y<OT.hS3-1;y+=F) rails.push(y);
  for(const y of rails){
    stadiumBand(body,officeSpandrel,...OT.s0,...OT.s3,OT.rMain+(far?0.34:0.46),y,far?0.42:0.17,far?14:36);
    if(!far) stadiumBand(body,officeSpandrel,...OT.s0,...OT.s3,OT.rMain+0.30,y-0.48,0.09,30);
  }
  // Dark slab edges over the foot and one double-height floor above it (c10, c12).
  for(const y of [24.5,31.3]){
    stadiumBand(body,darkMetal,...OT.s0,...OT.s3,OT.rMain+0.55,y,1.15,far?18:44);
    for(const [a,b,r] of [[OT.neA,OT.neB,OT.rNE],[OT.swA,OT.swB,OT.rSW]]) stadiumBand(body,darkMetal,...a,...b,r+0.45,y,1.0,far?14:30);
  }

  // The dome: slats over a dark core that glows at night. Near by, the slats come from Blender.
  const domeGeo=new T.SphereGeometry(1,far?16:36,far?10:18,0,pi*2,0,pi/2);
  {
    const [x,z]=OT.s0,R=OT.rDome,core=new T.Mesh(domeGeo,towerDomeGlow);
    core.position.set(x,OT.hDome,z);core.scale.setScalar(R-.7);roof.add(core);
    tube(roof,darkMetal,x,OT.hDome-.9,z,R-.35,1.8,R-.35,far?24:48);
    if(far){
      const pr=[[R+.35,-1.7],[R+.35,-.1]];
      for(let k=0;k<9;k++){const a=(3+k*9.6)*pi/180,b=a+.115;pr.push([(R-.6)*Math.cos(a),(R-.6)*Math.sin(a)],[R*Math.cos(a),R*Math.sin(a)],[R*Math.cos(b),R*Math.sin(b)],[(R-.6)*Math.cos(b),(R-.6)*Math.sin(b)]);}
      const m=new T.Mesh(new T.LatheGeometry(pr.map(q=>new T.Vector2(...q)),24),crownMetal);m.position.set(x,OT.hDome,z);roof.add(m);
    }
  }

  // Free-standing columns in rolled stainless steel, two storeys clear of the glass, up to the slab edge.
  for(let k=0;k<7;k++){
    const a=-0.35+k*0.48;
    tube(base,officeColumn,OT.s3[0]+(OT.rMain-1.0)*Math.cos(a),12.0,OT.s3[1]+(OT.rMain-1.0)*Math.sin(a),0.80,24.0,0.80,far?10:28);
  }
  for(const a of [2.9,3.5,4.1]) tube(base,officeColumn,OT.s0[0]+(OT.rMain-1.0)*Math.cos(a),12.0,OT.s0[1]+(OT.rMain-1.0)*Math.sin(a),0.80,24.0,0.80,far?10:28);
  if(far)uvShopBack.cyl(OT.swB[0],OT.swB[1],OT.rSW-1.2,0.1,4.4,far?8:18,7.5,5.0,-1.4,2.2);
  if(far)uvShopBack.cyl(OT.s3[0],OT.s3[1],OT.rMain-2.12,0.1,4.4,far?10:20,7.5,5.0,-0.45,3.2);
  for(const [cx,cz,r] of [[-44.10,68.20,0.84],[-27.95,84.10,0.84]]) tube(base,officeColumn,cx,12.0,cz,r,24.0,r,far?10:28);

  // 3B. Argyle Street entrance. Black glass runs back from the edge of the tower and curves down to the doors like
  //     a funnel, with folded mirror glass on both sides (refs 24, 25, 47). ENT turns (along, outwards, y) into x, y, z.
  //     Doors, lamps, letters and shops: close/entrance.js.
  const ENT=(u,d,y)=>[-32.6+(u-d)*Math.SQRT1_2,y,72.8+(u+d)*Math.SQRT1_2],entRot=-pi/4;
  const funnel=t=>({d:5.7-6.1*Math.sin(t*pi/2),y:19.6-9.4*(1-Math.cos(t*pi/2)),w:10.4-3.8*t});
  {
    stadium(base,argyleMezzGlass,...OT.neA,...OT.neB,OT.rNE-.1,23.4,23.8,far?12:28);
    uvOffice.stadium(...OT.s0,...OT.s3,8.0,0,OT.foot,far?12:24,1,1); // core behind the entrance
    const n=far?5:12,m=far?2:8,out=ENT(0,14,3),q=(t,s)=>ENT(s*(10.6-4*t),5-5.4*Math.sin(t*pi/2),6.8);
    const run=(c,g)=>Array.from({length:c+1},(_,i)=>g(i/c));
    uvArgyleGlass.sheet(run(m,s=>run(n,t=>{const a=funnel(t);return ENT(a.w*(s*2-1),a.d,a.y);})),out,false);
    for(const s of [-1,1]) uvOffice.sheet(run(n,t=>{const a=funnel(t),p=q(t,s),e=ENT(a.w*s,a.d,a.y);return run(far?1:6,h=>p.map((c,j)=>c+(e[j]-c)*h));}),ENT(0,8,9));
    uvOffice.four(ENT(-10.5,5.7,19.6),ENT(10.5,5.7,19.6),ENT(10.5,5.7,23.9),ENT(-10.5,5.7,23.9),out);
    uvArgyleGlass.four(ENT(-6.7,-.42,4.4),ENT(6.7,-.42,4.4),ENT(6.7,-.42,10.4),ENT(-6.7,-.42,10.4),out);
    beam(base,darkMetal,ENT(-10.5,5.72,19.6),ENT(10.5,5.72,19.6),.2,.24);
    // Corner shops left and right of the doors: pale fascia boxes over glass.
    for(const [u,y,h,w,e] of [[-7.1,5.8,2.5,6.7,3.2],[7.7,5.9,2.6,7.4,3.0]]){const p=ENT(u,e,y);uvCordisPanel.ubox(...p,w,h,3.2,entRot,1.24,1.24);
      if(far) uvShopBack.ubox(...ENT(u,e+.9,2.3),w,4.6,.3,entRot,7,4.6);}
    if(far) uvShopBack.ubox(...ENT(0,-.6,2.2),12,4.4,.3,entRot,8,4.4);
  }

  // 4. LANGHAM PLACE SHOPPING MALL (15 storeys, inward-canted sandstone prow & glass atrium)
  // 4A. Ground-Floor Active Luxury Retail Arcade
  uvGraniteDark.ubox(-23.5,2.60,-16.0,22.2,5.20,118.0,0,7.2,5.4);
  // Warm champagne-bronze brushed metallic upper shopfront fascia band along BOTH streets
  box(base,bronzeTrim,-37.48,4.72,-12.0,0.48,0.92,112.0);
  box(base,bronzeTrim,-9.02,4.72,-10.0,0.48,0.92,108.0);
  // Dark interior retail ceiling soffits & reflective storefront glazing; close tier populates 28 UNIQUE 3D recessed shop alcoves in details.js!
  box(base,darkMetal,-36.2,4.35,-8.0,2.4,0.16,104.0);
  box(base,shopGlass,-37.38,2.15,-8.0,0.10,4.25,104.0);
  box(base,darkMetal,-10.3,4.35,-6.0,2.4,0.16,100.0);
  box(base,shopGlass,-9.12,2.15,-6.0,0.10,4.25,100.0);
  if(far){
    uvShopBack.ubox(-35.25,2.15,-8.0,0.24,4.20,102.0,0,10.5,4.2);
    uvShopBack.ubox(-11.25,2.15,-6.0,0.24,4.20,98.0,0,10.5,4.2);
  }
  // Dark stone closes the wall between the shop beam and the overhanging stone (ref 04).
  uvGraniteDark.ubox(-36.6,5.0,-41.5,2.2,.7,69.8,0,7.2,5.4);uvGraniteDark.ubox(-10.2,5.0,-46,2.6,.7,60.8,0,7.2,5.4);
  uvGraniteDark.ubox(-34.2,2.7,-75.6,8.6,5.4,1.5,0,7.2,5.4);
  // Articulated arcade piers with dark mullion reveals & brushed stainless-steel base plinths
  for(let z=-56;z<=42;z+=7.0){
    box(base,bronzeTrim,-37.48,2.20,z,0.44,4.35,0.50);
    box(base,officeColumn,-37.48,0.28,z,0.50,0.56,0.56);
    box(base,darkMetal,-37.42,2.15,z+3.5,0.14,4.25,0.12);
    box(base,bronzeTrim,-9.02,2.20,z,0.44,4.35,0.50);
    box(base,officeColumn,-9.02,0.28,z,0.50,0.56,0.56);
    if(z<40)box(base,darkMetal,-9.08,2.15,z+3.5,0.14,4.25,0.12);
  }

  // Round stone columns out on both pavements, under the overhang (2013, 2022-09-05).
  for(let z=-34;z<=40;z+=9.25){if(Math.abs(z-8)>1)tube(base,roundStone,-7.0,3.2,z,.52,6.4,.52,far?8:24);if(z>5)tube(base,roundStone,-41.2,4.2,z,.52,8.4,.52,far?8:24);}
  // 4B. Folded sandstone. Every facet is flat; rows are cross-sections [x, y, z] from the lip upwards.
  //     Portland Street from 2025-10-11 (camera solved on the tower), Shanghai Street from 2022 and 2025-11-07.
  const MALL={
    // The wedge that hangs over the Portland Street pavement: south face, long street face, north end.
    A:[-42.2,7.2,4.3],P:[-43.0,16.2,10.2],SB:[-37.0,7.2,3.9],ST:[-37.4,10.8,4.9],NB:[-45.0,11.2,43.6],NT:[-46.2,21.8,45.0],
    // The arched roof: s runs 0 (Shanghai Street) to 1 (Portland Street), z from the tower to the south end.
    // It rises over the hall, crests south of the middle and comes down to the south corner (refs 22, 46).
    roof(s,t){const zN=43.4-15.5*s,z=zN+(-80-zN)*t,top=59.2+(20.9+2.5*s)*Math.sin(t*pi/2/(.67-.07*s))+1.4*Math.sin(pi*s)*Math.sin(pi*t);
      return {x:-6.8-34.4*s,z,top,low:Math.min(top-1.3,58+(14.3-1.8*s)*(1-(1-t)**6))};},
    at(s,z){const zN=43.4-15.5*s;return this.roof(s,Math.min(1,Math.max(0,(zN-z)/(zN+80))));},
    // East and west stone walls of the southern block, z from south to north. In the east the top edge falls to the south corner.
    east:[[[-37.6,5.1,-76.4],[-42.4,6.2,-76.4],[-43.6,22,-76.4],[-43.3,47,-76.4]],
      [[-37.6,5.1,-54],[-43.2,7.6,-54],[-44.6,31,-54],[-43.4,61.5,-54]],
      [[-37.6,5.1,-38],[-42.4,6.0,-38],[-43.0,19,-38],[-44.2,62.5,-38]],
      [[-37.6,5.1,-20],[-41.0,8.6,-20],[-44.4,34,-20],[-43.4,64,-20]],
      [[-37.0,5.1,-7.6],[-38.2,9.0,-7.6],[-39.0,27,-7.6],[-41.8,65,-7.6]]],
    west:[[[-9.0,5.1,-76.4],[-7.4,7.6,-76.4],[-6.8,21,-76.4],[-7.6,65,-76.4]],
      [[-9.0,5.1,-55],[-5.0,9.6,-55],[-4.4,24,-55],[-7.4,65,-55]],
      [[-9.0,5.1,-34],[-4.2,8.4,-34],[-3.6,17,-34],[-6.4,65,-34]],
      [[-9.0,5.1,-13],[-4.0,7.2,-13],[-4.4,28,-13],[-7.4,65,-13]],
      [[-9.0,5.1,-3.0],[-4.6,6.9,-3.0],[-5.0,21,-3.0],[-9.0,30,-3.0]],
      [[-9.0,5.1,13],[-5.4,6.4,13],[-4.8,11.4,13],[-9.0,17.4,13]],
      [[-9.0,5.1,30],[-6.2,6.2,30],[-6.0,11.0,30],[-9.0,15.4,30]],
      [[-9.0,5.1,46.5],[-7.1,6.2,46.5],[-6.7,11.0,46.5],[-9.0,15.4,46.5]]]
  };
  {
    const prowSteel=mat(0x5c676d,.45,.35),{A,P,SB,ST,NB,NT,east,west}=MALL,E=[-90,20,20],W=[40,20,0],down=[-30,-90,10],up=[-30,200,0],N=[-23,20,200],S=[-23,20,-200];
    uvGranite.four(SB,A,P,ST,[-40,10,-80]);
    uvGranite.tri(A,NB,NT,E);uvGranite.tri(A,NT,P,E);
    const nIn=[-38.0,15.4,45.2],nLow=[-38.0,8.2,43.4],sIn=[-36.8,5.2,3.6];
    uvGranite.four(NB,nLow,nIn,NT,N);
    // Soffit, clad in the same stone.
    uvGranite.tri(SB,A,sIn,down);uvGranite.tri(A,NB,sIn,down);uvGranite.tri(NB,nLow,sIn,down);
    // Planted ledge behind the top edge.
    uvGranite.tri(P,NT,ST,up);uvGranite.tri(NT,nIn,ST,up);
    // The stone blade between the wedge and the tower, and the pale spire south of the glass prow.
    uvGranite.four([-41.6,16.5,29],[-41.0,17.5,36.5],[-39.6,28.5,33.5],[-41.0,27.6,30.4],E);
    uvGranite.four([-41.0,16.5,29],[-40.4,17.5,36.5],[-39.0,28.5,33.5],[-40.4,27.6,30.4],[90,20,20]);
    uvGranite.four([-41.0,27.6,30.4],[-39.6,28.5,33.5],[-39.0,28.5,33.5],[-40.4,27.6,30.4],up);
    uvGranite.four([-41.6,16.5,29],[-41.0,27.6,30.4],[-40.4,27.6,30.4],[-41.0,16.5,29],S);
    tube(body,cordisWhite,-43.6,39.0,-8.6,0.62,32.0,0.10,far?8:16);
    tube(body,cordisWhite,-43.6,20.6,-8.6,0.16,4.8,0.62,far?8:16);
    beam(body,cordisWhite,[-43.6,30,-8.6],[-39.8,30,-9.4],0.3,0.3);
    const under=o=>a=>a[1]<5.2?[a[0]+Math.sign(o[0]),-90,a[2]]:o; // the lowest strip is a soffit and faces down
    uvGranite.skin(east,under(E));uvGranite.skin(west,under(W));
    // Ends of the southern block, the ledge behind the top of its walls and the dark storey set back under the roof.
    const cap=(rows,i,out,y)=>{const r=rows[i],q=[-23,5.1,r[0][2]];for(let k=1;k+1<r.length;k++)uvGranite.tri(q,r[k],r[k+1],out);uvGranite.tri(q,r[r.length-1],[-23,y,r[0][2]],out);};
    cap(east,0,S,62);cap(west,0,S,65);cap(east,4,N,65);
    for(const [rows,x,s,out] of [[east,-39.4,.95,E],[west,-10.8,.1,W]])for(let i=rows===east?1:0;i<(rows===east?4:3);i++){
      const a=rows[i][3],b=rows[i+1][3],c=[x,a[1]-.8,a[2]],d=[x,b[1]-.8,b[2]];
      uvRoofStone.four([a[0],a[1]-.8,a[2]],[b[0],b[1]-.8,b[2]],d,c,up);
      uvFascia.four(c,d,[x,MALL.at(s,b[2]).low+.4,b[2]],[x,MALL.at(s,a[2]).low+.4,a[2]],out);
      beam(roof,mallFascia,a,b,.5,.35);
    }
    // Plant boxes on the ledge (ref 22).
    for(const [z,l,h,y] of [[-46,10,2.0,61.6],[-31,12,2.6,62.6],[-19,8.5,4.4,63.6],[-11,4.5,3.2,64.2]]){box(roof,cordisTravertine,-41.3,y+h/2,z,2.9,h,l);box(roof,roofDeck,-41.3,y+h+.06,z,3.1,.14,l+.2);}
    // South corner: a wedge of green glass between the sloping stone edge and the roof, on two raking columns.
    {const z=-76.4,V=east[0][3],J=east[1][3],K=[-43.4,65.2,-54],C=[-43.3,62.3,z],w=[-30.2,56.7,z],u=[-30.2,64.6,z],i=[-39.4,65.2,-54],S1=MALL.at(.95,-54).low+.3,S2=MALL.at(.8,-76).low+.3;
      uvAtrium.four(V,J,K,C,E);uvAtrium.four(V,w,u,C,S);uvAtrium.four(C,K,i,u,up);
      uvAtrium.four(i,u,[u[0],S2,z],[i[0],S1,-54],E);uvAtrium.four(u,[-9,64.6,z],[-9,S2,z],[u[0],S2,z],S);
      for(const [a,b] of [[V,C],[C,K],[C,u],[K,i],[V,J],[V,w]]) beam(body,prowSteel,a,b,.3,.3);
      for(const b of [[-41.4,62.6,-75.6],[-37.2,63,-74.6]]) beam(body,cordisWhite,[-40.0,MALL.at(.95,-78).low,-78],b,.75,.75);}
    uvGranite.skin([[...west[7]],[[-14,5.1,49],[-14,6.2,49],[-14,11,49],[-14,15.4,49]]],N);uvGranite.ubox(-23,7.7,46,27,15.4,5.6,0,9.6,6.8);
    for(let i=0;i<4;i++){
      const a=east[i][3],b=east[i+1][3],m=[-23,72,a[2]],n=[-23,72,b[2]];
      uvRoofStone.four(a,b,n,m,up);
      if(i<3){const c=west[i][3],d=west[i+1][3];uvRoofStone.four(c,d,[-23,72,d[2]],[-23,72,c[2]],up);}
    }
    for(let i=0;i<3;i++){const a=west[4+i][3],b=west[5+i][3];uvGranite.four(a,b,[-10.2,b[1]-.6,b[2]],[-10.2,a[1]-.6,a[2]],up);}
    // Rectangles of small dark stones let into the folds.
    const inlay=(rows,i,u0,u1,k,v0,v1,out)=>{const at=(u,v)=>{const a=rows[i],b=rows[i+1],L=(p,q,t)=>p.map((c,j)=>c+(q[j]-c)*t);return L(L(a[k],b[k],u),L(a[k+1],b[k+1],u),v);};
      const o=(p)=>[p[0]+out*.10,p[1],p[2]];uvGraniteDark.four(o(at(u0,v0)),o(at(u1,v0)),o(at(u1,v1)),o(at(u0,v1)),out>0?W:E);};
    for(const [i,u0,u1,k,v0,v1] of [[0,.62,.80,1,.62,.90],[1,.18,.44,1,.30,.62],[1,.58,.72,2,.07,.12],[2,.20,.34,2,.05,.11],[2,.62,.90,1,.12,.30],[3,.30,.62,1,.10,.26],[1,.30,.42,2,.40,.45],[2,.52,.62,2,.44,.49]]) inlay(west,i,u0,u1,k,v0,v1,1);
    for(const [i,u0,u1,k,v0,v1] of [[0,.30,.55,1,.50,.72],[1,.50,.72,2,.10,.17],[2,.30,.48,1,.35,.62],[1,.20,.32,2,.50,.55]]) inlay(east,i,u0,u1,k,v0,v1,-1);
    const onWedge=(u,v)=>{const L=(p,q,t)=>p.map((c,j)=>c+(q[j]-c)*t);const p=L(L(A,NB,u),L(P,NT,u),v);return[p[0]-.16,p[1],p[2]];};
    for(const [u,v] of [[.13,.72],[.62,.60],[.90,.55]]) uvGraniteDark.four(onWedge(u,v),onWedge(u+.05,v),onWedge(u+.05,v+.16),onWedge(u,v+.16),E);
    // Glazed bay hung high in the stone on Portland Street (2013 photograph from Argyle Street).
    const g=[[-43.6,44,-31],[-46.4,48,-30],[-46.0,62,-29],[-43.8,63,-29]],h=[[-43.8,44,-18.5],[-46.6,46,-20],[-46.2,62,-20.5],[-43.6,63,-20]];
    uvAtrium.skin([g,h],E);uvAtrium.four(g[0],g[1],g[2],g[3],S);uvAtrium.four(h[0],h[1],h[2],h[3],N);
    for(const r of [g,h])for(let k=0;k<3;k++)beam(body,darkMetal,r[k],r[k+1],.26,.26);
    for(let k=0;k<4;k++)beam(body,darkMetal,g[k],h[k],.26,.26);
  }

  // Stepped South Shantung Street Wing (Z = -92.2 .. -76.5, X = -30.2 .. -2.7)
  uvGranite.ubox(-16.45,32.4,-84.35,27.46,64.8,15.7,0,9.6,6.8);
  box(body,roofDeck,-16.45,64.9,-84.35,26.6,0.30,14.8);
  for(const [x,z,w,d] of [[-16.45,-92.0,27.5,.5],[-30.0,-84.35,.5,15.7],[-2.9,-84.35,.5,15.7]]) uvGranite.ubox(x,65.5,z,w,1.5,d,0,9.6,6.8);
  box(body,cordisTravertine,-17.6,67.8,-85.6,20.5,5.6,10.2);box(body,roofDeck,-17.6,70.7,-85.6,20.9,.24,10.6);
  for(const xCol of [-24.0,-16.45,-8.9]){
    uvWarmLouver.ubox(xCol,21.0,-92.24,4.8,3.2,0.16,0,1.8,1.8);
    uvWarmLouver.ubox(xCol,33.0,-92.24,4.8,3.2,0.16,0,1.8,1.8);
  }
  box(base,shopGlass,-16.45,2.40,-92.25,18.0,4.60,0.18);
  uvShopBack.ubox(-16.45,2.30,-91.45,17.2,4.20,0.22,0,9.0,4.2);
  box(base,bronzeTrim,-16.45,4.90,-92.85,19.4,0.55,1.65);

  // 4D. Glass walls under the arched roof: flat planes with a fine grid, no heavy mullions; the lattice
  //     masts stand inside them (2025-10-11, 2016 aerial).
  {
    const E=[-90,40,10],W=[60,40,10],N=[-23,40,200];
    const wall=(x,s,z0,z1,y0,out)=>{const n=8;for(let i=0;i<n;i++){const at=u=>{const z=z0+(z1-z0)*u;return [z,MALL.at(s,z).low+.6];};
      const [a,ya]=at(i/n),[b,yb]=at((i+1)/n);uvAtrium.four([x,y0,a],[x,y0,b],[x,yb,b],[x,ya,a],out);}};
    wall(-37.2,.9,-7.6,29,5.2,E);wall(-9.0,.08,-13,42.6,14.6,W);
    // Lower glazed link between the hall and the tower.
    uvAtrium.four([-37.0,5.2,29],[-37.0,5.2,43.5],[-37.0,50,43.5],[-37.0,50,29],E);
    uvAtrium.four([-37.0,14,43.5],[-9.0,14,43.5],[-9.0,50,43.5],[-37.0,50,43.5],N);
    box(body,roofDeck,-23.0,50.0,36.4,28.2,.4,14.6);
    // The faceted glass prow over the wedge.
    const prowSteel=mat(0x5c676d,.45,.35),top=[[-37.3,27.4,-5],[-42,25.5,11.5],[-37.3,27,18]],mid=[[-38.6,18.4,-1.5],[-41.6,19.3,9.2],[-37.3,19.6,15]],low=[[-37.3,15.4,0],[-40,15.8,8.9],[-37.3,16,13]],up=[-39,99,6],back=[[-37.2,30.5,-7],[-37.2,30.5,10],[-37.2,30.5,20]];
    const out=a=>[a[0]-60,a[1],a[2]+(a[2]>10?40:-40)];
    for(const [r,q] of [[low,mid],[mid,top]]){uvAtrium.four(r[0],r[1],q[1],q[0],[-90,18,-60]);uvAtrium.four(r[1],r[2],q[2],q[1],[-90,18,120]);}
    uvAtrium.four(top[0],top[1],back[1],back[0],up);uvAtrium.four(top[1],top[2],back[2],back[1],up);
    uvAtrium.tri(low[0],low[1],low[2],[-39,-90,6]);
    const w=far?.34:.26;
    for(const r of [top,mid,low]) for(let k=0;k<2;k++) beam(body,prowSteel,r[k],r[k+1],w,w);
    for(const r of [top,mid,low]) for(let k=0;k<2;k++) if(!far||k<1) for(const f of far?[]:[.2,.4,.6,.8]){
      const L=(p,q)=>p.map((c,j)=>c+(q[j]-c)*f),i=[top,mid,low].indexOf(r);if(i<2){const n=[top,mid,low][i+1];beam(body,prowSteel,L(r[k],r[k+1]),L(n[k],n[k+1]),.17,.17);}
      if(!i) beam(body,prowSteel,L(r[k],r[k+1]),L(back[k],back[k+1]),.15,.15);
    }
    for(let k=0;k<3;k++){beam(body,prowSteel,top[k],mid[k],w,w);beam(body,prowSteel,mid[k],low[k],w,w);beam(body,prowSteel,top[k],back[k],.2,.2);}
  }
  box(body,graniteAccent,-23.05,15.2,16.0,27.0,0.60,54.0);

  // 4E. The arched roof over the whole mall: deep fascia along both streets and a ladder of seven openings
  //     from the crest down to the south end (ref 22).
  {
    const sL=[0,.03,.07,.3,.5,.7,.76,.95,.98,1],bays=7,t0=.50,t1=.93,dt=(t1-t0)/bays,tL=[];
    for(let j=0;j<=(far?5:10);j++)tL.push(t0*j/(far?5:10));
    for(let b=0;b<bays;b++){tL.push(t0+dt*(b+.14),t0+dt*(b+.86));}
    tL.push(t1,.955,1);
    const geo=new T.BufferGeometry(),p=[],ix=[],n=sL.length,hole=(i,j)=>i>1&&i<6&&j>(far?5:10)&&(j-(far?5:10))%2===1&&j<tL.length-3;
    for(const t of tL)for(const s of sL){const r=MALL.roof(s,t);p.push(r.x,r.top,r.z);}
    for(let j=0;j+1<tL.length;j++)for(let i=0;i+1<n;i++){if(hole(i,j))continue;const a=j*n+i,b=a+1,c=a+n,d=c+1;ix.push(a,b,c,b,d,c);}
    geo.setAttribute("position",new T.Float32BufferAttribute(p,3));
    geo.setAttribute("uv",new T.Float32BufferAttribute(p.filter((v,i)=>i%3!==1).map(v=>v/3),2));
    geo.setIndex(ix);geo.computeVertexNormals();
    if(geo.attributes.normal.getY(n*2)<0){geo.setIndex(ix.reverse());geo.computeVertexNormals();}
    roof.add(new T.Mesh(geo,mallVaultMat));
    const col=uvFascia,P=(s,t,k,e=0)=>{const r=MALL.roof(s,t);return [r.x,r[k]+e,r.z];};
    for(let j=0;j+1<tL.length;j++){const a=tL[j],b=tL[j+1];
      for(const s of [0,1]) col.four(P(s,a,"low"),P(s,b,"low"),P(s,b,"top"),P(s,a,"top"),[s?-199:160,50,0]);
      col.four(P(0,a,"low"),P(1,a,"low"),P(1,b,"low"),P(0,b,"low"),[-23,-90,0]);}
    for(const [t,z] of [[0,200],[1,-200]])for(let i=0;i<4;i++) col.four(P(i/4,t,"low"),P(i/4+.25,t,"low"),P(i/4+.25,t,"top"),P(i/4,t,"top"),[-23,60,z]);
    col.finish();
    // Pits under the openings, with a beam across each and plant boxes; a joint line runs round the raised field.
    for(let b=0;b<bays;b++){const a=t0+dt*(b+.14),c=t0+dt*(b+.86),e=-3.2,q=(s,t,d)=>P(s,t,"top",d);
      uvRoofSlot.four(q(.07,a,e),q(.76,a,e),q(.76,c,e),q(.07,c,e),[-23,300,0]);
      for(const [m,o] of [[a,c],[c,a]]){const k=P(.4,o,"top");uvRoofSlot.four(q(.07,m,e),q(.76,m,e),q(.76,m,0),q(.07,m,0),k);}
      for(const [m,o] of [[.07,.76],[.76,.07]])uvRoofSlot.four(q(m,a,e),q(m,c,e),q(m,c,0),q(m,a,0),P(o,a,"top"));
      const h=(a+c)/2,r=k=>MALL.roof(k,h),l=Math.abs(MALL.roof(.4,a).z-MALL.roof(.4,c).z)*.72;
      for(const k of [.3,.53])beam(roof,mallFascia,P(k,a,"top",-.4),P(k,c,"top",-.4),.35,.5);
      for(const [k,w,y] of [[.185,4.6,1.6],[.415,(b*37%5)+2.4,1.1+b%3*.5],[.645,5.2-(b%3),1.9-b%2*.6]])box(roof,(b+Math.round(k*9))%3?cordisTravertine:roofDeck,r(k).x,r(k).top-3.2+y/2,r(k).z,w,y,l);
    }
    for(const s of [.03,.97])for(let j=far?5:10;j+2<tL.length;j+=2)beam(roof,darkMetal,P(s,tL[j],"top",.02),P(s,tL[j+2],"top",.02),.34,.1);
    beam(roof,darkMetal,P(.03,.955,"top",.02),P(.97,.955,"top",.02),.34,.1);
  }

  // 5. STAGGERED TWIN GLASS SKYBRIDGES CROSSING SHANGHAI STREET
  //    South bridge (Z = -0.70): HIGH bridge (soffit 11.40, deck 12.15, roof 17.80 -> matches spatial probe #3!)
  //    North bridge (Z = +22.04): LOW bridge (soffit 6.20, deck 6.95, roof 12.60 -> clears KMB bus & spatial probe #2!)
  const BRIDGES=[
    {z:-0.70, deckY:12.15}, // HIGH south bridge
    {z:22.04, deckY: 6.95}  // LOW north bridge
  ];
  for(const br of BRIDGES){
    const bz=br.z, dy=br.deckY, spanX=28.8, cx=5.2;
    // Clean rectangular deck fascia & MATTE PALE OFF-WHITE soffit underside
    box(body,cordisWhite,cx,dy-0.40,bz,spanX,0.78,5.72);
    box(body,skybridgeSoffit,cx,dy-0.80,bz,spanX,0.10,5.52);
    // OPAQUE silver-white seamed metal roof panels with flush eaves
    uvCordisPanel.ubox(cx,dy+5.42,bz,spanX,0.48,6.24,0,2.4,6.2);
    // Warm cream travertine walking deck + glowing warm interior ceiling light trough
    // Green-brown stone with a pale strip down the middle, doors at both ends (refs 27, 35, 40).
    box(body,bridgeStone,cx,dy+0.05,bz,spanX-0.4,0.12,5.15);box(body,cordisTravertine,cx,dy+0.06,bz,spanX-0.4,0.12,2.0);
    box(body,mat(0xfff0d4,.42,0,{emissive:0xffd898,emissiveIntensity:0.55}),cx,dy+5.05,bz,spanX-1.0,0.08,2.80);
    // Crisp slim-splayed pale-greenish reflective glass walls
    for(const s of [-1,1]){
      const wall=new T.Mesh(new T.BoxGeometry(spanX-0.3,5.20,0.08),skybridgeGlass);
      wall.position.set(cx,dy+2.62,bz+s*2.94);
      wall.rotation.x=-s*0.045;
      body.add(wall);
    }
    // Clean rectangular metallic/stone portal framing collars at BOTH Mall (-X) and Cordis (+X) ends
    for(const ex of [-9.1,19.4]){
      box(body,cordisSilver,ex,dy+2.50,bz-3.20,0.68,6.65,0.42);
      box(body,cordisSilver,ex,dy+2.50,bz+3.20,0.68,6.65,0.42);
      box(body,cordisSilver,ex,dy+5.72,bz,0.68,0.46,6.82);
      box(body,cordisSilver,ex,dy-0.78,bz,0.68,0.46,6.40);
    }
    if(far){
      for(let i=0;i<=10;i++){
        const mx=-8.4+i*(spanX-1.4)/10;
        box(body,cordisWhite,mx,dy+2.62,bz-2.98,0.16,5.25,0.16);
        box(body,cordisWhite,mx,dy+2.62,bz+2.98,0.16,5.25,0.16);
      }
    }
  }

  // 6. CORDIS, HONG KONG (42 storeys, ~171 m) & MONGKOK COMPLEX PODIUM
  //    WARM STONE PALETTE (travertine, split-face stone, beige-taupe stone — ZERO cool blue-grey tiles!)
  // 6A. Mongkok Complex North Podium (557 Shanghai St, Z = +36.2 .. +69.3; the bar terrace on it is at 12.3 m: refs 03 and 46 show the hotel's drum down to there)
  uvCordisPodium.ubox(31.5,6.1,52.75,27.6,12.2,33.1,0,5.4,4.0);
  // Grounded dark honed granite street plinth wrapping Mongkok Complex & Cordis West base (eye-near 304°/259°/214°!)
  uvGraniteDark.ubox(31.5,0.68,52.75,27.85,1.36,33.35,0,5.4,2.8);
  // Warm buff-brown split-face stone rooftop terrace parapet
  uvWall.ubox(17.95,12.5,52.75,0.62,2.2,33.1,0,4.8,3.0);
  uvWall.ubox(45.05,12.5,52.75,0.62,2.2,33.1,0,4.8,3.0);
  uvWall.ubox(31.5,12.5,69.05,27.6,2.20,0.62,0,4.8,3.0);
  for(const yM of [7.2]) box(body,cordisSilver,31.5,yM,52.75,27.95,0.34,33.45);
  // Articulated ground-floor open minibus-terminus colonnade & West street recessed bays (NO blank tile walls at 304°!)
  for(const zBay of [42.0,51.5,61.0]){
    uvDarkLouver.ubox(17.66,2.9,zBay,.16,4.6,6.4,0,1.6,1.5);
    uvWarmLouver.ubox(17.64,6.1,zBay,0.20,1.2,6.8,0,1.8,1.8);
    // Strip windows under a louvre, metal sheets and an upright grille between them (ref 27).
    uvEntrance.ubox(17.66,8.5,zBay,0.2,1.9,6.4,0,1.6,2);
    uvDarkLouver.ubox(17.62,9.9,zBay,0.20,.8,6.4,0,1.6,1.5);
    uvCordisPanel.ubox(17.66,9.0,zBay+4.75,.2,2.9,2.9,0,1.24,1.24);
    // West (+X) articulated street-level architectural bays on Mongkok Complex (eye-street/near 304°!)
    box(body,darkMetal,45.32,4.2,zBay,0.34,5.0,6.2);
    uvEntrance.ubox(45.48,4.2,zBay,0.14,4.6,5.6,0,3.0,2.5);
    box(body,cordisTravertine,45.54,1.62,zBay,0.44,0.36,6.4);
    box(body,cordisTravertine,45.52,6.78,zBay,0.40,0.32,6.4);
    uvWarmLouver.ubox(45.44,9.2,zBay,0.18,2.6,6.2,0,1.8,1.8);
  }
  // The same brown stone runs on above the north part (ref 27).
  uvWall.ubox(17.62,11.9,52.75,.3,3.0,33.0,0,4.8,3.0);
  // GROUNDED Mongkok Complex West white/travertine pilasters seated solidly on dark honed granite plinth pedestals (ZERO floating!)
  for(const zP of [37.25,46.75,56.25,65.75]){
    box(body,graniteDark,45.46,0.66,zP,0.62,1.44,1.38);
    box(body,cordisTravertine,45.46,1.42,zP,0.56,0.16,1.30);
    box(body,cordisTravertine,45.42,6.3,zP,0.46,9.9,1.15);
  }
  for(const xBay of [23.0,31.5,40.0]){
    uvWarmLouver.ubox(xBay,6.1,69.36,6.2,1.2,0.20,0,1.8,1.8);
    uvEntrance.ubox(xBay,9.0,69.34,6.0,2.8,0.22,0,3.2,2.8);
  }
  // Natural stone paved landscaped rooftop garden terrace (NO neon green turf, NO white cross!)
  box(body,roofDeck,31.5,12.28,52.75,26.6,0.24,32.0);
  uvWall.ubox(34.5,12.6,62.6,18.8,0.68,7.0,0,4.8,3.0);
  box(body,shrubBaseMat,34.5,12.9,62.6,18.0,0.28,6.2);

  // 6B. Cordis Hotel Tall Warm Beige-Buff Honed Stone West Podium
  // Below 15.4 m the block fills the site; above, the hotel's round south end comes down to the garden side.
  uvCordisPodium.ubox(35.65,7.7,-4.1,19.3,15.4,80.4,0,5.2,3.8);
  uvCordisPanel.ubox(35.65,31.2,1.05,19.3,31.6,70.1,0,5.2,3.8);
  uvCordisPanel.ubox(42.15,31.2,-35.9,6.3,31.6,3.8,0,5.2,3.8);
  // Grounded dark honed granite street plinth along West (+X) & South (-Z) Cordis podium base (eye-near 259°/214°!)
  uvGraniteDark.ubox(35.65,0.68,-4.1,19.55,1.36,80.65,0,5.2,2.8);
  // Street-level recessed architectural bays, GROUNDED stone pilasters, dark bronze doors & louvers along ENTIRE West (+X) & South (-Z) base!
  for(let c=0;c<7;c++){
    const wz=-33.0+c*10.4;
    // Ground-floor (y = 1.4..7.8 m) recessed dark-bronze service portals, glass lobbies & warm mechanical grilles!
    box(body,darkMetal,45.28,4.6,wz,0.38,5.4,6.6);
    if(c%2===0){
      uvEntrance.ubox(45.46,4.6,wz,0.14,4.9,6.0,0,3.0,2.5);
    }else{
      uvWarmLouver.ubox(45.46,4.6,wz,0.14,4.9,6.0,0,1.8,1.8);
    }
    box(body,cordisTravertine,45.56,1.62,wz,0.46,0.38,6.8);
    box(body,cordisTravertine,45.54,7.48,wz,0.42,0.34,6.8);
  }
  // ALL 8 Cordis West white/travertine pilasters (including south & north end corners!) grounded cleanly on granite plinth pedestals (y=-0.06..46.6 m!)
  for(let c=0;c<8;c++){
    const zP=-38.2+c*10.4;
    box(body,graniteDark,45.46,0.66,zP,0.64,1.44,1.48);
    box(body,cordisTravertine,45.46,1.42,zP,0.58,0.18,1.38);
    box(body,cordisTravertine,45.42,8.4,zP,0.48,14.2,1.25);
  }
  // Garden end: rose granite with a strip of windows under a louvre, a pale coping (2013-07, 2026-06-25).
  uvCordisSplit.ubox(35.65,8.2,-44.40,19.6,14.4,0.32,0,4.8,3.0);
  uvCordisSplit.ubox(35.65,15.95,-44.05,19.6,1.1,0.55,0,4.8,3.0);
  box(body,shopGlass,38.6,10.9,-44.58,9.6,2.3,0.10);
  uvDarkLouver.ubox(38.6,12.45,-44.60,9.6,0.7,0.16,0,1.6,1.5);
  for(let k=0;k<5;k++) box(body,cordisSilver,33.9+k*2.35,10.9,-44.64,0.09,2.4,0.10);
  box(body,cordisTravertine,35.65,9.45,-44.62,19.6,0.36,0.24);

  // Upper west front (ref 46): a blank band with faint grilles, below it five bays of tall windows, some with a buff lower sash.
  for(let c=0;c<5;c++){
    const z=30.0-c*13.2;
    for(const y of [35.6,42.0]) for(const e of [-2.3,2.3]) uvCordisPodium.ubox(45.32,y,z+e,.08,4.4,3.6,0,1.8,1.8);
    for(let r=0;r<(c?3:2);r++){
      const y=11.6+r*7.44;
      box(body,darkMetal,45.24,y,z,.3,6.0,7.0);uvEntrance.ubox(45.40,y,z,.14,5.7,6.7,0,3.0,2.8);
      box(body,cordisPanelMat,45.46,y+1.1,z,.1,.14,6.8);
      if((c+r)%2) box(body,wallStone,45.45,y-1.9,z,.12,1.9,6.6);
    }
  }
  box(body,cordisTravertine,45.42,9.2,-4.1,0.38,0.72,80.6);
  box(body,cordisTravertine,45.42,46.6,-0.8,0.42,0.72,74);
  // Roof terrace: buff deck behind a green glass fence (ref 46).
  box(body,cordisTravertine,41.4,47.12,0,7.4,.3,66);
  for(let k=0;k<7;k++) box(body,skybridgeGlassGreen,45.0,48.0,-29+k*9.3,.1,1.5,8.9);

  // 6C. CORDIS SHANGHAI STREET 3-STOREY TRANSPARENT GLASS LOBBY PAVILION
  //     Projecting boldly to X = 17.6, Z = -44.0 .. -16.2, y = 0 .. 14.8 m!
  // Warm buff-brown split-face stone flanking pilasters + smooth cream travertine entrance piers
  uvCordisSplit.ubox(18.6,7.4,-16.2,2.4,14.8,2.4,0,4.8,3.0);
  uvCordisSplit.ubox(18.6,7.4,-43.8,2.4,14.8,2.4,0,4.8,3.0);
  uvCordisTrav.ubox(17.75,4.2,-17.6,0.85,8.4,1.95,0,3.2,2.6); // smooth travertine pier bearing 555 plaque
  uvCordisTrav.ubox(17.75,4.2,-42.4,0.85,8.4,1.95,0,3.2,2.6);
  // Crystal-clear 3-storey spider-glazed curtain wall + slender silver mullion grid
  box(base,lobbyGlass,18.25,7.4,-30.0,0.16,14.4,25.2);
  if(far) for(let z=-41.0;z<=-19.0;z+=2.75) box(base,cordisSilver,18.20,7.4,z,0.10,14.4,0.08);
  if(far) for(const yM of [3.6,7.2,10.8,14.2]) box(base,cordisSilver,18.20,yM,-30.0,0.10,0.08,25.2);
  // Bright warm cream-travertine lobby interior (floor, arches, lit ceiling & clear framed automatic glass doors!)
  uvCordisTrav.ubox(22.4,0.10,-30.0,8.2,0.20,25.6,0,3.2,3.2);
  box(base,mat(0xfff1d6,.42,0,{emissive:0xffd896,emissiveIntensity:0.65}),22.4,14.1,-30.0,7.8,0.16,24.8);
  box(base,mat(0xa8977a,.8),26.2,7.4,-30.0,0.45,14.6,25.6);
  // Crisp white-travertine framed hotel lobby main doorway opening flush at sidewalk level
  box(base,cordisTravertine,18.12,3.45,-30.0,0.52,0.44,4.8);
  box(base,cordisTravertine,18.12,1.72,-32.3,0.52,3.45,0.42);
  box(base,cordisTravertine,18.12,1.72,-27.7,0.52,3.45,0.42);
  // Wide projecting silver-grey flat canopy with perimeter skylight glass bays
  box(base,cordisSilver,19.8,14.65,-30.0,7.6,0.58,29.6);
  for(let i=0;i<9;i++){
    const sz=-42.6+i*3.15;
    box(base,skybridgeGlass,16.85,14.96,sz,1.55,0.10,2.55);
    box(base,cordisWhite,16.85,14.98,sz+1.57,1.72,0.12,0.14);
  }
  // Lush evergreen shrub planter bed covering Cordis entrance canopy roof around the 5 flagpoles
  box(base,shrubBaseMat,21.2,15.22,-30.0,4.2,0.55,22.0);

  // 6F. LANGHAM PLACE PUBLIC OPEN SPACE / SHANTUNG ST SITTING-OUT AREA (山東街休憩處)
  //     Verified INTACT in 2013-07, 2022-09 & 2026-06-25 photos (24, 27, 29, 32)!
  //     Strictly inside OSM parcel way/316843312 (clears SW 24-storey tower at X>34.2, Z<-74.5!)
  // (1) Cordis Warm-Lit Coffered Porte-Cochère Driveway (y=0..4.35 m) beneath Upper Playground Deck (X=19.2..33.8, Z=-56.2..-44.3)
  uvRoad.ubox(25.2,0.02,-50.2,17.2,0.04,11.6,0,6.0,6.0);
  box(base,porteCochereMat,26.5,4.28,-50.25,14.6,0.16,11.6);
  // Warm pink-beige rose granite piers supporting upper playground deck over porte-cochère
  for(const [px,pz] of [[20.0,-55.4],[26.8,-55.4],[33.1,-55.4],[20.0,-45.4],[26.8,-45.4]]){
    uvCordisSplit.ubox(px,2.20,pz,1.25,4.45,1.25,0,3.2,2.6);
  }
  // Upper Playground Deck Slab (y=4.35..4.70 m) + Turquoise-Teal Rubber Safety Tiles + Warm Stone Planter Parapet
  uvCordisSplit.ubox(26.5,4.52,-50.25,15.0,0.36,12.1,0,3.6,2.4);
  uvPlayground.ubox(26.5,4.72,-50.25,14.2,0.06,11.2,0,4.0,4.0);
  // Warm coral rubber accent pads inside turquoise playground
  box(base,mat(0xc98a7a,.88,.02),26.4,4.76,-50.1,7.8,0.04,3.4);
  // Tall warm pink-beige rose granite parapet planters rimming Shanghai St & south playground edges
  uvCordisSplit.ubox(19.1,5.65,-50.25,1.25,2.20,12.2,0,3.6,2.4);
  uvCordisSplit.ubox(26.5,5.55,-56.10,14.8,2.00,0.85,0,3.6,2.4);
  box(base,shrubBaseMat,19.1,6.78,-50.25,0.95,0.22,11.6);
  box(base,shrubBaseMat,26.5,6.60,-56.10,14.0,0.20,0.65);

  // (2) Elevated Translucent-Glass & Silver-Steel Pergola Walkway along South Playground Edge
  for(let i=0;i<=6;i++){
    const px=20.8+i*2.26;
    tube(base,cordisSilver,px,6.10,-56.3,0.10,2.90,0.10,8);
    tube(base,cordisSilver,px,6.10,-54.2,0.10,2.90,0.10,8);
    box(base,cordisWhite,px,7.52,-55.25,0.14,0.14,2.45);
  }
  box(base,cordisWhite,27.6,7.50,-56.3,13.8,0.14,0.14);
  box(base,cordisWhite,27.6,7.50,-54.2,13.8,0.14,0.14);
  box(base,skybridgeGlass,27.6,7.60,-55.25,13.6,0.08,2.30);

  // (3) West Upper Paved Plaza Terrace (X=33.8..45.35, Z=-72.0..-44.3, y=0..4.65 m) + Dark-Grey Horizontal Split-Stone Retaining Walls
  uvGardenWall.ubox(39.58,2.32,-58.15,11.55,4.65,27.7,0,4.8,3.2);
  uvGardenPlaza.ubox(39.58,4.68,-58.15,11.3,0.08,27.4,0,6.0,6.0);
  // Reclamation St West perimeter low retaining wall & planter bed (X=44.9)
  uvGardenWall.ubox(44.9,5.15,-58.15,0.88,1.00,27.5,0,4.8,2.6);
  box(base,shrubBaseMat,44.7,5.68,-58.15,1.10,0.20,26.8);
  // South stepped retaining wall terrace facing the SW apartment alley (Z=-72.0, X=25.5..45.3)
  uvGardenWall.ubox(35.4,1.35,-71.6,19.8,2.70,1.20,0,4.8,2.8);
  uvGardenWall.ubox(30.2,0.65,-69.5,7.2,1.30,3.2,0,4.8,2.6);

  // (4) Sunken Dark Reflective Water Pool beneath Iconic Spiral Staircase
  box(ground,mat(0x161c20,.90,.02),29.3,0.04,-61.6,8.6,0.08,9.6);
  box(ground,darkPoolMat,29.3,0.20,-61.6,8.2,0.06,9.2);
  // Low dark stone pool coping curbs (grounded cleanly y=-0.05..0.34 m)
  box(base,gardenRetainingMat,25.0,0.16,-61.6,0.42,0.40,9.8);
  box(base,gardenRetainingMat,33.6,0.16,-61.6,0.42,0.40,9.8);
  box(base,gardenRetainingMat,29.3,0.16,-56.8,9.0,0.40,0.42);
  box(base,gardenRetainingMat,29.3,0.16,-66.4,9.0,0.40,0.42);
  // Entry paved threshold step connecting east lawn footpath onto step 1 of spiral stair (27.1, 0, -60.8)
  box(ground,gardenPlazaMat,26.4,0.10,-60.8,2.4,0.22,2.4);
  if(far){
    // Lightweight far-tier proxy for iconic spiral staircase + S-landing
    tube(base,gardenConcreteMat,29.2,2.32,-61.5,3.1,4.65,3.1,14);
    box(base,gardenConcreteMat,31.8,4.45,-60.5,5.2,0.55,2.2);
  }

  // (5) Diagonal Warm Pink-Beige Split-Stone Planter Bridge South of Spiral Stair
  //     ry = -0.39 runs cleanly from (24.4,-69.1) SW to (34.0,-65.2) NE — exact match with piers & spilling shrubs!
  uvCordisSplit.ubox(29.2,3.55,-67.2,10.6,2.10,2.30,-0.39,3.6,2.4);
  box(base,shrubBaseMat,29.2,4.65,-67.2,10.2,0.24,1.95,-0.39);
  // Grounded supporting piers beneath both ends of the diagonal planter bridge (ZERO floating!)
  uvCordisSplit.ubox(25.0,1.35,-68.8,1.45,2.75,1.85,-0.39,3.2,2.4);
  uvCordisSplit.ubox(33.4,1.35,-65.5,1.45,2.75,1.85,-0.39,3.2,2.4);

  // (6) Lush Multi-Toned Green Grass Lawn & Stepped Stone Footpaths
  uvGardenLawn.ubox(22.1,0.04,-66.6,6.8,0.10,18.2,0,6.5,6.5);
  uvGardenLawn.ubox(24.6,0.04,-84.2,11.6,0.10,13.6,0,6.5,6.5);
  // Paved garden interior footpaths looping around lawn & south seating court
  box(ground,gardenPlazaMat,26.6,0.04,-72.6,3.2,0.10,11.0);
  box(ground,gardenPlazaMat,24.8,0.04,-76.6,12.2,0.10,2.8);
  box(ground,gardenPlazaMat,24.6,0.04,-91.8,12.4,0.10,2.2);
  // Stepped low stone planter curbs edging Shanghai St lawn strip
  box(ground,gardenRetainingMat,18.3,0.20,-74.5,0.34,0.44,35.6);

  // 6D. Cordis East Curved Champagne-Silver Panel Podium & Deeply Recessed Dark Shadow Gallery
  uvCordisPodium.ubox(22.2,6.0,9.8,8.8,12.0,52.5,0,5.2,3.8);
  // Street face below the terrace: rose granite parapet and piers, grey grilles between, dark shutters under (2022, 2025-10-11).
  uvWall.ubox(17.72,11.2,9.8,0.26,1.8,52.6,0,4.8,3.0);
  uvWall.ubox(17.72,4.55,9.8,0.22,0.7,52.6,0,4.8,3.0);
  // Bays differ (ref 27): metal sheets, a band of windows under louvres, the driveway, grilles, a shutter.
  uvWall.ubox(17.72,9.55,9.8,.2,1.5,52.6,0,4.8,3.0);
  for(let k=0;k<8;k++){
    const z=-16.1+k*7.4,c=z+3.7,kind="gdwmgws"[k];
    uvWall.ubox(17.70,5.6,z,.32,11.2,.9,0,4.8,3.0);
    if(k>6) break;
    if(kind==="d"){box(body,darkMetal,18.9,4.3,c,.2,8.6,6.5);for(const e of [-3,3])box(body,cordisPodiumStone,18.3,4.3,c+e,1.2,8.6,.4);box(body,cordisPodiumStone,18.3,6.6,c,1.2,4.0,6);box(base,uplightGlow,18.3,4.56,c,.5,.05,4.5);continue;}
    if(kind==="w"){uvEntrance.ubox(17.68,6.6,c,.14,2.0,6.3,0,1.6,2);uvDarkLouver.ubox(17.66,8.1,c,.16,1.0,6.3,0,1.6,1.5);for(const e of [-2.1,0,2.1])box(body,cordisSilver,17.58,6.6,c+e,.1,2.0,.1);}
    else if(kind==="g"){uvWarmLouver.ubox(17.62,6.9,c,.14,3.4,6.2,0,1.8,1.8);for(const e of [-3,-1,1,3])box(body,cordisSilver,17.56,6.9,c+e,.1,3.4,.12);}
    else uvCordisPanel.ubox(17.66,6.9,c,.16,3.5,6.4,0,1.24,1.24);
    if(kind==="s"||kind==="g") uvDarkLouver.ubox(17.66,2.2,c,.14,4.0,6.0,0,1.6,1.5); else uvCordisPanel.ubox(17.68,2.2,c,.12,4.1,6.1,0,1.24,1.24);
  }
  // Deeply recessed DARK SHADOW reflective gallery behind cantilevered warm-silver fins
  uvCordisGallery.ubox(22.6,18.1,9.8,7.4,12.2,50.4,0,4.2,3.2);
  uvCordisGallery.ubox(24.6,27.1,9.8,4.4,5.9,50.0,0,4.2,3.2);
  // Slim sharp luminous champagne-silver horizontal wraparound cantilevered fins + gleaming brushed columns
  for(const ys of [12.3,15.2,18.2,21.2,24.2,30.0]){
    box(body,cordisPanelMat,18.45,ys,9.8,1.7,0.24,52.4);
    box(body,cordisPanelMat,22.6,ys,35.4,7.0,0.24,1.2);
  }
  box(body,cordisPanelMat,20.4,24.2,9.8,5.4,0.24,51.6);
  for(const zc of [-14.2,-4.0,8.5,20.5,34.4]){
    tube(body,officeColumn,18.5,21.1,zc,0.64,18.2,0.64,far?8:18);
    if(!far)tube(body,officeColumn,18.5,12.3,zc,.74,.6,.74,18);
  }
  // Luminous BRIGHT CHAMPAGNE-SILVER brushed aluminum panel cladding fascia with crisp dark grid seams
  uvCordisPanel.ubox(22.6,38.4,9.8,9.6,16.8,52.4,0,3.6,2.2);
  uvCordisPanel.ubox(23.2,38.4,36.6,8.4,16.8,1.2,0,3.6,2.2);uvCordisPanel.cyl(19.0,36.0,1.2,30.0,46.8,far?8:16,3.6,2.2);
  const uvBand=uvCollector(body,officeLouver);
  // Two fine dark louvre bands (2025-10-11): one a third of the way down, one low behind the lettering.
  for(const [a,b] of [[40.2,42.2],[33.4,35.2]]){
    uvBand.ubox(17.72,(a+b)/2,9.8,0.16,b-a,52.4,0,1.6,1.5);
    uvBand.ubox(23.2,(a+b)/2,37.24,8.4,b-a,.16,0,1.6,1.5);uvBand.cyl(19,36,1.27,a,b,far?8:16,1.6,1.5);
    uvBand.ubox(41.3,(a+b)/2,36.16,7.0,b-a,.16,0,1.6,1.5);
  }

  uvBand.finish();

  // 6E. Cordis 42-Storey Hotel Tower Shaft
  const CD={
    nDrum:[29.63,30.30], rNorth:7.45,
    midE:[21.79,-22.32], rMidE:5.05,
    swDrum:[39.14,-37.81], rSW:6.32,
    yBase:38.0, yMid:90.2, yTop:162.0, yDomeBase:165.0
  };
  const cdTW=9.6,cdTH=14.88,FL=3.72,Y0=CD.yMid,dn=CD.nDrum,ds=CD.swDrum,sg=far?14:32;
  uvCordisGlass.ubox(28.6,104.0,3.35,16.8,116.0,51.7,0,cdTW,cdTH,true);
  uvCordisGlass.cyl(...dn,CD.rNorth,CD.yBase,CD.yTop,sg,cdTW,cdTH);
  uvCordisGlass.stadium(...CD.midE,...ds,CD.rSW-.25,46.6,CD.yTop,far?14:28,cdTW,cdTH);
  uvCordisGlass.cyl(...ds,CD.rSW,CD.yBase,CD.yDomeBase,sg,cdTW,cdTH);
  // One pale band round everything, h high at y; `ledge` adds the thin shelf on the drums.
  const ring=(y,h,ledge)=>{
    box(body,cordisWhite,28.6,y,3.3,17.36,h,51.9);tube(body,cordisWhite,dn[0],y,dn[1],CD.rNorth+.3,h,CD.rNorth+.3,sg);
    stadiumBand(body,cordisWhite,...CD.midE,...ds,CD.rSW+.08,y,h,far?12:24);tube(body,cordisWhite,ds[0],y,ds[1],CD.rSW+.3,h,CD.rSW+.3,sg);
    if(ledge&&!far)for(const [p,r] of [[dn,CD.rNorth],[ds,CD.rSW]])tube(body,cordisSilver,p[0],y-h/2+.1,p[1],r+.6,.14,r+.6,sg);};
  // 26 bedroom storeys above the podium garden, a refuge storey at 90 m between them, plant and a taller storey on top.
  for(let k=-14;k<16;k++) if(k&&k!==-1) ring(Y0+FL*(k+.5),1.08,k%2===0);
  ring(Y0,3.9,true);ring(Y0+FL*16.5+.35,1.9);ring(Y0+FL*17.5-.2,1.7,true);ring(CD.yTop-1.6,3.4);
  if(!far) for(let i=0;i<5;i++)for(const x of [20,37.2]) box(body,i%2?darkMetal:cordisTravertine,x,Y0+.1,19.6-i*8.1,.12,1.0,5.2);
  for(const x of [20.0,37.2]) box(body,darkMetal,x,Y0+FL*17-.02,3,.1,.95,42);
  // Bays: broad piers, a slim round column where the north drum begins, a grey frame over the middle of the upper half.
  const frame=mat(0x8b877f,.6,.1);
  for(const [x,o] of [[37.12,1],[20.08,-1]]){
    for(const z of [24.4,15.6,7.5,-.5,-8.6]) box(body,cordisWhite,x,102,z,.44,117,z>20?1.0:1.6);
    tube(body,cordisWhite,x+o*.12,103,26.9,.72,120,.72,far?8:18);
    for(const z of [15.6,7.5,-.5,-8.6]) box(body,frame,x+o*.14,121.8,z,.34,58.6,.95);
    if(!far) for(let k=1;k<16;k+=2) box(body,frame,x+o*.16,Y0+FL*(k+.5),3.5,.34,.62,25.8);
    uvCordisGallery.ubox(x+o*.04,101,-13.2,.5,103,7.0,0,1,1); // dark glass where the front turns
  }
  // South-east end: a sheet of dark glass from the canopy to the top between the two rounded corners (refs 22, 43, 45).
  uvCordisGallery.ubox(26.05,99,-35.02,17.6,104.8,.5,.729,1,1);
  for(let k=-12;k<16;k++) if(!far||k%2) box(body,cordisSilver,25.86,Y0+FL*(k+.5),-35.23,17.6,.09,.12,.729);
  // Plain metal collar over that end, up to the dome.
  uvCordisPanel.ubox(26.19,157,-34.86,23.3,11.4,.7,.729,1.24,1.24);
  for(const [p,r] of [[CD.midE,CD.rSW+.45],[ds,CD.rSW+.45]]) uvCordisPanel.cyl(...p,r,151.3,162.7,sg>>1,1.24,1.24,-3.87,Math.PI);
  // The south end below: clear green glass on the slanting face, ribbons round the drum, a louvre strip between them.
  lowSkin.stadium(...CD.midE,...ds,CD.rSW-.25,15,46.6,far?14:28,1,1);
  uvCordisGallery.cyl(...ds,CD.rSW,15,CD.yBase,sg,1,1);
  for(let y=16.2;y<38;y+=FL) tube(body,cordisPanelMat,ds[0],y,ds[1],CD.rSW+.2,1.5,CD.rSW+.2,sg);
  for(const [d,w,m] of [[-2.1,1.9,0],[0,2.2,1],[2.1,1.9,0]]){
    const x=34.95+d*.746,z=-42.52-d*.666,ry=.729;
    if(m) uvWarmLouver.ubox(x,83,z,w,136,.5,ry,1.6,1.5); else if(!far||d<0) box(body,cordisWhite,x,83,z,w,136,.44,ry);
  }
  // North drum below the bedrooms: black glass and buff ribbons down to the bar terrace (refs 03, 46).
  uvCordisGallery.cyl(...dn,8.35,12.2,47.6,sg,1,1);
  for(let y=13.4;y<48;y+=FL) tube(body,cordisPanelMat,dn[0],y,dn[1],8.55,1.45,8.55,sg);
  tube(body,cordisPanelMat,dn[0],29.9,dn[1],9.2,.24,9.2,sg);
  // The end wall beside it: dark glass between buff bands under the metal box.
  uvCordisGallery.ubox(41.4,21,36.14,7.4,17.6,.12,0,1,1);
  for(let y=14.2;y<30;y+=FL) box(body,cordisPanelMat,41.4,y,36.2,7.4,1.3,.2);
  // Red parasols of the terrace bar.
  const red=mat(0xb3232a,.75);
  for(const [x,z,r] of [[21.4,42.6,2.5],[25.6,44.4,2.7],[30.2,43.2,2.5],[34.6,44.8,2.7],[23.2,48.6,2.6],[28.0,49.4,2.5]]){tube(body,red,x,15.1,z,r,.75,.08,4);if(!far)tube(body,darkMetal,x,13.6,z,.05,2.8,.05,6);}
  for(let y=Y0+FL*.7-FL*14;y<151;y+=FL*2){
    tube(body,cordisNightBand,dn[0],y,dn[1],CD.rNorth+.42,.16,CD.rNorth+.42,far?12:24);tube(body,cordisNightBand,ds[0],y,ds[1],CD.rSW+.42,.16,CD.rSW+.42,far?12:24);
  }

  // Parapet crown ring & rooftop swimming pool deck (y = 162.0 m)
  box(roof,cordisWhite,28.6,CD.yTop+0.4,3.9,17.5,1.45,53.5);
  tube(roof,cordisWhite,CD.nDrum[0],CD.yTop+0.4,CD.nDrum[1],CD.rNorth+0.30,1.45,CD.rNorth+0.30,far?14:28);
  box(roof,cordisTravertine,28.8,CD.yTop+0.85,11.0,14.0,0.45,34.0);
  box(roof,poolWater,29.1,CD.yTop+1.12,13.5,6.8,0.18,22.0);

  // Opaque metallic SW turret dome (close uses solid ribbed lpCordisCanopy; cDome lights up gold at night!)
  const cDome=new T.Mesh(domeGeo,cordisDomeGlow);
  cDome.position.set(CD.swDrum[0],CD.yDomeBase,CD.swDrum[1]);
  cDome.scale.set(CD.rSW-0.18,4.90,CD.rSW-0.18);
  roof.add(cDome);
  if(far){
    // The arched oval wing in outline, its struts, and the six letters before them (ref 46).
    const row=(i,d)=>{const t=i/14,z=39.5-62*t,w=9.9*Math.sqrt(Math.max(.02,1-Math.max(0,(z-29.4)/10.2,(-z-19)/3.6)**2)),y=CD.yTop+4+1.55*t+3.1*Math.sin(pi*t**1.15)+d;return [[29.63-w,y,z],[29.63+w,y,z]];};
    const R=[...Array(15).keys()],N=[29.6,999,8],D=[29.6,-999,8];
    uvCordisPanel.skin(R.map(i=>row(i,.35)),N);uvCordisPanel.skin(R.map(i=>row(i,-.35)),D);
    for(const e of [0,1])for(let i=0;i<14;i++)beam(roof,cordisSilver,row(i,0)[e],row(i+1,0)[e],.7,.7);
    for(const s of [-1,1])for(let k=0;k<6;k++){const z=30-k*8.6;for(const q of [-2.2,2.2])beam(roof,cordisSilver,[29.6+s*7.6,CD.yTop,z],[29.6+s*8.6,CD.yTop+5.2,z+q],.45,.45);}
    const g=new T.Mesh(new T.PlaneGeometry(34.5,5.2),new T.MeshStandardMaterial({roughness:.5,alphaTest:.4,emissive:0xffffff,emissiveIntensity:.15,map:hk.canvas(1024,160,(c,W,H)=>{
      c.clearRect(0,0,W,H);c.fillStyle="#f3f3f1";c.font="500 196px Georgia,'Times New Roman',serif";c.textBaseline="alphabetic";[..."CORDIS"].forEach((l,i)=>c.fillText(l,[6,178,366,538,718,836][i],H*.94));})}));
    g.position.set(38.4,CD.yTop-.9,7.75);g.rotation.y=pi/2;roof.add(g);
    tube(roof,cordisSilver,CD.swDrum[0],CD.yDomeBase,CD.swDrum[1],CD.rSW+0.24,0.72,CD.rSW+0.24,14);
  }

  // Finalize all metric-UV architectural meshes
  uvOffice.finish(); uvOfficeRoof.finish();
  uvLouver.finish(); uvLouverRoof.finish(); uvFoot.finish(); uvRoofStone.finish(); uvRoofSlot.finish();
  uvGranite.finish(); uvGraniteAccent.finish(); uvGraniteDark.finish();
  uvCordisGlass.finish(); uvCordisPanel.finish(); uvCordisPodium.finish();
  uvCordisSplit.finish(); uvWall.finish(); uvCordisTrav.finish(); uvCordisGallery.finish();
  uvDarkLouver.finish(); uvWarmLouver.finish(); uvAtrium.finish(); uvEntrance.finish();lowSkin.finish();
  uvArgyleGlass.finish(); uvShopBack.finish();
  uvPlaza.finish(); uvSidewalk.finish(); uvRoad.finish();
  uvGardenWall.finish(); uvGardenLawn.finish(); uvPlayground.finish(); uvGardenPlaza.finish();

  // 7. SHARED HONG KONG PROPS: NATURAL BROADLEAF TREES (HK_PROPS.tree)
  const P=window.HK_PROPS;
  // The far tier keeps simple crowns; close up the garden kit plants everything (close/planting.js).
  if(far&&P&&P.tree) for(const [tx,ty,tz,h,sp,seed] of [[21.6,4.7,-46.2,7,7.6,4601],[19.8,.08,-62.2,9,8,4602],[20.2,.08,-77.6,9.4,8.6,4603],[25.6,.08,-86.2,9,8.4,4604],
    [39.2,4.68,-67.8,8.6,8.8,4605],[41.4,4.68,-54.8,7.6,7.4,4606]]){
    const tr=P.tree({species:"banyan",height:h,spread:sp,aerialRoots:0.08,density:0.88,seed},detail);tr.position.set(tx,ty,tz);(ty>9?body:base).add(tr);
  }
  // 8. CLOSE-UP DETAILS & ALL 7 BLENDER 5.2.6 SCULPTED ASSETS
  let nightRefs=null;
  if(!far&&window.langhamPlaceDetails){
    nightRefs=window.langhamPlaceDetails(kit,{
      OT,CD,BRIDGES,ENT,funnel,repeatTex,uvCollector,
      officeGlass,officeSpandrel,officeLouver,officeColumn,darkMetal,crownMetal,bronzeTrim,
      brazilGranite,graniteAccent,graniteDark,mallVaultMat,pergolaWhite,atriumGlass,shopGlass,skybridgeGlass,
      cordisWhite,cordisSilver,cordisPanelMat,cordisPodiumStone,LP,eyes,mirror,MALL,officeMezz:argyleMezzGlass,warmLouverMat,darkLouverMat,skybridgeSoffit,entranceGlass,gardenLawnMat,cordisGalleryGlass,shrubBaseMat,plazaCurb:curbMat,cordisTravertine,cordisSplitStone,
      cordisGlass,lobbyGlass,poolWater,plazaBrick,sidewalkMat,roadAsphalt,curbMat,roofDeck,
      gardenConcreteMat,gardenRetainingMat,gardenPlazaMat,
      bronzeSculpt,goldMonogram,towerDomeGlow,cordisDomeGlow,crownRimGlow,cordisNightBand,
      officeNightWin,warmShopGlow,ledScreenMat,atriumGlow,xpressLed,uplightGlow
    });
  }

  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    hk.strength.value=isNight?0.13:1.0;
    towerDomeGlow.emissiveIntensity=isNight?1.2:0.0;
    cordisDomeGlow.emissiveIntensity=isNight?1.2:0.0;
    crownRimGlow.emissiveIntensity=isNight?1.7:0.0;
    cordisNightBand.emissiveIntensity=isNight?2.15:0.0;
    officeNightWin.emissiveIntensity=isNight?1.85:0.0;
    warmShopGlow.emissiveIntensity=isNight?1.45:0.62;
    ledScreenMat.emissiveIntensity=isNight?1.55:0.65;
    atriumGlow.emissiveIntensity=isNight?1.45:0.42;
    xpressLed.emissiveIntensity=isNight?2.25:0.36;
    uplightGlow.emissiveIntensity=isNight?2.10:0.22;
    if(nightRefs&&nightRefs.setNight) nightRefs.setNight(isNight);
  };

  return done({
    orbit:     {target:[-4,126,6],       theta:0.56,  phi:1.16, span:292, frameWidth:290},
    argyle:    {target:[-35.0,8.2,75.5], theta:-0.74, phi:1.49, distance:31,  fieldOfView:50,
                note:"亞皆老街 8 號正門廣場 · 美國藝術家 Larry Bell 創作約九米半銅雕《快樂人》（Happy Man / Sumer #26）"},
    crown:     {target:[-28.0,231,60.0], theta:0.72,  phi:1.42, distance:86,  fieldOfView:48},
    atrium:    {target:[-26.0,42.0,8.0], theta:-1.44, phi:1.36, distance:122, fieldOfView:48},
    skybridge: {target:[6.0,14.0,10.0],  theta:0.08,  phi:1.45, distance:48,  fieldOfView:50},
    cordis:    {target:[26.0,86.0,-4.0], theta:1.24,  phi:1.26, distance:238, fieldOfView:48},
    garden:    {target:[29.2,4.8,-58.0], theta:-2.68, phi:1.22, distance:29,  fieldOfView:52,
                note:"山東街休憩處（康得思酒店南側公共休憩空間）· 混凝土旋轉樓梯連玻璃欄杆、水池、草坪及天台兒童遊樂場"},
    roofs:     {target:[-4.0,96.0,-2.0], theta:-0.44, phi:0.54, span:268, frameWidth:275},
    night:     {target:[-6.0,128.0,8.0], theta:0.62,  phi:1.22, distance:345, fieldOfView:48,
                lightScale:[0.22,0.28,0.24], exposure:1.26,
                note:"朗豪坊旺角夜色 · 辦公大樓與康得思酒店發光圓頂、通天電梯中庭及上海街錯層雙天橋"}
  });
};
