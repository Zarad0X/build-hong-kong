// Shared street props: seeded, parametric generators for things many landmarks need.
//
//   HK_PROPS.tree({species:"banyan",height,spread,lean,density,aerialRoots,season,form,seed},detail)
//   HK_PROPS.bus(...) lives in src/shared/props/bus.js, loaded after this file.
//
// One quality, every individual different. The same parameters and seed always give the
// same model; another seed gives another individual of the same kind. A landmark passes what
// its evidence says (species, size, livery, route) and a seed, and leaves the rest to the
// generator. Detail comes from materials, painted textures and colour variation, not from
// small geometry. `detail` is the landmark's own detail argument: "map" is the light distant
// model, anything else is the close model. Local metres, base at the origin, y up.
// See docs/props.md.
window.HK_PROPS=(()=>{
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
  const once=(key,make)=>{if(!pool.has(key))pool.set(key,make());return pool.get(key);};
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
      b.tri(a,c,a+1);b.tri(a+1,c,c+1);
    }
  }
  const bezier=(a,c,d,steps)=>Array.from({length:steps+1},(_,i)=>{
    const t=i/steps,s=1-t;
    return new T.Vector3(s*s*a.x+2*s*t*c.x+t*t*d.x,s*s*a.y+2*s*t*c.y+t*t*d.y,s*s*a.z+2*s*t*c.z+t*t*d.z);
  });

  // ================================================================ Trees
  // Chinese banyan (Ficus microcarpa), the commonest old tree on Hong Kong streets, slopes and
  // temple yards: a short fluted grey trunk on spreading surface roots, a crown wider than it is
  // tall made of dense dark clumps, and aerial roots hanging in curtains, some grown into pillars.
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

  // Four leaf sprays in a 2x2 atlas: twigs with small glossy leaves, dense in the middle and
  // ragged at the edge, so alpha-tested cards give the crown a broken leafy outline.
  function sprayAtlas(){
    return painted("banyan-sprays",512,512,(c,W,H)=>{
      const r=rng("banyan-sprays");
      c.clearRect(0,0,W,H);
      const greens=[[46,70,36],[58,84,42],[40,60,32],[70,94,48],[52,78,38],[84,104,54]];
      for(let cell=0;cell<4;cell++){
        const ox=(cell%2)*256,oy=Math.floor(cell/2)*256,cx=ox+128,cy=oy+128;
        c.save();c.beginPath();c.rect(ox+2,oy+2,252,252);c.clip();
        // Twigs from below the centre out to the edge.
        const tips=[];
        c.strokeStyle="rgb(86,70,52)";c.lineCap="round";
        for(let k=0;k<7;k++){
          const a=-Math.PI/2+(r()-.5)*2.6,len=70+r()*45;
          const tx=cx+Math.cos(a)*len,ty=cy+30+Math.sin(a)*len;
          c.lineWidth=1.8;c.beginPath();c.moveTo(cx+(r()-.5)*20,cy+70);c.quadraticCurveTo(cx+(r()-.5)*40,cy+10,tx,ty);c.stroke();
          tips.push([tx,ty]);
        }
        for(let i=0;i<1500;i++){
          // Leaves cluster round the twigs; fewer toward the edge of the cell.
          const [tx,ty]=tips[Math.floor(r()*tips.length)],t2=r();
          let x=mix(cx,tx,t2)+(r()-.5)*64,y=mix(cy+30,ty,t2)+(r()-.5)*64;
          const d=Math.hypot(x-cx,y-cy)/118;
          if(d>1||r()<d*d*.8)continue;
          const a=r()*TAU,len=7+r()*5,wid=3.4+r()*2,g=greens[Math.floor(r()*greens.length)];
          const k=.8+r()*.35+(cy-y)/400;
          c.save();c.translate(x,y);c.rotate(a);
          c.fillStyle=`rgb(${g[0]*k|0},${g[1]*k|0},${g[2]*k|0})`;
          c.beginPath();c.ellipse(0,0,len/2,wid/2,0,0,TAU);c.fill();
          c.fillStyle="rgba(215,232,180,.22)";
          c.beginPath();c.ellipse(-len*.1,-wid*.16,len*.3,wid*.15,0,0,TAU);c.fill();
          c.strokeStyle="rgba(30,45,25,.5)";c.lineWidth=.7;c.beginPath();c.moveTo(-len/2,0);c.lineTo(len/2,0);c.stroke();
          c.restore();
        }
        c.restore();
      }
    },{repeat:false});
  }
  // Foliage cards keep the normals they were given on both faces, so a crown of crossing
  // cards shades as one rounded volume instead of flickering card by card.
  // A card seen edge-on fades out (its real plane is in the `card` attribute), so no card
  // shows as a streak.
  function foliage(material){
    material.customProgramCacheKey=()=>"hk-prop-foliage-v2";
    material.onBeforeCompile=s=>{
      s.vertexShader="attribute vec3 card;varying float hkFacing;\n"+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        vec3 hkCard=normalize(normalMatrix*card);
        hkFacing=abs(dot(hkCard,normalize(-mvPosition.xyz)));`);
      s.fragmentShader="varying float hkFacing;\n"+s.fragmentShader
        .replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection = 1.0;")
        .replace("#include <alphatest_fragment>","diffuseColor.a*=smoothstep(.12,.42,hkFacing);\n#include <alphatest_fragment>");
    };
    return material;
  }
  function barkTexture(){
    return painted("banyan-bark",256,512,(c,W,H)=>{
      const r=rng("banyan-bark");
      c.fillStyle="#8d8579";c.fillRect(0,0,W,H);
      for(let i=0;i<900;i++){
        const k=r(),x=r()*W,y=r()*H;
        c.fillStyle=k<.5?`rgba(60,54,46,${.05+r()*.12})`:`rgba(190,184,168,${.05+r()*.12})`;
        c.beginPath();c.ellipse(x,y,6+r()*26,10+r()*60,0,0,TAU);c.fill();
      }
      // Smooth bark folds run along the stem; lenticels are short pale dashes across it.
      for(let i=0;i<70;i++){
        const x=r()*W;c.strokeStyle=`rgba(55,48,40,${.18+r()*.25})`;c.lineWidth=1+r()*2.5;
        c.beginPath();c.moveTo(x,0);
        for(let y=0;y<=H;y+=32)c.lineTo(x+Math.sin(y*.02+i)*6+(r()-.5)*4,y);
        c.stroke();
      }
      for(let i=0;i<260;i++){c.fillStyle=`rgba(215,208,190,${.25+r()*.3})`;c.fillRect(r()*W,r()*H,3+r()*7,1.2);}
      for(let i=0;i<18;i++){
        c.fillStyle=`rgba(${150+r()*30|0},${156+r()*24|0},${130+r()*24|0},${.07+r()*.08})`;
        c.beginPath();c.ellipse(r()*W,r()*H,6+r()*20,4+r()*16,r()*3,0,TAU);c.fill();
      }
    });
  }
  function rootTexture(){
    return painted("banyan-root-curtain",256,512,(c,W,H)=>{
      const r=rng("banyan-root-curtain");
      c.clearRect(0,0,W,H);
      for(let i=0;i<46;i++){
        const x0=r()*W,end=H*(.25+r()*.75),w=.8+r()*2.4,sway=(r()-.5)*14;
        const g=c.createLinearGradient(0,0,0,end);
        g.addColorStop(0,"rgba(96,82,66,1)");g.addColorStop(.85,"rgba(124,104,84,1)");g.addColorStop(1,"rgba(150,96,70,1)");
        c.strokeStyle=g;c.lineWidth=w;c.beginPath();c.moveTo(x0,0);
        for(let y=0;y<=end;y+=16)c.lineTo(x0+Math.sin(y*.012+i)*sway*(y/end),y);
        c.stroke();
      }
    },{repeat:false});
  }
  function treeMaterials(far){
    return once("banyan-materials-"+(far?"far":"close"),()=>far?{
      bark:new T.MeshStandardMaterial({color:"#7d766c",roughness:.9,vertexColors:true}),
      crown:new T.MeshStandardMaterial({color:"#3c5f2f",roughness:.9,vertexColors:true}),
    }:{
      bark:new T.MeshStandardMaterial({map:barkTexture(),roughness:.86,vertexColors:true}),
      leaves:foliage(new T.MeshStandardMaterial({map:sprayAtlas(),alphaTest:.5,side:T.DoubleSide,roughness:.8,vertexColors:true})),
      leafDepth:new T.MeshDepthMaterial({map:sprayAtlas(),alphaTest:.5,depthPacking:T.RGBADepthPacking,side:T.DoubleSide}),
      curtain:new T.MeshStandardMaterial({map:rootTexture(),alphaTest:.5,side:T.DoubleSide,roughness:.9,vertexColors:true}),
    });
  }

  function banyan(o,detail){
    const far=detail==="map",seed=o.seed??0,r=rng("banyan/"+seed);
    // Every default is drawn, used or not, so an explicit value never shifts the others.
    const draw={h:r(),s:r(),lean:r(),dir:r(),form:r(),roots:r()};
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

    // Crown clumps on a sunflower spiral, shaped by the form.
    const off=new T.Vector3(Math.cos(dir+1.3)*form.offset*R,0,Math.sin(dir+1.3)*form.offset*R);
    const count=far?6:Math.round((20+12*density)*clamp(S/16,.8,1.35));
    const clumps=[];
    for(let i=0;i<count;i++){
      const t=Math.sqrt((i+.5)/count),a=i*2.39996+r()*.5;
      const radial=t*form.ring*R*(.92+r()*.16);
      let lift=form.top*Math.sqrt(Math.max(0,1-t*t))*.72+.2+(r()-.5)*.12;
      if(form.tiers===2)lift=i%3===0?lift*.55:lift*.95+.08;
      const y=crownBase+(crownTop-crownBase)*clamp(lift,.12,.98)*.82;
      const size=R*(.22+r()*.14)*(1-.2*t)*(far?1.6:1)*(.9+.2*density);
      clumps.push({c:at(off.x+Math.cos(a)*radial,y,off.z+Math.sin(a)*radial),r:size,
        ry:size*(.55+r()*.18),seed:Math.floor(r()*1e6),tint:[.92+r()*.16,.94+r()*.12,.9+r()*.14]});
    }

    // Skeleton: a fluted trunk to the fork, then main limbs out to groups of clumps.
    const trunkR=(.3+.042*H)*(.85+r()*.3),fork=crownBase*(.5+r()*.12);
    const lobes=Array.from({length:5+Math.floor(r()*3)},()=>({a:r()*TAU,w:.5+r()*.8}));
    // Buttress lobes: each a narrow ridge that spreads over the ground at the foot.
    const flute=a=>{let s=0;for(const l of lobes)s=Math.max(s,l.w*Math.pow(Math.max(0,Math.cos(a-l.a)),4));return s;};
    const barkCol=(p)=>{
      const ground=clamp(1-p.y/1.4);
      return [.92-.25*ground+.04*(noise3(p.x,p.y,p.z,7)-.5),.9-.27*ground,.86-.3*ground];
    };
    const bark=builder();
    const top=fork+.3,trunkYs=far?[0,.4,1.2,top]:[-.05,.06,.18,.34,.56,.9,1.4,top*.6,top*.8,top].filter((y,i,a)=>i===a.length-1||y<top-.2);
    const trunkPts=trunkYs.map(y=>at(0,Math.min(y,top),0));
    tube(bark,trunkPts,(k,a)=>{
      const y=Math.max(0,trunkYs[Math.round(k*(trunkYs.length-1))]),f=flute(a)*(far?.5:1);
      return trunkR*(1+.5*Math.exp(-y/.8))*(.88+(1.05*Math.exp(-y/.5)+.18)*f)*(1-.35*Math.pow(y/top,3));
    },far?7:26,barkCol,{uRepeat:Math.max(2,Math.round(trunkR*TAU/1.1)),vScale:2.4});

    const limbs=far?4:4+Math.floor(r()*3),limbEnds=[];
    for(let k=0;k<limbs;k++){
      const a=k/limbs*TAU+r()*.6,members=clumps.filter(cl=>{
        const d=Math.atan2(cl.c.z-off.z,cl.c.x-off.x);let delta=Math.abs(((d-a)%TAU+TAU)%TAU);delta=Math.min(delta,TAU-delta);
        return delta<=Math.PI/limbs+.05;
      });
      const reach=members.length?members.reduce((v,cl)=>v.add(cl.c),new T.Vector3()).multiplyScalar(1/members.length):at(Math.cos(a)*R*.5,crownBase,Math.sin(a)*R*.5);
      const start=at(Math.cos(a)*trunkR*.1,Math.max(fork*.5,fork-2),Math.sin(a)*trunkR*.1);
      const end=new T.Vector3(reach.x,Math.min(reach.y-1,crownBase+(crownTop-crownBase)*.35),reach.z);
      const ctrl=new T.Vector3(mix(start.x,end.x,.35),mix(start.y,end.y,.85)+.4,mix(start.z,end.z,.35));
      const pts=bezier(start,ctrl,end,far?2:6),r0=trunkR*(.55+r()*.15);
      tube(bark,pts,(t,an)=>r0*(1-t*.78)*Math.min(1,.75+t*2.5)*(1+.12*Math.cos(an*3)),far?4:8,barkCol,{uRepeat:2,vScale:2.4});
      limbEnds.push({pts,members});
      if(!far)for(const cl of members){
        const twig=[end.clone(),new T.Vector3(mix(end.x,cl.c.x,.5),mix(end.y,cl.c.y,.5)+.3,mix(end.z,cl.c.z,.5)),cl.c.clone().add(new T.Vector3(0,-cl.ry*.3,0))];
        tube(bark,twig,t=>r0*.22*(1-t*.7),4,barkCol,{uRepeat:1,vScale:2});
      }
    }

    // Pillar roots: aerial roots that reached the ground and thickened.
    const pillars=Math.round(roots*(far?1.5:2+r()*4));
    for(let k=0;k<pillars;k++){
      const limb=limbEnds[k%limbEnds.length],top=limb.pts[Math.floor((.45+r()*.45)*(limb.pts.length-1))];
      const rp=.05+r()*.13,foot=new T.Vector3(top.x+(r()-.5)*.6,0,top.z+(r()-.5)*.6);
      const steps=far?2:6,pts=Array.from({length:steps},(_,i)=>{
        const t=i/(steps-1),w=far?0:Math.sin(t*3+k)*.12;
        return new T.Vector3(mix(top.x,foot.x,t)+w,mix(top.y,-.06,t),mix(top.z,foot.z,t)-w);
      });
      tube(bark,pts,t=>rp*(.6+.5*t+.9*Math.max(0,t-.8)**2/.04*.5),far?4:7,barkCol,{uRepeat:1,vScale:2});
    }
    const barkMesh=new T.Mesh(bark.geometry(),M.bark);barkMesh.name="prop_banyan_wood";
    group.add(barkMesh);

    // Crown: each clump a lumpy shell. Normals follow the sphere, so a few faces still shade
    // softly. Colour: light on top, dark underneath and inside, each clump a little different.
    const flush=season.flush;
    const crownColour=(p,n,cl,base)=>{
      const top=clamp((p.y-crownBase)/(crownTop-crownBase));
      const edge=clamp(Math.hypot(p.x-off.x-lx*p.y,p.z-off.z-lz*p.y)/R,0,1.2);
      let k=(.52+.62*top)*(n.y<0?1+n.y*.5:1+.12*n.y)*(.78+.3*edge)*base;
      const col=[k*cl.tint[0]*season.tint[0],k*cl.tint[1]*season.tint[1],k*cl.tint[2]*season.tint[2]];
      if(flush&&n.y>.2){const f=flush*n.y*top;col[0]=mix(col[0],1.25,f*.5);col[1]=mix(col[1],1.3,f*.45);col[2]=mix(col[2],.6,f*.5);}
      return col;
    };
    function shell(b,cl,detailLevel,scale,lumps,base,planar){
      const sphere=new T.IcosahedronGeometry(1,detailLevel),pos=sphere.attributes.position;
      const out=[];
      for(let i=0;i<pos.count;i++){
        const n=new T.Vector3().fromBufferAttribute(pos,i).normalize();
        const bump=1+lumps*(noise3(n.x*1.9+cl.seed%97,n.y*1.9,n.z*1.9,cl.seed)-.5)*2;
        const flat=n.y<-.25?.72:1;
        out.push({p:new T.Vector3(cl.c.x+n.x*cl.r*scale*bump,cl.c.y+n.y*cl.ry*scale*bump*flat,cl.c.z+n.z*cl.r*scale*bump),n});
      }
      for(let i=0;i<out.length;i+=3){
        const tri=[out[i],out[i+1],out[i+2]];
        let uvOf=()=>[0,0];
        if(planar){
          const fn=new T.Vector3().subVectors(tri[1].p,tri[0].p).cross(new T.Vector3().subVectors(tri[2].p,tri[0].p));
          const ax=Math.abs(fn.x),ay=Math.abs(fn.y),az=Math.abs(fn.z);
          uvOf=p=>ax>=ay&&ax>=az?[p.z/1.6,p.y/1.6]:ay>=az?[p.x/1.6,p.z/1.6]:[p.x/1.6,p.y/1.6];
        }
        const ids=tri.map(v=>b.vert(v.p.x,v.p.y,v.p.z,crownColour(v.p,v.n,cl,base),...uvOf(v.p),[v.n.x,v.n.y,v.n.z]));
        b.tri(ids[0],ids[1],ids[2]);
      }
    }
    if(far){
      const crown=builder();
      for(const cl of clumps)shell(crown,cl,1,1,.24,1,false);
      const mesh=new T.Mesh(crown.geometry(),M.crown);mesh.name="prop_banyan_crown";group.add(mesh);
    }else{
      // Each clump is a cloud of crossing spray cards. Card normals point out of the
      // clump and the crown together, so light falls on the crown as a whole.
      const leaves=builder(),crownCentre=new T.Vector3(off.x+lx*(crownBase+crownTop)/2,(crownBase+crownTop)/2,off.z+lz*(crownBase+crownTop)/2);
      const dir=new T.Vector3(),u=new T.Vector3(),w=new T.Vector3(),nrm=new T.Vector3(),p=new T.Vector3();
      for(const cl of clumps){
        const cards=Math.round(clamp(cl.r*cl.r*4.2*(.7+.5*density),12,40));
        for(let k=0;k<cards;k++){
          dir.set(r()*2-1,r()*1.8-.85,r()*2-1).normalize();
          const s=Math.sqrt(r())*.95,size=cl.r*(.8+.4*r());
          const centre=new T.Vector3(cl.c.x+dir.x*cl.r*s,cl.c.y+dir.y*cl.ry*s,cl.c.z+dir.z*cl.r*s);
          nrm.set(r()*2-1,r()*2-1,r()*2-1).normalize().lerp(dir,.65).normalize();
          u.set(0,1,0).cross(nrm);if(u.lengthSq()<1e-4)u.set(1,0,0);u.normalize().applyAxisAngle(nrm,r()*TAU);
          w.crossVectors(nrm,u);
          const cell=Math.floor(r()*4),u0=(cell%2)*.5,v0=Math.floor(cell/2)*.5,ids=[];
          for(const [a,b2,uu,vv] of [[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]]){
            p.copy(centre).addScaledVector(u,a*size/2).addScaledVector(w,b2*size/2);
            const out=new T.Vector3().subVectors(p,cl.c).normalize().multiplyScalar(.6)
              .add(new T.Vector3().subVectors(p,crownCentre).normalize().multiplyScalar(.4)).normalize();
            ids.push(leaves.vert(p.x,p.y,p.z,crownColour(p,out,cl,1),u0+uu*.5,1-(v0+(1-vv)*.5),[out.x,out.y,out.z]));
            leaves.attr("card",[nrm.x,nrm.y,nrm.z]);
          }
          leaves.tri(ids[0],ids[1],ids[2]);leaves.tri(ids[0],ids[2],ids[3]);
        }
      }
      const leafMesh=new T.Mesh(leaves.geometry(),M.leaves);leafMesh.name="prop_banyan_crown";
      leafMesh.customDepthMaterial=M.leafDepth;
      group.add(leafMesh);

      // Root curtains: crossed strips under the limbs and clumps, longest near the trunk.
      const curtains=Math.round(roots*26*clamp(S/15,.7,1.5)),strip=builder();
      for(let k=0;k<curtains;k++){
        const cl=clumps[Math.floor(r()*clumps.length)];
        const top=new T.Vector3(cl.c.x+(r()-.5)*cl.r,cl.c.y-cl.ry*.55,cl.c.z+(r()-.5)*cl.r);
        const len=top.y*(.18+r()*.62),w=.5+r()*.8,u0=Math.floor(r()*2)*.5,turn=r()*Math.PI;
        for(const extra of [0,Math.PI/2]){
          const ax=Math.cos(turn+extra)*w/2,az=Math.sin(turn+extra)*w/2;
          const shade=[.62,.6,.58],lit=[1,.97,.92];
          const a=strip.vert(top.x-ax,top.y,top.z-az,shade,u0,1),b=strip.vert(top.x+ax,top.y,top.z+az,shade,u0+.5,1);
          const c=strip.vert(top.x+ax,top.y-len,top.z+az,lit,u0+.5,0),d=strip.vert(top.x-ax,top.y-len,top.z-az,lit,u0,0);
          strip.tri(a,d,b);strip.tri(b,d,c);
        }
      }
      if(curtains){const m=new T.Mesh(strip.geometry(),M.curtain);m.name="prop_banyan_root_curtains";group.add(m);}
      group.add(contact(S*1.15,S*1.15,.5,true));
    }
    group.userData.prop={kind:"tree",species:"banyan",seed,height:H,spread:S,lean,density,aerialRoots:roots,
      season:o.season??"summer",form:form.name};
    return group;
  }

  const SPECIES={banyan};
  function tree(o={},detail){
    const species=o.species??"banyan",make=SPECIES[species];
    if(!make)throw new Error(`HK_PROPS.tree: unknown species "${species}". Known: ${Object.keys(SPECIES).join(", ")}`);
    return make(o,detail);
  }

  function triangles(object){
    let n=0;
    object.traverse(o=>{
      if(!o.isMesh)return;
      const g=o.geometry;n+=(g.index?g.index.count:g.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);
    });
    return Math.round(n);
  }

  return {tree,triangles,rng,noise3,
    species:Object.keys(SPECIES),banyanForms:BANYAN_FORMS.map(f=>f.name),seasons:Object.keys(SEASONS)};
})();
