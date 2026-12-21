/* Tsz Shan Monastery (慈山寺), 88 Universal Gate Road, Tung Tsz, Tai Po.
 * Local metres: origin [114.20619, 22.47425], heading = -48.5 deg (-Z points NW 311.5° up the
 * Main Axis from Main Gate -> Maitreya Hall -> Grand Buddha Hall; +Z points SE 131.5°; +X NE 41.5°
 * toward Bell Tower, Brilliance Pond, Universal Gate, Compassion Path & 76 m Guan Yin Statue).
 * Y = 0 aligns with Tsz Shan Gate / Universal Gate Road entrance forecourt; terraces step up to
 * Vista Terrace (3.2 m), Lower Courtyard (5.05 m), Grand Courtyard (9.0 m), Grand Buddha Hall (13.0 m),
 * Compassion Path foot (10.6 m), Guan Yin Granite Podium top (16.6 m), Lotus Pedestal top (25.4 m),
 * and Guan Yin Crown apex (86.6 m = 76.0 m monument height above Compassion Path base). */
window.buildTszShan=function buildTszShan(detail){
  const T=window.THREE,far=detail==="map",root=new T.Group();
  const hk=window.makeHKFinishes(root,detail);
  const PI=Math.PI,TAU=PI*2,mix=T.MathUtils.lerp;
  const v=(x,y,z)=>new T.Vector3(x,y,z),UP=v(0,1,0);
  const rand=hk.rng(20150415);

  const grp=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  const arch=grp("tsz_shan_architecture");
  const ground=grp("tsz_shan_ground");
  const planting=grp("tsz_shan_planting");
  const lights=grp("tsz_shan_night_lights");

  const cube=new T.BoxGeometry(1,1,1);
  const cyl=new T.CylinderGeometry(1,1,1,far?8:16);
  const cylHi=new T.CylinderGeometry(1,1,1,far?14:32);
  const tileCyl=new T.CylinderGeometry(1,1,1,far?4:6,1,true);
  const sphereGeo=new T.SphereGeometry(1,far?8:14,far?6:10);
  const tuftGeo=new T.IcosahedronGeometry(1,0);
  {
    const pa=tuftGeo.attributes.position,jr=hk.rng(8821);
    for(let i=0;i<pa.count;i++){
      const x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i);
      const n=.88+.24*Math.abs(Math.sin(x*4.9+z*4.1+y*3.5)+.34*(jr()-.5));
      pa.setXYZ(i,x*n,y*(.90+.18*Math.cos(x*3.1-z*2.3)),z*n);
    }
    tuftGeo.computeVertexNormals();
  }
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
  const col=(p,m,x,y,z,r,h)=>inst(p,m,cyl,x,y,z,r,h,r,0);
  const disc=(p,m,x,y,z,r,h)=>inst(p,m,cylHi,x,y,z,r,h,r,0);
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
      s.uv.push(...(uvs?uvs[i]:[q.x*.28+q.z*.14,q.y*.34+q.z*.28]));
    }
  }
  function mesh(p,m,g,cast=true){
    const o=new T.Mesh(g,m);
    o.castShadow=cast&&!far&&!m.transparent;o.receiveShadow=!far;
    p.add(o);return o;
  }

  // High-key neutral procedural grain maps (mean ~0.85 so material.color sets true ACESFilmic sRGB albedo)
  function makeGrain(base,strokes,seed,vertical){
    const t=hk.canvas(256,256,(c,w,h)=>{
      const r=hk.rng(seed);
      c.fillStyle=base;c.fillRect(0,0,w,h);
      for(let i=0;i<3600;i++){
        c.fillStyle=strokes[i%strokes.length];
        const x=r()*w,y=r()*h;
        c.fillRect(x,y,vertical?.9+r()*1.5:1+r()*3.5,vertical?10+r()*36:1+r()*3.5);
      }
    });
    t.wrapT=T.RepeatWrapping;return t;
  }
  function makePaving(){
    const t=hk.canvas(512,512,(c,w,h)=>{
      const r=hk.rng(7015),cols=8,rows=16,cw=w/cols,ch=h/rows;
      c.fillStyle="#c0c2be";c.fillRect(0,0,w,h);
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
        const v=220+Math.round((r()-.5)*14);
        c.fillStyle=`rgb(${v},${v+1},${v})`;
        c.fillRect(i*cw+1.4,j*ch+1.4,cw-2.8,ch-2.8);
      }
      for(let i=0;i<4200;i++){
        c.fillStyle=i%2?"#ffffff22":"#6b6d6a1a";
        c.fillRect(r()*w,r()*h,1.5,1.5);
      }
    });
    t.wrapT=T.RepeatWrapping;return t;
  }
  function makeAshlar(){
    const t=hk.canvas(512,512,(c,w,h)=>{
      const r=hk.rng(3319),rows=10,cols=5,ch=h/rows,cw=w/cols;
      c.fillStyle="#9b9e9c";c.fillRect(0,0,w,h);
      for(let j=0;j<rows;j++)for(let i=-1;i<=cols;i++){
        const ox=(j%2)*cw*.5,v=205+Math.round((r()-.5)*24);
        c.fillStyle=`rgb(${v},${v+1},${v+1})`;
        c.fillRect(i*cw+ox+1.8,j*ch+1.8,cw-3.6,ch-3.6);
      }
      for(let i=0;i<3600;i++){
        c.fillStyle=i%2?"#ffffff1e":"#5255521c";
        c.fillRect(r()*w,r()*h,1.8,1.8);
      }
    });
    t.wrapT=T.RepeatWrapping;return t;
  }
  function makeTileTex(){
    const t=hk.canvas(256,256,(c,w,h)=>{
      const r=hk.rng(5402);
      c.fillStyle="#c6cbd1";c.fillRect(0,0,w,h);
      const ribs=16,rw=w/ribs;
      for(let i=0;i<ribs;i++){
        const x=i*rw,s=194+Math.round((r()-.5)*14);
        c.fillStyle=`rgb(${s},${s+3},${s+6})`;c.fillRect(x+2,0,rw-4,h);
        c.fillStyle="#f4f7fa56";c.fillRect(x+4,0,2.8,h);
        c.fillStyle="#5f666e6a";c.fillRect(x+rw-3,0,3,h);
      }
      for(let y=0;y<h;y+=24){c.fillStyle="#565d6442";c.fillRect(0,y,w,1.8);}
    });
    t.wrapT=T.RepeatWrapping;return t;
  }

  const woodTex=far?null:makeGrain("#dcd4ce",["#b2a2984a","#efe8e244","#9380753c","#f5efe936"],101,true);
  const stoneTex=far?null:makeGrain("#e2e3df",["#c0c2bc56","#f5f6f250","#a8aaa43a","#ebece844"],202,false);
  const pavingTex=far?null:makePaving();
  const ashlarTex=far?null:makeAshlar();
  const tileTex=far?null:makeTileTex();
  const mat=(color,roughness=.82,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});

  const m={
    timber:mat("#4d3e35",.70,woodTex?{map:woodTex,bumpMap:woodTex,bumpScale:.018}:{}),
    timberDark:mat("#362b25",.76,woodTex?{map:woodTex,bumpMap:woodTex,bumpScale:.015}:{}),
    timberWarm:mat("#644e41",.64,woodTex?{map:woodTex,bumpMap:woodTex,bumpScale:.015}:{}),
    dadoStone:mat("#e2e3de",.84,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.012}:{}),
    plaster:mat("#e8e6de",.90,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.012}:{}),
    granite:mat("#c3c5c0",.88,ashlarTex?{map:ashlarTex,bumpMap:ashlarTex,bumpScale:.028}:{}),
    graniteLight:mat("#d7d9d4",.84,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.016}:{}),
    graniteDark:mat("#73787b",.88,ashlarTex?{map:ashlarTex,bumpMap:ashlarTex,bumpScale:.030}:{}),
    graniteDrum:mat("#63686c",.86,ashlarTex?{map:ashlarTex,bumpMap:ashlarTex,bumpScale:.032}:{}),
    paving:mat("#d9dbd7",.85,pavingTex?{map:pavingTex,bumpMap:pavingTex,bumpScale:.014}:{}),
    pavingDark:mat("#a5a8a3",.84,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.012}:{}),
    sanctuaryFloor:mat("#383430",.78),
    whiteBronze:mat("#f2f3ef",.44,{metalness:.10}),
    whiteLotus:mat("#eaece8",.48,{metalness:.10}),
    tile:mat("#656c74",.62,tileTex?{map:tileTex,bumpMap:tileTex,bumpScale:.026}:{}),
    tileRidge:mat("#505760",.58,tileTex?{map:tileTex,bumpMap:tileTex,bumpScale:.018}:{}),
    tileRim:mat("#aeb4bc",.66),
    chiwen:mat("#767d85",.56,{metalness:.14}),
    bronze:mat("#49443a",.42,{metalness:.52}),
    bronzeDark:mat("#322e28",.46,{metalness:.50}),
    bronzeGuardian:mat("#5a5244",.40,{metalness:.54}),
    verdigris:mat("#4c6e69",.48,{metalness:.36}),
    gold:mat("#e8bc4c",.26,{metalness:.66}),
    doorShadow:mat("#1f1916",.95),
    water:mat("#233a3d",.14,{metalness:.26}),
    waterBed:mat("#1a2c2e",.95),
    lawn:mat("#4f793a",.94),
    hill:mat("#436933",.96),
    hedge:mat("#345d2d",.92),
    pebble:mat("#6e706c",.94),
    bark:mat("#645140",.94),
    rafterTip:mat("#9c7858",.52,{metalness:.26}),
    lanternGlow:mat("#ffd27d",.32,{emissive:"#ffae42",emissiveIntensity:.95}),
    interiorGlow:mat("#ffda96",.50,{emissive:"#f0a238",emissiveIntensity:.62}),
    pearlGlow:mat("#ffffff",.26,{metalness:.06,emissive:"#fff6e0",emissiveIntensity:.14}),
  };
  const greens=["#2d5c2f","#3b6d38","#4b7e40","#254c29","#578a47"].map(c=>mat(c,.92));
  hk.masonry(m.granite,1.6,.8,1);
  hk.masonry(m.graniteDrum,1.4,.7,1);
  hk.satin(m.whiteBronze,.16);
  hk.satin(m.gold,.34);
  hk.satin(m.bronze,.26);
  hk.glass("tsz_shan_pond_water",m.water,.36,36,2.2);

  function localFrame(parent,x,y,z,yaw=0){
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const pt=(lx,ly,lz)=>v(x+lx*c+lz*s,y+ly,z-lx*s+lz*c);
    return {
      p:parent,x,y,z,yaw,pt,
      box:(mt,lx,ly,lz,w,h,d,r=0)=>{const q=pt(lx,ly,lz);box(parent,mt,q.x,q.y,q.z,w,h,d,yaw+r);},
      col:(mt,lx,ly,lz,rad,h)=>{const q=pt(lx,ly,lz);col(parent,mt,q.x,q.y,q.z,rad,h);},
      disc:(mt,lx,ly,lz,rad,h)=>{const q=pt(lx,ly,lz);disc(parent,mt,q.x,q.y,q.z,rad,h);},
      beam:(mt,a,b,w,d=w,g=cube)=>beam(parent,mt,pt(a.x,a.y,a.z),pt(b.x,b.y,b.z),w,d,g),
      quad:(mt,pts,uvs=null,up=null)=>quad(parent,mt,pts.map(q=>pt(q.x,q.y,q.z)),uvs,up),
    };
  }

  // Elevation levels (metres above Tsz Shan Gate entrance datum Y = 0.0, calibrated to real-photo compare overlays!)
  const Y_GATE=0.0;
  const Y_VISTA=3.2;
  const Y_LOWER=5.05;
  const Y_UPPER=9.0;
  const Y_MAIN=13.0;
  const Y_BOWL=21.0;       // Compassion Path ascends Pat Sin Leng ridge (+12 m climb from Universal Gate!)
  const Y_PODIUM=27.0;     // 6.0 m ashlar granite museum drum above Compassion Path foot
  const Y_LOTUS_TOP=35.8;  // +8.8 m 3-tier bronze lotus -> +61.2 m Guan Yin -> apex Y = 97.0 m (76.0 m monument!)

  // Master 1:1 coordinates (heading -48.5° frame from OpenStreetMap)
  const AX=-41.0;
  const GY_X=77.4,GY_Z=-98.4,GY_YAW=-0.538;
  const UG_X=25.7,UG_Z=2.4;
  const POND_X=14.6,POND_Z=20.9;
  const BOWL_X=51.8,BOWL_Z=-55.5;
  const LANTERN_Z=28.0;

  const closeQueue={
    chiwens:[],finials:[],plaques:[],roofRibs:[],troughs:[],stoneLanterns:[],vajras:[],lanternGlows:[],
    pondCenter:{x:POND_X,y:Y_UPPER,z:POND_Z},
    eternalLantern:{x:AX,y:Y_UPPER+.62,z:LANTERN_Z},
    waterBowl:{x:BOWL_X,y:Y_BOWL,z:BOWL_Z,yaw:GY_YAW},
    guanYin:{x:GY_X,y:Y_PODIUM,z:GY_Z,yaw:GY_YAW,lotusTop:Y_LOTUS_TOP},
  };

  // Smooth organic hillside terrain contour hugging the real monastery spur (ZERO pixelated grid edges, strictly y >= 0,
  // and cleanly recessed beneath Vista Terrace & Main Gate stairs so no slope ever pokes through steps or paving!)
  function hillY(x,z){
    let h=0;
    const smooth=(d,r0,r1)=>{const t=Math.max(0,Math.min(1,(r1-d)/(r1-r0)));return t*t*(3-2*t);};
    // Guan Yin circular hillock rising naturally up the Pat Sin Leng spur (Y_PODIUM = 27.0 m!)
    h=Math.max(h,22.5*smooth(Math.hypot(x-GY_X,z-GY_Z),24,46));
    // Grand Buddha Hall rear/side ridge + lush hillside saddle behind NE cloister (north of z = 0.42*x - 7.5 so NE cloister & paving stay 100% clear!)
    h=Math.max(h,11.6*smooth(Math.hypot((x-AX)*.74,z+35),24,44));
    h=Math.max(h,11.8*smooth(Math.hypot((x-6)*.76,z+30),12,25));
    // Upper Courtyard / Universal Gate / Zen Hall skirt
    h=Math.max(h,8.4*smooth(Math.hypot((x+14)*.68,z-18),36,58));
    // Compassion Path steadily climbing Pat Sin Leng spur from Y_UPPER (9.0) up to Y_BOWL (21.0)
    const dx=x-GY_X,dz=z-GY_Z,c=Math.cos(GY_YAW),s=Math.sin(GY_YAW);
    const gx=dx*c-dz*s,gz=dx*s+dz*c;
    if(gz>18&&gz<112){
      const tP=Math.max(0,Math.min(1,(gz-36)/70));
      const pathY=mix(Y_BOWL-.7,Y_UPPER-.7,tP);
      h=Math.max(h,pathY*smooth(Math.abs(gx),15,31));
    }
    // Lower Courtyard skirt (stops strictly north of Main Gate stairs at z=93!)
    if(z<96){
      h=Math.max(h,4.4*smooth(Math.hypot((x-AX)*.85,z-75),22,36)*smooth(z,90,97));
    }
    // Gentle slope under Vista Terrace (strictly <= 2.95 m so Vista Terrace Y=3.2 and all 15 Main Gate stairs stay 100% clear!)
    h=Math.max(h,2.75*smooth(Math.hypot((x-AX)*.82,z-114),16,32));
    if(z>92&&z<131&&Math.abs(x-AX)<20){
      h=Math.min(h,Y_VISTA-.22);
    }
    if(h>.3)h+=Math.sin(x*.06+z*.05)*.22;
    // Keep entire Upper Courtyard, Brilliance Pond & NE cloister paving cleanly above terrain
    if(z>.42*x-7.5&&z<48&&x>-78&&x<45){
      h=Math.min(h,Y_UPPER-.35);
    }
    return Math.max(0,h);
  }
  function buildHillsideTerrain(){
    // Smooth organic closed contour loop tracing the actual Tsz Shan Monastery hillside boundary (way/169791764)
    const hull=[
      [-96,138],[-82,150],[-54,142],[-22,138],[ -2,118],[ 12, 92],[ 28, 66],[ 48, 48],
      [ 64, 24],[ 64, -2],[ 82,-34],[106,-62],[118,-92],[110,-124],[ 82,-134],[ 54,-126],
      [ 36,-98],[ 22,-64],[  2,-54],[-16,-64],[-44,-68],[-76,-62],[-96,-38],[-106,  6],
      [-104, 42],[-86, 72],[-82,102],[-98,120],
    ];
    // Resample perimeter smoothly via Catmull-Rom-like subdivision for silky-smooth outer hillside skirt
    const perim=[];
    const sub=far?1:2;
    for(let i=0;i<hull.length;i++){
      const p0=hull[(i-1+hull.length)%hull.length],p1=hull[i],p2=hull[(i+1)%hull.length],p3=hull[(i+2)%hull.length];
      for(let s=0;s<sub;s++){
        const t=s/sub,t2=t*t,t3=t2*t;
        const x=.5*(2*p1[0]+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3);
        const z=.5*(2*p1[1]+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3);
        perim.push([x,z]);
      }
    }
    const cx=-12,cz=8,rings=far?6:11;
    const grid=[];
    for(let r=1;r<=rings;r++){
      const f=r/rings;
      // Smoothly feather outer 20% of hill slope down to Y = 0.00 cleanly!
      const edgeFade=f>.78?Math.pow(Math.max(0,(1-f)/.22),1.4):1;
      const row=[];
      for(const [px,pz] of perim){
        const x=mix(cx,px,f),z=mix(cz,pz,f);
        row.push(v(x,hillY(x,z)*edgeFade,z));
      }
      grid.push(row);
    }
    const centerPt=v(cx,hillY(cx,cz),cz);
    const nP=perim.length;
    for(let i=0;i<nP;i++){
      const inx=(i+1)%nP;
      quad(ground,m.hill,[centerPt,grid[0][i],grid[0][inx]],null,UP);
    }
    for(let r=0;r<rings-1;r++){
      for(let i=0;i<nP;i++){
        const inx=(i+1)%nP;
        quad(ground,m.hill,[grid[r][i],grid[r+1][i],grid[r+1][inx],grid[r][inx]],null,UP);
      }
    }
  }
  buildHillsideTerrain();

  // Sweeping concave Tang roof generator (wudian, xieshan, xuanshan, cuanjian)
  function tangRoof(f,w,d,y,rise,opts={}){
    const {kind="xieshan",ridgeRatio=.56,flare=.44,matSlope=m.tile,matRidge=m.tileRidge,chiwenScale=0,finialScale=0,rafters=true}=opts;
    const hw=w*.5,hd=d*.5;
    const curveY=t=>rise*(.30*t+.70*t*t);
    const eaveFlare=(u,t)=>flare*(Math.abs(2*u-1)**3.0)*((1-t)**3.2);

    function emitSlope(ptFn,spanW,isSide=false,isUpper=false){
      const nu=far?4:(spanW>24?10:7),nt=far?(isUpper?3:4):(isUpper?4:6);
      for(let a=0;a<nu;a++)for(let b=0;b<nt;b++){
        const u0=a/nu,u1=(a+1)/nu,t0=b/nt,t1=(b+1)/nt;
        const p00=ptFn(u0,t0),p10=ptFn(u1,t0),p11=ptFn(u1,t1),p01=ptFn(u0,t1);
        f.quad(matSlope,[p00,p10,p11,p01],
          [[u0*spanW*.8,t0*3],[u1*spanW*.8,t0*3],[u1*spanW*.8,t1*3],[u0*spanW*.8,t1*3]],UP);
        f.quad(m.timberDark,[p00.clone().add(v(0,-.09,0)),p01.clone().add(v(0,-.09,0)),
          p11.clone().add(v(0,-.09,0)),p10.clone().add(v(0,-.09,0))],null,v(0,-1,0));
      }
      if(!isUpper){
        const ne=far?4:8;
        for(let i=0;i<ne;i++){
          const a=ptFn(i/ne,0),b=ptFn((i+1)/ne,0);
          f.beam(m.tileRim,a.clone().add(v(0,.028,0)),b.clone().add(v(0,.028,0)),.095,.095);
          f.beam(m.timberDark,a.clone().add(v(0,-.11,0)),b.clone().add(v(0,-.11,0)),.12,.14);
        }
      }
      if(!far)closeQueue.roofRibs.push({f,ptFn,spanW,isSide,rafters:!isUpper&&rafters,eaveEnd:!isUpper});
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
          f.beam(matRidge,ptFn(0,j/nr).add(v(0,.10,0)),ptFn(0,(j+1)/nr).add(v(0,.10,0)),.14,.16);
        }
      }
      if(finialScale>0){
        if(far){
          f.col(m.chiwen,0,y+rise+.65*finialScale,0,.38*finialScale,1.3*finialScale);
        }else{
          const apex=f.pt(0,y+rise+.04,0);
          closeQueue.finials.push({x:apex.x,y:apex.y,z:apex.z,scale:finialScale});
        }
      }
      return;
    }

    const rHalf=kind==="xuanshan"?hw:(hw*ridgeRatio);
    if(kind==="xieshan"){
      // Watertight Tang xieshan (hip-and-gable) roof: split front/back slopes cleanly along tz = gT
      // so lower hip skirts lock 100% edge-to-edge onto the side hips and upper slopes lock onto x = ±rHalf gables!
      const gT=.46,gH=y+curveY(gT),gD=hd*(1-gT);
      const hipFlare=(u,t)=>flare*(Math.abs(2*u-1)**3.0)*((1-t)**2.6);
      for(const s of [-1,1]){
        const lowFn=(u,t)=>{
          const tz=t*gT,xh=mix(hw,rHalf,t);
          return v(mix(-xh,xh,u),y+curveY(tz)+hipFlare(u,t),s*hd*(1-tz));
        };
        emitSlope(lowFn,w,false,false);
        const upFn=(u,t)=>{
          const tz=mix(gT,1,t);
          return v(mix(-rHalf,rHalf,u),y+curveY(tz),s*hd*(1-tz));
        };
        emitSlope(upFn,rHalf*2,false,true);
      }
      for(const s of [-1,1]){
        const sideFn=(u,t)=>{
          const tz=t*gT,ez=mix(-hd,hd,u);
          return v(mix(s*hw,s*rHalf,t),y+curveY(tz)+hipFlare(u,t),ez*(1-tz));
        };
        emitSlope(sideFn,d,true,false);
        const nG=6;
        for(let k=0;k<nG;k++){
          const u0=k/nG,u1=(k+1)/nG;
          const z0=mix(-gD,gD,u0),z1=mix(-gD,gD,u1);
          const y0=y+curveY(1-Math.abs(z0)/hd),y1=y+curveY(1-Math.abs(z1)/hd);
          f.quad(m.timberWarm,[v(s*(rHalf-.06),gH,z0),v(s*(rHalf-.06),gH,z1),v(s*(rHalf-.06),y1,z1),v(s*(rHalf-.06),y0,z0)],null,v(s,0,0));
        }
        f.box(m.timberDark,s*(rHalf-.02),y+rise-.78,0,.18,.95,.36);
        for(const sz of [-1,1]){
          for(let j=0;j<5;j++){
            const u0=j/5,u1=(j+1)/5;
            const z0=sz*gD*(1-u0),z1=sz*gD*(1-u1);
            const y0=y+curveY(mix(gT,1,u0))+.10,y1=y+curveY(mix(gT,1,u1))+.10;
            f.beam(matRidge,v(s*rHalf,y0,z0),v(s*rHalf,y1,z1),.16,.18);
          }
          const nr=far?3:5;
          for(let j=0;j<nr;j++){
            const t0=j/nr,t1=(j+1)/nr;
            const a=v(mix(s*hw,s*rHalf,t0),y+curveY(t0*gT)+hipFlare(0,t0)+.10,sz*hd*(1-t0*gT));
            const b=v(mix(s*hw,s*rHalf,t1),y+curveY(t1*gT)+hipFlare(0,t1)+.10,sz*hd*(1-t1*gT));
            f.beam(matRidge,a,b,.14,.16);
          }
        }
      }
    }else{
      for(const s of [-1,1]){
        const ptFn=(u,t)=>{
          const ex=mix(-hw,hw,u),rx=mix(-rHalf,rHalf,u);
          return v(mix(ex,rx,t),y+curveY(t)+eaveFlare(u,t),s*hd*(1-t));
        };
        emitSlope(ptFn,w,false,false);
      }
      if(kind==="wudian"){
        for(const s of [-1,1]){
          const ptFn=(u,t)=>{
            const ez=mix(-hd,hd,u);
            return v(mix(s*hw,s*rHalf,t),y+curveY(t)+eaveFlare(u,t),ez*(1-t));
          };
          emitSlope(ptFn,d,true,false);
        }
        for(const sx of [-1,1])for(const sz of [-1,1]){
          const nr=far?4:7;
          for(let j=0;j<nr;j++){
            const t0=j/nr,t1=(j+1)/nr;
            const a=v(mix(sx*hw,sx*rHalf,t0),y+curveY(t0)+eaveFlare(0,t0)+.10,sz*hd*(1-t0));
            const b=v(mix(sx*hw,sx*rHalf,t1),y+curveY(t1)+eaveFlare(0,t1)+.10,sz*hd*(1-t1));
            f.beam(matRidge,a,b,.16,.18);
          }
        }
      }else{
        for(const s of [-1,1]){
          f.quad(m.timberDark,[v(s*(hw-.15),y,hd),v(s*(hw-.15),y,-hd),v(s*(hw-.15),y+rise,0)],null,v(s,0,0));
          for(const sz of [-1,1]){
            for(let j=0;j<4;j++){
              const u0=j/4,u1=(j+1)/4;
              f.beam(matRidge,v(s*hw,y+curveY(u0)+.08,sz*hd*(1-u0)),v(s*hw,y+curveY(u1)+.08,sz*hd*(1-u1)),.14,.16);
            }
          }
        }
      }
    }

    f.box(matRidge,0,y+rise+.14,0,rHalf*2+.28,.30,.28);

    if(chiwenScale>0){
      for(const s of [-1,1]){
        if(far){
          f.box(m.chiwen,s*(rHalf-.12),y+rise+.55*chiwenScale,0,.62*chiwenScale,1.02*chiwenScale,.28*chiwenScale);
        }else{
          const wp=f.pt(s*(rHalf-.14),y+rise+.16,0);
          closeQueue.chiwens.push({x:wp.x,y:wp.y,z:wp.z,yaw:f.yaw+(s<0?0:PI),scale:chiwenScale});
        }
      }
    }
  }

  function stairs(parent,cx,zTop,zBot,yTop,yBot,w,steps,addTimberRail=true,yaw=0,fOrigin=null){
    const f=fOrigin||localFrame(parent,cx,0,0,yaw);
    for(let i=0;i<steps;i++){
      const t0=i/steps,t1=(i+1)/steps;
      const za=mix(zTop,zBot,t0),zb=mix(zTop,zBot,t1);
      const sy=mix(yTop,yBot,t0+.5/steps);
      const hStep=Math.max(.18,sy-yBot+.08);
      f.box(m.graniteLight,0,yBot+hStep*.5,(za+zb)*.5,w,hStep,Math.abs(zb-za)+.04);
    }
    for(const s of [-1,1]){
      const sx=s*(w*.5+.36);
      f.beam(m.granite,v(sx,yTop+.18,zTop),v(sx,yBot+.18,zBot),.56,.42);
      const nFill=4;
      for(let k=0;k<nFill;k++){
        const tk=(k+.5)/nFill;
        const fz=mix(zTop,zBot,tk),fy=mix(yTop,yBot,tk);
        f.box(m.granite,sx,yBot+(fy-yBot)*.5,fz,.52,Math.max(.15,fy-yBot),Math.abs(zBot-zTop)/nFill+.08);
      }
      if(addTimberRail){
        f.beam(m.timberDark,v(sx,yTop+1.06,zTop),v(sx,yBot+1.06,zBot),.11,.11);
        f.beam(m.timberDark,v(sx,yTop+.36,zTop),v(sx,yBot+.36,zBot),.09,.09);
        const nP=far?2:4;
        for(let k=0;k<=nP;k++){
          const tk=k/nP,pz=mix(zTop,zBot,tk),py=mix(yTop,yBot,tk);
          f.box(m.timberDark,sx,py+.58,pz,.14,1.18,.14);
          f.col(m.timberDark,sx,py+1.26,pz,.09,.20);
        }
        if(!far){
          const nb=Math.max(4,Math.round(Math.abs(zBot-zTop)/.42));
          for(let k=1;k<nb;k++){
            const tk=k/nb,pz=mix(zTop,zBot,tk),py=mix(yTop,yBot,tk);
            f.box(m.timber,sx,py+.70,pz,.045,.66,.045);
          }
        }
      }
    }
  }

  function timberRail(f,x0,x1,z0,z1,h=1.02){
    const len=Math.hypot(x1-x0,z1-z0);
    if(len<.2)return;
    const a=v(x0,0,z0),b=v(x1,0,z1);
    f.beam(m.timberDark,a.clone().add(v(0,h,0)),b.clone().add(v(0,h,0)),.10,.10);
    f.beam(m.timberDark,a.clone().add(v(0,.22,0)),b.clone().add(v(0,.22,0)),.08,.08);
    const nPost=Math.max(1,Math.round(len/3.4));
    for(let i=0;i<=nPost;i++){
      const t=i/nPost,px=mix(x0,x1,t),pz=mix(z0,z1,t);
      f.box(m.timberDark,px,h*.52,pz,.13,h*1.04,.13);
      f.col(m.timberDark,px,h+0.12,pz,.085,.18);
    }
    if(!far){
      const nSlat=Math.max(3,Math.round(len/.42));
      for(let i=1;i<nSlat;i++){
        const t=i/nSlat;
        f.box(m.timber,mix(x0,x1,t),h*.60,mix(z0,z1,t),.04,.70,.04);
      }
    }
  }

  function tangHallBody(f,w,d,h,baysX,baysZ,opts={}){
    const {openFront=[],openBack=[],colR=.28,plinthH=.42,dadoH=1.45}=opts;
    const hw=w*.5,hd=d*.5,bx=w/baysX,bz=d/baysZ;
    f.box(m.graniteLight,0,plinthH*.5,0,w+1.8,plinthH,d+1.8);
    const y0=plinthH,wallH=h-plinthH;
    // Rich dark slate sanctuary floor inside open temple halls (matches upper_01/upper_03 dark glowing sanctuary!)
    if(openFront.length){
      f.box(m.sanctuaryFloor,0,y0+.04,0,w-.5,.08,d-.5);
    }
    for(let i=0;i<=baysX;i++){
      const cx=-hw+i*bx;
      for(const sz of [-1,1]){
        f.col(m.dadoStone,cx,y0+.12,sz*hd,colR*1.38,.24);
        f.col(m.timber,cx,y0+wallH*.5,sz*hd,colR,wallH);
      }
    }
    for(let j=1;j<baysZ;j++){
      const cz=-hd+j*bz;
      for(const sx of [-1,1]){
        f.col(m.dadoStone,sx*hw,y0+.12,cz,colR*1.38,.24);
        f.col(m.timber,sx*hw,y0+wallH*.5,cz,colR,wallH);
      }
    }
    f.box(m.timberDark,0,y0+wallH-.32,hd,w+.4,.42,.38);
    f.box(m.timberDark,0,y0+wallH-.32,-hd,w+.4,.42,.38);
    f.box(m.timberDark,hw,y0+wallH-.32,0,.38,.42,d+.4);
    f.box(m.timberDark,-hw,y0+wallH-.32,0,.38,.42,d+.4);
    const fzY=y0+wallH-1.08;
    f.box(m.timber,0,fzY,hd,w,.22,.28);
    f.box(m.timber,0,fzY,-hd,w,.22,.28);
    f.box(m.timber,hw,fzY,0,.28,.22,d);
    f.box(m.timber,-hw,fzY,0,.28,.22,d);

    for(const [sz,opens] of [[1,openFront],[-1,openBack]]){
      for(let i=0;i<baysX;i++){
        const cx=-hw+(i+.5)*bx,bw=bx-colR*1.7;
        const isOpen=opens.includes(i);
        const isOuter=(i===0||i===baysX-1);
        if(isOpen){
          f.box(m.timberDark,cx,fzY-.16,sz*(hd-.12),bw,.24,.28);
        }else if(isOuter){
          f.box(m.dadoStone,cx,y0+dadoH*.5,sz*(hd-.06),bw,dadoH,.28);
          f.box(m.timberDark,cx,y0+dadoH+(fzY-y0-dadoH)*.5,sz*(hd-.08),bw,fzY-y0-dadoH,.24);
          if(!far){
            const ns=Math.max(4,Math.round(bw/.32));
            for(let k=1;k<ns;k++){
              f.box(m.timberWarm,cx-bw*.5+k*(bw/ns),y0+dadoH+(fzY-y0-dadoH)*.5,sz*(hd+.05),.055,fzY-y0-dadoH-.28,.06);
            }
          }
        }else{
          f.box(m.timber,cx,y0+(fzY-y0)*.5,sz*(hd-.08),bw,fzY-y0,.26);
          f.box(m.timberDark,cx,y0+(fzY-y0)*.5,sz*(hd+.03),.08,fzY-y0-.18,.08);
        }
        f.box(m.doorShadow,cx,fzY+.38,sz*(hd-.10),bw,.58,.14);
      }
    }
    for(const sx of [-1,1]){
      f.box(m.dadoStone,sx*(hw-.08),y0+dadoH*.5,0,.28,dadoH,d-colR*1.6);
      f.box(m.timber,sx*(hw-.10),y0+dadoH+(fzY-y0-dadoH)*.5,0,.26,fzY-y0-dadoH,d-colR*1.6);
      f.box(m.doorShadow,sx*(hw-.12),fzY+.38,0,.16,.58,d-colR*1.6);
    }
    if(openFront.length&&!openBack.length){
      f.box(m.doorShadow,0,y0+wallH*.48,-hd+.45,w-1.2,wallH-.6,.45);
      f.box(m.doorShadow,0,y0+wallH-.4,0,w-1.2,.25,d-1.2); // dark interior ceiling
    }
  }

  function cloisterRun(x0,z0,x1,z1,y,opts={}){
    const {w=4.4,h=3.65,rise=1.42,railLeft=true,railRight=false}=opts;
    const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz);
    if(len<.5)return;
    const yaw=Math.atan2(dx,dz)-PI*.5;
    const f=localFrame(arch,(x0+x1)*.5,y,(z0+z1)*.5,yaw);
    f.box(m.graniteLight,0,.14,0,len+.4,.28,w+.6);
    const nBays=Math.max(1,Math.round(len/3.8));
    for(let i=0;i<=nBays;i++){
      const lx=-len*.5+i*(len/nBays);
      for(const sz of [-1,1]){
        f.col(m.dadoStone,lx,.36,sz*(w*.44),.22,.16);
        f.col(m.timber,lx,.28+h*.5,sz*(w*.44),.165,h);
      }
      f.box(m.timberDark,lx,h+.10,0,.20,.26,w*.94);
    }
    for(const sz of [-1,1]){
      f.box(m.timberDark,0,h+.08,sz*(w*.44),len+.4,.28,.22);
    }
    if(railLeft)timberRail(localFrame(arch,f.x,y+.28,f.z,yaw),-len*.5,len*.5,-w*.44,-w*.44,.94);
    if(railRight)timberRail(localFrame(arch,f.x,y+.28,f.z,yaw),-len*.5,len*.5,w*.44,w*.44,.94);
    tangRoof(f,len+1.2,w+1.9,h+.24,rise,{kind:"xuanshan",flare:.18,rafters:false});
  }

  function cloudPine(x,y,z,h,spread,seedOff=0){
    const r=hk.rng(Math.round(Math.abs(x*71+z*43+seedOff)+17));
    col(planting,m.bark,x,y+h*.34,z,.14+h*.018,h*.68);
    if(!far&&h>3.5){
      for(let k=0;k<3;k++){
        const a=k*TAU/3+.4;
        beam(planting,m.bark,v(x+Math.cos(a)*.85,y,z+Math.sin(a)*.85),v(x+Math.cos(a)*.14,y+h*.38,z+Math.sin(a)*.14),.055,.055);
      }
    }
    const tiers=far?3:5;
    for(let t=0;t<tiers;t++){
      const ft=t/(tiers-1),ty=y+h*(.34+.60*ft),rad=spread*(1.05-.52*ft);
      const nPads=t===tiers-1?1:(far?2:3);
      for(let k=0;k<nPads;k++){
        const a=(t*2.2+k*TAU/nPads)+r()*.5;
        const dist=nPads===1?0:rad*.42;
        const pr=rad*(nPads===1?.60:.48)*(.88+r()*.24);
        inst(planting,greens[(t+k)%greens.length],tuftGeo,x+Math.cos(a)*dist,ty,z+Math.sin(a)*dist,pr,pr*.40,pr,a);
      }
    }
  }
  function bodhiTree(x,y,z,h,spread){
    const r=hk.rng(Math.round(Math.abs(x*97+z*53)+31));
    col(planting,m.bark,x,y+h*.28,z,.38+h*.026,h*.56);
    const blobs=far?5:15;
    for(let i=0;i<blobs;i++){
      const a=i*2.39996+r()*.4,layer=i/blobs;
      const dist=spread*(.16+.54*Math.sin(layer*PI));
      const by=y+h*(.46+.48*layer);
      const rad=spread*(.28+.13*(1-Math.abs(layer-.55)))*(.85+r()*.26);
      inst(planting,greens[i%greens.length],tuftGeo,x+Math.cos(a)*dist,by,z+Math.sin(a)*dist,rad,rad*.72,rad,a);
    }
  }

  // =========================================================================
  // 1. TSZ SHAN GATE (虎門 / 慈山寺大門, Y = 0.0) & LANDSCAPED APPROACH ROAD
  // =========================================================================
  const tsgF=localFrame(arch,-83.5,Y_GATE,134.8,-1.03);
  tsgF.box(m.paving,0,.06,0,22.0,.12,18.0);
  for(const s of [-1,1]){
    tsgF.box(m.granite,s*6.4,2.4,0,2.2,4.8,2.2);
    tsgF.col(m.timberDark,s*4.8,2.6,0,.32,5.2);
    tsgF.box(m.timber,s*4.5,2.2,-1.6,.22,4.1,2.8,s*.35);
    tsgF.box(m.granite,s*12.5,1.8,-1.5,10.5,3.6,.95,s*-.18);
  }
  tsgF.box(m.timberDark,0,4.85,0,12.4,.95,1.35);
  tangRoof(tsgF,14.8,6.6,5.25,2.35,{kind:"xuanshan",flare:.28,rafters:false});
  const tsgPlaque=tsgF.pt(0,4.52,.72);
  closeQueue.plaques.push({x:tsgPlaque.x,y:tsgPlaque.y,z:tsgPlaque.z,yaw:tsgF.yaw,w:4.1,h:1.18,text:"慈山寺",layout:"rtl",bg:"#231c18",ink:"#e9be52"});
  // Clean quad-based sloped entry driveway (strictly y >= 0.06 m, ZERO sub-zero dip!)
  for(let i=0;i<6;i++){
    const t0=i/6,t1=(i+1)/6;
    const x0=mix(-78,-48,t0),z0=mix(133,121,t0),y0=mix(Y_GATE+.08,Y_VISTA+.02,t0);
    const x1=mix(-78,-48,t1),z1=mix(133,121,t1),y1=mix(Y_GATE+.08,Y_VISTA+.02,t1);
    const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz)||1,nx=-dz/len*3.4,nz=dx/len*3.4;
    quad(ground,m.paving,[v(x0-nx,y0,z0-nz),v(x0+nx,y0,z0+nz),v(x1+nx,y1,z1+nz),v(x1-nx,y1,z1-nz)],null,UP);
  }
  for(let i=0;i<6;i++){
    const t=i/5,ang=mix(-.68,-.02,t);
    const rx=-58+Math.sin(ang)*20,rz=122-Math.cos(ang)*12;
    box(arch,m.granite,rx,Y_VISTA*.52,rz,6.4,Y_VISTA*1.04,1.0,-ang);
    const px=rx-2.2,pz=rz+4.2;
    cloudPine(px,Math.max(0,hillY(px,pz)-.25),pz,3.8+t*.8,2.3,i*13);
  }

  // =========================================================================
  // 2. VISTA TERRACE (仰止台, Y = 3.2 m) & MAIN GATE (山門, Y = 5.4 m)
  // =========================================================================
  box(arch,m.granite,AX,Y_VISTA*.5,115.5,34.0,Y_VISTA,25.5);
  box(arch,m.paving,AX,Y_VISTA+.03,115.5,33.2,.08,24.8);
  box(arch,m.graniteLight,AX,Y_VISTA+.48,128.0,33.4,.96,.55);
  stairs(arch,AX,93.5,103.5,Y_LOWER+.35,Y_VISTA,8.4,15,false);
  // Manicured boxwood hedges flanking the Main Gate front stairs (maingate_01.jpg!)
  for(const s of [-1,1]){
    for(let k=0;k<5;k++){
      const tk=(k+.5)/5,hz=mix(94.2,103.2,tk),hy=mix(Y_LOWER+.35,Y_VISTA,tk);
      box(planting,m.hedge,AX+s*5.2,hy+.38,hz,1.35,.82,2.1);
    }
  }

  const mgF=localFrame(arch,AX,Y_LOWER,88.0,0);
  mgF.box(m.graniteLight,0,.20,0,15.6,.40,11.6);
  const mgW=13.2,mgD=9.6,mgH=5.45;
  for(let i=0;i<=3;i++){
    const lx=-mgW*.5+i*(mgW/3);
    for(const sz of [-1,1]){
      mgF.col(m.dadoStone,lx,.52,sz*(mgD*.46),.38,.24);
      mgF.col(m.timber,lx,.40+mgH*.5,sz*(mgD*.46),.28,mgH);
    }
    if(i===1||i===2){
      mgF.col(m.dadoStone,lx,.52,0,.36,.24);
      mgF.col(m.timber,lx,.40+mgH*.5,0,.26,mgH);
      mgF.box(m.timberDark,lx,.40+mgH*.46,-mgD*.12,.22,mgH*.88,mgD*.68);
    }
  }
  for(const s of [-1,1]){
    mgF.box(m.timberDark,s*(mgW*.5-.12),.40+mgH*.46,0,.28,mgH*.92,mgD*.90);
    mgF.box(m.timber,s*(mgW*.34),.40+mgH*.46,-mgD*.34,mgW*.31,mgH*.90,.24);
    mgF.box(m.granite,s*(mgW*.33),.62,mgD*.10,2.4,.44,1.8);
    if(far){
      mgF.col(m.bronzeGuardian,s*(mgW*.33),2.5,mgD*.10,.55,3.4);
    }else{
      const vp=mgF.pt(s*(mgW*.33),.84,mgD*.10);
      closeQueue.vajras.push({x:vp.x,y:vp.y,z:vp.z,yaw:0,mirror:s>0});
    }
  }
  mgF.box(m.timberDark,0,.40+mgH-.38,mgD*.46,mgW+.5,.52,.42);
  mgF.box(m.timberDark,0,.40+mgH-.38,-mgD*.46,mgW+.5,.52,.42);
  tangRoof(mgF,17.4,13.6,mgH+.48,3.85,{kind:"xuanshan",flare:.42,rafters:true});
  closeQueue.plaques.push({x:AX,y:Y_LOWER+4.42,z:88.0+mgD*.46+.24,yaw:0,w:1.82,h:1.62,text:"入解脫門",layout:"2col",bg:"#4c3d32",ink:"#e5be5c"});

  // =========================================================================
  // 3. LOWER COURTYARD (歡喜地 / JOYFUL TERRACE, Y = 5.05 m) & CLOISTERS
  // =========================================================================
  box(arch,m.granite,AX,Y_LOWER*.5,76.0,62.0,Y_LOWER,32.0);
  box(arch,m.paving,AX,Y_LOWER+.03,76.0,61.0,.08,31.0);
  for(const s of [-1,1]){
    box(ground,m.graniteLight,AX+s*14.0,Y_LOWER+.08,76.2,11.4,.12,11.4);
    box(ground,m.lawn,AX+s*14.0,Y_LOWER+.11,76.2,10.6,.10,10.6);
    cloudPine(AX+s*14.0,Y_LOWER+.14,76.2,5.4,3.2,s*9);
  }
  cloisterRun(AX-7.2,89.8,AX-26.2,89.8,Y_LOWER,{railLeft:true});
  cloisterRun(AX-26.2,89.8,AX-26.2,61.2,Y_LOWER,{railLeft:true});
  cloisterRun(AX+7.2,89.8,AX+26.2,89.8,Y_LOWER,{railRight:true});
  cloisterRun(AX+26.2,89.8,AX+26.2,61.2,Y_LOWER,{railRight:true});

  // =========================================================================
  // 4. UPPER TERRACE (Y = 9.0 m): MAITREYA HALL (彌勒殿), DRUM & BELL TOWERS
  // =========================================================================
  box(arch,m.granite,AX,Y_UPPER*.5,25.5,72.0,Y_UPPER,74.5);
  box(arch,m.granite,14.5,Y_UPPER*.5,19.5,58.0,Y_UPPER,56.0);
  box(arch,m.paving,AX,Y_UPPER+.03,26.0,70.5,.08,72.0);
  box(arch,m.paving,14.5,Y_UPPER+.03,19.5,56.0,.08,54.0);

  stairs(arch,AX,63.2,72.6,Y_UPPER,Y_LOWER,9.2,22,true);
  timberRail(localFrame(arch,0,Y_UPPER,62.4,0),AX-23.5,AX-5.2,0,0,1.02);
  timberRail(localFrame(arch,0,Y_UPPER,62.4,0),AX+5.2,AX+23.5,0,0,1.02);

  const mtF=localFrame(arch,AX,Y_UPPER,55.2,0);
  // Photo-calibrated Maitreya Hall (tingkok.jpg & lower_02.jpg): shadowed dark sanctuary dividing front Maitreya & rear Wei Tuo golden shrines!
  tangHallBody(mtF,22.4,12.8,6.15,5,2,{openFront:[2],openBack:[2],colR:.28,dadoH:1.50});
  mtF.box(m.doorShadow,0,3.1,0,6.2,5.3,.38);
  mtF.box(m.doorShadow,0,5.6,0,21.0,.25,11.6);
  mtF.box(m.gold,0,1.25,1.0,2.2,1.1,1.1);
  mtF.col(m.gold,0,2.55,1.0,.72,1.6);
  mtF.box(m.gold,0,1.25,-1.0,2.0,1.1,1.0);
  mtF.col(m.gold,0,2.65,-1.0,.62,1.75);
  inst(arch,m.gold,cyl,AX,Y_UPPER+3.0,55.2-1.35,1.28,.12,1.28,new T.Quaternion().setFromAxisAngle(v(1,0,0),PI*.5));
  tangRoof(mtF,29.2,18.8,6.28,7.35,{kind:"xieshan",ridgeRatio:.54,flare:.68,chiwenScale:2.15});
  // Authentic plaques positioned cleanly above doorway lintels matching tingkok.jpg & lower_02.jpg!
  closeQueue.plaques.push({x:AX,y:Y_UPPER+4.98,z:55.2+6.52,yaw:0,w:1.80,h:1.62,text:"一生補處",layout:"2col",bg:"#28201b",ink:"#e9be52"});
  closeQueue.plaques.push({x:AX,y:Y_UPPER+5.14,z:55.2-6.52,yaw:PI,w:.86,h:1.48,text:"韋馱殿",layout:"vert",bg:"#241d18",ink:"#e9be52"});

  cloisterRun(AX-11.2,56.2,AX-21.5,56.2,Y_UPPER,{w:4.8,h:3.75,rise:1.48,railLeft:false,railRight:true});
  cloisterRun(AX+11.2,56.2,AX+21.5,56.2,Y_UPPER,{w:4.8,h:3.75,rise:1.48,railLeft:false,railRight:true});

  for(const [sx,label,isBell] of [[-1,"鼓樓",false],[1,"鐘樓",true]]){
    const tx=AX+sx*24.8,tz=56.8;
    const tf=localFrame(arch,tx,Y_UPPER,tz,0);
    tf.box(m.graniteLight,0,.22,0,8.0,.44,8.0);
    tf.box(m.timberDark,0,2.52,0,6.8,4.2,6.8);
    for(const cx of [-3.4,3.4])for(const cz of [-3.4,3.4]){
      tf.col(m.dadoStone,cx,.54,cz,.34,.22);
      tf.col(m.timber,cx,2.6,cz,.25,4.4);
    }
    tf.box(m.timberDark,0,4.85,0,7.8,.52,7.8);
    timberRail(localFrame(arch,tx,Y_UPPER+5.11,tz,0),-3.7,3.7,3.7,3.7,1.02);
    timberRail(localFrame(arch,tx,Y_UPPER+5.11,tz,0),-3.7,3.7,-3.7,-3.7,1.02);
    timberRail(localFrame(arch,tx,Y_UPPER+5.11,tz,0),-3.7,-3.7,-3.7,3.7,1.02);
    timberRail(localFrame(arch,tx,Y_UPPER+5.11,tz,0),3.7,3.7,-3.7,3.7,1.02);
    for(const cx of [-2.8,2.8])for(const cz of [-2.8,2.8]){
      tf.col(m.timber,cx,6.65,cz,.22,3.15);
    }
    tf.box(m.timberDark,0,8.18,0,6.4,.32,6.4);
    if(isBell){
      tf.col(m.bronze,0,6.6,0,.78,1.45);
      tf.box(m.timberWarm,0,6.4,1.15,.22,.22,2.1);
    }else{
      inst(arch,m.timberWarm,cyl,tx,Y_UPPER+6.65,tz,.88,1.35,.88,new T.Quaternion().setFromAxisAngle(v(1,0,0),PI*.5));
    }
    tangRoof(tf,10.8,10.8,8.32,3.95,{kind:"cuanjian",flare:.62,finialScale:1.18});
    closeQueue.plaques.push({x:tx,y:Y_UPPER+7.32,z:tz+3.28,yaw:0,w:1.62,h:.82,text:label,layout:"rtl",bg:"#241d18",ink:"#e9be52"});
    closeQueue.plaques.push({x:tx,y:Y_UPPER+7.32,z:tz-3.28,yaw:PI,w:1.62,h:.82,text:label,layout:"rtl",bg:"#241d18",ink:"#e9be52"});
  }

  // =========================================================================
  // 5. GRAND COURTYARD (大庭院, Y = 9.0 m), ETERNAL LANTERN, CLOISTERS & ZEN HALL (藏經閣)
  // =========================================================================
  for(const [lx,lz,lw,ld] of [
    [AX-18.5, 41.0, 17.5, 19.0],
    [AX+19.5, 41.0, 21.0, 19.0],
    [AX-20.5,  1.0, 18.0, 19.5],
    [AX+20.5,  1.0, 19.5, 19.5],
  ]){
    box(ground,m.pebble,lx,Y_UPPER+.05,lz,lw+.6,.08,ld+.6);
    box(ground,m.lawn,lx,Y_UPPER+.08,lz,lw,.08,ld);
  }
  // Refined Bodhi trees positioned cleanly outward on lawns so Grand Buddha Hall stairs & facade stay unobstructed!
  bodhiTree(AX-18.8,Y_UPPER+.12,41.2,11.6,5.2);
  bodhiTree(AX+19.5,Y_UPPER+.12,41.2,12.6,5.5);
  bodhiTree(AX-22.8,Y_UPPER+.12, 0.2,12.8,5.6);
  bodhiTree(AX+21.8,Y_UPPER+.12, 0.2,12.5,5.5);
  box(arch,m.granite,AX+15.6,Y_UPPER+1.35,4.2,3.4,2.5,.68);
  box(arch,m.graniteLight,AX+15.6,Y_UPPER+.18,4.2,3.9,.36,1.15);

  inst(arch,m.graniteLight,new T.CylinderGeometry(1,1,1,8),AX,Y_UPPER+.31,LANTERN_Z,1.02,.62,1.02,PI/8);
  if(far){
    col(arch,m.bronze,AX,Y_UPPER+2.1,LANTERN_Z,.42,3.1);
  }
  closeQueue.lanternGlows.push({x:AX,y:Y_UPPER+2.52,z:LANTERN_Z,r:.22,h:.55});

  cloisterRun(AX-27.5,56.8,AX-32.0,56.8,Y_UPPER,{w:4.6,h:3.75,rise:1.48,railLeft:false,railRight:true});
  cloisterRun(AX-32.0,56.8,AX-32.0,28.5,Y_UPPER,{w:4.6,h:3.75,rise:1.48,railLeft:true});
  cloisterRun(AX-32.0,11.5,AX-32.0,-14.0,Y_UPPER,{w:4.6,h:3.75,rise:1.48,railLeft:true});

  const zhF=localFrame(arch,-87.0,Y_UPPER,20.0,PI*.5);
  box(arch,m.granite,-87.0,Y_UPPER*.5,20.0,20.0,Y_UPPER,26.0);
  tangHallBody(zhF,22.4,15.2,5.65,5,3,{openFront:[2],colR:.27,dadoH:1.45});
  // Shadowed Tripitaka Library sanctuary interior with subtle recessed golden altar (zero glaring cream block!)
  zhF.box(m.doorShadow,0,2.8,-2.4,4.8,4.6,.35);
  zhF.box(m.gold,0,2.1,-1.8,1.5,2.2,.9);
  tangRoof(zhF,27.8,20.4,5.78,5.15,{kind:"xieshan",ridgeRatio:.56,flare:.52,chiwenScale:1.65});
  const zhPlaque=zhF.pt(0,4.55,7.75);
  closeQueue.plaques.push({x:zhPlaque.x,y:zhPlaque.y,z:zhPlaque.z,yaw:zhF.yaw,w:.92,h:1.65,text:"藏經閣",layout:"vert",bg:"#241d18",ink:"#e9be52"});

  // =========================================================================
  // 6. GRAND BUDDHA HALL (大雄寶殿, Y = 13.0 m terrace, 18.0 m ridge)
  // =========================================================================
  box(arch,m.granite,AX,Y_MAIN*.5,-32.5,64.0,Y_MAIN,40.0);
  box(arch,m.paving,AX,Y_MAIN+.03,-32.5,62.8,.08,38.8);
  stairs(arch,AX,-12.5,3.5,Y_MAIN,Y_UPPER,18.8,24,true);
  // Fix side balustrades: frame origin at z = 0 so rails sit flush along Grand Buddha terrace (-12.8 .. -51.5)!
  timberRail(localFrame(arch,0,Y_MAIN,-12.8,0),AX-31.0,AX-9.8,0,0,1.05);
  timberRail(localFrame(arch,0,Y_MAIN,-12.8,0),AX+9.8,AX+31.0,0,0,1.05);
  timberRail(localFrame(arch,0,Y_MAIN,0,0),AX-31.2,AX-31.2,-12.8,-51.5,1.05);
  timberRail(localFrame(arch,0,Y_MAIN,0,0),AX+31.2,AX+31.2,-12.8,-51.5,1.05);

  const gbF=localFrame(arch,AX,Y_MAIN,-33.0,0);
  // Photo-calibrated Grand Buddha Hall (upper_01.jpg & upper_03.jpg): 7 bays, deep dark glowing sanctuary, 19.3 m tall wudian roof!
  tangHallBody(gbF,46.4,27.0,7.85,7,5,{openFront:[2,3,4],colR:.35,plinthH:.55,dadoH:1.80});
  // Three Golden Buddhas (三世佛) set gracefully inside the shadowed sanctuary (matches upper_01.jpg solemn golden gleam!)
  for(const sx of [-1,0,1]){
    gbF.box(m.doorShadow,sx*6.6,4.0,-5.4,5.8,6.2,.5);
    gbF.box(m.gold,sx*6.6,1.6,-3.8,3.2,1.4,2.0);
    gbF.col(m.gold,sx*6.6,3.4,-3.8,1.18,2.3);
    inst(arch,m.gold,sphereGeo,AX+sx*6.6,Y_MAIN+5.05,-36.8,.68,.76,.68);
    inst(arch,m.gold,cyl,AX+sx*6.6,Y_MAIN+4.15,-37.6,1.88,.16,1.88,new T.Quaternion().setFromAxisAngle(v(1,0,0),PI*.5));
  }
  tangRoof(gbF,56.6,35.2,8.00,11.30,{kind:"wudian",ridgeRatio:.52,flare:.98,chiwenScale:2.55});
  closeQueue.plaques.push({x:AX,y:Y_MAIN+5.92,z:-33.0+13.62,yaw:0,w:2.30,h:2.05,text:"大雄寶殿",layout:"2col",bg:"#251e19",ink:"#efc558"});

  // =========================================================================
  // 7. BRILLIANCE POND (洛迦池), NE CLOISTERS & UNIVERSAL GATE HALL (普門, Y = 9.0 m)
  // =========================================================================
  cloisterRun(AX+28.2,56.8,-9.0,56.8,Y_UPPER,{w:4.4,h:3.65,rise:1.42,railRight:true});
  cloisterRun(-9.0,56.8,-9.0,42.5,Y_UPPER,{w:4.4,h:3.65,rise:1.42,railRight:true});
  cloisterRun(-9.0,42.5, 9.5,43.8,Y_UPPER,{w:4.4,h:3.65,rise:1.42,railRight:true});
  const archF=localFrame(arch,15.8,Y_UPPER,44.2,-.08);
  for(const s of [-1,1])for(const sz of [-1,1]){
    archF.col(m.dadoStone,s*5.2,.18,sz*1.8,.28,.22);
    archF.col(m.timber,s*5.2,2.85,sz*1.8,.22,5.3);
  }
  archF.box(m.timberDark,0,5.35,0,11.6,.42,4.2);
  tangRoof(archF,13.6,6.8,5.55,2.25,{kind:"xieshan",ridgeRatio:.60,flare:.34,rafters:false});
  cloisterRun(22.2,44.4,35.5,24.0,Y_UPPER,{w:4.4,h:3.65,rise:1.42,railRight:true});
  cloisterRun(-9.2,-4.0,11.2,4.6,Y_UPPER,{w:4.2,h:3.55,rise:1.38,railLeft:true});
  box(ground,m.lawn,14.5,Y_UPPER+.08,35.5,24.0,.08,8.5);
  box(ground,m.lawn,-4.5,Y_UPPER+.08,16.5,14.5,.08,14.0);
  cloudPine(9.2,Y_UPPER+.12,11.2,4.2,2.7,33);
  cloudPine(24.5,Y_UPPER+.12,35.0,4.6,2.8,44);

  for(let k=1;k<=11;k++){
    const rad=4.6+k*.88;
    disc(ground,k%2===0?m.pavingDark:m.paving,POND_X,Y_UPPER+.055-(k*.001),POND_Z,rad,.04);
  }
  disc(arch,m.graniteLight,POND_X,Y_UPPER+.28,POND_Z,4.20,.56);
  disc(arch,m.waterBed,POND_X,Y_UPPER+.42,POND_Z,3.62,.36);
  disc(arch,m.water,POND_X,Y_UPPER+.54,POND_Z,3.58,.08);
  disc(arch,m.granite,POND_X,Y_UPPER+.56,POND_Z,2.35,.05);
  disc(arch,m.water,POND_X,Y_UPPER+.59,POND_Z,2.24,.04);
  col(arch,m.whiteBronze,POND_X,Y_UPPER+.68,POND_Z,.08,.20);

  const ugF=localFrame(arch,UG_X,Y_UPPER,UG_Z,GY_YAW);
  // Photo-calibrated Universal Gate (upper_12.jpg): taller dramatic Tang xieshan roof (15.6 m) & lintel-hung "普門" plaque!
  tangHallBody(ugF,24.4,16.8,6.45,5,3,{openFront:[2],colR:.29,plinthH:.48,dadoH:1.68});
  ugF.box(m.gold,0,2.5,-2.2,1.6,2.6,1.0);
  tangRoof(ugF,31.2,23.2,6.60,9.10,{kind:"xieshan",ridgeRatio:.54,flare:.74,chiwenScale:2.18});
  const ugPlaque=ugF.pt(0,5.02,8.52);
  closeQueue.plaques.push({x:ugPlaque.x,y:ugPlaque.y,z:ugPlaque.z,yaw:GY_YAW,w:1.05,h:1.92,text:"普門",layout:"vert",bg:"#241d18",ink:"#efc558"});
  const troughPt=ugF.pt(-14.6,0,0.2);
  closeQueue.troughs.push({x:troughPt.x,y:Y_UPPER,z:troughPt.z,yaw:GY_YAW-PI*.5});

  // =========================================================================
  // 8. COMPASSION PATH (慈悲道), WATER BOWL (千處應供水盂) & 76 M GUAN YIN PRECINCT
  // =========================================================================
  const gyF=localFrame(arch,GY_X,0,GY_Z,GY_YAW);
  const gyG=localFrame(ground,GY_X,0,GY_Z,GY_YAW);

  // Compassion Path (慈悲道): continuous smoothly sloping grey granite promenade & flanking manicured green lawns
  // climbing gracefully from Y_UPPER (9.0) beside Universal Gate up to tranquil Water Bowl forecourt Y_BOWL (21.0 m)!
  const pathYAt=z=>mix(Y_UPPER,Y_BOWL,z<=56?1:Math.max(0,Math.min(1,(106-z)/50)));
  const pathSegs=14;
  for(let i=0;i<pathSegs;i++){
    const z0=mix(106,36,i/pathSegs),z1=mix(106,36,(i+1)/pathSegs);
    const y0=pathYAt(z0),y1=pathYAt(z1),ym=(y0+y1)*.5,zm=(z0+z1)*.5,segL=Math.abs(z0-z1)+.35;
    // Smooth continuous sloped promenade, pebble borders, manicured lawns & earthen embankments (ZERO stair-stepping!)
    gyG.quad(m.paving,[v(-5.2,y0+.14,z0),v(5.2,y0+.14,z0),v(5.2,y1+.14,z1),v(-5.2,y1+.14,z1)],
      [[0,i*.8],[2.4,i*.8],[2.4,(i+1)*.8],[0,(i+1)*.8]],UP);
    for(const s of [-1,1]){
      gyG.quad(m.pebble,[v(s*5.2,y0+.11,z0),v(s*5.9,y0+.11,z0),v(s*5.9,y1+.11,z1),v(s*5.2,y1+.11,z1)],null,UP);
      gyG.quad(m.lawn,[v(s*5.9,y0+.08,z0),v(s*16.8,y0+.08,z0),v(s*16.8,y1+.08,z1),v(s*5.9,y1+.08,z1)],null,UP);
      // Sloped green earth bank tapering down from lawn outer edge (x=±16.8) smoothly into hillside
      gyG.quad(m.hill,[v(s*16.8,y0+.06,z0),v(s*24.0,Math.max(0,y0-6.5),z0),v(s*24.0,Math.max(0,y1-6.5),z1),v(s*16.8,y1+.06,z1)],null,UP);
    }
    if(!far){
      for(const sx of [-2.8,0,2.8]){
        const za=zm+sx*.35-.55,zb=zm+sx*.35+.55;
        gyG.quad(m.pavingDark,[v(sx-.24,pathYAt(za)+.16,za),v(sx+.24,pathYAt(za)+.16,za),v(sx+.24,pathYAt(zb)+.16,zb),v(sx-.24,pathYAt(zb)+.16,zb)],null,UP);
      }
    }
    if(i%2===0&&i<pathSegs-1){
      for(const s of [-1,1]){
        const lp=gyF.pt(s*5.45,ym+.12,zm);
        closeQueue.stoneLanterns.push({x:lp.x,y:lp.y,z:lp.z,yaw:GY_YAW});
        const tp=gyF.pt(s*(11.2+((i%4)*0.4)),ym+.06,zm);
        cloudPine(tp.x,tp.y,tp.z,6.6+((i%3)*.7),3.2,i*19+s*5);
      }
    }
    if(i>=1&&i<=pathSegs-2){
      // Continuous sloped eastern stone boundary wall hugging the hillside lawn
      gyF.quad(m.plaster,[v(16.6,y0,z0),v(16.6,y1,z1),v(16.6,y1+2.1,z1),v(16.6,y0+2.1,z0)],null,v(-1,0,0));
      gyF.quad(m.plaster,[v(17.0,y0,z0),v(17.0,y0+2.1,z0),v(17.0,y1+2.1,z1),v(17.0,y1,z1)],null,v(1,0,0));
      gyF.quad(m.graniteLight,[v(16.55,y0+2.1,z0),v(17.05,y0+2.1,z0),v(17.05,y1+2.1,z1),v(16.55,y1+2.1,z1)],null,UP);
    }
  }

  if(far){
    gyF.box(m.bronze,0,Y_BOWL+.82,49.8,2.6,1.45,1.8);
  }else{
    gyF.box(m.water,0,Y_BOWL+1.42,49.8,2.25,.05,1.50);
  }

  // Circular 50 m diameter × 6.0 m high Dark-Grey Ashlar Granite Terrace / Buddhist Art Museum Drum
  gyF.disc(m.graniteDrum,0,Y_PODIUM*.5,0,25.0,Y_PODIUM);
  gyF.disc(m.graniteLight,0,Y_PODIUM+.08,0,25.2,.18);
  gyF.disc(m.paving,0,Y_PODIUM+.14,0,24.4,.08);
  gyF.box(m.graniteDrum,0,Y_PODIUM*.48,-24.2,22.0,Y_PODIUM*.96,10.0);
  // Flush recessed dark-bronze & grey-stone Buddhist Art Museum entrance portal on east-front drum curve (compassion_bowl.jpg!)
  gyF.box(m.graniteDark,16.4,Y_BOWL+2.3,18.6,6.4,4.4,1.6,.68);
  gyF.box(m.bronzeDark,16.7,Y_BOWL+4.1,18.9,6.6,.35,2.0,.68);
  gyF.box(m.doorShadow,16.8,Y_BOWL+2.0,19.0,4.6,3.6,1.2,.68);

  gyF.box(m.graniteDrum,0,Y_BOWL+3.0,28.5,14.6,6.0,11.8);
  stairs(arch,0,23.2,37.8,Y_PODIUM,Y_BOWL,10.6,26,false,GY_YAW,gyF);
  for(const s of [-1,1]){
    for(let k=0;k<5;k++){
      const tk=k/4,bz=mix(23.6,37.4,tk),by=mix(Y_PODIUM,Y_BOWL,tk);
      gyF.box(m.graniteLight,s*5.65,by+.62,bz,.34,1.24,.34);
      gyF.col(m.graniteLight,s*5.65,by+1.36,bz,.16,.24);
    }
    gyF.beam(m.graniteLight,v(s*5.65,Y_PODIUM+1.12,23.6),v(s*5.65,Y_BOWL+1.12,37.4),.24,.28);
  }
  for(let k=0;k<18;k++){
    const a0=mix(-PI*.82,PI*.82,k/18),a1=mix(-PI*.82,PI*.82,(k+1)/18);
    if(Math.abs((a0+a1)*.5)<.26)continue;
    const rP=24.4;
    gyF.beam(m.graniteLight,v(Math.sin(a0)*rP,Y_PODIUM+.98,Math.cos(a0)*rP),v(Math.sin(a1)*rP,Y_PODIUM+.98,Math.cos(a1)*rP),.22,.26);
    gyF.box(m.graniteLight,Math.sin(a0)*rP,Y_PODIUM+.52,Math.cos(a0)*rP,.26,1.02,.26);
  }

  if(far){
    gyF.disc(m.whiteLotus,0,Y_PODIUM+1.1,0,12.6,2.2);
    gyF.disc(m.whiteLotus,0,Y_PODIUM+4.0,0,13.2,3.8);
    gyF.disc(m.whiteLotus,0,Y_PODIUM+7.2,0,11.2,3.2);
    gyF.col(m.whiteBronze,0,Y_LOTUS_TOP+16.0,0,8.2,32.0);
    gyF.col(m.whiteBronze,0,Y_LOTUS_TOP+38.0,0,7.4,16.0);
    const shPt=gyF.pt(0,Y_LOTUS_TOP+46.0,0);
    inst(arch,m.whiteBronze,sphereGeo,shPt.x,shPt.y,shPt.z,8.2,3.4,5.0,GY_YAW);
    const hdPt=gyF.pt(0,Y_LOTUS_TOP+54.2,0);
    inst(arch,m.whiteBronze,sphereGeo,hdPt.x,hdPt.y,hdPt.z,3.6,5.2,3.6,GY_YAW);
    const crPt=gyF.pt(0,Y_LOTUS_TOP+59.4,0);
    inst(arch,m.whiteBronze,sphereGeo,crPt.x,crPt.y,crPt.z,2.4,2.0,2.2,GY_YAW);
    const pPt=gyF.pt(-3.9,Y_LOTUS_TOP+44.2,5.6);
    inst(arch,m.pearlGlow,sphereGeo,pPt.x,pPt.y,pPt.z,1.1,1.1,1.1);
  }

  // Surrounding forested hillside trees rooted solidly into the exact contoured hillY(tx, tz) slope (ZERO floating trunks!)
  for(const [tx,tz,th,ts] of [
    [-76, 48,11,4.8],[-80, -6,12,5.2],[-78,-38,13,5.5],
    [-64,-58,14,5.8],[-42,-58,15,6.2],[-18,-56,14,5.8],
    [  6,-32,14,5.8],[ 26,-42,15,6.0],[ 40,-68,15,6.2],
    [ -4,-18,12,5.4],[  5,-18,12,5.2],[ 14,-22,13,5.6],
    [ 48,-96,15,6.2],[ 58,-118,16,6.4],[ 96,-116,16,6.4],
    [104,-92,15,6.0],[ 94,-62,14,5.6],[ 76,-34,13,5.4],
    [ 48, 18,12,5.0],[ 34, 44,12,5.0],[  2, 72,11,4.8],
    [-12, 94,10,4.5],[-66, 92,11,4.8],[-88,118,11,4.8],
  ]){
    const gy=Math.max(0,hillY(tx,tz)-.45);
    bodhiTree(tx,gy,tz,th,ts);
  }

  if(!far&&typeof window.buildTszShanCloseDetails==="function"){
    window.buildTszShanCloseDetails({
      T,root,arch,ground,planting,lights,hk,m,greens,v,UP,PI,TAU,mix,rand,
      box,col,disc,beam,quad,mesh,inst,cube,cyl,tileCyl,sphereGeo,localFrame,closeQueue,
      AX,GY_X,GY_Z,GY_YAW,UG_X,UG_Z,POND_X,POND_Z,BOWL_X,BOWL_Z,LANTERN_Z,
      Y_GATE,Y_VISTA,Y_LOWER,Y_UPPER,Y_MAIN,Y_BOWL,Y_PODIUM,Y_LOTUS_TOP,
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

  // Calibrated viewer camera presets showcasing every signature angle unobstructed
  const day=[1.0,1.0,1.0],night=[.22,.22,.34];
  root.userData.detailViews={
    overview:{target:[8,28,-12],theta:-.46,phi:1.06,span:242,frameWidth:265,lightScale:day,
      mobile:{theta:-.38,phi:1.02,span:265,frameWidth:235}},
    guanyin:{target:[GY_X,Y_PODIUM+35,GY_Z],theta:GY_YAW-.12,phi:1.45,distance:92,fieldOfView:48,lightScale:day,
      mobile:{distance:108,fieldOfView:54}},
    compassion:{target:[GY_X-10,Y_PODIUM+24,GY_Z+18],theta:GY_YAW-.03,phi:1.44,distance:104,fieldOfView:54,lightScale:day,
      mobile:{distance:114,fieldOfView:60}},
    mainhall:{target:[AX+10,Y_MAIN+18,-26],theta:-.34,phi:1.42,distance:74,fieldOfView:54,lightScale:day,
      mobile:{distance:82,fieldOfView:60}},
    universal:{target:[UG_X-2,Y_UPPER+22,UG_Z+2],theta:GY_YAW-.12,phi:1.39,distance:68,fieldOfView:56,lightScale:day,
      mobile:{distance:74,fieldOfView:62}},
    courtyard:{target:[AX,Y_UPPER+5.0,37],theta:PI-.06,phi:1.43,distance:30,fieldOfView:52,lightScale:day,
      mobile:{distance:36,fieldOfView:58}},
    maingate:{target:[AX-4,Y_LOWER+7.4,92],theta:-.26,phi:1.45,distance:41,fieldOfView:50,lightScale:day,
      mobile:{distance:47,fieldOfView:56}},
    roof:{target:[4,18,6],theta:0,phi:.22,span:298,frameWidth:258,lightScale:day,
      mobile:{span:316,frameWidth:268}},
    night:{target:[16,30,-16],theta:-.42,phi:1.22,distance:176,fieldOfView:50,
      lightScale:night,exposure:1.28,mobile:{distance:196,fieldOfView:56}},
  };
  root.userData.setPreviewView=view=>{
    const isNight=!far&&view==="night";
    lights.visible=isNight;
    hk.strength.value=isNight?.20:1;
  };
  return root;
};
