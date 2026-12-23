// Lui Seng Chun, close range: granite piers, the verandah ceiling, the three shopfronts and the shop room.
// Openings are placed from the solved photographs (SS2_05, April 2022, SS2_24); wording from full-size originals.
window.luiSengChunArcade=L=>{
  const {kit,m,Y,xz,turn,TN,IN,walls,piers,rim,flat,quad,wall}=L,{T,hk,emit,box,tube,beam,base}=kit;
  const {lck,prow,tm}=walls,B=base,G=.12;
  const KAI='"Kaiti TC","STKaiti","BiauKai","DFKai-SB","TW-Kai","Noto Serif CJK TC",serif',SONG='"Songti TC","Noto Serif CJK TC","PMingLiU",serif',HEI='"PingFang TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif';

  const head=window.luiSengChunPierCapital(T);
  for(const p of piers)if(p.id!=="T1")emit(B,m.granite,head,p.xz[0],Y.cap-.58,p.xz[1],1,1,1,p.r);

  // ---- Ceiling of the verandah: flat plaster, a beam from each pier to the wall, a small cove along the wall.
  const plaster=new T.MeshStandardMaterial({color:0xd8d2c2,roughness:.9,side:T.DoubleSide});
  L.shade(plaster,"soffit",`vec2 w=lsUV(hkPos);float d=lsBehind(w);vec3 n=lsN;
    float k=mix(.50,.27,smoothstep(.0,2.9,d))*(.94+.10*hsValue(w*1.1)+.05*(hsValue(w*7.)-.5));
    k*=abs(n.y)>.6?1.:.92;k*=1.-.10*smoothstep(.7,.9,hsValue(w*2.3+9.));
    outgoingLight=diffuseColor.rgb*k*vec3(1.,.975,.93)*mix(1.,.75,lsNight)*vec3(1.,mix(1.,.86,lsNight),mix(1.,.62,lsNight));`);
  flat(B,plaster,[...rim(-.29),IN[2],IN[1],IN[0]],Y.ceil,false);
  for(const w of[lck,prow,tm]){w.box(B,plaster,-.02,w.w+.02,4.50,Y.ceil,0,.10);w.box(B,plaster,-.02,w.w+.02,4.44,4.51,0,.055);}
  for(const[a,b]of[[[.17,-.3],[.17,-2.95]],[[4.75,-.3],[4.75,-2.95]],[[9.3,-.3],[9.3,-2.95]],[[13.85,-.3],[13.85,-2.95]],[[16.75,-2.72],[13.85,-2.95]],[[16.75,-5.97],[13.85,-5.95]],[[15.53,-7.97],[13.85,-5.95]],[[11.06,-11.59],[IN[3][0]+.12,IN[3][1]-.10]]]){
    const w=wall(a,b);w.box(B,plaster,0,w.w,4.40,Y.ceil,-.15,.15);w.box(B,plaster,0,w.w,4.54,Y.ceil,-.20,.20);
  }
  // Square black lamps in threes, a flat duct for their cable.
  const lampRow=(u,v,du,dv)=>{for(const k of[-1,0,1]){const[x,z]=xz(u+du*k*.52,v+dv*k*.52),r=turn(-dv,du);box(B,m.iron,x,Y.ceil-.045,z,.20,.09,.20,r);box(B,m.spot,x,Y.ceil-.093,z,.15,.012,.15,r);}
    const a=xz(u-du*1.5,v-dv*1.5),b=xz(u+du*1.5,v+dv*1.5);beam(B,plaster,[a[0],Y.ceil-.012,a[1]],[b[0],Y.ceil-.012,b[1]],.03);};
  for(const u of[2.5,7.0,11.6])lampRow(u,-1.55,1,0);lampRow(15.4,-4.35,0,-1);lampRow(12.9,-8.3,L.TM[0],L.TM[1]);

  // ---- Upper wall with its transoms, moulded shelf below them.
  const bar=(w,mt,s0,s1,y0,y1,t0,t1)=>w.box(B,mt,s0,s1,y0,y1,t0,t1);
  const ring=new T.RingGeometry(.155,.19,22);
  function grille(w,s0,s1,y0,y1,n){
    const W=(s1-s0)/n;
    w.quad(B,m.dark,s0,s1,y0,y1,-.20);w.quad(B,m.pane,s0,s1,y0,y1,-.17);
    bar(w,m.timber,s0,s1,y0,y0+.05,-.18,-.02);bar(w,m.timber,s0,s1,y1-.05,y1,-.18,-.02);
    for(let i=0;i<=n;i++)bar(w,m.timber,s0+W*i-(i?i===n?.05:.035:0),s0+W*i+(i===n?0:i?.035:.05),y0,y1,-.18,-.015);
    for(let i=0;i<n;i++){
      // Each light: narrow side strips, two interlaced rings and a lozenge between them.
      const a=s0+W*i+.035,b=s0+W*(i+1)-.035,c=(a+b)/2,h=(y0+y1)/2,q=.036;
      for(const k of[-1,1])bar(w,m.timber,c+k*(W/2-.13)-.011,c+k*(W/2-.13)+.011,y0+.05,y1-.05,-.10,-.06);
      for(const y of[y0+.14,y1-.14])bar(w,m.timber,a,b,y-.011,y+.011,-.10,-.06);
      for(const k of[-1,1])emit(B,m.timber,ring,...w.pt(c+k*.135,h,-.055),Math.min(1.1,W*1.15),1.1,1,w.r);
      for(const[u0,v0,u1,v1]of[[-.30,-.22,.0,.22],[.0,.22,.30,-.22],[-.30,.22,0,-.22],[0,-.22,.30,.22]]){const p=w.pt(c+u0*Math.min(1,W),h+v0,-.065),r=w.pt(c+u1*Math.min(1,W),h+v1,-.065);beam(B,m.timber,p,r,.020);}
    }
  }
  m.timber.side=T.DoubleSide;
  // [shelf from, to, transom from, to, bottom, top, lights]
  const bands=[[lck,[[-.02,4.0,.06,3.93,3.50,4.36,4],[4.74,8.66,4.81,8.61,3.50,4.36,4],[9.42,13.38,9.50,13.30,3.50,4.36,4]]],[prow,[[.50,2.68,.58,2.45,3.47,4.34,2]]],[tm,[[-.0,5.74,.18,5.40,3.45,4.18,5]]]];
  for(const[w,list]of bands){
    let at=-.0;
    for(const[a,b,s0,s1,y0,y1,n]of list){
      bar(w,m.cream,at,s0,2.93,4.6,-.24,0);at=s1;
      bar(w,m.cream,s0,s1,2.93,y0,-.24,0);bar(w,m.cream,s0,s1,y1,4.6,-.24,0);
      bar(w,m.trim,s0-.05,s0,y0-.02,y1+.05,-.02,.025);bar(w,m.trim,s1,s1+.05,y0-.02,y1+.05,-.02,.025);bar(w,m.trim,s0,s1,y1,y1+.05,-.02,.025);
      for(const[l0,l1,t]of[[2.93,2.99,.05],[2.99,3.10,.075],[3.10,3.13,.10],[3.13,3.24,.15],[3.24,3.28,.20],[3.28,3.40,.25],[3.40,3.43,.22]])bar(w,m.trim,a-t*.5+.02,b+t*.5-.02,l0,l1,-.02,t);
      grille(w,s0,s1,y0,y1,n);
    }
    bar(w,m.cream,at,w.w,2.93,4.6,-.24,0);
  }

  // ---- Terrazzo piers with a thin cream band, painted lintel strip above them.
  const pier=(w,s0,s1,t=.05)=>{bar(w,m.green,s0,s1,.05,2.80,-.24,t);bar(w,m.trim,s0-.004,s1+.004,2.80,2.85,-.2,t+.008);bar(w,m.green,s0,s1,2.85,2.94,-.24,t);};
  pier(lck,-.12,.15);pier(lck,3.97,4.68);pier(lck,8.62,9.42);pier(lck,13.33,lck.w+.05);
  pier(tm,3.72,4.50);pier(tm,5.42,tm.w+.02);pier(tm,-.03,.24);
  // Corner bay: green surround, broad rose architrave, thin green inner edge.
  pier(prow,-.05,.60);pier(prow,2.62,prow.w+.05);
  for(const[a,b]of[[.60,.82],[2.40,2.62]])bar(prow,m.rose,a,b,.05,2.93,-.2,.085);
  bar(prow,m.rose,.60,2.62,2.86,3.02,-.2,.085);
  for(const[a,b]of[[.82,.88],[2.34,2.40]])bar(prow,m.green,a,b,.05,2.86,-.2,.03);bar(prow,m.green,.82,2.40,2.78,2.86,-.2,.03);

  // ---- Corner entrance: brown frame, both leaves folded back, number plate on the lintel.
  for(const[a,b]of[[.88,.97],[2.25,2.34]])bar(prow,m.timber,a,b,G,2.78,-.22,-.03);bar(prow,m.timber,.88,2.34,2.62,2.78,-.22,-.03);bar(prow,m.timber,.93,2.29,2.60,2.64,-.2,-.05);
  for(const[s,k]of[[.99,-1],[2.23,1]]){
    const a=prow.pt(s,0,-.22),b=prow.pt(s+k*.17,0,-.86),e=kit.edge([a[0],a[2]],[b[0],b[2]]);
    e.panel(B,m.timber,0,1.37,0,e.w,2.46,.045);
    for(const side of[-1,1])for(const[y0,y1]of[[.26,.52],[.62,1.30],[1.40,2.10],[2.20,2.48]])e.panel(B,m.timber,0,(y0+y1)/2,side*.026,e.w-.18,y1-y0,.014);
  }
  bar(prow,m.kerb,.80,2.42,.05,.155,-.24,.12);
  prow.quad(B,L.sheet(256,128,(c,w,h)=>{c.fillStyle="#b9bcb8";c.fillRect(0,0,w,h);c.fillStyle="#46505c";c.font=`700 92px ${HEI}`;c.textAlign="center";c.textBaseline="middle";c.fillText("119",w/2,h/2+6);
    const r=hk.rng(5);for(let i=0;i<60;i++){c.fillStyle=`rgba(${120+r()*90},${115+r()*80},${100+r()*70},.5)`;c.fillRect(r()*w,r()*h,3+r()*18,2+r()*7);}}),1.66,1.86,2.66,2.76,-.024);

  // ---- Lai Chi Kok Road, south-east bay: narrow side door and the shop window with its white cabinet front.
  const frame=(w,mt,s0,s1,y0,y1,t=.09,d0=-.12,d1=.0)=>{bar(w,mt,s0,s0+t,y0,y1,d0,d1);bar(w,mt,s1-t,s1,y0,y1,d0,d1);bar(w,mt,s0,s1,y1-t,y1,d0,d1);bar(w,mt,s0,s1,y0,y0+t,d0,d1);};
  bar(lck,m.trim,.15,3.97,.05,.40,-.24,.05);bar(lck,m.trim,3.86,3.97,.4,2.94,-.24,.03);
  frame(lck,m.bronze,.15,1.02,.40,2.93,.07);frame(lck,m.bronze,1.02,3.86,.40,2.93,.055);
  lck.quad(B,m.recess,.2,.98,.42,2.9,-.16);lck.quad(B,m.pane,.2,1.0,.44,2.9,-.06);lck.quad(B,m.pane,1.06,3.82,.44,2.9,-.06);
  const white=m.white;
  bar(lck,m.recess,1.02,3.92,.36,.44,-.95,-.12);lck.quad(B,m.recess,1.02,3.92,.44,2.93,-.86);
  bar(lck,m.shop,1.15,3.8,2.86,2.89,-.6,-.3);
  // Shelves and little windows of the white cabinet, as a relief.
  for(const y of[.98,1.02,1.52,1.56,2.02,2.06,2.42])bar(lck,m.recess,2.62,3.84,y,y+.035,-.86,-.62);
  for(let r=0;r<3;r++)for(let i=0;i<4;i++){const s=2.74+i*.285,y=[1.16,1.66,2.13][r];bar(lck,white,s-.015,s+.225,y-.02,y+(r===2?.24:.31),-.86,-.80);lck.quad(B,m.dark,s+.02,s+.10,y,y+(r===2?.2:.27),-.795);lck.quad(B,m.dark,s+.12,s+.20,y,y+(r===2?.2:.27),-.795);}
  for(let i=0;i<4;i++)bar(lck,m.recess,2.64+i*.3,2.90+i*.3,.50,.94,-.86,-.66);
  const glyphs=(w,h,paint)=>L.sheet(w,h,(c,W,H)=>{c.clearRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";paint(c,W,H);},{clear:true});
  lck.quad(B,glyphs(128,512,(c,W)=>{c.fillStyle="#2d4b78";c.font=`700 112px ${KAI}`;[..."雷生春堂"].forEach((k,i)=>c.fillText(k,W/2,66+i*126));}),2.36,2.62,1.05,2.09,-.045);
  lck.quad(B,glyphs(384,128,(c,W,H)=>{c.fillStyle="#1d1c1a";c.font=`700 116px ${KAI}`;c.fillText("春生雷",W/2,H/2+4);}),3.13,3.61,2.40,2.56,-.62);

  // ---- Middle bay: four tall sheets in bronze frames, long pull handles, couplet on the outer sheets.
  bar(lck,m.trim,4.68,4.80,.05,2.94,-.24,.03);bar(lck,m.trim,8.56,8.63,.05,2.94,-.24,.03);
  bar(lck,m.kerb,4.68,8.63,.05,.24,-.30,.16);bar(lck,m.yellow??=new T.MeshStandardMaterial({color:0xc9a227,roughness:.8}),4.72,8.6,.24,.246,.09,.15);
  bar(lck,m.bronze,4.80,8.56,2.80,2.94,-.14,.0);bar(lck,m.bronze,4.80,8.56,.24,.33,-.14,.0);
  for(const[s,w]of[[4.80,.08],[5.71,.09],[6.62,.055],[6.685,.055],[7.60,.09],[8.48,.08]])bar(lck,m.bronze,s,s+w,.24,2.94,-.12,.0);
  lck.quad(B,m.pane,4.86,8.5,.30,2.82,-.055);
  for(const s of[5.93,6.58,6.78,7.50]){const p=lck.pt(s,1.62,.085);tube(B,m.bronze,...p,.017,1.62,.017,12);for(const y of[.92,2.32]){const a=lck.pt(s,y,-.03),b=lck.pt(s,y,.085);beam(B,m.bronze,a,b,.02);}}
  const couplet=(text,small)=>glyphs(160,1024,(c,W)=>{c.fillStyle="#cdbb9c";c.font=`700 124px ${KAI}`;[...text].forEach((k,i)=>c.fillText(k,W/2-10,76+i*136));if(small){c.font=`600 26px ${KAI}`;[...small].forEach((k,i)=>c.fillText(k,W-18,760+i*30));c.fillStyle="#a8483a";c.fillRect(W-31,900,26,26);}});
  lck.quad(B,couplet("生民仰望藥回春"),5.08,5.42,.72,2.55,-.045);lck.quad(B,couplet("雷雨功深揚灑露"),7.88,8.22,.72,2.55,-.045);

  // ---- Bay next to the corner: timber shutter boards, mirrored couplet panels, concertina gate, long iron bar.
  const D=.60;
  bar(lck,m.green,9.42,13.33,.05,D,-.24,.05);for(const s of[9.42,12.93])bar(lck,m.rose,s,s+.40,.05,D-.03,-.2,.062);
  bar(lck,m.timber,9.42,13.33,2.52,2.94,-.2,.02);bar(lck,m.timber,9.42,13.33,D,D+.09,-.2,.04);bar(lck,m.timber,9.42,13.33,2.86,2.94,-.1,.07);
  for(const[a,b]of[[9.90,10.86],[10.92,11.83],[11.89,12.85]]){bar(lck,m.timber,a,b,2.60,2.80,.02,.035);for(const[x0,x1,y0,y1]of[[a,b,2.585,2.60],[a,b,2.80,2.815],[a-.015,a,2.585,2.815],[b,b+.015,2.585,2.815]])bar(lck,m.timber,x0,x1,y0,y1,.02,.05);}
  const mirror=text=>L.sheet(192,1152,(c,W,H)=>{
    const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,"#9ba3a4");g.addColorStop(.35,"#c3c7c4");g.addColorStop(.6,"#6f7879");g.addColorStop(1,"#aeb2ae");c.fillStyle=g;c.fillRect(0,0,W,H);
    const r=hk.rng(77);for(let i=0;i<26;i++){c.fillStyle=`rgba(${40+r()*40},${46+r()*40},${48+r()*40},.35)`;c.fillRect(20,r()*H,W-40,6+r()*26);}
    c.strokeStyle="rgba(232,234,230,.8)";c.lineWidth=5;c.setLineDash([9,6]);c.strokeRect(17,17,W-34,H-34);c.setLineDash([]);
    c.fillStyle="#b98b4c";c.font=`700 104px ${KAI}`;c.textAlign="center";c.textBaseline="middle";[...text].forEach((k,i)=>k!=="　"&&c.fillText(k,W/2,92+i*(H-170)/9));
  },{rough:.18,metal:.35});
  // The right-hand panel is worn: only the characters that can still be read are drawn.
  for(const[s,text]of[[9.46,"外治肚痛抽筋痾嘔葯粉"],[12.94,"跌　　　止血　　　"]]){
    lck.quad(B,mirror(text),s+.07,s+.28,1.20,2.42,.028);
    for(const[x0,x1,y0,y1]of[[s,s+.06,D+.08,2.54],[s+.29,s+.35,D+.08,2.54],[s,s+.35,2.42,2.54],[s,s+.35,D+.08,1.20]])bar(lck,m.timber,x0,x1,y0,y1,-.1,.05);
    // Carved corner block above.
    bar(lck,m.timber,s+.02,s+.33,2.57,2.86,.02,.045);
    for(let i=0;i<9;i++){const a=i*.7,q=.035+.008*i;box(B,m.timber,...lck.pt(s+.175+Math.cos(a)*q,2.715+Math.sin(a)*q*1.1,.052),.045,.022,.02,lck.r);}
  }
  for(const s of[9.83,10.155,10.48,12.02,12.32,12.62]){
    bar(lck,m.timber,s,s+(s<11?.315:.292),D+.09,2.52,-.06,.008);
    for(const y of[.86,2.26])bar(lck,m.timber,s+.03,s+(s<11?.285:.262),y,y+.03,.0,.022);
    bar(lck,m.timber,s+.10,s+.20,.76,.775,.01,.045);
  }
  bar(lck,m.timber,9.66,13.10,1.04,1.085,.035,.06);bar(lck,m.iron,9.74,9.80,.96,1.05,.05,.08);
  lck.quad(B,m.pane,10.8,12.02,D+.05,2.52,-.16);
  for(let i=0;i<=11;i++){const s=10.82+i*1.18/11;bar(lck,m.iron,s-.009,s+.009,D+.09,2.50,-.045,-.02);}
  for(let i=0;i<11;i++)for(let j=0;j<6;j++){const s=10.82+i*1.18/11,w=1.18/11,y=D+.16+j*.375;for(const[a,b]of[[0,1],[1,0]])beam(B,m.iron,lck.pt(s+a*w,y,-.03),lck.pt(s+b*w,y+.19,-.03),.011);}

  // ---- Tong Mi Road front: three barred sashes with pebbled glass, rose panels, one brown door.
  const pebble=new T.MeshStandardMaterial({color:0xb7a98c,roughness:.25});
  L.shade(pebble,"pebble",`vec3 n=lsN;vec2 q=lsFace(hkPos,n);float fw=lsFine(q);
    vec2 g=q*95.;float b=hsValue(g)+.5*hsValue(g*2.1),near=1.-smoothstep(.004,.016,fw);
    float room=hsValue(vec2(q.x*1.9,q.y*.8)+3.),band=smoothstep(.35,.75,hsValue(vec2(q.x*4.3+near*b*.35,q.y*.5)));
    vec3 c=mix(vec3(.13,.125,.115),vec3(.62,.51,.36),room*.75)+vec3(.20,.21,.21)*band*(1.-lsNight);
    c*=.86+near*.5*(b-.7);outgoingLight=c*mix(.72,1.15,lsNight);`);
  tm.box(B,m.green,.24,3.72,.05,.98,-.24,.05);
  for(const s of[.42,1.50,2.58]){tm.box(B,m.trim,s,s+.95,.30,.80,.0,.062);tm.box(B,m.rose,s+.045,s+.905,.345,.755,.0,.070);}
  tm.box(B,m.timber,.20,3.76,.94,1.04,-.2,.11);tm.box(B,m.timber,.24,3.72,2.66,2.94,-.2,.05);tm.box(B,m.timber,.20,3.76,2.78,2.90,-.1,.09);
  tm.quad(B,pebble,.3,3.7,1.0,2.7,-.14);
  for(const s of[.24,1.33,2.45,3.54]){tm.box(B,m.timber,s,s+.19,1.02,2.72,-.18,.055);tm.box(B,m.timber,s-.02,s+.21,2.60,2.72,-.1,.085);}
  for(const s of[.43,1.52,2.64]){
    const w=s>2?.90:.92;frame(tm,m.timber,s,s+w,1.04,2.66,.055,-.14,-.02);tm.box(B,m.timber,s,s+w,1.80,1.88,-.14,-.02);
    for(let i=1;i<=6;i++)tm.box(B,m.timber,s+w*i/7-.009,s+w*i/7+.009,1.06,2.64,-.075,-.05);
    for(const y of[1.24,1.62,2.05,2.42])tm.box(B,m.timber,s,s+w,y-.010,y+.010,-.085,-.045);
  }
  tm.box(B,m.timber,4.50,5.42,2.74,2.94,-.24,.03);frame(tm,m.timber,4.50,5.42,.10,2.80,.075,-.2,.02);
  tm.box(B,m.timber,4.575,5.345,.13,1.18,-.10,-.04);tm.box(B,m.timber,4.70,5.22,.30,1.02,-.05,-.026);
  frame(tm,m.timber,4.575,5.345,1.15,2.73,.11,-.10,-.04);tm.quad(B,pebble,4.66,5.26,1.2,2.68,-.085);
  for(let i=1;i<=6;i++)tm.box(B,m.timber,4.68+i*.083-.007,4.68+i*.083+.007,1.24,2.64,-.06,-.045);
  for(const y of[1.42,2.42])tm.box(B,m.timber,4.68,5.24,y-.007,y+.007,-.06,-.04);
  tube(B,m.iron,...tm.pt(4.63,1.30,.0),.011,.22,.011,8);tm.box(B,m.grey,4.575,5.345,.13,.22,-.04,-.034);

  // ---- Plaques on the terrazzo piers, set from the photographs of December 2022.
  const lines=(c,W,list)=>{c.textAlign="center";for(const[text,y,size,font,weight=500]of list){c.font=`${weight} ${size}px ${font}`;c.fillText(text,W/2,y,W*.92);}};
  const plaque=(s,y,w,h,mat)=>{lck.quad(B,mat,s-w/2,s+w/2,y-h/2,y+h/2,.073);bar(lck,m.iron,s-w/2-.012,s+w/2+.012,y-h/2-.012,y+h/2+.012,.04,.071);};
  plaque(9.02,1.70,.54,.40,L.sheet(1024,760,(c,W,H)=>{
    const g=c.createLinearGradient(0,0,W,0);[[0,"#a9a7a9"],[.3,"#cfcccc"],[.42,"#c9a588"],[.5,"#d9d6d5"],[.62,"#b7b2b2"],[.7,"#c7a78f"],[.8,"#c9c7c8"],[1,"#8f8c90"]].forEach(([k,v])=>g.addColorStop(k,v));c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle="#b3242c";c.beginPath();c.arc(W*.47,62,40,0,7);c.fill();c.fillStyle="#efe9e6";for(let i=0;i<5;i++){c.save();c.translate(W*.47,62);c.rotate(i*1.2566);c.beginPath();c.ellipse(0,-17,8,15,.35,0,7);c.fill();c.restore();}
    c.fillStyle="#33302f";lines(c,W,[["雷生春建於 1931 年，",190,29,SONG],["為香港特別行政區政府擁有的一級歷史建築，",244,29,SONG],["現已活化為香港浸會大學中醫藥學院 - 雷生春堂。",298,29,SONG,700],["Lui Seng Chun was built in 1931.",478,23,"Times New Roman,serif"],["It is a Government-owned Grade 1 historic building.  It has now been revitalised into",518,23,"Times New Roman,serif"],["Hong Kong Baptist University School of Chinese Medicine – Lui Seng Chun.",558,23,"Times New Roman,serif",700]]);
    c.strokeStyle="#77706f";c.lineWidth=2;for(let i=0;i<32;i++){const x=112+i*25.8;c.beginPath();c.moveTo(x-7,362);c.bezierCurveTo(x+3,374,x-13,394,x-7,410);c.moveTo(x+7,362);c.bezierCurveTo(x-3,374,x+13,394,x+7,410);c.stroke();}c.strokeRect(100,352,824,10);c.strokeRect(100,410,824,8);
    c.fillStyle="#33302f";c.font=`600 20px ${SONG}`;c.textAlign="left";c.fillText("活化歷史建築伙伴計劃",190,672);c.fillStyle="#26427c";c.font=`600 24px ${SONG}`;c.fillText("香港浸會大學",690,662);c.font="600 14px sans-serif";c.fillText("HONG KONG BAPTIST UNIVERSITY",690,684);c.fillRect(640,636,34,44);
  },{rough:.32,metal:.35}));
  plaque(4.32,1.63,.44,.315,L.sheet(1024,730,(c,W,H)=>{
    c.fillStyle="#5d4a33";c.fillRect(0,0,W,H);const r=hk.rng(9);for(let i=0;i<2600;i++){c.fillStyle=`rgba(${60+r()*70},${44+r()*52},${26+r()*32},.35)`;c.fillRect(r()*W,r()*H,2+r()*12,1+r()*6);}
    c.strokeStyle="#cda878";c.lineWidth=20;c.strokeRect(10,10,W-20,H-20);c.lineWidth=3;c.strokeRect(34,34,W-68,H-68);c.fillStyle="#d8bf93";
    lines(c,W,[["因應活化歷史建築伙伴計劃，此樓宇現由香港浸會大學活化再利用為",128,28,SONG],["香港浸會大學中醫藥學院 － 雷生春堂。",168,28,SONG],["Under the Revitalising Historic Buildings Through Partnership",368,27,"Times New Roman,serif"],["Scheme, this building is revitalized by Hong Kong Baptist University",406,27,"Times New Roman,serif"],["as Hong Kong Baptist University School of Chinese Medicine - Lui",444,27,"Times New Roman,serif"],["Seng Chun.",482,27,"Times New Roman,serif"]]);
  },{rough:.4,metal:.3}));

  // ---- Stand by the corner door: "the ground floor is open to visitors".
  {const p=prow.pt(.36,0,.42),t=.2;const a=prow.r-t;tube(B,m.grey,p[0],.62,p[2],.016,1.0,.016,12);tube(B,m.grey,p[0],.135,p[2],.17,.03,.15,24);
    const card=L.sheet(512,384,(c,W,H)=>{c.fillStyle="#d3c295";c.fillRect(0,0,W,H);c.strokeStyle="#a98d4e";c.lineWidth=12;c.strokeRect(6,6,W-12,H-12);c.fillStyle="#6d5f35";lines(c,W,[["地面層歡迎",166,84,HEI],["自由參觀",286,84,HEI]]);});
    box(B,m.grey,p[0],1.30,p[2],.50,.38,.018,a);const g=new T.Mesh(new T.PlaneGeometry(.47,.35),card);g.position.set(p[0]+Math.sin(a)*.012,1.30,p[2]+Math.cos(a)*.012);g.rotation.y=a;B.add(g);}

  // ---- The shop room: one lit hall seen through every opening.
  const R=[[.25,-3.2],[13.62,-3.2],[13.62,-5.85],[9.12,-9.0],[8.5,-5.5],[.25,-5.5]];
  const floor=new T.MeshStandardMaterial({color:0x9c3f22,roughness:.5});
  L.shade(floor,"shopfloor",`vec2 w=lsUV(hkPos);vec2 g=w/.20,r=fract(g)-.5;vec2 c=fract(g+.5)-.5;float fw=lsFine(w);
    vec3 a=vec3(.235,.060,.030)*(.75+.5*hsHash(floor(g)));float d=abs(c.x)+abs(c.y);
    a=mix(a,vec3(.36,.215,.085),(1.-smoothstep(.17,.18+fw*4.,d)));a*=1.-.35*(1.-smoothstep(.012,.02+fw*4.,.5-max(abs(r.x),abs(r.y))));
    vec3 ray=hsRay();vec3 q=reflect(ray,vec3(0.,1.,0.));
    outgoingLight=a*(.62+.25*lsNight)+vec3(.55,.47,.35)*(.05+.5*pow(1.-max(-ray.y,0.),4.))*hsValue(w*1.4+q.xz*2.);`);
  flat(B,floor,R,G+.012);flat(B,m.recess,R,4.5,false);
  for(let i=3;i<R.length;i++){const w=wall(R[(i+1)%R.length],R[i]);w.quad(B,m.room,0,w.w,G,4.5,0,"m");w.box(B,m.timber,0,w.w,G,.30,0,.02);}
  const span=(mt,u0,u1,v0,v1,y0,y1)=>{const w=wall([u0,v1],[u1,v1]);w.box(B,mt,0,u1-u0,y0,y1,v0-v1,0);};
  // Counter with a stone top, the two bronze urns, lit cabinets of small drawers behind.
  span(m.timber,4.7,8.1,-4.98,-4.42,G,1.02);span(m.bronze,4.62,8.18,-5.05,-4.35,1.02,1.08);for(const[a,b]of[[4.78,5.82],[5.9,6.94],[7.02,8.02]])span(m.recess,a,b,-4.42,-4.40,.24,.94);
  const urn=window.luiSengChunTeaUrn(T);for(const u of[7.1,7.75]){const[x,z]=xz(u,-4.72);emit(B,m.urn??=(()=>{const q=new T.MeshStandardMaterial({color:0x8a6a3c,roughness:.3,metalness:.5});L.street.steel(q,{tint:[.62,.44,.22],blur:.09,key:"urn"});return q;})(),urn,x,1.08,z,1,1,1,turn(0,1));}
  const drawers=L.sheet(1024,768,(c,W,H)=>{c.fillStyle="#3a2115";c.fillRect(0,0,W,H);const r=hk.rng(31);
    for(let j=0;j<9;j++)for(let i=0;i<14;i++){const x=16+i*71,y=(j<4?20:60)+j*74;if(j<4){c.fillStyle=`rgb(${196+r()*50|0},${150+r()*50|0},${92+r()*40|0})`;c.fillRect(x+3,y+3,64,66);for(let k=0;k<4;k++){c.fillStyle=["#6b2f1d","#e8dfc9","#375a3c","#9a7a3c","#c9b48a"][r()*5|0];c.fillRect(x+8+k*15,y+28+r()*8,11,34);}}else{c.fillStyle=`rgb(${92+r()*22|0},${52+r()*14|0},${30+r()*10|0})`;c.fillRect(x+3,y+3,64,66);c.fillStyle="#c49a55";c.fillRect(x+28,y+32,14,9);}}},{glow:.62,rough:.8});
  {const w=wall([4.4,-5.38],[8.35,-5.38]);w.quad(B,drawers,0,w.w,.4,3.0,0);w.box(B,m.timber,-.05,w.w+.05,3.0,3.12,-.28,.05);w.box(B,m.timber,-.05,w.w+.05,G,.4,-.28,.03);for(const s of[-.05,w.w])w.box(B,m.timber,s,s+.05,G,3.1,-.28,.05);}
  {const w=wall([5.0,-4.02],[7.5,-4.02]);w.quad(B,L.sheet(1280,150,(c,W,H)=>{c.fillStyle="#efe3c4";c.fillRect(0,0,W,H);c.fillStyle="#33291d";c.font=`600 66px ${SONG}`;c.textAlign="center";c.textBaseline="middle";c.fillText("香港浸會大學中醫藥學院-雷生春堂",W/2,H/2+4,W-60);},{glow:.8}),0,w.w,2.28,2.57,.03);w.box(B,m.bronze,-.02,w.w+.02,2.26,2.59,-.05,.02);for(const s of[.3,2.2])w.box(B,m.iron,s,s+.015,2.59,4.5,-.02,.0);}
  // Glass cases, dark cabinet and chairs of the waiting corner, the lift at the far end.
  span(m.timber,9.3,10.3,-5.9,-5.2,G,.95);span(m.pane,9.35,10.25,-5.85,-5.25,.95,1.75);span(m.timber,9.3,10.3,-5.9,-5.2,1.75,1.80);
  span(m.timber,11.5,12.9,-6.35,-5.85,G,1.0);span(m.timber,10.9,11.35,-6.2,-5.75,.48,.53);for(const[u,v]of[[10.92,-6.17],[11.32,-6.17],[10.92,-5.78],[11.32,-5.78]])span(m.timber,u,u+.035,v-.035,v,G,v<-6?1.05:.5);
  {const w=wall([.27,-5.35],[.27,-3.65]);w.box(B,m.bronze,.2,1.5,G,2.45,0,.03);w.box(B,m.iron,.845,.855,G,2.4,.03,.034);}
  for(const u of[4.6,6.6,9.3,11.2,12.6])for(const v of[-4.1,-5.3]){const[x,z]=xz(u,v);tube(B,m.shop,x,3.32,z,.07,.03,.07,14);tube(B,m.iron,x,3.90,z,.007,1.14,.007,5);tube(B,m.iron,x,3.36,z,.09,.09,.03,14);}
  // Carved timber screen head and the two gold boards that face the door.
  const gold=L.sheet(768,320,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#6d4a16");g.addColorStop(1,"#a3752a");c.fillStyle="#2c170e";c.fillRect(0,0,W,H);c.fillStyle=g;c.fillRect(26,26,W-52,H-52);c.strokeStyle="#3a1f10";c.lineWidth=5;c.strokeRect(40,40,W-80,H-80);},{glow:.18,rough:.5});
  {const w=wall([12.05,-3.78],[12.05,-4.98]),ink=new T.MeshStandardMaterial({color:0x130d08,roughness:.6});L.shade(ink,"ink","outgoingLight*=.8;");w.quad(B,gold,0,w.w,2.62,3.16,.03);w.box(B,m.timber,-.03,w.w+.03,2.60,3.18,-.03,.026);const p=w.pt(w.w/2,2.71,.03);emit(B,ink,window.luiSengChunName(T),...p,.46,.56,.2,w.r);}
  {const w=wall([12.02,-5.04],[12.42,-5.98]);w.quad(B,gold,0,w.w,2.62,3.16,.03);w.box(B,m.timber,-.03,w.w+.03,2.60,3.18,-.03,.026);w.quad(B,L.sheet(768,320,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#130d08";c.font=`700 190px ${KAI}`;c.textAlign="center";c.textBaseline="middle";c.fillText("堂福敬",W/2,H/2+6);},{clear:true}),.05,w.w-.05,2.64,3.14,.036);}
  span(m.recess,10.52,10.70,-6.6,-3.2,1.98,2.62);span(m.white,10.7,10.95,-5.05,-4.0,2.16,2.44);span(m.dark,10.95,10.955,-4.98,-4.07,2.18,2.21);
  span(m.timber,11.86,11.98,-5.85,-3.2,2.60,3.9);span(m.timber,11.86,11.98,-3.42,-3.2,G,3.9);span(m.timber,11.86,11.98,-5.85,-5.66,G,3.9);
for(let i=0;i<30;i++){const k=Math.abs(i-14.5)/14.5,d=.08+.50*Math.pow(k,2.2)+.05*Math.abs(Math.sin(k*9.4));span(m.timber,11.88,11.96,-3.42-i*.0747-.0747,-3.42-i*.0747,2.62-d,2.64);}
  return{};
};
