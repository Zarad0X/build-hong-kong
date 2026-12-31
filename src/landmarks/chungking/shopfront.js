// The three storeys of shops of Chungking Mansions along Nathan Road, near and on the map: the screen, the signs, the
// stone porch with its steps, the stair well of the first-floor mall, and each shop with its own opening and goods.
// State of April to October 2024. Every word here was read on a dated photograph at full size (which one: the note); the
// films on the screen, the pictures in the light boxes and the arcade's own screen change, so those are our drawings.
window.chungkingStreet=K=>{
  const {kit,T,hk,far,M,PANE,std,clad,px,pb,sign,say,down,hei,kai,ZS,SOFFIT}=K,{box,beam,face,tube,base}=kit,rnd=hk.rng(3644);
  const F="Futura,Avenir,\"Century Gothic\",sans-serif",serif='Georgia,"Times New Roman",serif',fill=(c,w,h,color)=>{c.fillStyle=color;c.fillRect(0,0,w,h);};
  const G=far?null:window.chungkingGoods(K);K.goods=G;
  // a room behind the shop front: back at z, its walls, floor and ceiling
  const hall=(x0,x1,y0,y1,z,{wall=M.wallIn,floor=M.floor,ceil=M.ceil,end=wall,front=ZS}={})=>{
    face(base,end,[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]);face(base,wall,[x0,y0,front],[x0,y0,z],[x0,y1,z],[x0,y1,front]);face(base,wall,[x1,y0,z],[x1,y0,front],[x1,y1,front],[x1,y1,z]);
    face(base,floor,[x0,y0,front],[x1,y0,front],[x1,y0,z],[x0,y0,z]);face(base,ceil,[x0,y1,z],[x1,y1,z],[x1,y1,front],[x0,y1,front]);};
  const north=(x,z0,z1,y0,y1)=>[[x,y0,z1],[x,y0,z0],[x,y1,z0],[x,y1,z1]],south=(x,z0,z1,y0,y1)=>[[x,y0,z0],[x,y0,z1],[x,y1,z1],[x,y1,z0]]; // quads that face +x and -x

  // ---- the wall itself, piece by piece round the openings: dull steel and black behind the boxes, wavy mirror steel on the flanks
  for(const [a,b,u,v] of [[-26.8,-1.62,4.3,SOFFIT],[1.75,7.2,4.3,SOFFIT],[-1.62,1.75,4.3,8.32],[-1.62,1.75,10.36,SOFFIT]])px(M.black,a,b,u,v);
  const TAUPE=std("#6a6058",.5,.2);
  for(const [x0,x1,y0,y1] of [[-26.25,-21.9,10.42,11.1],[-26.25,-21.9,7.94,8.22],[-22.35,-21.9,4.65,10.42],[-2.1,7.2,10.72,11.1],[-2.1,7.2,7.88,8.08],[-22.05,-12.3,4.32,4.68],[-1.95,-1.62,5,10.5]])pb(M.chrome,x0,x1,y0,y1,0,.12);
  for(const [x0,x1,y0,y1] of [[1.95,2.42,8.08,10.72],[6.6,6.67,8.08,10.72],[-1.95,-1.8,8.08,10.72]])pb(M.panel,x0,x1,y0,y1,0,.12);
  for(const x of [-26.68,6.67])pb(M.chrome,x,x+.45,4.4,11.1,-.1,.42);

  // ---- the screen: one sheet 19.4 m long, three pictures side by side and a blue line of running text under them
  pb(M.black,-21.92,-2.08,5.96,11.06,0,.36);
  sign([-21.7,-2.3,6.1,11,ZS+.42],(c,w,h)=>{const p=h*.935;fill(c,w,h,"#0b1020");
    // left and right the same dusk over a bay, in the middle leaves and blossom close by
    const ridge=(x,v,y,amp,tone,seed)=>{const r=hk.rng(seed);let pts=[0,0];for(let n=0;n<7;n++){const q=[];for(let i=0;i<pts.length-1;i++)q.push(pts[i],(pts[i]+pts[i+1])/2+(r()-.35)*amp*Math.pow(.55,n));q.push(pts.at(-1));pts=q;}c.fillStyle=tone;c.beginPath();c.moveTo(x,p);pts.forEach((k,i)=>c.lineTo(x+v*i/(pts.length-1),p*(y-k)));c.lineTo(x+v,p);c.fill();};
    const bay=(x,v)=>{c.save();c.beginPath();c.rect(x,0,v,p);c.clip();const g=c.createLinearGradient(0,0,0,p*.75);["#28406e","#6b6f9c","#d98f7c","#f6c98a","#fbe3b4"].forEach((t,i)=>g.addColorStop(i/4,t));c.fillStyle=g;c.fillRect(x,0,v,p);
      for(let i=0;i<60;i++){const y=p*(.08+.42*rnd()),l=v*(.06+.2*rnd());c.fillStyle=`rgba(${rnd()<.5?"255,205,170":"70,70,110"},${.05+.10*rnd()})`;c.beginPath();c.ellipse(x+v*rnd(),y,l,p*(.006+.018*rnd()),0,0,7);c.fill();}
      const s=c.createRadialGradient(x+v*.62,p*.56,4,x+v*.62,p*.56,v*.3);s.addColorStop(0,"rgba(255,246,214,1)");s.addColorStop(.14,"rgba(255,226,160,.85)");s.addColorStop(1,"rgba(255,190,130,0)");c.fillStyle=s;c.fillRect(x,0,v,p);
      ridge(x,v,.60,.30,"#8a6f8f",41);ridge(x,v,.635,.22,"#5e5679",42);ridge(x,v,.665,.12,"#39406a",43);
      const w_=c.createLinearGradient(0,p*.68,0,p);w_.addColorStop(0,"#d99a7f");w_.addColorStop(.35,"#6b638c");w_.addColorStop(1,"#1f2f52");c.fillStyle=w_;c.fillRect(x,p*.68,v,p*.32);
      for(let i=0;i<420;i++){const t=rnd(),y=p*(.685+.31*t),l=v*(.006+.05*t*rnd()),near=Math.exp(-(((rnd()-.5)*.6)**2)*20),q=x+v*(rnd()<.45?.62+(rnd()-.5)*(.05+.25*t):rnd());c.fillStyle=rnd()<.5?`rgba(255,221,170,${.12+.35*near*rnd()})`:`rgba(24,32,66,${.12+.2*rnd()})`;c.fillRect(q-l/2,y,l,1.2+2.6*t);}
      c.fillStyle="#1a1f3a";c.beginPath();c.moveTo(x+v*.24,p*.80);c.lineTo(x+v*.42,p*.80);c.lineTo(x+v*.40,p*.835);c.lineTo(x+v*.26,p*.835);c.fill();c.fillStyle="#7c2a35";for(const [a,b,h_] of [[.27,.33,.17],[.325,.40,.2]]){c.beginPath();c.moveTo(x+v*a,p*.795);c.quadraticCurveTo(x+v*(a+.004),p*(.79-h_*.6),x+v*(a+.02),p*(.795-h_));c.quadraticCurveTo(x+v*(b+.01),p*(.80-h_*.55),x+v*b,p*.795);c.fill();}c.restore();};
    bay(0,w*.315);bay(w*.725,w*.275);
    const x=w*.315,v=w*.41;c.save();c.beginPath();c.rect(x,0,v,p);c.clip();c.fillStyle="#1d3a22";c.fillRect(x,0,v,p);
    for(let i=0;i<300;i++){const k=i/300,l=p*(.10+.20*rnd()),b=l*(.2+.14*rnd()),q=34+96*k*k+34*rnd();c.save();c.translate(x+v*rnd(),p*rnd());c.rotate(rnd()*6.3);const g=c.createLinearGradient(-l,0,l,0);g.addColorStop(0,`rgb(${q*.42|0},${q*.86|0},${q*.36|0})`);g.addColorStop(1,`rgb(${q*.75|0},${q*1.18|0},${q*.5|0})`);c.fillStyle=g;c.beginPath();c.moveTo(-l,0);c.quadraticCurveTo(0,-b*1.9,l,0);c.quadraticCurveTo(0,b*1.9,-l,0);c.fill();c.strokeStyle="rgba(225,240,190,.35)";c.lineWidth=1.4;c.beginPath();c.moveTo(-l,0);c.lineTo(l*.9,0);c.stroke();c.restore();}
    for(let i=0;i<12;i++){const a=x+v*rnd(),b=p*rnd(),R=p*(.035+.055*rnd()),t=[["#f4c2cc","#d8607c"],["#fbe9b9","#e8a33c"],["#fdf3f0","#e7b2b8"]][i%3];for(let k=0;k<11;k++){c.save();c.translate(a,b);c.rotate(k*2.4);c.fillStyle=k<6?t[1]:t[0];c.beginPath();c.ellipse(0,-R*(k<6?.62:.36),R*.34,R*(k<6?.55:.36),0,0,7);c.fill();c.restore();}c.fillStyle="#f3d46a";c.beginPath();c.arc(a,b,R*.16,0,7);c.fill();}c.restore();
    c.fillStyle="#0c1a2c";c.fillRect(w*.313,0,5,p);c.fillRect(w*.724,0,5,p);c.fillStyle="#1f3fae";c.fillRect(0,p,w,h-p);c.fillStyle="#e33b36";c.beginPath();c.arc(w*.013,p+(h-p)/2,(h-p)*.4,0,7);c.fill();
    c.fillStyle="#e9eefc";for(let i=0,q=w*.04;q<w*.97;i++){const l=10+rnd()*16;if(i%13!==7)c.fillRect(q,p+(h-p)*.26,l*.8,(h-p)*.48);q+=l+4;}},true,far?1:.62);
  pb(M.pale,-21.9,-2.1,5.86,5.98,0,.38);

  // ---- north flank, from the top: a dish of baked rice, the pink boxes, the watch shop
  const rice=(c,w,h)=>{fill(c,w,h,"#17110e");c.strokeStyle="#6d4c35";c.lineWidth=3;c.strokeRect(2,2,w-4,h-4);
    c.fillStyle="#e9e2d8";c.beginPath();c.ellipse(w*.5,h*.80,w*.24,h*.10,0,0,7);c.fill();c.fillStyle="#f4efe6";c.beginPath();c.moveTo(w*.27,h*.55);c.quadraticCurveTo(w*.31,h*.87,w*.5,h*.87);c.quadraticCurveTo(w*.69,h*.87,w*.73,h*.55);c.fill();c.strokeStyle="#cfc6b8";c.lineWidth=2;for(let i=0;i<13;i++){const x=w*(.31+.031*i);c.beginPath();c.moveTo(x,h*.66);c.lineTo(x+(w*.5-x)*.12,h*.85);c.stroke();}
    for(let i=0;i<150;i++){const a=rnd()*6.3,r=Math.sqrt(rnd());c.fillStyle=["#a4501f","#c9792f","#7d3716","#e2a84a","#8b9a3c","#d8c08a"][Math.floor(rnd()*6)];c.beginPath();c.ellipse(w*.5+Math.cos(a)*r*w*.21,h*.55+Math.sin(a)*r*h*.15-(1-r)*h*.08,6+6*rnd(),4+4*rnd(),rnd()*3,0,7);c.fill();}
    say(c,"招牌焗飯",w*.54,h*.23,h*.2,"#efc86a",{font:kai,max:w*.42,slant:"italic"});c.strokeStyle="#b9742c";c.lineWidth=4;c.beginPath();c.roundRect(w*.05,h*.07,w*.2,h*.17,h*.08);c.stroke();say(c,"大家楽",w*.15,h*.16,h*.1,"#d08a35",{max:w*.15});};
  pb(M.dark,-26.05,-21.95,8.22,10.48,0,.1);sign([-25.92,-22.08,8.6,10.38,ZS+.13],rice);sign([-25.92,-22.08,8.28,8.58,ZS+.13],(c,w,h)=>{fill(c,w,h,"#b8792e");say(c,"重慶大廈 2/F",w*.38,h*.54,h*.74,"#231407");c.strokeStyle=c.fillStyle="#231407";c.lineWidth=5;c.beginPath();c.moveTo(w*.63,h/2);c.lineTo(w*.8,h/2);c.stroke();c.beginPath();c.moveTo(w*.79,h*.22);c.lineTo(w*.86,h/2);c.lineTo(w*.79,h*.78);c.fill();});
  // The double-lined Latin letters of the cosmetics chain, set in a plain geometric face.
  const sasa=(c,x,y,s,color,zh=true,line=true)=>{c.save();c.textAlign="center";c.textBaseline="middle";c.font=`500 ${s}px ${F}`;c.lineWidth=s*.09;c.strokeStyle=color;c.lineJoin="round";c.strokeText("SaSa",x,y);c.restore();if(zh)say(c,"莎莎",x,y+s*.82,s*.46,color,{weight:500});if(line)say(c,"making life beautiful",x,y+s*(zh?1.28:.72),s*.2,color,{font:serif,weight:400,slant:"italic"});};
  const pink=(c,w,h,shade="#c4174f")=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#d51c5b");g.addColorStop(1,shade);c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle="#33131f";for(const [x,y,r] of [[1,.12,.2],[.97,.62,.16],[.02,.95,.2]]){c.beginPath();c.moveTo(w*x,h*(y-r));c.quadraticCurveTo(w*(x+(x>.5?-r:r)*.9),h*y,w*x,h*(y+r));c.fill();}};
  sign([-26.2,-22.1,6.17,7.92,ZS+.16],(c,w,h)=>{pink(c,w,h);c.fillStyle="#f1e6e9";c.beginPath();c.ellipse(w*.5,h*.5,w*.17,h*.43,0,0,7);c.fill();sasa(c,w*.5,h*.42,h*.2,"#b5134a");});
  sign([-26.2,-22.1,5,5.87,ZS+.16],(c,w,h)=>{pink(c,w,h,"#a80f40");c.fillStyle="#2b121b";c.beginPath();c.moveTo(0,h);c.lineTo(w*.26,h*.12);c.lineTo(w*.2,h);c.fill();});
  pb(M.rust,-26.85,-22.05,4.32,4.64,.1,.42);for(const x of [-26.3,-25.4,-24.2,-23,-22.4])box(base,M.stone,x,4.5,ZS+.44,.09,.09,.05);
  const white=clad.tile(std("#d8d6d3",.45),{color:"#d8d6d3",grout:"#b3b0ac",size:[880,420],joint:5,bond:0,vary:.02,gloss:.08});
  pb(white,-26.95,-22.05,2.85,4.06,-.1,.62);for(const [a,b] of [[-26.75,-26.12],[-22.4,-22.05]])pb(white,a,b,0,2.85,-.3,.45);pb(M.stone,-26.12,-22.4,0,.36,-.3,.4);
  sign([-25.9,-23.1,3.15,3.78,ZS+.64],(c,w,h)=>{c.save();c.translate(w/2,h*.54);c.scale(1.12,1);c.font=`700 ${h*.88}px ${serif}`;c.textAlign="center";c.textBaseline="middle";c.lineWidth=7;c.strokeStyle="#c3a552";c.strokeText("SEIKO",0,0);c.fillStyle="#15140f";c.fillText("SEIKO",0,0);c.restore();},false);
  box(base,M.black,-27.2,3.8,ZS+.55,.62,.44,.3);sign([-27.48,-26.92,3.68,3.92,ZS+.72],(c,w,h)=>{fill(c,w,h,"#141414");say(c,"SEIKO",w/2,h*.55,h*.7,"#e4d9b4",{font:serif});});
  hall(-26.12,-22.4,.36,2.85,45.3,{wall:std("#a7aba6",.7,0,{emissive:"#9fa39a",emissiveIntensity:.16})});for(const x of [-25.3,-24.2,-23.2])box(base,M.lamp,x,2.82,46.6,.5,.03,.12);
  sign([-23.7,-22.55,.7,2.7,46.2],(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#c4ced2");g.addColorStop(1,"#7f8f97");c.fillStyle=g;c.fillRect(0,0,w,h);for(const [x,y,r] of [[.3,.55,.2],[.72,.5,.22]]){c.fillStyle="#5d676c";c.fillRect(w*(x-.09),h*.1,w*.18,h*.85);c.fillStyle="#dfe4e6";c.beginPath();c.arc(w*x,h*y,w*r,0,7);c.fill();c.fillStyle="#26343d";c.beginPath();c.arc(w*x,h*y,w*r*.78,0,7);c.fill();c.strokeStyle="#e9eef0";c.lineWidth=2.5;c.beginPath();c.moveTo(w*x-w*r*.4,h*y-w*r*.35);c.lineTo(w*x,h*y);c.lineTo(w*x+w*r*.5,h*y-w*r*.2);c.stroke();}});

  // ---- the teal and the wooden boards over the hotel's stone door
  pb(M.black,-21.7,-12.35,4.68,5.86,0,.1);
  sign([-21.62,-16.92,4.72,5.84,ZS+.14],(c,w,h)=>{fill(c,w,h,"#1a8f8f");c.fillStyle="#0c5f60";for(let i=0;i<4;i++)c.fillRect(w*.05,h*(.1+.055*i),w*.09,h*.03);c.strokeStyle="#cfe9e8";c.lineWidth=3;c.beginPath();c.moveTo(w*.2,h*.26);c.lineTo(w*.84,h*.26);c.lineTo(w*.84,h*.55);c.quadraticCurveTo(w*.84,h*.7,w*.78,h*.7);c.lineTo(w*.14,h*.7);c.lineTo(w*.14,h*.42);c.quadraticCurveTo(w*.14,h*.26,w*.2,h*.26);c.stroke();c.fillStyle="#c33";c.fillRect(w*.145,h*.665,w*.64,h*.035);say(c,"watsons",w*.38,h*.475,h*.34,"#eef7f6",{font:F,weight:700,max:w*.37});say(c,"屈臣氏",w*.7,h*.48,h*.27,"#eef7f6");},true);
  sign([-16.88,-12.42,4.72,5.84,ZS+.13],(c,w,h)=>{fill(c,w,h,"#b2957e");for(let x=0;x<w;x+=5){c.fillStyle=`rgba(${rnd()<.5?"70,45,30":"225,200,180"},${.05+.14*rnd()})`;c.fillRect(x,0,2+3*rnd(),h);}},false);
  const slate=clad.tile(std("#77736c",.7),{color:"#77736c",grout:"#57544f",size:[2400,2600],joint:6,bond:0,vary:.04,gloss:.02});
  px(slate,-22.05,-17.1,3.1,4.32,.06);px(slate,-22.05,-21.5,0,3.1,.06);px(slate,-17.7,-17.1,0,3.1,.06);hall(-21.5,-17.7,.05,3.1,45.6,{wall:std("#4b382e",.6),ceil:M.dim,end:std("#3a2a22",.6),front:ZS+.06});pb(std("#6e4f3d",.4,.3),-21.5,-21.38,.05,3.1,-.4,.08);pb(std("#6e4f3d",.4,.3),-17.82,-17.7,.05,3.1,-.4,.08);box(base,M.lamp,-19.3,2.95,ZS-.5,.42,.14,.08);
  sign([-21.25,-18.5,3.35,4.2,ZS+.09],(c,w,h)=>{c.strokeStyle="#45423d";c.lineWidth=5;for(const x of [.03,.075,.21,.255]){c.beginPath();c.moveTo(w*x,h*.05);c.lineTo(w*x,h*.95);c.stroke();}for(const y of [.6,.72]){c.beginPath();c.moveTo(0,h*y);c.lineTo(w*.29,h*y);c.stroke();}c.save();c.translate(w*.58,h*.5);c.rotate(Math.PI/2);say(c,"Heath",0,0,h*.3,"#45423d",{weight:400});c.restore();down(c,"慶方",w*.44,h*.3,h*.36,"#45423d",{weight:400});},false);
  sign([-21.1,-20.45,.95,3,ZS-.2],(c,w,h)=>{fill(c,w,h,"#eeeae0");for(let j=0;j<5;j++)for(let i=0;i<3;i++){const x=w*(.18+.32*i),y=h*(.15+.18*j);c.fillStyle="#33302b";c.fillRect(x-w*.13,y-h*.055,w*.26,h*.11);c.fillStyle=["#c2662a","#e0b25a","#8c9b4a","#b4432e"][Math.floor(rnd()*4)];c.beginPath();c.arc(x,y,w*.1,0,7);c.fill();c.fillStyle="#77736b";c.fillRect(x-w*.11,y+h*.065,w*.22,2.4);}});

  // ---- goods to the ceiling: every wall its own shelves, boxes and jars
  const stock=(seed,tones,{pitch=24,wide=[3.5,9],band=""}={})=>(c,w,h)=>{const r=hk.rng(seed),top=band?h*.13:0;fill(c,w,h,"#2a221d");
    for(let y=top,j=0;y<h;y+=pitch*(.85+.3*r()),j++){const H=pitch*.95;c.fillStyle="#d9d2c3";c.fillRect(0,y,w,2.2);c.fillStyle="rgba(255,240,205,.16)";c.fillRect(0,y+2,w,H*.3);let x=1;
      while(x<w){const n=1+Math.floor(r()*5),bw=wide[0]+(wide[1]-wide[0])*r()*r(),bh=H*(.42+.5*r()),tone=tones[Math.floor(r()*tones.length)],mark=["#fff","#c8322b","#1f6a46","#e4c154","#274a8c"][Math.floor(r()*5)],jar=r()<.16;
        for(let i=0;i<n&&x<w;i++){c.fillStyle=tone;if(jar){c.beginPath();c.roundRect(x,y+H-bh,bw-1,bh,3);c.fill();c.fillStyle="#b88f36";c.fillRect(x+1,y+H-bh,bw-3,3);}else c.fillRect(x,y+H-bh,bw-.8,bh);c.fillStyle=mark;c.fillRect(x+bw*.18,y+H-bh*.72,bw*.55,bh*.2);c.fillStyle="rgba(0,0,0,.22)";c.fillRect(x+bw-1.6,y+H-bh,1.1,bh);x+=bw;}x+=r()<.2?4:.6;}}
    if(band){c.fillStyle="#a92622";c.fillRect(0,0,w,top);say(c,band,w/2,top*.55,top*.72,"#fbeccb");}};
  const mixed=["#e9e4d8","#f1eee6","#c8372f","#dcae4a","#e2d9c4","#b9c9c0","#7d1f1b","#f3e7c0","#5f8b72"],red=["#b7251f","#d43c2d","#e9dfcc","#8f1b18","#dba943","#f0ead9"],cool=["#eceeee","#cddbe0","#7fa9b8","#f3f0e8","#d98f9f","#e8c9b0","#5d7f9a","#f7f7f4"],gold=["#c99a3c","#e2bf6d","#8b5b24","#efe1bd","#a8321f","#d8a650"];
  // near: the same shelves with printed boxes, strips of light between the bays; and the back wall of glass jars with orange labels (2024-09)
  const racks=(kinds,pitch,strips=false)=>far?stock(pitch,kinds[0]==="cream"?cool:kinds[0]==="gift"?red:mixed,{pitch}):(c,w,h)=>{fill(c,w,h,"#241e1a");for(let y=0;y<h;y+=pitch){c.fillStyle="#fff3d6";c.globalAlpha=.35;c.fillRect(0,y,w,4);c.globalAlpha=1;c.fillStyle="#cfc8ba";c.fillRect(0,y+pitch-3,w,3);
      for(let x=2;x<w;){const k=kinds[Math.floor(rnd()*kinds.length)],v=6+rnd()*rnd()*14,t=(pitch-6)*(.5+.5*rnd()),n=1+Math.floor(rnd()*5),q=Math.floor(rnd()*1e6);for(let i=0;i<n&&x<w;i++){G.print(c,x,y+pitch-3-t,v-.7,t,k,hk.rng(q));x+=v;}x+=rnd()<.25?4:.8;}}
    if(strips)for(let x=w*.16;x<w;x+=w*.2){c.fillStyle="#ffffff";c.fillRect(x,0,2.6,h);}};
  const jars=band=>far?stock(21,gold,{pitch:29,wide:[7,12],band}):(c,w,h)=>{racks(["drug","gift"],24)(c,w,h);const top=h*.13;fill(c,w,top,"#9c1f1b");say(c,band,w/2,top*.55,top*.72,"#f6e9d8");
    for(let j=0;j<4;j++){const y=h*(.2+.115*j),t=h*.1;c.fillStyle="#3b2416";c.fillRect(0,y-3,w,t+4);for(let x=3;x<w-20;x+=25){const g=c.createLinearGradient(x,0,x+22,0);g.addColorStop(0,"#6d3e14");g.addColorStop(.35,"#d79f45");g.addColorStop(1,"#5c3411");c.fillStyle=g;c.beginPath();c.roundRect(x,y+t*.14,22,t*.86,3);c.fill();c.fillStyle="#d9b765";c.fillRect(x+3,y,16,t*.16);c.fillStyle="#ee9227";c.fillRect(x+4,y+t*.4,14,t*.42);c.fillStyle="#fff2d8";c.fillRect(x+6,y+t*.5,10,2);c.fillRect(x+7,y+t*.62,7,2);}}};
  // the other chemist: no jars, but blue and white boxes to the ceiling, bagged goods on hooks before them and a red strip (2024-09)
  const hung=(c,w,h)=>{racks(["cream","cream","cream","drug"],20)(c,w,h);c.fillStyle="#a31d1b";c.fillRect(0,0,w,h*.09);for(let j=0;j<5;j++)for(let x=w*(.03+.02*(j%2));x<w*.62;x+=15){if(rnd()<.1)continue;const y=h*(.13+.115*j),t=h*.095,k=["#dfe9ef","#6f9fc0","#f3f4f1","#2f5f95","#e9b9c4","#f0d98a"][Math.floor(rnd()*6)];c.fillStyle="rgba(0,0,0,.35)";c.fillRect(x+2,y+2,12,t);c.fillStyle=k;c.fillRect(x,y,12,t);c.fillStyle="#f6f6f2";c.fillRect(x,y,12,t*.24);c.fillStyle="rgba(30,40,60,.7)";c.fillRect(x+2,y+t*.42,8,t*.1);c.fillRect(x+2,y+t*.6,6,t*.06);}};
  const shop=(x0,x1,top,deep,back,left,right,tubes=3)=>{const z=ZS-deep;hall(x0,x1,.1,top,z);sign([x0+.02,x1-.02,.75,top-.12,z+.07],back,true,.8);sign(north(x0+.07,z,ZS-.1,.3,top-.12),left,true,.7);sign(south(x1-.07,z,ZS-.1,.3,top-.12),right,true,.7);
    for(let i=0;i<tubes;i++)box(base,M.lamp,x0+(i+.5)*(x1-x0)/tubes,top-.06,ZS-deep*.5,.07,.06,deep*.75);};
  shop(-16.7,-12.75,2.96,3.4,racks(["cream","drug"],25),racks(["cream"],24),racks(["gift","drug","cream"],30));
  pb(M.black,-17.1,-16.7,.0,2.96,-.2,.06);pb(M.chrome,-12.75,-12.35,0,2.96,-.2,.12);
  sign([-17.06,-16.74,1,2.9,ZS+.09],(c,w,h)=>{fill(c,w,h,"#1a2130");down(c,"日韓",w/2,h*.16,w*.8,"#f2f4f6");});sign([-12.71,-12.39,.4,2.9,ZS+.15],(c,w,h)=>{fill(c,w,h,"#5b6263");down(c,"環球中西良藥",w/2,h*.1,w*.86,"#f7f8f8");});
  pb(M.black,-17.1,-12.35,2.96,4.32,0,.1);sign([-17,-12.45,3.02,4.28,ZS+.14],(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#152c56");g.addColorStop(1,"#1d3f74");c.fillStyle=g;c.fillRect(0,0,w,h);say(c,"港藥妝",w*.46,h*.37,h*.52,"#f4f6f8",{font:serif});say(c,"燕窩蟲草",w*.5,h*.82,h*.21,"#eef2f6");say(c,"零售",w*.735,h*.82,h*.21,"#eef2f6");say(c,"批",w*.865,h*.82,h*.21,"#eef2f6");say(c,"發",w*.945,h*.82,h*.21,"#eef2f6");c.fillStyle="#b9322c";c.fillRect(w*.85,h*.05,w*.135,h*.59);["免稅","TAX","FREE"].forEach((t,i)=>say(c,t,w*.918,h*(.15+.195*i),h*.18,"#fff",{max:w*.115}));});

  // ---- the stair well of the mall upstairs: a flared pale metal frame, a copper board with rays, two escalators going up
  const [e0,e1]=[-11.75,-8.15];pb(M.frame,e0,e0+.3,0,5.56,-.2,.82);pb(M.frame,e1-.3,e1,0,5.56,-.2,.82);pb(M.frame,e0+.3,e1-.3,5.32,5.56,-.2,.82);
  // The middle character stood behind a traffic light in October 2024; the mall wrote its own name 重庆站 (July 2022).
  sign([e0+.3,e1-.3,2.98,5.32,ZS+.5],(c,w,h)=>{const g=c.createLinearGradient(0,h*.2,w,0);["#7e2f24","#6b4030","#74452f","#a8653a"].forEach((t,i)=>g.addColorStop(i/3,t));c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle="#ecd9bf";for(let i=0;i<34;i++){const a=i/34*6.283+.06,q=.20+.05*rnd(),e=q+.08+.16*rnd();c.lineWidth=1.8;c.beginPath();c.moveTo(w*(.5+Math.cos(a)*q),h*(.56+Math.sin(a)*q*1.15));c.lineTo(w*(.5+Math.cos(a)*e),h*(.56+Math.sin(a)*e*1.2));c.stroke();}
    say(c,"重庆站",w*.5,h*.53,h*.19,"#f2dcc0",{weight:900});for(const x of [.4,.5,.6]){c.fillStyle="#efe4da";c.beginPath();c.ellipse(w*x,h*.70,w*.035,h*.045,0,0,7);c.fill();}});
  face(base,M.ceil,[e0+.3,2.98,ZS],[e1-.3,2.98,ZS],[e1-.3,2.98,ZS+.5],[e0+.3,2.98,ZS+.5]);
  const well=std("#b9b0a6",.6,0,{emissive:"#b9ad9d",emissiveIntensity:.30});hall(e0+.3,e1-.3,.1,7,39.6,{wall:well,ceil:M.ceil});sign([e0+.35,e1-.35,4.75,6.5,39.7],(c,w,h)=>{fill(c,w,h,"#b01f3c");sasa(c,w*.5,h*.5,h*.5,"#fbeff2",false,false);});
  sign(north(e0+.33,41.6,45.8,1.6,4.6),(c,w,h)=>{fill(c,w,h,"#e9e4dc");c.fillStyle="#6a2a57";for(let i=0;i<34;i++){const x=w*rnd(),y=h*rnd()*.9,s=14+30*rnd();c.globalAlpha=.25+.6*rnd();c.beginPath();c.moveTo(x,y);c.lineTo(x+s,y+s*.3);c.lineTo(x+s*.3,y+s);c.fill();}c.globalAlpha=1;},true,.5);
  sign(south(e1-.33,44.6,46.6,1.1,3.3),(c,w,h)=>{fill(c,w,h,"#3c3734");c.strokeStyle="#e6a51f";c.lineWidth=9;c.beginPath();c.roundRect(w*.14,h*.3,w*.72,h*.3,h*.15);c.stroke();say(c,"大家楽",w*.5,h*.45,h*.16,"#e6a51f",{max:w*.55});},true,.7);
  if(far){face(base,M.black,[e0+.5,.15,ZS-.4],[e1-.5,.15,ZS-.4],[e1-.5,4.5,40.6],[e0+.5,4.5,40.6]);for(const x of [e0+.5,-9.95,e1-.5])beam(base,M.chrome,[x,.95,ZS-.3],[x,5.3,40.6],.12,.5);}

  // the party walls between one shop and the next, seen as a dark slot
  for(const [a,b] of [[-12.36,-11.64],[-8.16,-7.94],[-7.46,-7.24],[-2.66,-2.34],[5.74,5.96]])box(base,M.dim,(a+b)/2,2.1,ZS-.32,b-a,4.2,.08);
  // ---- the porch: speckled dark stone in brass edges, five steps up to the arcade
  const [m0,m1]=[-8.05,-1.87];
  for(let i=0;i<5;i++)box(base,M.step,-4.96,.07+i*.14,48.05-i*.14+.0,m1-m0-1.3,.14,1.55-i*.28);
  for(const x of [m0+.3,m1-.3])box(base,M.granite,x,.36,ZS+.42,.56,.72,.84);
  if(far){box(base,M.granite,-4.96,4.87,ZS+.95,m1-m0,1.72,1.9);for(const x of [m0+.35,m1-.35])box(base,M.granite,x,2.2,ZS+.42,.7,3.7,.84);const g=std("#b98f4c",.35,.45);for(const y of [4.02,5.72])box(base,g,-4.96,y,ZS+1.92,m1-m0+.06,.09,.07);
    sign([m0+.1,m1-.1,4.1,5.68,ZS+1.93],(c,w,h)=>{fill(c,w,h,"#3b3833");for(const [i,s] of [..."重慶大厦"].entries())say(c,s,w*(.155+.225*i),h*.32,h*.42,"#d9ad63",{font:kai});say(c,"CHUNGKING MANSIONS",w*.5,h*.76,h*.26,"#d9ad63",{font:serif,max:w*.84});});}
  if(far)hall(-7.3,-2.62,.7,4.1,29,{wall:M.wallIn,ceil:M.ceil,end:std("#6b5a48",.8,0,{emissive:"#8a6f50",emissiveIntensity:.3}),front:47.6}); // near: close/arcade.js
  // the arcade's screen and the first money changers; the small print of the screen is not copied
  box(base,M.black,-4.8,3.38,46.85,3.3,1.2,.12);
  sign([-6.38,-3.22,2.82,3.94,46.99],(c,w,h)=>{fill(c,w,h,"#cfe3ea");for(const [x,y,a,b,t] of [[0,0,.24,.3,"#5b2a86"],[.24,0,.4,.3,"#58c3df"],[0,.3,.24,.26,"#eadfef"],[.24,.3,.2,.26,"#f0d9e4"],[.44,.3,.2,.26,"#f3eef6"],[0,.56,.4,.3,"#35a5cf"],[.4,.56,.24,.44,"#4a2272"],[.64,0,.36,.22,"#dfe9d8"],[.66,.24,.17,.5,"#5a4a42"],[.84,.24,.15,.5,"#9fb6c4"],[0,.86,1,.14,"#d8d24a"]]){c.fillStyle=t;c.fillRect(w*x,h*y,w*a,h*b);}c.fillStyle="rgba(20,20,40,.55)";for(const [x,y,l] of [[.03,.08,.17],[.03,.17,.13],[.28,.07,.3],[.28,.17,.26],[.03,.4,.18],[.27,.4,.14],[.47,.4,.14],[.03,.65,.32],[.03,.75,.24],[.68,.08,.28],[.05,.915,.6]])c.fillRect(w*x,h*y,w*l,h*.045);c.fillStyle="rgba(255,255,255,.8)";c.fillRect(w*.43,h*.65,w*.17,h*.05);c.fillRect(w*.43,h*.77,w*.12,h*.04);});
  box(base,M.black,-3.02,1.85,ZS-.12,.66,2.1,.16);sign([-3.32,-2.72,.85,2.85,ZS+.02],(c,w,h)=>{fill(c,w,h,"#14305f");[["$","#e8432f"],["兌","#f3f5f8"],["換","#f3f5f8"],["¥","#e8432f"],["匯","#f3f5f8"]].forEach(([s,t],i)=>say(c,s,w*.5,h*(.12+.19*i),w*.62,t));});
  // the two lit CHANGE boards on the side walls, a little turned to the street (May 2021; both still lit there in October 2024)
  const board=(x0,z0,x1,z1,y0,y1,paint)=>{const q=[[x0,y0,z0],[x1,y0,z1],[x1,y1,z1],[x0,y1,z0]],o=x0<-5?-7.3:-2.62;sign(q,paint);for(const [x,z] of [[x0,z0],[x1,z1]])box(base,M.black,(x+o)/2-.02*Math.sign(x-o),(y0+y1)/2,z,Math.abs(x-o)-.03,y1-y0,.04);for(const y of [y0,y1])box(base,M.black,(o+(x0+x1)/2)/2,y,(z0+z1)/2,.14,.04,Math.abs(z0-z1));};
  board(-6.92,46.95,-6.74,45.5,2.86,3.6,(c,w,h)=>{fill(c,w,h,"#101a3e");c.fillStyle="#7fa0dc";for(let i=0;i<30;i++)c.fillRect((i+.3)*w/30,0,w/66,h);c.fillStyle="#0b1027";c.fillRect(w*.05,h*.27,w*.9,h*.46);say(c,"CHANGE",w*.5,h*.52,h*.5,"#ffffff",{weight:800,max:w*.84});});board(-3.18,45.5,-3.0,46.95,2.8,3.5,(c,w,h)=>{fill(c,w,h,"#101113");say(c,"CHANGE",w*.5,h*.54,h*.6,"#f4f4f2",{max:w*.84});});
  sign([-7.9,-7.46,2.12,2.42,ZS+.9],(c,w,h)=>{fill(c,w,h,"#dfe2e3");say(c,"Nathan Road",w/2,h*.33,h*.3,"#33383c",{weight:500,max:w*.86});say(c,"36-44",w/2,h*.7,h*.32,"#33383c",{weight:500});},false);

  if(!far)window.chungkingArcade(K,{north,south,stock,fill});

  // ---- south flank: the restaurant's window and its board, three light boxes, two chemists, a shutter
  pb(TAUPE,-1.8,1.95,8.1,8.32,.05,.3);pb(TAUPE,-1.8,1.95,10.36,10.56,.05,.3);pb(TAUPE,-1.8,-1.62,8.32,10.36,.05,.3);pb(TAUPE,1.75,1.95,8.32,10.36,.05,.3);
  hall(-1.62,1.75,8.32,10.36,44.4,{wall:std("#40342b",.8),ceil:std("#32291f",.8),end:std("#6b553f",.8,0,{emissive:"#a8743a",emissiveIntensity:.34}),front:ZS+.1});
  {const warm=std("#ffd9a0",.4,0,{emissive:"#ffb95e",emissiveIntensity:1.5});for(const [x,z] of [[-1.1,47],[-.1,47.1],[.9,47],[-.6,46.2],[.5,46.1],[1.4,46.3],[-1.2,45.2],[.1,45.1],[1.1,45.2]])box(base,warm,x,10.27,z,.12,.05,.12);box(base,warm,.06,10.28,47.42,3.2,.03,.03);box(base,warm,1.68,9.85,47.42,.03,.86,.03);for(const [x,h] of [[-.9,9.62],[.15,9.55],[1,9.66]]){box(base,M.dark,x,9.2,46.4,.4,.5,.25);box(base,M.dark,x,h,46.4,.17,.24,.2);}}px(std("#29453f",.35,.1),-1.62,1.75,8.32,9.35,.06);
  pb(TAUPE,2.42,6.6,8.12,8.3,.05,.3);pb(TAUPE,2.42,6.6,10.42,10.6,.05,.3);
  sign([2.6,6.43,8.3,10.42,ZS+.16],(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#283645");g.addColorStop(1,"#1c2631");c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle="#d88a22";c.lineWidth=11;c.beginPath();c.roundRect(w*.15,h*.23,w*.7,h*.52,h*.26);c.stroke();c.lineWidth=6;c.beginPath();c.roundRect(w*.2,h*.31,w*.6,h*.36,h*.18);c.stroke();say(c,"大家楽",w*.5,h*.49,h*.27,"#e39a2c",{weight:800,max:w*.5});c.fillStyle="#202b37";c.fillRect(w*.31,h*.69,w*.38,h*.12);say(c,"CAFÉ DE CORAL",w*.5,h*.755,h*.1,"#e39a2c",{max:w*.36});});
  // two posters of petals, ours, and the board of the shop's own label
  const petals=(seed,tones,cx,cy,turn)=>(c,w,h)=>{const r=hk.rng(seed),g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#f5f1f1");g.addColorStop(1,"#dcd6d8");c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let k=0;k<46;k++){const a=turn+(k/46-.5)*4.4+(r()-.5)*.4,l=h*(.62-.34*k/46)*(.75+.4*r()),wide=l*(.22+.16*r());c.save();c.translate(w*cx,h*cy);c.rotate(a);const f=c.createLinearGradient(0,0,0,-l),t=tones[k%tones.length];f.addColorStop(0,tones[(k+1)%tones.length]);f.addColorStop(1,t);c.fillStyle=f;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-wide,-l*.3,-wide*1.2,-l*.95,-wide*.1,-l);for(let i=1;i<5;i++)c.lineTo(wide*(i*.22-.1),-l*(1-.05*(i%2)));c.bezierCurveTo(wide*1.2,-l*.8,wide*.8,-l*.3,0,0);c.fill();c.strokeStyle="rgba(60,5,22,.22)";c.lineWidth=1.4;for(const s of [-.5,0,.5]){c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(wide*s*.9,-l*.5,wide*s*.7,-l*.9);c.stroke();}c.restore();}};
  pb(M.black,-1.62,6.66,4.9,7.9,0,.1);
  sign([-1.53,1.1,5,7.82,ZS+.14],petals(5,["#6d1027","#8f1734","#a92443","#7b1530","#c9546c"],.56,.62,-.2));sign([1.27,3.87,5,7.82,ZS+.14],petals(8,["#e9b6c0","#d98a9c","#f0cdd2","#c55d78","#b23a5a"],.36,.72,.55));
  sign([4.03,6.57,5,7.82,ZS+.14],(c,w,h)=>{fill(c,w,h,"#f1eeef");sasa(c,w*.7,h*.12,h*.1,"#a62a62",false);c.save();c.textAlign="center";c.textBaseline="middle";c.font=`400 ${h*.23}px ${F}`;c.strokeStyle="#b8307a";c.lineWidth=h*.03;c.strokeText("P!NK",w*.5,h*.58,w*.8);c.strokeStyle="#f1eeef";c.lineWidth=h*.008;c.strokeText("P!NK",w*.5,h*.58,w*.8);c.restore();});
  shop(-1.62,2.38,2.98,3.1,jars("政府註冊 正品藥粧"),racks(["drug","cream"],27),racks(["cream","drug"],28,true));shop(2.66,5.78,2.72,2.6,far?racks(["cream"],24):hung,racks(["cream","phone"],25),racks(["cream","drug"],26),2);
  pb(M.black,2.38,2.66,0,4.05,-.2,.16);sign([2.4,2.64,1.4,2.6,ZS+.19],(c,w,h)=>{fill(c,w,h,"#1b1210");down(c,"藥",w/2,h*.16,w*.86,"#ff9d2e");},"glow");sign([2.4,2.64,.45,1.36,ZS+.18],(c,w,h)=>{fill(c,w,h,"#3a1a10");down(c,"政府註冊",w/2,h*.13,w*.82,"#e3b04a");});pb(M.black,-1.87,-1.62,0,4.9,-.1,.1);
  pb(M.alu,-1.66,2.4,2.98,4.1,0,.2);sign([-1.64,2.38,3,4.08,ZS+.21],(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#a9a49c");g.addColorStop(1,"#c2bdb5");c.fillStyle=g;c.fillRect(0,0,w,h);},false,.2);
  // One lit letter: outlines first, then the face in the colour of the last outline.
  const lamp=(c,s,x,y,size,font,lines,h)=>{c.save();c.translate(x,y);c.lineJoin="round";c.textAlign="center";c.textBaseline="middle";c.font=`900 ${size}px ${font}`;for(const [tone,wide] of lines){c.strokeStyle=c.fillStyle=tone;c.lineWidth=h*wide;c.strokeText(s,0,0);}c.fillText(s,0,0);c.restore();};
  sign([-1.64,2.38,3,4.08,ZS+.25],(c,w,h)=>{[..."正品薬粧"].forEach((s,i)=>lamp(c,s,w*(.205+.193*i),h*.37,h*.64,hei,[["#034512",.065],["#00a010",.022]],h));say(c,"政府註冊  環球西藥  全国包郵",w*.48,h*.86,h*.2,"#00bd1a",{weight:900,max:w*.76});
    for(const [t,x] of [["免税",.055],["有限公司",.94]]){const n=t.length;[...t].forEach((s,i)=>say(c,s,w*x,h*((i+.62)/n*.86),h*(n>2?.21:.34),"#ff4a30"));}},"glow");
  pb(M.black,2.66,5.82,2.72,4.05,0,.24);sign([2.7,5.78,2.76,4.02,ZS+.27],(c,w,h)=>{for(const [t,y,s,gap] of [["同仁",.27,.5,.5],["免税大藥店",.74,.42,.19]])[...t].forEach((q,i,a)=>lamp(c,q,w*(.5+(i-(a.length-1)/2)*gap*(a.length>2?1:.62)),h*y,h*s,kai,[["#ff9a22",.014]],h));},"glow");
  const shutter=clad.metal(std("#8d8a83",.6,.25),{sky:"#a3a09a",town:"#5e5b56",ribs:{pitch:90,width:52,depth:40,run:"across",behind:.3},matte:.6,vary:.02});px(shutter,5.86,6.68,.05,2.75,.02);pb(M.stone,5.8,5.88,0,2.75,0,.1);
  sign([5.86,6.7,2.78,3.95,ZS+.16],(c,w,h)=>{fill(c,w,h,"#8f9193");say(c,"heath 慶方",w*.52,h*.42,h*.15,"#d9dadb",{weight:500,max:w*.84});say(c,"←",w*.32,h*.62,h*.16,"#d9dadb");},false);pb(M.stone,5.86,7.2,3.95,4.3,0,.12);pb(M.stone,6.7,7.2,0,3.95,-.1,.12);

  // ---- light boxes that stand out from the two corners, held by rods
  for(const [x0,x1] of [[-27.05,-26.55],[6.62,7.12]]){box(base,M.chrome,(x0+x1)/2,6.52,49.1,x1-x0,3.02,2.66);
    const paint=(c,w,h)=>{pink(c,w,h);sasa(c,w*.5,h*.4,h*.26,"#fbeef2");};sign(north(x1+.03,47.86,50.34,5.1,7.94),paint);sign(south(x0-.03,47.86,50.34,5.1,7.94),paint);
    for(const y of [5.06,7.98])for(const z of [50.2,48.6])beam(base,M.chrome,[x0>0?x0:x1,y,z],[x0>0?x0-2.6:x1+2.6,y+(y>6?.5:-.35),ZS+.2],.05);}

  // ---- awnings: the northern one run out as at noon on 4 October 2024, the two southern ones half in as on the afternoon of
  // 25 September 2024, when the letters under them could be read (the near model has cut ones with scalloped edges)
  K.awnings=[[-15,4.6,2.7,4.45,2.05,M.tan],[.48,4.16,4.1,4.78,1.0,M.yellow],[4.3,4.0,4.06,5.0,1.25,M.yellow]];
  if(far)for(const [x,w,y0,y1,d,m] of K.awnings){const a=x-w/2,b=x+w/2,z=ZS+.1+d;face(base,m,[a,y0+.24,z],[b,y0+.24,z],[b,y1,ZS+.1],[a,y1,ZS+.1]);face(base,m,[a,y0,z],[b,y0,z],[b,y0+.24,z],[a,y0+.24,z]);}
};
