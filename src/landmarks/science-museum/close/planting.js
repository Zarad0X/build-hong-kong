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

  // Helper: dense clipped shrub mound
  function mound(cx,cy,cz,rx,ry,rz,tint,kind="box",size=.38){
    const core=new T.SphereGeometry(1,8,5);
    const cm=new T.Mesh(core,m.leafCore);
    cm.scale.set(rx*.58,ry*.58,rz*.58);cm.position.set(cx,cy+ry*.36,cz);
    trees.add(cm);
    const n=Math.round((atlas?30:50)*(rx*rz+.7*ry*(rx+rz)));
    for(let i=0;i<n;i++){
      const a=i*2.39996+r()*.5;
      const q=Math.sqrt((i+.5)/n),up=Math.sqrt(Math.max(0,1-q*q));
      const o=V(Math.cos(a)*q,up*.85+.15,Math.sin(a)*q).normalize();
      const px=cx+Math.cos(a)*q*rx,py=cy+ry*(.06+.94*up),pz=cz+Math.sin(a)*q*rz;
      const lit=(.52+.52*up)*(.82+.32*r());
      const f=V(o.x+(r()-.5)*.8,o.y+(r()-.5)*.6,o.z+(r()-.5)*.8).normalize();
      const u=V(r()-.5,1,r()-.5).normalize();
      const s=size*(.84+.44*r());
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

  // Helper: flowing sinuous curved wave hedge ribbon along a curve z(t) on the slope (01.jpg, 11.jpg!)
  function waveHedge(pts,width,h,yFn,tint){
    const segStep=atlas?.42:.28;
    for(let s=0;s<pts.length-1;s++){
      const [x0,z0]=pts[s],[x1,z1]=pts[s+1];
      const len=Math.hypot(x1-x0,z1-z0);
      const n=Math.max(2,Math.ceil(len/segStep));
      const tx=(x1-x0)/len,tz=(z1-z0)/len,nx=-tz,nz=tx;
      for(let i=0;i<n;i++){
        const u=(i+r())/n,mx=x0+(x1-x0)*u,mz=z0+(z1-z0)*u;
        const rows=Math.max(2,Math.round(width/segStep));
        for(let j=0;j<rows;j++){
          const off=((j+.5)/rows-.5)*width+(r()-.5)*.14;
          const px=mx+nx*off,pz=mz+nz*off,py=yFn(px,pz);
          const edge=Math.abs(off)/(width*.5);
          const hh=h*(1-.26*edge*edge);
          const o=V(nx*(off>0?.45:-.45),.88,nz*(off>0?.45:-.45)).normalize();
          const f=o.clone().add(V((r()-.5)*.8,(r()-.5)*.5,(r()-.5)*.8)).normalize();
          const up=V(r()-.5,1,r()-.5).cross(f).normalize();
          const lit=(.72+.36*(1-edge*.4))*(.82+.32*r());
          const sz=.46+r()*.14;
          k.card(V(px,py+hh,pz),f,up,sz,sz,"box",o,[tint[0]*lit,tint[1]*lit,tint[2]*lit],r);
          if(j===0||j===rows-1){
            k.card(V(px+nx*(j===0?-.08:.08),py+hh*.45,pz+nz*(j===0?-.08:.08)),f,up,sz,sz,"box",o,[tint[0]*lit*.75,tint[1]*lit*.75,tint[2]*lit*.75],r);
          }
        }
      }
    }
  }

  // ---- 2A. SW FORECOURT ICONIC PHOENIX TREE (Delonix regia, 06.jpg & 12.jpg!) ----
  // Graceful leaning curved dark trunk + wide low-arching curved branches strictly INSIDE a broad,
  // low-domed sunny yellow-green umbrella canopy (ZERO sticks poking out, ZERO tall cone shape!)
  {
    const FX=60.5,FZ=5.5,FY=0.42;
    const darkBark=[.32,.27,.22];
    // Graceful curved leaning dark trunk rising cleanly above stainless sign ring (06.jpg, 12.jpg!)
    const trunk=quadBez(V(FX+.12,FY-.12,FZ-.05),V(FX-.68,FY+1.65,FZ+.26),V(FX-.34,FY+3.30,FZ+.08),10);
    k.limb(trunk,.34,.21,12,darkBark,.85);
    const fork=trunk[trunk.length-1];

    // Helper: horizontal layered pinnate spray in sunny chartreuse yellow-green (06.jpg!)
    const addSpray=(p,outDir,sz,lit,tilt=.12)=>{
      const jit=V(r()-.5,r()-.5,r()-.5);
      const up=V(outDir.x,tilt,outDir.z).addScaledVector(jit,.46).normalize();
      const face=V(jit.z*.40,1,jit.x*.40);
      face.addScaledVector(up,-face.dot(up)).normalize();
      const normal=V(outDir.x*.28,.94,outDir.z*.28).normalize();
      k.card(p,face,up,sz,sz*1.04,"pinnate",normal,[1.26*lit,1.38*lit,.42*lit],r);
    };

    // 10 wide horizontal-arching curved primary limbs staying LOW (rise 1.3..1.85 m -> max y = 5.5 m,
    // buried well underneath the broad umbrella canopy y = 5.1..7.8 m so ZERO sticks EVER poke through!)
    const primaryLimbs=[
      [0.05,5.2,1.5],[0.68,5.6,1.7],[1.32,5.0,1.4],[1.95,5.5,1.6],[2.58,5.8,1.5],
      [3.22,5.1,1.8],[3.85,5.4,1.5],[4.48,4.9,1.7],[5.12,5.3,1.4],[5.74,5.0,1.6],
    ];
    for(const [ang,reach,rise] of primaryLimbs){
      const ca=Math.cos(ang),sa=Math.sin(ang);
      const ctrl=fork.clone().add(V(ca*reach*.48,rise*.88,sa*reach*.48));
      const tip=fork.clone().add(V(ca*reach,rise,sa*reach));
      const curve=quadBez(fork,ctrl,tip,6);
      k.limb(curve,.13,.020,7,darkBark,.85);

      for(let b=0;b<3;b++){
        const ba=ang+(b-1)*.50+(r()-.5)*.20,bl=reach*(.28+.15*r());
        const basePt=curve[2+b];
        const bCtrl=basePt.clone().add(V(Math.cos(ba)*bl*.55,rise*.25,Math.sin(ba)*bl*.55));
        const bEnd=basePt.clone().add(V(Math.cos(ba)*bl,(.08+.16*r())*rise,Math.sin(ba)*bl));
        const bCurve=quadBez(basePt,bCtrl,bEnd,4);
        k.limb(bCurve,.050,.012,5,darkBark,.9);
        const sprays=atlas?10:18;
        for(let s=0;s<sprays;s++){
          const u=.28+.72*r(),idx=Math.min(3,Math.floor(u*4));
          const anchor=bCurve[idx].clone().lerp(bCurve[idx+1],u*4-idx);
          const p=anchor.clone().add(V((r()-.5)*1.25,.12+(r()-.3)*.55,(r()-.5)*1.25));
          const aOut=ba+(r()-.5)*1.2;
          addSpray(p,V(Math.cos(aOut),0,Math.sin(aOut)),1.30+r()*.48,.76+.38*r(),.08+.10*r());
        }
      }
      for(let c=0;c<6;c++){
        const p=tip.clone().add(V((r()-.5)*1.1,.20+(r()-.3)*.45,(r()-.5)*1.1));
        addSpray(p,V(ca,0,sa),1.36+r()*.36,.88+.22*r(),.10);
      }
    }
    // 4 short low-domed inner boughs terminating well BELOW the canopy top (max y = 5.45 m — ZERO poking sticks!)
    for(let b=0;b<4;b++){
      const ba=b*TAU/4+0.45;
      const ctrlU=fork.clone().add(V(Math.cos(ba)*1.4,1.25,Math.sin(ba)*1.4));
      const tipU=fork.clone().add(V(Math.cos(ba)*2.9,1.75+(b%2)*.20,Math.sin(ba)*2.9));
      k.limb(quadBez(fork,ctrlU,tipU,5),.090,.016,6,darkBark,.85);
    }
    // BROAD, FLAT-DOMED WIDE UMBRELLA CROWN (R = 6.95 m -> 14 m wide!, y = 5.1..7.75 m matching 06.jpg & 12.jpg!)
    const crownN=atlas?160:300;
    for(let i=0;i<crownN;i++){
      const a=i*2.399963;
      const frac=Math.sqrt((i+.5)/crownN);
      const rad=frac*6.95;
      const domeY=FY+4.65+Math.sqrt(Math.max(.08,1-.82*frac*frac))*2.65;
      const layer=(i%3)*0.42;
      const y=domeY-layer+(r()-.5)*.16;
      const p=V(FX-.34+Math.cos(a)*rad,y,FZ+.08+Math.sin(a)*rad);
      const lit=(.70+.40*(y-(FY+4.4))/3.2)*(.86+.26*r());
      addSpray(p,V(Math.cos(a),0,Math.sin(a)),1.38+r()*.46,lit,.08+.08*(1-frac));
    }
    // Outer ring clipped shrubs TRIMMED CLEANLY BELOW ring bottom (y <= 0.52 m < ring bottom y = 0.60 m!)
    // so ZERO leaves overlap "SCIENCE" or the History Museum blue emblem!
    const outerN=atlas?52:84;
    for(let i=0;i<outerN;i++){
      const a=i*TAU/outerN+(r()-.5)*.08,ro=3.74+(i%2)*.26;
      const px=FX+Math.cos(a)*ro,pz=FZ+Math.sin(a)*ro,lit=.86+.26*r();
      k.clump(px,.28,pz,"box",.30,{count:3,tint:[1.04*lit,1.22*lit,.46*lit],seed:i});
      k.card(V(px,.46+(r()-.5)*.05,pz),V((r()-.5)*.22,1,(r()-.5)*.22).normalize(),V(Math.cos(a),0,Math.sin(a)),.46,.46,"box",V(0,1,0),[1.08*lit,1.26*lit,.48*lit],r);
    }
    // Inner lush lime-green bed inside the stainless ring
    const innerN=atlas?68:112;
    for(let i=0;i<innerN;i++){
      const a=i*2.39996,ri=.48+Math.sqrt((i+.5)/innerN)*2.62;
      const px=FX+Math.cos(a)*ri,pz=FZ+Math.sin(a)*ri,lit=.84+.28*r();
      k.clump(px,.38,pz,"box",.50,{count:3,tint:[1.06*lit,1.24*lit,.46*lit],seed:100+i});
      k.card(V(px,.68+(r()-.5)*.08,pz),V((r()-.5)*.3,1,(r()-.5)*.3).normalize(),V(Math.cos(a),0,Math.sin(a)),.58,.58,"box",V(0,1,0),[1.10*lit,1.26*lit,.48*lit],r);
    }
  }

  // ---- 2B. UPPER PIAZZA CIRCULAR RED-BRICK PLANTER (x=-11.5, z=45.5, 08.jpg!) ----
  // Taller slender pale-grey-bark flowering Bauhinias with soft pink blossom accents + fiery orange-red Crotons!
  {
    const PL_X=-11.5,PL_Z=45.5,PY=Y1+1.15;
    const paleBark=[.76,.75,.72];
    const bauhinias=[
      [-2.8,-1.8,8.6,4.8],[2.5,-2.2,9.1,5.0],[-1.8,2.7,8.4,4.6],
      [3.0,2.0,8.8,4.8],[0.1,-0.1,9.6,5.4],[-3.5,0.9,8.2,4.4],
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
    for(let i=0;i<22;i++){
      const a=i*TAU/22+0.10,rad=5.55+(i%2)*.42;
      const sx=PL_X+Math.cos(a)*rad,sz=PL_Z+Math.sin(a)*rad;
      const mode=i%3;
      const tint=mode===0?[1.65,.52,.18]:mode===1?[1.52,.88,.22]:[.58,.78,.42];
      mound(sx,PY,sz,.88,.68,.88,tint,mode<2?"big":"box",.38);
    }
    // Inner lush green clipped shrub carpet inside circular planter
    for(let i=0;i<16;i++){
      const a=i*2.39996,rad=1.4+Math.sqrt(i/16)*3.4;
      mound(PL_X+Math.cos(a)*rad,PY,PL_Z+Math.sin(a)*rad,1.05,.52,1.05,i%2?[.66,.86,.44]:[1.02,1.08,.44],"box",.34);
    }
  }

  // ---- 2C. UPPER PIAZZA NW COLONNADE COURTYARD TREES (01.jpg, 26.jpg) ----
  [[-12.8,31.2,7.4,4.8],[-4.6,31.4,6.8,4.4],[20.2,32.5,6.6,4.2]].forEach(([tx,tz,h,sp],i)=>{
    box(trees,m.graniteCurb,tx,Y1+.03,tz,1.7,.06,1.7);
    box(trees,m.soil,tx,Y1+.045,tz,1.4,.04,1.4);
    k.broadleaf(tx,Y1+.05,tz,h,{kind:"airy",spread:sp,base:.45,stems:i===0?2:1,seed:310+i});
  });

  // ---- 2D. LANDSCAPED PIAZZA SLOPE: SINUOUS TWO-TONE WAVE HEDGES & SIDE VARIEGATED TREES (01.jpg, 11.jpg!) ----
  {
    const slopeY=x=>Math.max(.35,5.5*(1-(x-24.5)/21.0));
    const LIME=[1.26,1.32,.44],DEEP=[.48,.68,.38];
    // Flowing sinuous two-tone clipped wave hedge ribbons curving naturally across the slope (01.jpg, 11.jpg!)
    waveHedge([[25.4,33.2],[28.2,35.5],[31.0,39.0],[33.2,42.8]],1.65,.54,slopeY,LIME);
    waveHedge([[26.4,37.8],[29.0,40.4],[31.8,43.0]],1.55,.50,slopeY,DEEP);
    waveHedge([[31.2,33.0],[34.0,34.4],[37.2,35.0],[40.2,34.0]],1.60,.52,slopeY,DEEP);
    waveHedge([[32.4,35.6],[35.6,36.2],[38.8,37.4],[42.4,38.4]],1.55,.54,slopeY,LIME);
    waveHedge([[36.2,40.6],[39.2,42.4],[43.2,42.6]],1.70,.50,slopeY,DEEP);
    waveHedge([[39.0,39.4],[41.8,40.8],[44.2,41.4]],1.40,.52,slopeY,LIME);

    // TWO pale creamy-yellow variegated ornamental small trees placed cleanly OFF to the side (11.jpg!)
    // (Removed the obstructing dark-green tree at [36.2, 41.8] so the bronze kinetic sculpture stands 100% clear!)
    for(const [sx,sz,sh,sr] of [[29.6,33.2,4.1,1.32],[40.8,32.6,4.2,1.25]]){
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
        const s=.50+r()*.24;
        // Creamy pale-blond variegated foliage matching the two fluffy pale trees in 11.jpg!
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
    // Neat street-level shrub border along NE podium foot (x = -27.4)
    hedgeStrip(-27.9,-26.9,26.8,51.8,()=>.70,.50,DEEP,atlas?.52:.34);
    // Continuous low red-brick walkway border planters along Lower Piazza NW & SW edges (25.jpg!)
    hedgeStrip(45.8,63.2,50.75,51.65,()=>.58,.52,DEEP,.36);
    hedgeStrip(62.45,63.35,18.5,50.5,()=>.58,.52,DEEP,.38);
    // Warm crimson/orange tropical flowering accents along the walkway planter (clearly seen in 25.jpg!)
    for(let ox=47.5;ox<=61.5;ox+=2.2)k.clump(ox,.62,51.2,"orange",.62,{count:3,tint:[1.36,.44,.28],seed:ox|0});
    for(let oz=20.0;oz<=49.0;oz+=2.8)k.clump(62.9,.62,oz,"orange",.58,{count:3,tint:[1.28,.46,.30],seed:900+(oz|0)});
  }

  // ---- 2F. LOWER PIAZZA: 8 STATELY TALL PALE-BARK PAPERBARK TREES (白千層, 25.jpg!) ----
  // Tall straight flaky pale cream-white trunks rising cleanly from square paved tree pits!
  {
    const paperBark=[.86,.83,.75]; // Unmistakable pale papery grey-white bark of Melaleuca (25.jpg!)
    const paperbarks=[
      [48.2,24.5,13.6,6.8],[48.2,34.5,14.2,7.2],[52.4,26.2,13.4,6.6],[52.8,45.2,14.0,7.0],
      [58.5,22.5,12.8,6.4],[59.2,35.0,13.5,6.8],[59.8,46.2,13.8,7.0],[55.2,49.0,13.2,6.6],
    ];
    for(const [tx,tz,h,sp] of paperbarks){
      const forkY=h*.48,crownY=h*.74,rx=sp*.52,ry=h*.30;
      const leanX=(r()-.5)*.28,leanZ=(r()-.5)*.28;
      // Straight tall pale flaky trunk rising clear 6.5 m above tree pit
      const trunkPts=quadBez(V(tx,-.1,tz),V(tx+leanX*.4,h*.28,tz+leanZ*.4),V(tx+leanX,forkY,tz+leanZ),8);
      k.limb(trunkPts,.24,.12,10,paperBark,.82);
      const fork=trunkPts[trunkPts.length-1];
      // 5 ascending airy pale-bark upper branches tucked cleanly inside feathery olive-green crown
      for(let b=0;b<5;b++){
        const ba=b*TAU/5+(r()-.5)*.5,bl=rx*(.52+.24*r()),bh=ry*(.62+.28*r());
        const bMid=fork.clone().add(V(Math.cos(ba)*bl*.5,bh*.58,Math.sin(ba)*bl*.5));
        const bTip=fork.clone().add(V(Math.cos(ba)*bl,bh,Math.sin(ba)*bl));
        k.limb(quadBez(fork,bMid,bTip,4),.085,.018,6,paperBark,.85);
      }
      // Lush feathery airy olive-green Paperbark crown (25.jpg!)
      const nLeaf=atlas?74:128;
      for(let i=0;i<nLeaf;i++){
        const yy=1-2*(i+.5)/nLeaf,a=i*2.399963,ss=Math.sqrt(Math.max(0,1-yy*yy));
        const d=V(Math.cos(a)*ss,yy,Math.sin(a)*ss),radK=.46+.56*r();
        const p=V(tx+leanX+d.x*rx*radK,crownY+d.y*ry*radK,tz+leanZ+d.z*rx*radK);
        const lit=(.58+.48*(yy*.5+.5))*(.82+.30*r());
        const up=V(d.x*.4+(r()-.5)*.9,1,d.z*.4+(r()-.5)*.9).normalize();
        const face=V(r()-.5,r()-.5,r()-.5).cross(up).normalize();
        const sz=.66+r()*.30;
        k.card(p,face,up,sz,sz,i%3===0?"olive":"lance",d.clone().add(V(0,.35,0)).normalize(),[.88*lit,.98*lit,.58*lit],r);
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
