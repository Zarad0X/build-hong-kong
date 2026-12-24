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
  // Square black lamps in threes, joined by a white conduit that runs back to the wall.
  const lampRow=(u,v,du,dv)=>{for(const k of[-1,0,1]){const[x,z]=xz(u+du*k*.78,v+dv*k*.78),r=turn(-dv,du);box(B,m.iron,x,Y.ceil-.035,z,.36,.07,.24,r);box(B,m.iron,x,Y.ceil-.075,z,.30,.02,.19,r);box(B,m.arc,x,Y.ceil-.0865,z,.25,.004,.14,r);}
    const e=(a,b)=>{const p=xz(...a),q=xz(...b);beam(B,plaster,[p[0],Y.ceil-.012,p[1]],[q[0],Y.ceil-.012,q[1]],.024);};
    e([u-du*1.05,v-dv*1.05],[u+du*1.05,v+dv*1.05]);e([u+du*.4,v+dv*.4],[u+du*.4-dv*.0-(dv?1.4:0),v+dv*.4-(du?1.3*Math.sign(du):0)]);};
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
  lck.quad(B,m.recess,.2,.98,.42,2.9,-.16);lck.quad(B,m.pane,.2,1.0,.44,2.9,-.06);lck.quad(B,L.paneClear,1.06,3.82,.44,2.9,-.06);
  const white=m.white;
  bar(lck,L.bright,1.02,3.92,.36,.44,-.95,-.12);lck.quad(B,L.bright,1.02,3.92,.44,2.93,-.86);
  bar(lck,m.shop,1.15,3.8,2.86,2.89,-.6,-.3);
  // The house itself as a white relief, nearly as high as the pane: five bays of recessed panels between pilasters, a pair
  // of narrow windows in each, balustrade bands, a stepped cornice and a small pediment with the name (SS2_05).
  {const D=(s0,s1,y0,y1,t1=-.70,mt=L.relief)=>bar(lck,mt,s0,s1,y0,y1,-.86,t1),S0=1.10,S1=3.86,N=5,W=(S1-S0)/N;
    bar(lck,L.bright,1.02,1.055,.44,2.93,-.86,-.12);D(1.06,S1,.44,.50,-.56);D(1.06,S1,2.50,2.93,-.85);D(S0,S1,.50,2.50,-.80);
    for(let i=0;i<=N;i++){const s=Math.min(S1-.045,Math.max(S0+.045,S0+W*i));D(s-.045,s+.045,.50,2.50,-.68);for(const y of[.96,1.43,1.88,2.44])D(s-.06,s+.06,y,y+.04,-.66);D(s-.055,s+.055,.50,.56,-.665);}
    for(const[y,t]of[[1.00,-.60],[1.47,-.61],[1.92,-.61]]){D(S0,S1,y,y+.022,t+.0);D(S0,S1,y+.022,y+.050,t+.04);}
    for(const[y,t]of[[2.48,-.64],[2.52,-.59],[2.565,-.55]])D(S0,S1,y,y+.045,t);D(S0,S1,2.61,2.64,-.70);
    const c0=S0+W*2.5;D(c0-.42,c0+.42,2.60,2.71,-.66);D(c0-.33,c0+.33,2.71,2.765,-.66);D(c0-.20,c0+.20,2.765,2.80,-.66);D(c0-.35,c0+.35,2.765,2.775,-.63);
    for(let i=0;i<N;i++){const a=S0+W*i+.045,z=a+W-.09,c=(a+z)/2;
      D(a+.05,z-.05,.60,.63,-.775);D(a+.05,z-.05,.90,.93,-.775);D(a+.05,a+.075,.63,.90,-.775);D(z-.075,z-.05,.63,.90,-.775);
      for(const y of[1.05,1.52,1.97]){D(a,z,y,y+.025,-.70);D(a,z,y+.115,y+.14,-.69);for(let j=0;j<9;j++){const u=a+(z-a)*(j+.5)/9;D(u-.011,u+.011,y+.025,y+.115,-.715);}
        const y0=y+.155,y1=y+.345;D(a+.02,z-.02,y1+.035,y1+.055,-.77);
        for(const k of[-1,1]){const u=c+k*W*.21;D(u-.075,u+.075,y0-.012,y0,-.755);D(u-.075,u+.075,y1,y1+.014,-.755);for(const q of[-1,1]){const h=u+q*.030;lck.quad(B,L.slit,h-.017,h+.017,y0,y1,-.797);}D(u-.012,u+.012,y0,y1,-.775);for(const q of[-1,1])D(u+q*.062-.012,u+q*.062+.012,y0,y1,-.77);}}}}
  const glyphs=(w,h,paint)=>L.sheet(w,h,(c,W,H)=>{c.clearRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";paint(c,W,H);},{clear:true});
  // The name in blue on the glass, the same hand as the boards.
  const LT=window.luiSengChunLettering,onGlass=mt=>{mt.side=T.DoubleSide;return mt;};
  lck.quad(B,onGlass(glyphs(160,640,c=>{c.fillStyle="#274f8f";[..."雷生春堂"].forEach((k,i)=>LT.glyph(c,k,12,12+i*158,136));})),2.30,2.60,1.02,2.22,-.045);
  lck.quad(B,glyphs(768,208,c=>{c.fillStyle="#23211f";[..."春生雷"].forEach((k,i)=>LT.glyph(c,k,60+i*236,16,176));}),2.225,2.735,2.622,2.755,-.655);

  // ---- Middle bay: four tall sheets in bronze frames, long pull handles, couplet on the outer sheets.
  bar(lck,m.trim,4.68,4.80,.05,2.94,-.24,.03);bar(lck,m.trim,8.56,8.63,.05,2.94,-.24,.03);
  bar(lck,m.kerb,4.68,8.63,.05,.24,-.30,.16);bar(lck,m.yellow??=new T.MeshStandardMaterial({color:0xc9a227,roughness:.8}),4.72,8.6,.24,.246,.09,.15);
  bar(lck,m.bronze,4.80,8.56,2.80,2.94,-.14,.0);bar(lck,m.bronze,4.80,8.56,.24,.33,-.14,.0);
  for(const[s,w]of[[4.80,.08],[5.71,.09],[6.62,.055],[6.685,.055],[7.60,.09],[8.48,.08]])bar(lck,m.bronze,s,s+w,.24,2.94,-.12,.0);
  lck.quad(B,m.pane,4.86,8.5,.30,2.82,-.055);
  // Square bronze pulls, nearly the height of the leaf, inside and out, each side of the middle joint.
  for(const s of[6.53,6.80])for(const[t,k]of[[.085,1],[-.165,-1]]){bar(lck,m.bronze,s-.018,s+.018,.42,2.70,t-.018,t+.018);for(const y of[.62,1.56,2.50])bar(lck,m.bronze,s-.011,s+.011,y-.011,y+.011,Math.min(t,k*.0-.06),Math.max(t,-.06));}
  // Couplet of cut letters on the two outer sheets, in clerical script; the small signature is left out.
  const couplet=text=>onGlass(glyphs(320,2240,c=>{c.fillStyle="#d3c2a6";[...text].forEach((k,i)=>LT.brush(c,k,10,12+i*318,296));}));
  lck.quad(B,couplet("生民仰望藥回春"),5.10,5.41,.46,2.63,-.045);lck.quad(B,couplet("雷雨功深揚灑露"),7.90,8.21,.46,2.63,-.045);

  // ---- Bay next to the corner: timber shutter boards, mirrored couplet panels, concertina gate, long iron bar.
  const D=.60;
  bar(lck,m.green,9.42,13.33,.05,D,-.24,.05);for(const s of[9.42,12.93])bar(lck,m.rose,s,s+.40,.05,D-.03,-.2,.062);
  bar(lck,m.timber,9.42,13.33,2.52,2.94,-.2,.02);bar(lck,m.timber,9.42,13.33,D,D+.09,-.2,.04);bar(lck,m.timber,9.42,13.33,2.86,2.94,-.1,.07);
  for(const[a,b]of[[9.90,10.86],[10.92,11.83],[11.89,12.85]]){bar(lck,m.timber,a,b,2.60,2.80,.02,.035);for(const[x0,x1,y0,y1]of[[a,b,2.585,2.60],[a,b,2.80,2.815],[a-.015,a,2.585,2.815],[b,b+.015,2.585,2.815]])bar(lck,m.timber,x0,x1,y0,y1,.02,.05);}
  // Old mirror glass with a beaded, arched border and gilt characters. Marks: [character, place down the glass 0..1];
  // on the right-hand panel most of the gilding is worn off, so only what can be read is written and the rest is rubbed.
  const mirror=(marks,worn)=>L.sheet(224,1240,(c,W,H)=>{
    const arch=o=>{c.beginPath();c.moveTo(o,H-60);c.lineTo(o,60);c.bezierCurveTo(o+18,60,o+26,36,o+42,30);c.quadraticCurveTo(W/2,o-14,W-o-42,30);c.bezierCurveTo(W-o-26,36,W-o-18,60,W-o,60);c.lineTo(W-o,H-60);c.bezierCurveTo(W-o-18,H-60,W-o-26,H-36,W-o-42,H-30);c.quadraticCurveTo(W/2,H-o+14,o+42,H-30);c.bezierCurveTo(o+26,H-36,o+18,H-60,o,H-60);c.closePath();};
    c.fillStyle="#4a3831";c.fillRect(0,0,W,H);arch(8);c.save();c.clip();
    const g=c.createLinearGradient(0,0,W,H);[[0,"#b4b9b7"],[.3,"#d2d4cf"],[.5,"#a3a9a7"],[.72,"#cfd1cb"],[1,"#b3b7b3"]].forEach(([k,v])=>g.addColorStop(k,v));c.fillStyle=g;c.fillRect(0,0,W,H);
    const r=hk.rng(worn?78:77);for(let i=0;i<30;i++){c.fillStyle=`rgba(${40+r()*40},${46+r()*40},${48+r()*40},.13)`;c.fillRect(16,r()*H,W-32,5+r()*22);}for(let i=0;i<220;i++){c.fillStyle="rgba(60,52,44,.35)";c.fillRect(r()*W,r()*H,1+r()*4,1+r()*5);}c.restore();
    for(let k=0;k<2;k++){c.save();c.setLineDash([1,15]);c.lineCap="round";arch(22);c.lineWidth=k?6:11;c.strokeStyle=k?"#eef0ec":"#59605f";c.stroke();c.restore();}
    c.fillStyle="#b88742";c.font=`700 104px ${KAI}`;c.textAlign="center";c.textBaseline="middle";for(const[k,t]of marks)c.fillText(k,W/2,t*H);
    for(const t of worn??[]){for(let i=0;i<46;i++){c.fillStyle=`rgba(${168+r()*30},${122+r()*24},${64+r()*20},${.25+r()*.45})`;c.fillRect(W/2-46+r()*92,t*H-42+r()*84,2+r()*13,2+r()*5);}}
    if(worn){c.fillStyle="#cfccc4";c.beginPath();c.moveTo(60,.21*H);c.lineTo(168,.20*H);c.lineTo(150,.245*H);c.lineTo(96,.262*H);c.fill();}
  },{rough:.16,metal:.35});
  const carved=window.luiSengChunCornerCarving(T);
  for(const[s,marks,worn]of[[9.46,[..."外治肚痛抽筋痾嘔葯粉"].map((k,i)=>[k,.085+i*.092])],[12.94,[["跌",.085],["止",.450],["血",.538],["消",.624]],[.165,.290,.365,.715,.81,.885,.935]]]){
    lck.quad(B,mirror(marks,worn),s+.065,s+.285,1.20,2.42,.028);
    for(const[x0,x1,y0,y1]of[[s,s+.06,D+.08,2.54],[s+.29,s+.35,D+.08,2.54],[s,s+.35,2.42,2.54],[s,s+.35,D+.08,1.20]])bar(lck,m.timber,x0,x1,y0,y1,-.1,.05);
    bar(lck,m.timber,s+.02,s+.33,2.56,2.87,.02,.034);emit(B,m.timber,carved,...lck.pt(s+.175,2.715,.034),1,1,1,lck.r);
  }
  for(const s of[9.83,10.155,10.48,12.02,12.32,12.62]){
    bar(lck,m.timber,s,s+(s<11?.315:.292),D+.09,2.52,-.06,.008);
    // A rail near the top of each board, a flatter one below, and the iron pull at its foot (SS2_16).
    const e=s+(s<11?.315:.292);
    for(const[y0,y1,t]of[[2.215,2.235,.026],[2.235,2.262,.040],[2.262,2.275,.022],[.855,.895,.026]])bar(lck,m.timber,s+.004,e-.004,y0,y1,.0,t);
    const c=(s+e)/2;bar(lck,m.iron,c-.052,c+.052,.752,.768,.030,.046);for(const k of[-.052,.040])bar(lck,m.iron,c+k,c+k+.012,.752,.768,.0,.040);bar(lck,m.iron,c-.060,c+.060,.735,.785,.007,.011);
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

  window.luiSengChunShop(L,{glyphs,KAI,SONG,HEI});
  return{};
};
