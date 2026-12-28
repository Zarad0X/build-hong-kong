// 伯大尼修院 · Béthanie (139 Pok Fu Lam Road, 1875; Declared Monument 2013; HKAPA Landmark Heritage Campus)
// Local metres with heading=-13.17° (OSM way/342540425 + Old Dairy Farm Cowsheds way/342540429 + Pok Fu Lam Rd way/944309272):
//   +Z faces 166.8° SSE (Main 7-bay South Neo-Gothic facade, Porte-Cochère, radial forecourt & Wellcome Theatre cowsheds)
//   -Z faces 346.8° NNW (George C. Tso Memorial Chapel hollow interior + flying buttresses, stepped historic North Wing & North Gate)
//   +X faces  76.8° ENE (Full 8-bay East veranda colonnade, double-flight stair, steel-framed glass lift & Pok Fu Lam Rd slope)
//   -X faces 256.8° WSW (Full 8-bay West veranda colonnade, narrow brick walkway w/ tall rubble wall & South China Sea view)
window.buildBethanie=detail=>{
  const kit=window.makeLandmarkParts("bethanie",detail);
  const {T,hk,root,far,pi,mat,metal,box,tube,beam,face,slab,edge,body,base,roof,ground,done}=kit;
  const P=window.HK_PROPS;

  // Palette calibrated to 2006–2026 photos & Round 1 review:
  //   - Warm creamy off-white roughcast main hall & chapel (04, 32, 40, 46)
  //   - Pure white roughcast octagonal cowsheds (44)
  //   - Deep charcoal-black louver glass roof canopy (28, 29, 37)
  //   - 4 distinct authentic granite/stone materials (buff coursed ashlar, cool grey plinth, natural west rubble, dressed granite)
  const stucco=mat(0xe6dcc6,.90,.02);
  const stuccoShade=mat(0xd6cab1,.92,.02);
  const trim=mat(0xeee6d4,.85,.02);
  const cowshedStucco=mat(0xf2f0ea,.90,.02);
  const chapelRoof=mat(0xebe6db,.84,.02);
  const swRoofMat=mat(0x90938e,.88,.02);
  const buffAshlar=mat(0xc9b58e,.92,.02);
  const granitePlinth=mat(0x6e706f,.93,.02);
  const westRubble=mat(0x887f74,.94,.02);
  const graniteAshlar=mat(0xa8a092,.88,.02);
  const verandaTile=mat(0xcac4b5,.82,.02);
  const darkCharcoal=mat(0x1f2327,.68,.14);
  const studioFrame=metal(0x282d32,.36);
  const liftSteel=metal(0x2d4e54,.38);
  const teakWood=mat(0x5a3018,.58,.06);
  const altarWood=mat(0x4c2c1a,.58,.08);
  const barnRed=mat(0x6c2c22,.74,.04);
  const terracottaCap=mat(0x7d3f2e,.88,.02);
  const slateRoof=mat(0x2f3439,.86,.04);
  const pavePlaza=mat(0xaca498,.88,.02);
  const paveBrick=mat(0x7c7065,.92,.01);
  const checkerPlaza=mat(0xd4c6ae,.90,.02);
  const roadAsphalt=mat(0x7a7872,.93,.02);
  const lawnMat=mat(0x283e1f,.96,.01);
  const bankMat=mat(0x263b1d,.96,.01,{transparent:true,depthWrite:true,side:T.DoubleSide});
  const bronzeDark=metal(0x1e2226,.38);
  const innerDark=mat(0x1b2024,.94,.02);
  // Custom non-skyscraper glass materials (close tier upgrades with woodland+sky reflections & charcoal louvers!)
  const studioGlass=mat(0x1d2024,.28,.16);
  const winGlass=mat(0x202928,.18,.12);
  const liftGlass=mat(0x527a80,.18,.12,{transparent:true,opacity:0.62});
  const railGlass=mat(0xcfdce0,.14,.10,{transparent:true,opacity:0.32,depthWrite:false});
  const warmGlow=mat(0xfbe8b8,.28,0,{emissive:0xffd27a,emissiveIntensity:0.42});
  const nightWash=mat(0xd8ccb4,.90,.02,{emissive:0xffb852,emissiveIntensity:0.0});
  const nightStudioCeil=mat(0x1f2328,.76,.08,{emissive:0xffbf66,emissiveIntensity:0.0});
  const nightLights=[];

  // Distant-tier muted translucent silver-grey leaded stained glass (close tier swaps to dual-side ext/int!)
  const farSgTex=far?hk.canvas(128,256,(c,w,h)=>{
    c.fillStyle="#9da8ae";c.fillRect(0,0,w,h);
    c.fillStyle="#e4dcc8";c.fillRect(0,0,w,h*0.34);
    c.fillStyle="#6c7b88";c.beginPath();c.arc(w/2,h*0.14,w*0.16,0,pi*2);c.fill();
    c.fillStyle="#787478";c.beginPath();c.arc(w*0.26,h*0.27,w*0.12,0,pi*2);c.arc(w*0.74,h*0.27,w*0.12,0,pi*2);c.fill();
    c.strokeStyle="#e4dcc8";c.lineWidth=4;c.strokeRect(6,h*0.36,w-12,h*0.60);
  }):null;
  if(farSgTex)farSgTex.colorSpace=T.SRGBColorSpace;
  const stainedGlass=mat(0xffffff,.26,.08,{
    ...(farSgTex?{map:farSgTex,emissive:0xffffff,emissiveMap:farSgTex,emissiveIntensity:0.05}:{}),
    side:T.DoubleSide
  });

  if(far){
    hk.shader(bankMat,"bt-map-bank",`
      float hFade=smoothstep(.04,1.05,hkPos.y);
      outgoingLight=mix(vec3(.014,.032,.041),outgoingLight,smoothstep(.04,1.25,hkPos.y));
      diffuseColor.a*=hFade;
    `);
  }

  // Vertical elevation datum (metres above lower Wellcome Theatre terrace Y = 0.00):
  const Y={
    lower:0.12,
    midTerrace:2.35,
    chapelCourt:2.75,
    plaza:4.50,
    gfFloor:6.00,
    gfBalTop:7.02,
    gfSpring:8.85,
    f1Floor:10.70,
    f1BalTop:11.72,
    f1Spring:12.75,    // lowered springing + taller pointed rise = crisp soaring Neo-Gothic 1/F arches (40, 46!)
    f1Apex:15.70,
    cornice:16.45,
    parapet:17.35,
    pinnacle:18.95,
    studioEaves:18.15,
    ridge:23.50
  };

  // Exact OSM way/342540425 Main Sanatorium bounds: X in [-13.90, +11.75], Z in [+5.05, +34.34]
  const X0=-13.90,X1=11.75,Z0=5.05,Z1=34.34;
  const MX=(X0+X1)/2,MZ=(Z0+Z1)/2; // (-1.075, +19.695)
  const VER=2.85;
  const coreX0=X0+VER,coreX1=X1-VER;
  const coreZ0=Z0,coreZ1=Z1-VER;

  // South 7-bay (1 + 5 + 1) pier X coordinates
  const sXs=[X0,coreX0];
  for(let i=1;i<=4;i++)sXs.push(coreX0+(coreX1-coreX0)*i/5);
  sXs.push(coreX1,X1);

  // East & West 8-bay (1 narrow south + 6 wide middle + 1 narrow north) pier Z coordinates
  const sideZs=[Z1,Z1-VER];
  for(let j=1;j<=5;j++)sideZs.push((Z1-VER)-((Z1-VER)-(Z0+VER))*j/6);
  sideZs.push(Z0+VER,Z0);

  // Chapel parameters (centered on MX = -1.075, projecting North -Z)
  const CHAPEL_X=MX;
  const CHAPEL_Z1=Z0;       // +5.05 m
  const CHAPEL_Z0=-9.05;    // 3 nave bays × 4.70 m = 14.10 m straight nave
  const APSE_R=4.55;        // semi-circular North apse reaching Z = -13.60 m

  // Old Dairy Farm Octagonal Cowsheds (The Wellcome Theatre, OSM way/342540429)
  const COW_W={x:7.35,z:75.25,r:8.45};
  const COW_E={x:27.45,z:81.20,r:8.35};

  // Exact OSM Pok Fu Lam Road west kerb polyline (way/944309272)
  const PFL_KERB=[
    [50.5,92.0],[46.5,68.0],[41.5,42.0],[36.8,18.0],[33.2,-2.0],
    [27.5,-18.5],[21.5,-34.0],[14.5,-43.5],[7.5,-51.8],[0.5,-58.8],[-7.5,-67.5]
  ];

  function pflInnerX(z){
    for(let i=0;i<PFL_KERB.length-1;i++){
      const a=PFL_KERB[i],b=PFL_KERB[i+1];
      if(z<=a[1]&&z>=b[1]){
        const t=(a[1]-z)/(a[1]-b[1]||1);
        return a[0]+(b[0]-a[0])*t-2.4;
      }
    }
    return z>92?48.1:-9.9;
  }

  // Ground height query matching exact sculpted hillside banks (prevents floating trees/shrubs!)
  function slopeY(x,z){
    if(z>53.2&&z<63.5&&x>-2.0&&x<24.5)return Y.midTerrace+0.08;
    if(x>=-18.8&&x<=19.5&&z>=-34.5&&z<=52.8)return Y.plaza;
    if(x>16.0&&z>-44.0&&z<88.0){
      const xTop=z<49.5?(z<-28?17.4:20.2):z<63.8?24.8:39.2;
      const yTop=z<49.5?3.65:z<63.8?2.10:0.42;
      const xBot=pflInnerX(z);
      const t=Math.max(0,Math.min(1,(x-xTop)/Math.max(2.0,xBot-xTop)));
      const s=t*t*(3-2*t);
      return yTop*(1-s)+0.14*s;
    }
    if(x<-13.0&&z>-42.5&&z<88.0){
      const xTop=z<36.5?-18.8:z<52.8?-18.8+3.3*(z-36.5)/16.3:z<68.8?-15.5+2.1*(z-52.8)/16.0:-13.4;
      const yTop=z<36.5?2.82:z<52.8?2.75-0.15*(z-36.5)/16.3:z<68.8?2.60-0.90*(z-52.8)/16.0:1.25;
      const t=Math.max(0,Math.min(1,(xTop-x)/12.0));
      const f=1-t;
      return yTop*(f*f*(3-2*f));
    }
    if(z<=-34.5&&z>-42.5&&x>-16.0&&x<15.0)return 3.20;
    if(z<=-42.5&&z>-58.0){
      const t=Math.max(0,Math.min(1,(-42.5-z)/13.5));
      const f=1-t;
      return 1.60*(f*f*(3-2*f))+0.14*(1-f*f*(3-2*f));
    }
    return 0.12;
  }

  // Load close-detail Blender, weathered materials, planting & Pok Fu Lam Rd module ONLY in mapExterior & viewer
  const fine=far?null:window.bethanieDetails(kit,{
    stucco,stuccoShade,trim,cowshedStucco,chapelRoof,swRoofMat,
    buffAshlar,granitePlinth,westRubble,graniteAshlar,verandaTile,
    darkCharcoal,studioFrame,liftSteel,teakWood,altarWood,barnRed,terracottaCap,slateRoof,
    pavePlaza,paveBrick,checkerPlaza,roadAsphalt,lawnMat,bankMat,
    studioGlass,winGlass,liftGlass,stainedGlass,innerDark,bronzeDark,warmGlow,nightWash,nightLights,
    Y,MX,X0,X1,Z0,Z1,sXs,eZs:sideZs,wZs:sideZs,
    CHAPEL_X,CHAPEL_Z0,CHAPEL_Z1,APSE_R,COW_W,COW_E,PFL_KERB,slopeY
  });

  // --- Shared Geometry Helpers ---
  function archCurve(uMid,ySpring,halfW,rise,pointed,segs){
    const pts=[];
    if(pointed){
      // Authentic Neo-Gothic two-centered circular pointed arch (graceful convex shoulders meeting at crisp apex! 39, 40, 46)
      const R=(halfW*halfW+rise*rise)/(2*halfW);
      const cx=R-halfW;
      const aMax=Math.atan2(rise,cx);
      for(let i=0;i<=segs;i++){
        const a=aMax*i/segs;
        pts.push([uMid+cx-R*Math.cos(a),ySpring+R*Math.sin(a)]);
      }
      for(let i=1;i<=segs;i++){
        const a=aMax*(1-i/segs);
        pts.push([uMid-cx+R*Math.cos(a),ySpring+R*Math.sin(a)]);
      }
    }else{
      for(let i=0;i<=segs*2;i++){
        const t=i/(segs*2);
        pts.push([uMid-halfW*Math.cos(t*pi),ySpring+rise*Math.sin(t*pi)]);
      }
    }
    return pts;
  }

  // UV-mapped pointed-arch glass pane geometry (UV u in [0..1], v in [0..1] exact match to stained-glass canvas!)
  function makeArchGlassGeo(halfW,ySpring,rise,hTotal,segs=8,flipBack=false){
    const sh=new T.Shape();
    sh.moveTo(-halfW,0);sh.lineTo(halfW,0);sh.lineTo(halfW,ySpring);
    const arc=archCurve(0,ySpring,halfW,rise,true,segs);
    for(let i=arc.length-1;i>=0;i--)sh.lineTo(arc[i][0],arc[i][1]);
    sh.closePath();
    const g=new T.ShapeGeometry(sh);
    const pos=g.attributes.position,uv=g.attributes.uv;
    for(let i=0;i<pos.count;i++){
      const u=(pos.getX(i)+halfW)/(2*halfW);
      uv.setXY(i,flipBack?1-u:u,pos.getY(i)/hTotal);
    }
    uv.needsUpdate=true;
    return g;
  }
  const naveGlassGeo=makeArchGlassGeo(1.18,2.28,1.62,3.90,far?4:9);
  const apseGlassGeo=makeArchGlassGeo(0.71,4.45,0.88,5.33,far?4:8);
  const clerGlassGeo=makeArchGlassGeo(0.62,0.52,0.72,1.24,far?4:7);
  const towerGlassGeo=makeArchGlassGeo(0.52,1.50,0.68,2.18,far?4:7);
  const smallPairGeo=makeArchGlassGeo(0.24,0.68,0.28,0.96,far?3:6);

  function buildArchBay(parent,e,u0,u1,yBot,ySpring,yTop,archRise,pointed,depth=0.48,pierW=0.52){
    const uMid=(u0+u1)/2,bayW=u1-u0;
    const clearHW=Math.max(0.32,(bayW-pierW)/2);
    const segs=far?4:8;
    const pts=archCurve(uMid,ySpring,clearHW,archRise,pointed,segs);

    for(const s of [-1,1]){
      const pu=s<0?u0+pierW/4:u1-pierW/4;
      e.panel(parent,stucco,pu,(yBot+ySpring)/2,0,pierW/2,ySpring-yBot,depth);
      e.panel(parent,trim,pu,ySpring-0.06,0,pierW/2+0.08,0.14,depth+0.08);
      e.panel(parent,trim,pu,yBot+0.12,0,pierW/2+0.08,0.24,depth+0.08);
    }
    const dOut=depth/2,dIn=-depth/2;
    for(let i=0;i<pts.length-1;i++){
      const [ua,ya]=pts[i],[ub,yb]=pts[i+1];
      face(parent,stucco,e.pt(ua,ya,dOut),e.pt(ub,yb,dOut),e.pt(ub,yTop,dOut),e.pt(ua,yTop,dOut));
      face(parent,stucco,e.pt(ub,yb,dIn),e.pt(ua,ya,dIn),e.pt(ua,yTop,dIn),e.pt(ub,yTop,dIn));
      face(parent,stuccoShade,e.pt(ua,ya,dOut),e.pt(ua,ya,dIn),e.pt(ub,yb,dIn),e.pt(ub,yb,dOut));
    }
    const [uL,yL]=pts[0],[uR,yR]=pts[pts.length-1];
    for(const [ua,ub,yA] of [[u0,uL,yL],[uR,u1,yR]]){
      if(Math.abs(ub-ua)<0.01)continue;
      face(parent,stucco,e.pt(ua,yA,dOut),e.pt(ub,yA,dOut),e.pt(ub,yTop,dOut),e.pt(ua,yTop,dOut));
      face(parent,stucco,e.pt(ub,yA,dIn),e.pt(ua,yA,dIn),e.pt(ua,yTop,dIn),e.pt(ub,yTop,dIn));
    }
    e.panel(parent,trim,uMid,yTop-0.06,0,bayW+0.02,0.12,depth+0.12);
  }

  // Shallow curved transverse ceiling arch spanning across veranda width (23, 25, 26, 45 — replaces flat dark boxes!)
  function buildTransverseArch(parent,pA,pB,ySpring,yTop,rise,depth=0.34){
    const e=edge(pA,pB),hw=e.w/2-0.06,segs=far?3:6;
    const pts=archCurve(0,ySpring,hw,rise,false,segs);
    const dO=depth/2,dI=-depth/2;
    for(let i=0;i<pts.length-1;i++){
      const [ua,ya]=pts[i],[ub,yb]=pts[i+1];
      face(parent,stucco,e.pt(ua,ya,dO),e.pt(ub,yb,dO),e.pt(ub,yTop,dO),e.pt(ua,yTop,dO));
      face(parent,stucco,e.pt(ub,yb,dI),e.pt(ua,ya,dI),e.pt(ua,yTop,dI),e.pt(ub,yTop,dI));
      face(parent,stucco,e.pt(ua,ya,dO),e.pt(ua,ya,dI),e.pt(ub,yb,dI),e.pt(ub,yb,dO));
    }
  }

  function placeBalustrade(parent,e,uMid,yBase,span,tOff=0,scaleY=1,rz=0){
    const p=e.pt(uMid,yBase,tOff);
    if(fine){
      fine.addBalustrade(p[0],p[1],p[2],e.r,span,scaleY,0,rz);
    }else{
      const h=1.02*scaleY;
      e.panel(parent,trim,uMid,yBase+0.12,tOff,span,0.20,0.22);
      e.panel(parent,stuccoShade,uMid,yBase+h*0.52,tOff,span-0.06,h*0.56,0.16);
      e.panel(parent,trim,uMid,yBase+h-0.06,tOff,span+0.04,0.12,0.26);
    }
  }

  function placeFrieze(parent,e,uMid,yBase,span,tOff=0){
    const p=e.pt(uMid,yBase,tOff);
    if(fine){
      fine.addFrieze(p[0],p[1],p[2],e.r,span);
    }else{
      e.panel(parent,trim,uMid,yBase+0.10,tOff,span+0.06,0.18,0.34);
      e.panel(parent,stuccoShade,uMid,yBase+0.46,tOff,span,0.56,0.22);
      e.panel(parent,trim,uMid,yBase+0.82,tOff,span+0.06,0.14,0.32);
    }
  }

  // Slender sharp Gothic parapet corner & intermediate pinnacles (matches 40.jpg & 46.jpg — NOT chunky blocks!)
  function mainCornerPinnacle(x,z,yBase,tall=1.65,w=0.44){
    box(roof,trim,x,yBase+0.08,z,w+0.14,0.16,w+0.14);
    box(roof,trim,x,yBase+tall*0.36,z,w,tall*0.64,w);
    box(roof,trim,x,yBase+tall*0.68,z,w+0.08,0.09,w+0.08);
    const y0=yBase+tall*0.72,y1=yBase+tall,hw=w*0.46;
    const tip=[x,y1,z];
    const c=[[x-hw,y0,z-hw],[x+hw,y0,z-hw],[x+hw,y0,z+hw],[x-hw,y0,z+hw]];
    for(let i=0;i<4;i++)face(roof,trim,c[i],c[(i+1)%4],tip);
  }

  function verandaDoor(e,u,yBot,w,h,wallT=0,openAmt=0){
    if(fine){
      fine.addLouverDoor(body,e,u,yBot,w,h,wallT,openAmt);
    }else{
      e.panel(body,trim,u,yBot+h/2,wallT+0.03,w,h,0.05);
      e.panel(body,stuccoShade,u,yBot+h/2,wallT+0.055,w-0.18,h-0.18,0.03);
    }
  }

  // Recessed multi-pane white timber arched window helper (used across stepped North Wing — ZERO frameless blue boxes!)
  function buildTimberWindow(parent,x,y,z,w,h,ry,arched=false,cols=4,rows=2){
    const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;
    // Recessed white frame box + window sill
    box(g,trim,0,-h/2-0.06,0.04,w+0.22,0.12,0.22);
    for(const s of [-1,1])box(g,trim,s*(w/2+0.05),0,0.02,0.10,h+0.06,0.16);
    box(g,trim,0,h/2+0.05,0.02,w+0.20,0.10,0.16);
    // Recessed natural-reflection glass pane
    box(g,winGlass,0,0,-0.02,w-0.02,h-0.02,0.04);
    if(!far){
      // Crisp white timber vertical & horizontal muntin bars (01, 16, 31!)
      for(let i=1;i<cols;i++){
        const mx=-w/2+w*i/cols;
        box(g,trim,mx,0,0.015,0.042,h-0.04,0.05);
      }
      for(let j=1;j<rows;j++){
        const my=-h/2+h*j/rows;
        box(g,trim,0,my,0.015,w-0.04,0.042,0.05);
      }
      if(arched){
        // Shallow segmental arched fanlight top sash (matches 16.jpg & 31.jpg!)
        const segs=6,rH=0.34,hw=w/2;
        const pts=archCurve(0,h/2-0.02,hw,rH,false,segs);
        for(let i=0;i<pts.length-1;i++){
          face(g,winGlass,[0,h/2-0.02,-0.01],[pts[i][0],pts[i][1],-0.01],[pts[i+1][0],pts[i+1][1],-0.01]);
          beam(g,trim,[pts[i][0],pts[i][1],0.025],[pts[i+1][0],pts[i+1][1],0.025],0.08,0.08);
        }
        for(const ax of [-hw*0.42,0,hw*0.42])box(g,trim,ax,h/2+rH*0.42,0.02,0.036,rH*0.86,0.04);
      }
    }
    parent.add(g);
  }

  // =========================================================================
  // 1. MAIN NEO-GOTHIC SANATORIUM BUILDING (1875)
  // =========================================================================
  const plH=Y.gfFloor-Y.plaza;
  box(body,granitePlinth,MX,Y.plaza+plH/2,MZ,X1-X0-0.12,plH,Z1-Z0-0.12);
  box(body,graniteAshlar,MX,Y.gfFloor-0.08,MZ,X1-X0+0.18,0.16,Z1-Z0+0.18);
  // Cool grey granite ashlar piers framing dark-grey rubble plinth panels along all bays (40, 46!)
  for(const cx of [X0+0.15,X1-0.15])for(const cz of [Z0+0.15,Z1-0.15]){
    box(body,graniteAshlar,cx,Y.plaza+plH/2,cz,0.96,plH,0.96);
  }
  if(!far){
    for(const sx of sXs.slice(1,-1))box(body,graniteAshlar,sx,Y.plaza+plH/2,Z1-0.04,0.68,plH,0.34);
    for(const sz of sideZs.slice(1,-1)){
      box(body,graniteAshlar,X1-0.04,Y.plaza+plH/2,sz,0.34,plH,0.68);
      box(body,graniteAshlar,X0+0.04,Y.plaza+plH/2,sz,0.34,plH,0.68);
    }
  }

  // Veranda floor slabs (45° star tiles extend cleanly under balustrades to colonnade centerline, avoiding any exposed edge strip or coplanar flicker)
  box(body,verandaTile,MX,Y.gfFloor+0.04,MZ,X1-X0-0.50,0.06,Z1-Z0-0.50);
  box(body,stucco,MX,Y.f1Floor-0.16,MZ,X1-X0-0.10,0.24,Z1-Z0-0.10);
  box(body,verandaTile,MX,Y.f1Floor-0.015,MZ,X1-X0-0.50,0.05,Z1-Z0-0.50);
  box(body,stucco,MX,Y.cornice-0.16,MZ,X1-X0-0.10,0.32,Z1-Z0-0.10);
  box(body,trim,MX,Y.f1Floor-0.16,MZ,X1-X0+0.34,0.18,Z1-Z0+0.34);
  box(body,trim,MX,Y.cornice-0.02,MZ,X1-X0+0.44,0.26,Z1-Z0+0.44);

  // Shaded Inner Masonry Sanatorium Core Walls + Grey Granite Skirting (24, 25, 45!)
  const coreW=coreX1-coreX0,coreD=coreZ1-coreZ0,coreMZ=(coreZ0+coreZ1)/2;
  const coreH=Y.cornice-Y.gfFloor;
  box(body,nightWash,MX,Y.gfFloor+coreH/2,coreMZ,coreW,coreH,coreD);
  if(!far){
    box(body,graniteAshlar,MX,Y.gfFloor+0.20,coreMZ,coreW+0.06,0.26,coreD+0.06);
    box(body,graniteAshlar,MX,Y.f1Floor+0.14,coreMZ,coreW+0.06,0.24,coreD+0.06);
  }

  // Inner core doors & windows behind South, East & West verandas (with several shutter leaves partly open, 25.jpg!)
  const coreS=edge([coreX0,coreZ1],[coreX1,coreZ1]);
  for(let i=0;i<5;i++){
    const u=((sXs[i+1]+sXs[i+2])/2)-MX;
    if(i!==2)verandaDoor(coreS,u,Y.gfFloor+0.08,1.72,3.10,0.02,i===1?0.55:0);
    verandaDoor(coreS,u,Y.f1Floor+0.08,1.72,3.15,0.02,i===3?0.45:0);
  }
  const coreE=edge([coreX1,coreZ1],[coreX1,coreZ0]);
  const coreW_e=edge([coreX0,coreZ0],[coreX0,coreZ1]);
  for(let j=0;j<6;j++){
    const zMid=(sideZs[j+1]+sideZs[j+2])/2;
    // East G/F inner wall above the East double-flight stair landing has a paired small pointed-arch window (35.jpg, Finding #9!)
    if(j===4){
      for(const du of [-0.34,0.34]){
        const wp=coreE.pt(coreMZ-zMid+du,Y.gfFloor+1.55,0.04);
        const wm=new T.Mesh(smallPairGeo,innerDark);
        wm.position.set(wp[0],wp[1],wp[2]);wm.rotation.y=pi/2;body.add(wm);
        coreE.panel(body,trim,coreMZ-zMid+du,Y.gfFloor+1.52,0.06,0.56,0.08,0.10);
      }
      coreE.panel(body,trim,coreMZ-zMid,Y.gfFloor+2.05,0.06,0.10,1.02,0.09);
    }else{
      verandaDoor(coreE,coreMZ-zMid,Y.gfFloor+0.08,1.68,3.05,0.02,j===1||j===3?0.75:0);
    }
    verandaDoor(coreE,coreMZ-zMid,Y.f1Floor+0.08,1.68,3.10,0.02,j===2?0.5:0);
    verandaDoor(coreW_e,zMid-coreMZ,Y.gfFloor+0.08,1.68,3.05,0.02,j===2?0.65:0);
    verandaDoor(coreW_e,zMid-coreMZ,Y.f1Floor+0.08,1.68,3.10,0.02,j===1?0.45:0);
  }

  // South Front 7-Bay Colonnaded Veranda (+Z face, Z = Z1 = +34.34) — sharper soaring Gothic 1/F arches!
  const southE=edge([X0,Z1-0.24],[X1,Z1-0.24]);
  for(let i=0;i<7;i++){
    const u0=sXs[i]-MX,u1=sXs[i+1]-MX,uMid=(u0+u1)/2,span=u1-u0;
    const isCorner=(i===0||i===6);
    const isCenter=(i===3);
    buildArchBay(body,southE,u0,u1,Y.gfFloor,isCorner?Y.gfSpring-0.25:Y.gfSpring,Y.f1Floor-0.14,isCorner?1.45:0.92,isCorner,0.48,0.62);
    if(!isCenter)placeBalustrade(body,southE,uMid,Y.gfFloor+0.02,span-0.58,0.0);
    buildArchBay(body,southE,u0,u1,Y.f1Floor,Y.f1Spring,Y.cornice-0.14,isCorner?2.45:2.92,true,0.48,0.62);
    if(!isCenter){
      placeBalustrade(body,southE,uMid,Y.f1Floor+0.02,span-0.58,0.0);
      if(!far)southE.panel(body,railGlass,uMid,Y.f1BalTop+0.20,-0.08,span-0.66,0.34,0.025);
    }
    placeFrieze(roof,southE,uMid,Y.cornice,span-0.10,0.0);
    if(fine&&!isCenter){
      const sp=southE.pt(uMid,Y.gfFloor+2.85,-1.40);
      fine.addWallSconce(sp[0],sp[1],sp[2]);
    }
  }

  // East & West FULL 8-Bay Colonnaded Verandas (+X & -X faces) — ALL 8 bays open including North narrow bay j=7! (40.jpg!)
  const eastE=edge([X1-0.24,Z1],[X1-0.24,Z0]);
  const westE=edge([X0+0.24,Z0],[X0+0.24,Z1]);
  for(let j=0;j<8;j++){
    const zA=sideZs[j],zB=sideZs[j+1],span=zA-zB;
    const uE0=MZ-zA,uE1=MZ-zB,uEm=(uE0+uE1)/2;
    const uW0=zB-MZ,uW1=zA-MZ,uWm=(uW0+uW1)/2;
    const isCorner=(j===0||j===7);
    const isEastStairBay=(j===4||j===5);

    buildArchBay(body,eastE,uE0,uE1,Y.gfFloor,isCorner?Y.gfSpring-0.25:Y.gfSpring,Y.f1Floor-0.14,isCorner?1.45:0.92,isCorner,0.48,0.62);
    if(!isEastStairBay)placeBalustrade(body,eastE,uEm,Y.gfFloor+0.02,span-0.58,0.0);
    buildArchBay(body,eastE,uE0,uE1,Y.f1Floor,Y.f1Spring,Y.cornice-0.14,isCorner?2.45:2.92,true,0.48,0.62);
    placeBalustrade(body,eastE,uEm,Y.f1Floor+0.02,span-0.58,0.0);
    if(!far)eastE.panel(body,railGlass,uEm,Y.f1BalTop+0.20,-0.08,span-0.66,0.34,0.025);
    placeFrieze(roof,eastE,uEm,Y.cornice,span-0.10,0.0);

    buildArchBay(body,westE,uW0,uW1,Y.gfFloor,isCorner?Y.gfSpring-0.25:Y.gfSpring,Y.f1Floor-0.14,isCorner?1.45:0.92,isCorner,0.48,0.62);
    placeBalustrade(body,westE,uWm,Y.gfFloor+0.02,span-0.58,0.0);
    buildArchBay(body,westE,uW0,uW1,Y.f1Floor,Y.f1Spring,Y.cornice-0.14,isCorner?2.45:2.92,true,0.48,0.62);
    placeBalustrade(body,westE,uWm,Y.f1Floor+0.02,span-0.58,0.0);
    if(!far)westE.panel(body,railGlass,uWm,Y.f1BalTop+0.20,-0.08,span-0.66,0.34,0.025);
    placeFrieze(roof,westE,uWm,Y.cornice,span-0.10,0.0);
  }

  // Open North End Arches of East & West Verandas (Z = Z0 = +5.05: open pointed arch on 1/F [26, 38, 45!] & glazed double door on G/F [25!])
  for(const [xA,xB,isWest] of [[X0,coreX0,true],[coreX1,X1,false]]){
    const nEnd=edge([xB,Z0+0.24],[xA,Z0+0.24]);
    // 1/F open pointed arch with pierced trefoil balustrade (exact 26.jpg, 38.jpg, 45.jpg!)
    buildArchBay(body,nEnd,-VER/2,VER/2,Y.f1Floor,Y.f1Spring,Y.cornice-0.14,2.45,true,0.48,0.58);
    placeBalustrade(body,nEnd,0,Y.f1Floor+0.02,VER-0.58,0.0);
    placeFrieze(roof,nEnd,0,Y.cornice,VER-0.10,0.0);
    // G/F: West end open pointed archway to Chapel ramp (38.jpg); East end glazed double door w/ fanlight (25.jpg!)
    buildArchBay(body,nEnd,-VER/2,VER/2,Y.gfFloor,Y.gfSpring-0.25,Y.f1Floor-0.14,1.45,true,0.48,0.58);
    if(!isWest){
      const dCx=(xA+xB)/2;
      box(body,trim,dCx,Y.gfFloor+1.55,Z0+0.24,1.95,3.10,0.10);
      box(body,winGlass,dCx,Y.gfFloor+2.45,Z0+0.24,1.56,0.72,0.14);
      box(body,stucco,dCx,Y.gfFloor+1.05,Z0+0.24,1.62,2.05,0.14);
      if(!far){
        box(body,trim,dCx,Y.gfFloor+1.55,Z0+0.28,0.07,3.05,0.08);
        for(const sx of [-0.42,0.42])box(body,trim,dCx+sx,Y.gfFloor+2.45,Z0+0.28,0.05,0.72,0.08);
      }
    }
  }

  // Shallow Curved Transverse Ceiling Arches dividing veranda bays (replaces flat dark boxes! 23, 25, 26, 45!)
  for(const zt of sideZs.slice(1,8)){
    buildTransverseArch(body,[X0+0.24,zt],[coreX0,zt],Y.f1Floor-0.96,Y.f1Floor-0.14,0.42,0.34);
    buildTransverseArch(body,[X0+0.24,zt],[coreX0,zt],Y.cornice-1.02,Y.cornice-0.14,0.46,0.34);
    buildTransverseArch(body,[coreX1,zt],[X1-0.24,zt],Y.f1Floor-0.96,Y.f1Floor-0.14,0.42,0.34);
    buildTransverseArch(body,[coreX1,zt],[X1-0.24,zt],Y.cornice-1.02,Y.cornice-0.14,0.46,0.34);
  }
  for(const xt of sXs.slice(1,7)){
    buildTransverseArch(body,[xt,Z1-0.24],[xt,coreZ1],Y.f1Floor-0.96,Y.f1Floor-0.14,0.42,0.34);
    buildTransverseArch(body,[xt,Z1-0.24],[xt,coreZ1],Y.cornice-1.02,Y.cornice-0.14,0.46,0.34);
  }

  // Slender Sharp Gothic Parapet Pinnacles on all corners & inner colonnade returns (40, 46!)
  for(const px of [X0+0.22,coreX0,coreX1,X1-0.22])mainCornerPinnacle(px,Z1-0.22,Y.parapet-0.08,px===X0+0.22||px===X1-0.22?1.72:1.36,0.44);
  for(const pz of [Z1-VER,Z0+VER,Z0+0.22]){
    mainCornerPinnacle(X0+0.22,pz,Y.parapet-0.08,pz===Z0+0.22?1.65:1.32,0.42);
    mainCornerPinnacle(X1-0.22,pz,Y.parapet-0.08,pz===Z0+0.22?1.65:1.32,0.42);
  }

  // 1f. Iconic Two-Storey Projecting South Porte-Cochère: Soaring Sharp Pointed Arches, Stepped Buttresses & Pierced Stair Rails (39, 40, 46!)
  const pcW=5.28,pcProj=6.75;
  const pcX0=MX-pcW/2,pcX1=MX+pcW/2;
  const pcZ0=Z1-0.10,pcZ1=Z1+pcProj;
  const pcTop=Y.f1Floor+0.32;
  const pcPara=pcTop+1.06;
  const pcArchSpring=Y.plaza+2.45;  // lowered springing + tall sharp pointed rise (39, 40, 46!)

  const pcFront=edge([pcX0,pcZ1-0.30],[pcX1,pcZ1-0.30]);
  buildArchBay(base,pcFront,-pcW/2,pcW/2,Y.plaza,pcArchSpring,pcTop-0.05,3.65,true,0.62,1.12);
  const pcEast=edge([pcX1-0.30,pcZ1],[pcX1-0.30,pcZ0]);
  const pcWest=edge([pcX0+0.30,pcZ0],[pcX0+0.30,pcZ1]);
  buildArchBay(base,pcEast,-pcProj/2,pcProj/2,Y.plaza,pcArchSpring+0.08,pcTop-0.05,3.55,true,0.58,1.42);
  buildArchBay(base,pcWest,-pcProj/2,pcProj/2,Y.plaza,pcArchSpring+0.08,pcTop-0.05,3.55,true,0.58,1.42);

  // Two-stage stepped corner Gothic buttresses on ALL 4 corners + grey granite boots + white downspouts (39, 40, 46!)
  for(const sx of [-1,1]){
    const bx=MX+sx*(pcW/2-0.18);
    // Front corner stepped 2-tier buttress (lower broader plinth + middle setback + upper slender pier!)
    box(base,graniteAshlar,bx,Y.plaza+0.42,pcZ1-0.06,1.12,0.84,1.18);
    box(base,stucco,bx,Y.plaza+2.45,pcZ1+0.20,0.82,3.40,0.58);
    box(base,trim,bx,Y.plaza+4.18,pcZ1+0.18,0.88,0.14,0.62);
    box(base,stucco,bx,Y.plaza+5.42,pcZ1+0.08,0.72,2.40,0.38);
    box(base,trim,bx,Y.plaza+6.64,pcZ1+0.06,0.78,0.12,0.42);
    box(base,stucco,bx,Y.plaza+7.22,pcZ1-0.02,0.62,1.15,0.24);
    // Lateral side buttress projection on front corners (39, 46!)
    box(base,stucco,bx+sx*0.42,Y.plaza+2.45,pcZ1-0.18,0.38,3.40,0.72);
    box(base,trim,bx+sx*0.42,Y.plaza+4.18,pcZ1-0.18,0.44,0.14,0.78);
    box(base,stucco,bx+sx*0.30,Y.plaza+5.42,pcZ1-0.18,0.26,2.40,0.62);
    // Rear corner piers + granite boots
    box(base,graniteAshlar,bx,Y.plaza+0.42,pcZ0+0.44,1.00,0.84,1.00);
    box(base,trim,bx,pcTop+0.49,(pcZ0+pcZ1)/2,0.38,1.10,pcProj);
  }
  box(base,stucco,MX,pcTop-0.18,(pcZ0+pcZ1)/2,pcW-0.12,0.28,pcProj);
  box(base,verandaTile,MX,pcTop+0.005,(pcZ0+pcZ1)/2-0.14,pcW-0.46,0.05,pcProj-0.36);
  box(base,trim,MX,pcTop+0.50,pcZ1-0.18,pcW+0.16,1.12,0.38);
  box(base,trim,MX,pcPara+0.04,pcZ1-0.18,pcW+0.28,0.12,0.48);
  if(!far){
    box(base,railGlass,MX,pcPara+0.24,pcZ1-0.18,pcW-0.28,0.34,0.03);
    for(const sx of [-1,1])box(base,railGlass,MX+sx*(pcW/2-0.22),pcTop+1.20,(pcZ0+pcZ1)/2,0.03,0.34,pcProj-0.42);
  }

  // Grand 9-step granite entrance staircase with PIERCED TREFOIL BALUSTRADES & dark-brown tubular handrails (40.jpg, Finding #12!)
  const nSteps=9,stZStart=Z1+3.15,stZEnd=Z1+0.15;
  for(let s=0;s<nSteps;s++){
    const f0=s/nSteps,f1=(s+1)/nSteps;
    const sz=stZStart+(stZEnd-stZStart)*(f0+f1)/2;
    const sh=(Y.gfFloor-Y.plaza)*f1;
    box(base,graniteAshlar,MX,Y.plaza+sh/2,sz,3.20,sh,(stZStart-stZEnd)/nSteps+0.06);
  }
  const stRun=stZStart-stZEnd,stRise=Y.gfFloor-Y.plaza,stPitch=Math.atan2(stRise,stRun);
  for(const sx of [-1,1]){
    const wx=MX+sx*1.76;
    // Stepped lower stucco stringer below pierced balustrade
    face(base,stucco,[wx-0.11,Y.plaza,stZStart],[wx-0.11,Y.plaza+0.22,stZStart],[wx-0.11,Y.gfFloor+0.08,stZEnd],[wx-0.11,Y.plaza,stZEnd]);
    face(base,stucco,[wx+0.11,Y.plaza,stZEnd],[wx+0.11,Y.gfFloor+0.08,stZEnd],[wx+0.11,Y.plaza+0.22,stZStart],[wx+0.11,Y.plaza,stZStart]);
    if(fine){
      const se=edge([wx,stZStart],[wx,stZEnd]);
      fine.addBalustrade(wx,(Y.plaza+Y.gfFloor)/2+0.05,(stZStart+stZEnd)/2,se.r,Math.hypot(stRun,stRise)-0.10,0.92,0,stPitch);
    }else{
      face(base,trim,[wx,Y.plaza,stZStart],[wx,Y.plaza+1.05,stZStart],[wx,Y.gfFloor+1.02,stZEnd],[wx,Y.plaza,stZEnd]);
    }
    box(base,trim,wx,Y.plaza+0.55,stZStart,0.28,1.10,0.28);
    box(base,trim,wx,Y.gfFloor+0.54,stZEnd,0.28,1.08,0.28);
    beam(base,graniteAshlar,[wx,Y.plaza+1.08,stZStart],[wx,Y.gfFloor+1.06,stZEnd],0.26,0.10);
    // Dark brown tubular metal handrail mounted on inner wall side (04.jpg, 40.jpg!)
    beam(base,teakWood,[wx-sx*0.20,Y.plaza+0.96,stZStart],[wx-sx*0.20,Y.gfFloor+0.94,stZEnd],0.048,0.048);
  }

  // Main Entrance Granite Doorway Surround & 3-Pane Vertical-Mullion Semicircular Fanlight (04.jpg, 24.jpg — ZERO Z-fighting!)
  const doorZ=coreZ1; // 31.49
  box(body,innerDark,MX,Y.gfFloor+1.65,doorZ-1.45,2.30,3.15,2.70);
  if(!far){
    const foyerLamp=new T.Mesh(new T.SphereGeometry(0.22,8,6),warmGlow);
    foyerLamp.position.set(MX,Y.gfFloor+2.85,doorZ-0.95);body.add(foyerLamp);nightLights.push(foyerLamp);
  }
  // Cleanly offset granite door jambs & lintel forward of wall plane (z = doorZ+0.02..doorZ+0.18 -> ZERO coplanar streaks!)
  for(const sx of [-1,1])box(body,graniteAshlar,MX+sx*0.95,Y.gfFloor+1.45,doorZ+0.10,0.22,2.90,0.16);
  box(body,graniteAshlar,MX,Y.gfFloor+2.86,doorZ+0.10,2.14,0.26,0.16);
  // Semicircular fanlight: natural dark reflective glass + 2 VERTICAL cream mullions dividing into 3 panes (04, 24!)
  const fanR=0.88,fanY=Y.gfFloor+2.99;
  const fanSegs=far?6:14;
  for(let i=0;i<fanSegs;i++){
    const a0=pi*i/fanSegs,a1=pi*(i+1)/fanSegs;
    face(body,winGlass,[MX,fanY,doorZ+0.05],[MX+fanR*Math.cos(a0),fanY+fanR*Math.sin(a0),doorZ+0.05],[MX+fanR*Math.cos(a1),fanY+fanR*Math.sin(a1),doorZ+0.05]);
    beam(body,trim,[MX+(fanR+0.05)*Math.cos(a0),fanY+(fanR+0.05)*Math.sin(a0),doorZ+0.085],[MX+(fanR+0.05)*Math.cos(a1),fanY+(fanR+0.05)*Math.sin(a1),doorZ+0.085],0.09,0.09);
  }
  // Outer recessed stucco arch hood around fanlight + 2 vertical mullions (exact 04.jpg & 24.jpg!)
  for(const mx of [-0.30,0.30]){
    const mh=Math.sqrt(Math.max(0.01,fanR*fanR-mx*mx));
    box(body,trim,MX+mx,fanY+mh/2,doorZ+0.085,0.048,mh,0.06);
  }
  box(body,trim,MX,fanY+0.02,doorZ+0.085,fanR*2+0.04,0.05,0.06);
  if(far)box(body,trim,MX,Y.gfFloor+1.36,doorZ+0.06,1.62,2.68,0.08);

  // 1g. Sir Y.K. Pao Studio White Triangular Gables & Deep Charcoal-Black Louver Glass Roof (28, 29, 37, 46!)
  const stZ0=Z0+2.10,stZ1=coreZ1;
  const stMZ=(stZ0+stZ1)/2,stLen=stZ1-stZ0;
  const clH=Y.studioEaves-Y.cornice;
  box(roof,studioFrame,MX,Y.cornice+clH/2,stMZ,coreW-0.10,clH,stLen-0.24);
  for(const sx of [-1,1]){
    // Narrow dark horizontal clerestory ribbon below eaves (29.jpg!)
    box(roof,studioGlass,MX+sx*(coreW/2-0.02),Y.cornice+clH/2+0.12,stMZ,0.08,clH-0.42,stLen-0.45);
    if(!far){
      for(let z=stZ0+1.2;z<stZ1-0.8;z+=2.0)box(roof,studioFrame,MX+sx*(coreW/2+0.01),Y.cornice+clH/2+0.12,z,0.10,clH-0.24,0.09);
    }
  }
  for(const gz of [stZ1,stZ0]){
    const sg=gz===stZ1?1:-1;
    box(roof,stucco,MX,(Y.cornice+Y.studioEaves)/2,gz,coreW,Y.studioEaves-Y.cornice,0.42);
    for(const t of [-0.21,0.21]){
      face(roof,stucco,[coreX0,Y.studioEaves,gz+t],[coreX1,Y.studioEaves,gz+t],[MX,Y.ridge,gz+t]);
    }
    beam(roof,darkCharcoal,[coreX0-0.18,Y.studioEaves-0.06,gz+sg*0.04],[MX,Y.ridge+0.10,gz+sg*0.04],0.26,0.52);
    beam(roof,darkCharcoal,[coreX1+0.18,Y.studioEaves-0.06,gz+sg*0.04],[MX,Y.ridge+0.10,gz+sg*0.04],0.26,0.52);
    const vz=gz+sg*0.23;
    // Two flanking recessed grey quatrefoil roundels cleanly above parapet line (39, 40, 46 — Finding #9!)
    const ocY=Y.studioEaves+1.18;
    for(const sx of [-1,1]){
      const ox=MX+sx*3.65;
      const rO=0.48,os=far?8:16;
      for(let k=0;k<os;k++){
        const a0=2*pi*k/os,a1=2*pi*(k+1)/os;
        face(roof,granitePlinth,[ox,ocY,vz],[ox+rO*Math.cos(a0),ocY+rO*Math.sin(a0),vz],[ox+rO*Math.cos(a1),ocY+rO*Math.sin(a1),vz]);
        beam(roof,trim,[ox+rO*Math.cos(a0),ocY+rO*Math.sin(a0),vz+sg*0.05],[ox+rO*Math.cos(a1),ocY+rO*Math.sin(a1),vz+sg*0.05],0.09,0.10);
      }
      if(!far){
        // Carved 4-cusp quatrefoil stone motif inside each roundel (46.jpg!)
        for(let k=0;k<4;k++){
          const a=k*pi/2+pi/4;
          box(roof,trim,ox+Math.cos(a)*rO*0.58,ocY+Math.sin(a)*rO*0.58,vz+sg*0.04,0.15,0.15,0.08,0);
        }
      }
    }
    // Small dark pointed-arch louvered vent sitting cleanly right atop parapet coping (NOT bright blue! 39, 46, Finding #9!)
    const cpPts=archCurve(MX,Y.parapet+0.04,0.58,0.88,true,far?4:8);
    for(let k=0;k<cpPts.length-1;k++){
      face(roof,innerDark,[MX,Y.parapet+0.04,vz],[cpPts[k][0],cpPts[k][1],vz],[cpPts[k+1][0],cpPts[k+1][1],vz]);
      beam(roof,trim,[cpPts[k][0],cpPts[k][1],vz+sg*0.05],[cpPts[k+1][0],cpPts[k+1][1],vz+sg*0.05],0.08,0.10);
    }
    if(!far){
      for(let ly=Y.parapet+0.18;ly<Y.parapet+0.78;ly+=0.13){
        const frac=Math.max(0.15,1-(ly-Y.parapet)/0.92);
        box(roof,trim,MX,ly,vz+sg*0.04,1.02*frac,0.032,0.05);
      }
    }
  }
  for(const sx of [-1,1]){
    const xEave=MX+sx*(coreW/2);
    face(roof,nightStudioCeil,[xEave,Y.studioEaves-0.14,stZ0+0.15],[xEave,Y.studioEaves-0.14,stZ1-0.15],[MX,Y.ridge-0.14,stZ1-0.15],[MX,Y.ridge-0.14,stZ0+0.15]);
    face(roof,studioGlass,[xEave,Y.studioEaves,stZ0+0.10],[xEave,Y.studioEaves,stZ1-0.10],[MX,Y.ridge,stZ1-0.10],[MX,Y.ridge,stZ0+0.10]);
    const nRafters=far?6:13;
    for(let i=1;i<nRafters;i++){
      const rz=stZ0+0.15+(stLen-0.30)*i/nRafters;
      beam(roof,studioFrame,[xEave,Y.studioEaves+0.05,rz],[MX,Y.ridge+0.05,rz],0.11,0.11);
    }
    const nPurlins=far?4:9;
    for(let p=1;p<nPurlins;p++){
      const f=p/nPurlins;
      const px=xEave+(MX-xEave)*f,py=Y.studioEaves+(Y.ridge-Y.studioEaves)*f+0.07;
      box(roof,studioFrame,px,py,stMZ,0.07,0.09,stLen-0.62);
    }
  }
  box(roof,darkCharcoal,MX,Y.ridge+0.10,stMZ,0.28,0.22,stLen+0.20);

  // 1h. East Double-Flight Side Staircase (sloped pierced balustrades) & Blue-Green Steel-Framed X-Braced Glass Lift Lobby (40.jpg, Finding #3!)
  const stX0=X1,stX1=X1+2.20,stZMid=16.80;
  box(body,stucco,stX0+1.10,Y.plaza+(Y.gfFloor-Y.plaza)/2,stZMid,2.20,Y.gfFloor-Y.plaza,3.40);
  box(body,graniteAshlar,stX0+1.10,Y.gfFloor+0.02,stZMid,2.24,0.12,3.44);
  placeBalustrade(body,edge([stX1-0.12,stZMid+1.65],[stX1-0.12,stZMid-1.65]),0,Y.gfFloor+0.04,3.20,0,0.98);
  for(const szDir of [-1,1]){
    const zNear=stZMid+szDir*1.72,zFar=stZMid+szDir*4.35;
    for(let k=0;k<8;k++){
      const f=(k+1)/8;
      const sz=zFar+(zNear-zFar)*(k+0.5)/8;
      const sh=(Y.gfFloor-Y.plaza)*f;
      box(body,graniteAshlar,stX0+1.10,Y.plaza+sh/2,sz,2.05,sh,Math.abs(zFar-zNear)/8+0.04);
    }
    const wx=stX1-0.10;
    face(body,stucco,[wx,Y.plaza,zFar],[wx,Y.plaza+0.22,zFar],[wx,Y.gfFloor+0.06,zNear],[wx,Y.plaza,zNear]);
    if(fine){
      const runL=Math.abs(zFar-zNear),riseH=Y.gfFloor-Y.plaza;
      const pitchAng=Math.atan2(riseH,runL);
      const stEdge=edge([wx,Math.max(zNear,zFar)],[wx,Math.min(zNear,zFar)]);
      fine.addBalustrade(wx,(Y.plaza+Y.gfFloor)/2+0.04,(zNear+zFar)/2,stEdge.r,Math.hypot(runL,riseH)-0.12,0.92,0,szDir>0?pitchAng:-pitchAng);
    }else{
      face(body,trim,[wx,Y.plaza,zFar],[wx,Y.plaza+0.98,zFar],[wx,Y.gfFloor+0.98,zNear],[wx,Y.plaza,zNear]);
    }
    box(body,trim,wx,Y.gfFloor+0.54,zNear,0.28,1.08,0.28);
    box(body,trim,wx,Y.plaza+0.54,zFar,0.28,1.08,0.28);
    beam(body,graniteAshlar,[wx,Y.plaza+1.04,zFar],[wx,Y.gfFloor+1.04,zNear],0.24,0.12);
    beam(body,bronzeDark,[wx-0.20,Y.plaza+0.94,zFar],[wx-0.20,Y.gfFloor+0.94,zNear],0.045,0.045);
  }
  // Blue-green steel-framed diagonally-braced glass lift lobby north of East twin stairs (exact 40.jpg!)
  const liftX=X1+1.55,liftZ=Z0-1.60,liftW=2.45,liftD=2.50,liftH=6.60;
  box(body,liftGlass,liftX,Y.plaza+liftH/2,liftZ,liftW-0.12,liftH-0.24,liftD-0.12);
  // Corner steel columns + top/mid/base transoms + diagonal X-bracing rods (40.jpg!)
  for(const dx of [-liftW/2,liftW/2])for(const dz of [-liftD/2,liftD/2]){
    box(body,liftSteel,liftX+dx,Y.plaza+liftH/2,liftZ+dz,0.12,liftH,0.12);
  }
  for(const ly of [Y.plaza+0.12,Y.plaza+2.65,Y.plaza+4.65,Y.plaza+liftH-0.08]){
    box(body,liftSteel,liftX,ly,liftZ+liftD/2,liftW+0.06,0.11,0.11);
    box(body,liftSteel,liftX,ly,liftZ-liftD/2,liftW+0.06,0.11,0.11);
    box(body,liftSteel,liftX+liftW/2,ly,liftZ,0.11,0.11,liftD+0.06);
  }
  box(body,liftSteel,liftX,Y.plaza+liftH+0.06,liftZ,liftW+0.24,0.16,liftD+0.24);
  if(!far){
    // Signature diagonal X-bracing on South & East glazed lift faces (clearly visible in 40.jpg!)
    const zF=liftZ+liftD/2-0.02,xF=liftX+liftW/2-0.02;
    beam(body,liftSteel,[liftX-liftW/2+0.12,Y.plaza+2.75,zF],[liftX+liftW/2-0.12,Y.plaza+6.40,zF],0.05,0.05);
    beam(body,liftSteel,[liftX+liftW/2-0.12,Y.plaza+2.75,zF],[liftX-liftW/2+0.12,Y.plaza+6.40,zF],0.05,0.05);
    beam(body,liftSteel,[xF,Y.plaza+2.75,liftZ-liftD/2+0.12],[xF,Y.plaza+6.40,liftZ+liftD/2-0.12],0.05,0.05);
    beam(body,liftSteel,[xF,Y.plaza+2.75,liftZ+liftD/2-0.12],[xF,Y.plaza+6.40,liftZ-liftD/2+0.12],0.05,0.05);
  }

  // 1i. NW & NE 3-Storey Gothic Corner Stair Towers at the Chapel-to-Main-Hall junction (exact 38.jpg!)
  // Flush with Main Hall north wall Z0 (z = 5.05..9.55), tucked cleanly INSIDE coreX0..chAisleX so BOTH
  // all 8 East/West veranda bays AND all 3 Chapel bays & flying buttresses stay 100% unobstructed!
  for(const sx of [-1,1]){
    const tx=sx<0?-8.45:6.30; // spans -10.35..-6.55 (W) and +4.40..+8.20 (E) -> clear of verandas AND Chapel flying buttresses!
    const tw=3.80,td=4.50,tz=Z0+2.25; // north face flush at Z0 = 5.05 (exact 38.jpg!)
    const th=Y.parapet+2.85-Y.plaza;
    box(body,granitePlinth,tx,Y.plaza+0.75,tz,tw,1.50,td);
    box(body,stucco,tx,Y.plaza+1.50+(th-1.50)/2,tz,tw,th-1.50,td);
    box(body,trim,tx,Y.parapet+2.85,tz,tw+0.28,0.22,td+0.28);
    // Low hipped roof cap atop stair tower (38.jpg!)
    const tyTop=Y.parapet+2.96,tyPk=tyTop+1.10;
    const c0=[tx-tw/2,tyTop,tz-td/2],c1=[tx+tw/2,tyTop,tz-td/2],c2=[tx+tw/2,tyTop,tz+td/2],c3=[tx-tw/2,tyTop,tz+td/2];
    const pk=[tx,tyPk,tz];
    face(roof,chapelRoof,c0,c1,pk);face(roof,chapelRoof,c1,c2,pk);face(roof,chapelRoof,c2,c3,pk);face(roof,chapelRoof,c3,c0,pk);

    // Pointed-arch white multi-pane Gothic windows on North (-Z) junction face (exact 38.jpg!)
    const nfZ=tz-td/2-0.03;
    for(const wx of [-0.95,0.95]){
      for(const wy of [Y.gfFloor+0.85,Y.f1Floor+0.95]){
        const gm=new T.Mesh(towerGlassGeo,winGlass);
        gm.position.set(tx+wx,wy,nfZ-0.02);gm.rotation.y=pi;body.add(gm);
        box(body,trim,tx+wx,wy-0.06,nfZ,1.14,0.11,0.16);
        for(const s of [-0.50,0.50])box(body,trim,tx+wx+s,wy+0.80,nfZ,0.09,1.62,0.12);
        if(!far){
          box(body,trim,tx+wx,wy+1.05,nfZ-0.04,0.045,2.08,0.05);
          for(const ty of [0.48,1.02,1.52])box(body,trim,tx+wx,wy+ty,nfZ-0.04,0.96,0.045,0.05);
        }
      }
    }
    // Top 3rd-storey triple small arched clerestory windows on North (-Z) and Outer (±X) tower faces (exact 38.jpg!)
    const ofX=tx+sx*(tw/2+0.03);
    for(const ax of [-1.12,0,1.12]){
      const am=new T.Mesh(smallPairGeo,winGlass);
      am.position.set(tx+ax,Y.parapet+1.15,nfZ-0.02);am.rotation.y=pi;body.add(am);
      box(body,trim,tx+ax,Y.parapet+1.12,nfZ,0.54,0.09,0.12);
    }
    for(const az of [-1.25,0,1.25]){
      const am=new T.Mesh(smallPairGeo,winGlass);
      am.position.set(ofX+sx*0.02,Y.parapet+1.15,tz+az);am.rotation.y=sx>0?pi/2:-pi/2;body.add(am);
      box(body,trim,ofX,Y.parapet+1.12,tz+az,0.12,0.09,0.54);
    }
    // Decorative stone corbels on outer veranda junction corner (38.jpg!)
    if(!far){
      for(const cz of [-0.25,0.25,0.75])box(body,trim,(sx<0?coreX0:coreX1)+sx*0.08,Y.f1Floor-0.45,Z0+0.6+cz,0.22,0.28,0.18);
    }
  }

  // =========================================================================
  // 2. GEORGE C. TSO MEMORIAL CHAPEL (車家騏紀念堂 · Exterior + Hollow Interior Sanctuary!)
  // =========================================================================
  const chNaveLen=CHAPEL_Z1-CHAPEL_Z0; // 14.10 m (3 bays × 4.70 m)
  const chMZ=(CHAPEL_Z0+CHAPEL_Z1)/2;  // -2.00 m
  const chHalfW=4.55;
  const chAisleW=5.35;
  const chOutButt=7.15;
  const chDeckY=Y.gfFloor-0.10;        // 5.90 m
  const chAisleEave=12.10;
  const chGablePeak=14.05;
  const chClerTop=16.55;
  const chRidge=20.65;

  // Lower Chapel basement & grey granite plinth + projecting ambulatory deck (32, 33, 38!)
  box(body,granitePlinth,CHAPEL_X,Y.plaza+0.68,chMZ,chHalfW*2-0.25,1.36,chNaveLen);
  box(body,trim,CHAPEL_X,chDeckY-0.14,chMZ,chOutButt*2+0.95,0.28,chNaveLen+0.40);

  // HOLLOW Chapel Nave Walls (separate thin East/West/South walls + floor so cameras INSIDE see the full sanctuary!)
  const wTh=0.42;
  box(body,verandaTile,CHAPEL_X,chDeckY+0.08,chMZ,chAisleW*2-0.2,0.16,chNaveLen+0.4); // interior sanctuary floor
  box(body,stucco,CHAPEL_X,(chDeckY+chClerTop)/2,CHAPEL_Z1-0.20,chHalfW*2,chClerTop-chDeckY,0.40); // south choir wall
  for(const sx of [-1,1]){
    const xA=CHAPEL_X+sx*chAisleW,xC=CHAPEL_X+sx*chHalfW;
    // Lower aisle side wall pierced by 3 stained-glass bays (built as pier piers + lower sill + upper gable!)
    box(body,stucco,xA-sx*wTh/2,chDeckY+0.43,chMZ,wTh,0.86,chNaveLen); // sill wall below windows
    box(body,stucco,xA-sx*wTh/2,chAisleEave-0.65,chMZ,wTh,1.30,chNaveLen); // wall above window arches
    // Upper clerestory side walls (extended down to chAisleEave-0.72 to meet aisle ceiling cleanly with zero interior slot in 10/36.jpg!)
    const clWallBot=chAisleEave-0.72;
    box(body,stucco,xC-sx*wTh/2,(clWallBot+chClerTop)/2,chMZ,wTh,chClerTop-clWallBot,chNaveLen);
    // Lean-to aisle roof + steep main nave pitched roof
    face(roof,chapelRoof,[xA,chAisleEave,CHAPEL_Z0],[xA,chAisleEave,CHAPEL_Z1],[xC,chAisleEave+1.35,CHAPEL_Z1],[xC,chAisleEave+1.35,CHAPEL_Z0]);
    const xe=CHAPEL_X+sx*(chHalfW+0.12);
    face(roof,chapelRoof,[xe,chClerTop+0.25,CHAPEL_Z0],[xe,chClerTop+0.25,CHAPEL_Z1],[CHAPEL_X,chRidge,CHAPEL_Z1],[CHAPEL_X,chRidge,CHAPEL_Z0]);
  }
  box(roof,trim,CHAPEL_X,chRidge+0.08,chMZ,0.26,0.22,chNaveLen+0.10);

  const chBayZs=[CHAPEL_Z1-0.05,CHAPEL_Z1-4.75,CHAPEL_Z1-9.45,CHAPEL_Z0+0.05];
  for(const sx of [-1,1]){
    const ryOut=sx>0?pi/2:-pi/2;
    const ryIn=sx>0?-pi/2:pi/2;
    const xAisle=CHAPEL_X+sx*chAisleW;
    const xOut=CHAPEL_X+sx*chOutButt;
    const xCler=CHAPEL_X+sx*chHalfW;

    for(let k=0;k<4;k++){
      const bz=chBayZs[k];
      // Grey granite outer pier plinth + stepped concrete base + shaft up to ambulatory deck (33.jpg!)
      box(body,graniteAshlar,xOut,Y.plaza+0.22,bz,0.98,0.44,0.98);
      box(body,stucco,xOut,(Y.plaza+0.44+chDeckY)/2,bz,0.82,chDeckY-(Y.plaza+0.44),0.82);

      if(fine){
        fine.addFlyingButtress(xOut,chDeckY,bz,ryOut,1.0);
      }else{
        box(body,stucco,xOut,chDeckY+1.70,bz,0.76,3.40,0.76);
        beam(body,stucco,[xOut,chDeckY+2.65,bz],[xAisle,chDeckY+4.90,bz],0.48,0.52);
      }

      // Solid masonry wall piers framing each bay between windows
      box(body,stucco,xAisle-sx*0.20,(chDeckY+chAisleEave)/2,bz,0.78,chAisleEave-chDeckY,2.30);
      box(body,stucco,xAisle+sx*0.20,(chDeckY+chAisleEave+0.65)/2,bz,0.78,chAisleEave+0.65-chDeckY,0.78);
      if(fine){
        fine.addPinnacle(xAisle+sx*0.20,chAisleEave+0.60,bz,ryOut,0.82);
      }else{
        tube(roof,trim,xAisle+sx*0.20,chAisleEave+1.55,bz,0.22,1.80,0.03,4);
      }

      beam(body,stucco,[xAisle+sx*0.10,chAisleEave+0.30,bz],[xCler,chClerTop-0.55,bz],0.42,0.46);
      box(body,stucco,xCler+sx*0.18,(chAisleEave+chClerTop)/2,bz,0.56,chClerTop-chAisleEave,0.60);
      if(fine){
        fine.addPinnacle(xCler+sx*0.16,chClerTop+0.78,bz,ryOut,0.68);
      }else{
        tube(roof,trim,xCler+sx*0.16,chClerTop+1.45,bz,0.18,1.35,0.03,4);
      }
    }

    for(let bIdx=0;bIdx<3;bIdx++){
      const zA=chBayZs[bIdx],zB=chBayZs[bIdx+1],zMid=(zA+zB)/2,bayL=zA-zB;
      // Side aisle gable wall + coping + cross finial
      for(const off of [-0.14,0.14]){
        face(body,stucco,[xAisle+off,chAisleEave-0.05,zB+0.25],[xAisle+off,chAisleEave-0.05,zA-0.25],[xAisle+off,chGablePeak,zMid]);
      }
      beam(body,trim,[xAisle+sx*0.08,chAisleEave-0.05,zB+0.20],[xAisle+sx*0.08,chGablePeak+0.08,zMid],0.18,0.26);
      beam(body,trim,[xAisle+sx*0.08,chAisleEave-0.05,zA-0.20],[xAisle+sx*0.08,chGablePeak+0.08,zMid],0.18,0.26);
      box(body,trim,xAisle+sx*0.05,chGablePeak+0.30,zMid,0.12,0.50,0.12);
      box(body,trim,xAisle+sx*0.05,chGablePeak+0.34,zMid,0.12,0.10,0.32);

      // NEAT SMALL CIRCULAR VENT OPENING in each gable (replaces square black hole! 32.jpg, Finding #7!)
      const ocuRing=new T.Mesh(new T.TorusGeometry(0.15,0.032,8,16),trim);
      ocuRing.position.set(xAisle+sx*0.14,chGablePeak-0.88,zMid);ocuRing.rotation.y=pi/2;body.add(ocuRing);
      const ocuHole=new T.Mesh(new T.CircleGeometry(0.14,16),innerDark);
      ocuHole.position.set(xAisle+sx*0.145,chGablePeak-0.88,zMid);ocuHole.rotation.y=ryOut;body.add(ocuHole);

      // DUAL-SIDE STAINED GLASS: muted silver-grey facing OUT (32, 33, 38) + vibrant backlit high-res facing IN (11, 12, 42)!
      const winBot=chDeckY+0.72;
      const extSgMat=fine?fine.mats.stainedMats.extNave[bIdx%3]:stainedGlass;
      const sgOut=new T.Mesh(naveGlassGeo,extSgMat);
      sgOut.position.set(xAisle+sx*0.03,winBot+0.14,zMid);sgOut.rotation.y=ryOut;body.add(sgOut);
      if(fine){
        fine.addChapelWindow(xAisle+sx*0.06,winBot,zMid,ryOut,1.0,1.0);
        // Backlit interior stained-glass face (bIdx=1 middle bay -> St Michael 11.jpg, bIdx=0 -> St Francis 12/43.jpg, bIdx=2 -> St Joseph 42.jpg!)
        const saintIdx=bIdx===1?0:bIdx===0?1:2;
        const sgIn=new T.Mesh(naveGlassGeo,fine.mats.stainedMats.intNave[saintIdx]);
        sgIn.position.set(xAisle-sx*0.26,winBot+0.14,zMid);sgIn.rotation.y=ryIn;body.add(sgIn);
        // Airtight solid pointed-arch spandrel wall & intrados reveal overlapping cleanly into glass & upper aisle wall (ZERO blue-sky leak in 10/11/12/42!)
        const spTop=chAisleEave-0.75,spSpring=winBot+0.14+2.28;
        const spArc=archCurve(0,spSpring,1.16,1.60,true,9);
        const xSpIn=xAisle-sx*0.32,xSpOut=xAisle-sx*0.02;
        for(let a=0;a<spArc.length-1;a++){
          const za=zMid+(sx>0?spArc[a][0]:-spArc[a][0]),zb=zMid+(sx>0?spArc[a+1][0]:-spArc[a+1][0]);
          const ya=spArc[a][1],yb=spArc[a+1][1];
          // Inner face (facing into chapel), outer backing face, and curved pointed-arch intrados soffit
          face(body,stucco,[xSpIn,ya,za],[xSpIn,yb,zb],[xSpIn,spTop,zb],[xSpIn,spTop,za]);
          face(body,stucco,[xSpOut,yb,zb],[xSpOut,ya,za],[xSpOut,spTop,za],[xSpOut,spTop,zb]);
          face(body,trim,[xSpIn,ya,za],[xSpOut,ya,za],[xSpOut,yb,zb],[xSpIn,yb,zb]);
        }
        // Solid side jamb reveals & shoulder fill bridging ±1.16 out into piers (±1.26) so zero vertical slivers leak
        for(const s of [-1,1]){
          box(body,stucco,xAisle-sx*0.17,(winBot+0.08+spTop)/2,zMid+s*1.21,0.34,spTop-(winBot+0.08),0.12);
        }
        // Solid cream cap starting cleanly AT arch apex (10.64) up into upper aisle wall — sharp pointed apex with zero flat clip & zero sky leak!
        const capBot=winBot+0.14+3.88,capTop=chAisleEave-0.58;
        box(body,stucco,xAisle-sx*0.18,(capBot+capTop)/2,zMid,0.34,capTop-capBot,2.56);
        // Continuous cream aisle interior soffit ceiling bridging xAisle to xCler (eliminates upper wall shadow seam in 10.jpg!)
        box(body,trim,(xAisle+xCler)/2,chAisleEave-0.62,zMid,Math.abs(xAisle-xCler)+0.35,0.22,bayL-0.05);
        // White interior window sill framing stained glass
        box(body,trim,xAisle-sx*0.22,winBot+0.08,zMid,0.28,0.14,2.48);
      }else{
        box(body,trim,xAisle+sx*0.10,winBot+0.08,zMid,0.18,0.16,2.50);
      }

      // White-framed Pointed Gothic Clerestory Window (NO blue border!) + Continuous Trefoil Corbel Table (32.jpg, Finding #7!)
      const clBot=chClerTop-2.32;
      const clMesh=new T.Mesh(clerGlassGeo,fine?fine.mats.clerestoryGlass:stainedGlass);
      clMesh.position.set(xCler+sx*0.05,clBot,zMid);clMesh.rotation.y=ryOut;body.add(clMesh);
      const clArc=archCurve(0,0.52,0.64,0.74,true,far?4:7);
      for(let a=0;a<clArc.length-1;a++){
        const p0=[xCler+sx*0.09,clBot+clArc[a][1],zMid+(sx>0?-clArc[a][0]:clArc[a][0])];
        const p1=[xCler+sx*0.09,clBot+clArc[a+1][1],zMid+(sx>0?-clArc[a+1][0]:clArc[a+1][0])];
        beam(body,trim,p0,p1,0.10,0.10);
      }
      box(body,trim,xCler+sx*0.09,clBot-0.04,zMid,0.12,0.10,1.38);
      if(!far){
        box(body,trim,xCler+sx*0.08,clBot+0.52,zMid,0.06,0.05,1.22);
        box(body,trim,xCler+sx*0.08,clBot+0.55,zMid,0.06,1.08,0.05);
        // Continuous miniature pointed-arch corbel table band beneath clerestory cornice (exact 32.jpg!)
        box(body,trim,xCler+sx*0.07,chClerTop-0.28,zMid,0.16,0.10,bayL-0.55);
        for(let cz=zB+0.42;cz<zA-0.36;cz+=0.26){
          box(body,trim,xCler+sx*0.09,chClerTop-0.44,cz,0.14,0.22,0.10);
          box(body,trim,xCler+sx*0.08,chClerTop-0.36,cz+0.13,0.12,0.08,0.18);
        }
      }
      const clE=sx>0?edge([xCler,zA],[xCler,zB]):edge([xCler,zB],[xCler,zA]);
      placeFrieze(roof,clE,0,chClerTop,bayL-0.30,0.0);
    }
  }

  // Hollow Semi-Circular North Apse (5 dual-side pointed stained-glass lancets: exterior silver-grey + interior Sacred Heart & medallions!)
  const apseSegs=10;
  tube(body,granitePlinth,CHAPEL_X,Y.plaza+0.68,CHAPEL_Z0,APSE_R-0.08,1.36,APSE_R-0.08,apseSegs*2);
  tube(body,trim,CHAPEL_X,chDeckY-0.14,CHAPEL_Z0,APSE_R+1.65,0.28,APSE_R+1.65,apseSegs*2);
  // Apse floor semicircle
  const apFloor=new T.Mesh(new T.CircleGeometry(APSE_R-0.1,16,0,pi),verandaTile);
  apFloor.rotation.x=-pi/2;apFloor.position.set(CHAPEL_X,chDeckY+0.16,CHAPEL_Z0);body.add(apFloor);
  for(let i=0;i<apseSegs;i++){
    const a0=pi+pi*i/apseSegs,a1=pi+pi*(i+1)/apseSegs;
    const xA=CHAPEL_X+APSE_R*Math.cos(a0),zA=CHAPEL_Z0+APSE_R*Math.sin(a0);
    const xB=CHAPEL_X+APSE_R*Math.cos(a1),zB=CHAPEL_Z0+APSE_R*Math.sin(a1);
    const ixA=CHAPEL_X+(APSE_R-0.38)*Math.cos(a0),izA=CHAPEL_Z0+(APSE_R-0.38)*Math.sin(a0);
    const ixB=CHAPEL_X+(APSE_R-0.38)*Math.cos(a1),izB=CHAPEL_Z0+(APSE_R-0.38)*Math.sin(a1);
    // Exterior wall + interior cream apse wall + seamless curved conical interior apse vault ceiling (no dark wedges!)
    face(body,stucco,[xA,chDeckY,zA],[xB,chDeckY,zB],[xB,chClerTop+0.25,zB],[xA,chClerTop+0.25,zA]);
    if(!far){
      face(body,trim,[ixB,chDeckY,izB],[ixA,chDeckY,izA],[ixA,chClerTop+0.25,izA],[ixB,chClerTop+0.25,izB]);
      // Curved pointed-arch conical apse vault shell sharing exact nave archCurve profile at z=CHAPEL_Z0 (ZERO dark crescent gap in 36.jpg!)
      const apSpY=chDeckY+8.60,apTopY=17.65,apR=APSE_R-0.38;
      const apProf=archCurve(0,apSpY,apR,apTopY-apSpY,true,6); // half-curve indices 0..6 go from r=apR (u=-apR) to r=0 (u=0)
      for(let t=0;t<6;t++){
        const r0=-apProf[t][0]/apR,y0=apProf[t][1];
        const r1=-apProf[t+1][0]/apR,y1=apProf[t+1][1];
        const pA0=[CHAPEL_X+(ixA-CHAPEL_X)*r0,y0,CHAPEL_Z0+(izA-CHAPEL_Z0)*r0];
        const pB0=[CHAPEL_X+(ixB-CHAPEL_X)*r0,y0,CHAPEL_Z0+(izB-CHAPEL_Z0)*r0];
        if(t===5){
          face(body,stucco,pA0,pB0,[CHAPEL_X,apTopY,CHAPEL_Z0]);
        }else{
          const pA1=[CHAPEL_X+(ixA-CHAPEL_X)*r1,y1,CHAPEL_Z0+(izA-CHAPEL_Z0)*r1];
          const pB1=[CHAPEL_X+(ixB-CHAPEL_X)*r1,y1,CHAPEL_Z0+(izB-CHAPEL_Z0)*r1];
          face(body,stucco,pA0,pB0,pB1,pA1);
        }
      }
    }
    // Conical white apse roof
    const rRoof=APSE_R+0.18;
    const rxA=CHAPEL_X+rRoof*Math.cos(a0),rzA=CHAPEL_Z0+rRoof*Math.sin(a0);
    const rxB=CHAPEL_X+rRoof*Math.cos(a1),rzB=CHAPEL_Z0+rRoof*Math.sin(a1);
    face(roof,chapelRoof,[rxA,chClerTop+0.25,rzA],[rxB,chClerTop+0.25,rzB],[CHAPEL_X,chRidge,CHAPEL_Z0]);
  }
  for(let k=0;k<=5;k++){
    const ang=pi+pi*k/5;
    const bx=CHAPEL_X+(APSE_R+0.35)*Math.cos(ang),bz=CHAPEL_Z0+(APSE_R+0.35)*Math.sin(ang);
    const rotY=Math.atan2(Math.cos(ang),Math.sin(ang));
    box(body,stucco,bx,(chDeckY+chClerTop+0.35)/2,bz,0.54,chClerTop+0.35-chDeckY,0.68,rotY);
    if(fine){
      fine.addPinnacle(bx,chClerTop+0.35,bz,rotY,0.64);
    }else{
      tube(roof,trim,bx,chClerTop+1.05,bz,0.18,1.35,0.03,4);
    }
    if(k<5){
      const aMid=pi+pi*(k+0.5)/5;
      const nx=Math.cos(aMid),nz=Math.sin(aMid);
      const tx=-nz,tz=nx;
      const wx=CHAPEL_X+(APSE_R+0.08)*nx,wz=CHAPEL_Z0+(APSE_R+0.08)*nz;
      const wRot=Math.atan2(nx,nz);
      const apY0=chDeckY+2.45,apH=4.45,apW=1.42;
      // Exterior muted silver-grey stained glass
      const apOutMat=fine?(k===2?fine.mats.stainedMats.extApseCenter:fine.mats.stainedMats.extApseSide):stainedGlass;
      const apOut=new T.Mesh(apseGlassGeo,apOutMat);
      apOut.position.set(wx,apY0,wz);apOut.rotation.y=wRot;body.add(apOut);
      // Interior backlit high-res Sacred Heart (k=2) & acanthus medallion lancets (k=0,1,3,4) — cleanly inset inside 10-sided apse chord (13, 14, 36!)
      if(fine){
        const iwx=CHAPEL_X+(APSE_R-0.64)*nx,iwz=CHAPEL_Z0+(APSE_R-0.64)*nz;
        const apInMat=k===2?fine.mats.stainedMats.intApseCenter:fine.mats.stainedMats.intApseSide;
        const apIn=new T.Mesh(apseGlassGeo,apInMat);
        apIn.position.set(iwx,apY0,iwz);apIn.rotation.y=wRot+pi;body.add(apIn);
        // Interior blind quatrefoil rosette niche below flanking apse lancets (36.jpg!)
        if(k===1||k===3){
          const qx=CHAPEL_X+(APSE_R-0.64)*nx,qz=CHAPEL_Z0+(APSE_R-0.64)*nz;
          const qr=new T.Mesh(new T.TorusGeometry(0.32,0.06,6,12),trim);
          qr.position.set(qx,chDeckY+3.85-2.1,qz);qr.rotation.y=wRot+pi;body.add(qr);
          const qh=new T.Mesh(new T.CircleGeometry(0.28,12),innerDark);
          qh.position.set(qx-0.02*nx,chDeckY+3.85-2.1,qz-0.02*nz);qh.rotation.y=wRot+pi;body.add(qh);
        }
      }
      box(body,trim,wx,apY0-0.08,wz,apW+0.34,0.16,0.26,wRot);
      for(const s of [-1,1]){
        box(body,trim,wx+s*(apW/2+0.06)*tx,apY0+apH/2,wz+s*(apW/2+0.06)*tz,0.13,apH,0.22,wRot);
      }
      const apTop=apY0+apH;
      const apArc=archCurve(0,apTop,apW/2+0.06,0.88,true,far?4:7);
      for(let a=0;a<apArc.length-1;a++){
        const p0=[wx+apArc[a][0]*tx,apArc[a][1],wz+apArc[a][0]*tz];
        const p1=[wx+apArc[a+1][0]*tx,apArc[a+1][1],wz+apArc[a+1][0]*tz];
        beam(body,trim,p0,p1,0.13,0.20);
      }
      if(!far){
        for(const s of [-0.46,0.46])box(body,trim,wx+s*tx+0.05*nx,apY0+apH/2+0.15,wz+s*tz+0.05*nz,0.032,apH+0.12,0.06,wRot);
        for(const ty of [apY0+1.1,apY0+2.2,apY0+3.3,apTop-0.02])box(body,trim,wx+0.05*nx,ty,wz+0.05*nz,apW,0.045,0.07,wRot);
      }
      box(roof,trim,CHAPEL_X+(APSE_R+0.12)*nx,chClerTop+0.42,CHAPEL_Z0+(APSE_R+0.12)*nz,2.65,0.78,0.22,wRot);
    }
  }
  box(roof,trim,CHAPEL_X,chRidge+1.15,CHAPEL_Z0,0.14,2.20,0.14);
  box(roof,trim,CHAPEL_X,chRidge+1.55,CHAPEL_Z0,0.92,0.14,0.14);

  // 2b. CHAPEL INTERIOR SANCTUARY (close tier only — pointed Gothic rib-vaulted nave & apse, clustered columns, sculpted open Gothic altar canopy & pews! 10–14, 36, 42, 43!)
  if(!far){
    const vSpringY=chDeckY+8.60; // 14.50 m
    const inVaultY=17.65;        // soaring pointed Gothic rib vault inside chRidge = 20.65 m (36.jpg!)
    const vHalfW=chHalfW-0.40;   // 4.15 m inner nave half-width
    // Curved pointed-arch Gothic nave vault shell (multi-segment curved shell facing INWARD, replacing flat ceiling! 36.jpg!)
    const vaultProf=archCurve(CHAPEL_X,vSpringY,vHalfW,inVaultY-vSpringY,true,6);
    for(let i=0;i<vaultProf.length-1;i++){
      const [x0,y0]=vaultProf[i],[x1,y1]=vaultProf[i+1];
      face(body,stucco,[x0,y0,CHAPEL_Z0],[x1,y1,CHAPEL_Z0],[x1,y1,CHAPEL_Z1-0.35],[x0,y0,CHAPEL_Z1-0.35]);
    }
    // Continuous longitudinal central Gothic ridge rib running from choir wall straight into apse keystone boss (36.jpg!)
    beam(body,trim,[CHAPEL_X,inVaultY-0.16,CHAPEL_Z1-0.35],[CHAPEL_X,inVaultY-0.16,CHAPEL_Z0],0.16,0.20);

    // Clustered 3-shaft Gothic columns + stepped moulded foliate capitals + pointed transverse ribs (exact 36.jpg!)
    const colHW=chHalfW-0.55;
    for(const bz of chBayZs){
      for(const sx of [-1,1]){
        const cx=CHAPEL_X+sx*colHW;
        // Central primary shaft + twin flanking colonnette shafts (clustered Gothic pier profile, 14.jpg & 36.jpg!)
        tube(body,trim,cx,chDeckY+4.30,bz,0.17,8.4,0.17,8);
        tube(body,trim,cx,chDeckY+4.30,bz-0.16,0.095,8.4,0.095,6);
        tube(body,trim,cx,chDeckY+4.30,bz+0.16,0.095,8.4,0.095,6);
        // Stepped Gothic foliate capital & necking ring
        tube(body,trim,cx,vSpringY-0.12,bz,0.24,0.24,0.19,8);
        box(body,trim,cx,vSpringY+0.06,bz,0.52,0.14,0.56);
        // Warm interior wall uplight sconce
        const upL=new T.Mesh(new T.SphereGeometry(0.14,6,5),warmGlow);
        upL.position.set(cx-sx*0.22,chDeckY+6.2,bz);body.add(upL);
      }
      // Bold projecting pointed transverse Gothic ceiling rib cleanly INSIDE curved vault shell!
      const ribPts=archCurve(CHAPEL_X,vSpringY,colHW,(inVaultY-0.16)-vSpringY,true,6);
      for(let i=0;i<ribPts.length-1;i++){
        beam(body,trim,[ribPts[i][0],ribPts[i][1],bz],[ribPts[i+1][0],ribPts[i+1][1],bz],0.18,0.24);
      }
    }
    // Crisscrossing X-diagonal Gothic groin vault ribs + carved central keystone bosses + wall-arch (formeret) ribs in EVERY nave bay (36.jpg!)
    for(let bIdx=0;bIdx<3;bIdx++){
      const zA=chBayZs[bIdx],zB=chBayZs[bIdx+1],zMid=(zA+zB)/2;
      const boss=[CHAPEL_X,inVaultY-0.18,zMid];
      tube(body,trim,boss[0],boss[1],boss[2],0.26,0.18,0.26,8);
      // 4 curving half-diagonal ribs from bay corner capitals up to central keystone boss
      for(const sx of [-1,1])for(const cz of [zA,zB]){
        const p0=[CHAPEL_X+sx*colHW,vSpringY,cz];
        const steps=4;
        let prev=p0;
        for(let s=1;s<=steps;s++){
          const t=s/steps;
          // Graceful convex Gothic diagonal rib rise (matching vault curvature!)
          const hFrac=Math.sin(t*pi/2)*0.72+t*0.28;
          const cur=[p0[0]+(boss[0]-p0[0])*t,vSpringY+(boss[1]-vSpringY)*hFrac,p0[2]+(boss[2]-p0[2])*t];
          beam(body,trim,prev,cur,0.14,0.20);
          prev=cur;
        }
      }
      // Pointed wall-arch (formeret) ribs framing upper clerestory lunettes along East & West nave walls (36.jpg!)
      for(const sx of [-1,1]){
        const wx=CHAPEL_X+sx*(colHW+0.08);
        const wArc=archCurve(zMid,vSpringY,(zA-zB)/2-0.08,1.55,true,5);
        for(let i=0;i<wArc.length-1;i++){
          beam(body,trim,[wx,wArc[i][1],wArc[i][0]],[wx,wArc[i+1][1],wArc[i+1][0]],0.12,0.16);
        }
      }
    }
    // Apse clustered colonnettes + curved radiating vault ribs meeting central apse keystone boss at CHAPEL_Z0 (exact 36.jpg!)
    const apBoss=[CHAPEL_X,inVaultY-0.16,CHAPEL_Z0];
    const apRibR=APSE_R-0.58;
    const apRibProf=archCurve(0,vSpringY,apRibR,(inVaultY-0.16)-vSpringY,true,6);
    tube(body,trim,apBoss[0],apBoss[1],apBoss[2],0.30,0.22,0.30,8);
    for(let k=0;k<=5;k++){
      const ang=pi+pi*k/5;
      const cx=CHAPEL_X+apRibR*Math.cos(ang),cz=CHAPEL_Z0+apRibR*Math.sin(ang);
      tube(body,trim,cx,chDeckY+4.25,cz,0.16,8.3,0.16,8);
      tube(body,trim,cx,vSpringY-0.14,cz,0.24,0.26,0.18,8);
      box(body,trim,cx,vSpringY+0.04,cz,0.44,0.12,0.44,Math.atan2(Math.cos(ang),Math.sin(ang)));
      // Smooth 6-segment pointed-arch radiating rib hugging exact conical vault curvature up to central apse boss!
      let prev=[cx,vSpringY,cz];
      for(let s=1;s<=6;s++){
        const rf=-apRibProf[s][0]/apRibR;
        const cur=[CHAPEL_X+(cx-CHAPEL_X)*rf,apRibProf[s][1],CHAPEL_Z0+(cz-CHAPEL_Z0)*rf];
        beam(body,trim,prev,cur,0.15,0.20);
        prev=cur;
      }
    }
    // Carved Walnut Gothic High Altar Reredos & Open 4-Gable Pierced Spire Baldachin (exact 36.jpg — NO chunky black slab!)
    const altZ=CHAPEL_Z0-1.15;
    box(body,graniteAshlar,CHAPEL_X,chDeckY+0.24,altZ,4.6,0.28,2.4); // sanctuary step
    box(body,altarWood,CHAPEL_X,chDeckY+0.95,altZ+0.35,2.4,1.15,0.95); // altar table
    box(body,altarWood,CHAPEL_X,chDeckY+2.05,altZ-0.25,3.2,1.65,0.42); // carved reredos screen
    // Delicate open Gothic baldachin: 4 slender corner columns, pointed-arch canopy gables, 4 corner pinnacles & tall tapered spire!
    const canHW=0.46,canHD=0.38,canBot=chDeckY+2.85,canTop=chDeckY+5.20;
    for(const dx of [-canHW,canHW])for(const dz of [-canHD,canHD]){
      box(body,altarWood,CHAPEL_X+dx,canBot+(canTop-canBot)/2,altZ-0.25+dz,0.09,canTop-canBot,0.09);
      // Slender corner pinnacle spirelet atop each baldachin column (36.jpg!)
      tube(body,altarWood,CHAPEL_X+dx,canTop+0.42,altZ-0.25+dz,0.07,0.82,0.015,4);
    }
    // Delicate open pointed-arch canopy gables on all 4 sides (airy open silhouette, NOT solid dark box!)
    for(const dz of [-canHD,canHD]){
      beam(body,altarWood,[CHAPEL_X-canHW,canTop-0.18,altZ-0.25+dz],[CHAPEL_X,canTop+0.48,altZ-0.25+dz],0.07,0.09);
      beam(body,altarWood,[CHAPEL_X+canHW,canTop-0.18,altZ-0.25+dz],[CHAPEL_X,canTop+0.48,altZ-0.25+dz],0.07,0.09);
    }
    for(const dx of [-canHW,canHW]){
      beam(body,altarWood,[CHAPEL_X+dx,canTop-0.18,altZ-0.25-canHD],[CHAPEL_X+dx,canTop+0.48,altZ-0.25],0.07,0.09);
      beam(body,altarWood,[CHAPEL_X+dx,canTop-0.18,altZ-0.25+canHD],[CHAPEL_X+dx,canTop+0.48,altZ-0.25],0.07,0.09);
    }
    box(body,altarWood,CHAPEL_X,canTop+0.12,altZ-0.25,canHW*2.1,0.14,canHD*2.1); // thin moulded cornice band
    // Soaring sharp tapered Gothic spire + top cross crowning the high altar canopy (36.jpg!)
    tube(body,altarWood,CHAPEL_X,canTop+1.35,altZ-0.25,0.40,2.30,0.04,4);
    tube(body,altarWood,CHAPEL_X,canTop+2.75,altZ-0.25,0.08,0.65,0.015,4);
    box(body,altarWood,CHAPEL_X,canTop+3.18,altZ-0.25,0.04,0.34,0.04);
    box(body,altarWood,CHAPEL_X,canTop+3.24,altZ-0.25,0.22,0.04,0.04);
    // Two rows of dark walnut wooden chapel pews along the nave (36.jpg!)
    for(let pz=CHAPEL_Z0+2.2;pz<=CHAPEL_Z1-1.6;pz+=1.35){
      for(const sx of [-1,1]){
        const px=CHAPEL_X+sx*2.25;
        box(body,altarWood,px,chDeckY+0.55,pz,2.65,0.10,0.42);
        box(body,altarWood,px,chDeckY+0.88,pz+0.18,2.65,0.62,0.08);
        for(const ex of [-1.25,1.25])box(body,altarWood,px+ex,chDeckY+0.52,pz,0.08,0.85,0.48);
      }
    }
  }

  // =========================================================================
  // 3. LOWER STEPPED HISTORIC NORTH WING (僱工區 · School of Film & TV — leaves white Chapel Apse clearly exposed above! 01, 16, 31, 37!)
  // =========================================================================
  const swBase=Y.plaza;
  const swRoofY=Y.plaza+6.45;  // lowered from 8.90 -> 6.45 (10.95 m total) so white Chapel Apse (20.65 m) rises dramatically above (37.jpg!)
  const swStepY=Y.plaza+4.85;  // stepped lower outer north bar wrapping around apse base (37.jpg!)

  // 3a. East Wing Arm (with open square-column G/F loggia & thin overhanging flat eaves visible from North Gate 01, 16!)
  box(body,granitePlinth,13.15,Y.lower+(swBase-Y.lower)/2,-5.50,8.20,swBase-Y.lower,19.80);
  box(body,stucco,13.15,(swBase+swRoofY)/2,-5.50,8.20,swRoofY-swBase,19.80);
  box(roof,trim,13.15,swRoofY+0.16,-5.50,9.10,0.28,20.80); // thin overhanging flat eaves (01, 16!)
  box(roof,swRoofMat,13.15,swRoofY+0.34,-5.50,8.10,0.14,19.60);
  // North face of East wing visible above North Gate (01.jpg, 16.jpg!): 2/F arched multi-pane white timber window + G/F open column loggia!
  buildTimberWindow(body,13.15,swBase+4.65,-15.42,3.40,1.55,pi,true,5,2);
  box(body,innerDark,13.15,swBase+1.65,-15.10,4.20,3.20,0.90);
  for(const lx of [10.6,13.15,15.7])box(body,stucco,lx,swBase+1.65,-15.40,0.44,3.30,0.44);
  for(let wz=-12.5;wz<=2.0;wz+=3.5){
    buildTimberWindow(body,17.28,swBase+1.85,wz,1.70,1.65,pi/2,false,3,2);
    buildTimberWindow(body,17.28,swBase+4.65,wz,1.70,1.65,pi/2,false,3,2);
    buildTimberWindow(body,9.02,swBase+4.65,wz,1.70,1.65,-pi/2,false,3,2);
  }

  // 3b. Stepped Lower North Bar (wraps cleanly below Chapel Apse without hiding it! 37.jpg!)
  const nbCX=(-14.50+10.50)/2,nbW=25.00;
  const nbCZ=-26.60,nbD=6.80;
  box(body,buffAshlar,nbCX,Y.lower+(swBase-Y.lower)/2,nbCZ,nbW-0.1,swBase-Y.lower,nbD-0.1);
  box(body,stucco,nbCX,(swBase+swStepY)/2,nbCZ,nbW,swStepY-swBase,nbD);
  box(roof,trim,nbCX,swStepY+0.14,nbCZ,nbW+0.90,0.26,nbD+0.90); // thin overhanging eaves
  box(roof,swRoofMat,nbCX,swStepY+0.30,nbCZ,nbW-0.60,0.12,nbD-0.60);
  for(let wx=-10.5;wx<=8.5;wx+=4.5){
    buildTimberWindow(body,wx,swBase+2.45,nbCZ-nbD/2-0.02,2.40,1.50,pi,true,4,2);
    buildTimberWindow(body,wx,swBase+2.45,nbCZ+nbD/2+0.02,2.40,1.50,0,false,4,2);
  }

  // 3c. East Return Connector & West Passage Wing (exact 31.jpg: overhanging eaves, 2/F wide arched white timber window, open G/F passage!)
  box(body,stucco,10.20,(swBase+swStepY)/2,-19.50,4.20,swStepY-swBase,7.40);
  box(roof,trim,10.20,swStepY+0.14,-19.50,4.80,0.24,8.00);
  box(roof,swRoofMat,10.20,swStepY+0.28,-19.50,3.90,0.10,7.10);

  box(body,stucco,-11.52,(swBase+swRoofY)/2,-17.82,4.15,swRoofY-swBase,10.75);
  const wpCX=-15.55,wpW=3.90;
  // Upper floor bridging over the open West pedestrian passage (31.jpg & 07.jpg: inner wall + open outer colonnade piers!)
  box(body,stucco,wpCX,(swBase+3.75+swRoofY)/2,-17.82,wpW,swRoofY-(swBase+3.75),10.75);
  box(body,stucco,-13.78,swBase+1.88,-17.82,0.36,3.76,10.75); // inner east wall
  // Open outer colonnade piers on the west edge (x = -17.32) overlooking balustrade & trees (exact 07.jpg & 31.jpg!)
  for(const pz of [-22.95,-19.55,-16.10,-12.70]){
    box(body,stucco,-17.32,swBase+1.88,pz,0.44,3.76,0.52);
  }
  box(body,stucco,-17.32,swBase+3.52,-17.82,0.44,0.48,10.75); // top lintel beam over open bays
  // Thin overhanging projecting flat eaves cornice (exact 31.jpg!)
  box(roof,trim,-13.48,swRoofY+0.14,-17.82,9.20,0.24,11.95);
  box(roof,swRoofMat,-13.48,swRoofY+0.28,-17.82,8.40,0.10,11.10);
  // Wide arched 12-pane white timber window over West pedestrian portal on both South (+Z) and North (-Z) faces (exact 31.jpg!)
  buildTimberWindow(body,wpCX,swBase+4.95,-12.42,2.60,1.25,0,true,4,2);
  buildTimberWindow(body,wpCX,swBase+4.95,-23.22,2.60,1.25,pi,true,4,2);

  // =========================================================================
  // 4. LOWER SOUTH TERRACE — TWO PURE-WHITE 1887 OCTAGONAL DAIRY FARM COWSHEDS (44.jpg, Finding #1, #8!)
  // =========================================================================
  function buildOctagonalCowshed(cx,cz,R){
    const y0=Y.lower;
    const hWall=4.35;
    const yEave=y0+hWall;
    const yPeak=yEave+2.45; // gentler authentic roof pitch matching 44.jpg!
    const phase=pi/8;

    const poly=[];
    for(let k=0;k<8;k++){
      const a=phase+2*pi*k/8;
      poly.push([cx+R*Math.cos(a),cz+R*Math.sin(a)]);
    }
    // Pure white roughcast walls + crisp white horizontal stringcourse & eaves fascia (44.jpg!)
    slab(body,cowshedStucco,poly,y0,hWall);
    const polyOut=poly.map(([px,pz])=>[cx+(px-cx)*1.045,cz+(pz-cz)*1.045]);
    slab(body,cowshedStucco,polyOut,yEave-0.26,0.26);
    slab(body,cowshedStucco,polyOut,yEave-0.52,0.10);

    for(let k=0;k<8;k++){
      const a0=phase+2*pi*k/8,a1=phase+2*pi*(k+1)/8;
      const vx=cx+R*Math.cos(a0),vz=cz+R*Math.sin(a0);
      box(body,cowshedStucco,vx,y0+hWall/2,vz,0.72,hWall,0.72,-a0);
      box(body,cowshedStucco,vx,y0+0.38,vz,0.84,0.76,0.84,-a0);

      const pA=poly[k],pB=poly[(k+1)%8];
      const fe=edge(pB,pA);
      fe.panel(body,cowshedStucco,0,y0+3.35,0.04,fe.w-0.95,0.14,0.10);
      if(k%2===0){
        // 2×2 four-pane square deep teak-brown window (4-bar outer frame around recessed glass -> zero coplanar flicker!)
        const wy=y0+2.20,ww=1.68,wh=1.64,fw=0.09;
        fe.panel(body,cowshedStucco,0,wy-wh/2-0.08,0.08,ww+0.28,0.12,0.18);
        fe.panel(body,winGlass,0,wy,0.055,ww-fw*2+0.02,wh-fw*2+0.02,0.04);
        fe.panel(body,teakWood,0,wy+wh/2-fw/2,0.05,ww,fw,0.10);
        fe.panel(body,teakWood,0,wy-wh/2+fw/2,0.05,ww,fw,0.10);
        fe.panel(body,teakWood,-ww/2+fw/2,wy,0.05,fw,wh-fw*2,0.10);
        fe.panel(body,teakWood,ww/2-fw/2,wy,0.05,fw,wh-fw*2,0.10);
        if(!far){
          fe.panel(body,teakWood,0,wy,0.092,0.065,wh-fw*2,0.028);
          fe.panel(body,teakWood,0,wy,0.092,ww-fw*2,0.065,0.028);
        }
      }else{
        // Paired narrow deep teak-brown timber windows (4-bar outer frame around recessed glass -> zero coplanar flicker!)
        const wy=y0+2.10,ww=0.70,wh=1.56,fw=0.07;
        for(const s of [-1,1]){
          const u=s*0.46;
          fe.panel(body,cowshedStucco,u,wy-wh/2-0.07,0.08,ww+0.18,0.11,0.16);
          fe.panel(body,winGlass,u,wy,0.055,ww-fw*2+0.02,wh-fw*2+0.02,0.04);
          fe.panel(body,teakWood,u,wy+wh/2-fw/2,0.05,ww,fw,0.10);
          fe.panel(body,teakWood,u,wy-wh/2+fw/2,0.05,ww,fw,0.10);
          fe.panel(body,teakWood,u-ww/2+fw/2,wy,0.05,fw,wh-fw*2,0.10);
          fe.panel(body,teakWood,u+ww/2-fw/2,wy,0.05,fw,wh-fw*2,0.10);
          if(!far)fe.panel(body,teakWood,u,wy,0.092,ww-fw*2,0.055,0.028);
        }
      }
      if(!far)fe.panel(body,innerDark,0,y0+0.55,0.03,0.18,0.18,0.06);

      // Smooth matte deep charcoal-grey 8-sided pitched roof — ZERO thick white hip-ridge bars! (44.jpg!)
      const rIn=R*0.97;
      const rx0=cx+rIn*Math.cos(a0),rz0=cz+rIn*Math.sin(a0);
      const rx1=cx+rIn*Math.cos(a1),rz1=cz+rIn*Math.sin(a1);
      const topR=1.32;
      const tx0=cx+topR*Math.cos(a0),tz0=cz+topR*Math.sin(a0);
      const tx1=cx+topR*Math.cos(a1),tz1=cz+topR*Math.sin(a1);
      face(roof,slateRoof,[rx0,yEave-0.02,rz0],[rx1,yEave-0.02,rz1],[tx1,yPeak,tz1],[tx0,yPeak,tz0]);
      // Subtle matching charcoal hip seam (NO white ridges!)
      beam(roof,darkCharcoal,[rx0,yEave+0.01,rz0],[tx0,yPeak+0.02,tz0],0.06,0.05);
    }

    // Rebuilt pure-white louvered Blender cupola drum + dark interior vent backing + dark charcoal overhanging 8-sided lantern roof (44.jpg!)
    const cupY=yPeak-0.06,cupSc=0.88;
    tube(roof,innerDark,cx,cupY+0.56*cupSc,cz,1.16*cupSc,0.74*cupSc,1.16*cupSc,8);
    if(fine){
      fine.addCupola(cx,cupY,cz,0,cupSc);
    }else{
      tube(roof,cowshedStucco,cx,cupY+0.52*cupSc,cz,1.32*cupSc,0.92*cupSc,1.32*cupSc,8);
    }
    // Overhanging dark charcoal-grey 8-sided cupola lantern roof (exact 44.jpg!)
    tube(roof,slateRoof,cx,cupY+1.18*cupSc,cz,1.62*cupSc,0.10*cupSc,1.66*cupSc,8);
    tube(roof,slateRoof,cx,cupY+1.40*cupSc,cz,0.08,0.40*cupSc,1.64*cupSc,8);
  }

  buildOctagonalCowshed(COW_W.x,COW_W.z,COW_W.r);
  buildOctagonalCowshed(COW_E.x,COW_E.z,COW_E.r);

  // Connecting Pure-White Single-Storey Foyer & Skylight Wing between the two octagons
  box(body,cowshedStucco,22.2,Y.lower+1.95,71.8,14.5,3.90,6.2);
  box(body,cowshedStucco,22.2,Y.lower+3.95,71.8,14.8,0.22,6.5);
  box(body,cowshedStucco,27.8,Y.lower+1.95,68.8,23.2,3.90,4.8);
  box(roof,studioGlass,28.5,Y.lower+4.05,68.8,21.5,0.18,3.6);
  if(!far){
    for(let sx=18.5;sx<=38.5;sx+=2.0)box(roof,cowshedStucco,sx,Y.lower+4.16,68.8,0.12,0.14,3.8);
  }
  box(body,barnRed,16.8,Y.lower+1.55,75.0,3.8,2.80,0.16);
  box(body,teakWood,20.2,Y.lower+1.45,75.0,2.2,2.60,0.16);

  // =========================================================================
  // 5. RETAINING TERRACES, CONNECTED NORTH GATE UPHILL DRIVEWAY, WEST RUBBLE WALL & FEATHERED HILLSIDE BANKS
  // =========================================================================
  function buildBank(innerPts,outerPts,nAcross=5){
    const pos=[],idx=[],n=innerPts.length;
    const cols=nAcross+1;
    for(let i=0;i<n;i++){
      const A=innerPts[i],B=outerPts[i];
      for(let k=0;k<=nAcross;k++){
        const o=k/nAcross,f=1-o;
        const x=A[0]+(B[0]-A[0])*o,z=A[1]+(B[1]-A[1])*o;
        const yBase=B[2]+(A[2]-B[2])*(f*f*(3-2*f));
        const undul=0.14*Math.sin(x*0.32+z*0.24)*Math.sin(z*0.27)*o*f*4;
        pos.push(x,Math.max(0.0,yBase+undul),z);
      }
      if(i>0){
        for(let k=0;k<nAcross;k++){
          const r0=(i-1)*cols+k,r1=i*cols+k;
          idx.push(r0,r1+1,r1,r0,r0+1,r1+1);
        }
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geo.setIndex(idx);geo.computeVertexNormals();
    const m=new T.Mesh(geo,bankMat);
    m.receiveShadow=true;
    ground.add(m);
  }

  // 5a. East Pok Fu Lam Road Hillside Bank (aligned to PFL_KERB bends & tucked under opaque footway — ZERO seam holes!)
  const eastIn=[
    [39.4,91.0,0.40],[39.6,76.0,0.42],[37.5,66.0,0.75],[25.4,63.2,2.15],
    [23.2,53.2,2.40],[19.5,49.0,3.60],[19.5,47.5,3.80],[19.8,42.0,3.82],[19.6,24.0,3.85],[19.5,18.0,3.85],
    [19.2,2.0,3.85],[19.1,-2.0,3.82],[18.8,-16.0,3.70],[18.6,-18.5,3.68],[16.0,-34.0,3.45],
    [12.5,-39.5,1.65],[10.6,-42.6,0.12]
  ];
  const eastOut=eastIn.map(([ix,iz])=>[pflInnerX(iz)+0.55,iz,0.10]);
  buildBank(eastIn,eastOut,far?3:6);

  // 5b. West Coastal Hillside Bank
  const westIn=[
    [-16.0,-42.5,2.20],[-18.8,-34.5,2.85],[-18.8,-10.0,2.90],[-18.8,14.0,2.85],
    [-18.8,36.5,2.75],[-15.5,52.8,2.60],[-13.8,61.6,2.15],[-13.4,68.8,1.70],
    [-10.0,75.8,1.25],[-4.2,82.0,0.80],[1.4,87.5,0.45],[3.6,92.5,0.22]
  ];
  const westOut=westIn.map(([ix,iz])=>[ix-12.5,iz,0.0]);
  buildBank(westIn,westOut,far?3:6);

  // 5c. South Lower Fringe Skirt (feathers smoothly outward from Wellcome Theatre wall & south ramp mouth to y=0!)
  const southIn=[
    [3.6,92.5,0.22],[11.5,91.0,0.28],[22.0,91.4,0.30],[38.5,91.4,0.32],[47.5,91.4,0.14]
  ];
  const southOut=[
    [-2.5,101.0,0.0],[11.5,100.5,0.0],[22.0,100.5,0.0],[39.5,100.5,0.0],[50.5,98.5,0.0]
  ];
  buildBank(southIn,southOut,far?2:5);

  // 5d. North-West Wooded Embankment behind the North Gate (eliminates ALL blue sky void behind the gate! 01, 02, Finding #13!)
  const northIn=[
    [-16.0,-42.5,2.40],[-13.5,-47.5,2.10],[-8.5,-52.0,1.65],[-4.0,-56.0,0.95],[-0.5,-59.5,0.16]
  ];
  const northOut=[
    [-28.5,-42.5,0.0],[-25.5,-52.5,0.0],[-20.5,-61.0,0.0],[-14.5,-66.5,0.0],[-8.5,-69.5,0.0]
  ];
  buildBank(northIn,northOut,far?3:6);

  // 5e. Interior Landscaped Ground Fill sealing seamlessly between upper plateau, west slope, ramp, mid-terrace & lower cowshed plaza (ZERO holes at x -13.5,z 56 & x 19.8,z 51.1!)
  slab(ground,lawnMat,[[-16.2,52.2],[17.0,52.2],[17.0,47.2],[21.2,47.2],[24.8,52.8],[39.8,64.0],[39.8,91.0],[5.0,91.0],[-4.0,81.5],[-13.8,69.0],[-14.4,61.6]],0.00,0.08);

  // Lower Wellcome Theatre Pale Sandy-Beige Courtyard & Pure-White Perimeter Wall (44.jpg!)
  slab(ground,checkerPlaza,[[-3,66],[16,65],[22,86],[11,91.4],[-2,84]],0.04,0.10);
  slab(ground,checkerPlaza,[[14,74],[39.8,72],[39.8,91.2],[12,91.2]],0.04,0.09);
  for(const [a,b] of [[[11.5,87.5],[17.8,90.8]],[[17.8,90.8],[38.5,91.2]]]){
    const re=edge(a,b);
    re.panel(ground,cowshedStucco,0,Y.lower+0.78,0,re.w,1.56,0.28);
    re.panel(ground,cowshedStucco,0,Y.lower+1.60,0,re.w+0.06,0.12,0.36);
  }

  // Upper Béthanie Hilltop Stone-Retained Plateau (natural HK split-granite rubble retaining walls, 31.jpg!)
  const upperPoly=[[-18.8,-34.5],[17.6,-34.5],[20.0,49.0],[15.2,53.2],[-15.5,53.2],[-18.8,36.5]];
  slab(ground,westRubble,upperPoly,0.06,Y.plaza-0.18);
  // Radial curved pale-grey bands + dark grey-brown bricks across South forecourt (starts at south facade line Z=34.4 -> zero overlap & clear of Z=33.5 camera plane!)
  slab(ground,pavePlaza,[[-18.6,34.4],[19.6,34.4],[19.8,48.8],[14.8,52.8],[-14.2,52.8],[-18.6,36.5]],Y.plaza-0.12,0.12);
  // West narrow brick promenade walkway, East side brick walkway & Chapel brick courtyard (stop cleanly at z=34.4 -> zero coplanar overlap w/ pavePlaza!)
  slab(ground,paveBrick,[[-18.6,-33.5],[-13.9,-33.5],[-13.9,34.4],[-18.6,34.4]],Y.plaza-0.12,0.12);
  slab(ground,paveBrick,[[11.5,-24.0],[19.6,-24.0],[19.6,34.4],[11.5,34.4]],Y.plaza-0.12,0.12);
  slab(ground,paveBrick,[[-14.2,-23.5],[11.8,-23.5],[11.8,5.5],[-14.2,5.5]],Y.plaza-0.12,0.12);

  // TALL ROUGH RUBBLE-GRANITE RETAINING WALL IMMEDIATELY EAST OF WEST WALKWAY (exact 31.jpg, Finding #20!)
  // Pinches the west brick walkway cleanly to authentic ~3.0 m corridor between left parapet & right rubble wall!
  box(ground,westRubble,-13.75,Y.plaza+1.55,-3.5,0.68,3.10,17.5);
  box(ground,stucco,-13.75,Y.plaza+3.32,-3.5,0.78,0.48,17.6);
  box(ground,trim,-13.75,Y.plaza+3.60,-3.5,0.88,0.12,17.7);
  // Large cream rainwater downspout descending the rubble wall right before the West portal (exact 31.jpg!)
  tube(ground,trim,-14.16,Y.plaza+1.82,-11.5,0.095,3.55,0.095,10);

  // West walkway pierced balustrade with slim weathered dark-red brick coping (31.jpg!)
  const westEdge=edge([-18.4,35.5],[-18.4,-31.5]);
  const nWestBal=18;
  for(let i=0;i<nWestBal;i++){
    const u0=-westEdge.w/2+westEdge.w*i/nWestBal,u1=-westEdge.w/2+westEdge.w*(i+1)/nWestBal;
    placeBalustrade(ground,westEdge,(u0+u1)/2,Y.plaza,u1-u0-0.08,0,0.96);
    westEdge.panel(ground,terracottaCap,(u0+u1)/2,Y.plaza+1.00,0,u1-u0,0.06,0.23);
  }
  // West Lower Curving Brick Service Road with Black Bollards below West Parapet (27.jpg, Finding #20!)
  if(!far){
    const svcPts=[[-20.6,-14.0,2.55],[-21.2,4.0,2.50],[-21.2,24.0,2.45],[-19.6,42.0,2.25],[-17.2,56.0,1.90]];
    for(let i=0;i<svcPts.length-1;i++){
      const A=svcPts[i],B=svcPts[i+1];
      const dx=B[0]-A[0],dz=B[1]-A[1],dl=Math.hypot(dx,dz)||1,nx=-dz/dl,nz=dx/dl;
      const hw=1.55;
      face(ground,paveBrick,[A[0]-nx*hw,A[2],A[1]-nz*hw],[A[0]+nx*hw,A[2],A[1]+nz*hw],[B[0]+nx*hw,B[2],B[1]+nz*hw],[B[0]-nx*hw,B[2],B[1]-nz*hw]);
      // Low weathered curb along outer service road edge
      beam(ground,graniteAshlar,[A[0]-nx*hw,A[2]+0.16,A[1]-nz*hw],[B[0]-nx*hw,B[2]+0.16,B[1]-nz*hw],0.24,0.32);
    }
    for(const [bx,by,bz] of [[-21.0,2.50,12.0],[-20.4,2.35,34.0],[-18.2,2.05,49.0]]){
      tube(ground,bronzeDark,bx,by+0.42,bz,0.065,0.84,0.055,8);
      tube(ground,trim,bx,by+0.78,bz,0.066,0.08,0.066,8);
    }
  }

  // Mid landscaped stone-retained garden terrace between Béthanie forecourt & Wellcome Theatre
  slab(ground,westRubble,[[-2.0,53.2],[23.5,53.2],[25.8,63.5],[-2.0,63.5]],0.06,Y.midTerrace);
  slab(ground,lawnMat,[[-1.4,53.8],[23.0,53.8],[25.2,63.0],[-1.4,63.0]],Y.midTerrace+0.04,0.10);
  // Solid sloped earth-grass embankment closing the SE retaining-wall corner cleanly between upperPoly, midTerrace & East hillside (Finding #23!)
  {
    const seTop=[
      [14.8,2.36,53.28],[23.2,2.36,53.28],[19.5,3.56,49.0],
      [24.4,2.08,53.5],[23.0,3.10,46.4],[19.4,3.58,46.4]
    ];
    const sePos=[],seIdx=[];
    for(const p of seTop)sePos.push(p[0],p[1],p[2]);
    for(const p of seTop)sePos.push(p[0],0.02,p[2]);
    seIdx.push(0,1,2, 1,3,2, 2,3,4, 2,4,5);
    const ring=[0,1,3,4,5,2];
    for(let i=0;i<ring.length;i++){
      const a=ring[i],b=ring[(i+1)%ring.length],ab=a+6,bb=b+6;
      seIdx.push(ab,bb,b, ab,b,a);
    }
    const seGeo=new T.BufferGeometry();
    seGeo.setAttribute("position",new T.Float32BufferAttribute(sePos,3));
    seGeo.setIndex(seIdx);seGeo.computeVertexNormals();
    const seMesh=new T.Mesh(seGeo,lawnMat);
    seMesh.receiveShadow=true;
    ground.add(seMesh);
  }
  for(const [a,b] of [[[-2.2,52.8],[15.2,52.8]],[[15.2,52.8],[19.8,48.8]],[[19.8,48.8],[19.4,24.0]]]){
    const fe=edge(a,b);
    fe.panel(ground,stucco,0,Y.plaza+0.55,0,fe.w,1.10,0.26);
    fe.panel(ground,terracottaCap,0,Y.plaza+1.12,0,fe.w+0.06,0.06,0.28);
  }

  // Smooth Continuous Curved Brushed-Concrete Approach Driveway Ramp (slopes gently to y=0.01 past Z=100, ZERO vertical floating cut-off! Finding #15, #20!)
  const rampPts=[
    [8.2,100.8,0.01],[7.4,95.5,0.05],[6.5,91.8,0.14],[4.2,87.2,0.45],[-1.5,81.8,1.02],[-7.2,75.6,1.72],
    [-10.6,68.6,2.46],[-11.0,61.6,3.22],[-8.6,55.8,3.96],[-5.6,52.6,4.50]
  ];
  const rampHW=2.75;
  const leftV=[],rightV=[];
  for(let i=0;i<rampPts.length;i++){
    const prev=rampPts[Math.max(0,i-1)],next=rampPts[Math.min(rampPts.length-1,i+1)];
    const dx=next[0]-prev[0],dz=next[1]-prev[1],dl=Math.hypot(dx,dz)||1;
    const nx=-dz/dl,nz=dx/dl;
    leftV.push([rampPts[i][0]-nx*rampHW,rampPts[i][2],rampPts[i][1]-nz*rampHW]);
    rightV.push([rampPts[i][0]+nx*rampHW,rampPts[i][2],rampPts[i][1]+nz*rampHW]);
  }
  for(let i=0;i<rampPts.length-1;i++){
    const L0=leftV[i],L1=leftV[i+1],R0=rightV[i],R1=rightV[i+1];
    face(ground,roadAsphalt,L0,R0,R1,L1);
    if(i<=1)continue; // outer exit apron slopes gently & alpha-feathers cleanly with ZERO vertical drop slab!
    // Grey-brown brick edge bands along both driveway curbs (18–22!)
    if(!far){
      for(const [A,B,sgn] of [[L0,L1,1],[R0,R1,-1]]){
        const dx=B[0]-A[0],dz=B[2]-A[2],dl=Math.hypot(dx,dz)||1,inX=-dz/dl*sgn*0.42,inZ=dx/dl*sgn*0.42;
        face(ground,paveBrick,[A[0],A[1]+0.012,A[2]],[A[0]+inX,A[1]+0.012,A[2]+inZ],[B[0]+inX,B[1]+0.012,B[2]+inZ],[B[0],B[1]+0.012,B[2]]);
      }
    }
    face(ground,westRubble,[L0[0],0.0,L0[2]],[L1[0],0.0,L1[2]],L1,L0);
    face(ground,westRubble,[R1[0],0.0,R1[2]],[R0[0],0.0,R0[2]],R0,R1);
    for(const [A,B,inner] of [[L0,L1,false],[R0,R1,true]]){
      if(inner&&i<5)continue;
      const re=edge([A[0],A[2]],[B[0],B[2]]);
      const dy=B[1]-A[1],pitch=Math.atan2(dy,re.w),segLen=Math.hypot(re.w,dy);
      face(ground,stucco,A,B,[B[0],B[1]+0.16,B[2]],[A[0],A[1]+0.16,A[2]]);
      box(ground,trim,A[0],A[1]+0.56,A[2],0.30,1.10,0.30);
      if(i===rampPts.length-2)box(ground,trim,B[0],B[1]+0.56,B[2],0.30,1.10,0.30);
      if(fine){
        fine.addBalustrade((A[0]+B[0])/2,(A[1]+B[1])/2+0.02,(A[2]+B[2])/2,re.r,segLen-0.22,0.96,0,pitch);
      }else{
        face(ground,trim,A,B,[B[0],B[1]+0.98,B[2]],[A[0],A[1]+0.98,A[2]]);
      }
      // Slim weathered dark brownish-red flat brick coping (NOT chunky orange blocks! 18–20, Finding #15!)
      beam(ground,terracottaCap,[A[0],A[1]+1.02,A[2]],[B[0],B[1]+1.02,B[2]],0.23,0.065);
    }
  }

  // 5f. CONNECTED NORTH GATE UPHILL BRICK DRIVEWAY & WARM BUFF-GRANITE TIERED RETAINING WALLS (exact 01, 02, 05, 16! Finding #13!)
  // Upper tiered buff-granite retaining wall supporting North Wing (abuts upperPoly cleanly at z=-34.5 with offset bottom y=0.01 -> zero coplanar flicker!)
  slab(ground,buffAshlar,[[-14.5,-34.4],[16.8,-34.4],[12.0,-42.0],[-8.5,-42.0]],0.01,Y.plaza-0.40);
  // Lower gatehouse entrance apron + non-overlapping landscaped verges snapped exactly to footMatSolid inner kerb edge (zero flicker, zero holes!)
  slab(ground,paveBrick,[[-6.8,-46.8],[-6.5,-42.0],[7.5,-42.0],[5.2,-47.3],[6.50,-48.95],[5.58,-50.04],[0.60,-55.02],[-1.2,-52.2]],0.04,0.10);
  // Grass & soil verge directly in front of North Gate sign wall, retaining-wall toe & concrete drainage channel (01, 03!)
  slab(ground,lawnMat,[[7.5,-42.0],[11.8,-38.5],[14.45,-39.20],[12.46,-41.89],[6.50,-48.95],[5.2,-47.3]],0.00,0.135);
  // Landscaped woodland verge behind & directly beneath North Gate right-hand wrought-iron fence wing (eliminates sky void on far right of 01.jpg!)
  slab(ground,lawnMat,[[-6.8,-46.8],[-1.2,-52.2],[0.60,-55.02],[-1.38,-57.00],[-11.0,-53.5]],0.00,0.135);
  const northDrivePts=[
    [1.8,-50.5,0.15],[-2.5,-47.8,0.52],[-7.2,-45.5,1.25],[-11.8,-43.2,2.15],[-15.2,-39.5,3.15],[-16.6,-34.2,4.15],[-16.4,-30.5,4.48]
  ];
  const ndHW=2.45;
  for(let i=0;i<northDrivePts.length-1;i++){
    const A=northDrivePts[i],B=northDrivePts[i+1];
    const dx=B[0]-A[0],dz=B[1]-A[1],dl=Math.hypot(dx,dz)||1,nx=-dz/dl,nz=dx/dl;
    const AL=[A[0]-nx*ndHW,A[2],A[1]-nz*ndHW],AR=[A[0]+nx*ndHW,A[2],A[1]+nz*ndHW];
    const BL=[B[0]-nx*ndHW,B[2],B[1]-nz*ndHW],BR=[B[0]+nx*ndHW,B[2],B[1]+nz*ndHW];
    face(ground,paveBrick,AL,AR,BR,BL);
    // Buff-granite retaining skirt supporting the uphill driveway embankment (ZERO floating void behind gate!)
    face(ground,buffAshlar,[AL[0],0.0,AL[2]],[BL[0],0.0,BL[2]],BL,AL);
    face(ground,buffAshlar,[BR[0],0.0,BR[2]],[AR[0],0.0,AR[2]],AR,BR);
    // Low cream curb + scrolled iron railing along outer (NW) side of uphill driveway (01, 02!)
    beam(ground,trim,[AR[0],AR[1]+0.15,AR[2]],[BR[0],BR[1]+0.15,BR[2]],0.24,0.30);
    if(fine){
      fine.addScrollFence([AR[0],AR[1]+0.30,AR[2]],[BR[0],BR[1]+0.30,BR[2]],1.18);
    }
  }

  // Forecourt granite-curbed planter beds
  for(const [hx,hw] of [[MX-8.55,6.8],[MX+7.60,6.6]]){
    box(ground,graniteAshlar,hx,Y.plaza+0.12,Z1+1.55,hw+0.3,0.24,2.40);
    if(far)box(ground,lawnMat,hx,Y.plaza+0.48,Z1+1.55,hw,0.68,1.95);
  }

  // Vintage black hexagonal pointed-roof iron lanterns along forecourt & ramp outer piers (18, 19, 41 — Finding #18!)
  if(fine){
    for(const [lx,ly,lz] of [
      [MX+6.8,Y.plaza,Z1+9.5],[14.2,Y.plaza,Z1+11.5],
      [-11.8,Y.plaza,Z1+10.0],[leftV[7][0],leftV[7][1],leftV[7][2]],[leftV[5][0],leftV[5][1],leftV[5][2]],
      [-15.8,Y.plaza,16.0],[16.5,Y.plaza,22.0]
    ])fine.addColonialLamp(lx,ly,lz);
  }

  // Official HK_PROPS.tree Mature Pok Fu Lam Banyans (6 large spreading banyans grounding deep woodland canopy + dense HK_PROPS.garden trees!)
  const banyans=[
    // Giant overhanging old banyan towering upper-left behind North Gate retaining wall (exact 01, 02, 16!)
    {x:15.2,z:-33.5,y:3.60,height:15.2,spread:20.5,form:"spreading",aerialRoots:0.65,seed:101},
    // Dense East Pok Fu Lam hillside canopy (28, 37, eye-street 77°/122°/32°!)
    {x:26.5,z:10.0,y:1.45,height:14.2,spread:18.5,form:"spreading",aerialRoots:0.40,seed:209},
    {x:28.0,z:34.0,y:1.30,height:13.6,spread:17.2,form:"lopsided",aerialRoots:0.35,seed:303},
    // Dense West coastal hillside woodland canopy (recessed deeply into slope so ZERO floating roots on 302° & clears 27.jpg view!)
    {x:-24.8,z:25.0,y:0.55,height:13.8,spread:17.2,form:"spreading",aerialRoots:0.25,seed:404},
    {x:-24.2,z:-14.5,y:0.55,height:13.6,spread:16.4,form:"tiered",aerialRoots:0.25,seed:505},
    // Mature banyan framing Wellcome Theatre cowsheds
    {x:37.2,z:63.5,y:0.55,height:12.4,spread:15.6,form:"dome",aerialRoots:0.30,seed:606},
  ];
  for(const b of banyans){
    const tr=P.tree({species:"banyan",height:b.height,spread:b.spread,form:b.form,aerialRoots:b.aerialRoots,seed:b.seed},detail);
    tr.position.set(b.x,b.y,b.z);
    ground.add(tr);
  }

  if(fine)fine.finalize();

  // =========================================================================
  // 6. CURATED VIEWER CAMERAS & NIGHT ARCHITECTURAL LIGHTING
  // =========================================================================
  const views={
    orbit:{
      target:[4.0,8.5,29.5],theta:-0.56,phi:1.08,distance:122,fieldOfView:40,
      mobile:{target:[4.0,8.0,30.5],theta:-0.54,phi:1.06,distance:138,fieldOfView:42}
    },
    south:{
      target:[MX,12.2,24.0],theta:0.56,phi:1.40,distance:46,fieldOfView:44,
      mobile:{target:[MX,11.8,24.0],theta:0.54,phi:1.39,distance:56,fieldOfView:46}
    },
    entrance:{
      target:[MX-0.9,8.7,35.6],theta:-0.18,phi:1.46,distance:16.2,fieldOfView:46,
      mobile:{target:[MX-0.9,8.5,35.6],theta:-0.18,phi:1.45,distance:20.0,fieldOfView:48}
    },
    chapel:{
      target:[CHAPEL_X-1.0,11.4,-2.4],theta:-1.92,phi:1.32,distance:23.5,fieldOfView:46,
      mobile:{target:[CHAPEL_X-1.0,11.2,-2.4],theta:-1.92,phi:1.30,distance:28.5,fieldOfView:48}
    },
    veranda:{
      target:[-11.0,10.2,32.0],theta:-1.08,phi:1.38,distance:44,fieldOfView:44,
      mobile:{target:[-11.0,10.0,32.0],theta:-1.08,phi:1.36,distance:52,fieldOfView:46}
    },
    cowsheds:{
      target:[16.2,4.2,77.6],theta:-0.38,phi:1.38,distance:37,fieldOfView:44,
      mobile:{target:[16.2,4.0,77.6],theta:-0.38,phi:1.36,distance:45,fieldOfView:46}
    },
    gate:{
      target:[3.8,3.2,-46.5],theta:2.38,phi:1.47,distance:21.5,fieldOfView:48,
      mobile:{target:[3.8,3.2,-46.5],theta:2.38,phi:1.46,distance:26.0,fieldOfView:50}
    },
    roof:{
      target:[3.5,9.0,26.0],theta:-0.72,phi:0.62,distance:122,fieldOfView:42,
      mobile:{target:[3.5,9.0,27.0],theta:-0.70,phi:0.60,distance:138,fieldOfView:44}
    },
    night:{
      target:[MX,11.6,24.0],theta:0.46,phi:1.36,distance:50,fieldOfView:44,
      mobile:{target:[MX,11.4,24.0],theta:0.46,phi:1.35,distance:60,fieldOfView:46},
      lightScale:[0.34,0.38,0.48],
      exposure:0.98,
      note:"夜間燈光示意：尖拱迴廊暖光、包玉剛禮堂天窗與小教堂彩繪玻璃透光"
    }
  };

  root.userData.setPreviewView=id=>{
    const isNight=id==="night";
    if(hk.strength)hk.strength.value=isNight?0.16:1.0;
    if(fine?.mats)fine.mats.setNight(isNight);
    else stainedGlass.emissiveIntensity=isNight?1.35:0.05;
    warmGlow.emissiveIntensity=isNight?2.10:0.42;
    nightWash.emissiveIntensity=isNight?0.36:0.0;
    nightStudioCeil.emissiveIntensity=isNight?0.58:0.0;
  };

  return done(views);
};
