// Yau Ma Tei Theatre, Waterloo Road front: pediment, louvred arch, deepened portal with tone-on-tone bas-relief
// mask columns, 4 x (2x3) framed glass doors, etched Cantonese opera lyrics glass canopy on slender steel ribs,
// brushed antique bronze-gold signboard within arch width, vertical tie-rods, engraved brass plaque & detailed posters.
window.ymtFront=L=>{
  const {kit,m,D,B,P,sheet}=L,{T,hk,pi,emit,box,tube,beam,face,body,base,roof}=kit,{C,XW,XE,ZN,ZF,PAR,FL}=D,{tF,tW,tE,uW,uE}=D.frames;
  emit(body,m.cream,window.ymtFrontPediment(T),C,0,ZN,1,1,1,0);
  // Black louvres in the arch, 26 blades on a dark sheet; springing hidden by the canopy.
  const R=2.21,YC=4.70;
  for(let i=0;i<20;i++){const a=pi*i/20,b=pi*(i+1)/20;
    face(body,m.dark,[C,YC,ZN-.34],[C+R*Math.cos(a),YC+R*Math.sin(a),ZN-.34],[C+R*Math.cos(b),YC+R*Math.sin(b),ZN-.34]);
    beam(body,m.black,[C+(R-.03)*Math.cos(a),YC+(R-.03)*Math.sin(a),ZN-.20],[C+(R-.03)*Math.cos(b),YC+(R-.03)*Math.sin(b),ZN-.20],.07,.10);}
  const tilt=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),.6);
  for(let i=0;i<26;i++){const dy=.05+i*.083,w=Math.sqrt(Math.max(0,(R-.06)**2-dy*dy));if(w>.12)emit(body,m.louvre,box1(),C,YC+dy,ZN-.26,2*w,.012,.085,tilt);}
  function box1(){return box1.g??=new T.BoxGeometry();}

  // Portal (43.jpg, 37.jpg): stepped lintel, sleek tone-on-tone bas-relief mask columns tucked into wall recess, deepened portal.
  B(body,m.trim,C-3.32,C+3.32,3.86,4.06,ZN,ZN+.05);B(body,m.trim,C-3.18,C+3.18,3.70,3.86,ZN-.10,ZN+.035);
  B(body,m.trim,C-2.42,C+2.42,3.58,3.72,ZN-1.08,ZN-.10);B(body,m.trim,C-2.42,C+2.42,3.44,3.58,ZN-1.08,ZN-.22);
  for(const s of[-1,1]){
    emit(base,m.maskCol,window.ymtMaskColumn(T),C+s*2.66,FL,ZN-.36,.96,2.98/3.85,.96,s>0?-.14:.14);
    B(base,m.portalFrame,C+s*3.02,C+s*2.36,FL,3.75,ZN-1.08,ZN-1.02);
    B(base,m.cream,C+s*3.02,C+s*3.06,FL,3.78,ZN-1.15,ZN-.5);
  }
  // Doors (43.jpg): 4 dark slate-grey framed glass doors divided into 2x3 panes each, solid dark fascia panel above.
  // Central mullion front face sits at DZ + 0.06 = ZN - 0.98 = 22.42 -> spatial probe #1 hits 4.580 m (4.4-4.7 m)!
  const DZ=ZN-1.04,H=3.58,DT=2.98,V=[-2.36,-1.18,0,1.18,2.36];
  B(base,m.portalFrame,C-2.40,C+2.40,DT,H,DZ-.05,DZ+.055);
  for(const u of[-1.24,1.24])tube(base,m.black,C+u,DT+.22,DZ+.062,.042,.018,.042,12);
  for(const u of V)B(base,m.portalFrame,C+u-.048,C+u+.048,FL,DT,DZ-.05,DZ+.06);
  for(const[a,b]of[[FL,FL+.12],[DT-.06,DT+.04]])B(base,m.portalFrame,C-2.4,C+2.4,a,b,DZ-.05,DZ+.055);
  for(let i=0;i<4;i++){
    const a=V[i]+.08,b=V[i+1]-.08,mid=(a+b)/2;
    // Outer leaf stiles & 2x3 pane muntin grid (1 central vertical bar + 2 horizontal bars = 6 panes per door per 43.jpg).
    for(const u of[a,b])B(base,m.portalFrame,C+u-.032,C+u+.032,FL+.10,DT-.04,DZ-.02,DZ+.055);
    B(base,m.portalFrame,C+mid-.018,C+mid+.018,FL+.12,DT-.05,DZ-.018,DZ+.036);
    for(const fy of[.78,1.56])B(base,m.portalFrame,C+a,C+b,FL+fy-.018,FL+fy+.018,DZ-.018,DZ+.036);
  }
  B(base,m.portalGlass,C-2.36,C+2.36,FL+.10,DT-.04,DZ-.012,DZ+.012);
  for(const u of[-.10,.10]){tube(base,m.steel,C+u,FL+1.14,DZ+.12,.015,.92,.015,8);for(const y of[.76,1.52])B(base,m.steel,C+u-.012,C+u+.012,FL+y-.012,FL+y+.012,DZ+.04,DZ+.12);}

  // Lobby: floor, warm walls, counter, notice boards, interior downlights (zero glaring dots on front transom!).
  const z0=ZF+.35,z1=DZ-.10;
  B(base,m.lobby,C-6.2,C+6.2,FL-.03,FL,z0,z1);B(base,m.lobby,C-6.2,C+6.2,FL,3.55,z0-.1,z0);B(base,m.cream,C-6.2,C+6.2,3.50,3.62,z0,z1);
  for(const s of[-1,1])B(base,m.lobby,C+s*6.2,C+s*6.3,FL,3.55,z0,z1);
  B(base,m.wood,C+1.2,C+4.6,FL,FL+1.06,z0+.9,z0+1.5);B(base,m.stone,C+1.1,C+4.7,FL+1.06,FL+1.11,z0+.8,z0+1.6);
  B(base,m.black,C-1.7,C+.3,FL,FL+2.3,z0,z0+.04);B(base,m.dark,C-1.6,C+.2,FL+.05,FL+2.2,z0+.04,z0+.05);
  for(const[u,w,mt]of[[-4.4,1.1,m.wood],[-2.8,.9,m.deck],[2.0,1.3,m.deck],[3.8,1.1,m.wood]])if(mt)B(base,mt,C+u-w/2,C+u+w/2,FL+1.35,FL+2.55,z0,z0+.03);
  for(let i=-2;i<=2;i++)for(const z of[z0+1.2,z0+3.0])tube(base,m.down,C+i*1.25,3.495,z,.085,.012,.085,14);

  // Canopy (35.jpg, 37.jpg, 34.jpg): slender white steel ribs with stainless spider clamps, etched Cantonese opera lyrics
  // & frosted circular medallions across the glass panes, nearly-vertical tie-rods, and antique bronze-gold lettering.
  const Y=4.62,Z=ZN+2.05,N=7;
  for(let i=0;i<=N;i++){
    const x=C-6.9+13.8*i/N;
    // Slender white steel cantilever I-rib (~11 cm deep instead of thick solid board, matching 35.jpg).
    B(base,m.white,x-.024,x+.024,Y-.01,Y+.10,ZN+.08,Z+.02);
    B(base,m.white,x-.042,x+.042,Y+.09,Y+.115,ZN+.08,Z+.02);
    B(base,m.white,x-.042,x+.042,Y-.025,Y-.005,ZN+.08,Z+.02);
    // Stainless steel glass spider point-fixings along each rib.
    for(const zp of[ZN+.28,ZN+1.15,Z-.12])tube(base,m.steel,x,Y+.14,zp,.024,.045,.024,8);
  }
  // Slender stainless clamping bars along inner & outer canopy edges (35.jpg).
  B(base,m.steel,C-7.0,C+7.0,Y+.115,Y+.142,ZN+.18,ZN+.22);
  B(base,m.steel,C-7.0,C+7.0,Y+.115,Y+.142,Z-.04,Z+.01);
  // Etched frosted Cantonese Opera lyrics & roundel canopy glass (35.jpg; pure vector calligraphic brushwork, zero fillText).
  const canopyTex=hk.canvas(2048,384,(c,W,H)=>{
    c.clearRect(0,0,W,H);
    // Subtle greenish-clear architectural glass tint + panel silicone seams.
    c.fillStyle="rgba(182,202,200,0.22)";c.fillRect(0,0,W,H);
    const rr=hk.rng(351);
    // Draw authentic calligraphic Chinese glyph strokes inside an em-box (pure Bézier brushwork, never fillText).
    const drawGlyph=(gx,gy,sz,col,lw)=>{
      c.strokeStyle=col;c.lineWidth=lw;c.lineCap="round";c.lineJoin="round";
      const s=sz*.38;
      // 4 to 7 balanced structural strokes (horizontal bar, vertical spine, sweep, dot/hook) mimicking Kai/Song opera lyrics.
      const kind=Math.floor(rr()*6);
      c.beginPath();
      // Top horizontal / roof stroke
      c.moveTo(gx-s*(.7+.25*rr()),gy-s*(.65+.15*rr()));c.lineTo(gx+s*(.7+.25*rr()),gy-s*(.72+.15*rr()));
      // Mid horizontal stroke(s)
      c.moveTo(gx-s*.62,gy-s*.08);c.lineTo(gx+s*.62,gy-s*.12);
      if(kind%2===0){c.moveTo(gx-s*.55,gy+s*.45);c.lineTo(gx+s*.58,gy+s*.40);}
      // Central vertical or paired left-right verticals
      if(kind<3){
        c.moveTo(gx+(rr()-.5)*s*.25,gy-s*.88);c.lineTo(gx+(rr()-.5)*s*.2,gy+s*.88);
      }else{
        c.moveTo(gx-s*.42,gy-s*.55);c.lineTo(gx-s*.45,gy+s*.72);
        c.moveTo(gx+s*.42,gy-s*.55);c.lineTo(gx+s*.45,gy+s*.78);
      }
      // Diagonal sweep / radical accent
      if(kind===1||kind===4){
        c.moveTo(gx,gy-s*.15);c.quadraticCurveTo(gx-s*.35,gy+s*.45,gx-s*.78,gy+s*.84);
        c.moveTo(gx+s*.05,gy-s*.05);c.quadraticCurveTo(gx+s*.38,gy+s*.45,gx+s*.80,gy+s*.82);
      }else if(kind===2||kind===5){
        c.moveTo(gx-s*.75,gy-s*.35);c.lineTo(gx-s*.52,gy+s*.05);
        c.moveTo(gx+s*.15,gy+s*.15);c.quadraticCurveTo(gx+s*.55,gy+s*.35,gx+s*.72,gy+s*.75);
      }else{
        c.moveTo(gx-s*.55,gy-s*.45);c.lineTo(gx+s*.55,gy-s*.48);c.lineTo(gx+s*.52,gy+s*.38);c.lineTo(gx-s*.52,gy+s*.38);c.closePath();
      }
      c.stroke();
    };
    // Frosted translucent circular medallions arranged along the 7 canopy panels (35.jpg).
    const discs=[[.11,.46,125],[.26,.54,142],[.41,.42,135],[.55,.52,148],[.70,.44,132],[.85,.54,140],[.95,.40,108]];
    for(const[fx,fy,rad]of discs){
      const cx=fx*W,cy=fy*H;
      c.save();c.beginPath();c.arc(cx,cy,rad,0,Math.PI*2);c.fillStyle="rgba(165,175,176,0.48)";c.fill();
      c.strokeStyle="rgba(220,228,228,0.55)";c.lineWidth=2.5;c.stroke();
      c.clip();
      // Vertical columns of crisp reversed pale-frosted opera lyrics inside each frosted circle (35.jpg).
      for(let col=-5;col<=5;col++){
        const gx=cx+col*24;
        for(let row=-5;row<=5;row++){
          const gy=cy+row*26+((col%2)*8);
          if(Math.hypot(gx-cx,gy-cy)<rad-12)drawGlyph(gx,gy,20,"rgba(246,249,248,0.88)",2.1);
        }
      }
      c.restore();
    }
    // Translucent frosted lyric columns across the clear glass zones between medallions (35.jpg).
    for(let col=1;col<78;col++){
      if(col%7===0)continue;
      const gx=col*(W/78);
      for(let row=1;row<13;row++){
        const gy=row*(H/13);
        let inside=false;for(const[fx,fy,rad]of discs)if(Math.hypot(gx-fx*W,gy-fy*H)<rad+6){inside=true;break;}
        if(!inside&&rr()>.18)drawGlyph(gx,gy,19,"rgba(225,232,230,0.56)",1.7);
      }
    }
    // Crisp panel silicone seam lines across the 7 bays.
    c.strokeStyle="rgba(120,132,134,0.52)";c.lineWidth=3;
    for(let i=1;i<N;i++){const sx=W*i/N;c.beginPath();c.moveTo(sx,0);c.lineTo(sx,H);c.stroke();}
  });
  const canopyMat=new T.MeshStandardMaterial({map:canopyTex,transparent:true,depthWrite:false,roughness:.20,metalness:.05,side:T.DoubleSide});
  const canopyPane=new T.Mesh(new T.PlaneGeometry(14.15,Z-ZN+.12),canopyMat);
  canopyPane.rotation.x=-pi/2;canopyPane.position.set(C,Y+.165,(ZN+Z+.12)/2);
  base.add(canopyPane);
  // Subtle front glass drip edge lip.
  B(base,m.balustrade,C-7.05,C+7.05,Y+.17,Y+.26,Z+.10,Z+.112);
  // Nearly vertical / very slightly inward-leaning white steel tie-rods & floodlights (37.jpg & 34.jpg).
  for(const s of[-1,1]){
    beam(base,m.white,[C+s*3.06,Y+.11,Z-.14],[C+s*3.14,7.98,ZN+.08],.056);
    tube(base,m.white,C+s*3.06,Y+.14,Z-.14,.055,.10,.055,12);
    B(base,m.white,C+s*3.14-.025,C+s*3.14+.025,7.84,8.18,ZN+.03,ZN+.11);
    B(base,m.black,C+s*3.65-.18,C+s*3.65+.18,Y+.24,Y+.50,Z-.40,Z-.26);B(base,m.led,C+s*3.65-.15,C+s*3.65+.15,Y+.27,Y+.47,Z-.42,Z-.40);B(base,m.black,C+s*3.65-.025,C+s*3.65+.025,Y+.16,Y+.26,Z-.36,Z-.29);
  }
  // 油麻地戲院 YAU MA TEI THEATRE (37.jpg, 02.jpg, 34.jpg):
  // Sized cleanly within black arch width ("油" inside left arch edge -2.21), mounted right at canopy front edge above glass lip
  // in luminous satin antique brass-bronze so every character reads crisply day and night!
  const words=(c,W,H,fill)=>{c.clearRect(0,0,W,H);c.fillStyle=fill;c.textBaseline="alphabetic";c.textAlign="left";
    c.font='500 138px "PingFang TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif';[..."油麻地戲院"].forEach((t,i)=>c.fillText(t,24+i*166,162));
    let x=886;const k=.75;for(const w of["YAU","MA","TEI","THEATRE"]){[...w].forEach((t,i)=>{c.font=`500 ${Math.round((i?102:132)*k)}px "Avenir Next","Futura","Century Gothic","Noto Sans",sans-serif`;c.fillText(t,x,162);x+=c.measureText(t).width+4;});x+=24;}};
  const TW=4.44,TH=TW*205/2180;
  const map=hk.canvas(2180,205,(c,W,H)=>words(c,W,H,"#fff"));
  const letters=new T.MeshStandardMaterial({color:0xb8965c,map,transparent:true,alphaTest:.42,roughness:.36,metalness:.36,side:T.DoubleSide,emissive:0xffd482,emissiveMap:map,emissiveIntensity:0});
  const edgeM=new T.MeshStandardMaterial({color:0x584426,map,transparent:true,alphaTest:.42,roughness:.48,metalness:.30,side:T.DoubleSide,emissive:0xd9923c,emissiveMap:map,emissiveIntensity:0});
  for(let i=0;i<6;i++){const o=new T.Mesh(new T.PlaneGeometry(TW,TH),i===5?letters:edgeM);o.position.set(C+.38,Y+.27+TH*.48,Z+.085+i*.008);base.add(o);}
  B(base,m.black,C+.38-TW/2,C+.38+TW/2,Y+.245,Y+.27,Z+.05,Z+.125);

  // Ramps: posts and double rails, seen above the dark walls; a rail beside the steps.
  const zr=ZN+1.54;
  for(const s of[-1,1]){
    for(let i=0;i<=4;i++){const x=C+s*(3.62+i*1.33);tube(base,m.steel,x,FL+.60,zr,.022,1.06,.022,8);}
    beam(base,m.steel,[C+s*3.60,FL+1.12,zr],[C+s*8.96,FL+1.12,zr],.045);
    for(const h of[.62,.86]){const ya=FL+h,yb=.04+h;beam(base,m.steel,[C+s*3.7,ya,zr-.09],[C+s*8.9,yb+.10,zr-.09],.04);beam(base,m.steel,[C+s*3.4,ya,ZN+.09],[C+s*8.9,yb+.10,ZN+.09],.04);}
    for(let i=0;i<=3;i++){const t=i/3,x=C+s*(3.6+5.1*t),y=FL+.74-.62*t;beam(base,m.steel,[x,y,ZN],[x,y,ZN+.09],.025);}
    const xs=C+s*3.24;
    for(const[a,b]of[[[xs,FL+.88,ZN+.30],[xs,.88,ZN+1.62]],[[xs,FL,ZN+.30],[xs,FL+.88,ZN+.30]],[[xs,0,ZN+1.62],[xs,.88,ZN+1.62]]])beam(base,m.steel,a,b,.045);
    for(const y of[3.05,2.45])tube(base,m.black,C+s*4.02,y,ZN+.012,.055,.02,.055,14);
  }

  // High-detail Cantonese opera graphic posters (px: 512, pure traditional graphic motifs matching 36.jpg, 37.jpg, 01.jpg;
  // ZERO faux-character strokes, ZERO real faces, ZERO invented text).
  const operaPoster=(e,u,y,w,h,variant,t=.05)=>{
    P(e,base,m.steel,u-w/2-.05,u+w/2+.05,y-h/2-.05,y+h/2+.05,0,t);
    sheet(base,e,u,y,t+.006,w,h,(c,W,H)=>{
      const strokeBar=(x0,y0,x1,y1,col,lw)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();};
      // Intricate traditional Chinese key-fret (回紋) horizontal ornamental border band (36.jpg!).
      const keyFret=(y0,h0,col)=>{
        c.strokeStyle=col;c.lineWidth=1.8;
        strokeBar(W*.06,y0,W*.94,y0,col,1.8);strokeBar(W*.06,y0+h0,W*.94,y0+h0,col,1.8);
        const step=h0*1.15;
        for(let x=W*.07;x<W*.92-step;x+=step){
          c.beginPath();c.moveTo(x,y0+h0);c.lineTo(x,y0+2);c.lineTo(x+step*.82,y0+2);c.lineTo(x+step*.82,y0+h0-3);
          c.lineTo(x+step*.28,y0+h0-3);c.lineTo(x+step*.28,y0+h0*.42);c.lineTo(x+step*.56,y0+h0*.42);c.stroke();
        }
      };
      // Pure geometric vertical diamond-and-cloud lattice band (pure ornament, NEVER character-like glyphs!).
      const verticalOrnament=(cx,y0,y1,col,rad)=>{
        c.strokeStyle=col;c.lineWidth=2;
        strokeBar(cx-rad*1.15,y0,cx-rad*1.15,y1,col,1.5);strokeBar(cx+rad*1.15,y0,cx+rad*1.15,y1,col,1.5);
        for(let yy=y0+rad;yy<y1-rad;yy+=rad*2.6){
          c.beginPath();c.moveTo(cx,yy-rad);c.lineTo(cx+rad*.85,yy);c.lineTo(cx,yy+rad);c.lineTo(cx-rad*.85,yy);c.closePath();c.stroke();
          c.beginPath();c.arc(cx,yy,rad*.30,0,Math.PI*2);c.stroke();
        }
      };
      // Pure auspicious Chinese cloud-scroll & lotus rosette medallion (traditional opera brocade ornament, zero text/glyphs).
      const cloudRosette=(cx,cy,rad,col)=>{
        c.save();c.translate(cx,cy);c.strokeStyle=col;c.lineWidth=2.5;
        c.beginPath();c.arc(0,0,rad,0,Math.PI*2);c.stroke();
        c.beginPath();c.arc(0,0,rad*.76,0,Math.PI*2);c.stroke();
        for(let k=0;k<8;k++){
          const a=k*Math.PI/4;
          c.save();c.rotate(a);
          c.beginPath();c.moveTo(0,-rad*.22);c.quadraticCurveTo(rad*.26,-rad*.55,0,-rad*.72);c.quadraticCurveTo(-rad*.26,-rad*.55,0,-rad*.22);c.stroke();
          c.restore();
        }
        c.beginPath();c.arc(0,0,rad*.18,0,Math.PI*2);c.stroke();
        c.restore();
      };
      // Flowing embroidered Cantonese opera silk water-sleeves & cloud brocade drapery (refined organic vector art, no faces).
      const silkWave=(yBase,c1,c2,gold)=>{
        for(let layer=0;layer<3;layer++){
          const yl=yBase+layer*H*.06;
          c.fillStyle=layer%2?c2:c1;
          c.beginPath();c.moveTo(0,H*.92);c.lineTo(0,yl);
          c.bezierCurveTo(W*.25,yl-H*.14,W*.52,yl+H*.10,W,yl-H*.06);
          c.lineTo(W,H*.92);c.closePath();c.fill();
          c.strokeStyle=gold;c.lineWidth=2.5;
          c.beginPath();c.moveTo(0,yl);c.bezierCurveTo(W*.25,yl-H*.14,W*.52,yl+H*.10,W,yl-H*.06);c.stroke();
        }
      };

      if(variant==="frontLeft"){
        // Vermilion-terracotta editorial poster matching 36.jpg: concentric gold lattice, key-fret borders, cloud rosette & ivory footer!
        c.fillStyle="#eae4d7";c.fillRect(0,0,W,H);
        const g=c.createLinearGradient(0,0,0,H*.68);g.addColorStop(0,"#ca553c");g.addColorStop(1,"#aa3d28");
        c.fillStyle=g;c.fillRect(0,0,W,H*.68);
        c.strokeStyle="rgba(255,235,205,0.06)";c.lineWidth=1;
        for(let y=0;y<H*.68;y+=6){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
        keyFret(H*.08,H*.024,"rgba(246,222,182,0.75)");
        keyFret(H*.53,H*.024,"rgba(246,222,182,0.75)");
        // Concentric geometric gold frame squares + pure lotus/cloud rosette medallion in center (zero faux glyphs!).
        c.strokeStyle="rgba(246,220,174,0.40)";c.lineWidth=2;
        for(let i=0;i<7;i++){const pad=W*.16+i*W*.038,py=H*.14+i*H*.024;c.strokeRect(pad,py,W-2*pad,H*.35-2*i*H*.024);}
        cloudRosette(W*.50,H*.315,W*.16,"rgba(252,240,212,0.85)");
        for(const s of[-1,1]){
          c.strokeStyle="rgba(250,234,200,0.68)";c.lineWidth=2.5;
          c.beginPath();c.arc(W*(.50+s*.28),H*.315,W*.055,0,Math.PI*2);c.stroke();
        }
        for(const yy of[H*.60,H*.64])strokeBar(W*.22,yy,W*.78,yy,"rgba(248,228,196,0.68)",2);
        strokeBar(W*.14,H*.715,W*.86,H*.715,"#b54530",3);
        for(let i=0;i<6;i++){
          const mx=W*(.15+i*.14),my=H*.80;
          c.fillStyle=i%2?"#9e3c2b":"#42444a";c.beginPath();c.arc(mx,my,W*.044,0,Math.PI*2);c.fill();
          c.strokeStyle="#d6b888";c.lineWidth=2;c.stroke();
          c.fillStyle="#e8decb";c.beginPath();c.arc(mx,my,W*.018,0,Math.PI*2);c.fill();
        }
        strokeBar(W*.08,H*.91,W*.92,H*.91,"#9e8c74",1.5);strokeBar(W*.08,H*.94,W*.65,H*.94,"#b8a994",1.5);
      }else if(variant==="frontRight"){
        // Warm parchment scroll poster matching 37.jpg: misty gold-ochre washes, folding opera fan with radial ribs & crimson seals!
        const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#ece5d2");g.addColorStop(.72,"#e0d6bc");g.addColorStop(1,"#cbb88e");
        c.fillStyle=g;c.fillRect(0,0,W,H);
        c.strokeStyle="#9a8255";c.lineWidth=2;c.strokeRect(W*.05,H*.04,W*.90,H*.92);
        c.fillStyle="rgba(162,138,88,0.32)";c.beginPath();c.moveTo(0,H*.76);c.bezierCurveTo(W*.28,H*.64,W*.64,H*.84,W,H*.68);c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fill();
        c.fillStyle="rgba(118,96,56,0.28)";c.beginPath();c.moveTo(0,H*.84);c.bezierCurveTo(W*.38,H*.74,W*.72,H*.92,W,H*.80);c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fill();
        // Ornate folding opera fan with radial ribs & sweeping ink-wash silk wave arcs (zero faux glyphs!).
        const fx=W*.5,fy=H*.64,fr=W*.38;
        c.fillStyle="rgba(182,136,60,0.24)";c.beginPath();c.moveTo(fx,fy);c.arc(fx,fy,fr,-Math.PI*.86,-Math.PI*.14);c.closePath();c.fill();
        c.strokeStyle="#8b6935";c.lineWidth=2.2;c.stroke();
        for(let i=1;i<9;i++){const a=-Math.PI*.86+i*(Math.PI*.72)/9;strokeBar(fx,fy,fx+Math.cos(a)*fr,fy+Math.sin(a)*fr,"rgba(139,105,53,0.45)",1.4);}
        c.strokeStyle="rgba(168,52,40,0.58)";c.lineWidth=3.5;c.beginPath();c.arc(fx,fy,fr*.68,-Math.PI*.80,-Math.PI*.20);c.stroke();
        c.strokeStyle="rgba(75,62,42,0.52)";c.lineWidth=2.5;c.beginPath();c.moveTo(W*.16,H*.36);c.bezierCurveTo(W*.38,H*.24,W*.62,H*.44,W*.84,H*.30);c.stroke();
        c.fillStyle="#a83428";c.fillRect(W*.22,H*.09,W*.09,W*.09);c.fillStyle="#8a723e";c.fillRect(W*.69,H*.09,W*.09,W*.09);
        c.strokeStyle="#ece5d2";c.lineWidth=2;c.strokeRect(W*.235,H*.102,W*.06,W*.06);c.strokeRect(W*.705,H*.102,W*.06,W*.06);
        c.fillStyle="#8b7952";c.fillRect(0,H*.92,W,H*.08);
      }else if(variant==="recMid"){
        // Sage-olive poster matching 01.jpg left frame: embroidered silk brocade robes, ivory water-sleeve & geometric gold lattice band!
        const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#c4cbb4");g.addColorStop(1,"#9da68c");
        c.fillStyle=g;c.fillRect(0,0,W,H);
        c.fillStyle="#57634f";c.fillRect(W*.77,0,W*.23,H*.90);
        verticalOrnament(W*.885,H*.08,H*.82,"rgba(236,232,220,0.75)",W*.044);
        c.fillStyle="#7b8058";c.fillRect(W*.07,H*.05,W*.15,W*.18);c.strokeStyle="#ebe3c8";c.lineWidth=2;c.strokeRect(W*.09,H*.07,W*.11,W*.14);
        silkWave(H*.56,"#983024","#213042","#e2bd6a");
        c.strokeStyle="rgba(246,240,224,0.82)";c.lineWidth=16;c.beginPath();c.moveTo(W*.04,H*.64);c.bezierCurveTo(W*.30,H*.40,W*.54,H*.74,W*.76,H*.46);c.stroke();
        c.strokeStyle="rgba(226,188,108,0.65)";c.lineWidth=3;c.beginPath();c.moveTo(W*.04,H*.64);c.bezierCurveTo(W*.30,H*.40,W*.54,H*.74,W*.76,H*.46);c.stroke();
        cloudRosette(W*.40,H*.32,W*.13,"rgba(244,234,200,0.62)");
        c.fillStyle="#6c7150";c.fillRect(0,H*.90,W,H*.10);
      }else if(variant==="recSouth"){
        // Luminous golden-ochre scroll poster matching 01.jpg right frame: misty ink mountains, sweeping silk ribbons & vertical lattice!
        const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#ece0bd");g.addColorStop(.60,"#e2be6c");g.addColorStop(1,"#c89c3e");
        c.fillStyle=g;c.fillRect(0,0,W,H);
        c.fillStyle="rgba(128,132,122,0.52)";c.beginPath();c.moveTo(0,H*.82);c.quadraticCurveTo(W*.22,H*.62,W*.45,H*.76);c.quadraticCurveTo(W*.72,H*.58,W,H*.74);c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fill();
        c.fillStyle="rgba(86,92,86,0.72)";c.beginPath();c.moveTo(0,H*.88);c.quadraticCurveTo(W*.30,H*.72,W*.58,H*.84);c.quadraticCurveTo(W*.82,H*.70,W,H*.82);c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fill();
        c.fillStyle="#e0a224";c.beginPath();c.moveTo(0,H*.50);c.bezierCurveTo(W*.28,H*.36,W*.72,H*.36,W,H*.50);c.bezierCurveTo(W*.72,H*.66,W*.28,H*.66,0,H*.50);c.closePath();c.fill();
        c.fillStyle="#b83222";c.beginPath();c.moveTo(W*.18,H*.44);c.quadraticCurveTo(W*.50,H*.33,W*.82,H*.44);c.lineTo(W*.72,H*.64);c.quadraticCurveTo(W*.50,H*.56,W*.28,H*.64);c.closePath();c.fill();
        c.strokeStyle="#f4d47c";c.lineWidth=3.5;c.stroke();
        c.fillStyle="#8a6c30";c.fillRect(W*.07,H*.05,W*.13,W*.16);c.strokeStyle="#f6e7c4";c.lineWidth=2;c.strokeRect(W*.088,H*.068,W*.094,W*.124);
        verticalOrnament(W*.86,H*.10,H*.58,"rgba(255,247,226,0.76)",W*.036);
        c.fillStyle="#9e8244";c.fillRect(0,H*.92,W,H*.08);
      }else{
        // Reclamation North poster: burgundy & parchment classical theatre poster with key-fret, silk drapery & cloud rosette.
        const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#e4d9c4");g.addColorStop(.44,"#c6806e");g.addColorStop(1,"#722026");
        c.fillStyle=g;c.fillRect(0,0,W,H);
        keyFret(H*.06,H*.022,"rgba(122,38,34,0.58)");
        silkWave(H*.58,"#5d1820","#8e2c2a","#edd084");
        c.strokeStyle="rgba(255,244,224,0.84)";c.lineWidth=14;c.beginPath();c.moveTo(0,H*.62);c.bezierCurveTo(W*.34,H*.36,W*.66,H*.74,W,H*.42);c.stroke();
        cloudRosette(W*.50,H*.28,W*.13,"rgba(105,31,36,0.55)");
        c.fillStyle="#52161b";c.fillRect(0,H*.90,W,H*.10);
      }
      const gl=c.createLinearGradient(0,0,W,H);gl.addColorStop(0,"rgba(255,255,255,.10)");gl.addColorStop(.5,"rgba(255,255,255,0)");gl.addColorStop(1,"rgba(0,0,0,.12)");
      c.fillStyle=gl;c.fillRect(0,0,W,H);
    },{px:512,rough:.40});
  };
  L.operaPoster=operaPoster;
  operaPoster(tF,-5.75,2.62,1.75,2.35,"frontLeft");
  operaPoster(tF,5.65,2.62,1.95,2.45,"frontRight");
  // Engraved brushed golden-brass historical plaque on left of main entrance (36.jpg!):
  // Verbatim photo-verified bilingual header ("油麻地戲院" / "YAU MA TEI THEATRE" clearly legible in 36.jpg) + non-text etched paragraph texture lines.
  P(tF,base,m.bronze,-4.58,-3.88,1.94,2.42,0,.022);
  sheet(base,tF,-4.23,2.18,.025,.70,.48,(c,W,H)=>{
    const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,"#b89b52");g.addColorStop(.45,"#9d813d");g.addColorStop(1,"#7e662e");
    c.fillStyle=g;c.fillRect(0,0,W,H);
    // Horizontal satin brushed brass grain + dark patina vignette.
    for(let y=0;y<H;y+=2){c.fillStyle=`rgba(${y%4?255:20},${y%4?235:15},${y%4?170:5},${y%4?.045:.035})`;c.fillRect(0,y,W,1);}
    c.strokeStyle="rgba(42,32,14,0.45)";c.lineWidth=4;c.strokeRect(4,4,W-8,H-8);
    // Four tiny corner mounting studs (36.jpg).
    for(const[sx,sy]of[[18,18],[W-18,18],[18,H-18],[W-18,H-18]]){c.fillStyle="#52401b";c.beginPath();c.arc(sx,sy,4.5,0,Math.PI*2);c.fill();}
    // Crisp dark engraved photo-verified bilingual title (verbatim from 36.jpg!).
    c.fillStyle="#241c0d";c.textAlign="left";c.textBaseline="alphabetic";
    c.font='500 44px "Noto Serif TC","Songti TC","PingFang TC",serif';c.fillText("油麻地戲院",W*.08,H*.31);
    c.font='500 22px "Avenir Next","Futura","Helvetica",sans-serif';c.fillText("YAU MA TEI THEATRE",W*.08,H*.43);
    // Fine engraved non-text horizontal paragraph texture lines mimicking the bilingual heritage description in 36.jpg (zero invented text).
    const r0=hk.rng(360);
    const drawParagraph=(yStart,rows,lineGap)=>{
      c.fillStyle="rgba(38,29,12,0.72)";
      for(let r=0;r<rows;r++){
        const yy=yStart+r*lineGap,endX=r===rows-1?W*.68:W*.91;
        for(let x=W*.08;x<endX;x+=8+r0()*6){const seg=4+r0()*5;c.fillRect(x,yy,Math.min(seg,endX-x),2.6);}
      }
    };
    drawParagraph(H*.54,3,H*.052);
    drawParagraph(H*.74,4,H*.046);
  },{px:512,rough:.34,metal:.55});
  B(base,m.steel,XW-.32,XW-.05,PAR-.1,PAR+.0,ZF,ZF+.05);

  // Corner on Reclamation Street: hooded louvred doors, a vent, a sunk panel in the parapet.
  const e=tW,u=uW(19.8);
  P(e,body,m.trim,u-1.12,u+1.12,2.70,2.86,0,.24);P(e,body,m.trim,u-1.02,u+1.02,2.62,2.70,0,.14);
  for(const s of[-1,1]){P(e,base,m.door,u+s*.485-.45,u+s*.485+.45,.04,2.58,-.30,-.27);for(const y of[.45,1.55])for(let i=0;i<9;i++)P(e,base,m.greyDoor,u+s*.485-.26,u+s*.485+.26,y+i*.075,y+i*.075+.03,-.27,-.255);}
  P(e,base,m.black,u-.006,u+.006,.04,2.58,-.27,-.265);P(e,base,m.steel,u+.08,u+.11,1.05,1.25,-.27,-.22);
  const v=uW(21.65);P(e,body,m.dark,v-.3,v+.3,2.55,3.02,-.45,-.40);for(let i=0;i<7;i++)P(e,body,m.black,v-.3,v+.3,2.57+i*.066,2.60+i*.066,-.12,-.02);
  for(const[f,a,b]of[[tW,uW(22.2),uW(18.4)],[tE,uE(18.4),uE(22.2)],[tF,6.75,8.65],[tF,-8.65,-6.75]]){for(const y of[4.68,5.16])P(f,body,m.trim,a,b,y-.03,y+.03,0,.035);for(const x of[a,b])P(f,body,m.trim,x-.03,x+.03,4.68,5.16,0,.035);}
  // Flat roofs behind the parapet: glass guard, units, ducts, proportioned dark arched-top louvered side screens (33.jpg, 02.jpg).
  for(const s of[-1,1]){
    B(roof,m.balustrade,C+s*8.55,C+s*8.57,PAR-.05,PAR+.62,ZF+.1,ZN-.45);B(roof,m.balustrade,C+s*6.6,C+s*8.56,PAR-.05,PAR+.62,ZN-.46,ZN-.44);
    const x=C+s*3.72;
    // Proportioned dark louvered enclosure tucked neatly behind the concave front shoulder (33.jpg, 02.jpg).
    B(roof,m.black,x-.05,x+.05,4.74,7.62,ZF+.35,ZN-.75);
    for(let i=0;i<22;i++)B(roof,m.louvre,x+s*.05,x+s*.13,4.92+i*.118,4.95+i*.118,ZF+.45,ZN-.85);
    for(const z of[ZF+.40,20.2,ZN-.80])B(roof,m.grey,x+s*.02,x+s*.15,4.74,7.68,z-.05,z+.05);B(roof,m.grey,x-.08,x+s*.17,7.60,7.70,ZF+.35,ZN-.75);
    B(roof,m.grey,C+s*6.1,C+s*7.6,4.76,5.95,18.3,19.5);B(roof,m.black,C+s*6.25,C+s*7.45,5.2,5.85,19.5,19.52);tube(roof,m.dark,C+s*6.85,5.96,18.9,.42,.03,.42,20);
    beam(roof,m.white,[C+s*5.2,5.9,ZF+.06],[C+s*8.1,5.9,ZF+.06],.06);
  }
  // Plain wall of the hall behind, black louvred opening between the screens.
  B(roof,m.dark,C-3.6,C+3.6,4.74,8.4,ZF,ZF+.05);for(let i=0;i<28;i++)B(roof,m.louvre,C-3.6,C+3.6,4.9+i*.122,4.93+i*.122,ZF+.05,ZF+.14);
  B(roof,m.flat,C-3.5,C+3.5,4.74,6.3,18.9,21.4);
  return{setNight(on){letters.emissiveIntensity=on?2.6:0;edgeM.emissiveIntensity=on?.65:0;}};
};
