// Shared street props: trees, HK_PROPS.tree(options, detail). Needs core.js (loaded with it).
// The close model also needs tree-trunks.js (Blender trunks, close tier only). See docs/props.md.
window.HK_PROPS=window.HK_PROPS||{};
(()=>{
  "use strict";
  const {T,TAU,clamp,mix,rng,noise3,once,painted,contact,builder,tube,bezier}=window.HK_PROPS.lib;
  // ================================================================ Trees
  // Chinese banyan (Ficus microcarpa), the commonest old tree on Hong Kong streets, slopes and
  // temple yards (Kowloon Park, Nathan Road, temple forecourts):
  //   trunk    a bundle of fused aerial roots: rounded grey ridges, deep furrows, buttresses and a
  //            net of surface roots at the foot, moss on the upper faces, water stains below
  //   crown    wider than tall, dense clumps of small glossy elliptic leaves (5-8 cm), lit on top,
  //            dark underneath, with limbs and branches showing through the gaps
  //   roots    fine rusty-brown aerial roots hanging in curtains and bundles from the limbs;
  //            some reach the ground and thicken into grey pillars
  // The close trunk is one of four Blender meshes (studio/tools/banyan-trunks.py, shipped in
  // tree-trunks.js), scaled, turned and tinted per tree; the rest is built here from the seed.
  const BANYAN_FORMS=[
    {name:"dome",base:.34,ring:.68,top:.95,offset:0,tiers:1},
    {name:"spreading",base:.28,ring:.86,top:.72,offset:0,tiers:1},
    {name:"lopsided",base:.32,ring:.72,top:.9,offset:.3,tiers:1},
    {name:"tiered",base:.3,ring:.76,top:1,offset:0,tiers:2},
  ];
  const SEASONS={
    summer:{tint:[1,1,1],flush:0},
    spring:{tint:[1.02,1.04,.92],flush:.42},
    winter:{tint:[.96,.94,.84],flush:0},
  };
  // Leaf and bark colours, shared by the close and distant models so the two read the same.
  // Linear values: the mean of the leaf picture and of the bark picture as the close model
  // shows them at a distance, measured from renders of both tiers side by side.
  const LEAF_MEAN=[.022,.031,.013],BARK=[.2,.185,.155];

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

  // ---- Leaves: eight clusters of sprays in a 4x2 atlas, each cell 1.2-1.7 m across on its
  // card, so a 6 cm leaf is about 20 pixels. A colour picture and a normal map are drawn with the same paths: each leaf is
  // two halves folded along the midrib, and the whole leaf has its own tilt, so the sun catches
  // some leaves and not others (glossy), and the pale undersides of a few show. Twigs first.
  const ATLAS={w:2048,h:1024,cols:4,rows:2};
  function leafAtlas(){
    return once("banyan-leaf-atlas-v3",()=>{
      const {w:W,h:H,cols,rows}=ATLAS,cw=W/cols,ch=H/rows;
      const sprays=[];
      const r=rng("banyan-leaves");
      // Lay out every twig and leaf once; both pictures draw the same list.
      for(let cell=0;cell<cols*rows;cell++){
        const ox=(cell%cols)*cw,oy=Math.floor(cell/cols)*ch,cx=ox+cw/2,cy=oy+ch/2,rad=cw*.47;
        const twigs=[],leaves=[];
        // A cell is a cluster of several twigs, each carrying its own spray, with sky between
        // them: on a card 1.2-1.7 m across this reads as foliage, not as one big leaf.
        for(let k=0;k<7+Math.floor(r()*4);k++){
          const a=-Math.PI/2+(r()-.5)*3,len=rad*(.45+r()*.5);
          twigs.push({sx:cx+(r()-.5)*60,sy:oy+ch-10,qx:cx+(r()-.5)*120,qy:cy+rad*.2,
            tx:cx+Math.cos(a)*len,ty:cy+rad*.2+Math.sin(a)*len,w:2.2+r()*1.4});
        }
        const count=1500+Math.floor(r()*300);
        for(let i=0;i<count;i++){
          const tw=twigs[Math.floor(r()*twigs.length)],t=.35+r()*.65,u=1-t;
          // A point on the twig's curve, then out to the side within the twig's spray.
          const bx=u*u*tw.sx+2*u*t*tw.qx+t*t*tw.tx,by=u*u*tw.sy+2*u*t*tw.qy+t*t*tw.ty;
          const a=r()*TAU,dist=Math.sqrt(r())*(14+38*t);
          const x=bx+Math.cos(a)*dist,y=by+Math.sin(a)*dist;
          const d=Math.hypot(x-cx,y-cy)/rad;
          if(d>.97)continue;
          const fore=.45+.55*r(),len=(17+r()*10)*(.75+.25*fore);
          leaves.push({x,y,a:Math.atan2(tw.ty-tw.sy,tw.tx-tw.sx)+(r()-.5)*2.4,len,wid:len*(.42+r()*.1)*fore,
            tone:r(),tilt:[(r()-.5)*1.3,(r()-.5)*1.3],under:r()<.08});
        }
        sprays.push({twigs,leaves});
      }
      const half=(c,L,Wd,side)=>{
        c.beginPath();c.moveTo(-L/2,0);
        c.bezierCurveTo(-L/2,side*Wd*.56,L*.2,side*Wd*.6,L/2,0);c.closePath();
      };
      const enc=v=>Math.round(128+127*v);
      const normalOf=(tilt,fold,a)=>{
        // Fold tips each half away from the rib, across the leaf (perpendicular to its axis).
        let nx=tilt[0]-Math.sin(a)*fold,ny=tilt[1]+Math.cos(a)*fold,nz=1;
        const l=Math.hypot(nx,ny,nz);return `rgb(${enc(nx/l)},${enc(-ny/l)},${enc(nz/l)})`;
      };
      const paint=asNormal=>(c,w,h)=>{
        c.clearRect(0,0,w,h);
        if(asNormal){c.fillStyle="rgb(128,128,255)";c.fillRect(0,0,w,h);c.globalCompositeOperation="source-over";}
        for(const {twigs,leaves} of sprays){
          c.lineCap="round";
          for(const tw of twigs){
            c.strokeStyle=asNormal?"rgb(128,128,255)":"rgb(92,78,62)";c.lineWidth=tw.w;
            c.beginPath();c.moveTo(tw.sx,tw.sy);c.quadraticCurveTo(tw.qx,tw.qy,tw.tx,tw.ty);c.stroke();
          }
          for(const l of leaves){
            c.save();c.translate(l.x,l.y);c.rotate(l.a);
            for(const side of [-1,1]){
              half(c,l.len,l.wid,side);
              if(asNormal)c.fillStyle=normalOf(l.tilt,side*.42,l.a);
              else{
                const k=(.9+.1*side)*(l.under?1:1),g=l.under?[112,128,70]:[42+l.tone*30,68+l.tone*32,24+l.tone*10];
                c.fillStyle=`rgb(${g[0]*k|0},${g[1]*k|0},${g[2]*k|0})`;
              }
              c.fill();
            }
            if(!asNormal){
              c.strokeStyle="rgba(20,34,16,.45)";c.lineWidth=1;
              c.beginPath();c.moveTo(-l.len/2,0);c.bezierCurveTo(-l.len/2,l.wid*.56,l.len*.2,l.wid*.6,l.len/2,0);
              c.bezierCurveTo(l.len*.2,-l.wid*.6,-l.len/2,-l.wid*.56,-l.len/2,0);c.stroke();
              c.strokeStyle=l.under?"rgba(210,220,170,.7)":"rgba(150,170,110,.55)";c.lineWidth=1.1;
              c.beginPath();c.moveTo(-l.len/2-3,0);c.lineTo(l.len*.42,0);c.stroke();
            }
            c.restore();
          }
        }
        // Alpha: the normal map is opaque; the colour picture keeps its transparent background.
      };
      const map=painted("banyan-leaves-colour-v3",W,H,paint(false),{repeat:false});
      const normalMap=painted("banyan-leaves-normal-v3",W,H,paint(true),{srgb:false,repeat:false});
      for(const t of [map,normalMap]){t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;}
      return {map,normalMap};
    });
  }

  // ---- Bark. A seamless 2 m x 4 m tile: smooth grey skin with vertical folds, short pale
  // lenticels across them, darker water stains running down, lichen spots. Alpha carries height
  // for bump shading. Mapped three ways (triplanar) in the shader, so there are no UV seams.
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
  // Detail tile, 1 m across and 2 m up (2 mm a pixel): broad folds, fine vertical wrinkles a
  // centimetre apart and raised horizontal lenticels in the height (alpha); a near-neutral grey
  // in colour, which the mottle below and the vertex colours tint.
  function barkTexture(){
    return dataTexture("banyan-bark-v6",512,1024,(d,W,H)=>{
      const r=rng("banyan-bark-v6");
      const f1=gridNoise(W,H,6,2,"bark5-f1"),f2=gridNoise(W,H,18,5,"bark5-f2");
      const w1=gridNoise(W,H,90,7,"bark5-w1"),w2=gridNoise(W,H,180,12,"bark5-w2"),t2=gridNoise(W,H,30,40,"bark5-t2");
      const height=new Float32Array(W*H),tone=new Float32Array(W*H);
      for(let i=0;i<W*H;i++){
        // Wrinkles as ridges: |noise-.5| folded, sharper in the valleys.
        const wr=1-Math.abs(w1[i]-.5)*2,wr2=1-Math.abs(w2[i]-.5)*2;
        height[i]=f1[i]*.42+f2[i]*.2+wr*wr*.24+wr2*.1;
        tone[i]=t2[i]*.6+wr*.25;
      }
      // Lenticels: short raised pale dashes across the stem, 1-2.5 cm, a dark lip below.
      // Placed in loose bands where a lenticel field noise is high, sizes and strength varied,
      // so they read as scattered marks, not a printed pattern.
      const field=gridNoise(W,H,5,14,"bark5-len");
      for(let k=0;k<2600;k++){
        const x0=Math.floor(r()*W),y0=Math.floor(r()*(H-3));
        if(field[y0*W+x0]<.45+r()*.3)continue;
        const len=3+Math.floor(Math.pow(r(),1.6)*14),lift=.06+r()*.16,slant=(r()-.5)*.25;
        for(let j=0;j<len;j++){
          const x=(x0+j)%W,y=Math.min(H-3,Math.max(0,Math.round(y0+slant*j))),taper=Math.sin(Math.PI*(j+.5)/len);
          for(const [dy,h,t] of [[0,lift*taper,.25],[1,lift*.5*taper,.15],[2,-.04*taper,-.15]]){const i=(y+dy)*W+x;height[i]+=h;tone[i]+=t*taper;}
        }
      }
      for(let i=0;i<W*H;i++){
        const o=i*4,t=tone[i]-.5,fur=Math.min(1,Math.max(0,(.5-height[i])*2.4));
        const k=(1+.32*t)*(1-.4*fur);
        d[o]=Math.min(255,150*k);d[o+1]=Math.min(255,146*k);d[o+2]=Math.min(255,136*k);
        d[o+3]=Math.min(255,Math.max(0,height[i]*255));
      }
    });
  }
  // Mottle, sampled at about 3.5 m a tile: grey-white and grey-brown patches, olive algae and
  // pale lichen spots, as seen on old trunks in Kowloon Park.
  function barkMottle(){
    return dataTexture("banyan-mottle-v3",256,256,(d,W,H)=>{
      const r=rng("banyan-mottle-v3");
      const a=gridNoise(W,H,4,4,"m-a"),b=gridNoise(W,H,11,9,"m-b"),c=gridNoise(W,H,7,16,"m-c"),e=gridNoise(W,H,23,23,"m-e");
      const light=[190,188,180],brown=[118,108,96],olive=[118,120,74];
      for(let i=0;i<W*H;i++){
        const m=Math.min(1,Math.max(0,(a[i]*.6+b[i]*.4-.28)*1.4));
        let col=light.map((v,j)=>v+(brown[j]-v)*m);
        const al=Math.min(1,Math.max(0,(c[i]-.6)*3.5));
        col=col.map((v,j)=>v+(olive[j]-v)*al*.45);
        const sp=Math.min(1,Math.max(0,(e[i]-.84)*6))*.22;
        col=col.map((v,j)=>v+(206-v)*sp);
        d[i*4]=col[0];d[i*4+1]=col[1];d[i*4+2]=col[2];d[i*4+3]=255;
      }
      for(let k=0;k<110;k++){
        const x=Math.floor(r()*W),y=Math.floor(r()*H),rad=1+r()*2;
        for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){
          if(Math.hypot(dx,dy)>rad)continue;
          const i=(((y+dy+H)%H)*W+((x+dx+W)%W))*4;d[i]=Math.min(255,d[i]+22);d[i+1]=Math.min(255,d[i+1]+23);d[i+2]=Math.min(255,d[i+2]+20);
        }
      }
    });
  }
  // Hanging root curtains: bundles of fine strands, thicker and rusty near the tips.
  function rootTexture(){
    return dataTexture("banyan-roots-v5",256,1024,(d,W,H)=>{
      const r=rng("banyan-roots-v5");
      for(let k=0;k<54;k++){
        const x0=r()*W,y0=Math.floor(r()*H*.18),end=y0+(H-y0)*(.3+r()*.7),w=.6+r()*1.8,sway=(r()-.5)*18,phase=r()*9;
        const base=[92+r()*24,78+r()*16,64+r()*12];
        for(let y=y0;y<end;y++){
          const t=(y-y0)/(end-y0),x=x0+Math.sin(y*.01+phase)*sway*t,ww=w*(1-.35*t);
          const tip=Math.max(0,(t-.8)/.2);
          for(let dx=-Math.ceil(ww);dx<=ww;dx++){
            const xi=Math.round(x+dx);if(xi<0||xi>=W)continue;
            const o=(y*W+xi)*4,sh=1-.35*Math.abs(dx)/Math.max(ww,1);
            d[o]=Math.min(255,(base[0]+26*tip)*sh);d[o+1]=Math.min(255,(base[1]+16*tip)*sh);d[o+2]=Math.min(255,(base[2]+8*tip)*sh);d[o+3]=255;
          }
        }
      }
    },{repeat:false});
  }

  // Bark shader: the bark tile mapped along the three world axes (no UVs, no seams), moss on
  // upward faces low on the trunk. The folds themselves are geometry (the Blender trunk).
  const BUMP="5.";
  function barkMaterial(){
    return once("banyan-bark-material",()=>{
      const m=new T.MeshStandardMaterial({map:barkTexture(),roughness:.95,metalness:0,vertexColors:true});
      const mottle=barkMottle();
      m.customProgramCacheKey=()=>"hk-prop-bark-v5";
      m.onBeforeCompile=s=>{
        s.uniforms.hkMottle={value:mottle};
        s.vertexShader="varying vec3 hkP;varying vec3 hkN;varying float hkUp;\n"+s.vertexShader.replace("#include <begin_vertex>",
          "#include <begin_vertex>\nhkP=(modelMatrix*vec4(position,1.)).xyz;hkN=normalize(mat3(modelMatrix)*normal);hkUp=hkP.y-modelMatrix[3].y;");
        s.fragmentShader="uniform sampler2D hkMottle;varying vec3 hkP;varying vec3 hkN;varying float hkUp;\nvec3 hkBump=vec3(0.);\n"+s.fragmentShader
          .replace("#include <map_fragment>",`
            vec3 hkW=pow(abs(normalize(hkN)),vec3(4.));hkW/=hkW.x+hkW.y+hkW.z;
            // Detail tile: 1 m across, 2 m up.
            vec2 hkS=vec2(1.,.5);
            vec2 ux=hkP.zy*hkS,uy=hkP.xz,uz=hkP.xy*hkS;
            vec4 hkX=texture2D(map,ux),hkY=texture2D(map,uy),hkZ=texture2D(map,uz);
            vec4 hkT=hkX*hkW.x+hkY*hkW.y+hkZ*hkW.z;
            // Mottle: 3.5 m patches, same three projections.
            vec3 hkM=texture2D(hkMottle,hkP.zy*.29).rgb*hkW.x+texture2D(hkMottle,hkP.xz*.29).rgb*hkW.y+texture2D(hkMottle,hkP.xy*.29).rgb*hkW.z;
            float hkCrease=smoothstep(.7,.32,vColor.g);
            float hkMoss=smoothstep(.6,.95,normalize(hkN).y*.75+(1.-vColor.g)*.25+.3*sin(hkP.x*1.7+hkP.z*1.3)*sin(hkP.y*2.3))
              *smoothstep(4.5,1.,hkUp);
            diffuseColor.rgb*=hkT.rgb*hkM*1.75;
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.37,.15)*vColor.g,hkMoss*.42);
            // Bump: the height differenced in texture space on each projection, as a world tilt.
            // In the creases where buttresses and strands meet, add the horizontal folds of
            // skin pushed together.
            {
              float e=1./512.;
              vec2 gx=vec2(texture2D(map,ux+vec2(e,0.)).a-hkX.a,texture2D(map,ux+vec2(0.,e)).a-hkX.a);
              vec2 gz=vec2(texture2D(map,uz+vec2(e,0.)).a-hkZ.a,texture2D(map,uz+vec2(0.,e)).a-hkZ.a);
              vec3 tilt=hkW.x*vec3(0.,gx.y,gx.x)+hkW.z*vec3(gz.x,gz.y,0.);
              float phase=hkUp*38.+4.*sin(hkP.x*5.+hkP.z*4.);
              tilt.y+=hkCrease*.022*sin(phase);
              hkBump=tilt*${BUMP};
              diffuseColor.rgb*=1.-hkCrease*.12*(.5+.5*cos(phase));
            }`)
          .replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
            normal=normalize(normal-(viewMatrix*vec4(hkBump,0.)).xyz);`);
      };
      return m;
    });
  }
  // Foliage cards keep the normals they were given on both faces, so a crown of crossing
  // cards shades as one rounded volume instead of flickering card by card; the leaf normal map
  // then tilts each leaf on top of that. A card seen edge-on fades out (its real plane is in
  // the `card` attribute). Alpha is sharpened by its screen derivative and lifted in the
  // smaller mipmaps, so the crown does not thin out as it recedes.
  function foliage(material){
    material.customProgramCacheKey=()=>"hk-prop-foliage-v3";
    material.onBeforeCompile=s=>{
      s.vertexShader="attribute vec3 card;varying float hkFacing;\n"+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        vec3 hkCard=normalize(normalMatrix*card);
        hkFacing=abs(dot(hkCard,normalize(-mvPosition.xyz)));`);
      s.fragmentShader="varying float hkFacing;\n"+s.fragmentShader
        .replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection = 1.0;")
        .replace("#include <alphatest_fragment>",`
          {
            vec2 hkTex=vMapUv*vec2(${ATLAS.w}.,${ATLAS.h}.);
            float hkMip=max(0.,.5*log2(max(dot(dFdx(hkTex),dFdx(hkTex)),dot(dFdy(hkTex),dFdy(hkTex)))));
            diffuseColor.a*=1.+hkMip*.28;
            diffuseColor.a=(diffuseColor.a-.5)/max(fwidth(diffuseColor.a),.0001)+.5;
          }
          diffuseColor.a*=smoothstep(.1,.38,hkFacing);
          #include <alphatest_fragment>`);
    };
    return material;
  }
  function treeMaterials(far){
    return once("banyan-materials-v3-"+(far?"far":"close"),()=>{
      if(far) return {
        bark:new T.MeshStandardMaterial({color:new T.Color(...BARK),roughness:.9,vertexColors:true}),
        crown:new T.MeshStandardMaterial({color:new T.Color(...LEAF_MEAN).multiplyScalar(1.55),roughness:.85,vertexColors:true}),
      };
      const atlas=leafAtlas();
      return {
        bark:barkMaterial(),
        leaves:foliage(new T.MeshStandardMaterial({map:atlas.map,normalMap:atlas.normalMap,normalScale:new T.Vector2(.65,.65),
          alphaTest:.5,side:T.DoubleSide,roughness:.56,metalness:0,vertexColors:true})),
        roots:new T.MeshStandardMaterial({roughness:.86,metalness:0,vertexColors:true}),
        leafDepth:new T.MeshDepthMaterial({map:atlas.map,alphaTest:.5,depthPacking:T.RGBADepthPacking,side:T.DoubleSide}),
        curtain:new T.MeshStandardMaterial({map:rootTexture(),alphaTest:.5,side:T.DoubleSide,roughness:.9,vertexColors:true}),
      };
    });
  }

  // ---- The Blender trunks (tree-trunks.js): decoded once, shared by every tree.
  function trunks(){
    const source=window.HK_BANYAN_TRUNKS;
    if(!source) throw new Error("HK_PROPS.tree: the close banyan needs tree-trunks.js. List \"tree\" in the landmark's \"props\" and build the close model after HK_LOADER.load(id,\"close\").");
    return once("banyan-trunks",()=>source.map(entry=>{
      const bytes=Uint8Array.from(atob(entry.data),c=>c.charCodeAt(0)),n=entry.vertices;
      const pos=new Int16Array(bytes.buffer,0,n*3),ao=bytes.subarray(n*6,n*7),pad=n%2;
      const index=new Uint16Array(bytes.buffer.slice(n*7+pad,n*7+pad+entry.triangles*6));
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(Float32Array.from(pos,v=>v*.001),3));
      g.setIndex(new T.BufferAttribute(index,1));
      g.computeVertexNormals();
      return {...entry,geometry:g,ao:Float32Array.from(ao,v=>v/255)};
    }));
  }

  function banyan(o,detail){
    const far=detail==="map",seed=o.seed??0,r=rng("banyan/"+seed);
    // Every default is drawn, used or not, so an explicit value never shifts the others.
    const draw={h:r(),s:r(),lean:r(),dir:r(),form:r(),roots:r(),trunk:r(),turn:r(),girth:r(),bark:r()};
    const H=o.height??9+draw.h*7;
    const S=o.spread??H*(1.3+draw.s*.45);
    const density=clamp(o.density??.85),roots=clamp(o.aerialRoots??.45+draw.roots*.35);
    const lean=o.lean??(draw.lean-.5)*.1,dir=draw.dir*TAU;
    const formIndex=o.form===undefined?Math.floor(draw.form*BANYAN_FORMS.length)
      :typeof o.form==="number"?o.form%BANYAN_FORMS.length:BANYAN_FORMS.findIndex(f=>f.name===o.form);
    if(formIndex<0)throw new Error(`HK_PROPS.tree: unknown banyan form "${o.form}". Known: ${BANYAN_FORMS.map(f=>f.name).join(", ")}`);
    const form=BANYAN_FORMS[formIndex];
    const season=SEASONS[o.season??"summer"];
    if(!season)throw new Error(`HK_PROPS.tree: unknown season "${o.season}". Known: ${Object.keys(SEASONS).join(", ")}`);
    const R=S/2,crownBase=H*form.base,crownTop=H;
    const lx=Math.cos(dir)*lean,lz=Math.sin(dir)*lean;
    const at=(x,y,z)=>new T.Vector3(x+lx*y,y,z+lz*y);
    const M=treeMaterials(far);
    const group=new T.Group();group.name="prop_banyan";
    // Trunk scale: girth with the tree's size, height of the fork with the crown base.
    const variantIndex=Math.floor(draw.trunk*4)%4;
    const girth=clamp(H/12,.78,1.35)*(.88+.24*draw.girth);
    const turn=draw.turn*TAU;
    const barkTint=[.97+.06*draw.bark,.96+.05*draw.bark,.93+.04*(1-draw.bark)];

    // Crown clumps on a sunflower spiral, shaped by the form.
    const off=new T.Vector3(Math.cos(dir+1.3)*form.offset*R,0,Math.sin(dir+1.3)*form.offset*R);
    const count=Math.round((20+12*density)*clamp(S/16,.8,1.35));
    const clumps=[];
    for(let i=0;i<count;i++){
      const t=Math.sqrt((i+.5)/count),a=i*2.39996+r()*.5;
      const radial=t*form.ring*R*(.92+r()*.16);
      // Outer clumps hang lower than the middle ones: a banyan's outer branches droop.
      let lift=form.top*Math.sqrt(Math.max(0,1-t*t))*.78+.1+(r()-.5)*.14-.12*t*t;
      if(form.tiers===2)lift=i%3===0?lift*.55:lift*.95+.08;
      const y=crownBase+(crownTop-crownBase)*clamp(lift,.12,.98)*.82;
      const size=R*(.25+r()*.14)*(1-.18*t)*(.9+.2*density);
      // No clump hangs much below the crown base, so the trunk and limbs stay in view.
      const ry=Math.min(size*(.68+r()*.2),Math.max(size*.42,y-crownBase*.85));
      clumps.push({c:at(off.x+Math.cos(a)*radial,y,off.z+Math.sin(a)*radial),r:size,
        ry,seed:Math.floor(r()*1e6),tint:[.92+r()*.16,.94+r()*.12,.9+r()*.14]});
    }
    const crownCentre=new T.Vector3(off.x+lx*(crownBase+crownTop)/2,(crownBase+crownTop)/2,off.z+lz*(crownBase+crownTop)/2);

    // Colours shared by both models.
    const flush=season.flush;
    const leafColour=(p,n,cl,depth)=>{
      const top=clamp((p.y-crownBase)/(crownTop-crownBase));
      const edge=clamp(Math.hypot(p.x-crownCentre.x,p.z-crownCentre.z)/R,0,1.2);
      // Dark underneath and inside, lit on top and at the rim.
      let k=(.42+.78*top)*(n.y<0?1+n.y*.55:1+.1*n.y)*(.72+.34*edge)*(1-.3*depth);
      const col=[k*cl.tint[0]*season.tint[0],k*cl.tint[1]*season.tint[1],k*cl.tint[2]*season.tint[2]];
      if(flush&&n.y>.2){const f=flush*n.y*top;col[0]=mix(col[0],1.25,f*.5);col[1]=mix(col[1],1.3,f*.45);col[2]=mix(col[2],.6,f*.5);}
      return col;
    };
    const barkCol=(p,shade=1)=>{
      const ground=clamp(1-p.y/1.2),inner=clamp(1-(p.y-crownBase)/(crownTop-crownBase));
      const k=shade*(1-.25*ground)*(p.y>crownBase?.62+.38*(1-inner):1);
      return [k*barkTint[0],k*barkTint[1]*(1-.04*ground),k*barkTint[2]*(1-.08*ground)];
    };

    if(far) return farBanyan();

    // ---------------------------------------------------------------- close model
    const V=trunks()[variantIndex];
    const sy=girth*clamp(crownBase*.8/(V.fork+1.2),.85,1.25);
    const trunkMatrix=new T.Matrix4().compose(new T.Vector3(0,0,0),
      new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),turn),new T.Vector3(girth,sy,girth));
    // Lean applied as a shear, so the foot stays on the ground.
    trunkMatrix.premultiply(new T.Matrix4().set(1,lx,0,0, 0,1,0,0, 0,lz,1,0, 0,0,0,1));
    const trunkGeo=new T.BufferGeometry();
    trunkGeo.setAttribute("position",V.geometry.attributes.position);
    trunkGeo.setAttribute("normal",V.geometry.attributes.normal);
    trunkGeo.setIndex(V.geometry.index);
    {
      const pos=V.geometry.attributes.position,n=pos.count,c=new Float32Array(n*3),p=new T.Vector3();
      for(let i=0;i<n;i++){
        p.fromBufferAttribute(pos,i);p.y*=sy;
        const ao=V.ao[i],k=.32+.68*Math.pow(ao,1.4);
        const col=barkCol(p,k*(.95+.1*noise3(p.x*.7,p.y*.5,p.z*.7,seed)));
        // Green-grey algae where water runs, low on the trunk and in furrows; the shader adds
        // the moss on upper faces. vColor.g is read there as the occlusion.
        c[i*3]=col[0];c[i*3+1]=col[1];c[i*3+2]=col[2];
      }
      trunkGeo.setAttribute("color",new T.BufferAttribute(c,3));
    }
    const trunkMesh=new T.Mesh(trunkGeo,M.bark);
    trunkMesh.matrixAutoUpdate=false;trunkMesh.matrix.copy(trunkMatrix);
    trunkMesh.name="prop_banyan_trunk";
    group.add(trunkMesh);
    const sockets=V.sockets.map(s=>{
      const p=new T.Vector3(s[0],s[1],s[2]).applyMatrix4(trunkMatrix);
      const d=new T.Vector3(s[3],s[4],s[5]).transformDirection(trunkMatrix);
      return {p,d,r:s[6]*girth};
    });

    // Limbs from the sockets out to the crown, then branches to every clump and twigs inside.
    // Wood bends: each path is pushed sideways by smooth noise, more toward its tip.
    function wobble(pts,amount,keep=1){
      const k=r()*100;
      return pts.map((q,i)=>{
        if(i<keep)return q;
        const t=i/(pts.length-1),a=amount*t;
        return q.clone().add(new T.Vector3((noise3(k+i*.7,0,0,seed)-.5)*2*a,(noise3(0,k+i*.7,0,seed)-.5)*a,(noise3(0,0,k+i*.7,seed)-.5)*2*a));
      });
    }
    const clear=girth*1.9;
    const offTrunk=q=>Math.hypot(q.x-lx*q.y,q.z-lz*q.y)>clear;
    const bark=builder();
    // A piece of wood along `pts`, radius ra at the start to rb at the end, closed by a short
    // short rounded tip so no open end or flat cut shows from any side.
    function wood(pts,ra,rb,sides,shade,flute=0,hold=0){
      const n=pts.length,last=pts[n-1],dir=new T.Vector3().subVectors(last,pts[n-2]).normalize();
      const all=[...pts,last.clone().addScaledVector(dir,rb*.45),last.clone().addScaledVector(dir,rb*.8)];
      const f=r()*TAU;
      tube(bark,all,(k,an)=>{
        const i=Math.round(k*(all.length-1));
        const base=i<n?(i<hold?ra*(.9+.1*i/hold):mix(ra,rb,Math.pow(Math.max(0,(i-hold)/Math.max(1,n-1-hold)),.85))):rb*(i===n?.78:.2);
        return base*(1+flute*(.07*Math.cos(an*4+f)+.04*Math.cos(an*7)));
      },sides,(q,t)=>barkCol(q,shade*(1-.12*t)),{uRepeat:1,vScale:2});
      return all;
    }
    // Keeps a path heading out along `d` for its first part: a limb never folds back on itself.
    function heading(from,d,to,keepOut=.4){
      const v=new T.Vector3().subVectors(to,from),len=v.length();
      if(v.dot(d)<keepOut*len)v.lerp(d.clone().multiplyScalar(len),.6).setLength(len);
      return from.clone().add(v);
    }

    // Every clump belongs to the limb whose direction is nearest its own.
    const groups=sockets.map(()=>[]);
    for(const cl of clumps){
      const a=Math.atan2(cl.c.z-crownCentre.z,cl.c.x-crownCentre.x);
      let best=0,bestDelta=Infinity;
      sockets.forEach((s,k)=>{let d=Math.abs(((a-Math.atan2(s.d.z,s.d.x))%TAU+TAU)%TAU);d=Math.min(d,TAU-d);if(d<bestDelta){bestDelta=d;best=k;}});
      groups[best].push(cl);cl.tips=[];
    }
    // Limbs: from inside the Blender stub (which tapers to a point beyond its socket) on along
    // the stub's own direction, then splitting into two or three boughs, a branch to every
    // clump, and twigs inside each clump. Each level thinner than the one it grows from.
    const limbEnds=[];
    for(const [k,s] of sockets.entries()){
      const members=groups[k];
      const target=members.length?members.reduce((v,cl)=>v.add(cl.c),new T.Vector3()).multiplyScalar(1/members.length)
        :s.p.clone().addScaledVector(s.d,R*.5);
      // The socket sits 0.45 m back from the end of the Blender limb with its measured radius:
      // the branch starts inside it and runs straight on along the limb for that stretch, a
      // little wider, so the limb's rounded end is inside it, then curves toward the crown.
      const straight=.45*girth+.35;
      const p1=s.p.clone().addScaledVector(s.d,straight);
      const end0=heading(p1,s.d,s.p.clone().lerp(target,.58).add(new T.Vector3(0,.25,0)));
      const reach=p1.distanceTo(end0);
      const bend=bezier(p1,p1.clone().addScaledVector(s.d,reach*.45),end0,8);
      const pts0=wobble([s.p.clone().addScaledVector(s.d,-.2*girth),s.p,s.p.clone().lerp(p1,.5),...bend],.14,5);
      const r0=s.r*1.02,r0b=s.r*.62;
      wood(pts0,r0,r0b,12,.9,1,3);
      const limb={pts:pts0,r:r0b,members};limbEnds.push(limb);
      if(!members.length)continue;
      // Boughs: members split by side of the limb.
      const axis=new T.Vector3().subVectors(end0,s.p).normalize(),side=new T.Vector3(0,1,0).cross(axis).normalize();
      const sorted=[...members].sort((a,b)=>side.dot(a.c)-side.dot(b.c));
      // The limb forks at its end: the boughs all leave from its last stretch, the middle one
      // carrying straight on, so its rounded end sits inside the fork.
      const nb=Math.min(3,Math.max(1,Math.round(members.length/3)));
      const nE=pts0.length-1,tipDir=new T.Vector3().subVectors(pts0[nE],pts0[nE-1]).normalize();
      for(let g=0;g<nb;g++){
        const part=sorted.slice(Math.floor(g*sorted.length/nb),Math.floor((g+1)*sorted.length/nb));
        if(!part.length)continue;
        const gc=part.reduce((v,cl)=>v.add(cl.c),new T.Vector3()).multiplyScalar(1/part.length);
        const lead=g===Math.floor(nb/2);
        const from=pts0[lead?nE:nE-1-Math.floor(r()*2)].clone().addScaledVector(tipDir,-r0b*.3);
        const end1=heading(from,tipDir,from.clone().lerp(gc,.62).add(new T.Vector3(0,.3,0)),lead?.5:.15);
        const pts1=wobble(bezier(from,from.clone().addScaledVector(tipDir,from.distanceTo(end1)*.4),end1,8),.14,2);
        const r1=r0b*(nb===1?.98:lead?.9:.72),r1b=r1*.55;
        wood(pts1,r1,r1b,9,.82,1);
        limbEnds.push({pts:pts1,r:r1b,members:part});
        for(const cl of part){
          const from2=pts1[4+Math.floor(r()*5)];
          const into=cl.c.clone().add(new T.Vector3((r()-.5)*cl.r*.35,-cl.ry*.3,(r()-.5)*cl.r*.35));
          const pts2=wobble(bezier(from2,from2.clone().lerp(into,.5).add(new T.Vector3(0,.3+r()*.3,0)),into,7),.12);
          const r2=Math.max(.035,r1b*.85),r2b=Math.max(.025,r2*.5);
          wood(pts2,r2,r2b,5,.7);
          // Twigs fanning out to the clump's skin; the outer leaf cards hang on their tips.
          for(let j=0;j<4+Math.floor(r()*3);j++){
            const dir=new T.Vector3(r()*2-1,r()*1.4-.5,r()*2-1).normalize(),sk=.6+r()*.3;
            const tip=cl.c.clone().add(new T.Vector3(dir.x*cl.r*sk,dir.y*cl.ry*sk,dir.z*cl.r*sk));
            const from3=pts2[3+Math.floor(r()*5)];
            wood(wobble(bezier(from3,from3.clone().lerp(tip,.5).add(new T.Vector3(0,.15,0)),tip,4),.08),r2b*.8,.009,3,.55);
            cl.tips.push(tip);
          }
        }
      }
    }

    // Pillar roots: aerial roots that reached the ground and thickened. Two to four strands,
    // apart and unequal, twisting loosely; at the top they part and join the limb at different
    // points, at the foot they spread into root claws that sink into the ground.
    const pillars=Math.round(roots*(1+r()*4));
    for(let k=0;k<pillars;k++){
      const limb=limbEnds[k%Math.min(limbEnds.length,sockets.length)],ok=limb.pts.filter(offTrunk);
      if(ok.length<3)continue;
      const ti=1+Math.floor(r()*(ok.length-2)),top=ok[ti];
      const rp=.05+r()*.08,foot=new T.Vector3(top.x+(r()-.5)*.5,-.04,top.z+(r()-.5)*.5);
      const strands=2+Math.floor(r()*3),twist=r()*TAU,turns=.8+r()*.8;
      for(let j=0;j<strands;j++){
        const join=ok[Math.max(0,Math.min(ok.length-1,ti+(j%3)-1))],rj=rp*(.38+r()*.3),ph=r()*9;
        const sep=rp*(.9+r()*.5);
        const pts=Array.from({length:12},(_,i)=>{
          const t=i/11,a=twist+j*TAU/strands+t*turns*TAU;
          // Apart in the middle, closer at the foot, gathered only where they meet the limb.
          const o=sep*Math.sin(Math.PI*Math.min(1,t*1.15+.12))*(.55+.45*t);
          const from=join.clone().lerp(top,Math.min(1,t*3));
          return new T.Vector3(mix(from.x,foot.x,t)+Math.cos(a)*o+Math.sin(t*3+k)*.06*(1-t),mix(join.y-limb.r*.3,foot.y+.1,t),mix(from.z,foot.z,t)+Math.sin(a)*o);
        });
        tube(bark,pts,(t,an)=>rj*(.6+.4*t)*(1+.18*Math.sin(t*23+ph))*(1+.12*Math.cos(an*3+j)),6,q=>barkCol(q,.88),{uRepeat:1,vScale:2});
      }
      for(let c=0;c<4+Math.floor(r()*3);c++){
        const a=twist+c*TAU/5+r()*.6,reachC=.3+r()*.5;
        const root=new T.Vector3(foot.x+Math.cos(a)*rp*.5,.3+r()*.25,foot.z+Math.sin(a)*rp*.5);
        const knee=new T.Vector3(foot.x+Math.cos(a)*(rp+reachC*.4),.06+r()*.06,foot.z+Math.sin(a)*(rp+reachC*.4));
        const toe=new T.Vector3(foot.x+Math.cos(a+(r()-.5)*.5)*(rp+reachC),-.05,foot.z+Math.sin(a+(r()-.5)*.5)*(rp+reachC));
        tube(bark,bezier(root,knee,toe,5),(t,an)=>rp*(.5-.42*t)*(1+.25*Math.cos(an*2)),5,q=>barkCol(q,.86),{uRepeat:1,vScale:2,squash:.75});
      }
    }
    // Hanging aerial roots: fine grey-brown strands in bundles, darker than the bark, thinning
    // downward and parting at the tips. Each strand starts inside its limb and ends in a point.
    const hang=builder();
    const hanging=Math.round(roots*(18+14*clamp(S/16,.6,1.5)));
    for(let k=0;k<hanging;k++){
      const limb=limbEnds[Math.floor(r()*limbEnds.length)],ok=limb.pts.filter(offTrunk);
      if(!ok.length)continue;
      const top=ok[Math.floor(r()*ok.length)].clone();
      const len=Math.min(top.y-.5,.7+r()*top.y*.6),strands=4+Math.floor(r()*5),phase=r()*TAU;
      for(let j=0;j<strands;j++){
        const o=new T.Vector3((r()-.5)*.1,0,(r()-.5)*.1),l=len*(.6+r()*.4),swing=.06+r()*.14,splay=new T.Vector3((r()-.5)*.5,0,(r()-.5)*.5);
        const pts=Array.from({length:8},(_,i)=>{
          const t=i/7,a=phase+t*4+j*.9;
          // Gathered near the top, parting toward the tips.
          const part=Math.pow(t,2.2);
          return new T.Vector3(top.x+o.x*(.3+t)+Math.sin(a)*swing*t+splay.x*part,top.y-limb.r*.2-l*t,top.z+o.z*(.3+t)+Math.cos(a*.8)*swing*t*.6+splay.z*part);
        });
        const rr=.0025+r()*.0045,tone=.85+r()*.3;
        tube(hang,pts,t=>t>.97?rr*.05:rr*(1-.75*t),3,(q,t)=>[(.078+.034*t)*tone,(.068+.026*t)*tone,(.058+.018*t)*tone],{uRepeat:1,vScale:1});
      }
    }
    const hangMesh=new T.Mesh(hang.geometry(),M.roots);hangMesh.name="prop_banyan_hanging_roots";
    group.add(hangMesh);
    const barkMesh=new T.Mesh(bark.geometry(),M.bark);barkMesh.name="prop_banyan_wood";
    group.add(barkMesh);

    // Crown: each clump a cloud of crossing leaf sprays. The outer cards hang on the twig tips
    // of their clump, so none floats free of the wood; a few large dark cards fill the inside.
    const leaves=builder();
    const dirv=new T.Vector3(),u=new T.Vector3(),w=new T.Vector3(),nrm=new T.Vector3(),p=new T.Vector3(),out=new T.Vector3(),tmp=new T.Vector3();
    const cells=ATLAS.cols*ATLAS.rows;
    // About one card per square metre of clump skin, at most 7,500 cards (15,000 triangles)
    // for the whole crown, so a very wide tree thins its clumps rather than its budget.
    const want=cl=>clamp(4*Math.PI*cl.r*cl.ry*.8*1.05*(.7+.45*density),24,220);
    const thin=Math.min(1,7500/clumps.reduce((sum,cl)=>sum+want(cl),0));
    for(const cl of clumps){
      const cards=Math.round(want(cl)*thin);
      for(let k=0;k<cards;k++){
        const inner=k<cards*.12||!cl.tips.length;
        let centre,s;
        if(inner){
          dirv.set(r()*2-1,r()*1.8-.8,r()*2-1).normalize();s=Math.sqrt(r())*.55;
          centre=new T.Vector3(cl.c.x+dirv.x*cl.r*s,cl.c.y+dirv.y*cl.ry*s,cl.c.z+dirv.z*cl.r*s);
        }else{
          const tip=cl.tips[Math.floor(r()*cl.tips.length)];
          centre=tip.clone().add(new T.Vector3((r()-.5)*.9,(r()-.35)*.6,(r()-.5)*.9));
          dirv.subVectors(centre,cl.c).normalize();
          s=clamp(Math.hypot((centre.x-cl.c.x)/cl.r,(centre.y-cl.c.y)/cl.ry,(centre.z-cl.c.z)/cl.r),0,1);
        }
        const size=inner?2+r()*.6:1.1+r()*.45;
        nrm.set(r()*2-1,r()*2-1,r()*2-1).normalize().lerp(dirv,.55).normalize();
        u.set(0,1,0).cross(nrm);if(u.lengthSq()<1e-4)u.set(1,0,0);u.normalize().applyAxisAngle(nrm,r()*TAU);
        w.crossVectors(nrm,u);
        const cell=Math.floor(r()*cells),u0=(cell%ATLAS.cols)/ATLAS.cols,v0=Math.floor(cell/ATLAS.cols)/ATLAS.rows,ids=[];
        const depth=inner?1:1-s;
        for(const [a,b2,uu,vv] of [[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]]){
          p.copy(centre).addScaledVector(u,a*size/2).addScaledVector(w,b2*size/2);
          out.subVectors(p,cl.c).normalize().multiplyScalar(.6).add(tmp.subVectors(p,crownCentre).normalize().multiplyScalar(.4)).normalize();
          ids.push(leaves.vert(p.x,p.y,p.z,leafColour(p,out,cl,depth),u0+uu/ATLAS.cols,v0+(1-vv)/ATLAS.rows,[out.x,out.y,out.z]));
          leaves.attr("card",[nrm.x,nrm.y,nrm.z]);
        }
        leaves.tri(ids[0],ids[1],ids[2]);leaves.tri(ids[0],ids[2],ids[3]);
      }
    }
    const leafMesh=new T.Mesh(leaves.geometry(),M.leaves);leafMesh.name="prop_banyan_crown";
    leafMesh.customDepthMaterial=M.leafDepth;
    group.add(leafMesh);

    // Root curtains: crossed strips of fine roots under the limbs, longest near the trunk.
    const curtains=Math.round(roots*14*clamp(S/15,.7,1.5)),strip=builder();
    for(let k=0;k<curtains;k++){
      const limb=limbEnds[Math.floor(r()*limbEnds.length)],ok=limb.pts.filter(offTrunk);
      if(!ok.length)continue;
      const top=ok[Math.floor(r()*ok.length)].clone().add(new T.Vector3((r()-.5)*.4,-limb.r*.3,(r()-.5)*.4));
      const len=top.y*(.2+r()*.45),wd=.3+r()*.45,u0=Math.floor(r()*2)*.5,tw=r()*Math.PI;
      for(const extra of [0,Math.PI/2]){
        const ax=Math.cos(tw+extra)*wd/2,az=Math.sin(tw+extra)*wd/2;
        const shade=[.55,.53,.5],lit=[1,.96,.9];
        // Narrow where the roots leave the limb, wider where they hang free.
        const a=strip.vert(top.x-ax*.35,top.y,top.z-az*.35,shade,u0+.16,0),b=strip.vert(top.x+ax*.35,top.y,top.z+az*.35,shade,u0+.34,0);
        const c=strip.vert(top.x+ax,top.y-len,top.z+az,lit,u0+.5,1),d=strip.vert(top.x-ax,top.y-len,top.z-az,lit,u0,1);
        strip.tri(a,d,b);strip.tri(b,d,c);
      }
    }
    if(curtains){const m=new T.Mesh(strip.geometry(),M.curtain);m.name="prop_banyan_root_curtains";group.add(m);}
    group.add(contact(S*1.15,S*1.15,.5,true));
    return finish(group);

    // ---------------------------------------------------------------- distant model
    // The same crown clumps as lumpy shells and the same trunk proportions as a fluted tube,
    // coloured with the close model's mean leaf and bark colours.
    function farBanyan(){
      const bark=builder();
      const fork=crownBase*.8,base=.62*girth;
      tube(bark,[0,.5,1.4,fork].map(y=>at(0,y,0)),(k,a)=>base*(1+.9*Math.exp(-k*6))*(1+.18*Math.cos(a*3+turn))*(1-.3*k),7,p=>barkCol(p),{uRepeat:2});
      for(let k=0;k<4;k++){
        const a=turn+k/4*TAU,end=at(Math.cos(a)*R*.45,crownBase+(crownTop-crownBase)*.25,Math.sin(a)*R*.45);
        tube(bark,bezier(at(0,fork-.4,0),at(Math.cos(a)*R*.15,fork+.8,Math.sin(a)*R*.15),end,2),t=>base*.5*(1-t*.6),4,p=>barkCol(p),{uRepeat:1});
      }
      const pillarsFar=Math.round(roots*1.5);
      for(let k=0;k<pillarsFar;k++){
        const a=turn+k*2.1,d=R*.35;
        tube(bark,[at(Math.cos(a)*d,crownBase,Math.sin(a)*d),at(Math.cos(a)*d,0,Math.sin(a)*d)],()=>.12,4,p=>barkCol(p,.9),{uRepeat:1});
      }
      const barkMesh=new T.Mesh(bark.geometry(),M.bark);barkMesh.name="prop_banyan_wood";group.add(barkMesh);
      // One lumpy hull round all the clumps: for each direction from the crown's centre, the
      // furthest clump surface, so the outline follows the close model's clumps.
      const sphere=new T.IcosahedronGeometry(1,3),sp=sphere.attributes.position,keys=new Map(),dirs=[],index=[];
      for(let i=0;i<sp.count;i++){
        const k=`${sp.getX(i).toFixed(4)},${sp.getY(i).toFixed(4)},${sp.getZ(i).toFixed(4)}`;
        if(!keys.has(k)){keys.set(k,dirs.length);dirs.push(new T.Vector3().fromBufferAttribute(sp,i).normalize());}
        index.push(keys.get(k));
      }
      const c0=crownCentre,e=new T.Vector3(),q=new T.Vector3();
      const reach=dirs.map(d=>{
        let best=0;
        for(const cl of clumps){
          // Ray from c0 along d against the clump ellipsoid (r, ry, r): largest root.
          e.subVectors(c0,cl.c);
          const ax=d.x/cl.r,ay=d.y/cl.ry,az=d.z/cl.r,bx=e.x/cl.r,by=e.y/cl.ry,bz=e.z/cl.r;
          const A=ax*ax+ay*ay+az*az,B=2*(ax*bx+ay*by+az*bz),C=bx*bx+by*by+bz*bz-1,D=B*B-4*A*C;
          if(D>=0)best=Math.max(best,(-B+Math.sqrt(D))/(2*A));
        }
        return best||R*.3;
      });
      const pos=[],col=[];
      dirs.forEach((d,i)=>{
        const lump=1+.1*(noise3(d.x*2.6,d.y*2.6,d.z*2.6,seed)-.5)*2;
        q.copy(c0).addScaledVector(d,reach[i]*.97*lump);
        pos.push(q.x,q.y,q.z);
        const mott=.75+.5*noise3(q.x*.5,q.y*.5,q.z*.5,seed+3);
        const c=leafColour(q,d,{tint:[mott,mott,mott]},.15);
        col.push(c[0],c[1],c[2]);
      });
      const hull=new T.BufferGeometry();
      hull.setAttribute("position",new T.Float32BufferAttribute(pos,3));
      hull.setAttribute("color",new T.Float32BufferAttribute(col,3));
      hull.setIndex(index);hull.computeVertexNormals();
      const crown={geometry:()=>hull};
      const mesh=new T.Mesh(crown.geometry(),M.crown);mesh.name="prop_banyan_crown";group.add(mesh);
      return finish(group);
    }
    function finish(g){
      g.userData.prop={kind:"tree",species:"banyan",seed,height:H,spread:S,lean,density,aerialRoots:roots,
        season:o.season??"summer",form:form.name,trunk:far?undefined:trunks()[variantIndex].name};
      return g;
    }
  }

  const SPECIES={banyan};
  function tree(o={},detail){
    const species=o.species??"banyan",make=SPECIES[species];
    if(!make)throw new Error(`HK_PROPS.tree: unknown species "${species}". Known: ${Object.keys(SPECIES).join(", ")}`);
    return make(o,detail);
  }

  window.HK_PROPS.tree=tree;
  window.HK_PROPS.species=Object.keys(SPECIES);
  window.HK_PROPS.banyanForms=BANYAN_FORMS.map(f=>f.name);
  window.HK_PROPS.seasons=Object.keys(SEASONS);
})();
