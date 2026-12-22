// Shared street props: seeded, parametric generators for things many landmarks need.
//
//   HK_PROPS.tree({species:"banyan",height,spread,lean,density,aerialRoots,season,form,seed},detail)
//   HK_PROPS.bus({model,livery,routeNumber,destination,dirt,lightsOn,seed},detail)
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

  // ================================================================ Buses
  // A Hong Kong double-deck bus: 2.55 m wide, about 4.4 m tall, entrance at the front and exit
  // mid-length on the kerb side (left, -Z; front is +X). Liveries are generic colour schemes,
  // never an operator's logo or name. Route displays are amber LED.
  const MODELS={
    "2-axle":{length:11.3,axles:[2.6,8.45],wheelbase:5.85},
    "3-axle":{length:12.8,axles:[2.65,8.75,10.1]},
  };
  const LIVERIES={
    "cream-red":{lower:"#b3342c",upper:"#efe6d0",band:"#b3342c",accent:"#e3b23c",roof:"#ece9e1",front:"#efe6d0"},
    "yellow":{lower:"#f0bd2b",upper:"#f4cb3a",band:"#1f5f93",accent:"#1f5f93",roof:"#f1ede2",front:"#f4cb3a"},
    "white-blue":{lower:"#1e4f8c",upper:"#f1f2f0",band:"#2d7bc9",accent:"#e8533d",roof:"#eef0ef",front:"#f1f2f0"},
    "white-green":{lower:"#1e744a",upper:"#f0f1ec",band:"#62ad48",accent:"#f0c43a",roof:"#eef0ec",front:"#f0f1ec"},
    "silver-red":{lower:"#c7cacb",upper:"#cfd2d3",band:"#c1272d",accent:"#3a3f44",roof:"#dfe1e1",front:"#cfd2d3"},
  };
  const ROUTES=["1","2","6","11","40","42C","101","104","113","170","307","690","N8"];
  const DESTINATIONS=[["中環","Central"],["尖沙咀","Tsim Sha Tsui"],["旺角","Mong Kok"],["銅鑼灣","Causeway Bay"],["九龍站","Kowloon Station"],["灣仔","Wan Chai"]];
  const BUS={width:2.55,height:4.4,floor:.32,wheel:.5,arch:.6};
  // Heights on the side, in metres above the road.
  const SIDE={skirt:.62,lowerWin:[1.2,2.22],between:[2.22,2.86],upperWin:[2.86,3.98]};
  const FONT="'PingFang TC','Noto Sans TC','Microsoft JhengHei',system-ui,sans-serif";

  function led(c,x,y,w,h,text,size,align="center"){
    c.fillStyle="#141414";c.fillRect(x,y,w,h);
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
    c.fillStyle="#ffad1f";c.font=`700 ${size}px ${FONT}`;c.textBaseline="middle";c.textAlign=align;
    c.fillText(text,align==="center"?x+w/2:align==="left"?x+h*.2:x+w-h*.2,y+h*.54,w*.94);
    c.fillStyle="rgba(20,20,20,.55)";
    for(let i=x;i<x+w;i+=3)c.fillRect(i,y,1,h);
    for(let j=y;j<y+h;j+=3)c.fillRect(x,j,w,1);
    c.restore();
  }
  // Tinted glass: sky reflected at the top, interior shapes behind, a few seat backs.
  function glass(c,x,y,w,h,r,{seats=true,people=0,glow=false}={}){
    const g=c.createLinearGradient(x,y,x,y+h);
    if(glow){g.addColorStop(0,"#f6e3b4");g.addColorStop(1,"#c9a56a");}
    else{g.addColorStop(0,"#5d7584");g.addColorStop(.35,"#2b3a44");g.addColorStop(1,"#151d22");}
    c.fillStyle=g;c.fillRect(x,y,w,h);
    if(seats){
      c.fillStyle=glow?"rgba(120,70,40,.55)":"rgba(10,14,18,.55)";
      for(let s=x+8;s<x+w-14;s+=34){c.beginPath();c.roundRect(s,y+h*.58,22,h*.42,6);c.fill();}
    }
    for(let i=0;i<people;i++){
      const px=x+12+r()*(w-24);
      c.fillStyle=glow?"rgba(70,45,30,.75)":"rgba(6,8,10,.7)";
      c.beginPath();c.ellipse(px,y+h*.5,9,12,0,0,TAU);c.fill();
      c.fillRect(px-14,y+h*.6,28,h*.4);
    }
    if(!glow){
      const top=c.createLinearGradient(x,y,x,y+h*.25);top.addColorStop(0,"rgba(225,238,245,.35)");top.addColorStop(1,"rgba(225,238,245,0)");
      c.fillStyle=top;c.fillRect(x,y,w,h*.25);
    }
  }

  // Window panes and doors of one side, in metres from the rear. Shared by the colour and glow
  // pictures so lit windows line up with their frames.
  function sideLayout(spec,kerb){
    const L=spec.length,panes=[],mid=L*.5+.15;
    const doorF=[L-1.75,L-.55],doorM=[mid-.6,mid+.6];
    const upper=Math.round((L-1.2)/1.42),step=(L-1.1)/upper;
    for(let i=0;i<upper;i++){const x1=L-.45-i*step;panes.push({x0:x1-step,x1,y0:SIDE.upperWin[0],y1:SIDE.upperWin[1]});}
    const runs=kerb?[[.5,doorM[0]-.1],[doorM[1]+.1,doorF[0]-.1]]:[[.5,L-.4]];
    for(const [a,b] of runs){
      const n=Math.max(1,Math.round((b-a)/1.55));
      for(let i=0;i<n;i++)panes.push({x0:a+i*(b-a)/n,x1:a+(i+1)*(b-a)/n,y0:SIDE.lowerWin[0],y1:SIDE.lowerWin[1]});
    }
    return {panes,doors:kerb?[doorF,doorM]:[]};
  }
  function busSide(model,liveryKey,side,variant,route,dest,lit){
    const spec=MODELS[model],L=spec.length,v=LIVERIES[liveryKey];
    return painted(`bus-side/${model}/${liveryKey}/${side}/${variant}/${route}/${dest.join("|")}/${lit?1:0}`,1536,512,(c,W,H)=>{
      const r=rng(`bus-side/${variant}`),px=W/L,py=H/BUS.height;
      // frontLeft: on the kerb side the front is on the left of the picture.
      const kerb=side==="kerb",X=x=>kerb?(L-x)*px:x*px,Y=y=>H-y*py;
      const span=(x0,x1)=>[Math.min(X(x0),X(x1)),Math.abs(X(x1)-X(x0))];
      c.fillStyle=v.upper;c.fillRect(0,0,W,H);
      c.fillStyle=v.lower;c.fillRect(0,Y(SIDE.lowerWin[0]),W,Y(SIDE.skirt)-Y(SIDE.lowerWin[0]));
      // A generic sweep rising toward the rear between the decks.
      c.fillStyle=v.band;c.beginPath();
      c.moveTo(X(L),Y(SIDE.between[0]+.05));c.lineTo(X(L*.55),Y(SIDE.between[0]+.05));
      c.lineTo(X(L*.18),Y(SIDE.between[1]-.05));c.lineTo(X(0),Y(SIDE.between[1]-.05));
      c.lineTo(X(0),Y(SIDE.between[1]-.22));c.lineTo(X(L*.2),Y(SIDE.between[1]-.22));c.lineTo(X(L*.58),Y(SIDE.between[0]+.2));c.lineTo(X(L),Y(SIDE.between[0]+.2));c.fill();
      c.fillStyle=v.accent;c.fillRect(0,Y(SIDE.lowerWin[0]-.02),W,3);
      c.fillStyle="#2e3133";c.fillRect(0,Y(SIDE.skirt),W,H-Y(SIDE.skirt));
      // Windows: upper deck from just behind the front to the rear; lower deck between the doors.
      const panes=[];
      const pane=(x0,x1,y0,y1,people)=>{const [x,w]=span(x0,x1);panes.push([x+2,Y(y1),w-4,Y(y0)-Y(y1)]);glass(c,x+2,Y(y1),w-4,Y(y0)-Y(y1),r,{people,glow:lit});};
      const layout=sideLayout(spec,kerb);
      for(const q of layout.panes)pane(q.x0,q.x1,q.y0,q.y1,r()<.33?1:0);
      c.fillStyle="#101417";
      for(const q of layout.panes)for(const x of [q.x0,q.x1])c.fillRect(X(x)-3,Y(q.y1),6,Y(q.y0)-Y(q.y1));
      for(const [a,b] of layout.doors){
        const [x,w]=span(a,b);
        c.fillStyle="#1b1f22";c.fillRect(x,Y(SIDE.lowerWin[1]+.05),w,Y(.36)-Y(SIDE.lowerWin[1]+.05));
        for(const k of [0,.5]){glass(c,x+w*k+5,Y(SIDE.lowerWin[1]),w*.5-10,Y(.5)-Y(SIDE.lowerWin[1]),r,{seats:false,glow:lit});}
        c.fillStyle="#c8cbcc";c.fillRect(x+w*.5-2,Y(SIDE.lowerWin[1]),4,Y(.5)-Y(SIDE.lowerWin[1]));
      }
      if(kerb){const [x,w]=span(L-2.1,L-.4);led(c,x,Y(SIDE.between[1]-.06),w,Y(SIDE.between[0]+.06)-Y(SIDE.between[1]-.06),`${route}  ${dest[0]}`,44,"left");}
      // One reflection across all the glass of a side: sky above, a street of blocks below,
      // and a few broad slanted highlights, so the panes read as one sheet of glass.
      if(!lit){
        c.save();c.beginPath();for(const q of panes)c.rect(...q);c.clip();
        for(const [a,b] of [SIDE.lowerWin,SIDE.upperWin]){
          let x=-40;
          while(x<W){
            const w2=30+r()*120,h2=(Y(a)-Y(b))*(.25+r()*.45);
            c.fillStyle=`rgba(${120+r()*60|0},${135+r()*50|0},${150+r()*40|0},${.08+r()*.1})`;
            c.fillRect(x,Y(a)-h2,w2,h2);x+=w2+r()*20;
          }
        }
        for(let k=0;k<5;k++){
          const x=r()*W,w2=40+r()*120;
          c.fillStyle=`rgba(220,235,245,${.06+r()*.1})`;
          c.beginPath();c.moveTo(x,0);c.lineTo(x+w2,0);c.lineTo(x+w2-160,H);c.lineTo(x-160,H);c.fill();
        }
        c.restore();
      }
      // Panel seams, a fuel flap, small marks.
      c.strokeStyle="rgba(0,0,0,.16)";c.lineWidth=1.5;
      for(let x=1.3;x<L-.5;x+=1.6+r()*.5){c.beginPath();c.moveTo(X(x),Y(SIDE.lowerWin[0]-.04));c.lineTo(X(x),Y(SIDE.skirt));c.stroke();}
      c.beginPath();c.moveTo(0,Y(SIDE.between[0]));c.lineTo(W,Y(SIDE.between[0]));c.moveTo(0,Y(SIDE.between[1]));c.lineTo(W,Y(SIDE.between[1]));c.stroke();
      if(!kerb){c.strokeRect(X(spec.axles[0]+1.2),Y(.95),26,20);}
      c.fillStyle="rgba(0,0,0,.25)";c.fillRect(0,Y(BUS.height-.05),W,4);
    });
  }
  function busEnd(model,liveryKey,end,route,dest,lit,plate){
    const v=LIVERIES[liveryKey];
    return painted(`bus-end/${liveryKey}/${end}/${route}/${dest.join("|")}/${lit?1:0}/${plate}`,512,896,(c,W,H)=>{
      const r=rng("bus-end/"+plate),py=H/BUS.height,Y=y=>H-y*py,px=W/BUS.width,X=x=>(x+BUS.width/2)*px;
      c.fillStyle=v.front;c.fillRect(0,0,W,H);
      c.fillStyle=v.lower;c.fillRect(0,Y(SIDE.lowerWin[0]),W,Y(SIDE.skirt)-Y(SIDE.lowerWin[0]));
      c.fillStyle="#2b2e30";c.fillRect(0,Y(.66),W,H-Y(.66));
      if(end==="front"){
        glass(c,X(-1.13),Y(2.3),X(1.13)-X(-1.13),Y(.98)-Y(2.3),r,{seats:false,glow:lit});
        c.fillStyle="rgba(12,16,18,.85)";c.fillRect(X(-1.13),Y(1.16),X(1.13)-X(-1.13),Y(.98)-Y(1.16));
        c.strokeStyle="#111";c.lineWidth=3;c.beginPath();c.moveTo(X(-.9),Y(1.02));c.lineTo(X(-.15),Y(1.6));c.moveTo(X(.25),Y(1.02));c.lineTo(X(1),Y(1.55));c.stroke();
        led(c,X(-1.13),Y(2.82),X(-.38)-X(-1.13),Y(2.36)-Y(2.82),route,64);
        led(c,X(-.34),Y(2.82),X(1.13)-X(-.34),Y(2.36)-Y(2.82),`${dest[0]} ${dest[1]}`,38);
        glass(c,X(-1.15),Y(3.98),X(1.15)-X(-1.15),Y(2.9)-Y(3.98),r,{seats:true,people:Math.floor(r()*3),glow:lit});
        c.fillStyle="rgba(150,156,160,.35)";c.fillRect(X(-1.15),Y(3.32),X(1.15)-X(-1.15),3);
        for(const s of [-1,1]){
          const x=s<0?X(-1.12):X(.66);
          c.fillStyle="#1b1e20";c.fillRect(x,Y(.92),X(.46)-X(0),Y(.68)-Y(.92));
          c.fillStyle=lit?"#fff7dc":"#d9dcd8";c.beginPath();c.ellipse(x+40,Y(.8),24,13,0,0,TAU);c.fill();
          c.fillStyle=lit?"#ffe9a8":"#aeb4b4";c.beginPath();c.ellipse(x+90,Y(.8),16,11,0,0,TAU);c.fill();
          c.fillStyle="#e39a2a";c.fillRect(x+(s<0?2:112),Y(.88),14,18);
        }
        c.fillStyle="#f3f3ef";c.fillRect(X(-.36),Y(.56),X(.36)-X(-.36),Y(.4)-Y(.56));
      }else{
        glass(c,X(-.95),Y(3.85),X(.95)-X(-.95),Y(3.2)-Y(3.85),r,{seats:false,glow:lit});
        led(c,X(-.45),Y(3.08),X(.45)-X(-.45),Y(2.74)-Y(3.08),route,58);
        // An original placeholder panel where real buses carry rotating advertising.
        c.fillStyle="#d9d6cc";c.fillRect(X(-1.1),Y(2.5),X(1.1)-X(-1.1),Y(1.6)-Y(2.5));
        c.fillStyle="#7d8e96";c.fillRect(X(-1.1),Y(2.5),X(-.2)-X(-1.1),Y(1.6)-Y(2.5));
        c.fillStyle="rgba(40,50,56,.55)";for(let i=0;i<3;i++)c.fillRect(X(-.05),Y(2.3-i*.22),X(.9)-X(-.05)-i*30,12);
        c.strokeStyle="rgba(0,0,0,.35)";c.lineWidth=3;c.strokeRect(X(-1.1),Y(2.5),X(1.1)-X(-1.1),Y(1.6)-Y(2.5));
        c.fillStyle="#1b1e20";for(let y=.72;y<1.42;y+=.08)c.fillRect(X(-.9),Y(y),X(.9)-X(-.9),6);
        for(const s of [-1,1]){c.fillStyle=lit?"#ff3b2a":"#9e2420";c.fillRect(s<0?X(-1.24):X(1.04),Y(1.55),X(.2)-X(0),Y(.7)-Y(1.55));}
        c.fillStyle="#f2cf3a";c.fillRect(X(-.36),Y(.56),X(.36)-X(-.36),Y(.4)-Y(.56));
      }
      c.fillStyle="#1a1a1a";c.font=`700 30px ${FONT}`;c.textAlign="center";c.textBaseline="middle";c.fillText(plate,X(0),Y(.48));
    },{repeat:false});
  }
  // The emissive layer: LED displays always; lamps and interior only with lights on.
  function busGlow(kind,key,size,paint){
    return painted(`bus-glow/${kind}/${key}`,...size,(c,W,H)=>{c.fillStyle="#000";c.fillRect(0,0,W,H);paint(c,W,H);},{repeat:false});
  }
  function busTyre(){
    return painted("bus-wheel",128,128,(c)=>{
      c.fillStyle="#18191a";c.fillRect(0,0,128,128);
      c.strokeStyle="#242526";c.lineWidth=3;c.beginPath();c.arc(64,64,54,0,TAU);c.stroke();
      const g=c.createRadialGradient(58,58,4,64,64,40);g.addColorStop(0,"#b9bec1");g.addColorStop(.55,"#7f868a");g.addColorStop(1,"#3f4447");
      c.fillStyle=g;c.beginPath();c.arc(64,64,39,0,TAU);c.fill();
      c.fillStyle="#2c3033";c.beginPath();c.arc(64,64,15,0,TAU);c.fill();
      c.fillStyle="#1d2022";for(let i=0;i<8;i++){const a=i/8*TAU+.2;c.beginPath();c.ellipse(64+Math.cos(a)*28,64+Math.sin(a)*28,5,3.2,a,0,TAU);c.fill();}
      c.fillStyle="#a3a9ac";for(let i=0;i<10;i++){const a=i/10*TAU;c.beginPath();c.arc(64+Math.cos(a)*20,64+Math.sin(a)*20,2.4,0,TAU);c.fill();}
    },{repeat:false});
  }
  // Road grime from below and around the wheels, and rain streaks under the windows. Works in
  // the bus's own metres, so every panel matches; `dirt` and the seed are per bus.
  function grime(material,dirt,seed,arches){
    const slots=[...arches,-99,-99,-99].slice(0,3);
    material.customProgramCacheKey=()=>"hk-prop-grime-v1";
    material.userData.grime={dirt,seed,arches:slots};
    material.onBeforeCompile=s=>{
      s.uniforms.pgDirt={value:dirt};s.uniforms.pgSeed={value:seed%97};s.uniforms.pgArch={value:slots};
      s.vertexShader="varying vec3 pgPos;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\npgPos=position;");
      s.fragmentShader="varying vec3 pgPos;uniform float pgDirt,pgSeed;uniform float pgArch[3];float pgG;\n"+s.fragmentShader
        .replace("#include <map_fragment>",`#include <map_fragment>
          float pgLow=1.-smoothstep(.25,1.35,pgPos.y);
          float pgArc=0.;
          for(int i=0;i<3;i++)pgArc=max(pgArc,1.-smoothstep(.55,1.25,length(vec2(pgPos.x-pgArch[i],(pgPos.y-.5)*1.25))));
          float pgN=fract(sin(dot(floor(pgPos.xy*vec2(11.,29.))+pgSeed,vec2(12.9898,78.233)))*43758.5453);
          float pgCol=fract(sin(floor(pgPos.x*5.+pgSeed)*91.7)*4375.85);
          float pgStreak=step(.55,pgCol)*smoothstep(${SIDE.lowerWin[0].toFixed(2)},${(SIDE.lowerWin[0]-.55).toFixed(2)},pgPos.y)*smoothstep(.55,.95,pgPos.y)*.45;
          pgG=pgDirt*clamp(pgLow*.6+pgArc*.75+pgStreak,0.,1.)*(.8+.2*pgN);
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.46,.42,.36),pgG);`)
        .replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.9,pgG);");
    };
    return material;
  }

  // Side profile: rear at x=0, front at x=L, with wheel arches cut from the bottom edge.
  function busProfile(spec,inset){
    const L=spec.length,s=new T.Shape(),yb=BUS.floor+inset,top=BUS.height-inset,x0=inset,x1=L-inset;
    const ra=BUS.arch+inset,yc=BUS.wheel,rf=.42,rr=.34,rb=.14;
    s.moveTo(x0,yb+rb);s.quadraticCurveTo(x0,yb,x0+rb,yb);
    for(const ax of spec.axles){
      s.lineTo(ax-ra,yb);s.lineTo(ax-ra,yc);s.absarc(ax,yc,ra,Math.PI,0,true);s.lineTo(ax+ra,yb);
    }
    s.lineTo(x1-rb,yb);s.quadraticCurveTo(x1,yb,x1,yb+rb);
    s.lineTo(x1,top-rf);s.quadraticCurveTo(x1,top,x1-rf,top);
    s.lineTo(x0+rr,top);s.quadraticCurveTo(x0,top,x0,top-rr);
    s.lineTo(x0,yb+rb);
    return s;
  }

  function bus(o={},detail){
    const far=detail==="map",seed=o.seed??0,r=rng("bus/"+seed);
    const draw={model:r(),livery:r(),route:r(),dest:r(),dirt:r(),variant:r(),plate:r(),shade:r()};
    const model=o.model??(draw.model<.55?"3-axle":"2-axle");
    const spec=MODELS[model];
    if(!spec)throw new Error(`HK_PROPS.bus: unknown model "${model}". Known: ${Object.keys(MODELS).join(", ")}`);
    const liveryKeys=Object.keys(LIVERIES),livery=o.livery??liveryKeys[Math.floor(draw.livery*liveryKeys.length)];
    if(!LIVERIES[livery])throw new Error(`HK_PROPS.bus: unknown livery "${livery}". Known: ${liveryKeys.join(", ")}`);
    const route=String(o.routeNumber??ROUTES[Math.floor(draw.route*ROUTES.length)]);
    const destination=o.destination?[].concat(o.destination).concat([""]).slice(0,2):DESTINATIONS[Math.floor(draw.dest*DESTINATIONS.length)];
    const dirt=clamp(o.dirt??.15+draw.dirt*.45),lit=Boolean(o.lightsOn),variant=Math.floor(draw.variant*3);
    const plate=String.fromCharCode(65+Math.floor(draw.plate*20),65+Math.floor(draw.plate*400)%22)+" "+(1000+Math.floor(draw.plate*8999));
    const L=spec.length,W=BUS.width,v=LIVERIES[livery];
    const group=new T.Group();group.name="prop_bus";
    group.userData.prop={kind:"bus",seed,model,livery,routeNumber:route,destination,dirt,lightsOn:lit};
    const centre=x=>x-L/2;

    if(far){
      // Stacked bands with vertex colours: enough to read as a bus from the map.
      const b=builder(),band=(y0,y1,col,inset=0)=>{
        const x0=centre(.05)+inset,x1=centre(L-.05)-inset,z=W/2-inset;
        const c=[[x0,-z],[x1,-z],[x1,z],[x0,z]];
        const ids=c.flatMap(([x,zz])=>[b.vert(x,y0,zz,col),b.vert(x,y1,zz,col)]);
        for(let k=0;k<4;k++){const a=ids[k*2],a2=ids[k*2+1],n=ids[(k*2+2)%8],n2=ids[(k*2+3)%8];b.tri(a,n,a2);b.tri(a2,n,n2);}
        const t=[ids[1],ids[3],ids[5],ids[7]];b.tri(t[0],t[2],t[1]);b.tri(t[0],t[3],t[2]);
      };
      // Paint fades and road dirt differ per bus even at this distance.
      const k=(1-draw.shade*.06)*(1-dirt*.12),paintCol=hex=>scale3(rgb(hex),k);
      const glassCol=lit?rgb("#e7c98a"):scale3(rgb("#22303a"),.9+draw.variant*.2);
      band(.3,SIDE.lowerWin[0],paintCol(v.lower));band(SIDE.lowerWin[0],SIDE.lowerWin[1],glassCol,.02);
      band(SIDE.between[0],SIDE.between[1],paintCol(v.upper));band(SIDE.upperWin[0],SIDE.upperWin[1],glassCol,.02);
      band(SIDE.upperWin[1],BUS.height,paintCol(v.roof),.04);
      const material=once("bus-far",()=>new T.MeshStandardMaterial({roughness:.6,vertexColors:true}));
      const g=b.geometry();g.computeVertexNormals();
      const mesh=new T.Mesh(g,material);mesh.name="prop_bus_body";group.add(mesh);
      return group;
    }

    // Body: the profile extruded across the width, with rounded edges from the bevel.
    const bevel=.1;
    const body=new T.ExtrudeGeometry(busProfile(spec,bevel),{depth:W-2*bevel,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2,curveSegments:6});
    body.translate(0,0,-(W-2*bevel)/2);
    // Split the two flat sides out of the caps group and give each its own picture.
    const pos=body.attributes.position,uv=body.attributes.uv,groups=body.groups;
    const capRange=groups.find(g=>g.materialIndex===0),index=[],kerb=[],off=[],rest=[];
    const total=pos.count;
    for(let i=0;i<total;i+=3){
      const inCap=i>=capRange.start&&i<capRange.start+capRange.count;
      const z=(pos.getZ(i)+pos.getZ(i+1)+pos.getZ(i+2))/3;
      (inCap?(z<0?kerb:off):rest).push(i,i+1,i+2);
    }
    for(const i of kerb)uv.setXY(i,(L-pos.getX(i))/L,pos.getY(i)/BUS.height);
    for(const i of off)uv.setXY(i,pos.getX(i)/L,pos.getY(i)/BUS.height);
    // Roof and ends: vertex colours pick roof, upper or lower livery by height.
    const colour=new Float32Array(total*3),roof=rgb(v.roof),up=rgb(v.upper),lo=rgb(v.lower),skirt=rgb("#2e3133");
    for(const i of rest){
      const y=pos.getY(i),c=y>BUS.height-.25?roof:y>SIDE.lowerWin[0]?up:y>SIDE.skirt?lo:skirt;
      colour.set(c,i*3);
    }
    for(const i of [...kerb,...off])colour.set([1,1,1],i*3);
    body.setAttribute("color",new T.BufferAttribute(colour,3));
    body.setIndex([...kerb,...off,...rest]);
    body.clearGroups();
    body.addGroup(0,kerb.length,0);body.addGroup(kerb.length,off.length,1);body.addGroup(kerb.length+off.length,rest.length,2);
    body.translate(-L/2,0,0);
    body.computeVertexNormals();
    smooth(body,rest,50);

    const arches=spec.axles.map(centre);
    const shade=1-draw.shade*.05;
    const paint=(map,emissiveMap,extra={})=>grime(new T.MeshStandardMaterial({map,emissiveMap,emissive:emissiveMap?0xffffff:0x000000,
      emissiveIntensity:emissiveMap?1:0,color:new T.Color(shade,shade,shade),roughness:.34,metalness:.04,...extra}),dirt,seed,arches);
    const sideGlow=side=>busGlow("side",`${model}/${side}/${lit?1:0}/${route}`,[768,256],(c,W2,H2)=>{
      const py=H2/BUS.height,px=W2/L,Y=y=>H2-y*py,X=x=>side==="kerb"?(L-x)*px:x*px;
      if(side==="kerb"){const x0=Math.min(X(L-2.1),X(L-.4));led(c,x0,Y(SIDE.between[1]-.06),Math.abs(X(L-2.1)-X(L-.4)),Y(SIDE.between[0]+.06)-Y(SIDE.between[1]-.06),`${route}  ${destination[0]}`,22,"left");}
      if(lit){
        const lay=sideLayout(spec,side==="kerb");
        for(const q of lay.panes){
          const x0=Math.min(X(q.x0),X(q.x1))+3,w=Math.abs(X(q.x1)-X(q.x0))-6,y=Y(q.y1),h=Y(q.y0)-Y(q.y1);
          const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,"#b49a6c");g.addColorStop(.18,"#7e6a4a");g.addColorStop(1,"#3a3022");
          c.fillStyle=g;c.fillRect(x0,y,w,h);
          c.fillStyle="#1a140e";for(let s=x0+4;s<x0+w-8;s+=17)c.fillRect(s,y+h*.6,11,h*.4);
        }
        for(const [a,b] of lay.doors){const x0=Math.min(X(a),X(b)),w=Math.abs(X(b)-X(a));c.fillStyle="#5e4e36";c.fillRect(x0+3,Y(SIDE.lowerWin[1]),w-6,Y(.5)-Y(SIDE.lowerWin[1]));}
      }
    });
    const kerbMat=paint(busSide(model,livery,"kerb",variant,route,destination,lit),sideGlow("kerb"));
    const offMat=paint(busSide(model,livery,"off",variant,route,destination,lit),lit?sideGlow("off"):null);
    const shellMat=paint(null,null,{vertexColors:true,roughness:.4});
    const bodyMesh=new T.Mesh(body,[kerbMat,offMat,shellMat]);bodyMesh.name="prop_bus_body";
    group.add(bodyMesh);

    // Ends: painted panels just proud of the body.
    const endW=W-.24;
    for(const end of ["front","rear"]){
      const map=busEnd(model,livery,end,route,destination,lit,plate);
      const glow=busGlow(end,`${route}/${destination.join("|")}/${lit?1:0}`,[256,448],(c,W2,H2)=>{
        const py=H2/BUS.height,Y=y=>H2-y*py,px=W2/BUS.width,X=x=>(x+BUS.width/2)*px;
        // Only the lit characters glow; the display behind them stays dark.
        if(end==="front"){
          led(c,X(-1.13),Y(2.82),X(-.38)-X(-1.13),Y(2.36)-Y(2.82),route,32);
          led(c,X(-.34),Y(2.82),X(1.13)-X(-.34),Y(2.36)-Y(2.82),`${destination[0]} ${destination[1]}`,19);
        }else led(c,X(-.45),Y(3.08),X(.45)-X(-.45),Y(2.74)-Y(3.08),route,29);
        if(lit){
          if(end==="front"){c.fillStyle="#fff1c8";for(const x of [X(-1.12)+20,X(.66)+20])c.fillRect(x,Y(.92),X(.4)-X(0),Y(.68)-Y(.92));
            c.fillStyle="#5e4e36";c.fillRect(X(-1.15),Y(3.98),X(1.15)-X(-1.15),Y(2.9)-Y(3.98));c.fillStyle="#3a3022";c.fillRect(X(-1.13),Y(2.3),X(1.13)-X(-1.13),Y(.98)-Y(2.3));}
          else{c.fillStyle="#ff2a1a";for(const x of [X(-1.24),X(1.04)])c.fillRect(x,Y(1.55),X(.2)-X(0),Y(.7)-Y(1.55));}
        }
      });
      // The panel stops below the rounded roof edge; uvs keep the picture's full-height scale.
      const panel=builder(),s=end==="front"?1:-1,x=s*(L/2+.004),y0=BUS.floor+.06,y1=BUS.height-.44,hw=endW/2;
      const ids=[[-hw,y0],[hw,y0],[hw,y1],[-hw,y1]].map(([zz,yy])=>panel.vert(x,yy,-s*zz,[1,1,1],(zz+BUS.width/2)/BUS.width,yy/BUS.height,[s,0,0]));
      panel.tri(ids[0],ids[1],ids[2]);panel.tri(ids[0],ids[2],ids[3]);
      const m=new T.Mesh(panel.geometry(),paint(map,glow,{roughness:.3}));m.name="prop_bus_"+end;group.add(m);
    }

    // Wheels: low-poly tyres with a painted hub; duals at the back read as wider tyres.
    const tyres=builder(),hubs=[];
    for(const [k,ax] of arches.entries())for(const s of [-1,1]){
      const wide=k>0?.5:.3,z=s*(W/2-.12-wide/2);
      const ring=[];
      for(let j=0;j<=16;j++){const a=j/16*TAU;ring.push([Math.cos(a)*BUS.wheel,BUS.wheel+Math.sin(a)*BUS.wheel]);}
      const first=tyres.size,dark=[.13,.13,.14];
      for(const [x,y] of ring){tyres.vert(ax+x,y,z-wide/2,dark);tyres.vert(ax+x*.96,y*.96+BUS.wheel*.04,z+wide/2,dark);}
      for(let j=0;j<16;j++){const a=first+j*2;tyres.tri(a,a+2,a+1);tyres.tri(a+1,a+2,a+3);}
      hubs.push({x:ax,z:z+s*(wide/2+.005),s});
    }
    const tyreMesh=new T.Mesh(tyres.geometry(),once("bus-tyre",()=>new T.MeshStandardMaterial({color:"#ffffff",roughness:.95,vertexColors:true,side:T.DoubleSide})));
    tyreMesh.name="prop_bus_tyres";group.add(tyreMesh);
    const hubGeo=once("bus-hub-geo",()=>new T.CircleGeometry(BUS.wheel*.92,14));
    const hubMat=once("bus-hub",()=>new T.MeshStandardMaterial({map:busTyre(),roughness:.55,metalness:.3}));
    const hubGeometry=builder();
    for(const h of hubs){
      const p=hubGeo.attributes.position,u=hubGeo.attributes.uv,idx=hubGeo.index.array,first=hubGeometry.size;
      for(let i=0;i<p.count;i++)hubGeometry.vert(h.x+p.getX(i),BUS.wheel+p.getY(i),h.z,[1,1,1],u.getX(i),u.getY(i),[0,0,h.s]);
      for(let i=0;i<idx.length;i+=3)h.s>0?hubGeometry.tri(first+idx[i],first+idx[i+1],first+idx[i+2]):hubGeometry.tri(first+idx[i],first+idx[i+2],first+idx[i+1]);
    }
    const hubMesh=new T.Mesh(hubGeometry.geometry(),hubMat);hubMesh.name="prop_bus_hubs";group.add(hubMesh);

    // Forward-hung mirrors on curved arms, a bumper, and the dark underside.
    const trim=builder(),black=[.09,.1,.1];
    for(const s of [-1,1]){
      const base=new T.Vector3(L/2-.05,2.15,s*(W/2-.15));
      const pts=bezier(base,new T.Vector3(L/2+.25,2.25,s*(W/2+.05)),new T.Vector3(L/2+.42,1.95,s*(W/2+.12)),4);
      tube(trim,pts,()=>.025,4,()=>black);
      const m=new T.Vector3(L/2+.42,1.78,s*(W/2+.12)),hw=.12,hh=.22,hd=.05;
      const ids=[];
      for(const [x,y,z] of [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]])ids.push(trim.vert(m.x+x*hd,m.y+y*hh,m.z+z*hw,black));
      for(const [a,b,c,d] of [[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]]){trim.tri(ids[a],ids[b],ids[c]);trim.tri(ids[a],ids[c],ids[d]);}
    }
    const box=(x0,x1,y0,y1,z0,z1,col)=>{
      const ids=[];
      for(const [x,y,z] of [[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]])ids.push(trim.vert(x,y,z,col));
      for(const [a,b,c,d] of [[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[3,7,6,2],[0,1,5,4]]){trim.tri(ids[a],ids[b],ids[c]);trim.tri(ids[a],ids[c],ids[d]);}
    };
    // Low bumpers that leave the painted number plates clear.
    box(L/2-.06,L/2+.05,.3,.39,-W/2+.06,W/2-.06,[.11,.115,.12]);
    box(-L/2-.05,-L/2+.06,.3,.39,-W/2+.06,W/2-.06,[.11,.115,.12]);
    const trimMesh=new T.Mesh(trim.geometry(),once("bus-trim",()=>new T.MeshStandardMaterial({color:"#ffffff",roughness:.5,metalness:.2,vertexColors:true})));
    trimMesh.name="prop_bus_trim";group.add(trimMesh);
    group.add(contact(L+1.1,W+1.1,.78,false));
    return group;
  }

  // Averages normals of coincident vertices whose faces meet at less than `degrees`, so
  // rounded edges shade smoothly and real corners stay sharp.
  function smooth(geometry,ids,degrees){
    const pos=geometry.attributes.position,nor=geometry.attributes.normal,limit=Math.cos(degrees*Math.PI/180);
    const key=i=>`${Math.round(pos.getX(i)*1e3)},${Math.round(pos.getY(i)*1e3)},${Math.round(pos.getZ(i)*1e3)}`;
    const faces=new Map(),own=new Map(),n=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
    for(let t=0;t<ids.length;t+=3){
      a.fromBufferAttribute(pos,ids[t]);b.fromBufferAttribute(pos,ids[t+1]);c.fromBufferAttribute(pos,ids[t+2]);
      n.subVectors(c,b).cross(a.clone().sub(b));
      if(n.lengthSq()===0)continue;
      const face=n.clone().normalize();
      for(const i of ids.slice(t,t+3)){own.set(i,face);const k=key(i);if(!faces.has(k))faces.set(k,[]);faces.get(k).push(face);}
    }
    for(const [i,face] of own){
      const sum=new T.Vector3();
      for(const f of faces.get(key(i)))if(f.dot(face)>=limit)sum.add(f);
      sum.normalize();nor.setXYZ(i,sum.x,sum.y,sum.z);
    }
    nor.needsUpdate=true;
  }

  function triangles(object){
    let n=0;
    object.traverse(o=>{
      if(!o.isMesh)return;
      const g=o.geometry;n+=(g.index?g.index.count:g.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);
    });
    return Math.round(n);
  }

  return {tree,bus,triangles,rng,noise3,
    species:Object.keys(SPECIES),banyanForms:BANYAN_FORMS.map(f=>f.name),seasons:Object.keys(SEASONS),
    busModels:Object.keys(MODELS),liveries:Object.keys(LIVERIES)};
})();
