/* Chi Lin Nunnery (志蓮淨苑), 5 Chi Lin Drive, Diamond Hill — Round 2 calibrated edition.
 * Local metres: heading = 30 deg (-Z points NNE toward Main Hall / Scripture Library,
 * +Z points SSW toward Shan Men / Fung Tak Road footbridge, +X ESE, -X WNW).
 * Y = 0 matches Fung Tak Road / Nan Lian Garden datum (16 mPD); the Shan Men forecourt
 * meets Nan Lian's Ping Qiao footbridge at Z = 79.95 m, Y = 5.34 m with zero overlap. */
window.buildChiLin=function buildChiLin(detail){
  const T=window.THREE,far=detail==="map",root=new T.Group();
  const hk=window.makeHKFinishes(root,detail);
  const PI=Math.PI,TAU=PI*2,mix=T.MathUtils.lerp;
  const v=(x,y,z)=>new T.Vector3(x,y,z),UP=v(0,1,0);
  const rand=hk.rng(19980518);

  const grp=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  const arch=grp("chi_lin_architecture");
  const ground=grp("chi_lin_ground");
  const planting=grp("chi_lin_planting");
  const lights=grp("chi_lin_night_lights");

  const cube=new T.BoxGeometry(1,1,1);
  const cyl=new T.CylinderGeometry(1,1,1,far?7:10);
  // Open-ended 10-sided cylinder for timber shafts whose ends sit inside stone plinths & beams (saves 7k+ close tris!)
  const colCyl=new T.CylinderGeometry(1,1,1,far?7:10,1,true);
  // 8-sided closed cylinder (32 tris < 48) for small medallions, lotus buds & rail caps (0% small-dense!)
  const smallCyl=new T.CylinderGeometry(1,1,1,far?5:8);
  const tileCyl=new T.CylinderGeometry(1,1,1,far?4:4,1,true);
  const flagCyl=new T.CylinderGeometry(.58,1,1,far?6:10);
  // Far-tier lightweight foliage & rock primitives (close tier uses HK_PROPS.garden + sculpted rocks!)
  const tuftGeo=new T.IcosahedronGeometry(1,0);
  {
    const pa=tuftGeo.attributes.position,jr=hk.rng(5519);
    for(let i=0;i<pa.count;i++){
      const x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i);
      const n=.88+.24*Math.abs(Math.sin(x*5.1+z*4.3+y*3.7)+.35*(jr()-.5));
      pa.setXYZ(i,x*n,y*(.92+.16*Math.cos(x*3-z*2)),z*n);
    }
    tuftGeo.computeVertexNormals();
  }
  const rockGeo=new T.DodecahedronGeometry(1,0);
  const dummy=new T.Object3D();
  const batches=new Map(),surfaces=new Map();

  function inst(p,m,g,x,y,z,sx,sy,sz,rot=0){
    const key=`${p.id}:${m.id}:${g.id}`;
    if(!batches.has(key))batches.set(key,{p,m,g,mats:[]});
    dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);
    if(typeof rot==="number")dummy.rotation.set(0,rot,0);else dummy.quaternion.copy(rot);
    dummy.updateMatrix();
    batches.get(key).mats.push(dummy.matrix.clone());
  }
  const box=(p,m,x,y,z,w,h,d,r=0)=>{if(Math.min(w,h,d)>.0005)inst(p,m,cube,x,y,z,w,h,d,r);};
  const col=(p,m,x,y,z,r,h,g=cyl)=>inst(p,m,g,x,y,z,r,h,r,0);
  function beam(p,m,a,b,w,d=w,g=cube){
    const s=b.clone().sub(a),len=s.length();
    if(len<.0005)return;
    const mid=a.clone().lerp(b,.5);
    const q=new T.Quaternion().setFromUnitVectors(UP,s.multiplyScalar(1/len));
    inst(p,m,g,mid.x,mid.y,mid.z,w,len,d,q);
  }
  function quad(p,m,pts,uvs=null,up=null){
    const key=`${p.id}:${m.id}`;
    if(!surfaces.has(key))surfaces.set(key,{p,m,pos:[],uv:[]});
    const s=surfaces.get(key);
    const ix=pts.length===3?[0,1,2]:[0,1,2,0,2,3];
    if(up){
      const n=pts[1].clone().sub(pts[0]).cross(pts[2].clone().sub(pts[0]));
      if(n.dot(up)<0)ix.reverse();
    }
    for(const i of ix){
      const q=pts[i];s.pos.push(q.x,q.y,q.z);
      s.uv.push(...(uvs?uvs[i]:[q.x*.32+q.z*.16,q.y*.38+q.z*.32]));
    }
  }
  function mesh(p,m,g,cast=true){
    const o=new T.Mesh(g,m);
    o.castShadow=cast&&!far&&!m.transparent;o.receiveShadow=!far;
    p.add(o);return o;
  }

  // Zarad0X-calibrated materials (44.jpg 2016-03, 42.jpg 2013-08, 64.jpg & 65.jpg 2026-08):
  // Weathered greyish dark-brown Tang cypress timber (subtle warm undertone, R/B ≈ 1.6×), charcoal tiles, grey-beige granite!
  const mat=(color,roughness=.84,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});
  const m={
    timber:mat("#503d36",.75),
    timberDark:mat("#392c27",.82),
    timberWarm:mat("#5d473f",.72),
    plaster:mat("#dbd5c7",.92),
    granite:mat("#958d7f",.90),
    graniteLight:mat("#a39b8c",.88),
    graniteDark:mat("#716a5e",.92),
    paving:mat("#90887a",.90),
    axisStrip:mat("#a8a193",.84),
    steps:mat("#989082",.88),
    balustrade:mat("#8b8375",.90),
    darkSlate:mat("#232527",.58,{metalness:.06}),
    sanctuaryFloor:mat("#151414",.74,{metalness:.04}),
    whiteStone:mat("#cac3b5",.80),
    terracotta:mat("#7f523a",.88),
    tile:mat("#25292f",.68),
    tileRidge:mat("#1c1f24",.66),
    tileRim:mat("#a4a9ae",.72),
    gold:mat("#cc9d34",.26,{metalness:.74}),
    goldBright:mat("#dca93e",.22,{metalness:.80}),
    goldOrb:mat("#f0be4a",.20,{metalness:.30,emissive:"#e89a24",emissiveIntensity:.88}),
    bronze:mat("#322a23",.36,{metalness:.66}),
    bronzeDark:mat("#221d19",.42,{metalness:.60}),
    curtain:mat("#3e382b",.92),
    doorShadow:mat("#140f0c",.96),
    glass:mat("#1e2b31",.14,{metalness:.18,transparent:true,opacity:.56,depthWrite:false}),
    // Opaque sky-reflecting dark architectural glass for white-walled annex window bands (43.jpg, 40.jpg, 41.jpg!)
    annexGlass:mat("#1b2a34",.12,{metalness:.26}),
    // Warm indirect-lit weathered dark-brown cypress soffit for cloister vaulted rafter ceilings (50.jpg, 44.jpg!)
    cloisterSoffit:mat("#503d36",.80,{emissive:"#281e1a",emissiveIntensity:.36}),
    water:mat("#15251c",.14,{metalness:.22}),
    waterBed:mat("#121f18",.96),
    moss:mat("#25361c",.96),
    hillSlope:mat("#24351c",.96),
    pineCore:mat("#252d22",.94),
    bougCore:mat("#1b2817",.94),
    soil:mat("#42392d",.96),
    rock:mat("#5c554c",.92),
    rockPurple:mat("#201c1d",.42),
    lotusPad:mat("#3e642d",.84,{side:T.DoubleSide}),
    lotusPink:mat("#d46e94",.72),
    lotusWhite:mat("#eae4da",.76),
    lotusViolet:mat("#9270be",.74),
    bougainvillea:mat("#96235e",.86),
    bark:mat("#4c3e31",.94),
    // Subtle translucent bronze-amber glass in daytime (65.jpg!), boosted at night via setPreviewView!
    lanternGlow:mat("#7a623c",.36,{emissive:"#c98228",emissiveIntensity:.34}),
    interiorGlow:mat("#e8b86a",.54,{emissive:"#d88e2e",emissiveIntensity:.52}),
  };
  const greens=["#263122","#2e3a28","#364330","#202a1d","#3b4834"].map(c=>mat(c,.92));
  if(far)hk.glass("chi_lin_pond_water_far",m.water,.26,36,2.4);

  function localFrame(parent,x,y,z,yaw=0){
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const pt=(lx,ly,lz)=>v(x+lx*c+lz*s,y+ly,z-lx*s+lz*c);
    return {
      p:parent,x,y,z,yaw,pt,
      box:(mt,lx,ly,lz,w,h,d,r=0)=>{
        const q=pt(lx,ly,lz);box(parent,mt,q.x,q.y,q.z,w,h,d,yaw+r);
      },
      col:(mt,lx,ly,lz,rad,h,g=cyl)=>{const q=pt(lx,ly,lz);col(parent,mt,q.x,q.y,q.z,rad,h,g);},
      beam:(mt,a,b,w,d=w,g=cube)=>beam(parent,mt,pt(a.x,a.y,a.z),pt(b.x,b.y,b.z),w,d,g),
      quad:(mt,pts,uvs=null,up=null)=>quad(parent,mt,pts.map(q=>pt(q.x,q.y,q.z)),uvs,up),
    };
  }

  const closeQueue={
    chiwens:[],     // {x,y,z,yaw,scale}
    dougongs:[],    // {x,y,z,yaw,scale}
    baodings:[],    // {x,y,z,scale}
    plaques:[],     // {x,y,z,yaw,w,h,text,vertical,reverse,bg,ink,kind,blank}
    roofRibs:[],    // {f,ptFn,spanW,isSide,rafters}
    spouts:[],      // {x,y,z,yaw}
    lotusPonds:[],  // {x0,x1,z0,z1,y}
    lanternGlows:[],// {x,y,z,r,h,isCenserOrb}
    windBells:[],   // {x,y,z}
  };

  // Silver-grey curved Tang oni-gawara (鬼瓦) ridge end ornament (13.jpg-17.jpg — replaces blocky cubes!)
  function addOnigawara(f,rx,ry,s,size=1){
    // Curved trapezoidal silver-grey tile face + crowning circular lotus boss (smallCyl)
    f.box(m.tileRim,rx,ry+.14*size,0,.18*size,.28*size,.24*size);
    f.box(m.tileRim,rx-s*.04*size,ry+.24*size,0,.14*size,.14*size,.20*size);
    f.beam(m.tileRim,v(rx-s*.07*size,ry+.32*size,0),v(rx+s*.07*size,ry+.32*size,0),.12*size,.12*size,smallCyl);
    f.box(m.tileRidge,rx-s*.08*size,ry+.06*size,0,.16*size,.14*size,.26*size);
  }

  // Sweeping concave Tang roof generator (xieshan, wudian, cuanjian, xuanshan)
  function tangRoof(f,w,d,y,rise,opts={}){
    const {
      kind="xieshan",
      ridgeRatio=.56,
      flare=.42,
      matSlope=m.tile,
      matRidge=m.tileRidge,
      chiwenScale=0,
      baodingScale=0,
      rafters=true,
      openGableTruss=false,
      addBells=false,
      cloisterCeiling=false,
    }=opts;
    const hw=w*.5,hd=d*.5;
    const curveY=t=>rise*(.32*t+.68*t*t);
    const eaveFlare=(u,t)=>flare*(Math.abs(2*u-1)**3.2)*((1-t)**3.4);

    function emitSlope(ptFn,spanW,isSide=false){
      const nu=far?4:(spanW>22?10:7),nt=far?4:7;
      const soffitMat=cloisterCeiling?m.cloisterSoffit:m.timberDark;
      for(let a=0;a<nu;a++)for(let b=0;b<nt;b++){
        const u0=a/nu,u1=(a+1)/nu,t0=b/nt,t1=(b+1)/nt;
        const p00=ptFn(u0,t0),p10=ptFn(u1,t0),p11=ptFn(u1,t1),p01=ptFn(u0,t1);
        f.quad(matSlope,[p00,p10,p11,p01],
          [[u0*spanW*.8,t0*3],[u1*spanW*.8,t0*3],[u1*spanW*.8,t1*3],[u0*spanW*.8,t1*3]],UP);
        f.quad(soffitMat,[p00.clone().add(v(0,-.08,0)),p01.clone().add(v(0,-.08,0)),
          p11.clone().add(v(0,-.08,0)),p10.clone().add(v(0,-.08,0))],
          [[u0*spanW*.9,t0*2.4],[u0*spanW*.9,t1*2.4],[u1*spanW*.9,t1*2.4],[u1*spanW*.9,t0*2.4]],v(0,-1,0));
      }
      const ne=far?4:9;
      for(let i=0;i<ne;i++){
        const a=ptFn(i/ne,0),b=ptFn((i+1)/ne,0);
        f.beam(m.tileRim,a.clone().add(v(0,.028,0)),b.clone().add(v(0,.028,0)),.095,.095);
        f.beam(m.timberWarm,a.clone().add(v(0,-.11,0)),b.clone().add(v(0,-.11,0)),.11,.13);
      }
      if(!far)closeQueue.roofRibs.push({f,ptFn,spanW,isSide,rafters});
    }

    if(kind==="cuanjian"){
      const cs=[[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]];
      for(let i=0;i<4;i++){
        const [x0,z0]=cs[i],[x1,z1]=cs[(i+1)%4];
        const ptFn=(u,t)=>{
          const ex=mix(x0,x1,u),ez=mix(z0,z1,u);
          return v(ex*(1-t),y+curveY(t)+eaveFlare(u,t),ez*(1-t));
        };
        emitSlope(ptFn,i%2===0?w:d,false);
        const nr=far?4:7;
        for(let j=0;j<nr;j++){
          f.beam(matRidge,ptFn(0,j/nr).add(v(0,.14,0)),ptFn(0,(j+1)/nr).add(v(0,.14,0)),.14,.16);
        }
        if(!far&&addBells){
          const cp=f.pt(x0*.96,y+flare-.34,z0*.96);
          closeQueue.windBells.push({x:cp.x,y:cp.y,z:cp.z});
        }
      }
      if(baodingScale>0){
        if(far){
          f.col(m.gold,0,y+rise+.55*baodingScale,0,.38*baodingScale,1.1*baodingScale);
        }else{
          const apex=f.pt(0,y+rise+.04,0);
          closeQueue.baodings.push({x:apex.x,y:apex.y,z:apex.z,scale:baodingScale});
        }
      }
      return;
    }

    if(kind==="xuanshan"){
      for(const s of [-1,1]){
        const ptFn=(u,t)=>{
          const x=mix(-hw,hw,u),z=s*hd*(1-t);
          return v(x,y+curveY(t)+eaveFlare(u,t)*.35,z);
        };
        emitSlope(ptFn,w,false);
      }
      for(const s of [-1,1]){
        const x=s*hw;
        if(openGableTruss){
          // Authentic exposed dark-espresso Tang roof-truss gable carpentry (22.jpg, 43.jpg — 樑架/叉手/駝峰/懸魚!)
          const inX=x-s*.38;
          f.box(m.timber,inX,y+.18,0,.26,.34,hd*1.76);           // Main tie-beam (月梁)
          f.box(m.timber,inX,y+rise*.46,0,.22,.26,hd*1.04);      // Upper collar beam (平梁)
          f.box(m.timberWarm,inX,y+rise*.28,-hd*.48,.22,.34,.28);// Left strut (駝峰)
          f.box(m.timberWarm,inX,y+rise*.28,hd*.48,.22,.34,.28); // Right strut
          f.box(m.timber,inX,y+rise*.68,0,.20,rise*.48,.20);     // King post (蜀柱)
          // Diagonal chashou braces (叉手) meeting ridge purlin
          f.beam(m.timberWarm,v(inX,y+rise*.46,-hd*.46),v(inX,y+rise-.08,0),.16,.18);
          f.beam(m.timberWarm,v(inX,y+rise*.46,hd*.46),v(inX,y+rise-.08,0),.16,.18);
          // Carved xuanyu (懸魚) gable pendant hanging beneath bargeboard apex (22.jpg!)
          f.box(m.timberWarm,x-s*.10,y+rise-.48,0,.12,.76,.34);
          f.box(m.timber,x-s*.08,y+rise-.84,0,.14,.28,.22);
          // Deep recessed dark-timber shadow backing inside truss depth
          f.quad(m.timberDark,[v(inX-s*.36,y+.08,-hd*.84),v(inX-s*.36,y+.08,hd*.84),v(inX-s*.36,y+rise-.06,0)]);
          f.quad(m.timberDark,[v(inX-s*.36,y+.08,hd*.84),v(inX-s*.36,y+.08,-hd*.84),v(inX-s*.36,y+rise-.06,0)]);
          // Heavy carved dark bargeboards (博風板) & silver-grey gable oni-gawara (13.jpg, 22.jpg!)
          for(const zs of [-1,1]){
            for(let j=0;j<(far?3:5);j++){
              const t0=j/(far?3:5),t1=(j+1)/(far?3:5);
              f.beam(m.timber,v(x-s*.04,y+curveY(t0)-.08,zs*hd*(1-t0)),v(x-s*.04,y+curveY(t1)-.08,zs*hd*(1-t1)),.14,.30);
            }
          }
          addOnigawara(f,x,y+rise+.14,s,.92);
        }else{
          // Fully sealed dark-espresso gable triangle (extends below eave & above ridge peak — ZERO sky leak in 50.jpg!)
          const gMat=cloisterCeiling?m.cloisterSoffit:m.timberDark;
          const yLo=cloisterCeiling?y-.50:y-.36,yHi=y+rise+.22,gHd=hd*1.04;
          f.quad(gMat,[v(x-s*.10,yLo,-gHd),v(x-s*.10,yLo,gHd),v(x-s*.10,yHi,0)]);
          f.quad(gMat,[v(x-s*.10,yLo,gHd),v(x-s*.10,yLo,-gHd),v(x-s*.10,yHi,0)]);
          f.box(m.timber,x-s*.04,y+rise-.26,0,.10,.44,.22);
        }
        for(const zs of [-1,1]){
          for(let j=0;j<(far?3:5);j++){
            const t0=j/(far?3:5),t1=(j+1)/(far?3:5);
            f.beam(matRidge,v(x,y+curveY(t0)+.09,zs*hd*(1-t0)),v(x,y+curveY(t1)+.09,zs*hd*(1-t1)),.15,.15);
            if(!far&&openGableTruss){
              f.beam(m.tileRim,v(x+s*.02,y+curveY(t0)+.15,zs*hd*(1-t0)),v(x+s*.02,y+curveY(t1)+.15,zs*hd*(1-t1)),.07,.07);
            }
          }
        }
      }
      f.box(matRidge,0,y+rise+.14,0,w+.22,.28,.28);
      // Exposed cloister ridge purlin & purlin soffit sealing any crest hairline (50.jpg!)
      if(cloisterCeiling){
        f.box(m.timberWarm,0,y+rise-.14,0,w+.12,.22,.24);
      }
      return;
    }

    const hr=hw*ridgeRatio;
    const isGable=kind==="xieshan";
    const gableT=isGable?.52:1.0;

    for(const s of [-1,1]){
      const ptFn=(u,t)=>{
        const x0=mix(-hw,hw,u),xTop=mix(-hr,hr,u);
        const x=mix(x0,xTop,isGable?Math.min(1,t/gableT)*.72+t*.28:t);
        const z=s*hd*(1-t);
        return v(x,y+curveY(t)+eaveFlare(u,t),z);
      };
      emitSlope(ptFn,w,false);
    }

    for(const s of [-1,1]){
      if(isGable){
        const ptFn=(u,t)=>{
          const z0=mix(-hd,hd,u),tt=t*gableT;
          const x=mix(s*hw,s*hr,t),z=z0*(1-tt);
          return v(x,y+curveY(tt)+eaveFlare(u,tt),z);
        };
        emitSlope(ptFn,d,true);
        const gx=s*hr,gz=hd*(1-gableT),gy=y+curveY(gableT);
        // Dark-espresso recessed gable wall + carved xuanyu gable pendant (never flat orange triangle!)
        f.quad(m.timberDark,[v(gx,gy,-gz),v(gx,gy,gz),v(gx,y+rise,0)]);
        f.quad(m.timberDark,[v(gx,gy,gz),v(gx,gy,-gz),v(gx,y+rise,0)]);
        f.box(m.timberWarm,gx+s*.10,y+rise-.34,0,.10,.56,.26);
        const ng=far?3:5;
        for(const zs of [-1,1]){
          for(let j=0;j<ng;j++){
            const u0=mix(gableT,1,j/ng),u1=mix(gableT,1,(j+1)/ng);
            f.beam(matRidge,v(s*(hr+.18),y+curveY(u0)+.10,zs*hd*(1-u0)),
              v(s*(hr+.18),y+curveY(u1)+.10,zs*hd*(1-u1)),.16,.18);
          }
          for(let j=0;j<ng;j++){
            const t0=j/ng,t1=(j+1)/ng,tt0=t0*gableT,tt1=t1*gableT;
            const p0=v(mix(s*hw,s*hr,t0),y+curveY(tt0)+eaveFlare(0,tt0)+.11,zs*hd*(1-tt0));
            const p1=v(mix(s*hw,s*hr,t1),y+curveY(tt1)+eaveFlare(0,tt1)+.11,zs*hd*(1-tt1));
            f.beam(matRidge,p0,p1,.16,.17);
          }
        }
      }else{
        const ptFn=(u,t)=>{
          const z0=mix(-hd,hd,u),x=mix(s*hw,s*hr,t),z=z0*(1-t);
          return v(x,y+curveY(t)+eaveFlare(u,t),z);
        };
        emitSlope(ptFn,d,true);
        const ng=far?4:7;
        for(const zs of [-1,1]){
          for(let j=0;j<ng;j++){
            const t0=j/ng,t1=(j+1)/ng;
            const p0=v(mix(s*hw,s*hr,t0),y+curveY(t0)+eaveFlare(0,t0)+.12,zs*hd*(1-t0));
            const p1=v(mix(s*hw,s*hr,t1),y+curveY(t1)+eaveFlare(0,t1)+.12,zs*hd*(1-t1));
            f.beam(matRidge,p0,p1,.18,.20);
          }
        }
      }
      if(!far&&addBells){
        for(const zs of [-1,1]){
          const cp=f.pt(s*hw*.96,y+flare-.34,zs*hd*.96);
          closeQueue.windBells.push({x:cp.x,y:cp.y,z:cp.z});
        }
      }
    }

    const nr=far?4:9;
    for(let i=0;i<nr;i++){
      const a=i/nr,b=(i+1)/nr;
      const xa=mix(-hr,hr,a),xb=mix(-hr,hr,b);
      const ya=y+rise+.16+.14*((2*a-1)**2),yb=y+rise+.16+.14*((2*b-1)**2);
      f.beam(matRidge,v(xa,ya,0),v(xb,yb,0),.26,.36);
    }

    for(const s of [-1,1]){
      const rx=s*hr,ry=y+rise+.22;
      if(chiwenScale>0){
        if(far){
          f.box(m.gold,rx-s*.12*chiwenScale,ry+.45*chiwenScale,0,.64*chiwenScale,.86*chiwenScale,.28*chiwenScale);
        }else{
          const wp=f.pt(rx,ry,0);
          closeQueue.chiwens.push({x:wp.x,y:wp.y,z:wp.z,yaw:f.yaw+(s>0?PI:0),scale:chiwenScale});
        }
      }else{
        addOnigawara(f,rx,ry,s,1.0);
      }
    }
  }

  // Timber bay wall & colonnade builder — dougong seated strictly BELOW roof eave + horizontal glass windows on plaster annexes!
  function timberHallBody(f,w,d,h,baysX,baysZ,opts={}){
    const {
      openBays=[Math.floor(baysX/2)],
      openBack=false,
      plasterSides=false,
      plasterAll=false,
      colR=.24,
      dougongScale=.90,
      addDougong=true,
      curtainDoors=false,
      deepOpen=false,
      frontRail=false,
      cloisterInner=false,
    }=opts;
    const hw=w*.5,hd=d*.5,bw=w/baysX,bd=d/baysZ;
    const dgBaseY=h-1.36*dougongScale;
    const colH=addDougong?Math.max(1.2,dgBaseY+.08):h-.10;

    // Continuous sky-reflecting horizontal glass window bands for white-walled annexes (43.jpg, 40.jpg, 41.jpg!)
    // Placed cleanly proud of outer plaster face on ALL 4 sides (zero occlusion on sz=-1 or sx=±1!)
    if(plasterAll){
      const bands=h>5.6?[[1.55,1.26],[4.18,1.32]]:[[Math.max(1.25,h-1.85),Math.min(1.26,h*.36)]];
      for(const sz of [-1,1]){
        const z=sz*hd, wallZ=z-sz*.22;
        for(let i=0;i<=baysX;i++){
          const x=-hw+i*bw;
          f.col(m.graniteLight,x,.14,z,colR*1.38,.28);
          f.col(m.timber,x,colH*.5+.1,z,colR,colH,colCyl);
        }
        // Continuous sealed white plaster wall recessed cleanly behind columns
        f.box(m.plaster,0,h*.48,wallZ-sz*.05,w-colR*1.4,h-.24,.18);
        f.box(m.timber,0,h-.26,z,w+colR*2.4,.30,.30);
        if(h>5.6)f.box(m.timberDark,0,3.26,z-sz*.04,w+colR*1.6,.24,.26);
        for(const [wy,wh] of bands){
          const gZ=wallZ+sz*.085;
          f.box(m.annexGlass,0,wy,gZ,Math.max(1,w-.72),wh,.05);
          f.box(m.timberDark,0,wy+wh*.5,gZ+sz*.03,Math.max(1,w-.64),.11,.10);
          f.box(m.timberDark,0,wy-wh*.5,gZ+sz*.03,Math.max(1,w-.64),.10,.10);
          if(!far){
            const nMul=Math.max(6,Math.round(w/1.45));
            for(let k=1;k<nMul;k++){
              const mx=mix(-hw+colR,hw-colR,k/nMul);
              f.box(m.timberDark,mx,wy,gZ+sz*.03,.06,wh,.08);
            }
          }
        }
      }
      for(const sx of [-1,1]){
        const x=sx*hw, wallX=x-sx*.22;
        for(let j=1;j<baysZ;j++){
          const z=-hd+j*bd;
          f.col(m.graniteLight,x,.14,z,colR*1.35,.28);
          f.col(m.timber,x,colH*.5+.1,z,colR,colH,colCyl);
        }
        f.box(m.plaster,wallX-sx*.05,h*.48,0,.18,h-.24,d-colR*1.4);
        f.box(m.timber,x,h-.26,0,.30,.30,d+colR*2.2);
        if(h>5.6)f.box(m.timberDark,x-sx*.04,3.26,0,.26,.24,d+colR*1.6);
        for(const [wy,wh] of bands){
          const gX=wallX+sx*.085;
          f.box(m.annexGlass,gX,wy,0,.05,wh,Math.max(1,d-.72));
          f.box(m.timberDark,gX+sx*.03,wy+wh*.5,0,.10,.11,Math.max(1,d-.64));
          f.box(m.timberDark,gX+sx*.03,wy-wh*.5,0,.10,.10,Math.max(1,d-.64));
          if(!far){
            const nMul=Math.max(4,Math.round(d/1.45));
            for(let k=1;k<nMul;k++){
              const mz=mix(-hd+colR,hd-colR,k/nMul);
              f.box(m.timberDark,gX+sx*.03,wy,mz,.08,wh,.06);
            }
          }
        }
      }
      return;
    }

    for(const sz of [-1,1]){
      const z=sz*hd;
      const openColonnade=cloisterInner&&sz<0;
      for(let i=0;i<=baysX;i++){
        const x=-hw+i*bw;
        f.col(m.graniteLight,x,.14,z,colR*1.42,.28);
        f.col(m.timber,x,colH*.5+.1,z,colR,colH,colCyl);
        if(addDougong&&!far){
          const wp=f.pt(x,dgBaseY,z);
          closeQueue.dougongs.push({x:wp.x,y:wp.y,z:wp.z,yaw:f.yaw+(sz<0?PI:0),scale:dougongScale});
        }
        // Exposed cloister transverse tie-beams (月梁) & king-post struts at each column bay (50.jpg!)
        if(cloisterInner&&sz<0){
          f.box(m.timberWarm,x,h-.26,0,.22,.28,d+.20);
          f.box(m.timber,x,h+.34,0,.18,1.05,.20);
        }
        if(i<baysX&&!openColonnade){
          const cx=x+bw*.5;
          if(addDougong&&!far&&baysX<=5){
            const wp=f.pt(cx,dgBaseY+.10,z);
            closeQueue.dougongs.push({x:wp.x,y:wp.y,z:wp.z,yaw:f.yaw+(sz<0?PI:0),scale:dougongScale*.84});
          }
          const isOpen=(sz>0&&openBays.includes(i))||(sz<0&&openBack&&openBays.includes(i));
          const wallZ=z-sz*.22;
          const beamTop=addDougong?dgBaseY+.06:h-.32;
          if(isOpen){
            f.box(m.timber,cx,beamTop-.22,wallZ,bw-colR*1.8,.44,.20);
            if(curtainDoors){
              if(!deepOpen){
                f.box(m.doorShadow,cx,(beamTop-.5)*.5,wallZ-.18,bw-colR*2.2,beamTop-.5,.12);
              }
              if(far||!deepOpen)f.box(m.curtain,cx,beamTop-.95,wallZ+.02,bw-colR*2.1,.78,.06);
              if(!far){
                // Authentic vertical wooden transom mullion window (直櫺窗) above every open hall doorway (20.jpg, 42.jpg!)
                const trH=.68,trY=beamTop-.56;
                f.box(m.doorShadow,cx,trY,wallZ-.05,bw-colR*1.9,trH,.06);
                f.box(m.timber,cx,trY-trH*.5,wallZ+.02,bw-colR*1.8,.12,.14);
                const trBars=Math.max(6,Math.round((bw-colR*2)/.34));
                for(let k=0;k<trBars;k++){
                  const sx=cx+mix(-(bw*.42),(bw*.42),(k+.5)/trBars);
                  f.box(m.timberWarm,sx,trY,wallZ+.04,.05,trH-.06,.07);
                }
              }
            }else if(!far){
              for(let k=0;k<5;k++)f.box(m.timberWarm,cx+(k-2)*(bw*.13),beamTop-.30,wallZ+.03,.055,.40,.07);
            }
          }else{
            // Sealed overlapping bay panels (bw + .08 on cloisters eliminates any vertical/soffit light leak in 50.jpg!)
            const baySpan=cloisterInner?bw+.08:bw-colR*1.6;
            f.box(m.timber,cx,.66,wallZ,baySpan,1.32,.22);
            f.box(m.timber,cx,cloisterInner?beamTop-.16:beamTop-.30,wallZ,baySpan,cloisterInner?.96:.68,.22);
            const wh=beamTop-1.96,wy=1.32+wh*.5;
            if(wh>.35){
              f.box(m.timberDark,cx,wy,wallZ-sz*.04,baySpan,wh,.14);
              if(!far){
                const slats=Math.max(4,Math.round((bw-colR*2)/.28));
                for(let k=0;k<slats;k++){
                  const sx=cx+mix(-(bw*.42),(bw*.42),(k+.5)/slats);
                  f.box(m.timberWarm,sx,wy,wallZ+sz*.05,.058,wh-.08,.075);
                }
                if(cloisterInner){
                  // Interior cloister wooden wainscot dado rail, bay stiles & lattice trim facing the walkway (50.jpg right wall!)
                  f.box(m.timberWarm,cx,1.34,wallZ-sz*.11,baySpan-.06,.10,.07);
                  f.box(m.timberWarm,cx,beamTop-.62,wallZ-sz*.11,baySpan-.06,.09,.07);
                  for(let k=0;k<4;k++){
                    const sx=cx+mix(-(bw*.36),(bw*.36),k/3);
                    f.box(m.timberWarm,sx,wy,wallZ-sz*.11,.055,wh-.06,.06);
                  }
                }
              }
            }
          }
        }
      }
      // Open courtyard-facing cloister colonnade handrail (50.jpg left side!)
      if(openColonnade)timberRail(f,-hw,hw,z,0,.86,.45);
      const archY=addDougong?dgBaseY-.12:h-.28;
      f.box(m.timber,0,archY,z,w+colR*2.4,.30,.30);
      f.box(m.timberWarm,0,archY+.20,z,w+colR*2.5,.12,.34);
      if(addDougong)f.box(m.timberDark,0,(archY+h)*.5,z-sz*.32,w-colR,h-archY,.24);
    }

    for(const sx of [-1,1]){
      const x=sx*hw;
      for(let j=1;j<baysZ;j++){
        const z=-hd+j*bd;
        f.col(m.graniteLight,x,.14,z,colR*1.35,.28);
        f.col(m.timber,x,colH*.5+.1,z,colR,colH,colCyl);
      }
      f.box(m.timber,x,h-.28,0,.30,.32,d+colR*2.2);
      if(!cloisterInner){
        const wallM=plasterSides?m.plaster:m.timber;
        f.box(wallM,x-sx*.16,h*.48,0,.22,h-.2,d-colR*2);
        if(!far&&!plasterSides){
          for(let j=0;j<baysZ;j++){
            const cz=-hd+(j+.5)*bd;
            for(let k=0;k<5;k++)f.box(m.timberWarm,x-sx*.04,colH*.56,cz+(k-2)*(bd*.12),.06,colH*.38,.055);
          }
        }
      }
    }
    if(frontRail)timberRail(f,-hw,hw,hd+.95,0,1.02);
  }

  function timberRail(f,x0,x1,z,y,h=1.0,postsPerM=.42){
    const len=Math.abs(x1-x0),n=Math.max(2,Math.round(len*postsPerM)),cx=(x0+x1)*.5;
    f.box(m.timberWarm,cx,y+h,z,len+.12,.11,.13);
    f.box(m.timber,cx,y+h*.52,z,len,.08,.09);
    f.box(m.timberDark,cx,y+.14,z,len,.16,.11);
    for(let i=0;i<=n;i++){
      const x=mix(x0,x1,i/n);
      f.box(m.timberWarm,x,y+h*.52,z,.13,h+.12,.13);
      if(!far)f.col(m.bronzeDark,x,y+h+.14,z,.08,.18,smallCyl);
    }
  }

  // Authentic chunky Tang granite balustrade (尋杖欄杆) with projecting corner-overlapped rails & white-stone lotus buds (49.jpg, 22.jpg!)
  function stoneBalustrade(parent,x0,z0,x1,z1,y,h=.88,withBuds=true){
    const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz);
    if(len<.2)return;
    const yaw=Math.atan2(dx,dz)-PI*.5;
    const f=localFrame(parent,(x0+x1)*.5,y,(z0+z1)*.5,yaw);
    const hl=len*.5,over=withBuds?.36:.06;
    // Chunky rounded granite top handrail projecting past corner posts (轉角出頭榫接, 49.jpg & 22.jpg!)
    f.beam(m.balustrade,v(-hl-over,h,0),v(hl+over,h,0),.115,.115,smallCyl);
    // Projecting mid-rail & thick bottom curb plinth
    f.box(m.balustrade,0,h*.50,0,len+over*1.7,.13,.15);
    f.box(m.graniteDark,0,.13,0,len+.14,.20,.22);
    const n=Math.max(2,Math.round(len/1.75));
    for(let i=0;i<=n;i++){
      const px=mix(-hl,hl,i/n);
      f.box(m.balustrade,px,h*.54,0,.22,h+.16,.22);
      // Carved white-stone lotus-bud finials on corner & major posts (22.jpg, 49.jpg!)
      if(!far&&withBuds&&(i===0||i===n||i%3===0)){
        f.col(m.whiteStone,px,h+.14,0,.115,.08,smallCyl);
        f.col(m.whiteStone,px,h+.24,0,.092,.14,smallCyl);
        f.col(m.gold,px,h+.33,0,.048,.07,smallCyl);
      }
      if(!far&&i<n){
        const mx=mix(-hl,hl,(i+.5)/n);
        f.box(m.balustrade,mx,h*.50,0,.11,h*.70,.11);
      }
    }
  }

  // Crisp cut-granite staircase with smooth sloped granite stringers (斜垂帶) when railMat === m.granite!
  function stairs(parent,cx,zTop,zBot,yTop,yBot,width,stepsN,railMat=m.timberWarm,yaw=0){
    const f=localFrame(parent,cx,0,0,yaw);
    const midZ=(zTop+zBot)*.5,midY=(yTop+yBot)*.5;
    const n=far?Math.min(6,stepsN):stepsN;
    const stepD=Math.abs(zBot-zTop)/n;
    const dir=Math.sign(zBot-zTop);
    for(let i=0;i<n;i++){
      const topY=mix(yTop,yBot,(i+.5)/n);
      const hStep=Math.max(.12,topY-yBot);
      const sz=zTop+dir*(i+.5)*stepD;
      f.box(m.steps,0,yBot+hStep*.5,sz,width,hStep,stepD+.03);
      if(!far){
        f.box(m.graniteDark,0,topY-.035,sz+dir*(stepD*.5+.034),width,.052,.026);
      }
    }
    for(const s of [-1,1]){
      const sx=s*(width*.5+.26);
      const segs=far?2:6;
      for(let j=0;j<segs;j++){
        const tz=mix(zTop,zBot,(j+.5)/segs),ty=mix(yTop,yBot,(j+.5)/segs);
        const hW=Math.max(.2,ty-yBot+.18);
        f.box(m.granite,sx,yBot+hW*.5,tz,.42,hW,Math.abs(zBot-zTop)/segs+.08);
      }
      if(railMat===m.granite){
        // Smooth sloped pierced granite balustrade & continuous stringer coping (57.jpg, 61.jpg, 02.jpg!)
        f.beam(m.graniteLight,v(sx,yTop+.92,zTop),v(sx,yBot+.92,zBot),.44,.22);
        f.beam(m.balustrade,v(sx,yTop+.36,zTop),v(sx,yBot+.36,zBot),.34,.28);
        for(let j=0;j<=segs;j++){
          const tz=mix(zTop,zBot,j/segs),ty=mix(yTop,yBot,j/segs);
          f.box(m.balustrade,sx,ty+.52,tz,.28,.86,.24);
        }
        f.box(m.granite,sx,yTop+.54,zTop,.48,1.08,.48);
        f.box(m.granite,sx,yBot+.54,zBot,.48,1.08,.48);
      }else if(railMat){
        f.beam(railMat,v(sx,yTop+.96,zTop),v(sx,yBot+.96,zBot),.13,.14);
        f.beam(m.timber,v(sx,yTop+.50,zTop),v(sx,yBot+.50,zBot),.10,.11);
        for(const [py,pz] of [[yTop,zTop],[midY,midZ],[yBot,zBot]]){
          f.box(railMat,sx,py+.52,pz,.18,1.12,.18);
          if(!far)f.col(m.bronzeDark,sx,py+1.16,pz,.095,.20,smallCyl);
        }
      }
    }
  }

  // Far-tier lightweight pine helper ONLY (in close tier, close/planting.js renders all HK_PROPS.garden trees & bonsais!)
  function farPine(x,y,z,h=3.6,spread=2.2,withPink=false){
    if(!far)return;
    beam(planting,m.bark,v(x,y,z),v(x+.18,y+h*.72,z-.12),.22,.22,cyl);
    for(let i=0;i<3;i++){
      const ang=i*2.1+(x+z)*.3,rad=i===0?0:spread*(.36+.12*i);
      const py=y+h*(.50+i*.19),rx=spread*(.58-.06*i),ry=.34+.06*i;
      const gm=withPink&&i>=1?m.bougainvillea:greens[(Math.abs(Math.round(x*3+z))+i)%greens.length];
      inst(planting,gm,tuftGeo,x+Math.cos(ang)*rad,py,z+Math.sin(ang)*rad,rx,ry,rx*.88,ang);
    }
  }

  // Carved waisted grey-granite bonsai pedestal (束腰花崗石座) + shallow terracotta bonsai tray (65.jpg, 22.jpg, 05.jpg!)
  function bonsaiPlanterBase(x,y,z,scale=1.0,withPink=false){
    box(arch,m.graniteDark,x,y+.11*scale,z,1.26*scale,.22*scale,1.26*scale);
    box(arch,m.balustrade,x,y+.35*scale,z,.88*scale,.30*scale,.88*scale);
    box(arch,m.granite,x,y+.58*scale,z,1.36*scale,.18*scale,1.36*scale);
    box(arch,m.graniteLight,x,y+.70*scale,z,1.44*scale,.09*scale,1.44*scale);
    // Shallow warm terracotta bonsai tray resting atop the waisted stone pedestal (65.jpg, 43.jpg!)
    box(arch,m.terracotta,x,y+.82*scale,z,1.14*scale,.18*scale,.92*scale);
    box(arch,m.soil,x,y+.92*scale,z,1.04*scale,.05*scale,.82*scale);
    if(far)farPine(x,y+.94*scale,z,1.45*scale,1.15*scale,withPink);
  }

  // =========================================================================
  // LEVEL 0 -> LEVEL 1: GRANITE RETAINING PODIUM & SHAN MEN FORECOURT (Y=0..6.40)
  // South edge terminates cleanly at Z = 79.95 m (flush with Nan Lian Ping Qiao at Z=80.1..80.6, Y=5.34 m)
  // =========================================================================
  const Y_FORE=5.34, Y_L1=6.40, Y_L2=8.80, Y_L3=10.60, Y_L4=11.20;

  // Smoothly feathered ground apron (NO hard-cut slab board or exposed side walls on the map!):
  // Far tier: zero-thickness RGBA vertex-alpha-faded perimeter skirt dissolving into the dark basemap.
  // Close tier: close/street.js dresses all perimeter roads, footpaths & north/west hillside slopes with edge-feathered shaders.
  if(far){
    const gw=96,gd=168,nx=24,nz=36;
    const fg=new T.PlaneGeometry(gw,gd,nx,nz).rotateX(-PI*.5);
    const pos=fg.attributes.position,cols=new Float32Array(pos.count*4);
    const clamp01=x=>Math.max(0,Math.min(1,x));
    const sm=(a,b,x)=>{const t=clamp01((x-a)/(b-a));return t*t*(3-2*t);};
    for(let i=0;i<pos.count;i++){
      const px=pos.getX(i),pz=pos.getZ(i)-4.2;
      pos.setZ(i,pz);
      // Organic wobble on west/north wooded hillside edges + rounded outer corner fade so ZERO rectangular slab shows on map.png!
      const wob=1.8*Math.sin(pz*.11+px*.08)+1.1*Math.cos(pz*.25-px*.15);
      const dx=Math.max(0,Math.max(-37.8-px,px-38.4));
      const dz=Math.max(0,Math.max(-79.2-pz,pz-74.8));
      const dOut=Math.hypot(dx,dz);
      const maxFade=(pz<-78.5||px<-37.8)?7.5+wob:4.6;
      const alpha=1-sm(0.4,maxFade,dOut);
      // Drop gently downward across outer edge so skirt sits flush into dark basemap with zero vertical lip
      pos.setY(i,alpha>.08?.03*alpha:-.03);
      // Wooded dark-olive Axe Hill slope on north/west harmonizing with Nan Lian Garden, dark asphalt slate on east/south
      const isHill=pz<-78.5||px<-37.6;
      const r=isHill?.036:.028,gCol=isHill?.068:.034,bCol=isHill?.024:.040;
      cols[i*4]=r;cols[i*4+1]=gCol;cols[i*4+2]=bCol;cols[i*4+3]=alpha*.86;
    }
    fg.setAttribute("color",new T.BufferAttribute(cols,4));
    fg.computeVertexNormals();
    const farGroundMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,metalness:0,transparent:true,depthWrite:false});
    const fm=mesh(ground,farGroundMat,fg,false);
    fm.renderOrder=-2;
  }

  // Front forecourt deck meeting Ping Qiao at Z = 79.95, Y = 5.34 m — extends cleanly back to Z = 65.0 (seals ±10, 66.7 holes & embeds -0.18 m below Y=0!)
  box(arch,m.granite,0,(Y_FORE-.23)*.5,72.475,26.0,Y_FORE+.13,14.95);
  box(arch,m.paving,0,Y_FORE-.015,72.475,25.9,.05,14.90);
  box(arch,m.axisStrip,0,Y_FORE+.025,73.7,5.2,.03,12.4);
  for(const s of [-1,1]){
    if(s>0){
      // East Fung Tak Road retaining wall extending solidly back to Level 1 (Z = 65.0..74.8, embedded -0.18 m below Y=0!)
      box(arch,m.granite,25.5,(Y_FORE*.88-.23)*.5,69.9,25.0,Y_FORE*.88+.13,9.8);
      box(arch,m.graniteLight,25.5,Y_FORE*.89,69.9,25.4,.24,10.1);
      box(arch,m.graniteLight,25.5,Y_FORE*.48,74.85,25.2,.24,.20);
      stoneBalustrade(arch,13.4,74.6,37.6,74.6,Y_FORE*.90,.78,false);
    }else{
      // West Fung Tak Road retaining wall split cleanly around the Ping Qiao west-flank stair stairwell (ZERO z-fighting at Z=74.8 & ZERO gap at Z=65!)
      box(arch,m.granite,-28.4,(Y_FORE*.88-.23)*.5,69.9,19.2,Y_FORE*.88+.13,9.8);
      box(arch,m.graniteLight,-28.4,Y_FORE*.89,69.9,19.6,.24,10.1);
      box(arch,m.graniteLight,-28.4,Y_FORE*.48,74.85,19.4,.24,.20);
      // Solid granite terrace infill behind the Ping Qiao west stair landing (X = -18.8..-13.0, Z = 65.0..69.8)
      box(arch,m.granite,-15.9,(Y_FORE*.88-.23)*.5,67.4,5.8,Y_FORE*.88+.13,4.8);
      box(arch,m.graniteLight,-15.9,Y_FORE*.89,67.4,6.0,.24,5.0);
      stoneBalustrade(arch,-19.0,74.6,-37.6,74.6,Y_FORE*.90,.78,false);
    }
    stoneBalustrade(arch,s*12.7,65.4,s*12.7,79.6,Y_FORE,.92,false);
    // Forecourt waisted grey-granite planter beds flanking central walkway (64.jpg, 51.jpg)
    for(const pz of [70.4,74.8,78.2]){
      box(arch,m.graniteDark,s*5.2,Y_FORE+.12,pz,2.78,.24,2.58);
      box(arch,m.granite,s*5.2,Y_FORE+.44,pz,2.56,.44,2.36);
      box(arch,m.graniteLight,s*5.2,Y_FORE+.72,pz,2.84,.14,2.64);
      if(far)farPine(s*5.2,Y_FORE+.80,pz,2.35,1.42,false);
    }
    // Forecourt entrance granite lantern pillars (66.jpg)
    box(arch,m.granite,s*12.7,Y_FORE+1.15,79.3,1.25,2.30,1.25);
    box(arch,m.graniteLight,s*12.7,Y_FORE+2.32,79.3,1.38,.14,1.38);
    if(far)col(arch,m.bronze,s*12.7,Y_FORE+2.74,79.3,.32,.86,smallCyl);
  }
  // Authentic Ping Qiao west-flank sloped granite-balustraded street staircase descending along bridge abutment (61.jpg, 57.jpg!)
  box(arch,m.granite,-16.2,(Y_FORE-.23)*.5,71.4,6.4,Y_FORE+.13,3.2);
  box(arch,m.paving,-16.2,Y_FORE-.015,71.4,6.2,.05,3.0);
  stairs(arch,-16.2,72.9,77.3,Y_FORE,.14,4.2,14,m.granite);

  // Photo-verified "蓮園" carved wooden board on left entrance granite pillar (66.jpg)
  closeQueue.plaques.push({x:-12.7,y:Y_FORE+1.18,z:79.96,yaw:0,w:.88,h:1.48,text:"蓮園",vertical:false,reverse:false,bg:"#9c8365",ink:"#221b14",kind:"woodBoard"});
  // Photo-verified "平橋" carved granite stele grounded on right forecourt granite planter (64.jpg)
  box(arch,m.graniteDark,3.82,Y_FORE+.78,78.65,.54,.16,.38);
  closeQueue.plaques.push({x:3.82,y:Y_FORE+1.26,z:78.65,yaw:0,w:.42,h:.88,text:"平橋",vertical:true,reverse:false,bg:"#948c7e",ink:"#26231e",kind:"stoneStele"});

  // Central 7-step granite stair climbing from Forecourt (Y=5.34) to Shan Men threshold (Y=6.40)
  stairs(arch,0,64.8,67.7,Y_L1,Y_FORE,5.8,7,m.timberWarm);
  // Iconic glossy dark Taihu scholar rock on low recessed granite pedestal, cleanly clear of left stair railing (66.jpg!)
  box(arch,m.graniteDark,-5.25,Y_FORE+.16,65.1,1.65,.32,1.15);
  box(arch,m.graniteLight,-5.25,Y_FORE+.34,65.1,1.76,.08,1.26);
  if(far)inst(arch,m.rockPurple,rockGeo,-5.25,Y_FORE+1.18,65.1,.72,1.15,.54,.3);

  // =========================================================================
  // LEVEL 1: LOTUS POND COURTYARD (蓮池院, Y = 6.40 m, Z = 18.0 .. 65.2 m)
  // =========================================================================
  const subH=Y_L1-.65;
  box(arch,m.granite,0,subH*.5,41.6,70.0,subH,47.2);
  box(arch,m.graniteLight,0,Y_L1-.08,65.31,70.4,.24,.22);
  for(const s of [-1,1])box(arch,m.graniteLight,s*35.14,Y_L1-.08,41.6,.22,.24,47.4);

  const walkH=.65, walkY=subH+walkH*.5;
  box(arch,m.paving,-.1,walkY,41.6,9.6,walkH,47.2);
  box(arch,m.axisStrip,-.1,Y_L1+.022,41.6,1.42,.034,44.4);
  box(arch,m.paving,0,walkY,41.5,70.0,walkH,5.4);
  box(arch,m.axisStrip,0,Y_L1+.022,41.5,58.0,.034,1.22);
  box(arch,m.paving,0,walkY,23.9,70.0,walkH,11.8);
  box(arch,m.paving,0,walkY,59.25,70.0,walkH,11.9);
  box(arch,m.paving,-27.1,walkY,41.6,15.8,walkH,47.2);
  box(arch,m.paving,26.95,walkY,41.6,16.1,walkH,47.2);

  // Four Symmetrical Sunken Lotus Ponds (exact OSM bounds!)
  const ponds=[
    {x0:-19.2,x1:-4.9,z0:29.8,z1:38.8},
    {x0:4.7, x1:18.9,z0:29.9,z1:38.8},
    {x0:-19.4,x1:-5.1,z0:44.2,z1:53.3},
    {x0:4.8, x1:18.8,z0:44.4,z1:53.3},
  ];
  const waterY=Y_L1-.18;
  for(const pd of ponds){
    const cx=(pd.x0+pd.x1)*.5,cz=(pd.z0+pd.z1)*.5,pw=pd.x1-pd.x0,pdh=pd.z1-pd.z0;
    box(arch,m.waterBed,cx,subH+.06,cz,pw-.1,.12,pdh-.1);
    box(arch,m.water,cx,waterY,cz,pw-.15,.05,pdh-.15);
    box(arch,m.granite,cx,Y_L1+.06,pd.z0,pw+.48,.26,.46);
    box(arch,m.granite,cx,Y_L1+.06,pd.z1,pw+.48,.26,.46);
    box(arch,m.granite,pd.x0,Y_L1+.06,cz,.46,.26,pdh+.48);
    box(arch,m.granite,pd.x1,Y_L1+.06,cz,.46,.26,pdh+.48);
    stoneBalustrade(arch,pd.x0,pd.z0,pd.x1,pd.z0,Y_L1+.19,.86,true);
    stoneBalustrade(arch,pd.x0,pd.z1,pd.x1,pd.z1,Y_L1+.19,.86,true);
    stoneBalustrade(arch,pd.x0,pd.z0,pd.x0,pd.z1,Y_L1+.19,.86,true);
    stoneBalustrade(arch,pd.x1,pd.z0,pd.x1,pd.z1,Y_L1+.19,.86,true);
    if(!far){
      closeQueue.lotusPonds.push({x0:pd.x0,x1:pd.x1,z0:pd.z0,z1:pd.z1,y:waterY+.03});
      const innerX=cx<0?pd.x1-.22:pd.x0+.22;
      const spoutYaw=cx<0?-PI*.5:PI*.5;
      closeQueue.spouts.push({x:innerX,y:Y_L1-.02,z:cz-2.1,yaw:spoutYaw});
      closeQueue.spouts.push({x:innerX,y:Y_L1-.02,z:cz+2.1,yaw:spoutYaw});
      const innerZ=cz<41.5?pd.z1-.22:pd.z0+.22;
      closeQueue.spouts.push({x:cx+(cx<0?2.6:-2.6),y:Y_L1-.02,z:innerZ,yaw:cz<41.5?PI:0});
    }
  }

  for(const [bx,bz,sc,pink] of [
    [-4.2,53.6,1.08,false],[4.2,53.6,1.08,false],
    [-4.2,44.4,1.04,true],[4.2,44.4,1.04,true],
    [-4.2,38.4,1.02,false],[4.2,38.4,1.02,false],
    [-4.2,29.6,1.12,true],[4.2,29.6,1.12,true],
    [-10.8,40.1,.96,false],[10.8,40.1,.96,false],
    [-10.8,42.9,.96,false],[10.8,42.9,.96,false],
    [-20.6,34.3,1.04,false],[20.6,34.3,1.04,false],
    [-20.6,48.8,1.04,false],[20.6,48.8,1.04,false],
  ]){
    bonsaiPlanterBase(bx,Y_L1,bz,sc,pink);
  }

  // Central Bronze Tang Eternal Lantern (長明燈) on stepped white marble octagonal base (65.jpg, 43.jpg)
  col(arch,m.whiteStone,0,Y_L1+.12,41.5,.92,.24,smallCyl);
  if(far){
    col(arch,m.bronze,0,Y_L1+1.4,41.5,.24,2.4);
    col(arch,m.bronze,0,Y_L1+2.7,41.5,.66,.40);
  }
  // Subtle translucent inner lamp core recessed inside the Blender pierced bronze lattice chamber!
  closeQueue.lanternGlows.push({x:0,y:Y_L1+2.42,z:41.5,r:.26,h:.56});

  // Twin Carved White Stone Pagoda Lanterns (白石燈籠)
  for(const s of [-1,1]){
    if(far){
      col(arch,m.whiteStone,s*7.8,Y_L1+1.8,25.0,.34,3.6);
      box(arch,m.whiteStone,s*7.8,Y_L1+3.2,25.0,1.15,.30,1.15);
    }
    closeQueue.lanternGlows.push({x:s*7.8,y:Y_L1+2.80,z:25.0,r:.20,h:.36});
  }

  // SHAN MEN (山門 — prouder single-eave xieshan hip-and-gable gate, 64.jpg!)
  const shanF=localFrame(arch,0,Y_L1,61.5,0);
  shanF.box(m.darkSlate,0,.045,0,15.4,.09,7.6);
  timberHallBody(shanF,14.8,6.8,4.78,3,2,{openBays:[1],openBack:true,colR:.23,dougongScale:.86});
  tangRoof(shanF,18.6,10.6,4.94,3.30,{kind:"xieshan",ridgeRatio:.56,flare:.48});
  closeQueue.plaques.push({x:0,y:Y_L1+3.78,z:65.12,yaw:0,w:2.35,h:.96,text:"山門",vertical:false,reverse:true,bg:"#18191b",ink:"#e8be56"});

  for(const s of [-1,1]){
    // Terminate South Cloister cleanly at East/West Cloister inner colonnade line (X = ±27.0) — zero column slicing across East/West corridor!
    const sf=localFrame(arch,s*17.3,Y_L1,61.5,0);
    timberHallBody(sf,19.4,5.0,3.25,5,1,{openBays:[],colR:.17,addDougong:false,cloisterInner:true});
    tangRoof(sf,20.6,7.0,3.35,1.65,{kind:"xuanshan",flare:.22,rafters:false,cloisterCeiling:true});
  }

  // WEST GATE (西門) & EAST GATE (東門) + Covered Corridors + North Projecting Open Pavilions + Exterior Granite Stairs (02.jpg, 22.jpg!)
  for(const s of [-1,1]){
    const gf=localFrame(arch,s*29.5,Y_L1,41.5,s*PI*.5);
    timberHallBody(gf,12.0,6.2,4.18,3,2,{openBays:[1],openBack:true,colR:.20,dougongScale:.76});
    tangRoof(gf,15.2,9.2,4.32,2.48,{kind:"xieshan",ridgeRatio:.56,flare:.38});
    closeQueue.plaques.push({x:s*32.82,y:Y_L1+3.35,z:41.5,yaw:s*PI*.5,w:1.90,h:.78,
      text:s<0?"西門":"東門",vertical:false,reverse:true,bg:"#18191b",ink:"#e8be56"});
    // Exterior granite terrace landing + smooth sloped stringer staircase (斜垂帶, 02.jpg, 03.jpg!) + solid terraced planter walls
    box(arch,m.granite,s*36.2,(Y_L1-.05)*.5,41.5,3.2,Y_L1-.05,8.8);
    box(arch,m.paving,s*36.2,Y_L1-.015,41.5,3.0,.05,8.6);
    for(const dz of [-7.2,7.2]){
      box(arch,m.granite,s*37.4,1.10,41.5+dz,4.8,2.20,7.2);
      box(arch,m.graniteLight,s*37.4,2.24,41.5+dz,5.0,.14,7.4);
    }
    {
      const stF=localFrame(arch,s*37.6,0,41.5,s*PI*.5);
      const nSt=far?6:14,stW=4.2,z0=0,z1=4.8;
      for(let i=0;i<nSt;i++){
        const ty=mix(Y_L1,.14,(i+.5)/nSt),hs=Math.max(.14,ty-.14),sz=mix(z0,z1,(i+.5)/nSt),sd=(z1-z0)/nSt;
        stF.box(m.steps,0,.14+hs*.5,sz,stW,hs,sd+.04);
      }
      // Smooth continuous sloped granite stringers (斜垂帶, 02.jpg, 03.jpg — ZERO jagged stepped walls!)
      for(const ss of [-1,1]){
        const sx=ss*(stW*.5+.30);
        for(let j=0;j<(far?2:5);j++){
          const tz=mix(z0,z1,(j+.5)/(far?2:5)),ty=mix(Y_L1,.14,(j+.5)/(far?2:5));
          const hw=Math.max(.2,ty-.14);
          stF.box(m.granite,sx,.14+hw*.5,tz,.48,hw,(z1-z0)/(far?2:5)+.06);
        }
        stF.beam(m.graniteLight,v(sx,Y_L1+.52,z0),v(sx,.66,z1),.54,.54);
        stF.beam(m.balustrade,v(sx,Y_L1+.24,z0),v(sx,.38,z1),.36,.36);
        stF.box(m.graniteLight,sx,Y_L1+.46,z0,.56,.88,.56);
        stF.box(m.graniteLight,sx,.54,z1,.56,.82,.56);
      }
    }
    for(const [cz,cw,rw] of [[28.2,15.0,15.8],[55.8,17.0,18.4]]){
      const cf=localFrame(arch,s*29.5,Y_L1,cz,s*PI*.5);
      timberHallBody(cf,cw,4.8,3.20,5,1,{openBays:[],colR:.17,addDougong:false,cloisterInner:true});
      tangRoof(cf,rw,6.8,3.30,1.60,{kind:"xuanshan",flare:.20,rafters:false,cloisterCeiling:true});
    }
    // Authentic East & West Lotus-Pond Open Pavilions with stout columns, exposed Tang roof-truss gables & enclosed rear stone/timber wall (22.jpg, 43.jpg!)
    const wingF=localFrame(arch,s*23.5,Y_L1,20.0,0);
    wingF.box(m.graniteLight,0,.18,0,10.6,.36,8.8);
    // Enclosed rear corridor timber screen & granite plinth wall backing the pavilion (22.jpg, 43.jpg)
    wingF.box(m.granite,0,1.25,-3.8,10.4,2.50,.50);
    wingF.box(m.timberDark,0,2.85,-3.6,10.2,2.10,.22);
    wingF.box(m.timber,0,3.82,-3.6,10.4,.28,.30);
    for(const wx of [-4.4,0,4.4])for(const wz of [-3.4,3.4]){
      wingF.col(m.graniteLight,wx,.44,wz,.32,.24);
      wingF.col(m.timber,wx,2.22,wz,.25,3.55,colCyl);
    }
    wingF.box(m.timber,0,3.78,3.4,9.6,.34,.32);
    wingF.box(m.timberWarm,0,3.52,3.4,9.2,.14,.28);
    wingF.box(m.timber,0,3.78,-3.4,9.6,.34,.32);
    for(const wx of [-4.4,4.4])wingF.box(m.timber,wx,3.78,0,.32,.34,7.2);
    const wingRoof=localFrame(arch,s*23.5,Y_L1,20.0,PI*.5);
    tangRoof(wingRoof,10.2,12.0,3.96,2.55,{kind:"xuanshan",flare:.36,openGableTruss:true});
  }

  // =========================================================================
  // LEVEL 2: MAIN TERRACE, HALL OF CELESTIAL KINGS (天王殿), BELL & DRUM TOWERS (Y = 8.80 m)
  // =========================================================================
  box(arch,m.granite,0,(Y_L2-.05)*.5,-3.2,74.0,Y_L2-.05,43.0);
  // Split Level 2 south coping around the central 16-step Tianwangdian staircase (X = -3.5..+3.5) so coping never overlaps stair treads!
  for(const s of [-1,1])box(arch,m.graniteLight,s*20.35,Y_L2-.09,18.28,33.7,.26,.44);
  for(const s of [-1,1])box(arch,m.graniteLight,s*37.12,Y_L2-.09,-3.2,.24,.26,43.2);
  box(arch,m.paving,0,Y_L2-.015,-3.2,73.4,.05,42.4);
  box(arch,m.axisStrip,0,Y_L2+.025,-9.5,1.55,.03,32.0);
  timberRail(localFrame(arch,0,Y_L2,17.85,0),-19.5,-3.7,0,0,1.02);
  timberRail(localFrame(arch,0,Y_L2,17.85,0),3.7,19.5,0,0,1.02);

  // 16-step grand central granite staircase climbing from Lotus Pond Courtyard (6.40) to Tianwangdian (8.80)
  stairs(arch,0,18.0,25.6,Y_L2,Y_L1,6.6,16,m.timberWarm);

  // HALL OF CELESTIAL KINGS (天王殿, OSM 19.2 × 17.8 m at Z = 9.0 m) — authentic 3-tier stacked eaves (44.jpg, 65.jpg!)
  const twF=localFrame(arch,0,Y_L2,9.0,0);
  twF.box(m.graniteLight,0,.15,0,19.2,.30,16.6);
  // Dark honed sanctuary floor inside Tianwangdian (44.jpg — eliminates glaring pale-grey floor!)
  twF.box(m.sanctuaryFloor,0,.32,0,17.8,.06,15.6);
  timberHallBody(twF,18.4,15.6,4.88,5,4,{openBays:[2],openBack:true,colR:.26,dougongScale:.88});
  if(far){
    twF.box(m.timberDark,0,2.15,-1.5,5.8,3.6,.35);
    twF.box(m.gold,0,2.05,-1.1,1.65,2.2,.65);
  }
  tangRoof(twF,22.6,19.2,5.02,2.45,{kind:"xieshan",ridgeRatio:.62,flare:.46});

  // Elevated South Entrance Portico (抱廈) — stands cleanly ABOVE flanking corridors (ridge Y_L2+6.44 vs corridors Y_L2+4.76)
  // AND gives 苑淨蓮志 plaque > 0.5 m unobstructed headroom (Findings #4 & #5 — 44.jpg, 65.jpg!)
  const porF=localFrame(arch,0,Y_L2,16.4,0);
  porF.box(m.sanctuaryFloor,0,.04,0.4,7.4,.08,4.6);
  for(const sx of [-1,1]){
    porF.col(m.graniteLight,sx*2.65,.20,1.7,.34,.30);
    porF.col(m.timber,sx*2.65,2.38,1.7,.25,4.55,colCyl);
    if(!far){
      const wp=porF.pt(sx*2.65,3.96,1.7);
      closeQueue.dougongs.push({x:wp.x,y:wp.y,z:wp.z,yaw:0,scale:.78});
    }
  }
  porF.box(m.timber,0,4.62,1.7,6.2,.32,.30);
  porF.box(m.timberWarm,0,4.80,1.7,6.4,.12,.34);
  tangRoof(porF,9.2,4.8,4.92,1.52,{kind:"xieshan",ridgeRatio:.54,flare:.40});
  // Photo-verified "志蓮淨苑" horizontal RTL plaque hung cleanly in full view under portico lintel (65.jpg, 44.jpg!)
  closeQueue.plaques.push({x:0,y:Y_L2+4.08,z:18.04,yaw:0,w:2.32,h:.66,text:"志蓮淨苑",vertical:false,reverse:true,bg:"#18191b",ink:"#ecc25c"});

  // Upper 3-bay clerestory of Tianwangdian (上檐三間) seated cleanly above portico ridge
  const twUp=localFrame(arch,0,Y_L2+6.20,9.0,0);
  timberHallBody(twUp,11.6,9.4,2.90,3,2,{openBays:[],colR:.23,dougongScale:1.05});
  tangRoof(twUp,18.8,14.6,3.06,4.15,{kind:"xieshan",ridgeRatio:.54,flare:.68,chiwenScale:1.58,addBells:true});
  closeQueue.plaques.push({x:0,y:Y_L2+7.80,z:14.32,yaw:0,w:1.06,h:1.92,text:"天王殿",vertical:true,reverse:false,bg:"#18191b",ink:"#edc460"});

  // Lowered flanking connecting corridors (ridge Y_L2+4.76 — cleanly below portico eave Y_L2+4.92, zero collision!)
  for(const s of [-1,1]){
    const cf=localFrame(arch,s*13.8,Y_L2,9.2,0);
    timberHallBody(cf,8.8,6.6,3.28,3,2,{openBays:[],colR:.20,addDougong:false});
    tangRoof(cf,9.4,8.6,3.38,1.38,{kind:"xuanshan",flare:.22,rafters:false});
  }

  // DRUM TOWER (鼓樓, West) & BELL TOWER (鐘樓, East)
  for(const s of [-1,1]){
    const tf=localFrame(arch,s*23.6,Y_L2,2.5,0);
    timberHallBody(tf,12.2,8.4,4.15,3,2,{openBays:[],colR:.22,dougongScale:.78});
    tangRoof(tf,14.6,10.8,4.30,1.82,{kind:"xieshan",ridgeRatio:.54,flare:.34});
    const upT=localFrame(arch,s*23.6,Y_L2+5.30,2.5,0);
    upT.box(m.timberDark,0,-.15,0,8.2,.32,8.2);
    timberRail(upT,-3.9,3.9,3.9,0,1.02,.6);
    timberRail(upT,-3.9,3.9,-3.9,0,1.02,.6);
    const upSideL=localFrame(arch,s*23.6,Y_L2+5.30,2.5,PI*.5);
    timberRail(upSideL,-3.9,3.9,3.9,0,1.02,.6);
    timberRail(upSideL,-3.9,3.9,-3.9,0,1.02,.6);
    timberHallBody(upT,6.2,6.2,3.05,1,1,{openBays:[],colR:.20,dougongScale:.88});
    tangRoof(upT,11.4,11.4,3.20,2.85,{kind:"cuanjian",flare:.58,baodingScale:1.18,addBells:true});
    closeQueue.plaques.push({x:s*23.6,y:Y_L2+6.95,z:5.98,yaw:0,w:.92,h:1.68,
      text:s<0?"鼓樓":"鐘樓",vertical:true,reverse:false,bg:"#18191b",ink:"#ecc25c"});
  }

  // =========================================================================
  // SECOND COURTYARD (中庭, Y = 8.80 m, Z = -24.5 .. 0.0 m)
  // =========================================================================
  col(arch,m.darkSlate,0,Y_L2+.045,-10.5,2.75,.09,smallCyl);
  col(arch,m.whiteStone,0,Y_L2+.21,-10.5,1.08,.30,smallCyl);
  if(far)col(arch,m.bronze,0,Y_L2+1.4,-10.5,.68,2.2);
  // Warm golden finial orb crowning the open lotus calyx of the courtyard bronze censer (19.jpg!)
  closeQueue.lanternGlows.push({x:0,y:Y_L2+3.02,z:-10.5,r:.20,h:.24,isCenserOrb:true});

  // 4 Granite-curbed mondo-grass courtyard beds
  for(const sx of [-1,1])for(const [z0,z1] of [[-17.2,-12.8],[-8.2,-2.6]]){
    const cx=sx*8.6,cz=(z0+z1)*.5,bw=9.2,bd=z1-z0;
    box(arch,m.granite,cx,Y_L2+.16,cz,bw+.35,.32,bd+.35);
    if(far){
      box(planting,m.moss,cx,Y_L2+.32,cz,bw,.18,bd);
      const isSouth=z0>-10;
      farPine(cx+sx*.4,Y_L2+(isSouth?.95:.52),cz+.2,isSouth?2.4:2.8,isSouth?2.0:1.7,false);
      farPine(cx-sx*2.2,Y_L2+(isSouth?.65:.42),cz-.9,isSouth?1.8:2.1,1.35,false);
      if(isSouth)farPine(cx+sx*2.6,Y_L2+.55,cz-1.1,2.6,1.55,false);
    }
  }

  // Twin tall slender tapering wooden banner flagpoles (幢竿) with granite clamping pedestals (夾杆石) — ZERO chunky T-bar! (19.jpg, 23.jpg, 42.jpg, 43.jpg)
  for(const s of [-1,1]){
    const fx=s*10.5,fz=-3.2;
    box(arch,m.graniteDark,fx,Y_L2+.18,fz,1.12,.36,1.12);
    box(arch,m.graniteLight,fx,Y_L2+.40,fz,.96,.12,.96);
    // Twin granite clamping cheek stones gripping the pole base (夾杆石)
    box(arch,m.balustrade,fx-.26,Y_L2+1.28,fz,.20,1.72,.66);
    box(arch,m.balustrade,fx+.26,Y_L2+1.28,fz,.20,1.72,.66);
    box(arch,m.graniteLight,fx,Y_L2+2.18,fz,.76,.12,.70);
    // Tall slender gently tapering dark-espresso shaft soaring cleanly above Tianwangdian roof (Y = 8.8..25.6 m)
    col(arch,m.timber,fx,Y_L2+8.55,fz,.145,16.5,flagCyl);
    // Delicate bronze collar & tiny finial ball at very tip (no wide horizontal bar!)
    col(arch,m.bronze,fx,Y_L2+16.86,fz,.115,.22,smallCyl);
    col(arch,m.gold,fx,Y_L2+17.04,fz,.095,.18,smallCyl);
  }

  // HALL OF GUANYIN (觀音殿, West) & HALL OF MEDICINE BUDDHA (藥師殿, East) — real recessed interior cavity (42.jpg!)
  // Seal the west side-terrace recess north of Guanyin Hall (X = -37.3..-21.7, Z = -33.6..-24.4) flush at Level 2 (ZERO background hole from west/top!)
  box(arch,m.granite,-29.5,(Y_L2-.05)*.5,-29.0,15.6,Y_L2-.05,9.2);
  box(arch,m.graniteLight,-37.38,Y_L2-.09,-29.0,.24,.26,9.4);
  box(arch,m.graniteLight,-37.35,Y_L2*.48,-29.0,.22,.22,9.3);
  box(arch,m.paving,-29.5,Y_L2-.015,-29.0,15.2,.05,9.0);
  stoneBalustrade(arch,-37.0,-33.2,-37.0,-24.6,Y_L2,.82,false);
  for(const s of [-1,1]){
    const shF=localFrame(arch,s*24.1,Y_L2+.75,-11.8,-s*PI*.5);
    shF.box(m.granite,0,-.405,0,20.2,.71,16.2);
    shF.box(m.graniteLight,0,-.04,0,20.6,.12,16.6);
    shF.box(m.sanctuaryFloor,0,.04,0,17.8,.04,13.2);
    timberHallBody(shF,18.2,13.6,4.85,5,3,{openBays:[2],colR:.24,dougongScale:.88,curtainDoors:true,deepOpen:!far});
    // Recessed dark-timber sanctuary interior behind central doorway (replaces flat black box!)
    if(!far){
      shF.box(m.timberDark,0,2.1,-3.8,6.8,4.0,.30);
      shF.box(m.doorShadow,-3.2,2.1,.8,.24,4.0,9.2);
      shF.box(m.doorShadow,3.2,2.1,.8,.24,4.0,9.2);
      shF.box(m.timber,0,.55,-1.8,3.6,1.0,1.1);
      shF.col(m.gold,0,1.75,-2.2,.46,1.35,smallCyl);
    }
    tangRoof(shF,22.4,18.2,5.02,3.45,{kind:"xieshan",ridgeRatio:.58,flare:.46});
    const stepX=s*(24.1-9.45);
    box(arch,m.steps,stepX,Y_L2+.36,-11.8,2.2,.72,4.8);
    if(s<0){
      closeQueue.plaques.push({x:s*(24.1-7.08),y:Y_L2+4.22,z:-11.8,yaw:-s*PI*.5,w:.92,h:1.72,
        text:"觀音殿",vertical:true,reverse:false,bg:"#18191b",ink:"#ecc25c"});
    }else{
      closeQueue.plaques.push({x:s*(24.1-7.08),y:Y_L2+4.22,z:-11.8,yaw:-s*PI*.5,w:.92,h:1.72,
        text:"",vertical:true,reverse:false,bg:"#18191b",ink:"#ecc25c",blank:true});
    }
  }

  // =========================================================================
  // LEVEL 3: HALL OF SAKYAMUNI (大雄殿, Y = 10.60 m) — SINGLE-EAVE WUDIAN HIP ROOF (單檐廡殿頂)
  // =========================================================================
  box(arch,m.granite,0,(Y_L3-.08)*.5,-38.0,44.0,Y_L3-.08,33.0);
  box(arch,m.graniteLight,0,Y_L3-.15,-38.0,44.6,.24,33.6);
  box(arch,m.paving,0,Y_L3-.005,-38.0,43.6,.04,32.6);
  timberRail(localFrame(arch,0,Y_L3,-21.75,0),-21.5,-4.2,0,0,1.02);
  timberRail(localFrame(arch,0,Y_L3,-21.75,0),4.2,21.5,0,0,1.02);
  stairs(arch,0,-21.6,-17.8,Y_L3,Y_L2,7.8,11,m.timberWarm);

  const mhF=localFrame(arch,0,Y_L3,-36.9,0);
  mhF.box(m.graniteLight,0,.20,0,32.8,.40,22.4);
  timberHallBody(mhF,30.6,20.2,6.55,5,4,{openBays:[1,2,3],colR:.31,dougongScale:1.18,curtainDoors:true,deepOpen:!far});
  if(far){
    mhF.box(m.interiorGlow,0,3.2,-3.2,8.5,4.2,.5);
    mhF.box(m.gold,0,2.8,-2.6,2.4,3.4,1.2);
  }
  tangRoof(mhF,36.8,26.8,6.72,6.45,{kind:"wudian",ridgeRatio:.54,flare:.78,chiwenScale:1.92,addBells:true});
  // Moved UP right beneath central dougong tier & cleanly IN FRONT of central bracket (zero clipping, 20.jpg, 42.jpg!)
  closeQueue.plaques.push({x:0,y:Y_L3+5.26,z:-25.82,yaw:0,w:3.55,h:1.24,text:"大雄殿",vertical:false,reverse:true,bg:"#161719",ink:"#efc862"});

  for(const s of [-1,1]){
    const linkF=localFrame(arch,s*21.8,Y_L2,-28.5,s*PI*.5);
    timberHallBody(linkF,14.0,4.6,3.45,4,1,{openBays:[],colR:.18,addDougong:false});
    tangRoof(linkF,15.0,6.6,3.55,1.65,{kind:"xuanshan",flare:.22,rafters:false});
  }

  // =========================================================================
  // LEVEL 4: THIRD COURTYARD — SCRIPTURE LIBRARY (藏經樓), NIAN FO TANG, PU TONG TA, DORMITORY
  // Trimmed east edge to X = +38.0 m so Chi Lin Drive brick footpath & kerb run uninterrupted along +X!
  // Horizontal stringcourses & stepped base planters break up tall north/east cliffs (Findings #16, #19, #20!)
  // =========================================================================
  box(arch,m.granite,0,(Y_L4-.05)*.5,-63.5,76.0,Y_L4-.05,31.0);
  box(arch,m.graniteLight,0,Y_L4-.09,-79.12,76.4,.28,.24);
  box(arch,m.graniteLight,0,Y_L4*.66,-79.08,76.3,.22,.24);
  box(arch,m.graniteLight,0,Y_L4*.34,-79.08,76.3,.22,.24);
  // Stepped low granite planter trough along north cliff foot with raised lush mondo-grass planting bank visible from 30° street & near views (F[25]!)
  box(arch,m.granite,0,1.08,-79.9,74.0,2.16,1.6);
  box(arch,m.graniteLight,0,2.28,-80.66,74.4,.24,.24);
  for(const s of [-1,1])box(arch,m.graniteLight,s*37.06,2.28,-79.9,.26,.24,1.72);
  box(arch,m.soil,0,2.24,-79.88,73.6,.12,1.34);
  box(arch,m.moss,0,2.40,-79.92,73.5,.22,1.28);
  box(arch,m.paving,0,Y_L4-.015,-63.5,75.0,.05,30.0);

  const libF=localFrame(arch,0,Y_L4,-68.3,0);
  timberHallBody(libF,32.0,14.2,4.25,7,3,{openBays:[3],colR:.23,plasterSides:true,dougongScale:.84});
  const libUp=localFrame(arch,0,Y_L4+4.25,-68.3,0);
  timberHallBody(libUp,30.4,13.2,3.40,7,3,{openBays:[],colR:.20,plasterAll:true,addDougong:false});
  tangRoof(libUp,36.2,17.8,3.48,3.85,{kind:"xieshan",ridgeRatio:.64,flare:.48});

  for(const [cz,w,d,h] of [[-41.6,15.6,15.6,4.8],[-60.8,15.6,11.6,5.2]]){
    const wf=localFrame(arch,-29.6,Y_L3,cz,0);
    wf.box(m.granite,0,-(Y_L3+.05)*.5,0,w+1.2,Y_L3-.05,d+1.4);
    wf.box(m.graniteLight,0,-.12,0,w+1.6,.26,d+1.8);
    wf.box(m.graniteLight,0,-Y_L3*.48,0,w+1.5,.22,d+1.6);
    timberHallBody(wf,w-1.2,d-1.2,h,4,3,{openBays:[],colR:.20,plasterAll:true,addDougong:false});
    tangRoof(wf,w+1.6,d+1.6,h+.12,2.85,{kind:"xieshan",ridgeRatio:.58,flare:.34});
  }

  // East Dormitory aligned cleanly to east podium line X = +38.0 m (exposing full Chi Lin Drive brick walk & kerb!)
  const dmF=localFrame(arch,30.2,Y_L3,-45.3,PI*.5);
  dmF.box(m.granite,0,-(Y_L3+.05)*.5,0,43.0,Y_L3-.05,15.6);
  dmF.box(m.graniteLight,0,-.12,0,43.4,.26,16.0);
  dmF.box(m.graniteLight,0,-Y_L3*.36,0,43.3,.22,15.9);
  dmF.box(m.graniteLight,0,-Y_L3*.68,0,43.3,.22,15.9);
  timberHallBody(dmF,40.0,13.6,6.6,9,3,{openBays:[],colR:.21,plasterAll:true,addDougong:false});
  tangRoof(dmF,44.0,17.6,6.72,3.45,{kind:"xieshan",ridgeRatio:.66,flare:.38});

  // Mature Hong Kong perimeter banyan/shade trees (HK_PROPS.tree supports BOTH map & close tiers! 40.jpg, 47.jpg, 61.jpg)
  if(window.HK_PROPS?.tree){
    for(const [bx,by,bz,bh,bsp,sd] of [
      [-40.5,0.14,72.5,11.5,14.5,19981],
      [41.0,0.14,72.0,10.8,13.8,19982],
    ]){
      const tr=window.HK_PROPS.tree({species:"banyan",height:bh,spread:bsp,aerialRoots:.45,seed:sd},detail);
      tr.position.set(bx,by,bz);
      planting.add(tr);
    }
  }

  // Far-tier lightweight perimeter pines
  if(far){
    for(const [tx,ty,tz,th,ts] of [
      [-38,Y_L1,55,4.8,2.9],[-38,Y_L1,46,5.2,3.1],[-38,Y_L1,34,4.6,2.8],[-39,Y_L2,16,5.6,3.2],
      [-41,Y_L2,-12,5.8,3.4],[-42,Y_L3,-34,6.0,3.5],[-42,Y_L4,-58,5.8,3.4],
      [38,Y_L1,56,4.6,2.8],[38,Y_L1,48,5.0,3.0],[38,Y_L1,33,4.8,2.8],[40,Y_L2,15,5.4,3.1],
      [-28,Y_L1,67,3.8,2.3],[28,Y_L1,67,3.8,2.3],[-18,Y_L1,67,3.4,2.1],[18,Y_L1,67,3.4,2.1],
      [-26,Y_L4,-79,6.2,3.8],[-10,Y_L4,-79.5,6.6,4.0],[6,Y_L4,-79.5,6.4,3.9],[24,Y_L4,-79,6.0,3.7],
    ]){
      farPine(tx,ty,tz,th,ts,false);
    }
  }

  // Close-only details, HK_PROPS.street / garden / roadside & all 6 Blender sculpted assets (identical in mapExterior & viewer!)
  if(!far&&typeof window.buildChiLinCloseDetails==="function"){
    window.buildChiLinCloseDetails({
      T,detail,root,arch,ground,planting,lights,hk,m,greens,v,UP,PI,TAU,mix,rand,
      box,col,beam,quad,mesh,inst,cube,cyl,smallCyl,tileCyl,tuftGeo,localFrame,closeQueue,
      Y_FORE,Y_L1,Y_L2,Y_L3,Y_L4,
    });
  }

  for(const {p,m:matItem,g,mats} of batches.values()){
    const im=new T.InstancedMesh(g,matItem,mats.length);
    mats.forEach((mt,i)=>im.setMatrixAt(i,mt));
    im.castShadow=!far&&!matItem.transparent;im.receiveShadow=!far;
    p.add(im);
  }
  for(const {p,m:matItem,pos,uv} of surfaces.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();
    mesh(p,matItem,g,true);
  }

  hk.finish();
  lights.visible=false;

  // Viewer camera presets calibrated to showcase every courtyard, hall, dougong, roof & night scene
  const day=[1.0,1.0,1.0],night=[.22,.20,.30];
  root.userData.detailViews={
    overview:{target:[0,11,-2],theta:-.58,phi:1.04,span:145,frameWidth:176,lightScale:day,
      mobile:{theta:-.42,phi:.96,span:175,frameWidth:158}},
    shanmen:{target:[0,10.4,61.5],theta:.05,phi:1.48,distance:23.5,fieldOfView:48,lightScale:day,
      mobile:{distance:27,fieldOfView:54}},
    lotus:{target:[0,11.6,22.0],theta:.02,phi:1.43,distance:36.0,fieldOfView:48,lightScale:day,
      mobile:{distance:41,fieldOfView:55}},
    tianwang:{target:[0,14.5,9.5],theta:-.42,phi:1.45,distance:31.5,fieldOfView:45,lightScale:day,
      mobile:{distance:36,fieldOfView:52}},
    courtyard:{target:[0,12.6,-24.0],theta:.26,phi:1.43,distance:21.5,fieldOfView:58,lightScale:day,
      mobile:{distance:22.8,fieldOfView:62}},
    mainhall:{target:[0,15.8,-31.5],theta:-.44,phi:1.50,distance:26.0,fieldOfView:44,lightScale:day,
      mobile:{distance:30,fieldOfView:52}},
    roof:{target:[0,12,-6],theta:0,phi:.22,span:164,frameWidth:124,lightScale:day,
      mobile:{span:178,frameWidth:132}},
    night:{target:[0,11.8,14.0],theta:-.26,phi:1.36,distance:48.0,fieldOfView:50,
      lightScale:night,exposure:1.25,mobile:{distance:54,fieldOfView:58}},
  };
  root.userData.setPreviewView=view=>{
    const isNight=!far&&view==="night";
    lights.visible=isNight;
    hk.strength.value=isNight?.18:1;
    m.lanternGlow.emissiveIntensity=isNight?1.05:.30;
  };
  return root;
};
