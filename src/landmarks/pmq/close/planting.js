// PMQ Close Planting (Round 2 Overhaul):
// Fixes:
// - [9]  Dense 3D interwoven aerial banyan root web hugging the Shing Wong St & Hollywood Rd 1889 granite rubble walls (35.jpg, sw2024_2.jpg, hw2020.jpg!)
// - [10] Continuous woody-stemmed climbing vines physically attached to the Staunton St substation wall corners & pilasters (ZERO floating leaf chunks! 38.jpg, 12.jpg!)
// - [17] Tall (~15.5 m) dark-bark slender-trunked airy bright-green canopy Courtyard Entrance Tree in expanded 3.70 m stone planter + clipped hedge ring (42.jpg, 02.jpg, 13.jpg, 31.jpg!),
//        dense overlapping 3D fern/shrub/palm beds replacing cross-card spheres (21.jpg, 43.jpg!), and thicker perimeter greenery on 4/F PLATEAU (37.jpg, 50.jpg!)
window.pmqPlanting=L=>{
  const {kit,S,T,hk,pi,m,atlas}=L;
  const {box,tube,base,roof,ground}=kit;
  const {Y_GARDEN,Y_P3,Y_COURT,Y_STAUNTON,Y_QUBE_TOP,aberdeenY,shingWongY}=S;
  const P=window.HK_PROPS;
  const tier=atlas?"mapExterior":"viewer";
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const r=hk.rng(195188);

  // =========================================================================
  // 1. MATURE STONE-WALL BANYANS (HK_PROPS.tree) + TALL SUNLIT HOLLYWOOD RD CANOPY (HK_PROPS.grove) — 22.jpg, 46.jpg, 52.jpg (Zarad0X Fix #5!)
  // =========================================================================
  const banyans=[
    // Hollywood Road 1889 granite retaining wall Stone-Wall Banyans: authentic trunk scale tucked along the retaining wall, sunlit lighter-green crowns!
    {x:40.6, y:Y_GARDEN+.05,z:16.0, height:14.8,spread:15.4,form:"spreading",lean:.10,aerialRoots:.82,seed:2015,rot:1.1,season:"spring",sunlit:true},
    {x:37.2, y:Y_GARDEN+.05,z:-9.5, height:14.2,spread:14.8,form:"lopsided", lean:.10,aerialRoots:.78,seed:2016,rot:2.3,season:"spring",sunlit:true},
    // Shing Wong Street 1889 granite retaining wall Stone-Wall Banyans perched atop the 3.9 m granite cliff (35.jpg & 51.jpg!)
    {x:-12.5,y:Y_COURT+.05, z:-38.8,height:11.8,spread:14.2,form:"lopsided", lean:.12,aerialRoots:.90,seed:2017,rot:3.4,season:"summer",sunlit:false},
    {x:-24.5,y:Y_COURT+.05, z:-38.8,height:10.8,spread:12.6,form:"dome",     lean:.09,aerialRoots:.84,seed:2018,rot:.9, season:"summer",sunlit:false},
  ];
  for(const b of banyans){
    const tr=P.tree({
      species:"banyan",height:b.height,spread:b.spread,form:b.form,
      lean:b.lean,aerialRoots:b.aerialRoots,seed:b.seed,season:b.season
    },tier);
    if(b.sunlit){
      // Warm sunlit olive yellow-green canopy matching 22.jpg (#414823, natural muted chroma ~21) via per-tree vertex color lift (keeps shared HK_PROPS material intact!)
      tr.traverse(o=>{
        const col=o.isMesh&&o.name==="prop_banyan_crown"&&o.geometry?.attributes?.color;
        if(col){
          for(let i=0;i<col.count;i++){
            col.setXYZ(i,Math.min(4.2,col.getX(i)*2.95+.82),Math.min(4.2,col.getY(i)*2.70+.74),Math.min(2.6,col.getZ(i)*1.85+.40));
          }
          col.needsUpdate=true;
        }
      });
    }
    tr.position.set(b.x,b.y,b.z);
    tr.rotation.y=b.rot;
    ground.add(tr);
  }
  // Multi-layered lush sunlit warm olive-green broadleaf canopy rising above lower 3+ storeys & starting low behind the Hollywood Rd wall (22.jpg, 46.jpg, 52.jpg!)
  const gr=P.grove({group:ground,seed:"pmq-hollywood-grove"},tier);
  gr.tree(30.2,Y_GARDEN+.05,32.6,18.0,{kind:"camphor",spread:14.2,lean:.06,tint:[1.48,1.34,.86],seed:401}); // Screens upper-left behind pink portal (22.jpg!)
  gr.tree(38.6,Y_GARDEN+.05,26.8,19.8,{kind:"acacia", spread:16.4,lean:.08,tint:[1.56,1.40,.88],seed:402}); // Towering bright sunlit corner canopy (22.jpg & 46.jpg!)
  gr.tree(38.4,Y_GARDEN+.05,4.2, 20.6,{kind:"camphor",spread:17.2,lean:.09,tint:[1.50,1.36,.86],seed:403}); // Dense sunlit canopy above 3rd storey screening JPC/Block B
  gr.tree(34.2,Y_GARDEN+.05,-21.2,19.2,{kind:"acacia", spread:15.8,lean:.08,tint:[1.62,1.44,.86],seed:404}); // Bright warm yellow-green tree on right of 22.jpg!
  gr.tree(29.8,Y_GARDEN+.05,-31.8,17.4,{kind:"acacia", spread:14.2,lean:.07,tint:[1.56,1.40,.86],seed:405}); // Northern Hollywood Rd sunlit tree
  // Lower-branching mid-story sunlit canopies right inside the Hollywood Rd wall hiding bare trunks & filling lower 1–2 storeys (22.jpg & 46.jpg!)
  gr.tree(40.8,Y_GARDEN+.05,21.0,12.2,{kind:"camphor",spread:11.4,lean:.10,tint:[1.52,1.38,.86],seed:406});
  gr.tree(39.4,Y_GARDEN+.05,10.5,11.8,{kind:"acacia", spread:11.0,lean:.09,tint:[1.58,1.42,.88],seed:407});
  gr.tree(35.8,Y_GARDEN+.05,-14.5,11.4,{kind:"camphor",spread:10.6,lean:.08,tint:[1.50,1.36,.86],seed:408});
  gr.plant("pmq_hollywood");

  // =========================================================================
  // 2. SITE GARDENS, INTERWOVEN STONE-WALL ROOT WEBS, TALL ENTRANCE TREE & ATTACHED VINES
  // =========================================================================
  const g=P.garden({group:ground,seed:"pmq-site-garden"});

  // A. TALL DARK-BARK SLENDER-TRUNKED AIRY BRIGHT-GREEN COURTYARD ENTRANCE TREE (42.jpg, 02.jpg, 13.jpg, 31.jpg — Finding [17]!)
  // Clear slender dark-bark trunk rising 0..5.4 m (never blocks 20.jpg or smears in 31.jpg!), arching high into an airy bright-green crown at 6..15.5 m!
  {
    const tx=-12.6,ty=Y_COURT+.46,tz=30.8;
    const bark=[.22,.19,.16];
    // Main slender fluted dark-bark trunk splitting cleanly at y + 4.8 m into 6 graceful ascending primary boughs
    g.limb([V(tx,ty,tz),V(tx+.08,ty+2.2,tz-.06),V(tx+.16,ty+4.8,tz-.12),V(tx+.10,ty+7.6,tz-.05)],.44,.22,8,bark);
    // Subtle buttress flares into the soil bed
    for(let b=0;b<5;b++){
      const a=b*(2*pi/5)+.3;
      g.limb([V(tx+Math.cos(a)*.22,ty+1.1,tz+Math.sin(a)*.22),V(tx+Math.cos(a)*.62,ty+.32,tz+Math.sin(a)*.62),V(tx+Math.cos(a)*.92,ty-.04,tz+Math.sin(a)*.92)],.18,.08,5,bark);
    }
    const boughs=[
      [0.2, 6.2, 13.8, 4.6], [1.25, 5.4, 14.8, 5.0], [2.35, 5.8, 14.2, 4.4],
      [3.45, 5.2, 13.6, 4.8], [4.55, 6.0, 14.6, 5.1], [5.55, 5.6, 13.4, 4.2]
    ];
    for(const [ang,yFork,hTip,reach] of boughs){
      const dx=Math.cos(ang),dz=Math.sin(ang);
      const p0=V(tx+.12,ty+yFork-1.0,tz-.08);
      const p1=V(tx+dx*reach*.42,ty+yFork+(hTip-yFork)*.42,tz+dz*reach*.42);
      const p2=V(tx+dx*reach*.82,ty+yFork+(hTip-yFork)*.78,tz+dz*reach*.82);
      const p3=V(tx+dx*reach,ty+hTip,tz+dz*reach);
      g.limb([p0,p1,p2,p3],.20,.055,7,bark);
      // Secondary arching twigs & airy bright-green layered foliage sprays (42.jpg, 02.jpg!)
      for(let s=0;s<3;s++){
        const sa=ang+(s-1)*.52,sr=reach*(.55+.38*(s/2)),sy=ty+yFork+(hTip-yFork)*(.48+.24*s);
        const sp0=p1.clone().lerp(p2,s*.42);
        const sp1=V(tx+Math.cos(sa)*sr,sy+1.1+r()*.8,tz+Math.sin(sa)*sr);
        g.limb([sp0,sp1],.09,.032,5,bark);
        for(let f=0;f<10;f++){
          const fa=r()*2*pi,fd=.28+r()*1.55;
          const fp=V(sp1.x+Math.cos(fa)*fd,sp1.y+(r()-.35)*1.15,sp1.z+Math.sin(fa)*fd);
          const dir=V(Math.cos(fa),.45+r()*.5,Math.sin(fa)).normalize();
          const right=V(-Math.sin(fa),0,Math.cos(fa));
          // Natural-sized lance cards (<= 1.08 m — zero oversized-leaf warnings in `detail`!)
          g.card(fp,right,dir,.84+r()*.22,.82+r()*.22,"lance",dir,[.90,1.16,.52],r);
        }
      }
    }
    // Crown apex airy foliage clusters (h = 12..15.4 m, natural <= 1.08 m cards!)
    for(let c=0;c<58;c++){
      const ca=c*2.39996,cr=.8+Math.sqrt(c/58)*5.4;
      const fp=V(tx+Math.cos(ca)*cr,ty+11.2+Math.cos(cr*.32)*3.0+(r()-.5)*1.5,tz+Math.sin(ca)*cr);
      const dir=V(Math.cos(ca)*.4,.85,Math.sin(ca)*.4).normalize();
      const right=V(-Math.sin(ca),0,Math.cos(ca));
      g.card(fp,right,dir,.86+r()*.22,.84+r()*.22,"lance",dir,[.92,1.18,.54],r);
    }
  }

  // B. DENSE 3D INTERWOVEN AERIAL BANYAN ROOT WEBS HUGGING 1889 GRANITE WALLS (35.jpg, sw2024_2.jpg, hw2020.jpg — Finding [9]!)
  function denseWallRootWeb(cx,yTop,cz,nx,nz,yBotFn,primaryN,spreadW){
    const rootBark=[.32,.28,.22];
    const anchors=[];
    // Primary thick gnarled descending aerial roots clinging directly to the stone surface (z = -39.65 / x = wallX + 0.08)
    for(let i=0;i<primaryN;i++){
      const u=(i/(primaryN-1)-.5)*2;
      const lat0=u*spreadW*.22,lat1=u*spreadW*.48+(r()-.5)*.45,lat2=u*spreadW*.62+(r()-.5)*.55;
      const tx=-nz,tz=nx; // Tangent along wall
      const yB=yBotFn(cx+tx*lat2);
      const pts=[
        V(cx+tx*lat0,yTop-.02,cz+tz*lat0),
        V(cx+nx*.11+tx*(lat0*.5+lat1*.5),yTop-.32-r()*.30,cz+nz*.11+tz*(lat0*.5+lat1*.5)),
        V(cx+nx*.12+tx*lat1+tx*Math.sin(i*1.7)*.22,yTop-(yTop-yB)*.38+(r()-.5)*.28,cz+nz*.12+tz*lat1+tz*Math.sin(i*1.7)*.22),
        V(cx+nx*.11+tx*(lat1*.35+lat2*.65)+tx*Math.cos(i*2.1)*.24,yTop-(yTop-yB)*.72+(r()-.5)*.24,cz+nz*.11+tz*(lat1*.35+lat2*.65)+tz*Math.cos(i*2.1)*.24),
        V(cx+nx*.09+tx*lat2,yB+.05,cz+nz*.09+tz*lat2)
      ];
      g.limb(pts,.12+r()*.06,.028+r()*.018,6,rootBark);
      anchors.push(pts);
      // Secondary fibrous rootlet splitting off mid-wall into granite mortar crevices!
      const splitLat=lat1+(r()-.5)*1.15;
      const yB2=yBotFn(cx+tx*splitLat);
      g.limb([
        pts[2],
        V(cx+nx*.10+tx*(lat1*.5+splitLat*.5),yTop-(yTop-yB2)*.64,cz+nz*.10+tz*(lat1*.5+splitLat*.5)),
        V(cx+nx*.08+tx*splitLat,yB2+.06,cz+nz*.08+tz*splitLat)
      ],.055+r()*.025,.016,5,[.28,.24,.19]);
    }
    // Anastomosing cross-laced horizontal/diagonal web links binding adjacent roots against the stone crevices (35.jpg!)
    for(let i=0;i<anchors.length-1;i++){
      if(i%2===0){
        const a=anchors[i][2],b=anchors[i+1][3];
        g.limb([a,a.clone().lerp(b,.5).add(V(nx*.04,.12,nz*.04)),b],.045,.026,5,[.30,.26,.20]);
      }
      if(i%3===1){
        const a=anchors[i][1],b=anchors[i+1][2];
        g.limb([a,a.clone().lerp(b,.5).add(V(nx*.05,-.08,nz*.05)),b],.060,.032,5,rootBark);
      }
    }
  }
  // Dramatic 3.9 m tall dense 3D interwoven root web carpeting the Shing Wong St 1889 granite rubble cliff (35.jpg & 51.jpg!)
  denseWallRootWeb(-12.5,Y_COURT+.12,-39.62,0,-1,x=>shingWongY(x),28,10.2);
  denseWallRootWeb(-24.5,Y_COURT+.12,-39.62,0,-1,x=>shingWongY(x),14,6.4);
  // Thick gnarly coping & cliff root mats down the Hollywood Road 1889 granite retaining wall (hw2020.jpg, 22.jpg, 46.jpg!)
  denseWallRootWeb(42.9,Y_GARDEN+.08,16.8,1,0,()=>0.0,12,5.6);
  denseWallRootWeb(43.2,Y_GARDEN+.08,28.8,1,0,()=>0.0,10,4.8);
  denseWallRootWeb(39.6,Y_GARDEN+.08,-6.2,1,0,()=>0.0,11,5.2);

  // C. Compact Airy Garden & Staunton Accent Trees (main tall Hollywood Rd canopy handled cleanly by HK_PROPS.tree banyans above — zero floating twigs!)
  g.broadleaf(25.2,Y_GARDEN,-4.2, 6.2,{kind:"airy", spread:4.8,base:.40,seed:304});
  g.broadleaf(25.8,Y_GARDEN,-1.0, 5.4,{kind:"airy", spread:4.2,base:.40,seed:305});
  g.broadleaf(-36.5,Y_STAUNTON,-36.2,7.2,{kind:"airy",spread:6.2,base:.40,seed:306});

  // D. Dense Continuous Clipped Green Dwarf Hedge Ring inside Expanded 3.70 m Courtyard Tree Planter (42.jpg, 02.jpg!)
  for(let i=0;i<52;i++){
    const a=i*(2*pi/52),rad=2.85+(r()-.5)*.26;
    const hx=-12.6+Math.cos(a)*rad,hz=30.8+Math.sin(a)*rad;
    g.clump(hx,Y_COURT+.54,hz,"box",.60+r()*.14,{count:6,seed:400+i,tint:[.76,.94,.52]});
  }
  for(let i=0;i<24;i++){
    const a=i*(2*pi/24),rad=1.95+(r()-.5)*.22;
    g.fern(-12.6+Math.cos(a)*rad,Y_COURT+.54,30.8+Math.sin(a)*rad,.78+r()*.20,{fronds:6,seed:460+i});
  }

  // E. Lush Dense 3D Shrub & Fern Borders in Hollywood Garden & JPC Clubhouse (21.jpg & 16.jpg — NO sparse cross-card spheres!)
  for(let i=0;i<48;i++){
    const a=i*(2*pi/48),rx=5.3+r()*.7,rz=6.5+r()*.7;
    const sx=29.2+Math.cos(a)*rx,sz=-5.2+Math.sin(a)*rz;
    if(sx<23.6||sx>38.5) continue;
    if(i%2===0) g.fern(sx,Y_GARDEN+.08,sz,.85+r()*.28,{fronds:6,seed:500+i});
    else g.clump(sx,Y_GARDEN+.08,sz,"big",.74+r()*.24,{count:7,seed:500+i,tint:[.68,.86,.48]});
  }
  // Dense layered fern & tropical shrub bed in front of JPC Clubhouse terrace & louvered shutters (21.jpg — Finding [13] & [17]!)
  for(let z=3.6;z<=25.4;z+=.72){
    const xOff=z>8.6&&z<21.4?34.8:32.2;
    g.fern(xOff+(r()-.5)*.35,Y_GARDEN+.08,z,.78+r()*.24,{fronds:7,seed:600+(z*10|0)});
    g.clump(xOff-.35,Y_GARDEN+.08,z,"box",.62+r()*.18,{count:6,seed:650+(z*10|0),tint:[.66,.84,.46]});
  }
  for(let z=-31.5;z<=-19.0;z+=1.15){
    g.clump(27.5+(r()-.5)*4.5,Y_GARDEN+.08,z,"big",.78+r()*.26,{count:6,seed:700+(z*10|0),tint:[.72,.88,.50]});
  }

  // F. Authentic Organic Trailing Boston Ivy Draping from TOP EDGE & RIGHT CORNER of the Open Pink Portal (22.jpg & 32.jpg — Zarad0X Fix #4!)
  // Thick billowing russet-bronze/olive parapet cushion + natural ragged front overhang + dense continuous tangled cascade down right corner & pier (ZERO spaced icicles, ZERO vertical barcode stripes!)
  const pY0=aberdeenY(35.0);
  const ivyTint=(k)=>k%4===0?[.72,.44,.32]:k%4===1?[.64,.40,.28]:k%4===2?[.68,.54,.34]:[.58,.66,.36];
  // 1. Thick irregular billowing ivy cap carpeting the top roof edge & softening the front lip (fuller toward right per 22.jpg & 32.jpg!)
  for(let k=0;k<36;k++){
    const t=k/35,ix=31.78+t*6.52;
    const thick=.36+t*.32+Math.sin(t*13.0)*.08;
    const dropLip=t<.42?(.06+r()*.14):(.12+(t-.42)*.75+r()*.22);
    g.clump(ix,pY0+5.06-dropLip*.25,36.26+(r()-.5)*.28,"box",thick,{count:5,seed:740+k,tint:ivyTint(k)});
    g.clump(ix,pY0+4.92-dropLip,36.44+(r()-.5)*.10,"box",.26+t*.24+r()*.10,{count:4,seed:780+k,tint:ivyTint(k+1)});
    if(k%2===0) g.clump(ix,pY0+5.12,35.65-(r()*2.1),"box",.38+r()*.18,{count:4,seed:820+k,tint:ivyTint(k+2)});
  }
  // 2. Natural asymmetric delicate tendrils trailing gracefully below the front lip on the right half (no regular spacing!)
  const frontDrapes=[
    [34.10,.38],[34.48,.28],[35.68,.55],[36.05,.72],[36.35,.95],
    [36.70,1.15],[37.02,1.65],[37.24,2.10],[37.46,2.85],[37.65,3.40]
  ];
  for(let s=0;s<frontDrapes.length;s++){
    const [sx,drop]=frontDrapes[s];
    const segs=Math.max(4,Math.round(drop*3.8)),pts=[];
    for(let k=0;k<=segs;k++){
      const t=k/segs;
      pts.push(V(sx+Math.sin(t*5.4+s*2.3)*.18+(r()-.5)*.06,pY0+4.95-t*drop,36.46+Math.sin(t*3.1+s)*.04));
    }
    g.limb(pts,.016,.005,4,[.34,.22,.16]);
    for(let k=0;k<segs;k++){
      const p=pts[k].clone().lerp(pts[k+1],.5);
      const tap=1-.38*(k/segs);
      if(k%2===0||drop>1.0) g.clump(p.x,p.y,p.z+.03,"box",(.22+r()*.10)*tap,{count:3,seed:860+s*17+k,tint:ivyTint(s+k)});
    }
  }
  // 3. Continuous billowing tangled Boston ivy mantle engulfing the right corner & right face (organic random scatter + crisscrossing woody stems — ZERO parallel stripes!)
  for(let s=0;s<14;s++){
    const onFront=s<5;
    const sx=onFront?(37.42+r()*.82):38.26;
    const sz=onFront?36.42:(34.72+r()*1.72);
    const drop=2.4+r()*2.1;
    const pts=[];
    let cx=sx,cz=sz;
    for(let k=0;k<=8;k++){
      const t=k/8;
      pts.push(V(cx,pY0+5.05-t*drop,cz));
      cx+=onFront?(r()-.5)*.22:(r()-.5)*.04;
      cz+=onFront?(r()-.5)*.04:(r()-.5)*.28;
      cx=Math.max(37.38,Math.min(38.30,cx));
      cz=Math.max(34.68,Math.min(36.46,cz));
    }
    g.limb(pts,.020,.007,4,[.34,.22,.16]);
  }
  for(let m=0;m<92;m++){
    const u=r(),v=r();
    const wrap=u<.42; // Front corner vs +X side face
    const mx=wrap?(37.38+r()*.92):(38.28+r()*.08);
    const mz=wrap?(36.42+r()*.08):(34.68+r()*1.78);
    const maxDrop=wrap?(2.2+(mx-37.38)*2.6):(3.4+Math.sin((mz-34.68)*2.0)*.8);
    const my=pY0+5.04-v*maxDrop;
    const sz=(.30+r()*.22)*(1-.28*v);
    g.clump(mx,my,mz,"box",sz,{count:4,seed:940+m,tint:ivyTint(m)});
  }

  // G. DELICATE CLINGING IVY & NATURAL LOW FOOT PLANTINGS ON STAUNTON ST SUBSTATION WALL (12.jpg & 38.jpg — organic wispy tendrils, ZERO stiff cactus pillars or fake white planter boxes!)
  {
    // Subtle draping ivy crest right over the pilaster slot at z ~ 28.0..29.6 & slender trailing stems descending to foot (12.jpg!)
    for(let s=0;s<6;s++){
      const z0=27.9+s*.30+(r()-.5)*.14;
      const drop=1.4+r()*3.4;
      const segs=7,pts=[];
      for(let k=0;k<=segs;k++){
        const t=k/segs;
        pts.push(V(-39.27,Y_STAUNTON+4.85-t*drop,z0+Math.sin(t*4.2+s*1.7)*.18));
      }
      g.limb(pts,.016,.006,4,[.26,.28,.16]);
      for(let k=0;k<segs;k++){
        const p=pts[k].clone().lerp(pts[k+1],.5);
        g.clump(p.x-.03,p.y,p.z,"box",.16+r()*.08,{count:3,seed:710+s*11+k,tint:[.40,.54,.28]});
      }
    }
    // Delicate sparse climbing shoots at z = 23.8..24.4 & organic low potted shrubs tucked along the wall base (12.jpg & 38.jpg!)
    for(let k=0;k<8;k++){
      g.clump(-39.29,Y_STAUNTON+4.82+(r()-.5)*.18,28.1+k*.22,"box",.20+r()*.08,{count:3,seed:760+k,tint:[.44,.58,.30]});
    }
    for(const [pz,pl] of [[24.2,1.6],[29.0,1.8],[35.0,1.8]]){
      for(let k=0;k<4;k++){
        g.fern(-39.42,Y_STAUNTON+.06,pz+(k-1.5)*(pl/4),.52+r()*.16,{fronds:6,seed:820+k+(pz|0)});
        g.clump(-39.42,Y_STAUNTON+.24,pz+(k-1.5)*(pl/4),"box",.36+r()*.12,{count:4,seed:850+k+(pz|0),tint:[.44,.58,.32]});
      }
    }
  }
  // Stepped mosaic planter greenery (38.jpg, 12.jpg!)
  for(const [pz,pl,py] of [[17.6,2.2,Y_STAUNTON+1.38],[19.6,1.4,Y_STAUNTON+.98],[21.2,1.2,Y_STAUNTON+.65]]){
    for(let k=0;k<3;k++){
      g.fern(-39.55,py,pz+(k-1)*(pl/3),.58+r()*.14,{fronds:6,seed:800+k+(pz*10|0)});
    }
  }

  // H. Potted Lush Tropical Ferns & Palms flanking Courtyard G/F cafés & 1..12 Wall (43.jpg, 11.jpg, 15.jpg — NO cross-card sphere blobs!)
  const potSites=[
    [-.05,Y_COURT,6.2],[-.05,Y_COURT,9.0],[-.05,Y_COURT,13.6],[-.05,Y_COURT,16.8],
    [-17.4,Y_COURT,8.0],[-17.4,Y_COURT,15.5],
    [21.0,Y_GARDEN,-13.6],[21.0,Y_GARDEN,-11.8]
  ];
  for(let i=0;i<potSites.length;i++){
    const [px,py,pz]=potSites[i];
    tube(base,m.darkMetal,px,py+.26,pz,.26,.52,.20,10);
    g.fern(px,py+.50,pz,.88+r()*.20,{fronds:8,seed:900+i});
    g.clump(px,py+.52,pz,"box",.48,{count:5,seed:930+i,tint:[.68,.84,.48]});
  }

  g.plant("pmq_site");

  // =========================================================================
  // 3. 4/F PLATEAU ROOFTOP GARDEN — THICKENED PERIMETER FERNS, LADY PALMS & BAMBOO GROVES (37.jpg, 50.jpg — Finding [17]!)
  // =========================================================================
  const pg=P.garden({group:roof,seed:"pmq-plateau-garden"});
  const planters=[
    [-14.3,-8.2,4.8,6.2],[-3.1,-8.8,4.6,6.8],
    [-13.8,-22.2,5.0,9.2],[-3.6,-23.0,4.8,8.6]
  ];
  const cellStep=atlas?0.95:0.72; // Denser lush carpet filling all 4 planters & borders (37.jpg, 50.jpg!)
  for(const [px,pz,pw,pd] of planters){
    for(let x=px-pw/2+.35;x<=px+pw/2-.35;x+=cellStep){
      for(let z=pz-pd/2+.35;z<=pz+pd/2-.35;z+=cellStep){
        const jx=x+(r()-.5)*.38,jz=z+(r()-.5)*.38;
        if(r()<.68) pg.fern(jx,Y_QUBE_TOP+.66,jz,1.02+r()*.42,{fronds:7,seed:(jx*17+jz*31)|0});
        else pg.clump(jx,Y_QUBE_TOP+.66,jz,"big",.78+r()*.28,{count:6,seed:(jx*13+jz*29)|0,tint:[.76,.96,.48]});
      }
    }
  }
  // Thickened perimeter greenery along SE & NW balustrade borders (37.jpg, 18.jpg, 50.jpg!)
  for(const [fx,fz,sc] of [
    [-16.4,-5.0,.82],[-15.2,-4.9,.92],[-13.8,-5.1,.85],[-12.4,-4.9,.76],
    [-5.0,-5.1,.78],[-3.6,-4.9,.90],[-2.2,-5.0,.86],[-1.1,-4.9,.78],
    [-16.2,-30.5,.92],[-13.4,-30.5,.88],[-4.4,-30.5,.90],[-1.8,-30.5,.85]
  ]){
    pg.fern(fx,Y_QUBE_TOP+.12,fz,sc,{fronds:7,seed:980+(fx*10|0)+(fz|0)});
  }

  function ladyPalm(cx,cz,nCanes){
    for(let c=0;c<nCanes;c++){
      const a=c*2.4+r(),rad=.24+.58*Math.sqrt(c/nCanes),h=1.80+r()*1.65;
      const bx=cx+Math.cos(a)*rad,bz=cz+Math.sin(a)*rad;
      const top=V(bx+Math.cos(a)*.25,Y_QUBE_TOP+.66+h,bz+Math.sin(a)*.25);
      pg.limb([V(bx,Y_QUBE_TOP+.64,bz),V(bx+Math.cos(a)*.10,Y_QUBE_TOP+.66+h*.55,bz+Math.sin(a)*.10),top],.028,.016,5,[.40,.46,.24]);
      for(let j=0;j<7;j++){
        const fa=j*(2*pi/7)+r()*.4,up=.32+r()*.56;
        const dir=V(Math.cos(fa),up,Math.sin(fa)).normalize();
        const right=V(-Math.sin(fa),0,Math.cos(fa));
        pg.card(top.clone().addScaledVector(dir,.32),right,dir,.82+r()*.24,.82+r()*.24,"lance",dir,[.88,1.12,.44],r);
      }
    }
  }
  for(const [lx,lz,nc] of [
    [-15.4,-6.4,8],[-13.2,-9.4,7],[-15.2,-10.8,6],
    [-4.2,-6.8,8],[-2.2,-9.8,7],[-4.6,-11.4,6],
    [-12.6,-19.8,7],[-4.6,-20.2,7]
  ]) ladyPalm(lx,lz,nc);

  function bambooGrove(cx,cz,nCulms,hMin,hMax){
    for(let i=0;i<nCulms;i++){
      const a=i*2.4+r(),rad=.22*Math.sqrt(i+1)*1.45;
      const bx=cx+Math.cos(a)*rad,bz=cz+Math.sin(a)*rad;
      const h=hMin+r()*(hMax-hMin),bend=.55+r()*.95,dirA=a+r();
      const at=t=>V(bx+Math.cos(dirA)*bend*t*t,Y_QUBE_TOP+.64+h*(t-.08*t*t*t),bz+Math.sin(dirA)*bend*t*t);
      pg.limb([0,.35,.7,1].map(at),.028,.009,5,[.44,.52,.24]);
      for(let j=0;j<9;j++){
        const t=.40+.60*j/9,pt=at(t),d=r()*2*pi;
        pt.add(V(Math.cos(d)*.28,(r()-.5)*.22,Math.sin(d)*.28));
        pg.card(pt,V(Math.cos(d),.35,Math.sin(d)).normalize(),V(Math.cos(d)*.45,-.45,Math.sin(d)*.45).normalize(),.88,.88,"lance",V(Math.cos(d)*.4,.85,Math.sin(d)*.4).normalize(),[.84,1.04,.52],r);
      }
    }
  }
  bambooGrove(-14.6,-23.0,12,4.2,6.4);
  bambooGrove(-12.8,-25.6,10,4.0,6.0);
  bambooGrove(-4.2, -23.4,12,4.4,6.6);
  bambooGrove(-2.6, -26.2,10,4.0,6.0);
  bambooGrove(-14.2,-10.2,8, 3.6,5.4);
  bambooGrove(-3.4, -11.0,8, 3.6,5.4);

  pg.plant("pmq_plateau");
};
