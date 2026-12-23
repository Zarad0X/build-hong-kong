// 朗豪坊 · Langham Place (8 Argyle Street & 555 Shanghai Street, Mong Kok, 2004; Jerde Partnership + Wong & Ouyang)
// Local metres with heading = 169.05°, origin [114.168383, 22.318216]:
//   +Z faces 349.05° NNW (Argyle Street — 8 Argyle Street main entrance, Happy Man corner plaza, Office Tower)
//   -Z faces 169.05° SSE (Shantung Street — south retail wing & louvered roof deck)
//   -X faces  79.05° ENE (Portland Street — inward-canted sandstone prow & projecting glass Grand Atrium)
//   +X faces 259.05° WSW (Shanghai Street canyon, staggered twin skybridges & Site B Cordis, Hong Kong / Mongkok Complex)
window.buildLanghamPlace=detail=>{
  const kit=window.makeLandmarkParts("langham-place",detail);
  const {T,hk,root,far,pi,mat,metal,glass,box,tube,beam,body,base,roof,ground,done}=kit;

  function repeatTex(w,h,paint,linear=false){
    const t=hk.canvas(w,h,paint);
    t.wrapS=t.wrapT=T.RepeatWrapping;
    t.anisotropy=far?4:16;
    if(linear) t.colorSpace=T.NoColorSpace;
    return t;
  }

  // Metric-UV merged BufferGeometry collector (1 draw call per material, zero UV stretching!)
  function uvCollector(targetGroup,material){
    const pos=[],nor=[],uv=[],idx=[];
    let vCount=0;
    const pushV=(x,y,z,nx,ny,nz,u,v)=>{pos.push(x,y,z);nor.push(nx,ny,nz);uv.push(u,v);return vCount++;};
    function quad(a,b,c,d,tileW,tileH,phaseY=true){
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2];
      const vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2];
      let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
      const nl=Math.hypot(nx,ny,nz)||1; nx/=nl; ny/=nl; nz/=nl;
      const wLen=Math.hypot(ux,uy,uz), hLen=Math.hypot(vx,vy,vz);
      const v0=phaseY?a[1]/tileH:0, v1=phaseY?(a[1]+hLen)/tileH:hLen/tileH;
      const i0=pushV(a[0],a[1],a[2],nx,ny,nz,0,v0);
      const i1=pushV(b[0],b[1],b[2],nx,ny,nz,wLen/tileW,v0);
      const i2=pushV(c[0],c[1],c[2],nx,ny,nz,wLen/tileW,v1);
      const i3=pushV(d[0],d[1],d[2],nx,ny,nz,0,v1);
      idx.push(i0,i1,i2,i0,i2,i3);
    }
    function cyl(cx,cz,r,y0,y1,segs,tileW,tileH,aStart=0,aSpan=pi*2){
      const perim=Math.abs(aSpan)*r, v0=y0/tileH, v1=y1/tileH, baseIdx=vCount;
      for(let i=0;i<=segs;i++){
        const frac=i/segs, a=aStart+aSpan*frac, ca=Math.cos(a), sa=Math.sin(a), u=frac*perim/tileW;
        pushV(cx+r*ca,y0,cz+r*sa,ca,0,sa,u,v0);
        pushV(cx+r*ca,y1,cz+r*sa,ca,0,sa,u,v1);
      }
      for(let i=0;i<segs;i++){
        const k=baseIdx+i*2;
        if(aSpan>=0) idx.push(k,k+1,k+3,k,k+3,k+2);
        else idx.push(k,k+3,k+1,k,k+2,k+3);
      }
    }
    function ubox(cx,cy,cz,w,h,d,ry,tileW,tileH,sidesOnly=false){
      const c=Math.cos(ry), s=Math.sin(ry), hw=w/2, hh=h/2, hd=d/2;
      const pt=(lx,ly,lz)=>[cx+lx*c+lz*s, cy+ly, cz-lx*s+lz*c];
      quad(pt(-hw,-hh, hd),pt( hw,-hh, hd),pt( hw, hh, hd),pt(-hw, hh, hd),tileW,tileH,true);
      quad(pt( hw,-hh,-hd),pt(-hw,-hh,-hd),pt(-hw, hh,-hd),pt( hw, hh,-hd),tileW,tileH,true);
      quad(pt( hw,-hh, hd),pt( hw,-hh,-hd),pt( hw, hh,-hd),pt( hw, hh, hd),tileW,tileH,true);
      quad(pt(-hw,-hh,-hd),pt(-hw,-hh, hd),pt(-hw, hh, hd),pt(-hw, hh,-hd),tileW,tileH,true);
      if(!sidesOnly){
        quad(pt(-hw, hh, hd),pt( hw, hh, hd),pt( hw, hh,-hd),pt(-hw, hh,-hd),tileW,tileW,false);
        quad(pt(-hw,-hh,-hd),pt( hw,-hh,-hd),pt( hw,-hh, hd),pt(-hw,-hh, hd),tileW,tileW,false);
      }
    }
    function stadium(ax,az,bx,bz,r,y0,y1,segs,tileW,tileH){
      const dx=bx-ax, dz=bz-az, len=Math.hypot(dx,dz);
      if(len<0.05){ cyl(ax,az,r,y0,y1,segs,tileW,tileH); return; }
      const ang=Math.atan2(dz,dx), halfSeg=Math.max(8,Math.round(segs/2));
      cyl(bx,bz,r,y0,y1,halfSeg,tileW,tileH,ang-pi/2,pi);
      cyl(ax,az,r,y0,y1,halfSeg,tileW,tileH,ang+pi/2,pi);
      const nx=-dz/len, nz=dx/len;
      quad([ax+nx*r,y0,az+nz*r],[bx+nx*r,y0,bz+nz*r],[bx+nx*r,y1,bz+nz*r],[ax+nx*r,y1,az+nz*r],tileW,tileH,true);
      quad([bx-nx*r,y0,bz-nz*r],[ax-nx*r,y0,az-nz*r],[ax-nx*r,y1,az-nz*r],[bx-nx*r,y1,bz-nz*r],tileW,tileH,true);
    }
    function uslab(poly,y0,h,tileW,tileH){
      const y1=y0+h, pts=poly.map(([x,z])=>new T.Vector2(x,z));
      for(const [a,b,c] of T.ShapeUtils.triangulateShape(pts,[])){
        const [ax,az]=poly[a],[bx,bz]=poly[b],[cx,cz]=poly[c];
        const i0=pushV(cx,y1,cz,0,1,0,cx/tileW,cz/tileW);
        const i1=pushV(bx,y1,bz,0,1,0,bx/tileW,bz/tileW);
        const i2=pushV(ax,y1,az,0,1,0,ax/tileW,az/tileW);
        idx.push(i0,i1,i2);
        const j0=pushV(ax,y0,az,0,-1,0,ax/tileW,az/tileW);
        const j1=pushV(bx,y0,bz,0,-1,0,bx/tileW,bz/tileW);
        const j2=pushV(cx,y0,cz,0,-1,0,cx/tileW,cz/tileW);
        idx.push(j0,j1,j2);
      }
      let area=0;
      for(let i=0;i<poly.length;i++){
        const [x0,z0]=poly[i],[x1,z1]=poly[(i+1)%poly.length];
        area+=x0*z1-x1*z0;
      }
      for(let i=0;i<poly.length;i++){
        const j=(i+1)%poly.length;
        const p=area<0?poly[i]:poly[j], q=area<0?poly[j]:poly[i];
        quad([p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]],tileW,tileH,true);
      }
    }
    function finish(){
      if(!idx.length) return null;
      const geo=new T.BufferGeometry();
      geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
      geo.setAttribute("normal",new T.Float32BufferAttribute(nor,3));
      geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
      geo.setIndex(idx);
      geo.computeBoundingBox(); geo.computeBoundingSphere();
      const m=new T.Mesh(geo,material);
      targetGroup.add(m);
      return m;
    }
    return {quad,cyl,ubox,stadium,uslab,finish};
  }

  // =========================================================================
  // 1. CALIBRATED ARCHITECTURAL TEXTURES & MATERIALS
  // =========================================================================
  const tHi=far?512:1024;

  // 1A. Office Tower Curtain Wall: crisp per-floor silver-grey horizontal spandrels + fine vertical mullions
  //     + subtle per-pane tonal/reflection diversity over cool steel-blue-grey glass (14.jpg, 04.jpg-07.jpg)
  const officeMap=repeatTex(tHi,tHi,(c,W,H)=>{
    const r=hk.rng(200401);
    const cols=6, rows=4, pw=W/cols, fh=H/rows;
    c.fillStyle="#2b363f"; c.fillRect(0,0,W,H);
    for(let row=0;row<rows;row++){
      const y0=row*fh, spH=fh*0.24, glH=fh-spH;
      // Crisp silver-grey horizontal metallic spandrel band every single floor!
      const sg=c.createLinearGradient(0,y0+glH,0,y0+fh);
      sg.addColorStop(0,"#222a31"); sg.addColorStop(0.16,"#98a4ae");
      sg.addColorStop(0.55,"#697580"); sg.addColorStop(0.88,"#8f9ba6"); sg.addColorStop(1,"#20282f");
      c.fillStyle=sg; c.fillRect(0,y0+glH,W,spH);
      for(let col=0;col<cols;col++){
        const x0=col*pw, t=r();
        // Individual glass pane variation: rich unified cool steel-blue from ground to roof (26_tower_2016_02.jpg, 14.jpg!)
        const br=Math.round(30+t*22), bg=Math.round(54+t*24), bb=Math.round(74+t*26);
        const vg=c.createLinearGradient(0,y0,0,y0+glH);
        vg.addColorStop(0,`rgb(${br-10},${bg-12},${bb-12})`);
        vg.addColorStop(0.24,`rgb(${br+10},${bg+12},${bb+16})`);
        vg.addColorStop(0.84,`rgb(${br},${bg+3},${bb+6})`);
        vg.addColorStop(1,`rgb(${br-12},${bg-14},${bb-14})`);
        c.fillStyle=vg; c.fillRect(x0+3,y0+3,pw-6,glH-5);
        // Subtle floor slab shadow & office blinds inside glass
        if(r()<0.52){
          c.fillStyle=`rgba(195,208,218,${0.09+r()*0.10})`;
          c.fillRect(x0+4,y0+4,pw-8,glH*(0.16+r()*0.26));
        }
        if(r()<0.25){
          c.fillStyle="rgba(235,228,205,0.10)";
          c.fillRect(x0+6,y0+glH*0.44,pw-12,glH*0.22);
        }
        // Crisp dark gasket + fine silver vertical mullion every 1.65 m
        c.fillStyle="#1a2127"; c.fillRect(x0,y0,4,fh);
        c.fillStyle="#aeb8c0"; c.fillRect(x0+1.5,y0,2,fh);
      }
      // Bold crisp horizontal transom & shadow groove separating every floor
      c.fillStyle="#171e24"; c.fillRect(0,y0+glH-3,W,4);
      c.fillStyle="#bac4cc"; c.fillRect(0,y0+glH+1,W,3.5);
      c.fillStyle="#9da8b0"; c.fillRect(0,y0+fh-3,W,3);
    }
  });
  const officeRough=repeatTex(tHi/2,tHi/2,(c,W,H)=>{
    const cols=6, rows=4, pw=W/cols, fh=H/rows;
    c.fillStyle="#222222"; c.fillRect(0,0,W,H);
    for(let row=0;row<rows;row++){
      const y0=row*fh, glH=fh*0.76;
      c.fillStyle="#6c6c6c"; c.fillRect(0,y0+glH,W,fh-glH);
      for(let col=0;col<cols;col++){ c.fillStyle="#787878"; c.fillRect(col*pw,y0,3,fh); }
    }
  },true);
  const officeGlass=new T.MeshStandardMaterial({
    color:0xffffff, map:officeMap, roughness:1.0, roughnessMap:officeRough, metalness:0.30
  });
  // High height=3600 prevents HK_SKYLINE horizon haze from bleaching the upper half white (26_tower_2016_02.jpg!)
  hk.glass("office_glass",officeGlass,0.30,3600,1.65);

  // 1B. Warm Pewter-Bronze Metallic Horizontal Louvers (Office Tower refuge floors & crown, 04.jpg, 14.jpg!)
  const louverMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200402);
    c.fillStyle="#8a8172"; c.fillRect(0,0,W,H);
    const slats=36, sh=H/slats;
    for(let i=0;i<slats;i++){
      const y=i*sh;
      c.fillStyle="#b6ac9b"; c.fillRect(0,y,W,sh*0.44);
      c.fillStyle="#8b8171"; c.fillRect(0,y+sh*0.44,W,sh*0.24);
      c.fillStyle="#35312a"; c.fillRect(0,y+sh*0.68,W,sh*0.32);
    }
    for(let x=0;x<W;x+=W/2){
      c.fillStyle="#3b362e"; c.fillRect(x,0,4,H);
      c.fillStyle="#c4baa8"; c.fillRect(x+4,0,2,H);
      const k=Math.round((r()-0.5)*14);
      c.fillStyle=`rgba(${k>0?255:0},${k>0?255:0},${k>0?255:0},${Math.abs(k)/255})`;
      c.fillRect(x,0,W/2,H);
    }
  });
  const officeLouver=new T.MeshStandardMaterial({color:0xffffff,map:louverMap,roughness:0.40,metalness:0.52});
  hk.satin(officeLouver,0.30);

  // Fine dark charcoal horizontal architectural louvers (Cordis upper third curved corner band, 17.jpg!)
  const darkLouverMap=repeatTex(256,256,(c,W,H)=>{
    c.fillStyle="#24282d"; c.fillRect(0,0,W,H);
    for(let y=0;y<H;y+=6){
      c.fillStyle="#525860"; c.fillRect(0,y,W,2.5);
      c.fillStyle="#14171b"; c.fillRect(0,y+2.5,W,3.5);
    }
    c.fillStyle="#121518"; c.fillRect(0,0,2.5,H); c.fillRect(W/2,0,2.5,H);
  });
  const darkLouverMat=new T.MeshStandardMaterial({color:0xffffff,map:darkLouverMap,roughness:0.44,metalness:0.44});
  hk.satin(darkLouverMat,0.22);

  // Warm beige-taupe ventilation louvers (Cordis West podium & Mall south grilles)
  const warmLouverMap=repeatTex(256,256,(c,W,H)=>{
    c.fillStyle="#8a8174"; c.fillRect(0,0,W,H);
    for(let y=0;y<H;y+=8){
      c.fillStyle="#aba294"; c.fillRect(0,y,W,3.5);
      c.fillStyle="#575046"; c.fillRect(0,y+4.5,W,3.5);
    }
    c.fillStyle="#4c463d"; c.fillRect(0,0,3,H); c.fillRect(W/2,0,3,H);
  });
  const warmLouverMat=new T.MeshStandardMaterial({color:0xffffff,map:warmLouverMap,roughness:0.52,metalness:0.24});

  // Calibrated brushed metals
  const officeSpandrel=metal(0x636c74,.34);
  const officeCrownCap=metal(0x96a0aa,.36);
  // Gleaming brushed stainless steel street mega-columns (14.jpg, 19.jpg!)
  const officeColumn=new T.MeshStandardMaterial({color:0xdce1e6,roughness:0.24,metalness:0.72});
  hk.satin(officeColumn,0.44);
  const darkMetal=metal(0x262b30,.28);
  const crownMetal=metal(0x8c877c,.36);
  const bronzeTrim=metal(0x8a755e,.36); // warm champagne-bronze arcade fascia (16.jpg!)

  // 1C. Refined Narrow Horizontal-Course Warm Sandstone (Mall facade, 15.jpg, 16.jpg — low contrast, NO checkerboard!)
  const gSize=far?512:1024;
  const graniteMap=repeatTex(gSize,gSize,(c,W,H)=>{
    const r=hk.rng(200403);
    const cols=4, rows=12, sw=W/cols, sh=H/rows; // narrow horizontal sandstone courses (~2.4 m x 0.56 m!)
    c.fillStyle="#c5b398"; c.fillRect(0,0,W,H);
    for(let row=0;row<rows;row++){
      const offset=(row%2)*(sw*0.48), rowTone=(r()-0.5)*5;
      for(let col=-1;col<=cols;col++){
        const x0=col*sw+offset, y0=row*sh;
        const d=(r()-0.5)*7+rowTone;
        c.fillStyle=`rgb(${Math.round(202+d)},${Math.round(184+d*0.92)},${Math.round(157+d*0.84)})`;
        c.fillRect(x0,y0,sw,sh);
        // Subtle horizontal sedimentary sandstone grain
        for(let v=0;v<4;v++){
          const vy=y0+r()*sh, vh=sh*(0.08+r()*0.10);
          c.fillStyle=r()<0.5?"rgba(155,134,106,0.06)":"rgba(232,222,204,0.06)";
          c.fillRect(x0,vy,sw,vh);
        }
        // Subtle vertical rain-stain streaks beneath eaves
        if(r()<0.25){
          c.fillStyle="rgba(118,102,80,0.05)";
          c.fillRect(x0+r()*sw,y0,sw*0.18,sh);
        }
        // Crisp narrow mortar joints (horizontal stronger than vertical, matching 15.jpg & 16.jpg!)
        c.fillStyle="rgba(104,89,70,0.42)"; c.fillRect(x0,y0,sw,1.8);
        c.fillStyle="rgba(104,89,70,0.28)"; c.fillRect(x0,y0,1.4,sh);
      }
    }
  });
  const graniteRough=repeatTex(gSize/2,gSize/2,(c,W,H)=>{
    const r=hk.rng(200404);
    const cols=4, rows=12, sw=W/cols, sh=H/rows;
    c.fillStyle="#cccccc"; c.fillRect(0,0,W,H);
    for(let row=0;row<rows;row++){
      const off=(row%2)*(sw*0.48);
      for(let col=-1;col<=cols;col++){
        const k=Math.round(196+r()*22);
        c.fillStyle=`rgb(${k},${k},${k})`;
        c.fillRect(col*sw+off+1,row*sh+1,sw-2,sh-2);
      }
    }
  },true);
  const brazilGranite=new T.MeshStandardMaterial({color:0xffffff,map:graniteMap,roughness:1.0,roughnessMap:graniteRough,metalness:0.03});
  hk.weathered(brazilGranite,2.4,6.0);
  const graniteAccent=new T.MeshStandardMaterial({color:0xf3ece0,map:graniteMap,roughness:1.0,roughnessMap:graniteRough,metalness:0.03});
  hk.weathered(graniteAccent,2.0,5.0);
  const graniteDark=new T.MeshStandardMaterial({color:0x9e8c74,map:graniteMap,roughness:1.0,roughnessMap:graniteRough,metalness:0.04});
  hk.weathered(graniteDark,1.8,4.2);

  // 1D. Cordis Warm Stone Palette (ZERO cool blue-grey tiles! Matches 16.jpg, 18.jpg, 12.jpg, 22.jpg!)
  //     (1) Smooth warm cream travertine/limestone slabs (Cordis lobby entrance & piers, 16.jpg!)
  const travertineMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200421);
    const cols=2, rows=4, pw=W/cols, ph=H/rows;
    c.fillStyle="#d8ccba"; c.fillRect(0,0,W,H);
    for(let j=0;j<rows;j++) for(let i=0;i<cols;i++){
      const d=(r()-0.5)*10;
      c.fillStyle=`rgb(${Math.round(220+d)},${Math.round(209+d*0.95)},${Math.round(191+d*0.9)})`;
      c.fillRect(i*pw+2,j*ph+2,pw-4,ph-4);
      for(let v=0;v<6;v++){
        c.fillStyle=r()<0.5?"rgba(176,158,136,0.12)":"rgba(242,235,222,0.12)";
        c.fillRect(i*pw+2,j*ph+r()*ph,pw-4,2+r()*4);
      }
      c.fillStyle="rgba(96,84,70,0.48)"; c.fillRect(i*pw,j*ph,pw,2.2); c.fillRect(i*pw,j*ph,1.8,ph);
    }
  });
  const cordisTravertine=new T.MeshStandardMaterial({color:0xffffff,map:travertineMap,roughness:0.46,metalness:0.04});
  hk.weathered(cordisTravertine,1.2,4.0);

  //     (2) Warm buff-brown rough split-face ashlar stone (Cordis street pilasters, planters & terrace parapet, 18.jpg, 12.jpg!)
  const splitStoneMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200422);
    const cols=4, rows=10, sw=W/cols, sh=H/rows;
    c.fillStyle="#9b8368"; c.fillRect(0,0,W,H);
    for(let j=0;j<rows;j++){
      const off=(j%2)*(sw*0.5);
      for(let i=-1;i<=cols;i++){
        const d=(r()-0.5)*22;
        c.fillStyle=`rgb(${Math.round(170+d)},${Math.round(146+d*0.88)},${Math.round(118+d*0.78)})`;
        c.fillRect(i*sw+off+2,j*sh+2,sw-4,sh-4);
        c.fillStyle="rgba(232,216,192,0.22)"; c.fillRect(i*sw+off+2,j*sh+2,sw-4,3);
        c.fillStyle="rgba(72,56,40,0.58)"; c.fillRect(i*sw+off,j*sh,sw,2.4); c.fillRect(i*sw+off,j*sh,2.2,sh);
      }
    }
  });
  const cordisSplitStone=new T.MeshStandardMaterial({color:0xffffff,map:splitStoneMap,roughness:0.88,metalness:0.02});
  hk.weathered(cordisSplitStone,1.8,3.6);

  //     (3) Warm beige-buff honed limestone/sandstone ashlar (Cordis West & North podium + Mongkok Complex, 22.jpg, 16.jpg!)
  const westStoneMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200423);
    const cols=4, rows=6, pw=W/cols, ph=H/rows;
    c.fillStyle="#b8a286"; c.fillRect(0,0,W,H);
    for(let j=0;j<rows;j++){
      const off=(j%2)*(pw*0.35), rowWarm=(r()-0.5)*10;
      for(let i=-1;i<=cols;i++){
        const d=(r()-0.5)*18+rowWarm;
        const x0=i*pw+off, y0=j*ph;
        c.fillStyle=`rgb(${Math.round(202+d)},${Math.round(181+d*0.92)},${Math.round(152+d*0.84)})`;
        c.fillRect(x0+2,y0+2,pw-4,ph-4);
        // Natural horizontal honed-travertine sedimentary veins
        for(let v=0;v<6;v++){
          c.fillStyle=r()<0.5?"rgba(142,118,90,0.12)":"rgba(238,224,202,0.12)";
          c.fillRect(x0+2,y0+r()*ph,pw-4,1.5+r()*3.0);
        }
        // Subtle vertical rainwater stain streaks
        if(r()<0.35){
          c.fillStyle="rgba(104,88,68,0.08)";
          c.fillRect(x0+r()*pw,y0,pw*0.22,ph);
        }
        // Crisp recessed ashlar mortar joints
        c.fillStyle="rgba(86,72,56,0.56)"; c.fillRect(x0,y0,pw,2.4); c.fillRect(x0,y0,2.0,ph);
      }
    }
  });
  const cordisPodiumStone=new T.MeshStandardMaterial({color:0xffffff,map:westStoneMap,roughness:0.78,metalness:0.03});
  hk.weathered(cordisPodiumStone,2.6,4.5);

  //     (4) Bright luminous warm champagne-silver brushed aluminum panel cladding (Cordis curved corner & skybridge roofs, 17.jpg!)
  const aluPanelMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200409);
    const cols=2, rows=2, pw=W/cols, ph=H/rows;
    c.fillStyle="#dcd6ca"; c.fillRect(0,0,W,H);
    for(let j=0;j<rows;j++) for(let i=0;i<cols;i++){
      const k=Math.round(218+r()*14);
      const g=c.createLinearGradient(i*pw,j*ph,i*pw+pw,j*ph+ph);
      g.addColorStop(0,`rgb(${k+8},${k+5},${k})`);
      g.addColorStop(1,`rgb(${k-10},${k-12},${k-16})`);
      c.fillStyle=g; c.fillRect(i*pw+4,j*ph+4,pw-8,ph-8);
      // Subtle brushed metallic horizontal micro-sheen
      for(let s=0;s<14;s++){
        c.fillStyle=r()<0.5?"rgba(255,252,245,0.10)":"rgba(120,115,105,0.08)";
        c.fillRect(i*pw+4,j*ph+r()*ph,pw-8,2);
      }
      // Crisp dark anodized panel reveal seams matching 17.jpg!
      c.fillStyle="#3a3936"; c.fillRect(i*pw,j*ph,pw,4.0); c.fillRect(i*pw,j*ph,3.6,ph);
    }
  });
  const cordisPanelMat=new T.MeshStandardMaterial({color:0xffffff,map:aluPanelMap,roughness:0.34,metalness:0.26});
  hk.satin(cordisPanelMat,0.30);

  // Deep shadow recessed gallery glass for Cordis curved East podium (17.jpg!)
  const cordisGalleryGlass=new T.MeshStandardMaterial({color:0x131b22,roughness:0.18,metalness:0.28});
  hk.glass("cordis_gallery_glass",cordisGalleryGlass,0.22,36,2.0);

  // 1E. Glazing: Deep Blue-Green Atrium, Dark Mirror Entrance, Transparent Retail Shopfronts, Cordis Deep Teal Tower
  const atriumMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200405);
    c.fillStyle="#244f5c"; c.fillRect(0,0,W,H);
    const cols=4, rows=4, pw=W/cols, ph=H/rows;
    for(let j=0;j<rows;j++) for(let i=0;i<cols;i++){
      const k=r()*14;
      c.fillStyle=`rgb(${Math.round(32+k)},${Math.round(78+k)},${Math.round(92+k)})`;
      c.fillRect(i*pw+4,j*ph+4,pw-8,ph-8);
      c.fillStyle="#1e2a30"; c.fillRect(i*pw,j*ph,4,ph); c.fillRect(i*pw,j*ph,pw,4);
    }
  });
  const atriumGlass=new T.MeshStandardMaterial({color:0xffffff,map:atriumMap,roughness:0.16,metalness:0.28});
  hk.glass("atrium_glass",atriumGlass,0.48,82,2.0);
  if(!far){ atriumGlass.transparent=true; atriumGlass.opacity=0.38; }

  const entranceMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200406);
    c.fillStyle="#273138"; c.fillRect(0,0,W,H);
    const cols=4, rows=4, pw=W/cols, ph=H/rows;
    for(let j=0;j<rows;j++) for(let i=0;i<cols;i++){
      const k=Math.round((r()-0.5)*14);
      c.fillStyle=`rgb(${38+k},${48+k},${56+k})`;
      c.fillRect(i*pw+3,j*ph+3,pw-6,ph-6);
      c.fillStyle="#14191e"; c.fillRect(i*pw,j*ph,3.5,ph); c.fillRect(i*pw,j*ph,pw,3.5);
    }
  });
  const entranceGlass=new T.MeshStandardMaterial({color:0xffffff,map:entranceMap,roughness:0.16,metalness:0.34});
  hk.glass("entrance_glass",entranceGlass,0.34,1200,1.6);

  // Near-black smoked charcoal reflective curtain wall behind Argyle St LP logo & Happy Man (25_argyle_2021_08.jpg!)
  const argyleGlassMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200466);
    c.fillStyle="#080b0f"; c.fillRect(0,0,W,H);
    const cols=4, rows=4, pw=W/cols, ph=H/rows;
    for(let j=0;j<rows;j++) for(let i=0;i<cols;i++){
      const k=Math.round(r()*8);
      const g=c.createLinearGradient(0,j*ph,0,(j+1)*ph);
      g.addColorStop(0,`rgb(${10+k},${13+k},${17+k})`);
      g.addColorStop(0.5,`rgb(${15+k},${19+k},${24+k})`);
      g.addColorStop(1,`rgb(${8+k},${10+k},${14+k})`);
      c.fillStyle=g; c.fillRect(i*pw+4,j*ph+4,pw-8,ph-8);
      c.fillStyle="#040507"; c.fillRect(i*pw,j*ph,4,ph); c.fillRect(i*pw,j*ph,pw,4);
    }
  });
  const argyleEntranceGlass=new T.MeshStandardMaterial({
    color:0xffffff, map:argyleGlassMap, roughness:0.10, metalness:0.24
  });
  hk.glass("argyle_entrance_glass",argyleEntranceGlass,0.14,1600,1.6);

  const argyleMezzGlass=new T.MeshStandardMaterial({
    color:0x0e1318, roughness:0.10, metalness:0.24,
    transparent:!far, opacity:far?1.0:0.72, depthWrite:far
  });
  hk.glass("argyle_mezz_glass",argyleMezzGlass,0.14,1600,1.6);

  // Authentic semi-transparent tinted reflective storefront glass (glossy sky reflections + warm illuminated boutique interiors! 16.jpg, 19.jpg!)
  const shopGlass=new T.MeshStandardMaterial({
    color:0x3b4d5a, roughness:0.08, metalness:0.30,
    transparent:!far, opacity:far?1.0:0.42, depthWrite:far
  });
  hk.glass("shop_glass",shopGlass,far?0.36:0.46,18,2.0);

  // Clear pale-greenish skybridge glass with crisp white vertical mullions (16.jpg, 17.jpg!)
  const skybridgeGlass=new T.MeshStandardMaterial({
    color:0x9ac0c4, roughness:0.14, metalness:0.22,
    transparent:!far, opacity:far?1.0:0.34
  });
  hk.glass("skybridge_glass",skybridgeGlass,0.36,24,1.8);

  // Crystal-clear spider-glazed Cordis 3-storey hotel lobby pavilion (18.jpg, 08.jpg!)
  const lobbyGlass=new T.MeshStandardMaterial({
    color:0xc8dcd8, roughness:0.10, metalness:0.18,
    transparent:!far, opacity:far?1.0:0.24, depthWrite:far
  });
  hk.glass("cordis_lobby_glass",lobbyGlass,far?0.38:0.24,16,2.2);

  // Rich dark-contrast luxury retail boutique interiors (recessed 2.2 m behind reflective glass — ZERO flat milky cartoon! 16.jpg, 19.jpg!)
  const shopInteriorMap=repeatTex(1024,512,(c,W,H)=>{
    const r=hk.rng(200407);
    c.fillStyle="#1a1614"; c.fillRect(0,0,W,H);
    const bays=4, bw=W/bays;
    const wallCols=["#3b2a22","#232a36","#342428","#2a2d24"];
    const posterCols=["#8a2a38","#1f4b6e","#9c6c2e","#563058"];
    for(let i=0;i<bays;i++){
      const x0=i*bw;
      // Deep architectural interior perspective gradient (dark ceiling & floor, warm golden spotlight zone!)
      const g=c.createLinearGradient(0,0,0,H);
      g.addColorStop(0,"#1c1816"); g.addColorStop(0.14,wallCols[i]);
      g.addColorStop(0.68,"#2b231e"); g.addColorStop(1,"#161311");
      c.fillStyle=g; c.fillRect(x0+8,10,bw-16,H-18);
      // Warm amber ceiling spotlight cones falling into boutique interior
      for(let s=0;s<3;s++){
        const sx=x0+bw*(0.24+s*0.26);
        const cg=c.createRadialGradient(sx,32,4,sx,H*0.42,bw*0.36);
        cg.addColorStop(0,"rgba(255,232,184,0.72)");
        cg.addColorStop(0.45,"rgba(255,204,132,0.22)");
        cg.addColorStop(1,"rgba(255,180,100,0)");
        c.fillStyle=cg; c.fillRect(x0+10,12,bw-20,H*0.84);
        c.fillStyle="#fff6dc"; c.beginPath(); c.arc(sx,24,6,0,pi*2); c.fill();
      }
      // Illuminated boutique vitrine display cabinet with glowing backlit product shelves
      c.fillStyle="#181412"; c.fillRect(x0+18,H*0.22,bw*0.38,H*0.66);
      c.fillStyle="#ffe7bf"; c.fillRect(x0+22,H*0.25,bw*0.34,H*0.44);
      for(let sh=0;sh<3;sh++){
        const sy=H*(0.35+sh*0.11);
        c.fillStyle="#3a2d24"; c.fillRect(x0+22,sy,bw*0.34,5);
        for(let p=0;p<4;p++){
          c.fillStyle=p%2===0?"#c89c54":"#d46a6a";
          c.fillRect(x0+26+p*(bw*0.075),sy-14,10,14);
        }
      }
      // Backlit fashion/cosmetics vertical brand poster lightbox on right half
      c.fillStyle=posterCols[i]; c.fillRect(x0+bw*0.52,H*0.18,bw*0.38,H*0.64);
      const pg=c.createLinearGradient(x0+bw*0.52,H*0.18,x0+bw*0.90,H*0.82);
      pg.addColorStop(0,"rgba(255,235,200,0.35)"); pg.addColorStop(1,"rgba(20,16,24,0.45)");
      c.fillStyle=pg; c.fillRect(x0+bw*0.52,H*0.18,bw*0.38,H*0.64);
      c.fillStyle="rgba(255,246,228,0.82)";
      c.fillRect(x0+bw*0.58,H*0.26,bw*0.26,10);
      c.fillRect(x0+bw*0.62,H*0.72,bw*0.18,6);
      // Recessed dark-anodized glass shop entry door with stainless handles on bays 1 & 3
      if(i===1||i===3){
        c.fillStyle="#14161a"; c.fillRect(x0+bw*0.28,H*0.20,bw*0.44,H*0.78);
        const dg=c.createLinearGradient(0,H*0.20,0,H);
        dg.addColorStop(0,"#ffdda2"); dg.addColorStop(0.55,"#b88856"); dg.addColorStop(1,"#32241c");
        c.fillStyle=dg; c.fillRect(x0+bw*0.31,H*0.24,bw*0.38,H*0.72);
        c.fillStyle="#181a1e"; c.fillRect(x0+bw*0.495,H*0.24,4,H*0.72);
        c.fillStyle="#d8dde2"; c.fillRect(x0+bw*0.46,H*0.52,3,26); c.fillRect(x0+bw*0.52,H*0.52,3,26);
      }
      // Crisp dark anodized vertical architectural shopfront frame
      c.fillStyle="#18191c"; c.fillRect(x0,0,10,H);
      c.fillStyle="#484a50"; c.fillRect(x0+10,0,2,H);
    }
    c.fillStyle="#1c1b19"; c.fillRect(0,H-14,W,14);
  });
  const warmShopGlow=new T.MeshStandardMaterial({
    color:0xffffff, map:shopInteriorMap, roughness:0.50, metalness:0.05,
    emissive:0xffd292, emissiveMap:shopInteriorMap, emissiveIntensity:0.52
  });

  // Rich dark athletic flagship interior & backlit brand wall for right Argyle shopfront (NO pink-blue gradient paper! 19.jpg, 21.jpg!)
  const ledScreenMap=repeatTex(512,512,(c,W,H)=>{
    c.fillStyle="#141a24"; c.fillRect(0,0,W,H);
    const g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#1c2e4a"); g.addColorStop(0.5,"#18365c"); g.addColorStop(1,"#101822");
    c.fillStyle=g; c.fillRect(16,18,W-32,H-36);
    // Warm overhead spotlights + illuminated sportswear display racks & deep navy media screen
    for(let s=0;s<4;s++){
      const sx=W*(0.16+s*0.22);
      const rg=c.createRadialGradient(sx,24,4,sx,H*0.45,W*0.24);
      rg.addColorStop(0,"rgba(220,238,255,0.65)"); rg.addColorStop(1,"rgba(24,54,92,0)");
      c.fillStyle=rg; c.fillRect(16,18,W-32,H-36);
      c.fillStyle="#eef6ff"; c.beginPath(); c.arc(sx,22,5,0,pi*2); c.fill();
    }
    c.fillStyle="#2462a8"; c.fillRect(W*0.08,H*0.18,W*0.48,H*0.64);
    c.fillStyle="rgba(255,255,255,0.22)";
    c.beginPath(); c.moveTo(W*0.12,H*0.72); c.lineTo(W*0.36,H*0.26); c.lineTo(W*0.50,H*0.72); c.closePath(); c.fill();
    c.fillStyle="#f0e8dc"; c.fillRect(W*0.64,H*0.22,W*0.26,H*0.58);
    for(let sh=0;sh<4;sh++){ c.fillStyle="#262a30"; c.fillRect(W*0.66,H*(0.32+sh*0.11),W*0.22,4); }
    c.fillStyle="#181c22"; c.fillRect(0,0,12,H); c.fillRect(W-12,0,12,H); c.fillRect(W*0.58,0,8,H);
  });
  const ledScreenMat=new T.MeshStandardMaterial({
    color:0xffffff, map:ledScreenMap, roughness:0.32, metalness:0.08,
    emissive:0xcfe4ff, emissiveMap:ledScreenMap, emissiveIntensity:0.55
  });

  // Rich warm golden mall lobby interior backdrop visible through Argyle automatic doors (19.jpg, 21.jpg!)
  const lobbyDepthMap=repeatTex(1024,512,(c,W,H)=>{
    const g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#2a221c"); g.addColorStop(0.18,"#6c4e32");
    g.addColorStop(0.68,"#e8be7a"); g.addColorStop(0.84,"#b89872"); g.addColorStop(1,"#524438");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    // Warm golden ceiling light bays & mall arcade vanishing perspective
    for(let i=0;i<6;i++){
      const lx=W*(0.12+i*0.15);
      const rg=c.createRadialGradient(lx,H*0.18,8,lx,H*0.48,W*0.16);
      rg.addColorStop(0,"rgba(255,244,205,0.92)"); rg.addColorStop(0.5,"rgba(255,204,120,0.34)"); rg.addColorStop(1,"rgba(255,180,90,0)");
      c.fillStyle=rg; c.fillRect(0,0,W,H*0.86);
    }
    // Illuminated interior boutique portals & warm golden directory totem inside lobby
    c.fillStyle="#3a281e"; c.fillRect(W*0.06,H*0.24,W*0.22,H*0.64);
    c.fillStyle="#ffe8bc"; c.fillRect(W*0.08,H*0.28,W*0.18,H*0.54);
    c.fillStyle="#3a281e"; c.fillRect(W*0.72,H*0.24,W*0.22,H*0.64);
    c.fillStyle="#ffe8bc"; c.fillRect(W*0.74,H*0.28,W*0.18,H*0.54);
    // Central bright mall escalators & golden glowing hall depth
    c.fillStyle="#fff2d2"; c.fillRect(W*0.36,H*0.22,W*0.28,H*0.60);
    c.fillStyle="#484038"; c.fillRect(W*0.44,H*0.36,W*0.12,H*0.46);
    c.fillStyle="#ffd890"; c.fillRect(W*0.46,H*0.38,W*0.08,H*0.38);
  });
  const argyleLobbyMat=new T.MeshStandardMaterial({
    color:0xffffff, map:lobbyDepthMap, roughness:0.42, metalness:0.04,
    emissive:0xffd896, emissiveMap:lobbyDepthMap, emissiveIntensity:0.68
  });

  // Warm golden illuminated Spiral commercial gallery backdrop for Grand Atrium interior (10.jpg, 11.jpg, 13.jpg!)
  const spiralAtriumMap=repeatTex(1024,512,(c,W,H)=>{
    const r=hk.rng(200477);
    c.fillStyle="#7e5f44"; c.fillRect(0,0,W,H);
    const rows=4, rh=H/rows;
    for(let j=0;j<rows;j++){
      const y0=j*rh;
      // Warm glowing honey-amber commercial shopfront level
      const sg=c.createLinearGradient(0,y0,0,y0+rh*0.68);
      sg.addColorStop(0,"#fff0c8"); sg.addColorStop(0.5,"#f0c482"); sg.addColorStop(1,"#b88856");
      c.fillStyle=sg; c.fillRect(0,y0,W,rh*0.66);
      // Shop partitions & warm lit display windows
      for(let i=0;i<6;i++){
        const x0=i*(W/6);
        c.fillStyle="#4a382a"; c.fillRect(x0,y0,5,rh*0.66);
        c.fillStyle=i%2===0?"#ffdfa4":"#f6c696"; c.fillRect(x0+10,y0+10,W/6-20,rh*0.48);
        c.fillStyle="rgba(255,252,238,0.85)"; c.fillRect(x0+18,y0+14,W/6-36,10);
      }
      // Warm sandy-terracotta curved Spiral plaster balustrade band (10.jpg, 11.jpg!)
      c.fillStyle="#d8bea8"; c.fillRect(0,y0+rh*0.66,W,rh*0.30);
      c.fillStyle="#ffe2a4"; c.fillRect(0,y0+rh*0.64,W,5);
      c.fillStyle="#7a6250"; c.fillRect(0,y0+rh*0.95,W,rh*0.05);
    }
  });
  const spiralAtriumMat=new T.MeshStandardMaterial({
    color:0xffffff, map:spiralAtriumMap, roughness:0.46, metalness:0.04,
    emissive:0xffcf84, emissiveMap:spiralAtriumMap, emissiveIntensity:0.65
  });

  // Cordis Hotel 42-Storey Tower Curtain Wall: HIGH-CONTRAST dark recessed emerald-teal windows vs crisp silver-white grid (22.jpg, 23.jpg!)
  const cordisMap=repeatTex(tHi,tHi,(c,W,H)=>{
    const r=hk.rng(200408);
    const cols=4, rows=4, pw=W/cols, fh=H/rows;
    c.fillStyle="#dce2e6"; c.fillRect(0,0,W,H);
    for(let row=0;row<rows;row++){
      const y0=row*fh, spH=fh*0.30, winH=fh-spH;
      c.fillStyle="#d8dfe4"; c.fillRect(0,y0+winH,W,spH);
      for(let col=0;col<cols;col++){
        const x0=col*pw;
        for(let sub=0;sub<2;sub++){
          const sx=x0+sub*(pw/2), sw=pw/2, t=r();
          // Deep dark emerald-teal-blue recessed hotel guestroom glazing!
          const vr=Math.round(16+t*12), vg=Math.round(44+t*16), vb=Math.round(52+t*16);
          c.fillStyle=`rgb(${vr},${vg},${vb})`;
          c.fillRect(sx+4,y0+4,sw-8,winH-7);
          c.fillStyle="rgba(8,14,18,0.48)"; c.fillRect(sx+4,y0+4,sw-8,winH*0.26);
          if(r()<0.38){
            c.fillStyle="rgba(210,224,220,0.14)";
            c.fillRect(sx+6,y0+6,(sw-12)*(0.24+r()*0.30),winH-12);
          }
          c.fillStyle="#cfd6dc"; c.fillRect(sx,y0,4.5,winH);
        }
        c.fillStyle="#8a949c"; c.fillRect(x0,y0+winH,2,spH);
        c.fillStyle="#dce2e7"; c.fillRect(x0,y0,6.5,fh);
      }
      c.fillStyle="#223036"; c.fillRect(0,y0+winH-3,W,3.5);
      c.fillStyle="#a6b0b8"; c.fillRect(0,y0+fh-2,W,2);
    }
  });
  const cordisRough=repeatTex(tHi/2,tHi/2,(c,W,H)=>{
    const cols=4, rows=4, pw=W/cols, fh=H/rows;
    c.fillStyle="#202020"; c.fillRect(0,0,W,H);
    for(let row=0;row<rows;row++){
      const y0=row*fh, winH=fh*0.70;
      c.fillStyle="#6c6c6c"; c.fillRect(0,y0+winH,W,fh-winH);
      for(let col=0;col<cols;col++){ c.fillStyle="#686868"; c.fillRect(col*pw,y0,3.5,fh); }
    }
  },true);
  const cordisGlass=new T.MeshStandardMaterial({color:0xffffff,map:cordisMap,roughness:1.0,roughnessMap:cordisRough,metalness:0.28});
  hk.glass("cordis_glass",cordisGlass,0.20,2400,2.0);

  const mallVaultMat=metal(0xaab3ba,.40);
  const pergolaWhite=mat(0xdce0e3,.64,.12);
  hk.weathered(pergolaWhite,0.8,3.2);
  const cordisWhite=metal(0xdce2e6,.28);
  const cordisSilver=metal(0xc2c9cf,.42);
  const skybridgeSoffit=mat(0xd8dce0,.86,.04); // clean matte pale off-white skybridge underside (16.jpg, 12.jpg!)
  hk.weathered(skybridgeSoffit,0.4,2.8);
  const poolWater=mat(0x2ea6cf,.15,.14,{emissive:0x105870,emissiveIntensity:0.20});

  // 1F. Street Paving: Warm Reddish-Brown Argyle Brick Pavers (20.jpg, 21.jpg) & Dark Grey Shanghai St Concrete Pavers (16.jpg)
  const plazaMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200411);
    const cols=10, rows=20, bw=W/cols, bh=H/rows;
    c.fillStyle="#5a4940"; c.fillRect(0,0,W,H);
    for(let j=0;j<rows;j++){
      const off=(j%2)*(bw*0.5);
      for(let i=-1;i<=cols;i++){
        const warm=r()<0.55, k=(r()-0.5)*22;
        c.fillStyle=warm
          ?`rgb(${Math.round(146+k)},${Math.round(115+k*0.88)},${Math.round(101+k*0.80)})`
          :`rgb(${Math.round(126+k)},${Math.round(109+k*0.90)},${Math.round(100+k*0.86)})`;
        c.fillRect(i*bw+off+1.5,j*bh+1.5,bw-3,bh-3);
      }
    }
  });
  const plazaBrick=new T.MeshStandardMaterial({color:0xffffff,map:plazaMap,roughness:0.90,metalness:0.02});

  // Dark charcoal-grey rectangular concrete pavers for Shanghai St sidewalks (16.jpg!)
  const sidewalkMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200412);
    const cols=6, rows=12, pw=W/cols, ph=H/rows;
    c.fillStyle="#45484c"; c.fillRect(0,0,W,H);
    for(let j=0;j<rows;j++){
      const off=(j%2)*(pw*0.5);
      for(let i=-1;i<=cols;i++){
        const k=Math.round(92+r()*18);
        c.fillStyle=`rgb(${k},${k+1},${k+3})`;
        c.fillRect(i*pw+off+1.8,j*ph+1.8,pw-3.6,ph-3.6);
      }
    }
  });
  const sidewalkMat=new T.MeshStandardMaterial({color:0xffffff,map:sidewalkMap,roughness:0.92,metalness:0.01});

  const asphaltMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200413);
    c.fillStyle="#3a3e43"; c.fillRect(0,0,W,H);
    c.fillStyle="rgba(82,88,94,0.16)";
    c.fillRect(W*0.18,0,W*0.14,H); c.fillRect(W*0.68,0,W*0.14,H);
    for(let i=0;i<1800;i++){
      const v=r()<0.5?40:96;
      c.fillStyle=`rgba(${v},${v+2},${v+5},0.22)`;
      c.fillRect(r()*W,r()*H,2+r()*2,2+r()*2);
    }
  });
  const roadAsphalt=new T.MeshStandardMaterial({color:0xffffff,map:asphaltMap,roughness:0.95,metalness:0.01});

  const curbMat=mat(0x9a9ea4,.88,.02);
  hk.weathered(curbMat,0.4,1.8);
  const roofDeck=mat(0x63686d,.90,.04);
  hk.weathered(roofDeck,0.5,3.5);
  const yellowLine=mat(0xd9a830,.86,.02);
  const tactileYellow=mat(0xd8b236,.86,.02);
  const whiteLine=mat(0xdcdedf,.84,.02);

  // Oxidized dark charcoal-pewter antique bronze (upper) + rubbed warm burnished copper patina (lower coils! 20.jpg, 21.jpg!)
  // Note: CanvasTexture has flipY=true, so y=0 is v=1 (top arms) and y=H is v=0 (bottom ground coils)!
  const bronzeMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200455);
    const g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#3a3d40"); g.addColorStop(0.55,"#46484b");
    g.addColorStop(0.74,"#5c3825"); g.addColorStop(0.88,"#7d462a"); g.addColorStop(1,"#8c4f30");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    for(let i=0;i<440;i++){
      const y=r()*H, rad=8+r()*36;
      const warm=y>H*0.72;
      c.fillStyle=warm?"rgba(156,86,48,0.22)":"rgba(104,108,112,0.14)";
      c.beginPath(); c.arc(r()*W,y,rad,0,pi*2); c.fill();
    }
  });
  const bronzeRough=repeatTex(256,256,(c,W,H)=>{
    const r=hk.rng(200456);
    const g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#8c8c8c"); g.addColorStop(0.70,"#6c6c6c"); g.addColorStop(1,"#424242");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    for(let i=0;i<180;i++){
      const k=Math.round(64+r()*86);
      c.fillStyle=`rgba(${k},${k},${k},0.28)`;
      c.fillRect(r()*W,r()*H,14+r()*24,10+r()*20);
    }
  },true);
  const bronzeSculpt=new T.MeshStandardMaterial({
    color:0xffffff, map:bronzeMap, roughness:1.0, roughnessMap:bronzeRough, metalness:0.78
  });
  hk.satin(bronzeSculpt,0.36);

  // Thick beveled brushed champagne-gold metallic for Argyle entrance LP monogram (ZERO flat emissive washout! 19.jpg, 21.jpg!)
  const goldBrushMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200488);
    const g=c.createLinearGradient(0,0,W,H);
    g.addColorStop(0,"#e6cb92"); g.addColorStop(0.5,"#d2b06f"); g.addColorStop(1,"#b99555");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    for(let y=0;y<H;y+=2){
      const k=Math.round((r()-0.5)*22);
      c.fillStyle=`rgba(${k>0?255:90},${k>0?240:70},${k>0?200:40},0.16)`;
      c.fillRect(0,y,W,1.5);
    }
  });
  const goldMonogram=new T.MeshStandardMaterial({
    color:0xffffff, map:goldBrushMap, roughness:0.26, metalness:0.74
  });
  hk.satin(goldMonogram,0.52);

  // Dark natural terrace paving, Cordis South Garden materials (24_open_space_2013.jpg, 27_garden_2026_a.jpg, 32_garden_2022_29.jpg!)
  const shrubMat=mat(0x36542c,.92,.01,{vertexColors:true,side:T.DoubleSide});
  const purpleHedgeMat=mat(0x523140,.92,.01,{vertexColors:true,side:T.DoubleSide});
  const shrubBaseMat=mat(0x2d4525,.94,.01);
  hk.weathered(shrubBaseMat,0.6,2.2);

  // Lush multi-toned natural lawn grass (NO flat neon green! 27_garden_2026_a.jpg, 32_garden_2022_29.jpg!)
  const gardenLawnMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200471);
    c.fillStyle="#4c7a2d"; c.fillRect(0,0,W,H);
    for(let i=0;i<220;i++){
      const rad=12+r()*42, g0=Math.round(98+r()*42), r0=Math.round(58+r()*36), b0=Math.round(28+r()*22);
      c.fillStyle=`rgba(${r0},${g0},${b0},0.22)`;
      c.beginPath(); c.arc(r()*W,r()*H,rad,0,pi*2); c.fill();
    }
    for(let i=0;i<1600;i++){
      c.fillStyle=r()<0.5?"rgba(128,176,68,0.22)":"rgba(42,74,24,0.22)";
      c.fillRect(r()*W,r()*H,2,4+r()*5);
    }
  });
  const gardenLawnMat=new T.MeshStandardMaterial({color:0xffffff,map:gardenLawnMap,roughness:0.95,metalness:0.01});

  // Dark-grey horizontal split-stone retaining walls (27_garden_2026_a.jpg left!)
  const gardenWallMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200472);
    const cols=4, rows=16, sw=W/cols, sh=H/rows;
    c.fillStyle="#3a3d40"; c.fillRect(0,0,W,H);
    for(let j=0;j<rows;j++){
      const off=(j%2)*(sw*0.48);
      for(let i=-1;i<=cols;i++){
        const k=Math.round(68+r()*30);
        c.fillStyle=`rgb(${k},${k+2},${k+3})`;
        c.fillRect(i*sw+off+2,j*sh+2,sw-4,sh-3);
        c.fillStyle="rgba(165,168,172,0.18)"; c.fillRect(i*sw+off+2,j*sh+2,sw-4,2.5);
        c.fillStyle="rgba(22,24,26,0.68)"; c.fillRect(i*sw+off,j*sh,sw,2.4);
      }
    }
  });
  const gardenRetainingMat=new T.MeshStandardMaterial({color:0xffffff,map:gardenWallMap,roughness:0.90,metalness:0.03});
  hk.weathered(gardenRetainingMat,1.6,3.4);

  // Turquoise-teal square rubber safety tiles for upper children's playground (24_open_space_2013.jpg!)
  const playgroundMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200473);
    const n=8, s=W/n;
    c.fillStyle="#328c88"; c.fillRect(0,0,W,H);
    for(let j=0;j<n;j++) for(let i=0;i<n;i++){
      const d=(r()-0.5)*16;
      c.fillStyle=`rgb(${Math.round(58+d)},${Math.round(146+d)},${Math.round(140+d)})`;
      c.fillRect(i*s+2,j*s+2,s-4,s-4);
      c.fillStyle="rgba(26,64,62,0.34)"; c.fillRect(i*s,j*s,s,2); c.fillRect(i*s,j*s,2,s);
    }
  });
  const playgroundMat=new T.MeshStandardMaterial({color:0xffffff,map:playgroundMap,roughness:0.88,metalness:0.02});

  // Board-formed grey architectural concrete for spiral staircase (27_garden_2026_a.jpg, 32_garden_2022_29.jpg!)
  const gardenConcreteMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200474);
    c.fillStyle="#8a8f94"; c.fillRect(0,0,W,H);
    for(let y=0;y<H;y+=32){
      const k=Math.round(132+r()*18);
      c.fillStyle=`rgb(${k},${k+3},${k+5})`; c.fillRect(0,y,W,30);
      c.fillStyle="rgba(58,62,66,0.30)"; c.fillRect(0,y,W,2);
    }
    for(let i=0;i<240;i++){
      const k=Math.round(90+r()*70);
      c.fillStyle=`rgba(${k},${k+2},${k+4},0.10)`;
      c.fillRect(r()*W,r()*H,16+r()*32,6+r()*14);
    }
  });
  const gardenConcreteMat=new T.MeshStandardMaterial({color:0xffffff,map:gardenConcreteMap,roughness:0.82,metalness:0.04});
  hk.weathered(gardenConcreteMat,1.2,3.0);

  // Sunken dark reflective water pool beneath spiral stair (24_open_space_2013.jpg!)
  const darkPoolMat=new T.MeshStandardMaterial({color:0x0b161c,roughness:0.07,metalness:0.26});
  hk.glass("garden_pool_water",darkPoolMat,0.38,1200,1.0);

  // Light cool-grey stone tile paving for upper garden plaza & footpaths (24_open_space_2013.jpg!)
  const gardenStoneMap=repeatTex(512,512,(c,W,H)=>{
    const r=hk.rng(200475);
    const n=8, s=W/n;
    c.fillStyle="#8a9096"; c.fillRect(0,0,W,H);
    for(let j=0;j<n;j++) for(let i=0;i<n;i++){
      const k=Math.round(156+r()*24);
      c.fillStyle=`rgb(${k},${k+2},${k+4})`;
      c.fillRect(i*s+2,j*s+2,s-4,s-4);
      c.fillStyle="rgba(68,72,76,0.34)"; c.fillRect(i*s,j*s,s,2); c.fillRect(i*s,j*s,2,s);
    }
  });
  const gardenPlazaMat=new T.MeshStandardMaterial({color:0xffffff,map:gardenStoneMap,roughness:0.86,metalness:0.02});
  hk.weathered(gardenPlazaMat,0.6,2.8);
  // Warm amber-peach coffered porte-cochère ceiling soffit (27_garden_2026_a.jpg, 32_garden_2022_29.jpg!)
  const porteCochereMat=mat(0xe0aa72,.44,.04,{emissive:0xffb052,emissiveIntensity:0.74});

  // Emissive architectural / night materials (DAYTIME crown/domes cool metallic/glass, golden ONLY at night!)
  const towerDomeGlow=new T.MeshStandardMaterial({
    color:0x607382, roughness:0.24, metalness:0.34, emissive:0xffa738, emissiveIntensity:0.0
  });
  hk.glass("tower_dome_glass",towerDomeGlow,0.32,3600,1.5);
  const cordisDomeGlow=new T.MeshStandardMaterial({
    color:0x8e98a0, roughness:0.34, metalness:0.52, emissive:0xffa738, emissiveIntensity:0.0
  });
  hk.satin(cordisDomeGlow,0.34);

  const crownRimGlow=mat(0x9098a0,.34,.28,{emissive:0xffb240,emissiveIntensity:0.0});
  const cordisNightBand=mat(0xd4dade,.38,.26,{emissive:0xffb648,emissiveIntensity:0.0});
  const officeNightWin=mat(0x3a4a56,.35,.15,{emissive:0xffe0a6,emissiveIntensity:0.0});
  const atriumGlow=mat(0xffe8c6,.40,0,{emissive:0xffcf88,emissiveIntensity:0.42});
  const xpressLed=mat(0xe8f4ff,.30,0,{emissive:0x62d6ff,emissiveIntensity:0.36});
  const uplightGlow=mat(0xfff0cc,.40,0,{emissive:0xffcb66,emissiveIntensity:0.22});

  function stadium(g,m,ax,az,bx,bz,r,y0,y1,segs=far?16:32){
    const h=y1-y0, ym=(y0+y1)/2;
    tube(g,m,ax,ym,az,r,h,r,segs);
    tube(g,m,bx,ym,bz,r,h,r,segs);
    const dx=bx-ax, dz=bz-az, len=Math.hypot(dx,dz);
    if(len>0.05) box(g,m,(ax+bx)/2,ym,(az+bz)/2,r*2,h,len,Math.atan2(dx,dz));
  }
  function stadiumBand(g,m,ax,az,bx,bz,r,y,h,segs=far?16:32){
    stadium(g,m,ax,az,bx,bz,r,y-h/2,y+h/2,segs);
  }

  // Metric-UV merged collectors (1 draw call each!)
  const uvOffice=uvCollector(body,officeGlass);
  const uvOfficeRoof=uvCollector(roof,officeGlass);
  const uvLouver=uvCollector(body,officeLouver);
  const uvLouverRoof=uvCollector(roof,officeLouver);
  const uvGranite=uvCollector(body,brazilGranite);
  const uvGraniteAccent=uvCollector(body,graniteAccent);
  const uvGraniteDark=uvCollector(body,graniteDark);
  const uvCordisGlass=uvCollector(body,cordisGlass);
  const uvCordisPanel=uvCollector(body,cordisPanelMat);
  const uvCordisPodium=uvCollector(body,cordisPodiumStone);
  const uvCordisSplit=uvCollector(body,cordisSplitStone);
  const uvCordisTrav=uvCollector(base,cordisTravertine);
  const uvCordisGallery=uvCollector(body,cordisGalleryGlass);
  const uvDarkLouver=uvCollector(body,darkLouverMat);
  const uvWarmLouver=uvCollector(body,warmLouverMat);
  const uvAtrium=uvCollector(body,atriumGlass);
  const uvEntrance=uvCollector(base,entranceGlass);
  const uvArgyleGlass=uvCollector(base,argyleEntranceGlass);
  const uvShopBack=uvCollector(base,warmShopGlow);
  const uvLobbyDepth=uvCollector(base,argyleLobbyMat);
  const uvSpiralAtrium=uvCollector(body,spiralAtriumMat);
  const uvLed=uvCollector(base,ledScreenMat);
  const uvPlaza=uvCollector(ground,plazaBrick);
  const uvSidewalk=uvCollector(ground,sidewalkMat);
  const uvRoad=uvCollector(ground,roadAsphalt);
  const uvGardenWall=uvCollector(base,gardenRetainingMat);
  const uvGardenLawn=uvCollector(ground,gardenLawnMat);
  const uvPlayground=uvCollector(base,playgroundMat);
  const uvGardenPlaza=uvCollector(base,gardenPlazaMat);

  // =========================================================================
  // 2. GROUND PLAZAS, DARK-GREY SHANGHAI ST SIDEWALKS & CARRIAGEWAY (scenery)
  // =========================================================================
  // Argyle St corner plaza in warm reddish-brown interlocking brick pavers (20.jpg, 21.jpg!)
  const argylePlaza=[[-48.0, 89.2], [ 0.4, 89.2], [ 0.4, 42.0], [-48.0, 42.0]];
  uvPlaza.uslab(argylePlaza,-0.22,0.22,2.2,2.2);
  // Site A Shanghai St & Portland St mall sidewalks in dark charcoal-grey rectangular concrete pavers (16.jpg!)
  const mallSidewalk=[[-48.0, 42.0], [ 0.4, 42.0], [ 0.4,-93.6], [-30.6,-93.6], [-30.6,-76.2], [-48.0,-76.2]];
  uvSidewalk.uslab(mallSidewalk,-0.22,0.22,2.4,2.4);

  // Shanghai Street asphalt carriageway (X = -0.2 .. +15.8)
  uvRoad.ubox(7.8,-0.10,-2.2,16.0,0.20,183.0,0,8.0,8.0);
  box(ground,curbMat,-0.25,0.04,-2.2,0.26,0.08,183.0);
  box(ground,curbMat,15.85,0.04,-11.2,0.26,0.08,165.0);
  // Bright yellow tactile kerb guide strips along BOTH Shanghai Street sidewalks (16.jpg, 29_garden_2022_25.jpg!)
  box(ground,tactileYellow,16.42,0.012,-11.0,0.38,0.015,161.0);
  box(ground,tactileYellow,-0.78,0.012,-14.0,0.38,0.015,152.0);
  // Double yellow no-stopping lines & dashed central lane divider
  box(ground,yellowLine,0.35,0.01,-2.2,0.12,0.015,180.0);
  box(ground,yellowLine,0.62,0.01,-2.2,0.12,0.015,180.0);
  box(ground,yellowLine,15.10,0.01,-11.2,0.12,0.015,163.0);
  box(ground,yellowLine,15.37,0.01,-11.2,0.12,0.015,163.0);
  for(let z=-86;z<=84;z+=7.5) box(ground,whiteLine,7.8,0.01,z,0.16,0.015,3.2);
  for(let x=1.4;x<=14.2;x+=1.35) box(ground,whiteLine,x,0.012,-40.2,0.58,0.016,3.2);

  // Site B dark-grey concrete sidewalk (Cordis Hong Kong + Mongkok Complex + South Garden L-parcel clear of SW apartment tower!)
  const siteBGround=[[15.8, 71.0], [47.2, 71.0], [47.2,-73.0], [32.6,-73.0], [32.6,-93.6], [15.8,-93.6]];
  uvSidewalk.uslab(siteBGround,-0.22,0.22,2.4,2.4);

  // Argyle Street northern kerb edge strip
  box(ground,curbMat,-23.8,0.04,89.15,48.6,0.08,0.28);
  uvRoad.ubox(-23.8,-0.10,91.2,48.6,0.20,3.8,0,8.0,8.0);
  box(ground,yellowLine,-23.8,0.01,89.65,48.2,0.015,0.14);

  // =========================================================================
  // 3. LANGHAM PLACE OFFICE TOWER (59 storeys, sleek flush-radius horizontally-louvered crown — 14.jpg, 04-07.jpg, 23.jpg!)
  // =========================================================================
  const OT={
    s0:[-35.30,53.59], s1:[-27.81,60.93], s2:[-20.32,68.27], s3:[-12.83,75.60],
    neA:[-41.21,65.76], neB:[-25.70,82.02],
    swA:[-23.07,47.91], swB:[-7.30,63.15],
    rMain:10.85, rStep:10.82, rNE:5.42, rSW:5.62,
    ref1:[62.0,70.0], ref2:[166.0,174.0],
    hCheek:236.0, hS3:240.0, hS2:243.5, hS1:240.0, hS0:240.0, hDomeTop:253.2
  };
  const segT=far?18:36, otTW=9.9, otTH=14.88; // 6 panes (1.65 m) x 4 floors (3.72 m)

  // Ground-floor cylinders strictly on NW/Shanghai St corner (s3) and SE core (s0) so Argyle 45° entrance porch is 100% CARVED OPEN!
  uvOffice.cyl(OT.s3[0],OT.s3[1],OT.rMain-0.95,0.0,16.5,segT,otTW,otTH);
  uvOffice.cyl(OT.s0[0],OT.s0[1],OT.rMain-0.95,0.0,16.5,segT,otTW,otTH);
  // Continuous mirror-reflective tower shaft from y=16.5 up to continuous horizontally-louvered upper crown (y=231.0..240.0! 06.jpg, 14.jpg!)
  uvOffice.stadium(...OT.s0,...OT.s3,OT.rMain,16.5,OT.ref1[0],segT,otTW,otTH);
  uvOffice.stadium(...OT.s0,...OT.s3,OT.rMain,OT.ref1[1],OT.ref2[0],segT,otTW,otTH);
  uvOffice.stadium(...OT.s0,...OT.s3,OT.rMain,OT.ref2[1],231.0,segT,otTW,otTH);
  uvLouverRoof.stadium(...OT.s0,...OT.s3,OT.rMain+0.02,231.0,OT.hS3,segT,2.8,2.8);

  // Two warm pewter-bronze finely louvered refuge/mechanical drums (04.jpg, 14.jpg!)
  uvLouver.stadium(...OT.s0,...OT.s3,OT.rMain-0.12,OT.ref1[0],OT.ref1[1],segT,3.4,3.4);
  uvLouver.stadium(...OT.s0,...OT.s3,OT.rMain-0.12,OT.ref2[0],OT.ref2[1],segT,3.4,3.4);
  for(const y of [16.5,OT.ref1[0],OT.ref1[1],OT.ref2[0],OT.ref2[1]]){
    stadiumBand(body,officeSpandrel,...OT.s0,...OT.s3,OT.rMain+0.15,y,0.48,segT);
  }

  // Sleek continuous flush-radius horizontally-louvered curved crown (ZERO concentric wedding-cake tiers, ZERO wire dome! 06.jpg, 14.jpg, 23.jpg!)
  // Recessed dark weathered gravel roof decks inside slim metallic coping rings (NO bright flat grey pancakes!)
  stadiumBand(roof,roofDeck,...OT.s0,...OT.s3,OT.rMain-0.24,OT.hS3-0.14,0.28,segT);
  stadiumBand(roof,officeSpandrel,...OT.s0,...OT.s3,OT.rMain+0.10,OT.hS3+0.12,0.52,segT);
  // Subtle curved louvered transition shoulder wrapping s0..s2 seamlessly into the full-radius lpTowerCrown on s0!
  uvLouverRoof.stadium(...OT.s0,...OT.s2,OT.rStep,OT.hS3,OT.hS2,segT,3.0,3.0);
  stadiumBand(roof,roofDeck,...OT.s0,...OT.s2,OT.rStep-0.24,OT.hS2-0.14,0.28,segT);
  stadiumBand(roof,officeSpandrel,...OT.s0,...OT.s2,OT.rStep+0.10,OT.hS2+0.10,0.44,segT);
  stadiumBand(roof,crownRimGlow,...OT.s0,...OT.s2,OT.rStep+0.18,OT.hS2-0.35,0.26,segT);
  tube(roof,crownRimGlow,OT.s0[0],OT.hS0+11.2,OT.s0[1],OT.rMain+0.16,0.28,OT.rMain+0.16,segT);

  // Flanking diagonal cheek lobes + bright white structural columns & V-braces inside recessed refuge crevices (04.jpg, 14.jpg!)
  for(const [ax,az,bx,bz,r,isNE] of [
    [...OT.neA,...OT.neB,OT.rNE,true],
    [...OT.swA,...OT.swB,OT.rSW,false]
  ]){
    const cs=far?14:24;
    if(!isNE) uvOffice.stadium(ax,az,bx,bz,r-0.6,0.0,16.2,cs,otTW,otTH);
    uvOffice.stadium(ax,az,bx,bz,r,16.2,OT.ref1[0],cs,otTW,otTH);
    uvOffice.stadium(ax,az,bx,bz,r,OT.ref1[1],OT.ref2[0],cs,otTW,otTH);
    uvOffice.stadium(ax,az,bx,bz,r,OT.ref2[1],OT.hCheek,cs,otTW,otTH);
    for(const [y0,y1] of [OT.ref1,OT.ref2]){
      // Warm pewter louvered recessed core (NOT pitch black!) — preserves exact spatial probe #4!
      stadium(body,officeLouver,ax,az,bx,bz,r-2.3,y0,y1,far?10:16);
      stadiumBand(body,officeSpandrel,ax,az,bx,bz,r+0.12,y0,0.44,cs);
      stadiumBand(body,officeSpandrel,ax,az,bx,bz,r+0.12,y1,0.44,cs);
      const mx=(ax+bx)/2, mz=(az+bz)/2;
      const nx=isNE?-0.707:0.707, nz=isNE?0.707:-0.707;
      // Bold bright white structural columns & diagonal V-bracing visible in BOTH outer cheek AND lobe crevices (04.jpg!)
      const pA=[ax+nx*(r-0.75),y0,az+nz*(r-0.75)];
      const pM=[mx+nx*(r-0.75),y1,mz+nz*(r-0.75)];
      const pB=[bx+nx*(r-0.75),y0,bz+nz*(r-0.75)];
      tube(body,cordisWhite,pA[0],(y0+y1)/2,pA[2],0.68,y1-y0,0.68,far?8:14);
      tube(body,cordisWhite,pB[0],(y0+y1)/2,pB[2],0.68,y1-y0,0.68,far?8:14);
      beam(body,cordisWhite,pA,pM,0.54,0.54);
      beam(body,cordisWhite,pB,pM,0.54,0.54);
      // Exposed white structural columns standing prominently right in the lobe-crevice notch (04.jpg!)
      const dx=bx-ax, dz=bz-az, dl=Math.hypot(dx,dz);
      const tx=dx/dl, tz=dz/dl;
      for(const [cx,cz] of [[ax-tx*(r-0.9),az-tz*(r-0.9)],[bx+tx*(r-0.9),bz+tz*(r-0.9)]]){
        tube(body,cordisWhite,cx,(y0+y1)/2,cz,0.64,y1-y0,0.64,far?8:14);
      }
      if(!far){
        beam(body,cordisWhite,[ax+nx*(r-0.75),y1,az+nz*(r-0.75)],[mx+nx*(r-0.75),y0,mz+nz*(r-0.75)],0.44,0.44);
        beam(body,cordisWhite,[bx+nx*(r-0.75),y1,bz+nz*(r-0.75)],[mx+nx*(r-0.75),y0,mz+nz*(r-0.75)],0.44,0.44);
      }
    }
    // Recessed dark mechanical roof deck + crisp parapet coping on cheek lobes (NO bright blank grey flats!)
    stadiumBand(roof,roofDeck,ax,az,bx,bz,r-0.20,OT.hCheek-0.12,0.24,cs);
    stadiumBand(roof,officeSpandrel,ax,az,bx,bz,r+0.08,OT.hCheek+0.12,0.50,cs);
    if(!far) stadiumBand(roof,officeLouver,ax,az,bx,bz,r-1.8,OT.hCheek+0.65,1.25,far?10:16);
  }

  // Subtle projecting stainless horizontal accent rails every 4 floors (04.jpg, 14.jpg)
  const ringStep=far?29.76:14.88;
  for(let y=24.0;y<OT.hS3-2;y+=ringStep){
    if((y>OT.ref1[0]-2&&y<OT.ref1[1]+2)||(y>OT.ref2[0]-2&&y<OT.ref2[1]+2)) continue;
    stadiumBand(body,officeSpandrel,...OT.s0,...OT.s3,OT.rMain+0.11,y,0.20,far?14:28);
  }

  // Night-only golden glowing drum core tucked cleanly inside full-radius louvered lpTowerCrown (NO wire dome!)
  const domeGeo=new T.SphereGeometry(1,far?16:36,far?10:18,0,pi*2,0,pi/2);
  if(far){
    uvLouverRoof.cyl(OT.s0[0],OT.s0[1],OT.rMain,OT.hS0,OT.hS0+11.2,16,3.0,3.0);
    tube(roof,crownMetal,OT.s0[0],OT.hS0+11.5,OT.s0[1],OT.rMain-0.3,1.2,OT.rMain-2.8,16);
  }else{
    tube(roof,towerDomeGlow,OT.s0[0],OT.hS0+5.6,OT.s0[1],OT.rMain-0.22,11.0,OT.rMain-0.22,28);
  }

  // Office Tower Street Colonnade: Sleek Reflective Stainless Mega-Columns + Bright Glazed Retail / LED Screens (14.jpg, 19.jpg!)
  // ZERO 3-storey pure-black solid drum!
  for(let k=0;k<7;k++){
    const a=-0.35+k*0.48;
    const cx=OT.s3[0]+(OT.rMain-0.35)*Math.cos(a);
    const cz=OT.s3[1]+(OT.rMain-0.35)*Math.sin(a);
    tube(base,officeColumn,cx,8.25,cz,0.78,16.5,0.78,far?10:20);
  }
  // Vibrant glowing ground-level retail storefronts & LED display bays visible behind the NW street columns (14.jpg!)
  uvShopBack.cyl(OT.s3[0],OT.s3[1],OT.rMain-1.25,0.1,5.2,far?10:20,7.5,5.0,-0.45,1.65);
  uvLed.cyl(OT.s3[0],OT.s3[1],OT.rMain-1.22,0.4,5.0,far?8:16,5.2,4.6,1.20,1.55);
  // Crisp slim dark-charcoal curved slab-edge spandrel bands ONLY (not solid black floors! 14.jpg, 19.jpg!)
  for(const yL of [5.4,10.8,16.1]){
    tube(base,darkMetal,OT.s3[0],yL,OT.s3[1],OT.rMain-0.12,0.52,OT.rMain-0.12,far?14:28);
  }
  stadiumBand(base,darkMetal,...OT.neA,...OT.neB,OT.rNE+0.24,16.25,0.68,far?12:24);
  stadiumBand(base,darkMetal,...OT.neA,...OT.neB,OT.rNE+0.16,21.40,0.48,far?12:24);

  // Gleaming stainless mega-columns flanking the Argyle/Portland 45° main entrance (19.jpg, 21.jpg!)
  for(const [cx,cz,r] of [[-44.10,68.20,0.84],[-27.95,84.10,0.84],[-44.50,60.50,0.78],[-22.50,84.60,0.78]]){
    tube(base,officeColumn,cx,8.25,cz,r,16.5,r,far?10:20);
  }

  // =========================================================================
  // 3B. TRULY CARVED 5.5 m DEEP RECESSED ARGYLE STREET MAIN ENTRANCE PORCH (19.jpg, 21.jpg!)
  //     ZERO steps! ZERO blocking blue wall! Deep dark downlit porch + open glass sliding doors + warm lobby!
  //     Spatial probe #1 (-36.5,2.0,76.7) -> (0.707,0,-0.707) passes straight through open doors & hits lobby at (-31.23,71.43) = 7.45 m!
  // =========================================================================
  const entRot=-pi/4;
  // Deep overhanging dark charcoal double-height porch soffit ceiling (y = 15.85 m, projects out over porch to -36.0, 76.2!)
  box(base,darkMetal,-35.4,15.85,75.6,21.5,0.42,8.2,entRot);
  // Near-black smoked charcoal glass curtain wall behind thick bevelled champagne-gold LP & LANGHAM PLACE (y = 7.2..16.0 m! 25_argyle_2021_08.jpg!)
  uvArgyleGlass.ubox(-31.8,11.6,72.0,19.8,8.8,0.28,entRot,3.4,3.6);
  // Dark smoked charcoal mezzanine glazing above entrance doorway (y = 4.45..7.2 m! 25_argyle_2021_08.jpg!)
  box(base,argyleMezzGlass,-32.4,5.82,72.6,8.6,2.75,0.14,entRot);
  box(base,mat(0x161a20,.65,.08),-31.3,5.82,71.5,8.2,2.65,0.22,entRot);
  // Deep recessed lower porch dark ceiling soffit right above doorway (y = 4.42 m, tucked cleanly inside porch!)
  box(base,darkMetal,-33.2,4.42,73.4,8.6,0.26,3.6,entRot);
  // BRIGHT WARM GOLDEN ILLUMINATED MALL LOBBY INTERIOR at exact probe #1 target (-31.05, 71.25 -> hits at 7.45 m!)
  uvLobbyDepth.ubox(-31.05,2.22,71.25,11.6,4.44,0.34,entRot,11.6,4.44);
  // Recessed dark-anodized automatic glass doorway portal at (-33.4, 73.6): 4.2 m WIDE OPEN center + flanked glass door leaves!
  box(base,darkMetal,-36.0,2.15,71.0,0.22,4.30,0.28,entRot);
  box(base,darkMetal,-34.9,2.15,72.1,0.16,4.30,0.24,entRot);
  box(base,darkMetal,-31.9,2.15,75.1,0.16,4.30,0.24,entRot);
  box(base,darkMetal,-30.8,2.15,76.2,0.22,4.30,0.28,entRot);
  box(base,shopGlass,-35.45,2.15,71.55,1.45,4.20,0.10,entRot);
  box(base,shopGlass,-31.35,2.15,75.65,1.45,4.20,0.10,entRot);
  box(base,darkMetal,-33.4,4.22,73.6,7.8,0.44,0.36,entRot); // crisp slender dark doorway fascia transom (21.jpg!)

  // Authentic Projecting 2-Storey Corner Flagship Shopfronts framing the recessed Argyle entrance (19.jpg, 21.jpg, 25_argyle_2021_08.jpg!)
  // Left Flagship (Swarovski-style curved boutique): dark-framed transparent reflective vitrine + glowing boutique interior + silver crystal-rod fascia!
  box(base,darkMetal,-39.5,4.62,69.8,6.9,0.26,2.8,entRot);
  box(base,shopGlass,-40.3,2.30,70.6,6.6,4.60,0.16,entRot);
  uvShopBack.ubox(-38.6,2.30,68.9,6.2,4.50,0.26,entRot,6.2,4.5);
  box(base,darkMetal,-42.6,2.30,68.3,0.22,4.60,2.8,entRot);
  box(base,darkMetal,-37.4,2.30,73.5,0.22,4.60,2.8,entRot);
  box(base,darkMetal,-39.6,2.30,71.3,0.14,4.60,0.22,entRot);
  // Right Flagship: warm travertine upper box + dark smoked reflective glass vitrine over warm interior (25_argyle_2021_08.jpg!)
  uvCordisTrav.ubox(-28.8,5.88,80.1,7.4,2.55,3.2,entRot,3.6,2.5);
  box(base,argyleMezzGlass,-29.6,2.30,80.9,7.0,4.60,0.16,entRot);
  uvShopBack.ubox(-27.9,2.30,79.2,6.6,4.50,0.26,entRot,6.6,4.5);
  box(base,darkMetal,-31.4,2.30,77.9,0.24,4.60,2.2,entRot);
  box(base,darkMetal,-26.8,2.30,82.8,0.24,4.60,2.2,entRot);
  box(base,darkMetal,-29.6,2.30,80.9,0.14,4.60,0.22,entRot);

  // =========================================================================
  // 4. LANGHAM PLACE SHOPPING MALL (15 storeys, inward-canted sandstone prow & glass atrium)
  // =========================================================================
  // 4A. Ground-Floor Active Luxury Retail Arcade (Portland St, Shanghai St, Shantung St — real recessed 3D unique shop alcoves in close! 16.jpg!)
  uvGraniteDark.ubox(-23.5,2.60,-16.0,22.2,5.20,118.0,0,7.2,5.4);
  // Warm champagne-bronze brushed metallic upper shopfront fascia band along BOTH streets (16.jpg!)
  box(base,bronzeTrim,-37.48,4.72,-12.0,0.48,0.92,112.0);
  box(base,bronzeTrim,-9.02,4.72,-10.0,0.48,0.92,108.0);
  // Dark interior retail ceiling soffits & reflective storefront glazing; close tier populates 28 UNIQUE 3D recessed shop alcoves in details.js!
  box(base,darkMetal,-36.2,4.35,-8.0,2.4,0.16,104.0);
  box(base,shopGlass,-37.38,2.15,-8.0,0.10,4.25,104.0);
  box(base,darkMetal,-10.3,4.35,-6.0,2.4,0.16,100.0);
  box(base,shopGlass,-9.12,2.15,-6.0,0.10,4.25,100.0);
  if(far){
    uvShopBack.ubox(-35.25,2.15,-8.0,0.24,4.20,102.0,0,10.5,4.2);
    uvShopBack.ubox(-11.25,2.15,-6.0,0.24,4.20,98.0,0,10.5,4.2);
  }
  // Articulated arcade piers with dark mullion reveals & brushed stainless-steel base plinths (16.jpg, eye-near 124°/79°/34°!)
  for(let z=-56;z<=42;z+=7.0){
    box(base,bronzeTrim,-37.48,2.20,z,0.44,4.35,0.50);
    box(base,officeColumn,-37.48,0.28,z,0.50,0.56,0.56);
    box(base,darkMetal,-37.42,2.15,z+3.5,0.14,4.25,0.12);
    box(base,bronzeTrim,-9.02,2.20,z,0.44,4.35,0.50);
    box(base,officeColumn,-9.02,0.28,z,0.50,0.56,0.56);
    box(base,darkMetal,-9.08,2.15,z+3.5,0.14,4.25,0.12);
  }

  // 4B. Sculptural Inward-Canted Faceted Sandstone Podium (Portland St & Shanghai St, 15.jpg, 16.jpg!)
  const podiumMidPoly=[
    [-43.9,-76.5], [-43.9,-9.8], [-38.6,-6.5], [-38.6,43.2],
    [-8.4,43.2], [-8.4,-6.5], [-2.8,-9.8], [-2.8,-76.5]
  ];
  uvGranite.uslab(podiumMidPoly,5.1,10.1,9.6,6.8);
  // True bold inward-canted polygonal overhanging sandstone wedges on BOTH Portland St (-X) AND Shanghai St (+X)!
  function cantedProw(xInner,xBot,xTop,yBot,yTop,z0,z1,signX){
    const a=[xBot,yBot,z0], b=[xBot,yBot,z1], c=[xTop,yTop,z1], d=[xTop,yTop,z0];
    if(signX<0) uvGranite.quad(a,b,c,d,9.6,6.8,true); else uvGranite.quad(b,a,d,c,9.6,6.8,true);
    const t0=[xInner,yTop,z0], t1=[xInner,yTop,z1];
    if(signX<0) uvGranite.quad(d,c,t1,t0,9.6,9.6,false); else uvGranite.quad(c,d,t0,t1,9.6,9.6,false);
    const s0=[xInner,yBot,z0], s1=[xInner,yBot,z1];
    if(signX<0) uvGraniteDark.quad(s0,s1,b,a,6.0,6.0,false); else uvGraniteDark.quad(s1,s0,a,b,6.0,6.0,false);
    if(signX<0){
      uvGranite.quad(s0,a,d,t0,9.6,6.8,true);
      uvGranite.quad(b,s1,t1,c,9.6,6.8,true);
    }else{
      uvGranite.quad(a,s0,t0,d,9.6,6.8,true);
      uvGranite.quad(s1,b,c,t1,9.6,6.8,true);
    }
  }
  cantedProw(-38.5,-38.8,-43.4,5.2,17.8,-8.5,42.8,-1); // Bold tall Portland St sculptural inward-canted sandstone prow (15.jpg!)
  cantedProw(-8.5,-8.2,-5.2,5.2,15.2,-8.5,42.8,1);    // Shanghai St sculptural inward-canted sandstone prow (16.jpg!)

  // 4C. Southern Sandstone Monolith ("The Spiral & Cinema Box", Z = -76.5 .. -7.5, y = 15..71.2 m)
  //     Clean low-contrast narrow horizontal-course warm sandstone (NO checkerboard, NO heavy black bars!)
  uvGranite.ubox(-23.4,43.1,-42.0,41.1,56.2,69.0,0,9.6,6.8);
  uvGraniteAccent.ubox(-44.12,43.1,-14.0,0.48,55.6,13.5,0,9.6,6.8);
  uvGraniteAccent.ubox(-44.12,43.1,-69.5,0.48,55.6,14.0,0,9.6,6.8);
  uvGraniteAccent.ubox(-2.68,43.1,-14.0,0.48,55.6,13.5,0,9.6,6.8);
  uvGraniteAccent.ubox(-2.68,43.1,-69.5,0.48,55.6,14.0,0,9.6,6.8);
  // Subtle recessed sandstone architectural shadow joints (delicate warm stone trim, NOT harsh black lines!)
  for(const yR of [30.0,49.0,68.5]){
    box(body,graniteDark,-44.00,yR,-42.0,0.10,0.14,69.0);
    box(body,graniteDark,-2.80,yR,-42.0,0.10,0.14,69.0);
  }
  // Sculptural tapered white-silver vertical architectural fin on Portland St granite edge (19.jpg!)
  tube(body,cordisWhite,-44.45,38.0,-10.8,0.42,42.0,0.16,far?8:14);

  // Stepped South Shantung Street Wing (Z = -92.2 .. -76.5, X = -30.2 .. -2.7)
  uvGranite.ubox(-16.45,27.0,-84.35,27.46,54.0,15.7,0,9.6,6.8);
  box(body,roofDeck,-16.45,54.15,-84.35,26.6,0.30,14.8);
  uvGraniteDark.ubox(-16.45,54.7,-92.0,27.5,1.2,0.55,0,9.6,6.8);
  uvGraniteDark.ubox(-30.0,54.7,-84.35,0.55,1.2,15.7,0,9.6,6.8);
  uvGraniteDark.ubox(-2.9,54.7,-84.35,0.55,1.2,15.7,0,9.6,6.8);
  for(const xCol of [-24.0,-16.45,-8.9]){
    uvWarmLouver.ubox(xCol,21.0,-92.24,4.8,3.2,0.16,0,1.8,1.8);
    uvWarmLouver.ubox(xCol,33.0,-92.24,4.8,3.2,0.16,0,1.8,1.8);
  }
  box(base,shopGlass,-16.45,2.40,-92.25,18.0,4.60,0.18);
  uvShopBack.ubox(-16.45,2.30,-91.45,17.2,4.20,0.22,0,9.0,4.2);
  box(base,bronzeTrim,-16.45,4.90,-92.85,19.4,0.55,1.65);

  // 4D. 9-Storey Deep Blue-Green Reflective Glass Grand Atrium & Outward-Canting Faceted Glass Box (15.jpg, 19.jpg!)
  uvAtrium.ubox(-37.1,46.0,18.0,0.32,61.5,51.0,0,4.4,5.4);
  uvAtrium.ubox(-9.0,46.0,18.0,0.32,61.5,51.0,0,4.4,5.4);
  uvAtrium.ubox(-23.05,46.0,43.5,28.1,61.5,0.32,0,4.4,5.4);

  // True outward-canting faceted polygonal projecting glass atrium box on Portland St (NO floating cyan strip, bold 3D cantilever! 15.jpg!)
  // Bottom edge at (-37.1, 22.0) canting dramatically OUTWARD to (-44.2, 32.5) with tapered trapezoidal faceted sides rising to y=60.5!
  {
    const zB0=15.0, zB1=31.0, zT0=11.0, zT1=35.0, xW=-37.1, xOut=-44.2, yB=22.0, yMid=32.5, yT=60.5;
    // Outer deep-blue-green faceted glass face (angled wider at top -> bold sculptural prism!)
    uvAtrium.quad([xOut,yMid,zB0],[xOut,yMid,zB1],[xOut,yT,zT1],[xOut,yT,zT0],4.0,4.8,true);
    // Outward-canting lower glazed soffit wedge
    uvAtrium.quad([xW,yB,zB0],[xW,yB,zB1],[xOut,yMid,zB1],[xOut,yMid,zB0],4.0,4.0,false);
    // Solid dark-framed top soffit cap
    box(body,darkMetal,(xW+xOut)/2,yT,(zT0+zT1)/2,xW-xOut+0.3,0.42,zT1-zT0+0.3);
    // Angled faceted north & south end glass cheeks
    uvAtrium.quad([xW,yB,zB0],[xOut,yMid,zB0],[xOut,yT,zT0],[xW,yT,zT0],4.0,4.8,true);
    uvAtrium.quad([xOut,yMid,zB1],[xW,yB,zB1],[xW,yT,zT1],[xOut,yT,zT1],4.0,4.8,true);
    // Bold dark charcoal structural edge trusses & diagonal cross-bracing inside the cantilevered box (15.jpg!)
    beam(body,darkMetal,[xOut,yMid,zB0],[xOut,yT,zT0],0.42,0.42);
    beam(body,darkMetal,[xOut,yMid,zB1],[xOut,yT,zT1],0.42,0.42);
    beam(body,darkMetal,[xW,yB,zB0],[xOut,yMid,zB0],0.40,0.40);
    beam(body,darkMetal,[xW,yB,zB1],[xOut,yMid,zB1],0.40,0.40);
    beam(body,darkMetal,[xW,yB,zB0],[xW,yT,zT0],0.36,0.36);
    beam(body,darkMetal,[xW,yB,zB1],[xW,yT,zT1],0.36,0.36);
    for(const t of [0.0,0.33,0.66,1.0]){
      const yH=yMid+(yT-yMid)*t, za=zB0+(zT0-zB0)*t, zb=zB1+(zT1-zB1)*t;
      beam(body,darkMetal,[xOut,yH,za],[xOut,yH,zb],0.32,0.32);
      beam(body,darkMetal,[xW,yH,za],[xOut,yH,za],0.26,0.26);
      beam(body,darkMetal,[xW,yH,zb],[xOut,yH,zb],0.26,0.26);
    }
    for(const f of [0.25,0.5,0.75]){
      beam(body,darkMetal,[xOut,yMid,zB0+(zB1-zB0)*f],[xOut,yT,zT0+(zT1-zT0)*f],0.26,0.26);
      beam(body,darkMetal,[xW,yB,zB0+(zB1-zB0)*f],[xOut,yMid,zB0+(zB1-zB0)*f],0.24,0.24);
    }
  }

  // Crisp dark steel structural mullions on Grand Atrium exterior glass (15.jpg!)
  const atrCols=far?6:12;
  for(let i=0;i<=atrCols;i++){
    const z=-7.2+i*(50.4/atrCols);
    box(body,darkMetal,-37.30,46.0,z,0.34,61.5,0.30);
    box(body,darkMetal,-8.80,46.0,z,0.34,61.5,0.30);
  }
  const atrRows=far?5:10;
  for(let j=0;j<=atrRows;j++){
    const y=16.0+j*(60.0/atrRows);
    box(body,darkMetal,-37.30,y,18.0,0.30,0.26,51.2);
    box(body,darkMetal,-8.80,y,18.0,0.30,0.26,51.2);
  }
  // Warm terracotta-stone atrium floor, warm glowing Spiral interior commercial wall (facing Portland St!) & lit atrium ceiling (13.jpg, 10.jpg!)
  box(body,graniteAccent,-23.05,15.2,18.0,27.5,0.60,50.0);
  box(body,atriumGlow,-23.05,15.56,18.0,24.0,0.14,44.0);
  uvSpiralAtrium.ubox(-13.8,44.0,18.0,0.35,54.0,46.0,0,16.0,18.0); // rich warm golden Spiral shops & terracotta balconies glowing through glass!
  box(body,atriumGlow,-23.05,74.2,18.0,26.0,0.45,48.0);

  // Far-tier barrel vault roof (close tier uses upgraded louvered lpMallVault with NO naked grey drums!)
  if(far){
    box(roof,mallVaultMat,-23.5,77.0,15.0,37.0,2.4,59.0);
    box(roof,pergolaWhite,-23.5,74.5,-42.0,36.5,1.8,56.0);
  }

  // =========================================================================
  // 5. STAGGERED TWIN GLASS SKYBRIDGES CROSSING SHANGHAI STREET (16.jpg, 17.jpg!)
  //    South bridge (Z = -0.70): HIGH bridge (soffit 11.40, deck 12.15, roof 17.80 -> matches spatial probe #3!)
  //    North bridge (Z = +22.04): LOW bridge (soffit 6.20, deck 6.95, roof 12.60 -> clears KMB bus & spatial probe #2!)
  // =========================================================================
  const BRIDGES=[
    {z:-0.70, deckY:12.15}, // HIGH south bridge (L4->L4, foreground in 16.jpg!)
    {z:22.04, deckY: 6.95}  // LOW north bridge (L2->L2, staggered lower in 16.jpg & 17.jpg!)
  ];
  for(const br of BRIDGES){
    const bz=br.z, dy=br.deckY, spanX=28.8, cx=5.2;
    // Clean rectangular deck fascia & MATTE PALE OFF-WHITE soffit underside (NO black bottom! 16.jpg!)
    box(body,cordisWhite,cx,dy-0.40,bz,spanX,0.78,5.72);
    box(body,skybridgeSoffit,cx,dy-0.80,bz,spanX,0.10,5.52);
    // OPAQUE silver-white seamed metal roof panels with flush eaves (NO frosted glass overhang! 17.jpg!)
    uvCordisPanel.ubox(cx,dy+5.42,bz,spanX,0.48,6.24,0,2.4,6.2);
    // Warm cream travertine walking deck + glowing warm interior ceiling light trough
    box(body,cordisTravertine,cx,dy+0.06,bz,spanX-0.4,0.12,5.15);
    box(body,mat(0xfff0d4,.42,0,{emissive:0xffd898,emissiveIntensity:0.55}),cx,dy+5.05,bz,spanX-1.0,0.08,2.80);
    // Crisp slim-splayed pale-greenish reflective glass walls
    for(const s of [-1,1]){
      const wall=new T.Mesh(new T.BoxGeometry(spanX-0.3,5.20,0.08),skybridgeGlass);
      wall.position.set(cx,dy+2.62,bz+s*2.94);
      wall.rotation.x=-s*0.045;
      body.add(wall);
    }
    // Clean rectangular metallic/stone portal framing collars at BOTH Mall (-X) and Cordis (+X) ends (16.jpg, 17.jpg!)
    for(const ex of [-9.1,19.4]){
      box(body,cordisSilver,ex,dy+2.50,bz-3.20,0.68,6.65,0.42);
      box(body,cordisSilver,ex,dy+2.50,bz+3.20,0.68,6.65,0.42);
      box(body,cordisSilver,ex,dy+5.72,bz,0.68,0.46,6.82);
      box(body,cordisSilver,ex,dy-0.78,bz,0.68,0.46,6.40);
    }
    if(far){
      for(let i=0;i<=10;i++){
        const mx=-8.4+i*(spanX-1.4)/10;
        box(body,cordisWhite,mx,dy+2.62,bz-2.98,0.16,5.25,0.16);
        box(body,cordisWhite,mx,dy+2.62,bz+2.98,0.16,5.25,0.16);
      }
    }
  }

  // =========================================================================
  // 6. CORDIS, HONG KONG (42 storeys, ~171 m) & MONGKOK COMPLEX PODIUM
  //    WARM STONE PALETTE (travertine, split-face stone, beige-taupe stone — ZERO cool blue-grey tiles!)
  // =========================================================================
  // 6A. Mongkok Complex North Podium (557 Shanghai St, Z = +36.2 .. +69.3, y = 0 .. 21.5 m)
  uvCordisPodium.ubox(31.5,10.75,52.75,27.6,21.5,33.1,0,5.4,4.0);
  // Grounded dark honed granite street plinth wrapping Mongkok Complex & Cordis West base (eye-near 304°/259°/214°!)
  uvGraniteDark.ubox(31.5,0.68,52.75,27.85,1.36,33.35,0,5.4,2.8);
  // Warm buff-brown split-face stone rooftop terrace parapet (12.jpg foreground!)
  uvCordisSplit.ubox(17.95,21.8,52.75,0.62,2.20,33.1,0,4.8,3.0);
  uvCordisSplit.ubox(45.05,21.8,52.75,0.62,2.20,33.1,0,4.8,3.0);
  uvCordisSplit.ubox(31.5,21.8,69.05,27.6,2.20,0.62,0,4.8,3.0);
  for(const yM of [7.2,14.8,20.6]) box(body,cordisSilver,31.5,yM,52.75,27.95,0.34,33.45);
  // Articulated ground-floor open minibus-terminus colonnade & West street recessed bays (NO blank tile walls at 304°!)
  for(const zBay of [42.0,51.5,61.0]){
    box(base,shopGlass,17.68,2.9,zBay,0.18,5.4,6.8);
    uvShopBack.ubox(19.65,2.8,zBay,0.22,5.0,6.4,0,6.4,4.6);
    uvWarmLouver.ubox(17.64,6.1,zBay,0.20,1.2,6.8,0,1.8,1.8);
    uvEntrance.ubox(17.68,12.8,zBay,0.22,6.2,6.4,0,3.2,3.1);
    uvWarmLouver.ubox(17.64,16.4,zBay,0.20,1.1,6.4,0,1.8,1.8);
    box(body,cordisSilver,17.56,9.65,zBay,0.46,0.32,6.8);
    // West (+X) articulated street-level architectural bays on Mongkok Complex (eye-street/near 304°!)
    box(body,darkMetal,45.32,4.2,zBay,0.34,5.0,6.2);
    uvEntrance.ubox(45.48,4.2,zBay,0.14,4.6,5.6,0,3.0,2.5);
    box(body,cordisTravertine,45.54,1.62,zBay,0.44,0.36,6.4);
    box(body,cordisTravertine,45.52,6.78,zBay,0.40,0.32,6.4);
    uvWarmLouver.ubox(45.44,12.8,zBay,0.18,5.6,6.2,0,1.8,1.8);
  }
  // GROUNDED Mongkok Complex West white/travertine pilasters seated solidly on dark honed granite plinth pedestals (ZERO floating!)
  for(const zP of [37.25,46.75,56.25,65.75]){
    box(body,graniteDark,45.46,0.66,zP,0.62,1.44,1.38);
    box(body,cordisTravertine,45.46,1.42,zP,0.56,0.16,1.30);
    box(body,cordisTravertine,45.42,11.41,zP,0.46,20.18,1.15);
  }
  for(const xBay of [23.0,31.5,40.0]){
    box(base,shopGlass,xBay,2.9,69.32,6.2,5.4,0.18);
    uvShopBack.ubox(xBay,2.8,67.35,5.8,5.0,0.22,0,6.0,4.6);
    uvWarmLouver.ubox(xBay,6.1,69.36,6.2,1.2,0.20,0,1.8,1.8);
    uvEntrance.ubox(xBay,12.8,69.34,6.0,6.2,0.22,0,3.2,3.1);
    uvWarmLouver.ubox(xBay,16.4,69.36,6.0,1.1,0.20,0,1.8,1.8);
    box(body,cordisSilver,xBay,9.65,69.44,6.4,0.32,0.46);
  }
  // Natural stone paved landscaped rooftop garden terrace (NO neon green turf, NO white cross!)
  box(body,roofDeck,31.5,21.48,52.75,26.6,0.24,32.0);
  uvCordisSplit.ubox(34.5,21.82,56.5,14.8,0.68,18.2,0,4.8,3.0);
  box(body,shrubBaseMat,34.5,22.12,56.5,14.0,0.28,17.4);

  // 6B. Cordis Hotel Tall Warm Beige-Buff Honed Stone West Podium (y = 0 .. 47.0 m matching 22.jpg!)
  uvCordisPodium.ubox(35.65,23.50,-4.1,19.3,47.0,80.4,0,5.2,3.8);
  // Grounded dark honed granite street plinth along West (+X) & South (-Z) Cordis podium base (eye-near 259°/214°!)
  uvGraniteDark.ubox(35.65,0.68,-4.1,19.55,1.36,80.65,0,5.2,2.8);
  // Street-level recessed architectural bays, GROUNDED stone pilasters, dark bronze doors & louvers along ENTIRE West (+X) & South (-Z) base!
  for(let c=0;c<7;c++){
    const wz=-33.0+c*10.4;
    // Ground-floor (y = 1.4..7.8 m) recessed dark-bronze service portals, glass lobbies & warm mechanical grilles!
    box(body,darkMetal,45.28,4.6,wz,0.38,5.4,6.6);
    if(c%2===0){
      uvEntrance.ubox(45.46,4.6,wz,0.14,4.9,6.0,0,3.0,2.5);
    }else{
      uvWarmLouver.ubox(45.46,4.6,wz,0.14,4.9,6.0,0,1.8,1.8);
    }
    box(body,cordisTravertine,45.56,1.62,wz,0.46,0.38,6.8);
    box(body,cordisTravertine,45.54,7.48,wz,0.42,0.34,6.8);
  }
  // ALL 8 Cordis West white/travertine pilasters (including south & north end corners!) grounded cleanly on granite plinth pedestals (y=-0.06..46.6 m!)
  for(let c=0;c<8;c++){
    const zP=-38.2+c*10.4;
    box(body,graniteDark,45.46,0.66,zP,0.64,1.44,1.48);
    box(body,cordisTravertine,45.46,1.42,zP,0.58,0.18,1.38);
    box(body,cordisTravertine,45.42,23.96,zP,0.48,45.28,1.25);
  }
  // Articulated South (-Z, Z=-44.3) Cordis podium facade bays & grounded pilasters
  for(const sx of [30.5,39.5]){
    box(body,darkMetal,sx,4.6,-44.32,5.8,5.4,0.36);
    uvWarmLouver.ubox(sx,4.6,-44.48,5.2,4.9,0.14,0,1.8,1.8);
    box(body,cordisTravertine,sx,7.50,-44.50,6.2,0.36,0.42);
    box(body,darkMetal,sx,14.8,-44.32,5.8,5.6,0.36);
    uvEntrance.ubox(sx,14.8,-44.48,5.2,5.1,0.14,0,2.8,2.5);
  }
  for(const sxP of [26.4,35.0,44.7]){
    box(body,graniteDark,sxP,0.66,-44.36,1.42,1.44,0.62);
    box(body,cordisTravertine,sxP,1.42,-44.36,1.32,0.18,0.56);
    box(body,cordisTravertine,sxP,23.96,-44.34,1.20,45.28,0.46);
  }
  box(body,cordisTravertine,35.65,9.6,-44.42,19.6,0.68,0.40);
  // Warm beige upper recessed mechanical ventilation grilles across West podium (22.jpg!)
  for(let c=0;c<6;c++) uvWarmLouver.ubox(45.38,41.8,-30.0+c*11.0,0.20,5.6,7.6,0,1.8,1.8);
  // Deeply recessed 3-row x 7-column dark-framed vertical windows on Cordis West podium (22.jpg!)
  for(let r=0;r<3;r++){
    const wy=13.2+r*8.9;
    for(let c=0;c<7;c++){
      const wz=-33.0+c*10.4;
      box(body,darkMetal,45.24,wy,wz,0.42,6.1,6.7);
      uvEntrance.ubox(45.46,wy,wz,0.14,5.6,6.1,0,3.0,2.8);
      box(body,cordisTravertine,45.54,wy-3.12,wz,0.46,0.38,6.9);
      box(body,cordisTravertine,45.50,wy+3.10,wz,0.38,0.30,6.8);
    }
  }
  box(body,cordisTravertine,45.42,9.2,-4.1,0.38,0.72,80.6);
  box(body,cordisTravertine,45.42,37.4,-4.1,0.36,0.82,80.6);
  box(body,cordisTravertine,45.42,46.6,-4.1,0.42,0.72,80.8);
  // West podium roof garden bed with warm stone deck & lush dark hedgerow border (22.jpg!)
  box(body,shrubBaseMat,41.6,47.35,-3.0,6.2,0.72,56.0);
  box(body,cordisTravertine,39.2,47.15,-3.0,4.6,0.42,50.0);
  uvCordisSplit.ubox(45.0,47.65,-3.0,0.48,1.20,58.0,0,4.8,3.0);

  // 6C. CORDIS SHANGHAI STREET 3-STOREY TRANSPARENT GLASS LOBBY PAVILION (18.jpg, 08.jpg, 16.jpg!)
  //     Projecting boldly to X = 17.6, Z = -44.0 .. -16.2, y = 0 .. 14.8 m!
  // Warm buff-brown split-face stone flanking pilasters + smooth cream travertine entrance piers (18.jpg, 16.jpg!)
  uvCordisSplit.ubox(18.6,7.4,-16.2,2.4,14.8,2.4,0,4.8,3.0);
  uvCordisSplit.ubox(18.6,7.4,-43.8,2.4,14.8,2.4,0,4.8,3.0);
  uvCordisTrav.ubox(17.75,4.2,-17.6,0.85,8.4,1.95,0,3.2,2.6); // smooth travertine pier bearing 555 plaque (16.jpg!)
  uvCordisTrav.ubox(17.75,4.2,-42.4,0.85,8.4,1.95,0,3.2,2.6);
  // Crystal-clear 3-storey spider-glazed curtain wall + slender silver mullion grid (18.jpg!)
  box(base,lobbyGlass,18.25,7.4,-30.0,0.16,14.4,25.2);
  for(let z=-41.0;z<=-19.0;z+=2.75) box(base,cordisSilver,18.20,7.4,z,0.10,14.4,0.08);
  for(const yM of [3.6,7.2,10.8,14.2]) box(base,cordisSilver,18.20,yM,-30.0,0.10,0.08,25.2);
  // Bright warm cream-travertine lobby interior (floor, arches, lit ceiling & clear framed automatic glass doors!)
  uvCordisTrav.ubox(22.4,0.10,-30.0,8.2,0.20,25.6,0,3.2,3.2);
  box(base,mat(0xfff1d6,.42,0,{emissive:0xffd896,emissiveIntensity:0.65}),22.4,14.1,-30.0,7.8,0.16,24.8);
  uvCordisTrav.ubox(26.2,7.4,-30.0,0.45,14.6,25.6,0,3.6,3.2);
  uvShopBack.ubox(25.8,3.2,-30.0,0.22,6.2,18.0,0,9.0,6.0);
  // Crisp white-travertine framed hotel lobby main doorway opening flush at sidewalk level (18.jpg, 08.jpg!)
  box(base,cordisTravertine,18.12,3.45,-30.0,0.52,0.44,4.8);
  box(base,cordisTravertine,18.12,1.72,-32.3,0.52,3.45,0.42);
  box(base,cordisTravertine,18.12,1.72,-27.7,0.52,3.45,0.42);
  // Wide projecting silver-grey flat canopy with perimeter skylight glass bays (08.jpg right & 18.jpg!)
  box(base,cordisSilver,19.8,14.65,-30.0,7.6,0.58,29.6);
  for(let i=0;i<9;i++){
    const sz=-42.6+i*3.15;
    box(base,skybridgeGlass,16.85,14.96,sz,1.55,0.10,2.55);
    box(base,cordisWhite,16.85,14.98,sz+1.57,1.72,0.12,0.14);
  }
  // Lush evergreen shrub planter bed covering Cordis entrance canopy roof around the 5 flagpoles (08.jpg right!)
  box(base,shrubBaseMat,21.2,15.22,-30.0,4.2,0.55,22.0);

  // =========================================================================
  // 6F. LANGHAM PLACE PUBLIC OPEN SPACE / SHANTUNG ST SITTING-OUT AREA (山東街休憩處)
  //     Verified INTACT in 2013-07, 2022-09 & 2026-06-25 photos (24, 27, 29, 32)!
  //     Strictly inside OSM parcel way/316843312 (clears SW 24-storey tower at X>34.2, Z<-74.5!)
  // =========================================================================
  // (1) Cordis Warm-Lit Coffered Porte-Cochère Driveway (y=0..4.35 m) beneath Upper Playground Deck (X=19.2..33.8, Z=-56.2..-44.3)
  uvRoad.ubox(25.2,0.02,-50.2,17.2,0.04,11.6,0,6.0,6.0);
  box(base,porteCochereMat,26.5,4.28,-50.25,14.6,0.16,11.6);
  // Warm pink-beige travertine piers supporting upper playground deck over porte-cochère (27_garden_2026_a.jpg!)
  for(const [px,pz] of [[20.0,-55.4],[26.8,-55.4],[33.1,-55.4],[20.0,-45.4],[26.8,-45.4]]){
    uvCordisTrav.ubox(px,2.20,pz,1.25,4.45,1.25,0,3.2,2.6);
  }
  // Upper Playground Deck Slab (y=4.35..4.70 m) + Turquoise-Teal Rubber Safety Tiles + Warm Stone Planter Parapet (24_open_space_2013.jpg!)
  uvCordisTrav.ubox(26.5,4.52,-50.25,15.0,0.36,12.1,0,3.6,2.4);
  uvPlayground.ubox(26.5,4.72,-50.25,14.2,0.06,11.2,0,4.0,4.0);
  // Warm coral rubber accent pads inside turquoise playground (24_open_space_2013.jpg!)
  box(base,mat(0xc98a7a,.88,.02),26.4,4.76,-50.1,7.8,0.04,3.4);
  // Tall warm pink-beige travertine parapet planters rimming Shanghai St & south playground edges (27_garden_2026_a.jpg!)
  uvCordisTrav.ubox(19.1,5.65,-50.25,1.25,2.20,12.2,0,3.6,2.4);
  uvCordisTrav.ubox(26.5,5.55,-56.10,14.8,2.00,0.85,0,3.6,2.4);
  box(base,shrubBaseMat,19.1,6.78,-50.25,0.95,0.22,11.6);
  box(base,shrubBaseMat,26.5,6.60,-56.10,14.0,0.20,0.65);

  // (2) Elevated Translucent-Glass & Silver-Steel Pergola Walkway along South Playground Edge (Z=-56.2, X=20.8..34.4, 24_open_space_2013.jpg!)
  for(let i=0;i<=6;i++){
    const px=20.8+i*2.26;
    tube(base,cordisSilver,px,6.10,-56.3,0.10,2.90,0.10,8);
    tube(base,cordisSilver,px,6.10,-54.2,0.10,2.90,0.10,8);
    box(base,cordisWhite,px,7.52,-55.25,0.14,0.14,2.45);
  }
  box(base,cordisWhite,27.6,7.50,-56.3,13.8,0.14,0.14);
  box(base,cordisWhite,27.6,7.50,-54.2,13.8,0.14,0.14);
  box(base,skybridgeGlass,27.6,7.60,-55.25,13.6,0.08,2.30);

  // (3) West Upper Paved Plaza Terrace (X=33.8..45.35, Z=-72.0..-44.3, y=0..4.65 m) + Dark-Grey Horizontal Split-Stone Retaining Walls (27_garden_2026_a.jpg!)
  uvGardenWall.ubox(39.58,2.32,-58.15,11.55,4.65,27.7,0,4.8,3.2);
  uvGardenPlaza.ubox(39.58,4.68,-58.15,11.3,0.08,27.4,0,6.0,6.0);
  // Reclamation St West perimeter low retaining wall & planter bed (X=44.9)
  uvGardenWall.ubox(44.9,5.15,-58.15,0.88,1.00,27.5,0,4.8,2.6);
  box(base,shrubBaseMat,44.7,5.68,-58.15,1.10,0.20,26.8);
  // South stepped retaining wall terrace facing the SW apartment alley (Z=-72.0, X=25.5..45.3)
  uvGardenWall.ubox(35.4,1.35,-71.6,19.8,2.70,1.20,0,4.8,2.8);
  uvGardenWall.ubox(30.2,0.65,-69.5,7.2,1.30,3.2,0,4.8,2.6);

  // (4) Sunken Dark Reflective Water Pool beneath Iconic Spiral Staircase (X=25.0..33.6, Z=-66.4..-56.8, 24_open_space_2013.jpg!)
  box(ground,mat(0x161c20,.90,.02),29.3,0.04,-61.6,8.6,0.08,9.6);
  box(ground,darkPoolMat,29.3,0.20,-61.6,8.2,0.06,9.2);
  // Low dark stone pool coping curbs (grounded cleanly y=-0.05..0.34 m)
  box(base,gardenRetainingMat,25.0,0.16,-61.6,0.42,0.40,9.8);
  box(base,gardenRetainingMat,33.6,0.16,-61.6,0.42,0.40,9.8);
  box(base,gardenRetainingMat,29.3,0.16,-56.8,9.0,0.40,0.42);
  box(base,gardenRetainingMat,29.3,0.16,-66.4,9.0,0.40,0.42);
  // Entry paved threshold step connecting east lawn footpath onto step 1 of spiral stair (27.1, 0, -60.8)
  box(ground,gardenPlazaMat,26.4,0.10,-60.8,2.4,0.22,2.4);
  if(far){
    // Lightweight far-tier proxy for iconic spiral staircase + S-landing
    tube(base,gardenConcreteMat,29.2,2.32,-61.5,3.1,4.65,3.1,14);
    box(base,gardenConcreteMat,31.8,4.45,-60.5,5.2,0.55,2.2);
  }

  // (5) Diagonal Warm Pink-Beige Split-Stone Planter Bridge South of Spiral Stair (24_open_space_2013.jpg, 27_garden_2026_a.jpg center!)
  //     ry = -0.39 runs cleanly from (24.4,-69.1) SW to (34.0,-65.2) NE — exact match with piers & spilling shrubs!
  uvCordisTrav.ubox(29.2,3.55,-67.2,10.6,2.10,2.30,-0.39,3.6,2.4);
  box(base,shrubBaseMat,29.2,4.65,-67.2,10.2,0.24,1.95,-0.39);
  // Grounded supporting piers beneath both ends of the diagonal planter bridge (ZERO floating!)
  uvCordisTrav.ubox(25.0,1.35,-68.8,1.45,2.75,1.85,-0.39,3.2,2.4);
  uvCordisTrav.ubox(33.4,1.35,-65.5,1.45,2.75,1.85,-0.39,3.2,2.4);

  // (6) Lush Multi-Toned Green Grass Lawn & Stepped Stone Footpaths (X=18.4..32.0, Z=-92.2..-56.8, 27 & 32_garden_2022_29.jpg!)
  uvGardenLawn.ubox(22.1,0.04,-66.6,6.8,0.10,18.2,0,6.5,6.5);
  uvGardenLawn.ubox(24.6,0.04,-84.2,11.6,0.10,13.6,0,6.5,6.5);
  // Paved garden interior footpaths looping around lawn & south seating court
  box(ground,gardenPlazaMat,26.6,0.04,-72.6,3.2,0.10,11.0);
  box(ground,gardenPlazaMat,24.8,0.04,-76.6,12.2,0.10,2.8);
  box(ground,gardenPlazaMat,24.6,0.04,-91.8,12.4,0.10,2.2);
  // Stepped low stone planter curbs edging Shanghai St lawn strip (29_garden_2022_25.jpg!)
  box(ground,curbMat,18.3,0.16,-74.5,0.34,0.36,35.6);

  // 6D. Cordis East Curved Champagne-Silver Panel Podium & Deeply Recessed Dark Shadow Gallery (17.jpg, Z = -16.5 .. +36.2!)
  uvCordisPodium.ubox(22.2,6.0,9.8,8.8,12.0,52.5,0,5.2,3.8);
  // Deeply recessed DARK SHADOW reflective gallery behind cantilevered warm-silver fins (high light/shadow depth! 17.jpg!)
  uvCordisGallery.ubox(24.4,21.8,9.8,4.6,16.2,50.8,0,4.2,3.2);
  // Slim sharp luminous champagne-silver horizontal wraparound cantilevered fins + gleaming brushed columns (17.jpg!)
  for(const ys of [14.6,17.8,21.0,24.2,27.4,30.0]){
    box(body,cordisPanelMat,20.2,ys,9.8,5.2,0.34,51.8);
  }
  for(const zc of [-14.2,-4.0,8.5,20.5,33.5]){
    tube(body,officeColumn,18.3,22.0,zc,0.68,16.6,0.68,far?8:18);
  }
  // Luminous BRIGHT CHAMPAGNE-SILVER brushed aluminum panel cladding fascia with crisp dark grid seams (y = 30.0..38.6 m, 17.jpg!)
  uvCordisPanel.ubox(22.6,34.3,9.8,9.6,8.6,52.4,0,3.6,2.2);
  uvCordisPanel.cyl(22.6,35.6,4.8,30.0,38.6,far?12:24,3.6,2.2);
  // ONLY ONE crisp high-contrast dark charcoal finely-slatted horizontal louver band across UPPER THIRD (y = 35.4..37.2 m! 17.jpg!)
  uvDarkLouver.ubox(17.72,36.30,9.8,0.16,1.80,52.4,0,1.6,1.5);
  uvDarkLouver.cyl(22.6,35.6,4.86,35.40,37.20,far?12:24,1.6,1.5);

  // 6E. Cordis 42-Storey Hotel Tower Shaft (y = 38.0 .. 162.0 m, crisp dark teal glazing vs bright white frames! 22.jpg, 23.jpg!)
  const CD={
    nDrum:[29.63,30.30], rNorth:7.45,
    midE:[21.79,-22.32], rMidE:5.05,
    swDrum:[39.14,-37.81], rSW:6.32,
    yBase:38.0, yMidRef:93.5, yTop:162.0, yDomeBase:165.0
  };
  const cdTW=9.6, cdTH=12.2;
  uvCordisGlass.ubox(28.6,100.0,3.9,16.8,124.0,52.8,0,cdTW,cdTH,true);
  uvCordisGlass.cyl(CD.nDrum[0],CD.nDrum[1],CD.rNorth,CD.yBase,CD.yTop,far?14:32,cdTW,cdTH);
  uvCordisGlass.stadium(...CD.midE,...CD.swDrum,CD.rSW-0.25,CD.yBase,CD.yTop,far?14:28,cdTW,cdTH);
  uvCordisGlass.cyl(CD.swDrum[0],CD.swDrum[1],CD.rSW,CD.yBase,CD.yDomeBase,far?14:32,cdTW,cdTH);

  // Prominent wider mid-height horizontal white transfer band (~40% height, y = 93.5 m, 22.jpg & 23.jpg!)
  box(body,cordisWhite,28.6,CD.yMidRef,3.9,17.48,2.20,53.5);
  tube(body,cordisWhite,CD.nDrum[0],CD.yMidRef,CD.nDrum[1],CD.rNorth+0.28,2.20,CD.rNorth+0.28,far?14:28);
  stadiumBand(body,cordisWhite,...CD.midE,...CD.swDrum,CD.rSW-0.04,CD.yMidRef,2.20,far?12:24);
  tube(body,cordisWhite,CD.swDrum[0],CD.yMidRef,CD.swDrum[1],CD.rSW+0.28,2.20,CD.rSW+0.28,far?14:28);

  // Crisp protruding satin-white per-floor spandrel framing bands
  const cdAccentStep=far?6.1:3.05;
  for(let y=CD.yBase+1.2;y<=CD.yTop-1.0;y+=cdAccentStep){
    const bh=far?0.90:0.68;
    box(body,cordisWhite,28.6,y,3.9,17.24,bh,53.1);
    tube(body,cordisWhite,CD.nDrum[0],y,CD.nDrum[1],CD.rNorth+0.20,bh,CD.rNorth+0.20,far?14:28);
    stadiumBand(body,cordisWhite,...CD.midE,...CD.swDrum,CD.rSW-0.06,y,bh,far?12:24);
    tube(body,cordisWhite,CD.swDrum[0],y,CD.swDrum[1],CD.rSW+0.20,bh,CD.rSW+0.20,far?14:28);
  }
  // Bold West & East vertical silver-white mullions + central architectural bay frame (22.jpg!)
  for(let z=-14;z<=24;z+=4.8){
    box(body,cordisWhite,20.02,100.0,z,0.38,124.0,0.48);
    box(body,cordisWhite,37.18,100.0,z,0.42,124.0,0.52);
  }
  for(const zFrame of [-14.0,19.6]) box(body,cordisWhite,37.28,126.0,zFrame,0.58,64.0,0.74);
  box(body,cordisWhite,37.28,158.0,2.8,0.58,0.85,34.4);

  // Parapet crown ring & rooftop swimming pool deck (y = 162.0 m)
  box(roof,cordisWhite,28.6,CD.yTop+0.4,3.9,17.5,1.45,53.5);
  tube(roof,cordisWhite,CD.nDrum[0],CD.yTop+0.4,CD.nDrum[1],CD.rNorth+0.30,1.45,CD.rNorth+0.30,far?14:28);
  box(roof,cordisTravertine,28.8,CD.yTop+0.85,11.0,14.0,0.45,34.0);
  box(roof,poolWater,29.1,CD.yTop+1.12,13.5,6.8,0.18,22.0);

  for(let y=46;y<160;y+=12.2){
    tube(body,cordisNightBand,CD.nDrum[0],y,CD.nDrum[1],CD.rNorth+0.28,0.34,CD.rNorth+0.28,far?12:24);
    tube(body,cordisNightBand,CD.swDrum[0],y,CD.swDrum[1],CD.rSW+0.28,0.34,CD.rSW+0.28,far?12:24);
  }

  // Opaque metallic SW turret dome (close uses solid ribbed lpCordisCanopy; cDome lights up gold at night!)
  const cDome=new T.Mesh(domeGeo,cordisDomeGlow);
  cDome.position.set(CD.swDrum[0],CD.yDomeBase,CD.swDrum[1]);
  cDome.scale.set(CD.rSW-0.18,4.90,CD.rSW-0.18);
  roof.add(cDome);
  if(far){
    box(roof,cordisSilver,29.6,CD.yTop+6.6,6.0,19.8,1.35,57.0);
    tube(roof,cordisSilver,CD.swDrum[0],CD.yDomeBase,CD.swDrum[1],CD.rSW+0.24,0.72,CD.rSW+0.24,14);
  }

  // Finalize all metric-UV architectural meshes
  uvOffice.finish(); uvOfficeRoof.finish();
  uvLouver.finish(); uvLouverRoof.finish();
  uvGranite.finish(); uvGraniteAccent.finish(); uvGraniteDark.finish();
  uvCordisGlass.finish(); uvCordisPanel.finish(); uvCordisPodium.finish();
  uvCordisSplit.finish(); uvCordisTrav.finish(); uvCordisGallery.finish();
  uvDarkLouver.finish(); uvWarmLouver.finish(); uvAtrium.finish(); uvEntrance.finish();
  uvArgyleGlass.finish(); uvShopBack.finish(); uvLobbyDepth.finish(); uvSpiralAtrium.finish(); uvLed.finish();
  uvPlaza.finish(); uvSidewalk.finish(); uvRoad.finish();
  uvGardenWall.finish(); uvGardenLawn.finish(); uvPlayground.finish(); uvGardenPlaza.finish();

  // =========================================================================
  // 7. SHARED HONG KONG PROPS: NATURAL BROADLEAF TREES (HK_PROPS.tree) & KMB BUS (HK_PROPS.bus)
  // =========================================================================
  const P=window.HK_PROPS;
  if(P&&P.tree){
    // Mature natural spreading broadleaf trees in Cordis South Garden / Shantung St Sitting-out Area (24, 27, 29, 32!)
    for(const [tx,ty,tz,h,sp,seed,grp] of [
      [21.6, 4.72, -46.2, 7.6, 8.6, 4601, base],  // Cordis south playground corner tree (18.jpg, 24_open_space_2013.jpg!)
      [19.8, 0.08, -62.2, 9.6, 8.6, 4602, ground],// Tall Shanghai St lawn edge shade tree (27_garden_2026_a.jpg, 29_garden_2022_25.jpg!)
      [20.2, 0.08, -77.6,10.0, 9.2, 4603, ground],// South-east lawn canopy tree — keeps center lawn sightline open! (24 & 32!)
      [25.6, 0.08, -84.2, 9.8, 9.2, 4604, ground],// South garden mature shade tree (24_open_space_2013.jpg bottom-left!)
      [39.2, 4.68, -67.8, 9.2, 9.6, 4605, base],  // Upper West terrace spreading banyan (24_open_space_2013.jpg top-left!)
      [41.4, 4.68, -54.8, 8.0, 8.2, 4606, base],  // Upper Reclamation St terrace tree (24_open_space_2013.jpg top-center!)
      [30.2,22.15,  50.5, 7.4, 8.2, 4621, body],  // Mongkok Complex landscaped terrace trees (12.jpg!)
      [38.0,22.15,  54.2, 8.4, 9.4, 4622, body],
      [32.5,22.15,  61.8, 7.6, 8.5, 4623, body]
    ]){
      const tr=P.tree({species:"banyan",height:h,spread:sp,aerialRoots:0.08,density:0.88,seed},detail);
      tr.position.set(tx,ty,tz); grp.add(tr);
    }
  }
  // Natural multi-layered organic evergreen & purple-leaf shrub clusters (08.jpg, 12.jpg, 22.jpg, 24/27/32 garden!)
  if(!far){
    const bushGeo=hk.spray(4677,34);
    const rngB=hk.rng(4677);
    const bushMats=[], purpleMats=[], dummyB=new T.Object3D();
    const addHedge=(x0,x1,z0,z1,y,count,sx,sy,sz,arr=bushMats)=>{
      for(let i=0;i<count;i++){
        dummyB.position.set(x0+(x1-x0)*rngB(),y+(rngB()-0.3)*0.28,z0+(z1-z0)*rngB());
        dummyB.rotation.set(0,rngB()*pi*2,0);
        dummyB.scale.set(sx*(0.8+rngB()*0.45),sy*(0.8+rngB()*0.42),sz*(0.8+rngB()*0.45));
        dummyB.updateMatrix(); arr.push(dummyB.matrix.clone());
      }
    };
    // Spilling shrubs along Cordis Shanghai St canopy roof around 5 flagpoles (08.jpg!)
    addHedge(19.4,23.2,-40.5,-19.5,15.65,24,1.25,0.75,1.25);
    // Spilling dense shrubs along Cordis playground travertine parapet (24 & 27_garden_2026_a.jpg!)
    addHedge(18.6,19.8,-56.0,-44.8,7.05,16,1.10,0.78,1.15);
    addHedge(19.5,33.6,-56.5,-55.6,6.90,20,1.05,0.72,1.05);
    // Cascading lush shrubs crowning diagonal pink-beige planter bridge (aligned cleanly along ry=-0.39!) & West Reclamation St parapet!
    for(let i=0;i<22;i++){
      const t=i/21, side=(i%2===0?-0.45:0.45);
      dummyB.position.set(24.5+t*9.4+side*0.38,4.95+(rngB()-0.3)*0.22,-69.1+t*3.8-side*0.92);
      dummyB.rotation.set(0,rngB()*pi*2,0);
      dummyB.scale.set(1.22,0.86,1.22); dummyB.updateMatrix(); bushMats.push(dummyB.matrix.clone());
    }
    addHedge(43.8,45.2,-71.0,-45.5,5.95,24,1.15,0.85,1.20);
    // Garden lawn low trimmed dark-green & purple-leaf loropetalum hedges (32_garden_2022_29.jpg!)
    addHedge(18.5,19.6,-90.5,-57.5,0.52,32,0.90,0.62,0.95);
    addHedge(24.4,25.4,-68.2,-57.5,0.52,16,0.85,0.56,0.90);
    addHedge(19.4,24.8,-57.8,-57.0,0.50,10,0.85,0.55,0.85);
    addHedge(24.6,25.5,-66.5,-58.5,0.54,14,0.80,0.54,0.85,purpleMats); // purple-leaf loropetalum border (32_garden_2022_29.jpg!)
    addHedge(27.0,32.5,-72.2,-70.8,2.95,10,1.05,0.75,1.05);
    // Lush terrace shrub borders spilling along Mongkok Complex warm split-face parapet (12.jpg!)
    addHedge(18.2,44.0,46.0,67.0,22.55,34,1.55,1.05,1.55);
    // Lush hedgerow along Cordis West podium rooftop garden edge (22.jpg!)
    addHedge(39.6,44.4,-29.0,23.0,47.95,32,1.35,0.95,1.45);
    const bushInst=new T.InstancedMesh(bushGeo,shrubMat,bushMats.length);
    bushMats.forEach((m,i)=>bushInst.setMatrixAt(i,m));
    bushInst.computeBoundingBox(); bushInst.computeBoundingSphere();
    body.add(bushInst);
    const purpInst=new T.InstancedMesh(bushGeo,purpleHedgeMat,purpleMats.length);
    purpleMats.forEach((m,i)=>purpInst.setMatrixAt(i,m));
    purpInst.computeBoundingBox(); purpInst.computeBoundingSphere();
    base.add(purpInst);
  }
  // Southbound KMB red Enviro500 MMC bus on Shanghai St (clear of x=7.8 centerline probe & North bridge 6.2 m soffit!)
  if(P&&P.bus){
    const bus=P.bus({
      model:"e500mmc-12",livery:"kmb-red",
      routeNumber:"36B",destination:["佐敦","Jordan"],
      passengers:0.55,dirt:0.24,seed:46
    },detail);
    bus.position.set(3.2,0.0,8.0);
    bus.rotation.y=pi/2;
    ground.add(bus);
  }

  // =========================================================================
  // 8. CLOSE-UP DETAILS & ALL 7 BLENDER 5.2.6 SCULPTED ASSETS
  // =========================================================================
  let nightRefs=null;
  if(!far&&window.langhamPlaceDetails){
    nightRefs=window.langhamPlaceDetails(kit,{
      OT,CD,BRIDGES,
      officeGlass,officeSpandrel,officeLouver,officeColumn,darkMetal,crownMetal,bronzeTrim,
      brazilGranite,graniteAccent,graniteDark,mallVaultMat,pergolaWhite,atriumGlass,shopGlass,skybridgeGlass,
      cordisWhite,cordisSilver,cordisPanelMat,cordisPodiumStone,cordisTravertine,cordisSplitStone,
      cordisGlass,lobbyGlass,poolWater,plazaBrick,sidewalkMat,roadAsphalt,curbMat,roofDeck,
      gardenConcreteMat,gardenRetainingMat,gardenPlazaMat,
      bronzeSculpt,goldMonogram,towerDomeGlow,cordisDomeGlow,crownRimGlow,cordisNightBand,
      officeNightWin,warmShopGlow,ledScreenMat,atriumGlow,xpressLed,uplightGlow
    });
  }

  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    hk.strength.value=isNight?0.13:1.0;
    towerDomeGlow.emissiveIntensity=isNight?2.85:0.0;
    cordisDomeGlow.emissiveIntensity=isNight?2.55:0.0;
    crownRimGlow.emissiveIntensity=isNight?2.60:0.0;
    cordisNightBand.emissiveIntensity=isNight?2.15:0.0;
    officeNightWin.emissiveIntensity=isNight?1.85:0.0;
    warmShopGlow.emissiveIntensity=isNight?1.45:0.62;
    ledScreenMat.emissiveIntensity=isNight?1.55:0.65;
    atriumGlow.emissiveIntensity=isNight?1.45:0.42;
    xpressLed.emissiveIntensity=isNight?2.25:0.36;
    uplightGlow.emissiveIntensity=isNight?2.10:0.22;
    if(nightRefs&&nightRefs.setNight) nightRefs.setNight(isNight);
  };

  return done({
    orbit:     {target:[-4,126,6],       theta:0.56,  phi:1.16, span:292, frameWidth:290},
    argyle:    {target:[-35.0,8.2,75.5], theta:-0.74, phi:1.49, distance:31,  fieldOfView:50,
                note:"亞皆老街 8 號正門廣場 · 美國藝術家 Larry Bell 創作逾十二米銅雕《快樂人》（Happy Man / Sumer #26）"},
    crown:     {target:[-28.0,231,60.0], theta:0.72,  phi:1.42, distance:86,  fieldOfView:48},
    atrium:    {target:[-26.0,42.0,8.0], theta:-1.44, phi:1.36, distance:122, fieldOfView:48},
    skybridge: {target:[6.0,14.0,10.0],  theta:0.08,  phi:1.45, distance:48,  fieldOfView:50},
    cordis:    {target:[26.0,86.0,-4.0], theta:1.24,  phi:1.26, distance:238, fieldOfView:48},
    garden:    {target:[29.2,4.8,-58.0], theta:-2.68, phi:1.22, distance:29,  fieldOfView:52,
                note:"山東街休憩處（康得思酒店南側公共休憩空間）· 混凝土旋轉樓梯連玻璃欄杆、水池、草坪及天台兒童遊樂場"},
    roofs:     {target:[-4.0,96.0,-2.0], theta:-0.44, phi:0.54, span:268, frameWidth:275},
    night:     {target:[-6.0,128.0,8.0], theta:0.62,  phi:1.22, distance:345, fieldOfView:48,
                lightScale:[0.22,0.28,0.24], exposure:1.26,
                note:"朗豪坊旺角夜色 · 辦公大樓與康得思酒店發光圓頂、通天電梯中庭及上海街錯層雙天橋"}
  });
};
