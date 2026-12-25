// Hong Kong Science Museum, close-tier planting — Round 2 overhaul using official
// HK_PROPS.tree & HK_PROPS.garden matching dated photographs (2007-2026):
// - SW Forecourt Phoenix tree (Delonix regia): natural curved dark trunk + gracefully tapering
//   curved branches fully enclosed inside a dense wide domed umbrella canopy (ZERO bare sticks
//   poking out, ZERO detached floating leaf cards!)
// - Granville Road NE urban avenue street trees: tall slender straight dark-brown single-trunk
//   trees with full high rounded canopies (NO wild aerial-root Banyans, NO bare dead limbs,
//   and ZERO trees blocking the open Granville Rd drop-off zone!)
// - Lower Piazza: 8 stately tall Paperbark trees (白千層) with flaky pale cream-white bark
//   lining both sides + crimson/green shrubs along the continuous covered walkway planter
// - Piazza Slope: flowing sinuous two-tone clipped wave hedges + 2 pale variegated small trees
//   placed cleanly off to the sides (ZERO tree blocking the bronze kinetic wind sculpture!)
// - Upper Piazza circular brick planter: taller pale-bark flowering Bauhinias with pink blossoms
//   + vibrant orange-red Croton border shrubs (08.jpg!)
// - REMOVED all fabricated NW 3-tier retaining wall hedges!
window.scienceMuseumPlanting=L=>{
  const {T,hk,m,pi,TAU,Y1,atlas,box,cyl,trees}=L;
  const P=window.HK_PROPS;
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const tier=atlas?"mapExterior":"viewer";

  // =========================================================================
  // 1. MATURE PERIMETER BANYANS (HK_PROPS.tree — strictly at Chatham Rd / SW outer backdrop!)
  //    (Removed wild aerial-root Banyans from Granville Rd per 10.jpg & 13.jpg!)
  // =========================================================================
  const putBanyan=(x,y,z,opts,rot=0)=>{
    const tr=P.tree({species:"banyan",...opts},tier);
    tr.position.set(x,y,z);tr.rotation.y=rot;
    trees.add(tr);
  };
  // Lush tall perimeter trees framing SW Chatham Road South backdrop behind covered walkway (06.jpg, 12.jpg, 25.jpg)
  putBanyan(68.2,0.0,49.5,{height:13.2,spread:14.0,aerialRoots:.24,seed:63},2.5);
  putBanyan(69.5,0.0,22.5,{height:12.6,spread:13.2,aerialRoots:.20,seed:79},1.1);

  // =========================================================================
  // 2. HK_PROPS.garden COMPOSITIONS (merged leaf + wood meshes)
  // =========================================================================
  const k=P.garden({group:trees,seed:"science-museum"});
  const r=hk.rng(19910418);

  // Helper: bezier sample along 3 control points
  const quadBez=(a,b,c,n)=>Array.from({length:n+1},(_,i)=>{
    const t=i/n,mt=1-t;
    return V(mt*mt*a.x+2*mt*t*b.x+t*t*c.x,mt*mt*a.y+2*mt*t*b.y+t*t*c.y,mt*mt*a.z+2*mt*t*b.z+t*t*c.z);
  });

  // Helper: dense plump 3D clipped shrub cushion mound (fine small foliage over organic 3D core — ZERO flat giant leaves!)
  function mound(cx,cy,cz,rx,ry,rz,tint,kind="box",size=.28,lime=false){
    const core=new T.SphereGeometry(1,8,5);
    const cm=new T.Mesh(core,lime?m.leafCoreLime:m.leafCore);
    cm.scale.set(rx*.76,ry*.74,rz*.76);cm.position.set(cx,cy+ry*.36,cz);
    trees.add(cm);
    const n=Math.round((atlas?42:72)*(rx*rz+.8*ry*(rx+rz)));
    for(let i=0;i<n;i++){
      const a=i*2.39996+r()*.5;
      const q=Math.sqrt((i+.5)/n),up=Math.sqrt(Math.max(0,1-q*q));
      const o=V(Math.cos(a)*q,up*.85+.15,Math.sin(a)*q).normalize();
      const px=cx+Math.cos(a)*q*rx,py=cy+ry*(.05+.95*up),pz=cz+Math.sin(a)*q*rz;
      const lit=(.54+.50*up)*(.82+.32*r());
      const f=V(o.x+(r()-.5)*.8,o.y+(r()-.5)*.6,o.z+(r()-.5)*.8).normalize();
      const u=V(r()-.5,1,r()-.5).normalize();
      const s=size*(.82+.36*r());
      k.card(V(px,py,pz),f,u,s,s,kind,o,[tint[0]*lit,tint[1]*lit,tint[2]*lit],r);
    }
  }

  // Helper: clipped box hedge strip (dense overlapping leaves clothing top & ALL sides)
  function hedgeStrip(x0,x1,z0,z1,yFn,h,tint,step=atlas?.36:.24){
    const w=Math.abs(x1-x0),d=Math.abs(z1-z0);
    const cx=(x0+x1)/2,cz=(z0+z1)/2,ym=yFn(cx,cz);
    const slopeAng=Math.atan2(yFn(x1,cz)-yFn(x0,cz),x1-x0);
    if(w>.48&&d>.48&&h>.28){
      box(trees,m.leafCore,cx,ym+h*.42,cz,w-.36,h-.18,d-.36,[0,0,slopeAng]);
    }
    const nx=Math.max(1,Math.ceil(w/step)),nz=Math.max(1,Math.ceil(d/step));
    const lay=(p,n,lit,sz=.44)=>{
      const j=V(r()-.5,r()-.5,r()-.5);
      const f=n.clone().addScaledVector(j,.80).normalize();
      const u=V(r()-.5,1,r()-.5).cross(f).normalize();
      const q=lit*(.80+.34*r());
      k.card(p,f,u,sz,sz,"box",n.clone().add(V(0,.28,0)).normalize(),[tint[0]*q,tint[1]*q,tint[2]*q],r);
    };
    for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
      const px=x0+(i+r())*(x1-x0)/nx,pz=z0+(j+r())*(z1-z0)/nz,py=yFn(px,pz);
      lay(V(px,py+h,pz),V(0,1,0),1.05,.44);
      if(j===0||j===nz-1){
        const zFace=j===0?z0-.04:z1+.04,nzDir=j===0?-1:1;
        lay(V(px,py+h*.32,zFace),V(0,.12,nzDir),.70,.46);
        lay(V(px,py+h*.74,zFace),V(0,.24,nzDir),.86,.46);
      }
      if(i===0||i===nx-1){
        const xFace=i===0?x0-.04:x1+.04,nxDir=i===0?-1:1;
        lay(V(xFace,py+h*.32,pz),V(nxDir,.12,0),.70,.46);
        lay(V(xFace,py+h*.74,pz),V(nxDir,.24,0),.86,.46);
      }
    }
  }

  // Helper: plump 3D rounded billowing clipped hedge bank along a curve on the slope (01.jpg, 11.jpg!)
  // Built from overlapping 3D cushion domes clothed in fine small 0.28 m leaves (NEVER flat pasted big leaves!)
  function waveHedge(pts,width,h,yFn,tint,lime=false){
    const coreStep=width*.58;
    for(let s=0;s<pts.length-1;s++){
      const [x0,z0]=pts[s],[x1,z1]=pts[s+1];
      const len=Math.hypot(x1-x0,z1-z0);
      const nc=Math.max(2,Math.ceil(len/coreStep));
      for(let i=0;i<=nc;i++){
        if(s>0&&i===0)continue;
        const u=i/nc,mx=x0+(x1-x0)*u,mz=z0+(z1-z0)*u,my=yFn(mx,mz);
        const rx=width*(.48+.12*r()),rz=width*(.48+.12*r()),ry=h*(.92+.20*r());
        mound(mx,my-.06,mz,rx,ry,rz,tint,"box",.28,lime);
      }
    }
  }

  // ---- 2A. SW FORECOURT ICONIC PHOENIX TREE (Delonix regia, 06.jpg & 12.jpg!) ----
  // Dramatic gnarled S-curved dark trunk + wide spreading dark boughs clearly visible beneath & through a
  // VERY WIDE (~16 m), VERY THIN (~1.0 m), AIRY, LIGHT-FILTERING lacy yellow-green umbrella canopy!
  // (ZERO solid opaque green pancake disc!)
  {
    const FX=60.5,FZ=5.5,FY=0.44;
    const darkBark=[.30,.25,.20];
    // Sculpted gnarled S-curved dark trunk rising gracefully out of circular white-tile bench planter (06.jpg, 12.jpg!)
    const trunk=quadBez(V(FX+.24,FY-.14,FZ-.12),V(FX-1.08,FY+1.82,FZ+.44),V(FX-.45,FY+3.38,FZ+.14),12);
    k.limb(trunk,.31,.19,12,darkBark,.85);
    const fork=trunk[trunk.length-1];

    // Helper: delicate feathery light-filtering pinnate spray (SMALLER 0.72..1.05 m cards for lacy airy foliage!)
    const addSpray=(p,outDir,sz,lit,tilt=.10)=>{
      const jit=V(r()-.5,r()-.5,r()-.5);
      const up=V(outDir.x,tilt,outDir.z).addScaledVector(jit,.42).normalize();
      const face=V(jit.z*.38,1,jit.x*.38);
      face.addScaledVector(up,-face.dot(up)).normalize();
      const normal=V(outDir.x*.24,.96,outDir.z*.24).normalize();
      k.card(p,face,up,sz,sz*1.04,"pinnate",normal,[1.38*lit,1.46*lit,.42*lit],r);
    };

    // 7 asymmetric wide-reaching gnarled dark main boughs sweeping 6.2..8.2 m outward (16 m total umbrella span!)
    // EVERY spray is tightly anchored directly onto dark secondary/tertiary twigs (ZERO detached floating sky cards!)
    const primaryLimbs=[
      [0.12,7.6,1.65],[1.02,6.8,1.95],[1.88,8.0,1.55],[2.78,7.4,1.80],
      [3.68,6.6,1.90],[4.58,7.8,1.50],[5.45,7.0,1.75],
    ];
    for(const [ang,reach,rise] of primaryLimbs){
      const ca=Math.cos(ang),sa=Math.sin(ang);
      const mid=fork.clone().add(V(ca*reach*.46+(r()-.5)*.6,rise*.84,sa*reach*.46+(r()-.5)*.6));
      const tip=fork.clone().add(V(ca*reach,rise*.92,sa*reach));
      const curve=quadBez(fork,mid,tip,8);
      k.limb(curve,.125,.022,8,darkBark,.85);

      // 4 sinuous dark secondary spreading limbs per bough -> airy lacy clusters tightly hugging outer twigs!
      for(let b=0;b<4;b++){
        const ba=ang+(b-1.5)*.46+(r()-.5)*.22,bl=reach*(.32+.16*r());
        const basePt=curve[2+b];
        const bCtrl=basePt.clone().add(V(Math.cos(ba)*bl*.52,.32+.25*r(),Math.sin(ba)*bl*.52));
        const bEnd=basePt.clone().add(V(Math.cos(ba)*bl,.22+.42*r(),Math.sin(ba)*bl));
        const bCurve=quadBez(basePt,bCtrl,bEnd,5);
        k.limb(bCurve,.052,.012,6,darkBark,.9);

        // Two fine forked dark outer twigs keeping branching visible through delicate light gaps
        for(const sgn of [-1,1]){
          const ta=ba+sgn*(.48+.25*r()),tl=1.25+.55*r();
          const tStart=bCurve[3];
          const tEnd=tStart.clone().add(V(Math.cos(ta)*tl,.12+.28*r(),Math.sin(ta)*tl));
          k.limb([tStart,tStart.clone().lerp(tEnd,.5).add(V(0,.12,0)),tEnd],.018,.008,4,darkBark,.9);
          // Feathery lacy pinnate sprays tightly attached along each twig (ZERO floating gaps!)
          const nTip=atlas?4:7;
          for(let c=0;c<nTip;c++){
            const u=.20+.80*r();
            const p=tStart.clone().lerp(tEnd,u).add(V((r()-.5)*.58,.08+(r()-.4)*.22,(r()-.5)*.58));
            addSpray(p,V(Math.cos(ta+(r()-.5)*.9),0,Math.sin(ta+(r()-.5)*.9)),.86+r()*.34,.84+.28*r(),.06+.08*r());
          }
        }
        // Thin outer-half foliage veil hugging secondary branch (leaves inner trunk & fork OPEN & airy!)
        const nSec=atlas?5:9;
        for(let s=0;s<nSec;s++){
          const u=.38+.62*r(),idx=Math.min(4,Math.floor(u*5));
          const anchor=bCurve[idx].clone().lerp(bCurve[idx+1],u*5-idx);
          const p=anchor.clone().add(V((r()-.5)*.68,.10+(r()-.4)*.24,(r()-.5)*.68));
          addSpray(p,V(Math.cos(ba+(r()-.5)*1.1),0,Math.sin(ba+(r()-.5)*1.1)),.84+r()*.32,.78+.34*r(),.08+.08*r());
        }
      }
      // Feathery outer umbrella perimeter sprays anchored directly at the bough tips
      for(let c=0;c<5;c++){
        const p=tip.clone().add(V((r()-.5)*.65,.10+(r()-.4)*.22,(r()-.5)*.65));
        addSpray(p,V(ca,0,sa),.88+r()*.32,.92+.20*r(),.06);
      }
    }
    // 5 gracefully arched upper-crown boughs + forked crown twigs forming a thin, lacy, branch-anchored parasol peak!
    // (ZERO unanchored floating crownN sky cards — every single leaf grows directly off a branch!)
    for(let b=0;b<5;b++){
      const ba=b*TAU/5+0.35,reach=4.6+(b%2)*.95;
      const ctrlU=fork.clone().add(V(Math.cos(ba)*reach*.45,2.25,Math.sin(ba)*reach*.45));
      const tipU=fork.clone().add(V(Math.cos(ba)*reach,2.85+(b%2)*.35,Math.sin(ba)*reach));
      const uCurve=quadBez(fork,ctrlU,tipU,6);
      k.limb(uCurve,.072,.014,6,darkBark,.85);
      for(const sgn of [-1,1]){
        const subA=ba+sgn*.58,subL=2.2+.5*r();
        const sub0=uCurve[3];
        const sub1=sub0.clone().add(V(Math.cos(subA)*subL,.42+.25*r(),Math.sin(subA)*subL));
        k.limb([sub0,sub0.clone().lerp(sub1,.5).add(V(0,.22,0)),sub1],.032,.010,5,darkBark,.88);
        const nSub=atlas?6:10;
        for(let i=0;i<nSub;i++){
          const u=.25+.75*r();
          const p=sub0.clone().lerp(sub1,u).add(V((r()-.5)*.62,.10+(r()-.4)*.22,(r()-.5)*.62));
          addSpray(p,V(Math.cos(subA+(r()-.5)*1.2),0,Math.sin(subA+(r()-.5)*1.2)),.88+r()*.32,.96+.18*r(),.06);
        }
      }
      const nTop=atlas?10:18;
      for(let i=0;i<nTop;i++){
        const u=.32+.68*r(),idx=Math.min(5,Math.floor(u*6));
        const anchor=uCurve[idx].clone().lerp(uCurve[idx+1],u*6-idx);
        const p=anchor.clone().add(V((r()-.5)*.72,.12+(r()-.4)*.26,(r()-.5)*.72));
        addSpray(p,V(Math.cos(ba+(r()-.5)*1.4),0,Math.sin(ba+(r()-.5)*1.4)),.88+r()*.34,.98+.18*r(),.06);
      }
    }
    // Outer recessed ring clipped shrubs neatly inside bench trough (R = 3.48..3.88 m, y <= 0.54 m < signage bottom!)
    const outerN=atlas?54:88;
    for(let i=0;i<outerN;i++){
      const a=i*TAU/outerN+(r()-.5)*.08,ro=3.54+(i%2)*.26;
      const px=FX+Math.cos(a)*ro,pz=FZ+Math.sin(a)*ro,lit=.88+.24*r();
      k.clump(px,.26,pz,"box",.28,{count:3,tint:[1.08*lit,1.26*lit,.44*lit],seed:i});
      k.card(V(px,.48+(r()-.5)*.04,pz),V((r()-.5)*.22,1,(r()-.5)*.22).normalize(),V(Math.cos(a),0,Math.sin(a)),.38,.38,"box",V(0,1,0),[1.12*lit,1.30*lit,.46*lit],r);
    }
    // Inner lush lime-green clipped shrub carpet inside the curved stainless steel inner wall (R = 0.50..3.12 m!)
    const innerN=atlas?72:118;
    for(let i=0;i<innerN;i++){
      const a=i*2.39996,ri=.48+Math.sqrt((i+.5)/innerN)*2.62;
      const px=FX+Math.cos(a)*ri,pz=FZ+Math.sin(a)*ri,lit=.86+.28*r();
      k.clump(px,.44,pz,"box",.44,{count:3,tint:[1.12*lit,1.30*lit,.44*lit],seed:100+i});
      k.card(V(px,.72+(r()-.5)*.08,pz),V((r()-.5)*.3,1,(r()-.5)*.3).normalize(),V(Math.cos(a),0,Math.sin(a)),.48,.48,"box",V(0,1,0),[1.16*lit,1.34*lit,.46*lit],r);
    }
  }

  // ---- 2B. UPPER PIAZZA CIRCULAR RED-BRICK PLANTER (x=-11.5, z=42.6, 08.jpg!) ----
  // Taller slender pale-grey-bark flowering Bauhinias with soft pink blossom accents + fiery orange-red Crotons!
  {
    const PL_X=-11.5,PL_Z=42.6,PY=Y1+1.15;
    const paleBark=[.76,.75,.72];
    const bauhinias=[
      [-2.6,-1.7,8.6,4.8],[2.4,-2.0,9.1,5.0],[-1.7,2.5,8.4,4.6],
      [2.8,1.9,8.8,4.8],[0.1,-0.1,9.6,5.4],[-3.2,0.8,8.2,4.4],
    ];
    for(const [dx,dz,h,sp] of bauhinias){
      const tx=PL_X+dx,tz=PL_Z+dz;
      // Slender twin pale-grey trunks rising gracefully from planter bed (clearly visible in 08.jpg!)
      for(let st=0;st<2;st++){
        const sa=st*pi+(r()-.5)*1.2;
        const p0=V(tx+Math.cos(sa)*.14,PY-.1,tz+Math.sin(sa)*.14);
        const p1=V(tx+Math.cos(sa)*.42,PY+h*.44,tz+Math.sin(sa)*.42);
        const p2=V(tx+Math.cos(sa)*.68,PY+h*.72,tz+Math.sin(sa)*.68);
        k.limb(quadBez(p0,p1,p2,6),.10,.032,6,paleBark,.85);
        // Upper branches tucked cleanly inside crown
        for(let b=0;b<3;b++){
          const ba=sa+(b-1)*.9+(r()-.5)*.3,bl=sp*(.28+.12*r());
          const bTip=p2.clone().add(V(Math.cos(ba)*bl,h*.14,Math.sin(ba)*bl));
          k.limb([p2,bTip],.032,.010,4,paleBark);
        }
      }
      // Airy green Bauhinia crown + delicate pink-magenta blossom clusters (08.jpg!)
      const nCards=atlas?48:82;
      const cy=PY+h*.74,rx=sp*.52,ry=h*.28;
      for(let i=0;i<nCards;i++){
        const yy=1-2*(i+.5)/nCards,a=i*2.399963,ss=Math.sqrt(Math.max(0,1-yy*yy));
        const d=V(Math.cos(a)*ss,yy,Math.sin(a)*ss),radK=.48+.56*r();
        const p=V(tx+d.x*rx*radK,cy+d.y*ry*radK,tz+d.z*rx*radK);
        const isFlower=yy>0.05&&i%7===0;
        const lit=.72+.36*(yy*.5+.5);
        const tint=isFlower?[1.52*lit,.58*lit,.92*lit]:[.92*lit,1.06*lit,.56*lit];
        const up=V(d.x*.4+(r()-.5)*.9,1,d.z*.4+(r()-.5)*.9).normalize();
        const face=V(r()-.5,r()-.5,r()-.5).cross(up).normalize();
        const sz=isFlower?.48:.66+r()*.26;
        k.card(p,face,up,sz,sz,isFlower?"box":"lance",d.clone().add(V(0,.35,0)).normalize(),tint,r);
      }
    }
    // Vibrant outer ring of fiery orange-red & golden-amber Crotons alternating with deep-green shrubs (08.jpg!)
    for(let i=0;i<20;i++){
      const a=i*TAU/20+0.10,rad=5.20+(i%2)*.38;
      const sx=PL_X+Math.cos(a)*rad,sz=PL_Z+Math.sin(a)*rad;
      const mode=i%3;
      const tint=mode===0?[1.65,.52,.18]:mode===1?[1.52,.88,.22]:[.58,.78,.42];
      mound(sx,PY,sz,.84,.66,.84,tint,mode<2?"big":"box",.32,false);
    }
    // Inner lush green clipped shrub carpet inside circular planter
    for(let i=0;i<14;i++){
      const a=i*2.39996,rad=1.3+Math.sqrt(i/14)*3.2;
      mound(PL_X+Math.cos(a)*rad,PY,PL_Z+Math.sin(a)*rad,1.02,.52,1.02,i%2?[.66,.86,.44]:[1.06,1.14,.44],"box",.30,i%2===0);
    }
  }

  // ---- 2C. UPPER PIAZZA NW COLONNADE COURTYARD TREES (01.jpg, 26.jpg) ----
  [[-12.8,31.2,7.4,4.8],[-4.6,31.4,6.8,4.4],[20.2,32.5,6.6,4.2]].forEach(([tx,tz,h,sp],i)=>{
    box(trees,m.graniteCurb,tx,Y1+.03,tz,1.7,.06,1.7);
    box(trees,m.soil,tx,Y1+.045,tz,1.4,.04,1.4);
    k.broadleaf(tx,Y1+.05,tz,h,{kind:"airy",spread:sp,base:.45,stems:i===0?2:1,seed:310+i});
  });

  // ---- 2D. LONG LANDSCAPED PIAZZA SLOPE: PLUMP 3D CLIPPED SHRUB CLUSTERS & BILLOWING WAVE BANKS (01.jpg, 11.jpg!) ----
  {
    const slopeY=x=>Math.max(.34,5.32*(1-(x-24.4)/21.2));
    const LIME=[1.52,1.56,.44],MID=[.84,1.02,.38],DEEP=[.44,.66,.34];
    // Dense billowing 3D rounded clipped wave cushions covering the long 21 m slope (NOT flat giant leaf blades!)
    waveHedge([[25.2,33.4],[28.0,35.6],[30.8,38.8],[32.8,42.8]],2.10,.72,slopeY,LIME,true);
    waveHedge([[25.8,38.2],[28.4,40.8],[31.0,43.0]],2.00,.66,slopeY,DEEP,false);
    waveHedge([[25.2,41.6],[27.2,43.0]],1.85,.64,slopeY,MID,false);
    waveHedge([[29.6,33.4],[33.2,34.4],[36.8,35.0],[40.0,34.2]],2.05,.68,slopeY,DEEP,false);
    waveHedge([[31.6,35.8],[35.2,36.2],[38.8,37.4],[42.2,38.8]],2.00,.74,slopeY,LIME,true);
    waveHedge([[36.2,40.8],[39.4,42.4],[43.4,42.8]],2.15,.68,slopeY,DEEP,false);
    waveHedge([[38.8,39.4],[41.8,40.8],[44.4,41.6]],1.85,.70,slopeY,LIME,true);
    waveHedge([[32.2,42.4],[35.2,43.0]],1.80,.62,slopeY,MID,false);
    // Sculpted rounded dome topiary shrub pillows nestled into the terraced slope (distinctly seen in 01.jpg & 11.jpg!)
    for(const [mx,mz,rx,ry,rz,t,lm] of [
      [27.8,38.4,1.35,1.02,1.35,LIME,true],
      [31.8,37.2,1.25,.92,1.25,DEEP,false],
      [37.8,35.6,1.35,.98,1.35,LIME,true],
      [39.8,41.2,1.30,.96,1.30,MID,false],
      [43.6,39.4,1.25,.88,1.25,DEEP,false],
      [26.2,35.6,1.20,.88,1.20,DEEP,false],
    ]){
      mound(mx,slopeY(mx)-.08,mz,rx,ry,rz,t,"box",.26,lm);
    }

    // TWO pale creamy-yellow variegated ornamental small trees placed cleanly OFF to the side (11.jpg!)
    // (Keeps the bronze kinetic wind sculpture at [34.8, 38.6] 100% clear & unobstructed!)
    for(const [sx,sz,sh,sr] of [[29.4,33.4,4.2,1.35],[40.6,33.0,4.3,1.28]]){
      const sy=slopeY(sx),forkY=sy+sh*.40,crownY=sy+sh*.66,ry=sh*.34;
      k.limb([V(sx,sy-.1,sz),V(sx+.06,sy+sh*.22,sz-.04),V(sx,forkY,sz)],.10,.055,7,[.62,.58,.50]);
      for(let b=0;b<5;b++){
        const ba=b*TAU/5+r()*.4;
        const tip=V(sx+Math.cos(ba)*sr*.55,crownY+(r()-.3)*ry*.5,sz+Math.sin(ba)*sr*.55);
        k.limb([V(sx,forkY,sz),tip],.045,.016,5,[.60,.56,.48]);
      }
      const nLeaf=atlas?96:165;
      for(let i=0;i<nLeaf;i++){
        const yy=1-2*(i+.5)/nLeaf,a=i*2.399963,ss=Math.sqrt(Math.max(0,1-yy*yy));
        const d=V(Math.cos(a)*ss,yy,Math.sin(a)*ss),radK=.52+.52*r();
        const p=V(sx+d.x*sr*radK,crownY+d.y*ry*radK,sz+d.z*sr*radK);
        const lit=(.58+.52*(yy*.5+.5))*(.76+.30*radK)*(.88+.26*r());
        const up=V(d.x*.4+(r()-.5)*.9,1,d.z*.4+(r()-.5)*.9).normalize();
        const face=V(r()-.5,r()-.5,r()-.5).cross(up).normalize();
        const s=.42+r()*.20;
        k.card(p,face,up,s,s,"olive",d.clone().add(V(0,.35,0)).normalize(),[1.56*lit,1.56*lit,.98*lit],r);
      }
    }
    // 4 Stepped pink escalator planter boxes filled with lush dark-green clipped shrubs (15.jpg!)
    for(let s=0;s<4;s++){
      const sx=33.6+s*2.65,sh=3.05-s*.62;
      hedgeStrip(sx-1.15,sx+1.15,23.18,24.18,()=>sh+.06,.44,DEEP,.26);
    }
    // Lush tropical fern & palm cluster at top landing of outdoor escalator (15.jpg!)
    for(let i=0;i<6;i++){
      k.fern(25.2+i*.58,Y1+.05,23.5+(i%2)*.42,1.05,{fronds:10,seed:410+i});
    }
  }

  // ---- 2E. LOWER PIAZZA WALKWAY PLANTER SHRUBS & NE FOOT PLANTER (NO NW 3-TIER WALL HEDGES!) ----
  {
    const DEEP=[.50,.70,.40];
    // Neat street-level shrub border along NE podium foot (x = -27.4, ends cleanly at z = 51.8)
    hedgeStrip(-27.9,-26.9,26.8,51.6,()=>.70,.50,DEEP,atlas?.52:.34);
    // Continuous low red-brick walkway border planters along Lower Piazza NW & SW edges (25.jpg!)
    hedgeStrip(45.8,63.2,50.75,51.65,()=>.58,.52,DEEP,.36);
    hedgeStrip(62.45,63.35,18.5,50.5,()=>.58,.52,DEEP,.38);
    // Warm crimson/orange tropical flowering accents along the walkway planter (clearly seen in 25.jpg!)
    for(let ox=47.5;ox<=61.5;ox+=2.2)k.clump(ox,.62,51.2,"orange",.62,{count:3,tint:[1.36,.44,.28],seed:ox|0});
    for(let oz=20.0;oz<=49.0;oz+=2.8)k.clump(62.9,.62,oz,"orange",.58,{count:3,tint:[1.28,.46,.30],seed:900+(oz|0)});
  }

  // ---- 2F. LOWER PIAZZA: 12 TOWERING PALE-FLAKY-BARK PAPERBARK TREES AROUND THE OPEN SQUARE (白千層, 25.jpg!) ----
  // Tall stately Melaleuca paperbarks (17.5..20.5 m tall!) lining the PERIMETER so the central sunlit square stays open
  // just like 25.jpg, with organic pale creamy-white trunks and lush, full, high overhanging canopies!
  {
    const paperBark=[1.18,1.14,1.02]; // Bright flaky creamy-white paperbark (25.jpg!)
    const paperbarks=[
      [48.0,22.8,18.6,9.6],[48.2,29.6,19.4,10.0],[52.4,22.4,19.0,9.8],[52.6,29.0,18.4,9.4],
      [58.6,21.8,18.2,9.6],[61.2,27.0,19.2,10.2],[61.6,33.8,20.0,10.4],[61.6,40.6,19.6,10.2],[61.0,47.2,18.8,9.8],
      [49.6,49.4,18.0,9.4],[55.2,49.4,19.0,10.0],[59.8,49.2,18.6,9.6],
    ];
    for(const [tx,tz,h,sp] of paperbarks){
      const forkY=h*.38,crownY=h*.68,rx=sp*.56,ry=h*.34;
      const leanX=(r()-.5)*.65,leanZ=(r()-.5)*.65;
      // Tall stately organically curved pale flaky creamy-white trunk with root flare rising 7-8 m clear!
      const trunkPts=quadBez(V(tx,-.12,tz),V(tx+leanX*.7,h*.20,tz+leanZ*.7),V(tx+leanX*.45,forkY,tz+leanZ*.45),10);
      k.limb(trunkPts,.32,.16,10,paperBark,.74);
      const fork=trunkPts[trunkPts.length-1];
      // 6 ascending sinuous pale-bark structural limbs + secondary forks clothed in lower/mid leafy clusters
      for(let b=0;b<6;b++){
        const ba=b*TAU/6+(r()-.5)*.45,bl=rx*(.48+.26*r()),bh=ry*(.78+.34*r());
        const bMid=fork.clone().add(V(Math.cos(ba)*bl*.46,bh*.54,Math.sin(ba)*bl*.46));
        const bTip=fork.clone().add(V(Math.cos(ba)*bl,bh,Math.sin(ba)*bl));
        k.limb(quadBez(fork,bMid,bTip,5),.11,.024,6,paperBark,.85);
        for(const sgn of [-1,1]){
          const sa=ba+sgn*(.45+.25*r()),sl=bl*.42;
          const sTip=bMid.clone().add(V(Math.cos(sa)*sl,bh*.42,Math.sin(sa)*sl));
          k.limb([bMid,sTip],.045,.012,5,paperBark,.88);
          // Leaf clusters hugging the mid-fork branches so ZERO skinny bare V-fork gaps show!
          for(let f=0;f<(atlas?4:7);f++){
            const u=.25+.75*r();
            const lp=bMid.clone().lerp(sTip,u).add(V((r()-.5)*1.1,(r()-.4)*.9,(r()-.5)*1.1));
            const lit=.62+.34*r(),sz=.88+r()*.36;
            const up=V((r()-.5)*.8,1,(r()-.5)*.8).normalize(),face=V(r()-.5,r()-.5,r()-.5).cross(up).normalize();
            k.card(lp,face,up,sz,sz,"lance",V(0,.85,0),[.82*lit,.96*lit,.54*lit],r);
          }
        }
      }
      // High, full, lush overhanging Melaleuca foliage crown (dense overhanging woodland canopy in 25.jpg!)
      const nLeaf=atlas?135:230;
      for(let i=0;i<nLeaf;i++){
        const yy=1-2*(i+.5)/nLeaf,a=i*2.399963,ss=Math.sqrt(Math.max(0,1-yy*yy));
        const d=V(Math.cos(a)*ss,yy,Math.sin(a)*ss),radK=.34+.68*r();
        const p=V(tx+leanX*.45+d.x*rx*radK,crownY+d.y*ry*radK,tz+leanZ*.45+d.z*rx*radK);
        const lit=(.52+.54*(yy*.5+.5))*(.82+.32*r());
        const up=V(d.x*.4+(r()-.5)*.9,1,d.z*.4+(r()-.5)*.9).normalize();
        const face=V(r()-.5,r()-.5,r()-.5).cross(up).normalize();
        const sz=.92+r()*.40;
        const warm=(i%8===0)?[1.04*lit,.88*lit,.48*lit]:[.82*lit,.98*lit,.54*lit];
        k.card(p,face,up,sz,sz,i%3===0?"olive":"lance",d.clone().add(V(0,.35,0)).normalize(),warm,r);
      }
    }
  }

  // ---- 2G. GRANVILLE ROAD NE & SW URBAN AVENUE STREET TREES (10.jpg, 13.jpg!) ----
  // Slender straight dark-brown single-trunk urban street trees with full high rounded canopies
  // (ZERO aerial roots, ZERO bare protruding dead branches, ZERO trees blocking the open drop-off!)
  {
    const urbanBark=[.30,.25,.21]; // Deep dark-brown urban avenue bark (10.jpg, 13.jpg!)
    const avenueTrees=[
      [-43.5,-22.8,12.4,7.6],[-36.2,-22.8,13.0,8.2],[-28.8,-22.8,12.6,7.8],[-22.0,-22.8,11.8,7.2],
      [30.5,-22.8,11.8,7.4],[39.5,-22.8,12.2,7.6],
    ];
    for(const [tx,tz,h,sp] of avenueTrees){
      const baseY=0.65,forkY=baseY+h*.48,crownY=baseY+h*.72,rx=sp*.50,ry=h*.28;
      // Clean straight slender dark-brown single trunk rising 6 m cleanly above balustrade (10.jpg, 13.jpg!)
      const trunk=quadBez(V(tx,baseY-.1,tz),V(tx+(r()-.5)*.16,baseY+h*.25,tz+(r()-.5)*.14),V(tx+(r()-.5)*.20,forkY,tz),8);
      k.limb(trunk,.21,.12,10,urbanBark,.88);
      const fork=trunk[trunk.length-1];
      // Steep upper branches terminating strictly INSIDE the rounded crown (ZERO bare blunt branches!)
      for(let b=0;b<5;b++){
        const ba=b*TAU/5+(r()-.5)*.4,bl=rx*.56,bh=ry*.58;
        const bTip=fork.clone().add(V(Math.cos(ba)*bl,bh,Math.sin(ba)*bl));
        k.limb([fork,fork.clone().lerp(bTip,.5).add(V(0,.35,0)),bTip],.085,.020,6,urbanBark,.88);
      }
      // Dense full rounded deep-green glossy street-tree crown enveloping ALL upper branches (10.jpg, 13.jpg!)
      const nLeaf=atlas?96:168;
      for(let i=0;i<nLeaf;i++){
        const yy=1-2*(i+.5)/nLeaf,a=i*2.399963,ss=Math.sqrt(Math.max(0,1-yy*yy));
        const d=V(Math.cos(a)*ss,yy,Math.sin(a)*ss),radK=.48+.54*r();
        const p=V(tx+d.x*rx*radK,crownY+d.y*ry*radK,tz+d.z*rx*radK);
        const lit=(.46+.58*(yy*.5+.5))*(.82+.32*r());
        const up=V(d.x*.35+(r()-.5)*.85,1,d.z*.35+(r()-.5)*.85).normalize();
        const face=V(r()-.5,r()-.5,r()-.5).cross(up).normalize();
        const sz=.78+r()*.34;
        k.card(p,face,up,sz,sz,i%3===0?"olive":"big",d.clone().add(V(0,.35,0)).normalize(),[.62*lit,.82*lit,.46*lit],r);
      }
    }
    // Continuous lush dark-green shrubs ONLY behind NE & SW balustrade segments (open drop-off is 100% clear!)
    for(const [bx0,bx1] of [[-45.8,-20.0],[26.6,44.4]]){
      hedgeStrip(bx0,bx1,-23.8,-22.4,()=>.68,.70,[.48,.68,.40],atlas?.52:.34);
      for(let x=bx0+1.2;x<bx1-1.0;x+=2.6){
        k.clump(x,.70,-22.3,"grass",.62,{count:3,tint:[.70,.88,.50],seed:700+(x|0)});
      }
    }
  }
  // Small potted shrubs along SW Forecourt colonnade walkway (06.jpg far left!)
  for(const pz of [-9.5,-3.2,3.2,9.5]){
    cyl(trees,m.piazzaBrick,45.8,.22,pz,.36,.44,.28,10);
    k.clump(45.8,.44,pz,"box",.48,{count:3,tint:[.86,1.08,.50],seed:800+(pz|0)});
  }

  // Harvest all garden planting into just 2 batched meshes (leaves + wood)!
  k.plant("science-museum");
  trees.traverse(o=>{
    if(o.isMesh&&o.name.startsWith("garden_science-museum_")&&o.name.endsWith("leaves")){
      o.receiveShadow=true;
    }
  });
};
