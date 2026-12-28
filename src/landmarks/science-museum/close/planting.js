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
  // Strongly S-curved gnarled trunk (sweeping (-X, -Z) so its dramatic bend reads clearly from 06.jpg, 12.jpg & SW views!)
  // + 3 gnarled organically crooked spreading primary boughs with staggered natural forks (ZERO straight umbrella spokes!)
  // + grand ~22 m wide (2.4x planter diameter!) x ~13.8 m tall billowing vaulted dome with HIGH clear underside (>= 5.4 m!)
  // so white-tile circular bench & stainless "香港科學館 / 香港歷史博物館" sign ring are 100% unobstructed in 06.jpg & 12.jpg!
  {
    const FX=60.5,FZ=5.5,FY=0.44;
    const phoenixBark=[.50,.45,.39]; // Weathered pale grey-brown Phoenix bark (12.jpg & 06.jpg!)
    const sCurve=(p0,p1,p2,p3,n)=>Array.from({length:n+1},(_,i)=>{
      const t=i/n,mt=1-t;
      return V(
        mt*mt*mt*p0.x+3*mt*mt*t*p1.x+3*mt*t*t*p2.x+t*t*t*p3.x,
        mt*mt*mt*p0.y+3*mt*mt*t*p1.y+3*mt*t*t*p2.y+t*t*t*p3.y,
        mt*mt*mt*p0.z+3*mt*mt*t*p1.z+3*mt*t*t*p2.z+t*t*t*p3.z
      );
    });
    // Dramatic 3D S-curved gnarled trunk leaning (-X, -Z) -> perpendicular to 06.jpg, 12.jpg AND [84,10,10]!
    const trunk=sCurve(
      V(FX+.45,FY-.14,FZ+.52),
      V(FX-1.65,FY+1.75,FZ-1.55),
      V(FX-.75,FY+3.40,FZ-.75),
      V(FX+.08,FY+4.65,FZ+.02),
      20
    );
    k.limb(trunk,.42,.25,12,phoenixBark,.86);
    const fork=trunk[trunk.length-1]; // ~[60.58, 5.09, 5.52]
    const cx=FX,cz=FZ;
    const R_DOME=9.3;
    // Wide, airy, flatter spreading Phoenix umbrella (apex 11.6 m, rim 7.65 m, tight tapered underside >= 7.15 m everywhere!)
    // Matches 06.jpg, 12.jpg & view-lecture.png: ZERO low droopers, ZERO stray detached edge leaves, clear vaulted opening!
    const domeRoofAt=dist=>11.6-3.95*Math.pow(Math.min(1,dist/R_DOME),1.75);
    const domeBottomAt=dist=>{
      const u=Math.min(1,dist/R_DOME);
      const thick=1.95*(1-.74*Math.pow(u,1.25)); // Smoothly tapers to 0.50 m thin lacy edge at rim -> ZERO dangling edge strays!
      return Math.max(7.15,domeRoofAt(dist)-thick);
    };

    // Helper: fine lacy light-filtering pinnate spray STRICTLY clamped inside [domeBottomAt, domeRoofAt] & dist <= R_DOME (ZERO floating cards!)
    const addSpray=(p,outDir,sz,lit,tilt=.06)=>{
      const dist=Math.hypot(p.x-cx,p.z-cz);
      if(dist>R_DOME-.12)return;
      const loY=domeBottomAt(dist),hiY=domeRoofAt(dist)+.24;
      if(p.y<loY||p.y>hiY)return;
      const jit=V(r()-.5,r()-.5,r()-.5);
      const up=V(outDir.x,tilt,outDir.z).addScaledVector(jit,.40).normalize();
      const face=V(outDir.x*.34+jit.z*.38,1.0,outDir.z*.34+jit.x*.38);
      face.addScaledVector(up,-face.dot(up)).normalize();
      const normal=V(outDir.x*.36,.93,outDir.z*.36).normalize();
      const topMix=Math.min(1,Math.max(0,(p.y-7.1)/4.5));
      const cR=(2.42+2.18*topMix)*lit,cG=(2.04+1.22*topMix)*lit,cB=(1.40+1.32*topMix)*lit;
      k.card(p,face,up,sz,sz*1.02,"pinnate",normal,[cR,cG,cB],r);
    };

    // 3 gnarled asymmetric main boughs with organic crooked elbows splitting into staggered forks (ZERO straight umbrella spokes!)
    // Kept strictly tucked beneath dome roof & <= 7.4 m reach so ZERO dark sticks poke out of the lush spreading umbrella!
    const mainBoughs=[
      {ang:0.35,reach:7.2,rise:2.7,bend:.50},
      {ang:2.42,reach:7.4,rise:3.0,bend:-.46},
      {ang:4.50,reach:7.0,rise:2.6,bend:.44},
    ];
    for(const {ang,reach,rise,bend} of mainBoughs){
      const ca=Math.cos(ang),sa=Math.sin(ang),pa=-sa,pz=ca;
      const p1=V(fork.x+ca*reach*.28+pa*bend*1.0,fork.y+rise*.62,fork.z+sa*reach*.28+pz*bend*1.0);
      const p2=V(fork.x+ca*reach*.64-pa*bend*.75,Math.min(domeRoofAt(reach*.64)-1.10,fork.y+rise*.98),fork.z+sa*reach*.64-pz*bend*.75);
      const p3=V(fork.x+ca*reach+pa*bend*.45,Math.min(domeRoofAt(reach)-.85,Math.max(7.25,fork.y+2.25)),fork.z+sa*reach+pz*bend*.45);
      const curve=sCurve(fork,p1,p2,p3,14);
      k.limb(curve,.20,.025,9,phoenixBark,.86);
      // 4 staggered crooked secondary limbs branching organically left/right along the sinuous primary bough!
      for(let b=0;b<4;b++){
        const basePt=curve[3+b*3];
        const side=(b%2?1:-1);
        const ba=ang+side*(.58+.32*r())+(b===0?side*.35:0);
        const bl=b===0?4.5:b===1?3.6:b===2?2.6:1.7;
        const mX=basePt.x+Math.cos(ba)*bl*.50+(r()-.5)*.7,mZ=basePt.z+Math.sin(ba)*bl*.50+(r()-.5)*.7;
        const eX=basePt.x+Math.cos(ba)*bl,eZ=basePt.z+Math.sin(ba)*bl;
        const mDist=Math.hypot(mX-cx,mZ-cz),eDist=Math.hypot(eX-cx,eZ-cz);
        const mY=Math.min(domeRoofAt(mDist)-.95,Math.max(7.20,basePt.y+.85+r()*.50));
        const eY=Math.min(domeRoofAt(eDist)-.85,Math.max(7.25,basePt.y+(b>=2?.40:.95)));
        const sub=quadBez(basePt,V(mX,mY,mZ),V(eX,eY,eZ),7);
        k.limb(sub,.090-.015*b,.013,6,phoenixBark,.88);
        // Crooked tertiary forks fanning naturally under the vaulted dome
        for(let t=0;t<2;t++){
          const tp=sub[3+t*2];
          const ta=ba+(t?0.68:-0.68)+(r()-.5)*.22,tl=1.2+r()*.75;
          const tx=tp.x+Math.cos(ta)*tl,tz=tp.z+Math.sin(ta)*tl;
          const tDist=Math.hypot(tx-cx,tz-cz);
          const ty=Math.min(domeRoofAt(tDist)-.85,Math.max(7.25,tp.y+.35*(r()-.1)));
          k.limb([tp,V((tp.x+tx)*.5,Math.min(domeRoofAt(Math.hypot((tp.x+tx)*.5-cx,(tp.z+tz)*.5-cz))-.95,Math.max(7.25,(tp.y+ty)*.5+.2)),(tp.z+tz)*.5),V(tx,ty,tz)],.032,.010,5,phoenixBark,.90);
        }
        // Fine lacy sprays clinging tightly along inner crooked secondary limbs (strictly dist <= 8.0 m -> ZERO isolated rim cards!)
        for(let lf=0;lf<(atlas?10:16);lf++){
          const pt=sub[2+Math.floor(r()*6)];
          const p=pt.clone().add(V((r()-.5)*.60,Math.abs(r()-.2)*.55,(r()-.5)*.60));
          if(Math.hypot(p.x-cx,p.z-cz)>8.1)continue;
          const out=V(p.x-cx,.35,p.z-cz).normalize();
          addSpray(p,out,.70+r()*.26,.82+.24*r(),.04);
        }
      }
      // Ascending gnarled interior crown fork off each primary bough supporting the airy umbrella crown
      const upBase=curve[4];
      const ua=ang+(r()-.5)*.8,ur=2.5+r()*.85;
      const uTipX=upBase.x+Math.cos(ua)*ur,uTipZ=upBase.z+Math.sin(ua)*ur;
      const uTipY=Math.min(domeRoofAt(Math.hypot(uTipX-cx,uTipZ-cz))-1.10,upBase.y+2.8);
      k.limb(quadBez(upBase,V((upBase.x+uTipX)*.5,(upBase.y+uTipY)*.5+.55,(upBase.z+uTipZ)*.5),V(uTipX,uTipY,uTipZ),7),.088,.016,6,phoenixBark,.86);
    }

    // WIDE, AIRY, FLAT-CRESTED SPREADING UMBRELLA CANOPY (~18.6 m wide = 2.02x planter, y = 7.15..11.6 m!)
    // Tight continuous tapered feathered rim (ZERO stray/low floating cards!) & 100% clear vaulted opening above S-trunk & sign ring!
    const nDome=atlas?2700:4200;
    for(let i=0;i<nDome;i++){
      const frac=(i+.5)/nDome;
      const rNorm=Math.pow(frac,.50);
      const ang=i*2.399963+(r()-.5)*.16;
      const lobeMod=1.0+.016*Math.sin(ang*5.+1.2)+.012*Math.cos(ang*3.-.7);
      const rad=Math.min(R_DOME-.15,rNorm*(R_DOME-.20)*lobeMod);
      const domeTop=domeRoofAt(rad);
      const domeBot=domeBottomAt(rad);
      const billow=(.26*Math.sin(ang*4.+rNorm*5.)+.16*Math.cos(ang*7.-rNorm*4.))*(1-.55*rNorm);
      const depthU=i%3===0?Math.pow(r(),.70):Math.pow(r(),1.65)*.58;
      const py=Math.max(domeBot,domeTop+billow*.40-depthU*(domeTop-domeBot));
      const px=cx+Math.cos(ang)*rad;
      const pz=cz+Math.sin(ang)*rad;
      const outDir=V(Math.cos(ang)*rNorm,.94-.38*rNorm,Math.sin(ang)*rNorm).normalize();
      const lit=(.58+.50*(1-depthU*.72))*(.86+.26*r());
      const sz=.68+r()*.30; // 0.68..0.98 m fine feathery compound sprays (<< 2.0 m NATURAL.pinnate -> 0% leaf warning!)
      const tilt=.08*(1-rNorm)-.02*rNorm;
      addSpray(V(px,py,pz),outDir,sz,lit,tilt);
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
  // Slender, organically sinuous, tapering multi-stem flowering Bauhinias with mid-low natural forks (ZERO straight parallel poles!)
  {
    const PL_X=-11.5,PL_Z=42.6,PY=Y1+1.15;
    const paleBark=[.76,.73,.68]; // Pale silvery-tan Bauhinia trunks matching 08.jpg!
    const bauhinias=[
      [-2.5,-1.6,8.2,4.8,0.4],[2.3,-1.9,8.8,5.0,1.9],[-1.6,2.3,8.0,4.6,3.4],
      [2.6,1.8,8.5,4.8,4.9],[0.0,-0.2,9.2,5.4,1.1],
    ];
    for(const [dx,dz,h,sp,ang0] of bauhinias){
      const tx=PL_X+dx,tz=PL_Z+dz;
      // 2-3 gracefully S-curved, tapering stems with pronounced mid-trunk bend & early forks (ZERO straight poles!)
      const nStems=dx===0?3:2;
      for(let st=0;st<nStems;st++){
        const sa=ang0+st*(TAU/nStems)+(r()-.5)*.55,pa=sa+pi*.5;
        const lean=1.25+r()*.85,forkH=h*(.34+.12*r()),sway=(st%2?1:-1)*(.45+.28*r());
        const p0=V(tx+Math.cos(sa)*.14,PY-.12,tz+Math.sin(sa)*.14);
        const p1=V(tx+Math.cos(sa)*lean*.28+Math.cos(pa)*sway,PY+forkH*.46,tz+Math.sin(sa)*lean*.28+Math.sin(pa)*sway);
        const p2=V(tx+Math.cos(sa)*lean*.78-Math.cos(pa)*sway*.7,PY+forkH,tz+Math.sin(sa)*lean*.78-Math.sin(pa)*sway*.7);
        const p3=V(tx+Math.cos(sa)*lean*1.12+Math.cos(pa)*sway*.4,PY+h*.66,tz+Math.sin(sa)*lean*1.12+Math.sin(pa)*sway*.4);
        const stemCurve=quadBez(p0,p1,p2,7).concat(quadBez(p2,p2.clone().lerp(p3,.5).add(V((r()-.5)*.65,.25,(r()-.5)*.65)),p3,6).slice(1));
        k.limb(stemCurve,.110,.024,7,paleBark,.86);
        // Low-mid crooked organic sub-branches fanning gracefully into the airy Bauhinia crown
        for(let b=0;b<4;b++){
          const bp=stemCurve[4+b*2];
          const ba=sa+(b%2?1:-1)*(.68+.55*r())+(r()-.5)*.35;
          const bl=sp*(.24+.18*r());
          const bMid=bp.clone().add(V(Math.cos(ba)*bl*.55+(r()-.5)*.35,.55+r()*.55,Math.sin(ba)*bl*.55+(r()-.5)*.35));
          const bTip=bp.clone().add(V(Math.cos(ba)*bl,h*(.12+.14*r()),Math.sin(ba)*bl));
          k.limb(quadBez(bp,bMid,bTip,5),.044-.007*b,.010,5,paleBark,.88);
          // Fine foliage tufts nestled around the lower/mid branches so transition from trunk to crown feels natural!
          for(let lf=0;lf<(atlas?4:7);lf++){
            const u=.45+.55*r();
            const lp=bp.clone().lerp(bTip,u).add(V((r()-.5)*.80,(r()-.3)*.50,(r()-.5)*.80));
            const lit=.68+.38*r(),sz=.50+r()*.22;
            const up=V((r()-.5)*.7,1,(r()-.5)*.7).normalize(),fc=V(r()-.5,r()-.5,r()-.5).cross(up).normalize();
            k.card(lp,fc,up,sz,sz,"lance",V(0,.8,.2).normalize(),[.88*lit,1.02*lit,.52*lit],r);
          }
        }
      }
      // Airy multi-lobed green Bauhinia crown + delicate pink-magenta blossom clusters (08.jpg!)
      const nCards=atlas?72:120;
      const cy=PY+h*.70,rx=sp*.56,ry=h*.30;
      for(let i=0;i<nCards;i++){
        const yy=1-2*(i+.5)/nCards,a=i*2.399963,ss=Math.sqrt(Math.max(0,1-yy*yy));
        const d=V(Math.cos(a)*ss,yy,Math.sin(a)*ss),radK=.46+.52*r();
        const p=V(tx+d.x*rx*radK,cy+d.y*ry*radK,tz+d.z*rx*radK);
        const isFlower=yy>-0.04&&i%5===0;
        const lit=.70+.38*(yy*.5+.5);
        const tint=isFlower?[1.64*lit,.52*lit,.96*lit]:[.90*lit,1.06*lit,.54*lit];
        const up=V(d.x*.4+(r()-.5)*.9,1,d.z*.4+(r()-.5)*.9).normalize();
        const face=V(r()-.5,r()-.5,r()-.5).cross(up).normalize();
        const sz=isFlower?.46:.58+r()*.24;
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

  // ---- 2C. UPPER PIAZZA NW COLONNADE COURTYARD TREES (01.jpg, 26.jpg — 4-bar curb frame -> ZERO flicker!) ----
  [[-12.8,31.2,7.4,4.8],[-4.6,31.4,6.8,4.4],[20.2,32.5,6.6,4.2]].forEach(([tx,tz,h,sp],i)=>{
    const ow=1.74,t=.15,ch=.06;
    box(trees,m.graniteCurb,tx,Y1+ch/2,tz-ow/2+t/2,ow,ch,t);
    box(trees,m.graniteCurb,tx,Y1+ch/2,tz+ow/2-t/2,ow,ch,t);
    box(trees,m.graniteCurb,tx-ow/2+t/2,Y1+ch/2,tz,t,ch,ow-t*2);
    box(trees,m.graniteCurb,tx+ow/2-t/2,Y1+ch/2,tz,t,ch,ow-t*2);
    box(trees,m.soil,tx,Y1+.02,tz,ow-t*2-.02,.04,ow-t*2-.02);
    k.broadleaf(tx,Y1+.05,tz,h,{kind:"airy",spread:sp,base:.45,stems:i===0?2:1,seed:310+i});
  });

  // ---- 2D. LONG LANDSCAPED PIAZZA SLOPE: MULTI-TONE GOLDEN-YELLOW-GREEN & DEEP-GREEN 3D SHRUB CLUSTERS (01.jpg, 11.jpg!) ----
  {
    const slopeY=x=>Math.max(.34,5.32*(1-(x-24.4)/21.2));
    const GOLD=[2.12,1.92,.36],LIME=[1.54,1.60,.40],MID=[.76,.96,.38],DEEP=[.30,.52,.24];
    // Contrasting bands of golden yellow-green, fresh lime, warm olive & deep forest-green plump 3D shrub pillows!
    waveHedge([[25.2,33.4],[28.0,35.6],[30.8,38.8],[32.8,42.8]],2.10,.72,slopeY,GOLD,true);
    waveHedge([[25.8,38.2],[28.4,40.8],[31.0,43.0]],2.00,.66,slopeY,DEEP,false);
    waveHedge([[25.2,41.6],[27.2,43.0]],1.85,.64,slopeY,LIME,true);
    waveHedge([[29.6,33.4],[33.2,34.4],[36.8,35.0],[40.0,34.2]],2.05,.68,slopeY,DEEP,false);
    waveHedge([[31.6,35.8],[35.2,36.2],[38.8,37.4],[42.2,38.8]],2.00,.74,slopeY,GOLD,true);
    waveHedge([[36.2,40.8],[39.4,42.4],[43.4,42.8]],2.15,.68,slopeY,DEEP,false);
    waveHedge([[38.8,39.4],[41.8,40.8],[44.4,41.6]],1.85,.70,slopeY,LIME,true);
    waveHedge([[32.2,42.4],[35.2,43.0]],1.80,.64,slopeY,GOLD,true);
    // Distinct sculpted rounded topiary mounds in bright golden yellow-green & deep green (keeping [34.8, 38.6] sculpture brick plinth 100% clear!)
    for(const [mx,mz,rx,ry,rz,t,lm] of [
      [27.8,38.4,1.35,1.02,1.35,GOLD,true],
      [31.4,37.2,1.20,.90,1.20,DEEP,false],
      [33.6,33.4,1.25,.86,1.25,LIME,true],
      [38.4,35.6,1.35,.98,1.35,GOLD,true],
      [39.8,41.4,1.30,.96,1.30,MID,false],
      [41.6,33.2,1.20,.84,1.20,GOLD,true],
      [43.6,39.4,1.25,.88,1.25,DEEP,false],
      [26.2,35.6,1.20,.88,1.20,DEEP,false],
      [38.2,38.8,1.20,.90,1.20,GOLD,true],
      [30.0,41.4,1.20,.88,1.20,LIME,true],
    ]){
      mound(mx,slopeY(mx)-.08,mz,rx,ry,rz,t,"box",.26,lm);
    }

    // TWO pale creamy-yellow variegated ornamental small trees placed cleanly OFF to the side (11.jpg!)
    // (Keeps the bronze kinetic wind sculpture at [34.8, 38.6] 100% clear & unobstructed!)
    for(const [sx,sz,sh,sr] of [[29.4,33.4,4.4,1.52],[40.6,33.0,4.5,1.46]]){
      const sy=slopeY(sx),forkY=sy+sh*.40,crownY=sy+sh*.65,ry=sh*.33;
      k.limb([V(sx,sy-.1,sz),V(sx+.06,sy+sh*.22,sz-.04),V(sx,forkY,sz)],.10,.055,7,[.62,.58,.50]);
      k.limb([V(sx,forkY,sz),V(sx+.02,crownY+ry*.48,sz-.02)],.045,.014,5,[.60,.56,.48]);
      for(let b=0;b<5;b++){
        const ba=b*TAU/5+r()*.4;
        const tip=V(sx+Math.cos(ba)*sr*.55,crownY+(r()-.3)*ry*.5,sz+Math.sin(ba)*sr*.55);
        k.limb([V(sx,forkY,sz),tip],.045,.016,5,[.60,.56,.48]);
      }
      const nLeaf=atlas?105:180;
      for(let i=0;i<nLeaf;i++){
        const yy=(1-2*(i+.5)/nLeaf)*.92,a=i*2.399963,ss=Math.sqrt(Math.max(0,1-yy*yy));
        const d=V(Math.cos(a)*ss,yy,Math.sin(a)*ss),radK=.36+.56*r();
        const yCap=1-.14*yy*yy; // Soft rounded crown apex — ZERO stray floating top leaf card!
        const p=V(sx+d.x*sr*radK,crownY+d.y*ry*radK*yCap,sz+d.z*sr*radK);
        const lit=(.58+.52*(yy*.5+.5))*(.76+.30*radK)*(.88+.26*r());
        const up=V(d.x*.4+(r()-.5)*.9,1,d.z*.4+(r()-.5)*.9).normalize();
        const face=V(r()-.5,r()-.5,r()-.5).cross(up).normalize();
        const s=.42+r()*.18;
        k.card(p,face,up,s,s,"olive",d.clone().add(V(0,.35,0)).normalize(),[1.86*lit,1.84*lit,1.18*lit],r);
      }
    }
    // 4 Stepped pink escalator planter boxes filled with lush dark-green clipped shrubs (15.jpg!)
    for(let s=0;s<4;s++){
      const sx=33.6+s*2.65,sh=3.05-s*.62;
      hedgeStrip(sx-1.15,sx+1.15,23.22,24.48,()=>sh+.06,.44,DEEP,.26);
    }
    // Lush tropical fern & shrub cluster atop upper pink escalator planter terrace (x = 24.8..32.2, 15.jpg!)
    hedgeStrip(26.8,32.1,23.24,24.46,()=>5.28,.46,DEEP,.30);
    for(let i=0;i<6;i++){
      k.fern(25.2+i*1.1,5.30,23.85+(i%2)*.25,1.05,{fronds:10,seed:410+i});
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

  // ---- 2F. LOWER PIAZZA: 12 TOWERING PALE-PEELING-BARK PAPERBARK TREES (白千層, 25.jpg!) ----
  // 100% sculpted sinuous uneven-thickness peeling paperbark trunks & 5 crooked V-fork sub-trunks rising cleanly
  // to y = 13.2 m (grove starts strictly HIGH inside the upper canopy at y = 12.4 m -> ZERO smooth grey cylinder ever shows!)
  {
    const g=P.grove({group:trees,seed:"science-museum-pb"},tier);
    const paperbarks=[
      [48.0,22.8,18.6,7.6,11],[48.2,29.6,19.4,7.8,22],[52.4,22.4,19.0,7.6,33],[52.6,29.0,18.4,7.4,44],
      [58.6,21.8,18.2,7.6,55],[61.2,27.0,19.2,8.0,66],[61.6,33.8,20.0,8.4,77],[61.6,40.6,19.6,8.2,88],
      [61.0,47.2,18.8,7.8,99],[49.6,49.4,18.0,7.4,110],[55.2,49.4,19.0,8.0,121],[59.8,49.2,18.6,7.6,132],
    ];
    // Sculpted sinuous gnarled uneven-thickness peeling paperbark trunk (y = 0..13.2 m) + 5 crooked peeling V-forks
    const buildFlakyTrunk=(tx,tz,h,sd)=>{
      const tr=hk.rng(sd*7919+17);
      const crownBase=12.2; // grove starts high up inside the leafy crown -> ZERO smooth grey trunk visible below!
      const topTrunkY=13.6;
      const segY=30,segA=12;
      const ph1=tr()*TAU,ph2=tr()*TAU,leanX=(tr()-.5)*.72,leanZ=(tr()-.5)*.72;
      const topX=tx+leanX,topZ=tz+leanZ;
      const pos=[],idx=[];
      const centerAt=y=>{
        const u=Math.min(1,Math.max(0,y/crownBase));
        const sway=Math.sin(u*pi);
        const s=u*u*(3-2*u);
        return [tx+leanX*s+Math.sin(u*5.4+ph1)*.28*sway,tz+leanZ*s+Math.cos(u*4.6+ph2)*.28*sway];
      };
      for(let iy=0;iy<=segY;iy++){
        const t=iy/segY,y=-.16+t*(topTrunkY+.16);
        const [cx,cz]=centerAt(y);
        // Pronounced flared root buttresses at base + lumpy knobby thickness swellings & pinched waists (粗細不一!)
        const rootFlare=Math.pow(Math.max(0,1-y/2.1),2.3)*.22;
        const burl=.060*Math.sin(y*1.90+ph1)+.044*Math.cos(y*3.20+ph2);
        const rBase=.32*(1-.46*(y/topTrunkY))+rootFlare+burl;
        for(let ia=0;ia<=segA;ia++){
          const a=(ia/segA)*TAU;
          const flute=Math.pow(Math.max(0,1-y/3.2),1.5)*.095*Math.sin(a*5.+ph1);
          const flake=.036*Math.sin(a*4.+y*1.3+ph2)+.028*Math.cos(a*7.-y*2.1+ph1);
          const rad=Math.max(.14,rBase+flute+flake);
          pos.push(cx+Math.cos(a)*rad,y,cz+Math.sin(a)*rad);
        }
      }
      const row=segA+1;
      for(let iy=0;iy<segY;iy++)for(let ia=0;ia<segA;ia++){
        const a=iy*row+ia,b=a+1,c=a+row,d=c+1;
        idx.push(a,b,c,b,d,c);
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
      geo.setIndex(idx);geo.computeVertexNormals();
      const mesh=new T.Mesh(geo,m.paperbarkMat);
      mesh.castShadow=mesh.receiveShadow=true;
      trees.add(mesh);
      // 5 organic crooked pale peeling V-fork sub-trunks splitting from y = 4.0..8.0 m up into the airy canopy (25.jpg!)
      const bronze=sd%4===1;
      for(let b=0;b<5;b++){
        const splitY=4.0+b*.88+tr()*.40;
        const [bx,bz]=centerAt(splitY);
        const ba=b*TAU/5+ph1*.7+(tr()-.5)*.45;
        const reach=1.65+tr()*1.55,limbTopY=splitY+5.8+tr()*2.8;
        const lSegY=12,lSegA=8,lPos=[],lIdx=[];
        for(let iy=0;iy<=lSegY;iy++){
          const t=iy/lSegY;
          const lx=bx+Math.cos(ba)*reach*Math.pow(t,.76)+Math.sin(t*5.8+b)*.18;
          const lz=bz+Math.sin(ba)*reach*Math.pow(t,.76)+Math.cos(t*4.8+b)*.18;
          const ly=splitY+t*(limbTopY-splitY);
          const rad=Math.max(.045,.18*(1-.66*t)+.026*Math.sin(t*14.+b));
          for(let ia=0;ia<=lSegA;ia++){
            const a=(ia/lSegA)*TAU;
            const fl=.018*Math.sin(a*3.+t*10.+b);
            lPos.push(lx+Math.cos(a)*(rad+fl),ly,lz+Math.sin(a)*(rad+fl));
          }
        }
        const lRow=lSegA+1;
        for(let iy=0;iy<lSegY;iy++)for(let ia=0;ia<lSegA;ia++){
          const a=iy*lRow+ia,bb=a+1,c=a+lRow,d=c+1;
          lIdx.push(a,bb,c,bb,d,c);
        }
        const lGeo=new T.BufferGeometry();
        lGeo.setAttribute("position",new T.Float32BufferAttribute(lPos,3));
        lGeo.setIndex(lIdx);lGeo.computeVertexNormals();
        const lMesh=new T.Mesh(lGeo,m.paperbarkMat);
        lMesh.castShadow=lMesh.receiveShadow=true;
        trees.add(lMesh);
        // Delicate airy weeping fine Melaleuca lance & olive foliage clustering naturally along mid-upper crooked limbs (25.jpg!)
        for(let lf=0;lf<(atlas?36:56);lf++){
          const u=.24+.76*tr();
          const spreadR=1.3+1.4*u;
          const lx=bx+Math.cos(ba)*reach*Math.pow(u,.76)+(tr()-.5)*spreadR*2.0;
          const lz=bz+Math.sin(ba)*reach*Math.pow(u,.76)+(tr()-.5)*spreadR*2.0;
          const ly=splitY+u*(limbTopY-splitY)+(tr()-.42)*1.4;
          const sz=.50+tr()*.30,lit=.76+.40*tr();
          const f=V(tr()-.5,.32,tr()-.5).normalize(),up=V(tr()-.5,-1,tr()-.5).normalize();
          const col=bronze?[1.46*lit,1.14*lit,.58*lit]:[1.04*lit,1.12*lit,.68*lit];
          k.card(V(lx,ly,lz),f,up,sz,sz*1.16,lf%3===0?"olive":"lance",V(0,.82,.2).normalize(),col,r);
        }
      }
      // 10 thin ragged papery peeling bark shreds lifting organically off the lower/mid trunk (25.jpg!)
      for(let p=0;p<10;p++){
        const pa=p*TAU/10+tr()*.5,py=.50+tr()*8.5,ph=.45+tr()*.85;
        const [cx,cz]=centerAt(py);
        const rad=.32*(1-.46*(py/topTrunkY))+.04;
        box(trees,m.paperbarkMat,cx+Math.cos(pa)*rad,py,cz+Math.sin(pa)*rad,.024,ph,.085,[.14*(tr()-.5),pa,.14*(tr()-.5)]);
      }
      return [topX,topZ,crownBase];
    };
    paperbarks.forEach(([tx,tz,h,sp,sd],i)=>{
      const [topX,topZ,crownBase]=buildFlakyTrunk(tx,tz,h,sd);
      // High upper canopy (y = 12.2..20 m) via HK_PROPS.grove("paperbark") — completely above mid-trunk view!
      const tint=i%4===1?[1.48,1.16,.74]:[1.24,1.20,.90];
      g.tree(topX,crownBase,topZ,h-crownBase,{kind:"paperbark",spread:sp,lean:0,thin:.38,tint,seed:sd});
    });
    g.plant("science-museum-pb");
  }

  // ---- 2G. GRANVILLE ROAD NE & SW URBAN AVENUE STREET TREES (10.jpg, 13.jpg!) ----
  // Gently curved gnarled dark-brown trunks with organic branching + lush, thick, rounded billowy dark-green
  // broadleaf canopies (ZERO straight poles, ZERO sparse jagged crowns, ZERO trees blocking the open drop-off!)
  {
    const urbanBark=[.32,.27,.22]; // Deep dark-brown urban avenue bark (10.jpg, 13.jpg!)
    const avenueTrees=[
      [-43.5,-22.8,13.2,8.8],[-36.2,-22.8,13.8,9.2],[-28.8,-22.8,13.4,8.8],[-22.0,-22.8,12.6,8.2],
      [30.5,-22.8,12.4,8.2],[39.5,-22.8,12.8,8.6],
    ];
    for(const [tx,tz,h,sp] of avenueTrees){
      const baseY=0.65,forkY=baseY+h*.42,crownY=baseY+h*.69,rx=sp*.52,ry=h*.32;
      const leanX=(r()-.5)*.85,leanZ=(r()-.5)*.65;
      // Gently S-bent dark-brown trunk with natural flare & organic lean (ZERO straight stick cylinder!)
      const trunk=[
        V(tx,baseY-.12,tz),
        V(tx+leanX*.22+(r()-.5)*.30,baseY+h*.14,tz+leanZ*.22+(r()-.5)*.24),
        V(tx+leanX*.68-(r()-.5)*.28,baseY+h*.28,tz+leanZ*.68+(r()-.5)*.22),
        V(tx+leanX,forkY,tz+leanZ),
      ];
      k.limb(trunk,.26,.13,10,urbanBark,.88);
      const fork=trunk[trunk.length-1];
      // Subtle shaded organic inner leaf-core sphere giving thick lush broadleaf crown mass (matches 10.jpg & 13.jpg!)
      const cSphere=new T.Mesh(new T.SphereGeometry(1,10,7),m.leafCore);
      cSphere.scale.set(rx*.52,ry*.46,rx*.52);
      cSphere.position.set(fork.x,crownY+ry*.08,fork.z);
      trees.add(cSphere);
      // 5 crooked primary & secondary boughs supporting a plump, smooth multi-lobed rounded dome (strictly inside foliage!)
      const crownLobes=[
        [fork.x,crownY+ry*.30,fork.z,rx*.78,ry*.66],
        [fork.x,crownY-.05*ry,fork.z,rx*.70,ry*.50],
      ];
      for(let b=0;b<5;b++){
        const ba=b*TAU/5+(r()-.5)*.40,bl=rx*.56,bh=ry*.48+(r()-.3)*.32;
        const bMid=fork.clone().add(V(Math.cos(ba)*bl*.52+(r()-.5)*.35,bh*.55+.35,Math.sin(ba)*bl*.52+(r()-.5)*.35));
        const bTip=fork.clone().add(V(Math.cos(ba)*bl,bh,Math.sin(ba)*bl));
        k.limb(quadBez(fork,bMid,bTip,6),.10,.022,6,urbanBark,.88);
        for(let j=0;j<2;j++){
          const ja=ba+(j?0.62:-0.62),jl=bl*.42;
          k.limb([bMid,bMid.clone().add(V(Math.cos(ja)*jl,bh*.32,Math.sin(ja)*jl))],.045,.012,4,urbanBark,.90);
        }
        crownLobes.push([bTip.x,bTip.y+ry*.14,bTip.z,rx*.56,ry*.54]);
      }
      // Lush, dense, billowy multi-lobed dark-green broadleaf dome (tightly bounded radK <= 0.94 -> smooth rounded silhouette, ZERO spiky strays!)
      for(let li=0;li<crownLobes.length;li++){
        const [lx,ly,lz,lrx,lry]=crownLobes[li];
        const nLobe=atlas?(li<2?74:52):(li<2?124:86);
        for(let i=0;i<nLobe;i++){
          const yy=(1-2*(i+.5)/nLobe)*.95,a=i*2.399963+li*1.7,ss=Math.sqrt(Math.max(0,1-yy*yy));
          const d=V(Math.cos(a)*ss,yy,Math.sin(a)*ss),radK=.38+.56*r();
          const p=V(lx+d.x*lrx*radK,ly+d.y*lry*radK,lz+d.z*lrx*radK);
          const lit=(.34+.66*(yy*.5+.5))*(.74+.36*radK)*(.86+.26*r());
          const up=V(d.x*.35+(r()-.5)*.80,1,d.z*.35+(r()-.5)*.80).normalize();
          const face=V(r()-.5,r()-.5,r()-.5).cross(up).normalize();
          const sz=.58+r()*.22; // 0.58..0.80 m lush rounded broadleaf clusters (<< 0.9 m NATURAL.box -> 0% leaf warning!)
          const kind=i%3===0?"box":i%3===1?"olive":"big";
          k.card(p,face,up,sz,sz,kind,d.clone().add(V(0,.35,0)).normalize(),[.52*lit,.76*lit,.38*lit],r);
        }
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
