/* Chi Lin Nunnery (志蓮淨苑), 5 Chi Lin Drive, Diamond Hill.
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
  const cyl=new T.CylinderGeometry(1,1,1,far?7:14);
  const tileCyl=new T.CylinderGeometry(1,1,1,far?4:6,1,true);
  // Crisp faceted botanical rock/canopy polyhedron (avoids smooth plastic egg look)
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
  const col=(p,m,x,y,z,r,h)=>inst(p,m,cyl,x,y,z,r,h,r,0);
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

  // High-key neutral procedural grain maps (mean ~0.85 so material.color sets true ACESFilmic sRGB albedo)
  function makeGrain(base,strokes,seed,vertical){
    const t=hk.canvas(256,256,(c,w,h)=>{
      const r=hk.rng(seed);
      c.fillStyle=base;c.fillRect(0,0,w,h);
      for(let i=0;i<3800;i++){
        c.fillStyle=strokes[i%strokes.length];
        const x=r()*w,y=r()*h;
        c.fillRect(x,y,vertical?.9+r()*1.6:1+r()*3.5,vertical?10+r()*38:1+r()*3.5);
      }
    });
    t.wrapT=T.RepeatWrapping;return t;
  }
  function makePaving(){
    const t=hk.canvas(512,512,(c,w,h)=>{
      const r=hk.rng(4021),cols=8,rows=16,cw=w/cols,ch=h/rows;
      c.fillStyle="#bbb9b0";c.fillRect(0,0,w,h);
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
        const v=222+Math.round((r()-.5)*14);
        c.fillStyle=`rgb(${v+2},${v+1},${v-3})`;
        c.fillRect(i*cw+1.4,j*ch+1.4,cw-2.8,ch-2.8);
      }
      for(let i=0;i<4200;i++){
        c.fillStyle=i%2?"#ffffff22":"#75746c1a";
        c.fillRect(r()*w,r()*h,1.5,1.5);
      }
    });
    t.wrapT=T.RepeatWrapping;return t;
  }
  function makeTileTex(){
    const t=hk.canvas(256,256,(c,w,h)=>{
      const r=hk.rng(9102);
      c.fillStyle="#c8cdd2";c.fillRect(0,0,w,h);
      const ribs=16,rw=w/ribs;
      for(let i=0;i<ribs;i++){
        const x=i*rw,s=194+Math.round((r()-.5)*16);
        c.fillStyle=`rgb(${s},${s+4},${s+8})`;c.fillRect(x+2,0,rw-4,h);
        c.fillStyle="#f2f6fa52";c.fillRect(x+4,0,2.8,h);
        c.fillStyle="#6c737a64";c.fillRect(x+rw-3,0,3,h);
      }
      for(let y=0;y<h;y+=24){c.fillStyle="#5d636a40";c.fillRect(0,y,w,1.8);}
    });
    t.wrapT=T.RepeatWrapping;return t;
  }

  const woodTex=far?null:makeGrain("#dcd2ca",["#b59e904a","#efe5dc46","#9a80723c","#f5ece438"],101,true);
  const stoneTex=far?null:makeGrain("#e2e0d8",["#c4c2b858","#f6f4ec52","#aeaca23a","#ebe9e048"],202,false);
  const pavingTex=far?null:makePaving();
  const tileTex=far?null:makeTileTex();
  const mat=(color,roughness=.82,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});

  // Materials calibrated directly to Wikimedia Commons daylight reference photos
  const m={
    timber:mat("#7f4936",.72,woodTex?{map:woodTex,bumpMap:woodTex,bumpScale:.020}:{}),
    timberDark:mat("#593225",.78,woodTex?{map:woodTex,bumpMap:woodTex,bumpScale:.016}:{}),
    timberWarm:mat("#9b5d44",.66,woodTex?{map:woodTex,bumpMap:woodTex,bumpScale:.015}:{}),
    plaster:mat("#efeae0",.92,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.012}:{}),
    granite:mat("#cccbc2",.88,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.024}:{}),
    graniteLight:mat("#dedcd4",.86,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.018}:{}),
    graniteDark:mat("#9d9c94",.90,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.028}:{}),
    paving:mat("#dcdad2",.86,pavingTex?{map:pavingTex,bumpMap:pavingTex,bumpScale:.015}:{}),
    axisStrip:mat("#eceae2",.82,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.010}:{}),
    whiteStone:mat("#f1f0ea",.78,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.014}:{}),
    tile:mat("#646c75",.64,tileTex?{map:tileTex,bumpMap:tileTex,bumpScale:.026}:{}),
    tileRidge:mat("#495058",.60,tileTex?{map:tileTex,bumpMap:tileTex,bumpScale:.018}:{}),
    tileRim:mat("#a5adb5",.68),
    gold:mat("#e8bc4c",.28,{metalness:.62}),
    goldBright:mat("#f7d472",.24,{metalness:.68}),
    bronze:mat("#4e463b",.40,{metalness:.55}),
    bronzeDark:mat("#37322a",.46,{metalness:.50}),
    curtain:mat("#a67c52",.88),
    doorShadow:mat("#2b1e18",.94),
    water:mat("#287870",.16,{metalness:.22}),
    waterBed:mat("#1f4d47",.95),
    moss:mat("#4e783a",.94),
    soil:mat("#685c48",.96),
    rock:mat("#8a887f",.92,stoneTex?{map:stoneTex,bumpMap:stoneTex,bumpScale:.05}:{}),
    rockPurple:mat("#66474d",.74),
    lotusPad:mat("#4f873c",.84,{side:T.DoubleSide}),
    lotusPink:mat("#ee8eb0",.72),
    lotusWhite:mat("#fbf6ee",.76),
    lotusViolet:mat("#ae8ad8",.74),
    bougainvillea:mat("#d43a8e",.84),
    bark:mat("#6c5643",.94),
    lanternGlow:mat("#ffd27d",.32,{emissive:"#ffae42",emissiveIntensity:.95}),
    interiorGlow:mat("#ffe2a8",.52,{emissive:"#f4ae4c",emissiveIntensity:.55}),
  };
  const greens=["#2f5e32","#3d6f3a","#4d8042","#28502c","#598b49"].map(c=>mat(c,.92));
  hk.masonry(m.granite,1.6,.8,1);
  hk.masonry(m.graniteLight,1.4,.7,1);
  hk.satin(m.gold,.32);
  hk.satin(m.goldBright,.36);
  hk.satin(m.bronze,.26);
  hk.glass("chi_lin_pond_water",m.water,.34,36,2.4);

  function localFrame(parent,x,y,z,yaw=0){
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const pt=(lx,ly,lz)=>v(x+lx*c+lz*s,y+ly,z-lx*s+lz*c);
    return {
      p:parent,x,y,z,yaw,pt,
      box:(mt,lx,ly,lz,w,h,d,r=0)=>{
        const q=pt(lx,ly,lz);box(parent,mt,q.x,q.y,q.z,w,h,d,yaw+r);
      },
      col:(mt,lx,ly,lz,rad,h)=>{const q=pt(lx,ly,lz);col(parent,mt,q.x,q.y,q.z,rad,h);},
      beam:(mt,a,b,w,d=w,g=cube)=>beam(parent,mt,pt(a.x,a.y,a.z),pt(b.x,b.y,b.z),w,d,g),
      quad:(mt,pts,uvs=null,up=null)=>quad(parent,mt,pts.map(q=>pt(q.x,q.y,q.z)),uvs,up),
    };
  }

  const closeQueue={
    chiwens:[],     // {x,y,z,yaw,scale}
    dougongs:[],    // {x,y,z,yaw,scale}
    baodings:[],    // {x,y,z,scale}
    plaques:[],     // {x,y,z,yaw,w,h,text,vertical,reverse,bg,ink}
    roofRibs:[],    // {f,ptFn,spanW,isSide,rafters}
    spouts:[],      // {x,y,z,yaw}
    lotusPonds:[],  // {x0,x1,z0,z1,y}
    lanternGlows:[],// {x,y,z,r,h}
  };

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
    }=opts;
    const hw=w*.5,hd=d*.5;
    const curveY=t=>rise*(.32*t+.68*t*t);
    const eaveFlare=(u,t)=>flare*(Math.abs(2*u-1)**3.2)*((1-t)**3.4);

    function emitSlope(ptFn,spanW,isSide=false){
      const nu=far?4:(spanW>22?10:7),nt=far?4:7;
      for(let a=0;a<nu;a++)for(let b=0;b<nt;b++){
        const u0=a/nu,u1=(a+1)/nu,t0=b/nt,t1=(b+1)/nt;
        const p00=ptFn(u0,t0),p10=ptFn(u1,t0),p11=ptFn(u1,t1),p01=ptFn(u0,t1);
        f.quad(matSlope,[p00,p10,p11,p01],
          [[u0*spanW*.8,t0*3],[u1*spanW*.8,t0*3],[u1*spanW*.8,t1*3],[u0*spanW*.8,t1*3]],UP);
        f.quad(m.timberDark,[p00.clone().add(v(0,-.08,0)),p01.clone().add(v(0,-.08,0)),
          p11.clone().add(v(0,-.08,0)),p10.clone().add(v(0,-.08,0))],null,v(0,-1,0));
      }
      const ne=far?4:9;
      for(let i=0;i<ne;i++){
        const a=ptFn(i/ne,0),b=ptFn((i+1)/ne,0);
        f.beam(m.tileRim,a.clone().add(v(0,.025,0)),b.clone().add(v(0,.025,0)),.09,.09);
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
          f.beam(matRidge,ptFn(0,j/nr).add(v(0,.10,0)),ptFn(0,(j+1)/nr).add(v(0,.10,0)),.14,.16);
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
        f.quad(m.timberWarm,[v(x,y,-hd*.95),v(x,y,hd*.95),v(x,y+rise,0)]);
        f.quad(m.timberWarm,[v(x,y,hd*.95),v(x,y,-hd*.95),v(x,y+rise,0)]);
        for(const zs of [-1,1]){
          for(let j=0;j<(far?3:5);j++){
            const t0=j/(far?3:5),t1=(j+1)/(far?3:5);
            f.beam(matRidge,v(x,y+curveY(t0)+.09,zs*hd*(1-t0)),v(x,y+curveY(t1)+.09,zs*hd*(1-t1)),.15,.15);
          }
        }
      }
      f.box(matRidge,0,y+rise+.14,0,w+.18,.26,.22);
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
        f.quad(m.timberWarm,[v(gx,gy,-gz),v(gx,gy,gz),v(gx,y+rise,0)]);
        f.quad(m.timberWarm,[v(gx,gy,gz),v(gx,gy,-gz),v(gx,y+rise,0)]);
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
    }

    const nr=far?4:9;
    for(let i=0;i<nr;i++){
      const a=i/nr,b=(i+1)/nr;
      const xa=mix(-hr,hr,a),xb=mix(-hr,hr,b);
      const ya=y+rise+.16+.14*((2*a-1)**2),yb=y+rise+.16+.14*((2*b-1)**2);
      f.beam(matRidge,v(xa,ya,0),v(xb,yb,0),.26,.36);
    }

    for(const s of [-1,1]){
      const rx=s*hr,ry=y+rise+.24;
      if(chiwenScale>0){
        if(far){
          f.box(m.gold,rx-s*.12*chiwenScale,ry+.50*chiwenScale,0,.58*chiwenScale,.98*chiwenScale,.26*chiwenScale);
        }else{
          const wp=f.pt(rx,ry,0);
          closeQueue.chiwens.push({x:wp.x,y:wp.y,z:wp.z,yaw:f.yaw+(s>0?PI:0),scale:chiwenScale});
        }
      }else{
        f.box(matRidge,rx,ry+.24,0,.28,.54,.30);
      }
    }
  }

  // Timber bay wall & colonnade builder — dougong sits strictly BELOW roof eave (zero poke-through!)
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
      frontRail=false,
    }=opts;
    const hw=w*.5,hd=d*.5,bw=w/baysX,bd=d/baysZ;
    // Seat dougong capital cleanly under the eave beam so its 1.50*scale height never pierces the tiled slope
    const dgBaseY=h-1.36*dougongScale;
    const colH=addDougong?Math.max(1.2,dgBaseY+.08):h-.10;

    for(const sz of [-1,1]){
      const z=sz*hd;
      for(let i=0;i<=baysX;i++){
        const x=-hw+i*bw;
        f.col(m.graniteLight,x,.14,z,colR*1.42,.28);
        f.col(m.timber,x,colH*.5+.1,z,colR,colH);
        if(addDougong&&!far){
          const wp=f.pt(x,dgBaseY,z);
          closeQueue.dougongs.push({x:wp.x,y:wp.y,z:wp.z,yaw:f.yaw+(sz<0?PI:0),scale:dougongScale});
        }
        if(i<baysX){
          const cx=x+bw*.5;
          if(addDougong&&!far&&baysX<=5){
            const wp=f.pt(cx,dgBaseY+.10,z);
            closeQueue.dougongs.push({x:wp.x,y:wp.y,z:wp.z,yaw:f.yaw+(sz<0?PI:0),scale:dougongScale*.84});
          }
          const isOpen=(sz>0&&openBays.includes(i))||(sz<0&&openBack&&openBays.includes(i));
          const wallZ=z-sz*.22;
          const beamTop=addDougong?dgBaseY+.06:h-.32;
          if(isOpen){
            f.box(m.timber,cx,beamTop-.24,wallZ,bw-colR*1.8,.48,.20);
            if(curtainDoors){
              f.box(m.doorShadow,cx,(beamTop-.5)*.5,wallZ-.18,bw-colR*2.2,beamTop-.5,.12);
              f.box(m.curtain,cx,beamTop-.95,wallZ+.02,bw-colR*2.1,.78,.06);
              if(!far){
                for(let k=0;k<6;k++)f.box(m.timberWarm,cx+(k-2.5)*(bw*.12),beamTop-.32,wallZ+.05,.055,.42,.08);
              }
            }else if(!far){
              for(let k=0;k<5;k++)f.box(m.timberWarm,cx+(k-2)*(bw*.13),beamTop-.30,wallZ+.03,.055,.40,.07);
            }
          }else{
            const wallMat=plasterAll?m.plaster:m.timber;
            f.box(wallMat,cx,.66,wallZ,bw-colR*1.6,1.32,.22);
            f.box(plasterAll?m.plaster:m.timber,cx,beamTop-.30,wallZ,bw-colR*1.6,.68,.22);
            const wh=beamTop-1.96,wy=1.32+wh*.5;
            if(wh>.35){
              f.box(plasterAll?m.plaster:m.timberDark,cx,wy,wallZ-.05,bw-colR*1.7,wh,.10);
              if(!far&&!plasterAll){
                const slats=Math.max(4,Math.round((bw-colR*2)/.28));
                for(let k=0;k<slats;k++){
                  const sx=cx+mix(-(bw*.42),(bw*.42),(k+.5)/slats);
                  f.box(m.timberWarm,sx,wy,wallZ+.05,.058,wh-.08,.075);
                }
              }
            }
          }
        }
      }
      // Architrave (闌額) directly below dougong + upper wall fascia behind brackets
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
        f.col(m.timber,x,colH*.5+.1,z,colR,colH);
      }
      const wallM=(plasterSides||plasterAll)?m.plaster:m.timber;
      f.box(wallM,x-sx*.16,h*.48,0,.22,h-.2,d-colR*2);
      f.box(m.timber,x,h-.28,0,.30,.32,d+colR*2.2);
      if(!far&&!plasterSides&&!plasterAll){
        for(let j=0;j<baysZ;j++){
          const cz=-hd+(j+.5)*bd;
          for(let k=0;k<5;k++)f.box(m.timberWarm,x-sx*.04,colH*.56,cz+(k-2)*(bd*.12),.06,colH*.38,.055);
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
      if(!far)f.col(m.bronzeDark,x,y+h+.14,z,.08,.18);
    }
  }

  function stoneBalustrade(parent,x0,z0,x1,z1,y,h=.86){
    const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz);
    if(len<.2)return;
    const yaw=Math.atan2(dx,dz)-PI*.5;
    const f=localFrame(parent,(x0+x1)*.5,y,(z0+z1)*.5,yaw);
    const hl=len*.5;
    f.box(m.graniteLight,0,h,0,len+.12,.12,.15);
    f.box(m.granite,0,h*.52,0,len,.09,.12);
    f.box(m.granite,0,.14,0,len,.18,.18);
    const n=Math.max(2,Math.round(len/1.75));
    for(let i=0;i<=n;i++){
      const px=mix(-hl,hl,i/n);
      f.box(m.graniteLight,px,h*.55,0,.18,h+.16,.18);
      if(!far&&(i===0||i===n||i%2===0))f.col(m.goldBright,px,h+.18,0,.082,.16);
      if(!far&&i<n){
        const mx=mix(-hl,hl,(i+.5)/n);
        f.box(m.granite,mx,h*.52,0,.10,h*.74,.10);
      }
    }
  }

  // Crisp full-step granite staircase (each step extends down to yBot with visible dark riser reveal — ZERO flat ramp bury!)
  function stairs(parent,cx,zTop,zBot,yTop,yBot,width,stepsN,railMat=m.timberWarm){
    const rise=yTop-yBot;
    const f=localFrame(parent,cx,0,0,0);
    const midZ=(zTop+zBot)*.5,midY=(yTop+yBot)*.5;
    const n=far?Math.min(6,stepsN):stepsN;
    const stepD=Math.abs(zBot-zTop)/n;
    const dir=Math.sign(zBot-zTop);
    for(let i=0;i<n;i++){
      const topY=mix(yTop,yBot,(i+.5)/n);
      const hStep=Math.max(.12,topY-yBot);
      const sz=zTop+dir*(i+.5)*stepD;
      f.box(m.graniteLight,0,yBot+hStep*.5,sz,width,hStep,stepD+.03);
      if(!far){
        // Crisp dark riser line along the outer edge of each granite tread so steps read unmistakably
        f.box(m.graniteDark,0,topY-.035,sz+dir*(stepD*.5+.008),width,.055,.025);
      }
    }
    for(const s of [-1,1]){
      const sx=s*(width*.5+.26);
      // Sloped solid granite cheek wall (stringer) following exact stair slope
      const segs=far?2:6;
      for(let j=0;j<segs;j++){
        const tz=mix(zTop,zBot,(j+.5)/segs),ty=mix(yTop,yBot,(j+.5)/segs);
        const hW=Math.max(.2,ty-yBot+.28);
        f.box(m.granite,sx,yBot+hW*.5,tz,.38,hW,Math.abs(zBot-zTop)/segs+.08);
      }
      if(railMat){
        f.beam(railMat,v(sx,yTop+.96,zTop),v(sx,yBot+.96,zBot),.13,.14);
        f.beam(m.timber,v(sx,yTop+.50,zTop),v(sx,yBot+.50,zBot),.10,.11);
        for(const [py,pz] of [[yTop,zTop],[midY,midZ],[yBot,zBot]]){
          f.box(railMat,sx,py+.52,pz,.18,1.12,.18);
          if(!far)f.col(m.bronzeDark,sx,py+1.16,pz,.095,.20);
        }
      }
    }
  }

  // Faceted multi-tuft cloud-pruned bonsai pine pads (羅漢松 / 黑松) — authentic layered botanical silhouette
  function pineCloud(x,y,z,rx,ry,rz,gm,rot){
    inst(planting,gm,tuftGeo,x,y,z,rx,ry,rz,rot);
    if(!far){
      inst(planting,gm,tuftGeo,x+rx*.38,y-.06*ry,z+rz*.24,rx*.62,ry*.82,rz*.64,rot+1.3);
      inst(planting,gm,tuftGeo,x-rx*.34,y+.05*ry,z-rz*.28,rx*.58,ry*.78,rz*.58,rot+2.7);
    }
  }

  function bonsaiPlanter(x,y,z,scale=1.0,withPink=false){
    box(arch,m.granite,x,y+.14*scale,z,1.34*scale,.28*scale,1.34*scale);
    box(arch,m.graniteDark,x,y+.38*scale,z,1.10*scale,.24*scale,1.10*scale);
    box(arch,m.graniteLight,x,y+.66*scale,z,1.46*scale,.34*scale,1.46*scale);
    box(arch,m.soil,x,y+.84*scale,z,1.22*scale,.08*scale,1.22*scale);
    // Slightly tilted gnarled bonsai trunk + branch arms
    beam(planting,m.bark,v(x,y+.84*scale,z),v(x+.14*scale,y+1.68*scale,z-.08*scale),.15*scale,.15*scale,cyl);
    beam(planting,m.bark,v(x+.08*scale,y+1.26*scale,z),v(x-.48*scale,y+1.52*scale,z+.22*scale),.09*scale,.09*scale,cyl);
    beam(planting,m.bark,v(x+.10*scale,y+1.40*scale,z-.04*scale),v(x+.52*scale,y+1.60*scale,z-.18*scale),.09*scale,.09*scale,cyl);
    const pads=[
      [.12,1.98,-.06,.78,.24,.72],
      [-.52,1.58,.24,.56,.20,.52],
      [.56,1.68,-.20,.58,.21,.54],
      [.04,1.34,.46,.48,.18,.45],
    ];
    pads.forEach(([px,py,pz,rx,ry,rz],idx)=>{
      const gm=withPink&&idx===1?m.bougainvillea:greens[(Math.round(Math.abs(x+z))+idx)%greens.length];
      pineCloud(x+px*scale,y+py*scale,z+pz*scale,rx*scale,ry*scale,rz*scale,gm,idx*1.1+x);
    });
  }

  function courtyardPine(x,y,z,h=3.6,spread=2.2,withPink=false){
    beam(planting,m.bark,v(x,y,z),v(x+.18,y+h*.72,z-.12),.22,.22,cyl);
    const tiers=far?2:4;
    for(let i=0;i<tiers;i++){
      const ang=i*2.1+(x+z)*.3,rad=i===0?0:spread*.44*(1-i*.10);
      const py=y+h*(.56+i*.15),rx=spread*(.48-i*.05),ry=.28+i*.05;
      const gm=withPink&&i===1?m.bougainvillea:greens[(Math.abs(Math.round(x*3+z))+i)%greens.length];
      pineCloud(x+Math.cos(ang)*rad,py,z+Math.sin(ang)*rad,rx,ry,rx*.88,gm,ang);
    }
  }

  // =========================================================================
  // LEVEL 0 -> LEVEL 1: GRANITE RETAINING PODIUM & SHAN MEN FORECOURT (Y=0..6.40)
  // South edge terminates cleanly at Z = 79.95 m (flush with Nan Lian Ping Qiao at Z=80.1..80.6, Y=5.34 m)
  // =========================================================================
  const Y_FORE=5.34, Y_L1=6.40, Y_L2=8.80, Y_L3=10.60, Y_L4=11.20;

  // Main ground apron & street base under podium (scenery; ends at Z = 79.90 m, north of Ping Qiao)
  box(ground,m.graniteDark,0,-.15,-1.2,94,.30,162.2);

  // Front forecourt deck meeting Ping Qiao at Z = 79.95, Y = 5.34 m
  box(arch,m.granite,0,Y_FORE*.5,73.7,26.0,Y_FORE,12.5);
  box(arch,m.paving,0,Y_FORE-.04,73.7,25.6,.10,12.45);
  box(arch,m.axisStrip,0,Y_FORE+.015,73.7,5.2,.04,12.4);
  for(const s of [-1,1]){
    box(arch,m.granite,s*25.5,Y_FORE*.44,70.2,25.0,Y_FORE*.88,9.2);
    box(arch,m.graniteLight,s*25.5,Y_FORE*.89,70.2,25.4,.22,9.5);
    // Horizontal stone cornice trim on front retaining wall
    box(arch,m.graniteLight,s*25.5,Y_FORE*.48,74.85,25.2,.24,.18);
    stairs(arch,s*22.5,73.8,77.6,Y_FORE*.88,.2,6.2,12,m.granite);
    stoneBalustrade(arch,s*12.7,67.6,s*12.7,79.6,Y_FORE,.92);
    for(const pz of [70.4,74.8,78.2]){
      box(arch,m.granite,s*5.2,Y_FORE+.36,pz,2.7,.72,2.5);
      box(arch,m.graniteLight,s*5.2,Y_FORE+.75,pz,2.9,.12,2.7);
      courtyardPine(s*5.2,Y_FORE+.80,pz,2.35,1.42,false);
      if(!far)col(arch,m.bronze,s*3.9,Y_FORE+1.06,pz,.24,.56);
    }
    box(arch,m.graniteLight,s*12.7,Y_FORE+1.15,79.3,1.25,2.30,1.25);
    if(!far)col(arch,m.bronze,s*12.7,Y_FORE+2.68,79.3,.32,.78);
  }
  closeQueue.plaques.push({x:8.2,y:Y_FORE+1.45,z:79.88,yaw:0,w:3.2,h:.92,text:"志蓮淨苑",vertical:false,reverse:false,bg:"#2d2926",ink:"#ecd078"});
  closeQueue.plaques.push({x:-12.7,y:Y_FORE+1.15,z:79.96,yaw:0,w:.92,h:1.45,text:"蓮園",vertical:true,reverse:false,bg:"#6e5a44",ink:"#1e1a16"});

  // Central 7-step granite stair climbing from Forecourt (Y=5.34) to Shan Men threshold (Y=6.40)
  stairs(arch,0,64.8,67.7,Y_L1,Y_FORE,5.8,7,m.timberWarm);
  inst(arch,m.rockPurple,rockGeo,-4.1,Y_FORE+1.15,65.4,.85,1.35,.68,.4);

  // =========================================================================
  // LEVEL 1: LOTUS POND COURTYARD (蓮池院, Y = 6.40 m, Z = 18.0 .. 65.2 m)
  // Sub-base top is Y_L1 - 0.65 (5.75 m) so all 4 turquoise lotus ponds are TRUE sunken water basins!
  // =========================================================================
  const subH=Y_L1-.65;
  box(arch,m.granite,0,subH*.5,41.6,70.0,subH,47.2);
  // Horizontal retaining cornice around Level 1 outer plinth
  box(arch,m.graniteLight,0,Y_L1-.12,65.25,70.4,.24,.22);
  for(const s of [-1,1])box(arch,m.graniteLight,s*35.1,Y_L1-.12,41.6,.22,.24,47.4);

  // Courtyard paving slabs (thickness 0.65 m sitting atop subH -> top = Y_L1 = 6.40 m, framing 4 recessed ponds!)
  const walkH=.65, walkY=subH+walkH*.5;
  // Central N-S axial walkway (X = -4.9..+4.7 -> width 9.6 m, Z = 18.0..65.2)
  box(arch,m.paving,-.1,walkY,41.6,9.6,walkH,47.2);
  box(arch,m.axisStrip,-.1,Y_L1+.018,41.6,1.65,.036,44.4);
  // Central E-W cross walkway between north & south pond pairs (Z = 38.8..44.2 -> depth 5.4 m)
  box(arch,m.paving,0,walkY,41.5,70.0,walkH,5.4);
  box(arch,m.axisStrip,0,Y_L1+.018,41.5,58.0,.036,1.35);
  // North, South, West & East perimeter walkways around the 4 ponds
  box(arch,m.paving,0,walkY,23.9,70.0,walkH,11.8);  // Z = 18.0..29.8
  box(arch,m.paving,0,walkY,59.25,70.0,walkH,11.9); // Z = 53.3..65.2
  box(arch,m.paving,-27.1,walkY,41.6,15.8,walkH,47.2); // X = -35.0..-19.2
  box(arch,m.paving,26.95,walkY,41.6,16.1,walkH,47.2); // X = +18.9..+35.0

  // Four Symmetrical Sunken Square/Rectangular Turquoise Lotus Ponds (exact OSM bounds!)
  const ponds=[
    {x0:-19.2,x1:-4.9,z0:29.8,z1:38.8},
    {x0:4.7, x1:18.9,z0:29.9,z1:38.8},
    {x0:-19.4,x1:-5.1,z0:44.2,z1:53.3},
    {x0:4.8, x1:18.8,z0:44.4,z1:53.3},
  ];
  const waterY=Y_L1-.18; // 6.22 m — 18 cm recessed below walkway, 47 cm above sub-base!
  for(const pd of ponds){
    const cx=(pd.x0+pd.x1)*.5,cz=(pd.z0+pd.z1)*.5,pw=pd.x1-pd.x0,pdh=pd.z1-pd.z0;
    box(arch,m.waterBed,cx,subH+.06,cz,pw-.1,.12,pdh-.1);
    box(arch,m.water,cx,waterY,cz,pw-.15,.05,pdh-.15);
    // Granite pond coping rim sitting cleanly around basin edges
    box(arch,m.graniteLight,cx,Y_L1+.08,pd.z0,pw+.45,.26,.44);
    box(arch,m.graniteLight,cx,Y_L1+.08,pd.z1,pw+.45,.26,.44);
    box(arch,m.graniteLight,pd.x0,Y_L1+.08,cz,.44,.26,pdh+.45);
    box(arch,m.graniteLight,pd.x1,Y_L1+.08,cz,.44,.26,pdh+.45);
    stoneBalustrade(arch,pd.x0,pd.z0,pd.x1,pd.z0,Y_L1+.20,.82);
    stoneBalustrade(arch,pd.x0,pd.z1,pd.x1,pd.z1,Y_L1+.20,.82);
    stoneBalustrade(arch,pd.x0,pd.z0,pd.x0,pd.z1,Y_L1+.20,.82);
    stoneBalustrade(arch,pd.x1,pd.z0,pd.x1,pd.z1,Y_L1+.20,.82);
    if(!far){
      closeQueue.lotusPonds.push({x0:pd.x0,x1:pd.x1,z0:pd.z0,z1:pd.z1,y:waterY+.03});
      const innerX=cx<0?pd.x1-.22:pd.x0+.22;
      const spoutYaw=cx<0?-PI*.5:PI*.5;
      closeQueue.spouts.push({x:innerX,y:Y_L1-.04,z:cz-2.1,yaw:spoutYaw});
      closeQueue.spouts.push({x:innerX,y:Y_L1-.04,z:cz+2.1,yaw:spoutYaw});
    }
  }

  for(const [bx,bz,sc,pink] of [
    [-4.2,53.6,1.02,false],[4.2,53.6,1.02,false],
    [-4.2,44.4,.96,false],[4.2,44.4,.96,false],
    [-4.2,38.4,.96,false],[4.2,38.4,.96,false],
    [-4.2,29.6,1.04,true],[4.2,29.6,1.04,true],
    [-10.8,40.3,.90,false],[10.8,40.3,.90,false],
    [-10.8,42.7,.90,false],[10.8,42.7,.90,false],
    [-20.6,34.3,.95,false],[20.6,34.3,.95,false],
    [-20.6,48.8,.95,false],[20.6,48.8,.95,false],
  ]){
    bonsaiPlanter(bx,Y_L1,bz,sc,pink);
  }

  // Central Bronze Tang Eternal Lantern (長明燈)
  col(arch,m.whiteStone,0,Y_L1+.12,41.5,.95,.24);
  if(far){
    col(arch,m.bronze,0,Y_L1+1.3,41.5,.28,2.2);
    col(arch,m.bronze,0,Y_L1+2.6,41.5,.68,.42);
  }
  closeQueue.lanternGlows.push({x:0,y:Y_L1+2.28,z:41.5,r:.32,h:.56});

  // Twin Carved White Stone Pagoda Lanterns (白石燈籠)
  for(const s of [-1,1]){
    if(far){
      col(arch,m.whiteStone,s*7.8,Y_L1+1.8,25.0,.34,3.6);
      box(arch,m.whiteStone,s*7.8,Y_L1+3.2,25.0,1.15,.30,1.15);
    }
    closeQueue.lanternGlows.push({x:s*7.8,y:Y_L1+2.80,z:25.0,r:.20,h:.36});
  }

  // SHAN MEN (山門 — 3 bays × 2 bays single-eave hip-and-gable gate)
  const shanF=localFrame(arch,0,Y_L1,61.5,0);
  shanF.box(m.graniteDark,0,.04,0,15.6,.10,7.8);
  timberHallBody(shanF,14.8,6.8,4.65,3,2,{openBays:[1],openBack:true,colR:.23,dougongScale:.84});
  tangRoof(shanF,18.4,10.4,4.82,2.85,{kind:"xieshan",ridgeRatio:.58,flare:.44});
  closeQueue.plaques.push({x:0,y:Y_L1+3.72,z:65.12,yaw:0,w:2.35,h:.96,text:"山門",vertical:false,reverse:true,bg:"#1b1c1d",ink:"#f0cb66"});

  for(const s of [-1,1]){
    const sf=localFrame(arch,s*18.6,Y_L1,61.5,0);
    timberHallBody(sf,22.0,5.0,3.25,6,1,{openBays:[],colR:.17,addDougong:false});
    tangRoof(sf,22.8,7.0,3.35,1.65,{kind:"xuanshan",flare:.22,rafters:false});
  }

  // WEST GATE (西門) & EAST GATE (東門) + Covered Corridors + North Projecting Pavilion Wings
  for(const s of [-1,1]){
    const gf=localFrame(arch,s*29.5,Y_L1,41.5,s*PI*.5);
    timberHallBody(gf,12.0,6.2,4.15,3,2,{openBays:[1],openBack:true,colR:.20,dougongScale:.76});
    tangRoof(gf,15.2,9.2,4.30,2.35,{kind:"xieshan",ridgeRatio:.56,flare:.36});
    closeQueue.plaques.push({x:s*32.82,y:Y_L1+3.35,z:41.5,yaw:s*PI*.5,w:1.90,h:.78,
      text:s<0?"西門":"東門",vertical:false,reverse:true,bg:"#1b1c1d",ink:"#f0cb66"});
    const exF=localFrame(arch,s*34.8,0,41.5,s*PI*.5);
    exF.box(m.granite,0,Y_L1*.5,-1.2,10.5,Y_L1,3.2);
    for(const cz of [28.2,54.8]){
      const cf=localFrame(arch,s*29.5,Y_L1,cz,s*PI*.5);
      timberHallBody(cf,15.0,4.8,3.20,5,1,{openBays:[],colR:.17,addDougong:false});
      tangRoof(cf,15.8,6.8,3.30,1.60,{kind:"xuanshan",flare:.20,rafters:false});
    }
    const wingF=localFrame(arch,s*23.5,Y_L1,20.0,0);
    wingF.box(m.graniteLight,0,.18,0,10.2,.36,8.4);
    for(const wx of [-4.4,0,4.4])for(const wz of [-3.4,3.4]){
      wingF.col(m.graniteLight,wx,.44,wz,.26,.22);
      wingF.col(m.timber,wx,2.15,wz,.20,3.4);
    }
    wingF.box(m.timber,0,3.65,3.4,9.2,.30,.28);
    wingF.box(m.timber,0,3.65,-3.4,9.2,.30,.28);
    const wingRoof=localFrame(arch,s*23.5,Y_L1,20.0,PI*.5);
    tangRoof(wingRoof,9.8,11.6,3.85,2.35,{kind:"xuanshan",flare:.32});
  }

  // =========================================================================
  // LEVEL 2: MAIN TERRACE, HALL OF CELESTIAL KINGS (天王殿), BELL & DRUM TOWERS (Y = 8.80 m)
  // =========================================================================
  box(arch,m.granite,0,Y_L2*.5,-3.2,74.0,Y_L2,43.0);
  box(arch,m.graniteLight,0,Y_L2-.12,18.2,74.4,.26,.65);
  for(const s of [-1,1])box(arch,m.graniteLight,s*37.1,Y_L2-.12,-3.2,.24,.26,43.2);
  box(arch,m.paving,0,Y_L2-.04,-3.2,73.2,.10,42.4);
  box(arch,m.axisStrip,0,Y_L2+.015,-9.5,2.2,.04,32.0);
  timberRail(localFrame(arch,0,Y_L2,17.85,0),-19.5,-3.7,0,0,1.02);
  timberRail(localFrame(arch,0,Y_L2,17.85,0),3.7,19.5,0,0,1.02);

  // Crisp 16-step grand central granite staircase climbing from Lotus Pond Courtyard (6.40) to Tianwangdian (8.80)
  stairs(arch,0,18.0,25.6,Y_L2,Y_L1,6.6,16,m.timberWarm);

  // HALL OF CELESTIAL KINGS (天王殿, OSM 19.2 × 17.8 m at Z = 9.0 m)
  const twF=localFrame(arch,0,Y_L2,9.0,0);
  twF.box(m.graniteLight,0,.15,0,19.2,.30,16.6);
  timberHallBody(twF,18.4,15.6,4.65,5,4,{openBays:[2],openBack:true,colR:.26,dougongScale:.88});
  twF.box(m.timberDark,0,2.15,-1.5,5.8,3.6,.35);
  twF.box(m.gold,0,2.05,-1.1,1.65,2.2,.65);
  tangRoof(twF,22.4,19.2,4.82,2.40,{kind:"xieshan",ridgeRatio:.62,flare:.44});

  // Projecting South Entrance Portico (抱廈) — roof ridge cleanly below 天王殿 vertical plaque
  const porF=localFrame(arch,0,Y_L2,16.8,0);
  for(const sx of [-1,1]){
    porF.col(m.graniteLight,sx*2.55,.22,1.6,.34,.32);
    porF.col(m.timber,sx*2.55,2.35,1.6,.24,4.3);
  }
  porF.box(m.timber,0,4.52,1.6,5.8,.30,.30);
  tangRoof(porF,8.2,4.6,4.62,1.26,{kind:"xieshan",ridgeRatio:.56,flare:.36});

  // Upper 3-bay clerestory of Tianwangdian (上檐三間) with dramatic 7-tier dougong cleanly beneath upper eaves
  const twUp=localFrame(arch,0,Y_L2+5.95,9.0,0);
  timberHallBody(twUp,11.6,9.4,2.85,3,2,{openBays:[],colR:.23,dougongScale:1.05});
  tangRoof(twUp,18.8,14.6,3.02,4.10,{kind:"xieshan",ridgeRatio:.54,flare:.66,chiwenScale:1.72});
  closeQueue.plaques.push({x:0,y:Y_L2+7.46,z:14.32,yaw:0,w:1.06,h:1.92,text:"天王殿",vertical:true,reverse:false,bg:"#18191b",ink:"#f2cd69"});

  for(const s of [-1,1]){
    const cf=localFrame(arch,s*13.6,Y_L2,9.2,0);
    timberHallBody(cf,8.8,6.8,3.65,3,2,{openBays:[],colR:.20,addDougong:false});
    tangRoof(cf,9.4,9.2,3.78,1.95,{kind:"xuanshan",flare:.24,rafters:false});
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
    tangRoof(upT,11.4,11.4,3.20,2.85,{kind:"cuanjian",flare:.58,baodingScale:1.18});
    closeQueue.plaques.push({x:s*23.6,y:Y_L2+6.95,z:5.98,yaw:0,w:.92,h:1.68,
      text:s<0?"鼓樓":"鐘樓",vertical:true,reverse:false,bg:"#18191b",ink:"#f0cb66"});
  }

  // =========================================================================
  // SECOND COURTYARD (中庭, Y = 8.80 m, Z = -24.5 .. 0.0 m)
  // =========================================================================
  col(arch,m.graniteDark,0,Y_L2+.03,-10.5,2.85,.06);
  col(arch,m.whiteStone,0,Y_L2+.18,-10.5,1.10,.30);
  if(far)col(arch,m.bronze,0,Y_L2+1.4,-10.5,.68,2.2);
  closeQueue.lanternGlows.push({x:0,y:Y_L2+2.68,z:-10.5,r:.22,h:.26});

  for(const sx of [-1,1])for(const [z0,z1] of [[-17.2,-12.8],[-8.2,-2.6]]){
    const cx=sx*8.6,cz=(z0+z1)*.5,bw=9.2,bd=z1-z0;
    box(arch,m.granite,cx,Y_L2+.18,cz,bw+.35,.36,bd+.35);
    box(planting,m.moss,cx,Y_L2+.32,cz,bw,.18,bd);
    inst(planting,m.moss,tuftGeo,cx,Y_L2+.45,cz,bw*.34,.52,bd*.36,0);
    inst(planting,m.rock,rockGeo,cx-sx*1.8,Y_L2+.58,cz+.5,.85,.60,.70,.7);
    courtyardPine(cx+sx*.6,Y_L2+.48,cz-.2,2.85,1.72,false);
    courtyardPine(cx-sx*2.4,Y_L2+.40,cz-.8,2.05,1.22,false);
    if(!far){
      for(const lx of [cx-bw*.5,cx+bw*.5])for(const lz of [z0,z1]){
        box(arch,m.graniteDark,lx,Y_L2+.42,lz,.34,.52,.34);
        box(arch,m.graniteLight,lx,Y_L2+.72,lz,.46,.10,.46);
      }
    }
  }

  for(const s of [-1,1]){
    box(arch,m.graniteLight,s*10.5,Y_L2+.85,-3.2,.75,1.70,.75);
    col(arch,m.timberWarm,s*10.5,Y_L2+6.6,-3.2,.14,13.2);
    box(arch,m.timberWarm,s*10.5,Y_L2+13.1,-3.2,.95,.14,.14);
  }

  // HALL OF GUANYIN (觀音殿, West) & HALL OF MEDICINE BUDDHA (藥師殿, East)
  for(const s of [-1,1]){
    const shF=localFrame(arch,s*24.1,Y_L2+.75,-11.8,-s*PI*.5);
    shF.box(m.granite,0,-.38,0,20.2,.76,16.2);
    shF.box(m.graniteLight,0,-.02,0,20.6,.14,16.6);
    timberHallBody(shF,18.2,13.6,4.85,5,3,{openBays:[2],colR:.24,dougongScale:.88,curtainDoors:true});
    tangRoof(shF,22.4,18.2,5.02,3.45,{kind:"xieshan",ridgeRatio:.58,flare:.46});
    const stepX=s*(24.1-9.2);
    box(arch,m.graniteLight,stepX,Y_L2+.38,-11.8,2.2,.75,4.8);
    closeQueue.plaques.push({x:s*(24.1-7.08),y:Y_L2+4.28,z:-11.8,yaw:-s*PI*.5,w:2.55,h:.98,
      text:s<0?"觀音殿":"藥師殿",vertical:false,reverse:true,bg:"#18191b",ink:"#f0cb66"});
  }

  // =========================================================================
  // LEVEL 3: HALL OF SAKYAMUNI (大雄殿, Y = 10.60 m) — SINGLE-EAVE WUDIAN HIP ROOF (單檐廡殿頂)
  // =========================================================================
  box(arch,m.granite,0,Y_L3*.5,-38.0,44.0,Y_L3,33.0);
  box(arch,m.graniteLight,0,Y_L3-.10,-38.0,44.6,.24,33.6);
  box(arch,m.paving,0,Y_L3-.03,-38.0,43.6,.08,32.6);
  timberRail(localFrame(arch,0,Y_L3,-21.75,0),-21.5,-4.2,0,0,1.02);
  timberRail(localFrame(arch,0,Y_L3,-21.75,0),4.2,21.5,0,0,1.02);
  stairs(arch,0,-21.6,-17.8,Y_L3,Y_L2,7.8,11,m.timberWarm);

  const mhF=localFrame(arch,0,Y_L3,-36.9,0);
  mhF.box(m.graniteLight,0,.20,0,32.8,.40,22.4);
  // 5-bay × 4-bay hall (column height 5.5 m, total wall + 7-tier dougong frieze = 6.55 m cleanly under eave!)
  timberHallBody(mhF,30.6,20.2,6.55,5,4,{openBays:[1,2,3],colR:.31,dougongScale:1.18,curtainDoors:true});
  mhF.box(m.interiorGlow,0,3.2,-3.2,8.5,4.2,.5);
  mhF.box(m.gold,0,2.8,-2.6,2.4,3.4,1.2);
  tangRoof(mhF,36.8,26.8,6.72,6.45,{kind:"wudian",ridgeRatio:.54,flare:.78,chiwenScale:2.18});
  // Horizontal gold-on-black plaque "大雄殿" cleanly framed under eave above central doors (extra_22.jpg)
  closeQueue.plaques.push({x:0,y:Y_L3+4.75,z:-26.42,yaw:0,w:3.65,h:1.42,text:"大雄殿",vertical:false,reverse:true,bg:"#161719",ink:"#f4d16e"});

  for(const s of [-1,1]){
    const linkF=localFrame(arch,s*21.8,Y_L2,-28.5,s*PI*.5);
    timberHallBody(linkF,14.0,4.6,3.45,4,1,{openBays:[],colR:.18,addDougong:false});
    tangRoof(linkF,15.0,6.6,3.55,1.65,{kind:"xuanshan",flare:.22,rafters:false});
  }

  // =========================================================================
  // LEVEL 4: THIRD COURTYARD — SCRIPTURE LIBRARY (藏經樓), NIAN FO TANG, PU TONG TA, DORMITORY
  // =========================================================================
  box(arch,m.granite,0,Y_L4*.5,-63.5,86.0,Y_L4,31.0);
  box(arch,m.graniteLight,0,Y_L4-.12,-79.05,86.4,.28,.24);
  box(arch,m.graniteLight,0,Y_L4*.52,-79.05,86.2,.24,.20);
  box(arch,m.paving,0,Y_L4-.04,-63.5,85.0,.10,30.0);

  const libF=localFrame(arch,0,Y_L4,-68.3,0);
  timberHallBody(libF,32.0,14.2,4.25,7,3,{openBays:[3],colR:.23,plasterSides:true,dougongScale:.84});
  const libUp=localFrame(arch,0,Y_L4+4.25,-68.3,0);
  timberHallBody(libUp,30.4,13.2,3.40,7,3,{openBays:[],colR:.20,plasterAll:true,addDougong:false});
  tangRoof(libUp,36.2,17.8,3.48,3.85,{kind:"xieshan",ridgeRatio:.64,flare:.48});
  closeQueue.plaques.push({x:0,y:Y_L4+3.45,z:-60.95,yaw:0,w:2.85,h:1.02,text:"藏經樓",vertical:false,reverse:true,bg:"#18191b",ink:"#f0cb66"});

  for(const [cz,w,d,h] of [[-41.6,17.0,15.6,4.8],[-60.8,16.8,11.6,5.2]]){
    const wf=localFrame(arch,-30.4,Y_L3,cz,0);
    wf.box(m.granite,0,-(Y_L3*.5),0,w+1.4,Y_L3,d+1.4);
    wf.box(m.graniteLight,0,-.12,0,w+1.8,.26,d+1.8);
    timberHallBody(wf,w-1.2,d-1.2,h,4,3,{openBays:[],colR:.20,plasterAll:true,addDougong:false});
    tangRoof(wf,w+1.6,d+1.6,h+.12,2.85,{kind:"xieshan",ridgeRatio:.58,flare:.34});
  }

  const dmF=localFrame(arch,33.8,Y_L3,-45.3,PI*.5);
  dmF.box(m.granite,0,-(Y_L3*.5),0,43.0,Y_L3,21.0);
  dmF.box(m.graniteLight,0,-.12,0,43.4,.26,21.4);
  timberHallBody(dmF,40.0,18.0,6.6,9,4,{openBays:[],colR:.21,plasterAll:true,addDougong:false});
  tangRoof(dmF,44.2,22.4,6.72,3.55,{kind:"xieshan",ridgeRatio:.66,flare:.38});

  // Perimeter landscaped pines framing outer slopes & northern hillside edge
  for(const [tx,ty,tz,th,ts] of [
    [-38,Y_L1,55,4.8,2.9],[-38,Y_L1,46,5.2,3.1],[-38,Y_L1,34,4.6,2.8],[-39,Y_L2,16,5.6,3.2],
    [-41,Y_L2,-12,5.8,3.4],[-42,Y_L3,-34,6.0,3.5],[-42,Y_L4,-58,5.8,3.4],
    [38,Y_L1,56,4.6,2.8],[38,Y_L1,48,5.0,3.0],[38,Y_L1,33,4.8,2.8],[40,Y_L2,15,5.4,3.1],
    [-28,Y_L1,67,3.8,2.3],[28,Y_L1,67,3.8,2.3],[-18,Y_L1,67,3.4,2.1],[18,Y_L1,67,3.4,2.1],
    [-26,Y_L4,-79,6.2,3.8],[-10,Y_L4,-79.5,6.6,4.0],[6,Y_L4,-79.5,6.4,3.9],[24,Y_L4,-79,6.0,3.7],
  ]){
    courtyardPine(tx,ty,tz,th,ts,false);
  }

  // Close-only details & all 6 Blender sculpted assets (identical in mapExterior & viewer, NEVER in map)
  if(!far&&typeof window.buildChiLinCloseDetails==="function"){
    window.buildChiLinCloseDetails({
      T,root,arch,ground,planting,lights,hk,m,greens,v,UP,PI,TAU,mix,rand,
      box,col,beam,quad,mesh,inst,cube,cyl,tileCyl,tuftGeo,localFrame,closeQueue,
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
    shanmen:{target:[0,10.2,61.5],theta:.05,phi:1.48,distance:23.5,fieldOfView:48,lightScale:day,
      mobile:{distance:27,fieldOfView:54}},
    lotus:{target:[0,11.6,22.0],theta:.02,phi:1.43,distance:36.0,fieldOfView:48,lightScale:day,
      mobile:{distance:41,fieldOfView:55}},
    tianwang:{target:[0,14.2,9.5],theta:-.42,phi:1.45,distance:31.5,fieldOfView:45,lightScale:day,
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
  };
  return root;
};
